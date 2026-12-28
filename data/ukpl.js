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
  ],
  kunci: [
    {
      petunjuk: 'Yang satu tentang membuat, yang satu tentang memeriksa. Kapan masing-masing dimulai?',
      jawab: `**SDLC** adalah siklus hidup pengembangan: dari kebutuhan, rancangan, kode, uji, sampai pemeliharaan. Pengujian hanya salah satu tahapnya.

**STLC** adalah siklus hidup pengujian itu sendiri: analisis, perencanaan, perancangan kasus, penyiapan lingkungan, pelaksanaan, penutupan. Ia berjalan **sejajar** dengan SDLC.

Akibat praktisnya:

- Perencanaan dan kasus uji sudah dikerjakan sebelum kode ada.
- Kebutuhan yang kabur ketahuan lebih awal, karena tidak bisa dibuatkan kasus ujinya.
- Kalau pembuatan kode terlambat, yang terpotong bukan seluruh pengujiannya. Persiapannya sudah selesai.
- "Selesai" punya syarat keluar yang disepakati, bukan sekadar waktunya habis.`
    },
    {
      petunjuk: 'Tiga tahap pertama menyiapkan di atas kertas. Tiga berikutnya menyiapkan tempat, menjalankan, dan menutup.',
      jawab: `| Tahap | Yang dihasilkan |
|---|---|
| Analisis kebutuhan uji | daftar yang diuji dan yang tidak |
| Perencanaan | Test Plan |
| Perancangan kasus uji | Test Case dan data uji |
| Penyiapan lingkungan | lingkungan siap pakai, hasil uji asap |
| Pelaksanaan | log hasil dan laporan cacat |
| Penutupan | Test Report |

Tidak semua tahap punya dokumen resmi. Analisis dan penyiapan lingkungan sering hanya berupa daftar periksa.`
    },
    {
      petunjuk: 'Kaki kiri huruf V menurun dari kebutuhan ke rancangan rinci. Kaki kanannya naik dari uji unit.',
      jawab: `**V-Model** memasangkan setiap tahap pembangunan dengan satu tingkat pengujian. Kasus uji tingkat itu disusun **bersamaan** dengan dokumennya.

| Dokumen | Pengujian |
|---|---|
| Kebutuhan pengguna | acceptance testing |
| Spesifikasi sistem | system testing |
| Perancangan arsitektur | integration testing |
| Perancangan rinci | unit testing |

Yang dibuat paling awal (kebutuhan) justru diuji paling akhir. Karena itu kesalahan di kebutuhan paling lama tersembunyi, kecuali kasus ujinya disusun sejak awal.`
    },
    {
      petunjuk: 'Dua tentang batas pengujian, tiga tentang di mana dan kapan menguji, dua tentang konteks.',
      jawab: `1. **Pengujian menunjukkan adanya cacat**: lulus semua tidak membuktikan bebas cacat.
2. **Pengujian menyeluruh mustahil**: kombinasinya terlalu banyak, jadi harus memilih.
3. **Uji sedini mungkin**: lebih murah diperbaiki.
4. **Cacat mengelompok**: sebagian kecil modul memuat sebagian besar cacat.
5. **Paradoks pestisida**: kasus uji yang sama lama-lama tidak menemukan cacat baru.
6. **Bergantung konteks**: aplikasi bank dan permainan diuji dengan cara berbeda.
7. **Ketiadaan cacat itu menyesatkan**: sistem tanpa bug yang tidak dibutuhkan tetap gagal.`
    },
    {
      petunjuk: 'Lihat tabel modul di contoh kode: berapa persen cacat ada di dua modul teratas?',
      jawab: `Cacat tidak tersebar merata. Di contoh kode, Pembayaran dan Autentikasi memuat 68 dari 75 cacat, atau **91 persen**, padahal barisnya hanya **50 persen** dari seluruh kode.

Penyebabnya masuk akal: modul itu lebih rumit, lebih sering diubah, atau dikerjakan terburu-buru. Sebab yang sama masih ada setelah satu cacatnya diperbaiki.

**Akibatnya bagi pembagian usaha**

- Beri waktu lebih banyak ke modul yang rumit, sering berubah, atau dulu banyak cacatnya.
- Modul lain tetap diuji, tetapi cukup kasus dasarnya.
- Perbarui datanya setiap rilis, karena tempat berkumpulnya bisa berpindah.`
    },
    {
      petunjuk: 'Kasus lama berhenti menemukan yang baru. Tetapi apakah ia berhenti berguna?',
      jawab: `Kasus uji yang sama hanya bisa menangkap cacat yang memang dijangkaunya. Setelah semuanya diperbaiki, menjalankannya lagi tidak menemukan apa pun yang baru, seperti hama yang sudah kebal.

Kasus lama **tidak dihapus**, karena tugasnya berganti: dari mencari cacat baru menjadi penjaga **regresi**. Kalau suatu perubahan menghidupkan kembali cacat lama, kasus itulah yang menangkapnya.

Yang dilakukan adalah **menambah**: data uji baru, urutan langkah yang berbeda, dan kasus dari cacat yang baru dilaporkan.`
    },
    {
      petunjuk: 'Urutannya: orang, kode, lalu perilaku yang terlihat.',
      jawab: `Contoh satu rantai pada aplikasi parkir:

1. **Error**: programmer mengira parkir tepat 60 menit sudah masuk jam kedua.
2. **Defect**: ia menulis \`if menit >= 60\`, padahal seharusnya \`if menit > 60\`.
3. **Failure**: pengendara yang parkir tepat 60 menit ditagih dua jam.

Pengendara yang parkir 45 menit tidak merasakan apa pun. Cacatnya tetap ada, hanya belum menimbulkan kegagalan.`
    },
    {
      petunjuk: 'Bayangkan kamu mengisi kolom itu sambil melihat layar hasilnya.',
      jawab: `Hasil yang diharapkan harus berasal dari **spesifikasi**, bukan dari program. Kalau ditulis lebih dulu, ia menjadi pembanding yang bebas dari pengaruh hasil sebenarnya.

Kalau ditulis sesudahnya, orang cenderung menyalin yang muncul di layar lalu menandainya lulus. Ujinya tidak mungkin gagal, termasuk saat programnya salah.

Contoh: diskon seharusnya 10 persen, tetapi program menghitung 12 persen. Kalau kamu menunggu hasilnya dulu, angka 24.000 terlihat wajar untuk belanja 200.000. Kalau kamu sudah menulis 20.000, selisihnya langsung ketahuan.`
    },
    {
      petunjuk: 'Hasil yang diharapkan sebaiknya mencakup yang terlihat di layar dan yang berubah di basis data.',
      jawab: `| Kolom | Isi |
|---|---|
| ID | TC-DAFTAR-003 |
| Modul | Pendaftaran akun |
| Judul | Menolak email yang sudah terdaftar |
| Prasyarat | Akun dengan email ani@contoh.test sudah ada dan aktif |
| Langkah | 1) buka halaman daftar, 2) isi nama, email, dan sandi, 3) tekan Daftar |
| Data uji | nama Ani, email ANI@contoh.test, sandi 12 karakter |
| Hasil diharapkan | pesan "Email sudah terdaftar" tampil, isian nama tetap ada, jumlah akun tidak bertambah |
| Hasil sebenarnya | (diisi setelah dijalankan) |
| Status | (lulus atau gagal) |

Emailnya sengaja memakai huruf besar. Kasus ini sekaligus memeriksa apakah sistem menganggap ANI dan ani sebagai alamat yang sama.`
    }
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
  ],
  kunci: [
    {
      petunjuk: 'Tiga syarat ya atau tidak, jadi 2 × 2 × 2 = 8 baris. Kata kuncinya "atau".',
      bahasa: 'python',
      kode: `from itertools import product

print(f"{'total > 300rb':<15}{'langganan':<11}{'kupon':<7}ongkir")
bayar = 0
for total, langganan, kupon in product([True, False], repeat=3):
    gratis = total or langganan or kupon
    bayar += not gratis
    print("".join(("ya" if x else "tidak").ljust(n) for x, n in ((total, 15), (langganan, 11), (kupon, 7))) + ("gratis" if gratis else "BAYAR"))
print("baris yang membayar:", bayar)`,
      keluaran: `total > 300rb  langganan  kupon  ongkir
ya             ya         ya     gratis
ya             ya         tidak  gratis
ya             tidak      ya     gratis
ya             tidak      tidak  gratis
tidak          ya         ya     gratis
tidak          ya         tidak  gratis
tidak          tidak      ya     gratis
tidak          tidak      tidak  BAYAR
baris yang membayar: 1`,
      catatan: `Hanya baris terakhir yang membayar. Dengan *don't care*, delapan baris bisa diringkas menjadi empat: total di atas 300 ribu (yang lain bebas), langganan, kupon, dan tidak ketiganya.

Tabel ini juga memunculkan pertanyaan untuk pemilik aturannya: bagaimana kalau totalnya **tepat** 300 ribu? Kalau ongkirnya sudah gratis karena langganan, apakah kuponnya tetap terpakai?`
    },
    {
      petunjuk: 'Mulai dari keadaan menunggu kartu. Tanyakan: di keadaan ini, tombol apa yang seharusnya tidak berpengaruh?',
      jawab: `| Keadaan | Kejadian | Keadaan berikutnya |
|---|---|---|
| Menunggu kartu | kartu masuk | Menunggu PIN |
| Menunggu PIN | PIN benar | Menu |
| Menunggu PIN | PIN salah, ke-1 atau ke-2 | Menunggu PIN |
| Menunggu PIN | PIN salah, ke-3 | Kartu ditahan |
| Menu | pilih tarik tunai, saldo cukup | Mengeluarkan uang |
| Menu | batal | Mengeluarkan kartu |
| Mengeluarkan uang | uang diambil | Mengeluarkan kartu |
| Mengeluarkan kartu | kartu diambil | Menunggu kartu |

**Tiga perpindahan tidak sah yang wajib diuji**

1. Memilih tarik tunai saat masih Menunggu PIN. Uangnya tidak boleh keluar.
2. Mencoba PIN keempat setelah kartu ditahan. Harus ditolak, walaupun PIN-nya benar.
3. Menekan tarik tunai lagi saat uang sedang dikeluarkan. Saldo tidak boleh terpotong dua kali.`
    },
    {
      petunjuk: 'Setiap titik keputusan menambah satu. Mulailah dari satu, bukan nol.',
      jawab: `Titik keputusannya: if pertama (1), if kedua (1), dan for (1). Jumlahnya 3.

V(G) = 3 + 1 = **4**

**Bersarang atau tidak, hasilnya sama.** Rumus ini hanya menghitung banyaknya keputusan, bukan kedalamannya. Padahal yang bersarang lebih sulit dibaca. Itu salah satu keterbatasan V(G).

Kalau salah satu if punya \`and\` di dalamnya, tambahkan satu lagi.`
    },
    {
      petunjuk: `Apa yang dilakukan program setelah syarat pertama dalam \`and\` ternyata salah?`,
      jawab: `\`a and b\` bekerja seperti dua if: periksa a, dan hanya kalau benar, periksa b. Jadi ada dua tempat alurnya bisa berbelok, walaupun ditulis dalam satu baris. Hal yang sama berlaku untuk \`or\`.

Untuk \`if a and b and c and d\`: satu if ditambah tiga \`and\`, yaitu 4 titik keputusan.

V(G) = 4 + 1 = **5**

Lima kasus ujinya: semua benar, lalu gagal di syarat pertama, kedua, ketiga, dan keempat.`
    },
    {
      petunjuk: 'Yang satu bergantung pada nilai masukan, yang lain bergantung pada bentuk kodenya.',
      jawab: `**Kombinasi masukan** adalah banyaknya nilai yang bisa diberikan. **Jalur bebas linier** adalah banyaknya jalur dasar di dalam kode, yang masing-masing membawa setidaknya satu sisi baru.

Contoh: fungsi dengan dua if terpisah, yang menerima a dan b masing-masing dari -100 sampai 100.

- Kombinasi masukan: 201 × 201 = **40.401**
- Jalur yang mungkin: 2 × 2 = **4**
- Jalur bebas linier: V(G) = 2 + 1 = **3**

Dari tiga jalur itu, jalur keempat bisa disusun dengan menggabungkan yang sudah ada. Jadi 40.401 kemungkinan bisa diringkas menjadi 3 kasus dasar. Tetap tambahkan uji batas, misalnya a = 0, karena basis path tidak memilihkan nilainya.`
    },
    {
      petunjuk: 'Satu kasus untuk semua syarat terpenuhi, lalu satu kasus gagal untuk setiap syarat.',
      jawab: `| Usia | KTP | Diblokir | Harapan | Cabang yang disentuh |
|---|---|---|---|---|
| 17 | ya | tidak | boleh | semua syarat benar |
| 16 | ya | tidak | tidak boleh | berhenti di syarat usia |
| 17 | tidak | tidak | tidak boleh | usia lolos, berhenti di KTP |
| 17 | ya | ya | tidak boleh | usia dan KTP lolos, berhenti di blokir |

Usianya sengaja 17 dan 16, bukan 20 dan 15 seperti di contoh. Dengan begitu, empat kasus yang sama sekaligus menguji batasnya. Kalau ada yang menulis \`usia > 17\`, baris pertama langsung gagal.`
    },
    {
      petunjuk: 'Penguji tahu sebagian isinya, misalnya skema basis data, tetapi tidak membaca semua kodenya.',
      jawab: `**Grey box testing** adalah pengujian dengan pengetahuan sebagian tentang bagian dalam sistem.

- **Matrix testing**: mendaftar variabel yang dipakai modul beserta risikonya. Yang ditemukan: variabel yang diisi tetapi tidak pernah dibaca, dan variabel yang dibaca sebelum diisi.
- **Pattern testing**: menelaah cacat yang pernah terjadi, lalu mencari pola yang sama di tempat lain. Yang ditemukan: kesalahan yang berulang di modul yang ditulis dengan cara serupa.

Contoh gunanya: tahu bahwa kolom judul di basis data hanya memuat 255 karakter membuatmu langsung menguji 255 dan 256.`
    },
    {
      petunjuk: 'Kalau satu orang lupa memeriksa panjang masukan di tiga formulir, bagaimana dengan formulir keempat?',
      jawab: `Cacat mengelompok karena **penyebabnya** sama: orang yang sama, kebiasaan yang sama, atau potongan kode yang disalin. Jadi satu cacat bukan kejadian yang berdiri sendiri. Ia petunjuk tentang tempat lain.

Pattern testing memakai petunjuk itu. Kalau Login, Pendaftaran, dan Profil sama-sama tidak memeriksa panjang masukan, maka Ulasan dan Alamat sebaiknya diuji dengan masukan panjang lebih dulu.

Batasnya: cara ini hanya menemukan jenis cacat yang **sudah pernah** terjadi. Cacat jenis baru tetap butuh teknik lain.`
    }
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
  ],
  kunci: [
    {
      petunjuk: 'Pikirkan ongkos menulis dan merawat skripnya, lalu pikirkan apa yang tidak bisa dinilai mesin.',
      jawab: `1. **Jarang dijalankan**, misalnya laporan tahunan. Waktu menulis skripnya tidak pernah kembali.
2. **Fiturnya masih sering berubah**. Skripnya harus ditulis ulang setiap minggu.
3. **Menilai tampilan dan rasa**. Mesin tidak tahu bahwa sebuah halaman membingungkan.
4. **Exploratory testing**. Kekuatannya justru pada penguji yang mengikuti rasa curiganya.`
    },
    {
      petunjuk: 'Bandingkan biaya sekali menulis dengan biaya manual dikali banyaknya dijalankan. Samakan satuannya.',
      jawab: `Otomatisasi layak kalau **biaya skrip < biaya manual × berapa kali dijalankan**.

- Biaya skrip: 2 jam = 120 menit
- Biaya manual: 10 × 30 = **300 menit**

120 < 300, jadi **layak**. Hematnya 180 menit.

Titik impasnya 120 / 10 = 12 kali. Mulai dijalankan ke-13, skripnya sudah menguntungkan. Kalau merawat skripnya butuh 5 menit setiap kali, biayanya menjadi 120 + 150 = 270 menit. Masih layak, tetapi hampir impas. Biaya merawat inilah yang sering dilupakan.`
    },
    {
      petunjuk: 'Dari bawah ke atas: jumlahnya makin sedikit. Lalu apa yang terjadi pada kecepatannya?',
      jawab: `| Lapisan | Jumlah | Kecepatan | Kerapuhan | Menunjuk penyebab |
|---|---|---|---|---|
| Unit (bawah) | paling banyak | milidetik | rendah | tepat, sampai nama fungsinya |
| Integrasi (tengah) | sedang | puluhan sampai ratusan milidetik | sedang | menunjuk hubungan antarmodul |
| End-to-end (atas) | paling sedikit | detik | tinggi | kabur, hanya tahu alurnya gagal |

Lapisan atas tetap dibutuhkan, karena hanya ia yang membuktikan seluruh alurnya tersambung. Cukup untuk alur terpenting saja.`
    },
    {
      petunjuk: 'Balikkan piramidanya. Apa akibatnya kalau sebagian besar uji berjalan lewat layar?',
      jawab: `**Ice cream cone** adalah susunan terbalik: banyak uji lewat antarmuka, sedikit uji unit.

1. **Lambat**: di contoh kode, 880 uji yang sama jumlahnya butuh sekitar 94 menit, dibanding sekitar 5 menit dalam bentuk piramida. Orang berhenti menjalankannya.
2. **Rapuh**: satu tombol berganti nama, puluhan uji gagal padahal logikanya benar.
3. **Tidak menunjuk**: "checkout gagal" bisa disebabkan basis data, jaringan, tampilan, atau perhitungan.

Gabungan nomor 2 dan 3 paling merusak: tim mulai mengabaikan uji yang merah.`
    },
    {
      petunjuk: 'Warna lampu: merah, hijau, lalu rapikan.',
      jawab: `1. **Merah**: tulis uji untuk perilaku yang belum ada, dan pastikan gagal.
2. **Hijau**: tulis kode secukupnya sampai lulus.
3. **Perbaiki**: rapikan kodenya, dan ujinya tetap hijau.

Manfaat yang lebih besar adalah **rancangannya**. Saat menulis uji lebih dulu, kamu menjadi pemakai pertama fungsi itu. Kamu memilih nama, urutan argumen, dan hasil yang enak dipakai, sebelum terikat pada cara membuatnya.

Kode yang sulit diuji juga langsung terasa, jadi ketergantungannya diperbaiki selagi masih kecil. Selain itu, hasil yang diharapkan tidak mungkin disalin dari program, karena programnya belum ada.`
    },
    {
      petunjuk: 'Pilih satu perilaku saja untuk satu skenario. Bagian Then harus bisa diperiksa.',
      jawab: `**Skenario: tautan reset yang kedaluwarsa ditolak**

- **Given** pengguna dengan email ani@contoh.test terdaftar
- **And** ia meminta tautan reset kata sandi 61 menit yang lalu
- **And** masa berlaku tautan adalah 60 menit
- **When** ia membuka tautan itu dan mengirim kata sandi baru
- **Then** sistem menampilkan "Tautan sudah kedaluwarsa"
- **And** kata sandi lamanya masih bisa dipakai untuk masuk
- **And** tersedia tombol untuk meminta tautan baru

Baris "kata sandi lamanya masih bisa dipakai" penting. Tanpa itu, sistem yang menampilkan pesan benar tetapi tetap mengganti sandinya akan dianggap lulus.`
    },
    {
      petunjuk: 'Bagi jumlah cacat dengan ribuan baris, bukan dengan jumlah barisnya langsung.',
      jawab: `- Modul besar: 12 / 2,5 = **4,8 cacat per 1000 baris**
- Modul kecil: 9 / 0,4 = **22,5 cacat per 1000 baris**

Modul kecil cacatnya lebih sedikit, tetapi kepadatannya hampir **5 kali lipat**. Ia yang lebih perlu ditinjau ulang.

Hati-hati menyimpulkan. Kepadatan tinggi bisa juga berarti modul itu diuji lebih teliti. Bandingkan juga usaha pengujiannya.`
    },
    {
      petunjuk: 'Bagi yang ditemukan sebelum rilis dengan jumlah semuanya, sebelum dan sesudah.',
      jawab: `DRE = 180 / (180 + 12) × 100% = 180 / 192 = **93,75%**

Angka ini bisa berubah karena pembaginya memuat cacat **setelah** rilis, dan pengguna masih bisa menemukan yang baru. Kalau tiga bulan kemudian jumlahnya menjadi 30, DRE turun menjadi 180 / 210 = 85,7%.

Karena itu sebutkan selalu jangka waktunya, misalnya "DRE 90 hari setelah rilis". Membandingkan rilis berumur seminggu dengan rilis berumur setahun tidak adil.`
    },
    {
      petunjuk: 'Cakupan mencatat baris yang dijalankan. Apakah ia tahu hasilnya dibandingkan dengan sesuatu?',
      bahasa: 'python',
      kode: `def ongkir(berat):
    if berat > 10:
        return berat * 1000        # SALAH: seharusnya 2000 per kg
    return 10_000

def uji_tanpa_periksa():
    ongkir(5)                      # menyentuh cabang kedua
    ongkir(20)                     # menyentuh cabang pertama
    return True

def uji_dengan_periksa():
    return ongkir(5) == 10_000 and ongkir(20) == 40_000

print("cakupan 100%, tanpa pemeriksaan :", "LULUS" if uji_tanpa_periksa() else "GAGAL")
print("cakupan 100%, dengan pemeriksaan:", "LULUS" if uji_dengan_periksa() else "GAGAL")`,
      keluaran: `cakupan 100%, tanpa pemeriksaan : LULUS
cakupan 100%, dengan pemeriksaan: GAGAL`,
      catatan: `Kedua uji menjalankan baris yang sama, jadi cakupannya sama. Hanya yang kedua yang menemukan cacatnya.

Ada batas lain. Cakupan tidak bisa menunjukkan kode yang **belum ditulis**. Kalau pemeriksaan berat negatif terlupa, semua baris yang ada tetap bisa tercakup 100 persen.`
    },
    {
      petunjuk: 'Apa yang dilakukan orang yang bonusnya bergantung pada satu angka?',
      jawab: `**Hukum Goodhart**: ketika sebuah ukuran dijadikan sasaran, ia berhenti menjadi ukuran yang baik. Orang mengejar angkanya, bukan hal yang diwakilinya.

1. **Cakupan minimal 90 persen**: muncul uji yang menjalankan banyak baris tanpa memeriksa apa pun.
2. **Jumlah cacat yang ditemukan setiap penguji**: satu cacat dipecah menjadi lima laporan, dan salah ketik dilaporkan satu per satu. Cacat yang sulit dicari malah dihindari.

Cara menguranginya: pakai beberapa ukuran yang saling mengimbangi, lihat arahnya, dan jangan mengaitkannya langsung dengan penilaian orang.`
    }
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
  ],
  kunci: [
    {
      petunjuk: 'Pilih formulir yang kamu kenal, hitung nilai yang mungkin untuk tiap kolom, lalu kalikan.',
      jawab: `Contoh formulir pemesanan tiket:

- Umur 0 sampai 120: 121 nilai
- Kota asal dan tujuan dari 40 kota, tidak boleh sama: 40 × 39 = 1.560
- Tanggal dalam 90 hari: 90
- Kelas: 3

121 × 1.560 × 90 × 3 = **50.965.200 kombinasi**

Dengan satu uji per detik tanpa henti, butuh sekitar 590 hari. Itu pun belum menghitung masukan yang tidak sah, urutan pengisian, dan nama penumpang yang kemungkinannya jauh lebih banyak.

Jadi pertanyaannya selalu: kasus mana yang paling mungkin menemukan cacat?`
    },
    {
      petunjuk: 'Untuk setiap kolom, tanyakan: kelompok nilai mana yang diperlakukan sama oleh program?',
      jawab: `| Kolom | Kelas | Sah | Wakil |
|---|---|---|---|
| Nama (1–100 huruf) | kosong | tidak | (kosong) |
| Nama | 1–100 | ya | Ani |
| Nama | lebih dari 100 | tidak | 150 huruf |
| Umur (17–60) | di bawah 17 | tidak | 10 |
| Umur | 17–60 | ya | 30 |
| Umur | di atas 60 | tidak | 75 |
| Umur | bukan angka | tidak | tiga puluh |
| Sandi (8–64) | kurang dari 8 | tidak | abc |
| Sandi | 8–64 | ya | 12 karakter |
| Sandi | lebih dari 64 | tidak | 80 karakter |

Ada 3 kelas sah dan 7 tidak sah. Kelas sah bisa digabung dalam **satu** kasus. Kelas tidak sah diuji **satu per satu**. Kalau dua kesalahan digabung, kamu tidak tahu mana yang sebenarnya ditolak. Jadi jumlahnya 1 + 7 = **8 kasus**.`
    },
    {
      petunjuk: 'Untuk setiap batas, uji nilai di bawahnya, tepat di batasnya, dan di atasnya. Lalu buang yang kembar.',
      jawab: `Memakai kelas dari jawaban nomor 2:

- **Nama**: batas 1 dan 100, jadi 0, 1, 2, 99, 100, 101 huruf
- **Umur**: batas 17 dan 60, jadi 16, 17, 18, 59, 60, 61
- **Sandi**: batas 8 dan 64, jadi 7, 8, 9, 63, 64, 65

Ada **18 nilai batas**. Nama 0 huruf sudah ada sebagai kelas kosong, jadi tambahannya 17. Totalnya 8 + 17 = **25 kasus**.

Bisa dihemat dengan menggabungkan nilai yang sah: nama 1 huruf, umur 17, dan sandi 8 karakter dalam satu kasus. Batas yang tidak sah tetap diuji satu per satu.`
    },
    {
      petunjuk: `Buat cacatnya hanya salah satu tanda: \`>\` yang seharusnya \`>=\`, atau sebaliknya.`,
      bahasa: 'python',
      kode: `def ongkir(berat):                 # aturan: 1-5 kg 10rb, 6-20 kg 25rb, 21-50 kg 60rb
    if berat < 1 or berat > 50: return "ditolak"
    if berat <= 5: return 10
    if berat < 20: return 25       # CACAT: seharusnya <= 20
    return 60

def periksa(nama, kasus):
    gagal = [(b, h, ongkir(b)) for b, h in kasus if ongkir(b) != h]
    print(f"{nama}: {len(kasus)} kasus, {len(gagal)} gagal")
    for b, h, r in gagal: print(f"  berat {b}: harapan {h}, hasil {r}")

periksa("EP ", [(-3, "ditolak"), (3, 10), (12, 25), (35, 60), (80, "ditolak")])
periksa("BVA", [(0, "ditolak"), (1, 10), (2, 10), (4, 10), (5, 10), (6, 25), (7, 25), (19, 25), (20, 25),
                (21, 60), (22, 60), (49, 60), (50, 60), (51, "ditolak")])`,
      keluaran: `EP : 5 kasus, 0 gagal
BVA: 14 kasus, 1 gagal
  berat 20: harapan 25, hasil 60`,
      catatan: 'Lima wakil kelas semuanya lulus karena berada di tengah. Cacatnya hanya muncul di satu nilai, yaitu 20.'
    },
    {
      petunjuk: 'Ada berapa bilangan bulat dari 0 sampai 1000? Bukan 1000.',
      jawab: `Ada 1001 bilangan, jadi peluang satu uji acak mengenai **satu** nilai batas tertentu adalah 1/1001 ≈ **0,1 persen**.

Dengan 1000 uji acak pun, peluang nilai itu tersentuh setidaknya sekali hanya 1 − (1000/1001)^1000 ≈ **63 persen**.

Uji batas untuk jangkauan itu cukup **6 kasus**: -1, 0, 1, 999, 1000, 1001. Enam kasus yang pasti mengenai, dibanding seribu yang mungkin meleset.`
    },
    {
      petunjuk: 'Tulis dulu aturannya persis seperti di pengumuman, lalu cari kombinasi yang tidak disebut.',
      jawab: `Aturan di pengumuman toko: "Anggota mendapat 10%. Belanja di atas 500 ribu mendapat 5%. Hari ulang tahun mendapat 15%."

| Anggota | Di atas 500rb | Ulang tahun | Diskon |
|---|---|---|---|
| ya | ya | ya | **belum ditetapkan** |
| ya | ya | tidak | **belum ditetapkan** |
| ya | tidak | ya | **belum ditetapkan** |
| ya | tidak | tidak | 10% |
| tidak | ya | ya | **belum ditetapkan** |
| tidak | ya | tidak | 5% |
| tidak | tidak | ya | 15% |
| tidak | tidak | tidak | 0% |

Empat dari delapan baris belum punya jawaban. Apakah diskonnya dijumlahkan, atau diambil yang terbesar? Programmer akan memilih sendiri kalau tidak ditanya.

Tanyakan ke pemilik aturannya **sebelum** menulis kode. Itu temuan di spesifikasi, bukan bug.`
    },
    {
      petunjuk: 'Daftar dulu keadaannya, lalu untuk tiap keadaan tanyakan aksi apa yang harus ditolak.',
      jawab: `Perpindahan yang sah:

- baru → dibayar, atau baru → dibatalkan
- dibayar → dikirim, atau dibayar → dibatalkan
- dikirim → selesai, atau dikirim → dikembalikan

**Uji penolakannya**

| Keadaan awal | Aksi | Yang diperiksa |
|---|---|---|
| baru | kirim | ditolak, status tetap baru, stok tidak berkurang |
| dibayar | bayar lagi | ditolak, tagihan tidak terpotong dua kali |
| dikirim | batal | ditolak, uang tidak dikembalikan |
| selesai | batal | ditolak, status tetap selesai |
| dibatalkan | bayar | ditolak, tidak ada tagihan baru |

Jangan berhenti di pesan galatnya. Periksa juga bahwa **data tidak berubah**. Kirim permintaannya langsung ke server, karena tombol yang disembunyikan belum tentu berarti aksinya ditolak.`
    },
    {
      petunjuk: 'Ikuti satu orang dengan satu tujuan dari awal sampai selesai. Perhatikan data yang dibawa antarlayar.',
      jawab: `**Use case: anggota meminjam buku**

1. Cari judul, buka detail. Stok tertulis 1.
2. Tekan Pinjam, pilih lama 7 hari.
3. Periksa halaman konfirmasi. Judul dan tanggal kembalinya harus sama dengan yang dipilih.
4. Konfirmasi, lalu buka Pinjaman Saya. Bukunya ada di sana.
5. Kembali ke pencarian. Stok sekarang tertulis 0, dan tombol Pinjam mati.

**Alur alternatif**: anggota lain meminjam buku terakhir di antara langkah 2 dan 4. Sistem harus menolak dengan pesan jelas.

Yang hanya ditemukan cara ini adalah cacat **di antara** langkah: lama pinjam yang tidak terbawa ke halaman konfirmasi, stok yang tidak diperbarui di hasil pencarian, atau tombol Kembali yang mengirim ulang permintaan. Setiap layarnya benar kalau diuji sendiri.`
    },
    {
      petunjuk: 'Pikirkan masukan yang jarang terpikir oleh orang yang menulis kodenya.',
      jawab: `1. **Kosong atau hanya spasi**: banyak pemeriksaan hanya menolak yang benar-benar kosong.
2. **Tanda kutip dan karakter khusus**, misalnya nama O'Brien atau kata cari \`%\`: sering lolos ke basis data tanpa diolah.
3. **Klik dua kali pada tombol kirim**: menghasilkan data ganda, karena pengembang selalu mengeklik sekali.
4. **Nol dan negatif** pada jumlah barang: total belanja bisa menjadi negatif.
5. **Tanggal sulit**, misalnya 29 Februari dan pergantian tahun: perhitungan umur dan jatuh tempo sering meleset.

Daftar terbaik adalah milikmu sendiri. Setiap kali menemukan cacat di proyek, tambahkan ke daftar ini.`
    },
    {
      petunjuk: 'Apa yang tidak terlihat dari luar walaupun hasilnya benar?',
      jawab: `**Cabang kode yang tidak disebut di spesifikasi.** Contohnya programmer meninggalkan pintu belakang untuk mencoba-coba: kalau kode kupon sama dengan \`TES999\`, harganya menjadi nol. Spesifikasinya tidak menyebutnya, jadi tidak ada kasus black box yang akan mencobanya.

Teknik yang dibutuhkan adalah **white box**: ukur cakupan cabang. Cabang itu akan muncul sebagai kode yang tidak pernah dijalankan, lalu ditanyakan. Peninjauan kode juga akan menemukannya.

Sebaliknya, white box tidak menemukan kebutuhan yang **lupa ditulis**, karena kodenya memang tidak ada. Itulah kenapa keduanya dipakai bersama.`
    }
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
  ],
  kunci: [
    {
      petunjuk: 'Mulai dari bagian terkecil, lalu melebar sampai ke orang yang memakainya.',
      jawab: `| Tingkat | Yang diuji | Siapa | Acuan |
|---|---|---|---|
| Unit | satu fungsi atau kelas | programmer | perancangan rinci |
| Integrasi | hubungan antarmodul | programmer atau penguji | perancangan arsitektur |
| Sistem | seluruh sistem | penguji | spesifikasi kebutuhan |
| Penerimaan | kecocokan dengan kebutuhan bisnis | pengguna atau klien | kebutuhan pengguna |`
    },
    {
      petunjuk: 'Kalau acuannya kode, dari mana kamu tahu kodenya salah?',
      jawab: `Dokumen mengatakan **apa yang seharusnya**. Kode hanya mengatakan **apa yang terjadi**. Kalau hasil yang diharapkan diambil dari kode, ujinya pasti lulus dan tidak pernah menemukan apa pun.

Setiap tingkat memakai dokumen pasangannya karena jenis kesalahannya berbeda. Uji unit memeriksa rancangan rincinya. Uji penerimaan memeriksa apakah kebutuhannya terpenuhi. Kesalahan di kebutuhan tidak akan terlihat dari rancangan rinci, karena rancangan itu sudah mewarisi kesalahannya.`
    },
    {
      petunjuk: 'Banyaknya pasangan dari n modul adalah n × (n − 1) / 2.',
      jawab: `| Modul | Pasangan antarmuka | Tersangka, big bang | Tersangka, bertahap (paling banyak) |
|---|---|---|---|
| 8 | 28 | 28 | 7 |
| 15 | 105 | 105 | 14 |
| 30 | 435 | 435 | 29 |

Dari 8 ke 30 modul, jumlah modulnya naik hampir 4 kali, tetapi pasangannya naik lebih dari **15 kali**.

Angka big bang adalah batas terburuk, yaitu kalau semua modul saling berhubungan. Pada integrasi bertahap, tersangkanya hanya hubungan modul yang baru ditambahkan dengan modul yang sudah ada.`
    },
    {
      petunjuk: 'Semua modul kecuali akar punya satu pemanggil. Semua modul kecuali akar juga pernah menjadi "yang belum ada".',
      jawab: `Pohonnya:

- Utama memanggil Pesanan dan Laporan
- Pesanan memanggil Stok dan Bayar
- Laporan memanggil Ekspor dan Grafik

**Top-down: 6 stub.** Setiap modul selain Utama pernah digantikan tiruan sebelum gilirannya tiba.

**Bottom-up: 6 driver** kalau setiap modul selain akar diuji dengan pemanggilnya sendiri. Kalau satu driver dipakai untuk satu kelompok, misalnya satu untuk Stok dan Bayar, cukup **3**: dua untuk keempat daun, dan satu untuk Pesanan serta Laporan.

Jadi sebutkan cara menghitungnya. Keduanya benar selama aturannya jelas.`
    },
    {
      petunjuk: 'Perhatikan arah panggilannya: tiruan itu dipanggil, atau memanggil?',
      jawab: `- **Stub** menggantikan modul yang **dipanggil**. Ia menjawab dengan nilai yang sudah disiapkan.
- **Driver** menggantikan modul yang **memanggil**. Ia mengirim masukan dan memeriksa hasilnya.

| Strategi | Stub | Driver |
|---|---|---|
| Big bang | tidak | tidak |
| Top-down | ya | tidak |
| Bottom-up | tidak | ya |
| Sandwich | ya | ya |

Cara mengingatnya: **D**river ada di **d**epan dan menyetir. Stub hanya duduk menunggu dipanggil.`
    },
    {
      petunjuk: 'Apa yang tidak pernah diuji kalau layanan pembayaran tiruanmu selalu menjawab "sukses"?',
      jawab: `Kalau stub selalu berhasil, semua kode yang menangani **kegagalan** tidak pernah dijalankan. Ujinya hijau, lalu di hari pertama layanan pembayaran lambat, pesanan pengguna hilang.

Stub yang baik bisa diatur untuk mengembalikan:

- **Berhasil**, dengan data yang wajar
- **Ditolak**, misalnya saldo tidak cukup
- **Galat dari layanan**, misalnya kode 500
- **Tidak menjawab** sampai batas waktunya habis
- **Jawaban aneh**: kosong, atau kolomnya tidak lengkap

Yang paling sering terlupa adalah yang keempat. Saat waktunya habis, kamu tidak tahu apakah pembayarannya berhasil atau tidak.`
    },
    {
      petunjuk: 'Dua untuk memutuskan cepat, dua untuk setelah perbaikan.',
      jawab: `| Jenis | Pertanyaan | Kapan |
|---|---|---|
| Smoke | layak diuji lebih lanjut? | setiap kali ada build baru |
| Sanity | perubahan kecil ini masuk akal? | setelah perbaikan kecil, sebelum uji lengkap |
| Retest | cacatnya sudah hilang? | setelah cacat dinyatakan diperbaiki |
| Regresi | ada bagian lain yang rusak? | setelah setiap perubahan, dan sebelum rilis |

Urutannya untuk satu perbaikan: smoke, retest, lalu regresi. Kalau smoke gagal, kembalikan build-nya. Jangan lanjut menguji.`
    },
    {
      petunjuk: 'Bedakan tempatnya, orangnya, dan pertanyaannya.',
      jawab: `- **Alpha**: di tempat pengembang, oleh pengguna internal atau penguji. Cacatnya bisa langsung dilihat pengembang.
- **Beta**: di tempat pengguna, oleh sebagian pengguna nyata. Menemukan masalah dari perangkat dan kebiasaan yang tidak terbayangkan.
- **UAT**: klien menjalankan skenario bisnisnya, lalu memutuskan menerima atau tidak.

Kalau lulus uji sistem tetapi gagal di UAT, sistemnya **sesuai spesifikasi**, tetapi spesifikasinya tidak sesuai kebutuhan. Yang diperbaiki pertama adalah pemahaman kebutuhannya, bukan kodenya.

Pencegahannya: susun skenario UAT bersama klien di awal, dan tunjukkan prototipe sebelum membuat semuanya.`
    },
    {
      petunjuk: 'Bayangkan satu kalimat kebutuhan yang salah. Apa saja yang sudah dibangun di atasnya?',
      jawab: `Biayanya naik karena makin banyak pekerjaan yang bersandar pada kesalahan itu. Angka seperti 1 banding 100 sering dikutip, tetapi yang bisa dipegang hanyalah arahnya.

Contoh: spesifikasi menulis satu pelanggan punya satu alamat, padahal seharusnya bisa beberapa. Kalau ketahuan setelah dipakai, yang harus diubah:

- spesifikasi dan rancangan basis data
- data yang sudah masuk, dipindahkan ke tabel baru
- formulir, laporan, dan API yang memakai alamat
- kasus uji, unit maupun sistem
- panduan pengguna dan pelatihannya
- aplikasi lain yang mengambil data dari API lama

Kalau ketahuan saat menulis kebutuhan, cukup mengubah satu kalimat.`
    },
    {
      petunjuk: 'Cari fungsi yang memanggil jam, internet, atau basis data di tengah hitungannya. Pindahkan menjadi argumen.',
      bahasa: 'python',
      kode: `from datetime import datetime

# SEBELUM: hasilnya bergantung pada jam saat ujinya dijalankan
def sapaan_sulit():
    return "Selamat pagi" if datetime.now().hour < 11 else "Selamat siang"

# SESUDAH: jamnya bisa digantikan, dan pemakaian biasa tidak berubah
def sapaan(jam=lambda: datetime.now().hour):
    return "Selamat pagi" if jam() < 11 else "Selamat siang"

for j, harap in ((0, "Selamat pagi"), (10, "Selamat pagi"), (11, "Selamat siang"), (23, "Selamat siang")):
    hasil = sapaan(lambda: j)
    print(f"pukul {j:>2}: {hasil:<14}{'OK' if hasil == harap else 'GAGAL'}")`,
      keluaran: `pukul  0: Selamat pagi  OK
pukul 10: Selamat pagi  OK
pukul 11: Selamat siang OK
pukul 23: Selamat siang OK`,
      catatan: `Versi pertama tidak bisa diuji untuk pukul 23 tanpa menunggu malam. Versi kedua bisa diuji kapan saja, termasuk tepat di batas 10 dan 11.

Pola yang sama berlaku untuk basis data dan layanan pembayaran: terima objeknya dari luar, jangan membuatnya di dalam fungsi.`
    }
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
  ],
  kunci: [
    {
      petunjuk: 'Bedakan dari besarnya beban, lamanya, dan seberapa mendadak.',
      jawab: `| Jenis | Bebannya | Pertanyaannya |
|---|---|---|
| Load | sesuai perkiraan | sanggup melayani hari biasa? |
| Stress | melebihi batas | patah di mana, dan bagaimana caranya gagal? |
| Endurance | biasa, tetapi berjam-jam | ada yang menumpuk, misalnya memori bocor? |
| Spike | melonjak tiba-tiba | bertahan, dan pulih setelahnya? |

Contoh untuk sistem KRS: load untuk hari biasa, spike untuk menit pertama pengisian dibuka.`
    },
    {
      petunjuk: 'Urutkan dulu. Median ada di tengah, p95 adalah nilai yang tidak dilampaui oleh 95 dari 100 permintaan.',
      bahasa: 'python',
      kode: `import math, random

random.seed(4)
data = [random.randint(60, 140) for _ in range(94)] + [900, 1200, 1500, 2100, 2800, 5000]   # ms, rekaan
urut = sorted(data)

def p(k): return urut[math.ceil(k / 100 * len(urut)) - 1]      # cara nearest-rank

print(f"rata-rata {sum(data) / len(data):.0f} ms")
for k in (50, 90, 95, 99): print(f"p{k:<8} {p(k)} ms")
print("di bawah rata-rata:", sum(x < sum(data) / len(data) for x in data), "dari 100")`,
      keluaran: `rata-rata 228 ms
p50       97 ms
p90       137 ms
p95       900 ms
p99       2800 ms
di bawah rata-rata: 94 dari 100`,
      catatan: `- **Median**: pengalaman pengguna yang di tengah
- **Rata-rata**: tertarik naik oleh enam permintaan lambat, jadi tidak mewakili siapa pun
- **p90**: masih terlihat sehat, karena yang lambat hanya 6 persen
- **p95 dan p99**: di sinilah pengguna yang menderita mulai terlihat

Kalau laporannya hanya menyebut rata-rata atau p90, masalahnya tidak akan ketahuan.`
    },
    {
      petunjuk: 'Bayangkan satu orang menunggu 10 detik dan sembilan orang menunggu 1 detik.',
      jawab: `Rata-ratanya (9 × 1 + 10) / 10 = **1,9 detik**. Tidak ada seorang pun yang menunggu 1,9 detik. Sembilan orang lebih cepat dari itu, dan satu orang jauh lebih lambat.

Ini terjadi kalau datanya terdiri atas dua kelompok, misalnya permintaan yang terlayani cache dan yang tidak. Rata-rata jatuh di celah di antara keduanya.

Karena itu laporkan median untuk pengalaman yang umum, dan p95 atau p99 untuk yang terburuk.`
    },
    {
      petunjuk: 'Hitung dulu peluang semuanya cepat, lalu kurangkan dari 1.',
      jawab: `Peluang satu permintaan cepat: 0,97. Peluang ke-15-nya cepat: 0,97^15 ≈ 0,633.

Peluang setidaknya satu lambat: 1 − 0,633 = **36,7 persen**

Jadi "hanya 3 persen permintaan yang lambat" berarti lebih dari sepertiga kunjungan terasa lambat. Hitungan ini menganggap kelambatannya tidak saling berkaitan, dan halaman menunggu semua permintaannya selesai.`
    },
    {
      petunjuk: 'Harus ada: halaman mana, ukuran apa, batas berapa, dan pada beban berapa.',
      jawab: `"Halaman hasil pencarian tampil dalam **2 detik** untuk **95 persen** permintaan, saat **100 pengguna** aktif bersamaan selama **10 menit**, dengan 50.000 barang di basis data, dan galatnya di bawah **1 persen**."

Bagian yang sering terlupa adalah **banyaknya data**. Pencarian selalu cepat kalau basis datanya baru berisi 20 baris. Batas galat juga perlu, karena server yang menolak semua permintaan pun menjawab dengan cepat.`
    },
    {
      petunjuk: 'Bayangkan kasir: berapa orang selesai per jam, dan berapa lama satu orang mengantre?',
      jawab: `- **Throughput**: banyaknya permintaan yang selesai per detik
- **Latency**: lamanya satu permintaan

Selama beban di bawah kapasitas, throughput naik mengikuti beban, dan latency hampir tetap.

Setelah melewati kapasitas, throughput **berhenti naik**, bahkan bisa turun. Permintaan yang tidak terlayani mengantre, jadi latency **terus naik**, lalu muncul galat karena waktunya habis.

Titik saat throughput mendatar sementara latency menanjak itulah kapasitas yang sebenarnya.`
    },
    {
      petunjuk: 'L = laju kedatangan × waktu proses.',
      jawab: `L = 250 × 0,4 = **100 koneksi bersamaan**

Itu rata-rata, jadi jangan memasang tepat 100. Lonjakan sesaat akan membuatnya mengantre. Beri cadangan, misalnya 130 sampai 150, lalu buktikan dengan uji beban.

Rumus ini juga menunjukkan jalan lain. Kalau waktu prosesnya turun menjadi 0,2 detik, kebutuhannya tinggal 50. Mempercepat kueri sering lebih baik daripada menambah koneksi.`
    },
    {
      petunjuk: 'Yang satu memastikan pintu bisa dibuka pemiliknya. Yang lain memastikan orang lain tidak bisa.',
      jawab: `Uji fungsional bertanya "apakah yang boleh, bisa dilakukan?" Uji keamanan bertanya "apakah yang **tidak** boleh, benar-benar ditolak?"

Contoh: halaman pesanan dibuka lewat alamat \`/pesanan/125\`. Uji fungsional membuka pesanan milik sendiri, dan hasilnya benar. Uji keamanan mengganti angkanya menjadi 126, milik orang lain. Kalau tetap terbuka, itu kebocoran data.

Angka 126 bukan masukan yang aneh. Formatnya sah, dan uji fungsional tidak punya alasan mencurigainya. Perbaikannya: server memeriksa **kepemilikan** pesanan di setiap permintaan, bukan hanya memeriksa bahwa penggunanya sudah masuk.`
    },
    {
      petunjuk: 'Bandingkan siapa yang mengerjakan, seberapa sering, dan seberapa dalam.',
      jawab: `| | Vulnerability scanning | Penetration testing |
|---|---|---|
| Pelaksana | alat otomatis | manusia, dibantu alat |
| Seberapa sering | harian atau mingguan | sesekali, misalnya sebelum rilis besar |
| Cakupan | luas dan dangkal | sempit dan dalam |
| Menemukan | versi lama, pengaturan lemah yang sudah dikenal | celah logika dan gabungan beberapa celah kecil |
| Kelemahan | banyak temuan palsu | mahal, hanya memotret satu waktu |

Keduanya dibutuhkan karena titik butanya berbeda. Pemindai tidak mengerti bahwa pengguna biasa seharusnya tidak bisa menyetujui pesanannya sendiri. Penguji manusia tidak mungkin memeriksa ribuan pustaka setiap hari.

Dua-duanya hanya boleh dilakukan pada sistem yang kamu punya **izin tertulis** untuk mengujinya.`
    },
    {
      petunjuk: 'Rata-rata turun kalau yang umum dipercepat. p99 turun kalau yang jarang dan parah dihilangkan.',
      jawab: `**Memperbaiki rata-rata** berarti mempercepat jalur yang dilalui hampir semua permintaan. Contoh: menambah cache untuk halaman depan, atau mengecilkan gambar.

**Memperbaiki p99** berarti mencari tahu kenapa 1 persen permintaan berbeda dari yang lain. Contoh:

- kueri tanpa indeks yang hanya terasa pada pelanggan dengan ribuan pesanan
- menunggu kunci basis data saat laporan malam berjalan
- layanan luar yang lambat, tanpa batas waktu

Menambah cache bisa menurunkan rata-rata tanpa mengubah p99 sama sekali, karena permintaan yang tidak ada di cache tetap selambat dulu.`
    }
  ]
});

TOPICS.push({
  id: 'ukpl-model-kualitas',
  judul: 'Model Kualitas: McCall, Boehm, FURPS & ISO 9126',
  kategori: 'ukpl',
  tag: [
    'McCall',
    'Boehm',
    'Dromey',
    'FURPS',
    'ISO 9126',
    'faktor kualitas',
    'model kualitas',
    'kriteria kualitas',
    'pembobotan'
  ],
  ringkas: 'Empat model yang mendahului ISO 25010, apa yang diwariskan masing-masing, dan cara mengubahnya menjadi keputusan.',
  fungsi: `**"Bagus" menurut siapa? Model kualitas memaksa pertanyaan itu dijawab sebelum pengujian dimulai.**

Terpakai di:

- **Kuliah UKPL** — McCall, FURPS, dan ISO 9126 disebut langsung di deskripsi mata kuliahnya
- **Membaca jurnal dan skripsi** — banyak yang masih memakai McCall atau ISO 9126
- **Memilih perangkat lunak** — memberi bobot membuat alasannya bisa diperiksa orang lain
- **Menulis kebutuhan** — FURPS adalah daftar periksa cepat supaya tidak ada yang terlupa`,
  feynman: {
    inti: `Kamu mau membeli motor bekas. Kamu bertanya kepada tiga orang: "bagus tidak?"

**Pengendara**: "enak dipakai, irit."
**Montir**: "gampang diperbaiki, suku cadangnya ada."
**Orang yang mau pindah kota**: "suratnya lengkap, bisa dibawa ke mana-mana."

Ketiganya benar, dan ketiganya berbeda. **McCall** membuat tiga kelompok persis seperti itu: saat dipakai, saat diperbaiki, dan saat dipindahkan.

Tetapi "irit" belum bisa diukur. Jadi dipecah lagi: irit artinya berapa kilometer per liter. Semua model kualitas bekerja dengan cara itu: dari kata yang besar, turun ke hal yang bisa dihitung.`,
    istilah: [
      {
        awam: 'saat dipakai',
        teknis: 'product operation'
      },
      {
        awam: 'saat diperbaiki',
        teknis: 'product revision'
      },
      {
        awam: 'saat dipindahkan',
        teknis: 'product transition'
      },
      {
        awam: 'kata besar seperti "irit"',
        teknis: 'faktor kualitas'
      },
      {
        awam: 'hal yang lebih kecil di bawahnya',
        teknis: 'kriteria'
      },
      {
        awam: 'kilometer per liter',
        teknis: 'metrik'
      }
    ],
    uji: [
      'Kenapa satu produk bisa dianggap bagus oleh pengguna tetapi buruk oleh programmernya?',
      'Apa yang ditambahkan ISO 9126 yang belum ditonjolkan McCall?',
      'Kenapa dua tim bisa memilih produk berbeda dari data yang sama, dan keduanya masuk akal?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menyebut faktor tiap model, memetakan satu metrik ke semua model, dan memakai bobot untuk mengambil keputusan.',
    alat: [
      'Kertas',
      'Python 3',
      'Satu aplikasi yang sering kamu pakai'
    ],
    langkah: [
      {
        judul: 'Hafalkan McCall lewat tiga kelompoknya',
        isi: 'Lima saat dipakai, tiga saat diperbaiki, tiga saat dipindahkan. Jumlahnya sebelas.'
      },
      {
        judul: 'Nilai satu aplikasi dengan FURPS',
        isi: 'Tulis satu kalimat untuk setiap hurufnya.'
      },
      {
        judul: 'Ubah tiap kalimat menjadi pertanyaan ya atau tidak',
        isi: '"Apakah hasil pencarian tampil dalam 2 detik?"'
      },
      {
        judul: 'Beri bobot',
        isi: 'Jumlahnya 1. Tentukan bobot **sebelum** melihat nilainya.'
      },
      {
        judul: 'Hitung dan bandingkan',
        isi: 'Jalankan contoh kode, lalu ganti bobotnya.'
      },
      {
        judul: 'Petakan ke ISO 25010',
        isi: 'Cari mana yang berganti nama dan mana yang belum ada di model lama.'
      }
    ],
    cek: [
      'Kamu bisa menulis sebelas faktor McCall tanpa melihat',
      'Kamu bisa menyebut enam karakteristik ISO 9126',
      'Kamu bisa menjelaskan kenapa bobot ditetapkan sebelum menilai'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Lima cara memandang kualitas** (Garvin)

| Pandangan | Kualitas berarti |
|---|---|
| Transcendental | terasa, tetapi sulit didefinisikan |
| User | cocok dengan kebutuhan pemakai |
| Manufacturing | sesuai spesifikasi |
| Product | sifat dalamnya baik, misalnya kodenya modular |
| Value-based | sepadan dengan harganya |

**McCall (1977): 11 faktor dalam 3 kelompok**

| Kelompok | Faktor |
|---|---|
| Product operation | correctness, reliability, efficiency, integrity, usability |
| Product revision | maintainability, flexibility, testability |
| Product transition | portability, reusability, interoperability |

Susunannya tiga tingkat:

- **11 faktor**: dilihat dari luar, oleh pengguna
- **23 kriteria**: dilihat dari dalam, oleh pengembang
- **Metrik**: banyak yang dijawab ya atau tidak

Nilai satu faktor dihitung sebagai jumlah berbobot: \`F = c1 × m1 + c2 × m2 + ... + cn × mn\`. Di sini m adalah nilai metriknya, dan c bobotnya.

**Boehm (1978)**

Mirip McCall, tetapi dimulai dari pertanyaan pembeli:

- **As-is utility**: seberapa baik dipakai apa adanya? Isinya reliability, efficiency, human engineering.
- **Maintainability**: seberapa mudah dipahami, diubah, dan diuji?
- **Portability**: masih bisa dipakai kalau lingkungannya berganti?

**FURPS (Hewlett-Packard)**

| Huruf | Isi |
|---|---|
| F, Functionality | fitur, kemampuan, keamanan |
| U, Usability | kemudahan, tampilan, dokumentasi |
| R, Reliability | seberapa sering gagal, pemulihan |
| P, Performance | kecepatan, kapasitas, pemakaian sumber daya |
| S, Supportability | mudah dirawat, diuji, dipasang, disesuaikan |

**FURPS+** menambahkan batasan: rancangan, implementasi, antarmuka, dan perangkat fisik.

**ISO 9126 (2001): 6 karakteristik**

| Karakteristik | Subkarakteristik |
|---|---|
| Functionality | suitability, accuracy, interoperability, security |
| Reliability | maturity, fault tolerance, recoverability |
| Usability | understandability, learnability, operability, attractiveness |
| Efficiency | time behaviour, resource utilisation |
| Maintainability | analysability, changeability, stability, testability |
| Portability | adaptability, installability, co-existence, replaceability |

Setiap karakteristik juga punya *compliance*, yaitu kepatuhan pada aturan yang berlaku.

ISO 9126 membedakan tiga sudut: **internal** (kodenya, tanpa dijalankan), **eksternal** (saat dijalankan), dan **quality in use** (di tangan pemakai).

**Dromey (1995)** berangkat dari arah sebaliknya. Ia melihat bagian-bagian produk, misalnya variabel atau modul, lalu bertanya sifat apa yang harus dimilikinya supaya kualitasnya muncul.

**Silsilahnya**

| Gagasan | McCall | FURPS | ISO 9126 | ISO 25010:2023 |
|---|---|---|---|---|
| Keamanan | integrity | bagian dari F | bagian dari functionality | karakteristik sendiri |
| Kecepatan | efficiency | performance | efficiency | performance efficiency |
| Kemudahan pakai | usability | usability | usability | interaction capability |
| Bisa dirawat | maintainability, testability | supportability | maintainability | maintainability |
| Bisa dipindah | portability | bagian dari S | portability | flexibility |
| Keselamatan | – | – | – | safety |

ISO 9126 sudah **digantikan** ISO/IEC 25010. Pakai model lama untuk memahami sejarah dan membaca penelitian lama. Untuk pekerjaan baru, pakai topik **ISO/IEC 25010**.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `MCCALL = {
    "product operation": ["correctness", "reliability", "efficiency", "integrity", "usability"],
    "product revision": ["maintainability", "flexibility", "testability"],
    "product transition": ["portability", "reusability", "interoperability"],
}
for kelompok, faktor in MCCALL.items():
    print(f"{kelompok:<19}{len(faktor)}  {', '.join(faktor)}")
print("jumlah faktor:", sum(map(len, MCCALL.values())))`,
      penjelasan: `Kelompoknya mengikuti **perjalanan hidup** sebuah produk: dipakai, diperbaiki, lalu dipindahkan. Kalau lupa satu faktor, tanyakan di tahap mana ia terasa.

Perhatikan bahwa dua dari tiga kelompok sama sekali tidak dirasakan pengguna sehari-hari. Karena itulah kualitas jenis ini sering dikorbankan saat tenggatnya mepet.`
    },
    {
      bahasa: 'python',
      kode: `jawaban = {                       # kriteria: jawaban ya (1) atau tidak (0) dari daftar periksa
    "ketertelusuran": [1, 1, 0, 1],
    "kelengkapan":    [1, 1, 1, 1, 0],
    "konsistensi":    [1, 0],
}
bobot = {"ketertelusuran": 0.3, "kelengkapan": 0.5, "konsistensi": 0.2}

m = {k: sum(v) / len(v) for k, v in jawaban.items()}
for k in m: print(f"{k:<15} m = {m[k]:.2f}  c = {bobot[k]}")
print(f"correctness = {sum(bobot[k] * m[k] for k in m):.3f}")`,
      penjelasan: `Inilah cara McCall mengubah pertanyaan ya atau tidak menjadi angka. Setiap kriteria menjadi pecahan antara 0 dan 1, lalu digabung menurut bobotnya.

Angka 0,725 tidak berarti apa-apa kalau berdiri sendiri. Ia berguna untuk **membandingkan** dua versi yang dinilai dengan daftar dan bobot yang sama.`
    }
  ],
  kode: {
    python: String.raw`# Tiga kandidat CMS untuk situs berita, dinilai 1 sampai 5 menurut FURPS (nilai rekaan)
KANDIDAT = {
    "CMS A": {"F": 5, "U": 3, "R": 4, "P": 2, "S": 3},
    "CMS B": {"F": 3, "U": 5, "R": 4, "P": 4, "S": 2},
    "CMS C": {"F": 3, "U": 3, "R": 4, "P": 4, "S": 5},
}
BOBOT = {
    "redaksi tanpa programmer": {"F": .20, "U": .40, "R": .20, "P": .15, "S": .05},
    "tim dengan dua programmer": {"F": .20, "U": .10, "R": .20, "P": .15, "S": .35},
    "portal dengan banyak fitur": {"F": .55, "U": .15, "R": .15, "P": .05, "S": .10},
}

def skor(nilai, bobot):
    assert abs(sum(bobot.values()) - 1) < 1e-9, "bobot harus berjumlah 1"
    return sum(nilai[h] * bobot[h] for h in bobot)

print("Rata-rata biasa:", {k: sum(v.values()) / 5 for k, v in KANDIDAT.items()})
for nama, b in BOBOT.items():
    s = {k: skor(v, b) for k, v in KANDIDAT.items()}
    print(f"\n{nama}")
    for k in sorted(s, key=s.get, reverse=True):
        print(f"  {k}  {s[k]:.2f}  {'#' * round(s[k] * 6)}")

print("\nSeberapa kokoh pilihannya? Geser bobot U, sisanya dibagi rata")
sebelum = None
for u in range(0, 101, 5):
    b = {h: (u / 100 if h == "U" else (1 - u / 100) / 4) for h in "FURPS"}
    s = {k: skor(v, b) for k, v in KANDIDAT.items()}
    juara = max(s, key=s.get)
    if juara != sebelum: print(f"  mulai U = {u:>3}%: {juara}")
    sebelum = juara`
  },
  output: `Rata-rata biasa: {'CMS A': 3.4, 'CMS B': 3.6, 'CMS C': 3.8}

redaksi tanpa programmer
  CMS B  4.10  #########################
  CMS A  3.45  #####################
  CMS C  3.45  #####################

tim dengan dua programmer
  CMS C  4.05  ########################
  CMS A  3.45  #####################
  CMS B  3.20  ###################

portal dengan banyak fitur
  CMS A  4.20  #########################
  CMS B  3.40  ####################
  CMS C  3.40  ####################

Seberapa kokoh pilihannya? Geser bobot U, sisanya dibagi rata
  mulai U =   0%: CMS C
  mulai U =  30%: CMS B`,
  proyek: [
    {
      nama: 'Sebelas metrik GTAVerse, dan huruf yang kosong',
      isi: `Matriks kualitas kelompokku untuk modul Artikel punya sebelas metrik: PE-01 sampai PE-04, SE-01 sampai SE-05, serta RE-01 dan RE-02. Kami menyusunnya dengan ISO/IEC 25010:2011. Kalau dipetakan ulang ke FURPS, hasilnya begini:

| Huruf | Metrik | Jumlah |
|---|---|---|
| F | SE-01 sampai SE-05 | 5 |
| U | – | 0 |
| R | RE-01, RE-02 | 2 |
| P | PE-01 sampai PE-04 | 4 |
| S | – | 0 |

Dua hal yang terlihat:

- Metrik keamanan masuk ke **F**, karena FURPS belum memisahkannya. Di ISO 25010, keamanan berdiri sendiri.
- **U dan S kosong.** Matriks itu memang diarahkan ke tiga karakteristik saja. Akibatnya, tidak ada satu pun angka di matriks yang menjawab "seberapa mudah kode ini dirawat". Itu yang dibahas di halaman metrik kode dan metrik perawatan.`
    },
    {
      nama: 'Pemenangnya bergantung pada siapa yang bertanya (percobaan untuk catatan ini)',
      isi: `Aku memberi nilai rekaan pada tiga CMS. Rata-rata CMS B dan CMS C hanya berbeda 0,2. Setelah diberi bobot, pemenangnya berganti: redaksi tanpa programmer memilih B, tim dengan dua programmer memilih C, dan portal yang mengejar fitur memilih A.

Nilainya tidak berubah sama sekali. Yang berubah hanya **kebutuhannya**. Karena itu bobot harus disepakati sebelum menilai. Kalau sesudahnya, siapa pun bisa mengatur bobot supaya pilihan kesukaannya menang.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menulis bahwa ISO 25010 punya lima faktor: kerahasiaan, integritas, akuntabilitas, keotentikan, dan kepatuhan.',
      kenapa: 'Itu isi dari satu karakteristik saja, yaitu keamanan.',
      benar: 'ISO 25010 punya 8 karakteristik di edisi 2011 dan 9 di edisi 2023.'
    },
    {
      salah: 'Mencampur faktor McCall dengan karakteristik ISO dalam satu tabel penilaian.',
      kenapa: 'Usability di McCall dan di ISO 25010 tidak mencakup hal yang sama, jadi angkanya tidak bisa dibandingkan.',
      benar: 'Pilih satu model, sebutkan edisinya, dan pakai sampai selesai.'
    },
    {
      salah: 'Menyamakan correctness dengan reliability.',
      kenapa: 'Program bisa sesuai spesifikasi tetapi sering mati. Bisa juga tidak pernah mati tetapi hasilnya salah.',
      benar: 'Correctness soal sesuai spesifikasi, reliability soal tidak gagal dalam jangka waktu tertentu.'
    },
    {
      salah: 'Menentukan bobot setelah melihat skornya.',
      kenapa: 'Bobotnya bisa diatur supaya pilihan yang disukai menang.',
      benar: 'Sepakati dan catat bobotnya lebih dulu.'
    }
  ],
  analogi: `Menilai rumah kontrakan.

**McCall** bertanya: nyaman ditinggali? mudah diperbaiki? mudah pindah keluar?
**FURPS** adalah daftar di selembar kertas yang kamu bawa saat berkeliling: kamarnya cukup? enak ditata? atapnya bocor? airnya deras? tukangnya mudah dicari?
**ISO** adalah formulir resmi yang dipakai semua agen, supaya penilaian rumah di kota ini bisa dibandingkan dengan di kota lain.`,
  latihan: [
    'Tulis sebelas faktor McCall menurut kelompoknya, lalu beri satu pertanyaan ya atau tidak untuk setiap faktor pada aplikasi pemesanan makanan.',
    'Petakan metrik berikut ke McCall, FURPS, dan ISO 9126: waktu muat halaman, jumlah hari untuk memperbaiki satu cacat, persentase rute admin yang menolak tamu.',
    'Sebuah kriteria punya jawaban ya, ya, tidak, ya, ya dan bobot 0,6. Kriteria kedua ya, tidak, tidak, ya dan bobot 0,4. Hitung nilai faktornya.',
    'Sebutkan perbedaan kualitas internal, eksternal, dan quality in use, masing-masing dengan satu metrik untuk aplikasi perpustakaan.',
    'Dosenmu meminta pengujian "dengan ISO 9126". Apa yang kamu sampaikan, dan bagaimana memetakan hasilnya ke edisi yang berlaku?'
  ],
  kunci: [
    {
      petunjuk: 'Ingat tiga kelompoknya: dipakai (5), diperbaiki (3), dipindahkan (3).',
      jawab: `**Saat dipakai**

- Correctness: apakah total pesanan sama dengan jumlah harga, ongkir, dan diskonnya?
- Reliability: apakah pesanan tetap tersimpan kalau sinyal putus saat membayar?
- Efficiency: apakah daftar restoran tampil dalam 2 detik?
- Integrity: apakah riwayat pesanan orang lain tidak bisa dibuka?
- Usability: apakah pengguna baru bisa memesan tanpa bantuan?

**Saat diperbaiki**

- Maintainability: apakah penyebab satu cacat bisa ditemukan dalam satu hari kerja?
- Flexibility: apakah metode pembayaran baru bisa ditambah tanpa mengubah modul pesanan?
- Testability: apakah hitungan ongkir bisa diuji tanpa membuka aplikasinya?

**Saat dipindahkan**

- Portability: apakah berjalan di Android dan iOS?
- Reusability: apakah modul peta bisa dipakai aplikasi kurir?
- Interoperability: apakah bisa bertukar data dengan sistem kasir restoran?

Pertanyaannya boleh berbeda. Syaratnya, jawabannya harus jelas ya atau tidak.`
    },
    {
      petunjuk: 'Tanyakan dulu: metrik ini dirasakan saat dipakai, diperbaiki, atau dipindahkan?',
      jawab: `| Metrik | McCall | FURPS | ISO 9126 |
|---|---|---|---|
| Waktu muat halaman | efficiency | performance | efficiency, time behaviour |
| Hari untuk memperbaiki cacat | maintainability | supportability | maintainability, changeability |
| Rute admin yang menolak tamu | integrity | functionality | functionality, security |

Baris ketiga paling sering salah. Di dua model terakhir, keamanan masih berada **di dalam** functionality. Baru di ISO 25010 ia berdiri sendiri.`
    },
    {
      petunjuk: 'Hitung dulu pecahan ya untuk setiap kriteria.',
      jawab: `Kriteria pertama: 4 dari 5 = 0,8. Kriteria kedua: 2 dari 4 = 0,5.

F = 0,6 × 0,8 + 0,4 × 0,5 = 0,48 + 0,20 = **0,68**`
    },
    {
      petunjuk: 'Bedanya ada pada kapan dan di mana diukur: kodenya, saat berjalan, atau di tangan pemakai.',
      jawab: `- **Internal**: dilihat dari kodenya, tanpa dijalankan. Contoh: kompleksitas siklomatik fungsi peminjaman.
- **Eksternal**: dilihat dari perilakunya saat dijalankan di lingkungan uji. Contoh: waktu respons pencarian buku untuk 50 pengguna.
- **Quality in use**: dilihat dari hasil yang dicapai pemakai sungguhan. Contoh: persentase anggota yang berhasil memperpanjang pinjaman tanpa bertanya ke petugas.

Kualitas internal **memengaruhi** eksternal, dan eksternal memengaruhi quality in use. Tetapi tidak ada yang menjamin: kode yang rapi masih bisa sulit dipakai.`
    },
    {
      petunjuk: 'ISO 9126 sudah digantikan. Tetapi hasil ujinya tidak perlu diulang, hanya dipetakan.',
      jawab: `Sampaikan bahwa ISO 9126 sudah digantikan ISO/IEC 25010, dengan edisi terbaru 2023. Lalu tanyakan apakah boleh memakai edisi yang berlaku, atau memang diminta edisi lama untuk mengikuti penelitian acuannya. Kalau diminta tetap 9126, kerjakan dan sebutkan edisinya.

| ISO 9126 | ISO/IEC 25010:2023 |
|---|---|
| Functionality | functional suitability |
| Functionality, security | security |
| Functionality, interoperability | compatibility |
| Reliability | reliability |
| Usability | interaction capability |
| Efficiency | performance efficiency |
| Maintainability | maintainability |
| Portability | flexibility |
| Portability, co-existence | compatibility |

**Safety** tidak punya padanan, jadi nyatakan bahwa bagian itu tidak diuji.`
    }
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
  ],
  kunci: [
    {
      petunjuk: 'Edisi 2011 punya delapan. Dua berganti nama dan satu ditambahkan.',
      jawab: `1. Functional suitability
2. Performance efficiency
3. Compatibility
4. Interaction capability
5. Reliability
6. Security
7. Maintainability
8. Flexibility
9. Safety`
    },
    {
      petunjuk: 'Yang satu tentang pemakaian, yang satu tentang pemindahan.',
      jawab: `- **Usability** menjadi **Interaction capability**
- **Portability** menjadi **Flexibility**

Perubahannya lebih dari nama. Interaction capability kini memuat inclusivity dan self-descriptiveness, sedangkan Flexibility kini memuat scalability.`
    },
    {
      petunjuk: 'Tanyakan akibatnya kalau tidak terpenuhi: data dibaca orang, tidak bisa dipasang, atau penggunanya bingung?',
      jawab: `- "Data mahasiswa dienkripsi saat disimpan": **confidentiality** (Security)
- "Bisa dipasang di Android 10 ke atas": **installability** (Flexibility). Kalau yang ditekankan adalah berjalan baik di berbagai versi, jawabannya adaptability.
- "Pengguna baru bisa membuat artikel tanpa membaca panduan": **learnability** (Interaction capability)

Yang ketiga masih perlu angka, misalnya "8 dari 10 pengguna baru berhasil dalam 5 menit".`
    },
    {
      petunjuk: 'Urutkan 20 sampelnya. Peringkat p90 adalah 0,90 × 20 = 18.',
      bahasa: 'python',
      kode: `import math

respons = [0.8, 1.1, 0.9, 1.4, 1.2, 0.7, 2.6, 1.0, 1.3, 1.9,
           0.9, 1.1, 1.5, 1.2, 0.8, 1.0, 3.1, 1.1, 1.6, 1.2]
urut = sorted(respons)
for p in (90, 95):
    ke = math.ceil(p / 100 * len(urut))
    print(f"p{p}: data ke-{ke} = {urut[ke - 1]} s ->", "lulus" if urut[ke - 1] <= 2.0 else "GAGAL")`,
      keluaran: `p90: data ke-18 = 1.9 s -> lulus
p95: data ke-19 = 2.6 s -> GAGAL`,
      catatan: `Dengan p90, PE-01 **lulus**. Dengan p95, ia gagal. Sistemnya sama persis.

Karena itu persentilnya harus ditetapkan **sebelum** mengukur. Kalau diganti setelah melihat hasilnya, yang diperbaiki hanya laporannya. Dengan 20 sampel, p95 juga hanya ditentukan oleh satu angka, jadi sebaiknya sampelnya ditambah.`
    },
    {
      petunjuk: 'Pecah dulu: satu kalimat itu memuat dua karakteristik. Lalu beri angka untuk masing-masing.',
      jawab: `1. **Keamanan masuk**: "Akun diblokir 60 detik setelah 5 kali gagal masuk dalam 1 menit."
2. **Hak akses**: "100 persen rute admin mengembalikan kode 403 untuk pengguna tanpa peran admin."
3. **Kemudahan**: "Sedikitnya 8 dari 10 pengguna baru berhasil menerbitkan artikel pertamanya dalam 5 menit tanpa bantuan."

Kata "aman" tidak pernah habis dijabarkan. Pilih risiko terbesar untuk sistemmu, dan catat apa yang tidak diuji.`
    },
    {
      petunjuk: 'FS-01 mengukur janji ke klien. MA-02 mengukur alat bantu tim.',
      jawab: `**FS-01** adalah fungsi yang jadi dibanding yang ada di SRS. Setiap fungsi di SRS sudah disepakati, jadi 38 dari 40 berarti ada **dua janji** yang belum ditepati. Kalau dua fungsi itu tidak diperlukan, ubah SRS-nya lewat persetujuan, jangan turunkan ambangnya.

**MA-02** adalah cakupan uji unit. Mengejar 100 persen berarti menguji kode yang sepele, dan biayanya naik tajam di persen terakhir. Cakupan 100 persen juga tidak menjamin hasilnya diperiksa. Lebih baik 70 persen yang mencakup bagian paling berisiko.`
    },
    {
      petunjuk: 'Untuk setiap baris, lengkapi lima hal: subkarakteristik, rumus, kondisi uji, ambang, dan alat.',
      jawab: `Contoh untuk sistem pengelola artikel. Sesuaikan angkanya dengan proyekmu:

| Karakteristik | Metrik | Kondisi uji | Ambang | Alat |
|---|---|---|---|---|
| Functional suitability | fungsi jadi / fungsi SRS | seluruh SRS | 100% | daftar periksa |
| Performance efficiency | p95 waktu respons daftar artikel | 50 pengguna, 200 sampel | paling lama 2 detik | JMeter |
| Security | rute admin yang menolak tamu | semua rute admin | 100% | uji otomatis |
| Reliability | kiriman ganda yang ditolak | tombol ditekan dua kali, 20 percobaan | 100% | skrip |
| Maintainability | fungsi dengan V(G) di atas 10 | seluruh controller | 0 fungsi | alat metrik |

Uji matriksmu dengan satu pertanyaan: bisakah anggota kelompok lain mengukurnya dan mendapat angka yang sama? Kalau tidak, kondisi ujinya belum lengkap.`
    },
    {
      petunjuk: '30 hari adalah 720 jam. Downtime yang diizinkan adalah 0,5 persennya.',
      jawab: `Uptime = (720 − 4) / 720 = 99,44%. Ambangnya 99,5%, jadi **gagal**.

Downtime maksimum = 0,5% × 720 = **3,6 jam**, atau 3 jam 36 menit.

Dibulatkan ke satu desimal, 99,44 menjadi 99,4. Tetapi kalau dibulatkan tanpa desimal, ia terlihat seperti 99. Tentukan pembulatannya sejak awal, dan bandingkan dengan angka yang belum dibulatkan.`
    }
  ]
});

TOPICS.push({
  id: 'ukpl-ukuran-fungsi',
  judul: 'Metrik Fungsi & Spesifikasi: Function Point dan Bang',
  kategori: 'ukpl',
  tag: [
    'function point',
    'metrik Bang',
    'prinsip pengukuran',
    'metrik efektif',
    'kualitas spesifikasi',
    'Davis',
    'ILF',
    'EI',
    'EO',
    'EQ',
    'GQM'
  ],
  ringkas: 'Mengukur besar dan mutu sistem sebelum satu baris kode ditulis, dari apa yang dilihat penggunanya.',
  fungsi: `**Jumlah baris kode baru diketahui setelah selesai. Padahal perkiraan biaya diminta sebelum mulai.**

Metrik fungsi menghitung dari kebutuhan: ada berapa masukan, laporan, dan data yang disimpan.

Terpakai di:

- **Memperkirakan biaya dan waktu** — sebelum memilih bahasa pemrograman
- **Membandingkan tim yang memakai bahasa berbeda** — fungsi yang sama tetap bernilai sama
- **Kontrak perangkat lunak** — sebagian instansi membayar per function point
- **Memeriksa SRS** — tiga rumus sederhana untuk tahu apakah spesifikasinya sudah layak`,
  feynman: {
    inti: `Kamu memesan katering. Penjualnya tidak bertanya "berapa kilogram beras?" Ia bertanya: berapa tamu, berapa macam lauk, perlu prasmanan atau kotak?

Dari jawabanmu, ia bisa memperkirakan harganya sebelum memasak apa pun.

**Function point** melakukan hal yang sama. Yang dihitung adalah apa yang **terlihat oleh pemesan**:

- formulir yang diisi
- laporan yang keluar
- pertanyaan yang dijawab
- catatan yang disimpan
- catatan milik orang lain yang dipakai

Setiap hal diberi nilai. Yang rumit nilainya lebih besar. Semuanya dijumlahkan.`,
    istilah: [
      {
        awam: 'formulir yang diisi',
        teknis: 'external input (EI)'
      },
      {
        awam: 'laporan yang keluar',
        teknis: 'external output (EO)'
      },
      {
        awam: 'pertanyaan yang dijawab',
        teknis: 'external inquiry (EQ)'
      },
      {
        awam: 'catatan yang disimpan',
        teknis: 'internal logical file (ILF)'
      },
      {
        awam: 'catatan milik orang lain',
        teknis: 'external interface file (EIF)'
      },
      {
        awam: 'jumlah semua nilainya',
        teknis: 'unadjusted function point (UFP)'
      }
    ],
    uji: [
      'Kenapa jumlah function point tidak berubah saat programnya ditulis ulang di bahasa lain?',
      'Apa bedanya external output dan external inquiry?',
      'Apa yang terjadi pada estimasi kalau spesifikasinya sendiri masih membingungkan?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung function point sebuah modul, menjelaskan gagasan metrik Bang, dan menilai mutu sebuah SRS dengan angka.',
    alat: [
      'Daftar kebutuhan atau daftar rute sebuah aplikasi',
      'Kertas',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Tentukan batas sistemnya',
        isi: 'Apa yang di dalam, dan apa yang di luar. Semua yang melintasi batas itu dihitung.'
      },
      {
        judul: 'Daftar data yang disimpan',
        isi: 'Entitas yang dikelola aplikasi menjadi ILF. Yang hanya dibaca dari sistem lain menjadi EIF.'
      },
      {
        judul: 'Daftar transaksinya',
        isi: 'Yang mengubah data: EI. Yang hanya mengambil: EQ. Yang mengolah dulu sebelum tampil: EO.'
      },
      {
        judul: 'Tentukan rendah, sedang, atau tinggi',
        isi: 'Lihat jumlah kolom (DET) dan jumlah berkas yang disentuh (FTR).'
      },
      {
        judul: 'Kalikan dan jumlahkan',
        isi: 'Pakai tabel bobot.'
      },
      {
        judul: 'Periksa spesifikasinya',
        isi: 'Hitung Q1 dengan meminta dua orang membaca kebutuhan yang sama secara terpisah.'
      }
    ],
    cek: [
      'Setiap fungsi hanya dihitung sekali',
      'Tombol dan menu tidak ikut dihitung',
      'Kamu bisa menjelaskan kenapa hasil dua penghitung boleh berbeda sedikit'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Prinsip pengukuran**

Mengukur bukan sekadar mengumpulkan angka. Urutannya lima langkah: **merumuskan** metrik yang cocok, **mengumpulkan** datanya, **menghitung**, **menafsirkan**, lalu memberi **umpan balik** ke tim.

Cara yang rapi untuk merumuskannya adalah **GQM** (*Goal, Question, Metric*):

1. **Goal**: mengurangi keluhan pelanggan tentang pencarian
2. **Question**: seberapa sering pencarian gagal menemukan barang yang ada?
3. **Metric**: persentase pencarian tanpa hasil

Kalau sebuah angka tidak menjawab pertanyaan apa pun, jangan dikumpulkan.

**Ciri metrik yang baik**

- sederhana dan bisa dihitung
- sejalan dengan akal sehat: kalau rumitnya bertambah, angkanya naik
- konsisten: dua orang mendapat hasil yang sama
- satuannya jelas
- tidak bergantung pada bahasa pemrograman
- menunjukkan apa yang harus diperbaiki

**Langsung dan tidak langsung**: jumlah baris atau jumlah galat bisa dihitung langsung. "Kemudahan dirawat" hanya bisa ditaksir lewat ukuran lain.

**Function point**

| Jenis | Artinya | Rendah | Sedang | Tinggi |
|---|---|---|---|---|
| EI | masukan yang mengubah data | 3 | 4 | 6 |
| EO | keluaran yang diolah dulu | 4 | 5 | 7 |
| EQ | mengambil dan menampilkan | 3 | 4 | 6 |
| ILF | data yang dikelola sendiri | 7 | 10 | 15 |
| EIF | data milik sistem lain | 5 | 7 | 10 |

**Menentukan tingkat EI**

| Berkas yang disentuh | 1–4 kolom | 5–15 kolom | 16 atau lebih |
|---|---|---|---|
| 0–1 | rendah | rendah | sedang |
| 2 | rendah | sedang | tinggi |
| 3 atau lebih | sedang | tinggi | tinggi |

EO dan EQ memakai tabel serupa dengan batas 5 dan 19 kolom, serta 1 dan 3 berkas. ILF dan EIF melihat jumlah kelompok data di dalamnya, dengan batas 19 dan 50 kolom.

**Penyesuaian**: \`FP = UFP × (0,65 + 0,01 × ΣF)\`. ΣF adalah jumlah 14 pertanyaan tentang sistemnya, masing-masing bernilai 0 sampai 5. Pengalinya selalu antara 0,65 dan 1,35. Standar ISO/IEC 20926 hanya memakai UFP, jadi sebutkan angka mana yang kamu laporkan.

**Metrik Bang (DeMarco)**

Function point lahir dari sistem bisnis. **Bang** dihitung dari model analisisnya, yaitu DFD, kamus data, dan ERD, dengan menghitung potongan terkecil yang tidak bisa dipecah lagi:

| Lambang | Yang dihitung |
|---|---|
| FuP | fungsi paling bawah di DFD |
| DE | elemen data di kamus data |
| OB | objek data |
| RE | hubungan antarobjek |
| ST, TR | keadaan dan perpindahannya |

Lalu lihat perbandingan RE / FuP:

- di bawah **0,7**: *function-strong*, berat di pengolahan
- sekitar **0,8 sampai 1,4**: campuran
- di atas **1,5**: *data-strong*, berat di data

Untuk sistem function-strong, setiap fungsi mendapat nilai dari jumlah **token** (data yang masuk dan keluar), lalu dikalikan bobot jenisnya. Nilainya naik lebih cepat daripada jumlah tokennya, mengikuti \`TC × log₂(TC) / 2\`. Untuk sistem data-strong, yang dinilai setiap objek menurut jumlah hubungannya.

Batas-batas di atas adalah kebiasaan yang diturunkan dari buku DeMarco (1982) dan dikutip di buku Pressman. Buku itu juga memuat tabel bobot untuk tiap jenis fungsi. Tabelnya **sengaja tidak ditulis di sini**, karena belum bisa dicocokkan dengan sumber aslinya. Kalau dosenmu memintanya, ambil langsung dari bukunya.

Bang jarang dipakai di industri karena butuh model analisis yang lengkap. Gagasannya tetap berharga: **sistem yang berat di data dan yang berat di pengolahan tidak boleh diukur dengan cara yang sama.**

**Mutu spesifikasi (Davis)**

Jumlah kebutuhan: nr = nf + nnf, yaitu fungsional ditambah non-fungsional.

| Ukuran | Rumus | Artinya |
|---|---|---|
| Kejelasan | Q1 = nui / nr | kebutuhan yang diartikan **sama** oleh semua pemeriksa |
| Kelengkapan fungsi | Q2 = nu / (ni × ns) | fungsi unik dibanding semua pasangan masukan dan keadaan |
| Tervalidasi | Q3 = nc / (nc + nnv) | yang sudah dipastikan benar |

Ketiganya berkisar 0 sampai 1, dan makin dekat ke 1 makin baik. Q2 jarang perlu mencapai 1, karena tidak semua masukan punya arti di setiap keadaan.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `BATAS = {"EI": ((4, 15), (1, 2)), "EO": ((5, 19), (1, 3)), "EQ": ((5, 19), (1, 3))}
MATRIKS = (("rendah", "rendah", "sedang"), ("rendah", "sedang", "tinggi"), ("sedang", "tinggi", "tinggi"))

def tingkat(jenis, kolom, berkas):
    def letak(n, batas): return 0 if n <= batas[0] else 1 if n <= batas[1] else 2
    det, ftr = BATAS[jenis]
    return MATRIKS[letak(berkas, ftr)][letak(kolom, det)]

print("EI, 8 kolom, 2 berkas  :", tingkat("EI", 8, 2))
print("EI, 3 kolom, 1 berkas  :", tingkat("EI", 3, 1))
print("EO, 22 kolom, 4 berkas :", tingkat("EO", 22, 4))`,
      penjelasan: `Tingkatnya ditentukan **tabel**, bukan perasaan. Itu yang membuat dua orang bisa sampai ke hasil yang sama.

Yang dihitung sebagai kolom adalah data yang dikenali pengguna dan melintasi batas sistem. ID internal yang tidak pernah terlihat tidak ikut dihitung.`
    },
    {
      bahasa: 'python',
      kode: `from math import log2

def nilai_token(tc): return tc * log2(tc) / 2

for tc in (2, 5, 10, 20):
    print(f"{tc:>2} token: {nilai_token(tc):>5.1f}")
print("dua fungsi 10 token:", round(2 * nilai_token(10), 1), "| satu fungsi 20 token:", round(nilai_token(20), 1))`,
      penjelasan: `Token dua kali lipat membuat nilainya **lebih dari** dua kali lipat. Ini sejalan dengan pengalaman: satu fungsi yang mengurus 20 data lebih sulit daripada dua fungsi yang masing-masing mengurus 10.

Bandingkan dengan topik **metrik Halstead**. Keduanya memakai logaritma dengan alasan yang mirip.`
    }
  ],
  kode: {
    python: String.raw`BOBOT = {"EI": (3, 4, 6), "EO": (4, 5, 7), "EQ": (3, 4, 6), "ILF": (7, 10, 15), "EIF": (5, 7, 10)}
TINGKAT = {"rendah": 0, "sedang": 1, "tinggi": 2}

PERPUSTAKAAN = [
    ("ILF", "Buku", "rendah"), ("ILF", "Anggota", "rendah"), ("ILF", "Peminjaman", "sedang"),
    ("EIF", "Data mahasiswa kampus", "rendah"),
    ("EI", "Tambah buku", "sedang"), ("EI", "Daftar anggota", "sedang"),
    ("EI", "Pinjam buku", "tinggi"), ("EI", "Kembalikan buku", "sedang"),
    ("EQ", "Cari buku", "sedang"), ("EQ", "Riwayat anggota", "sedang"),
    ("EO", "Laporan denda bulanan", "tinggi"),
]

def ufp(daftar): return sum(BOBOT[j][TINGKAT[t]] for j, _, t in daftar)

print("Function point: sistem perpustakaan")
for j in BOBOT:
    isi = [x for x in PERPUSTAKAAN if x[0] == j]
    print(f"  {j:<4}{len(isi)} fungsi  {ufp(isi):>3}")
u = ufp(PERPUSTAKAAN)
print(f"  UFP = {u}")
for nama, f in (("paling ringan", 0), ("biasa", 35), ("paling berat", 70)):
    print(f"  {nama:<14} jumlah F {f:>2}, pengali {0.65 + 0.01 * f:.2f}, FP = {u * (0.65 + 0.01 * f):.1f}")

print("\nDari ukuran ke perkiraan (angka riwayat tim, rekaan)")
for produktif in (6, 10, 14):
    print(f"  {produktif:>2} FP per orang-bulan: {u / produktif:.1f} orang-bulan")

print("\nPerbandingan RE / FuP")
for nama, re, fup in (("pengolah gambar", 4, 25), ("perpustakaan", 9, 9), ("arsip kepegawaian", 30, 12)):
    r = re / fup
    jenis = "function-strong" if r < 0.7 else "data-strong" if r > 1.5 else "campuran"
    print(f"  {nama:<18}{r:>5.2f}  {jenis}")

print("\nMutu spesifikasi")
nf, nnf, nui, nu, ni, ns, nc = 40, 10, 41, 34, 8, 5, 30
nr = nf + nnf
print(f"  Q1 kejelasan   {nui}/{nr} = {nui / nr:.2f}  -> {nr - nui} kebutuhan diartikan berbeda")
print(f"  Q2 kelengkapan {nu}/({ni} x {ns}) = {nu / (ni * ns):.2f}  -> {ni * ns - nu} pasangan belum dijelaskan")
print(f"  Q3 tervalidasi {nc}/{nr} = {nc / nr:.2f}")`
  },
  output: `Function point: sistem perpustakaan
  EI  4 fungsi   18
  EO  1 fungsi    7
  EQ  2 fungsi    8
  ILF 3 fungsi   24
  EIF 1 fungsi    5
  UFP = 62
  paling ringan  jumlah F  0, pengali 0.65, FP = 40.3
  biasa          jumlah F 35, pengali 1.00, FP = 62.0
  paling berat   jumlah F 70, pengali 1.35, FP = 83.7

Dari ukuran ke perkiraan (angka riwayat tim, rekaan)
   6 FP per orang-bulan: 10.3 orang-bulan
  10 FP per orang-bulan: 6.2 orang-bulan
  14 FP per orang-bulan: 4.4 orang-bulan

Perbandingan RE / FuP
  pengolah gambar    0.16  function-strong
  perpustakaan       1.00  campuran
  arsip kepegawaian  2.50  data-strong

Mutu spesifikasi
  Q1 kejelasan   41/50 = 0.82  -> 9 kebutuhan diartikan berbeda
  Q2 kelengkapan 34/(8 x 5) = 0.85  -> 6 pasangan belum dijelaskan
  Q3 tervalidasi 30/50 = 0.60`,
  proyek: [
    {
      nama: 'Function point modul Artikel GTAVerse (hitunganku sendiri)',
      isi: `Matriks kualitas kelompokku mendaftar delapan rute modul Artikel. Waktu itu kami tidak menghitung ukurannya, jadi kuhitung sekarang dari daftar rute tersebut. Tingkat kerumitannya taksiranku.

| Fungsi | Jenis | Tingkat | Nilai |
|---|---|---|---|
| Data artikel | ILF | rendah | 7 |
| Data kategori | ILF | rendah | 7 |
| Simpan artikel baru | EI | sedang | 4 |
| Simpan perubahan | EI | sedang | 4 |
| Hapus artikel | EI | rendah | 3 |
| Daftar publik dan pencarian | EQ | sedang | 4 |
| Daftar di panel admin | EQ | sedang | 4 |
| Formulir sunting | EQ | sedang | 4 |
| Formulir baru, dengan pilihan kategori | EQ | rendah | 3 |
| Detail artikel | EO | sedang | 5 |

Jumlahnya **45 UFP**.

Yang menarik adalah detail artikel. Sekilas ia hanya menampilkan data, jadi seharusnya EQ. Tetapi halaman itu juga **menambah penghitung pembacaan**, artinya ada data yang diubah saat ditampilkan. Aturan IFPUG menggolongkannya sebagai EO.`
    },
    {
      nama: 'Satu kata, dua arti (percobaan untuk catatan ini)',
      isi: `Di tugas GTAVerse ada cacat yang cocok dengan ukuran Q1. Angka di tombol kategori menghitung **semua** artikel, termasuk draf, sedangkan daftarnya hanya menampilkan yang **terbit**.

Kebutuhan "tampilkan jumlah artikel per kategori" terdengar jelas. Tetapi dua orang bisa mengartikannya berbeda: jumlah semua, atau jumlah yang bisa dilihat pengunjung. Kebutuhan seperti itu tidak akan masuk hitungan nui. Kalau ditulis "jumlah artikel **terbit** per kategori", cacatnya mungkin tidak pernah ada.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menghitung setiap tombol, menu, dan halaman sebagai fungsi.',
      kenapa: 'Yang dihitung adalah proses yang utuh dan berarti bagi pengguna, bukan tampilannya.',
      benar: 'Satu proses simpan dihitung satu EI, walaupun formulirnya tiga halaman.'
    },
    {
      salah: 'Menghitung setiap tabel basis data sebagai ILF.',
      kenapa: 'Tabel penghubung dan tabel rincian adalah bagian dari satu kelompok data di mata pengguna.',
      benar: 'Hitung kelompok data yang dikenali pengguna. Pesanan dan rinciannya menjadi satu ILF.'
    },
    {
      salah: 'Memakai angka produktivitas dari internet untuk memperkirakan waktu timmu.',
      kenapa: 'Angkanya berbeda jauh menurut pengalaman tim, jenis sistem, dan cara menghitungnya.',
      benar: 'Pakai riwayat timmu sendiri, dan sampaikan sebagai rentang.'
    },
    {
      salah: 'Menganggap Q1 tinggi berarti kebutuhannya benar.',
      kenapa: 'Semua orang bisa sepakat pada arti yang salah.',
      benar: 'Q1 mengukur kejelasan. Kebenarannya diperiksa bersama pengguna, dan itu masuk Q3.'
    }
  ],
  analogi: `Menaksir biaya membangun rumah.

**Baris kode** seperti menghitung batu bata: pasti, tetapi baru diketahui setelah rumahnya berdiri.
**Function point** seperti menghitung kamar, kamar mandi, dan dapur dari gambar rancangan. Belum tahu jumlah batanya, tetapi sudah bisa menaksir.
**Bang** seperti bertanya dulu: ini rumah tinggal atau gudang? Gudang yang luas dan kosong tidak bisa ditaksir dengan jumlah kamar.
**Mutu spesifikasi** seperti memastikan tukang dan pemiliknya melihat gambar yang sama.`,
  latihan: [
    'Hitung UFP untuk aplikasi catatan belanja: satu ILF rendah, tambah barang (EI rendah), hapus barang (EI rendah), daftar belanja (EQ rendah), dan laporan pengeluaran bulanan dengan total (EO sedang).',
    'Sebuah EI menyentuh 3 berkas dan 12 kolom. Tentukan tingkat dan nilainya. Apa yang berubah kalau berkasnya hanya 1?',
    'UFP sebuah sistem 120 dan jumlah ke-14 faktornya 42. Hitung FP-nya, lalu perkirakan waktunya kalau tim rata-rata menyelesaikan 8 FP per orang-bulan.',
    'Tentukan EI, EO, atau EQ: mengubah kata sandi, menampilkan profil, mencetak struk dengan total dan pajak, mencari buku, mengunggah foto.',
    'Dari 60 kebutuhan, 51 diartikan sama oleh semua pemeriksa dan 45 sudah divalidasi. Hitung Q1 dan Q3. Lalu tulis ulang kebutuhan "sistem menampilkan data terbaru dengan cepat" supaya tidak bisa diartikan ganda.'
  ],
  kunci: [
    {
      petunjuk: 'Ambil nilai rendah atau sedang dari tabel bobot, lalu jumlahkan.',
      jawab: `- ILF rendah: 7
- EI rendah dua kali: 3 + 3 = 6
- EQ rendah: 3
- EO sedang: 5

UFP = 7 + 6 + 3 + 5 = **21**

Laporannya termasuk EO, bukan EQ, karena ada **total** yang dihitung.`
    },
    {
      petunjuk: 'Buka tabel tingkat EI: barisnya jumlah berkas, kolomnya jumlah kolom data.',
      jawab: `**3 berkas, 12 kolom**: baris "3 atau lebih", kolom "5–15", jadi **tinggi**, nilainya **6**.

**1 berkas, 12 kolom**: baris "0–1", jadi **rendah**, nilainya **3**.

Banyaknya berkas yang disentuh menaikkan kerumitan karena programnya harus menjaga beberapa data tetap selaras.`
    },
    {
      petunjuk: 'Pengalinya 0,65 + 0,01 × jumlah faktor.',
      jawab: `Pengali: 0,65 + 0,42 = **1,07**. FP = 120 × 1,07 = **128,4**.

Waktu: 128,4 / 8 ≈ **16 orang-bulan**.

16 orang-bulan bukan berarti 16 orang selesai dalam sebulan. Dengan 4 orang, perkiraannya sekitar 4 bulan, ditambah waktu untuk koordinasi. Sampaikan sebagai rentang, misalnya 13 sampai 20 orang-bulan.`
    },
    {
      petunjuk: 'Mengubah data: EI. Menampilkan apa adanya: EQ. Ada hitungan sebelum tampil: EO.',
      jawab: `- Mengubah kata sandi: **EI**
- Menampilkan profil: **EQ**
- Mencetak struk dengan total dan pajak: **EO**
- Mencari buku: **EQ**
- Mengunggah foto: **EI**`
    },
    {
      petunjuk: 'Bagi dengan jumlah semua kebutuhan. Untuk kalimatnya, cari kata yang bisa diartikan dua cara.',
      jawab: `Q1 = 51 / 60 = **0,85**. Q3 = 45 / 60 = **0,75**.

Sembilan kebutuhan masih diartikan berbeda. Itu yang dibereskan lebih dulu, karena memvalidasi kalimat yang artinya dua tidak ada gunanya.

**Yang kabur di kalimat itu**: "data" yang mana, "terbaru" menurut apa, dan "cepat" berapa detik?

**Ditulis ulang**: "Halaman beranda menampilkan 10 artikel terbit dengan tanggal terbit paling baru, dan tampil dalam 2 detik untuk 95 persen permintaan saat ada 50 pengguna serentak."`
    }
  ]
});

TOPICS.push({
  id: 'ukpl-metrik-kode',
  judul: 'Metrik Kode & Pengujian: Halstead dan Maintainability Index',
  kategori: 'ukpl',
  tag: [
    'Halstead',
    'volume',
    'effort',
    'difficulty',
    'LOC',
    'maintainability index',
    'cyclomatic complexity',
    'metrik pengujian',
    'usaha uji'
  ],
  ringkas: 'Menaksir seberapa berat sebuah fungsi dipahami, hanya dari simbol yang dipakainya, lalu membagi usaha pengujian menurut angka itu.',
  fungsi: `**Waktu untuk membaca dan menguji terbatas. Metrik kode menunjuk fungsi mana yang harus didahulukan.**

Terpakai di:

- **Visual Studio dan radon** — angka maintainability index berasal dari rumus di halaman ini
- **Membagi waktu pengujian** — fungsi yang berat mendapat jatah lebih banyak
- **Refactoring** — mengukur sebelum dan sesudah
- **Ujian UKPL** — menghitung n1, n2, N1, dan N2 dari potongan kode`,
  feynman: {
    inti: `Bayangkan dua resep masakan.

Resep pertama: "goreng telur, beri garam."
Resep kedua: "goreng telur dan bawang. Kalau bawangnya sudah kuning tetapi telurnya belum, kecilkan api, kecuali pancinya tebal..."

Tanpa memasak pun kamu tahu mana yang lebih berat. Kenapa? Yang kedua memakai lebih banyak **kata kerja** yang berbeda, lebih banyak **bahan**, dan bahan yang sama disebut berulang kali.

**Halstead** menghitung persis itu pada kode: kata kerjanya disebut **operator**, bahannya disebut **operand**. Dari empat hitungan sederhana, ia menaksir seberapa besar dan seberapa sulit kode itu.`,
    istilah: [
      {
        awam: 'kata kerja',
        teknis: 'operator'
      },
      {
        awam: 'bahan',
        teknis: 'operand'
      },
      {
        awam: 'banyaknya kata kerja yang berbeda',
        teknis: 'n1'
      },
      {
        awam: 'banyaknya bahan yang berbeda',
        teknis: 'n2'
      },
      {
        awam: 'semua kata kerja, termasuk yang berulang',
        teknis: 'N1'
      },
      {
        awam: 'semua bahan, termasuk yang berulang',
        teknis: 'N2'
      },
      {
        awam: 'seberapa berat resepnya',
        teknis: 'effort'
      }
    ],
    uji: [
      'Kenapa memakai variabel yang sama berkali-kali menaikkan kesulitan?',
      'Apa yang tidak bisa dilihat Halstead, tetapi terlihat oleh kompleksitas siklomatik?',
      'Kenapa maintainability index 85 tidak membuktikan kodenya benar?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung metrik Halstead dengan tangan, membaca maintainability index, dan membagi usaha pengujian menurut angka.',
    alat: [
      'Kertas',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Salin satu baris kode',
        isi: '`total = harga * jumlah`'
      },
      {
        judul: 'Lingkari operatornya',
        isi: 'Ada `=` dan `*`. Jadi n1 = 2 dan N1 = 2.'
      },
      {
        judul: 'Garis bawahi operandnya',
        isi: 'Ada total, harga, dan jumlah. Jadi n2 = 3 dan N2 = 3.'
      },
      {
        judul: 'Hitung volumenya',
        isi: 'N = 5, n = 5, jadi V = 5 × log₂ 5 ≈ 11,6.'
      },
      {
        judul: 'Hitung kesulitannya',
        isi: 'D = (2 / 2) × (3 / 3) = 1. Ini kode yang paling sederhana.'
      },
      {
        judul: 'Jalankan pada kodemu sendiri',
        isi: 'Pakai fungsi `halstead` di contoh kode pada satu berkas Python milikmu.'
      }
    ],
    cek: [
      'Hitungan tanganmu cocok dengan program untuk satu baris itu',
      'Kamu bisa menjelaskan arti D dengan kata-kata sendiri',
      'Kamu tahu fungsi mana di proyekmu yang paling berat'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Empat hitungan Halstead**

- **n1**: jenis operator yang berbeda
- **n2**: jenis operand yang berbeda
- **N1**: jumlah semua kemunculan operator
- **N2**: jumlah semua kemunculan operand

**Turunannya**

| Nama | Rumus | Artinya |
|---|---|---|
| Kosakata | n = n1 + n2 | banyaknya simbol yang harus diingat |
| Panjang | N = N1 + N2 | banyaknya simbol yang harus dibaca |
| Taksiran panjang | n1 log₂ n1 + n2 log₂ n2 | panjang yang diramalkan dari kosakatanya |
| Volume | V = N × log₂ n | ukuran kode dalam bit |
| Kesulitan | D = (n1 / 2) × (N2 / n2) | seberapa mudah salah |
| Usaha | E = D × V | berat untuk ditulis atau dipahami |
| Waktu | T = E / 18 detik | taksiran, sangat kasar |
| Cacat | B = V / 3000 | taksiran jumlah cacat |

**N2 / n2** adalah rata-rata berapa kali tiap operand dipakai. Kalau satu variabel muncul 15 kali, pembaca harus melacak nilainya 15 kali.

Aturan apa yang dihitung sebagai operator berbeda antaralat. Jadi **jangan membandingkan** angka dari dua alat yang berbeda. T dan B berasal dari penelitian lama pada program kecil. Pakai untuk membandingkan, bukan untuk meramal.

**Melengkapi, bukan menggantikan**

| Metrik | Melihat | Tidak melihat |
|---|---|---|
| Jumlah baris | ukuran | isinya |
| Kompleksitas siklomatik | percabangan | banyaknya variabel |
| Halstead | banyaknya simbol dan pengulangannya | susunan percabangannya |

Cara menghitung kompleksitas siklomatik ada di topik **Teknik Perancangan Kasus Uji**.

**Maintainability index**

Rumus aslinya menggabungkan ketiganya:

\`MI = 171 − 5,2 × ln(V) − 0,23 × V(G) − 16,2 × ln(LOC)\`

Visual Studio mengubahnya ke skala 0 sampai 100, dengan batas bawah nol: \`MI × 100 / 171\`.

| Nilai | Warna | Artinya menurut Microsoft |
|---|---|---|
| 20 sampai 100 | hijau | cukup mudah dirawat |
| 10 sampai 19 | kuning | sedang |
| 0 sampai 9 | merah | sulit dirawat |

Perhatikan betapa longgar batasnya. Hampir semua fungsi pendek akan hijau. Jadi yang berguna adalah **urutan** dan **perubahannya**, bukan warnanya.

**Metrik untuk pengujian**

- **Pembagian usaha**: persentase usaha uji modul k = E(k) / jumlah semua E
- **Jumlah kasus basis path**: paling sedikit sebesar V(G)
- **Keluasan**: berapa persen kebutuhan yang sudah punya kasus uji
- **Kedalaman**: berapa persen jalur basis yang sudah diuji
- **Profil cacat**: banyaknya cacat menurut tingkat keparahannya

Defect density dan DRE dibahas di topik **Otomatisasi & Metrik Kualitas**.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `from math import log2

def ukuran(operator, operand):
    n1, n2, N1, N2 = len(set(operator)), len(set(operand)), len(operator), len(operand)
    V = (N1 + N2) * log2(n1 + n2)
    D = n1 / 2 * N2 / n2
    return f"n1={n1} n2={n2} N1={N1} N2={N2}  V={V:.1f} D={D:.2f} E={V * D:.1f}"

print("total = harga * jumlah")
print(" ", ukuran(["=", "*"], ["total", "harga", "jumlah"]))
print("x = x * x + x")
print(" ", ukuran(["=", "*", "+"], ["x", "x", "x", "x"]))`,
      penjelasan: `Baris kedua hanya memakai **satu** variabel, dan justru lebih sulit: D-nya 6, enam kali baris pertama. Setiap x punya arti yang berbeda: yang kiri nilai baru, yang kanan nilai lama.

Volumenya hampir sama, 11,6 dan 14,0. Jadi yang membedakan keduanya memang bukan panjangnya.`
    },
    {
      bahasa: 'python',
      kode: `from math import log

def mi(V, vg, loc):
    return max(0, (171 - 5.2 * log(V) - 0.23 * vg - 16.2 * log(loc)) * 100 / 171)

print("fungsi kecil            ", round(mi(100, 2, 5), 1))
print("percabangan 10x lipat   ", round(mi(100, 20, 5), 1))
print("volume 10x lipat        ", round(mi(1000, 2, 5), 1))
print("jumlah baris 10x lipat  ", round(mi(100, 2, 50), 1))`,
      penjelasan: `Yang paling memengaruhi MI ternyata **jumlah baris**. Percabangan yang naik sepuluh kali lipat hanya menurunkan sekitar 2 poin.

Itulah kelemahannya. Fungsi pendek dengan 20 cabang tetap terlihat hijau, padahal mengujinya butuh setidaknya 20 kasus. Selalu lihat V(G) secara terpisah.`
    }
  ],
  kode: {
    python: String.raw`import ast, io, keyword, tokenize
from collections import Counter
from math import log, log2

BERSARANG = '''
def ongkir(berat, jarak, anggota, kota):
    hasil = 0
    if berat > 0:
        if jarak > 0:
            if kota == "dalam":
                hasil = 5000 + berat * 1000 + jarak * 200
                if anggota == True:
                    hasil = hasil - hasil * 0.1
            else:
                hasil = 9000 + berat * 1500 + jarak * 300
                if anggota == True:
                    hasil = hasil - hasil * 0.1
        else:
            hasil = -1
    else:
        hasil = -1
    return hasil
'''
DIRAPIKAN = '''
TARIF = {"dalam": (5000, 1000, 200), "luar": (9000, 1500, 300)}

def ongkir(berat, jarak, anggota, kota):
    if berat <= 0 or jarak <= 0:
        return -1
    dasar, per_kg, per_km = TARIF["dalam" if kota == "dalam" else "luar"]
    biaya = dasar + berat * per_kg + jarak * per_km
    return biaya * 0.9 if anggota else biaya
'''

def halstead(kode):
    operator, operand = Counter(), Counter()
    for t in tokenize.generate_tokens(io.StringIO(kode).readline):
        if t.type == tokenize.OP and t.string not in ")]}":        # pasangan kurung dihitung sekali
            operator[t.string] += 1
        elif t.type == tokenize.NAME:
            kunci = keyword.iskeyword(t.string) and t.string not in ("True", "False", "None")
            (operator if kunci else operand)[t.string] += 1
        elif t.type in (tokenize.NUMBER, tokenize.STRING):
            operand[t.string] += 1
    n1, n2, N1, N2 = len(operator), len(operand), sum(operator.values()), sum(operand.values())
    V, D = (N1 + N2) * log2(n1 + n2), n1 / 2 * N2 / n2
    return {"n1": n1, "n2": n2, "N1": N1, "N2": N2, "V": V, "D": D, "E": V * D}

def siklomatik(kode):
    n = 1
    for x in ast.walk(ast.parse(kode)):
        if isinstance(x, (ast.If, ast.For, ast.While, ast.IfExp, ast.ExceptHandler)): n += 1
        elif isinstance(x, ast.BoolOp): n += len(x.values) - 1
    return n

def lengkap(kode):
    h = halstead(kode)
    h["V(G)"] = siklomatik(kode)
    h["LOC"] = sum(1 for b in kode.splitlines() if b.strip())
    h["MI"] = max(0, (171 - 5.2 * log(h["V"]) - 0.23 * h["V(G)"] - 16.2 * log(h["LOC"])) * 100 / 171)
    return h

a, b = {}, {}
exec(BERSARANG, a); exec(DIRAPIKAN, b)
uji = [(w, j, m, k) for w in (-1, 0, 1, 7) for j in (0, 1, 30) for m in (True, False) for k in ("dalam", "luar")]
sama = sum(abs(a["ongkir"](*u) - b["ongkir"](*u)) < 1e-6 for u in uji)
print(f"hasil kedua versi sama pada {sama} dari {len(uji)} masukan\n")

x, y = lengkap(BERSARANG), lengkap(DIRAPIKAN)
print(f"{'':<6}{'bersarang':>11}{'dirapikan':>11}")
for k in x: print(f"{k:<6}{x[k]:>11.0f}{y[k]:>11.0f}")

print("\nMembagi 20 jam pengujian menurut usaha Halstead")
usaha = {"ongkir (bersarang)": x["E"], "ongkir (dirapikan)": y["E"], "pajak": halstead("def pajak(h):\n    return h * 0.11\n")["E"]}
for k, e in usaha.items(): print(f"  {k:<20}{e:>8.0f}  {20 * e / sum(usaha.values()):>5.1f} jam")`
  },
  output: `hasil kedua versi sama pada 48 dari 48 masukan

        bersarang  dirapikan
n1             13         16
n2             17         21
N1             49         40
N2             42         37
V             447        401
D              16         14
E            7171       5654
V(G)            6          5
LOC            17          7
MI             54         63

Membagi 20 jam pengujian menurut usaha Halstead
  ongkir (bersarang)      7171   11.1 jam
  ongkir (dirapikan)      5654    8.8 jam
  pajak                     90    0.1 jam`,
  proyek: [
    {
      nama: 'Mengukur tugas Blockchain-ku sendiri',
      isi: `Aku menjalankan pengukur seperti di atas pada dua berkas Python tugas Blockchain Keamanan Informasi, setelah komentar dan docstring dibuang. Isinya **41 fungsi**. Semuanya hijau menurut batas Microsoft, dengan maintainability index terendah 52. Kalau berhenti di situ, kesimpulannya "tidak ada masalah".

Setelah diurutkan menurut usaha, gambarnya lain:

| Fungsi | V(G) | Usaha |
|---|---|---|
| menerbitkan sertifikat (halaman web) | 3 | 13.594 |
| memvalidasi seluruh rantai | 6 | 11.524 |
| memverifikasi satu sertifikat | 5 | 11.199 |
| pembuatan objek blok | 2 | 6.325 |

Tiga fungsi teratas memakan **39 persen** dari seluruh usaha, padahal jumlahnya hanya 3 dari 41. Dua di antaranya adalah inti keamanannya: kalau pemeriksaan rantai salah, aplikasinya tidak ada gunanya. Jadi di situlah pengujian harus didahulukan.`
    },
    {
      nama: 'Merapikan tidak selalu menurunkan semua angka (percobaan untuk catatan ini)',
      isi: `Dua versi fungsi \`ongkir\` di contoh kode memberi hasil yang sama untuk 48 masukan. Setelah dirapikan, jumlah barisnya turun dari 17 ke 7, V(G) dari 6 ke 5, usahanya turun 21 persen, dan maintainability index naik dari 54 ke 63.

Tetapi n1 dan n2 justru **naik**. Versi yang rapi memakai kosakata yang lebih kaya: ada tabel tarif, dan ada nama seperti \`per_kg\` dan \`per_km\`. Yang berkurang adalah pengulangannya.

Itu pertukaran yang bagus, dan sekaligus peringatan. Kalau seseorang hanya mengejar n2 yang kecil, ia akan menghapus nama-nama yang justru membuat kodenya terbaca.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Membandingkan angka Halstead dari dua alat yang berbeda.',
      kenapa: 'Setiap alat punya aturan sendiri tentang apa yang disebut operator.',
      benar: 'Pakai satu alat, dan bandingkan sebelum dan sesudah.'
    },
    {
      salah: 'Menjadikan MI di atas sekian sebagai syarat lulus.',
      kenapa: 'Orang akan memecah fungsi menjadi potongan kecil tanpa arti supaya barisnya sedikit.',
      benar: 'Pakai sebagai penunjuk tempat yang perlu dibaca lebih dulu.'
    },
    {
      salah: 'Menilai programmer dari jumlah baris kodenya.',
      kenapa: 'Menghapus 200 baris yang tidak perlu sering lebih berharga daripada menambahnya.',
      benar: 'Ukur kodenya, bukan orangnya.'
    },
    {
      salah: 'Memercayai B = V / 3000 sebagai jumlah cacat yang sebenarnya.',
      kenapa: 'Rumusnya dari program lama dan tidak melihat pengalaman tim maupun pengujiannya.',
      benar: 'Pakai untuk mengurutkan modul, lalu periksa dengan data cacat timmu.'
    }
  ],
  analogi: `Dokter memeriksa ratusan orang di sebuah desa.

Ia tidak bisa memeriksa semuanya dengan teliti dalam satu hari. Jadi ia mengukur tekanan darah dan berat badan dulu. Angkanya tidak menyebutkan penyakitnya. Orang dengan angka normal pun bisa sakit. Tetapi angka itu memberi tahu siapa yang sebaiknya diperiksa **duluan**.

Metrik kode adalah tensimeter, bukan diagnosis.`,
  latihan: [
    'Hitung n1, n2, N1, N2, V, D, dan E untuk baris `luas = 3.14 * r * r`.',
    'Sebuah fungsi punya n1 = 10, n2 = 8, N1 = 40, N2 = 32. Hitung V, D, E, dan taksiran panjangnya. Bandingkan taksiran itu dengan panjang sebenarnya.',
    'Tiga modul punya usaha 12.000, 6.000, dan 2.000. Bagi 40 jam pengujian menurut Halstead. Kapan pembagian ini sebaiknya tidak diikuti?',
    'Hitung maintainability index skala 0 sampai 100 untuk V = 800, V(G) = 12, dan LOC = 40. Apa warnanya, dan apa pendapatmu?',
    'Tulis dua versi fungsi yang hasilnya sama, dengan usaha Halstead yang berbeda jauh. Buktikan dengan pengukur di contoh kode.'
  ],
  kunci: [
    {
      petunjuk: `Operatornya \`=\` dan \`*\`. Huruf r muncul dua kali.`,
      jawab: `- Operator: \`=\` satu kali, \`*\` dua kali. **n1 = 2, N1 = 3**
- Operand: luas, 3.14, r, r. **n2 = 3, N2 = 4**

V = 7 × log₂ 5 = 7 × 2,322 = **16,3**

D = (2 / 2) × (4 / 3) = **1,33**

E = 16,25 × 1,333 = **21,7**

Kesulitannya sedikit di atas 1 hanya karena r dipakai dua kali.`
    },
    {
      petunjuk: 'n = 18 dan N = 72. Gunakan log₂ 18 ≈ 4,17.',
      jawab: `- V = 72 × 4,17 = **300**
- D = (10 / 2) × (32 / 8) = 5 × 4 = **20**
- E = 300,2 × 20 ≈ **6.005**
- Taksiran panjang = 10 × log₂ 10 + 8 × log₂ 8 = 33,2 + 24 = **57,2**

Panjang sebenarnya 72, lebih besar sekitar 26 persen dari taksirannya. Itu petunjuk bahwa ada pengulangan: setiap operand dipakai rata-rata 4 kali. Periksa apakah ada potongan yang ditulis berulang.`
    },
    {
      petunjuk: 'Bagi tiap usaha dengan jumlah semuanya, yaitu 20.000.',
      jawab: `- 12.000 / 20.000 = 60 persen, jadi **24 jam**
- 6.000 / 20.000 = 30 persen, jadi **12 jam**
- 2.000 / 20.000 = 10 persen, jadi **4 jam**

**Jangan diikuti begitu saja** kalau modul yang kecil justru yang paling berbahaya, misalnya pembayaran atau hak akses. Halstead hanya melihat bentuk kodenya, bukan akibat kalau salah. Pertimbangkan juga modul yang sering berubah dan yang dulu banyak cacatnya.`
    },
    {
      petunjuk: 'Pakai logaritma natural. ln 800 ≈ 6,685 dan ln 40 ≈ 3,689.',
      jawab: `- Volume: 5,2 × 6,685 = 34,8
- Percabangan: 0,23 × 12 = 2,8
- Baris: 16,2 × 3,689 = 59,8

MI = 171 − 34,8 − 2,8 − 59,8 = 73,7

Skala 0 sampai 100: 73,7 × 100 / 171 = **43**, jadi **hijau**.

Tetapi V(G) 12 berarti butuh paling sedikit 12 kasus uji untuk satu fungsi. Batas yang sering dipakai adalah 10. Jadi walaupun hijau, fungsi ini tetap layak dipecah. Warnanya tidak cukup dipakai sendirian.`
    },
    {
      petunjuk: 'Coba hitungan yang bisa ditulis dengan perulangan panjang, lalu dengan fungsi bawaan.',
      bahasa: 'python',
      kode: `import io, keyword, tokenize
from collections import Counter
from math import log2

PANJANG = '''
def rata(daftar):
    jumlah = 0
    banyak = 0
    i = 0
    while i < len(daftar):
        jumlah = jumlah + daftar[i]
        banyak = banyak + 1
        i = i + 1
    if banyak == 0:
        return 0
    hasil = jumlah / banyak
    return hasil
'''
PENDEK = '''
def rata(daftar):
    return sum(daftar) / len(daftar) if daftar else 0
'''

def usaha(kode):
    op, nd = Counter(), Counter()
    for t in tokenize.generate_tokens(io.StringIO(kode).readline):
        if t.type == tokenize.OP and t.string not in ")]}": op[t.string] += 1
        elif t.type == tokenize.NAME: (op if keyword.iskeyword(t.string) else nd)[t.string] += 1
        elif t.type in (tokenize.NUMBER, tokenize.STRING): nd[t.string] += 1
    N1, N2 = sum(op.values()), sum(nd.values())
    return len(op) / 2 * N2 / len(nd) * (N1 + N2) * log2(len(op) + len(nd))

a, b = {}, {}
exec(PANJANG, a); exec(PENDEK, b)
print("hasil sama:", all(a["rata"](d) == b["rata"](d) for d in ([], [5], [1, 2, 6], [2.5, 4])))
print(f"usaha: panjang {usaha(PANJANG):.0f}, pendek {usaha(PENDEK):.0f}")`,
      keluaran: `hasil sama: True
usaha: panjang 4263, pendek 341`,
      catatan: `Sebagian pekerjaannya **pindah** ke \`sum\` dan \`len\`, yang sudah diuji orang lain. Itu keuntungan yang nyata. Kalau usahanya hanya dipindahkan ke fungsi buatanmu sendiri di berkas lain, jumlah keseluruhannya belum tentu turun.`
    }
  ]
});

TOPICS.push({
  id: 'ukpl-metrik-rancangan',
  judul: 'Metrik Rancangan, Antarmuka & Perawatan',
  kategori: 'ukpl',
  tag: [
    'Card Glass',
    'fan-out',
    'morfologi',
    'coupling',
    'cohesion',
    'layout appropriateness',
    'software maturity index',
    'metrik CK',
    'perawatan',
    'MTTR'
  ],
  ringkas: 'Menilai bentuk sistem dari diagram modulnya, tata letak layar dari kebiasaan pemakainya, dan kematangan rilis dari jumlah modul yang masih berubah.',
  fungsi: `**Memindahkan kotak di diagram gratis. Memindahkannya setelah menjadi kode butuh berminggu-minggu.**

Terpakai di:

- **Meninjau rancangan** — modul mana yang mengendalikan terlalu banyak modul lain
- **Menata tombol di layar** — yang sering dipakai berurutan sebaiknya berdekatan
- **Memutuskan kapan berhenti menambah fitur** — indeks kematangan menunjukkan apakah produknya sudah tenang
- **Kuliah UKPL** — arsitektur, komponen, antarmuka, dan perawatan adalah empat bagian dari metriknya`,
  feynman: {
    inti: `Sebuah dapur restoran.

**Rancangan arsitektur**: satu kepala koki yang harus memberi perintah kepada 9 orang akan kewalahan. Lebih baik ia mengatur 3 orang, dan masing-masing mengatur 2 orang.

**Rancangan antarmuka**: garam dan kompor dipakai berurutan 100 kali sehari. Kalau garamnya di ujung ruangan, koki berjalan berkilo-kilometer setiap hari.

**Perawatan**: di bulan pertama, tata letaknya diubah setiap hari. Setahun kemudian hampir tidak ada yang diubah. Dapurnya sudah **matang**.

Ketiganya bisa dihitung, tanpa mencicipi masakannya.`,
    istilah: [
      {
        awam: 'jumlah orang yang diperintah langsung',
        teknis: 'fan-out'
      },
      {
        awam: 'jalan kaki koki seharian',
        teknis: 'biaya tata letak'
      },
      {
        awam: 'tata letak terbaik dibanding yang sekarang',
        teknis: 'layout appropriateness (LA)'
      },
      {
        awam: 'dapurnya sudah jarang diubah',
        teknis: 'software maturity index (SMI)'
      },
      {
        awam: 'seberapa bergantung pada orang lain',
        teknis: 'coupling'
      },
      {
        awam: 'satu orang satu keahlian',
        teknis: 'cohesion'
      }
    ],
    uji: [
      'Kenapa fan-out dikuadratkan, tidak cukup dijumlahkan?',
      'Apa artinya LA 60?',
      'Kenapa SMI yang turun tidak selalu kabar buruk?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung kompleksitas Card dan Glass, layout appropriateness, dan indeks kematangan, lalu menyebut tindakan yang tepat dari tiap angka.',
    alat: [
      'Diagram modul sebuah aplikasi',
      'Kertas dan penggaris',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Gambar pohon modulnya',
        isi: 'Siapa memanggil siapa. Hitung anak langsung dari tiap modul.'
      },
      {
        judul: 'Hitung kompleksitas strukturnya',
        isi: 'Kuadratkan fan-out setiap modul. Cari yang terbesar.'
      },
      {
        judul: 'Catat kebiasaan pemakai',
        isi: 'Dari satu tombol, tombol mana yang biasanya ditekan berikutnya?'
      },
      {
        judul: 'Hitung biaya tata letaknya',
        isi: 'Jumlahkan sering × jarak untuk setiap pasangan.'
      },
      {
        judul: 'Cari tata letak terbaik',
        isi: 'Untuk lima tombol, komputer bisa mencoba semua susunannya.'
      },
      {
        judul: 'Hitung indeks kematangan',
        isi: 'Dari catatan Git: berapa modul yang ditambah, diubah, dan dihapus di rilis ini?'
      }
    ],
    cek: [
      'Kamu bisa menunjuk modul yang sebaiknya dipecah',
      'Kamu bisa menjelaskan LA dengan contoh tombol',
      'SMI yang kamu hitung cocok dengan riwayat perubahannya'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Metrik arsitektur (Card dan Glass)**

| Ukuran | Rumus | Artinya |
|---|---|---|
| Struktural | S = fan-out² | beban mengatur modul di bawahnya |
| Data | D = v / (fan-out + 1) | beban data yang keluar masuk, v banyaknya variabel |
| Sistem | C = S + D | gabungannya |

**Bentuk pohon modul (Fenton)**

- **Ukuran**: jumlah simpul + jumlah garis
- **Kedalaman**: jalur terpanjang dari atas ke bawah
- **Lebar**: jumlah simpul terbanyak di satu tingkat
- **Garis per simpul**: makin besar, makin padat ketergantungannya

Fan-in, fan-out, dan ketidakstabilan dari daftar \`import\` dibahas di topik **Metrik Desain RPL**.

**Metrik komponen**

- **Cohesion**: seberapa banyak bagian modul yang mengurus data yang sama. Bisa dihitung dari potongan kode yang dipakai bersama oleh semua keluarannya.
- **Coupling (Dhama)**: \`mc = 1 / M\`, dengan M = data masuk + 2 × kendali masuk + data keluar + 2 × kendali keluar + data global + 2 × kendali global + modul yang dipanggil + modul yang memanggil.

Hati-hati membacanya: mc yang **kecil** berarti coupling **tinggi**. Supaya lebih wajar, kadang dipakai C = 1 − mc.

**Metrik berorientasi objek (Chidamber dan Kemerer)**

| Metrik | Yang dihitung | Kalau besar |
|---|---|---|
| WMC | jumlah kerumitan semua method | kelasnya mengurus terlalu banyak |
| DIT | kedalaman pewarisan | perilakunya sulit ditebak |
| NOC | jumlah anak langsung | perubahan di induk berdampak luas |
| CBO | jumlah kelas lain yang dipakai | sulit diuji sendiri |
| RFC | method yang bisa terpanggil dari satu pesan | banyak yang harus diuji |
| LCOM | method yang tidak berbagi data | kelasnya perlu dipecah |

**Metrik antarmuka**

**Layout appropriateness** (Sears) membandingkan tata letakmu dengan yang terbaik:

- biaya = jumlah dari (seberapa sering berpindah × jarak perpindahannya)
- **LA = 100 × biaya terbaik / biaya tata letakmu**

LA 100 berarti sudah yang terbaik. LA 60 berarti pemakai menempuh jarak sekitar 1,7 kali yang seharusnya. Angka ini hanya melihat jarak. Kebiasaan, keterbacaan, dan keamanan harus dinilai sendiri: tombol Hapus sebaiknya **jangan** ditempel di sebelah Simpan, walaupun LA-nya bagus.

**Metrik perawatan**

**Software maturity index**:

\`SMI = (MT − (Fa + Fc + Fd)) / MT\`

- MT: jumlah modul di rilis ini
- Fa, Fc: modul yang ditambah dan yang diubah
- Fd: modul dari rilis sebelumnya yang dihapus

Makin dekat ke 1, makin stabil. Yang dibaca adalah **arahnya** dari rilis ke rilis.

Empat jenis perawatan perlu dicatat terpisah:

| Jenis | Contoh |
|---|---|
| Korektif | memperbaiki cacat |
| Adaptif | menyesuaikan dengan PHP versi baru |
| Perfektif | menambah fitur yang diminta |
| Preventif | merapikan kode sebelum bermasalah |

Ukuran lainnya: **MTTR** (rata-rata waktu memperbaiki), jumlah permintaan perubahan yang menumpuk, dan persentase perbaikan yang menimbulkan cacat baru.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def struktural(pohon): return sum(len(anak) ** 2 for anak in pohon.values())

rata = {"utama": list("abcdefghi")}
bertingkat = {"utama": ["x", "y", "z"], "x": list("abc"), "y": list("def"), "z": list("ghi")}
print("satu mengatur sembilan :", struktural(rata))
print("dibuat bertingkat      :", struktural(bertingkat))`,
      penjelasan: `Kedua susunan punya sembilan pekerja. Yang pertama nilainya 81, yang kedua 36, walaupun jumlah modulnya **bertambah** tiga.

Kuadrat menghukum pemusatan. Modul yang mengatur sembilan modul lain harus tahu urutan, hasil, dan kegagalan semuanya. Dibagi empat, masing-masing cukup memikirkan tiga.`
    },
    {
      bahasa: 'python',
      kode: `def smi(jumlah, tambah, ubah, hapus): return (jumlah - (tambah + ubah + hapus)) / jumlah

rilis = [("1.0", 40, 40, 0, 0), ("1.1", 52, 12, 18, 0), ("1.2", 55, 4, 10, 1),
         ("2.0", 70, 20, 25, 5), ("2.1", 70, 0, 6, 0)]
for v, *angka in rilis:
    s = smi(*angka)
    print(f"{v}: SMI {s:.2f} {'#' * round(s * 30)}")`,
      penjelasan: `Rilis 1.0 selalu bernilai 0, karena semua modulnya baru. Angkanya naik sampai 1.2, lalu jatuh di 2.0.

Jatuhnya itu **wajar**: 2.0 memang rilis besar. Yang perlu dikhawatirkan adalah kalau rilis kecil seperti 2.1 ikut jatuh. Artinya perbaikan kecil masih menyentuh banyak tempat, dan uji regresinya harus lebih luas.`
    }
  ],
  kode: {
    python: String.raw`from itertools import permutations

# 1. Card dan Glass: modul -> (yang dipanggil, banyaknya variabel masuk dan keluar)
MODUL = {
    "kasir":     (["keranjang", "bayar", "struk", "stok", "promo"], 4),
    "keranjang": (["harga"], 5),
    "bayar":     (["bank", "catat"], 6),
    "struk":     ([], 3), "stok": ([], 4), "promo": ([], 3),
    "harga":     ([], 2), "bank": ([], 4), "catat": ([], 3),
}
print("modul       fan-out    S     D     C")
baris = {m: (len(a), len(a) ** 2, v / (len(a) + 1)) for m, (a, v) in MODUL.items()}
for m, (f, s, d) in sorted(baris.items(), key=lambda x: -(x[1][1] + x[1][2]))[:4]:
    print(f"{m:<12}{f:>6}{s:>6}{d:>6.1f}{s + d:>6.1f}")

def kedalaman(m): return 1 + max(map(kedalaman, MODUL[m][0]), default=0)
garis = sum(len(a) for a, _ in MODUL.values())
print(f"ukuran {len(MODUL) + garis}, kedalaman {kedalaman('kasir')}, garis per simpul {garis / len(MODUL):.2f}")

# 2. Layout appropriateness: lima tombol berjajar
SERING = {("Cari", "Saring"): 60, ("Saring", "Buka"): 45, ("Buka", "Sunting"): 30,
          ("Sunting", "Simpan"): 28, ("Cari", "Buka"): 25, ("Simpan", "Cari"): 20}
def biaya(letak):
    di = {t: i for i, t in enumerate(letak)}
    return sum(n * abs(di[a] - di[b]) for (a, b), n in SERING.items())

sekarang = ("Simpan", "Saring", "Sunting", "Cari", "Buka")
terbaik = min(permutations(sekarang), key=biaya)
print("\nsekarang:", " ".join(sekarang), "| biaya", biaya(sekarang))
print("terbaik :", " ".join(terbaik), "| biaya", biaya(terbaik))
print(f"LA = {100 * biaya(terbaik) / biaya(sekarang):.0f}")

# 3. Coupling Dhama
def mc(di=0, ci=0, do=0, co=0, gd=0, gc=0, w=0, r=1):
    return 1 / (di + 2 * ci + do + 2 * co + gd + 2 * gc + w + r)
print("\nmodul                              mc   1 - mc")
for nama, k in (("satu masukan, satu keluaran", dict(di=1, do=1)),
                ("ditambah dua penanda kendali", dict(di=1, do=1, ci=2)),
                ("lima global, memanggil 3 modul", dict(di=1, do=1, ci=2, gd=5, w=3))):
    print(f"{nama:<32}{mc(**k):>6.2f}{1 - mc(**k):>8.2f}")`
  },
  output: `modul       fan-out    S     D     C
kasir            5    25   0.7  25.7
bayar            2     4   2.0   6.0
stok             0     0   4.0   4.0
bank             0     0   4.0   4.0
ukuran 17, kedalaman 3, garis per simpul 0.89

sekarang: Simpan Saring Sunting Cari Buka | biaya 456
terbaik : Simpan Sunting Buka Saring Cari | biaya 293
LA = 64

modul                              mc   1 - mc
satu masukan, satu keluaran       0.33    0.67
ditambah dua penanda kendali      0.14    0.86
lima global, memanggil 3 modul    0.07    0.93`,
  proyek: [
    {
      nama: 'Indeks kematangan GTAVerse setelah perbaikan cacat',
      isi: `GTAVerse punya 13 controller. Saat kelompokku memperbaiki cacat hasil UAT, catatan perubahannya menunjukkan hanya **satu** controller yang diubah, dan tidak ada yang ditambah atau dihapus. Kalau controller dianggap sebagai modul:

SMI = (13 − 1) / 13 = **0,92**

Perubahannya memang kecil: hitungan kategori dibatasi ke artikel yang sudah terbit. Selain itu, satu pengaturan sesi diganti dan satu tes regresi ditambahkan. Keduanya tidak ikut dihitung karena bukan controller.

Angka 0,92 cocok dengan hasil uji regresinya, yang tidak menemukan kerusakan baru. Tetapi aku tidak punya angka rilis sebelumnya, jadi yang ini baru satu titik. SMI baru bercerita kalau ada beberapa titik.`
    },
    {
      nama: 'Lima tombol, 120 susunan (percobaan untuk catatan ini)',
      isi: `Lima tombol berjajar punya 120 susunan. Program mencoba semuanya. Tata letak awalnya berbiaya 456, dan yang terbaik 293, jadi **LA-nya 64**.

Yang terbaik urutannya Simpan, Sunting, Buka, Saring, Cari. Itu persis urutan kerjanya: cari, saring, buka, sunting, simpan, hanya saja dari kanan ke kiri.

Susunan sebaliknya punya biaya yang sama persis, karena jaraknya sama. Bagi pembaca yang membaca dari kiri ke kanan, versi yang dimulai dari Cari jelas lebih wajar. Rumusnya tidak tahu itu. Manusialah yang harus memilih di antara keduanya.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menata tombol hanya mengikuti LA.',
      kenapa: 'LA hanya menghitung jarak. Tombol berbahaya bisa berakhir di sebelah tombol yang paling sering ditekan.',
      benar: 'Pakai LA untuk tombol yang aman, lalu pisahkan tombol yang merusak.'
    },
    {
      salah: 'Membaca mc yang besar sebagai coupling yang tinggi.',
      kenapa: 'mc adalah kebalikan dari M. Nilainya justru mengecil saat ketergantungannya bertambah.',
      benar: 'Pakai 1 − mc, atau sebutkan arahnya dengan jelas.'
    },
    {
      salah: 'Menganggap SMI rendah berarti rilisnya buruk.',
      kenapa: 'Rilis yang memang menambah fitur besar pasti menurunkannya.',
      benar: 'Bandingkan dengan tujuan rilisnya, dan lihat arahnya selama beberapa rilis.'
    },
    {
      salah: 'Memecah modul hanya supaya fan-out-nya turun.',
      kenapa: 'Muncul modul perantara yang tidak mengerjakan apa pun, dan pohonnya bertambah dalam.',
      benar: 'Pecah kalau ada tanggung jawab yang memang berbeda.'
    }
  ],
  analogi: `Memeriksa sebuah kota dari peta, sebelum berjalan di dalamnya.

**Card dan Glass**: persimpangan dengan sembilan jalan pasti macet.
**Layout appropriateness**: pasar dan terminal yang setiap hari didatangi berurutan terletak di dua ujung kota.
**Indeks kematangan**: di kota yang baru dibangun, jalannya dibongkar setiap bulan. Di kota yang sudah tua, hanya ada penambalan.

Petanya tidak memberi tahu apakah warganya bahagia. Tetapi tiga masalah itu sudah terlihat sebelum ada yang mengeluh.`,
  latihan: [
    'Modul utama memanggil 6 modul dan punya 14 variabel masuk dan keluar. Hitung S, D, dan C. Lalu hitung S keseluruhan kalau pekerjaannya dibagi ke 2 modul perantara yang masing-masing memanggil 3 modul.',
    'Sebuah rilis punya 940 modul: 90 diubah, 40 ditambah, dan 12 modul lama dihapus. Hitung SMI-nya. Rilis sebelumnya 0,91. Apa yang kamu tanyakan ke tim?',
    'Tiga tombol A, B, C berjajar dengan jarak 1. Perpindahan A ke B terjadi 10 kali, A ke C 40 kali, dan B ke C 5 kali. Hitung LA susunan A B C dan cari yang terbaik.',
    'Sebuah kelas punya WMC 60, CBO 14, dan LCOM tinggi. Ceritakan kelas seperti apa itu, dan apa yang kamu lakukan.',
    'Golongkan jenis perawatannya: memperbaiki hitungan kategori yang salah, pindah ke Laravel versi baru, menambah ekspor PDF, memecah controller 900 baris. Jenis mana yang sebaiknya ditambah kalau perbaikan cacat terus meningkat?'
  ],
  kunci: [
    {
      petunjuk: 'Setelah dibagi, jumlahkan fan-out kuadrat dari tiga modul: utama dan dua perantara.',
      jawab: `- S = 6² = **36**
- D = 14 / (6 + 1) = **2**
- C = 36 + 2 = **38**

Setelah dibagi: utama mengatur 2 modul, dan masing-masing perantara mengatur 3 modul. S keseluruhan = 2² + 3² + 3² = **22**.

Turun dari 36 ke 22, tetapi kedalamannya bertambah satu tingkat. Itu sepadan kalau kedua perantara punya tanggung jawab yang jelas, misalnya "pembayaran" dan "pengiriman".`
    },
    {
      petunjuk: 'Jumlahkan ketiga jenis perubahan, lalu kurangkan dari 940.',
      jawab: `SMI = (940 − (40 + 90 + 12)) / 940 = 798 / 940 = **0,85**

Turun dari 0,91. Yang ditanyakan:

- Apakah rilis ini memang menambah fitur besar? Kalau ya, penurunannya wajar.
- Dari 90 modul yang diubah, berapa yang karena perbaikan cacat? Kalau banyak, rilis sebelumnya bermasalah.
- Apakah modul yang sama terus berubah di setiap rilis? Itu calon untuk dirancang ulang.
- Apakah cakupan uji regresinya sudah sebanding dengan 142 perubahan itu?`
    },
    {
      petunjuk: 'Hitung biaya untuk A B C, A C B, dan B A C. Susunan sebaliknya sama biayanya.',
      jawab: `- **A B C**: 10 × 1 + 40 × 2 + 5 × 1 = **95**
- **A C B**: 10 × 2 + 40 × 1 + 5 × 1 = **65**
- **B A C**: 10 × 1 + 40 × 1 + 5 × 2 = **60**

Yang terbaik B A C. LA susunan A B C = 100 × 60 / 95 = **63**.

Pasangan yang paling sering, yaitu A dan C, harus berdampingan. Lalu B diletakkan di sebelah A, karena A lebih sering menuju B daripada C.`
    },
    {
      petunjuk: 'Baca ketiganya bersama: banyak kerjanya, banyak kenalannya, dan bagian-bagiannya tidak saling berhubungan.',
      jawab: `Itu **kelas serba bisa**. Method-nya banyak dan rumit, ia memakai 14 kelas lain, dan method-nya tidak berbagi data. Artinya beberapa pekerjaan yang tidak berhubungan ditumpuk di satu tempat. Namanya sering berakhiran Manager atau Helper.

**Yang dilakukan**

1. Tulis dulu uji yang menjaga perilakunya sekarang.
2. Kelompokkan method menurut data yang dipakainya bersama.
3. Pindahkan satu kelompok ke kelas baru, lalu jalankan ujinya.
4. Ulangi, satu kelompok setiap kali.

Setelah selesai, ukur lagi. WMC dan CBO tiap kelas seharusnya turun.`
    },
    {
      petunjuk: 'Tanyakan apa pemicunya: cacat, lingkungan, permintaan, atau pencegahan?',
      jawab: `- Memperbaiki hitungan kategori: **korektif**
- Pindah ke Laravel versi baru: **adaptif**
- Menambah ekspor PDF: **perfektif**
- Memecah controller 900 baris: **preventif**

Kalau perbaikan cacat terus meningkat, tambah yang **preventif**. Mulai dari modul yang paling sering muncul di laporan cacat, bukan dari yang terlihat paling jelek. Beri juga waktu untuk menulis uji regresinya.`
    }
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
  ],
  kunci: [
    {
      petunjuk: 'Ada enam. Kelompokkan: siapa yang menilai, dan apa yang menjadi acuannya.',
      jawab: `| Bentuk | Pelaksana atau acuan |
|---|---|
| User acceptance testing | pemakai |
| Operational acceptance testing | pengelola sistem |
| Contractual acceptance testing | pihak yang ditentukan kontrak |
| Regulatory acceptance testing | mengacu pada peraturan, kadang disaksikan pengawas |
| Alpha testing | pemakai atau tim lain, di tempat pengembang |
| Beta testing | pemakai, di tempatnya sendiri |`
    },
    {
      petunjuk: 'Satu untuk alur berhasil, satu untuk tautan yang tidak berlaku, satu untuk mencegah kebocoran informasi.',
      jawab: `**1. Berhasil mengganti sandi**

- Given Ani punya tautan reset yang masih berlaku
- When ia mengirim sandi baru sepanjang 12 karakter
- Then ia bisa masuk dengan sandi baru, dan sandi lamanya ditolak

**2. Tautan hanya bisa dipakai sekali**

- Given Ani sudah mengganti sandi lewat sebuah tautan
- When ia membuka tautan yang sama lagi
- Then sistem menolak dan menawarkan permintaan baru

**3. Email yang tidak terdaftar tidak dibocorkan**

- Given alamat x@contoh.test tidak terdaftar
- When seseorang meminta reset untuk alamat itu
- Then pesannya sama persis dengan pesan untuk alamat yang terdaftar

Kriteria ketiga mencegah orang luar memakai formulir ini untuk mengetahui siapa saja yang punya akun.`
    },
    {
      petunjuk: 'Skor maksimum = responden × butir × nilai tertinggi.',
      jawab: `Skor maksimum: 15 × 5 × 5 = **375**

Persentase: 290 / 375 × 100% = **77,3%**

Rata-ratanya 290 / 75 = 3,87 dari 5. Ingat bahwa angka terendah yang mungkin adalah 20 persen, bukan nol.`
    },
    {
      petunjuk: 'Apa yang terjadi kalau semua orang memilih nilai paling rendah?',
      jawab: `Nilai terendahnya 1, bukan 0. Kalau semua responden memilih 1 pada skala 1–4, hasilnya 1/4 = **25 persen**. Tidak ada jawaban yang lebih rendah.

Pada skala 1–5, terendahnya 1/5 = **20 persen**.

Kalau ingin persentase yang benar-benar mulai dari 0, pakai (rata-rata − 1) / (nilai tertinggi − 1). Rata-rata 2,5 pada skala 1–4 menjadi 50 persen, bukan 62,5 persen. Sebutkan rumus mana yang dipakai, karena hasilnya berbeda.`
    },
    {
      petunjuk: `Hitung keduanya dengan \`statistics.pstdev\`, seperti di contoh kode.`,
      bahasa: 'python',
      kode: `import statistics

asli = [4, 4, 1, 1, 4, 1, 4, 4, 1, 4, 1, 4]
baru = [3] * 6 + [2] * 6
for nama, s in (("asli", asli), ("baru", baru)):
    print(f"{nama}: P = {sum(s) / (len(s) * 4) * 100:.2f}%, simpangan baku = {statistics.pstdev(s):.2f}, sebaran 1-4 = {[s.count(n) for n in (1, 2, 3, 4)]}")`,
      keluaran: `asli: P = 68.75%, simpangan baku = 1.48, sebaran 1-4 = [5, 0, 0, 7]
baru: P = 62.50%, simpangan baku = 0.50, sebaran 1-4 = [0, 6, 6, 0]`,
      catatan: `Persentasenya tidak jauh berbeda, tetapi ceritanya berlawanan. Data asli terbelah: tujuh orang sangat puas, dan lima orang sangat tidak puas. Data baru seragam: semuanya biasa saja.

Tindakannya juga berbeda. Untuk yang asli, cari tahu apa yang membedakan lima orang itu. Mungkin perangkat atau jaringannya. Untuk yang baru, perbaiki pengalamannya secara umum.`
    },
    {
      petunjuk: 'Media lulus 23 dari 25. Syaratnya harus menyebut kasus yang mana, siapa, kapan, dan apa akibatnya kalau tidak dipenuhi.',
      jawab: `Modul Media lulus 92 persen, di bawah batas 95 persen, dan tidak punya cacat kritis terbuka.

**Contoh syarat** (kasusnya rekaan):

1. Dua kasus yang gagal, yaitu unggah berkas di atas 5 MB dan nama berkas dengan spasi, diperbaiki paling lambat **7 hari kerja** setelah berita acara ditandatangani.
2. Kedua kasus itu diuji ulang, dan seluruh 25 kasus Media dijalankan lagi.
3. Selama menunggu, halaman unggah menampilkan batas ukuran berkasnya.
4. Kalau tenggatnya lewat, modul Media dianggap **belum diterima**, dan pembayaran tahap akhirnya ditunda.

Nomor 4 yang membuatnya menjadi syarat. Tanpa akibat, ia hanya permintaan.`
    },
    {
      petunjuk: 'Persentasenya bergerak dari 25 sampai 100. Bagi jarak 75 itu, bukan 100.',
      jawab: `Lebar setiap pita: (100 − 25) / 5 = **15**.

| Persentase | Rata-rata | Interpretasi |
|---|---|---|
| 25 sampai 40 | 1,0 sampai 1,6 | sangat kurang |
| di atas 40 sampai 55 | di atas 1,6 sampai 2,2 | kurang |
| di atas 55 sampai 70 | di atas 2,2 sampai 2,8 | cukup |
| di atas 70 sampai 85 | di atas 2,8 sampai 3,4 | baik |
| di atas 85 sampai 100 | di atas 3,4 sampai 4,0 | sangat baik |

Tulis "di atas 40", bukan "41". Dengan begitu nilai seperti 40,5 tetap punya tempat. Tetapkan pita ini **sebelum** kuesionernya disebar.`
    },
    {
      petunjuk: `Salin jawaban mentahnya per butir, lalu ganti isi kamus \`JAWAB\` di bawah ini.`,
      bahasa: 'python',
      kode: `import statistics

JAWAB = {                                   # rekaan; ganti dengan data kelompokmu, tanpa nama responden
    "mudah dipelajari": [4, 3, 4, 4, 3, 4, 3, 4, 4, 3],
    "tampilan jelas":   [3, 3, 3, 4, 3, 3, 2, 3, 3, 3],
    "cepat merespons":  [4, 1, 4, 4, 1, 4, 1, 4, 4, 2],
}
print(f"{'butir':<18}{'P':>7}{'SB':>6}  1 2 3 4")
for butir, s in JAWAB.items():
    sb = statistics.pstdev(s)
    print(f"{butir:<18}{sum(s) / len(s) / 4 * 100:>6.1f}%{sb:>6.2f}  {' '.join(str(s.count(n)) for n in (1, 2, 3, 4))}{'  <- terbelah' if sb > 1 else ''}")`,
      keluaran: `butir                   P    SB  1 2 3 4
mudah dipelajari    90.0%  0.49  0 0 4 6
tampilan jelas      75.0%  0.45  0 1 8 1
cepat merespons     72.5%  1.37  3 1 0 6  <- terbelah`,
      catatan: `Simpangan baku di atas 1 pada skala 1–4 adalah tanda untuk melihat sebarannya. Itu patokan praktis, bukan aturan baku.

Kalau yang tersisa hanya totalnya, simpangan baku tidak bisa dihitung. Karena itu simpan jawaban mentahnya sejak awal.`
    }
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
  ],
  kunci: [
    {
      petunjuk: 'Bayangkan orang lain harus mengulangi cacatnya tanpa bertanya kepadamu.',
      jawab: `Untuk cacat yang ditemukan saat pengujian, isinya antara lain:

- nomor unik, judul singkat, tanggal, dan pelapornya
- apa yang diuji dan **lingkungannya**
- konteks saat ditemukan, misalnya kasus uji atau tahapnya
- uraian kegagalan supaya bisa **diulangi**, beserta bukti seperti tangkapan layar atau log
- **hasil yang diharapkan** dan **hasil sebenarnya**
- **severity** dan **priority**
- status dan rujukannya, misalnya nomor kasus uji

Kalau waktunya sempit, dahulukan langkah mengulanginya, hasil yang diharapkan, hasil sebenarnya, dan lingkungannya.`
    },
    {
      petunjuk: 'Severity: seberapa parah akibatnya. Priority: seberapa cepat harus diperbaiki.',
      jawab: `**Severity tinggi, priority rendah**: aplikasi musik langsung tertutup kalau dipasang di tablet keluaran sepuluh tahun lalu. Akibatnya total, tetapi pemakainya hampir tidak ada.

**Severity rendah, priority tinggi**: aplikasi belanja menulis "Diskon 80%" di spanduk, padahal promonya 8%. Tidak ada fungsi yang rusak, tetapi dilihat semua orang dan bisa memicu tuntutan. Harus diperbaiki hari itu juga.`
    },
    {
      petunjuk: 'Yang kosong ada empat: langkah, diharapkan, lingkungan, dan priority. Judulnya juga masih kabur.',
      jawab: `| Kolom | Isi |
|---|---|
| ID | DEF-02 |
| Judul | Menyimpan artikel tanpa gambar menampilkan galat 500 |
| Langkah | 1) masuk sebagai editor, 2) buka Artikel Baru, 3) isi judul dan isi, gambar dikosongkan, 4) tekan Simpan |
| Diharapkan | artikel tersimpan sebagai draf, karena gambar tidak wajib |
| Aktual | halaman galat 500, isian hilang, artikel tidak tersimpan |
| Lingkungan | Chrome 131, Windows 11, server uji |
| Severity | kritis |
| Priority | tinggi |

Judul "Tombol simpan error" diganti supaya menyebut **kapan** terjadinya. Kalau kata "tanpa gambar" ternyata keliru, laporannya tetap bisa diperiksa. Isian ini rekaan, karena laporan aslinya memang tidak menyebutkannya.`
    },
    {
      petunjuk: `Periksa kunci \`duplikat\` di kamus \`SAH\`. Adakah?`,
      bahasa: 'python',
      kode: `SAH = {
    "baru": {"terbuka", "ditolak", "duplikat", "ditunda"},
    "terbuka": {"diperbaiki", "ditunda", "ditolak"},
    "diperbaiki": {"menunggu uji konfirmasi"},
    "menunggu uji konfirmasi": {"ditutup", "dibuka ulang"},
    "dibuka ulang": {"diperbaiki"},
    "ditunda": {"terbuka"},
}
r = ["baru", "duplikat", "terbuka", "diperbaiki", "ditutup"]
for a, b in zip(r, r[1:]):
    print(f"{a} -> {b}: {'sah' if b in SAH.get(a, set()) else 'TIDAK SAH'}")`,
      keluaran: `baru -> duplikat: sah
duplikat -> terbuka: TIDAK SAH
terbuka -> diperbaiki: sah
diperbaiki -> ditutup: TIDAK SAH`,
      catatan: `**Tidak sah.** Dari baru ke duplikat boleh, tetapi duplikat tidak punya jalan keluar. Ia status akhir. Pelanggaran lamanya juga masih ada: diperbaiki langsung ditutup, tanpa uji konfirmasi.

Kalau sebuah laporan ternyata salah ditandai duplikat, tabelnya perlu ditambah, misalnya duplikat → terbuka. Putuskan bersama tim, jangan dilewati diam-diam.`
    },
    {
      petunjuk: 'Yang satu mengulangi langkah cacatnya. Yang lain memeriksa tetangganya.',
      jawab: `- **Uji konfirmasi**: apakah cacatnya sudah hilang?
- **Uji regresi**: apakah perbaikannya merusak yang lain?

Misalnya cacatnya "email dengan huruf besar tidak bisa masuk".

**Konfirmasi**: ulangi persis dengan ANI@contoh.test, lalu dengan ani@contoh.test.

**Regresi**:

- sandi salah tetap ditolak
- pemblokiran setelah 5 kali gagal tetap bekerja
- reset sandi dan pendaftaran, karena keduanya juga memakai email
- keluar, dan masa berlaku sesi
- halaman admin tetap menolak pengguna biasa

Login dipakai semua bagian, jadi regresinya wajar lebih luas daripada perbaikan di halaman bantuan.`
    },
    {
      petunjuk: 'Umurnya 7, 1, 21, dan 3 hari. Hitung lagi tanpa yang 21.',
      jawab: `Dengan DEF-04: (7 + 1 + 21 + 3) / 4 = **8 hari**

Tanpa DEF-04: (7 + 1 + 3) / 3 = **3,7 hari**

Satu cacat menggandakan rata-ratanya. DEF-04 adalah **pencilan**: umurnya 21 hari, dan dua kali dibuka ulang. Itu tanda bahwa penyebabnya belum dipahami saat diperbaiki pertama kali, atau perbaikannya hanya menutup gejalanya.

Jangan dibuang dari laporan. Laporkan median (5 hari) di samping rata-ratanya, dan bahas DEF-04 secara khusus.`
    },
    {
      petunjuk: 'Tulis arti setiap tingkat di kelompokmu dengan kalimat, baru cocokkan. Jangan mencocokkan dari namanya.',
      jawab: `Contoh pemetaannya:

| Istilah kelompok | Artinya | Skala baku |
|---|---|---|
| Blocker | pekerjaan berhenti, tidak ada jalan lain | kritis |
| Major | fungsi utama salah, ada jalan memutar | tinggi |
| Minor | fungsi kecil terganggu | sedang |
| Trivial | hanya tampilan | rendah |

Rekap contoh: 1 blocker, 3 major, 4 minor, dan 2 trivial menjadi kritis 1, tinggi 3, sedang 4, rendah 2. Jumlahnya tetap **10**.

Dua hal yang diperiksa setelahnya: jumlahnya sama sebelum dan sesudah, dan tidak ada tingkat yang tidak punya padanan. Kalau dua anggota menilai cacat yang sama secara berbeda, perbaiki dulu kalimat artinya.`
    },
    {
      petunjuk: 'Satu kolom Trello menjadi satu status. Tulis dari kolom mana ke kolom mana kartu boleh dipindahkan.',
      bahasa: 'python',
      kode: `SAH = {                                   # kolom papan -> kolom tujuan yang boleh
    "Masuk": {"Dikerjakan", "Ditolak"},
    "Dikerjakan": {"Diuji"},
    "Diuji": {"Selesai", "Dikerjakan"},
}
RIWAYAT = {                               # rekaan; ganti dengan riwayat kartumu
    "Kartu 1": ["Masuk", "Dikerjakan", "Diuji", "Selesai"],
    "Kartu 2": ["Masuk", "Dikerjakan", "Selesai"],
    "Kartu 3": ["Masuk", "Dikerjakan", "Diuji", "Dikerjakan", "Diuji", "Selesai"],
}
for kartu, r in RIWAYAT.items():
    salah = [f"{a} -> {b}" for a, b in zip(r, r[1:]) if b not in SAH.get(a, set())]
    print(kartu + ":", "sah" if not salah else "TIDAK SAH " + ", ".join(salah), "| kembali dari Diuji:", sum(a == "Diuji" and b == "Dikerjakan" for a, b in zip(r, r[1:])))`,
      keluaran: `Kartu 1: sah | kembali dari Diuji: 0
Kartu 2: TIDAK SAH Dikerjakan -> Selesai | kembali dari Diuji: 0
Kartu 3: sah | kembali dari Diuji: 1`,
      catatan: `Kartu 2 melewati Diuji. Ini pelanggaran yang paling umum di papan kelompok, karena yang mengerjakan langsung menggeser kartunya ke Selesai.

Kartu 3 **sah**, walaupun bolak-balik. Kembali dari Diuji adalah hal yang wajar, dan justru bukti bahwa pengujiannya bekerja. Riwayat perpindahan kartu bisa dilihat di bagian aktivitas pada kartunya.`
    }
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
  ],
  kunci: [
    {
      petunjuk: 'Lihat isi kelasmu sendiri, lalu cari nama yang sama di induknya.',
      jawab: `Contoh dari aplikasi Android, kelas \`MainActivity\` yang mewarisi \`AppCompatActivity\`:

| Metode | Jenis | Yang diuji |
|---|---|---|
| \`muatDaftar()\` | baru | diuji lengkap |
| \`onCreate()\` | override | diuji menyeluruh, termasuk pemanggilan \`super.onCreate()\` |
| \`finish()\` | warisan | cukup interaksinya, misalnya data tersimpan sebelum halaman ditutup |

Di Android Studio, metode override ditandai kata \`override\` di Kotlin atau \`@Override\` di Java. Metode warisan tidak terlihat di berkasmu, jadi paling sering terlupa.`
    },
    {
      petunjuk: `Apa yang dibaca Python dari \`[]\` dan dari \`["judul kosong"]\` di dalam \`if\`?`,
      jawab: `\`terbitkan()\` bertanya kepada \`siap_terbit()\`: boleh terbit atau tidak? Di kelas induk, jawabannya True atau False.

Di \`Pengumuman\`, jawabannya diganti menjadi **daftar galat**. Di Python, daftar kosong dianggap False, dan daftar berisi dianggap True. Jadi artinya terbalik:

- tidak ada galat → \`[]\` → dianggap "belum siap" → ditolak
- ada galat → daftar berisi → dianggap "siap" → diterbitkan

Kode \`terbitkan()\` tidak berubah satu huruf pun. Yang berubah adalah **janji** yang diandalkannya.`
    },
    {
      petunjuk: 'Pisahkan dua pertanyaan: "boleh terbit?" dan "apa saja yang kurang?"',
      bahasa: 'python',
      kode: `class Dokumen:
    def __init__(self, judul, isi):
        self.judul, self.isi, self.status = judul, isi, "draf"
    def siap_terbit(self):
        return bool(self.judul) and bool(self.isi)
    def terbitkan(self):
        if not self.siap_terbit(): return False
        self.status = "terbit"
        return True

class Pengumuman(Dokumen):
    def __init__(self, judul, isi, berakhir=None):
        super().__init__(judul, isi)
        self.berakhir = berakhir
    def galat(self):                       # metode BARU: menjelaskan apa yang kurang
        return [pesan for ada, pesan in ((self.judul, "judul kosong"), (self.isi, "isi kosong"),
                                         (self.berakhir, "tanggal berakhir kosong")) if not ada]
    def siap_terbit(self):                 # override, janjinya tetap True atau False
        return not self.galat()

def uji_kontrak(kelas, **tambahan):
    lengkap, kosong = kelas("Rapat", "Pukul 09.00", **tambahan), kelas("", "Pukul 09.00", **tambahan)
    return [lengkap.status == "draf", lengkap.terbitkan() is True, lengkap.status == "terbit", kosong.terbitkan() is False]

print("Dokumen   ", sum(uji_kontrak(Dokumen)), "dari 4")
print("Pengumuman", sum(uji_kontrak(Pengumuman, berakhir="2026-12-31")), "dari 4")
print("galat     ", Pengumuman("", "Pukul 09.00").galat())`,
      keluaran: `Dokumen    4 dari 4
Pengumuman 4 dari 4
galat      ['judul kosong', 'tanggal berakhir kosong']`,
      catatan: `Daftar galatnya tidak hilang, hanya pindah ke metode sendiri. Versi ini juga memeriksa **isi**, yang terlupa di versi lama.

Satu hal tetap perlu dibicarakan. Pengumuman menuntut tanggal berakhir, dan itu syarat yang lebih ketat daripada induknya. Di sini masih wajar karena tanggalnya bagian dari cara membuat pengumuman. Pemanggilnya tetap menerima True atau False seperti yang dijanjikan.`
    },
    {
      petunjuk: `Panggil \`terbitkan()\` dua kali pada objek yang sama. Apa yang dikembalikan panggilan kedua?`,
      bahasa: 'python',
      kode: `class Dokumen:
    def __init__(self, judul, isi):
        self.judul, self.isi, self.status = judul, isi, "draf"
    def siap_terbit(self):
        return bool(self.judul) and bool(self.isi)
    def terbitkan(self):
        if not self.siap_terbit(): return False
        self.status = "terbit"
        return True

class DokumenBaru(Dokumen):
    def terbitkan(self):
        if self.status != "draf": return False
        return super().terbitkan()

for kelas in (Dokumen, DokumenBaru):
    d = kelas("Rapat", "Pukul 09.00")
    pertama, kedua = d.terbitkan(), d.terbitkan()
    print(f"{kelas.__name__:<12} pertama {pertama}, kedua {kedua} ->", "LULUS" if pertama and kedua is False else "GAGAL")`,
      keluaran: `Dokumen      pertama True, kedua True -> GAGAL
DokumenBaru  pertama True, kedua False -> LULUS`,
      catatan: `\`Dokumen\` **tidak lulus**, karena ia tidak pernah memeriksa statusnya. Perbaikannya satu baris di awal \`terbitkan()\`.

Di sini ditulis sebagai kelas kedua supaya bisa dibandingkan. Di proyekmu, ubah langsung di kelas induk, supaya semua subkelas ikut benar.`
    },
    {
      petunjuk: 'Pikirkan pemanggil yang hanya mengenal kelas induknya. Apa yang akan mengagetkannya?',
      jawab: `1. **Memperketat syarat masukan.** Induk menerima judul sepanjang apa pun, subkelas menolak yang di atas 20 huruf.
2. **Melonggarkan janji keluaran.** Induk selalu mengembalikan teks, subkelas kadang mengembalikan None.
3. **Mengubah arti nilai kembalian.** Induk mengembalikan True untuk berhasil, subkelas mengembalikan daftar galat.

Contoh kelas \`Pengumuman\` di halaman ini melanggar yang ketiga.`
    },
    {
      petunjuk: `Kelompokkan dulu: mana yang baru, override, dan warisan. Lalu siapa yang memanggil \`ringkasan()\`?`,
      bahasa: 'python',
      kode: `class Dokumen:
    def __init__(self, judul, isi):
        self.judul, self.isi, self.status = judul, isi, "draf"
    def siap_terbit(self):
        return bool(self.judul) and bool(self.isi)
    def terbitkan(self):
        if not self.siap_terbit(): return False
        self.status = "terbit"
        return True
    def ringkasan(self):
        return self.judul[:20]

class Berita(Dokumen):
    def ringkasan(self):
        return self.judul[:20] + ": " + self.isi[:30]

for nama in ("siap_terbit", "terbitkan", "ringkasan"):
    override = nama in Berita.__dict__
    memanggil = "ringkasan" in Dokumen.__dict__[nama].__code__.co_names
    print(f"{nama:<12}", "override: uji ulang menyeluruh" if override else "warisan: uji ulang interaksinya" if memanggil else "warisan: cukup uji yang ada")
b = Berita("", "")
print("judul dan isi kosong:", repr(b.ringkasan()))`,
      keluaran: `siap_terbit  warisan: cukup uji yang ada
terbitkan    warisan: cukup uji yang ada
ringkasan    override: uji ulang menyeluruh
judul dan isi kosong: ': '`,
      catatan: `Hanya \`ringkasan()\` yang perlu diuji ulang menyeluruh. \`terbitkan()\` dan \`siap_terbit()\` tidak memanggilnya, jadi uji yang ada sudah cukup. Uji kontrak induk tetap dijalankan pada \`Berita\`, karena biayanya kecil.

Baris terakhir menunjukkan kasus yang perlu diuji. Kalau judul dan isinya kosong, ringkasannya hanya titik dua. Panjangnya juga bisa mencapai 52 karakter, padahal ringkasan induk tidak pernah lebih dari 20. Kalau ada tampilan yang mengandalkan batas itu, ia akan rusak.`
    },
    {
      petunjuk: `Pakai \`@pytest.mark.parametrize\` dengan daftar kelas beserta argumen tambahannya.`,
      jawab: `Simpan sebagai \`test_kontrak.py\`, dengan kedua kelas berada di \`dokumen.py\`:`,
      bahasa: 'python',
      kode: `import pytest
from dokumen import Dokumen, Pengumuman

KELAS = [
    pytest.param(Dokumen, {}, id="Dokumen"),
    pytest.param(Pengumuman, {"berakhir": "2026-12-31"}, id="Pengumuman"),
]

@pytest.mark.parametrize("kelas, tambahan", KELAS)
def test_status_awal_draf(kelas, tambahan):
    assert kelas("Rapat", "Pukul 09.00", **tambahan).status == "draf"

@pytest.mark.parametrize("kelas, tambahan", KELAS)
def test_dokumen_lengkap_terbit(kelas, tambahan):
    d = kelas("Rapat", "Pukul 09.00", **tambahan)
    assert d.terbitkan() is True
    assert d.status == "terbit"

@pytest.mark.parametrize("kelas, tambahan", KELAS)
def test_tanpa_judul_ditolak(kelas, tambahan):
    d = kelas("", "Pukul 09.00", **tambahan)
    assert d.terbitkan() is False
    assert d.status == "draf"`,
      belumDijalankan: true,
      catatan: `Jalankan dengan \`pytest -v\`. Tiga uji dikali dua kelas menjadi **6 kasus**, dan nama kelasnya terlihat di setiap baris. Dengan \`Pengumuman\` yang belum diperbaiki, dua di antaranya gagal: dokumen lengkap tidak terbit, dan dokumen tanpa judul malah terbit.

Kalau ada subkelas baru, cukup tambahkan satu baris di \`KELAS\`.`
    },
    {
      petunjuk: `Cari kata \`extends\` di Laravel, atau tanda titik dua setelah nama kelas di Kotlin. Janji apa yang dibuat induknya?`,
      jawab: `Contoh di Laravel: beberapa kelas mewarisi \`FormRequest\`, misalnya untuk menyimpan artikel, kategori, dan pengguna.

**Kontraknya**: setiap formulir admin harus menolak tamu, dan harus menolak kiriman kosong dengan pesan galat, bukan galat 500.

**Ujinya**, dijalankan untuk setiap rute simpan di panel admin:

1. Kirim data tanpa masuk. Harapannya dialihkan ke halaman masuk.
2. Masuk sebagai pengguna biasa, lalu kirim. Harapannya kode 403.
3. Masuk sebagai admin, kirim formulir kosong. Harapannya kembali dengan pesan galat, dan jumlah baris di tabel tidak bertambah.

Contoh di Android: semua adapter mewarisi \`RecyclerView.Adapter\`. Kontraknya, \`getItemCount()\` sama dengan jumlah data, termasuk 0 saat daftarnya kosong.

Yang membuatnya uji **kontrak** adalah satu daftar uji yang sama dijalankan untuk semua kelas. Kalau besok ada formulir baru, ia masuk ke daftar itu dan langsung ikut diperiksa.`
    }
  ]
});
