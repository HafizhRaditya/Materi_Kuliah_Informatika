/* ============================================================
   sistem-pakar.js — materi Sistem Pakar
   (IF21B08, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim dan dari rujukan:

     - Giarratano & Riley, Expert Systems: Principles and
       Programming
     - Buchanan & Shortliffe, Rule-Based Expert Systems (MYCIN)
     - Russell & Norvig, Artificial Intelligence
     - Shafer, A Mathematical Theory of Evidence
     - Forgy (1982), Rete
     - Cohen (1960), koefisien kappa

   Pengertian, komponen, serta forward dan backward chaining
   sudah dibahas di Kecerdasan Buatan (kb-sistem-pakar), dan
   logika fuzzy punya mata kuliahnya sendiri, jadi di sini
   tidak diulang.

   Contoh penyakit dan angka keyakinannya hanya untuk belajar,
   bukan nasihat medis. Semua contoh ditulis dengan Python murni
   tanpa pustaka, dan isi `output` disalin dari hasil
   eksekusinya. Percobaan di "Dari Proyekku" dijalankan ulang
   untuk catatan ini memakai basis aturan praktikum; percobaan
   itu bukan bagian dari tugas aslinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Penalaran Berbasis Kasus & Membangun Sistem Pakar
   ============================================================ */

TOPICS.push({
  id: 'sp-basis-aturan',
  judul: 'Akuisisi Pengetahuan & Verifikasi Basis Aturan',
  kategori: 'pakar',
  tag: ['akuisisi pengetahuan', 'verifikasi', 'tabel keputusan', 'redundansi', 'konflik', 'aturan melingkar', 'knowledge engineer'],
  ringkas: 'Aturan yang dikumpulkan dari pakar sering ganda, bertentangan, atau buntu; topik ini membahas cara menggali pengetahuan dan memeriksa basis aturan secara otomatis.',

  fungsi: `**Menemukan kesalahan di basis aturan sebelum pengguna yang menemukannya.**

Terpakai di:

- **Sistem diagnosis** — gejala, kerusakan, dan tindakan
- **Aturan bisnis** — persetujuan kredit, diskon, klaim
- **Kebijakan akses** — siapa boleh melakukan apa
- **Validasi formulir** — aturan yang saling bertabrakan`,

  feynman: {
    inti: `Kamu menyalin resep dari nenek dengan cara mengobrol. Hari ini ia berkata "kalau adonannya lengket, tambah tepung". Minggu depan: "kalau adonannya lengket, diamkan saja".

Nenek tidak berbohong. Ia punya **syarat tersembunyi** yang lupa disebutkan: yang kedua itu untuk adonan yang baru saja diuleni.

Pakar sering tidak sadar pada apa yang diketahuinya. Karena itu pekerjaannya ada dua: **menggali** lewat contoh nyata, lalu **memeriksa** kumpulan aturannya seperti memeriksa peta, mencari jalan buntu, jalan berputar, dan dua papan petunjuk yang berlawanan.`,
    istilah: [
      { awam: 'orang yang menggali dan menuliskan aturan', teknis: 'knowledge engineer' },
      { awam: 'aturan yang tertutup oleh aturan lain', teknis: 'subsumption (termuat)' },
      { awam: 'syaratnya sama, kesimpulannya berlawanan', teknis: 'konflik aturan' },
      { awam: 'syarat yang tidak bisa dipenuhi siapa pun', teknis: 'aturan buntu' },
      { awam: 'semua kombinasi syarat dalam satu tabel', teknis: 'tabel keputusan' }
    ],
    uji: [
      'Kenapa pakar sulit menyebutkan aturannya kalau hanya ditanya langsung?',
      'Apa beda aturan ganda dan aturan yang termuat?',
      'Kenapa dua aturan bertentangan bisa sama-sama benar?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menggali aturan dari kasus dan memeriksanya dengan program sebelum dipakai.',
    alat: ['Contoh kasus nyata', 'Tabel keputusan', 'Python'],
    langkah: [
      { judul: 'Mulai dari kasus, bukan teori',
        isi: `Minta pakar menyelesaikan sepuluh kasus sambil bersuara. Catat apa yang dilihatnya lebih dulu.` },
      { judul: 'Tulis aturan dan sumbernya',
        isi: `Setiap aturan mencantumkan dari kasus atau buku mana, serta tanggalnya.` },
      { judul: 'Samakan istilahnya',
        isi: `Dua nama untuk satu gejala akan membuat aturannya tidak pernah bertemu.` },
      { judul: 'Jalankan pemeriksaan otomatis',
        isi: `Ganda, termuat, bertentangan, buntu, melingkar, dan fakta yang tidak terpakai.` },
      { judul: 'Bawa kembali ke pakar',
        isi: `Tunjukkan temuannya. Aturan bertentangan biasanya memunculkan syarat yang terlupa.` }
    ],
    cek: [
      'Setiap aturan punya sumber',
      'Tidak ada dua istilah untuk satu hal',
      'Pemeriksaan otomatis dijalankan setiap kali aturan berubah',
      'Kombinasi tanpa kesimpulan diketahui dan ditangani'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — enam pertanyaan untuk sekumpulan aturan',

  konsep: `
**Menggali pengetahuan**

- **Wawancara terstruktur** — mudah, tetapi pakar cenderung memberi versi buku teks
- **Berpikir bersuara (protokol)** — pakar mengerjakan kasus sambil menjelaskan
- **Pengamatan** — melihat apa yang benar-benar dilakukan
- **Dari data** — pohon keputusan menghasilkan aturan yang bisa dikoreksi pakar

Kesulitan di tahap ini dikenal sebagai **knowledge acquisition bottleneck**: menggali aturan biasanya lebih lama daripada menulis programnya.

**Verifikasi dan validasi**

- **Verifikasi** — apakah basis aturannya dibangun dengan benar? Bisa diperiksa program
- **Validasi** — apakah jawabannya benar menurut kenyataan? Perlu kasus dan pakar

**Yang diperiksa**

- **Ganda** — syarat dan kesimpulan sama
- **Termuat** — kesimpulan sama, syaratnya lebih banyak; yang panjang tidak perlu
- **Bertentangan** — syarat sama, kesimpulan saling menolak
- **Buntu** — butuh fakta yang tidak pernah ditanyakan atau disimpulkan
- **Melingkar** — A membutuhkan B, B membutuhkan A
- **Bolong** — ada kombinasi yang tidak menghasilkan apa pun

Aturan termuat yang diberi **tingkat keyakinan** berbeda belum tentu salah: syarat tambahan bisa memperkuat kesimpulannya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`if sa == sb and ka == kb:
    print("ganda")
elif ka == kb and (sa < sb or sb < sa):   # himpunan bagian
    print("termuat")
elif sa == sb and saling_tolak(ka, kb):
    print("bertentangan")`,
      penjelasan: `
Sepuluh aturan contoh sengaja diberi penyakit, dan programnya menemukan semuanya:

- **R1 dan R2** sama persis; urutan syarat tidak berarti karena disimpan sebagai himpunan
- **R3** tidak perlu, sebab setiap kali R3 menyala, R1 pun menyala
- **R4 dan R5** bertentangan
- **R10** menunggu "kode_lama" yang tidak pernah ditanyakan, jadi tidak akan pernah menyala
- **lemas dan anemia** saling membutuhkan
- **pusing** ditanyakan kepada pengguna tetapi tidak dipakai aturan mana pun

**Bagian 2**: dari 256 kombinasi gejala, 72 tidak menghasilkan kesimpulan, dan **64** menghasilkan flu sekaligus alergi. Seperempat pengguna kemungkinan mendapat jawaban yang saling menolak kalau semua kombinasi sama seringnya.

**Bagian 3**: dua baris pertama tabelnya punya keputusan sama, jadi bisa digabung menjadi satu aturan.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Memeriksa basis aturan sebelum dipakai:
# ganda, termuat, bertentangan, buntu, melingkar.
# ============================================
from itertools import product

ATURAN = {
    "R1": ({"demam", "batuk"}, "flu"),
    "R2": ({"batuk", "demam"}, "flu"),
    "R3": ({"demam", "batuk", "pilek"}, "flu"),
    "R4": ({"bersin", "mata_gatal"}, "alergi"),
    "R5": ({"bersin", "mata_gatal"}, "flu"),
    "R6": ({"flu", "sesak"}, "rujuk"),
    "R7": ({"ruam"}, "campak"),
    "R8": ({"lemas"}, "anemia"),
    "R9": ({"anemia"}, "lemas"),
    "R10": ({"flu", "kode_lama"}, "istirahat"),
}
DITANYA = {"demam", "batuk", "pilek", "bersin", "mata_gatal",
           "sesak", "ruam", "pusing"}
TUJUAN = {"flu", "alergi", "campak", "rujuk", "istirahat"}
SALING_TOLAK = [("flu", "alergi")]

print("1) Temuan")
n = list(ATURAN)
for i, a in enumerate(n):
    for b in n[i + 1:]:
        (sa, ka), (sb, kb) = ATURAN[a], ATURAN[b]
        if sa == sb and ka == kb:
            print(f"  ganda        : {a} = {b}")
        elif ka == kb and (sa < sb or sb < sa):
            u, k = (a, b) if sa < sb else (b, a)
            print(f"  termuat      : {k} tidak perlu, ada {u}")
        elif sa == sb and any({ka, kb} == set(t)
                              for t in SALING_TOLAK):
            print(f"  bertentangan : {a} ({ka}) dan {b} ({kb})")
hasil = {k for _, k in ATURAN.values()}
syarat = set().union(*(s for s, _ in ATURAN.values()))
for a, (s, _) in ATURAN.items():
    for g in sorted(s - DITANYA - hasil):
        print(f"  buntu        : {a} perlu '{g}', tidak ada sumbernya")
print("  tak terpakai :", sorted(DITANYA - syarat))
print("  tanpa ujung  :", sorted(hasil - syarat - TUJUAN) or "-")


def melingkar(k, jalan=()):
    if k in jalan:
        return jalan[jalan.index(k):] + (k,)
    for s, h in ATURAN.values():
        if h == k:
            for g in sorted(s & hasil):
                x = melingkar(g, jalan + (k,))
                if x:
                    return x


print("  melingkar    :", " <- ".join(melingkar("lemas")))


def simpulkan(fakta):
    f, ubah = set(fakta), True
    while ubah:
        baru = {k for s, k in ATURAN.values() if s <= f} - f
        f |= baru
        ubah = bool(baru)
    return f & TUJUAN


print("\n2) Kelengkapan: semua kombinasi 8 gejala")
g = sorted(DITANYA)
kosong = tolak = 0
for bit in product((0, 1), repeat=len(g)):
    h = simpulkan(x for x, b in zip(g, bit) if b)
    kosong += not h
    tolak += "flu" in h and "alergi" in h
print(f"  {2 ** len(g)} kombinasi, {kosong} tanpa kesimpulan,"
      f" {tolak} menghasilkan flu dan alergi sekaligus")

print("\n3) Tabel keputusan: aturan yang bisa digabung")
T = {(1, 1): "tolak", (1, 0): "tolak", (0, 1): "periksa",
     (0, 0): "terima"}
print("  menunggak  penghasilan_rendah  keputusan")
for k, v in T.items():
    print(f"  {'ya' if k[0] else 'tidak':<11}"
          f"{'ya' if k[1] else 'tidak':<20}{v}")
print("  -> menunggak = ya selalu 'tolak': kolom kedua tidak perlu")`
  },

  output: `1) Temuan
  ganda        : R1 = R2
  termuat      : R3 tidak perlu, ada R1
  termuat      : R3 tidak perlu, ada R2
  bertentangan : R4 (alergi) dan R5 (flu)
  buntu        : R10 perlu 'kode_lama', tidak ada sumbernya
  tak terpakai : ['pusing']
  tanpa ujung  : -
  melingkar    : lemas <- anemia <- lemas

2) Kelengkapan: semua kombinasi 8 gejala
  256 kombinasi, 72 tanpa kesimpulan, 64 menghasilkan flu dan alergi sekaligus

3) Tabel keputusan: aturan yang bisa digabung
  menunggak  penghasilan_rendah  keputusan
  ya         ya                  tolak
  ya         tidak               tolak
  tidak      ya                  periksa
  tidak      tidak               terima
  -> menunggak = ya selalu 'tolak': kolom kedua tidak perlu`,

  proyek: [
    {
      nama: 'Memeriksa 23 aturan THT (praktikum Kecerdasan Buatan)',
      isi: `Sistem pakar THT di praktikumku punya 23 penyakit dan 37 gejala. Untuk catatan ini kujalankan pemeriksaan yang sama. Kabar baiknya: tidak ada gejala yang menganggur dan tidak ada dua penyakit dengan gejala persis sama. Tetapi ada dua temuan.

**11 pasangan termuat.** Misalnya semua gejala Sinusitis Maksilaris juga dimiliki Sinusitis Sfenoidalis, yang hanya menambahkan satu gejala. Di sini aturan termuat bukan kesalahan, karena kesimpulannya berbeda; artinya penyakit yang lebih umum akan selalu ikut muncul.

**Dua nama untuk satu gejala?** Daftarnya memuat G22 "Benjolan leher" dan G29 "Benjolan di leher". G22 hanya dipakai satu penyakit, G29 dipakai lima. Pengguna yang meraba benjolan di lehernya harus memilih salah satu, dan pilihannya menentukan penyakit yang muncul.

Aku tidak tahu apakah keduanya memang berbeda menurut dokter atau hanya terketik dua kali. Itulah gunanya pemeriksaan: ia tidak menjawab, ia menunjukkan **apa yang harus ditanyakan** kepada pakarnya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Bertanya "apa saja aturannya?" kepada pakar.',
      kenapa: 'Jawabannya versi buku teks, tanpa kebiasaan yang sebenarnya dipakai.',
      benar: 'Minta ia mengerjakan kasus nyata sambil bersuara.'
    },
    {
      salah: 'Menghapus salah satu aturan yang bertentangan tanpa bertanya.',
      kenapa: 'Yang hilang bisa jadi pengecualian yang penting.',
      benar: 'Tanyakan syarat apa yang membedakan keduanya.'
    },
    {
      salah: 'Menulis aturan tanpa sumber.',
      kenapa: 'Setahun kemudian tidak ada yang berani mengubahnya.',
      benar: 'Catat asal dan tanggalnya.'
    },
    {
      salah: 'Memeriksa basis aturan sekali saja.',
      kenapa: 'Satu aturan baru bisa membuat lingkaran atau konflik.',
      benar: 'Jalankan pemeriksaan setiap kali berubah.'
    }
  ],

  analogi: `Bayangkan **rambu lalu lintas** di kota yang dipasang oleh dua puluh petugas selama tiga puluh tahun.

Ada dua rambu yang sama di satu tiang, rambu "belok kanan" dan "dilarang belok kanan" di persimpangan yang sama, serta petunjuk ke jembatan yang sudah tidak ada. Setiap petugas bekerja benar pada harinya. Yang kurang adalah seseorang yang **menyusuri seluruh kota** dengan peta dan mencatat semuanya.`,

  latihan: [
    'Tambahkan aturan {"demam","ruam"} -> "campak" ke program. Temuan apa yang muncul?',
    'Buat tabel keputusan untuk diskon: anggota atau bukan, belanja di atas 100 ribu atau tidak, hari libur atau tidak. Gabungkan baris yang bisa digabung.',
    'Wawancarai seseorang yang ahli memasak atau servis motor. Tulis lima aturan dari satu kasus.',
    'Ubah pemeriksa lingkaran agar menemukan semua lingkaran, bukan hanya satu.'
  ]
});

TOPICS.push({
  id: 'sp-certainty-factor',
  judul: 'Certainty Factor: Menggabungkan Keyakinan',
  kategori: 'pakar',
  tag: ['certainty factor', 'MYCIN', 'keyakinan', 'CF gabungan', 'ketidakpastian', 'bukti', 'MB MD'],
  ringkas: 'Pakar jarang yakin seratus persen; topik ini membahas certainty factor gaya MYCIN, cara menggabungkannya, dan jebakan menghitung bukti yang sama dua kali.',

  fungsi: `**Menghitung seberapa yakin sistem pada kesimpulannya, dari beberapa petunjuk yang tidak pasti.**

Terpakai di:

- **Diagnosis** — gejala mendukung atau melemahkan dugaan
- **Tugas sistem pakar** — metode yang paling sering diminta
- **Penilaian risiko sederhana** — beberapa tanda digabung menjadi satu angka
- **Sistem tanpa data statistik** — hanya ada pendapat pakar`,

  feynman: {
    inti: `Kamu menebak apakah hujan akan turun. Awan gelap: "cukup yakin", katakan 60%. Lalu angin dingin datang: 50% lagi.

Kalau dijumlahkan menjadi 110%, itu tidak masuk akal. Jadi begini cara berpikirnya: setelah awan gelap, keraguanmu tinggal **40%**. Angin dingin menghapus **separuh dari keraguan yang tersisa**, yaitu 20%. Keyakinanmu menjadi 80%.

Setiap petunjuk baru hanya memakan sisa keraguan. Karena itu angkanya makin dekat ke seratus tetapi tidak pernah lewat.`,
    istilah: [
      { awam: 'angka keyakinan dari -1 sampai 1', teknis: 'certainty factor (CF)' },
      { awam: 'keyakinan pakar pada sebuah aturan', teknis: 'CF pakar (CF rule)' },
      { awam: 'keyakinan pengguna pada jawabannya', teknis: 'CF pengguna (CF evidence)' },
      { awam: 'dua keyakinan untuk kesimpulan yang sama', teknis: 'CF gabungan' },
      { awam: 'keyakinan turun di setiap mata rantai', teknis: 'perambatan CF' }
    ],
    uji: [
      'Kenapa dua CF 0,6 dan 0,5 tidak menjadi 1,1?',
      'Kenapa syarat yang digabung dengan DAN memakai nilai terkecil?',
      'Apa bahayanya memasukkan "demam" dan "suhu tinggi" sebagai dua bukti?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung CF dengan tangan dari jawaban pengguna sampai kesimpulan, dan mengenali kapan hasilnya menipu.',
    alat: ['Tabel aturan dengan CF pakar', 'Pilihan jawaban pengguna', 'Python atau kalkulator'],
    langkah: [
      { judul: 'Ubah jawaban menjadi angka',
        isi: `Misalnya yakin = 1, agak = 0,6, mungkin = 0,4, tidak = 0.` },
      { judul: 'Hitung CF syaratnya',
        isi: `DAN memakai nilai terkecil, ATAU memakai nilai terbesar.` },
      { judul: 'Kalikan dengan CF pakar',
        isi: `Hasilnya keyakinan dari satu aturan.` },
      { judul: 'Gabungkan aturan yang kesimpulannya sama',
        isi: `Dua-duanya positif: a + b(1 - a). Berlawanan tanda: (a + b) / (1 - min(|a|, |b|)).` },
      { judul: 'Tampilkan dengan jujur',
        isi: `Tulis sebagai tingkat keyakinan sistem, bukan "peluang sakit 88%".` }
    ],
    cek: [
      'Semua CF berada di antara -1 dan 1',
      'Bukti yang sebenarnya sama tidak dihitung dua kali',
      'Hasil tidak bergantung pada urutan bukti',
      'Tampilan tidak menyebut CF sebagai peluang'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — setiap bukti memakan sisa keraguan',

  konsep: `
**Asal-usul**

CF dikembangkan untuk **MYCIN**, sistem pakar infeksi darah di Stanford pada 1970-an. Para dokter tidak nyaman memberi peluang yang harus konsisten, jadi dibuat angka keyakinan yang lebih longgar:

CF = MB - MD (derajat percaya dikurangi derajat tidak percaya). Nilai 1 berarti pasti benar, -1 pasti salah, dan **0 berarti tidak tahu**, bukan "separuh yakin".

**Aturan hitungnya**

- **DAN** — nilai terkecil: rantai sekuat mata rantai terlemahnya
- **ATAU** — nilai terbesar
- **Satu aturan** — CF syarat × CF pakar
- **Gabungan** — tergantung tandanya, seperti pada langkah 4

**Kelebihan**: mudah dihitung, tidak perlu data statistik, dan setiap langkahnya bisa ditunjukkan.

**Kelemahan**:

- Menganggap setiap bukti **saling bebas**. Bukti yang berkaitan membuat keyakinannya berlebihan
- Tidak memakai peluang awal: penyakit langka dan umum diperlakukan sama
- Banyak bukti lemah bisa terlihat seperti kepastian

**Kapan dipakai**: aturannya dari pakar, tidak ada data, dan hasilnya dipakai untuk mengurutkan dugaan. Kalau ada data, pertimbangkan Bayes di topik berikutnya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def gabung(a, b):
    if a >= 0 and b >= 0:
        return a + b * (1 - a)          # makan sisa keraguan
    if a < 0 and b < 0:
        return a + b * (1 + a)
    return (a + b) / (1 - min(abs(a), abs(b)))   # berlawanan`,
      penjelasan: `
**Bagian 1**: untuk flu, tiga aturan bertambah pelan: 0,40, 0,544, lalu 0,681. Untuk alergi, bersin dan mata gatal memberi 0,32, tetapi demam bernilai -0,60, sehingga hasilnya **-0,412**: sistem cenderung menolak alergi. Pada aturan batuk dan pilek, CF syaratnya 0,4, yang terkecil dari 0,6 dan 0,4.

**Bagian 2**: urutannya dibalik pun hasilnya tetap 0,880.

**Bagian 3**: dua puluh bukti yang masing-masing hanya 0,2 menghasilkan 0,988. Secara rumus benar, tetapi patut dicurigai: jarang ada dua puluh petunjuk yang benar-benar bebas.

**Bagian 4**: demam yang dihitung dua kali dengan nama lain menaikkan keyakinan dari 0,40 ke 0,64 **tanpa informasi baru**.

**Bagian 5**: tiga aturan berantai menurunkan 0,9 menjadi 0,461.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Certainty factor (gaya MYCIN): menggabungkan
# bukti yang mendukung dan yang menolak.
# ============================================


def gabung(a, b):
    if a >= 0 and b >= 0:
        return a + b * (1 - a)
    if a < 0 and b < 0:
        return a + b * (1 + a)
    return (a + b) / (1 - min(abs(a), abs(b)))


# (syarat, kesimpulan, CF pakar) -- angka contoh, bukan data medis
ATURAN = [
    (("demam",), "flu", 0.4),
    (("batuk", "pilek"), "flu", 0.6),
    (("nyeri_otot",), "flu", 0.5),
    (("bersin", "mata_gatal"), "alergi", 0.8),
    (("demam",), "alergi", -0.6),
]
JAWAB = {"yakin": 1.0, "agak": 0.6, "mungkin": 0.4, "tidak": 0.0}


def diagnosis(fakta, jejak=False):
    cf = {}
    for syarat, h, pakar in ATURAN:
        e = min(fakta.get(s, 0) for s in syarat)      # DAN = min
        if e <= 0:
            continue
        baru = e * pakar
        lama = cf.get(h)
        cf[h] = baru if lama is None else gabung(lama, baru)
        if jejak:
            print(f"  {' & '.join(syarat):<19} -> {h:<7}"
                  f" {e:.1f} x {pakar:+.1f} = {baru:+.2f}"
                  f"   total {cf[h]:+.3f}")
    return cf


print("1) Satu pasien, langkah demi langkah")
p = {"demam": JAWAB["yakin"], "batuk": JAWAB["agak"],
     "pilek": JAWAB["mungkin"], "bersin": JAWAB["agak"],
     "mata_gatal": JAWAB["mungkin"], "nyeri_otot": JAWAB["agak"]}
diagnosis(p, True)

print("\n2) Urutan bukti tidak berpengaruh, dan tidak lewat 1")
b = [0.6, 0.5, 0.4]
for u in (b, b[::-1]):
    t = 0
    for x in u:
        t = gabung(t, x)
    print(f"  {u} -> {t:.3f}")

print("\n3) Banyak bukti lemah menjadi keyakinan besar")
t = 0
for k in range(1, 21):
    t = gabung(t, 0.2)
    if k in (1, 5, 10, 20):
        print(f"  {k:2} bukti ber-CF 0,2 -> {t:.3f}")

print("\n4) Bukti yang sama dihitung dua kali")
print(f"  'demam' 0,4                     : {0.4:.2f}")
print(f"  'demam' dan 'suhu tinggi' 0,4   : {gabung(.4, .4):.2f}")

print("\n5) Rantai aturan melemahkan keyakinan")
t = 0.9
for k in (0.8, 0.8, 0.8):
    t *= k
    print(f"  setelah aturan ber-CF {k}: {t:.3f}")`
  },

  output: `1) Satu pasien, langkah demi langkah
  demam               -> flu     1.0 x +0.4 = +0.40   total +0.400
  batuk & pilek       -> flu     0.4 x +0.6 = +0.24   total +0.544
  nyeri_otot          -> flu     0.6 x +0.5 = +0.30   total +0.681
  bersin & mata_gatal -> alergi  0.4 x +0.8 = +0.32   total +0.320
  demam               -> alergi  1.0 x -0.6 = -0.60   total -0.412

2) Urutan bukti tidak berpengaruh, dan tidak lewat 1
  [0.6, 0.5, 0.4] -> 0.880
  [0.4, 0.5, 0.6] -> 0.880

3) Banyak bukti lemah menjadi keyakinan besar
   1 bukti ber-CF 0,2 -> 0.200
   5 bukti ber-CF 0,2 -> 0.672
  10 bukti ber-CF 0,2 -> 0.893
  20 bukti ber-CF 0,2 -> 0.988

4) Bukti yang sama dihitung dua kali
  'demam' 0,4                     : 0.40
  'demam' dan 'suhu tinggi' 0,4   : 0.64

5) Rantai aturan melemahkan keyakinan
  setelah aturan ber-CF 0.8: 0.720
  setelah aturan ber-CF 0.8: 0.576
  setelah aturan ber-CF 0.8: 0.461`,

  proyek: [
    {
      nama: 'Kalau aturan THT diberi CF sembarangan (praktikum Kecerdasan Buatan)',
      isi: `Sistem pakar THT praktikumku menghitung **persentase kecocokan**: gejala yang cocok dibagi gejala penyakit itu. Untuk catatan ini kucoba menggantinya dengan CF. Karena tidak ada pakar, CF-nya kukarang dengan cara yang terdengar masuk akal: gejala yang hanya dimiliki satu penyakit bernilai 1, yang dimiliki sepuluh penyakit bernilai 0,1.

Lalu kubuat 4.000 pasien tiruan: setiap gejala penyakitnya muncul dengan peluang 80%, dan gejala lain ikut muncul 5%.

| Cara | Dugaan pertama benar | Skor teratas seri |
|---|---|---|
| persentase kecocokan | 68,8% | 29,9% |
| CF karanganku | 36,7% | 49,0% |

CF-nya **jauh lebih buruk**. Gejala khas bernilai 1 membuat keyakinan langsung penuh, sehingga satu gejala yang muncul kebetulan mengalahkan enam gejala yang cocok, dan banyak penyakit seri di angka 1.

Pelajarannya: rumus CF tidak memberi pengetahuan apa pun. Kualitasnya datang dari **angka pakarnya**, dan angka 1 hampir tidak pernah pantas dipakai.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menulis hasil CF sebagai "peluang sakit 88%".',
      kenapa: 'CF bukan peluang, dan pengguna bisa salah mengambil keputusan.',
      benar: 'Tulis "tingkat keyakinan sistem", dan sarankan memeriksakan diri.'
    },
    {
      salah: 'Memberi CF 1 pada aturan.',
      kenapa: 'Satu bukti langsung membuat kesimpulan pasti, dan bukti lain tidak berarti.',
      benar: 'Pakai paling tinggi sekitar 0,9 kecuali memang definisi.'
    },
    {
      salah: 'Memasukkan gejala yang sama dengan nama berbeda.',
      kenapa: 'Keyakinannya naik tanpa informasi baru.',
      benar: 'Gabungkan gejala yang berkaitan menjadi satu syarat.'
    },
    {
      salah: 'Menganggap CF 0 berarti lima puluh persen.',
      kenapa: 'Nol berarti belum ada bukti ke arah mana pun.',
      benar: 'Tampilkan sebagai "belum bisa disimpulkan".'
    }
  ],

  analogi: `Bayangkan **mengepel lantai kotor**.

Usapan pertama membersihkan 60% kotoran. Usapan kedua, yang sedikit lebih lemah, membersihkan separuh dari **yang tersisa**, bukan separuh dari kotoran awal. Lantainya makin bersih, tetapi tidak pernah lebih dari bersih. Mengepel bagian yang sama dua kali lalu mencatatnya sebagai dua ruangan yang berbeda adalah kesalahan "demam" dan "suhu tinggi".`,

  latihan: [
    'Hitung CF gabungan untuk 0,7, 0,3, dan -0,4 dengan tangan.',
    'Pengguna menjawab "agak" untuk batuk dan "yakin" untuk pilek. Berapa CF aturan batuk & pilek pada program?',
    'Ubah aturan demam terhadap alergi menjadi -0,2. Bagaimana kesimpulannya berubah?',
    'Rancang lima pilihan jawaban untuk pengguna beserta CF-nya, dan jelaskan alasannya.'
  ]
});

TOPICS.push({
  id: 'sp-bayes',
  judul: 'Teorema Bayes & Jaringan Bayes',
  kategori: 'pakar',
  tag: ['bayes', 'jaringan bayes', 'peluang awal', 'likelihood ratio', 'explaining away', 'diagnosis', 'ketidakpastian'],
  ringkas: 'Bayes memperhitungkan seberapa umum sebuah penyebab sebelum bukti datang; topik ini membahas pembaruan bertahap, rasio peluang, dan jaringan Bayes.',

  fungsi: `**Memperbarui dugaan secara konsisten setiap kali ada bukti baru.**

Terpakai di:

- **Diagnosis dengan data** — seberapa sering gejala muncul pada penyakit itu
- **Membaca hasil tes** — positif belum tentu sakit
- **Melacak kerusakan mesin** — penyebab yang saling memengaruhi
- **Penyaring spam** — naive Bayes adalah bentuk sederhananya`,

  feynman: {
    inti: `Kamu mendengar suara di dapur tengah malam. Bisa **kucing**, bisa **pencuri**. Suaranya cocok untuk keduanya.

Kenapa kamu tidak langsung panik? Karena kucing di dapur terjadi setiap minggu, sedangkan pencuri hampir tidak pernah. Kamu menimbang dua hal: seberapa cocok buktinya, dan **seberapa sering hal itu terjadi** sejak awal.

Kalau kemudian terdengar kunci dibuka, timbangannya bergeser jauh. Dugaan lamamu menjadi titik awal untuk bukti berikutnya. Bayes adalah cara menghitung kebiasaan berpikir itu dengan angka.`,
    istilah: [
      { awam: 'dugaan sebelum ada bukti', teknis: 'peluang awal (prior)' },
      { awam: 'dugaan setelah ada bukti', teknis: 'peluang akhir (posterior)' },
      { awam: 'seberapa cocok bukti dengan sebuah dugaan', teknis: 'likelihood' },
      { awam: 'satu penyebab membuat penyebab lain kurang dicurigai', teknis: 'explaining away' },
      { awam: 'gambar panah sebab-akibat dengan tabel peluang', teknis: 'jaringan Bayes' }
    ],
    uji: [
      'Kenapa tes yang 95% akurat bisa salah hampir setiap kali positif?',
      'Kenapa gejala yang TIDAK ada juga merupakan bukti?',
      'Kenapa penyiram yang menyala membuat hujan kurang dicurigai?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung peluang akhir dari beberapa bukti dan menggambar jaringan sebab-akibat sederhana.',
    alat: ['Peluang awal tiap penyebab', 'Peluang gejala per penyebab', 'Python'],
    langkah: [
      { judul: 'Daftar penyebabnya',
        isi: `Sertakan "lainnya", supaya jumlah peluangnya 1 dan sistem boleh berkata tidak cocok.` },
      { judul: 'Tulis peluang awal',
        isi: `Ambil dari data populasi penggunanya, bukan dari populasi umum kalau keduanya berbeda.` },
      { judul: 'Tulis peluang gejala per penyebab',
        isi: `Dari data atau perkiraan pakar. Hindari angka 0 dan 1.` },
      { judul: 'Kalikan lalu normalkan',
        isi: `Kalikan peluang awal dengan peluang buktinya, lalu bagi dengan jumlahnya.` },
      { judul: 'Gambar ketergantungannya',
        isi: `Kalau dua gejala berkaitan walau penyebabnya sudah diketahui, jangan perlakukan sebagai bebas.` }
    ],
    cek: [
      'Peluang awal berasal dari populasi yang tepat',
      'Tidak ada peluang 0 atau 1',
      'Gejala yang tidak ada ikut diperhitungkan',
      'Ada kemungkinan "lainnya"'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dugaan lama kali kecocokan, lalu dibagi rata',

  konsep: `
**Teorema Bayes**

P(penyebab | bukti) = P(bukti | penyebab) × P(penyebab) / P(bukti)

Penyebutnya hanya penormal: jumlah pembilang untuk semua penyebab.

**Bentuk odds**

odds akhir = odds awal × LR, dengan LR = P(bukti | sakit) / P(bukti | tidak sakit).

- LR 1 berarti buktinya tidak berguna
- LR 10 ke atas berarti buktinya kuat
- LR di bawah 1 melemahkan dugaan

Bentuk ini enak dihitung di kepala dan sering dipakai di kedokteran.

**Bukti bertahap**

Peluang akhir menjadi peluang awal untuk bukti berikutnya. Ini sah kalau buktinya bebas satu sama lain **setelah penyebabnya diketahui** (asumsi naive Bayes).

**Jaringan Bayes**

Panah menunjukkan sebab-akibat, dan setiap simpul punya tabel peluang yang hanya bergantung pada induknya. Tabelnya jauh lebih kecil daripada tabel gabungan penuh.

**Explaining away**: dua penyebab yang tadinya bebas menjadi berkaitan setelah akibatnya diketahui. Rumput basah menaikkan dugaan hujan; mengetahui penyiramnya menyala menurunkannya lagi.

**Dibandingkan CF**: Bayes punya dasar peluang yang konsisten dan memakai peluang awal, tetapi membutuhkan lebih banyak angka.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def perbarui(p, gejala, ada):
    b = {h: v * (PELUANG[gejala][h] if ada
                 else 1 - PELUANG[gejala][h])   # tidak ada = bukti juga
         for h, v in p.items()}
    t = sum(b.values())
    return {h: v / t for h, v in b.items()}`,
      penjelasan: `
**Bagian 1**: penyakit 1 dari 1.000 dengan tes 95% akurat. Setelah positif, peluang sakitnya hanya **1,9%**, sebab dari 1.000 orang ada sekitar 50 positif palsu dan hanya 1 yang sakit. Dua kali positif menaikkannya menjadi 26,5%, dengan anggapan kesalahan kedua tes saling bebas.

**Bagian 2**: demam membuat flu menjadi 66%. Ruam menaikkan campak dari 0,7% ke 12%, tetapi flu tetap teratas karena campak jarang. Tidak adanya bersin menurunkan alergi dari 16% ke 4%.

**Bagian 3**: odds 0,111 dikali 9 menjadi 1, artinya 50%.

**Bagian 4**: rumput basah menaikkan dugaan hujan dari 0,200 ke 0,484. Begitu diketahui penyiramnya menyala, turun menjadi 0,236. Hujan dan penyiram tidak saling memengaruhi; yang berubah adalah **penjelasan** untuk rumput basahnya.

**Bagian 5**: tabel penuh untuk 20 gejala butuh lebih dari sejuta angka; naive Bayes dengan 5 penyakit cukup 104.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Teorema Bayes di sistem pakar: peluang awal,
# bukti berurutan, dan jaringan Bayes.
# ============================================
from itertools import product

print("1) Tes 95% akurat untuk penyakit 1 dari 1000")
p, peka, khusus = 0.001, 0.95, 0.95
pos = p * peka + (1 - p) * (1 - khusus)
print(f"  peluang sakit setelah positif : {p * peka / pos:.1%}")
q = p * peka / pos
pos2 = q * peka + (1 - q) * (1 - khusus)
print(f"  setelah dua kali positif      : {q * peka / pos2:.1%}")

print("\n2) Diagnosis dengan beberapa bukti (angka contoh)")
AWAL = {"flu": 0.10, "alergi": 0.08, "campak": 0.001,
        "lainnya": 0.819}
PELUANG = {   # P(gejala ada | penyakit)
    "demam": {"flu": .9, "alergi": .05, "campak": .95, "lainnya": .05},
    "ruam": {"flu": .05, "alergi": .3, "campak": .95, "lainnya": .02},
    "bersin": {"flu": .6, "alergi": .9, "campak": .4, "lainnya": .1},
}


def perbarui(p, gejala, ada):
    b = {h: v * (PELUANG[gejala][h] if ada else 1 - PELUANG[gejala][h])
         for h, v in p.items()}
    t = sum(b.values())
    return {h: v / t for h, v in b.items()}


p = AWAL
for g, ada in (("demam", True), ("ruam", True), ("bersin", False)):
    p = perbarui(p, g, ada)
    print(f"  {g + (' ada' if ada else ' tidak'):<13}",
          {h: round(v, 3) for h, v in p.items()})

print("\n3) Rasio peluang (likelihood ratio) lebih mudah dihitung")
odds = AWAL["flu"] / (1 - AWAL["flu"])
print(f"  odds awal {odds:.3f}; LR+ = 9 -> odds {odds * 9:.3f},"
      f" peluang {odds * 9 / (1 + odds * 9):.1%}")

print("\n4) Jaringan Bayes: hujan dan penyiram membasahi rumput")
P_H, P_S = 0.2, 0.3
P_B = {(1, 1): .99, (1, 0): .9, (0, 1): .8, (0, 0): .01}


def tanya(sasaran, **bukti):
    atas = bawah = 0
    for h, s, b in product((0, 1), repeat=3):
        d = {"hujan": h, "siram": s, "basah": b}
        if any(d[k] != v for k, v in bukti.items()):
            continue
        q = (P_H if h else 1 - P_H) * (P_S if s else 1 - P_S)
        q *= P_B[h, s] if b else 1 - P_B[h, s]
        bawah += q
        atas += q * d[sasaran]
    return atas / bawah


print(f"  P(hujan)                         = {tanya('hujan'):.3f}")
print(f"  P(hujan | rumput basah)          ="
      f" {tanya('hujan', basah=1):.3f}")
print(f"  P(hujan | basah, penyiram nyala) ="
      f" {tanya('hujan', basah=1, siram=1):.3f}")

print("\n5) Banyak angka yang harus diisi, 20 gejala biner")
print(f"  tabel gabungan penuh : {2 ** 20 - 1:,}".replace(",", "."))
print("  naive, 5 penyakit    :", 4 + 5 * 20)`
  },

  output: `1) Tes 95% akurat untuk penyakit 1 dari 1000
  peluang sakit setelah positif : 1.9%
  setelah dua kali positif      : 26.5%

2) Diagnosis dengan beberapa bukti (angka contoh)
  demam ada     {'flu': 0.662, 'alergi': 0.029, 'campak': 0.007, 'lainnya': 0.301}
  ruam ada      {'flu': 0.606, 'alergi': 0.162, 'campak': 0.122, 'lainnya': 0.11}
  bersin tidak  {'flu': 0.563, 'alergi': 0.038, 'campak': 0.169, 'lainnya': 0.23}

3) Rasio peluang (likelihood ratio) lebih mudah dihitung
  odds awal 0.111; LR+ = 9 -> odds 1.000, peluang 50.0%

4) Jaringan Bayes: hujan dan penyiram membasahi rumput
  P(hujan)                         = 0.200
  P(hujan | rumput basah)          = 0.484
  P(hujan | basah, penyiram nyala) = 0.236

5) Banyak angka yang harus diisi, 20 gejala biner
  tabel gabungan penuh : 1.048.575
  naive, 5 penyakit    : 104`,

  proyek: [
    {
      nama: 'Bayes untuk aturan THT, dan kenapa hasilnya terlalu bagus (praktikum Kecerdasan Buatan)',
      isi: `Dengan 4.000 pasien tiruan yang sama seperti di topik Certainty Factor, kubandingkan tiga cara memilih dugaan dari basis aturan THT:

| Cara | Dugaan pertama benar | Masuk tiga besar |
|---|---|---|
| persentase kecocokan (praktikum) | 68,8% | 94,5% |
| Jaccard | 83,4% | 94,7% |
| naive Bayes, gejala 80% dan derau 5% | 85,9% | 97,4% |

Naive Bayes menang, tetapi **jangan terkesan dulu**: pasien tiruannya kubuat dengan aturan 80% dan 5% yang persis sama dengan anggapan modelnya. Itu seperti mengerjakan ujian dengan kunci yang dibuat sendiri. Peluang awalnya juga kusamakan untuk semua penyakit, padahal radang tenggorokan jauh lebih sering daripada kanker laring.

Yang bisa kuambil dengan aman: persentase kecocokan kalah karena tidak pernah menghitung gejala yang **tidak cocok**. Jaccard memperbaikinya dengan satu baris kode dan hampir menyamai Bayes, tanpa memerlukan angka peluang apa pun.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengabaikan peluang awal.',
      kenapa: 'Penyakit langka yang gejalanya cocok akan selalu terlihat menakutkan.',
      benar: 'Masukkan peluang awal dari populasi yang tepat.'
    },
    {
      salah: 'Memakai peluang 0 untuk gejala yang "tidak mungkin".',
      kenapa: 'Satu jawaban yang salah tekan menghapus penyakitnya selamanya.',
      benar: 'Pakai angka kecil, misalnya 0,01.'
    },
    {
      salah: 'Mengalikan bukti yang saling berkaitan.',
      kenapa: 'Bukti yang sama dihitung berkali-kali.',
      benar: 'Gabungkan, atau gambar ketergantungannya di jaringan Bayes.'
    },
    {
      salah: 'Hanya memakai gejala yang ada.',
      kenapa: 'Ketiadaan gejala utama adalah petunjuk yang kuat.',
      benar: 'Kalikan juga dengan 1 - peluangnya.'
    }
  ],

  analogi: `Bayangkan **kunci yang hilang**.

Awalnya kamu paling curiga pada saku jaket, karena biasanya di sana. Kamu merogohnya dan tidak ada. Dugaanmu bergeser ke meja, lalu ke mobil. Kamu tidak mulai dari nol setiap kali; **hasil pencarian terakhir menjadi titik awal** berikutnya. Dan kalau temanmu berkata "aku meminjam mobilmu tadi", saku jaket langsung terasa kurang mungkin, walaupun kamu tidak memeriksanya lagi.`,

  latihan: [
    'Tes dengan kepekaan 90% dan kekhususan 99% dipakai pada penyakit 1 dari 100. Berapa peluang sakit setelah positif?',
    'Ubah peluang awal campak menjadi 0,05, misalnya saat wabah. Apa dugaan teratas setelah tiga bukti?',
    'Hitung P(siram | basah) dan P(siram | basah, hujan) dengan program itu.',
    'Gambar jaringan Bayes untuk "laptop tidak menyala" dengan tiga penyebab dan dua gejala.'
  ]
});

TOPICS.push({
  id: 'sp-dempster-shafer',
  judul: 'Dempster-Shafer: Menyatakan Ketidaktahuan',
  kategori: 'pakar',
  tag: ['dempster-shafer', 'belief', 'plausibility', 'mass function', 'konflik', 'ketidakpastian', 'zadeh'],
  ringkas: 'Teori Dempster-Shafer bisa menyimpan keyakinan untuk sekelompok kemungkinan dan untuk "belum tahu"; topik ini membahas belief, plausibility, dan paradoks saat bukti bertentangan.',

  fungsi: `**Membedakan "tidak yakin" dari "tidak tahu".**

Terpakai di:

- **Diagnosis bertahap** — gejala menunjuk kelompok penyakit, bukan satu
- **Penggabungan sensor** — radar dan kamera dengan keandalan berbeda
- **Tugas sistem pakar** — alternatif untuk certainty factor
- **Penilaian bukti** — menyatakan rentang, bukan satu angka`,

  feynman: {
    inti: `Seorang saksi berkata: "Pelakunya memakai jaket merah." Ada tiga orang berjaket merah. Kamu percaya saksinya 70%.

Keyakinan 70% itu untuk **siapa**? Bukan untuk satu orang, melainkan untuk **kelompok** berjaket merah. Kamu belum bisa membaginya. Dan 30% sisanya bukan berarti "pasti bukan mereka", melainkan "saksinya mungkin salah, jadi aku tidak tahu".

Dempster-Shafer membiarkan kamu menyimpan keduanya apa adanya. Ketika saksi kedua menyebut "pakai topi", barulah kelompoknya menyempit menjadi orang yang berjaket merah **dan** bertopi.`,
    istilah: [
      { awam: 'keyakinan yang dititipkan ke sebuah kelompok', teknis: 'mass function (m)' },
      { awam: 'semua kemungkinan', teknis: 'frame of discernment (theta)' },
      { awam: 'keyakinan minimum yang pasti mendukung', teknis: 'belief' },
      { awam: 'batas atas yang belum terbantah', teknis: 'plausibility' },
      { awam: 'seberapa jauh dua bukti berlawanan', teknis: 'konflik (K)' }
    ],
    uji: [
      'Kenapa 30% sisanya diberikan kepada "semua kemungkinan"?',
      'Apa arti rentang [0,2 ; 0,9] dibanding angka 0,5?',
      'Kenapa dua pakar yang bertentangan bisa menghasilkan jawaban yang aneh?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menggabungkan dua atau tiga bukti dengan tabel irisan dan membaca rentang keyakinannya.',
    alat: ['Daftar kemungkinan', 'Bukti beserta kelompok yang ditunjuk', 'Python atau tabel tangan'],
    langkah: [
      { judul: 'Tulis semua kemungkinannya',
        isi: `Himpunan ini harus lengkap; kalau jawabannya ada di luar, hasilnya pasti salah.` },
      { judul: 'Titipkan massa tiap bukti',
        isi: `Misalnya 0,7 untuk {flu, dbd, tifus} dan 0,3 untuk semua kemungkinan.` },
      { judul: 'Buat tabel irisan',
        isi: `Baris bukti pertama, kolom bukti kedua, isi selnya irisan kedua kelompok dengan massa hasil kali.` },
      { judul: 'Kumpulkan dan normalkan',
        isi: `Jumlahkan sel yang irisannya sama. Sel kosong adalah konflik K; bagi sisanya dengan 1 - K.` },
      { judul: 'Baca sebagai rentang',
        isi: `Laporkan [belief, plausibility], dan sebutkan konfliknya kalau besar.` }
    ],
    cek: [
      'Jumlah massa setiap bukti adalah 1',
      'Konflik K dihitung dan diperiksa',
      'Belief tidak lebih besar daripada plausibility',
      'Bukti yang digabung berasal dari sumber yang berbeda'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — irisan kelompok menyempitkan dugaan',

  konsep: `
**Bedanya dengan peluang**

Peluang harus dibagi ke setiap kemungkinan. Tanpa informasi, empat penyakit masing-masing mendapat 0,25, seolah-olah kita tahu keempatnya sama mungkin. Dempster-Shafer menitipkan 1,0 ke **seluruh** himpunan: rentang setiap penyakit [0, 1], yang berarti "belum tahu".

**Belief dan plausibility**

- **Belief(A)** — jumlah massa semua kelompok yang seluruhnya ada di dalam A
- **Plausibility(A)** — jumlah massa semua kelompok yang bersinggungan dengan A
- Selisihnya adalah ketidaktahuan tentang A

**Aturan gabungan Dempster**

m(A) = jumlah m1(X)·m2(Y) untuk semua X ∩ Y = A, dibagi (1 - K), dengan K jumlah hasil kali yang irisannya kosong.

**Paradoks Zadeh**

Kalau konfliknya hampir total, normalisasi memperbesar sisa yang sangat kecil. Dua dokter yang masing-masing 99% yakin pada penyakit berbeda, dan sama-sama memberi 1% pada penyakit ketiga, menghasilkan "pasti penyakit ketiga".

Obatnya:

- **Periksa K** — kalau mendekati 1, jangan percaya hasilnya
- **Diskon** — sisihkan sebagian massa untuk "sumbernya mungkin salah"
- **Aturan lain** — misalnya memindahkan konflik ke ketidaktahuan (Yager)

**Biaya**: ada 2^n kelompok yang mungkin untuk n kemungkinan, jadi kelompoknya perlu dibatasi.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for x, p in a.items():
    for y, q in b.items():
        i = x & y                 # irisan dua kelompok
        if i:
            h[i] = h.get(i, 0) + p * q
        else:
            konflik += p * q      # tidak mungkin dua-duanya benar`,
      penjelasan: `
**Bagian 1**: demam menitipkan 0,7 ke {dbd, flu, tifus}, belum memilih satu pun. Bintik merah menunjuk {alergi, dbd}. Irisannya hanya dbd, yang langsung mendapat 0,42. Trombosit turun menaikkannya menjadi 0,884. Penyempitan itu muncul dari irisan, tanpa ada aturan khusus.

**Bagian 2**: dbd [0,884 ; 1,000]: kuat dan tidak ada yang membantahnya. Flu [0 ; 0,080]: tidak ada bukti yang khusus mendukungnya, tetapi belum sepenuhnya tertutup.

**Bagian 3**: tanpa bukti, rentangnya [0, 1]. Itu lebih jujur daripada 0,25.

**Bagian 4**: konflik 0,9999 dan jawabannya "tifus, pasti", padahal kedua dokter hampir menolaknya. Setelah masing-masing didiskon 10%, hasilnya flu 0,469 dan dbd 0,469, dan tifus tinggal 0,010. Itu jawaban yang masuk akal: **kedua dokternya belum sepakat**.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Dempster-Shafer: keyakinan untuk himpunan,
# termasuk untuk "belum tahu".
# ============================================
from functools import reduce

SEMUA = frozenset("flu alergi dbd tifus".split())
S = lambda s: frozenset(s.split())


def gabung(a, b, normal=True):
    h, konflik = {}, 0.0
    for x, p in a.items():
        for y, q in b.items():
            i = x & y
            if i:
                h[i] = h.get(i, 0) + p * q
            else:
                konflik += p * q
    if normal:
        h = {k: v / (1 - konflik) for k, v in h.items()}
    return h, konflik


percaya = lambda m, h: sum(v for k, v in m.items() if k <= h)
mungkin = lambda m, h: sum(v for k, v in m.items() if k & h)


def tulis(m):
    for k, v in sorted(m.items(), key=lambda t: -t[1]):
        n = "belum tahu" if k == SEMUA else ", ".join(sorted(k))
        print(f"    {v:.3f}  {{{n}}}")


bukti = {   # angka contoh, bukan data medis
    "demam": {S("flu dbd tifus"): 0.7, SEMUA: 0.3},
    "bintik merah": {S("alergi dbd"): 0.6, SEMUA: 0.4},
    "trombosit turun": {S("dbd"): 0.8, SEMUA: 0.2},
}
print("1) Menambah bukti satu per satu")
m = {SEMUA: 1.0}
for n, b in bukti.items():
    m, k = gabung(m, b)
    print(f"  + {n} (konflik {k:.2f})")
    tulis(m)

print("\n2) Rentang keyakinan [percaya, mungkin]")
for h in sorted(SEMUA):
    x = frozenset([h])
    print(f"  {h:<7}: [{percaya(m, x):.3f}, {mungkin(m, x):.3f}]")

print("\n3) Belum ada bukti sama sekali")
k = {SEMUA: 1.0}
print("  Dempster-Shafer: flu",
      [percaya(k, S("flu")), mungkin(k, S("flu"))])
print("  peluang seragam: flu 0.25")

print("\n4) Paradoks Zadeh: dua dokter yang bertentangan")
a = {S("flu"): 0.99, S("tifus"): 0.01}
b = {S("dbd"): 0.99, S("tifus"): 0.01}
h, k = gabung(a, b)
print(f"  konflik {k:.4f}, hasil:",
      {", ".join(x): round(v, 3) for x, v in h.items()})
diskon = lambda m, r: {**{x: v * r for x, v in m.items()},
                       SEMUA: 1 - r}
h, k = gabung(diskon(a, 0.9), diskon(b, 0.9))
print("  keduanya didiskon 10%:")
tulis(h)`
  },

  output: `1) Menambah bukti satu per satu
  + demam (konflik 0.00)
    0.700  {dbd, flu, tifus}
    0.300  {belum tahu}
  + bintik merah (konflik 0.00)
    0.420  {dbd}
    0.280  {dbd, flu, tifus}
    0.180  {alergi, dbd}
    0.120  {belum tahu}
  + trombosit turun (konflik 0.00)
    0.884  {dbd}
    0.056  {dbd, flu, tifus}
    0.036  {alergi, dbd}
    0.024  {belum tahu}

2) Rentang keyakinan [percaya, mungkin]
  alergi : [0.000, 0.060]
  dbd    : [0.884, 1.000]
  flu    : [0.000, 0.080]
  tifus  : [0.000, 0.080]

3) Belum ada bukti sama sekali
  Dempster-Shafer: flu [0, 1.0]
  peluang seragam: flu 0.25

4) Paradoks Zadeh: dua dokter yang bertentangan
  konflik 0.9999, hasil: {'tifus': 1.0}
  keduanya didiskon 10%:
    0.469  {flu}
    0.469  {dbd}
    0.053  {belum tahu}
    0.010  {tifus}`,

  proyek: [
    {
      nama: '"Belum tahu" di diagnosis THT (praktikum Kecerdasan Buatan)',
      isi: `Program THT praktikumku selalu memberi angka, bahkan kalau buktinya tipis. Untuk catatan ini kucoba kasus tiga gejala: demam, nyeri telinga, dan mual muntah. Setiap gejala kuberi keyakinan 0,7 untuk **kelompok penyakit yang memilikinya**, sisanya untuk "belum tahu".

| Penyakit | Persentase praktikum | Dempster-Shafer |
|---|---|---|
| Otitis Media Akut | 75% | [0,49 ; 1,00] |
| Meniere | 50% | [0 ; 0,30] |

Keduanya menempatkan Otitis Media Akut di atas, sebab hanya penyakit itu yang punya ketiga gejalanya. Bedanya ada pada cara bicaranya. "Meniere 50%" terdengar seperti separuh mungkin. Rentang [0 ; 0,30] mengatakan: **tidak ada bukti yang khusus menunjuk ke sana**, tetapi belum tertutup.

Demam sendirian menunjuk 10 dari 23 penyakit. Dalam Dempster-Shafer, massanya memang tinggal di kelompok sepuluh itu.

Untuk ketepatan, cara ini tidak lebih baik. Pada 4.000 pasien tiruan, dugaan pertamanya benar 59,8%, di bawah persentase praktikum (68,8%), karena ia juga tidak menghitung gejala yang tidak ada. Kelebihannya kejujuran, bukan akurasi.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memberikan sisa keyakinan kepada "bukan A".',
      kenapa: 'Sisa itu berarti tidak tahu, bukan menolak.',
      benar: 'Titipkan ke seluruh himpunan.'
    },
    {
      salah: 'Tidak melaporkan konflik.',
      kenapa: 'Hasil dari bukti yang bertabrakan terlihat sangat meyakinkan.',
      benar: 'Tampilkan K, dan diskon sumbernya kalau K besar.'
    },
    {
      salah: 'Menggabungkan bukti yang sama dua kali.',
      kenapa: 'Belief-nya naik tanpa informasi baru.',
      benar: 'Pastikan sumbernya berbeda.'
    },
    {
      salah: 'Hanya melaporkan belief.',
      kenapa: 'Belief 0 dengan plausibility 0,9 berarti belum tahu, bukan mustahil.',
      benar: 'Laporkan rentangnya.'
    }
  ],

  analogi: `Bayangkan menebak **isi kado** dari petunjuk.

"Bunyinya gemerincing" menyingkirkan buku dan baju, tetapi tidak memilih antara kunci, koin, atau gelang. Kamu menaruh taruhanmu pada **kelompok** itu dan menyimpan sedikit untuk "mungkin aku salah dengar". Petunjuk kedua, "bisa dipakai di tangan", membuat taruhan itu pindah sendiri ke gelang. Orang yang memaksa membagi taruhannya sejak petunjuk pertama sudah mengarang informasi yang belum ia punya.`,

  latihan: [
    'Gabungkan dengan tabel tangan: m1({A,B}) = 0,6 dan m2({B,C}) = 0,5, sisanya untuk {A,B,C}.',
    'Hitung belief dan plausibility B dari hasil soal pertama.',
    'Ubah diskon di bagian 4 menjadi 50%. Bagaimana "belum tahu" berubah?',
    'Terapkan aturan Yager pada paradoks Zadeh, lalu bandingkan dengan hasil diskon.'
  ]
});

TOPICS.push({
  id: 'sp-mesin-inferensi',
  judul: 'Mesin Inferensi: Resolusi Konflik & Rete',
  kategori: 'pakar',
  tag: ['mesin inferensi', 'resolusi konflik', 'rete', 'working memory', 'truth maintenance', 'production system', 'CLIPS'],
  ringkas: 'Kalau beberapa aturan siap menyala sekaligus, mana yang didahulukan? Topik ini membahas resolusi konflik, penarikan fakta, dan pencocokan cepat ala Rete.',

  fungsi: `**Menjalankan ribuan aturan dengan urutan yang jelas dan tanpa memeriksa ulang semuanya.**

Terpakai di:

- **Mesin aturan bisnis** — Drools dan sejenisnya
- **CLIPS dan Prolog** — alat klasik sistem pakar
- **Otomasi rumah** — "kalau malam dan ada gerakan, nyalakan lampu"
- **Pemantauan jaringan** — ribuan aturan terhadap kejadian yang terus datang`,

  feynman: {
    inti: `Aturan rumah: "Anak-anak tidur jam sembilan." Aturan lain: "Malam tahun baru boleh begadang." Pada 31 Desember, **keduanya berlaku**. Semua orang tahu mana yang menang: yang lebih khusus.

Komputer tidak tahu, sampai kita memberi tahu caranya memilih.

Lalu ada soal kedua. Kalau satu tamu datang, apakah kamu membaca ulang **seluruh** buku aturan rumah? Tidak. Kamu hanya memikirkan aturan yang ada hubungannya dengan tamu. Itulah gagasan Rete: ingat apa yang sudah cocok, dan hanya sentuh yang terpengaruh.`,
    istilah: [
      { awam: 'kumpulan fakta saat ini', teknis: 'working memory' },
      { awam: 'aturan yang syaratnya sudah terpenuhi', teknis: 'agenda (conflict set)' },
      { awam: 'cara memilih satu dari yang siap', teknis: 'resolusi konflik' },
      { awam: 'kesimpulan ikut dicabut saat alasannya hilang', teknis: 'truth maintenance' },
      { awam: 'menyimpan kecocokan sebagian', teknis: 'algoritma Rete' }
    ],
    uji: [
      'Kenapa hasil sistem pakar bisa berubah hanya karena urutan aturannya ditukar?',
      'Apa yang harus terjadi pada kesimpulan ketika faktanya ditarik?',
      'Kenapa Rete lebih cepat, dan apa yang dikorbankan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menetapkan aturan main ketika beberapa aturan siap menyala, dan menjelaskan biaya pencocokannya.',
    alat: ['Basis aturan', 'Working memory', 'Python'],
    langkah: [
      { judul: 'Tetapkan strategi pemilihan',
        isi: `Tulis secara tegas: prioritas dulu, lalu yang lebih khusus, lalu fakta terbaru.` },
      { judul: 'Cegah menyala berulang',
        isi: `Aturan yang sama dengan fakta yang sama hanya boleh menyala sekali.` },
      { judul: 'Catat alasan',
        isi: `Setiap kesimpulan menyimpan aturan dan fakta yang melahirkannya.` },
      { judul: 'Dukung penarikan fakta',
        isi: `Kalau pengguna mengubah jawaban, hitung ulang kesimpulan yang bergantung padanya.` },
      { judul: 'Ukur sebelum mempercepat',
        isi: `Untuk puluhan aturan, pemeriksaan sederhana cukup. Indeks menurut fakta baru perlu saat aturannya ribuan.` }
    ],
    cek: [
      'Strategi resolusi konflik tertulis',
      'Aturan tidak menyala dua kali untuk fakta yang sama',
      'Mengubah jawaban mengubah kesimpulan',
      'Hasil tidak bergantung pada urutan penulisan tanpa disengaja'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — cocokkan, pilih, jalankan',

  konsep: `
**Siklus kerja**

1. **Cocokkan** — cari aturan yang syaratnya terpenuhi
2. **Pilih** — ambil satu dari agenda
3. **Jalankan** — tambahkan kesimpulan atau lakukan tindakannya
4. Ulangi sampai agendanya kosong

**Strategi memilih**

- **Refraksi** — aturan tidak boleh menyala lagi untuk fakta yang sama
- **Prioritas (salience)** — angka yang ditetapkan perancang
- **Kekhususan** — syarat lebih banyak menang
- **Kebaruan** — yang memakai fakta terbaru menang
- **Urutan tulis** — paling mudah dan paling rapuh

Terlalu banyak memakai prioritas adalah tanda bahaya: programnya menjadi urutan perintah yang disamarkan sebagai aturan.

**Penalaran yang bisa ditarik**

Logika biasa hanya menambah kesimpulan. Di dunia nyata fakta bisa dibatalkan. **Truth maintenance system** menyimpan alasan setiap kesimpulan, sehingga kesimpulan tanpa alasan bisa dicabut.

**Rete (Forgy)**

Pengamatannya: di antara dua siklus, hanya sedikit fakta yang berubah. Rete membangun jaringan dari syarat-syarat aturan:

- Syarat yang sama dipakai bersama oleh banyak aturan
- Kecocokan sebagian disimpan

Fakta baru hanya mengalir melalui bagian yang terkait. Bayarannya **memori**.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Setiap aturan mengingat berapa syarat yang belum terpenuhi
for x in datang:
    for i in pakai.get(x, ()):      # hanya aturan yang memakai x
        kurang[i] -= 1
        if kurang[i] == 0:
            hasil2.add(A[i][1])`,
      penjelasan: `
**Bagian 1**: untuk burung yang pinguin, dua aturan siap menyala. Urutan tulis memilih "terbang", begitu juga prioritas, karena keduanya berprioritas 0 dan yang pertama diambil. Hanya **kekhususan** yang memberi jawaban benar. Kalau strateginya tidak ditulis, jawabannya bergantung pada siapa yang mengetik lebih dulu.

**Bagian 2**: "hujan" menghasilkan jalan basah, licin, lalu pelan. Setiap kesimpulan mencatat alasannya. Begitu hujannya dibatalkan, ketiganya hilang. Program ini menghitung ulang dari fakta dasar; sistem yang besar mencabut hanya yang terkait.

**Bagian 3**: 1.000 aturan dan 60 fakta yang datang satu per satu. Memeriksa ulang semuanya butuh 70.452 pemeriksaan; mengingat yang sudah cocok cukup **878**, sekitar 80 kali lebih sedikit, dengan 17 kesimpulan yang sama persis. Ini baru gagasan intinya; Rete yang sebenarnya juga menangani variabel dan gabungan antarfakta.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Mesin inferensi: resolusi konflik, menarik
# kembali fakta, dan gagasan Rete.
# ============================================
import random

ATURAN = [   # nama, syarat, hasil, prioritas
    ("umum", {"burung"}, "terbang", 0),
    ("pinguin", {"burung", "pinguin"}, "tidak_terbang", 0),
    ("terluka", {"burung", "sayap_patah"}, "tidak_terbang", 5),
]


def pilih(siap, cara):
    if cara == "urutan tulis":
        return siap[0]
    if cara == "paling khusus":
        return max(siap, key=lambda a: len(a[1]))
    return max(siap, key=lambda a: a[3])


print("1) Resolusi konflik untuk fakta: burung, pinguin")
f = {"burung", "pinguin"}
siap = [a for a in ATURAN if a[1] <= f]
print("  siap menyala:", [a[0] for a in siap])
for c in ("urutan tulis", "paling khusus", "prioritas"):
    a = pilih(siap, c)
    print(f"  {c:<14}: {a[0]} -> {a[2]}")


class Mesin:
    """Setiap kesimpulan mengingat alasannya (truth maintenance)."""

    def __init__(self, aturan):
        self.aturan, self.dasar = aturan, set()

    def fakta(self):
        f, alasan, ubah = set(self.dasar), {}, True
        while ubah:
            ubah = False
            for s, h in self.aturan:
                if s <= f and h not in f:
                    f.add(h)
                    alasan[h] = s
                    ubah = True
        return f, alasan


print("\n2) Fakta ditarik, kesimpulannya ikut hilang")
m = Mesin([({"hujan"}, "jalan_basah"), ({"jalan_basah"}, "licin"),
           ({"licin"}, "pelan")])
m.dasar = {"hujan"}
print("  hujan      :", sorted(m.fakta()[0]))
print("  karena     :", {k: sorted(v) for k, v in m.fakta()[1].items()})
m.dasar = set()
print("  hujan batal:", sorted(m.fakta()[0]))

print("\n3) Biaya mencocokkan: 1.000 aturan, 60 fakta berdatangan")
r = random.Random(1)
G = [f"g{i}" for i in range(200)]
A = [(tuple(r.sample(G, 3)), f"h{i}") for i in range(1000)]
datang = r.sample(G, 60)

periksa, f = 0, set()
hasil1 = set()
for x in datang:                      # periksa ulang semuanya
    f.add(x)
    for s, h in A:
        for g in s:
            periksa += 1
            if g not in f:
                break
        else:
            hasil1.add(h)

pakai = {}
for i, (s, _) in enumerate(A):
    for g in s:
        pakai.setdefault(g, []).append(i)
kurang = [len(s) for s, _ in A]
sentuh, hasil2 = 0, set()
for x in datang:                      # hanya aturan yang terkait
    for i in pakai.get(x, ()):
        sentuh += 1
        kurang[i] -= 1
        if kurang[i] == 0:
            hasil2.add(A[i][1])
print(f"  periksa semua tiap kali : {periksa:7} pemeriksaan")
print(f"  ingat yang sudah cocok  : {sentuh:7} pemeriksaan")
print(f"  hasil sama: {hasil1 == hasil2}"
      f" ({len(hasil2)} aturan menyala)")`
  },

  output: `1) Resolusi konflik untuk fakta: burung, pinguin
  siap menyala: ['umum', 'pinguin']
  urutan tulis  : umum -> terbang
  paling khusus : pinguin -> tidak_terbang
  prioritas     : umum -> terbang

2) Fakta ditarik, kesimpulannya ikut hilang
  hujan      : ['hujan', 'jalan_basah', 'licin', 'pelan']
  karena     : {'jalan_basah': ['hujan'], 'licin': ['jalan_basah'], 'pelan': ['licin']}
  hujan batal: []

3) Biaya mencocokkan: 1.000 aturan, 60 fakta berdatangan
  periksa semua tiap kali :   70452 pemeriksaan
  ingat yang sudah cocok  :     878 pemeriksaan
  hasil sama: True (17 aturan menyala)`,

  proyek: [
    {
      nama: 'Seri yang diputuskan oleh urutan ketikan (praktikum Kecerdasan Buatan)',
      isi: `Program THT praktikumku mengurutkan penyakit menurut persentase, lalu menampilkan tiga teratas. Kalau dua penyakit persentasenya sama, siapa yang di atas?

Jawabannya: yang **lebih dulu kutulis** di kamus aturannya. Pengurutan di Python mempertahankan urutan asal untuk nilai yang sama. Aku tidak pernah memutuskan itu; terjadi begitu saja.

Untuk catatan ini kuhitung seberapa sering terjadi. Pada 4.000 pasien tiruan, **29,9%** punya skor teratas yang seri. Jadi hampir sepertiga diagnosis pertamanya ditentukan oleh urutan ketikan. Dengan Jaccard serinya turun menjadi 6,1%.

Dan pada 64% pasien ada setidaknya satu penyakit yang mencapai kecocokan 100%, sering kali penyakit yang syaratnya hanya satu atau dua gejala. Itu **kebalikan** dari strategi kekhususan: aturan terpendek yang paling mudah menang.

Kalau kuperbaiki, seri akan diputuskan dengan sengaja: dahulukan penyakit yang jumlah gejala cocoknya lebih banyak, dan tampilkan keduanya kalau tetap seri.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengandalkan urutan penulisan aturan.',
      kenapa: 'Memindahkan satu baris mengubah jawaban sistem.',
      benar: 'Tulis strategi resolusi konfliknya.'
    },
    {
      salah: 'Memberi prioritas berbeda pada setiap aturan.',
      kenapa: 'Aturannya menjadi program berurutan yang sulit diubah.',
      benar: 'Pakai kekhususan, simpan prioritas untuk beberapa kasus darurat.'
    },
    {
      salah: 'Tidak mencabut kesimpulan saat jawaban diubah.',
      kenapa: 'Diagnosis lama tertinggal walau gejalanya sudah dibatalkan.',
      benar: 'Hitung ulang dari fakta dasar.'
    },
    {
      salah: 'Membuat Rete sendiri untuk lima puluh aturan.',
      kenapa: 'Rumit, dan selisih waktunya tidak terasa.',
      benar: 'Pakai perulangan biasa atau pustaka yang sudah ada.'
    }
  ],

  analogi: `Bayangkan **ruang gawat darurat**.

Banyak pasien sudah siap ditangani; itulah agenda. Perawat memilih bukan menurut siapa yang datang dulu, melainkan menurut kegawatannya, dan caranya tertulis di dinding. Kalau ada hasil lab baru, ia tidak memeriksa ulang semua pasien, hanya **pasien yang punya hasil itu**. Dan kalau hasil lab ternyata tertukar, semua keputusan yang memakai hasil itu harus ditarik.`,

  latihan: [
    'Beri aturan pinguin prioritas 1. Strategi mana yang sekarang benar, dan apa kerugiannya?',
    'Tambahkan aturan yang syaratnya berisi "tidak ada fakta X". Apa yang berubah saat X datang belakangan?',
    'Buat aturan yang membuat mesin berputar selamanya, lalu perbaiki dengan refraksi.',
    'Ubah bagian 3 menjadi 100 aturan. Apakah selisihnya masih penting?'
  ]
});

TOPICS.push({
  id: 'sp-antarmuka-evaluasi',
  judul: 'Pertanyaan, Penjelasan & Evaluasi Sistem Pakar',
  kategori: 'pakar',
  tag: ['keuntungan informasi', 'penjelasan', 'kappa', 'validasi', 'antarmuka', 'entropi', 'evaluasi pakar'],
  ringkas: 'Sistem pakar yang baik bertanya seperlunya, menjelaskan alasannya, dan diuji terhadap pakar; topik ini membahas pemilihan pertanyaan, penjelasan, dan koefisien kappa.',

  fungsi: `**Membuat sistem pakar yang mau dipakai orang dan bisa dibuktikan mutunya.**

Terpakai di:

- **Konsultasi bertahap** — tidak menanyakan 40 gejala sekaligus
- **Pusat bantuan** — mempersempit masalah dengan sedikit pertanyaan
- **Sistem yang diaudit** — setiap keputusan harus bisa dijelaskan
- **Bab pengujian skripsi** — kesepakatan dengan pakar`,

  feynman: {
    inti: `Dalam permainan tebak hewan, pemain pemula bertanya: "Apakah kucing? Apakah sapi?" Pemain berpengalaman bertanya: "Apakah hidup di air?" Satu pertanyaan itu menyingkirkan **separuh** kemungkinan.

Pertanyaan yang baik adalah yang jawabannya belum bisa kamu tebak. Kalau semua kandidat sama-sama berbulu, bertanya "apakah berbulu?" tidak ada gunanya.

Setelah menebak, pemain yang baik juga bisa menjawab **"kok tahu?"**. Dan untuk menilai seberapa hebat ia, bandingkan dengan orang yang selalu menjawab "kucing": kadang tebakan malas pun sering benar.`,
    istilah: [
      { awam: 'seberapa banyak pertanyaan mengurangi kemungkinan', teknis: 'keuntungan informasi' },
      { awam: 'ukuran ketidakpastian', teknis: 'entropi' },
      { awam: 'jawaban untuk "kenapa kamu bertanya ini?"', teknis: 'penjelasan why' },
      { awam: 'jawaban untuk "bagaimana kamu menyimpulkan ini?"', teknis: 'penjelasan how' },
      { awam: 'kesepakatan setelah dikurangi kebetulan', teknis: 'koefisien kappa' }
    ],
    uji: [
      'Kenapa pertanyaan yang membagi dua lebih baik daripada menebak satu per satu?',
      'Apa beda pertanyaan "why" dan "how"?',
      'Kenapa kesepakatan 82% bisa berarti biasa saja?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengurangi banyak pertanyaan, menampilkan alasan, dan melaporkan mutu sistem dengan angka yang jujur.',
    alat: ['Basis pengetahuan', 'Kasus yang sudah dinilai pakar', 'Python'],
    langkah: [
      { judul: 'Hitung kandidat yang tersisa',
        isi: `Setelah setiap jawaban, simpan kemungkinan yang masih cocok.` },
      { judul: 'Pilih pertanyaan paling membelah',
        isi: `Hitung keuntungan informasi setiap gejala, tanyakan yang terbesar.` },
      { judul: 'Catat jejaknya',
        isi: `Simpan pertanyaan, jawaban, dan kandidat sebelum serta sesudahnya. Jejak itulah bahan penjelasannya.` },
      { judul: 'Kumpulkan kasus uji',
        isi: `Kasus yang belum dipakai saat menyusun aturan, dinilai pakar tanpa melihat jawaban sistem.` },
      { judul: 'Laporkan tiga angka',
        isi: `Kesepakatan, kappa, dan hasil per kelas.` }
    ],
    cek: [
      'Pengguna bisa menjawab "tidak tahu"',
      'Setiap kesimpulan bisa ditelusuri ke jawabannya',
      'Kasus uji bukan kasus yang dipakai menyusun aturan',
      'Kappa dan hasil per kelas ikut dilaporkan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — pertanyaan yang membelah kemungkinan',

  konsep: `
**Memilih pertanyaan**

Kalau ada n kemungkinan yang sama kuat, ketidakpastiannya log2(n) bit. Pertanyaan ya/tidak paling banyak mengurangi 1 bit, dan itu terjadi kalau ia membelah kemungkinannya tepat separuh. Karena itu 8 kemungkinan membutuhkan rata-rata sedikitnya 3 pertanyaan.

Pertimbangan lain yang tidak kalah penting:

- **Biaya** — tanyakan yang mudah dijawab dulu, tes yang mahal belakangan
- **Kegawatan** — singkirkan kemungkinan berbahaya lebih dulu walaupun kecil
- **Urutan yang wajar** — loncat topik membuat pengguna bingung

**Fasilitas penjelasan**

- **Why** — "saya bertanya X karena sedang memisahkan A dan B"
- **How** — "saya menyimpulkan A karena jawaban 1, 3, dan 4"
- **Why not** — "B tidak dipilih karena gejala Y tidak ada"

**Mengukur mutu**

- **Kesepakatan** — persentase jawaban yang sama dengan pakar
- **Kappa** — (sepakat - kebetulan) / (1 - kebetulan); 0 berarti tidak lebih baik daripada kebetulan
- **Per kelas** — apakah kelas yang jarang dikenali?
- **Antarpakar** — ukur juga kesepakatan dua pakar. Sistem sulit diharapkan melebihi itu

Batas seperti "kappa di atas 0,6 berarti baik" hanyalah kebiasaan, bukan hukum.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def untung(calon, g):
    """Berapa bit ketidakpastian hilang kalau g ditanyakan?"""
    ya = sum(g in KASUS[k] for k in calon)
    tidak, n = len(calon) - ya, len(calon)
    return entropi(n) - (ya * entropi(ya)
                         + tidak * entropi(tidak)) / n`,
      penjelasan: `
**Bagian 1**: "bunyi_kasar" dimiliki 3 dari 8 kerusakan, paling mendekati separuh, jadi nilainya tertinggi: 0,954 bit.

**Bagian 2**: dengan pertanyaan terpilih, rata-rata cukup **3,12** pertanyaan, hampir menyentuh batas bawah 3. Urut abjad butuh 6,88, dan formulir lengkap 11.

**Bagian 3**: penjelasannya tidak dikarang belakangan. Ia dibaca dari jejak: 8 kemungkinan menjadi 3, lalu 1.

**Bagian 4**: sistem sepakat dengan pakar pada 82,5% kasus. Terdengar bagus, sampai dilihat bahwa menjawab A terus-menerus sudah memberi 75%. Kappanya hanya **0,46**, dan kelas B, yang mungkin paling penting, dikenali 3 dari 7.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Bertanya dengan cerdas, menjelaskan jawaban,
# dan menilai sistem pakar terhadap pakar.
# ============================================
import math
from collections import Counter

KASUS = {   # kerusakan -> gejala (contoh)
    "aki lemah": {"tidak_starter", "lampu_redup"},
    "aki putus": {"tidak_starter", "lampu_mati"},
    "busi kotor": {"brebet", "boros"},
    "bensin habis": {"tidak_nyala", "indikator_e"},
    "filter kotor": {"brebet", "boros", "tarikan_berat"},
    "rantai kendur": {"bunyi_kasar", "tarikan_berat"},
    "kampas habis": {"bunyi_kasar", "rem_blong"},
    "oli habis": {"bunyi_kasar", "mesin_panas"},
}
GEJALA = sorted(set().union(*KASUS.values()))


def entropi(n):
    return math.log2(n) if n else 0


def untung(calon, g):
    ya = sum(g in KASUS[k] for k in calon)
    tidak, n = len(calon) - ya, len(calon)
    return entropi(n) - (ya * entropi(ya) + tidak * entropi(tidak)) / n


print("1) Keuntungan informasi pertanyaan pertama")
for g in sorted(GEJALA, key=lambda g: -untung(KASUS, g))[:4]:
    print(f"  {g:<14} {untung(KASUS, g):.3f} bit")


def tanya(sebenarnya, urut=None):
    calon, jejak = set(KASUS), []
    for i in range(len(GEJALA)):
        if len(calon) == 1:
            break
        g = urut[i] if urut else max(
            GEJALA, key=lambda g: (untung(calon, g), g))
        ada = g in KASUS[sebenarnya]
        lama = len(calon)
        calon = {k for k in calon if (g in KASUS[k]) == ada}
        jejak.append((g, ada, lama, len(calon)))
    return calon.pop(), jejak


a = [len(tanya(k)[1]) for k in KASUS]
b = [len(tanya(k, GEJALA)[1]) for k in KASUS]
print(f"\n2) Rata-rata pertanyaan: dipilih {sum(a) / 8:.2f}"
      f" (maks {max(a)}), urut abjad {sum(b) / 8:.2f}"
      f" (maks {max(b)}), semua {len(GEJALA)}")
print(f"   batas bawah: log2(8) = {math.log2(8):.0f}")

print("\n3) Penjelasan")
h, jejak = tanya("rantai kendur")
print(f"  Kesimpulan: {h}")
for g, ada, x, y in jejak:
    print(f"  - {g} {'ada' if ada else 'tidak ada'}:"
          f" kemungkinan {x} -> {y}")
cocok = [k for k in KASUS if "bunyi_kasar" in KASUS[k]]
print("  Kenapa bertanya 'bunyi_kasar'? Untuk memisahkan", cocok)

print("\n4) Menilai terhadap pakar: 40 kasus")
pakar = ["A"] * 30 + ["B"] * 7 + ["C"] * 3
sistem = ["A"] * 29 + ["B"] + ["A"] * 4 + ["B"] * 3 + ["C"] * 1\
    + ["A"] * 2
sama = sum(x == y for x, y in zip(pakar, sistem)) / 40
cp, cs = Counter(pakar), Counter(sistem)
duga = sum(cp[k] * cs[k] for k in "ABC") / 1600
print(f"  sepakat {sama:.1%}; kebetulan {duga:.1%};"
      f" kappa {(sama - duga) / (1 - duga):.2f}")
print(f"  selalu menjawab A: sepakat {cp['A'] / 40:.1%}, kappa 0")
for k in "ABC":
    n = sum(x == y == k for x, y in zip(pakar, sistem))
    print(f"  kelas {k}: {n} dari {cp[k]} dikenali")`
  },

  output: `1) Keuntungan informasi pertanyaan pertama
  bunyi_kasar    0.954 bit
  boros          0.811 bit
  brebet         0.811 bit
  tarikan_berat  0.811 bit

2) Rata-rata pertanyaan: dipilih 3.12 (maks 4), urut abjad 6.88 (maks 9), semua 11
   batas bawah: log2(8) = 3

3) Penjelasan
  Kesimpulan: rantai kendur
  - bunyi_kasar ada: kemungkinan 8 -> 3
  - tarikan_berat ada: kemungkinan 3 -> 1
  Kenapa bertanya 'bunyi_kasar'? Untuk memisahkan ['rantai kendur', 'kampas habis', 'oli habis']

4) Menilai terhadap pakar: 40 kasus
  sepakat 82.5%; kebetulan 67.6%; kappa 0.46
  selalu menjawab A: sepakat 75.0%, kappa 0
  kelas A: 29 dari 30 dikenali
  kelas B: 3 dari 7 dikenali
  kelas C: 1 dari 3 dikenali`,

  proyek: [
    {
      nama: 'Dari 16 pertanyaan menjadi 3, dan harganya (praktikum Kecerdasan Buatan)',
      isi: `Aplikasi diagnosis PC praktikumku menanyakan **16 gejala satu per satu**, apa pun jawabannya. Untuk catatan ini kuganti urutannya dengan pertanyaan yang paling membelah:

| Basis pengetahuan | Selalu tanya semua | Pertanyaan terpilih |
|---|---|---|
| PC, 5 kerusakan | 16 | rata-rata 2,8, paling banyak 4 |
| THT, 23 penyakit | 37 | rata-rata 4,8, paling banyak 7 |

Tetapi angka itu menganggap semua gejala muncul lengkap. Kusimulasikan 5.000 pengguna PC yang setiap gejalanya hanya muncul dengan peluang 70%. Cara cepat benar **76,5%**, sedangkan menanyakan semuanya benar **98,5%**. Satu "tidak" yang keliru langsung membuang jawaban yang benar.

Jadi 16 pertanyaan itu ada gunanya: berlebih, tetapi tahan salah. Jalan tengahnya, jangan membuang kandidat, cukup turunkan nilainya, lalu berhenti saat selisih teratas sudah jauh.

Aku juga menemukan kejanggalan kecil. Daftar gejalanya kubuat dari himpunan (set), dan urutan himpunan teks di Python berubah setiap program dijalankan. Akibatnya **pertanyaan pertamanya berganti-ganti**: sekali tentang kinerja lambat, lain kali tentang blue screen. Mengurutkannya dulu dengan sorted() membuat aplikasinya bisa diuji ulang.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menanyakan semua gejala dalam satu formulir.',
      kenapa: 'Pengguna lelah dan mulai menjawab asal.',
      benar: 'Tanyakan bertahap, mulai dari yang paling membelah.'
    },
    {
      salah: 'Menguji dengan kasus yang dipakai menyusun aturan.',
      kenapa: 'Hasilnya pasti bagus.',
      benar: 'Sisihkan kasus uji sejak awal.'
    },
    {
      salah: 'Hanya melaporkan persentase kesepakatan.',
      kenapa: 'Kelas yang dominan membuatnya terlihat tinggi.',
      benar: 'Laporkan kappa dan hasil per kelas.'
    },
    {
      salah: 'Membuang kemungkinan hanya karena satu jawaban.',
      kenapa: 'Pengguna bisa salah lihat atau salah tekan.',
      benar: 'Turunkan nilainya, jangan dihapus.'
    }
  ],

  analogi: `Bayangkan **montir langganan** yang kamu percaya.

Ia tidak membongkar seluruh motor. Ia bertanya "bunyinya waktu digas atau waktu mengerem?", dan dari situ sudah tahu harus melihat ke mana. Ketika menyodorkan tagihan, ia menunjukkan kampas yang aus dan menjelaskan kenapa bukan rantainya. Kamu percaya bukan karena ia selalu benar, melainkan karena **alasannya bisa kamu periksa**.`,

  latihan: [
    'Hitung keuntungan informasi untuk gejala yang dimiliki 4 dari 8 kerusakan, dan yang dimiliki 1 dari 8.',
    'Tambahkan jawaban "tidak tahu" pada program. Apa yang terjadi pada kandidatnya?',
    'Hitung kappa untuk dua penilai: 45 sama-sama ya, 15 sama-sama tidak, 25 dan 15 berbeda.',
    'Tulis penjelasan "why not" untuk satu kerusakan yang tidak terpilih pada bagian 3.'
  ]
});

TOPICS.push({
  id: 'sp-berbasis-kasus',
  judul: 'Penalaran Berbasis Kasus & Membangun Sistem Pakar',
  kategori: 'pakar',
  tag: [
    'case-based reasoning',
    'CBR',
    'runut maju',
    'runut balik',
    'siklus pengembangan',
    'frame',
    'similarity',
    'akuisisi pengetahuan'
  ],
  ringkas: 'Menjawab dengan mengingat kasus lama yang mirip, dan urutan membangun sistem pakar dari awal sampai dirawat.',
  fungsi: `**Pilihan ketika pakarnya sulit menjelaskan aturan, tetapi punya banyak cerita.**

Tanyakan ke montir berpengalaman, "apa aturanmu?" Ia bingung. Tanyakan "pernah ketemu yang seperti ini?" Ia bercerita sejam.

Terpakai di:

- **Pusat bantuan** — mencari tiket lama yang mirip
- **Hukum** — perkara terdahulu yang serupa
- **Medis dan bengkel** — riwayat penanganan
- **Tugas Sistem Pakar** — alternatif dari certainty factor dan Dempster-Shafer`,
  feynman: {
    inti: `**Aturan**: kakakmu memberi daftar "kalau A maka B". Rapi, tetapi seseorang harus menuliskannya semua.

**Kasus**: kakakmu bilang, "Ini mirip kejadian tahun lalu. Waktu itu solusinya X. Coba itu dulu, sesuaikan sedikit."

Setelah berhasil, kejadian hari ini **ikut disimpan**. Jadi besok ia lebih pintar tanpa ada yang menulis aturan baru.`,
    istilah: [
      {
        awam: 'mirip kejadian tahun lalu',
        teknis: 'retrieve'
      },
      {
        awam: 'pakai solusinya',
        teknis: 'reuse'
      },
      {
        awam: 'sesuaikan sedikit',
        teknis: 'revise'
      },
      {
        awam: 'simpan untuk besok',
        teknis: 'retain'
      },
      {
        awam: 'seberapa mirip',
        teknis: 'similarity'
      },
      {
        awam: 'lemari berisi cerita',
        teknis: 'basis kasus'
      }
    ],
    uji: [
      'Kapan penalaran berbasis kasus lebih cocok daripada aturan?',
      'Kenapa setiap ciri perlu diberi bobot?',
      'Apa bedanya runut maju dan runut balik, dan kapan masing-masing dipakai?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung kemiripan dua kasus dengan bobot, dan menyusun rencana membangun sistem pakar.',
    alat: [
      'Python 3',
      'Seorang pakar yang mau diwawancarai'
    ],
    langkah: [
      {
        judul: 'Kumpulkan sepuluh kasus',
        isi: 'Gejala, penyebab, solusi, dan **apakah berhasil**.'
      },
      {
        judul: 'Beri bobot setiap ciri',
        isi: 'Tanyakan ke pakarnya: mana yang paling membedakan?'
      },
      {
        judul: 'Hitung kemiripan',
        isi: 'Ciri sama: 1. Angka: satu dikurangi selisih dibagi rentang.'
      },
      {
        judul: 'Tentukan ambang',
        isi: 'Di bawah 0,6 misalnya, katakan "belum pernah ada yang mirip". Jangan memaksa.'
      },
      {
        judul: 'Minta konfirmasi',
        isi: 'Pakar menyetujui atau membetulkan.'
      },
      {
        judul: 'Simpan yang baru',
        isi: 'Tetapi jangan simpan kembarannya.'
      }
    ],
    cek: [
      'Kasus yang sama persis mendapat kemiripan 1',
      'Kasus asing ditolak, bukan dijawab asal',
      'Setiap kasus tersimpan punya keterangan hasil'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Siklus empat R**: *retrieve*, *reuse*, *revise*, *retain*.

**Kemiripan berbobot**

\`sim = Σ (bobot × kemiripan ciri) / Σ bobot\`

**Aturan atau kasus?**

| | Berbasis aturan | Berbasis kasus |
|---|---|---|
| Sumber | pakar bisa menjelaskan | riwayat kejadian |
| Kejadian baru | tidak ada jawaban | jawaban kasus terdekat |
| Bertambah pintar | aturan ditulis ulang | kasus disimpan |
| Penjelasan | rantai aturan | "mirip kasus nomor 12" |
| Risikonya | aturan bertentangan | meniru kesalahan lama |

**Runut maju dan runut balik**

| | Maju | Balik |
|---|---|---|
| Mulai dari | fakta | dugaan |
| Bertanya | "apa yang bisa disimpulkan?" | "apa yang perlu dibuktikan?" |
| Cocok untuk | pemantauan, perencanaan | diagnosis |
| Contoh | CLIPS | MYCIN, Prolog |

**Frame** menyimpan pengetahuan sebagai benda berisi slot, bisa diwariskan, dan punya nilai bawaan. Mirip kelas di pemrograman berorientasi objek.

**Tahap membangun**

- **Penilaian**: layakkah masalahnya? Ada pakarnya? Jawabannya disepakati?
- **Akuisisi**: wawancara, pengamatan, contoh kasus
- **Rancangan**: cara menyimpan dan menalar
- **Pengujian**: bandingkan dengan pakar **lain**, bukan yang diwawancarai
- **Dokumentasi dan perawatan**: siapa yang memperbarui saat ilmunya berubah?`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def mirip(a, b, bobot, rentang):
    total = 0
    for c, w in bobot.items():
        s = 1 - abs(a[c] - b[c]) / rentang[c] if c in rentang else a[c] == b[c]
        total += w * s
    return total / sum(bobot.values())

lama = {"bunyi": "klik", "lampu": "redup", "umur": 4}
baru = {"bunyi": "klik", "lampu": "redup", "umur": 2}
print(round(mirip(lama, baru, {"bunyi": 3, "lampu": 2, "umur": 1}, {"umur": 10}), 3))
print(round(mirip(lama, baru, {"bunyi": 1, "lampu": 1, "umur": 8}, {"umur": 10}), 3))`,
      penjelasan: `Angka tidak dibandingkan "sama atau tidak". Umur 4 dan 2 tahun memang tidak sama, tetapi **dekat** kalau rentangnya 10.

Bobotnya mengubah hasil. Baris kedua menunjukkan apa yang terjadi kalau umur dianggap terpenting.

Karena itu bobot sebaiknya diuji, bukan ditebak: keluarkan satu kasus, cari jawabannya dari sisanya, lalu hitung berapa yang benar.`
    }
  ],
  kode: {
    python: String.raw`# ---------- 1. Berbasis kasus: motor yang tidak mau hidup ----------
CIRI = ["bunyi", "lampu", "bensin", "bau", "umur_aki"]
KASUS = [dict(zip(CIRI + ["sebab"], b)) for b in [
    ("klik", "redup", "ada", "tidak", 3.0, "aki lemah"),
    ("klik", "redup", "ada", "tidak", 4.0, "aki lemah"),
    ("sunyi", "mati", "ada", "tidak", 2.0, "sekring putus"),
    ("sunyi", "mati", "ada", "hangus", 1.0, "sekring putus"),
    ("berputar", "terang", "habis", "tidak", 1.0, "bensin habis"),
    ("berputar", "terang", "habis", "tidak", 2.5, "bensin habis"),
    ("berputar", "terang", "ada", "bensin", 1.5, "busi basah"),
    ("berputar", "terang", "ada", "bensin", 0.5, "busi basah"),
    ("berputar", "terang", "ada", "tidak", 2.0, "busi aus")]]
BOBOT = {"bunyi": 3, "lampu": 3, "bensin": 4, "bau": 2, "umur_aki": 1}

def mirip(a, b, bobot):
    s = sum(w * (1 - min(1, abs(a[c] - b[c]) / 5) if c == "umur_aki" else a[c] == b[c]) for c, w in bobot.items())
    return s / sum(bobot.values())

def tanya(baru, ambang=0.7):
    urut = sorted(((mirip(baru, k, BOBOT), i) for i, k in enumerate(KASUS)), reverse=True)
    s, i = urut[0]
    if s < ambang:
        return "belum ada yang mirip (terdekat %.2f), tanya montir" % s
    return "%s (mirip %.2f dengan kasus %d)" % (KASUS[i]["sebab"], s, i + 1)

print("== Bertanya ==")
aneh = dict(zip(CIRI, ("berputar", "redup", "ada", "hangus", 5.0)))
print("klik, lampu redup      :", tanya(dict(zip(CIRI, ("klik", "redup", "ada", "tidak", 2.0)))))
print("berputar, redup, hangus:", tanya(aneh))
KASUS.append({**aneh, "sebab": "kabel starter terbakar"})        # retain, setelah montir memastikan
print("ditanya lagi           :", tanya({**aneh, "umur_aki": 4.0}))
KASUS.pop()

print("\n== Keluarkan satu, tebak dari sisanya ==")
for nama, b in (("bobot pakar", BOBOT), ("bobot rata", dict.fromkeys(CIRI, 1)), ("hanya umur aki", {"umur_aki": 1})):
    benar = 0
    for i, k in enumerate(KASUS):
        lain = [x for j, x in enumerate(KASUS) if j != i]
        benar += max(lain, key=lambda x: mirip(k, x, b))["sebab"] == k["sebab"]
    print("%-15s %d dari %d benar" % (nama, benar, len(KASUS)))

# ---------- 2. Aturan yang sama, dua arah ----------
ATURAN = [({"klik", "redup"}, "aki lemah"), ({"aki lemah", "umur > 3"}, "ganti aki"),
          ({"aki lemah", "umur <= 3"}, "cas aki"), ({"sunyi", "mati"}, "sekring putus"), ({"sekring putus"}, "ganti sekring")]
FAKTA = {"klik", "redup", "umur > 3"}
def maju(fakta):
    f, jejak = set(fakta), []
    while True:
        jadi = [(a, k) for a, k in ATURAN if a <= f and k not in f]
        if not jadi: return jejak
        f.add(jadi[0][1]); jejak.append(jadi[0][1])
def balik(tujuan, ditanya):
    cara = [a for a, k in ATURAN if k == tujuan]
    if not cara:
        ditanya.append(tujuan); return tujuan in FAKTA
    return any(all(balik(x, ditanya) for x in sorted(a)) for a in cara)
print("\n== Runut maju ==\ndari fakta:", " -> ".join(maju(FAKTA)))
print("== Runut balik ==")
for t in ("ganti aki", "ganti sekring"):
    q = []
    print("buktikan '%s': %s, yang ditanyakan: %s" % (t, balik(t, q), q))`
  },
  output: `== Bertanya ==
klik, lampu redup      : aki lemah (mirip 0.98 dengan kasus 1)
berputar, redup, hangus: belum ada yang mirip (terdekat 0.60), tanya montir
ditanya lagi           : kabel starter terbakar (mirip 0.98 dengan kasus 10)

== Keluarkan satu, tebak dari sisanya ==
bobot pakar     8 dari 9 benar
bobot rata      8 dari 9 benar
hanya umur aki  1 dari 9 benar

== Runut maju ==
dari fakta: aki lemah -> ganti aki
== Runut balik ==
buktikan 'ganti aki': True, yang ditanyakan: ['klik', 'redup', 'umur > 3']
buktikan 'ganti sekring': False, yang ditanyakan: ['mati']`,
  proyek: [
    {
      nama: 'Tiket lama sebagai kasus (percobaan untuk catatan ini)',
      isi: `Halaman CRM di situs ini membahas tiket layanan pelanggan. Dengan cara halaman ini, setiap tiket yang selesai adalah satu kasus: keluhannya, sebabnya, solusinya, dan apakah pelanggan puas.

Yang kupelajari dari percobaannya: kasus kesembilan, "busi aus", **tidak mungkin** ditebak dengan benar saat dikeluarkan, karena tidak ada kembarannya. Jadi angka akurasi di sini bukan hanya soal rumus, tetapi soal apakah basis kasusnya mencakup kejadian itu.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Selalu memberi jawaban dari kasus terdekat.',
      kenapa: 'Kasus terdekat bisa tetap sangat jauh, dan pengguna tidak tahu.',
      benar: 'Beri ambang, dan tampilkan nilai kemiripannya.'
    },
    {
      salah: 'Menyimpan semua kasus tanpa mencatat hasilnya.',
      kenapa: 'Solusi yang gagal akan disarankan lagi.',
      benar: 'Simpan hasilnya, dan utamakan yang berhasil.'
    },
    {
      salah: 'Menguji sistem dengan pakar yang sama dengan sumbernya.',
      kenapa: 'Kekeliruannya ikut dinilai benar.',
      benar: 'Minta pakar lain menilai tanpa tahu mana jawaban sistem.'
    }
  ],
  analogi: `Dua dukun pijat di satu kampung.

Yang pertama punya buku: "kalau sakit di sini, tekan di sana." Yang kedua tidak punya buku, tetapi ingat semua orang yang pernah datang: "Ini persis Pak Tani bulan lalu, habis angkat karung." Yang pertama mudah diajarkan. Yang kedua makin ahli setiap hari, asalkan ia juga ingat siapa yang **tidak** sembuh.`,
  latihan: [
    'Hitung kemiripan dua kasus dengan tiga ciri buatanmu sendiri.',
    'Tambahkan syarat "jangan simpan kalau sudah ada yang miripnya di atas 0,95".',
    'Buat dua pertanyaan wawancara yang memancing cerita, bukan aturan.',
    'Tentukan runut maju atau balik: alarm pabrik, diagnosis penyakit tanaman, dan penyusunan menu.'
  ]
});
