/* ============================================================
   imk.js — materi Interaksi Manusia & Komputer (Semester 4)

   Disusun dari berkas kuliah sendiri:
     - Worksheet IMK Chapter 1-4 (tugas kelompok), yang mengacu
       pada slide e3-chap-01..04 — buku Dix, Finlay, Abowd,
       Beale, "Human-Computer Interaction" edisi ke-3
     - Laporan projek akhir IMK — redesign
       situs layanan pengadaan sebuah kabupaten

   CATATAN KEJUJURAN: angka SUS dan rasio kontras di topik
   ketiga DIHITUNG ULANG dari data mentah laporan, bukan
   disalin. Dua selisih ditemukan dan dijelaskan apa adanya
   sebagai bahan belajar.

   Tiga topik tambahan (hukum Fitts & Hick, KLM-GOMS, evaluasi
   heuristik Nielsen) disusun dari REFERENSI LUAR -- keterangan
   lengkapnya ada di kepala bagian tambahan di bawah.

   Ditambahkan 27 Des 2026 untuk menutup celah silabus, dari buku ajar
   dan standar yang umum dipakai; kodenya dijalankan sungguhan:
     - imk-gestalt-persona
   ============================================================ */

TOPICS.push({
  id: 'imk-manusia',
  judul: 'Manusia sebagai Pemroses Informasi',
  kategori: 'imk',
  tag: ['IMK', 'persepsi', 'memori', 'Miller', 'slip', 'mistake', 'model manusia'],
  ringkas: 'Batas kemampuan manusia yang harus dipatuhi antarmuka — penglihatan, memori, penalaran, dan kesalahan.',

  fungsi: `**Merancang antarmuka yang mengikuti batas kemampuan manusia, bukan melawannya.**

Terpakai di:

- **Merancang tampilan** — berapa pilihan yang wajar dalam satu layar
- **Menangani kesalahan pengguna** — dan tahu jenisnya menentukan perbaikannya
- **Aksesibilitas** — memastikan tidak ada yang tereksklusi
- **Menulis pesan galat** yang benar-benar menolong

Yang paling langsung terpakai: **membedakan slip dari mistake.**

Slip diperbaiki dengan **desain** — jauhkan tombolnya, sediakan pembatalan. Mistake diperbaiki dengan **penjelasan** — perbaiki apa yang dipahami pengguna.

Menambah kotak konfirmasi untuk mistake **tidak menolong sama sekali**, karena penggunanya memang mengira tindakannya benar.`,

  feynman: {
    inti: `Otak manusia seperti meja kerja yang **sempit**. Ia hanya bisa memegang beberapa hal sekaligus, kira-kira empat sampai tujuh "potong" informasi. Lebih dari itu, sesuatu harus dilepas.

Karena itu antarmuka yang baik **mengurangi beban meja kerja itu**. Informasi dikelompokkan menjadi potongan yang mudah dipegang (chunking). Yang penting dibuat menonjol lewat ukuran, warna, dan jarak. Pengguna diminta **mengenali** pilihan yang terlihat, bukan **mengingat** perintah dari kepala.

Mata juga tidak membaca layar kata demi kata. Ia **memindai**: melompat ke judul, angka besar, dan warna yang mencolok. Tabel padat dengan huruf kecil memaksa mata membaca semuanya, sedangkan tata letak yang berhierarki membiarkan mata melompat langsung ke yang dicari.`,
    istilah: [
      { awam: 'meja kerja yang sempit', teknis: 'memori kerja (working memory)' },
      { awam: 'mengelompokkan menjadi potongan', teknis: 'chunking' },
      { awam: 'mengenali lebih mudah dari mengingat', teknis: 'recognition over recall' },
      { awam: 'mata melompat ke yang menonjol', teknis: 'scanning / hierarki visual' },
      { awam: 'beda terang teks dan latar', teknis: 'rasio kontras (WCAG)' },
      { awam: 'beban berpikir', teknis: 'cognitive load' }
    ],
    uji: [
      'Kenapa tabel padat lebih melelahkan daripada kartu yang berhierarki?',
      'Apa contoh desain yang memaksa pengguna mengingat, bukan mengenali?',
      'Kenapa rasio kontras teks diukur dengan angka, bukan dengan perasaan desainer?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menemukan kesalahan rancangan pada antarmuka nyata, dan memperbaikinya sesuai jenis kesalahan yang ditimbulkannya.`,
    alat: [
      'Aplikasi atau situs yang kamu pakai sehari-hari',
      'Teman untuk diuji'
    ],
    langkah: [
      { judul: 'Hitung beban ingatan tiap layar',
        isi: `Ambil satu layar dari aplikasimu, lalu hitung: berapa hal yang harus **diingat** pengguna dari layar sebelumnya?

Idealnya nol. Kalau pengguna harus mengingat kode dari halaman lain, tampilkan kodenya di halaman ini.

Memori kerja sangat kecil — Miller menyebut tujuh, penelitian yang lebih baru sekitar empat.` },
      { judul: 'Ubah recall jadi recognition',
        isi: `Cari tempat di aplikasimu yang menuntut pengguna **mengingat**, lalu ubah jadi **memilih**.

Kolom teks bebas untuk nama jurusan menjadi daftar pilihan. Kode yang harus dihafal menjadi tombol.

Ini perbaikan yang hampir selalu mudah dan hampir selalu berpengaruh besar.` },
      { judul: 'Catat kesalahan yang terjadi dan golongkan',
        isi: `Minta teman memakai aplikasimu, dan catat setiap kali ia salah.

Untuk tiap kesalahan, tanyakan: *"tadi maksudnya apa?"*

- *"Aduh salah pencet"* → **slip**
- *"Lho, bukannya begitu caranya?"* → **mistake**

Golongan ini menentukan perbaikannya.` },
      { judul: 'Perbaiki slip lewat tata letak',
        isi: `Untuk slip: jauhkan tombol berbahaya dari yang sering dipakai, beri warna berbeda, dan **sediakan pembatalan**.

Pembatalan jauh lebih baik daripada konfirmasi — ia tidak mengganggu alur, dan tetap menyelamatkan.` },
      { judul: 'Perbaiki mistake lewat kata-kata',
        isi: `Untuk mistake: ganti nama tombol dan perjelas akibatnya.

*"Hapus"* menjadi *"Hapus permanen"*. Kalimat konfirmasi *"Yakin?"* menjadi *"3 berkas akan dimusnahkan dan tidak bisa dikembalikan"*.

Perhatikan bahwa yang berubah adalah **apa yang dipahami**, bukan seberapa sulit menekannya.` },
      { judul: 'Periksa ketergantungan pada warna',
        isi: `Ubah tangkapan layar aplikasimu jadi hitam putih.

Kalau ada informasi yang **hilang** — status yang tidak bisa dibedakan lagi — kamu mengecualikan sekitar delapan persen laki-laki yang buta warna merah-hijau.

Tambahkan lambang atau teks di samping warnanya.` },
      { judul: 'Perhatikan pengaruh frustrasi',
        isi: `Norman menunjukkan bahwa emosi negatif **mempersempit** cara berpikir.

Artinya antarmuka yang menjengkelkan tidak sekadar tidak menyenangkan — ia **menurunkan kemampuan** penggunanya menyelesaikan tugas yang mudah sekalipun.

Perlakukan keluhan "ribet" sebagai masalah kemampuan, bukan selera.` }
    ],
    cek: [
      'Tidak ada layar yang menuntut pengguna mengingat sesuatu dari layar sebelumnya',
      'Setiap kesalahan yang kamu catat sudah kamu golongkan sebagai slip atau mistake',
      'Aplikasimu tetap bisa dipahami saat tangkapan layarnya dijadikan hitam putih'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa manusia begitu',

  konsep: `
Sebelum merancang antarmuka, kamu perlu tahu **untuk siapa** ia dirancang. Dan manusia punya **batas yang tidak bisa dinegosiasikan**.

Model yang dipakai di IMK memandang manusia sebagai **pemroses informasi**: ada masukan lewat indra, ada pengolahan dan penyimpanan, ada keluaran berupa tindakan.

**Penglihatan**

Melihat berlangsung dalam **dua tahap**:

- **Penerimaan fisik** — cahaya masuk ke mata dan diubah jadi sinyal saraf
- **Pengolahan dan penafsiran** — otak mengubah sinyal itu jadi makna

Tahap kedua itulah yang penting bagi perancang, karena di situ **otak menambahkan hal yang tidak ada** dan **membuang hal yang ada**.

Ilusi optik membuktikannya: dua garis sama panjang bisa **terlihat** berbeda. Otak tidak melaporkan apa yang ada di retina, melainkan **tafsirannya**.

Akibatnya bagi antarmuka: yang menentukan bukan seberapa akurat datamu, melainkan **bagaimana ia terlihat**. Dua kotak berukuran sama tetapi berwarna berbeda akan terasa berbeda besarnya.

**Memori: tiga tingkat**

- **Memori sensor** (*sensory buffer*) — menahan rangsangan mentah kurang dari satu detik
- **Memori kerja** (*short-term / working memory*) — tempat berpikir sekarang; **kecil dan cepat hilang**
- **Memori jangka panjang** — kapasitasnya praktis tak terbatas, tetapi **lambat diakses**

Yang memindahkan dari sensor ke memori kerja adalah **perhatian**. Yang memindahkan dari memori kerja ke jangka panjang adalah **pengulangan dan pemaknaan**.

**Batas memori kerja**

Miller (1956) menyebut angka **7 ± 2 satuan**. Penelitian yang lebih baru — Cowan (2001) — memperkirakan kapasitas sesungguhnya lebih dekat ke **4 ± 1** ketika pengulangan dicegah.

Yang **tidak berubah** dari keduanya, dan itulah intinya: **memori kerja sangat kecil**. Antarmuka yang menuntut pengguna mengingat banyak hal sekaligus akan gagal.

Jalan keluarnya adalah **chunking** — mengelompokkan satuan kecil menjadi satuan bermakna. Nomor \`081234567890\` sulit diingat sebagai dua belas angka, mudah sebagai tiga kelompok.

Prinsip perancangan yang lahir dari sini: **kenali, jangan ingat** (*recognition over recall*). Menu lebih mudah daripada baris perintah bukan karena lebih cepat, tetapi karena menu **memperlihatkan pilihannya** sehingga pengguna tidak perlu mengingat.

**Penalaran**

- **Deduksi** — dari umum ke khusus. Kesimpulannya **pasti benar** kalau premisnya benar.
- **Induksi** — dari khusus ke umum. Kesimpulannya **mungkin benar**, tidak pernah pasti.
- **Abduksi** — dari akibat ke sebab yang paling masuk akal. **Sering salah**, tetapi inilah yang paling banyak dipakai manusia sehari-hari.

Abduksi menjelaskan banyak kesalahpahaman pengguna. Melihat halaman gagal termuat lalu menyimpulkan *"internetku putus"* adalah abduksi — masuk akal, dan **sering keliru**.

**Dua jenis kesalahan**

Pembedaan dari Norman, dan ini menentukan cara memperbaikinya:

- **Slip** — **niatnya benar, tindakannya meleset**. Salah pencet karena tombolnya berdekatan.
- **Mistake** — **niatnya sendiri salah**. Model mental penggunanya keliru.

**Slip diperbaiki dengan desain**: jauhkan tombol berbahaya, beri konfirmasi, sediakan pembatalan.

**Mistake diperbaiki dengan penjelasan**: perbaiki apa yang dipahami pengguna lewat penamaan, umpan balik, dan dokumentasi.

Menangani mistake dengan cara menangani slip adalah kesia-siaan. Menambah konfirmasi tidak menolong orang yang **memang mengira** tindakan itu benar — ia akan menekan "Ya".

**Emosi**

Norman: *"Negative affect can make it harder to do even easy tasks; positive affect can make it easier to do difficult tasks."*

Pengguna yang tertekan berpikir **menyempit** — ia terpaku pada satu cara dan tidak mencari jalan lain. Pengguna yang tenang berpikir **melebar**.

Karena itu antarmuka yang membuat frustrasi tidak sekadar tidak menyenangkan: ia **menurunkan kemampuan berpikir penggunanya**, sehingga tugas yang mudah pun jadi sulit.

**Perbedaan individual**

Penglihatan warna, ketajaman, kemampuan gerak, usia, bahasa, dan pengalaman berbeda-beda. Desain yang **hanya mengandalkan warna** untuk membedakan status mengecualikan sekitar 8 persen laki-laki yang buta warna merah-hijau.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# SLIP vs MISTAKE -- kenapa bedanya menentukan perbaikannya\n#\n# SLIP    : niat BENAR, tindakan meleset\n#           "mau klik Simpan, kepencet Hapus"\n#   -> perbaikan lewat DESAIN:\n#      jauhkan tombolnya, beri konfirmasi, sediakan undo\n#\n# MISTAKE : niatnya SENDIRI salah\n#           "mengira Hapus itu artinya keluar dari daftar"\n#   -> perbaikan lewat PENJELASAN:\n#      ganti nama tombol, perbaiki umpan balik\n#\n# Menambah konfirmasi TIDAK menolong mistake --\n# orangnya memang mengira itu benar, dia akan tekan "Ya".',
      penjelasan: `
Pembedaan ini terlihat sepele tetapi menentukan **apakah perbaikanmu berguna sama sekali**.

Bayangkan laporan yang masuk: *"pengguna menghapus data yang seharusnya disimpan"*. Gejalanya satu, tetapi penyebabnya bisa dua hal yang sama sekali berbeda.

**Kalau itu slip**, penggunanya **tahu** ia ingin menyimpan. Jarinya yang meleset. Yang salah adalah **jarak dan kemiripan** antara dua tombol, dan itu urusan tata letak.

Perbaikannya bekerja di tingkat fisik: jauhkan, bedakan warnanya, atau — yang paling ampuh — **sediakan pembatalan** sehingga kesalahan tidak permanen.

**Kalau itu mistake**, penggunanya **mengira menghapus adalah tindakan yang benar**. Model mentalnya keliru: mungkin ia mengira "Hapus" berarti mengeluarkan dari daftar tampilan, bukan memusnahkan data.

Dan di sinilah letak jebakannya: **menambah kotak konfirmasi tidak menolong sama sekali.**

Kotak itu bertanya *"Yakin ingin menghapus?"* — dan pengguna dengan model mental keliru akan menjawab **"Ya, memang itu yang saya mau"**. Konfirmasi hanya menyaring keraguan, dan orang ini **tidak ragu**. Ia yakin, dan keyakinannya yang salah.

Yang menolong mistake adalah **memperbaiki apa yang dipahami**: ganti nama tombol menjadi "Hapus permanen", atau tunjukkan akibatnya dalam kalimat konfirmasinya — *"3 berkas akan dimusnahkan dan tidak bisa dikembalikan"*.

Ada satu petunjuk praktis untuk membedakannya di lapangan: **tanya penggunanya apa yang ia kira sedang terjadi.**

Kalau ia bilang *"aduh, salah pencet"* — itu slip. Kalau ia bilang *"lho, bukannya begitu caranya?"* — itu mistake, dan tata letak seindah apa pun tidak akan memperbaikinya.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Batas manusia yang harus dipatuhi antarmuka
# ============================================

# --------------------------------------------
# 1. Memori kerja: kenapa CHUNKING menolong
# --------------------------------------------
nomor = "081234567890"

print("--- chunking ---")
print("  Tanpa chunking : " + " ".join(nomor))
print("                   " + str(len(nomor)) + " satuan untuk diingat")

kelompok = [nomor[0:4], nomor[4:8], nomor[8:12]]
print("  Dengan chunking: " + "-".join(kelompok))
print("                   " + str(len(kelompok)) + " satuan untuk diingat")

print("")
print("  Miller (1956) : kapasitas memori kerja 7 +/- 2 satuan")
print("  Cowan (2001)  : perkiraan lebih baru 4 +/- 1 satuan")
print("  Yang TIDAK berubah: memori kerja sangat KECIL.")
print("")
print("  Chunking tidak menambah kapasitas. Ia membuat")
print("  tiap satuan MEMUAT LEBIH BANYAK.")


# --------------------------------------------
# 2. Recognition over recall
# --------------------------------------------
print("")
print("--- kenali, jangan ingat ---")

PERINTAH = ["salin", "tempel", "hapus", "pindah",
            "ubah nama", "kompres", "bagikan", "cetak"]

print("  RECALL (baris perintah):")
print("      pengguna harus MENGINGAT ke-8 perintah ini")
print("      dari nol, tanpa petunjuk apa pun di layar")
print("      -> membebani memori jangka panjang")

print("")
print("  RECOGNITION (menu):")
for p in PERINTAH:
    print("      [ " + p + " ]")
print("      pengguna cukup MENGENALI yang ia cari")
print("      -> tidak membebani memori sama sekali")

print("")
print("  Menu lebih mudah bukan karena lebih cepat --")
print("  seringkali justru lebih lambat bagi ahli.")
print("  Ia lebih mudah karena MEMPERLIHATKAN pilihannya.")


# --------------------------------------------
# 3. Tiga jenis penalaran
# --------------------------------------------
print("")
print("--- deduksi, induksi, abduksi ---")

NALAR = [
    ("Deduksi",
     "umum -> khusus",
     "Semua berkas .txt bisa dibuka Notepad. catatan.txt itu .txt.",
     "Maka catatan.txt bisa dibuka Notepad.",
     "PASTI benar kalau premisnya benar"),
    ("Induksi",
     "khusus -> umum",
     "5 tombol merah yang saya klik ternyata menghapus data.",
     "Maka semua tombol merah menghapus data.",
     "MUNGKIN benar, tidak pernah pasti"),
    ("Abduksi",
     "akibat -> sebab",
     "Halaman gagal termuat.",
     "Maka internet saya putus.",
     "SERING salah, tapi paling banyak dipakai sehari-hari"),
]

for nama, arah, premis, simpul, sifat in NALAR:
    print("  " + nama + "  (" + arah + ")")
    print("      premis     : " + premis)
    print("      kesimpulan : " + simpul)
    print("      sifat      : " + sifat)

print("")
print("  Abduksi menjelaskan banyak salah paham pengguna:")
print("  ia menebak sebab dari akibat, dan tebakannya masuk")
print("  akal -- tapi belum tentu benar.")


# --------------------------------------------
# 4. Slip vs mistake
# --------------------------------------------
print("")
print("--- membedakan slip dan mistake ---")

LAPORAN = [
    ("Aduh, salah pencet!",
     "slip",    "niat benar, tindakan meleset"),
    ("Lho, bukannya begitu caranya?",
     "mistake", "niatnya sendiri salah"),
    ("Maaf, tangan saya kesenggol",
     "slip",    "niat benar, tindakan meleset"),
    ("Saya kira Hapus itu artinya keluar dari daftar",
     "mistake", "model mental keliru"),
]

PERBAIKAN = {
    "slip":    "DESAIN     : jauhkan tombol, beri undo, konfirmasi",
    "mistake": "PENJELASAN : ganti nama, perbaiki umpan balik",
}

for kata, jenis, alasan in LAPORAN:
    print("  \"" + kata + "\"")
    print("      -> " + jenis.upper() + " (" + alasan + ")")
    print("      -> " + PERBAIKAN[jenis])

print("")
print("  Konfirmasi TIDAK menolong mistake: penggunanya")
print("  memang mengira itu benar, jadi dia tekan 'Ya'.")


# --------------------------------------------
# 5. Perbedaan individual: warna saja tidak cukup
# --------------------------------------------
print("")
print("--- jangan bergantung pada warna saja ---")

STATUS = [
    ("Berjalan",  "hijau",  "*"),
    ("Selesai",   "biru",   "v"),
    ("Dibatalkan","merah",  "x"),
]

print("  Hanya warna (buta warna merah-hijau tidak bisa membedakan):")
for nama, warna, _ in STATUS:
    print("      [" + warna.ljust(6) + "] " + nama)

print("")
print("  Warna + lambang + teks (semua orang bisa membedakan):")
for nama, warna, lambang in STATUS:
    print("      [" + warna.ljust(6) + "] " + lambang + "  " + nama)

print("")
print("  Sekitar 8 persen laki-laki mengalami buta warna")
print("  merah-hijau. Desain yang HANYA mengandalkan warna")
print("  mengecualikan mereka sepenuhnya.")`
  },

  output: `--- chunking ---
  Tanpa chunking : 0 8 1 2 3 4 5 6 7 8 9 0
                   12 satuan untuk diingat
  Dengan chunking: 0812-3456-7890
                   3 satuan untuk diingat

  Miller (1956) : kapasitas memori kerja 7 +/- 2 satuan
  Cowan (2001)  : perkiraan lebih baru 4 +/- 1 satuan
  Yang TIDAK berubah: memori kerja sangat KECIL.

  Chunking tidak menambah kapasitas. Ia membuat
  tiap satuan MEMUAT LEBIH BANYAK.

--- kenali, jangan ingat ---
  RECALL (baris perintah):
      pengguna harus MENGINGAT ke-8 perintah ini
      dari nol, tanpa petunjuk apa pun di layar
      -> membebani memori jangka panjang

  RECOGNITION (menu):
      [ salin ]
      [ tempel ]
      [ hapus ]
      [ pindah ]
      [ ubah nama ]
      [ kompres ]
      [ bagikan ]
      [ cetak ]
      pengguna cukup MENGENALI yang ia cari
      -> tidak membebani memori sama sekali

  Menu lebih mudah bukan karena lebih cepat --
  seringkali justru lebih lambat bagi ahli.
  Ia lebih mudah karena MEMPERLIHATKAN pilihannya.

--- deduksi, induksi, abduksi ---
  Deduksi  (umum -> khusus)
      premis     : Semua berkas .txt bisa dibuka Notepad. catatan.txt itu .txt.
      kesimpulan : Maka catatan.txt bisa dibuka Notepad.
      sifat      : PASTI benar kalau premisnya benar
  Induksi  (khusus -> umum)
      premis     : 5 tombol merah yang saya klik ternyata menghapus data.
      kesimpulan : Maka semua tombol merah menghapus data.
      sifat      : MUNGKIN benar, tidak pernah pasti
  Abduksi  (akibat -> sebab)
      premis     : Halaman gagal termuat.
      kesimpulan : Maka internet saya putus.
      sifat      : SERING salah, tapi paling banyak dipakai sehari-hari

  Abduksi menjelaskan banyak salah paham pengguna:
  ia menebak sebab dari akibat, dan tebakannya masuk
  akal -- tapi belum tentu benar.

--- membedakan slip dan mistake ---
  "Aduh, salah pencet!"
      -> SLIP (niat benar, tindakan meleset)
      -> DESAIN     : jauhkan tombol, beri undo, konfirmasi
  "Lho, bukannya begitu caranya?"
      -> MISTAKE (niatnya sendiri salah)
      -> PENJELASAN : ganti nama, perbaiki umpan balik
  "Maaf, tangan saya kesenggol"
      -> SLIP (niat benar, tindakan meleset)
      -> DESAIN     : jauhkan tombol, beri undo, konfirmasi
  "Saya kira Hapus itu artinya keluar dari daftar"
      -> MISTAKE (model mental keliru)
      -> PENJELASAN : ganti nama, perbaiki umpan balik

  Konfirmasi TIDAK menolong mistake: penggunanya
  memang mengira itu benar, jadi dia tekan 'Ya'.

--- jangan bergantung pada warna saja ---
  Hanya warna (buta warna merah-hijau tidak bisa membedakan):
      [hijau ] Berjalan
      [biru  ] Selesai
      [merah ] Dibatalkan

  Warna + lambang + teks (semua orang bisa membedakan):
      [hijau ] *  Berjalan
      [biru  ] v  Selesai
      [merah ] x  Dibatalkan

  Sekitar 8 persen laki-laki mengalami buta warna
  merah-hijau. Desain yang HANYA mengandalkan warna
  mengecualikan mereka sepenuhnya.`,

  proyek: [
    {
      nama: 'Redesign dashboard LPSE sebuah kabupaten (proyek IMK kelompok)',
      isi: `Proyek ini merancang ulang situs layanan pengadaan (LPSE) sebuah kabupaten untuk masyarakat awam. Empathy map-nya menangkap beban kognitif situs lama dengan tepat: teks kecil, tumpukan tabel tanpa grafik, tata letak padat yang buruk di HP, hingga pengguna menyerah dan mencari kabar pembangunan di media sosial. Jawabannya adalah **antarmuka berbasis kartu** dengan ringkasan grafik dan hierarki huruf yang jelas (30, 20, 16, 14, dan 12 px).

Klaim kontrasnya bisa diperiksa dengan rumus WCAG, dan hasilnya untuk catatan ini: teks utama #1F2937 di atas latar #F9FAFB memberi **14,05:1**, jauh di atas 4,5:1. Teks sekunder #6B7280 di latar yang sama 4,63:1, lolos AA tetapi tipis. Teks putih di tombol merah #D32F2F 4,98:1, juga lolos. Yang perlu dicek pada iterasi berikutnya adalah garis tepi: warna outline #E5E7EB di atas putih hanya 1,24:1. Bila garis itu satu-satunya penanda kotak pencarian, ia berada di bawah 3:1 yang disyaratkan WCAG 2.1 untuk batas komponen.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyebut angka tujuh plus minus dua sebagai kapasitas memori kerja yang sudah pasti.',
      kenapa: 'Angka Miller dari tahun 1956 sering dikutip seolah hukum alam, padahal penelitian yang lebih baru seperti Cowan tahun 2001 memperkirakan kapasitas sesungguhnya lebih dekat ke empat plus minus satu ketika pengulangan dicegah. Mengutipnya sebagai angka pasti membuat orang merancang menu tujuh butir dan menganggapnya aman.',
      benar: 'Sebutkan keduanya, dan ambil intinya: memori kerja sangat kecil, jadi jangan menuntut pengguna mengingat banyak hal sekaligus.'
    },
    {
      salah: 'Menangani mistake dengan menambah kotak konfirmasi.',
      kenapa: 'Konfirmasi hanya menyaring keraguan, sedangkan pengguna yang melakukan mistake tidak ragu sama sekali. Ia yakin tindakannya benar, jadi ia akan menekan Ya. Kesalahannya ada pada apa yang ia pahami, bukan pada gerakan tangannya.',
      benar: 'Perbaiki mistake dengan mengubah apa yang dipahami: ganti nama tombol, perjelas akibatnya dalam kalimat, dan perbaiki umpan balik sistem.'
    },
    {
      salah: 'Membedakan status hanya dengan warna.',
      kenapa: 'Sekitar delapan persen laki-laki mengalami buta warna merah-hijau, sehingga badge hijau dan merah tampak sama bagi mereka. Warna juga hilang saat dicetak hitam putih atau dilihat di bawah sinar matahari.',
      benar: 'Sertakan lambang atau teks di samping warna, sehingga informasinya tetap terbaca meski warnanya tidak terlihat.'
    },
    {
      salah: 'Menganggap antarmuka yang membuat frustrasi hanya soal kenyamanan.',
      kenapa: 'Norman menunjukkan bahwa emosi negatif mempersempit cara berpikir, sehingga pengguna yang tertekan terpaku pada satu cara dan berhenti mencari jalan lain. Antarmuka yang menjengkelkan tidak sekadar tidak menyenangkan, ia menurunkan kemampuan berpikir penggunanya.',
      benar: 'Perlakukan frustrasi sebagai masalah kemampuan, bukan selera. Tugas mudah pun jadi sulit bagi pengguna yang sudah kesal.'
    }
  ],

  analogi: `Bayangkan kamu adalah **pelayan restoran yang tidak boleh mencatat**.

**Memori kerja** kamu adalah apa yang bisa kamu bawa dalam kepala dari meja ke dapur. Kalau satu meja memesan **empat hal**, kamu sanggup. Kalau memesan **dua belas hal**, kamu pasti kehilangan sebagian di jalan.

Itulah kenapa antarmuka yang menampilkan dua belas pilihan tanpa pengelompokan terasa melelahkan. Bukan karena penggunanya bodoh — karena **wadahnya memang sekecil itu**.

**Chunking** adalah trik pelayan berpengalaman. Ia tidak mengingat *"nasi, ayam, sambal, teh, es, gula"* sebagai enam hal. Ia mengingat **"dua paket ayam, satu es teh manis"** — tiga hal, isinya sama.

Chunking **tidak memperbesar kepalamu**. Ia membuat setiap tempat yang tersedia **memuat lebih banyak**.

**Recognition over recall** adalah perbedaan antara pelanggan yang harus **menyebutkan pesanan dari ingatan** dan pelanggan yang **diberi daftar menu**.

Daftar menu tidak lebih cepat — membacanya justru makan waktu. Tetapi ia **jauh lebih mudah**, karena kamu cukup mengenali apa yang kamu mau, bukan menggalinya dari ingatan.

Sekarang bagian yang paling menentukan: **slip dan mistake**.

**Slip** adalah pelayan yang **tahu persis** meja 4 memesan teh manis, tetapi tanpa sengaja mengambil gelas teh tawar yang berdiri di sebelahnya.

Perbaikannya soal **penataan**: pisahkan nampannya, beri warna gelas yang berbeda, atau biarkan dia menukar sebelum sampai ke meja.

**Mistake** adalah pelayan yang **sungguh-sungguh mengira** "teh manis" di restoran ini berarti teh tawar dengan gula terpisah di piring.

Dan inilah intinya: **memisahkan nampan tidak menolong sama sekali**. Memberi warna gelas berbeda juga tidak. Bahkan bertanya *"yakin ini pesanannya?"* tidak menolong — dia akan menjawab **"yakin"**, karena memang begitu yang ia pahami.

Yang menolong hanya satu: **memberi tahu dia apa arti teh manis di sini.**`,

  latihan: [
    'Sebutkan dua tahap dalam mekanisme penglihatan manusia, dan jelaskan kenapa tahap kedua penting bagi perancang antarmuka.',
    'Sebutkan tiga tingkat memori manusia beserta sifat masing-masing, dan jelaskan apa yang memindahkan informasi antar-tingkat.',
    'Jelaskan apa itu chunking dan kenapa ia menolong, lalu terapkan pada nomor rekening 16 digit.',
    'Jelaskan perbedaan deduksi, induksi, dan abduksi beserta satu contoh masing-masing dari penggunaan komputer sehari-hari.',
    'Jelaskan perbedaan slip dan mistake, lalu jelaskan kenapa kotak konfirmasi tidak menolong salah satunya.',
    'Rancang ulang badge status yang hanya memakai warna hijau, biru, dan merah agar tetap terbaca oleh pengguna buta warna.'
  ],
  kunci: [
    {
      petunjuk: 'Yang satu terjadi di mata, yang lain di otak. Mana yang bisa dibohongi ilusi optik?',
      jawab: `1. **Penerimaan fisik**: cahaya masuk ke mata dan diubah menjadi sinyal saraf
2. **Pengolahan dan penafsiran**: otak memberi arti pada sinyal itu

**Kenapa tahap kedua penting:** di sanalah otak menambah dan membuang. Yang dirasakan pengguna adalah hasil **tafsirannya**, bukan pikselnya.

**Akibatnya:** antarmuka yang "sudah ada tulisannya" belum tentu terbaca. Tulisan abu-abu kecil di samping tombol merah besar sampai ke mata, tetapi tidak sampai ke perhatian.

Jadi yang diuji adalah apa yang **dilihat orang**, bukan apa yang ada di layar.`
    },
    {
      petunjuk: 'Dari yang bertahan kurang dari satu detik sampai yang bertahan bertahun-tahun.',
      jawab: `| Tingkat | Lama bertahan | Kapasitas | Sifat |
|---|---|---|---|
| Memori sensor | kurang dari 1 detik | besar | mentah, hilang kalau tidak diperhatikan |
| Memori kerja | belasan detik | sekitar 4 satuan | tempat berpikir, mudah terganggu |
| Jangka panjang | bertahun-tahun | sangat besar | lambat dipanggil, sering butuh pancingan |

**Pemindahnya:**

- sensor → kerja: **perhatian**
- kerja → jangka panjang: **pengulangan dan pemaknaan**

Contohnya kode OTP. Kamu melihatnya (sensor), memperhatikannya (kerja), mengetiknya, lalu lupa. Tidak ada pengulangan, jadi tidak pernah masuk ke jangka panjang.

Karena itu tawarkan tombol "Salin kode" supaya tidak ada yang perlu diingat.`
    },
    {
      petunjuk: 'Memori kerja menghitung satuan bermakna, bukan huruf atau angka.',
      jawab: `**Chunking** adalah mengelompokkan satuan kecil menjadi satuan yang lebih besar.

**Kenapa menolong:** yang terbatas di memori kerja adalah **banyaknya satuan**. Enam belas angka lepas adalah 16 satuan. Empat kelompok berisi empat angka cukup 4 satuan.

\`1234567890123456\` menjadi \`1234 5678 9012 3456\`

**Penerapannya di layar:**

- tampilkan spasinya **secara otomatis** saat orang mengetik
- terima juga masukan tanpa spasi, atau dengan tanda hubung
- buang spasinya sebelum disimpan

Mengelompokkan juga memudahkan **memeriksa**. Orang bisa membandingkan kelompok demi kelompok dengan buku tabungannya.`
    },
    {
      petunjuk: 'Dari aturan ke kasus, dari kasus ke aturan, dan dari akibat ke sebab.',
      jawab: `| Penalaran | Contoh di komputer | Kepastian |
|---|---|---|
| **Deduksi** | Semua berkas di Recycle Bin bisa dikembalikan. Berkas ini ada di sana. Jadi bisa dikembalikan. | pasti, kalau aturannya benar |
| **Induksi** | Tiga kali menekan Ctrl+S menyimpan berkas di tiga aplikasi. Jadi Ctrl+S selalu menyimpan. | mungkin |
| **Abduksi** | Halamannya tidak terbuka. Mungkin internetnya putus. | dugaan terbaik |

Pengguna paling sering memakai **abduksi**: melihat akibat, lalu menebak sebabnya. Kalau tebakannya salah, tindakannya ikut salah. Mereka menyalakan ulang router, padahal servernya yang mati.

Pesan galat yang baik memberi tahu sebabnya, sehingga orang tidak perlu menebak.`
    },
    {
      petunjuk: 'Yang satu niatnya benar tetapi tangannya salah. Yang lain niatnya memang keliru.',
      jawab: `**Slip**: maksudnya benar, pelaksanaannya meleset. Mau menekan Edit, terpencet Hapus di sebelahnya.

**Mistake**: pelaksanaannya sesuai, maksudnya yang salah. Menghapus folder karena mengira isinya salinan, padahal satu-satunya.

**Kotak konfirmasi tidak menolong mistake.** Orang yang yakin akan menjawab "Ya", karena memang itu yang ia inginkan.

Untuk slip pun bantuannya cepat luntur. Setelah puluhan kali muncul, orang menekan "Ya" tanpa membaca.

**Yang lebih menolong:**

- untuk slip: jauhkan tombol yang berbahaya, dan sediakan **Batalkan**
- untuk mistake: tunjukkan **akibatnya**, misalnya "Folder ini berisi 214 foto yang tidak ada di tempat lain"`
    },
    {
      petunjuk: 'Tambahkan pembeda selain warna. Apa yang masih terlihat kalau layarnya difoto hitam putih?',
      bahasa: 'html',
      kode: `<style>
  .badge { display: inline-flex; gap: .4em; align-items: center; padding: .25em .7em; border-radius: 1em; border: 2px solid; font-weight: 600 }
  .selesai { color: #14532d; background: #dcfce7 }
  .proses  { color: #1e3a8a; background: #dbeafe; border-style: dashed }
  .gagal   { color: #7f1d1d; background: #fee2e2; border-width: 3px }
</style>
<span class="badge selesai"><span aria-hidden="true">✓</span> Selesai</span>
<span class="badge proses"><span aria-hidden="true">…</span> Diproses</span>
<span class="badge gagal"><span aria-hidden="true">✕</span> Gagal</span>`,
      catatan: `Sekarang ada tiga pembeda selain warna: **teks, ikon, dan garis tepi**.

Ujinya: ubah layar menjadi hitam putih lewat pengaturan ponsel. Kalau statusnya masih bisa dibedakan, rancangannya cukup.

Teks saja sebenarnya sudah menyelesaikan masalahnya. Ikon mempercepat orang yang memindai daftar panjang.`
    }
  ]
});

TOPICS.push({
  id: 'imk-interaksi',
  judul: 'Model Interaksi & Gaya Interaksi',
  kategori: 'imk',
  tag: ['Norman', 'gulf of execution', 'gulf of evaluation', 'WIMP', 'interaction style', 'paradigm shift'],
  ringkas: 'Model Norman, dua jurang yang membuat antarmuka gagal, dan bagaimana gaya interaksi berkembang.',

  fungsi: `**Menemukan di mana tepatnya sebuah antarmuka membingungkan.**

Keluhan *"aplikasinya ribet"* tidak bisa ditindaklanjuti. Model Norman mengubahnya menjadi pertanyaan yang bisa dijawab.

Terpakai di:

- **Menelusuri keluhan pengguna** — di tahap mana ia macet
- **Memutuskan perbaikan yang tepat** — tombol lebih besar atau umpan balik
- **Merancang alur** — memastikan tiap tindakan punya tanggapan
- **Evaluasi usability**

Dua jurangnya menuntut perbaikan yang **berbeda**:

- **Gulf of execution** — *"di mana tombolnya?"* → buat tindakan **terlihat**
- **Gulf of evaluation** — *"sudah tersimpan belum?"* → beri **umpan balik**

Menambah tombol tidak menolong orang yang bingung apakah simpanannya berhasil.`,

  feynman: {
    inti: `Setiap kali memakai sebuah aplikasi, kamu menyeberangi dua jurang.

**Jurang pelaksanaan**: "aku tahu apa yang kuinginkan, tetapi bagaimana caranya di sini?" Contohnya mencari tombol yang tidak terlihat atau menu yang namanya asing.

**Jurang evaluasi**: "aku sudah menekan sesuatu, tetapi apa hasilnya, dan apakah itu yang kucari?" Contohnya hasil yang muncul sebagai tabel panjang yang tidak bisa langsung dibaca.

Desain yang baik **memperpendek kedua jurang**: cara melakukan sesuatu terlihat jelas, dan hasilnya langsung bisa dipahami. **Gaya interaksi** (menu, formulir, perintah, manipulasi langsung) adalah pilihan jembatan untuk menyeberanginya.`,
    istilah: [
      { awam: 'bagaimana caranya di sini?', teknis: 'gulf of execution' },
      { awam: 'apa hasilnya?', teknis: 'gulf of evaluation' },
      { awam: 'siklus niat, tindakan, tafsir', teknis: 'model interaksi Norman' },
      { awam: 'memilih dari daftar', teknis: 'gaya interaksi menu' },
      { awam: 'mengisi kotak-kotak isian', teknis: 'gaya interaksi form-fill' },
      { awam: 'menyentuh objeknya langsung', teknis: 'manipulasi langsung' }
    ],
    uji: [
      'Beri contoh jurang pelaksanaan dan jurang evaluasi di aplikasi yang sering kamu pakai.',
      'Kenapa tabel hasil pencarian yang panjang memperlebar jurang evaluasi?',
      'Kapan gaya perintah (ketik perintah) lebih baik daripada menu?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menempatkan setiap keluhan pengguna pada jurang yang tepat, dan memberi perbaikan yang sesuai.`,
    alat: [
      'Aplikasimu sendiri',
      'Beberapa orang untuk diuji'
    ],
    langkah: [
      { judul: 'Kumpulkan keluhan dengan kata-kata aslinya',
        isi: `Jangan menerjemahkan dulu. Catat persis apa yang diucapkan pengguna.

*"Kok nggak ada apa-apa?"* dan *"Nggak nemu tombolnya"* menunjuk jurang yang berbeda, dan kata-katanya sendiri sudah memberi petunjuk.` },
      { judul: 'Tempatkan tiap keluhan pada tahapnya',
        isi: `Tanyakan di tahap mana ia macet:

- macet **membentuk niat atau menemukan caranya** → jurang **eksekusi**
- macet **memahami apa yang terjadi** → jurang **evaluasi**

Golongan ini menentukan perbaikan mana yang berguna dan mana yang sia-sia.` },
      { judul: 'Perbaiki jurang eksekusi',
        isi: `Buat tindakannya **terlihat**: tombol yang jelas, label yang menyebut kata kerja, dan ikon yang tidak ambigu.

Hindari tindakan yang hanya bisa ditemukan lewat klik kanan atau gestur tersembunyi — itu jurang eksekusi yang dibuat sengaja.` },
      { judul: 'Perbaiki jurang evaluasi',
        isi: `Setiap tindakan harus punya **tanggapan yang terlihat**:

- tombol berubah saat ditekan
- indikator saat sedang memproses
- pesan setelah selesai
- pesan yang jelas kalau gagal

Uji sederhana: **berapa tombol di aplikasimu yang pernah kamu tekan dua kali** karena tidak yakin? Itu daftar tempat umpan baliknya kurang.` },
      { judul: 'Bedakan goal dari task',
        isi: `Tulis apa yang **sebenarnya diinginkan** pengguna, lalu hitung berapa langkah yang harus ia lalui.

Setiap langkah yang bisa dihapus adalah kemenangan. Setiap tujuan yang hilang adalah kegagalan.

Cari fitur di aplikasimu yang butuh lebih dari lima langkah, dan cari apakah bisa dipersingkat.` },
      { judul: 'Uji di lingkungan yang sebenarnya',
        isi: `Konteks fisik, sosial, dan organisasi ikut menentukan.

Aplikasi kasir yang sempurna di ruang ber-AC bisa gagal di pasar yang bising, terkena matahari langsung, dan dipakai dengan tangan basah.

Uji di tempat ia benar-benar akan dipakai, dengan gangguan yang benar-benar ada di sana.` },
      { judul: 'Hitung nilai bersih untuk penggunanya',
        isi: `Orang memakai sistem hanya kalau **manfaatnya melebihi usaha mempelajarinya**.

Kalau sistemmu ditolak, sering bukan karena kurang baik — melainkan karena usaha pindahnya terlalu besar.

Turunkan usaha belajar sama seriusnya dengan menaikkan manfaat.` }
    ],
    cek: [
      'Setiap keluhan yang kamu kumpulkan sudah ditempatkan pada jurang yang tepat',
      'Tidak ada tombol di aplikasimu yang tidak memberi tanggapan terlihat saat ditekan',
      'Kamu sudah menguji aplikasimu di tempat ia benar-benar akan dipakai'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa jurangnya di situ',

  konsep: `
**Model interaksi** adalah kerangka yang menerjemahkan komunikasi antara pengguna dan sistem. Ia berguna karena memberi **tempat untuk menunjuk** ketika sesuatu terasa salah.

**Tiga istilah yang harus dibedakan**

- **Domain** — bidang tempat sistem dipakai (pendidikan, perbankan, kesehatan)
- **Goal** — **keadaan akhir** yang ingin dicapai pengguna
- **Task** — **langkah-langkah** yang harus ia lakukan untuk sampai ke sana

Bedanya penting. *"Punya salinan cadangan skripsi"* adalah **goal**. *"Klik kanan, pilih salin, buka drive, tempel"* adalah **task**.

Pengguna **peduli pada goal** dan **menoleransi task**. Setiap task yang bisa kamu hapus adalah kemenangan; setiap goal yang kamu hilangkan adalah kegagalan.

**Model Norman: siklus eksekusi–evaluasi**

Interaksi berputar dalam tujuh tahap:

- **Menetapkan tujuan** — apa yang ingin dicapai
- **Membentuk niat** — memutuskan mau berbuat apa
- **Menentukan urutan tindakan** — merinci langkahnya
- **Melaksanakan tindakan** — benar-benar menyentuh antarmukanya
- **Mempersepsi keadaan sistem** — melihat apa yang berubah
- **Menafsirkan keadaan sistem** — memahami artinya
- **Mengevaluasi** — membandingkannya dengan tujuan semula

Empat tahap pertama adalah **eksekusi**. Tiga terakhir adalah **evaluasi**. Kalau tujuannya belum tercapai, siklusnya berulang.

**Dua jurang**

Di sinilah letak kegunaan model itu. Kegagalan antarmuka hampir selalu jatuh ke salah satu dari dua celah:

**Gulf of execution** — jarak antara **apa yang ingin dilakukan pengguna** dan **apa yang disediakan sistem**.

Lebar ketika pengguna tahu persis apa yang ia mau, tetapi **tidak menemukan caranya**. Gejalanya: *"saya tahu ini bisa, tapi di mana tombolnya?"*

**Gulf of evaluation** — jarak antara **keadaan sistem sesungguhnya** dan **apa yang bisa ditangkap pengguna dari tampilannya**.

Lebar ketika sistem sudah melakukan sesuatu, tetapi pengguna **tidak bisa tahu apakah berhasil**. Gejalanya: *"sudah kesimpan belum ya?"*

**Keduanya menuntut perbaikan yang berbeda.** Jurang eksekusi dipersempit dengan membuat tindakan **terlihat dan terjangkau**. Jurang evaluasi dipersempit dengan **umpan balik**.

Menambah tombol tidak menolong orang yang bingung apakah simpanannya berhasil. Menambah notifikasi tidak menolong orang yang tidak menemukan tombolnya.

**Tiga konteks interaksi**

Interaksi tidak terjadi di ruang hampa:

- **Konteks sosial** — kelompok dan lingkungan sosial tempat interaksi terjadi
- **Konteks organisasi** — aturan dan struktur kerja tempat sistem dipakai
- **Konteks fisik** — kondisi lingkungan nyata: cahaya, kebisingan, getaran

Sistem kasir yang sempurna di ruang ber-AC bisa gagal total di pasar yang bising dan terkena sinar matahari langsung.

**Gaya interaksi**

- **Command line** — perintah berbasis teks. Cepat dan kuat bagi ahli, **menuntut ingatan** bagi pemula.
- **Menu** — daftar pilihan. Memperlihatkan apa yang tersedia.
- **Natural language** — bahasa sehari-hari. Luwes, tetapi **rawan salah tafsir**.
- **Question/answer & query dialogue** — sistem bertanya, pengguna menjawab. Mesin pencari dan basis data.
- **Form-fills & spreadsheets** — isian terstruktur. Cocok untuk **pemasukan data**.
- **WIMP** — *Windows, Icons, Menus, Pointers*. Gaya utama sistem operasi meja.
- **Point and click** — menunjuk lalu mengklik.
- **Three-dimensional interfaces** — ruang tiga dimensi: permainan, desain 3D, simulasi.

**Tidak ada gaya yang terbaik.** Command line mengalahkan WIMP untuk pekerjaan berulang yang bisa ditulis jadi skrip. WIMP mengalahkan command line untuk penjelajahan.

**Value: kenapa sistem ditolak**

Orang hanya memakai sistem kalau **nilai yang dirasakan lebih besar daripada usaha mempelajarinya**.

Ini menjelaskan kenapa sistem yang secara teknis lebih baik sering kalah: kalau usaha belajarnya besar dan manfaatnya tidak langsung terasa, orang **bertahan dengan cara lama** — bahkan cara lama yang buruk.

**Pergeseran paradigma**

Sejarah IMK adalah rangkaian lompatan:

- **Batch processing** — kartu berlubang, hasil menyusul. **Belum interaktif sama sekali.**
- **Timesharing** — banyak pengguna satu komputer pusat. **Lahirnya interaksi sesungguhnya**: perintah langsung, tanggapan seketika.
- **Microprocessor** — daya komputasi dimampatkan ke kepingan murah. Lahirnya komputer pribadi.
- **Graphical display** — jendela, ikon, menu, penunjuk. Komputer jadi **bisa dipelajari orang awam**.
- **Networking & World Wide Web** — dari mesin terisolasi menjadi gerbang komunikasi global.
- **Ubiquitous computing** — komputer melebur ke lingkungan dan **berhenti terasa seperti komputer**.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# DUA JURANG -- dan kenapa obatnya berbeda\n#\n# GULF OF EXECUTION\n#   "saya tahu mau apa, tapi di mana tombolnya?"\n#   jarak: NIAT pengguna  <-->  TINDAKAN yang disediakan\n#   obat : buat tindakan TERLIHAT dan terjangkau\n#\n# GULF OF EVALUATION\n#   "sudah kesimpan belum ya?"\n#   jarak: KEADAAN sistem  <-->  APA YANG TERBACA di layar\n#   obat : UMPAN BALIK yang jelas\n#\n# Menambah tombol tidak menolong orang yang bingung\n# apakah simpanannya berhasil.\n# Menambah notifikasi tidak menolong orang yang tidak\n# menemukan tombolnya.',
      penjelasan: `
Model Norman berguna bukan karena tujuh tahapnya perlu dihafal, melainkan karena ia memberi **tempat untuk menunjuk** ketika ada keluhan.

Ambil keluhan yang paling sering terdengar: *"aplikasinya membingungkan."* Kalimat itu tidak bisa ditindaklanjuti. Tetapi dengan model ini, kamu bisa bertanya **di tahap mana ia macet**.

Kalau macetnya di **tahap 2 sampai 4** — membentuk niat, menentukan urutan, melaksanakan — itu **jurang eksekusi**. Penggunanya tahu apa yang ia mau, dan tidak tahu bagaimana menyuruh sistem melakukannya.

Kalau macetnya di **tahap 5 sampai 7** — mempersepsi, menafsirkan, mengevaluasi — itu **jurang evaluasi**. Sistemnya sudah bekerja, tetapi penggunanya tidak bisa tahu.

Sekarang perhatikan kenapa **membedakannya menentukan apakah perbaikanmu berguna**.

Bayangkan pengguna mengeluh soal menyimpan berkas. Kamu menambahkan tombol Simpan yang besar dan mencolok di tengah layar.

- **Kalau masalahnya jurang eksekusi**, kamu baru saja menyelesaikannya.
- **Kalau masalahnya jurang evaluasi**, kamu tidak mengubah apa pun. Penggunanya **sudah menemukan tombolnya** — ia menekannya, dan **tidak terjadi apa-apa yang terlihat**. Tombol yang lebih besar tidak menjawab pertanyaan *"berhasil tidak?"*.

Yang menjawab pertanyaan itu adalah **umpan balik**: pesan "tersimpan", tanda perubahan yang hilang, waktu simpan terakhir yang tertulis.

Ada satu jenis kegagalan yang **hanya bisa dijelaskan oleh jurang evaluasi**, dan kamu pasti pernah mengalaminya: menekan tombol yang sama **berkali-kali** karena tidak yakin tekanan pertamamu terdaftar.

Tombol lift, tombol penyeberangan, tombol kirim. Semua tindakan itu **berhasil pada tekanan pertama**. Yang gagal adalah **memberitahumu bahwa ia berhasil** — dan akibatnya kamu mengirim formulir yang sama tiga kali.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Model interaksi Norman & dua jurangnya
# ============================================

TAHAP = [
    (1, "Menetapkan tujuan",          "eksekusi"),
    (2, "Membentuk niat",             "eksekusi"),
    (3, "Menentukan urutan tindakan", "eksekusi"),
    (4, "Melaksanakan tindakan",      "eksekusi"),
    (5, "Mempersepsi keadaan sistem", "evaluasi"),
    (6, "Menafsirkan keadaan sistem", "evaluasi"),
    (7, "Mengevaluasi terhadap tujuan","evaluasi"),
]

print("--- tujuh tahap model Norman ---")
for no, nama, bagian in TAHAP:
    print("  " + str(no) + ". " + nama.ljust(32) + "[" + bagian + "]")


# ============================================
# Menempatkan keluhan pengguna pada jurangnya
# ============================================
def jurang(tahap_macet):
    """Tahap 2-4 = jurang eksekusi, tahap 5-7 = jurang evaluasi."""
    if 2 <= tahap_macet <= 4:
        return ("EKSEKUSI",
                "buat tindakannya TERLIHAT dan terjangkau")
    if 5 <= tahap_macet <= 7:
        return ("EVALUASI",
                "beri UMPAN BALIK yang jelas")
    return ("BUKAN JURANG", "penggunanya belum punya tujuan")


KELUHAN = [
    ("Saya tahu ini bisa, tapi di mana tombolnya?",        3),
    ("Sudah kesimpan belum ya?",                           6),
    ("Saya klik kirim tiga kali karena tidak ada reaksi",   5),
    ("Mau ubah kata sandi, tidak ketemu menunya",           3),
    ("Loadingnya selesai atau macet? Tidak jelas",          6),
    ("Tombolnya ada, tapi saya tidak tahu harus isi apa",   2),
]

print("")
print("--- menempatkan keluhan pada jurangnya ---")
for kata, tahap in KELUHAN:
    nama, obat = jurang(tahap)
    print("  \"" + kata + "\"")
    print("      macet di tahap " + str(tahap) + " -> jurang " + nama)
    print("      obat: " + obat)

print("")
print("  Menambah TOMBOL tidak menolong jurang evaluasi.")
print("  Menambah NOTIFIKASI tidak menolong jurang eksekusi.")
print("  Salah menempatkan = perbaikan yang tidak mengubah apa pun.")


# ============================================
# Goal vs Task: yang mana boleh dihapus?
# ============================================
print("")
print("--- goal vs task ---")

GOAL = "Punya salinan cadangan skripsi di penyimpanan awan"
TASK_LAMA = [
    "Buka penjelajah berkas",
    "Cari folder skripsi",
    "Klik kanan, pilih Salin",
    "Buka peramban, masuk ke akun awan",
    "Cari folder tujuan",
    "Klik kanan, pilih Tempel",
    "Tunggu unggahan selesai",
]
TASK_BARU = [
    "Aktifkan sinkronisasi folder skripsi (sekali saja)",
]

print("  GOAL : " + GOAL)
print("")
print("  Task lama (" + str(len(TASK_LAMA)) + " langkah):")
for i, t in enumerate(TASK_LAMA, 1):
    print("      " + str(i) + ". " + t)
print("")
print("  Task baru (" + str(len(TASK_BARU)) + " langkah):")
for i, t in enumerate(TASK_BARU, 1):
    print("      " + str(i) + ". " + t)

hemat = len(TASK_LAMA) - len(TASK_BARU)
print("")
print("  Goal-nya SAMA PERSIS. Task berkurang " + str(hemat) + " langkah.")
print("  Pengguna peduli pada GOAL dan menoleransi TASK.")
print("  Menghapus task = kemenangan. Menghapus goal = kegagalan.")


# ============================================
# Gaya interaksi: tidak ada yang terbaik
# ============================================
print("")
print("--- gaya interaksi ---")

GAYA = [
    ("Command line",     "cepat & kuat bagi ahli",   "menuntut ingatan"),
    ("Menu",             "memperlihatkan pilihan",   "lambat kalau dalam"),
    ("Natural language", "luwes, tanpa belajar",     "rawan salah tafsir"),
    ("Question/answer",  "menuntun langkah demi langkah", "kaku"),
    ("Form-fills",       "rapi untuk masukan data",  "membosankan"),
    ("WIMP",             "mudah dijelajahi",         "boros gerakan"),
    ("Point and click",  "langsung & intuitif",      "perlu ketepatan motorik"),
    ("3D interfaces",    "cocok untuk ruang nyata",  "berat & mudah tersesat"),
]

print("  " + "gaya".ljust(18) + "kekuatan".ljust(32) + "kelemahan")
for nama, kuat, lemah in GAYA:
    print("  " + nama.ljust(18) + kuat.ljust(32) + lemah)


# ============================================
# Membandingkan gaya untuk satu pekerjaan
# ============================================
print("")
print("--- ubah nama 500 berkas sekaligus ---")

CARA = [
    ("WIMP / point-and-click", 500, "klik kanan -> ubah nama, per berkas"),
    ("Command line",             1, "satu perintah rename dengan pola"),
]
for nama, langkah, ket in CARA:
    print("  " + nama.ljust(26) + str(langkah).rjust(4) + " langkah   " + ket)

print("")
print("  Untuk pekerjaan BERULANG, command line menang telak.")
print("  Untuk MENJELAJAHI hal yang belum dikenal, WIMP menang")
print("  telak -- ia memperlihatkan apa saja yang mungkin.")
print("  Tidak ada gaya yang terbaik; ada gaya yang COCOK.")


# ============================================
# Value: kenapa sistem yang lebih baik ditolak
# ============================================
print("")
print("--- kenapa sistem yang lebih baik bisa ditolak ---")

SISTEM = [
    ("Cara lama (manual)",   3, 0),
    ("Sistem baru A",        9, 10),
    ("Sistem baru B",        6, 1),
]

print("  " + "sistem".ljust(22) + "manfaat".rjust(8) +
      "usaha".rjust(7) + "  nilai bersih")
for nama, manfaat, usaha in SISTEM:
    bersih = manfaat - usaha
    tanda = "  <- dipakai" if bersih > 0 else "  <- ditolak"
    print("  " + nama.ljust(22) + str(manfaat).rjust(8) +
          str(usaha).rjust(7) + str(bersih).rjust(14) + tanda)

print("")
print("  Sistem A paling BAIK secara teknis (manfaat 9),")
print("  tapi usaha belajarnya 10 -- nilai bersihnya negatif.")
print("  Sistem B lebih lemah, tapi hampir tanpa usaha belajar.")
print("")
print("  Orang bertahan dengan cara lama yang buruk kalau")
print("  usaha pindahnya lebih besar daripada manfaatnya.")


# ============================================
# Pergeseran paradigma
# ============================================
print("")
print("--- pergeseran paradigma ---")

PARADIGMA = [
    ("Batch processing", "kartu berlubang, hasil menyusul",
     "belum interaktif sama sekali"),
    ("Timesharing", "banyak pengguna, satu komputer pusat",
     "lahirnya interaksi: perintah langsung, respons seketika"),
    ("Microprocessor", "daya komputasi dimampatkan ke kepingan murah",
     "lahirnya komputer pribadi lalu komputer jinjing"),
    ("Graphical display", "jendela, ikon, menu, penunjuk",
     "komputer jadi bisa dipelajari orang awam"),
    ("Networking & WWW", "terhubung ke jaringan global",
     "dari mesin terisolasi jadi gerbang komunikasi"),
    ("Ubiquitous computing", "melebur ke lingkungan sehari-hari",
     "komputer berhenti terasa seperti komputer"),
]

for nama, apa, akibat in PARADIGMA:
    print("  " + nama)
    print("      " + apa)
    print("      -> " + akibat)`
  },

  output: `--- tujuh tahap model Norman ---
  1. Menetapkan tujuan               [eksekusi]
  2. Membentuk niat                  [eksekusi]
  3. Menentukan urutan tindakan      [eksekusi]
  4. Melaksanakan tindakan           [eksekusi]
  5. Mempersepsi keadaan sistem      [evaluasi]
  6. Menafsirkan keadaan sistem      [evaluasi]
  7. Mengevaluasi terhadap tujuan    [evaluasi]

--- menempatkan keluhan pada jurangnya ---
  "Saya tahu ini bisa, tapi di mana tombolnya?"
      macet di tahap 3 -> jurang EKSEKUSI
      obat: buat tindakannya TERLIHAT dan terjangkau
  "Sudah kesimpan belum ya?"
      macet di tahap 6 -> jurang EVALUASI
      obat: beri UMPAN BALIK yang jelas
  "Saya klik kirim tiga kali karena tidak ada reaksi"
      macet di tahap 5 -> jurang EVALUASI
      obat: beri UMPAN BALIK yang jelas
  "Mau ubah kata sandi, tidak ketemu menunya"
      macet di tahap 3 -> jurang EKSEKUSI
      obat: buat tindakannya TERLIHAT dan terjangkau
  "Loadingnya selesai atau macet? Tidak jelas"
      macet di tahap 6 -> jurang EVALUASI
      obat: beri UMPAN BALIK yang jelas
  "Tombolnya ada, tapi saya tidak tahu harus isi apa"
      macet di tahap 2 -> jurang EKSEKUSI
      obat: buat tindakannya TERLIHAT dan terjangkau

  Menambah TOMBOL tidak menolong jurang evaluasi.
  Menambah NOTIFIKASI tidak menolong jurang eksekusi.
  Salah menempatkan = perbaikan yang tidak mengubah apa pun.

--- goal vs task ---
  GOAL : Punya salinan cadangan skripsi di penyimpanan awan

  Task lama (7 langkah):
      1. Buka penjelajah berkas
      2. Cari folder skripsi
      3. Klik kanan, pilih Salin
      4. Buka peramban, masuk ke akun awan
      5. Cari folder tujuan
      6. Klik kanan, pilih Tempel
      7. Tunggu unggahan selesai

  Task baru (1 langkah):
      1. Aktifkan sinkronisasi folder skripsi (sekali saja)

  Goal-nya SAMA PERSIS. Task berkurang 6 langkah.
  Pengguna peduli pada GOAL dan menoleransi TASK.
  Menghapus task = kemenangan. Menghapus goal = kegagalan.

--- gaya interaksi ---
  gaya              kekuatan                        kelemahan
  Command line      cepat & kuat bagi ahli          menuntut ingatan
  Menu              memperlihatkan pilihan          lambat kalau dalam
  Natural language  luwes, tanpa belajar            rawan salah tafsir
  Question/answer   menuntun langkah demi langkah   kaku
  Form-fills        rapi untuk masukan data         membosankan
  WIMP              mudah dijelajahi                boros gerakan
  Point and click   langsung & intuitif             perlu ketepatan motorik
  3D interfaces     cocok untuk ruang nyata         berat & mudah tersesat

--- ubah nama 500 berkas sekaligus ---
  WIMP / point-and-click     500 langkah   klik kanan -> ubah nama, per berkas
  Command line                 1 langkah   satu perintah rename dengan pola

  Untuk pekerjaan BERULANG, command line menang telak.
  Untuk MENJELAJAHI hal yang belum dikenal, WIMP menang
  telak -- ia memperlihatkan apa saja yang mungkin.
  Tidak ada gaya yang terbaik; ada gaya yang COCOK.

--- kenapa sistem yang lebih baik bisa ditolak ---
  sistem                 manfaat  usaha  nilai bersih
  Cara lama (manual)           3      0             3  <- dipakai
  Sistem baru A                9     10            -1  <- ditolak
  Sistem baru B                6      1             5  <- dipakai

  Sistem A paling BAIK secara teknis (manfaat 9),
  tapi usaha belajarnya 10 -- nilai bersihnya negatif.
  Sistem B lebih lemah, tapi hampir tanpa usaha belajar.

  Orang bertahan dengan cara lama yang buruk kalau
  usaha pindahnya lebih besar daripada manfaatnya.

--- pergeseran paradigma ---
  Batch processing
      kartu berlubang, hasil menyusul
      -> belum interaktif sama sekali
  Timesharing
      banyak pengguna, satu komputer pusat
      -> lahirnya interaksi: perintah langsung, respons seketika
  Microprocessor
      daya komputasi dimampatkan ke kepingan murah
      -> lahirnya komputer pribadi lalu komputer jinjing
  Graphical display
      jendela, ikon, menu, penunjuk
      -> komputer jadi bisa dipelajari orang awam
  Networking & WWW
      terhubung ke jaringan global
      -> dari mesin terisolasi jadi gerbang komunikasi
  Ubiquitous computing
      melebur ke lingkungan sehari-hari
      -> komputer berhenti terasa seperti komputer`,

  proyek: [
    {
      nama: 'Redesign dashboard LPSE sebuah kabupaten (proyek IMK kelompok)',
      isi: `Situs lama dalam proyek ini memperlihatkan kedua jurang. Jurang pelaksanaan: navigasi membingungkan, sehingga warga tidak tahu harus mulai dari mana. Jurang evaluasi: hasilnya berupa tumpukan tabel dan teks padat yang sulit ditafsirkan orang awam.

Rancangan barunya menjawab keduanya. Alur utamanya dibatasi paling banyak 3 klik dari beranda: buka **Cari Paket**, cari atau saring berdasarkan nama, kategori, atau status, lalu klik kartu untuk melihat detail. Gaya interaksinya gabungan menu dan form-fill (kotak cari dan filter). Hasilnya berupa kartu dengan badge status (berjalan, selesai, dibatalkan) yang bisa ditafsirkan sekilas. Masukan responden tentang tombol Kembali yang kurang menonjol adalah contoh kecil jurang pelaksanaan yang tersisa: pengguna tahu ingin kembali ke daftar, tetapi jalannya kurang terlihat.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menanggapi semua keluhan "aplikasinya membingungkan" dengan cara yang sama.',
      kenapa: 'Kebingungan bisa berasal dari jurang eksekusi atau jurang evaluasi, dan keduanya menuntut perbaikan yang sama sekali berbeda. Memperbesar tombol tidak menolong orang yang sudah menemukan tombolnya tetapi tidak tahu apakah tekanannya berhasil.',
      benar: 'Tanyakan di tahap mana penggunanya macet. Tahap dua sampai empat berarti jurang eksekusi, tahap lima sampai tujuh berarti jurang evaluasi.'
    },
    {
      salah: 'Mencampuradukkan goal dan task saat mendaftar kebutuhan pengguna.',
      kenapa: 'Kalau task dicatat sebagai kebutuhan, kamu akan mempertahankan langkah-langkah yang sebenarnya boleh dihapus. Pengguna tidak menginginkan tujuh langkah menyalin berkas, ia menginginkan salinannya ada.',
      benar: 'Tulis kebutuhan sebagai goal, lalu cari jalan sependek mungkin menuju goal itu. Task boleh dipangkas habis, goal tidak boleh hilang.'
    },
    {
      salah: 'Menganggap satu gaya interaksi lebih unggul secara mutlak.',
      kenapa: 'Command line mengalahkan antarmuka grafis untuk pekerjaan berulang yang bisa ditulis jadi pola, tetapi kalah telak untuk menjelajahi hal yang belum dikenal karena tidak memperlihatkan apa saja yang mungkin. Keunggulannya bergantung pada pekerjaannya.',
      benar: 'Pilih gaya berdasarkan sifat pekerjaannya, dan sediakan lebih dari satu gaya kalau penggunanya beragam.'
    },
    {
      salah: 'Mengira sistem yang lebih baik pasti akan dipakai.',
      kenapa: 'Orang hanya berpindah kalau manfaat yang dirasakan melebihi usaha mempelajarinya. Sistem yang secara teknis unggul tetapi menuntut belajar banyak sering kalah dari cara lama yang buruk tetapi sudah dikuasai.',
      benar: 'Hitung nilai bersihnya: manfaat dikurangi usaha belajar. Turunkan usaha belajar sama seriusnya dengan menaikkan manfaat.'
    },
    {
      salah: 'Menguji antarmuka hanya di lingkungan yang nyaman.',
      kenapa: 'Konteks fisik, sosial, dan organisasi ikut menentukan keberhasilan. Sistem kasir yang sempurna di ruang ber-AC bisa gagal total di pasar yang bising, terkena sinar matahari langsung, dan dipakai dengan tangan basah.',
      benar: 'Uji di tempat sistem itu benar-benar akan dipakai, dengan gangguan yang benar-benar ada di sana.'
    }
  ],

  analogi: `Bayangkan kamu masuk ke **dapur orang lain** dan ingin membuat kopi.

**Gulf of execution** adalah jarak antara *"saya mau merebus air"* dan **menemukan cara melakukannya di dapur ini**.

Kompornya mungkin ada, tetapi tombolnya tersembunyi di belakang. Mungkin ada tujuh kenop dan tidak ada yang berlabel. Kamu **tahu persis apa yang kamu mau** — dan tetap terhenti.

Jurang ini dipersempit dengan membuat tindakan **terlihat**: kenop yang jelas, label yang benar, dan tata letak yang menunjukkan kenop mana untuk tungku mana.

**Gulf of evaluation** adalah jarak antara **kompornya sudah menyala atau belum** dan **apakah kamu bisa tahu**.

Kompor listrik yang tidak berpijar adalah contoh paling jahat. Kamu memutar kenopnya, dan **tidak ada yang berubah**. Tidak ada nyala, tidak ada bunyi, tidak ada panas yang langsung terasa.

Jadi kamu memutarnya lagi. Dan lagi. Lalu meletakkan tangan di atasnya untuk memastikan — dan **terbakar**.

Perhatikan bahwa **memperbesar kenopnya tidak menolong sama sekali** di sini. Kamu sudah menemukannya. Kamu sudah memutarnya. Yang hilang adalah **cara mengetahui hasilnya**.

Yang menolong hanya **lampu kecil yang menyala** ketika tungkunya aktif.

Sekarang lihat ke sekelilingmu: **berapa banyak tombol yang kamu tekan dua kali** dalam hidupmu karena tidak yakin tekanan pertama terdaftar?

Tombol lift. Tombol penyeberangan jalan. Tombol kirim pada formulir yang lambat.

Ketiganya **bekerja dengan sempurna pada tekanan pertama**. Yang gagal adalah **memberitahumu**. Dan akibatnya nyata: formulir yang sama terkirim tiga kali, dan sekarang ada tiga pesanan atas namamu.`,

  latihan: [
    'Sebutkan tujuh tahap model interaksi Norman, dan tandai mana yang termasuk eksekusi dan mana yang evaluasi.',
    'Jelaskan perbedaan gulf of execution dan gulf of evaluation, lalu sebutkan satu perbaikan yang tepat untuk masing-masing.',
    'Untuk tiap keluhan berikut, tentukan jurang mana yang lebar: "tidak ketemu tombol keluarnya", "sudah terkirim belum ya", "saya tidak tahu harus isi apa di kolom ini".',
    'Jelaskan perbedaan domain, goal, dan task, lalu tulis satu goal dari kegiatanmu sehari-hari beserta task yang menyertainya.',
    'Sebutkan delapan gaya interaksi beserta satu kekuatan dan satu kelemahan masing-masing.',
    'Jelaskan kenapa sistem yang secara teknis lebih baik bisa ditolak pengguna, dengan memakai gagasan nilai yang dirasakan.',
    'Urutkan enam pergeseran paradigma dalam sejarah IMK, dan jelaskan apa yang berubah pada tiap lompatan.'
  ],
  kunci: [
    {
      petunjuk: 'Empat tahap sebelum menyentuh layar sampai selesai menyentuhnya, dan tiga tahap sesudahnya.',
      jawab: `| Tahap | Bagian | Contoh: mengirim tugas |
|---|---|---|
| 1. Menetapkan tujuan | eksekusi | tugasku harus sampai ke dosen |
| 2. Membentuk niat | eksekusi | akan kuunggah lewat situs kuliah |
| 3. Menentukan urutan | eksekusi | buka mata kuliah, pilih tugas, unggah |
| 4. Melaksanakan | eksekusi | menekan tombol Unggah |
| 5. Mempersepsi | **evaluasi** | ada tulisan hijau muncul |
| 6. Menafsirkan | **evaluasi** | artinya berkasnya diterima |
| 7. Mengevaluasi | **evaluasi** | ya, tujuannya tercapai |

Kalau di tahap 7 jawabannya "belum", putarannya dimulai lagi.

Banyak rancangan berhenti dipikirkan di tahap 4. Padahal pengguna baru tenang setelah tahap 7.`
    },
    {
      petunjuk: 'Yang satu tidak menemukan caranya. Yang lain tidak tahu hasilnya.',
      jawab: `| | Gulf of execution | Gulf of evaluation |
|---|---|---|
| Jarak antara | keinginan dan cara yang tersedia | keadaan sistem dan yang terlihat |
| Keluhannya | "di mana tombolnya?" | "sudah berhasil belum?" |
| Perbaikannya | buat tindakannya **terlihat**, dengan nama yang dikenal | beri **umpan balik** |

**Contoh perbaikan eksekusi:** tombol "Ekspor" yang tersembunyi di menu titik tiga dipindah ke atas tabel, dan diberi nama "Unduh Excel".

**Contoh perbaikan evaluasi:** setelah menekan Simpan, muncul "Tersimpan pukul 10.42".

Obatnya tidak bisa ditukar. Notifikasi tidak menolong orang yang tidak menemukan tombolnya.`
    },
    {
      petunjuk: 'Apakah keluhannya terjadi sebelum bertindak, atau sesudahnya?',
      jawab: `| Keluhan | Jurang | Perbaikan |
|---|---|---|
| "Tidak ketemu tombol keluarnya" | **eksekusi** | letakkan di menu profil, tempat orang biasa mencarinya |
| "Sudah terkirim belum ya" | **evaluasi** | tampilkan tanda terkirim beserta jamnya |
| "Tidak tahu harus isi apa di kolom ini" | **eksekusi** | beri label yang jelas dan contoh isian |

Yang ketiga menjebak, karena terasa seperti "tidak mengerti". Tetapi orang itu belum bertindak. Ia ingin mengisi, dan tidak tahu caranya.`
    },
    {
      petunjuk: 'Bidangnya, keadaan akhir yang diinginkan, dan langkah-langkahnya.',
      jawab: `- **Domain**: bidang tempat sistemnya dipakai, misalnya transportasi
- **Goal**: keadaan akhir yang diinginkan
- **Task**: langkah untuk sampai ke sana

**Contoh sehari-hari:**

Goal: *sampai di kampus sebelum pukul 7*.

Task dengan ojek daring: buka aplikasi, isi tujuan, pesan, tunggu, naik, bayar.

Task dengan motor sendiri: ambil kunci, periksa bensin, berangkat, cari parkir.

Goal-nya sama, task-nya berbeda. Karena itu aplikasi yang baik bertanya "apa yang bisa kuhapus dari daftar langkah ini?", bukan "bagaimana memperindah setiap langkah?"`
    },
    {
      petunjuk: 'Satu tabel dengan delapan baris. Untuk setiap gaya, tanyakan siapa yang diuntungkan.',
      jawab: `| Gaya | Kekuatan | Kelemahan |
|---|---|---|
| Command line | cepat, bisa ditulis jadi skrip | harus hafal perintahnya |
| Menu | semua pilihan terlihat | lambat untuk yang sudah mahir |
| Bahasa alami | tidak perlu belajar | mudah salah tafsir |
| Tanya jawab | menuntun langkah demi langkah | kaku, sulit melompat |
| Formulir dan lembar kerja | cepat untuk banyak data | melelahkan kalau panjang |
| WIMP | mudah dijelajahi | butuh layar dan ketelitian menunjuk |
| Point and click | sangat mudah dipelajari | pilihannya terbatas |
| Tiga dimensi | alami untuk ruang dan benda | mudah tersesat, berat dijalankan |

Satu aplikasi biasanya mencampur beberapa. Editor kode memakai WIMP, dan juga punya palet perintah yang diketik.`
    },
    {
      petunjuk: 'Bandingkan manfaat yang dirasakan hari ini dengan usaha yang diminta hari ini.',
      jawab: `Orang memakai sistem kalau **nilai yang dirasakannya** lebih besar dari **usaha mempelajarinya**. Kata pentingnya *dirasakan*.

**Contoh:** petugas mencatat peminjaman di buku. Sistem barunya bisa membuat laporan dalam satu detik. Tetapi yang membutuhkan laporan adalah **atasannya**. Bagi petugas, yang berubah hanya: mencatat menjadi lebih lama. Manfaatnya milik orang lain, usahanya milik dia.

Karena itu ia tetap memakai buku, dan mengisi sistemnya sore hari kalau ingat.

**Yang bisa dilakukan:** beri manfaat untuk orang yang mengetik. Misalnya nama peminjam terisi sendiri dari nomor anggotanya, sehingga mencatat di sistem lebih cepat daripada di buku.`
    },
    {
      petunjuk: 'Untuk setiap lompatan, tanyakan: siapa yang sekarang bisa memakai komputer dan sebelumnya tidak?',
      jawab: `| Urutan | Paradigma | Yang berubah |
|---|---|---|
| 1 | Batch processing | belum ada interaksi, hasilnya diambil nanti |
| 2 | Timesharing | orang bisa memberi perintah dan **langsung** dijawab |
| 3 | Microprocessor | satu orang bisa punya komputer **sendiri** |
| 4 | Graphical display | orang yang bukan ahli bisa memakainya |
| 5 | Networking dan Web | komputer menjadi alat **berhubungan**, bukan hanya menghitung |
| 6 | Ubiquitous computing | komputernya ada di mana-mana dan tidak lagi terlihat sebagai komputer |

Polanya: setiap lompatan membuat komputer makin **dekat** dengan orangnya, dari ruangan khusus, ke meja, ke saku, lalu ke jam tangan.

Setiap lompatan juga membawa masalah baru. Sejak timesharing, waktu tanggap menjadi penting. Sejak Web, privasi menjadi penting.`
    }
  ]
});

TOPICS.push({
  id: 'imk-ucd-usability',
  judul: 'User-Centered Design & Evaluasi Usability',
  kategori: 'imk',
  tag: ['UCD', 'usability', 'SUS', 'WCAG', 'prototype', 'kontras', 'evaluasi'],
  ringkas: 'Merancang dari kebutuhan pengguna, lalu membuktikannya dengan angka — SUS dan rasio kontras dihitung sungguhan.',

  fungsi: `**Merancang berdasarkan kebutuhan pengguna nyata, lalu membuktikannya dengan angka.**

Terpakai di:

- **Bab evaluasi** tugas akhir — SUS adalah alat yang paling sering dipakai
- **Membuktikan perbaikan** — bukan sekadar mengatakan "lebih bagus"
- **Aksesibilitas** — memenuhi standar kontras dan ukuran sentuh
- **Menentukan prioritas perbaikan** dari temuan pengujian

Yang paling sering salah dipahami: **skor SUS bukan persentase.**

Angka 68 bukan berarti 68 persen pengguna puas — ia nilai pada skala yang rata-rata industrinya kebetulan 68.

Dan satu hal yang wajib dilakukan tetapi hampir selalu dilewatkan: **hitung ulang angkamu sendiri.** Angka yang muncul di dua tempat dalam satu laporan sering berbeda.`,

  feynman: {
    inti: `Penjahit yang baik **mengukur badanmu dulu**, membuat pola dari kertas, menyuruhmu mencoba, lalu memperbaiki, baru memotong kain mahal. Itulah **User-Centered Design**: pahami pengguna, rancang, buat purwarupa murah, uji dengan pengguna sungguhan, lalu ulangi.

Ujinya punya dua sisi. Amati orang **mengerjakan tugas** nyata (berhasil? berapa lama? di mana tersendat?), lalu ukur kesannya dengan kuesioner seperti **SUS**: 10 pertanyaan yang menghasilkan skor 0 sampai 100, dengan rata-rata umum sekitar 68.

Satu hal yang sering terlupa: skor tinggi baru berarti kalau ada **pembandingnya**. "Desain baru dapat 86" belum membuktikan lebih baik daripada desain lama sebelum desain lama diukur dengan cara yang sama.`,
    istilah: [
      { awam: 'mengukur badan dulu', teknis: 'riset pengguna (empathy map, kuesioner, persona)' },
      { awam: 'pola dari kertas', teknis: 'prototipe lo-fi' },
      { awam: 'baju percobaan yang mirip asli', teknis: 'prototipe hi-fi' },
      { awam: 'menyuruh mencoba', teknis: 'usability testing dengan skenario tugas' },
      { awam: 'kuesioner kesan 10 butir', teknis: 'System Usability Scale (SUS)' },
      { awam: 'pembanding', teknis: 'baseline / uji A-B' }
    ],
    uji: [
      'Kenapa prototipe lo-fi sengaja dibuat tanpa warna?',
      'Kenapa skor SUS desain baru perlu dibandingkan dengan skor desain lama?',
      'Kenapa responden uji harus mirip dengan pengguna sasaran?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya hasil pengujian usability dengan skor SUS yang benar dan pemeriksaan kontras yang terhitung, bukan diperkirakan.`,
    alat: [
      'Kuesioner SUS 10 butir',
      'Spreadsheet atau Python',
      'Alat pemeriksa kontras seperti WebAIM'
    ],
    langkah: [
      { judul: 'Mulai dari lo-fi, bukan hi-fi',
        isi: `Buat purwarupa abu-abu tanpa warna dan gambar dulu.

Kalau kamu menunjukkan hi-fi lebih dulu, komentar yang masuk akan tentang **warna** — dan masalah struktur terlewat, padahal itu yang jauh lebih mahal diperbaiki nanti.` },
      { judul: 'Siapkan skenario tugas, bukan pertanyaan',
        isi: `Jangan bertanya *"bagaimana menurutmu?"*. Beri tugas: *"cari paket tender di wilayah kabupatenmu dan buka rinciannya"*.

Lalu **diam dan amati**. Jangan membantu, jangan menjelaskan.

Setiap kali kamu tergoda menjelaskan, itu tanda ada yang perlu diperbaiki di antarmukanya.` },
      { judul: 'Catat yang terukur',
        isi: `Untuk tiap responden catat: berapa lama menyelesaikan tugas, berapa kali salah, dan apakah selesai tanpa bantuan.

Angka ini jauh lebih berguna daripada kesan umum, dan bisa dibandingkan sebelum dan sesudah perbaikan.` },
      { judul: 'Hitung SUS dengan rumus yang benar',
        isi: `- butir **ganjil**: nilai dikurangi 1
- butir **genap**: 5 dikurangi nilai
- jumlahkan kesepuluh hasilnya, lalu **kalikan 2,5**

Periksa kewarasannya: responden yang mencentang angka sama untuk semua butir **harus** menghasilkan tepat 50. Kalau tidak, rumusmu salah.` },
      { judul: 'Hitung ulang angkamu sendiri',
        isi: `Jumlahkan seluruh skor dan bagi jumlah responden — dengan kode atau spreadsheet, bukan dengan tangan.

Lalu periksa apakah angka yang kamu tulis di bab pembahasan **sama** dengan yang di bab kesimpulan.

Ini kesalahan yang sangat sering terjadi dan sangat mudah ditemukan penguji.` },
      { judul: 'Hitung rasio kontras, jangan menebak',
        isi: `Pakai **webaim.org/resources/contrastchecker** untuk **setiap** pasangan warna teks dan latar yang kamu pakai — bukan hanya yang terbaik.

Syarat WCAG AA: **4,5:1** untuk teks biasa, **3:1** untuk teks besar.

Mata bukan alat ukur: teks biru di atas hitam terlihat cukup jelas tetapi rasionya sekitar 2,4 dan gagal.` },
      { judul: 'Sebutkan sumber standar dengan tepat',
        isi: `Ukuran target sentuh 44 kali 44 berasal dari pedoman Apple, dan di WCAG 2.1 ia kriteria **AAA**.

Syarat setingkat **AA** baru muncul di WCAG 2.2 dengan ukuran 24 kali 24.

Memakai 44 itu keputusan bagus; menyebutnya syarat AA yang keliru — dan penguji yang teliti akan menanyakannya.` }
    ],
    cek: [
      'Responden yang mencentang angka sama untuk semua butir menghasilkan skor tepat 50',
      'Angka rata-rata SUS di semua bab laporanmu sama persis',
      'Setiap pasangan warna yang kamu pakai sudah dihitung rasio kontrasnya'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa diukur begitu',

  konsep: `
**User-Centered Design (UCD)** adalah pendekatan yang menempatkan **kebutuhan pengguna sungguhan** sebagai dasar setiap keputusan desain — bukan selera perancang, bukan kebiasaan lama.

Alurnya berputar: **pahami pengguna → tentukan kebutuhan → rancang → evaluasi → ulangi**.

Yang membedakannya dari "merancang lalu bertanya pendapat orang" adalah **evaluasi terjadi sebelum dibangun**, dan **hasilnya benar-benar mengubah rancangan**.

**Memahami pengguna**

**Empathy map** memetakan pengguna dalam empat kuadran: apa yang ia **pikirkan dan rasakan**, apa yang ia **lihat**, apa yang ia **katakan dan lakukan**, dan apa yang ia **dengar** dari sekitarnya.

Gunanya memaksa perancang keluar dari kepalanya sendiri. Perancang tahu di mana tombolnya karena **dia yang menaruh**; pengguna tidak.

**Kebutuhan fungsional dan non-fungsional**

- **Fungsional** — **apa yang sistem lakukan**. "Sistem harus menyediakan pencarian paket tender."
- **Non-fungsional** — **seberapa baik ia melakukannya**. "Waktu muat halaman di bawah 2 detik."

Non-fungsional sering diabaikan karena tidak terlihat sebagai fitur. Padahal ia yang menentukan apakah fitur itu **layak dipakai**. Pencarian yang benar tetapi butuh 30 detik sama saja dengan tidak ada.

**Purwarupa bertingkat**

- **Lo-fi** — kotak abu-abu tanpa warna dan gambar. Fokusnya **struktur dan alur**.
- **Hi-fi** — warna, tipografi, dan data yang realistis. Fokusnya **rasa akhir**.

Urutannya penting. Kalau kamu menunjukkan hi-fi lebih dulu, orang akan **berkomentar soal warna** dan melewatkan masalah struktur. Lo-fi yang sengaja dibuat jelek **memaksa perhatian ke hal yang benar**.

**System Usability Scale (SUS)**

Kuesioner sepuluh butir dengan skala Likert 1 sampai 5. Butir ganjil bernada **positif**, butir genap bernada **negatif** — sengaja diselang-seling supaya responden **membaca**, tidak asal mencentang satu kolom.

**Cara menghitungnya:**

- Butir **ganjil**: nilai dikurangi 1
- Butir **genap**: 5 dikurangi nilai
- Jumlahkan kesepuluh hasilnya → rentangnya 0 sampai 40
- **Kalikan 2,5** → skor akhir 0 sampai 100

**Skor SUS bukan persentase.** Angka 68 bukan berarti "68 persen pengguna puas" — ia adalah nilai pada skala yang **rata-ratanya memang 68**.

**Penafsirannya:** ≥ 80,3 **Excellent** · 68–80,3 **Good** · 51–68 **OK** · < 51 **Poor**

**Aksesibilitas dan rasio kontras**

**WCAG 2.1** menetapkan syarat kontras antara teks dan latarnya:

- **Level AA** — **4,5:1** untuk teks biasa, **3:1** untuk teks besar
- **Level AAA** — **7:1** untuk teks biasa, **4,5:1** untuk teks besar

Rasio dihitung dari **luminansi relatif**, bukan selisih warna. Rumusnya \`(L1 + 0,05) / (L2 + 0,05)\` dengan L1 yang lebih terang.

Dan luminansi **tidak sebanding lurus dengan angka RGB** — tiap kanal dikoreksi dulu secara gamma, lalu ditimbang: hijau 0,7152 · merah 0,2126 · biru 0,0722.

Hijau dihitung **hampir sepuluh kali lebih berat daripada biru**, karena mata manusia jauh lebih peka terhadapnya. Inilah sebabnya kamu **tidak bisa menebak rasio kontras dengan mata** — teks biru di atas hitam terlihat cukup jelas tetapi rasionya rendah.

**Ukuran target sentuh**

Sering disebut "44×44 piksel sesuai WCAG AA". **Itu tidak tepat.**

- **44×44** berasal dari pedoman Apple, dan di WCAG 2.1 ia adalah kriteria **2.5.5 Target Size** tingkat **AAA**
- WCAG 2.2 menambahkan **2.5.8 Target Size (Minimum)** tingkat **AA** dengan syarat **24×24**

Memakai 44×44 adalah keputusan bagus. Menyebutnya sebagai syarat AA adalah keliru.

**Melacak gerak mata**

*Eye tracking* merekam ke mana pengguna melihat. Dua istilah pokoknya:

- **Fiksasi**: mata berhenti sebentar. Di sinilah informasi diserap
- **Sakade**: lompatan cepat di antara dua fiksasi

Hasilnya sering ditampilkan sebagai peta panas. Hati-hati menafsirkannya. Fiksasi yang lama bisa berarti **tertarik**, bisa juga berarti **bingung**. Alat ini menunjukkan ke mana orang melihat, bukan alasannya. Karena itu gabungkan dengan wawancara, atau minta pengguna berpikir sambil bersuara.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# SUS: kenapa butir ganjil dan genap dihitung TERBALIK\n#\n# Butir ganjil bernada POSITIF:\n#   "Saya rasa sistem ini mudah digunakan"     -> nilai - 1\n# Butir genap bernada NEGATIF:\n#   "Saya rasa sistem ini terlalu rumit"       -> 5 - nilai\n#\n# Responden yang asal mencentang kolom 5 semua akan\n# mendapat: (5-1) + (5-5) + (5-1) + (5-5) + ...\n#         =   4  +   0  +   4  +   0  + ... = 20\n#         -> skor 50, persis di tengah\n#\n# Jadi mencentang asal TIDAK menghasilkan skor tinggi.\n# Nada yang diselang-seling memaksa responden MEMBACA.',
      penjelasan: `
Ini rancangan kuesioner yang cerdas, dan alasannya layak dipahami karena berlaku untuk **setiap kuesioner yang akan kamu buat**.

Masalah yang dipecahkannya bernama **acquiescence bias** — kecenderungan orang menyetujui apa pun yang ditanyakan, apalagi kalau ia lelah, terburu-buru, atau merasa tidak enak mengkritik.

Kalau **kesepuluh butir bernada positif**, responden yang malas cukup menarik garis lurus di kolom "sangat setuju" dan selesai dalam lima detik. Hasilnya: **skor 100**, tanpa satu pun informasi sungguhan.

Sekarang lihat apa yang terjadi dengan nada yang diselang-seling.

Responden yang sama mencentang 5 untuk semuanya. Butir ganjil memberi \`5 − 1 = 4\`. Butir genap memberi \`5 − 5 = 0\`. Lima butir ganjil dan lima butir genap menghasilkan \`(4 × 5) + (0 × 5) = 20\`, lalu \`20 × 2,5 = 50\`.

**Persis di tengah** — dan itu memang tepat, karena jawaban semacam itu **tidak menyampaikan apa-apa**.

Hal yang sama terjadi pada yang mencentang 1 semua: butir ganjil memberi 0, butir genap memberi 4, jumlahnya tetap 20, skornya tetap 50.

**Mencentang asal tidak bisa menghasilkan skor tinggi maupun rendah.** Untuk mendapat skor ekstrem, responden **harus membaca dan menjawab berbeda-beda** — dan itulah yang diinginkan.

Ada satu hal lagi yang sering disalahpahami: **skor SUS bukan persentase**.

Angka 68 tidak berarti 68 persen pengguna puas. Ia adalah nilai pada skala yang **rata-rata industrinya kebetulan 68**. Skor 86 berarti sistemmu berada jauh di atas rata-rata itu — bukan berarti 86 persen orang menyukainya.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Evaluasi usability: menghitung SUS & kontras
# Data nyata dari projek redesign dashboard
# situs pengadaan sebuah kabupaten (proyek IMK)
# ============================================

# --------------------------------------------
# 1. Cara SUS dihitung dari jawaban mentah
# --------------------------------------------
def skor_sus(jawaban):
    """jawaban: 10 nilai Likert 1-5, butir 1..10 berurutan."""
    if len(jawaban) != 10:
        raise ValueError("SUS harus tepat 10 butir")
    total = 0
    for i, nilai in enumerate(jawaban):     # i = 0..9
        ganjil = (i % 2 == 0)               # butir ke-1 ada di indeks 0
        total += (nilai - 1) if ganjil else (5 - nilai)
    return total * 2.5, total


print("--- cara SUS dihitung ---")
CONTOH = [
    ("centang 5 semua", [5]*10),
    ("centang 1 semua", [1]*10),
    ("centang 3 semua", [3]*10),
    ("jawaban sungguhan", [5,1,5,2,4,1,5,1,4,2]),
]
for nama, jwb in CONTOH:
    skor, mentah = skor_sus(jwb)
    print("  " + nama.ljust(20) + "normalisasi " + str(mentah).rjust(2) +
          "   skor " + ("%.1f" % skor).rjust(5))

print("")
print("  Mencentang asal SELALU menghasilkan 50 -- persis di")
print("  tengah. Nada butir yang diselang-seling positif dan")
print("  negatif membuat jawaban asal tidak berguna, sehingga")
print("  responden terpaksa MEMBACA.")


# --------------------------------------------
# 2. Hasil sungguhan: 17 responden proyek IMK
# --------------------------------------------
RESPONDEN = [              # nama diganti kode
    ("R01", 35), ("R02", 34), ("R03", 35), ("R04", 36),
    ("R05", 36), ("R06", 35), ("R07", 35), ("R08", 35),
    ("R09", 34), ("R10", 32), ("R11", 37), ("R12", 36),
    ("R13", 35), ("R14", 35), ("R15", 33), ("R16", 31),
    ("R17", 35),
]

def tafsir(skor):
    if skor >= 80.3: return "Excellent"
    if skor >= 68:   return "Good"
    if skor >= 51:   return "OK"
    return "Poor"

print("")
print("--- hasil SUS: 17 responden ---")
print("  " + "responden".ljust(20) + "normalisasi".rjust(12) +
      "skor".rjust(8) + "  tafsiran")
skor_semua = []
for nama, mentah in RESPONDEN:
    skor = mentah * 2.5
    skor_semua.append(skor)
    print("  " + nama.ljust(20) + str(mentah).rjust(12) +
          ("%.1f" % skor).rjust(8) + "  " + tafsir(skor))

rata = sum(skor_semua) / len(skor_semua)
print("")
print("  n             = " + str(len(skor_semua)))
print("  terendah      = %.1f  (%s)" % (min(skor_semua),
                                        tafsir(min(skor_semua))))
print("  tertinggi     = %.1f  (%s)" % (max(skor_semua),
                                        tafsir(max(skor_semua))))
print("  RATA-RATA     = %.4f" % rata)
print("  dibulatkan    = %.2f  -> %s" % (rata, tafsir(rata)))


# --------------------------------------------
# 3. Memeriksa angka yang tertulis di laporan
# --------------------------------------------
print("")
print("--- memeriksa angka laporan sendiri ---")
print("  BAB VI  laporan menulis : 86.62")
print("  hitung ulang            : %.2f   -> COCOK" % rata)
print("  BAB VII laporan menulis : 82.5")
print("  hitung ulang            : %.2f   -> TIDAK COCOK" % rata)
print("")
print("  Dua bab dalam satu laporan menyebut angka berbeda.")
print("  Yang benar adalah 86.62; angka 82.5 di kesimpulan")
print("  kemungkinan sisa dari perhitungan versi lama.")
print("")
print("  Pelajarannya: SELALU hitung ulang angka yang kamu")
print("  tulis, terutama yang muncul di lebih dari satu tempat.")


# --------------------------------------------
# 4. Rasio kontras WCAG -- dihitung, bukan ditebak
# --------------------------------------------
def luminansi(heks):
    """Luminansi relatif menurut WCAG 2.1."""
    heks = heks.lstrip("#")
    kanal = [int(heks[i:i+2], 16) / 255 for i in (0, 2, 4)]
    lurus = []
    for c in kanal:
        if c <= 0.03928:
            lurus.append(c / 12.92)
        else:
            lurus.append(((c + 0.055) / 1.055) ** 2.4)
    # hijau ditimbang jauh lebih berat: mata lebih peka padanya
    return 0.2126*lurus[0] + 0.7152*lurus[1] + 0.0722*lurus[2]


def rasio_kontras(a, b):
    la, lb = luminansi(a), luminansi(b)
    if la < lb:
        la, lb = lb, la
    return (la + 0.05) / (lb + 0.05)


def lulus(rasio, besar=False):
    aa  = 3.0 if besar else 4.5
    aaa = 4.5 if besar else 7.0
    if rasio >= aaa: return "AAA"
    if rasio >= aa:  return "AA"
    return "GAGAL"


# Palet "Civic Clarity" dari laporan proyek IMK
PASANGAN = [
    ("Teks utama / latar",     "#1F2937", "#F9FAFB"),
    ("Teks utama / kartu",     "#1F2937", "#FFFFFF"),
    ("Teks pendukung / latar", "#6B7280", "#F9FAFB"),
    ("Teks pendukung / kartu", "#6B7280", "#FFFFFF"),
    ("Teks tombol / merah",    "#FFFFFF", "#D32F2F"),
    ("Merah / latar",          "#D32F2F", "#F9FAFB"),
    ("Garis tepi / latar",     "#E5E7EB", "#F9FAFB"),
]

print("")
print("--- rasio kontras palet 'Civic Clarity' ---")
print("  " + "pasangan".ljust(24) + "warna".ljust(20) +
      "rasio".rjust(8) + "  hasil")
for nama, depan, belakang in PASANGAN:
    r = rasio_kontras(depan, belakang)
    print("  " + nama.ljust(24) + (depan + " / " + belakang).ljust(20) +
          ("%.2f:1" % r).rjust(8) + "  " + lulus(r))

print("")
print("  Syarat WCAG 2.1 untuk teks biasa:")
print("      Level AA  : 4.5:1")
print("      Level AAA : 7.0:1")


# --------------------------------------------
# 5. Memeriksa klaim aksesibilitas laporan
# --------------------------------------------
print("")
print("--- memeriksa klaim aksesibilitas laporan ---")
r_utama = rasio_kontras("#1F2937", "#F9FAFB")
r_dukung = rasio_kontras("#6B7280", "#F9FAFB")

print("  Laporan menulis: 'rasio kontras MINIMUM 7:1'")
print("")
print("  teks utama    #1F2937 / #F9FAFB = %.2f:1   jauh di atas 7" % r_utama)
print("  teks pendukung #6B7280 / #F9FAFB = %.2f:1   DI BAWAH 7" % r_dukung)
print("")
print("  Jadi kata 'minimum' itu keliru. Yang benar:")
print("  teks utama mencapai AAA, teks pendukung hanya AA.")
print("  Keduanya LULUS standar AA -- klaimnya yang berlebihan,")
print("  bukan desainnya yang salah.")
print("")
print("  Pelajarannya: periksa SETIAP pasangan warna, bukan")
print("  hanya pasangan terbaiknya.")


# --------------------------------------------
# 6. Kenapa kontras tidak bisa ditebak dengan mata
# --------------------------------------------
print("")
print("--- kenapa kontras harus DIHITUNG ---")
COBA = [
    ("Biru murni / hitam",  "#0000FF", "#000000"),
    ("Hijau murni / hitam", "#00FF00", "#000000"),
    ("Kuning / putih",      "#FFFF00", "#FFFFFF"),
    ("Kuning / hitam",      "#FFFF00", "#000000"),
]
for nama, a, b in COBA:
    print("  " + nama.ljust(22) + ("%.2f:1" % rasio_kontras(a, b)).rjust(9) +
          "   " + lulus(rasio_kontras(a, b)))

print("")
print("  Biru dan hijau sama-sama 'warna terang' bagi mata,")
print("  tapi rasionya jauh berbeda. Penyebabnya pembobotan")
print("  luminansi: hijau 0.7152, merah 0.2126, biru 0.0722.")
print("  Hijau dihitung hampir 10x lebih berat daripada biru.")


# --------------------------------------------
# 7. Ukuran target sentuh: meluruskan salah kaprah
# --------------------------------------------
print("")
print("--- ukuran target sentuh ---")
ATURAN = [
    ("Apple HIG",              "44 x 44 pt", "pedoman Apple, bukan WCAG"),
    ("WCAG 2.1 SC 2.5.5",      "44 x 44 px", "Level AAA"),
    ("WCAG 2.2 SC 2.5.8",      "24 x 24 px", "Level AA"),
]
for nama, ukuran, ket in ATURAN:
    print("  " + nama.ljust(22) + ukuran.ljust(13) + ket)

print("")
print("  Sering ditulis '44x44 sesuai WCAG AA'. Itu KELIRU:")
print("  di WCAG 2.1 ukuran 44x44 adalah kriteria AAA, dan")
print("  syarat AA baru muncul di WCAG 2.2 dengan 24x24.")
print("  Memakai 44x44 itu keputusan bagus -- menyebutnya")
print("  syarat AA yang tidak tepat.")`
  },

  output: `--- cara SUS dihitung ---
  centang 5 semua     normalisasi 20   skor  50.0
  centang 1 semua     normalisasi 20   skor  50.0
  centang 3 semua     normalisasi 20   skor  50.0
  jawaban sungguhan   normalisasi 36   skor  90.0

  Mencentang asal SELALU menghasilkan 50 -- persis di
  tengah. Nada butir yang diselang-seling positif dan
  negatif membuat jawaban asal tidak berguna, sehingga
  responden terpaksa MEMBACA.

--- hasil SUS: 17 responden ---
  responden            normalisasi    skor  tafsiran
  R01                           35    87.5  Excellent
  R02                           34    85.0  Excellent
  R03                           35    87.5  Excellent
  R04                           36    90.0  Excellent
  R05                           36    90.0  Excellent
  R06                           35    87.5  Excellent
  R07                           35    87.5  Excellent
  R08                           35    87.5  Excellent
  R09                           34    85.0  Excellent
  R10                           32    80.0  Good
  R11                           37    92.5  Excellent
  R12                           36    90.0  Excellent
  R13                           35    87.5  Excellent
  R14                           35    87.5  Excellent
  R15                           33    82.5  Excellent
  R16                           31    77.5  Good
  R17                           35    87.5  Excellent

  n             = 17
  terendah      = 77.5  (Good)
  tertinggi     = 92.5  (Excellent)
  RATA-RATA     = 86.6176
  dibulatkan    = 86.62  -> Excellent

--- memeriksa angka laporan sendiri ---
  BAB VI  laporan menulis : 86.62
  hitung ulang            : 86.62   -> COCOK
  BAB VII laporan menulis : 82.5
  hitung ulang            : 86.62   -> TIDAK COCOK

  Dua bab dalam satu laporan menyebut angka berbeda.
  Yang benar adalah 86.62; angka 82.5 di kesimpulan
  kemungkinan sisa dari perhitungan versi lama.

  Pelajarannya: SELALU hitung ulang angka yang kamu
  tulis, terutama yang muncul di lebih dari satu tempat.

--- rasio kontras palet 'Civic Clarity' ---
  pasangan                warna                  rasio  hasil
  Teks utama / latar      #1F2937 / #F9FAFB    14.05:1  AAA
  Teks utama / kartu      #1F2937 / #FFFFFF    14.68:1  AAA
  Teks pendukung / latar  #6B7280 / #F9FAFB     4.63:1  AA
  Teks pendukung / kartu  #6B7280 / #FFFFFF     4.83:1  AA
  Teks tombol / merah     #FFFFFF / #D32F2F     4.98:1  AA
  Merah / latar           #D32F2F / #F9FAFB     4.76:1  AA
  Garis tepi / latar      #E5E7EB / #F9FAFB     1.18:1  GAGAL

  Syarat WCAG 2.1 untuk teks biasa:
      Level AA  : 4.5:1
      Level AAA : 7.0:1

--- memeriksa klaim aksesibilitas laporan ---
  Laporan menulis: 'rasio kontras MINIMUM 7:1'

  teks utama    #1F2937 / #F9FAFB = 14.05:1   jauh di atas 7
  teks pendukung #6B7280 / #F9FAFB = 4.63:1   DI BAWAH 7

  Jadi kata 'minimum' itu keliru. Yang benar:
  teks utama mencapai AAA, teks pendukung hanya AA.
  Keduanya LULUS standar AA -- klaimnya yang berlebihan,
  bukan desainnya yang salah.

  Pelajarannya: periksa SETIAP pasangan warna, bukan
  hanya pasangan terbaiknya.

--- kenapa kontras harus DIHITUNG ---
  Biru murni / hitam       2.44:1   GAGAL
  Hijau murni / hitam     15.30:1   AAA
  Kuning / putih           1.07:1   GAGAL
  Kuning / hitam          19.56:1   AAA

  Biru dan hijau sama-sama 'warna terang' bagi mata,
  tapi rasionya jauh berbeda. Penyebabnya pembobotan
  luminansi: hijau 0.7152, merah 0.2126, biru 0.0722.
  Hijau dihitung hampir 10x lebih berat daripada biru.

--- ukuran target sentuh ---
  Apple HIG             44 x 44 pt   pedoman Apple, bukan WCAG
  WCAG 2.1 SC 2.5.5     44 x 44 px   Level AAA
  WCAG 2.2 SC 2.5.8     24 x 24 px   Level AA

  Sering ditulis '44x44 sesuai WCAG AA'. Itu KELIRU:
  di WCAG 2.1 ukuran 44x44 adalah kriteria AAA, dan
  syarat AA baru muncul di WCAG 2.2 dengan 24x24.
  Memakai 44x44 itu keputusan bagus -- menyebutnya
  syarat AA yang tidak tepat.`,

  proyek: [
    {
      nama: 'Redesign dashboard LPSE sebuah kabupaten (proyek IMK kelompok)',
      isi: `Proyek ini menjalankan siklus UCD dengan lengkap: empathy map dan kuesioner awal, kebutuhan fungsional dan nonfungsional (termasuk WCAG 2.1 AA dan waktu muat di bawah 2 detik), sitemap dan user flow, wireframe lo-fi abu-abu dengan Google Stitch, prototipe hi-fi di Figma dengan hotspot, lalu uji usability dengan skenario mencari paket tender dan kuesioner SUS.

Laporan mencatat 17 responden dan rata-rata SUS **86,62**, kategori *Excellent*. Hitungan ulang dari total skor di tabelnya memberi angka yang sama (589 / 17 x 2,5). Tiga langkah lanjutan terlihat dari laporannya:

- **Angka di kesimpulan berbeda**: bab kesimpulan menulis 82,5 / 100, padahal bab evaluasi 86,62. Angka yang sama harus dipakai di seluruh laporan.
- **Belum ada pembanding**: klaim "lebih mudah dibandingkan sistem lama" baru terbukti bila situs lama diuji dengan skenario dan SUS yang sama.
- **Responden homogen**: sasarannya masyarakat awam, tetapi survei awalnya didominasi mahasiswa 18 sampai 24 tahun. Rekomendasi laporan sendiri, minimal 20 responden, sebaiknya juga mencakup warga yang lebih tua.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menafsirkan skor SUS sebagai persentase kepuasan.',
      kenapa: 'Skor 68 bukan berarti enam puluh delapan persen pengguna puas. Ia adalah nilai pada skala yang rata-rata industrinya kebetulan 68, sehingga skor di bawah itu berarti di bawah rata-rata, bukan berarti mayoritas tidak puas.',
      benar: 'Bandingkan skor dengan rentang penafsirannya: di atas 80,3 Excellent, 68 sampai 80,3 Good, 51 sampai 68 OK, di bawah 51 Poor.'
    },
    {
      salah: 'Membuat semua butir kuesioner bernada positif.',
      kenapa: 'Responden yang lelah atau tidak enak mengkritik akan menarik garis lurus di kolom setuju, dan hasilnya sempurna tanpa satu pun informasi sungguhan. SUS menghindarinya dengan menyelang-nyeling nada positif dan negatif, sehingga jawaban asal selalu berakhir di angka lima puluh.',
      benar: 'Selang-seling nada butir, dan periksa apakah ada responden yang jawabannya seragam untuk semua butir.'
    },
    {
      salah: 'Mengklaim seluruh palet memenuhi rasio kontras tertentu berdasarkan satu pasangan terbaiknya.',
      kenapa: 'Teks utama yang gelap di atas latar terang bisa mencapai empat belas banding satu, tetapi teks pendukung berwarna abu-abu di latar yang sama hanya mencapai sekitar empat setengah banding satu. Klaim minimum tujuh banding satu jadi tidak benar meski desainnya sendiri lulus AA.',
      benar: 'Hitung setiap pasangan yang benar-benar dipakai, lalu sebutkan yang paling rendah sebagai angka minimum.'
    },
    {
      salah: 'Menebak rasio kontras dengan melihat warnanya.',
      kenapa: 'Luminansi tidak sebanding lurus dengan angka RGB dan tiap kanal ditimbang berbeda, dengan hijau hampir sepuluh kali lebih berat daripada biru. Biru murni di atas hitam terlihat cukup terang tetapi rasionya hanya sekitar dua setengah banding satu dan gagal.',
      benar: 'Hitung dengan rumus WCAG atau pakai alat pemeriksa kontras. Mata bukan alat ukur untuk hal ini.'
    },
    {
      salah: 'Menyebut ukuran target sentuh 44 kali 44 sebagai syarat WCAG level AA.',
      kenapa: 'Angka itu berasal dari pedoman Apple, dan di WCAG 2.1 kriteria 2.5.5 dengan ukuran tersebut berada di level AAA. Syarat setingkat AA baru muncul di WCAG 2.2 lewat kriteria 2.5.8 dengan ukuran 24 kali 24.',
      benar: 'Tetap pakai 44 kali 44 karena memang lebih baik, tetapi sebutkan sumbernya dengan tepat.'
    },
    {
      salah: 'Menunjukkan purwarupa hi-fi lebih dulu untuk meminta masukan struktur.',
      kenapa: 'Warna dan tipografi yang sudah jadi menarik seluruh perhatian, sehingga komentar yang masuk berkisar pada selera visual dan masalah alur terlewat. Padahal masalah struktur jauh lebih mahal diperbaiki belakangan.',
      benar: 'Mulai dari lo-fi yang sengaja polos dan abu-abu, supaya perhatian terpaksa jatuh pada struktur dan alur.'
    }
  ],

  analogi: `Bayangkan kamu menilai sebuah **restoran baru**.

**Lo-fi prototype** adalah **denah meja di atas kertas**. Tidak ada warna, tidak ada foto makanan, tidak ada musik.

Kelihatannya membosankan — dan **itu tepat sasaran**. Karena tanpa gangguan visual, kamu akhirnya memperhatikan hal yang sesungguhnya penting: **jalan ke toilet melewati dapur**.

Kalau kamu ditunjukkan **foto interior yang indah** lebih dulu, kamu akan berkomentar soal pilihan lampunya — dan **tidak menyadari denahnya** sampai kamu benar-benar berjalan ke toilet, saat temboknya sudah berdiri.

**SUS** adalah kuesioner kepuasan yang diberikan setelah makan. Dan pertanyaannya **sengaja diselang-seling**:

- *"Makanannya enak?"*
- *"Pelayanannya lambat?"*
- *"Tempatnya nyaman?"*
- *"Harganya terlalu mahal?"*

Kalau semuanya bernada positif, tamu yang **tidak enak hati** — dan di Indonesia itu banyak — akan mencentang "sangat setuju" di semuanya untuk cepat selesai, dan restorannya mendapat nilai sempurna yang tidak berarti apa-apa.

Dengan nada diselang-seling, tamu yang mencentang kolom yang sama untuk semuanya **otomatis mendapat nilai tengah** — karena ia baru saja bilang makanannya enak **dan** pelayanannya lambat.

Untuk memberi nilai tinggi, ia **terpaksa membaca**.

Terakhir, **rasio kontras**, dan kenapa ia tidak boleh ditebak.

Bayangkan menilai apakah papan menu **terbaca dari meja paling belakang**. Kamu berdiri di depan papan itu, membacanya dengan mudah, dan berkata **"jelas kok"**.

Tetapi kamu **hafal menunya**. Kamu tahu tulisannya apa. Matamu **muda**. Dan kamu berdiri satu meter dari papan.

Rasio kontras adalah cara **berhenti mengandalkan penilaianmu sendiri** dan memakai angka. Dan angka itu sering mengejutkan: **teks biru di atas hitam** terasa cukup jelas bagi matamu, tetapi rasionya hanya sekitar **2,4:1** — gagal telak.

Sementara **hijau di atas hitam yang terasa serupa** mencapai lebih dari **15:1**.

Matamu tidak berbohong. Ia hanya **bukan alat ukur**.`,

  latihan: [
    'Jelaskan alur User-Centered Design dan sebutkan apa yang membedakannya dari merancang lalu meminta pendapat orang.',
    'Jelaskan perbedaan kebutuhan fungsional dan non-fungsional, lalu tulis dua contoh masing-masing untuk sebuah situs perpustakaan kampus.',
    'Hitung skor SUS dari jawaban berikut untuk butir 1 sampai 10: 4, 2, 5, 1, 4, 2, 5, 2, 4, 1. Tunjukkan langkahnya.',
    'Jelaskan kenapa butir ganjil dan genap SUS dihitung terbalik, dan tunjukkan berapa skor yang didapat responden yang mencentang angka 4 untuk semua butir.',
    'Jelaskan kenapa skor SUS bukan persentase, dan sebutkan empat rentang penafsirannya.',
    'Hitung rasio kontras antara teks #767676 dan latar #FFFFFF, lalu tentukan apakah ia lulus WCAG AA untuk teks biasa.',
    'Jelaskan kenapa hijau ditimbang jauh lebih berat daripada biru dalam perhitungan luminansi, dan apa akibatnya bagi pemilihan warna teks.',
    'Jelaskan kenapa purwarupa lo-fi sengaja dibuat polos, dan apa yang hilang kalau langsung menunjukkan hi-fi.'
  ],
  kunci: [
    {
      petunjuk: 'Pengguna dilibatkan sejak kapan, dan berapa kali?',
      jawab: `**Alurnya:** pahami pengguna dan konteksnya → tentukan kebutuhannya → rancang → uji ke pengguna → **ulangi**.

**Bedanya dengan merancang lalu bertanya:**

| | UCD | Merancang lalu meminta pendapat |
|---|---|---|
| Pengguna dilibatkan | sejak awal | di akhir |
| Yang dilakukan | **mengamati** orang mengerjakan tugas | bertanya "bagaimana menurutmu?" |
| Kalau ada masalah | rancangannya diubah | sering sudah terlambat |

Pertanyaan "bagus tidak?" hampir selalu dijawab "bagus". Orang sopan, dan tidak tahu apa yang bisa berbeda.

Minta mereka **melakukan sesuatu**, lalu diam dan lihat di mana mereka berhenti.`
    },
    {
      petunjuk: 'Yang satu menjawab "sistemnya bisa apa?", yang lain "seberapa baik ia melakukannya?"',
      jawab: `**Fungsional**, apa yang dilakukan sistem:

1. Anggota bisa mencari buku menurut judul, pengarang, dan subjek
2. Anggota bisa memesan buku yang sedang dipinjam orang lain

**Non-fungsional**, seberapa baik:

1. Hasil pencarian tampil dalam 2 detik untuk koleksi 50.000 judul
2. Semua halaman bisa dipakai dengan keyboard saja, dan kontras teksnya minimal 4,5 : 1

Keduanya harus **bisa diuji**. "Situsnya harus mudah dipakai" belum bisa. Ubah menjadi: "8 dari 10 mahasiswa baru berhasil memesan buku tanpa bantuan dalam 3 menit."`
    },
    {
      petunjuk: 'Ganjil dikurangi 1, genap 5 dikurangi nilainya, jumlahkan, lalu kalikan 2,5.',
      jawab: `| Butir | Jawaban | Perhitungan | Nilai |
|---|---|---|---|
| 1 | 4 | 4 − 1 | 3 |
| 2 | 2 | 5 − 2 | 3 |
| 3 | 5 | 5 − 1 | 4 |
| 4 | 1 | 5 − 1 | 4 |
| 5 | 4 | 4 − 1 | 3 |
| 6 | 2 | 5 − 2 | 3 |
| 7 | 5 | 5 − 1 | 4 |
| 8 | 2 | 5 − 2 | 3 |
| 9 | 4 | 4 − 1 | 3 |
| 10 | 1 | 5 − 1 | 4 |

Jumlahnya 34, dikali 2,5 menjadi **85**. Itu masuk rentang **Excellent** (80,3 ke atas).

Ini baru satu orang. Skor SUS sebuah produk adalah rata-rata dari semua responden.`
    },
    {
      petunjuk: 'Butir ganjil berisi pujian, butir genap berisi keluhan. Apa arti "setuju" pada masing-masing?',
      jawab: `Setuju dengan "Saya ingin sering memakai sistem ini" itu **baik**. Setuju dengan "Sistem ini terlalu rumit" itu **buruk**. Supaya bisa dijumlahkan, arahnya harus disamakan dulu.

**Yang mencentang 4 untuk semua:**

- lima butir ganjil: 4 − 1 = 3, menjadi 15
- lima butir genap: 5 − 4 = 1, menjadi 5
- total 20 × 2,5 = **50**

Skornya jatuh di tengah, bukan tinggi. Itulah gunanya butir yang berselang-seling: jawaban yang asal **tidak** menghasilkan skor yang bagus.

Kalau semua butir bernada positif, orang yang sama akan mendapat 75, dan kamu akan mengira produkmu disukai.

Responden yang menjawab sama untuk kesepuluh butir patut diperiksa, karena jawabannya saling bertentangan.`
    },
    {
      petunjuk: 'Seratus persen dari apa?',
      jawab: `Skor 68 tidak menghitung bagian dari apa pun. Bukan 68 persen pengguna, dan bukan 68 persen fitur. Ia adalah nilai pada sebuah **skala**, seperti suhu.

Angka 68 adalah **rata-rata** dari banyak sistem yang pernah diukur. Jadi 68 berarti "biasa saja", walaupun terdengar seperti dua pertiga lulus.

| Skor | Penafsiran |
|---|---|
| 80,3 ke atas | Excellent |
| 68 sampai 80,3 | Good |
| 51 sampai 68 | OK |
| di bawah 51 | Poor |

Di laporan, tulis "skor SUS 72, di atas rata-rata 68". Jangan tulis "72%".`
    },
    {
      petunjuk: 'Ubah ke 0 sampai 1, luruskan gamanya, hitung luminansi, lalu bandingkan.',
      bahasa: 'python',
      kode: `def luminansi(hexa):
    kanal = [int(hexa[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    r, g, b = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in kanal]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def rasio(a, b):
    terang, gelap = sorted((luminansi(a), luminansi(b)), reverse=True)
    return (terang + 0.05) / (gelap + 0.05)

print("luminansi #767676:", round(luminansi("#767676"), 4))
for warna in ("#767676", "#777777"):
    r = rasio(warna, "#FFFFFF")
    print(warna, f"{r:.3f}", "lulus AA" if r >= 4.5 else "TIDAK lulus AA")`,
      keluaran: `luminansi #767676: 0.1812
#767676 4.542 lulus AA
#777777 4.478 TIDAK lulus AA`,
      catatan: `**#767676 lulus tipis.** Itu abu-abu paling terang yang masih lulus di atas putih. Satu tingkat lebih terang saja sudah gagal.

Untuk AAA (7 : 1) ia tidak lulus.

Jangan membulatkan 4,48 menjadi 4,5. Syaratnya "minimal 4,5", bukan "kira-kira 4,5".`
    },
    {
      petunjuk: 'Seberapa peka mata terhadap setiap warna? Lalu bandingkan teks kuning dan biru di atas putih.',
      jawab: `Mata manusia paling peka terhadap cahaya di sekitar hijau. Karena luminansi mengukur **terang yang dirasakan**, hijau diberi bobot 0,7152 dan biru hanya 0,0722, hampir sepuluh kali lipat.

**Akibatnya:**

| Warna murni | Luminansi | Terbaca di atas |
|---|---|---|
| Biru | 0,07 | putih |
| Merah | 0,21 | hitam, sedikit lebih baik daripada putih |
| Hijau | 0,72 | hitam |
| Kuning (merah + hijau) | 0,93 | hitam |

Hijau terang di atas putih sulit dibaca, walaupun di layar terlihat "berwarna kuat". Biru di atas hitam juga sulit dibaca.

Jadi kekuatan warna tidak sama dengan kontrasnya. Untuk teks hijau di latar putih, pakai hijau **tua**.`
    },
    {
      petunjuk: 'Apa yang dikomentari orang kalau rancanganmu terlihat sudah jadi?',
      jawab: `Purwarupa polos membuat orang membicarakan **alurnya**: "setelah ini aku ke mana?" Purwarupa yang rapi membuat orang membicarakan **tampilannya**: "birunya kurang tua."

Alasan lain: orang segan mengkritik sesuatu yang terlihat sudah dikerjakan lama. Dan kamu sendiri akan lebih berat membuangnya.

**Yang hilang kalau langsung hi-fi:**

- kritik terhadap struktur, padahal itu yang paling mahal diubah nanti
- kesempatan mencoba tiga gagasan berbeda dalam waktu yang sama
- keberanian untuk mulai lagi dari awal

Hi-fi tetap dibutuhkan, tetapi **setelah** alurnya disepakati.`
    }
  ]
});


/* ------------------------------------------------------------
   TAMBAHAN dari referensi luar (tiga topik di bawah).

   Tiga topik di atas disusun dari worksheet dan projek kuliah
   sendiri. Tiga topik berikutnya mengisi pokok bahasan evaluasi
   yang ada di RPS IMK kampus lain tetapi tidak ada bahannya di
   drive: evaluasi analitik (hukum Fitts, hukum Hick-Hyman,
   KLM-GOMS) dan evaluasi heuristik Nielsen.

   Konstanta Fitts dan Hick di topik pertama adalah konstanta
   CONTOH, dan disebut begitu di teksnya. Nilai operator KLM
   memakai nilai dari Card, Moran & Newell. Data pengukuran
   Fitts, 40 masalah usability, dan temuan aplikasi presensi
   adalah data TIRUAN. Semua program benar-benar dijalankan.
   ------------------------------------------------------------ */
TOPICS.push({
  id: 'imk-fitts-hick',
  judul: 'Hukum Fitts & Hukum Hick',
  kategori: 'imk',
  tag: ['hukum Fitts', 'hukum Hick', 'indeks kesulitan', 'ukuran target', 'tepi layar', 'menu', 'regresi'],
  ringkas: 'Dua rumus logaritma yang meramal berapa lama orang menunjuk tombol dan memilih dari menu — dan kenapa menu di tepi layar begitu cepat dijangkau.',

  fungsi: `**Meramal waktu yang dibutuhkan untuk menunjuk sebuah target dan untuk memilih di antara beberapa pilihan, sebelum antarmukanya dibuat dan diuji.**

Terpakai di:

- **Menentukan ukuran dan letak tombol** — tombol yang sering dipakai harus besar dan dekat; tombol berbahaya boleh kecil dan jauh
- **Merancang menu** — menu datar lawan menu bertingkat, menu biasa lawan menu melingkar
- **Menjelaskan kebiasaan desain** — kenapa menu di tepi layar, kenapa menu klik-kanan muncul di dekat kursor, kenapa target sentuh minimal berukuran tertentu
- **Membandingkan perangkat masukan** — tetikus, touchpad, layar sentuh, dan stik permainan punya konstanta Fitts yang berbeda

Yang paling penting dipahami: **yang dihitung adalah logaritma.** Tombol delapan kali lebih jauh tidak butuh waktu delapan kali lebih lama. Dan dalam hukum Fitts, menggandakan ukuran tombol sama nilainya dengan memotong jaraknya separuh.

Dan satu batas yang sering dilupakan: **hukum Hick hanya berlaku untuk pilihan yang sudah dikenal.** Untuk pengguna baru yang harus membaca setiap pilihan, waktunya tumbuh lurus, bukan logaritmik.`,

  feynman: {
    inti: `**Hukum Fitts**: tombol yang **besar dan dekat** lebih cepat diklik daripada tombol kecil yang jauh. Seperti melempar bola ke ember: ember besar di depan kaki mudah, gelas kecil di ujung ruangan sulit. Tingkat kesulitannya dihitung dari jarak dibagi lebar target.

**Hukum Hick**: makin banyak pilihan, makin lama orang memutuskan, tetapi tambahannya makin kecil, karena pilihan yang tertata bisa dibelah dua-dua dalam kepala. Ini berlaku untuk pilihan yang **sudah dikenal**. Untuk daftar asing yang harus dibaca satu per satu, waktunya naik lurus sebanding jumlah barisnya.

Jadi dua cara mempercepat antarmuka: **perbesar dan dekatkan target**, dan **kurangi atau tata pilihan** sebelum pengguna harus memilih.`,
    istilah: [
      { awam: 'ember besar di depan kaki', teknis: 'target lebar (W) dengan jarak (D) pendek' },
      { awam: 'tingkat kesulitan', teknis: 'index of difficulty ID = log2(D/W + 1)' },
      { awam: 'banyak pilihan, lama memutuskan', teknis: 'hukum Hick-Hyman, T = a + b log2(n + 1)' },
      { awam: 'membaca satu per satu', teknis: 'pencarian linear' },
      { awam: 'ukuran sentuh minimal', teknis: 'target sentuh 44 x 44 px' }
    ],
    uji: [
      'Kenapa seluruh kartu yang bisa diklik lebih cepat dipakai daripada tautan teks kecil di dalam baris tabel?',
      'Kapan hukum Hick tidak berlaku untuk sebuah daftar?',
      'Bagaimana filter membantu menurut hukum Hick?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung indeks kesulitan dan waktu menunjuk sebuah target, membandingkan rancangan tombol dan menu, dan memperoleh konstanta Fitts sendiri dari pengukuran dengan regresi linear.',
    alat: ['Python 3 dengan modul math dan statistics', 'Peramban untuk percobaan menunjuk sederhana (opsional)'],
    langkah: [
      { judul: 'Ukur jarak dan lebar target',
        isi: `D adalah jarak dari posisi kursor ke tengah target. W adalah lebar target **searah gerakan** — untuk gerakan mendatar, lebar tombol; untuk gerakan tegak, tingginya.` },
      { judul: 'Hitung indeks kesulitan',
        isi: `ID = log₂(D/W + 1), dalam bit. Ini rumusan Shannon yang dipakai standar ISO 9241-9. ID 1 berarti sangat mudah; ID di atas 6 sudah sulit.` },
      { judul: 'Hitung waktu menunjuk',
        isi: `MT = a + b × ID. Konstanta a dan b bergantung pada perangkat dan orangnya. Untuk perbandingan antar-rancangan, konstanta contoh cukup; untuk ramalan angka mutlak, ukur sendiri.` },
      { judul: 'Bandingkan rancangan',
        isi: `Hitung ID untuk setiap tombol penting di rancanganmu. Tombol yang sering dipakai dengan ID tinggi adalah kandidat untuk diperbesar atau dipindah lebih dekat.` },
      { judul: 'Hitung waktu memilih dengan Hick',
        isi: `RT = a + b × log₂(n + 1) untuk n pilihan yang sudah dikenal pengguna. Pakai untuk membandingkan menu datar dan menu bertingkat.` },
      { judul: 'Ukur konstantamu sendiri',
        isi: `Buat halaman percobaan dengan target berbagai jarak dan lebar, catat waktu setiap klik, lalu regresikan waktu pada ID. Titik potong adalah a, kemiringan adalah b.

1/b adalah "laju informasi" — berapa bit per detik yang bisa dikirim tangan lewat perangkat itu.` }
    ],
    cek: [
      'Kamu bisa menghitung ID dan MT untuk sebuah tombol dari jarak dan lebarnya',
      'Kamu bisa menjelaskan kenapa menu di tepi layar cepat dijangkau',
      'Kamu bisa menjelaskan kapan hukum Hick tidak berlaku',
      'Kamu bisa memperoleh a dan b dari data pengukuran dengan regresi'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa logaritma',

  konsep: `Topik manusia sebagai pemroses informasi membahas batas-batas manusia secara kualitatif: memori kerja, persepsi, kesalahan. Topik ini membahas dua batas yang bisa dihitung dengan rumus — dan dipakai untuk meramal, bukan cuma menjelaskan.

**Hukum Fitts: menunjuk target**

Paul Fitts (1954) menemukan bahwa waktu untuk menunjuk target bergantung pada **perbandingan** jarak dan ukurannya, lewat logaritma:

MT = a + b · log₂(D/W + 1)

Bagian log₂(D/W + 1) disebut **indeks kesulitan** (ID), dalam bit. Dengan konstanta contoh untuk tetikus — a = 0,20 s dan b = 0,15 s/bit:

| Target | D (px) | W (px) | ID (bit) | MT (s) |
|---|---|---|---|---|
| tombol besar, dekat | 100 | 80 | 1,17 | 0,38 |
| tombol besar, jauh | 800 | 80 | 3,46 | 0,72 |
| tombol kecil, dekat | 100 | 16 | 2,86 | 0,63 |
| tombol kecil, jauh | 800 | 16 | 5,67 | 1,05 |
| ikon 8 px di pojok jauh | 1200 | 8 | 7,24 | 1,29 |

Jarak delapan kali lebih jauh tidak berarti delapan kali lebih lama: 0,38 s menjadi 0,72 s. Dan karena yang dihitung adalah D/W, **menggandakan lebar tombol sama nilainya dengan memotong jaraknya separuh**.

**Kenapa logaritma**

Gerakan menunjuk bukan satu gerakan mulus, melainkan satu gerakan cepat yang kasar diikuti beberapa koreksi kecil. Setiap koreksi mengurangi sisa jarak dengan **perbandingan** yang kira-kira tetap. Banyaknya koreksi yang dibutuhkan untuk mengecilkan jarak D menjadi lebar W tumbuh seperti log(D/W) — persis seperti banyaknya langkah metode bagi dua di Matematika Dasar tumbuh seperti logaritma lebar awal dibagi toleransi.

**Tepi layar: lebar yang tak hingga**

| Target | ID | MT |
|---|---|---|
| menu 20 px di dalam jendela | 4,95 bit | 0,94 s |
| menu di tepi atas layar | 0,38 bit | 0,26 s |

Kursor berhenti di tepi layar. Pengguna bisa "melempar" tetikus ke atas tanpa mengerem, dan kursor pasti berhenti di menu. Kedalaman target searah gerakan praktis tak terbatas — program memakai 2000 px sebagai wakilnya — sehingga ID-nya hampir nol.

Itu alasan menu di tepi atas layar di macOS, tombol Start di pojok kiri bawah pada Windows versi-versi lama, dan menu klik-kanan yang muncul **di bawah kursor** (D hampir nol) sama-sama cepat. Ketika Windows 11 memindahkan tombol Start ke tengah bilah tugas secara bawaan, keuntungan pojok itu ikut hilang.

**Hukum Hick-Hyman: memilih di antara pilihan**

Waktu untuk memilih satu di antara n pilihan yang **sudah dikenal**:

RT = a + b · log₂(n + 1)

| Pilihan | RT (s) |
|---|---|
| 2 | 0,44 |
| 8 | 0,68 |
| 32 | 0,96 |
| 64 | 1,10 |

Pilihan 32 kali lipat, dari 2 ke 64, cuma memperpanjang waktu 2,5 kali.

**Menu datar lawan bertingkat**

| Rancangan | Waktu memilih |
|---|---|
| 64 perintah dalam satu menu | 1,10 s |
| 8 kategori × 8 perintah | 1,35 s |

Menurut Hick, menu datar sedikit lebih cepat — setiap tingkat menambah konstanta a lagi. Tetapi syaratnya: pengguna sudah **hafal** letak perintahnya.

Pengguna yang baru pertama kali membuka menu tidak memilih; ia **mencari** — membaca satu per satu. Waktu mencari tumbuh lurus dengan n, bukan logaritmik. Untuk mereka, kategori yang bermakna jauh membantu. Itu sebabnya hukum Hick tidak bisa dipakai untuk membenarkan menu 64 perintah tanpa pengelompokan.

**Dari mana a dan b**

Konstanta di atas adalah contoh. Konstanta sebenarnya diukur: buat target dengan berbagai jarak dan lebar, catat waktu setiap percobaan, lalu regresikan waktu pada ID — regresi linear yang sama dengan topik korelasi dan regresi di Probabilitas dan Statistika.

Program membangkitkan 120 percobaan tiruan dari a = 0,25 dan b = 0,18 dengan derau, lalu mencoba menemukan kembali keduanya: regresinya memberi **a = 0,212 s, b = 0,188 s/bit**, r = 0,965. Dekat dengan nilai sebenarnya, tetapi tidak persis — derau pengukuran selalu ada, dan titik potong a biasanya lebih meleset dari kemiringan b karena ID tidak pernah benar-benar nol dalam percobaan.

1/b ≈ 5,3 bit/s disebut **throughput**: laju informasi yang bisa dikirim tangan lewat perangkat itu. Angka ini yang dipakai untuk membandingkan tetikus, touchpad, dan layar sentuh secara adil.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "import math\n\ndef ID(D, W):\n    # indeks kesulitan (bit), rumusan Shannon\n    return math.log2(D / W + 1)\n\nA, B = 0.20, 0.15          # konstanta CONTOH untuk tetikus\n\ndef waktu_fitts(D, W):\n    return A + B * ID(D, W)\n\nwaktu_fitts(100, 80)    # 0.38 s\nwaktu_fitts(800, 80)    # 0.72 s   jarak 8x, waktu < 2x\nwaktu_fitts(800, 160)   # sama dengan (400, 80): D/W yang sama",
      penjelasan: `Dua baris rumus, dan tiga keputusan di dalamnya yang membedakan rumus ini dari versi-versi yang lebih tua.

**Kenapa D/W + 1, bukan 2D/W.**

Rumusan asli Fitts memakai log₂(2D/W). Masalahnya: untuk target yang sangat besar atau sangat dekat — D lebih kecil dari W/2 — nilainya menjadi negatif, dan waktu yang diramal lebih kecil dari a. Tidak masuk akal.

Rumusan Shannon, log₂(D/W + 1), yang diusulkan MacKenzie dan kini dipakai standar ISO 9241-9, tidak pernah negatif: untuk D = 0, ID = 0, dan MT = a. Selain itu, ia sedikit lebih cocok dengan data percobaan.

**Kenapa satuannya bit.**

log₂ menghitung "berapa kali harus membelah dua". Menunjuk target berlebar W di jarak D sama dengan memilih satu dari sekitar D/W + 1 posisi yang bisa dibedakan — dan memilih satu dari N butuh log₂ N bit informasi.

Karena itu hukum Fitts dan hukum Hick berbentuk sama: keduanya mengukur informasi yang harus diproses, dan waktu tumbuh lurus dengan informasi itu.

**Kenapa hanya perbandingan D/W yang penting.**

Rumusnya tidak memuat D atau W sendiri-sendiri, hanya perbandingannya. Tombol 80 px di jarak 800 px sama sulitnya dengan tombol 160 px di jarak 1600 px — atau tombol 8 px di jarak 80 px.

Akibat praktisnya: memperbesar tombol dan mendekatkannya adalah dua cara yang setara. Kalau tata letak tidak memungkinkan tombol didekatkan, perbesar.

**Batas rumus ini.**

Hukum Fitts memodelkan menunjuk dengan satu gerakan ke target yang diam, dengan perangkat yang dikendalikan tangan. Ia tidak memodelkan:

- target yang bergerak, atau menu yang muncul dengan animasi
- waktu **menemukan** target yang belum diketahui letaknya — itu pencarian visual, bukan menunjuk
- gerakan dua dimensi di mana lebar dan tinggi target sama-sama penting; untuk itu ada perluasan yang memakai dimensi terkecil atau lebar efektif searah gerakan

Di dalam batas itu, hukum Fitts termasuk model paling kokoh di seluruh IMK: puluhan tahun percobaan dengan berbagai perangkat mengonfirmasi bentuk logaritmanya.`
    },
    {
      bahasa: 'python',
      kode: "import statistics as st\n\nukur = []\nfor D in [128, 256, 512, 1024]:\n    for W in [16, 32, 64]:\n        for _ in range(10):\n            t = 0.25 + 0.18 * ID(D, W) + random.gauss(0, 0.06)\n            ukur.append((ID(D, W), t))\n\nfit = st.linear_regression([u[0] for u in ukur], [u[1] for u in ukur])\n# a = 0.212 s, b = 0.188 s/bit   (asli: 0.25 dan 0.18)\n# 1/b = 5.3 bit/s",
      penjelasan: `Cara konstanta Fitts diperoleh di penelitian sungguhan — diperagakan dengan data tiruan supaya jawabannya bisa diperiksa.

**Rancangan percobaannya.**

Empat jarak dikali tiga lebar memberi 12 kombinasi, dengan ID dari sekitar 1,6 sampai 6 bit. Setiap kombinasi diulang 10 kali. Rentang ID yang lebar itu penting: regresi dengan ID yang hampir sama semua tidak bisa memisahkan a dari b.

Di percobaan sungguhan, halaman web menampilkan satu target pada satu waktu dan mencatat waktu dari klik sebelumnya sampai klik di target. Urutan kombinasinya diacak, supaya kelelahan atau latihan tidak menumpuk di kombinasi tertentu.

**Kenapa regresi linear.**

MT = a + b · ID adalah persamaan garis lurus dengan ID sebagai x. Mencari a dan b dari titik-titik pengukuran adalah persis masalah kuadrat terkecil yang dibahas di Probabilitas dan Statistika dan di Aljabar Linear.

**Kenapa hasilnya tidak persis 0,25 dan 0,18.**

Setiap pengukuran diberi derau acak dengan simpangan baku 0,06 s — kira-kira seberapa bervariasi waktu klik manusia sungguhan. Dengan 120 titik, perkiraannya dekat tetapi tidak tepat: b meleset 0,008, a meleset 0,038.

a meleset lebih jauh, dan itu wajar: a adalah titik potong di ID = 0, sedangkan data terdekat ada di ID sekitar 1,6. Titik potong adalah **ekstrapolasi** ke luar rentang data — masalah yang dibahas di topik regresi. Karena itu peneliti Fitts lebih memercayai b daripada a.

**Throughput: angka pembanding.**

1/b ≈ 5,3 bit/s adalah berapa banyak informasi yang bisa "dikirim" lewat perangkat ini per detik. Membandingkan b antar-perangkat — tetikus lawan touchpad lawan layar sentuh — adalah cara yang adil untuk menyatakan perangkat mana yang lebih cepat untuk menunjuk, terlepas dari ukuran tombol di aplikasinya.

Standar ISO 9241-9 menetapkan cara menghitung throughput yang sedikit lebih canggih — memakai lebar efektif dari sebaran titik klik yang sebenarnya — tetapi gagasannya sama.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Hukum Fitts dan Hukum Hick-Hyman
# ============================================
import math
import random
import statistics as st

def ID(D, W):
    """Indeks kesulitan (bit), rumusan Shannon: log2(D/W + 1)."""
    return math.log2(D / W + 1)

# Konstanta CONTOH untuk tetikus. Nilai sebenarnya harus diukur
# per perangkat dan per orang -- lihat bagian 3.
A, B = 0.20, 0.15          # detik, detik per bit

def waktu_fitts(D, W):
    return A + B * ID(D, W)

# --------------------------------------------
# 1. Ukuran dan jarak target
# --------------------------------------------
print("--- waktu menunjuk: MT = a + b log2(D/W + 1) ---")
print("  (a = 0.20 s, b = 0.15 s/bit -- konstanta contoh)")
print()
print("  target                      D (px)  W (px)   ID (bit)   MT (s)")
TARGET = [
    ("tombol besar, dekat", 100, 80),
    ("tombol besar, jauh", 800, 80),
    ("tombol kecil, dekat", 100, 16),
    ("tombol kecil, jauh", 800, 16),
    ("ikon 8 px di pojok jauh", 1200, 8),
]
for nama, D, W in TARGET:
    print("  " + format(nama, "<26") + format(D, ">8") + format(W, ">8")
          + format(ID(D, W), ">11.2f") + format(waktu_fitts(D, W), ">9.2f"))
print()
print("  Jarak 8 kali lebih jauh tidak berarti 8 kali lebih lama:")
print("  " + format(waktu_fitts(100, 80), ".2f") + " s menjadi " + format(waktu_fitts(800, 80), ".2f")
      + " s. Yang dihitung adalah LOGARITMA D/W.")
print("  Menggandakan W sama nilainya dengan memotong D separuh.")

print("\n--- tepi layar: target yang lebarnya 'tak hingga' ---")
# di tepi layar, kedalaman target searah gerakan praktis tak
# terbatas; 2000 px dipakai sebagai wakilnya
for nama, W in [("menu 20 px di dalam jendela", 20), ("menu di tepi atas layar", 2000)]:
    print("  " + format(nama, "<30") + "ID " + format(ID(600, W), ".2f")
          + " bit, MT " + format(waktu_fitts(600, W), ".2f") + " s")
print("  Kursor berhenti di tepi layar, jadi pengguna bisa 'melempar'")
print("  tetikus ke atas tanpa mengerem. Lebar efektifnya sangat")
print("  besar -- itu sebabnya menu di tepi layar cepat dijangkau.")

# --------------------------------------------
# 2. Hick-Hyman: banyaknya pilihan
# --------------------------------------------
print("\n--- waktu memilih: RT = a + b log2(n + 1) ---")
ah, bh = 0.20, 0.15
def waktu_hick(n):
    return ah + bh * math.log2(n + 1)
print("  pilihan   RT (s)")
for n in [2, 4, 8, 16, 32, 64]:
    print("  " + format(n, "<9") + format(waktu_hick(n), ".2f"))
print("  Pilihan 32 kali lipat (2 -> 64) cuma memperpanjang waktu")
print("  " + format(waktu_hick(64) / waktu_hick(2), ".1f") + " kali.")
satu = waktu_hick(64)
dua = 2 * waktu_hick(8)
print("\n  64 perintah dalam satu menu datar : " + format(satu, ".2f") + " s")
print("  8 kategori x 8 perintah (2 menu)  : " + format(dua, ".2f") + " s")
print("  Menurut Hick, menu datar sedikit LEBIH CEPAT -- asalkan")
print("  pengguna sudah hafal letaknya. Hick hanya berlaku untuk")
print("  pilihan yang sudah dikenal; untuk yang baru, pengguna membaca")
print("  satu per satu, dan waktunya tumbuh lurus dengan n.")

# --------------------------------------------
# 3. Dari mana a dan b: mengukur, lalu regresi
# --------------------------------------------
print("\n--- menemukan a dan b dari pengukuran (data TIRUAN) ---")
random.seed(3)
a_asli, b_asli = 0.25, 0.18         # 'perangkat' yang ingin diukur
ukur = []
for D in [128, 256, 512, 1024]:
    for W in [16, 32, 64]:
        for _ in range(10):          # 10 percobaan per kondisi
            t = a_asli + b_asli * ID(D, W) + random.gauss(0, 0.06)
            ukur.append((ID(D, W), t))
xs, ys = [u[0] for u in ukur], [u[1] for u in ukur]
fit = st.linear_regression(xs, ys)
r = st.correlation(xs, ys)
print("  " + str(len(ukur)) + " percobaan, 12 kombinasi jarak-lebar")
print("  regresi MT pada ID: a = " + format(fit.intercept, ".3f") + " s, b = "
      + format(fit.slope, ".3f") + " s/bit, r = " + format(r, ".3f"))
print("  (nilai yang dipakai membangkitkan data: a = 0.25, b = 0.18)")
print("  1/b = " + format(1 / fit.slope, ".1f") + " bit/s -- 'laju informasi' tangan+tetikus")` },
  output: `--- waktu menunjuk: MT = a + b log2(D/W + 1) ---
  (a = 0.20 s, b = 0.15 s/bit -- konstanta contoh)

  target                      D (px)  W (px)   ID (bit)   MT (s)
  tombol besar, dekat            100      80       1.17     0.38
  tombol besar, jauh             800      80       3.46     0.72
  tombol kecil, dekat            100      16       2.86     0.63
  tombol kecil, jauh             800      16       5.67     1.05
  ikon 8 px di pojok jauh       1200       8       7.24     1.29

  Jarak 8 kali lebih jauh tidak berarti 8 kali lebih lama:
  0.38 s menjadi 0.72 s. Yang dihitung adalah LOGARITMA D/W.
  Menggandakan W sama nilainya dengan memotong D separuh.

--- tepi layar: target yang lebarnya 'tak hingga' ---
  menu 20 px di dalam jendela   ID 4.95 bit, MT 0.94 s
  menu di tepi atas layar       ID 0.38 bit, MT 0.26 s
  Kursor berhenti di tepi layar, jadi pengguna bisa 'melempar'
  tetikus ke atas tanpa mengerem. Lebar efektifnya sangat
  besar -- itu sebabnya menu di tepi layar cepat dijangkau.

--- waktu memilih: RT = a + b log2(n + 1) ---
  pilihan   RT (s)
  2        0.44
  4        0.55
  8        0.68
  16       0.81
  32       0.96
  64       1.10
  Pilihan 32 kali lipat (2 -> 64) cuma memperpanjang waktu
  2.5 kali.

  64 perintah dalam satu menu datar : 1.10 s
  8 kategori x 8 perintah (2 menu)  : 1.35 s
  Menurut Hick, menu datar sedikit LEBIH CEPAT -- asalkan
  pengguna sudah hafal letaknya. Hick hanya berlaku untuk
  pilihan yang sudah dikenal; untuk yang baru, pengguna membaca
  satu per satu, dan waktunya tumbuh lurus dengan n.

--- menemukan a dan b dari pengukuran (data TIRUAN) ---
  120 percobaan, 12 kombinasi jarak-lebar
  regresi MT pada ID: a = 0.212 s, b = 0.188 s/bit, r = 0.965
  (nilai yang dipakai membangkitkan data: a = 0.25, b = 0.18)
  1/b = 5.3 bit/s -- 'laju informasi' tangan+tetikus`,

  kompleksitas: {
    tabel: [
      { operasi: 'Waktu menunjuk satu target', waktu: 'O(1)', memori: 'O(1)' },
      { operasi: 'Waktu memilih dari n pilihan dikenal', waktu: 'tumbuh log₂(n + 1)', memori: '—' },
      { operasi: 'Waktu mencari di n pilihan baru', waktu: 'tumbuh lurus dengan n', memori: '—' },
      { operasi: 'Regresi konstanta dari k pengukuran', waktu: 'O(k)', memori: 'O(k)' }
    ],
    intuisi: `Tabel ini bukan tentang biaya komputasi, melainkan tentang biaya **manusia** — dan di situ perbedaan antara logaritma dan lurus sangat terasa.

Menggandakan banyaknya pilihan dalam menu yang sudah dihafal menambah waktu memilih kurang dari 0,15 detik. Menggandakan banyaknya pilihan untuk pengguna baru bisa menggandakan waktu mencarinya. Keduanya menu yang sama; yang berbeda cuma apakah penggunanya sudah hafal.

Karena itu desain yang baik melayani keduanya: letak yang tetap supaya pengguna lama bisa memilih tanpa mencari, dan pengelompokan yang bermakna supaya pengguna baru bisa mencari dengan cepat.`
  },

  proyek: [
    {
      nama: 'Redesign dashboard LPSE sebuah kabupaten (proyek IMK kelompok)',
      isi: `Rancangan ini menerapkan Fitts lewat dua keputusan. Pertama, semua elemen interaktif minimal **44 x 44 px**. Kedua, **seluruh kartu bisa diklik**, bukan hanya tautan teks di satu sel tabel. Sebagai ilustrasi, untuk jarak 400 px, tautan setinggi 16 px punya ID = log2(400/16 + 1) ≈ 4,7 bit, sedangkan kartu setinggi 120 px hanya log2(400/120 + 1) ≈ 2,1 bit, kurang dari separuhnya.

Sisi Hick lebih halus. Tabel panjang di situs lama memaksa **pencarian linear**: warga yang tidak hafal nama paket harus membaca baris demi baris. Filter nama, kategori, dan status di rancangan baru memotong daftar itu sebelum dibaca. Masukan dua responden tentang **filter rentang anggaran** adalah usulan memotong daftar sekali lagi, dengan dimensi yang memang dipikirkan warga.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira waktu menunjuk sebanding dengan jarak.',
      kenapa: 'Yang dihitung adalah logaritma perbandingan jarak dan lebar. Target delapan kali lebih jauh dengan lebar sama cuma butuh kurang dari dua kali lebih lama.',
      benar: 'Hitung ID = log₂(D/W + 1) dan bandingkan rancangan dengan ID, bukan dengan jarak saja.'
    },
    {
      salah: 'Membuat tombol yang sering dipakai kecil karena "masih bisa diklik".',
      kenapa: 'Tombol kecil menaikkan ID dan waktu setiap klik, dan kerugian kecil itu dikalikan ribuan kali pemakaian. Di layar sentuh, tombol kecil juga menaikkan salah sentuh.',
      benar: 'Perbesar tombol yang sering dipakai, dan pakai ukuran target sentuh minimal yang disarankan panduan platform.'
    },
    {
      salah: 'Menaruh menu penting sedikit di dalam dari tepi layar.',
      kenapa: 'Beberapa piksel dari tepi menghilangkan keuntungan tepi: kursor tidak lagi berhenti di target, sehingga pengguna harus mengerem dan mengoreksi.',
      benar: 'Tempelkan target yang ingin cepat dijangkau langsung ke tepi atau pojok layar.'
    },
    {
      salah: 'Memakai hukum Hick untuk membenarkan menu panjang tanpa pengelompokan.',
      kenapa: 'Hukum Hick hanya berlaku untuk pilihan yang sudah dihafal. Pengguna baru membaca satu per satu, dan waktunya tumbuh lurus dengan banyaknya pilihan.',
      benar: 'Kelompokkan pilihan secara bermakna dan pertahankan letaknya tetap, supaya pengguna baru bisa mencari dan pengguna lama bisa langsung memilih.'
    },
    {
      salah: 'Memakai konstanta a dan b dari buku untuk meramal waktu mutlak di perangkatmu.',
      kenapa: 'Konstanta bergantung pada perangkat, pengguna, dan cara pengukuran. Angka buku berguna untuk membandingkan rancangan, bukan untuk meramal detik yang tepat.',
      benar: 'Ukur sendiri dengan percobaan menunjuk dan regresi, atau pakai konstanta contoh hanya untuk perbandingan relatif.'
    },
    {
      salah: 'Memercayai titik potong a hasil regresi sama seperti kemiringan b.',
      kenapa: 'a adalah ekstrapolasi ke ID = 0, di luar rentang data percobaan, sehingga lebih peka terhadap derau. Pada data tiruan di topik ini, a meleset hampir lima kali lebih jauh dari b.',
      benar: 'Pakai b atau throughput 1/b untuk membandingkan perangkat, dan laporkan a dengan hati-hati.'
    }
  ],

  analogi: `Bayangkan kamu melempar **anak panah** ke papan target.

**Hukum Fitts.** Papan yang besar dan dekat: kamu tinggal melempar, hampir tanpa membidik. Papan yang kecil dan jauh: kamu membidik lama, menyesuaikan sedikit, menyesuaikan lagi.

Tetapi perhatikan: papan kecil di jarak dekat terasa sama sulitnya dengan papan besar di jarak jauh — yang menentukan adalah seberapa kecil papannya **dibanding** jaraknya. Dan papan delapan kali lebih jauh tidak butuh waktu membidik delapan kali lebih lama; setiap penyesuaian memperbaiki bidikan dengan perbandingan yang kira-kira tetap, jadi banyaknya penyesuaian tumbuh pelan.

**Tepi layar.** Sekarang bayangkan papan target itu dipasang di dinding, dan kamu tidak melempar, melainkan **mendorong** anak panah sepanjang meja yang ujungnya menempel ke dinding. Kamu tidak perlu membidik jarak sama sekali — dorong sekuat tenaga, dan dinding yang menghentikannya. Itulah menu di tepi layar.

**Hukum Hick.** Di warung langgananmu, menunya dua puluh pilihan, dan kamu langsung bilang "nasi goreng" — karena kamu hafal. Menu dua puluh atau empat puluh hampir tidak mengubah kecepatanmu memesan.

Di warung baru, dengan menu yang sama panjangnya, kamu membaca satu per satu dari atas. Empat puluh pilihan butuh kira-kira dua kali lebih lama dari dua puluh. Menunya sama; yang berbeda cuma apakah kamu sudah hafal.

Warung yang cerdas melayani keduanya: menu dikelompokkan — nasi, mi, minuman — supaya pelanggan baru bisa cepat mencari, dan urutannya tidak pernah diubah supaya pelanggan lama tidak perlu mencari lagi.`,

  latihan: [
    'Hitung ID dan MT untuk tombol "Kirim" berlebar 120 px di jarak 600 px, lalu untuk lebar 60 px di jarak 300 px, dan jelaskan hasilnya.',
    'Ukur jarak dan lebar tiga tombol yang paling sering kamu pakai di satu aplikasi, lalu hitung ID-nya.',
    'Hitung berapa lebar tombol di jarak 1000 px yang memberi ID sama dengan tombol 40 px di jarak 200 px.',
    'Jelaskan dengan hukum Fitts kenapa menu klik-kanan yang muncul di posisi kursor cepat dipakai.',
    'Hitung waktu memilih menurut Hick untuk menu 12 pilihan lawan menu bertingkat 3 × 4.',
    'Beri contoh situasi di mana hukum Hick tidak berlaku, dan jelaskan model waktu yang lebih cocok.',
    'Buat halaman HTML sederhana yang menampilkan target acak dan mencatat waktu klik, lalu kumpulkan setidaknya 60 percobaan dari dirimu sendiri.',
    'Regresikan data percobaanmu pada ID untuk mendapat a, b, dan throughput 1/b tanganmu dengan tetikus.',
    'Ulangi percobaan dengan touchpad, lalu bandingkan throughput kedua perangkat.',
    'Jelaskan kenapa rumusan log₂(D/W + 1) lebih baik daripada log₂(2D/W) untuk target yang sangat dekat.'
  ],
  kunci: [
    {
      petunjuk: 'ID = log₂(D/W + 1). Hitung D/W untuk keduanya dulu.',
      jawab: `- 600 / 120 = 5, jadi ID = log₂ 6 = **2,58 bit**, MT = 0,20 + 0,15 × 2,58 = **0,59 detik**
- 300 / 60 = 5, jadi ID = log₂ 6 = **2,58 bit**, MT = **0,59 detik**

**Sama persis.** Hukum Fitts hanya melihat **perbandingan** jarak dan lebar. Tombol setengah besar di jarak setengahnya sama mudahnya.

Akibatnya, memperbesar jendela tidak membuat tombol lebih mudah ditekan kalau jaraknya ikut membesar.`
    },
    {
      petunjuk: 'Tangkap layarnya, buka di penyunting gambar, lalu ukur dalam piksel.',
      jawab: `Contoh pengukuran di sebuah aplikasi pesan pada layar 1366 × 768. Angkamu akan berbeda.

| Tombol | D (px) | W (px) | ID |
|---|---|---|---|
| Kirim, dari kotak ketik | 180 | 40 | 2,46 |
| Lampiran, dari kotak ketik | 620 | 32 | 4,35 |
| Cari, dari tengah layar | 700 | 28 | 4,70 |

Untuk target yang tidak persegi, pakai ukuran **searah gerakannya**. Kalau bergerak mendatar ke tombol yang lebar tetapi pendek, W adalah lebarnya. Kalau bergerak dari atas ke bawah, W adalah tingginya.

Yang ID-nya tinggi **dan** sering dipakai adalah yang paling layak diperbaiki.`
    },
    {
      petunjuk: 'ID yang sama berarti D/W yang sama.',
      jawab: `Tombol pertama: 200 / 40 = 5. Jadi yang kedua harus memenuhi 1000 / W = 5, dan W = **200 px**.

Jaraknya lima kali lipat, jadi lebarnya juga harus lima kali lipat.

Tombol 200 px itu besar sekali. Biasanya lebih masuk akal **memindahkannya lebih dekat** daripada membesarkannya.`
    },
    {
      petunjuk: 'Berapa D-nya?',
      jawab: `Menu itu muncul tepat di posisi kursor, sehingga **D hampir nol**. Dari rumusnya, log₂(0/W + 1) = log₂ 1 = 0, dan MT tinggal konstanta a.

Pilihan pertama di menunya hanya berjarak beberapa piksel. Pilihan yang lebih bawah lebih jauh, jadi letakkan yang paling sering dipakai **di dekat kursor**.

Kelemahannya: menunya tersembunyi. Orang yang tidak tahu bahwa klik kanan bisa dipakai tidak akan pernah menemukannya. Jadi ia cepat untuk yang mahir, dan tidak terlihat untuk yang baru.`
    },
    {
      petunjuk: 'Hitung satu kali memilih dari 12, lalu dua kali memilih: dari 3 dan dari 4.',
      bahasa: 'python',
      kode: `from math import log2

hick = lambda n: 0.20 + 0.15 * log2(n + 1)
datar, tingkat = hick(12), hick(3) + hick(4)
print(f"12 pilihan sekaligus : {datar:.2f} detik")
print(f"3 lalu 4             : {hick(3):.2f} + {hick(4):.2f} = {tingkat:.2f} detik")`,
      keluaran: `12 pilihan sekaligus : 0.76 detik
3 lalu 4             : 0.50 + 0.55 = 1.05 detik`,
      catatan: `**Menu datar menang.** Setiap tingkat membayar konstanta 0,20 sekali lagi, dan di atasnya masih ada waktu menggerakkan kursor dua kali.

Ini berlaku untuk orang yang **hafal** letaknya. Orang baru harus membaca 12 nama satu per satu, dan di situ pengelompokan menolong.`
    },
    {
      petunjuk: 'Kapan orang tidak memilih, tetapi mencari?',
      jawab: `Hukum Hick berlaku kalau pilihannya sudah **dikenal** dan tinggal ditentukan.

**Tidak berlaku** saat orang harus membaca satu per satu, misalnya mencari kotamu di daftar 500 kota yang tidak urut. Rata-rata harus membaca setengahnya, jadi waktunya **lurus** dengan banyaknya pilihan:

\`waktu ≈ a + b × n / 2\`

Kalau daftarnya **urut abjad**, orang melompat ke sekitar hurufnya, dan waktunya kembali mirip logaritma.

Kasus lain: kamu sudah tahu persis yang dicari dan bisa mengetik namanya. Waktunya hanya bergantung pada banyaknya huruf, bukan pada panjang daftarnya. Itulah gunanya kotak pencarian.`
    },
    {
      petunjuk: 'Simpan jarak, lebar, dan waktu di setiap klik. Jarak diukur dari klik sebelumnya.',
      bahasa: 'html',
      kode: `<!doctype html>
<meta charset="utf-8">
<title>Uji Fitts</title>
<style>
  body { margin: 0; height: 100vh; overflow: hidden; font-family: sans-serif }
  #t { position: absolute; border: 0; border-radius: 50%; background: #0b7558 }
  textarea { position: fixed; bottom: 0; left: 0; width: 100%; height: 6em }
</style>
<p id="s">Klik lingkarannya. Percobaan 0 dari 60</p>
<button id="t" aria-label="target"></button>
<textarea id="h" readonly>D,W,ms
</textarea>
<script>
  const t = document.getElementById('t'), h = document.getElementById('h'), s = document.getElementById('s');
  let n = -1, mulai, lama = { x: innerWidth / 2, y: innerHeight / 2 }, kini;
  function pindah() {
    const w = [16, 32, 64, 96][Math.floor(Math.random() * 4)];
    const x = w + Math.random() * (innerWidth - 2 * w), y = w + 40 + Math.random() * (innerHeight - 2 * w - 160);
    Object.assign(t.style, { width: w + 'px', height: w + 'px', left: x - w / 2 + 'px', top: y - w / 2 + 'px' });
    kini = { x, y, w, d: Math.hypot(x - lama.x, y - lama.y) };
    mulai = performance.now();
  }
  t.onclick = e => {
    if (n >= 0) h.value += \`\${kini.d.toFixed(0)},\${kini.w},\${(performance.now() - mulai).toFixed(0)}\\n\`;
    lama = { x: e.clientX, y: e.clientY };
    s.textContent = \`Percobaan \${++n} dari 60\`;
    if (n < 60) pindah(); else t.remove();
  };
  pindah();
</script>`,
      catatan: `Klik pertama tidak dicatat, karena tanganmu belum siap.

Salin isi kotaknya setelah selesai. Kerjakan tiga putaran, lalu buang putaran pertama sebagai pemanasan.

Klik yang meleset tidak tercatat di sini. Kalau kamu ingin teliti, hitung juga kesalahannya, karena orang yang terburu-buru terlihat lebih cepat dari sebenarnya.`
    },
    {
      petunjuk: 'Hitung ID setiap baris, lalu cari garis lurus terbaik antara ID dan waktunya.',
      bahasa: 'python',
      kode: `import random
from math import log2
from statistics import correlation, linear_regression

random.seed(5)
# ganti dengan datamu sendiri: [(D, W, ms), ...]
data = [(d, w, 230 + 140 * log2(d / w + 1) + random.gauss(0, 70))
        for d, w in ((random.randint(60, 1100), random.choice((16, 32, 64, 96))) for _ in range(60))]

ID = [log2(d / w + 1) for d, w, _ in data]
MT = [ms / 1000 for *_, ms in data]
b, a = linear_regression(ID, MT)
print(f"a = {a:.3f} detik, b = {b:.3f} detik/bit")
print(f"throughput 1/b = {1 / b:.1f} bit/detik, r = {correlation(ID, MT):.2f}")`,
      keluaran: `a = 0.236 detik, b = 0.137 detik/bit
throughput 1/b = 7.3 bit/detik, r = 0.91`,
      catatan: `Data di sini **tiruan**, dibuat dengan a = 0,23 dan b = 0,14, untuk memeriksa bahwa hitungannya menemukan kembali angka itu.

Penelitian yang mengikuti cara baku ISO sering melaporkan sekitar 4 sampai 5 bit per detik untuk tetikus. Cara itu membagi ID dengan seluruh waktunya, termasuk konstanta a, sehingga angkanya lebih kecil daripada 1/b. Jangan membandingkan keduanya langsung.

Kalau r-mu di bawah 0,7, biasanya karena ada beberapa percobaan yang terganggu. Gambar titik-titiknya dan lihat mana yang jauh dari garisnya.`
    },
    {
      petunjuk: 'Halaman dan orangnya harus sama. Yang diganti hanya alatnya, dan urutannya dibuat adil.',
      jawab: `Contoh hasil (angkamu akan berbeda):

| | a | b | Throughput |
|---|---|---|---|
| Tetikus | 0,23 | 0,14 | 7,1 bit/detik |
| Touchpad | 0,31 | 0,25 | 4,0 bit/detik |

Touchpad hampir selalu lebih rendah, karena jari harus diangkat dan digeser ulang untuk jarak yang jauh, dan gerakan jarinya lebih kecil.

**Supaya adil:**

- selang-seling: tetikus, touchpad, touchpad, tetikus. Kalau tidak, yang terakhir diuntungkan karena sudah terlatih
- jendelanya berukuran sama
- catat juga berapa kali meleset

Kesimpulan untuk rancanganmu: pengguna laptop tanpa tetikus butuh tombol yang lebih besar.`
    },
    {
      petunjuk: 'Masukkan D yang sangat kecil ke kedua rumus.',
      bahasa: 'python',
      kode: `from math import log2

W = 40
print("   D   log2(2D/W)   log2(D/W + 1)")
for D in (400, 80, 40, 20, 10, 2):
    print(f"{D:>4} {log2(2 * D / W):>11.2f} {log2(D / W + 1):>14.2f}")`,
      keluaran: `   D   log2(2D/W)   log2(D/W + 1)
 400        4.32           3.46
  80        2.00           1.58
  40        1.00           1.00
  20        0.00           0.58
  10       -1.00           0.32
   2       -3.32           0.07`,
      catatan: `Kalau D lebih kecil dari setengah W, rumus lama memberi ID **negatif**. Kesulitan negatif tidak ada artinya, dan waktu ramalannya bisa menjadi lebih kecil dari konstanta a.

Rumus Shannon selalu nol atau lebih. Saat D = 0, hasilnya tepat 0: kursor sudah berada di sasarannya.

Untuk target yang jauh, selisih keduanya mendekati 1 bit yang tetap, sehingga keduanya sama bagusnya.`
    }
  ]
});


TOPICS.push({
  id: 'imk-klm-goms',
  judul: 'KLM-GOMS — Meramal Waktu Tugas',
  kategori: 'imk',
  tag: ['GOMS', 'KLM', 'keystroke-level model', 'operator', 'evaluasi analitik', 'waktu tugas', 'formulir'],
  ringkas: 'Menjumlahkan waktu setiap tekan tombol, gerakan tetikus, dan jeda berpikir untuk membandingkan rancangan — sebelum satu baris kode pun ditulis.',

  fungsi: `**Meramal berapa lama pengguna mahir menyelesaikan sebuah tugas dengan sebuah rancangan antarmuka, cukup dengan menguraikan tugas itu menjadi operator-operator kecil.**

Terpakai di:

- **Membandingkan rancangan sejak sketsa** — dropdown atau kotak teks, kalender atau ketik langsung, tanpa perlu membuat dan menguji keduanya
- **Tugas yang diulang ribuan kali** — formulir entri data, kasir, pusat panggilan; selisih dua detik per tugas menjadi berjam-jam per hari
- **Menunjukkan dari mana waktu habis** — penguraian menunjukkan apakah yang mahal gerakan tetikus, pengetikan, atau jeda berpikir
- **Evaluasi analitik** di mata kuliah IMK — pelengkap evaluasi heuristik dan uji pengguna

Yang paling mengejutkan saat pertama kali memakainya: **operator M — jeda berpikir — sering mendominasi.** Satu keputusan mental memakan 1,35 detik, lebih lama dari satu gerakan tetikus ditambah klik. Rancangan yang memaksa pengguna berhenti dan berpikir di setiap langkah mahal, sekalipun jumlah kliknya sedikit.

Dan pelajaran terpentingnya: **rancangan terbaik bergantung pada tugasnya.** Kalender adalah cara tercepat mengisi tanggal minggu depan, dan salah satu yang paling lambat untuk tanggal lahir.`,

  feynman: {
    inti: `Sebelum ada satu pun pengguna, kamu bisa **meramal** berapa lama sebuah tugas dikerjakan oleh orang yang sudah mahir, seperti menghitung waktu tempuh dari jarak dan kecepatan.

KLM memecah tugas menjadi gerakan-gerakan kecil yang waktunya sudah diukur peneliti: menekan tombol keyboard, mengarahkan tetikus, mengklik, memindah tangan, dan **berpikir sejenak** sebelum langkah baru. Jumlahkan semuanya, dan kamu dapat perkiraan waktunya.

Angkanya bukan ramalan untuk pengguna baru, melainkan **batas bawah**: secepat itulah orang mahir bisa mengerjakannya. Kalau pengguna sungguhan jauh lebih lambat, selisihnya adalah waktu yang habis untuk mencari, membaca, dan bingung. Di selisih itulah desain bisa diperbaiki.`,
    istilah: [
      { awam: 'gerakan kecil yang sudah diukur', teknis: 'operator KLM (K, P, B, H, M)' },
      { awam: 'berpikir sejenak', teknis: 'operator M, 1,35 detik' },
      { awam: 'meramal tanpa pengguna', teknis: 'evaluasi analitik' },
      { awam: 'tujuan, langkah, cara, pilihan cara', teknis: 'GOMS (Goals, Operators, Methods, Selection rules)' },
      { awam: 'secepat orang mahir', teknis: 'waktu kinerja ahli (expert performance)' }
    ],
    uji: [
      'Kenapa hasil KLM tidak bisa dipakai untuk meramal waktu pengguna pemula?',
      'Di mana saja operator M sebaiknya diletakkan dalam urutan langkah?',
      'Apa artinya bila pengguna nyata jauh lebih lambat daripada ramalan KLM?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menguraikan tugas menjadi operator KLM, menaruh operator M dengan aturan yang masuk akal, menghitung waktu tugas, dan membandingkan beberapa rancangan untuk tugas yang sama.',
    alat: ['Python 3', 'Sketsa atau purwarupa rancangan yang ingin dibandingkan'],
    langkah: [
      { judul: 'Pilih tugas yang spesifik',
        isi: `Bukan "mengisi formulir", melainkan "mengisi tanggal lahir 17-08-2003 di formulir pendaftaran". KLM butuh urutan langkah yang pasti.` },
      { judul: 'Tulis urutan tindakan fisik',
        isi: `Untuk setiap rancangan, tulis langkah demi langkah dengan operator:

- **K** tekan tombol keyboard — 0,28 s untuk pengetik rata-rata
- **P** arahkan tetikus ke target — 1,10 s
- **B** tekan atau lepas tombol tetikus — 0,10 s; satu klik = BB
- **H** pindah tangan keyboard-tetikus — 0,40 s` },
      { judul: 'Taruh operator M',
        isi: `M (1,35 s) adalah jeda mental sebelum sebuah langkah yang butuh keputusan atau mengingat. Aturan praktisnya: M sebelum setiap langkah yang memulai sub-tugas baru — memilih dropdown berikutnya, mulai mengetik sebuah isian — dan bukan di tengah urutan yang sudah otomatis, seperti mengetik kata yang sudah dihafal.

Peletakan M adalah bagian KLM yang paling subjektif. Pakai aturan yang sama untuk semua rancangan yang dibandingkan.` },
      { judul: 'Jumlahkan',
        isi: `Waktu tugas = jumlah waktu semua operator. Tambahkan R (waktu tanggap sistem) kalau pengguna harus menunggu.` },
      { judul: 'Bandingkan dan cari penyebabnya',
        isi: `Urutkan rancangan menurut waktu. Lalu untuk rancangan yang lambat, hitung sumbangan setiap jenis operator. Kalau M mendominasi, kurangi keputusan; kalau P, dekatkan atau gabungkan target.` },
      { judul: 'Uji dengan tugas lain',
        isi: `Ulangi perhitungan untuk variasi tugas — tanggal dekat dan tanggal jauh, nama pendek dan panjang. Rancangan yang menang di satu variasi bisa kalah di variasi lain.` }
    ],
    cek: [
      'Setiap rancangan yang kamu bandingkan diuraikan untuk tugas yang sama persis',
      'Kamu memakai aturan peletakan M yang sama untuk semua rancangan',
      'Kamu bisa menunjuk jenis operator yang paling banyak memakan waktu',
      'Kamu sudah memeriksa apakah rancangan terbaik berubah untuk variasi tugas'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa berpikir dihitung sebagai operator',

  konsep: `Topik User-Centered Design membahas evaluasi **dengan** pengguna: uji usability dan SUS. Topik ini membahas evaluasi **tanpa** pengguna — evaluasi analitik — yang bisa dilakukan sejak rancangan masih berupa sketsa.

**GOMS dan KLM**

GOMS — *Goals, Operators, Methods, Selection rules* — adalah keluarga model dari Card, Moran, dan Newell (1983) untuk menguraikan cara pengguna mahir menyelesaikan tugas. Anggota yang paling sederhana dan paling banyak dipakai adalah **KLM**, *Keystroke-Level Model*: uraikan tugas menjadi operator-operator dasar, lalu jumlahkan waktunya.

| Operator | Waktu | Arti |
|---|---|---|
| K | 0,28 s | tekan satu tombol keyboard (pengetik rata-rata) |
| P | 1,10 s | arahkan tetikus ke sebuah target |
| B | 0,10 s | tekan atau lepas tombol tetikus |
| H | 0,40 s | pindah tangan antara keyboard dan tetikus |
| M | 1,35 s | persiapan mental sebelum sebuah langkah |

P adalah rata-rata hukum Fitts untuk target yang umum. Kalau jarak dan lebar targetnya diketahui, P bisa dihitung lebih tepat dengan topik hukum Fitts.

**Kasus: mengisi tanggal lahir**

Tiga rancangan untuk tanggal lahir 17-08-2003, tangan mulai di tetikus:

| Rancangan | Operator | Waktu |
|---|---|---|
| A. tiga dropdown | M×6, P×7, B×14 | 17,20 s |
| B. satu kotak teks | M×2, P×1, B×2, H×1, K×10 | **7,20 s** |
| C. kalender pemilih | M×4, P×5, B×54 | 16,30 s |

Kotak teks lebih dari dua kali lebih cepat dari kalender. Kalender terlihat paling ramah, tetapi untuk tanggal **lahir** — 23 tahun ke belakang — pengguna harus menekan tombol "tahun sebelumnya" berkali-kali. Tiga dropdown paling lambat: setiap dropdown adalah keputusan tersendiri, dan dropdown tahun yang panjang butuh menggulir.

**Tugas lain, pemenang lain**

Untuk tanggal janji temu minggu depan:

| Rancangan | Waktu |
|---|---|
| B. kotak teks | 7,20 s |
| C. kalender | **5,30 s** |

Kalender kini yang tercepat: tanggalnya ada di bulan yang sedang terbuka, cukup dua kali tunjuk dan klik. Kotak teks tetap butuh sepuluh ketukan.

Rancangan yang tepat bergantung pada **tugasnya**, bukan pada seberapa modern komponennya. Formulir pendaftaran yang memakai kalender untuk tanggal lahir — kesalahan yang sangat umum — memilih komponen yang tepat untuk tugas yang salah.

**Dari mana waktunya habis**

Untuk rancangan A:

| Operator | Jumlah | Waktu | Bagian |
|---|---|---|---|
| M | 6 × 1,35 | 8,10 s | 47% |
| P | 7 × 1,10 | 7,70 s | 45% |
| B | 14 × 0,10 | 1,40 s | 8% |

Enam keputusan mental memakan hampir separuh waktunya — lebih banyak dari semua gerakan tetikus. Klik hampir tidak berarti.

Pelajarannya berlawanan dengan intuisi "kurangi klik": yang lebih mahal adalah **jumlah keputusan**. Satu layar yang meminta pengguna berhenti dan memilih tiga kali lebih lambat dari satu layar yang membiarkannya mengetik tanpa berhenti, meskipun yang kedua butuh lebih banyak tekan tombol.

**Batas KLM**

KLM meramal waktu pengguna **mahir** yang tidak membuat kesalahan. Ia tidak meramal waktu belajar, kesalahan, kelelahan, atau kepuasan. Untuk itu ada uji pengguna dan SUS. Dua jenis evaluasi ini saling melengkapi: KLM murah dan bisa dipakai sejak sketsa; uji pengguna mahal tetapi menangkap hal-hal yang tidak bisa dimodelkan.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "OPERATOR = {\n    'K': 0.28,   # tekan tombol keyboard\n    'P': 1.10,   # arahkan tetikus\n    'B': 0.10,   # tekan/lepas tombol tetikus\n    'H': 0.40,   # pindah keyboard <-> tetikus\n    'M': 1.35,   # persiapan mental\n}\n\ndef waktu(urutan):\n    return sum(OPERATOR[op] for op in urutan.split())\n\n# B. satu kotak teks: pikir, tunjuk, klik, ke keyboard, pikir, ketik\nwaktu('M P B B H M ' + 'K ' * 10)     # 7.20 s",
      penjelasan: `Model yang sangat sederhana — sebuah kamus dan sebuah jumlah — dan justru kesederhanaannya yang membuatnya berguna.

**Kenapa cukup dijumlahkan.**

KLM menganggap operator-operator dikerjakan satu per satu, tanpa tumpang tindih, oleh pengguna mahir yang tidak ragu dan tidak salah. Dengan anggapan itu, waktu tugas adalah jumlah waktu operatornya.

Anggapan itu jelas tidak sempurna — orang bisa mulai menggerakkan tetikus sambil berpikir. Tetapi percobaan Card, Moran, dan Newell menunjukkan bahwa ramalan KLM untuk tugas rutin biasanya meleset sekitar 20 persen — cukup untuk membandingkan rancangan yang selisihnya dua kali lipat.

**Membaca urutan kotak teks.**

- **M** — memutuskan untuk mengisi tanggal
- **P B B** — menunjuk kotak isian dan mengkliknya
- **H** — memindahkan tangan dari tetikus ke keyboard
- **M** — mengingat format: tanggal dulu atau bulan dulu, pakai tanda hubung atau garis miring
- **K × 10** — mengetik "17-08-2003"

M kedua itu penting. Kotak teks dengan format yang tidak jelas memaksa pengguna berhenti dan berpikir — dan kalau ia salah menebak format, tugasnya gagal dan harus diulang. Contoh format di dalam kotak, seperti "dd-mm-yyyy", tidak menghapus M itu, tetapi mencegah kegagalannya.

**Nilai operatornya.**

Nilai K bergantung pada kecepatan mengetik: 0,28 s untuk pengetik rata-rata sekitar 40 kata per menit, lebih kecil untuk pengetik cepat, jauh lebih besar untuk orang yang mencari tombol. Card, Moran, dan Newell memberi tabel nilai K untuk berbagai tingkat keterampilan.

M = 1,35 s adalah rata-rata dari percobaan mereka. Nilainya bisa diperdebatkan, dan peletakannya lebih bisa diperdebatkan lagi — karena itu aturan peletakan yang sama harus dipakai untuk semua rancangan yang dibandingkan.

**Yang tidak ada di model ini.**

Tidak ada operator untuk membaca, mencari di layar, atau menunggu. Kalau rancangan butuh pengguna mencari tombol di antara puluhan pilihan, KLM akan meramal terlalu cepat. Operator R — waktu tanggap sistem — bisa ditambahkan kalau pengguna harus menunggu layar berikutnya muncul.`
    },
    {
      bahasa: 'python',
      kode: "RANCANGAN_C = ('M P B B '              # buka kalender\n               'M P B B '              # klik judul tahun\n               'P B B ' + 'B B ' * 22 + # mundur 23 tahun\n               'M P B B M P B B')      # pilih bulan, pilih tanggal\n\nwaktu(RANCANGAN_C)            # 16.30 s   (tanggal lahir)\nwaktu('M P B B M P B B')      #  5.30 s   (tanggal minggu depan)\n\n# sumbangan operator rancangan A (tiga dropdown):\n#   M 47%   P 45%   B 8%",
      penjelasan: `Uraian kalender yang menunjukkan dari mana 16 detik itu datang — dan kenapa rancangan yang sama bisa menjadi yang tercepat untuk tugas lain.

**Menelusuri 23 tahun.**

Kalender biasa menampilkan satu bulan. Untuk mundur ke 2003, pengguna menekan tombol "tahun sebelumnya" berulang-ulang. Menunjuk tombol itu cukup sekali (P); sesudahnya, kursor sudah di sana, dan setiap tahun cuma butuh satu klik (B B) — 23 klik, 0,2 detik masing-masing.

Klik-klik itu sendiri cuma 4,6 detik. Yang membuat totalnya 16,3 detik adalah empat keputusan dan lima gerakan tetikus di sekelilingnya.

Kalender yang lebih baik untuk tanggal lahir menyediakan cara melompat langsung ke tahun — misalnya daftar tahun yang bisa diketik atau dipilih sekali. Menghitung ulang dengan KLM akan menunjukkan berapa yang dihemat, sebelum kalender itu dibuat.

**Tanggal dekat: kalender menang.**

Untuk tanggal minggu depan, bulannya sudah terbuka. Cukup buka kalender dan klik tanggalnya: dua keputusan, dua tunjuk, dua klik — 5,30 detik. Tidak ada pengetikan, tidak ada pindah tangan ke keyboard, dan tidak ada keraguan soal format.

**Kenapa M mendominasi rancangan A.**

Setiap dropdown adalah dua keputusan: membuka dropdown yang benar, lalu memilih nilai yang benar di dalamnya. Tiga dropdown, enam keputusan, 8,1 detik — hampir separuh total.

Ini menunjukkan ke mana perbaikan seharusnya diarahkan. Mengurangi satu klik menghemat 0,2 detik. Menghapus satu keputusan — misalnya menggabungkan tiga dropdown menjadi satu isian — menghemat 1,35 detik atau lebih.

**Pola umumnya.**

KLM paling berguna bukan untuk angka mutlaknya, melainkan untuk dua hal: **membandingkan** rancangan untuk tugas yang sama, dan **menunjukkan** operator mana yang menghabiskan waktu. Keduanya bisa dilakukan dengan kertas dan pensil, sebelum purwarupa apa pun dibuat.`
    }
  ],

  kode: { python: String.raw`# ============================================
# KLM-GOMS: meramal waktu tugas sebelum ada purwarupa
# ============================================

# Operator Keystroke-Level Model (Card, Moran & Newell)
OPERATOR = {
    "K": (0.28, "tekan satu tombol keyboard (pengetik rata-rata)"),
    "P": (1.10, "arahkan tetikus ke sebuah target"),
    "B": (0.10, "tekan atau lepas tombol tetikus"),
    "H": (0.40, "pindah tangan antara keyboard dan tetikus"),
    "M": (1.35, "persiapan mental sebelum sebuah langkah"),
}

def waktu(urutan):
    """Jumlah waktu untuk deret operator, misalnya 'M P B B'."""
    return sum(OPERATOR[op][0] for op in urutan.split())

def rincian(urutan):
    hitung = {}
    for op in urutan.split():
        hitung[op] = hitung.get(op, 0) + 1
    return "  ".join(op + "x" + str(n) for op, n in sorted(hitung.items()))

print("--- operator KLM ---")
for op, (t, arti) in OPERATOR.items():
    print("  " + op + "  " + format(t, ".2f") + " s  " + arti)

# --------------------------------------------
# 1. Mengisi tanggal lahir: tiga rancangan
# --------------------------------------------
print("\n--- tugas: mengisi tanggal lahir 17-08-2003 ---")
print("  (tangan mulai di tetikus; M ditaruh sebelum setiap keputusan)")
RANCANGAN = {
    "A. tiga dropdown (tgl, bln, thn)":
        # tiap dropdown: pikir, tunjuk, klik, tunjuk pilihan, klik
        # tahun: daftar panjang, perlu gulir -> tambahan P dan klik
        "M P B B M P B B  M P B B M P B B  M P B B M P B B P B B",
    "B. satu kotak teks 'dd-mm-yyyy'":
        # pikir, tunjuk kotak, klik, pindah ke keyboard, ketik 10 karakter
        "M P B B H M " + "K " * 10,
    "C. kalender pemilih tanggal":
        # buka kalender, klik 'tahun' lalu mundur 23 tahun lewat tombol
        "M P B B M P B B " + "P B B " * 1 + "B B " * 22 + "M P B B M P B B",
}
hasil = {}
for nama, urut in RANCANGAN.items():
    t = waktu(urut)
    hasil[nama] = t
    print("\n  " + nama)
    print("    " + rincian(urut) + "   -> " + format(t, ".2f") + " s")

urutan = sorted(hasil, key=hasil.get)
print("\n  urutan: " + " < ".join(n.split(".")[0] + " " + format(hasil[n], ".2f")
                                for n in urutan))
print("  Kotak teks lebih dari dua kali lebih cepat dari kalender.")
print("  Kalender terlihat paling ramah, tetapi untuk tanggal LAHIR --")
print("  puluhan tahun ke belakang -- ia hampir selambat tiga dropdown.")

# --------------------------------------------
# 2. Kalender untuk tanggal dekat
# --------------------------------------------
print("\n--- tugas lain: tanggal janji temu minggu depan ---")
dekat = {
    "B. satu kotak teks": "M P B B H M " + "K " * 10,
    "C. kalender": "M P B B M P B B",
}
for nama, urut in dekat.items():
    print("  " + format(nama, "<22") + rincian(urut) + "   -> " + format(waktu(urut), ".2f") + " s")
print("  Rancangan yang tepat bergantung pada TUGASNYA, bukan pada")
print("  seberapa modern komponennya.")

# --------------------------------------------
# 3. Operator M yang mendominasi
# --------------------------------------------
print("\n--- sumbangan setiap operator (rancangan A) ---")
urut = RANCANGAN["A. tiga dropdown (tgl, bln, thn)"].split()
total = waktu(" ".join(urut))
for op in "MPBKH":
    n = urut.count(op)
    if n:
        t = n * OPERATOR[op][0]
        print("  " + op + ": " + format(n, ">2") + " x " + format(OPERATOR[op][0], ".2f")
              + " = " + format(t, "5.2f") + " s  (" + format(t / total, ".0%") + ")")
print("  Enam keputusan mental memakan hampir separuh waktunya. Setiap")
print("  langkah yang memaksa pengguna berhenti dan berpikir mahal --")
print("  lebih mahal dari klik yang ditambahkan.")` },
  output: `--- operator KLM ---
  K  0.28 s  tekan satu tombol keyboard (pengetik rata-rata)
  P  1.10 s  arahkan tetikus ke sebuah target
  B  0.10 s  tekan atau lepas tombol tetikus
  H  0.40 s  pindah tangan antara keyboard dan tetikus
  M  1.35 s  persiapan mental sebelum sebuah langkah

--- tugas: mengisi tanggal lahir 17-08-2003 ---
  (tangan mulai di tetikus; M ditaruh sebelum setiap keputusan)

  A. tiga dropdown (tgl, bln, thn)
    Bx14  Mx6  Px7   -> 17.20 s

  B. satu kotak teks 'dd-mm-yyyy'
    Bx2  Hx1  Kx10  Mx2  Px1   -> 7.20 s

  C. kalender pemilih tanggal
    Bx54  Mx4  Px5   -> 16.30 s

  urutan: B 7.20 < C 16.30 < A 17.20
  Kotak teks lebih dari dua kali lebih cepat dari kalender.
  Kalender terlihat paling ramah, tetapi untuk tanggal LAHIR --
  puluhan tahun ke belakang -- ia hampir selambat tiga dropdown.

--- tugas lain: tanggal janji temu minggu depan ---
  B. satu kotak teks    Bx2  Hx1  Kx10  Mx2  Px1   -> 7.20 s
  C. kalender           Bx4  Mx2  Px2   -> 5.30 s
  Rancangan yang tepat bergantung pada TUGASNYA, bukan pada
  seberapa modern komponennya.

--- sumbangan setiap operator (rancangan A) ---
  M:  6 x 1.35 =  8.10 s  (47%)
  P:  7 x 1.10 =  7.70 s  (45%)
  B: 14 x 0.10 =  1.40 s  (8%)
  Enam keputusan mental memakan hampir separuh waktunya. Setiap
  langkah yang memaksa pengguna berhenti dan berpikir mahal --
  lebih mahal dari klik yang ditambahkan.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Menghitung waktu satu urutan n operator', waktu: 'O(n)', memori: 'O(1)' },
      { operasi: 'Membandingkan r rancangan', waktu: 'O(r · n)', memori: 'O(r)' },
      { operasi: 'Biaya evaluasi KLM (manusia)', waktu: 'menit per tugas', memori: 'tanpa pengguna, tanpa purwarupa' },
      { operasi: 'Biaya uji pengguna (manusia)', waktu: 'jam per peserta', memori: 'butuh purwarupa dan peserta' }
    ],
    intuisi: `Perhitungannya sepele. Yang menarik adalah perbandingan biaya di dua baris terakhir: KLM bisa dikerjakan satu orang dalam hitungan menit per tugas, dengan sketsa di kertas. Uji pengguna butuh purwarupa yang bisa dipakai, peserta, ruang, dan waktu berjam-jam.

Karena itu KLM paling berharga di awal rancangan, saat banyak alternatif masih terbuka dan membangun semuanya terlalu mahal. KLM menyaring pilihan; uji pengguna memastikan pilihan yang tersisa benar-benar bekerja untuk manusia sungguhan.`
  },

  proyek: [
    {
      nama: 'Redesign dashboard LPSE sebuah kabupaten (proyek IMK kelompok)',
      isi: `Laporan proyek mencatat semua responden menemukan paket tender yang diminta **dalam waktu kurang dari 60 detik**, tetapi tidak membandingkannya dengan ramalan. Untuk catatan ini, alur utamanya dihitung dengan KLM (tangan mulai di tetikus): klik menu Cari Paket, klik kotak cari, ketik kata kunci 5 huruf lalu Enter, kembali ke tetikus, dan klik kartu.

| Langkah | Operator | Waktu |
|---|---|---|
| Klik menu Cari Paket | M, P, B, B | 2,65 s |
| Klik kotak cari | M, P, B, B | 2,65 s |
| Ketik kata kunci dan Enter | H, M, K x 6 | 3,43 s |
| Klik kartu hasil | H, M, P, B, B | 3,05 s |
| **Total** | | **11,78 s** |

Jadi orang mahir butuh sekitar 12 detik, belum termasuk membaca hasil. Batas 60 detik dalam laporan longgar dibandingkan angka itu. Langkah lanjutan: mencatat waktu setiap responden. Bila rata-ratanya mendekati 12 sampai 20 detik, desainnya hampir tidak membebani. Bila mendekati 60 detik, ada sekitar 40 detik yang habis untuk mencari atau memahami, dan di situlah perbaikan berikutnya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membandingkan rancangan dengan menghitung jumlah klik saja.',
      kenapa: 'Klik adalah operator termurah. Pada rancangan tiga dropdown, klik cuma 8 persen waktu, sedangkan keputusan mental 47 persen.',
      benar: 'Uraikan tugas menjadi semua operator, termasuk M dan P, lalu bandingkan total waktunya.'
    },
    {
      salah: 'Memakai aturan peletakan M yang berbeda untuk rancangan yang dibandingkan.',
      kenapa: 'M adalah operator termahal dan paling subjektif. Menaruh satu M lebih banyak di satu rancangan saja sudah menggeser hasilnya 1,35 detik.',
      benar: 'Tetapkan aturan peletakan M lebih dulu dan terapkan sama untuk semua rancangan.'
    },
    {
      salah: 'Menyimpulkan rancangan terbaik dari satu variasi tugas.',
      kenapa: 'Kalender tercepat untuk tanggal minggu depan tetapi jauh lebih lambat dari kotak teks untuk tanggal lahir.',
      benar: 'Hitung ulang untuk variasi tugas yang realistis dan pilih rancangan sesuai tugas yang paling sering.'
    },
    {
      salah: 'Memakai KLM untuk meramal waktu pengguna pemula.',
      kenapa: 'KLM memodelkan pengguna mahir tanpa kesalahan. Pengguna pemula membaca, mencari, ragu, dan salah, sehingga waktunya jauh lebih lama.',
      benar: 'Pakai KLM untuk membandingkan rancangan bagi pengguna yang sudah terbiasa, dan uji pengguna untuk pemula.'
    },
    {
      salah: 'Melupakan operator H saat tugas berganti antara tetikus dan keyboard.',
      kenapa: 'Setiap perpindahan tangan memakan 0,4 detik. Formulir yang memaksa bolak-balik antara klik dan ketik menumpuk operator H yang tidak terlihat di sketsa.',
      benar: 'Tulis H setiap kali tangan berpindah, dan rancang formulir supaya bisa diisi dari keyboard saja dengan tombol Tab.'
    }
  ],

  analogi: `Bayangkan kamu memperkirakan **waktu memasak mi instan** dengan dua cara berbeda, sebelum benar-benar memasaknya.

KLM berkata: pecah menjadi langkah-langkah kecil yang waktunya sudah diketahui. Mengambil panci: 3 detik. Mengisi air: 10 detik. Menyalakan kompor: 2 detik. Menunggu mendidih: 3 menit. Membuka bungkus: 5 detik. Dan seterusnya. Jumlahkan, dan kamu punya perkiraan — tanpa menyalakan kompor sama sekali.

**Operator M.** Sekarang temanmu memasak mi dengan resep baru yang belum pernah ia coba. Di setiap langkah ia berhenti: "bumbunya dimasukkan sekarang atau nanti?" "Airnya segini cukup?" Setiap jeda itu mungkin cuma sedetik dua detik — tetapi ada di **setiap** langkah, dan totalnya bisa melebihi waktu gerakan tangannya. Itulah M: berpikir adalah pekerjaan, dan ia makan waktu.

**Tugas yang berbeda.** Memasak satu porsi mi paling cepat dengan panci kecil. Memasak untuk sepuluh orang di acara kos paling cepat dengan panci besar — meskipun mengambil dan mencuci panci besar lebih repot. Peralatan terbaik bergantung pada tugasnya, sama seperti kalender dan kotak teks.

**Batasnya.** Perkiraan ini untuk orang yang sudah biasa memasak mi. Untuk adik kecilmu yang baru pertama kali — yang mungkin menumpahkan air atau lupa menyalakan kompor — perkiraannya akan meleset jauh. Untuk tahu bagaimana ia benar-benar memasak, kamu harus melihatnya memasak.`,

  latihan: [
    'Uraikan tugas "masuk ke akun dengan nama pengguna dan kata sandi lalu klik Masuk" dengan operator KLM, dan hitung waktunya.',
    'Hitung ulang rancangan kotak teks untuk pengetik cepat dengan K = 0,12 s.',
    'Rancang kalender dengan pilihan tahun langsung (klik judul, pilih tahun dari daftar), uraikan dengan KLM, dan bandingkan dengan rancangan C.',
    'Uraikan dua cara menyalin berkas di pengelola berkas: seret dan lepas, lawan klik kanan lalu salin dan tempel.',
    'Hitung sumbangan setiap jenis operator untuk rancangan kotak teks, lalu tentukan operator mana yang layak dikurangi.',
    'Tunjukkan bagaimana waktu rancangan A berubah kalau peletakan M diubah menjadi satu M per dropdown, bukan dua.',
    'Pakai hukum Fitts untuk menghitung P yang lebih tepat bagi tombol kecil di pojok, lalu bandingkan dengan P = 1,10 s.',
    'Pilih satu formulir dari aplikasi kampus yang kamu pakai, uraikan satu tugasnya dengan KLM, dan usulkan perbaikan yang mengurangi waktunya.',
    'Jelaskan kenapa formulir yang bisa diisi dengan tombol Tab dari keyboard saja bisa lebih cepat, dengan operator H.',
    'Jelaskan dua hal yang tidak bisa diramal KLM dan metode evaluasi apa yang cocok untuk masing-masing.'
  ],
  kunci: [
    {
      petunjuk: 'Tangan mulai di tetikus. Pakai nama pengguna 8 huruf dan kata sandi 8 huruf, lalu pindah kolom dengan tetikus dulu.',
      bahasa: 'python',
      kode: `T = {"K": 0.28, "P": 1.10, "B": 0.10, "H": 0.40, "M": 1.35}
hitung = lambda s: sum(T[o] for o in s.split())

tetikus = "M P B B H " + "K " * 8 + "M H P B B H " + "K " * 8 + "M H P B B"
tab = "M P B B H " + "K " * 8 + "M K " + "K " * 8 + "M K"
print(f"klik setiap kolom      : {hitung(tetikus):.2f} detik")
print(f"Tab lalu Enter         : {hitung(tab):.2f} detik")`,
      keluaran: `klik setiap kolom      : 14.03 detik
Tab lalu Enter         : 10.79 detik`,
      catatan: `Urutannya: pikir, tunjuk kolom nama, klik, pindah ke keyboard, ketik; pikir, kembali ke tetikus, tunjuk kolom sandi, klik, pindah lagi, ketik; pikir, kembali ke tetikus, tunjuk tombol Masuk, klik.

Dengan Tab dan Enter, tangannya tidak pernah meninggalkan keyboard.

Kalau kursornya **otomatis** berada di kolom pertama saat halaman dibuka, bagian awal \`P B B H\` pun hilang, hemat 1,70 detik lagi.`
    },
    {
      petunjuk: 'Hanya K yang berubah, dan ada 10 ketukan.',
      jawab: `Rancangan B: M × 2, P × 1, B × 2, H × 1, K × 10.

- K lama: 10 × 0,28 = 2,80 detik
- K baru: 10 × 0,12 = 1,20 detik

Jadi 7,20 − 2,80 + 1,20 = **5,60 detik**.

Pengetik cepat menghemat 1,6 detik, dan operator lain tidak berubah. Sekarang **M** (2,70 detik) mengambil hampir separuh waktunya.

Untuk orang yang sangat cepat mengetik, yang tersisa untuk diperbaiki adalah keraguannya, misalnya "pakai garis miring atau tanda hubung?" Contoh format di dalam kolom menghapus keraguan itu.`
    },
    {
      petunjuk: 'Tahunnya sekarang satu pilihan dari daftar, bukan 23 kali klik.',
      bahasa: 'python',
      kode: `T = {"K": 0.28, "P": 1.10, "B": 0.10, "H": 0.40, "M": 1.35}
hitung = lambda s: sum(T[o] for o in s.split())

lama = "M P B B M P B B " + "P B B " + "B B " * 22 + "M P B B M P B B"
baru = "M P B B " + "M P B B P B B " + "M P B B " + "M P B B"
for nama, u in (("C, mundur satu per satu", lama), ("D, pilih tahun langsung", baru)):
    print(f"{nama}: {hitung(u):.2f} detik, {u.split().count('B') // 2} klik")`,
      keluaran: `C, mundur satu per satu: 16.30 detik, 27 klik
D, pilih tahun langsung: 11.90 detik, 5 klik`,
      catatan: `Urutan rancangan D: buka kalender; klik judulnya lalu pilih tahun; pilih bulan; pilih tanggal.

Dari 27 klik menjadi 5. Tetapi ia tetap lebih lambat dari **kotak teks** (7,20 detik), karena masih ada empat keputusan.

Kalau tahun lahirnya tidak ada di layar pertama daftarnya, tambahkan waktu menggulir.`
    },
    {
      petunjuk: 'Seret dan lepas hanya satu gerakan panjang. Salin dan tempel punya dua menu.',
      jawab: 'Tugasnya: menyalin satu berkas ke folder yang terlihat di jendela sebelah.',
      bahasa: 'python',
      kode: `T = {"K": 0.28, "P": 1.10, "B": 0.10, "H": 0.40, "M": 1.35}
hitung = lambda s: sum(T[o] for o in s.split())

cara = {"seret dan lepas": "M P B P B",
        "klik kanan, salin, tempel": "M P B B M P B B M P B B M P B B",
        "Ctrl+C, Ctrl+V": "M P B B M K K M P B B K K"}
for nama, u in cara.items():
    print(f"{nama:<26} {hitung(u):.2f} detik")`,
      keluaran: `seret dan lepas            3.75 detik
klik kanan, salin, tempel  10.60 detik
Ctrl+C, Ctrl+V             7.77 detik`,
      catatan: `**Seret:** tunjuk berkas, tekan, tunjuk folder, lepas. Tercepat menurut KLM.

Ada tiga hal yang tidak terlihat di angkanya:

- folder tujuannya harus sudah terlihat. Kalau belum, seret tidak bisa dipakai
- seret antardrive **menyalin**, sedangkan di dalam satu drive **memindahkan**. Orang sering tertipu
- menahan tombol sambil bergerak jauh lebih rawan salah

Ctrl+C dihitung dua K, dan tangan kirinya dianggap sudah di keyboard, jadi tidak ada H.`
    },
    {
      petunjuk: 'Kalikan banyaknya setiap operator dengan waktunya, lalu urutkan.',
      jawab: `| Operator | Jumlah | Waktu | Bagian |
|---|---|---|---|
| K | 10 × 0,28 | 2,80 | 39% |
| M | 2 × 1,35 | 2,70 | 38% |
| P | 1 × 1,10 | 1,10 | 15% |
| H | 1 × 0,40 | 0,40 | 6% |
| B | 2 × 0,10 | 0,20 | 3% |
| **Jumlah** | | **7,20** | |

**Yang layak dikurangi: K dan M.**

- **K**: tanda hubungnya ditambahkan otomatis. Tinggal 8 ketukan, hemat 0,56 detik
- **M**: satu di antaranya habis untuk memikirkan formatnya. Tulis contohnya di samping label, atau terima semua format yang wajar

Kalau kolomnya sudah aktif saat formulir dibuka, P, B, dan H ikut hilang, dan itu menghemat 1,70 detik lagi. Itu perbaikan tunggal yang terbesar.`
    },
    {
      petunjuk: 'Ada enam M di rancangan A. Berapa yang tersisa kalau satu dropdown dihitung satu M?',
      jawab: `Dari 6 M menjadi 3 M. Berkurang 3 × 1,35 = 4,05 detik.

17,20 − 4,05 = **13,15 detik**.

Sekarang rancangan A mengalahkan kalender (16,30), padahal sebelumnya kalah.

**Pelajarannya:** peletakan M adalah bagian KLM yang paling **subjektif**, dan pengaruhnya besar. Dua orang bisa menghitung rancangan yang sama dengan hasil berbeda 4 detik.

Karena itu, tulis aturan M-mu, dan terapkan aturan yang **sama** ke semua rancangan yang dibandingkan. Kalau kalendernya juga dihitung dengan aturan yang lebih longgar, waktunya ikut turun.

Perbandingan yang bertahan di bawah beberapa aturan M itulah yang bisa dipercaya. Kotak teks tetap menang di semuanya.`
    },
    {
      petunjuk: 'Pakai a = 0,20 dan b = 0,15, dengan jarak dan lebar tombolnya.',
      bahasa: 'python',
      kode: `from math import log2

fitts = lambda d, w: 0.20 + 0.15 * log2(d / w + 1)
for nama, d, w in (("tombol kecil di pojok", 1100, 16), ("tombol biasa di dekatnya", 250, 90), ("ikon 8 px, sangat jauh", 1500, 8)):
    print(f"{nama:<26} ID {log2(d / w + 1):.2f} bit   P = {fitts(d, w):.2f} detik")`,
      keluaran: `tombol kecil di pojok      ID 6.12 bit   P = 1.12 detik
tombol biasa di dekatnya   ID 1.92 bit   P = 0.49 detik
ikon 8 px, sangat jauh     ID 7.56 bit   P = 1.33 detik`,
      catatan: `Tombol kecil di pojok menghasilkan P yang mirip dengan 1,10. Tombol biasa jauh lebih cepat.

Jadi P = 1,10 cenderung **terlalu besar** untuk formulir yang kolomnya berdekatan.

Hati-hati mencampurnya: a dan b di sini angka contoh. Yang aman dibandingkan adalah selisih antarrancangan, bukan waktu mutlaknya.`
    },
    {
      petunjuk: 'Pilih tugas yang sering diulang, tulis operatornya, lalu cari M dan H yang bisa dihapus.',
      jawab: `Contoh, **mengisi presensi** di sebuah situs kuliah:

| Langkah | Operator |
|---|---|
| Pilih mata kuliah dari menu | M P B B M P B B |
| Pilih pertemuan dari menu | M P B B M P B B |
| Pilih status "Hadir" | M P B B M P B B |
| Tekan Simpan | M P B B |

Total 7 M, 7 P, 14 B = 9,45 + 7,70 + 1,40 = **18,55 detik**.

**Usulan:** halaman awal langsung menampilkan kelas yang **sedang berlangsung**, dengan satu tombol "Saya hadir".

Operatornya M P B B = 1,35 + 1,10 + 0,20 = **2,65 detik**.

Hampir semua penghematannya datang dari keputusan yang tidak perlu dibuat orang, karena sistem sudah tahu jam berapa sekarang dan jadwalmu apa.`
    },
    {
      petunjuk: 'Berapa kali tangan harus berpindah untuk setiap kolom?',
      jawab: `Setiap kali pindah kolom dengan tetikus: H (ke tetikus) + P + B + B + H (kembali) = 0,40 + 1,10 + 0,20 + 0,40 = **2,10 detik**.

Dengan Tab: satu K = **0,28 detik**.

Untuk formulir 8 kolom ada 7 perpindahan, jadi penghematannya 7 × 1,82 = **12,7 detik**.

**Syaratnya:**

- urutan Tab mengikuti urutan bacanya
- kolom yang sedang aktif terlihat jelas
- Enter mengirim formulirnya
- semua komponen buatan sendiri bisa dijalankan dengan keyboard

Syarat yang sama membuat formulirnya bisa dipakai orang yang tidak bisa memakai tetikus.`
    },
    {
      petunjuk: 'KLM hanya tahu pengguna yang sudah mahir dan tidak pernah salah.',
      jawab: `1. **Waktu belajar dan kebingungan.** KLM menganggap orang sudah tahu harus menekan apa. Cocok diperiksa dengan **uji pengguna**: beri tugas kepada orang yang belum pernah memakainya, lalu amati.

2. **Kepuasan.** Rancangan yang 2 detik lebih cepat bisa saja terasa menyebalkan. Cocok diukur dengan **SUS** setelah orang memakainya.

Ada satu lagi: **kesalahan dan cara pulih darinya**. Itu bisa dilihat lewat uji pengguna, atau diperiksa lebih awal dengan **evaluasi heuristik**.

KLM dipakai untuk pekerjaan yang diulang ratusan kali sehari, seperti kasir. Untuk halaman yang dibuka setahun sekali, waktu belajarnya jauh lebih penting.`
    }
  ]
});


TOPICS.push({
  id: 'imk-evaluasi-heuristik',
  judul: 'Evaluasi Heuristik Nielsen',
  kategori: 'imk',
  tag: ['evaluasi heuristik', 'Nielsen', 'sepuluh heuristik', 'tingkat keparahan', 'jumlah evaluator', 'discount usability'],
  ringkas: 'Beberapa orang memeriksa antarmuka dengan sepuluh prinsip — cara murah menemukan banyak masalah usability, dengan satu batas yang sering dilebih-lebihkan: "lima evaluator sudah cukup".',

  fungsi: `**Menemukan masalah usability dengan meminta beberapa evaluator memeriksa antarmuka terhadap sepuluh prinsip, tanpa perlu merekrut pengguna.**

Terpakai di:

- **Tahap awal perancangan** — purwarupa kertas atau Figma bisa dievaluasi sebelum ada kode
- **Proyek dengan anggaran kecil** — Nielsen menyebutnya bagian dari *discount usability engineering*
- **Tugas dan projek akhir IMK** — evaluasi heuristik adalah metode evaluasi yang paling sering diminta bersama SUS
- **Sebelum uji pengguna** — menyingkirkan masalah yang jelas dulu, supaya waktu uji pengguna dipakai untuk masalah yang lebih halus

Yang paling penting dipahami: **satu evaluator menemukan sebagian kecil masalah.** Evaluator yang berbeda menemukan masalah yang berbeda, dan menggabungkan temuan beberapa evaluator jauh lebih efektif daripada satu evaluator yang bekerja lebih lama.

Dan yang paling sering disalahpahami: **"lima evaluator cukup" bukan jaminan.** Angka itu berasal dari rumus yang menganggap semua masalah sama mudahnya ditemukan. Masalah yang tersembunyi tetap sebagian besar lolos, bahkan dengan sepuluh evaluator.`,

  feynman: {
    inti: `Sebelum mengundang tamu, kamu bisa berkeliling rumah dengan **daftar periksa**: lampu menyala? Ada barang di tangga? Pintu kamar mandi bisa dikunci? Tidak perlu tamu untuk menemukan masalah yang jelas.

Evaluasi heuristik sama. Tiga sampai lima evaluator memeriksa antarmuka dengan **10 prinsip Nielsen**, misalnya: sistem selalu memberi tahu apa yang sedang terjadi, memakai bahasa pengguna, menyediakan jalan keluar, konsisten, mencegah kesalahan, dan memudahkan mengenali daripada mengingat. Setiap masalah diberi **tingkat keparahan** 0 sampai 4 supaya yang paling parah diperbaiki lebih dulu.

Cara ini murah dan cepat, sehingga cocok dilakukan **sebelum** uji pengguna. Masalah yang jelas sudah dibereskan, dan uji pengguna bisa fokus menemukan yang tidak terduga.`,
    istilah: [
      { awam: 'daftar periksa', teknis: '10 heuristik usability Nielsen' },
      { awam: 'beri tahu apa yang terjadi', teknis: 'visibility of system status' },
      { awam: 'pakai bahasa pengguna', teknis: 'match between system and the real world' },
      { awam: 'sediakan jalan keluar', teknis: 'user control and freedom' },
      { awam: 'jalan pintas untuk yang mahir', teknis: 'flexibility and efficiency of use' },
      { awam: 'seberapa parah, 0 sampai 4', teknis: 'severity rating' }
    ],
    uji: [
      'Kenapa evaluasi heuristik sebaiknya dilakukan oleh beberapa evaluator, bukan satu?',
      'Kenapa evaluasi heuristik tidak bisa menggantikan uji pengguna?',
      'Heuristik mana yang dilanggar bila tombol Kembali sulit ditemukan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menjalankan evaluasi heuristik dengan beberapa evaluator, memetakan setiap temuan ke heuristik, memberi tingkat keparahan, menggabungkan hasilnya, dan memperkirakan berapa masalah yang mungkin masih terlewat.',
    alat: ['Purwarupa atau aplikasi yang dievaluasi', 'Lembar temuan: masalah, lokasi, heuristik, keparahan', 'Python 3 untuk menggabungkan hasil'],
    langkah: [
      { judul: 'Siapkan tiga sampai lima evaluator',
        isi: `Evaluator sebaiknya memahami kesepuluh heuristik. Orang yang paham usability **dan** paham bidang aplikasinya menemukan paling banyak masalah.

Setiap evaluator bekerja **sendiri-sendiri** — tidak berdiskusi sebelum semua selesai, supaya temuan yang satu tidak memengaruhi yang lain.` },
      { judul: 'Periksa dua kali',
        isi: `Putaran pertama: jelajahi aplikasi untuk memahami alurnya. Putaran kedua: periksa setiap layar terhadap kesepuluh heuristik, satu per satu.` },
      { judul: 'Catat setiap temuan',
        isi: `Untuk setiap masalah: apa masalahnya, di mana, heuristik mana yang dilanggar, dan kenapa itu masalah bagi pengguna. "Warna jelek" bukan temuan; "tombol Hapus dan Simpan berwarna sama sehingga mudah tertukar" adalah temuan.` },
      { judul: 'Beri tingkat keparahan',
        isi: `Setiap evaluator memberi nilai 0–4 untuk setiap masalah di daftar gabungan — termasuk masalah yang ditemukan evaluator lain:

- 0 bukan masalah usability
- 1 kosmetik
- 2 kecil
- 3 besar, harus diperbaiki
- 4 bencana usability, wajib sebelum rilis` },
      { judul: 'Gabungkan dan urutkan',
        isi: `Satukan daftar semua evaluator, buang yang kembar, rata-ratakan keparahannya, lalu urutkan dari yang paling parah. Catat juga berapa evaluator yang menemukan setiap masalah.` },
      { judul: 'Perkirakan yang terlewat',
        isi: `Masalah yang cuma ditemukan satu evaluator adalah petunjuk: kalau banyak, kemungkinan masih ada masalah lain yang tidak ditemukan siapa pun. Tambah evaluator, atau lanjutkan dengan uji pengguna.` }
    ],
    cek: [
      'Setiap temuanmu menyebut lokasi, heuristik yang dilanggar, dan akibatnya bagi pengguna',
      'Evaluator bekerja sendiri-sendiri sebelum temuan digabung',
      'Daftar akhirmu diurutkan menurut rata-rata keparahan',
      'Kamu tidak menyimpulkan semua masalah sudah ditemukan hanya karena sudah memakai lima evaluator'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa evaluator tambahan makin sedikit gunanya',

  konsep: `Topik User-Centered Design membahas evaluasi dengan pengguna — uji usability dan SUS. Topik KLM-GOMS membahas evaluasi analitik yang meramal waktu. **Evaluasi heuristik** berada di antara keduanya: pemeriksaan oleh evaluator, tanpa pengguna, memakai prinsip-prinsip yang sudah teruji.

**Sepuluh heuristik Nielsen**

Jakob Nielsen menyusun sepuluh prinsip umum usability (1994), yang sampai sekarang paling luas dipakai:

1. Visibilitas status sistem
2. Kecocokan sistem dengan dunia nyata
3. Kendali dan kebebasan pengguna
4. Konsistensi dan standar
5. Pencegahan kesalahan
6. Mengenali, bukan mengingat
7. Fleksibilitas dan efisiensi
8. Desain estetis dan minimalis
9. Bantu mengenali, mendiagnosis, dan pulih dari kesalahan
10. Bantuan dan dokumentasi

Beberapa heuristik terhubung langsung dengan topik-topik sebelumnya: "mengenali, bukan mengingat" adalah batas memori kerja dari topik manusia sebagai pemroses informasi; "visibilitas status sistem" adalah jurang evaluasi di model Norman.

**Berapa masalah yang ditemukan i evaluator**

Nielsen dan Landauer (1993) memodelkan bagian masalah yang ditemukan i evaluator sebagai 1 − (1 − L)^i, dengan L peluang satu evaluator menemukan satu masalah:

| Evaluator | L = 0,20 | L = 0,31 | L = 0,45 |
|---|---|---|---|
| 1 | 20% | 31% | 45% |
| 3 | 49% | 67% | 83% |
| 5 | 67% | 84% | 95% |
| 10 | 89% | 98% | 100% |
| 15 | 96% | 100% | 100% |

L = 0,31 adalah rata-rata yang dilaporkan dari proyek-proyek yang mereka teliti, dan dari situ lahir pedoman terkenal: lima evaluator — atau lima peserta uji — menemukan sekitar 85 persen masalah.

Bentuk kurvanya yang penting: evaluator pertama menemukan paling banyak; setiap evaluator berikutnya sebagian besar menemukan **ulang** masalah yang sudah ditemukan. Hasil yang makin menurun ini adalah alasan untuk memakai beberapa evaluator yang bekerja singkat, bukan satu evaluator yang bekerja lama.

**Kenyataannya: masalah tidak sama mudahnya ditemukan**

Rumus itu memakai satu L untuk semua masalah. Program membuat 40 masalah tiruan: 15 mudah terlihat (L 0,5–0,8), 17 sedang (0,15–0,4), dan 8 tersembunyi (0,02–0,08). Rata-rata L-nya 0,36.

| Evaluator | Rumus (L rata-rata) | Simulasi | 8 masalah tersembunyi |
|---|---|---|---|
| 1 | 36% | 37% | 6% |
| 3 | 74% | 65% | 18% |
| 5 | **90%** | **77%** | 28% |
| 10 | 99% | 87% | 47% |
| 20 | 100% | 94% | 72% |

Dengan lima evaluator, rumus meramal 90 persen; simulasi menemukan 77 persen. Dan dari delapan masalah tersembunyi, lima evaluator rata-rata cuma menemukan 28 persen — sepuluh evaluator pun belum separuhnya.

Rumus terlalu optimis karena masalah yang mudah terlihat ditemukan hampir semua evaluator, sehingga "menarik" rata-rata L ke atas, sementara masalah yang sulit hampir tidak pernah ditemukan. **Lima evaluator adalah pedoman untuk masalah yang cukup mudah terlihat, bukan jaminan untuk semuanya.** Masalah yang tersembunyi — sering yang hanya muncul di alur tertentu atau bagi pengguna tertentu — butuh metode lain, terutama uji pengguna dengan tugas yang realistis.

**Menggabungkan temuan**

Tiga evaluator memeriksa aplikasi presensi kampus (tiruan). Temuan digabung, keparahan dirata-rata, lalu diurutkan:

| Rata-rata | Oleh | Masalah | Heuristik |
|---|---|---|---|
| 3,7 | 3/3 | Tidak ada tanda presensi tersimpan | Visibilitas status sistem |
| 3,5 | 2/3 | Tombol Hapus tanpa konfirmasi | Pencegahan kesalahan |
| 3,0 | 3/3 | Pesan galat "Error 0x1F" | Pulih dari kesalahan |
| 3,0 | 1/3 | Kode kelas harus diingat dari halaman lain | Mengenali, bukan mengingat |
| 2,0 | 2/3 | Istilah "sinkronisasi token" di layar utama | Kecocokan dengan dunia nyata |
| 1,5 | 2/3 | Ikon berbeda untuk aksi sama | Konsistensi dan standar |
| 1,0 | 2/3 | Warna latar terlalu ramai | Estetis dan minimalis |

Perhatikan baris keempat: keparahan 3 — masalah besar — tetapi cuma **satu** dari tiga evaluator yang menemukannya. Dengan dua evaluator, ada kemungkinan besar masalah itu tidak pernah tercatat. Itu gambaran kecil dari tabel simulasi di atas: masalah yang sulit ditemukan bukan berarti masalah yang ringan.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "def simulasi(i, ulang=2000):\n    total, tersembunyi = 0, 0\n    for _ in range(ulang):\n        # masalah ditemukan kalau SETIDAKNYA SATU dari i evaluator menemukannya\n        temu = [any(random.random() < L for _ in range(i)) for L in MASALAH]\n        total += sum(temu)\n        tersembunyi += sum(temu[32:])\n    return total / ulang / len(MASALAH), tersembunyi / ulang / 8\n\n# 5 evaluator: rumus 90%, simulasi 77%, tersembunyi 28%",
      penjelasan: `Simulasi yang menguji rumus Nielsen-Landauer dengan melepas satu anggapannya — dan menunjukkan seberapa besar anggapan itu menentukan hasilnya.

**Dari mana rumus 1 − (1 − L)^i.**

Satu evaluator **gagal** menemukan satu masalah dengan peluang 1 − L. Kalau evaluator bekerja sendiri-sendiri, peluang **semua** i evaluator gagal adalah (1 − L)^i. Masalah ditemukan kalau tidak semuanya gagal: 1 − (1 − L)^i.

Ini perhitungan peluang yang sama dengan "peluang setidaknya satu" di topik peluang Probabilitas dan Statistika. Dan anggapan "evaluator bekerja sendiri-sendiri" adalah alasan evaluator tidak boleh berdiskusi sebelum selesai: kalau mereka saling memengaruhi, temuannya tidak lagi saling bebas, dan evaluator tambahan memberi lebih sedikit.

**Anggapan yang dilepas: L sama untuk semua masalah.**

Rumus memakai satu L. Simulasi memberi setiap masalah L-nya sendiri — sebagian besar, sebagian sangat kecil. Lalu untuk setiap masalah, \`any(...)\` memeriksa apakah setidaknya satu dari i evaluator menemukannya.

**Kenapa rumus terlalu optimis.**

Fungsi 1 − (1 − L)^i **cekung** terhadap L: untuk L besar, tambahan L hampir tidak menambah apa-apa karena hasilnya sudah dekat 100 persen; untuk L kecil, setiap tambahan L sangat berarti.

Jadi masalah dengan L = 0,8 dan masalah dengan L = 0,05 tidak "saling menutupi" menjadi dua masalah dengan L = 0,425. Masalah yang mudah sudah hampir pasti ditemukan — ia tidak bisa menyumbang lebih dari 100 persen. Masalah yang sulit hampir pasti terlewat. Rata-ratanya lebih rendah dari yang diramal rumus dengan L rata-rata.

Secara matematis, ini ketidaksamaan Jensen: untuk fungsi cekung, rata-rata fungsinya lebih kecil dari fungsi rata-ratanya.

**Apa artinya untuk praktik.**

"Lima evaluator menemukan 85 persen masalah" adalah angka yang berguna sebagai pedoman **perencanaan** — ia menunjukkan bahwa tiga sampai lima evaluator memberi hasil yang baik untuk biayanya. Tetapi ia tidak boleh dipakai sebagai **klaim** bahwa 85 persen masalah sudah ditemukan.

Nielsen sendiri menganjurkan beberapa putaran kecil dengan perbaikan di antaranya, bukan satu putaran besar lalu berhenti. Dan menggabungkan metode — karena setiap metode menemukan jenis masalah yang berbeda.`
    },
    {
      bahasa: 'python',
      kode: "TEMUAN = [\n    # (masalah, heuristik, keparahan evaluator 1, 2, 3; None = tidak menemukan)\n    ('Tidak ada tanda presensi berhasil tersimpan', 0, [4, 3, 4]),\n    ('Tombol Hapus tanpa konfirmasi',               4, [4, None, 3]),\n    ('Kode kelas harus diingat dari halaman lain',  5, [None, None, 3]),\n]\nfor nama, h, nilai in TEMUAN:\n    ada = [v for v in nilai if v is not None]\n    baris.append((sum(ada) / len(ada), len(ada), nama, h))\nbaris.sort(key=lambda t: (-t[0], -t[1]))   # parah dulu, lalu yang banyak ditemukan",
      penjelasan: `Menggabungkan temuan beberapa evaluator menjadi satu daftar prioritas — dengan satu keputusan tentang nilai yang kosong.

**None, bukan nol.**

Evaluator yang tidak menemukan sebuah masalah dicatat \`None\`, dan nilai itu **dibuang** dari rata-rata. Kalau dicatat 0, artinya "evaluator ini menilai ini bukan masalah" — padahal ia cuma tidak melihatnya.

Perbedaannya besar. "Kode kelas harus diingat" dinilai 3 oleh satu-satunya evaluator yang menemukannya. Dengan None dibuang, rata-ratanya 3,0. Dengan None dianggap 0, rata-ratanya 1,0 — dan masalah besar itu turun ke dasar daftar, di bawah "warna latar terlalu ramai".

**Cara yang lebih baik: minta semua evaluator menilai semua masalah.**

Praktik yang dianjurkan Nielsen: setelah daftar gabungan disusun, **setiap** evaluator memberi keparahan untuk **setiap** masalah di daftar, termasuk yang tidak ia temukan sendiri. Menilai masalah yang sudah dijelaskan jauh lebih mudah daripada menemukannya, dan rata-rata dari beberapa penilai lebih bisa dipercaya daripada penilaian satu orang.

Program ini memakai cara yang lebih sederhana — rata-rata dari yang menemukan saja — supaya pengaruh "siapa yang menemukan" terlihat jelas.

**Kenapa diurutkan dua kunci.**

\`(-rata, -oleh)\`: yang lebih parah dulu; kalau sama parahnya, yang ditemukan lebih banyak evaluator dulu. Pesan galat "Error 0x1F" dan "kode kelas harus diingat" sama-sama 3,0, tetapi yang pertama ditemukan ketiga evaluator — lebih pasti nyata dan lebih pasti dialami banyak pengguna.

**Memetakan ke heuristik.**

Setiap temuan menyimpan nomor heuristiknya. Menghitung temuan per heuristik menunjukkan pola: kalau banyak temuan jatuh di "konsistensi dan standar", masalahnya mungkin bukan di satu layar, melainkan tidak adanya panduan gaya — dan perbaikannya pun di tingkat itu.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Evaluasi heuristik: berapa evaluator yang cukup?
# ============================================
import random

HEURISTIK = [
    "Visibilitas status sistem",
    "Kecocokan sistem dengan dunia nyata",
    "Kendali dan kebebasan pengguna",
    "Konsistensi dan standar",
    "Pencegahan kesalahan",
    "Mengenali, bukan mengingat",
    "Fleksibilitas dan efisiensi",
    "Desain estetis dan minimalis",
    "Bantu mengenali, mendiagnosis, pulih dari kesalahan",
    "Bantuan dan dokumentasi",
]

# --------------------------------------------
# 1. Rumus Nielsen-Landauer: masalah yang ditemukan i evaluator
# --------------------------------------------
print("--- bagian masalah yang ditemukan: 1 - (1 - L)^i ---")
print("  L = peluang satu evaluator menemukan satu masalah")
print()
print("  evaluator   L = 0.20   L = 0.31   L = 0.45")
for i in [1, 2, 3, 5, 8, 10, 15]:
    print("  " + format(i, "<10") + "".join(format(1 - (1 - L) ** i, ">11.0%") for L in [0.20, 0.31, 0.45]))
print()
print("  Evaluator pertama menemukan paling banyak. Setiap evaluator")
print("  berikutnya sebagian besar menemukan ulang masalah yang sama.")

# --------------------------------------------
# 2. Kenyataannya: masalah tidak sama mudahnya ditemukan
# --------------------------------------------
random.seed(4)
MASALAH = []
for k in range(40):
    if k < 15:
        L = random.uniform(0.5, 0.8)       # mudah terlihat
    elif k < 32:
        L = random.uniform(0.15, 0.4)      # sedang
    else:
        L = random.uniform(0.02, 0.08)     # tersembunyi
    MASALAH.append(L)
rata_L = sum(MASALAH) / len(MASALAH)

def simulasi(i, ulang=2000):
    total, tersembunyi = 0, 0
    for _ in range(ulang):
        temu = [any(random.random() < L for _ in range(i)) for L in MASALAH]
        total += sum(temu)
        tersembunyi += sum(temu[32:])
    return total / ulang / len(MASALAH), tersembunyi / ulang / 8

print("\n--- 40 masalah tiruan: 15 mudah, 17 sedang, 8 tersembunyi ---")
print("  rata-rata L = " + format(rata_L, ".2f"))
print()
print("  evaluator   rumus (L rata)   simulasi   8 tersembunyi")
for i in [1, 3, 5, 10, 20]:
    ditemukan, sembunyi = simulasi(i)
    print("  " + format(i, "<10") + format(1 - (1 - rata_L) ** i, ">14.0%")
          + format(ditemukan, ">11.0%") + format(sembunyi, ">15.0%"))
print()
print("  Rumus memakai satu L untuk semua masalah dan terlalu optimis.")
print("  Masalah tersembunyi tetap sebagian besar lolos bahkan dengan")
print("  sepuluh evaluator -- 'lima evaluator cukup' adalah pedoman")
print("  untuk masalah yang cukup mudah terlihat, bukan jaminan.")

# --------------------------------------------
# 3. Menggabungkan temuan dan tingkat keparahan
# --------------------------------------------
print("\n--- menggabungkan temuan 3 evaluator (aplikasi presensi, tiruan) ---")
TEMUAN = [
    # (masalah, heuristik, keparahan dari evaluator 1, 2, 3; None = tidak menemukan)
    ("Tidak ada tanda presensi berhasil tersimpan", 0, [4, 3, 4]),
    ("Tombol 'Hapus' tanpa konfirmasi", 4, [4, None, 3]),
    ("Istilah 'sinkronisasi token' di layar utama", 1, [2, 2, None]),
    ("Ikon berbeda untuk aksi sama di dua halaman", 3, [None, 2, 1]),
    ("Pesan galat 'Error 0x1F'", 8, [3, 3, 3]),
    ("Kode kelas harus diingat dari halaman lain", 5, [None, None, 3]),
    ("Warna latar terlalu ramai", 7, [1, None, 1]),
]
print("  (keparahan 0-4: 0 bukan masalah ... 4 bencana usability)")
print()
baris = []
for nama, h, nilai in TEMUAN:
    ada = [v for v in nilai if v is not None]
    baris.append((sum(ada) / len(ada), len(ada), nama, h))
baris.sort(key=lambda t: (-t[0], -t[1]))
print("  rata  oleh  masalah")
for rata, n, nama, h in baris:
    print("  " + format(rata, "4.1f") + format(str(n) + "/3", ">6") + "  " + nama)
    print("               -> " + HEURISTIK[h])
print()
print("  Masalah dengan rata-rata keparahan tertinggi diperbaiki")
print("  dulu. Perhatikan 'kode kelas harus diingat': cuma SATU")
print("  evaluator yang menemukannya, dengan keparahan 3. Tanpa")
print("  evaluator ketiga, masalah itu tidak pernah tercatat.")` },
  output: `--- bagian masalah yang ditemukan: 1 - (1 - L)^i ---
  L = peluang satu evaluator menemukan satu masalah

  evaluator   L = 0.20   L = 0.31   L = 0.45
  1                 20%        31%        45%
  2                 36%        52%        70%
  3                 49%        67%        83%
  5                 67%        84%        95%
  8                 83%        95%        99%
  10                89%        98%       100%
  15                96%       100%       100%

  Evaluator pertama menemukan paling banyak. Setiap evaluator
  berikutnya sebagian besar menemukan ulang masalah yang sama.

--- 40 masalah tiruan: 15 mudah, 17 sedang, 8 tersembunyi ---
  rata-rata L = 0.36

  evaluator   rumus (L rata)   simulasi   8 tersembunyi
  1                    36%        37%             6%
  3                    74%        65%            18%
  5                    90%        77%            28%
  10                   99%        87%            47%
  20                  100%        94%            72%

  Rumus memakai satu L untuk semua masalah dan terlalu optimis.
  Masalah tersembunyi tetap sebagian besar lolos bahkan dengan
  sepuluh evaluator -- 'lima evaluator cukup' adalah pedoman
  untuk masalah yang cukup mudah terlihat, bukan jaminan.

--- menggabungkan temuan 3 evaluator (aplikasi presensi, tiruan) ---
  (keparahan 0-4: 0 bukan masalah ... 4 bencana usability)

  rata  oleh  masalah
   3.7   3/3  Tidak ada tanda presensi berhasil tersimpan
               -> Visibilitas status sistem
   3.5   2/3  Tombol 'Hapus' tanpa konfirmasi
               -> Pencegahan kesalahan
   3.0   3/3  Pesan galat 'Error 0x1F'
               -> Bantu mengenali, mendiagnosis, pulih dari kesalahan
   3.0   1/3  Kode kelas harus diingat dari halaman lain
               -> Mengenali, bukan mengingat
   2.0   2/3  Istilah 'sinkronisasi token' di layar utama
               -> Kecocokan sistem dengan dunia nyata
   1.5   2/3  Ikon berbeda untuk aksi sama di dua halaman
               -> Konsistensi dan standar
   1.0   2/3  Warna latar terlalu ramai
               -> Desain estetis dan minimalis

  Masalah dengan rata-rata keparahan tertinggi diperbaiki
  dulu. Perhatikan 'kode kelas harus diingat': cuma SATU
  evaluator yang menemukannya, dengan keparahan 3. Tanpa
  evaluator ketiga, masalah itu tidak pernah tercatat.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Rumus bagian ditemukan untuk i evaluator', waktu: 'O(1)', memori: 'O(1)' },
      { operasi: 'Simulasi: u ulangan, i evaluator, m masalah', waktu: 'O(u · i · m)', memori: 'O(m)' },
      { operasi: 'Menggabungkan t temuan dari e evaluator', waktu: 'O(t · e + t log t)', memori: 'O(t)' },
      { operasi: 'Biaya evaluasi (manusia)', waktu: '1–2 jam per evaluator', memori: 'tanpa pengguna' }
    ],
    intuisi: `Seperti KLM, biaya komputasinya tidak penting; yang penting biaya manusianya. Evaluasi heuristik butuh satu sampai dua jam per evaluator, ditambah waktu menggabungkan — jauh lebih murah dari uji pengguna.

Yang menentukan efektivitas biaya adalah bentuk kurva di tabel konsep: setiap evaluator tambahan menambah temuan baru lebih sedikit dari yang sebelumnya. Sampai titik tertentu, uang dan waktu lebih baik dipakai untuk putaran evaluasi berikutnya setelah perbaikan, atau untuk metode yang berbeda, daripada untuk evaluator keenam dan ketujuh di putaran yang sama.`
  },

  proyek: [
    {
      nama: 'Redesign dashboard LPSE sebuah kabupaten (proyek IMK kelompok)',
      isi: `Proyek ini langsung melakukan uji pengguna tanpa evaluasi heuristik. Masukan respondennya tetap bisa dipetakan ke heuristik Nielsen, dan pemetaan itu menunjukkan apa yang sebenarnya bisa ditemukan lebih awal:

- Tombol **Kembali** di halaman detail kurang menonjol: *user control and freedom*, ditambah *visibility*.
- Usulan **bookmark** paket yang ingin dipantau: *recognition rather than recall*, karena tanpa itu warga harus mengingat nama paketnya sendiri.
- Usulan **filter rentang anggaran**: *flexibility and efficiency of use*.

Langkah lanjutan: sebelum uji berikutnya, 3 sampai 5 anggota memeriksa prototipe terhadap kesepuluh heuristik secara terpisah, menggabungkan temuan, lalu memberi tingkat keparahan. Satu heuristik yang layak diperiksa khusus untuk situs pengadaan adalah *match between system and the real world*: istilah teknis pengadaan seperti pagu atau HPS perlu penjelasan singkat bagi warga awam.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menulis temuan tanpa lokasi dan akibat, misalnya "navigasi membingungkan".',
      kenapa: 'Temuan yang tidak spesifik tidak bisa diperbaiki dan tidak bisa digabung dengan temuan evaluator lain, karena tidak jelas apakah dua evaluator membicarakan masalah yang sama.',
      benar: 'Tulis apa masalahnya, di layar mana, heuristik mana yang dilanggar, dan apa akibatnya bagi pengguna.'
    },
    {
      salah: 'Membiarkan evaluator berdiskusi sebelum semuanya selesai.',
      kenapa: 'Evaluator saling memengaruhi dan cenderung mencari masalah yang sama, sehingga keuntungan memakai banyak evaluator — masing-masing menemukan hal berbeda — berkurang.',
      benar: 'Minta setiap evaluator bekerja sendiri, lalu gabungkan dan diskusikan setelah semua daftar selesai.'
    },
    {
      salah: 'Menganggap lima evaluator sudah menemukan 85 persen masalah.',
      kenapa: 'Angka itu dari rumus yang menganggap semua masalah sama mudahnya ditemukan. Dengan masalah yang kemudahannya bervariasi, simulasi di topik ini menemukan 77 persen, dan masalah tersembunyi cuma 28 persen.',
      benar: 'Pakai angka itu sebagai pedoman perencanaan, bukan sebagai klaim, dan lengkapi dengan uji pengguna.'
    },
    {
      salah: 'Menghitung evaluator yang tidak menemukan masalah sebagai nilai keparahan nol.',
      kenapa: 'Tidak menemukan tidak sama dengan menilai bukan masalah. Masalah besar yang cuma ditemukan satu evaluator akan turun ke dasar daftar prioritas.',
      benar: 'Buang nilai kosong dari rata-rata, atau lebih baik, minta semua evaluator menilai semua masalah di daftar gabungan.'
    },
    {
      salah: 'Mengganti uji pengguna sepenuhnya dengan evaluasi heuristik.',
      kenapa: 'Evaluator bukan pengguna sungguhan. Mereka menemukan pelanggaran prinsip dengan baik, tetapi melewatkan masalah yang hanya muncul saat orang dengan tujuan dan pengetahuan tertentu mencoba menyelesaikan tugas nyata.',
      benar: 'Pakai evaluasi heuristik untuk menyaring masalah yang jelas lebih dulu, lalu uji pengguna untuk sisanya.'
    },
    {
      salah: 'Memakai satu evaluator yang bekerja lebih lama sebagai ganti beberapa evaluator.',
      kenapa: 'Setiap orang punya titik buta yang sama sepanjang waktu. Evaluator yang berbeda menemukan masalah yang berbeda, dan itu yang membuat kurva penemuan naik.',
      benar: 'Pakai tiga sampai lima evaluator yang masing-masing bekerja singkat.'
    }
  ],

  analogi: `Bayangkan kamu mencari **salah ketik** di laporan tugas akhir sepanjang lima puluh halaman.

**Satu pembaca.** Kamu sendiri membaca ulang, dan menemukan sepertiga salah ketiknya. Membaca untuk kedua kalinya hampir tidak membantu — mata yang sama melewatkan hal yang sama, karena kamu sudah tahu apa yang ingin kamu tulis.

**Beberapa pembaca.** Kamu memberikan laporan kepada tiga teman, dan meminta mereka membaca **sendiri-sendiri**. Masing-masing menemukan sekitar sepertiga — tetapi sepertiga yang **berbeda**. Gabungan ketiganya menemukan jauh lebih banyak dari siapa pun sendirian.

**Makin sedikit gunanya.** Teman keempat dan kelima masih menemukan beberapa hal baru, tetapi sebagian besar yang mereka tandai sudah ditemukan tiga teman pertama. Teman kesepuluh hampir tidak menambah apa-apa.

**Salah ketik yang tersembunyi.** Tetapi ada jenis kesalahan yang hampir tidak pernah ditemukan: angka di tabel yang tidak cocok dengan angka di teks, atau nama variabel yang berbeda di bab tiga dan bab lima. Pembaca yang mencari salah ketik tidak melihatnya — mereka tidak membandingkan halaman. Sepuluh pembaca pun akan melewatkannya. Untuk kesalahan seperti itu, butuh cara lain: misalnya meminta dosen pembimbing menguji, atau menjalankan ulang perhitungannya.

**Keparahan.** Ketika semua temuan digabung, kamu tidak memperbaikinya sesuai urutan halaman. Salah ketik di judul bab lebih penting dari salah ketik di catatan kaki. Salah angka di hasil penelitian lebih penting dari keduanya — meskipun cuma satu teman yang menemukannya.`,

  latihan: [
    'Pilih satu aplikasi yang kamu pakai setiap hari, lalu temukan satu contoh pelanggaran untuk lima heuristik Nielsen yang berbeda.',
    'Tulis ulang temuan "tampilan membingungkan" menjadi temuan yang spesifik: lokasi, heuristik, dan akibatnya.',
    'Hitung dengan rumus berapa evaluator yang dibutuhkan supaya bagian ditemukan mencapai 90 persen untuk L = 0,25.',
    'Ubah simulasi supaya 20 dari 40 masalah tersembunyi, lalu bandingkan hasil 5 evaluator dengan rumus.',
    'Jelaskan dengan kata-katamu sendiri kenapa rumus dengan L rata-rata terlalu optimis ketika L bervariasi.',
    'Lakukan evaluasi heuristik bersama dua teman pada satu halaman situs kampus, masing-masing sendiri-sendiri, lalu gabungkan temuannya.',
    'Minta setiap evaluator menilai keparahan semua masalah di daftar gabungan, lalu bandingkan urutannya dengan urutan dari yang menemukan saja.',
    'Hitung banyaknya temuan per heuristik dari evaluasi kelompokmu, lalu jelaskan pola yang terlihat.',
    'Jelaskan kenapa masalah yang cuma ditemukan satu evaluator bisa jadi masalah yang paling parah.',
    'Rancang rencana evaluasi untuk projek IMK-mu yang menggabungkan evaluasi heuristik, KLM, dan uji pengguna dengan SUS, lengkap dengan urutannya.'
  ],
  kunci: [
    {
      petunjuk: 'Buka aplikasinya, kerjakan satu tugas biasa, dan catat setiap kali kamu berhenti untuk berpikir.',
      jawab: `Contoh untuk sebuah aplikasi belanja (temuanmu akan berbeda):

| Heuristik | Pelanggaran |
|---|---|
| Visibilitas status | setelah menekan "Tambah", tidak ada tanda barangnya masuk keranjang |
| Kendali pengguna | iklan layar penuh, tombol tutupnya baru muncul setelah 5 detik |
| Konsistensi | tombol "Lanjut" di kanan pada satu layar, di kiri pada layar berikutnya |
| Pencegahan kesalahan | alamat lama terpilih otomatis tanpa diperlihatkan lagi sebelum membayar |
| Pulih dari kesalahan | "Terjadi kesalahan. Coba lagi." tanpa sebab |

Tulis juga **di layar mana** dan **apa akibatnya**. Tanpa itu, temuannya tidak bisa diperbaiki orang lain.`
    },
    {
      petunjuk: 'Bagian mana, melanggar apa, dan siapa yang dirugikan dengan cara apa?',
      jawab: `**Sebelum:** "Tampilan membingungkan."

**Sesudah:**

- **Lokasi:** halaman Pembayaran, dua tombol di bagian bawah
- **Masalah:** tombol "Bayar" dan "Batal" berwarna, berukuran, dan berbentuk sama, dengan jarak 4 piksel
- **Heuristik:** pencegahan kesalahan
- **Akibat:** pengguna yang terburu-buru menekan Batal, lalu harus mengisi alamat dari awal
- **Keparahan:** 3 dari 4
- **Usulan:** "Bayar" menjadi tombol penuh warna. "Batal" menjadi tautan teks, dan isian alamatnya tetap disimpan

Ujinya: bisakah orang lain yang membacanya langsung tahu apa yang harus diubah, tanpa bertanya kepadamu?`
    },
    {
      petunjuk: 'Selesaikan 1 − (1 − 0,25)ⁱ ≥ 0,90 dengan logaritma.',
      jawab: `0,75ⁱ ≤ 0,10, jadi i ≥ ln 0,10 / ln 0,75 = (−2,303) / (−0,288) = **8,004**

Dibulatkan ke atas menjadi **9 evaluator**.`,
      bahasa: 'python',
      kode: `from math import ceil, log

L = 0.25
print("i minimal:", round(log(0.10) / log(1 - L), 3), "->", ceil(log(0.10) / log(1 - L)))
for i in (5, 8, 9):
    print(i, f"evaluator: {1 - (1 - L) ** i:.3%}")`,
      keluaran: `i minimal: 8.004 -> 9
5 evaluator: 76.270%
8 evaluator: 89.989%
9 evaluator: 92.492%`,
      catatan: `Delapan orang hampir tepat 90 persen, tetapi kurang sedikit. Dalam praktik, delapan sudah cukup: nilai L-nya sendiri hanya perkiraan, jadi selisih sekecil itu tidak berarti.

Menurut hitungan yang sama, lima orang menemukan sekitar tiga perempatnya.`
    },
    {
      petunjuk: 'Ganti batas kelompoknya: 10 mudah, 10 sedang, 20 tersembunyi.',
      bahasa: 'python',
      kode: `import random

random.seed(4)
L = ([random.uniform(0.5, 0.8) for _ in range(10)] + [random.uniform(0.15, 0.4) for _ in range(10)]
     + [random.uniform(0.02, 0.08) for _ in range(20)])
rata = sum(L) / 40

def simulasi(i, ulang=3000):
    temu = [[any(random.random() < p for _ in range(i)) for p in L] for _ in range(ulang)]
    return sum(map(sum, temu)) / ulang / 40, sum(sum(t[20:]) for t in temu) / ulang / 20

print(f"rata-rata L = {rata:.2f}")
for i in (1, 5, 10, 20):
    semua, sembunyi = simulasi(i)
    print(f"{i:>2} evaluator: rumus {1 - (1 - rata) ** i:.0%}, simulasi {semua:.0%}, tersembunyi {sembunyi:.0%}")`,
      keluaran: `rata-rata L = 0.25
 1 evaluator: rumus 25%, simulasi 25%, tersembunyi 6%
 5 evaluator: rumus 76%, simulasi 56%, tersembunyi 25%
10 evaluator: rumus 94%, simulasi 70%, tersembunyi 43%
20 evaluator: rumus 100%, simulasi 83%, tersembunyi 67%`,
      catatan: `Dengan 5 evaluator, rumusnya meleset lebih jauh daripada di contoh. Makin banyak masalah yang tersembunyi, makin menyesatkan angkanya.

Kamu tidak pernah tahu berapa banyak yang tersembunyi, karena yang tidak ditemukan tidak tercatat. Jadi jangan menulis "85% masalah sudah ditemukan" di laporanmu.`
    },
    {
      petunjuk: 'Ambil dua masalah saja: satu yang pasti terlihat, satu yang mustahil terlihat.',
      jawab: `Bayangkan dua masalah. Yang pertama selalu ditemukan (L = 1), yang kedua tidak pernah (L = 0). Rata-rata L-nya 0,5.

**Menurut rumus**, lima evaluator menemukan 1 − 0,5⁵ = **97 persen**.

**Kenyataannya**, berapa pun evaluatornya, yang ditemukan tepat **50 persen**.

Yang mudah tidak bisa "lebih ditemukan" dari sekali. Kelebihan peluangnya terbuang. Yang sulit tetap sulit. Rata-rata mencampur keduanya, seolah-olah kelebihan yang satu bisa dipinjamkan ke yang lain.

Selama L-nya tidak seragam, hasil sebenarnya **selalu** di bawah ramalan rumusnya.`
    },
    {
      petunjuk: 'Kerjakan terpisah dulu tanpa saling melihat. Baru sesudah itu bandingkan.',
      jawab: `**Urutannya:**

1. sepakati halamannya, tugasnya ("cari jadwal ujian"), dan daftar heuristiknya
2. masing-masing memeriksa **sendiri** selama 30 menit, minimal dua putaran
3. tulis setiap temuan di satu baris: lokasi, heuristik, akibat
4. kumpulkan, lalu gabungkan yang sama

Contoh hasil gabungannya:

| Masalah | Ditemukan oleh |
|---|---|
| Jadwal hanya tersedia sebagai PDF yang diputar 90 derajat | A, B, C |
| Tautan "Klik di sini" muncul enam kali | A, C |
| Menu tertutup saat kursor bergerak miring | B |

**Kenapa sendiri-sendiri dulu:** kalau bersama, orang pertama yang berbicara menentukan apa yang dilihat yang lain.

Kalau hampir tidak ada temuan yang sama, itu juga informasi: masalahnya masih banyak yang belum ditemukan.`
    },
    {
      petunjuk: 'Beri nilai 0 sampai 4 untuk semua masalah, termasuk yang tidak kamu temukan sendiri.',
      jawab: `| Masalah | A | B | C | Rata-rata semua | Rata-rata penemunya |
|---|---|---|---|---|---|
| PDF terputar | 3 | 3 | 4 | 3,3 | 3,3 (A, B, C) |
| "Klik di sini" | 2 | 1 | 2 | 1,7 | 2,0 (A, C) |
| Menu tertutup sendiri | 3 | 4 | 3 | 3,3 | **4,0** (B) |

Kalau hanya penemunya yang menilai, menu berada di urutan **pertama**. Setelah semua menilai, ia setara dengan PDF.

**Kenapa berbeda:** penemu cenderung menilai temuannya lebih parah. Dan rata-rata dari satu orang mudah meleset.

**Kenapa semua harus menilai:** orang yang tidak menemukannya tetap bisa menilai seberapa parah kalau sudah ditunjukkan. "Tidak menemukan" bukan berarti "tidak parah".

Penilaian dilakukan **sebelum** berdiskusi. Kalau selisihnya 2 atau lebih, bicarakan sebabnya.`
    },
    {
      petunjuk: 'Hitung lalu urutkan. Tanyakan: apakah polanya milik aplikasinya, atau milik penilainya?',
      jawab: `Contoh dari 14 temuan:

| Heuristik | Temuan |
|---|---|
| Kecocokan dengan dunia nyata | 5 |
| Konsistensi | 4 |
| Visibilitas status | 3 |
| Pulih dari kesalahan | 2 |
| Enam lainnya | 0 |

**Pola yang terbaca:** situsnya memakai istilah bagian administrasi, bukan istilah mahasiswa. Lima temuan itu punya **satu sebab**, jadi perbaikannya juga satu: tulis ulang nama-nama menunya bersama mahasiswa.

**Hati-hati dengan angka nol.** "Fleksibilitas: 0" mungkin berarti tidak ada masalah, atau tidak ada yang memeriksanya. Halaman yang jarang memunculkan galat juga akan punya sedikit temuan tentang pesan galat.`
    },
    {
      petunjuk: 'Masalah yang paling parah sering hanya muncul di jalan yang jarang dilewati.',
      jawab: `Banyaknya penemu mengukur seberapa **mudah terlihat** sebuah masalah, bukan seberapa **merugikan**.

**Contoh:** warna tombol yang tidak seragam dilihat semua orang, dan hampir tidak merugikan siapa pun. Data keranjang yang hilang kalau pembayaran dibatalkan hanya ditemukan evaluator yang kebetulan membatalkan pembayaran, dan setiap kejadiannya bisa menghilangkan satu penjualan.

Yang tersembunyi biasanya butuh **keadaan khusus**: sinyal putus, data kosong, nama yang sangat panjang, atau dua orang menekan bersamaan. Justru keadaan khusus seperti itu yang jarang diuji pembuatnya.

Karena itu keparahan dinilai terpisah: seberapa sering, seberapa berat akibatnya, dan apakah orang bisa pulih sendiri.`
    },
    {
      petunjuk: 'Yang murah dan tidak butuh pengguna didahulukan. Yang memakai pengguna dilakukan setelah masalah yang jelas dibereskan.',
      jawab: `| Minggu | Kegiatan | Menghasilkan |
|---|---|---|
| 1 | **KLM** pada sketsa dua rancangan untuk tugas yang paling sering | pilihan rancangan, beserta angkanya |
| 2 | **Evaluasi heuristik** purwarupa oleh 3 sampai 5 teman, terpisah | daftar masalah dengan keparahan |
| 3 | Perbaiki semua yang bernilai 3 dan 4 | purwarupa kedua |
| 4 | **Uji pengguna** dengan 5 orang: 4 tugas, sambil berpikir keras | tugas yang gagal, waktu, tempat mereka berhenti |
| 4 | **SUS**, langsung setelah tugasnya selesai | skor, dibandingkan dengan 68 |
| 5 | Perbaiki, lalu ulangi dengan orang yang **berbeda** | bukti bahwa perbaikannya berhasil |

**Kenapa urutannya begini:** pengguna sulit dicari. Jangan menghabiskan mereka untuk menemukan hal yang bisa ditemukan temanmu.

SUS diberikan setelah tugas, bukan sebelumnya. Dan lima orang terlalu sedikit untuk skor SUS yang teliti. Laporkan sebagai petunjuk, atau kumpulkan setidaknya 12 orang.`
    }
  ]
});

TOPICS.push({
  id: 'imk-gestalt-persona',
  judul: 'Gestalt, Persona & Ergonomi',
  kategori: 'imk',
  tag: [
    'Gestalt',
    'proximity',
    'similarity',
    'persona',
    'ergonomi',
    'Hukum Fitts',
    'Hukum Hick',
    'zona jempol',
    'target sentuh'
  ],
  ringkas: 'Bagaimana mata mengelompokkan, bagaimana jari menjangkau, dan untuk siapa sebenarnya kita merancang.',
  fungsi: `**Merancang berdasarkan manusia yang sebenarnya: matanya, tangannya, dan kebutuhannya.**

- **Gestalt** menjelaskan kenapa dua layar dengan isi sama bisa terasa rapi atau berantakan.
- **Persona** menjaga tim tetap merancang untuk pengguna, bukan untuk dirinya sendiri.
- **Ergonomi** memastikan orang bisa memakainya tanpa salah pencet dan tanpa pegal.

Terpakai di:

- **Formulir** — label yang dekat dengan kolomnya tidak pernah membingungkan
- **Aplikasi ponsel** — tombol utama ditaruh di jangkauan jempol
- **Rapat desain** — "Bu Sari tidak akan mengerti istilah ini" lebih kuat daripada "menurutku"
- **Ruang kerja** — tinggi layar, kursi, dan jeda istirahat`,
  feynman: {
    inti: `**Gestalt**: lihat langit malam. Bintang-bintangnya acak, tetapi matamu langsung membuat **rasi**. Otak tidak tahan melihat titik-titik terpisah, jadi ia menyambungkannya sendiri. Desainer yang baik mengatur titiknya supaya otak menyambungkan yang **benar**.

**Persona**: kalau membeli kado untuk "orang", kamu bingung. Kalau membeli kado untuk "Bu Sari, 52 tahun, suka berkebun, matanya mulai rabun", kamu langsung tahu.

**Ergonomi**: gagang pintu yang terlalu tinggi bukan salah orang yang pendek.`,
    istilah: [
      {
        awam: 'yang berdekatan dianggap satu kelompok',
        teknis: 'proximity'
      },
      {
        awam: 'yang mirip dianggap sejenis',
        teknis: 'similarity'
      },
      {
        awam: 'melengkapi gambar yang terputus',
        teknis: 'closure'
      },
      {
        awam: 'tokoh yang mewakili sekelompok pengguna',
        teknis: 'persona'
      },
      {
        awam: 'tombol besar dan dekat lebih cepat dicapai',
        teknis: 'Hukum Fitts'
      },
      {
        awam: 'makin banyak pilihan makin lama memilih',
        teknis: 'Hukum Hick'
      }
    ],
    uji: [
      'Prinsip mana yang dilanggar kalau jarak label ke kolom atas sama dengan ke kolom bawah?',
      'Apa beda persona dan target pasar?',
      'Kenapa tombol hapus sebaiknya tidak ditaruh tepat di sebelah tombol simpan?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa mengkritik sebuah layar dengan menyebut prinsipnya, dan menyusun persona dari data sungguhan.',
    alat: [
      'Tangkapan layar aplikasi yang sering kamu pakai',
      'Hasil wawancara atau kuesioner',
      'Penggaris atau DevTools'
    ],
    langkah: [
      {
        judul: 'Kaburkan layarnya',
        isi: 'Pasang efek kabur pada tangkapan layar, atau pandang sambil menyipitkan mata. Kelompok yang masih terlihat adalah kelompok yang dilihat pengguna.'
      },
      {
        judul: 'Sebutkan prinsipnya',
        isi: 'Untuk setiap kelompok, tulis kenapa ia terlihat menyatu: dekat, mirip, atau dalam satu kotak?'
      },
      {
        judul: 'Ukur jaraknya',
        isi: 'Jarak **di dalam** kelompok harus jelas lebih kecil daripada jarak **antar**kelompok. Pegangan awal: separuhnya.'
      },
      {
        judul: 'Kumpulkan data pengguna',
        isi: 'Wawancara minimal lima orang. Catat tujuan, kebiasaan, dan hambatannya, bukan warna kesukaannya.'
      },
      {
        judul: 'Tulis satu sampai tiga persona',
        isi: 'Setiap kalimat harus bisa ditunjuk asalnya dari data. Kalau tidak bisa, hapus.'
      },
      {
        judul: 'Uji dengan jempol',
        isi: 'Pegang ponsel dengan satu tangan. Tombol apa yang tidak terjangkau tanpa menggeser genggaman?'
      }
    ],
    cek: [
      'Kelompok di layar kabur sesuai dengan maksudmu',
      'Setiap sifat di persona punya sumber data',
      'Tombol sentuh minimal 44 sampai 48 satuan, dan ada jarak di antaranya'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',
  konsep: `**Prinsip Gestalt**

| Prinsip | Bunyinya | Contoh di layar |
|---|---|---|
| Proximity | yang dekat dianggap satu | label menempel ke kolomnya |
| Similarity | yang mirip dianggap sejenis | semua tautan berwarna sama |
| Common region | yang satu kotak dianggap satu | kartu |
| Continuity | mata mengikuti garis | teks rata kiri |
| Closure | otak melengkapi yang terputus | ikon dari garis putus-putus |
| Figure-ground | ada depan dan latar | dialog dengan latar digelapkan |
| Common fate | yang bergerak bersama dianggap satu | baris yang ikut tergeser |

Proximity umumnya cukup kuat untuk menggantikan garis dan kotak. Sebelum menambah garis pemisah, coba tambah jarak.

**Persona**

Isinya: nama dan foto rekaan, peran, tujuan, kebiasaan, hambatan, dan satu kutipan yang mewakili. Yang paling penting adalah **tujuan** dan **hambatan**.

| | Target pasar | Persona |
|---|---|---|
| Contoh | wanita 25 sampai 40 tahun | Rina, membuka aplikasi sambil menggendong anak |
| Dipakai untuk | menjual | merancang |

Persona yang dikarang tanpa data hanya memindahkan prasangka tim ke wajah rekaan. Kalau datanya belum ada, sebut itu **proto-persona** dan segera uji.

**Hukum yang bisa dihitung**

- **Fitts**: waktu = a + b × log₂(jarak / lebar + 1). Tombol besar dan dekat lebih cepat dicapai. Tepi layar istimewa bagi tetikus, karena kursor berhenti di sana.
- **Hick**: waktu = b × log₂(pilihan + 1). Berlaku untuk pilihan yang setara. Tidak berlaku untuk daftar yang sudah urut abjad. Memecah menu menjadi dua tingkat juga tidak otomatis lebih cepat: di contoh kode, 12 pilihan sekaligus malah menang tipis. Menu bertingkat baru menolong kalau nama kelompoknya jelas.

**Ergonomi**

| Hal | Pegangan |
|---|---|
| Target sentuh | iOS 44 × 44 pt, Android 48 × 48 dp |
| Batas minimal WCAG 2.2 (AA) | 24 × 24 piksel CSS, dengan pengecualian |
| Layar monitor | sejauh lengan, tepi atas setinggi mata |
| Siku dan lutut | kira-kira 90 derajat |
| Mata | setiap 20 menit, lihat benda sejauh 6 meter selama 20 detik |

Banyak orang memegang ponsel dengan satu tangan. Sudut atas paling sulit dijangkau, sedangkan bagian tengah bawah paling mudah. Karena itu navigasi utama banyak aplikasi berada di bawah.`,
  logicSyntax: [
    {
      bahasa: 'css',
      kode: 'label { display: block; margin-top: 24px; margin-bottom: 6px; }',
      penjelasan: `Satu baris ini adalah proximity yang ditulis dengan CSS.

Jarak ke kolom miliknya 6 piksel. Jarak ke kolom sebelumnya 24 piksel. Mata langsung tahu label ini milik siapa tanpa membaca apa pun.

Kesalahan yang paling umum adalah \`margin: 12px 0\`. Jaraknya sama ke atas dan ke bawah, sehingga label melayang di tengah, dan pengguna harus berpikir.`
    },
    {
      bahasa: 'python',
      kode: `import math

def fitts(jarak, lebar, a=0.1, b=0.15):
    return round(a + b * math.log2(jarak / lebar + 1), 2)

print("tombol 24:", fitts(400, 24), "detik")
print("tombol 48:", fitts(400, 48), "detik")
print("tombol 96:", fitts(400, 96), "detik")`,
      penjelasan: `Setiap kali lebarnya digandakan, waktunya berkurang dengan jumlah yang **hampir sama**, bukan menjadi separuh. Itu sifat logaritma: perbaikan terbesar justru datang dari menghilangkan tombol yang terlalu kecil. Membesarkan yang sudah besar hampir tidak terasa.

Angka \`a\` dan \`b\` di sini hanya contoh. Nilainya berbeda untuk tetikus, jari, dan pena, dan didapat dari percobaan.`
    }
  ],
  kode: {
    python: String.raw`import math

# ---------- 1. Proximity: bagaimana mata mengelompokkan ----------
def kelompok(posisi, faktor=1.5):
    """Celah yang jauh lebih besar dari celah terkecil dianggap batas kelompok."""
    celah = [b[1] - a[1] for a, b in zip(posisi, posisi[1:])]
    batas = min(celah) * faktor
    hasil = [[posisi[0][0]]]
    for (nama, _), c in zip(posisi[1:], celah):
        if c > batas:
            hasil.append([])
        hasil[-1].append(nama)
    return hasil

def formulir(label_ke_kolom, antar_isian):
    y, isi = 0, []
    for nama in ("Nama", "Email"):
        isi.append(("label " + nama, y))
        y += label_ke_kolom
        isi.append(("kolom " + nama, y))
        y += antar_isian
    return isi

print("== Jarak sama rata (30 dan 30) ==")
print(kelompok(formulir(30, 30)))
print("== Label didekatkan (24 dan 60) ==")
print(kelompok(formulir(24, 60)))

# ---------- 2. Hukum Hick: menu 12 pilihan ----------
hick = lambda n, b=0.2: b * math.log2(n + 1)
print("\n== Hukum Hick (b = 0,2 contoh) ==")
print("12 pilihan sekaligus   : %.2f detik" % hick(12))
print("3 kelompok lalu 4 pilih: %.2f detik" % (hick(3) + hick(4)))

# ---------- 3. Target sentuh dalam milimeter ----------
print("\n== Ukuran di layar sungguhan ==")
for dp in (24, 32, 48):
    print("%2d dp = %.1f mm" % (dp, dp / 160 * 25.4))

# ---------- 4. Persona: setiap sifat harus punya asal ----------
jawaban = [("P1", "tujuan", "cari cepat"), ("P2", "tujuan", "cari cepat"), ("P3", "tujuan", "unduh dokumen"),
           ("P4", "tujuan", "cari cepat"), ("P1", "hambatan", "istilah sulit"),
           ("P3", "hambatan", "istilah sulit"), ("P5", "hambatan", "huruf kecil")]
print("\n== Persona dari 5 wawancara (contoh) ==")
for sisi in ("tujuan", "hambatan"):
    hitung = {}
    for orang, s, isi in jawaban:
        if s == sisi:
            hitung.setdefault(isi, []).append(orang)
    for isi, siapa in sorted(hitung.items(), key=lambda x: -len(x[1])):
        cap = "masuk persona" if len(siapa) >= 2 else "catat dulu, baru satu orang"
        print("%-9s %-14s %s -> %s" % (sisi, isi, ",".join(siapa), cap))
rekaan = "suka warna biru"
print("rekaan    %-14s %s" % (rekaan, "-> hapus" if not any(rekaan == j[2] for j in jawaban) else "ada"))`
  },
  output: `== Jarak sama rata (30 dan 30) ==
[['label Nama', 'kolom Nama', 'label Email', 'kolom Email']]
== Label didekatkan (24 dan 60) ==
[['label Nama', 'kolom Nama'], ['label Email', 'kolom Email']]

== Hukum Hick (b = 0,2 contoh) ==
12 pilihan sekaligus   : 0.74 detik
3 kelompok lalu 4 pilih: 0.86 detik

== Ukuran di layar sungguhan ==
24 dp = 3.8 mm
32 dp = 5.1 mm
48 dp = 7.6 mm

== Persona dari 5 wawancara (contoh) ==
tujuan    cari cepat     P1,P2,P4 -> masuk persona
tujuan    unduh dokumen  P3 -> catat dulu, baru satu orang
hambatan  istilah sulit  P1,P3 -> masuk persona
hambatan  huruf kecil    P5 -> catat dulu, baru satu orang
rekaan    suka warna biru -> hapus`,
  proyek: [
    {
      nama: 'Tombol Kembali yang kurang terlihat (proyek IMK kelompok)',
      isi: `Di pengujian redesign kelompokku, seorang responden menyebut tombol **Kembali** di halaman detail kurang menonjol. Dari halaman ini penyebabnya bisa dicari di dua tempat: *similarity*, kalau tombolnya mirip teks biasa sehingga tidak dikenali sebagai tombol, dan *Hukum Fitts*, kalau ukurannya kecil dan letaknya jauh di sudut atas.

Usulan responden untuk menambah **filter rentang anggaran** punya alasan serupa: daftar paket yang panjang harus dibaca satu per satu, dan filter memotongnya sebelum orang mulai membaca.`
    },
    {
      nama: 'Dari empathy map ke persona (proyek IMK kelompok)',
      isi: 'Kelompokku sudah membuat empathy map dan kuesioner awal, dan 17 orang mengisi pengujian. Bahan untuk persona sebenarnya sudah ada. Langkah lanjutannya: kelompokkan jawabannya menurut **tujuan**, bukan umur. Warga yang mencari paket dan penyedia yang mengikuti paket membuka situs yang sama dengan niat yang sangat berbeda, jadi keduanya layak menjadi dua persona.'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menambah garis dan kotak supaya terlihat rapi.',
      kenapa: 'Setiap garis menjadi benda baru yang harus dibaca mata.',
      benar: 'Atur jaraknya dulu. Tambah garis hanya kalau jarak tidak cukup.'
    },
    {
      salah: 'Mengarang persona di awal proyek lalu tidak pernah memakainya.',
      kenapa: 'Dokumennya ada, tetapi keputusan desain tetap berdasarkan selera.',
      benar: 'Tulis dari data, dan sebut namanya setiap kali memutuskan sesuatu.'
    },
    {
      salah: 'Mengecilkan ikon beserta wilayah sentuhnya.',
      kenapa: 'Ikon 20 piksel boleh, tetapi wilayah yang bisa disentuh tidak boleh sekecil itu.',
      benar: 'Tambah padding supaya wilayah sentuhnya tetap 44 sampai 48.'
    },
    {
      salah: 'Menaruh aksi berbahaya di sebelah aksi yang sering dipakai.',
      kenapa: 'Jari yang meleset beberapa milimeter menghapus data.',
      benar: 'Beri jarak, bedakan warnanya, dan sediakan pembatalan.'
    }
  ],
  analogi: `Bayangkan menata rak dapur.

**Proximity**: gula ditaruh di sebelah kopi. Tidak perlu label, tamu pun tahu keduanya sepasang.

**Similarity**: semua toples bumbu berbentuk sama. Kalau racun tikus dimasukkan ke toples yang sama bentuknya, itu bencana, dan bukan salah orang yang memasak.

**Persona**: dapurnya dipakai nenek. Maka panci berat tidak ditaruh di rak atas, walaupun untukmu tidak masalah.

**Hukum Fitts**: pisau yang dipakai setiap hari digantung di depan tangan. Cetakan kue yang dipakai setahun sekali boleh ditaruh di lemari paling jauh.`,
  latihan: [
    'Ambil satu layar aplikasi, kaburkan, lalu tulis kelompok yang masih terlihat beserta prinsipnya.',
    'Perbaiki formulir yang jarak label ke atas dan ke bawahnya sama. Tulis CSS-nya.',
    'Buat lima pertanyaan wawancara yang jawabannya bisa menjadi isi persona.',
    'Kenapa menu di tepi layar komputer lebih cepat dijangkau, tetapi keuntungan itu hilang di ponsel?',
    'Periksa meja belajarmu dengan tabel ergonomi. Sebutkan dua hal yang bisa diperbaiki hari ini.'
  ],
  kunci: [
    {
      petunjuk: 'Kecilkan tangkapan layarnya sampai tulisannya tidak terbaca. Apa yang masih terlihat sebagai satu kesatuan?',
      jawab: `Contoh untuk layar utama aplikasi ojek:

| Yang masih terlihat | Prinsip |
|---|---|
| Deretan ikon layanan menjadi satu blok | **proximity** dan **similarity** |
| Kartu saldo terpisah dari yang lain | **common region** |
| Kartu promo yang terpotong di kanan, seolah ada lanjutannya | **continuity** |
| Tombol besar berwarna di bawah menonjol | **figure-ground** |

**Yang dicari:** apakah kelompok yang terlihat saat kabur sama dengan kelompok yang **dimaksudkan**? Kalau tombol "Hapus akun" menyatu dengan blok pengaturan bahasa, jaraknya perlu ditambah.

Di peramban, tambahkan \`filter: blur(6px)\` pada \`body\` lewat alat pengembang.`
    },
    {
      petunjuk: 'Jarak ke kolom miliknya harus lebih kecil daripada jarak ke kolom sebelumnya.',
      bahasa: 'css',
      kode: `.isian          { display: grid; gap: 0.25rem; }   /* label menempel ke kolomnya */
.isian + .isian { margin-top: 1.5rem; }            /* jarak antarkelompok, 6 kali lipat */
.isian label    { font-weight: 600; }
.isian small    { color: #595959; }                /* petunjuk ikut di dalam kelompoknya */`,
      catatan: `Kalau jaraknya sama, orang harus menebak label itu milik kolom di atas atau di bawahnya. Di formulir yang panjang, tebakan itu sering salah.

Perbandingan 1 banding 3 atau lebih membuat kelompoknya terbaca tanpa garis.

\`gap\` dan \`margin\` diletakkan pada pembungkusnya, sehingga menambah kolom baru tidak merusak jaraknya.`
    },
    {
      petunjuk: 'Tanyakan kejadian yang sudah lewat, bukan pendapat atau rencana.',
      jawab: `1. "Ceritakan terakhir kali kamu mengerjakan ini. Mulai dari mana?" → **kebiasaan**
2. "Bagian mana yang paling membuatmu kesal waktu itu?" → **hambatan**
3. "Apa yang akhirnya kamu lakukan supaya selesai?" → **cara mengakali**
4. "Kalau ini berhasil, apa yang jadi lebih mudah di harimu?" → **tujuan**
5. "Biasanya kamu mengerjakannya di mana dan pakai apa?" → **konteks**

**Hindari** "Apakah kamu akan memakai aplikasi seperti ini?" Hampir semua orang menjawab ya, dan jawaban itu tidak meramalkan apa pun.

Untuk kutipan di persona, pakai kalimat yang benar-benar diucapkan. Hilangkan nama dan hal yang bisa mengenali orangnya.`
    },
    {
      petunjuk: 'Apa yang terjadi pada kursor tetikus di tepi layar? Apa yang terjadi pada jari?',
      jawab: `**Di komputer**, kursor **berhenti** di tepi layar. Kamu bisa mendorong tetikus jauh ke atas tanpa mengerem, dan kursornya tetap berada di menu. Lebar target searah gerakannya praktis tak terbatas, jadi ID-nya hampir nol.

**Di ponsel**, tidak ada yang menahan jari. Jari yang kelewatan mendarat di bingkai, atau di luar layar. Target di tepi bahkan lebih sulit:

- casing yang tebal menghalangi ujung layar
- sudut atas di luar jangkauan ibu jari
- gerakan dari tepi sering sudah dipakai sistem untuk "kembali"

Jadi aturan "letakkan di tepi" tidak bisa dipindahkan begitu saja. Di ponsel, yang mudah dijangkau adalah **tengah bawah**.`
    },
    {
      petunjuk: 'Duduk seperti biasa, lalu minta seseorang memotret dari samping.',
      jawab: `| Hal | Pegangan | Yang biasa ditemukan pada pemakai laptop |
|---|---|---|
| Tepi atas layar | setinggi mata | jauh di bawah mata, leher menunduk |
| Jarak layar | sejauh lengan | terlalu dekat |
| Siku | sekitar 90 derajat | terangkat karena mejanya terlalu tinggi |
| Kaki | menapak lantai | menggantung |

**Dua perbaikan hari ini, tanpa biaya:**

1. ganjal laptop dengan beberapa buku tebal sampai tepi atasnya setinggi mata, lalu pakai keyboard terpisah kalau ada
2. pasang pengingat setiap 20 menit untuk melihat benda sejauh 6 meter selama 20 detik

Tanpa keyboard terpisah, meninggikan laptop membuat tanganmu yang terangkat. Pilih salah satu menurut pekerjaannya: tinggikan saat membaca, turunkan saat mengetik.`
    }
  ]
});

TOPICS.push({
  id: 'imk-analisis-tugas',
  judul: 'Analisis Tugas & HTA',
  kategori: 'imk',
  tag: [
    'analisis tugas',
    'HTA',
    'hierarchical task analysis',
    'rencana',
    'observasi',
    'tujuan',
    'subtugas',
    'alur kerja pengguna'
  ],
  ringkas: 'Mengurai apa yang sungguh dilakukan orang menjadi langkah dan aturan urutannya, sebelum menggambar satu layar pun.',
  fungsi: `**Layar yang indah untuk pekerjaan yang salah dipahami tetap tidak berguna.**

Terpakai di:

- **Merancang antarmuka** — menentukan layar dan urutannya
- **Uji usability** — memilih tugas yang diberikan kepada peserta
- **Menulis panduan** — langkahnya sudah tersusun
- **Mencari pemborosan** — langkah yang dilakukan berulang tanpa alasan`,
  feynman: {
    inti: `Minta temanmu menjelaskan cara membuat mi instan. Ia akan bilang: "Rebus, masukkan, aduk."

Sekarang **tonton** ia membuatnya. Ia mencari panci, mengukur air dengan perkiraan, membuka bumbu sambil menunggu mendidih, dan mencicipi. Ada banyak yang tidak ia sebutkan, karena baginya terlalu biasa.

**Analisis tugas** adalah menonton, lalu menuliskannya dalam kotak-kotak: tujuan besar di atas, langkah di bawahnya. Dan yang tidak boleh lupa: **kapan** setiap langkah dilakukan. "Buka bumbu sambil menunggu" bukan langkah baru, melainkan aturan urutannya.`,
    istilah: [
      {
        awam: 'membuat mi',
        teknis: 'tujuan'
      },
      {
        awam: 'rebus, masukkan, aduk',
        teknis: 'subtugas'
      },
      {
        awam: '"sambil menunggu", "kalau kurang asin"',
        teknis: 'rencana (plan)'
      },
      {
        awam: 'kotak-kotak bertingkat',
        teknis: 'HTA (Hierarchical Task Analysis)'
      },
      {
        awam: 'menonton langsung',
        teknis: 'observasi atau contextual inquiry'
      }
    ],
    uji: [
      'Kenapa wawancara saja tidak cukup?',
      'Kapan kamu berhenti memecah sebuah langkah?',
      'Apa isi rencana yang tidak bisa dibaca dari daftar langkahnya?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa membuat HTA bernomor lengkap dengan rencananya, lalu menemukan langkah yang bisa dihilangkan.',
    alat: [
      'Satu orang yang mau diamati',
      'Kertas tempel'
    ],
    langkah: [
      {
        judul: 'Pilih satu tujuan',
        isi: '"Meminjam ruang", bukan "memakai aplikasi".'
      },
      {
        judul: 'Amati dan minta ia berbicara',
        isi: 'Catat yang dilakukan, bukan yang seharusnya.'
      },
      {
        judul: 'Tulis 3 sampai 7 subtugas',
        isi: 'Kalau lebih, ada yang bisa dikelompokkan.'
      },
      {
        judul: 'Tulis rencananya',
        isi: 'Urut, pilih salah satu, ulangi sampai, atau bersamaan.'
      },
      {
        judul: 'Pecah yang masih rumit',
        isi: 'Berhenti kalau langkahnya sudah jelas dan jarang salah.'
      },
      {
        judul: 'Tandai yang bermasalah',
        isi: 'Berulang, menunggu, pindah aplikasi, mengingat sesuatu.'
      }
    ],
    cek: [
      'Setiap kotak yang punya anak punya rencana',
      'Orang yang diamati setuju bahwa itu yang ia lakukan'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Tujuan, tugas, tindakan**

- **Tujuan**: keadaan yang ingin dicapai, misalnya ruang sudah dipesan
- **Tugas**: cara mencapainya dengan alat tertentu
- **Tindakan**: satu gerakan sederhana, misalnya menekan tombol

Tujuannya tetap walaupun alatnya berganti. Karena itu mulailah dari tujuan.

**Bentuk HTA**

0. Memesan ruang
   - 1. Cari ruang yang kosong
   - 2. Isi keperluan
   - 3. Kirim permohonan
   - 4. Tunggu persetujuan

**Rencana 0**: kerjakan 1, lalu 2, lalu 3. Kalau ditolak, ulangi dari 1.

**Jenis rencana**

| Jenis | Contoh |
|---|---|
| Berurutan | 1, lalu 2, lalu 3 |
| Pilihan | 1 atau 2, bergantung pada keadaan |
| Pengulangan | ulangi 2 sampai semua barang masuk |
| Bersamaan | 3 sambil menunggu 2 |
| Bebas | 1, 2, 3 dalam urutan apa pun |

**Kapan berhenti memecah**: ketika peluang salah dikalikan akibatnya sudah bisa diterima. Aturan ini dikenal sebagai **P × C**. Langkah "tekan tombol simpan" tidak perlu dipecah. Langkah "masukkan dosis obat" perlu.

**HTA dan yang mirip dengannya**

| Teknik | Menjawab |
|---|---|
| HTA | apa saja langkahnya dan kapan |
| KLM-GOMS | berapa lama pengguna mahir melakukannya |
| Use case | apa yang harus disediakan sistem |
| Peta perjalanan | apa yang dirasakan orang di setiap tahap |

**Yang dicari saat mengamati**: catatan tempel di monitor, berkas Excel pribadi, kalimat "biasanya saya akali begini". Semuanya menunjuk kebutuhan yang tidak dilayani sistemnya.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def cetak(t, no="0"):
    print("  " * (0 if no == "0" else no.count(".") + 1) + no, t["nama"], f"[rencana: {t['rencana']}]" if "rencana" in t else "")
    for i, a in enumerate(t.get("anak", []), 1): cetak(a, str(i) if no == "0" else f"{no}.{i}")

cetak({"nama": "Memesan ruang", "rencana": "1, 2, 3; kalau ditolak kembali ke 1", "anak": [
    {"nama": "Cari ruang kosong", "rencana": "ulangi 1-2 sampai cocok", "anak": [{"nama": "Pilih tanggal"}, {"nama": "Lihat jadwal"}]},
    {"nama": "Isi keperluan"}, {"nama": "Kirim"}]})`,
      penjelasan: 'Nomornya menunjukkan letaknya di pohon. Rencana ditulis di **induknya**, karena yang diatur adalah urutan anak-anaknya.'
    },
    {
      bahasa: 'python',
      kode: `def periksa(t, jalur="0"):
    anak = t.get("anak", [])
    if anak and "rencana" not in t: yield f"{jalur} {t['nama']}: belum punya rencana"
    if len(anak) == 1: yield f"{jalur} {t['nama']}: anaknya hanya satu, tidak perlu dipecah"
    if len(anak) > 7: yield f"{jalur} {t['nama']}: {len(anak)} anak, kelompokkan"
    for i, a in enumerate(anak, 1): yield from periksa(a, f"{jalur}.{i}")

for m in periksa({"nama": "Bayar", "anak": [{"nama": "Pilih cara", "rencana": "1", "anak": [{"nama": "Tekan QRIS"}]}, {"nama": "Konfirmasi"}]}): print(m)`,
      penjelasan: 'Kekurangan yang paling sering adalah rencana yang hilang. Tanpa rencana, HTA hanya daftar isi: perancang tidak tahu bahwa satu langkah diulang tiga puluh kali.'
    }
  ],
  kode: {
    python: String.raw`# (langkah, detik, berapa kali per pekerjaan, masalah). Kasir rekaan, 6 barang
LAMA = [
    ("Pindai barang", 2, 6, ""),
    ("Ketik jumlah", 3, 6, "berulang, padahal hampir selalu 1"),
    ("Tekan tambah", 1, 6, "berulang"),
    ("Tanya kartu anggota", 4, 1, ""),
    ("Catat nomor anggota di kertas", 8, 1, "mengingat, menyalin"),
    ("Pilih cara bayar", 2, 1, ""),
    ("Ketik nomor anggota", 7, 1, "menyalin"),
    ("Cetak struk", 3, 1, ""),
]
BARU = [
    ("Pindai barang, jumlah otomatis 1", 2, 6, ""),
    ("Ubah jumlah bila perlu", 3, 1, ""),
    ("Pindai kartu anggota", 3, 1, ""),
    ("Pilih cara bayar", 2, 1, ""),
    ("Cetak struk", 3, 1, ""),
]

def ringkas(nama, d):
    t = sum(s * k for _, s, k, _ in d)
    n = sum(k for _, _, k, _ in d)
    print(f"{nama}: {n} tindakan, {t} detik")
    return t

a = ringkas("Cara lama", LAMA)
for langkah, s, k, m in sorted(LAMA, key=lambda x: -x[1] * x[2]):
    if m: print(f"  {s * k:>3} detik  {langkah} ({m})")
b = ringkas("Cara baru", BARU)
print(f"\nhemat {a - b} detik per pembeli, atau {(a - b) * 150 / 60:.0f} menit untuk 150 pembeli per hari")`
  },
  output: `Cara lama: 23 tindakan, 60 detik
   18 detik  Ketik jumlah (berulang, padahal hampir selalu 1)
    8 detik  Catat nomor anggota di kertas (mengingat, menyalin)
    7 detik  Ketik nomor anggota (menyalin)
    6 detik  Tekan tambah (berulang)
Cara baru: 10 tindakan, 23 detik

hemat 37 detik per pembeli, atau 92 menit untuk 150 pembeli per hari`,
  proyek: [
    {
      nama: 'Dua puluh empat detik yang tidak pernah dikeluhkan (percobaan untuk catatan ini)',
      isi: `Data kasir di contoh kode rekaan, tetapi polanya umum. Mengetik angka "1" lalu menekan tambah memakan **24 detik** untuk enam barang. Kasirnya tidak pernah mengeluh, karena mengira memang begitu caranya.

Itu baru terlihat setelah pengulangannya ditulis di rencana: "ulangi 1 sampai 3 untuk setiap barang". Perbaikannya bukan mempercantik layar, tetapi menjadikan jumlah 1 sebagai nilai awal.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menyusun HTA dari menu aplikasi yang ada.',
      kenapa: 'Hasilnya menggambarkan aplikasinya, bukan pekerjaan orangnya.',
      benar: 'Mulai dari tujuan, dan amati orangnya, termasuk saat ia memakai kertas.'
    },
    {
      salah: 'Memecah sampai "gerakkan tetikus ke kanan".',
      kenapa: 'Pohonnya penuh, tetapi tidak menambah pengetahuan.',
      benar: 'Berhenti saat langkahnya jelas dan jarang salah.'
    },
    {
      salah: 'Hanya mencatat jalur yang lancar.',
      kenapa: 'Waktu dan kekesalan terbanyak justru ada saat terjadi kesalahan.',
      benar: 'Tanyakan "terakhir kali gagal, apa yang terjadi?" dan masukkan ke rencananya.'
    }
  ],
  analogi: `Menulis petunjuk arah ke rumahmu.

"Lurus, belok kiri, sampai" terasa lengkap bagimu. Tamu akan bertanya: belok di mana, dan bagaimana kalau jalannya ditutup? **Langkahnya** adalah belokan-belokan itu. **Rencananya** adalah "kalau palang keretanya turun, ambil jalan kedua". Petunjuk yang baik memuat keduanya.`,
  latihan: [
    'Buat HTA dua tingkat untuk mengisi KRS, lengkap dengan rencananya.',
    'Tulis rencana untuk tugas mencuci baju yang memuat pengulangan dan pekerjaan yang bersamaan.',
    'Amati seseorang memesan makanan lewat aplikasi selama lima menit. Catat tiga hal yang tidak ia sebutkan ketika kamu tanya langkahnya.',
    'Tentukan mana yang perlu dipecah lagi: memasukkan PIN, memasukkan dosis infus, menekan kembali. Pakai aturan P × C.',
    'Hitung penghematan waktu kalau langkah 3 detik yang diulang 20 kali per transaksi dihilangkan, untuk 80 transaksi per hari.'
  ],
  kunci: [
    {
      petunjuk: 'Mulai dari tujuannya, pecah menjadi 4 sampai 6 langkah, lalu tulis kapan setiap langkah dikerjakan.',
      jawab: `**0. Rencana studi semester ini sudah disetujui**

- 1. Menyiapkan
  - 1.1 Melihat IP dan batas SKS
  - 1.2 Melihat mata kuliah yang wajib diulang
- 2. Memilih kelas
  - 2.1 Membuka daftar kelas
  - 2.2 Memeriksa bentrok jadwal
  - 2.3 Memilih kelas
- 3. Mengajukan
  - 3.1 Memeriksa jumlah SKS
  - 3.2 Mengirim
- 4. Meminta persetujuan dosen wali

**Rencana 0:** 1, lalu 2, lalu 3, lalu 4. Kalau ditolak, ulangi dari 2.

**Rencana 1:** 1.1 dan 1.2 dalam urutan apa pun.

**Rencana 2:** ulangi 2.1 sampai 2.3 sampai SKS-nya cukup. Kalau kelas penuh, kembali ke 2.1.

**Rencana 3:** 3.1, lalu 3.2 hanya kalau tidak melebihi batas.

Rencana 2 memperlihatkan kesempatan memperbaiki: langkah 2.2 bisa dihapus kalau sistemnya **menyembunyikan** kelas yang bentrok.`
    },
    {
      petunjuk: 'Baju yang banyak butuh beberapa putaran. Apa yang bisa dikerjakan sambil mesinnya berputar?',
      jawab: `**0. Semua baju kotor menjadi bersih dan kering**

- 1. Memisahkan putih dan berwarna
- 2. Mengisi mesin
- 3. Menunggu mesin selesai
- 4. Menjemur
- 5. Melipat yang sudah kering

**Rencana 0:** kerjakan 1. Lalu **ulangi** 2, 3, 4 sampai tidak ada baju kotor. **Sambil** 3 berjalan untuk putaran berikutnya, kerjakan 4 untuk putaran sebelumnya. Kerjakan 5 kapan pun ada yang sudah kering.

**Pengulangannya** jelas dari kata "sampai tidak ada baju kotor". Tanpa syarat berhenti, rencananya belum lengkap.

**Yang bersamaan** adalah menunggu mesin dan menjemur. Untuk tiga putaran, ini menghemat waktu menjemur dua putaran.`
    },
    {
      petunjuk: 'Tanya dulu langkahnya, catat, baru amati. Bandingkan kedua daftar itu.',
      jawab: `Contoh hasil pengamatan (orangnya setuju diamati):

**Yang ia sebutkan:** buka aplikasi, cari makanan, pesan, bayar.

**Yang terlihat tetapi tidak disebutkan:**

1. membuka **aplikasi pesaing** untuk membandingkan ongkos kirimnya, lalu kembali
2. membaca **ulasan bintang satu** lebih dulu, sebelum melihat menunya
3. menambah satu minuman supaya mencapai batas **potongan harga**, lalu menghapusnya lagi karena jadi lebih mahal

**Kenapa tidak disebutkan:** bukan karena berbohong. Hal yang sudah menjadi kebiasaan tidak terasa sebagai langkah.

Justru ketiganya yang paling berguna untuk rancangan. Yang ketiga berarti orang ingin tahu total akhirnya **sebelum** menambah barang.`
    },
    {
      petunjuk: 'Kalikan peluang salahnya dengan akibatnya. Kalau hasilnya masih mengkhawatirkan, pecah lagi.',
      jawab: `| Langkah | P (peluang salah) | C (akibat) | Dipecah? |
|---|---|---|---|
| Memasukkan PIN | sedang | kecil, tinggal ulangi | **tidak** |
| Memasukkan dosis infus | kecil sampai sedang | **bisa mengancam nyawa** | **ya** |
| Menekan kembali | sedang | hampir tidak ada | **tidak** |

Pecahan untuk dosis infus: baca resep, cocokkan nama pasien, hitung kecepatan, ketik angkanya, **baca ulang di layar**, minta orang kedua memeriksa, mulai.

Setiap pecahan menunjukkan tempat memasang pengaman. Di langkah "ketik angkanya", sistemnya bisa menolak nilai di luar rentang wajar.

PIN punya satu keadaan khusus: kalau salah tiga kali kartunya terblokir, akibatnya membesar. Tampilkan sisa percobaannya.`
    },
    {
      petunjuk: 'Kalikan 3 detik dengan 20, lalu dengan 80.',
      jawab: `- per transaksi: 3 × 20 = **60 detik**
- per hari: 60 × 80 = 4.800 detik = **80 menit**

Untuk 25 hari kerja, itu 2.000 menit, atau sekitar **33 jam** sebulan untuk satu kasir.

Tiga detik terdengar sepele. Yang membuatnya besar adalah **pengulangannya**. Karena itu HTA mencatat rencana, bukan hanya langkahnya: kata "ulangi" di rencana menunjukkan tempat yang paling layak diperbaiki.

Angka ini batas atas. Sebagian waktu yang dihemat mungkin terpakai untuk hal lain, misalnya menunggu pembeli mencari uangnya.`
    }
  ]
});

TOPICS.push({
  id: 'imk-norman-informasi',
  judul: 'Affordance, Signifier, Pemetaan & Arsitektur Informasi',
  kategori: 'imk',
  tag: [
    'affordance',
    'signifier',
    'pemetaan',
    'mapping',
    'umpan balik',
    'constraint',
    'model konseptual',
    'card sorting',
    'tree testing',
    'arsitektur informasi'
  ],
  ringkas: 'Kenapa orang mendorong pintu yang seharusnya ditarik, dan bagaimana menyusun menu supaya isinya mudah ditemukan.',
  fungsi: `**Kalau sebuah pintu butuh tulisan "DORONG", yang salah bukan orangnya.**

Terpakai di:

- **Merancang tombol dan ikon** — terlihat bisa ditekan atau tidak
- **Menyusun menu** — pengguna mencari dengan kata mereka, bukan kata organisasimu
- **Menilai rancangan** — prinsip Norman sering dipakai sebagai daftar periksa
- **Laporan IMK** — card sorting adalah bukti yang mudah dikumpulkan`,
  feynman: {
    inti: `Lihat cangkir. Gagangnya mengundang untuk dipegang. Tidak ada yang perlu petunjuk.

Yang **bisa** dilakukan dengan sebuah benda disebut **affordance**. Tanda yang **memberi tahu** bahwa itu bisa dilakukan disebut **signifier**. Pintu kaca polos bisa didorong, tetapi tidak ada tandanya. Itu affordance tanpa signifier, dan orang menabraknya.

Sekarang supermarket. Kamu mencari ragi. Di rak bumbu, rak roti, atau rak kue? Kalau penatanya bertanya dulu ke pembeli, kamu akan menemukannya. Itulah **arsitektur informasi**.`,
    istilah: [
      {
        awam: 'yang bisa dilakukan',
        teknis: 'affordance'
      },
      {
        awam: 'tanda bahwa itu bisa dilakukan',
        teknis: 'signifier'
      },
      {
        awam: 'sakelar kiri untuk lampu kiri',
        teknis: 'pemetaan alami'
      },
      {
        awam: 'steker yang hanya masuk satu arah',
        teknis: 'kendala (constraint)'
      },
      {
        awam: 'bertanya ke pembeli rak mana yang cocok',
        teknis: 'card sorting'
      }
    ],
    uji: [
      'Apa bedanya affordance dan signifier pada layar sentuh?',
      'Kenapa kolom yang hanya menerima angka lebih baik daripada pesan galat?',
      'Kenapa menu yang mengikuti struktur organisasi sering gagal?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa memeriksa sebuah layar dengan prinsip Norman dan menyusun menu dari hasil card sorting.',
    alat: [
      'Kertas kecil atau kartu',
      '5 sampai 15 orang calon pengguna',
      'Python 3 untuk menghitung hasilnya'
    ],
    langkah: [
      {
        judul: 'Tulis isi menu di kartu',
        isi: 'Satu kartu satu isi, 20 sampai 40 kartu.'
      },
      {
        judul: 'Minta orang mengelompokkan',
        isi: 'Jangan beri contoh. Minta mereka menamai kelompoknya sendiri.'
      },
      {
        judul: 'Hitung pasangan yang sering bersama',
        isi: 'Makin sering, makin pantas satu menu.'
      },
      {
        judul: 'Susun menunya',
        isi: 'Pakai nama yang muncul dari peserta.'
      },
      {
        judul: 'Uji dengan tree testing',
        isi: 'Beri tugas "di mana kamu mencari X?", hanya dengan teks menunya.'
      }
    ],
    cek: [
      'Kamu menemukan tiga signifier yang hilang di sebuah aplikasi',
      'Menu hasil card sorting-mu berbeda dari dugaan awalmu'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Prinsip Norman**

| Prinsip | Pertanyaannya | Contoh di layar |
|---|---|---|
| Affordance | Apa yang bisa dilakukan? | kartu bisa digeser |
| Signifier | Dari mana aku tahu? | ujung kartu berikutnya terlihat sedikit |
| Pemetaan | Kendali ini mengatur yang mana? | penggeser kanan berarti lebih keras |
| Umpan balik | Apa yang baru terjadi? | tombol berubah menjadi "Tersimpan" |
| Kendala | Apa yang tidak boleh dilakukan? | tanggal lewat tidak bisa dipilih |
| Model konseptual | Bagaimana cara kerjanya? | folder, keranjang, tempat sampah |

Di layar datar, hampir semuanya **bisa** ditekan. Karena itu yang paling menentukan adalah **signifier**: warna, garis bawah, bayangan, dan ikon.

**Dua jurang**

- **Jurang pelaksanaan**: "aku tahu maunya, tetapi tidak tahu caranya". Obatnya signifier dan pemetaan
- **Jurang penilaian**: "sudah kutekan, lalu apa?" Obatnya umpan balik

**Arsitektur informasi** mengurus empat hal: pengelompokan, penamaan, navigasi, dan pencarian.

**Card sorting**

- **Terbuka**: peserta membuat dan menamai kelompoknya sendiri. Cocok di awal
- **Tertutup**: kelompoknya sudah ada, peserta tinggal menaruh. Cocok untuk memeriksa

Hasilnya dibaca lewat **matriks kesamaan**: berapa persen peserta menaruh dua kartu di kelompok yang sama.

**Tree testing** kebalikannya. Menunya sudah jadi, lalu peserta diminta mencari sesuatu di dalamnya. Yang dihitung: berapa yang benar, dan berapa yang langsung benar tanpa mundur.

**Lebar atau dalam?**

Menu yang terlalu dalam membuat orang tersesat. Menu yang terlalu lebar membuat orang lama memindai. Yang lebih penting dari jumlah klik adalah **keyakinan** di setiap klik bahwa arahnya benar.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `label_organisasi = {"cuti kuliah": "Bagian Akademik", "bayar uang kuliah": "Bagian Keuangan", "surat aktif": "Tata Usaha"}
label_pengguna = {"cuti kuliah": "Status Kuliah", "bayar uang kuliah": "Pembayaran", "surat aktif": "Surat & Dokumen"}

for kebutuhan in label_organisasi:
    print(f"{kebutuhan:<18} {label_organisasi[kebutuhan]:<17} -> {label_pengguna[kebutuhan]}")`,
      penjelasan: 'Kolom kiri menuntut mahasiswa tahu **siapa** yang mengurus. Kolom kanan cukup menuntut mereka tahu **apa** yang mereka butuhkan.'
    }
  ],
  kode: {
    python: String.raw`from itertools import combinations

KARTU = ["nilai", "jadwal", "KRS", "bayar", "beasiswa", "riwayat bayar", "ganti sandi", "foto profil"]
PESERTA = [
    [{"nilai", "jadwal", "KRS"}, {"bayar", "riwayat bayar", "beasiswa"}, {"ganti sandi", "foto profil"}],
    [{"nilai", "KRS"}, {"jadwal"}, {"bayar", "riwayat bayar"}, {"beasiswa", "ganti sandi", "foto profil"}],
    [{"nilai", "jadwal", "KRS", "beasiswa"}, {"bayar", "riwayat bayar"}, {"ganti sandi", "foto profil"}],
    [{"nilai", "jadwal", "KRS"}, {"bayar", "riwayat bayar", "beasiswa"}, {"ganti sandi", "foto profil"}],
    [{"jadwal", "KRS"}, {"nilai", "beasiswa"}, {"bayar", "riwayat bayar"}, {"ganti sandi", "foto profil"}],
]

def sama(a, b):
    return 100 * sum(any({a, b} <= k for k in p) for p in PESERTA) // len(PESERTA)

print("Pasangan yang paling sering disatukan")
pasangan = sorted(((sama(a, b), a, b) for a, b in combinations(KARTU, 2)), key=lambda x: -x[0])
for s, a, b in pasangan[:7]: print(f"  {s:>3}%  {a} + {b}")

# Gabungkan kelompok selama rata-rata kesamaannya paling sedikit 50%
kelompok = [[k] for k in KARTU]
while True:
    nilai, i, j = max(((sum(sama(a, b) for a in x for b in y) / (len(x) * len(y)), i, j)
                       for (i, x), (j, y) in combinations(enumerate(kelompok), 2)), key=lambda t: t[0])
    if nilai < 50: break
    kelompok[i] += kelompok.pop(j)
print("\nUsulan menu")
for k in kelompok: print("  -", ", ".join(k))

ragu = {k: max(sama(k, x) for x in KARTU if x != k) for k in KARTU}
sulit = min(ragu, key=ragu.get)
print(f"\nPaling membingungkan: {sulit} (paling tinggi {ragu[sulit]}% dengan kartu lain)")

# Tree testing: (menemukan, langsung tanpa mundur)
uji = {"lihat nilai": [(1, 1)] * 9 + [(1, 0)], "cari beasiswa": [(1, 1)] * 3 + [(1, 0)] * 3 + [(0, 0)] * 4}
print("\nTree testing, 10 peserta")
for tugas, h in uji.items():
    print(f"  {tugas:<14} berhasil {sum(a for a, _ in h) * 10}%, langsung {sum(b for _, b in h) * 10}%")`
  },
  output: `Pasangan yang paling sering disatukan
  100%  bayar + riwayat bayar
  100%  ganti sandi + foto profil
   80%  nilai + KRS
   80%  jadwal + KRS
   60%  nilai + jadwal
   40%  nilai + beasiswa
   40%  bayar + beasiswa

Usulan menu
  - nilai, KRS, jadwal
  - bayar, riwayat bayar
  - beasiswa
  - ganti sandi, foto profil

Paling membingungkan: beasiswa (paling tinggi 40% dengan kartu lain)

Tree testing, 10 peserta
  lihat nilai    berhasil 100%, langsung 90%
  cari beasiswa  berhasil 60%, langsung 30%`,
  proyek: [
    {
      nama: 'Menu portal mahasiswa (percobaan untuk catatan ini)',
      isi: `Data di contoh kode dibuat sendiri, bukan dari responden sungguhan. Cara menghitungnya sama persis dengan yang bisa kamu pakai di tugas IMK.

Perhatikan kartu **beasiswa**. Peserta tidak sepakat: sebagian menaruhnya di keuangan, sebagian di akademik, dan satu orang di profil. Tree testing menunjukkan akibatnya: hanya 60 persen yang menemukannya. Kartu seperti ini sebaiknya ditaruh di menunya sendiri, atau bisa dicapai dari dua tempat.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menyebut warna tombol sebagai affordance.',
      kenapa: 'Warnanya hanya **tanda**. Yang bisa ditekan adalah areanya.',
      benar: 'Tanda disebut signifier. Kemungkinan tindakannya disebut affordance.'
    },
    {
      salah: 'Memberi contoh kelompok sebelum card sorting terbuka dimulai.',
      kenapa: 'Peserta akan meniru contohmu, dan yang terukur adalah pikiranmu sendiri.',
      benar: 'Contohkan dengan benda lain, misalnya buah dan alat dapur.'
    },
    {
      salah: 'Menambal rancangan yang membingungkan dengan teks petunjuk.',
      kenapa: 'Kebanyakan orang tidak membacanya.',
      benar: 'Perbaiki signifier atau pemetaannya dulu. Teks petunjuk adalah jalan terakhir.'
    }
  ],
  analogi: `Kompor empat tungku.

Kalau tombolnya berjajar lurus, kamu selalu membaca gambar kecil untuk tahu tungku mana yang menyala. Kalau tombolnya disusun **seperti letak tungkunya**, kamu tidak perlu membaca apa-apa. Itu **pemetaan alami**. Bunyi klik saat diputar adalah **umpan balik**. Tombol yang harus ditekan dulu baru bisa diputar adalah **kendala**, supaya anak kecil tidak menyalakannya.`,
  latihan: [
    'Pilih satu aplikasi di ponselmu. Temukan satu signifier yang hilang dan satu umpan balik yang kurang.',
    'Bedakan affordance, signifier, dan kendala pada formulir pemilihan tanggal.',
    'Lakukan card sorting terbuka dengan 15 kartu dan 5 orang untuk aplikasi yang sedang kamu buat. Laporkan matriks kesamaannya.',
    'Susun ulang menu sebuah situs kampus dengan bahasa pengguna, bukan nama bagian.',
    'Pada tree testing, 90 persen berhasil tetapi hanya 30 persen langsung benar. Apa artinya?'
  ],
  kunci: [
    {
      petunjuk: 'Cari bagian yang bisa digeser atau ditekan lama tanpa tanda apa pun. Lalu cari tombol yang diam saja setelah ditekan.',
      jawab: `Contoh dari sebuah aplikasi catatan (temuanmu akan berbeda):

**Signifier yang hilang:** catatan bisa **digeser ke kiri** untuk dihapus, tetapi tidak ada tanda apa pun. Perbaikannya: saat pertama kali dibuka, catatan teratas bergeser sedikit lalu kembali, atau sediakan ikon titik tiga.

**Umpan balik yang kurang:** setelah menekan "Cadangkan", tidak terjadi apa-apa selama delapan detik. Perbaikannya: tombolnya berubah menjadi "Mencadangkan…", lalu "Tersimpan pukul 09.14".

Ciri signifier yang hilang: kamu tahu fiturnya karena **diberi tahu orang**, bukan karena menemukannya.`
    },
    {
      petunjuk: 'Apa yang mungkin, apa yang memberi tahu, dan apa yang mencegah?',
      jawab: `| | Pada pemilih tanggal |
|---|---|
| **Affordance** | tanggalnya bisa ditekan, bulannya bisa digeser |
| **Signifier** | ikon kalender di ujung kolom, panah di samping nama bulan, tanggal yang berubah warna saat disorot |
| **Kendala** | tanggal yang sudah lewat tidak bisa dipilih, tanggal 31 Februari tidak ada |

Affordance tetap ada walaupun tidak terlihat. Bulan yang bisa digeser tetap bisa digeser tanpa panah, hanya saja tidak ada yang tahu.

Kendala yang baik juga butuh signifier: tanggal yang tidak bisa dipilih dibuat pudar, supaya orang tidak mengira aplikasinya rusak.`
    },
    {
      petunjuk: 'Hitung untuk setiap pasangan kartu: berapa dari lima orang yang meletakkannya di kelompok yang sama?',
      jawab: 'Contoh dengan 6 kartu supaya matriksnya terbaca. Untuk 15 kartu, programnya sama.',
      bahasa: 'python',
      kode: `from itertools import combinations

KARTU = ["Tugas", "Kuis", "Nilai", "Jadwal", "Ruang", "Profil"]
ORANG = [[{"Tugas", "Kuis", "Nilai"}, {"Jadwal", "Ruang"}, {"Profil"}],
         [{"Tugas", "Kuis"}, {"Nilai", "Profil"}, {"Jadwal", "Ruang"}],
         [{"Tugas", "Kuis", "Nilai"}, {"Jadwal", "Ruang"}, {"Profil"}],
         [{"Tugas", "Kuis"}, {"Jadwal", "Ruang"}, {"Nilai", "Profil"}],
         [{"Tugas", "Jadwal", "Kuis"}, {"Ruang"}, {"Nilai", "Profil"}]]

mirip = {frozenset(p): sum(any(set(p) <= k for k in o) for o in ORANG) / len(ORANG) for p in combinations(KARTU, 2)}
print(" " * 7 + "".join(f"{k:>8}" for k in KARTU))
for a in KARTU:
    print(f"{a:<7}" + "".join(f"{'-' if a == b else format(mirip[frozenset((a, b))], '.0%'):>8}" for b in KARTU))
print("ragu:", [" + ".join(sorted(p)) for p, v in mirip.items() if 0.3 < v < 0.7])`,
      keluaran: `          Tugas    Kuis   Nilai  Jadwal   Ruang  Profil
Tugas         -    100%     40%     20%      0%      0%
Kuis       100%       -     40%     20%      0%      0%
Nilai       40%     40%       -      0%      0%     60%
Jadwal      20%     20%      0%       -     80%      0%
Ruang        0%      0%      0%     80%       -      0%
Profil       0%      0%     60%      0%      0%       -
ragu: ['Nilai + Tugas', 'Kuis + Nilai', 'Nilai + Profil']`,
      catatan: `**Cara membacanya:** di atas 70 persen, letakkan bersama. Di bawah 30 persen, pisahkan. Di antaranya, orang belum sepakat.

Kartu **Nilai** ada di antara dua kelompok. Jalan keluarnya: letakkan di salah satu, dan beri tautan dari yang lain.

Lima orang cukup untuk melihat pola kasar. Untuk keputusan yang lebih yakin, pakai sekitar 15 orang.`
    },
    {
      petunjuk: 'Kumpulkan pertanyaan yang diajukan mahasiswa, lalu jadikan itu nama menunya.',
      jawab: `| Menu lama (nama bagian) | Menu baru (bahasa pengguna) |
|---|---|
| BAAK | Jadwal, KRS, dan nilai |
| Bagian Keuangan | Bayar UKT |
| Kemahasiswaan | Beasiswa dan organisasi |
| UPT Perpustakaan | Cari buku |
| UPT TIK | Lupa kata sandi atau Wi-Fi |
| Sarana Prasarana | Pinjam ruang |

**Kenapa:** mahasiswa baru tahu bahwa ia ingin membayar UKT. Ia tidak tahu bagian mana yang mengurusnya.

Nama bagiannya tetap ditulis di dalam halamannya, untuk orang yang memang mencarinya.

Cara mendapatkan kata-katanya: baca riwayat kotak pencarian situsnya, atau pesan yang masuk ke admin. Itulah kata yang benar-benar dipakai orang.`
    },
    {
      petunjuk: 'Kebanyakan akhirnya sampai. Apa yang terjadi di perjalanannya?',
      jawab: `**Hampir semua orang sampai, tetapi dua pertiganya sempat tersesat.** Mereka masuk ke cabang yang keliru, mundur, lalu mencoba yang lain.

**Artinya:** isinya ada dan bisa ditemukan, tetapi **nama** cabang di atasnya tidak memberi petunjuk yang benar.

Di dunia nyata akibatnya lebih buruk. Peserta uji bertahan karena diminta. Pengunjung biasa mungkin pergi setelah salah satu kali.

**Yang dilakukan:** lihat klik **pertama** mereka. Kalau 60 persen memilih "Layanan" padahal isinya ada di "Akademik", ganti namanya, atau letakkan juga tautannya di "Layanan". Lalu uji lagi.

Jangan melaporkan "90% berhasil" saja. Tanpa angka 30 persen itu, menunya akan dianggap baik.`
    }
  ]
});
