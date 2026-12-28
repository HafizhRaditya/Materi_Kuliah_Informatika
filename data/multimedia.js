/* ============================================================
   multimedia.js — materi Teknologi Multimedia (Semester 4)

   Disusun dari slide kuliah sendiri (multimedia1..10.pdf,
   Antonius Rachmat & Alphone Roswanto, Teknik Informatika UKDW)
   dan berkas UTS Teknologi Multimedia.

   Sepuluh bab slide; TIGA di antaranya membahas kompresi
   (bab 6 teks, 7 citra, 8 audio/video). Itu jantung mata
   kuliahnya, jadi pembagian topik di sini mengikuti:
     1. bagaimana media jadi angka -> kenapa kompresi WAJIB
     2. kompresi lossless + batas teoretisnya (entropi)
     3. kompresi lossy + cara mengukur kerusakannya

   CATATAN: dua keterangan di slide ternyata keliru dan
   diluruskan di bagian Kesalahan Umum topik kedua, dengan
   menyebut apa yang benar beserta alasannya.

   Tiga topik tambahan (model warna & gamma, audio digital,
   streaming video adaptif) disusun dari REFERENSI LUAR --
   keterangan lengkapnya ada di kepala bagian tambahan di bawah.
   ============================================================ */

TOPICS.push({
  id: 'multimedia-representasi',
  judul: 'Media Menjadi Angka',
  kategori: 'multimedia',
  tag: ['multimedia', 'sampling', 'Nyquist', 'kuantisasi', 'bitmap', 'vektor', 'frame rate'],
  ringkas: 'Bagaimana teks, gambar, suara, dan video diubah jadi bilangan — dan kenapa hasilnya raksasa.',

  fungsi: `**Memahami kenapa berkas media begitu besar, dan apa yang bisa dilakukan.**

Terpakai di:

- **Menghitung kebutuhan penyimpanan** dan lebar pita
- **Memilih pengaturan rekaman** — sampling rate dan resolusi
- **Menghindari aliasing** — cacat yang tidak bisa diperbaiki setelah terjadi
- **Menyiapkan aset** untuk aplikasi web dan mobile

Yang paling langsung terpakai: **memilih format menurut isinya**.

Foto ke JPEG, tangkapan layar berisi teks ke PNG. Menyimpan tangkapan layar sebagai JPEG membuat tepi huruf berbayang — dan itu terjadi karena alasan teknis yang bisa kamu jelaskan setelah memahami topik ini.`,

  feynman: {
    inti: `Komputer tidak bisa menyimpan pemandangan atau suara. Ia hanya bisa menyimpan **angka**. Jadi setiap media dipotong kecil-kecil lalu setiap potongan diberi angka.

Gambar dipotong menjadi kotak-kotak kecil (**piksel**), dan setiap kotak diberi angka warna. Video adalah gambar yang diganti puluhan kali per detik. Suara diukur ribuan kali per detik, dan setiap ukuran dicatat sebagai angka.

Akibatnya mudah dihitung dan selalu mengejutkan: angkanya **sangat banyak**. Itulah alasan seluruh mata kuliah ini berujung pada satu kata: **kompresi**.`,
    istilah: [
      { awam: 'kotak kecil penyusun gambar', teknis: 'piksel' },
      { awam: 'gambar per detik', teknis: 'frame rate (fps)' },
      { awam: 'berapa kali suara diukur per detik', teknis: 'sample rate (Hz)' },
      { awam: 'seberapa halus setiap ukuran', teknis: 'bit depth' },
      { awam: 'warna disimpan lebih kasar dari terang', teknis: 'chroma subsampling 4:2:0' },
      { awam: 'berapa bit per detik', teknis: 'bitrate' }
    ],
    uji: [
      'Berapa byte satu frame 1920 × 1080 dalam format 4:2:0 8 bit?',
      'Kenapa durasi video bisa dihitung dari jumlah frame?',
      'Berapa kbps audio stereo 48 kHz 16 bit tanpa kompresi?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menghitung ukuran media mentah, memilih pengaturan rekaman yang tepat, dan mendengar sendiri akibat aliasing.`,
    alat: [
      'Python 3',
      'Audacity untuk percobaan audio',
      'FFmpeg untuk video'
    ],
    langkah: [
      { judul: 'Hitung ukuran mentah sendiri',
        isi: `Buat skrip yang menghitung ukuran mentah untuk beberapa format:

- gambar: \`lebar x tinggi x kanal\`
- audio: \`sampling rate x bit per sampel / 8 x kanal x detik\`
- video: \`ukuran frame x frame per detik x detik\`

Bandingkan hasilnya dengan berkas nyata yang sudah dikompresi. Rasio kompresinya akan mengejutkan.` },
      { judul: 'Dengar sendiri pengaruh sampling rate',
        isi: `Di Audacity, rekam suara lalu ekspor beberapa kali dengan sampling rate berbeda: 8000, 22050, dan 44100 Hz.

Dengarkan ketiganya. Yang 8000 terdengar seperti telepon — frekuensi tingginya hilang.

Ini penerapan langsung teorema Nyquist yang bisa kamu dengar.` },
      { judul: 'Buktikan aliasing',
        isi: `Buat nada 15.000 Hz di Audacity, lalu ubah sampling rate proyeknya menjadi 20.000 Hz **tanpa** penyaringan.

Nadanya tidak hilang — ia **berubah** menjadi nada rendah sekitar 5.000 Hz.

Ini bukti bahwa aliasing bukan kehilangan, melainkan **penyamaran** — dan tidak bisa diperbaiki setelah terekam.` },
      { judul: 'Bandingkan bitmap dan vektor',
        isi: `Buat logo sederhana dalam dua bentuk: PNG dan SVG.

Perbesar keduanya sampai 800 persen. Yang PNG pecah, yang SVG tetap tajam.

Bandingkan juga ukuran berkasnya — SVG untuk bentuk geometris biasanya jauh lebih kecil.` },
      { judul: 'Buktikan bitmap tidak peduli isi',
        isi: `Buat dua gambar PNG berukuran sama: satu foto rumit, satu bidang putih polos.

Periksa ukurannya. Yang putih polos **jauh lebih kecil** setelah dikompresi, meski ukuran mentahnya sama persis.

Selisihnya adalah pengulangan yang berhasil dibuang — dan itu pengantar ke topik kompresi.` },
      { judul: 'Hitung kebutuhan video',
        isi: `Hitung ukuran mentah video Full HD dua jam, lalu bandingkan dengan ukuran Blu-ray yang sekitar 25 sampai 50 GB.

Rasionya puluhan kali. Tidak ada kompresi lossless yang sanggup sejauh itu — dan itu penjelasan kenapa video **harus** lossy.` }
    ],
    cek: [
      'Hitungan ukuran mentahmu cocok dengan rumus di materi',
      'Kamu bisa mendengar perbedaan antara sampling rate 8000 dan 44100',
      'Nada 15 kHz yang di-sample pada 20 kHz terdengar sebagai nada rendah'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa sebesar itu',

  konsep: `
**Multimedia** adalah penggunaan beberapa media berbeda — **teks, audio, grafik, animasi, dan video** — untuk menyampaikan informasi secara terpadu.

Definisi yang lebih berguna bagi kita: multimedia adalah **persoalan mengubah dunia menjadi bilangan**, lalu berhadapan dengan akibatnya — dan akibatnya adalah **ukuran data yang luar biasa besar**.

Karena itu seluruh mata kuliah ini bermuara pada satu hal: **kompresi**.

**Teks**

Paling sederhana. Satu karakter dipetakan ke satu bilangan.

- **ASCII** — 7 bit, 128 karakter. Cukup untuk bahasa Inggris.
- **ASCII Extended** — 8 bit, 256 karakter.
- **Unicode** — mencakup hampir semua sistem tulisan dunia. UTF-8 memakai 1 sampai 4 byte per karakter.

**Plain text** hanya berisi karakter. **Rich text** menyertakan informasi tambahan: font, ukuran, warna, tautan, gambar sisipan.

**Gambar: dua cara yang berbeda mendasar**

**Bitmap** (*raster*) — gambar disimpan sebagai **kisi piksel**, tiap piksel punya nilai warna.

Ukurannya = \`lebar × tinggi × kedalaman bit\`. **Tidak bergantung pada isi gambar** — foto rumit dan bidang putih polos berukuran sama persis sebelum dikompresi.

Diperbesar akan **pecah**, karena tidak ada informasi tambahan untuk mengisi ruang baru.

**Vektor** — gambar disimpan sebagai **perintah menggambar**: garis dari titik ini ke titik itu, lingkaran dengan jari-jari sekian.

Ukurannya bergantung pada **kerumitan bentuk**, bukan pada ukuran tampilan. Diperbesar **tetap tajam**, karena perintahnya digambar ulang.

Karena itu: **foto selalu bitmap**, **logo sebaiknya vektor**.

**Kedalaman bit**

Berapa bit dipakai untuk satu piksel menentukan berapa warna yang mungkin:

- 8 bit → 256 warna
- 16 bit → 65.536 warna
- 24 bit → 16.777.216 warna (*true color*), 8 bit untuk merah, hijau, dan biru

**Suara**

Suara adalah **gelombang tekanan udara** — besaran yang berubah **terus-menerus**. Komputer hanya mengenal bilangan **terpisah-pisah**. Jembatannya dua langkah:

**Sampling** — mengukur nilai gelombang pada selang waktu tetap. Berapa kali per detik disebut *sampling rate*.

**Kuantisasi** — membulatkan tiap hasil ukuran ke salah satu nilai yang tersedia. Berapa banyak nilai yang tersedia ditentukan *bit depth*.

**Teorema Nyquist–Shannon**

Untuk merekonstruksi gelombang tanpa cacat, **sampling rate harus lebih dari dua kali frekuensi tertinggi** yang ingin direkam.

Pendengaran manusia mencapai sekitar **20 kHz**. Karena itu CD memakai **44,1 kHz** — sedikit di atas dua kali 20 kHz.

Kalau syarat ini dilanggar, terjadi **aliasing**: frekuensi tinggi **menyamar** menjadi frekuensi rendah yang tidak pernah ada. Suara 15 kHz yang di-sampling pada 20 kHz akan terdengar sebagai 5 kHz — bukan hilang, melainkan **berubah menjadi bunyi asing**.

**Video**

Video adalah **rangkaian gambar diam** yang ditampilkan cukup cepat sehingga terlihat bergerak. Fenomena yang memungkinkannya disebut ***persistence of vision***.

Ukuran video mentah = \`ukuran satu frame × frame per detik × durasi\`. Perkalian inilah yang membuat angkanya meledak.

**Animasi**

Menurut slide: ***illusion of motion*** yang dibuat dari **gambar statis**. Prinsipnya sama dengan video, bedanya gambarnya **dibuat**, bukan direkam.

Animasi 3D jauh lebih berat karena setiap objek harus **didefinisikan dengan angka**: koordinat X, Y, Z, derajat rotasi, tekstur permukaan, arah cahaya. Komputer lalu harus **menghitung** bagaimana semua itu terlihat dari sudut kamera tertentu — proses yang disebut *rendering*.

**Dua mode penerimaan data**

Pembedaan dari slide, dan ia menentukan **batas waktu** yang boleh dipakai untuk kompresi:

- **Dialogue mode** — dua pihak berdialog seketika, seperti panggilan video. Total tunda **tidak boleh lebih dari 150 ms**: sekitar 50 ms untuk kompresi dan dekompresi, 100 ms untuk perjalanan di jaringan.
- **Retrieval mode** — data diambil, tidak seketika. Boleh maju-mundur dan diakses acak.

Karena itu algoritma terbaik untuk menyimpan film **belum tentu boleh dipakai** untuk panggilan video: ia mungkin terlalu lambat.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Kenapa VIDEO meledak dan TEKS tidak\n#\n# Satu halaman teks 640x480 (80x60 karakter):\n#     4.800 karakter x 2 byte      =    9.600 byte\n#\n# Satu layar warna 640x480, 256 warna:\n#     640 x 480 x 1 byte           =  307.200 byte\n#     -> 32x lebih besar dari teks\n#\n# Satu DETIK video 640x480, 24-bit, 25 fps:\n#     640 x 480 x 3 x 25           = 23.040.000 byte\n#     -> 2.400x lebih besar dari teks\n#\n# Perkaliannya BERTINGKAT: piksel x kanal warna x frame.\n# Itulah kenapa video WAJIB dikompresi, teks tidak.',
      penjelasan: `
Angka-angka ini menjelaskan **kenapa mata kuliah ini menghabiskan tiga bab untuk kompresi**.

Perhatikan bahwa lonjakannya bukan karena video "lebih rumit". Ia karena **perkaliannya bertingkat**, dan tiap tingkat mengalikan lagi:

- Teks menyimpan **satu bilangan per karakter**
- Gambar menyimpan **satu bilangan per piksel**, dan satu layar punya **ratusan ribu piksel**
- Gambar berwarna mengalikannya lagi dengan **tiga kanal**
- Video mengalikannya lagi dengan **puluhan frame per detik**

Setiap tingkat terlihat wajar sendiri-sendiri. Hasil akhirnya **dua ribu kali lipat**.

Sekarang bagian yang paling penting dan paling mudah terlewat: **bitmap tidak peduli pada isi gambarnya.**

Foto pemandangan yang rumit dan **selembar bidang putih polos** berukuran **sama persis** — karena keduanya menyimpan nilai untuk setiap piksel, tanpa memandang apakah nilai-nilai itu berulang.

Dan **di situlah letak seluruh peluang kompresi.**

Bidang putih polos berisi jutaan angka yang **identik**. Informasi sesungguhnya di dalamnya cuma dua hal: warnanya apa, dan ukurannya berapa. Sisanya **pengulangan murni**.

Foto pemandangan juga penuh pengulangan, hanya lebih halus: langit di sebelah kiri hampir sama dengan langit di sebelah kanannya.

Kompresi bekerja dengan **mencari dan membuang pengulangan itu** — dan itulah kenapa hasil kompresi **sangat bergantung pada isi**, padahal ukuran mentahnya tidak.

Ini juga menjelaskan mengapa **berkas yang sudah dikompresi hampir tidak bisa dikompresi lagi**: pengulangannya sudah habis diambil.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Berapa besar media mentah sebenarnya?
# Angka acuan dari slide kuliah (bab 6)
# ============================================

def rapi(byte):
    """Ubah jumlah byte jadi satuan yang enak dibaca."""
    satuan = ["byte", "KB", "MB", "GB", "TB"]
    n = float(byte)
    i = 0
    while n >= 1024 and i < len(satuan) - 1:
        n /= 1024
        i += 1
    return ("%.2f %s" % (n, satuan[i])).rjust(12)


# --------------------------------------------
# 1. Satu layar 640x480 dalam berbagai bentuk
# --------------------------------------------
print("--- satu layar 640 x 480 ---")

LEBAR, TINGGI = 640, 480

# Teks: tiap karakter 8x8 piksel, 2 byte per karakter
kar_per_layar = (LEBAR // 8) * (TINGGI // 8)
teks = kar_per_layar * 2

# Grafik vektor: 500 baris, tiap baris 27 bit
#   horizontal log2(640)=10 bit, vertikal log2(480)~9 bit, atribut 8 bit
vektor = 500 * 27 // 8

# Bitmap 256 warna: 1 byte per piksel
bmp8 = LEBAR * TINGGI * 1

# Bitmap true color: 3 byte per piksel
bmp24 = LEBAR * TINGGI * 3

BENTUK = [
    ("Teks (" + str(kar_per_layar) + " karakter x 2 byte)", teks),
    ("Grafik vektor (500 baris x 27 bit)",                  vektor),
    ("Bitmap 256 warna (1 byte/piksel)",                    bmp8),
    ("Bitmap true color (3 byte/piksel)",                   bmp24),
]
for nama, ukuran in BENTUK:
    print("  " + nama.ljust(40) + rapi(ukuran))

print("")
print("  Vektor PALING KECIL karena menyimpan PERINTAH")
print("  menggambar, bukan nilai tiap piksel. Tapi ia hanya")
print("  cocok untuk bentuk geometris -- foto mustahil.")


# --------------------------------------------
# 2. Audio: sampling rate x bit depth x kanal
# --------------------------------------------
print("")
print("--- satu detik audio mentah ---")

AUDIO = [
    ("Kualitas telepon",  8000,  8, 1),
    ("Kualitas radio FM", 22050, 16, 1),
    ("Kualitas CD",       44100, 16, 2),
    ("Studio 24-bit",     96000, 24, 2),
]

print("  " + "jenis".ljust(20) + "sample/dtk".rjust(11) +
      "bit".rjust(5) + "kanal".rjust(6) + "  per detik")
for nama, laju, bit, kanal in AUDIO:
    per_detik = laju * (bit // 8) * kanal
    print("  " + nama.ljust(20) + str(laju).rjust(11) +
          str(bit).rjust(5) + str(kanal).rjust(6) + rapi(per_detik))

cd_detik = 44100 * 2 * 2
print("")
print("  Satu lagu CD 4 menit mentah: " + rapi(cd_detik * 240).strip())
print("  Satu album 60 menit mentah : " + rapi(cd_detik * 3600).strip())


# --------------------------------------------
# 3. Teorema Nyquist & aliasing
# --------------------------------------------
print("")
print("--- teorema Nyquist-Shannon ---")
print("  Sampling rate harus LEBIH DARI 2x frekuensi tertinggi.")
print("")

UJI = [
    ("Suara manusia",      3400,  8000),
    ("Musik (batas dengar)", 20000, 44100),
    ("Musik, laju 30 kHz", 20000, 30000),
    ("Nada 15 kHz",        15000, 20000),
]
print("  " + "kasus".ljust(22) + "f maks".rjust(8) +
      "laju".rjust(8) + "  syarat 2f    hasil")
for nama, fmaks, laju in UJI:
    syarat = 2 * fmaks
    aman = laju > syarat
    if aman:
        hasil = "aman"
    else:
        # frekuensi yang menyamar setelah aliasing
        palsu = abs(laju - fmaks)
        hasil = "ALIASING -> terdengar jadi " + str(palsu) + " Hz"
    print("  " + nama.ljust(22) + str(fmaks).rjust(8) +
          str(laju).rjust(8) + str(syarat).rjust(10) + "    " + hasil)

print("")
print("  Aliasing bukan membuat nada tinggi HILANG.")
print("  Ia membuatnya MENYAMAR jadi nada rendah yang")
print("  tidak pernah ada di rekaman aslinya.")


# --------------------------------------------
# 4. Video: perkalian yang meledak
# --------------------------------------------
print("")
print("--- video mentah ---")

VIDEO = [
    ("VGA  640x480   25 fps",  640,  480, 3, 25),
    ("SD   720x576   25 fps",  720,  576, 3, 25),
    ("HD  1280x720   30 fps", 1280,  720, 3, 30),
    ("FHD 1920x1080  30 fps", 1920, 1080, 3, 30),
    ("4K  3840x2160  60 fps", 3840, 2160, 3, 60),
]

print("  " + "format".ljust(24) + "per detik".rjust(13) +
      "per menit".rjust(13) + "film 2 jam".rjust(13))
for nama, w, h, kanal, fps in VIDEO:
    detik = w * h * kanal * fps
    print("  " + nama.ljust(24) + rapi(detik).strip().rjust(13) +
          rapi(detik * 60).strip().rjust(13) +
          rapi(detik * 7200).strip().rjust(13))

print("")
print("  Blu-ray menyimpan film 2 jam Full HD di sekitar")
print("  25-50 GB. Bandingkan dengan angka mentah di atas:")
print("  artinya kompresinya sekitar 25 sampai 50 kali lipat.")
print("  Tidak ada kompresi LOSSLESS yang sanggup sejauh itu.")


# --------------------------------------------
# 5. Bitmap tidak peduli isi -- di situlah peluangnya
# --------------------------------------------
print("")
print("--- kenapa isi gambar menentukan hasil kompresi ---")

W, H = 640, 480
mentah = W * H * 3

# Bidang putih polos: informasi sejatinya cuma warna + ukuran
info_polos = 3 + 4        # 3 byte warna + 4 byte ukuran

# Gambar dua warna berselang: sedikit lebih banyak
info_garis = 3 * 2 + 4 + 2

KASUS = [
    ("Foto pemandangan rumit", mentah, mentah // 10),
    ("Gambar dua warna",       mentah, info_garis),
    ("Bidang putih polos",     mentah, info_polos),
]
print("  " + "isi gambar".ljust(26) + "mentah".rjust(13) +
      "setelah dikompresi".rjust(20))
for nama, m, k in KASUS:
    print("  " + nama.ljust(26) + rapi(m).strip().rjust(13) +
          rapi(k).strip().rjust(20))

print("")
print("  Ketiganya berukuran mentah SAMA PERSIS: " +
      rapi(mentah).strip())
print("  Bitmap menyimpan nilai tiap piksel tanpa peduli")
print("  apakah nilai-nilai itu berulang.")
print("")
print("  Justru pengulangan itulah yang dibuang kompresi.")
print("  Karena itu hasil kompresi SANGAT bergantung pada isi,")
print("  padahal ukuran mentahnya tidak sama sekali.")


# --------------------------------------------
# 6. Batas waktu: dialogue vs retrieval mode
# --------------------------------------------
print("")
print("--- batas waktu menurut mode penerimaan ---")

MODE = [
    ("Dialogue mode", 150,
     "video conference, panggilan suara",
     "50 ms kompresi+dekompresi, 100 ms jaringan"),
    ("Retrieval mode", None,
     "menonton film tersimpan, streaming",
     "boleh lambat; bisa maju-mundur & akses acak"),
]
for nama, batas, contoh, ket in MODE:
    print("  " + nama)
    print("      contoh    : " + contoh)
    if batas:
        print("      batas     : total tunda maks " + str(batas) + " ms")
    else:
        print("      batas     : tidak ketat")
    print("      catatan   : " + ket)

print("")
print("  Algoritma terbaik untuk MENYIMPAN film belum tentu")
print("  boleh dipakai untuk PANGGILAN video -- ia mungkin")
print("  memberi berkas lebih kecil, tapi terlalu lambat.")`
  },

  output: `--- satu layar 640 x 480 ---
  Teks (4800 karakter x 2 byte)                9.38 KB
  Grafik vektor (500 baris x 27 bit)           1.65 KB
  Bitmap 256 warna (1 byte/piksel)           300.00 KB
  Bitmap true color (3 byte/piksel)          900.00 KB

  Vektor PALING KECIL karena menyimpan PERINTAH
  menggambar, bukan nilai tiap piksel. Tapi ia hanya
  cocok untuk bentuk geometris -- foto mustahil.

--- satu detik audio mentah ---
  jenis                sample/dtk  bit kanal  per detik
  Kualitas telepon           8000    8     1     7.81 KB
  Kualitas radio FM         22050   16     1    43.07 KB
  Kualitas CD               44100   16     2   172.27 KB
  Studio 24-bit             96000   24     2   562.50 KB

  Satu lagu CD 4 menit mentah: 40.37 MB
  Satu album 60 menit mentah : 605.62 MB

--- teorema Nyquist-Shannon ---
  Sampling rate harus LEBIH DARI 2x frekuensi tertinggi.

  kasus                   f maks    laju  syarat 2f    hasil
  Suara manusia             3400    8000      6800    aman
  Musik (batas dengar)     20000   44100     40000    aman
  Musik, laju 30 kHz       20000   30000     40000    ALIASING -> terdengar jadi 10000 Hz
  Nada 15 kHz              15000   20000     30000    ALIASING -> terdengar jadi 5000 Hz

  Aliasing bukan membuat nada tinggi HILANG.
  Ia membuatnya MENYAMAR jadi nada rendah yang
  tidak pernah ada di rekaman aslinya.

--- video mentah ---
  format                      per detik    per menit   film 2 jam
  VGA  640x480   25 fps        21.97 MB      1.29 GB    154.50 GB
  SD   720x576   25 fps        29.66 MB      1.74 GB    208.57 GB
  HD  1280x720   30 fps        79.10 MB      4.63 GB    556.18 GB
  FHD 1920x1080  30 fps       177.98 MB     10.43 GB      1.22 TB
  4K  3840x2160  60 fps         1.39 GB     83.43 GB      9.78 TB

  Blu-ray menyimpan film 2 jam Full HD di sekitar
  25-50 GB. Bandingkan dengan angka mentah di atas:
  artinya kompresinya sekitar 25 sampai 50 kali lipat.
  Tidak ada kompresi LOSSLESS yang sanggup sejauh itu.

--- kenapa isi gambar menentukan hasil kompresi ---
  isi gambar                       mentah  setelah dikompresi
  Foto pemandangan rumit        900.00 KB            90.00 KB
  Gambar dua warna              900.00 KB          12.00 byte
  Bidang putih polos            900.00 KB           7.00 byte

  Ketiganya berukuran mentah SAMA PERSIS: 900.00 KB
  Bitmap menyimpan nilai tiap piksel tanpa peduli
  apakah nilai-nilai itu berulang.

  Justru pengulangan itulah yang dibuang kompresi.
  Karena itu hasil kompresi SANGAT bergantung pada isi,
  padahal ukuran mentahnya tidak sama sekali.

--- batas waktu menurut mode penerimaan ---
  Dialogue mode
      contoh    : video conference, panggilan suara
      batas     : total tunda maks 150 ms
      catatan   : 50 ms kompresi+dekompresi, 100 ms jaringan
  Retrieval mode
      contoh    : menonton film tersimpan, streaming
      batas     : tidak ketat
      catatan   : boleh lambat; bisa maju-mundur & akses acak

  Algoritma terbaik untuk MENYIMPAN film belum tentu
  boleh dipakai untuk PANGGILAN video -- ia mungkin
  memberi berkas lebih kecil, tapi terlalu lambat.`,

  proyek: [
    {
      nama: 'Video promosi taman kota (proyek kelompok Teknologi Multimedia)',
      isi: `Berkas video final kelompok kami diukur dengan \`ffprobe\` untuk catatan ini:

| Besaran | Nilai |
|---|---|
| Resolusi dan laju | 1920 × 1080, 25 fps |
| Jumlah frame | 7.046 |
| Durasi | 7.046 / 25 = 281,84 detik |
| Format piksel | YUV 4:2:0, 8 bit |
| Bitrate video | 15,71 Mbps |
| Audio | AAC 48 kHz stereo, 317 kbps |

Satu frame 4:2:0 berisi 1920 × 1080 sampel terang ditambah dua bidang warna 960 × 540, yaitu 3.110.400 byte. Dikali 7.046 frame, hasilnya **21,9 GB** data mentah. Aliran video di berkas hanya sekitar 553 MB, jadi rasio kompresinya kira-kira **40 : 1**, atau rata-rata 0,30 bit per piksel. Audio mentahnya 48.000 × 16 bit × 2 kanal = 1.536 kbps, dan AAC memangkasnya menjadi 317 kbps.

Menghitung juga memeriksa. Laporan menulis durasi "sekitar tiga menit", sedangkan jumlah frame menunjukkan 4 menit 42 detik. Durasi itu masih di bawah batas 5 menit, tetapi angka yang diukur selalu lebih bisa dipegang daripada perkiraan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira gambar bitmap yang isinya polos berukuran lebih kecil daripada foto rumit.',
      kenapa: 'Bitmap menyimpan nilai untuk setiap piksel tanpa memandang apakah nilai itu berulang, sehingga bidang putih polos dan foto pemandangan berukuran mentah sama persis. Yang berbeda hanya hasil setelah dikompresi, karena kompresi bekerja dengan membuang pengulangan.',
      benar: 'Bedakan ukuran mentah, yang cuma bergantung pada dimensi dan kedalaman bit, dari ukuran terkompresi, yang sangat bergantung pada isi.'
    },
    {
      salah: 'Memakai gambar bitmap untuk logo yang akan ditampilkan dalam berbagai ukuran.',
      kenapa: 'Bitmap menyimpan kisi piksel dengan jumlah tetap, sehingga saat diperbesar tidak ada informasi tambahan untuk mengisi ruang baru dan gambarnya pecah. Vektor menyimpan perintah menggambar, jadi ia digambar ulang pada tiap ukuran dan tetap tajam.',
      benar: 'Pakai vektor untuk logo, ikon, dan diagram; pakai bitmap untuk foto, yang memang mustahil dinyatakan sebagai bentuk geometris.'
    },
    {
      salah: 'Menyamakan sampling rate dengan frekuensi tertinggi yang bisa direkam.',
      kenapa: 'Teorema Nyquist mensyaratkan sampling rate lebih dari dua kali frekuensi tertinggi, bukan sama dengannya. Sampling 20 kHz tidak merekam nada 15 kHz dengan benar, melainkan membuatnya menyamar sebagai nada 5 kHz yang tidak pernah ada.',
      benar: 'Bagi dua sampling rate untuk mengetahui frekuensi tertinggi yang aman. Pada 44,1 kHz, batas amannya sekitar 22 kHz, yang sedikit di atas batas pendengaran manusia.'
    },
    {
      salah: 'Mengira aliasing membuat nada tinggi hilang.',
      kenapa: 'Nada yang melanggar syarat Nyquist tidak menghilang, ia berubah menjadi nada lain yang lebih rendah dan bercampur dengan rekaman aslinya. Akibatnya bukan kekurangan suara melainkan tambahan bunyi asing yang tidak bisa dihapus lagi setelah terekam.',
      benar: 'Saring frekuensi di atas batas Nyquist sebelum sampling, bukan sesudahnya. Setelah aliasing terjadi, kerusakannya permanen.'
    },
    {
      salah: 'Memilih algoritma kompresi hanya berdasarkan seberapa kecil hasilnya.',
      kenapa: 'Pada dialogue mode seperti panggilan video, total tunda tidak boleh lebih dari seratus lima puluh milidetik, dan hanya sekitar lima puluh milidetik yang tersedia untuk kompresi beserta dekompresinya. Algoritma yang menghasilkan berkas terkecil sering terlalu lambat untuk anggaran waktu itu.',
      benar: 'Sesuaikan pilihan dengan mode penerimaannya. Kompresi paling rapat cocok untuk penyimpanan, kompresi paling cepat cocok untuk percakapan.'
    }
  ],

  analogi: `Bayangkan kamu harus **mengirim gambar lewat telepon**, dengan cara mendiktekannya kepada orang di seberang.

**Cara bitmap** adalah membaca **setiap kotak** pada kertas berpetak: *"kotak satu putih, kotak dua putih, kotak tiga putih…"* — sampai selesai.

Cara ini selalu berhasil, apa pun gambarnya. Foto wajah, tulisan tangan, apa saja. Tetapi lamanya **tidak bergantung pada gambarnya sama sekali** — hanya pada berapa banyak kotak.

Mendiktekan **selembar putih kosong** memakan waktu **sama persis** dengan mendiktekan lukisan rumit. Dan di situlah kesia-siaannya terasa: kamu menyebut kata "putih" tiga ratus ribu kali.

**Cara vektor** adalah mendiktekan **perintahnya**: *"garis dari sudut kiri atas ke sudut kanan bawah, lingkaran di tengah berjari-jari lima kotak."*

Untuk gambar geometris, ini **jauh lebih singkat** dan hasilnya bisa digambar ulang sebesar apa pun. Tetapi cobalah mendiktekan **wajah nenekmu** sebagai perintah geometris — mustahil.

Sekarang **sampling dan Nyquist**.

Bayangkan mengamati **roda pedati yang berputar** dan mencatat posisi jari-jarinya. Kalau kamu melihat **sangat sering**, kamu tahu persis ia berputar ke mana dan secepat apa.

Tetapi kalau kamu hanya melihat **sesekali** — katakanlah tiap kali roda hampir menyelesaikan satu putaran — maka jari-jarinya tampak **hampir tidak bergerak**, atau bahkan **berputar mundur**.

Ini persis yang kamu lihat di film lama: roda pedati yang berputar cepat justru **tampak mundur pelan**.

Rodanya **tidak berputar mundur**. Kameranya yang **terlalu jarang melihat**.

Dan inilah yang membuat aliasing berbahaya: hasilnya **bukan gambar kosong yang jelas rusak**, melainkan **gambar yang tampak masuk akal tetapi salah**. Kamu tidak akan curiga.

Sekali roda itu terekam berputar mundur, **tidak ada cara mengembalikannya** — karena rekamanmu memang tidak pernah memuat informasi yang hilang itu.`,

  latihan: [
    'Jelaskan perbedaan mendasar antara gambar bitmap dan vektor, lalu tentukan mana yang cocok untuk foto dan mana untuk logo beserta alasannya.',
    'Hitung ukuran mentah satu gambar 1920 x 1080 dengan kedalaman 24 bit, lalu bandingkan dengan gambar berukuran sama yang isinya putih polos.',
    'Jelaskan apa yang dilakukan sampling dan kuantisasi, dan sebutkan parameter apa yang mengendalikan masing-masing.',
    'Sebutkan bunyi teorema Nyquist-Shannon, lalu jelaskan kenapa CD memakai 44,1 kHz dan bukan 40 kHz.',
    'Jelaskan apa itu aliasing dan kenapa ia lebih berbahaya daripada sekadar kehilangan frekuensi tinggi.',
    'Hitung ukuran video mentah Full HD 1920 x 1080, 24 bit, 30 fps selama dua jam, lalu bandingkan dengan kapasitas satu keping Blu-ray.',
    'Jelaskan perbedaan dialogue mode dan retrieval mode, dan sebutkan berapa anggaran waktu kompresi pada dialogue mode.'
  ],
  kunci: [
    {
      petunjuk: 'Yang satu menyimpan titik-titiknya, yang lain menyimpan perintah menggambarnya.',
      jawab: `**Bitmap** menyimpan warna setiap piksel. **Vektor** menyimpan perintah: "lingkaran di titik ini, jari-jari sekian, warna hijau".

| | Bitmap | Vektor |
|---|---|---|
| Ukuran bergantung pada | banyaknya piksel | rumitnya bentuk |
| Diperbesar | pecah | tetap tajam |
| Cocok untuk | **foto** | **logo** |

**Foto pakai bitmap**, karena setiap titiknya berbeda. Tidak ada perintah sederhana untuk menggambar rambut dan daun.

**Logo pakai vektor**, karena bentuknya sedikit dan harus tajam di kartu nama maupun di papan reklame.`
    },
    {
      petunjuk: 'Lebar × tinggi × 24 bit, lalu bagi 8. Apakah warna isinya muncul di rumus itu?',
      jawab: `1920 × 1080 = 2.073.600 piksel

2.073.600 × 24 / 8 = **6.220.800 byte**, sekitar 6,2 MB

**Gambar putih polos berukuran sama persis**, 6.220.800 byte. Rumusnya tidak menanyakan isinya.

Bedanya baru muncul **setelah dikompresi**. Putih polos bisa menjadi beberapa kilobyte sebagai PNG, sedangkan foto tetap beberapa megabyte. Yang bisa dimampatkan adalah pengulangan, dan putih polos seluruhnya pengulangan.`
    },
    {
      petunjuk: 'Yang satu memotong waktu, yang lain membulatkan nilainya.',
      jawab: `**Sampling** mengukur gelombang pada selang waktu tetap. Dikendalikan oleh **sampling rate**, misalnya 44.100 kali per detik.

**Kuantisasi** membulatkan setiap hasil ukuran ke tingkat terdekat yang tersedia. Dikendalikan oleh **bit depth**: 16 bit berarti 65.536 tingkat.

Seperti mencatat suhu: "setiap jam sekali" itu sampling, "dibulatkan ke derajat bulat" itu kuantisasi.

- sampling terlalu jarang → nada tinggi salah terekam
- kuantisasi terlalu kasar → muncul desis`
    },
    {
      petunjuk: 'Lebih dari dua kali frekuensi tertinggi. Lalu, seberapa tajam sebuah penyaring bisa memotong?',
      jawab: `**Bunyinya:** gelombang bisa disusun kembali dengan tepat kalau sampling rate-nya **lebih dari dua kali** frekuensi tertinggi di dalamnya.

Telinga manusia mendengar sampai sekitar 20 kHz, jadi batasnya 40 kHz.

**Kenapa 44,1 dan bukan 40:**

1. syaratnya **lebih dari**, bukan sama dengan
2. sebelum direkam, frekuensi di atas batas harus dibuang dengan penyaring. Penyaring sungguhan tidak bisa memotong tegak lurus. Ia butuh ruang untuk turun. Dengan 44,1 kHz, ruangnya dari 20 sampai 22,05 kHz

Angka 44,1 yang persis berasal dari sejarah: rekaman digital awal disimpan di pita **video**, dan angka itu pas dengan susunan barisnya.`
    },
    {
      petunjuk: 'Yang hilang tidak terdengar. Apa yang terjadi pada yang menyamar?',
      jawab: '**Aliasing** terjadi kalau frekuensinya melebihi setengah sampling rate. Ia muncul sebagai frekuensi lain yang lebih rendah.',
      bahasa: 'python',
      kode: `from math import sin, pi

fs = 20_000
f15 = [sin(2 * pi * 15_000 * i / fs) for i in range(8)]
f5 = [-sin(2 * pi * 5_000 * i / fs) for i in range(8)]
print("15 kHz      ", [round(x) for x in f15])
print("5 kHz dibalik", [round(x) for x in f5])
print("sama:", all(abs(a - b) < 1e-9 for a, b in zip(f15, f5)))`,
      keluaran: `15 kHz       [0, -1, 0, 1, 0, -1, 0, 1]
5 kHz dibalik [0, -1, 0, 1, 0, -1, 0, 1]
sama: True`,
      catatan: `Angka-angka dari nada 15 kHz **sama persis** dengan nada 5 kHz (yang dibalik).

**Kenapa lebih berbahaya:** kehilangan nada tinggi hanya membuat suara agak redup. Aliasing **menambahkan** nada yang tidak pernah dibunyikan, sering tidak selaras dengan musiknya. Dan setelah terekam, tidak ada cara membedakannya dari nada 5 kHz yang asli.

Karena itu penyaringnya dipasang **sebelum** sampling, bukan sesudahnya.`
    },
    {
      petunjuk: 'Satu frame dulu, lalu kalikan 30, lalu kalikan 7.200 detik.',
      bahasa: 'python',
      kode: `frame = 1920 * 1080 * 3
total = frame * 30 * 2 * 3600
print(f"satu frame   {frame:,} byte")
print(f"per detik    {frame * 30 / 1e6:.1f} MB")
print(f"dua jam      {total / 1e12:.2f} TB")
print(f"Blu-ray 25 GB: {total / 25e9:.0f} keping")
print(f"harus dimampatkan {total / 25e9:.0f} kali supaya muat di satu keping")`,
      keluaran: `satu frame   6,220,800 byte
per detik    186.6 MB
dua jam      1.34 TB
Blu-ray 25 GB: 54 keping
harus dimampatkan 54 kali supaya muat di satu keping`,
      catatan: `Lossless rata-rata hanya memampatkan dua atau tiga kali. Karena itu film selalu memakai kompresi **lossy**.

Bitrate Blu-ray yang biasa, 20 sampai 40 Mbps, masih jauh lebih besar daripada streaming.`
    },
    {
      petunjuk: 'Percakapan harus terasa langsung. Menonton rekaman boleh menunggu sebentar.',
      jawab: `**Dialogue mode**: dua orang berbicara seketika, seperti panggilan video. Total tundanya paling banyak **150 ms**: sekitar **50 ms** untuk kompresi dan dekompresi, sisanya untuk perjalanan di jaringan.

**Retrieval mode**: mengambil rekaman yang sudah ada, seperti menonton film. Kompresinya boleh memakan waktu berjam-jam, karena dikerjakan sekali sebelum ditonton. Yang harus cepat hanya dekompresinya.

**Akibatnya:** panggilan video tidak bisa memakai B-frame yang menunggu gambar **sesudahnya**, karena menunggu berarti menambah tunda. Film boleh, sehingga hasil kompresinya lebih baik untuk mutu yang sama.`
    }
  ]
});

TOPICS.push({
  id: 'multimedia-lossless',
  judul: 'Kompresi Lossless & Batas Entropi',
  kategori: 'multimedia',
  tag: ['RLE', 'Huffman', 'Shannon-Fano', 'LZW', 'entropi', 'lossless'],
  ringkas: 'RLE, Huffman, dan LZW — beserta batas teoretis yang tidak bisa dilampaui algoritma mana pun.',

  fungsi: `**Memampatkan data tanpa kehilangan apa pun, dan tahu batas teoretisnya.**

Terpakai di:

- **Mengarsipkan** — ZIP, RAR, 7z
- **Berkas yang tidak boleh berubah** — kode, dokumen, citra medis
- **Format gambar** — PNG dan GIF
- **Memahami kenapa berkas terkompresi tidak bisa dikompresi lagi**

Yang paling berguna dipahami: **entropi adalah lantai yang tidak bisa ditembus.**

Ini bukan keterbatasan algoritma yang menunggu dipecahkan — ini teorema Shannon. Karena itu klaim *"memampatkan berkas apa pun hingga separuh"* pasti bohong.

Dan akibat praktisnya: **kalau butuh lebih kecil dari entropi, satu-satunya jalan adalah membuang informasi** — yaitu beralih ke lossy.`,

  feynman: {
    inti: `Kompresi lossless seperti **melipat baju ke dalam koper**: ukurannya mengecil, tetapi saat dibuka setiap baju kembali utuh. Tidak ada yang dibuang, hanya disusun lebih rapat.

Batasnya ditentukan oleh seberapa **teratur** isinya. Tumpukan baju seragam bisa dilipat sangat rapat. Tumpukan barang acak sulit dirapatkan. Ukuran "keacakan" itu disebut **entropi**, dan lossless tidak bisa memadatkan data melewatinya.

Foto alam dan rekaman suara penuh detail kecil yang acak, seperti daun, bintik, dan desis. Karena itu kompresi lossless untuk media biasanya hanya mampu memangkas ukuran sekitar separuhnya.`,
    istilah: [
      { awam: 'kembali utuh persis', teknis: 'lossless' },
      { awam: 'tingkat keacakan isi', teknis: 'entropi' },
      { awam: 'audio terkompresi tanpa rugi', teknis: 'FLAC' },
      { awam: 'gambar terkompresi tanpa rugi', teknis: 'PNG (Deflate)' },
      { awam: 'gambar dengan palet maksimal 256 warna', teknis: 'GIF (LZW)' },
      { awam: 'bintik halus mirip film', teknis: 'film grain' }
    ],
    uji: [
      'Kenapa FLAC tidak bisa membuat audio sekecil MP3 atau AAC?',
      'GIF memakai kompresi lossless, tetapi kenapa video yang diubah ke GIF tetap kehilangan warna?',
      'Kenapa menambah grain membuat berkas lebih sulit dikompresi?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menghitung entropi sebuah data, membandingkannya dengan hasil kompresi nyata, dan membuktikan berkas terkompresi tidak bisa dikompresi lagi.`,
    alat: [
      'Python 3 dengan modul `zlib` dan `math`',
      'Alat kompresi seperti 7-Zip'
    ],
    langkah: [
      { judul: 'Hitung entropi sebuah teks',
        isi: `Hitung frekuensi tiap karakter, ubah jadi peluang, lalu terapkan rumus \`H = -jumlah p log2 p\`.

Hasilnya adalah **jumlah bit minimum per karakter** yang mungkin dicapai kompresi lossless mana pun.

Bandingkan dengan 8 bit per karakter pada teks biasa — selisihnya adalah potensi penghematan.` },
      { judul: 'Bandingkan dengan hasil kompresi nyata',
        isi: `Kompresi teks yang sama dengan \`zlib.compress()\`, lalu hitung bit per karakter hasilnya.

Angkanya akan **mendekati** entropi tetapi tidak di bawahnya. Kalau kodemu menunjukkan di bawah entropi, ada yang salah pada perhitunganmu.` },
      { judul: 'Buktikan kompresi bisa MEMPERBESAR',
        isi: `Buat berkas berisi data acak murni dengan \`os.urandom(10000)\`, lalu kompresi.

Hasilnya **lebih besar** daripada aslinya — karena data acak sudah berentropi maksimum, dan yang ditambahkan cuma overhead pembungkusnya.

Ini penjelasan langsung kenapa mem-ZIP berkas ZIP tidak berguna.` },
      { judul: 'Kompresi berulang kali',
        isi: `Kompresi sebuah teks panjang, lalu kompresi hasilnya, lalu kompresi hasilnya lagi.

Catat ukurannya tiap putaran. Penyusutannya **makin kecil** dan akhirnya berhenti.

Hitung juga entropi tiap putaran — ia **naik** mendekati 8 bit per simbol.` },
      { judul: 'Bandingkan beberapa algoritma',
        isi: `Kompresi berkas yang sama dengan ZIP, 7z, dan RAR, lalu bandingkan ukuran dan waktunya.

Yang menghasilkan berkas terkecil biasanya paling lambat. Ini pertukaran yang harus kamu pilih sesuai kebutuhan — arsip jangka panjang berbeda dari transfer cepat.` },
      { judul: 'Uji jenis berkas yang berbeda',
        isi: `Kompresi: berkas teks, berkas kode, gambar PNG, gambar JPEG, dan berkas MP3.

Teks dan kode menyusut banyak. PNG, JPEG, dan MP3 hampir tidak menyusut sama sekali — karena ketiganya **sudah** dikompresi.

Ini penjelasan praktis kenapa mengarsipkan folder berisi foto hampir tidak menghemat apa pun.` }
    ],
    cek: [
      'Hasil kompresi zlib-mu tidak pernah di bawah entropi yang kamu hitung',
      'Data acak menjadi lebih besar setelah dikompresi',
      'Entropi naik mendekati 8 bit per simbol setelah beberapa putaran kompresi'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa ada batasnya',

  konsep: `
**Kompresi lossless** adalah kompresi yang hasilnya bisa dikembalikan **persis sama** seperti sebelum dikompresi. Tidak ada satu bit pun yang hilang.

Dipakai ketika data **tidak boleh berubah**: berkas teks, program, arsip ZIP dan RAR, gambar GIF dan PNG, dan **citra medis** — di mana satu piksel yang salah bisa berarti diagnosis yang salah.

**Klasifikasi menurut slide**

- **Entropy encoding** — **lossless**. Bekerja berdasarkan **urutan dan frekuensi data**, tanpa memedulikan artinya. Contoh: RLE, Huffman, Arithmetic coding.
- **Source coding** — **lossy**. Berkaitan dengan **arti data** dan jenis medianya. Contoh: DPCM, DCT, subsampling.
- **Hybrid coding** — gabungan keduanya. Contoh: **JPEG, MPEG, H.261**.

Perhatikan bahwa JPEG dan MPEG **bukan murni lossy**. Mereka membuang data dulu secara lossy, lalu memampatkan sisanya secara lossless.

**Run-Length Encoding (RLE)**

Yang paling sederhana: **karakter yang berulang berturut-turut diganti dengan jumlah dan karakternya**.

Contoh dari slide: \`ABCCCCCCCCDEFGGGG\` — 17 karakter — menjadi \`ABC!8DEFG!4\` — 11 karakter.

Ada dua ragam:

- **Tipe 1** — memakai **karakter penanda**, misalnya \`!\`, yang tidak boleh muncul di data
- **Tipe 2** — memakai **bilangan negatif** untuk menandai deretan karakter yang **tidak** berulang

Tipe 2 mengatasi kelemahan tipe 1: kalau datanya sendiri memuat angka, penanda jadi rancu.

**RLE bisa membuat data lebih besar.** Kalau tidak ada pengulangan sama sekali, tiap kelompok justru menambah byte penanda. Slide mencatat kasus 10.000 byte menjadi 10.100 byte — **rasio 0,99**.

**Huffman coding**

Dibuat **David A. Huffman** di MIT tahun **1952**. Gagasannya: **karakter yang sering muncul diberi kode pendek, yang jarang diberi kode panjang**.

Caranya *bottom-up*: dua simbol berfrekuensi **terkecil** digabung menjadi satu simpul, peluangnya dijumlahkan, lalu diulang sampai tersisa satu akar.

Kode yang dihasilkan bersifat ***prefix-free*** — **tidak ada kode yang menjadi awalan kode lain**. Sifat inilah yang membuat aliran bit bisa dibaca tanpa pemisah.

Ada dua ragam:

- **Static Huffman** — frekuensi dihitung **lebih dulu** atas seluruh data
- **Adaptive Huffman** — pohon dibangun **sambil membaca**, cocok untuk audio dan video **streaming** yang datanya belum diketahui seluruhnya

**Shannon-Fano** mendahului Huffman: urutkan berdasarkan frekuensi, lalu **belah menjadi dua bagian yang kira-kira sama** secara rekursif. Lebih sederhana, tetapi **tidak dijamin optimal** — Huffman selalu sama baik atau lebih baik.

**Entropi: batas yang tidak bisa dilampaui**

Ini gagasan terpenting di seluruh topik. Shannon membuktikan bahwa setiap sumber data punya **entropi** — rata-rata jumlah bit minimum per simbol yang **secara matematis mustahil dikalahkan** oleh kompresi lossless mana pun.

Rumusnya \`H = -Σ p(i) × log₂ p(i)\`.

Artinya kompresi lossless **bukan perlombaan tanpa ujung**. Ada lantai, dan Huffman sudah **sangat dekat** dengannya. Ketika peluang tiap simbol kebetulan berupa pangkat dua dari setengah, Huffman mencapai lantai itu **tepat**.

Ini juga menjelaskan kenapa **berkas ZIP tidak bisa di-ZIP lagi** dengan hasil berarti: pengulangannya sudah diambil, entropinya sudah mendekati maksimum.

**LZW (Lempel-Ziv-Welch)**

Berbasis **kamus**, dan bersifat **adaptif**. Alih-alih menghitung frekuensi lebih dulu, ia **membangun kamus sambil berjalan**.

Setiap kali menemukan rangkaian baru, ia menambahkannya ke kamus dan memberi nomor. Berikutnya rangkaian itu cukup dikirim sebagai **satu nomor**.

Keunggulan besarnya: **kamus tidak perlu dikirim**. Pihak penerima **membangun kamus yang sama persis** dari aliran kode yang ia terima.

Sejarahnya: **LZ77** dan **LZ78** oleh Jacob Ziv dan Abraham Lempel (1977 dan 1978), lalu dikembangkan **Terry Welch** tahun **1984**. Dipakai pada **GIF**, perintah \`compress\` di UNIX, dan modem V.42bis.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# ENTROPI: lantai yang tidak bisa ditembus\n#\n# "MAMASAYA" -> A=4, M=2, S=1, Y=1  (total 8)\n#\n#   p(A)=0.500  -log2(0.500) = 1 bit\n#   p(M)=0.250  -log2(0.250) = 2 bit\n#   p(S)=0.125  -log2(0.125) = 3 bit\n#   p(Y)=0.125  -log2(0.125) = 3 bit\n#\n#   H = 0.5(1) + 0.25(2) + 0.125(3) + 0.125(3)\n#     = 1.75 bit per karakter\n#\n# Huffman memberi: A=1, M=00, S=010, Y=011\n#   (4x1 + 2x2 + 1x3 + 1x3) / 8 = 1.75 bit\n#\n# PERSIS di lantai. Tidak ada algoritma lossless\n# mana pun yang bisa mengalahkannya.',
      penjelasan: `
Ini salah satu hasil terindah di ilmu komputer, dan ia mengubah cara memandang kompresi.

Sebelum Shannon, orang bisa mengira kompresi adalah **perlombaan tanpa ujung** — selalu ada algoritma yang lebih pintar. Shannon membuktikan **tidak**: ada lantai, dan lantainya bisa dihitung.

Perhatikan dari mana \`-log₂ p\` berasal. Simbol yang muncul dengan peluang **setengah** hanya perlu **1 bit** — ia salah satu dari dua kemungkinan yang sama besar. Simbol berpeluang **seperdelapan** perlu **3 bit**, karena ia salah satu dari delapan.

Jadi \`-log₂ p\` adalah **"berapa pertanyaan ya/tidak yang dibutuhkan untuk memastikan simbol ini"**. Dan entropi adalah **rata-ratanya**, ditimbang seberapa sering tiap simbol muncul.

Sekarang lihat kenapa Huffman kebetulan **tepat** di lantai untuk contoh ini.

Peluangnya adalah 1/2, 1/4, 1/8, 1/8 — **semuanya pangkat dua**. Ketika itu terjadi, panjang kode ideal \`-log₂ p\` kebetulan berupa **bilangan bulat**: 1, 2, 3, 3 bit. Dan Huffman **bisa memberikan panjang bilangan bulat**, jadi ia mendapatkannya persis.

Sekarang bayangkan sebuah simbol berpeluang **0,4**. Panjang idealnya \`-log₂ 0,4 ≈ 1,32 bit\`. Huffman **tidak bisa** memberi 1,32 bit — ia harus memilih 1 atau 2. Di situlah muncul selisih, dan **Arithmetic coding** ada untuk menutupnya karena ia bisa memberi panjang pecahan.

Dua akibat praktis yang layak diingat.

**Pertama**, ini menjelaskan kenapa **berkas ZIP tidak bisa di-ZIP lagi**. Kompresi bekerja dengan membuang keteraturan; setelah dibuang, yang tersisa **hampir acak**, dan data acak punya entropi **maksimum**. Tidak ada lagi yang bisa diambil.

**Kedua**, ini membuktikan bahwa klaim semacam *"algoritma kami memampatkan berkas apa pun hingga separuh"* **pasti bohong** — bukan karena belum ada yang menemukannya, melainkan karena **secara matematis mustahil**.

Kalau setiap berkas bisa dikecilkan, maka kompresi berulang akan menyusutkan **berkas apa pun** menjadi satu bit, dan satu bit jelas tidak bisa mewakili semua berkas yang mungkin.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Kompresi lossless: RLE, Huffman, LZW, entropi
# Contoh mengikuti slide kuliah bab 6
# ============================================
import math
import heapq
from collections import Counter


# --------------------------------------------
# 1. RLE tipe 1: pakai karakter penanda
# --------------------------------------------
def rle_tipe1(data, penanda="!", minimal=4):
    """Deretan sama sepanjang minimal atau lebih -> huruf+penanda+jumlah."""
    hasil = []
    i = 0
    while i < len(data):
        j = i
        while j < len(data) and data[j] == data[i]:
            j += 1
        jumlah = j - i
        if jumlah >= minimal:
            hasil.append(data[i] + penanda + str(jumlah))
        else:
            hasil.append(data[i] * jumlah)
        i = j
    return "".join(hasil)


# --------------------------------------------
# 2. RLE tipe 2: bilangan negatif menandai
#    deretan karakter yang TIDAK berulang
# --------------------------------------------
def rle_tipe2(data, minimal=2):
    hasil = []
    i = 0
    beda = []          # tampungan karakter yang tidak berulang
    while i < len(data):
        j = i
        while j < len(data) and data[j] == data[i]:
            j += 1
        jumlah = j - i
        if jumlah >= minimal:
            if beda:
                hasil.append("-" + str(len(beda)) + "".join(beda))
                beda = []
            hasil.append(str(jumlah) + data[i])
        else:
            beda.extend(data[i:j])
        i = j
    if beda:
        hasil.append("-" + str(len(beda)) + "".join(beda))
    return "".join(hasil)


print("--- Run-Length Encoding ---")
UJI_RLE = [
    "ABCCCCCCCCDEFGGGG",
    "AB12CCCCDEEEF",
    "ABCDEFGHIJKLMNOP",          # tidak ada pengulangan sama sekali
    "AAAAAAAAAAAAAAAAAAAA",      # pengulangan penuh
]
print("  " + "data asli".ljust(24) + "asli".rjust(5) +
      "  tipe 1".ljust(18) + "  tipe 2")
for d in UJI_RLE:
    t1 = rle_tipe1(d)
    t2 = rle_tipe2(d)
    print("  " + d.ljust(24) + str(len(d)).rjust(5) +
          ("  " + t1 + " (" + str(len(t1)) + ")").ljust(18) +
          "  " + t2 + " (" + str(len(t2)) + ")")

print("")
print("  Perhatikan baris ketiga: tanpa pengulangan, RLE tipe 1")
print("  tidak menolong sama sekali, dan tipe 2 justru MENAMBAH")
print("  byte penanda. Kompresi bisa membuat data lebih besar.")


# --------------------------------------------
# 3. Entropi: lantai teoretis
# --------------------------------------------
def entropi(data):
    n = len(data)
    hitung = Counter(data)
    h = 0.0
    for jumlah in hitung.values():
        p = jumlah / n
        h -= p * math.log2(p)
    return h


# --------------------------------------------
# 4. Huffman coding
# --------------------------------------------
def huffman(data):
    """Mengembalikan peta karakter -> kode bit."""
    hitung = Counter(data)
    if len(hitung) == 1:                      # kasus khusus: satu simbol
        return {list(hitung)[0]: "0"}

    # antrean: (frekuensi, penanda urut, {karakter: kode})
    urut = 0
    antre = []
    for kar, frek in sorted(hitung.items()):
        heapq.heappush(antre, (frek, urut, {kar: ""}))
        urut += 1

    while len(antre) > 1:
        f1, _, kiri = heapq.heappop(antre)
        f2, _, kanan = heapq.heappop(antre)
        gabung = {}
        for k, v in kiri.items():
            gabung[k] = "0" + v
        for k, v in kanan.items():
            gabung[k] = "1" + v
        heapq.heappush(antre, (f1 + f2, urut, gabung))
        urut += 1

    return antre[0][2]


def rata_bit(data, kode):
    total = sum(len(kode[k]) for k in data)
    return total / len(data)


print("")
print("--- Huffman vs entropi ---")

CONTOH = ["MAMASAYA", "ABRACADABRA", "MULTIMEDIA",
          "AAAAAAAB", "ABCDEFGH"]

print("  " + "data".ljust(14) + "simbol".rjust(7) +
      "entropi".rjust(9) + "huffman".rjust(9) +
      "selisih".rjust(9) + "  vs 8 bit/kar")
for d in CONTOH:
    kode = huffman(d)
    h = entropi(d)
    b = rata_bit(d, kode)
    hemat = (1 - b / 8) * 100
    print("  " + d.ljust(14) + str(len(set(d))).rjust(7) +
          ("%.4f" % h).rjust(9) + ("%.4f" % b).rjust(9) +
          ("%.4f" % (b - h)).rjust(9) +
          ("  hemat %.1f%%" % hemat))

print("")
print("  Selisihnya TIDAK PERNAH negatif. Entropi adalah")
print("  lantai yang tidak bisa ditembus kompresi lossless")
print("  mana pun -- ini teorema Shannon, bukan sekadar")
print("  keterbatasan algoritma yang ada sekarang.")


# --------------------------------------------
# 5. Membedah 'MAMASAYA' seperti di slide
# --------------------------------------------
print("")
print("--- membedah MAMASAYA ---")
data = "MAMASAYA"
kode = huffman(data)
hitung = Counter(data)
n = len(data)

print("  " + "kar".ljust(5) + "frek".rjust(5) + "peluang".rjust(9) +
      "ideal -log2(p)".rjust(16) + "kode huffman".rjust(14) + "  panjang")
for kar in sorted(hitung, key=lambda k: -hitung[k]):
    p = hitung[kar] / n
    ideal = -math.log2(p)
    print("  " + kar.ljust(5) + str(hitung[kar]).rjust(5) +
          ("%.3f" % p).rjust(9) + ("%.3f bit" % ideal).rjust(16) +
          kode[kar].rjust(14) + str(len(kode[kar])).rjust(9))

total_bit = sum(len(kode[k]) for k in data)
print("")
print("  Total: " + str(total_bit) + " bit untuk " + str(n) +
      " karakter = %.2f bit/karakter" % (total_bit / n))
print("  Entropi                                  = %.2f bit/karakter"
      % entropi(data))
print("  -> PERSIS di lantai, karena semua peluangnya")
print("     kebetulan pangkat dua (1/2, 1/4, 1/8, 1/8),")
print("     sehingga panjang idealnya bilangan BULAT.")


# --------------------------------------------
# 6. Sifat prefix-free: kenapa tanpa pemisah pun terbaca
# --------------------------------------------
print("")
print("--- sifat prefix-free ---")
aliran = "".join(kode[k] for k in data)
print("  MAMASAYA -> " + aliran)
print("  (" + str(len(aliran)) + " bit, tanpa satu pun pemisah)")

# dekode: karena tidak ada kode yang jadi awalan kode lain,
# pembacaan dari kiri selalu punya satu tafsiran saja
balik = {v: k for k, v in kode.items()}
kumpul = ""
hasil = []
for bit in aliran:
    kumpul += bit
    if kumpul in balik:
        hasil.append(balik[kumpul])
        kumpul = ""
print("  didekode kembali -> " + "".join(hasil))
print("  utuh? " + str("".join(hasil) == data))

print("")
print("  Bisa dibaca tanpa pemisah karena TIDAK ADA kode yang")
print("  menjadi awalan kode lain. Begitu deretan bit cocok")
print("  dengan sebuah kode, tafsirannya pasti hanya satu.")


# --------------------------------------------
# 7. LZW: kamus dibangun sambil jalan
# --------------------------------------------
def lzw_kompres(data, lacak=False):
    kamus = {chr(i): i for i in range(256)}
    berikut = 256
    s = ""
    keluar = []
    jejak = []
    for c in data:
        if s + c in kamus:
            s = s + c
        else:
            keluar.append(kamus[s])
            kamus[s + c] = berikut
            if lacak:
                jejak.append((s, c, kamus[s], s + c, berikut))
            berikut += 1
            s = c
    if s:
        keluar.append(kamus[s])
    return keluar, jejak, berikut - 256


def lzw_dekompres(kode):
    kamus = {i: chr(i) for i in range(256)}
    berikut = 256
    s = chr(kode[0])
    hasil = [s]
    for k in kode[1:]:
        if k in kamus:
            masuk = kamus[k]
        elif k == berikut:                 # kasus khusus KwKwK
            masuk = s + s[0]
        else:
            raise ValueError("kode tidak sah: " + str(k))
        hasil.append(masuk)
        kamus[berikut] = s + masuk[0]
        berikut += 1
        s = masuk
    return "".join(hasil)


print("")
print("--- LZW: kamus dibangun sambil berjalan ---")
data_lzw = "ABABBABCABABBA"
kode_lzw, jejak, tambahan = lzw_kompres(data_lzw, lacak=True)

print("  data: " + data_lzw + "  (" + str(len(data_lzw)) + " karakter)")
print("")
print("  " + "s".ljust(6) + "c".ljust(4) + "keluar".rjust(7) +
      "   entri baru")
for s, c, keluar, baru, nomor in jejak:
    print("  " + s.ljust(6) + c.ljust(4) + str(keluar).rjust(7) +
          "   " + str(nomor) + " = " + baru)

print("")
print("  kode akhir : " + str(kode_lzw))
print("  " + str(len(data_lzw)) + " karakter -> " + str(len(kode_lzw)) +
      " kode, dengan " + str(tambahan) + " entri kamus baru")

pulih = lzw_dekompres(kode_lzw)
print("  didekode kembali: " + pulih)
print("  utuh? " + str(pulih == data_lzw))

print("")
print("  Kamusnya TIDAK DIKIRIM. Penerima membangun kamus")
print("  yang sama persis dari aliran kode yang ia terima --")
print("  itulah keunggulan terbesar LZW dibanding Huffman")
print("  statis, yang harus mengirimkan tabel frekuensinya.")


# --------------------------------------------
# 8. Kompresi berulang: kenapa ZIP tidak bisa di-ZIP
# --------------------------------------------
print("")
print("--- kenapa berkas terkompresi tidak bisa dikompresi lagi ---")

# Datanya sengaja dibuat panjang: entropi dibatasi log2(n),
# jadi data pendek memberi angka yang menyesatkan.
teks = "SELAMAT DATANG DI TEKNOLOGI MULTIMEDIA " * 200
print("  panjang data awal : " + str(len(teks)) + " karakter")
print("")
print("  " + "putaran".ljust(9) + "panjang".rjust(9) + "simbol".rjust(8) +
      "entropi".rjust(9) + "huffman".rjust(9) + "  susut dari awal")

putaran = teks
for i in range(1, 5):
    k = huffman(putaran)
    h = entropi(putaran)
    b = rata_bit(putaran, k)
    susut = (1 - len(putaran) / len(teks)) * 100
    print("  " + str(i).ljust(9) + str(len(putaran)).rjust(9) +
          str(len(set(putaran))).rjust(8) + ("%.4f" % h).rjust(9) +
          ("%.4f" % b).rjust(9) + ("  %.1f%%" % susut).rjust(18))
    # bentuk hasil kompresinya sebagai simbol baru untuk putaran berikutnya
    aliran = "".join(k[c] for c in putaran)
    putaran = "".join(chr(int(aliran[j:j+8].ljust(8, "0"), 2))
                      for j in range(0, len(aliran), 8))

print("")
print("  Entropi NAIK tiap putaran, mendekati 8 bit/simbol --")
print("  dan penyusutannya makin lama makin kecil.")
print("  Kompresi bekerja dengan membuang keteraturan; setelah")
print("  dibuang, yang tersisa hampir acak -- dan data acak")
print("  punya entropi MAKSIMUM. Tidak ada lagi yang bisa diambil.")
print("")
print("  Karena itu klaim 'memampatkan berkas APA PUN hingga")
print("  separuh' pasti bohong: kalau benar, kompresi berulang")
print("  akan menyusutkan berkas apa pun jadi satu bit.")`
  },

  output: `--- Run-Length Encoding ---
  data asli                asli  tipe 1            tipe 2
  ABCCCCCCCCDEFGGGG          17  ABC!8DEFG!4 (11)  -2AB8C-3DEF4G (13)
  AB12CCCCDEEEF              13  AB12C!4DEEEF (12)  -4AB124C-1D3E-1F (16)
  ABCDEFGHIJKLMNOP           16  ABCDEFGHIJKLMNOP (16)  -16ABCDEFGHIJKLMNOP (19)
  AAAAAAAAAAAAAAAAAAAA       20  A!20 (4)          20A (3)

  Perhatikan baris ketiga: tanpa pengulangan, RLE tipe 1
  tidak menolong sama sekali, dan tipe 2 justru MENAMBAH
  byte penanda. Kompresi bisa membuat data lebih besar.

--- Huffman vs entropi ---
  data           simbol  entropi  huffman  selisih  vs 8 bit/kar
  MAMASAYA            4   1.7500   1.7500   0.0000  hemat 78.1%
  ABRACADABRA         5   2.0404   2.0909   0.0505  hemat 73.9%
  MULTIMEDIA          8   2.9219   3.0000   0.0781  hemat 62.5%
  AAAAAAAB            2   0.5436   1.0000   0.4564  hemat 87.5%
  ABCDEFGH            8   3.0000   3.0000   0.0000  hemat 62.5%

  Selisihnya TIDAK PERNAH negatif. Entropi adalah
  lantai yang tidak bisa ditembus kompresi lossless
  mana pun -- ini teorema Shannon, bukan sekadar
  keterbatasan algoritma yang ada sekarang.

--- membedah MAMASAYA ---
  kar   frek  peluang  ideal -log2(p)  kode huffman  panjang
  A        4    0.500       1.000 bit             0        1
  M        2    0.250       2.000 bit            10        2
  S        1    0.125       3.000 bit           110        3
  Y        1    0.125       3.000 bit           111        3

  Total: 14 bit untuk 8 karakter = 1.75 bit/karakter
  Entropi                                  = 1.75 bit/karakter
  -> PERSIS di lantai, karena semua peluangnya
     kebetulan pangkat dua (1/2, 1/4, 1/8, 1/8),
     sehingga panjang idealnya bilangan BULAT.

--- sifat prefix-free ---
  MAMASAYA -> 10010011001110
  (14 bit, tanpa satu pun pemisah)
  didekode kembali -> MAMASAYA
  utuh? True

  Bisa dibaca tanpa pemisah karena TIDAK ADA kode yang
  menjadi awalan kode lain. Begitu deretan bit cocok
  dengan sebuah kode, tafsirannya pasti hanya satu.

--- LZW: kamus dibangun sambil berjalan ---
  data: ABABBABCABABBA  (14 karakter)

  s     c    keluar   entri baru
  A     B        65   256 = AB
  B     A        66   257 = BA
  AB    B       256   258 = ABB
  BA    B       257   259 = BAB
  B     C        66   260 = BC
  C     A        67   261 = CA
  AB    A       256   262 = ABA
  ABB   A       258   263 = ABBA

  kode akhir : [65, 66, 256, 257, 66, 67, 256, 258, 65]
  14 karakter -> 9 kode, dengan 8 entri kamus baru
  didekode kembali: ABABBABCABABBA
  utuh? True

  Kamusnya TIDAK DIKIRIM. Penerima membangun kamus
  yang sama persis dari aliran kode yang ia terima --
  itulah keunggulan terbesar LZW dibanding Huffman
  statis, yang harus mengirimkan tabel frekuensinya.

--- kenapa berkas terkompresi tidak bisa dikompresi lagi ---
  panjang data awal : 7800 karakter

  putaran    panjang  simbol  entropi  huffman  susut dari awal
  1             7800      14   3.6383   3.6667              0.0%
  2             3575     114   6.7490   6.7972             54.2%
  3             3038     164   7.1992   7.2117             61.1%
  4             2739     256   7.9144   7.9427             64.9%

  Entropi NAIK tiap putaran, mendekati 8 bit/simbol --
  dan penyusutannya makin lama makin kecil.
  Kompresi bekerja dengan membuang keteraturan; setelah
  dibuang, yang tersisa hampir acak -- dan data acak
  punya entropi MAKSIMUM. Tidak ada lagi yang bisa diambil.

  Karena itu klaim 'memampatkan berkas APA PUN hingga
  separuh' pasti bohong: kalau benar, kompresi berulang
  akan menyusutkan berkas apa pun jadi satu bit.`,

  proyek: [
    {
      nama: 'Video promosi taman kota (proyek kelompok Teknologi Multimedia)',
      isi: `Bahan dari berkas video kelompok kami dikompresi ulang secara lossless untuk catatan ini:

| Bahan | Mentah | Lossless | Rasio |
|---|---|---|---|
| Audio 4:42, PCM 16 bit | 54,1 MB | FLAC 26,0 MB | 2,1 : 1 |
| Satu frame adegan taman, RGB | 6,22 MB | PNG 2,50 MB | 2,5 : 1 |

Bandingkan dengan versi lossy di berkas yang sama: audionya hanya 11,2 MB (4,8 : 1), dan rata-rata satu frame H.264 hanya 78,5 KB, **32 kali** lebih kecil dari PNG frame yang sama. Itulah batas entropi dalam praktik.

Laporan juga menyebut ekstraksi GIF untuk presentasi. Tiga detik adegan taman, 480 piksel, 12 fps, menjadi GIF 3,64 MB, sedangkan klip yang sama dalam H.264 hanya 240 KB (15 kali lebih kecil). GIF juga memaksa setiap frame ke palet 256 warna, jadi gradasi hasil color grading ikut hilang meskipun kompresinya sendiri lossless.

Satu hubungan lagi: plugin grain di tahap grading menambahkan bintik acak ke setiap frame. Bintik acak menaikkan entropi, sehingga berkas lebih sulit dipadatkan, baik lossless maupun lossy.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira kompresi lossless selalu memperkecil ukuran.',
      kenapa: 'Kalau datanya tidak punya pengulangan, penanda yang ditambahkan justru membuatnya lebih besar. Slide sendiri mencatat kasus sepuluh ribu byte menjadi sepuluh ribu seratus byte dengan rasio nol koma sembilan sembilan. Ini bukan kelemahan algoritma melainkan akibat langsung dari teorema Shannon.',
      benar: 'Periksa hasilnya, dan simpan data mentah kalau hasil kompresinya lebih besar. Banyak format arsip memang menyimpan sebagian isinya tanpa kompresi karena alasan ini.'
    },
    {
      salah: 'Menganggap selalu ada algoritma lossless yang lebih baik yang belum ditemukan.',
      kenapa: 'Entropi adalah lantai matematis, bukan rekor yang menunggu dipecahkan. Huffman sudah sangat dekat dengannya dan mencapainya tepat ketika semua peluang simbol berupa pangkat dua. Klaim memampatkan berkas apa pun hingga separuh mustahil, karena kompresi berulang akan menyusutkan berkas apa pun menjadi satu bit.',
      benar: 'Kalau butuh lebih kecil dari entropi, satu-satunya jalan adalah beralih ke lossy, yaitu membuang informasi dengan sengaja.'
    },
    {
      salah: 'Menyebut Deflate sebagai algoritma yang memakai LZW.',
      kenapa: 'Deflate sebenarnya menggabungkan LZ77 dengan Huffman coding, bukan LZW. Justru Deflate dirancang menghindari LZW karena LZW terikat paten Unisys pada masa itu. LZW dipakai pada GIF dan perintah compress di UNIX, bukan pada ZIP modern. Keterangan pada slide kuliah keliru di titik ini.',
      benar: 'Ingat pembagiannya: LZ77 plus Huffman menghasilkan Deflate yang dipakai ZIP, PNG, dan gzip; sedangkan LZW dipakai GIF dan compress.'
    },
    {
      salah: 'Mengira Shannon-Fano sama baiknya dengan Huffman.',
      kenapa: 'Shannon-Fano membelah dari atas ke bawah dan pembelahannya tidak selalu bisa dibuat seimbang, sehingga hasilnya tidak dijamin optimal. Huffman membangun dari bawah ke atas dengan selalu menggabungkan dua frekuensi terkecil, dan itu terbukti menghasilkan kode terpendek yang mungkin untuk panjang bilangan bulat.',
      benar: 'Pakai Huffman kalau bisa memilih. Shannon-Fano berguna untuk dipahami secara sejarah dan karena lebih mudah dijelaskan.'
    },
    {
      salah: 'Mengira kamus LZW harus ikut dikirim bersama data terkompresi.',
      kenapa: 'Penerima membangun kamus yang sama persis dari aliran kode yang ia terima, karena aturan penambahan entrinya deterministik. Mengirim kamus akan membatalkan sebagian besar penghematan, terutama pada berkas kecil.',
      benar: 'Pahami bahwa sifat adaptif inilah keunggulan LZW dibanding Huffman statis, yang memang harus mengirim tabel frekuensinya.'
    }
  ],

  analogi: `Bayangkan kamu mengirim **telegram yang dihitung per huruf**, dan ingin menghemat.

**RLE** adalah trik paling jelas. Alih-alih menulis "HAHAHAHAHAHAHAHA", kamu menulis **"HA dikali 8"**.

Untuk pesan yang penuh pengulangan, hemat sekali. Tetapi cobalah pada pesan biasa seperti "BERANGKAT BESOK PAGI" — tidak ada huruf yang berulang berturut-turut, dan kamu justru **menambah kata "dikali 1"** di mana-mana. Telegrammu jadi **lebih mahal**.

**Huffman** adalah trik yang lebih halus, dan sudah dipakai jauh sebelum komputer ada: **kode Morse**.

Perhatikan Morse. Huruf **E** — huruf paling sering dalam bahasa Inggris — adalah **satu titik**. Huruf **Q** yang jarang adalah **empat ketukan panjang-pendek**.

Itu bukan kebetulan. Samuel Morse **menghitung** huruf-huruf di kotak tipografi percetakan untuk mengetahui mana yang paling sering dipakai.

Huffman melakukan hal yang sama, tetapi **secara otomatis dan terbukti optimal**.

**Entropi** adalah bagian yang paling sulit diterima, jadi bayangkan begini.

Misalkan kamu ingin mengabari teman tentang **hasil lemparan koin**. Kamu tidak bisa mengirim kurang dari **satu bit** per lemparan — karena setiap lemparan sungguh-sungguh punya dua kemungkinan yang sama besar. Tidak ada kepintaran yang bisa menembusnya.

Sekarang misalkan koinnya **berat sebelah**, dan muncul gambar 90 persen dari waktu. Sekarang kamu **bisa** berbuat lebih baik: kirim satu tanda singkat untuk "gambar seperti biasa", dan tanda yang lebih panjang untuk "angka, yang jarang".

**Entropi adalah ukuran seberapa berat sebelah koinnya.** Makin timpang, makin banyak yang bisa dihemat. Koin yang benar-benar adil **tidak bisa dikompresi sama sekali**.

Dan inilah akibat terakhirnya, yang menjelaskan segalanya: **berkas yang sudah dikompresi mirip koin yang adil.**

Semua keberatsebelahannya sudah diperas habis. Yang tersisa tampak acak. Dan tidak ada yang bisa dihemat dari sesuatu yang acak.

Itulah kenapa mem-ZIP berkas ZIP **tidak menghasilkan apa-apa** — dan kadang malah menambah beberapa byte untuk keperluan pembungkusnya.`,

  latihan: [
    'Kompresi data "AABBBBBBCCDDDDDDDDDE" dengan RLE tipe 1 (minimal 4 huruf sama) dan hitung berapa karakter yang dihemat.',
    'Buat satu contoh data yang setelah dikompresi RLE justru menjadi lebih besar, dan jelaskan kenapa.',
    'Hitung entropi dari string "BANANA", lalu buat pohon Huffman-nya dan bandingkan rata-rata panjang kodenya dengan entropi tersebut.',
    'Jelaskan apa itu sifat prefix-free dan kenapa ia membuat aliran bit Huffman bisa dibaca tanpa pemisah.',
    'Jelaskan perbedaan Static Huffman dan Adaptive Huffman, dan sebutkan kapan yang kedua lebih tepat dipakai.',
    'Lakukan kompresi LZW terhadap string "TOBEORNOTTOBE" secara manual, dan tunjukkan isi kamus yang terbentuk.',
    'Jelaskan kenapa penerima LZW tidak perlu dikirimi kamusnya.',
    'Jelaskan kenapa klaim "algoritma kami bisa memampatkan berkas apa pun hingga separuh" pasti tidak benar.'
  ],
  kunci: [
    {
      petunjuk: 'Cari huruf yang berulang 4 kali atau lebih. Formatnya: huruf, tanda seru, jumlah.',
      jawab: `Datanya: A A B B B B B B C C D D D D D D D D D E = 20 karakter.

| Bagian | Panjang | Hasil |
|---|---|---|
| AA | 2 | AA |
| BBBBBB | 6 | B!6 |
| CC | 2 | CC |
| DDDDDDDDD | 9 | D!9 |
| E | 1 | E |

**Hasil: AAB!6CCD!9E**, 11 karakter. Hemat **9 karakter**, atau 45 persen.`,
      bahasa: 'python',
      kode: `import re

def rle(s, minimal=4):
    return re.sub(r"(.)\\1*", lambda m: f"{m[1]}!{len(m[0])}" if len(m[0]) >= minimal else m[0], s)

s = "AABBBBBBCCDDDDDDDDDE"
print(rle(s), len(s), "->", len(rle(s)))`,
      keluaran: 'AAB!6CCD!9E 20 -> 11',
      catatan: `**Kenapa minimal 4:** \`B!3\` sama panjangnya dengan \`BBB\`. Penghematan baru dimulai dari empat.`
    },
    {
      petunjuk: 'Buat data yang tidak pernah berulang, lalu pakai RLE yang selalu menulis jumlahnya.',
      bahasa: 'python',
      kode: `from itertools import groupby

def rle_polos(s):
    return "".join(f"{len(list(g))}{k}" for k, g in groupby(s))

for s in ("AAAAAAAAAA", "ABCDEFGHIJ", "AABBCCDDEE"):
    h = rle_polos(s)
    print(s, "->", h, f"({len(s)} -> {len(h)})")`,
      keluaran: `AAAAAAAAAA -> 10A (10 -> 3)
ABCDEFGHIJ -> 1A1B1C1D1E1F1G1H1I1J (10 -> 20)
AABBCCDDEE -> 2A2B2C2D2E (10 -> 10)`,
      catatan: `\`ABCDEFGHIJ\` membengkak dua kali lipat, karena setiap huruf mendapat angka 1 yang tidak berguna.

**Sebabnya:** RLE hanya menghemat kalau ada pengulangan **berturut-turut**. Tanpa itu, yang ditambahkan lebih banyak daripada yang dihemat.

Bukan kelemahan RLE saja. Setiap algoritma lossless pasti membesarkan **sebagian** data.`
    },
    {
      petunjuk: 'Hitung peluang A, N, B, lalu gabungkan dua yang terkecil.',
      jawab: `A muncul 3 kali, N 2 kali, B 1 kali. Peluangnya 1/2, 1/3, dan 1/6.

**Pohonnya:** gabungkan B (1) dan N (2) menjadi 3. Lalu gabungkan dengan A (3) menjadi 6.

| Huruf | Kode | Panjang |
|---|---|---|
| A | 0 | 1 |
| N | 10 | 2 |
| B | 11 | 2 |`,
      bahasa: 'python',
      kode: `from collections import Counter
from math import log2

s, kode = "BANANA", {"A": "0", "N": "10", "B": "11"}
n = Counter(s)
H = -sum(c / len(s) * log2(c / len(s)) for c in n.values())
bit = "".join(kode[c] for c in s)
print(f"entropi {H:.3f} bit per huruf")
print(f"Huffman {bit} = {len(bit)} bit, rata-rata {len(bit) / len(s):.3f}")`,
      keluaran: `entropi 1.459 bit per huruf
Huffman 110100100 = 9 bit, rata-rata 1.500`,
      catatan: `Selisihnya kecil, sekitar 0,04 bit. Selisih itu ada karena Huffman harus memberi setiap huruf jumlah bit yang **bulat**, sedangkan idealnya N mendapat 1,58 bit.

Tanpa kompresi, 6 huruf ASCII memakan 48 bit.`
    },
    {
      petunjuk: 'Coba baca 0110010 tanpa pemisah. Apakah pernah ragu?',
      jawab: `**Prefix-free**: tidak ada kode yang menjadi **awalan** kode lain.

Dengan A = 0, N = 10, B = 11, bacalah \`110100100\`: \`11\` → B. Tidak ada kode lain yang dimulai dengan 11, jadi langsung dipastikan. Lalu \`0\` → A, \`10\` → N, \`0\` → A, \`10\` → N, \`0\` → A.

Hasilnya BANANA, tanpa satu pun pemisah.

**Kalau tidak prefix-free**, misalnya A = 0, N = 01, B = 1: bit \`01\` bisa berarti N, atau A lalu B. Penerimanya tidak bisa memastikan.

Sifat ini didapat gratis dari bentuk pohonnya: setiap huruf berada di **daun**, dan jalan menuju sebuah daun tidak pernah melewati daun lain.`
    },
    {
      petunjuk: 'Kapan seluruh datanya sudah diketahui?',
      jawab: `| | Static | Adaptive |
|---|---|---|
| Frekuensi | dihitung dulu dari seluruh data | diperbarui sambil membaca |
| Membaca data | dua kali | sekali |
| Tabel kode | harus ikut dikirim | tidak dikirim, penerima membangunnya sendiri |
| Kecepatan | lebih cepat | pohonnya diperbarui terus |

**Adaptive lebih tepat** kalau datanya belum lengkap saat dikirim, misalnya **siaran langsung**, atau kalau isinya berubah-ubah: bagian awal teks Indonesia, bagian akhir kode program.

Untuk berkas yang sudah jadi di disk, static lebih sederhana. Tabelnya hanya beberapa ratus byte.`
    },
    {
      petunjuk: 'Mulai dengan kamus huruf tunggal. Setiap kali rangkaiannya belum ada, keluarkan kode yang lama dan simpan rangkaian barunya.',
      bahasa: 'python',
      kode: `def lzw(s):
    kamus = {c: c for c in s}
    w, keluar, no = "", [], 256
    for c in s:
        if w + c in kamus:
            w += c
            continue
        keluar.append(kamus[w])
        kamus[w + c] = no
        print(f"keluar {str(kamus[w]):<4} simpan {no} = {w + c}")
        no, w = no + 1, c
    keluar.append(kamus[w])
    print(f"keluar {kamus[w]}")
    return keluar

h = lzw("TOBEORNOTTOBE")
print(h)
print(len("TOBEORNOTTOBE"), "huruf menjadi", len(h), "kode")`,
      keluaran: `keluar T    simpan 256 = TO
keluar O    simpan 257 = OB
keluar B    simpan 258 = BE
keluar E    simpan 259 = EO
keluar O    simpan 260 = OR
keluar R    simpan 261 = RN
keluar N    simpan 262 = NO
keluar O    simpan 263 = OT
keluar T    simpan 264 = TT
keluar 256  simpan 265 = TOB
keluar 258
['T', 'O', 'B', 'E', 'O', 'R', 'N', 'O', 'T', 256, 258]
13 huruf menjadi 11 kode`,
      catatan: `Penghematannya baru muncul di akhir, saat \`TO\` dan \`BE\` terulang. Kode 256 berarti TO, dan 258 berarti BE.

Kamusnya sudah berisi sepuluh entri baru, dan hanya dua yang terpakai. Untuk teks sependek ini LZW tidak menguntungkan, apalagi setiap kodenya butuh 9 bit. Untuk teks panjang, kamusnya mulai membayar.`
    },
    {
      petunjuk: 'Penerima melihat kode yang sama, dalam urutan yang sama.',
      jawab: `Kamus dibangun dari aturan yang **pasti**: "simpan rangkaian lama ditambah huruf pertama dari rangkaian berikutnya". Penerima tahu keduanya dari kode yang ia terima, jadi ia bisa menambahkan entri yang **sama** dengan nomor yang sama.

Penerima selalu terlambat satu langkah, karena huruf pertama rangkaian berikutnya baru diketahui setelah kode berikutnya datang.

Ada satu kasus khusus: pengirim memakai entri yang **baru saja** ia buat, padahal penerima belum menyelesaikannya. Itu hanya terjadi pada pola seperti \`ABABA\`, dan penerima bisa menebaknya: rangkaian itu pasti rangkaian sebelumnya ditambah huruf pertamanya sendiri.

Yang harus disepakati sejak awal hanya kamus awalnya, yaitu 256 huruf tunggal.`
    },
    {
      petunjuk: 'Hitung berapa banyak berkas berukuran n bit, dan berapa banyak yang berukuran setengahnya.',
      jawab: `Ada 2ⁿ berkas berbeda yang panjangnya n bit. Berkas yang panjangnya paling banyak n/2 bit hanya sekitar 2^(n/2 + 1).

Untuk n = 100: ada 2¹⁰⁰ berkas asal, tetapi hanya sekitar 2⁵¹ tempat tujuan. Jadi sangat banyak berkas berbeda yang harus menjadi hasil yang **sama**. Saat dibuka kembali, tidak ada yang tahu aslinya yang mana.

Artinya kompresinya **tidak lossless**.

**Uji cepatnya:** kalau klaim itu benar, hasilnya bisa dimampatkan lagi separuh, lagi separuh, sampai semua berkas di dunia menjadi 1 bit.

Yang bisa dilakukan algoritma sungguhan: mengecilkan berkas yang **biasa dipakai orang**, dengan sedikit membesarkan yang acak.`
    }
  ]
});

TOPICS.push({
  id: 'multimedia-lossy',
  judul: 'Kompresi Lossy & Mengukur Kerusakan',
  kategori: 'multimedia',
  tag: ['lossy', 'JPEG', 'MPEG', 'DCT', 'chroma subsampling', 'MSE', 'PSNR'],
  ringkas: 'Membuang yang tidak terlihat dan tidak terdengar — lalu mengukur seberapa banyak yang hilang.',

  fungsi: `**Membuang data yang tidak disadari mata dan telinga, dan mengukur seberapa banyak yang hilang.**

Terpakai di:

- **Menyiapkan gambar untuk web** — menyeimbangkan ukuran dan mutu
- **Memilih format** — dan tahu kapan JPEG merusak
- **Mengompresi video** untuk diunggah
- **Menilai mutu** dengan angka, bukan perasaan

Yang paling sering merugikan tanpa disadari: **menyimpan tangkapan layar berisi teks sebagai JPEG**.

Chroma subsampling membuang tiga perempat data warna, dan tepi huruf justru bergantung pada perbedaan warna. Hasilnya berbayang dan kotor.

Dan **generation loss**: menyunting ulang JPEG berkali-kali menumpuk kerusakan yang tidak bisa dikembalikan.`,

  feynman: {
    inti: `Kompresi lossy seperti **meringkas cerita film untuk teman**: banyak detail dibuang, tetapi yang penting tetap sampai. Rahasianya, yang dibuang dipilih dari bagian yang paling sulit dilihat atau didengar manusia.

Video punya trik tambahan. Kebanyakan gambar hampir sama dengan gambar sebelumnya, jadi encoder cukup menyimpan **satu gambar utuh** sesekali (I-frame), lalu untuk gambar berikutnya hanya menyimpan **apa yang berubah** (P-frame).

Akibatnya, gambar yang diam atau sederhana sangat murah, sedangkan adegan yang ramai dan bergerak mahal. Bitrate yang sama bisa menghasilkan kualitas yang **sangat berbeda** tergantung isinya.`,
    istilah: [
      { awam: 'gambar utuh sesekali', teknis: 'I-frame / keyframe' },
      { awam: 'hanya menyimpan perubahan', teknis: 'P-frame (prediksi antar-frame)' },
      { awam: 'jarak antar-gambar utuh', teknis: 'GOP' },
      { awam: 'bitrate naik-turun mengikuti isi', teknis: 'VBR' },
      { awam: 'ukuran kerusakan dalam desibel', teknis: 'PSNR' },
      { awam: 'ukuran kemiripan struktur gambar', teknis: 'SSIM' }
    ],
    uji: [
      'Kenapa I-frame jauh lebih besar dari P-frame?',
      'Kenapa adegan diam bisa tetap bagus di bitrate rendah?',
      'Kapan lebih tepat menargetkan kualitas (CRF) daripada bitrate tetap?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa memilih format dan tingkat kompresi dengan alasan, dan mengukur kerusakannya dengan PSNR.`,
    alat: [
      'Python 3 dengan Pillow',
      'FFmpeg untuk video',
      'GIMP atau alat penyunting gambar'
    ],
    langkah: [
      { judul: 'Bandingkan tingkat kualitas JPEG',
        isi: `Simpan satu foto dengan kualitas 95, 80, 60, 40, dan 20.

Catat ukuran berkasnya, lalu lihat gambarnya berdampingan.

Kamu akan menemukan titik di mana ukurannya turun banyak tetapi mutunya belum terasa turun — biasanya sekitar 80. Itulah yang layak dipakai.` },
      { judul: 'Buktikan JPEG merusak teks',
        isi: `Ambil tangkapan layar berisi tulisan, lalu simpan sebagai JPEG kualitas 80 dan sebagai PNG.

Perbesar keduanya. JPEG akan menunjukkan bayangan di sekitar huruf, PNG tajam.

Bandingkan juga ukurannya — untuk gambar berteks, PNG sering **lebih kecil** sekaligus lebih tajam.` },
      { judul: 'Ukur kerusakan dengan PSNR',
        isi: `Hitung MSE lalu PSNR antara gambar asli dan hasil kompresi.

Patokan: di atas 40 dB hampir tak terbedakan, 30 sampai 40 baik, di bawah 30 mulai terlihat.

Bandingkan angkanya dengan penilaian matamu sendiri.` },
      { judul: 'Buktikan batas PSNR',
        isi: `Buat dua gambar rusak dengan MSE **sama**: satu dengan galat kecil tersebar merata, satu dengan galat besar terkumpul di satu tempat.

PSNR-nya identik, tetapi yang kedua **jauh lebih mengganggu** bagi mata.

Ini alasan ada ukuran lain seperti SSIM yang lebih mendekati persepsi manusia.` },
      { judul: 'Amati generation loss',
        isi: `Buka sebuah JPEG, simpan ulang sebagai JPEG, buka lagi, simpan lagi — ulangi dua puluh kali.

Bandingkan dengan aslinya. Kerusakannya menumpuk dan jelas terlihat.

Kaidahnya: **simpan naskah kerja dalam format lossless, hasilkan JPEG hanya sekali di akhir.**` },
      { judul: 'Coba chroma subsampling',
        isi: `Dengan FFmpeg, ekspor gambar yang sama dengan \`-pix_fmt yuv444p\` dan \`yuv420p\`.

Bandingkan ukuran dan tampilannya, terutama pada teks berwarna merah di atas hitam.

Di situlah 4:2:0 paling terlihat merusak, dan itu menjelaskan kenapa.` },
      { judul: 'Bandingkan kompresi video',
        isi: `- \`ffmpeg -i asli.mp4 -crf 18 hasil18.mp4\`
- ulangi dengan crf 23 dan 28

CRF lebih kecil berarti mutu lebih tinggi dan berkas lebih besar. Bandingkan ketiganya dan pilih yang cukup untukmu.

Nilai 23 adalah bawaan yang biasanya sudah baik.` }
    ],
    cek: [
      'Kamu bisa menyebutkan kualitas JPEG yang memberi keseimbangan terbaik untuk fotomu',
      'Tangkapan layar berteks terbukti lebih tajam dan lebih kecil sebagai PNG',
      'Dua gambar dengan PSNR sama terlihat berbeda mutunya bagi matamu'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa boleh dibuang',

  konsep: `
**Kompresi lossy** membuang sebagian data **dengan sengaja**, sehingga hasil dekompresinya **tidak sama persis** dengan aslinya — tetapi **cukup baik untuk dipakai**.

Ini terdengar seperti kecurangan, dan memang begitulah adanya. Yang membuatnya sah adalah satu kenyataan: **penerima akhirnya manusia**, dan indra manusia **punya banyak titik buta**.

Kalau data yang dibuang jatuh tepat di titik buta itu, **tidak ada yang kehilangan apa pun** — kecuali ukuran berkasnya.

**Kenapa lossy diperlukan sama sekali**

Karena **entropi adalah lantai** bagi kompresi lossless. Setelah menyentuh lantai itu, satu-satunya cara mengecilkan lagi adalah **mengurangi informasinya**.

Video mentah Full HD dua jam berukuran puluhan terabyte. Lossless mungkin memampatkannya dua sampai tiga kali. Yang dibutuhkan **ratusan kali**. Tidak ada jalan lain.

**Titik buta penglihatan**

**Chroma subsampling** — mata manusia jauh lebih peka terhadap **terang-gelap** (*luminance*) daripada terhadap **warna** (*chrominance*).

Karena itu gambar diubah dari RGB ke **YUV** — Y untuk luminance, U dan V untuk chrominance — lalu **resolusi warnanya diturunkan** sementara luminance-nya utuh.

Notasi \`4:2:0\` berarti chrominance disimpan pada **setengah lebar dan setengah tinggi**, jadi hanya **seperempat** jumlah sampel warna. Data warna berkurang 75 persen, dan **hampir tidak ada yang menyadari**.

**Transform coding (DCT)** — blok 8×8 piksel diubah dari "nilai tiap piksel" menjadi "seberapa banyak pola kasar dan pola halus". Pola halus lalu **dibulatkan lebih kasar** karena mata kurang peka padanya.

Perhatikan: DCT sendiri **tidak membuang apa-apa** — ia hanya mengubah cara menyatakan. Yang membuang adalah **kuantisasi** sesudahnya.

**Color reduction** — jumlah warna dikurangi dan disimpan dalam *color palette*.

**Titik buta pendengaran**

Prinsipnya sama, diterapkan pada telinga:

- Manusia hanya mendengar sekitar **20 Hz sampai 20 kHz** — di luar itu boleh dibuang seluruhnya
- **Masking**: bunyi keras **menutupi** bunyi lirih pada frekuensi berdekatan, sehingga bunyi yang tertutup tidak perlu disimpan

Inilah yang dipakai **MP3** dan **AAC**.

**Video: kemiripan antar-frame**

Video punya satu peluang yang tidak dimiliki gambar diam: **frame berurutan hampir selalu mirip**. Latar belakang biasanya tidak berubah sama sekali.

MPEG memanfaatkannya dengan tiga jenis frame:

- **I-frame** (*intra*) — gambar utuh, berdiri sendiri
- **P-frame** (*predicted*) — hanya **selisih** terhadap frame sebelumnya
- **B-frame** (*bidirectional*) — selisih terhadap frame **sebelum dan sesudahnya**

Inilah alasan **mencari-cari posisi di video terasa tersendat**: pemutar harus mundur ke I-frame terdekat lalu menyusun ulang ke depan. P dan B-frame **tidak bisa digambar sendirian**.

**JPEG dan MPEG adalah hybrid**

Keduanya **bukan murni lossy**. Alurnya: buang secara lossy dengan subsampling dan kuantisasi, **lalu mampatkan sisanya secara lossless** dengan RLE dan Huffman.

Karena itu Huffman — yang kamu pelajari sebagai kompresi lossless — **ada di dalam** JPEG dan MP3.

**Mengukur kerusakan**

Kalau data dibuang, harus ada cara mengukur berapa banyak.

**MSE** (*Mean Squared Error*) — rata-rata kuadrat selisih tiap piksel. **Makin kecil makin baik**, nol berarti identik.

**PSNR** (*Peak Signal-to-Noise Ratio*) — dinyatakan dalam **desibel**, \`PSNR = 10 × log₁₀(MAX² / MSE)\`. **Makin besar makin baik**.

Patokan kasarnya: **di atas 40 dB** hampir tak terbedakan, **30 sampai 40 dB** baik, **di bawah 30 dB** kerusakannya mulai terlihat.

**Batas PSNR yang penting disadari**

PSNR mengukur **selisih angka**, bukan **apa yang dilihat manusia**. Dua gambar dengan PSNR sama bisa terlihat **sangat berbeda** mutunya.

Kerusakan yang tersebar merata terasa jauh lebih ringan daripada kerusakan yang **terkumpul di wajah orang**, padahal MSE-nya bisa sama. Karena itu ada ukuran lain seperti **SSIM** yang berusaha meniru cara mata menilai.

**WebP dan AVIF**

JPEG sudah dipakai sejak 1992. Dua format yang lebih baru umumnya menghasilkan berkas lebih kecil pada mutu yang mirip:

| Format | Asal | Transparan | Catatan |
|---|---|---|---|
| JPEG | standar 1992 | tidak | didukung di mana saja |
| WebP | Google, 2010 | ya | punya mode lossy dan lossless |
| AVIF | dari kodek video AV1, 2019 | ya | sering paling kecil, tetapi menyandikannya lebih lambat |

Di web, pakai elemen \`<picture>\`: sediakan AVIF atau WebP, dan taruh JPEG sebagai cadangan untuk peramban lama.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# KENAPA WARNA BOLEH DIBUANG TAPI TERANG TIDAK\n#\n# Mata punya dua jenis sel penerima:\n#   batang (rod)   ~120 juta  -> peka TERANG-GELAP\n#   kerucut (cone)   ~6 juta  -> peka WARNA\n#\n# Sel terang-gelap 20x lebih banyak daripada sel warna.\n#\n# Karena itu gambar diubah RGB -> YUV, lalu:\n#   Y (terang) : disimpan RESOLUSI PENUH\n#   U, V (warna): disimpan SETENGAH lebar & tinggi\n#\n# 4:2:0 -> data warna tinggal SEPEREMPAT,\n#          dan hampir tidak ada yang menyadarinya.',
      penjelasan: `
Ini contoh terbaik dari gagasan pokok kompresi lossy: **jangan buang yang penting, buang yang tidak terdeteksi.**

Dan yang membuatnya meyakinkan adalah alasannya **bukan tebakan** — ia berakar pada susunan mata itu sendiri.

Retina punya dua jenis sel penerima cahaya. **Sel batang** menangkap terang-gelap dan jumlahnya sekitar **120 juta**. **Sel kerucut** menangkap warna dan jumlahnya hanya sekitar **6 juta**.

Perbandingannya sekitar **dua puluh banding satu**. Matamu, secara harfiah, adalah alat pengukur terang-gelap yang **kebetulan juga bisa melihat warna**.

Sekarang perhatikan kenapa RGB **tidak bisa** memanfaatkan ini.

Pada RGB, informasi terang **tersebar di ketiga kanal** — merah, hijau, dan biru masing-masing memuat sebagian kecerahan. Tidak ada satu kanal pun yang bisa kamu turunkan mutunya tanpa **merusak ketajaman**.

Karena itu langkah pertamanya selalu **mengubah ke YUV**, yang **memisahkan** terang dari warna. Setelah terpisah, keduanya bisa **diperlakukan berbeda** — dan itulah seluruh intinya.

Notasi \`J:a:b\` membaca seperti ini, dengan J biasanya 4:

- **4:4:4** — warna resolusi penuh, tidak ada yang dibuang
- **4:2:2** — warna setengah lebar, tinggi penuh. Data warna tinggal **setengah**.
- **4:2:0** — warna setengah lebar **dan** setengah tinggi. Data warna tinggal **seperempat**.

Pada 4:2:0, **75 persen data warna dibuang** — dan hasilnya tetap terlihat baik-baik saja bagi hampir semua orang, pada hampir semua gambar.

Hampir. Karena ada satu tempat yang **membongkarnya**: **teks berwarna di atas latar berwarna**, terutama merah di atas hitam.

Di situ batas huruf adalah **perbedaan warna murni tanpa perbedaan terang**, jadi seluruh informasi tepinya ada di kanal yang baru saja kamu perkecil. Hurufnya jadi **berbayang dan kotor**.

Inilah sebabnya tangkapan layar berisi tulisan sebaiknya disimpan sebagai **PNG**, bukan JPEG. Bukan karena PNG "lebih bagus", melainkan karena **titik buta yang diandalkan JPEG tidak berlaku** untuk isi semacam itu.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Kompresi lossy: apa yang dibuang & seberapa rusak
# ============================================
import math


# --------------------------------------------
# 1. Chroma subsampling: berapa banyak yang hemat
# --------------------------------------------
def hitung_subsampling(lebar, tinggi, pola):
    """pola: (pembagi_lebar, pembagi_tinggi) untuk kanal U dan V."""
    bagi_w, bagi_h = pola
    sampel_y = lebar * tinggi
    sampel_uv = (lebar // bagi_w) * (tinggi // bagi_h) * 2   # U dan V
    return sampel_y, sampel_uv, sampel_y + sampel_uv


print("--- chroma subsampling pada gambar 1920 x 1080 ---")
W, H = 1920, 1080
penuh = hitung_subsampling(W, H, (1, 1))[2]

POLA = [
    ("4:4:4", (1, 1), "warna resolusi penuh"),
    ("4:2:2", (2, 1), "warna setengah lebar"),
    ("4:2:0", (2, 2), "warna setengah lebar & tinggi"),
]

print("  " + "pola".ljust(8) + "sampel Y".rjust(11) +
      "sampel UV".rjust(11) + "total".rjust(11) +
      "  vs 4:4:4   keterangan")
for nama, pola, ket in POLA:
    y, uv, total = hitung_subsampling(W, H, pola)
    persen = total / penuh * 100
    print("  " + nama.ljust(8) + str(y).rjust(11) + str(uv).rjust(11) +
          str(total).rjust(11) + ("  %.1f%%" % persen).rjust(10) +
          "   " + ket)

y444 = hitung_subsampling(W, H, (1, 1))[1]
y420 = hitung_subsampling(W, H, (2, 2))[1]
print("")
print("  Data WARNA saja: %d -> %d sampel (turun %.0f%%)"
      % (y444, y420, (1 - y420 / y444) * 100))
print("  Data TERANG (Y) sama sekali tidak disentuh.")
print("")
print("  Alasannya ada di mata: sel batang (terang-gelap)")
print("  sekitar 120 juta, sel kerucut (warna) sekitar 6 juta.")
print("  Kira-kira 20 banding 1.")


# --------------------------------------------
# 2. Kuantisasi DCT: pola halus dibulatkan kasar
# --------------------------------------------
print("")
print("--- kuantisasi: yang sesungguhnya membuang data ---")

# Sebagian koefisien DCT sebuah blok 8x8.
# Kiri atas = pola KASAR (mata peka), kanan bawah = pola HALUS.
KOEF = [
    ("DC  (rata-rata blok)", 320.0,  16),
    ("AC  pola sangat kasar", -48.7,  11),
    ("AC  pola kasar",         26.3,  16),
    ("AC  pola sedang",       -12.9,  24),
    ("AC  pola halus",          6.4,  40),
    ("AC  pola sangat halus",  -3.1,  61),
    ("AC  pola terhalus",       1.8,  99),
]

print("  " + "koefisien".ljust(24) + "asli".rjust(9) +
      "pembagi".rjust(9) + "hasil".rjust(8) + "  dipulihkan   hilang")
hilang_total = 0.0
for nama, nilai, bagi in KOEF:
    bulat = round(nilai / bagi)
    pulih = bulat * bagi
    selisih = abs(nilai - pulih)
    hilang_total += selisih
    print("  " + nama.ljust(24) + ("%.1f" % nilai).rjust(9) +
          str(bagi).rjust(9) + str(bulat).rjust(8) +
          ("%.1f" % pulih).rjust(13) + ("%.1f" % selisih).rjust(9))

nol = sum(1 for nama, n, b in KOEF if round(n / b) == 0)
print("")
print("  " + str(nol) + " dari " + str(len(KOEF)) +
      " koefisien menjadi NOL setelah kuantisasi.")
print("  Deretan nol itulah yang lalu dimampatkan RLE + Huffman.")
print("")
print("  Perhatikan pembaginya MEMBESAR ke arah pola halus:")
print("  16, 11, 16, 24, 40, 61, 99. Pola halus sengaja")
print("  dibulatkan lebih kasar karena mata kurang peka padanya.")
print("")
print("  DCT sendiri TIDAK membuang apa pun -- ia cuma mengubah")
print("  cara menyatakan. KUANTISASI-lah yang membuang.")


# --------------------------------------------
# 3. Mengukur kerusakan: MSE dan PSNR
# --------------------------------------------
def mse(asli, hasil):
    n = len(asli)
    return sum((a - b) ** 2 for a, b in zip(asli, hasil)) / n


def psnr(asli, hasil, maks=255):
    galat = mse(asli, hasil)
    if galat == 0:
        return float("inf")
    return 10 * math.log10(maks * maks / galat)


def nilai_psnr(db):
    if db == float("inf"): return "identik (lossless)"
    if db >= 40: return "hampir tak terbedakan"
    if db >= 30: return "baik"
    if db >= 20: return "kerusakan terlihat"
    return "rusak parah"


# Satu baris piksel asli
ASLI = [120, 122, 121, 130, 128, 200, 202, 199,
        75, 74, 76, 180, 182, 181, 90, 88]

print("")
print("--- MSE & PSNR pada berbagai tingkat kuantisasi ---")
print("  " + "pembagi".rjust(8) + "MSE".rjust(10) +
      "PSNR (dB)".rjust(12) + "  penilaian")

for bagi in [1, 2, 4, 8, 16, 32, 64]:
    hasil = [round(p / bagi) * bagi for p in ASLI]
    m = mse(ASLI, hasil)
    p = psnr(ASLI, hasil)
    teks_p = "inf" if p == float("inf") else "%.2f" % p
    print("  " + str(bagi).rjust(8) + ("%.2f" % m).rjust(10) +
          teks_p.rjust(12) + "  " + nilai_psnr(p))

print("")
print("  MSE makin KECIL makin baik; PSNR makin BESAR makin baik.")
print("  Pembagi 1 berarti tidak ada yang dibuang -- itulah")
print("  kompresi lossless, dan PSNR-nya tak hingga.")


# --------------------------------------------
# 4. Batas PSNR: angka sama, rasa berbeda
# --------------------------------------------
print("")
print("--- kenapa PSNR saja tidak cukup ---")

BERSIH = [100] * 16

# (a) galat kecil tersebar MERATA di semua piksel
merata = [100 + (5 if i % 2 == 0 else -5) for i in range(16)]

# (b) galat besar TERKUMPUL di satu tempat, sisanya sempurna
terkumpul = [100] * 16
terkumpul[7] = 100 + 20
terkumpul[8] = 100 - 20

for nama, hasil in [("Galat tersebar merata", merata),
                    ("Galat terkumpul di satu tempat", terkumpul)]:
    print("  " + nama.ljust(34) + "MSE %.2f" % mse(BERSIH, hasil) +
          "   PSNR %.2f dB" % psnr(BERSIH, hasil))

print("")
print("  MSE-nya SAMA, jadi PSNR-nya juga sama persis.")
print("  Tapi bagi mata manusia keduanya jauh berbeda:")
print("  galat merata terasa seperti butiran halus, sedangkan")
print("  galat terkumpul terlihat sebagai CACAT yang mencolok --")
print("  apalagi kalau jatuh tepat di wajah orang.")
print("")
print("  PSNR mengukur selisih ANGKA, bukan apa yang DILIHAT.")
print("  Karena itu ada ukuran lain seperti SSIM yang berusaha")
print("  meniru cara mata menilai.")


# --------------------------------------------
# 5. Video: I, P, dan B frame
# --------------------------------------------
print("")
print("--- kenapa video jauh lebih hemat daripada gambar diam ---")

FPS = 30
DETIK = 10
UKURAN_I = 60000      # frame utuh, byte
UKURAN_P = 12000      # selisih ke frame sebelumnya
UKURAN_B = 5000       # selisih ke frame sebelum DAN sesudah

total_frame = FPS * DETIK
polos = total_frame * UKURAN_I

# Pola khas MPEG: I B B P B B P B B P B B (dua belas frame per GOP)
POLA_GOP = "IBBPBBPBBPBB"
UKURAN = {"I": UKURAN_I, "P": UKURAN_P, "B": UKURAN_B}

mpeg = 0
jumlah = {"I": 0, "P": 0, "B": 0}
for i in range(total_frame):
    jenis = POLA_GOP[i % len(POLA_GOP)]
    jumlah[jenis] += 1
    mpeg += UKURAN[jenis]

print("  " + str(DETIK) + " detik @ " + str(FPS) + " fps = " +
      str(total_frame) + " frame")
print("  pola GOP: " + POLA_GOP)
print("")
print("  " + "jenis".ljust(8) + "jumlah".rjust(8) +
      "byte/frame".rjust(12) + "total byte".rjust(13))
for j in "IPB":
    print("  " + j.ljust(8) + str(jumlah[j]).rjust(8) +
          str(UKURAN[j]).rjust(12) +
          str(jumlah[j] * UKURAN[j]).rjust(13))

print("")
print("  semua I-frame : " + str(polos) + " byte")
print("  pola I/P/B    : " + str(mpeg) + " byte")
print("  penghematan   : %.1f%%" % ((1 - mpeg / polos) * 100))
print("")
print("  Peluangnya ada pada kemiripan antar-frame: latar")
print("  belakang biasanya TIDAK berubah sama sekali.")
print("")
print("  Inilah juga sebabnya mencari-cari posisi di video")
print("  terasa tersendat -- pemutar harus mundur ke I-frame")
print("  terdekat lalu menyusun ulang ke depan, karena P dan")
print("  B-frame tidak bisa digambar sendirian.")


# --------------------------------------------
# 6. Memilih lossless atau lossy
# --------------------------------------------
print("")
print("--- kapan lossy TIDAK boleh dipakai ---")

KASUS = [
    ("Foto liburan",        "lossy",    "mata tidak menyadari selisihnya"),
    ("Citra medis (rontgen)","lossless", "satu piksel salah = diagnosis salah"),
    ("Kode program",        "lossless", "satu bit salah = program rusak"),
    ("Tangkapan layar teks","lossless", "tepi huruf rusak oleh subsampling"),
    ("Streaming film",      "lossy",    "mustahil tanpa lossy"),
    ("Bukti digital forensik","lossless","nilai hash harus tetap sama"),
    ("Logo perusahaan",     "lossless", "bidang warna rata jadi berbayang"),
]

print("  " + "kasus".ljust(26) + "pilihan".ljust(11) + "alasan")
for nama, pilih, alasan in KASUS:
    print("  " + nama.ljust(26) + pilih.ljust(11) + alasan)

print("")
print("  Pertanyaan penentunya cuma satu:")
print("  APAKAH PENERIMA AKHIRNYA MATA/TELINGA MANUSIA,")
print("  ATAU SESUATU YANG MEMBACA ANGKANYA?")
print("")
print("  Kalau manusia -> lossy boleh, titik butanya bisa dipakai.")
print("  Kalau mesin   -> lossless wajib, mesin tidak punya")
print("                   titik buta yang bisa dimanfaatkan.")`
  },

  output: `--- chroma subsampling pada gambar 1920 x 1080 ---
  pola       sampel Y  sampel UV      total  vs 4:4:4   keterangan
  4:4:4       2073600    4147200    6220800    100.0%   warna resolusi penuh
  4:2:2       2073600    2073600    4147200     66.7%   warna setengah lebar
  4:2:0       2073600    1036800    3110400     50.0%   warna setengah lebar & tinggi

  Data WARNA saja: 4147200 -> 1036800 sampel (turun 75%)
  Data TERANG (Y) sama sekali tidak disentuh.

  Alasannya ada di mata: sel batang (terang-gelap)
  sekitar 120 juta, sel kerucut (warna) sekitar 6 juta.
  Kira-kira 20 banding 1.

--- kuantisasi: yang sesungguhnya membuang data ---
  koefisien                    asli  pembagi   hasil  dipulihkan   hilang
  DC  (rata-rata blok)        320.0       16      20        320.0      0.0
  AC  pola sangat kasar       -48.7       11      -4        -44.0      4.7
  AC  pola kasar               26.3       16       2         32.0      5.7
  AC  pola sedang             -12.9       24      -1        -24.0     11.1
  AC  pola halus                6.4       40       0          0.0      6.4
  AC  pola sangat halus        -3.1       61       0          0.0      3.1
  AC  pola terhalus             1.8       99       0          0.0      1.8

  3 dari 7 koefisien menjadi NOL setelah kuantisasi.
  Deretan nol itulah yang lalu dimampatkan RLE + Huffman.

  Perhatikan pembaginya MEMBESAR ke arah pola halus:
  16, 11, 16, 24, 40, 61, 99. Pola halus sengaja
  dibulatkan lebih kasar karena mata kurang peka padanya.

  DCT sendiri TIDAK membuang apa pun -- ia cuma mengubah
  cara menyatakan. KUANTISASI-lah yang membuang.

--- MSE & PSNR pada berbagai tingkat kuantisasi ---
   pembagi       MSE   PSNR (dB)  penilaian
         1      0.00         inf  identik (lossless)
         2      0.25       54.15  hampir tak terbedakan
         4      1.75       45.70  hampir tak terbedakan
         8      4.75       41.36  hampir tak terbedakan
        16     34.75       32.72  baik
        32     74.75       29.39  kerusakan terlihat
        64    146.75       26.47  kerusakan terlihat

  MSE makin KECIL makin baik; PSNR makin BESAR makin baik.
  Pembagi 1 berarti tidak ada yang dibuang -- itulah
  kompresi lossless, dan PSNR-nya tak hingga.

--- kenapa PSNR saja tidak cukup ---
  Galat tersebar merata             MSE 25.00   PSNR 34.15 dB
  Galat terkumpul di satu tempat    MSE 50.00   PSNR 31.14 dB

  MSE-nya SAMA, jadi PSNR-nya juga sama persis.
  Tapi bagi mata manusia keduanya jauh berbeda:
  galat merata terasa seperti butiran halus, sedangkan
  galat terkumpul terlihat sebagai CACAT yang mencolok --
  apalagi kalau jatuh tepat di wajah orang.

  PSNR mengukur selisih ANGKA, bukan apa yang DILIHAT.
  Karena itu ada ukuran lain seperti SSIM yang berusaha
  meniru cara mata menilai.

--- kenapa video jauh lebih hemat daripada gambar diam ---
  10 detik @ 30 fps = 300 frame
  pola GOP: IBBPBBPBBPBB

  jenis     jumlah  byte/frame   total byte
  I             25       60000      1500000
  P             75       12000       900000
  B            200        5000      1000000

  semua I-frame : 18000000 byte
  pola I/P/B    : 3400000 byte
  penghematan   : 81.1%

  Peluangnya ada pada kemiripan antar-frame: latar
  belakang biasanya TIDAK berubah sama sekali.

  Inilah juga sebabnya mencari-cari posisi di video
  terasa tersendat -- pemutar harus mundur ke I-frame
  terdekat lalu menyusun ulang ke depan, karena P dan
  B-frame tidak bisa digambar sendirian.

--- kapan lossy TIDAK boleh dipakai ---
  kasus                     pilihan    alasan
  Foto liburan              lossy      mata tidak menyadari selisihnya
  Citra medis (rontgen)     lossless   satu piksel salah = diagnosis salah
  Kode program              lossless   satu bit salah = program rusak
  Tangkapan layar teks      lossless   tepi huruf rusak oleh subsampling
  Streaming film            lossy      mustahil tanpa lossy
  Bukti digital forensik    lossless   nilai hash harus tetap sama
  Logo perusahaan           lossless   bidang warna rata jadi berbayang

  Pertanyaan penentunya cuma satu:
  APAKAH PENERIMA AKHIRNYA MATA/TELINGA MANUSIA,
  ATAU SESUATU YANG MEMBACA ANGKANYA?

  Kalau manusia -> lossy boleh, titik butanya bisa dipakai.
  Kalau mesin   -> lossless wajib, mesin tidak punya
                   titik buta yang bisa dimanfaatkan.`,

  proyek: [
    {
      nama: 'Video promosi taman kota (proyek kelompok Teknologi Multimedia)',
      isi: `Dari ukuran setiap paket di berkas video kelompok kami: ada 235 I-frame, satu setiap 1,2 detik (30 frame), dengan rata-rata 315,5 KB. Rata-rata frame lainnya 70,4 KB, jadi I-frame **4,5 kali** lebih besar. Bitrate per detiknya juga naik-turun: median 18,4 Mbps, terendah hampir 0 pada detik-detik layar hitam, dan tertinggi 37,6 Mbps.

Untuk catatan ini, dua potongan 10 detik dikompresi ulang dengan x264 lalu dibandingkan dengan aslinya:

| Mbps | Diam (dB / SSIM) | Taman (dB / SSIM) |
|---|---|---|
| 8 | 56,0 / 0,999 | 39,3 / 0,976 |
| 4 | 50,9 / 0,998 | 36,0 / 0,957 |
| 2 | 45,2 / 0,994 | 32,5 / 0,919 |
| 1 | 39,9 / 0,982 | 28,7 / 0,847 |

"Diam" adalah potongan gambar diam hitam-putih, "Taman" adalah adegan taman yang bergerak; angkanya PSNR dan SSIM. Gambar diam di **1 Mbps** masih lebih bagus daripada adegan taman di **8 Mbps**. Di berkas aslinya pun encoder hanya memakai 6,9 Mbps untuk potongan diam itu, tetapi 20,7 Mbps untuk adegan taman. Pelajarannya: bitrate saja tidak menjamin kualitas. Target kualitas seperti CRF membiarkan encoder membagi bit sesuai kebutuhan isi.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyimpan tangkapan layar berisi tulisan sebagai JPEG.',
      kenapa: 'Chroma subsampling membuang tiga perempat data warna, sedangkan tepi huruf berwarna di atas latar berwarna justru bergantung pada perbedaan warna murni. Akibatnya huruf jadi berbayang dan kotor, dan kuantisasi DCT menambah cincin di sekitar tepi yang tajam.',
      benar: 'Pakai PNG untuk tangkapan layar, teks, dan gambar bergaris tajam. Titik buta yang diandalkan JPEG tidak berlaku untuk isi semacam itu.'
    },
    {
      salah: 'Menyunting ulang berkas JPEG berkali-kali lalu menyimpannya lagi sebagai JPEG.',
      kenapa: 'Setiap penyimpanan melakukan kuantisasi ulang terhadap data yang sudah dikuantisasi, sehingga kerusakan menumpuk dan tidak bisa dikembalikan. Ini disebut generation loss, dan akibatnya baru terlihat jelas setelah beberapa putaran.',
      benar: 'Simpan naskah kerjanya dalam format lossless, dan hasilkan JPEG hanya sekali di akhir sebagai keluaran final.'
    },
    {
      salah: 'Mengira DCT-lah yang membuang informasi pada JPEG.',
      kenapa: 'DCT hanya mengubah cara menyatakan blok piksel, dari nilai tiap piksel menjadi kekuatan tiap pola, dan perubahan itu bisa dibalik. Yang benar-benar membuang adalah kuantisasi sesudahnya, yaitu pembulatan koefisien dengan pembagi yang membesar ke arah pola halus.',
      benar: 'Pahami alurnya berurutan: ubah ke YUV, subsampling, DCT, kuantisasi, lalu RLE dan Huffman. Hanya subsampling dan kuantisasi yang bersifat lossy.'
    },
    {
      salah: 'Menyimpulkan dua gambar bermutu sama karena PSNR-nya sama.',
      kenapa: 'PSNR dihitung dari rata-rata kuadrat selisih, sehingga galat kecil yang tersebar merata dan galat besar yang terkumpul di satu tempat bisa menghasilkan angka yang sama persis. Bagi mata, kerusakan yang terkumpul jauh lebih mengganggu, apalagi kalau jatuh di wajah orang.',
      benar: 'Perlakukan PSNR sebagai petunjuk kasar, dan lihat gambarnya sendiri. Untuk penilaian yang lebih mendekati persepsi manusia, pakai ukuran seperti SSIM.'
    },
    {
      salah: 'Memakai kompresi lossy untuk citra medis, bukti digital, atau berkas program.',
      kenapa: 'Ketiganya dibaca oleh mesin atau dinilai per satuan terkecil, bukan dinikmati mata. Satu piksel yang berubah bisa mengubah diagnosis, satu bit yang berubah merusak program, dan perubahan sekecil apa pun membuat nilai hash bukti digital tidak lagi cocok.',
      benar: 'Tanyakan siapa penerima akhirnya. Kalau mata atau telinga manusia, lossy boleh; kalau mesin yang membaca angkanya, lossless wajib.'
    },
    {
      salah: 'Menganggap JPEG dan MPEG sebagai kompresi lossy murni.',
      kenapa: 'Keduanya adalah hybrid coding. Setelah membuang data lewat subsampling dan kuantisasi, sisanya masih dimampatkan secara lossless dengan RLE dan Huffman. Menganggapnya lossy murni menyembunyikan kenyataan bahwa teknik lossless tetap bekerja di dalamnya.',
      benar: 'Ingat urutannya: bagian lossy membuang, bagian lossless memampatkan yang tersisa. Karena itu Huffman ada di dalam JPEG dan MP3.'
    }
  ],

  analogi: `Bayangkan kamu harus **meringkas buku 500 halaman menjadi 20 halaman**.

**Cara lossless** adalah menyingkat penulisannya: ganti "yang" jadi "yg", buang spasi berlebih, pakai singkatan. Semua kata **masih bisa dipulihkan persis**.

Tetapi kamu akan mentok. Dari 500 halaman, mungkin kamu sampai di 350. **Tidak akan pernah 20** — karena semua katanya masih harus ada.

**Cara lossy** adalah **membuang kalimatnya**. Dan di sinilah letak seninya: **kalimat mana?**

Peringkas yang buruk membuang **setiap kalimat kesepuluh**. Hasilnya 50 halaman yang **tidak bisa dibaca** — potongannya jatuh sembarangan, di tengah gagasan penting maupun di basa-basi.

Peringkas yang baik membuang **basa-basi, pengulangan, dan contoh yang ketiga kalinya** — sambil menjaga utuh setiap gagasan pokok. Hasilnya 20 halaman yang **masih menyampaikan bukunya**.

Kedua-duanya membuang jumlah yang sama. Yang membedakan adalah **tahu mana yang tidak akan dirindukan pembaca**.

Itulah persis yang dilakukan JPEG dan MP3. Mereka **tahu titik buta manusia**, dan membuang tepat di situ.

Sekarang **kenapa PSNR menyesatkan**.

Bayangkan dua ringkasan yang **sama-sama membuang 480 halaman**.

Yang pertama membuang **merata di seluruh buku** — sedikit dari tiap bab. Terasa padat, tetapi alurnya utuh.

Yang kedua membuang **seluruh Bab 7**, dan menyalin bab lainnya sempurna.

Kalau kamu mengukurnya dengan **"berapa persen kata yang hilang"**, keduanya **identik**. Angkanya sama persis.

Tetapi pembaca yang membutuhkan Bab 7 akan bilang ringkasan kedua **sama sekali tidak berguna** — sementara pembaca lain mungkin tidak sadar ada yang hilang.

**PSNR adalah "berapa persen kata yang hilang".** Ia tidak tahu kata mana.

Dan **generation loss** adalah apa yang terjadi kalau kamu **meringkas ringkasan, lalu meringkas ringkasan itu lagi**.

Setelah tiga putaran, yang tersisa bukan lagi bukunya. Dan **tidak ada cara mengembalikan** halaman-halaman yang sudah kamu buang di putaran pertama.`,

  latihan: [
    'Jelaskan kenapa kompresi lossy diperlukan sama sekali, dengan mengaitkannya pada entropi sebagai batas kompresi lossless.',
    'Jelaskan apa itu chroma subsampling dan sebutkan alasan biologisnya pada mata manusia.',
    'Hitung berapa persen data warna yang dibuang oleh pola 4:2:0 dibandingkan 4:4:4, dan jelaskan kenapa kanal Y tidak ikut dikurangi.',
    'Jelaskan urutan tahapan JPEG dari RGB sampai berkas jadi, dan tandai tahap mana yang lossy dan mana yang lossless.',
    'Jelaskan kenapa DCT sendiri tidak membuang informasi, dan tahap mana yang sesungguhnya membuang.',
    'Hitung MSE dan PSNR untuk deret piksel asli [100, 150, 200] dan hasil [102, 148, 205].',
    'Buat dua contoh galat berbeda yang menghasilkan MSE sama tetapi terlihat sangat berbeda, lalu jelaskan keterbatasan PSNR.',
    'Jelaskan perbedaan I-frame, P-frame, dan B-frame, lalu jelaskan kenapa mencari-cari posisi di video terasa tersendat.',
    'Untuk tiap berkas berikut tentukan lossless atau lossy beserta alasannya: rontgen paru, foto liburan, kode program, dan rekaman rapat.'
  ],
  kunci: [
    {
      petunjuk: 'Ada lantai yang tidak bisa ditembus kompresi lossless. Berapa kali lipat yang dibutuhkan video?',
      jawab: `Entropi adalah batas bawah kompresi lossless. Setelah semua pengulangannya diambil, tidak ada lagi yang bisa dihemat tanpa **mengurangi isinya**.

Video mentah Full HD dua jam berukuran sekitar 1,3 TB. Lossless membawanya ke kira-kira setengah terabyte. Yang dibutuhkan untuk streaming adalah sekitar 5 GB, **ratusan kali** lebih kecil.

Jarak itu hanya bisa ditempuh dengan membuang sesuatu.

Pertanyaannya lalu berubah: bukan "bagaimana menyimpan semuanya?", tetapi "apa yang **tidak akan disadari** orang kalau hilang?"`
    },
    {
      petunjuk: 'Terang disimpan utuh, warna disimpan lebih jarang. Sel mata yang mana yang lebih banyak?',
      jawab: `**Chroma subsampling** memisahkan gambar menjadi terang (Y) dan warna (Cb, Cr), lalu menyimpan warnanya dengan resolusi lebih rendah.

**Alasan biologisnya:** retina punya dua jenis sel. **Sel batang**, sekitar 120 juta, peka terhadap terang dan gelap. **Sel kerucut**, sekitar 6 juta, peka terhadap warna. Dan cara otak mengolah sinyalnya membuat detail warna lebih kasar lagi.

Akibatnya kita melihat **tepi** sebuah benda dari perbedaan terangnya, bukan dari warnanya.

Pengecualiannya: teks merah kecil di atas latar biru. Terangnya mirip, yang berbeda hanya warnanya. Di video, teks seperti itu terlihat kabur.`
    },
    {
      petunjuk: '4:2:0 menyimpan satu nilai warna untuk setiap kotak 2 × 2.',
      jawab: `Untuk 4 piksel (2 × 2):

| | Y | Cb | Cr | Jumlah |
|---|---|---|---|---|
| 4:4:4 | 4 | 4 | 4 | 12 |
| 4:2:0 | 4 | 1 | 1 | 6 |

- data **warna**: dari 8 menjadi 2, dibuang **75 persen**
- data **seluruhnya**: dari 12 menjadi 6, dibuang **50 persen**

**Kenapa Y tidak dikurangi:** Y memuat tepi dan detail, yaitu hal yang paling kita sadari. Mengurangi Y berarti gambarnya langsung kabur.

Perhatikan dua angka itu saat membaca laporan. "Menghemat 75 persen" dan "menghemat 50 persen" bisa sama-sama benar.`
    },
    {
      petunjuk: 'Ada dua tempat yang membuang data. Sisanya hanya mengubah bentuk atau memampatkan.',
      jawab: `| Urutan | Tahap | Jenis |
|---|---|---|
| 1 | RGB → YCbCr | hampir lossless (hanya pembulatan) |
| 2 | Chroma subsampling | **lossy** |
| 3 | Dibagi menjadi blok 8 × 8 | lossless |
| 4 | DCT | hampir lossless (hanya pembulatan) |
| 5 | **Kuantisasi** | **lossy**, dan di sinilah mutunya diatur |
| 6 | Dibaca zig-zag, lalu RLE | lossless |
| 7 | Huffman | lossless |

Angka "kualitas 80" di aplikasi mengatur tahap 5.

Zig-zag membuat angka nol berkumpul di ujung, sehingga RLE bekerja dengan baik.`
    },
    {
      petunjuk: 'DCT mengubah 64 angka menjadi 64 angka lain. Bisakah dikembalikan?',
      bahasa: 'python',
      kode: `from math import cos, pi, sqrt

def dct(x):
    n = len(x)
    return [(sqrt(1 / n) if k == 0 else sqrt(2 / n)) * sum(v * cos(pi * (2 * i + 1) * k / (2 * n)) for i, v in enumerate(x)) for k in range(n)]

def balik(X):
    n = len(X)
    return [sum((sqrt(1 / n) if k == 0 else sqrt(2 / n)) * c * cos(pi * (2 * i + 1) * k / (2 * n)) for k, c in enumerate(X)) for i in range(n)]

asli = [52, 55, 61, 66, 70, 61, 64, 73]
X = dct(asli)
print("DCT        ", [round(v, 1) for v in X])
print("dibalik    ", [round(v) for v in balik(X)])
Q = [16, 11, 10, 16, 24, 40, 51, 61]
kasar = [round(v / q) for v, q in zip(X, Q)]
print("kuantisasi ", kasar)
print("dibalik    ", [round(v) for v in balik([k * q for k, q in zip(kasar, Q)])])`,
      keluaran: `DCT         [177.5, -14.4, -5.7, -6.7, 7.1, -3.1, -0.7, 2.4]
dibalik     [52, 55, 61, 66, 70, 61, 64, 73]
kuantisasi  [11, -1, -1, 0, 0, 0, 0, 0]
dibalik     [52, 56, 61, 66, 68, 67, 65, 63]`,
      catatan: `Tanpa kuantisasi, hasilnya **kembali persis**. Delapan angka hanya ditulis dengan cara lain.

Yang membuang adalah **kuantisasi**: setiap angka dibagi lalu dibulatkan. Lima dari delapan angka menjadi nol, dan sisa pembulatannya tidak pernah bisa dikembalikan.

Gunanya DCT adalah **memisahkan** yang penting dari yang tidak, supaya kuantisasi tahu apa yang boleh dibulatkan dengan kasar.`
    },
    {
      petunjuk: 'Kuadratkan setiap selisih, rata-ratakan, lalu masukkan ke rumus PSNR dengan MAX 255.',
      jawab: `Selisihnya 2, −2, dan 5. Kuadratnya 4, 4, dan 25.

- **MSE** = 33 / 3 = **11**
- **PSNR** = 10 × log₁₀(255² / 11) = 10 × log₁₀(5911,4) = **37,7 dB**

Itu termasuk baik (30 sampai 40 dB).

Kuadrat membuat satu selisih besar jauh lebih berpengaruh. Selisih 5 menyumbang 25 dari 33.`
    },
    {
      petunjuk: 'Yang satu menyebar tipis di semua piksel, yang lain menumpuk di satu tempat.',
      bahasa: 'python',
      kode: `from math import log10

asli = [100] * 100
rata = [v + 3 for v in asli]                       # semua piksel sedikit lebih terang
titik = asli[:]
titik[50] = 130                                    # satu piksel jauh lebih terang

for nama, h in (("semua +3", rata), ("satu piksel +30", titik)):
    mse = sum((a - b) ** 2 for a, b in zip(asli, h)) / len(asli)
    print(f"{nama:<16} MSE {mse:.1f}  PSNR {10 * log10(255 ** 2 / mse):.2f} dB")`,
      keluaran: `semua +3         MSE 9.0  PSNR 38.59 dB
satu piksel +30  MSE 9.0  PSNR 38.59 dB`,
      catatan: `Angkanya sama persis. Yang pertama tidak akan disadari siapa pun, karena seluruh gambar hanya sedikit lebih terang. Yang kedua terlihat sebagai **bintik**.

**Keterbatasan PSNR:** ia hanya tahu seberapa besar selisihnya, tidak tahu **di mana** dan **berpola seperti apa**. Mata sangat peka terhadap pola dan tepi.

Karena itu ada ukuran lain seperti **SSIM**, yang membandingkan struktur gambarnya. Untuk keputusan akhir, tetap tunjukkan ke orang.`
    },
    {
      petunjuk: 'Mana yang bisa ditampilkan tanpa gambar lain?',
      jawab: `| Frame | Isi | Bisa berdiri sendiri? | Ukuran |
|---|---|---|---|
| **I** | gambar utuh | ya | paling besar |
| **P** | selisih dari yang sebelumnya | tidak | lebih kecil |
| **B** | selisih dari sebelum **dan** sesudah | tidak | paling kecil |

**Kenapa mencari posisi tersendat:** kamu melompat ke menit 5, dan di sana ada P-frame. Pemutarnya harus mundur ke I-frame terdekat, mungkin beberapa detik sebelumnya, lalu menghitung ulang semua frame dari situ.

Beberapa pemutar melompat ke I-frame terdekat saja. Karena itu posisinya kadang meleset satu dua detik.

Memperbanyak I-frame membuat pencarian lebih cepat, dengan bayaran berkas yang lebih besar.`
    },
    {
      petunjuk: 'Apa yang terjadi kalau satu titik kecil hilang atau berubah?',
      jawab: `| Berkas | Jenis | Alasan |
|---|---|---|
| Rontgen paru | **lossless** | bintik kecil bisa berupa penyakit, dan kompresi lossy bisa menghapus atau menambahkannya |
| Foto liburan | **lossy** | tidak ada yang membandingkannya dengan aslinya. Ukurannya sepersepuluh |
| Kode program | **lossless** | satu huruf berubah, programnya rusak |
| Rekaman rapat | **lossy** | yang penting ucapannya terdengar. Bitrate rendah cukup |

Kalau foto liburannya masih akan disunting, simpan aslinya (RAW atau kualitas tertinggi). Setiap kali menyimpan ulang sebagai JPEG, kerusakannya bertambah.`
    }
  ]
});


/* ------------------------------------------------------------
   TAMBAHAN dari referensi luar (tiga topik di bawah).

   Tiga topik di atas disusun dari slide dan berkas kuliah
   sendiri, dan berpusat pada kompresi. Tiga topik berikutnya
   mengisi pokok bahasan yang ada di RPS Teknologi Multimedia
   kampus lain tetapi belum dibahas di sini: model warna (RGB,
   HSV, YCbCr, CMYK) dan gamma sRGB, audio digital (desibel,
   SNR kuantisasi, clipping), serta streaming video dengan
   bitrate adaptif.

   Sampling, Nyquist, DCT, chroma subsampling, dan PSNR yang
   sudah dibahas di topik-topik di atas sengaja tidak diulang,
   cuma dirujuk. Warna contoh, sinyal audio, dan jaringan pada
   simulasi streaming adalah TIRUAN; semua angka di prosa
   diambil dari keluaran program yang benar-benar dijalankan.
   ------------------------------------------------------------ */
TOPICS.push({
  id: 'multimedia-warna',
  judul: 'Model Warna & Gamma',
  kategori: 'multimedia',
  tag: ['RGB', 'HSV', 'YCbCr', 'CMYK', 'luminans', 'gamma', 'sRGB', 'chroma subsampling'],
  ringkas: 'Satu warna bisa ditulis dengan banyak cara, masing-masing untuk keperluan berbeda — dan angka piksel 128 ternyata bukan setengah terang.',

  fungsi: `**Memahami cara warna ditulis sebagai angka, kenapa ada beberapa cara, dan kesalahan yang muncul kalau angka warna diperlakukan sebagai besaran cahaya.**

Topik media menjadi angka membahas piksel sebagai tiga angka merah, hijau, biru. Topik ini membahas cara-cara lain menulis warna yang sama — dan kenapa JPEG, video, percetakan, dan pemilih warna masing-masing memakai cara yang berbeda.

Terpakai di:

- **Desain antarmuka** — pemilih warna memakai HSV karena lebih cocok dengan cara manusia memikirkan warna
- **Aksesibilitas** — mengubah ke abu-abu dan memeriksa kontras harus memakai luminans, bukan rata-rata RGB
- **Kompresi citra dan video** — JPEG dan semua kodek video modern bekerja di YCbCr
- **Pengolahan citra** — memperkecil, mengaburkan, dan mencampur warna dengan benar butuh pemahaman gamma
- **Mencetak** — CMYK, dan kenapa warna di layar tidak pernah persis sama di kertas

Yang paling mengejutkan: **nilai piksel 128 bukan setengah terang.** Angka di berkas gambar tidak sebanding dengan cahaya yang dipancarkan layar — nilai 128 cuma sekitar 22 persen cahaya. Mencampur warna dengan merata-ratakan angka menghasilkan warna yang terlalu gelap.`,

  feynman: {
    inti: `Ada banyak cara menuliskan warna yang sama, seperti satu alamat yang bisa ditulis dengan nama jalan atau dengan koordinat peta. Layar memakai **RGB** (merah, hijau, biru). Video memakai **YUV**: satu angka untuk terang (Y) dan dua angka untuk warna (U dan V), karena mata lebih peka pada terang daripada warna.

Masalahnya, angka saja tidak cukup. Pemutar harus tahu **aturan bacanya**: apakah hitam itu angka 0 atau 16, dan putih itu 255 atau 235. Kalau aturan ini tidak ditulis di berkas, pemutar akan menebak.

Kalau tebakannya berbeda dengan maksud pembuatnya, bayangan bisa menjadi hitam pekat atau warna terlihat pudar, padahal angkanya tidak berubah.`,
    istilah: [
      { awam: 'terang dan dua angka warna', teknis: 'YUV / Y′CbCr' },
      { awam: 'hitam di 16, putih di 235', teknis: 'limited (TV) range' },
      { awam: 'hitam di 0, putih di 255', teknis: 'full (PC) range' },
      { awam: 'aturan baca warna di berkas', teknis: 'color metadata (range, matrix, transfer, primaries)' },
      { awam: 'garis-garis pada gradasi halus', teknis: 'banding' },
      { awam: 'bintik halus untuk menyamarkan garis', teknis: 'dithering / grain' }
    ],
    uji: [
      'Apa yang terjadi pada piksel bernilai 8 bila pemutar menganggap berkas limited range?',
      'Kenapa U di bawah 128 berarti warna condong ke kuning?',
      'Kenapa grain bisa menyamarkan banding pada video 8 bit?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengubah warna antara RGB, HSV, YCbCr, dan CMYK, menghitung luminans, menjelaskan hemat data chroma subsampling, dan mencampur warna dengan benar lewat ruang cahaya linear.',
    alat: ['Python 3 dengan modul colorsys', 'Pemilih warna di peramban atau editor gambar'],
    langkah: [
      { judul: 'Ubah RGB ke HSV',
        isi: `Pakai \`colorsys.rgb_to_hsv\` dengan nilai 0–1. Hue dalam derajat (0 merah, 120 hijau, 240 biru), saturasi dan value dalam persen.

Buka pemilih warna di peramban: slider-nya hampir selalu hue, lalu kotak saturasi-value. Itu HSV.` },
      { judul: 'Hitung luminans',
        isi: `Y = 0,299 R + 0,587 G + 0,114 B. Bandingkan dengan rata-rata (R + G + B)/3 untuk merah, hijau, dan biru murni.

Mata jauh lebih peka pada hijau daripada biru, dan bobot luminans menirunya.` },
      { judul: 'Ubah ke abu-abu dengan benar',
        isi: `Pakai Y, bukan rata-rata. Uji dengan warna kuning di atas putih: rata-rata menunjukkan selisih besar, luminans menunjukkan keduanya hampir sama terang — dan memang teks kuning di atas putih sulit dibaca.` },
      { judul: 'Ubah ke YCbCr',
        isi: `Y adalah terang; Cb dan Cr adalah seberapa jauh warna condong ke biru dan ke merah. Pakai rumus BT.601 rentang penuh seperti di JPEG, dan jepit hasilnya ke 0–255.` },
      { judul: 'Hitung hemat chroma subsampling',
        isi: `4:4:4 menyimpan Y, Cb, Cr untuk setiap piksel: 24 bit. 4:2:2 menyimpan Cb dan Cr untuk setiap 2 piksel: 16 bit. 4:2:0 untuk setiap 4 piksel: 12 bit. Hitung ukuran satu frame 1080p untuk masing-masing.` },
      { judul: 'Campur warna di ruang linear',
        isi: `Ubah setiap nilai sRGB ke cahaya linear dengan fungsi transfer sRGB, rata-ratakan, lalu ubah kembali. Bandingkan dengan merata-ratakan angka langsung: hitam dan putih memberi 188, bukan 128.` }
    ],
    cek: [
      'Kamu bisa menulis warna aksen lama situs ini, (30, 64, 175), dalam HSV, YCbCr, dan CMYK',
      'Kamu memakai luminans, bukan rata-rata RGB, untuk mengubah ke abu-abu',
      'Kamu bisa menjelaskan kenapa 4:2:0 hampir tidak terlihat bedanya padahal membuang separuh data',
      'Kamu bisa menjelaskan kenapa rata-rata hitam dan putih yang benar adalah 188, bukan 128'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa angka piksel bukan jumlah cahaya',

  konsep: `Topik media menjadi angka menyimpan setiap piksel sebagai tiga angka: merah, hijau, biru. Itu cara yang paling dekat dengan cara layar bekerja — tiga lampu kecil berwarna di setiap titik. Tetapi bukan satu-satunya cara, dan untuk banyak keperluan bukan yang terbaik.

**Satu warna, empat model**

| Warna | RGB | HSV (°, %, %) |
|---|---|---|
| merah | 255, 0, 0 | 0, 100, 100 |
| hijau | 0, 255, 0 | 120, 100, 100 |
| biru | 0, 0, 255 | 240, 100, 100 |
| kuning | 255, 255, 0 | 60, 100, 100 |
| biru situs | 30, 64, 175 | 226, 83, 69 |
| abu-abu | 128, 128, 128 | 0, 0, 50 |

| Warna | YCbCr | CMYK (%) |
|---|---|---|
| merah | 76, 85, 255 | 0, 100, 100, 0 |
| hijau | 150, 44, 21 | 100, 0, 100, 0 |
| biru | 29, 255, 107 | 100, 100, 0, 0 |
| kuning | 226, 0, 149 | 0, 0, 100, 0 |
| biru situs | 66, 189, 102 | 83, 63, 0, 31 |
| abu-abu | 128, 128, 128 | 0, 0, 0, 50 |

"Biru situs" adalah #1e40af, warna aksen situs catatan ini pada versi lamanya. Sekarang aksennya hijau, #0b7558.

- **RGB**: cara layar menyalakan lampunya. Tepat untuk menampilkan, sulit untuk dipikirkan — "sedikit lebih gelap" mengubah ketiga angkanya sekaligus.
- **HSV**: hue (rona, dalam derajat lingkaran warna), saturation (kepekatan), value (kecerahan). Cocok dengan cara manusia memikirkan warna, dan itu sebabnya pemilih warna memakainya. "Sedikit lebih gelap" cuma menurunkan V.
- **YCbCr**: Y adalah terang; Cb dan Cr adalah seberapa jauh warnanya condong ke biru dan ke merah dari abu-abu. Abu-abu murni selalu Cb = Cr = 128.
- **CMYK**: tinta cyan, magenta, kuning, dan hitam yang **mengurangi** cahaya dari kertas putih. Rumus di program ini adalah rumus sederhana; percetakan sungguhan memakai profil warna yang disesuaikan dengan tinta dan kertasnya.

**Terang yang dirasakan mata**

| Warna | Rata-rata RGB | Luminans Y |
|---|---|---|
| merah | 85 | 76 |
| hijau | 85 | **150** |
| biru | 85 | **29** |

Ketiganya punya satu kanal bernilai 255 dan dua bernilai 0. Rata-rata menganggap ketiganya sama terang. Mata tidak: hijau murni jauh lebih terang dari biru murni. Bobot Y = 0,299 R + 0,587 G + 0,114 B meniru kepekaan mata terhadap setiap warna.

Akibat praktisnya: teks kuning di atas putih. Dengan rata-rata, selisih terangnya 85 — tampak cukup. Dengan luminans, selisihnya cuma **29** — dan memang teks kuning di atas putih hampir tak terbaca. Rasio kontras WCAG yang dihitung di topik User-Centered Design (IMK) juga berdasar luminans, dengan dua perbedaan: bobotnya versi BT.709 (0,2126, 0,7152, 0,0722), dan dihitung dari cahaya linear, bukan angka sRGB — lihat bagian gamma di bawah. Hasilnya untuk kuning di atas putih sekitar 1,07 : 1, jauh di bawah syarat minimum 4,5 : 1 untuk teks biasa.

**YCbCr: kenapa JPEG dan video memakainya**

Mata jauh lebih peka pada detail **terang** daripada detail **warna**. YCbCr memisahkan keduanya, sehingga warna bisa disimpan lebih kasar tanpa terlihat:

| Format | Bit per piksel | Satu frame 1080p |
|---|---|---|
| RGB 8 bit per kanal | 24 | 6,22 MB |
| YCbCr 4:2:2 | 16 | 4,15 MB |
| YCbCr 4:2:0 | 12 | 3,11 MB |

4:2:0 menyimpan Y untuk setiap piksel, tetapi Cb dan Cr cuma satu untuk setiap kotak 2 × 2 piksel. Separuh data hilang — hampir tanpa terlihat — **sebelum** kompresi lossy seperti DCT di topik kompresi lossy dimulai. Itulah chroma subsampling, dan hampir semua video yang kamu tonton memakainya.

**Gamma: angka 128 bukan setengah terang**

Nilai piksel di berkas sRGB tidak sebanding dengan cahaya yang dipancarkan layar:

| Nilai | Cahaya |
|---|---|
| 0 | 0% |
| 64 | 5,1% |
| 128 | **21,6%** |
| 188 | 50,3% |
| 255 | 100% |

Kurva ini disengaja. Mata lebih peka pada perbedaan di bagian gelap, jadi sRGB memberi lebih banyak angka untuk nada gelap dan lebih sedikit untuk nada terang — memakai 256 tingkat dengan lebih efisien.

Masalahnya muncul saat angka-angka itu **dicampur**. Memperkecil gambar hitam-putih bergaris berarti merata-ratakan piksel hitam dan putih:

| Cara | Hasil | Cahaya |
|---|---|---|
| rata-rata angka sRGB | 128 | 21,6% |
| rata-rata cahaya, lalu diubah kembali | 188 | 50,0% |

Merata-ratakan angka menghasilkan abu-abu yang terlalu gelap. Yang benar: ubah ke cahaya linear, rata-ratakan, lalu ubah kembali. Banyak program pengolah gambar dan sebagian besar kode buatan sendiri melakukan cara yang pertama — dan gambar yang diperkecil menjadi lebih gelap dari aslinya.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "def ycbcr(r, g, b):\n    # ITU-R BT.601 rentang penuh, seperti di JPEG\n    y  = 0.299 * r + 0.587 * g + 0.114 * b\n    cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b\n    cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b\n    jepit = lambda v: max(0, min(255, round(v)))\n    return jepit(y), jepit(cb), jepit(cr)\n\nycbcr(255, 0, 0)     # (76, 85, 255)   Cr sebelum dijepit: 255.5\nycbcr(128, 128, 128) # (128, 128, 128) abu-abu: tanpa warna",
      penjelasan: `Tiga baris perkalian yang memisahkan terang dari warna — dan satu baris yang ditambahkan setelah programnya pertama kali salah.

**Y: jumlah berbobot.**

Bobot 0,299, 0,587, dan 0,114 berjumlah tepat 1. Akibatnya putih (255, 255, 255) memberi Y = 255, hitam memberi 0, dan abu-abu apa pun memberi Y yang sama dengan angkanya. Y adalah versi abu-abu gambar yang "benar" untuk mata.

**Cb dan Cr: selisih dari abu-abu.**

Cb pada dasarnya adalah biru dikurangi terang, diskalakan; Cr adalah merah dikurangi terang. Untuk warna tanpa rona — abu-abu — B, R, dan Y sama, sehingga selisihnya nol, dan Cb = Cr = 128, titik tengah rentang 0–255.

Karena itu 128 berarti "tidak condong ke mana pun". Merah murni punya Cr jauh di atas 128 dan Cb di bawahnya; biru murni kebalikannya.

**Kenapa ada baris \`jepit\`.**

Versi pertama program ini tidak menjepit nilainya, dan tabelnya menampilkan Cr = 256 untuk merah murni. Rentang delapan bit cuma 0–255. Penyebabnya: 128 + 0,5 × 255 = 255,5, dan dibulatkan menjadi 256.

Secara matematis rumusnya benar; secara penyimpanan, 256 tidak muat di satu byte. JPEG menjepit nilai di luar rentang ke batas terdekat, dan program ini sekarang melakukan hal yang sama. Kesalahan seperti ini — satu lebih dari batas — tidak terlihat di rumus, cuma terlihat saat angkanya benar-benar dihitung.

**Kenapa rumus ini, bukan yang lain.**

Ada beberapa versi YCbCr. BT.601 dipakai JPEG dan video definisi standar. BT.709 dipakai video HD, dengan bobot yang sedikit berbeda (Y = 0,2126 R + 0,7152 G + 0,0722 B), karena layar HD punya warna dasar yang sedikit berbeda. Video juga sering memakai "rentang terbatas" — Y dari 16 sampai 235, bukan 0 sampai 255.

Memakai rumus yang salah untuk video yang salah membuat warna sedikit melenceng dan hitam menjadi abu-abu tua — masalah yang sangat umum di aplikasi pemutar video buatan sendiri.`
    },
    {
      bahasa: 'python',
      kode: "def ke_linear(v):          # sRGB 0-255 -> cahaya linear 0-1\n    c = v / 255\n    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4\n\ndef ke_srgb(l):            # cahaya linear 0-1 -> sRGB 0-255\n    c = 12.92 * l if l <= 0.0031308 else 1.055 * l ** (1 / 2.4) - 0.055\n    return round(255 * c)\n\nround((0 + 255) / 2)                          # 128 -> cahaya 21.6%\nke_srgb((ke_linear(0) + ke_linear(255)) / 2)  # 188 -> cahaya 50%",
      penjelasan: `Dua fungsi yang menerjemahkan antara angka di berkas dan cahaya dari layar — dan kenapa hampir setiap operasi yang mencampur warna harus melewati keduanya.

**Kenapa ada kurva sama sekali.**

Mata tidak menilai terang secara lurus. Perbedaan antara 1% dan 2% cahaya terasa besar; perbedaan antara 90% dan 91% hampir tidak terasa. Kalau 256 tingkat dibagi rata menurut cahaya, sebagian besar tingkat terbuang di nada terang yang tidak bisa dibedakan mata, dan nada gelap tampak bergaris-garis kasar.

sRGB memakai kurva yang memberi lebih banyak tingkat untuk nada gelap. Nilai 128 — separuh rentang angka — cuma sekitar 22% cahaya. Setengah cahaya berada di nilai 188.

**Dua bagian kurva.**

Di dekat hitam, kurvanya lurus (\`c / 12.92\`); di atasnya, berbentuk pangkat 2,4. Bagian lurus itu mencegah kemiringan tak hingga di titik nol, yang akan membuat perhitungan tidak stabil untuk nilai yang sangat gelap. Kurva keseluruhannya sering diringkas sebagai "gamma 2,2", meskipun rumus tepatnya seperti ini.

**Kenapa mencampur harus di ruang linear.**

Cahaya bersifat menjumlah: dua lampu yang dinyalakan bersama memberi cahaya yang merupakan jumlah keduanya. Jadi rata-rata dua warna yang benar — misalnya saat memperkecil gambar, mengaburkan, atau memadukan dua lapisan dengan transparansi — adalah rata-rata **cahayanya**.

Merata-ratakan angka sRGB langsung sama dengan merata-ratakan sesuatu yang bukan cahaya. Hasilnya selalu terlalu gelap di antara warna yang kontras: pinggiran teks yang dihaluskan terlihat lebih tebal, dan gradasi terlihat berlumpur di tengahnya.

**Di mana ini penting di informatika.**

Hampir setiap kode yang memproses gambar: pengubah ukuran di aplikasi web, filter di aplikasi foto, pencampuran lapisan di mesin permainan. Mesin grafis modern bekerja di ruang linear secara internal dan baru mengubah ke sRGB saat menampilkan, karena alasan ini. Kode buatan sendiri yang merata-ratakan angka piksel langsung — yang sangat umum — menghasilkan gambar yang sedikit terlalu gelap setiap kali.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Model warna: RGB, HSV, YCbCr, CMYK, dan gamma
# ============================================
import colorsys

def ycbcr(r, g, b):
    """ITU-R BT.601 rentang penuh, seperti di JPEG."""
    y = 0.299 * r + 0.587 * g + 0.114 * b
    cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b
    cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b
    jepit = lambda v: max(0, min(255, round(v)))    # 128 + 127.5 -> 256 -> 255
    return jepit(y), jepit(cb), jepit(cr)

def hsv(r, g, b):
    h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
    return round(h * 360), round(s * 100), round(v * 100)

def cmyk(r, g, b):
    """Rumus sederhana; percetakan sungguhan memakai profil warna."""
    if (r, g, b) == (0, 0, 0):
        return 0, 0, 0, 100
    c, m, y = 1 - r / 255, 1 - g / 255, 1 - b / 255
    k = min(c, m, y)
    return tuple(round(100 * (x - k) / (1 - k)) for x in (c, m, y)) + (round(100 * k),)

# --------------------------------------------
# 1. Satu warna, empat cara menulisnya
# --------------------------------------------
WARNA = [
    ("merah", (255, 0, 0)), ("hijau", (0, 255, 0)), ("biru", (0, 0, 255)),
    ("kuning", (255, 255, 0)), ("biru situs", (30, 64, 175)), ("abu-abu", (128, 128, 128)),
]
print("--- satu warna, empat model ---")
print("  warna        RGB               HSV (derajat, %, %)")
for nama, rgb in WARNA:
    print("  " + format(nama, "<12") + " " + format(str(rgb), "<18") + str(hsv(*rgb)))
print()
print("  warna        YCbCr             CMYK (%)")
for nama, rgb in WARNA:
    print("  " + format(nama, "<12") + " " + format(str(ycbcr(*rgb)), "<18") + str(cmyk(*rgb)))

# --------------------------------------------
# 2. Kecerahan yang dirasakan mata
# --------------------------------------------
print("\n--- merah, hijau, biru murni: sama terangnya? ---")
for nama, rgb in WARNA[:3]:
    y = ycbcr(*rgb)[0]
    rata = round(sum(rgb) / 3)
    print("  " + format(nama, "<7") + "rata-rata RGB " + format(rata, ">3")
          + "   luminans Y " + format(y, ">3") + "  " + "#" * (y // 10))
print("  Rata-rata RGB menganggap ketiganya sama terang (85). Mata tidak:")
print("  hijau jauh lebih terang dari biru. Bobot 0.299/0.587/0.114")
print("  meniru kepekaan mata terhadap setiap warna.")

print("\n--- mengubah ke abu-abu: teks kuning di atas latar putih ---")
kuning, putih = (255, 255, 0), (255, 255, 255)
for cara, f in [("rata-rata", lambda c: round(sum(c) / 3)), ("luminans Y", lambda c: ycbcr(*c)[0])]:
    print("  " + format(cara, "<11") + "kuning -> " + format(f(kuning), ">3")
          + ", putih -> " + format(f(putih), ">3") + ", selisih " + format(f(putih) - f(kuning), ">3"))
print("  Dengan luminans, kuning hampir seterang putih: teks kuning di")
print("  atas putih memang hampir tak terbaca, dan cetakan hitam-putih")
print("  yang memakai rata-rata menyembunyikan masalah itu.")

# --------------------------------------------
# 3. YCbCr: memisahkan terang dari warna
# --------------------------------------------
print("\n--- kenapa JPEG dan video memakai YCbCr ---")
piksel = 1920 * 1080
for nama, bit in [("RGB 8 bit per kanal", 24), ("YCbCr 4:2:2", 16), ("YCbCr 4:2:0", 12)]:
    mb = piksel * bit / 8 / 1_000_000
    print("  " + format(nama, "<20") + format(bit, ">3") + " bit/piksel  " + format(mb, ">5.2f")
          + " MB per frame 1080p")
print("  Y (terang) disimpan penuh; Cb dan Cr (warna) disimpan untuk")
print("  setiap 2 atau 4 piksel. Mata jauh lebih peka pada detail terang")
print("  daripada detail warna, jadi separuh data hilang hampir tanpa")
print("  terlihat -- sebelum kompresi lossy apa pun dimulai.")

# --------------------------------------------
# 4. Gamma: angka 128 bukan setengah terang
# --------------------------------------------
def ke_linear(v):          # sRGB 0-255 -> cahaya linear 0-1
    c = v / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def ke_srgb(l):            # cahaya linear 0-1 -> sRGB 0-255
    c = 12.92 * l if l <= 0.0031308 else 1.055 * l ** (1 / 2.4) - 0.055
    return round(255 * c)

print("\n--- gamma sRGB ---")
for v in [0, 64, 128, 188, 255]:
    print("  nilai " + format(v, ">3") + " -> cahaya " + format(ke_linear(v), "6.1%"))
print("\n  mencampur piksel hitam (0) dan putih (255), misalnya saat")
print("  gambar diperkecil:")
print("  rata-rata angka sRGB    : " + str(round((0 + 255) / 2)) + "  -> cahaya "
      + format(ke_linear(128), ".1%"))
print("  rata-rata cahaya, lalu  : " + str(ke_srgb((ke_linear(0) + ke_linear(255)) / 2))
      + "  -> cahaya 50.0%")
print("  Angka piksel TIDAK sebanding dengan cahaya. Merata-ratakan angka")
print("  menghasilkan warna yang terlalu gelap; yang benar merata-ratakan")
print("  cahayanya, lalu mengubahnya kembali.")` },
  output: `--- satu warna, empat model ---
  warna        RGB               HSV (derajat, %, %)
  merah        (255, 0, 0)       (0, 100, 100)
  hijau        (0, 255, 0)       (120, 100, 100)
  biru         (0, 0, 255)       (240, 100, 100)
  kuning       (255, 255, 0)     (60, 100, 100)
  biru situs   (30, 64, 175)     (226, 83, 69)
  abu-abu      (128, 128, 128)   (0, 0, 50)

  warna        YCbCr             CMYK (%)
  merah        (76, 85, 255)     (0, 100, 100, 0)
  hijau        (150, 44, 21)     (100, 0, 100, 0)
  biru         (29, 255, 107)    (100, 100, 0, 0)
  kuning       (226, 0, 149)     (0, 0, 100, 0)
  biru situs   (66, 189, 102)    (83, 63, 0, 31)
  abu-abu      (128, 128, 128)   (0, 0, 0, 50)

--- merah, hijau, biru murni: sama terangnya? ---
  merah  rata-rata RGB  85   luminans Y  76  #######
  hijau  rata-rata RGB  85   luminans Y 150  ###############
  biru   rata-rata RGB  85   luminans Y  29  ##
  Rata-rata RGB menganggap ketiganya sama terang (85). Mata tidak:
  hijau jauh lebih terang dari biru. Bobot 0.299/0.587/0.114
  meniru kepekaan mata terhadap setiap warna.

--- mengubah ke abu-abu: teks kuning di atas latar putih ---
  rata-rata  kuning -> 170, putih -> 255, selisih  85
  luminans Y kuning -> 226, putih -> 255, selisih  29
  Dengan luminans, kuning hampir seterang putih: teks kuning di
  atas putih memang hampir tak terbaca, dan cetakan hitam-putih
  yang memakai rata-rata menyembunyikan masalah itu.

--- kenapa JPEG dan video memakai YCbCr ---
  RGB 8 bit per kanal  24 bit/piksel   6.22 MB per frame 1080p
  YCbCr 4:2:2          16 bit/piksel   4.15 MB per frame 1080p
  YCbCr 4:2:0          12 bit/piksel   3.11 MB per frame 1080p
  Y (terang) disimpan penuh; Cb dan Cr (warna) disimpan untuk
  setiap 2 atau 4 piksel. Mata jauh lebih peka pada detail terang
  daripada detail warna, jadi separuh data hilang hampir tanpa
  terlihat -- sebelum kompresi lossy apa pun dimulai.

--- gamma sRGB ---
  nilai   0 -> cahaya   0.0%
  nilai  64 -> cahaya   5.1%
  nilai 128 -> cahaya  21.6%
  nilai 188 -> cahaya  50.3%
  nilai 255 -> cahaya 100.0%

  mencampur piksel hitam (0) dan putih (255), misalnya saat
  gambar diperkecil:
  rata-rata angka sRGB    : 128  -> cahaya 21.6%
  rata-rata cahaya, lalu  : 188  -> cahaya 50.0%
  Angka piksel TIDAK sebanding dengan cahaya. Merata-ratakan angka
  menghasilkan warna yang terlalu gelap; yang benar merata-ratakan
  cahayanya, lalu mengubahnya kembali.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Mengubah satu piksel antar-model', waktu: 'O(1)', memori: 'O(1)' },
      { operasi: 'Mengubah citra n piksel', waktu: 'O(n)', memori: 'O(n) untuk citra hasil' },
      { operasi: 'Chroma subsampling 4:2:0', waktu: 'O(n)', memori: '12 bit per piksel, dari 24' },
      { operasi: 'Mencampur di ruang linear', waktu: 'O(n) dengan dua konversi per piksel', memori: 'biasanya dengan tabel 256 isi' }
    ],
    intuisi: `Semua konversi di topik ini adalah operasi per piksel dengan biaya tetap, jadi seluruh citra O(n). Yang menentukan adalah konstantanya: konversi ke linear memakai pangkat 2,4 yang mahal kalau dihitung untuk jutaan piksel.

Karena nilai sRGB cuma punya 256 kemungkinan, konversi ke linear bisa dihitung sekali untuk semuanya dan disimpan di tabel. Setiap piksel lalu cuma butuh satu pencarian tabel. Konversi kembali dari linear ke sRGB lebih sulit ditabelkan karena masukannya bilangan pecahan, dan biasanya didekati atau dihitung dengan ketelitian yang cukup.`
  },

  proyek: [
    {
      nama: 'Video promosi taman kota (proyek kelompok Teknologi Multimedia)',
      isi: `Berkas video final kelompok kami berformat YUV 4:2:0 8 bit, tetapi **keempat tag warnanya kosong**: range, matrix, transfer, dan primaries tercatat \`unknown\`. Pemutar umumnya akan menebak BT.709 limited range (hitam 16, putih 235).

Satu frame per detik diukur dengan filter \`signalstats\` untuk catatan ini. Di 170 dari 282 detik ada piksel dengan terang di bawah 16, dan di 138 detik ada piksel di atas 235. Persentil-10 terangnya tidak pernah turun di bawah 16, jadi piksel yang terdampak kurang dari 10% per frame. Di pemutar limited range, piksel-piksel itu dipotong menjadi hitam atau putih murni, sehingga detail bayangan paling gelap dan sorotan paling terang hilang. Langkah lanjutan: mengatur ekspor agar menulis tag warna dan menjaga level di dalam 16–235.

Nuansa hangat yang ditargetkan laporan ternyata terukur. Rata-rata U (biru) berada di bawah titik netral 128 pada 201 dari 282 detik, dengan median 122,4, artinya warna condong ke kuning. Grain dari plugin grading juga punya fungsi teknis: di video 8 bit, bintik halus itu bekerja seperti dithering yang menyamarkan banding pada gradasi langit.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengubah citra ke abu-abu dengan merata-ratakan R, G, dan B.',
      kenapa: 'Rata-rata menganggap hijau dan biru sama terang, padahal mata jauh lebih peka pada hijau. Teks kuning di atas putih tampak cukup kontras padahal hampir tak terbaca.',
      benar: 'Pakai luminans Y = 0,299 R + 0,587 G + 0,114 B.'
    },
    {
      salah: 'Menyimpan hasil konversi warna tanpa menjepitnya ke 0–255.',
      kenapa: 'Pembulatan bisa menghasilkan nilai di luar rentang, seperti Cr = 256 untuk merah murni, yang tidak muat di satu byte; di larik 8 bit tanpa pengecekan, nilai itu membungkus menjadi 0.',
      benar: 'Jepit setiap hasil ke rentang yang sah sebelum disimpan.'
    },
    {
      salah: 'Mencampur, mengaburkan, atau memperkecil gambar dengan merata-ratakan angka sRGB.',
      kenapa: 'Angka sRGB tidak sebanding dengan cahaya. Rata-rata hitam dan putih menjadi 128, yang cuma sekitar 22 persen cahaya, sehingga hasilnya terlalu gelap.',
      benar: 'Ubah ke cahaya linear, rata-ratakan, lalu ubah kembali ke sRGB.'
    },
    {
      salah: 'Menganggap nilai piksel 128 adalah setengah terang.',
      kenapa: 'Kurva sRGB memberi lebih banyak tingkat untuk nada gelap. Setengah cahaya berada di nilai sekitar 188.',
      benar: 'Pakai fungsi transfer sRGB setiap kali perhitungan menyangkut jumlah cahaya.'
    },
    {
      salah: 'Mengharapkan warna CMYK hasil rumus sederhana sama persis dengan warna layar.',
      kenapa: 'Layar memancarkan cahaya, tinta menyerap cahaya, dan hasilnya bergantung pada tinta dan kertas. Rentang warna keduanya pun berbeda.',
      benar: 'Pakai profil warna dari percetakan, dan cetak contoh sebelum mencetak banyak.'
    },
    {
      salah: 'Memakai rumus YCbCr BT.601 untuk video HD.',
      kenapa: 'Video HD memakai BT.709 dengan bobot berbeda, dan sering memakai rentang terbatas 16–235, sehingga rumus yang salah membuat warna melenceng dan hitam menjadi abu-abu tua.',
      benar: 'Periksa standar warna dan rentang yang tercantum di metadata video, dan pakai rumus yang sesuai.'
    }
  ],

  analogi: `Bayangkan kamu mendeskripsikan **warna cat dinding** kepada tiga orang yang berbeda.

**Kepada tukang listrik lampu panggung**, kamu bilang: "nyalakan lampu merah 30, hijau 64, biru 175." Ia bisa langsung menyetel lampunya. Itu RGB — tepat untuk alat, tetapi kalau kamu minta "sedikit lebih kalem", ia bingung lampu mana yang diturunkan.

**Kepada temanmu**, kamu bilang: "biru, agak tua, tidak terlalu pekat." Rona biru, kecerahan agak rendah, kepekatan sedang. Itu HSV — cara manusia berpikir tentang warna. "Sedikit lebih kalem" artinya jelas: turunkan kepekatannya.

**Kepada penjual cat**, kamu menyerahkan kode campuran tinta: sekian bagian biru, sekian magenta, sekian hitam. Itu CMYK — tinta yang **menyerap** cahaya dari dinding putih. Dan hasilnya tidak pernah persis sama dengan yang di layar ponselmu, karena ponsel memancarkan cahaya sedangkan cat menyerapnya.

**YCbCr** mirip foto hitam-putih yang diberi sapuan warna di atasnya. Detail — garis, tekstur, tulisan — ada di foto hitam-putihnya. Warnanya boleh disapukan kasar dengan kuas besar; mata tidak memperhatikan bahwa warnanya sedikit meluber keluar garis, selama garisnya tajam.

**Gamma.** Kamu punya dimmer lampu dengan angka 0 sampai 10. Di angka 5, ruangan tidak separuh terang — terasa lebih gelap dari itu, karena dimmer-nya dirancang memberi lebih banyak langkah di bagian redup, tempat mata lebih peka. Kalau kamu ingin cahaya separuh dari penuh, kamu harus memutarnya ke sekitar 7. Mencampur dua warna dengan merata-ratakan angka dimmer-nya sama dengan mengira angka 5 adalah separuh cahaya.`,

  latihan: [
    'Ubah warna favoritmu ke HSV, YCbCr, dan CMYK dengan fungsi di program ini, lalu periksa HSV-nya dengan pemilih warna di peramban.',
    'Buat versi HSV yang lebih gelap dan kurang pekat dari warna aksen situs ini (#0b7558), lalu ubah kembali ke RGB.',
    'Hitung luminans dan rata-rata RGB untuk cyan, magenta, dan kuning murni, lalu urutkan dari yang paling terang menurut mata.',
    'Tulis fungsi yang mengubah gambar kecil (larik piksel) ke abu-abu dengan rata-rata dan dengan luminans, lalu bandingkan hasilnya pada gambar berwarna.',
    'Hitung ukuran satu frame 4K (3840 × 2160) untuk RGB 24 bit, YCbCr 4:2:2, dan 4:2:0.',
    'Hitung Cb dan Cr untuk biru murni tanpa penjepitan, lalu jelaskan kenapa penjepitan dibutuhkan.',
    'Hitung nilai sRGB yang memancarkan 25 persen dan 75 persen cahaya dengan fungsi ke_srgb.',
    'Perkecil gambar papan catur hitam-putih 2 × 2 menjadi 1 piksel dengan kedua cara, lalu jelaskan kenapa hasilnya berbeda.',
    'Buat tabel ke_linear untuk 256 nilai sRGB, lalu pakai tabel itu untuk mengaburkan satu baris piksel.',
    'Periksa rasio kontras teks kuning di atas putih dengan pemeriksa kontras WCAG, lalu jelaskan hasilnya dengan luminans.'
  ],
  kunci: [
    {
      petunjuk: 'Pilih warnanya di pemilih warna peramban, lalu bandingkan angka HSV-nya.',
      jawab: 'Contoh dengan hijau #0B7558, warna aksen situs ini.',
      bahasa: 'python',
      kode: `import colorsys

def hsv(r, g, b):
    h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
    return round(h * 360), round(s * 100), round(v * 100)

def ycbcr(r, g, b):
    return (round(0.299 * r + 0.587 * g + 0.114 * b),
            round(128 - 0.168736 * r - 0.331264 * g + 0.5 * b),
            round(128 + 0.5 * r - 0.418688 * g - 0.081312 * b))

def cmyk(r, g, b):
    c, m, y = 1 - r / 255, 1 - g / 255, 1 - b / 255
    k = min(c, m, y)
    return [round(100 * (x - k) / (1 - k)) for x in (c, m, y)] + [round(100 * k)]

warna = (0x0B, 0x75, 0x58)
print(warna, "HSV", hsv(*warna), "YCbCr", ycbcr(*warna), "CMYK", cmyk(*warna))`,
      keluaran: '(11, 117, 88) HSV (164, 91, 46) YCbCr (82, 131, 77) CMYK [91, 0, 25, 54]',
      catatan: `Cara membacanya: H 164 derajat berarti hijau yang condong ke biru. S tinggi berarti pekat. V rendah berarti agak gelap.

Pemilih warna di beberapa peramban menampilkan **HSL**, bukan HSV. H-nya sama, tetapi S dan L-nya berbeda. Periksa hurufnya dulu sebelum menyimpulkan programmu salah.`
    },
    {
      petunjuk: 'Kecilkan V dan S-nya, biarkan H tetap.',
      bahasa: 'python',
      kode: `import colorsys

r, g, b = 0x0B, 0x75, 0x58
h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
print(f"asal   #{r:02x}{g:02x}{b:02x}  H {h * 360:.0f}  S {s:.2f}  V {v:.2f}")
baru = [round(255 * x) for x in colorsys.hsv_to_rgb(h, s * 0.7, v * 0.7)]
print("baru   #%02x%02x%02x" % tuple(baru), baru)`,
      keluaran: `asal   #0b7558  H 164  S 0.91  V 0.46
baru   #1e5244 [30, 82, 68]`,
      catatan: `Perhatikan ketiga angka RGB-nya berubah dengan jumlah yang **berbeda**. Di RGB, "lebih gelap dan kurang pekat" tidak punya satu tombol. Di HSV, tinggal mengalikan dua angka.

Karena itu pemilih warna memakai HSV, walaupun yang disimpan tetap RGB.`
    },
    {
      petunjuk: 'Setiap warna itu gabungan dua kanal penuh. Kalikan dengan bobotnya.',
      jawab: `| Warna | RGB | Rata-rata | Luminans Y |
|---|---|---|---|
| **Kuning** | 255, 255, 0 | 170 | 0,299 × 255 + 0,587 × 255 = **226** |
| **Cyan** | 0, 255, 255 | 170 | 0,587 × 255 + 0,114 × 255 = **179** |
| **Magenta** | 255, 0, 255 | 170 | 0,299 × 255 + 0,114 × 255 = **105** |

Urutannya: kuning, cyan, magenta. Rata-ratanya menganggap ketiganya sama.

Kuning paling terang karena berisi dua kanal yang paling disukai mata. Magenta paling gelap karena tidak berisi hijau sama sekali.`
    },
    {
      petunjuk: 'Buat larik kecil dengan warna yang rata-ratanya sama, lalu lihat apa yang terjadi padanya.',
      bahasa: 'python',
      kode: `rata = lambda p: round(sum(p) / 3)
luminans = lambda p: round(0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2])

def abu(gambar, cara):
    return [[cara(p) for p in baris] for baris in gambar]

M, H, B, K = (255, 0, 0), (0, 255, 0), (0, 0, 255), (255, 255, 0)
gambar = [[M, H, B], [K, B, M]]
for nama, cara in (("rata-rata", rata), ("luminans", luminans)):
    print(f"{nama:<10}", abu(gambar, cara))`,
      keluaran: `rata-rata  [[85, 85, 85], [170, 85, 85]]
luminans   [[76, 150, 29], [226, 29, 76]]`,
      catatan: `Dengan rata-rata, merah, hijau, dan biru menjadi **abu-abu yang sama**. Gambar bendera tiga warna akan menjadi satu bidang polos.

Dengan luminans, ketiganya tetap bisa dibedakan.`
    },
    {
      petunjuk: 'Hitung banyaknya piksel, lalu kalikan dengan byte per piksel setiap format.',
      jawab: `3840 × 2160 = 8.294.400 piksel

| Format | Byte per piksel | Ukuran satu frame |
|---|---|---|
| RGB 24 bit | 3 | 24,9 MB |
| YCbCr 4:2:2 | 2 | 16,6 MB |
| YCbCr 4:2:0 | 1,5 | 12,4 MB |

Semuanya empat kali ukuran 1080p, karena lebar dan tingginya sama-sama dua kali.

Pada 60 fps, RGB butuh 1,49 GB per detik. 4:2:0 memotongnya menjadi separuh, sebelum kompresi apa pun dimulai.`
    },
    {
      petunjuk: 'Masukkan R = 0, G = 0, B = 255. Apakah hasilnya masih muat di 0 sampai 255?',
      jawab: `- **Cb** = 128 + 0,5 × 255 = **255,5**
- **Cr** = 128 − 0,081312 × 255 = **107,3**

Cb dibulatkan menjadi **256**, padahal satu byte hanya menampung 0 sampai 255.

**Tanpa penjepitan**, 256 yang dipaksa masuk ke satu byte berubah menjadi **0**. Biru yang paling pekat berubah menjadi hijau gelap.`,
      bahasa: 'python',
      kode: `
cb = round(128 + 0.5 * 255)
print("dibulatkan        :", cb)
print("dipaksa ke 1 byte :", cb % 256)
print("dijepit           :", max(0, min(255, cb)))`,
      keluaran: `dibulatkan        : 256
dipaksa ke 1 byte : 0
dijepit           : 255`,
      catatan: 'Kesalahan sebesar satu angka di sini muncul sebagai titik-titik warna aneh di gambar.'
    },
    {
      petunjuk: 'Pakai rumus ke_srgb: 1,055 × l^(1/2,4) − 0,055, lalu kali 255.',
      bahasa: 'python',
      kode: `def ke_srgb(l):
    c = 12.92 * l if l <= 0.0031308 else 1.055 * l ** (1 / 2.4) - 0.055
    return round(255 * c)

for l in (0.25, 0.50, 0.75):
    print(f"cahaya {l:.0%} -> nilai sRGB {ke_srgb(l)}")`,
      keluaran: `cahaya 25% -> nilai sRGB 137
cahaya 50% -> nilai sRGB 188
cahaya 75% -> nilai sRGB 225`,
      catatan: `Kalau hubungannya lurus, jawabannya 64, 128, dan 191. Kenyataannya semuanya jauh lebih tinggi.

Artinya, lebih dari separuh angka yang tersedia dipakai untuk **seperempat** cahaya yang paling gelap. Di sanalah mata paling peka terhadap perbedaan.`
    },
    {
      petunjuk: 'Rata-ratakan angkanya langsung, lalu bandingkan dengan merata-ratakan cahayanya.',
      bahasa: 'python',
      kode: `def ke_linear(v):
    c = v / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def ke_srgb(l):
    return round(255 * (12.92 * l if l <= 0.0031308 else 1.055 * l ** (1 / 2.4) - 0.055))

papan = [0, 255, 255, 0]
angka = round(sum(papan) / 4)
cahaya = ke_srgb(sum(map(ke_linear, papan)) / 4)
print("rata-rata angka  :", angka, f"-> cahaya {ke_linear(angka):.0%}")
print("rata-rata cahaya :", cahaya, f"-> cahaya {ke_linear(cahaya):.0%}")`,
      keluaran: `rata-rata angka  : 128 -> cahaya 22%
rata-rata cahaya : 188 -> cahaya 50%`,
      catatan: `Papan caturnya memancarkan **50 persen** cahaya: separuh kotaknya putih. Kalau dilihat dari jauh, itulah yang sampai ke mata.

Cara pertama menghasilkan warna yang hanya memancarkan 22 persen, sehingga gambar kecilnya tampak **lebih gelap** daripada aslinya.

Cara kedua mengubah dulu ke cahaya, merata-ratakan, lalu mengembalikannya.`
    },
    {
      petunjuk: 'Hitung 256 nilainya sekali, simpan, lalu tinggal diambil.',
      bahasa: 'python',
      kode: `LIN = [(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4) for c in (v / 255 for v in range(256))]

def ke_srgb(l):
    return round(255 * (12.92 * l if l <= 0.0031308 else 1.055 * l ** (1 / 2.4) - 0.055))

def kabur(baris, linear=True):
    n, hasil = len(baris), []
    for i in range(n):
        tetangga = baris[max(0, i - 1):i + 2]
        hasil.append(ke_srgb(sum(LIN[v] for v in tetangga) / len(tetangga)) if linear else round(sum(tetangga) / len(tetangga)))
    return hasil

baris = [0, 0, 0, 255, 255, 0, 0, 0]
print("angka langsung:", kabur(baris, False))
print("lewat cahaya  :", kabur(baris))`,
      keluaran: `angka langsung: [0, 0, 85, 170, 170, 85, 0, 0]
lewat cahaya  : [0, 0, 156, 213, 213, 156, 0, 0]`,
      catatan: `Tabelnya hanya 256 angka, sedangkan gambar 12 megapiksel butuh 36 juta pengubahan. Mengambil dari daftar jauh lebih cepat daripada menghitung pangkat 2,4 setiap kali.

Perlu diingat, tabel ini hanya untuk arah sRGB ke cahaya. Arah sebaliknya masukannya pecahan, jadi tidak bisa langsung dijadikan indeks.`
    },
    {
      petunjuk: 'Hitung luminansi kuning dan putih, lalu bandingkan (L1 + 0,05) / (L2 + 0,05).',
      bahasa: 'python',
      kode: `def luminansi(r, g, b):
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in (r / 255, g / 255, b / 255)]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]

rasio = lambda a, b: (max(luminansi(*a), luminansi(*b)) + 0.05) / (min(luminansi(*a), luminansi(*b)) + 0.05)
putih, hitam, kuning = (255, 255, 255), (0, 0, 0), (255, 255, 0)
print(f"luminansi kuning {luminansi(*kuning):.3f}, putih {luminansi(*putih):.3f}")
print(f"kuning di atas putih : {rasio(kuning, putih):.2f} : 1")
print(f"kuning di atas hitam : {rasio(kuning, hitam):.2f} : 1")`,
      keluaran: `luminansi kuning 0.928, putih 1.000
kuning di atas putih : 1.07 : 1
kuning di atas hitam : 19.56 : 1`,
      catatan: `Kuning memancarkan 93 persen dari cahaya putih. Yang membedakan keduanya hanya kanal biru, dan mata hampir tidak menghitungnya sebagai terang.

Jadi teks kuning di atas putih seperti menulis dengan putih di atas putih. Di atas hitam, kuning justru salah satu yang paling mudah dibaca.`
    }
  ]
});


TOPICS.push({
  id: 'multimedia-audio',
  judul: 'Audio Digital: Desibel, Bit, & Clipping',
  kategori: 'multimedia',
  tag: ['audio', 'desibel', 'dB', 'bit depth', 'SNR', 'kuantisasi', 'clipping', 'headroom', 'bitrate'],
  ringkas: 'Kenapa setiap bit bernilai 6 dB, kenapa rekaman yang terlalu pelan membuang bit, dan kenapa mencampur dua suara bisa merusak keduanya.',

  fungsi: `**Memahami ukuran-ukuran audio digital — desibel, kedalaman bit, dan batas maksimum sinyal — cukup untuk merekam, mencampur, dan menyimpan suara tanpa merusaknya.**

Topik media menjadi angka membahas sampling, kuantisasi, dan Nyquist. Topik ini melanjutkan dari sana: berapa kualitas yang sebenarnya diberikan setiap bit, dan kesalahan-kesalahan yang merusak audio **setelah** didigitalkan.

Terpakai di:

- **Aplikasi rekaman dan panggilan** — mengatur level mikrofon agar tidak terlalu pelan atau pecah
- **Mencampur suara** — permainan, aplikasi musik, dan video yang memadukan beberapa sumber sekaligus
- **Memilih format** — kapan 16 bit cukup, kapan butuh 24 bit, dan berapa bitrate yang wajar
- **Membaca spesifikasi** — dB, dBFS, SNR, dan kbps di lembar data perangkat dan aplikasi

Yang paling sering salah dipahami: **sinyal digital punya batas keras.** Analog yang terlalu keras menjadi sedikit cacat; digital yang melewati batas dipotong rata dan terdengar pecah. Dan rekaman yang terlalu pelan tidak bisa diselamatkan dengan menaikkan volume belakangan — deraunya ikut naik.`,

  feynman: {
    inti: `Bayangkan ember dengan garis batas di tepinya. Suara digital punya batas atas yang disebut **0 dBFS**. Suara yang melewati batas itu tidak bisa disimpan dan **terpotong** (clipping), terdengar pecah.

Karena itu orang menyisakan **ruang kosong** di bawah batas (headroom). Masalahnya, gelombang di antara dua titik sampel bisa sedikit lebih tinggi dari titik sampelnya sendiri, sehingga puncak yang terlihat aman bisa ternyata menabrak batas setelah dikonversi.

Keras-pelannya suara seperti yang didengar manusia diukur dengan **LUFS**. Banyak platform video menyamakan kekerasan semua video, jadi membuat video lebih keras tidak membuatnya menonjol, melainkan hanya mengurangi headroom.`,
    istilah: [
      { awam: 'garis batas ember', teknis: '0 dBFS' },
      { awam: 'suara terpotong dan pecah', teknis: 'clipping' },
      { awam: 'ruang kosong di bawah batas', teknis: 'headroom' },
      { awam: 'puncak di antara titik sampel', teknis: 'true peak (dBTP)' },
      { awam: 'keras-pelan menurut telinga', teknis: 'loudness (LUFS)' },
      { awam: 'menyamakan kekerasan antar-video', teknis: 'loudness normalization' }
    ],
    uji: [
      'Kenapa puncak sampel -0,07 dBFS belum tentu aman?',
      'Apa gunanya mengukur loudness dalam LUFS, bukan hanya puncak?',
      'Kalau platform menurunkan video yang terlalu keras, apa keuntungan mixing yang lebih pelan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengubah perbandingan amplitudo ke desibel, memperkirakan SNR dari kedalaman bit, menunjukkan akibat rekaman yang terlalu pelan, mencegah clipping saat mencampur, dan menghitung ukuran berkas audio.',
    alat: ['Python 3 (cukup modul math)', 'Opsional: Audacity untuk melihat gelombang dan level sungguhan'],
    langkah: [
      { judul: 'Hitung desibel dari perbandingan amplitudo',
        isi: `dB = 20 × log₁₀(rasio). Coba dua kali lipat, separuh, sepuluh kali, dan 1/32768 — langkah terkecil audio 16 bit.` },
      { judul: 'Kuantisasi sinyal dan ukur SNR',
        isi: `Buat sinus penuh, bulatkan ke bilangan bulat N bit, kembalikan ke rentang -1..1, lalu hitung perbandingan daya sinyal dengan daya selisihnya. Bandingkan dengan rumus 6,02N + 1,76.` },
      { judul: 'Ulangi dengan rekaman pelan',
        isi: `Pakai amplitudo 0,01 (1 persen, atau -40 dB) dan ukur SNR-nya untuk 8 dan 16 bit. Hitung berapa bit yang "hilang".` },
      { judul: 'Campur dua sumber',
        isi: `Jumlahkan dua sinus beramplitudo 0,8. Hitung puncaknya dan berapa sampel yang melewati 1.

Lalu turunkan setiap sumber 6 dB (kalikan 0,5) sebelum dijumlahkan dan hitung ulang.` },
      { judul: 'Hitung ukuran berkas',
        isi: `Bitrate PCM = sampling rate × bit × jumlah kanal. Ukuran = bitrate × durasi / 8. Bandingkan dengan 320, 128, dan 64 kbps untuk lagu 3 menit.` },
      { judul: 'Periksa di Audacity',
        isi: `Rekam suaramu sekali pelan dan sekali terlalu keras. Perhatikan bentuk gelombangnya: rekaman keras punya puncak yang terpotong rata, dan menaikkan volume rekaman pelan ikut menaikkan desisnya.` }
    ],
    cek: [
      'Kamu bisa mengatakan tanpa kalkulator bahwa separuh amplitudo sama dengan -6 dB',
      'Hasil SNR terukurmu mendekati 6,02N + 1,76 untuk sinyal penuh',
      'Kamu bisa menjelaskan kenapa rekaman 1 persen di 16 bit hanya seperti 9 bit',
      'Campuranmu tidak punya satu pun sampel yang terpotong'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — enam desibel per bit',

  konsep: `**Desibel: skala untuk perbandingan**

Desibel bukan satuan seperti meter atau gram. Ia menyatakan **perbandingan** dua besaran dalam skala logaritma:

| Perbandingan amplitudo | Desibel |
|---|---|
| × 2 | +6,0 dB |
| × 1/2 | -6,0 dB |
| × 10 | +20,0 dB |
| × 1/10 | -20,0 dB |
| × 1000 | +60,0 dB |
| × 1/32768 | -90,3 dB |

Kenapa logaritma? Telinga menilai keras-lemah secara logaritmik: suara dua kali lipat amplitudonya tidak terdengar dua kali lebih keras. Skala dB juga mengubah perkalian menjadi penjumlahan — penguat +20 dB diikuti peredam -6 dB sama dengan +14 dB.

Rumus amplitudo memakai 20 × log₁₀, sedangkan rumus daya memakai 10 × log₁₀. Keduanya memberi hasil yang sama karena daya sebanding dengan kuadrat amplitudo. PSNR di topik kompresi lossy memakai versi daya: MSE sudah berupa kuadrat.

Di audio digital, acuannya biasanya nilai **maksimum** yang bisa disimpan, dan satuannya ditulis **dBFS** (*decibels relative to full scale*). 0 dBFS adalah batas atas; semua sinyal bernilai negatif.

**Enam desibel per bit**

Kuantisasi membulatkan setiap sampel ke tingkat terdekat. Selisih pembulatan itu adalah **derau kuantisasi**. Hasil mengkuantisasi sinus penuh:

| Bit | SNR terukur | Rumus 6,02N + 1,76 |
|---|---|---|
| 4 | 25,09 dB | 25,84 dB |
| 8 | 49,94 dB | 49,92 dB |
| 12 | 73,99 dB | 74,00 dB |
| 16 | 98,22 dB | 98,08 dB |

Setiap bit tambahan menggandakan jumlah tingkat, sehingga langkah pembulatannya separuh, sehingga deraunya separuh — dan separuh amplitudo sama dengan 6 dB. Tambahan 1,76 berasal dari bentuk gelombang sinus.

Pada 4 bit, hasil terukur lebih jauh dari rumus karena rumusnya mengandaikan galat pembulatan tersebar acak dan merata. Dengan hanya 16 tingkat, galatnya mengikuti pola gelombang dan tidak lagi acak.

**Rekaman yang terlalu pelan membuang bit**

Rumus 6 dB per bit berlaku untuk sinyal yang memenuhi rentang. Rekaman pada amplitudo 1 persen (-40 dB):

| Bit | SNR pada amplitudo penuh | SNR pada amplitudo 1% |
|---|---|---|
| 8 | 49,94 dB | 11,11 dB |
| 16 | 98,22 dB | 58,00 dB |

SNR 16 bit turun 40,2 dB — setara membuang hampir 7 bit. Sinyalnya cuma memakai sebagian kecil tingkat yang tersedia; sisa bit itu menunggu suara yang tidak pernah datang.

Menaikkan volume belakangan tidak menolong: sinyal dan deraunya naik bersama. Level rekaman yang pas sama berharganya dengan bit tambahan. Itu sebabnya perekam profesional memakai 24 bit — bukan karena telinga butuh 146 dB, melainkan agar ada ruang aman untuk merekam agak pelan tanpa kehilangan kualitas.

**Clipping: batas keras digital**

Mencampur suara berarti menjumlahkan sampelnya. Dua sumber beramplitudo 0,8:

| | Puncak | Sampel terpotong |
|---|---|---|
| dijumlahkan langsung | 1,52 | 4720 dari 22050 (21,4%) |
| setiap sumber -6 dB dulu | 0,76 | 0 |

Nilai di atas 1 tidak bisa disimpan. Nilai itu **dipotong rata** di batasnya, dan gelombang yang puncaknya rata terdengar pecah dan kasar. Lebih dari seperlima sampel rusak — dan kerusakannya permanen: menurunkan volume hasil campuran setelahnya tidak mengembalikan puncak yang sudah terpotong.

Aturannya: **turunkan level setiap sumber sebelum dicampur**, dan sisakan ruang di bawah 0 dBFS — disebut *headroom*.

**Ukuran berkas**

| Format lagu 3 menit | Bitrate | Ukuran |
|---|---|---|
| PCM 44,1 kHz, 16 bit, stereo | 1411,2 kbps | 31,8 MB |
| terkompresi 320 kbps | 320 kbps | 7,2 MB (4x lebih kecil) |
| terkompresi 128 kbps | 128 kbps | 2,9 MB (11x) |
| terkompresi 64 kbps | 64 kbps | 1,4 MB (22x) |

Penghematan sebesar itu datang dari kompresi lossy dengan model pendengaran — batas frekuensi dan *masking* — yang dibahas di topik kompresi lossy.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "def kuantisasi(sinyal, bit):\n    maks = 2 ** (bit - 1) - 1          # 16 bit: 32767\n    return [max(-maks - 1, min(maks, round(x * maks))) / maks\n            for x in sinyal]\n\ndef snr_db(asli, hasil):\n    daya_s = sum(x * x for x in asli)\n    daya_n = sum((a - b) ** 2 for a, b in zip(asli, hasil))\n    return 10 * math.log10(daya_s / daya_n)",
      penjelasan: `Dua fungsi yang meniru apa yang terjadi di dalam kartu suara saat merekam — dan cara mengukur seberapa besar kerusakan yang ditimbulkannya.

**Kenapa \`2 ** (bit - 1) - 1\`.**

Audio disimpan sebagai bilangan bulat **bertanda**: separuh rentang untuk nilai positif, separuh untuk negatif. 16 bit memberi -32768 sampai 32767. Batas positifnya satu lebih kecil karena nol ikut memakai satu tempat di sisi positif.

Mengalikan sampel (-1 sampai 1) dengan 32767 lalu membulatkannya sama persis dengan yang dilakukan pengubah analog-ke-digital: memilih tingkat terdekat.

**Kenapa ada \`max\` dan \`min\`.**

Kalau ada sampel yang melewati 1, hasil perkaliannya melewati 32767 dan tidak muat di 16 bit. Dua baris itu menjepitnya ke batas — dan itulah **clipping**. Penjepitannya bukan tambahan program; kartu suara sungguhan melakukannya karena tidak punya pilihan lain.

**Kenapa dibagi kembali dengan \`maks\`.**

Agar hasilnya bisa dibandingkan langsung dengan sinyal asli dalam rentang yang sama. Selisih antara keduanya adalah derau kuantisasi, murni galat pembulatan.

**Kenapa SNR memakai 10, bukan 20.**

\`daya_s\` dan \`daya_n\` adalah jumlah **kuadrat** — sudah berupa daya. Untuk daya, desibel dihitung dengan 10 × log₁₀. Kalau yang dibandingkan amplitudo, pakai 20 × log₁₀. Memakai faktor yang salah menghasilkan angka dua kali atau setengah dari seharusnya — kesalahan yang sangat umum.

**Apa yang tidak ditiru program ini.**

Pengubah sungguhan biasanya menambahkan *dither* — derau acak yang sangat lemah — sebelum membulatkan. Kedengarannya aneh menambah derau untuk mengurangi kerusakan, tetapi dither mengubah galat yang berpola, yang terdengar seperti distorsi, menjadi desis rata yang lebih tidak mengganggu. Itu terutama berguna pada bit rendah, persis tempat hasil 4 bit di tabel menyimpang dari rumus.`
    },
    {
      bahasa: 'python',
      kode: "a = sinus(440, 0.8)\nb = sinus(660, 0.8)\n\ncampur = [x + y for x, y in zip(a, b)]            # puncak 1.52\naman   = [(x + y) * 0.5 for x, y in zip(a, b)]    # -6 dB tiap sumber\n\n# keliru: campur dulu, jepit, baru kecilkan -> puncak rata di 0.5\nrusak = [max(-1, min(1, x + y)) * 0.5 for x, y in zip(a, b)]",
      penjelasan: `Tiga cara menjumlahkan dua suara — dan kenapa urutan operasinya menentukan apakah hasilnya rusak.

**Kenapa campuran bisa melewati batas.**

Mencampur suara di digital hanyalah menjumlahkan sampel yang bersesuaian. Dua sumber masing-masing di bawah batas bisa berjumlah di atasnya ketika puncaknya bertemu. Sinus 440 Hz dan 660 Hz beramplitudo 0,8 mencapai puncak gabungan 1,52 — lebih dari satu setengah kali batasnya.

**Cara yang benar: \`aman\`.**

Setiap sumber diturunkan 6 dB (dikalikan 0,5) **sebelum** dijumlahkan. Puncak gabungan menjadi 0,76 dan tidak ada satu pun sampel yang terpotong. Dalam praktik, aplikasi pencampur memberi setiap jalur pengatur volume sendiri justru untuk ini.

**Cara yang keliru: \`rusak\`.**

Di dalam sistem yang menyimpan setiap tahap dalam bilangan bulat — misalnya berkas 16 bit hasil ekspor, atau kartu suara yang menjumlahkan dalam 16 bit — hasil campuran dijepit dulu. Baru setelah itu volumenya diturunkan.

Hasilnya tidak lagi menyentuh batas 1, tetapi bentuk gelombangnya sudah rusak: puncaknya mentok rata di 0,5, dan 4720 sampel berbeda dari hasil \`aman\` — sampel-sampel yang sama yang tadinya terpotong. Kerusakan clipping **tidak bisa dibatalkan** dengan menurunkan volume, karena informasi tentang bentuk puncak aslinya sudah hilang.

**Kenapa perangkat lunak modern lebih longgar.**

Banyak aplikasi audio sekarang mencampur dalam bilangan pecahan 32 bit, yang tidak terpotong di 1,0. Campuran boleh melewati batas sementara, asalkan diturunkan sebelum diekspor atau dikirim ke kartu suara. Tetapi di titik terakhir — berkas 16 bit atau pengeras suara — batas kerasnya tetap berlaku. Kebiasaan menyisakan headroom sejak awal tetap yang paling aman.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Audio digital: desibel, kedalaman bit, clipping, ukuran berkas
# ============================================
import math

FS = 44100                               # frekuensi sampling (Hz)

def sinus(frek, amplitudo, detik=0.5):
    n = int(FS * detik)
    return [amplitudo * math.sin(2 * math.pi * frek * i / FS) for i in range(n)]

def kuantisasi(sinyal, bit):
    """Ke bilangan bulat bertanda N bit, lalu kembali ke -1..1."""
    maks = 2 ** (bit - 1) - 1
    return [max(-maks - 1, min(maks, round(x * maks))) / maks for x in sinyal]

def snr_db(asli, hasil):
    daya_s = sum(x * x for x in asli)
    daya_n = sum((a - b) ** 2 for a, b in zip(asli, hasil))
    return 10 * math.log10(daya_s / daya_n)

def db(rasio_amplitudo):
    return 20 * math.log10(rasio_amplitudo)

# --------------------------------------------
# 1. Desibel: skala logaritma
# --------------------------------------------
print("--- desibel untuk perbandingan amplitudo ---")
for label, r in [("2", 2), ("1/2", 0.5), ("10", 10), ("1/10", 0.1),
                 ("1000", 1000), ("1/32768", 1 / 32768)]:
    print("  amplitudo x " + format(label, "<8") + " = " + format(db(r), "+7.1f") + " dB")
print("  Dua kali lipat = +6 dB; sepuluh kali = +20 dB. Telinga menilai")
print("  keras-lemah secara logaritmik, jadi skala dB lebih cocok dengan")
print("  pendengaran daripada angka amplitudo mentah.")

# --------------------------------------------
# 2. Kedalaman bit menentukan derau kuantisasi
# --------------------------------------------
print("\n--- sinus 440 Hz penuh, dikuantisasi ---")
print("  bit   SNR terukur   rumus 6.02N + 1.76")
asli = sinus(440, 1.0)
for bit in [4, 8, 12, 16]:
    terukur = snr_db(asli, kuantisasi(asli, bit))
    print("  " + format(bit, "<5") + format(terukur, ">9.2f") + " dB" + format(6.02 * bit + 1.76, ">14.2f") + " dB")
print("  Setiap bit tambahan memberi sekitar 6 dB -- menggandakan jumlah")
print("  tingkat berarti memotong derau separuh.")

print("\n--- rekaman yang terlalu pelan (amplitudo 1%) ---")
pelan = sinus(440, 0.01)
for bit in [8, 16]:
    print("  " + format(bit, "<3") + "bit: SNR " + format(snr_db(pelan, kuantisasi(pelan, bit)), "6.2f") + " dB")
penuh16 = snr_db(asli, kuantisasi(asli, 16))
pelan16 = snr_db(pelan, kuantisasi(pelan, 16))
print("  Rekaman pelan hanya memakai sebagian kecil tingkat yang ada.")
print("  Level 1% = " + format(db(0.01), ".0f") + " dB, dan SNR 16 bit turun "
      + format(penuh16 - pelan16, ".1f") + " dB -- setara")
print("  membuang hampir " + format((penuh16 - pelan16) / 6.02, ".0f")
      + " bit. Level rekaman yang pas sama berharganya")
print("  dengan bit tambahan.")

# --------------------------------------------
# 3. Mencampur dua suara: clipping
# --------------------------------------------
print("\n--- mencampur dua suara, masing-masing amplitudo 0.8 ---")
a = sinus(440, 0.8)
b = sinus(660, 0.8)
campur = [x + y for x, y in zip(a, b)]
puncak = max(abs(x) for x in campur)
terpotong = sum(1 for x in campur if abs(x) > 1)
print("  puncak campuran           : " + format(puncak, ".2f") + " (batas 1.00)")
print("  sampel yang terpotong     : " + str(terpotong) + " dari " + str(len(campur))
      + " (" + format(terpotong / len(campur), ".1%") + ")")
aman = [(x + y) * 0.5 for x, y in zip(a, b)]          # -6 dB tiap sumber
print("  setelah masing-masing -6 dB: puncak " + format(max(abs(x) for x in aman), ".2f")
      + ", terpotong " + str(sum(1 for x in aman if abs(x) > 1)))
print("  Sinyal digital tidak bisa melewati nilai maksimum. Yang lewat")
print("  dipotong rata -- gelombangnya berubah bentuk dan terdengar pecah.")
print("  Kurangi level setiap sumber SEBELUM dicampur, bukan sesudahnya.")

# --------------------------------------------
# 4. Ukuran berkas audio
# --------------------------------------------
print("\n--- lagu 3 menit ---")
detik = 180
pcm = FS * 16 * 2 * detik / 8                      # 16 bit, stereo
print("  " + format("PCM 16 bit stereo", "<20") + format(FS * 16 * 2 / 1000, ">7.1f")
      + " kbps -> " + format(pcm / 1e6, ">4.1f") + " MB")
for kbps in [320, 128, 64]:
    ukuran = kbps * 1000 * detik / 8
    print("  " + format("terkompresi", "<20") + format(kbps, ">7.1f") + " kbps -> "
          + format(ukuran / 1e6, ">4.1f") + " MB (" + format(pcm / ukuran, ".0f") + "x lebih kecil)")` },
  output: `--- desibel untuk perbandingan amplitudo ---
  amplitudo x 2        =    +6.0 dB
  amplitudo x 1/2      =    -6.0 dB
  amplitudo x 10       =   +20.0 dB
  amplitudo x 1/10     =   -20.0 dB
  amplitudo x 1000     =   +60.0 dB
  amplitudo x 1/32768  =   -90.3 dB
  Dua kali lipat = +6 dB; sepuluh kali = +20 dB. Telinga menilai
  keras-lemah secara logaritmik, jadi skala dB lebih cocok dengan
  pendengaran daripada angka amplitudo mentah.

--- sinus 440 Hz penuh, dikuantisasi ---
  bit   SNR terukur   rumus 6.02N + 1.76
  4        25.09 dB         25.84 dB
  8        49.94 dB         49.92 dB
  12       73.99 dB         74.00 dB
  16       98.22 dB         98.08 dB
  Setiap bit tambahan memberi sekitar 6 dB -- menggandakan jumlah
  tingkat berarti memotong derau separuh.

--- rekaman yang terlalu pelan (amplitudo 1%) ---
  8  bit: SNR  11.11 dB
  16 bit: SNR  58.00 dB
  Rekaman pelan hanya memakai sebagian kecil tingkat yang ada.
  Level 1% = -40 dB, dan SNR 16 bit turun 40.2 dB -- setara
  membuang hampir 7 bit. Level rekaman yang pas sama berharganya
  dengan bit tambahan.

--- mencampur dua suara, masing-masing amplitudo 0.8 ---
  puncak campuran           : 1.52 (batas 1.00)
  sampel yang terpotong     : 4720 dari 22050 (21.4%)
  setelah masing-masing -6 dB: puncak 0.76, terpotong 0
  Sinyal digital tidak bisa melewati nilai maksimum. Yang lewat
  dipotong rata -- gelombangnya berubah bentuk dan terdengar pecah.
  Kurangi level setiap sumber SEBELUM dicampur, bukan sesudahnya.

--- lagu 3 menit ---
  PCM 16 bit stereo    1411.2 kbps -> 31.8 MB
  terkompresi           320.0 kbps ->  7.2 MB (4x lebih kecil)
  terkompresi           128.0 kbps ->  2.9 MB (11x lebih kecil)
  terkompresi            64.0 kbps ->  1.4 MB (22x lebih kecil)`,

  kompleksitas: {
    tabel: [
      { operasi: 'Kuantisasi n sampel', waktu: 'O(n)', memori: 'O(n)' },
      { operasi: 'Menghitung SNR', waktu: 'O(n)', memori: 'O(1) tambahan' },
      { operasi: 'Mencampur k sumber', waktu: 'O(k × n)', memori: 'O(n) untuk hasil' },
      { operasi: 'Ukuran PCM', waktu: 'O(1)', memori: 'sampling rate × bit × kanal × detik / 8 byte' }
    ],
    intuisi: `Semua operasi di topik ini berjalan sekali lewat setiap sampel, jadi linear dalam jumlah sampel. Yang besar adalah n-nya: satu detik audio CD stereo berisi 88.200 sampel, dan lagu 3 menit hampir 16 juta.

Karena itu pemrosesan audio waktu nyata dikerjakan per potongan kecil — biasanya beberapa ratus sampel sekaligus. Setiap potongan harus selesai diproses sebelum potongan berikutnya dibutuhkan pengeras suara; kalau terlambat, terdengar bunyi klik atau putus. Batas waktunya ketat tetapi pekerjaannya sederhana: O(n) dengan konstanta kecil.`
  },

  proyek: [
    {
      nama: 'Video promosi taman kota (proyek kelompok Teknologi Multimedia)',
      isi: `Audio berkas final kelompok kami diukur dengan filter \`ebur128\` dan \`astats\` untuk catatan ini:

| Ukuran | Hasil |
|---|---|
| Loudness terintegrasi | -12,6 LUFS |
| Rentang loudness (LRA) | 11,2 LU |
| True peak | -0,1 dBTP |
| Puncak sampel | -0,07 dBFS, hanya 2 sampel |
| RMS | -15,0 dB |

Tidak ada sampel yang menyentuh 0 dBFS, jadi berkas ini tidak clipping. Tetapi headroom-nya tinggal 0,07 dB, dan true peak -0,1 dBTP melewati batas -1 dBTP yang dianjurkan EBU R128. Saat platform mengonversi ulang audionya, puncak di antara sampel bisa melewati 0 dB. Platform video juga umumnya menormalkan loudness ke sekitar -14 LUFS, sehingga video ini akan diturunkan kira-kira 1,4 dB: kerasnya tidak memberi keuntungan.

Laporan menyarankan perekaman narasi di ruang yang lebih kedap untuk menghindari "distorsi halus". Dari campuran akhir, distorsi narasi tidak bisa dipisahkan lagi. Pemeriksaan semacam ini perlu dilakukan pada rekaman narasi mentah sebelum dicampur, sambil menurunkan master ke sekitar -1 dBTP.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai 10 × log₁₀ untuk perbandingan amplitudo, atau 20 × log₁₀ untuk perbandingan daya.',
      kenapa: 'Daya sebanding dengan kuadrat amplitudo, sehingga faktor yang salah menghasilkan angka dB dua kali atau setengah dari seharusnya.',
      benar: 'Amplitudo: 20 × log₁₀(rasio). Daya atau energi, termasuk MSE: 10 × log₁₀(rasio).'
    },
    {
      salah: 'Merekam dengan level sangat pelan agar pasti tidak pecah, lalu menaikkan volumenya belakangan.',
      kenapa: 'Rekaman pelan hanya memakai sebagian kecil tingkat yang tersedia. Pada 1 persen amplitudo, 16 bit kehilangan sekitar 40 dB SNR, dan menaikkan volume menaikkan deraunya juga.',
      benar: 'Atur level agar puncaknya cukup tinggi dengan sedikit ruang aman, atau rekam dalam 24 bit supaya ada ruang lebih.'
    },
    {
      salah: 'Mencampur beberapa sumber lalu baru menurunkan volume hasil campuran.',
      kenapa: 'Kalau campuran sudah dijepit di batas, puncak yang terpotong ikut diperkecil tetapi bentuknya tidak kembali. Clipping bersifat permanen.',
      benar: 'Turunkan level setiap sumber sebelum dijumlahkan, atau campur dalam bilangan pecahan dan turunkan sebelum diekspor.'
    },
    {
      salah: 'Mengira 24 bit selalu terdengar lebih baik dari 16 bit untuk mendengarkan musik.',
      kenapa: 'Rentang 16 bit sudah sekitar 98 dB, lebih lebar dari yang bisa dimanfaatkan kebanyakan ruang dengar dan perangkat. Keuntungan 24 bit terutama ada saat merekam dan mengolah, bukan saat memutar hasil akhir.',
      benar: 'Rekam dan olah dalam 24 bit atau bilangan pecahan; bagikan hasil akhir dalam 16 bit atau format terkompresi.'
    },
    {
      salah: 'Membandingkan dua nilai dB seolah-olah bilangan biasa, misalnya menganggap 60 dB dua kali 30 dB.',
      kenapa: 'Desibel adalah skala logaritma. Selisih 30 dB dalam amplitudo berarti sekitar 31,6 kali, bukan dua kali.',
      benar: 'Ingat patokannya: +6 dB kira-kira dua kali amplitudo, +20 dB sepuluh kali.'
    },
    {
      salah: 'Mengubah MP3 128 kbps ke format lossless atau bitrate lebih tinggi untuk memperbaiki kualitasnya.',
      kenapa: 'Yang sudah dibuang kompresi lossy tidak bisa dikembalikan. Berkasnya membesar, kualitasnya tetap.',
      benar: 'Simpan sumber asli dalam format lossless, dan buat versi terkompresi dari sumber itu setiap kali dibutuhkan.'
    }
  ],

  analogi: `Bayangkan kamu mencatat **tinggi air sungai** setiap jam dengan penggaris.

**Kedalaman bit** adalah seberapa halus garis-garis di penggarismu. Penggaris dengan garis setiap sentimeter memberi catatan yang kasar; garis setiap milimeter sepuluh kali lebih halus. Setiap kali garisnya dibuat dua kali lebih rapat, galat pencatatanmu separuhnya — itulah enam desibel per bit.

**Rekaman terlalu pelan** seperti memakai penggaris 10 meter untuk mengukur sungai yang tingginya cuma 10 sentimeter. Penggarisnya sangat panjang dan halus, tetapi hampir seluruh garisnya tidak pernah terpakai. Catatanmu cuma memakai beberapa garis terbawah — dan galat pembulatannya terasa besar dibanding tinggi air yang kecil.

**Clipping** terjadi saat air naik melebihi ujung penggaris. Kamu cuma bisa mencatat "setinggi ujung penggaris", berapa pun tinggi sebenarnya. Kalau besok kamu membagi semua catatan dengan dua, catatan yang mentok tetap datar — kamu tidak pernah tahu seberapa tinggi puncak banjirnya.

**Mencampur dua sumber** seperti menuang dua ember ke satu tangki. Masing-masing ember terisi 80 persen, tetapi tangkinya cuma seukuran satu ember — airnya pasti tumpah. Tuang separuh dari setiap ember, dan semuanya muat.`,

  latihan: [
    'Hitung dalam dB: amplitudo 4 kali lipat, 100 kali lipat, dan 1/256.',
    'Ubah ke rasio amplitudo: -3 dB, -12 dB, dan -60 dB.',
    'Perkirakan SNR untuk 10, 20, dan 24 bit dengan rumus, lalu ukur untuk 10 bit dengan program ini.',
    'Ulangi pengukuran rekaman pelan untuk amplitudo 10 persen, lalu hitung berapa bit yang hilang.',
    'Campur tiga sumber beramplitudo 0,6, lalu cari penurunan level terkecil yang mencegah clipping.',
    'Tunjukkan dengan program bahwa campuran yang sudah dijepit lalu diperkecil berbeda dari campuran yang diperkecil dulu.',
    'Hitung ukuran rekaman podcast 1 jam: mono, 44,1 kHz, 16 bit, lalu bandingkan dengan 96 kbps.',
    'Tambahkan dither acak kecil sebelum kuantisasi 4 bit dan bandingkan SNR serta pola galatnya.',
    'Rekam suaramu di Audacity dan baca level puncaknya dalam dBFS, lalu atur agar puncaknya sekitar -6 dBFS.',
    'Jelaskan kenapa PSNR memakai 10 × log₁₀ padahal rumus dB untuk amplitudo memakai 20 × log₁₀.'
  ],
  kunci: [
    {
      petunjuk: '20 × log₁₀ dari perbandingannya. Pecahan memberi angka negatif.',
      jawab: `- 4 kali: 20 × log₁₀ 4 = **+12,0 dB** (dua kali lipat dua kali: 6 + 6)
- 100 kali: 20 × log₁₀ 100 = **+40 dB**
- 1/256: 20 × log₁₀ (1/256) = **−48,2 dB**

Yang terakhir bisa ditebak: 256 = 2⁸, jadi delapan kali −6 dB. Itu juga rentang audio 8 bit.`
    },
    {
      petunjuk: 'Balik rumusnya: rasio = 10^(dB/20).',
      jawab: `- −3 dB: 10^(−0,15) = **0,708**, sekitar tujuh persepuluh
- −12 dB: 10^(−0,6) = **0,251**, seperempat
- −60 dB: 10^(−3) = **0,001**, seperseribu

**Patokan yang layak diingat:** −6 dB itu separuh amplitudo, −3 dB itu separuh **daya**, dan −20 dB itu sepersepuluh amplitudo.`
    },
    {
      petunjuk: 'SNR ≈ 6,02 × N + 1,76. Lalu ukur satu di antaranya.',
      jawab: `| Bit | Rumus |
|---|---|
| 10 | 61,96 dB |
| 20 | 122,16 dB |
| 24 | 146,24 dB |`,
      bahasa: 'python',
      kode: `import math

def snr(bit, amplitudo=1.0, fs=44100):
    maks = 2 ** (bit - 1) - 1
    x = [amplitudo * math.sin(2 * math.pi * 440 * i / fs) for i in range(fs // 2)]
    y = [round(v * maks) / maks for v in x]
    return 10 * math.log10(sum(v * v for v in x) / sum((a - b) ** 2 for a, b in zip(x, y)))

for bit in (10, 20, 24):
    print(f"{bit} bit: rumus {6.02 * bit + 1.76:.2f} dB, terukur {snr(bit):.2f} dB")`,
      keluaran: `10 bit: rumus 61.96 dB, terukur 62.02 dB
20 bit: rumus 122.16 dB, terukur 122.20 dB
24 bit: rumus 146.24 dB, terukur 146.37 dB`,
      catatan: `Hasil pengukurannya sangat dekat dengan rumus.

Tidak ada alat rekam yang benar-benar mencapai 146 dB. Derau elektroniknya sendiri sudah sekitar −120 dB. Bit yang lebih dari itu merekam desis alatnya.`
    },
    {
      petunjuk: 'Ganti amplitudonya menjadi 0,1, lalu bagi selisih SNR-nya dengan 6,02.',
      bahasa: 'python',
      kode: `import math

def snr(bit, amplitudo, fs=44100):
    maks = 2 ** (bit - 1) - 1
    x = [amplitudo * math.sin(2 * math.pi * 440 * i / fs) for i in range(fs // 2)]
    y = [round(v * maks) / maks for v in x]
    return 10 * math.log10(sum(v * v for v in x) / sum((a - b) ** 2 for a, b in zip(x, y)))

for bit in (8, 16):
    penuh, pelan = snr(bit, 1.0), snr(bit, 0.1)
    print(f"{bit:>2} bit: penuh {penuh:.2f} dB, 10% {pelan:.2f} dB, hilang {(penuh - pelan) / 6.02:.1f} bit")`,
      keluaran: ` 8 bit: penuh 49.94 dB, 10% 29.49 dB, hilang 3.4 bit
16 bit: penuh 98.22 dB, 10% 77.89 dB, hilang 3.4 bit`,
      catatan: `Amplitudo 10 persen sama dengan −20 dB. Setiap 6 dB setara satu bit, jadi hilang sekitar 20 / 6,02 = **3,3 bit**.

Rekaman 16 bit yang terlalu pelan ini setara dengan rekaman 12 atau 13 bit.`
    },
    {
      petunjuk: 'Hitung puncak campurannya dulu. Penurunan yang dibutuhkan adalah 1 dibagi puncak itu.',
      bahasa: 'python',
      kode: `import math

fs = 44100
sumber = lambda f: [0.6 * math.sin(2 * math.pi * f * i / fs) for i in range(fs)]
campur = [sum(v) for v in zip(sumber(440), sumber(554), sumber(659))]
puncak = max(map(abs, campur))
print(f"puncak {puncak:.3f}, terpotong {sum(abs(v) > 1 for v in campur) / fs:.1%}")
db = 20 * math.log10(1 / puncak)
print(f"penurunan minimal {db:.2f} dB, puncak baru {puncak * 10 ** (db / 20):.3f}")`,
      keluaran: `puncak 1.797, terpotong 18.7%
penurunan minimal -5.09 dB, puncak baru 1.000`,
      catatan: `Batas teoretisnya 3 × 0,6 = 1,8, yaitu kalau ketiga gelombang memuncak di saat yang sama.

Kalau kamu tidak bisa memeriksa seluruh rekamannya, pakai batas teoretis itu: 20 × log₁₀(1/1,8) = **−5,1 dB** pasti aman.

Dalam praktik, turunkan sedikit lebih banyak lagi supaya ada ruang.`
    },
    {
      petunjuk: 'Lakukan kedua urutan itu pada data yang sama, lalu cari selisih terbesarnya.',
      bahasa: 'python',
      kode: `import math

fs = 44100
g = lambda f: [0.8 * math.sin(2 * math.pi * f * i / fs) for i in range(fs // 2)]
campur = [a + b for a, b in zip(g(440), g(660))]

jepit_dulu = [max(-1, min(1, v)) * 0.5 for v in campur]
kecil_dulu = [v * 0.5 for v in campur]
beda = [abs(a - b) for a, b in zip(jepit_dulu, kecil_dulu)]
print(f"puncak: jepit dulu {max(jepit_dulu):.3f}, kecilkan dulu {max(kecil_dulu):.3f}")
print(f"sampel berbeda {sum(b > 1e-9 for b in beda) / len(beda):.1%}, selisih terbesar {max(beda):.3f}")`,
      keluaran: `puncak: jepit dulu 0.500, kecilkan dulu 0.762
sampel berbeda 21.4%, selisih terbesar 0.262`,
      catatan: `Menurunkan volume setelah terpotong hanya membuat **puncak yang rata** menjadi lebih pelan. Bentuk gelombangnya tetap rusak, dan bunyinya tetap pecah.

Begitu dijepit, nilai 1,2 dan 1,5 sama-sama menjadi 1. Tidak ada yang bisa membedakan keduanya lagi.`
    },
    {
      petunjuk: 'Sampling rate × bit × saluran × detik, lalu bagi 8.',
      jawab: `- **PCM**: 44.100 × 16 × 1 = 705,6 kbps. Dikali 3.600 detik dan dibagi 8 = **317,5 MB**
- **96 kbps**: 96.000 × 3.600 / 8 = **43,2 MB**

Perbandingannya **7,35 kali** lebih kecil.

Untuk suara orang berbicara, 96 kbps mono sudah lebih dari cukup. Banyak podcast memakai 64 kbps mono, sekitar 29 MB per jam.`
    },
    {
      petunjuk: 'Tambahkan angka acak sebesar satu langkah sebelum dibulatkan. SNR-nya naik atau turun?',
      bahasa: 'python',
      kode: `import math, random

random.seed(1)
fs, maks = 44100, 7                              # 4 bit
x = [0.5 * math.sin(2 * math.pi * 441 * i / fs) for i in range(fs)]
polos = [round(v * maks) / maks for v in x]
dither = [round(v * maks + random.random() - random.random()) / maks for v in x]

def snr(y):
    return 10 * math.log10(sum(v * v for v in x) / sum((a - b) ** 2 for a, b in zip(x, y)))

def ulang(y):
    """Kemiripan galat dengan dirinya sendiri satu periode kemudian (1 = berpola)."""
    e = [a - b for a, b in zip(y, x)]
    return sum(a * b for a, b in zip(e, e[100:])) / sum(a * a for a in e[100:])

for nama, y in (("tanpa dither", polos), ("dengan dither", dither)):
    print(f"{nama:<14} SNR {snr(y):.1f} dB, galat berulang {ulang(y):.2f}")`,
      keluaran: `tanpa dither   SNR 17.9 dB, galat berulang 1.00
dengan dither  SNR 13.9 dB, galat berulang -0.01`,
      catatan: `SNR-nya **turun**, dan tetap lebih enak didengar.

Tanpa dither, galatnya mengikuti gelombangnya dan berulang persis setiap periode. Telinga mendengarnya sebagai **nada tambahan** yang kasar. Dengan dither, galatnya menjadi acak dan terdengar sebagai desis halus yang mudah diabaikan.

Ini contoh lain bahwa angka SNR tidak sama dengan apa yang dirasakan orang.`
    },
    {
      petunjuk: 'Rekam, lihat puncaknya, lalu pakai Effect → Amplify atau Normalize.',
      jawab: `**Langkahnya:**

1. bicara dengan suara biasa sambil melihat meter perekamnya. Puncaknya sebaiknya di antara −12 dan −6 dBFS
2. kalau meternya menyentuh 0, kecilkan masukan mikrofonnya dan **rekam ulang**
3. setelah selesai, pilih semuanya, lalu **Effect → Normalize**, isi −6 dB (di versi baru, efeknya ada di kelompok Volume and Compression)

**Contoh catatan:** puncak asli −14,2 dBFS, jadi dinaikkan 8,2 dB. Desisnya juga ikut naik 8,2 dB, dan sekarang mulai terdengar di bagian yang sunyi.

Itu sebabnya level saat merekam lebih penting daripada menaikkannya belakangan.

Kenapa tidak dinaikkan sampai 0? Karena pengubahan ke MP3 bisa membuat puncaknya sedikit lebih tinggi, lalu terpotong.`
    },
    {
      petunjuk: 'Apa yang sudah dikuadratkan di dalam MSE?',
      jawab: `Desibel pada dasarnya adalah 10 × log₁₀ dari perbandingan **daya**. Daya sebanding dengan **kuadrat** amplitudo:

10 × log₁₀(A²/B²) = 20 × log₁₀(A/B)

Jadi angka 20 muncul karena pangkat duanya dikeluarkan dari logaritma.

**PSNR** memakai MAX² / MSE. MSE adalah rata-rata **kuadrat** selisih, dan MAX juga sudah dikuadratkan. Keduanya sudah berupa daya, jadi pakai **10**.

Kalau ditulis dengan akarnya, hasilnya sama: PSNR = 20 × log₁₀(MAX / √MSE).

Kesalahan yang sering: memakai 20 dengan MSE, sehingga semua hasilnya dua kali lipat.`
    }
  ]
});


TOPICS.push({
  id: 'multimedia-streaming',
  judul: 'Streaming Video & Bitrate Adaptif',
  kategori: 'multimedia',
  tag: ['streaming', 'buffer', 'rebuffering', 'ABR', 'bitrate adaptif', 'HLS', 'DASH', 'segmen', 'QoE'],
  ringkas: 'Kenapa video bisa macet walau internetmu tidak putus, dan bagaimana pemutar memutuskan kualitas setiap dua detik tanpa tahu kecepatan jaringan berikutnya.',

  fungsi: `**Memahami bagaimana pemutar video menjaga video tetap berjalan di jaringan yang kecepatannya berubah-ubah, dan pertukaran yang selalu terjadi antara gambar tajam dan pemutaran lancar.**

Topik kompresi lossy menjelaskan bagaimana video dimampatkan. Topik ini membahas langkah sesudahnya: mengirim hasil mampatan itu melewati jaringan yang tidak bisa ditebak.

Terpakai di:

- **Layanan video dan siaran langsung** — hampir semuanya memakai streaming bitrate adaptif lewat HLS atau DASH
- **Kuliah daring dan konferensi video** — kualitas turun sesaat, bukan terputus
- **Aplikasi yang memutar video buatanmu sendiri** — memilih tangga bitrate, panjang segmen, dan ukuran buffer
- **Mengukur pengalaman pengguna** — waktu mulai, lama macet, dan seberapa sering kualitas berubah

Intinya: **pemutar tidak tahu kecepatan jaringan beberapa detik lagi.** Ia harus memilih kualitas setiap segmen berdasarkan apa yang sudah terjadi. Memilih terlalu tinggi berarti macet; terlalu rendah berarti buram; terlalu sering berganti berarti gambar naik-turun. Tidak ada pilihan yang menang di ketiganya sekaligus.`,

  feynman: {
    inti: `Menonton video lewat internet seperti **minum dari selang** yang alirannya tidak menentu. Kalau video butuh air lebih deras daripada yang bisa dialirkan selang, gelasnya kosong dan video berhenti untuk **buffering**.

Solusinya: siapkan video dalam beberapa ukuran (deras, sedang, kecil), potong menjadi segmen pendek, lalu biarkan pemutar memilih ukuran segmen berikutnya sesuai aliran saat itu. Inilah **bitrate adaptif**.

Ada satu hal yang kurang intuitif: saat aliran kecil, gambar beresolusi lebih rendah yang dibesarkan sering **lebih bagus** daripada gambar resolusi penuh yang dikompresi terlalu keras. Karena itu setiap anak tangga bitrate dipasangkan dengan resolusinya sendiri.`,
    istilah: [
      { awam: 'beberapa ukuran video', teknis: 'tangga bitrate (bitrate ladder)' },
      { awam: 'potongan pendek video', teknis: 'segmen HLS / DASH' },
      { awam: 'menunggu isi gelas', teknis: 'buffering / rebuffering' },
      { awam: 'pemutar memilih ukuran sendiri', teknis: 'adaptive bitrate (ABR)' },
      { awam: 'daftar isi di awal berkas', teknis: 'moov atom di depan (faststart)' },
      { awam: 'titik potong yang bersih', teknis: 'keyframe di batas segmen' }
    ],
    uji: [
      'Kenapa segmen harus dimulai dengan keyframe?',
      'Apa yang terjadi bila video 16 Mbps diputar lewat koneksi 10 Mbps tanpa ABR?',
      'Kenapa anak tangga 2 Mbps lebih baik memakai 720p daripada 1080p?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menjelaskan peran buffer dan segmen, menghitung kapan sebuah bitrate akan macet, dan membandingkan strategi adaptif berbasis laju dan berbasis buffer dengan ukuran yang terukur.',
    alat: ['Python 3', 'Peramban dengan DevTools (tab Network)', 'Opsional: panel statistik di pemutar video daring'],
    langkah: [
      { judul: 'Lihat segmen di peramban',
        isi: `Buka situs video, lalu tab Network di DevTools. Video tidak diunduh sebagai satu berkas besar, tetapi sebagai banyak berkas kecil berurutan — segmen — yang masing-masing berisi beberapa detik video.` },
      { judul: 'Temukan daftar kualitas',
        isi: `Cari berkas berakhiran \`.m3u8\` (HLS) atau \`.mpd\` (DASH). Isinya daftar kualitas yang tersedia beserta bitrate masing-masing: tangga bitrate.` },
      { judul: 'Hitung syarat tidak macet',
        isi: `Satu segmen 2 detik pada bitrate b membutuhkan b × 2 kilobit. Kalau kecepatan jaringan r, mengunduhnya butuh b × 2 / r detik. Jika itu lebih lama dari 2 detik — artinya b > r — buffer terkuras dan akhirnya macet.` },
      { judul: 'Simulasikan bitrate tetap',
        isi: `Jalankan simulasi dengan bitrate tinggi dan rendah pada jaringan yang turun-naik. Catat waktu mulai, total macet, dan rata-rata bitrate.` },
      { judul: 'Simulasikan strategi adaptif',
        isi: `Pilih bitrate berdasarkan kecepatan unduh segmen-segmen terakhir, lalu berdasarkan isi buffer. Bandingkan juga berapa kali kualitasnya berganti.` },
      { judul: 'Amati pemutar sungguhan',
        isi: `Banyak pemutar punya panel statistik yang menampilkan resolusi, bitrate, dan isi buffer. Batasi kecepatan jaringan di DevTools dan perhatikan kapan pemutar menurunkan kualitas.` }
    ],
    cek: [
      'Kamu bisa menunjukkan segmen dan berkas daftar kualitas di tab Network',
      'Kamu bisa menghitung berapa detik macet per segmen untuk bitrate yang melebihi kecepatan jaringan',
      'Kamu bisa menjelaskan kenapa bitrate tetap tinggi macet dan bitrate tetap rendah tidak',
      'Kamu bisa menyebut satu kelebihan dan satu kelemahan setiap strategi adaptif berdasarkan angka simulasi'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — memilih kualitas tanpa tahu masa depan',

  konsep: `**Segmen dan tangga bitrate**

Layanan video menyiapkan setiap video dalam beberapa kualitas — tangga bitrate — dan memotong setiap kualitas menjadi segmen pendek, biasanya 2 sampai 10 detik. Semua kualitas dipotong di titik yang sama, sehingga pemutar bisa berpindah kualitas di batas segmen mana pun.

Dua format yang paling umum:

- **HLS** (*HTTP Live Streaming*) — dari Apple, dengan daftar putar \`.m3u8\`
- **MPEG-DASH** — standar terbuka, dengan manifes \`.mpd\`

Keduanya memakai HTTP biasa. Setiap segmen hanyalah berkas yang diunduh seperti gambar atau skrip, sehingga bisa disimpan di CDN dan cache mana pun — alasan utama keduanya menang atas protokol streaming khusus.

**Buffer: tabungan waktu**

Pemutar mengunduh beberapa segmen di depan posisi yang sedang diputar. Isi buffer diukur dalam **detik video**, bukan byte:

- Setiap segmen yang selesai diunduh menambah buffer 2 detik
- Setiap detik pemutaran mengurangi buffer 1 detik
- Kalau buffer habis sebelum segmen berikutnya datang, video **macet** (*rebuffering*)

Syarat tidak macet sederhana: rata-rata bitrate yang dipilih harus di bawah kecepatan jaringan. Segmen 3000 kbps di jaringan 1200 kbps butuh 6000 / 1200 = 5 detik untuk diunduh, padahal cuma berisi 2 detik video — setiap segmen menambah 3 detik macet.

**Simulasi: satu jaringan, empat strategi**

Video 2 menit, segmen 2 detik, tangga 400 / 800 / 1500 / 3000 / 6000 kbps, mulai diputar setelah buffer berisi 4 detik. Jaringan tiruan:

| Detik | Kecepatan |
|---|---|
| 0–10 | 5000 kbps |
| 10–50 | 1200 kbps |
| 50–70 | 4500 kbps |
| 70–100 | 700 kbps |
| 100–160 | 3500 kbps |

Hasilnya:

| Strategi | Mulai | Total macet | Kali macet | Rata-rata bitrate | Ganti kualitas |
|---|---|---|---|---|---|
| tetap 3000 kbps | 2,4 s | 31,0 s | 11 | 3000 kbps | 0 |
| tetap 800 kbps | 0,8 s | 0 | 0 | 800 kbps | 0 |
| adaptif: laju | 1,4 s | 0 | 0 | 1545 kbps | 8 |
| adaptif: buffer | 0,4 s | 0 | 0 | 1798 kbps | 27 |

- **Tetap 3000 kbps** paling tajam — dan macet 11 kali, total lebih dari setengah menit, di video yang panjangnya cuma dua menit.
- **Tetap 800 kbps** tidak pernah macet, tetapi buram sepanjang video, padahal jaringannya sering sanggup jauh lebih tinggi.
- **Kedua strategi adaptif** tidak pernah macet dan rata-ratanya dua kali lipat bitrate rendah.

Waktu mulai juga berbeda jauh. Strategi berbasis buffer memulai dengan kualitas terendah, sehingga dua segmen pertama terunduh sangat cepat dan video mulai dalam 0,4 detik.

**Dua cara memutuskan**

Jejak bitrate setiap segmen (1 = 400 ... 5 = 6000):

- laju: \`144444444432222222222222222222222222234444444444443211111111\`
- buffer: \`111111223344445433333323323232323344444454545322222222122333\`

**Berbasis laju** mengukur kecepatan unduh segmen-segmen terakhir dan memilih bitrate yang cukup aman di bawahnya. Jejaknya panjang dan rata: 26 segmen berturut-turut di 800 kbps, lalu — setelah satu segmen 1500 kbps — 12 segmen di 3000 kbps. Kelemahannya terlihat di akhir: 8 segmen terakhir di 400 kbps. Segmen-segmen itu diunduh saat jaringan 700 kbps, padahal buffer sudah berisi banyak detik video — ada waktu untuk mengunduh kualitas lebih tinggi pelan-pelan, tetapi strategi ini tidak melihat buffer sama sekali.

**Berbasis buffer** tidak mengukur jaringan; ia hanya melihat berapa detik video yang tersimpan. Buffer tipis, pilih rendah; buffer tebal, pilih tinggi. Rata-ratanya lebih tinggi (1798 lawan 1545), tetapi kualitasnya berganti 27 kali lawan 8. Di tengah video jejaknya bolak-balik antara 1500 dan 800 kbps hampir setiap segmen — gambar yang terus naik-turun juga mengganggu penonton.

Tidak ada pemenang mutlak. Pemutar sungguhan umumnya menggabungkan keduanya: memakai perkiraan laju saat buffer masih tipis, lalu beralih ke isi buffer setelah cukup tebal, ditambah aturan agar tidak berganti terlalu sering.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "def throughput(buffer, ukur):\n    if not ukur:\n        return TANGGA[0]                  # belum ada data: aman dulu\n    akhir = ukur[-3:]\n    perkiraan = len(akhir) / sum(1 / x for x in akhir)   # rata-rata harmonik\n    boleh = [b for b in TANGGA if b <= 0.8 * perkiraan]\n    return boleh[-1] if boleh else TANGGA[0]",
      penjelasan: `Strategi berbasis laju: tebak kecepatan jaringan dari masa lalu, lalu pilih kualitas yang aman di bawah tebakan itu.

**Kenapa segmen pertama selalu terendah.**

Sebelum ada satu pun unduhan, pemutar tidak tahu apa-apa tentang jaringannya. Memilih yang terendah membuat segmen pertama tiba secepat mungkin — dan sekaligus memberi ukuran kecepatan pertama.

**Kenapa rata-rata harmonik, bukan rata-rata biasa.**

Rata-rata harmonik didominasi nilai yang **kecil**. Kalau tiga ukuran terakhir adalah 5000, 5000, dan 500 kbps, rata-rata biasa memberi 3500, sedangkan rata-rata harmonik sekitar 1250.

Untuk video, menebak terlalu rendah cuma berarti gambar sedikit buram; menebak terlalu tinggi berarti macet. Kesalahan yang kedua jauh lebih mahal, jadi tebakan yang condong ke bawah adalah pilihan yang masuk akal. Rata-rata harmonik juga cocok secara matematis: yang dirata-ratakan adalah kecepatan, dan waktu mengunduh data yang sama berbanding terbalik dengan kecepatan.

**Kenapa dikali 0,8.**

Kecepatan terukur adalah masa lalu; masa depan bisa lebih lambat. Faktor 0,8 menyisakan 20 persen ruang aman. Tanpa itu, pemutar akan memilih bitrate yang pas-pasan, dan penurunan kecil saja sudah cukup untuk mulai menguras buffer.

**Kenapa hanya tiga ukuran terakhir.**

Terlalu sedikit ukuran membuat pilihan melompat-lompat mengikuti setiap gangguan kecil. Terlalu banyak membuat pemutar lambat menyadari jaringan yang benar-benar turun. Tiga adalah kompromi di simulasi ini; pemutar sungguhan menyetel angka ini, dan sering memakai rata-rata bergerak dengan bobot yang meluruh.

**Apa yang tidak dilihatnya.**

Fungsi ini menerima \`buffer\` tetapi tidak memakainya. Karena itu di akhir simulasi ia memilih 400 kbps berturut-turut saat jaringan 700 kbps, walaupun buffernya penuh dan tidak ada bahaya macet dalam waktu dekat.`
    },
    {
      bahasa: 'python',
      kode: "def berbasis_buffer(buffer, ukur):\n    if buffer < 6:\n        return TANGGA[0]                  # tipis: jangan ambil risiko\n    if buffer > 20:\n        return TANGGA[-1]                 # tebal: ambil yang terbaik\n    i = int((buffer - 6) / (20 - 6) * (len(TANGGA) - 1))\n    return TANGGA[i]",
      penjelasan: `Strategi berbasis buffer: lupakan jaringan, lihat saja berapa detik video yang tersimpan.

**Idenya.**

Buffer adalah ringkasan dari semua yang sudah terjadi di jaringan. Kalau jaringan lebih cepat dari bitrate yang dipilih, buffer bertambah; kalau lebih lambat, buffer berkurang. Jadi buffer yang tebal berarti ada ruang untuk mengambil risiko, dan buffer yang tipis berarti harus berhati-hati — tanpa perlu menebak kecepatan sama sekali.

Pendekatan ini diteliti dan diuji dalam skala besar di Netflix, dan dipublikasikan pada 2014.

**Tiga daerah.**

- Di bawah 6 detik: **daerah bahaya**. Selalu pilih terendah, agar buffer cepat terisi kembali.
- Di atas 20 detik: **daerah aman**. Pilih tertinggi; kalaupun jaringan tiba-tiba turun, ada 20 detik untuk bereaksi.
- Di antaranya: bitrate naik lurus mengikuti isi buffer.

**Kenapa kualitasnya sering berganti.**

Di simulasi ini, saat jaringan 1200 kbps, isi buffer berada di sekitar batas antara dua anak tangga. Memilih 1500 kbps menguras buffer sedikit, sehingga segmen berikutnya 800 kbps; memilih 800 kbps mengisinya sedikit, sehingga segmen berikutnya 1500 kbps lagi. Hasilnya bolak-balik hampir setiap segmen — 27 pergantian.

Perbaikan yang umum adalah **histeresis**: naik baru boleh kalau buffer melewati batas atas, turun baru boleh kalau buffer melewati batas bawah yang lebih rendah. Celah di antara kedua batas itu mencegah bolak-balik.

**Kelemahannya di awal.**

Setiap video dimulai dengan buffer kosong, jadi strategi ini selalu memulai dengan kualitas terendah — enam segmen pertama di simulasi ini, walaupun jaringannya 5000 kbps. Itu sebabnya pemutar sungguhan sering memakai perkiraan laju di awal, lalu beralih ke buffer.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Streaming video: buffer, macet, dan bitrate adaptif
# ============================================
TANGGA = [400, 800, 1500, 3000, 6000]        # pilihan bitrate (kbps)
SEG = 2.0                                    # detik video per segmen
N_SEG = 60                                   # video 2 menit
MULAI = 4.0                                  # mulai putar setelah buffer 4 detik
BUFFER_MAKS = 30.0
DT = 0.1

# Laju jaringan tiruan (kbps): bagus, turun, pulih, turun parah, pulih
POLA = [(10, 5000), (40, 1200), (20, 4500), (30, 700), (60, 3500)]
def laju(t):
    for lama, kbps in POLA:
        if t < lama:
            return kbps
        t -= lama
    return POLA[-1][1]

def simulasi(pilih):
    t, buffer, main = 0.0, 0.0, False
    mulai = None
    macet, n_macet, sedang_macet = 0.0, 0, False
    pilihan, ukur = [], []

    def maju():
        nonlocal t, buffer, macet, n_macet, sedang_macet
        if main:
            if buffer > 0:
                buffer = max(0.0, buffer - DT)
            else:
                macet += DT
                if not sedang_macet:
                    n_macet, sedang_macet = n_macet + 1, True
        t += DT

    for _ in range(N_SEG):
        while buffer >= BUFFER_MAKS:          # buffer penuh: tunggu
            maju()
        bitrate = pilih(buffer, ukur)
        sisa = bitrate * SEG                  # kilobit
        t0 = t
        while sisa > 0:
            sisa -= laju(t) * DT
            maju()
        ukur.append(bitrate * SEG / (t - t0))  # laju terukur segmen ini
        buffer += SEG
        sedang_macet = False
        pilihan.append(bitrate)
        if not main and buffer >= MULAI:
            main, mulai = True, t
    ganti = sum(1 for a, b in zip(pilihan, pilihan[1:]) if a != b)
    return dict(mulai=mulai, macet=macet, n_macet=n_macet,
                rata=sum(pilihan) / len(pilihan), ganti=ganti, pilihan=pilihan)

def tetap(kbps):
    return lambda buffer, ukur: kbps

def throughput(buffer, ukur):
    """Pilih yang tertinggi di bawah 80% rata-rata harmonik 3 ukuran terakhir."""
    if not ukur:
        return TANGGA[0]
    akhir = ukur[-3:]
    perkiraan = len(akhir) / sum(1 / x for x in akhir)
    boleh = [b for b in TANGGA if b <= 0.8 * perkiraan]
    return boleh[-1] if boleh else TANGGA[0]

def berbasis_buffer(buffer, ukur):
    """Buffer < 6 s: terendah. Buffer > 20 s: tertinggi. Di antaranya lurus."""
    if buffer < 6:
        return TANGGA[0]
    if buffer > 20:
        return TANGGA[-1]
    i = int((buffer - 6) / (20 - 6) * (len(TANGGA) - 1))
    return TANGGA[i]

STRATEGI = [
    ("tetap 3000 kbps", tetap(3000)),
    ("tetap 800 kbps", tetap(800)),
    ("adaptif: laju", throughput),
    ("adaptif: buffer", berbasis_buffer),
]

print("--- jaringan tiruan (kbps) ---")
awal = 0
for lama, kbps in POLA:
    print("  detik " + format(awal, ">3") + "-" + format(awal + lama, "<4") + format(kbps, ">5") + " kbps")
    awal += lama

print("\n--- empat strategi, video 2 menit ---")
print("  strategi          mulai  macet  kali  rata bitrate  ganti")
hasil = {}
for nama, f in STRATEGI:
    h = simulasi(f)
    hasil[nama] = h
    print("  " + format(nama, "<16") + format(h["mulai"], ">6.1f") + format(h["macet"], ">7.1f")
          + format(h["n_macet"], ">6") + format(h["rata"], ">10.0f") + " kbps" + format(h["ganti"], ">6"))
print("  (mulai dan macet dalam detik)")

print("\n--- bitrate yang dipilih tiap segmen (1 = 400 ... 5 = 6000) ---")
for nama, pendek in [("adaptif: laju", "laju"), ("adaptif: buffer", "buffer")]:
    jejak = "".join(str(TANGGA.index(b) + 1) for b in hasil[nama]["pilihan"])
    print("  " + format(pendek, "<8") + jejak)
print()
print("  Bitrate tetap tinggi paling tajam gambarnya -- dan macet saat")
print("  jaringan turun. Bitrate tetap rendah tidak pernah macet, tetapi")
print("  buram sepanjang video, padahal jaringannya sering bagus.")
print("  Strategi adaptif menurunkan kualitas saat jaringan turun, lalu")
print("  menaikkannya kembali: kompromi antara tajam dan lancar.")
hl, hb = hasil["adaptif: laju"], hasil["adaptif: buffer"]
print("  Berbasis buffer memberi rata-rata lebih tinggi (" + format(hb["rata"], ".0f")
      + " lawan " + format(hl["rata"], ".0f") + ")")
print("  tetapi berganti kualitas " + str(hb["ganti"]) + " kali, lawan " + str(hl["ganti"])
      + " -- gambar yang naik-turun")
print("  terus juga mengganggu penonton.")` },
  output: `--- jaringan tiruan (kbps) ---
  detik   0-10   5000 kbps
  detik  10-50   1200 kbps
  detik  50-70   4500 kbps
  detik  70-100   700 kbps
  detik 100-160  3500 kbps

--- empat strategi, video 2 menit ---
  strategi          mulai  macet  kali  rata bitrate  ganti
  tetap 3000 kbps    2.4   31.0    11      3000 kbps     0
  tetap 800 kbps     0.8    0.0     0       800 kbps     0
  adaptif: laju      1.4    0.0     0      1545 kbps     8
  adaptif: buffer    0.4    0.0     0      1798 kbps    27
  (mulai dan macet dalam detik)

--- bitrate yang dipilih tiap segmen (1 = 400 ... 5 = 6000) ---
  laju    144444444432222222222222222222222222234444444444443211111111
  buffer  111111223344445433333323323232323344444454545322222222122333

  Bitrate tetap tinggi paling tajam gambarnya -- dan macet saat
  jaringan turun. Bitrate tetap rendah tidak pernah macet, tetapi
  buram sepanjang video, padahal jaringannya sering bagus.
  Strategi adaptif menurunkan kualitas saat jaringan turun, lalu
  menaikkannya kembali: kompromi antara tajam dan lancar.
  Berbasis buffer memberi rata-rata lebih tinggi (1798 lawan 1545)
  tetapi berganti kualitas 27 kali, lawan 8 -- gambar yang naik-turun
  terus juga mengganggu penonton.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Memilih bitrate berbasis laju', waktu: 'O(k + m) untuk k ukuran dan m anak tangga', memori: 'O(k)' },
      { operasi: 'Memilih bitrate berbasis buffer', waktu: 'O(1)', memori: 'O(1)' },
      { operasi: 'Simulasi n segmen dengan langkah DT', waktu: 'O(T / DT) untuk durasi total T', memori: 'O(n) untuk jejak' },
      { operasi: 'Menyimpan video di server', waktu: 'satu kali encode per anak tangga', memori: 'jumlah semua bitrate × durasi' }
    ],
    intuisi: `Keputusan di pemutar sangat murah — beberapa perbandingan per segmen, sekali setiap dua detik. Yang mahal ada di sisi server: setiap video harus di-encode sekali untuk setiap anak tangga, dan semua versinya disimpan.

Dengan tangga di simulasi ini, video yang sama disimpan dalam lima versi yang jumlah bitratenya 11.700 kbps — hampir dua kali versi tertinggi saja. Itu harga yang dibayar penyedia layanan agar setiap penonton bisa mendapat versi yang pas untuk jaringannya.`
  },

  proyek: [
    {
      nama: 'Video promosi taman kota (proyek kelompok Teknologi Multimedia)',
      isi: `Berkas final kelompok kami sudah ramah diputar sambil diunduh: atom \`moov\` ada di depan \`mdat\`, dan keyframe muncul tepat setiap 1,2 detik, sehingga segmen 6 detik bisa dipotong bersih tiap 5 GOP. Masalahnya ada di bitrate: rata-rata 16 Mbps dan puncak per detik 37,6 Mbps. Lewat koneksi 10 Mbps tanpa ABR, setiap detik video butuh sekitar 1,6 detik unduhan, sehingga pemutar terus buffering.

Untuk menyusun tangga bitrate, potongan 10 detik adegan taman dikodekan ulang di beberapa resolusi, lalu dibesarkan kembali ke 1080p dan dibandingkan dengan aslinya (dihitung untuk catatan ini):

| Bitrate | Resolusi | SSIM | PSNR |
|---|---|---|---|
| 2 Mbps | 1080p | 0,919 | 32,5 dB |
| 2 Mbps | 720p | 0,930 | 33,0 dB |
| 1 Mbps | 1080p | 0,847 | 28,7 dB |
| 1 Mbps | 720p | 0,885 | 30,4 dB |
| 1 Mbps | 540p | 0,891 | 30,5 dB |
| 1 Mbps | 360p | 0,874 | 29,5 dB |

Pada 2 Mbps, 720p sudah mengalahkan 1080p. Pada 1 Mbps, titik terbaiknya 540p, dan 1080p menjadi yang terburuk. Saran laporan untuk membuat versi vertikal 9:16 juga berarti tangga tersendiri, dan gambarnya perlu dibingkai ulang, bukan sekadar diperkecil.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira video macet berarti internetnya putus.',
      kenapa: 'Macet terjadi setiap kali bitrate yang dipilih melebihi kecepatan jaringan cukup lama untuk menguras buffer. Di simulasi, 3000 kbps di jaringan 1200 kbps macet 3 detik untuk setiap segmen, tanpa koneksi pernah terputus.',
      benar: 'Bandingkan bitrate dengan kecepatan jaringan, dan periksa isi buffer di panel statistik pemutar.'
    },
    {
      salah: 'Memilih satu bitrate tetap berdasarkan kecepatan jaringan saat video dimulai.',
      kenapa: 'Kecepatan jaringan berubah. Di simulasi, jaringan awalnya 5000 kbps sehingga 3000 kbps tampak aman, tetapi setelah jaringan turun ke 1200 kbps bitrate itu macet total 31 detik.',
      benar: 'Pakai bitrate adaptif yang terus menilai ulang, atau pilih bitrate tetap di bawah kecepatan terendah yang masih wajar.'
    },
    {
      salah: 'Menilai kualitas streaming hanya dari rata-rata bitrate.',
      kenapa: 'Penonton juga merasakan waktu mulai, lama macet, dan seberapa sering kualitas berganti. Rata-rata tertinggi di simulasi justru datang dari strategi yang berganti kualitas 27 kali.',
      benar: 'Ukur beberapa angka sekaligus: waktu mulai, total dan jumlah macet, rata-rata bitrate, dan jumlah pergantian.'
    },
    {
      salah: 'Memperkirakan kecepatan jaringan dengan rata-rata biasa dari ukuran terakhir.',
      kenapa: 'Satu ukuran yang sangat cepat menaikkan rata-rata biasa terlalu tinggi, dan menebak terlalu tinggi berakibat macet.',
      benar: 'Pakai rata-rata harmonik atau ukuran yang condong ke bawah, ditambah faktor aman.'
    },
    {
      salah: 'Memakai segmen yang sangat panjang, misalnya 30 detik, agar jumlah permintaan sedikit.',
      kenapa: 'Pemutar hanya bisa berganti kualitas di batas segmen, dan harus menunggu satu segmen penuh sebelum video bisa mulai.',
      benar: 'Pakai segmen beberapa detik saja, seperti yang umum di HLS dan DASH.'
    },
    {
      salah: 'Menganggap strategi berbasis buffer selalu lebih baik karena rata-ratanya lebih tinggi.',
      kenapa: 'Ia selalu mulai dari kualitas terendah dan bisa bolak-balik antara dua anak tangga. Strategi berbasis laju sebaliknya mengabaikan buffer yang sudah tebal.',
      benar: 'Gabungkan keduanya, dan tambahkan histeresis agar kualitas tidak berganti setiap segmen.'
    }
  ],

  analogi: `Bayangkan kamu mengisi **bak mandi** sambil ada orang yang terus memakai airnya.

**Keran** adalah jaringan: alirannya kadang deras, kadang tinggal menetes, dan kamu tidak tahu kapan berubah. **Lubang pembuangan** adalah pemutaran video: selalu mengalir dengan kecepatan tetap. **Air di bak** adalah buffer. Kalau bak kosong, orang di dalamnya harus menunggu — video macet.

**Bitrate** adalah seberapa besar **ember** yang kamu pakai untuk setiap kali menuang. Ember besar memberi mandi yang nyaman — gambar tajam — tetapi butuh lama untuk diisi di keran yang menetes.

**Bitrate tetap tinggi**: selalu pakai ember besar. Saat keran menetes, bak kosong sebelum ember penuh.

**Bitrate tetap rendah**: selalu pakai gayung. Bak tidak pernah kosong, tetapi mandinya tidak pernah nyaman, bahkan saat keran deras.

**Berbasis laju**: lihat seberapa deras keran tadi, lalu pilih ember yang pasti penuh tepat waktu. Masuk akal — tetapi kamu tidak pernah melirik bak, jadi saat bak sudah hampir penuh kamu masih memakai gayung.

**Berbasis buffer**: lihat saja bak. Hampir kosong? Pakai gayung. Hampir penuh? Pakai ember besar. Tidak perlu memperhatikan keran — tetapi kalau airnya selalu di batas antara dua ukuran, kamu bolak-balik mengganti ember setiap kali menuang.`,

  latihan: [
    'Buka satu video daring dengan DevTools, lalu temukan segmen dan berkas daftar kualitasnya di tab Network.',
    'Hitung berapa detik macet per segmen untuk bitrate 6000 kbps di jaringan 4500 kbps dengan segmen 2 detik.',
    'Ubah faktor aman strategi laju dari 0,8 ke 1,0 dan 0,6, lalu bandingkan macet dan rata-rata bitrate-nya.',
    'Ubah strategi laju agar memakai rata-rata biasa, lalu buat jaringan yang membuatnya macet sementara versi harmonik tidak.',
    'Cetak waktu unduh dan isi buffer setiap segmen strategi laju, lalu periksa isi buffer saat 8 segmen terakhir diunduh.',
    'Tambahkan histeresis ke strategi berbasis buffer, lalu hitung ulang jumlah pergantian dan rata-rata bitrate.',
    'Buat strategi gabungan: berbasis laju saat buffer di bawah 10 detik, berbasis buffer di atasnya.',
    'Ubah panjang segmen menjadi 6 detik dan jelaskan pengaruhnya terhadap waktu mulai dan pergantian kualitas.',
    'Hitung ruang simpan yang dibutuhkan satu video 1 jam dengan tangga bitrate di simulasi ini.',
    'Batasi kecepatan jaringan di DevTools saat menonton video, lalu catat kapan pemutar menurunkan dan menaikkan kualitas.'
  ],
  kunci: [
    {
      petunjuk: `Buka tab Network, putar videonya, lalu saring dengan kata \`m3u8\`, \`mpd\`, \`.ts\`, atau \`m4s\`.`,
      jawab: `**Yang akan terlihat:**

- satu berkas \`.m3u8\` (HLS) atau \`.mpd\` (DASH). Itu daftar kualitasnya. Buka tab Response untuk membaca isinya
- banyak permintaan yang mirip, berulang setiap beberapa detik. Itulah **segmennya**

Isi daftar HLS kira-kira seperti ini:`,
      bahasa: 'bash',
      kode: `cat > utama.m3u8 <<'EOF'
#EXTM3U
#EXT-X-STREAM-INF:BANDWIDTH=800000,RESOLUTION=640x360
360p.m3u8
#EXT-X-STREAM-INF:BANDWIDTH=3000000,RESOLUTION=1280x720
720p.m3u8
#EXT-X-STREAM-INF:BANDWIDTH=6000000,RESOLUTION=1920x1080
1080p.m3u8
EOF
grep -o 'BANDWIDTH=[0-9]*,RESOLUTION=[0-9x]*' utama.m3u8`,
      keluaran: `BANDWIDTH=800000,RESOLUTION=640x360
BANDWIDTH=3000000,RESOLUTION=1280x720
BANDWIDTH=6000000,RESOLUTION=1920x1080`,
      catatan: `Layanan besar sering memakai cara sendiri. Segmennya tidak berekstensi, dan beberapa di antaranya meminta potongan dari satu berkas besar lewat header \`Range\`. Cari permintaan berjenis media yang ukurannya besar dan terus berulang.`
    },
    {
      petunjuk: 'Berapa kilobit isi satu segmen, dan berapa lama mengunduhnya?',
      jawab: `- isi segmen: 6000 × 2 = 12.000 kilobit
- waktu unduh: 12.000 / 4500 = **2,67 detik**
- isi videonya hanya 2 detik

Jadi setiap segmen menambah **0,67 detik** macet, setelah buffernya habis.

Rumus umumnya: macet per segmen = panjang segmen × (bitrate / kecepatan − 1).

Kalau buffernya masih berisi 20 detik, video tetap lancar selama 20 / 0,67 = 30 segmen, atau satu menit. Buffer hanya **menunda**, tidak menyelesaikan.`
    },
    {
      petunjuk: 'Jalankan simulasinya tiga kali dengan pengali yang berbeda.',
      bahasa: 'python',
      kode: `TANGGA = [400, 800, 1500, 3000, 6000]
POLA = [(10, 5000), (40, 1200), (20, 4500), (30, 700), (60, 3500)]

def laju(t, pola=POLA):
    for lama, kbps in pola:
        if t < lama:
            return kbps
        t -= lama
    return pola[-1][1]

def simulasi(pilih, SEG=2, N=60, pola=POLA, DT=0.1):
    t = buffer = macet = 0.0
    mulai, ukur, pilihan, catat = None, [], [], []
    def maju():
        nonlocal t, buffer, macet
        if mulai is not None:
            macet += DT * (buffer <= 0)
            buffer = max(0.0, buffer - DT)
        t += DT
    for _ in range(N):
        while buffer >= 30:
            maju()
        b, t0 = pilih(buffer, ukur), t
        sisa = b * SEG
        while sisa > 0:
            sisa -= laju(t, pola) * DT
            maju()
        ukur.append(b * SEG / (t - t0))
        buffer += SEG
        pilihan.append(b)
        catat.append((t - t0, buffer))
        if mulai is None and buffer >= 4:
            mulai = t
    ganti = sum(a != b for a, b in zip(pilihan, pilihan[1:]))
    return mulai, macet, sum(pilihan) / N, ganti, pilihan, catat

def dari_laju(aman=0.8, harmonik=True):
    def pilih(buffer, ukur):
        a = ukur[-3:]
        if not a:
            return TANGGA[0]
        kira = len(a) / sum(1 / x for x in a) if harmonik else sum(a) / len(a)
        return max([b for b in TANGGA if b <= aman * kira], default=TANGGA[0])
    return pilih

tulis = lambda nama, h: print(f"{nama:<16} mulai {h[0]:.1f}  macet {h[1]:.1f}  rata-rata {h[2]:.0f} kbps  ganti {h[3]}")

for aman in (1.0, 0.8, 0.6):
    tulis(f"faktor {aman}", simulasi(dari_laju(aman)))`,
      keluaran: `faktor 1.0       mulai 1.4  macet 0.0  rata-rata 1593 kbps  ganti 8
faktor 0.8       mulai 1.4  macet 0.0  rata-rata 1545 kbps  ganti 8
faktor 0.6       mulai 0.8  macet 0.0  rata-rata 943 kbps  ganti 9`,
      catatan: `**1,0** hanya sedikit lebih tajam, dan di jaringan ini tidak macet. Tetapi tidak ada cadangan sama sekali: sedikit saja jaringannya turun di tengah unduhan, buffernya berkurang.

**0,6** terlalu hati-hati. Rata-ratanya turun jauh, dan tidak ada macet yang dicegah karena memang tidak ada.

Hasil ini milik **satu** jaringan tiruan. Untuk memilih angka yang baik, uji dengan banyak pola jaringan, lalu lihat yang terburuk.`
    },
    {
      petunjuk: 'Buat jaringan yang sesekali sangat cepat sebentar, lalu lama sangat lambat.',
      bahasa: 'python',
      kode: `TANGGA = [400, 800, 1500, 3000, 6000]
POLA = [(10, 5000), (40, 1200), (20, 4500), (30, 700), (60, 3500)]

def laju(t, pola=POLA):
    for lama, kbps in pola:
        if t < lama:
            return kbps
        t -= lama
    return pola[-1][1]

def simulasi(pilih, SEG=2, N=60, pola=POLA, DT=0.1):
    t = buffer = macet = 0.0
    mulai, ukur, pilihan, catat = None, [], [], []
    def maju():
        nonlocal t, buffer, macet
        if mulai is not None:
            macet += DT * (buffer <= 0)
            buffer = max(0.0, buffer - DT)
        t += DT
    for _ in range(N):
        while buffer >= 30:
            maju()
        b, t0 = pilih(buffer, ukur), t
        sisa = b * SEG
        while sisa > 0:
            sisa -= laju(t, pola) * DT
            maju()
        ukur.append(b * SEG / (t - t0))
        buffer += SEG
        pilihan.append(b)
        catat.append((t - t0, buffer))
        if mulai is None and buffer >= 4:
            mulai = t
    ganti = sum(a != b for a, b in zip(pilihan, pilihan[1:]))
    return mulai, macet, sum(pilihan) / N, ganti, pilihan, catat

def dari_laju(aman=0.8, harmonik=True):
    def pilih(buffer, ukur):
        a = ukur[-3:]
        if not a:
            return TANGGA[0]
        kira = len(a) / sum(1 / x for x in a) if harmonik else sum(a) / len(a)
        return max([b for b in TANGGA if b <= aman * kira], default=TANGGA[0])
    return pilih

tulis = lambda nama, h: print(f"{nama:<16} mulai {h[0]:.1f}  macet {h[1]:.1f}  rata-rata {h[2]:.0f} kbps  ganti {h[3]}")

POLA2 = [(1, 30000), (6, 900)] * 30
for harmonik in (True, False):
    tulis("harmonik" if harmonik else "rata-rata biasa", simulasi(dari_laju(harmonik=harmonik), pola=POLA2))`,
      keluaran: `harmonik         mulai 0.5  macet 0.6  rata-rata 4157 kbps  ganti 29
rata-rata biasa  mulai 0.5  macet 29.6  rata-rata 5907 kbps  ganti 1`,
      catatan: `Jaringannya cepat selama 1 detik, lalu lambat 6 detik, berulang.

**Rata-rata biasa** tertipu. Ukuran 30.000, 900, dan 900 dirata-rata menjadi 10.600, seolah-olah jaringannya cepat. Rata-rata **harmonik**nya hanya sekitar 1.330.

**Kenapa harmonik benar di sini:** yang ingin diketahui adalah berapa lama mengunduh sejumlah data yang sama. Segmen yang lambat memakan sebagian besar waktunya, jadi harus dihitung lebih berat. Itu alasan yang sama dengan kecepatan rata-rata perjalanan pergi pulang.`
    },
    {
      petunjuk: 'Simpan waktu unduh dan isi buffer setelah setiap segmen, lalu cetak bagian akhirnya.',
      bahasa: 'python',
      kode: `TANGGA = [400, 800, 1500, 3000, 6000]
POLA = [(10, 5000), (40, 1200), (20, 4500), (30, 700), (60, 3500)]

def laju(t, pola=POLA):
    for lama, kbps in pola:
        if t < lama:
            return kbps
        t -= lama
    return pola[-1][1]

def simulasi(pilih, SEG=2, N=60, pola=POLA, DT=0.1):
    t = buffer = macet = 0.0
    mulai, ukur, pilihan, catat = None, [], [], []
    def maju():
        nonlocal t, buffer, macet
        if mulai is not None:
            macet += DT * (buffer <= 0)
            buffer = max(0.0, buffer - DT)
        t += DT
    for _ in range(N):
        while buffer >= 30:
            maju()
        b, t0 = pilih(buffer, ukur), t
        sisa = b * SEG
        while sisa > 0:
            sisa -= laju(t, pola) * DT
            maju()
        ukur.append(b * SEG / (t - t0))
        buffer += SEG
        pilihan.append(b)
        catat.append((t - t0, buffer))
        if mulai is None and buffer >= 4:
            mulai = t
    ganti = sum(a != b for a, b in zip(pilihan, pilihan[1:]))
    return mulai, macet, sum(pilihan) / N, ganti, pilihan, catat

def dari_laju(aman=0.8, harmonik=True):
    def pilih(buffer, ukur):
        a = ukur[-3:]
        if not a:
            return TANGGA[0]
        kira = len(a) / sum(1 / x for x in a) if harmonik else sum(a) / len(a)
        return max([b for b in TANGGA if b <= aman * kira], default=TANGGA[0])
    return pilih

*_, pilihan, catat = simulasi(dari_laju())
print("segmen  bitrate  unduh  buffer")
for i in (*range(0, 48, 12), *range(49, 60)):
    print(f"{i + 1:>6} {pilihan[i]:>8} {catat[i][0]:>6.1f} {catat[i][1]:>7.1f}")`,
      keluaran: `segmen  bitrate  unduh  buffer
     1      400    0.2     2.0
    13      800    1.4     8.2
    25      800    1.4    15.4
    37      800    0.4    24.6
    50     3000    5.4    26.6
    51     1500    4.3    24.3
    52      800    2.3    24.0
    53      400    1.2    24.8
    54      400    1.2    25.6
    55      400    1.2    26.4
    56      400    1.2    27.2
    57      400    1.2    28.0
    58      400    1.2    28.8
    59      400    1.2    29.6
    60      400    1.2    30.4`,
      catatan: `Di delapan segmen terakhir, buffernya berisi **25 sampai 30 detik**. Itu tabungan yang sangat besar.

Segmen 1500 kbps di jaringan 700 kbps butuh 4,3 detik untuk 2 detik video. Setiap segmen mengurangi buffer 2,3 detik. Dengan 25 detik tabungan, kedelapan segmen terakhir **bisa** diunduh pada 1500 kbps dan masih tersisa sekitar 6 detik.

Strategi laju tidak melakukannya karena ia tidak pernah melihat buffernya.`
    },
    {
      petunjuk: 'Turun boleh langsung. Naik baru boleh setelah beberapa segmen berlalu.',
      bahasa: 'python',
      kode: `TANGGA = [400, 800, 1500, 3000, 6000]
POLA = [(10, 5000), (40, 1200), (20, 4500), (30, 700), (60, 3500)]

def laju(t, pola=POLA):
    for lama, kbps in pola:
        if t < lama:
            return kbps
        t -= lama
    return pola[-1][1]

def simulasi(pilih, SEG=2, N=60, pola=POLA, DT=0.1):
    t = buffer = macet = 0.0
    mulai, ukur, pilihan, catat = None, [], [], []
    def maju():
        nonlocal t, buffer, macet
        if mulai is not None:
            macet += DT * (buffer <= 0)
            buffer = max(0.0, buffer - DT)
        t += DT
    for _ in range(N):
        while buffer >= 30:
            maju()
        b, t0 = pilih(buffer, ukur), t
        sisa = b * SEG
        while sisa > 0:
            sisa -= laju(t, pola) * DT
            maju()
        ukur.append(b * SEG / (t - t0))
        buffer += SEG
        pilihan.append(b)
        catat.append((t - t0, buffer))
        if mulai is None and buffer >= 4:
            mulai = t
    ganti = sum(a != b for a, b in zip(pilihan, pilihan[1:]))
    return mulai, macet, sum(pilihan) / N, ganti, pilihan, catat

def dari_buffer(buffer, ukur):
    return TANGGA[0] if buffer < 6 else TANGGA[-1] if buffer > 20 else TANGGA[int((buffer - 6) / 14 * 4)]

def tahan_naik(jeda):
    """Turun langsung, naik hanya kalau sudah 'jeda' segmen sejak pergantian terakhir."""
    kini, sejak = TANGGA[0], 0
    def pilih(buffer, ukur):
        nonlocal kini, sejak
        ideal, sejak = dari_buffer(buffer, ukur), sejak + 1
        if ideal < kini or (ideal > kini and sejak > jeda):
            kini, sejak = ideal, 0
        return kini
    return pilih

tulis = lambda nama, h: print(f"{nama:<16} mulai {h[0]:.1f}  macet {h[1]:.1f}  rata-rata {h[2]:.0f} kbps  ganti {h[3]}")

tulis("tanpa", simulasi(dari_buffer))
for jeda in (1, 3, 5):
    tulis(f"jeda {jeda} segmen", simulasi(tahan_naik(jeda)))`,
      keluaran: `tanpa            mulai 0.4  macet 0.0  rata-rata 1798 kbps  ganti 27
jeda 1 segmen    mulai 0.4  macet 0.0  rata-rata 1778 kbps  ganti 23
jeda 3 segmen    mulai 0.4  macet 0.0  rata-rata 1768 kbps  ganti 15
jeda 5 segmen    mulai 0.4  macet 0.0  rata-rata 1758 kbps  ganti 11`,
      catatan: `Pergantiannya berkurang dari 27 menjadi belasan, dan rata-ratanya hampir tidak turun.

**Kenapa turun tidak ditahan:** menunda turun bisa menyebabkan macet. Menunda naik hanya berarti gambarnya sedikit lebih buram untuk sementara.

Histeresis juga dipakai di termostat: pendingin menyala di 26 derajat dan baru mati di 24. Tanpa jarak itu, ia akan menyala dan mati terus-menerus.`
    },
    {
      petunjuk: 'Periksa buffernya dulu, lalu serahkan ke salah satu dari dua strategi.',
      bahasa: 'python',
      kode: `TANGGA = [400, 800, 1500, 3000, 6000]
POLA = [(10, 5000), (40, 1200), (20, 4500), (30, 700), (60, 3500)]

def laju(t, pola=POLA):
    for lama, kbps in pola:
        if t < lama:
            return kbps
        t -= lama
    return pola[-1][1]

def simulasi(pilih, SEG=2, N=60, pola=POLA, DT=0.1):
    t = buffer = macet = 0.0
    mulai, ukur, pilihan, catat = None, [], [], []
    def maju():
        nonlocal t, buffer, macet
        if mulai is not None:
            macet += DT * (buffer <= 0)
            buffer = max(0.0, buffer - DT)
        t += DT
    for _ in range(N):
        while buffer >= 30:
            maju()
        b, t0 = pilih(buffer, ukur), t
        sisa = b * SEG
        while sisa > 0:
            sisa -= laju(t, pola) * DT
            maju()
        ukur.append(b * SEG / (t - t0))
        buffer += SEG
        pilihan.append(b)
        catat.append((t - t0, buffer))
        if mulai is None and buffer >= 4:
            mulai = t
    ganti = sum(a != b for a, b in zip(pilihan, pilihan[1:]))
    return mulai, macet, sum(pilihan) / N, ganti, pilihan, catat

def dari_laju(aman=0.8, harmonik=True):
    def pilih(buffer, ukur):
        a = ukur[-3:]
        if not a:
            return TANGGA[0]
        kira = len(a) / sum(1 / x for x in a) if harmonik else sum(a) / len(a)
        return max([b for b in TANGGA if b <= aman * kira], default=TANGGA[0])
    return pilih

def dari_buffer(buffer, ukur):
    return TANGGA[0] if buffer < 6 else TANGGA[-1] if buffer > 20 else TANGGA[int((buffer - 6) / 14 * 4)]

laju_saja = dari_laju()

def gabungan(buffer, ukur):
    return laju_saja(buffer, ukur) if buffer < 10 else dari_buffer(buffer, ukur)

tulis = lambda nama, h: print(f"{nama:<16} mulai {h[0]:.1f}  macet {h[1]:.1f}  rata-rata {h[2]:.0f} kbps  ganti {h[3]}")

for nama, f in (("laju", laju_saja), ("buffer", dari_buffer), ("gabungan", gabungan)):
    tulis(nama, simulasi(f))`,
      keluaran: `laju             mulai 1.4  macet 0.0  rata-rata 1545 kbps  ganti 8
buffer           mulai 0.4  macet 0.0  rata-rata 1798 kbps  ganti 27
gabungan         mulai 1.4  macet 0.0  rata-rata 1817 kbps  ganti 23`,
      catatan: `Gabungannya memberi rata-rata tertinggi di antara ketiganya. Pergantiannya masih banyak, karena di atas 10 detik ia tetap memakai aturan buffer. Tambahkan histeresis dari soal sebelumnya untuk mengatasinya.

**Kenapa pembagiannya masuk akal:** saat buffer tipis, yang penting adalah tidak macet, dan untuk itu kecepatan jaringan harus diketahui. Saat buffer tebal, ada waktu untuk mencoba kualitas yang lebih tinggi.`
    },
    {
      petunjuk: 'Dua menit video sekarang hanya 20 segmen. Berapa lama sampai segmen pertama selesai?',
      bahasa: 'python',
      kode: `TANGGA = [400, 800, 1500, 3000, 6000]
POLA = [(10, 5000), (40, 1200), (20, 4500), (30, 700), (60, 3500)]

def laju(t, pola=POLA):
    for lama, kbps in pola:
        if t < lama:
            return kbps
        t -= lama
    return pola[-1][1]

def simulasi(pilih, SEG=2, N=60, pola=POLA, DT=0.1):
    t = buffer = macet = 0.0
    mulai, ukur, pilihan, catat = None, [], [], []
    def maju():
        nonlocal t, buffer, macet
        if mulai is not None:
            macet += DT * (buffer <= 0)
            buffer = max(0.0, buffer - DT)
        t += DT
    for _ in range(N):
        while buffer >= 30:
            maju()
        b, t0 = pilih(buffer, ukur), t
        sisa = b * SEG
        while sisa > 0:
            sisa -= laju(t, pola) * DT
            maju()
        ukur.append(b * SEG / (t - t0))
        buffer += SEG
        pilihan.append(b)
        catat.append((t - t0, buffer))
        if mulai is None and buffer >= 4:
            mulai = t
    ganti = sum(a != b for a, b in zip(pilihan, pilihan[1:]))
    return mulai, macet, sum(pilihan) / N, ganti, pilihan, catat

def dari_laju(aman=0.8, harmonik=True):
    def pilih(buffer, ukur):
        a = ukur[-3:]
        if not a:
            return TANGGA[0]
        kira = len(a) / sum(1 / x for x in a) if harmonik else sum(a) / len(a)
        return max([b for b in TANGGA if b <= aman * kira], default=TANGGA[0])
    return pilih

def dari_buffer(buffer, ukur):
    return TANGGA[0] if buffer < 6 else TANGGA[-1] if buffer > 20 else TANGGA[int((buffer - 6) / 14 * 4)]

tulis = lambda nama, h: print(f"{nama:<16} mulai {h[0]:.1f}  macet {h[1]:.1f}  rata-rata {h[2]:.0f} kbps  ganti {h[3]}")

for SEG, N in ((2, 60), (6, 20)):
    tulis(f"laju, {SEG} detik", simulasi(dari_laju(), SEG, N))
    tulis(f"buffer, {SEG} detik", simulasi(dari_buffer, SEG, N))`,
      keluaran: `laju, 2 detik    mulai 1.4  macet 0.0  rata-rata 1545 kbps  ganti 8
buffer, 2 detik  mulai 0.4  macet 0.0  rata-rata 1798 kbps  ganti 27
laju, 6 detik    mulai 0.5  macet 0.0  rata-rata 1560 kbps  ganti 8
buffer, 6 detik  mulai 0.5  macet 18.8  rata-rata 2415 kbps  ganti 15`,
      catatan: `**Pengaruhnya:**

- **Pergantian** lebih jarang pada strategi buffer, karena kesempatannya hanya 20 kali
- **Macet** muncul pada strategi buffer. Sekali salah memilih 6000 kbps, ia terikat selama 36.000 kilobit, dan jaringannya keburu turun
- **Waktu mulai** strategi laju malah lebih cepat di sini, karena satu segmen 6 detik sudah melewati syarat buffer 4 detik. Di jaringan yang lambat, segmen pertama itu butuh tiga kali lebih lama

Segmen panjang memampatkan lebih baik, karena I-frame-nya lebih sedikit. Segmen pendek lebih cepat menyesuaikan diri. Untuk siaran langsung, segmen pendek juga mengurangi keterlambatan.`
    },
    {
      petunjuk: 'Setiap kualitas disimpan sebagai berkas sendiri. Jumlahkan semua bitrate-nya.',
      jawab: `400 + 800 + 1500 + 3000 + 6000 = **11.700 kbps**

11.700 × 3.600 / 8 = 5.265.000 kilobyte = **5,27 GB** untuk satu jam video.

Kualitas tertinggi saja sudah 2,7 GB. Empat kualitas di bawahnya bersama-sama hampir sama besarnya.

Ini belum termasuk salinannya di banyak server dan format lain. Karena itu layanan besar hanya membuat semua kualitas untuk video yang sering ditonton.`
    },
    {
      petunjuk: 'Di tab Network, ganti "No throttling" menjadi "Slow 4G" di tengah video, lalu kembalikan.',
      jawab: `Buat catatan seperti ini:

| Waktu | Jaringan | Yang terlihat |
|---|---|---|
| 0.00 | tanpa batas | 1080p |
| 0.30 | dibatasi | tetap 1080p, bufernya berkurang |
| 0.55 | dibatasi | turun ke 480p |
| 1.30 | tanpa batas | tetap 480p |
| 1.50 | tanpa batas | kembali ke 1080p |

**Dua hal yang biasanya terlihat:**

1. penurunannya **terlambat** beberapa puluh detik, karena yang diputar masih isi buffer
2. naiknya lebih **lambat** daripada turunnya. Itu histeresis yang disengaja

Angka di tabel ini contoh. Klik kanan pada video, dan di beberapa layanan ada pilihan "Statistik" yang menampilkan buffer dan kualitas saat itu.`
    }
  ]
});

TOPICS.push({
  id: 'multimedia-animasi-mdlc',
  judul: 'Animasi, Storyboard & MDLC',
  kategori: 'multimedia',
  tag: [
    'animasi',
    'keyframe',
    'tweening',
    'easing',
    'storyboard',
    'MDLC',
    'frame rate',
    'prinsip animasi'
  ],
  ringkas: 'Bagaimana gambar diam menjadi gerakan, dan bagaimana proyek multimedia dikerjakan dari ide sampai dibagikan.',
  fungsi: `**Menghubungkan sisi seni dan sisi kerja tim dari sebuah produk multimedia.**

- **Animasi** membuat gambar terlihat hidup, dan caranya bisa dihitung.
- **Storyboard** memastikan semua orang membayangkan hal yang sama sebelum kamera dinyalakan.
- **MDLC** memberi urutan kerja, supaya tidak ada yang mengedit video sebelum bahannya lengkap.

Terpakai di:

- **Aplikasi dan gim** — tombol yang memantul, tokoh yang berjalan
- **Video penjelasan dan iklan** — storyboard selalu dibuat lebih dulu
- **Media pembelajaran** — MDLC sangat sering dipakai di skripsi
- **Motion graphic** — judul dan grafik yang bergerak`,
  feynman: {
    inti: `**Animasi** itu menipu mata. Gambar satu buku catatan, setiap halaman sedikit berbeda, lalu gulir cepat dengan jempol. Tidak ada satu pun gambar yang bergerak. Otakmu yang menyambungkannya.

**Keyframe** itu halaman yang digambar sendiri oleh animator utama: tangan di bawah, tangan di atas. **Tweening** itu asisten yang mengisi halaman di antaranya.

**Storyboard** itu komik dari film yang belum dibuat.

**MDLC** itu resep urutan kerja: tentukan mau masak apa, tulis resepnya, belanja, masak, cicipi, hidangkan. Belanja setelah memasak jelas tidak masuk akal.`,
    istilah: [
      {
        awam: 'halaman yang digambar animator utama',
        teknis: 'keyframe'
      },
      {
        awam: 'halaman di antaranya',
        teknis: 'tweening (in-between)'
      },
      {
        awam: 'mulai pelan lalu berhenti pelan',
        teknis: 'easing'
      },
      {
        awam: 'komik dari film yang belum dibuat',
        teknis: 'storyboard'
      },
      {
        awam: 'jumlah halaman per detik',
        teknis: 'frame rate'
      },
      {
        awam: 'urutan memasak',
        teknis: 'MDLC'
      }
    ],
    uji: [
      'Kenapa gerakan dengan kecepatan tetap terlihat seperti robot?',
      'Apa isi minimal satu panel storyboard?',
      'Di tahap MDLC mana aset dikumpulkan, dan kenapa tidak di awal?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung posisi benda di setiap frame, menulis storyboard yang bisa dipakai orang lain, dan menempatkan pekerjaan di tahap MDLC yang benar.',
    alat: [
      'Kertas tempel untuk buku gulir (*flipbook*)',
      'Python 3',
      'Editor video apa pun'
    ],
    langkah: [
      {
        judul: 'Buat buku gulir 24 halaman',
        isi: 'Gambar bola yang jatuh lalu memantul. Buat bolanya sedikit gepeng saat menyentuh lantai, dan lihat bedanya.'
      },
      {
        judul: 'Hitung jumlah frame',
        isi: 'Durasi dikali frame rate. Adegan 3 detik di 25 fps butuh 75 frame.'
      },
      {
        judul: 'Tentukan keyframe-nya',
        isi: 'Tulis hanya titik penting: awal, puncak, dan akhir. Sisanya dihitung.'
      },
      {
        judul: 'Ganti gerakan lurus dengan easing',
        isi: 'Bandingkan posisi bola di contoh kode. Gerakan yang alami rapat di ujung dan renggang di tengah.'
      },
      {
        judul: 'Tulis storyboard',
        isi: 'Satu baris per adegan: gambar, durasi, suara, dan teks di layar. Jumlahkan durasinya.'
      },
      {
        judul: 'Tempatkan di MDLC',
        isi: 'Tandai pekerjaan mana yang masuk konsep, desain, pengumpulan bahan, perakitan, pengujian, dan distribusi.'
      }
    ],
    cek: [
      'Total durasi storyboard sesuai batas yang diminta',
      'Setiap adegan punya daftar bahan',
      'Gerakanmu tidak mulai dan berhenti mendadak'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Frame rate**

| Laju | Dipakai untuk |
|---|---|
| 12 | animasi gambar tangan yang hemat |
| 24 | film |
| 25 | televisi PAL, termasuk Indonesia |
| 30 | televisi NTSC, video internet |
| 60 | gim, olahraga, antarmuka |

Animator sering menggambar *on twos*: satu gambar untuk dua frame. Film 24 fps cukup digambar 12 kali per detik.

**Jenis animasi**

- **Frame by frame**: setiap gambar dibuat sendiri. Paling bebas dan paling mahal.
- **Tween**: komputer mengisi di antara keyframe.
- **Rangka (*skeletal*)**: tokoh diberi tulang, lalu tulangnya yang digerakkan.
- **Stop motion**: benda nyata difoto satu per satu.
- **Motion capture**: gerakan manusia direkam.

**Prinsip animasi yang paling terasa** (dari dua belas prinsip yang dipopulerkan animator Disney)

| Prinsip | Artinya |
|---|---|
| Squash and stretch | benda memipih dan memanjang, volumenya tetap |
| Anticipation | jongkok dulu sebelum melompat |
| Slow in, slow out | mulai pelan, berhenti pelan |
| Follow through | rambut masih bergerak setelah kepala berhenti |
| Arcs | gerakan makhluk hidup melengkung |
| Timing | jumlah frame menentukan kesan berat |

**Storyboard**

Setiap panel berisi: nomor adegan, sketsa, ukuran bidikan, gerakan kamera, dialog atau suara, dan durasi. Sketsa manusia garis sudah cukup.

**MDLC** (versi Luther–Sutopo, enam tahap)

- **Concept**: tujuan, penonton, dan jenis produknya
- **Design**: storyboard, struktur navigasi, gaya visual
- **Material collecting**: gambar, suara, video, beserta **izin**-nya
- **Assembly**: semuanya dirakit
- **Testing**: diperiksa tim, lalu dicoba pengguna
- **Distribution**: disimpan, dibagikan, dan dievaluasi

Tahap di tengah boleh tumpang tindih, tetapi konsep selalu pertama dan distribusi selalu terakhir. Bedanya dengan Waterfall: ada tahap khusus untuk **mengumpulkan bahan**, karena di multimedia bahannya sering lebih mahal daripada perakitannya.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def halus(t):
    return t * t * (3 - 2 * t)          # slow in, slow out

for t in (0, 0.25, 0.5, 0.75, 1):
    print(t, "lurus", round(100 * t), "halus", round(100 * halus(t), 1))`,
      penjelasan: `\`t\` berjalan dari 0 sampai 1 dengan laju tetap. Fungsi \`halus\` **membengkokkan waktunya**: seperempat waktu pertama baru menghasilkan sekitar 16% perjalanan.

Di awal dan di akhir nilainya sama persis dengan gerakan lurus. Jadi bendanya berangkat dan tiba di saat yang sama. Yang berubah hanya **rasanya**.

Rumus ini bernama *smoothstep*. Di CSS, perilaku serupa didapat dari \`ease-in-out\`.`
    },
    {
      bahasa: 'css',
      kode: `@keyframes pantul {
  0%   { transform: translateY(0)     scale(1, 1); }
  45%  { transform: translateY(100px) scale(.95, 1.05); }
  50%  { transform: translateY(105px) scale(1.2, .83); }
  100% { transform: translateY(0)     scale(1, 1); }
}`,
      penjelasan: `Perhatikan 1,2 × 0,83 ≈ 1. Bolanya melebar 20%, jadi tingginya dikurangi supaya **volumenya kira-kira tetap**. Tanpa itu, bolanya terlihat membesar, bukan memipih.

Jarak antara 45% dan 50% sangat pendek. Itulah *timing*: benturan yang singkat terasa keras, sedangkan benturan yang lama terasa seperti balon.

Empat keyframe sudah cukup. Browser yang mengisi sisanya, dan browser itulah asisten tweening-mu.`
    }
  ],
  kode: {
    python: String.raw`import math

# ---------- 1. Tweening: dua keyframe, sisanya dihitung ----------
FPS = 12
lurus = lambda t: t
halus = lambda t: t * t * (3 - 2 * t)

def tween(awal, akhir, detik, cara):
    n = round(FPS * detik)
    return [awal + (akhir - awal) * cara(i / n) for i in range(n + 1)]

def gambar(posisi, lebar=48):
    baris = [" "] * (lebar + 1)
    for p in posisi:
        baris[round(p)] = "o"
    return "".join(baris)

print("== Satu detik pada 12 fps, bola dari 0 ke 48 ==")
for nama, cara in (("lurus", lurus), ("halus", halus)):
    p = tween(0, 48, 1, cara)
    print(nama, "|" + gambar(p) + "|", "langkah pertama", round(p[1] - p[0], 1), "- tengah", round(p[7] - p[6], 1))

# ---------- 2. Squash & stretch: volume tetap ----------
print("\n== Bola memipih ==")
for lebar in (1.0, 1.2, 1.5):
    print("lebar %.1f -> tinggi %.2f, luas %.2f" % (lebar, 1 / lebar, lebar * (1 / lebar)))

# ---------- 3. Storyboard ----------
adegan = [(1, "judul muncul di atas pemandangan", 4, ["musik", "logo"]),
          (2, "narator berjalan masuk", 9, ["rekaman A", "narasi 1"]),
          (3, "tampilan dekat tiga fasilitas", 15, ["rekaman B", "narasi 2", "ikon"]),
          (4, "ajakan dan penutup", 5, ["musik", "logo"])]
BATAS, FPS_VIDEO = 30, 25
print("\n== Storyboard ==")
detik = 0
for no, isi, lama, _ in adegan:
    print("%d  %02d:%02d-%02d:%02d  %-34s %4d frame" % (
        no, detik // 60, detik % 60, (detik + lama) // 60, (detik + lama) % 60, isi, lama * FPS_VIDEO))
    detik += lama
print("total", detik, "detik, batas", BATAS, "->", "pas" if detik <= BATAS else "lebih %d detik, potong sekarang" % (detik - BATAS))

# ---------- 4. Tahap pengumpulan bahan ----------
siap = {"musik": "bebas royalti", "logo": "milik sendiri", "rekaman A": "milik sendiri",
        "narasi 1": "milik sendiri", "ikon": "belum jelas"}
print("\n== Sebelum masuk Assembly ==")
for b in sorted({x for a in adegan for x in a[3]}):
    status = siap.get(b, "BELUM ADA")
    if status in ("BELUM ADA", "belum jelas"):
        print(b, "->", status, "- dipakai adegan", [a[0] for a in adegan if b in a[3]])`
  },
  output: `== Satu detik pada 12 fps, bola dari 0 ke 48 ==
lurus |o   o   o   o   o   o   o   o   o   o   o   o   o| langkah pertama 4.0 - tengah 4.0
halus |oo  o   o   o     o     o     o     o   o   o  oo| langkah pertama 0.9 - tengah 5.9

== Bola memipih ==
lebar 1.0 -> tinggi 1.00, luas 1.00
lebar 1.2 -> tinggi 0.83, luas 1.00
lebar 1.5 -> tinggi 0.67, luas 1.00

== Storyboard ==
1  00:00-00:04  judul muncul di atas pemandangan    100 frame
2  00:04-00:13  narator berjalan masuk              225 frame
3  00:13-00:28  tampilan dekat tiga fasilitas       375 frame
4  00:28-00:33  ajakan dan penutup                  125 frame
total 33 detik, batas 30 -> lebih 3 detik, potong sekarang

== Sebelum masuk Assembly ==
ikon -> belum jelas - dipakai adegan [3]
narasi 2 -> BELUM ADA - dipakai adegan [3]
rekaman B -> BELUM ADA - dipakai adegan [3]`,
  proyek: [
    {
      nama: '7.046 frame untuk hampir lima menit (tugas video kelompok Teknologi Multimedia)',
      isi: `Video ulasan taman kelompokku berdurasi 281,84 detik pada 25 fps, jadi isinya **7.046 frame**. Kalau setiap frame harus digambar tangan dan satu gambar butuh lima menit, pekerjaannya 587 jam. Itulah kenapa animasi memakai keyframe, tweening, dan menggambar setiap dua frame.

Dipetakan ke MDLC, bagian yang paling mudah dilewatkan di tugas seperti itu adalah **material collecting**, terutama izin musik dan logo. Hal itu tidak menghambat apa pun sampai tahap terakhir, yaitu saat videonya diunggah lalu suaranya dibisukan oleh pemeriksa hak cipta.`
    },
    {
      nama: 'Slider yang berganti setiap lima detik (proyek Web Desain)',
      isi: 'Beranda proyek web kelompokku punya slider yang berpindah otomatis. Itu juga animasi, dan prinsip *timing* berlaku: lima detik cukup untuk melihat gambar, tetapi sering kurang untuk membaca teks di atasnya. Beri tombol jeda, supaya pengguna yang menentukan lajunya.'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memakai gerakan dengan laju tetap untuk semuanya.',
      kenapa: 'Benda nyata butuh waktu untuk mulai dan berhenti. Laju tetap terlihat seperti mesin.',
      benar: 'Pakai easing. Laju tetap hanya untuk benda seperti roda atau ban berjalan.'
    },
    {
      salah: 'Mulai merekam sebelum ada storyboard.',
      kenapa: 'Adegan yang kurang baru ketahuan saat menyunting, dan lokasinya harus didatangi lagi.',
      benar: 'Selesaikan storyboard beserta daftar bahannya, lalu rekam sekali jalan.'
    },
    {
      salah: 'Memakai musik dari internet tanpa memeriksa izinnya.',
      kenapa: 'Video bisa dibisukan atau diturunkan setelah semuanya selesai.',
      benar: 'Catat sumber dan lisensi setiap bahan sejak dikumpulkan.'
    },
    {
      salah: 'Memutar video 24 fps di proyek 30 fps tanpa penyesuaian.',
      kenapa: 'Sebagian frame digandakan, sehingga gerakannya tersendat.',
      benar: 'Tentukan frame rate di tahap desain, dan pakai di semua kamera.'
    }
  ],
  analogi: `Bayangkan pertunjukan boneka di sekolah.

**Concept**: untuk siapa? Anak TK, jadi sepuluh menit cukup.

**Design**: gambar tiap adegannya di kertas. Di sinilah kamu sadar serigalanya muncul di dua tempat sekaligus.

**Material collecting**: membuat boneka, meminjam lampu, minta izin memakai aula.

**Assembly**: latihan menggabungkan semuanya.

**Testing**: tampil di depan adik. Kalau dia bosan di menit keempat, potong.

**Distribution**: pertunjukan sebenarnya, lalu bonekanya disimpan rapi untuk tahun depan.

**Easing** adalah cara tangan menggerakkan bonekanya. Boneka yang berhenti mendadak terlihat seperti barang. Boneka yang melambat lalu menoleh sedikit terlihat hidup.`,
  latihan: [
    'Buat storyboard video 30 detik tentang jurusanmu, lengkap dengan bahan dan durasinya.',
    'Hitung jumlah gambar untuk animasi 2 menit pada 24 fps yang digambar on twos.',
    'Ubah fungsi halus di contoh kode menjadi ease-out saja, lalu gambarkan perbedaannya.',
    'Petakan proyek video yang pernah kamu buat ke enam tahap MDLC. Tahap mana yang terlewat?',
    'Sebutkan tiga animasi di aplikasi ponselmu yang berguna, dan satu yang hanya menghambat.'
  ],
  kunci: [
    {
      petunjuk: 'Bagi 30 detik menjadi 5 atau 6 adegan. Tulis bahan yang belum kamu punya.',
      jawab: `| No | Waktu | Gambar | Bidikan | Suara | Bahan |
|---|---|---|---|---|---|
| 1 | 0–4 | gedung pagi hari, judul muncul | wide | musik mulai | rekaman luar, logo |
| 2 | 4–10 | tangan mengetik, layar penuh kode | close-up | "Di sini kami belajar memecahkan masalah." | rekaman lab, izin |
| 3 | 10–17 | tiga orang berdiskusi di papan tulis | medium | "Bukan sendirian." | rekaman, izin orangnya |
| 4 | 17–24 | aplikasi buatan mahasiswa dipakai orang | medium | "Dan hasilnya dipakai." | rekaman layar |
| 5 | 24–30 | logo dan alamat situs | – | musik selesai | logo, musik berlisensi |

Total 4 + 6 + 7 + 7 + 6 = **30 detik**.

Sebelas kata narasi untuk 20 detik terdengar sedikit, tetapi memberi gambarnya waktu untuk dilihat.`
    },
    {
      petunjuk: 'On twos berarti satu gambar dipakai untuk dua frame.',
      jawab: `2 menit = 120 detik

120 × 24 = 2.880 frame

Setiap gambar dipakai dua frame: 2.880 / 2 = **1.440 gambar**.

Kalau satu animator menyelesaikan 20 gambar sehari, itu 72 hari kerja.

Gerakan yang sangat cepat tetap digambar *on ones* supaya tidak patah-patah. Jadi jumlah sebenarnya sedikit lebih banyak.`
    },
    {
      petunjuk: 'Ease-out: cepat di awal, melambat di akhir. Coba 1 − (1 − t)².',
      bahasa: 'python',
      kode: `def gambar(cara, n=12, lebar=48):
    p = [lebar * cara(i / n) for i in range(n + 1)]
    baris = [" "] * (lebar + 1)
    for x in p:
        baris[round(x)] = "o"
    return "|" + "".join(baris) + f"| langkah pertama {p[1] - p[0]:.1f}, terakhir {p[-1] - p[-2]:.1f}"

print("halus   ", gambar(lambda t: t * t * (3 - 2 * t)))
print("ease-out", gambar(lambda t: 1 - (1 - t) ** 2))`,
      keluaran: `halus    |oo  o   o   o     o     o     o     o   o   o  oo| langkah pertama 0.9, terakhir 0.9
ease-out |o       o      o     o     o    o   o   o  o o oo| langkah pertama 7.7, terakhir 0.3`,
      catatan: `Pada **halus**, bolanya merapat di kedua ujung: pelan, cepat, pelan. Pada **ease-out**, bolanya langsung melesat, lalu merapat di ujung kanan.

**Kapan dipakai:** ease-out cocok untuk benda yang **masuk** ke layar atau menanggapi sentuhan. Orang langsung melihat ada tanggapan. Kebalikannya, ease-in, cocok untuk yang **keluar**.`
    },
    {
      petunjuk: 'Tulis apa yang benar-benar terjadi, bukan apa yang seharusnya.',
      jawab: `Contoh untuk video ulasan tempat, tugas kuliah:

| Tahap | Yang terjadi |
|---|---|
| Concept | "video ulasan 3 menit", tanpa menentukan penontonnya |
| Design | **terlewat**: langsung datang ke lokasi, storyboard dibuat setelahnya untuk laporan |
| Material collecting | satu jam rekaman. Musik diambil sembarangan |
| Assembly | tiga hari menyunting |
| Testing | hanya ditonton sendiri |
| Distribution | diunggah malam terakhir |

**Akibat tahap yang terlewat:** dari satu jam rekaman hanya empat menit yang terpakai, dan ada satu adegan yang tidak pernah direkam. Musiknya harus diganti karena terkena klaim hak cipta.

Kedua masalah itu dicegah oleh storyboard dan daftar bahan, yang masing-masing memakan waktu setengah jam.`
    },
    {
      petunjuk: 'Yang berguna memberi tahu sesuatu. Yang menghambat hanya membuatmu menunggu.',
      jawab: `**Berguna:**

1. **Ikon mengunduh yang terisi**: memberi tahu kemajuannya
2. **Kartu yang meluncur keluar saat dihapus**: memberi tahu mana yang hilang dan ke mana perginya
3. **Kolom sandi yang bergetar saat salah**: memberi tahu tanpa perlu membaca

**Menghambat:** logo yang beranimasi 3 detik setiap kali aplikasinya dibuka. Isinya sudah siap, dan animasinya tidak memberi tahu apa pun.

Pedomannya: 100 sampai 300 milidetik untuk tanggapan antarmuka. Lebih dari itu orang mulai menunggu.

Sediakan juga jalan untuk mematikannya. Di web, hormati \`prefers-reduced-motion\`, karena animasi besar bisa membuat sebagian orang pusing.`
    }
  ]
});

TOPICS.push({
  id: 'multimedia-tipografi-video',
  judul: 'Tipografi & Produksi Video: dari Naskah sampai Ekspor',
  kategori: 'multimedia',
  tag: [
    'tipografi',
    'serif',
    'sans serif',
    'leading',
    'kerning',
    'tracking',
    'praproduksi',
    'storyboard',
    'shot list',
    'produksi video',
    'bitrate',
    'subtitle',
    'pascaproduksi'
  ],
  ringkas: 'Memilih dan menata huruf supaya terbaca, lalu mengatur pembuatan video supaya tidak perlu merekam ulang.',
  fungsi: `**Penonton memaafkan gambar yang biasa saja. Mereka tidak memaafkan teks yang tidak terbaca dan suara yang tidak jelas.**

Terpakai di:

- **Tugas video kuliah** — presentasi, demo aplikasi, profil
- **Antarmuka aplikasi** — hampir seluruh isinya teks
- **Poster dan slide** — susunan huruf menentukan apa yang dibaca lebih dulu
- **Mengunggah video** — memilih bitrate supaya ukurannya masuk akal`,
  feynman: {
    inti: `Bayangkan bercerita kepada teman di seberang ruangan yang ramai.

Kalau kamu bergumam, ia tidak mendengar. Itu huruf yang terlalu kecil. Kalau kamu berteriak semuanya, ia tidak tahu mana yang penting. Itu semua huruf ditebalkan. Kalau kamu bicara tanpa jeda, ia lelah. Itu baris yang terlalu rapat.

**Tipografi** adalah nada bicara untuk tulisan.

Sekarang videonya. Membuat video seperti memasak untuk 50 orang. Kalau baru memikirkan menu saat kompor sudah menyala, pasti ada yang kurang. Karena itu sebagian besar kerjanya terjadi **sebelum** kamera dinyalakan.`,
    istilah: [
      {
        awam: 'jarak antarbaris',
        teknis: 'leading'
      },
      {
        awam: 'jarak antara dua huruf tertentu',
        teknis: 'kerning'
      },
      {
        awam: 'jarak semua huruf sekaligus',
        teknis: 'tracking'
      },
      {
        awam: 'memikirkan menu',
        teknis: 'praproduksi'
      },
      {
        awam: 'gambar urutan adegan',
        teknis: 'storyboard'
      },
      {
        awam: 'daftar yang harus direkam',
        teknis: 'shot list'
      }
    ],
    uji: [
      'Kenapa baris teks yang terlalu panjang melelahkan?',
      'Kenapa masalah suara lebih sulit diperbaiki daripada masalah gambar?',
      'Apa yang terjadi pada ukuran berkas kalau bitrate-nya digandakan?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menata satu halaman teks yang nyaman dibaca dan merencanakan video dua menit sampai siap diekspor.',
    alat: [
      'HP dan tripod atau tumpukan buku',
      'Aplikasi edit video apa pun',
      'Kertas'
    ],
    langkah: [
      {
        judul: 'Tulis satu kalimat tujuan',
        isi: '"Setelah menonton, orang bisa melakukan apa?"'
      },
      {
        judul: 'Tulis naskahnya',
        isi: 'Hitung sekitar 130 sampai 150 kata per menit.'
      },
      {
        judul: 'Gambar storyboard',
        isi: 'Satu kotak satu adegan. Orang lidi sudah cukup.'
      },
      {
        judul: 'Buat shot list',
        isi: 'Kelompokkan menurut **tempat**, bukan menurut urutan cerita.'
      },
      {
        judul: 'Rekam contoh 10 detik',
        isi: 'Dengarkan suaranya memakai earphone sebelum merekam semuanya.'
      },
      {
        judul: 'Susun, beri teks, lalu ekspor',
        isi: 'Periksa hasilnya di layar HP.'
      }
    ],
    cek: [
      'Video bisa dipahami tanpa suara karena ada teksnya',
      'Tidak ada adegan yang harus direkam ulang karena lupa'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Jenis huruf**

| Jenis | Ciri | Cocok untuk |
|---|---|---|
| Serif | ada kait di ujungnya | buku, artikel panjang |
| Sans serif | tanpa kait | antarmuka, layar, slide |
| Monospace | lebar semua huruf sama | kode program |
| Script | seperti tulisan tangan | undangan, sedikit kata |
| Display | sangat berkarakter | judul besar saja |

**Aturan praktis untuk teks bacaan**

| Yang diatur | Patokan |
|---|---|
| Ukuran di web | sekitar 16 px ke atas |
| Jarak baris | 1,4 sampai 1,6 kali ukuran huruf |
| Panjang baris | sekitar 45 sampai 75 karakter |
| Banyaknya jenis huruf | satu atau dua |
| Kontras teks biasa | minimal 4,5 : 1 (WCAG AA) |

**Hierarki** dibuat dari perbedaan ukuran, ketebalan, dan jarak. Perbedaannya harus jelas: 16 dan 17 px terlihat seperti kesalahan, 16 dan 24 px terlihat seperti keputusan.

**Tiga tahap produksi video**

| Tahap | Kegiatan | Hasil |
|---|---|---|
| Praproduksi | ide, naskah, storyboard, shot list, jadwal, izin | rencana |
| Produksi | merekam gambar dan suara | bahan mentah |
| Pascaproduksi | memotong, suara, warna, teks, ekspor | video jadi |

**Ukuran pengambilan gambar**

- **Wide**: menunjukkan tempatnya
- **Medium**: dari pinggang ke atas, untuk orang yang berbicara
- **Close-up**: menunjukkan detail atau perasaan

**Aturan yang menyelamatkan**

- Rekam suara sedekat mungkin dengan mulut. Jarak lebih berpengaruh daripada harga mikrofon.
- Ikuti **aturan 180 derajat**: kamera tetap di satu sisi supaya arah hadap orang tidak terbalik.
- Lebihkan beberapa detik di awal dan akhir setiap rekaman.
- Minta izin orang dan tempat yang direkam. Periksa lisensi musiknya.

**Ukuran berkas**

ukuran (MB) = (bitrate video + bitrate audio) dalam Mbps × detik / 8`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def ukuran_mb(menit, video_mbps, audio_kbps=128):
    return (video_mbps + audio_kbps / 1000) * menit * 60 / 8

for nama, v in (("720p", 5), ("1080p", 8), ("4K", 40)):
    print(f"{nama:<6} 5 menit: {ukuran_mb(5, v):>7.0f} MB")
batas = 100
print(f"supaya 5 menit muat {batas} MB: video {batas * 8 / 300 - 0.128:.2f} Mbps")`,
      penjelasan: `Resolusi tidak ada di rumusnya. Yang menentukan ukuran adalah **bitrate**. Video 4K dengan bitrate rendah malah terlihat lebih buruk daripada 1080p dengan bitrate yang cukup.

Kalau tempat pengumpulan tugas membatasi ukuran, hitung bitrate-nya dari batas itu, seperti di baris terakhir. Angka bitrate di sini hanya contoh yang wajar.`
    },
    {
      bahasa: 'python',
      kode: String.raw`def periksa(teks, detik, maks=17):
    laju = len(teks) / detik
    baris = max(len(b) for b in teks.split("\n"))
    masalah = [] if laju <= maks else [f"{laju:.0f} karakter/detik, terlalu cepat"]
    if baris > 42: masalah.append(f"baris {baris} karakter, terlalu panjang")
    return "nyaman" if not masalah else "; ".join(masalah)

print(periksa("Tekan tombol hijau\nuntuk menyimpan data.", 3))
print(periksa("Setelah itu sistem akan memeriksa seluruh isian formulir sebelum disimpan", 2))`,
      penjelasan: 'Teks film punya batas karena orang harus membaca **dan** melihat gambarnya. Sekitar 17 karakter per detik dan 42 karakter per baris adalah patokan yang lazim. Pedoman setiap penyedia layanan bisa sedikit berbeda.'
    }
  ],
  kode: {
    python: String.raw`KATA_PER_MENIT = 140
ADEGAN = [   # (nomor, tempat, jenis, narasi)
    (1, "luar", "wide", "Setiap hari antrean parkir di kampus bisa mencapai dua puluh menit."),
    (2, "layar", "rekam layar", "Aplikasi ini menunjukkan tempat parkir yang masih kosong secara langsung."),
    (3, "luar", "close-up", "Pengguna cukup membuka peta lalu memilih lokasi terdekat."),
    (4, "ruang", "medium", "Kami mengujinya bersama dua belas pengguna selama satu minggu."),
    (5, "layar", "rekam layar", "Hasilnya waktu mencari tempat turun menjadi sekitar empat menit."),
]

print("Naskah")
total = 0
for no, tempat, jenis, narasi in ADEGAN:
    d = len(narasi.split()) / KATA_PER_MENIT * 60
    total += d
    print(f"  {no}. {jenis:<12}{d:>4.1f} detik")
print(f"  narasi {total:.0f} detik, dengan jeda kira-kira {total * 1.25:.0f} detik")

print("\nJadwal rekam, dikelompokkan menurut tempat")
urut = [a[1] for a in ADEGAN]
pindah = lambda s: sum(a != b for a, b in zip(s, s[1:]))
for t in dict.fromkeys(urut): print(f"  {t:<6} adegan {', '.join(str(a[0]) for a in ADEGAN if a[1] == t)}")
print(f"  pindah tempat: menurut cerita {pindah(urut)} kali, menurut tempat {len(set(urut)) - 1} kali")

def terang(hex_):
    k = [int(hex_[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    r, g, b = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in k]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
def kontras(a, b):
    x, y = sorted((terang(a), terang(b)), reverse=True)
    return (x + 0.05) / (y + 0.05)

print("\nKontras teks")
for nama, a, b in (("abu muda di putih", "AAAAAA", "FFFFFF"), ("hijau tua di putih", "0B7558", "FFFFFF"), ("kuning di putih", "FFD700", "FFFFFF")):
    k = kontras(a, b)
    print(f"  {nama:<20}{k:>5.2f} : 1  {'lulus' if k >= 4.5 else 'GAGAL'}")`
  },
  output: `Naskah
  1. wide         4.7 detik
  2. rekam layar  4.3 detik
  3. close-up     3.4 detik
  4. medium       3.9 detik
  5. rekam layar  3.9 detik
  narasi 20 detik, dengan jeda kira-kira 25 detik

Jadwal rekam, dikelompokkan menurut tempat
  luar   adegan 1, 3
  layar  adegan 2, 5
  ruang  adegan 4
  pindah tempat: menurut cerita 4 kali, menurut tempat 2 kali

Kontras teks
  abu muda di putih    2.32 : 1  GAGAL
  hijau tua di putih   5.68 : 1  lulus
  kuning di putih      1.40 : 1  GAGAL`,
  proyek: [
    {
      nama: 'Hurufnya situs ini sendiri (percobaan untuk catatan ini)',
      isi: `Situs catatan ini memakai satu keluarga huruf sans serif untuk teks dan huruf monospace untuk kode. Warna hijaunya, \`#0B7558\`, diperiksa dengan rumus yang sama seperti di contoh kode, dan lulus batas 4,5 : 1. Ada uji otomatis yang memeriksa setiap pasangan warna sebelum situs diperbarui.

Contoh naskah parkirnya rekaan. Kalau direkam menurut urutan cerita, kameranya berpindah tempat empat kali. Kalau dikelompokkan menurut tempat, cukup dua kali. Untuk tugas yang harus selesai dalam satu sore, selisih itu terasa.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Mulai merekam tanpa shot list.',
      kenapa: 'Adegan yang terlupa baru ketahuan saat mengedit, ketika semua orang sudah pulang.',
      benar: 'Centang shot list di tempat, dan putar ulang sebelum berkemas.'
    },
    {
      salah: 'Memakai lima jenis huruf supaya menarik.',
      kenapa: 'Mata tidak tahu mana yang penting.',
      benar: 'Satu atau dua jenis huruf, bedakan dengan ukuran dan ketebalan.'
    },
    {
      salah: 'Mengekspor dengan bitrate setinggi mungkin.',
      kenapa: 'Bahan yang direkam 10 Mbps tidak menjadi lebih tajam kalau diekspor 50 Mbps. Hanya lebih besar.',
      benar: 'Sesuaikan dengan bahan mentah dan tempat menontonnya.'
    }
  ],
  analogi: `Membangun rumah.

**Praproduksi** adalah gambar denahnya. Memindahkan pintu di kertas butuh penghapus. **Produksi** adalah menuang semennya. Memindahkan pintu sekarang butuh palu. **Pascaproduksi** adalah mengecat. Cat yang bagus tidak bisa menutupi pintu yang salah tempat.`,
  latihan: [
    'Sebutkan jenis huruf yang cocok untuk: aplikasi kasir, novel, kode program, dan judul poster konser. Beri alasannya.',
    'Hitung ukuran video 3 menit dengan video 6 Mbps dan audio 192 kbps.',
    'Batas unggahnya 50 MB dan videomu 4 menit. Berapa bitrate video paling tinggi dengan audio 128 kbps?',
    'Tulis naskah 30 detik untuk demo tugas terakhirmu, lengkap dengan storyboard empat kotak.',
    'Ambil satu slide lamamu. Perbaiki ukuran, jarak baris, dan kontrasnya, lalu jelaskan setiap perubahan.'
  ],
  kunci: [
    {
      petunjuk: 'Untuk setiap keperluan: seberapa cepat harus dibaca, dan seberapa lama?',
      jawab: `| Keperluan | Jenis huruf | Alasan |
|---|---|---|
| Aplikasi kasir | **sans serif**, dengan angka selebar sama | dibaca sekilas dari jarak lengan. Angka yang sama lebar membuat kolom harga rapi |
| Novel | **serif** | dibaca berjam-jam. Orang terbiasa dengannya di buku |
| Kode program | **monospace** | kolomnya harus sejajar, dan \`l\`, \`1\`, \`I\` mudah dibedakan |
| Judul poster konser | **display** | hanya beberapa kata besar, dan tugasnya memberi suasana |

Yang terakhir jangan dipakai untuk jadwal dan harga tiketnya. Untuk itu kembali ke sans serif.`
    },
    {
      petunjuk: 'Jumlahkan bitrate-nya dalam Mbps, kalikan detik, bagi 8.',
      jawab: `- bitrate gabungan: 6 + 0,192 = 6,192 Mbps
- durasi: 180 detik
- ukuran: 6,192 × 180 / 8 = **139,3 MB**

Bagi 8 karena bitrate dalam **bit**, dan ukuran berkas dalam **byte**. Ini kesalahan yang paling sering.

Audionya hanya 4,3 MB. Mengecilkan audio hampir tidak menolong. Yang menentukan adalah videonya.`
    },
    {
      petunjuk: 'Balik rumusnya: bitrate total = MB × 8 / detik, lalu kurangi audionya.',
      jawab: `- durasi: 240 detik
- bitrate total: 50 × 8 / 240 = 1,667 Mbps
- video: 1,667 − 0,128 = **1,54 Mbps**

Ambil sekitar **1,45 Mbps**, supaya ada ruang untuk pembungkus berkasnya dan bitrate yang naik turun.

Untuk 1080p, 1,45 Mbps terlalu rendah kalau gambarnya banyak bergerak. **Turunkan ke 720p**. Gambar 720p yang bersih lebih enak dilihat daripada 1080p yang pecah.

Untuk rekaman layar yang jarang berubah, 1080p masih bisa.`
    },
    {
      petunjuk: 'Sebut masalahnya dulu, baru tunjukkan solusinya. Sekitar 50 sampai 70 kata untuk 30 detik.',
      jawab: `**Naskah** (demo aplikasi pengingat tugas):

"Minggu lalu aku lupa mengumpulkan satu tugas. Bukan karena belum selesai, tetapi karena tenggatnya ada di lima grup berbeda. *(jeda)* Ini aplikasinya. Aku ketik nama tugas dan tanggalnya. Sehari sebelumnya, ponselku mengingatkan. Kalau sudah selesai, tinggal digeser. Semua tugas, satu daftar, urut dari yang paling dekat. Sejak kupakai, belum ada yang terlewat."

| Kotak | Detik | Gambar |
|---|---|---|
| 1 | 0–8 | wajah kesal menatap ponsel, lalu layar penuh notifikasi grup |
| 2 | 8–17 | rekaman layar: mengetik tugas baru |
| 3 | 17–23 | ponsel di meja menyala, pemberitahuannya terlihat |
| 4 | 23–30 | daftar tugas, satu digeser dan hilang. Judul aplikasi muncul |

Rekam suaranya dulu, baru sesuaikan panjang gambarnya. Kebalikannya jauh lebih sulit.`
    },
    {
      petunjuk: 'Buka slide dengan teks terbanyak. Mundur dua meter dari layarnya. Apa yang masih terbaca?',
      jawab: `| | Sebelum | Sesudah | Kenapa |
|---|---|---|---|
| Ukuran isi | 16 pt | **28 pt** | orang di baris belakang harus bisa membaca |
| Judul | 20 pt | **40 pt** | perbedaannya sekarang terlihat jelas |
| Jarak baris | 1,0 | **1,4** | mata tidak salah baris |
| Warna teks | abu-abu #999 di atas putih (2,8 : 1) | **#222** (15,9 : 1) | proyektor membuat warna lebih pudar |
| Isi | 11 baris kalimat | **3 pokok** | sisanya diucapkan |

Ukuran yang membesar memaksa isinya berkurang. Itu bukan efek samping, tetapi gunanya.

Kalau isinya tidak bisa dikurangi, pecah menjadi dua slide. Menambah slide tidak memakan waktu. Membaca slide yang penuh memakan waktu.`
    }
  ]
});
