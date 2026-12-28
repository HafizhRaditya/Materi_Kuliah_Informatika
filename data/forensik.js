/* ============================================================
   forensik.js — materi Komputer Forensik (Semester 4)

   Disusun dari berkas projek sendiri di
   "Semester Empat/Komputer Forensik/Project": berkas gambar
   hasil percobaan steganografi, skrip secret.py & cycle.py,
   serta salinan steghide.

   CATATAN KEJUJURAN — apa yang benar-benar diperiksa:
   Seluruh berkas gambar di folder itu disisir dengan skrip
   sendiri. Hasilnya:
     - dua berkas gambar berakhiran '_secret' (nama dan isi pesannya
       sengaja tidak disebut) memuat TEKS BIASA yang disisipkan SETELAH penanda akhir
       JPEG (FFD9) -- masing-masing 78 dan 229 byte. Ini terbukti,
       dan dipakai sebagai contoh nyata di topik kedua.
     - Berkas '*_stego.png' MEMANG membawa pesan, tetapi bukan
       di bit terendah. Skrip pembuatnya (buat_lsb_visual.py)
       menulis gambar pesan utuh ke BIT 2 kanal merah, lalu
       mencampurnya secara acak ke bit 1 dan bit 0. Diukur ulang
       dengan dekoder PNG sendiri (21 Des 2026): proporsi piksel
       bertetangga yang berbeda di bidang bit 2 merah hanya
       0,003-0,005, sedangkan di gambar aslinya 0,30-0,36. Jadi
       pesannya tampak jelas di StegSolve pada bidang merah 2,
       sedangkan dekoder LSB sederhana (bit 0) hanya menemukan
       derau. Itulah sebabnya pemeriksaan awal berkas ini keliru
       menyimpulkan tidak ada muatan.
     - Berkas '*_stegsolve.png' kemungkinan besar hasil ekspor
       tampilan StegSolve. Teknik LSB di topik ini tetap dibangun
       dari nol supaya bisa dijalankan dan dibuktikan sendiri.

   Tiga topik tambahan (pemulihan berkas terhapus & carving,
   garis waktu & pemalsuan cap waktu, verifikasi citra &
   laporan) disusun dari REFERENSI LUAR -- pokok bahasan RPS
   Forensik Digital kampus lain. Keterangan lengkapnya ada di
   kepala bagian tambahan di bawah.

   Ditambahkan 27 Des 2026 untuk menutup celah silabus, dari buku ajar
   dan standar yang umum dipakai; kodenya dijalankan sungguhan:
     - forensik-memori-ponsel
   ============================================================ */

TOPICS.push({
  id: 'forensik-bukti-digital',
  judul: 'Bukti Digital & Integritasnya',
  kategori: 'forensik',
  tag: ['forensik', 'chain of custody', 'hash', 'SHA-256', 'volatilitas', 'magic number'],
  ringkas: 'Kenapa satu bit yang berubah bisa membatalkan bukti — dan bagaimana hash membuktikannya.',

  fungsi: `**Menangani bukti digital supaya tetap bisa dipercaya.**

Terpakai di:

- **Investigasi** — kasus kebocoran data, penyalahgunaan sistem
- **Audit** — membuktikan berkas tidak berubah
- **Tugas akhir** bertema forensik
- **Praktik sehari-hari** — memeriksa keutuhan unduhan dan cadangan

Yang paling langsung terpakai di luar konteks hukum: **memverifikasi berkas dengan hash**.

Setiap kali kamu mengunduh perangkat lunak dan situsnya menyediakan nilai SHA-256, memeriksanya adalah penerapan langsung dari topik ini.

Dan satu hal yang sering disalahpahami: **hash membuktikan tidak berubah, bukan membuktikan asli.** Untuk yang kedua, dibutuhkan chain of custody.`,

  feynman: {
    inti: `Bukti fisik seperti pisau dibungkus plastik, diberi label, dan setiap orang yang memegangnya mencatat namanya. Tujuannya satu: di pengadilan, semua orang yakin pisau itu **sama persis** dengan yang ditemukan di lokasi.

Bukti digital lebih rapuh. Membuka sebuah berkas saja sudah bisa mengubah catatan waktunya. Karena itu pemeriksa tidak pernah bekerja pada bukti aslinya, melainkan pada **salinan bit demi bit**, dan membuktikan keduanya sama dengan **hash**: sidik jari berkas yang berubah total walau hanya satu bit isinya berubah.

Ukuran berkas bukan bukti keaslian. Dua berkas bisa sama besar sampai ke byte terakhir dan tetap berbeda isinya. Hash-lah yang bisa membedakannya.`,
    istilah: [
      { awam: 'sidik jari berkas', teknis: 'hash (SHA-256)' },
      { awam: 'salinan bit demi bit', teknis: 'forensic image / bit-stream copy' },
      { awam: 'catatan siapa memegang bukti', teknis: 'chain of custody (lacak balak)' },
      { awam: 'alat yang mencegah penulisan', teknis: 'write blocker' },
      { awam: 'bukti yang mudah berubah', teknis: 'volatilitas bukti digital' }
    ],
    uji: [
      'Kenapa ukuran berkas yang sama belum membuktikan isinya sama?',
      'Kenapa pemeriksa bekerja pada salinan, bukan pada bukti asli?',
      'Apa yang harus dicatat setiap kali bukti berpindah tangan?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa mengambil dan memverifikasi bukti digital tanpa mengubahnya, dan mencatatnya dengan benar.`,
    alat: [
      'Terminal',
      'Python dengan `hashlib`',
      'Berkas untuk latihan'
    ],
    langkah: [
      { judul: 'Hitung hash berkas dari terminal',
        isi: `- Windows: \`certutil -hashfile berkas.zip SHA256\`
- Linux atau macOS: \`sha256sum berkas.zip\`
- Python: \`hashlib.sha256(open(f,'rb').read()).hexdigest()\`

Untuk berkas besar, baca bertahap agar tidak memenuhi memori.` },
      { judul: 'Verifikasi satu unduhan sungguhan',
        isi: `Unduh perangkat lunak yang situsnya menyediakan nilai SHA-256, lalu bandingkan dengan hasil hitunganmu.

Kalau cocok, berkasmu utuh. Kalau tidak, jangan dijalankan.

Lakukan ini sekali; setelah itu ia jadi kebiasaan yang murah.` },
      { judul: 'Buktikan efek longsor',
        isi: `Ubah **satu karakter** di sebuah berkas teks, lalu hitung hash-nya lagi.

Hash-nya berubah **total** — sekitar separuh bitnya membalik.

Hitung berapa karakter hex yang sama di posisi sama antara kedua hash. Angkanya akan sangat kecil.` },
      { judul: 'Pakai SHA-256, bukan MD5',
        isi: `MD5 sudah bisa dibuat bertabrakan dengan sengaja sejak 2004, SHA-1 sejak 2017.

Untuk memeriksa unduhan rusak, MD5 masih memadai. Untuk bukti, **tidak**.

Catat **dua** algoritma sekaligus untuk bukti penting — memalsukan tabrakan pada keduanya jauh lebih sulit.` },
      { judul: 'Buat salinan tanpa mengubah aslinya',
        isi: `Untuk latihan, salin berkas atau citra disk lalu bandingkan hash aslinya dan salinannya.

Kalau sama, salinanmu sah. Semua analisis dilakukan pada **salinan**, tidak pernah pada aslinya.

Di dunia nyata, ini menuntut write blocker — perangkat yang membuat media hanya bisa dibaca.` },
      { judul: 'Periksa jenis berkas dari isinya',
        isi: `Jangan percaya ekstensi. Periksa magic number:

- Linux: perintah \`file\`
- Python: baca beberapa byte pertama dan cocokkan

Buat berkas ZIP lalu ganti namanya menjadi \`.jpg\`, dan buktikan pemeriksamu tetap mengenalinya sebagai ZIP.` },
      { judul: 'Buat catatan chain of custody',
        isi: `Buat tabel: apa yang diambil, kapan, oleh siapa, hash-nya berapa, disimpan di mana, dan siapa saja yang mengaksesnya.

Catat juga **urutan volatilitas**: RAM diambil sebelum disk, karena ia hilang begitu daya putus.

Tanpa catatan ini, bukti sekuat apa pun bisa ditolak.` }
    ],
    cek: [
      'Hash unduhanmu cocok dengan yang diumumkan situs resminya',
      'Mengubah satu karakter membuat hash berubah hampir seluruhnya',
      'Pemeriksamu mengenali ZIP yang ekstensinya diganti jadi jpg'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa hash-nya berubah total',

  konsep: `
**Komputer forensik** adalah penerapan metode ilmiah untuk **mengumpulkan, menjaga, menganalisis, dan menyajikan** bukti digital sehingga **bisa diterima di pengadilan**.

Anak kalimat terakhir itu yang mengubah segalanya. Tanpa syarat itu, ini cuma "mengutak-atik berkas". Dengan syarat itu, setiap langkah harus **bisa dipertanggungjawabkan dan diulang orang lain**.

**Empat prinsip yang harus dipegang**

- **Jangan mengubah bukti asli.** Analisis dilakukan pada **salinan**, bukan barang aslinya.
- **Semua tindakan tercatat.** Siapa, kapan, apa, dan kenapa.
- **Penyidik harus kompeten** dan bisa menjelaskan apa yang ia lakukan.
- **Prosesnya bisa diulang.** Orang lain dengan alat serupa harus mendapat hasil sama.

**Chain of custody**

Catatan **tak terputus** tentang siapa memegang bukti, kapan, dan apa yang dilakukan padanya — sejak disita sampai disajikan di pengadilan.

Satu **celah** saja dalam rantai ini bisa membuat seluruh bukti **ditolak**. Bukan karena pasti sudah diubah, melainkan karena **tidak bisa dibuktikan tidak diubah**.

Perhatikan bedanya: yang dituntut bukan *"buktikan ada yang mengubah"*, melainkan **"buktikan tidak ada yang bisa mengubah"**. Beban pembuktiannya terbalik dari dugaan orang.

**Hash sebagai sidik jari berkas**

Fungsi hash mengubah berkas berukuran berapa pun menjadi **deretan tetap** — SHA-256 selalu 256 bit, atau 64 karakter heksadesimal.

Sifat yang membuatnya berguna sebagai bukti:

- **Deterministik** — berkas sama selalu memberi hash sama
- **Efek longsor** (*avalanche*) — ubah **satu bit** saja, hash berubah **total**, kira-kira separuh bitnya membalik
- **Satu arah** — mustahil menyusun ulang berkas dari hash-nya
- **Tahan tumbukan** — sangat sulit mencari dua berkas berbeda berhash sama

Alurnya di lapangan: hash dihitung **saat penyitaan**, dicatat di berita acara, lalu dihitung **ulang** kapan pun bukti dipakai. Kalau cocok, berkas terbukti utuh sejak disita.

**MD5 dan SHA-1 sudah patah**

Keduanya masih sering dipakai, tetapi **tumbukan sudah bisa dibuat dengan sengaja**:

- **MD5** — tumbukan praktis sejak 2004
- **SHA-1** — tumbukan nyata dibuktikan 2017 lewat serangan bernama *SHAttered*

Artinya seseorang bisa menyiapkan **dua berkas berbeda dengan hash sama**. Untuk memeriksa unduhan rusak MD5 masih memadai; untuk **bukti hukum** ia tidak lagi cukup.

Gunakan **SHA-256** ke atas. Banyak lembaga mencatat **dua hash sekaligus**, karena memalsukan tumbukan pada dua algoritma berbeda jauh lebih sulit.

**Write blocker**

Perangkat yang membuat media bukti **hanya bisa dibaca**. Diperlukan karena **sekadar mencolokkan** disk ke komputer sudah bisa mengubahnya — sistem operasi menulis waktu akses, membuat indeks, atau memasang berkas sistem.

Dan begitu satu byte berubah, **hash-nya tidak cocok lagi**, dan bukti itu **cacat selamanya**.

**Urutan volatilitas**

Bukti yang **paling cepat hilang harus diambil lebih dulu**:

- **Register dan cache** — hilang seketika
- **RAM** — hilang saat daya putus, dan di sini letak kunci enkripsi, sandi, serta proses berjalan
- **Keadaan jaringan** — sambungan aktif, tabel rute
- **Berkas sementara** dan ruang swap
- **Disk** — bertahan
- **Cadangan dan arsip** — paling awet

Inilah sumber kesalahan besar yang lazim: **mematikan komputer yang masih menyala**. Tindakan itu terasa aman, padahal ia **memusnahkan seluruh isi RAM** — termasuk kunci enkripsi yang mungkin satu-satunya jalan membuka disknya.

**Magic number lebih jujur daripada ekstensi**

Ekstensi berkas cuma **bagian dari nama**, dan siapa pun bisa mengubahnya. Yang menentukan jenis berkas sebenarnya adalah **beberapa byte pertama** isinya, disebut *magic number*:

- \`FF D8 FF\` — JPEG
- \`89 50 4E 47\` — PNG
- \`25 50 44 46\` — PDF
- \`50 4B 03 04\` — ZIP, dan juga DOCX, XLSX, PPTX, JAR
- \`52 61 72 21\` — RAR

Karena itu memeriksa **isi**, bukan **nama**, adalah langkah pertama dalam pemeriksaan berkas.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# EFEK LONGSOR: kenapa hash bisa jadi bukti\n#\n# "Transfer Rp 2.000.000 ke rekening 8891"\n# "Transfer Rp 3.000.000 ke rekening 8891"\n#\n#   angka 2 = 00110010\n#   angka 3 = 00110011\n#                    ^ persis SATU bit yang berbeda\n#\n# Satu bit itu bernilai satu juta rupiah.\n#\n# Hash-nya TIDAK berubah sedikit. Ia berubah TOTAL:\n# kira-kira separuh dari 256 bitnya membalik.\n#\n# Itulah kenapa hash bisa membuktikan keutuhan:\n# tidak ada perubahan yang "cukup kecil untuk lolos".',
      penjelasan: `
Efek longsor inilah yang membuat hash **layak dipakai sebagai bukti**, dan sifatnya sengaja dirancang begitu.

Bayangkan kalau hash **tidak** punya sifat ini — misalkan mengubah satu huruf hanya mengubah beberapa karakter di ujung hash. Maka ada perubahan yang **"cukup kecil untuk lolos"**, dan seseorang bisa menyunting dokumen sedikit demi sedikit sambil menjaga hash-nya tetap mirip.

Dengan efek longsor, **tidak ada perubahan kecil**. Mengubah satu bit dan mengubah separuh berkas menghasilkan akibat yang **sama-sama total** pada hash-nya.

Perhatikan juga kenapa contoh di atas dipilih. Angka **2** dan **3** dalam ASCII adalah \`00110010\` dan \`00110011\` — berbeda **persis satu bit**, bit paling kanan.

Itu perubahan **sekecil yang mungkin ada** pada sebuah berkas. Tidak ada yang lebih kecil dari satu bit.

Dan pada dokumen transaksi, satu bit itu bernilai **satu juta rupiah**.

Jadi inilah yang dijamin efek longsor: perubahan **paling remeh yang bisa dibayangkan** tetap menghasilkan hash yang **sama sekali berbeda**. Tidak ada celah untuk menyunting diam-diam.

Sekarang bagian yang lebih halus, dan sering disalahpahami: **hash tidak membuktikan bukti itu asli.**

Ia hanya membuktikan berkas **tidak berubah sejak hash pertama dihitung**. Kalau berkasnya sudah dipalsukan **sebelum** disita, hash-nya akan cocok terus dengan senang hati — ia mengunci pemalsuan itu dengan sama rapinya.

Itulah kenapa hash **tidak berdiri sendiri**. Ia dipasangkan dengan **chain of custody**, yang menjawab pertanyaan berbeda: bukan *"apakah berkas ini berubah?"* melainkan **"dari mana berkas ini datang, dan siapa saja yang pernah memegangnya?"**

Dua alat, dua pertanyaan. Yang satu tidak menggantikan yang lain.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Bukti digital: hash, integritas, dan jenis berkas
# ============================================
import hashlib


# --------------------------------------------
# 1. Efek longsor: satu bit berubah, hash total beda
# --------------------------------------------
def sha(teks):
    return hashlib.sha256(teks.encode("utf-8")).hexdigest()


A = "Transfer Rp 2.000.000 ke rekening 8891"
B = "Transfer Rp 3.000.000 ke rekening 8891"

print("--- efek longsor (avalanche) ---")
print("  teks A : " + A)
print("  teks B : " + B)
print("  (yang berbeda: angka 2 jadi 3 -- SATU bit)")
print("")
print("  byte yang berbeda:")
for i, (x, y) in enumerate(zip(A, B)):
    if x != y:
        print("      posisi %d: '%s' (%d, %s)  vs  '%s' (%d, %s)"
              % (i, x, ord(x), format(ord(x), "08b"),
                 y, ord(y), format(ord(y), "08b")))
        beda_bit = bin(ord(x) ^ ord(y)).count("1")
        print("      selisihnya %d bit saja" % beda_bit)

ha, hb = sha(A), sha(B)
print("")
print("  sha256 A : " + ha)
print("  sha256 B : " + hb)

sama = sum(1 for x, y in zip(ha, hb) if x == y)
print("")
print("  karakter hex yang sama di posisi sama: %d dari 64 (%.1f%%)"
      % (sama, sama / 64 * 100))

# berapa BIT yang benar-benar berbeda
bit_beda = bin(int(ha, 16) ^ int(hb, 16)).count("1")
print("  bit yang berbeda: %d dari 256 (%.1f%%)"
      % (bit_beda, bit_beda / 256 * 100))
print("")
print("  Mendekati 50 persen -- itulah yang diharapkan.")
print("  Hash yang baik membuat perubahan sekecil apa pun")
print("  menghasilkan keluaran yang seolah tak berhubungan.")


# --------------------------------------------
# 2. Perbandingan algoritma hash
# --------------------------------------------
print("")
print("--- algoritma hash ---")
ALGO = [
    ("md5",     "MD5",     128, "PATAH  - tumbukan praktis sejak 2004"),
    ("sha1",    "SHA-1",   160, "PATAH  - tumbukan dibuktikan 2017 (SHAttered)"),
    ("sha256",  "SHA-256", 256, "AMAN   - baku untuk bukti digital"),
    ("sha512",  "SHA-512", 512, "AMAN   - lebih panjang lagi"),
]
contoh = b"bukti digital"
print("  " + "algoritma".ljust(10) + "bit".rjust(5) + "  status")
for nama, label, bit, status in ALGO:
    print("  " + label.ljust(10) + str(bit).rjust(5) + "  " + status)

print("")
print("  Contoh hash dari data yang sama:")
for nama, label, bit, _ in ALGO:
    h = hashlib.new(nama, contoh).hexdigest()
    potong = h if len(h) <= 44 else h[:41] + "..."
    print("      " + label.ljust(9) + potong)

print("")
print("  MD5 masih memadai untuk memeriksa unduhan rusak,")
print("  tetapi TIDAK untuk bukti hukum -- di sana orang bisa")
print("  MENYENGAJA membuat dua berkas berhash sama.")


# --------------------------------------------
# 3. Memeriksa keutuhan bukti
# --------------------------------------------
print("")
print("--- memeriksa keutuhan bukti ---")

# hash dicatat saat penyitaan
BERITA_ACARA = {
    "chat_wa.txt":  sha("Percakapan asli korban dan tersangka"),
    "catatan.txt":  sha("Catatan transaksi tanggal 3 Maret"),
    "rekaman.txt":  sha("Transkrip rekaman rapat"),
}

# keadaan berkas saat akan dipakai di sidang
SEKARANG = {
    "chat_wa.txt":  "Percakapan asli korban dan tersangka",
    "catatan.txt":  "Catatan transaksi tanggal 8 Maret",   # 3 -> 8
    "rekaman.txt":  "Transkrip rekaman rapat",
}

print("  " + "berkas".ljust(16) + "status")
for nama, isi in SEKARANG.items():
    cocok = sha(isi) == BERITA_ACARA[nama]
    print("  " + nama.ljust(16) +
          ("UTUH" if cocok else "BERUBAH  <-- bukti CACAT"))

print("")
print("  Satu angka tanggal berubah dari 3 jadi 8 -- perubahan")
print("  yang mustahil terlihat kalau cuma membandingkan")
print("  ukuran berkas atau membacanya sekilas.")
print("")
print("  Tapi hash TIDAK membuktikan berkasnya asli. Ia cuma")
print("  membuktikan tidak berubah SEJAK hash pertama dihitung.")
print("  Kalau sudah dipalsukan sebelum disita, hash akan cocok")
print("  terus -- ia mengunci pemalsuan itu sama rapinya.")
print("  Untuk itulah ada chain of custody.")


# --------------------------------------------
# 4. Urutan volatilitas
# --------------------------------------------
print("")
print("--- urutan volatilitas: ambil yang paling cepat hilang ---")
VOLATIL = [
    (1, "Register & cache",    "hilang seketika",
     "praktis tidak bisa diambil"),
    (2, "RAM",                 "hilang saat daya putus",
     "kunci enkripsi, sandi, proses berjalan"),
    (3, "Keadaan jaringan",    "hilang dalam hitungan detik",
     "sambungan aktif, tabel rute"),
    (4, "Berkas sementara",    "hilang saat mati/restart",
     "swap, cache aplikasi"),
    (5, "Disk",                "bertahan",
     "berkas, sisa berkas terhapus"),
    (6, "Cadangan & arsip",    "paling awet",
     "backup, media luar"),
]
for no, nama, sifat, isi in VOLATIL:
    print("  " + str(no) + ". " + nama.ljust(20) + sifat.ljust(28) + isi)

print("")
print("  KESALAHAN BESAR YANG LAZIM: mematikan komputer yang")
print("  masih menyala karena terasa lebih aman.")
print("  Tindakan itu memusnahkan SELURUH isi RAM -- termasuk")
print("  kunci enkripsi yang mungkin satu-satunya jalan")
print("  membuka disknya.")


# --------------------------------------------
# 5. Magic number vs ekstensi
# --------------------------------------------
print("")
print("--- magic number: isi lebih jujur daripada nama ---")

MAGIC = [
    (b"\xff\xd8\xff",          "JPEG"),
    (b"\x89PNG\r\n\x1a\n",     "PNG"),
    (b"GIF87a",                "GIF"),
    (b"GIF89a",                "GIF"),
    (b"%PDF",                  "PDF"),
    (b"PK\x03\x04",            "ZIP (juga DOCX/XLSX/PPTX/JAR)"),
    (b"Rar!\x1a\x07",          "RAR"),
    (b"\x7fELF",               "ELF (program Linux)"),
    (b"MZ",                    "EXE/DLL (program Windows)"),
]

def kenali(data):
    for tanda, nama in MAGIC:
        if data.startswith(tanda):
            return nama
    return "tidak dikenali"


# Satu ekstensi bisa sah untuk beberapa penamaan jenis.
PADANAN = {
    "JPG": "JPEG", "JPEG": "JPEG", "PNG": "PNG", "GIF": "GIF",
    "PDF": "PDF", "ZIP": "ZIP", "DOCX": "ZIP", "XLSX": "ZIP",
    "PPTX": "ZIP", "JAR": "ZIP", "RAR": "RAR", "EXE": "EXE", "DLL": "EXE",
}


def sesuai(ekstensi, jenis):
    """Apakah jenis yang terbaca dari isi cocok dengan ekstensinya?"""
    harusnya = PADANAN.get(ekstensi.upper())
    return harusnya is not None and jenis.startswith(harusnya)


BARANG_BUKTI = [
    ("foto_liburan.jpg",  b"\xff\xd8\xff\xe0\x00\x10JFIF"),
    ("laporan.pdf",       b"%PDF-1.7\n%\xe2\xe3"),
    ("tugas.docx",        b"PK\x03\x04\x14\x00\x06\x00"),
    ("gambar_kucing.jpg", b"Rar!\x1a\x07\x00\xcf\x90"),   # ekstensi BOHONG
    ("catatan.txt",       b"MZ\x90\x00\x03\x00\x00\x00"),  # ekstensi BOHONG
]

print("  " + "nama berkas".ljust(20) + "kata ekstensi".ljust(15) +
      "kata isinya".ljust(32) + "  ")
for nama, awal in BARANG_BUKTI:
    ext = nama.rsplit(".", 1)[-1].upper()
    asli = kenali(awal)
    tanda = "" if sesuai(ext, asli) else "  <-- TIDAK COCOK"
    print("  " + nama.ljust(20) + ext.ljust(15) + asli.ljust(32) + tanda)

print("")
print("  Ekstensi cuma bagian dari NAMA -- siapa pun bisa")
print("  mengubahnya. Jenis berkas yang sebenarnya ditentukan")
print("  oleh beberapa byte pertama ISI-nya.")
print("")
print("  Berkas bernama 'gambar_kucing.jpg' yang ternyata arsip")
print("  RAR adalah pola penyembunyian yang paling sering")
print("  ditemukan -- dan paling mudah ketahuan.")`
  },

  output: `--- efek longsor (avalanche) ---
  teks A : Transfer Rp 2.000.000 ke rekening 8891
  teks B : Transfer Rp 3.000.000 ke rekening 8891
  (yang berbeda: angka 2 jadi 3 -- SATU bit)

  byte yang berbeda:
      posisi 12: '2' (50, 00110010)  vs  '3' (51, 00110011)
      selisihnya 1 bit saja

  sha256 A : ceeed2449a57f0c68d54170d681fcc9f38b7fc2ddaa4c82a7a49b98fe86f48a3
  sha256 B : 4c577d69587358b687c07c3cffa19d3f9e0a24693e70c7a20daac16142562473

  karakter hex yang sama di posisi sama: 5 dari 64 (7.8%)
  bit yang berbeda: 123 dari 256 (48.0%)

  Mendekati 50 persen -- itulah yang diharapkan.
  Hash yang baik membuat perubahan sekecil apa pun
  menghasilkan keluaran yang seolah tak berhubungan.

--- algoritma hash ---
  algoritma   bit  status
  MD5         128  PATAH  - tumbukan praktis sejak 2004
  SHA-1       160  PATAH  - tumbukan dibuktikan 2017 (SHAttered)
  SHA-256     256  AMAN   - baku untuk bukti digital
  SHA-512     512  AMAN   - lebih panjang lagi

  Contoh hash dari data yang sama:
      MD5      da18a32d0841e8da5528dc288669af8f
      SHA-1    962202eddd63cde15c0a59ecad5fe7e2630ca910
      SHA-256  07a864aeae2023d00434efb2680019a3446ae23ab...
      SHA-512  1c80d2d0fcf33ea7eaaad6923c6a938893cb28792...

  MD5 masih memadai untuk memeriksa unduhan rusak,
  tetapi TIDAK untuk bukti hukum -- di sana orang bisa
  MENYENGAJA membuat dua berkas berhash sama.

--- memeriksa keutuhan bukti ---
  berkas          status
  chat_wa.txt     UTUH
  catatan.txt     BERUBAH  <-- bukti CACAT
  rekaman.txt     UTUH

  Satu angka tanggal berubah dari 3 jadi 8 -- perubahan
  yang mustahil terlihat kalau cuma membandingkan
  ukuran berkas atau membacanya sekilas.

  Tapi hash TIDAK membuktikan berkasnya asli. Ia cuma
  membuktikan tidak berubah SEJAK hash pertama dihitung.
  Kalau sudah dipalsukan sebelum disita, hash akan cocok
  terus -- ia mengunci pemalsuan itu sama rapinya.
  Untuk itulah ada chain of custody.

--- urutan volatilitas: ambil yang paling cepat hilang ---
  1. Register & cache    hilang seketika             praktis tidak bisa diambil
  2. RAM                 hilang saat daya putus      kunci enkripsi, sandi, proses berjalan
  3. Keadaan jaringan    hilang dalam hitungan detik sambungan aktif, tabel rute
  4. Berkas sementara    hilang saat mati/restart    swap, cache aplikasi
  5. Disk                bertahan                    berkas, sisa berkas terhapus
  6. Cadangan & arsip    paling awet                 backup, media luar

  KESALAHAN BESAR YANG LAZIM: mematikan komputer yang
  masih menyala karena terasa lebih aman.
  Tindakan itu memusnahkan SELURUH isi RAM -- termasuk
  kunci enkripsi yang mungkin satu-satunya jalan
  membuka disknya.

--- magic number: isi lebih jujur daripada nama ---
  nama berkas         kata ekstensi  kata isinya                       
  foto_liburan.jpg    JPG            JPEG                            
  laporan.pdf         PDF            PDF                             
  tugas.docx          DOCX           ZIP (juga DOCX/XLSX/PPTX/JAR)   
  gambar_kucing.jpg   JPG            RAR                               <-- TIDAK COCOK
  catatan.txt         TXT            EXE/DLL (program Windows)         <-- TIDAK COCOK

  Ekstensi cuma bagian dari NAMA -- siapa pun bisa
  mengubahnya. Jenis berkas yang sebenarnya ditentukan
  oleh beberapa byte pertama ISI-nya.

  Berkas bernama 'gambar_kucing.jpg' yang ternyata arsip
  RAR adalah pola penyembunyian yang paling sering
  ditemukan -- dan paling mudah ketahuan.`,

  proyek: [
    {
      nama: 'Eksperimen steganografi mandiri (praktik Komputer Forensik)',
      isi: `Folder eksperimen ini berisi gambar asli dan beberapa turunannya, diberi akhiran \`_error\`, \`_secret\`, dan \`_stegsolve\`. Satu gambar JPEG asli berukuran **28.794 byte**, dan versi \`_error\`-nya berukuran **28.794 byte juga**, sama persis. Kalau hanya ukuran yang diperiksa, keduanya terlihat identik. SHA-256 keduanya berbeda total, dan perbandingan byte menunjukkan isinya mulai berbeda di offset 7.764 (dihitung dari 0).

Ada pelajaran kedua yang tidak disengaja. Saat folder ini dibaca untuk menyusun catatan ini, **waktu akses semua berkasnya berubah** menjadi tanggal pembacaan. Isinya tidak berubah dan hash-nya tetap sama, tetapi satu jenis jejak waktu sudah tertimpa. Pada kasus sungguhan, itulah alasan pemeriksaan dilakukan pada salinan lewat write blocker, bukan dengan membuka folder bukti aslinya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mematikan komputer yang masih menyala saat penyitaan karena terasa lebih aman.',
      kenapa: 'Isi RAM hilang seluruhnya begitu daya putus, dan di sanalah tersimpan kunci enkripsi, sandi, serta daftar proses yang sedang berjalan. Kalau disknya terenkripsi, kunci di RAM itu bisa jadi satu-satunya jalan membukanya, dan ia baru saja dimusnahkan.',
      benar: 'Ikuti urutan volatilitas: ambil isi RAM dan keadaan jaringan lebih dulu selagi mesin masih menyala, baru tangani disknya.'
    },
    {
      salah: 'Menganalisis media bukti langsung tanpa write blocker.',
      kenapa: 'Sekadar mencolokkan disk sudah membuat sistem operasi menulis waktu akses, membuat indeks pencarian, atau memasang berkas sistem. Begitu satu byte berubah, hash tidak lagi cocok dengan yang tercatat di berita acara, dan buktinya cacat selamanya.',
      benar: 'Pakai write blocker, buat salinan bit demi bit, lalu kerjakan seluruh analisis pada salinan itu.'
    },
    {
      salah: 'Memakai MD5 untuk membuktikan keutuhan bukti hukum.',
      kenapa: 'Tumbukan MD5 sudah bisa dibuat dengan sengaja sejak 2004, dan SHA-1 sejak 2017 lewat serangan SHAttered. Artinya seseorang bisa menyiapkan dua berkas berbeda yang hash-nya sama, sehingga hash itu tidak lagi membuktikan apa pun di pengadilan.',
      benar: 'Pakai SHA-256 ke atas, dan catat dua algoritma berbeda sekaligus karena memalsukan tumbukan pada keduanya jauh lebih sulit.'
    },
    {
      salah: 'Mengira hash yang cocok membuktikan bukti itu asli.',
      kenapa: 'Hash hanya membuktikan berkas tidak berubah sejak hash pertama dihitung. Kalau berkasnya sudah dipalsukan sebelum disita, hash akan cocok terus dan justru mengunci pemalsuan itu dengan rapi.',
      benar: 'Pasangkan hash dengan chain of custody. Hash menjawab apakah berubah, chain of custody menjawab dari mana asalnya dan siapa yang pernah memegangnya.'
    },
    {
      salah: 'Menentukan jenis berkas dari ekstensinya.',
      kenapa: 'Ekstensi hanya bagian dari nama dan bisa diubah siapa saja tanpa menyentuh isinya. Arsip RAR yang dinamai gambar_kucing.jpg akan terlihat seperti foto di daftar berkas, padahal isinya sama sekali lain.',
      benar: 'Periksa magic number, yaitu beberapa byte pertama isi berkas, dan bandingkan dengan ekstensinya. Ketidakcocokan itu sendiri sudah menjadi temuan.'
    }
  ],

  analogi: `Bayangkan sebuah **pisau di tempat kejadian perkara**.

**Chain of custody** adalah lembar catatan yang menempel padanya: siapa memungutnya, jam berapa, dimasukkan ke kantong bernomor berapa, diserahkan kepada siapa, disimpan di lemari mana.

Kalau ada **satu baris yang kosong** — katakanlah pisau itu tidak jelas berada di mana selama tiga jam — maka pengacara akan menyerang di titik itu. Dan ia **tidak perlu membuktikan pisaunya ditukar**. Ia cukup menunjukkan bahwa **tidak ada yang bisa membuktikan pisaunya tidak ditukar.**

Bebannya memang terbalik dari dugaan orang, dan itu disengaja.

**Hash** adalah menimbang pisau itu dengan timbangan yang **luar biasa peka** — sampai sepersejuta gram — lalu mencatat angkanya di berita acara.

Kalau nanti ada yang menyerahkan pisau dan angkanya cocok sampai digit terakhir, hampir mustahil itu pisau lain.

**Efek longsor** adalah sifat aneh timbangan ini: **mengikis satu serpih logam sekecil apa pun** tidak membuat angkanya bergeser sedikit — ia membuat **seluruh angkanya berubah acak**.

Jadi tidak ada yang bisa berpikir *"kikis sedikit saja, mungkin tidak kelihatan."* Tidak ada yang namanya sedikit.

Sekarang bagian yang paling sering disalahpahami.

Bayangkan **pisau itu memang sudah ditukar sebelum polisi datang**. Lalu ditimbang, angkanya dicatat, dan disimpan rapi.

Setiap pemeriksaan berikutnya akan bilang **"cocok"** — dengan sangat meyakinkan. Timbangan itu **tidak berbohong**; ia cuma menjawab pertanyaan yang berbeda dari yang kamu kira.

Ia menjawab *"apakah ini benda yang sama dengan yang ditimbang dulu?"* — **bukan** *"apakah benda ini benar dari tempat kejadian?"*

Pertanyaan kedua itu hanya bisa dijawab oleh **lembar catatan tadi**. Dan itulah kenapa keduanya harus ada.

Terakhir, **urutan volatilitas**. Bayangkan tiba di TKP dan menemukan: **jejak kaki di lumpur, bau parfum di udara, dan sebuah pisau**.

Hujan akan turun sebentar lagi. Angin sedang bertiup.

Kamu mengambil **bau parfum dulu** — meski terasa paling remeh — karena ia yang akan hilang lebih dulu. Pisau itu bisa menunggu.

**Mematikan komputer yang masih menyala** adalah membuka semua jendela lebar-lebar sebelum sempat mencium apa pun.`,

  latihan: [
    'Sebutkan empat prinsip dasar forensik digital dan jelaskan kenapa prinsip pertama menuntut analisis dilakukan pada salinan.',
    'Jelaskan apa itu chain of custody, dan jelaskan kenapa satu celah di dalamnya bisa membatalkan bukti meski tidak terbukti ada yang mengubahnya.',
    'Jelaskan apa itu efek longsor pada fungsi hash, dan kenapa sifat itu diperlukan agar hash bisa dipakai sebagai bukti.',
    'Jelaskan kenapa MD5 dan SHA-1 tidak lagi memadai untuk bukti hukum, dan sebutkan tahun serta nama serangan yang membuktikannya.',
    'Jelaskan perbedaan pertanyaan yang dijawab hash dan pertanyaan yang dijawab chain of custody.',
    'Urutkan enam tingkat volatilitas bukti dari yang paling cepat hilang, dan jelaskan kesalahan apa yang terjadi kalau urutan itu diabaikan.',
    'Jelaskan apa itu magic number, sebutkan lima contohnya, dan jelaskan kenapa memeriksanya lebih dipercaya daripada memeriksa ekstensi.'
  ],
  kunci: [
    {
      petunjuk: 'Jangan mengubah, catat semua, orangnya mampu, bisa diulang.',
      jawab: `1. **Jangan mengubah bukti asli**
2. **Catat semua tindakan**: siapa, kapan, apa, kenapa
3. **Penyidiknya kompeten** dan bisa menjelaskan yang ia lakukan
4. **Prosesnya bisa diulang** orang lain dengan hasil yang sama

**Kenapa pada salinan:** hampir setiap tindakan mengubah sesuatu. Membuka berkas mengubah waktu aksesnya. Menyalakan komputer menulis ratusan berkas log. Setelah itu, tidak ada yang bisa membedakan perubahan oleh tersangka dan perubahan oleh pemeriksa.

Kalau pemeriksaannya salah langkah, salinan bisa dibuat lagi. Barang aslinya hanya satu.

Prinsip keempat juga bergantung pada ini: orang lain hanya bisa mengulang kalau titik awalnya masih sama.`
    },
    {
      petunjuk: 'Yang harus dibuktikan bukan "ada yang mengubah", tetapi kebalikannya.',
      jawab: `**Chain of custody** adalah catatan tanpa putus tentang siapa memegang bukti, kapan, dan apa yang dilakukan padanya, sejak disita sampai di ruang sidang.

**Kenapa satu celah cukup untuk membatalkan:** misalkan laptop sitaan tidak tercatat keberadaannya antara pukul 14.00 dan 16.00. Pembela cukup bertanya: "Apa yang terjadi selama dua jam itu?"

Tidak ada yang bisa menjawab. Isi laptopnya mungkin tidak berubah, tetapi **tidak bisa dibuktikan** tidak berubah.

Beban pembuktiannya ada di pihak yang mengajukan bukti. Bukan pembela yang harus menunjukkan bahwa buktinya dirusak.`
    },
    {
      petunjuk: 'Ubah satu huruf, lalu hitung berapa bit hash-nya yang ikut berubah.',
      jawab: '**Efek longsor**: perubahan satu bit pada masukan mengubah sekitar **separuh** bit keluarannya, tanpa pola.',
      bahasa: 'python',
      kode: `import hashlib

h = lambda s: int(hashlib.sha256(s.encode()).hexdigest(), 16)
asli = "Transfer Rp 2.000.000"
for ubah in ("Transfer Rp 3.000.000", "transfer Rp 2.000.000", "Transfer Rp 2.000.000 "):
    print(repr(ubah), bin(h(asli) ^ h(ubah)).count("1"), "dari 256 bit berubah")`,
      keluaran: `'Transfer Rp 3.000.000' 126 dari 256 bit berubah
'transfer Rp 2.000.000' 128 dari 256 bit berubah
'Transfer Rp 2.000.000 ' 136 dari 256 bit berubah`,
      catatan: `**Kenapa diperlukan:** kalau perubahan kecil hanya mengubah sedikit bagian hash, orang bisa mengutak-atik berkasnya sedikit demi sedikit sampai hash-nya kembali sama. Perubahan kecil juga bisa terlewat saat dua hash dibandingkan dengan mata.

Dengan efek longsor, mendekati hash yang dituju sama sulitnya dengan menebak dari nol.`
    },
    {
      petunjuk: 'Bukan karena berkas bisa dikembalikan dari hash-nya. Apa yang bisa dibuat orang dengan sengaja?',
      jawab: `Pada keduanya, orang bisa **dengan sengaja** membuat dua berkas berbeda yang hash-nya sama. Itu disebut **tumbukan**.

- **MD5**: tumbukan praktis sejak **2004**
- **SHA-1**: tumbukan nyata dibuktikan **2017**, dengan serangan bernama **SHAttered**. Hasilnya dua berkas PDF yang tampilannya berbeda dan SHA-1-nya sama

**Akibatnya di pengadilan:** "hash-nya cocok" tidak lagi berarti "berkasnya sama". Pembela bisa mengatakan ada dua versi yang disiapkan sejak awal.

Yang belum bisa dilakukan sampai sekarang adalah membuat berkas baru yang hash-nya sama dengan berkas orang lain yang **sudah ada**. Jadi MD5 masih cukup untuk memeriksa unduhan yang rusak.

Untuk bukti, pakai SHA-256. Mencatat dua algoritma sekaligus lebih baik lagi.`
    },
    {
      petunjuk: 'Yang satu tentang isinya. Yang lain tentang perjalanannya.',
      jawab: `| | Hash | Chain of custody |
|---|---|---|
| Pertanyaannya | apakah isinya **berubah** sejak hash dihitung? | **siapa** yang memegangnya, dan apa yang dilakukan? |
| Bentuknya | satu angka | catatan orang, waktu, dan tindakan |
| Tidak menjawab | dari mana asalnya, siapa yang menyentuhnya | apakah ada byte yang berubah |

**Kenapa keduanya dibutuhkan:** hash baru berguna sejak saat pertama dihitung. Kalau berkasnya sudah diganti **sebelum** itu, hash-nya akan cocok selamanya. Hanya catatan perjalanannya yang bisa menunjukkan apa yang terjadi sebelum hash dihitung.

Sebaliknya, catatan yang rapi tidak bisa membuktikan bahwa tidak ada satu byte pun yang rusak karena disk yang menua.`
    },
    {
      petunjuk: 'Mulai dari dalam prosesor, berakhir di lemari arsip.',
      jawab: `1. register dan cache prosesor
2. RAM
3. keadaan jaringan: sambungan yang sedang terbuka
4. berkas sementara dan swap
5. disk
6. cadangan dan arsip

**Kesalahan yang terjadi:** orang mencabut kabel laptop yang masih menyala "supaya aman", lalu menyalin disknya. Tingkat 1 sampai 3 hilang selamanya.

Yang paling merugikan adalah **kunci enkripsi disk**, yang hanya ada di RAM selama laptop menyala. Tanpa itu, disk yang disalin dengan sempurna hanya berisi angka acak.`
    },
    {
      petunjuk: 'Buka beberapa berkas dengan penampil heksadesimal dan lihat empat byte pertamanya.',
      jawab: '**Magic number** adalah beberapa byte pertama isi berkas yang menandai jenisnya.',
      bahasa: 'python',
      kode: `JENIS = [(b"\\xff\\xd8\\xff", "JPEG"), (b"\\x89PNG", "PNG"), (b"%PDF", "PDF"), (b"PK\\x03\\x04", "ZIP atau DOCX"), (b"Rar!", "RAR")]

def jenis(isi):
    return next((n for m, n in JENIS if isi.startswith(m)), "tidak dikenal")

for nama, isi in (("liburan.jpg", b"PK\\x03\\x04...."), ("tugas.pdf", b"%PDF-1.7"), ("catatan.txt", b"Rar!\\x1a\\x07")):
    print(f"{nama:<12} isinya {jenis(isi)}")`,
      keluaran: `liburan.jpg  isinya ZIP atau DOCX
tugas.pdf    isinya PDF
catatan.txt  isinya RAR`,
      catatan: `| Byte | Jenis |
|---|---|
| \`FF D8 FF\` | JPEG |
| \`89 50 4E 47\` | PNG |
| \`25 50 44 46\` | PDF |
| \`50 4B 03 04\` | ZIP, juga DOCX dan XLSX |
| \`52 61 72 21\` | RAR |

**Kenapa lebih dipercaya:** ekstensi hanya bagian dari **nama**, dan mengubahnya sekali klik. Mengubah magic number membuat berkasnya tidak bisa dibuka lagi.

Magic number juga bisa dipalsukan. Karena itu langkah berikutnya adalah mencoba membukanya dengan program yang sesuai.`
    }
  ]
});

TOPICS.push({
  id: 'forensik-steganografi',
  judul: 'Steganografi & Cara Membongkarnya',
  kategori: 'forensik',
  tag: ['steganografi', 'LSB', 'trailer append', 'steghide', 'stegsolve', 'kapasitas'],
  ringkas: 'Menyembunyikan pesan di dalam gambar — dan bagaimana pemeriksa menemukannya kembali.',

  fungsi: `**Menemukan data yang disembunyikan di dalam berkas yang terlihat biasa.**

Terpakai di:

- **Investigasi** — menemukan data yang diselundupkan
- **CTF dan lomba keamanan** — soal steganografi hampir selalu ada
- **Menguji sistemmu sendiri** — apakah unggahan bisa menyelundupkan sesuatu
- **Memahami batas** — apa yang bisa dan tidak bisa dideteksi

Yang paling sering ditemui dan paling mudah dibongkar: **data yang ditempel setelah penanda akhir berkas**.

Program penampil berhenti membaca di penanda itu, jadi tambahannya tidak terlihat. Tetapi membandingkan **posisi penanda akhir dengan ukuran berkas** langsung memperlihatkan selisihnya.

Dan satu pemeriksaan yang wajib pada aplikasimu sendiri: **jangan percaya ekstensi berkas yang diunggah pengguna.**`,

  feynman: {
    inti: `Kriptografi seperti brankas: semua orang melihat brankasnya, tetapi tidak bisa membukanya. Steganografi seperti **surat yang diselipkan di balik bingkai foto**: tidak ada yang curiga bahwa ada surat sama sekali.

Cara menyelipkannya bermacam-macam. Ada yang **menempelkan** pesan di belakang berkas, setelah penanda akhir gambar, sehingga penampil gambar mengabaikannya. Ada yang menyebarkan pesan ke **bit paling tidak penting** (LSB) dari setiap piksel, sehingga perubahan warnanya tidak terlihat mata. Ada juga alat seperti steghide yang mengenkripsi pesan dulu lalu menyebarkannya ke dalam data gambar dengan kata sandi.

Pemeriksa forensik membalik prosesnya: mencari data setelah penanda akhir, memisahkan lapisan bit dengan alat seperti StegSolve, dan membandingkan dengan berkas aslinya bila ada.`,
    istilah: [
      { awam: 'surat di balik bingkai', teknis: 'steganografi' },
      { awam: 'pesan ditempel di belakang berkas', teknis: 'appended data setelah marker EOI (FF D9)' },
      { awam: 'bit paling tidak penting', teknis: 'LSB (least significant bit)' },
      { awam: 'melihat lapisan bit satu per satu', teknis: 'bit-plane analysis (StegSolve)' },
      { awam: 'gambar pembawa', teknis: 'cover file' },
      { awam: 'mencari keberadaan pesan', teknis: 'steganalisis' }
    ],
    uji: [
      'Apa bedanya steganografi dengan kriptografi?',
      'Kenapa pesan yang ditempel setelah penanda akhir JPEG tidak terlihat di penampil gambar?',
      'Kenapa menimpa data di tengah berkas JPEG merusak tampilan, sedangkan menempel di akhir tidak?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa mendeteksi tiga jenis penyembunyian yang paling sering, dan menguji apakah sistemmu sendiri bisa ditembus.`,
    alat: [
      'Python 3',
      'Perintah `strings` dan `xxd`',
      'StegSolve kalau tersedia'
    ],
    langkah: [
      { judul: 'Buat berkas berpenumpang sendiri',
        isi: `- Windows: \`copy /b gambar.jpg + rahasia.txt keluar.jpg\`
- Linux: \`cat gambar.jpg rahasia.txt > keluar.jpg\`

Buka hasilnya di penampil gambar. Ia tampil **normal**.

Melihat betapa mudahnya membuatnya membuat pentingnya mendeteksi jadi jelas.` },
      { judul: 'Bongkar dengan membandingkan struktur dan ukuran',
        isi: `Tulis skrip yang mencari penanda akhir format lalu membandingkannya dengan ukuran berkas:

- JPEG berakhir di \`FF D9\`
- PNG berakhir di potongan \`IEND\`

Selisihnya adalah data yang ditempel. Cetak isinya.

Ini pemeriksaan paling cepat dan menangkap sebagian besar kasus.` },
      { judul: 'Pakai strings untuk mencari teks',
        isi: `- \`strings gambar.jpg | less\`

Ia menampilkan semua deretan karakter yang bisa dibaca. Teks yang tidak seharusnya ada akan langsung terlihat.

Cara paling cepat untuk pemeriksaan awal, dan sering sudah cukup.` },
      { judul: 'Periksa bidang bit untuk LSB',
        isi: `Ekstrak bit terakhir tiap kanal warna, lalu tampilkan sebagai gambar hitam putih.

Pada gambar wajar, hasilnya **derau acak**. Kalau muncul bentuk, tulisan, atau batas tegas, ada yang disisipkan.

StegSolve melakukannya dengan satu klik; menulis sendiri di Python juga tidak sulit.` },
      { judul: 'Uji ketimpangan pasangan nilai',
        isi: `Penyisipan LSB membuat jumlah piksel bernilai 0 dan 1 menjadi hampir setara, begitu pula 2 dan 3.

Hitung ketimpangannya **per bagian gambar**, bukan atas seluruhnya — muatan biasanya cuma mengisi bagian awal, dan merata-ratakan seluruhnya melemahkan tandanya.` },
      { judul: 'Uji sistem unggahanmu sendiri',
        isi: `Coba unggah berkas berpenumpang ke aplikasi buatanmu.

Periksa: apakah sistemmu memeriksa magic number, atau cuma ekstensi? Apakah ia menyimpan berkas apa adanya?

Perbaikan yang lazim: **olah ulang gambarnya**, misalnya dengan mengubah ukuran. Itu menghancurkan hampir semua muatan tersembunyi.` },
      { judul: 'Akui batasnya',
        isi: `Steganografi yang dikerjakan baik — muatan kecil, tersebar dengan kunci, sudah dienkripsi — bisa **sangat sulit** dibuktikan.

Yang bisa disimpulkan pemeriksa sering hanya *"ada kejanggalan statistik"*, bukan isi pesannya.

Karena itu di dunia nyata penemuan sering datang dari luar berkasnya: alat steganografi yang terpasang, atau berkas asli yang belum dihapus.` }
    ],
    cek: [
      'Skripmu menemukan data yang ditempel setelah penanda akhir JPEG',
      'Bidang LSB gambar wajar terlihat sebagai derau acak',
      'Sistem unggahanmu menolak atau menetralkan berkas berpenumpang'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa tak terlihat',

  konsep: `
**Steganografi** adalah menyembunyikan **keberadaan** pesan. Bedakan baik-baik dengan **kriptografi**, yang menyembunyikan **isi** pesan.

- **Kriptografi** — orang **tahu** ada pesan, tetapi tidak bisa membacanya
- **Steganografi** — orang **tidak tahu** ada pesan sama sekali

Keduanya sering **digabung**: pesan dienkripsi dulu, baru disembunyikan. Kalau penyembunyiannya ketahuan, isinya masih terlindungi.

**Tiga istilah pokok**

- **Cover** — berkas pembawa, misalnya gambar biasa
- **Payload** — pesan yang disembunyikan
- **Stego object** — hasilnya, gambar yang sudah berisi pesan

**Teknik 1: menempel di ekor (*trailer append*)**

Yang paling sederhana, dan **paling sering dijumpai**.

Format gambar punya **penanda akhir**. JPEG diakhiri \`FF D9\`, PNG diakhiri potongan \`IEND\`. Program penampil gambar **berhenti membaca di situ**.

Jadi apa pun yang ditempel **sesudahnya** akan **tidak terlihat** — gambarnya tampil normal, tanpa cacat sedikit pun.

Di Windows caranya semudah \`copy /b gambar.jpg + rahasia.txt keluar.jpg\`.

**Kelemahannya fatal.** Datanya ada di sana **mentah-mentah**, tidak diubah sama sekali. Cukup buka dengan penyunting heksa, jalankan \`strings\`, atau bandingkan **ukuran berkas dengan posisi penanda akhirnya** — selisihnya langsung terlihat.

Percobaan di projek kuliah sendiri memakai teknik ini: dua berkas menyembunyikan **78 dan 229 byte teks biasa** setelah \`FF D9\`.

**Teknik 2: LSB (*Least Significant Bit*)**

Lebih halus. Nilai tiap piksel diubah **bit paling kanannya** saja.

Untuk kanal 8 bit bernilai \`10110101\`, mengubah bit terakhir menjadi \`10110100\` hanya menggeser nilainya dari 181 ke 180 — **selisih satu tingkat dari 256**. Mata manusia **tidak mungkin** menangkapnya.

**Kapasitasnya** = \`lebar × tinggi × jumlah kanal × bit per kanal ÷ 8\` byte.

Gambar 800×600 RGB dengan 1 bit per kanal memuat sekitar **175 KB** — lebih dari cukup untuk naskah panjang.

**Syarat mutlak: format harus lossless.** LSB **hanya bekerja pada PNG, BMP, dan TIFF**.

Kalau disimpan sebagai JPEG, kuantisasi akan **membuang bit-bit halus itu** — persis bit yang kamu pakai menyimpan pesan. Pesannya hancur. Ini sebab kegagalan yang paling sering terjadi bagi pemula.

**Teknik 3: steghide dan sejenisnya**

Menyisipkan ke dalam **koefisien DCT** JPEG, bukan ke piksel mentah, sehingga tahan terhadap kompresi JPEG. Ditambah **enkripsi dan sandi**.

Jauh lebih sulit dideteksi daripada dua cara sebelumnya, tetapi tetap **meninggalkan jejak statistik**.

**Cara membongkarnya**

**Bandingkan struktur dengan ukuran.** Cari penanda akhir format, lalu periksa apakah masih ada data sesudahnya. Ini menangkap seluruh trailer append **dalam sekejap**.

**Lihat bidang bit** (*bit plane*). Alat seperti **StegSolve** menampilkan bidang LSB saja. Pada gambar wajar, bidang itu **berupa derau acak**. Kalau muncul **bentuk, tulisan, atau batas tegas**, itu tanda kuat ada sisipan.

**Uji statistik.** Penyisipan LSB membuat pasangan nilai bersebelahan — 0 dan 1, 2 dan 3, dan seterusnya — **jumlahnya jadi setara**. Pada gambar wajar tidak begitu. Ini dasar **chi-square attack**.

**Bandingkan dengan aslinya**, kalau ada. Cara paling meyakinkan, dan paling jarang tersedia.

**Batas yang harus jujur diakui**

Steganografi yang dikerjakan dengan baik — muatan kecil, tersebar acak dengan kunci, dan sudah dienkripsi — bisa **sangat sulit dibuktikan**.

Yang bisa disimpulkan pemeriksa sering hanya *"ada kejanggalan statistik"*, **bukan** *"ini isi pesannya"*.

Karena itu di dunia nyata, penemuan sering datang dari **hal di luar berkasnya**: ditemukannya alat steganografi terpasang di komputer, sandi yang tercatat di tempat lain, atau berkas asli yang belum dihapus.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# KENAPA LSB TIDAK TERLIHAT -- dan kenapa JPEG merusaknya\n#\n# Satu kanal warna 8 bit:\n#\n#   1 0 1 1 0 1 0 1   = 181\n#   ^                   bit PALING BERARTI: ubah -> +/- 128\n#               ^       bit PALING TAK BERARTI: ubah -> +/- 1\n#\n#   1 0 1 1 0 1 0 0   = 180\n#\n# Selisih 1 dari 256 tingkat. Mata mustahil menangkapnya.\n#\n# TAPI: simpan sebagai JPEG, dan kuantisasi DCT membuang\n# justru detail terhalus -- persis bit yang kamu pakai.\n# Pesannya hancur total.\n#\n# LSB HANYA bekerja pada format lossless: PNG, BMP, TIFF.',
      penjelasan: `
Di sinilah dua mata kuliah bertemu, dan pemahamannya saling mengunci.

Ingat kompresi lossy di Teknologi Multimedia: JPEG membuang informasi yang **tidak disadari mata**. Ia bekerja dengan mengubah blok piksel menjadi koefisien DCT, lalu **membulatkan koefisien pola halus dengan pembagi yang besar**.

Sekarang perhatikan apa artinya bagi LSB.

LSB menyimpan pesan di **perubahan sehalus mungkin** — persis satu tingkat dari 256. Dan JPEG dirancang khusus untuk **membuang perubahan sehalus itu**, karena menurut ukurannya perubahan itu **tidak berarti apa-apa**.

Jadi keduanya **mengincar tempat yang sama persis**: LSB menaruh pesan di sana, JPEG membersihkannya.

Ini bukan kebetulan atau kelemahan yang bisa diperbaiki. Keduanya berangkat dari kenyataan yang sama — **bit terakhir hampir tidak berpengaruh pada penglihatan** — dan menarik kesimpulan yang berlawanan:

- **LSB** menyimpulkan: *"berarti aman diubah"*
- **JPEG** menyimpulkan: *"berarti aman dibuang"*

Karena itu kegagalan paling lazim bagi pemula bukan salah kode. Ia menyisipkan pesan dengan benar, gambarnya terlihat sempurna, lalu **menyimpannya sebagai JPEG** — dan pesannya lenyap tanpa satu pun pesan galat.

Sekarang **kenapa LSB tetap bisa dibongkar**, meski mata tidak bisa melihatnya.

Pada foto biasa, bit terakhir tiap piksel adalah **derau** — pengaruh sensor kamera, pembulatan, cahaya. Sifatnya acak, **tetapi acak dengan cara tertentu**.

Ketika kamu menulis data ke sana, kamu menggantinya dengan **keacakan jenis lain**. Dan kalau muatanmu berupa teks biasa yang belum dienkripsi, ia bahkan **tidak acak sama sekali** — huruf ASCII punya pola kuat, misalnya bit tertinggi hampir selalu nol.

Uji chi-square menangkap ini dengan memeriksa **pasangan nilai bersebelahan**. Penyisipan LSB membuat jumlah piksel bernilai 0 dan 1 menjadi **hampir setara**, begitu pula 2 dan 3, dan seterusnya — karena bit terakhirlah yang ditimpa.

Pada gambar wajar, **tidak ada alasan** kedua nilai itu seimbang. Ketimpangannya justru yang normal.

Jadi: **mata tidak bisa melihatnya, tetapi statistik bisa.**
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Steganografi: menyembunyikan, lalu membongkar
# Semua dibuat dari nol -- tanpa pustaka luar
# ============================================
import random


# --------------------------------------------
# 1. TRAILER APPEND: teknik paling sederhana
# --------------------------------------------
print("--- teknik 1: menempel di ekor berkas ---")

# JPEG kecil buatan: penanda awal FFD8FF ... penanda akhir FFD9
gambar = bytes([0xFF, 0xD8, 0xFF, 0xE0]) + bytes(range(60)) + bytes([0xFF, 0xD9])
pesan = b"Kunci cadangan ada di laci kedua sebelah kiri. Jangan beri tahu siapa-siapa ya"

stego = gambar + pesan

print("  gambar asli   : %d byte" % len(gambar))
print("  pesan         : %d byte" % len(pesan))
print("  hasil (stego) : %d byte" % len(stego))
print("")
print("  Program penampil gambar BERHENTI di penanda FFD9,")
print("  jadi tambahan di belakangnya tidak pernah terlihat.")


# --------------------------------------------
# 2. Membongkarnya: bandingkan struktur vs ukuran
# --------------------------------------------
def periksa_ekor(data):
    """Cari penanda akhir format, lihat apakah ada sisa sesudahnya."""
    if data[:3] == b"\xff\xd8\xff":
        i = data.rfind(b"\xff\xd9")
        return ("JPEG", i + 2 if i != -1 else None)
    if data[:4] == b"\x89PNG":
        i = data.rfind(b"IEND")
        return ("PNG", i + 8 if i != -1 else None)
    return (None, None)


print("")
print("--- membongkar teknik 1 ---")
for nama, data in [("gambar asli", gambar), ("gambar stego", stego)]:
    jenis, akhir = periksa_ekor(data)
    sisa = len(data) - akhir
    print("  " + nama.ljust(14) + "jenis %s, akhir sah di byte %d, ukuran %d"
          % (jenis, akhir, len(data)))
    if sisa > 0:
        ekor = data[akhir:]
        cetak = sum(1 for c in ekor if 32 <= c < 127 or c in (10, 13))
        jenis_sisa = "TEKS BIASA" if cetak / len(ekor) > 0.85 else "data biner"
        print("      -> ADA SISA %d byte (%s)" % (sisa, jenis_sisa))
        print("      -> isinya: " + ekor[:46].decode("utf-8", "replace") + "...")
    else:
        print("      -> tidak ada sisa, bersih")

print("")
print("  Ketahuan dalam sekejap. Datanya ada di sana MENTAH,")
print("  tidak diubah sama sekali. Cukup satu perbandingan")
print("  antara posisi penanda akhir dan ukuran berkas.")


# --------------------------------------------
# 3. LSB: menyisipkan ke bit paling tak berarti
# --------------------------------------------
print("")
print("--- teknik 2: LSB (Least Significant Bit) ---")

def buat_gambar(lebar, tinggi, benih=7):
    """Gambar RGB buatan dengan gradasi + sedikit derau,
       menirukan sifat foto sungguhan."""
    acak = random.Random(benih)
    piksel = bytearray()
    for y in range(tinggi):
        for x in range(lebar):
            dasar = (x * 255) // max(lebar - 1, 1)
            for k in range(3):
                nilai = dasar + acak.randint(-12, 12) + k * 7
                piksel.append(max(0, min(255, nilai)))
    return piksel


def sisip_lsb(piksel, pesan):
    """Menaruh panjang pesan (32 bit) lalu isinya, 1 bit per kanal."""
    bit = []
    for b in len(pesan).to_bytes(4, "big") + pesan:
        for i in range(7, -1, -1):
            bit.append((b >> i) & 1)
    if len(bit) > len(piksel):
        raise ValueError("pesan terlalu besar untuk gambar ini")
    hasil = bytearray(piksel)
    for i, b in enumerate(bit):
        hasil[i] = (hasil[i] & 0xFE) | b       # timpa bit terakhir
    return hasil


def ambil_lsb(piksel):
    def bit_ke_byte(bit):
        return bytes(int("".join(map(str, bit[i:i+8])), 2)
                     for i in range(0, len(bit), 8))
    panjang = int.from_bytes(bit_ke_byte([p & 1 for p in piksel[:32]]), "big")
    mulai, habis = 32, 32 + panjang * 8
    return bit_ke_byte([p & 1 for p in piksel[mulai:habis]])


LEBAR, TINGGI = 120, 90
asli = buat_gambar(LEBAR, TINGGI)
rahasia = ("Pertemuan dipindah ke perpustakaan lantai dua, hari Kamis "
           "jam empat sore. Bawa buku catatan yang bersampul biru.").encode("utf-8")

kapasitas = LEBAR * TINGGI * 3 // 8
print("  gambar        : %d x %d RGB" % (LEBAR, TINGGI))
print("  kapasitas     : %d x %d x 3 bit / 8 = %d byte"
      % (LEBAR, TINGGI, kapasitas))
print("  pesan         : %d byte (%.2f%% dari kapasitas)"
      % (len(rahasia), len(rahasia) / kapasitas * 100))

hasil = sisip_lsb(asli, rahasia)

# --------------------------------------------
# 4. Seberapa besar kerusakannya?
# --------------------------------------------
beda = [(i, a, b) for i, (a, b) in enumerate(zip(asli, hasil)) if a != b]
maks = max((abs(a - b) for _, a, b in beda), default=0)

print("")
print("--- seberapa besar gambar berubah? ---")
print("  kanal yang berubah : %d dari %d (%.2f%%)"
      % (len(beda), len(asli), len(beda) / len(asli) * 100))
print("  perubahan TERBESAR : %d tingkat dari 256" % maks)
print("")
print("  Beberapa contoh perubahan:")
for i, a, b in beda[:5]:
    print("      kanal %-6d %3d (%s)  ->  %3d (%s)"
          % (i, a, format(a, "08b"), b, format(b, "08b")))

print("")
print("  Hanya bit paling KANAN yang berbeda. Nilainya bergeser")
print("  satu tingkat dari 256 -- mata mustahil menangkapnya.")

pulih = ambil_lsb(hasil)
print("")
print("  pesan dipulihkan: " + pulih.decode("utf-8")[:52] + "...")
print("  utuh? " + str(pulih == rahasia))


# --------------------------------------------
# 5. Membongkar LSB dengan uji statistik
# --------------------------------------------
def uji_pasangan(piksel, contoh=None):
    """Penyisipan LSB membuat pasangan nilai bersebelahan
       (0-1, 2-3, 4-5, ...) jumlahnya jadi setara."""
    data = piksel if contoh is None else piksel[:contoh]
    hitung = [0] * 256
    for p in data:
        hitung[p] += 1
    ketimpangan = []
    for v in range(0, 256, 2):
        a, b = hitung[v], hitung[v + 1]
        if a + b >= 20:                      # abaikan yang datanya sedikit
            ketimpangan.append(abs(a - b) / (a + b))
    return sum(ketimpangan) / len(ketimpangan) if ketimpangan else 0.0


N = len(rahasia) * 8 + 32          # bagian yang benar-benar disisipi
print("")
print("--- membongkar LSB: uji ketimpangan pasangan ---")
print("  Gagasannya: LSB menimpa bit terakhir, sehingga jumlah")
print("  piksel bernilai 0 dan 1 jadi setara, begitu pula 2 dan 3,")
print("  dan seterusnya. Pada gambar wajar tidak ada alasan")
print("  keduanya seimbang.")
print("")

for nama, piks in [("gambar asli", asli), ("gambar stego", hasil)]:
    seluruh = uji_pasangan(piks)
    awal = uji_pasangan(piks, N)
    print("  " + nama.ljust(15) +
          "ketimpangan seluruh gambar %.4f   bagian awal %.4f"
          % (seluruh, awal))

print("")
print("  Ketimpangan bagian awal gambar stego JAUH lebih rendah --")
print("  itulah tanda penyisipan. Pemeriksa tidak perlu melihat")
print("  gambarnya sama sekali; angkanya sudah bicara.")
print("")
print("  Perhatikan juga: kalau seluruh gambar dirata-rata,")
print("  tandanya MELEMAH karena bagian yang tidak disisipi ikut")
print("  terhitung. Karena itu uji dilakukan per bagian, bukan")
print("  atas seluruh gambar sekaligus.")


# --------------------------------------------
# 6. Kapasitas berbagai ukuran gambar
# --------------------------------------------
print("")
print("--- kapasitas LSB berbagai ukuran ---")
UKURAN = [
    ("Ikon      64 x 64",     64,   64,  3, 1),
    ("Kecil    320 x 240",   320,  240,  3, 1),
    ("Sedang   800 x 600",   800,  600,  3, 1),
    ("Full HD 1920 x 1080", 1920, 1080,  3, 1),
    ("Full HD, 2 bit/kanal",1920, 1080,  3, 2),
]
print("  " + "gambar".ljust(24) + "kapasitas".rjust(12) +
      "  kira-kira setara")
for nama, w, h, kanal, bit in UKURAN:
    byte = w * h * kanal * bit // 8
    if byte < 1024:
        besar = "%d byte" % byte
    elif byte < 1024 * 1024:
        besar = "%.1f KB" % (byte / 1024)
    else:
        besar = "%.2f MB" % (byte / 1024 / 1024)
    halaman = byte / 2000            # ~2000 karakter per halaman
    print("  " + nama.ljust(24) + besar.rjust(12) +
          "  %.0f halaman teks" % halaman)

print("")
print("  Makin banyak bit per kanal, makin besar kapasitasnya --")
print("  tapi makin terlihat juga. Pada 2 bit, perubahan bisa")
print("  mencapai 3 tingkat; pada 4 bit sudah 15 tingkat dan")
print("  gambarnya mulai tampak berbintik.")


# --------------------------------------------
# 7. Kenapa JPEG merusak LSB
# --------------------------------------------
print("")
print("--- kenapa LSB hancur kalau disimpan sebagai JPEG ---")

def tiru_kuantisasi(piksel, bagi):
    """Meniru pembulatan kasar yang dilakukan kuantisasi JPEG."""
    return bytearray(min(255, round(p / bagi) * bagi) for p in piksel)


print("  " + "pembagi".rjust(8) + "  bit terakhir yang selamat" +
      "        pesan pulih?")
for bagi in [1, 2, 4, 8]:
    rusak = tiru_kuantisasi(hasil, bagi)
    selamat = sum(1 for a, b in zip(hasil[:N], rusak[:N])
                  if (a & 1) == (b & 1))
    persen = selamat / N * 100
    try:
        pulih2 = ambil_lsb(rusak)
        ok = "YA" if pulih2 == rahasia else "tidak (isinya kacau)"
    except Exception:
        ok = "tidak (gagal dibaca)"
    print("  " + str(bagi).rjust(8) + ("  %.1f%%" % persen).rjust(24) +
          "        " + ok)

print("")
print("  Pembagi 1 berarti tidak ada pembulatan -- itulah format")
print("  LOSSLESS seperti PNG, dan pesannya utuh.")
print("  Begitu ada pembulatan sekecil apa pun, bit terakhir")
print("  langsung berantakan dan pesannya lenyap.")
print("")
print("  LSB menaruh pesan di tempat yang justru DIRANCANG")
print("  untuk dibuang oleh JPEG. Keduanya berangkat dari")
print("  kenyataan yang sama -- bit terakhir hampir tak")
print("  berpengaruh pada penglihatan -- lalu menarik")
print("  kesimpulan yang berlawanan.")


# --------------------------------------------
# 8. Membandingkan ketiga teknik
# --------------------------------------------
print("")
print("--- membandingkan teknik ---")
TEKNIK = [
    ("Trailer append", "sangat mudah", "sangat mudah",
     "tidak terbatas", "hex editor / strings"),
    ("LSB",            "mudah",        "sedang",
     "1/8 ukuran piksel", "bidang bit & uji chi-square"),
    ("steghide (DCT)", "perlu alat",   "sulit",
     "kecil",           "jejak statistik + alat terpasang"),
]
print("  " + "teknik".ljust(17) + "membuat".ljust(14) +
      "mendeteksi".ljust(13) + "kapasitas".ljust(20) + "cara membongkar")
for nama, buat, deteksi, kap, bongkar in TEKNIK:
    print("  " + nama.ljust(17) + buat.ljust(14) + deteksi.ljust(13) +
          kap.ljust(20) + bongkar)

print("")
print("  Yang harus jujur diakui: steganografi yang dikerjakan")
print("  dengan baik -- muatan kecil, tersebar acak dengan kunci,")
print("  dan sudah dienkripsi -- bisa SANGAT sulit dibuktikan.")
print("")
print("  Pemeriksa sering cuma bisa menyimpulkan 'ada kejanggalan")
print("  statistik', BUKAN 'ini isi pesannya'. Karena itu di dunia")
print("  nyata penemuan sering datang dari luar berkasnya:")
print("  alat steganografi yang terpasang di komputer, sandi yang")
print("  tercatat di tempat lain, atau berkas asli yang belum dihapus.")`
  },

  output: `--- teknik 1: menempel di ekor berkas ---
  gambar asli   : 66 byte
  pesan         : 78 byte
  hasil (stego) : 144 byte

  Program penampil gambar BERHENTI di penanda FFD9,
  jadi tambahan di belakangnya tidak pernah terlihat.

--- membongkar teknik 1 ---
  gambar asli   jenis JPEG, akhir sah di byte 66, ukuran 66
      -> tidak ada sisa, bersih
  gambar stego  jenis JPEG, akhir sah di byte 66, ukuran 144
      -> ADA SISA 78 byte (TEKS BIASA)
      -> isinya: Kunci cadangan ada di laci kedua sebelah kiri....

  Ketahuan dalam sekejap. Datanya ada di sana MENTAH,
  tidak diubah sama sekali. Cukup satu perbandingan
  antara posisi penanda akhir dan ukuran berkas.

--- teknik 2: LSB (Least Significant Bit) ---
  gambar        : 120 x 90 RGB
  kapasitas     : 120 x 90 x 3 bit / 8 = 4050 byte
  pesan         : 112 byte (2.77% dari kapasitas)

--- seberapa besar gambar berubah? ---
  kanal yang berubah : 471 dari 32400 (1.45%)
  perubahan TERBESAR : 1 tingkat dari 256

  Beberapa contoh perubahan:
      kanal 6        9 (00001001)  ->    8 (00001000)
      kanal 8       17 (00010001)  ->   16 (00010000)
      kanal 15      11 (00001011)  ->   10 (00001010)
      kanal 18       7 (00000111)  ->    6 (00000110)
      kanal 19       9 (00001001)  ->    8 (00001000)

  Hanya bit paling KANAN yang berbeda. Nilainya bergeser
  satu tingkat dari 256 -- mata mustahil menangkapnya.

  pesan dipulihkan: Pertemuan dipindah ke perpustakaan lantai dua, hari ...
  utuh? True

--- membongkar LSB: uji ketimpangan pasangan ---
  Gagasannya: LSB menimpa bit terakhir, sehingga jumlah
  piksel bernilai 0 dan 1 jadi setara, begitu pula 2 dan 3,
  dan seterusnya. Pada gambar wajar tidak ada alasan
  keduanya seimbang.

  gambar asli    ketimpangan seluruh gambar 0.0648   bagian awal 0.7333
  gambar stego   ketimpangan seluruh gambar 0.0649   bagian awal 0.2000

  Ketimpangan bagian awal gambar stego JAUH lebih rendah --
  itulah tanda penyisipan. Pemeriksa tidak perlu melihat
  gambarnya sama sekali; angkanya sudah bicara.

  Perhatikan juga: kalau seluruh gambar dirata-rata,
  tandanya MELEMAH karena bagian yang tidak disisipi ikut
  terhitung. Karena itu uji dilakukan per bagian, bukan
  atas seluruh gambar sekaligus.

--- kapasitas LSB berbagai ukuran ---
  gambar                     kapasitas  kira-kira setara
  Ikon      64 x 64             1.5 KB  1 halaman teks
  Kecil    320 x 240           28.1 KB  14 halaman teks
  Sedang   800 x 600          175.8 KB  90 halaman teks
  Full HD 1920 x 1080         759.4 KB  389 halaman teks
  Full HD, 2 bit/kanal         1.48 MB  778 halaman teks

  Makin banyak bit per kanal, makin besar kapasitasnya --
  tapi makin terlihat juga. Pada 2 bit, perubahan bisa
  mencapai 3 tingkat; pada 4 bit sudah 15 tingkat dan
  gambarnya mulai tampak berbintik.

--- kenapa LSB hancur kalau disimpan sebagai JPEG ---
   pembagi  bit terakhir yang selamat        pesan pulih?
         1                  100.0%        YA
         2                   58.5%        tidak (isinya kacau)
         4                   56.6%        tidak (isinya kacau)
         8                   56.5%        tidak (isinya kacau)

  Pembagi 1 berarti tidak ada pembulatan -- itulah format
  LOSSLESS seperti PNG, dan pesannya utuh.
  Begitu ada pembulatan sekecil apa pun, bit terakhir
  langsung berantakan dan pesannya lenyap.

  LSB menaruh pesan di tempat yang justru DIRANCANG
  untuk dibuang oleh JPEG. Keduanya berangkat dari
  kenyataan yang sama -- bit terakhir hampir tak
  berpengaruh pada penglihatan -- lalu menarik
  kesimpulan yang berlawanan.

--- membandingkan teknik ---
  teknik           membuat       mendeteksi   kapasitas           cara membongkar
  Trailer append   sangat mudah  sangat mudah tidak terbatas      hex editor / strings
  LSB              mudah         sedang       1/8 ukuran piksel   bidang bit & uji chi-square
  steghide (DCT)   perlu alat    sulit        kecil               jejak statistik + alat terpasang

  Yang harus jujur diakui: steganografi yang dikerjakan
  dengan baik -- muatan kecil, tersebar acak dengan kunci,
  dan sudah dienkripsi -- bisa SANGAT sulit dibuktikan.

  Pemeriksa sering cuma bisa menyimpulkan 'ada kejanggalan
  statistik', BUKAN 'ini isi pesannya'. Karena itu di dunia
  nyata penemuan sering datang dari luar berkasnya:
  alat steganografi yang terpasang di komputer, sandi yang
  tercatat di tempat lain, atau berkas asli yang belum dihapus.`,

  proyek: [
    {
      nama: 'Eksperimen steganografi mandiri (praktik Komputer Forensik)',
      isi: `Eksperimen ini mencoba beberapa cara menyembunyikan dan merusak, dan hasilnya bisa dibaca seperti bahan latihan steganalisis.

| Berkas | Perubahan | Akibat |
|---|---|---|
| Gambar A \`_secret\` | +78 byte teks setelah penanda akhir FF D9 | tampilan normal |
| Gambar B \`_secret\` | +229 byte teks setelah FF D9 | tampilan normal |
| Gambar A \`_error\` | sekitar 117 byte teks menimpa data gambar mulai offset 7.764 | gambar terbuka, tetapi ada pita kotak-kotak rusak dan warnanya bergeser setelahnya |
| Gambar B \`_error\` | 172 byte awal diganti 158 byte teks | tidak dikenali sebagai JPEG |

Dua berkas \`_secret\` ternyata menyembunyikan pesannya dengan cara **menempel**, sehingga pesannya terbaca polos dengan penampil heksadesimal atau perintah \`strings\`, tanpa kata sandi. Berkas \`_stegsolve\` adalah hasil memeriksa lapisan bit dengan StegSolve. Di folder yang sama tersimpan catatan sintaks \`steghide embed\` dan \`steghide extract\`. Langkah lanjutan: menyembunyikan pesan yang sama dengan steghide, lalu membandingkan. Dengan steghide, tidak ada data setelah FF D9, pesannya terenkripsi, dan pemeriksa harus beralih ke analisis statistik.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyisipkan pesan dengan LSB lalu menyimpan hasilnya sebagai JPEG.',
      kenapa: 'Kuantisasi JPEG dirancang membuang perubahan paling halus pada gambar, dan itu persis tempat LSB menaruh pesannya. Gambarnya terlihat sempurna dan tidak ada pesan galat sama sekali, tetapi muatannya sudah hancur.',
      benar: 'Simpan hasil penyisipan LSB dalam format lossless seperti PNG, BMP, atau TIFF. Untuk JPEG, pakai alat yang menyisipkan ke koefisien DCT seperti steghide.'
    },
    {
      salah: 'Menganggap steganografi sama dengan kriptografi.',
      kenapa: 'Kriptografi menyembunyikan isi pesan sementara orang tahu pesannya ada, sedangkan steganografi menyembunyikan keberadaannya. Kalau penyembunyian ketahuan dan pesannya tidak dienkripsi, isinya langsung terbaca seluruhnya.',
      benar: 'Gabungkan keduanya: enkripsi pesannya dulu, baru sembunyikan. Kalau penyembunyiannya gagal, isinya masih terlindungi.'
    },
    {
      salah: 'Mengandalkan trailer append untuk menyembunyikan sesuatu yang penting.',
      kenapa: 'Datanya tersimpan mentah tanpa diubah sedikit pun setelah penanda akhir format. Membandingkan posisi penanda akhir dengan ukuran berkas langsung memperlihatkan selisihnya, dan perintah strings sudah cukup untuk membacanya.',
      benar: 'Kalau memang perlu menyembunyikan, pakai teknik yang mengubah isi berkas dan enkripsi muatannya. Trailer append hanya cocok untuk latihan dan permainan tebak-tebakan.'
    },
    {
      salah: 'Menaikkan jumlah bit per kanal supaya kapasitasnya besar.',
      kenapa: 'Pada satu bit perubahannya paling banyak satu tingkat dari 256 dan tak terlihat, tetapi pada dua bit sudah tiga tingkat dan pada empat bit mencapai lima belas tingkat. Gambarnya mulai tampak berbintik, terutama di bidang warna rata seperti langit.',
      benar: 'Tetap pada satu bit per kanal dan pilih gambar pembawa yang lebih besar kalau butuh kapasitas lebih.'
    },
    {
      salah: 'Menguji seluruh gambar sekaligus saat mencari jejak penyisipan LSB.',
      kenapa: 'Muatan biasanya hanya mengisi sebagian awal gambar, sehingga bagian yang tidak disisipi ikut terhitung dan melemahkan tandanya. Gambar yang jelas disisipi bisa terlihat wajar kalau dirata-rata utuh.',
      benar: 'Uji per bagian atau per blok, lalu bandingkan hasilnya antar-bagian. Ketimpangan yang jatuh tiba-tiba di satu wilayah justru itulah temuannya.'
    },
    {
      salah: 'Menyimpulkan bahwa gambar pasti berisi pesan hanya karena uji statistiknya janggal.',
      kenapa: 'Kejanggalan statistik bisa muncul dari pengolahan gambar yang wajar, penyuntingan, atau kompresi ulang. Hasil uji menunjukkan kecurigaan, bukan bukti isi, dan tidak bisa menyebutkan pesannya apa.',
      benar: 'Perlakukan hasil uji sebagai petunjuk untuk pencarian lanjutan, dan cari penguat di luar berkasnya seperti alat steganografi yang terpasang atau berkas aslinya.'
    }
  ],

  analogi: `Bayangkan kamu ingin menyelundupkan pesan keluar dari sebuah gedung yang dijaga.

**Kriptografi** adalah menulis pesan dalam **sandi rahasia**, lalu menyerahkannya ke penjaga. Ia melihat kertas penuh huruf aneh dan langsung tahu **ada sesuatu yang disembunyikan**. Ia mungkin tidak bisa membacanya — tetapi ia bisa **menyitanya**, atau menahanmu sampai kamu bicara.

**Steganografi** adalah menyerahkan **resep masakan yang benar-benar biasa**. Penjaga membacanya, merasa bosan, dan melambaikan tangan menyuruhmu lewat. Ia bahkan **tidak tahu ada yang perlu dicari**.

Sekarang tiga cara menyembunyikannya, dari yang paling ceroboh.

**Trailer append** adalah menulis pesan rahasia **di halaman belakang resep itu**.

Penjaga membaca resepnya, sampai di kata "sajikan hangat", dan berhenti — karena resepnya memang sudah selesai. Ia tidak membalik halaman.

Ini **berhasil**, tetapi hanya karena penjaganya tidak memeriksa. Siapa pun yang **menimbang buku resep itu** akan langsung tahu ada halaman tambahan. Tidak ada kepintaran di dalamnya sama sekali.

**LSB** jauh lebih halus: kamu menulis resep asli, tetapi **menggeser satu huruf** di sana-sini dengan pola tertentu. "Garam" jadi "Garam" dengan spasi ganda. Titik yang sedikit lebih tebal.

Resepnya **tetap terbaca sempurna**. Penjaga membacanya dan tidak merasa ada yang aneh, karena memang **tidak ada yang aneh untuk dibaca**.

Tetapi inilah kelemahannya: kalau ada yang **menghitung** — berapa spasi ganda, di mana saja titik tebalnya — polanya akan **menonjol**. Tulisan manusia tidak pernah serapi atau seteratur itu dalam hal-hal yang tidak ia pikirkan.

**Mata tidak melihatnya. Hitungan melihatnya.**

Dan sekarang bagian yang paling penting untuk dipahami: **kenapa menyalin ulang resep itu memusnahkan pesannya**.

Bayangkan penjaga menyuruh juru tulis **menyalin ulang** resepmu dengan tulisan rapi sebelum diloloskan. Juru tulis itu tidak berniat merusak apa pun — ia justru **membereskan**: spasi ganda jadi tunggal, titik dirapikan, huruf disamakan.

Setiap hal yang ia bereskan adalah **tempat pesanmu berada**.

Itulah **menyimpan sebagai JPEG**. Ia tidak menghapus pesanmu dengan sengaja. Ia cuma merapikan hal-hal kecil yang menurutnya **tidak ada artinya** — dan kamu menaruh seluruh pesanmu tepat di sana.`,

  latihan: [
    'Jelaskan perbedaan steganografi dan kriptografi, dan jelaskan kenapa keduanya sering dipakai bersamaan.',
    'Sebutkan arti istilah cover, payload, dan stego object.',
    'Jelaskan cara kerja teknik trailer append, dan tulis langkah paling cepat untuk membongkarnya.',
    'Hitung kapasitas LSB untuk gambar 1280 x 720 RGB dengan 1 bit per kanal, dan nyatakan hasilnya dalam kilobyte.',
    'Jelaskan kenapa LSB hanya bekerja pada format lossless, dengan mengaitkannya pada kuantisasi DCT yang kamu pelajari di Teknologi Multimedia.',
    'Jelaskan gagasan di balik uji ketimpangan pasangan nilai, dan kenapa penyisipan LSB membuat pasangan itu jadi setara.',
    'Jelaskan kenapa uji statistik sebaiknya dilakukan per bagian gambar, bukan atas seluruh gambar sekaligus.',
    'Jelaskan batas kemampuan pemeriksa terhadap steganografi yang dikerjakan dengan baik, dan sebutkan dari mana penemuan biasanya datang di dunia nyata.'
  ],
  kunci: [
    {
      petunjuk: 'Yang satu menyembunyikan isinya. Yang lain menyembunyikan bahwa ada sesuatu.',
      jawab: `| | Kriptografi | Steganografi |
|---|---|---|
| Yang disembunyikan | **isi** pesan | **keberadaan** pesan |
| Orang lain tahu ada pesan? | ya | tidak |
| Kalau ketahuan | isinya tetap aman | isinya langsung terbaca |

**Kenapa digabung:** masing-masing menutup kelemahan yang lain. Pesannya dienkripsi dulu, lalu disembunyikan. Kalau tempat persembunyiannya ditemukan, isinya masih terkunci.

Ada manfaat tambahan. Hasil enkripsi terlihat seperti angka acak, sehingga lebih mirip derau alami di gambar daripada teks biasa.`
    },
    {
      petunjuk: 'Wadahnya, isinya, dan gabungannya.',
      jawab: `- **Cover**: berkas pembawa yang tampak biasa, misalnya foto pemandangan
- **Payload**: pesan yang disembunyikan
- **Stego object**: hasilnya, yaitu foto yang sudah berisi pesan

**cover + payload = stego object**

Untuk pemeriksa, temuan terbaik adalah **cover aslinya**. Dengan membandingkan keduanya, perubahannya langsung terlihat. Karena itu orang yang berhati-hati menghapus cover-nya, dan pemeriksa mencarinya di berkas yang terhapus.`
    },
    {
      petunjuk: 'Di mana program penampil gambar berhenti membaca? Lalu bandingkan dengan ukuran berkasnya.',
      jawab: `**Cara kerjanya:** JPEG punya penanda akhir, \`FF D9\`. Penampil gambar berhenti membaca di sana. Data yang ditempelkan sesudahnya tidak pernah ditampilkan, dan gambarnya tetap normal.`,
      bahasa: 'python',
      kode: `gambar = b"\\xff\\xd8\\xff\\xe0" + bytes(range(100)) + b"\\xff\\xd9"
stego = gambar + b"kumpul jam tujuh"

for nama, b in (("asli", gambar), ("stego", stego)):
    akhir = b.rfind(b"\\xff\\xd9") + 2
    print(f"{nama:<6} ukuran {len(b)}, gambar berakhir di {akhir}, sisa {len(b) - akhir} byte", b[akhir:])`,
      keluaran: `asli   ukuran 106, gambar berakhir di 106, sisa 0 byte b''
stego  ukuran 122, gambar berakhir di 106, sisa 16 byte b'kumpul jam tujuh'`,
      catatan: `**Langkah tercepat:** bandingkan letak penanda akhir dengan ukuran berkas. Kalau masih ada byte sesudahnya, periksa isinya. Perintah \`strings\` sering langsung menampilkannya.

Data tambahan belum tentu mencurigakan. Beberapa ponsel menempelkan video pendek di belakang fotonya.`
    },
    {
      petunjuk: 'Lebar × tinggi × 3 bit, bagi 8, bagi 1.024.',
      jawab: `1280 × 720 × 3 = 2.764.800 bit

2.764.800 / 8 = 345.600 byte = **337,5 KB**

Itu cukup untuk sekitar 170 halaman teks.

Kapasitas penuh sebaiknya tidak dipakai. Makin penuh, makin mudah ketahuan lewat statistik. Pesan 1 persen dari kapasitas jauh lebih aman daripada 90 persen.`
    },
    {
      petunjuk: 'Tahap mana dalam JPEG yang membulatkan? Bit mana yang pertama hilang oleh pembulatan?',
      jawab: `LSB menyimpan pesan di **bit terakhir** setiap nilai, yaitu selisih satu tingkat dari 256.

JPEG mengubah gambar ke koefisien DCT, lalu **membagi dan membulatkannya**. Setelah dikembalikan, setiap piksel bergeser beberapa tingkat dari aslinya. Tidak terlihat oleh mata, tetapi cukup untuk mengubah bit terakhir secara acak.`,
      bahasa: 'python',
      kode: `pesan = [1, 0, 1, 1, 0, 0, 1, 0]
piksel = [(v & ~1) | b for v, b in zip([181, 90, 77, 143, 200, 61, 118, 33], pesan)]
for bagi in (1, 2, 4):
    hasil = [round(p / bagi) * bagi for p in piksel]
    print(f"dibagi {bagi}: bit terakhir {[h & 1 for h in hasil]}, geseran terbesar {max(abs(a - b) for a, b in zip(piksel, hasil))}")
print("pesan    : bit terakhir", pesan)`,
      keluaran: `dibagi 1: bit terakhir [1, 0, 1, 1, 0, 0, 1, 0], geseran terbesar 0
dibagi 2: bit terakhir [0, 0, 0, 0, 0, 0, 0, 0], geseran terbesar 1
dibagi 4: bit terakhir [0, 0, 0, 0, 0, 0, 0, 0], geseran terbesar 2
pesan    : bit terakhir [1, 0, 1, 1, 0, 0, 1, 0]`,
      catatan: `Pergeserannya paling banyak dua tingkat, dan seluruh pesannya hilang.

Keduanya bertolak dari kenyataan yang sama: mata tidak menyadari bit terakhir. LSB memanfaatkannya sebagai tempat sembunyi. JPEG memanfaatkannya sebagai hal yang boleh dibuang.`
    },
    {
      petunjuk: 'Menyisipkan bit hanya bisa memindahkan nilai 6 menjadi 7 atau 7 menjadi 6. Apa jadinya jumlah keduanya?',
      jawab: `Menimpa bit terakhir hanya bisa mengubah 6 menjadi 7, atau 7 menjadi 6. Tidak pernah menjadi 5 atau 8. Jadi 6 dan 7 adalah **satu pasangan**.

Di gambar asli, tidak ada alasan jumlah piksel bernilai 6 sama dengan yang bernilai 7. Setelah disisipi pesan, bit terakhirnya ditentukan oleh **pesan**, yang jumlah 0 dan 1-nya kira-kira seimbang.`,
      bahasa: 'python',
      kode: `import random

random.seed(5)
piksel = [6] * 900 + [7] * 300 + [8] * 200 + [9] * 700
stego = [(p & ~1) | random.getrandbits(1) for p in piksel]

for nama, d in (("asli", piksel), ("stego", stego)):
    j = [d.count(v) for v in (6, 7, 8, 9)]
    print(f"{nama:<6} jumlah nilai 6,7,8,9: {j}  ketimpangan {abs(j[0] - j[1]) / (j[0] + j[1]):.2f} dan {abs(j[2] - j[3]) / (j[2] + j[3]):.2f}")`,
      keluaran: `asli   jumlah nilai 6,7,8,9: [900, 300, 200, 700]  ketimpangan 0.50 dan 0.56
stego  jumlah nilai 6,7,8,9: [631, 569, 468, 432]  ketimpangan 0.05 dan 0.04`,
      catatan: 'Jumlah gabungan setiap pasangan tidak berubah. Yang berubah hanya pembagian di dalamnya, dan itulah yang diperiksa.'
    },
    {
      petunjuk: 'Pesan biasanya hanya mengisi sebagian kecil gambar. Apa jadinya kalau dirata-ratakan dengan sisanya?',
      jawab: `Pesan pendek hanya mengisi bagian awal. Kalau seluruh gambar dihitung sekaligus, bagian yang bersih jauh lebih banyak dan **menutupi** tandanya.

Di contoh pada halaman ini, ketimpangan seluruh gambar hampir sama antara yang asli (0,0648) dan yang berisi pesan (0,0649). Di bagian awalnya, bedanya 0,7333 melawan 0,2000.

**Pemeriksaan per bagian juga memberi tahu dua hal lain:** di mana pesannya, dan kira-kira seberapa panjang. Bagian yang setara berhenti di tempat pesannya berakhir.

Pengecualiannya: kalau pesannya disebar acak ke seluruh gambar, tidak ada bagian yang menonjol. Pemeriksaan per bagian tidak lagi menolong.`
    },
    {
      petunjuk: 'Apa yang tersisa kalau muatannya kecil, tersebar acak, dan terenkripsi?',
      jawab: `**Batasnya:** pemeriksa sering hanya bisa mengatakan "ada kejanggalan statistik". Ia tidak bisa menunjukkan isinya, dan kadang tidak bisa memastikan ada pesan.

Kalau muatannya sangat kecil, tandanya tenggelam di derau alami. Kalau terenkripsi, yang ditemukan hanyalah angka acak, yang tidak bisa dibedakan dari derau.

**Penemuan biasanya datang dari luar gambarnya:**

- program steganografi yang terpasang atau pernah diunduh
- gambar aslinya, yang masih tersimpan atau baru dihapus
- sandi yang ditulis di catatan
- dua orang yang rutin bertukar foto tanpa pernah membicarakannya

Laporkan apa adanya. "Tidak ditemukan tanda penyisipan" berbeda dengan "tidak ada pesan".`
    }
  ]
});


/* ------------------------------------------------------------
   TAMBAHAN dari referensi luar (tiga topik di bawah).

   Dua topik pertama berkas ini berasal dari projek kuliah
   sendiri. Tiga topik berikutnya disusun dari pokok bahasan
   yang berulang di beberapa RPS Forensik Digital kampus lain
   -- pemulihan data terhapus, forensik disk, validasi dan
   penyajian bukti -- ditambah pengetahuan umum.

   Seluruh "disk", berkas, dan cap waktu di program bawah
   adalah data TIRUAN yang dibangkitkan program itu sendiri,
   dengan penanda format (magic number) yang persis format
   aslinya. Tidak ada data orang sungguhan di dalamnya.
   ------------------------------------------------------------ */

TOPICS.push({
  id: 'forensik-carving',
  judul: 'Pemulihan Berkas Terhapus, Carving & Ruang Sisa',
  kategori: 'forensik',
  tag: ['berkas terhapus', 'file carving', 'magic number', 'fragmentasi', 'slack space', 'forensik disk'],
  ringkas: 'Menghapus berkas tidak menghapus isinya — cuma mencoret namanya dari daftar.',

  fungsi: `**Memulihkan berkas yang sudah dihapus, bahkan setelah daftar berkasnya ikut hilang — dan tahu kapan hasil pemulihan tidak boleh dipercaya.**

Terpakai di:

- **Pemeriksaan forensik disk** — berkas terhapus sering justru yang paling relevan, karena itulah yang ingin disembunyikan
- **Menyelamatkan data sendiri** setelah salah hapus atau salah format — prinsipnya sama, dan langkah pertamanya juga sama: berhenti menulis ke disk itu
- **Memahami kenapa "hapus" tidak aman** untuk data sensitif, dan apa yang sebenarnya dibutuhkan untuk menghapus dengan benar
- **Tugas akhir** bertema forensik digital atau pemulihan data
- **Menjual atau membuang perangkat lama** tanpa membocorkan isinya

Yang paling mengubah cara berpikir: **menghapus berkas cuma mencoret namanya dari daftar dan menandai tempatnya boleh dipakai ulang.** Isinya tidak disentuh sama sekali. Selama tempat itu belum ditimpa, berkasnya bisa dipulihkan utuh — dan hash-nya membuktikan tidak ada satu byte pun yang berubah.

Dan satu peringatan yang sama pentingnya: **hasil carving bisa salah tanpa terlihat salah.** Berkas yang terpecah di disk menghasilkan pemulihan yang berisi potongan berkas lain. Hash adalah satu-satunya cara memastikannya.`,
  feynman: {
    inti: `Menghapus berkas di komputer mirip mencabut kartu katalog di perpustakaan: bukunya masih di rak, hanya **petunjuk letaknya** yang hilang. Selama raknya belum diisi buku lain, bukunya bisa ditemukan kembali.

**Carving** mencari buku tanpa katalog. Caranya dengan mengenali **sampul depan dan belakang** setiap jenis berkas. JPEG selalu diawali byte FF D8 FF dan diakhiri FF D9. PNG diawali 89 50 4E 47. Carver menyisir disk byte demi byte, memotong dari sampul depan sampai sampul belakang, lalu menyimpannya sebagai berkas.

Kelemahannya juga dari situ. Kalau **sampul depannya rusak**, carver tidak mengenali berkasnya sama sekali. Kalau ada sesuatu **setelah sampul belakang**, carver biasanya memotongnya dan membuangnya.`,
    istilah: [
      { awam: 'kartu katalog', teknis: 'entri tabel berkas (MFT, FAT, inode)' },
      { awam: 'sampul depan', teknis: 'header / magic number (FF D8 FF)' },
      { awam: 'sampul belakang', teknis: 'footer / marker EOI (FF D9)' },
      { awam: 'memotong dari sampul ke sampul', teknis: 'file carving berbasis signature' },
      { awam: 'sisa ruang di ujung blok', teknis: 'slack space' },
      { awam: 'menambal sampul yang rusak', teknis: 'header repair' }
    ],
    uji: [
      'Kenapa berkas yang dihapus masih bisa dipulihkan?',
      'Apa yang terjadi pada carver bila header sebuah JPEG rusak?',
      'Kenapa data yang ditempel setelah FF D9 bisa hilang saat sebuah JPEG di-carve?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menjelaskan apa yang terjadi di disk saat berkas dihapus, memulihkan berkas dengan carving berdasarkan penanda format, memverifikasi hasilnya dengan hash, dan menemukan sisa data di ruang sisa klaster.',
    alat: ['Python untuk membuat citra disk tiruan dan carving', 'Flashdisk bekas yang boleh dikosongkan (untuk percobaan nyata)', 'Alat carving terbuka seperti PhotoRec atau Foremost bila tersedia'],
    langkah: [
      { judul: 'Berhenti menulis ke disk sebelum apa pun',
        isi: `Kalau berkas terhapus yang sedang dicari, setiap berkas baru yang ditulis ke disk itu bisa menimpanya — termasuk log dan berkas sementara yang ditulis sistem operasi sendiri.

Cabut medianya, dan kerjakan semuanya dari **citra** hasil salinan, bukan dari media aslinya.` },
      { judul: 'Buat citra disk sektor demi sektor',
        isi: `Salin seluruh isi media — termasuk ruang yang "kosong" — dengan alat seperti \`dd\` atau alat akuisisi forensik, melalui penghambat tulis.

Salinan berkas biasa tidak cukup: ia cuma menyalin berkas yang terlihat, dan justru melewatkan berkas terhapus serta ruang sisa.` },
      { judul: 'Periksa tabel direktori lebih dulu',
        isi: `Selama tabel direktorinya masih ada, entri berkas terhapus biasanya masih bisa dibaca — lengkap dengan nama, ukuran, dan lokasinya.

Ini cara pemulihan yang paling andal, karena lokasi dan ukurannya pasti. Carving baru dipakai bila tabelnya sudah hilang.` },
      { judul: 'Lakukan carving berdasarkan penanda format',
        isi: `Cari penanda kepala dan ekor tiap format di seluruh citra: \`FF D8 FF\` dan \`FF D9\` untuk JPEG, \`89 50 4E 47\` dan \`IEND\` untuk PNG, \`%PDF-\` dan \`%%EOF\` untuk PDF.

Perhatikan yang tidak bisa dipulihkan dengan cara ini: berkas teks biasa, yang tidak punya penanda apa pun.` },
      { judul: 'Verifikasi setiap hasil dengan hash',
        isi: `Kalau ada salinan pembanding — cadangan, lampiran surel, berkas di perangkat lain — bandingkan hash-nya.

Hasil yang hash-nya tidak cocok **tidak boleh** disebut "berkas yang dipulihkan" di laporan. Ia mungkin berisi potongan berkas lain.` },
      { judul: 'Waspadai fragmentasi',
        isi: `Kalau ukuran hasil carving jauh lebih besar dari yang wajar untuk formatnya, curigai fragmentasi: berkasnya terpecah dan carving naif ikut mengambil isi berkas lain di tengahnya.

Buka hasilnya. Gambar yang rusak mulai dari tengah hampir pasti terfragmentasi di titik itu.` },
      { judul: 'Periksa ruang sisa di ujung klaster',
        isi: `Untuk tiap berkas, bandingkan ukurannya dengan ukuran klaster yang ditempatinya. Selisihnya adalah ruang sisa, dan isinya bisa memuat potongan berkas lama.

Alat forensik menampilkan ruang sisa secara terpisah. Penjelajah berkas biasa tidak pernah menampilkannya.` },
      { judul: 'Hapus dengan benar saat kamu yang membuang perangkat',
        isi: `Untuk disk magnetik, menimpa seluruh isi sekali sudah cukup. Untuk SSD, gunakan perintah penghapusan aman bawaan perangkat atau enkripsi penuh sejak awal — penimpaan biasa tidak menjamin menyentuh seluruh sel karena SSD memindahkan data secara internal.

Yang tidak cukup untuk keduanya: menghapus berkas lalu mengosongkan tempat sampah.` }
    ],
    cek: [
      'Kamu bekerja dari citra disk, bukan dari media aslinya',
      'Setiap berkas hasil pemulihanmu disertai hash dan keterangan apakah ia cocok dengan pembanding',
      'Kamu bisa menjelaskan kenapa berkas teks biasa sulit dipulihkan dengan carving',
      'Kamu tahu cara menghapus data dengan benar untuk disk magnetik dan untuk SSD'
    ]
  },

  judulLogicSyntax: 'Bedah Kode — carving dari penanda, dan kapan hasilnya berbohong',

  konsep: `Bab ini dimulai dari fakta yang mengejutkan banyak orang: di hampir semua sistem berkas, **menghapus tidak menghapus**.

**Apa yang terjadi saat berkas dihapus**

Disk tiruan berisi empat berkas, lalu dua di antaranya dihapus:

| Berkas | Di penjelajah | Di tabel direktori | Di area data |
|---|---|---|---|
| foto.jpg | tidak terlihat | TERHAPUS | byte masih ada, hash cocok |
| denah.png | terlihat | aktif | utuh |
| laporan.pdf | tidak terlihat | TERHAPUS | byte masih ada, hash cocok |
| catatan.txt | terlihat | aktif | utuh |

Menghapus cuma mengubah **status entri** di tabel dan menandai klasternya **boleh dipakai ulang**. Isinya tidak disentuh sama sekali.

Alasannya sederhana: menulis nol ke seluruh isi berkas butuh waktu, dan sistem berkas tidak mau membuang waktu untuk sesuatu yang toh akan ditimpa kemudian. Menghapus berkas 4 GB selesai seketika justru karena isinya tidak disentuh.

Akibatnya: selama klasternya belum dipakai berkas lain, berkas "terhapus" bisa dipulihkan **utuh**, dan hash-nya membuktikan tidak ada satu byte pun yang berubah.

**Carving: tanpa daftar sama sekali**

Sekarang tabel direktorinya dihapus total — seperti format cepat. Tidak ada lagi nama, ukuran, maupun lokasi berkas.

Carving mencari berkas dari **isinya sendiri**: setiap format punya penanda kepala dan ekor yang tetap.

| Format | Kepala | Ekor |
|---|---|---|
| JPEG | \`FF D8 FF\` | \`FF D9\` |
| PNG | \`89 50 4E 47 0D 0A 1A 0A\` | \`IEND\` + CRC |
| PDF | \`%PDF-\` | \`%%EOF\` |

Hasil pada disk tiruan:

| Jenis | Offset | Ukuran | Cocok dengan asli? |
|---|---|---|---|
| JPEG | 2048 | 2606 | ya — foto.jpg |
| PNG | 5120 | 1920 | ya — denah.png |
| PDF | 7168 | 3116 | ya — laporan.pdf |

Ketiga berkas berformat biner pulih utuh, dikenali dari penandanya, bukan dari nama.

Perhatikan yang **tidak** kembali: **catatan.txt**. Teks biasa tidak punya penanda kepala atau ekor, jadi carving tidak tahu di mana ia mulai dan berakhir. Dan **nama** berkas hilang untuk semuanya — nama cuma pernah ada di tabel.

**Fragmentasi: carving naif bisa berbohong**

Carving naif mengandaikan berkas tersimpan **bersambung**. Sekarang foto.jpg disimpan di klaster 4–5, lalu klaster 10; klaster 6–9 berisi berkas lain.

| Hasil carving naif | |
|---|---|
| ukuran | 6.702 byte (asli 2.606) |
| hash cocok | **tidak** |
| potongan berkas lain yang ikut terbawa | 1.024 |

Hasilnya berisi isi berkas lain di tengahnya — ukurannya salah, hash-nya salah, dan gambarnya rusak mulai dari titik potong.

Yang berbahaya: **hasil yang salah ini tetap diawali penanda JPEG yang sah dan diakhiri penanda JPEG yang sah.** Secara bentuk ia tampak seperti berkas yang berhasil dipulihkan.

Karena itu hash bukan cuma bukti integritas; ia juga **pemeriksa hasil pemulihan**. Hasil yang hash-nya tidak cocok dengan pembanding tidak boleh disebut "berkas yang dipulihkan" di laporan.

**Ruang sisa (slack space)**

Berkas disimpan dalam satuan klaster. Kalau klasternya 1.024 byte dan berkasnya 697 byte, ada **327 byte** di ujung klaster yang bukan milik berkas itu.

Ruang itu tidak dikosongkan. Pada contoh di program, isinya:

\`surel: mawar123. PIN ATM 4821, kata sandi surel: mawar123. P\`

— potongan berkas lama yang pernah menempati klaster yang sama.

Penjelajah berkas tidak pernah menampilkannya, karena ia berada di luar ukuran berkas. Tetapi citra disk yang diambil sektor demi sektor merekamnya, dan alat forensik menampilkannya terpisah.

**Setelah ditimpa**

Begitu klaster laporan.pdf ditimpa nol, carving PDF menemukan **0 berkas**. Tidak ada yang tersisa untuk dipulihkan dengan perangkat lunak.

Dari sini dua kaidah kerja yang paling penting:

- **hentikan penulisan ke disk** sebelum apa pun — setiap berkas baru yang ditulis bisa menimpa berkas terhapus yang sedang dicari
- **jangan menyalakan komputer tersangka lalu "melihat-lihat sebentar"** — sistem operasi menulis log, berkas sementara, dan cache setiap detik

Satu catatan untuk SSD: perintah TRIM membuat SSD mengosongkan blok yang ditandai terhapus di latar belakang, sehingga peluang pemulihan di SSD jauh lebih kecil daripada di disk magnetik — kadang dalam hitungan menit setelah penghapusan.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "PENANDA = [\n    ('JPEG', b'\\xff\\xd8\\xff', b'\\xff\\xd9'),\n    ('PNG',  b'\\x89PNG\\r\\n\\x1a\\n', b'IEND\\xaeB`\\x82'),\n    ('PDF',  b'%PDF-', b'%%EOF\\n'),\n]\n\ndef carve(citra):\n    temuan = []\n    for jenis, kepala, ekor in PENANDA:\n        mulai = 0\n        while True:\n            i = citra.find(kepala, mulai)\n            if i < 0: break\n            j = citra.find(ekor, i + len(kepala))\n            if j < 0: break\n            temuan.append((jenis, i, citra[i: j + len(ekor)]))\n            mulai = j + len(ekor)\n    return temuan",
      penjelasan: `Lima belas baris yang memulihkan berkas tanpa tahu nama, ukuran, maupun lokasinya — dan satu andaian tersembunyi yang membuatnya bisa salah.

**Mulai dari kenapa ini mungkin sama sekali.**

Hampir setiap format berkas biner dimulai dengan beberapa byte yang tetap, supaya program yang membukanya bisa memastikan ia sedang membaca format yang benar. Byte itu disebut **magic number**, dan topik bukti digital sudah memakainya untuk membongkar berkas yang ekstensinya dipalsukan.

Carving memakai penanda yang sama untuk tujuan berbeda: mencari **di mana** sebuah berkas dimulai di tengah lautan byte tanpa daftar.

Beberapa format juga punya **penanda akhir**. JPEG berakhir dengan \`FF D9\`. PNG berakhir dengan potongan \`IEND\`. PDF berakhir dengan \`%%EOF\`. Dengan kepala dan ekor, batas berkas bisa ditentukan.

**Sekarang baca kodenya.**

Untuk setiap format, cari kepalanya. Dari situ, cari ekor **pertama** sesudahnya. Potong di antara keduanya. Lanjutkan mencari dari sesudah ekor itu.

Perhatikan kata **pertama**. Di situ andaian tersembunyinya.

**Andaian pertama: berkasnya bersambung.**

Kode ini mengandaikan seluruh isi berkas tersimpan berurutan, dari kepala sampai ekor, tanpa ada yang menyela. Pada disk yang baru dan jarang dipakai, andaian itu sering benar.

Pada disk yang sudah lama dipakai, sistem berkas sering memecah berkas besar ke beberapa tempat karena tidak ada ruang kosong bersambung yang cukup. Itu fragmentasi. Dan carving naif tidak punya cara mengetahuinya — ia mengambil kepala di satu tempat dan ekor di tempat lain, lalu ikut mengambil apa pun yang ada di antaranya.

Pada contoh di program, hasilnya 6.702 byte, padahal aslinya 2.606. Seribu lebih potongan berkas lain ikut terbawa.

**Andaian kedua: ekor pertama adalah ekor yang benar.**

JPEG bisa memuat gambar kecil (thumbnail) di dalamnya, lengkap dengan penanda \`FF D9\` sendiri. Carving naif akan berhenti di ekor thumbnail itu dan memotong gambar utamanya.

PDF bisa punya beberapa \`%%EOF\` bila disunting berulang kali, karena setiap penyuntingan menambahkan bagian baru di belakang.

Alat carving sungguhan menangani ini dengan memahami struktur di dalam formatnya — membaca panjang tiap bagian dari kepalanya alih-alih mencari ekor secara buta.

**Andaian ketiga: tidak ada kebetulan.**

Tiga byte \`FF D8 FF\` bisa muncul secara kebetulan di tengah data lain. Carving akan menganggapnya kepala JPEG dan menghasilkan "berkas" yang isinya sampah.

**Dari ketiga andaian itu keluar satu kaidah yang tidak bisa ditawar:** setiap hasil carving adalah **kandidat**, bukan temuan. Ia harus diverifikasi — dengan hash terhadap pembanding kalau ada, atau setidaknya dengan dibuka dan diperiksa apakah isinya masuk akal.

Laporan forensik yang menyebut "ditemukan 340 gambar hasil pemulihan" tanpa menyebut berapa yang terverifikasi sedang menyatakan sesuatu yang belum ia ketahui.`
    },
    {
      bahasa: 'python',
      kode: "KLASTER = 1024\nklaster = bytearray(KLASTER)\n\nlama = (b'PIN ATM 4821, kata sandi surel: mawar123. ' * 30)[:KLASTER]\nklaster[:] = lama              # berkas lama pernah di sini\n\nbaru = b'Rapat hari Senin pukul 09.00 di ruang 3.\\n' * 17\nklaster[:len(baru)] = baru     # berkas baru, lebih pendek\n\nsisa = bytes(klaster[len(baru):])\n# ukuran berkas baru : 697 byte\n# ruang sisa         : 327 byte\n# isi ruang sisa     : 'surel: mawar123. PIN ATM 4821, ...'",
      penjelasan: `Tiga langkah yang menjelaskan kenapa data yang sudah "ditimpa" kadang belum sepenuhnya hilang.

**Mulai dari satuan penyimpanan.**

Sistem berkas tidak menyimpan berkas byte demi byte. Ia menyimpan dalam **klaster** — blok berukuran tetap, misalnya 4 KB. Berkas 100 byte tetap menempati satu klaster penuh; berkas 5 KB menempati dua.

Alasannya efisiensi: mencatat lokasi setiap byte akan membuat tabel direktorinya sebesar datanya sendiri. Mencatat per klaster jauh lebih ringkas.

Akibatnya, hampir setiap berkas meninggalkan **sisa** di klaster terakhirnya — ruang antara akhir berkas dan akhir klaster.

**Sekarang lihat urutan kejadiannya di kode.**

Pertama, klaster itu pernah berisi berkas lama — di contoh, catatan berisi PIN dan kata sandi. Berkas itu dihapus, dan klasternya ditandai boleh dipakai ulang. Isinya, seperti bagian pertama topik ini tunjukkan, tidak disentuh.

Lalu berkas baru ditulis ke klaster yang sama. Berkas baru ini **lebih pendek** — 697 byte di klaster 1.024 byte.

Sistem berkas menulis 697 byte itu. Lalu **berhenti**. Ia tidak mengosongkan 327 byte sisanya, karena untuk apa? Byte itu bukan bagian dari berkas baru, dan tidak akan pernah dibaca oleh program yang membuka berkas baru.

Hasilnya: 327 byte terakhir klaster itu masih berisi potongan berkas lama. Kata sandi dan PIN yang pengguna kira sudah hilang bersama berkas lamanya.

**Kenapa ini penting bagi pemeriksa.**

Ruang sisa adalah salah satu tempat paling berharga di citra disk, justru karena **tidak ada yang tahu ia ada**. Pengguna yang berusaha menghapus jejak biasanya menghapus berkas, mengosongkan tempat sampah, mungkin bahkan menimpa ruang kosong. Ruang sisa di ujung berkas yang masih aktif hampir tidak pernah tersentuh.

Tetapi potongan dari ruang sisa punya **keterbatasan** yang harus disebut di laporan: ia fragmen, tanpa nama berkas, tanpa cap waktu, dan tanpa kepastian kapan ditulis. Ia bisa menunjukkan bahwa suatu isi **pernah** ada di disk itu, tetapi hampir tidak pernah bisa menunjukkan kapan atau oleh siapa.

**Dan kenapa ini penting bagi siapa pun yang membuang perangkat.**

Kalau kamu menjual laptop bekas setelah "menghapus semuanya", berkas-berkasmu yang sudah dihapus masih bisa dipulihkan dengan carving, dan potongan berkas yang lebih lama lagi masih ada di ruang sisa berkas yang tersisa.

Menghapus berkas tidak cukup. Memformat ulang dengan format cepat tidak cukup — yang dihapus cuma tabelnya.

Yang cukup: menimpa **seluruh** isi disk, atau — lebih baik — memakai **enkripsi penuh** sejak awal. Disk yang terenkripsi penuh cukup dibuang kuncinya, dan seluruh isinya, termasuk berkas terhapus dan ruang sisa, berubah menjadi byte acak yang tidak bisa dibaca siapa pun.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Forensik disk: berkas terhapus, carving, slack
# ============================================
import hashlib

SEKTOR = 512
KLASTER = 2 * SEKTOR            # 1 klaster = 2 sektor = 1024 byte

def sha(b):
    return hashlib.sha256(bytes(b)).hexdigest()[:16]

# --------------------------------------------
# Berkas tiruan dengan PENANDA ASLI tiap format
# (isinya sintetis, tetapi kepala & ekornya persis format nyata)
# --------------------------------------------
def buat_jpeg(n):
    tubuh = bytes((i * 37 + 11) % 251 for i in range(n))
    tubuh = tubuh.replace(b"\xff\xd9", b"\xff\x00")   # jangan ada ekor palsu
    return b"\xff\xd8\xff\xe0" + tubuh + b"\xff\xd9"

def buat_png(n):
    tubuh = bytes((i * 53 + 7) % 241 for i in range(n))
    return (b"\x89PNG\r\n\x1a\n" + tubuh
            + b"\x00\x00\x00\x00IEND\xaeB\`\x82")

def buat_pdf(n):
    tubuh = (b"isi laporan keuangan rahasia " * (n // 29 + 1))[:n]
    return b"%PDF-1.4\n" + tubuh + b"\n%%EOF\n"

ASLI = {
    "foto.jpg":    buat_jpeg(2600),
    "denah.png":   buat_png(1900),
    "laporan.pdf": buat_pdf(3100),
    "catatan.txt": b"daftar belanja: beras, telur, minyak\n" * 20,
}

# --------------------------------------------
# 1. Susun "disk": tabel direktori + area data
# --------------------------------------------
UKURAN = 64 * KLASTER
disk = bytearray(UKURAN)
DIREKTORI = []                  # (nama, klaster awal, ukuran, status)
klaster_bebas = 2               # klaster 0-1 untuk tabel

for nama, isi in ASLI.items():
    awal = klaster_bebas
    disk[awal * KLASTER: awal * KLASTER + len(isi)] = isi
    jumlah = -(-len(isi) // KLASTER)        # pembulatan ke atas
    klaster_bebas += jumlah
    DIREKTORI.append([nama, awal, len(isi), "aktif"])

print("--- isi disk sebelum ada yang dihapus ---")
print("  " + "nama".ljust(14) + "klaster".rjust(8) + "ukuran".rjust(8)
      + "  SHA-256 (16 digit awal)")
for nama, awal, uk, st in DIREKTORI:
    print("  " + nama.ljust(14) + str(awal).rjust(8) + str(uk).rjust(8)
          + "  " + sha(ASLI[nama]))

# --------------------------------------------
# 2. Menghapus = menandai entri, BUKAN menghapus isi
# --------------------------------------------
print("")
print("--- 'hapus' foto.jpg dan laporan.pdf ---")
for e in DIREKTORI:
    if e[0] in ("foto.jpg", "laporan.pdf"):
        e[3] = "TERHAPUS"
print("  Yang terlihat di penjelajah berkas:")
for nama, awal, uk, st in DIREKTORI:
    if st == "aktif":
        print("    " + nama)
print("")
print("  Yang sebenarnya ada di tabel direktori:")
for nama, awal, uk, st in DIREKTORI:
    print("    " + nama.ljust(14) + st)
print("")
print("  Dan yang ada di area data:")
for nama, awal, uk, st in DIREKTORI:
    if st != "TERHAPUS":
        continue
    isi = disk[awal * KLASTER: awal * KLASTER + uk]
    utuh = sha(isi) == sha(ASLI[nama])
    print("    " + nama.ljust(14) + "byte masih ada, SHA-256 cocok: "
          + ("YA" if utuh else "TIDAK"))
print("")
print("  Menghapus cuma mengubah status entri di tabel, dan")
print("  menandai klasternya boleh DIPAKAI ULANG. Isinya tidak")
print("  disentuh sama sekali -- karena menulis nol ke seluruh")
print("  isi berkas butuh waktu, dan sistem berkas tidak mau")
print("  membuang waktu untuk sesuatu yang toh akan ditimpa.")
print("")
print("  Jadi selama klasternya belum dipakai berkas lain,")
print("  berkas 'terhapus' bisa dipulihkan UTUH, dan hash-nya")
print("  membuktikan tidak ada satu byte pun yang berubah.")

# --------------------------------------------
# 3. Carving: tabel direktori pun sudah hilang
# --------------------------------------------
print("")
print("--- carving: memulihkan TANPA tabel direktori ---")
disk[0: 2 * KLASTER] = bytes(2 * KLASTER)       # 'format cepat'
print("  Tabel direktori dihapus total (format cepat).")
print("  Tidak ada lagi nama, ukuran, maupun lokasi berkas.")
print("")
PENANDA = [
    ("JPEG", b"\xff\xd8\xff", b"\xff\xd9"),
    ("PNG",  b"\x89PNG\r\n\x1a\n", b"IEND\xaeB\`\x82"),
    ("PDF",  b"%PDF-", b"%%EOF\n"),
]

def carve(citra):
    temuan = []
    for jenis, kepala, ekor in PENANDA:
        mulai = 0
        while True:
            i = citra.find(kepala, mulai)
            if i < 0:
                break
            j = citra.find(ekor, i + len(kepala))
            if j < 0:
                break
            temuan.append((jenis, i, bytes(citra[i: j + len(ekor)])))
            mulai = j + len(ekor)
    return temuan

hasil = carve(disk)
peta_hash = {sha(v): k for k, v in ASLI.items()}
print("  " + "jenis".ljust(6) + "offset".rjust(8) + "ukuran".rjust(8)
      + "  cocok dengan asli?")
for jenis, off, isi in hasil:
    nama = peta_hash.get(sha(isi))
    print("  " + jenis.ljust(6) + str(off).rjust(8) + str(len(isi)).rjust(8)
          + "  " + ("YA -> " + nama if nama else "TIDAK"))
print("")
print("  Ketiga berkas berformat biner pulih utuh -- dikenali dari")
print("  PENANDA kepala dan ekornya, bukan dari nama.")
print("")
print("  Perhatikan yang TIDAK kembali: catatan.txt. Teks biasa")
print("  tidak punya penanda kepala atau ekor, jadi carving tidak")
print("  tahu di mana ia mulai dan berakhir. Nama berkas juga")
print("  hilang untuk semuanya -- nama cuma ada di tabel.")

# --------------------------------------------
# 4. Berkas terfragmentasi: carving naif gagal
# --------------------------------------------
print("")
print("--- kalau berkasnya terpecah (fragmentasi) ---")
disk2 = bytearray(32 * KLASTER)
foto = ASLI["foto.jpg"]
potong = 2 * KLASTER
bagian1, bagian2 = foto[:potong], foto[potong:]
disk2[4 * KLASTER: 4 * KLASTER + len(bagian1)] = bagian1
# klaster 6-9 diisi berkas lain, sisa foto di klaster 10
pengganggu = b"LOG " * (4 * KLASTER // 4)
disk2[6 * KLASTER: 10 * KLASTER] = pengganggu
disk2[10 * KLASTER: 10 * KLASTER + len(bagian2)] = bagian2
print("  foto.jpg disimpan di klaster 4-5, lalu klaster 10;")
print("  klaster 6-9 berisi berkas lain.")
print("")
naif = [h for h in carve(disk2) if h[0] == "JPEG"][0][2]
print("  carving naif (kepala sampai ekor pertama):")
print("    ukuran hasil : " + str(len(naif)) + " byte  (asli "
      + str(len(foto)) + ")")
print("    SHA-256 cocok: " + ("YA" if sha(naif) == sha(foto) else "TIDAK"))
sisip = naif.count(b"LOG ")
print("    potongan 'LOG ' dari berkas lain yang terbawa: " + str(sisip))
print("")
print("  Carving naif mengandaikan berkas tersimpan BERSAMBUNG.")
print("  Kalau terpecah, hasilnya berisi potongan berkas lain di")
print("  tengahnya -- ukurannya salah, hash-nya salah, dan")
print("  gambarnya rusak mulai dari titik potong.")
print("")
print("  Karena itu hash bukan cuma bukti integritas; ia juga")
print("  PEMERIKSA hasil pemulihan. Hasil yang hash-nya tidak")
print("  cocok dengan salinan pembanding tidak boleh disebut")
print("  'berkas yang dipulihkan' di laporan.")

# --------------------------------------------
# 5. Ruang sisa (slack space)
# --------------------------------------------
print("")
print("--- ruang sisa: sisa berkas lama di ujung klaster ---")
klaster = bytearray(KLASTER)
lama = (b"PIN ATM 4821, kata sandi surel: mawar123. " * 30)[:KLASTER]
klaster[:] = lama                          # berkas lama pernah di sini
baru = b"Rapat hari Senin pukul 09.00 di ruang 3.\n" * 17
klaster[:len(baru)] = baru                 # berkas baru, lebih pendek
sisa = bytes(klaster[len(baru):])
print("  ukuran klaster      : " + str(KLASTER) + " byte")
print("  ukuran berkas baru  : " + str(len(baru)) + " byte")
print("  ruang sisa          : " + str(len(sisa)) + " byte")
print("")
print("  isi ruang sisa (awal) :")
print("    " + sisa[:60].decode("ascii", "replace"))
print("")
print("  Berkas baru cuma mengisi " + str(len(baru)) + " dari "
      + str(KLASTER) + " byte klasternya.")
print("  Sisanya TIDAK dikosongkan -- dan masih memuat potongan")
print("  berkas lama yang pernah menempati klaster itu.")
print("")
print("  Penjelajah berkas tidak pernah menampilkannya, karena")
print("  ia berada di luar ukuran berkas. Tetapi citra disk yang")
print("  diambil sektor demi sektor merekamnya.")

# --------------------------------------------
# 6. Kapan pemulihan benar-benar mustahil
# --------------------------------------------
print("")
print("--- setelah DITIMPA ---")
disk3 = bytearray(disk)                     # salinan disk bagian 3
lap = ASLI["laporan.pdf"]
i = disk3.find(b"%PDF-")
disk3[i: i + len(lap)] = bytes(len(lap))    # ditimpa nol
sisa_pdf = [h for h in carve(disk3) if h[0] == "PDF"]
print("  klaster laporan.pdf ditimpa nol")
print("  hasil carving PDF   : " + str(len(sisa_pdf)) + " berkas")
print("")
print("  Begitu klasternya ditimpa, tidak ada yang tersisa untuk")
print("  dipulihkan dengan perangkat lunak. Itu sebabnya urutan")
print("  kerja forensik dimulai dengan MENGHENTIKAN penulisan ke")
print("  disk -- setiap berkas baru yang ditulis bisa menimpa")
print("  berkas terhapus yang sedang dicari.")
print("")
print("  Dan itu juga sebabnya menyalakan komputer tersangka lalu")
print("  'melihat-lihat sebentar' adalah kesalahan: sistem operasi")
print("  menulis log, berkas sementara, dan cache setiap detik.")` },
  output: `--- isi disk sebelum ada yang dihapus ---
  nama           klaster  ukuran  SHA-256 (16 digit awal)
  foto.jpg             2    2606  9271036bfea124cc
  denah.png            5    1920  4989941fe4d0d3fc
  laporan.pdf          7    3116  5f2e70c945dca96e
  catatan.txt         11     740  2c46b48f2614f082

--- 'hapus' foto.jpg dan laporan.pdf ---
  Yang terlihat di penjelajah berkas:
    denah.png
    catatan.txt

  Yang sebenarnya ada di tabel direktori:
    foto.jpg      TERHAPUS
    denah.png     aktif
    laporan.pdf   TERHAPUS
    catatan.txt   aktif

  Dan yang ada di area data:
    foto.jpg      byte masih ada, SHA-256 cocok: YA
    laporan.pdf   byte masih ada, SHA-256 cocok: YA

  Menghapus cuma mengubah status entri di tabel, dan
  menandai klasternya boleh DIPAKAI ULANG. Isinya tidak
  disentuh sama sekali -- karena menulis nol ke seluruh
  isi berkas butuh waktu, dan sistem berkas tidak mau
  membuang waktu untuk sesuatu yang toh akan ditimpa.

  Jadi selama klasternya belum dipakai berkas lain,
  berkas 'terhapus' bisa dipulihkan UTUH, dan hash-nya
  membuktikan tidak ada satu byte pun yang berubah.

--- carving: memulihkan TANPA tabel direktori ---
  Tabel direktori dihapus total (format cepat).
  Tidak ada lagi nama, ukuran, maupun lokasi berkas.

  jenis   offset  ukuran  cocok dengan asli?
  JPEG      2048    2606  YA -> foto.jpg
  PNG       5120    1920  YA -> denah.png
  PDF       7168    3116  YA -> laporan.pdf

  Ketiga berkas berformat biner pulih utuh -- dikenali dari
  PENANDA kepala dan ekornya, bukan dari nama.

  Perhatikan yang TIDAK kembali: catatan.txt. Teks biasa
  tidak punya penanda kepala atau ekor, jadi carving tidak
  tahu di mana ia mulai dan berakhir. Nama berkas juga
  hilang untuk semuanya -- nama cuma ada di tabel.

--- kalau berkasnya terpecah (fragmentasi) ---
  foto.jpg disimpan di klaster 4-5, lalu klaster 10;
  klaster 6-9 berisi berkas lain.

  carving naif (kepala sampai ekor pertama):
    ukuran hasil : 6702 byte  (asli 2606)
    SHA-256 cocok: TIDAK
    potongan 'LOG ' dari berkas lain yang terbawa: 1024

  Carving naif mengandaikan berkas tersimpan BERSAMBUNG.
  Kalau terpecah, hasilnya berisi potongan berkas lain di
  tengahnya -- ukurannya salah, hash-nya salah, dan
  gambarnya rusak mulai dari titik potong.

  Karena itu hash bukan cuma bukti integritas; ia juga
  PEMERIKSA hasil pemulihan. Hasil yang hash-nya tidak
  cocok dengan salinan pembanding tidak boleh disebut
  'berkas yang dipulihkan' di laporan.

--- ruang sisa: sisa berkas lama di ujung klaster ---
  ukuran klaster      : 1024 byte
  ukuran berkas baru  : 697 byte
  ruang sisa          : 327 byte

  isi ruang sisa (awal) :
    surel: mawar123. PIN ATM 4821, kata sandi surel: mawar123. P

  Berkas baru cuma mengisi 697 dari 1024 byte klasternya.
  Sisanya TIDAK dikosongkan -- dan masih memuat potongan
  berkas lama yang pernah menempati klaster itu.

  Penjelajah berkas tidak pernah menampilkannya, karena
  ia berada di luar ukuran berkas. Tetapi citra disk yang
  diambil sektor demi sektor merekamnya.

--- setelah DITIMPA ---
  klaster laporan.pdf ditimpa nol
  hasil carving PDF   : 0 berkas

  Begitu klasternya ditimpa, tidak ada yang tersisa untuk
  dipulihkan dengan perangkat lunak. Itu sebabnya urutan
  kerja forensik dimulai dengan MENGHENTIKAN penulisan ke
  disk -- setiap berkas baru yang ditulis bisa menimpa
  berkas terhapus yang sedang dicari.

  Dan itu juga sebabnya menyalakan komputer tersangka lalu
  'melihat-lihat sebentar' adalah kesalahan: sistem operasi
  menulis log, berkas sementara, dan cache setiap detik.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Baca entri terhapus di tabel direktori', waktu: 'O(e)', memori: 'e = jumlah entri, paling cepat dan paling andal' },
      { operasi: 'Carving satu format di seluruh citra', waktu: 'O(N)', memori: 'N = ukuran citra, sekali telusur per penanda' },
      { operasi: 'Carving semua format', waktu: 'O(N . f)', memori: 'f = jumlah format yang dicari' },
      { operasi: 'Verifikasi hasil dengan hash', waktu: 'O(ukuran berkas)', memori: 'per kandidat hasil carving' },
      { operasi: 'Pulihkan berkas terfragmentasi', waktu: 'jauh lebih mahal', memori: 'perlu memahami struktur format' }
    ],
    intuisi: `Carving pada dasarnya satu telusur panjang: baca seluruh citra dan cari pola. \`O(N)\` terdengar murah, tetapi N di sini bisa ratusan gigabyte — dan membaca disk sebesar itu memakan jam, bukan detik.

Karena itu alat carving sungguhan mencari **semua** penanda sekaligus dalam satu kali baca, bukan satu telusur per format seperti di contoh program. Biaya membaca disk jauh lebih besar daripada biaya mencocokkan pola, jadi yang dihemat adalah jumlah kali membaca.

Baris terakhir yang paling sulit, dan di situlah beda alat sederhana dan alat profesional: memulihkan berkas yang terpecah menuntut memahami isi formatnya sampai cukup dalam untuk tahu di mana potongan berikutnya kemungkinan berada.`
  },

  proyek: [
    {
      nama: 'Eksperimen steganografi mandiri (praktik Komputer Forensik)',
      isi: `Dua berkas dalam eksperimen ini kebetulan menguji kedua kelemahan carving. Pada berkas \`_error\` dari gambar B, 172 byte pertamanya diganti teks, sehingga signature FF D8 FF hilang. Penampil gambar menolaknya, dan carver berbasis signature tidak akan menemukannya. Perbandingan dengan berkas asli menunjukkan data sesudahnya masih utuh, hanya bergeser 14 byte. Artinya gambarnya bisa dipulihkan dengan **menambal header** dari JPEG lain yang dibuat dengan cara serupa, cara yang dipakai pemeriksa untuk foto dengan header rusak.

Pada berkas \`_secret\`, pesan ditempel setelah FF D9. Carver yang memotong tepat di FF D9 akan menghasilkan gambar yang sempurna dan **membuang pesannya**. Pelajarannya: dalam pemeriksaan, selalu bandingkan ukuran hasil carving dengan ruang yang ditempati berkasnya, dan periksa byte setelah penanda akhir.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira berkas yang dihapus dan tempat sampah yang dikosongkan sudah hilang dari disk.',
      kenapa: 'Menghapus hanya mengubah status entri di tabel direktori dan menandai klasternya boleh dipakai ulang, sementara isinya tidak disentuh. Selama klaster itu belum ditimpa, berkasnya bisa dipulihkan utuh.',
      benar: 'Timpa seluruh isi disk atau pakai enkripsi penuh sejak awal bila data harus benar-benar hilang.'
    },
    {
      salah: 'Menyalakan komputer tersangka untuk melihat-lihat isinya sebelum membuat citra.',
      kenapa: 'Sistem operasi menulis log, berkas sementara, dan cache setiap saat, dan setiap penulisan bisa menimpa klaster berkas terhapus yang sedang dicari. Kerusakan itu tidak bisa dibatalkan dan juga mengubah cap waktu barang bukti.',
      benar: 'Buat citra disk sektor demi sektor melalui penghambat tulis lebih dulu, lalu kerjakan seluruh pemeriksaan dari citranya.'
    },
    {
      salah: 'Menyalin berkas-berkas yang terlihat sebagai pengganti citra disk.',
      kenapa: 'Salinan berkas biasa hanya membawa berkas aktif dan melewatkan berkas terhapus, ruang kosong, serta ruang sisa di ujung klaster. Justru bagian yang dilewatkan itu sering memuat bukti terpenting.',
      benar: 'Ambil citra sektor demi sektor yang mencakup seluruh media, termasuk ruang yang tampak kosong.'
    },
    {
      salah: 'Menyebut setiap hasil carving sebagai berkas yang berhasil dipulihkan.',
      kenapa: 'Carving naif mengandaikan berkas tersimpan bersambung, sehingga berkas terfragmentasi menghasilkan keluaran yang diawali dan diakhiri penanda sah tetapi berisi potongan berkas lain di tengahnya. Bentuknya tampak benar sementara isinya salah.',
      benar: 'Perlakukan hasil carving sebagai kandidat, verifikasi dengan hash terhadap pembanding atau periksa isinya, dan laporkan jumlah yang terverifikasi secara terpisah.'
    },
    {
      salah: 'Berharap bisa memulihkan berkas teks biasa dengan carving.',
      kenapa: 'Teks biasa tidak punya penanda kepala maupun ekor, sehingga carving tidak tahu di mana berkasnya dimulai dan berakhir. Yang bisa dilakukan hanya mencari potongan kata kunci di seluruh citra.',
      benar: 'Pulihkan teks dari entri tabel direktori selagi masih ada, dan gunakan pencarian kata kunci pada citra bila tabelnya sudah hilang.'
    },
    {
      salah: 'Mengabaikan ruang sisa karena tidak termasuk isi berkas mana pun.',
      kenapa: 'Ruang antara akhir berkas dan akhir klasternya tidak dikosongkan saat berkas baru ditulis, sehingga bisa memuat potongan berkas lama yang sudah lama dihapus. Bagian ini hampir tidak pernah tersentuh oleh upaya menghapus jejak.',
      benar: 'Periksa ruang sisa secara terpisah dengan alat forensik, dan laporkan keterbatasannya karena potongan itu tidak membawa nama maupun cap waktu.'
    },
    {
      salah: 'Mengandalkan penimpaan biasa untuk menghapus data di SSD.',
      kenapa: 'SSD memindahkan data antar sel secara internal untuk meratakan keausan, sehingga menimpa sebuah berkas tidak menjamin sel lama yang memuat isinya ikut tertimpa. Sisa data bisa tertinggal di sel yang tidak lagi terjangkau sistem berkas.',
      benar: 'Gunakan perintah penghapusan aman bawaan perangkat atau enkripsi penuh sejak awal untuk SSD.'
    }
  ],

  analogi: `Bayangkan sebuah **perpustakaan** dengan katalog kartu di depan dan buku-buku di rak.

Ketika sebuah buku "dihapus" dari koleksi, petugas tidak mengambil bukunya dari rak. Ia cuma **mencoret kartunya** di katalog dan menulis "tempat ini boleh dipakai buku baru".

Bukunya tetap di rak. Siapa pun yang tahu di mana mencarinya masih bisa membacanya — sampai suatu hari buku baru datang dan diletakkan di tempat itu.

Itu menghapus berkas.

**Sekarang katalognya terbakar.**

Tidak ada lagi daftar judul, pengarang, atau nomor rak. Apakah buku-bukunya hilang?

Tidak. Kamu bisa berjalan menyusuri rak dan mengenali buku dari **bentuknya**: kamus selalu tebal dengan huruf abjad di punggungnya, atlas selalu lebar dan tipis, novel punya sampul bergambar.

Kamu tidak tahu judulnya lagi — judul cuma ada di katalog. Tetapi kamu bisa mengumpulkan kembali buku-bukunya.

Itu carving. Dan perhatikan: **lembaran kertas lepas** tanpa sampul tidak bisa dikenali dengan cara ini. Itu berkas teks biasa.

**Sekarang masalahnya.**

Sebuah kamus pernah dipindah separuh ke rak lain karena raknya penuh. Kamu menemukan sampul depannya di rak 4, lalu berjalan sampai menemukan sampul belakang pertama — di rak 10.

Kamu mengumpulkan semua yang ada di antara keduanya dan menyebutnya "kamus yang dipulihkan". Isinya: separuh kamus, empat rak buku resep, dan separuh kamus lagi.

Sampul depan dan belakangnya asli. Isinya tidak.

**Terakhir, soal rak yang dipakai ulang.**

Sebuah rak dulu berisi ensiklopedia sepuluh jilid. Ensiklopedianya dikeluarkan, lalu rak itu diisi tujuh buku baru.

Tiga jilid terakhir ensiklopedia masih di ujung rak. Tidak ada di katalog — katalog cuma mencatat tujuh buku baru. Tidak ada pengunjung yang melihatnya, karena mereka cuma mengambil buku yang tercantum.

Tetapi petugas yang memeriksa setiap rak dari ujung ke ujung akan menemukannya.

Dan kalau kamu benar-benar ingin ensiklopedianya hilang, kamu tidak cukup mencoret kartunya. Kamu harus **mengeluarkan setiap jilidnya** dari seluruh rak — atau sejak awal menulis semua buku dalam bahasa rahasia, sehingga membuang kamusnya sudah cukup.`,

  latihan: [
    'Jelaskan dengan urutan langkah apa yang terjadi di tabel direktori dan di area data ketika sebuah berkas dihapus.',
    'Buat citra disk tiruan berisi tiga berkas biner dan satu berkas teks, hapus dua di antaranya, lalu pulihkan dari entri tabelnya.',
    'Hapus tabel direktori citra itu, lalu pulihkan berkas biner dengan carving dan verifikasi masing-masing dengan hash.',
    'Tunjukkan kenapa berkas teks tidak bisa dipulihkan dengan carving berdasarkan penanda, dan usulkan cara lain untuk mencarinya.',
    'Buat satu berkas terfragmentasi di citra tiruanmu, jalankan carving naif, lalu jelaskan dari ukuran dan hash kenapa hasilnya salah.',
    'Cari satu format berkas lain yang punya penanda kepala dan ekor, lalu tambahkan ke daftar penanda programmu.',
    'Hitung ruang sisa untuk lima berkas dengan ukuran berbeda pada klaster 4096 byte.',
    'Tulis potongan berkas lama ke sebuah klaster, timpa dengan berkas baru yang lebih pendek, lalu tampilkan isi ruang sisanya.',
    'Timpa klaster salah satu berkas dengan nol, lalu tunjukkan bahwa carving tidak lagi menemukannya.',
    'Bandingkan cara menghapus data dengan benar untuk disk magnetik, SSD, dan disk yang terenkripsi penuh, beserta alasannya.'
  ],
  kunci: [
    {
      petunjuk: 'Mana yang berubah, dan mana yang sama sekali tidak disentuh?',
      jawab: `1. sistem berkas mencari entri berkas itu di tabel direktori
2. entrinya **ditandai terhapus**. Nama, ukuran, dan lokasinya sering masih tertulis
3. klasternya ditandai **boleh dipakai ulang**
4. area datanya **tidak disentuh**
5. nanti, saat ada berkas baru yang butuh tempat, klaster itu mungkin **ditimpa**

Jarak antara langkah 4 dan 5 itulah kesempatan untuk memulihkan. Bisa beberapa detik, bisa bertahun-tahun.

Karena itu, kalau berkas penting terhapus: **berhenti menulis ke disk itu**. Jangan memasang program pemulihan di disk yang sama.`
    },
    {
      petunjuk: 'Tandai statusnya saja, jangan sentuh datanya. Lalu baca ulang dari lokasi yang tertulis.',
      bahasa: 'python',
      kode: `import hashlib

K = 1024                                          # satu klaster
sha = lambda b: hashlib.sha256(bytes(b)).hexdigest()[:12]
isi = lambda n, a: bytes((i * a + 11) % 251 for i in range(n)).replace(b"\\xff\\xd9", b"\\xff\\x00")
ASLI = {
    "foto.jpg": b"\\xff\\xd8\\xff\\xe0" + isi(2600, 37) + b"\\xff\\xd9",
    "denah.png": b"\\x89PNG\\r\\n\\x1a\\n" + isi(1900, 53) + b"\\0\\0\\0\\0IEND\\xaeB\`\\x82",
    "laporan.pdf": b"%PDF-1.4\\n" + b"isi laporan " * 200 + b"%%EOF\\n",
    "catatan.txt": b"beras, telur, minyak\\n" * 20,
}
disk, tabel, k = bytearray(32 * K), [], 2
for nama, b in ASLI.items():
    disk[k * K:k * K + len(b)] = b
    tabel.append([nama, k, len(b), "aktif"])
    k += -(-len(b) // K)

for e in tabel:
    if e[0] in ("foto.jpg", "laporan.pdf"):
        e[3] = "terhapus"                         # hanya ini yang berubah
print("terlihat:", [n for n, *_, s in tabel if s == "aktif"])
for nama, k, n, status in tabel:
    if status == "terhapus":
        pulih = disk[k * K:k * K + n]
        print(f"{nama:<12} klaster {k}, {n} byte, hash cocok: {sha(pulih) == sha(ASLI[nama])}")`,
      keluaran: `terlihat: ['denah.png', 'catatan.txt']
foto.jpg     klaster 2, 2606 byte, hash cocok: True
laporan.pdf  klaster 7, 2415 byte, hash cocok: True`,
      catatan: `Karena lokasi dan ukurannya masih tertulis, pemulihannya hanya membaca ulang. Hash-nya membuktikan tidak ada yang berubah.

Ini pemulihan yang paling mudah, dan **nama** berkasnya ikut kembali.`
    },
    {
      petunjuk: 'Kosongkan dua klaster pertama, lalu cari penanda kepala dan ekornya.',
      bahasa: 'python',
      kode: `import hashlib

K = 1024                                          # satu klaster
sha = lambda b: hashlib.sha256(bytes(b)).hexdigest()[:12]
isi = lambda n, a: bytes((i * a + 11) % 251 for i in range(n)).replace(b"\\xff\\xd9", b"\\xff\\x00")
ASLI = {
    "foto.jpg": b"\\xff\\xd8\\xff\\xe0" + isi(2600, 37) + b"\\xff\\xd9",
    "denah.png": b"\\x89PNG\\r\\n\\x1a\\n" + isi(1900, 53) + b"\\0\\0\\0\\0IEND\\xaeB\`\\x82",
    "laporan.pdf": b"%PDF-1.4\\n" + b"isi laporan " * 200 + b"%%EOF\\n",
    "catatan.txt": b"beras, telur, minyak\\n" * 20,
}
disk, tabel, k = bytearray(32 * K), [], 2
for nama, b in ASLI.items():
    disk[k * K:k * K + len(b)] = b
    tabel.append([nama, k, len(b), "aktif"])
    k += -(-len(b) // K)

PENANDA = [("JPEG", b"\\xff\\xd8\\xff", b"\\xff\\xd9"), ("PNG", b"\\x89PNG\\r\\n\\x1a\\n", b"IEND\\xaeB\`\\x82"), ("PDF", b"%PDF-", b"%%EOF\\n")]

def carve(citra, penanda=PENANDA):
    hasil = []
    for jenis, kepala, ekor in penanda:
        i = citra.find(kepala)
        while i >= 0 and (j := citra.find(ekor, i + len(kepala))) >= 0:
            hasil.append((jenis, i, bytes(citra[i:j + len(ekor)])))
            i = citra.find(kepala, j)
    return hasil

disk[:2 * K] = bytes(2 * K)                       # tabel direktorinya hilang
kenal = {sha(b): n for n, b in ASLI.items()}
for jenis, i, b in carve(disk):
    print(f"{jenis:<5} di byte {i:>5}, {len(b)} byte, cocok dengan {kenal.get(sha(b), 'tidak ada')}")`,
      keluaran: `JPEG  di byte  2048, 2606 byte, cocok dengan foto.jpg
PNG   di byte  5120, 1920 byte, cocok dengan denah.png
PDF   di byte  7168, 2415 byte, cocok dengan laporan.pdf`,
      catatan: `Ketiganya pulih utuh, tetapi tanpa nama. Yang tersisa hanya jenis dan letaknya.

Hash hanya bisa memastikan kalau ada pembandingnya. Di kasus nyata sering tidak ada, jadi buka berkasnya dan periksa isinya.`
    },
    {
      petunjuk: 'Byte apa yang selalu ada di awal berkas teks? Kalau tidak ada, apa yang bisa dicari?',
      jawab: `Berkas teks tidak punya penanda awal dan akhir. Huruf pertamanya bisa apa saja.

**Cara lain:** cari **isinya**. Ada dua: mencari kata kunci, atau mencari deretan panjang karakter yang bisa dibaca.`,
      bahasa: 'python',
      kode: `import hashlib

K = 1024                                          # satu klaster
sha = lambda b: hashlib.sha256(bytes(b)).hexdigest()[:12]
isi = lambda n, a: bytes((i * a + 11) % 251 for i in range(n)).replace(b"\\xff\\xd9", b"\\xff\\x00")
ASLI = {
    "foto.jpg": b"\\xff\\xd8\\xff\\xe0" + isi(2600, 37) + b"\\xff\\xd9",
    "denah.png": b"\\x89PNG\\r\\n\\x1a\\n" + isi(1900, 53) + b"\\0\\0\\0\\0IEND\\xaeB\`\\x82",
    "laporan.pdf": b"%PDF-1.4\\n" + b"isi laporan " * 200 + b"%%EOF\\n",
    "catatan.txt": b"beras, telur, minyak\\n" * 20,
}
disk, tabel, k = bytearray(32 * K), [], 2
for nama, b in ASLI.items():
    disk[k * K:k * K + len(b)] = b
    tabel.append([nama, k, len(b), "aktif"])
    k += -(-len(b) // K)

import re

print("byte awal catatan.txt:", ASLI["catatan.txt"][:6])
for m in re.finditer(rb"[\\x20-\\x7e\\n]{64,}", bytes(disk)):
    b = m.group()
    print(f"teks di byte {m.start()}, {len(b)} byte, awalnya {b[:20]}")
print("kata 'telur' pertama di byte", disk.find(b"telur"))`,
      keluaran: `byte awal catatan.txt: b'beras,'
teks di byte 7168, 2415 byte, awalnya b'%PDF-1.4\\nisi laporan'
teks di byte 10240, 420 byte, awalnya b'beras, telur, minyak'
kata 'telur' pertama di byte 10247`,
      catatan: `Isinya ditemukan, tetapi **batasnya** hanya perkiraan. Kalau dua berkas teks tersimpan berdampingan, hasilnya menyatu.

Mencari kata kunci biasanya lebih berguna: nama orang, nomor rekening, atau alamat surel.`
    },
    {
      petunjuk: 'Potong berkasnya menjadi dua, taruh data lain di antaranya, lalu ambil dari kepala sampai ekor.',
      bahasa: 'python',
      kode: `import hashlib

K = 1024                                          # satu klaster
sha = lambda b: hashlib.sha256(bytes(b)).hexdigest()[:12]
isi = lambda n, a: bytes((i * a + 11) % 251 for i in range(n)).replace(b"\\xff\\xd9", b"\\xff\\x00")
ASLI = {
    "foto.jpg": b"\\xff\\xd8\\xff\\xe0" + isi(2600, 37) + b"\\xff\\xd9",
    "denah.png": b"\\x89PNG\\r\\n\\x1a\\n" + isi(1900, 53) + b"\\0\\0\\0\\0IEND\\xaeB\`\\x82",
    "laporan.pdf": b"%PDF-1.4\\n" + b"isi laporan " * 200 + b"%%EOF\\n",
    "catatan.txt": b"beras, telur, minyak\\n" * 20,
}
disk, tabel, k = bytearray(32 * K), [], 2
for nama, b in ASLI.items():
    disk[k * K:k * K + len(b)] = b
    tabel.append([nama, k, len(b), "aktif"])
    k += -(-len(b) // K)

PENANDA = [("JPEG", b"\\xff\\xd8\\xff", b"\\xff\\xd9"), ("PNG", b"\\x89PNG\\r\\n\\x1a\\n", b"IEND\\xaeB\`\\x82"), ("PDF", b"%PDF-", b"%%EOF\\n")]

def carve(citra, penanda=PENANDA):
    hasil = []
    for jenis, kepala, ekor in penanda:
        i = citra.find(kepala)
        while i >= 0 and (j := citra.find(ekor, i + len(kepala))) >= 0:
            hasil.append((jenis, i, bytes(citra[i:j + len(ekor)])))
            i = citra.find(kepala, j)
    return hasil

foto = ASLI["foto.jpg"]
d = bytearray(32 * K)
d[4 * K:6 * K] = foto[:2 * K]
d[6 * K:10 * K] = b"LOG " * K                     # milik berkas lain
d[10 * K:10 * K + len(foto) - 2 * K] = foto[2 * K:]

_, _, naif = carve(d)[0]
print("asli        ", len(foto), "byte", sha(foto))
print("carving naif", len(naif), "byte", sha(naif))
print("selisih     ", len(naif) - len(foto), "byte, potongan LOG:", naif.count(b"LOG "))
print("awal dan akhirnya tetap sah:", naif[:3].hex(), naif[-2:].hex())`,
      keluaran: `asli         2606 byte 9271036bfea1
carving naif 6702 byte 252941bc6103
selisih      4096 byte, potongan LOG: 1024
awal dan akhirnya tetap sah: ffd8ff ffd9`,
      catatan: `**Yang salah:**

- **ukurannya** jauh lebih besar daripada aslinya. Selisihnya persis empat klaster milik berkas lain
- **hash-nya** berbeda

Yang berbahaya: hasilnya tetap berawal dan berakhir dengan penanda JPEG yang sah. Dari luar tampak berhasil.

Gambarnya bahkan bisa terbuka. Bagian atasnya benar, dan sisanya rusak.`
    },
    {
      petunjuk: `ZIP berawal dengan \`PK 03 04\`. Catatan penutupnya berawal dengan \`PK 05 06\` dan panjangnya 22 byte.`,
      bahasa: 'python',
      kode: `import io, zipfile

wadah = io.BytesIO()
with zipfile.ZipFile(wadah, "w") as z:
    z.writestr(zipfile.ZipInfo("surat.txt", (2026, 1, 5, 8, 0, 0)), "isi surat")
asli = wadah.getvalue()

disk = bytearray(8192)
disk[3072:3072 + len(asli)] = asli

PENANDA = [("ZIP", b"PK\\x03\\x04", b"PK\\x05\\x06", 18)]        # 18 byte lagi sesudah penanda ekor
for jenis, kepala, ekor, tambahan in PENANDA:
    i = disk.find(kepala)
    j = disk.find(ekor, i) + len(ekor) + tambahan
    hasil = bytes(disk[i:j])
    print(jenis, "di byte", i, "-", len(hasil), "byte, sama dengan asli:", hasil == asli)
    print("isinya:", zipfile.ZipFile(io.BytesIO(hasil)).namelist())`,
      keluaran: `ZIP di byte 3072 - 125 byte, sama dengan asli: True
isinya: ['surat.txt']`,
      catatan: `Penandanya bukan di ujung persis. Catatan penutup ZIP berawal dengan \`PK 05 06\`, lalu masih ada 18 byte sesudahnya. Jadi program harus mengambil sedikit lebih banyak.

DOCX, XLSX, dan APK juga ZIP di dalamnya. Dengan satu penanda ini, keempat jenis itu ikut ditemukan.

Pilihan lain yang mudah: GIF, berawal \`GIF89a\` dan berakhir \`00 3B\`.`
    },
    {
      petunjuk: 'Bulatkan ukurannya ke atas ke kelipatan 4.096, lalu kurangi.',
      bahasa: 'python',
      kode: `K = 4096
total = 0
for ukuran in (1, 1500, 4096, 5000, 10_000):
    klaster = -(-ukuran // K)
    sisa = klaster * K - ukuran
    total += sisa
    print(f"{ukuran:>6} byte -> {klaster} klaster, ruang sisa {sisa:>4}")
print("jumlah ruang sisa:", total)`,
      keluaran: `     1 byte -> 1 klaster, ruang sisa 4095
  1500 byte -> 1 klaster, ruang sisa 2596
  4096 byte -> 1 klaster, ruang sisa    0
  5000 byte -> 2 klaster, ruang sisa 3192
 10000 byte -> 3 klaster, ruang sisa 2288
jumlah ruang sisa: 12171`,
      catatan: `Berkas yang ukurannya tepat kelipatan 4.096 tidak punya ruang sisa. Berkas 1 byte menyisakan hampir satu klaster penuh.

Rata-ratanya sekitar **setengah klaster** per berkas. Laptop dengan 300.000 berkas menyimpan sekitar 600 MB ruang sisa, dan semuanya mungkin berisi potongan berkas lama.`
    },
    {
      petunjuk: 'Isi klasternya penuh dulu, lalu timpa bagian depannya saja.',
      bahasa: 'python',
      kode: `K = 1024
klaster = bytearray((b"Daftar tamu: Meja 7, Meja 12. " * 40)[:K])
baru = b"Rapat hari Senin pukul 09.00.\\n" * 30
klaster[:len(baru)] = baru

sisa = bytes(klaster[len(baru):])
print("berkas baru", len(baru), "byte, ruang sisa", len(sisa), "byte")
print("yang dibaca program :", bytes(klaster[:len(baru)])[-30:])
print("yang ada di baliknya:", sisa[:50])`,
      keluaran: `berkas baru 900 byte, ruang sisa 124 byte
yang dibaca program : b'Rapat hari Senin pukul 09.00.\\n'
yang ada di baliknya: b'Daftar tamu: Meja 7, Meja 12. Daftar tamu: Meja 7,'`,
      catatan: `Program biasa berhenti di ukuran berkas, jadi tidak pernah menampilkan sisanya. Citra disk yang diambil sektor demi sektor merekam semuanya.

Karena itu pemeriksa menyalin **seluruh disk**, bukan hanya berkas-berkasnya.`
    },
    {
      petunjuk: 'Cari penandanya dulu, lalu isi rentangnya dengan nol.',
      bahasa: 'python',
      kode: `import hashlib

K = 1024                                          # satu klaster
sha = lambda b: hashlib.sha256(bytes(b)).hexdigest()[:12]
isi = lambda n, a: bytes((i * a + 11) % 251 for i in range(n)).replace(b"\\xff\\xd9", b"\\xff\\x00")
ASLI = {
    "foto.jpg": b"\\xff\\xd8\\xff\\xe0" + isi(2600, 37) + b"\\xff\\xd9",
    "denah.png": b"\\x89PNG\\r\\n\\x1a\\n" + isi(1900, 53) + b"\\0\\0\\0\\0IEND\\xaeB\`\\x82",
    "laporan.pdf": b"%PDF-1.4\\n" + b"isi laporan " * 200 + b"%%EOF\\n",
    "catatan.txt": b"beras, telur, minyak\\n" * 20,
}
disk, tabel, k = bytearray(32 * K), [], 2
for nama, b in ASLI.items():
    disk[k * K:k * K + len(b)] = b
    tabel.append([nama, k, len(b), "aktif"])
    k += -(-len(b) // K)

PENANDA = [("JPEG", b"\\xff\\xd8\\xff", b"\\xff\\xd9"), ("PNG", b"\\x89PNG\\r\\n\\x1a\\n", b"IEND\\xaeB\`\\x82"), ("PDF", b"%PDF-", b"%%EOF\\n")]

def carve(citra, penanda=PENANDA):
    hasil = []
    for jenis, kepala, ekor in penanda:
        i = citra.find(kepala)
        while i >= 0 and (j := citra.find(ekor, i + len(kepala))) >= 0:
            hasil.append((jenis, i, bytes(citra[i:j + len(ekor)])))
            i = citra.find(kepala, j)
    return hasil

print("sebelum:", [j for j, *_ in carve(disk)])
nama, k, n, _ = tabel[2]
disk[k * K:k * K + n] = bytes(n)
print("sesudah:", [j for j, *_ in carve(disk)], "-", nama, "ditimpa nol")
print("sisa isinya:", disk.count(b"isi laporan"))`,
      keluaran: `sebelum: ['JPEG', 'PNG', 'PDF']
sesudah: ['JPEG', 'PNG'] - laporan.pdf ditimpa nol
sisa isinya: 0`,
      catatan: `Yang hilang bukan hanya penandanya. Seluruh isinya sudah diganti nol, jadi cara lain pun tidak akan menemukannya.

Untuk disk modern, sekali timpa sudah cukup. Anggapan bahwa harus ditimpa tujuh kali berasal dari disk lama.

Tetapi berkas itu mungkin punya salinan lain: berkas sementara, cadangan otomatis, atau swap.`
    },
    {
      petunjuk: 'Pada SSD, siapa yang menentukan di mana data benar-benar ditulis?',
      jawab: `| Media | Cara yang benar | Alasannya |
|---|---|---|
| **Disk magnetik** | timpa seluruhnya sekali | data ditulis di tempat yang diminta, jadi menimpa benar-benar menggantinya |
| **SSD** | perintah hapus aman dari pembuatnya (*secure erase* atau *sanitize*) | pengendali SSD memindah-mindahkan data supaya selnya awet. Menimpa sebuah berkas sering menulis ke sel **lain**, dan yang lama masih ada |
| **Terenkripsi penuh** | hapus **kuncinya** | tanpa kunci, seluruh isinya hanya angka acak. Selesai dalam sedetik |

**Yang paling praktis:** aktifkan enkripsi penuh **sejak laptop baru dipakai**. Saat akan dijual, cukup hapus kuncinya, apa pun jenis disknya.

Kalau medianya rusak dan tidak bisa diperintah lagi, hancurkan fisiknya.`
    }
  ]
});


TOPICS.push({
  id: 'forensik-timeline',
  judul: 'Analisis Garis Waktu & Jejak Pemalsuan Waktu',
  kategori: 'forensik',
  tag: ['garis waktu', 'MACB', 'zona waktu', 'UTC', 'resolusi cap waktu', 'timestomping', '$STANDARD_INFORMATION', '$FILE_NAME'],
  ringkas: 'Selisih tujuh jam antara WIB dan UTC cukup untuk membuat berkas tampak dibuat setelah pelakunya logout.',

  fungsi: `**Menyusun urutan kejadian dari banyak sumber yang mencatat waktu dengan cara berbeda — dan mengenali cap waktu yang sengaja dipalsukan.**

Terpakai di:

- **Merekonstruksi insiden** — kapan penyusup masuk, apa yang dilakukannya, dan kapan keluar
- **Menggabungkan log** dari peladen, aplikasi, dan perangkat yang zona waktunya berbeda — pekerjaan sehari-hari administrator sistem, bukan cuma pemeriksa forensik
- **Menjawab pertanyaan "mana yang lebih dulu"** di laporan insiden atau di sidang
- **Mengenali upaya menghapus jejak** yang mengubah cap waktu berkas
- **Menulis kode yang menyimpan waktu dengan benar** — hampir setiap bug zona waktu di aplikasi berasal dari hal yang sama dengan bab ini

Kesalahan yang paling merusak: **menggabungkan sumber tanpa menyamakan zona waktunya.** Pada contoh di topik ini, selisih tujuh jam antara WIB dan UTC membuat berkas tampak dibuat setelah pelakunya logout, dan data tampak diunggah sebelum dibaca — dua kejadian yang mustahil, dari data yang seluruhnya benar.

Dan kesalahan pemeriksa pemula yang paling sering: **menganggap waktu dibuat yang lebih baru dari waktu diubah sebagai tanda pemalsuan.** Untuk berkas salinan, itu justru wajar.`,
  feynman: {
    inti: `Detektif menyusun cerita dari jam: pukul berapa pintu dibuka, kapan lampu dimatikan, kapan telepon berdering. Urutan kejadian sering lebih berbicara daripada kejadian itu sendiri.

Setiap berkas membawa beberapa jam. Kapan **isinya diubah** (M), kapan **dibaca** (A), kapan **catatannya diubah** (C), dan kapan **dibuat** (B). Dengan menyusun jam-jam itu dari banyak berkas, pemeriksa bisa merekonstruksi urutan kerja seseorang.

Tetapi jam berkas bisa berbohong. Jam itu bisa diubah dengan sengaja, ikut berubah saat berkas disalin, atau tertimpa saat berkas dibuka. Karena itu satu jam tidak pernah dipercaya sendirian. Ia dicocokkan dengan sumber lain seperti log sistem, riwayat aplikasi, atau metadata di dalam berkas.`,
    istilah: [
      { awam: 'kapan isinya diubah', teknis: 'Modified (M)' },
      { awam: 'kapan dibaca', teknis: 'Accessed (A)' },
      { awam: 'kapan catatannya diubah', teknis: 'Changed / metadata change (C)' },
      { awam: 'kapan dibuat', teknis: 'Birth / Created (B)' },
      { awam: 'mengubah jam dengan sengaja', teknis: 'timestomping' },
      { awam: 'menyusun urutan dari banyak sumber', teknis: 'super timeline' }
    ],
    uji: [
      'Kenapa waktu akses (A) paling tidak bisa dipercaya?',
      'Apa artinya bila waktu dibuat sebuah berkas lebih baru daripada waktu diubahnya?',
      'Sumber lain apa yang bisa dipakai untuk mencocokkan jam sebuah berkas?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menggabungkan kejadian dari beberapa sumber ke satu garis waktu UTC, memperhitungkan resolusi cap waktu tiap sumber, mengenali tanda pemalsuan cap waktu tanpa terjebak kejanggalan yang wajar, dan menuliskan rekonstruksi yang memisahkan fakta dari tafsiran.',
    alat: ['Python dengan modul datetime', 'Beberapa sumber waktu nyata: log sistem, riwayat peramban, metadata berkas', 'Alat penampil metadata NTFS bila tersedia'],
    langkah: [
      { judul: 'Catat zona waktu setiap sumber sebelum membaca isinya',
        isi: `Untuk setiap sumber, tulis: zona waktu apa yang dipakai sumbernya, dan zona apa yang dipakai **alat** yang menampilkannya.

Keduanya sering berbeda. NTFS menyimpan UTC, tetapi banyak alat menampilkannya dalam waktu setempat. Kalau yang kamu catat cuma tampilannya, kamu mencatat hal yang salah.` },
      { judul: 'Ubah semuanya ke UTC sebelum mengurutkan',
        isi: `Satu garis waktu, satu zona. UTC dipilih bukan karena lebih benar, melainkan karena tidak punya waktu musim panas dan tidak berubah antar negara.

Setelah semua di UTC, baru urutkan. Mengurutkan angka jam dari zona yang berbeda menghasilkan cerita yang mustahil.` },
      { judul: 'Periksa apakah ceritanya masuk akal secara fisik',
        isi: `Berkas tidak mungkin dibaca sebelum dibuat. Unggahan tidak mungkin terjadi sebelum datanya ada. Login harus mendahului kegiatan di akun itu.

Kalau garis waktumu melanggar urutan fisik seperti ini, jangan dulu menyimpulkan ada pemalsuan. Periksa zona waktu dan jam sistem tiap sumber lebih dulu.` },
      { judul: 'Catat resolusi cap waktu tiap sumber',
        isi: `FAT32 mencatat waktu diubah dengan resolusi 2 detik dan dalam waktu setempat. NTFS 100 nanodetik dalam UTC. Log aplikasi sering cuma sampai detik.

Kesimpulan "A sebelum B" hanya sah kalau selisihnya melampaui resolusi sumber yang paling kasar.` },
      { judul: 'Bandingkan dua salinan waktu di NTFS',
        isi: `NTFS menyimpan cap waktu di \`$STANDARD_INFORMATION\` (mudah diubah alat biasa) dan di \`$FILE_NAME\` (diperbarui sistem berkas sendiri).

Kalau waktu dibuat di SI jauh lebih tua daripada di FN, itu tanda kuat seseorang mengubah SI.` },
      { judul: 'Periksa pecahan detiknya',
        isi: `NTFS mencatat sampai 100 nanodetik. Waktu yang terjadi secara alami hampir tidak pernah jatuh tepat di detik bulat.

Cap waktu dengan pecahan detik nol semua pada sistem berkas yang teliti adalah tanda yang layak dicatat — tetapi bukan bukti sendirian, karena berkas dari kamera atau FAT memang bulat.` },
      { judul: 'Jangan salah tafsir berkas salinan',
        isi: `Berkas yang disalin mendapat waktu dibuat **baru**, sementara waktu diubahnya ikut dibawa dari aslinya. Jadi dibuat setelah diubah adalah hal wajar untuk salinan.

Satu kejanggalan bukan bukti. Pola beberapa kejanggalan yang saling menguatkan yang layak dilaporkan.` },
      { judul: 'Tulis rekonstruksinya dengan batas yang jelas',
        isi: `Susun kejadian dengan selisih waktu dari kejadian pertama. Lalu tulis terpisah: apa yang **ditunjukkan** data, dan apa yang **tidak** bisa ditunjukkannya.

Garis waktu membuktikan urutan dan jarak kejadian. Ia tidak membuktikan siapa yang duduk di depan komputer.` }
    ],
    cek: [
      'Setiap sumber di garis waktumu tercatat zona waktu aslinya dan zona tampilan alatnya',
      'Garis waktumu tidak memuat urutan yang mustahil secara fisik',
      'Kesimpulan urutanmu memperhitungkan resolusi cap waktu sumber yang paling kasar',
      'Kamu tidak menandai berkas salinan sebagai pemalsuan hanya karena waktu dibuatnya lebih baru'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — satu data yang benar, dua cerita yang berbeda',

  konsep: `Hampir setiap pemeriksaan forensik berujung pada satu pertanyaan: **apa yang terjadi, dan dalam urutan apa?** Menjawabnya butuh menggabungkan waktu dari banyak sumber — dan setiap sumber punya caranya sendiri mencatat waktu.

**Satu berkas, empat cap waktu**

| Huruf | Nama | Artinya |
|---|---|---|
| M | Modified | isi berkas terakhir diubah |
| A | Accessed | berkas terakhir dibaca |
| C | Changed | metadata berubah — nama, izin |
| B | Born | berkas dibuat **di volume ini** |

Kata kuncinya di baris terakhir: **di volume ini**. Berkas yang disalin dari flashdisk mendapat waktu Born **baru** saat disalin, sementara waktu Modified-nya ikut dibawa dari aslinya.

Akibatnya, Born yang lebih baru daripada Modified adalah hal **wajar** untuk berkas salinan. Salah menafsirkannya sebagai pemalsuan adalah kesalahan pemeriksa pemula yang paling sering.

Satu catatan jujur: waktu Accessed sering tidak bisa diandalkan. Banyak sistem operasi modern menonaktifkan atau menunda pembaruannya demi kinerja, sehingga membaca berkas belum tentu mengubahnya.

**Tiga sumber, tanpa menyamakan zona**

Enam kejadian dari tiga sumber — peramban dan log masuk diekspor dalam **UTC**, cap waktu sistem berkas ditampilkan alat pemeriksa dalam **WIB** (UTC+7).

Diurutkan dari angka jamnya apa adanya:

| Jam | Sumber | Kejadian |
|---|---|---|
| 06:41:10 | peramban | unduh alat_pemindai.zip |
| 06:52:03 | log masuk | login admin |
| 07:03:12 | peramban | unggah ke file-share-gratis.example |
| 07:05:30 | log masuk | logout admin |
| 13:41:55 | sistem berkas | alat_pemindai.zip dibuat |
| 13:58:40 | sistem berkas | data_pelanggan.csv dibaca |

Menurut urutan ini, berkas zip baru muncul di disk jauh setelah admin logout — dan data diunggah sebelum dibaca. **Dua kejadian yang mustahil.**

**Setelah semuanya diubah ke UTC:**

| Jam UTC | Sumber | Kejadian |
|---|---|---|
| 06:41:10 | peramban | unduh alat_pemindai.zip |
| 06:41:55 | sistem berkas | alat_pemindai.zip dibuat |
| 06:52:03 | log masuk | login admin |
| 06:58:40 | sistem berkas | data_pelanggan.csv dibaca |
| 07:03:12 | peramban | unggah ke file-share-gratis.example |
| 07:05:30 | log masuk | logout admin |

Sekarang ceritanya masuk akal: unduh alat, berkas zip muncul di disk 45 detik kemudian, login, data dibaca, diunggah ke luar, logout.

**Tidak ada satu angka pun yang berubah** selain zona waktunya. NTFS menyimpan UTC, tetapi alat pemeriksanya menampilkan dalam waktu setempat. Selisih tujuh jam itu cukup untuk membalik seluruh cerita.

Pelajarannya: catat zona waktu **setiap** sumber — termasuk zona tampilan alat pemeriksanya — sebelum menggabungkan.

**Resolusi cap waktu**

| Sistem berkas | Resolusi | Zona |
|---|---|---|
| FAT32 | 2 detik (Modified) | setempat, tanpa keterangan zona |
| NTFS | 100 nanodetik | UTC |
| ext4 | 1 nanodetik | UTC |
| exFAT | 10 milidetik | setempat + selisih zona |

Berkas yang disimpan pukul 13:41:55 ke flashdisk FAT32 tercatat sebagai **13:41:54**.

Dua kejadian berselang satu detik bisa tercatat dengan waktu yang sama di FAT32, atau urutannya tampak terbalik terhadap sumber lain yang lebih teliti. Kesimpulan "A sebelum B" hanya sah kalau selisihnya **lebih besar dari resolusi sumber yang paling kasar**. Laporan yang mengabaikannya bisa dibantah di sidang oleh siapa pun yang paham sistem berkas.

**Timestomping: cap waktu yang diubah sengaja**

NTFS menyimpan cap waktu di dua tempat: \`$STANDARD_INFORMATION\` (SI), yang mudah diubah dengan alat biasa, dan \`$FILE_NAME\` (FN), yang diperbarui oleh sistem berkas sendiri.

| Berkas | Hasil pemeriksaan |
|---|---|
| laporan_q1.docx | tidak ada kejanggalan |
| foto_rapat.jpg | Born setelah Modified — **wajar untuk salinan** |
| **pemindai.exe** | **SI Born jauh lebih tua dari FN Born; pecahan detik nol** |
| catatan.txt | tidak ada kejanggalan |

pemindai.exe menunjukkan **dua tanda sekaligus**:

- Born di SI tercatat 2024, tetapi Born di FN tercatat pada hari kejadian
- pecahan detiknya nol semua, padahal NTFS mencatat sampai 100 nanodetik — waktu yang terjadi alami hampir tidak pernah jatuh tepat di detik bulat

Pelaku mengubah SI supaya alatnya tampak sudah ada sejak 2024. Tetapi FN diperbarui sistem berkas sendiri, dan alat pengubah waktu yang umum tidak menyentuhnya.

Dan perhatikan foto_rapat.jpg: ia juga punya Born setelah Modified, dan itu **wajar** — ia disalin dari kamera pada hari kejadian, membawa waktu Modified aslinya dari November. **Satu kejanggalan bukan bukti; pola beberapa kejanggalan yang saling menguatkan yang layak dilaporkan.**

**Dari garis waktu ke rekonstruksi**

| Sejak awal | Kejadian |
|---|---|
| +00:00 | unduh alat_pemindai.zip |
| +00:45 | alat_pemindai.zip dibuat |
| +10:53 | login admin |
| +17:30 | data_pelanggan.csv dibaca |
| +22:02 | unggah ke luar |
| +24:20 | logout admin |

Seluruh kejadian berlangsung dalam 24 menit.

Garis waktu **tidak membuktikan siapa** yang duduk di depan komputer — ia membuktikan urutan dan jarak antar kejadian. Menyambungkannya ke seseorang butuh bukti lain: rekaman kamera, kartu akses, atau keterangan saksi. Laporan yang baik memisahkan dengan tegas apa yang **ditunjukkan** data dan apa yang **disimpulkan** pemeriksa.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "from datetime import datetime, timedelta, timezone\nWIB = timezone(timedelta(hours=7))\nUTC = timezone.utc\n\ndef t(s, zona):\n    return datetime.strptime(s, '%Y-%m-%d %H:%M:%S').replace(tzinfo=zona)\n\n# SALAH: mengurutkan teks jamnya apa adanya\nnaif = sorted(KEJADIAN, key=lambda k: k[1])\n\n# BENAR: setiap waktu membawa zonanya, lalu dibandingkan\nbenar = sorted(KEJADIAN, key=lambda k: t(k[1], k[2]))\n\n# naif  : zip 'dibuat' SETELAH logout  -> mustahil\n# benar : zip dibuat 45 detik setelah diunduh",
      penjelasan: `Dua baris pengurutan yang terlihat hampir sama, dan menghasilkan dua cerita yang berlawanan dari data yang seluruhnya benar.

**Baris naif mengurutkan teks.** \`k[1]\` adalah string seperti \`"2026-03-14 13:41:55"\`. Mengurutkan string berformat tanggal-jam memang memberi urutan waktu yang benar — **asalkan semuanya dalam zona yang sama**. Di sini tidak.

Hasilnya: berkas zip "dibuat" pukul 13:41:55, jauh setelah admin logout pukul 07:05:30. Padahal 13:41:55 itu WIB, dan dalam UTC ia adalah 06:41:55 — empat puluh lima detik setelah unduhan, sebelum login.

**Baris benar mengurutkan waktu yang tahu zonanya.** Fungsi \`t()\` memasang zona ke setiap waktu sebelum dibandingkan. Python lalu membandingkan **titik waktu yang sebenarnya**, bukan angka di jam dinding.

Perhatikan bahwa tidak ada konversi manual di kode ini — tidak ada "kurangi tujuh jam". Waktu yang membawa zonanya bisa dibandingkan langsung, dan Python yang mengurus selisihnya. Ini jauh lebih aman daripada menghitung selisih dengan tangan, karena tidak ada kesempatan salah arah (menambah padahal harus mengurangi) atau salah besar selisih.

**Kenapa kesalahan ini begitu mudah terjadi.**

Karena **setiap data di dalamnya benar**. Log peramban benar mencatat 06:41:10 UTC. Alat pemeriksa benar menampilkan 13:41:55 WIB. Tidak ada yang rusak, tidak ada yang dipalsukan.

Yang salah cuma satu hal: waktu-waktu itu **disalin tanpa zonanya** ke satu tabel, lalu diperlakukan sebagai angka yang bisa dibandingkan. Begitu zona terlepas dari angkanya, informasinya hilang, dan tidak ada cara memulihkannya dari tabel itu saja.

**Dan kenapa ini bukan cuma masalah forensik.**

Bug zona waktu adalah salah satu bug paling umum di aplikasi mana pun:

- jadwal rapat yang muncul tujuh jam meleset untuk peserta di kota lain
- laporan harian yang memotong transaksi di tengah malam UTC, bukan tengah malam WIB — sehingga penjualan pukul 06.30 pagi masuk ke hari kemarin
- pengingat yang terkirim dua kali atau tidak terkirim sama sekali saat pergantian waktu musim panas di negara lain

Semuanya berasal dari hal yang sama: menyimpan waktu **tanpa** zonanya.

Kaidah yang mencegah hampir semuanya: **simpan dalam UTC, bawa zonanya ke mana pun, dan ubah ke waktu setempat hanya di saat ditampilkan kepada manusia.** Itu persis yang dilakukan NTFS — dan persis kenapa alat pemeriksa yang menampilkannya dalam WIB bisa menjebak pemeriksa yang lupa bahwa itu cuma tampilan.`
    },
    {
      bahasa: 'python',
      kode: "for nama, si_born, fn_born, si_mod in BERKAS:\n    tanda = []\n    if urai(si_born) < urai(fn_born) - timedelta(seconds=1):\n        tanda.append('SI Born JAUH lebih tua dari FN Born')\n    if si_born.endswith('.0000000') and si_mod.endswith('.0000000'):\n        tanda.append('pecahan detik semuanya nol')\n    if urai(si_born) > urai(si_mod):\n        tanda.append('Born setelah Modified (wajar untuk SALINAN)')\n\n# pemindai.exe  : dua tanda -> layak dilaporkan\n# foto_rapat.jpg: Born setelah Modified -> WAJAR (salinan)",
      penjelasan: `Tiga pemeriksaan, dan pelajaran terpentingnya ada di yang ketiga — yang **bukan** tanda pemalsuan.

**Pemeriksaan pertama: SI lawan FN.**

NTFS menyimpan cap waktu setiap berkas di dua atribut. \`$STANDARD_INFORMATION\` adalah yang ditampilkan penjelajah berkas dan yang bisa diubah lewat antarmuka pemrograman biasa sistem operasi. \`$FILE_NAME\` diperbarui oleh sistem berkas sendiri pada kejadian tertentu — terutama saat berkas dibuat, diganti nama, atau dipindah.

Alat pengubah cap waktu yang umum bekerja lewat antarmuka biasa, sehingga cuma mengubah SI. FN tetap membawa waktu yang sebenarnya.

Jadi kalau SI Born menyatakan 2024 dan FN Born menyatakan hari kejadian, keduanya tidak mungkin sama-sama benar — dan yang lebih sulit dipalsukan adalah FN.

Satu kejujuran penting: alat yang lebih canggih **bisa** mengubah FN juga, misalnya dengan memindahkan berkas setelah mengubah SI. Jadi FN yang cocok dengan SI bukan bukti tidak ada pemalsuan. Pemeriksaan ini menangkap pemalsuan yang umum, bukan semua pemalsuan.

**Pemeriksaan kedua: pecahan detik.**

NTFS mencatat waktu sampai satuan 100 nanodetik. Berkas yang dibuat oleh kejadian alami — seseorang menyimpan dokumen, program menulis log — hampir tidak pernah jatuh tepat di detik bulat. Peluang tujuh angka pecahan semuanya nol adalah satu banding sepuluh juta.

Tetapi alat pengubah cap waktu sering meminta pengguna mengetik tanggal dan jam, dan pengguna mengetik detik bulat. Hasilnya: pecahan nol.

Batasnya harus disebut: berkas dari kamera, dari arsip ZIP, atau yang pernah melewati FAT32 memang punya waktu bulat, karena sumbernya tidak mencatat pecahan. Tanda ini berguna **hanya** untuk berkas yang seharusnya lahir di NTFS.

**Pemeriksaan ketiga, dan kenapa ia sengaja dilabeli "wajar".**

Born setelah Modified terdengar mustahil — bagaimana berkas diubah sebelum ia ada?

Tetapi Born adalah waktu berkas lahir **di volume ini**. Ketika foto disalin dari kamera, ia lahir di laptop pada saat penyalinan, sementara waktu Modified-nya dibawa dari kamera — dari saat foto diambil, berbulan sebelumnya.

Jadi setiap berkas salinan akan menunjukkan pola ini. Pada disk yang aktif dipakai, ribuan berkas bisa menunjukkannya.

Pemeriksa yang menandai pola ini sebagai pemalsuan akan menghasilkan ribuan "temuan" palsu — dan laporannya akan kehilangan kepercayaan begitu satu saja dijelaskan sebagai salinan biasa.

**Dari ketiganya keluar satu kaidah kerja**: yang dilaporkan bukan kejanggalan tunggal, melainkan **pola beberapa kejanggalan yang saling menguatkan**. pemindai.exe punya dua tanda independen, dan keduanya menunjuk ke arah yang sama. foto_rapat.jpg punya satu pola, dan pola itu punya penjelasan yang wajar.

Dan tafsiran "kemungkinan besar dipalsukan" tetap harus ditulis sebagai **tafsiran** — disertai dasarnya, dan disertai keterbatasannya: data ini tidak menunjukkan siapa yang mengubahnya.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Analisis garis waktu & jejak pemalsuan waktu
# ============================================
from datetime import datetime, timedelta, timezone

WIB = timezone(timedelta(hours=7))
UTC = timezone.utc

def t(s, zona):
    return datetime.strptime(s, "%Y-%m-%d %H:%M:%S").replace(tzinfo=zona)

# --------------------------------------------
# 1. Satu berkas, empat cap waktu
# --------------------------------------------
print("--- MACB: empat cap waktu yang berbeda arti ---")
MACB = [
    ("M", "Modified", "isi berkas terakhir diubah"),
    ("A", "Accessed", "berkas terakhir dibaca"),
    ("C", "Changed",  "metadata berubah (nama, izin)"),
    ("B", "Born",     "berkas dibuat di volume INI"),
]
for h, n, arti in MACB:
    print("  " + h + "  " + n.ljust(10) + arti)
print("")
print("  'Born' berarti dibuat di volume ini, bukan dibuat")
print("  pertama kali di dunia. Berkas yang disalin dari flashdisk")
print("  mendapat waktu Born BARU saat disalin, sementara waktu")
print("  Modified-nya ikut dibawa dari aslinya.")
print("")
print("  Akibatnya: Born yang LEBIH BARU dari Modified adalah hal")
print("  yang wajar untuk berkas salinan. Itu bukan tanda")
print("  pemalsuan -- dan salah menafsirkannya adalah kesalahan")
print("  pemeriksa pemula yang paling sering.")

# --------------------------------------------
# 2. Tiga sumber, tiga zona waktu
# --------------------------------------------
print("")
print("--- menggabungkan tiga sumber tanpa menyamakan zona ---")
# (sumber, waktu apa adanya, zona asli sumber, kejadian)
KEJADIAN = [
    ("peramban",   "2026-03-14 06:41:10", UTC, "unduh alat_pemindai.zip"),
    ("sistem berkas", "2026-03-14 13:41:55", WIB,
     "alat_pemindai.zip dibuat (Born)"),
    ("log masuk",  "2026-03-14 06:52:03", UTC, "login admin dari 10.0.0.23"),
    ("sistem berkas", "2026-03-14 13:58:40", WIB,
     "data_pelanggan.csv dibaca (Accessed)"),
    ("peramban",   "2026-03-14 07:03:12", UTC,
     "unggah ke file-share-gratis.example"),
    ("log masuk",  "2026-03-14 07:05:30", UTC, "logout admin"),
]

print("  URUTAN NAIF (angka jam dibandingkan apa adanya):")
naif = sorted(KEJADIAN, key=lambda k: k[1])
for s, w, z, k in naif:
    print("    " + w[11:] + "  " + s.ljust(14) + k)
print("")
print("  Menurut urutan ini, berkas zip BARU dibuat di disk jauh")
print("  setelah admin logout -- dan pelanggan diunggah sebelum")
print("  datanya dibaca. Dua kejadian yang mustahil.")

print("")
print("  URUTAN BENAR (semua diubah ke UTC dulu):")
benar = sorted(KEJADIAN, key=lambda k: t(k[1], k[2]))
for s, w, z, k in benar:
    utc = t(w, z).astimezone(UTC).strftime("%H:%M:%S")
    print("    " + utc + "  " + s.ljust(14) + k)
print("")
print("  Sekarang ceritanya masuk akal: unduh alat, berkas zip")
print("  muncul di disk 45 detik kemudian, login admin, data")
print("  pelanggan dibaca, diunggah ke luar, lalu logout.")
print("")
print("  Tidak ada yang berubah selain zona waktunya. NTFS")
print("  menyimpan UTC, tetapi alat yang dipakai mengekspor cap")
print("  waktunya MENAMPILKANNYA dalam waktu setempat (WIB, UTC+7),")
print("  sementara log dan peramban diekspor dalam UTC. Selisih")
print("  tujuh jam itu cukup untuk membalik seluruh cerita.")
print("")
print("  Pelajarannya: catat zona waktu SETIAP sumber -- termasuk")
print("  zona tampilan alat pemeriksanya -- sebelum menggabungkan.")

# --------------------------------------------
# 3. Resolusi waktu berbeda tiap sistem berkas
# --------------------------------------------
print("")
print("--- resolusi cap waktu tiap sistem berkas ---")
RESOLUSI = [
    ("FAT32",  "2 detik (Modified)", "waktu SETEMPAT, tanpa zona"),
    ("NTFS",   "100 nanodetik",      "UTC"),
    ("ext4",   "1 nanodetik",        "UTC"),
    ("exFAT",  "10 milidetik",       "setempat + selisih zona"),
]
for a, b, c in RESOLUSI:
    print("  " + a.ljust(8) + b.ljust(21) + c)
print("")
asli = t("2026-03-14 13:41:55", WIB)
fat = asli.replace(second=asli.second - asli.second % 2)
print("  Berkas disimpan pukul 13:41:55 ke flashdisk FAT32")
print("  tercatat sebagai        : " + fat.strftime("%H:%M:%S"))
print("")
print("  Dua kejadian yang berselang satu detik bisa tercatat")
print("  dengan waktu yang SAMA di FAT32, atau urutannya tampak")
print("  terbalik terhadap sumber lain yang lebih teliti.")
print("")
print("  Kesimpulan seperti 'A terjadi sebelum B' hanya sah kalau")
print("  selisihnya lebih besar dari resolusi sumber yang paling")
print("  kasar. Laporan yang mengabaikannya bisa dibantah di")
print("  sidang oleh pembela yang paham sistem berkas.")

# --------------------------------------------
# 4. Mendeteksi cap waktu yang dipalsukan
# --------------------------------------------
print("")
print("--- timestomping: cap waktu yang diubah sengaja ---")
# Di NTFS ada dua salinan waktu: $STANDARD_INFORMATION (SI) yang
# mudah diubah alat biasa, dan $FILE_NAME (FN) yang diperbarui
# oleh sistem berkas sendiri.
BERKAS = [
    # nama, SI born, FN born, SI modified (dengan pecahan detik)
    # ditampilkan dalam WIB oleh alat pemeriksa, seperti bagian 2
    ("laporan_q1.docx",   "2026-01-10 09:12:44.3817264",
                          "2026-01-10 09:12:44.3817264",
                          "2026-03-02 15:40:11.9021137"),
    ("foto_rapat.jpg",    "2026-03-14 13:41:55.2230045",
                          "2026-03-14 13:41:55.2230045",
                          "2025-11-20 08:15:03.0000000"),
    ("pemindai.exe",      "2024-06-01 10:00:00.0000000",
                          "2026-03-14 13:42:07.6610932",
                          "2024-06-01 10:00:00.0000000"),
    ("catatan.txt",       "2026-02-27 20:05:31.1188420",
                          "2026-02-27 20:05:31.1188420",
                          "2026-03-10 07:22:49.5051016"),
]

def urai(s):
    return datetime.strptime(s[:26], "%Y-%m-%d %H:%M:%S.%f")

print("  " + "berkas".ljust(17) + "periksa")
for nama, si_b, fn_b, si_m in BERKAS:
    tanda = []
    if urai(si_b) < urai(fn_b) - timedelta(seconds=1):
        tanda.append("SI Born JAUH lebih tua dari FN Born")
    if si_b.endswith(".0000000") and si_m.endswith(".0000000"):
        tanda.append("pecahan detik semuanya nol")
    if urai(si_b) > urai(si_m):
        tanda.append("Born setelah Modified (wajar untuk SALINAN)")
    print("  " + nama.ljust(17)
          + ("tidak ada kejanggalan" if not tanda else tanda[0]))
    for x in tanda[1:]:
        print("  " + "".ljust(17) + x)
print("")
print("  pemindai.exe menunjukkan DUA tanda sekaligus:")
print("    - Born di SI tercatat 2024, tetapi Born di FN tercatat")
print("      14 Maret 2026 -- hari kejadian.")
print("    - Pecahan detiknya nol semua, padahal NTFS mencatat")
print("      sampai 100 nanodetik. Waktu yang terjadi alami hampir")
print("      tidak pernah jatuh tepat di detik bulat.")
print("")
print("  Pelaku mengubah SI supaya alatnya tampak sudah ada sejak")
print("  2024. Tetapi FN diperbarui oleh sistem berkas sendiri,")
print("  dan alat pengubah waktu yang biasa tidak menyentuhnya.")
print("")
print("  foto_rapat.jpg juga punya Born setelah Modified -- dan")
print("  itu WAJAR: ia disalin dari kamera pada hari kejadian,")
print("  membawa waktu Modified aslinya dari November. Satu")
print("  kejanggalan bukan bukti; pola beberapa kejanggalan yang")
print("  saling menguatkan yang layak dilaporkan.")

# --------------------------------------------
# 5. Menyusun cerita dari garis waktu
# --------------------------------------------
print("")
print("--- dari garis waktu ke rekonstruksi kejadian ---")
awal = t("2026-03-14 06:41:10", UTC)
print("  " + "sejak awal".ljust(12) + "kejadian")
for s, w, z, k in benar:
    selisih = int((t(w, z) - awal).total_seconds())
    print("  " + ("+%02d:%02d" % (selisih // 60, selisih % 60)).ljust(12)
          + k)
print("")
lama = (t(benar[-1][1], benar[-1][2]) - awal).total_seconds() / 60
print("  (menit:detik) Seluruh kejadian berlangsung dalam "
      + ("%.0f" % lama) + " menit.")
print("")
print("  Garis waktu tidak membuktikan SIAPA yang duduk di depan")
print("  komputer -- ia cuma membuktikan urutan dan jarak antar")
print("  kejadian. Menyambungkannya ke seseorang butuh bukti lain:")
print("  rekaman kamera, kartu akses, atau pengakuan.")
print("")
print("  Laporan yang baik memisahkan dengan tegas apa yang")
print("  DITUNJUKKAN data dan apa yang DISIMPULKAN pemeriksa.")` },
  output: `--- MACB: empat cap waktu yang berbeda arti ---
  M  Modified  isi berkas terakhir diubah
  A  Accessed  berkas terakhir dibaca
  C  Changed   metadata berubah (nama, izin)
  B  Born      berkas dibuat di volume INI

  'Born' berarti dibuat di volume ini, bukan dibuat
  pertama kali di dunia. Berkas yang disalin dari flashdisk
  mendapat waktu Born BARU saat disalin, sementara waktu
  Modified-nya ikut dibawa dari aslinya.

  Akibatnya: Born yang LEBIH BARU dari Modified adalah hal
  yang wajar untuk berkas salinan. Itu bukan tanda
  pemalsuan -- dan salah menafsirkannya adalah kesalahan
  pemeriksa pemula yang paling sering.

--- menggabungkan tiga sumber tanpa menyamakan zona ---
  URUTAN NAIF (angka jam dibandingkan apa adanya):
    06:41:10  peramban      unduh alat_pemindai.zip
    06:52:03  log masuk     login admin dari 10.0.0.23
    07:03:12  peramban      unggah ke file-share-gratis.example
    07:05:30  log masuk     logout admin
    13:41:55  sistem berkas alat_pemindai.zip dibuat (Born)
    13:58:40  sistem berkas data_pelanggan.csv dibaca (Accessed)

  Menurut urutan ini, berkas zip BARU dibuat di disk jauh
  setelah admin logout -- dan pelanggan diunggah sebelum
  datanya dibaca. Dua kejadian yang mustahil.

  URUTAN BENAR (semua diubah ke UTC dulu):
    06:41:10  peramban      unduh alat_pemindai.zip
    06:41:55  sistem berkas alat_pemindai.zip dibuat (Born)
    06:52:03  log masuk     login admin dari 10.0.0.23
    06:58:40  sistem berkas data_pelanggan.csv dibaca (Accessed)
    07:03:12  peramban      unggah ke file-share-gratis.example
    07:05:30  log masuk     logout admin

  Sekarang ceritanya masuk akal: unduh alat, berkas zip
  muncul di disk 45 detik kemudian, login admin, data
  pelanggan dibaca, diunggah ke luar, lalu logout.

  Tidak ada yang berubah selain zona waktunya. NTFS
  menyimpan UTC, tetapi alat yang dipakai mengekspor cap
  waktunya MENAMPILKANNYA dalam waktu setempat (WIB, UTC+7),
  sementara log dan peramban diekspor dalam UTC. Selisih
  tujuh jam itu cukup untuk membalik seluruh cerita.

  Pelajarannya: catat zona waktu SETIAP sumber -- termasuk
  zona tampilan alat pemeriksanya -- sebelum menggabungkan.

--- resolusi cap waktu tiap sistem berkas ---
  FAT32   2 detik (Modified)   waktu SETEMPAT, tanpa zona
  NTFS    100 nanodetik        UTC
  ext4    1 nanodetik          UTC
  exFAT   10 milidetik         setempat + selisih zona

  Berkas disimpan pukul 13:41:55 ke flashdisk FAT32
  tercatat sebagai        : 13:41:54

  Dua kejadian yang berselang satu detik bisa tercatat
  dengan waktu yang SAMA di FAT32, atau urutannya tampak
  terbalik terhadap sumber lain yang lebih teliti.

  Kesimpulan seperti 'A terjadi sebelum B' hanya sah kalau
  selisihnya lebih besar dari resolusi sumber yang paling
  kasar. Laporan yang mengabaikannya bisa dibantah di
  sidang oleh pembela yang paham sistem berkas.

--- timestomping: cap waktu yang diubah sengaja ---
  berkas           periksa
  laporan_q1.docx  tidak ada kejanggalan
  foto_rapat.jpg   Born setelah Modified (wajar untuk SALINAN)
  pemindai.exe     SI Born JAUH lebih tua dari FN Born
                   pecahan detik semuanya nol
  catatan.txt      tidak ada kejanggalan

  pemindai.exe menunjukkan DUA tanda sekaligus:
    - Born di SI tercatat 2024, tetapi Born di FN tercatat
      14 Maret 2026 -- hari kejadian.
    - Pecahan detiknya nol semua, padahal NTFS mencatat
      sampai 100 nanodetik. Waktu yang terjadi alami hampir
      tidak pernah jatuh tepat di detik bulat.

  Pelaku mengubah SI supaya alatnya tampak sudah ada sejak
  2024. Tetapi FN diperbarui oleh sistem berkas sendiri,
  dan alat pengubah waktu yang biasa tidak menyentuhnya.

  foto_rapat.jpg juga punya Born setelah Modified -- dan
  itu WAJAR: ia disalin dari kamera pada hari kejadian,
  membawa waktu Modified aslinya dari November. Satu
  kejanggalan bukan bukti; pola beberapa kejanggalan yang
  saling menguatkan yang layak dilaporkan.

--- dari garis waktu ke rekonstruksi kejadian ---
  sejak awal  kejadian
  +00:00      unduh alat_pemindai.zip
  +00:45      alat_pemindai.zip dibuat (Born)
  +10:53      login admin dari 10.0.0.23
  +17:30      data_pelanggan.csv dibaca (Accessed)
  +22:02      unggah ke file-share-gratis.example
  +24:20      logout admin

  (menit:detik) Seluruh kejadian berlangsung dalam 24 menit.

  Garis waktu tidak membuktikan SIAPA yang duduk di depan
  komputer -- ia cuma membuktikan urutan dan jarak antar
  kejadian. Menyambungkannya ke seseorang butuh bukti lain:
  rekaman kamera, kartu akses, atau pengakuan.

  Laporan yang baik memisahkan dengan tegas apa yang
  DITUNJUKKAN data dan apa yang DISIMPULKAN pemeriksa.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Ubah seluruh kejadian ke UTC', waktu: 'O(n)', memori: 'n = jumlah kejadian' },
      { operasi: 'Urutkan garis waktu gabungan', waktu: 'O(n log n)', memori: 'n bisa jutaan untuk disk penuh' },
      { operasi: 'Periksa kejanggalan cap waktu per berkas', waktu: 'O(f)', memori: 'f = jumlah berkas' },
      { operasi: 'Cari kejadian di sekitar satu waktu', waktu: 'O(log n)', memori: 'pencarian biner pada garis waktu terurut' }
    ],
    intuisi: `Garis waktu lengkap dari satu disk bisa memuat jutaan kejadian — setiap berkas menyumbang empat cap waktu, ditambah log, riwayat peramban, dan registri. Mengurutkannya \`O(n log n)\` tetap cepat, dan sesudahnya setiap pertanyaan "apa yang terjadi sekitar pukul sekian" dijawab dengan pencarian biner.

Yang mahal bukan komputasinya, melainkan **pembacaannya**. Jutaan baris kejadian tidak bisa dibaca manusia. Karena itu pemeriksa bekerja dari **titik jangkar** — satu kejadian yang sudah diketahui, misalnya waktu unggahan dari log peladen — lalu memeriksa apa yang terjadi beberapa menit sebelum dan sesudahnya.

Garis waktu yang baik bukan yang paling lengkap, melainkan yang bisa menjawab pertanyaan penyidik dengan menunjuk beberapa baris yang tepat.`
  },

  proyek: [
    {
      nama: 'Eksperimen steganografi mandiri (praktik Komputer Forensik)',
      isi: `Cap waktu folder eksperimen ini cukup untuk merekonstruksi urutan kerjanya. Gambar-gambar asli dibuat 1 Mei sore. Pada 3 Mei, berkas \`_secret\` gambar A dibuat pukul 09.44, \`_error\` gambar B pukul 10.12, \`_error\` gambar A pukul 12.47, dan \`_secret\` gambar B pukul 12.50. Hasil StegSolve gambar A dibuat pukul 13.36, setelah kedua berkas turunannya ada. Pada semua berkas itu, waktu dibuat sama dengan waktu diubah, tanda bahwa setiap turunan disimpan sebagai berkas baru, bukan disalin dari tempat lain.

Ada satu jam yang tidak bisa dipakai: **waktu akses**. Semuanya menunjukkan tanggal saat folder ini dibaca untuk menyusun catatan ini, karena membaca berkas memang mengubah waktu aksesnya. Itulah contoh nyata kenapa A dianggap jam yang paling lemah.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menggabungkan waktu dari beberapa sumber tanpa menyamakan zona waktunya.',
      kenapa: 'Sumber yang berbeda mencatat atau menampilkan waktu dalam zona yang berbeda, dan angka jam yang dibandingkan apa adanya menghasilkan urutan yang salah. Selisih tujuh jam antara WIB dan UTC bisa membuat berkas tampak dibuat setelah pelakunya logout.',
      benar: 'Catat zona asli setiap sumber dan zona tampilan alatnya, ubah semuanya ke UTC, baru urutkan.'
    },
    {
      salah: 'Mencatat zona waktu tampilan alat sebagai zona waktu penyimpanan sumbernya.',
      kenapa: 'NTFS menyimpan UTC tetapi banyak alat pemeriksa menampilkannya dalam waktu setempat, sehingga pemeriksa yang mencatat tampilan mengira sumbernya menyimpan waktu setempat. Kekeliruan itu terbawa ke setiap perbandingan dengan sumber lain.',
      benar: 'Periksa pengaturan zona waktu alat pemeriksa dan catat secara terpisah dari zona penyimpanan sumbernya.'
    },
    {
      salah: 'Menyimpulkan urutan dua kejadian yang selisihnya lebih kecil dari resolusi cap waktu.',
      kenapa: 'FAT32 mencatat waktu diubah dengan resolusi dua detik, sehingga dua kejadian yang berselang satu detik bisa tercatat sama atau tampak terbalik terhadap sumber yang lebih teliti. Kesimpulan seperti itu mudah dibantah.',
      benar: 'Nyatakan urutan hanya bila selisihnya melampaui resolusi sumber yang paling kasar, dan sebut resolusi itu di laporan.'
    },
    {
      salah: 'Menandai waktu dibuat yang lebih baru dari waktu diubah sebagai tanda pemalsuan.',
      kenapa: 'Waktu dibuat mencatat kelahiran berkas di volume tempat ia berada, sehingga berkas salinan mendapat waktu dibuat baru sementara waktu diubahnya dibawa dari asal. Pola ini wajar dan bisa muncul pada ribuan berkas di disk yang aktif dipakai.',
      benar: 'Perlakukan pola itu sebagai tanda berkas salinan, dan cari kejanggalan lain yang independen sebelum menduga pemalsuan.'
    },
    {
      salah: 'Menganggap kecocokan waktu SI dan FN sebagai bukti tidak ada pemalsuan.',
      kenapa: 'Alat pengubah cap waktu yang umum hanya mengubah SI, tetapi teknik yang lebih canggih bisa ikut mengubah FN. Kecocokan keduanya hanya berarti pemalsuan yang umum tidak terdeteksi.',
      benar: 'Laporkan hasil perbandingan SI dan FN sebagai salah satu indikator, dan sebut keterbatasannya secara eksplisit.'
    },
    {
      salah: 'Memakai pecahan detik nol sebagai tanda pemalsuan untuk semua berkas.',
      kenapa: 'Berkas dari kamera, arsip ZIP, atau yang pernah melewati FAT32 memang punya waktu bulat karena sumbernya tidak mencatat pecahan detik. Tanda ini hanya bermakna untuk berkas yang seharusnya lahir di sistem berkas yang teliti.',
      benar: 'Pakai tanda pecahan detik nol hanya bersama asal-usul berkas yang diketahui, dan hanya sebagai penguat indikator lain.'
    },
    {
      salah: 'Menyimpulkan pelaku dari garis waktu.',
      kenapa: 'Garis waktu membuktikan urutan dan jarak kejadian di sebuah akun atau perangkat, bukan identitas orang yang memakainya. Akun bisa dipakai orang lain dan perangkat bisa diakses dari jauh.',
      benar: 'Tulis garis waktu sebagai fakta tentang kejadian, dan sambungkan ke seseorang hanya dengan bukti lain seperti rekaman kamera atau kartu akses.'
    }
  ],

  analogi: `Bayangkan kamu menyusun ulang kejadian **kehilangan barang di sebuah asrama** dari tiga catatan.

**Buku tamu satpam** mencatat: *"Tamu masuk 13.40, keluar 14.05."*

**Rekaman kamera lorong** — yang jamnya disetel ke waktu Greenwich karena dibeli dari luar negeri — mencatat: *"Seseorang masuk kamar 12 pukul 06.52."*

**Catatan penghuni kamar 12**: *"Tas saya masih ada waktu saya berangkat 13.30."*

Kalau kamu menyusunnya apa adanya, orang di kamera masuk kamar 12 pukul 06.52 — tujuh jam sebelum tamunya datang, dan sebelum penghuninya berangkat. Tamu itu jelas tidak bersalah; kejadiannya pagi hari.

Tapi jam kamera itu **tujuh jam di belakang**. 06.52 di kamera berarti 13.52 waktu setempat — dua belas menit setelah tamu masuk, dan dua puluh dua menit setelah penghuni berangkat.

Satu kesimpulan membebaskan tamunya. Kesimpulan lain menempatkannya tepat di tengah kejadian. **Datanya sama. Yang berbeda cuma apakah kamu tahu jam kamera itu disetel ke zona mana.**

**Sekarang soal ketelitian jam.**

Buku tamu satpam ditulis tangan, dibulatkan ke lima menit. Kamera mencatat sampai detik.

Kalau kamera menunjukkan seseorang di lorong pukul 13.41 dan buku tamu mencatat tamu masuk 13.40, kamu **tidak bisa** menyimpulkan tamu itu sudah masuk sebelum orang di lorong — karena "13.40" di buku tamu bisa berarti kapan saja antara 13.38 dan 13.42.

**Terakhir, soal catatan yang diubah.**

Penghuni kamar 12 menyerahkan catatan pembelian tasnya: *"Dibeli 1 Juni 2024."* Tetapi kuitansi dari tokonya, yang dicetak mesin kasir, bertanggal 14 Maret 2026.

Catatan tangan bisa ditulis ulang kapan saja. Kuitansi mesin kasir tidak bisa diubah pembeli.

Itu SI dan FN.

Dan satu hal lagi yang harus diingat: penghuni kamar 11 menyerahkan kuitansi pembelian **bekas** — barangnya dibeli bulan November dari orang lain, dan kuitansinya bertanggal Maret. "Dibeli setelah dibuat" terdengar janggal, tetapi itu wajar untuk barang bekas.

Satu keanehan bukan bukti. Dua keanehan yang saling menguatkan pada barang yang sama — itu yang layak dicatat.`,

  latihan: [
    'Jelaskan beda keempat cap waktu MACB, dan kenapa waktu Born berarti kelahiran di volume ini.',
    'Salin sebuah berkas dari flashdisk ke laptopmu, lalu bandingkan waktu dibuat dan waktu diubah salinannya dengan aslinya.',
    'Kumpulkan enam kejadian dari tiga sumber dengan zona waktu berbeda, lalu urutkan sekali tanpa menyamakan zona dan sekali setelah diubah ke UTC.',
    'Tunjukkan satu urutan yang mustahil secara fisik pada hasil pengurutan naifmu, lalu jelaskan penyebabnya.',
    'Periksa pengaturan zona waktu tampilan pada alat yang kamu pakai untuk melihat metadata berkas.',
    'Simpan berkas ke flashdisk berformat FAT32 pada detik ganjil, lalu periksa cap waktu yang tercatat.',
    'Jelaskan kenapa perbedaan SI dan FN pada NTFS bisa menjadi tanda pemalsuan, beserta keterbatasannya.',
    'Hitung peluang tujuh angka pecahan detik semuanya nol secara kebetulan, lalu sebutkan tiga asal berkas yang wajar punya waktu bulat.',
    'Susun rekonstruksi kejadian dengan selisih waktu dari kejadian pertama untuk data contoh di topik ini.',
    'Tulis satu paragraf temuan yang memisahkan fakta, tafsiran beserta dasarnya, dan keterbatasan dari garis waktu yang kamu susun.'
  ],
  kunci: [
    {
      petunjuk: 'Isi, dibaca, metadata, lahir. Lahir di mana?',
      jawab: `| Huruf | Nama | Berubah kalau |
|---|---|---|
| **M** | Modified | **isinya** diubah |
| **A** | Accessed | berkasnya **dibaca** |
| **C** | Changed | **metadata**-nya berubah, misalnya nama atau izinnya |
| **B** | Born | berkasnya **dibuat di volume ini** |

**Kenapa "di volume ini":** menyalin berkas berarti membuat berkas **baru** di tempat tujuan, lalu mengisinya. Bagi sistem berkas tujuan, ia lahir saat itu juga. Waktu Modified dibawa dari aslinya karena isinya memang tidak diubah.

Akibatnya, surat yang ditulis tahun lalu dan disalin hari ini tercatat **lahir hari ini, diubah tahun lalu**. Itu wajar.

Memindahkan berkas di volume yang sama tidak mengubah waktu Born-nya, karena tidak ada berkas baru yang dibuat.`
    },
    {
      petunjuk: `Di PowerShell: \`Get-Item berkas | Select-Object CreationTime, LastWriteTime\`. Jalankan pada keduanya.`,
      jawab: `Hasilnya akan berpola seperti ini:

| | Dibuat | Diubah |
|---|---|---|
| Asli di flashdisk | 12 Nov 2026 09.14.20 | 12 Nov 2026 09.31.06 |
| Salinan di laptop | **29 Des 2026 10.02.47** | 12 Nov 2026 09.31.06 |

Angka di tabel ini contoh. Polanya yang penting:

- waktu **dibuat** pada salinan adalah saat kamu menyalinnya
- waktu **diubah** ikut dari aslinya

Jadi salinannya tampak diubah **sebelum** dibuat. Kalau flashdisknya FAT32, detik pada waktu diubah pasti genap.`
    },
    {
      petunjuk: 'Simpan setiap waktu bersama zonanya. Urutkan dari teksnya dulu, lalu dari waktu UTC-nya.',
      bahasa: 'python',
      kode: `from datetime import datetime, timedelta, timezone

UTC, WIB, WIT = timezone.utc, timezone(timedelta(hours=7)), timezone(timedelta(hours=9))
DATA = [
    ("log server", "02:10:05", UTC, "login akun gudang"),
    ("berkas laptop", "09:12:30", WIB, "stok.xlsx dibaca"),
    ("kamera pintu", "11:08:00", WIT, "seseorang masuk ruangan"),
    ("log server", "02:15:44", UTC, "stok.xlsx diunggah"),
    ("berkas laptop", "09:17:02", WIB, "stok.xlsx dihapus"),
    ("kamera pintu", "11:21:00", WIT, "seseorang keluar ruangan"),
]
utc = lambda jam, zona: datetime.fromisoformat(f"2026-05-04 {jam}").replace(tzinfo=zona).astimezone(UTC)

print("apa adanya:")
for s, jam, _, k in sorted(DATA, key=lambda d: d[1]):
    print(f"  {jam} {s:<14} {k}")
print("dalam UTC:")
for s, jam, z, k in sorted(DATA, key=lambda d: utc(d[1], d[2])):
    print(f"  {utc(jam, z):%H:%M:%S} {s:<14} {k}")`,
      keluaran: `apa adanya:
  02:10:05 log server     login akun gudang
  02:15:44 log server     stok.xlsx diunggah
  09:12:30 berkas laptop  stok.xlsx dibaca
  09:17:02 berkas laptop  stok.xlsx dihapus
  11:08:00 kamera pintu   seseorang masuk ruangan
  11:21:00 kamera pintu   seseorang keluar ruangan
dalam UTC:
  02:08:00 kamera pintu   seseorang masuk ruangan
  02:10:05 log server     login akun gudang
  02:12:30 berkas laptop  stok.xlsx dibaca
  02:15:44 log server     stok.xlsx diunggah
  02:17:02 berkas laptop  stok.xlsx dihapus
  02:21:00 kamera pintu   seseorang keluar ruangan`,
      catatan: `Yang pertama menghasilkan cerita yang kacau. Yang kedua menghasilkan cerita yang utuh: masuk ruangan, login, membaca, mengunggah, menghapus, keluar.

Tidak ada satu angka pun yang diubah selain zonanya.`
    },
    {
      petunjuk: 'Cari kejadian yang membutuhkan kejadian lain lebih dulu, tetapi muncul sebelumnya.',
      jawab: `**Dari hasil soal sebelumnya:** menurut urutan apa adanya, \`stok.xlsx\` **diunggah pukul 02.15**, tujuh jam sebelum berkasnya **dibaca** pukul 09.12. Dan orangnya baru **masuk ruangan** pukul 11.08, setelah semuanya selesai.

Mengunggah berkas mengharuskan program membacanya dulu. Jadi urutan itu mustahil.

**Penyebabnya:** log server mencatat dalam UTC, laptop dalam WIB (UTC+7), dan kamera dalam WIT (UTC+9). Selisihnya tujuh dan sembilan jam, bukan kejadian yang sesungguhnya.

Urutan yang mustahil adalah **petunjuk yang berguna**. Kalau menemukannya, periksa zona waktu dan ketepatan jamnya dulu, sebelum menuduh siapa pun.`
    },
    {
      petunjuk: 'Cari di pengaturan programnya: "time zone", "UTC", atau "local time". Lalu uji dengan berkas yang waktunya kamu tahu.',
      jawab: `**Cara memastikannya tanpa mencari pengaturannya:**

1. buat berkas baru dan catat jam di dinding, misalnya 10.05 WIB
2. buka berkas itu di alat pemeriksamu
3. bandingkan

| Yang ditampilkan | Artinya |
|---|---|
| 10.05 | waktu setempat |
| 03.05 | UTC |
| yang lain | zona lain, atau jam komputernya salah |

File Explorer di Windows selalu menampilkan waktu **setempat**. Banyak alat forensik memakai **UTC**, atau zona yang dipilih saat kasusnya dibuat.

Catat zonanya di laporan, di samping nama dan versi alatnya.`
    },
    {
      petunjuk: 'FAT32 menyimpan waktu diubah dengan ketelitian dua detik.',
      jawab: `Simpan berkas pada detik ganjil, misalnya 10.21.**33**, lalu lihat dengan \`(Get-Item F:\\uji.txt).LastWriteTime\`.

Yang tercatat pasti detik **genap**, yaitu 10.21.32 atau 10.21.34 tergantung cara membulatkannya.`,
      bahasa: 'python',
      kode: `def ke_fat(jam, menit, detik):
    return jam << 11 | menit << 5 | detik // 2        # detik hanya mendapat 5 bit

def dari_fat(n):
    return n >> 11, n >> 5 & 63, (n & 31) * 2

for w in ((10, 21, 33), (10, 21, 34), (23, 59, 59)):
    print(w, "->", format(ke_fat(*w), "016b"), "->", dari_fat(ke_fat(*w)))`,
      keluaran: `(10, 21, 33) -> 0101001010110000 -> (10, 21, 32)
(10, 21, 34) -> 0101001010110001 -> (10, 21, 34)
(23, 59, 59) -> 1011111101111101 -> (23, 59, 58)`,
      catatan: '**Sebabnya:** FAT menyimpan jam, menit, dan detik dalam 16 bit. Jam butuh 5 bit dan menit 6 bit, jadi tersisa 5 bit untuk detik. Lima bit hanya memuat 0 sampai 31, sehingga yang disimpan adalah detik dibagi dua.'
    },
    {
      petunjuk: 'Siapa yang biasa menulis SI? Siapa yang biasa menulis FN?',
      jawab: `NTFS menyimpan waktu di dua tempat:

- **SI** (\`$STANDARD_INFORMATION\`) bisa diubah program biasa. Alat pengubah waktu menulis ke sini
- **FN** (\`$FILE_NAME\`) ditulis oleh sistem berkas sendiri, saat berkas dibuat, diganti nama, atau dipindahkan

Kalau **SI jauh lebih tua daripada FN**, berkasnya mengaku sudah ada sebelum sistem berkas mencatat kedatangannya. Itu tanda waktunya diubah.

**Keterbatasannya:**

1. ada sebab yang wajar. Program pemasang dan pembuka arsip sering menulis waktu asli ke SI
2. orang yang paham bisa mengubah FN juga, misalnya dengan mengganti nama berkasnya setelah mengubah SI
3. yang ditunjukkan hanya **bahwa** waktunya tidak cocok, bukan siapa pelakunya

Karena itu cari tanda kedua, misalnya pecahan detik yang semuanya nol.`
    },
    {
      petunjuk: 'Setiap angka punya sepuluh kemungkinan, dan ada tujuh angka.',
      jawab: `Peluangnya (1/10)⁷ = **1 banding 10 juta** untuk satu cap waktu.

Laptop biasa punya sekitar 300.000 berkas, jadi hampir tidak ada yang mengalaminya secara kebetulan. Kalau dua cap waktu pada berkas yang sama sama-sama bulat, peluangnya 1 banding 100 triliun.

**Tetapi banyak asal yang wajar:**

1. **diekstrak dari ZIP**: format ZIP menyimpan waktu dengan ketelitian dua detik
2. **disalin dari flashdisk FAT32**: ketelitiannya juga dua detik
3. **diunduh atau dipasang** oleh program yang menulis waktu dari server, yang hanya sampai detik

Jadi pecahan nol bukan berarti dipalsukan. Artinya waktu itu **ditulis oleh program**, dan pertanyaan berikutnya adalah program yang mana.`
    },
    {
      petunjuk: 'Kurangkan setiap waktu UTC dengan waktu kejadian pertama.',
      bahasa: 'python',
      kode: `from datetime import datetime

DATA = [("06:41:10", "alat_pemindai.zip diunduh"), ("06:41:55", "alat_pemindai.zip muncul di disk"), ("06:52:03", "login admin"),
        ("06:58:40", "data_pelanggan.csv dibaca"), ("07:03:12", "unggah ke luar"), ("07:05:30", "logout admin")]
jam = lambda s: datetime.strptime(s, "%H:%M:%S")
awal, sebelum = jam(DATA[0][0]), jam(DATA[0][0])
for w, k in DATA:
    d, jeda = int((jam(w) - awal).total_seconds()), int((jam(w) - sebelum).total_seconds())
    print(f"+{d // 60:02d}:{d % 60:02d}  (jeda {jeda:>3} detik)  {k}")
    sebelum = jam(w)`,
      keluaran: `+00:00  (jeda   0 detik)  alat_pemindai.zip diunduh
+00:45  (jeda  45 detik)  alat_pemindai.zip muncul di disk
+10:53  (jeda 608 detik)  login admin
+17:30  (jeda 397 detik)  data_pelanggan.csv dibaca
+22:02  (jeda 272 detik)  unggah ke luar
+24:20  (jeda 138 detik)  logout admin`,
      catatan: `Kolom jeda memberi cerita tambahan. Jeda 45 detik di awal cocok dengan lamanya mengunduh. Jeda sepuluh menit sebelum login mungkin waktu untuk menjalankan alatnya.

Kata "mungkin" di kalimat terakhir itu penting. Itu tafsiran, bukan isi datanya.`
    },
    {
      petunjuk: 'Tiga bagian: yang tercatat, yang kamu simpulkan beserta alasannya, dan yang tidak bisa kamu pastikan.',
      jawab: `**Contoh:**

"Berkas \`alat_pemindai.zip\` tercatat dibuat di laptop pada 14 Maret 2026 pukul 06.41.55 UTC, 45 detik setelah riwayat peramban mencatat unduhannya. Akun admin masuk pukul 06.52.03, dan \`data_pelanggan.csv\` tercatat dibaca pukul 06.58.40. **Pemeriksa berpendapat** berkas itu kemungkinan besar disalin ke luar, karena peramban mencatat unggahan ke layanan berbagi berkas empat setengah menit kemudian. **Data ini tidak menunjukkan** isi berkas yang diunggah maupun siapa yang menggunakan akun admin saat itu, dan ketelitian waktu akses bergantung pada pengaturan sistemnya."

Tiga penandanya:

- fakta memakai kata **tercatat**
- tafsiran memakai **berpendapat** dan diikuti **karena**
- keterbatasan menyebut apa yang **tidak** ditunjukkan`
    }
  ]
});


TOPICS.push({
  id: 'forensik-laporan',
  judul: 'Verifikasi Citra, Lacak Balak Berantai & Laporan Forensik',
  kategori: 'forensik',
  tag: ['verifikasi citra', 'hash per blok', 'lacak balak', 'rantai hash', 'laporan forensik', 'fakta dan tafsiran'],
  ringkas: 'Satu bit yang berubah membuat seluruh citra dipertanyakan — kecuali hash-nya dicatat per blok.',

  fungsi: `**Membuktikan bahwa bukti tidak berubah sejak disita, dan menyajikan temuan sehingga orang lain bisa memeriksanya ulang.**

Terpakai di:

- **Akuisisi forensik** — mencatat hash yang cukup rinci untuk menyelamatkan temuan bila sebagian media ternyata rusak
- **Menjaga catatan lacak balak** yang tidak bisa disunting diam-diam
- **Menulis laporan pemeriksaan** yang bertahan saat dibaca pihak lawan di sidang
- **Log audit di sistem apa pun** — rantai hash yang sama dipakai untuk membuat log aplikasi tahan rekayasa
- **Tugas akhir** bertema forensik digital, di mana bab hasil adalah laporan pemeriksaan itu sendiri

Yang paling sering diabaikan: **hash keseluruhan cuma bilang "ada yang berbeda", bukan "di mana".** Pada citra ratusan gigabyte, satu sektor rusak tanpa hash per blok membuat seluruh citra dipertanyakan. Dengan hash per blok, kerusakannya terlokalisasi dan temuan lain tetap sah.

Dan yang paling membedakan laporan yang dipercaya dari yang tidak: **memisahkan fakta, tafsiran, dan keterbatasan.** Bagian keterbatasan — apa yang *tidak* bisa disimpulkan — justru yang menunjukkan pemeriksa tahu batas buktinya.`,
  feynman: {
    inti: `Laporan forensik yang baik seperti **resep yang bisa diulang** orang lain. Siapa pun yang memegang salinan bukti yang sama, memakai alat yang sama, dan mengikuti langkah yang sama harus sampai ke temuan yang sama.

Karena itu laporan memuat hal-hal yang terasa membosankan tetapi justru menentukan: hash bukti saat diterima dan saat selesai diperiksa (harus sama), daftar alat beserta versinya, setiap langkah, dan **lacak balak**, yaitu siapa memegang bukti, kapan, dan untuk apa.

Temuan juga ditulis dengan hati-hati: yang **terlihat** dipisahkan dari yang **disimpulkan**. "Ada 78 byte teks setelah penanda akhir" adalah pengamatan. "Pemilik berkas sengaja menyembunyikan pesan" adalah kesimpulan, dan butuh bukti tambahan.`,
    istilah: [
      { awam: 'resep yang bisa diulang', teknis: 'reproducibility' },
      { awam: 'hash awal dan akhir sama', teknis: 'verifikasi integritas citra' },
      { awam: 'siapa memegang bukti, kapan', teknis: 'lacak balak (chain of custody)' },
      { awam: 'yang terlihat dan yang disimpulkan', teknis: 'temuan faktual dan opini ahli' },
      { awam: 'daftar alat beserta versinya', teknis: 'dokumentasi tool dan metodologi' }
    ],
    uji: [
      'Kenapa hash bukti dihitung dua kali, sebelum dan sesudah pemeriksaan?',
      'Apa bedanya pengamatan dengan kesimpulan dalam laporan forensik?',
      'Kenapa versi alat perlu dicatat?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memverifikasi citra dengan hash keseluruhan dan per blok, menyusun catatan lacak balak berantai hash yang menunjukkan setiap penyuntingan, dan menulis temuan yang memisahkan fakta, tafsiran beserta dasarnya, dan keterbatasan.',
    alat: ['Python dengan modul hashlib', 'Citra disk atau berkas besar apa pun untuk latihan verifikasi', 'Templat laporan pemeriksaan (bisa disusun dari daftar periksa di topik ini)'],
    langkah: [
      { judul: 'Hitung hash sumber sebelum dan sesudah akuisisi',
        isi: `Hitung hash media sumber sebelum disalin, hash citra sesudah disalin, dan hash sumber lagi sesudah penyalinan. Ketiganya harus sama.

Kalau hash sumber sebelum dan sesudah berbeda, proses akuisisi mengubah barang bukti. Itu tidak otomatis membatalkan pemeriksaan — tetapi harus dicatat dan dijelaskan.` },
      { judul: 'Catat hash per blok, bukan cuma keseluruhan',
        isi: `Bagi citra menjadi blok berukuran tetap dan catat hash tiap blok.

Kalau suatu hari citranya diperiksa ulang dan hash keseluruhan tidak cocok, hash per blok menunjukkan blok mana yang berubah. Temuan yang tidak bergantung pada blok itu tetap bisa dipertahankan.` },
      { judul: 'Uji dengan membalik satu bit',
        isi: `Ubah satu bit di salinan citramu, lalu hitung ulang kedua jenis hash.

Hash keseluruhan berubah total dan tidak memberi petunjuk apa pun. Hash per blok menunjuk tepat satu blok. Setelah melihatnya sendiri, alasan mencatat keduanya menjadi jelas.` },
      { judul: 'Susun catatan lacak balak berantai hash',
        isi: `Setiap entri — waktu, petugas, tindakan — di-hash bersama hash entri **sebelumnya**.

Mengubah satu entri mengubah hash-nya dan hash seluruh entri sesudahnya. Penyuntingan diam-diam jadi mustahil tanpa ketahuan.` },
      { judul: 'Kunci ujung rantainya di luar sistem',
        isi: `Rantai hash bisa dihitung ulang seluruhnya oleh orang yang mengubahnya. Untuk mencegahnya, catat hash entri terakhir di tempat lain: berita acara bertanda tangan, atau dikirim ke pihak ketiga.

Satu hash yang tersimpan di luar sudah cukup untuk mengunci seluruh catatan sebelumnya.` },
      { judul: 'Tulis setiap temuan dalam tiga jenis kalimat',
        isi: `**Fakta**: bisa diperiksa ulang dan pasti memberi hasil sama. **Tafsiran**: pendapat ahli, selalu disertai **dasar** — fakta mana yang membawa ke sana. **Keterbatasan**: apa yang tidak bisa disimpulkan.

Jangan mencampur ketiganya dalam satu kalimat. "Pelaku menghapus berkas" mencampur fakta (berkas terhapus) dengan tafsiran (siapa yang menghapus).` },
      { judul: 'Lengkapi laporan dengan daftar periksa',
        isi: `Identitas barang bukti, lacak balak, metode akuisisi, hash, langkah pemeriksaan, temuan, kesimpulan.

Periksa terutama bagian langkah pemeriksaan: apakah cukup rinci untuk diulang orang lain dengan alat dan versi yang sama?` },
      { judul: 'Uji laporanmu dengan satu pertanyaan',
        isi: `Bisakah pemeriksa lain, dengan citra yang sama dan laporan ini saja, mengulang pemeriksaanmu dan sampai ke fakta yang sama?

Kalau tidak, laporannya belum selesai — serapi apa pun tampilannya. Minta teman mencobanya kalau bisa; kekurangan laporan paling mudah dilihat oleh orang yang tidak ikut memeriksa.` }
    ],
    cek: [
      'Laporanmu memuat hash sumber sebelum dan sesudah akuisisi, serta hash citra',
      'Kamu mencatat hash per blok di samping hash keseluruhan',
      'Catatan lacak balakmu berantai hash, dan hash ujungnya tersimpan di luar sistem',
      'Setiap temuanmu terpisah menjadi fakta, tafsiran dengan dasarnya, dan keterbatasan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode — hash yang menunjuk tempat, dan rantai yang tidak bisa disunting',

  konsep: `Pemeriksaan forensik yang teliti bisa gagal di pengadilan karena dua hal yang tidak ada hubungannya dengan ketelitian analisis: **tidak bisa membuktikan buktinya tidak berubah**, dan **tidak bisa menjelaskan temuannya dengan cara yang bisa diperiksa orang lain.** Bab ini tentang keduanya.

Topik bukti digital sudah membahas hash sebagai sidik jari berkas, lacak balak, dan penghambat tulis. Bab ini melanjutkannya ke pertanyaan yang lebih praktis: apa yang terjadi saat verifikasinya **gagal**, dan bagaimana menuliskan hasilnya.

**Verifikasi akuisisi**

Tiga hash yang harus sama:

- hash media sumber **sebelum** disalin
- hash citra **sesudah** disalin
- hash media sumber **sesudah** disalin

Kalau ketiganya sama, citra adalah salinan persis, dan proses penyalinan tidak mengubah sumbernya. Kalau hash sumber sebelum dan sesudah berbeda, proses akuisisi mengubah barang bukti — biasanya karena penghambat tulis tidak dipakai atau tidak bekerja. Itu harus dicatat dan dijelaskan, tidak disembunyikan.

**Hash keseluruhan: "berbeda", tapi di mana?**

Satu bit dibalik di tengah citra 262.144 byte. Hash keseluruhannya berubah total.

Masalahnya: hash keseluruhan cuma memberi tahu **bahwa** ada yang berbeda. Ia tidak memberi tahu **di mana**. Untuk citra ratusan gigabyte, itu berarti seluruh citra dipertanyakan — termasuk bagian yang tidak rusak sama sekali.

**Hash per blok: menemukan letaknya**

| | |
|---|---|
| jumlah blok | 64 (masing-masing 4.096 byte) |
| blok yang berbeda | **[37]** |
| blok yang utuh | 63 |

Sekarang kerusakannya terlokalisasi: cuma blok 37. Temuan yang tidak bergantung pada blok itu tetap sah, dan pemeriksa bisa menyatakannya dengan tegas.

Ini bukan keadaan yang dibuat-buat. Media yang sudah tua sering punya sektor yang mulai rusak, dan pembacaan ulang bisa memberi hasil berbeda di sektor itu. Tanpa hash per blok, satu sektor lemah bisa membatalkan seluruh pemeriksaan. Karena itu alat akuisisi forensik mencatat hash per blok di samping hash keseluruhan.

**Catatan lacak balak berantai hash**

| Waktu | Petugas | Tindakan |
|---|---|---|
| 2026-03-14 09:10 | Petugas A | menerima laptop, disegel no. 0412 |
| 2026-03-14 10:02 | Petugas A | menyerahkan ke laboratorium |
| 2026-03-14 10:05 | Pemeriksa B | membuka segel 0412, utuh |
| 2026-03-14 10:40 | Pemeriksa B | akuisisi selesai, hash dicatat |
| 2026-03-14 11:15 | Pemeriksa B | laptop disegel ulang no. 0413 |

Setiap entri di-hash **bersama hash entri sebelumnya**. Sekarang seseorang mengubah jam penyerahan di entri kedua, dari 10:02 menjadi 09:30:

| Entri | Hash tercatat | Hash dihitung ulang | Cocok |
|---|---|---|---|
| 1 | 9262b054... | 9262b054... | ya |
| 2 | 6ccea8af... | 6bae298c... | **tidak** |
| 3 | 094264cf... | 3908cf8a... | **tidak** |
| 4 | 6d0f06c0... | ac782ead... | **tidak** |
| 5 | f66590b6... | a40e4de3... | **tidak** |

Entri pertama tetap cocok. Mulai entri yang diubah, **seluruh rantai sesudahnya** tidak cocok lagi.

Satu kelemahan yang harus diakui: orang yang mengubah entri bisa sekalian menghitung ulang seluruh rantai sesudahnya. Pertahanannya sederhana — **catat hash entri terakhir di tempat lain**: berita acara bertanda tangan, atau dikirim ke pihak ketiga. Satu hash yang tersimpan di luar sudah cukup untuk mengunci seluruh catatan sebelumnya.

Ini gagasan yang sama yang dipakai log audit tahan rekayasa di banyak sistem, dan yang menjadi inti rantai blok.

**Menulis temuan: tiga jenis kalimat**

| Jenis | Isi |
|---|---|
| FAKTA | berkas pemindai.exe ada di C:\\Tools |
| FAKTA | waktu Born di $FN: 14-03-2026 06:42:07 UTC |
| FAKTA | waktu Born di $SI: 01-06-2024 03:00:00 UTC |
| TAFSIRAN | waktu $SI kemungkinan besar diubah sengaja |
| DASAR | $SI lebih tua dari $FN; pecahan detik nol |
| KETERBATASAN | tidak menunjukkan SIAPA yang mengubahnya |

**Fakta** bisa diperiksa ulang pemeriksa lain, dan pasti memberi hasil sama.

**Tafsiran** adalah pendapat ahli, dan selalu disertai **dasar** — fakta mana yang membawanya ke sana. Tafsiran tanpa dasar tidak bisa diuji, dan karena itu tidak bisa dipercaya.

**Keterbatasan** menyebut apa yang **tidak** bisa disimpulkan. Bagian ini sering dianggap melemahkan laporan. Kenyataannya sebaliknya: ia menunjukkan pemeriksa tahu batas buktinya, dan itu yang membuat seluruh laporan dipercaya.

**Kelengkapan laporan**

| Bagian | Isinya |
|---|---|
| Identitas barang bukti | merek, nomor seri, nomor segel |
| Lacak balak | siapa memegang, kapan, dalam keadaan apa |
| Metode akuisisi | alat, versi, apakah penghambat tulis dipakai |
| Hash | sebelum dan sesudah, algoritmenya |
| Langkah pemeriksaan | cukup rinci untuk diulang orang lain |
| Temuan | fakta, tafsiran + dasar, keterbatasan |
| Kesimpulan | menjawab pertanyaan penyidik, **bukan lebih** |

Perhatikan baris terakhir. Kesimpulan menjawab **pertanyaan yang diajukan**. Pemeriksa yang diminta memastikan apakah berkas tertentu pernah ada di laptop tidak menyimpulkan siapa pelakunya — itu di luar pertanyaan, dan di luar yang bisa dibuktikan datanya.

Ujinya satu: **bisakah pemeriksa lain, dengan citra yang sama dan laporan ini saja, mengulang pemeriksaanmu dan sampai ke fakta yang sama?** Kalau tidak, laporannya belum selesai.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "BLOK = 4096\n\ndef hash_blok(data):\n    return [sha(data[i:i + BLOK]) for i in range(0, len(data), BLOK)]\n\nh_asli  = hash_blok(citra)\nh_rusak = hash_blok(salinan_rusak)\nbeda = [i for i, (a, b) in enumerate(zip(h_asli, h_rusak)) if a != b]\n\n# hash keseluruhan : BERBEDA   (tidak bilang di mana)\n# blok yang berbeda: [37]      (1 dari 64)\n# blok yang utuh   : 63",
      penjelasan: `Tiga baris yang mengubah jawaban "citra ini rusak" menjadi "blok 37 citra ini rusak, 63 blok lainnya utuh" — dan selisih kedua jawaban itu bisa menentukan apakah sebuah pemeriksaan bertahan di sidang.

**Mulai dari sifat hash yang biasanya jadi keunggulannya.**

Hash kriptografis dirancang supaya perubahan sekecil apa pun mengubah seluruh keluarannya — efek longsor. Satu bit berbeda di mana pun dalam berkas 500 GB menghasilkan hash yang sama sekali berbeda.

Untuk membuktikan dua salinan identik, itu sempurna. Untuk menemukan **di mana** keduanya berbeda, itu tidak berguna sama sekali. Hash yang berbeda tidak membawa informasi apa pun tentang letak perbedaannya.

**Sekarang bayangkan keadaannya di lapangan.**

Hard disk tua disita. Pemeriksa membuat citranya, mencatat hash, lalu bekerja berminggu-minggu. Menjelang sidang, pihak lawan meminta verifikasi ulang: citra dibuat lagi dari disk yang sama.

Hash-nya berbeda.

Penyebabnya mungkin sepele — satu sektor yang mulai lemah dibaca berbeda kali kedua. Tetapi dengan hash keseluruhan saja, pemeriksa tidak bisa menunjukkan **di mana** bedanya, sehingga tidak bisa membantah klaim bahwa seluruh citra — dan seluruh temuan — tidak bisa dipercaya.

**Hash per blok menyelesaikan persis masalah itu.**

Citra dipotong menjadi blok 4.096 byte, dan tiap blok punya hash sendiri. Saat verifikasi ulang, blok dibandingkan satu per satu.

Hasilnya: 63 blok cocok, 1 blok berbeda. Pemeriksa sekarang bisa menyatakan dengan tegas bahwa hanya blok 37 yang berubah — dan kalau tidak ada temuan yang bergantung pada blok 37, seluruh temuan tetap berdiri.

**Pertukaran ukuran blok.**

Blok yang lebih kecil melokalisasi kerusakan lebih tepat, tetapi menghasilkan daftar hash yang lebih panjang. Untuk citra 500 GB, blok 4 KB menghasilkan sekitar 122 juta hash — besar, tetapi masih sepele dibanding citranya sendiri.

Blok yang lebih besar menghasilkan daftar pendek, tetapi satu sektor rusak menandai area yang lebih luas.

Alat akuisisi forensik biasanya memakai blok beberapa megabyte sebagai titik tengah. Yang penting bukan angka pastinya, melainkan bahwa **ada** hash per blok sama sekali.

**Dan hubungannya dengan tempat lain.**

Gagasan yang sama — hash per potongan, bukan per keseluruhan — dipakai jauh di luar forensik. Berkas torrent menyimpan hash tiap potongan supaya potongan yang rusak saat diunduh bisa diunduh ulang tanpa mengulang seluruh berkas. Sistem kontrol versi dan penyimpanan awan memakai varian yang sama untuk mengetahui bagian mana dari berkas besar yang berubah.

Semuanya menjawab pertanyaan yang sama: bukan cuma "apakah berubah", melainkan "bagian mana yang berubah".`
    },
    {
      bahasa: 'python',
      kode: "def rantai(catatan):\n    hasil, sebelum = [], '0' * 64\n    for waktu, siapa, apa in catatan:\n        isi = sebelum + '|' + waktu + '|' + siapa + '|' + apa\n        h = sha(isi.encode())\n        hasil.append(h)\n        sebelum = h          # entri berikutnya mengikat entri ini\n    return hasil\n\n# ubah jam di entri 2:\n#   entri 1  cocok\n#   entri 2  TIDAK\n#   entri 3  TIDAK\n#   entri 4  TIDAK\n#   entri 5  TIDAK",
      penjelasan: `Delapan baris yang membuat catatan tidak bisa disunting diam-diam — dan satu kelemahan yang harus ditutup dengan cara yang sama sekali bukan kode.

**Mulai dari masalahnya.**

Catatan lacak balak biasa adalah tabel: siapa memegang barang bukti, kapan, dan dalam keadaan apa. Tabel itu bisa disunting. Kalau jam penyerahan diubah dari 10:02 menjadi 09:30 — misalnya untuk menutupi bahwa barang bukti sempat dibiarkan tanpa pengawasan setengah jam — tidak ada yang tahu.

Kalau setiap entri diberi hash sendiri, penyunting cukup menghitung ulang hash entri yang diubah. Masih tidak ada yang tahu.

**Rantai mengubah itu.**

Perhatikan baris \`isi = sebelum + ...\`. Hash setiap entri dihitung dari isinya **ditambah hash entri sebelumnya**. Entri kedua mengikat entri pertama; entri ketiga mengikat entri kedua, yang sudah mengikat entri pertama; dan seterusnya.

Sekarang ubah jam di entri kedua. Hash entri kedua berubah. Karena entri ketiga memuat hash entri kedua, hash entri ketiga ikut berubah. Begitu juga keempat, dan kelima.

Satu perubahan di tengah **menjalar ke ujung rantai**.

**Tetapi — dan ini bagian yang harus jujur disebut — penyunting bisa menghitung ulang seluruh rantai.**

Tidak ada rahasia dalam kode ini. Siapa pun yang punya akses ke catatannya bisa mengubah entri kedua, lalu menghitung ulang hash entri kedua sampai kelima, dan menyimpan hasilnya. Rantainya kembali konsisten, dan penyuntingan tidak terlihat.

Jadi rantai hash sendirian **tidak cukup**.

**Yang menutupnya: satu hash di luar jangkauan penyunting.**

Hash entri terakhir dicatat di tempat lain — di berita acara bertanda tangan saat serah terima, dikirim ke atasan, atau dititipkan ke pihak ketiga.

Sekarang penyunting yang menghitung ulang rantai akan menghasilkan hash ujung yang **berbeda** dari yang tercatat di luar. Dan karena hash ujung itu bergantung pada seluruh entri sebelumnya, satu angka yang tersimpan di luar mengunci **seluruh** catatan.

Perhatikan bentuk penyelesaiannya: kodenya membuat penyuntingan **terlihat**, tetapi yang membuatnya **tidak mungkin disembunyikan** adalah prosedur di luar kode — tanda tangan, serah terima, pihak ketiga. Keamanan catatan ini adalah gabungan keduanya.

**Hubungannya dengan tempat lain.**

Bentuk yang sama — setiap entri mengikat entri sebelumnya — adalah inti dari log audit tahan rekayasa di sistem perbankan, dari sistem kontrol versi seperti Git (setiap commit memuat hash commit induknya), dan dari rantai blok. Pada rantai blok, "hash yang disimpan di luar" digantikan oleh ribuan salinan yang dipegang pihak-pihak yang tidak saling percaya.

Tetapi untuk catatan lacak balak satu kasus, satu tanda tangan di berita acara sudah cukup.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Verifikasi citra disk & laporan forensik
# ============================================
import hashlib
import random

def sha(b):
    return hashlib.sha256(bytes(b)).hexdigest()

# --------------------------------------------
# 1. Citra disk dan hash keseluruhannya
# --------------------------------------------
BLOK = 4096
acak = random.Random(1)
sumber = bytearray(acak.getrandbits(8) for _ in range(64 * BLOK))
citra = bytearray(sumber)                    # salinan hasil akuisisi

print("--- verifikasi akuisisi: sumber vs citra ---")
print("  ukuran sumber : " + f"{len(sumber):,}".replace(",", ".") + " byte")
print("  hash sumber   : " + sha(sumber)[:32] + "...")
print("  hash citra    : " + sha(citra)[:32] + "...")
print("  sama          : " + ("YA" if sha(sumber) == sha(citra) else "TIDAK"))
print("")
print("  Hash sumber dihitung SEBELUM dan SESUDAH penyalinan, dan")
print("  hash citra dihitung sesudahnya. Ketiganya harus sama.")
print("  Kalau hash sumber sebelum dan sesudah berbeda, proses")
print("  akuisisi mengubah barang bukti -- dan itu harus dicatat.")

# --------------------------------------------
# 2. Satu sektor rusak: hash keseluruhan cuma bilang 'beda'
# --------------------------------------------
print("")
print("--- satu byte berubah di citra ---")
salinan_rusak = bytearray(citra)
salinan_rusak[37 * BLOK + 1234] ^= 0x01      # satu bit terbalik
print("  hash citra asli  : " + sha(citra)[:32] + "...")
print("  hash citra rusak : " + sha(salinan_rusak)[:32] + "...")
print("")
print("  Hash keseluruhan memberi tahu BAHWA ada yang berbeda,")
print("  tetapi tidak memberi tahu DI MANA. Untuk citra ratusan")
print("  gigabyte, itu jawaban yang kurang berguna: seluruh citra")
print("  jadi dipertanyakan.")

# --------------------------------------------
# 3. Hash per blok: menemukan letaknya
# --------------------------------------------
print("")
print("--- hash per blok ---")
def hash_blok(data):
    return [sha(data[i:i + BLOK]) for i in range(0, len(data), BLOK)]

h_asli = hash_blok(citra)
h_rusak = hash_blok(salinan_rusak)
beda = [i for i, (a, b) in enumerate(zip(h_asli, h_rusak)) if a != b]
print("  jumlah blok        : " + str(len(h_asli)) + " (masing-masing "
      + str(BLOK) + " byte)")
print("  blok yang berbeda  : " + str(beda))
print("  blok yang utuh     : " + str(len(h_asli) - len(beda)))
print("")
print("  Sekarang kerusakannya terlokalisasi: cuma blok " + str(beda[0])
      + ".")
print("  Temuan yang tidak bergantung pada blok itu tetap sah,")
print("  dan pemeriksa bisa menyatakannya dengan tegas di laporan.")
print("")
print("  Karena itu alat akuisisi forensik mencatat hash per blok")
print("  di samping hash keseluruhan. Biaya tambahannya kecil;")
print("  manfaatnya besar saat media sumber mulai rusak di tengah")
print("  penyalinan.")

# --------------------------------------------
# 4. Catatan lacak balak yang tidak bisa disunting diam-diam
# --------------------------------------------
print("")
print("--- catatan lacak balak berantai hash ---")
CATATAN = [
    ("2026-03-14 09:10", "Petugas A", "menerima laptop, disegel no. 0412"),
    ("2026-03-14 10:02", "Petugas A", "menyerahkan ke laboratorium"),
    ("2026-03-14 10:05", "Pemeriksa B", "membuka segel 0412, utuh"),
    ("2026-03-14 10:40", "Pemeriksa B", "akuisisi selesai, hash dicatat"),
    ("2026-03-14 11:15", "Pemeriksa B", "laptop disegel ulang no. 0413"),
]

def rantai(catatan):
    hasil, sebelum = [], "0" * 64
    for waktu, siapa, apa in catatan:
        isi = sebelum + "|" + waktu + "|" + siapa + "|" + apa
        h = sha(isi.encode())
        hasil.append(h)
        sebelum = h
    return hasil

asli = rantai(CATATAN)
print("  " + "waktu".ljust(17) + "petugas".ljust(12) + "hash entri")
for (w, s, a), h in zip(CATATAN, asli):
    print("  " + w.ljust(17) + s.ljust(12) + h[:16] + "...")
print("")
print("  Tiap entri memuat hash entri SEBELUMNYA. Mengubah satu")
print("  entri mengubah hash-nya, dan itu mengubah hash seluruh")
print("  entri sesudahnya.")

print("")
print("--- seseorang mengubah jam penyerahan ---")
ubah = list(CATATAN)
ubah[1] = ("2026-03-14 09:30", "Petugas A", "menyerahkan ke laboratorium")
baru = rantai(ubah)
print("  " + "entri".ljust(7) + "hash tercatat".ljust(20)
      + "hash dihitung ulang".ljust(22) + "cocok")
for i, (a, b) in enumerate(zip(asli, baru)):
    print("  " + str(i + 1).ljust(7) + (a[:16] + "...").ljust(20)
          + (b[:16] + "...").ljust(22) + ("ya" if a == b else "TIDAK"))
print("")
print("  Entri pertama tetap cocok. Mulai entri kedua -- yang")
print("  diubah -- seluruh rantai sesudahnya tidak cocok lagi.")
print("")
print("  Supaya pengubah tidak sekadar menghitung ulang seluruh")
print("  rantainya, hash entri terakhir dicatat juga di tempat")
print("  lain: berita acara bertanda tangan, atau dikirim ke pihak")
print("  ketiga. Satu hash yang tersimpan di luar sudah cukup")
print("  untuk mengunci seluruh catatan sebelumnya.")

# --------------------------------------------
# 5. Memisahkan fakta dari tafsiran di laporan
# --------------------------------------------
print("")
print("--- menulis temuan: fakta, tafsiran, keterbatasan ---")
TEMUAN = [
    ("FAKTA",       "berkas pemindai.exe ada di C:\\Tools"),
    ("FAKTA",       "waktu Born di $FN: 14-03-2026 06:42:07 UTC"),
    ("FAKTA",       "waktu Born di $SI: 01-06-2024 03:00:00 UTC"),
    ("TAFSIRAN",    "waktu $SI kemungkinan besar diubah sengaja"),
    ("DASAR",       "$SI lebih tua dari $FN; pecahan detik nol"),
    ("KETERBATASAN", "tidak menunjukkan SIAPA yang mengubahnya"),
]
for jenis, isi in TEMUAN:
    print("  " + jenis.ljust(13) + isi)
print("")
print("  Tiga jenis kalimat yang tidak boleh dicampur:")
print("")
print("  FAKTA bisa diperiksa ulang pemeriksa lain dan pasti")
print("  memberi hasil yang sama.")
print("")
print("  TAFSIRAN adalah pendapat ahli, dan selalu disertai DASAR")
print("  -- fakta mana yang membuatnya sampai ke tafsiran itu.")
print("")
print("  KETERBATASAN menyebut apa yang TIDAK bisa disimpulkan.")
print("  Bagian ini justru yang membuat laporan dipercaya, karena")
print("  menunjukkan pemeriksa tahu batas buktinya.")

# --------------------------------------------
# 6. Kelengkapan laporan: daftar periksa
# --------------------------------------------
print("")
print("--- kelengkapan laporan pemeriksaan ---")
BAGIAN = [
    ("Identitas barang bukti", "merek, nomor seri, nomor segel"),
    ("Lacak balak",            "siapa memegang, kapan, dalam keadaan apa"),
    ("Metode akuisisi",        "alat, versi, penghambat tulis dipakai?"),
    ("Hash",                   "sebelum dan sesudah, algoritmenya"),
    ("Langkah pemeriksaan",    "cukup rinci untuk diulang orang lain"),
    ("Temuan",                 "fakta, tafsiran + dasar, keterbatasan"),
    ("Kesimpulan",             "menjawab pertanyaan penyidik, bukan lebih"),
]
for a, b in BAGIAN:
    print("  " + a.ljust(24) + b)
print("")
print("  Ujinya satu: bisakah pemeriksa lain, dengan citra yang")
print("  sama dan laporan ini saja, mengulang pemeriksaanmu dan")
print("  sampai ke fakta yang sama? Kalau tidak, laporannya belum")
print("  selesai -- serapi apa pun tampilannya.")` },
  output: `--- verifikasi akuisisi: sumber vs citra ---
  ukuran sumber : 262.144 byte
  hash sumber   : 20d3effbc34432ed1794f527de405433...
  hash citra    : 20d3effbc34432ed1794f527de405433...
  sama          : YA

  Hash sumber dihitung SEBELUM dan SESUDAH penyalinan, dan
  hash citra dihitung sesudahnya. Ketiganya harus sama.
  Kalau hash sumber sebelum dan sesudah berbeda, proses
  akuisisi mengubah barang bukti -- dan itu harus dicatat.

--- satu byte berubah di citra ---
  hash citra asli  : 20d3effbc34432ed1794f527de405433...
  hash citra rusak : 7cd0cce6ae9ff304a550f99ddbdb8d8b...

  Hash keseluruhan memberi tahu BAHWA ada yang berbeda,
  tetapi tidak memberi tahu DI MANA. Untuk citra ratusan
  gigabyte, itu jawaban yang kurang berguna: seluruh citra
  jadi dipertanyakan.

--- hash per blok ---
  jumlah blok        : 64 (masing-masing 4096 byte)
  blok yang berbeda  : [37]
  blok yang utuh     : 63

  Sekarang kerusakannya terlokalisasi: cuma blok 37.
  Temuan yang tidak bergantung pada blok itu tetap sah,
  dan pemeriksa bisa menyatakannya dengan tegas di laporan.

  Karena itu alat akuisisi forensik mencatat hash per blok
  di samping hash keseluruhan. Biaya tambahannya kecil;
  manfaatnya besar saat media sumber mulai rusak di tengah
  penyalinan.

--- catatan lacak balak berantai hash ---
  waktu            petugas     hash entri
  2026-03-14 09:10 Petugas A   9262b0545dc8049c...
  2026-03-14 10:02 Petugas A   6ccea8af088adce5...
  2026-03-14 10:05 Pemeriksa B 094264cf7da06a68...
  2026-03-14 10:40 Pemeriksa B 6d0f06c0378ccf56...
  2026-03-14 11:15 Pemeriksa B f66590b60f4e2ee4...

  Tiap entri memuat hash entri SEBELUMNYA. Mengubah satu
  entri mengubah hash-nya, dan itu mengubah hash seluruh
  entri sesudahnya.

--- seseorang mengubah jam penyerahan ---
  entri  hash tercatat       hash dihitung ulang   cocok
  1      9262b0545dc8049c... 9262b0545dc8049c...   ya
  2      6ccea8af088adce5... 6bae298c085263b9...   TIDAK
  3      094264cf7da06a68... 3908cf8acf961daf...   TIDAK
  4      6d0f06c0378ccf56... ac782ead66b4f1c6...   TIDAK
  5      f66590b60f4e2ee4... a40e4de39402e082...   TIDAK

  Entri pertama tetap cocok. Mulai entri kedua -- yang
  diubah -- seluruh rantai sesudahnya tidak cocok lagi.

  Supaya pengubah tidak sekadar menghitung ulang seluruh
  rantainya, hash entri terakhir dicatat juga di tempat
  lain: berita acara bertanda tangan, atau dikirim ke pihak
  ketiga. Satu hash yang tersimpan di luar sudah cukup
  untuk mengunci seluruh catatan sebelumnya.

--- menulis temuan: fakta, tafsiran, keterbatasan ---
  FAKTA        berkas pemindai.exe ada di C:\\Tools
  FAKTA        waktu Born di $FN: 14-03-2026 06:42:07 UTC
  FAKTA        waktu Born di $SI: 01-06-2024 03:00:00 UTC
  TAFSIRAN     waktu $SI kemungkinan besar diubah sengaja
  DASAR        $SI lebih tua dari $FN; pecahan detik nol
  KETERBATASAN tidak menunjukkan SIAPA yang mengubahnya

  Tiga jenis kalimat yang tidak boleh dicampur:

  FAKTA bisa diperiksa ulang pemeriksa lain dan pasti
  memberi hasil yang sama.

  TAFSIRAN adalah pendapat ahli, dan selalu disertai DASAR
  -- fakta mana yang membuatnya sampai ke tafsiran itu.

  KETERBATASAN menyebut apa yang TIDAK bisa disimpulkan.
  Bagian ini justru yang membuat laporan dipercaya, karena
  menunjukkan pemeriksa tahu batas buktinya.

--- kelengkapan laporan pemeriksaan ---
  Identitas barang bukti  merek, nomor seri, nomor segel
  Lacak balak             siapa memegang, kapan, dalam keadaan apa
  Metode akuisisi         alat, versi, penghambat tulis dipakai?
  Hash                    sebelum dan sesudah, algoritmenya
  Langkah pemeriksaan     cukup rinci untuk diulang orang lain
  Temuan                  fakta, tafsiran + dasar, keterbatasan
  Kesimpulan              menjawab pertanyaan penyidik, bukan lebih

  Ujinya satu: bisakah pemeriksa lain, dengan citra yang
  sama dan laporan ini saja, mengulang pemeriksaanmu dan
  sampai ke fakta yang sama? Kalau tidak, laporannya belum
  selesai -- serapi apa pun tampilannya.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Hash keseluruhan citra', waktu: 'O(N)', memori: 'N = ukuran citra, sekali baca' },
      { operasi: 'Hash per blok', waktu: 'O(N)', memori: 'bisa dihitung dalam pembacaan yang sama' },
      { operasi: 'Temukan blok yang berbeda', waktu: 'O(N / B)', memori: 'B = ukuran blok, bandingkan daftar hash' },
      { operasi: 'Bangun rantai hash lacak balak', waktu: 'O(e)', memori: 'e = jumlah entri' },
      { operasi: 'Verifikasi rantai', waktu: 'O(e)', memori: 'hitung ulang dan bandingkan dengan hash di luar' }
    ],
    intuisi: `Hash per blok tidak menambah biaya membaca sama sekali: kedua jenis hash bisa dihitung dalam satu kali pembacaan citra, karena setiap byte yang dibaca diumpankan ke dua penghitung sekaligus. Yang bertambah cuma daftar hash per blok, dan ukurannya sepele dibanding citranya.

Jadi tidak ada alasan biaya untuk tidak mencatatnya — sementara tidak mencatatnya bisa berarti seluruh pemeriksaan dipertanyakan karena satu sektor.

Rantai hash lacak balak bahkan lebih murah: satu hash per entri, dan satu kasus jarang punya lebih dari puluhan entri. Biaya sesungguhnya bukan di komputasinya, melainkan di **disiplin** mencatat hash ujungnya di luar sistem setiap kali barang bukti berpindah tangan.`
  },

  proyek: [
    {
      nama: 'Eksperimen steganografi mandiri (praktik Komputer Forensik)',
      isi: `Folder eksperimen ini sudah punya satu kebiasaan baik: setiap turunan diberi akhiran yang menjelaskan asalnya (\`_error\`, \`_secret\`, \`_stegsolve\`), sehingga hubungan antarberkas mudah ditelusuri. Yang belum ada adalah catatan yang membuatnya bisa diulang. Langkah lanjutan, dalam bentuk laporan singkat:

- **Daftar bukti**: nama, ukuran, dan SHA-256 setiap berkas sebelum diperiksa.
- **Langkah dan alat**: misalnya pembanding byte, penampil heksadesimal, StegSolve 1.4, dan steghide beserta versinya.
- **Temuan faktual**: "78 byte teks ASCII setelah FF D9 pada offset sekian", bukan "berkas berisi pesan rahasia".
- **Verifikasi akhir**: SHA-256 dihitung ulang setelah pemeriksaan dan harus sama dengan daftar awal.

Bagian terakhir itu juga bisa menjawab satu temuan dari topik garis waktu: membaca folder mengubah waktu akses, tetapi hash yang tetap sama membuktikan **isi** bukti tidak berubah.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mencatat hash citra saja tanpa hash sumber sebelum dan sesudah akuisisi.',
      kenapa: 'Hash citra hanya membuktikan citra tidak berubah sejak dibuat, bukan bahwa proses penyalinan tidak mengubah sumbernya. Tanpa hash sumber sebelum dan sesudah, tidak ada cara menunjukkan bahwa akuisisi berlangsung tanpa menulis ke barang bukti.',
      benar: 'Catat hash sumber sebelum penyalinan, hash citra sesudahnya, dan hash sumber lagi sesudah penyalinan, lalu laporkan ketiganya.'
    },
    {
      salah: 'Mengandalkan hash keseluruhan saja untuk citra berukuran besar.',
      kenapa: 'Hash keseluruhan hanya menunjukkan bahwa ada perbedaan, tidak menunjukkan letaknya, sehingga satu sektor lemah yang terbaca berbeda membuat seluruh citra dan seluruh temuan dipertanyakan. Media tua sering punya sektor seperti itu.',
      benar: 'Catat hash per blok di samping hash keseluruhan dalam satu kali pembacaan citra.'
    },
    {
      salah: 'Menganggap rantai hash sudah cukup mencegah penyuntingan catatan.',
      kenapa: 'Siapa pun yang punya akses ke catatan bisa mengubah satu entri lalu menghitung ulang seluruh rantai sesudahnya, sehingga rantainya kembali konsisten. Rantai hanya membuat perubahan terlihat bila ada acuan yang tidak bisa diubah penyunting.',
      benar: 'Simpan hash entri terakhir di luar sistem, misalnya di berita acara bertanda tangan atau pada pihak ketiga, setiap kali barang bukti berpindah tangan.'
    },
    {
      salah: 'Mencampur fakta dan tafsiran dalam satu kalimat temuan.',
      kenapa: 'Kalimat seperti pelaku menghapus berkas menggabungkan fakta yang bisa diperiksa dengan tafsiran tentang siapa yang melakukannya. Pihak lawan cukup meruntuhkan tafsirannya untuk membuat faktanya ikut tampak lemah.',
      benar: 'Tulis fakta, tafsiran beserta dasarnya, dan keterbatasan sebagai kalimat terpisah.'
    },
    {
      salah: 'Menghilangkan bagian keterbatasan karena dianggap melemahkan laporan.',
      kenapa: 'Keterbatasan menunjukkan bahwa pemeriksa tahu batas buktinya, dan tanpanya pembaca bisa menarik kesimpulan yang tidak didukung data lalu menyalahkan laporan ketika kesimpulan itu runtuh. Laporan yang mengakui batasnya lebih dipercaya.',
      benar: 'Sebut secara eksplisit apa yang tidak bisa disimpulkan dari setiap temuan penting.'
    },
    {
      salah: 'Menulis langkah pemeriksaan secara ringkas tanpa alat, versi, dan urutan.',
      kenapa: 'Pemeriksaan yang tidak bisa diulang tidak bisa diverifikasi, dan temuan yang tidak bisa diverifikasi mudah dibantah. Alat dan versinya penting karena hasil bisa berbeda antar versi.',
      benar: 'Tulis langkah pemeriksaan cukup rinci sehingga pemeriksa lain dengan citra yang sama bisa mengulangnya dan sampai ke fakta yang sama.'
    },
    {
      salah: 'Menjawab lebih dari pertanyaan yang diajukan penyidik di bagian kesimpulan.',
      kenapa: 'Kesimpulan yang melampaui pertanyaan biasanya juga melampaui yang bisa dibuktikan data, misalnya menyimpulkan pelaku dari bukti yang hanya menunjukkan keberadaan berkas. Bagian itu menjadi sasaran bantahan dan bisa merusak kepercayaan pada temuan lain.',
      benar: 'Batasi kesimpulan pada pertanyaan yang diajukan, dan sebut hal lain sebagai keterbatasan atau saran pemeriksaan lanjutan.'
    }
  ],

  analogi: `Bayangkan kamu mengirim **buku catatan kas organisasi** ke bendahara baru, dan ingin memastikan tidak ada yang mengubahnya di jalan.

Cara pertama: kamu menghitung jumlah seluruh angka di buku itu dan menuliskannya di amplop — *"total 48.291.500"*.

Bendahara baru menghitung ulang dan mendapat angka berbeda. Sesuatu berubah. Tetapi **di halaman mana**? Tidak ada petunjuk. Seluruh buku jadi dipertanyakan, termasuk halaman-halaman yang sebenarnya utuh.

Cara kedua: kamu menulis jumlah **setiap halaman** di daftar terpisah.

Bendahara menghitung ulang setiap halaman. Enam puluh tiga cocok, satu tidak — halaman 37. Sekarang yang dipertanyakan cuma halaman 37, dan seluruh halaman lain bisa dipakai dengan yakin.

Itu hash per blok.

**Sekarang catatan serah terima.**

Setiap kali buku itu berpindah tangan, penerima menulis satu baris: tanggal, nama, keadaan buku.

Masalahnya, siapa pun bisa menghapus satu baris dan menulis ulang dengan tanggal berbeda.

Jadi kamu membuat aturan: setiap baris harus menyalin **empat angka terakhir kode baris sebelumnya**, dan dari situ menghitung kode baris itu sendiri. Mengubah satu baris mengubah kodenya — dan karena baris berikutnya menyalin kode itu, baris berikutnya juga jadi tidak cocok, dan seterusnya sampai akhir.

Tetapi orang yang cukup rajin bisa menulis ulang **seluruh** baris dari yang ia ubah sampai akhir, dengan kode baru yang konsisten.

Jadi ada satu aturan terakhir: setiap kali serah terima, **kode baris terakhir ditulis juga di surat serah terima yang ditandatangani kedua pihak** dan disimpan masing-masing.

Sekarang orang yang menulis ulang catatan akan menghasilkan kode terakhir yang berbeda dari yang ada di surat — surat yang tidak bisa ia ubah.

**Terakhir, soal laporan.**

Bendahara baru menemukan ada uang yang tidak tercatat, dan menulis laporan:

- **fakta**: halaman 37 memuat pengeluaran Rp 2 juta tanpa kuitansi
- **tafsiran**: pengeluaran itu kemungkinan tidak sah
- **dasar**: tidak ada kuitansi, dan tidak ada persetujuan di notulen rapat bulan itu
- **keterbatasan**: catatan tidak menunjukkan siapa yang menuliskannya

Laporan seperti itu bisa diperiksa siapa pun, dan tidak ada yang bisa menuduhnya menuduh orang tanpa dasar.

Bandingkan dengan laporan yang berbunyi *"bendahara lama menggelapkan dua juta"*. Mungkin benar. Tetapi kalimat itu tidak bisa dibuktikan dari buku catatan saja — dan begitu satu bagiannya dibantah, seluruh laporan ikut runtuh.`,

  latihan: [
    'Hitung hash keseluruhan sebuah berkas besar, salin berkasnya, lalu tunjukkan bahwa hash salinannya sama.',
    'Balik satu bit di salinan itu, lalu tunjukkan bahwa hash keseluruhan berubah total tanpa memberi petunjuk letaknya.',
    'Hitung hash per blok untuk berkas asli dan salinan yang rusak, lalu temukan blok yang berbeda.',
    'Hitung berapa banyak hash per blok yang dihasilkan untuk citra 500 GB dengan ukuran blok 4 KB dan 64 MB.',
    'Susun catatan lacak balak lima entri berantai hash, lalu ubah satu entri dan tunjukkan entri mana saja yang tidak cocok lagi.',
    'Hitung ulang seluruh rantai setelah entrinya diubah, lalu jelaskan kenapa rantai sendirian tidak cukup dan apa yang menutup kelemahannya.',
    'Tulis tiga temuan dari topik garis waktu dalam bentuk fakta, tafsiran beserta dasarnya, dan keterbatasan.',
    'Ambil satu kalimat temuan yang mencampur fakta dan tafsiran, lalu pecah menjadi kalimat-kalimat terpisah.',
    'Susun kerangka laporan pemeriksaan lengkap dengan tujuh bagian dari daftar periksa di topik ini.',
    'Minta seorang teman mengulang satu langkah pemeriksaan hanya dari laporanmu, lalu catat bagian yang membuatnya bingung.'
  ],
  kunci: [
    {
      petunjuk: 'Baca berkasnya sepotong demi sepotong supaya memori tidak penuh.',
      bahasa: 'python',
      kode: `import hashlib, random, shutil

def sha_berkas(nama, potong=1 << 20):
    h = hashlib.sha256()
    with open(nama, "rb") as f:
        while b := f.read(potong):
            h.update(b)
    return h.hexdigest()

with open("asli.img", "wb") as f:
    f.write(random.Random(3).randbytes(20_000_000))
sebelum = sha_berkas("asli.img")
shutil.copyfile("asli.img", "salinan.img")
print("asli sebelum disalin:", sebelum[:32])
print("salinan             :", sha_berkas("salinan.img")[:32])
print("asli sesudah disalin:", sha_berkas("asli.img")[:32])`,
      keluaran: `asli sebelum disalin: 4330de291de75374ff6333063bcfb12a
salinan             : 4330de291de75374ff6333063bcfb12a
asli sesudah disalin: 4330de291de75374ff6333063bcfb12a`,
      catatan: `Ketiganya sama.

**Kenapa aslinya dihitung dua kali:** kalau nilai pertama dan ketiga berbeda, proses menyalinnya telah mengubah barang bukti. Tanpa hitungan ketiga, kamu tidak akan pernah tahu.`
    },
    {
      petunjuk: `\`isi[posisi] ^= 1\` membalik satu bit. Bandingkan hash-nya sebelum dan sesudah.`,
      bahasa: 'python',
      kode: `import hashlib, random

asli = bytearray(random.Random(3).randbytes(1_000_000))
rusak = bytearray(asli)
rusak[654_321] ^= 1

a, b = hashlib.sha256(asli).hexdigest(), hashlib.sha256(rusak).hexdigest()
print("asli ", a)
print("rusak", b)
print("bit hash yang berbeda:", bin(int(a, 16) ^ int(b, 16)).count("1"), "dari 256")`,
      keluaran: `asli  4f861020cda5e446ccd68a73b70048afb4f3c48fd9b1790dc6a8f7e614eb7c30
rusak 279e295ff38b453c5f21bc3b2ee901cfca2e7043ce608d896d2217f3e3710ae6
bit hash yang berbeda: 134 dari 256`,
      catatan: `Satu bit dari delapan juta berubah, dan sekitar separuh hash-nya ikut berubah.

Tidak ada petunjuk **di mana** letaknya. Perubahan di awal dan di akhir berkas sama-sama menghasilkan hash yang tampak acak. Yang bisa disimpulkan hanya "tidak sama".`
    },
    {
      petunjuk: 'Potong menjadi blok 4.096 byte, hitung hash setiap blok, lalu bandingkan satu per satu.',
      bahasa: 'python',
      kode: `import hashlib, random

BLOK = 4096
asli = bytearray(random.Random(3).randbytes(1_000_000))
rusak = bytearray(asli)
for posisi in (654_321, 655_000, 90_000):
    rusak[posisi] ^= 1

per_blok = lambda d: [hashlib.sha256(d[i:i + BLOK]).digest() for i in range(0, len(d), BLOK)]
beda = [i for i, (x, y) in enumerate(zip(per_blok(asli), per_blok(rusak))) if x != y]
print("jumlah blok:", len(per_blok(asli)))
print("blok yang berbeda:", beda)
for i in beda:
    print(f"  blok {i}: byte {i * BLOK:,} sampai {(i + 1) * BLOK - 1:,}")`,
      keluaran: `jumlah blok: 245
blok yang berbeda: [21, 159]
  blok 21: byte 86,016 sampai 90,111
  blok 159: byte 651,264 sampai 655,359`,
      catatan: `Tiga byte rusak, tetapi hanya dua blok yang berbeda, karena dua di antaranya berada di blok yang sama.

Temuan yang berasal dari 243 blok lainnya tetap sah. Tanpa hash per blok, semuanya dipertanyakan.`
    },
    {
      petunjuk: 'Ukuran citra dibagi ukuran blok. Setiap SHA-256 memakan 32 byte.',
      bahasa: 'python',
      kode: `citra = 500 * 10**9
for nama, blok in (("4 KB", 4 * 1024), ("64 MB", 64 * 1024**2)):
    n = -(-citra // blok)
    print(f"blok {nama:<6} {n:>12,} hash, daftarnya {n * 32 / 1e6:,.1f} MB")`,
      keluaran: `blok 4 KB    122,070,313 hash, daftarnya 3,906.3 MB
blok 64 MB         7,451 hash, daftarnya 0.2 MB`,
      catatan: `| Blok | Untungnya | Ruginya |
|---|---|---|
| 4 KB | tahu persis sektor mana yang rusak | daftar hash-nya hampir 4 GB |
| 64 MB | daftarnya hanya ratusan kilobyte | satu sektor rusak membuat 64 MB dipertanyakan |

Alat akuisisi biasanya memilih di antara keduanya. Pilihannya bergantung pada seberapa sering medianya diperkirakan rusak.`
    },
    {
      petunjuk: 'Setiap entri di-hash bersama hash entri sebelumnya.',
      bahasa: 'python',
      kode: `import hashlib

def rantai(catatan):
    h, hasil = "0" * 64, []
    for c in catatan:
        h = hashlib.sha256(f"{h}|{c}".encode()).hexdigest()
        hasil.append(h)
    return hasil

catatan = ["08.10 Petugas A menerima ponsel, segel 0071", "08.45 Petugas A menyerahkan ke lab", "08.50 Pemeriksa B membuka segel, utuh",
           "09.30 Pemeriksa B selesai menyalin", "10.05 Pemeriksa B menyegel ulang, segel 0072"]
tercatat = rantai(catatan)
diubah = catatan[:]
diubah[2] = "08.50 Pemeriksa B membuka segel, sobek sedikit"
for i, (a, b) in enumerate(zip(tercatat, rantai(diubah)), 1):
    print(i, a[:12], b[:12], "cocok" if a == b else "TIDAK COCOK")`,
      keluaran: `1 25c9614a1338 25c9614a1338 cocok
2 dfafde3a5f29 dfafde3a5f29 cocok
3 6ae3c30cf1e7 191be4b2699f TIDAK COCOK
4 69bbfab8c2f1 fda1f17db707 TIDAK COCOK
5 1ac20574a851 daff43bb7997 TIDAK COCOK`,
      catatan: `Entri 1 dan 2 tetap cocok. Entri 3 yang diubah tidak cocok, dan **semua sesudahnya** ikut tidak cocok karena memuat hash entri 3.

Entri pertama yang tidak cocok menunjukkan letak perubahannya.`
    },
    {
      petunjuk: 'Setelah semuanya dihitung ulang, rantainya konsisten lagi. Apa yang tidak bisa ikut diubah?',
      bahasa: 'python',
      kode: `import hashlib

def rantai(catatan):
    h, hasil = "0" * 64, []
    for c in catatan:
        h = hashlib.sha256(f"{h}|{c}".encode()).hexdigest()
        hasil.append(h)
    return hasil

catatan = ["terima", "serahkan", "buka segel, utuh", "salin", "segel ulang"]
di_berita_acara = rantai(catatan)[-1]              # ditulis di kertas dan ditandatangani

catatan[2] = "buka segel, sobek"
hash_baru = rantai(catatan)                        # pelaku menghitung ulang semuanya
print("rantai konsisten       :", rantai(catatan) == hash_baru)
print("cocok dengan yang di luar:", hash_baru[-1] == di_berita_acara)`,
      keluaran: `rantai konsisten       : True
cocok dengan yang di luar: False`,
      catatan: `**Kenapa rantai sendirian tidak cukup:** cara menghitungnya tidak rahasia. Siapa pun yang bisa mengubah catatan juga bisa menghitung ulang semua hash-nya. Hasilnya rapi tanpa cela.

**Yang menutupnya:** simpan **hash terakhir** di tempat yang tidak bisa ia jangkau. Tulis di berita acara yang ditandatangani, atau kirim ke pihak lain. Satu hash itu mengunci seluruh catatan sebelumnya.`
    },
    {
      petunjuk: 'Untuk setiap temuan, tulis dulu apa yang tercatat, baru artinya menurutmu.',
      jawab: `**Temuan 1: waktu berkas diubah**

- **Fakta:** \`pemindai.exe\` tercatat dibuat 1 Juni 2024 pada SI, dan 14 Maret 2026 pada FN
- **Tafsiran:** waktu pada SI kemungkinan besar diubah sengaja. **Dasar:** SI lebih tua dari FN, dan pecahan detiknya nol semua
- **Keterbatasan:** tidak menunjukkan siapa yang mengubah

**Temuan 2: data dibaca**

- **Fakta:** \`data_pelanggan.csv\` tercatat diakses pukul 06.58.40 UTC, enam setengah menit setelah akun admin masuk
- **Tafsiran:** berkas itu dibuka selama sesi admin. **Dasar:** waktunya berada di antara masuk dan keluar
- **Keterbatasan:** waktu akses juga bisa berubah karena pemindaian antivirus

**Temuan 3: ada unggahan ke luar**

- **Fakta:** riwayat peramban mencatat unggahan ke layanan berbagi berkas pukul 07.03.12 UTC
- **Tafsiran:** yang diunggah kemungkinan berkas pelanggan. **Dasar:** jaraknya empat setengah menit setelah berkas itu dibaca
- **Keterbatasan:** nama dan isi berkas yang diunggah tidak tercatat`
    },
    {
      petunjuk: 'Garis bawahi setiap kata yang tidak bisa dilihat langsung di datanya.',
      jawab: `**Asalnya:** "Tersangka sengaja menghapus dokumen keuangan untuk menghilangkan jejak pada malam 14 Maret."

Yang tidak bisa dilihat di data: *tersangka*, *sengaja*, *untuk menghilangkan jejak*.

**Dipecah menjadi:**

1. **Fakta:** entri \`keuangan.xlsx\` di tabel direktori berstatus terhapus. Waktu metadata terakhirnya berubah 14 Maret 2026 pukul 21.40 WIB
2. **Fakta:** pada saat itu akun \`budi\` sedang masuk
3. **Fakta:** program pembersih dijalankan pukul 21.47 WIB
4. **Tafsiran:** penghapusannya kemungkinan disengaja. **Dasar:** program pembersih dijalankan tujuh menit kemudian
5. **Keterbatasan:** data ini tidak menunjukkan siapa yang memakai akun \`budi\`, dan tidak menunjukkan alasannya

Kata "tersangka" sebaiknya tidak muncul di laporan pemeriksaan. Itu istilah penyidik.`
    },
    {
      petunjuk: 'Tujuh bagiannya: barang bukti, lacak balak, akuisisi, hash, langkah, temuan, kesimpulan.',
      jawab: `**1. Identitas barang bukti**: laptop merek X, nomor seri, nomor segel 0412, foto keadaan saat diterima

**2. Lacak balak**: tabel waktu, nama, tindakan, dan nomor segel

**3. Metode akuisisi**: alat dan **versinya**, penghambat tulis yang dipakai, jenis citra

**4. Hash**: SHA-256 sumber sebelum, citra, dan sumber sesudah. Beserta hasil bandingannya

**5. Langkah pemeriksaan**: urut, dengan perintah dan pengaturan yang dipakai, termasuk **zona waktu tampilannya**

**6. Temuan**: setiap temuan berisi fakta, tafsiran beserta dasarnya, dan keterbatasan

**7. Kesimpulan**: menjawab pertanyaan penyidik satu per satu, tidak lebih

**Lampiran**: daftar berkas, garis waktu lengkap, istilah

Tulis pertanyaan penyidiknya di halaman pertama. Dengan begitu pembaca bisa memeriksa apakah kesimpulannya memang menjawab itu.`
    },
    {
      petunjuk: 'Berikan laporannya dan salinan citranya. Jangan menjawab pertanyaan apa pun selama ia bekerja.',
      jawab: `Contoh catatan:

| Langkah di laporan | Yang membuatnya berhenti | Perbaikannya |
|---|---|---|
| "Citra dibuka dengan alat pemeriksa" | alat yang mana, versi berapa? | sebut nama dan versinya |
| "Berkas diurutkan menurut waktu" | waktu yang mana dari empat? | "diurutkan menurut Born" |
| "Ditemukan pukul 13.41" | WIB atau UTC? | tulis zonanya di setiap waktu |
| "Lakukan carving" | dengan penanda apa saja? | lampirkan daftar penandanya |

**Yang biasanya ditemukan:** bagian yang membingungkan adalah bagian yang kamu anggap terlalu jelas untuk ditulis.

Tahan diri untuk tidak menjelaskan secara lisan. Di ruang sidang, laporanmu akan dibaca tanpa kamu di sampingnya.`
    }
  ]
});

/* ============================================================
   TAMBAHAN 26 Desember 2026 — menutup celah terhadap deskripsi
   resmi Kurikulum 2021, yang meminta: mendeteksi serangan,
   menyusun laporannya, dan bersiap menghadapi yang berikutnya.
   Mata kuliahnya memuat topik ini, tetapi berkas kuliahku tidak,
   jadi disusun dari rujukan: NIST SP 800-61 (tanggap insiden),
   NIST SP 800-92 (pengelolaan log), dan RFC 3227 (urutan
   pengambilan bukti). Enam fase tanggap insiden dan rule
   Suricata sudah ada di Keamanan Informasi; di sini tidak
   diulang. Semua log dan alamat di contoh adalah rekaan.
   ============================================================ */

TOPICS.push({
  id: 'forensik-serangan',
  judul: 'Menemukan Serangan dari Log & Rekaman Jaringan',
  kategori: 'forensik',
  tag: ['forensik jaringan', 'analisis log', 'brute force', 'port scan', 'beaconing', 'pcap', 'korelasi waktu'],
  ringkas: 'Penyerang hampir selalu meninggalkan jejak. Tugasnya adalah membedakan jejak itu dari ribuan baris yang wajar, lalu menyusunnya menjadi satu cerita.',

  fungsi: `**Menjawab apa yang terjadi, dari mana, dan kapan, dengan membaca catatan yang sudah ada.**

Terpakai di:

- **Server web** — siapa yang mencoba masuk dan menyelipkan perintah?
- **Jaringan kantor** — komputer mana yang diam-diam melapor ke luar?
- **Laporan insiden** — setiap kalimat harus punya baris buktinya
- **Tim keamanan** — mencari sebelum ada alarm`,

  feynman: {
    inti: `Kamu pulang dan pintu rumah terbuka. Tidak ada yang melihat siapa pun. Tetapi satpam punya buku tamu, warung depan punya kamera, dan tetangga mendengar anjing menggonggong pukul dua.

Masing-masing hanya **potongan kecil**. Buku tamu penuh nama orang yang memang boleh masuk. Kamera merekam ratusan orang lewat.

Kerja forensik adalah bertanya: apa yang akan dilakukan pencuri, tetapi **tidak** dilakukan tamu? Mencoba sepuluh pintu berturut-turut, misalnya. Lalu cari itu.`,
    istilah: [
      { awam: 'menebak sandi berkali-kali', teknis: 'brute force' },
      { awam: 'mengetuk banyak pintu untuk mencari yang terbuka', teknis: 'port scan' },
      { awam: 'program jahat yang rutin melapor ke pemiliknya', teknis: 'beaconing' },
      { awam: 'rekaman paket yang lewat di jaringan', teknis: 'pcap (packet capture)' },
      { awam: 'menyamakan jam dari beberapa sumber', teknis: 'normalisasi waktu' }
    ],
    uji: [
      'Kenapa penebak sandi yang sabar lolos dari aturan "10 kali dalam 30 detik"?',
      'Kenapa alamat harus diurai (decode) sebelum dicari tandanya?',
      'Kenapa jeda yang terlalu teratur mencurigakan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyaring log, mengenali empat pola serangan, dan menyusun garis waktu dari dua sumber yang jamnya berbeda.',
    alat: ['Wireshark dan `tshark`', 'Perintah `grep`, `sort`, `uniq -c`', 'Python'],
    langkah: [
      { judul: 'Amankan dulu salinannya',
        isi: `Hitung hash berkas log sebelum membukanya.` },
      { judul: 'Kenali yang wajar',
        isi: `Berapa gagal masuk pada hari biasa?` },
      { judul: 'Cari yang tidak dilakukan orang biasa',
        isi: `Terlalu cepat, terlalu banyak, terlalu teratur.` },
      { judul: 'Ikuti satu tersangka',
        isi: `Kumpulkan semua baris dari alamat atau akun itu.` },
      { judul: 'Susun ceritanya',
        isi: `Samakan zona waktu dan selisih jam lebih dulu.` }
    ],
    cek: [
      'Berkas asli tidak pernah disunting',
      'Setiap kesimpulan menunjuk nomor barisnya',
      'Ada penjelasan lain yang sudah dipertimbangkan',
      'Selisih jam antar mesin dicatat'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — penebak sandi yang menunggu 55 detik',

  konsep: `
**Empat pola**

| Pola | Jejaknya | Yang mirip tetapi wajar |
|---|---|---|
| menebak sandi | banyak gagal dari satu asal | orang lupa sandi |
| menyelipkan perintah | kata aneh di alamat | pencarian biasa yang memuat kata itu |
| memindai | banyak port, sedikit jawaban | alat pemantau milik sendiri |
| melapor diam-diam | jeda sangat teratur | pembaruan otomatis |

Kolom terakhir sama pentingnya. Hampir setiap pola serangan punya kembaran yang sah.

**Ambang**

Ambang ketat meloloskan yang sabar. Ambang longgar menuduh orang biasa. Biasanya dipakai dua: jendela pendek untuk yang cepat, jendela panjang untuk yang pelan. Penyerang yang memakai banyak alamat perlu dihitung per **akun**, bukan per alamat.

**Mengurai dulu, mencari kemudian**

\`%20\` dan spasi sama bagi server, tetapi berbeda bagi pencari teks. Karena itu alamat diurai, hurufnya disamakan, baru dicocokkan.

**Log dan paket**

Log aplikasi mencatat apa yang **dianggap** terjadi. Rekaman paket mencatat apa yang benar-benar lewat, tetapi besar, cepat terhapus, dan isinya biasanya terenkripsi. Dari lalu lintas terenkripsi pun masih terbaca siapa, kapan, dan berapa banyak.

**Urutan pengambilan bukti**

Yang paling cepat hilang diambil dulu: isi memori, sambungan yang sedang terbuka, lalu disk, lalu cadangan. Mematikan komputer berarti membuang dua yang pertama.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`gagal[ip].append(t)
curiga = any(
    sum(x <= t < x + jendela for t in T) >= batas
    for x in T)`,
      penjelasan: `
**Bagian 1**: aturan "10 kali dalam 30 detik" hanya menangkap penebak cepat. Diperpanjang menjadi satu jam, yang sabar ikut tertangkap. Kalau batasnya diturunkan menjadi 3, sebelas alamat dicurigai, dan **sembilan** di antaranya hanya orang yang lupa sandi.

**Bagian 2**: tanpa diurai, serangan yang memakai \`%20\` lolos. Aturan yang terlalu longgar menangkap keduanya, tetapi juga menuduh orang yang mencari "union pacific select store".

**Bagian 3**: 200 port berbeda dan hanya 1% yang menjawab. Pengunjung biasa memakai dua port dan selalu dijawab.

**Bagian 4**: jeda rata-ratanya hampir sama, 54 dan 60 detik. Yang membedakan adalah keragamannya: 0,95 untuk orang dan **0,02** untuk program.

**Bagian 5**: jam basis data terlambat empat menit. Tanpa dikoreksi, data tampak dibaca **sebelum** penyerang masuk, dan ceritanya menjadi mustahil.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Mencari jejak serangan di log dan rekaman
# jaringan. Semua data di sini rekaan.
# ============================================
import random
import re
from collections import defaultdict
from statistics import mean, pstdev
from urllib.parse import unquote

r = random.Random(7)
LOG = []                              # (detik, asal, alamat, kode)
for _ in range(900):                  # pengunjung biasa
    LOG.append((r.uniform(0, 3600), f"203.0.113.{r.randrange(1, 40)}",
                r.choice(["/", "/produk?id=3", "/kontak"]), 200))
for a in range(1, 31):                # orang yang lupa sandinya
    if r.random() < .5:
        t = r.uniform(0, 3500)
        for i in range(r.randrange(1, 4)):
            LOG.append((t + i * 9, f"203.0.113.{a}", "/masuk", 401))
for i in range(60):                   # penebak cepat
    LOG.append((1200 + i * .8, "198.51.100.9", "/masuk", 401))
for i in range(60):                   # penebak sabar: 1 per 55 detik
    LOG.append((100 + i * 55, "198.51.100.77", "/masuk", 401))
LOG += [(2000, "198.51.100.9", "/produk?id=3 UNION SELECT 1,2", 200),
        (2004, "198.51.100.9", "/produk?id=3%20UnIoN%20SeLeCt%201,2", 200),
        (2300, "203.0.113.5", "/cari?q=union+pacific+select+store", 200)]
LOG.sort()


def penebak(jendela, batas):
    gagal = defaultdict(list)
    for t, ip, _, kode in LOG:
        if kode == 401:
            gagal[ip].append(t)
    return sorted(ip for ip, T in gagal.items() if any(
        sum(x <= t < x + jendela for t in T) >= batas for x in T))


print("1) Gagal masuk berkali-kali")
for j, b in ((30, 10), (3600, 10), (3600, 3)):
    p = penebak(j, b)
    print(f"   {b:2} kali dalam {j:4} detik: {len(p)} dicurigai",
          *[ip for ip in p if ip.startswith("198")])

print("\n2) Tanda serangan di alamat")
for nama, pola, olah in (
        ("persis", r"UNION SELECT", str),
        ("tanpa besar-kecil", r"(?i)union select", str),
        ("diurai dulu", r"(?i)union\s+select", unquote),
        ("terlalu longgar", r"(?i)union.*select", unquote)):
    k = [ip for _, ip, a, _ in LOG if re.search(pola, olah(a))]
    print(f"   {nama:<18}: {len(k)} baris, salah tuduh",
          sum(ip.startswith("203") for ip in k))

print("\n3) Mengetuk banyak pintu")
PAKET = [("203.0.113.8", r.choice([80, 443]), True) for _ in range(300)]
PAKET += [("198.51.100.9", p, p in (22, 80, 443)) for p in range(1, 201)]
pintu, jawab = defaultdict(set), defaultdict(list)
for ip, p, ok in PAKET:
    pintu[ip].add(p)
    jawab[ip].append(ok)
for ip in pintu:
    print(f"   {ip:<13}: {len(pintu[ip]):3} port berbeda,"
          f" dijawab {mean(jawab[ip]):.0%}")

print("\n4) Program yang melapor diam-diam")
orang, t = [], 0
for _ in range(80):
    t += r.expovariate(1 / 60)
    orang.append(t)
mesin = [i * 60 + r.uniform(-2, 2) for i in range(80)]
for nama, T in (("orang", orang), ("program", mesin)):
    J = [b - a for a, b in zip(T, T[1:])]
    print(f"   {nama:<8}: jeda rata-rata {mean(J):.0f} detik,"
          f" keragaman {pstdev(J) / mean(J):.2f}")

print("\n5) Menyusun satu cerita dari dua jam yang berbeda")
web = [("10:00:05", "masuk gagal 60 kali"), ("10:01:10", "masuk berhasil")]
db = [("09:58:20", "tabel pelanggan dibaca utuh")]


def detik(s):
    j, m, d = map(int, s.split(":"))
    return j * 3600 + m * 60 + d


for geser in (0, 240):                # jam basis data telat 4 menit
    U = sorted([(detik(t), k) for t, k in web]
               + [(detik(t) + geser, k) for t, k in db])
    print(f"   geser {geser:3} detik:", " > ".join(k for _, k in U))`
  },

  output: `1) Gagal masuk berkali-kali
   10 kali dalam   30 detik: 1 dicurigai 198.51.100.9
   10 kali dalam 3600 detik: 2 dicurigai 198.51.100.77 198.51.100.9
    3 kali dalam 3600 detik: 11 dicurigai 198.51.100.77 198.51.100.9

2) Tanda serangan di alamat
   persis            : 1 baris, salah tuduh 0
   tanpa besar-kecil : 1 baris, salah tuduh 0
   diurai dulu       : 2 baris, salah tuduh 0
   terlalu longgar   : 3 baris, salah tuduh 1

3) Mengetuk banyak pintu
   203.0.113.8  :   2 port berbeda, dijawab 100%
   198.51.100.9 : 200 port berbeda, dijawab 1%

4) Program yang melapor diam-diam
   orang   : jeda rata-rata 54 detik, keragaman 0.95
   program : jeda rata-rata 60 detik, keragaman 0.02

5) Menyusun satu cerita dari dua jam yang berbeda
   geser   0 detik: tabel pelanggan dibaca utuh > masuk gagal 60 kali > masuk berhasil
   geser 240 detik: masuk gagal 60 kali > masuk berhasil > tabel pelanggan dibaca utuh`,

  proyek: [
    {
      nama: 'Membaca ulang aturan brute force (tugas DVWA dan Suricata, Keamanan Informasi)',
      isi: `Saat menyiapkan tugas DVWA–Suricata, panduanku memuat contoh aturan untuk brute force: peringatan muncul setelah **10 percobaan dalam 30 detik** dari alamat yang sama. Waktu itu aku menganggapnya selesai.

Bagian 1 memakai angka yang persis sama. Penebak yang mencoba setiap 0,8 detik tertangkap. Penebak yang mencoba setiap 55 detik **tidak pernah** menyalakan aturan itu, walaupun dalam satu jam ia sudah mencoba 60 sandi.

Jadi aturannya tidak salah, tetapi hanya menjawab satu pertanyaan: "adakah yang menebak **dengan cepat**?" Untuk yang pelan perlu aturan kedua dengan jendela panjang, dan Suricata mendukungnya lewat angka \`seconds\` yang sama.

Yang kupelajari: setiap aturan deteksi sebaiknya ditulis bersama kalimat "yang tidak tertangkap oleh aturan ini adalah…". Kalau kalimat itu kosong, aku belum memikirkannya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mencari satu kata kunci lalu menyimpulkan aman',
      kenapa: 'Serangan yang disandikan tidak mengandung kata itu.',
      benar: 'Uraikan dan samakan hurufnya lebih dulu.'
    },
    {
      salah: 'Menuduh pemilik alamat IP',
      kenapa: 'Satu alamat bisa dipakai banyak orang, atau dipinjam penyerang.',
      benar: 'Tulis "berasal dari alamat ini", bukan "dilakukan oleh".'
    },
    {
      salah: 'Menggabungkan log tanpa menyamakan jam',
      kenapa: 'Urutan kejadiannya terbalik.',
      benar: 'Ukur selisihnya dari satu kejadian yang tercatat di keduanya.'
    },
    {
      salah: 'Bekerja di berkas aslinya',
      kenapa: 'Buktinya berubah dan tidak bisa dipertahankan.',
      benar: 'Buat salinan, hitung hash, kerjakan salinannya.'
    }
  ],

  analogi: `Jejak di pantai yang ramai. Ribuan jejak kaki, dan semuanya wajar. Lalu ada satu rangkaian yang berjalan lurus ke setiap mobil dan berhenti di setiap pintunya. Tidak ada satu jejak pun yang aneh; **urutannya** yang aneh.`,

  latihan: [
    'Ubah penebak sabar menjadi satu percobaan per 10 menit. Aturan apa yang masih menangkapnya?',
    'Tulis aturan yang menghitung kegagalan per akun, bukan per alamat.',
    'Cari tiga program wajar di laptopmu yang melapor secara teratur.',
    'Buka satu rekaman contoh di Wireshark dan temukan nama situs yang dikunjungi.'
  ],
  kunci: [
    {
      petunjuk: 'Satu percobaan per 10 menit berarti 144 sehari. Berapa jendela waktu yang cukup supaya jumlahnya menonjol?',
      bahasa: 'python',
      kode: `import random
from collections import defaultdict
from statistics import mean, pstdev

r = random.Random(7)
gagal = [(i * 600 + r.uniform(-5, 5), "198.51.100.77") for i in range(144)]        # penebak sabar, sehari
for a in range(1, 40):                                                            # orang lupa sandi
    t = r.uniform(0, 86_000)
    gagal += [(t + i * r.uniform(5, 40), f"203.0.113.{a}") for i in range(r.randrange(1, 5))]
per_ip = defaultdict(list)
for t, ip in sorted(gagal):
    per_ip[ip].append(t)

def curiga(jendela, batas):
    return [ip for ip, T in per_ip.items() if any(sum(x <= t < x + jendela for t in T) >= batas for x in T)]

for jendela, batas in ((30, 10), (3600, 10), (3600, 5), (86_400, 20)):
    print(f"{batas:>2} kali dalam {jendela:>5} detik:", curiga(jendela, batas) or "tidak ada")
T = per_ip["198.51.100.77"]
J = [b - a for a, b in zip(T, T[1:])]
print(f"keragaman jedanya {pstdev(J) / mean(J):.3f}")`,
      keluaran: `10 kali dalam    30 detik: tidak ada
10 kali dalam  3600 detik: tidak ada
 5 kali dalam  3600 detik: ['198.51.100.77']
20 kali dalam 86400 detik: ['198.51.100.77']
keragaman jedanya 0.006`,
      catatan: `**10 kali dalam satu jam** tidak lagi menangkapnya, karena ia hanya mencoba enam kali per jam.

**5 kali dalam satu jam** menangkapnya, tetapi sudah sangat dekat dengan orang yang lupa sandi.

**20 kali dalam sehari** menangkapnya dengan aman. Tidak ada orang biasa yang salah sandi 20 kali dalam sehari.

Ada tanda kedua: jedanya sangat teratur. Manusia tidak mencoba persis setiap sepuluh menit selama 24 jam.`
    },
    {
      petunjuk: 'Kelompokkan menurut nama akun. Penyerang yang berganti alamat tetap menyerang akun yang sama.',
      bahasa: 'python',
      kode: `import random
from collections import Counter, defaultdict

r = random.Random(4)
LOG = [(f"198.51.100.{i % 50 + 1}", "admin") for i in range(100)]                 # 50 alamat, satu akun
LOG += [("192.0.2.8", f"karyawan{i:02d}") for i in range(60)]                      # satu alamat, 60 akun
LOG += [(f"203.0.113.{r.randrange(1, 80)}", f"karyawan{r.randrange(60):02d}") for _ in range(50)]

per_alamat = Counter(ip for ip, _ in LOG)
per_akun = Counter(akun for _, akun in LOG)
akun_dari = defaultdict(set)
for ip, akun in LOG:
    akun_dari[ip].add(akun)
print("per alamat, >= 10 :", [k for k, n in per_alamat.items() if n >= 10])
print("per akun, >= 10   :", [k for k, n in per_akun.items() if n >= 10])
print("alamat yang mencoba >= 10 akun:", [ip for ip, a in akun_dari.items() if len(a) >= 10])`,
      keluaran: `per alamat, >= 10 : ['192.0.2.8']
per akun, >= 10   : ['admin']
alamat yang mencoba >= 10 akun: ['192.0.2.8']`,
      catatan: `Penyerang akun \`admin\` memakai 50 alamat, masing-masing hanya dua kali. Dihitung per alamat, ia tidak terlihat. Dihitung per akun, langsung menonjol.

Serangan kedua kebalikannya: satu sandi umum dicoba ke 60 akun. Dihitung per akun, setiap akun hanya gagal satu dua kali. Yang menangkapnya adalah **banyaknya akun berbeda** dari satu alamat.

Jadi hitung keduanya.

**Tindakannya juga berbeda.** Jangan langsung mengunci akun \`admin\`, karena itu berarti penyerang bisa mengunci siapa pun. Perlambat percobaannya, atau minta verifikasi tambahan.`
    },
    {
      petunjuk: 'Buka Resource Monitor → Network, lalu biarkan 10 menit tanpa menyentuh apa pun.',
      jawab: `Contoh yang biasanya ditemukan:

| Program | Melapor ke | Kira-kira setiap | Untuk apa |
|---|---|---|---|
| Penyimpanan awan | servernya sendiri | 30 detik sampai beberapa menit | mengecek berkas baru |
| Aplikasi pesan | servernya sendiri | 1 menit | menjaga sambungan tetap terbuka |
| Pembaruan peramban | server pembuatnya | beberapa jam | mengecek versi baru |

**Kenapa ini penting:** program jahat juga melapor secara teratur. Kalau aturan pendeteksinya hanya "jeda teratur", ketiga program ini ikut tertangkap.

**Cara membedakannya:** periksa nama programnya, letak berkasnya, tanda tangan digitalnya, dan alamat tujuannya. Buat daftar yang sudah dikenal, supaya yang baru langsung menonjol.`
    },
    {
      petunjuk: `Saring dengan \`dns\` dulu. Lalu, untuk HTTPS, cari nama situs di pesan pertama sambungannya.`,
      jawab: `**Tiga saringan:**

| Ketik di kotak filter | Yang terlihat |
|---|---|
| \`dns\` | nama yang ditanyakan ke server DNS |
| \`tls.handshake.extensions_server_name\` | nama situs HTTPS, dari pesan pembukanya |
| \`http.request\` | alamat lengkap, hanya untuk situs tanpa HTTPS |

Untuk melihatnya sebagai kolom: klik kanan pada nama servernya di panel rincian, lalu pilih **Apply as Column**.

**Yang bisa dan tidak bisa dilihat:** pada HTTPS, nama situsnya terbaca, tetapi halaman mana yang dibuka dan apa yang diketik tidak.

Kalau DNS-nya juga terenkripsi dan situsnya memakai Encrypted Client Hello, nama situsnya pun tersembunyi. Yang tersisa hanya alamat IP, waktu, dan jumlah datanya.

Pakai rekaman contoh dari situs Wireshark, atau rekaman laptopmu sendiri. Merekam lalu lintas orang lain tanpa izin melanggar hukum.`
    }
  ]
});

TOPICS.push({
  id: 'forensik-insiden',
  judul: 'Laporan Serangan & Kesiapan Insiden',
  kategori: 'forensik',
  tag: ['laporan insiden', 'kesiapan forensik', 'retensi log', 'rantai hash', 'cadangan', 'indikator serangan', 'tanggap insiden'],
  ringkas: 'Hasil penyelidikan ditentukan sebelum serangannya terjadi: log mana yang disimpan, berapa lama, dan apakah cadangannya bersih.',

  fungsi: `**Membuat serangan berikutnya lebih cepat ketahuan, lebih mudah dibuktikan, dan lebih mudah dipulihkan.**

Terpakai di:

- **Setelah insiden** — laporan untuk pimpinan dan untuk teknisi
- **Sebelum insiden** — menentukan log, cadangan, dan kontak
- **Kewajiban hukum** — pemilik data perlu diberi tahu
- **Proyek kecil** — bahkan satu server perlu tahu siapa yang masuk`,

  feynman: {
    inti: `Dokter bertanya, "Sejak kapan sakitnya?" dan kamu menjawab, "Tidak tahu." "Makan apa minggu lalu?" "Lupa." "Punya alergi?" "Entah."

Dokternya pintar, tetapi **tidak punya bahan**.

Penyelidik serangan sering berada di posisi itu. Log dihapus setiap tujuh hari, sedangkan penyusupnya masuk tiga minggu lalu. Tidak ada kepandaian yang bisa mengembalikannya. Kesiapan adalah menulis catatan itu saat semuanya masih baik-baik saja.`,
    istilah: [
      { awam: 'berapa lama log disimpan', teknis: 'retensi' },
      { awam: 'ciri yang bisa dicari di mesin lain', teknis: 'indicator of compromise (IOC)' },
      { awam: 'dari pertama masuk sampai ketahuan', teknis: 'dwell time' },
      { awam: 'kehilangan data yang masih bisa diterima', teknis: 'RPO (Recovery Point Objective)' },
      { awam: 'menyiapkan bukti sebelum dibutuhkan', teknis: 'kesiapan forensik' }
    ],
    uji: [
      'Kenapa cadangan yang paling baru bisa menjadi pilihan terburuk?',
      'Kenapa rantai hash harus disimpan di mesin lain?',
      'Kenapa laporan perlu dua versi?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung ukuran sebuah insiden, menentukan lama penyimpanan log, dan menulis laporan yang bisa ditindaklanjuti.',
    alat: ['Templat laporan insiden', 'Penyimpanan log terpusat', 'Python'],
    langkah: [
      { judul: 'Tulis ringkasannya dulu',
        isi: `Apa yang terjadi, akibatnya, dan keadaan sekarang, dalam lima kalimat.` },
      { judul: 'Susun garis waktunya',
        isi: `Setiap baris punya sumber dan zona waktu.` },
      { judul: 'Pisahkan fakta dari dugaan',
        isi: `Beri tanda jelas pada keduanya.` },
      { judul: 'Cari di semua mesin',
        isi: `Gunakan ciri yang ditemukan di mesin pertama.` },
      { judul: 'Tulis perbaikannya',
        isi: `Siapa mengerjakan apa, sampai kapan.` }
    ],
    cek: [
      'Ringkasannya dimengerti orang yang bukan teknisi',
      'Yang tidak diketahui juga ditulis',
      'Cadangan dipilih dari sebelum penyusup masuk',
      'Setiap perbaikan punya penanggung jawab'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — cadangan kemarin yang ikut menyimpan penyusupnya',

  konsep: `
**Isi laporan serangan**

| Bagian | Pembacanya |
|---|---|
| ringkasan dan akibat | pimpinan |
| garis waktu dengan bukti | teknisi, auditor, penegak hukum |
| cara masuk dan sebabnya | tim pengembang |
| data siapa yang terkena | bagian hukum, pemilik data |
| perbaikan dan tenggatnya | semua |

Untuk serangan yang membocorkan data pribadi, UU PDP mewajibkan pemberitahuan tertulis kepada pemiliknya dan lembaga pengawas paling lambat 3 × 24 jam. Aturannya dibahas di Hukum dan Etika.

**Kesiapan**

Tanyakan sebelum terjadi: log apa yang menjawab "siapa yang masuk dan apa yang diubah"? Di mana disimpan? Siapa yang boleh menghapusnya? Siapa yang ditelepon pukul dua pagi?

**Rantai hash**

Setiap baris menyertakan hash dari baris sebelumnya, sehingga perubahan di tengah merusak semua sesudahnya. Bentuknya sama dengan blockchain di Keamanan Informasi. Tetapi kalau penyerang juga bisa menulis ulang hash-nya, rantainya **tidak membuktikan apa pun**. Karena itu hash terakhir dikirim ke tempat yang tidak bisa ia jangkau.

**Memilih cadangan**

Ada dua keinginan yang bertabrakan: cadangan terbaru kehilangan data paling sedikit, cadangan sebelum penyusup masuk paling aman. Jalan tengahnya adalah memasang sistem bersih dari awal, lalu mengembalikan **datanya** saja setelah diperiksa.

**Fase penanganannya**

Enam fase tanggap insiden, dari persiapan sampai pelajaran, ada di topik SMKI di Keamanan Informasi.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for b in baris:
    h = sha256((h + b).encode()).hexdigest()
    H.append(h)        # disimpan di mesin lain`,
      penjelasan: `
**Bagian 1**: penyusup tidak terlihat selama 14 hari lebih, tetapi setelah ketahuan hanya butuh 2,5 jam untuk ditahan. Yang perlu diperbaiki jelas **menemukannya**, bukan menahannya.

**Bagian 2**: sebaran waktunya andaian. Kalau log hanya disimpan 7 hari, jejak pertamanya masih ada pada 19% kasus. Dengan 90 hari, 89%.

**Bagian 3**: mengubah, menghapus, atau memotong log ketahuan. Tetapi baris terakhir menunjukkan batasnya: kalau hash-nya ikut dibuat ulang, hasilnya "utuh".

**Bagian 4**: cadangan 1 sampai 14 hari sebelumnya semuanya sudah berisi penyusup. Yang bersih baru yang 21 hari.

**Bagian 5**: tiga ciri dari mesin pertama ternyata juga menemukan mesin kasir, yang tidak pernah dilaporkan siapa pun.

**Bagian 6**: waktunya andaian, tetapi sebabnya nyata: yang lama bukan memperbaikinya, melainkan mencari sandi, kontak, dan izin.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Siap sebelum diserang: simpanan log, rantai
# hash, cadangan, dan ukuran tanggapannya.
# ============================================
import hashlib
import random
from datetime import datetime, timedelta

r = random.Random(3)
T = {"pertama masuk": "2026-03-02 01:10", "data diambil": "2026-03-09 02:30",
     "ketahuan": "2026-03-16 09:00", "diputus": "2026-03-16 11:30",
     "pulih": "2026-03-18 16:00"}
W = {k: datetime.fromisoformat(v) for k, v in T.items()}
print("1) Ukuran sebuah insiden")
for nama, a, b in (("tak terlihat selama", "pertama masuk", "ketahuan"),
                   ("menahan butuh", "ketahuan", "diputus"),
                   ("memulihkan butuh", "diputus", "pulih")):
    print(f"   {nama:<20}: {W[b] - W[a]}")

print("\n2) Berapa lama log perlu disimpan?")
diam = [r.lognormvariate(3.0, 1.2) for _ in range(20000)]
print(f"   separuh serangan ketahuan sebelum hari ke-"
      f"{sorted(diam)[10000]:.0f}, 10% setelah hari ke-"
      f"{sorted(diam)[18000]:.0f}")
for hari in (7, 30, 90, 365):
    ada = sum(d <= hari for d in diam) / len(diam)
    print(f"   log disimpan {hari:3} hari: jejak pertama masih ada {ada:.0%}")

print("\n3) Log yang tidak bisa diam-diam diubah")


def rantai(baris):
    h, H = "0" * 64, []
    for b in baris:
        h = hashlib.sha256((h + b).encode()).hexdigest()
        H.append(h)
    return H


def periksa(baris, H):
    for i, (a, b) in enumerate(zip(rantai(baris), H)):
        if a != b:
            return f"berbeda mulai baris {i + 1}"
    return "utuh" if len(baris) == len(H) else f"hilang {len(H) - len(baris)}"


log = ["01:10 masuk admin", "01:12 buat akun", "01:15 unduh data",
       "01:20 keluar"]
H = rantai(log)                       # disimpan di mesin lain
print("   asli          :", periksa(log, H))
print("   satu diubah   :", periksa(
    [b.replace("unduh", "lihat") for b in log], H))
print("   satu dihapus  :", periksa(log[:1] + log[2:], H))
print("   ekor dipotong :", periksa(log[:3], H))
palsu = log[:1] + log[2:]
print("   hash ikut dibuat ulang:", periksa(palsu, rantai(palsu)))

print("\n4) Cadangan mana yang aman dipakai?")
for umur in (1, 3, 7, 14, 21):
    k = W["ketahuan"] - timedelta(days=umur)
    kotor = k >= W["pertama masuk"]
    print(f"   {umur:2} hari sebelum ketahuan:",
          "penyusup ikut tersimpan" if kotor
          else f"bersih, kehilangan {umur} hari data")

print("\n5) Mencari tanda yang sama di semua mesin")
TANDA = {"198.51.100.9", "pembaruan.exe", "akun:bantuan2"}
MESIN = {"web-1": {"198.51.100.9", "akun:bantuan2"}, "web-2": {"nginx"},
         "kasir": {"pembaruan.exe", "printer"}, "arsip": {"cadangan.sh"}}
for m, isi in MESIN.items():
    k = sorted(isi & TANDA)
    print(f"   {m:<6}:", ", ".join(k) if k else "bersih")

print("\n6) Latihan membuat perbedaan (andaian)")


def lama(siap):
    langkah = [30, 45, 60, 40]        # menit, kalau semuanya siap
    if not siap:                      # mencari kontak, sandi, dan izin
        langkah = [m * r.uniform(1, 5) for m in langkah]
    return sum(langkah) / 60


print(f"   ada panduan dan pernah latihan: {lama(True):.1f} jam")
print(f"   mencari tahu saat itu juga    : "
      f"{sum(lama(False) for _ in range(2000)) / 2000:.1f} jam")`
  },

  output: `1) Ukuran sebuah insiden
   tak terlihat selama : 14 days, 7:50:00
   menahan butuh       : 2:30:00
   memulihkan butuh    : 2 days, 4:30:00

2) Berapa lama log perlu disimpan?
   separuh serangan ketahuan sebelum hari ke-20, 10% setelah hari ke-94
   log disimpan   7 hari: jejak pertama masih ada 19%
   log disimpan  30 hari: jejak pertama masih ada 63%
   log disimpan  90 hari: jejak pertama masih ada 89%
   log disimpan 365 hari: jejak pertama masih ada 99%

3) Log yang tidak bisa diam-diam diubah
   asli          : utuh
   satu diubah   : berbeda mulai baris 3
   satu dihapus  : berbeda mulai baris 2
   ekor dipotong : hilang 1
   hash ikut dibuat ulang: utuh

4) Cadangan mana yang aman dipakai?
    1 hari sebelum ketahuan: penyusup ikut tersimpan
    3 hari sebelum ketahuan: penyusup ikut tersimpan
    7 hari sebelum ketahuan: penyusup ikut tersimpan
   14 hari sebelum ketahuan: penyusup ikut tersimpan
   21 hari sebelum ketahuan: bersih, kehilangan 21 hari data

5) Mencari tanda yang sama di semua mesin
   web-1 : 198.51.100.9, akun:bantuan2
   web-2 : bersih
   kasir : pembaruan.exe
   arsip : bersih

6) Latihan membuat perbedaan (andaian)
   ada panduan dan pernah latihan: 2.9 jam
   mencari tahu saat itu juga    : 8.7 jam`,

  proyek: [
    {
      nama: 'Kalau aplikasi laundry-ku diserang, apa yang bisa kujawab? (proyek Manajemen Proyek Informatika)',
      isi: `Aku membuka lagi kode aplikasi laundry kelompokku dan berpura-pura ada laporan: "sepertinya ada yang masuk ke akun kasir". Apa yang bisa dijawab dari data yang tersimpan?

| Pertanyaan | Bisa dijawab? |
|---|---|
| siapa mengubah status cucian, dan kapan | ya, ada tabel riwayat beserta pengguna dan waktunya |
| siapa mencatat pembayaran | ya, tersimpan bersama pembayarannya |
| pesan mana yang terkirim atau gagal | ya, ada catatannya |
| berapa kali seseorang gagal masuk | **tidak** |
| siapa yang mengubah pengaturan aplikasi | **tidak** |
| dari alamat mana seseorang masuk minggu lalu | **tidak** |

Tiga baris pertama ada karena kami memikirkan **pelanggan** yang bertanya. Tiga baris terakhir kosong karena tidak seorang pun dari kami membayangkan penyerang.

Yang lebih buruk, percobaan masuk juga tidak dibatasi. Jadi penebak sandi bisa mencoba sepuasnya, dan tidak meninggalkan satu baris pun. Laravel menyediakan pembatas dan kejadian "gagal masuk" yang tinggal dicatat; kurasa dua-duanya pekerjaan kurang dari satu jam. Yang mahal hanyalah menyadarinya terlambat.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memulihkan dari cadangan terbaru tanpa berpikir',
      kenapa: 'Penyusupnya ikut dipulihkan.',
      benar: 'Tentukan dulu kapan ia masuk.'
    },
    {
      salah: 'Menyimpan log hanya di mesin yang diserang',
      kenapa: 'Penyerang menghapusnya lebih dulu.',
      benar: 'Kirim salinannya ke tempat lain.'
    },
    {
      salah: 'Menulis dugaan seperti fakta',
      kenapa: 'Seluruh laporan kehilangan kepercayaan.',
      benar: 'Tandai: diketahui, diduga, tidak diketahui.'
    },
    {
      salah: 'Menutup laporan tanpa tindak lanjut',
      kenapa: 'Serangan yang sama terulang.',
      benar: 'Tulis nama, tugas, dan tenggat.'
    }
  ],

  analogi: `Kotak hitam pesawat. Tidak ada yang memasangnya setelah kecelakaan. Ia merekam ribuan penerbangan yang membosankan supaya satu penerbangan yang gagal bisa dijelaskan, dan ditaruh di ekor, bagian yang paling mungkin selamat.`,

  latihan: [
    'Buat tabel "bisa dijawab atau tidak" untuk satu aplikasi yang pernah kamu buat.',
    'Tulis ringkasan lima kalimat dari garis waktu di Bagian 1 untuk seorang pimpinan.',
    'Berapa hari log harus disimpan supaya 95% kasus masih terlacak?',
    'Susun daftar kontak dan langkah pertama untuk satu server yang kamu kelola.'
  ],
  kunci: [
    {
      petunjuk: 'Tulis dulu pertanyaannya, baru buka log aplikasimu dan coba jawab.',
      jawab: `Contoh untuk aplikasi inventaris barang:

| Pertanyaan | Bisa dijawab? | Dari mana |
|---|---|---|
| Siapa yang masuk kemarin pukul 22.00? | ya | tabel riwayat masuk |
| Dari alamat mana? | **tidak** | alamatnya tidak disimpan |
| Siapa yang mengubah stok barang ini? | ya | kolom \`diubah_oleh\` |
| Berapa nilainya **sebelum** diubah? | **tidak** | hanya nilai terakhir yang disimpan |
| Siapa yang mengunduh seluruh daftar pelanggan? | **tidak** | ekspor tidak dicatat |
| Apakah log-nya pernah dihapus? | **tidak** | tersimpan di server yang sama |

Empat dari enam tidak bisa dijawab. Yang paling murah diperbaiki lebih dulu: catat alamat, dan catat setiap ekspor. Keduanya beberapa baris kode.

Yang terakhir paling penting: kirim log ke tempat lain. Penyerang yang menguasai server biasanya menghapus log-nya.`
    },
    {
      petunjuk: 'Apa yang terjadi, sejak kapan, apa akibatnya, apa yang sudah dilakukan, apa yang dibutuhkan darinya.',
      jawab: `"Pada 2 Maret seseorang masuk ke sistem kita tanpa izin, dan baru kita ketahui pada 16 Maret, dua minggu kemudian. Pada 9 Maret ia mengambil salinan data pelanggan. Aksesnya sudah kita putus dua setengah jam setelah diketahui, dan sistem kembali berjalan normal pada 18 Maret. Karena data pribadi ikut terambil, kita wajib memberi tahu pelanggan dan lembaga pengawas secara tertulis paling lambat 3 × 24 jam. Kami membutuhkan persetujuan Bapak/Ibu hari ini untuk isi pemberitahuannya, dan untuk anggaran penyimpanan log selama satu tahun."

**Yang sengaja tidak ada:** nama kerentanan, alamat IP, dan istilah teknis. Itu untuk laporan teknisi.

**Yang harus ada:** akibatnya, dan **keputusan** yang dibutuhkan dari pembacanya. Pimpinan membaca untuk memutuskan sesuatu.`
    },
    {
      petunjuk: 'Urutkan semua lama tak terlihat, lalu ambil yang berada di posisi 95 persen.',
      bahasa: 'python',
      kode: `import random

r = random.Random(3)
diam = sorted(r.lognormvariate(3.0, 1.2) for _ in range(20_000))
for p in (0.50, 0.90, 0.95, 0.99):
    print(f"{p:.0%} kasus terlacak kalau log disimpan {diam[int(p * len(diam))]:.0f} hari")`,
      keluaran: `50% kasus terlacak kalau log disimpan 20 hari
90% kasus terlacak kalau log disimpan 94 hari
95% kasus terlacak kalau log disimpan 145 hari
99% kasus terlacak kalau log disimpan 337 hari`,
      catatan: `Untuk 95 persen dibutuhkan sekitar **lima bulan**. Dari 95 ke 99 persen, lamanya naik lebih dari dua kali lipat lagi.

Praktiknya: simpan 90 hari terakhir di tempat yang cepat dicari, dan sisanya sampai satu tahun di penyimpanan murah yang terkompresi.

Angka ini milik model andaian di halaman ini. Untuk organisasi sungguhan, pakai laporan insidennya sendiri, dan periksa apakah ada aturan yang mewajibkan lebih lama.`
    },
    {
      petunjuk: 'Bayangkan kamu sedang tidur dan orang lain yang harus menanganinya.',
      jawab: `**Kontak** (dicetak, bukan hanya di server):

| Peran | Dihubungi untuk | Cara |
|---|---|---|
| Pengelola server | memutus akses | telepon |
| Penggantinya | kalau yang pertama tidak menjawab 15 menit | telepon |
| Penyedia hosting | mengisolasi server, memulihkan cadangan | tiket dan telepon |
| Pemilik layanan | memutuskan layanan dimatikan atau tidak | telepon |
| Bagian hukum | kalau data pribadi terlibat | surel |

**Lima langkah pertama:**

1. **jangan matikan servernya**. Isi memorinya akan hilang
2. **putuskan dari jaringan** lewat panel hosting. Sisakan satu jalur untuk pemeriksaan
3. **catat jamnya**, dan catat setiap tindakan sejak saat ini
4. **salin** log dan ambil snapshot, sebelum mengubah apa pun
5. baru setelah itu ganti semua sandi dan kunci, dari komputer **lain**

Simpan lembar ini di luar server yang bersangkutan. Kalau servernya mati, petunjuknya ikut hilang.`
    }
  ]
});

TOPICS.push({
  id: 'forensik-memori-ponsel',
  judul: 'Forensik Memori, Registry & Ponsel',
  kategori: 'forensik',
  tag: [
    'memori volatil',
    'urutan volatilitas',
    'registry',
    'forensik ponsel',
    'anti-forensik',
    'ISO/IEC 27037'
  ],
  ringkas: 'Bukti yang hilang saat listrik dicabut, jejak di dalam Windows, dan kenapa ponsel ditangani berbeda.',
  fungsi: `**Melengkapi forensik disk dengan tiga tempat lain yang menyimpan bukti.**

- **Memori** menyimpan proses yang berjalan, koneksi jaringan, dan kunci enkripsi. Semuanya lenyap saat komputer dimatikan.
- **Registry** Windows mencatat program yang dijalankan dan USB yang pernah ditancapkan.
- **Ponsel** menyimpan percakapan dan lokasi, tetapi terkunci dan bisa dihapus dari jauh.

Terpakai di:

- **Tanggap insiden** — malware modern sering tidak menulis apa pun ke disk
- **Sengketa kerja** — apakah data dibawa keluar lewat USB?
- **Perkara pidana** — ponsel sering menjadi bukti utama`,
  feynman: {
    inti: `Bayangkan datang ke rumah yang baru saja ditinggalkan orang.

Kopi di meja masih hangat, dan sebentar lagi dingin. Itu **memori**. Surat di laci bisa ditunggu sampai besok. Itu **disk**. Maka urutannya: **catat yang cepat hilang lebih dulu**.

**Registry** seperti buku tamu yang diisi rumah itu sendiri. Penghuninya sering lupa buku itu ada.

**Ponsel** seperti brankas yang pemiliknya masih memegang tombol "hancurkan isi" dari jauh. Hal pertama yang dilakukan bukan membukanya, tetapi memutus sinyalnya.`,
    istilah: [
      {
        awam: 'kopi yang masih hangat',
        teknis: 'data volatil'
      },
      {
        awam: 'catat yang cepat hilang dulu',
        teknis: 'urutan volatilitas'
      },
      {
        awam: 'buku tamu yang diisi rumah',
        teknis: 'registry'
      },
      {
        awam: 'memutus sinyal dari jauh',
        teknis: 'isolasi jaringan'
      },
      {
        awam: 'sengaja menghapus jejak',
        teknis: 'anti-forensik'
      }
    ],
    uji: [
      'Kenapa mencabut kabel listrik kadang justru menghilangkan bukti terpenting?',
      'Apa yang dilakukan pertama kali saat menemukan ponsel menyala?',
      'Kenapa anti-forensik sendiri sering meninggalkan jejak?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menyusun urutan pengambilan bukti yang benar, dan menjelaskan apa yang bisa ditemukan di setiap sumber.',
    alat: [
      'Komputermu sendiri',
      'Python 3',
      'Volatility 3 dan citra memori latihan (opsional)'
    ],
    langkah: [
      {
        judul: 'Tulis urutan volatilitas',
        isi: 'Urutkan: isi RAM, koneksi jaringan, berkas sementara, disk, cadangan. Yang paling cepat hilang di atas.'
      },
      {
        judul: 'Lihat jejak di komputermu sendiri',
        isi: `Buka \`regedit\`, lalu lihat \`HKLM\\SYSTEM\\CurrentControlSet\\Enum\\USBSTOR\`. Di sana ada daftar penyimpanan USB yang pernah dipasang. Lihat saja, jangan diubah.`
      },
      {
        judul: 'Catat waktu dan perbedaannya',
        isi: 'Bandingkan jam komputer dengan jam yang benar. Selisihnya ikut ditulis di laporan.'
      },
      {
        judul: 'Rancang penanganan ponsel',
        isi: 'Tulis tiga keadaan: menyala dan terbuka, menyala dan terkunci, mati. Tindakannya berbeda.'
      },
      {
        judul: 'Latihan dengan citra resmi',
        isi: 'Pakai citra memori yang memang disediakan untuk belajar. Jangan memeriksa perangkat orang lain tanpa izin tertulis.'
      }
    ],
    cek: [
      'Memori diambil sebelum disk',
      'Setiap tindakan pada perangkat hidup tercatat beserta alasannya',
      'Kamu bisa menyebut batas hukum dari pemeriksaanmu'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',
  konsep: `**Urutan volatilitas** (mengikuti gagasan RFC 3227)

| Urutan | Sumber | Bertahan |
|---|---|---|
| 1 | register dan cache | nanodetik |
| 2 | RAM, proses, koneksi jaringan | sampai dimatikan |
| 3 | berkas sementara dan swap | menit sampai hari |
| 4 | disk | lama |
| 5 | log di peladen lain | sesuai aturan simpan |
| 6 | cadangan dan arsip | paling lama |

Mengambil RAM **mengubah** sebagian kecil RAM itu sendiri, karena alatnya butuh tempat. Itu tidak bisa dihindari. Karena itu alat, waktu, dan alasannya dicatat.

**Isi RAM yang dicari**

- Proses, termasuk yang menyembunyikan diri
- Koneksi jaringan yang sedang terbuka
- Perintah yang baru diketik
- Kunci enkripsi disk. Tanpa ini, disk terenkripsi bisa tidak terbaca selamanya.

**Jejak di registry Windows**

| Tempat | Menyimpan |
|---|---|
| \`USBSTOR\` | penyimpanan USB yang pernah dipasang |
| \`UserAssist\` | program yang dijalankan lewat antarmuka |
| \`Run\`, \`RunOnce\` | program yang jalan saat masuk, tempat kesukaan malware |
| \`RecentDocs\` | dokumen yang baru dibuka |

**Forensik ponsel**

| Cara | Yang didapat |
|---|---|
| Manual | yang terlihat di layar, difoto |
| Logis | data yang diberikan sistem operasi |
| Sistem berkas | berkas aplikasi, termasuk basis data SQLite |
| Fisik | seluruh isi penyimpanan, makin sulit karena enkripsi |

Tindakan pertama: **isolasi**, dengan mode pesawat atau kantong Faraday. Ponsel yang mencari sinyal di dalam kantong boros baterai, jadi beri daya.

**Anti-forensik**: penghapusan aman, mengubah waktu berkas, enkripsi, steganografi. Alatnya sendiri sering terlihat, misalnya program pembersih yang tercatat pernah dijalankan satu jam sebelum penyitaan.

**ISO/IEC 27037** membagi penanganan awal menjadi empat: identifikasi, pengumpulan, akuisisi, dan preservasi.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `bukti = [("disk", 4, "tidak"), ("RAM", 2, "ya"), ("log peladen", 5, "tidak"), ("koneksi jaringan", 2, "ya")]
for nama, _, hilang in sorted(bukti, key=lambda b: b[1]):
    print(nama.ljust(17), "hilang saat dimatikan:", hilang)`,
      penjelasan: `Program sekecil ini mewakili keputusan terbesar di menit pertama: **dimatikan atau dibiarkan menyala?**

Dulu jawabannya selalu "cabut kabelnya", supaya disk tidak berubah. Sekarang, dengan disk terenkripsi dan malware yang hanya hidup di RAM, mencabut kabel bisa menghilangkan semuanya.

Pengecualiannya: kalau data sedang **dihapus** di depan matamu, mencabut listrik justru benar.`
    }
  ],
  kode: {
    python: String.raw`import codecs
import struct
from datetime import datetime, timedelta

# ---------- 1. Potongan "RAM" buatan: cari teks dan alamat di dalam data mentah ----------
ram = (b"\x00\x13svchost.exe\x00\x00\xff\x90" + b"\x00" * 6 +
       b"GET /unggah.php HTTP/1.1\r\nHost: contoh.test\x00\x81\x02" +
       b"ab\x00powershell -enc SQBFAFgA\x00" + bytes(range(1, 9)))

def strings(data, minimal=6):
    hasil, kini, mulai = [], b"", 0
    for i, b in enumerate(data + b"\x00"):
        if 32 <= b < 127:
            if not kini:
                mulai = i
            kini += bytes([b])
        else:
            if len(kini) >= minimal:
                hasil.append((mulai, kini.decode()))
            kini = b""
    return hasil

print("== Teks di dalam memori ==")
for posisi, teks in strings(ram):
    tanda = "  <- periksa" if "-enc" in teks else ""
    print("0x%04x  %s%s" % (posisi, teks, tanda))
print("isi perintah tersembunyi:", codecs.decode(b"SQBFAFgA", "base64").decode("utf-16-le"))

# ---------- 2. UserAssist: nama program disamarkan dengan ROT13, waktunya FILETIME ----------
print("\n== UserAssist ==")
def filetime(n):
    return datetime(1601, 1, 1) + timedelta(microseconds=n // 10)

nama = codecs.encode("C:\\Alat\\pembersih.exe", "rot13")
waktu = int((datetime(2026, 11, 3, 14, 5) - datetime(1601, 1, 1)).total_seconds()) * 10**7
isi = struct.pack("<IQ", 7, waktu)                    # jumlah dijalankan, terakhir dijalankan (disederhanakan)
jumlah, ft = struct.unpack("<IQ", isi)
print("di registry:", nama)
print("artinya    :", codecs.decode(nama, "rot13"), "| dijalankan", jumlah, "kali | terakhir", filetime(ft), "UTC")

# ---------- 3. Ponsel: tindakan menurut keadaannya ----------
print("\n== Ponsel ditemukan ==")
def tindakan(menyala, terbuka):
    langkah = ["foto layar dan letaknya"]
    if menyala:
        langkah += ["putus jaringan", "beri daya"]
        langkah += ["jaga layar tetap terbuka", "ambil data sekarang"] if terbuka else ["jangan menebak PIN"]
    else:
        langkah += ["jangan dinyalakan"]
    return langkah
for k in ((True, True), (True, False), (False, False)):
    print("menyala" if k[0] else "mati   ", "terbuka " if k[1] else "terkunci", "->", ", ".join(tindakan(*k)))`
  },
  output: String.raw`== Teks di dalam memori ==
0x0002  svchost.exe
0x0017  GET /unggah.php HTTP/1.1
0x0031  Host: contoh.test
0x0048  powershell -enc SQBFAFgA  <- periksa
isi perintah tersembunyi: IEX

== UserAssist ==
di registry: P:\Nyng\crzorefvu.rkr
artinya    : C:\Alat\pembersih.exe | dijalankan 7 kali | terakhir 2026-11-03 14:05:00 UTC

== Ponsel ditemukan ==
menyala terbuka  -> foto layar dan letaknya, putus jaringan, beri daya, jaga layar tetap terbuka, ambil data sekarang
menyala terkunci -> foto layar dan letaknya, putus jaringan, beri daya, jangan menebak PIN
mati    terkunci -> foto layar dan letaknya, jangan dinyalakan`,
  proyek: [
    {
      nama: 'Pertanyaan yang tidak bisa dijawab oleh log (proyek Manajemen Proyek)',
      isi: 'Di topik lain aku memeriksa apa yang bisa dijawab aplikasi laundry kelompokku kalau diserang, hanya dari datanya. Halaman ini menambah satu sumber lagi: **peladennya sendiri**. Kalau prosesnya masih berjalan, koneksi aktif dan perintah terakhir ada di RAM. Kalau pengelolanya panik dan langsung memulai ulang peladen, bagian itu hilang selamanya. Jadi kalimat pertama di panduan insiden seharusnya: "jangan nyalakan ulang dulu".'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Langsung mematikan komputer yang dicurigai.',
      kenapa: 'Isi RAM hilang, termasuk kunci enkripsi yang mungkin satu-satunya jalan membuka disknya.',
      benar: 'Nilai dulu keadaannya, ambil memori, baru disk. Cabut listrik hanya kalau data sedang dihapus.'
    },
    {
      salah: 'Membuka-buka aplikasi di ponsel barang bukti untuk melihat isinya.',
      kenapa: 'Pesan menjadi terbaca, waktu akses berubah, dan isinya bisa dipersoalkan.',
      benar: 'Isolasi jaringannya, dokumentasikan, lalu serahkan ke proses akuisisi.'
    },
    {
      salah: 'Menganggap alat pembersih menghapus segalanya.',
      kenapa: 'Alatnya sendiri meninggalkan jejak pemasangan dan waktu pemakaian.',
      benar: 'Cari jejak alatnya, lalu cocokkan dengan garis waktu.'
    }
  ],
  analogi: `Bayangkan tim yang datang ke bekas perkemahan.

Yang pertama diraba adalah **abu api unggun**: masih hangat atau tidak? Satu jam lagi, informasi itu hilang. Jejak sepatu di lumpur masih aman sampai hujan. Botol plastik bisa ditemukan minggu depan.

Orang yang datang lalu langsung menyapu perkemahan "supaya rapi" adalah orang yang memulai ulang peladennya.`,
  latihan: [
    'Susun urutan pengambilan bukti untuk laptop menyala dengan disk terenkripsi.',
    'Kenapa ponsel di kantong Faraday tetap perlu diberi daya?',
    'Tulis tiga jejak yang mungkin ditinggalkan program penghapus aman.',
    'Seorang karyawan diduga menyalin data ke USB. Bukti apa yang kamu cari, dan di mana?',
    'Jelaskan empat tahap ISO/IEC 27037 dengan contoh satu ponsel.'
  ],
  kunci: [
    {
      petunjuk: 'Disk terenkripsi hanya bisa dibaca selama laptopnya menyala. Jadi apa yang tidak boleh dilakukan?',
      jawab: `1. **foto layarnya** dan letaknya, tanpa menyentuh apa pun
2. **jaga supaya tidak terkunci atau tidur**: gerakkan tetikus secara berkala, sambungkan dayanya
3. catat selisih jam laptop dengan jam yang benar
4. **ambil RAM** ke penyimpanan luar. Catat alat dan waktunya. Di sinilah kunci enkripsinya
5. catat sambungan jaringan dan proses yang sedang berjalan
6. putuskan jaringannya
7. **salin isi disk selagi masih terbuka**, karena setelah mati mungkin tidak bisa dibaca lagi
8. cari kunci pemulihan yang tersimpan
9. baru matikan, lalu buat citra disknya dengan penghambat tulis

Langkah 4 dan 7 melanggar kebiasaan "jangan menyentuh apa pun". Alasannya harus ditulis: tanpa itu, buktinya hilang selamanya.`
    },
    {
      petunjuk: 'Apa yang dilakukan ponsel saat tidak menemukan sinyal?',
      jawab: `Ponsel yang kehilangan sinyal **menaikkan daya pancarnya** dan mencari menara terus-menerus. Di dalam kantong yang memblokir sinyal, pencariannya tidak pernah berhasil dan tidak pernah berhenti. Baterainya habis jauh lebih cepat.

**Kalau ponselnya mati:**

- layar yang tadinya terbuka menjadi terkunci
- setelah dinyalakan, sebagian besar isinya tetap terenkripsi sampai sandinya dimasukkan **sekali**
- isi memorinya hilang

Jadi masukkan juga pengisi daya portabel ke dalam kantongnya.

Mode pesawat lebih hemat, kalau bisa diaktifkan. Tetapi di beberapa ponsel, Bluetooth dan Wi-Fi bisa tetap menyala. Periksa satu per satu.`
    },
    {
      petunjuk: 'Program yang menghapus jejak tetap harus diunduh, dipasang, dan dijalankan.',
      jawab: `1. **Jejak dijalankan**: UserAssist dan berkas Prefetch mencatat nama program, berapa kali dijalankan, dan kapan terakhir
2. **Jejak dipasang**: folder program, entri di daftar aplikasi terpasang, dan riwayat unduhan di peramban
3. **Pola di disk**: area kosong yang isinya nol atau acak merata. Disk yang dipakai biasa penuh dengan sisa berkas lama. Sebagian program juga mengganti nama berkasnya menjadi deretan huruf acak sebelum menghapusnya

**Yang bisa disimpulkan:** ada yang dihapus dengan sengaja, dan kira-kira kapan. **Yang tidak bisa:** apa isinya.

Waktunya sering lebih penting daripada isinya. Program pembersih yang dijalankan satu jam setelah surat panggilan diterima bercerita banyak.`
    },
    {
      petunjuk: 'Urutkan: flashdisk-nya dipasang, berkasnya dibaca, lalu disalin.',
      jawab: `| Yang dicari | Di mana | Menunjukkan |
|---|---|---|
| Flashdisk pernah dipasang | registry \`USBSTOR\` | merek, nomor seri, waktu pertama dan terakhir |
| Akun yang memasangnya | registry milik pengguna (\`MountPoints2\`) | siapa yang masuk saat itu |
| Berkas yang dibuka | \`RecentDocs\` dan berkas pintasan \`.lnk\` | nama, termasuk yang ada di flashdisk |
| Folder yang dilihat | ShellBags | isi flashdisk yang pernah dibuka |
| Waktu berkas asli | tabel berkas NTFS | kapan terakhir dibaca |
| Flashdisk-nya sendiri | kalau bisa disita | berkasnya, dengan waktu **Born** saat disalin |

**Bukti terkuat** adalah gabungan: nomor seri flashdisk di registry cocok dengan flashdisk yang disita, dan waktu Born berkas di dalamnya jatuh di antara waktu pasang dan cabutnya.

**Yang harus diingat:** Windows biasanya tidak mencatat "berkas ini disalin ke sana". Yang ada hanya jejak di sekelilingnya. Dan memasang flashdisk di tempat kerja bukan pelanggaran, kecuali ada aturan yang melarangnya.`
    },
    {
      petunjuk: 'Kenali, ambil, salin, jaga.',
      jawab: `Kasusnya: satu ponsel di meja, menyala dan terkunci.

1. **Identifikasi**: temukan dan kenali yang mungkin berisi bukti. Bukan hanya ponselnya, tetapi juga kartu SIM, kartu memori, jam tangan yang tersambung, dan cadangan di awan. Foto semuanya di tempatnya
2. **Pengumpulan**: ambil barangnya. Aktifkan mode pesawat atau masukkan ke kantong Faraday bersama pengisi daya. Beri label dan segel, lalu catat penyerahannya
3. **Akuisisi**: buat salinannya di laboratorium, dengan cara yang paling lengkap yang bisa dilakukan. Hitung hash-nya, dan catat alat beserta versinya
4. **Preservasi**: jaga supaya tidak berubah. Simpan di tempat terkunci, catat setiap orang yang memegangnya, dan periksa hash-nya setiap kali salinannya dipakai

Standar ini berhenti di situ. **Analisis** dan penafsirannya dibahas di standar lain, yaitu ISO/IEC 27042.`
    }
  ]
});
