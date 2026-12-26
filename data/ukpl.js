/* ============================================================
   ukpl.js — materi Uji Kualitas Perangkat Lunak (Semester 5)

   Disusun dari RPS IF21506 Uji Kualitas Perangkat Lunak,
   program studi Informatika.
   Berkas PDF-nya memakai penyandian huruf bergeser; isinya
   didekode lebih dulu sebelum dipakai.

   PEMBAGIAN DENGAN RPL SEMESTER 4:
   Topik rpl-pengujian sudah membahas dasar-dasarnya --
   kalimat Dijkstra, black vs white box, equivalence
   partitioning, boundary value, statement vs branch coverage,
   dan uji flaky. Di sini TIDAK diulang. Yang dibahas adalah
   lanjutannya: siklus hidup pengujian sebagai proses
   tersendiri, teknik perancangan kasus uji yang lebih rumit,
   serta otomatisasi dan pengukurannya.

   Topik ISO/IEC 25010:2023, UAT, manajemen cacat, dan pengujian
   berorientasi objek ditambahkan 21 Des 2026 dari
   slide dan tugas proyek di folder "Semester Lima/UKPL", daftar
   karakteristik di iso25000.com (dibaca langsung), dan silabus
   ISTQB CTFL v4.0, dan Harrold-McGregor-Fitzpatrick (1992).
   Proyek dan semua angka di contoh REKAAN.
   ============================================================ */

TOPICS.push({
  id: 'ukpl-stlc',
  judul: 'Siklus Hidup Pengujian (STLC)',
  kategori: 'ukpl',
  tag: ['STLC', 'test plan', 'test case', 'V-model', 'prinsip pengujian', 'defect'],
  ringkas: 'Pengujian sebagai proses tersendiri yang berjalan sejajar dengan pembangunan, bukan tahap di ujung.',

  fungsi: `**Menjalankan pengujian sebagai proses tersendiri yang berjalan sejak awal, bukan tahap di ujung.**

Terpakai di:

- **Merencanakan pengujian** tugas akhir atau proyek
- **Bab pengujian** — dokumen test plan dan test case hampir selalu diminta
- **Kerja praktik** — banyak posisi khusus pengujian
- **Menemukan cacat spesifikasi** sebelum kode ditulis

Manfaat terbesarnya sering tidak terduga: **menulis kasus uji memaksa kebutuhan diperiksa.**

Kalau kamu tidak bisa menulis kasus uji untuk sebuah kebutuhan, berarti kebutuhannya **belum cukup jelas** — dan itu ketahuan sebelum satu baris kode ditulis.

Dan kaidah yang paling menentukan: **hasil yang diharapkan ditulis dari spesifikasi, sebelum programnya dijalankan.**`,

  feynman: {
    inti: `Bayangkan membangun rumah. Pengawas yang baik tidak datang di hari serah kunci. Ia sudah membaca **denahnya** sebelum fondasi dicor, karena pintu yang salah letak di denah cukup dihapus, sedangkan pintu yang salah letak di tembok harus dibongkar.

Pengujian bekerja dengan cara yang sama. Ia punya **siklusnya sendiri** yang berjalan sejajar dengan pembangunan: memahami apa yang harus diuji, merencanakan, merancang kasus uji, menyiapkan lingkungan, menjalankan, lalu menutup dengan laporan.

Setiap tahap punya **syarat mulai** dan **syarat selesai**. Pengujian tidak dimulai sebelum ada yang bisa diuji, dan tidak dinyatakan selesai hanya karena waktunya habis.`,
    istilah: [
      { awam: 'pengawas yang membaca denah', teknis: 'review kebutuhan (static testing)' },
      { awam: 'siklus pengujian sendiri', teknis: 'STLC (software testing life cycle)' },
      { awam: 'rencana kerja pengawas', teknis: 'test plan' },
      { awam: 'daftar hal yang akan dicoba', teknis: 'test case' },
      { awam: 'syarat boleh mulai', teknis: 'entry criteria' },
      { awam: 'syarat boleh selesai', teknis: 'exit criteria' },
      { awam: 'laporan akhir pengawas', teknis: 'test summary / closure report' }
    ],
    uji: [
      'Kenapa cacat yang ditemukan di tahap kebutuhan jauh lebih murah diperbaiki?',
      'Apa bedanya exit criteria dengan "waktu pengujian sudah habis"?',
      'Kenapa putaran uji terakhir sebaiknya dijalankan setelah semua perbaikan masuk?'
    ]
  },

  praktik: {
    tujuan: 'Kamu punya dokumen pengujian yang lengkap dan kasus uji yang terbukti bisa gagal.',
    alat: [
      'Spreadsheet untuk test case',
      'Proyekmu sendiri'
    ],
    langkah: [
      { judul: 'Tulis test plan sebelum kode selesai',
        isi: `Isi: apa yang diuji, apa yang **tidak** diuji, siapa yang menguji, kapan, dan **syarat selesai**.

Bagian "apa yang tidak diuji" sama pentingnya — ia mencegah lingkupnya melebar dan membuat harapan jelas.` },
      { judul: 'Tetapkan syarat keluar yang bisa diperiksa',
        isi: `Buruk: *"pengujian selesai"*.

Baik: *"seluruh kasus uji dijalankan, tidak ada cacat tingkat tinggi yang terbuka, cakupan cabang minimal 70 persen"*.

Tanpa syarat yang bisa diperiksa, "selesai" cuma berarti waktunya habis.` },
      { judul: 'Susun kasus uji dari dokumen pasangannya',
        isi: `Ikuti V-Model: kasus uji penerimaan dari kebutuhan pengguna, uji sistem dari spesifikasi, uji unit dari perancangan rinci.

Tulis bersamaan dengan dokumennya, bukan belakangan.` },
      { judul: 'Isi kolom hasil yang diharapkan LEBIH DULU',
        isi: `Ambil dari spesifikasi, bukan dari keluaran program.

Kalau diisi setelah melihat hasilnya, ujimu **tidak pernah bisa gagal** — dan lebih buruk, ia mengunci bug sebagai perilaku resmi.

Enam bulan kemudian, orang yang memperbaiki bug itu akan melihat ujinya gagal dan mengira perbaikannya yang salah.` },
      { judul: 'Alokasikan usaha menurut riwayat cacat',
        isi: `Cacat mengelompok — sekitar 80 persen cacat ada di 20 persen modul.

Periksa riwayat bug proyekmu, lalu beri perhatian lebih pada modul yang sudah pernah bermasalah.

Membagi usaha merata menghabiskan waktu di tempat yang cacatnya memang sedikit.` },
      { judul: 'Tambahkan kasus uji baru secara berkala',
        isi: `Kumpulan uji yang tidak pernah berubah akan berhenti menemukan cacat baru — itu **paradoks pestisida**.

Tambahkan uji baru terutama untuk cacat yang baru ditemukan, dan pertahankan yang lama sebagai penjaga regresi.` },
      { judul: 'Bedakan error, defect, dan failure di laporanmu',
        isi: `- **error** — kekeliruan manusia
- **defect** — cacat di kode
- **failure** — perilaku salah yang teramati

Memakainya dengan tepat membuat laporan cacatmu jauh lebih mudah ditelusuri, dan menunjukkan kamu memahami rantainya.` }
    ],
    cek: [
      'Test plan-mu memuat apa yang tidak diuji dan syarat selesai yang bisa diperiksa',
      'Setiap kolom hasil yang diharapkan diisi dari spesifikasi, bukan dari keluaran program',
      'Kamu memberi perhatian lebih pada modul yang riwayat cacatnya paling banyak'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa siklusnya terpisah',

  konsep: `
Di RPL kamu belajar **SDLC** — siklus hidup pengembangan, dengan pengujian sebagai **salah satu tahap** di dekat ujung.

**STLC** (*Software Testing Life Cycle*) memandangnya berbeda: pengujian punya **siklus hidupnya sendiri**, yang berjalan **sejajar** dengan pembangunan sejak awal.

Perbedaan cara pandang ini punya akibat nyata. Kalau pengujian cuma satu tahap, ia **baru dimulai setelah kode selesai**. Kalau ia siklus tersendiri, **perencanaan dan perancangan kasus ujinya sudah berjalan** ketika kode belum ditulis satu baris pun.

**Enam tahap STLC**

- **Analisis kebutuhan uji** — apa yang perlu diuji, dan apa yang tidak
- **Perencanaan** — ruang lingkup, jadwal, sumber daya, alat bantu → menghasilkan **Test Plan**
- **Perancangan kasus uji** — menyusun kasus uji dan data uji → menghasilkan **Test Case**
- **Penyiapan lingkungan** — menyiapkan tempat pengujian dijalankan
- **Pelaksanaan** — kasus uji dijalankan, hasilnya dicatat, cacat dilaporkan
- **Penutupan** — evaluasi, pelaporan, dan pelajaran yang dipetik

Tiap tahap punya **syarat masuk** (*entry criteria*) dan **syarat keluar** (*exit criteria*). Tanpa itu, "pengujian selesai" cuma berarti "waktunya habis".

**V-Model: pengujian dirancang bersamaan dengan perancangan**

V-Model menempatkan tahap pembangunan di sisi kiri dan tahap pengujian di sisi kanan, saling berpasangan:

- Kebutuhan pengguna ↔ **Acceptance testing**
- Spesifikasi sistem ↔ **System testing**
- Perancangan arsitektur ↔ **Integration testing**
- Perancangan rinci ↔ **Unit testing**

Gagasan pokoknya: **kasus uji untuk sebuah tingkat disusun bersamaan dengan dokumen pasangannya**, bukan belakangan.

Manfaatnya bukan sekadar hemat waktu. Menyusun kasus uji **memaksa** dokumen itu diperiksa: kalau kamu tidak bisa menulis kasus uji untuk sebuah kebutuhan, berarti **kebutuhannya belum cukup jelas** — dan itu ketahuan **sebelum** kode ditulis.

**Tujuh prinsip pengujian**

Diakui luas dan disebut di banyak silabus:

- **Pengujian menunjukkan adanya cacat**, bukan ketiadaannya
- **Pengujian menyeluruh mustahil** — jumlah kombinasinya tak terhingga
- **Uji sedini mungkin** — makin awal cacat ditemukan, makin murah
- **Cacat mengelompok** — sebagian kecil modul memuat sebagian besar cacat
- **Paradoks pestisida** — kasus uji yang sama, diulang terus, berhenti menemukan cacat baru
- **Pengujian bergantung konteks** — cara menguji aplikasi bank ≠ cara menguji permainan
- **Keliru menganggap ketiadaan cacat berarti berguna** — sistem tanpa bug yang tidak dibutuhkan siapa pun tetap gagal

**Cacat mengelompok**, dan akibatnya

Ini pengamatan empiris yang berulang: sekitar **80 persen cacat** terkumpul di sekitar **20 persen modul**.

Akibat praktisnya langsung: **jangan sebar usaha pengujian secara merata.** Modul yang sudah pernah bermasalah **kemungkinan besar masih bermasalah** — beri ia perhatian lebih.

**Paradoks pestisida**

Serangga yang disemprot pestisida yang sama terus-menerus akan **kebal**. Begitu pula perangkat lunak: kasus uji yang tidak pernah berubah **berhenti menemukan cacat baru**, karena cacat yang bisa ia tangkap **sudah tertangkap semua**.

Ini bukan alasan menghapus kasus uji lama — mereka masih menjaga dari **regresi**. Ini alasan **menambah** yang baru.

**Cacat, kesalahan, kegagalan**

Tiga kata yang sering dipakai bergantian padahal berbeda:

- **Error / mistake** — kekeliruan **manusia** saat menulis
- **Defect / fault / bug** — akibatnya **di dalam kode**
- **Failure** — **perilaku salah** yang terlihat saat dijalankan

Satu kekeliruan bisa menimbulkan beberapa cacat; satu cacat bisa menimbulkan banyak kegagalan — atau **tidak satu pun**, kalau baris itu tidak pernah dijalankan.

Cacat yang **tidak pernah menimbulkan kegagalan** tetap cacat. Ia menunggu.

**Dokumen yang dihasilkan**

- **Test Plan** — ruang lingkup, pendekatan, sumber daya, jadwal, risiko
- **Test Case** — id, prasyarat, langkah, data uji, **hasil yang diharapkan**, hasil sesungguhnya, status
- **Test Report** — ringkasan pelaksanaan, cacat yang ditemukan, cakupan, rekomendasi

**Kolom yang paling menentukan** pada Test Case adalah **hasil yang diharapkan**, dan ia **harus ditulis sebelum kasus uji dijalankan**.

Kalau ditulis sesudahnya, kamu akan menulis apa pun yang keluar — dan pengujiannya **tidak pernah bisa gagal**.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# KENAPA "HASIL YANG DIHARAPKAN" HARUS DITULIS DULU\n#\n# URUTAN YANG BENAR:\n#   1. tulis kasus uji + hasil yang DIHARAPKAN\n#   2. jalankan\n#   3. bandingkan\n#\n# URUTAN YANG SALAH (dan sangat lazim):\n#   1. jalankan programnya\n#   2. lihat keluarannya\n#   3. tulis itu sebagai "hasil yang diharapkan"\n#\n# Cara kedua menghasilkan pengujian yang TIDAK PERNAH\n# BISA GAGAL. Ia cuma mencatat apa yang program lakukan,\n# lalu menyatakan itu benar.\n#\n# Pengujian semacam itu mengunci BUG sebagai perilaku\n# resmi -- dan bug itu jadi mustahil diperbaiki nanti,\n# karena "memperbaikinya" akan MEMBUAT UJIAN GAGAL.',
      penjelasan: `
Kesalahan ini terlihat sepele tetapi **membalikkan seluruh gunanya pengujian**, dan ia sangat sering terjadi karena terasa efisien.

Pikirkan apa yang sebenarnya diperiksa sebuah kasus uji. Ia membandingkan **dua hal**:

- Apa yang program **lakukan**
- Apa yang **seharusnya** program lakukan

Nilai perbandingan itu berasal seluruhnya dari kenyataan bahwa **keduanya ditentukan secara terpisah**. Sisi kanan berasal dari **spesifikasi**; sisi kiri berasal dari **kode**.

Kalau kamu mengisi sisi kanan **dengan menyalin sisi kiri**, kamu bukan lagi membandingkan dua hal. Kamu membandingkan sesuatu **dengan dirinya sendiri**, dan hasilnya selalu cocok.

Pengujian seperti itu **tidak bisa gagal** — bukan karena programnya benar, melainkan karena **tidak ada yang diperiksa**.

Dan akibatnya lebih buruk daripada sekadar tidak berguna.

Bayangkan programnya punya bug: fungsi menghitung diskon memberi 12 persen padahal seharusnya 10. Kamu menjalankannya, melihat angka 12, dan menuliskannya sebagai hasil yang diharapkan.

Sekarang bug itu **berubah status menjadi perilaku resmi**. Enam bulan kemudian, seseorang menemukan kekeliruannya dan memperbaikinya menjadi 10 persen.

**Ujiannya gagal.** Dan orang berikutnya yang melihat kegagalan itu akan menyimpulkan bahwa **perbaikannya yang salah**, lalu mengembalikan bugnya.

Kamu tidak cuma gagal menangkap bug. Kamu **memasang penjaga untuknya**.

Inilah alasan **TDD** menaruh penulisan uji **sebelum** kode: bukan karena urutan itu sakral, melainkan karena ia **memaksa** sisi kanan ditentukan tanpa melihat sisi kiri. Kalau ujinya ditulis lebih dulu, mustahil menyalin keluaran program yang belum ada.

Kaidah praktisnya: **kasus uji yang belum pernah kamu lihat gagal, belum terbukti bisa gagal.** Sebelum memercayainya, rusak sengaja kodenya sebentar dan pastikan ujinya menangkap.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Siklus hidup pengujian & dokumennya
# ============================================

# --------------------------------------------
# 1. Enam tahap STLC beserta syarat masuk/keluar
# --------------------------------------------
STLC = [
    ("Analisis kebutuhan uji",
     "SRS sudah disetujui",
     "daftar yang diuji & tidak diuji disepakati",
     "-"),
    ("Perencanaan",
     "kebutuhan uji sudah dianalisis",
     "test plan disetujui",
     "Test Plan"),
    ("Perancangan kasus uji",
     "test plan disetujui",
     "kasus uji ditinjau & disetujui",
     "Test Case, data uji"),
    ("Penyiapan lingkungan",
     "kasus uji siap",
     "lingkungan berhasil diuji-asap",
     "-"),
    ("Pelaksanaan",
     "lingkungan & kasus uji siap",
     "semua kasus uji dijalankan, cacat dilaporkan",
     "log hasil, laporan cacat"),
    ("Penutupan",
     "pelaksanaan selesai",
     "syarat keluar terpenuhi & disepakati",
     "Test Report"),
]

print("--- enam tahap STLC ---")
for nama, masuk, keluar, dokumen in STLC:
    print("  " + nama)
    print("      syarat masuk : " + masuk)
    print("      syarat keluar: " + keluar)
    print("      menghasilkan : " + dokumen)

print("")
print("  Tanpa syarat keluar yang disepakati, 'pengujian selesai'")
print("  cuma berarti 'waktunya habis'.")


# --------------------------------------------
# 2. V-Model: tiap dokumen punya pasangan ujinya
# --------------------------------------------
print("")
print("--- V-Model: pasangan dokumen dan pengujiannya ---")
V = [
    ("Kebutuhan pengguna",   "Acceptance testing",
     "apakah sistem memenuhi kebutuhan PENGGUNA"),
    ("Spesifikasi sistem",   "System testing",
     "apakah sistem memenuhi SPESIFIKASINYA"),
    ("Perancangan arsitektur","Integration testing",
     "apakah modul-modul bekerja sama dengan benar"),
    ("Perancangan rinci",    "Unit testing",
     "apakah tiap fungsi bekerja sendiri-sendiri"),
]
print("  " + "dokumen (kiri)".ljust(26) + "pengujian (kanan)".ljust(22) +
      "memeriksa")
for kiri, kanan, periksa in V:
    print("  " + kiri.ljust(26) + kanan.ljust(22) + periksa)

print("")
print("  Kasus uji disusun BERSAMAAN dengan dokumen pasangannya,")
print("  bukan belakangan. Manfaatnya bukan sekadar hemat waktu:")
print("  kalau kamu TIDAK BISA menulis kasus uji untuk sebuah")
print("  kebutuhan, berarti kebutuhannya belum cukup jelas --")
print("  dan itu ketahuan SEBELUM kode ditulis.")


# --------------------------------------------
# 3. Tujuh prinsip pengujian
# --------------------------------------------
print("")
print("--- tujuh prinsip pengujian ---")
PRINSIP = [
    ("Menunjukkan adanya cacat",
     "bukan membuktikan ketiadaannya"),
    ("Pengujian menyeluruh mustahil",
     "jumlah kombinasi masukan praktis tak terhingga"),
    ("Uji sedini mungkin",
     "makin awal ditemukan, makin murah diperbaiki"),
    ("Cacat mengelompok",
     "sebagian kecil modul memuat sebagian besar cacat"),
    ("Paradoks pestisida",
     "kasus uji yang sama berhenti menemukan cacat baru"),
    ("Bergantung konteks",
     "menguji aplikasi bank tidak sama dengan menguji permainan"),
    ("Ketiadaan cacat itu menyesatkan",
     "sistem tanpa bug yang tak dibutuhkan siapa pun tetap gagal"),
]
for i, (nama, arti) in enumerate(PRINSIP, 1):
    print("  " + str(i) + ". " + nama)
    print("     " + arti)


# --------------------------------------------
# 4. Kenapa "pengujian menyeluruh mustahil"
# --------------------------------------------
print("")
print("--- kenapa menguji SEMUA kemungkinan mustahil ---")
KASUS = [
    ("Satu kolom umur (0-150)",              151),
    ("Satu kolom teks 8 huruf kecil",        26 ** 8),
    ("Formulir 5 kolom teks 8 huruf",        (26 ** 8) ** 5),
]
for nama, jumlah in KASUS:
    if jumlah < 1e6:
        besar = format(jumlah, ",d").replace(",", ".")
    else:
        besar = "%.2e" % jumlah
    detik = jumlah / 1_000_000          # anggap 1 juta uji per detik
    if detik < 60:
        lama = "%.4f detik" % detik
    elif detik < 86400 * 365:
        lama = "%.1f hari" % (detik / 86400)
    else:
        lama = "%.2e tahun" % (detik / 86400 / 365)
    print("  " + nama.ljust(34) + besar.rjust(12) +
          " kemungkinan   " + lama)

print("")
print("  Bahkan pada sejuta uji per detik, satu formulir")
print("  sederhana butuh waktu melampaui umur alam semesta.")
print("")
print("  Karena itu pengujian selalu soal MEMILIH -- dan")
print("  teknik perancangan kasus uji ada untuk memilih")
print("  yang paling mungkin menemukan cacat.")


# --------------------------------------------
# 5. Cacat mengelompok: jangan sebar usaha merata
# --------------------------------------------
print("")
print("--- cacat mengelompok ---")
MODUL = [
    ("Pembayaran",     2400, 47),
    ("Laporan",        1800,  3),
    ("Autentikasi",     900, 21),
    ("Profil",          600,  2),
    ("Notifikasi",      500,  1),
    ("Pengaturan",      400,  1),
]
total_cacat = sum(c for _, _, c in MODUL)
total_baris = sum(b for _, b, _ in MODUL)

print("  " + "modul".ljust(15) + "baris".rjust(7) + "cacat".rjust(7) +
      "cacat/kbaris".rjust(14) + "  porsi cacat")
for nama, baris, cacat in sorted(MODUL, key=lambda m: -m[2]):
    kepadatan = cacat / baris * 1000
    porsi = cacat / total_cacat * 100
    batang = "#" * int(round(porsi / 2))
    print("  " + nama.ljust(15) + str(baris).rjust(7) +
          str(cacat).rjust(7) + ("%.1f" % kepadatan).rjust(14) +
          ("  %4.1f%% " % porsi) + batang)

dua = sorted(MODUL, key=lambda m: -m[2])[:2]
porsi_cacat = sum(c for _, _, c in dua) / total_cacat * 100
porsi_baris = sum(b for _, b, _ in dua) / total_baris * 100
print("")
print("  Dua modul teratas memuat %.0f%% cacat" % porsi_cacat)
print("  padahal cuma %.0f%% dari seluruh baris kode." % porsi_baris)
print("")
print("  Menyebar usaha pengujian MERATA berarti menghabiskan")
print("  waktu di tempat yang cacatnya sedikit. Modul yang")
print("  sudah pernah bermasalah kemungkinan besar MASIH")
print("  bermasalah -- beri ia perhatian lebih.")


# --------------------------------------------
# 6. Paradoks pestisida
# --------------------------------------------
print("")
print("--- paradoks pestisida ---")
print("  " + "putaran".rjust(8) + "kasus uji".rjust(11) +
      "cacat baru ditemukan".rjust(22))
kasus = 40
sisa_tertangkap = 18       # cacat yang bisa ditangkap kumpulan uji ini
for putaran in range(1, 6):
    ditemukan = sisa_tertangkap
    sisa_tertangkap = 0     # sudah habis setelah putaran pertama
    print("  " + str(putaran).rjust(8) + str(kasus).rjust(11) +
          str(ditemukan).rjust(22))

print("")
print("  Kumpulan uji yang tidak pernah berubah akan berhenti")
print("  menemukan cacat baru -- karena cacat yang BISA ia")
print("  tangkap sudah tertangkap semua di putaran pertama.")
print("")
print("  Ini BUKAN alasan menghapus uji lama: mereka masih")
print("  menjaga dari regresi. Ini alasan MENAMBAH yang baru.")


# --------------------------------------------
# 7. Error, defect, failure
# --------------------------------------------
print("")
print("--- membedakan error, defect, dan failure ---")
RANTAI = [
    ("ERROR (kekeliruan manusia)",
     "programmer salah membaca spesifikasi: mengira diskon 12%"),
    ("DEFECT (cacat di kode)",
     "baris 'diskon = total * 0.12' padahal seharusnya 0.10"),
    ("FAILURE (kegagalan saat jalan)",
     "pelanggan dikenai tagihan lebih murah dari seharusnya"),
]
for nama, contoh in RANTAI:
    print("  " + nama)
    print("      " + contoh)

print("")
print("  Satu error bisa menimbulkan BEBERAPA defect.")
print("  Satu defect bisa menimbulkan BANYAK failure --")
print("  atau TIDAK SATU PUN, kalau barisnya tak pernah dijalankan.")
print("")
print("  Cacat yang belum pernah menimbulkan kegagalan TETAP")
print("  cacat. Ia cuma sedang menunggu.")


# --------------------------------------------
# 8. Isi sebuah Test Case
# --------------------------------------------
print("")
print("--- contoh Test Case ---")
KASUS_UJI = {
    "ID":                "TC-LOGIN-004",
    "Modul":             "Autentikasi",
    "Prasyarat":         "Akun 'haikal' terdaftar & aktif",
    "Langkah":           "1) buka halaman masuk  "
                         "2) isi username 'haikal'  "
                         "3) isi sandi salah  "
                         "4) tekan Masuk",
    "Data uji":          "username=haikal, password=salah123",
    "Hasil diharapkan":  "ditolak; pesan 'Username atau kata sandi salah'; "
                         "tetap di halaman masuk",
    "Hasil sebenarnya":  "(diisi SETELAH dijalankan)",
    "Status":            "(lulus / gagal)",
}
for k, v in KASUS_UJI.items():
    tanda = "   <-- ditulis SEBELUM dijalankan" if k == "Hasil diharapkan" else ""
    print("  " + (k + ":").ljust(20) + v + tanda)

print("")
print("  Kalau 'hasil diharapkan' diisi SETELAH melihat keluaran")
print("  program, pengujiannya TIDAK PERNAH BISA GAGAL -- ia cuma")
print("  mencatat apa yang program lakukan lalu menyebutnya benar.")


# --------------------------------------------
# 9. Membuktikan sebuah uji benar-benar bisa gagal
# --------------------------------------------
print("")
print("--- uji yang belum pernah gagal, belum terbukti bisa gagal ---")

def diskon_benar(total):
    return total * 0.10

def diskon_cacat(total):
    return total * 0.12

def uji_diskon(fungsi):
    """Hasil diharapkan ditulis dari SPESIFIKASI: diskon 10%."""
    return abs(fungsi(200_000) - 20_000) < 0.01

print("  spesifikasi: diskon 10 persen")
print("  hasil diharapkan untuk total 200.000 -> 20.000")
print("")
print("  versi benar  -> uji %s" % ("LULUS" if uji_diskon(diskon_benar) else "GAGAL"))
print("  versi cacat  -> uji %s" % ("LULUS" if uji_diskon(diskon_cacat) else "GAGAL"))
print("")
print("  Uji ini terbukti BISA membedakan keduanya.")
print("  Kalau versi cacat pun LULUS, ujinya yang tidak berguna --")
print("  bukan kodenya yang benar.")
print("")
print("  Karena itu: sebelum memercayai sebuah uji, rusak sengaja")
print("  kodenya sebentar dan pastikan ujinya menangkap.")`
  },

  output: `--- enam tahap STLC ---
  Analisis kebutuhan uji
      syarat masuk : SRS sudah disetujui
      syarat keluar: daftar yang diuji & tidak diuji disepakati
      menghasilkan : -
  Perencanaan
      syarat masuk : kebutuhan uji sudah dianalisis
      syarat keluar: test plan disetujui
      menghasilkan : Test Plan
  Perancangan kasus uji
      syarat masuk : test plan disetujui
      syarat keluar: kasus uji ditinjau & disetujui
      menghasilkan : Test Case, data uji
  Penyiapan lingkungan
      syarat masuk : kasus uji siap
      syarat keluar: lingkungan berhasil diuji-asap
      menghasilkan : -
  Pelaksanaan
      syarat masuk : lingkungan & kasus uji siap
      syarat keluar: semua kasus uji dijalankan, cacat dilaporkan
      menghasilkan : log hasil, laporan cacat
  Penutupan
      syarat masuk : pelaksanaan selesai
      syarat keluar: syarat keluar terpenuhi & disepakati
      menghasilkan : Test Report

  Tanpa syarat keluar yang disepakati, 'pengujian selesai'
  cuma berarti 'waktunya habis'.

--- V-Model: pasangan dokumen dan pengujiannya ---
  dokumen (kiri)            pengujian (kanan)     memeriksa
  Kebutuhan pengguna        Acceptance testing    apakah sistem memenuhi kebutuhan PENGGUNA
  Spesifikasi sistem        System testing        apakah sistem memenuhi SPESIFIKASINYA
  Perancangan arsitektur    Integration testing   apakah modul-modul bekerja sama dengan benar
  Perancangan rinci         Unit testing          apakah tiap fungsi bekerja sendiri-sendiri

  Kasus uji disusun BERSAMAAN dengan dokumen pasangannya,
  bukan belakangan. Manfaatnya bukan sekadar hemat waktu:
  kalau kamu TIDAK BISA menulis kasus uji untuk sebuah
  kebutuhan, berarti kebutuhannya belum cukup jelas --
  dan itu ketahuan SEBELUM kode ditulis.

--- tujuh prinsip pengujian ---
  1. Menunjukkan adanya cacat
     bukan membuktikan ketiadaannya
  2. Pengujian menyeluruh mustahil
     jumlah kombinasi masukan praktis tak terhingga
  3. Uji sedini mungkin
     makin awal ditemukan, makin murah diperbaiki
  4. Cacat mengelompok
     sebagian kecil modul memuat sebagian besar cacat
  5. Paradoks pestisida
     kasus uji yang sama berhenti menemukan cacat baru
  6. Bergantung konteks
     menguji aplikasi bank tidak sama dengan menguji permainan
  7. Ketiadaan cacat itu menyesatkan
     sistem tanpa bug yang tak dibutuhkan siapa pun tetap gagal

--- kenapa menguji SEMUA kemungkinan mustahil ---
  Satu kolom umur (0-150)                    151 kemungkinan   0.0002 detik
  Satu kolom teks 8 huruf kecil         2.09e+11 kemungkinan   2.4 hari
  Formulir 5 kolom teks 8 huruf         3.97e+56 kemungkinan   1.26e+43 tahun

  Bahkan pada sejuta uji per detik, satu formulir
  sederhana butuh waktu melampaui umur alam semesta.

  Karena itu pengujian selalu soal MEMILIH -- dan
  teknik perancangan kasus uji ada untuk memilih
  yang paling mungkin menemukan cacat.

--- cacat mengelompok ---
  modul            baris  cacat  cacat/kbaris  porsi cacat
  Pembayaran        2400     47          19.6  62.7% ###############################
  Autentikasi        900     21          23.3  28.0% ##############
  Laporan           1800      3           1.7   4.0% ##
  Profil             600      2           3.3   2.7% #
  Notifikasi         500      1           2.0   1.3% #
  Pengaturan         400      1           2.5   1.3% #

  Dua modul teratas memuat 91% cacat
  padahal cuma 50% dari seluruh baris kode.

  Menyebar usaha pengujian MERATA berarti menghabiskan
  waktu di tempat yang cacatnya sedikit. Modul yang
  sudah pernah bermasalah kemungkinan besar MASIH
  bermasalah -- beri ia perhatian lebih.

--- paradoks pestisida ---
   putaran  kasus uji  cacat baru ditemukan
         1         40                    18
         2         40                     0
         3         40                     0
         4         40                     0
         5         40                     0

  Kumpulan uji yang tidak pernah berubah akan berhenti
  menemukan cacat baru -- karena cacat yang BISA ia
  tangkap sudah tertangkap semua di putaran pertama.

  Ini BUKAN alasan menghapus uji lama: mereka masih
  menjaga dari regresi. Ini alasan MENAMBAH yang baru.

--- membedakan error, defect, dan failure ---
  ERROR (kekeliruan manusia)
      programmer salah membaca spesifikasi: mengira diskon 12%
  DEFECT (cacat di kode)
      baris 'diskon = total * 0.12' padahal seharusnya 0.10
  FAILURE (kegagalan saat jalan)
      pelanggan dikenai tagihan lebih murah dari seharusnya

  Satu error bisa menimbulkan BEBERAPA defect.
  Satu defect bisa menimbulkan BANYAK failure --
  atau TIDAK SATU PUN, kalau barisnya tak pernah dijalankan.

  Cacat yang belum pernah menimbulkan kegagalan TETAP
  cacat. Ia cuma sedang menunggu.

--- contoh Test Case ---
  ID:                 TC-LOGIN-004
  Modul:              Autentikasi
  Prasyarat:          Akun 'haikal' terdaftar & aktif
  Langkah:            1) buka halaman masuk  2) isi username 'haikal'  3) isi sandi salah  4) tekan Masuk
  Data uji:           username=haikal, password=salah123
  Hasil diharapkan:   ditolak; pesan 'Username atau kata sandi salah'; tetap di halaman masuk   <-- ditulis SEBELUM dijalankan
  Hasil sebenarnya:   (diisi SETELAH dijalankan)
  Status:             (lulus / gagal)

  Kalau 'hasil diharapkan' diisi SETELAH melihat keluaran
  program, pengujiannya TIDAK PERNAH BISA GAGAL -- ia cuma
  mencatat apa yang program lakukan lalu menyebutnya benar.

--- uji yang belum pernah gagal, belum terbukti bisa gagal ---
  spesifikasi: diskon 10 persen
  hasil diharapkan untuk total 200.000 -> 20.000

  versi benar  -> uji LULUS
  versi cacat  -> uji GAGAL

  Uji ini terbukti BISA membedakan keduanya.
  Kalau versi cacat pun LULUS, ujinya yang tidak berguna --
  bukan kodenya yang benar.

  Karena itu: sebelum memercayai sebuah uji, rusak sengaja
  kodenya sebentar dan pastikan ujinya menangkap.`,

  proyek: [
    {
      nama: 'GTAVerse (proyek UKPL kelompok, Laravel 12)',
      isi: `GTAVerse, portal berita dan ensiklopedia game, sempat tayang **tanpa pengujian terencana**, jadi mutunya belum pernah diukur. Proyek UKPL lalu menjalankan pengujiannya dalam beberapa putaran dari September sampai Desember: artikel ilmiah berbasis black box dan white box, UAT per modul, pengujian berorientasi objek, lalu laporan akhir.

Dua kebiasaan penutupannya layak ditiru. Putaran terakhir sengaja dijalankan **setelah** tiga cacat terakhir diperbaiki, supaya angka di laporan menggambarkan kode yang akan diunggah. Dan status akhirnya ditulis **CONDITIONAL PASS**, bukan lulus penuh: perbaikan harus diunggah ke hosting dan diperiksa ulang di sana, karena pemeriksaan hari itu menunjukkan situs produksi masih menjalankan versi lama.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mulai merancang kasus uji setelah kode selesai ditulis.',
      kenapa: 'STLC berjalan sejajar dengan pembangunan, sehingga perancangan kasus uji seharusnya sudah selesai sebelum kode ada. Menundanya menghilangkan manfaat terbesarnya, yaitu memaksa dokumen kebutuhan diperiksa: kalau kasus uji tidak bisa ditulis untuk sebuah kebutuhan, berarti kebutuhannya belum cukup jelas.',
      benar: 'Susun kasus uji bersamaan dengan dokumen pasangannya menurut V-Model, dan perlakukan kesulitan menulisnya sebagai temuan tentang kebutuhannya.'
    },
    {
      salah: 'Mengisi kolom hasil yang diharapkan setelah menjalankan programnya.',
      kenapa: 'Kasus uji bekerja dengan membandingkan apa yang program lakukan terhadap apa yang seharusnya, dan nilainya berasal dari kenyataan bahwa keduanya ditentukan terpisah. Menyalin keluaran program ke kolom harapan membuat perbandingannya menjadi sesuatu dengan dirinya sendiri, sehingga ujinya tidak pernah bisa gagal.',
      benar: 'Tulis hasil yang diharapkan dari spesifikasi sebelum kasus uji dijalankan, dan buktikan ujinya bisa gagal dengan merusak kodenya sengaja sekali.'
    },
    {
      salah: 'Menyebar usaha pengujian secara merata ke seluruh modul.',
      kenapa: 'Cacat mengelompok, sehingga sebagian kecil modul memuat sebagian besar cacat. Pembagian yang merata menghabiskan waktu di modul yang cacatnya memang sedikit, sementara modul yang paling bermasalah kurang diperiksa.',
      benar: 'Alokasikan usaha berdasarkan riwayat cacat dan tingkat risiko, dan beri perhatian lebih pada modul yang sudah pernah bermasalah.'
    },
    {
      salah: 'Menganggap kumpulan uji yang selalu lulus sebagai tanda mutu yang baik.',
      kenapa: 'Paradoks pestisida menyatakan kasus uji yang tidak pernah berubah akan berhenti menemukan cacat baru karena cacat yang bisa ia tangkap sudah habis tertangkap. Kumpulan uji yang selalu hijau bisa berarti kodenya baik, atau bisa berarti ujinya sudah tidak menguji apa-apa lagi.',
      benar: 'Tambahkan kasus uji baru secara berkala, terutama untuk cacat yang baru ditemukan, dan pertahankan yang lama sebagai penjaga regresi.'
    },
    {
      salah: 'Memakai kata error, defect, dan failure secara bergantian.',
      kenapa: 'Ketiganya menunjuk tahap yang berbeda pada satu rantai: kekeliruan manusia menghasilkan cacat di kode, dan cacat itu baru menjadi kegagalan ketika barisnya dijalankan. Menyamakannya membuat laporan cacat kabur dan menyulitkan penelusuran sebabnya.',
      benar: 'Sebut error untuk kekeliruan manusia, defect untuk cacat di kode, dan failure untuk perilaku salah yang teramati saat program berjalan.'
    },
    {
      salah: 'Menyatakan pengujian selesai tanpa syarat keluar yang disepakati lebih dulu.',
      kenapa: 'Tanpa syarat keluar, pernyataan selesai hanya berarti waktunya habis atau tenggatnya tiba. Tidak ada dasar untuk menilai apakah cakupannya memadai, dan keputusan merilis diambil tanpa ukuran.',
      benar: 'Tetapkan syarat masuk dan keluar untuk tiap tahap STLC sejak perencanaan, misalnya cakupan cabang minimal sekian persen dan tidak ada cacat tingkat tinggi yang terbuka.'
    }
  ],

  analogi: `Bayangkan **inspeksi bangunan**.

**Cara yang buruk** adalah menunggu gedungnya berdiri sepenuhnya, lalu memanggil inspektur dan berkata: *"silakan periksa."*

Inspektur itu masuk, dan ia menghadapi dua persoalan sekaligus.

Pertama, **banyak yang tidak bisa lagi diperiksa** — pondasi sudah tertutup lantai, kabel sudah tertutup tembok. Ia cuma bisa menilai apa yang **masih terlihat**.

Kedua, dan lebih buruk: kalau ia menemukan masalah pada pondasi, **memperbaikinya berarti membongkar gedungnya**.

**Cara yang benar** — dan inilah **STLC** — adalah inspektur bekerja **sejak gambar teknik disetujui**, dengan **jadwal pemeriksaannya sendiri** yang berjalan sejajar dengan pembangunan.

Sebelum pondasi dicor, ia sudah menyiapkan **daftar apa yang akan diperiksa**. Dan itulah **V-Model**: setiap tahap pembangunan **punya pasangan pemeriksaannya**, dan daftar pemeriksaan disusun **bersamaan dengan gambarnya**.

Sekarang perhatikan manfaat yang tidak terduga dari menyusun daftar itu **lebih dulu**.

Kalau inspektur membaca gambar dan berkata *"saya tidak tahu bagaimana memeriksa apakah ini sesuai — gambarnya tidak menyebutkan ukurannya"* — maka ia **baru saja menemukan cacat pada gambar**, sebelum satu sak semen pun dibeli.

Itu **bukan pekerjaan pengujian**. Itu **hadiah dari** pekerjaan pengujian.

Sekarang bagian yang paling penting: **kolom "hasil yang diharapkan"**.

Bayangkan inspektur yang **mengukur tebal tembok dulu**, mendapat 12 sentimeter, lalu menuliskan di lembar pemeriksaannya: *"tebal tembok seharusnya 12 cm — SESUAI."*

Ia tidak sedang memeriksa apa pun. Ia sedang **mencatat**, lalu menyebut catatannya sebagai standar.

Dan akibatnya berlapis. Kalau tembok itu **memang seharusnya 15 sentimeter**, maka kesalahannya kini **tercatat sebagai standar resmi**.

Tahun depan, ada yang menyadari kekeliruannya dan membangun tembok 15 sentimeter dengan benar.

Lembar pemeriksaan menyatakan: **TIDAK SESUAI.**

Dan orang berikutnya akan **membongkar tembok yang benar**, untuk menyesuaikannya dengan catatan yang salah.`,

  latihan: [
    'Jelaskan perbedaan SDLC dan STLC, dan sebutkan akibat praktis dari memandang pengujian sebagai siklus tersendiri.',
    'Sebutkan enam tahap STLC beserta dokumen yang dihasilkan masing-masing.',
    'Jelaskan apa itu V-Model, dan sebutkan empat pasangan dokumen dengan tingkat pengujiannya.',
    'Sebutkan tujuh prinsip pengujian beserta arti singkatnya.',
    'Jelaskan prinsip cacat mengelompok dan apa akibatnya bagi cara mengalokasikan usaha pengujian.',
    'Jelaskan paradoks pestisida, dan jelaskan kenapa ia bukan alasan menghapus kasus uji lama.',
    'Jelaskan perbedaan error, defect, dan failure dengan satu rantai contoh yang menghubungkan ketiganya.',
    'Jelaskan kenapa kolom hasil yang diharapkan harus ditulis sebelum kasus uji dijalankan, dan apa yang terjadi kalau ditulis sesudahnya.',
    'Tulis satu Test Case lengkap untuk fitur pendaftaran akun, dengan seluruh kolom terisi kecuali hasil sebenarnya.'
  ]
});

TOPICS.push({
  id: 'ukpl-teknik-lanjut',
  judul: 'Teknik Perancangan Kasus Uji',
  kategori: 'ukpl',
  tag: ['decision table', 'state transition', 'cyclomatic complexity', 'basis path', 'grey box'],
  ringkas: 'Cara memilih sedikit kasus uji yang menemukan banyak cacat — termasuk menghitung jumlah minimalnya.',

  fungsi: `**Memilih sedikit kasus uji yang menemukan banyak cacat.**

Menguji semua kemungkinan mustahil, jadi seluruh keterampilan pengujian adalah keterampilan **memilih**.

Terpakai di:

- **Merancang kasus uji** yang efisien
- **Menghitung jumlah minimalnya** dengan cyclomatic complexity
- **Menemukan lubang spesifikasi** lewat decision table
- **Menguji alur berkeadaan** — status pesanan, alur persetujuan

Yang paling sering terlewat: **perpindahan keadaan yang TIDAK sah**.

Jumlahnya jauh lebih banyak daripada yang sah, dan justru di situ cacat bersembunyi — karena programmer memikirkan alur normal dan lupa apa yang terjadi kalau tombol ditekan dua kali.`,

  feynman: {
    inti: `Menguji semua kemungkinan itu mustahil, jadi keterampilan pengujian adalah keterampilan **memilih**.

**Tabel keputusan** seperti daftar periksa semua kombinasi saklar. Kalau sebuah lampu bergantung pada dua saklar, ada empat keadaan, dan setiap keadaan harus punya jawaban. Kombinasi yang tidak punya jawaban di spesifikasi adalah lubang yang ditemukan sebelum satu baris kode diuji.

**Cyclomatic complexity** seperti menghitung jalan tembus di peta sebuah kampung: berapa rute berbeda yang harus ditempuh supaya setiap ruas jalan pernah dilewati minimal sekali. Angka itu memberi **jumlah minimal** kasus uji white box untuk satu fungsi.

**Uji transisi status** memeriksa perpindahan keadaan, misalnya draf ke terjadwal ke terbit, termasuk perpindahan yang seharusnya **tidak** boleh terjadi.`,
    istilah: [
      { awam: 'daftar semua kombinasi saklar', teknis: 'decision table testing' },
      { awam: 'kombinasi yang tidak punya jawaban', teknis: 'lubang spesifikasi' },
      { awam: 'jumlah rute tembus di peta', teknis: 'cyclomatic complexity V(G)' },
      { awam: 'peta jalan sebuah fungsi', teknis: 'flow graph' },
      { awam: 'rute yang masing-masing membawa ruas baru', teknis: 'basis path (jalur independen)' },
      { awam: 'perpindahan keadaan', teknis: 'state transition testing' }
    ],
    uji: [
      'Fungsi dengan V(G) = 4 butuh minimal berapa kasus uji basis path, dan kenapa?',
      'Kenapa tabel keputusan bisa menemukan cacat spesifikasi sebelum kodenya diuji?',
      'Kenapa perpindahan status yang terlarang juga harus diuji?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menghitung jumlah kasus uji minimal dan merancangnya dengan teknik yang tepat untuk tiap jenis logika.`,
    alat: [
      'Python 3',
      'Spreadsheet',
      'Kode dari proyekmu sendiri'
    ],
    langkah: [
      { judul: 'Hitung cyclomatic complexity fungsimu',
        isi: `Hitung: jumlah \`if\`, \`elif\`, \`while\`, \`for\`, \`case\`, \`except\`, ditambah setiap \`and\` dan \`or\` di dalam syarat, lalu tambah satu.

Yang paling sering terlewat adalah \`and\` dan \`or\` — satu \`if\` dengan tiga syarat berarti empat, bukan dua.

Angka itu adalah **jumlah kasus uji minimalmu**.` },
      { judul: 'Pakai alat untuk memeriksa',
        isi: `- \`pip install radon\` lalu \`radon cc -s berkasmu.py\`

Bandingkan dengan hitungan tanganmu. Kalau berbeda, biasanya kamu melewatkan operator logika.

Perlakukan nilai di atas sepuluh sebagai peringatan untuk **memecah fungsinya**, bukan sekadar menulis lebih banyak uji.` },
      { judul: 'Susun decision table untuk aturan berlapis',
        isi: `Untuk aturan dengan beberapa syarat, buat tabel **semua** kombinasinya — \`2^n\` baris.

Isi kolom tindakannya. Sel yang **kosong** berarti aturannya belum ditetapkan siapa pun.

Itu temuan spesifikasi, dan jauh lebih berharga daripada temuan bug.` },
      { judul: 'Buat matriks keadaan dikali aksi',
        isi: `Untuk alur berkeadaan, buat tabel: baris keadaan, kolom aksi.

Isi sel yang sah dengan keadaan tujuannya, dan tandai yang tidak sah.

Hitung keduanya — yang tidak sah biasanya jauh lebih banyak.` },
      { judul: 'Uji perpindahan yang TIDAK sah',
        isi: `Uji: membatalkan pesanan yang sudah selesai, membayar dua kali, mengirim barang yang belum dibayar.

Ketiganya harus **ditolak** dengan pesan yang jelas.

Ini kelompok kasus uji yang paling sering dilewatkan, dan paling sering menemukan bug.` },
      { judul: 'Pakai matrix testing pada variabel',
        isi: `Daftar variabel yang dipakai sebuah modul beserta cara pemakaiannya.

Cari yang **ditulis tetapi tidak pernah dibaca** — itu kode mati. Dan yang **dibaca sebelum diisi** — itu cacat.

Keduanya ketahuan tanpa membaca seluruh kodenya.` },
      { judul: 'Terapkan pattern testing',
        isi: `Telaah riwayat bug proyekmu dan cari **pola** — jenis kesalahan yang berulang di modul berbeda.

Lalu cari modul lain yang belum diuji dengan pola itu.

Ini masuk akal justru karena cacat mengelompok: kesalahan yang pernah terjadi cenderung terulang di kode yang ditulis dengan cara serupa.` }
    ],
    cek: [
      'Hitungan tanganmu cocok dengan hasil radon',
      'Decision table-mu tidak punya sel kosong yang belum ditetapkan',
      'Setiap perpindahan keadaan yang tidak sah ditolak dengan pesan jelas'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa jumlahnya bisa dihitung',

  konsep: `
Menguji semua kemungkinan **mustahil**. Karena itu seluruh teknik di bawah ini punya satu tujuan yang sama: **memilih sedikit kasus uji yang paling mungkin menemukan cacat**.

Di RPL kamu sudah belajar dua yang paling dasar — **equivalence partitioning** dan **boundary value analysis**. Berikut yang lebih rumit.

**Decision table testing**

Dipakai ketika keputusan bergantung pada **beberapa syarat yang saling berkaitan**.

Tabelnya menyusun **semua kombinasi syarat** beserta tindakan yang seharusnya. Untuk *n* syarat biner, ada **2ⁿ** kombinasi.

Manfaat terbesarnya bukan menemukan cacat pada kode, melainkan **menemukan lubang pada spesifikasi**. Ketika kamu mengisi tabelnya, kombinasi yang **belum ditentukan jawabannya** langsung terlihat sebagai sel kosong.

Setelah tabel lengkap, kolom yang **tindakannya sama dan syaratnya tidak berpengaruh** bisa digabung — disebut penyederhanaan dengan *don't care*.

**State transition testing**

Dipakai ketika sistem punya **keadaan** dan perilakunya bergantung pada **keadaan sekarang**, bukan cuma pada masukan.

Contoh: mesin ATM, status pesanan, alur persetujuan, pemutar musik.

Yang diuji ada empat macam:

- Setiap **keadaan** bisa dicapai
- Setiap **perpindahan sah** berjalan
- Setiap **perpindahan tidak sah** ditolak
- Setiap **keadaan akhir** bisa dicapai dari keadaan awal

**Perpindahan tidak sah justru yang paling sering bermasalah** — karena programmer memikirkan alur normal, dan lupa apa yang terjadi kalau pengguna menekan "Bayar" dua kali.

**Cyclomatic complexity**

Ukuran dari **Thomas McCabe (1976)**: berapa banyak **jalur bebas linier** di dalam sebuah fungsi.

Cara menghitungnya yang paling praktis: **jumlah titik keputusan + 1**.

Titik keputusan adalah setiap \`if\`, \`elif\`, \`while\`, \`for\`, \`case\`, dan setiap operator \`and\` / \`or\` di dalam syarat.

Angkanya berguna karena **dua hal sekaligus**:

- Ia adalah **batas atas** jumlah kasus uji yang dibutuhkan untuk *branch coverage*
- Ia adalah **batas bawah** jumlah jalur yang harus dilalui untuk *basis path coverage*

Jadi ia sekaligus menjawab *"seberapa rumit fungsi ini?"* dan *"berapa kasus uji minimal yang saya butuhkan?"*

**Patokan yang lazim dipakai:**

- **1–10** — sederhana, risiko rendah
- **11–20** — cukup rumit, risiko sedang
- **21–50** — rumit, risiko tinggi
- **> 50** — sangat rumit, hampir tidak bisa diuji dengan baik

**Basis path testing**

Memakai cyclomatic complexity untuk menentukan **berapa jalur** yang harus diuji, lalu memilih **jalur bebas linier** — jalur yang masing-masing memuat **setidaknya satu sisi baru** yang belum dilalui jalur sebelumnya.

**Grey box testing**

Di antara black box dan white box: penguji **tahu sebagian** struktur dalamnya — biasanya skema basis data, rancangan antarmuka, atau alur data — tetapi **tidak melihat seluruh kodenya**.

Dua teknik yang disebut di silabus:

- **Matrix testing** — memeriksa variabel yang dipakai sebuah modul, lalu menilai risiko dan pemakaiannya. Variabel yang **tidak pernah dipakai** atau **dipakai tanpa diisi** langsung ketahuan.
- **Pattern testing** — menelaah **cacat masa lalu** untuk menemukan polanya, lalu merancang kasus uji yang mengincar pola yang sama di tempat lain.

Pattern testing masuk akal justru karena **cacat mengelompok**: kalau sebuah jenis kesalahan pernah terjadi, ia **cenderung terulang** di modul lain yang ditulis dengan cara serupa.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# KENAPA CYCLOMATIC COMPLEXITY = TITIK KEPUTUSAN + 1\n#\n# def f(a, b):\n#     if a > 0:          <- keputusan 1\n#         x = 1\n#     else:\n#         x = 2\n#     if b > 0:          <- keputusan 2\n#         y = 1\n#     return x + y\n#\n# Jalur yang mungkin:\n#   a>0 & b>0     a>0 & b<=0\n#   a<=0 & b>0    a<=0 & b<=0\n#\n# Tapi JALUR BEBAS LINIER cuma 3: tiap jalur baru\n# harus memuat setidaknya satu SISI yang belum\n# pernah dilalui. Jalur keempat tidak menambah\n# sisi baru mana pun.\n#\n#   V(G) = 2 keputusan + 1 = 3\n#\n# Perhatikan: "and" dan "or" JUGA dihitung, karena\n# keduanya membuat cabang tersembunyi.',
      penjelasan: `
Rumus **titik keputusan + 1** terlihat seperti aturan hafalan, tetapi ia punya alasan yang bisa dilihat.

Bayangkan alur sebuah fungsi sebagai **peta jalan**: satu titik masuk, satu titik keluar, dan percabangan di antaranya.

Setiap **percabangan menambah tepat satu jalur baru** ke peta itu. Fungsi tanpa percabangan sama sekali punya **satu** jalur — dari masuk langsung ke keluar. Tambah satu \`if\`, dan sekarang ada **dua**. Tambah satu lagi, jadi **tiga**.

Karena itu \`V(G) = jumlah percabangan + 1\`.

Sekarang perhatikan hal yang paling sering membingungkan: **kenapa jalur bebas linier lebih sedikit daripada kombinasi masukan?**

Pada contoh di atas ada **empat** kombinasi \`a\` dan \`b\`, tetapi \`V(G)\` cuma **3**.

Sebabnya, yang dihitung bukan kombinasi, melainkan **jalur yang menambah sesuatu yang baru**. Setelah kamu melalui tiga jalur pertama, **setiap sisi pada peta sudah pernah dilewati**. Jalur keempat cuma menggabungkan sisi-sisi yang sudah dikenal.

Dari sudut pandang *coverage*, jalur keempat **tidak menambah apa-apa**.

Sekarang bagian yang paling berguna secara praktis, dan sering dilewatkan: **\`and\` dan \`or\` ikut dihitung.**

Baris ini terlihat seperti satu keputusan:

- \`if usia >= 17 and punya_ktp and not diblokir:\`

Padahal ia **tiga** keputusan. Python berhenti mengevaluasi begitu ada yang \`False\` — disebut *short-circuit* — sehingga ada **tiga titik** tempat alurnya bisa berbelok.

Akibatnya nyata: fungsi yang tampak sederhana karena cuma punya dua \`if\` bisa punya \`V(G)\` **delapan** kalau syaratnya panjang-panjang. Dan itu berarti kamu butuh **delapan** kasus uji, bukan tiga.

Terakhir, alasan angka ini layak dipantau **sebelum** menulis uji: **V(G) yang tinggi adalah tanda fungsi itu perlu dipecah.**

Fungsi ber-\`V(G)\` 30 tidak cuma sulit diuji — ia sulit **dibaca**, sulit **diubah**, dan hampir pasti punya **lebih dari satu tanggung jawab**. Memecahnya menurunkan angkanya sekaligus memperbaiki rancangannya.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Teknik perancangan kasus uji lanjutan
# ============================================
import itertools
import re


# --------------------------------------------
# 1. DECISION TABLE
# --------------------------------------------
SYARAT = ["anggota", "belanja >= 500rb", "punya kupon"]

def diskon(anggota, banyak, kupon):
    """Aturan yang DIMAKSUD:
       anggota + banyak            -> 20%
       anggota saja                -> 10%
       banyak saja                 -> 5%
       kupon menambah 5% (kalau ada diskon lain)
       bukan anggota, sedikit, tanpa kupon -> 0%"""
    d = 0
    if anggota and banyak: d = 20
    elif anggota:          d = 10
    elif banyak:           d = 5
    if kupon and d > 0:    d += 5
    elif kupon:            d = 5
    return d


print("--- decision table: semua kombinasi syarat ---")
print("  " + "".join(s.ljust(19) for s in SYARAT) + "diskon")
tabel = []
for kombinasi in itertools.product([True, False], repeat=3):
    hasil = diskon(*kombinasi)
    tabel.append((kombinasi, hasil))
    print("  " + "".join(("ya" if k else "tidak").ljust(19)
                         for k in kombinasi) + str(hasil) + "%")

print("")
print("  " + str(len(tabel)) + " baris untuk 3 syarat biner (2 pangkat 3).")
print("")
print("  Manfaat terbesarnya BUKAN menemukan cacat pada kode,")
print("  melainkan menemukan LUBANG pada spesifikasi: kombinasi")
print("  yang belum ditentukan jawabannya langsung terlihat.")

# Menggabungkan baris yang salah satu syaratnya tidak berpengaruh
print("")
print("  --- penyederhanaan: syarat yang tidak berpengaruh ---")
digabung = 0
for a in [True, False]:
    for b in [True, False]:
        h1, h2 = diskon(a, b, True), diskon(a, b, False)
        if h1 == h2:
            digabung += 1
            print("      anggota=%-5s banyak=%-5s -> kupon TIDAK berpengaruh"
                  % (a, b))
if digabung == 0:
    print("      (tidak ada; kupon selalu berpengaruh)")


# --------------------------------------------
# 2. STATE TRANSITION
# --------------------------------------------
print("")
print("--- state transition: status pesanan ---")

TRANSISI = {
    ("baru",      "bayar"):   "dibayar",
    ("baru",      "batal"):   "dibatalkan",
    ("dibayar",   "kirim"):   "dikirim",
    ("dibayar",   "batal"):   "dibatalkan",
    ("dikirim",   "terima"):  "selesai",
    ("dikirim",   "kembali"): "dikembalikan",
}
KEADAAN = ["baru", "dibayar", "dikirim", "selesai",
           "dibatalkan", "dikembalikan"]
AKSI = ["bayar", "kirim", "terima", "batal", "kembali"]

print("  " + "dari \\ aksi".ljust(15) + "".join(a.ljust(14) for a in AKSI))
for k in KEADAAN:
    baris = []
    for a in AKSI:
        baris.append(TRANSISI.get((k, a), "-"))
    print("  " + k.ljust(15) + "".join(b.ljust(14) for b in baris))

sah = len(TRANSISI)
semua = len(KEADAAN) * len(AKSI)
print("")
print("  perpindahan SAH        : %d" % sah)
print("  perpindahan TIDAK SAH  : %d" % (semua - sah))
print("")
print("  Yang tidak sah jumlahnya JAUH lebih banyak -- dan")
print("  justru di situ cacat paling sering bersembunyi, karena")
print("  programmer memikirkan alur normal dan lupa apa yang")
print("  terjadi kalau pengguna menekan 'Bayar' dua kali.")

print("")
print("  --- menguji perpindahan TIDAK SAH ---")
UJI_TIDAK_SAH = [
    ("selesai",     "batal",  "pesanan selesai tidak boleh dibatalkan"),
    ("dibatalkan",  "bayar",  "pesanan batal tidak boleh dibayar"),
    ("baru",        "kirim",  "belum dibayar tidak boleh dikirim"),
    ("dibayar",     "bayar",  "tidak boleh dibayar dua kali"),
]
for dari, aksi, alasan in UJI_TIDAK_SAH:
    hasil = TRANSISI.get((dari, aksi))
    status = "DITOLAK (benar)" if hasil is None else "DITERIMA -- CACAT!"
    print("      %-12s + %-8s -> %-20s %s" % (dari, aksi, status, alasan))


# --------------------------------------------
# 3. CYCLOMATIC COMPLEXITY
# --------------------------------------------
def hitung_vg(kode):
    """V(G) = jumlah titik keputusan + 1.
       Titik keputusan: if, elif, while, for, and, or,
       serta except dan ekspresi kondisional."""
    tanpa_komentar = "\n".join(
        b.split("#")[0] for b in kode.split("\n"))
    n = 0
    for pola in [r"\bif\b", r"\belif\b", r"\bwhile\b", r"\bfor\b",
                 r"\band\b", r"\bor\b", r"\bexcept\b"]:
        n += len(re.findall(pola, tanpa_komentar))
    return n + 1


CONTOH = [
    ("tanpa percabangan", '''
def luas(p, l):
    return p * l
'''),
    ("satu if", '''
def absolut(x):
    if x < 0:
        return -x
    return x
'''),
    ("dua if terpisah", '''
def f(a, b):
    if a > 0:
        x = 1
    else:
        x = 2
    if b > 0:
        y = 1
    else:
        y = 0
    return x + y
'''),
    ("satu if, syarat panjang", '''
def boleh_daftar(usia, punya_ktp, diblokir):
    if usia >= 17 and punya_ktp and not diblokir:
        return True
    return False
'''),
    ("banyak cabang", '''
def nilai_huruf(n):
    if n >= 85: return "A"
    elif n >= 75: return "B"
    elif n >= 65: return "C"
    elif n >= 55: return "D"
    else: return "E"
'''),
]

def tafsir(vg):
    if vg <= 10: return "sederhana, risiko rendah"
    if vg <= 20: return "cukup rumit, risiko sedang"
    if vg <= 50: return "rumit, risiko tinggi"
    return "sangat rumit, hampir tak bisa diuji baik"


print("")
print("--- cyclomatic complexity ---")
print("  " + "fungsi".ljust(26) + "V(G)".rjust(6) +
      "kasus uji minimal".rjust(20) + "  tafsiran")
for nama, kode in CONTOH:
    vg = hitung_vg(kode)
    print("  " + nama.ljust(26) + str(vg).rjust(6) +
          str(vg).rjust(20) + "  " + tafsir(vg))

print("")
print("  Perhatikan baris keempat: fungsinya cuma punya SATU if,")
print("  tapi V(G)-nya 4 -- karena kedua 'and'-nya ikut dihitung")
print("  sebagai titik keputusan (1 if + 2 and, lalu ditambah 1).")
print("  Python berhenti mengevaluasi begitu ada yang False")
print("  (short-circuit), jadi ada beberapa titik tempat alurnya")
print("  bisa berbelok -- meski ditulis dalam satu baris.")


# --------------------------------------------
# 4. Membuktikan V(G) memang jumlah kasus uji minimal
# --------------------------------------------
print("")
print("--- membuktikan V(G) = jumlah kasus uji minimal ---")

def boleh_daftar(usia, punya_ktp, diblokir):
    if usia >= 17 and punya_ktp and not diblokir:
        return True
    return False


# Tiap kasus uji dipilih supaya menyentuh CABANG yang belum tersentuh
BASIS = [
    ((20, True,  False), True,  "semua syarat terpenuhi"),
    ((15, True,  False), False, "gagal di syarat PERTAMA (usia)"),
    ((20, False, False), False, "gagal di syarat KEDUA (ktp)"),
    ((20, True,  True),  False, "gagal di syarat KETIGA (diblokir)"),
]
print("  " + "masukan".ljust(24) + "harapan".rjust(9) +
      "hasil".rjust(8) + "   cabang yang disentuh")
lulus = 0
for masukan, harapan, ket in BASIS:
    hasil = boleh_daftar(*masukan)
    cocok = hasil == harapan
    lulus += cocok
    print("  " + str(masukan).ljust(24) + str(harapan).rjust(9) +
          str(hasil).rjust(8) + "   " + ket)

print("")
print("  %d kasus uji, dan V(G) fungsi ini = %d -- cocok."
      % (len(BASIS), hitung_vg('''
def boleh_daftar(usia, punya_ktp, diblokir):
    if usia >= 17 and punya_ktp and not diblokir:
        return True
    return False
''')))
print("")
print("  Menghapus salah satu kasus uji akan menyisakan cabang")
print("  yang tidak pernah dijalankan. Menambah kasus kelima")
print("  tidak menyentuh cabang baru mana pun.")


# --------------------------------------------
# 5. Kenapa V(G) tinggi = tanda perlu dipecah
# --------------------------------------------
print("")
print("--- V(G) tinggi bukan cuma soal pengujian ---")
BESAR = '''
def proses_pesanan(p):
    if p.status == "baru":
        if p.bayar and p.stok_ada:
            if p.pelanggan_vip or p.total > 1000000:
                if p.alamat_lengkap and p.telepon_valid:
                    for item in p.barang:
                        if item.berat > 20 or item.rapuh:
                            if item.asuransi:
                                pass
                            elif item.nilai > 500000:
                                pass
    return p
'''
vg = hitung_vg(BESAR)
print("  contoh fungsi bersarang dalam: V(G) = %d  (%s)" % (vg, tafsir(vg)))
print("")
print("  Fungsi ber-V(G) tinggi tidak cuma SULIT DIUJI.")
print("  Ia sulit dibaca, sulit diubah, dan hampir pasti punya")
print("  LEBIH DARI SATU tanggung jawab.")
print("")
print("  Memecahnya menurunkan angkanya SEKALIGUS memperbaiki")
print("  rancangannya -- persis 'single responsibility' yang")
print("  kamu pelajari di Rekayasa Perangkat Lunak.")


# --------------------------------------------
# 6. GREY BOX: matrix testing
# --------------------------------------------
print("")
print("--- grey box: matrix testing ---")
VARIABEL = [
    ("total_bayar",  "dibaca & ditulis", "tinggi",  "uang pelanggan"),
    ("diskon",       "dibaca & ditulis", "tinggi",  "memengaruhi tagihan"),
    ("nama_kurir",   "hanya dibaca",     "rendah",  "cuma ditampilkan"),
    ("temp_hitung",  "ditulis, TAK PERNAH dibaca", "?",
     "kode mati atau lupa dipakai"),
    ("kode_promo",   "dibaca SEBELUM diisi", "tinggi",
     "nilai tak tentu -- cacat"),
]
print("  " + "variabel".ljust(15) + "pemakaian".ljust(28) +
      "risiko".ljust(9) + "catatan")
for nama, pakai, risiko, catatan in VARIABEL:
    print("  " + nama.ljust(15) + pakai.ljust(28) +
          risiko.ljust(9) + catatan)

print("")
print("  Dua baris terakhir ketahuan TANPA membaca seluruh kode --")
print("  cukup tahu variabel apa yang dipakai modul itu dan")
print("  bagaimana. Itulah gunanya grey box.")


# --------------------------------------------
# 7. GREY BOX: pattern testing
# --------------------------------------------
print("")
print("--- grey box: pattern testing ---")
RIWAYAT = [
    ("Login",     "tidak memeriksa panjang masukan"),
    ("Pendaftaran","tidak memeriksa panjang masukan"),
    ("Profil",    "tidak memeriksa panjang masukan"),
    ("Pencarian", "salah menangani teks kosong"),
    ("Komentar",  "salah menangani teks kosong"),
]
pola = {}
for modul, cacat in RIWAYAT:
    pola.setdefault(cacat, []).append(modul)

print("  pola cacat yang berulang:")
for cacat, modul in sorted(pola.items(), key=lambda x: -len(x[1])):
    print("      '%s' -> %d modul: %s" % (cacat, len(modul), ", ".join(modul)))

print("")
print("  BELUM DIUJI dengan pola yang sama:")
for m in ["Ulasan", "Pesan", "Alamat"]:
    print("      %-10s <- uji masukan panjang & teks kosong" % m)

print("")
print("  Pattern testing masuk akal justru KARENA cacat")
print("  mengelompok: kalau sebuah jenis kesalahan pernah")
print("  terjadi, ia cenderung terulang di modul lain yang")
print("  ditulis dengan cara serupa.")`
  },

  output: `--- decision table: semua kombinasi syarat ---
  anggota            belanja >= 500rb   punya kupon        diskon
  ya                 ya                 ya                 25%
  ya                 ya                 tidak              20%
  ya                 tidak              ya                 15%
  ya                 tidak              tidak              10%
  tidak              ya                 ya                 10%
  tidak              ya                 tidak              5%
  tidak              tidak              ya                 5%
  tidak              tidak              tidak              0%

  8 baris untuk 3 syarat biner (2 pangkat 3).

  Manfaat terbesarnya BUKAN menemukan cacat pada kode,
  melainkan menemukan LUBANG pada spesifikasi: kombinasi
  yang belum ditentukan jawabannya langsung terlihat.

  --- penyederhanaan: syarat yang tidak berpengaruh ---
      (tidak ada; kupon selalu berpengaruh)

--- state transition: status pesanan ---
  dari \ aksi    bayar         kirim         terima        batal         kembali       
  baru           dibayar       -             -             dibatalkan    -             
  dibayar        -             dikirim       -             dibatalkan    -             
  dikirim        -             -             selesai       -             dikembalikan  
  selesai        -             -             -             -             -             
  dibatalkan     -             -             -             -             -             
  dikembalikan   -             -             -             -             -             

  perpindahan SAH        : 6
  perpindahan TIDAK SAH  : 24

  Yang tidak sah jumlahnya JAUH lebih banyak -- dan
  justru di situ cacat paling sering bersembunyi, karena
  programmer memikirkan alur normal dan lupa apa yang
  terjadi kalau pengguna menekan 'Bayar' dua kali.

  --- menguji perpindahan TIDAK SAH ---
      selesai      + batal    -> DITOLAK (benar)      pesanan selesai tidak boleh dibatalkan
      dibatalkan   + bayar    -> DITOLAK (benar)      pesanan batal tidak boleh dibayar
      baru         + kirim    -> DITOLAK (benar)      belum dibayar tidak boleh dikirim
      dibayar      + bayar    -> DITOLAK (benar)      tidak boleh dibayar dua kali

--- cyclomatic complexity ---
  fungsi                      V(G)   kasus uji minimal  tafsiran
  tanpa percabangan              1                   1  sederhana, risiko rendah
  satu if                        2                   2  sederhana, risiko rendah
  dua if terpisah                3                   3  sederhana, risiko rendah
  satu if, syarat panjang        4                   4  sederhana, risiko rendah
  banyak cabang                  5                   5  sederhana, risiko rendah

  Perhatikan baris keempat: fungsinya cuma punya SATU if,
  tapi V(G)-nya 4 -- karena kedua 'and'-nya ikut dihitung
  sebagai titik keputusan (1 if + 2 and, lalu ditambah 1).
  Python berhenti mengevaluasi begitu ada yang False
  (short-circuit), jadi ada beberapa titik tempat alurnya
  bisa berbelok -- meski ditulis dalam satu baris.

--- membuktikan V(G) = jumlah kasus uji minimal ---
  masukan                   harapan   hasil   cabang yang disentuh
  (20, True, False)            True    True   semua syarat terpenuhi
  (15, True, False)           False   False   gagal di syarat PERTAMA (usia)
  (20, False, False)          False   False   gagal di syarat KEDUA (ktp)
  (20, True, True)            False   False   gagal di syarat KETIGA (diblokir)

  4 kasus uji, dan V(G) fungsi ini = 4 -- cocok.

  Menghapus salah satu kasus uji akan menyisakan cabang
  yang tidak pernah dijalankan. Menambah kasus kelima
  tidak menyentuh cabang baru mana pun.

--- V(G) tinggi bukan cuma soal pengujian ---
  contoh fungsi bersarang dalam: V(G) = 13  (cukup rumit, risiko sedang)

  Fungsi ber-V(G) tinggi tidak cuma SULIT DIUJI.
  Ia sulit dibaca, sulit diubah, dan hampir pasti punya
  LEBIH DARI SATU tanggung jawab.

  Memecahnya menurunkan angkanya SEKALIGUS memperbaiki
  rancangannya -- persis 'single responsibility' yang
  kamu pelajari di Rekayasa Perangkat Lunak.

--- grey box: matrix testing ---
  variabel       pemakaian                   risiko   catatan
  total_bayar    dibaca & ditulis            tinggi   uang pelanggan
  diskon         dibaca & ditulis            tinggi   memengaruhi tagihan
  nama_kurir     hanya dibaca                rendah   cuma ditampilkan
  temp_hitung    ditulis, TAK PERNAH dibaca  ?        kode mati atau lupa dipakai
  kode_promo     dibaca SEBELUM diisi        tinggi   nilai tak tentu -- cacat

  Dua baris terakhir ketahuan TANPA membaca seluruh kode --
  cukup tahu variabel apa yang dipakai modul itu dan
  bagaimana. Itulah gunanya grey box.

--- grey box: pattern testing ---
  pola cacat yang berulang:
      'tidak memeriksa panjang masukan' -> 3 modul: Login, Pendaftaran, Profil
      'salah menangani teks kosong' -> 2 modul: Pencarian, Komentar

  BELUM DIUJI dengan pola yang sama:
      Ulasan     <- uji masukan panjang & teks kosong
      Pesan      <- uji masukan panjang & teks kosong
      Alamat     <- uji masukan panjang & teks kosong

  Pattern testing masuk akal justru KARENA cacat
  mengelompok: kalau sebuah jenis kesalahan pernah
  terjadi, ia cenderung terulang di modul lain yang
  ditulis dengan cara serupa.`,

  proyek: [
    {
      nama: 'GTAVerse (proyek UKPL kelompok, Laravel 12)',
      isi: `Artikel ilmiah kelompok menguji testability dengan basis path pada tiga unit bercabang. Cyclomatic complexity ketiganya dihitung dari flow graph: **3, 4, dan 3**, sehingga jumlah jalur independen yang diuji juga 3, 4, dan 3.

Di laporan pengujian berorientasi objek, tabel keputusan dipakai untuk visibilitas artikel (status dikali waktu terbit, delapan aturan) dan hak akses (tamu, akun biasa, admin, dikali lima rute). Tabel visibilitas itulah yang menemukan DEF-02: daftar artikel memakai \`<= now()\`, sedangkan halaman detail memakai \`isPast()\`, yang berarti \`<\`. Artikel yang dijadwalkan tepat pada detik ini muncul di daftar tetapi tidak bisa dibuka. Perbedaannya hanya satu detik, tepat di batas yang hanya akan diuji oleh orang yang menuliskan semua kombinasinya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menghitung cyclomatic complexity hanya dari jumlah if dan mengabaikan operator and serta or.',
      kenapa: 'Bahasa yang memakai evaluasi hubung singkat berhenti menilai begitu hasilnya sudah pasti, sehingga setiap and dan or menambah titik tempat alur bisa berbelok. Fungsi dengan satu if bersyarat panjang bisa punya empat jalur, bukan dua, dan kasus ujinya jadi kurang separuh.',
      benar: 'Hitung setiap if, elif, while, for, case, except, serta setiap and dan or di dalam syarat, lalu tambahkan satu.'
    },
    {
      salah: 'Menguji hanya perpindahan keadaan yang sah pada state transition testing.',
      kenapa: 'Jumlah perpindahan tidak sah jauh lebih banyak daripada yang sah, dan justru di situ cacat paling sering bersembunyi karena programmer memikirkan alur normal. Menekan tombol bayar dua kali atau membatalkan pesanan yang sudah selesai adalah kasus yang sering terlewat.',
      benar: 'Susun matriks keadaan dikali aksi secara lengkap, lalu uji juga sel yang seharusnya ditolak dan pastikan penolakannya benar.'
    },
    {
      salah: 'Menganggap decision table hanya berguna untuk menemukan cacat pada kode.',
      kenapa: 'Manfaat terbesarnya justru muncul saat tabelnya diisi: kombinasi syarat yang belum ditentukan jawabannya langsung terlihat sebagai sel kosong. Itu berarti lubang pada spesifikasi, dan ia ditemukan sebelum kode ditulis.',
      benar: 'Susun decision table pada tahap analisis kebutuhan, dan perlakukan sel kosong sebagai pertanyaan yang harus dijawab pemangku kepentingan.'
    },
    {
      salah: 'Menyamakan jumlah kombinasi masukan dengan jumlah jalur yang perlu diuji.',
      kenapa: 'Yang dihitung basis path testing adalah jalur bebas linier, yaitu jalur yang masing-masing memuat setidaknya satu sisi baru. Fungsi dengan dua percabangan punya empat kombinasi masukan tetapi hanya tiga jalur bebas, karena jalur keempat tidak menambah sisi baru mana pun.',
      benar: 'Pakai cyclomatic complexity sebagai jumlah jalur minimal, dan pilih kasus uji yang masing-masing menyentuh cabang yang belum tersentuh.'
    },
    {
      salah: 'Membiarkan fungsi dengan cyclomatic complexity tinggi asalkan kasus ujinya lengkap.',
      kenapa: 'Angka yang tinggi bukan sekadar menuntut banyak kasus uji, ia menandakan fungsi itu sulit dibaca, sulit diubah, dan hampir pasti punya lebih dari satu tanggung jawab. Kasus uji yang lengkap tidak memperbaiki satu pun dari ketiganya.',
      benar: 'Perlakukan nilai di atas sepuluh sebagai peringatan untuk memecah fungsinya, karena memecahnya menurunkan angkanya sekaligus memperbaiki rancangannya.'
    }
  ],

  analogi: `Bayangkan kamu **menguji sebuah gedung parkir bertingkat**.

**Decision table** adalah menyusun **semua kombinasi keadaan**: kartu berlangganan atau tidak, lewat jam malam atau tidak, kendaraan roda dua atau roda empat.

Delapan kombinasi. Kamu menuliskan tarif yang seharusnya untuk masing-masing — dan pada kombinasi *"berlangganan, roda dua, lewat jam malam"* kamu berhenti, karena **tidak ada yang pernah menentukannya**.

Kamu belum menguji apa pun. Kamu **baru saja menemukan lubang pada peraturannya**.

**State transition** adalah menyadari bahwa palang parkir **punya ingatan**. Ia berperilaku berbeda tergantung **apakah kartumu sudah dipakai masuk atau belum**.

Alur normalnya jelas: masuk, parkir, bayar, keluar. Yang **tidak jelas** adalah apa yang terjadi kalau kamu mencoba **keluar tanpa pernah masuk**, atau **membayar dua kali**, atau **masuk lagi dengan kartu yang belum keluar**.

Dan perhatikan: **jumlah kelakuan aneh jauh lebih banyak** daripada jumlah alur normal. Perancang memikirkan alur normal — di sanalah perhatiannya. Kelakuan anehnya **yang tidak dipikirkan siapa pun**.

Sekarang **cyclomatic complexity**, dan kenapa ia bisa dihitung.

Bayangkan **denah jalan di dalam gedung parkir**: satu pintu masuk, satu pintu keluar, dan **percabangan** di tiap lantai.

Kalau tidak ada percabangan sama sekali — jalan lurus dari masuk ke keluar — ada **satu** rute. Tambah satu simpang, jadi **dua**. Tambah satu lagi, jadi **tiga**.

**Setiap simpang menambah tepat satu rute.** Itulah kenapa rumusnya *"jumlah simpang ditambah satu"*.

Dan inilah bagian yang paling sering membingungkan: **kenapa rute yang perlu ditelusuri lebih sedikit daripada semua kemungkinan jalan?**

Karena begitu kamu sudah melewati tiga rute, **setiap ruas jalan sudah pernah kamu lewati**. Rute keempat cuma menggabungkan ruas-ruas yang sudah kamu kenal — ia tidak menunjukkan apa pun yang baru.

Terakhir, **kenapa angka tinggi itu peringatan**.

Gedung parkir dengan **tiga puluh simpang** memang butuh tiga puluh rute untuk diperiksa. Tetapi masalahnya lebih dalam dari itu: **tidak ada pengemudi yang bisa menemukan jalan keluar** di gedung seperti itu.

Kamu bisa saja menguji ketiga puluh rutenya dengan sempurna. Gedungnya **tetap gedung yang buruk**.`,

  latihan: [
    'Susun decision table untuk aturan berikut: pengiriman gratis jika total di atas 300 ribu, atau jika pelanggan berlangganan, atau jika memakai kupon ongkir. Tunjukkan seluruh kombinasinya.',
    'Gambarkan diagram state transition untuk mesin ATM, lalu daftar tiga perpindahan tidak sah yang wajib diuji.',
    'Hitung cyclomatic complexity fungsi berikut dan jelaskan langkahnya: sebuah fungsi dengan dua if bersarang dan satu perulangan for.',
    'Jelaskan kenapa operator and dan or ikut dihitung dalam cyclomatic complexity, dan hitung V(G) untuk sebuah if dengan empat syarat yang digabung and.',
    'Jelaskan perbedaan jumlah kombinasi masukan dan jumlah jalur bebas linier, dengan contoh fungsi berpercabangan dua.',
    'Untuk fungsi boleh_daftar pada materi ini, tulis empat kasus uji basis path dan jelaskan cabang yang disentuh masing-masing.',
    'Jelaskan apa itu grey box testing, dan sebutkan dua tekniknya beserta apa yang bisa ditemukan masing-masing.',
    'Jelaskan kenapa pattern testing masuk akal, dengan mengaitkannya pada prinsip cacat mengelompok.'
  ]
});

TOPICS.push({
  id: 'ukpl-otomatisasi',
  judul: 'Otomatisasi & Metrik Kualitas',
  kategori: 'ukpl',
  tag: ['otomatisasi', 'piramida pengujian', 'TDD', 'BDD', 'defect density', 'DRE'],
  ringkas: 'Kapan pengujian layak diotomatiskan, dan bagaimana mutu diukur dengan angka.',

  fungsi: `**Menjalankan pengujian secara otomatis, dan mengukur mutu dengan angka yang tidak menipu.**

Terpakai di:

- **Regression testing** — mustahil dilakukan manual untuk ratusan kasus
- **Integrasi berkelanjutan** — uji berjalan otomatis tiap kali kode diunggah
- **Bab pengujian** tugas akhir — metrik memberi bukti terukur
- **Memutuskan kapan siap rilis**

Yang paling penting dipahami tentang metrik: **cakupan mengukur kode yang DIJALANKAN, bukan yang DIPERIKSA.**

Uji yang memanggil setiap fungsi tanpa satu pun pernyataan pemeriksaan memberi cakupan seratus persen dan menangkap nol cacat.

Karena itu jangan menjadikan cakupan sebagai target — begitu ia jadi target, ia berhenti menjadi ukuran yang baik.`,

  feynman: {
    inti: `Otomatisasi pengujian itu seperti **robot yang memeriksa ulang semua lampu di rumah** setiap kali ada tukang memperbaiki satu kabel. Untuk pemeriksaan yang diulang terus-menerus, robot jauh lebih murah dan tidak pernah bosan. Untuk pemeriksaan yang hanya dilakukan sekali, menulis robotnya bisa lebih mahal daripada memeriksa sendiri.

Lalu soal angka. "100% lulus" terdengar meyakinkan, tetapi angka itu hanya sebaik kasus ujinya. Seratus tes yang semuanya memeriksa hal yang sama tetap lulus 100% sambil melewatkan cacat di tempat lain. Metrik yang jujur juga mengakui apa yang **tidak** diukur.

Satu hal lagi: robot yang hasilnya berubah tergantung hari dijalankan tidak bisa dipercaya. Tes yang bergantung pada tanggal atau jam harus **membekukan waktunya**.`,
    istilah: [
      { awam: 'robot yang memeriksa ulang semua lampu', teknis: 'regression test otomatis' },
      { awam: 'robot yang jalan setiap ada perubahan', teknis: 'continuous integration (CI)' },
      { awam: 'berapa bagian rumah yang pernah dilewati robot', teknis: 'code coverage' },
      { awam: 'robot yang kadang lulus kadang gagal', teknis: 'flaky test' },
      { awam: 'membekukan jam dinding', teknis: 'waktu palsu, misalnya \`Carbon::setTestNow\`' },
      { awam: 'robot yang mengendalikan peramban', teknis: 'Selenium WebDriver' }
    ],
    uji: [
      'Kapan sebuah pengujian tidak layak diotomatiskan?',
      'Kenapa pass rate 100% belum tentu berarti perangkat lunaknya baik?',
      'Kenapa tes yang bergantung pada tanggal hari ini berbahaya?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya kumpulan uji otomatis yang berjalan tiap kali kode diunggah, dan metrik yang kamu pahami batasnya.`,
    alat: [
      'pytest dan pytest-cov',
      'GitHub Actions',
      'radon'
    ],
    langkah: [
      { judul: 'Hitung dulu apakah otomatisasi sepadan',
        isi: `Bandingkan biaya menulis skrip dengan biaya uji manual dikali berapa kali ia akan dijalankan.

Uji yang jarang dijalankan atau fitur yang masih sering berubah **tidak** layak diotomatiskan.

Penilaian tampilan dan exploratory testing tetap milik manusia.` },
      { judul: 'Susun sebagai piramida',
        isi: `Banyak unit test, sedang integration, sedikit end-to-end.

Susunan terbalik disebut ice cream cone, dan gagal karena tiga hal: **lambat** sehingga orang berhenti menjalankannya, **rapuh** karena perubahan tata letak kecil mematahkan banyak uji, dan **tidak menunjuk** penyebabnya.

Ukur waktu total kumpulan ujimu. Kalau lebih dari beberapa menit, susunannya perlu diperiksa.` },
      { judul: 'Jalankan otomatis di GitHub Actions',
        isi: `Buat \`.github/workflows/uji.yml\` yang menjalankan \`pytest\` pada tiap push.

Sekarang setiap unggahan diperiksa otomatis, dan pull request yang merusak uji akan tertandai sebelum digabung.

Ini gratis untuk repositori publik.` },
      { judul: 'Ukur cakupan, lalu periksa yang belum tersentuh',
        isi: `- \`pytest --cov --cov-report=html\` lalu buka laporannya

Lihat baris yang **belum pernah dijalankan**. Biasanya itu penanganan galat — dan justru di situ bug bersembunyi.

Perlakukan angkanya sebagai petunjuk, bukan target.` },
      { judul: 'Buktikan cakupan bisa menipu',
        isi: `Tulis uji yang memanggil sebuah fungsi tanpa satu pun \`assert\`.

Jalankan dengan cakupan. Angkanya naik, dan ujinya **lulus** bahkan untuk kode yang salah.

Lakukan sekali; ia mengubah cara kamu membaca angka cakupan selamanya.` },
      { judul: 'Hitung defect density dan DRE',
        isi: `- **defect density** = jumlah cacat dibagi ribuan baris kode
- **DRE** = cacat sebelum rilis dibagi total cacat, dikali seratus

Defect density memungkinkan perbandingan antar modul yang ukurannya berbeda.

DRE baru bisa dihitung setelah rilis, dan angkanya **terus berubah** — sebutkan jangka waktunya bersama angkanya.` },
      { judul: 'Coba siklus TDD sekali',
        isi: `Untuk satu fungsi baru: tulis uji yang **gagal** dulu, lalu kode secukupnya supaya lulus, lalu rapikan.

Manfaat terbesarnya bukan kodenya jadi teruji, melainkan kamu **merancang antarmuka fungsinya dari sudut pandang pemakai** — sebelum terjebak pada cara membuatnya bekerja.

Dan mustahil menyalin keluaran program ke kolom harapan, karena programnya belum ada.` }
    ],
    cek: [
      'Uji berjalan otomatis di GitHub Actions setiap kali kamu push',
      `Kamu sudah melihat sendiri uji tanpa assert memberi cakupan tinggi tetapi lulus untuk kode salah`,
      'Kumpulan ujimu selesai dalam waktu yang masih nyaman dijalankan berulang'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa bentuknya piramida',

  konsep: `
**Otomatisasi pengujian** adalah menjalankan kasus uji lewat program, bukan lewat orang.

Manfaatnya nyata: **cepat, konsisten, bisa diulang tanpa lelah**, dan bisa dijalankan tiap kali kode berubah. Tanpa otomatisasi, **regression testing praktis mustahil** — tidak ada yang sanggup menjalankan lima ratus kasus uji manual setiap hari.

Tetapi otomatisasi **bukan selalu menguntungkan**.

**Kapan otomatisasi TIDAK layak**

- Kasus uji yang **jarang dijalankan** — biaya menulisnya tidak pernah kembali
- Fitur yang **masih sering berubah** — skripnya harus ditulis ulang terus
- Pengujian **tampilan dan rasa** — mesin tidak bisa menilai "terasa canggung"
- **Exploratory testing** — justru mengandalkan penilaian manusia yang spontan

**Hitungan sederhananya:** otomatisasi menguntungkan kalau \`biaya menulis skrip < (biaya sekali uji manual × berapa kali akan dijalankan)\`.

**Piramida pengujian**

Bentuk yang disarankan untuk sebuah kumpulan uji:

- **Unit test** — **paling banyak**. Cepat (milidetik), murah, dan menunjuk tepat ke sumber masalah.
- **Integration test** — **sedang**. Menguji modul bekerja sama.
- **End-to-end / UI test** — **paling sedikit**. Lambat (detik sampai menit), rapuh, dan kalau gagal **tidak langsung menunjukkan penyebabnya**.

**Kenapa harus piramida, bukan kotak atau kerucut terbalik**

Kerucut terbalik — banyak uji UI, sedikit unit — disebut **ice cream cone anti-pattern**, dan ia gagal karena tiga hal sekaligus:

- **Lambat** — kumpulan uji butuh berjam-jam, sehingga orang berhenti menjalankannya
- **Rapuh** — perubahan tata letak kecil mematahkan puluhan uji yang logikanya tidak berubah
- **Tidak menunjuk** — "checkout gagal" bisa berarti seratus hal berbeda

**TDD dan BDD**

**TDD** — *Test-Driven Development*. Siklusnya: **merah → hijau → perbaiki**.

- Tulis uji yang **gagal** lebih dulu
- Tulis kode **secukupnya** supaya lulus
- Rapikan kodenya tanpa mengubah perilaku

Manfaat terpentingnya sering disalahpahami. Bukan sekadar "kodenya jadi teruji" — melainkan bahwa menulis uji lebih dulu **memaksa kamu merancang antarmuka fungsinya dari sudut pandang pemakai**, sebelum terjebak pada cara membuatnya bekerja.

Dan karena ujinya ditulis sebelum kodenya ada, **mustahil menyalin keluaran program** ke kolom hasil yang diharapkan.

**BDD** — *Behavior-Driven Development*. Menuliskan perilaku dalam bahasa yang **bisa dibaca orang non-teknis**, dengan pola **Given–When–Then**.

Gunanya menjembatani penguji, pengembang, dan pemangku kepentingan lewat satu kalimat yang **artinya sama bagi ketiganya**.

**Metrik kualitas**

**Defect Density** = jumlah cacat ÷ ukuran (biasanya per 1000 baris atau per function point).

Berguna untuk **membandingkan modul**. Modul 5000 baris dengan 20 cacat lebih baik daripada modul 500 baris dengan 15 cacat, meski jumlah mutlaknya lebih besar.

**Defect Removal Efficiency (DRE)** = cacat ditemukan sebelum rilis ÷ (cacat sebelum rilis + cacat setelah rilis) × 100%.

Ini **metrik paling jujur tentang mutu pengujian**, karena ia mengukur apa yang **lolos**.

Tetapi ia punya sifat yang harus disadari: **DRE baru bisa dihitung setelah rilis**, dan angkanya **terus berubah** selama cacat baru ditemukan. DRE yang dihitung seminggu setelah rilis hampir selalu **terlalu optimistis**.

**Test Coverage** = bagian kode yang dijalankan oleh kumpulan uji.

**Batasnya penting**: cakupan mengukur kode yang **dijalankan**, bukan kode yang **diperiksa**. Uji yang menjalankan seluruh baris tanpa satu pun pernyataan pemeriksaan tetap memberi cakupan 100 persen.

**Test Case Effectiveness** = cacat yang ditemukan kasus uji ÷ total cacat × 100%.

**Kaidah yang menyatukan semuanya**

Setiap metrik bisa **dipermainkan** kalau ia dijadikan sasaran. Menargetkan cakupan 90 persen menghasilkan uji yang menjalankan banyak baris tanpa memeriksa apa pun; menargetkan jumlah cacat menghasilkan pelaporan cacat sepele.

Metrik berguna untuk **melihat kecenderungan dan menimbulkan pertanyaan**, bukan untuk dijadikan target.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# KENAPA CAKUPAN 100% TIDAK BERARTI TERUJI\n#\n# def bagi(a, b):\n#     if b == 0:\n#         return 0\n#     return a / b\n#\n# UJI YANG BURUK -- cakupan 100%:\n#     bagi(10, 2)\n#     bagi(10, 0)\n#   Kedua baris dijalankan. Cakupan penuh.\n#   Tapi TIDAK ADA satu pun pemeriksaan hasil!\n#   Kalau fungsinya mengembalikan 999, uji ini\n#   tetap "lulus".\n#\n# UJI YANG BAIK -- cakupan sama, nilai berbeda:\n#     assert bagi(10, 2) == 5\n#     assert bagi(10, 0) == 0\n#\n# Cakupan mengukur kode yang DIJALANKAN,\n# bukan kode yang DIPERIKSA.',
      penjelasan: `
Ini jebakan metrik yang paling sering ditemui, dan ia mengajarkan sesuatu yang berlaku untuk **semua** metrik.

Cakupan kode dihitung dengan cara yang sangat sederhana: **catat baris mana yang dijalankan** selama kumpulan uji berjalan, lalu bagi dengan jumlah seluruh baris.

Perhatikan bahwa dalam definisi itu **tidak ada satu kata pun tentang pemeriksaan**. Alat pengukurnya tidak tahu — dan tidak peduli — apakah kamu membandingkan hasilnya dengan sesuatu.

Jadi uji yang cuma **memanggil** setiap fungsi, tanpa satu pun \`assert\`, akan memberi **cakupan 100 persen** dan **menangkap nol cacat**.

Sekarang bagian yang membuatnya berbahaya, bukan sekadar tidak berguna.

Ketika sebuah organisasi menetapkan **"cakupan minimal 90 persen"** sebagai syarat rilis, ia baru saja mengubah cakupan dari **pengukuran** menjadi **sasaran**.

Dan cara termurah mencapai sasaran itu bukan menulis uji yang baik — melainkan menulis uji yang **menjalankan banyak baris**. Menambah \`assert\` tidak menaikkan angkanya sama sekali.

Jadi aturan itu **secara aktif mendorong** uji tanpa pemeriksaan.

Ini contoh **hukum Goodhart**: *ketika sebuah ukuran menjadi sasaran, ia berhenti menjadi ukuran yang baik.*

Dan pola yang sama muncul di setiap metrik lain di topik ini:

- Menargetkan **jumlah cacat ditemukan** → penguji melaporkan cacat sepele
- Menargetkan **jumlah kasus uji** → dibuat banyak kasus uji yang hampir sama
- Menargetkan **DRE tinggi** → cacat setelah rilis dicatat sebagai "permintaan fitur"

Karena itu cara memakai metrik yang benar bukan menetapkan angka yang harus dicapai, melainkan **melihat kecenderungannya** dan **bertanya kenapa**.

Cakupan yang **turun** dari 78 ke 61 persen adalah pertanyaan yang bagus. Cakupan yang **tepat 90 persen** karena diwajibkan tidak memberi tahu apa-apa.

Dan ada satu ukuran yang jauh lebih sulit dipermainkan, meski juga tidak sempurna: **berapa cacat yang lolos ke pengguna**. Ia sulit dipalsukan karena **penggunanya yang melapor**, bukan timnya sendiri.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Otomatisasi pengujian & metrik kualitas
# ============================================

# --------------------------------------------
# 1. Kapan otomatisasi layak?
# --------------------------------------------
def layak_otomatis(biaya_skrip_menit, biaya_manual_menit, berapa_kali):
    manual_total = biaya_manual_menit * berapa_kali
    otomatis_total = biaya_skrip_menit + (0.1 * berapa_kali)  # jalan ~6 detik
    return manual_total, otomatis_total, otomatis_total < manual_total


print("--- kapan otomatisasi menguntungkan? ---")
KASUS = [
    ("Uji login (tiap hari, setahun)",      120, 3, 250),
    ("Uji laporan tahunan",                  90, 20,  1),
    ("Uji checkout (tiap rilis, 2 mingguan)",240, 15, 26),
    ("Uji fitur baru yang masih berubah",   180, 10,  4),
]
print("  " + "kasus uji".ljust(38) + "manual".rjust(9) +
      "otomatis".rjust(10) + "  putusan")
for nama, skrip, manual, kali in KASUS:
    m, o, untung = layak_otomatis(skrip, manual, kali)
    print("  " + nama.ljust(38) + ("%.0f mnt" % m).rjust(9) +
          ("%.0f mnt" % o).rjust(10) +
          ("  OTOMATISKAN" if untung else "  biarkan manual"))

print("")
print("  Aturannya sederhana: biaya menulis skrip harus lebih")
print("  kecil daripada biaya uji manual dikali berapa kali")
print("  ia akan dijalankan.")
print("")
print("  Yang TIDAK layak diotomatiskan:")
for x in ["kasus uji yang jarang dijalankan",
          "fitur yang masih sering berubah",
          "penilaian tampilan dan rasa ('terasa canggung')",
          "exploratory testing yang mengandalkan penilaian spontan"]:
    print("      - " + x)


# --------------------------------------------
# 2. Piramida pengujian
# --------------------------------------------
print("")
print("--- piramida pengujian ---")
LAPIS = [
    ("Unit",        700, 0.003, "menunjuk tepat ke sumber masalah"),
    ("Integration", 150, 0.250, "menguji modul bekerja sama"),
    ("End-to-end",   30, 8.000, "meniru pemakaian sungguhan"),
]
print("  " + "lapisan".ljust(14) + "jumlah".rjust(8) +
      "detik/uji".rjust(11) + "total".rjust(12) + "  kalau gagal")
total_piramida = 0
for nama, jumlah, detik, ket in LAPIS:
    t = jumlah * detik
    total_piramida += t
    print("  " + nama.ljust(14) + str(jumlah).rjust(8) +
          ("%.3f" % detik).rjust(11) + ("%.1f dtk" % t).rjust(12) +
          "  " + ket)
print("  " + "TOTAL".ljust(14) + str(sum(l[1] for l in LAPIS)).rjust(8) +
      " " * 11 + ("%.1f dtk" % total_piramida).rjust(12))

print("")
print("  --- kerucut terbalik (ice cream cone anti-pattern) ---")
TERBALIK = [("Unit", 30, 0.003), ("Integration", 150, 0.250),
            ("End-to-end", 700, 8.000)]
total_terbalik = 0
for nama, jumlah, detik in TERBALIK:
    t = jumlah * detik
    total_terbalik += t
    print("  " + nama.ljust(14) + str(jumlah).rjust(8) +
          ("%.3f" % detik).rjust(11) + ("%.1f dtk" % t).rjust(12))
print("  " + "TOTAL".ljust(14) + str(sum(l[1] for l in TERBALIK)).rjust(8) +
      " " * 11 + ("%.1f dtk" % total_terbalik).rjust(12))

print("")
print("  piramida      : %.1f detik  (%.1f menit)"
      % (total_piramida, total_piramida / 60))
print("  kerucut balik : %.1f detik  (%.1f menit)"
      % (total_terbalik, total_terbalik / 60))
print("  selisih       : %.0f kali lebih lambat"
      % (total_terbalik / total_piramida))
print("")
print("  Jumlah ujinya SAMA (880). Yang berbeda cuma sebarannya.")
print("")
print("  Dan lambat itu bukan sekadar tidak nyaman: kumpulan uji")
print("  yang butuh berjam-jam akan BERHENTI DIJALANKAN orang.")


# --------------------------------------------
# 3. Kenapa uji UI rapuh dan tidak menunjuk
# --------------------------------------------
print("")
print("--- tiga kelemahan uji end-to-end ---")
MASALAH = [
    ("Lambat",
     "880 uji jadi 100+ menit -> orang berhenti menjalankannya"),
    ("Rapuh",
     "tombol dipindah 20 piksel -> 40 uji patah, logikanya tak berubah"),
    ("Tidak menunjuk",
     "'checkout gagal' bisa berarti 100 hal berbeda"),
]
for nama, akibat in MASALAH:
    print("  " + nama.ljust(17) + akibat)

print("")
print("  Bandingkan dengan unit test yang gagal: ia menyebut")
print("  fungsi mana, masukan apa, dan hasil yang diharapkan.")


# --------------------------------------------
# 4. TDD: merah -> hijau -> perbaiki
# --------------------------------------------
print("")
print("--- siklus TDD ---")

# TAHAP MERAH: uji ditulis dari SPESIFIKASI, kodenya belum ada
def uji_potong_teks(fungsi):
    """Spesifikasi: potong teks jadi maksimal n huruf,
       tambahkan '...' kalau terpotong."""
    kasus = [
        (("halo", 10),                  "halo"),
        (("selamat datang", 8),         "selamat..."),
        (("tepat", 5),                  "tepat"),
        (("", 5),                       ""),
    ]
    gagal = []
    for masukan, harapan in kasus:
        try:
            hasil = fungsi(*masukan)
        except Exception as e:
            gagal.append((masukan, harapan, "GALAT: " + type(e).__name__))
            continue
        if hasil != harapan:
            gagal.append((masukan, harapan, hasil))
    return gagal


print("  [MERAH] uji ditulis lebih dulu, kodenya belum ada:")
def potong_belum_ada(teks, n):
    raise NotImplementedError
gagal = uji_potong_teks(potong_belum_ada)
print("      %d dari 4 kasus GAGAL -- seperti yang diharapkan" % len(gagal))

print("")
print("  [HIJAU] tulis kode secukupnya supaya lulus:")
def potong(teks, n):
    if len(teks) <= n:
        return teks
    return teks[:n] + "..."
gagal = uji_potong_teks(potong)
print("      %d kasus gagal -> %s" % (len(gagal), "LULUS SEMUA"
                                      if not gagal else str(gagal)))

print("")
print("  [PERBAIKI] rapikan tanpa mengubah perilaku:")
def potong_rapi(teks, n):
    return teks if len(teks) <= n else teks[:n] + "..."
gagal = uji_potong_teks(potong_rapi)
print("      setelah dirapikan: %d kasus gagal -> %s"
      % (len(gagal), "masih LULUS SEMUA" if not gagal else "RUSAK"))

print("")
print("  Manfaat terpenting TDD sering disalahpahami. Bukan")
print("  sekadar 'kodenya jadi teruji', melainkan:")
print("      (a) kamu merancang antarmuka fungsi dari sudut")
print("          pandang PEMAKAINYA, sebelum terjebak pada cara")
print("          membuatnya bekerja")
print("      (b) mustahil menyalin keluaran program ke kolom")
print("          'hasil diharapkan', karena programnya belum ada")


# --------------------------------------------
# 5. BDD: Given - When - Then
# --------------------------------------------
print("")
print("--- BDD: satu kalimat untuk tiga pihak ---")
SKENARIO = [
    ("Masuk dengan sandi salah",
     "Given pengguna 'haikal' sudah terdaftar",
     "When ia memasukkan sandi yang salah",
     "Then sistem menolak dan menampilkan "
     "'Username atau kata sandi salah'"),
    ("Diskon anggota",
     "Given pelanggan berstatus anggota",
     "When ia berbelanja senilai 600 ribu",
     "Then total tagihan mendapat potongan 20 persen"),
]
for judul, given, when, then in SKENARIO:
    print("  Skenario: " + judul)
    for baris in (given, when, then):
        print("      " + baris)

print("")
print("  Kalimat ini bisa dibaca penguji, pengembang, DAN")
print("  pemangku kepentingan -- dan artinya SAMA bagi ketiganya.")
print("  Itulah gunanya BDD: menjembatani, bukan mempercanggih.")


# --------------------------------------------
# 6. Metrik: Defect Density
# --------------------------------------------
print("")
print("--- Defect Density ---")
MODUL = [
    ("Pembayaran",   5000, 20),
    ("Autentikasi",   500, 15),
    ("Laporan",      3000,  6),
    ("Notifikasi",    800,  8),
]
print("  " + "modul".ljust(15) + "baris".rjust(7) + "cacat".rjust(7) +
      "cacat/1000 baris".rjust(19) + "  penilaian")
for nama, baris, cacat in sorted(
        MODUL, key=lambda m: -(m[2] / m[1])):
    kepadatan = cacat / baris * 1000
    nilai = ("BURUK" if kepadatan > 20 else
             "perlu perhatian" if kepadatan > 5 else "baik")
    print("  " + nama.ljust(15) + str(baris).rjust(7) +
          str(cacat).rjust(7) + ("%.1f" % kepadatan).rjust(19) +
          "  " + nilai)

print("")
print("  Pembayaran punya cacat TERBANYAK secara mutlak (20),")
print("  tapi Autentikasi jauh lebih buruk per baris (30.0 vs 4.0).")
print("  Membandingkan jumlah mutlak antar-modul berukuran beda")
print("  akan menyesatkan.")


# --------------------------------------------
# 7. Metrik: DRE
# --------------------------------------------
print("")
print("--- Defect Removal Efficiency ---")
RILIS = [
    ("v1.0", 120, 30),
    ("v1.1", 145, 18),
    ("v1.2", 160,  9),
    ("v2.0", 210, 34),
]
print("  " + "rilis".ljust(8) + "cacat sebelum".rjust(15) +
      "cacat sesudah".rjust(15) + "DRE".rjust(9) + "  penilaian")
for nama, sebelum, sesudah in RILIS:
    dre = sebelum / (sebelum + sesudah) * 100
    nilai = ("sangat baik" if dre >= 95 else
             "baik" if dre >= 90 else
             "perlu diperbaiki")
    print("  " + nama.ljust(8) + str(sebelum).rjust(15) +
          str(sesudah).rjust(15) + ("%.1f%%" % dre).rjust(9) +
          "  " + nilai)

print("")
print("  DRE adalah metrik paling jujur tentang mutu PENGUJIAN,")
print("  karena ia mengukur apa yang LOLOS.")
print("")
print("  Tapi perhatikan sifatnya: DRE baru bisa dihitung SETELAH")
print("  rilis, dan angkanya TERUS BERUBAH selama cacat baru")
print("  ditemukan. DRE yang dihitung seminggu setelah rilis")
print("  hampir selalu terlalu optimistis.")


# --------------------------------------------
# 8. Cakupan tinggi tanpa pemeriksaan
# --------------------------------------------
print("")
print("--- cakupan 100% yang tidak menguji apa-apa ---")

def bagi(a, b):
    if b == 0:
        return 0
    return a / b


def bagi_cacat(a, b):
    if b == 0:
        return 999          # SALAH
    return a / b


def uji_buruk(f):
    """Menjalankan kedua cabang, tapi TIDAK memeriksa apa pun."""
    f(10, 2)
    f(10, 0)
    return True             # selalu 'lulus'


def uji_baik(f):
    """Cakupan SAMA, tapi memeriksa hasilnya."""
    return f(10, 2) == 5 and f(10, 0) == 0


print("  " + "kumpulan uji".ljust(16) + "cakupan".rjust(10) +
      "versi benar".rjust(14) + "versi cacat".rjust(14))
print("  " + "uji buruk".ljust(16) + "100%".rjust(10) +
      ("LULUS" if uji_buruk(bagi) else "gagal").rjust(14) +
      ("LULUS" if uji_buruk(bagi_cacat) else "gagal").rjust(14))
print("  " + "uji baik".ljust(16) + "100%".rjust(10) +
      ("LULUS" if uji_baik(bagi) else "gagal").rjust(14) +
      ("LULUS" if uji_baik(bagi_cacat) else "GAGAL").rjust(14))

print("")
print("  Cakupan keduanya SAMA PERSIS: 100 persen.")
print("  Tapi hanya yang kedua bisa membedakan kode benar dari")
print("  kode cacat.")
print("")
print("  Cakupan mengukur kode yang DIJALANKAN, bukan yang")
print("  DIPERIKSA. Alat pengukurnya tidak tahu -- dan tidak")
print("  peduli -- apakah kamu membandingkan hasilnya.")


# --------------------------------------------
# 9. Hukum Goodhart pada metrik pengujian
# --------------------------------------------
print("")
print("--- ketika ukuran jadi sasaran ---")
GOODHART = [
    ("Cakupan minimal 90%",
     "uji yang menjalankan banyak baris TANPA assert"),
    ("Temukan minimal 50 cacat per bulan",
     "melaporkan cacat sepele: salah ketik, beda spasi"),
    ("Buat minimal 200 kasus uji",
     "banyak kasus uji yang hampir sama persis"),
    ("DRE harus di atas 95%",
     "cacat setelah rilis dicatat sebagai 'permintaan fitur'"),
]
print("  " + "sasaran yang ditetapkan".ljust(36) + "cara termurah mencapainya")
for sasaran, akal in GOODHART:
    print("  " + sasaran.ljust(36) + akal)

print("")
print("  Hukum Goodhart: KETIKA SEBUAH UKURAN MENJADI SASARAN,")
print("  IA BERHENTI MENJADI UKURAN YANG BAIK.")
print("")
print("  Cara memakai metrik yang benar bukan menetapkan angka")
print("  yang harus dicapai, melainkan melihat KECENDERUNGANNYA")
print("  dan bertanya KENAPA.")
print("")
print("  Cakupan yang TURUN dari 78% ke 61% adalah pertanyaan")
print("  yang bagus. Cakupan yang tepat 90% karena diwajibkan")
print("  tidak memberi tahu apa-apa.")`
  },

  output: `--- kapan otomatisasi menguntungkan? ---
  kasus uji                                manual  otomatis  putusan
  Uji login (tiap hari, setahun)          750 mnt   145 mnt  OTOMATISKAN
  Uji laporan tahunan                      20 mnt    90 mnt  biarkan manual
  Uji checkout (tiap rilis, 2 mingguan)   390 mnt   243 mnt  OTOMATISKAN
  Uji fitur baru yang masih berubah        40 mnt   180 mnt  biarkan manual

  Aturannya sederhana: biaya menulis skrip harus lebih
  kecil daripada biaya uji manual dikali berapa kali
  ia akan dijalankan.

  Yang TIDAK layak diotomatiskan:
      - kasus uji yang jarang dijalankan
      - fitur yang masih sering berubah
      - penilaian tampilan dan rasa ('terasa canggung')
      - exploratory testing yang mengandalkan penilaian spontan

--- piramida pengujian ---
  lapisan         jumlah  detik/uji       total  kalau gagal
  Unit               700      0.003     2.1 dtk  menunjuk tepat ke sumber masalah
  Integration        150      0.250    37.5 dtk  menguji modul bekerja sama
  End-to-end          30      8.000   240.0 dtk  meniru pemakaian sungguhan
  TOTAL              880              279.6 dtk

  --- kerucut terbalik (ice cream cone anti-pattern) ---
  Unit                30      0.003     0.1 dtk
  Integration        150      0.250    37.5 dtk
  End-to-end         700      8.000  5600.0 dtk
  TOTAL              880             5637.6 dtk

  piramida      : 279.6 detik  (4.7 menit)
  kerucut balik : 5637.6 detik  (94.0 menit)
  selisih       : 20 kali lebih lambat

  Jumlah ujinya SAMA (880). Yang berbeda cuma sebarannya.

  Dan lambat itu bukan sekadar tidak nyaman: kumpulan uji
  yang butuh berjam-jam akan BERHENTI DIJALANKAN orang.

--- tiga kelemahan uji end-to-end ---
  Lambat           880 uji jadi 100+ menit -> orang berhenti menjalankannya
  Rapuh            tombol dipindah 20 piksel -> 40 uji patah, logikanya tak berubah
  Tidak menunjuk   'checkout gagal' bisa berarti 100 hal berbeda

  Bandingkan dengan unit test yang gagal: ia menyebut
  fungsi mana, masukan apa, dan hasil yang diharapkan.

--- siklus TDD ---
  [MERAH] uji ditulis lebih dulu, kodenya belum ada:
      4 dari 4 kasus GAGAL -- seperti yang diharapkan

  [HIJAU] tulis kode secukupnya supaya lulus:
      1 kasus gagal -> [(('selamat datang', 8), 'selamat...', 'selamat ...')]

  [PERBAIKI] rapikan tanpa mengubah perilaku:
      setelah dirapikan: 1 kasus gagal -> RUSAK

  Manfaat terpenting TDD sering disalahpahami. Bukan
  sekadar 'kodenya jadi teruji', melainkan:
      (a) kamu merancang antarmuka fungsi dari sudut
          pandang PEMAKAINYA, sebelum terjebak pada cara
          membuatnya bekerja
      (b) mustahil menyalin keluaran program ke kolom
          'hasil diharapkan', karena programnya belum ada

--- BDD: satu kalimat untuk tiga pihak ---
  Skenario: Masuk dengan sandi salah
      Given pengguna 'haikal' sudah terdaftar
      When ia memasukkan sandi yang salah
      Then sistem menolak dan menampilkan 'Username atau kata sandi salah'
  Skenario: Diskon anggota
      Given pelanggan berstatus anggota
      When ia berbelanja senilai 600 ribu
      Then total tagihan mendapat potongan 20 persen

  Kalimat ini bisa dibaca penguji, pengembang, DAN
  pemangku kepentingan -- dan artinya SAMA bagi ketiganya.
  Itulah gunanya BDD: menjembatani, bukan mempercanggih.

--- Defect Density ---
  modul            baris  cacat   cacat/1000 baris  penilaian
  Autentikasi        500     15               30.0  BURUK
  Notifikasi         800      8               10.0  perlu perhatian
  Pembayaran        5000     20                4.0  baik
  Laporan           3000      6                2.0  baik

  Pembayaran punya cacat TERBANYAK secara mutlak (20),
  tapi Autentikasi jauh lebih buruk per baris (30.0 vs 4.0).
  Membandingkan jumlah mutlak antar-modul berukuran beda
  akan menyesatkan.

--- Defect Removal Efficiency ---
  rilis     cacat sebelum  cacat sesudah      DRE  penilaian
  v1.0                120             30    80.0%  perlu diperbaiki
  v1.1                145             18    89.0%  perlu diperbaiki
  v1.2                160              9    94.7%  baik
  v2.0                210             34    86.1%  perlu diperbaiki

  DRE adalah metrik paling jujur tentang mutu PENGUJIAN,
  karena ia mengukur apa yang LOLOS.

  Tapi perhatikan sifatnya: DRE baru bisa dihitung SETELAH
  rilis, dan angkanya TERUS BERUBAH selama cacat baru
  ditemukan. DRE yang dihitung seminggu setelah rilis
  hampir selalu terlalu optimistis.

--- cakupan 100% yang tidak menguji apa-apa ---
  kumpulan uji       cakupan   versi benar   versi cacat
  uji buruk             100%         LULUS         LULUS
  uji baik              100%         LULUS         GAGAL

  Cakupan keduanya SAMA PERSIS: 100 persen.
  Tapi hanya yang kedua bisa membedakan kode benar dari
  kode cacat.

  Cakupan mengukur kode yang DIJALANKAN, bukan yang
  DIPERIKSA. Alat pengukurnya tidak tahu -- dan tidak
  peduli -- apakah kamu membandingkan hasilnya.

--- ketika ukuran jadi sasaran ---
  sasaran yang ditetapkan             cara termurah mencapainya
  Cakupan minimal 90%                 uji yang menjalankan banyak baris TANPA assert
  Temukan minimal 50 cacat per bulan  melaporkan cacat sepele: salah ketik, beda spasi
  Buat minimal 200 kasus uji          banyak kasus uji yang hampir sama persis
  DRE harus di atas 95%               cacat setelah rilis dicatat sebagai 'permintaan fitur'

  Hukum Goodhart: KETIKA SEBUAH UKURAN MENJADI SASARAN,
  IA BERHENTI MENJADI UKURAN YANG BAIK.

  Cara memakai metrik yang benar bukan menetapkan angka
  yang harus dicapai, melainkan melihat KECENDERUNGANNYA
  dan bertanya KENAPA.

  Cakupan yang TURUN dari 78% ke 61% adalah pertanyaan
  yang bagus. Cakupan yang tepat 90% karena diwajibkan
  tidak memberi tahu apa-apa.`,

  proyek: [
    {
      nama: 'GTAVerse (proyek UKPL kelompok, Laravel 12)',
      isi: `Putaran akhirnya menjalankan 195 kasus otomatis: 138 tes PHPUnit dengan 1.107 assertion dalam 18,4 detik, 20 uji integrasi HTTP lewat skrip Node.js, 34 skenario Selenium di Chrome, dan 3 skenario uji beban JMeter.

Dua keputusan yang layak ditiru. **Code coverage ditulis "tidak diukur"**, karena PHP di laptop pengujian tidak punya driver Xdebug maupun PCOV, dan kelompok memilih tidak menebak angka. Sebagai gantinya, setiap controller punya minimal satu berkas tes dan setiap cacat punya tes regresinya sendiri. Lalu pelajaran dari skenario Selenium BR-03 yang gagal karena bergantung pada tanggal hari ini, sedangkan tes PHPUnit yang membekukan waktu dengan \`Carbon::setTestNow\` tetap stabil kapan pun dijalankan.

Langkah lanjutan yang tertulis di sarannya: memasukkan suite tes ke CI, misalnya GitHub Actions, dan membekukan waktu juga di skrip Selenium.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menargetkan persentase cakupan kode sebagai syarat rilis.',
      kenapa: 'Cakupan menghitung baris yang dijalankan tanpa memedulikan apakah hasilnya diperiksa, sehingga cara termurah mencapai target itu adalah menulis uji yang memanggil banyak fungsi tanpa satu pun pernyataan pemeriksaan. Aturannya justru mendorong uji yang tidak menguji apa-apa.',
      benar: 'Pantau kecenderungan cakupan dan tanyakan kenapa ia berubah, dan nilai mutu uji dari kemampuannya menangkap kode yang sengaja dirusak.'
    },
    {
      salah: 'Membangun banyak uji antarmuka dan sedikit unit test.',
      kenapa: 'Susunan itu disebut ice cream cone dan gagal karena tiga hal sekaligus: kumpulan ujinya lambat sehingga orang berhenti menjalankannya, rapuh karena perubahan tata letak kecil mematahkan banyak uji, dan tidak menunjuk penyebab karena satu kegagalan bisa berarti seratus hal.',
      benar: 'Susun seperti piramida: unit test paling banyak, integration sedang, end-to-end paling sedikit dan hanya untuk alur terpenting.'
    },
    {
      salah: 'Mengotomatiskan semua kasus uji tanpa memeriksa apakah menguntungkan.',
      kenapa: 'Biaya menulis skrip baru kembali kalau ujinya dijalankan berkali-kali. Kasus uji yang jarang dijalankan atau fitur yang masih sering berubah membuat skripnya harus ditulis ulang terus, sehingga biayanya melebihi manfaatnya.',
      benar: 'Bandingkan biaya menulis skrip dengan biaya uji manual dikali berapa kali ia akan dijalankan, dan sisakan penilaian tampilan serta exploratory testing untuk manusia.'
    },
    {
      salah: 'Membandingkan jumlah cacat antar-modul yang ukurannya berbeda.',
      kenapa: 'Modul besar wajar punya lebih banyak cacat secara mutlak. Modul lima ribu baris dengan dua puluh cacat sebenarnya jauh lebih baik daripada modul lima ratus baris dengan lima belas cacat, meski angkanya lebih besar.',
      benar: 'Pakai defect density, yaitu jumlah cacat dibagi ukuran, sehingga perbandingannya adil.'
    },
    {
      salah: 'Melaporkan DRE segera setelah rilis sebagai bukti mutu pengujian.',
      kenapa: 'DRE membandingkan cacat sebelum rilis dengan cacat setelah rilis, sedangkan cacat setelah rilis masih terus bermunculan berbulan-bulan. Angka yang dihitung seminggu setelah rilis hampir selalu terlalu optimistis karena penyebutnya belum lengkap.',
      benar: 'Hitung DRE setelah jangka waktu yang disepakati, misalnya tiga atau enam bulan, dan sebutkan jangka waktunya bersama angkanya.'
    },
    {
      salah: 'Mengira manfaat TDD hanya membuat kode jadi teruji.',
      kenapa: 'Manfaat yang lebih besar adalah menulis uji lebih dulu memaksa perancangan antarmuka fungsi dari sudut pandang pemakainya, sebelum pikiran terjebak pada cara membuatnya bekerja. Ia juga membuat penyalinan keluaran program ke kolom hasil yang diharapkan menjadi mustahil.',
      benar: 'Perlakukan TDD sebagai alat perancangan, dan nilai hasilnya dari seberapa mudah antarmuka fungsinya dipakai, bukan hanya dari jumlah ujinya.'
    }
  ],

  analogi: `Bayangkan sebuah **pabrik roti** yang ingin menjaga mutunya.

**Piramida pengujian** adalah susunan pemeriksaannya.

**Di dasar**, ada ratusan pemeriksaan kecil dan cepat: suhu oven, berat adonan, kadar ragi. Masing-masing butuh **dua detik**, dan kalau ada yang meleset kamu **langsung tahu apa yang salah**.

**Di tengah**, ada pemeriksaan lini: apakah adonan yang keluar mesin pengaduk cocok masuk ke mesin pemanggang.

**Di puncak**, ada **mencicipi rotinya**. Ini pemeriksaan yang **paling mirip pengalaman pelanggan** — dan juga paling lambat, paling mahal, dan paling tidak menunjuk.

Kalau rotinya terasa aneh, kamu tahu **ada yang salah**. Kamu tidak tahu **apa**.

Sekarang bayangkan pabrik yang **membalik susunannya**: berhenti mengukur suhu oven, dan sebagai gantinya **mencicipi seratus roti** setiap batch.

Ini terasa lebih meyakinkan — bukankah mencicipi lebih "nyata" daripada mengukur suhu?

Tetapi tiga hal terjadi. **Pertama**, pemeriksaannya butuh berjam-jam, jadi lama-lama dilakukan seminggu sekali. **Kedua**, mengganti merek tepung membuat semua penilai bilang "berbeda", padahal rotinya baik-baik saja. **Ketiga**, ketika ada yang bilang "rasanya aneh", tidak ada yang tahu harus memeriksa apa.

Sekarang **kenapa cakupan bisa menipu**.

Bayangkan inspektur yang tugasnya **menyentuh setiap mesin di pabrik** setiap pagi, dan mencatat berapa persen mesin yang sudah ia sentuh.

Suatu hari ia mencapai **100 persen**. Laporannya sempurna.

Tetapi ia **cuma menyentuh**. Ia tidak pernah memeriksa apakah mesinnya menyala, apakah suhunya benar, apakah ada yang berbunyi aneh.

Angkanya jujur — **100 persen mesin memang tersentuh**. Yang keliru adalah anggapan bahwa "tersentuh" berarti "diperiksa".

Dan inilah bagian terakhirnya, **hukum Goodhart**.

Bayangkan manajemen menetapkan: *"inspektur harus mencapai 100 persen setiap hari."*

Sebelumnya inspektur mungkin **berhenti lebih lama** di mesin yang mencurigakan. Sekarang ia tidak bisa — berhenti lama berarti tidak sempat menyentuh semuanya.

Aturan itu **tidak cuma gagal memperbaiki mutu**. Ia **mengambil satu-satunya hal berguna** yang tadinya inspektur itu lakukan.`,

  latihan: [
    'Sebutkan empat keadaan ketika pengujian sebaiknya TIDAK diotomatiskan, beserta alasannya.',
    'Tulis rumus sederhana untuk menilai apakah sebuah kasus uji layak diotomatiskan, lalu terapkan pada uji yang butuh 2 jam untuk diskrip dan 10 menit manual, dijalankan 30 kali.',
    'Jelaskan susunan piramida pengujian dan sebutkan ciri tiap lapisan dari segi kecepatan, kerapuhan, dan kemampuan menunjuk penyebab.',
    'Jelaskan apa itu ice cream cone anti-pattern dan sebutkan tiga sebab kegagalannya.',
    'Sebutkan tiga tahap siklus TDD, dan jelaskan manfaat TDD yang lebih besar daripada sekadar membuat kode teruji.',
    'Tulis satu skenario BDD lengkap dengan pola Given-When-Then untuk fitur lupa kata sandi.',
    'Hitung defect density untuk modul 2500 baris dengan 12 cacat, lalu bandingkan dengan modul 400 baris dengan 9 cacat.',
    'Hitung DRE untuk rilis dengan 180 cacat ditemukan sebelum rilis dan 12 cacat setelah rilis, lalu jelaskan kenapa angka itu bisa berubah.',
    'Jelaskan kenapa cakupan 100 persen tidak menjamin kode teruji, dan tulis satu contoh uji bercakupan penuh yang tidak menguji apa pun.',
    'Jelaskan hukum Goodhart, dan berikan dua contoh metrik pengujian yang rusak ketika dijadikan sasaran.'
  ]
});


/* ============================================================
   Tambahan Uji Kualitas Perangkat Lunak — tiga topik dari
   pokok bahasan RPS IF21506 yang belum tercakup:
     - Teknik Pengujian Black Box (EP, BVA, use case)
     - Tingkatan Pengujian (unit, integrasi, sistem, penerimaan)
     - Pengujian Kinerja & Pengujian Keamanan
   ============================================================ */

TOPICS.push({
  id: 'ukpl-blackbox',
  judul: 'Teknik Pengujian Black Box',
  kategori: 'ukpl',
  tag: ['black box', 'equivalence partitioning', 'boundary value analysis', 'use case testing', 'error guessing'],
  ringkas: 'Lima kasus uji lulus semua, dan cacatnya tetap lolos. Yang keenam menemukannya.',

  fungsi: `**Memilih sedikit kasus uji yang menemukan cacat, tanpa perlu membaca kodenya.**

Terpakai di:

- **Bab pengujian** tugas akhir — tabel kasus uji hampir selalu diminta
- **Menguji sistem orang lain** yang kodenya tidak kamu punya
- **Menguji API** — masukan dan keluaran saja yang terlihat
- **Wawancara kerja** untuk posisi QA — EP dan BVA hampir pasti ditanyakan

Yang paling sering menyelamatkan: **cacat berkumpul di tepi.**

Batas ditulis sebagai perbandingan, dan salah memilih antara \`<\` dan \`<=\` menghasilkan cacat yang **hanya salah pada satu nilai**. Tidak akan pernah muncul di nilai lain mana pun.

Dan pasangan yang wajib dipakai bersama: **EP memastikan tiap kelas tersentuh, BVA memastikan tepinya diperiksa.** EP sendirian akan memilih wakil di tengah, jauh dari tempat cacatnya berada.`,

  feynman: {
    inti: `Bayangkan menguji **mesin minuman** tanpa membuka tutupnya.

Kamu tidak mencoba semua koin di dunia. Kamu membagi masukan ke dalam kelompok yang seharusnya diperlakukan sama: uang pas, uang kurang, uang lebih, koin palsu. Satu wakil per kelompok sudah cukup. Itu **equivalence partitioning**.

Lalu kamu mencoba tepat di **batasnya**: harga persis, kurang seratus rupiah, lebih seratus rupiah. Cacat paling sering bersembunyi di situ, karena programmer menulis \`<\` padahal maksudnya \`<=\`.

Satu jebakan: kalau kamu hanya menguji lewat tombol di depan mesin, kamu hanya bisa mengirim masukan yang disediakan tombol itu. Mesin yang menerima pesanan lewat jalur lain, misalnya aplikasi, bisa menerima masukan yang tidak pernah bisa dibentuk tombol.`,
    istilah: [
      { awam: 'kelompok masukan yang diperlakukan sama', teknis: 'equivalence partitioning (EP)' },
      { awam: 'mencoba tepat di batas', teknis: 'boundary value analysis (BVA)' },
      { awam: 'menebak tempat yang biasanya salah', teknis: 'error guessing / fault-based testing' },
      { awam: 'menguji tanpa membuka tutup', teknis: 'black box testing' },
      { awam: 'jalur pesanan selain tombol', teknis: 'permintaan HTTP langsung, di bawah antarmuka' }
    ],
    uji: [
      'Kenapa satu wakil per partisi sudah cukup?',
      'Kenapa nilai tepat di batas dan satu langkah di luarnya sama-sama harus diuji?',
      'Kenapa ada cacat yang tidak akan pernah tertangkap bila black box hanya dijalankan lewat antarmuka?'
    ]
  },

  praktik: {
    tujuan: 'Kamu punya tabel kasus uji yang tersusun rapi dan terbukti bisa menemukan cacat batas.',
    alat: [
      'Spreadsheet untuk tabel kasus uji',
      'Satu fungsi dari proyekmu sendiri'
    ],
    langkah: [
      { judul: 'Hitung dulu kenapa tidak bisa diuji semua',
        isi: `Untuk satu formulir di proyekmu, hitung jumlah kombinasi semua masukannya.

Angkanya akan besar sekali. Ini bukan untuk menakuti — ini yang membuat pemilihan kasus uji jadi keterampilan, bukan kerajinan.` },
      { judul: 'Bagi tiap masukan menjadi kelas ekuivalen',
        isi: `Untuk tiap kolom, tulis kelompok nilai yang **diperlakukan sama** oleh program.

Jangan lupa kelas **tidak sah** di kedua ujung: di bawah jangkauan dan di atasnya.

Ambil satu wakil dari tiap kelas.` },
      { judul: 'Jalankan kasus EP-mu, dan perhatikan semuanya lulus',
        isi: `Kalau semuanya lulus, jangan berhenti. Justru di sinilah kesalahan paling sering terjadi.

Wakil yang kamu pilih ada di tengah kelas, jauh dari tepi — dan cacat batas tidak pernah salah di tengah.` },
      { judul: 'Tambahkan nilai batas',
        isi: `Untuk tiap batas \`b\`, tambahkan tiga kasus: \`b-1\`, \`b\`, \`b+1\`.

Jangan lupakan tepi terluar: nilai terkecil yang sah, nilai terbesar yang sah, dan satu langkah di luar keduanya.` },
      { judul: 'Periksa penolakannya juga',
        isi: `Untuk masukan tidak sah, jangan cuma periksa bahwa ia ditolak.

Periksa juga **pesannya jelas**. Program yang menolak tanpa memberi tahu alasannya membuat penggunanya menebak.` },
      { judul: 'Tambahkan satu use case utuh',
        isi: `Telusuri satu alur pemakaian nyata dari awal sampai akhir, bukan satu fungsi.

Ini menemukan cacat yang **hanya muncul saat langkah dirangkai** — misalnya data yang tidak terbawa dari layar satu ke layar berikutnya.

Pengujian per fungsi tidak akan pernah menemukannya, karena tiap fungsinya memang benar.` },
      { judul: 'Tutup dengan error guessing',
        isi: `Coba yang biasanya bermasalah: teks kosong, spasi di awal, tanda kutip, angka nol, tanggal 29 Februari, dan teks yang sangat panjang.

Teknik ini tidak sistematis dan tidak bisa menggantikan yang lain, tetapi sering menemukan yang lolos dari semuanya.` },
      { judul: 'Jadikan tiap cacat sebagai uji permanen',
        isi: `Setiap cacat batas yang kamu temukan, masukkan nilainya ke kumpulan uji tetap **sebelum** memperbaiki kodenya.

Cacat yang diperbaiki tanpa uji penjaga akan kembali — mungkin oleh orang lain, mungkin oleh kamu sendiri.` }
    ],
    cek: [
      'Tabel kasus ujimu memuat kelas tidak sah di kedua ujung jangkauan',
      'Tiap batas punya tiga kasus uji: sebelum, tepat, dan sesudah',
      'Setiap cacat yang kamu temukan sudah punya kasus uji penjaganya'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa cacat berkumpul di tepi',

  konsep: `
**Black box testing** menguji perangkat lunak **dari luar**: masukan diberikan, keluaran diperiksa, isi kodenya tidak dilihat sama sekali.

Karena kodenya tidak dilihat, acuannya adalah **spesifikasi**. Dan karena acuannya spesifikasi, teknik ini bisa dipakai oleh orang yang bukan programmer — termasuk penguji khusus dan pengguna.

**Kenapa tidak diuji semuanya saja**

Karena mustahil. Satu masukan usia 0 sampai 120 sudah 121 nilai. Ditambah kelas tiket dan rute, jumlahnya belasan ribu. Ditambah tanggal, jutaan.

Ini bukan alasan untuk menyerah — ini yang membuat pengujian menjadi **keterampilan memilih**. Seluruh teknik di bawah ini adalah cara memilih sedikit kasus yang menemukan banyak cacat.

**Equivalence Partitioning**

Bagi seluruh kemungkinan masukan menjadi **kelas-kelas yang diperlakukan sama** oleh program. Ambil **satu wakil** dari tiap kelas.

Dasarnya sederhana: kalau usia 6 dan usia 7 diperlakukan sama persis, maka mengujinya keduanya tidak memberi informasi lebih daripada menguji salah satunya.

Yang sering dilupakan: **kelas tidak sah juga harus diuji**. Usia negatif, usia 200, teks di kolom angka, kolom kosong. Program yang benar harus **menolaknya dengan jelas**, dan itu perilaku yang perlu diperiksa.

**Boundary Value Analysis**

Cacat **berkumpul di tepi**, bukan di tengah. Untuk tiap batas \`b\`, uji **\`b-1\`, \`b\`, dan \`b+1\`**.

Alasannya bisa dilihat dari kodenya. Batas ditulis sebagai perbandingan: \`<\`, \`<=\`, \`>\`, \`>=\`. Salah memilih satu di antaranya menghasilkan cacat yang **hanya muncul tepat di titik batasnya** — dan tidak pernah muncul di nilai lain mana pun.

Karena itu EP dan BVA hampir selalu dipakai **bersama**: EP memastikan tiap kelas tersentuh, BVA memastikan tepi tiap kelas diperiksa.

**Decision Table Testing**

Untuk aturan dengan beberapa syarat, buat tabel semua kombinasinya lalu isi tindakannya. Sel yang kosong berarti aturannya **belum ditetapkan siapa pun** — dan itu temuan spesifikasi, bukan temuan bug.

**State Transition Testing**

Untuk sistem yang punya keadaan — status pesanan, alur persetujuan. Uji perpindahan yang sah **dan yang tidak sah**. Yang tidak sah jumlahnya jauh lebih banyak, dan justru di situ cacat bersembunyi.

**Use Case Testing**

Susun kasus uji dari **alur pemakaian nyata**, bukan dari daftar fungsi. Satu use case dibaca dari awal sampai akhir seperti yang akan dilakukan pengguna.

Kelebihannya: ia menemukan cacat yang **hanya muncul saat langkah-langkah dirangkai** — misalnya data yang tidak terbawa dari layar satu ke layar berikutnya. Pengujian per fungsi tidak akan pernah menemukannya, karena tiap fungsinya memang benar.

**Error Guessing**

Menebak berdasarkan pengalaman: nilai nol, teks kosong, tanda kutip, spasi di awal, angka negatif, tanggal 29 Februari.

Teknik ini **tidak sistematis** dan tidak bisa menggantikan yang lain. Tetapi ia sering menemukan cacat yang lolos dari semua teknik sistematis, dan ia menjadi lebih tajam seiring bertambahnya pengalaman.

**Kelebihan dan batas black box**

Kelebihannya: tidak butuh akses kode, bisa dikerjakan oleh penguji khusus, dan mengukur **yang dijanjikan spesifikasi**.

Batasnya: ia tidak bisa tahu ada **cabang kode yang tidak pernah tersentuh**. Untuk itu dibutuhkan white box. Keduanya melengkapi, bukan bersaing.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# KENAPA CACAT BERKUMPUL DI TEPI\n#\n# Spesifikasi: anak 0-12 tahun dapat diskon 50%\n#\n# Ditulis programmer:\n#     if usia < 12:  return 50\n#\n# Seharusnya:\n#     if usia <= 12: return 50\n#\n# Usia  6 -> 50%  benar\n# Usia 11 -> 50%  benar\n# Usia 12 ->  0%  SALAH   <-- hanya di sini\n# Usia 13 ->  0%  benar\n#\n# Cacatnya cuma ada pada SATU nilai dari 121.\n# Uji acak punya peluang 1/121 menyentuhnya.\n# Uji batas menyentuhnya dengan PASTI.',
      penjelasan: `
Kenapa cacat berkumpul di tepi? Ini bukan kebetulan atau kebiasaan buruk programmer. Alasannya ada pada **bentuk kodenya sendiri**.

Sebuah batas dinyatakan dengan operator perbandingan, dan ada **empat** pilihan: \`<\`, \`<=\`, \`>\`, \`>=\`. Untuk batas "anak sampai 12 tahun", programmer harus memilih antara \`usia < 12\` dan \`usia <= 12\`.

Kedua pilihan itu berbeda **tepat pada satu nilai**: usia 12.

Untuk 120 nilai lainnya, keduanya memberi jawaban yang sama persis. Itulah sebabnya cacat batas begitu sulit ditemukan secara kebetulan — ia **tidak salah di mana-mana kecuali di satu titik**.

Sekarang lihat betapa mudahnya kesalahan ini terjadi. Spesifikasinya berbunyi *"anak 0 sampai 12 tahun"*. Kata "sampai" dalam bahasa sehari-hari **ambigu**: apakah 12 termasuk atau tidak?

Programmer membacanya sekilas, menulis \`< 12\`, dan pindah ke baris berikutnya. Tidak ada yang terasa salah. Kodenya berjalan. Ujinya lulus.

Dan di sinilah equivalence partitioning saja **tidak cukup**, meskipun ia dikerjakan dengan benar.

EP menyuruh mengambil satu wakil dari tiap kelas. Wakil yang wajar untuk kelas "anak" adalah 6 — di tengah, jauh dari tepi, terasa mewakili. Ujinya lulus. Wakil untuk "dewasa" adalah 30. Lulus. Wakil untuk "lansia" adalah 70. Lulus.

**Lima kasus uji, lima kali lulus, dan cacatnya masih di sana.**

Yang membuatnya ketahuan adalah menambahkan **tepi** ke tiap kelas. Untuk batas 12: uji 11, 12, dan 13. Nilai 12 langsung gagal, dan letak cacatnya langsung terlihat.

Perhatikan bahwa BVA **tidak menggantikan** EP — ia melengkapinya. EP memastikan tiap kelas tersentuh; BVA memastikan tepi tiap kelas diperiksa. Dipakai bersama, jumlah kasusnya masih kecil: sekitar tiga kali jumlah batasnya.

Ada satu hal lagi yang sering terlewat: **tepi terluar**.

Untuk jangkauan 0 sampai 120, tepinya bukan cuma 12 dan 60. Ada juga \`-1\`, \`0\`, \`120\`, dan \`121\`. Dua di antaranya harus **ditolak**, dan penolakan itu perilaku yang perlu diperiksa sama seriusnya dengan penerimaan.

Program yang menerima usia \`-5\` dan menghitung diskon untuknya tidak melempar galat apa pun. Ia cuma memberi jawaban yang salah, diam-diam.

Terakhir, satu kebiasaan yang membuat semua ini bertahan: **setiap cacat batas yang ditemukan, jadikan kasus uji permanen**. Cacat yang diperbaiki tanpa uji penjaga akan kembali — mungkin oleh orang lain, mungkin oleh kamu sendiri enam bulan kemudian, saat kondisi itu ditulis ulang karena alasan lain.
`
    }
  ],

  kode: { python: String.raw`# ============================================
# Black box: equivalence partitioning & BVA
# ============================================
import random

# --------------------------------------------
# 0. Fungsi yang diuji -- ada satu cacat batas
# --------------------------------------------
def potongan(usia):
    """Diskon tiket: 0-12 anak 50%, 13-59 dewasa 0%,
       60+ lansia 30%.  (ada cacat di salah satu batas)"""
    if usia < 0 or usia > 120:
        raise ValueError("usia di luar jangkauan")
    if usia < 12:              # <-- CACAT: seharusnya <= 12
        return 50
    if usia >= 60:
        return 30
    return 0

# --------------------------------------------
# 1. Pengujian menyeluruh itu mustahil
# --------------------------------------------
print("--- kenapa tidak diuji semuanya saja ---")
print("  Satu masukan usia 0..120        : 121 nilai")
print("  Ditambah kelas (3) & rute (40)  : "
      + str(121 * 3 * 40) + " kombinasi")
print("  Ditambah tanggal (365)          : "
      + str(121 * 3 * 40 * 365) + " kombinasi")
print("")
print("  Dan itu baru empat masukan. Menguji semuanya")
print("  mustahil, jadi seluruh keterampilan pengujian")
print("  adalah keterampilan MEMILIH.")

# --------------------------------------------
# 2. Equivalence Partitioning
# --------------------------------------------
print("")
print("--- equivalence partitioning ---")
KELAS = [
    ("tidak sah bawah", -5,   "ditolak"),
    ("anak",             6,   "50%"),
    ("dewasa",          30,   "0%"),
    ("lansia",          70,   "30%"),
    ("tidak sah atas", 130,   "ditolak"),
]
print("  " + "kelas".ljust(18) + "wakil".rjust(7)
      + "  harapan".ljust(12) + "hasil")
for nama, wakil, harap in KELAS:
    try:
        hasil = str(potongan(wakil)) + "%"
    except ValueError:
        hasil = "ditolak"
    tanda = "  OK" if hasil == harap else "  GAGAL"
    print("  " + nama.ljust(18) + str(wakil).rjust(7)
          + "  " + harap.ljust(10) + hasil + tanda)
print("")
print("  5 kasus uji, semuanya LULUS. Kalau berhenti di")
print("  sini, cacatnya lolos ke produksi.")

# --------------------------------------------
# 3. Boundary Value Analysis
# --------------------------------------------
print("")
print("--- boundary value analysis ---")
print("  Cacat berkumpul di TEPI, bukan di tengah.")
print("  Untuk tiap batas b, uji b-1, b, dan b+1.")
print("")
BATAS = [
    (-1,   "ditolak"), (0,   "50%"),  (1,   "50%"),
    (11,   "50%"),     (12,  "50%"),  (13,  "0%"),
    (59,   "0%"),      (60,  "30%"),  (61,  "30%"),
    (120,  "30%"),     (121, "ditolak"),
]
gagal = 0
print("  " + "usia".rjust(6) + "  " + "harapan".ljust(10) + "hasil")
for usia, harap in BATAS:
    try:
        hasil = str(potongan(usia)) + "%"
    except ValueError:
        hasil = "ditolak"
    if hasil == harap:
        tanda = "  OK"
    else:
        tanda = "  <-- GAGAL"
        gagal += 1
    print("  " + str(usia).rjust(6) + "  " + harap.ljust(10)
          + hasil.ljust(9) + tanda)
print("")
print("  " + str(gagal) + " kasus gagal. Cacatnya di batas 12:")
print("  ditulis 'usia < 12', seharusnya 'usia <= 12'.")
print("  Anak berusia tepat 12 tahun kehilangan diskonnya.")

# --------------------------------------------
# 4. Kenapa uji acak tidak menemukannya
# --------------------------------------------
print("")
print("--- 1000 uji acak vs 11 uji batas ---")
random.seed(7)
ketemu = 0
for _ in range(1000):
    u = random.randint(0, 120)
    if u == 12:
        ketemu += 1
print("  usia 12 muncul " + str(ketemu) + " kali dari 1000 uji acak")
print("  peluang tiap uji menyentuhnya: 1/121 = "
      + ("%.2f%%" % (100 / 121)))
print("")
print("  Uji acak MUNGKIN menemukannya. Uji batas PASTI")
print("  menemukannya, dengan 11 kasus, bukan 1000.")

# --------------------------------------------
# 5. Setelah diperbaiki
# --------------------------------------------
def potongan_benar(usia):
    if usia < 0 or usia > 120:
        raise ValueError("usia di luar jangkauan")
    if usia <= 12:
        return 50
    if usia >= 60:
        return 30
    return 0

print("")
print("--- setelah diperbaiki ---")
sisa = 0
for usia, harap in BATAS:
    try:
        hasil = str(potongan_benar(usia)) + "%"
    except ValueError:
        hasil = "ditolak"
    if hasil != harap:
        sisa += 1
        print("  masih gagal: usia " + str(usia))
print("  kasus gagal tersisa: " + str(sisa))
print("")
print("  Tambahkan kasus uji usia 12 ini ke kumpulan uji")
print("  permanenmu. Cacat yang sudah diperbaiki tanpa uji")
print("  penjaga akan kembali suatu hari.")` },
  output: `--- kenapa tidak diuji semuanya saja ---
  Satu masukan usia 0..120        : 121 nilai
  Ditambah kelas (3) & rute (40)  : 14520 kombinasi
  Ditambah tanggal (365)          : 5299800 kombinasi

  Dan itu baru empat masukan. Menguji semuanya
  mustahil, jadi seluruh keterampilan pengujian
  adalah keterampilan MEMILIH.

--- equivalence partitioning ---
  kelas               wakil  harapan   hasil
  tidak sah bawah        -5  ditolak   ditolak  OK
  anak                    6  50%       50%  OK
  dewasa                 30  0%        0%  OK
  lansia                 70  30%       30%  OK
  tidak sah atas        130  ditolak   ditolak  OK

  5 kasus uji, semuanya LULUS. Kalau berhenti di
  sini, cacatnya lolos ke produksi.

--- boundary value analysis ---
  Cacat berkumpul di TEPI, bukan di tengah.
  Untuk tiap batas b, uji b-1, b, dan b+1.

    usia  harapan   hasil
      -1  ditolak   ditolak    OK
       0  50%       50%        OK
       1  50%       50%        OK
      11  50%       50%        OK
      12  50%       0%         <-- GAGAL
      13  0%        0%         OK
      59  0%        0%         OK
      60  30%       30%        OK
      61  30%       30%        OK
     120  30%       30%        OK
     121  ditolak   ditolak    OK

  1 kasus gagal. Cacatnya di batas 12:
  ditulis 'usia < 12', seharusnya 'usia <= 12'.
  Anak berusia tepat 12 tahun kehilangan diskonnya.

--- 1000 uji acak vs 11 uji batas ---
  usia 12 muncul 6 kali dari 1000 uji acak
  peluang tiap uji menyentuhnya: 1/121 = 0.83%

  Uji acak MUNGKIN menemukannya. Uji batas PASTI
  menemukannya, dengan 11 kasus, bukan 1000.

--- setelah diperbaiki ---
  kasus gagal tersisa: 0

  Tambahkan kasus uji usia 12 ini ke kumpulan uji
  permanenmu. Cacat yang sudah diperbaiki tanpa uji
  penjaga akan kembali suatu hari.`,

  proyek: [
    {
      nama: 'GTAVerse: artikel ilmiah',
      isi: `Fungsinya diuji dengan 82 kasus black box dari EP, BVA, tabel keputusan, dan transisi status. Pada kode awal, 79 dari 81 kasus otomatis lulus (97,53%). Dua yang gagal ternyata galat penting: panel admin galat 500 bila permintaan sunting tidak membawa kolom \`slug\`, dan halaman detail jatuh ke meta description bawaan situs.

Keduanya **tidak muncul** di sesi manual di peramban. Bukan karena pengujinya kurang teliti: formulir selalu mengirim semua kolom, dan elemen meta tidak tampil di layar. Kasus black box yang sama baru menemukannya ketika dijalankan di bawah antarmuka lewat PHPUnit.`
    },
    {
      nama: 'GTAVerse: partisi karakter khusus',
      isi: `Pengujian berorientasi objek menambahkan partisi "karakter khusus" pada pencarian. Hasilnya DEF-01: \`%\` dan \`_\` diteruskan ke \`LIKE\` tanpa di-escape, sehingga kata kunci \`%\` menampilkan **semua** artikel. BVA-nya juga lengkap: judul 255 dan 256 karakter, ringkasan 500 dan 501, isi saran 5.000 dan 5.001, serta kiriman saran ke-5 dan ke-6 dalam satu menit.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai equivalence partitioning saja dan menganggap cakupannya sudah memadai.',
      kenapa: 'Wakil yang dipilih untuk tiap kelas biasanya nilai di tengah, jauh dari tepi. Cacat batas hanya salah pada satu nilai tepat di titik batasnya, sehingga seluruh kasus uji bisa lulus sementara cacatnya masih ada.',
      benar: 'Pakai EP untuk memastikan tiap kelas tersentuh, lalu tambahkan BVA untuk memeriksa tepi tiap kelas.'
    },
    {
      salah: 'Menguji hanya kelas masukan yang sah.',
      kenapa: 'Program yang benar harus menolak masukan tidak sah dengan jelas, dan penolakan itu adalah perilaku yang dijanjikan spesifikasi. Program yang menerima usia negatif lalu menghitung diskon untuknya tidak melempar galat apa pun, ia hanya memberi jawaban salah secara diam-diam.',
      benar: 'Sertakan kelas tidak sah di kedua ujung jangkauan, dan periksa bahwa pesan penolakannya jelas.'
    },
    {
      salah: 'Menambah jumlah kasus uji acak dengan harapan menemukan lebih banyak cacat.',
      kenapa: 'Cacat batas hanya salah pada satu nilai dari seluruh jangkauan, sehingga tiap uji acak cuma punya peluang kecil menyentuhnya. Seribu uji acak tetap tidak menjamin, sementara sebelas uji batas menemukannya dengan pasti.',
      benar: 'Pilih kasus uji dari batas dan kelas ekuivalen, bukan dari pembangkit acak.'
    },
    {
      salah: 'Menyusun kasus uji dari daftar fungsi, satu fungsi satu uji.',
      kenapa: 'Sebagian cacat hanya muncul ketika langkah-langkah dirangkai, misalnya data yang tidak terbawa dari satu layar ke layar berikutnya. Pengujian per fungsi tidak akan menemukannya karena tiap fungsinya memang benar bila dijalankan sendiri.',
      benar: 'Tambahkan use case testing yang menelusuri satu alur pemakaian nyata dari awal sampai akhir.'
    },
    {
      salah: 'Menganggap error guessing sebagai teknik yang bisa menggantikan yang sistematis.',
      kenapa: 'Error guessing bergantung pada pengalaman penguji dan tidak punya jaminan cakupan apa pun, sehingga dua penguji bisa menghasilkan kumpulan uji yang sangat berbeda. Ia tidak bisa dipertanggungjawabkan sebagai bukti cakupan.',
      benar: 'Kerjakan teknik sistematisnya lebih dulu, lalu pakai error guessing sebagai tambahan di atasnya.'
    },
    {
      salah: 'Memperbaiki cacat batas tanpa menambahkan kasus uji penjaganya.',
      kenapa: 'Kondisi batas sering ditulis ulang karena alasan lain di kemudian hari, dan tanpa uji penjaga tidak ada yang memberi tahu bahwa cacat lama kembali. Cacat yang pernah terjadi cenderung terulang di kode yang ditulis dengan cara serupa.',
      benar: 'Setiap kali menemukan cacat batas, tambahkan nilai batasnya ke kumpulan uji permanen sebelum memperbaiki kodenya.'
    }
  ],

  analogi: `Bayangkan **pagar kampus yang dijaga satpam**.

Kamu diminta menguji apakah aturan "hanya mahasiswa yang boleh masuk" benar-benar berlaku.

Cara pertama: kamu kirim **satu mahasiswa**, satu dosen, dan satu orang asing. Ketiganya diperlakukan dengan benar. Kesimpulan: pagarnya aman.

Tapi kamu belum menguji **tepinya**. Bagaimana dengan mahasiswa yang kartunya kedaluwarsa **hari ini**? Kemarin? Besok?

Di situlah aturannya ditulis sebagai perbandingan tanggal — dan di situlah satpam, atau kodenya, bisa salah memilih antara "sebelum" dan "sampai dengan".

Orang yang kartunya kedaluwarsa sebulan lalu jelas ditolak. Orang yang kartunya berlaku sebulan lagi jelas diterima. **Yang kedaluwarsa tepat hari ini** — itu satu-satunya kasus yang jawabannya bergantung pada pilihan operator, dan satu-satunya yang bisa salah.

Kirim sepuluh ribu orang acak, dan kemungkinan besar tidak satu pun kartunya kedaluwarsa tepat hari ini.

Kirim **tiga orang** — kemarin, hari ini, besok — dan kamu pasti tahu jawabannya.`,

  latihan: [
    'Jelaskan kenapa pengujian menyeluruh mustahil, dengan menghitung jumlah kombinasi untuk empat masukan pada satu formulir nyata.',
    'Bagi masukan sebuah formulir pendaftaran menjadi kelas ekuivalen, termasuk kelas tidak sah, lalu pilih wakilnya.',
    'Untuk kelas yang sama, tambahkan kasus uji batas, lalu hitung berapa jumlah kasus ujinya bertambah.',
    'Tulis satu fungsi dengan cacat batas, lalu tunjukkan bahwa lima kasus EP lulus semua sementara kasus batas menemukannya.',
    'Hitung peluang satu uji acak menyentuh nilai batas pada jangkauan 0 sampai 1000, lalu bandingkan dengan jumlah kasus uji batas yang dibutuhkan.',
    'Susun decision table untuk aturan diskon dengan tiga syarat, lalu tunjukkan sel mana yang aturannya belum ditetapkan.',
    'Buat state transition diagram untuk status pesanan, lalu daftar perpindahan yang tidak sah dan uji penolakannya.',
    'Susun kasus uji use case untuk satu alur pemakaian nyata, dan jelaskan cacat jenis apa yang hanya bisa ditemukan cara ini.',
    'Sebutkan lima tebakan error guessing yang menurutmu paling sering menemukan cacat, beserta alasannya.',
    'Jelaskan satu jenis cacat yang tidak mungkin ditemukan black box testing, dan teknik apa yang dibutuhkan untuk itu.'
  ]
});


TOPICS.push({
  id: 'ukpl-tingkatan',
  judul: 'Tingkatan Pengujian & Strategi Integrasi',
  kategori: 'ukpl',
  tag: ['unit testing', 'integration testing', 'system testing', 'acceptance testing', 'stub', 'driver', 'regresi', 'smoke'],
  ringkas: 'Dua puluh modul disatukan sekaligus, satu cacat muncul — dan ada 190 tersangka.',

  fungsi: `**Menyusun urutan pengujian supaya kegagalan menunjuk ke satu tempat, bukan ke mana-mana.**

Terpakai di:

- **Merencanakan pengujian** proyek yang punya banyak modul
- **Bab pengujian** — tingkatan pengujian hampir selalu diminta
- **Kerja tim** — menentukan siapa menguji apa
- **Menjawab "kenapa lambat sekali mencari bug ini"**

Yang paling menghemat waktu: **integrasi bertahap membeli kemampuan menunjuk letak cacat.**

Menyatukan dua puluh modul sekaligus lalu menemukan satu cacat berarti 190 hubungan jadi tersangka. Menambah satu modul tiap kali membuat tersangkanya selalu modul terbaru.

Dan yang paling sering tertukar: **retest menjalankan uji yang dulu GAGAL; regresi menjalankan uji yang dulu LULUS.** Keduanya wajib, dan tidak saling menggantikan.`,

  feynman: {
    inti: `Bayangkan memasak sayur sop.

Kamu mencicipi **bahan satu per satu** dulu: wortelnya tidak busuk, garamnya memang garam (**unit**). Lalu mencicipi setelah dua-tiga bahan dicampur (**integrasi**). Lalu mencicipi sop utuh di panci (**sistem**). Terakhir, tamu yang mencicipi dan memutuskan apakah sop itu sesuai pesanan (**penerimaan**).

Kalau semua bahan dimasukkan sekaligus lalu sopnya terlalu asin, kamu tidak tahu pelakunya: garam, kaldu blok, atau kecap. Itu masalah **big bang**: makin banyak bagian yang disatukan sekaligus, makin banyak tersangka saat ada yang salah.

Setiap tingkat juga menangkap jenis masalah yang berbeda. Cicip per bahan tidak akan tahu bahwa panci terlalu kecil untuk tamu sebanyak itu.`,
    istilah: [
      { awam: 'cicip bahan satu per satu', teknis: 'unit testing' },
      { awam: 'cicip setelah beberapa bahan dicampur', teknis: 'integration testing' },
      { awam: 'cicip sop utuh', teknis: 'system / end-to-end testing' },
      { awam: 'tamu yang memutuskan', teknis: 'acceptance testing (UAT)' },
      { awam: 'semua bahan sekaligus', teknis: 'integrasi big bang' },
      { awam: 'menambah bahan satu per satu', teknis: 'integrasi inkremental: top-down, bottom-up' },
      { awam: 'bahan pengganti sementara', teknis: 'stub dan driver' }
    ],
    uji: [
      'Kenapa integrasi big bang membuat pencarian cacat lambat?',
      'Cacat apa yang mustahil ditemukan unit test, berapa pun jumlahnya?',
      'Kenapa UAT tidak bisa menggantikan pengujian tingkat bawah?'
    ]
  },

  praktik: {
    tujuan: 'Kamu punya rencana integrasi bertahap yang jelas, beserta stub dan driver yang dibutuhkan.',
    alat: [
      'Kertas untuk pohon modul',
      'Kerangka pengujian seperti pytest',
      'Proyekmu sendiri'
    ],
    langkah: [
      { judul: 'Gambar pohon modulmu',
        isi: `Gambar modul mana memanggil modul mana.

Kalau gambarnya terlalu ruwet untuk digambar, itu sendiri temuan: modulmu terlalu saling terikat, dan integrasinya akan sulit apa pun strateginya.` },
      { judul: 'Hitung tersangkanya untuk big bang',
        isi: `- pasangan antarmuka = \`n(n-1)/2\`

Isi n dengan jumlah modulmu. Angka itu adalah berapa hubungan yang harus dicurigai kalau kamu menyatukan semuanya sekaligus.

Bandingkan dengan \`n-1\` untuk integrasi bertahap.` },
      { judul: 'Pilih strategi dari risikonya',
        isi: `Satu pertanyaan menentukan: **bagian mana yang paling berisiko?**

- risiko di **alur dan logika utama** → **top-down**, supaya alurnya bisa diperlihatkan lebih awal
- risiko di **modul dasar** yang rumit → **bottom-up**, supaya bagian tersulitnya terbukti lebih dulu` },
      { judul: 'Buat stub atau driver yang dibutuhkan',
        isi: `- **stub** menggantikan modul yang **dipanggil** — ia menjawab
- **driver** menggantikan modul yang **memanggil** — ia bertanya

Top-down butuh stub, bottom-up butuh driver. Hitung berapa yang harus kamu buat sebelum memulai.` },
      { judul: 'Buat stub-nya bisa gagal',
        isi: `Stub yang selalu mengembalikan data rapi dan selalu berhasil **berbahaya**.

Modul di atasnya lulus uji tanpa pernah menghadapi data kosong atau panggilan yang gagal — dan cacat penanganan galatnya baru muncul setelah modul asli dipasang.

Buat stub yang juga bisa mengembalikan kegagalan.` },
      { judul: 'Integrasikan satu per satu, uji tiap kali',
        isi: `Tambah satu modul, jalankan seluruh ujinya, catat hasilnya.

Kalau tadi lulus dan sekarang gagal, penyebabnya hampir pasti berkaitan dengan modul yang baru masuk.` },
      { judul: 'Pisahkan retest dan regresi',
        isi: `Setelah tiap perbaikan, jalankan **dua** hal:

- **retest** — kasus uji yang tadi gagal, untuk membuktikan cacatnya hilang
- **regresi** — kasus uji yang tadi lulus, untuk membuktikan tidak ada yang rusak

Hanya menjalankan yang pertama adalah kesalahan yang paling sering terjadi.` },
      { judul: 'Susun kasus uji penerimaan lebih dulu',
        isi: `Tulis kasus uji penerimaan **bersamaan** dengan dokumen kebutuhan, sebelum satu baris kode ditulis.

Menyusunnya belakangan berarti menyusunnya dari sistem yang sudah ada — dan ia tidak lagi bisa membuktikan kesesuaian dengan permintaan.` }
    ],
    cek: [
      'Kamu tahu berapa tersangka yang kamu hindari dengan integrasi bertahap',
      'Stub-mu bisa mengembalikan kegagalan, bukan cuma keberhasilan',
      'Setiap perbaikan diikuti retest dan regresi, bukan salah satunya saja'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa integrasi dilakukan bertahap',

  konsep: `
Pengujian dilakukan pada **empat tingkat**, dan masing-masing menjawab pertanyaan yang berbeda. Melewatkan satu tingkat tidak bisa ditutup dengan memperbanyak tingkat yang lain.

| Tingkat | Yang diuji | Siapa | Acuannya |
|---|---|---|---|
| **Unit** | satu fungsi atau kelas | programmer | perancangan rinci |
| **Integrasi** | hubungan antar modul | programmer / penguji | perancangan arsitektur |
| **Sistem** | seluruh sistem utuh | penguji | spesifikasi kebutuhan |
| **Penerimaan** | sesuai kebutuhan bisnis | pengguna / klien | kebutuhan pengguna |

Perhatikan kolom **acuan**. Tiap tingkat diuji terhadap **dokumen pasangannya** di sisi kiri V-Model — bukan terhadap kode yang sedang dibaca. Inilah yang membuat uji bisa gagal; kalau acuannya kodenya sendiri, ujinya selalu lulus.

**Unit testing**

Menguji satu bagian terkecil **secara terpisah**. Ketergantungannya diganti tiruan supaya kegagalannya menunjuk tepat ke satu tempat.

Kalau sebuah unit sulit diuji sendiri, itu **bukan masalah pengujian** — itu tanda rancangannya terlalu terikat pada hal lain. Kesulitan mengujinya adalah umpan balik tentang rancangan.

**Integration testing**

Modul yang masing-masing benar bisa **gagal saat disatukan**: satuan berbeda, urutan argumen tertukar, satu mengira nilai kosong artinya nol sementara yang lain mengira artinya belum diisi.

Empat strateginya:

- **Big bang** — satukan semuanya sekaligus. Cepat disiapkan, tetapi ketika cacat muncul, **semua hubungan jadi tersangka**.
- **Top-down** — mulai dari modul atas, modul bawah yang belum siap diganti **stub**. Alur utama terlihat sejak awal; modul bawah teruji paling akhir.
- **Bottom-up** — mulai dari modul bawah, pemanggilnya diganti **driver**. Modul dasar teruji paling awal; alur utama baru terlihat di akhir.
- **Sandwich** — keduanya sekaligus, bertemu di tengah. Paling cepat, paling banyak tiruan yang harus dibuat.

**Stub dan driver** sering tertukar:

- **stub** menggantikan modul yang **dipanggil** — ia menjawab
- **driver** menggantikan modul yang **memanggil** — ia bertanya

**System testing**

Menguji sistem **utuh** terhadap spesifikasi kebutuhan, di lingkungan yang menyerupai lingkungan sebenarnya.

Di sinilah kebutuhan **non-fungsional** diuji: kinerja, keamanan, keterpakaian, kompatibilitas. Kebutuhan seperti ini tidak bisa diuji di tingkat unit, karena ia sifat **keseluruhan**, bukan sifat bagian.

**Acceptance testing**

- **Alpha** — di tempat pengembang, oleh pengguna internal atau QA
- **Beta** — di tempat pengguna, oleh pengguna nyata terbatas
- **UAT** — skenario bisnis nyata, oleh klien yang membayar

Yang diuji di sini **bukan** *"apakah sistemnya benar"*, melainkan *"apakah ini yang kami minta"*.

Sistem bisa lulus semua uji sistem dan tetap gagal di sini. Kalau itu terjadi, yang salah **spesifikasinya**, bukan kodenya — dan itulah sebabnya kasus uji penerimaan sebaiknya disusun **di awal**, bersamaan dengan kebutuhannya.

**Empat jenis uji yang sering tertukar**

- **Smoke** — cepat dan dangkal. Menjawab: layak diuji lebih lanjut atau tidak?
- **Sanity** — cepat dan sempit. Menjawab: perbaikan tadi jalan, tanpa uji lengkap?
- **Retest** — menjalankan kasus uji yang **dulu gagal**. Menjawab: cacatnya benar-benar hilang?
- **Regresi** — menjalankan kasus uji yang **dulu lulus**. Menjawab: perbaikan tadi merusak yang lain?

Retest dan regresi paling sering tertukar, dan keduanya wajib. Retest membuktikan perbaikannya berhasil; regresi membuktikan perbaikannya tidak merusak hal lain.

**Biaya memperbaiki cacat naik tiap tingkat**

Makin lambat sebuah cacat ditemukan, makin mahal memperbaikinya — karena makin banyak pekerjaan yang sudah dibangun di atasnya. Cacat spesifikasi yang ketahuan setelah sistem dipakai menuntut perubahan pada rancangan, kode, dokumen, data yang sudah masuk, dan kebiasaan penggunanya.

Inilah alasan sesungguhnya menguji sejak awal: bukan karena lebih rajin, melainkan karena **lebih murah**.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# BIG BANG vs INTEGRASI BERTAHAP\n#\n# n modul disatukan -> jumlah pasangan antarmuka:\n#     n * (n-1) / 2\n#\n#   modul   pasangan   tersangka bila cacat muncul\n#       3          3   3   (big bang)\n#      10         45   45\n#      20        190   190\n#\n# Integrasi bertahap: tambah SATU modul tiap kali.\n# Cacat yang muncul setelah menambahkan modul ke-k\n# hampir pasti ada pada hubungan modul itu --\n# tersangkanya k-1, bukan 190.\n#\n# Waktu penyiapannya lebih lama.\n# Waktu MENCARI cacatnya jauh lebih pendek.',
      penjelasan: `
Big bang integration terlihat masuk akal kalau dilihat dari sisi persiapannya. Tidak perlu membuat stub, tidak perlu membuat driver, tidak perlu menyusun urutan. Tinggal satukan semuanya dan jalankan.

Yang tidak terlihat adalah harganya, dan harganya dibayar di tempat lain.

Hitung jumlah **pasangan antarmuka**. Dengan \`n\` modul, ada \`n(n-1)/2\` pasangan yang mungkin saling berhubungan. Untuk 20 modul: **190**.

Sekarang jalankan sistemnya dan muncul satu kegagalan. Pertanyaannya: **di antarmuka mana?**

Jawabannya bisa di mana saja dari 190 kemungkinan. Dan kamu tidak punya petunjuk untuk mempersempitnya, karena semuanya baru pertama kali berjalan bersamaan.

Bandingkan dengan integrasi bertahap. Kamu menyatukan modul satu per satu. Setelah menambahkan modul ke-\`k\`, sistemnya diuji lagi. Kalau ia gagal sekarang padahal tadi lulus, maka penyebabnya hampir pasti **berkaitan dengan modul yang baru saja ditambahkan**.

Tersangkanya turun dari 190 menjadi paling banyak \`k-1\` — dan biasanya jauh lebih sedikit, karena tidak semua modul berhubungan langsung.

Perhatikan apa yang sebenarnya kamu beli. Bukan lebih sedikit cacat — cacatnya sama saja. Yang kamu beli adalah **kemampuan menunjuk letaknya**.

Dan itu berharga karena waktu memperbaiki cacat sebagian besar habis untuk **mencari**, bukan untuk mengetik perbaikannya. Menemukan baris yang salah biasanya jauh lebih lama daripada mengubahnya.

Sekarang biaya bertahap juga jelas: kamu harus membuat **stub** atau **driver** untuk modul yang belum ikut. Itu pekerjaan tambahan yang tidak akan dikirim ke pengguna.

Untuk pohon dengan enam modul, top-down membutuhkan stub untuk semua modul selain akar. Bottom-up membutuhkan driver untuk semua modul selain akar. Sandwich membutuhkan keduanya, dan karena itu paling banyak pekerjaan tiruannya — tetapi paling cepat selesai, karena dua sisi berjalan bersamaan.

Cara memilihnya bisa ditentukan dari satu pertanyaan: **bagian mana yang paling berisiko?**

Kalau risiko terbesarnya ada pada **alur dan logika utama** — misalnya spesifikasinya masih diperdebatkan — pilih **top-down**, supaya alur utamanya bisa diperlihatkan ke pengguna lebih awal.

Kalau risiko terbesarnya ada pada **modul dasar** — misalnya perhitungan rumit atau akses ke perangkat keras — pilih **bottom-up**, supaya bagian tersulitnya terbukti bekerja sebelum yang lain dibangun di atasnya.

Dan satu hal yang berlaku untuk semua strategi: **stub yang terlalu pintar berbahaya**. Stub yang mengembalikan data yang selalu rapi dan selalu berhasil membuat modul di atasnya lulus uji tanpa pernah menghadapi keadaan yang sulit. Buat stub yang juga bisa mengembalikan kegagalan dan data kosong.
`
    }
  ],

  kode: { python: String.raw`# ============================================
# Tingkatan pengujian & strategi integrasi
# ============================================

# --------------------------------------------
# 1. Empat tingkatan
# --------------------------------------------
print("--- empat tingkatan pengujian ---")
TINGKAT = [
    ("Unit",        "satu fungsi / kelas",     "programmer",
     "perancangan rinci"),
    ("Integrasi",   "hubungan antar modul",    "programmer/penguji",
     "perancangan arsitektur"),
    ("Sistem",      "seluruh sistem utuh",     "penguji",
     "spesifikasi kebutuhan"),
    ("Penerimaan",  "sesuai kebutuhan bisnis", "pengguna/klien",
     "kebutuhan pengguna"),
]
print("  " + "tingkat".ljust(12) + "yang diuji".ljust(26)
      + "siapa")
for nama, apa, siapa, dari in TINGKAT:
    print("  " + nama.ljust(12) + apa.ljust(26) + siapa)
    print("  " + " " * 12 + "acuannya: " + dari)
print("")
print("  Perhatikan kolom acuan: tiap tingkat diuji terhadap")
print("  dokumen PASANGANNYA di sisi kiri V-Model, bukan")
print("  terhadap kode yang sedang dibaca.")

# --------------------------------------------
# 2. Kenapa integrasi big bang menyulitkan
# --------------------------------------------
print("")
print("--- big bang: satu cacat, berapa tersangka? ---")
print("  " + "modul".rjust(7) + "pasangan".rjust(11)
      + "tersangka".rjust(12) + "tersangka".rjust(12))
print("  " + "".rjust(7) + "antarmuka".rjust(11)
      + "big bang".rjust(12) + "bertahap".rjust(12))
for n in (3, 5, 10, 20):
    pasangan = n * (n - 1) // 2
    print("  " + str(n).rjust(7) + str(pasangan).rjust(11)
          + str(pasangan).rjust(12) + str(n - 1).rjust(12))
print("")
print("  Menyatukan 20 modul sekaligus lalu menemukan satu")
print("  cacat berarti 190 hubungan yang harus dicurigai.")
print("  Integrasi bertahap menambah SATU modul tiap kali,")
print("  sehingga tersangkanya selalu hanya modul terbaru.")

# --------------------------------------------
# 3. Stub dan driver
# --------------------------------------------
print("")
print("--- berapa stub & driver yang dibutuhkan? ---")
# Pohon modul: A memanggil B & C; B memanggil D & E; C memanggil F
ANAK = {"A": ["B", "C"], "B": ["D", "E"], "C": ["F"],
        "D": [], "E": [], "F": []}
INDUK = {}
for p, cs in ANAK.items():
    for c in cs:
        INDUK[c] = p

daun = [m for m in ANAK if not ANAK[m]]
akar = [m for m in ANAK if m not in INDUK]
tengah = [m for m in ANAK if m not in daun and m not in akar]

print("  Pohon: A -> B, C   |   B -> D, E   |   C -> F")
print("")
print("  TOP-DOWN (mulai dari atas)")
print("    butuh STUB   : tiruan modul bawah yang belum ada")
print("    jumlah stub  : " + str(len(ANAK) - len(akar))
      + " (semua modul selain akar)")
print("    kelebihan    : alur utama terlihat sejak awal")
print("    kekurangan   : modul bawah teruji paling akhir")
print("")
print("  BOTTOM-UP (mulai dari bawah)")
print("    butuh DRIVER : pemanggil buatan untuk modul bawah")
print("    jumlah driver: " + str(len(daun) + len(tengah))
      + " (semua modul selain akar)")
print("    kelebihan    : modul dasar teruji paling awal")
print("    kekurangan   : alur utama baru terlihat di akhir")
print("")
print("  SANDWICH: keduanya sekaligus, bertemu di tengah.")
print("  Paling cepat, paling banyak tiruan yang harus dibuat.")

# --------------------------------------------
# 4. Jenis uji yang sering tertukar
# --------------------------------------------
print("")
print("--- empat jenis uji yang sering tertukar ---")
JENIS = [
    ("Smoke",     "cepat & dangkal",
     "layak diuji lebih lanjut atau tidak?"),
    ("Sanity",    "cepat & sempit",
     "perbaikan tadi jalan, tanpa uji lengkap?"),
    ("Retest",    "kasus uji yang DULU gagal",
     "cacat itu benar-benar hilang?"),
    ("Regresi",   "kasus uji yang DULU lulus",
     "perbaikan tadi merusak yang lain?"),
]
for nama, sifat, tanya in JENIS:
    print("  " + nama.ljust(10) + sifat)
    print("  " + " " * 10 + "menjawab: " + tanya)
print("")
print("  Retest dan regresi paling sering tertukar. Retest")
print("  menjalankan uji yang GAGAL; regresi menjalankan uji")
print("  yang LULUS. Keduanya wajib, dan tidak saling")
print("  menggantikan.")

# --------------------------------------------
# 5. Biaya memperbaiki cacat naik tiap tingkat
# --------------------------------------------
print("")
print("--- biaya memperbaiki satu cacat ---")
BIAYA = [
    ("saat menulis kebutuhan",  1),
    ("saat merancang",          5),
    ("saat menulis kode",      10),
    ("saat pengujian sistem",  50),
    ("setelah dipakai",       100),
]
print("  " + "ditemukan".ljust(26) + "biaya relatif")
for nama, x in BIAYA:
    print("  " + nama.ljust(26) + ("%3d x" % x)
          + "  " + "#" * (x // 4 + 1))
print("")
print("  Angka ini perbandingan kasar yang sering dikutip,")
print("  bukan hasil pengukuran yang berlaku di semua tempat.")
print("  Yang nyata bukan angkanya, melainkan ARAHNYA: makin")
print("  lambat ditemukan, makin mahal -- karena makin banyak")
print("  pekerjaan yang sudah dibangun di atas cacat itu.")

# --------------------------------------------
# 6. Penerimaan: alpha, beta, UAT
# --------------------------------------------
print("")
print("--- pengujian penerimaan ---")
TERIMA = [
    ("Alpha", "di tempat pengembang", "pengguna internal / QA"),
    ("Beta",  "di tempat pengguna",   "pengguna nyata terbatas"),
    ("UAT",   "skenario bisnis nyata","klien yang membayar"),
]
for nama, tempat, siapa in TERIMA:
    print("  " + nama.ljust(7) + tempat.ljust(24) + siapa)
print("")
print("  Yang diuji di sini BUKAN 'apakah sistemnya benar',")
print("  melainkan 'apakah ini yang kami minta'. Sistem bisa")
print("  lulus semua uji sistem dan tetap gagal di sini --")
print("  dan kalau itu terjadi, yang salah spesifikasinya.")` },
  output: `--- empat tingkatan pengujian ---
  tingkat     yang diuji                siapa
  Unit        satu fungsi / kelas       programmer
              acuannya: perancangan rinci
  Integrasi   hubungan antar modul      programmer/penguji
              acuannya: perancangan arsitektur
  Sistem      seluruh sistem utuh       penguji
              acuannya: spesifikasi kebutuhan
  Penerimaan  sesuai kebutuhan bisnis   pengguna/klien
              acuannya: kebutuhan pengguna

  Perhatikan kolom acuan: tiap tingkat diuji terhadap
  dokumen PASANGANNYA di sisi kiri V-Model, bukan
  terhadap kode yang sedang dibaca.

--- big bang: satu cacat, berapa tersangka? ---
    modul   pasangan   tersangka   tersangka
           antarmuka    big bang    bertahap
        3          3           3           2
        5         10          10           4
       10         45          45           9
       20        190         190          19

  Menyatukan 20 modul sekaligus lalu menemukan satu
  cacat berarti 190 hubungan yang harus dicurigai.
  Integrasi bertahap menambah SATU modul tiap kali,
  sehingga tersangkanya selalu hanya modul terbaru.

--- berapa stub & driver yang dibutuhkan? ---
  Pohon: A -> B, C   |   B -> D, E   |   C -> F

  TOP-DOWN (mulai dari atas)
    butuh STUB   : tiruan modul bawah yang belum ada
    jumlah stub  : 5 (semua modul selain akar)
    kelebihan    : alur utama terlihat sejak awal
    kekurangan   : modul bawah teruji paling akhir

  BOTTOM-UP (mulai dari bawah)
    butuh DRIVER : pemanggil buatan untuk modul bawah
    jumlah driver: 5 (semua modul selain akar)
    kelebihan    : modul dasar teruji paling awal
    kekurangan   : alur utama baru terlihat di akhir

  SANDWICH: keduanya sekaligus, bertemu di tengah.
  Paling cepat, paling banyak tiruan yang harus dibuat.

--- empat jenis uji yang sering tertukar ---
  Smoke     cepat & dangkal
            menjawab: layak diuji lebih lanjut atau tidak?
  Sanity    cepat & sempit
            menjawab: perbaikan tadi jalan, tanpa uji lengkap?
  Retest    kasus uji yang DULU gagal
            menjawab: cacat itu benar-benar hilang?
  Regresi   kasus uji yang DULU lulus
            menjawab: perbaikan tadi merusak yang lain?

  Retest dan regresi paling sering tertukar. Retest
  menjalankan uji yang GAGAL; regresi menjalankan uji
  yang LULUS. Keduanya wajib, dan tidak saling
  menggantikan.

--- biaya memperbaiki satu cacat ---
  ditemukan                 biaya relatif
  saat menulis kebutuhan      1 x  #
  saat merancang              5 x  ##
  saat menulis kode          10 x  ###
  saat pengujian sistem      50 x  #############
  setelah dipakai           100 x  ##########################

  Angka ini perbandingan kasar yang sering dikutip,
  bukan hasil pengukuran yang berlaku di semua tempat.
  Yang nyata bukan angkanya, melainkan ARAHNYA: makin
  lambat ditemukan, makin mahal -- karena makin banyak
  pekerjaan yang sudah dibangun di atas cacat itu.

--- pengujian penerimaan ---
  Alpha  di tempat pengembang    pengguna internal / QA
  Beta   di tempat pengguna      pengguna nyata terbatas
  UAT    skenario bisnis nyata   klien yang membayar

  Yang diuji di sini BUKAN 'apakah sistemnya benar',
  melainkan 'apakah ini yang kami minta'. Sistem bisa
  lulus semua uji sistem dan tetap gagal di sini --
  dan kalau itu terjadi, yang salah spesifikasinya.`,

  proyek: [
    {
      nama: 'GTAVerse (proyek UKPL kelompok, Laravel 12)',
      isi: `Delapan cacat tercatat sepanjang proyek, dan **tidak ada satu tingkat pengujian pun yang menemukan semuanya**:

| Ditemukan lewat | Cacat |
|---|---|
| unit dan fitur (PHPUnit) | galat 500 tanpa kolom slug; meta description hilang |
| end-to-end (Selenium) | draf ikut terhitung di filter kategori |
| uji beban (JMeter) | kapasitas hanya 75 pengguna; deadlock saat pembersihan sesi |
| berorientasi objek | wildcard di pencarian; batas waktu terbit; label rilis |

Laporan pengujian berorientasi objeknya juga memakai tiga cara integrasi: thread-based untuk satu permintaan halaman yang melewati beberapa kelas, cluster untuk Game, Character, dan Article yang berkolaborasi, serta inter-class untuk Category dan Article.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyatukan semua modul sekaligus karena tidak mau repot membuat stub dan driver.',
      kenapa: 'Persiapannya memang lebih cepat, tetapi ketika satu cacat muncul, seluruh pasangan antarmuka menjadi tersangka. Untuk dua puluh modul itu berarti 190 kemungkinan tanpa petunjuk untuk mempersempitnya, dan waktu memperbaiki cacat sebagian besar habis untuk mencari, bukan mengetik.',
      benar: 'Satukan modul satu per satu dan jalankan ujinya tiap kali, sehingga tersangkanya selalu modul yang baru ditambahkan.'
    },
    {
      salah: 'Membuat stub yang selalu mengembalikan data rapi dan selalu berhasil.',
      kenapa: 'Modul di atasnya jadi lulus uji tanpa pernah menghadapi keadaan sulit seperti data kosong, nilai di luar jangkauan, atau kegagalan panggilan. Cacat penanganan galatnya baru muncul setelah modul asli dipasang, yaitu saat tersangkanya sudah banyak.',
      benar: 'Buat stub yang bisa mengembalikan kegagalan dan data kosong, lalu uji kedua jalur itu sejak tahap integrasi.'
    },
    {
      salah: 'Menukar arti stub dan driver.',
      kenapa: 'Stub menggantikan modul yang dipanggil sehingga ia menjawab, sedangkan driver menggantikan modul yang memanggil sehingga ia bertanya. Salah memilih berarti membuat tiruan untuk arah yang salah dan integrasinya tidak bisa dijalankan.',
      benar: 'Ingat arahnya: top-down butuh stub karena yang belum ada berada di bawah, bottom-up butuh driver karena yang belum ada berada di atas.'
    },
    {
      salah: 'Menjalankan retest saja setelah memperbaiki cacat, lalu menganggap pekerjaan selesai.',
      kenapa: 'Retest menjalankan kasus uji yang dulu gagal dan hanya membuktikan cacat itu hilang. Ia tidak menjawab apakah perbaikannya merusak bagian lain yang tadinya benar, dan justru itu risiko terbesar dari sebuah perbaikan.',
      benar: 'Jalankan retest untuk membuktikan cacatnya hilang, lalu regresi untuk membuktikan tidak ada yang rusak karenanya.'
    },
    {
      salah: 'Menyusun kasus uji penerimaan setelah sistemnya jadi.',
      kenapa: 'Uji penerimaan menanyakan apakah ini yang diminta klien, dan jawabannya ditentukan oleh kebutuhan yang disepakati di awal. Menyusunnya belakangan berarti menyusunnya dari sistem yang sudah ada, sehingga ia tidak lagi bisa membuktikan kesesuaian dengan permintaan.',
      benar: 'Susun kasus uji penerimaan bersamaan dengan dokumen kebutuhan, sebelum satu baris kode ditulis.'
    },
    {
      salah: 'Menganggap unit yang sulit diuji sendiri sebagai masalah pengujian.',
      kenapa: 'Kesulitan menguji unit secara terpisah hampir selalu berarti unit itu terlalu terikat pada hal lain, misalnya membuat koneksi sendiri atau membaca berkas langsung. Itu umpan balik tentang rancangannya, bukan tentang alat ujinya.',
      benar: 'Perbaiki rancangannya dengan memindahkan ketergantungan ke parameter, lalu ujinya menjadi mudah dengan sendirinya.'
    }
  ],

  analogi: `Bayangkan **merakit sepeda dari kotak**.

Cara pertama: pasang semua bagian sekaligus, lalu naiki. Terasa oleng.

Sekarang, **bagian mana yang salah?** Bisa stangnya, bisa rodanya, bisa sadelnya, bisa rangkanya — dan bisa juga **hubungan** antara dua di antaranya: baut yang kurang kencang di titik yang tidak kamu curigai. Kamu harus membongkar hampir semuanya untuk mencari.

Cara kedua: pasang rangka, uji berdiri. Pasang roda depan, dorong. Pasang roda belakang, dorong lagi. Pasang stang, belokkan. Pasang sadel, duduki.

Kalau setelah memasang stang sepedanya jadi oleng, penyebabnya **hampir pasti stang atau pemasangannya** — karena empat langkah sebelumnya sudah terbukti baik.

Cara kedua lebih lama disiapkan. Kamu harus menyangga sepeda yang belum punya roda, dan menahan rangka yang belum punya sadel — itulah stub dan driver.

Tetapi ketika ada yang salah, kamu **tahu di mana**. Dan pada perakitan yang benar-benar rumit, waktu yang habis bukan untuk mengencangkan baut, melainkan untuk **mencari baut mana**.`,

  latihan: [
    'Sebutkan empat tingkatan pengujian beserta yang diuji, siapa yang menguji, dan dokumen acuannya masing-masing.',
    'Jelaskan kenapa tiap tingkat diuji terhadap dokumen pasangannya di V-Model, bukan terhadap kodenya sendiri.',
    'Hitung jumlah pasangan antarmuka untuk 8, 15, dan 30 modul, lalu bandingkan jumlah tersangka pada big bang dan integrasi bertahap.',
    'Gambar pohon modul dengan tujuh simpul, lalu hitung berapa stub yang dibutuhkan top-down dan berapa driver yang dibutuhkan bottom-up.',
    'Jelaskan beda stub dan driver, lalu tentukan mana yang dibutuhkan untuk tiap strategi integrasi.',
    'Jelaskan kenapa stub yang selalu berhasil justru berbahaya, dan apa yang sebaiknya bisa dikembalikan stub yang baik.',
    'Jelaskan beda smoke, sanity, retest, dan regresi, lalu tentukan kapan masing-masing dijalankan.',
    'Jelaskan beda alpha, beta, dan UAT, lalu jelaskan apa artinya kalau sistem lulus uji sistem tetapi gagal di UAT.',
    'Jelaskan kenapa biaya memperbaiki cacat naik makin lambat ia ditemukan, dan sebutkan apa saja yang harus ikut diubah bila cacat spesifikasi ketahuan setelah sistem dipakai.',
    'Ambil satu unit di proyekmu yang sulit diuji sendiri, lalu ubah rancangannya sehingga ketergantungannya bisa digantikan.'
  ]
});


TOPICS.push({
  id: 'ukpl-kinerja-keamanan',
  judul: 'Pengujian Kinerja & Keamanan',
  kategori: 'ukpl',
  tag: ['load testing', 'stress testing', 'endurance', 'persentil', 'hukum Little', 'penetration testing', 'vulnerability scanning'],
  ringkas: 'Rata-rata 215 ms, target terpenuhi — dan dua dari tiga kunjungan tetap terasa lambat.',

  fungsi: `**Menguji hal yang tidak bisa dijawab oleh benar atau salah.**

Terpakai di:

- **Menentukan target kinerja** yang bisa diuji dan bisa gagal
- **Menjelaskan** kenapa laporan hijau tapi pengguna mengeluh
- **Menghitung kapasitas** sebelum sistem dipasang
- **Bab pengujian** — pengujian non-fungsional makin sering diminta

Yang paling mengubah cara kerja: **ukur persentil, bukan rata-rata.**

Rata-rata mencampur mayoritas yang cepat dengan minoritas yang menderita, dan menghasilkan angka yang **tidak dialami siapa pun**. Kalau 5 persen permintaan lambat dan satu halaman memuat 20 permintaan, hampir dua dari tiga kunjungan terasa lambat.

Dan untuk keamanan, satu kaidah yang tidak boleh dilewatkan: **uji keamanan hanya pada sistem yang kamu punya izin untuk menguji.** Tanpa izin tertulis, ia pelanggaran hukum betapa pun baik niatnya.`,

  feynman: {
    inti: `Bayangkan antrean di **teller bank**. Rata-rata waktu tunggu 5 menit terdengar baik. Tetapi rata-rata itu bisa berasal dari 90 orang yang dilayani 1 menit dan 10 orang yang menunggu 40 menit. Sepuluh orang itu pulang dengan marah, dan rata-ratanya tetap terlihat bagus.

Karena itu kinerja dibaca dengan **persentil**. P95 berarti 95 dari 100 orang dilayani dalam waktu itu atau lebih cepat. P99 menangkap orang-orang yang paling dirugikan.

**Uji beban** menambah antrean pelan-pelan untuk mencari titik bank mulai kewalahan, dan **uji stres** sengaja melewatinya untuk melihat cara bank itu gagal: melambat dengan tertib, atau menolak orang di pintu.

Pengujian keamanan lain lagi: bukan "apakah fitur jalan", tetapi "apakah fitur menolak yang seharusnya ditolak".`,
    istilah: [
      { awam: 'rata-rata waktu tunggu', teknis: 'mean response time' },
      { awam: '95 dari 100 orang dilayani dalam waktu ini', teknis: 'persentil P95' },
      { awam: 'orang yang menunggu paling lama', teknis: 'tail latency, P99' },
      { awam: 'antrean ditambah pelan-pelan', teknis: 'load testing, ramp-up' },
      { awam: 'sengaja melewati batas', teknis: 'stress testing' },
      { awam: 'teller yang semuanya sibuk', teknis: 'bottleneck, antrean proses' },
      { awam: 'janji waktu layanan', teknis: 'SLA / ambang lulus' }
    ],
    uji: [
      'Kenapa rata-rata waktu respons bisa memenuhi target sementara sebagian pengguna merasa sangat lambat?',
      'Apa bedanya uji beban dan uji stres?',
      'Kenapa menguji beban ke situs yang bukan milikmu, atau ke hosting gratis, bermasalah?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya angka kinerja yang jujur, tahu kapasitas sistemmu, dan sudah menguji masukan berbahaya di tempat yang tepat.`,
    alat: [
      'Python dengan modul time',
      'JMeter atau k6 untuk beban',
      'Sistem milikmu sendiri'
    ],
    langkah: [
      { judul: 'Kumpulkan waktu tanggap yang nyata',
        isi: `Catat waktu tiap permintaan, jangan cuma rata-ratanya.

Simpan semuanya. Persentil tidak bisa dihitung dari rata-rata, jadi data mentahnya harus disimpan.` },
      { judul: 'Hitung persentilnya',
        isi: `Urutkan datamu, lalu ambil nilai di posisi 50, 90, 95, dan 99 persen.

Bandingkan p95 dengan rata-ratanya. Selisihnya biasanya besar, dan di situlah penderitaan yang tersembunyi.` },
      { judul: 'Hitung di tingkat kunjungan',
        isi: `- peluang halaman terasa lambat = \`1 - (1 - p)^n\`

Isi p dengan peluang satu permintaan lambat, dan n dengan jumlah permintaan per halaman.

Angka ini yang harus kamu bandingkan dengan keluhan pengguna, bukan angka per permintaan.` },
      { judul: 'Tulis ulang target kinerjamu',
        isi: `Buruk: *"sistem harus cepat"*.

Benar: *"p95 di bawah 500 ms dan p99 di bawah 2 detik, pada beban 200 permintaan per detik"*.

Yang kedua bisa diuji dan bisa gagal — dan itu syarat sebuah target.` },
      { judul: 'Naikkan beban sampai patah',
        isi: `Jalankan beban bertahap: 50, 100, 200, 400 pengguna. Catat throughput, p95, dan galat.

Cari titik ketika **throughput berhenti naik** sementara latency terus memburuk. Itulah kapasitas sesungguhnya.

Menguji hanya di beban aman berarti kapasitasnya tidak pernah diketahui sampai lonjakan pertama di produksi.` },
      { judul: 'Periksa bagaimana ia gagal',
        isi: `Pada beban berlebih, periksa: apakah ia **menolak dengan sopan** dan pulih setelah beban turun, atau rusak dan kehilangan data?

Ini pertanyaan sesungguhnya dari stress testing — bukan apakah ia sanggup, melainkan bagaimana ia menyerah.` },
      { judul: 'Jalankan uji ketahanan',
        isi: `Jalankan beban normal berjam-jam sampai berhari-hari sambil memantau pemakaian memori dan jumlah koneksi.

Kebocoran menumpuk perlahan dan tidak terlihat pada uji beberapa menit.` },
      { judul: 'Hitung ukuran kolam koneksi',
        isi: `- \`L = lambda x W\`

Isi lambda dengan laju kedatangan dan W dengan waktu proses. Hasilnya berapa permintaan berjalan bersamaan.

Kolam yang lebih kecil dari itu akan selalu penuh — dan itu bisa dihitung sebelum sistemnya dipasang.` },
      { judul: 'Uji masukan berbahaya di sistemmu sendiri',
        isi: `Di setiap tempat data pengguna diterima, coba: teks sangat panjang, tanda kutip, tanda kurung sudut, titik-titik ganda, dan bita nol.

Uji fungsional bertanya *"apakah yang seharusnya bekerja, bekerja"*. Ini bertanya *"apakah yang seharusnya tidak bisa, benar-benar tidak bisa"*.

Lakukan **hanya pada sistem milikmu sendiri**.` }
    ],
    cek: [
      'Target kinerjamu ditulis sebagai persentil beserta bebannya',
      'Kamu tahu di beban berapa throughput sistemmu berhenti naik',
      'Setiap tempat data pengguna diterima sudah diuji dengan masukan berbahaya'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa rata-rata menyembunyikan penderitaan',

  konsep: `
Sistem bisa **benar** dan tetap **tidak layak dipakai**. Ia menghitung jawaban yang tepat, tetapi butuh delapan detik. Atau ia melayani seratus pengguna dengan baik dan roboh pada pengguna ke-seratus satu. Atau ia bekerja sempurna sampai seseorang mengetik tanda kutip di kolom nama.

Ketiganya adalah **kebutuhan non-fungsional**, dan tidak satu pun bisa diuji di tingkat unit — karena ketiganya sifat **keseluruhan**, bukan sifat bagian.

**Empat jenis pengujian kinerja**

- **Load testing** — beban yang **diharapkan**. Menjawab: sanggup melayani beban normal?
- **Stress testing** — beban **di atas batas**. Menjawab: di titik mana ia patah, dan **bagaimana**?
- **Endurance testing** — beban normal, **waktu lama**. Menjawab: ada kebocoran memori yang menumpuk?
- **Spike testing** — lonjakan **mendadak**. Menjawab: pulih setelah lonjakannya lewat?

Yang paling sering disalahpahami **stress testing**. Ia bukan untuk membuktikan sistem kuat. Ia untuk mengetahui **bagaimana** ia gagal: menolak dengan sopan dan pulih sendiri, atau rusak dan kehilangan data?

Sistem yang menolak permintaan berlebih dengan pesan jelas jauh lebih baik daripada sistem yang menerima semuanya lalu berhenti bekerja seluruhnya.

**Ukur persentil, bukan rata-rata**

Ini kaidah terpenting dalam pengujian kinerja.

Rata-rata **menyembunyikan** pengguna yang menderita. Kalau 95 persen permintaan selesai dalam 80 ms dan 5 persen butuh 3 detik, rata-ratanya tetap terlihat baik — sementara satu dari dua puluh pengguna menunggu tiga detik.

Dan angka itu **jauh lebih buruk** daripada kelihatannya, karena satu halaman biasanya memuat banyak permintaan. Kalau satu halaman memuat dua puluh permintaan dan tiap permintaan punya peluang 5 persen menjadi lambat, maka peluang **sebuah kunjungan** menemui setidaknya satu permintaan lambat jauh melebihi 5 persen.

Karena itu target kinerja ditulis sebagai persentil: *"p95 di bawah 500 ms"*, bukan *"rata-rata di bawah 500 ms"*.

**Throughput dan titik patah**

- **throughput** — berapa permintaan diselesaikan per detik
- **latency** — berapa lama satu permintaan diselesaikan

Keduanya berbeda dan sering dikira sama. Sistem bisa punya throughput tinggi dengan latency buruk — banyak yang selesai, tetapi tiap orang menunggu lama.

Saat beban dinaikkan terus, throughput **berhenti naik** di suatu titik, sementara latency terus memburuk dan galat mulai muncul. Titik itulah **kapasitas sesungguhnya**, dan ia hanya bisa ditemukan dengan menaikkan beban **sampai lewat**.

**Hukum Little**

\`L = lambda x W\`

- **L** — jumlah permintaan yang sedang diproses bersamaan
- **lambda** — laju kedatangan, permintaan per detik
- **W** — waktu rata-rata satu permintaan, dalam detik

Rumus sederhana ini menjawab pertanyaan yang sangat praktis: **berapa besar kolam koneksi yang dibutuhkan?**

Kalau 100 permintaan tiba tiap detik dan tiap permintaan butuh setengah detik, maka rata-rata ada 50 permintaan berjalan bersamaan. Kolam berisi 20 koneksi akan **selalu penuh**, dan itu bisa dihitung sebelum sistemnya dipasang.

**Pengujian keamanan bertanya hal yang berlawanan**

Uji fungsional bertanya: *"apakah yang seharusnya bekerja, bekerja?"*

Uji keamanan bertanya: *"apakah yang seharusnya TIDAK bisa, benar-benar tidak bisa?"*

Kedua pertanyaan itu berbeda arah, dan kumpulan uji fungsional yang sempurna **tidak menjawab pertanyaan kedua sama sekali**.

Masukan yang perlu dicoba di kolom teks biasa: teks yang jauh melebihi panjang, tanda kutip, tanda kurung sudut, titik-titik ganda untuk menelusuri direktori, dan bita nol.

**Dua cara menguji keamanan**

- **Vulnerability scanning** — otomatis, luas, dangkal. Murah dan bisa dijalankan tiap hari, tetapi banyak temuan palsu.
- **Penetration testing** — dikerjakan manusia, sempit, dalam. Menemukan **rantai serangan** yang tidak terlihat oleh pemindai, tetapi mahal dan hanya sesekali.

Keduanya saling melengkapi. Pemindai menemukan pintu yang tidak terkunci. Penguji penetrasi menemukan bahwa pintu terkunci itu bisa dibuka lewat jendela yang tidak dianggap pintu oleh siapa pun.

**Satu hal yang tidak boleh dilewatkan**

Pengujian keamanan hanya boleh dilakukan pada sistem yang **kamu punya izin untuk menguji**. Mencoba teknik ini pada sistem milik orang lain tanpa izin tertulis adalah pelanggaran hukum, betapa pun baik niatnya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# RATA-RATA MENYEMBUNYIKAN PENDERITAAN\n#\n# 10.000 permintaan:\n#   95% selesai 40-120 ms\n#    5% tersendat 1500-4000 ms\n#\n#   rata-rata :  215.1 ms   <- target 300 ms TERPENUHI\n#   median    :   81.6 ms\n#   p90       :  115.9 ms\n#   p95       : 1518.1 ms   <- di sini kelihatan\n#   p99       : 3553.6 ms\n#\n# Satu halaman memuat 20 permintaan.\n# Peluang minimal satu di antaranya lambat:\n#   1 - (1 - 0.05)^20 = 64.5%\n#\n# "Cuma 5% permintaan" -> 2 dari 3 KUNJUNGAN lambat.',
      penjelasan: `
Angka **rata-rata 215 ms** itu jujur secara aritmetika dan menyesatkan secara praktis. Melihat kenapa akan mengubah cara kamu menulis target kinerja selamanya.

Rata-rata mencampur dua kelompok yang sangat berbeda. Ada 9.500 permintaan yang selesai sekitar 80 ms, dan ada 500 yang butuh 1,5 sampai 4 detik. Dicampur, hasilnya 215 ms — angka yang **tidak dialami oleh siapa pun**.

Tidak ada satu pun pengguna yang menunggu 215 ms. Mereka menunggu 80 ms atau 3 detik. Rata-rata di sini menggambarkan sebuah pengalaman yang **tidak pernah terjadi**.

Perhatikan bahwa **median tidak menolong** juga. Mediannya 81,6 ms, dan itu terlihat bagus sekali. Median memberi tahu pengalaman pengguna yang **di tengah**, dan ia sengaja mengabaikan yang di ujung — padahal justru yang di ujung yang mengeluh.

Persentil menjawab pertanyaan yang benar. **p95 = 1518 ms** berarti: 95 persen pengguna mengalami lebih cepat dari ini, 5 persen lebih lambat. Sekarang penderitaannya kelihatan.

Sekarang bagian yang membuatnya jauh lebih buruk.

Satu halaman web tidak membuat satu permintaan. Ia membuat banyak — memuat data, gambar, daftar, hitungan. Katakan dua puluh.

Halaman itu terasa lambat kalau **setidaknya satu** dari dua puluh permintaan itu lambat. Peluangnya:

\`1 - (1 - 0,05)^20 = 64,5 persen\`

Jadi meski hanya 5 persen **permintaan** yang lambat, hampir **dua dari tiga kunjungan** menemui setidaknya satu permintaan lambat.

Inilah yang membuat laporan kinerja sering bertentangan dengan keluhan pengguna. Grafiknya hijau, rata-ratanya bagus, dan penggunanya tetap bilang lambat. **Keduanya benar** — mereka mengukur hal yang berbeda.

Dari sini muncul kaidah yang bisa langsung dipakai: **tulis target sebagai persentil, dan sebutkan angkanya.**

Buruk: *"sistem harus cepat"*.
Lebih baik: *"rata-rata di bawah 300 ms"*.
Yang benar: *"p95 di bawah 500 ms dan p99 di bawah 2 detik, pada beban 200 permintaan per detik"*.

Yang terakhir bisa diuji, bisa gagal, dan mencakup pengguna yang paling menderita.

Ada satu hal lagi. Kalau kamu mengejar p99, perhatikan bahwa **memperbaikinya berbeda** dari memperbaiki rata-rata.

Rata-rata membaik dengan mempercepat jalur yang **umum** — memasang cache, mengoptimalkan query yang sering dipanggil. p99 membaik dengan memperbaiki hal yang **sesekali** terjadi: pengumpulan sampah memori, koneksi yang harus dibuat ulang, kolam yang habis, atau satu query yang lambat hanya untuk pengguna dengan data terbanyak.

Keduanya menuntut pekerjaan yang berbeda, dan mengejar yang satu tidak otomatis memperbaiki yang lain.
`
    }
  ],

  kode: { python: String.raw`# ============================================
# Pengujian kinerja & pengujian keamanan
# ============================================
import random

# --------------------------------------------
# 1. Rata-rata menyembunyikan penderitaan
# --------------------------------------------
random.seed(11)
waktu = []
for _ in range(10_000):
    if random.random() < 0.95:
        waktu.append(random.uniform(40, 120))     # normal
    else:
        waktu.append(random.uniform(1500, 4000))  # tersendat
waktu.sort()

def persentil(data, p):
    i = int(len(data) * p / 100)
    return data[min(i, len(data) - 1)]

rata = sum(waktu) / len(waktu)
print("--- 10.000 permintaan, waktu tanggap (ms) ---")
print("  rata-rata : " + ("%7.1f ms" % rata))
print("  median    : " + ("%7.1f ms" % persentil(waktu, 50)))
print("  p90       : " + ("%7.1f ms" % persentil(waktu, 90)))
print("  p95       : " + ("%7.1f ms" % persentil(waktu, 95)))
print("  p99       : " + ("%7.1f ms" % persentil(waktu, 99)))
print("  terburuk  : " + ("%7.1f ms" % waktu[-1]))
print("")
lambat = sum(1 for w in waktu if w > 1000)
print("  Target 'rata-rata di bawah 300 ms' TERPENUHI.")
print("  Tapi " + str(lambat) + " permintaan (" 
      + ("%.1f%%" % (lambat / len(waktu) * 100))
      + ") makan lebih dari 1 detik.")
print("")
print("  Kalau satu halaman memuat 20 permintaan, peluang")
p_lambat = lambat / len(waktu)
print("  minimal satu di antaranya lambat = "
      + ("%.1f%%" % ((1 - (1 - p_lambat) ** 20) * 100)) + ".")
print("  Jadi 'cuma 5% permintaan' berarti sebagian besar")
print("  KUNJUNGAN terasa lambat. Ukur persentil, bukan")
print("  rata-rata.")

# --------------------------------------------
# 2. Empat jenis pengujian kinerja
# --------------------------------------------
print("")
print("--- empat jenis pengujian kinerja ---")
JENIS = [
    ("Load",      "beban yang DIHARAPKAN",
     "sanggup melayani beban normal?"),
    ("Stress",    "beban di ATAS batas",
     "di titik mana ia patah, dan bagaimana?"),
    ("Endurance", "beban normal, WAKTU LAMA",
     "ada kebocoran memori yang menumpuk?"),
    ("Spike",     "lonjakan MENDADAK",
     "pulih setelah lonjakannya lewat?"),
]
for nama, beban, tanya in JENIS:
    print("  " + nama.ljust(11) + beban)
    print("  " + " " * 11 + "menjawab: " + tanya)
print("")
print("  Stress test bukan untuk membuktikan sistem kuat.")
print("  Ia untuk mengetahui BAGAIMANA ia gagal: menolak")
print("  dengan sopan, atau rusak dan kehilangan data?")

# --------------------------------------------
# 3. Mencari titik patah
# --------------------------------------------
print("")
print("--- menaikkan beban sampai patah ---")
print("  " + "pengguna".rjust(9) + "throughput".rjust(13)
      + "p95 (ms)".rjust(11) + "galat".rjust(8))
KAPASITAS = 200.0          # permintaan/detik yang sanggup dilayani
for n in (50, 100, 200, 400, 800, 1600):
    tiba = n * 1.0                       # 1 permintaan/detik/pengguna
    lewat = min(tiba, KAPASITAS)
    if tiba <= KAPASITAS * 0.8:
        p95 = 80 + (tiba / KAPASITAS) * 150
        galat = 0.0
    else:
        p95 = 80 + (tiba / KAPASITAS) ** 3 * 900
        galat = max(0.0, (tiba - KAPASITAS) / tiba * 100)
    print("  " + str(n).rjust(9) + ("%.0f/s" % lewat).rjust(13)
          + ("%.0f" % min(p95, 30000)).rjust(11)
          + ("%.0f%%" % galat).rjust(8))
print("")
print("  Throughput BERHENTI naik di 200/detik, tapi waktu")
print("  tanggap terus memburuk dan galat mulai muncul.")
print("  Itulah titik patahnya -- dan ia ditemukan dengan")
print("  MENAIKKAN beban sampai lewat, bukan dengan menguji")
print("  di beban yang aman.")

# --------------------------------------------
# 4. Hukum Little
# --------------------------------------------
print("")
print("--- hukum Little: L = lambda x W ---")
print("  L      = jumlah permintaan yang sedang diproses")
print("  lambda = laju kedatangan (permintaan/detik)")
print("  W      = waktu rata-rata satu permintaan (detik)")
print("")
print("  " + "lambda".rjust(8) + "W".rjust(8) + "L".rjust(8))
for lam, w in ((100, 0.1), (100, 0.5), (100, 2.0), (500, 0.5)):
    print("  " + str(lam).rjust(8) + ("%.1f" % w).rjust(8)
          + ("%.0f" % (lam * w)).rjust(8))
print("")
print("  Kalau kolam koneksimu cuma 50, baris ketiga sudah")
print("  penuh dan permintaan berikutnya menunggu. Rumus ini")
print("  memberi tahu ukuran kolam yang dibutuhkan SEBELUM")
print("  sistemnya dipasang.")

# --------------------------------------------
# 5. Pengujian keamanan: lulus fungsional, tetap bocor
# --------------------------------------------
print("")
print("--- masukan yang lolos uji fungsional ---")
UJI = [
    ("Budi",                       "fungsional", "wajar"),
    ("",                           "fungsional", "kosong, ditolak"),
    ("x" * 300,                    "keamanan",   "melebihi panjang"),
    ("' OR '1'='1",                "keamanan",   "SQL injection"),
    ("<script>alert(1)</script>",  "keamanan",   "XSS"),
    ("../../etc/passwd",           "keamanan",   "path traversal"),
    ("%00",                        "keamanan",   "null byte"),
]
print("  " + "masukan".ljust(30) + "jenis uji".ljust(13) + "maksud")
for isi, jenis, maksud in UJI:
    tampil = isi if len(isi) <= 26 else isi[:23] + "..."
    tampil = tampil if tampil else "(kosong)"
    print("  " + tampil.ljust(30) + jenis.ljust(13) + maksud)
print("")
print("  Uji fungsional bertanya 'apakah yang seharusnya")
print("  bekerja, bekerja'. Uji keamanan bertanya 'apakah")
print("  yang seharusnya TIDAK bisa, benar-benar tidak bisa'.")
print("  Kumpulan uji fungsional yang sempurna tidak")
print("  menjawab pertanyaan kedua sama sekali.")

# --------------------------------------------
# 6. Pemindaian vs uji penetrasi
# --------------------------------------------
print("")
print("--- dua cara menguji keamanan ---")
CARA = [
    ("Vulnerability scanning", "otomatis, luas, dangkal",
     "murah, bisa tiap hari", "banyak temuan palsu"),
    ("Penetration testing",    "manusia, sempit, dalam",
     "menemukan rantai serangan", "mahal, sesekali"),
]
for nama, sifat, plus, minus in CARA:
    print("  " + nama)
    print("      sifat : " + sifat)
    print("      plus  : " + plus)
    print("      minus : " + minus)
print("")
print("  Pemindai menemukan pintu yang tidak terkunci.")
print("  Penguji penetrasi menemukan bahwa pintu terkunci")
print("  itu bisa dibuka lewat jendela kamar mandi yang")
print("  tidak dianggap pintu oleh siapa pun.")` },
  output: `--- 10.000 permintaan, waktu tanggap (ms) ---
  rata-rata :   215.1 ms
  median    :    81.6 ms
  p90       :   115.9 ms
  p95       :  1518.1 ms
  p99       :  3553.6 ms
  terburuk  :  3996.3 ms

  Target 'rata-rata di bawah 300 ms' TERPENUHI.
  Tapi 505 permintaan (5.1%) makan lebih dari 1 detik.

  Kalau satu halaman memuat 20 permintaan, peluang
  minimal satu di antaranya lambat = 64.5%.
  Jadi 'cuma 5% permintaan' berarti sebagian besar
  KUNJUNGAN terasa lambat. Ukur persentil, bukan
  rata-rata.

--- empat jenis pengujian kinerja ---
  Load       beban yang DIHARAPKAN
             menjawab: sanggup melayani beban normal?
  Stress     beban di ATAS batas
             menjawab: di titik mana ia patah, dan bagaimana?
  Endurance  beban normal, WAKTU LAMA
             menjawab: ada kebocoran memori yang menumpuk?
  Spike      lonjakan MENDADAK
             menjawab: pulih setelah lonjakannya lewat?

  Stress test bukan untuk membuktikan sistem kuat.
  Ia untuk mengetahui BAGAIMANA ia gagal: menolak
  dengan sopan, atau rusak dan kehilangan data?

--- menaikkan beban sampai patah ---
   pengguna   throughput   p95 (ms)   galat
         50         50/s        118      0%
        100        100/s        155      0%
        200        200/s        980      0%
        400        200/s       7280     50%
        800        200/s      30000     75%
       1600        200/s      30000     88%

  Throughput BERHENTI naik di 200/detik, tapi waktu
  tanggap terus memburuk dan galat mulai muncul.
  Itulah titik patahnya -- dan ia ditemukan dengan
  MENAIKKAN beban sampai lewat, bukan dengan menguji
  di beban yang aman.

--- hukum Little: L = lambda x W ---
  L      = jumlah permintaan yang sedang diproses
  lambda = laju kedatangan (permintaan/detik)
  W      = waktu rata-rata satu permintaan (detik)

    lambda       W       L
       100     0.1      10
       100     0.5      50
       100     2.0     200
       500     0.5     250

  Kalau kolam koneksimu cuma 50, baris ketiga sudah
  penuh dan permintaan berikutnya menunggu. Rumus ini
  memberi tahu ukuran kolam yang dibutuhkan SEBELUM
  sistemnya dipasang.

--- masukan yang lolos uji fungsional ---
  masukan                       jenis uji    maksud
  Budi                          fungsional   wajar
  (kosong)                      fungsional   kosong, ditolak
  xxxxxxxxxxxxxxxxxxxxxxx...    keamanan     melebihi panjang
  ' OR '1'='1                   keamanan     SQL injection
  <script>alert(1)</script>     keamanan     XSS
  ../../etc/passwd              keamanan     path traversal
  %00                           keamanan     null byte

  Uji fungsional bertanya 'apakah yang seharusnya
  bekerja, bekerja'. Uji keamanan bertanya 'apakah
  yang seharusnya TIDAK bisa, benar-benar tidak bisa'.
  Kumpulan uji fungsional yang sempurna tidak
  menjawab pertanyaan kedua sama sekali.

--- dua cara menguji keamanan ---
  Vulnerability scanning
      sifat : otomatis, luas, dangkal
      plus  : murah, bisa tiap hari
      minus : banyak temuan palsu
  Penetration testing
      sifat : manusia, sempit, dalam
      plus  : menemukan rantai serangan
      minus : mahal, sesekali

  Pemindai menemukan pintu yang tidak terkunci.
  Penguji penetrasi menemukan bahwa pintu terkunci
  itu bisa dibuka lewat jendela kamar mandi yang
  tidak dianggap pintu oleh siapa pun.`,

  proyek: [
    {
      nama: 'GTAVerse: uji beban JMeter',
      isi: `Tiga skenario dijalankan ke salinan lokal yang disetel seperti produksi: 50, 200, dan 350 pengguna virtual, dengan ambang rata-rata 2 detik dan P95 3 detik. Pada 350 pengguna, rata-ratanya 834 ms dan P95 1.108 ms, jadi **lulus ambang**. Tetapi median hanya 57 ms sedangkan P99 17.279 ms, dan 1.762 permintaan (4,2%) menunggu lebih dari 5 detik. Distribusinya terbelah dua: kebanyakan tetap cepat, sebagian kecil menunggu sangat lama.

Akar masalahnya ditelusuri sampai ke satu angka: proses \`php-cgi\` mencapai 50, tepat batas \`FcgidMaxProcesses\`, dan permintaan berikutnya mengantre. Sebulan sebelumnya batasnya lain lagi: \`ThreadsPerChild\` Apache bernilai 64 dan habis dipakai koneksi keep-alive, sehingga permintaan mulai ditolak di atas 75 pengguna. Setelah dinaikkan ke 256, kapasitasnya naik ke 325 pengguna.`
    },
    {
      nama: 'GTAVerse: batas yang ditulis jujur',
      isi: `Uji beban tidak diarahkan ke situs produksi, karena hosting gratisnya memasang proteksi anti-bot dan beban ratusan pengguna bisa dianggap serangan. Uji penetrasi juga dinyatakan di luar cakupan. Yang diperiksa dari sisi keamanan hanya kontrol akses admin, token CSRF (kiriman tanpa token ditolak dengan 419), dan pembatasan lima kiriman saran per menit. Laporannya juga mencatat bahwa JMeter berjalan di laptop yang sama dengan server, sehingga angka CPU-nya sedikit lebih tinggi daripada server yang berdiri sendiri.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menulis target kinerja sebagai rata-rata waktu tanggap.',
      kenapa: 'Rata-rata mencampur mayoritas yang cepat dengan minoritas yang sangat lambat, sehingga menghasilkan angka yang tidak dialami siapa pun. Target rata-rata bisa terpenuhi sementara satu dari dua puluh pengguna menunggu beberapa detik.',
      benar: 'Tulis target sebagai persentil beserta bebannya, misalnya p95 di bawah 500 ms pada 200 permintaan per detik.'
    },
    {
      salah: 'Menganggap 5 persen permintaan yang lambat berarti 5 persen pengguna terganggu.',
      kenapa: 'Satu halaman biasanya membuat banyak permintaan, dan halaman terasa lambat bila setidaknya satu di antaranya lambat. Untuk dua puluh permintaan per halaman, peluangnya menjadi sekitar 64 persen, bukan 5 persen.',
      benar: 'Hitung peluang di tingkat kunjungan, bukan di tingkat permintaan, lalu bandingkan dengan keluhan pengguna yang nyata.'
    },
    {
      salah: 'Menjalankan stress testing untuk membuktikan sistem sanggup menahan beban besar.',
      kenapa: 'Tujuan stress testing adalah mengetahui di titik mana sistem patah dan bagaimana ia patah, bukan membuktikan ia tidak patah. Sistem yang menolak beban berlebih dengan pesan jelas dan pulih sendiri jauh lebih baik daripada sistem yang menerima semuanya lalu berhenti bekerja.',
      benar: 'Naikkan beban sampai melewati titik patahnya, lalu periksa apakah kegagalannya sopan dan apakah sistemnya pulih setelah beban turun.'
    },
    {
      salah: 'Menguji kinerja hanya pada beban yang dianggap normal.',
      kenapa: 'Throughput berhenti naik di suatu titik sementara latency terus memburuk, dan titik itulah kapasitas sesungguhnya. Menguji hanya di bawahnya membuat kapasitas nyata tidak pernah diketahui sampai lonjakan pertama terjadi di produksi.',
      benar: 'Naikkan beban bertahap sampai throughput berhenti naik, lalu catat angka itu sebagai kapasitas.'
    },
    {
      salah: 'Melewatkan endurance testing karena load testing sudah lulus.',
      kenapa: 'Kebocoran memori dan sumber daya yang tidak dilepas menumpuk perlahan dan tidak terlihat pada uji yang berlangsung beberapa menit. Sistem yang lulus load testing bisa roboh setelah berjalan tiga hari tanpa pernah menghadapi beban yang lebih besar.',
      benar: 'Jalankan uji beban normal selama berjam-jam sampai berhari-hari sambil memantau pemakaian memori dan jumlah koneksi.'
    },
    {
      salah: 'Menganggap kumpulan uji fungsional yang lengkap sudah mencakup keamanan.',
      kenapa: 'Uji fungsional memastikan yang seharusnya bekerja memang bekerja, sedangkan uji keamanan memastikan yang seharusnya tidak bisa memang tidak bisa. Kedua pertanyaan itu berlawanan arah, dan yang pertama tidak menjawab yang kedua sama sekali.',
      benar: 'Tambahkan kasus uji khusus dengan masukan berbahaya di setiap tempat data pengguna diterima.'
    },
    {
      salah: 'Menganggap hasil vulnerability scanning yang bersih sebagai bukti sistem aman.',
      kenapa: 'Pemindai bekerja otomatis, luas, dan dangkal, sehingga ia menemukan kelemahan yang sudah dikenal polanya tetapi tidak menemukan rantai serangan yang menggabungkan beberapa hal yang masing-masing terlihat wajar.',
      benar: 'Pakai pemindaian sebagai pemeriksaan rutin, lalu lengkapi dengan uji penetrasi oleh manusia secara berkala.'
    }
  ],

  analogi: `Bayangkan **kantin kampus melaporkan waktu tunggu rata-rata: 3 menit**.

Terdengar bagus. Tapi coba dilihat lebih dekat.

Sembilan puluh lima dari seratus orang dilayani dalam **satu menit** — mereka membeli minuman dingin dari kulkas. Lima orang menunggu **empat puluh menit**, karena memesan makanan yang harus dimasak dan kompornya cuma satu.

Rata-ratanya benar: 3 menit. Dan **tidak ada seorang pun** yang menunggu 3 menit. Angka itu menggambarkan pengalaman yang tidak pernah terjadi.

Sekarang bagian yang lebih buruk. Kamu tidak datang sendiri — kamu datang bertujuh, dan kalian pulang bersama. Kelompokmu baru bisa pergi kalau **semua** sudah dilayani.

Peluang setidaknya satu dari tujuh orang memesan makanan yang dimasak jauh lebih besar daripada lima persen. Jadi meski *"cuma 5 persen pesanan"* yang lama, **sebagian besar kelompok** pulang terlambat.

Itulah kenapa laporan kantin selalu hijau dan mahasiswa selalu mengeluh. Kantin mengukur **pesanan**; mahasiswa mengalami **kunjungan**.

Dan pengujian stress? Itu bukan bertanya *"berapa banyak yang bisa dilayani kantin"*. Itu bertanya: kalau tiba-tiba datang tiga ratus orang sekaligus, apakah kantin **menutup antrean dengan sopan** dan tetap melayani yang sudah masuk — atau kompornya mati, uangnya tercampur, dan semua orang pulang tanpa makan?`,

  latihan: [
    'Jelaskan beda load, stress, endurance, dan spike testing, beserta pertanyaan yang dijawab masing-masing.',
    'Ambil seratus angka waktu tanggap, lalu hitung rata-rata, median, p90, p95, dan p99, dan jelaskan apa yang berbeda di antara kelimanya.',
    'Jelaskan kenapa rata-rata bisa menggambarkan pengalaman yang tidak dialami siapa pun.',
    'Hitung peluang sebuah halaman terasa lambat bila ia memuat 15 permintaan dan tiap permintaan punya peluang 3 persen menjadi lambat.',
    'Tulis ulang target "sistem harus cepat" menjadi target yang bisa diuji dan bisa gagal.',
    'Jelaskan beda throughput dan latency, lalu jelaskan bagaimana keduanya berubah ketika beban dinaikkan melewati kapasitas.',
    'Hitung dengan hukum Little berapa koneksi bersamaan yang dibutuhkan untuk 250 permintaan per detik dengan waktu proses 0,4 detik.',
    'Jelaskan kenapa uji fungsional dan uji keamanan menanyakan hal yang berlawanan arah, lalu berikan satu contoh masukan yang lolos uji fungsional tetapi berbahaya.',
    'Bandingkan vulnerability scanning dan penetration testing, lalu jelaskan kenapa keduanya dibutuhkan.',
    'Jelaskan kenapa memperbaiki p99 menuntut pekerjaan yang berbeda dari memperbaiki rata-rata, beserta contohnya masing-masing.'
  ]
});

TOPICS.push({
  id: 'ukpl-iso25010',
  judul: 'Model Kualitas ISO/IEC 25010:2023 & Matriks Metrik',
  kategori: 'ukpl',
  tag: ['ISO 25010', 'ISO 25010:2023', 'SQuaRE', 'model kualitas', 'kebutuhan non-fungsional', 'metrik', 'matriks spesifikasi kualitas'],
  ringkas: 'Sembilan karakteristik kualitas produk perangkat lunak edisi 2023, apa yang berubah dari edisi 2011, dan cara mengubah setiap karakteristik menjadi metrik dengan rumus dan ambang lulus.',

  fungsi: `**Menyatakan "kualitas" perangkat lunak dengan istilah baku dan angka yang bisa diuji.**

Terpakai di:

- **Matriks spesifikasi kualitas proyek UKPL** — setiap kebutuhan kualitas dipetakan ke karakteristik dan metrik
- **SRS di Sistem Informasi** — kebutuhan non-fungsional ditulis dengan kategori ISO, bukan sekadar "cepat" atau "aman"
- **Laporan pengujian** — hasil uji kinerja, keamanan, dan kegunaan dikelompokkan per karakteristik
- **Audit dan pengadaan** — kriteria penerimaan sistem sering dirujuk ke ISO/IEC 25010

Banyak bahan ajar masih memakai edisi 2011 (8 karakteristik) atau ISO 9126 yang lebih tua lagi. Edisi **2023** membatalkan edisi 2011.`,

  feynman: {
    inti: `"Aplikasinya bagus" itu seperti bilang "mobilnya enak". Enak dalam hal apa? Irit? Kencang? Nyaman? Aman? Mudah dirawat?

ISO/IEC 25010 adalah **daftar periksa baku** untuk pertanyaan itu. Edisi 2023 membagi kualitas produk perangkat lunak menjadi sembilan karakteristik, misalnya kesesuaian fungsi, efisiensi kinerja, keamanan, kemudahan dipelihara, dan keselamatan, masing-masing dengan subkarakteristik.

Daftar itu baru berguna bila setiap karakteristik diubah menjadi **angka dengan ambang**: bukan "cepat", melainkan "dengan 50 pengguna serentak, rata-rata di bawah 2 detik dan P95 di bawah 3 detik". Kalimat seperti itu bisa diuji, dan yang terpenting, **bisa gagal**.`,
    istilah: [
      { awam: 'enak dalam hal apa', teknis: 'karakteristik kualitas' },
      { awam: 'rincian tiap hal', teknis: 'subkarakteristik' },
      { awam: 'daftar periksa baku', teknis: 'ISO/IEC 25010:2023 (sembilan karakteristik)' },
      { awam: 'mudah dipakai', teknis: 'interaction capability (dulu usability)' },
      { awam: 'mudah dipindah dan dikembangkan', teknis: 'flexibility (dulu portability)' },
      { awam: 'angka yang bisa gagal', teknis: 'metrik dengan ambang lulus' },
      { awam: 'tabel semua angka itu', teknis: 'matriks spesifikasi kualitas' }
    ],
    uji: [
      'Kenapa "sistem harus cepat" bukan kebutuhan kualitas yang bisa diuji?',
      'Apa yang berubah pada nama karakteristik antara edisi 2011 dan 2023?',
      'Kenapa metrik yang tidak mungkin gagal tidak ada gunanya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyebut sembilan karakteristik ISO/IEC 25010:2023, memetakan kebutuhan ke subkarakteristik, dan menyusun matriks metrik yang bisa diuji.',
    alat: ['Daftar kebutuhan dari SRS', 'Templat matriks spesifikasi kualitas', 'Alat ukur sesuai metrik (JMeter, coverage, monitor uptime)', 'Python 3'],
    langkah: [
      { judul: 'Pakai edisi yang berlaku',
        isi: `Edisi yang berlaku adalah **ISO/IEC 25010:2023**, bagian dari seri SQuaRE (ISO/IEC 25000). Model **quality in use** tidak lagi ada di 25010; ia dipindah ke **ISO/IEC 25019**.` },
      { judul: 'Petakan setiap kebutuhan ke subkarakteristik',
        isi: `Pilih **subkarakteristik**, bukan hanya karakteristiknya. "Login diblokir setelah 5 kali gagal" lebih tepat dipetakan ke Security / **resistance** daripada sekadar "Security".` },
      { judul: 'Tulis metrik dengan rumus',
        isi: `Setiap metrik punya rumus yang jelas, misalnya "fungsi yang jadi ÷ fungsi di SRS × 100%", atau "persentil ke-95 waktu respons".` },
      { judul: 'Tetapkan ambang dan kondisi uji',
        isi: `Ambang lulus ditulis **sebelum** pengujian, bersama kondisinya: jumlah pengguna serentak, data uji, perangkat, dan lamanya pengamatan.` },
      { judul: 'Ukur, lalu bandingkan',
        isi: `Catat alat ukur dan hasil mentahnya. Bandingkan dengan ambang, lalu tulis lulus atau gagal tanpa membulatkan ke arah yang menguntungkan.` }
    ],
    cek: [
      'Matriks memakai sembilan karakteristik edisi 2023, bukan delapan karakteristik edisi 2011',
      'Setiap kebutuhan dipetakan ke subkarakteristik',
      'Setiap metrik punya rumus, ambang, dan kondisi uji',
      'Tidak ada kebutuhan yang hanya berbunyi "cepat", "mudah", atau "aman"'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — rata-rata yang lolos, persentil yang gagal',

  konsep: `
**Sembilan karakteristik edisi 2023**

| Karakteristik | Subkarakteristik |
|---|---|
| Functional suitability | completeness, correctness, appropriateness |
| Performance efficiency | time behaviour, resource utilization, capacity |
| Compatibility | co-existence, interoperability |
| Interaction capability | appropriateness recognizability, learnability, operability, user error protection, user engagement, inclusivity, user assistance, self-descriptiveness |
| Reliability | faultlessness, availability, fault tolerance, recoverability |
| Security | confidentiality, integrity, non-repudiation, accountability, authenticity, resistance |
| Maintainability | modularity, reusability, analysability, modifiability, testability |
| Flexibility | adaptability, scalability, installability, replaceability |
| Safety | operational constraint, risk identification, fail safe, hazard warning, safe integration |

**Dari 2011 ke 2023**

- **Usability** kini **Interaction capability**, dan **Portability** kini **Flexibility**
- **Safety** adalah karakteristik baru
- Subkarakteristik baru antara lain **resistance** (Security), **scalability** (Flexibility), serta **inclusivity**, **user assistance**, dan **self-descriptiveness** (Interaction capability)
- Beberapa subkarakteristik berganti nama, misalnya maturity menjadi **faultlessness**
- Model quality in use dipindah ke ISO/IEC 25019

**Anatomi satu metrik**

| Bagian | Contoh |
|---|---|
| Subkarakteristik | time behaviour |
| Rumus | persentil ke-95 waktu respons halaman daftar artikel |
| Kondisi uji | 50 pengguna serentak, 20 sampel, server uji |
| Ambang | ≤ 2,0 detik |
| Alat | JMeter |

**Kebutuhan kabur dan terukur**

"Sistem harus cepat" tidak bisa diuji, karena tidak ada yang tahu kapan sistem dianggap cukup cepat. "Halaman daftar artikel tampil dalam 2 detik untuk 95% permintaan saat 50 pengguna serentak" bisa diuji, dan hasilnya tidak bisa diperdebatkan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# PE-01: dua cara membaca 20 sampel waktu respons
#
#   rata-rata  = 1.32 s   -> tampak lulus (<= 2.0 s)
#   p95        = 2.6 s    -> GAGAL
#
# p95 (nearest-rank): urutkan, ambil data ke-ceil(0.95 x n)
#   n = 20  ->  data ke-19 dari yang terkecil
`,
      penjelasan: `
Bagian 3 keluaran memuat matriks metrik untuk proyek CMS rekaan. Tiga dari enam metrik gagal, dan yang paling menarik adalah **PE-01**.

Rata-rata waktu respons 1,32 detik, jauh di bawah ambang 2 detik. Kalau metriknya ditulis sebagai rata-rata, hasilnya lulus. Tetapi ada dua permintaan yang butuh 2,6 dan 3,1 detik, dan pengguna yang mengalaminya tidak peduli rata-ratanya bagus. Persentil ke-95 menangkap ekor lambat itu: **2,6 detik, gagal**.

Inilah sebabnya rumus metrik ditulis lebih dulu. Memilih rata-rata atau persentil **setelah** melihat data membuka peluang memilih yang menguntungkan.

**FS-01** gagal karena 2 dari 40 fungsi di SRS belum jadi. Ambangnya 100%, karena fungsi yang dijanjikan di SRS memang harus ada semua.

Bagian 4 memperlihatkan pemeriksaan sederhana atas teks kebutuhan. Kalimat yang memuat kata seperti "cepat", "aman", atau "mudah" **tanpa satu angka pun** hampir pasti tidak bisa diuji. Pemeriksaan otomatis seperti ini tidak menggantikan peninjauan manusia, tetapi cepat menemukan calon masalah.
`
    }
  ],

  kode: {
    python: String.raw`# ISO/IEC 25010:2023 dan matriks metrik kualitas -- Python murni.
# Proyek dan semua angka pengukuran REKAAN.
import math
import re

M2023 = {
    "Functional suitability": ["functional completeness",
                               "functional correctness",
                               "functional appropriateness"],
    "Performance efficiency": ["time behaviour", "resource utilization",
                               "capacity"],
    "Compatibility": ["co-existence", "interoperability"],
    "Interaction capability": ["appropriateness recognizability",
                               "learnability", "operability",
                               "user error protection", "user engagement",
                               "inclusivity", "user assistance",
                               "self-descriptiveness"],
    "Reliability": ["faultlessness", "availability", "fault tolerance",
                    "recoverability"],
    "Security": ["confidentiality", "integrity", "non-repudiation",
                 "accountability", "authenticity", "resistance"],
    "Maintainability": ["modularity", "reusability", "analysability",
                        "modifiability", "testability"],
    "Flexibility": ["adaptability", "scalability", "installability",
                    "replaceability"],
    "Safety": ["operational constraint", "risk identification",
               "fail safe", "hazard warning", "safe integration"],
}
M2011 = {
    "Functional suitability": M2023["Functional suitability"],
    "Performance efficiency": M2023["Performance efficiency"],
    "Compatibility": M2023["Compatibility"],
    "Usability": ["appropriateness recognizability", "learnability",
                  "operability", "user error protection",
                  "user interface aesthetics", "accessibility"],
    "Reliability": ["maturity", "availability", "fault tolerance",
                    "recoverability"],
    "Security": ["confidentiality", "integrity", "non-repudiation",
                 "accountability", "authenticity"],
    "Maintainability": M2023["Maintainability"],
    "Portability": ["adaptability", "installability", "replaceability"],
}

# ---------- 1. Model 2023 ----------
print("--- 1. ISO/IEC 25010:2023, model kualitas produk ---")
for k, sub in M2023.items():
    print("  " + k.ljust(23) + str(len(sub)).rjust(2) + " subkarakteristik")
print("  " + str(len(M2023)) + " karakteristik, "
      + str(sum(len(s) for s in M2023.values())) + " subkarakteristik"
      + "  (2011: " + str(len(M2011)) + " karakteristik, "
      + str(sum(len(s) for s in M2011.values())) + ")")

# ---------- 2. Selisih 2011 -> 2023 ----------
sub11 = {s for v in M2011.values() for s in v}
sub23 = {s for v in M2023.values() for s in v}
print("")
print("--- 2. selisih daftar 2011 -> 2023 ---")
print("  karakteristik hilang : " + ", ".join(sorted(set(M2011) - set(M2023))))
print("  karakteristik muncul : " + ", ".join(sorted(set(M2023) - set(M2011))))
print("  subkarakteristik hilang:")
for s in sorted(sub11 - sub23):
    print("    - " + s)
print("  subkarakteristik muncul (di luar Safety):")
for s in sorted(sub23 - sub11 - set(M2023["Safety"])):
    print("    + " + s)


# ---------- 3. Matriks metrik ----------
def persentil(data, p):                 # metode nearest-rank
    urut = sorted(data)
    return urut[max(1, math.ceil(p / 100 * len(urut))) - 1]


respons = [0.8, 1.1, 0.9, 1.4, 1.2, 0.7, 2.6, 1.0, 1.3, 1.9,
           0.9, 1.1, 1.5, 1.2, 0.8, 1.0, 3.1, 1.1, 1.6, 1.2]
p95 = persentil(respons, 95)
uptime = (720 - 3) / 720 * 100      # 3 jam mati dalam 30 hari

# (kode, subkarakteristik, metrik, nilai, operator, ambang, satuan)
MATRIKS = [
    ("FS-01", "functional completeness", "fungsi jadi / fungsi SRS",
     38 / 40 * 100, ">=", 100, "%"),
    ("PE-01", "time behaviour", "p95 respons, 50 pengguna",
     p95, "<=", 2.0, "s"),
    ("RE-01", "availability", "uptime 30 hari",
     uptime, ">=", 99.5, "%"),
    ("IC-03", "user error protection", "input salah yang ditolak",
     18 / 20 * 100, ">=", 95, "%"),
    ("SE-04", "resistance", "percobaan login ke-6 ditolak",
     10 / 10 * 100, ">=", 100, "%"),
    ("MA-02", "testability", "cakupan baris uji unit",
     72, ">=", 70, "%"),
]
print("")
print("--- 3. matriks metrik (proyek CMS rekaan) ---")
lulus = 0
for kode, sub, metrik, nilai, op, ambang, sat in MATRIKS:
    ok = nilai >= ambang if op == ">=" else nilai <= ambang
    lulus += ok
    print("  " + kode + " " + metrik.ljust(28) + format(nilai, "6.1f")
          + sat.ljust(2) + op + format(ambang, "6.1f") + "  "
          + ("lulus" if ok else "GAGAL"))
print("  lulus " + str(lulus) + "/" + str(len(MATRIKS)))
print("  (p95 dari 20 sampel = " + format(p95, ".1f")
      + " s; rata-rata = " + format(sum(respons) / len(respons), ".2f")
      + " s)")

# ---------- 4. Kebutuhan kabur vs terukur ----------
KABUR = re.compile(r"\b(cepat|mudah|aman|ramah pengguna|user friendly|"
                   r"handal|optimal)\b", re.I)
KEBUTUHAN = [
    "Sistem harus cepat.",
    "Halaman daftar artikel tampil <= 2 detik untuk 95% permintaan "
    "saat 50 pengguna serentak.",
    "Sistem harus aman dan mudah digunakan.",
    "Login diblokir 60 detik setelah 5 kali gagal dalam 1 menit.",
]
print("")
print("--- 4. kebutuhan kabur atau terukur? ---")
for k in KEBUTUHAN:
    kata = KABUR.findall(k)
    angka = re.search(r"\d", k)
    if kata and not angka:
        label = "KABUR"
    elif angka:
        label = "terukur"
    else:
        label = "periksa"
    print("  " + label.ljust(8) + (k if len(k) <= 58 else k[:55] + "..."))
    if label == "KABUR":
        print("  " + " " * 8 + "kata kabur: " + ", ".join(kata)
              + "; tidak ada angka")`
  },

  output: `--- 1. ISO/IEC 25010:2023, model kualitas produk ---
  Functional suitability  3 subkarakteristik
  Performance efficiency  3 subkarakteristik
  Compatibility           2 subkarakteristik
  Interaction capability  8 subkarakteristik
  Reliability             4 subkarakteristik
  Security                6 subkarakteristik
  Maintainability         5 subkarakteristik
  Flexibility             4 subkarakteristik
  Safety                  5 subkarakteristik
  9 karakteristik, 40 subkarakteristik  (2011: 8 karakteristik, 31)

--- 2. selisih daftar 2011 -> 2023 ---
  karakteristik hilang : Portability, Usability
  karakteristik muncul : Flexibility, Interaction capability, Safety
  subkarakteristik hilang:
    - accessibility
    - maturity
    - user interface aesthetics
  subkarakteristik muncul (di luar Safety):
    + faultlessness
    + inclusivity
    + resistance
    + scalability
    + self-descriptiveness
    + user assistance
    + user engagement

--- 3. matriks metrik (proyek CMS rekaan) ---
  FS-01 fungsi jadi / fungsi SRS      95.0% >= 100.0  GAGAL
  PE-01 p95 respons, 50 pengguna       2.6s <=   2.0  GAGAL
  RE-01 uptime 30 hari                99.6% >=  99.5  lulus
  IC-03 input salah yang ditolak      90.0% >=  95.0  GAGAL
  SE-04 percobaan login ke-6 ditolak 100.0% >= 100.0  lulus
  MA-02 cakupan baris uji unit        72.0% >=  70.0  lulus
  lulus 3/6
  (p95 dari 20 sampel = 2.6 s; rata-rata = 1.32 s)

--- 4. kebutuhan kabur atau terukur? ---
  KABUR   Sistem harus cepat.
          kata kabur: cepat; tidak ada angka
  terukur Halaman daftar artikel tampil <= 2 detik untuk 95% perm...
  KABUR   Sistem harus aman dan mudah digunakan.
          kata kabur: aman, mudah; tidak ada angka
  terukur Login diblokir 60 detik setelah 5 kali gagal dalam 1 me...`,

  proyek: [
    {
      nama: 'GTAVerse: artikel ilmiah',
      isi: `Artikel kelompok memetakan tiga karakteristik ISO/IEC 25010 **edisi 2011** ke teknik dan ukurannya: functional suitability lewat empat teknik black box (ukurannya persentase kasus yang valid), maintainability yang dibatasi pada testability lewat basis path (ukurannya V(G) dan jalur yang teruji), serta usability lewat kuesioner delapan pernyataan skala empat tingkat. Hasilnya functional correctness naik dari 97,53% ke 100% setelah dua cacat diperbaiki, dan usability 87,89% dari delapan responden.

Langkah lanjutan bila ditulis ulang dengan edisi 2023: usability menjadi interaction capability, dan butir kuesionernya dipetakan ulang ke subkarakteristik edisi baru.`
    },
    {
      nama: 'GTAVerse: matriks kualitas',
      isi: `Metrik di matriks kualitas proyek ditulis dengan ambang yang bisa gagal, misalnya PE-01: 50 pengguna serentak, rata-rata paling lama 2 detik, P95 paling lama 3 detik, galat 0%. Saran di laporan pengujian berorientasi objek juga menyebutkan dengan jujur metrik yang **belum** diuji: keamanan SE-01 sampai SE-05, waktu muat di produksi PE-02, dan reliabilitas RE-01 serta RE-02.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai delapan karakteristik edisi 2011, atau ISO 9126, dalam laporan baru.',
      kenapa: 'Edisi 2023 membatalkan edisi 2011. Usability dan Portability sudah berganti nama, dan Safety ditambahkan.',
      benar: 'Pakai sembilan karakteristik edisi 2023, dan sebut edisinya di metodologi.'
    },
    {
      salah: 'Menulis "authentication" sebagai subkarakteristik Security.',
      kenapa: 'Nama subkarakteristiknya authenticity: kemampuan membuktikan identitas sebuah subjek atau sumber daya. Authentication adalah mekanisme untuk mencapainya.',
      benar: 'Gunakan nama subkarakteristik persis seperti di standar.'
    },
    {
      salah: 'Memetakan kebutuhan hanya ke karakteristik, tanpa subkarakteristik.',
      kenapa: '"Security" terlalu luas untuk diuji. Pembatasan percobaan login dan enkripsi data menguji hal yang berbeda.',
      benar: 'Petakan ke subkarakteristik, misalnya Security / resistance untuk pembatasan percobaan login.'
    },
    {
      salah: 'Memakai rata-rata untuk metrik waktu respons.',
      kenapa: 'Rata-rata menyembunyikan permintaan yang lambat. Di contoh kode, rata-rata 1,32 detik lulus, padahal p95 2,6 detik gagal.',
      benar: 'Pakai persentil, misalnya p95 atau p99, dan tulis kondisi bebannya.'
    },
    {
      salah: 'Menetapkan ambang setelah melihat hasil pengukuran.',
      kenapa: 'Ambang yang disesuaikan dengan hasil membuat setiap pengujian "lulus" dan matriksnya kehilangan makna.',
      benar: 'Tulis rumus, kondisi, dan ambang di rencana uji sebelum pengukuran dimulai.'
    },
    {
      salah: 'Menganggap quality in use masih bagian dari ISO/IEC 25010.',
      kenapa: 'Di edisi 2023, model quality in use dipindah ke ISO/IEC 25019.',
      benar: 'Rujuk ISO/IEC 25019 untuk kualitas saat dipakai, dan ISO/IEC 25010:2023 untuk kualitas produk.'
    }
  ],

  analogi: `Bayangkan **membeli rumah**.

"Rumahnya harus bagus" tidak bisa diperiksa. Pemeriksa bangunan memakai daftar yang lebih rinci: struktur, listrik, air, keamanan, dan kenyamanan. Itulah **karakteristik**.

Setiap karakteristik dipecah lagi. "Air" berarti tekanan air, tidak ada kebocoran, dan air panas berfungsi. Itulah **subkarakteristik**.

Lalu setiap butir diberi ukuran: "tekanan air minimal 1 bar di lantai dua, diukur saat dua keran dibuka bersamaan". Itulah **metrik dengan kondisi dan ambang**.

Pembeli yang hanya bertanya "airnya lancar?" akan mendapat jawaban "lancar", dan baru tahu masalahnya saat mandi pagi bersamaan dengan seisi rumah. Itulah bahaya rata-rata yang menyembunyikan persentil.`,

  latihan: [
    'Sebutkan sembilan karakteristik ISO/IEC 25010:2023.',
    'Sebutkan dua karakteristik edisi 2011 yang berganti nama di edisi 2023, beserta nama barunya.',
    'Petakan kebutuhan berikut ke subkarakteristik: "data mahasiswa dienkripsi saat disimpan", "aplikasi bisa dipasang di Android 10 ke atas", dan "pengguna baru bisa membuat artikel tanpa membaca panduan".',
    'Hitung p90 dari 20 sampel waktu respons di contoh kode. Apakah PE-01 lulus bila ambangnya memakai p90?',
    'Tulis ulang "Sistem harus aman dan mudah digunakan" menjadi tiga kebutuhan yang terukur.',
    'Kenapa ambang FS-01 sebaiknya 100%, sedangkan ambang MA-02 tidak?',
    'Susun matriks metrik untuk proyek kelompokmu: minimal satu metrik untuk lima karakteristik yang berbeda.',
    'Ubah downtime RE-01 menjadi 4 jam. Apakah masih lulus? Berapa downtime maksimum yang masih memenuhi 99,5% dalam 30 hari?'
  ]
});

TOPICS.push({
  id: 'ukpl-uat',
  judul: 'UAT: Kriteria Penerimaan & Pengolahan Skor Kuesioner',
  kategori: 'ukpl',
  tag: ['UAT', 'acceptance testing', 'kriteria penerimaan', 'Given When Then', 'Likert', 'kuesioner', 'ISTQB', 'exit criteria'],
  ringkas: 'Menguji apakah sistem layak diterima pemakainya: menulis kriteria penerimaan yang bisa diperiksa, mengolah skor kuesioner tanpa menyembunyikan sebarannya, dan mengambil keputusan terima atau tolak.',

  fungsi: `**Memutuskan, dengan dasar yang bisa dipertanggungjawabkan, apakah sebuah sistem siap diterima pemakainya.**

Terpakai di:

- **Tugas UAT seluruh modul proyek UKPL** — skenario uji, kuesioner, dan rekap hasil
- **Penutupan proyek di MPI** — serah terima (BAST) biasanya didahului uji penerimaan
- **Skripsi pengembangan sistem** — bab pengujian hampir selalu memuat kuesioner skala Likert
- **Kontrak dengan klien** — kriteria penerimaan menentukan kapan pekerjaan dianggap selesai

Topik ini melanjutkan **Tingkatan Pengujian & Strategi Integrasi**, yang menempatkan uji penerimaan sebagai tingkat terakhir. Di sini fokusnya cara menjalankan dan melaporkannya.`,

  feynman: {
    inti: `UAT itu seperti **mencoba baju sebelum dibayar**. Penjahit sudah memastikan jahitannya kuat dan ukurannya sesuai pola. Tetapi yang memutuskan baju itu diterima adalah pemakainya, setelah mencobanya sendiri.

Supaya keputusan itu tidak sekadar "kayaknya oke", syaratnya ditulis sebelum mencoba: lengan tidak menutupi jari, kancing bisa dipasang sendiri. Itulah **kriteria penerimaan**: kalimat yang bisa diperiksa dan bisa gagal.

Skor kuesioner juga harus dibaca dengan jujur. Rata-rata 86% dari empat orang berarti satu orang saja bisa menggeser angkanya cukup jauh. Dan butir dengan skor terendah sering lebih berguna daripada rata-ratanya.`,
    istilah: [
      { awam: 'mencoba baju sebelum dibayar', teknis: 'user acceptance testing (UAT)' },
      { awam: 'syarat yang ditulis sebelum mencoba', teknis: 'acceptance criteria' },
      { awam: '"sebagai pemakai, saya ingin..."', teknis: 'user story' },
      { awam: 'tugas yang dikerjakan pemakai', teknis: 'skenario UAT' },
      { awam: 'skala setuju sampai tidak setuju', teknis: 'skala Likert' },
      { awam: 'jumlah skor dibagi skor maksimum', teknis: 'P = f / N × 100%' },
      { awam: 'tanda tangan terima', teknis: 'UAT sign-off' }
    ],
    uji: [
      'Kenapa kriteria penerimaan harus ditulis sebelum UAT dijalankan?',
      'Dengan empat responden dan skala 1–5, satu poin skor menggeser persentase sebanyak berapa?',
      'Kenapa butir dengan skor terendah layak dibahas tersendiri?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis kriteria penerimaan berformat skenario, mengolah kuesioner dengan benar, dan menyusun keputusan penerimaan dari kriteria keluar.',
    alat: ['Daftar kebutuhan atau user story', 'Formulir skenario UAT', 'Kuesioner skala Likert', 'Python 3 atau spreadsheet'],
    langkah: [
      { judul: 'Pilih bentuk uji penerimaan',
        isi: `Silabus ISTQB CTFL v4.0 menyebut beberapa bentuk: **UAT** oleh pemakai, **operational acceptance testing** oleh pengelola sistem, **contractual** dan **regulatory acceptance testing**, serta **alpha** dan **beta testing**.

Tulis bentuk yang dipakai di laporan.` },
      { judul: 'Tulis kriteria penerimaan',
        isi: `Dua format yang lazim:

- **berorientasi skenario** — Given (keadaan awal), When (aksi), Then (hasil yang diharapkan)
- **berorientasi aturan** — daftar aturan atau tabel masukan-keluaran

Setiap kriteria harus bisa dijawab **lulus** atau **gagal** tanpa perdebatan.` },
      { judul: 'Tetapkan kriteria keluar',
        isi: `Sebelum UAT dimulai, sepakati syarat menerima sistem, misalnya "kasus lulus ≥ 95% dan tidak ada cacat kritis yang masih terbuka".` },
      { judul: 'Jalankan dengan pemakai sungguhan',
        isi: `UAT dijalankan oleh pemakai atau wakilnya di lingkungan yang mirip produksi, bukan oleh pengembang di laptopnya sendiri.` },
      { judul: 'Olah kuesioner apa adanya',
        isi: `Hitung persentase dari skor mentah, lalu laporkan **rata-rata, simpangan baku, dan sebaran jawaban** setiap butir. Angka persentase saja bisa menyembunyikan pendapat yang terbelah.` },
      { judul: 'Ambil keputusan per modul',
        isi: `Bandingkan hasil dengan kriteria keluar: **terima**, **terima bersyarat** (dengan daftar perbaikan dan tenggatnya), atau **tolak**.` }
    ],
    cek: [
      'Setiap kriteria penerimaan bisa dijawab lulus atau gagal',
      'Kriteria keluar disepakati sebelum UAT dimulai',
      'Laporan kuesioner memuat sebaran, bukan hanya persentase',
      'Keputusan per modul mengikuti kriteria keluar'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — 68,8% "baik" yang sebenarnya terbelah dua',

  konsep: `
**Bentuk uji penerimaan (ISTQB CTFL v4.0)**

| Bentuk | Pelaksana dan fokus |
|---|---|
| User acceptance testing | pemakai; apakah sistem mendukung pekerjaan mereka |
| Operational acceptance testing | pengelola sistem; cadangan, pemulihan, pemantauan |
| Contractual acceptance testing | pihak sesuai kontrak; syarat penerimaan di kontrak |
| Regulatory acceptance testing | sesuai regulasi; kepatuhan hukum dan standar |
| Alpha testing | pemakai di lokasi pengembang |
| Beta testing | pemakai di lokasinya sendiri |

**Menghitung persentase kuesioner**

P = skor total ÷ skor maksimum × 100%. Skor maksimum = jumlah responden × jumlah butir × nilai tertinggi skala.

Karena nilai terendah skala 1–4 adalah 1, bukan 0, persentase terendah yang mungkin adalah **25%**. Pita interpretasi yang dimulai dari 0% punya rentang bawah yang tidak akan pernah terisi.

**Yang perlu dilaporkan per butir**

- persentase dan rata-rata
- simpangan baku
- sebaran jawaban (berapa orang memilih 1, 2, 3, 4)

Skala Likert bersifat ordinal: jarak antara "setuju" dan "sangat setuju" belum tentu sama dengan jarak antara "tidak setuju" dan "setuju". Rata-rata tetap lazim dipakai, tetapi sebarannya harus ikut dilaporkan.

**Kuesioner bukan pengganti kasus uji**

Kuesioner mengukur **persepsi** pemakai. Kasus uji mengukur apakah **fungsi** berjalan sesuai kriteria. Keduanya saling melengkapi, dan keputusan penerimaan sebaiknya bersandar pada kasus uji dan cacat terbuka.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# DUA BUTIR, CERITA BERBEDA
#
#   B2 menu jelas        79.2%  sebaran [0, 0, 10, 2]
#      hampir semua "setuju"         -> sepakat, cukup baik
#
#   B3 cepat merespons   68.8%  sebaran [5, 0, 0, 7]
#      tujuh "sangat setuju", lima "sangat tidak setuju"
#      -> terbelah dua; cari tahu siapa yang lima itu
`,
      penjelasan: `
Bagian 2 dan 3 keluaran memperlihatkan bahaya melaporkan persentase saja. **B3** mendapat 68,8%, masuk pita "baik". Laporan yang berhenti di situ akan menyimpulkan bahwa kecepatan aplikasi memuaskan.

Sebarannya bercerita lain. Tidak ada satu pun responden yang menjawab 2 atau 3. Tujuh orang sangat puas, lima orang sangat tidak puas. Simpangan bakunya 1,48, jauh lebih besar daripada butir lain. Ini pola khas masalah yang hanya dialami **sebagian** pemakai, misalnya yang memakai jaringan seluler atau perangkat lama. Kelima orang itu perlu ditanya lebih jauh.

Baris "P terendah yang mungkin" menunjukkan kenapa pita 0–20% tidak berguna untuk skala 1–4. Kalau semua responden menjawab 1, hasilnya 25%, bukan 0%.

Baris "hitung ulang" adalah kebiasaan yang perlu dipelihara. Angka seperti 88,10% mudah tertukar menjadi 88,01% saat diketik ulang. Selalu hitung persentase langsung dari skor mentah.

Bagian 4 menerapkan kriteria keluar. Modul **Pengguna** lulus 30 dari 30 kasus, tetapi **ditolak**, karena masih ada satu cacat kritis yang terbuka. Persentase lulus yang sempurna tidak menutupi cacat kritis.
`
    }
  ],

  kode: {
    python: String.raw`# UAT: kriteria penerimaan, skor kuesioner, keputusan -- Python murni.
# Aplikasi, responden, dan semua angka REKAAN.
import statistics

# ---------- 1. Kriteria penerimaan Given/When/Then ----------


class Artikel:
    def __init__(self, status, judul):
        self.status, self.judul, self.terbit = status, judul, None

    def terbitkan(self, peran, tanggal):
        if peran != "editor":
            return "ditolak: hanya editor"
        if not self.judul:
            return "ditolak: judul kosong"
        self.status, self.terbit = "terbit", tanggal
        return "ok"


SKENARIO = [
    ("editor menerbitkan draf", "draf", "Berita A", "editor",
     lambda a, r: a.status == "terbit" and a.terbit is not None),
    ("penulis mencoba menerbitkan", "draf", "Berita B", "penulis",
     lambda a, r: a.status == "draf" and r.startswith("ditolak")),
    ("editor menerbitkan tanpa judul", "draf", "", "editor",
     lambda a, r: a.status == "draf" and "judul" in r),
]
print("--- 1. kriteria penerimaan ---")
for nama, status, judul, peran, maka in SKENARIO:
    a = Artikel(status, judul)                      # GIVEN
    r = a.terbitkan(peran, "2026-12-01")            # WHEN
    print("  " + ("LULUS " if maka(a, r) else "GAGAL ") + nama)  # THEN

# ---------- 2. Skor kuesioner skala 1-4 ----------
# 12 responden, 4 butir; 1 = sangat tidak setuju ... 4 = sangat setuju
JAWAB = {
    "B1 mudah dipelajari": [4, 4, 3, 4, 3, 4, 4, 3, 4, 4, 3, 4],
    "B2 menu jelas": [3, 3, 3, 4, 3, 3, 3, 3, 4, 3, 3, 3],
    "B3 cepat merespons": [4, 4, 1, 1, 4, 1, 4, 4, 1, 4, 1, 4],
    "B4 pesan galat jelas": [2, 2, 3, 2, 2, 3, 2, 2, 2, 3, 2, 2],
}


def persen(skor, skala=4):
    return sum(skor) / (len(skor) * skala) * 100


print("")
print("--- 2. P = skor total / skor maksimum ---")
print("  butir                   P      rata  simp.baku  sebaran 1-4")
for butir, s in JAWAB.items():
    sebaran = [s.count(n) for n in (1, 2, 3, 4)]
    print("  " + butir.ljust(21) + format(persen(s), "6.1f") + "%  "
          + format(statistics.mean(s), "4.2f") + "  "
          + format(statistics.pstdev(s), "8.2f") + "   " + str(sebaran))
print("  P terendah yang MUNGKIN di skala 1-4: "
      + format(persen([1] * 12), ".0f") + "%")
print("  hitung ulang 148/168 = " + format(148 / 168 * 100, ".2f") + "%")

# ---------- 3. Pita interpretasi ----------
PITA = [(0, 20, "sangat kurang"), (21, 40, "kurang"), (41, 60, "cukup"),
        (61, 80, "baik"), (81, 100, "sangat baik")]


def pita(p):
    for lo, hi, nama in PITA:
        if lo <= round(p) <= hi:
            return nama


print("")
print("--- 3. pita 0-100% yang lazim dipakai ---")
for butir, s in JAWAB.items():
    print("  " + butir.ljust(21) + format(persen(s), "5.1f") + "%  "
          + pita(persen(s)))
print("  pita 'sangat kurang' (0-20%) tidak akan pernah terisi,")
print("  karena skor minimum per butir adalah 1, bukan 0.")

# ---------- 4. Keputusan penerimaan ----------
# kriteria keluar: kasus lulus >= 95% dan tidak ada cacat kritis terbuka
MODUL = [("Artikel", 40, 40, 0), ("Media", 25, 23, 0),
         ("Pengguna", 30, 30, 1), ("Komentar", 18, 18, 0)]
print("")
print("--- 4. keputusan per modul ---")
for nama, kasus, lulus, kritis in MODUL:
    rasio = lulus / kasus * 100
    if kritis:
        hasil = "TOLAK (cacat kritis terbuka)"
    elif rasio < 95:
        hasil = "terima bersyarat"
    else:
        hasil = "terima"
    print("  " + nama.ljust(9) + str(lulus).rjust(2) + "/" + str(kasus).ljust(3)
          + format(rasio, "6.1f") + "%  " + hasil)`
  },

  output: `--- 1. kriteria penerimaan ---
  LULUS editor menerbitkan draf
  LULUS penulis mencoba menerbitkan
  LULUS editor menerbitkan tanpa judul

--- 2. P = skor total / skor maksimum ---
  butir                   P      rata  simp.baku  sebaran 1-4
  B1 mudah dipelajari    91.7%  3.67      0.47   [0, 0, 4, 8]
  B2 menu jelas          79.2%  3.17      0.37   [0, 0, 10, 2]
  B3 cepat merespons     68.8%  2.75      1.48   [5, 0, 0, 7]
  B4 pesan galat jelas   56.2%  2.25      0.43   [0, 9, 3, 0]
  P terendah yang MUNGKIN di skala 1-4: 25%
  hitung ulang 148/168 = 88.10%

--- 3. pita 0-100% yang lazim dipakai ---
  B1 mudah dipelajari   91.7%  sangat baik
  B2 menu jelas         79.2%  baik
  B3 cepat merespons    68.8%  baik
  B4 pesan galat jelas  56.2%  cukup
  pita 'sangat kurang' (0-20%) tidak akan pernah terisi,
  karena skor minimum per butir adalah 1, bukan 0.

--- 4. keputusan per modul ---
  Artikel  40/40  100.0%  terima
  Media    23/25   92.0%  terima bersyarat
  Pengguna 30/30  100.0%  TOLAK (cacat kritis terbuka)
  Komentar 18/18  100.0%  terima`,

  proyek: [
    {
      nama: 'GTAVerse (proyek UKPL kelompok, Laravel 12)',
      isi: `Setiap user story ditulis dengan kriteria penerimaan yang bisa diperiksa, misalnya katalog dan filter 3D/HD "tepat sama dengan data game", lalu dijalankan dulu sebagai pre-UAT di Selenium. Modul Artikel sempat **gagal** pre-UAT, 11 dari 12, karena draf ikut terhitung di filter kategori.

UAT akhirnya melibatkan empat responden di luar kelompok yang mengerjakan tujuh tugas, lalu menilai 12 pernyataan skala 1–5. Skornya 86,7% (sangat baik), dan laporannya sendiri menyebut jumlah responden yang kecil membuat hasil itu lebih tepat dibaca sebagai gambaran awal. Dengan empat responden, satu poin mengubah persentase sebuah butir sebanyak 5 poin. Butir terendah justru yang paling penting: "Saya bersedia memakai GTAVerse untuk mengikuti berita" hanya 75%, satu-satunya butir di bawah 80%. Pembaca menilai fiturnya berjalan, tetapi belum tentu akan kembali; angka seperti itu hilang bila yang dilaporkan hanya rata-ratanya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menulis kriteria penerimaan yang tidak bisa diperiksa, misalnya "fitur terbit berjalan dengan baik".',
      kenapa: 'Tidak ada yang bisa memutuskan lulus atau gagal secara objektif, sehingga UAT berubah menjadi adu pendapat.',
      benar: 'Tulis dengan format Given/When/Then atau aturan yang jelas, seperti tiga skenario di contoh kode.'
    },
    {
      salah: 'Melaporkan persentase kuesioner tanpa sebaran.',
      kenapa: 'Pendapat yang terbelah bisa menghasilkan persentase yang tampak baik, seperti B3 di contoh kode.',
      benar: 'Laporkan rata-rata, simpangan baku, dan jumlah jawaban untuk setiap nilai skala.'
    },
    {
      salah: 'Memakai pita interpretasi 0–100% untuk skala yang dimulai dari 1.',
      kenapa: 'Persentase terendah pada skala 1–4 adalah 25%, sehingga pita terbawah tidak pernah terisi dan pita lainnya bergeser maknanya.',
      benar: 'Sesuaikan pita dengan rentang yang mungkin, atau laporkan rata-rata pada skala aslinya.'
    },
    {
      salah: 'Menjadikan kuesioner satu-satunya dasar penerimaan.',
      kenapa: 'Kuesioner mengukur persepsi. Sistem bisa disukai pemakai tetapi tetap punya cacat kritis.',
      benar: 'Dasarkan keputusan pada kasus uji dan cacat terbuka, dan pakai kuesioner sebagai pelengkap.'
    },
    {
      salah: 'Menetapkan kriteria keluar setelah UAT selesai.',
      kenapa: 'Kriteria yang ditulis belakangan cenderung disesuaikan dengan hasil, sehingga semua modul "diterima".',
      benar: 'Sepakati kriteria keluar dengan pemakai sebelum UAT dimulai, dan tulis di rencana uji.'
    },
    {
      salah: 'Menyalin persentase dari laporan lama tanpa menghitung ulang.',
      kenapa: 'Kesalahan ketik seperti 88,01% untuk 148/168 terbawa ke kesimpulan.',
      benar: 'Hitung ulang dari skor mentah, dan sertakan rumus serta angka mentahnya di lampiran.'
    }
  ],

  analogi: `Bayangkan **serah terima rumah dari kontraktor**.

**Kriteria penerimaan** adalah daftar periksa yang disepakati sejak kontrak: "semua keran mengalirkan air", "pintu terkunci dengan kunci yang diserahkan", "tidak ada retak di dinding". Setiap butir bisa diperiksa dan dijawab ya atau tidak.

**Kuesioner** adalah bertanya ke keluarga yang akan tinggal: "Suka dengan rumahnya?" Jawabannya penting, tetapi kalau separuh keluarga suka dan separuh lagi benci, rata-ratanya "lumayan suka" menyesatkan. Lebih baik tahu siapa yang benci dan kenapa.

**Kriteria keluar** adalah aturan bahwa rumah tidak diterima selama atapnya bocor, walaupun 99 butir lain beres. Satu cacat kritis cukup untuk menunda serah terima.`,

  latihan: [
    'Sebutkan bentuk-bentuk uji penerimaan menurut ISTQB CTFL v4.0, beserta pelaksananya.',
    'Tulis tiga kriteria penerimaan berformat Given/When/Then untuk fitur "reset kata sandi".',
    'Hitung skor maksimum dan persentase bila 15 responden menjawab 5 butir pada skala 1–5 dengan total skor 290.',
    'Kenapa persentase terendah pada skala 1–4 adalah 25%? Berapa nilainya pada skala 1–5?',
    'Ubah jawaban B3 di contoh kode menjadi enam jawaban 3 dan enam jawaban 2. Bandingkan persentase dan simpangan bakunya dengan aslinya.',
    'Modul Media di contoh kode diterima bersyarat. Tulis syarat yang masuk akal beserta tenggatnya.',
    'Rancang pita interpretasi untuk skala 1–4 yang semua rentangnya bisa terisi.',
    'Ambil hasil UAT proyek kelompokmu, lalu tambahkan simpangan baku dan sebaran jawaban untuk setiap butir.'
  ]
});

TOPICS.push({
  id: 'ukpl-cacat',
  judul: 'Manajemen Cacat: Laporan, Severity vs Priority & Siklus Hidup',
  kategori: 'ukpl',
  tag: ['defect', 'bug report', 'severity', 'priority', 'defect lifecycle', 'confirmation testing', 'regression testing', 'ISTQB'],
  ringkas: 'Menulis laporan cacat yang bisa langsung diperbaiki, membedakan seberapa parah dari seberapa mendesak, menjaga status cacat tetap jujur, dan memilih uji konfirmasi serta regresi setelah perbaikan.',

  fungsi: `**Mengelola cacat dari ditemukan sampai ditutup, sehingga tidak ada yang hilang, dobel, atau ditutup tanpa diuji.**

Terpakai di:

- **Semua laporan cacat proyek UKPL** — format, severity, priority, dan status
- **Laporan regresi** — memilih kasus uji yang dijalankan ulang setelah perbaikan
- **Kerja tim pengembang** — pelacak isu seperti GitHub Issues, Jira, atau Trello memakai konsep yang sama
- **Metrik kualitas** — umur cacat dan cacat yang dibuka ulang menunjukkan kesehatan proses

Topik ini melanjutkan **Siklus Hidup Pengujian (STLC)**, yang menyinggung cacat sebagai keluaran pengujian. Di sini fokusnya mengelola cacat itu sendiri.`,

  feynman: {
    inti: `Laporan cacat itu seperti **laporan kerusakan ke tukang**. "Kerannya rusak" membuat tukang datang, melihat-lihat, lalu pulang. "Keran kamar mandi atas menetes kira-kira sekali per detik, sejak kemarin, makin deras bila air panas dibuka" bisa langsung diperbaiki.

Dua ukuran yang sering tertukar: **severity** adalah seberapa parah kerusakannya, **priority** adalah seberapa cepat harus diperbaiki. Retak kecil di kaca etalase depan tidak parah, tetapi harus segera ditangani karena terlihat semua tamu.

Status cacat juga harus jujur. "Sudah diperbaiki di bengkel" belum sama dengan "sudah terpasang dan dicoba di rumah". Setelah perbaikan, coba lagi kerusakan yang sama (**uji konfirmasi**), lalu periksa bagian lain yang mungkin ikut terganggu (**uji regresi**).`,
    istilah: [
      { awam: 'laporan kerusakan yang bisa langsung dikerjakan', teknis: 'bug report: langkah, hasil yang diharapkan, hasil aktual' },
      { awam: 'seberapa parah', teknis: 'severity' },
      { awam: 'seberapa cepat harus diperbaiki', teknis: 'priority' },
      { awam: 'perjalanan laporan dari masuk sampai selesai', teknis: 'defect life cycle' },
      { awam: 'mencoba lagi kerusakan yang sama', teknis: 'confirmation testing (re-test)' },
      { awam: 'memeriksa bagian lain yang mungkin ikut rusak', teknis: 'regression testing' },
      { awam: 'sudah diperbaiki tetapi belum terpasang', teknis: 'Resolved, belum Closed' }
    ],
    uji: [
      'Beri satu contoh cacat dengan severity rendah tetapi priority tinggi.',
      'Kenapa cacat tidak boleh ditutup hanya karena pengembang bilang sudah diperbaiki?',
      'Kenapa sebuah kegagalan tes harus dibuktikan dulu sebelum dicatat sebagai cacat?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis laporan cacat yang lengkap, menetapkan severity dan priority secara terpisah, memeriksa riwayat status, dan menentukan uji konfirmasi dan regresi.',
    alat: ['Pelacak isu (GitHub Issues, Jira, Trello, atau spreadsheet)', 'Templat laporan cacat', 'Daftar kasus uji per modul', 'Python 3'],
    langkah: [
      { judul: 'Tulis laporan yang bisa diulang',
        isi: `Silabus ISTQB CTFL v4.0 menyebut isi laporan cacat antara lain: ID unik, judul singkat, tanggal dan pelapor, objek uji, lingkungan, **langkah reproduksi**, hasil yang **diharapkan** dan **aktual**, severity, priority, dan status.

Ujiannya: bisakah pengembang lain memunculkan cacat itu hanya dari laporanmu?` },
      { judul: 'Tetapkan severity dan priority secara terpisah',
        isi: `**Severity** adalah besarnya **dampak** cacat terhadap sistem, biasanya ditetapkan penguji. **Priority** adalah **urgensi** perbaikannya, biasanya diputuskan pemilik produk atau manajer proyek.

Keduanya bisa berbeda jauh.` },
      { judul: 'Pakai satu skala untuk seluruh proyek',
        isi: `Sepakati satu skala severity, misalnya kritis, tinggi, sedang, rendah, beserta definisinya. Laporan yang mencampur "major" dan "S2" tidak bisa direkap dengan benar.` },
      { judul: 'Jaga riwayat status',
        isi: `Cacat yang sudah diperbaiki **tidak langsung ditutup**. Ia menunggu **uji konfirmasi** oleh penguji. Kalau masih muncul, statusnya **dibuka ulang**.` },
      { judul: 'Jalankan uji konfirmasi dan regresi',
        isi: `**Uji konfirmasi** mengulang langkah cacat untuk memastikan cacatnya hilang. **Uji regresi** menjalankan ulang kasus uji di bagian yang terdampak perubahan, untuk memastikan perbaikan tidak merusak hal lain.` },
      { judul: 'Ukur prosesnya',
        isi: `Pantau umur cacat (dari dibuka sampai ditutup) dan berapa banyak cacat yang dibuka ulang. Banyak cacat dibuka ulang berarti perbaikan terburu-buru atau uji konfirmasi lemah.` }
    ],
    cek: [
      'Setiap laporan punya langkah, hasil diharapkan, hasil aktual, dan lingkungan',
      'Severity dan priority diisi terpisah, dengan satu skala untuk seluruh proyek',
      'Tidak ada cacat yang melompat dari diperbaiki ke ditutup tanpa uji konfirmasi',
      'Setiap perbaikan diikuti uji konfirmasi dan regresi pada bagian terdampak'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — parah belum tentu mendesak',

  konsep: `
**Severity dan priority**

| Contoh | Severity | Priority |
|---|---|---|
| logo salah eja di halaman depan | rendah | tinggi |
| aplikasi crash di menu arsip lama yang jarang dibuka | kritis | rendah |
| pembayaran tercatat dua kali | kritis | tinggi |
| tooltip terpotong di layar 4K | rendah | rendah |

Salah eja logo tidak merusak apa pun, tetapi dilihat setiap pengunjung dan memalukan. Crash di menu arsip memang parah, tetapi hampir tidak ada yang membukanya, sehingga bisa dijadwalkan belakangan.

**Status cacat**

Silabus ISTQB memberi contoh status seperti terbuka, ditunda, duplikat, menunggu perbaikan, **menunggu uji konfirmasi**, **dibuka ulang**, ditutup, dan ditolak. Nama persisnya bergantung pada alat dan proyek. Yang penting adalah **transisi yang sah**:

- baru → terbuka, ditolak, duplikat, atau ditunda
- terbuka → diperbaiki
- diperbaiki → menunggu uji konfirmasi
- menunggu uji konfirmasi → ditutup atau dibuka ulang
- dibuka ulang → diperbaiki

**Uji konfirmasi dan uji regresi**

| | Uji konfirmasi | Uji regresi |
|---|---|---|
| Pertanyaan | apakah cacatnya hilang? | apakah ada yang ikut rusak? |
| Yang dijalankan | langkah cacat itu | kasus uji di bagian terdampak |
| Kapan | setiap kali cacat diperbaiki | setiap kali kode berubah |

Uji regresi bisa sangat besar. Karena itu kasus ujinya **dipilih** berdasarkan bagian yang disentuh perubahan, dan sering diotomatisasi.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# MEMERIKSA RIWAYAT STATUS DENGAN TABEL TRANSISI
#
# SAH = {"diperbaiki": {"menunggu uji konfirmasi"}, ...}
#
# DEF-03: baru -> terbuka -> diperbaiki -> ditutup
#                                     ^^^^^^^^^^^^^^^
#   "diperbaiki -> ditutup" tidak ada di SAH
#   -> cacat ditutup TANPA uji konfirmasi
`,
      penjelasan: `
Bagian 4 keluaran memeriksa riwayat status dua cacat terhadap tabel transisi yang sah.

**DEF-01** melewati tujuh transisi, termasuk satu kali dibuka ulang karena perbaikan pertamanya belum tuntas. Riwayatnya panjang, tetapi **jujur**: setiap perbaikan diikuti uji konfirmasi.

**DEF-03** tampak lebih rapi, hanya tiga transisi. Tetapi ia melompat dari "diperbaiki" langsung ke "ditutup". Artinya pengembang menutup cacatnya sendiri tanpa ada yang memastikan cacatnya benar-benar hilang. Riwayat pendek seperti ini justru yang perlu dicurigai.

Bagian 1 memperlihatkan laporan yang tidak bisa ditindaklanjuti. **DEF-02** hanya berisi "Tombol simpan error" dengan severity kritis. Tanpa langkah reproduksi, hasil yang diharapkan, dan lingkungan, pengembang harus menebak-nebak, dan laporan semacam ini sering berakhir dengan status "tidak bisa direproduksi".

Bagian 3 menyamakan dua skala severity yang tercampur dalam satu laporan. Tanpa penyamaan, rekap "berapa cacat kritis" akan salah, karena "blocker" dan "S1" dihitung terpisah.
`
    }
  ],

  kode: {
    python: String.raw`# Manajemen cacat: laporan, severity vs priority, siklus hidup,
# confirmation testing vs regresi, metrik -- Python murni.
# Semua cacat dan tanggal REKAAN.
from datetime import date

# ---------- 1. Kelengkapan laporan cacat ----------
WAJIB = ["id", "judul", "langkah", "diharapkan", "aktual",
         "lingkungan", "severity", "priority"]
LAPORAN = [
    {"id": "DEF-01", "judul": "Pencarian 'diskon_50%' menampilkan semua",
     "langkah": "1. buka /artikel 2. cari diskon_50%",
     "diharapkan": "hanya judul yang memuat teks itu",
     "aktual": "semua artikel tampil", "lingkungan": "Chrome 131, uji",
     "severity": "sedang", "priority": "tinggi"},
    {"id": "DEF-02", "judul": "Tombol simpan error",
     "langkah": "", "diharapkan": "", "aktual": "error",
     "lingkungan": "", "severity": "kritis", "priority": ""},
]
print("--- 1. kelengkapan laporan ---")
for lap in LAPORAN:
    kosong = [f for f in WAJIB if not lap.get(f)]
    print("  " + lap["id"] + "  " + ("lengkap" if not kosong
          else "kurang: " + ", ".join(kosong)))

# ---------- 2. Severity bukan priority ----------
CONTOH = [
    ("logo salah eja di halaman depan", "rendah", "tinggi"),
    ("aplikasi crash di menu arsip 2019", "kritis", "rendah"),
    ("pembayaran tercatat dua kali", "kritis", "tinggi"),
    ("tooltip terpotong di layar 4K", "rendah", "rendah"),
]
print("")
print("--- 2. severity (dampak) vs priority (urgensi) ---")
for c, sev, pri in CONTOH:
    print("  " + c.ljust(35) + "sev " + sev.ljust(7) + "pri " + pri)

# ---------- 3. Menyamakan dua skala severity ----------
SKALA_A = {"blocker": "kritis", "major": "tinggi", "minor": "sedang",
           "trivial": "rendah"}
SKALA_B = {"S1": "kritis", "S2": "tinggi", "S3": "sedang", "S4": "rendah"}
CAMPUR = ["major", "S1", "minor", "S3", "blocker", "S2", "S4"]
print("")
print("--- 3. dua skala dalam satu laporan -> satu skala ---")
hitung = {}
for s in CAMPUR:
    baku = SKALA_A.get(s) or SKALA_B[s]
    hitung[baku] = hitung.get(baku, 0) + 1
print("  " + ", ".join(CAMPUR))
print("  -> " + ", ".join(k + " " + str(hitung.get(k, 0))
                         for k in ("kritis", "tinggi", "sedang", "rendah")))

# ---------- 4. Siklus hidup: transisi yang sah ----------
SAH = {
    "baru": {"terbuka", "ditolak", "duplikat", "ditunda"},
    "terbuka": {"diperbaiki", "ditunda", "ditolak"},
    "diperbaiki": {"menunggu uji konfirmasi"},
    "menunggu uji konfirmasi": {"ditutup", "dibuka ulang"},
    "dibuka ulang": {"diperbaiki"},
    "ditunda": {"terbuka"},
}
RIWAYAT = {
    "DEF-01": ["baru", "terbuka", "diperbaiki", "menunggu uji konfirmasi",
               "dibuka ulang", "diperbaiki", "menunggu uji konfirmasi",
               "ditutup"],
    "DEF-03": ["baru", "terbuka", "diperbaiki", "ditutup"],
}
print("")
print("--- 4. memeriksa riwayat status ---")
for d, r in RIWAYAT.items():
    salah = [a + " -> " + b for a, b in zip(r, r[1:])
             if b not in SAH.get(a, set())]
    print("  " + d + "  " + str(len(r) - 1) + " transisi, "
          + ("sah" if not salah else "TIDAK SAH: " + "; ".join(salah)))

# ---------- 5. Uji konfirmasi vs uji regresi ----------
UJI = {"T-cari-01": ["cari"], "T-cari-02": ["cari"],
       "T-simpan": ["simpan"], "T-ekspor": ["cari", "ekspor"],
       "T-login": ["login"]}
diubah = "cari"                         # modul yang disentuh perbaikan DEF-01
print("")
print("--- 5. setelah DEF-01 diperbaiki di modul '" + diubah + "' ---")
print("  uji konfirmasi : ulangi langkah DEF-01")
print("                   -> apakah cacatnya hilang?")
print("  uji regresi    : " + ", ".join(t for t, m in UJI.items()
                                        if diubah in m))
print("                   -> apakah ada bagian lain yang ikut rusak?")

# ---------- 6. Metrik ----------
DATA = [("DEF-01", date(2026, 11, 2), date(2026, 11, 9), 1),
        ("DEF-03", date(2026, 11, 3), date(2026, 11, 4), 0),
        ("DEF-04", date(2026, 11, 5), date(2026, 11, 26), 2),
        ("DEF-05", date(2026, 11, 10), date(2026, 11, 13), 0)]
umur = [(t - b).days for _, b, t, _ in DATA]
print("")
print("--- 6. metrik cacat yang sudah ditutup ---")
for (d, b, t, ulang), u in zip(DATA, umur):
    print("  " + d + "  " + b.isoformat() + " -> " + t.isoformat()
          + str(u).rjust(4) + " hari  dibuka ulang " + str(ulang) + "x")
print("  rata-rata umur cacat : " + format(sum(umur) / len(umur), "g")
      + " hari")
print("  cacat pernah dibuka ulang : "
      + str(sum(1 for x in DATA if x[3])) + "/" + str(len(DATA)))`
  },

  output: `--- 1. kelengkapan laporan ---
  DEF-01  lengkap
  DEF-02  kurang: langkah, diharapkan, lingkungan, priority

--- 2. severity (dampak) vs priority (urgensi) ---
  logo salah eja di halaman depan    sev rendah pri tinggi
  aplikasi crash di menu arsip 2019  sev kritis pri rendah
  pembayaran tercatat dua kali       sev kritis pri tinggi
  tooltip terpotong di layar 4K      sev rendah pri rendah

--- 3. dua skala dalam satu laporan -> satu skala ---
  major, S1, minor, S3, blocker, S2, S4
  -> kritis 2, tinggi 2, sedang 2, rendah 1

--- 4. memeriksa riwayat status ---
  DEF-01  7 transisi, sah
  DEF-03  3 transisi, TIDAK SAH: diperbaiki -> ditutup

--- 5. setelah DEF-01 diperbaiki di modul 'cari' ---
  uji konfirmasi : ulangi langkah DEF-01
                   -> apakah cacatnya hilang?
  uji regresi    : T-cari-01, T-cari-02, T-ekspor
                   -> apakah ada bagian lain yang ikut rusak?

--- 6. metrik cacat yang sudah ditutup ---
  DEF-01  2026-11-02 -> 2026-11-09   7 hari  dibuka ulang 1x
  DEF-03  2026-11-03 -> 2026-11-04   1 hari  dibuka ulang 0x
  DEF-04  2026-11-05 -> 2026-11-26  21 hari  dibuka ulang 2x
  DEF-05  2026-11-10 -> 2026-11-13   3 hari  dibuka ulang 0x
  rata-rata umur cacat : 8 hari
  cacat pernah dibuka ulang : 2/4`,

  proyek: [
    {
      nama: 'GTAVerse (proyek UKPL kelompok, Laravel 12)',
      isi: `Delapan cacat tercatat sejak September: 2 high, 4 medium, 2 low, dan semuanya berstatus **Resolved**, yang laporannya definisikan dengan tegas sebagai sudah diperbaiki di kode dan lulus uji regresi di salinan lokal. Laporan itu tidak menutupnya: halaman di situs produksi masih menunjukkan versi lama, jadi perbaikannya belum terpasang. Setiap cacat punya tes regresinya sendiri, dan rata-rata waktu perbaikannya 8,8 hari.

Dua pelajaran dari laporan pengujian berorientasi objek. Sebuah kegagalan harus dibuktikan dulu: TC-05 sempat gagal karena kesalahan di kode tes kelompok sendiri, bukan di aplikasinya. Dan tes yang menemukan cacat **dibiarkan tetap gagal** di repositori sampai cacatnya diperbaiki, supaya perbaikannya langsung terbukti oleh tes yang sama.

Langkah lanjutan: laporan OO memakai skala severity Critical/Major/Minor/Trivial, sedangkan laporan akhir memakai High/Medium/Low, dan DEF-01 serta DEF-03 yang sama-sama Minor menjadi Low dan Medium. Satu skala severity yang sama di semua laporan, dengan priority di kolom terpisah, menjaga makna riwayat cacat tidak berubah saat dipindahkan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyamakan severity dengan priority.',
      kenapa: 'Cacat yang parah belum tentu mendesak, dan sebaliknya. Menyamakannya membuat tim memperbaiki hal yang salah lebih dulu.',
      benar: 'Isi keduanya terpisah: severity oleh penguji dari dampaknya, priority oleh pemilik produk dari urgensinya.'
    },
    {
      salah: 'Menulis laporan tanpa langkah reproduksi, seperti DEF-02 di contoh kode.',
      kenapa: 'Pengembang tidak bisa memunculkan cacatnya, sehingga laporan ditolak atau terbengkalai.',
      benar: 'Tulis langkah bernomor, data uji, hasil diharapkan, hasil aktual, dan lingkungan, ditambah tangkapan layar atau log bila ada.'
    },
    {
      salah: 'Menutup cacat langsung setelah diperbaiki.',
      kenapa: 'Perbaikan bisa tidak tuntas. Tanpa uji konfirmasi, cacat yang masih ada tercatat sebagai selesai.',
      benar: 'Pindahkan ke "menunggu uji konfirmasi", dan biarkan penguji yang menutup atau membuka ulang.'
    },
    {
      salah: 'Menganggap uji konfirmasi sudah cukup setelah perbaikan.',
      kenapa: 'Perbaikan di satu tempat bisa merusak tempat lain yang memakai kode yang sama, seperti T-ekspor di contoh kode yang juga memakai modul cari.',
      benar: 'Jalankan juga uji regresi pada semua kasus uji yang menyentuh bagian yang diubah.'
    },
    {
      salah: 'Mencampur dua skala severity dalam satu proyek.',
      kenapa: 'Rekap dan metrik menjadi salah, dan anggota tim menafsirkan tingkat yang sama secara berbeda.',
      benar: 'Sepakati satu skala beserta definisinya di rencana uji, lalu petakan data lama ke skala itu.'
    },
    {
      salah: 'Membuat laporan baru untuk cacat yang sudah dilaporkan.',
      kenapa: 'Laporan ganda memecah diskusi, menggandakan hitungan cacat, dan membuang waktu pengembang.',
      benar: 'Cari dulu di pelacak isu. Bila sudah ada, tambahkan informasi baru ke laporan lama, dan tandai yang baru sebagai duplikat.'
    }
  ],

  analogi: `Bayangkan **bengkel motor**.

**Laporan cacat** adalah keluhan pelanggan. "Motornya rusak" tidak membantu. "Mesin mati saat berhenti di lampu merah setelah jalan 20 menit, sejak ganti oli minggu lalu" langsung memberi petunjuk.

**Severity** adalah seberapa berbahaya kerusakannya: rem blong jauh lebih parah daripada lampu sein redup. **Priority** adalah seberapa cepat harus dikerjakan: lampu sein redup bisa jadi prioritas tinggi kalau pemiliknya mau ujian SIM besok pagi.

**Uji konfirmasi** adalah mekanik mencoba motor di jalan setelah servis, memastikan mesin tidak mati lagi. **Uji regresi** adalah memastikan servis tadi tidak membuat lampu atau klakson ikut mati.

Mekanik yang langsung menyerahkan motor tanpa mencobanya adalah DEF-03: selesai di atas kertas, belum tentu di jalan.`,

  latihan: [
    'Sebutkan isi minimal sebuah laporan cacat menurut silabus ISTQB CTFL v4.0.',
    'Beri satu contoh cacat dengan severity tinggi tetapi priority rendah, dan satu contoh sebaliknya, dari aplikasi yang kamu pakai sehari-hari.',
    'Lengkapi laporan DEF-02 di contoh kode dengan isian yang masuk akal.',
    'Tambahkan status "duplikat" ke riwayat DEF-03 setelah "baru". Apakah riwayat itu sah menurut tabel transisi?',
    'Jelaskan perbedaan uji konfirmasi dan uji regresi, lalu tentukan keduanya bila perbaikan menyentuh modul login.',
    'Hitung rata-rata umur cacat di contoh kode tanpa DEF-04. Apa yang kamu simpulkan tentang DEF-04?',
    'Petakan skala severity proyek kelompokmu ke satu skala baku, lalu rekap ulang jumlah cacat per tingkat.',
    'Buat tabel transisi status untuk pelacak isu yang kamu pakai (misalnya kolom Trello), lalu periksa riwayat tiga cacat nyata dengan contoh kode.'
  ]
});

TOPICS.push({
  id: 'ukpl-oo',
  judul: 'Pengujian Berorientasi Objek: Pewarisan, Override & Uji Kontrak',
  kategori: 'ukpl',
  tag: ['OO testing', 'pengujian kelas', 'pewarisan', 'override', 'polimorfisme', 'uji kontrak', 'Liskov', 'Harrold McGregor'],
  ringkas: 'Kenapa metode warisan yang tidak disentuh sama sekali tetap bisa rusak di subkelas, dan bagaimana uji kontrak milik kelas induk menangkapnya.',

  fungsi: `**Menguji kelas dan hierarki pewarisan, bukan hanya fungsi satu per satu.**

Terpakai di:

- **Tugas pengujian berorientasi objek UKPL** — merancang uji untuk kelas, subkelas, dan interaksinya
- **Proyek Laravel atau Android** — model, controller, dan ViewModel adalah kelas yang saling mewarisi
- **Pemrograman Berorientasi Objek** — pewarisan dan polimorfisme membawa risiko pengujian tersendiri
- **Refactoring** — memecah kelas besar menjadi hierarki butuh jaring pengaman berupa uji

Konsep kelas, pewarisan, dan polimorfisme sudah dibahas di mata kuliah **PBO**. Di sini fokusnya cara mengujinya.`,

  feynman: {
    inti: `Bayangkan **resep keluarga** yang diwariskan ke empat anak. Setiap anak memakai resep yang sama, tetapi di dapurnya sendiri, dengan kompor dan bahan yang sedikit berbeda. Resep yang lulus diuji di dapur ibu belum tentu berhasil di dapur keempat anaknya.

Begitu pula pewarisan dalam kode. Metode milik kelas induk yang tidak disentuh sama sekali tetap bisa rusak di subkelas, karena subkelas mengubah keadaan atau metode lain yang dipakai metode itu. Karena itu tes milik kelas induk dijalankan ulang di **setiap** subkelas: itulah **uji kontrak**.

Objek juga punya **keadaan**. Artikel bisa berupa draf, terjadwal, atau terbit, dan setiap operasi harus diuji dari setiap keadaan yang mungkin, bukan hanya dari satu keadaan yang paling nyaman.`,
    istilah: [
      { awam: 'resep keluarga yang diwariskan', teknis: 'pewarisan, trait, kelas induk' },
      { awam: 'anak yang mengubah cara memasak', teknis: 'override' },
      { awam: 'mencoba resep di setiap dapur anak', teknis: 'uji kontrak / class hierarchy testing' },
      { awam: 'keadaan sebuah objek', teknis: 'state' },
      { awam: 'menguji dari setiap keadaan', teknis: 'behavior / state-based testing' },
      { awam: 'beberapa kelas yang bekerja bersama', teknis: 'cluster testing' },
      { awam: 'menamai tes per kelas yang diuji', teknis: 'pendekatan Berard' }
    ],
    uji: [
      'Kenapa metode warisan yang tidak diubah tetap perlu diuji ulang di subkelas?',
      'Apa yang bisa terlewat bila sebuah operasi hanya diuji dari satu state?',
      'Kenapa tes yang bergantung pada waktu sebaiknya membekukan jam?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menentukan metode mana yang perlu diuji ulang di subkelas, menulis uji kontrak yang diwarisi, dan menjelaskan kenapa override bisa merusak metode warisan.',
    alat: ['Proyek berorientasi objek (Python, PHP, Java, atau Kotlin)', 'Kerangka uji: pytest, unittest, PHPUnit, atau JUnit', 'Python 3'],
    langkah: [
      { judul: 'Petakan metode subkelas',
        isi: `Kelompokkan setiap metode subkelas menjadi tiga: **baru** (hanya ada di subkelas), **override** (mengganti metode induk), dan **warisan** (dipakai apa adanya dari induk).` },
      { judul: 'Uji lengkap metode baru',
        isi: `Metode baru belum pernah diuji sama sekali, jadi diperlakukan seperti kode baru: semua kelas ekuivalen dan nilai batasnya diuji.` },
      { judul: 'Uji ulang metode yang di-override',
        isi: `Metode override adalah kode baru dengan nama lama. Uji lamanya mungkin tidak lagi relevan, dan perlu ditambah uji untuk perilaku barunya.` },
      { judul: 'Cari metode warisan yang memanggil override',
        isi: `Metode warisan yang memanggil metode yang di-override perlu **diuji ulang interaksinya**, walaupun kodenya tidak berubah satu baris pun. Lingkungan tempat ia berjalan sudah berubah.` },
      { judul: 'Jalankan uji kontrak induk pada subkelas',
        isi: `Tulis uji perilaku induk sebagai **uji kontrak** yang bisa dijalankan pada kelas apa pun dalam hierarki. Subkelas yang benar harus lulus semua uji kontrak induknya.` },
      { judul: 'Uji urutan pemanggilan',
        isi: `Objek punya keadaan. Uji juga urutan pemanggilan yang sah dan tidak sah, misalnya menerbitkan dokumen yang sudah terbit, atau menghapus sebelum menyimpan.` }
    ],
    cek: [
      'Setiap metode subkelas dikelompokkan sebagai baru, override, atau warisan',
      'Metode warisan yang memanggil override ikut diuji ulang',
      'Uji kontrak induk dijalankan pada setiap subkelas',
      'Urutan pemanggilan yang mengubah keadaan objek ikut diuji'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kode yang tidak berubah, makna yang berubah',

  konsep: `
**Temuan klasik tentang pengujian pewarisan**

Harrold, McGregor, dan Fitzpatrick (1992) mengusulkan pengujian hierarki kelas secara bertahap, dengan memakai ulang uji kelas induk:

- atribut atau metode **baru** di subkelas diuji lengkap
- metode yang **didefinisikan ulang** (override) diuji ulang secara menyeluruh
- metode **warisan** yang tidak berubah tidak perlu diuji ulang seluruhnya, tetapi **interaksinya** dengan metode baru atau override tetap perlu diuji

**Prinsip substitusi Liskov**

Objek subkelas harus bisa menggantikan objek induk tanpa merusak program yang memakainya. Dalam praktik, subkelas tidak boleh:

- memperketat syarat masukan yang diterima induk
- melonggarkan janji keluaran induk
- mengubah arti nilai kembalian

Uji kontrak induk adalah cara memeriksa prinsip ini secara otomatis.

**Masalah khas pengujian OO**

| Masalah | Contoh |
|---|---|
| Override mengubah kontrak | metode mengembalikan daftar galat, padahal induk menjanjikan True/False |
| Keadaan objek | memanggil terbitkan() dua kali |
| Polimorfisme | kode yang benar untuk satu subkelas salah untuk subkelas lain |
| Enkapsulasi | atribut privat sulit diamati; uji lewat perilaku publik |
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# KONTRAK INDUK
#   siap_terbit() -> True  bila boleh terbit
#                    False bila belum
#
# OVERRIDE DI SUBKELAS
#   siap_terbit() -> []                 bila boleh terbit
#                    ["judul kosong"]   bila belum
#
# METODE WARISAN (tidak diubah)
#   if not self.siap_terbit(): return False
#
#   not []               -> True   -> menolak yang SIAP
#   not ["judul kosong"] -> False  -> menerbitkan yang BELUM
`,
      penjelasan: `
Pengembang subkelas \`Pengumuman\` ingin pesan galat yang lebih informatif, jadi ia mengubah \`siap_terbit()\` agar mengembalikan **daftar galat**. Ia menulis tiga uji untuk perilaku barunya, dan ketiganya lulus (bagian 2 keluaran).

Ia tidak menyentuh \`terbitkan()\` sama sekali. Tetapi \`terbitkan()\` warisan membaca hasil \`siap_terbit()\` dengan \`if not\`. Daftar kosong dibaca sebagai False, dan daftar berisi dibaca sebagai True. Akibatnya terbalik: pengumuman yang lengkap **ditolak**, dan pengumuman tanpa judul **diterbitkan** (bagian 4).

Uji milik subkelas tidak menangkapnya, karena uji itu hanya memeriksa \`siap_terbit()\` secara terpisah. Yang menangkapnya adalah **uji kontrak induk** yang dijalankan ulang pada subkelas: 4 dari 4 lulus untuk \`Dokumen\`, hanya 1 dari 4 untuk \`Pengumuman\` (bagian 3).

Bagian 1 memperlihatkan analisis yang menunjuk masalah ini sebelum uji dijalankan. Program membaca nama-nama yang dipanggil \`terbitkan()\` dan menemukan bahwa ia memanggil \`siap_terbit\`, metode yang di-override. Karena itu \`terbitkan()\` ditandai "uji ulang interaksi", sedangkan \`ringkasan()\` cukup memakai uji yang ada.
`
    }
  ],

  kode: {
    python: String.raw`# Pengujian berorientasi objek: pewarisan, override, uji kontrak.
# Python murni; kelas-kelas di bawah REKAAN.


class Dokumen:
    def __init__(self, judul, isi):
        self.judul, self.isi, self.status = judul, isi, "draf"

    def siap_terbit(self):
        """Kontrak: True bila boleh terbit, False bila belum."""
        return bool(self.judul) and bool(self.isi)

    def terbitkan(self):
        if not self.siap_terbit():
            return False
        self.status = "terbit"
        return True

    def ringkasan(self):
        return self.judul[:20]


class Pengumuman(Dokumen):
    def __init__(self, judul, isi, berakhir=None):
        super().__init__(judul, isi)
        self.berakhir = berakhir

    def siap_terbit(self):              # OVERRIDE: kini daftar galat
        galat = []
        if not self.judul:
            galat.append("judul kosong")
        if not self.berakhir:
            galat.append("tanggal berakhir kosong")
        return galat                    # [] berarti siap

    def kedaluwarsa(self, hari_ini):    # metode BARU
        return self.berakhir is not None and hari_ini > self.berakhir


# ---------- 1. Apa yang perlu diuji ulang di subkelas? ----------
print("--- 1. analisis metode Pengumuman ---")
for nama in ("siap_terbit", "kedaluwarsa", "terbitkan", "ringkasan"):
    milik_sub = nama in Pengumuman.__dict__
    milik_induk = nama in Dokumen.__dict__
    if milik_sub and milik_induk:
        jenis, aksi = "override", "uji ulang menyeluruh"
    elif milik_sub:
        jenis, aksi = "baru", "uji lengkap"
    else:
        dipanggil = Dokumen.__dict__[nama].__code__.co_names
        terkait = [n for n in dipanggil if n in Pengumuman.__dict__
                   and n in Dokumen.__dict__]
        jenis = "warisan"
        aksi = ("uji ulang interaksi (memanggil " + ", ".join(terkait)
                + ")") if terkait else "cukup uji yang ada"
    print("  " + nama.ljust(12) + jenis.ljust(9) + aksi)


# ---------- 2. Uji milik subkelas saja ----------
def uji_sub():
    p = Pengumuman("Libur", "Kampus tutup", "2026-12-31")
    q = Pengumuman("Libur", "Kampus tutup")
    return [("pengumuman lengkap: tanpa galat", p.siap_terbit() == []),
            ("tanpa tanggal: ada galat", q.siap_terbit() != []),
            ("kedaluwarsa setelah tanggal", p.kedaluwarsa("2027-01-01"))]


# ---------- 3. Uji kontrak induk, dijalankan pada setiap kelas ----------
def uji_kontrak(kelas, **tambahan):
    lengkap = kelas("Rapat", "Pukul 09.00", **tambahan)
    kosong = kelas("", "Pukul 09.00", **tambahan)
    awal = kelas("Rapat", "Pukul 09.00", **tambahan)
    hasil = [("status awal draf", awal.status == "draf"),
             ("dokumen lengkap bisa terbit", lengkap.terbitkan()),
             ("status menjadi terbit", lengkap.status == "terbit")]
    ditolak = kosong.terbitkan() is False
    hasil.append(("tanpa judul ditolak", ditolak))
    return hasil


def lapor(judul, hasil):
    lulus = sum(1 for _, ok in hasil if ok)
    print("  " + judul + ": " + str(lulus) + "/" + str(len(hasil)) + " lulus")
    for nama, ok in hasil:
        if not ok:
            print("    GAGAL  " + nama)


print("")
print("--- 2. uji yang ditulis pengembang subkelas ---")
lapor("Pengumuman (uji baru)", uji_sub())
print("")
print("--- 3. uji kontrak induk dijalankan ulang ---")
lapor("Dokumen   ", uji_kontrak(Dokumen))
lapor("Pengumuman", uji_kontrak(Pengumuman, berakhir="2026-12-31"))

# ---------- 4. Kenapa terbitkan() rusak ----------
p_ok = Pengumuman("Rapat", "Pukul 09.00", "2026-12-31")
p_salah = Pengumuman("", "Pukul 09.00", "2026-12-31")
print("")
print("--- 4. terbitkan() tidak berubah, tetapi maknanya berubah ---")
for nama, p, harap in (("lengkap", p_ok, True),
                       ("tanpa judul", p_salah, False)):
    r = p.siap_terbit()
    hasil = p.terbitkan()
    print("  " + nama.ljust(12) + "siap_terbit() = " + str(r))
    print("  " + " " * 12 + "bool = " + str(bool(r)).ljust(6)
          + "terbitkan() = " + str(hasil).ljust(6)
          + "(harusnya " + str(harap) + ")")`
  },

  output: `--- 1. analisis metode Pengumuman ---
  siap_terbit override uji ulang menyeluruh
  kedaluwarsa baru     uji lengkap
  terbitkan   warisan  uji ulang interaksi (memanggil siap_terbit)
  ringkasan   warisan  cukup uji yang ada

--- 2. uji yang ditulis pengembang subkelas ---
  Pengumuman (uji baru): 3/3 lulus

--- 3. uji kontrak induk dijalankan ulang ---
  Dokumen   : 4/4 lulus
  Pengumuman: 1/4 lulus
    GAGAL  dokumen lengkap bisa terbit
    GAGAL  status menjadi terbit
    GAGAL  tanpa judul ditolak

--- 4. terbitkan() tidak berubah, tetapi maknanya berubah ---
  lengkap     siap_terbit() = []
              bool = False terbitkan() = False (harusnya True)
  tanpa judul siap_terbit() = ['judul kosong']
              bool = True  terbitkan() = True  (harusnya False)`,

  proyek: [
    {
      nama: 'GTAVerse: pengujian berorientasi objek',
      isi: `Trait \`HasSlug\` dipakai empat kelas: Article, Category, Game, dan Character. Kasus TC-06 menjalankan tiga partisi yang sama di keempat kelas: tiga objek bernama sama harus mendapat slug \`vice-city-stories\`, \`-2\`, dan \`-3\`; slug manual harus dipertahankan; dan nama tanpa huruf atau angka seperti \`!!!\` harus mendapat slug acak 8 karakter. Keempat kelas menghasilkan pola yang sama persis, jadi kontraknya terbukti di setiap pewaris, bukan hanya di satu kelas.

Kelas yang punya state, yaitu Article dan Message, diuji dengan behavior testing, dan waktu dibekukan dengan \`Carbon::setTestNow\`. Hasil keseluruhannya 16 kasus uji: 13 lulus dan 3 cacat. Ketiganya soal **konsistensi aturan antarkelas**: pencarian, batas waktu terbit yang berbeda antara daftar dan detail, dan label "Coming Soon" yang diturunkan dari kolom status, bukan dari tanggal rilis.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Hanya menguji metode yang ditulis di subkelas.',
      kenapa: 'Metode warisan yang memanggil override bisa rusak tanpa diubah, seperti terbitkan() di contoh kode.',
      benar: 'Uji ulang metode warisan yang memanggil metode override, dan jalankan uji kontrak induk pada subkelas.'
    },
    {
      salah: 'Mengubah arti nilai kembalian saat override.',
      kenapa: 'Kode yang memakai kelas induk tetap membaca nilai dengan arti lama, sehingga perilakunya terbalik tanpa pesan galat.',
      benar: 'Pertahankan kontrak induk. Bila butuh informasi tambahan, tambahkan metode baru, misalnya daftar_galat(), dan biarkan siap_terbit() tetap mengembalikan True/False.'
    },
    {
      salah: 'Menyalin uji induk ke setiap subkelas secara manual.',
      kenapa: 'Salinan cepat tertinggal ketika uji induk diperbarui, dan subkelas baru sering lupa diberi salinan.',
      benar: 'Tulis uji kontrak sekali sebagai fungsi atau kelas uji berparameter, lalu jalankan untuk setiap kelas dalam hierarki.'
    },
    {
      salah: 'Mengabaikan keadaan objek.',
      kenapa: 'Metode yang benar saat dipanggil sekali bisa salah saat dipanggil dua kali atau dalam urutan lain.',
      benar: 'Uji urutan pemanggilan yang mengubah keadaan, termasuk urutan yang seharusnya ditolak.'
    },
    {
      salah: 'Membuka atribut privat hanya supaya bisa diuji.',
      kenapa: 'Enkapsulasi rusak, dan uji menjadi terikat pada detail implementasi yang bisa berubah.',
      benar: 'Uji lewat perilaku publik. Bila sebuah kelas terlalu sulit diuji dari luar, itu tanda desainnya perlu dipecah.'
    }
  ],

  analogi: `Bayangkan **resep keluarga** yang diturunkan ke anak.

Resep induk menulis: "masukkan gula **satu sendok** bila adonan terlalu asam". Anak memodifikasi satu langkah: ia mengganti alat ukurnya dengan gelas, karena menurutnya lebih praktis. Langkah lain tidak ia ubah.

Langkah "masukkan gula" tetap tertulis sama persis, tetapi sekarang "satu" berarti satu gelas. Kuenya rusak, padahal langkah itu tidak disentuh.

Mencicipi hasil langkah yang diubah saja (**uji subkelas**) tidak akan menemukan masalahnya, karena gelasnya memang berfungsi sebagai alat ukur. Yang menemukannya adalah memanggang kue lengkap dan membandingkannya dengan kue buatan orang tua (**uji kontrak induk**).`,

  latihan: [
    'Kelompokkan metode sebuah subkelas di proyekmu menjadi baru, override, dan warisan.',
    'Jelaskan dengan kata-katamu sendiri kenapa terbitkan() rusak walaupun kodenya tidak berubah.',
    'Perbaiki kelas Pengumuman di contoh kode supaya lulus semua uji kontrak, tanpa kehilangan daftar galatnya.',
    'Tambahkan uji kontrak "dokumen yang sudah terbit tidak bisa diterbitkan ulang". Apakah Dokumen lulus? Bagaimana memperbaikinya?',
    'Sebutkan tiga hal yang tidak boleh dilakukan subkelas menurut prinsip substitusi Liskov.',
    'Buat subkelas ketiga, Berita, yang meng-override ringkasan(). Metode mana yang perlu diuji ulang?',
    'Ubah uji_kontrak di contoh kode menjadi uji pytest berparameter yang dijalankan untuk setiap kelas.',
    'Cari satu tempat di proyek Laravel atau Android-mu yang memakai pewarisan, lalu tulis satu uji kontrak untuknya.'
  ]
});
