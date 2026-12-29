/* ============================================================
   kriptografi.js — materi Kriptografi (mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah pilihan ini (IF21A05, 3 SKS) BELUM diambil, jadi
   belum ada slide atau RPS dosen. Kerangkanya disusun dari
   pokok bahasan yang lazim di mata kuliah kriptografi dan dari
   rujukan berikut:

     - Prinsip Kerckhoffs (1883)
     - NIST SP 800-38A (mode operasi sandi blok) dan
       SP 800-38D (GCM)
     - NIST FIPS 180-4 (SHA-2) dan FIPS 197 (AES)
     - NIST SP 800-90A (pembangkit bilangan acak)
     - OWASP Password Storage Cheat Sheet
     - RFC 8446 (TLS 1.3) dan RFC 5280 (sertifikat X.509)

   Topik ini sengaja tidak mengulang ringkasan kriptografi
   terapan di Keamanan Informasi. Di sini dibahas cara kerja
   di baliknya: kriptanalisis, keacakan, mode operasi,
   konstruksi hash, matematika kunci publik, dan tanda tangan.

   Contoh dari proyek memakai berkas tugasmu sendiri: SertiChain,
   backend toko-api (Praktikum Pemrograman Mobile), aplikasi
   laundry (MPI), dan laporan Talos Linux. Sandi blok di contoh
   kode adalah sandi MAINAN untuk belajar. Setiap program
   dijalankan sungguhan dengan Python murni, dan isi `output`
   disalin dari hasilnya. Angka waktu di topik hash diukur di
   laptop sendiri dan akan berbeda di mesin lain.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Playfair, Hill & Sandi Transposisi
   - ElGamal, Berbagi Rahasia & Bukti Tanpa Pengetahuan
   ============================================================ */

TOPICS.push({
  id: 'kripto-klasik',
  judul: 'Sandi Klasik, Kerckhoffs & Kriptanalisis',
  kategori: 'kriptografi',
  tag: ['Caesar', 'Vigenère', 'analisis frekuensi', 'indeks koinsidensi', 'Kerckhoffs', 'one-time pad', 'model serangan'],
  ringkas: 'Sandi klasik runtuh bukan karena kuncinya ditebak satu per satu, melainkan karena bahasa meninggalkan pola; dari situ lahir prinsip bahwa keamanan harus terletak pada kunci, bukan pada rahasianya algoritma.',

  fungsi: `**Memahami cara sandi dipecahkan, supaya tahu kenapa sandi modern dirancang seperti sekarang.**

Terpakai di:

- **Menilai klaim keamanan** — "algoritma kami rahasia" adalah tanda bahaya
- **Kriptanalisis dasar** — analisis frekuensi masih dipakai di CTF dan forensik
- **Memahami model serangan** — apa yang diketahui penyerang: hanya teks sandi, pasangan teks asli dan sandi, atau bisa meminta enkripsi sendiri
- **Mengenali konstruksi buatan sendiri** — sistem yang "mengacak" data tanpa kunci rahasia

Hampir semua kesalahan desain kriptografi modern sudah pernah terjadi dalam bentuk sederhana di sandi klasik.`,

  feynman: {
    inti: `Sandi Caesar seperti **menggeser semua huruf tiga langkah**: A jadi D, B jadi E. Kelihatannya acak, tetapi huruf yang paling sering muncul di teks sandi pasti adalah pengganti huruf yang paling sering di bahasa aslinya, yaitu "a" dalam bahasa Indonesia. Begitu satu huruf ketahuan, semuanya ketahuan.

Vigenère memakai **kata kunci** sehingga pergeserannya berganti-ganti. Tetapi kalau kuncinya lima huruf, setiap huruf ke-5 tetap digeser sama. Jadi teksnya cukup dipotong menjadi lima kolom, lalu setiap kolom dipecahkan seperti Caesar.

Pelajaran besarnya datang dari Kerckhoffs: anggap musuh **sudah tahu cara kerjanya**. Yang boleh rahasia hanya kuncinya.`,
    istilah: [
      { awam: 'menggeser huruf', teknis: 'sandi substitusi (Caesar)' },
      { awam: 'menghitung huruf yang paling sering', teknis: 'analisis frekuensi' },
      { awam: 'mengukur seberapa "berbahasa" sebuah teks', teknis: 'indeks koinsidensi (IC)' },
      { awam: 'anggap musuh tahu caranya', teknis: 'prinsip Kerckhoffs' },
      { awam: 'kunci acak sepanjang pesan, dipakai sekali', teknis: 'one-time pad' }
    ],
    uji: [
      'Kenapa huruf yang paling sering muncul di teks sandi Caesar membocorkan kuncinya?',
      'Bagaimana indeks koinsidensi membantu menebak panjang kunci Vigenère?',
      'Kenapa sistem tanpa kunci rahasia tidak bisa menjamin keaslian data, walaupun memakai SHA-256?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memecahkan sandi Vigenère dari teks sandi saja, dan menilai apakah sebuah sistem memenuhi prinsip Kerckhoffs.',
    alat: ['Python 3', 'Teks bahasa Indonesia minimal beberapa ratus huruf'],
    langkah: [
      { judul: 'Bangun tabel frekuensi',
        isi: `Hitung frekuensi setiap huruf dari teks bahasa Indonesia yang panjang. Huruf "a" biasanya jauh di atas huruf lain, diikuti huruf seperti "n", "i", dan "e".` },
      { judul: 'Pecahkan Caesar',
        isi: `Untuk setiap pergeseran 0 sampai 25, geser balik teks sandinya lalu bandingkan frekuensinya dengan tabel memakai chi kuadrat. Pergeseran dengan nilai terkecil hampir selalu benar.` },
      { judul: 'Tebak panjang kunci Vigenère',
        isi: `Untuk panjang 1 sampai 10, potong teks menjadi kolom dan hitung IC rata-rata. Panjang yang benar memberi IC mendekati bahasa asli. Panjang yang salah memberi IC mendekati teks acak.` },
      { judul: 'Pecahkan setiap kolom',
        isi: `Setiap kolom adalah sandi Caesar biasa. Gabungkan pergeseran yang ditemukan menjadi kata kunci.` },
      { judul: 'Uji sistem dengan Kerckhoffs',
        isi: `Ambil satu sistem yang kamu buat, lalu tanyakan: kalau seluruh kodenya bocor, apa yang masih rahasia? Kalau jawabannya "tidak ada", sistem itu tidak punya keamanan kriptografis.` }
    ],
    cek: [
      'Tabel frekuensi dibangun dari teks yang cukup panjang',
      'Panjang kunci ditemukan dari IC, bukan ditebak',
      'Kata kunci yang ditemukan membuka teks dengan benar',
      'Ada penilaian Kerckhoffs tertulis untuk satu sistem nyata'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — pola bahasa dan model serangan',

  konsep: `
**Sandi substitusi dan transposisi**

- **Substitusi** mengganti huruf dengan huruf lain. Caesar menggeser semua huruf sejauh k. Vigenère memakai pergeseran yang berganti mengikuti kata kunci.
- **Transposisi** menukar urutan huruf tanpa mengganti hurufnya, misalnya menulis per baris lalu membaca per kolom.

Sandi modern menggabungkan keduanya berulang kali: **confusion** (hubungan kunci dengan sandi dibuat rumit) dan **diffusion** (satu huruf asli memengaruhi banyak bagian sandi). Istilah ini berasal dari Claude Shannon.

**Analisis frekuensi**

Setiap bahasa punya sidik jari frekuensi. Sandi substitusi mengganti huruf, tetapi tidak mengubah seberapa sering masing-masing muncul. Untuk Caesar hanya ada 26 kemungkinan kunci, jadi mencoba semuanya pun sudah cukup.

**Indeks koinsidensi**

IC adalah peluang dua huruf yang diambil acak dari teks bernilai sama. Teks bahasa alami punya IC tinggi karena beberapa huruf sangat sering muncul. Teks yang hurufnya tersebar rata punya IC sekitar 1/26 ≈ 0,038. Di Vigenère, kolom yang dipotong dengan panjang kunci yang benar kembali menjadi Caesar biasa, sehingga IC-nya naik lagi.

**Model serangan**

| Model | Yang dimiliki penyerang | Contoh |
|---|---|---|
| Ciphertext-only | teks sandi saja | menyadap pesan |
| Known-plaintext | beberapa pasangan teks asli dan sandi | kop surat yang selalu sama |
| Chosen-plaintext | bisa meminta enkripsi teks pilihannya | memasukkan data lalu melihat hasil terenkripsinya |
| Chosen-ciphertext | bisa meminta dekripsi teks sandi pilihannya | server yang membalas berbeda untuk sandi rusak |

Sandi modern harus aman **bahkan pada model terkuat**. Vigenère sudah runtuh pada model terlemah.

**Prinsip Kerckhoffs**

Sistem harus tetap aman walaupun semua hal tentangnya diketahui musuh, kecuali kuncinya. Alasannya praktis. Algoritma tersebar di banyak salinan program dan bisa dibongkar, sedangkan kunci kecil dan bisa diganti kalau bocor.

**One-time pad**

Kalau kuncinya benar-benar acak, sepanjang pesan, dan **hanya dipakai sekali**, teks sandi tidak membocorkan apa pun tentang isi pesan. Shannon membuktikan ini sebagai kerahasiaan sempurna. Kelemahannya praktis: kunci sepanjang pesan harus dikirim lewat jalur aman lebih dulu, dan begitu dipakai dua kali, sifat itu hilang.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# VIGENERE
#   sandi[i] = (asli[i] + kunci[i mod panjang]) mod 26
#
# MEMECAHKANNYA
#   1. untuk p = 1..8:
#        potong sandi jadi p kolom: sandi[0::p], sandi[1::p], ...
#        IC rata-rata kolom tinggi  -> p kemungkinan panjang kunci
#   2. untuk setiap kolom:
#        coba geser 0..25, pilih yang frekuensinya paling mirip
#        bahasa Indonesia (chi kuadrat terkecil)
#   3. gabungkan pergeseran -> kata kunci
#
# IC(teks) = jumlah f*(f-1) / (n*(n-1))
#   bahasa alami tinggi, huruf tersebar rata ~0.038
`,
      penjelasan: `
Contoh kode mengenkripsi 469 huruf teks bahasa Indonesia dengan kunci rekaan, lalu memecahkannya hanya dari teks sandi dan tabel frekuensi.

Pada langkah pertama, IC rata-rata untuk panjang 1 sampai 4 dan 6 sampai 8 berada di sekitar 0,042–0,046. Panjang 5 melonjak ke 0,087, mendekati IC teks acuan bahasa Indonesia (0,079). Itu tanda bahwa kolom-kolomnya kembali menjadi Caesar biasa.

Pada langkah kedua, setiap kolom berisi sekitar 94 huruf, dan chi kuadrat menemukan kelima pergeserannya. Kuncinya ditemukan utuh, tanpa mencoba 26⁵ ≈ 11,9 juta kemungkinan kunci satu per satu.

Ini serangan *ciphertext-only*, model serangan yang paling lemah. Sandi yang runtuh di sini tidak punya harapan pada model yang lebih kuat.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Memecahkan sandi Vigenere tanpa tahu kuncinya
# (teks dan kunci REKAAN untuk latihan)
# ============================================
from collections import Counter

A = "abcdefghijklmnopqrstuvwxyz"


def bersih(t):
    return "".join(c for c in t.lower() if c in A)


def vigenere(teks, kunci, arah=1):
    hasil = []
    for i, c in enumerate(teks):
        geser = A.index(kunci[i % len(kunci)]) * arah
        hasil.append(A[(A.index(c) + geser) % 26])
    return "".join(hasil)


# Teks acuan untuk frekuensi huruf bahasa Indonesia
ACUAN = bersih("""
Mahasiswa informatika belajar banyak hal selama kuliah, mulai dari
algoritma, basis data, jaringan komputer, sampai keamanan informasi.
Setiap mata kuliah punya tugas yang harus dikerjakan sebelum tenggat,
dan sebagian besar tugas itu dikerjakan bersama kelompok. Kerja sama
yang baik membuat pekerjaan lebih ringan, tetapi pembagian tugas yang
tidak jelas sering membuat anggota kelompok saling menunggu. Karena itu
rencana kerja sebaiknya ditulis sejak awal dan diperiksa setiap minggu.
Dosen biasanya menilai hasil akhir, laporan, dan presentasi kelompok.
""")
FREK = {h: ACUAN.count(h) / len(ACUAN) for h in A}

RAHASIA = bersih("""
Rapat kelompok diadakan hari Kamis setelah kuliah selesai di ruang
baca perpustakaan. Setiap anggota membawa laptop dan menyiapkan bagian
laporan masing masing. Bab analisis dikerjakan oleh dua orang, bab
perancangan dikerjakan oleh satu orang, dan bab pengujian dikerjakan
bersama sama setelah aplikasi selesai dibangun. Jangan lupa membawa
data hasil wawancara karena data itu dibutuhkan untuk bab analisis.
Kalau ada yang berhalangan hadir, kabari ketua kelompok sebelum rapat
dimulai supaya pembagian tugas bisa diatur ulang tanpa menunda pekerjaan.
""")
KUNCI = "sandi"
sandi = vigenere(RAHASIA, KUNCI)
print("potongan teks sandi :", sandi[:48])
print("panjang teks sandi  :", len(sandi), "huruf")
print()


# --------------------------------------------
# Langkah 1: tebak panjang kunci dengan indeks
# koinsidensi (IC). Teks biasa punya IC tinggi,
# teks acak sekitar 1/26 = 0.038.
# --------------------------------------------
def ic(t):
    n = len(t)
    return sum(v * (v - 1) for v in Counter(t).values()) / (n * (n - 1))


print("--- langkah 1: panjang kunci ---")
print(f"IC teks acuan (bahasa Indonesia) : {ic(ACUAN):.4f}")
skor = {p: sum(ic(sandi[i::p]) for i in range(p)) / p for p in range(1, 9)}
P = max(skor, key=skor.get)
for p, rata in skor.items():
    tanda = "  <- tertinggi" if p == P else ""
    print(f"panjang {p}: IC rata-rata {rata:.4f}{tanda}")
print()

# --------------------------------------------
# Langkah 2: setiap kolom adalah sandi Caesar.
# Pilih pergeseran yang paling mirip frekuensi
# bahasa Indonesia (chi kuadrat terkecil).
# --------------------------------------------
def chi(kolom, geser):
    asli = "".join(A[(A.index(c) - geser) % 26] for c in kolom)
    hit = Counter(asli)
    n = len(asli)
    return sum((hit[h] - n * FREK[h]) ** 2 / (n * FREK[h]) for h in A if FREK[h] > 0)


tebakan = "".join(A[min(range(26), key=lambda g: chi(sandi[i::P], g))] for i in range(P))
print("--- langkah 2: kunci per kolom ---")
print("kunci tebakan :", tebakan)
print("kunci asli    :", KUNCI)
print("hasil buka    :", vigenere(sandi, tebakan, -1)[:48])`
  },

  output: `potongan teks sandi : jacdbceyruhoxgqsdnnifhnuqcazlakeghtshxxtaauvmdef
panjang teks sandi  : 469 huruf

--- langkah 1: panjang kunci ---
IC teks acuan (bahasa Indonesia) : 0.0789
panjang 1: IC rata-rata 0.0457
panjang 2: IC rata-rata 0.0450
panjang 3: IC rata-rata 0.0456
panjang 4: IC rata-rata 0.0454
panjang 5: IC rata-rata 0.0874  <- tertinggi
panjang 6: IC rata-rata 0.0437
panjang 7: IC rata-rata 0.0418
panjang 8: IC rata-rata 0.0456

--- langkah 2: kunci per kolom ---
kunci tebakan : sandi
kunci asli    : sandi
hasil buka    : rapatkelompokdiadakanharikamissetelahkuliahseles`,

  proyek: [
    {
      nama: 'SertiChain: verifikasi sertifikat (Flask, SQLite, rantai sendiri)',
      isi: `Uji SertiChain dengan prinsip Kerckhoffs: anggap penyerang punya \`blockchain.py\` dan bisa menyunting \`chain.json\`. Apa yang masih rahasia? **Tidak ada.** SHA-256 adalah fungsi publik tanpa kunci, dan tingkat kesulitan proof of work tertulis di kode.

Akibatnya, penyerang yang mengganti data sertifikat bisa menghitung ulang hash sertifikat, lalu menambang ulang blok itu beserta semua blok sesudahnya. Dengan difficulty 3, setiap blok rata-rata hanya butuh 4.096 percobaan, jadi ini selesai dalam sekejap. SertiChain tetap berguna untuk menangkap perubahan yang ceroboh, dan mode demonya membuktikan itu. Tetapi untuk menjamin bahwa sertifikat **benar-benar dikeluarkan penerbitnya**, harus ada sesuatu yang rahasia: kunci privat penerbit yang menandatangani setiap sertifikat. Itu dibahas di topik tanda tangan digital.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengandalkan kerahasiaan algoritma sebagai pengaman.',
      kenapa: 'Program bisa dibongkar, kode bisa bocor, dan orang dalam tahu cara kerjanya. Begitu algoritmanya diketahui, tidak ada yang tersisa untuk diganti.',
      benar: 'Pakai algoritma publik yang sudah diuji luas, dan letakkan seluruh keamanan pada kunci yang bisa diganti.'
    },
    {
      salah: 'Menganggap ruang kunci yang besar berarti sandinya kuat.',
      kenapa: 'Vigenère dengan kunci 5 huruf punya hampir 12 juta kemungkinan kunci, tetapi dipecahkan per kolom tanpa mencoba satu pun kunci secara utuh.',
      benar: 'Nilai sandi dari serangan terbaik yang diketahui, bukan dari jumlah kunci.'
    },
    {
      salah: 'Memakai ulang kunci one-time pad atau aliran kunci.',
      kenapa: 'Dua teks sandi dengan kunci yang sama bisa di-XOR sehingga kuncinya hilang, menyisakan gabungan dua teks asli yang bisa dipecahkan dengan pola bahasa.',
      benar: 'Satu kunci aliran atau nonce hanya untuk satu pesan.'
    },
    {
      salah: 'Menyebut encoding seperti Base64 sebagai enkripsi.',
      kenapa: 'Base64 hanya mengubah bentuk data agar aman dikirim sebagai teks. Tidak ada kunci, sehingga siapa pun bisa membaliknya.',
      benar: 'Bedakan encoding (tanpa kunci), hash (satu arah), dan enkripsi (butuh kunci untuk dibuka).'
    },
    {
      salah: 'Menguji sandi hanya dengan mencoba membukanya secara manual.',
      kenapa: 'Tidak bisa membuka sandi sendiri tidak membuktikan apa pun. Penyerang punya waktu, alat, dan teknik yang lebih banyak.',
      benar: 'Tanyakan model serangan apa yang ditahan sandi itu, dan pakai konstruksi yang sudah punya analisis keamanan publik.'
    }
  ],

  analogi: `Bayangkan kamu dan temanmu menulis pesan rahasia di **buku catatan bersama** di kelas.

Kalian sepakat **menggeser setiap huruf tiga langkah**. Teman sekelas yang penasaran memperhatikan bahwa huruf "d" muncul di mana-mana. Ia tahu huruf yang paling sering di bahasa Indonesia adalah "a", jadi ia menebak geserannya tiga. Satu tebakan, semua pesan terbuka. Itulah **analisis frekuensi**.

Lalu kalian memakai **kata kunci** supaya geserannya berganti-ganti. Teman itu memperhatikan bahwa setiap huruf ke-5 punya pola yang sama. Ia memotong pesan menjadi lima barisan, dan setiap barisan kembali menjadi teka-teki geser tiga yang mudah. Itulah serangan pada **Vigenère**.

Akhirnya kalian sadar bahwa **cara menyandi pasti akan diketahui**. Ia ada di buku catatan, dan teman bisa mengintip saat kalian menulis. Yang bisa benar-benar dirahasiakan hanya kuncinya. Itulah **prinsip Kerckhoffs**.`,

  latihan: [
    'Enkripsi "informatika" dengan Caesar geser 7, lalu pecahkan sandi Caesar milik temanmu dengan analisis frekuensi.',
    'Jelaskan perbedaan confusion dan diffusion, dengan contoh dari Caesar.',
    'Pada contoh kode, kenapa IC untuk panjang 5 melonjak, sedangkan panjang lain tidak? Apa yang terjadi pada panjang 10?',
    'Urutkan empat model serangan dari yang paling lemah ke yang paling kuat, dan beri contoh nyata untuk masing-masing.',
    'Kenapa one-time pad aman secara sempurna tetapi jarang dipakai?',
    'Pilih satu sistem buatanmu dan nilai dengan prinsip Kerckhoffs: kalau kodenya bocor, apa yang masih melindunginya?'
  ],
  kunci: [
    {
      petunjuk: 'Geser maju 7 huruf. Untuk memecahkannya, tebak bahwa huruf tersering di sandinya adalah "a" yang digeser.',
      bahasa: 'python',
      kode: `from collections import Counter
def caesar(t, k): return "".join(chr((ord(c) - 97 + k) % 26 + 97) if c.isalpha() else c for c in t)
print(caesar("informatika", 7), "->", caesar(caesar("informatika", 7), -7))

sandi = caesar("besok kita kumpul di perpustakaan jam sembilan pagi bawa laptop dan catatan masing masing", 11)
print("\\nsandi teman:", sandi)
huruf = Counter(c for c in sandi if c.isalpha())
print("tersering  :", huruf.most_common(4))
puncak = huruf.most_common(1)[0][0]
k = (ord(puncak) - ord("a")) % 26
print(f"kalau '{puncak}' adalah 'a', geserannya {k}:")
print("            ", caesar(sandi, -k))`,
      keluaran: `pumvythaprh -> informatika

sandi teman: mpdzv vtel vfxafw ot apcafdelvlly ulx dpxmtwly alrt mlhl wlaeza oly nlelely xldtyr xldtyr
tersering  : [('l', 16), ('t', 6), ('a', 6), ('y', 6)]
kalau 'l' adalah 'a', geserannya 11:
             besok kita kumpul di perpustakaan jam sembilan pagi bawa laptop dan catatan masing masing`,
      catatan: `**"informatika" → \`pumvythaprh\`.**

**Kenapa menebak "a":** itu huruf tersering dalam bahasa Indonesia, sekitar seperlima dari semua huruf. Untuk bahasa Inggris, tebak "e".

**Kalau tebakan pertama gagal,** coba huruf tersering kedua sebagai "a", atau anggap puncaknya "n" atau "i". Pada pesan yang sangat pendek cara ini sering meleset. Tetapi untuk Caesar, mencoba 26 geseran satu per satu pun hanya butuh semenit.`
    },
    {
      petunjuk: 'Yang satu mengaburkan **kunci**. Yang lain menyebarkan pengaruh **satu huruf**. Punyakah Caesar salah satunya?',
      jawab: `- **Confusion:** hubungan antara kunci dan sandi dibuat rumit, sehingga melihat sandinya tidak memberi petunjuk tentang kuncinya
- **Diffusion:** satu huruf asli memengaruhi banyak bagian sandi

**Caesar tidak punya keduanya.**

- Tidak ada confusion: satu pasangan huruf asli dan sandi sudah cukup untuk mengetahui kuncinya. "a" menjadi "h", berarti kuncinya 7
- Tidak ada diffusion: mengubah satu huruf asli hanya mengubah satu huruf sandi, di tempat yang sama

**Bandingkan dengan AES:** mengubah satu bit masukan mengubah kira-kira separuh dari 128 bit keluarannya. SubBytes memberi confusion, sedangkan ShiftRows dan MixColumns memberi diffusion.`
    },
    {
      petunjuk: 'Setiap huruf kelima digeser dengan huruf kunci yang **sama**. Bagaimana dengan setiap huruf kesepuluh?',
      jawab: `Kuncinya "sandi", lima huruf. Kalau teksnya dipotong setiap lima huruf, setiap kolom digeser dengan **satu** huruf kunci. Setiap kolom itu Caesar biasa, dan Caesar tidak mengubah frekuensi, sehingga IC-nya kembali seperti bahasa asli.

Pada panjang lain, setiap kolom berisi campuran beberapa geseran, dan frekuensinya merata.`,
      bahasa: 'python',
      kode: `import random
from collections import Counter
random.seed(5)
KATA = "rapat kelompok diadakan hari kamis setelah kuliah selesai di ruang baca lantai dua jangan lupa membawa laptop dan catatan masing".split()
teks = "".join(random.choice(KATA) for _ in range(400))
KUNCI = "sandi"
sandi = [(ord(c) - 97 + ord(KUNCI[i % 5]) - 97) % 26 for i, c in enumerate(teks)]
def ic(x): return sum(v * (v - 1) for v in Counter(x).values()) / (len(x) * (len(x) - 1))
for p in (1, 3, 5, 7, 10, 15):
    print(f"panjang {p:>2}: IC {sum(ic(sandi[i::p]) for i in range(p)) / p:.3f}")`,
      keluaran: `panjang  1: IC 0.048
panjang  3: IC 0.048
panjang  5: IC 0.098
panjang  7: IC 0.048
panjang 10: IC 0.098
panjang 15: IC 0.096`,
      catatan: `**Pada panjang 10, IC-nya juga melonjak**, begitu pula 15. Setiap huruf kesepuluh tetap digeser dengan huruf kunci yang sama.

Karena itu yang dipilih adalah panjang **terkecil** yang melonjak. Kalau terlanjur memilih 10, kuncinya akan terbaca "sandisandi", dan kamu langsung tahu kesalahannya.`
    },
    {
      petunjuk: 'Urutkan dari yang hanya bisa mendengarkan sampai yang bisa meminta server membuka sandi.',
      jawab: `| Urutan | Model | Contoh nyata |
|---|---|---|
| 1 | Ciphertext-only | merekam lalu lintas Wi-Fi yang terenkripsi |
| 2 | Known-plaintext | setiap laporan cuaca dimulai dengan kata yang sama |
| 3 | Chosen-plaintext | mengisi nama di formulir, lalu melihat cookie terenkripsinya |
| 4 | Chosen-ciphertext | mengirim cookie yang diubah, lalu melihat apakah server menjawab 500 atau 403 |

**Model ketiga jauh lebih mudah terjadi daripada kedengarannya.** Setiap aplikasi web yang mengenkripsi masukan pengguna lalu mengembalikannya sudah memberi penyerang kemampuan itu.

**Untuk sandi modern:** ia harus tetap aman pada model keempat. Enkripsi terautentikasi seperti GCM memenuhinya, karena sandi yang diubah langsung ditolak tanpa penjelasan.`
    },
    {
      petunjuk: 'Berapa panjang kuncinya? Lalu, bagaimana mengirim kunci sepanjang itu dengan aman?',
      jawab: '**Kenapa sempurna:** untuk sandi mana pun, **setiap** pesan dengan panjang yang sama punya tepat satu kunci yang cocok. Penyerang yang mencoba semua kunci akan mendapat semua pesan yang mungkin, tanpa tahu mana yang benar.',
      bahasa: 'python',
      kode: `A = lambda t: [ord(c) - 65 for c in t]
sandi = "QXKTRW"
for tebakan in ("SERANG", "MUNDUR", "TUNGGU"):
    kunci = "".join(chr((s - p) % 26 + 65) for s, p in zip(A(sandi), A(tebakan)))
    print(f"sandi {sandi} dibuka dengan kunci {kunci} -> {tebakan}")`,
      keluaran: `sandi QXKTRW dibuka dengan kunci YTTTEQ -> SERANG
sandi QXKTRW dibuka dengan kunci EDXQXF -> MUNDUR
sandi QXKTRW dibuka dengan kunci XDXNLC -> TUNGGU`,
      catatan: `**Kenapa jarang dipakai:**

1. Kuncinya harus **sepanjang pesan**. Mengirim berkas 1 GB butuh kunci 1 GB yang dikirim lewat jalur aman. Kalau jalur aman itu ada, kirim saja berkasnya
2. **Tidak boleh dipakai dua kali.** Kalau dipakai dua kali, penyerang mendapat selisih kedua pesannya
3. Kuncinya harus benar-benar acak, bukan dari PRNG

Ia juga tidak melindungi dari perubahan. Penyerang yang tahu isi pesannya bisa menggantinya tanpa ketahuan.`
    },
    {
      petunjuk: 'Bayangkan repositorinya dibuka untuk umum hari ini. Apa yang harus kamu ganti sebelum besok?',
      jawab: `**Contoh, aplikasi catatan pesanan** (rekaan):

| Kalau kodenya bocor | Masih aman? |
|---|---|
| Kata sandi pengguna | ya, bcrypt tidak bergantung pada kerahasiaan kodenya |
| Token sesi | ya, dibuat dengan \`random_bytes\` |
| Alamat halaman admin \`/panel-rahasia-2025\` | **tidak**. Yang melindunginya hanya bahwa tidak ada yang tahu |
| Kunci API yang ditulis di dalam kode | **tidak** |

**Dua baris terakhir melanggar prinsip Kerckhoffs.** Perbaikannya: halaman admin harus memeriksa peran penggunanya, dan kunci API dipindahkan ke \`.env\` lalu **diganti**, karena yang lama sudah ada di riwayat Git.

**Ujian sederhananya:** kalau kamu takut menunjukkan kodenya kepada orang yang pintar, tulis kenapa. Setiap alasannya adalah satu hal yang harus diperbaiki.`
    }
  ]
});

TOPICS.push({
  id: 'kripto-acak',
  judul: 'Bilangan Acak, Entropi & Token',
  kategori: 'kriptografi',
  tag: ['CSPRNG', 'PRNG', 'entropi', 'benih', 'nonce', 'token sesi', 'secrets', 'random_int'],
  ringkas: 'Hampir semua kunci, token, dan nonce berasal dari pembangkit acak; kalau sumber acaknya bisa ditebak, algoritma sekuat apa pun di atasnya ikut runtuh.',

  fungsi: `**Memilih sumber acak yang benar untuk keperluan keamanan, dan mengukur apakah sebuah token cukup sulit ditebak.**

Terpakai di:

- **Token login dan reset kata sandi** — harus mustahil ditebak
- **Kunci enkripsi, IV, dan nonce** — semuanya dibangkitkan secara acak
- **Garam kata sandi** — acak per pengguna
- **Kode OTP dan undian** — keadilan dan keamanan bergantung pada keacakannya

Fungsi acak biasa di bahasa pemrograman dirancang untuk simulasi dan game, bukan keamanan. Memakai fungsi yang salah adalah salah satu kesalahan kriptografi paling umum.`,

  feynman: {
    inti: `Bayangkan **kocok kartu**. Kalau pengocoknya selalu memulai dari urutan yang sama dan mengocok dengan gerakan yang sama, orang yang tahu caranya bisa menebak kartu berikutnya. Pembangkit acak biasa (PRNG) seperti itu: hasilnya terlihat acak, tetapi seluruhnya ditentukan oleh **angka awal** yang disebut benih.

Kalau benihnya jam saat ini, penyerang tinggal mencoba semua detik dalam satu jam terakhir, cukup 3.600 tebakan. Pembangkit acak kriptografis (CSPRNG) mengambil benih dari **kekacauan fisik** di komputer, misalnya waktu interupsi perangkat keras, dan dirancang agar keluarannya tidak bisa ditebak walaupun sebagian keluaran sebelumnya diketahui.

**Entropi** adalah ukuran berapa banyak tebakan yang dibutuhkan, dalam bit. 128 bit berarti 2¹²⁸ kemungkinan, terlalu banyak untuk dicoba siapa pun.`,
    istilah: [
      { awam: 'pengocok kartu dengan gerakan tetap', teknis: 'PRNG (pseudo-random number generator)' },
      { awam: 'urutan kartu sebelum dikocok', teknis: 'benih (seed)' },
      { awam: 'pengocok yang tidak bisa ditiru', teknis: 'CSPRNG' },
      { awam: 'jumlah tebakan dalam pangkat dua', teknis: 'entropi (bit)' },
      { awam: 'angka sekali pakai', teknis: 'nonce' }
    ],
    uji: [
      'Kenapa token yang dibuat dari random.Random(waktu) bisa ditebak dalam hitungan detik?',
      'Berapa bit entropi token 100 karakter dari 62 huruf dan angka?',
      'Token sekuat apa pun tidak berguna dalam satu keadaan. Keadaan apa itu?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memeriksa fungsi pembuat token di sebuah aplikasi: sumber acaknya, entropinya, cara penyimpanannya, dan apakah server benar-benar memeriksanya.',
    alat: ['Kode backend proyekmu', 'Python 3', 'Postman atau curl'],
    langkah: [
      { judul: 'Temukan sumber acaknya',
        isi: `Cari fungsi pembuat token. Di PHP, \`random_int\` dan \`random_bytes\` memakai CSPRNG, sedangkan \`rand\`, \`mt_rand\`, dan \`uniqid\` tidak. Di Python, gunakan \`secrets\`, bukan \`random\`. Di JavaScript, gunakan \`crypto.getRandomValues\`, bukan \`Math.random\`.` },
      { judul: 'Hitung entropinya',
        isi: `Entropi ≈ panjang × log₂(jumlah karakter berbeda), dengan catatan setiap karakter dipilih secara seragam. Periksa juga apakah ada karakter yang muncul dua kali di himpunannya, karena itu membuat pilihannya tidak seragam. Targetkan minimal 128 bit.` },
      { judul: 'Periksa penyimpanannya',
        isi: `Kalau token disimpan apa adanya di basis data, siapa pun yang membaca tabel itu bisa memakai token pengguna lain. Simpan hash SHA-256 dari token, lalu bandingkan hash saat permintaan masuk.` },
      { judul: 'Periksa masa berlaku',
        isi: `Token tanpa kedaluwarsa tetap berlaku selamanya kalau bocor. Tambahkan kolom waktu dibuat atau kedaluwarsa, dan hapus token saat logout.` },
      { judul: 'Uji apakah server memeriksanya',
        isi: `Panggil endpoint yang seharusnya dilindungi **tanpa** header \`Authorization\`. Kalau tetap berhasil, token itu hanya hiasan.` }
    ],
    cek: [
      'Token dibangkitkan dengan CSPRNG',
      'Entropinya minimal 128 bit',
      'Yang disimpan di basis data adalah hash token, dengan masa berlaku',
      'Endpoint yang dilindungi menolak permintaan tanpa token yang sah'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — PRNG, CSPRNG, dan entropi',

  konsep: `
**PRNG dan CSPRNG**

| Aspek | PRNG biasa | CSPRNG |
|---|---|---|
| Contoh | Mersenne Twister (\`random\` Python, \`mt_rand\` PHP), \`Math.random\` | \`secrets\`, \`os.urandom\`, \`random_bytes\` / \`random_int\` PHP, \`crypto.getRandomValues\` |
| Benih | sering dari waktu atau angka tetap | dari kumpulan entropi sistem operasi |
| Bisa ditebak? | ya, dari benihnya atau dari cukup banyak keluaran sebelumnya | tidak, walaupun sebagian keluaran diketahui |
| Dipakai untuk | simulasi, game, pengacakan data uji | kunci, token, garam, nonce, OTP |

Mersenne Twister menyimpan keadaan internal 624 bilangan 32 bit. Siapa pun yang melihat 624 keluaran berurutan bisa membangun ulang keadaannya dan meramal semua keluaran berikutnya.

**Dari mana entropi berasal**

Sistem operasi mengumpulkan ketidakpastian dari peristiwa fisik, seperti waktu interupsi perangkat keras, dan dari instruksi acak di prosesor modern. Semua itu dicampur ke dalam CSPRNG milik kernel. Aplikasi cukup memintanya lewat API yang tersedia, dan tidak perlu mengumpulkan entropi sendiri.

**Menghitung entropi**

Kalau setiap karakter dipilih seragam dari k simbol, entropi per karakter = log₂(k). Contohnya, 62 simbol memberi sekitar 5,95 bit per karakter, sehingga 22 karakter sudah melewati 128 bit.

Kalau pilihannya tidak seragam, entropinya dihitung dengan rumus Shannon: H = −Σ p·log₂ p. Hasilnya selalu sedikit lebih kecil daripada log₂(k).

**Nonce dan IV**

- **IV untuk CBC** harus tidak bisa ditebak sebelumnya, jadi bangkitkan dengan CSPRNG.
- **Nonce untuk CTR dan GCM** wajib unik untuk setiap kunci, dan boleh berupa pencacah. Nonce GCM yang dipakai ulang dengan kunci yang sama membocorkan isi pesan sekaligus memungkinkan pemalsuan tag.

**Token sesi yang baik**

1. Dibangkitkan CSPRNG dengan entropi minimal 128 bit
2. Disimpan di server dalam bentuk hash
3. Punya masa berlaku dan dicabut saat logout
4. Dikirim hanya lewat HTTPS
5. **Diperiksa di setiap permintaan yang dilindungi**
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# ENTROPI SHANNON untuk satu karakter
#   H = - jumlah( p(c) * log2 p(c) )   untuk setiap simbol c
#   seragam dengan k simbol -> H = log2(k)
#
# ENTROPI TOKEN = H * panjang
#
# SALAH                                BENAR
#   import random                      import secrets
#   random.seed(time.time())           secrets.token_urlsafe(32)
#   random.choice(...)                 secrets.choice(...)
#
#   PHP: rand(), mt_rand(), uniqid()   PHP: random_int(), random_bytes()
`,
      penjelasan: `
Bagian pertama contoh kode menganalisis himpunan karakter dari fungsi \`randomString()\` sebuah backend praktikum. String itu panjangnya 66 karakter, tetapi hanya 62 yang berbeda, karena di tengah angka tertulis \`dssd\`. Akibatnya, huruf "d" dan "s" masing-masing tiga kali lebih mungkin muncul daripada huruf lain. Entropinya turun dari 5,954 ke 5,900 bit per karakter. Untuk token 100 karakter, hasilnya masih 590 bit, jauh di atas target 128 bit. Jadi salah ketik ini tidak berbahaya, tetapi tetap layak dirapikan.

Bagian kedua memperlihatkan kesalahan yang **benar-benar** berbahaya. Token 32 karakter dibuat dengan \`random.Random\` yang diberi benih waktu login. Kalau dihitung dari himpunan karakternya, entropi token itu terlihat sangat besar. Tetapi keacakan sebenarnya hanya sebesar ruang benihnya: penyerang yang tahu kira-kira jam login cukup mencoba 3.601 benih, yaitu satu jam ke belakang, dan menemukan token yang sama persis.

Bagian ketiga memakai \`secrets\`. Tidak ada benih yang bisa ditebak dari luar, dan 32 byte acak memberi 256 bit.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Token acak: sumber acak dan entropi
# ============================================
import math
import random
import secrets
from collections import Counter

# --------------------------------------------
# 1. Himpunan karakter dari fungsi randomString()
#    di sebuah backend praktikum (disalin apa adanya)
# --------------------------------------------
KARAKTER = "012345678dssd9abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
PANJANG = 100

hit = Counter(KARAKTER)
n = len(KARAKTER)
unik = len(hit)
entropi = -sum((k / n) * math.log2(k / n) for k in hit.values())

print("--- 1. himpunan karakter ---")
print(f"panjang string   : {n} karakter, {unik} berbeda")
print(f"muncul lebih dari sekali: {dict((c, k) for c, k in hit.items() if k > 1)}")
print(f"peluang 'd'      : {hit['d']}/{n} = {hit['d'] / n:.4f}")
print(f"peluang 'a'      : {hit['a']}/{n} = {hit['a'] / n:.4f}")
print(f"entropi/karakter : {entropi:.3f} bit (ideal {math.log2(unik):.3f} bit)")
print(f"entropi token    : {entropi * PANJANG:.0f} bit untuk {PANJANG} karakter")
print("target umum      : 128 bit -> masih jauh terlampaui")
print()

# --------------------------------------------
# 2. Yang jauh lebih berbahaya: sumber acak yang
#    bisa ditebak. random.Random diberi benih waktu.
# --------------------------------------------
def token_lemah(benih, panjang=32):
    r = random.Random(benih)
    return "".join(r.choice(KARAKTER) for _ in range(panjang))


WAKTU_LOGIN = 1766300000            # detik Unix, REKAAN
bocor = token_lemah(WAKTU_LOGIN)    # token korban
print("--- 2. token dari random.Random(waktu) ---")
print("token korban (potongan) :", bocor[:16] + "...")
coba = 0
for t in range(WAKTU_LOGIN - 3600, WAKTU_LOGIN + 1):   # tebak dalam satu jam
    coba += 1
    if token_lemah(t) == bocor:
        print(f"ditemukan setelah {coba} tebakan: benih = {t}")
        break
print()

# --------------------------------------------
# 3. Cara yang benar: modul secrets (CSPRNG OS)
# --------------------------------------------
t = secrets.token_urlsafe(32)
print("--- 3. secrets.token_urlsafe(32) ---")
print(f"panjang token : {len(t)} karakter")
print(f"entropi       : {32 * 8} bit dari CSPRNG sistem operasi")
print("benih         : tidak ada yang bisa ditebak dari luar")`
  },

  output: `--- 1. himpunan karakter ---
panjang string   : 66 karakter, 62 berbeda
muncul lebih dari sekali: {'d': 3, 's': 3}
peluang 'd'      : 3/66 = 0.0455
peluang 'a'      : 1/66 = 0.0152
entropi/karakter : 5.900 bit (ideal 5.954 bit)
entropi token    : 590 bit untuk 100 karakter
target umum      : 128 bit -> masih jauh terlampaui

--- 2. token dari random.Random(waktu) ---
token korban (potongan) : 7JTuwDhlX7T4uScU...
ditemukan setelah 3601 tebakan: benih = 1766300000

--- 3. secrets.token_urlsafe(32) ---
panjang token : 43 karakter
entropi       : 256 bit dari CSPRNG sistem operasi
benih         : tidak ada yang bisa ditebak dari luar`,

  proyek: [
    {
      nama: 'toko-api: backend CodeIgniter 4 (Praktikum Pemrograman Mobile, POST UTS)',
      isi: `Fungsi \`randomString()\` di \`LoginController\` sudah memilih sumber acak yang benar: \`random_int()\`, yang di PHP memakai CSPRNG sistem operasi. Token 100 karakternya punya sekitar 590 bit entropi. Salah ketik \`dssd\` di himpunan karakternya hanya mengurangi entropi sedikit, seperti dihitung di contoh kode.

Masalah sebenarnya ada di tempat lain, dan tidak ada hubungannya dengan matematika keacakan:

- **Token tidak pernah diperiksa.** Aplikasi Flutter mengirim header \`Authorization\` berisi \`Bearer\` dan tokennya, tetapi \`Routes.php\` tidak memasang filter apa pun pada grup \`produk\`, folder \`Filters\` kosong, dan tidak ada controller yang membaca header itu. Artinya, menambah, mengubah, dan menghapus produk bisa dilakukan tanpa login.
- **Token disimpan apa adanya** di kolom \`auth_key\` tabel \`member_token\`, dan tidak ada masa berlaku yang diperiksa. Siapa pun yang bisa membaca tabel itu bisa memakai token semua pengguna, dan token yang bocor berlaku selamanya.
- Pesan login membedakan "Email tidak ditemukan" dan "Password tidak valid". Ini memudahkan penyerang mengetahui email mana yang terdaftar.

Pelajarannya: keacakan yang kuat hanyalah satu syarat. Token juga harus disimpan dengan aman, punya masa berlaku, dan **benar-benar diperiksa** di setiap endpoint yang dilindungi. Untuk praktikum yang tujuannya belajar REST API, hal ini wajar terlewat. Untuk aplikasi sungguhan, filter autentikasi adalah langkah pertama.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membuat token atau kata sandi sementara dengan random, Math.random, rand, atau mt_rand.',
      kenapa: 'Pembangkit itu bukan CSPRNG. Keluarannya bisa diramal dari benihnya atau dari sejumlah keluaran sebelumnya.',
      benar: 'Pakai secrets di Python, random_bytes atau random_int di PHP, dan crypto.getRandomValues di JavaScript.'
    },
    {
      salah: 'Memberi benih waktu saat ini pada pembangkit acak.',
      kenapa: 'Waktu mudah diperkirakan. Satu jam hanya 3.600 detik, jadi ruang benihnya sangat kecil.',
      benar: 'Jangan menyetel benih sendiri untuk keperluan keamanan. CSPRNG sistem operasi sudah mengurusnya.'
    },
    {
      salah: 'Menghitung entropi dari panjang token saja.',
      kenapa: 'Kalau token dibuat dari benih yang kecil, keacakannya hanya sebesar ruang benih itu, berapa pun panjang tokennya.',
      benar: 'Hitung entropi dari sumber acak sebenarnya, dan pastikan sumbernya CSPRNG.'
    },
    {
      salah: 'Menyimpan token sesi apa adanya di basis data.',
      kenapa: 'Kebocoran basis data langsung memberi penyerang token aktif semua pengguna.',
      benar: 'Simpan hash SHA-256 dari token. Karena token sudah berentropi tinggi, hash cepat sudah cukup dan tidak perlu bcrypt.'
    },
    {
      salah: 'Membuat token tetapi tidak memeriksanya di server.',
      kenapa: 'Klien yang mengirim token tidak berarti server memeriksanya. Penyerang cukup memanggil API langsung tanpa token.',
      benar: 'Pasang filter atau middleware autentikasi pada semua rute yang dilindungi, lalu uji tanpa token.'
    }
  ],

  analogi: `Bayangkan **nomor antrean** di loket kampus.

Kalau nomornya dicetak berurutan, orang bisa menebak nomor berikutnya. Kalau mesinnya "mengacak" dengan rumus yang selalu dimulai dari jam buka loket, orang yang tahu rumusnya dan jam bukanya bisa mencetak nomor yang sama. Itulah **PRNG dengan benih waktu**.

Mesin yang baik mengambil keacakan dari hal yang tidak bisa diamati dari luar, seperti getaran kecil di dalam mesinnya sendiri. Itulah **CSPRNG**.

Tetapi nomor antrean yang mustahil ditebak pun tidak berguna kalau **petugas loket tidak pernah memeriksanya**, dan siapa pun yang maju langsung dilayani. Itulah token yang dibuat dengan benar tetapi tidak pernah diperiksa server.`,

  latihan: [
    'Bedakan PRNG dan CSPRNG, beserta dua contoh fungsi masing-masing di Python, PHP, dan JavaScript.',
    'Hitung entropi token 16 karakter heksadesimal. Apakah cukup untuk token reset kata sandi?',
    'Pada contoh kode, kenapa token dari random.Random(waktu) bisa ditemukan walaupun panjangnya 32 karakter?',
    'Kenapa token sesi cukup di-hash dengan SHA-256, sedangkan kata sandi harus dengan bcrypt atau Argon2?',
    'Bedakan syarat IV untuk CBC dengan syarat nonce untuk GCM.',
    'Periksa pembuat token di salah satu proyekmu: sumber acak, entropi, penyimpanan, masa berlaku, dan apakah server memeriksanya.'
  ],
  kunci: [
    {
      petunjuk: 'Yang satu dibuat untuk cepat dan merata. Yang lain dibuat supaya tidak bisa ditebak.',
      jawab: `| | PRNG | CSPRNG |
|---|---|---|
| **Python** | \`random.random()\`, \`random.choice()\` | \`secrets.token_hex()\`, \`os.urandom()\` |
| **PHP** | \`rand()\`, \`mt_rand()\` | \`random_bytes()\`, \`random_int()\` |
| **JavaScript** | \`Math.random()\`, dan pustaka yang memakainya | \`crypto.getRandomValues()\`, \`crypto.randomUUID()\` |
| Bisa ditebak? | ya, dari benih atau keluarannya | tidak |
| Untuk | simulasi, permainan, data uji | token, kunci, garam, OTP |

**Yang sering keliru di PHP:** \`uniqid()\` terlihat acak, padahal isinya waktu sekarang dalam mikrodetik.

**Kapan PRNG justru lebih baik:** percobaan yang harus bisa diulang. \`random.seed(42)\` memberi hasil yang sama setiap kali, dan itu mustahil dengan \`secrets\`.`
    },
    {
      petunjuk: 'Satu karakter heksadesimal punya 16 kemungkinan, atau 4 bit.',
      jawab: '16 × 4 = **64 bit**.',
      bahasa: 'python',
      kode: `from math import log2
for nama, k, n in (("16 heksadesimal", 16, 16), ("32 heksadesimal", 16, 32), ("6 angka (OTP)", 10, 6), ("22 huruf dan angka", 62, 22)):
    bit = n * log2(k)
    detik = 2 ** (bit - 1) / 1000                       # server menerima 1.000 tebakan per detik
    lama = f"{detik / 60:.0f} menit" if detik < 86400 else f"{detik / 86400 / 365:.0e} tahun"
    print(f"{nama:<19}{bit:6.1f} bit, rata-rata ditebak setelah {lama}")`,
      keluaran: `16 heksadesimal      64.0 bit, rata-rata ditebak setelah 3e+08 tahun
32 heksadesimal     128.0 bit, rata-rata ditebak setelah 5e+27 tahun
6 angka (OTP)        19.9 bit, rata-rata ditebak setelah 8 menit
22 huruf dan angka  131.0 bit, rata-rata ditebak setelah 4e+28 tahun`,
      catatan: `**Cukup untuk token reset?** Kalau ditebak lewat server, praktis tidak mungkin ketemu, apalagi tokennya hanya berlaku satu jam. Tetapi patokan yang umum dipakai adalah **128 bit**, jadi lebih baik 32 karakter heksadesimal. Biayanya hanya 16 karakter lagi.

**64 bit itu dengan syarat sumbernya CSPRNG.** Kalau dari \`md5(time())\`, panjangnya 32 karakter, dan entropinya hanya beberapa belas bit.

Baris OTP menunjukkan kenapa kode enam angka **harus** dibatasi jumlah percobaannya.`
    },
    {
      petunjuk: 'Berapa banyak **benih** yang mungkin, bukan berapa banyak token yang mungkin?',
      jawab: `Karena yang ditebak bukan tokennya, melainkan **benihnya**. Benihnya waktu dalam detik. Kalau penyerang tahu tokennya dibuat dalam beberapa jam terakhir, kemungkinannya hanya beberapa ribu.

Untuk setiap calon benih, ia menjalankan fungsi yang sama lalu membandingkan hasilnya.`,
      bahasa: 'python',
      kode: `import random
from math import log2
def token(benih, n):
    r = random.Random(benih)
    return "".join(r.choice("abcdefghijklmnopqrstuvwxyz0123456789") for _ in range(n))
sekarang = 1766303600
for n in (32, 200):
    korban = token(1766301234, n)
    coba = next(i for i in range(7200) if token(sekarang - i, n) == korban)
    print(f"token {n:>3} karakter: ditemukan setelah {coba + 1} tebakan")
print(f"entropi sebenarnya, kalau dibuat dalam 2 jam terakhir: {log2(7200):.1f} bit")`,
      keluaran: `token  32 karakter: ditemukan setelah 2367 tebakan
token 200 karakter: ditemukan setelah 2367 tebakan
entropi sebenarnya, kalau dibuat dalam 2 jam terakhir: 12.8 bit`,
      catatan: '**Memanjangkan token tidak menolong.** 200 karakter ditemukan dengan jumlah tebakan yang persis sama. Panjang keluaran tidak pernah bisa menambah entropi yang tidak ada di benihnya.'
    },
    {
      petunjuk: 'Bisakah penyerang menebak **isinya**? Bandingkan kata sandi manusia dengan 256 bit acak.',
      jawab: `**Token sesi** dibuat dari CSPRNG dengan minimal 128 bit. Penyerang yang mencuri tabel hash-nya harus menebak dari 2¹²⁸ kemungkinan. Hash secepat apa pun tidak menolongnya.

**Kata sandi** dibuat manusia. Banyak yang ada di daftar beberapa juta kata sandi paling umum. Dengan SHA-256, sebuah GPU mencoba seluruh daftar itu dalam waktu kurang dari sedetik. Yang bisa dilakukan hanyalah membuat setiap tebakannya mahal.

| | Token | Kata sandi |
|---|---|---|
| Entropi | tinggi, pasti | rendah, tidak pasti |
| Diperiksa | di **setiap** permintaan | hanya saat masuk |
| Hash yang cocok | SHA-256 | bcrypt, Argon2 |

Baris kedua adalah alasan kedua. Kalau token diperiksa dengan bcrypt, setiap permintaan ditambah sekitar 100 milidetik.`
    },
    {
      petunjuk: 'Yang satu harus **tidak tertebak**. Yang lain cukup **tidak pernah berulang**.',
      jawab: `- **IV untuk CBC:** harus tidak bisa ditebak sebelumnya. Buat dengan CSPRNG
- **Nonce untuk GCM:** harus **unik** untuk setiap kunci. Boleh berupa pencacah 1, 2, 3, …

**Kenapa CBC butuh yang tidak tertebak:** kalau penyerang tahu IV berikutnya, ia bisa menyusun masukan yang, setelah di-XOR dengan IV itu, membuktikan tebakannya tentang pesan sebelumnya. Serangan BEAST pada TLS 1.0 memakai kelemahan ini.

**Kenapa pencacah malah lebih aman untuk GCM:** nonce-nya hanya 96 bit. Kalau dibuat acak, ada peluang kecil berulang setelah miliaran pesan. Pencacah tidak pernah berulang, selama nilainya tidak kembali ke nol setelah server dinyalakan ulang.

**Akibat pelanggarannya berbeda berat.** IV CBC yang berulang membocorkan bahwa awal dua pesannya sama. Nonce GCM yang berulang membocorkan isinya **dan** memungkinkan pemalsuan.`
    },
    {
      petunjuk: 'Cari baris yang membuat tokennya. Lalu jawab lima pertanyaan, dan yang kelima paling sering gagal.',
      jawab: `**Contoh hasil pemeriksaan** (rekaan):

| Pertanyaan | Temuan | Penilaian |
|---|---|---|
| Sumber acaknya | \`Str::random(60)\` di Laravel, memakai \`random_bytes\` | baik |
| Entropinya | 60 × log₂(62) ≈ 357 bit | jauh di atas 128 |
| Penyimpanannya | disimpan apa adanya di tabel | **perbaiki**: simpan SHA-256-nya |
| Masa berlakunya | tidak ada | **perbaiki**: 7 hari, dan dihapus saat keluar |
| Server memeriksanya? | 11 dari 12 rute | **perbaiki**: \`GET /laporan\` lupa diberi middleware |

**Cara menemukan baris terakhir:** panggil setiap alamat **tanpa** token, dan lihat mana yang tetap menjawab 200. Token 357 bit tidak ada artinya di alamat yang tidak menanyakannya.

**Cara menemukan sumber acaknya:** cari \`rand(\`, \`mt_rand\`, \`uniqid\`, \`time()\`, dan \`Math.random\` di seluruh proyek.`
    }
  ]
});

TOPICS.push({
  id: 'kripto-simetris',
  judul: 'Sandi Blok, Mode Operasi & Enkripsi Terautentikasi',
  kategori: 'kriptografi',
  tag: ['AES', 'sandi blok', 'Feistel', 'ECB', 'CBC', 'CTR', 'GCM', 'AEAD', 'encrypt-then-MAC', 'IV', 'nonce'],
  ringkas: 'AES hanya mengenkripsi satu blok 16 byte; cara blok-blok itu dirangkai menentukan apakah pola bocor, apakah data bisa diubah diam-diam, dan apakah nonce boleh dipakai ulang.',

  fungsi: `**Memilih mode operasi yang benar, dan memahami kenapa enkripsi saja tidak cukup tanpa autentikasi.**

Terpakai di:

- **Enkripsi data di basis data atau berkas** — kolom sensitif, cadangan, dokumen
- **Cookie dan token terenkripsi** — kerangka web seperti Laravel mengenkripsi cookie secara bawaan
- **Protokol jaringan** — TLS 1.3 hanya mengizinkan mode AEAD seperti AES-GCM dan ChaCha20-Poly1305
- **Membaca konfigurasi** — tahu arti \`AES-256-CBC\` atau \`AES-256-GCM\` di sebuah berkas konfigurasi

Kesalahan di lapangan jarang berasal dari AES-nya. Yang sering terjadi adalah ECB yang membocorkan pola, IV yang bisa ditebak, nonce yang dipakai ulang, dan teks sandi tanpa MAC yang bisa diubah diam-diam.`,

  feynman: {
    inti: `Sandi blok seperti **mesin pengunci kotak** yang hanya menerima kotak berukuran tetap. Pesan panjang harus dipotong menjadi banyak kotak. Pertanyaannya: bagaimana kotak-kotak itu dirangkai?

- **ECB**: setiap kotak dikunci sendiri-sendiri. Dua kotak berisi sama menghasilkan gembok yang sama, jadi orang bisa melihat bagian mana yang berulang.
- **CBC**: isi kotak dicampur dulu dengan gembok kotak sebelumnya, sehingga isi yang sama menghasilkan gembok berbeda.
- **CTR**: mesin membuat "kertas acak" dari nomor urut, lalu kertas itu ditumpuk ke pesan. Kalau nomor urutnya dipakai dua kali, dua pesan memakai kertas yang sama.

Satu hal lagi: mengunci tidak sama dengan **menyegel**. Tanpa segel (MAC), orang bisa mengubah isi kotak tanpa membukanya, dan penerima tidak tahu.`,
    istilah: [
      { awam: 'mesin pengunci kotak ukuran tetap', teknis: 'sandi blok (AES, 16 byte per blok)' },
      { awam: 'cara merangkai kotak', teknis: 'mode operasi (ECB, CBC, CTR, GCM)' },
      { awam: 'kotak pembuka di awal rangkaian', teknis: 'IV (initialization vector)' },
      { awam: 'nomor urut sekali pakai', teknis: 'nonce' },
      { awam: 'segel anti-buka', teknis: 'MAC / tag autentikasi (AEAD)' }
    ],
    uji: [
      'Kenapa ECB membocorkan pola walaupun AES-nya kuat?',
      'Bagaimana penyerang bisa mengubah isi pesan CBC tanpa tahu kuncinya?',
      'Apa yang terjadi kalau nonce CTR atau GCM dipakai dua kali dengan kunci yang sama?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengenkripsi data dengan mode AEAD yang benar, dan mengenali kesalahan ECB, IV, nonce, serta MAC di kode orang lain.',
    alat: ['Python 3 dengan pustaka cryptography (pip install cryptography)', 'Kode proyek yang memakai enkripsi'],
    langkah: [
      { judul: 'Pakai AEAD dari pustaka',
        isi: `Di Python: \`from cryptography.hazmat.primitives.ciphers.aead import AESGCM\`. Kuncinya \`AESGCM.generate_key(bit_length=256)\`, nonce-nya 12 byte dari \`os.urandom(12)\`, lalu \`AESGCM(kunci).encrypt(nonce, data, data_tambahan)\`.` },
      { judul: 'Simpan nonce bersama teks sandi',
        isi: `Nonce tidak rahasia. Simpan di depan teks sandi agar bisa dipakai saat dekripsi. Yang wajib adalah nonce tidak pernah berulang untuk kunci yang sama.` },
      { judul: 'Ikat konteks dengan data tambahan',
        isi: `Masukkan ID pengguna atau nama kolom sebagai data tambahan (AAD). Teks sandi milik pengguna A lalu tidak bisa dipindahkan ke baris pengguna B, karena tag-nya tidak akan cocok.` },
      { judul: 'Uji perusakan',
        isi: `Ubah satu byte teks sandi, lalu coba dekripsi. Pustaka AEAD harus menolak dengan error, bukan mengembalikan data yang rusak.` },
      { judul: 'Audit kode lama',
        isi: `Cari \`MODE_ECB\`, IV berupa konstanta, nonce dari pencacah yang bisa ter-reset, dan dekripsi CBC tanpa pemeriksaan MAC.` }
    ],
    cek: [
      'Enkripsi memakai mode AEAD (GCM atau ChaCha20-Poly1305)',
      'Nonce unik untuk setiap enkripsi dan tersimpan bersama teks sandi',
      'Teks sandi yang diubah satu byte ditolak',
      'Tidak ada ECB atau IV konstan di kode'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — satu blok, banyak blok, dan segel',

  konsep: `
**Sandi blok**

Sandi blok adalah fungsi berkunci yang memetakan satu blok berukuran tetap ke blok lain berukuran sama, dan bisa dibalik dengan kunci yang sama. AES (FIPS 197) memakai blok 128 bit dengan kunci 128, 192, atau 256 bit.

Ada dua bentuk dasar. **Jaringan Feistel**, dipakai DES, membagi blok menjadi dua bagian dan setiap putaran mencampur satu bagian dengan fungsi dari bagian lain. Bentuk ini selalu bisa dibalik walaupun fungsi putarannya tidak bisa dibalik. **Jaringan substitusi-permutasi**, dipakai AES, mengganti byte lewat tabel lalu mengacak posisinya, berulang 10 sampai 14 putaran.

**Mode operasi (NIST SP 800-38A dan 38D)**

| Mode | Cara kerja | Syarat | Masalah utama |
|---|---|---|---|
| ECB | setiap blok dienkripsi sendiri | — | blok sama, sandi sama; pola bocor |
| CBC | blok di-XOR dengan sandi blok sebelumnya, lalu dienkripsi | IV acak dan tidak bisa ditebak | tanpa MAC bisa diubah; rentan padding oracle |
| CTR | AES(nonce + pencacah) menjadi aliran kunci yang di-XOR ke data | nonce + pencacah tidak boleh berulang | tanpa MAC bisa diubah; nonce ulang membocorkan isi |
| GCM | CTR ditambah tag autentikasi | nonce 96 bit unik per kunci | nonce ulang membocorkan isi sekaligus memungkinkan pemalsuan |

**Enkripsi tidak menjamin integritas**

Di CTR, membalik satu bit teks sandi membalik bit yang sama di teks asli. Di CBC, mengubah satu byte IV mengubah byte yang sama di blok pertama teks asli. Penyerang bisa mengubah "nilai=C" menjadi "nilai=A" kalau ia tahu posisinya, tanpa pernah tahu kuncinya.

**Tiga cara menambah autentikasi**

- **Encrypt-then-MAC**: enkripsi dulu, lalu hitung MAC atas IV dan teks sandi. Penerima memeriksa MAC **sebelum** mendekripsi. Ini urutan yang dianjurkan.
- **MAC-then-encrypt** dan **encrypt-and-MAC**: urutan lain yang secara historis menimbulkan celah, misalnya di versi lama TLS dan SSH.
- **AEAD**: mode yang menggabungkan keduanya, seperti GCM dan ChaCha20-Poly1305. Ini pilihan paling aman karena sulit dipakai salah.

**Padding**

CBC butuh data yang panjangnya kelipatan blok, sehingga dipakai padding seperti PKCS#7. Server yang memberi jawaban berbeda untuk "padding salah" dan "MAC salah" bisa dimanfaatkan untuk membuka teks sandi byte demi byte. Serangan ini disebut **padding oracle**. Memeriksa MAC sebelum menyentuh padding menutup celah ini.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# ECB : c[i] = E(k, p[i])
# CBC : c[i] = E(k, p[i] XOR c[i-1]),  c[-1] = IV
#       p[i] = D(k, c[i]) XOR c[i-1]
#       -> ubah IV di posisi j = ubah p[0] di posisi j
# CTR : c[i] = p[i] XOR E(k, nonce || i)
#       nonce sama untuk dua pesan:
#       c1 XOR c2 = p1 XOR p2  -> kunci hilang dari persamaan
#
# ENCRYPT-THEN-MAC
#   c   = Enkripsi(k_enc, iv, p)
#   tag = HMAC(k_mac, iv || c)
#   terima: periksa tag dulu (compare_digest), baru dekripsi
`,
      penjelasan: `
Contoh kode memakai **sandi blok mainan**: jaringan Feistel empat putaran dengan HMAC-SHA256 sebagai fungsi putaran. Secara teori bentuk seperti ini (konstruksi Luby–Rackoff) sudah layak sebagai sandi blok, tetapi tetap jangan dipakai di aplikasi. Gunanya di sini hanya agar setiap mode bisa ditulis tanpa pustaka tambahan.

1. **ECB**: blok 0 dan blok 2 berisi teks yang sama, dan sandinya juga sama persis. Penyerang tidak tahu isinya, tetapi tahu dua bagian itu berulang.
2. **CBC**: blok yang sama menghasilkan sandi berbeda. Tetapi dengan mengubah satu byte IV sebesar \`ord("C") ^ ord("A")\`, hasil dekripsi berubah dari "nilai=C" menjadi "nilai=A". Kuncinya tidak pernah disentuh.
3. **Encrypt-then-MAC**: tag yang dihitung atas IV dan teks sandi tidak cocok lagi setelah IV diubah, sehingga pesan ditolak sebelum didekripsi.
4. **CTR dengan nonce yang dipakai ulang**: penyerang yang mengetahui satu pesan bisa membuka pesan lain yang memakai nonce sama, cukup dengan XOR.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Sandi blok mainan dan tiga mode operasi
# Sandi bloknya jaringan Feistel 4 putaran dengan
# HMAC-SHA256 sebagai fungsi putaran. Untuk BELAJAR
# saja; di aplikasi pakai AES dari pustaka resmi.
# ============================================
import hashlib
import hmac

BLOK = 16


def f(kunci, putaran, setengah):
    return hmac.new(kunci + bytes([putaran]), setengah, hashlib.sha256).digest()[:8]


def xor(a, b):
    return bytes(x ^ y for x, y in zip(a, b))


def enkripsi_blok(kunci, b):
    L, R = b[:8], b[8:]
    for i in range(4):
        L, R = R, xor(L, f(kunci, i, R))
    return L + R


def dekripsi_blok(kunci, b):
    L, R = b[:8], b[8:]
    for i in reversed(range(4)):
        L, R = xor(R, f(kunci, i, L)), L
    return L + R


def potong(data):
    return [data[i:i + BLOK] for i in range(0, len(data), BLOK)]


KUNCI = b"kunci-rahasia-32-byte-untuk-demo"
IV = bytes(range(16))                       # REKAAN; di dunia nyata harus acak
teks = (b"nilai=C;nim=0001" b"nilai=C;nim=0002" b"nilai=C;nim=0001")

# --------------------------------------------
# 1. ECB: setiap blok dienkripsi sendiri-sendiri
# --------------------------------------------
ecb = [enkripsi_blok(KUNCI, b) for b in potong(teks)]
print("--- 1. ECB ---")
for i, c in enumerate(ecb):
    print(f"blok {i}: {c.hex()[:20]}...")
print("blok 0 sama dengan blok 2?", ecb[0] == ecb[2], "-> pola teks asli bocor")
print()

# --------------------------------------------
# 2. CBC: setiap blok dicampur dulu dengan blok
#    sandi sebelumnya
# --------------------------------------------
def cbc_enkripsi(kunci, iv, data):
    hasil, sebelum = [], iv
    for b in potong(data):
        c = enkripsi_blok(kunci, xor(b, sebelum))
        hasil.append(c)
        sebelum = c
    return hasil


def cbc_dekripsi(kunci, iv, blok):
    hasil, sebelum = b"", iv
    for c in blok:
        hasil += xor(dekripsi_blok(kunci, c), sebelum)
        sebelum = c
    return hasil


cbc = cbc_enkripsi(KUNCI, IV, teks)
print("--- 2. CBC ---")
print("blok 0 sama dengan blok 2?", cbc[0] == cbc[2])
# Penyerang tanpa kunci mengubah satu byte IV
iv_palsu = bytearray(IV)
iv_palsu[6] ^= ord("C") ^ ord("A")
print("dibuka dengan IV asli :", cbc_dekripsi(KUNCI, IV, cbc)[:16])
print("dibuka dengan IV palsu:", cbc_dekripsi(KUNCI, bytes(iv_palsu), cbc)[:16])
print("-> nilai berubah tanpa ada yang tahu kuncinya")
print()

# --------------------------------------------
# 3. Encrypt-then-MAC menangkap perubahan itu
# --------------------------------------------
KUNCI_MAC = b"kunci-mac-terpisah"


def tag(iv, blok):
    return hmac.new(KUNCI_MAC, iv + b"".join(blok), hashlib.sha256).digest()


t = tag(IV, cbc)
print("--- 3. encrypt-then-MAC ---")
print("tag cocok untuk IV asli :", hmac.compare_digest(t, tag(IV, cbc)))
print("tag cocok untuk IV palsu:", hmac.compare_digest(t, tag(bytes(iv_palsu), cbc)))
print()

# --------------------------------------------
# 4. CTR dengan nonce yang dipakai ulang
# --------------------------------------------
def ctr(kunci, nonce, data):
    aliran = b"".join(enkripsi_blok(kunci, nonce + i.to_bytes(8, "big"))
                      for i in range(len(potong(data))))
    return xor(data, aliran)


NONCE = b"nonce-01"
p1 = b"transfer ke rekening A sebesar 50"
p2 = b"jadwal rapat pindah ke hari Jumat"
c1, c2 = ctr(KUNCI, NONCE, p1), ctr(KUNCI, NONCE, p2)
print("--- 4. CTR, nonce dipakai dua kali ---")
print("penyerang tahu p1, lalu menghitung c1 xor c2 xor p1:")
print(xor(xor(c1, c2), p1))`
  },

  output: `--- 1. ECB ---
blok 0: 34d105fc01d9a1d12c54...
blok 1: 8f144d3ed2be3bcf9e20...
blok 2: 34d105fc01d9a1d12c54...
blok 0 sama dengan blok 2? True -> pola teks asli bocor

--- 2. CBC ---
blok 0 sama dengan blok 2? False
dibuka dengan IV asli : b'nilai=C;nim=0001'
dibuka dengan IV palsu: b'nilai=A;nim=0001'
-> nilai berubah tanpa ada yang tahu kuncinya

--- 3. encrypt-then-MAC ---
tag cocok untuk IV asli : True
tag cocok untuk IV palsu: False

--- 4. CTR, nonce dipakai dua kali ---
penyerang tahu p1, lalu menghitung c1 xor c2 xor p1:
b'jadwal rapat pindah ke hari Jumat'`,

  proyek: [
    {
      nama: 'Sistem Informasi Laundry (proyek MPI kelompok)',
      isi: `\`config/app.php\` aplikasi laundry, yang dibangun dengan Laravel 13, berisi \`'cipher' => 'AES-256-CBC'\` dengan kunci dari \`APP_KEY\`. Laravel memakai pengaturan ini antara lain untuk mengenkripsi cookie lewat middleware bawaannya. Karena modenya CBC, Laravel tidak berhenti di enkripsi. Setiap nilai terenkripsi membawa IV acak dan MAC HMAC-SHA256, dan MAC itu diperiksa sebelum dekripsi. Itulah pola encrypt-then-MAC di contoh kode.

Dua hal lain di konfigurasi yang sama layak dipahami:

- \`previous_keys\` memungkinkan **rotasi kunci**. \`APP_KEY\` bisa diganti tanpa membuat semua data lama tidak terbaca, karena kunci lama masih dicoba saat dekripsi.
- \`config/session.php\` menyimpan sesi di basis data, dan nilai bawaan \`encrypt\`-nya \`false\`. Kalau tidak diubah lewat environment, isi sesi tersimpan tanpa enkripsi di tabel sesi. Berkas environment sengaja tidak dibaca untuk catatan ini, jadi nilai sebenarnya tidak diketahui.

Untuk data baru, Laravel juga mendukung \`AES-256-GCM\`, mode AEAD yang menggabungkan enkripsi dan autentikasi dalam satu langkah.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai mode ECB, sering karena menjadi nilai bawaan pustaka lama.',
      kenapa: 'Blok yang sama menghasilkan sandi yang sama, sehingga pola data, seperti bagian gambar atau kolom yang berulang, tetap terlihat.',
      benar: 'Pakai mode AEAD seperti AES-GCM atau ChaCha20-Poly1305.'
    },
    {
      salah: 'Memakai IV atau nonce konstan, misalnya enam belas byte nol.',
      kenapa: 'Di CBC, IV tetap membuat pesan dengan awalan sama menghasilkan sandi awal yang sama. Di CTR dan GCM, nonce yang berulang membocorkan isi pesan.',
      benar: 'Bangkitkan IV dengan CSPRNG untuk setiap enkripsi, dan simpan bersama teks sandinya.'
    },
    {
      salah: 'Mengenkripsi tanpa MAC karena "datanya sudah rahasia".',
      kenapa: 'Kerahasiaan tidak sama dengan integritas. Penyerang bisa membalik bit atau mengubah IV untuk mengubah isi pesan tanpa tahu kuncinya.',
      benar: 'Pakai AEAD, atau encrypt-then-MAC dengan kunci MAC terpisah.'
    },
    {
      salah: 'Membandingkan MAC dengan operator == biasa.',
      kenapa: 'Perbandingan biasa berhenti di byte pertama yang berbeda. Selisih waktunya bisa dipakai untuk menebak MAC byte demi byte.',
      benar: 'Pakai pembanding waktu-tetap seperti hmac.compare_digest di Python atau hash_equals di PHP.'
    },
    {
      salah: 'Menyimpan kunci enkripsi di repositori bersama kode.',
      kenapa: 'Siapa pun yang bisa membaca repositori, termasuk riwayat commit lamanya, bisa membuka semua data.',
      benar: 'Simpan kunci di environment atau pengelola rahasia, keluarkan dari Git, dan siapkan rotasi kunci.'
    }
  ],

  analogi: `Bayangkan kamu mengirim **surat panjang lewat banyak amplop bergembok**, karena setiap amplop hanya muat satu halaman.

**ECB** seperti memakai gembok dengan pola segel yang ditentukan isi halaman. Dua halaman berisi kalimat yang sama menghasilkan segel yang sama, sehingga tukang pos tahu halaman 1 dan 3 sama walaupun tidak bisa membacanya.

**CBC** seperti mencampur setiap halaman dengan coretan dari amplop sebelumnya sebelum digembok. Halaman yang sama tidak lagi terlihat sama. Tetapi tukang pos yang iseng bisa **mengganti satu huruf di lembar pembuka** (IV), dan huruf yang sama di halaman pertama ikut berubah saat dibuka. Penerima tidak sadar ada yang berubah.

Karena itu amplopnya perlu **segel lilin bercap** (MAC) yang dipasang setelah digembok. Penerima memeriksa segelnya dulu. Kalau rusak, amplop dibuang tanpa dibuka.

**AEAD** adalah amplop yang gembok dan segelnya menjadi satu, sehingga tidak mungkin lupa memasang salah satunya.`,

  latihan: [
    'Jelaskan kenapa jaringan Feistel selalu bisa dibalik walaupun fungsi putarannya tidak bisa dibalik.',
    'Gambar alur enkripsi dan dekripsi CBC untuk tiga blok.',
    'Pada contoh kode, byte IV ke berapa yang diubah, dan kenapa byte itu?',
    'Kenapa encrypt-then-MAC lebih aman daripada MAC-then-encrypt?',
    'Apa itu padding oracle, dan bagaimana memeriksa MAC lebih dulu menutupnya?',
    'Enkripsi satu berkas dengan AES-GCM memakai pustaka cryptography, lalu buktikan bahwa perubahan satu byte ditolak.'
  ],
  kunci: [
    {
      petunjuk: 'Setelah satu putaran, separuh yang mana yang **tidak berubah**?',
      jawab: `Satu putaran: L' = R, dan R' = L ⊕ F(R).

Perhatikan bahwa R muncul **apa adanya** sebagai L'. Penerima yang punya L' dan kuncinya bisa menghitung F(L') sendiri, yaitu nilai yang sama persis dengan F(R). Lalu L = R' ⊕ F(L').

Jadi F tidak pernah dibalik. Ia hanya **dihitung ulang**, dan XOR dua kali dengan nilai yang sama menghapus dirinya.`,
      bahasa: 'python',
      kode: `import hashlib
F = lambda k, i, x: hashlib.sha256(k + bytes([i]) + x).digest()[:8]        # jelas tidak bisa dibalik
X = lambda a, b: bytes(p ^ q for p, q in zip(a, b))
def maju(k, b):
    L, R = b[:8], b[8:]
    for i in range(6): L, R = R, X(L, F(k, i, R))
    return L + R
def mundur(k, b):
    L, R = b[:8], b[8:]
    for i in reversed(range(6)): L, R = X(R, F(k, i, L)), L
    return L + R
pesan = b"temui aku jam 3!"
c = maju(b"kunci", pesan)
print("sandi :", c.hex())
print("dibuka:", mundur(b"kunci", c))
print("kunci lain:", mundur(b"kuncl", c) == pesan)`,
      keluaran: `sandi : 107148899fba34a3c81f121a18c34351
dibuka: b'temui aku jam 3!'
kunci lain: False`,
      catatan: '**Kenapa sifat itu berharga:** perancangnya bebas membuat F serumit mungkin, tanpa memikirkan cara membaliknya.'
    },
    {
      petunjuk: 'Enkripsi: XOR dulu, baru enkripsi. Dekripsi: dekripsi dulu, baru XOR. XOR dengan apa?',
      jawab: `**Enkripsi**

- C1 = E(P1 ⊕ IV)
- C2 = E(P2 ⊕ C1)
- C3 = E(P3 ⊕ C2)

**Dekripsi**

- P1 = D(C1) ⊕ IV
- P2 = D(C2) ⊕ C1
- P3 = D(C3) ⊕ C2`,
      bahasa: 'teks',
      kode: `P1        P2        P3              C1        C2        C3
|         |         |               |  \\      |  \\      |
+<- IV +->+      +->+               D   \\     D   \\     D
|      |  |      |  |               |    \\    |    \\    |
E      |  E      |  E               +<-IV \\-->+     \\-->+
|      |  |      |  |               |         |         |
C1 ----+  C2 ----+  C3              P1        P2        P3`,
      catatan: `**Dua hal yang terbaca dari gambarnya:**

1. Enkripsi harus berurutan, karena C2 membutuhkan C1. Dekripsi bisa **bersamaan**, karena semua C sudah ada
2. Kalau C1 rusak satu bit, P1 rusak seluruhnya dan P2 rusak satu bit, sedangkan P3 selamat`
    },
    {
      petunjuk: `Hitung posisi huruf C di \`nilai=C;nim=0001\`, dimulai dari nol.`,
      bahasa: 'python',
      kode: `teks = "nilai=C;nim=0001"
print("posisi 'C':", teks.index("C"))
print("selisih C dan A:", bin(ord("C") ^ ord("A")), "=", ord("C") ^ ord("A"))`,
      keluaran: `posisi 'C': 6
selisih C dan A: 0b10 = 2`,
      catatan: `Byte dengan indeks **6**, yaitu byte **ketujuh**.

**Kenapa byte itu:** pada dekripsi CBC, P1 = D(C1) ⊕ IV. XOR bekerja byte per byte, jadi byte ke-6 dari IV hanya memengaruhi byte ke-6 dari teks aslinya. Penyerang meng-XOR-nya dengan C ⊕ A, sehingga huruf C berubah menjadi A.

**Yang perlu diketahui penyerang:** hanya letak hurufnya dan nilai aslinya. Ia tidak menyentuh kuncinya sama sekali.

**Ia tidak bisa melakukan hal yang sama pada blok kedua** tanpa merusak blok pertama, karena yang di-XOR-kan ke blok kedua adalah C1. Mengubah C1 mengacak seluruh P1. Tetapi kalau P1 berisi data yang tidak diperiksa, kerusakan itu mungkin tidak ada yang memperhatikan.`
    },
    {
      petunjuk: 'Apa yang harus dilakukan penerima **lebih dulu** pada masing-masing cara?',
      jawab: `**Encrypt-then-MAC:** penerima memeriksa MAC atas sandinya. Kalau salah, sandinya dibuang **tanpa pernah didekripsi**. Penyerang tidak bisa membuat server melakukan apa pun pada data buatannya.

**MAC-then-encrypt:** MAC-nya ada di dalam. Penerima harus mendekripsi dan membuang padding dulu sebelum bisa memeriksanya. Artinya kode dekripsi dan paddingnya bekerja pada data yang **mungkin buatan penyerang**, dan setiap perbedaan perilakunya menjadi petunjuk.

**Prinsipnya** sering disebut *cryptographic doom principle*: kalau kamu harus melakukan operasi kriptografi apa pun sebelum memeriksa MAC, cepat atau lambat itu berakhir buruk.

**Yang lebih mudah:** pakai AES-GCM atau ChaCha20-Poly1305. Urutannya sudah diatur di dalamnya, dan tidak ada yang bisa salah pilih.`
    },
    {
      petunjuk: 'Server memberi dua jawaban berbeda: "padding salah" dan "MAC salah". Apa yang bisa dipelajari dari situ?',
      jawab: '**Padding oracle** adalah server yang, disengaja atau tidak, memberi tahu apakah padding sebuah sandi benar. Penyerang mengirim sandi yang diubah berulang-ulang. Setiap jawaban memberi sedikit keterangan tentang teks aslinya.',
      bahasa: 'python',
      kode: `import hashlib, hmac
K = b"kunci-server"; F = lambda i, x: hmac.new(K + bytes([i]), x, hashlib.sha256).digest()[:8]
X = lambda a, b: bytes(p ^ q for p, q in zip(a, b))
def E(b):
    L, R = b[:8], b[8:]
    for i in range(4): L, R = R, X(L, F(i, R))
    return L + R
def D(b):
    L, R = b[:8], b[8:]
    for i in reversed(range(4)): L, R = X(R, F(i, L)), L
    return L + R
tanya = 0
def server(iv, c):                                   # hanya menjawab: paddingnya benar atau tidak
    global tanya; tanya += 1
    p = X(D(c), iv); n = p[-1]
    return 1 <= n <= 16 and p[-n:] == bytes([n]) * n
iv = bytes(range(16)); pesan = b"PIN: 4821" + bytes([7]) * 7
c = E(X(pesan, iv))
tengah = bytearray(16)
for pos in range(15, -1, -1):
    n = 16 - pos
    ekor = bytes(tengah[j] ^ n for j in range(pos + 1, 16))
    for g in range(256):
        coba = bytes(pos) + bytes([g]) + ekor
        if server(coba, c) and (pos < 15 or server(b"\\x01" * 15 + bytes([g]), c)):
            tengah[pos] = g ^ n; break
hasil = X(bytes(tengah), iv)
print("dibaca tanpa kunci:", hasil[:-hasil[-1]], "| rata-rata per byte:", tanya // 16, "pertanyaan")`,
      keluaran: `dibaca tanpa kunci: b'PIN: 4821' | rata-rata per byte: 37 pertanyaan`,
      catatan: `Sandinya mainan, dan "server"-nya hanya sebuah fungsi di program yang sama. Yang dipelajari adalah kebocorannya: **satu bit jawaban** per pertanyaan sudah cukup untuk membaca seluruh pesan.

**Kenapa memeriksa MAC lebih dulu menutupnya:** semua sandi buatan penyerang gagal di pemeriksaan MAC, dan selalu mendapat jawaban yang sama. Kode paddingnya tidak pernah dijalankan, sehingga tidak ada lagi yang bisa ditanyakan.`
    },
    {
      petunjuk: `Kelas \`AESGCM\` punya \`encrypt(nonce, data, aad)\`. Ubah satu byte hasilnya, lalu coba buka.`,
      bahasa: 'python',
      kode: `import os
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.exceptions import InvalidTag

kunci = AESGCM.generate_key(bit_length=256)
data = open("laporan.pdf", "rb").read()
nonce = os.urandom(12)                                 # 96 bit, baru untuk setiap berkas
sandi = AESGCM(kunci).encrypt(nonce, data, b"laporan.pdf")
open("laporan.pdf.enc", "wb").write(nonce + sandi)

isi = bytearray(open("laporan.pdf.enc", "rb").read())
assert AESGCM(kunci).decrypt(bytes(isi[:12]), bytes(isi[12:]), b"laporan.pdf") == data
isi[100] ^= 1                                          # satu bit saja
try:
    AESGCM(kunci).decrypt(bytes(isi[:12]), bytes(isi[12:]), b"laporan.pdf")
except InvalidTag:
    print("DITOLAK: berkas berubah")`,
      belumDijalankan: true,
      catatan: `Pasang dulu dengan \`pip install cryptography\`. Yang diharapkan: isinya kembali sama persis, lalu versi yang diubah ditolak dengan \`InvalidTag\`.

**Tiga hal yang perlu diperhatikan:**

- Nonce boleh disimpan bersama sandinya, karena bukan rahasia. Yang tidak boleh adalah memakainya dua kali
- Argumen ketiga adalah data yang **tidak disembunyikan tetapi ikut dijaga**. Berkas yang diganti namanya juga akan ditolak
- Yang sekarang harus dijaga adalah \`kunci\`. Kalau disimpan di sebelah berkasnya, tidak ada yang terlindungi`
    }
  ]
});

TOPICS.push({
  id: 'kripto-hash',
  judul: 'Fungsi Hash: Sifat, Tabrakan & Hash Kata Sandi',
  kategori: 'kriptografi',
  tag: ['SHA-256', 'preimage', 'tabrakan', 'paradoks ulang tahun', 'Merkle-Damgård', 'length extension', 'HMAC', 'bcrypt', 'Argon2', 'measured boot'],
  ringkas: 'Fungsi hash memadatkan data apa pun menjadi sidik jari pendek; keamanannya diukur dari seberapa sulit menemukan tabrakan, dan untuk kata sandi justru dibutuhkan hash yang sengaja lambat.',

  fungsi: `**Memilih hash yang tepat untuk setiap tugas: integritas berkas, MAC, rantai pengukuran, atau penyimpanan kata sandi.**

Terpakai di:

- **Integritas** — checksum unduhan, Git, blockchain
- **Autentikasi pesan** — HMAC di API, JWT HS256, cookie bertanda tangan
- **Kata sandi** — bcrypt, scrypt, Argon2, PBKDF2
- **Boot terukur** — TPM menyimpan rantai hash setiap komponen yang dijalankan saat boot

Satu fungsi tidak cocok untuk semua tugas. SHA-256 sangat baik untuk integritas, tetapi buruk untuk kata sandi justru karena terlalu cepat.`,

  feynman: {
    inti: `Fungsi hash seperti **mesin penggiling** yang mengubah bahan apa pun menjadi bubuk dengan berat tetap. Bahan yang sama selalu menghasilkan bubuk yang sama. Bahan yang beda sedikit menghasilkan bubuk yang sangat berbeda. Dan dari bubuk, kamu tidak bisa menyusun kembali bahannya.

Karena bubuknya selalu sekecil itu, pasti ada dua bahan berbeda yang menghasilkan bubuk sama. Itu disebut **tabrakan**. Yang penting adalah tabrakan itu **sangat sulit ditemukan**. Paradoks ulang tahun mengatakan tabrakan muncul jauh lebih cepat daripada dugaan: untuk sidik jari n bit, sekitar 2^(n/2) percobaan sudah cukup.

Untuk kata sandi, mesinnya sengaja dibuat **lambat dan rakus memori**. Pengguna hanya menggiling sekali saat login, sedangkan penyerang harus menggiling miliaran tebakan.`,
    istilah: [
      { awam: 'bubuk hasil gilingan', teknis: 'nilai hash / digest' },
      { awam: 'menyusun bahan dari bubuk', teknis: 'preimage' },
      { awam: 'dua bahan, bubuk sama', teknis: 'tabrakan (collision)' },
      { awam: 'garam yang berbeda untuk setiap orang', teknis: 'salt' },
      { awam: 'mesin yang sengaja lambat', teknis: 'fungsi derivasi kunci (bcrypt, Argon2, PBKDF2)' }
    ],
    uji: [
      'Kenapa hash 24 bit sudah bertabrakan setelah beberapa ribu percobaan, bukan jutaan?',
      'Kenapa SHA-256(kunci || pesan) bukan MAC yang aman, sedangkan HMAC aman?',
      'Kenapa kecepatan adalah kelebihan untuk checksum tetapi kelemahan untuk kata sandi?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih fungsi hash untuk setiap keperluan dan memeriksa penyimpanan kata sandi di sebuah aplikasi.',
    alat: ['Python 3', 'sha256sum atau Get-FileHash', 'Kode proyek yang punya fitur login'],
    langkah: [
      { judul: 'Verifikasi berkas unduhan',
        isi: `Unduh sebuah ISO atau installer, lalu hitung hash-nya dengan \`Get-FileHash berkas.iso -Algorithm SHA256\` dan cocokkan dengan nilai di situs resmi. Ingat, ini hanya membuktikan keaslian kalau nilai pembandingnya juga diambil dari sumber yang tepercaya.` },
      { judul: 'Buat MAC dengan HMAC',
        isi: `Di Python: \`hmac.new(kunci, pesan, hashlib.sha256).hexdigest()\`. Periksa dengan \`hmac.compare_digest\`, bukan \`==\`.` },
      { judul: 'Periksa hash kata sandi di proyek',
        isi: `Cari kode pendaftaran. \`password_hash\` di PHP, \`Hash::make\` di Laravel, dan bcrypt di Node sudah benar. MD5, SHA-1, atau SHA-256 tanpa garam dan tanpa iterasi adalah tanda bahaya.` },
      { judul: 'Lihat bentuk hash yang tersimpan',
        isi: `Hash bcrypt diawali \`$2y$\` atau \`$2b$\`, diikuti biaya (misalnya \`10\` atau \`12\`), lalu garam dan hasilnya. Semua informasi untuk verifikasi ada di satu string itu.` },
      { judul: 'Ukur biayanya',
        isi: `Targetkan waktu hash sekitar ratusan milidetik di server produksi. Kalau terlalu cepat, naikkan biaya. Kalau login terasa lambat, ukur ulang dan pertimbangkan Argon2id.` }
    ],
    cek: [
      'Hash berkas dicocokkan dengan nilai dari sumber tepercaya',
      'MAC memakai HMAC dan pembanding waktu-tetap',
      'Kata sandi disimpan dengan bcrypt, Argon2id, scrypt, atau PBKDF2 berputaran tinggi',
      'Biaya hash kata sandi sudah diukur, bukan ditebak'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — tiga sifat, ulang tahun, dan kata sandi',

  konsep: `
**Tiga sifat keamanan**

| Sifat | Pertanyaan | Upaya untuk hash n bit |
|---|---|---|
| Tahan preimage | diberi h, temukan m dengan H(m) = h | sekitar 2^n |
| Tahan preimage kedua | diberi m1, temukan m2 ≠ m1 dengan hash sama | sekitar 2^n |
| Tahan tabrakan | temukan sembarang m1 ≠ m2 dengan hash sama | sekitar 2^(n/2) |

Karena itu SHA-256 memberi sekitar 128 bit keamanan terhadap tabrakan, bukan 256.

**Paradoks ulang tahun**

Di kelas berisi 23 orang, peluang ada dua orang berulang tahun sama sudah lebih dari 50%. Alasannya, yang dihitung adalah **pasangan**, dan jumlah pasangan tumbuh kuadrat. Untuk hash dengan N kemungkinan nilai, tabrakan pertama rata-rata muncul setelah sekitar √(πN/2) ≈ 1,25√N percobaan.

**Status algoritma**

| Algoritma | Panjang | Status |
|---|---|---|
| MD5 | 128 bit | tabrakan bisa dibuat dalam hitungan detik; jangan dipakai untuk keamanan |
| SHA-1 | 160 bit | tabrakan praktis didemonstrasikan pada 2017 (SHAttered); sudah ditinggalkan |
| SHA-256 / SHA-512 | 256 / 512 bit | aman dan dipakai luas (FIPS 180-4) |
| SHA-3, BLAKE2/BLAKE3 | bervariasi | aman, konstruksi berbeda dari SHA-2 |

**Merkle–Damgård dan length extension**

MD5, SHA-1, dan SHA-256 memproses pesan per blok dan membawa keadaan internal dari blok ke blok. Hash akhirnya adalah keadaan internal terakhir itu. Akibatnya, siapa pun yang tahu H(rahasia || pesan) dan panjangnya bisa menghitung H(rahasia || pesan || padding || tambahan) **tanpa tahu rahasianya**. Itulah serangan *length extension*.

Karena itu, MAC tidak boleh dibuat dengan SHA-256(kunci || pesan). **HMAC** membungkus hash dua kali dengan kunci yang diolah, sehingga kebal terhadap serangan ini. SHA-3 juga kebal karena konstruksinya berbeda.

**Hash kata sandi**

Kata sandi manusia berentropi rendah, sehingga penyerang yang mencuri tabel hash bisa mencoba miliaran tebakan per detik dengan GPU. Hash kata sandi melawan ini dengan tiga cara:

1. **Garam** acak per pengguna, sehingga tabel tebakan yang dihitung sekali tidak bisa dipakai untuk semua orang, dan dua pengguna dengan kata sandi sama punya hash berbeda.
2. **Biaya yang bisa disetel**, berupa iterasi atau faktor kerja, sehingga setiap tebakan mahal.
3. **Kebutuhan memori**, pada scrypt dan Argon2, sehingga GPU dan perangkat khusus tidak bisa menjalankan banyak tebakan sekaligus dengan murah.

OWASP saat ini menganjurkan Argon2id, lalu scrypt, lalu bcrypt untuk sistem lama, dan PBKDF2 bila dibutuhkan kepatuhan FIPS, dengan contoh parameter PBKDF2-HMAC-SHA256 600.000 iterasi.

**Rantai pengukuran**

TPM tidak menyimpan daftar komponen, melainkan satu nilai per register (PCR) yang hanya bisa **diperpanjang**: PCR_baru = H(PCR_lama || H(komponen)). Nilai akhirnya bergantung pada setiap komponen **dan urutannya**, dan tidak bisa dikembalikan ke nilai sebelumnya tanpa reboot.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# TABRAKAN (paradoks ulang tahun)
#   N kemungkinan nilai -> rata-rata ~ 1.25 * sqrt(N) percobaan
#   hash 24 bit: sqrt(2^24) = 4096 -> sekitar 5100 percobaan
#
# MAC yang SALAH : SHA256(kunci || pesan)   <- length extension
# MAC yang BENAR : HMAC-SHA256(kunci, pesan)
#
# PCR EXTEND
#   pcr = 0x00 * 32
#   untuk setiap komponen k (berurutan):
#       pcr = SHA256(pcr || SHA256(k))
#
# HASH KATA SANDI
#   simpan: algoritma + parameter + garam + hasil
#   cepat untuk satu login, mahal untuk miliaran tebakan
`,
      penjelasan: `
Contoh kode menjalankan empat percobaan.

1. **Longsoran**: "nilai=C" dan "nilai=B" hanya berbeda satu huruf, tetapi hash-nya berbeda di 114 dari 256 bit (45%), mendekati separuh seperti yang diharapkan.
2. **Tabrakan 24 bit**: percobaan pertama menemukan tabrakan di pesan ke-1.284. Tiga puluh percobaan lain bervariasi dari 1.059 sampai 11.949, dengan rata-rata 4.800, dekat perkiraan teori 5.134. Hash 24 bit punya hampir 17 juta nilai, tetapi tabrakannya muncul setelah beberapa ribu percobaan saja.
3. **Rantai pengukuran**: urutan yang sama selalu memberi PCR yang sama. Mengganti kernel atau sekadar menukar urutan dua komponen menghasilkan nilai yang sama sekali berbeda.
4. **Biaya**: di laptop yang dipakai untuk catatan ini, SHA-256 sekali dari Python berjalan sekitar sejuta kali per detik, sedangkan PBKDF2 dengan 600.000 putaran butuh sekitar 235 ms per tebakan. Penyerang yang memakai GPU dan kode khusus jauh lebih cepat untuk keduanya, tetapi perbandingannya tetap: hash kata sandi membuat setiap tebakan ratusan ribu kali lebih mahal.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Sifat fungsi hash dalam empat percobaan
# ============================================
import hashlib
import time


def h(b):
    return hashlib.sha256(b).digest()


# --------------------------------------------
# 1. Efek longsoran: satu huruf berubah,
#    sekitar separuh bit ikut berubah
# --------------------------------------------
a, b = h(b"nilai=C"), h(b"nilai=B")
beda = sum(bin(x ^ y).count("1") for x, y in zip(a, b))
print("--- 1. efek longsoran ---")
print("SHA-256('nilai=C') :", a.hex()[:32] + "...")
print("SHA-256('nilai=B') :", b.hex()[:32] + "...")
print(f"bit berbeda        : {beda} dari 256 ({beda / 256:.0%})")
print()

# --------------------------------------------
# 2. Paradoks ulang tahun: hash dipotong 24 bit
# --------------------------------------------
BIT = 24


def tabrakan_pertama(awalan):
    terlihat = {}
    i = 0
    while True:
        pesan = f"{awalan}-{i}".encode()
        kunci = h(pesan)[:BIT // 8]
        if kunci in terlihat:
            return i + 1, terlihat[kunci], pesan
        terlihat[kunci] = pesan
        i += 1


ke, p1, p2 = tabrakan_pertama("sertifikat")
hasil = [tabrakan_pertama(f"uji{u}")[0] for u in range(30)]


def rp(x):
    return f"{x:,}".replace(",", ".")


print(f"--- 2. tabrakan pada hash {BIT} bit ---")
print(f"kemungkinan nilai hash : 2^{BIT} = {rp(2 ** BIT)}")
print(f"percobaan pertama      : tabrakan di pesan ke-{rp(ke)}")
print(f"                         ({p1.decode()} dan {p2.decode()})")
print(f"30 percobaan lain      : paling cepat {rp(min(hasil))}, rata-rata {rp(round(sum(hasil) / 30))}, paling lama {rp(max(hasil))}")
print(f"perkiraan teori        : sekitar 1,25 x 2^{BIT // 2} = {rp(round(1.2533 * 2 ** (BIT // 2)))}")
print()

# --------------------------------------------
# 3. Rantai pengukuran ala TPM (measured boot)
#    PCR_baru = SHA-256(PCR_lama || SHA-256(komponen))
# --------------------------------------------
def ukur(komponen):
    pcr = bytes(32)
    for k in komponen:
        pcr = h(pcr + h(k))
    return pcr.hex()[:24]


asli = [b"bootloader v1", b"kernel v6.12", b"initramfs"]
print("--- 3. rantai pengukuran boot ---")
print("urutan asli        :", ukur(asli))
print("urutan sama lagi   :", ukur(asli))
print("kernel diganti     :", ukur([b"bootloader v1", b"kernel v6.12-x", b"initramfs"]))
print("urutan ditukar     :", ukur([asli[1], asli[0], asli[2]]))
print()

# --------------------------------------------
# 4. Hash cepat vs hash kata sandi yang sengaja lambat
# --------------------------------------------
N = 200_000
mulai = time.perf_counter()
for j in range(N):
    hashlib.sha256(b"tebakan" + j.to_bytes(4, "big")).digest()
per_detik = N / (time.perf_counter() - mulai)

mulai = time.perf_counter()
hashlib.pbkdf2_hmac("sha256", b"tebakan", b"garam-acak-16byt", 600_000)
satu = time.perf_counter() - mulai

print("--- 4. kecepatan menebak kata sandi (laptop ini) ---")
print(f"SHA-256 sekali               : sekitar {per_detik / 1e6:.1f} juta tebakan/detik".replace(".", ","))
print(f"PBKDF2-SHA256 600.000 putaran: {satu * 1000:.0f} ms per tebakan")
print(f"-> sekitar {per_detik * satu / 1e3:,.0f} ribu kali lebih lambat untuk penyerang".replace(",", "."))`
  },

  output: `--- 1. efek longsoran ---
SHA-256('nilai=C') : a19e017695d949be04a3b9ce3beafa4b...
SHA-256('nilai=B') : 5bae25dd17fb09fb11587b322eeda25f...
bit berbeda        : 114 dari 256 (45%)

--- 2. tabrakan pada hash 24 bit ---
kemungkinan nilai hash : 2^24 = 16.777.216
percobaan pertama      : tabrakan di pesan ke-1.284
                         (sertifikat-130 dan sertifikat-1283)
30 percobaan lain      : paling cepat 1.059, rata-rata 4.800, paling lama 11.949
perkiraan teori        : sekitar 1,25 x 2^12 = 5.134

--- 3. rantai pengukuran boot ---
urutan asli        : cf117a2057cb65affb82c262
urutan sama lagi   : cf117a2057cb65affb82c262
kernel diganti     : c579ffc493f1ca0d10412c42
urutan ditukar     : 71c438d2211c8e90708b5a8b

--- 4. kecepatan menebak kata sandi (laptop ini) ---
SHA-256 sekali               : sekitar 1,0 juta tebakan/detik
PBKDF2-SHA256 600.000 putaran: 235 ms per tebakan
-> sekitar 225 ribu kali lebih lambat untuk penyerang`,

  proyek: [
    {
      nama: 'Analisis OS Talos Linux (tugas kelompok)',
      isi: `Laporan Talos kami mencatat bahwa pada jalur boot UEFI, kernel, initramfs, dan command line disatukan dalam satu **Unified Kernel Image**, lalu diukur ke **PCR 11**. Percobaan ketiga di contoh kode adalah versi kecil dari mekanisme itu.

Yang penting dipahami: pengukuran tidak **mencegah** komponen palsu dijalankan. Ia hanya **mencatat** apa yang dijalankan, dengan cara yang tidak bisa dihapus. Pencegahan adalah tugas Secure Boot, yang memeriksa tanda tangan sebelum menjalankan. Nilai PCR baru berguna ketika ada pihak yang memeriksanya. Contohnya, kunci enkripsi disk yang disegel ke TPM hanya dilepas kalau nilai PCR sama dengan saat penyegelan. Jalur BIOS tidak punya pengukuran semacam ini, dan laporan kami mencatatnya sebagai jalur tanpa perlindungan integritas.`
    },
    {
      nama: 'Sistem Informasi Laundry (proyek MPI kelompok)',
      isi: `Pendaftaran dan penggantian kata sandi di aplikasi laundry memakai \`Hash::make()\`, dan pemeriksaan kata sandi lama memakai \`Hash::check()\`. Aplikasi ini tidak punya \`config/hashing.php\` sendiri, jadi pengaturan bawaan Laravel yang berlaku: bcrypt dengan garam acak per pengguna. Backend toko-api di Praktikum Pemrograman Mobile juga sudah benar, karena memakai \`password_hash(..., PASSWORD_DEFAULT)\` dan \`password_verify()\`.

Dua aplikasi ini memperlihatkan pelajaran yang sama: **jangan merakit hash kata sandi sendiri**. Fungsi bawaan kerangka kerja sudah memilih algoritma, membangkitkan garam, menyimpan parameternya di string hasil, dan memakai pembanding waktu-tetap. Pekerjaan pengembang tinggal memakai fungsi itu dan menyetel biayanya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyimpan kata sandi dengan MD5, SHA-1, atau SHA-256 biasa.',
      kenapa: 'Fungsi itu dirancang cepat. Penyerang dengan GPU bisa mencoba miliaran tebakan per detik terhadap tabel yang dicuri.',
      benar: 'Pakai Argon2id, scrypt, atau bcrypt lewat fungsi bawaan kerangka kerja, dengan garam per pengguna.'
    },
    {
      salah: 'Membuat MAC dengan SHA-256(kunci || pesan).',
      kenapa: 'SHA-256 rentan length extension, sehingga penyerang bisa menambah data ke pesan dan menghitung "MAC" yang sah tanpa tahu kuncinya.',
      benar: 'Pakai HMAC-SHA256, atau fungsi MAC khusus seperti BLAKE2 dengan kunci.'
    },
    {
      salah: 'Memotong hash menjadi sangat pendek untuk dijadikan ID unik.',
      kenapa: 'Paradoks ulang tahun membuat tabrakan muncul setelah sekitar akar dari jumlah kemungkinan nilai. Hash 32 bit bertabrakan setelah sekitar 80 ribu data.',
      benar: 'Sisakan cukup bit (misalnya 128 bit) atau pakai ID unik dari basis data atau UUID acak.'
    },
    {
      salah: 'Menganggap hash membuktikan keaslian sendirian.',
      kenapa: 'Siapa pun bisa menghitung hash. Kalau penyerang bisa mengganti berkas dan nilai hash pembandingnya, pencocokan tetap lolos.',
      benar: 'Ambil nilai hash dari jalur tepercaya, atau pakai tanda tangan digital dan MAC berkunci.'
    },
    {
      salah: 'Memakai garam yang sama untuk semua pengguna.',
      kenapa: 'Garam yang sama membuat pengguna dengan kata sandi sama punya hash sama, dan satu tabel tebakan bisa dipakai untuk semua akun.',
      benar: 'Bangkitkan garam acak per pengguna. Fungsi bawaan seperti password_hash sudah melakukannya.'
    }
  ],

  analogi: `Bayangkan **sidik jari**.

Setiap orang punya sidik jari, dan sidik jari yang sama hampir pasti berarti orang yang sama. Tetapi dari sidik jari saja kamu tidak bisa membayangkan wajah orangnya. Itulah **sifat satu arah**.

Kalau sidik jari hanya disimpan sebagai **tiga garis kasar**, dalam satu kampus pasti ada dua orang dengan catatan yang sama, dan itu terjadi jauh lebih cepat daripada dugaanmu, seperti dua orang yang berulang tahun sama di satu kelas. Itulah **paradoks ulang tahun**: hash yang terlalu pendek cepat bertabrakan.

Lalu ada **buku tamu yang disegel bertumpuk**. Setiap tamu menempelkan sidik jarinya di atas segel tamu sebelumnya. Urutan siapa datang lebih dulu ikut tercatat, dan tidak ada yang bisa mencabut satu halaman tanpa merusak segel sesudahnya. Itulah **rantai pengukuran PCR**.

Untuk kata sandi, bayangkan **gembok kombinasi yang butuh lima detik untuk mencoba satu angka**. Pemiliknya tidak keberatan menunggu lima detik sekali sehari. Pencuri yang harus mencoba sejuta kombinasi butuh hampir dua bulan. Itulah **hash kata sandi yang sengaja lambat**.`,

  latihan: [
    'Bedakan tahan preimage, tahan preimage kedua, dan tahan tabrakan, dengan satu contoh penggunaan yang membutuhkan masing-masing.',
    'Hitung kira-kira berapa data yang dibutuhkan sampai hash 64 bit bertabrakan.',
    'Jelaskan serangan length extension dan kenapa HMAC kebal terhadapnya.',
    'Pada contoh kode, kenapa menukar urutan dua komponen boot mengubah nilai PCR akhir?',
    'Sebutkan tiga cara hash kata sandi melawan penyerang yang mencuri tabel pengguna.',
    'Periksa penyimpanan kata sandi di salah satu proyekmu, lalu ukur waktu satu hash dengan biaya yang dipakai.'
  ],
  kunci: [
    {
      petunjuk: 'Satu diberi hash-nya, satu diberi pesannya, satu tidak diberi apa-apa.',
      jawab: `| Sifat | Yang diberikan | Yang dicari | Dibutuhkan untuk |
|---|---|---|---|
| Tahan preimage | hash h | pesan yang hash-nya h | menyimpan token dalam bentuk hash |
| Tahan preimage kedua | pesan m1 | m2 lain dengan hash sama | memeriksa berkas unduhan |
| Tahan tabrakan | tidak ada | **dua pesan apa saja** dengan hash sama | tanda tangan digital |

**Kenapa tanda tangan butuh yang terakhir:** penyerang bisa menyiapkan dua kontrak dengan hash yang sama, satu wajar dan satu merugikan. Kamu menandatangani yang wajar, dan tanda tangannya juga berlaku untuk yang lain.

**Yang terakhir juga yang paling mudah dibobol**, karena penyerang bebas memilih kedua pesannya. MD5 sudah lama kalah di sini, tetapi sampai sekarang belum ada yang bisa membalik hash MD5 dari pesan yang benar-benar acak.`
    },
    {
      petunjuk: 'Tabrakan muncul setelah sekitar 1,25 × akar dari banyaknya kemungkinan.',
      jawab: '1,25 × √(2⁶⁴) = 1,25 × 2³² ≈ **5,4 miliar** data.',
      bahasa: 'python',
      kode: `import hashlib, random
from math import sqrt, pi
random.seed(4)
print(f"64 bit: sekitar {sqrt(pi / 2) * 2 ** 32:,.0f} data")
for bit in (16, 20, 24):
    hasil = []
    for ulang in range(20):
        lihat, i, awal = set(), 0, random.random()
        while True:
            h = int.from_bytes(hashlib.sha256(f"{awal}-{i}".encode()).digest()[:4], "big") >> (32 - bit)
            if h in lihat: break
            lihat.add(h); i += 1
        hasil.append(i)
    print(f"{bit} bit: teori {sqrt(pi / 2) * 2 ** (bit / 2):>6,.0f}, rata-rata 20 percobaan {sum(hasil) / 20:>6,.0f}")`,
      keluaran: `64 bit: sekitar 5,382,943,231 data
16 bit: teori    321, rata-rata 20 percobaan    268
20 bit: teori  1,283, rata-rata 20 percobaan  1,146
24 bit: teori  5,134, rata-rata 20 percobaan  5,168`,
      catatan: `5,4 miliar terdengar banyak, tetapi sebuah GPU menghitungnya dalam beberapa detik. Karena itu, hash 64 bit tidak boleh dipakai kalau ada orang yang ingin membuat tabrakan dengan sengaja.

Untuk kunci di tabel hash, 64 bit sudah lebih dari cukup, karena di sana tabrakan hanya memperlambat.`
    },
    {
      petunjuk: 'Hash SHA-256 adalah keadaan mesinnya setelah blok terakhir. Apa yang terjadi kalau mesin itu dilanjutkan?',
      jawab: `SHA-256 memproses pesan per blok, dan hash akhirnya adalah **keadaan internal terakhirnya**. Siapa pun yang punya hash itu bisa memuatnya kembali ke mesinnya, lalu melanjutkan dengan data tambahan.

**Contohnya:** server menandai permintaan dengan SHA-256(rahasia || \`aksi=lihat\`). Penyerang tidak tahu rahasianya, tetapi punya tandanya. Ia menghitung tanda yang sah untuk \`aksi=lihat\` + padding + \`&aksi=hapus\`.

**HMAC kebal** karena hash-nya dibungkus dua kali: H(k2 || H(k1 || pesan)). Yang terlihat oleh penyerang adalah hasil bungkus **luar**. Untuk melanjutkan bagian dalamnya, ia membutuhkan hash bagian dalam, dan itu tidak pernah dikirim.

**Yang juga kebal:** SHA-3, karena hanya sebagian keadaannya yang dikeluarkan, dan SHA-512/256, yang memotong hasilnya. Tetapi untuk MAC, biasakan memakai HMAC. Kamu tidak perlu mengingat mana yang kebal.`
    },
    {
      petunjuk: 'PCR baru = H(PCR lama || hash komponen). Apakah H(H(a) || b) sama dengan H(H(b) || a)?',
      jawab: `Karena setiap langkahnya **memasukkan hasil langkah sebelumnya**.

- Urutan asli: H(H(0 || a) || b)
- Ditukar: H(H(0 || b) || a)

Masukannya berbeda sejak langkah pertama, sehingga semua langkah setelahnya ikut berbeda.`,
      bahasa: 'python',
      kode: `import hashlib
H = lambda x: hashlib.sha256(x).digest()
def rantai(k):
    p = bytes(32)
    for x in k: p = H(p + H(x))
    return p.hex()[:16]
def xor(k):
    p = bytes(32)
    for x in k: p = bytes(a ^ b for a, b in zip(p, H(x)))
    return p.hex()[:16]
asli, tukar, dobel = [b"bootloader", b"kernel"], [b"kernel", b"bootloader"], [b"bootloader", b"kernel", b"jahat", b"jahat"]
for nama, f in (("rantai hash", rantai), ("sekadar XOR", xor)):
    print(f"{nama}: ditukar sama? {f(asli) == f(tukar)}; ditambah komponen dua kali, sama? {f(asli) == f(dobel)}")`,
      keluaran: `rantai hash: ditukar sama? False; ditambah komponen dua kali, sama? False
sekadar XOR: ditukar sama? True; ditambah komponen dua kali, sama? True`,
      catatan: `**Kenapa ini disengaja:** urutan boot itu penting. Kernel yang dijalankan sebelum pemeriksanya berbeda artinya dengan yang dijalankan sesudahnya. Kalau hanya di-XOR, penyerang bisa menukar urutan, atau menyisipkan komponen dua kali sehingga saling menghapus.

Rantai blok dan commit Git memakai cara yang sama.`
    },
    {
      petunjuk: 'Garam, biaya, dan memori.',
      jawab: `1. **Garam** acak per pengguna. Tabel tebakan yang sudah dihitung sebelumnya tidak berguna, dan penyerang harus mengulang pekerjaannya untuk **setiap** pengguna
2. **Biaya** yang bisa disetel. Satu hash dibuat memakan ratusan milidetik. Pengguna tidak merasakannya, sedangkan penyerang merasakannya miliaran kali
3. **Memori** besar per hash (Argon2, scrypt). GPU punya ribuan inti, tetapi memorinya terbatas, sehingga tidak bisa menghitung ribuan sekaligus

**Garam bukan rahasia.** Ia disimpan di sebelah hash-nya, dan itu tidak apa-apa. Tugasnya hanya membuat setiap hash unik.

**Yang tidak bisa dilakukan ketiganya:** melindungi kata sandi "123456". Itu ada di tebakan pertama. Karena itu, periksa juga kata sandi baru terhadap daftar yang sudah pernah bocor.`
    },
    {
      petunjuk: 'Lihat awalan di kolomnya. Lalu ukur satu hash dengan biaya itu beberapa kali, dan ambil yang tercepat.',
      jawab: `**Membaca awalannya:** \`$2y$12$…\` berarti bcrypt dengan biaya 12, dan \`$argon2id$v=19$m=65536,t=4,p=1$…\` berarti Argon2id. Kalau isinya 32 karakter heksadesimal, kemungkinan besar MD5, dan harus segera diganti.`,
      bahasa: 'php',
      kode: `<?php
function ukur(int $biaya): float {
    $t = hrtime(true); password_hash("contoh-saja", PASSWORD_BCRYPT, ["cost" => $biaya]);
    return (hrtime(true) - $t) / 1e6;
}
$w = [];
foreach ([8, 10, 12] as $b) { $x = array_map(fn() => ukur($b), range(1, 5)); $w[$b] = min($x); }
echo "biaya naik 2 tingkat, waktunya kira-kira empat kali: ", ($w[12] / $w[10] > 2.5 && $w[12] / $w[10] < 6) ? "ya" : "tidak", "\\n";
echo "biaya 12 lebih dari 50 ms di laptop ini: ", $w[12] > 50 ? "ya" : "tidak", "\\n";
$h = password_hash("contoh-saja", PASSWORD_BCRYPT, ["cost" => 10]);
echo substr($h, 0, 7), " perlu dihitung ulang untuk biaya 12: ", var_export(password_needs_rehash($h, PASSWORD_BCRYPT, ["cost" => 12]), true), "\\n";`,
      keluaran: `biaya naik 2 tingkat, waktunya kira-kira empat kali: ya
biaya 12 lebih dari 50 ms di laptop ini: ya
$2y$10$ perlu dihitung ulang untuk biaya 12: true`,
      catatan: `Yang diambil waktu tercepat dari lima kali, karena program lain yang sedang berjalan hanya bisa membuatnya lebih lambat. Cetak angka \`$w\` di laptopmu sendiri. Yang dicari sekitar 100 sampai 500 milidetik **di server yang sebenarnya dipakai**, bukan di laptop.

**Menaikkan biaya tanpa mengganggu pengguna:** saat pengguna berhasil masuk, kata sandi aslinya ada di tanganmu. Kalau \`password_needs_rehash\` menjawab ya, simpan hash baru saat itu juga.`
    }
  ]
});

TOPICS.push({
  id: 'kripto-kunci-publik',
  judul: 'Kunci Publik: Aritmetika Modular, RSA & Diffie-Hellman',
  kategori: 'kriptografi',
  tag: ['aritmetika modular', 'Euclid diperluas', 'square-and-multiply', 'Miller-Rabin', 'RSA', 'Diffie-Hellman', 'logaritma diskret', 'ECC', 'forward secrecy', 'pascakuantum'],
  ringkas: 'Kriptografi kunci publik berdiri di atas soal matematika yang mudah dihitung ke satu arah dan sangat sulit dibalik: mengalikan dua bilangan prima, atau memangkatkan dalam aritmetika modular.',

  fungsi: `**Memahami matematika yang membuat dua pihak bisa bertukar kunci dan memverifikasi identitas tanpa pernah bertemu.**

Terpakai di:

- **HTTPS** — setiap koneksi TLS 1.3 memakai pertukaran kunci Diffie-Hellman efemeral, biasanya versi kurva eliptik seperti X25519
- **SSH** — kunci publik di \`authorized_keys\` dan pertukaran kunci saat terhubung
- **Mutual TLS** — klien dan server sama-sama membuktikan identitas, seperti talosctl ke Talos
- **Memilih ukuran kunci** — RSA 2048 atau 3072, kurva P-256 atau Ed25519, dan persiapan menuju algoritma pascakuantum

Memahami matematikanya membuat kesalahan seperti RSA tanpa padding, kunci terlalu kecil, atau Diffie-Hellman tanpa autentikasi lebih mudah dikenali.`,

  feynman: {
    inti: `Bayangkan **gembok yang bisa dibagikan ke siapa saja**. Siapa pun bisa menutupnya, tetapi hanya kamu yang punya kunci pembukanya. Itulah RSA: gembok terbuka adalah kunci publik, dan anak kuncinya adalah kunci privat.

Rahasianya ada pada soal yang **mudah ke satu arah dan sulit ke arah sebaliknya**. Mengalikan dua bilangan prima besar itu cepat. Mencari kembali kedua prima dari hasil kalinya hampir mustahil kalau bilangannya ratusan digit.

Diffie-Hellman seperti **mencampur cat**. Kamu dan temanmu sepakat pada warna dasar di depan umum, masing-masing menambahkan warna rahasia, lalu bertukar campuran. Setelah masing-masing menambahkan lagi warna rahasianya sendiri, kalian berdua mendapat warna akhir yang sama. Orang yang menonton hanya melihat campuran di tengah jalan, dan memisahkan cat yang sudah tercampur sangat sulit.`,
    istilah: [
      { awam: 'gembok yang dibagikan', teknis: 'kunci publik (n, e)' },
      { awam: 'anak kunci yang disimpan sendiri', teknis: 'kunci privat (d)' },
      { awam: 'jam dinding yang berputar kembali ke nol', teknis: 'aritmetika modular' },
      { awam: 'memisahkan cat yang sudah tercampur', teknis: 'masalah logaritma diskret' },
      { awam: 'kunci sekali pakai per percakapan', teknis: 'forward secrecy (kunci efemeral)' }
    ],
    uji: [
      'Kenapa memfaktorkan n berarti membongkar kunci privat RSA?',
      'Kenapa RSA tanpa padding selalu menghasilkan teks sandi yang sama untuk pesan yang sama, dan kenapa itu berbahaya?',
      'Diffie-Hellman tanpa autentikasi rentan terhadap serangan apa?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung kunci RSA kecil dengan tangan dan kode, memeriksa jenis serta ukuran kunci sungguhan, dan menjelaskan pertukaran kunci di sebuah koneksi TLS.',
    alat: ['Python 3', 'OpenSSL', 'ssh-keygen', 'Browser'],
    langkah: [
      { judul: 'Hitung RSA dengan bilangan kecil',
        isi: `Pakai p = 61 dan q = 53, sehingga n = 3233 dan φ = 3120. Pilih e = 17, lalu cari d dengan Euclid diperluas (hasilnya 2753). Enkripsi m = 65 dan pastikan dekripsinya kembali 65.` },
      { judul: 'Pakai pow bawaan Python',
        isi: `\`pow(65, 17, 3233)\` menghitung pemangkatan modular dengan cepat, dan \`pow(17, -1, 3120)\` menghitung invers modular (Python 3.8 ke atas).` },
      { judul: 'Buat kunci sungguhan',
        isi: `\`ssh-keygen -t ed25519\` untuk kunci SSH, atau \`openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:3072\`. Lihat isinya dengan \`openssl pkey -in kunci.pem -text -noout\` dan kenali n, e, p, q, serta d.` },
      { judul: 'Lihat pertukaran kunci di TLS',
        isi: `Jalankan \`openssl s_client -connect example.com:443 -tls1_3\`, lalu cari baris seperti "Server Temp Key: X25519". Itu kunci Diffie-Hellman efemeral untuk koneksi tersebut.` },
      { judul: 'Bandingkan ukuran kunci',
        isi: `Catat panjang kunci publik RSA 3072 bit dan Ed25519 (32 byte). Keduanya ditujukan untuk tingkat keamanan yang setara, sekitar 128 bit.` }
    ],
    cek: [
      'RSA kecil dihitung dengan benar sampai dekripsi kembali ke pesan asli',
      'Kamu bisa menunjukkan n, e, dan d di kunci sungguhan',
      'Pertukaran kunci efemeral terlihat di keluaran s_client',
      'Kamu tahu ukuran kunci yang dianjurkan untuk RSA dan kurva eliptik'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dari jam modular ke gembok publik',

  konsep: `
**Aritmetika modular**

a mod n adalah sisa pembagian a oleh n, seperti jam dinding yang kembali ke 0 setelah 12. Tiga alat dasarnya:

- **FPB dan Euclid diperluas**: menghitung fpb(a, n) sekaligus x dan y dengan a·x + n·y = fpb(a, n). Kalau fpb-nya 1, maka x adalah **invers** a modulo n.
- **Pemangkatan modular cepat** (*square-and-multiply*): a^e mod n dihitung dengan sekitar 2·log₂(e) perkalian, bukan e − 1 perkalian.
- **Uji prima Miller–Rabin**: menguji apakah bilangan besar prima tanpa memfaktorkannya. Setiap putaran yang lolos memperkecil peluang salah.

**Teorema yang membuat RSA bekerja**

Fungsi Euler φ(n) adalah banyaknya bilangan dari 1 sampai n yang relatif prima dengan n. Untuk n = p·q, φ(n) = (p − 1)(q − 1). Teorema Euler mengatakan bahwa kalau fpb(m, n) = 1, maka m^φ(n) ≡ 1 (mod n). Jadi kalau e·d ≡ 1 (mod φ(n)), maka (m^e)^d ≡ m (mod n).

**RSA**

1. Pilih dua prima besar p dan q, lalu hitung n = p·q dan φ = (p − 1)(q − 1)
2. Pilih e, biasanya 65537, dengan fpb(e, φ) = 1
3. Hitung d = e⁻¹ mod φ
4. Kunci publik (n, e), kunci privat d
5. Enkripsi c = m^e mod n, dekripsi m = c^d mod n

Keamanannya bergantung pada sulitnya memfaktorkan n. Siapa pun yang tahu p dan q bisa menghitung φ lalu d.

**Kenapa RSA "buku teks" tidak boleh dipakai langsung**

- **Deterministik**: pesan yang sama selalu menghasilkan sandi yang sama, sehingga penyerang bisa mencocokkan tebakan.
- **Malleable**: c·2^e mod n adalah sandi dari 2m, sehingga sandi bisa diubah tanpa membukanya.

Karena itu, enkripsi RSA selalu memakai padding acak **OAEP**, dan tanda tangan RSA memakai **PSS**.

**Diffie-Hellman**

Kedua pihak sepakat pada prima P dan basis G di depan umum. A memilih rahasia a dan mengirim G^a mod P. B memilih rahasia b dan mengirim G^b mod P. Keduanya lalu menghitung G^(ab) mod P. Penyadap melihat G^a dan G^b, tetapi mencari a dari G^a mod P adalah **masalah logaritma diskret**, yang dianggap sulit untuk parameter yang tepat.

DH sendiri **tidak mengautentikasi** siapa pun. Penyerang di tengah jalan bisa melakukan DH terpisah dengan masing-masing pihak. Di TLS, server menandatangani parameter DH-nya dengan kunci di sertifikatnya, sehingga serangan ini tertutup.

**Forward secrecy, ECC, dan pascakuantum**

- **Forward secrecy**: TLS 1.3 memakai kunci DH baru untuk setiap koneksi, lalu membuangnya. Kalau kunci privat server bocor di kemudian hari, rekaman lalu lintas lama tetap tidak bisa dibuka.
- **Kurva eliptik**: soal logaritma diskret di kurva eliptik lebih sulit per bit. Menurut NIST SP 800-57, kurva 256 bit setara kira-kira dengan RSA 3072 bit.
- **Pascakuantum**: komputer kuantum yang cukup besar akan bisa memfaktorkan dan menghitung logaritma diskret dengan algoritma Shor. NIST menerbitkan standar pengganti pada Agustus 2024: FIPS 203 (ML-KEM) untuk pertukaran kunci, serta FIPS 204 (ML-DSA) dan FIPS 205 (SLH-DSA) untuk tanda tangan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# EUCLID DIPERLUAS: cari x, y dengan a*x + b*y = fpb(a, b)
#   invers(a, m) = x mod m   (kalau fpb = 1)
#
# SQUARE-AND-MULTIPLY: hitung b^e mod m
#   hasil = 1
#   selama e > 0:
#       kalau bit terakhir e = 1: hasil = hasil * b mod m
#       b = b * b mod m
#       e = e >> 1
#
# RSA
#   n = p*q, phi = (p-1)(q-1), d = invers(e, phi)
#   c = m^e mod n,  m = c^d mod n
#
# DIFFIE-HELLMAN
#   A kirim G^a mod P, B kirim G^b mod P
#   kunci bersama = (G^b)^a = (G^a)^b mod P
`,
      penjelasan: `
Contoh kode membangun RSA dengan dua prima sekitar satu juta dan dua juta, sehingga n berukuran 41 bit.

- **Pembuatan kunci**: d dihitung dengan Euclid diperluas, dan e·d mod φ benar-benar 1.
- **Enkripsi dan dekripsi**: pemangkatan dengan e = 65537 hanya butuh 19 perkalian, dan dekripsi dengan d yang 41 bit butuh 58 perkalian, bukan lebih dari 1,3 triliun perkalian kalau dihitung satu per satu. Pesan yang sama dienkripsi dua kali menghasilkan sandi yang sama persis, itulah sifat deterministik RSA buku teks.
- **Serangan faktorisasi**: n 41 bit difaktorkan dengan pembagian percobaan dalam sekejap, dan d yang dihitung ulang penyerang sama persis dengan d asli. Kunci RSA sungguhan berukuran 2048 bit ke atas, dan memfaktorkannya jauh di luar kemampuan algoritma terbaik yang diketahui saat ini.
- **Diffie-Hellman**: kedua pihak hanya mengirim G^a dan G^b, tetapi sampai pada kunci bersama yang sama. Basis G = 5 dan prima sekitar 10¹² dipakai hanya untuk contoh. Penerapan sungguhan memakai grup baku, seperti grup di RFC 7919 atau kurva X25519.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Matematika di balik RSA dan Diffie-Hellman
# (bilangan KECIL supaya bisa diikuti; kunci
#  sungguhan memakai 2048 bit ke atas)
# ============================================
import math


def euclid_diperluas(a, b):
    # mengembalikan (g, x, y) dengan a*x + b*y = g = fpb(a, b)
    if b == 0:
        return a, 1, 0
    g, x, y = euclid_diperluas(b, a % b)
    return g, y, x - (a // b) * y


def invers(a, m):
    g, x, _ = euclid_diperluas(a, m)
    if g != 1:
        raise ValueError("tidak punya invers")
    return x % m


def pangkat_mod(basis, eks, m):
    # square-and-multiply: O(log eks) perkalian
    hasil, kali = 1, 0
    basis %= m
    while eks:
        if eks & 1:
            hasil = hasil * basis % m
            kali += 1
        basis = basis * basis % m
        kali += 1
        eks >>= 1
    return hasil, kali


def prima_mr(n, saksi=(2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37)):
    # Miller-Rabin; dengan 12 saksi ini pasti benar untuk n < 3,3 x 10^24
    if n < 2:
        return False
    for p in saksi:
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in saksi:
        x = pow(a, d, n)
        if x in (1, n - 1):
            continue
        for _ in range(s - 1):
            x = x * x % n
            if x == n - 1:
                break
        else:
            return False
    return True


def prima_berikut(n):
    while not prima_mr(n):
        n += 1
    return n


# --------------------------------------------
# 1. Membuat kunci RSA mainan
# --------------------------------------------
p = prima_berikut(1_000_003)
q = prima_berikut(2_000_029)
n = p * q
phi = (p - 1) * (q - 1)
e = 65537
d = invers(e, phi)
print("--- 1. kunci RSA ---")
print(f"p = {p}, q = {q}")
print(f"n = p*q = {n}  ({n.bit_length()} bit)")
print(f"e = {e}, d = invers e mod phi = {d}")
print(f"cek e*d mod phi = {e * d % phi}")
print()

# --------------------------------------------
# 2. Enkripsi dan dekripsi
# --------------------------------------------
m = 1234567
c, k1 = pangkat_mod(m, e, n)
balik, k2 = pangkat_mod(c, d, n)
print("--- 2. enkripsi dan dekripsi ---")
print(f"pesan m = {m}")
print(f"c = m^e mod n = {c}   ({k1} perkalian)")
print(f"c^d mod n     = {balik}   ({k2} perkalian, bukan {d - 1} kali)")
print(f"enkripsi ulang pesan yang sama: {pangkat_mod(m, e, n)[0]}  <- selalu sama")
print()

# --------------------------------------------
# 3. Kenapa kuncinya harus besar: faktorkan n
# --------------------------------------------
f = next(i for i in range(3, math.isqrt(n) + 1, 2) if n % i == 0)
d_curian = invers(e, (f - 1) * (n // f - 1))
print("--- 3. penyerang memfaktorkan n ---")
print(f"faktor ditemukan: {f} x {n // f}")
print(f"d hasil curian  : {d_curian}  (sama: {d_curian == d})")
print()

# --------------------------------------------
# 4. Diffie-Hellman: sepakat kunci di depan umum
# --------------------------------------------
P = prima_berikut(10 ** 12)
G = 5
rahasia_a, rahasia_b = 123_456_789, 987_654_321
A_pub = pow(G, rahasia_a, P)
B_pub = pow(G, rahasia_b, P)
print("--- 4. Diffie-Hellman ---")
print(f"publik : P = {P}, G = {G}")
print(f"dikirim: A = {A_pub}, B = {B_pub}")
print(f"kunci di sisi A: {pow(B_pub, rahasia_a, P)}")
print(f"kunci di sisi B: {pow(A_pub, rahasia_b, P)}")`
  },

  output: `--- 1. kunci RSA ---
p = 1000003, q = 2000029
n = p*q = 2000035000087  (41 bit)
e = 65537, d = invers e mod phi = 1396821103721
cek e*d mod phi = 1

--- 2. enkripsi dan dekripsi ---
pesan m = 1234567
c = m^e mod n = 1704832003074   (19 perkalian)
c^d mod n     = 1234567   (58 perkalian, bukan 1396821103720 kali)
enkripsi ulang pesan yang sama: 1704832003074  <- selalu sama

--- 3. penyerang memfaktorkan n ---
faktor ditemukan: 1000003 x 2000029
d hasil curian  : 1396821103721  (sama: True)

--- 4. Diffie-Hellman ---
publik : P = 1000000000039, G = 5
dikirim: A = 260629531274, B = 163852702579
kunci di sisi A: 78016043733
kunci di sisi B: 78016043733`,

  proyek: [
    {
      nama: 'Analisis OS Talos Linux (tugas kelompok)',
      isi: `Laporan Talos kami mencatat bahwa Talos dikelola lewat API berbasis gRPC yang diakses dengan \`talosctl\`, dengan **autentikasi mutual TLS**. Ini penerapan langsung dari topik ini.

Di TLS biasa, hanya server yang membuktikan identitasnya. Di mutual TLS, klien juga punya kunci privat dan sertifikat. Saat terhubung, kedua pihak melakukan pertukaran kunci Diffie-Hellman efemeral untuk menyepakati kunci sesi, lalu masing-masing **menandatangani** transkrip jabat tangan dengan kunci privatnya. Server Talos hanya melayani klien yang sertifikatnya diterbitkan oleh CA milik klaster itu sendiri.

Akibatnya, berkas konfigurasi \`talosconfig\` yang berisi kunci privat klien setara dengan akses administrator ke seluruh klaster. Karena Talos tidak punya SSH, kunci itu adalah satu-satunya pintu masuk. Berkas itu harus diperlakukan seperti kata sandi root: tidak boleh masuk repositori, dan disimpan dengan izin berkas yang ketat.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengimplementasikan RSA sendiri dari rumus buku teks.',
      kenapa: 'RSA tanpa padding bersifat deterministik dan malleable, dan implementasi buatan sendiri mudah bocor lewat waktu eksekusi.',
      benar: 'Pakai pustaka yang sudah teruji, dengan OAEP untuk enkripsi dan PSS untuk tanda tangan, atau pilih Ed25519 dan X25519.'
    },
    {
      salah: 'Memakai kunci RSA 1024 bit atau lebih kecil.',
      kenapa: 'RSA 1024 bit tidak lagi memenuhi rekomendasi NIST dan berada dalam jangkauan penyerang yang bersumber daya besar.',
      benar: 'Pakai minimal RSA 2048 bit, lebih baik 3072 bit, atau kurva eliptik 256 bit.'
    },
    {
      salah: 'Melakukan Diffie-Hellman tanpa autentikasi.',
      kenapa: 'Penyerang di tengah jalan bisa menjalankan dua pertukaran terpisah dan membaca semua lalu lintas.',
      benar: 'Ikat pertukaran kunci dengan tanda tangan dari kunci yang diverifikasi lewat sertifikat atau sidik jari yang sudah dikenal.'
    },
    {
      salah: 'Membangkitkan prima dengan sumber acak yang lemah atau dipakai bersama.',
      kenapa: 'Dua kunci RSA yang berbagi satu faktor prima bisa dibongkar dengan menghitung fpb kedua modulusnya. Kasus ini pernah ditemukan pada perangkat jaringan yang membangkitkan kunci saat entropi masih rendah.',
      benar: 'Bangkitkan kunci dengan CSPRNG yang sudah mendapat cukup entropi, memakai alat baku seperti OpenSSL atau ssh-keygen.'
    },
    {
      salah: 'Mengabaikan migrasi pascakuantum karena komputer kuantum belum ada.',
      kenapa: 'Lalu lintas yang direkam hari ini bisa dibuka kelak kalau komputer kuantum yang cukup besar tersedia. Serangan ini dikenal sebagai "simpan sekarang, buka nanti".',
      benar: 'Inventarisasi di mana RSA dan ECC dipakai, dan pantau dukungan ML-KEM, termasuk mode hibrida, di pustaka TLS yang dipakai.'
    }
  ],

  analogi: `Bayangkan **kotak surat di depan rumah dengan celah masuk**.

Siapa pun bisa memasukkan surat lewat celahnya. Itulah **kunci publik**. Hanya kamu yang punya kunci untuk membuka pintunya. Itulah **kunci privat**. Kamu tidak perlu bertemu pengirim untuk bertukar kunci lebih dulu. Celah itu bisa dipasang di depan semua orang.

Sekarang bayangkan dua orang yang ingin membuat **warna cat rahasia** bersama di tengah pasar. Mereka sepakat memakai cat kuning di depan umum. Masing-masing menambahkan warna rahasia ke cat kuning itu, lalu bertukar ember. Setelah masing-masing menambahkan lagi warna rahasianya ke ember yang diterima, kedua ember berisi warna yang sama. Orang-orang di pasar hanya melihat dua ember campuran, dan memisahkan warna yang sudah tercampur sangat sulit. Itulah **Diffie-Hellman**.

Tetapi kalau ada **penipu yang menukar ember di tengah jalan**, kedua orang itu masing-masing berbagi warna dengan si penipu tanpa sadar. Karena itu, setiap ember harus diberi **cap tanda tangan** pemiliknya. Itulah alasan DH selalu dipasangkan dengan autentikasi.`,

  latihan: [
    'Hitung invers 17 modulo 3120 dengan Euclid diperluas, langkah demi langkah.',
    'Hitung 7^13 mod 11 dengan square-and-multiply, dan catat jumlah perkaliannya.',
    'Pada contoh kode, kenapa dekripsi hanya butuh 58 perkalian walaupun d bernilai lebih dari satu triliun?',
    'Jelaskan dua kelemahan RSA buku teks dan padding yang menutupnya.',
    'Gambarkan serangan man-in-the-middle pada Diffie-Hellman tanpa autentikasi, lalu jelaskan bagaimana TLS mencegahnya.',
    'Periksa satu situs dengan openssl s_client dan tuliskan algoritma pertukaran kunci serta jenis kunci sertifikatnya.'
  ],
  kunci: [
    {
      petunjuk: 'Bagi berulang sampai sisanya 1. Lalu susun kembali angka 1 itu dari bawah ke atas.',
      jawab: `**Turun:**

- 3120 = 183 × 17 + 9
- 17 = 1 × 9 + 8
- 9 = 1 × 8 + 1

**Naik:**

- 1 = 9 − 8
- 1 = 9 − (17 − 9) = 2 × 9 − 17
- 1 = 2 × (3120 − 183 × 17) − 17 = 2 × 3120 − **367** × 17

Inversnya −367, atau 3120 − 367 = **2753**.`,
      bahasa: 'python',
      kode: `def euclid(a, b, dalam=0):
    if b == 0: return a, 1, 0
    g, x, y = euclid(b, a % b, dalam + 1)
    hasil = g, y, x - a // b * y
    print(f"{'  ' * dalam}{a} dan {b}: {g} = {hasil[1]} x {a} + {hasil[2]} x {b}")
    return hasil
g, x, _ = euclid(17, 3120)
print("invers:", x % 3120, "| periksa:", 17 * (x % 3120) % 3120)`,
      keluaran: `        8 dan 1: 1 = 0 x 8 + 1 x 1
      9 dan 8: 1 = 1 x 9 + -1 x 8
    17 dan 9: 1 = -1 x 17 + 2 x 9
  3120 dan 17: 1 = 2 x 3120 + -367 x 17
17 dan 3120: 1 = -367 x 17 + 2 x 3120
invers: 2753 | periksa: 1`,
      catatan: 'Angka 17, 3120, dan 2753 itu contoh RSA klasik dengan p = 61 dan q = 53. Kunci privatnya 2753.'
    },
    {
      petunjuk: 'Tulis 13 sebagai biner: 1101. Setiap bit dikuadratkan, dan bit 1 dikali 7.',
      jawab: `13 = 1101 dalam biner. Mulai dari bit paling kiri:

| Bit | Kuadratkan | Kalikan 7 kalau bitnya 1 |
|---|---|---|
| 1 | — | 7 |
| 1 | 7² = 49 ≡ 5 | 5 × 7 = 35 ≡ 2 |
| 0 | 2² = 4 | — |
| 1 | 4² = 16 ≡ 5 | 5 × 7 = 35 ≡ **2** |

**Hasilnya 2**, dengan 3 pengkuadratan + 2 perkalian = **5 perkalian**, bukan 12.

**Pemeriksaan lain, dengan teorema Fermat:** 7¹⁰ ≡ 1 (mod 11), jadi 7¹³ ≡ 7³ = 343 = 31 × 11 + 2 ≡ 2.

**Yang membuatnya mungkin** adalah mengambil sisa di setiap langkah. Bilangannya tidak pernah lebih besar dari 10 × 10.`
    },
    {
      petunjuk: 'Berapa **bit** panjangnya d? Setiap bit satu pengkuadratan, dan setiap bit 1 satu perkalian lagi.',
      bahasa: 'python',
      kode: `d = 1396821103721
print("panjang d:", d.bit_length(), "bit, yang bernilai 1:", bin(d).count("1"))
print("perkalian:", d.bit_length() + bin(d).count("1"))
for bit in (41, 2048, 4096):
    print(f"d sepanjang {bit:>4} bit: rata-rata {bit * 3 // 2:,} perkalian")`,
      keluaran: `panjang d: 41 bit, yang bernilai 1: 17
perkalian: 58
d sepanjang   41 bit: rata-rata 61 perkalian
d sepanjang 2048 bit: rata-rata 3,072 perkalian
d sepanjang 4096 bit: rata-rata 6,144 perkalian`,
      catatan: `Banyaknya langkah bergantung pada **panjang** d, bukan besarnya. Menggandakan d hanya menambah satu langkah.

Itulah ketimpangan yang membuat RSA mungkin: pemilik kunci hanya butuh beberapa ribu perkalian, sedangkan yang tidak punya kunci harus memfaktorkan bilangan 2048 bit.

**Bahaya yang bersembunyi di situ:** waktu yang dibutuhkan bergantung pada banyaknya bit 1. Penyerang yang bisa mengukur waktunya dengan teliti mendapat petunjuk tentang d. Karena itu pustaka sungguhan memakai cara yang waktunya selalu sama.`
    },
    {
      petunjuk: 'Enkripsi pesan yang sama dua kali. Lalu kalikan sandinya dengan 2ᵉ.',
      bahasa: 'python',
      kode: `p, q, e = 1000003, 2000029, 65537
n = p * q; d = pow(e, -1, (p - 1) * (q - 1))
E = lambda m: pow(m, e, n)
sadap = E(4821)
print("1. menebak PIN dari sandinya saja:", next(m for m in range(10000) if E(m) == sadap))
harga = E(50000)
diubah = harga * E(2) % n
print("2. dikali E(2) tanpa membuka     :", pow(diubah, d, n))`,
      keluaran: `1. menebak PIN dari sandinya saja: 4821
2. dikali E(2) tanpa membuka     : 100000`,
      catatan: `1. **Deterministik.** Pesan yang sama selalu menghasilkan sandi yang sama. Untuk pesan yang kemungkinannya sedikit, penyerang tinggal mengenkripsi semuanya dengan kunci publik, lalu mencocokkan
2. **Bisa diubah** (*malleable*). E(a) × E(b) = E(a × b). Penyerang menggandakan harganya tanpa pernah tahu isinya

**Penutupnya:** untuk enkripsi, **OAEP**. Untuk tanda tangan, **PSS**. Keduanya mencampur bilangan acak dan hash ke dalam pesannya. Yang pertama hilang karena sandinya berbeda setiap kali. Yang kedua hilang karena hasil yang diubah tidak lagi punya susunan padding yang benar.`
    },
    {
      petunjuk: 'Penyerang di tengah membuat **dua** kunci: satu dengan Ani, satu dengan Budi. Apa yang tidak bisa dilakukan keduanya?',
      bahasa: 'python',
      kode: `P, G = 1000000000039, 5
ani, budi, tengah = 123456789, 987654321, 555555555
kirim = lambda x: pow(G, x, P)
# Penyerang menahan kiriman keduanya, lalu mengirim miliknya sendiri
kunci_ani = pow(kirim(tengah), ani, P)
kunci_budi = pow(kirim(tengah), budi, P)
print("Ani dan Budi punya kunci yang sama  :", kunci_ani == kunci_budi)
print("penyerang punya kunci Ani dan Budi  :", pow(kirim(ani), tengah, P) == kunci_ani, pow(kirim(budi), tengah, P) == kunci_budi)`,
      keluaran: `Ani dan Budi punya kunci yang sama  : False
penyerang punya kunci Ani dan Budi  : True True`,
      catatan: `Penyerang membuka pesan Ani dengan kunci pertama, membacanya, mengenkripsinya lagi dengan kunci kedua, lalu meneruskannya. Keduanya merasa sambungannya aman, dan memang aman: aman **sampai ke penyerang**.

**Bagaimana TLS mencegahnya:** server **menandatangani** seluruh percakapan pembukanya, termasuk nilai DH-nya, dengan kunci di sertifikatnya. Penyerang bisa mengganti nilai DH-nya, tetapi tidak bisa membuat tanda tangan yang cocok dengan nama situs itu.

**Yang membuatnya runtuh lagi:** pengguna yang menekan "tetap lanjutkan" saat peringatan sertifikat muncul.`
    },
    {
      petunjuk: `Tambahkan \`echo |\` di depannya supaya tidak menunggu ketikan. Cari baris "Negotiated" atau "Temp Key".`,
      jawab: `**Perintahnya:**

\`echo | openssl s_client -connect example.com:443 -servername example.com\`

**Hasil untuk example.com** (Desember 2026, OpenSSL 3.5):

| Baris | Isinya | Artinya |
|---|---|---|
| Protocol | TLSv1.3 | versinya |
| Negotiated TLS1.3 group | X25519MLKEM768 | pertukaran kunci: X25519 **digabung** dengan ML-KEM |
| Cipher | TLS_AES_256_GCM_SHA384 | enkripsi datanya |
| Peer signature type | ecdsa_secp256r1_sha256 | jenis kunci sertifikatnya: ECDSA P-256 |

**Baris kedua yang menarik.** ML-KEM adalah pertukaran kunci yang tahan terhadap komputer kuantum. Digabung dengan cara lama, supaya kalau salah satunya ternyata lemah, yang lain masih melindungi.

Versi OpenSSL yang lebih lama menampilkan baris "Server Temp Key: X25519" dan tidak mengenal ML-KEM. Hasil untuk situs pilihanmu bisa berbeda, dan bisa berubah kapan saja.`
    }
  ]
});

TOPICS.push({
  id: 'kripto-tanda-tangan',
  judul: 'Tanda Tangan Digital, Sertifikat & PKI',
  kategori: 'kriptografi',
  tag: ['tanda tangan digital', 'RSA-PSS', 'ECDSA', 'Ed25519', 'X.509', 'CA', 'rantai kepercayaan', 'pencabutan', 'Certificate Transparency', 'Secure Boot', 'SBAT'],
  ringkas: 'Tanda tangan digital membuktikan siapa pembuat sebuah data dan bahwa data itu tidak berubah; sertifikat dan PKI menjawab pertanyaan berikutnya, yaitu dari mana kita tahu kunci publik itu benar milik orang tersebut.',

  fungsi: `**Membuktikan asal dan keutuhan data dengan cara yang bisa diperiksa siapa pun, serta memahami rantai kepercayaan di balik HTTPS, pembaruan perangkat lunak, dan Secure Boot.**

Terpakai di:

- **HTTPS** — sertifikat situs ditandatangani CA yang dipercaya browser
- **Pembaruan dan paket perangkat lunak** — APT, npm, aplikasi Android, dan driver Windows memeriksa tanda tangan sebelum dipasang
- **Secure Boot** — firmware hanya menjalankan bootloader dan kernel yang tanda tangannya sah
- **Dokumen elektronik** — sertifikat, ijazah, dan kontrak yang bisa diverifikasi keasliannya

MAC hanya bisa diperiksa oleh pihak yang memegang kunci rahasia yang sama. Tanda tangan bisa diperiksa oleh siapa pun yang punya kunci publik, dan hanya pemilik kunci privat yang bisa membuatnya.`,

  feynman: {
    inti: `Tanda tangan digital seperti **stempel resmi yang hanya dimiliki satu kantor**, tetapi bentuk cetakannya dipajang di mana-mana. Siapa pun bisa mencocokkan cetakan di dokumen dengan contoh yang dipajang. Tidak ada yang bisa membuat cetakan baru tanpa memegang stempelnya. Kalau satu huruf dokumen diubah, cetakannya tidak cocok lagi, karena yang distempel adalah sidik jari (hash) seluruh dokumen.

Pertanyaan berikutnya: dari mana kamu tahu contoh cetakan yang dipajang itu asli? Karena **kantor yang lebih tinggi** menstempel contoh itu. Contoh milik kantor yang lebih tinggi distempel kantor yang lebih tinggi lagi, sampai ke **akar** yang kamu percayai sejak awal. Itulah sertifikat dan **rantai kepercayaan**.`,
    istilah: [
      { awam: 'stempel yang hanya dimiliki satu kantor', teknis: 'kunci privat penanda tangan' },
      { awam: 'contoh cetakan yang dipajang', teknis: 'kunci publik' },
      { awam: 'contoh cetakan yang distempel kantor atasan', teknis: 'sertifikat X.509' },
      { awam: 'kantor paling atas yang dipercaya', teknis: 'root CA / trust anchor' },
      { awam: 'pengumuman stempel yang dicabut', teknis: 'CRL, OCSP, daftar pencabutan' }
    ],
    uji: [
      'Apa yang dijamin tanda tangan digital tetapi tidak dijamin MAC?',
      'Kalau penyerang menandatangani ulang sertifikat palsu dengan kuncinya sendiri, kenapa verifikasi tetap gagal?',
      'Kenapa daftar pencabutan dibutuhkan walaupun sertifikat sudah punya tanggal kedaluwarsa?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menandatangani dan memverifikasi data dengan Ed25519, membaca sertifikat X.509 sebuah situs, dan menelusuri rantai kepercayaannya sampai ke akar.',
    alat: ['Python 3 dengan pustaka cryptography', 'OpenSSL', 'Browser'],
    langkah: [
      { judul: 'Tanda tangani data',
        isi: `\`from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey\`, lalu \`kunci = Ed25519PrivateKey.generate()\` dan \`ttd = kunci.sign(data)\`.` },
      { judul: 'Verifikasi dan rusak datanya',
        isi: `\`kunci.public_key().verify(ttd, data)\` tidak mengembalikan apa-apa kalau sah. Ubah satu byte data, lalu panggil lagi. Hasilnya harus \`InvalidSignature\`.` },
      { judul: 'Baca sertifikat sebuah situs',
        isi: `\`openssl s_client -connect example.com:443 -showcerts\`. Simpan sertifikat pertama, lalu \`openssl x509 -in situs.pem -text -noout\`. Cari Subject, Issuer, Validity, Subject Alternative Name, dan Public Key Algorithm.` },
      { judul: 'Telusuri rantainya',
        isi: `Issuer sertifikat situs adalah Subject sertifikat berikutnya. Ikuti terus sampai sertifikat yang Subject dan Issuer-nya sama, yaitu root CA yang ada di penyimpanan sertifikat sistem operasi atau browser.` },
      { judul: 'Cek log transparansi',
        isi: `Cari domain itu di layanan pencarian Certificate Transparency seperti crt.sh. Semua sertifikat yang pernah diterbitkan untuk domain tersebut tercatat secara publik.` }
    ],
    cek: [
      'Tanda tangan sah lolos dan data yang diubah ditolak',
      'Kamu bisa menunjuk Subject, Issuer, masa berlaku, dan SAN di sebuah sertifikat',
      'Rantai ditelusuri sampai root CA',
      'Kamu tahu di mana memeriksa sertifikat yang pernah diterbitkan untuk sebuah domain'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — tanda tangan, sertifikat, dan rantai',

  konsep: `
**Tanda tangan dan MAC**

| Aspek | MAC (HMAC) | Tanda tangan digital |
|---|---|---|
| Kunci | satu kunci rahasia bersama | kunci privat untuk menandatangani, kunci publik untuk memeriksa |
| Siapa bisa memeriksa | hanya pemegang kunci rahasia | siapa pun yang punya kunci publik |
| Siapa bisa membuat | semua pemegang kunci rahasia | hanya pemilik kunci privat |
| Nirsangkal (non-repudiation) | tidak, karena penerima juga bisa membuatnya | ya, secara teknis |
| Kecepatan | sangat cepat | lebih lambat |

**Cara kerja: hash lalu tandatangani**

Data dihash dulu, lalu hash-nya ditandatangani dengan kunci privat. Pemeriksa menghitung hash yang sama dan memeriksanya dengan kunci publik. Karena yang ditandatangani adalah hash, keamanan tanda tangan juga bergantung pada ketahanan hash terhadap tabrakan.

**Skema yang dipakai**

| Skema | Dasar | Catatan |
|---|---|---|
| RSA-PSS | faktorisasi | padding acak; RSA tanpa padding tidak aman |
| ECDSA | logaritma diskret kurva eliptik | butuh nonce acak per tanda tangan; nonce yang berulang membocorkan kunci privat |
| Ed25519 | kurva Edwards | nonce diturunkan secara deterministik dari kunci dan pesan, sehingga kesalahan nonce ECDSA tidak bisa terjadi |
| ML-DSA (FIPS 204) | kisi (lattice) | standar pascakuantum NIST 2024 |

Kebocoran nonce ECDSA pernah terjadi sungguhan. Konsol game yang memakai nilai nonce sama untuk setiap tanda tangan membuat kunci privat pembuatnya bisa dihitung dari dua tanda tangan saja.

**Sertifikat X.509 (RFC 5280)**

Sertifikat adalah dokumen yang mengikat **identitas** dengan **kunci publik**, lalu ditandatangani penerbitnya. Field pentingnya:

- **Subject** dan **Subject Alternative Name**: identitas pemilik, misalnya nama domain
- **Issuer**: siapa yang menandatangani
- **Validity**: rentang tanggal berlaku
- **Public Key**: kunci publik pemilik
- **Key Usage** dan **Basic Constraints**: untuk apa kunci itu boleh dipakai, dan apakah ia boleh menerbitkan sertifikat lain

**Rantai kepercayaan dan PKI**

Verifikator memeriksa tanda tangan setiap sertifikat dengan kunci publik penerbitnya, naik terus sampai ke **root CA** yang sudah dipercaya sejak awal karena tersimpan di sistem operasi atau browser. Root CA biasanya tidak menandatangani sertifikat situs secara langsung. Ia menandatangani **CA perantara**, dan kunci root disimpan offline.

**Kalau kunci privat bocor**

Sertifikat bisa dicabut sebelum kedaluwarsa. Mekanisme klasiknya **CRL** (daftar sertifikat yang dicabut) dan **OCSP** (bertanya status satu sertifikat). Keduanya punya kelemahan praktis, sehingga industri bergerak ke **sertifikat berumur pendek**. Selain itu, **Certificate Transparency** mewajibkan sertifikat situs publik dicatat di log yang bisa diaudit, sehingga penerbitan yang keliru bisa ketahuan.

Mekanisme serupa ada di Secure Boot. **SBAT** memberi setiap komponen boot nomor generasi. Kalau versi lama ternyata rentan, nomor generasi minimum dinaikkan sehingga semua versi lama ditolak sekaligus, tanpa harus mencabut sertifikat penandatangannya satu per satu.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# TANDA TANGAN (hash-then-sign)
#   h   = SHA256(kanonik(data))
#   ttd = Tandatangani(kunci_privat, h)
#   sah = Verifikasi(kunci_publik, h, ttd)
#
# RANTAI SERTIFIKAT
#   akar (sudah dipercaya)
#     -> menandatangani sertifikat penerbit (subjek + kunci publik penerbit)
#       -> penerbit menandatangani dokumen
#
#   periksa(dokumen):
#     1. ttd_CA atas sertifikat penerbit sah?  pakai kunci publik AKAR
#     2. ttd penerbit atas dokumen sah?        pakai kunci dari SERTIFIKAT
#     keduanya sah -> dokumen asli dari subjek di sertifikat
`,
      penjelasan: `
Contoh kode memakai RSA tanpa padding dan bilangan prima ratusan bit. Itu cukup untuk memperlihatkan alurnya, tetapi tidak aman untuk dipakai sungguhan.

**Bagian pertama** meniru sertifikat pelatihan. Data dikanonikkan dengan JSON yang kuncinya diurutkan, sehingga data yang sama selalu menghasilkan teks yang sama, dan teks itulah yang dihash. Tanda tangan penerbit lolos verifikasi. Begitu nama diganti, verifikasi gagal. Penyerang yang menandatangani ulang data palsu dengan kunci miliknya sendiri juga gagal, karena pemeriksa memakai kunci publik **penerbit**, bukan kunci yang dibawa penyerang.

**Bagian kedua** menjawab pertanyaan lanjutannya: bagaimana pemeriksa tahu kunci publik penerbit itu asli? Sebuah CA menandatangani pasangan subjek dan kunci publik penerbit. Pemeriksa hanya perlu memercayai kunci CA. Sertifikat asli dinyatakan sah, dokumen yang diubah ditolak, dan **sertifikat kunci tiruan** atas nama penerbit yang sama juga ditolak, karena CA tidak pernah menandatanganinya.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Tanda tangan digital dan rantai sertifikat
# (RSA tanpa padding, hanya untuk BELAJAR; di
#  aplikasi pakai Ed25519 atau RSA-PSS dari pustaka)
# ============================================
import hashlib
import json

SAKSI = (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71)


def prima_mr(n):
    for p in SAKSI:
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in SAKSI:
        x = pow(a, d, n)
        if x in (1, n - 1):
            continue
        for _ in range(s - 1):
            x = x * x % n
            if x == n - 1:
                break
        else:
            return False
    return True


def prima_berikut(n):
    n |= 1
    while not prima_mr(n):
        n += 2
    return n


def buat_kunci(awal_p, awal_q, e=65537):
    p, q = prima_berikut(awal_p), prima_berikut(awal_q)
    d = pow(e, -1, (p - 1) * (q - 1))
    return {"n": p * q, "e": e}, {"n": p * q, "d": d}


def sidik(data):
    teks = json.dumps(data, sort_keys=True, separators=(",", ":"))
    return int.from_bytes(hashlib.sha256(teks.encode()).digest(), "big")


def tanda_tangan(privat, data):
    return pow(sidik(data), privat["d"], privat["n"])


def verifikasi(publik, data, ttd):
    return pow(ttd, publik["e"], publik["n"]) == sidik(data)


# --------------------------------------------
# 1. Penerbit menandatangani sertifikat
# --------------------------------------------
pub_penerbit, priv_penerbit = buat_kunci(3 ** 90, 5 ** 60)
print(f"--- 1. kunci penerbit: n {pub_penerbit['n'].bit_length()} bit ---")

sertifikat = {"nomor": "SRT-001", "nama": "Peserta Contoh", "program": "Pelatihan Python",
              "penerbit": "Lembaga Contoh", "tanggal": "2026-12-12"}
ttd = tanda_tangan(priv_penerbit, sertifikat)
print("tanda tangan (potongan):", hex(ttd)[:26] + "...")
print("verifikasi asli         :", verifikasi(pub_penerbit, sertifikat, ttd))

palsu = dict(sertifikat, nama="Orang Lain")
print("nama diganti            :", verifikasi(pub_penerbit, palsu, ttd))

# Penyerang punya kunci sendiri dan menandatangani ulang
pub_penyerang, priv_penyerang = buat_kunci(7 ** 70, 11 ** 55)
ttd_palsu = tanda_tangan(priv_penyerang, palsu)
print("ditandatangani ulang    :", verifikasi(pub_penerbit, palsu, ttd_palsu),
      "(diperiksa dengan kunci publik penerbit)")
print()

# --------------------------------------------
# 2. Dari mana kita tahu kunci publik penerbit asli?
#    Sebuah otoritas (CA) menandatangani kunci itu.
# --------------------------------------------
pub_ca, priv_ca = buat_kunci(13 ** 52, 17 ** 48)
sert_penerbit = {"subjek": "Lembaga Contoh", "n": pub_penerbit["n"], "e": pub_penerbit["e"]}
ttd_ca = tanda_tangan(priv_ca, sert_penerbit)


def periksa_rantai(kunci_akar, sert_kunci, ttd_kunci, dokumen, ttd_dok):
    if not verifikasi(kunci_akar, sert_kunci, ttd_kunci):
        return "DITOLAK: kunci penerbit tidak ditandatangani CA"
    kunci = {"n": sert_kunci["n"], "e": sert_kunci["e"]}
    if not verifikasi(kunci, dokumen, ttd_dok):
        return "DITOLAK: tanda tangan dokumen tidak cocok"
    return "SAH: " + sert_kunci["subjek"]


print("--- 2. rantai kepercayaan ---")
print("sertifikat asli          :", periksa_rantai(pub_ca, sert_penerbit, ttd_ca, sertifikat, ttd))
print("sertifikat diubah        :", periksa_rantai(pub_ca, sert_penerbit, ttd_ca, palsu, ttd))
sert_tiruan = {"subjek": "Lembaga Contoh", "n": pub_penyerang["n"], "e": pub_penyerang["e"]}
print("kunci penerbit tiruan    :", periksa_rantai(pub_ca, sert_tiruan, ttd_ca, palsu, ttd_palsu))`
  },

  output: `--- 1. kunci penerbit: n 282 bit ---
tanda tangan (potongan): 0x2541f6f73a1ec5a89ca87b1d...
verifikasi asli         : True
nama diganti            : False
ditandatangani ulang    : False (diperiksa dengan kunci publik penerbit)

--- 2. rantai kepercayaan ---
sertifikat asli          : SAH: Lembaga Contoh
sertifikat diubah        : DITOLAK: tanda tangan dokumen tidak cocok
kunci penerbit tiruan    : DITOLAK: kunci penerbit tidak ditandatangani CA`,

  proyek: [
    {
      nama: 'SertiChain: verifikasi sertifikat (Flask, SQLite, rantai sendiri)',
      isi: `Contoh kode di atas adalah langkah lanjutan yang paling penting untuk SertiChain. Saat ini, SertiChain membuktikan bahwa data sertifikat **tidak berubah sejak dicatat di rantai**, tetapi tidak membuktikan **siapa yang mencatatnya**. Seperti dibahas di topik sandi klasik, siapa pun yang punya kodenya bisa membuat rantai baru yang tampak sah.

Dengan tanda tangan digital, alurnya berubah:

1. Lembaga penerbit punya pasangan kunci. Kunci publiknya diumumkan, atau lebih baik disertifikasi pihak tepercaya.
2. Saat menerbitkan, sidik jari sertifikat yang sudah dihitung SertiChain **ditandatangani** dengan kunci privat penerbit, dan tanda tangannya disimpan bersama blok.
3. Halaman verifikasi memeriksa tiga hal: hash cocok dengan data, rantai utuh, **dan tanda tangan sah untuk kunci publik penerbit**.

Rantai tetap berguna sebagai catatan urutan waktu yang sulit diubah. Tanda tangan menambahkan hal yang tidak bisa diberikan rantai tanpa kunci, yaitu bukti asal.`
    },
    {
      nama: 'Analisis OS Talos Linux (tugas kelompok)',
      isi: `Laporan Talos kami membongkar section \`.sbat\` di berkas EFI Talos. Isinya tiga baris: versi format SBAT, komponen \`systemd-stub\` dari systemd versi 259, dan varian Talos \`259.5-talos\`. Laporan itu menjelaskan bahwa kalau stub ini kelak terbukti rentan, generasi minimumnya bisa dinaikkan lewat daftar pencabutan SBAT, sehingga versi lama ditolak tanpa menunggu setiap mesin diperbarui.

Laporan itu juga mencatat temuan yang jujur: section \`.pcrsig\` dan \`.pcrpkey\`, yang menurut spesifikasi UKI membawa nilai PCR 11 yang diharapkan beserta **tanda tangannya** dan kunci publiknya, tidak ditemukan pada berkas yang dianalisis. Dugaan kami, keduanya hanya ada di image varian Secure Boot, dan itu masih perlu dikonfirmasi dengan membandingkan kedua varian. Ini contoh tanda tangan digital di luar dokumen: yang ditandatangani adalah nilai hash keadaan boot yang dianggap sah.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai hash saja untuk membuktikan keaslian dokumen.',
      kenapa: 'Siapa pun bisa menghitung hash. Penyerang yang mengubah dokumen cukup menghitung hash baru.',
      benar: 'Tandatangani hash dengan kunci privat penerbit, dan verifikasi dengan kunci publik yang didapat dari jalur tepercaya.'
    },
    {
      salah: 'Memverifikasi tanda tangan dengan kunci publik yang dikirim bersama dokumen.',
      kenapa: 'Penyerang tinggal menyertakan kunci publiknya sendiri, dan verifikasi pasti lolos.',
      benar: 'Ambil kunci publik dari sertifikat yang rantainya sampai ke akar tepercaya, atau dari sumber yang sudah ditetapkan sebelumnya.'
    },
    {
      salah: 'Mematikan verifikasi sertifikat TLS agar error hilang, misalnya verify=False.',
      kenapa: 'Koneksi tetap terenkripsi, tetapi tidak ada lagi jaminan pihak di seberang adalah server yang benar. Penyerang di tengah jalan bisa menyamar.',
      benar: 'Perbaiki penyebabnya, misalnya pasang CA perantara yang hilang di server atau tambahkan CA internal ke penyimpanan tepercaya.'
    },
    {
      salah: 'Menandatangani data yang belum dikanonikkan.',
      kenapa: 'JSON yang sama bisa ditulis dengan urutan kunci atau spasi berbeda, sehingga hash-nya berbeda dan verifikasi gagal tanpa ada perubahan isi.',
      benar: 'Tetapkan bentuk kanonik, misalnya JSON dengan kunci terurut dan tanpa spasi, atau tanda tangani byte persis yang disimpan.'
    },
    {
      salah: 'Membuat nonce ECDSA sendiri atau memakai ulang nonce.',
      kenapa: 'Dua tanda tangan dengan nonce yang sama cukup untuk menghitung kunci privat.',
      benar: 'Pakai Ed25519, atau ECDSA dengan nonce deterministik RFC 6979 dari pustaka yang teruji.'
    }
  ],

  analogi: `Bayangkan **ijazah dengan stempel kampus**.

Stempel itu hanya ada satu dan disimpan di bagian akademik. Itulah **kunci privat**. Bentuk cetakan stempel bisa dilihat siapa pun di dokumen resmi lain. Itulah **kunci publik**. Kalau seseorang mengganti nama di ijazah, cetakan stempel tidak lagi menutupi tulisan yang sama, dan pemalsuannya ketahuan.

Lalu perusahaan yang menerima ijazah bertanya: dari mana kami tahu cetakan stempel ini benar milik kampus itu? Kementerian punya **daftar resmi kampus beserta contoh stempelnya**, dan daftar itu distempel kementerian. Perusahaan cukup memercayai stempel kementerian. Itulah **sertifikat dan rantai kepercayaan**.

Kalau stempel kampus dicuri, kementerian mengumumkan bahwa **stempel lama tidak berlaku sejak tanggal tertentu**. Itulah **pencabutan**. Dan kalau setiap penerbitan ijazah wajib dicatat di **buku besar yang bisa dibaca umum**, ijazah palsu yang diterbitkan diam-diam akan ketahuan. Itulah **Certificate Transparency**.`,

  latihan: [
    'Bandingkan MAC dan tanda tangan digital dari sisi kunci, pemeriksa, dan nirsangkal.',
    'Kenapa keamanan tanda tangan juga bergantung pada ketahanan fungsi hash terhadap tabrakan?',
    'Pada contoh kode, kenapa sertifikat kunci tiruan atas nama "Lembaga Contoh" ditolak?',
    'Baca sertifikat sebuah situs dengan OpenSSL, lalu tuliskan Subject, Issuer, masa berlaku, SAN, dan algoritma kuncinya.',
    'Jelaskan perbedaan CRL, OCSP, dan sertifikat berumur pendek sebagai cara menangani kunci yang bocor.',
    'Rancang alur penandatanganan dan verifikasi untuk SertiChain, termasuk dari mana pemeriksa mendapat kunci publik penerbit.'
  ],
  kunci: [
    {
      petunjuk: 'Berapa kuncinya, siapa yang bisa memeriksa, dan bisakah pembuatnya menyangkal?',
      jawab: `| | MAC | Tanda tangan digital |
|---|---|---|
| **Kunci** | satu, dipakai bersama | privat untuk membuat, publik untuk memeriksa |
| **Pemeriksa** | hanya pemegang kunci rahasia | siapa pun |
| **Nirsangkal** | tidak. Penerima juga bisa membuatnya | ya, selama kunci privatnya hanya dipegang pemiliknya |
| **Kecepatan** | sangat cepat | jauh lebih lambat |

**Memilihnya:**

- Dua server milikmu yang saling mengirim webhook → **MAC**
- Sertifikat yang harus bisa diperiksa orang yang tidak pernah kamu kenal → **tanda tangan digital**

**"Nirsangkal" punya batas.** Secara teknis ia membuktikan kunci itu yang menandatangani, bukan bahwa pemiliknya yang menekan tombolnya. Kalau laptopnya dicuri, keduanya berbeda.`
    },
    {
      petunjuk: 'Yang ditandatangani bukan dokumennya, melainkan hash-nya. Apa akibatnya kalau dua dokumen punya hash yang sama?',
      jawab: 'Karena yang ditandatangani adalah **hash**-nya. Dua dokumen dengan hash yang sama memiliki tanda tangan yang sama.',
      bahasa: 'python',
      kode: `import hashlib
hash_lemah = lambda t: hashlib.sha256(t.encode()).hexdigest()[:5]          # sengaja hanya 20 bit
n, d, e = 3233, 2753, 17                                                    # RSA mainan
ttd = lambda t: [pow(ord(c), d, n) for c in hash_lemah(t)]
sah = lambda t, s: [pow(x, e, n) for x in s] == [ord(c) for c in hash_lemah(t)]
wajar = {hash_lemah(t): t for t in (f"Pinjam 1 juta, dikembalikan 1 Maret. Ref {i}" for i in range(4000))}
jahat = next(t for t in (f"Pinjam 90 juta, dikembalikan 1 Maret. Ref {i}" for i in range(9999)) if hash_lemah(t) in wajar)
baik = wajar[hash_lemah(jahat)]
s = ttd(baik)
print("ditandatangani :", baik, "->", sah(baik, s))
print("dipindahkan ke :", jahat, "->", sah(jahat, s))`,
      keluaran: `ditandatangani : Pinjam 1 juta, dikembalikan 1 Maret. Ref 1847 -> True
dipindahkan ke : Pinjam 90 juta, dikembalikan 1 Maret. Ref 185 -> True`,
      catatan: `**Penyerangnya yang menyiapkan kedua dokumennya.** Ia membuat ribuan variasi yang bunyinya sama saja, sampai ada sepasang yang hash-nya kembar. Kamu hanya melihat yang wajar.

Itu sudah pernah terjadi sungguhan. Pada 2008, peneliti memakai tabrakan MD5 untuk membuat sertifikat penerbit palsu yang diterima semua peramban.`
    },
    {
      petunjuk: 'Kunci tiruan itu punya nama yang benar. Siapa yang menandatangani sertifikat kuncinya?',
      jawab: `Karena program tidak memeriksa **nama**-nya, melainkan **tanda tangan CA** pada sertifikat kunci itu.

\`periksa_rantai\` berjalan dalam dua langkah:

1. Apakah sertifikat kunci penerbit ditandatangani CA? Sertifikat tiruan ditandatangani penyerang sendiri, sehingga **gagal di sini**
2. Baru setelah itu, apakah dokumennya ditandatangani kunci penerbit?

**Kalau langkah pertama dilewati,** tiruannya lolos sempurna: namanya benar, dan tanda tangan dokumennya cocok dengan kunci yang disertakan. Semuanya cocok satu sama lain, karena semuanya buatan orang yang sama.

**Pelajarannya:** kunci publik yang datang **bersama** dokumennya tidak membuktikan apa pun. Kepercayaan harus dimulai dari sesuatu yang sudah kamu miliki sebelumnya, dan di sini itu adalah kunci publik CA.`
    },
    {
      petunjuk: `Sambungkan dua perintah: \`s_client\` mengambil sertifikatnya, dan \`x509\` membacanya.`,
      jawab: `**Untuk situs sungguhan:**

\`echo | openssl s_client -connect example.com:443 -servername example.com | openssl x509 -noout -subject -issuer -dates -ext subjectAltName\`

**Latihan tanpa internet,** dengan sertifikat yang dibuat sendiri:`,
      bahasa: 'bash',
      kode: `export MSYS_NO_PATHCONV=1
openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:P-256 -noenc -days 90 -keyout kunci.pem -out sert.pem \\
  -subj "/O=Lembaga Contoh/CN=toko.contoh.test" -addext "subjectAltName=DNS:toko.contoh.test,DNS:www.contoh.test" 2>/dev/null
openssl x509 -in sert.pem -noout -subject -issuer -ext subjectAltName
openssl x509 -in sert.pem -noout -text | grep -E "Public-Key|NIST CURVE" | sed 's/^ *//'
openssl x509 -in sert.pem -noout -checkend $((80*86400)) > /dev/null && echo "masih berlaku 80 hari lagi: ya"
openssl x509 -in sert.pem -noout -checkend $((100*86400)) > /dev/null || echo "masih berlaku 100 hari lagi: tidak"`,
      keluaran: `subject=O=Lembaga Contoh, CN=toko.contoh.test
issuer=O=Lembaga Contoh, CN=toko.contoh.test
X509v3 Subject Alternative Name: 
    DNS:toko.contoh.test, DNS:www.contoh.test
Public-Key: (256 bit)
NIST CURVE: P-256
masih berlaku 80 hari lagi: ya
masih berlaku 100 hari lagi: tidak`,
      catatan: `**Yang perlu diperhatikan:** di sini Subject dan Issuer **sama**. Artinya ia menandatangani dirinya sendiri, dan peramban akan menolaknya. Pada situs sungguhan keduanya berbeda.

**Peramban memeriksa SAN, bukan CN.** Kalau alamat yang dibuka tidak ada di daftar SAN, sertifikatnya ditolak walaupun CN-nya benar.

\`-checkend\` sangat berguna untuk pemantauan: jalankan setiap hari, dan kirim peringatan kalau sisanya kurang dari 14 hari.`
    },
    {
      petunjuk: 'Daftar hitam yang diunduh, bertanya satu per satu, atau membiarkannya cepat basi.',
      jawab: `| Cara | Cara kerjanya | Kelemahannya |
|---|---|---|
| **CRL** | unduh daftar semua sertifikat yang dicabut | daftarnya bisa besar, dan selalu agak terlambat |
| **OCSP** | tanya status satu sertifikat saat membukanya | menambah waktu, membocorkan situs yang kamu buka, dan kalau servernya tidak menjawab banyak peramban tetap melanjutkan |
| **Umur pendek** | sertifikat kedaluwarsa dalam hitungan hari atau pekan | perpanjangannya harus otomatis |

**Kelemahan OCSP yang terakhir paling menentukan.** Penyerang yang menguasai jaringan bisa memblokir jawabannya, dan peramban menganggap semuanya baik-baik saja.

**Karena itu industri bergerak ke umur pendek.** Masa berlaku maksimal sertifikat situs publik dikurangi bertahap: 200 hari sejak Maret 2026, 100 hari sejak Maret 2027, dan 47 hari sejak Maret 2029. Let's Encrypt juga sudah menghentikan layanan OCSP-nya pada 2025.

Akibat praktisnya: kalau kamu masih memperbarui sertifikat dengan tangan, mulailah mengotomatiskannya.`
    },
    {
      petunjuk: 'Pemeriksa tidak boleh mengambil kuncinya dari sertifikat yang sedang diperiksa. Lalu dari mana?',
      jawab: `**Menerbitkan:**

1. Susun data sertifikatnya dalam bentuk baku: nama kolom diurutkan, tanpa spasi tambahan
2. Tandatangani dengan kunci privat (Ed25519), di komputer yang tidak melayani pengunjung
3. Simpan data, tanda tangan, dan **nomor kuncinya** ke blok
4. Kode QR di sertifikat berisi nomor sertifikat saja

**Memeriksa:**

1. Ambil data dan tanda tangannya berdasarkan nomor
2. Ambil kunci publik penerbit dari **tempat yang terpisah**
3. Periksa tanda tangannya, lalu periksa status pencabutannya
4. Tampilkan data dari catatan, dan minta orang mencocokkannya dengan yang tercetak

**Dari mana kunci publiknya:**

| Pilihan | Penilaian |
|---|---|
| ikut di dalam sertifikatnya | **salah**, pemalsu menyertakan kuncinya sendiri |
| halaman HTTPS di situs resmi lembaganya | cukup baik, bersandar pada sertifikat TLS lembaga itu |
| ditandatangani otoritas yang sudah dikenal | paling kuat, paling mahal |

**Yang sering lupa dirancang:** apa yang terjadi kalau kunci privatnya bocor. Nomor kunci di langkah 3 memungkinkan kunci lama dicabut mulai tanggal tertentu, tanpa membatalkan semua sertifikat sebelumnya. Untuk itu waktu penerbitannya harus bisa dipercaya, dan di situlah rantai bloknya berguna.`
    }
  ]
});

/* ============================================================
   TAMBAHAN 26 Desember 2026 — sandi alir dan DES disebut di
   deskripsi resmi Kurikulum 2021 tetapi belum dibahas rinci di
   sini. Rujukan: FIPS PUB 46-3 (DES), RFC 8439 (ChaCha20 dan
   Poly1305), RFC 7465 (larangan RC4 di TLS), serta Paar &
   Pelzl, Understanding Cryptography. DES di contoh ditulis dari
   nol UNTUK BELAJAR dan dicocokkan dengan pustaka kripto Node
   pada 1.500 pasangan acak. Jangan dipakai mengamankan apa pun.
   ============================================================ */

TOPICS.push({
  id: 'kripto-aliran-des',
  judul: 'Sandi Alir & DES',
  kategori: 'kriptografi',
  tag: ['stream cipher', 'sandi alir', 'LFSR', 'RC4', 'ChaCha20', 'DES', 'Feistel'],
  ringkas: 'Sandi alir mencampur pesan dengan deretan acak yang tidak boleh dipakai dua kali. DES mengacak blok lewat 16 ronde, dan tumbang bukan karena rumusnya, melainkan karena kuncinya pendek.',

  fungsi: `**Memahami dua keluarga sandi simetris dan kenapa sebagian sudah dipensiunkan.**

Terpakai di:

- **ChaCha20** — sandi alir yang dipakai TLS di ponsel
- **GSM lama** — A5/1, sandi alir dari LFSR
- **Kartu dan mesin lama** — 3DES masih ditemukan
- **Ujian** — DES hampir selalu keluar`,

  feynman: {
    inti: `Kamu dan temanmu punya **buku angka acak** yang sama. Untuk mengirim pesan, setiap huruf digeser menurut angka berikutnya di buku. Temanmu menggesernya kembali. Orang lain hanya melihat huruf acak.

Aturannya satu: halaman yang sudah dipakai harus **dirobek**. Kalau dua pesan memakai halaman yang sama, seseorang bisa membandingkan keduanya, dan angka acaknya saling menghapus.

Sandi alir adalah buku itu, tetapi angkanya dibuat oleh mesin dari satu kunci pendek. Seluruh keamanannya bergantung pada dua hal: mesinnya sulit ditebak, dan halamannya tidak pernah dipakai ulang.`,
    istilah: [
      { awam: 'deretan acak yang dicampur ke pesan', teknis: 'aliran kunci (keystream)' },
      { awam: 'nomor sekali pakai supaya halamannya baru', teknis: 'nonce' },
      { awam: 'register geser yang menghasilkan bit', teknis: 'LFSR' },
      { awam: 'menukar separuh blok berulang kali', teknis: 'jaringan Feistel' },
      { awam: 'tabel pengganti yang membuat sandi tidak lurus', teknis: 'S-box' }
    ],
    uji: [
      'Apa yang bocor kalau aliran kunci dipakai dua kali?',
      'Kenapa penyerang bisa mengubah isi pesan tanpa tahu kuncinya?',
      'Kenapa DES tidak dipakai lagi, padahal rumusnya bertahan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menunjukkan bahaya pemakaian ulang, menjelaskan satu ronde DES, dan memilih sandi yang masih layak.',
    alat: ['Pustaka `cryptography` di Python', 'OpenSSL', 'Kertas untuk satu ronde'],
    langkah: [
      { judul: 'Pahami XOR',
        isi: `Dicampur dua kali dengan angka yang sama kembali ke asal.` },
      { judul: 'Coba dua pesan satu aliran',
        isi: `Lihat apa yang saling menghapus.` },
      { judul: 'Telusuri satu ronde DES',
        isi: `Perluas, campur kunci, S-box, permutasi, tukar.` },
      { judul: 'Hitung ruang kuncinya',
        isi: `2 pangkat 56, lalu bagi dengan kecepatan.` },
      { judul: 'Pilih yang masih layak',
        isi: `AES-GCM atau ChaCha20-Poly1305 dari pustaka.` }
    ],
    cek: [
      'Nonce tidak pernah berulang untuk kunci yang sama',
      'Pesan disertai tanda keaslian',
      'Tidak ada RC4, DES, atau 3DES di sistem baru',
      'Sandinya dari pustaka, bukan tulisan sendiri'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — saldo yang bertambah tanpa kunci',

  konsep: `
**Alir dan blok**

| | Sandi alir | Sandi blok |
|---|---|---|
| dikerjakan | bit atau byte berurutan | potongan 64 atau 128 bit |
| contoh | RC4, ChaCha20 | DES, AES |
| bahaya khas | aliran dipakai ulang | mode ECB |

Batasnya tipis: AES dalam mode CTR menjadi sandi alir. Mode operasi dan enkripsi terautentikasi ada di topik Sandi Blok.

**LFSR**

Register digeser, dan bit barunya adalah XOR dari beberapa posisi. Keluarannya lolos banyak uji keacakan, tetapi **lurus** (linear), sehingga dari 2n bit keluaran seluruh mesinnya bisa dihitung. Sandi berbasis LFSR karena itu selalu menambahkan bagian yang tidak lurus.

**RC4 dan ChaCha20**

RC4 mengacak tabel 256 byte. Bias pada byte awalnya cukup untuk membaca pesan yang dikirim berulang, dan TLS melarangnya sejak 2015. ChaCha20 memakai penjumlahan, putaran, dan XOR; cepat di prosesor tanpa mesin AES.

**DES**

Blok 64 bit dibelah dua. Dalam setiap dari 16 ronde, separuh kanan diolah bersama kunci ronde lalu dicampur ke separuh kiri, dan keduanya bertukar:

- **Perluasan**: 32 bit menjadi 48
- **Campur kunci**: XOR dengan 48 bit dari kunci
- **S-box**: delapan tabel, 6 bit menjadi 4; satu-satunya bagian yang tidak lurus
- **Permutasi**: menyebarkan hasilnya

Keindahan Feistel: membukanya memakai rangkaian yang **sama**, dengan urutan kunci dibalik.

**Kenapa pensiun**

Kuncinya 64 bit, tetapi 8 di antaranya hanya untuk memeriksa kesalahan, jadi tinggal **56**. Pada 1998 sebuah mesin khusus menemukannya dalam hitungan hari. 3DES memakainya tiga kali, lambat, dan bloknya tetap 64 bit; NIST melarangnya untuk mengenkripsi data baru setelah 2023.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for q in kunci_ronde:                  # dibalik saat membuka
    L, R = R, L ^ f(R, q)`,
      penjelasan: `
**Bagian 1**: dua pesan yang memakai aliran sama. Tahu isi yang pertama, isi yang kedua terbaca **seluruhnya**, tanpa kunci.

**Bagian 2**: penyerang mengubah saldo 0025000 menjadi 9925000 dengan XOR. Penerima membukanya tanpa galat. Enkripsi menyembunyikan isi, tetapi tidak menjaga keutuhannya.

**Bagian 3**: LFSR 16 bit berulang setelah 65.535 bit dan isinya setengah angka satu, tampak acak. Tetapi dari **32 bit** saja panjangnya terbaca. Deret acak sungguhan sepanjang 100 bit memberi 50, artinya tidak ada mesin pendek di baliknya.

**Bagian 4**: byte kedua RC4 bernilai nol hampir dua kali lebih sering.

**Bagian 5**: satu bit yang diubah hanya mengubah 1 bit setelah satu ronde, dan 29 dari 64 setelah 16 ronde.

**Bagian 6**: pada satu miliar percobaan per detik, seluruh kunci DES habis dalam 2,28 tahun. Dengan seribu mesin, kurang dari sehari.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Sandi alir dan DES, untuk DIPELAJARI. Jangan
# dipakai mengamankan apa pun.
# ============================================
import random
from collections import Counter

r = random.Random(9)


def xor(a, b):
    return bytes(x ^ y for x, y in zip(a, b))


print("1) Aliran kunci yang dipakai dua kali")
A, B = b"SALDO ANDI 1500000", b"SALDO BUDI 0025000"
K = r.randbytes(len(A))
c1, c2 = xor(A, K), xor(B, K)
print("   c1 xor c2 = A xor B:", xor(c1, c2) == xor(A, B))
print("   tahu A, dapat B    :", xor(xor(c1, c2), A).decode())

print("\n2) Mengubah isi tanpa tahu kunci")
ubah = xor(b"SALDO BUDI 0025000", b"SALDO BUDI 9925000")
print("   dibuka penerima    :", xor(xor(c2, ubah), K).decode())


def lfsr(isi, sadap, n):
    s, h = isi[:], []
    for _ in range(n):
        h.append(s[-1])
        b = 0
        for t in sadap:
            b ^= s[t - 1]
        s = [b] + s[:-1]
    return h


def berlekamp_massey(s):
    """Panjang LFSR terpendek yang menghasilkan deret s."""
    n = len(s)
    c, b, L, m = [1] + [0] * n, [1] + [0] * n, 0, -1
    for i in range(n):
        d = s[i]
        for j in range(1, L + 1):
            d ^= c[j] & s[i - j]
        if d:
            t = c[:]
            for j in range(n + 1 - i + m):
                c[j + i - m] ^= b[j]
            if 2 * L <= i:
                L, m, b = i + 1 - L, i, t
    return L


print("\n3) LFSR: acak kelihatannya, mudah ditebak sebenarnya")
x = lfsr([1] + [0] * 15, (16, 15, 13, 4), 70000)
p = next(i for i in range(1, 70000) if x[i:i + 40] == x[:40])
print(f"   16 bit berulang setelah {p:,} bit, isi angka 1: "
      f"{sum(x[:p]) / p:.3f}")
print(f"   dari 32 bit keluaran, panjangnya terbaca: "
      f"{berlekamp_massey(x[:32])}")
print(f"   dari 100 bit acak sungguhan: "
      f"{berlekamp_massey([r.randrange(2) for _ in range(100)])}")


def rc4(k, n):
    S, j, H = list(range(256)), 0, []
    for i in range(256):
        j = (j + S[i] + k[i % len(k)]) % 256
        S[i], S[j] = S[j], S[i]
    i = j = 0
    for _ in range(n):
        i = (i + 1) % 256
        j = (j + S[i]) % 256
        S[i], S[j] = S[j], S[i]
        H.append(S[(S[i] + S[j]) % 256])
    return bytes(H)


print("\n4) RC4: byte kedua terlalu sering nol")
n = 20000
C = Counter(rc4(r.randbytes(16), 2)[1] for _ in range(n))
print(f"   nol muncul {C[0] / n * 256:.2f} kali dari seharusnya;"
      f" angka lain {(n - C[0]) / n * 256 / 255:.2f} kali")

IP = [58 - 8 * i + j for j in (0, 2, 4, 6, -1, 1, 3, 5) for i in range(8)]
FP = [IP.index(i) + 1 for i in range(1, 65)]
E = [(4 * i + j - 1) % 32 + 1 for i in range(8) for j in range(6)]
P = [16, 7, 20, 21, 29, 12, 28, 17, 1, 15, 23, 26, 5, 18, 31, 10,
     2, 8, 24, 14, 32, 27, 3, 9, 19, 13, 30, 6, 22, 11, 4, 25]
PC1 = [57 - 8 * i + j for j in range(3) for i in range(8)] + [60, 52, 44, 36]
PC1 += [63 - 8 * i - j for j in range(3) for i in range(8)] + [28, 20, 12, 4]
PC2 = [14, 17, 11, 24, 1, 5, 3, 28, 15, 6, 21, 10, 23, 19, 12, 4,
       26, 8, 16, 7, 27, 20, 13, 2, 41, 52, 31, 37, 47, 55, 30, 40,
       51, 45, 33, 48, 44, 49, 39, 56, 34, 53, 46, 42, 50, 36, 29, 32]
SB = [[int(c, 16) for c in b] for b in (
    "E4D12FB83A6C59070F74E2D1A6CB953841E8D62BFC973A50FC8249175B3EA06D",
    "F18E6B34972DC05A3D47F28EC01A69B50E7BA4D158C6932FD8A13F42B67C05E9",
    "A09E63F51DC7B428D709346A285ECBF1D6498F30B12C5AE71AD069874FE3B52C",
    "7DE3069A1285BC4FD8B56F03472C1AE9A690CB7DF13E52843F06A1D8945BC72E",
    "2C417AB6853FD0E9EB2C47D150FA3986421BAD78F9C5630EB8C71E2D6F09A453",
    "C1AF92680D34E75BAF427C9561DE0B389EF528C3704A1DB6432C95FABE17608D",
    "4B2EF08D3C975A61D0B7491AE35C2F8614BDC37EAF6805926BD814A7950FE23C",
    "D2846FB1A93E50C71FD8A374C56B0E927B419CE206ADF35821E74A8DFC90356B")]


def pilih(x, T, lebar):
    h = 0
    for t in T:
        h = h << 1 | x >> (lebar - t) & 1
    return h


def des(blok, kunci, buka=False, ronde=16):
    k = pilih(kunci, PC1, 64)
    c, d, KK = k >> 28, k & 0xfffffff, []
    for g in (1, 1, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 1):
        c = (c << g | c >> (28 - g)) & 0xfffffff
        d = (d << g | d >> (28 - g)) & 0xfffffff
        KK.append(pilih(c << 28 | d, PC2, 56))
    x = pilih(blok, IP, 64)
    L, R = x >> 32, x & 0xffffffff
    for q in (KK[::-1] if buka else KK)[:ronde]:
        y, h = pilih(R, E, 32) ^ q, 0
        for i in range(8):
            v = y >> (42 - 6 * i) & 63
            h = h << 4 | SB[i][(v >> 4 & 2 | v & 1) * 16 + (v >> 1 & 15)]
        L, R = R, L ^ pilih(h, P, 32)
    return pilih(R << 32 | L, FP, 64)


print("\n5) DES: 16 ronde Feistel")
KU, X = 0x133457799BBCDFF1, 0x0123456789ABCDEF
Y = des(X, KU)
print(f"   {X:016X} -> {Y:016X} -> {des(Y, KU, True):016X}")
for n in (1, 2, 4, 16):
    b = (des(X, KU, ronde=n) ^ des(X ^ 1 << 20, KU, ronde=n)).bit_count()
    print(f"   {n:2} ronde: 1 bit diubah, {b} dari 64 bit keluaran berubah")
M = 2 ** 64 - 1
print("   kebalikan masuk, kebalikan keluar:",
      des(X ^ M, KU ^ M) == Y ^ M)

print("\n6) Berapa lama mencoba semua kunci?")
for nama, b in (("DES", 56), ("3DES (serangan temu tengah)", 112),
                ("AES-128", 128)):
    print(f"   {nama:<28}: {2 ** b / 1e9 / 86400 / 365:.3g} tahun"
          " pada 1 miliar per detik")`
  },

  output: `1) Aliran kunci yang dipakai dua kali
   c1 xor c2 = A xor B: True
   tahu A, dapat B    : SALDO BUDI 0025000

2) Mengubah isi tanpa tahu kunci
   dibuka penerima    : SALDO BUDI 9925000

3) LFSR: acak kelihatannya, mudah ditebak sebenarnya
   16 bit berulang setelah 65,535 bit, isi angka 1: 0.500
   dari 32 bit keluaran, panjangnya terbaca: 16
   dari 100 bit acak sungguhan: 50

4) RC4: byte kedua terlalu sering nol
   nol muncul 1.96 kali dari seharusnya; angka lain 1.00 kali

5) DES: 16 ronde Feistel
   0123456789ABCDEF -> 85E813540F0AB405 -> 0123456789ABCDEF
    1 ronde: 1 bit diubah, 1 dari 64 bit keluaran berubah
    2 ronde: 1 bit diubah, 3 dari 64 bit keluaran berubah
    4 ronde: 1 bit diubah, 21 dari 64 bit keluaran berubah
   16 ronde: 1 bit diubah, 29 dari 64 bit keluaran berubah
   kebalikan masuk, kebalikan keluar: True

6) Berapa lama mencoba semua kunci?
   DES                         : 2.28 tahun pada 1 miliar per detik
   3DES (serangan temu tengah) : 1.65e+17 tahun pada 1 miliar per detik
   AES-128                     : 1.08e+22 tahun pada 1 miliar per detik`,

  proyek: [
    {
      nama: 'Satu baris salah yang lolos dari contoh resmi',
      isi: `DES di contoh kode ditulis dari nol untuk catatan ini. Setelah selesai, hasilnya dicocokkan dengan contoh yang ada di banyak buku: 0123456789ABCDEF menjadi 85E813540F0AB405. **Cocok.** Dibuka kembali, juga cocok.

Lalu dibandingkan dengan pustaka kripto Node pada 1.500 pasangan acak. **978 salah.**

Penyebabnya salah ketik di satu baris S-box pertama: satu angka tertulis dua kali, dan satu angka lain hilang. Contoh di buku kebetulan tidak pernah menyentuh bagian yang salah. Membuka kembali juga tidak menemukannya, karena Feistel tetap bisa dibalik **walaupun tabelnya salah**: sandinya konsisten, hanya saja bukan DES.

Yang menemukannya kemudian sederhana: setiap baris S-box harus memuat angka 0 sampai 15 masing-masing sekali. Baris itu tidak.

Tiga hal yang kubawa:

- Satu contoh yang cocok hampir tidak membuktikan apa-apa
- "Bisa dienkripsi lalu dibuka lagi" bukan bukti bahwa sandinya benar
- Itulah sebabnya semua orang berkata jangan menulis kripto sendiri`
    },
    {
      nama: '722.204 detik, lalu DES (tugas Matematika Diskrit)',
      isi: `Di Matematika Diskrit aku menghitung ulang laporan kelompokku: menebak sandi 8 karakter dari 72 pilihan butuh 722.204 detik, sekitar 8,4 hari, pada satu miliar tebakan per detik.

Dengan kecepatan yang sama, kunci DES butuh 2,28 tahun, hanya **seratus kali** lebih lama. Jadi standar yang dulu melindungi bank kira-kira setara dengan sandi 9 karakter. Selisih antara 56 dan 128 bit tidak terasa dalam angka, tetapi hasilnya adalah selisih antara dua tahun dan sepuluh ribu miliar miliar tahun.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai nonce yang sama dua kali',
      kenapa: 'Dua pesan bisa saling membuka.',
      benar: 'Pakai penghitung atau nonce acak yang cukup panjang.'
    },
    {
      salah: 'Mengira enkripsi menjaga keutuhan',
      kenapa: 'Isi bisa diubah tanpa ketahuan.',
      benar: 'Pakai AES-GCM atau ChaCha20-Poly1305.'
    },
    {
      salah: 'Menganggap lolos uji acak berarti aman',
      kenapa: 'LFSR pun lolos.',
      benar: 'Keamanan butuh ketidaklurusan dan tinjauan ahli.'
    },
    {
      salah: 'Menguji sandi buatan sendiri dengan satu contoh',
      kenapa: 'Tabel yang salah bisa lolos.',
      benar: 'Bandingkan dengan pustaka pada ribuan masukan acak.'
    }
  ],

  analogi: `Gembok tua di gerbang. Mekanismenya masih rapi dan belum pernah ada yang menemukan cacatnya. Hanya saja kombinasinya tiga angka, dan sekarang ada mesin yang mencoba semuanya sambil kamu minum kopi.`,

  latihan: [
    'XOR-kan "HALO" dengan aliran 5, 9, 1, 7 lalu kembalikan.',
    'Jalankan LFSR 4 bit dengan sadapan 4 dan 3. Setelah berapa langkah berulang?',
    'Kenapa menambah ronde DES tidak menolong kalau kuncinya tetap 56 bit?',
    'Cari sandi apa yang dipakai peramban saat membuka satu situs, lewat tombol gembok.'
  ],
  kunci: [
    {
      petunjuk: 'Ubah huruf menjadi kode ASCII, lalu XOR satu per satu.',
      jawab: `| Huruf | Kode | Aliran | XOR | Sandi |
|---|---|---|---|---|
| H | 72 | 5 | 77 | M |
| A | 65 | 9 | 72 | H |
| L | 76 | 1 | 77 | M |
| O | 79 | 7 | 72 | H |`,
      bahasa: 'python',
      kode: `aliran = [5, 9, 1, 7]
xor = lambda t: "".join(chr(ord(c) ^ k) for c, k in zip(t, aliran))
print(xor("HALO"), "->", xor(xor("HALO")))
print("aliran bocor kalau isinya diketahui:", [ord(a) ^ ord(b) for a, b in zip("HALO", xor("HALO"))])`,
      keluaran: `MHMH -> HALO
aliran bocor kalau isinya diketahui: [5, 9, 1, 7]`,
      catatan: `**Hasilnya \`MHMH\`.** Empat huruf berbeda kebetulan menjadi dua huruf yang berulang. Sandi alir tidak punya hubungan tetap antara huruf asli dan sandinya.

**Fungsi yang sama** dipakai untuk membuka, karena XOR dua kali dengan nilai yang sama mengembalikan aslinya.

Baris terakhir menunjukkan kelemahannya: siapa pun yang tahu isi satu pesan langsung mendapat alirannya. Karena itu aliran yang sama tidak boleh dipakai dua kali.`
    },
    {
      petunjuk: 'Empat bit punya 16 keadaan. Yang mana yang tidak pernah bisa keluar dari dirinya sendiri?',
      bahasa: 'python',
      kode: `def putar(r, sadap):
    baru = 0
    for s in sadap: baru ^= r[s - 1]
    return [baru] + r[:-1]
r, keluar, lihat = [1, 0, 0, 0], "", []
while r not in lihat:
    lihat.append(r); keluar += str(r[-1]); r = putar(r, (4, 3))
print("berulang setelah", len(lihat), "langkah, keluarannya", keluar)
print("keadaannya:", " ".join("".join(map(str, x)) for x in lihat))
for sadap in ((4, 1), (4, 2)):
    r, n = [1, 0, 0, 0], 0
    while n == 0 or r != [1, 0, 0, 0]: r = putar(r, sadap); n += 1
    print("sadapan", sadap, "-> berulang setelah", n)`,
      keluaran: `berulang setelah 15 langkah, keluarannya 000100110101111
keadaannya: 1000 0100 0010 1001 1100 0110 1011 0101 1010 1101 1110 1111 0111 0011 0001
sadapan (4, 1) -> berulang setelah 15
sadapan (4, 2) -> berulang setelah 6`,
      catatan: `**15 langkah**, yaitu 2⁴ − 1. Semua keadaan dilewati, kecuali \`0000\`, karena XOR dari nol selalu nol.

**Pemilihan sadapannya menentukan.** Sadapan 4 dan 2 hanya memberi putaran 6 langkah. Yang memberi putaran terpanjang adalah sadapan yang polinomnya *primitif*.

**Delapan bit keluaran sudah cukup** untuk menebak seluruh mesin empat bit ini. Putaran yang panjang tidak berarti sulit ditebak.`
    },
    {
      petunjuk: 'Penyerang yang mencoba semua kunci tidak peduli apa isi mesinnya. Apa yang berubah baginya kalau rondenya ditambah?',
      jawab: 'Karena penyerangnya tidak membongkar rondenya. Ia **mencoba semua 2⁵⁶ kunci**, dan memakai mesin DES yang sama denganmu. Menambah ronde hanya membuat setiap percobaannya sedikit lebih lama.',
      bahasa: 'python',
      kode: `from math import log2
for ronde in (16, 32, 160, 1600):
    print(f"{ronde:>4} ronde: pekerjaan penyerang setara kunci {56 + log2(ronde / 16):.1f} bit, waktu enkripsimu {ronde // 16} kali semula")
print(f"kunci 128 bit : pekerjaan penyerang {2 ** (128 - 56):.1e} kali lipat, enkripsinya tidak lebih lambat")`,
      keluaran: `  16 ronde: pekerjaan penyerang setara kunci 56.0 bit, waktu enkripsimu 1 kali semula
  32 ronde: pekerjaan penyerang setara kunci 57.0 bit, waktu enkripsimu 2 kali semula
 160 ronde: pekerjaan penyerang setara kunci 59.3 bit, waktu enkripsimu 10 kali semula
1600 ronde: pekerjaan penyerang setara kunci 62.6 bit, waktu enkripsimu 100 kali semula
kunci 128 bit : pekerjaan penyerang 4.7e+21 kali lipat, enkripsinya tidak lebih lambat`,
      catatan: `Perlambatannya sama untuk kedua pihak. Kamu juga harus menunggu 100 kali lebih lama, dan penyerang hanya kehilangan 6,6 bit.

**Menambah satu bit kunci** menggandakan pekerjaan penyerang, dan hampir tidak menambah pekerjaanmu. Itu perdagangan yang jauh lebih baik.

**Rondenya sendiri tetap perlu,** tetapi untuk hal lain: melawan penyerang yang mencari pola, bukan yang mencoba semua kunci.`
    },
    {
      petunjuk: `Tekan gembok atau tombol di kiri alamat, lalu cari keterangan sambungannya. Yang dicari nama seperti \`AES_128_GCM\`.`,
      jawab: `**Caranya:**

- **Firefox:** gembok → "Connection secure" → "More information", lalu lihat bagian "Technical Details"
- **Chrome dan Edge:** tekan F12, lalu buka panel keamanannya ("Security" atau "Privacy and security")

**Contoh hasilnya:** TLS 1.3, X25519MLKEM768, AES_128_GCM

| Bagian | Artinya |
|---|---|
| TLS 1.3 | versi protokolnya |
| X25519MLKEM768 | cara menyepakati kuncinya |
| AES_128_GCM | sandi untuk datanya: AES 128 bit, sudah termasuk pemeriksaan keutuhan |

**Kaitannya dengan topik ini:** GCM memakai AES dalam mode pencacah, jadi yang sebenarnya bekerja adalah sandi alir. Di ponsel tanpa mesin AES, yang muncul sering \`CHACHA20_POLY1305\`.

**Yang tidak akan kamu temukan:** RC4, DES, dan 3DES. TLS 1.3 sudah tidak menyediakannya sama sekali. Letak menunya bisa berubah di versi peramban yang lain.`
    }
  ]
});

TOPICS.push({
  id: 'kripto-playfair-hill',
  judul: 'Playfair, Hill & Sandi Transposisi',
  kategori: 'kriptografi',
  tag: [
    'Playfair',
    'Hill cipher',
    'transposisi',
    'substitusi',
    'matriks',
    'known-plaintext',
    'sandi klasik'
  ],
  ringkas: 'Tiga sandi klasik yang menyandikan huruf berpasangan, memakai matriks, atau hanya mengacak urutannya.',
  fungsi: `**Memahami dua gagasan yang masih dipakai AES: mengganti dan mengacak.**

Caesar dan Vigenère mengganti huruf satu per satu, jadi frekuensinya mudah dibaca. Ketiga sandi di halaman ini adalah usaha memperbaikinya. Semuanya sudah tidak aman, tetapi dari sinilah istilah **konfusi** dan **difusi** terasa masuk akal.

Terpakai di:

- **Ujian Kriptografi** — hitungan tangan Playfair dan Hill sangat sering keluar
- **Memahami AES** — SubBytes mengganti, ShiftRows mengacak, MixColumns mirip Hill
- **Belajar menyerang** — Hill runtuh hanya dengan aljabar linear`,
  feynman: {
    inti: `**Substitusi**: setiap orang di kelas memakai topeng. Tempat duduknya tetap.

**Transposisi**: semua orang bertukar tempat duduk. Wajahnya tetap.

**Playfair**: topeng dibagikan untuk **pasangan**. Huruf E tidak selalu menjadi huruf yang sama, karena tergantung siapa yang duduk di sebelahnya.

**Hill**: setiap pasangan dimasukkan ke mesin hitung. Hasilnya campuran keduanya. Tetapi mesinnya **terlalu jujur**: beri dua contoh masukan dan keluaran, dan orang bisa menghitung isi mesinnya.`,
    istilah: [
      {
        awam: 'memakai topeng',
        teknis: 'substitusi'
      },
      {
        awam: 'bertukar tempat duduk',
        teknis: 'transposisi'
      },
      {
        awam: 'pasangan huruf',
        teknis: 'digraf'
      },
      {
        awam: 'mesin hitung rahasia',
        teknis: 'matriks kunci'
      },
      {
        awam: 'menebak kunci dari contoh',
        teknis: 'known-plaintext attack'
      }
    ],
    uji: [
      'Kenapa matriks kunci Hill harus punya determinan yang relatif prima dengan 26?',
      'Apa yang dilakukan Playfair kalau dua huruf dalam satu pasangan sama?',
      'Kenapa transposisi mudah dikenali dari frekuensi hurufnya?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa mengerjakan Playfair dan Hill 2 × 2 dengan tangan, lalu mencari kunci Hill dari satu contoh.',
    alat: [
      'Kertas berpetak',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Buat kotak Playfair 5 × 5',
        isi: 'Tulis kunci tanpa huruf kembar, lalu lanjutkan sisa abjad. I dan J berbagi satu kotak.'
      },
      {
        judul: 'Pecah pesannya menjadi pasangan',
        isi: 'Kalau dua huruf sama bertemu, sisipkan X. Kalau jumlahnya ganjil, tambahkan X di akhir.'
      },
      {
        judul: 'Terapkan tiga aturan',
        isi: 'Sebaris: geser ke kanan. Sekolom: geser ke bawah. Lainnya: tukar kolomnya, membentuk persegi panjang.'
      },
      {
        judul: 'Kerjakan Hill 2 × 2',
        isi: 'Ubah huruf menjadi 0 sampai 25, kalikan dengan matriks kunci, lalu ambil sisa bagi 26.'
      },
      {
        judul: 'Cari invers matriksnya',
        isi: 'Hitung determinan, cari inversnya modulo 26, lalu kalikan dengan adjoin.'
      },
      {
        judul: 'Serang Hill',
        isi: 'Dari dua pasang huruf yang diketahui, hitung K = C × P⁻¹.'
      }
    ],
    cek: [
      'INSTRUMENTS dengan kunci MONARCHY menjadi GATLMZCLRQXA',
      'Membuka sandi mengembalikan pesan semula',
      'Kunci hasil serangan sama dengan kunci aslinya'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Aturan Playfair**

| Letak pasangan | Penggantinya |
|---|---|
| satu baris | huruf di kanannya, memutar ke awal |
| satu kolom | huruf di bawahnya, memutar ke atas |
| lainnya | huruf di baris sendiri, kolom milik pasangannya |

Ada 26 × 26 pasangan, jadi analisis frekuensi huruf tunggal tidak langsung mempan. Tetapi frekuensi **pasangan** tetap terlihat pada teks panjang.

**Hill**

- Enkripsi: \`C = K × P mod 26\`
- Dekripsi: \`P = K⁻¹ × C mod 26\`
- Syarat: gcd(det K, 26) = 1. Kalau tidak, inversnya tidak ada dan pesan tidak bisa dibuka.

Satu huruf berubah, seluruh blok ikut berubah. Itulah **difusi**. Kelemahannya: seluruh operasinya **linear**, jadi cukup diselesaikan sebagai persamaan. AES menambahkan kotak-S yang tidak linear persis untuk menutup lubang ini.

**Transposisi kolom**

Tulis pesan mendatar di bawah kunci, lalu baca menurun mengikuti urutan abjad kunci. Hurufnya tidak berubah, sehingga frekuensinya sama dengan bahasa asalnya.

**Dua istilah Shannon**

| Istilah | Tujuan | Di AES |
|---|---|---|
| Konfusi | menyembunyikan hubungan kunci dan sandi | SubBytes |
| Difusi | menyebarkan pengaruh satu huruf | ShiftRows, MixColumns |`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `from math import gcd

for K in ([[3, 3], [2, 5]], [[2, 4], [1, 5]]):
    det = (K[0][0] * K[1][1] - K[0][1] * K[1][0]) % 26
    print(K, "det", det, "->", "invers " + str(pow(det, -1, 26)) if gcd(det, 26) == 1 else "tidak bisa dibuka lagi")`,
      penjelasan: `Matriks kedua masih bisa **mengenkripsi**. Tidak ada galat, dan sandinya terlihat normal. Baru saat penerima ingin membukanya, ketahuan bahwa dua pesan berbeda menghasilkan sandi yang sama.

Karena itu determinan diperiksa **sebelum** kunci dipakai.

\`pow(det, -1, 26)\` mencari invers modular dengan Euclid yang diperluas. Di ujian, cari angka yang kalau dikalikan 9 bersisa 1 dibagi 26, yaitu 3.`
    }
  ],
  kode: {
    python: String.raw`A = "ABCDEFGHIKLMNOPQRSTUVWXYZ"             # tanpa J

# ---------- Playfair ----------
def kotak(kunci):
    s = ""
    for c in kunci.upper().replace("J", "I") + A:
        if c not in s:
            s += c
    return s

def pasangan(teks):
    t, hasil, i = teks.upper().replace("J", "I"), [], 0
    while i < len(t):
        a = t[i]
        b = t[i + 1] if i + 1 < len(t) else "X"
        if a == b:
            b, i = "X", i - 1
        hasil.append((a, b))
        i += 2
    return hasil

def playfair(pas, k, arah=1):
    hasil = ""
    for a, b in pas:
        (ba, ka), (bb, kb) = divmod(k.index(a), 5), divmod(k.index(b), 5)
        if ba == bb:
            ka, kb = (ka + arah) % 5, (kb + arah) % 5
        elif ka == kb:
            ba, bb = (ba + arah) % 5, (bb + arah) % 5
        else:
            ka, kb = kb, ka
        hasil += k[ba * 5 + ka] + k[bb * 5 + kb]
    return hasil

k = kotak("MONARCHY")
for i in range(0, 25, 5):
    print(" ".join(k[i:i + 5]))
c = playfair(pasangan("INSTRUMENTS"), k)
print("INSTRUMENTS ->", c, "->", playfair(list(zip(c[::2], c[1::2])), k, -1))
print("BALLOON     ->", pasangan("BALLOON"))

# ---------- Hill 2 x 2 ----------
def kali(M, N):
    return [[sum(M[i][x] * N[x][j] for x in range(2)) % 26 for j in range(2)] for i in range(2)]

def invers(M):
    d = pow((M[0][0] * M[1][1] - M[0][1] * M[1][0]) % 26, -1, 26)
    return [[M[1][1] * d % 26, -M[0][1] * d % 26], [-M[1][0] * d % 26, M[0][0] * d % 26]]

matriks = lambda t: [[ord(t[0]) - 65, ord(t[2]) - 65], [ord(t[1]) - 65, ord(t[3]) - 65]]
huruf = lambda M: "".join(chr(M[b][s] + 65) for s in range(2) for b in range(2))

K = [[3, 3], [2, 5]]
C = kali(K, matriks("HELP"))
print("\nHill: HELP ->", huruf(C), "->", huruf(kali(invers(K), C)))
print("penyerang tahu HELP dan", huruf(C), "-> kunci", kali(C, invers(matriks("HELP"))))

# ---------- Transposisi kolom ----------
def transposisi(teks, kunci):
    teks += "X" * (-len(teks) % len(kunci))
    urut = sorted(range(len(kunci)), key=lambda i: kunci[i])
    return "".join(teks[i::len(kunci)] for i in urut)

pesan = "SERANGPUKULENAM"
s = transposisi(pesan, "KUNCI")
print("\nTransposisi:", pesan, "->", s, "| isi huruf sama:", sorted(s) == sorted(pesan))`
  },
  output: `M O N A R
C H Y B D
E F G I K
L P Q S T
U V W X Z
INSTRUMENTS -> GATLMZCLRQXA -> INSTRUMENTSX
BALLOON     -> [('B', 'A'), ('L', 'X'), ('L', 'O'), ('O', 'N')]

Hill: HELP -> HIAT -> HELP
penyerang tahu HELP dan HIAT -> kunci [[3, 3], [2, 5]]

Transposisi: SERANGPUKULENAM -> AKANUMSGLRUNEPE | isi huruf sama: True`,
  proyek: [
    {
      nama: 'Matriks yang sama dengan UTS Aljabar Linear (percobaan untuk catatan ini)',
      isi: `Di Aljabar Linear, invers 2 × 2 ditulis dengan pembagian: satu per determinan. Di Hill tidak ada pecahan, karena semuanya bekerja modulo 26. "Dibagi 9" berubah menjadi "dikali 3", sebab 9 × 3 = 27 bersisa 1.

Aku mencoba menyerangnya dengan satu contoh empat huruf, HELP dan sandinya. Kuncinya keluar utuh, tanpa menebak sekali pun. Rumus yang dulu terasa seperti hafalan ternyata cukup untuk membobol sebuah sandi.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memakai matriks kunci Hill tanpa memeriksa determinannya.',
      kenapa: 'Enkripsinya tetap jalan, tetapi pesannya tidak bisa dibuka lagi.',
      benar: 'Pastikan gcd determinan dan 26 bernilai 1.'
    },
    {
      salah: 'Lupa menyisipkan X di antara huruf kembar pada Playfair.',
      kenapa: 'Aturan persegi panjang tidak punya arti kalau kedua hurufnya di kotak yang sama.',
      benar: 'Pecah menjadi pasangan dulu, sisipkan X, baru sandikan.'
    },
    {
      salah: 'Menganggap sandi klasik yang ditumpuk menjadi aman.',
      kenapa: 'Dua Hill berturut-turut tetap satu Hill, karena hasil kali dua matriks juga matriks.',
      benar: 'Untuk keperluan nyata, pakai AES-GCM atau ChaCha20-Poly1305 dari pustaka.'
    }
  ],
  analogi: `Bayangkan mengirim resep rahasia.

**Playfair**: bahan ditulis berpasangan dengan nama samaran untuk tiap pasangan. **Transposisi**: resepnya dipotong per kata lalu disusun ulang. **Hill**: setiap dua takaran dicampur dengan rumus. Kalau pesaing pernah melihat satu resep asli beserta versi campurannya, ia bisa menghitung rumusnya, dan semua resepmu terbuka.`,
  latihan: [
    'Sandikan BELAJAR dengan Playfair kunci INFORMATIKA.',
    'Hitung invers modulo 26 dari matriks [[7, 8], [11, 11]].',
    'Tunjukkan bahwa dua kali Hill sama dengan satu kali Hill dengan kunci lain.',
    'Kenapa analisis frekuensi huruf langsung membocorkan bahwa sebuah pesan memakai transposisi?'
  ],
  kunci: [
    {
      petunjuk: 'Isi kotak 5 × 5 dengan INFORMATIKA tanpa huruf berulang, lalu sisa abjadnya. J digabung dengan I.',
      jawab: `**Kotaknya:**

| | | | | |
|---|---|---|---|---|
| I | N | F | O | R |
| M | A | T | K | B |
| C | D | E | G | H |
| L | P | Q | S | U |
| V | W | X | Y | Z |

**Pasangannya:** BELAJAR → BE LA IA R**X** (J menjadi I, dan X ditambahkan karena jumlahnya ganjil).`,
      bahasa: 'python',
      kode: `def kotak(k):
    h = []
    for c in (k + "ABCDEFGHIKLMNOPQRSTUVWXYZ").replace("J", "I"):
        if c not in h: h.append(c)
    return h
def pasangan(t):
    t, h, i = t.replace("J", "I"), [], 0
    while i < len(t):
        b = t[i + 1] if i + 1 < len(t) and t[i + 1] != t[i] else "X"
        h.append(t[i] + b); i += 2 if i + 1 < len(t) and t[i + 1] != t[i] else 1
    return h
def playfair(ps, K, g):
    h = []
    for a, b in ps:
        (r1, c1), (r2, c2) = divmod(K.index(a), 5), divmod(K.index(b), 5)
        if r1 == r2: h.append(K[r1 * 5 + (c1 + g) % 5] + K[r2 * 5 + (c2 + g) % 5])
        elif c1 == c2: h.append(K[(r1 + g) % 5 * 5 + c1] + K[(r2 + g) % 5 * 5 + c2])
        else: h.append(K[r1 * 5 + c2] + K[r2 * 5 + c1])
    return h
K = kotak("INFORMATIKA"); p = pasangan("BELAJAR"); s = playfair(p, K, 1)
print(" ".join(p), "->", " ".join(s), "->", " ".join(playfair(s, K, -1)))`,
      keluaran: 'BE LA IA RX -> TH PM NM FZ -> BE LA IA RX',
      catatan: `Keempat pasangannya kebetulan membentuk persegi panjang, jadi setiap huruf diganti huruf di barisnya sendiri, pada kolom milik pasangannya.

Setelah dibuka, penerima mendapat BELAIARX. Ia harus menebak sendiri bahwa I itu J, dan X itu tambahan.`
    },
    {
      petunjuk: 'Hitung determinannya modulo 26, cari inversnya, lalu kalikan dengan matriks yang ditukar.',
      jawab: `- det = 7 × 11 − 8 × 11 = −11 ≡ **15** (mod 26)
- Invers 15 modulo 26 = **7**, karena 15 × 7 = 105 = 4 × 26 + 1
- Matriks yang ditukar: [[11, −8], [−11, 7]]
- Dikali 7, lalu diambil modulo 26: **[[25, 22], [1, 23]]**`,
      bahasa: 'python',
      kode: `K = [[7, 8], [11, 11]]
def kali(A, B): return [[sum(A[i][k] * B[k][j] for k in range(2)) % 26 for j in range(2)] for i in range(2)]
def invers(M):
    d = pow((M[0][0] * M[1][1] - M[0][1] * M[1][0]) % 26, -1, 26)
    return [[M[1][1] * d % 26, -M[0][1] * d % 26], [-M[1][0] * d % 26, M[0][0] * d % 26]]
print("invers :", invers(K))
print("periksa:", kali(K, invers(K)))
try: invers([[2, 4], [1, 3]])
except ValueError: print("[[2, 4], [1, 3]] tidak punya invers: determinannya 2, dan gcd(2, 26) = 2")`,
      keluaran: `invers : [[25, 22], [1, 23]]
periksa: [[1, 0], [0, 1]]
[[2, 4], [1, 3]] tidak punya invers: determinannya 2, dan gcd(2, 26) = 2`,
      catatan: '**Selalu periksa dengan mengalikannya kembali.** Hasilnya harus matriks satuan. Kesalahan yang paling sering adalah lupa mengubah bilangan negatif menjadi positif sebelum mencari inversnya.'
    },
    {
      petunjuk: 'Tulis C = K₂ × (K₁ × P), lalu pindahkan tanda kurungnya.',
      jawab: `C = K₂ × (K₁ × P) = **(K₂ × K₁)** × P

Perkalian matriks bersifat asosiatif, dan modulo 26 tidak mengubahnya. Jadi ada satu kunci K₃ = K₂ × K₁ yang melakukan pekerjaan keduanya sekaligus.`,
      bahasa: 'python',
      kode: `def kali(A, B): return [[sum(A[i][k] * B[k][j] for k in range(len(B))) % 26 for j in range(len(B[0]))] for i in range(2)]
P = [[ord(c) - 65 for c in "BOAN"[i::2]] for i in range(2)]                  # BO dan AN sebagai kolom
K1, K2 = [[3, 3], [2, 5]], [[7, 8], [11, 11]]
teks = lambda M: "".join(chr(M[i][j] + 65) for j in range(2) for i in range(2))
K3 = kali(K2, K1)
print("dua kali Hill      :", teks(kali(K2, kali(K1, P))))
print("sekali dengan K3   :", teks(kali(K3, P)), " K3 =", K3)`,
      keluaran: `dua kali Hill      : HNNA
sekali dengan K3   : HNNA  K3 = [[11, 9], [3, 10]]`,
      catatan: `**Akibatnya:** mengenkripsi dua, tiga, atau seratus kali dengan Hill tidak menambah keamanan sedikit pun. Hal yang sama berlaku untuk Caesar, karena geser 3 lalu geser 4 sama dengan geser 7.

**Kenapa AES bisa diulang:** di antara dua perkalian matriksnya ada SubBytes, yang tidak linear. Tanpa itu, sepuluh rondenya bisa diringkas menjadi satu.`
    },
    {
      petunjuk: 'Transposisi memindahkan huruf. Apakah banyaknya setiap huruf berubah?',
      jawab: 'Karena transposisi hanya **menukar tempat**. Banyaknya setiap huruf tidak berubah, sehingga huruf "a" tetap yang paling sering, sama seperti di teks aslinya.',
      bahasa: 'python',
      kode: `from collections import Counter
from itertools import product
teks = ("besok pagi kita berangkat dari kampus jam enam bawa bekal dan jaket karena cuaca di sana dingin " * 2).replace(" ", "")
baris = [teks[i:i + 6] for i in range(0, len(teks), 6)]
trans = "".join(b[k] for k in (3, 0, 5, 1, 4, 2) for b in baris if k < len(b))
geser = "".join(chr((ord(c) - 97 + 9) % 26 + 97) for c in teks)
for nama, t in (("asli", teks), ("transposisi", trans), ("Caesar", geser)):
    print(f"{nama:<12}", ", ".join(f"{h} {n / len(t):.0%}" for h, n in Counter(t).most_common(4)))`,
      keluaran: `asli         a 24%, k 9%, n 9%, e 8%
transposisi  a 24%, k 9%, n 9%, i 8%
Caesar       j 24%, t 9%, w 9%, n 8%`,
      catatan: `**Cara membacanya:**

- Huruf teratasnya memang huruf yang lazim (**a**, lalu n, i, e, atau k), dengan persentase wajar → transposisi
- Persentasenya wajar, tetapi hurufnya aneh → substitusi satu huruf
- Semuanya hampir rata → Vigenère atau sandi modern

Setelah tahu jenisnya, penyerang tidak membuang waktu mencari kunci geseran. Ia langsung mencoba berbagai lebar kolom dan melihat apakah pasangan huruf yang lazim, seperti "ng" dan "an", muncul lagi.`
    }
  ]
});

TOPICS.push({
  id: 'kripto-lanjut',
  judul: 'ElGamal, Berbagi Rahasia & Bukti Tanpa Pengetahuan',
  kategori: 'kriptografi',
  tag: [
    'ElGamal',
    'Shamir secret sharing',
    'zero-knowledge proof',
    'Schnorr',
    'kurva eliptik',
    'pascakuantum',
    'ML-KEM'
  ],
  ringkas: 'Mengenkripsi dengan logaritma diskret, membelah kunci untuk beberapa orang, dan membuktikan tahu rahasia tanpa menyebutnya.',
  fungsi: `**Tiga alat yang dibangun dari matematika yang sama: pangkat modulo prima.**

Terpakai di:

- **ElGamal** — dasar tanda tangan DSA dan banyak sistem pemungutan suara elektronik
- **Berbagi rahasia** — kunci utama perusahaan yang baru terbuka kalau 3 dari 5 orang hadir
- **Bukti tanpa pengetahuan** — masuk tanpa mengirim kata sandi, dan beberapa mata uang kripto
- **Pascakuantum** — kenapa semua di atas sedang diganti`,
  feynman: {
    inti: `**Berbagi rahasia**: peta harta dilipat menjadi garis. Dua titik cukup untuk menarik garis lurus. Satu titik saja tidak memberi tahu apa pun, karena garis lewat satu titik bisa ke mana saja. Bagikan lima titik kepada lima orang, dan dua orang mana pun bisa menemukan hartanya.

**Bukti tanpa pengetahuan**: gua berbentuk cincin dengan pintu rahasia di tengah. Kamu masuk dari kiri atau kanan. Temanmu berteriak "keluar dari kanan!" Kalau kamu selalu berhasil sepuluh kali, kamu pasti bisa membuka pintunya. Tetapi temanmu tetap tidak tahu mantranya.`,
    istilah: [
      {
        awam: 'garis dari dua titik',
        teknis: 'ambang (threshold)'
      },
      {
        awam: 'satu titik milik satu orang',
        teknis: 'share'
      },
      {
        awam: 'teriakan acak temanmu',
        teknis: 'tantangan (challenge)'
      },
      {
        awam: 'yakin tanpa tahu mantranya',
        teknis: 'zero-knowledge'
      },
      {
        awam: 'angka sekali pakai',
        teknis: 'nonce'
      }
    ],
    uji: [
      'Berapa titik yang dibutuhkan untuk skema 3 dari 5, dan kenapa?',
      'Apa yang terjadi kalau nonce ElGamal atau Schnorr dipakai dua kali?',
      'Kenapa tantangan harus dipilih setelah komitmen?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menjalankan ketiganya dengan angka kecil, dan menunjukkan kebocoran saat nonce diulang.',
    alat: [
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Hitung ElGamal dengan prima kecil',
        isi: 'Pakai p = 467 dan g = 2. Kerjakan satu enkripsi di kertas.'
      },
      {
        judul: 'Belah sebuah angka',
        isi: 'Buat garis f(x) = rahasia + a·x. Bagikan f(1), f(2), dan f(3).'
      },
      {
        judul: 'Satukan lagi',
        isi: 'Ambil dua titik, tarik garisnya, lalu baca nilainya di x = 0.'
      },
      {
        judul: 'Coba dengan satu titik',
        isi: 'Cari garis untuk dua rahasia berbeda yang sama-sama melewati titik itu.'
      },
      {
        judul: 'Jalankan Schnorr',
        isi: 'Komitmen, tantangan, jawaban. Periksa persamaannya.'
      },
      {
        judul: 'Ulangi noncenya',
        isi: 'Pakai nonce yang sama untuk dua tantangan, lalu hitung kunci rahasianya.'
      }
    ],
    cek: [
      'Dua gabungan titik yang berbeda memberi rahasia yang sama',
      'Schnorr palsu tidak lolos',
      'Kamu bisa menghitung kunci dari nonce yang diulang'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**ElGamal**

- Kunci rahasia x, kunci publik y = gˣ mod p
- Enkripsi: pilih k acak, kirim (gᵏ, m · yᵏ)
- Dekripsi: bagi bagian kedua dengan (gᵏ)ˣ

Karena k acak, pesan yang sama menghasilkan sandi berbeda setiap kali. Bayarannya: sandinya dua kali lebih panjang.

**Kurva eliptik** memakai rumus yang sama, tetapi "pangkat" diganti penjumlahan titik pada kurva. Kunci 256 bit setara RSA 3072 bit, jadi cocok untuk ponsel dan kartu.

**Shamir (k dari n)**

Polinom derajat k − 1 ditentukan tepat oleh k titik. Rahasianya di x = 0. Dengan k − 1 titik, **setiap** rahasia masih sama mungkinnya. Jadi keamanannya mutlak, tidak bergantung pada kekuatan komputer.

**Schnorr**

| Langkah | Pembukti | Pemeriksa |
|---|---|---|
| Komitmen | kirim t = gʳ | |
| Tantangan | | kirim c acak |
| Jawaban | kirim s = r + c·x | periksa gˢ = t · yᶜ |

Kalau tantangan dihitung dari hash, bukan dari lawan bicara, bukti ini berubah menjadi **tanda tangan** (cara Fiat-Shamir).

**Pascakuantum**

Komputer kuantum besar akan memecahkan RSA, Diffie-Hellman, ElGamal, dan kurva eliptik dengan algoritma Shor. NIST menerbitkan penggantinya pada 2024: **ML-KEM** (FIPS 203) untuk pertukaran kunci, serta **ML-DSA** (FIPS 204) dan **SLH-DSA** (FIPS 205) untuk tanda tangan. Shamir tidak terpengaruh.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `p, q, g, x = 23, 11, 2, 7                 # g berorde q
r = 5                                      # nonce yang DIPAKAI DUA KALI
s1, c1 = (r + 3 * x) % q, 3
s2, c2 = (r + 8 * x) % q, 8
print("kunci yang bocor:", (s1 - s2) * pow(c1 - c2, -1, q) % q, "| kunci asli:", x)`,
      penjelasan: `Dua persamaan, dua yang tidak diketahui: r dan x. Kurangkan, dan r hilang.

Kesalahan ini pernah terjadi sungguhan. Tanda tangan ECDSA di PlayStation 3 memakai nonce yang tetap, dan kunci rahasianya bisa dihitung orang.

Karena itu skema modern seperti Ed25519 menurunkan nonce dari pesan dan kunci, tidak mengandalkan pembangkit acak.`
    }
  ],
  kode: {
    python: String.raw`import random
random.seed(12)          # hanya supaya contoh ini bisa diulang; jangan dipakai untuk kunci sungguhan

# ---------- 1. ElGamal ----------
p, g = 467, 2
x = 127
y = pow(g, x, p)
def enkripsi(m):
    k = random.randrange(2, p - 1)
    return pow(g, k, p), m * pow(y, k, p) % p
def dekripsi(a, b):
    return b * pow(pow(a, x, p), -1, p) % p
print("== ElGamal, kunci publik", y, "==")
for _ in range(2):
    s = enkripsi(100)
    print("pesan 100 ->", s, "->", dekripsi(*s))

# ---------- 2. Shamir: 3 dari 5 ----------
P = 2 ** 61 - 1
def belah(rahasia, k, n):
    koef = [rahasia] + [random.randrange(P) for _ in range(k - 1)]
    return [(i, sum(c * pow(i, j, P) for j, c in enumerate(koef)) % P) for i in range(1, n + 1)]
def satukan(titik):
    total = 0
    for i, (xi, yi) in enumerate(titik):
        atas = bawah = 1
        for j, (xj, _) in enumerate(titik):
            if i != j:
                atas, bawah = atas * -xj % P, bawah * (xi - xj) % P
        total += yi * atas * pow(bawah, -1, P)
    return total % P
titik = belah(20261231, 3, 5)
print("\n== Shamir 3 dari 5 ==")
print("orang 1,2,3:", satukan(titik[:3]))
print("orang 2,4,5:", satukan([titik[1], titik[3], titik[4]]))
print("hanya 1,2  :", satukan(titik[:2]), "(angka tak berarti)")

# ---------- 3. Schnorr ----------
p2, q2, g2, x2 = 2039, 1019, 4, 777
y2 = pow(g2, x2, p2)
def lolos(tahu, putaran):
    for _ in range(putaran):
        c_tebak = random.randrange(2)
        if tahu:
            r = random.randrange(q2); t = pow(g2, r, p2)
        else:                                  # penipu menyiapkan jawaban untuk tantangan tebakannya
            s = random.randrange(q2); t = pow(g2, s, p2) * pow(y2, -c_tebak, p2) % p2
        c = random.randrange(2)                # tantangan 0 atau 1
        if tahu:
            s = (r + c * x2) % q2
        if pow(g2, s, p2) != t * pow(y2, c, p2) % p2:
            return False
    return True
print("\n== Bukti tanpa pengetahuan, tantangan 0 atau 1 ==")
print("yang tahu rahasianya lolos 10 putaran:", lolos(True, 10))
for n in (1, 5, 10):
    print("penipu,", n, "putaran:", sum(lolos(False, n) for _ in range(4000)) / 40, "% lolos")`
  },
  output: `== ElGamal, kunci publik 132 ==
pesan 100 -> (287, 417) -> 100
pesan 100 -> (353, 240) -> 100

== Shamir 3 dari 5 ==
orang 1,2,3: 20261231
orang 2,4,5: 20261231
hanya 1,2  : 692742665401362556 (angka tak berarti)

== Bukti tanpa pengetahuan, tantangan 0 atau 1 ==
yang tahu rahasianya lolos 10 putaran: True
penipu, 1 putaran: 50.525 % lolos
penipu, 5 putaran: 3.65 % lolos
penipu, 10 putaran: 0.125 % lolos`,
  proyek: [
    {
      nama: 'Kunci yang dipegang satu orang (tugas Blockchain, Keamanan Informasi)',
      isi: 'Aplikasi peraga verifikasi sertifikat yang kubuat belum memakai kunci penerbit. Kalau dikembangkan, setiap sertifikat sebaiknya ditandatangani. Tetapi itu melahirkan pertanyaan baru: siapa yang memegang kuncinya? Kalau satu orang, ia bisa menerbitkan apa saja, dan kalau kuncinya hilang, semuanya berhenti. Dengan Shamir 2 dari 3, kunci itu bisa dibagi ke tiga orang: satu orang nakal tidak cukup, dan satu orang yang kehilangan bagiannya tidak menghentikan semuanya. Ini gagasan pengembangan, belum ada di aplikasinya.'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memakai ulang nonce.',
      kenapa: 'Dua persamaan dengan nonce yang sama langsung membuka kunci rahasia.',
      benar: 'Ambil nonce baru dari CSPRNG, atau pakai skema deterministik seperti Ed25519.'
    },
    {
      salah: 'Membelah kunci dengan memotong teksnya menjadi tiga.',
      kenapa: 'Setiap orang tahu sepertiga kuncinya, sehingga sisanya jauh lebih mudah ditebak. Kehilangan satu bagian juga berarti kehilangan semuanya.',
      benar: 'Pakai Shamir: sebelum ambangnya tercapai, tidak ada informasi yang bocor.'
    },
    {
      salah: 'Menulis sendiri kripto semacam ini untuk produk sungguhan.',
      kenapa: 'Angka kecil, waktu proses yang bocor, dan pemeriksaan yang terlewat membuatnya rapuh.',
      benar: 'Pakai pustaka yang sudah diaudit. Kode di sini hanya untuk memahami.'
    }
  ],
  analogi: `**Shamir** seperti brankas bank dengan beberapa kunci. Manajer sendirian tidak bisa membukanya, tetapi manajer yang sakit juga tidak membuat bank tutup.

**Bukti tanpa pengetahuan** seperti membuktikan kepada temanmu yang buta warna bahwa dua bola berbeda warna. Ia menyembunyikannya di belakang punggung, kadang menukarnya, lalu bertanya "kutukar atau tidak?" Kamu selalu benar. Ia yakin bolanya berbeda, tetapi tetap tidak tahu mana yang merah.`,
  latihan: [
    'Kerjakan ElGamal dengan p = 23, g = 5, x = 6, k = 3, dan m = 10.',
    'Buat skema 2 dari 3 dengan rahasia 7 memakai modulo 11, lalu satukan dari dua titik.',
    'Hitung peluang penipu lolos setelah 20 putaran.',
    'Kenapa Shamir tetap aman walaupun ada komputer kuantum?'
  ],
  kunci: [
    {
      petunjuk: 'Hitung y = gˣ dulu. Lalu c₁ = gᵏ, dan c₂ = m × yᵏ. Semuanya modulo 23.',
      jawab: `- Kunci publik: y = 5⁶ mod 23 = **8**
- c₁ = 5³ mod 23 = 125 mod 23 = **10**
- Kunci bersama: 8³ mod 23 = 512 mod 23 = **6**
- c₂ = 10 × 6 mod 23 = 60 mod 23 = **14**

**Sandinya (10, 14).**

**Membukanya:** 10⁶ mod 23 = 6, yaitu kunci bersama yang sama. Invers 6 modulo 23 adalah 4, karena 24 ≡ 1. Lalu 14 × 4 = 56 ≡ **10**.`,
      bahasa: 'python',
      kode: `p, g, x, m = 23, 5, 6, 10
y = pow(g, x, p)
for k in (3, 7, 15):
    c1, c2 = pow(g, k, p), m * pow(y, k, p) % p
    print(f"k = {k:>2}: sandi ({c1}, {c2}) dibuka {c2 * pow(pow(c1, x, p), -1, p) % p}")
print("k = 3 dipakai dua kali, m = 10 dan 17: c2 berbanding", 17 * pow(y, 3, p) * pow(10 * pow(y, 3, p), -1, p) % p, "= 17/10 mod 23 =", 17 * pow(10, -1, p) % p)`,
      keluaran: `k =  3: sandi (10, 14) dibuka 10
k =  7: sandi (17, 5) dibuka 10
k = 15: sandi (19, 20) dibuka 10
k = 3 dipakai dua kali, m = 10 dan 17: c2 berbanding 4 = 17/10 mod 23 = 4`,
      catatan: 'Setiap k memberi sandi berbeda untuk pesan yang sama. **Tetapi k tidak boleh dipakai dua kali.** Baris terakhir menunjukkan perbandingan kedua pesannya langsung terlihat, sehingga tahu satu pesan berarti tahu keduanya.'
    },
    {
      petunjuk: 'Garis lurus f(x) = 7 + a·x. Pilih a, hitung tiga titik, lalu cari lagi nilai di x = 0.',
      jawab: `Pilih a = 3, jadi f(x) = 7 + 3x (mod 11):

- Orang 1: f(1) = **10**
- Orang 2: f(2) = 13 ≡ **2**
- Orang 3: f(3) = 16 ≡ **5**

**Menyatukan orang 1 dan 3:** f(0) = 10 × 3/(3 − 1) + 5 × 1/(1 − 3) = 15 − 5/2. Invers 2 modulo 11 adalah 6, jadi 15 − 30 = −15 ≡ **7**.`,
      bahasa: 'python',
      kode: `from itertools import combinations
P, titik = 11, {x: (7 + 3 * x) % 11 for x in (1, 2, 3)}
def satukan(t):
    r = 0
    for i in t:
        a = t[i]
        for j in t:
            if i != j: a = a * -j * pow(i - j, -1, P) % P
        r = (r + a) % P
    return r
for c in combinations(titik, 2): print("orang", c, "->", satukan({i: titik[i] for i in c}))
print("hanya orang 1: rahasia yang masih mungkin", [s for s in range(P) if any((s + a) % P == titik[1] for a in range(P))])`,
      keluaran: `orang (1, 2) -> 7
orang (1, 3) -> 7
orang (2, 3) -> 7
hanya orang 1: rahasia yang masih mungkin [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]`,
      catatan: `Dengan satu titik, **semua** sebelas rahasia masih sama mungkinnya. Orang itu tidak tahu apa pun yang tidak diketahui orang luar.

Nilai a harus acak, dan dibuang setelah ketiga bagiannya dibagikan.`
    },
    {
      petunjuk: 'Setiap putaran penipu lolos dengan peluang setengah.',
      jawab: `(1/2)²⁰ = 1 / 1.048.576 ≈ **0,000095%**, atau kira-kira satu dari sejuta.

**Kenapa setengah:** penipu bisa menyiapkan jawaban untuk tantangan 0, atau untuk tantangan 1, tetapi tidak untuk keduanya. Kalau ia bisa menjawab keduanya, berarti ia memang tahu rahasianya.

**Yang lebih hemat:** tantangannya bukan 0 atau 1, melainkan bilangan 128 bit. Satu putaran sudah memberi peluang 2⁻¹²⁸. Itulah yang dilakukan Schnorr pada praktiknya.

**Kalau tantangannya dihitung dari hash** (Fiat-Shamir), penipunya bisa mencoba jutaan kali di komputernya sendiri tanpa ada yang tahu. Karena itu 20 putaran cukup untuk percakapan langsung, tetapi jauh dari cukup untuk tanda tangan.`
    },
    {
      petunjuk: 'Kekuatan komputer berguna untuk mencari jawaban yang **bisa dikenali**. Kalau semua jawaban sama mungkinnya, apa yang dicari?',
      jawab: `Karena keamanannya **tidak bersandar pada soal yang sulit dihitung**. Dengan k − 1 bagian, setiap rahasia yang mungkin punya tepat satu polinom yang cocok. Tidak ada satu pun yang terlihat lebih benar.

Komputer kuantum mempercepat **pencarian**. Di sini tidak ada yang bisa dicari: semua jawaban lolos pemeriksaan.

| | Bersandar pada | Komputer kuantum besar |
|---|---|---|
| RSA | sulitnya memfaktorkan | runtuh (algoritma Shor) |
| ElGamal, kurva eliptik | sulitnya logaritma diskret | runtuh (algoritma Shor) |
| AES-256 | banyaknya kunci | melemah, masih cukup (algoritma Grover) |
| Shamir, one-time pad | tidak cukupnya keterangan | **tidak berubah** |

**Yang tetap bisa bocor adalah sekitarnya.** Kalau bagian-bagiannya dikirim lewat sambungan yang dilindungi RSA, dan rekamannya disimpan sampai komputer kuantum ada, bagian-bagian itulah yang terbaca.`
    }
  ]
});
