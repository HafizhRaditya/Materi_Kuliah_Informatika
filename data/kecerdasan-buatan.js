/* ============================================================
   kecerdasan-buatan.js — materi Kecerdasan Buatan (Semester 3)

   Disusun dari slide kuliah sendiri, folder Materi/:
     Kecerdasan Buatan 2      Representasi Pengetahuan
     Kecerdasan Buatan 3      Sistem Pakar
     Kecerdasan Buatan 5_JST  Jaringan Syaraf Tiruan
     Kecerdasan Buatan 6      Algoritma Genetika
     Kecerdasan Buatan 7_NLP  Natural Language Processing
     Kecerdasan Buatan 8_LLM  Large Language Model

   Ini sumber TERLENGKAP di seluruh arsip kuliah — enam slide
   dosen yang utuh. Karena itu materi di sini paling dekat dengan
   apa yang benar-benar diajarkan di kelas.

   Catatan: slide 1 dan 4 tidak ada di folder, jadi ada dua
   pertemuan yang tidak tercakup.

   Ada juga projek kelompok "Togel Singapore" yang memakai data
   CSV dan JST — dipakai sebagai contoh penerapan di topik JST.

   Topik di sini memakai `judulLogicSyntax` menjadi "Bedah Konsep".

   Dua topik tambahan (backpropagation, CNN) disusun dari berkas
   Praktikum KB semester 4 yang sebelumnya terlewat --
   keterangannya ada di kepala bagian tambahan di bawah.

   Ditambahkan 27 Des 2026 untuk menutup celah silabus, dari buku ajar
   dan standar yang umum dipakai; kodenya dijalankan sungguhan:
     - kb-pencarian
   ============================================================ */

TOPICS.push({
  id: 'kb-representasi-pengetahuan',
  judul: 'Representasi Pengetahuan',
  kategori: 'kecerdasan-buatan',
  tag: ['representasi pengetahuan', 'symbolic AI', 'knowledge base', 'inference engine', 'jaringan semantik'],
  ringkas: 'Bagaimana pengetahuan manusia diubah menjadi simbol yang bisa dinalar komputer.',

  fungsi: `**Menyimpan pengetahuan dalam bentuk yang bisa diolah komputer untuk menarik kesimpulan.**

Terpakai di:

- **Sistem pakar** — basis aturan diagnosis
- **Graf pengetahuan** — hubungan antar entitas, dipakai mesin pencari
- **Ontologi** — kosakata baku suatu bidang
- **Basis data semantik** — RDF dan SPARQL
- **Menjelaskan keputusan AI** — sistem berbasis aturan bisa menunjukkan alasannya, jaringan syaraf tidak

Yang membedakannya dari basis data biasa: **basis data menyimpan fakta, representasi pengetahuan menyimpan fakta DAN aturan untuk menurunkan fakta baru.**

Basis data tahu Budi adalah ayah Ani. Sistem berbasis pengetahuan bisa **menyimpulkan** bahwa Budi adalah kakek anak Ani, tanpa fakta itu pernah disimpan.`,

  feynman: {
    inti: `Komputer tidak "mengerti" pengetahuan. Ia hanya bisa mencocokkan **simbol**. Jadi pengetahuan pakar harus ditulis ulang dalam bentuk yang bisa dicocokkan: daftar fakta, aturan JIKA–MAKA, atau kartu berisi ciri-ciri.

Bayangkan katalog perpustakaan. Kalau satu buku dicatat dengan dua nama berbeda, pencari yang memakai nama pertama tidak akan menemukan rak yang dicatat dengan nama kedua, meskipun bukunya sama.

Karena itu, representasi yang baik punya satu aturan sederhana: **satu konsep, satu simbol**. Pengetahuan yang benar bisa menghasilkan jawaban salah kalau cara menuliskannya berantakan.`,
    istilah: [
      { awam: 'kartu berisi ciri-ciri', teknis: 'frame / struktur data' },
      { awam: 'aturan JIKA–MAKA', teknis: 'production rule' },
      { awam: 'kumpulan semua aturan', teknis: 'knowledge base' },
      { awam: 'satu konsep dicatat dua kali', teknis: 'sinonim / duplikasi simbol' },
      { awam: 'daftar istilah resmi', teknis: 'ontologi / kosakata terkendali' }
    ],
    uji: [
      'Kenapa dua kode gejala untuk konsep yang sama bisa mengubah hasil diagnosis?',
      'Apa kelebihan menulis gejala sebagai kode (G1, G2) dibanding teks bebas?',
      'Bagaimana cara mendeteksi simbol ganda di basis pengetahuan yang besar?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa mewakili pengetahuan sebagai fakta dan aturan, lalu menurunkan fakta baru darinya.`,
    alat: [
      'Python 3',
      'Kertas untuk menggambar jaringan semantik'
    ],
    langkah: [
      { judul: 'Pilih bentuk representasinya',
        isi: `- **Aturan produksi** — \`JIKA ... MAKA ...\`, paling mudah dijelaskan ke orang awam
- **Jaringan semantik** — simpul dan panah berlabel, bagus untuk hubungan
- **Frame** — objek dengan slot, mirip kelas
- **Logika predikat** — paling tepat, tetapi paling sulit dibaca

Untuk sistem pakar sederhana, aturan produksi hampir selalu pilihan yang tepat.` },
      { judul: 'Pisahkan fakta dari aturan',
        isi: `Simpan keduanya di tempat berbeda:

- **fakta** — \`ayah(budi, ani)\`
- **aturan** — \`kakek(X, Z) :- ayah(X, Y), ayah(Y, Z)\`

Pemisahan ini yang memungkinkan aturan diubah tanpa menyentuh data, dan sebaliknya.` },
      { judul: 'Bangun jaringan semantik kecil',
        isi: `Gambar di kertas: simpul untuk entitas, panah berlabel untuk hubungan.

Buat untuk keluarga atau untuk prasyarat mata kuliah.

Lalu ubah menjadi kode: kamus dengan kunci berupa pasangan hubungan.` },
      { judul: 'Turunkan fakta baru',
        isi: `Dari \`ayah(budi, ani)\` dan \`ayah(ani, citra)\`, sistemmu harus bisa menyimpulkan \`kakek(budi, citra)\` — meski fakta itu tidak pernah disimpan.

Tulis kode yang melakukannya. Inilah yang membedakan sistem berbasis pengetahuan dari basis data.` },
      { judul: 'Kenali masalah pewarisan sifat',
        isi: `Pada jaringan semantik, sifat diwariskan ke bawah: burung bisa terbang, pinguin adalah burung, jadi pinguin bisa terbang.

**Tetapi pinguin tidak bisa terbang.**

Ini masalah nyata, dan penyelesaiannya butuh **pengecualian** yang bisa menimpa sifat warisan. Coba tambahkan mekanisme itu di kodemu.` },
      { judul: 'Bandingkan dengan basis data',
        isi: `Simpan hubungan yang sama di tabel SQL, lalu coba jawab pertanyaan "siapa kakek Citra".

Kamu butuh \`JOIN\` tabel dengan dirinya sendiri. Untuk buyut, dua \`JOIN\`. Untuk leluhur sejauh apa pun, SQL biasa **tidak bisa** — butuh kueri rekursif.

Sistem berbasis aturan menanganinya secara alami, dan itulah kelebihannya.` }
    ],
    cek: [
      'Sistemmu menyimpulkan hubungan kakek tanpa fakta itu disimpan',
      'Kamu bisa menambah aturan baru tanpa mengubah faktanya',
      'Pengecualian seperti pinguin tidak bisa terbang tertangani dengan benar'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
**Classical AI** atau **Symbolic AI** adalah pendekatan kecerdasan buatan yang:

- Menggunakan **pengetahuan eksplisit**
- Berbasis **aturan logika dan pengetahuan**
- Pengetahuannya **diberikan oleh pakar**, lewat proses yang disebut *knowledge engineering*
- **Dapat dijelaskan cara kerjanya**

Sifat terakhir itu penting, dan menjadi pembeda utamanya dari pendekatan modern berbasis pembelajaran. Sistem simbolik bisa ditanya *"kenapa kamu menyimpulkan begitu?"* dan menjawabnya dengan rantai aturan yang dipakainya.

**Dua bagian utama**

Slide kuliah menyebutkan Classical AI terdiri atas dua komponen:

- **Knowledge Base** (Basis Pengetahuan) — komponen berisi pengetahuan tentang domain masalah dalam bentuk **fakta dan aturan**. Ia kumpulan kalimat yang menyatakan sesuatu tentang dunia, diungkapkan dalam bentuk representasi pengetahuan. Fungsinya **menyediakan informasi** yang dibutuhkan sistem untuk melakukan inferensi.
- **Inference Engine** (Mesin Inferensi) — komponen yang **menggunakan** fakta dan aturan di Knowledge Base untuk melakukan penalaran dan menarik kesimpulan. Cara kerjanya dengan **menghubungkan aturan-aturan** yang ada di basis pengetahuan dengan **fakta-fakta** yang juga ada di sana.

Pembagian ini penting: **pengetahuan dipisahkan dari cara menalarnya.** Kamu bisa mengganti isi Knowledge Base tanpa menyentuh Inference Engine — persis seperti memisahkan data dari program.

**Apa itu representasi pengetahuan**

Slide merumuskannya bertahap:

- **Pengetahuan** adalah pemahaman teoretis atau praktis tentang suatu subjek yang membantu membuat keputusan yang tepat.
- **Representasi** adalah **simbol formal** — karakter atau kelompok karakter dari alfabet yang telah ditentukan. Tujuannya: **lebih mudah memanipulasi simbol daripada objek yang diwakilinya.**
- **Representasi pengetahuan** adalah proses menyusun informasi dan fakta dalam bentuk formal, lalu menyimpannya dalam sistem komputer.

Tujuan utamanya: memungkinkan sistem melakukan **penalaran**, **menjawab pertanyaan**, dan **memecahkan masalah** berdasarkan pengetahuan yang dimilikinya.

Kalimat *"lebih mudah memanipulasi simbol daripada objek yang diwakilinya"* adalah inti seluruh gagasan ini. Kamu tidak bisa menghitung dengan kucing sungguhan — tetapi kamu bisa menghitung dengan simbol yang mewakili kucing.

**Posisinya dalam AI**

Representasi pengetahuan adalah **bagian inti dari Knowledge Base**. Tanpa bentuk representasi yang baik:

- Mesin inferensi **tidak dapat bekerja efektif**
- Sistem menjadi **tidak dapat dijelaskan** (*explainable*)

**Jenis-jenis representasi pengetahuan**

Slide menyebutkan enam:

- **Logika** — proposisi dan predikat, seperti yang kamu pelajari di Logika Informatika
- **Pohon** — struktur hierarkis
- **Jaringan Semantik** — simpul dan panah yang menyatakan hubungan antar-konsep
- **Frame** — struktur berisi slot dan nilainya, mirip objek di OOP
- **Naskah** (*script*) — urutan kejadian baku dalam suatu keadaan
- **Kaidah** (*rule*) — aturan berbentuk JIKA-MAKA

Bentuk **kaidah** adalah yang paling banyak dipakai di sistem pakar, dan menjadi bahasan topik berikutnya.

**Ontologi**

Ontologi adalah kesepakatan tertulis tentang benda apa saja yang ada di sebuah bidang dan bagaimana hubungannya. Isinya:

- **Kelas**: Obat, Penyakit
- **Hubungan**: Obat *mengobati* Penyakit
- **Aturan**: setiap Antibiotik adalah Obat

Faktanya ditulis sebagai tiga bagian: subjek, hubungan, objek. Contoh: (amoksisilin, adalah, antibiotik). Dari aturan di atas, mesin bisa menyimpulkan sendiri bahwa amoksisilin adalah obat.

Bahasa bakunya adalah **RDF** dan **OWL**, dan bahasa kuerinya **SPARQL**. Kumpulan fakta yang besar dengan bentuk ini disebut **graf pengetahuan**.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Pemisahan yang menentukan:\n#   Knowledge Base  = APA yang diketahui (data)\n#   Inference Engine = BAGAIMANA menalarnya (program)\n\nfakta = {"berbulu", "menyusui"}\n\naturan = [\n    ({"berbulu", "menyusui"}, "mamalia"),\n    ({"mamalia", "mengeong"}, "kucing"),\n]\n\n# Mesin inferensi TIDAK tahu apa-apa soal kucing.\n# Ia cuma tahu cara mencocokkan syarat dengan fakta.\n# Ganti isi aturan -> sistem jadi ahli bidang lain,\n# tanpa satu baris pun mesinnya diubah.',
      penjelasan: `
Perhatikan bahwa **mesin inferensinya sama sekali tidak tahu soal kucing.** Ia hanya tahu satu hal: cara memeriksa apakah syarat sebuah aturan sudah terpenuhi oleh fakta yang ada.

Inilah wujud nyata pemisahan yang disebut di slide. Ganti isi \`aturan\` dengan pengetahuan kedokteran, dan sistem yang sama menjadi alat bantu diagnosis. Ganti dengan pengetahuan perbaikan mesin, ia menjadi alat bantu montir. **Mesinnya tidak berubah satu baris pun.**

Ini pola yang sudah kamu temui berkali-kali: **memisahkan data dari program.** Di Basis Data, kamu memisahkan isi tabel dari kueri. Di Web Desain, kamu memisahkan isi (HTML) dari tampilan (CSS). Di sini, pengetahuan dipisahkan dari penalaran.

Keuntungan praktisnya besar. Seorang **pakar bidang** — dokter, montir, ahli pertanian — bisa menambah atau memperbaiki aturan **tanpa bisa memprogram sama sekali**. Ia cukup menuliskan *"jika begini maka begitu"*.

Proses mengambil pengetahuan dari kepala pakar dan mengubahnya menjadi bentuk formal inilah yang disebut **knowledge engineering** di slide, dan ia ternyata bagian tersulit dari membangun sistem pakar. Pakar sering **tahu tanpa bisa menjelaskan** — seorang dokter berpengalaman bisa mengenali penyakit dari kesan sekilas, tetapi kesulitan merumuskan aturannya.

Perhatikan juga bahwa aturan di atas **bertingkat**: aturan kedua memakai kesimpulan aturan pertama sebagai syarat. Rantai seperti inilah yang membuat sistem bisa menarik kesimpulan yang tidak tertulis langsung di fakta awal.
`
    },
    {
      bahasa: 'python',
      kode: '# Jaringan semantik: simpul = konsep, panah = hubungan\n#\n#   Kucing --adalah--> Mamalia --adalah--> Hewan\n#      |                  |\n#   punya              punya\n#      v                  v\n#    Ekor              Tulang belakang\n#\n# Pewarisan: kalau Kucing adalah Mamalia,\n# dan Mamalia punya tulang belakang,\n# maka Kucing PUNYA tulang belakang --\n# meski itu tidak pernah ditulis langsung.',
      penjelasan: `
**Jaringan semantik** menyimpan pengetahuan sebagai **graf**: simpulnya konsep, panahnya hubungan.

Yang membuatnya kuat adalah **pewarisan**. Kamu tidak perlu menuliskan bahwa kucing punya tulang belakang — cukup nyatakan bahwa kucing adalah mamalia, dan mamalia punya tulang belakang. Sisanya bisa **disimpulkan dengan menelusuri panah**.

Ini menghemat penyimpanan dan, yang lebih penting, **menjaga konsistensi**. Kalau suatu hari kamu memperbaiki sifat mamalia, seluruh keturunannya ikut terperbaiki. Bandingkan dengan menuliskan sifat itu di setiap hewan satu per satu — persis persoalan redundansi dan anomali pembaruan yang kamu pelajari di Basis Data.

Kamu juga sudah bertemu gagasan ini di **OOP**, dalam bentuk pewarisan kelas. Bukan kebetulan: representasi **frame** yang disebut di slide — struktur berisi slot dan nilai — adalah nenek moyang langsung dari gagasan objek dan atribut.

Ada satu masalah klasik jaringan semantik yang layak diketahui, karena menunjukkan batas pendekatan simbolik: **pengecualian**.

Burung bisa terbang. Pinguin adalah burung. Maka pinguin bisa terbang — dan itu **salah**.

Menanganinya butuh mekanisme tambahan berupa **penalaran bawaan** (*default reasoning*) yang bisa dibatalkan pengecualian. Dan begitu pengecualiannya banyak, sistem simbolik menjadi rumit dan rapuh.

Kesulitan inilah, di antara sebab lain, yang mendorong AI bergeser ke pendekatan **berbasis data** seperti jaringan syaraf tiruan — yang belajar polanya sendiri, termasuk pengecualiannya, tanpa perlu dituliskan.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Sistem berbasis pengetahuan sederhana
# Knowledge Base terpisah dari Inference Engine
# ============================================

# ---------- KNOWLEDGE BASE: fakta & aturan ----------
# Bentuk kaidah: (himpunan syarat, kesimpulan)
ATURAN = [
    ({"berbulu"},                          "mamalia"),
    ({"menyusui"},                         "mamalia"),
    ({"berbulu_halus", "bertelur"},        "burung"),
    ({"mamalia", "mengeong"},              "kucing"),
    ({"mamalia", "menggonggong"},          "anjing"),
    ({"burung", "tidak_bisa_terbang",
      "berenang"},                         "pinguin"),
    ({"kucing"},                           "peliharaan"),
    ({"anjing"},                           "peliharaan"),
]


# ---------- INFERENCE ENGINE: forward chaining ----------
# Mesin ini TIDAK tahu apa-apa soal kucing atau burung.
# Ia cuma mencocokkan syarat dengan fakta, berulang-ulang.
def forward_chaining(fakta_awal, aturan, jelaskan=False):
    fakta = set(fakta_awal)
    jejak = []
    berubah = True

    while berubah:
        berubah = False
        for syarat, kesimpulan in aturan:
            if syarat <= fakta and kesimpulan not in fakta:
                fakta.add(kesimpulan)
                jejak.append((sorted(syarat), kesimpulan))
                berubah = True

    if jelaskan:
        for syarat, kesimpulan in jejak:
            print("    karena " + " + ".join(syarat) +
                  "  ->  " + kesimpulan)
    return fakta


print("--- menalar dari fakta awal ---")
for awal in [
    {"berbulu", "mengeong"},
    {"menyusui", "menggonggong"},
    {"berbulu_halus", "bertelur", "tidak_bisa_terbang", "berenang"},
]:
    print("")
    print("  fakta awal :", sorted(awal))
    hasil = forward_chaining(awal, ATURAN, jelaskan=True)
    baru = sorted(hasil - awal)
    print("  disimpulkan:", baru)


# ============================================
# Explainable: sistem bisa ditanya "kenapa?"
# ============================================
print("")
print("--- inilah yang dimaksud EXPLAINABLE ---")
print("  Setiap kesimpulan punya jejak aturan yang dipakai.")
print("  Sistem bisa ditanya 'kenapa?' dan menjawabnya.")
print("  Bandingkan dengan jaringan syaraf, yang jawabannya")
print("  berupa jutaan bobot angka tanpa penjelasan.")


# ============================================
# Ganti Knowledge Base -> ganti bidang keahlian
# Mesinnya TIDAK disentuh sama sekali
# ============================================
ATURAN_MEDIS = [
    ({"demam", "batuk"},                   "infeksi_saluran_napas"),
    ({"infeksi_saluran_napas", "sesak"},   "perlu_dokter"),
    ({"demam", "ruam"},                    "perlu_dokter"),
]

print("")
print("--- Knowledge Base diganti, mesin TETAP ---")
hasil = forward_chaining({"demam", "batuk", "sesak"},
                         ATURAN_MEDIS, jelaskan=True)
print("  kesimpulan:", sorted(hasil - {"demam", "batuk", "sesak"}))


# ============================================
# Batas pendekatan simbolik: PENGECUALIAN
# ============================================
print("")
print("--- masalah klasik: pengecualian ---")
ATURAN_NAIF = [
    ({"burung"}, "bisa_terbang"),
]
hasil = forward_chaining({"burung", "pinguin"}, ATURAN_NAIF)
print("  pinguin adalah burung -> disimpulkan:",
      sorted(hasil - {"burung", "pinguin"}))
print("  ...dan itu SALAH.")
print("")
print("  Menanganinya butuh penalaran bawaan yang bisa")
print("  dibatalkan pengecualian. Begitu pengecualiannya")
print("  banyak, sistem simbolik jadi rumit dan rapuh --")
print("  salah satu sebab AI bergeser ke pendekatan data.")`
  },

  output: `--- menalar dari fakta awal ---

  fakta awal : ['berbulu', 'mengeong']
    karena berbulu  ->  mamalia
    karena mamalia + mengeong  ->  kucing
    karena kucing  ->  peliharaan
  disimpulkan: ['kucing', 'mamalia', 'peliharaan']

  fakta awal : ['menggonggong', 'menyusui']
    karena menyusui  ->  mamalia
    karena mamalia + menggonggong  ->  anjing
    karena anjing  ->  peliharaan
  disimpulkan: ['anjing', 'mamalia', 'peliharaan']

  fakta awal : ['berbulu_halus', 'berenang', 'bertelur', 'tidak_bisa_terbang']
    karena berbulu_halus + bertelur  ->  burung
    karena berenang + burung + tidak_bisa_terbang  ->  pinguin
  disimpulkan: ['burung', 'pinguin']

--- inilah yang dimaksud EXPLAINABLE ---
  Setiap kesimpulan punya jejak aturan yang dipakai.
  Sistem bisa ditanya 'kenapa?' dan menjawabnya.
  Bandingkan dengan jaringan syaraf, yang jawabannya
  berupa jutaan bobot angka tanpa penjelasan.

--- Knowledge Base diganti, mesin TETAP ---
    karena batuk + demam  ->  infeksi_saluran_napas
    karena infeksi_saluran_napas + sesak  ->  perlu_dokter
  kesimpulan: ['infeksi_saluran_napas', 'perlu_dokter']

--- masalah klasik: pengecualian ---
  pinguin adalah burung -> disimpulkan: ['bisa_terbang']
  ...dan itu SALAH.

  Menanganinya butuh penalaran bawaan yang bisa
  dibatalkan pengecualian. Begitu pengecualiannya
  banyak, sistem simbolik jadi rumit dan rapuh --
  salah satu sebab AI bergeser ke pendekatan data.`,

  proyek: [
    {
      nama: 'Sistem pakar THT (tugas Praktikum KB Pertemuan 5)',
      isi: `Basis pengetahuan tugas ini berisi 37 gejala berkode (G1–G37) dan 23 penyakit, masing-masing berupa daftar kode gejala. Pengodean itu pilihan yang baik, karena pengguna tidak perlu mengetik teks yang bisa salah eja.

Pemeriksaan kemiripan nama gejala (trigram huruf, dihitung untuk catatan ini) menemukan pasangan paling mirip: **G22 "Benjolan leher"** dan **G29 "Benjolan di leher"**, dengan kemiripan 0,72. Keduanya konsep yang sama, tetapi dipakai oleh aturan yang berbeda:

| Kode | Dipakai oleh |
|---|---|
| G22 | 1 penyakit |
| G29 | 5 penyakit |

Pasien yang memilih G22 hanya mendapat satu kemungkinan dengan kecocokan 16,67%. Pasien yang memilih G29 untuk keluhan yang sama cocok dengan lima penyakit, dan dua teratas bernilai 100% dan 50%. Satu konsep yang ditulis dua kali membuat jawaban bergantung pada kode mana yang kebetulan dipilih. Perbaikannya: gabungkan menjadi satu kode, lalu perbarui semua aturan yang memakainya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menukar Knowledge Base dengan Inference Engine.',
      kenapa: 'Knowledge Base menyimpan fakta dan aturan, sedangkan Inference Engine yang memakainya untuk menalar. Menukarnya membuat gagasan pemisahan data dari penalaran jadi hilang, padahal justru itu yang memungkinkan satu mesin dipakai untuk banyak bidang keahlian.',
      benar: 'Ingat bahwa Knowledge Base adalah apa yang diketahui, Inference Engine adalah bagaimana menalarnya. Yang pertama diganti-ganti, yang kedua tetap.'
    },
    {
      salah: 'Mengira representasi pengetahuan sekadar soal menyimpan data.',
      kenapa: 'Tujuannya bukan penyimpanan melainkan memungkinkan penalaran, menjawab pertanyaan, dan memecahkan masalah. Basis data juga menyimpan data, tetapi tidak bisa menyimpulkan bahwa kucing punya tulang belakang dari fakta bahwa kucing adalah mamalia.',
      benar: 'Tekankan tujuannya sesuai slide: memungkinkan sistem melakukan penalaran, bukan sekadar menyimpan.'
    },
    {
      salah: 'Menganggap sistem simbolik sudah usang dan tidak relevan lagi.',
      kenapa: 'Keunggulannya justru pada sifat yang paling sulit dicapai pendekatan modern: dapat dijelaskan. Di bidang seperti kedokteran, hukum, dan keuangan, kemampuan menjawab pertanyaan kenapa sering menjadi syarat wajib, sehingga sistem berbasis aturan tetap dipakai.',
      benar: 'Bandingkan keduanya sebagai pertukaran. Simbolik unggul dalam penjelasan dan kepastian, pendekatan data unggul dalam menangani pola rumit yang sulit dirumuskan.'
    },
    {
      salah: 'Menyebut jaringan semantik hanya sebagai gambar berisi kotak dan panah.',
      kenapa: 'Yang membuatnya berguna bukan gambarnya, melainkan kemampuan pewarisan: sifat induk otomatis berlaku pada keturunannya tanpa perlu ditulis ulang. Tanpa menyebut pewarisan, keunggulannya dibanding daftar fakta biasa tidak terjelaskan.',
      benar: 'Jelaskan pewarisannya, dan sebutkan bahwa gagasan ini menurunkan konsep frame yang kemudian menjadi objek dan atribut di OOP.'
    }
  ],

  analogi: `Bayangkan seorang montir berpengalaman dan buku panduannya.

**Knowledge Base** adalah **buku panduannya** — daftar gejala dan penyebabnya: *"kalau mesin berbunyi begini, periksa bagian itu"*. **Inference Engine** adalah **cara membaca buku itu** — menelusuri gejala yang ada, mencocokkan dengan halaman yang sesuai, lalu menarik kesimpulan.

Perhatikan bahwa **cara membacanya tidak tahu apa-apa soal mesin.** Ganti bukunya dengan panduan memasak, dan orang yang sama bisa memakai cara membaca yang sama untuk menyimpulkan kenapa kuenya bantat.

Itulah kenapa keduanya dipisah.

**Representasi pengetahuan** adalah **cara menuliskan isi buku itu**. Kamu bisa menulisnya sebagai kalimat panjang, sebagai tabel, sebagai bagan pohon, atau sebagai daftar *"jika–maka"*. Bentuk yang kamu pilih menentukan **seberapa mudah buku itu ditelusuri**.

Dan inilah alasan slide menyebut *"lebih mudah memanipulasi simbol daripada objek yang diwakilinya"*: kamu tidak bisa membongkar seribu mesin untuk menguji dugaanmu, tetapi kamu bisa membolak-balik seribu halaman.

**Jaringan semantik** adalah buku yang halamannya **saling menunjuk**: *"untuk mesin diesel, lihat dulu bab mesin pembakaran umum"*. Kamu tidak perlu mengulang seluruh isi bab umum di setiap jenis mesin — dan kalau ada koreksi, cukup diperbaiki di satu tempat.

Dan **masalah pengecualian**? Itu ketika buku bilang *"semua mesin bermerek X memakai oli jenis Y"*, lalu datang satu model langka yang tidak. Menambahkan satu pengecualian mudah. Menambahkan dua ratus pengecualian membuat bukunya lebih banyak berisi kekecualian daripada aturan — dan tidak ada lagi yang bisa memakainya.`,

  latihan: [
    'Sebutkan empat ciri Classical AI menurut slide, dan jelaskan kenapa sifat dapat dijelaskan menjadi keunggulan pentingnya.',
    'Jelaskan perbedaan Knowledge Base dan Inference Engine, lalu jelaskan keuntungan memisahkan keduanya.',
    'Sebutkan enam jenis representasi pengetahuan menurut slide, dan berikan satu contoh singkat untuk tiga di antaranya.',
    'Buat knowledge base berisi lima aturan untuk mendiagnosis masalah komputer yang tidak menyala, lalu telusuri penalarannya dari dua fakta awal.',
    'Jelaskan apa itu pewarisan pada jaringan semantik, dan kaitkan dengan pewarisan kelas yang kamu pelajari di OOP.',
    'Jelaskan masalah pengecualian pada representasi simbolik dengan contoh pinguin, lalu jelaskan kenapa masalah ini mendorong AI bergeser ke pendekatan berbasis data.'
  ],
  kunci: [
    {
      petunjuk: 'Tiga cirinya tentang asal dan bentuk pengetahuannya. Yang keempat tentang bisa tidaknya ia ditanya.',
      jawab: `Empat cirinya:

1. memakai **pengetahuan eksplisit**, yang tertulis dan bisa dibaca
2. berbasis **aturan logika**
3. pengetahuannya **diberikan oleh pakar**, lewat *knowledge engineering*
4. **dapat dijelaskan** cara kerjanya

**Kenapa ciri keempat penting:** orang yang menerima keputusan berhak bertanya "kenapa?". Kalau pengajuan pinjaman ditolak, sistem simbolik bisa menjawab "karena aturan 7: cicilan melebihi 40 persen penghasilan". Pakar juga bisa membaca aturan itu, menemukan yang keliru, lalu memperbaikinya.

Jaringan syaraf menjawab dengan angka bobot. Angkanya bisa tepat, tetapi tidak bisa dibaca sebagai alasan.`
    },
    {
      petunjuk: 'Yang satu berisi apa yang diketahui, yang lain berisi cara memakainya.',
      jawab: `**Knowledge Base** berisi fakta dan aturan tentang satu bidang. **Inference Engine** menghubungkan keduanya untuk menarik kesimpulan.

**Keuntungan memisahkannya:**

- Aturan bisa ditambah tanpa mengubah program. Dokter menambah gejala baru, dan pemrogram tidak perlu dipanggil.
- Mesin yang sama bisa dipakai untuk bidang lain. Ganti aturan penyakit dengan aturan kerusakan motor, dan mesinnya tetap jalan.
- Kesalahan lebih mudah dicari: kesimpulannya keliru karena aturannya salah, atau karena mesinnya salah?

Ini gagasan yang sama dengan memisahkan data dari program.`
    },
    {
      petunjuk: 'Logika, pohon, jaringan semantik, frame, naskah, kaidah.',
      jawab: `Enam jenisnya: logika, pohon, jaringan semantik, frame, naskah, dan kaidah.

Tiga contoh untuk hal yang sama, yaitu seekor kucing:

- **Jaringan semantik**: Kucing —adalah→ Mamalia —punya→ Rambut
- **Frame**: \`Kucing { jenis: mamalia, kaki: 4, suara: "meong" }\`
- **Kaidah**: JIKA hewan mengeong DAN berkaki empat MAKA hewan itu kucing

Yang dipilih bergantung pada pertanyaannya. Untuk "apakah kucing punya rambut?" jaringan semantik paling mudah. Untuk "hewan apa ini?" kaidah lebih cocok.`
    },
    {
      petunjuk: 'Mulai dari gejala yang bisa dilihat, lalu biarkan aturan menghasilkan fakta baru.',
      bahasa: 'python',
      kode: `ATURAN = [
    ({"lampu mati", "kipas diam"}, "tidak ada daya"),
    ({"tidak ada daya", "stopkontak normal"}, "power supply rusak"),
    ({"tidak ada daya", "stopkontak mati"}, "periksa listrik ruangan"),
    ({"kipas berputar", "layar gelap"}, "daya masuk tetapi gagal mulai"),
    ({"daya masuk tetapi gagal mulai", "bunyi bip berulang"}, "RAM longgar atau rusak"),
]

def telusuri(fakta):
    fakta, berubah = set(fakta), True
    print("fakta awal:", sorted(fakta))
    while berubah:
        berubah = False
        for no, (jika, maka) in enumerate(ATURAN, 1):
            if jika <= fakta and maka not in fakta:
                fakta.add(maka)
                berubah = True
                print(f"  aturan {no}: karena {sorted(jika)} -> {maka}")

telusuri({"lampu mati", "kipas diam"})
telusuri({"lampu mati", "kipas diam", "stopkontak normal"})`,
      keluaran: `fakta awal: ['kipas diam', 'lampu mati']
  aturan 1: karena ['kipas diam', 'lampu mati'] -> tidak ada daya
fakta awal: ['kipas diam', 'lampu mati', 'stopkontak normal']
  aturan 1: karena ['kipas diam', 'lampu mati'] -> tidak ada daya
  aturan 2: karena ['stopkontak normal', 'tidak ada daya'] -> power supply rusak`,
      catatan: `Dari dua fakta awal, sistemnya hanya sampai pada "tidak ada daya". Untuk melangkah lebih jauh, ia butuh fakta ketiga: keadaan stopkontak.

Di situlah gunanya sistem yang bisa **bertanya**. Ia melihat aturan 2 dan 3 tinggal menunggu satu fakta, lalu menanyakan hal itu.`
    },
    {
      petunjuk: 'Fakta ditulis sekali di tempat paling umum, lalu diwarisi oleh yang lebih khusus.',
      jawab: `**Pewarisan** berarti sebuah simpul memiliki semua sifat dari simpul yang lebih umum di atasnya. Kalau "Mamalia menyusui" dan "Kucing adalah Mamalia", sistem bisa menjawab bahwa kucing menyusui, walaupun tidak pernah ditulis.

| Jaringan semantik | OOP |
|---|---|
| "adalah" (*is-a*) | \`extends\` |
| "punya" (*has-a*) | atribut |
| sifat turun ke bawah | method dan atribut diwarisi |
| sifat yang lebih khusus menang | *override* |

Keuntungannya juga sama. Fakta yang berlaku umum cukup ditulis **sekali**, sehingga kalau berubah, cukup diubah di satu tempat.`
    },
    {
      petunjuk: 'Aturannya benar untuk hampir semua burung. Apa yang harus ditulis untuk sisanya?',
      jawab: `Aturan "semua burung bisa terbang" benar untuk elang dan merpati, lalu salah untuk **pinguin**. Kamu menambah pengecualian: "kecuali pinguin".

Lalu muncul burung unta, kasuari, kiwi, burung yang sayapnya patah, dan anak burung yang baru menetas. Daftarnya tidak pernah selesai, dan setiap pengecualian harus ditulis oleh **orang**.

Dunia nyata penuh dengan aturan yang "biasanya benar". Representasi simbolik kesulitan menyatakan kata "biasanya".

**Kenapa mendorong ke pendekatan data:** daripada menulis semua pengecualian, sistemnya diberi ribuan contoh dan belajar sendiri kapan aturannya berlaku. Harganya, ia kehilangan kemampuan menjelaskan. Banyak sistem sekarang menggabungkan keduanya.`
    }
  ]
});

TOPICS.push({
  id: 'kb-sistem-pakar',
  judul: 'Sistem Pakar',
  kategori: 'kecerdasan-buatan',
  tag: ['sistem pakar', 'expert system', 'forward chaining', 'backward chaining', 'MYCIN'],
  ringkas: 'Memindahkan keahlian manusia ke komputer — beserta batas yang membuatnya gagal dan berhasil.',

  fungsi: `**Meniru penalaran seorang ahli dalam bidang sempit, dan bisa menjelaskan alasannya.**

Terpakai di:

- **Diagnosis awal** — penyakit, kerusakan mesin, hama tanaman
- **Sistem rekomendasi berbasis aturan** — pemilihan jurusan, pemilihan produk
- **Bantuan keputusan** yang harus bisa **dipertanggungjawabkan**
- **Tugas akhir Informatika** — salah satu tema yang paling sering diambil

Kelebihannya dibanding jaringan syaraf, dan ini yang sering menentukan: **ia bisa menjelaskan kenapa.**

*"Kamu mungkin terkena X karena punya gejala A dan B, sesuai aturan nomor 12."* Jaringan syaraf tidak bisa mengatakan itu — dan di bidang medis atau hukum, penjelasan sering wajib.`,

  feynman: {
    inti: `Sistem pakar seperti **dokter yang sangat rajin tetapi sangat harfiah**. Ia punya buku catatan: penyakit A punya gejala ini-ini, penyakit B punya gejala itu-itu. Saat pasien datang, ia mencocokkan gejala pasien dengan catatannya, lalu memberi peringkat.

Kualitas jawabannya bergantung pada dua hal: **isi catatan** (basis pengetahuan) dan **cara mencocokkan** (mesin inferensi). Cara mencocokkan yang terlihat masuk akal bisa menyimpan jebakan, misalnya penyakit yang catatannya hanya berisi satu gejala akan langsung "cocok 100%" begitu gejala itu muncul.

Sistem pakar yang baik juga **bertanya dengan cerdas**: setelah beberapa jawaban, pertanyaan yang tidak relevan lagi tidak perlu ditanyakan.`,
    istilah: [
      { awam: 'buku catatan dokter', teknis: 'basis pengetahuan' },
      { awam: 'cara mencocokkan', teknis: 'mesin inferensi' },
      { awam: 'mulai dari gejala menuju kesimpulan', teknis: 'forward chaining' },
      { awam: 'mulai dari dugaan lalu memeriksa', teknis: 'backward chaining' },
      { awam: 'skor kecocokan', teknis: 'certainty / similarity score' },
      { awam: 'aturan yang seluruhnya ada di dalam aturan lain', teknis: 'subsumption' }
    ],
    uji: [
      'Kenapa skor cocok/jumlah-gejala-penyakit menguntungkan penyakit dengan sedikit gejala?',
      'Bagaimana skor Jaccard memperhitungkan gejala pasien yang tidak dimiliki penyakit?',
      'Kenapa backward chaining bisa mengurangi jumlah pertanyaan?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya sistem pakar sederhana yang bisa bertanya seperlunya dan menjelaskan kesimpulannya.`,
    alat: [
      'Python 3',
      'Satu bidang yang kamu pahami untuk dijadikan basis aturan'
    ],
    langkah: [
      { judul: 'Pilih bidang yang sempit',
        isi: `Jangan "diagnosis semua penyakit". Pilih yang sempit: lima penyakit tanaman padi, atau kerusakan umum sepeda motor.

Sistem pakar bekerja baik justru **karena** bidangnya sempit. Yang luas menjadi tidak terkelola.` },
      { judul: 'Tulis aturannya sebagai tabel',
        isi: `Kolom: nomor aturan, syarat, kesimpulan.

Tulis di spreadsheet dulu, bukan langsung di kode. Lebih mudah diperiksa, dan **lebih mudah ditunjukkan ke ahlinya** untuk dikoreksi.

Butir terakhir penting: basis aturan yang tidak diperiksa ahli hanya tebakan yang rapi.` },
      { judul: 'Pisahkan mesin inferensi dari basis aturan',
        isi: `Mesin inferensi adalah kode yang menjalankan aturan. Basis aturan adalah datanya.

Simpan aturan di berkas JSON atau CSV terpisah, sehingga bisa **diubah tanpa menyentuh kode**.

Ini memungkinkan pakar memperbarui aturannya sendiri tanpa memanggilmu.` },
      { judul: 'Bandingkan penalaran maju dan mundur',
        isi: `- **Maju** — dari fakta yang ada, cari kesimpulan apa yang bisa ditarik
- **Mundur** — dari hipotesis, cari fakta apa yang perlu diperiksa

Untuk sistem yang **bertanya kepada pengguna**, penalaran mundur jauh lebih baik: ia hanya menanyakan yang **relevan** dengan hipotesis yang sedang diuji.

Bandingkan jumlah pertanyaannya untuk kasus yang sama. Selisihnya besar.` },
      { judul: 'Simpan jejak untuk penjelasan',
        isi: `Setiap kali aturan dipakai, catat: nomor aturan, fakta apa yang cocok, kesimpulan apa yang ditarik.

Di akhir, tampilkan jejaknya sebagai penjelasan.

Ini fitur yang paling dihargai pengguna, dan paling sering dilupakan pembuatnya.` },
      { judul: 'Tambahkan derajat kepastian',
        isi: `Kenyataan jarang pasti. Beri tiap aturan nilai kepercayaan, lalu gabungkan saat menarik kesimpulan.

Bentuk paling sederhana: kalikan kepercayaan aturan dengan kepercayaan faktanya.

Kalau kamu butuh yang lebih halus, itulah yang diselesaikan **Logika Fuzzy** di semester 4.` },
      { judul: 'Uji dengan kasus yang jawabannya diketahui',
        isi: `Siapkan sepuluh kasus beserta jawaban yang benar menurut ahlinya, lalu jalankan sistemmu.

Hitung berapa yang tepat. Kalau di bawah delapan, basis aturanmu perlu diperbaiki — bukan kodenya.

Ini pemeriksaan yang sama dengan pengujian di Uji Kualitas Perangkat Lunak.` }
    ],
    cek: [
      'Sistemmu bisa menjelaskan kesimpulannya dengan menyebut aturan yang dipakai',
      'Penalaran mundur menanyakan lebih sedikit pertanyaan daripada maju untuk kasus yang sama',
      'Basis aturanmu bisa diubah tanpa menyentuh kode program'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
**Sistem pakar** adalah salah satu cabang kecerdasan buatan yang dikembangkan pada **tahun 1960-an**. Slide merumuskannya: sistem yang berusaha **mengadopsi pengetahuan manusia ke komputer**, agar komputer dapat menyelesaikan problem seperti yang biasa dilakukan **manusia yang ahli**.

**Definisi para ahli** yang disebut di slide:

- **Durkin** — program komputer yang dirancang untuk **memodelkan kemampuan penyelesaian masalah** yang dilakukan seorang pakar
- **Giarratano dan Riley** — sistem komputer yang bisa **menyamai atau meniru** kemampuan seorang pakar
- **Ignizio** — model dan prosedur yang berkaitan, **dalam suatu domain tertentu**, yang tingkat keahliannya dapat dibandingkan dengan keahlian seorang pakar

Perhatikan kata **"domain tertentu"** pada definisi Ignizio. Itu bukan sekadar keterangan — ia **syarat keberhasilan**, dan alasannya terlihat dari sejarahnya.

Manfaat yang disebut slide: dengan sistem pakar, **orang awam pun dapat menyelesaikan masalah rumit** yang sebenarnya hanya bisa diselesaikan dengan bantuan ahli.

**Sejarah: satu kegagalan yang mengajarkan segalanya**

Slide mencatat bahwa sistem pakar pertama adalah **GPS** (*General-purpose Problem Solver*), dikembangkan **Newell dan Simon** pada pertengahan 1960-an. Sumber sejarah lain mencatat GPS dibuat mulai 1957, dan menyebut DENDRAL (1965) sebagai sistem pakar pertama.

**GPS gagal.** Dan alasannya persis yang disebut slide: **cakupannya terlalu luas**, sehingga terkadang justru **meninggalkan pengetahuan penting** yang seharusnya disediakan.

Ini pelajaran yang bertahan sampai sekarang: **sistem yang berusaha tahu segalanya berakhir tidak tahu apa-apa dengan cukup dalam.** Sistem pakar berhasil justru ketika **dipersempit** ke satu bidang.

**Komponen sistem pakar**

Melanjutkan struktur dari topik Representasi Pengetahuan, sistem pakar menambahkan beberapa bagian:

- **Knowledge Base** — fakta dan aturan, biasanya berbentuk **kaidah JIKA-MAKA**
- **Inference Engine** — mesin penalaran
- **Working Memory** — fakta sementara tentang kasus yang sedang ditangani
- **Antarmuka pengguna** — tempat bertanya dan menjawab
- **Fasilitas penjelasan** — menjawab *"kenapa"* dan *"bagaimana"*
- **Fasilitas akuisisi pengetahuan** — cara pakar menambah aturan

**Fasilitas penjelasan** inilah yang membedakannya dari program biasa. Sistem pakar tidak cuma menjawab, ia bisa **menunjukkan rantai penalarannya**.

**Dua arah penalaran**

- **Forward chaining** (*data-driven*) — mulai dari **fakta**, terapkan aturan, lihat kesimpulan apa yang muncul. Cocok kalau kamu punya banyak data dan ingin tahu *"apa artinya ini?"*
- **Backward chaining** (*goal-driven*) — mulai dari **dugaan kesimpulan**, telusuri mundur untuk memeriksa syaratnya terpenuhi. Cocok kalau kamu punya sedikit dugaan dan ingin tahu *"apa yang perlu saya periksa?"*

Diagnosis medis biasanya memakai **backward chaining** — dokter menduga beberapa penyakit lalu memeriksa gejala yang relevan, alih-alih memeriksa seluruh gejala yang mungkin ada.

**Keuntungan dan keterbatasan**

Keuntungan yang disebut slide antara lain: pengetahuan pakar **tersimpan permanen**, bisa **digandakan** ke banyak tempat, **tidak lelah**, dan **konsisten**.

Keterbatasannya juga nyata: sistem pakar **tidak punya akal sehat**, **tidak bisa belajar sendiri** dari pengalaman, dan **rapuh di tepi domainnya** — begitu pertanyaannya sedikit di luar bidangnya, jawabannya bisa sangat keliru tanpa tanda apa pun.

Contoh aplikasi modern yang disebut slide termasuk **IBM Watson Assistant** untuk layanan pelanggan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# FORWARD chaining: dari FAKTA ke kesimpulan\n#   punya: demam, batuk, sesak\n#   -> terapkan semua aturan yang cocok\n#   -> dapat: perlu_dokter\n#   Cocok kalau data banyak, pertanyaannya "apa artinya?"\n\n# BACKWARD chaining: dari DUGAAN ke fakta\n#   duga: perlu_dokter?\n#   -> apa syaratnya? infeksi + sesak\n#   -> apa syarat infeksi? demam + batuk\n#   -> tanya pengguna: demam? batuk? sesak?\n#   Cocok kalau dugaan sedikit, pertanyaannya\n#   "apa yang perlu saya periksa?"',
      penjelasan: `
Kedua arah ini sampai pada kesimpulan yang sama, tetapi **jumlah pertanyaan yang diajukan** bisa jauh berbeda — dan di situlah pilihannya menentukan.

**Forward chaining** menerapkan **semua** aturan yang bisa diterapkan. Kalau knowledge base-mu punya 500 aturan tentang seluruh penyakit, ia akan berusaha menyimpulkan segalanya dari fakta yang ada. Efisien kalau faktanya memang sudah lengkap di depan.

**Backward chaining** bekerja terbalik dan jauh lebih hemat untuk diagnosis. Ia mengambil satu dugaan, lalu bertanya *"apa yang harus benar supaya dugaan ini benar?"*, dan terus menelusuri mundur sampai bertemu pertanyaan yang bisa diajukan ke pengguna.

Bedanya terasa dalam pengalaman pemakaian. Sistem forward chaining akan meminta kamu mengisi **seluruh** gejala yang mungkin sebelum memberi jawaban. Sistem backward chaining **bertanya seperlunya** — dan berhenti bertanya begitu satu dugaan sudah bisa disingkirkan.

Itulah cara kerja dokter sungguhan, dan itulah kenapa **MYCIN**, sistem pakar diagnosis infeksi darah yang terkenal dari tahun 1970-an, memakai backward chaining.

Ada satu hal penting yang dibawa MYCIN dan layak diketahui: ia menambahkan **faktor kepastian** (*certainty factor*). Aturannya tidak berbunyi *"jika A maka B"*, melainkan *"jika A maka B dengan kepercayaan 0,7"*.

Ini menjawab keterbatasan besar logika kaku: **dunia nyata jarang pasti.** Gejala tidak selalu berarti satu penyakit, dan pakar sungguhan pun berbicara dalam kemungkinan.

Menariknya, MYCIN terbukti **setara atau lebih baik** daripada dokter ahli dalam pengujian — tetapi **tidak pernah dipakai di rumah sakit**. Alasannya bukan teknis, melainkan soal tanggung jawab hukum dan keengganan memercayakan keputusan medis kepada mesin. Persoalan yang **masih persis sama** dengan yang dihadapi AI medis hari ini.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Sistem pakar: forward vs backward chaining
# ============================================

# ---------- KNOWLEDGE BASE ----------
ATURAN = [
    ({"demam", "batuk"},                  "infeksi_napas"),
    ({"infeksi_napas", "sesak"},          "perlu_dokter"),
    ({"demam", "ruam"},                   "perlu_dokter"),
    ({"batuk", "pilek"},                  "flu_biasa"),
    ({"flu_biasa", "tanpa_demam"},        "cukup_istirahat"),
]

# Fakta yang bisa ditanyakan langsung ke pengguna
DAPAT_DITANYA = {"demam", "batuk", "sesak", "ruam", "pilek", "tanpa_demam"}


# ---------- FORWARD: dari fakta ke kesimpulan ----------
def forward(fakta):
    fakta = set(fakta)
    berubah = True
    while berubah:
        berubah = False
        for syarat, kesimpulan in ATURAN:
            if syarat <= fakta and kesimpulan not in fakta:
                fakta.add(kesimpulan)
                berubah = True
    return fakta


# ---------- BACKWARD: dari dugaan ke fakta ----------
def backward(tujuan, jawaban, ditanya, kedalaman=0):
    """jawaban = apa yang AKAN dijawab pengguna kalau ditanya.
       Pengguna belum menjawab apa pun sebelum benar-benar ditanya."""
    spasi = "    " + "  " * kedalaman

    # Gejala dasar: harus DITANYAKAN ke pengguna
    if tujuan in DAPAT_DITANYA:
        if tujuan in ditanya:                 # jangan tanya dua kali
            return jawaban.get(tujuan, False)
        ditanya.append(tujuan)
        hasil = jawaban.get(tujuan, False)
        print(spasi + "tanya: " + tujuan + "? -> " +
              ("ya" if hasil else "tidak"))
        return hasil

    # Cari aturan yang menyimpulkan tujuan ini
    for syarat, kesimpulan in ATURAN:
        if kesimpulan != tujuan:
            continue
        print(spasi + "untuk " + tujuan + ", perlu: " +
              " + ".join(sorted(syarat)))
        if all(backward(s, jawaban, ditanya, kedalaman + 1)
               for s in sorted(syarat)):
            print(spasi + tujuan + " -> TERBUKTI")
            return True
        print(spasi + tujuan + " -> aturan ini gagal, coba yang lain")

    return False


# ============================================
# Membandingkan keduanya pada kasus yang sama
# ============================================
kasus = {"demam": True, "batuk": True, "sesak": True,
         "ruam": False, "pilek": False, "tanpa_demam": False}

print("=== FORWARD CHAINING ===")
print("  SELURUH gejala harus ditanyakan dulu, " +
      str(len(DAPAT_DITANYA)) + " pertanyaan:")
print("   ", sorted(DAPAT_DITANYA))
awal = {k for k, v in kasus.items() if v}
print("  yang dijawab ya:", sorted(awal))
hasil = forward(awal)
print("  kesimpulan:", sorted(hasil - awal))

print("")
print("=== BACKWARD CHAINING ===")
print("  mulai dari DUGAAN: perlu_dokter?")
ditanya = []
terbukti = backward("perlu_dokter", kasus, ditanya)
print("  hasil:", "TERBUKTI" if terbukti else "tidak terbukti")
print("  pertanyaan yang diajukan:", ditanya)

print("")
print("  Perhatikan: backward cuma menanyakan " + str(len(ditanya)) +
      " hal,")
print("  dan berhenti begitu cukup. Forward menuntut seluruh")
print("  gejala diisi lebih dulu.")


# ============================================
# Faktor kepastian: dunia nyata jarang pasti
# ============================================
print("")
print("=== FAKTOR KEPASTIAN (gagasan MYCIN) ===")

ATURAN_CF = [
    ({"demam", "batuk"}, "infeksi_napas", 0.7),
    ({"infeksi_napas", "sesak"}, "perlu_dokter", 0.9),
]

def forward_cf(fakta_cf):
    fakta = dict(fakta_cf)
    berubah = True
    while berubah:
        berubah = False
        for syarat, kesimpulan, cf_aturan in ATURAN_CF:
            if all(s in fakta for s in syarat):
                # kepercayaan syarat = yang PALING LEMAH
                cf_syarat = min(fakta[s] for s in syarat)
                baru = round(cf_syarat * cf_aturan, 3)
                if baru > fakta.get(kesimpulan, 0):
                    fakta[kesimpulan] = baru
                    berubah = True
    return fakta

hasil_cf = forward_cf({"demam": 1.0, "batuk": 0.8, "sesak": 0.9})
for nama in ["infeksi_napas", "perlu_dokter"]:
    print("  " + nama.ljust(16) + " kepercayaan " + str(hasil_cf[nama]))

print("")
print("  Aturannya bukan 'jika A maka B', melainkan")
print("  'jika A maka B dengan kepercayaan sekian'.")
print("  Kepercayaan rantai = yang paling lemah dikali bobot aturan.")`
  },

  output: `=== FORWARD CHAINING ===
  SELURUH gejala harus ditanyakan dulu, 6 pertanyaan:
    ['batuk', 'demam', 'pilek', 'ruam', 'sesak', 'tanpa_demam']
  yang dijawab ya: ['batuk', 'demam', 'sesak']
  kesimpulan: ['infeksi_napas', 'perlu_dokter']

=== BACKWARD CHAINING ===
  mulai dari DUGAAN: perlu_dokter?
    untuk perlu_dokter, perlu: infeksi_napas + sesak
      untuk infeksi_napas, perlu: batuk + demam
        tanya: batuk? -> ya
        tanya: demam? -> ya
      infeksi_napas -> TERBUKTI
      tanya: sesak? -> ya
    perlu_dokter -> TERBUKTI
  hasil: TERBUKTI
  pertanyaan yang diajukan: ['batuk', 'demam', 'sesak']

  Perhatikan: backward cuma menanyakan 3 hal,
  dan berhenti begitu cukup. Forward menuntut seluruh
  gejala diisi lebih dulu.

=== FAKTOR KEPASTIAN (gagasan MYCIN) ===
  infeksi_napas    kepercayaan 0.56
  perlu_dokter     kepercayaan 0.504

  Aturannya bukan 'jika A maka B', melainkan
  'jika A maka B dengan kepercayaan sekian'.
  Kepercayaan rantai = yang paling lemah dikali bobot aturan.`,

  proyek: [
    {
      nama: 'Sistem pakar THT (tugas Praktikum KB Pertemuan 5)',
      isi: `Mesin inferensinya menghitung kecocokan = gejala cocok ÷ jumlah gejala penyakit, lalu menampilkan tiga teratas. Diuji ulang untuk catatan ini dengan kode yang sama:

- **Demam, sakit kepala, batuk**: peringkat 1 Tonsilitis 50% (skor Jaccard juga Tonsilitis 50%)
- **Ditambah G29 benjolan di leher**: peringkat 1 Kanker Leher Metastatik 100% (skor Jaccard: Sinusitis Maksilaris 57%)

Satu gejala tambahan melompatkan diagnosis kanker ke peringkat pertama, karena aturan penyakit itu hanya berisi satu gejala (G29). Skor Jaccard (cocok ÷ gabungan gejala pasien dan penyakit) memberinya 25% saja, karena tiga gejala pasien lainnya tidak dijelaskan oleh penyakit itu.

Pemeriksaan himpunan juga menemukan 8 aturan yang seluruh gejalanya termuat di aturan lain. Contohnya, kedua gejala Kanker Tonsil ada di dalam tujuh gejala Abses Peritonsiler. Pasien dengan ketujuh gejala abses akan mendapat tiga hasil 100%: Abses Peritonsiler, Kanker Tonsil, dan Kanker Leher Metastatik. Untuk aplikasi medis, pengurutan seperti ini perlu skor pemecah seri dan peringatan bahwa hasilnya bukan diagnosis.`
    },
    {
      nama: 'Sistem pakar kerusakan PC dengan Tkinter (Praktikum KB Pertemuan 4)',
      isi: `Aplikasi ini menanyakan **ke-16 gejala satu per satu**, apa pun jawaban sebelumnya. Urutan pertanyaannya berasal dari \`list(set(...))\`, dan urutan set string di Python berubah setiap program dijalankan, sehingga urutannya acak antar-sesi. Ambang 33% juga tidak adil antar-aturan: satu gejala cocok pada kerusakan bergejala tiga memberi 33,33% dan lolos, sedangkan pada Overheat yang bergejala empat hanya 25% dan tidak lolos. Backward chaining, yaitu memilih satu dugaan lalu hanya menanyakan gejala dugaan itu, akan memangkas jumlah pertanyaan sekaligus membuat urutannya bermakna.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Merancang sistem pakar dengan cakupan yang sangat luas supaya bisa menjawab banyak hal.',
      kenapa: 'Inilah persis kegagalan GPS yang disebut slide: cakupannya terlalu luas sehingga justru meninggalkan pengetahuan penting yang seharusnya disediakan. Sistem yang berusaha tahu segalanya berakhir tidak tahu apa pun dengan cukup dalam untuk berguna.',
      benar: 'Persempit ke satu domain tertentu, sesuai definisi Ignizio. Sistem pakar berhasil justru karena batas bidangnya jelas.'
    },
    {
      salah: 'Menukar forward chaining dengan backward chaining.',
      kenapa: 'Forward mulai dari fakta menuju kesimpulan, backward mulai dari dugaan menelusuri mundur ke fakta. Menukarnya membuat pemilihan metode jadi salah: sistem diagnosis yang memakai forward akan memaksa pengguna mengisi seluruh gejala yang mungkin sebelum memberi jawaban apa pun.',
      benar: 'Ingat arah pertanyaannya. Forward menjawab apa artinya data ini, backward menjawab apa yang perlu saya periksa.'
    },
    {
      salah: 'Mengira sistem pakar bisa belajar sendiri dari kasus yang ditanganinya.',
      kenapa: 'Sistem pakar klasik tidak punya kemampuan belajar; seluruh pengetahuannya harus dimasukkan pakar lewat akuisisi pengetahuan. Ia akan mengulang kesalahan yang sama selamanya sampai ada manusia yang memperbaiki aturannya.',
      benar: 'Bedakan dari pendekatan pembelajaran mesin. Sistem pakar menyimpan pengetahuan yang diberikan, jaringan syaraf menemukan polanya sendiri dari data.'
    },
    {
      salah: 'Memercayai jawaban sistem pakar untuk pertanyaan yang sedikit di luar domainnya.',
      kenapa: 'Sistem pakar rapuh di tepi bidangnya dan tidak punya akal sehat untuk menyadari bahwa pertanyaannya di luar kemampuannya. Ia tetap menjawab dengan yakin memakai aturan yang paling mendekati, dan jawabannya bisa sangat keliru tanpa tanda peringatan apa pun.',
      benar: 'Rancang sistem supaya mengenali batas dirinya dan menjawab tidak tahu, alih-alih memaksakan kesimpulan dari aturan yang tidak relevan.'
    }
  ],

  analogi: `Bayangkan seorang dokter spesialis yang menuliskan seluruh cara berpikirnya ke dalam buku.

**Sistem pakar** adalah buku itu, plus cara membacanya. Orang awam yang memegangnya bisa sampai pada kesimpulan yang sama dengan si dokter — itulah manfaat yang disebut slide.

Sekarang **kenapa GPS gagal**. Bayangkan seseorang mencoba menulis buku yang memuat **seluruh keahlian manusia**: kedokteran, hukum, memasak, memperbaiki mesin. Bukunya jadi setebal ensiklopedia, dan setiap bidangnya cuma dibahas sehalaman.

Ketika kamu benar-benar sakit, halaman itu **tidak cukup dalam untuk menolongmu**. Buku yang tahu sedikit tentang segalanya kalah oleh buku tipis yang tahu banyak tentang satu hal.

Untuk **dua arah penalaran**, bayangkan dua cara dokter bekerja:

- **Forward chaining** — *"ceritakan semua yang kamu rasakan, dari ujung kepala sampai ujung kaki"*, lalu setelah semuanya terkumpul, dia menyimpulkan.
- **Backward chaining** — *"saya curiga ini radang paru. Apakah kamu demam? Batuk? Sesak?"* Tiga pertanyaan, dan kalau salah satu tidak cocok, dia langsung pindah ke dugaan lain.

Dokter sungguhan jelas memakai cara kedua, dan itulah kenapa sistem diagnosis memakainya.

**Faktor kepastian** adalah pengakuan bahwa dokter tidak pernah bilang *"pasti radang paru"*. Ia bilang *"kemungkinan besar"*. Dan ketika beberapa dugaan disambung, **kepercayaannya mengikuti mata rantai terlemah** — sama seperti rantai yang putus di sambungan paling rapuh.

Terakhir, dan ini yang paling penting untuk diingat: **buku itu tidak punya akal sehat.** Kalau kamu bertanya soal patah tulang kepada buku tentang penyakit dalam, ia akan tetap menjawab — dengan yakin, memakai halaman yang paling mendekati, dan jawabannya bisa berbahaya. **Buku tidak tahu bahwa ia tidak tahu.**`,

  latihan: [
    'Sebutkan tiga definisi sistem pakar menurut Durkin, Giarratano-Riley, dan Ignizio. Jelaskan kenapa frasa domain tertentu pada definisi Ignizio penting.',
    'Jelaskan apa itu GPS, siapa pengembangnya, dan kenapa ia gagal menurut slide. Apa pelajaran yang bisa diambil untuk merancang sistem pakar hari ini?',
    'Sebutkan komponen sistem pakar, dan jelaskan kenapa fasilitas penjelasan membedakannya dari program biasa.',
    'Jelaskan perbedaan forward chaining dan backward chaining, lalu tentukan mana yang lebih tepat untuk: diagnosis penyakit, pemantauan sensor pabrik, dan penentuan kelayakan kredit.',
    'Buat sistem pakar sederhana berisi lima aturan untuk menentukan jenis laptop yang cocok bagi seorang mahasiswa. Telusuri penalarannya dengan backward chaining.',
    'Jelaskan apa itu faktor kepastian dan kenapa MYCIN membutuhkannya. Hitung kepercayaan akhir kalau aturan berbobot 0,8 diterapkan pada fakta berkepercayaan 0,6.'
  ],
  kunci: [
    {
      petunjuk: 'Cari kata yang berbeda di tiap definisi: memodelkan, meniru, domain tertentu.',
      jawab: `- **Durkin**: program yang **memodelkan** kemampuan pakar dalam menyelesaikan masalah
- **Giarratano dan Riley**: sistem yang bisa **menyamai atau meniru** kemampuan pakar
- **Ignizio**: model dan prosedur **dalam domain tertentu**, yang keahliannya sebanding dengan pakar

**Kenapa "domain tertentu" penting:** keahlian seorang pakar memang sempit. Dokter mata tidak diminta memperbaiki mesin. Dengan bidang yang sempit, aturannya bisa ditulis sampai lengkap, dan orang bisa memeriksa kebenarannya.

Kalau bidangnya diperluas, jumlah aturannya membengkak dan mulai saling bertentangan, sementara pakarnya sendiri tidak menguasai semuanya.`
    },
    {
      petunjuk: 'GPS ingin menyelesaikan masalah apa saja. Pengetahuan apa yang harus dibawanya?',
      jawab: `**GPS** (*General Problem Solver*) dikembangkan oleh **Newell dan Simon**. Ia mencoba menyelesaikan **semua jenis** masalah dengan satu cara umum. Menurut slide, ia gagal karena cakupannya terlalu luas, sehingga pengetahuan penting tentang masalahnya malah tertinggal.

**Pelajarannya:** cara berpikir yang umum tidak cukup. Yang membuat seorang pakar hebat adalah **pengetahuan khusus** yang banyak tentang satu bidang.

Untuk sistem hari ini: mulai dari satu masalah yang jelas batasnya, misalnya "diagnosis printer tidak mencetak", bukan "asisten TI untuk semua hal".

Catatan sejarah: sumber lain mencatat GPS dibuat mulai 1957, dan sistem pakar pertama yang umum disebut adalah DENDRAL (1965). Untuk ujian, ikuti versi slide-mu.`
    },
    {
      petunjuk: 'Enam bagian. Satu di antaranya menjawab pertanyaan "bagaimana kamu tahu?"',
      jawab: `| Komponen | Tugas |
|---|---|
| Knowledge base | fakta dan aturan |
| Inference engine | menalar |
| Working memory | fakta tentang kasus yang sedang ditangani |
| Antarmuka pengguna | bertanya dan menjawab |
| **Fasilitas penjelasan** | menunjukkan alasannya |
| Akuisisi pengetahuan | jalan bagi pakar untuk menambah aturan |

**Kenapa fasilitas penjelasan membedakannya:** program biasa memberi hasil tanpa alasan. Sistem pakar bisa menjawab dua pertanyaan:

- **Kenapa kamu menanyakan ini?** "Karena aturan 4 butuh suhu badan."
- **Bagaimana kamu menyimpulkan itu?** "Dari aturan 2, lalu aturan 4."

Tanpa penjelasan, dokter tidak akan memakai sarannya, karena yang bertanggung jawab tetap dokternya.`
    },
    {
      petunjuk: 'Mulai dari fakta menuju kesimpulan, atau dari dugaan menuju faktanya?',
      jawab: `**Forward chaining** mulai dari fakta, lalu menerapkan aturan sampai muncul kesimpulan. **Backward chaining** mulai dari dugaan, lalu mencari fakta yang mendukungnya.

| Kasus | Pilihan | Alasan |
|---|---|---|
| Diagnosis penyakit | **backward** | dugaannya sedikit, dan setiap pemeriksaan ada biayanya |
| Pemantauan sensor | **forward** | datanya terus berdatangan, dan belum tentu ada masalah |
| Kelayakan kredit | **backward** | pertanyaannya sudah pasti: layak atau tidak |

Uji cepatnya: kalau pertanyaannya "apa yang sedang terjadi?", pakai forward. Kalau "apakah benar X?", pakai backward.`
    },
    {
      petunjuk: 'Mulai dari kesimpulan, lalu tanyakan syaratnya satu per satu. Syarat yang bukan kesimpulan aturan lain harus berupa fakta.',
      bahasa: 'python',
      kode: `ATURAN = [
    ("laptop gaming", ["butuh GPU", "anggaran besar"]),
    ("laptop tipis", ["sering dibawa", "tugas ringan"]),
    ("laptop serbaguna", ["butuh RAM besar", "anggaran sedang"]),
    ("butuh GPU", ["membuat game 3D"]),
    ("butuh RAM besar", ["menjalankan mesin virtual"]),
]
FAKTA = {"menjalankan mesin virtual", "anggaran sedang", "sering dibawa"}

def buktikan(tujuan, dalam=0):
    pinggir = "  " * dalam
    if tujuan in FAKTA:
        print(pinggir + tujuan + ": fakta")
        return True
    aturan = [syarat for maka, syarat in ATURAN if maka == tujuan]
    print(pinggir + tujuan + (": periksa " + ", ".join(aturan[0]) if aturan else ": tidak diketahui"))
    return any(all(buktikan(s, dalam + 1) for s in syarat) for syarat in aturan)

for calon in ("laptop gaming", "laptop tipis", "laptop serbaguna"):
    print("=>", calon, "COCOK" if buktikan(calon) else "tidak cocok", "\\n")`,
      keluaran: `laptop gaming: periksa butuh GPU, anggaran besar
  butuh GPU: periksa membuat game 3D
    membuat game 3D: tidak diketahui
=> laptop gaming tidak cocok 

laptop tipis: periksa sering dibawa, tugas ringan
  sering dibawa: fakta
  tugas ringan: tidak diketahui
=> laptop tipis tidak cocok 

laptop serbaguna: periksa butuh RAM besar, anggaran sedang
  butuh RAM besar: periksa menjalankan mesin virtual
    menjalankan mesin virtual: fakta
  anggaran sedang: fakta
=> laptop serbaguna COCOK`,
      catatan: 'Perhatikan "laptop gaming": begitu "membuat game 3D" tidak terbukti, anggarannya **tidak ditanyakan sama sekali**. Itulah hematnya backward chaining.'
    },
    {
      petunjuk: 'Kalikan kepercayaan faktanya dengan bobot aturannya.',
      jawab: `**Faktor kepastian** (*certainty factor*) adalah angka yang menyatakan seberapa yakin kita pada sebuah fakta atau aturan.

**Kenapa MYCIN membutuhkannya:** MYCIN mendiagnosis infeksi darah. Gejalanya tidak pernah pasti, dan aturan dokternya berbunyi "kemungkinan besar", bukan "pasti". Menunggu sampai pasti bisa terlambat.

Hitungannya: 0,8 × 0,6 = **0,48**.

Kepercayaannya turun, karena kesimpulan tidak boleh lebih yakin daripada bahan-bahannya.

Kalau ada aturan lain yang mendukung kesimpulan yang sama dengan kepercayaan 0,5, keduanya digabung: 0,48 + 0,5 × (1 − 0,48) = **0,74**. Dua petunjuk yang lemah saling menguatkan, tetapi hasilnya tidak pernah melewati 1.`
    }
  ]
});

TOPICS.push({
  id: 'kb-jst',
  judul: 'Jaringan Syaraf Tiruan (JST)',
  kategori: 'kecerdasan-buatan',
  tag: ['JST', 'neural network', 'perceptron', 'bobot', 'fungsi aktivasi', 'pembelajaran'],
  ringkas: 'Meniru cara kerja neuron otak — dan belajar sebagai persoalan optimisasi.',

  fungsi: `**Mengenali pola dari data, tanpa aturan yang ditulis manusia.**

Terpakai di:

- **Klasifikasi** — mengenali tulisan tangan, gambar, atau teks
- **Prediksi** — harga, permintaan, risiko
- **Pengenalan suara dan wajah**
- **Model bahasa besar** — semuanya jaringan syaraf, hanya jauh lebih besar

Bedanya dengan sistem pakar sangat mendasar, dan menentukan kapan masing-masing dipakai:

- **Sistem pakar** — aturannya **ditulis manusia**, bisa dijelaskan
- **Jaringan syaraf** — polanya **dipelajari dari data**, sulit dijelaskan

Karena itu jaringan syaraf tidak cocok untuk keputusan yang harus dipertanggungjawabkan secara hukum — meski akurasinya lebih tinggi.

Dan satu hal yang sering dilupakan: **jaringan syaraf butuh data banyak**. Untuk ratusan contoh saja, metode yang lebih sederhana sering lebih baik.`,

  feynman: {
    inti: `Satu neuron tiruan seperti **juri yang menimbang**. Setiap masukan diberi bobot (seberapa penting), semuanya dijumlahkan bersama bias (kecenderungan awal), lalu juri memutuskan "ya" atau "tidak".

Belajar artinya **menggeser timbangan setelah salah**. Kalau jawabannya keliru, bobot digeser sedikit ke arah jawaban yang benar. Kalau benar, tidak ada yang diubah.

Perceptron hanya bisa menarik **satu garis lurus** pemisah. Untuk OR itu cukup. Hal yang tidak intuitif: menggeser timbangan demi satu contoh bisa membuat contoh lain yang tadinya benar menjadi salah, sehingga galat bisa naik dulu sebelum turun.`,
    istilah: [
      { awam: 'seberapa penting tiap masukan', teknis: 'bobot (weight)' },
      { awam: 'kecenderungan awal', teknis: 'bias' },
      { awam: 'besar langkah menggeser', teknis: 'learning rate' },
      { awam: 'satu putaran seluruh data', teknis: 'epoch' },
      { awam: 'garis pemisah', teknis: 'decision boundary' },
      { awam: 'jumlah kuadrat kesalahan', teknis: 'SSE' }
    ],
    uji: [
      'Kenapa SSE perceptron OR naik dari 4 menjadi 8 sebelum turun ke 0?',
      'Tuliskan garis pemisah dari bobot akhir [0,2 0,2] dan bias 0,2.',
      'Kenapa jaringan berparameter 656 ribu untuk 120 baris data patut dicurigai?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa melatih jaringan syaraf sederhana, memahami pengaruh laju belajar, dan mengenali overfitting.`,
    alat: [
      'Python 3',
      'NumPy untuk versi dari nol',
      'scikit-learn atau TensorFlow untuk versi praktis'
    ],
    langkah: [
      { judul: 'Bangun perceptron dari nol dulu',
        isi: `Tulis satu neuron: kalikan masukan dengan bobot, jumlahkan, tambah bias, lalu lewatkan fungsi aktivasi.

Latih untuk gerbang AND dan OR. Keduanya bisa dipelajari satu neuron.

Menulisnya sendiri sekali membuat semua yang datang sesudahnya masuk akal.` },
      { judul: 'Buktikan batasnya dengan XOR',
        isi: `Coba latih perceptron tunggal untuk XOR. Ia **tidak akan pernah** berhasil, berapa pun lama dilatih.

Sebabnya: XOR tidak bisa dipisahkan satu garis lurus.

Ini penemuan bersejarah yang sempat menghentikan penelitian jaringan syaraf selama bertahun-tahun. Tambahkan satu lapisan tersembunyi, dan XOR bisa dipelajari.` },
      { judul: 'Amati pengaruh laju belajar',
        isi: `Latih model yang sama dengan laju belajar 0,001, 0,01, 0,1, dan 1,0.

- terlalu kecil → belajar sangat lambat
- terlalu besar → galatnya melompat-lompat dan tidak pernah stabil

Buat grafik galat terhadap iterasi untuk keempatnya. Bentuk grafiknya langsung memberi tahu mana yang tepat.` },
      { judul: 'Pisahkan data latih dan data uji',
        isi: `**Jangan pernah** menilai model dengan data yang dipakai melatihnya.

Bagi 80 persen untuk melatih, 20 persen untuk menguji. Di scikit-learn: \`train_test_split\`.

Akurasi pada data latih hampir selalu lebih tinggi, dan angka itu **menyesatkan**.` },
      { judul: 'Kenali overfitting dari grafiknya',
        isi: `Plot galat data latih dan data uji pada sumbu yang sama, terhadap jumlah iterasi.

Kalau galat latih terus turun sementara galat uji mulai **naik**, model mulai menghafal alih-alih belajar.

Titik ketika keduanya mulai berpisah adalah tempat sebaiknya kamu berhenti melatih.` },
      { judul: 'Kerjakan satu kasus nyata',
        isi: `Pakai dataset MNIST untuk pengenalan angka tulisan tangan — tersedia langsung di banyak pustaka.

Latih, uji, lalu **lihat gambar yang salah dikenali**. Sering kali tulisannya memang ambigu, dan itu memberi rasa yang lebih jujur tentang kemampuan modelmu daripada angka akurasi saja.` }
    ],
    cek: [
      'Perceptron tunggalmu berhasil untuk AND tetapi gagal untuk XOR',
      'Grafikmu menunjukkan laju belajar terlalu besar membuat galat tidak stabil',
      'Kamu bisa menunjukkan titik ketika model mulai overfitting'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
Slide kuliah membuka topik ini dari **Biological Inspiration**: JST lahir dari pengamatan cara kerja **otak manusia**.

**Neuron biologis**

Satu sel syaraf punya bagian yang perannya langsung ditiru JST:

- **Dendrit** — menerima sinyal dari neuron lain
- **Badan sel** — menjumlahkan sinyal yang masuk
- **Akson** — meneruskan keluaran ke neuron berikutnya
- **Sinapsis** — sambungan antar-neuron, dan **kekuatannya bisa berubah**

Bagian terakhir itu yang menentukan. Slide menyebutnya **learning in biological system**: otak belajar bukan dengan menambah neuron, melainkan dengan **mengubah kekuatan sambungan** antar-neuron.

**Belajar sebagai optimisasi**

Slide memakai istilah **learning as optimisation**, dan ini kunci memahami seluruh topik.

Belajar diterjemahkan menjadi persoalan matematis: **cari nilai bobot yang membuat kesalahan sekecil mungkin.** Tidak ada pemahaman, tidak ada penalaran — cuma pencarian angka.

**Neuron tiruan**

Satu neuron JST mengerjakan tiga langkah:

- **Jumlahkan** tiap masukan dikali bobotnya, lalu tambahkan **bias**
- **Lewatkan** hasilnya ke **fungsi aktivasi**
- **Keluarkan** hasilnya

Rumusnya: **keluaran = f(Σ wᵢxᵢ + b)**

**Kenapa perlu fungsi aktivasi?**

Ini pertanyaan yang sering ditanyakan dan jawabannya penting. Tanpa fungsi aktivasi, seluruh jaringan — sebanyak apa pun lapisannya — **runtuh menjadi satu perkalian linear**. Menumpuk seratus lapis tidak menambah kemampuan apa pun.

Fungsi aktivasi memasukkan **ketaklinieran**, dan itulah yang membuat jaringan berlapis sanggup mempelajari pola rumit.

Yang lazim dipakai: **step**, **sigmoid**, **tanh**, dan **ReLU**.

**Bobot dan bias**

- **Bobot** menyatakan **seberapa penting** sebuah masukan. Inilah padanan kekuatan sinapsis.
- **Bias** menggeser ambang, sehingga neuron bisa aktif meski seluruh masukannya nol.

**Bobot inilah yang dipelajari.** Struktur jaringannya kamu tentukan, tetapi isinya ditemukan sendiri lewat pelatihan.

**Cara belajarnya**

- Berikan masukan, hitung keluarannya
- Bandingkan dengan jawaban yang benar → dapat **error**
- **Sesuaikan bobot** ke arah yang memperkecil error
- Ulangi ribuan kali

Untuk jaringan berlapis, penyesuaian ini dikerjakan dengan **backpropagation**, yang menyebarkan kesalahan mundur dari lapisan keluaran ke lapisan sebelumnya.

**Perceptron dan batasnya**

Neuron tunggal disebut **perceptron**. Ia hanya sanggup memisahkan data yang bisa dibelah **satu garis lurus**.

Contoh terkenalnya: perceptron bisa mempelajari AND dan OR, tetapi **tidak bisa mempelajari XOR** — karena XOR tidak bisa dipisahkan satu garis. Penemuan ini sempat menghentikan penelitian JST bertahun-tahun, sampai orang menyadari bahwa **menambah lapisan tersembunyi** menyelesaikannya.

**Bedanya dengan sistem pakar**

Ini pertukaran yang perlu disadari:

- **Sistem pakar** — pengetahuan **dimasukkan manusia**, dan **bisa dijelaskan**
- **JST** — pengetahuan **ditemukan sendiri dari data**, tetapi berupa **jutaan angka yang tidak bisa dibaca manusia**

JST unggul pada pola yang **sulit dirumuskan** — mengenali wajah, memahami suara. Sistem pakar unggul ketika **penjelasan itu wajib**.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Satu neuron: jumlahkan, aktivasi, keluarkan\n\ndef neuron(masukan, bobot, bias):\n    total = sum(x * w for x, w in zip(masukan, bobot)) + bias\n    return 1 if total >= 0 else 0        # aktivasi step\n\n# Bobot = seberapa PENTING tiap masukan\n# Bias  = menggeser ambang\n\n# Tanpa aktivasi, jaringan berlapis RUNTUH:\n#   lapis1: y = w1 * x\n#   lapis2: z = w2 * y = w2 * w1 * x = (w2*w1) * x\n#   -> tetap satu perkalian linear, seratus lapis pun sama',
      penjelasan: `
Perhatikan penurunan di komentar terakhir, karena itulah jawaban dari pertanyaan *"kenapa perlu fungsi aktivasi?"*

Kalau tiap lapisan cuma mengalikan, maka menumpuk dua lapisan menghasilkan \`w2 × w1 × x\` — yang **sama saja** dengan satu lapisan berbobot \`w2 × w1\`. Seratus lapisan pun tetap setara satu lapisan.

Artinya **kedalaman tidak menambah kemampuan apa pun** tanpa ketaklinieran. Fungsi aktivasi memutus rantai perkalian itu, dan barulah lapisan tambahan berarti sesuatu.

Soal **bias**, perhatikan apa yang terjadi tanpanya. Kalau seluruh masukan bernilai nol, maka \`Σ wᵢxᵢ = 0\` berapa pun bobotnya. Neuron **tidak akan pernah bisa** menghasilkan keluaran yang bergantung pada keadaan itu. Bias memberi neuron kemampuan menggeser ambangnya sendiri.

Bandingkan dengan garis lurus \`y = mx + c\`: bobot adalah kemiringan \`m\`, bias adalah perpotongan \`c\`. Tanpa \`c\`, semua garis dipaksa melewati titik nol.

Sekarang **batas perceptron**. Neuron tunggal dengan aktivasi step membelah ruang masukan dengan **satu garis lurus** — sisi mana pun menentukan keluarannya 0 atau 1.

Untuk **AND**, titik-titiknya bisa dipisah satu garis. Untuk **OR**, juga bisa. Tetapi untuk **XOR**, titik yang harus bernilai 1 berada di **dua sudut yang berseberangan**, dan tidak ada satu garis lurus yang bisa memisahkannya dari dua sudut lainnya.

Penemuan ini, yang dipublikasikan Minsky dan Papert pada 1969, membuat pendanaan penelitian JST hampir berhenti selama lebih dari satu dekade — dikenal sebagai *AI winter* pertama.

Jalan keluarnya ternyata sederhana: **tambahkan lapisan tersembunyi.** Dengan dua lapisan, jaringan bisa membentuk beberapa garis lalu menggabungkannya, dan XOR pun terpecahkan.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# JST: dari satu neuron sampai memecahkan XOR
# ============================================
import math
import random

# ---------- 1. Satu neuron dengan aktivasi step ----------
def neuron_step(masukan, bobot, bias):
    total = sum(x * w for x, w in zip(masukan, bobot)) + bias
    return 1 if total >= 0 else 0

print("--- satu neuron menirukan gerbang logika ---")
uji = [(0, 0), (0, 1), (1, 0), (1, 1)]

print("  AND  (bobot 1,1  bias -1.5):")
for a, b in uji:
    print("    " + str(a) + " AND " + str(b) + " = " +
          str(neuron_step([a, b], [1, 1], -1.5)))

print("  OR   (bobot 1,1  bias -0.5):")
for a, b in uji:
    print("    " + str(a) + " OR  " + str(b) + " = " +
          str(neuron_step([a, b], [1, 1], -0.5)))


# ---------- 2. Melatih perceptron: belajar = mencari bobot ----------
def latih_perceptron(data, epoch=20, laju=0.1):
    bobot = [0.0, 0.0]
    bias = 0.0
    for _ in range(epoch):
        for masukan, benar in data:
            keluar = neuron_step(masukan, bobot, bias)
            error = benar - keluar
            # Inilah "belajar": geser bobot ke arah yang mengurangi error
            for i in range(len(bobot)):
                bobot[i] += laju * error * masukan[i]
            bias += laju * error
    return bobot, bias

def akurasi(data, bobot, bias):
    benar = sum(1 for m, t in data if neuron_step(m, bobot, bias) == t)
    return benar / len(data)

data_and = [([0,0],0), ([0,1],0), ([1,0],0), ([1,1],1)]
data_or  = [([0,0],0), ([0,1],1), ([1,0],1), ([1,1],1)]
data_xor = [([0,0],0), ([0,1],1), ([1,0],1), ([1,1],0)]

print("")
print("--- perceptron BELAJAR sendiri bobotnya ---")
for nama, data in [("AND", data_and), ("OR", data_or), ("XOR", data_xor)]:
    b, bs = latih_perceptron(data)
    akur = akurasi(data, b, bs)
    tanda = "" if akur == 1.0 else "   <- GAGAL"
    print("  " + nama.ljust(4) + " akurasi " +
          format(akur * 100, "5.1f") + "%" + tanda)

print("")
print("  XOR gagal karena tidak bisa dipisah SATU garis lurus.")
print("  Inilah penemuan Minsky & Papert 1969 yang sempat")
print("  menghentikan penelitian JST lebih dari satu dekade.")


# ---------- 3. Dua lapis: XOR terpecahkan ----------
def sigmoid(x):
    return 1 / (1 + math.exp(-max(-60, min(60, x))))

class JSTDuaLapis:
    """2 masukan -> 2 neuron tersembunyi -> 1 keluaran."""
    def __init__(self, seed=1):
        r = random.Random(seed)
        self.w1 = [[r.uniform(-1, 1) for _ in range(2)] for _ in range(2)]
        self.b1 = [r.uniform(-1, 1) for _ in range(2)]
        self.w2 = [r.uniform(-1, 1) for _ in range(2)]
        self.b2 = r.uniform(-1, 1)

    def maju(self, x):
        self.h = [sigmoid(sum(x[i] * self.w1[j][i] for i in range(2))
                          + self.b1[j]) for j in range(2)]
        self.y = sigmoid(sum(self.h[j] * self.w2[j] for j in range(2))
                         + self.b2)
        return self.y

    def mundur(self, x, target, laju=0.5):
        """Backpropagation: sebarkan error MUNDUR ke lapisan sebelumnya."""
        y = self.maju(x)
        d_out = (y - target) * y * (1 - y)

        d_h = [d_out * self.w2[j] * self.h[j] * (1 - self.h[j])
               for j in range(2)]

        for j in range(2):
            self.w2[j] -= laju * d_out * self.h[j]
        self.b2 -= laju * d_out

        for j in range(2):
            for i in range(2):
                self.w1[j][i] -= laju * d_h[j] * x[i]
            self.b1[j] -= laju * d_h[j]

        return (y - target) ** 2


print("")
print("--- dua lapis: XOR terpecahkan ---")
jst = JSTDuaLapis()
for epoch in range(1, 20001):
    total = sum(jst.mundur(m, t) for m, t in data_xor)
    if epoch in (1, 100, 1000, 5000, 20000):
        print("  epoch " + str(epoch).rjust(5) +
              "   error " + format(total, ".6f"))

print("")
print("  hasil akhir:")
for m, t in data_xor:
    keluar = jst.maju(m)
    print("    " + str(m[0]) + " XOR " + str(m[1]) +
          " = " + format(keluar, ".4f") +
          "   (target " + str(t) + ")   -> bulat: " +
          str(1 if keluar >= 0.5 else 0))

print("")
print("  Bobot yang ditemukan JST:")
print("    lapis tersembunyi:", [[round(w, 2) for w in b] for b in jst.w1])
print("    lapis keluaran   :", [round(w, 2) for w in jst.w2])
print("")
print("  Perhatikan: angka-angka itu BENAR. Tapi tidak ada")
print("  seorang pun yang bisa membacanya dan menjelaskan")
print("  KENAPA. Itulah harga yang dibayar JST dibanding")
print("  sistem pakar yang setiap kesimpulannya punya jejak.")`
  },

  output: `--- satu neuron menirukan gerbang logika ---
  AND  (bobot 1,1  bias -1.5):
    0 AND 0 = 0
    0 AND 1 = 0
    1 AND 0 = 0
    1 AND 1 = 1
  OR   (bobot 1,1  bias -0.5):
    0 OR  0 = 0
    0 OR  1 = 1
    1 OR  0 = 1
    1 OR  1 = 1

--- perceptron BELAJAR sendiri bobotnya ---
  AND  akurasi 100.0%
  OR   akurasi 100.0%
  XOR  akurasi  50.0%   <- GAGAL

  XOR gagal karena tidak bisa dipisah SATU garis lurus.
  Inilah penemuan Minsky & Papert 1969 yang sempat
  menghentikan penelitian JST lebih dari satu dekade.

--- dua lapis: XOR terpecahkan ---
  epoch     1   error 1.077790
  epoch   100   error 1.040799
  epoch  1000   error 0.030729
  epoch  5000   error 0.002514
  epoch 20000   error 0.000524

  hasil akhir:
    0 XOR 0 = 0.0126   (target 0)   -> bulat: 0
    0 XOR 1 = 0.9891   (target 1)   -> bulat: 1
    1 XOR 0 = 0.9891   (target 1)   -> bulat: 1
    1 XOR 1 = 0.0113   (target 0)   -> bulat: 0

  Bobot yang ditemukan JST:
    lapis tersembunyi: [[-6.33, 6.15], [6.09, -6.28]]
    lapis keluaran   : [10.15, 10.16]

  Perhatikan: angka-angka itu BENAR. Tapi tidak ada
  seorang pun yang bisa membacanya dan menjelaskan
  KENAPA. Itulah harga yang dibayar JST dibanding
  sistem pakar yang setiap kesimpulannya punya jejak.`,

  proyek: [
    {
      nama: 'Perceptron OR dan klasifikasi iris (Praktikum KB Pertemuan 6 dan 7)',
      isi: `Log perceptron OR praktikum (bobot awal 0, bias 0, laju 0,1, masukan dan target bipolar):

| Epoch | Kesalahan | SSE | Bobot, bias |
|---|---|---|---|
| 1 | data ke-4 | 4 | [0,2 0,2], −0,2 |
| 2 | data ke-2 dan ke-3 | 8 | [0,2 0,2], 0,2 |
| 3 | tidak ada | 0 | [0,2 0,2], 0,2 |

Di epoch 1, tiga data pertama terlihat "benar" hanya karena bobot nol menghasilkan net 0, dan aturan ambangnya memberi 1 untuk net ≥ 0. Perbaikan untuk data ke-4 membuat bias negatif, sehingga dua data lain menjadi salah dan SSE naik ke 8. Bobot akhirnya berarti garis 0,2·x₁ + 0,2·x₂ + 0,2 = 0, atau x₁ + x₂ = −1, yang memisahkan (−1, −1) dari tiga titik lainnya.

Sebagai pembanding ukuran, jaringan iris di Pertemuan 7 (Dense 1000–500–300–3 untuk 4 fitur) punya 5.000 + 500.500 + 150.300 + 903 = **656.703** parameter untuk 120 baris data latih, atau sekitar 5.500 parameter per baris. Perceptron OR menyelesaikan tugasnya dengan 3 angka.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira menambah lapisan selalu menambah kemampuan jaringan, tanpa memakai fungsi aktivasi.',
      kenapa: 'Tanpa ketaklinieran, seluruh lapisan runtuh menjadi satu perkalian linear tunggal, karena w2 dikali w1 dikali x sama saja dengan satu bobot gabungan dikali x. Seratus lapisan pun setara satu lapisan, sehingga pelatihannya sia-sia.',
      benar: 'Selalu sertakan fungsi aktivasi taklinier seperti sigmoid, tanh, atau ReLU di antara lapisan. Itulah yang membuat kedalaman berarti.'
    },
    {
      salah: 'Mengira perceptron tunggal bisa mempelajari pola apa pun kalau dilatih cukup lama.',
      kenapa: 'Perceptron hanya sanggup memisahkan data yang bisa dibelah satu garis lurus. XOR tidak bisa, dan tidak ada jumlah epoch yang mengubahnya. Melatih lebih lama pada persoalan seperti ini cuma membuang waktu tanpa perbaikan apa pun.',
      benar: 'Kenali batas keterpisahan linearnya. Kalau datanya tidak terpisah satu garis, tambahkan lapisan tersembunyi.'
    },
    {
      salah: 'Melupakan bias dan mengira bobot saja cukup.',
      kenapa: 'Tanpa bias, jumlah berbobot selalu nol ketika seluruh masukan nol, sehingga neuron tidak bisa menghasilkan keluaran yang bergantung pada keadaan itu. Ini seperti memaksa semua garis lurus melewati titik nol, yang membuang separuh kemampuan modelnya.',
      benar: 'Sertakan bias di tiap neuron. Ia padanan perpotongan sumbu pada persamaan garis, dan ikut dilatih bersama bobot.'
    },
    {
      salah: 'Menganggap JST selalu lebih baik daripada sistem pakar karena lebih modern.',
      kenapa: 'JST menemukan polanya sendiri tetapi hasilnya berupa ribuan angka yang tidak bisa dibaca manusia, sehingga tidak bisa menjelaskan kenapa ia menyimpulkan sesuatu. Di bidang yang menuntut pertanggungjawaban seperti kedokteran dan hukum, sifat ini bisa membuatnya tidak bisa dipakai sama sekali.',
      benar: 'Bandingkan sebagai pertukaran. JST unggul pada pola yang sulit dirumuskan, sistem pakar unggul ketika penjelasan itu wajib.'
    }
  ],

  analogi: `Bayangkan panitia yang memutuskan menerima atau menolak sebuah proposal.

**Satu neuron** adalah **satu anggota panitia**. Ia mendengar beberapa pertimbangan — anggaran, jadwal, manfaat — lalu memberi **bobot** berbeda pada masing-masing.

Anggota yang sangat peduli anggaran memberi bobot besar untuk itu, dan bobot kecil untuk yang lain. **Bobot itulah pendapatnya.**

**Bias** adalah **kecenderungan pribadinya**. Ada anggota yang cenderung menyetujui apa pun, ada yang cenderung menolak. Bias menggeser ambangnya, terlepas dari isi proposalnya.

**Belajar** adalah **menyesuaikan bobot setelah tahu hasilnya.** Kalau proposal yang disetujui ternyata gagal, anggota itu mengurangi bobot pada pertimbangan yang menyesatkannya. Ribuan proposal kemudian, bobotnya menjadi tajam.

Perhatikan bahwa ia **tidak pernah memahami** apa itu proposal yang baik. Ia cuma menyetel angka sampai kesalahannya kecil. Itulah arti *"learning as optimisation"* di slide.

Sekarang **kenapa satu anggota tidak cukup**. Bayangkan aturan: *"terima kalau anggarannya besar ATAU jadwalnya longgar, tapi TOLAK kalau keduanya sekaligus"* — karena itu tanda proposalnya mengada-ada.

Satu anggota **tidak bisa** membuat keputusan seperti itu dengan cara menimbang biasa. Berapa pun bobot yang dia pilih, dia akan salah di salah satu kasus. Itulah XOR.

Jalan keluarnya: **bentuk dua sub-panitia.** Satu memeriksa *"apakah setidaknya salah satu bagus?"*, satu lagi memeriksa *"apakah keduanya bagus?"*. Lalu ketua menggabungkan kedua laporan itu.

Itulah **lapisan tersembunyi** — dan dengan itu, keputusan yang tadinya mustahil jadi bisa.

Dan harganya? Setelah dua puluh ribu proposal, panitiamu memang **akurat**. Tetapi kalau kamu bertanya *"kenapa yang ini ditolak?"*, yang bisa ditunjukkan cuma **selembar tabel angka**. Tidak ada seorang pun, termasuk panitianya sendiri, yang bisa menjelaskan alasannya.`,

  latihan: [
    'Sebutkan bagian neuron biologis dan padanannya di neuron tiruan, lalu jelaskan bagian mana yang berubah saat belajar.',
    'Tuliskan rumus keluaran satu neuron, dan jelaskan peran bobot serta bias masing-masing.',
    'Jelaskan kenapa jaringan tanpa fungsi aktivasi runtuh menjadi satu lapisan. Tunjukkan penurunannya untuk dua lapisan.',
    'Tentukan bobot dan bias untuk satu neuron yang menirukan gerbang NAND, lalu uji pada keempat kemungkinan masukan.',
    'Jelaskan kenapa perceptron tunggal tidak bisa mempelajari XOR, dan bagaimana lapisan tersembunyi menyelesaikannya.',
    'Jelaskan perbedaan mendasar antara sistem pakar dan JST dalam hal asal pengetahuan dan kemampuan menjelaskan. Sebutkan satu bidang yang lebih cocok untuk masing-masing.'
  ],
  kunci: [
    {
      petunjuk: 'Empat bagian neuron, dan hanya satu yang berubah saat belajar.',
      jawab: `| Biologis | Tiruan |
|---|---|
| Dendrit | masukan x |
| Badan sel | penjumlahan Σ wᵢxᵢ + b |
| Akson | keluaran sesudah fungsi aktivasi |
| **Sinapsis** | **bobot w** |

Yang berubah saat belajar adalah **sinapsis**, padanannya **bobot** (dan bias). Banyaknya neuron serta sambungannya tetap.

Kemiripan ini hanya ilham. Neuron sungguhan mengirim denyut dalam waktu, bukan satu angka, dan otak tidak diketahui belajar dengan backpropagation.`
    },
    {
      petunjuk: 'Jumlahkan masukan kali bobot, tambah bias, lalu lewatkan ke fungsi aktivasi.',
      jawab: `**keluaran = f(Σ wᵢxᵢ + b)**

- **Bobot** menentukan seberapa penting setiap masukan. Bobot besar berarti berpengaruh, bobot nol berarti diabaikan, dan bobot negatif berarti melemahkan.
- **Bias** menggeser ambangnya. Dengan bias −3, jumlah berbobotnya harus lebih dari 3 supaya neuronnya menyala.

Contoh: x = (2, 1), w = (0,5; −1), b = 0,2. Jumlahnya 1 − 1 + 0,2 = 0,2.

Tanpa bias, masukan yang semuanya nol selalu menghasilkan f(0), berapa pun bobotnya. Garis pemisahnya juga selalu melewati titik (0, 0).`
    },
    {
      petunjuk: 'Masukkan rumus lapisan pertama ke dalam rumus lapisan kedua, lalu kalikan.',
      jawab: `Lapisan pertama: h = W₁x + b₁

Lapisan kedua: y = W₂h + b₂

Masukkan h:

y = W₂(W₁x + b₁) + b₂ = **(W₂W₁)x + (W₂b₁ + b₂)**

W₂W₁ hanyalah satu matriks, dan W₂b₁ + b₂ hanyalah satu vektor. Jadi dua lapisan itu sama persis dengan **satu** lapisan. Lapisan ketiga dan seterusnya bernasib sama.

Dengan fungsi aktivasi, y = W₂ · f(W₁x + b₁) + b₂. Fungsi f berada di tengah dan tidak linear, sehingga kedua matriksnya tidak bisa digabung lagi. Itulah yang membuat lapisan tambahan ada gunanya.`
    },
    {
      petunjuk: 'NAND bernilai 0 hanya kalau keduanya 1. Pakai bobot negatif dan bias positif.',
      jawab: 'Ambil w = (−2, −2) dan b = 3, dengan aturan keluaran 1 kalau jumlahnya lebih dari 0.',
      bahasa: 'python',
      kode: `w1, w2, b = -2, -2, 3
for x1 in (0, 1):
    for x2 in (0, 1):
        z = w1 * x1 + w2 * x2 + b
        print(x1, x2, "jumlah", f"{z:>2}", "keluaran", int(z > 0), "seharusnya", 1 - (x1 & x2))`,
      keluaran: `0 0 jumlah  3 keluaran 1 seharusnya 1
0 1 jumlah  1 keluaran 1 seharusnya 1
1 0 jumlah  1 keluaran 1 seharusnya 1
1 1 jumlah -1 keluaran 0 seharusnya 0`,
      catatan: `Setiap masukan bernilai 1 mengurangi 2. Satu pengurangan masih menyisakan 1, dan dua pengurangan membuatnya −1.

Jawabannya tidak tunggal. (−1, −1) dengan b = 1,5 juga benar. Karena NAND bisa membentuk semua gerbang lain, jaringan neuron yang disusun dari ini bisa menghitung fungsi logika apa pun.`
    },
    {
      petunjuk: 'Gambar keempat titiknya. Bisakah satu garis lurus memisahkan yang 1 dari yang 0?',
      jawab: `Satu perceptron memisahkan masukan dengan **satu garis lurus**. Untuk XOR, titik (0,1) dan (1,0) bernilai 1, sedangkan (0,0) dan (1,1) bernilai 0. Keduanya duduk bersilangan, dan tidak ada garis lurus yang memisahkannya.

**Buktinya dengan pertidaksamaan** (keluaran 1 kalau w₁x₁ + w₂x₂ + b > 0):

- (0,0) → 0: b ≤ 0
- (0,1) → 1: w₂ + b > 0
- (1,0) → 1: w₁ + b > 0
- (1,1) → 0: w₁ + w₂ + b ≤ 0

Jumlahkan baris kedua dan ketiga: w₁ + w₂ + 2b > 0. Karena b ≤ 0, maka w₁ + w₂ + b juga > 0. Itu bertentangan dengan baris terakhir.`,
      bahasa: 'python',
      kode: `langkah = lambda z: int(z > 0)
for x1 in (0, 1):
    for x2 in (0, 1):
        h1 = langkah(x1 + x2 - 0.5)        # OR
        h2 = langkah(-x1 - x2 + 1.5)       # NAND
        print((x1, x2), "-> tersembunyi", (h1, h2), "-> XOR", langkah(h1 + h2 - 1.5))`,
      keluaran: `(0, 0) -> tersembunyi (0, 1) -> XOR 0
(0, 1) -> tersembunyi (1, 1) -> XOR 1
(1, 0) -> tersembunyi (1, 1) -> XOR 1
(1, 1) -> tersembunyi (1, 0) -> XOR 0`,
      catatan: 'Lapisan tersembunyi **memindahkan titiknya**. Pada koordinat baru (h1, h2), kedua titik yang bernilai 1 jatuh di tempat yang sama, yaitu (1, 1), dan satu garis sudah cukup.'
    },
    {
      petunjuk: 'Dari mana pengetahuannya datang, dan bisakah ia menjawab "kenapa"?',
      jawab: `| | Sistem pakar | JST |
|---|---|---|
| Asal pengetahuan | ditulis oleh pakar | dipelajari dari contoh |
| Yang dibutuhkan | pakar dan waktu wawancara | data yang banyak |
| Bisa menjelaskan | ya, lewat aturannya | sulit |
| Pengecualian | harus ditulis satu per satu | ikut terpelajari kalau ada di data |

**Lebih cocok untuk sistem pakar:** menentukan kelayakan bantuan menurut peraturan. Aturannya tertulis, dan setiap keputusan harus bisa dijelaskan.

**Lebih cocok untuk JST:** mengenali tulisan tangan. Tidak ada orang yang sanggup menulis aturan tentang bentuk angka 7, tetapi contohnya mudah dikumpulkan.`
    }
  ]
});

TOPICS.push({
  id: 'kb-algoritma-genetika',
  judul: 'Algoritma Genetika & Heuristik',
  kategori: 'kecerdasan-buatan',
  tag: ['algoritma genetika', 'heuristik', 'optimisasi', 'seleksi', 'crossover', 'mutasi'],
  ringkas: 'Meniru evolusi untuk mencari jawaban di ruang yang terlalu besar untuk disisir.',

  fungsi: `**Mencari solusi bagus untuk masalah yang terlalu besar untuk dicoba semua kemungkinannya.**

Terpakai di:

- **Penjadwalan** — jadwal kuliah, jadwal ujian, penugasan ruang
- **Optimasi rute** — pengiriman, kunjungan
- **Penataan** — tata letak pabrik, penempatan menara
- **Penyetelan parameter** — mencari kombinasi terbaik untuk model lain

Yang harus jujur diakui sejak awal: **algoritma genetika tidak menjamin solusi terbaik.**

Ia menjanjikan solusi **cukup baik** dalam waktu yang wajar. Untuk masalah yang ruang pencariannya 10 pangkat 50, itu jauh lebih berguna daripada jaminan optimal yang tidak akan pernah selesai dihitung.

Yang paling menentukan keberhasilannya bukan kodenya, melainkan **fungsi fitness** — dan itu yang paling sering dirancang asal-asalan.`,

  feynman: {
    inti: `Algoritma genetika seperti **peternak yang mengawinkan hewan terbaiknya** dari generasi ke generasi. Calon jawaban adalah individu, nilai jawabannya adalah kebugaran. Individu bugar lebih sering terpilih menjadi induk, keturunannya mencampur sifat kedua induk (crossover), dan sesekali muncul perubahan acak (mutasi).

Setiap operator punya tugas. Crossover **mencampur** sifat yang sudah ada, sedangkan mutasi **memunculkan** sifat yang belum ada. Kalau ada posisi gen yang tidak pernah tersentuh keduanya, sifat di posisi itu hanya bisa diwarisi apa adanya.

Algoritma ini berguna saat pilihan terlalu banyak untuk dicoba semua. Kalau pilihannya hanya puluhan, mencoba semuanya lebih cepat dan pasti benar.`,
    istilah: [
      { awam: 'calon jawaban', teknis: 'individu / kromosom' },
      { awam: 'nilai jawaban', teknis: 'fitness' },
      { awam: 'memilih induk sebanding kebugaran', teknis: 'roulette wheel selection' },
      { awam: 'mencampur sifat induk', teknis: 'crossover' },
      { awam: 'perubahan acak', teknis: 'mutasi' },
      { awam: 'mencoba semua kemungkinan', teknis: 'brute force' }
    ],
    uji: [
      'Kenapa mutasi inversi tidak pernah mengubah jumlah barang yang dibawa?',
      'Posisi gen mana yang tidak pernah ditukar oleh two-point crossover praktikum?',
      'Pada ruang pencarian berukuran 32, kenapa brute force lebih tepat daripada GA?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya algoritma genetika yang bekerja untuk masalah penjadwalan nyata, dan tahu pengaruh tiap parameternya.`,
    alat: [
      'Python 3',
      'Data jadwal atau masalah optimasi nyata'
    ],
    langkah: [
      { judul: 'Hitung dulu ruang pencariannya',
        isi: `Pakai kombinatorial dari Matematika Diskrit. Kalau hasilnya di bawah sejuta, **pakai brute force** — hasilnya pasti optimal dan kodenya lebih sederhana.

Algoritma genetika hanya masuk akal kalau ruangnya terlalu besar.

Langkah ini sering dilewatkan, dan orang memakai algoritma rumit untuk masalah yang bisa diselesaikan dengan perulangan biasa.` },
      { judul: 'Rancang fungsi fitness dengan hati-hati',
        isi: `Ini bagian yang paling menentukan. Fungsi fitness yang buruk membuat algoritma secanggih apa pun menemukan solusi yang salah.

Untuk penjadwalan: kurangi nilai untuk tiap bentrok, tiap ruang yang tidak muat, tiap dosen yang mengajar dua kelas bersamaan.

Uji fungsinya dulu **secara terpisah**: buat jadwal yang jelas buruk dan jelas bagus, dan pastikan nilainya sesuai.` },
      { judul: 'Pilih cara mewakili individu',
        isi: `Untuk penjadwalan, satu individu bisa berupa daftar: indeks ke-i adalah slot waktu untuk mata kuliah ke-i.

Bentuk yang sederhana membuat crossover dan mutasi mudah ditulis, dan itu lebih penting daripada bentuk yang paling "tepat".` },
      { judul: 'Terapkan seleksi, crossover, dan mutasi',
        isi: `- **seleksi turnamen** — ambil beberapa individu acak, pilih yang terbaik. Sederhana dan bekerja baik
- **crossover** — gabungkan dua induk pada satu atau dua titik potong
- **mutasi** — ubah beberapa gen secara acak

Simpan **individu terbaik** ke generasi berikutnya tanpa diubah. Ini disebut elitisme, dan mencegah solusi terbaikmu hilang karena mutasi.` },
      { judul: 'Uji pengaruh laju mutasi',
        isi: `Jalankan dengan laju mutasi 0, 0.01, 0.05, dan 0.3, masing-masing beberapa kali.

- **nol** → populasi cepat seragam dan berhenti membaik
- **terlalu tinggi** → menjadi pencarian acak, tidak pernah stabil

Plot fitness terbaik terhadap generasi untuk keempatnya. Bentuk grafiknya menjelaskan lebih baik daripada angka akhir saja.` },
      { judul: 'Ukur keragaman populasi',
        isi: `Hitung berapa individu yang **berbeda** di tiap generasi.

Kalau angkanya turun cepat mendekati satu, populasimu **kehilangan keragaman** dan terjebak di optimum lokal.

Ini pemeriksaan yang jauh lebih informatif daripada hanya melihat fitness terbaik.` },
      { judul: 'Bandingkan dengan pembanding sederhana',
        isi: `Jalankan juga: solusi acak murni, dan algoritma serakah sederhana.

Kalau algoritma genetikamu tidak mengalahkan keduanya, ada yang salah — biasanya fungsi fitness-nya.

Pembanding sederhana ini wajib ada. Tanpanya, kamu tidak tahu apakah hasilmu benar-benar bagus.` }
    ],
    cek: [
      'Fungsi fitness-mu memberi nilai lebih tinggi untuk jadwal yang memang lebih baik',
      'Algoritma genetikamu mengalahkan solusi acak dan algoritma serakah',
      'Grafikmu menunjukkan pengaruh laju mutasi terhadap kecepatan perbaikan'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
Slide membuka topik ini dari **Search and Optimization Problem** — dan itu titik sambung langsung dengan yang kamu pelajari di Matematika Diskrit.

**Persoalannya**

Banyak persoalan nyata punya **ruang pencarian yang terlalu besar** untuk disisir seluruhnya. Menyusun jadwal kuliah, menentukan rute pengiriman, menata tata letak pabrik — semuanya punya jumlah kemungkinan yang tumbuh faktorial atau eksponensial.

Brute force **pasti menemukan jawaban terbaik**, tetapi tidak akan pernah selesai. Kamu butuh cara lain.

**Heuristik**

**Heuristik** adalah aturan praktis untuk **menebak arah yang menjanjikan**, tanpa jaminan menemukan jawaban terbaik.

Pertukarannya jelas: kamu **menyerah pada jaminan optimal**, dan sebagai gantinya mendapat jawaban yang **cukup baik dalam waktu yang masuk akal**.

Untuk banyak persoalan nyata, itu pertukaran yang tepat. Rute pengiriman yang 3 persen lebih panjang tetapi dihitung dalam sedetik jauh lebih berguna daripada rute sempurna yang butuh seribu tahun.

**Algoritma Genetika**

Algoritma genetika adalah heuristik yang meniru **evolusi biologis**. Gagasannya: alih-alih mencari satu jawaban, **pelihara sekumpulan calon jawaban** lalu biarkan yang bagus **berkembang biak**.

Istilahnya diambil langsung dari biologi:

- **Individu / Kromosom** — satu calon jawaban
- **Gen** — satu bagian dari jawaban itu
- **Populasi** — kumpulan calon jawaban
- **Fitness** — seberapa bagus sebuah calon
- **Generasi** — satu putaran proses

**Empat langkahnya**

- **Inisialisasi** — buat populasi awal secara acak
- **Seleksi** — pilih individu yang akan berkembang biak, condong ke yang fitness-nya tinggi
- **Crossover** (persilangan) — gabungkan dua induk menjadi keturunan
- **Mutasi** — ubah sedikit bagian secara acak

Lalu ulangi sampai cukup baik atau sampai batas generasi tercapai.

**Peran masing-masing langkah**

Ini yang paling penting dipahami, karena tiap langkah menyelesaikan masalah yang berbeda:

- **Seleksi** mengarahkan pencarian ke wilayah yang menjanjikan. Tanpanya, prosesnya cuma pencarian acak.
- **Crossover** menggabungkan **bagian bagus dari dua jawaban berbeda**. Inilah yang membuat algoritma genetika lebih dari sekadar mencoba-coba.
- **Mutasi** menjaga **keragaman**. Tanpanya, populasi cepat menjadi seragam dan pencarian **macet di optimum lokal**.

**Optimum lokal**

Inilah persoalan utama semua metode pencarian heuristik. Bayangkan mencari puncak tertinggi dalam kabut: kamu terus mendaki, sampai di puncak sebuah bukit, dan **setiap arah menurun**. Kamu berhenti — padahal ada gunung yang jauh lebih tinggi di seberang lembah.

Mutasi adalah cara **melompat keluar** dari bukit itu. Karena itu kadar mutasi punya pertukaran sendiri:

- **Terlalu kecil** → macet di optimum lokal
- **Terlalu besar** → berubah jadi pencarian acak, dan kemajuan yang sudah dicapai ikut rusak

**Kapan dipakai**

Algoritma genetika cocok ketika:

- Ruang pencarian **sangat besar**
- Tidak ada rumus langsung untuk jawaban terbaiknya
- Fitness **mudah dihitung**, meski jawabannya sulit dicari
- Jawaban **cukup baik** sudah memadai

Ia **tidak cocok** kalau ada algoritma pasti yang sudah efisien. Memakai algoritma genetika untuk mengurutkan angka adalah kesalahan — sudah ada quicksort.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Tiga langkah, tiga peran BERBEDA\n\n# SELEKSI  -> mengarahkan ke wilayah menjanjikan\n#   tanpa ini: cuma pencarian acak\n\n# CROSSOVER -> menggabungkan bagian bagus dua induk\n#   induk A: [1,1,0,0,0,0]  bagus di depan\n#   induk B: [0,0,0,0,1,1]  bagus di belakang\n#   anak   : [1,1,0,0,1,1]  bagus di DUA-DUANYA\n\n# MUTASI   -> menjaga keragaman\n#   tanpa ini: populasi seragam, macet di optimum lokal',
      penjelasan: `
Contoh crossover di atas menunjukkan **kenapa algoritma genetika bukan sekadar mencoba-coba secara acak**.

Perhatikan bahwa anaknya **lebih baik daripada kedua induknya**. Induk A punya bagian depan yang bagus, induk B punya bagian belakang yang bagus, dan crossover menggabungkan keduanya. Tidak ada satu pun individu yang perlu "beruntung" menemukan seluruh jawaban sekaligus.

Inilah yang disebut **building block hypothesis**: jawaban bagus tersusun dari potongan-potongan bagus, dan crossover memungkinkan potongan itu **berpindah antar-individu**.

Sekarang perhatikan apa yang terjadi kalau **salah satu langkah dihilangkan**:

- **Tanpa seleksi** — semua individu punya peluang sama berkembang biak, sehingga tidak ada tekanan ke arah yang lebih baik. Yang tersisa cuma pencarian acak dengan langkah tambahan yang sia-sia.
- **Tanpa crossover** — tiap individu berevolusi sendiri-sendiri lewat mutasi saja. Metodenya masih bekerja, tetapi jauh lebih lambat karena potongan bagus tidak bisa digabungkan.
- **Tanpa mutasi** — inilah yang paling berbahaya. Seleksi terus-menerus mempersempit populasi, dan setelah beberapa generasi **semua individu menjadi kembar**. Crossover antara dua individu identik menghasilkan individu yang identik pula. Pencarian **berhenti total**, dan tidak ada yang memberitahumu.

Gejala yang terakhir itu khas: nilai fitness terbaik **membeku di angka yang sama** selama ratusan generasi, tanpa pesan kesalahan apa pun.

Karena itu keragaman populasi layak dipantau, bukan cuma nilai fitness-nya. Kalau seluruh populasi sudah seragam, menambah generasi tidak akan mengubah apa pun.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Algoritma Genetika: menyusun jadwal ujian
# Ruang pencarian terlalu besar untuk brute force
# ============================================
import random

random.seed(42)

# ---------- Persoalan ----------
# 8 mata kuliah dijadwalkan ke 4 slot waktu.
# Beberapa pasangan TIDAK BOLEH bentrok karena
# diambil mahasiswa yang sama.
MATKUL = ["Alpro", "Strukdat", "Basdat", "Orkom", "Jarkom",
          "KB", "Pemweb", "RPL", "SO", "Matdis", "IMK", "SPK"]
SLOT = 3            # sengaja SEDIKIT, supaya persoalannya sulit

# Bentroknya padat: ini persoalan pewarnaan graf dengan 3 warna
BENTROK = [
    ("Alpro", "Strukdat"), ("Alpro", "Matdis"),   ("Alpro", "Orkom"),
    ("Strukdat", "Basdat"), ("Strukdat", "KB"),   ("Strukdat", "Matdis"),
    ("Basdat", "Pemweb"),  ("Basdat", "SPK"),     ("Basdat", "RPL"),
    ("Orkom", "Jarkom"),   ("Orkom", "SO"),       ("Orkom", "Matdis"),
    ("Jarkom", "KB"),      ("Jarkom", "SO"),
    ("KB", "Pemweb"),      ("KB", "SPK"),
    ("Pemweb", "RPL"),     ("Pemweb", "IMK"),
    ("RPL", "IMK"),        ("RPL", "SPK"),
    ("SO", "Matdis"),      ("IMK", "SPK"),
]

print("ruang pencarian = " + str(SLOT) + "^" + str(len(MATKUL)) +
      " = " + format(SLOT ** len(MATKUL), ",") + " kemungkinan")
print("")


# ---------- Fitness: makin sedikit bentrok, makin bagus ----------
def fitness(individu):
    """individu = daftar slot untuk tiap matkul."""
    jadwal = dict(zip(MATKUL, individu))
    bentrok = sum(1 for a, b in BENTROK if jadwal[a] == jadwal[b])
    return len(BENTROK) - bentrok        # maksimal = 8


# ---------- Empat langkah algoritma genetika ----------
def individu_acak():
    return [random.randrange(SLOT) for _ in MATKUL]

def seleksi(populasi, k=3):
    """Turnamen: ambil k acak, menangkan yang terbaik."""
    peserta = random.sample(populasi, k)
    return max(peserta, key=fitness)

def crossover(a, b):
    """Gabungkan bagian depan A dengan bagian belakang B."""
    titik = random.randrange(1, len(a))
    return a[:titik] + b[titik:]

def mutasi(ind, kadar):
    return [random.randrange(SLOT) if random.random() < kadar else g
            for g in ind]


def jalankan(kadar_mutasi, generasi=100, ukuran=30, diam=False):
    populasi = [individu_acak() for _ in range(ukuran)]
    riwayat = []

    for g in range(generasi):
        populasi.sort(key=fitness, reverse=True)
        terbaik = fitness(populasi[0])
        keragaman = len({tuple(i) for i in populasi})
        riwayat.append((g, terbaik, keragaman))

        if not diam and g in (0, 10, 30, 60, 99):
            print("    gen " + str(g).rjust(3) +
                  "   fitness terbaik " + str(terbaik) + "/" + str(len(BENTROK)) +
                  "   individu unik " + str(keragaman).rjust(2) +
                  "/" + str(ukuran))

        if terbaik == len(BENTROK):
            if not diam:
                print("    gen " + str(g).rjust(3) +
                      "   SEMPURNA, tidak ada bentrok")
            break

        # elitisme: 2 terbaik lolos langsung
        baru = populasi[:2]
        while len(baru) < ukuran:
            anak = crossover(seleksi(populasi), seleksi(populasi))
            baru.append(mutasi(anak, kadar_mutasi))
        populasi = baru

    populasi.sort(key=fitness, reverse=True)
    return populasi[0], riwayat


print("--- kadar mutasi 0.10 (seimbang) ---")
terbaik, _ = jalankan(0.10)
jadwal = dict(zip(MATKUL, terbaik))
print("")
print("  jadwal yang ditemukan:")
for slot in range(SLOT):
    isi = [m for m in MATKUL if jadwal[m] == slot]
    print("    slot " + str(slot) + ": " + ", ".join(isi))


# ============================================
# Kenapa mutasi diperlukan: bukti
# ============================================
print("")
print("--- pengaruh kadar mutasi ---")
print("  kadar   fitness akhir   individu unik di akhir")
for kadar in [0.0, 0.02, 0.10, 0.60]:
    hasil = []
    for percobaan in range(20):
        random.seed(percobaan)
        terbaik, riwayat = jalankan(kadar, diam=True)
        hasil.append((fitness(terbaik), riwayat[-1][2]))
    rata_fit = sum(h[0] for h in hasil) / len(hasil)
    rata_unik = sum(h[1] for h in hasil) / len(hasil)
    catatan = ""
    if kadar == 0.0:
        catatan = "  <- macet: populasi jadi kembar"
    if kadar == 0.60:
        catatan = "  <- jadi pencarian acak"
    print("  " + format(kadar, ".2f") +
          format(rata_fit, "14.2f") +
          format(rata_unik, "22.1f") + catatan)

print("")
print("  Tanpa mutasi, seleksi terus mempersempit populasi")
print("  sampai semua individu identik. Crossover antara dua")
print("  individu yang sama menghasilkan yang sama pula --")
print("  pencarian BERHENTI tanpa pesan apa pun.")`
  },

  output: `ruang pencarian = 3^12 = 531,441 kemungkinan

--- kadar mutasi 0.10 (seimbang) ---
    gen   0   fitness terbaik 18/22   individu unik 30/30
    gen  10   fitness terbaik 22/22   individu unik 20/30
    gen  10   SEMPURNA, tidak ada bentrok

  jadwal yang ditemukan:
    slot 0: Strukdat, Orkom, RPL
    slot 1: Jarkom, Pemweb, Matdis, SPK
    slot 2: Alpro, Basdat, KB, SO, IMK

--- pengaruh kadar mutasi ---
  kadar   fitness akhir   individu unik di akhir
  0.00         20.90                   2.5  <- macet: populasi jadi kembar
  0.02         21.75                   8.8
  0.10         21.90                  21.2
  0.60         21.15                  29.9  <- jadi pencarian acak

  Tanpa mutasi, seleksi terus mempersempit populasi
  sampai semua individu identik. Crossover antara dua
  individu yang sama menghasilkan yang sama pula --
  pencarian BERHENTI tanpa pesan apa pun.`,

  proyek: [
    {
      nama: 'Algoritma genetika knapsack (Praktikum KB Pertemuan 10)',
      isi: `Soalnya: lima barang dengan keuntungan dan ukuran, kapasitas 15. Kombinasinya hanya 2⁵ = 32, jadi bisa disisir semua. Hasilnya: 22 kombinasi muat, dan optimumnya **125** (Barang2, Barang4, Barang5, ukuran 14).

Operatornya ditentukan oleh soal (roulette wheel, two-point crossover, mutasi inversi). Diuji untuk catatan ini dengan memanggil fungsi asli praktikum, berapa persen gen di setiap posisi ditukar oleh crossover atau dipindah oleh inversi:

| Gen ke- | Crossover | Inversi |
|---|---|---|
| 1 | 0% | 18,7% |
| 2 | 33,3% | 28,9% |
| 3 | 55,3% | 33,2% |
| 4 | 61,1% | 26,8% |
| 5 | 0% | 0% |

Gen terakhir (Barang5) tidak pernah diubah oleh operator mana pun, karena batas acak di kedua fungsi berhenti sebelum indeks terakhir. Inversi juga hanya memindahkan bit, sehingga jumlah barang tidak pernah berubah karena mutasi. Mutasi inversi memang dirancang untuk urutan (misalnya TSP), bukan untuk kromosom biner.

Dari 1.000 run (50 generasi, populasi 20), GA asli menemukan 125 pada **779** run. Dengan mutasi bit-flip, hasilnya **974** run. Ada catatan yang lebih jujur lagi: 20 individu acak dari 32 kemungkinan sudah memuat optimum di sekitar 47% populasi awal. Untuk soal sekecil ini, GA lebih banyak menunjukkan cara kerjanya daripada kegunaannya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menghilangkan mutasi karena dianggap merusak jawaban yang sudah bagus.',
      kenapa: 'Seleksi terus mempersempit populasi, dan tanpa mutasi seluruh individu menjadi identik setelah beberapa generasi. Crossover antara dua individu yang sama menghasilkan yang sama pula, sehingga pencarian berhenti total. Gejalanya khas dan diam: fitness terbaik membeku di angka yang sama selama ratusan generasi tanpa pesan apa pun.',
      benar: 'Pertahankan kadar mutasi kecil, biasanya di bawah sepuluh persen, dan pantau keragaman populasi bukan cuma nilai fitness-nya.'
    },
    {
      salah: 'Menaikkan kadar mutasi tinggi supaya pencariannya lebih menjelajah.',
      kenapa: 'Mutasi yang terlalu besar merusak kemajuan yang sudah dicapai, sehingga prosesnya berubah menjadi pencarian acak dengan langkah tambahan yang sia-sia. Percobaan pada contoh kode menunjukkan kadar 0,60 menghasilkan populasi yang seluruhnya unik tetapi fitness-nya justru tidak lebih baik.',
      benar: 'Perlakukan kadar mutasi sebagai pertukaran antara menjelajah dan memanfaatkan. Mulai dari nilai kecil, naikkan hanya kalau terbukti macet.'
    },
    {
      salah: 'Memakai algoritma genetika untuk persoalan yang sudah punya algoritma pasti dan efisien.',
      kenapa: 'Algoritma genetika tidak menjamin jawaban terbaik dan butuh banyak putaran, sehingga memakainya untuk mengurutkan angka atau mencari nilai terbesar hanya menghasilkan jawaban yang lebih buruk dalam waktu yang lebih lama.',
      benar: 'Pakai hanya kalau ruang pencarian sangat besar, tidak ada rumus langsung, dan jawaban cukup baik sudah memadai.'
    },
    {
      salah: 'Mengira algoritma genetika pasti menemukan jawaban terbaik kalau dijalankan cukup lama.',
      kenapa: 'Ia heuristik, bukan metode pasti. Ia bisa macet di optimum lokal dan berhenti di jawaban yang bukan terbaik, tanpa cara mengetahui bahwa masih ada yang lebih baik. Menjalankannya lebih lama tidak mengubah hal itu kalau keragamannya sudah habis.',
      benar: 'Perlakukan hasilnya sebagai jawaban yang cukup baik. Kalau perlu keyakinan lebih, jalankan beberapa kali dengan benih acak berbeda dan bandingkan hasilnya.'
    }
  ],

  analogi: `Bayangkan kamu mencari puncak tertinggi di daerah berbukit, **dalam kabut tebal**. Kamu hanya bisa merasakan kemiringan tanah di bawah kakimu.

Cara paling sederhana: **terus mendaki**. Kamu akan sampai di suatu puncak — tetapi kalau kabutnya tidak pernah hilang, kamu **tidak akan pernah tahu** apakah ada gunung yang lebih tinggi di seberang lembah. Itulah **optimum lokal**.

**Algoritma genetika** adalah menyebar **tiga puluh pendaki sekaligus** di titik-titik acak.

- **Seleksi** — yang berada di tempat tinggi diberi kesempatan mengirim lebih banyak keturunan. Yang di lembah perlahan tersingkir.
- **Crossover** — dua pendaki bertukar kabar. Yang satu tahu arah timur bagus, yang lain tahu arah utara bagus. Keturunannya berangkat ke **timur laut** — tempat yang tidak dikenal keduanya, tetapi menggabungkan pengetahuan mereka.
- **Mutasi** — sesekali ada pendaki yang **berbelok sembarangan**. Sebagian besar tersesat. Tetapi sesekali, satu di antaranya menyeberangi lembah dan menemukan gunung yang lebih tinggi.

Sekarang **kenapa mutasi tidak boleh dihilangkan**. Tanpa pembelokan acak, seleksi terus memusatkan semua pendaki ke bukit yang sama. Setelah beberapa generasi, **mereka semua berdiri di titik yang sama persis**.

Dan pada saat itu, bertukar kabar jadi percuma — semua orang tahu hal yang sama. **Pencarian berhenti**, dan tidak ada seorang pun yang menyadarinya, karena mereka memang sedang berdiri di puncak. Puncak yang salah.

Tetapi **kalau semua orang berbelok sembarangan setiap saat**, tidak ada yang pernah sempat mendaki. Kelompok itu cuma berkeliaran acak di seluruh daerah. Itulah kadar mutasi yang terlalu tinggi.

Yang dicari adalah **sedikit orang yang berani menyimpang**, di tengah kelompok yang sebagian besar tekun mendaki.`,

  latihan: [
    'Jelaskan apa itu heuristik, dan pertukaran apa yang kamu terima ketika memakainya alih-alih brute force.',
    'Sebutkan empat langkah algoritma genetika, dan jelaskan masalah berbeda apa yang diselesaikan oleh seleksi, crossover, dan mutasi.',
    'Jelaskan apa itu optimum lokal dengan gambaran pendaki di kabut, lalu jelaskan bagaimana mutasi membantu keluar darinya.',
    'Jalankan percobaan dengan kadar mutasi nol, lalu catat nilai fitness terbaik dan jumlah individu unik di generasi terakhir. Jelaskan apa yang terjadi.',
    'Rancang fungsi fitness untuk persoalan menyusun kelompok tugas berisi 20 mahasiswa ke dalam 5 kelompok, dengan syarat kemampuan tiap kelompok merata.',
    'Sebutkan dua persoalan yang cocok diselesaikan algoritma genetika dan dua yang tidak cocok, beserta alasannya masing-masing.'
  ],
  kunci: [
    {
      petunjuk: 'Heuristik adalah tebakan yang masuk akal. Apa yang tidak lagi dijamin?',
      jawab: `**Heuristik** adalah aturan praktis untuk menebak arah yang menjanjikan.

Yang kamu **lepaskan**: jaminan bahwa jawabannya yang terbaik. Biasanya kamu juga tidak tahu seberapa jauh dari yang terbaik.

Yang kamu **dapatkan**: jawaban yang cukup baik dalam waktu yang masuk akal.

Contoh: mengunjungi 15 kota. Brute force memeriksa 14!/2 = 43,6 miliar rute. Aturan "selalu pergi ke kota terdekat yang belum dikunjungi" hanya butuh sekitar seratus perbandingan jarak, dan rutenya biasanya masih lumayan.

Kalau masalahnya kecil, jangan memakai heuristik. Brute force yang selesai dalam sedetik lebih baik, karena jawabannya pasti.`
    },
    {
      petunjuk: 'Seleksi memilih, crossover menggabung, mutasi menambah hal baru. Apa jadinya kalau salah satunya tidak ada?',
      jawab: `Langkahnya: **inisialisasi, seleksi, crossover, mutasi**, lalu ulangi tiga yang terakhir.

| Langkah | Masalah yang diselesaikan | Kalau dihilangkan |
|---|---|---|
| Seleksi | memberi arah | pencariannya menjadi acak |
| Crossover | menggabungkan bagian baik dari dua induk | setiap individu harus menemukan semuanya sendiri |
| Mutasi | memunculkan gen yang tidak dimiliki siapa pun | populasinya menjadi seragam dan macet |

Seleksi **mengurangi** keragaman, sedangkan mutasi **menambahnya**. Keduanya harus seimbang.`
    },
    {
      petunjuk: 'Bayangkan kamu naik gunung di dalam kabut dan hanya bisa merasakan kemiringan di bawah kaki.',
      jawab: `Pendaki di kabut selalu melangkah ke arah yang menanjak. Suatu saat semua arah menurun, dan ia mengira sudah sampai di puncak. Bisa jadi itu hanya **bukit kecil**, sedangkan puncak sebenarnya ada di seberang lembah. Bukit kecil itulah **optimum lokal**.

Untuk keluar, ia harus mau **turun dulu**. Cara yang hanya menerima perbaikan tidak akan pernah melakukannya.

**Mutasi** memindahkan sebagian individu ke tempat acak, termasuk yang lebih buruk. Sebagian besar mendarat di lembah dan hilang di seleksi berikutnya. Sesekali ada yang mendarat di lereng gunung yang benar, lalu keturunannya naik dari sana.`
    },
    {
      petunjuk: 'Hitung individu yang unik di setiap generasi. Tanpa mutasi, dari mana gen baru bisa datang?',
      bahasa: 'python',
      kode: `import random

TEPI = [(0, 1), (0, 9), (0, 3), (1, 2), (1, 5), (1, 9), (2, 6), (2, 11), (2, 7), (3, 4), (3, 8), (3, 9),
        (4, 5), (4, 8), (5, 6), (5, 11), (6, 7), (6, 10), (7, 10), (7, 11), (8, 9), (10, 11)]
fitness = lambda ind: sum(ind[a] != ind[b] for a, b in TEPI)

def jalankan(kadar, benih):
    r = random.Random(benih)
    pop = [[r.randrange(3) for _ in range(12)] for _ in range(30)]
    unik_awal = len({tuple(i) for i in pop})
    for _ in range(100):
        pop.sort(key=fitness, reverse=True)
        baru = pop[:2]
        while len(baru) < 30:
            a, b = (max(r.sample(pop, 3), key=fitness) for _ in range(2))
            t = r.randrange(1, 12)
            baru.append([r.randrange(3) if r.random() < kadar else g for g in a[:t] + b[t:]])
        pop = baru
    return max(map(fitness, pop)), unik_awal, len({tuple(i) for i in pop})

for kadar in (0.0, 0.10):
    hasil = [jalankan(kadar, b) for b in range(20)]
    print(f"mutasi {kadar:.2f}: fitness terbaik rata-rata {sum(h[0] for h in hasil) / 20:.1f} dari {len(TEPI)},",
          f"individu unik {hasil[0][1]} -> rata-rata {sum(h[2] for h in hasil) / 20:.1f}")`,
      keluaran: `mutasi 0.00: fitness terbaik rata-rata 20.9 dari 22, individu unik 30 -> rata-rata 1.1
mutasi 0.10: fitness terbaik rata-rata 21.9 dari 22, individu unik 30 -> rata-rata 17.6`,
      catatan: `Tanpa mutasi, 30 individu yang berbeda berakhir menjadi **hampir satu individu yang disalin 30 kali**. Setelah itu crossover tidak ada gunanya, karena menggabungkan dua hal yang sama menghasilkan hal yang sama.

Ini disebut **konvergensi dini**. Fitness-nya berhenti di nilai apa pun yang kebetulan dicapai saat keragamannya habis.`
    },
    {
      petunjuk: 'Ukur ketimpangan antar-kelompok, lalu jadikan negatif supaya makin merata makin tinggi.',
      jawab: `Simpan jawabannya sebagai **urutan** 20 mahasiswa. Empat yang pertama menjadi kelompok 1, empat berikutnya kelompok 2, dan seterusnya. Dengan begitu ukuran kelompok pasti selalu benar.

**fitness = −(rata-rata kelompok tertinggi − rata-rata kelompok terendah)**`,
      bahasa: 'python',
      kode: `import random

random.seed(4)
nilai = [random.randint(55, 95) for _ in range(20)]
rata = lambda urut: [sum(nilai[m] for m in urut[i:i + 4]) / 4 for i in range(0, 20, 4)]
fitness = lambda urut: min(rata(urut)) - max(rata(urut))

urut = list(range(20))
print("awal :", rata(urut), "fitness", fitness(urut))
for _ in range(3_000):                       # mutasi tukar, simpan kalau tidak lebih buruk
    i, j = random.sample(range(20), 2)
    baru = urut[:]
    baru[i], baru[j] = baru[j], baru[i]
    if fitness(baru) >= fitness(urut):
        urut = baru
print("akhir:", rata(urut), "fitness", fitness(urut))`,
      keluaran: `awal : [71.25, 67.0, 74.75, 76.0, 69.25] fitness -9.0
akhir: [71.75, 71.75, 71.75, 71.5, 71.5] fitness -0.25`,
      catatan: `Mutasinya harus berupa **tukar posisi**, bukan mengganti nomor secara acak. Kalau diganti acak, satu mahasiswa bisa masuk dua kelompok.

Syarat lain bisa ditambahkan sebagai pengurang, misalnya −5 untuk setiap kelompok yang tidak punya anggota yang bisa memprogram.`
    },
    {
      petunjuk: 'Tanyakan: apakah ada cara pasti yang cepat? Apakah mudah menilai sebuah jawaban?',
      jawab: `**Cocok:**

- **Menyusun jadwal kuliah.** Kemungkinannya sangat banyak, tetapi menghitung bentroknya mudah.
- **Mencari bentuk antena atau sayap.** Tidak ada rumus langsungnya, tetapi setiap bentuk bisa disimulasikan dan dinilai.

**Tidak cocok:**

- **Mengurutkan daftar angka.** Sudah ada cara pasti yang cepat.
- **Menebak kata sandi.** Penilaiannya hanya "benar" atau "salah". Tidak ada petunjuk "hampir benar" yang bisa diikuti, sehingga evolusinya sama saja dengan menebak acak.

Syarat utamanya dua: tidak ada cara pasti yang cepat, **dan** jawaban yang lebih baik bisa dikenali sedikit demi sedikit.`
    }
  ]
});

TOPICS.push({
  id: 'kb-nlp-llm',
  judul: 'NLP & Large Language Model',
  kategori: 'kecerdasan-buatan',
  tag: ['NLP', 'LLM', 'tokenisasi', 'stemming', 'embedding', 'transformer', 'halusinasi'],
  ringkas: 'Bagaimana komputer mengolah bahasa manusia — dan apa yang sebenarnya dilakukan model bahasa besar.',

  fungsi: `**Mengolah bahasa manusia dengan komputer, dan memakai model bahasa besar secara bertanggung jawab.**

Terpakai di:

- **Analisis teks** — mengelompokkan keluhan, menilai sentimen ulasan
- **Pencarian** — mencocokkan makna, bukan sekadar kata
- **Chatbot dan asisten**
- **Membantu tugas kuliah** — dengan cara yang jujur dan disebutkan
- **Data Mining** — pembersihan teks sebelum analisis

Yang paling perlu dipahami tentang model bahasa besar: **ia meramalkan kata berikutnya, bukan mencari kebenaran.**

Karena itu ia bisa menghasilkan kalimat yang meyakinkan dan **sepenuhnya salah** — termasuk nama pustaka yang tidak ada, kutipan yang tidak pernah ditulis, dan angka yang dikarang.

Kaidah praktisnya: **pakai untuk menyusun dan menjelaskan, verifikasi untuk fakta.**`,

  feynman: {
    inti: `Komputer membaca teks sebagai **deretan huruf**, bukan makna. Bagi komputer, "benjolan leher" dan "benjolan di leher" adalah dua deretan yang berbeda, walaupun manusia langsung tahu maksudnya sama.

NLP klasik mendekati makna lewat **bentuk**: memotong kata, menyamakan huruf besar-kecil, membandingkan potongan huruf. Cara ini menangkap variasi penulisan, tetapi buta terhadap sinonim yang bentuknya berbeda, misalnya "getah bening" dan "benjolan leher".

LLM dan embedding melangkah lebih jauh dengan memetakan kata ke **posisi makna**. Kata yang dipakai dalam konteks serupa diletakkan berdekatan, meskipun hurufnya tidak mirip.`,
    istilah: [
      { awam: 'memotong teks', teknis: 'tokenisasi' },
      { awam: 'potongan tiga huruf', teknis: 'character trigram' },
      { awam: 'ukuran irisan dibanding gabungan', teknis: 'Jaccard similarity' },
      { awam: 'posisi makna', teknis: 'embedding' },
      { awam: 'kata berbeda, makna sama', teknis: 'sinonim' }
    ],
    uji: [
      'Kenapa kemiripan trigram bisa menemukan "benjolan leher" dan "benjolan di leher" sebagai pasangan?',
      'Kenapa cara yang sama gagal menghubungkan "getah bening" dengan "benjolan leher"?',
      'Bagaimana embedding membantu sistem pakar menerima keluhan dalam teks bebas?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa memproses teks Indonesia dengan langkah baku, dan memakai model bahasa besar dengan verifikasi yang memadai.`,
    alat: [
      'Python 3',
      'Pustaka Sastrawi untuk teks Indonesia',
      'scikit-learn'
    ],
    langkah: [
      { judul: 'Kerjakan pra-pemrosesan berurutan',
        isi: `Urutan bakunya:

- ubah ke huruf kecil
- buang tanda baca dan angka kalau tidak relevan
- pecah jadi kata
- buang kata henti seperti "yang", "di", "dan"
- ubah ke kata dasar

Untuk bahasa Indonesia, pakai **Sastrawi**: \`pip install Sastrawi\`.` },
      { judul: 'Periksa hasil stemming-nya',
        isi: `Stemmer bahasa Indonesia harus menangani **peluluhan**: "menyediakan" berasal dari "sedia", bukan "edia".

Uji dengan kata berawalan meny-, meng-, mem-, dan men-. Kalau hasilnya aneh, jangan dipakai begitu saja.

Selalu periksa keluaran pra-pemrosesan sebelum melanjutkan — kesalahan di sini merambat ke semua langkah berikutnya.` },
      { judul: 'Ubah teks jadi angka',
        isi: `- **Bag of Words** — menghitung kemunculan kata
- **TF-IDF** — memberi bobot lebih pada kata yang **khas**, bukan yang sering

TF-IDF hampir selalu lebih baik untuk klasifikasi, karena kata yang muncul di semua dokumen tidak membedakan apa pun.

Di scikit-learn: \`TfidfVectorizer\`.` },
      { judul: 'Buat satu pengklasifikasi nyata',
        isi: `Kumpulkan ulasan atau keluhan berbahasa Indonesia, beri label positif atau negatif, lalu latih model sederhana seperti Naive Bayes.

Uji dengan data yang **tidak** dipakai melatih, dan lihat kalimat mana yang salah dikelompokkan.

Kalimat bernada sindiran hampir selalu gagal — dan itu batas nyata dari metode ini.` },
      { judul: 'Uji halusinasi model bahasa besar',
        isi: `Minta model bahasa besar menyebutkan lima pustaka Python untuk tugas tertentu, lengkap dengan cara pemasangannya.

Lalu **periksa satu per satu** di PyPI.

Sering kali ada yang tidak pernah ada. Melakukan ini sekali membuatmu tidak akan pernah lagi menyalin nama pustaka tanpa memeriksanya.` },
      { judul: 'Tetapkan aturan pemakaianmu sendiri',
        isi: `Tulis di catatanmu apa yang boleh dan tidak:

- **boleh** — menjelaskan konsep, menyusun kerangka, memperbaiki tata bahasa, membuat data uji
- **verifikasi dulu** — kode, nama pustaka, rumus, angka
- **jangan** — menyalin sebagai tugas tanpa memahami, mengarang sumber

Dan **sebutkan** kalau kamu memakainya. Menyebutkan bukan kelemahan; tidak menyebutkan yang jadi masalah.` }
    ],
    cek: [
      'Stemmer-mu menghasilkan "sedia" dari "menyediakan", bukan "edia"',
      'Pengklasifikasimu diuji dengan data yang tidak dipakai melatih',
      'Kamu sudah menemukan sendiri sedikitnya satu nama pustaka yang dikarang model bahasa besar'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
Slide **KB 7** membahas NLP dan slide **KB 8** membahas LLM. Keduanya digabung di sini karena LLM adalah kelanjutan langsung dari NLP.

**Apa itu NLP**

**Natural Language Processing** adalah bidang yang membuat komputer bisa **memahami, mengolah, dan menghasilkan bahasa manusia**.

Slide menyebut **NLP is everywhere**, dengan contoh yang kamu pakai sehari-hari: **penerjemah**, **klasifikasi berita**, **deteksi spam**, dan mesin pencari.

**Kenapa bahasa manusia sulit bagi komputer**

Ini akar seluruh kesulitannya:

- **Ambiguitas** — *"Saya melihat orang dengan teropong"*. Siapa yang memegang teropong?
- **Konteks** — arti *"bisa"* berbeda pada *"ular bisa"* dan *"saya bisa"*
- **Sinonim dan variasi** — *"mobil"*, *"kendaraan"*, *"mobilku"* saling berkaitan
- **Bahasa terus berubah** — kata baru muncul, arti kata bergeser

Bandingkan dengan bahasa pemrograman yang **dirancang tanpa ambiguitas**. Kompiler bisa menolak kode yang menyimpang satu karakter; NLP harus menerima bahasa yang berantakan sekalipun.

**Tahap pengolahan NLP klasik**

- **Tokenisasi** — memecah teks menjadi satuan kata
- **Case folding** — menyeragamkan huruf besar-kecil
- **Stopword removal** — membuang kata yang terlalu umum seperti *"yang"*, *"di"*, *"dan"*
- **Stemming / Lemmatisasi** — mengembalikan kata ke bentuk dasarnya
- **POS tagging** — menandai jenis kata
- **Representasi vektor** — mengubah kata menjadi angka

Tahap terakhir wajib, karena **komputer tidak bisa menghitung dengan kata**. Ini gagasan yang sama dengan representasi pengetahuan di topik pertama: **lebih mudah memanipulasi simbol daripada objeknya**.

**Dari Bag of Words ke Embedding**

- **Bag of Words** — teks diwakili jumlah kemunculan tiap kata. Sederhana, tetapi **urutan hilang sepenuhnya** dan kata yang mirip arti dianggap tak berhubungan.
- **TF-IDF** — memberi bobot lebih pada kata yang **khas** untuk sebuah dokumen.
- **Word Embedding** — tiap kata diwakili vektor padat, dan **kata yang mirip arti punya vektor yang berdekatan**.

Embedding adalah lompatan besar: model jadi tahu bahwa *"raja"* dan *"ratu"* berhubungan, tanpa ada yang memberitahunya.

**Large Language Model**

Slide KB 8 membedah namanya per kata, dan itu cara yang baik memahaminya:

- **"Large"** — jumlah **parameter** dan jumlah **data latih** yang sangat besar
- **"Language Model"** — model yang memperkirakan **kata berikutnya** dari kata-kata sebelumnya

Inti kerjanya sesederhana itu: **menebak kata berikutnya**. Diulang berkali-kali, hasilnya berupa kalimat, paragraf, bahkan program.

Yang mengubah segalanya adalah arsitektur **Transformer** dengan mekanisme **attention**, yang membuat model bisa **menimbang bagian mana dari kalimat yang paling relevan** untuk memperkirakan kata berikutnya.

**Keterbatasan yang wajib disadari**

- **Halusinasi** — LLM bisa menghasilkan pernyataan yang **terdengar meyakinkan tetapi salah**, lengkap dengan rujukan yang tidak pernah ada. Ini bukan kerusakan, melainkan **akibat langsung** dari cara kerjanya: ia menebak kata yang **paling mungkin**, bukan yang **paling benar**.
- **Tidak punya pemahaman** — ia mengenali pola statistik, bukan makna.
- **Batas pengetahuan** — hanya tahu sampai data latihnya.
- **Bias data** — mewarisi ketimpangan yang ada di data latihnya, seperti yang kamu pelajari di topik Etika PTI.

Karena itu, untuk hal yang bisa salah dan penting, **keluaran LLM harus diperiksa**, bukan dipercaya begitu saja.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Kenapa teks harus diubah jadi ANGKA\n\n# Komputer tidak bisa menghitung dengan kata:\n#   "kucing" - "anjing" = ???\n\n# Bag of Words: hitung kemunculan\n#   "saya suka kopi"  -> {saya:1, suka:1, kopi:1}\n#   URUTAN HILANG:\n#   "anjing gigit orang" dan "orang gigit anjing"\n#   -> vektornya SAMA PERSIS\n\n# Embedding: vektor padat, arti terbawa\n#   vektor("raja") - vektor("pria") + vektor("wanita")\n#   -> mendekati vektor("ratu")',
      penjelasan: `
Perhatikan keterbatasan **Bag of Words** yang ditunjukkan di komentar tengah. Kalimat *"anjing gigit orang"* dan *"orang gigit anjing"* memuat kata yang sama persis, sehingga vektornya **identik** — padahal artinya berlawanan, dan yang satu jauh lebih layak jadi berita.

Ini menunjukkan bahwa **urutan membawa makna**, dan setiap representasi yang membuangnya kehilangan sesuatu yang penting.

Keterbatasan kedua lebih halus: pada Bag of Words, **setiap kata sama sekali tidak berhubungan dengan kata lain**. Kata *"kucing"* dan *"anjing"* diperlakukan sejauh *"kucing"* dan *"kalkulus"*. Model tidak punya cara tahu bahwa dua yang pertama sama-sama hewan peliharaan.

**Embedding** menyelesaikan keduanya. Tiap kata diwakili vektor padat — biasanya beberapa ratus angka — dan vektor itu **dipelajari dari data**, bukan ditentukan manusia.

Hasilnya sering mengejutkan. Contoh terkenalnya adalah hubungan aritmetika seperti \`raja − pria + wanita ≈ ratu\`. Tidak ada yang mengajarkan hubungan itu; ia **muncul sendiri** dari pola pemakaian kata di jutaan kalimat.

Kenapa bisa? Karena kata yang **muncul di konteks serupa** cenderung punya arti serupa. Kata *"raja"* dan *"ratu"* sama-sama muncul dekat kata *"istana"*, *"memerintah"*, *"kerajaan"*. Model menangkap kemiripan itu sebagai kedekatan vektor.

Gagasan ini disebut *distributional hypothesis*: **arti sebuah kata tercermin dari kata-kata yang menemaninya.**

Dan dari sinilah jalan menuju LLM. Kalau kata bisa diwakili vektor yang membawa arti, maka **kalimat** bisa pula — dan model yang cukup besar bisa belajar memperkirakan kelanjutan sebuah kalimat dengan meyakinkan.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# NLP: dari teks mentah ke angka
# ============================================
import re
import math
from collections import Counter

DOKUMEN = [
    "Saya suka belajar pemrograman di kampus",
    "Kampus menyediakan kelas pemrograman yang bagus",
    "Saya tidak suka begadang mengerjakan tugas",
    "Tugas pemrograman itu menantang dan seru",
]

STOPWORD = {"yang", "di", "dan", "itu", "ke", "dari", "untuk", "pada"}

# ---------- 1. Tahap pengolahan ----------
def tokenisasi(teks):
    return re.findall(r"[a-z]+", teks.lower())     # sekaligus case folding

def buang_stopword(token):
    return [t for t in token if t not in STOPWORD]

def stemming_sederhana(token):
    """Pemenggalan imbuhan Indonesia yang disederhanakan.

    Menangani PELULUHAN: huruf awal kata dasar melebur ke awalan,
    dan harus dikembalikan. Ini yang membedakan stemming bahasa
    Indonesia dari bahasa Inggris yang cukup dipotong ujungnya.
        meny + s -> menyediakan  -> sedia
        meng + k -> mengerjakan  -> kerja
        mem  + p -> memakai      -> pakai
        men  + t -> menulis      -> tulis
    """
    # (awalan, huruf yang harus dikembalikan)
    AWALAN = [("meny", "s"), ("meng", "k"), ("mem", "p"), ("men", "t"),
              ("peny", "s"), ("peng", "k"), ("pem", "p"), ("pen", "t"),
              ("me", ""), ("ber", ""), ("per", ""), ("di", ""), ("ter", "")]
    AKHIRAN = ("kan", "an", "i", "nya")

    hasil = []
    for t in token:
        for awal, kembali in AWALAN:
            if t.startswith(awal) and len(t) - len(awal) >= 3:
                t = kembali + t[len(awal):]
                break
        for akhir in AKHIRAN:
            if t.endswith(akhir) and len(t) - len(akhir) >= 4:
                t = t[:-len(akhir)]
                break
        hasil.append(t)
    return hasil

print("--- tahap pengolahan teks ---")
contoh = DOKUMEN[1]
print("  mentah      :", contoh)
t = tokenisasi(contoh)
print("  tokenisasi  :", t)
t = buang_stopword(t)
print("  tanpa stop  :", t)
t = stemming_sederhana(t)
print("  stemming    :", t)


# ---------- 2. Bag of Words: urutan HILANG ----------
print("")
print("--- Bag of Words: urutan hilang ---")
a = "anjing gigit orang"
b = "orang gigit anjing"
print("  '" + a + "' ->", dict(Counter(tokenisasi(a))))
print("  '" + b + "' ->", dict(Counter(tokenisasi(b))))
print("  vektornya SAMA PERSIS, padahal artinya berlawanan.")


# ---------- 3. TF-IDF: menonjolkan kata yang KHAS ----------
def tf_idf(dokumen):
    olahan = [stemming_sederhana(buang_stopword(tokenisasi(d)))
              for d in dokumen]
    n = len(olahan)
    df = Counter()
    for tokens in olahan:
        for kata in set(tokens):
            df[kata] += 1

    hasil = []
    for tokens in olahan:
        tf = Counter(tokens)
        skor = {}
        for kata, jumlah in tf.items():
            idf = math.log(n / df[kata]) + 1
            skor[kata] = round(jumlah / len(tokens) * idf, 3)
        hasil.append(skor)
    return hasil

print("")
print("--- TF-IDF: kata khas dapat bobot lebih tinggi ---")
skor = tf_idf(DOKUMEN)
for i, s in enumerate(skor):
    tiga = sorted(s.items(), key=lambda x: -x[1])[:3]
    print("  dok " + str(i) + ": " +
          ", ".join(k + "=" + str(v) for k, v in tiga))

print("")
print("  Kata 'program' muncul di 3 dari 4 dokumen, jadi")
print("  bobotnya RENDAH -- ia tidak membedakan apa pun.")
print("  Kata yang cuma muncul sekali justru bobotnya tinggi.")


# ---------- 4. Kemiripan dokumen ----------
def kemiripan(a, b):
    """Cosine similarity antara dua kantong kata."""
    sama = set(a) & set(b)
    atas = sum(a[k] * b[k] for k in sama)
    bawah = math.sqrt(sum(v*v for v in a.values())) * \
            math.sqrt(sum(v*v for v in b.values()))
    return round(atas / bawah, 3) if bawah else 0.0

print("")
print("--- kemiripan antar dokumen ---")
for i in range(len(DOKUMEN)):
    for j in range(i + 1, len(DOKUMEN)):
        print("  dok " + str(i) + " vs dok " + str(j) + ": " +
              format(kemiripan(skor[i], skor[j]), ".3f"))


# ---------- 5. Language model sederhana: menebak kata berikutnya ----------
print("")
print("--- inti LLM: menebak kata BERIKUTNYA ---")

korpus = (" ".join(DOKUMEN) + " " +
          "saya suka pemrograman saya suka kampus " +
          "saya suka belajar saya suka kelas")
kata = tokenisasi(korpus)

# bigram: peluang kata berikutnya dari satu kata sebelumnya
berikut = {}
for i in range(len(kata) - 1):
    berikut.setdefault(kata[i], Counter())[kata[i + 1]] += 1

for awal in ["saya", "suka", "pemrograman"]:
    if awal in berikut:
        pilihan = berikut[awal].most_common(3)
        total = sum(berikut[awal].values())
        teks = ", ".join(k + " (" + format(v/total*100, ".0f") + "%)"
                         for k, v in pilihan)
        print("  setelah '" + awal + "' -> " + teks)

print("")
print("  Inilah yang dilakukan LLM, tapi dengan konteks")
print("  ribuan kata dan miliaran parameter, bukan satu kata.")
print("")
print("  Perhatikan: model ini memilih kata yang paling MUNGKIN,")
print("  bukan yang paling BENAR. Itulah asal halusinasi --")
print("  bukan kerusakan, melainkan akibat langsung cara kerjanya.")`
  },

  output: `--- tahap pengolahan teks ---
  mentah      : Kampus menyediakan kelas pemrograman yang bagus
  tokenisasi  : ['kampus', 'menyediakan', 'kelas', 'pemrograman', 'yang', 'bagus']
  tanpa stop  : ['kampus', 'menyediakan', 'kelas', 'pemrograman', 'bagus']
  stemming    : ['kampus', 'sedia', 'kelas', 'program', 'bagus']

--- Bag of Words: urutan hilang ---
  'anjing gigit orang' -> {'anjing': 1, 'gigit': 1, 'orang': 1}
  'orang gigit anjing' -> {'orang': 1, 'gigit': 1, 'anjing': 1}
  vektornya SAMA PERSIS, padahal artinya berlawanan.

--- TF-IDF: kata khas dapat bobot lebih tinggi ---
  dok 0: belajar=0.477, saya=0.339, suka=0.339
  dok 1: sedia=0.477, kelas=0.477, bagus=0.477
  dok 2: tidak=0.398, begadang=0.398, kerja=0.398
  dok 3: tantang=0.597, seru=0.597, tugas=0.423

--- kemiripan antar dokumen ---
  dok 0 vs dok 1: 0.244
  dok 0 vs dok 2: 0.283
  dok 0 vs dok 3: 0.104
  dok 1 vs dok 2: 0.000
  dok 1 vs dok 3: 0.090
  dok 2 vs dok 3: 0.142

--- inti LLM: menebak kata BERIKUTNYA ---
  setelah 'saya' -> suka (83%), tidak (17%)
  setelah 'suka' -> belajar (33%), begadang (17%), pemrograman (17%)
  setelah 'pemrograman' -> di (25%), yang (25%), itu (25%)

  Inilah yang dilakukan LLM, tapi dengan konteks
  ribuan kata dan miliaran parameter, bukan satu kata.

  Perhatikan: model ini memilih kata yang paling MUNGKIN,
  bukan yang paling BENAR. Itulah asal halusinasi --
  bukan kerusakan, melainkan akibat langsung cara kerjanya.`,

  proyek: [
    {
      nama: 'Sistem pakar THT (tugas Praktikum KB Pertemuan 5)',
      isi: `Ke-37 nama gejala di tugas ini dibandingkan satu sama lain dengan kemiripan trigram huruf (Jaccard), dihitung untuk catatan ini:

| Pasangan | Kemiripan |
|---|---|
| Benjolan leher / Benjolan di leher | 0,72 |
| Nyeri tenggorokan / Tenggorokan gatal | 0,48 |
| Perubahan kulit / Perubahan suara | 0,43 |
| Telinga penuh / Nyeri telinga | 0,37 |

Peringkat pertama tepat: itu duplikasi sungguhan (lihat topik representasi pengetahuan). Tetapi peringkat ketiga menunjukkan batasnya: "perubahan kulit" dan "perubahan suara" mirip bentuknya karena sama-sama diawali "perubahan", padahal maknanya tidak berhubungan. Sebaliknya, "getah bening" dan "benjolan leher", yang secara medis berkaitan, tidak masuk daftar karena hurufnya berbeda.

Langkah lanjutan yang wajar untuk tugas ini: membiarkan pengguna menulis keluhan dengan kalimat sendiri, lalu memetakannya ke kode gejala memakai embedding. Pemetaan itu tetap perlu diperiksa pakar, karena kedekatan makna menurut model belum tentu sama dengan kedekatan klinis.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira halusinasi LLM adalah kerusakan yang bisa diperbaiki sepenuhnya.',
      kenapa: 'Halusinasi adalah akibat langsung dari cara kerjanya: model memilih kata yang paling mungkin secara statistik, bukan yang paling benar secara fakta. Ia tidak punya mekanisme untuk membedakan keduanya, sehingga pernyataan salah yang terdengar wajar justru mendapat peluang tinggi.',
      benar: 'Perlakukan sebagai sifat bawaan yang harus dikelola, bukan bug. Periksa keluarannya untuk hal yang penting, dan minta rujukan yang bisa ditelusuri.'
    },
    {
      salah: 'Memakai Bag of Words untuk tugas yang maknanya bergantung pada urutan kata.',
      kenapa: 'Bag of Words membuang urutan sepenuhnya, sehingga anjing gigit orang dan orang gigit anjing menghasilkan vektor yang sama persis. Untuk analisis sentimen atau ekstraksi hubungan, kehilangan ini fatal karena justru urutan yang membawa maknanya.',
      benar: 'Pakai representasi yang mempertahankan urutan, misalnya n-gram, atau model berbasis embedding dan transformer.'
    },
    {
      salah: 'Melewatkan tahap pembersihan teks dan langsung menghitung kata mentah.',
      kenapa: 'Tanpa case folding, kata Kampus dan kampus dihitung sebagai dua kata berbeda. Tanpa stopword removal, kata seperti yang dan di mendominasi hitungan padahal tidak membedakan apa pun. Tanpa stemming, bentuk berbeda dari kata yang sama tidak pernah dikenali berhubungan.',
      benar: 'Jalankan tahapannya berurutan sesuai kebutuhan tugasnya. Untuk sebagian tugas, stopword justru perlu dipertahankan karena membawa makna.'
    },
    {
      salah: 'Menganggap LLM memahami arti kalimat seperti manusia.',
      kenapa: 'LLM mengenali pola statistik dari data latihnya, bukan makna. Ia bisa menghasilkan kalimat yang benar secara tata bahasa dan meyakinkan secara isi, tanpa punya model tentang dunia yang bisa diperiksa. Menganggapnya memahami membuat orang terlalu memercayai keluarannya.',
      benar: 'Pahami cara kerjanya sebagai perkiraan kata berikutnya dalam skala besar. Kemampuannya nyata, tetapi asalnya berbeda dari pemahaman manusia.'
    }
  ],

  analogi: `Bayangkan seorang penerjemah yang **tidak pernah belajar bahasa asing**, tetapi sudah membaca sepuluh juta halaman terjemahan.

Dia tidak tahu arti satu kata pun. Yang dia tahu: **pola**. Kalau kalimat sumbernya begini, terjemahan yang biasanya muncul begitu.

Anehnya, dia **sangat sering benar**. Bahkan lebih lancar daripada penerjemah pemula yang benar-benar belajar tata bahasanya.

Itulah **LLM**.

Sekarang perhatikan kapan dia gagal. Kamu bertanya soal sesuatu yang **jarang muncul** di sepuluh juta halaman itu — misalnya nama peraturan daerah yang spesifik. Dia tidak akan bilang *"saya tidak tahu"*, karena kalimat itu jarang muncul sebagai jawaban di bacaannya.

Yang dia lakukan: **menyusun jawaban yang bentuknya paling mirip jawaban benar.** Nomor peraturan yang formatnya masuk akal, tahun yang wajar, judul yang terdengar resmi. Semuanya **karangan** — tetapi karangan yang tampilannya sempurna.

Itulah **halusinasi**, dan perhatikan bahwa ia **bukan kerusakan**. Dia melakukan persis tugasnya: menghasilkan lanjutan yang paling mungkin. Kebenaran tidak pernah masuk hitungan, karena dia memang tidak punya alat untuk mengukurnya.

Untuk **tahap pengolahan NLP**, bayangkan menyiapkan bahan sebelum memasak: **tokenisasi** memotong, **case folding** menyeragamkan, **stopword removal** membuang bagian yang tidak berasa, **stemming** mengupas kulitnya sampai ke isinya.

Dan **embedding**? Itu menyadari bahwa bahan-bahan itu punya **kedekatan rasa**. Bawang merah dan bawang putih lebih dekat satu sama lain daripada dengan gula — dan kamu tahu itu bukan karena ada yang memberitahumu, melainkan karena keduanya **selalu muncul di resep yang mirip**.`,

  latihan: [
    'Sebutkan empat alasan kenapa bahasa manusia sulit diolah komputer, dan beri satu contoh kalimat ambigu dalam bahasa Indonesia.',
    'Sebutkan tahap pengolahan NLP klasik secara berurutan, dan jelaskan apa yang hilang kalau salah satunya dilewatkan.',
    'Jelaskan keterbatasan Bag of Words dengan contoh dua kalimat yang vektornya sama tetapi artinya berlawanan.',
    'Jelaskan apa itu word embedding dan kenapa hubungan seperti raja dikurangi pria ditambah wanita mendekati ratu bisa muncul sendiri dari data.',
    'Bedah nama Large Language Model per kata sesuai slide, dan jelaskan apa inti pekerjaan yang dilakukannya.',
    'Jelaskan kenapa halusinasi LLM merupakan akibat langsung dari cara kerjanya, bukan kerusakan. Sebutkan dua langkah praktis untuk mengurangi risikonya.'
  ],
  kunci: [
    {
      petunjuk: 'Cari kalimat yang bisa dibaca dengan dua cara tanpa mengubah satu huruf pun.',
      jawab: `1. **Ambigu**: satu kalimat bisa punya dua arti
2. **Bergantung pada konteks**: "bisa" berarti racun atau mampu
3. **Banyak variasi**: "mobil", "kendaraan", dan "mobilku" saling berkaitan
4. **Terus berubah**: kata baru muncul setiap tahun

Contoh kalimat ambigu: **"Istri pegawai yang baru itu ramah."** Yang baru istrinya, atau pegawainya?

Orang memilih arti yang tepat dari percakapan sebelumnya. Komputer yang hanya melihat satu kalimat tidak punya bahan untuk memilih.`
    },
    {
      petunjuk: 'Mulai dari memecah teks, berakhir di angka.',
      jawab: `| Tahap | Kalau dilewatkan |
|---|---|
| Tokenisasi | seluruh kalimat dianggap satu kata |
| Case folding | "Buku" dan "buku" dihitung sebagai dua kata |
| Stopword removal | "yang" dan "di" mendominasi hitungan |
| Stemming | "membaca", "dibaca", dan "bacaan" dianggap tidak berhubungan |
| POS tagging | tidak tahu "bisa" itu kata benda atau kata kerja |
| Representasi vektor | **tidak bisa dihitung sama sekali** |

Yang benar-benar wajib hanya yang pertama dan terakhir. Yang lain bergantung pada tugasnya. Untuk analisis sentimen, membuang stopword malah bisa merugikan, karena kata "tidak" sering ikut terbuang.

Model bahasa modern juga melewati sebagian besar tahap ini, dan belajar langsung dari potongan kata.`
    },
    {
      petunjuk: 'Tukar siapa yang melakukan dan siapa yang terkena.',
      bahasa: 'python',
      kode: `from collections import Counter

a, b = "anjing menggigit orang", "orang menggigit anjing"
print(Counter(a.split()) == Counter(b.split()))

dua = lambda s: Counter(zip(s.split(), s.split()[1:]))
print(dua(a) == dua(b), list(dua(a)), list(dua(b)))`,
      keluaran: `True
False [('anjing', 'menggigit'), ('menggigit', 'orang')] [('orang', 'menggigit'), ('menggigit', 'anjing')]`,
      catatan: `Bag of Words hanya menghitung **berapa kali** setiap kata muncul. Urutannya hilang, padahal di bahasa Indonesia urutan menentukan siapa pelakunya.

Contoh yang lebih merugikan: "bagus, tidak mahal" dan "mahal, tidak bagus". Kata-katanya sama, sedangkan penilaiannya berlawanan.

Menghitung pasangan kata (*bigram*) menolong sedikit, seperti pada baris kedua. Tetapi hubungan antara dua kata yang berjauhan tetap hilang.`
    },
    {
      petunjuk: 'Kata dikenali dari teman-temannya. Kata apa yang sering muncul di dekat "raja" dan juga di dekat "ratu"?',
      jawab: `**Word embedding** mewakili setiap kata dengan deretan angka, misalnya 300 angka, sehingga kata yang artinya mirip punya angka yang berdekatan.

**Kenapa raja − pria + wanita ≈ ratu bisa muncul:** modelnya hanya dilatih menebak kata di sekitarnya. "Raja" dan "ratu" sama-sama muncul di dekat "istana" dan "takhta". "Raja" dan "pria" sama-sama muncul di dekat "ia" dan "ayah".

Supaya semua tebakan itu benar sekaligus, modelnya menyusun arah tertentu untuk "kerajaan" dan arah lain untuk "jenis kelamin". Mengurangi "pria" lalu menambah "wanita" berarti bergeser di arah kedua saja.

Tidak ada yang memberi tahu model tentang kerajaan. Tetapi karena belajar dari teks manusia, ia juga menyerap prasangkanya, misalnya "perawat" yang lebih dekat ke "wanita".`
    },
    {
      petunjuk: 'Large merujuk pada dua hal. Language Model merujuk pada satu pekerjaan.',
      jawab: `- **Large**: jumlah **parameter**-nya sangat besar, dan **data latihnya** juga sangat besar
- **Language Model**: model yang **memperkirakan kata berikutnya** dari kata-kata sebelumnya

Inti pekerjaannya hanya satu: diberi "Ibu kota Indonesia adalah", hitung peluang setiap kata yang mungkin menyusul, lalu pilih salah satunya. Kata itu ditempelkan, dan seluruhnya diulang untuk kata berikutnya.

Yang dipilih sebenarnya **token**, yaitu potongan kata. "Membangunkan" bisa terpecah menjadi beberapa token.

Kemampuan lain seperti menerjemahkan dan menulis program muncul karena menebak kelanjutan teks dengan baik memang menuntut pola-pola itu.`
    },
    {
      petunjuk: 'Ia dilatih memilih yang paling mungkin. Siapa yang memeriksa apakah itu benar?',
      jawab: `LLM memilih kata yang **paling mungkin** menyusul, menurut pola di data latihnya. Tidak ada langkah yang memeriksa apakah kalimatnya **benar**.

Saat ditanya sesuatu yang jarang ada di datanya, ia tetap menghasilkan kalimat yang bentuknya meyakinkan. Diminta daftar pustaka, ia menulis nama, tahun, dan judul yang **berbentuk** seperti daftar pustaka. Jadi mesinnya bekerja persis seperti yang dirancang.

**Dua langkah praktis:**

1. **Berikan sumbernya.** Tempelkan dokumennya dan minta jawaban hanya dari situ, beserta kutipan bagiannya. Lalu periksa kutipan itu.
2. **Periksa yang bisa diperiksa.** Jalankan kodenya, buka rujukannya, dan hitung ulang angkanya.

Kalau jawabannya tidak bisa kamu periksa dan akibat salahnya besar, jangan dipakai.`
    }
  ]
});


/* ------------------------------------------------------------
   TAMBAHAN dari berkas praktikum sendiri (dua topik di bawah).

   Sumbernya "Semester Empat/Praktikum KB":
     - pertemuan 6: Backpropagation.py, Backpropagation_xor.py,
       dan log hasilBackpropagation.txt
     - pertemuan 8: cnn_rockpaperscissors.py dan dataset
       batu-gunting-kertas di folder yang sama

   CATATAN KEJUJURAN: log pertemuan 6 menunjukkan pelatihan XOR
   berhenti di epoch 1000 tanpa mencapai target galat. Run itu
   DIULANG PERSIS dengan Python murni dari bobot awal yang
   tercatat di log, dan hasilnya sama sampai sepuluh angka di
   belakang koma. Penjelasan kegagalannya ada di topik
   backpropagation.

   numpy dan TensorFlow tidak terpasang di komputer ini. Angka
   bentuk keluaran dan parameter CNN dihitung dengan rumus yang
   sama dengan Keras; pembagian validation_split dihitung dari
   nama berkas dataset yang sebenarnya dengan aturan kode sumber
   Keras (nama diurutkan, 20% pertama menjadi validasi).
   ------------------------------------------------------------ */
TOPICS.push({
  id: 'kb-backpropagation',
  judul: 'Backpropagation & Kenapa Pelatihan Bisa Gagal',
  kategori: 'kecerdasan-buatan',
  tag: ['backpropagation', 'JST', 'aturan rantai', 'gradien', 'tanh', 'XOR', 'inisialisasi bobot', 'minimum lokal'],
  ringkas: 'Cara jaringan berlapis menyalahkan setiap bobot atas galatnya — dan kenapa run XOR di praktikum berhenti di epoch 1000 dengan semua bobot tersembunyi mendekati nol.',

  fungsi: `**Memahami bagaimana galat di lapisan keluaran diteruskan mundur untuk memperbaiki bobot di lapisan tersembunyi, dan bagaimana membaca tanda-tanda pelatihan yang gagal.**

Topik JST menunjukkan bahwa perceptron tunggal tidak bisa mempelajari XOR, dan bahwa jaringan dua lapis bisa. Topik ini membedah bagian yang di sana cuma disebut satu kalimat: **backpropagation** — cara jaringan dua lapis itu belajar.

Bahannya adalah Praktikum KB pertemuan 6: kelas Backpropagation untuk XOR bipolar, dengan fungsi aktivasi tanh, laju belajar 0,3, dan maksimal 1000 epoch. Log hasil run praktikum itu tersimpan, dan isinya menarik: **pelatihannya gagal.**

Terpakai di:

- **Semua jaringan syaraf modern** — dari klasifikasi Iris sampai CNN dan model bahasa besar, bobotnya dilatih dengan backpropagation
- **Men-debug pelatihan** — membedakan kode yang salah dari pelatihan yang bernasib buruk
- **Memilih arsitektur dan hyperparameter** — jumlah neuron, laju belajar, dan cara mengacak bobot awal
- **Laporan praktikum yang jujur** — membaca log sampai akhir, bukan hanya menjalankan kode

Yang paling penting: **kode yang benar pun bisa menghasilkan jaringan yang gagal.** Backpropagation hanya menuruni lereng galat dari titik awalnya; kalau titik awalnya buruk, ia bisa sampai ke lembah yang salah.`,

  feynman: {
    inti: `Backpropagation seperti **membagi kesalahan dalam kerja kelompok**. Hasil akhirnya salah, lalu kesalahan itu ditelusuri mundur: seberapa besar andil anggota terakhir, dan lewat dia, seberapa besar andil anggota sebelumnya. Setiap orang memperbaiki diri sesuai andilnya.

Masalahnya, kalau anggota terakhir berhenti mendengarkan (bobotnya menjadi nol), pesan perbaikan tidak pernah sampai ke anggota di belakangnya. Kelompoknya berhenti belajar walaupun latihan terus berjalan.

Karena itu, latihan yang baik tidak hanya menunggu angka galat mencapai target. Ia juga memperhatikan kapan galat **berhenti bergerak**.`,
    istilah: [
      { awam: 'menelusuri andil mundur', teknis: 'aturan rantai / backpropagation' },
      { awam: 'berhenti mendengarkan', teknis: 'bobot runtuh / neuron mati' },
      { awam: 'galat berhenti bergerak', teknis: 'plateau' },
      { awam: 'berhenti lebih awal', teknis: 'early stopping' },
      { awam: 'rata-rata kuadrat kesalahan', teknis: 'MSE' },
      { awam: 'titik awal acak yang bisa diulang', teknis: 'random seed' }
    ],
    uji: [
      'Kenapa log yang mencatat bobot awal memungkinkan run diulang persis?',
      'Apa bedanya SSE dan MSE pada empat data XOR?',
      'Aturan berhenti apa yang bisa menghemat 950 epoch pada run yang macet?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menurunkan rumus delta untuk jaringan dua lapis, memeriksa kebenaran implementasi dengan gradien numerik, dan mengenali jaringan yang mati atau terjebak dari log pelatihannya.',
    alat: ['Python 3 (program di bawah tanpa numpy)', 'Kode Backpropagation.py dari praktikum, bila ada', 'Berkas log hasil pelatihan'],
    langkah: [
      { judul: 'Baca log sampai baris terakhir',
        isi: `Cari alasan berhenti: target galat tercapai, atau batas epoch habis. Kalau batas epoch yang habis, pelatihan belum berhasil, berapa pun angka yang dicetak di tengahnya.` },
      { judul: 'Periksa keluaran untuk setiap data',
        isi: `Bandingkan keluaran akhir dengan target, satu per satu. Jaringan yang mengeluarkan angka hampir sama untuk semua masukan tidak belajar apa-apa, walaupun sebagian jawabannya kebetulan benar.` },
      { judul: 'Pantau besar bobot',
        isi: `Cetak nilai mutlak bobot terbesar setiap beberapa epoch. Bobot yang terus mengecil menuju nol adalah tanda jaringan sedang mati.` },
      { judul: 'Periksa gradien dengan cara numerik',
        isi: `Geser satu bobot sedikit ke atas dan ke bawah, hitung perubahan galatnya, lalu bandingkan dengan gradien dari backpropagation. Kalau keduanya cocok sampai banyak angka di belakang koma, rumusnya benar.` },
      { judul: 'Ulangi dengan bobot awal lain',
        isi: `Jalankan pelatihan dengan banyak benih acak dan hitung berapa yang berhasil. Satu run tidak cukup untuk menilai sebuah konfigurasi.` },
      { judul: 'Catat benih acaknya',
        isi: `Tetapkan benih dengan \`np.random.seed(...)\` sebelum bobot dibuat, supaya run yang aneh bisa diulang persis.` }
    ],
    cek: [
      'Kamu bisa menuliskan delta keluaran dan delta tersembunyi untuk aktivasi tanh tanpa melihat catatan',
      'Pemeriksaan gradienmu memberi selisih yang sangat kecil antara hasil backpropagation dan hasil numerik',
      'Kamu bisa menunjukkan di log praktikum, di epoch berapa jaringannya mulai mati',
      'Kamu bisa menjelaskan kenapa menambah neuron tersembunyi membuat pelatihan XOR lebih andal'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — menyalahkan bobot dengan aturan rantai',

  konsep: `**Masalahnya: siapa yang salah?**

Pada perceptron tunggal, setiap bobot langsung terhubung ke keluaran, jadi mudah dihitung seberapa besar bobot itu ikut membuat galat. Pada jaringan dua lapis, bobot di lapisan tersembunyi tidak menyentuh keluaran secara langsung. Pengaruhnya lewat neuron tersembunyi, lalu lewat bobot keluaran, lalu lewat aktivasi keluaran.

Backpropagation menjawabnya dengan **aturan rantai** turunan: pengaruh sebuah bobot terhadap galat sama dengan hasil kali pengaruh di setiap mata rantai yang dilewatinya.

**Rumus untuk jaringan praktikum**

Masukan x, neuron tersembunyi h, keluaran y, aktivasi tanh, galat E = ½ (t − y)².

1. Maju: h = tanh(x · W_hid + b_hid), lalu y = tanh(h · W_out + b_out)
2. Delta keluaran: δ_y = (t − y)(1 − y²)
3. Delta tersembunyi: δ_h = δ_y · W_out · (1 − h²)
4. Perbarui: W_out bertambah α · h · δ_y, dan W_hid bertambah α · x · δ_h

Faktor (1 − y²) adalah turunan tanh, ditulis dengan keluaran yang sudah dihitung. Itu sebabnya kode praktikum memanggil turunannya dengan nilai aktivasi, bukan dengan nilai sebelum aktivasi.

Perhatikan langkah 3: **δ_h dikalikan W_out.** Neuron tersembunyi hanya mendapat sinyal belajar sebesar bobot yang menghubungkannya ke keluaran. Detail kecil ini ternyata menjelaskan kegagalan run praktikum.

**Run praktikum, diulang persis**

Log praktikum mencatat bobot awal dari \`np.random.rand\`. Program di bawah memakai bobot awal yang sama dan algoritma yang sama, lalu menghasilkan galat akhir yang **sama sampai sepuluh angka di belakang koma** dengan log: 1,3283094971.

Kolom *maks* berisi nilai mutlak bobot terbesar di lapisan itu.

| Epoch | Galat | Maks w_out | Maks w_hid |
|---|---|---|---|
| 1 | 1,614 | 0,30 | 0,52 |
| 10 | 1,506 | 0,23 | 0,36 |
| 50 | 1,328 | 0,00026 | 0,00058 |
| 100 | 1,328 | 3 × 10⁻⁸ | 6,5 × 10⁻⁸ |
| 1000 | 1,328 | 1,5 × 10⁻⁷⁹ | 3,2 × 10⁻⁷⁹ |

Sebelum epoch 50, bobot keluaran runtuh menuju nol. Setelah itu δ_h = δ_y · W_out ikut nol, sehingga lapisan tersembunyi berhenti belajar. Jaringannya **mati**: keluaran untuk keempat masukan sama persis, −0,0327, karena yang tersisa cuma bias keluaran. Dua dari empat jawaban "benar" hanya karena dua targetnya kebetulan −1.

Pelatihan berhenti di epoch 1000 dengan pesan "max epoch tercapai" — bukan karena target galat 0,001 tercapai.

**Kenapa bobot keluaran runtuh**

Untuk XOR bipolar, target tidak berkorelasi dengan x₁ maupun x₂: jumlah t · x₁ dan t · x₂ di keempat data sama-sama nol. Satu-satunya pola yang berguna adalah hasil kali x₁ · x₂, dan itu hanya bisa dibentuk kalau neuron tersembunyi sudah cukup berbeda satu sama lain.

Penjelasan yang paling mungkin: selama keluaran neuron tersembunyi belum memuat pola x₁ · x₂ dengan jelas, bobot keluaran tidak punya alasan untuk tumbuh, dan gradien justru menariknya ke nol. Ini perlombaan. Kalau neuron tersembunyi berspesialisasi lebih dulu, bobot keluaran punya pola yang layak dipakai dan pelatihan berhasil. Kalau bobot keluaran sampai di dekat nol lebih dulu, sinyal belajar untuk lapisan tersembunyi hilang dan tidak pernah kembali. Dari bobot awal di log praktikum, perlombaan itu dimenangkan bobot keluaran yang runtuh.

**Kodenya benar**

Pemeriksaan gradien membandingkan hasil backpropagation dengan turunan numerik — menggeser bobot sebesar 10⁻⁶ ke dua arah dan mengukur perubahan galat. Selisih terbesarnya 1,8 × 10⁻¹⁰. Rumus di kode praktikum benar; yang buruk adalah titik awalnya.

**Laju belajar tidak menyelamatkan titik awal yang buruk**

Dari bobot awal yang sama, 1000 epoch:

| Laju | Galat | Benar | Maks w_out |
|---|---|---|---|
| 0,3 | 1,3283 | 2 dari 4 | 1,5 × 10⁻⁷⁹ (mati) |
| 0,1 | 0,6851 | 3 dari 4 | 1,6 (hidup, terjebak) |
| 0,05 | 0,5881 | 3 dari 4 | 1,4 (hidup, terjebak) |

Laju yang lebih kecil mencegah jaringan mati, tetapi ia tetap terjebak di **minimum lokal** — lembah galat yang bukan yang terdalam.

**Yang benar-benar membantu**

200 bobot awal acak dari rentang yang sama dengan \`np.random.rand\`, laju 0,3, maksimal 1000 epoch:

| Neuron tersembunyi | Berhasil | Mati | Terjebak |
|---|---|---|---|
| 2 (seperti praktikum) | 182 | 8 | 10 |
| 4 | 195 | 0 | 5 |

Dengan 2 neuron, sekitar 1 dari 25 run mati seperti run praktikum. Dengan 4 neuron, jaringan punya lebih banyak cara membentuk pola x₁ · x₂, sehingga tidak ada run yang mati. Obat yang paling sederhana untuk run praktikum: jalankan ulang dengan benih lain, atau tambah neuron tersembunyi.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# dari Backpropagation.py praktikum (numpy)
error = target - y
d_y = error * self.deriv_bi_sigmoid(y)           # (t - y)(1 - y^2)
error_h = np.dot(d_y, self.w_output.T)           # d_y * W_out
d_h = error_h * self.deriv_bi_sigmoid(h)         # ... * (1 - h^2)

self.w_output += np.dot(h.T, d_y) * self.alpha
self.w_hidden += np.dot(xi.reshape(2,1), d_h) * self.alpha`,
      penjelasan: `Enam baris inti kelas Backpropagation praktikum, dibaca dengan rumus di atas.

**Urutan perhitungan penting.**

\`error_h\` dihitung dengan \`self.w_output\` **sebelum** bobot itu diperbarui. Kalau baris pembaruan \`w_output\` dipindah ke atas \`error_h\`, lapisan tersembunyi akan disalahkan memakai bobot keluaran yang sudah berubah — sebuah kesalahan halus yang tetap berjalan tanpa galat, tetapi gradiennya tidak lagi tepat. Kode praktikum sudah benar urutannya.

**Kenapa turunan dipanggil dengan y, bukan y_in.**

\`deriv_bi_sigmoid(x)\` menghitung \`1 - x**2\`. Rumus itu adalah turunan tanh **kalau x sudah berupa keluaran tanh**. Karena itu fungsinya dipanggil dengan \`y\` dan \`h\`, hasil aktivasi, bukan dengan \`y_in\` dan \`h_in\`. Memanggilnya dengan nilai sebelum aktivasi adalah kesalahan yang sangat umum dan membuat pelatihan kacau tanpa pesan galat.

**\`np.dot(d_y, self.w_output.T)\` adalah titik rawannya.**

Baris ini mengalikan delta keluaran dengan bobot keluaran. Kalau bobot keluaran mendekati nol, \`error_h\` ikut nol, dan \`d_h\` — satu-satunya sumber pembaruan \`w_hidden\` — juga nol. Di log praktikum, bobot keluaran mencapai sekitar 10⁻⁴ di epoch 50, dan sejak itu lapisan tersembunyi praktis membeku.

**Pembaruan online.**

Bobot diperbarui setelah setiap data, bukan setelah keempat data. Karena itu keluaran yang dicetak di log dalam satu epoch bisa berbeda untuk data yang sama di epoch berikutnya, dan galat per epoch dihitung dari bobot yang terus berubah di tengah epoch. Di log, deretan keluaran [−0,0327, −0,3118, 0,0327, 0,3118] di epoch terakhir adalah jejak bias keluaran yang berayun mengejar target data terakhir — bukan jaringan yang membedakan masukan.`
    },
    {
      bahasa: 'python',
      kode: String.raw`def numerik(E, w, eps=1e-6):
    """Turunan E terhadap satu bobot w, tanpa rumus."""
    asli = w.nilai
    w.nilai = asli + eps; atas = E()
    w.nilai = asli - eps; bawah = E()
    w.nilai = asli
    return (atas - bawah) / (2 * eps)

# bandingkan dengan gradien dari backpropagation:
# selisih ~1e-10  -> rumus benar
# selisih ~1e-2   -> ada yang salah di rumus atau urutan`,
      penjelasan: `Cara memastikan implementasi backpropagation benar tanpa percaya pada rumus sendiri.

**Idenya: turunan adalah kemiringan.**

Turunan galat terhadap satu bobot adalah seberapa besar galat berubah kalau bobot itu digeser sedikit. Cara numerik menggesernya sungguhan — ke atas dan ke bawah sebesar \`eps\` — lalu membagi selisih galatnya dengan jarak geser.

**Kenapa dua arah.**

Beda maju, (E(w + eps) − E(w)) / eps, punya galat sebanding dengan eps. Beda tengah, yang menggeser ke dua arah, punya galat sebanding dengan eps² — untuk eps 10⁻⁶, jauh lebih teliti. Program di bawah mendapat selisih terbesar 1,8 × 10⁻¹⁰ antara kedua cara.

**Kenapa tidak dipakai untuk melatih.**

Cara numerik butuh dua kali menghitung galat untuk **setiap** bobot. Jaringan praktikum punya 9 bobot dan bias; model CNN praktikum pertemuan 8 punya lebih dari 19 juta. Backpropagation menghitung semua turunan dalam satu kali lintasan mundur. Cara numerik hanya dipakai sekali, pada jaringan kecil, untuk memeriksa bahwa lintasan mundurnya benar.

**Apa artinya bagi run praktikum.**

Karena gradiennya terbukti benar, kegagalan run itu bukan kesalahan kode. Ini penting untuk laporan: kesimpulan "kodenya salah" dan "bobot awalnya buruk" menuntut perbaikan yang sangat berbeda.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Backpropagation: XOR bipolar dengan tanh, seperti Praktikum KB
# ============================================
# Algoritmanya sama dengan praktikum: 2 masukan, n neuron tersembunyi,
# 1 keluaran, aktivasi tanh (sigmoid bipolar), bobot diperbarui setiap
# satu data (online). Ditulis dengan Python murni tanpa numpy.
import math
import random

X = [(1, 1), (1, -1), (-1, 1), (-1, -1)]
T = [-1, 1, 1, -1]

class Jaringan:
    def __init__(self, wh, bh, wo, bo):
        self.wh, self.bh, self.wo, self.bo = wh, bh, wo, bo   # wh[i][j]: masukan i -> tersembunyi j

    def maju(self, x):
        h = [math.tanh(x[0] * self.wh[0][j] + x[1] * self.wh[1][j] + self.bh[j])
             for j in range(len(self.bh))]
        y = math.tanh(sum(hj * wj for hj, wj in zip(h, self.wo)) + self.bo)
        return h, y

    def gradien(self, x, t):
        """Turunan E = 1/2 (t - y)^2 terhadap setiap bobot, lewat aturan rantai."""
        h, y = self.maju(x)
        dy = (t - y) * (1 - y * y)                       # delta keluaran
        dh = [dy * self.wo[j] * (1 - h[j] * h[j]) for j in range(len(h))]
        return {"wo": [-dy * hj for hj in h], "bo": -dy,
                "wh": [[-dh[j] * x[i] for j in range(len(h))] for i in range(2)],
                "bh": [-d for d in dh]}

    def langkah(self, x, t, alpha):
        g = self.gradien(x, t)
        self.wo = [w - alpha * d for w, d in zip(self.wo, g["wo"])]
        self.bo -= alpha * g["bo"]
        self.wh = [[w - alpha * d for w, d in zip(bw, bd)] for bw, bd in zip(self.wh, g["wh"])]
        self.bh = [b - alpha * d for b, d in zip(self.bh, g["bh"])]

    def galat(self):
        """Rata-rata kuadrat galat, dihitung seperti praktikum (dinamai SSE di sana)."""
        return sum((t - self.maju(x)[1]) ** 2 for x, t in zip(X, T)) / len(X)

def latih(jst, alpha, epoch, target=0.001, catat=()):
    for e in range(1, epoch + 1):
        total = 0.0
        for x, t in zip(X, T):
            total += (t - jst.maju(x)[1]) ** 2           # galat sebelum bobot diubah
            jst.langkah(x, t, alpha)
        rata = total / len(X)
        if e in catat:
            print("  epoch " + format(e, ">4") + "  galat " + format(rata, ".6f")
                  + "  maks|w_out| " + format(max(abs(w) for w in jst.wo), ".1e")
                  + "  maks|w_hid| " + format(max(abs(w) for r in jst.wh for w in r), ".1e"))
        if rata < target:
            return e, rata
    return epoch, rata

def dari_log():
    # bobot awal yang tercatat di hasilBackpropagation.txt praktikum
    return Jaringan([[0.49928056, 0.50532607], [0.06912749, 0.48391898]],
                    [0.87697222, 0.21204099], [0.0478671, 0.24244272], 0.99127162)

# --------------------------------------------
# 1. Mengulang run praktikum dari bobot awal yang sama
# --------------------------------------------
print("--- ulang run praktikum: alpha 0.3, maks 1000 epoch ---")
jst = dari_log()
e, rata = latih(jst, 0.3, 1000, catat=(1, 10, 50, 100, 1000))
print("  berhenti di epoch " + str(e) + ", galat " + format(rata, ".10f"))
for x, t in zip(X, T):
    y = jst.maju(x)[1]
    print("  " + format(str(x), "<9") + "target " + format(t, ">2") + "  keluaran "
          + format(y, "+.4f") + ("  benar" if y * t > 0 else "  SALAH"))

# --------------------------------------------
# 2. Pemeriksaan gradien: apakah rumus backprop-nya benar?
# --------------------------------------------
print("\n--- gradien backprop vs gradien numerik (data (1, 1)) ---")
jst = dari_log()
g = jst.gradien(X[0], T[0])
eps = 1e-6
def numerik(ubah):
    def E(delta):
        salin = Jaringan([r[:] for r in jst.wh], jst.bh[:], jst.wo[:], jst.bo)
        ubah(salin, delta)
        return 0.5 * (T[0] - salin.maju(X[0])[1]) ** 2
    return (E(eps) - E(-eps)) / (2 * eps)

def geser_wo(j):
    def f(s, d): s.wo[j] += d
    return f
def geser_wh(i, j):
    def f(s, d): s.wh[i][j] += d
    return f
def geser_bo(s, d): s.bo += d

baris = [("w_out[0]", g["wo"][0], numerik(geser_wo(0))),
         ("w_out[1]", g["wo"][1], numerik(geser_wo(1))),
         ("b_out", g["bo"], numerik(geser_bo)),
         ("w_hid[0][0]", g["wh"][0][0], numerik(geser_wh(0, 0))),
         ("w_hid[1][1]", g["wh"][1][1], numerik(geser_wh(1, 1)))]
selisih = 0.0
for nama, a, n in baris:
    selisih = max(selisih, abs(a - n))
    print("  " + format(nama, "<12") + "backprop " + format(a, "+.8f") + "  numerik " + format(n, "+.8f"))
print("  selisih terbesar: " + format(selisih, ".1e") + "  -> rumusnya benar")

# --------------------------------------------
# 3. Laju belajar lain, bobot awal yang sama
# --------------------------------------------
print("\n--- bobot awal yang sama, laju belajar lain ---")
for alpha in [0.3, 0.1, 0.05]:
    jst = dari_log()
    e, rata = latih(jst, alpha, 1000)
    benar = sum(1 for x, t in zip(X, T) if jst.maju(x)[1] * t > 0)
    print("  alpha " + format(alpha, "<5") + "galat " + format(rata, ".4f")
          + "  benar " + str(benar) + " dari 4"
          + "  maks|w_out| " + format(max(abs(w) for w in jst.wo), ".1e"))

# --------------------------------------------
# 4. Bobot awal acak: seberapa sering pelatihan berhasil?
# --------------------------------------------
print("\n--- 200 bobot awal acak U(0,1), alpha 0.3, maks 1000 epoch ---")
for n in [2, 4]:
    hasil = {"berhasil": 0, "mati": 0, "terjebak": 0}
    for seed in range(200):
        acak = random.Random(seed).random
        jst = Jaringan([[acak() for _ in range(n)] for _ in range(2)],
                       [acak() for _ in range(n)], [acak() for _ in range(n)], acak())
        e, rata = latih(jst, 0.3, 1000)
        if rata < 0.001:
            hasil["berhasil"] += 1
        elif max(abs(w) for w in jst.wo) < 1e-6:
            hasil["mati"] += 1
        else:
            hasil["terjebak"] += 1
    print("  " + str(n) + " neuron tersembunyi: " + ", ".join(
        k + " " + str(v) for k, v in hasil.items()))` },
  output: `--- ulang run praktikum: alpha 0.3, maks 1000 epoch ---
  epoch    1  galat 1.614005  maks|w_out| 3.0e-01  maks|w_hid| 5.2e-01
  epoch   10  galat 1.506189  maks|w_out| 2.3e-01  maks|w_hid| 3.6e-01
  epoch   50  galat 1.328310  maks|w_out| 2.6e-04  maks|w_hid| 5.8e-04
  epoch  100  galat 1.328309  maks|w_out| 3.0e-08  maks|w_hid| 6.5e-08
  epoch 1000  galat 1.328309  maks|w_out| 1.5e-79  maks|w_hid| 3.2e-79
  berhenti di epoch 1000, galat 1.3283094971
  (1, 1)   target -1  keluaran -0.0327  benar
  (1, -1)  target  1  keluaran -0.0327  SALAH
  (-1, 1)  target  1  keluaran -0.0327  SALAH
  (-1, -1) target -1  keluaran -0.0327  benar

--- gradien backprop vs gradien numerik (data (1, 1)) ---
  w_out[0]    backprop +0.47362422  numerik +0.47362422
  w_out[1]    backprop +0.44147896  numerik +0.44147896
  b_out       backprop +0.52932178  numerik +0.52932178
  w_hid[0][0] backprop +0.00505162  numerik +0.00505162
  w_hid[1][1] backprop +0.03905942  numerik +0.03905942
  selisih terbesar: 1.8e-10  -> rumusnya benar

--- bobot awal yang sama, laju belajar lain ---
  alpha 0.3  galat 1.3283  benar 2 dari 4  maks|w_out| 1.5e-79
  alpha 0.1  galat 0.6851  benar 3 dari 4  maks|w_out| 1.6e+00
  alpha 0.05 galat 0.5881  benar 3 dari 4  maks|w_out| 1.4e+00

--- 200 bobot awal acak U(0,1), alpha 0.3, maks 1000 epoch ---
  2 neuron tersembunyi: berhasil 182, mati 8, terjebak 10
  4 neuron tersembunyi: berhasil 195, mati 0, terjebak 5`,

  kompleksitas: {
    tabel: [
      { operasi: 'Satu lintasan maju', waktu: 'O(W) untuk W bobot', memori: 'O(neuron) untuk menyimpan aktivasi' },
      { operasi: 'Satu lintasan mundur (backprop)', waktu: 'O(W), sekitar sama dengan lintasan maju', memori: 'O(neuron) delta' },
      { operasi: 'Gradien numerik semua bobot', waktu: 'O(W²): dua lintasan maju per bobot', memori: 'O(W)' },
      { operasi: 'Satu epoch', waktu: 'O(N × W) untuk N data', memori: 'O(W)' }
    ],
    intuisi: `Kekuatan backpropagation adalah biayanya: semua turunan didapat dalam satu lintasan mundur yang biayanya kira-kira sama dengan satu lintasan maju. Tanpa itu, melatih jaringan besar dengan gradien numerik akan butuh waktu sebanding dengan kuadrat jumlah bobot.

Harga yang dibayar: aktivasi setiap neuron dari lintasan maju harus disimpan sampai lintasan mundur selesai, karena rumus delta membutuhkannya. Pada jaringan kecil ini tidak terasa; pada jaringan besar, memori untuk aktivasi sering lebih besar dari memori untuk bobot.`
  },

  proyek: [
    {
      nama: 'Backpropagation XOR (Praktikum KB Pertemuan 6)',
      isi: `Analisis kenapa run praktikum mati sudah dibahas di atas. Bagian ini mencatat tiga hal kecil dari lognya yang layak ditiru dan diperbaiki:

- **Layak ditiru**: log mencatat bobot awal. Kodenya tidak memakai seed, jadi tanpa catatan itu run yang gagal tidak akan pernah bisa diulang dan diperiksa.
- **Label**: angka yang ditulis sebagai "SSE" sebenarnya total kuadrat galat dibagi 4 (MSE). SSE run ini 5,31, bukan 1,33. Target 0,001 di kode juga berlaku untuk MSE.
- **Aturan berhenti**: galat sudah tidak berubah lebih dari 10⁻⁶ sejak **epoch 45**, tetapi pelatihan baru berhenti di epoch 1000. Karena setiap langkah ditulis ke berkas, lognya mencapai 173.045 baris, dan hampir semuanya mencatat jaringan yang sudah mati. Aturan "berhenti bila galat tidak turun lebih dari 10⁻⁶ selama 20 epoch" akan menghemat sekitar 930 epoch.

Pengulangan 500 run dengan bobot awal acak berentang sama (dihitung untuk catatan ini) memberi 443 run berhasil, dengan median 388 epoch. Run praktikum termasuk sekitar 11% yang gagal, jadi menjalankan ulang dengan seed lain adalah obat paling murah.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap pelatihan selesai hanya karena program berhenti tanpa galat.',
      kenapa: 'Program berhenti karena target galat tercapai atau karena batas epoch habis. Run praktikum berhenti di epoch 1000 dengan galat 1,33, jauh di atas target 0,001.',
      benar: 'Baca alasan berhenti dan galat akhir, lalu periksa keluaran untuk setiap data.'
    },
    {
      salah: 'Menyimpulkan kodenya salah ketika satu run pelatihan gagal.',
      kenapa: 'Backpropagation yang benar pun bisa gagal dari bobot awal yang buruk. Dari 200 bobot awal acak, 8 mati seperti run praktikum walaupun rumusnya sama.',
      benar: 'Periksa gradien secara numerik dulu. Kalau cocok, ulangi pelatihan dengan beberapa benih acak sebelum mengubah kode.'
    },
    {
      salah: 'Menurunkan laju belajar untuk memperbaiki run yang gagal dari bobot awal yang sama.',
      kenapa: 'Laju kecil mencegah jaringan mati, tetapi dari bobot awal yang sama jaringan tetap terjebak dengan 3 dari 4 jawaban benar.',
      benar: 'Ganti bobot awalnya, atau tambah neuron tersembunyi supaya lebih banyak titik awal yang berhasil.'
    },
    {
      salah: 'Memanggil turunan tanh 1 − x² dengan nilai sebelum aktivasi.',
      kenapa: 'Rumus itu hanya benar kalau x sudah berupa keluaran tanh. Dengan nilai sebelum aktivasi, gradiennya salah dan pelatihan kacau tanpa pesan galat.',
      benar: 'Hitung turunan dari keluaran aktivasi, seperti deriv_bi_sigmoid(y) di kode praktikum, atau pakai 1 − tanh(x)² kalau yang tersedia nilai sebelum aktivasi.'
    },
    {
      salah: 'Tidak menetapkan benih acak saat membuat bobot awal.',
      kenapa: 'Setiap run memakai bobot awal berbeda, sehingga run yang gagal tidak bisa diulang untuk diselidiki.',
      benar: 'Tetapkan benih acak di awal program, atau setidaknya catat bobot awal seperti yang dilakukan log praktikum.'
    },
    {
      salah: 'Menyebut rata-rata kuadrat galat sebagai SSE.',
      kenapa: 'Kode praktikum membagi total kuadrat galat dengan jumlah data, sehingga yang dihitung sebenarnya rata-rata. SSE yang sebenarnya empat kali lebih besar, dan target 0,001 berarti hal yang berbeda.',
      benar: 'Namai sesuai yang dihitung: SSE untuk jumlah, MSE untuk rata-rata, dan tulis target galatnya dengan ukuran yang sama.'
    }
  ],

  analogi: `Bayangkan **tim dapur tiga lapis** yang memasak satu hidangan: juru belanja memilih bahan, koki meracik bumbu, dan kepala dapur menyajikan.

Tamu mencicipi dan bilang hidangannya terlalu asin. **Backpropagation** adalah cara menyalahkan dengan adil. Kepala dapur dinilai dulu: seberapa besar sajiannya menambah asin. Lalu teguran diteruskan ke koki, sebanding dengan **seberapa besar kepala dapur memakai racikan koki itu**. Lalu ke juru belanja, sebanding dengan seberapa besar koki memakai bahannya.

Sekarang bayangkan kepala dapur, karena bingung, berhenti memakai racikan kedua koki sama sekali — ia menyajikan dari persediaannya sendiri. Teguran untuk koki menjadi nol, karena racikan mereka tidak lagi dipakai. Koki berhenti belajar. Kepala dapur tidak pernah melihat racikan yang membaik, jadi terus tidak memakainya. Dapur itu **mati**: setiap tamu mendapat hidangan yang sama, apa pun pesanannya. Itulah run praktikum setelah epoch 50.

**Pemeriksaan gradien** seperti inspektur yang, alih-alih percaya pada aturan pembagian teguran, benar-benar menambah sejumput garam di satu tahap dan mencicipi hasilnya. Kalau hasil cicipannya cocok dengan perhitungan teguran, aturannya benar.`,

  latihan: [
    'Turunkan δ_y dan δ_h untuk aktivasi sigmoid biner 1 / (1 + e^(−x)), yang turunannya y(1 − y).',
    'Buka log hasilBackpropagation.txt dan cari epoch pertama saat bobot keluaran terbesar lebih kecil dari 0,01.',
    'Ubah program supaya bobot awal diacak dari rentang −1 sampai 1, lalu hitung ulang berhasil, mati, dan terjebak dari 200 benih.',
    'Tukar urutan pembaruan w_output dan perhitungan error_h, lalu jalankan pemeriksaan gradien. Jelaskan hasilnya.',
    'Panggil turunan tanh dengan nilai sebelum aktivasi, lalu bandingkan grafik galatnya dengan versi yang benar.',
    'Ganti target ±1 menjadi ±0,9, lalu bandingkan jumlah epoch yang dibutuhkan untuk mencapai target galat.',
    'Ubah pembaruan online menjadi batch: jumlahkan gradien keempat data dulu, baru perbarui bobot sekali per epoch.',
    'Hitung jumlah t · x₁, t · x₂, dan t · x₁x₂ untuk data XOR bipolar, lalu jelaskan hubungannya dengan runtuhnya bobot keluaran.',
    'Tambahkan pemantauan besar bobot keluaran ke kode praktikum dan hentikan pelatihan lebih awal bila bobot itu mendekati nol.',
    'Jalankan kode praktikum tiga kali tanpa benih tetap dan catat alasan berhenti setiap run.'
  ],
  kunci: [
    {
      petunjuk: 'Langkahnya sama seperti tanh. Yang diganti hanya turunannya: 1 − y² menjadi y(1 − y).',
      jawab: `Galat E = ½ (t − y)², dengan y = σ(z), z = Σ hⱼwⱼ + b.

**Delta keluaran:**

−∂E/∂z = (t − y) · ∂y/∂z = **δ_y = (t − y) · y(1 − y)**

**Delta tersembunyi:** neuron h memengaruhi z sebesar w, dan h = σ(zₕ).

**δ_h = δ_y · w · h(1 − h)**

Pembaruannya tidak berubah: w bertambah α · h · δ_y, dan bobot tersembunyi bertambah α · x · δ_h.

Perhatikan besarnya. y(1 − y) paling tinggi **0,25**, sedangkan 1 − y² paling tinggi 1. Setiap lapisan sigmoid mengecilkan sinyal belajarnya paling sedikit empat kali. Itu asal mula masalah *vanishing gradient*.

Targetnya juga harus 0 dan 1, bukan −1 dan 1, karena sigmoid tidak pernah menghasilkan angka negatif.`
    },
    {
      petunjuk: 'Di log, cari baris dengan kedua bobot keluaran yang nilai mutlaknya di bawah 0,01. Program ini mengulang run yang sama.',
      bahasa: 'python',
      kode: `import math

DATA = [((1, 1), -1), ((1, -1), 1), ((-1, 1), 1), ((-1, -1), -1)]
wh, bh = [[0.49928056, 0.50532607], [0.06912749, 0.48391898]], [0.87697222, 0.21204099]
wo, bo, a = [0.0478671, 0.24244272], 0.99127162, 0.3           # bobot awal dari log praktikum

for epoch in range(1, 1001):
    for x, t in DATA:
        h = [math.tanh(x[0] * wh[0][j] + x[1] * wh[1][j] + bh[j]) for j in range(2)]
        y = math.tanh(h[0] * wo[0] + h[1] * wo[1] + bo)
        dy = (t - y) * (1 - y * y)
        dh = [dy * wo[j] * (1 - h[j] ** 2) for j in range(2)]
        wo = [wo[j] + a * dy * h[j] for j in range(2)]
        bo += a * dy
        wh = [[wh[i][j] + a * x[i] * dh[j] for j in range(2)] for i in range(2)]
        bh = [bh[j] + a * dh[j] for j in range(2)]
    if epoch in (10, 20, 30, 40):
        print(f"epoch {epoch}: bobot keluaran terbesar {max(map(abs, wo)):.5f}")
    if max(map(abs, wo)) < 0.01:
        print("pertama di bawah 0,01: epoch", epoch, f"({max(map(abs, wo)):.5f})")
        break`,
      keluaran: `epoch 10: bobot keluaran terbesar 0.22574
epoch 20: bobot keluaran terbesar 0.09801
pertama di bawah 0,01: epoch 28 (0.00890)`,
      catatan: 'Jadi nasib jaringannya sudah ditentukan jauh sebelum epoch 1000. Sisa pelatihannya tidak mengubah apa pun, karena sinyal belajar untuk lapisan tersembunyi dikalikan dengan bobot yang hampir nol.'
    },
    {
      petunjuk: 'Ganti cara mengisi bobot awal, lalu ulangi klasifikasi yang sama untuk benih 0 sampai 199.',
      bahasa: 'python',
      kode: `import math, random

DATA = [((1, 1), -1), ((1, -1), 1), ((-1, 1), 1), ((-1, -1), -1)]

def latih(wh, bh, wo, bo, a=0.3, maks=1000):
    n = range(len(bh))
    for _ in range(maks):
        galat = 0
        for (p, q), t in DATA:
            h = [math.tanh(p * wh[0][j] + q * wh[1][j] + bh[j]) for j in n]
            y = math.tanh(sum(h[j] * wo[j] for j in n) + bo)
            galat += (t - y) ** 2 / 4
            dy = (t - y) * (1 - y * y)
            dh = [dy * wo[j] * (1 - h[j] ** 2) for j in n]
            wo = [wo[j] + a * dy * h[j] for j in n]
            bo += a * dy
            wh = [[wh[0][j] + a * p * dh[j] for j in n], [wh[1][j] + a * q * dh[j] for j in n]]
            bh = [bh[j] + a * dh[j] for j in n]
        if galat < 0.001:
            return "berhasil"
    return "mati" if max(map(abs, wo)) < 1e-6 else "terjebak"

for nama, bawah in (("0 sampai 1", 0), ("-1 sampai 1", -1)):
    hasil = {"berhasil": 0, "mati": 0, "terjebak": 0}
    for benih in range(200):
        r = random.Random(benih)
        acak = lambda: r.uniform(bawah, 1)
        hasil[latih([[acak(), acak()], [acak(), acak()]], [acak(), acak()], [acak(), acak()], acak())] += 1
    print(f"{nama:<12}", hasil)`,
      keluaran: `0 sampai 1   {'berhasil': 182, 'mati': 8, 'terjebak': 10}
-1 sampai 1  {'berhasil': 138, 'mati': 14, 'terjebak': 48}`,
      catatan: `Baris pertama harus sama dengan tabel di materi. Kalau tidak sama, ada yang berbeda pada programmu, dan perbandingannya belum bisa dipercaya.

Hasilnya mungkin mengejutkan: rentang yang simetris malah **lebih buruk** untuk jaringan ini, terutama karena lebih sering terjebak.

Dugaan yang masuk akal: jaringan dengan dua neuron punya sedikit sekali cara menyelesaikan XOR. Kalau semua bobot awalnya positif, kedua neuron sudah mengarah sama dan tinggal berbeda biasnya, dan itu dekat dengan salah satu penyelesaian. Dugaan ini belum dibuktikan oleh program di atas.

Pelajarannya: nasihat umum seperti "pakai bobot awal simetris" tetap harus diuji pada kasusmu.`
    },
    {
      petunjuk: 'δ_h harus memakai bobot keluaran yang LAMA. Apa yang dipakainya kalau urutannya ditukar?',
      bahasa: 'python',
      kode: `import math

x, t, a = (1, 1), -1, 0.3
wh, bh, wo, bo = [[0.4993, 0.5053], [0.0691, 0.4839]], [0.8770, 0.2120], [0.0479, 0.2424], 0.9913

def E(w00):
    h = [math.tanh(x[0] * (w00 if j == 0 else wh[0][j]) + x[1] * wh[1][j] + bh[j]) for j in range(2)]
    return 0.5 * (t - math.tanh(h[0] * wo[0] + h[1] * wo[1] + bo)) ** 2

numerik = (E(wh[0][0] + 1e-6) - E(wh[0][0] - 1e-6)) / 2e-6
h = [math.tanh(x[0] * wh[0][j] + x[1] * wh[1][j] + bh[j]) for j in range(2)]
y = math.tanh(h[0] * wo[0] + h[1] * wo[1] + bo)
dy = (t - y) * (1 - y * y)
wo_baru = wo[0] + a * dy * h[0]
for nama, w in (("urutan benar  (bobot lama)", wo[0]), ("urutan ditukar (bobot baru)", wo_baru)):
    print(f"{nama:<28} {-dy * w * (1 - h[0] ** 2) * x[0]:+.6f}")
print(f"{'gradien numerik':<28} {numerik:+.6f}")`,
      keluaran: `urutan benar  (bobot lama)   +0.005055
urutan ditukar (bobot baru)  -0.009939
gradien numerik              +0.005055`,
      catatan: `Dengan urutan ditukar, bahkan **tandanya** terbalik. Bobot tersembunyinya digeser ke arah yang memperbesar galat.

Kesalahan ini berbahaya karena programnya tetap berjalan dan kadang tetap berhasil belajar. Tanpa pemeriksaan gradien, kamu hanya akan merasa pelatihannya "agak susah".`
    },
    {
      petunjuk: 'Turunan tanh adalah 1 − tanh²(z). Yang salah menghitung 1 − z². Berapa nilainya kalau z = 3?',
      bahasa: 'python',
      kode: `import math, random

DATA = [((1, 1), -1), ((1, -1), 1), ((-1, 1), 1), ((-1, -1), -1)]

def latih(benih, benar, a=0.3, maks=300, n=range(2)):
    r = random.Random(benih)
    wh, bh, wo, bo = [[r.random(), r.random()], [r.random(), r.random()]], [r.random(), r.random()], [r.random(), r.random()], r.random()
    galat = []
    for _ in range(maks):
        galat.append(0)
        for (p, q), t in DATA:
            zh = [p * wh[0][j] + q * wh[1][j] + bh[j] for j in n]
            h = [math.tanh(z) for z in zh]
            zy = sum(h[j] * wo[j] for j in n) + bo
            y = math.tanh(zy)
            galat[-1] += (t - y) ** 2 / 4
            if abs(zy) > 1e50 or max(map(abs, zh)) > 1e50:
                return galat, True                                # angkanya meledak
            dy = (t - y) * (1 - (y if benar else zy) ** 2)
            dh = [dy * wo[j] * (1 - (h[j] if benar else zh[j]) ** 2) for j in n]
            wo = [wo[j] + a * dy * h[j] for j in n]
            bo += a * dy
            wh = [[wh[0][j] + a * p * dh[j] for j in n], [wh[1][j] + a * q * dh[j] for j in n]]
            bh = [bh[j] + a * dh[j] for j in n]
    return galat, False

for nama, benar in (("1 - y^2", True), ("1 - z^2", False)):
    galat, _ = latih(1, benar)
    print(f"{nama}: epoch 1-3 {[round(g, 2) for g in galat[:3]]}, terakhir {galat[-1]:.3f} di epoch {len(galat)}")
    print("   meledak:", sum(latih(b, benar)[1] for b in range(100)), "dari 100 bobot awal")`,
      keluaran: `1 - y^2: epoch 1-3 [1.25, 1.11, 1.03], terakhir 0.002 di epoch 300
   meledak: 0 dari 100 bobot awal
1 - z^2: epoch 1-3 [1.74, 0.95, 4.0], terakhir 2.000 di epoch 4
   meledak: 99 dari 100 bobot awal`,
      catatan: `Turunan yang benar selalu di antara 0 dan 1. Versi yang salah menghasilkan **1 − 3² = −8** untuk z = 3: tandanya terbalik, dan besarnya delapan kali lipat. Bobotnya melompat menjauh, z makin besar, lalu lompatan berikutnya lebih besar lagi.

Di grafik, versi yang benar turun menuju nol. Versi yang salah naik turun beberapa epoch, lalu berhenti di 2 atau 4, karena semua keluarannya terkunci di +1 atau −1.`
    },
    {
      petunjuk: 'tanh tidak pernah mencapai 1. Berapa bobot yang dibutuhkan untuk mendekatinya, dibandingkan dengan 0,9?',
      bahasa: 'python',
      kode: `import math, random

def latih(benih, sasaran, a=0.3, maks=3000, n=range(2)):
    r = random.Random(benih)
    wh, bh, wo, bo = [[r.random(), r.random()], [r.random(), r.random()]], [r.random(), r.random()], [r.random(), r.random()], r.random()
    for e in range(1, maks + 1):
        galat = 0
        for p, q in ((1, 1), (1, -1), (-1, 1), (-1, -1)):
            t = -sasaran * p * q
            h = [math.tanh(p * wh[0][j] + q * wh[1][j] + bh[j]) for j in n]
            y = math.tanh(sum(h[j] * wo[j] for j in n) + bo)
            galat += (t - y) ** 2 / 4
            dy = (t - y) * (1 - y * y)
            dh = [dy * wo[j] * (1 - h[j] ** 2) for j in n]
            wo = [wo[j] + a * dy * h[j] for j in n]
            bo += a * dy
            wh = [[wh[0][j] + a * p * dh[j] for j in n], [wh[1][j] + a * q * dh[j] for j in n]]
            bh = [bh[j] + a * dh[j] for j in n]
        if galat < 0.001:
            return e, max(map(abs, wo))
    return None

for sasaran in (1.0, 0.9):
    hasil = [h for h in (latih(b, sasaran) for b in range(20)) if h]
    epoch = sorted(h[0] for h in hasil)
    print(f"target {sasaran}: berhasil {len(hasil)} dari 20, median {epoch[len(epoch) // 2]} epoch, bobot keluaran terbesar rata-rata {sum(h[1] for h in hasil) / len(hasil):.1f}")`,
      keluaran: `target 1.0: berhasil 19 dari 20, median 385 epoch, bobot keluaran terbesar rata-rata 2.4
target 0.9: berhasil 19 dari 20, median 82 epoch, bobot keluaran terbesar rata-rata 1.7`,
      catatan: `Untuk menghasilkan 1 tepat, tanh butuh masukan tak hingga, sehingga bobotnya terus didorong membesar sementara gradiennya makin kecil. Nilai 0,9 bisa dicapai dengan masukan 1,47, di daerah yang gradiennya masih 0,19.

Jawabannya tetap bisa dibaca seperti semula, karena yang dilihat tandanya: positif atau negatif.`
    },
    {
      petunjuk: 'Kumpulkan dulu gradien keempat data memakai bobot yang sama, baru ubah bobotnya sekali.',
      bahasa: 'python',
      kode: `import math, random

DATA = [((1, 1), -1), ((1, -1), 1), ((-1, 1), 1), ((-1, -1), -1)]

def latih(benih, batch, a=0.3, maks=3000):
    r = random.Random(benih)
    w = [r.random() for _ in range(9)]               # 0-3 masukan, 4-5 bias tersembunyi, 6-7 keluaran, 8 bias keluaran
    for e in range(1, maks + 1):
        galat, jumlah = 0, [0] * 9
        for (p, q), t in DATA:
            h = [math.tanh(p * w[j] + q * w[2 + j] + w[4 + j]) for j in (0, 1)]
            y = math.tanh(h[0] * w[6] + h[1] * w[7] + w[8])
            galat += (t - y) ** 2 / 4
            dy = (t - y) * (1 - y * y)
            d = [dy * w[6 + j] * (1 - h[j] ** 2) for j in (0, 1)]
            g = [p * d[0], p * d[1], q * d[0], q * d[1], d[0], d[1], dy * h[0], dy * h[1], dy]
            if batch:
                jumlah = [u + v for u, v in zip(jumlah, g)]
            else:
                w = [u + a * v for u, v in zip(w, g)]
        if batch:
            w = [u + a * v for u, v in zip(w, jumlah)]
        if galat < 0.001:
            return e
    return None

for batch in (False, True):
    epoch = sorted(e for e in (latih(b, batch) for b in range(40)) if e)
    print("batch " if batch else "online", f"berhasil {len(epoch)} dari 40, median {epoch[len(epoch) // 2]} epoch")`,
      keluaran: `online berhasil 37 dari 40, median 385 epoch
batch  berhasil 39 dari 40, median 377 epoch`,
      catatan: `**Online** mengubah bobot empat kali per epoch, dan setiap data melihat bobot yang sudah diubah data sebelumnya. Urutan datanya ikut berpengaruh.

**Batch** mengubah bobot sekali dengan arah yang benar-benar turunan galat total, sehingga jalannya lebih mulus dan tidak bergantung pada urutan.

Untuk soal sekecil ini, hasil keduanya hampir sama. Kebanyakan pelatihan sungguhan memakai jalan tengahnya, *mini-batch*, misalnya 32 data sekali.`
    },
    {
      petunjuk: 'Kalikan target dengan setiap calon pola, lalu jumlahkan keempat datanya.',
      jawab: `| x₁ | x₂ | t | t · x₁ | t · x₂ | t · x₁x₂ |
|---|---|---|---|---|---|
| 1 | 1 | −1 | −1 | −1 | −1 |
| 1 | −1 | 1 | 1 | −1 | −1 |
| −1 | 1 | 1 | −1 | 1 | −1 |
| −1 | −1 | −1 | 1 | 1 | −1 |
| | | **jumlah** | **0** | **0** | **−4** |

Target sama sekali tidak berhubungan dengan x₁ atau x₂ sendiri-sendiri. Seluruh informasinya ada di **hasil kalinya**, dan hubungannya sempurna: t = −x₁x₂.

**Hubungannya dengan runtuhnya bobot:** di awal, neuron tersembunyi masih hampir linear, sehingga isinya campuran x₁ dan x₂. Keduanya tidak membantu menebak target, jadi arah penurunan galat yang terbaik untuk bobot keluaran adalah **menuju nol**. Kalau ia sampai di sana sebelum neuron tersembunyi sempat membentuk pola x₁x₂, sinyal belajarnya habis.`
    },
    {
      petunjuk: 'Periksa di akhir setiap epoch: kalau bobot keluaran terbesar sangat kecil, menunggu tidak ada gunanya.',
      jawab: `Tambahan pada kode praktikum, di akhir setiap epoch:

\`if np.max(np.abs(w_output)) < 0.01: alasan = "bobot keluaran mati"; break\`

Program ini mencobanya pada 200 bobot awal:`,
      bahasa: 'python',
      kode: `import math, random

DATA = [((1, 1), -1), ((1, -1), 1), ((-1, 1), 1), ((-1, -1), -1)]

def latih(benih, pantau, a=0.3, maks=1000, n=range(2)):
    r = random.Random(benih)
    wh, bh, wo, bo = [[r.random(), r.random()], [r.random(), r.random()]], [r.random(), r.random()], [r.random(), r.random()], r.random()
    for e in range(1, maks + 1):
        galat = 0
        for (p, q), t in DATA:
            h = [math.tanh(p * wh[0][j] + q * wh[1][j] + bh[j]) for j in n]
            y = math.tanh(sum(h[j] * wo[j] for j in n) + bo)
            galat += (t - y) ** 2 / 4
            dy = (t - y) * (1 - y * y)
            dh = [dy * wo[j] * (1 - h[j] ** 2) for j in n]
            wo = [wo[j] + a * dy * h[j] for j in n]
            bo += a * dy
            wh = [[wh[0][j] + a * p * dh[j] for j in n], [wh[1][j] + a * q * dh[j] for j in n]]
            bh = [bh[j] + a * dh[j] for j in n]
        if galat < 0.001:
            return "target tercapai", e
        if pantau and max(map(abs, wo)) < 0.01:
            return "bobot keluaran mati", e
    return "epoch habis", e

keliru, mati = 0, []
for b in range(200):
    alasan, e = latih(b, True)
    if alasan == "bobot keluaran mati":
        mati.append(e)
        keliru += latih(b, False)[0] == "target tercapai"
print("dihentikan lebih awal:", len(mati), "run, paling lambat di epoch", max(mati))
print("yang sebenarnya masih bisa berhasil:", keliru)`,
      keluaran: `dihentikan lebih awal: 8 run, paling lambat di epoch 28
yang sebenarnya masih bisa berhasil: 0`,
      catatan: `Yang penting bukan hanya berhenti lebih cepat, tetapi **alasannya tercatat**. "Epoch habis" membuat orang menambah epoch. "Bobot keluaran mati" membuat orang mengganti bobot awal.

Selalu periksa juga baris terakhir: apakah penghentian ini pernah membuang run yang sebenarnya masih bisa berhasil?`
    },
    {
      petunjuk: `Hapus baris \`np.random.seed(...)\`, lalu catat epoch terakhir dan pesan berhentinya.`,
      jawab: `Hasilmu akan berbeda dari orang lain, dan itu maksud latihannya. Tabel yang diisi:

| Run | Epoch terakhir | Galat akhir | Alasan berhenti |
|---|---|---|---|
| 1 | | | target tercapai, atau epoch habis |
| 2 | | | |
| 3 | | | |

Yang bisa diharapkan, dari 200 percobaan di materi: berhasil 182, mati 8, terjebak 10. Jadi peluang satu run berhasil sekitar 91 persen, dan peluang **ketiganya** berhasil 0,91³ = **75 persen**.

Artinya satu dari empat orang akan melihat paling sedikit satu kegagalan. Kalau ketigamu berhasil, jangan simpulkan bahwa jaringannya selalu berhasil. Tiga run terlalu sedikit untuk itu.

Untuk laporan, pakai benih tetap supaya orang lain bisa mengulanginya, lalu laporkan hasil dari beberapa benih, bukan satu yang terbaik.`
    }
  ]
});


TOPICS.push({
  id: 'kb-cnn',
  judul: 'Convolutional Neural Network (CNN)',
  kategori: 'kecerdasan-buatan',
  tag: ['CNN', 'konvolusi', 'pooling', 'ReLU', 'softmax', 'Keras', 'klasifikasi citra', 'validation split'],
  ringkas: 'Kenapa jaringan untuk gambar memakai kernel kecil yang dipakai ulang — dan kenapa 99,5% parameter model batu-gunting-kertas praktikum justru ada di satu lapisan yang bukan konvolusi.',

  fungsi: `**Memahami apa yang dikerjakan setiap lapisan CNN, menghitung bentuk keluaran dan jumlah parameternya sendiri, dan mengenali jebakan pada kode pelatihan citra dengan Keras.**

Praktikum KB pertemuan 8 melatih CNN untuk mengenali gambar tangan batu, gunting, dan kertas dengan TensorFlow. Kodenya pendek — satu blok \`Sequential\` berisi sembilan lapisan — tetapi setiap angka di dalamnya menentukan ukuran model, dan beberapa baris di sekitarnya menyimpan jebakan yang tidak menimbulkan galat.

Terpakai di:

- **Klasifikasi citra** — mengenali jenis penyakit daun, tulisan tangan, rambu lalu lintas, atau produk di rak
- **Deteksi dan segmentasi** — model yang menemukan letak objek juga dibangun dari lapisan konvolusi
- **Memilih arsitektur** — memperkirakan ukuran model dan memori yang dibutuhkan sebelum melatih
- **Membaca model.summary()** — memahami asal angka di setiap barisnya

Yang paling penting: **konvolusi hemat karena berbagi bobot.** Satu kernel 3 × 3 dipakai di setiap posisi gambar. Lapisan yang tidak berbagi bobot — Dense setelah Flatten — adalah tempat parameter meledak.`,

  feynman: {
    inti: `CNN membaca gambar seperti **menyapu dengan senter kecil**: satu filter kecil digeser ke seluruh gambar, menyala ketika menemukan pola tertentu (tepi, lengkung, tekstur). Karena filter yang sama dipakai di semua tempat, jumlah bobotnya kecil.

Lapisan-lapisan berikutnya menggabungkan pola kecil menjadi pola besar: tepi menjadi jari, jari menjadi bentuk tangan. Di akhir, lapisan Dense memutuskan kelasnya.

Hal yang sering mengejutkan: bagian "pintar" (konvolusi) justru murah, sedangkan sambungan terakhir dari peta fitur ke lapisan Dense bisa memakan hampir seluruh parameter dan memori model.`,
    istilah: [
      { awam: 'senter kecil yang digeser', teknis: 'filter / kernel konvolusi' },
      { awam: 'filter yang sama di semua tempat', teknis: 'weight sharing' },
      { awam: 'meringkas area kecil', teknis: 'max pooling' },
      { awam: 'meratakan peta fitur', teknis: 'Flatten' },
      { awam: 'data yang benar-benar baru', teknis: 'test set' }
    ],
    uji: [
      'Berapa megabyte bobot model 19 juta parameter dalam float32?',
      'Kenapa gambar 300 × 300 diperkecil menjadi 150 × 150 sebelum masuk model?',
      'Kenapa gambar dari sumber berbeda lebih jujur sebagai uji akhir daripada data validasi?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung bentuk keluaran dan jumlah parameter setiap lapisan CNN, menjelaskan apa yang dideteksi sebuah kernel, membaca urutan kelas dan probabilitas softmax dengan benar, dan membagi data latih dan validasi tanpa bias.',
    alat: ['Python 3 (program di bawah tanpa numpy)', 'TensorFlow dan Keras untuk melatih model sungguhan', 'Dataset batu-gunting-kertas dari praktikum'],
    langkah: [
      { judul: 'Hitung bentuk keluaran dengan tangan',
        isi: `Untuk Conv2D 3 × 3 tanpa padding, sisi gambar berkurang 2. Untuk MaxPooling2D 2 × 2, sisinya dibagi dua dan dibulatkan ke bawah. Hitung dari 150 × 150 × 3 sampai Flatten.` },
      { judul: 'Hitung parameter setiap lapisan',
        isi: `Conv2D: (3 × 3 × kanal masuk + 1) × jumlah filter. Dense: (masukan + 1) × jumlah neuron. Pooling dan Flatten tidak punya parameter. Bandingkan hasilmu dengan \`model.summary()\`.` },
      { judul: 'Cari lapisan terbesar',
        isi: `Hitung persentase parameter setiap lapisan terhadap total. Lapisan terbesar menentukan ukuran berkas model dan memori saat pelatihan.` },
      { judul: 'Periksa urutan kelas',
        isi: `Cetak \`train_generator.class_indices\`. Urutan kolom hasil \`model.predict\` mengikuti kamus itu, bukan urutan yang ditulis di komentar kode.` },
      { judul: 'Periksa isi data validasi',
        isi: `Cetak beberapa nama berkas dari \`validation_generator.filenames\`. Pastikan data validasi mewakili seluruh data, bukan satu kelompok berkas saja.` },
      { judul: 'Bandingkan dengan GlobalAveragePooling2D',
        isi: `Ganti \`Flatten()\` dengan \`GlobalAveragePooling2D()\`, lalu bandingkan jumlah parameter, waktu per epoch, dan akurasi validasi.` }
    ],
    cek: [
      'Hitunganmu untuk model praktikum sama dengan 19.035.203 parameter',
      'Kamu bisa menjelaskan kenapa satu kernel 3 × 3 cukup punya 10 parameter untuk gambar sebesar apa pun',
      'Kamu tahu kolom ke berapa dari hasil predict yang berarti batu',
      'Data validasimu diambil dari semua kelompok berkas, bukan hanya berkas dengan nama paling awal'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dari mana angka-angka di model.summary() berasal',

  konsep: `**Kenapa tidak cukup memakai Dense**

Gambar 150 × 150 berwarna berisi 67.500 angka. Kalau langsung disambungkan ke lapisan Dense 512 neuron, lapisan itu saja butuh **34.560.512** bobot — dan setiap bobot hanya melihat satu piksel di satu tempat. Pola yang sama, misalnya tepi jari, harus dipelajari ulang untuk setiap posisi di gambar.

CNN memakai dua gagasan untuk memecahkannya:

- **Keterhubungan lokal** — setiap neuron konvolusi hanya melihat jendela kecil, misalnya 3 × 3 piksel
- **Berbagi bobot** — jendela yang sama digeser ke seluruh gambar, memakai bobot yang sama di setiap posisi

**Konvolusi dengan tangan**

Kernel tepi tegak [−1, 0, 1] di setiap barisnya menjumlahkan piksel kanan dikurangi piksel kiri. Hasilnya pada gambar 6 × 6:

| Gambar | Baris pertama peta | Setelah ReLU dan pooling |
|---|---|---|
| kiri gelap, kanan terang | 0, 3, 3, 0 | semuanya 3 |
| kiri terang, kanan gelap | 0, −3, −3, 0 | semuanya 0 |
| tepi mendatar | 0, 0, 0, 0 | semuanya 0 |

Satu kernel mendeteksi **satu jenis pola**: tepi tegak dari gelap ke terang. Tepi sebaliknya menghasilkan angka negatif, dan ReLU membuangnya. Tepi mendatar tidak terdeteksi sama sekali. Karena itu lapisan konvolusi pertama praktikum punya **32 filter** — 32 kernel yang masing-masing belajar mendeteksi pola yang berbeda.

Kernel ini punya 9 bobot dan 1 bias, dipakai ulang di 16 posisi. Lapisan Dense yang memetakan 36 piksel ke 16 keluaran yang sama butuh 592 bobot.

**Model praktikum, lapis demi lapis**

Semua angka ini dihitung dengan rumus yang sama dengan yang dipakai Keras:

| Lapisan | Bentuk keluaran | Parameter |
|---|---|---|
| Conv2D 32 | 148 × 148 × 32 | 896 |
| MaxPooling2D | 74 × 74 × 32 | 0 |
| Conv2D 64 | 72 × 72 × 64 | 18.496 |
| MaxPooling2D | 36 × 36 × 64 | 0 |
| Conv2D 128 | 34 × 34 × 128 | 73.856 |
| MaxPooling2D | 17 × 17 × 128 | 0 |
| Flatten | 36.992 | 0 |
| Dense 512 | 512 | 18.940.416 |
| Dense 3 | 3 | 1.539 |
| **total** | | **19.035.203** |

Ketiga lapisan konvolusi bersama-sama cuma punya **93.248** parameter. Lapisan Dense 512 setelah Flatten punya **18.940.416 — 99,5% dari seluruh model.** Setiap satu dari 36.992 angka hasil Flatten tersambung ke setiap satu dari 512 neuron.

Mengganti Flatten dengan **GlobalAveragePooling2D** — yang merata-ratakan setiap peta fitur 17 × 17 menjadi satu angka — membuat Dense 512 hanya menerima 128 masukan. Total model turun menjadi **160.835** parameter, lebih dari seratus kali lebih kecil. Apakah akurasinya tetap sama harus dibuktikan dengan melatih; tetapi banyak arsitektur modern memakai cara ini justru untuk menghindari lapisan raksasa itu.

**Softmax dan urutan kelas**

Lapisan terakhir, Dense 3 dengan softmax, mengubah tiga skor menjadi tiga probabilitas yang jumlahnya 1. Loss \`categorical_crossentropy\` adalah minus logaritma probabilitas untuk kelas yang benar:

| Probabilitas | Label benar | Loss |
|---|---|---|
| 0,099; 0,659; 0,242 | rock | 0,417 |
| 0,099; 0,659; 0,242 | paper | 2,317 |
| 0,007; 0,987; 0,007 | paper | 5,013 |

Baris terakhir menunjukkan kenapa model yang **yakin tetapi salah** dihukum paling berat.

Urutan kolomnya penting. \`flow_from_directory\` memberi nomor kelas menurut **urutan abjad nama folder**: paper = 0, rock = 1, scissors = 2. Komentar di kode praktikum menulis "Batu, Gunting, Kertas", tetapi kolom pertama hasil \`model.predict\` sebenarnya kertas, bukan batu.

**Data validasi yang tidak acak**

Kode praktikum membagi folder train dengan \`validation_split=0.2\`. Menurut kode sumber Keras, pembagian ini **tidak acak**: nama berkas setiap kelas diurutkan, lalu 20% pertama menjadi data validasi.

Folder train praktikum berisi 840 gambar per kelas, dengan nama berkelompok dari 01 sampai 07, masing-masing 120 berkas. Diterapkan pada nama berkas sebenarnya, aturan itu menghasilkan pembagian yang sama untuk ketiga kelas:

- validasi: 168 berkas — seluruh kelompok 01 dan 48 berkas pertama kelompok 02
- latihan: 672 berkas — sisanya
- total 2016 gambar latihan dan 504 gambar validasi, atau 63 dan 16 langkah per epoch dengan batch 32

Artinya akurasi validasi hanya mengukur dua dari tujuh kelompok berkas, dan kelompok 02 muncul di kedua sisi. Kalau berkas dalam satu kelompok mirip satu sama lain — misalnya diambil dalam satu sesi foto — akurasi validasinya bisa terlihat lebih baik dari kenyataan. Dataset praktikum sebenarnya sudah menyediakan folder test terpisah dengan 124 gambar per kelas.

**Augmentasi yang tidak terjadi**

Komentar kode praktikum menyebut \`ImageDataGenerator\` dipakai untuk augmentasi. Parameter yang diberikan hanya \`rescale=1./255\` dan \`validation_split=0.2\`, jadi gambar hanya diskalakan ke rentang 0–1. Tidak ada yang diputar, dibalik, atau digeser. Augmentasi baru terjadi kalau parameternya ditulis, misalnya \`rotation_range\` atau \`horizontal_flip\`. Dokumentasi TensorFlow juga sudah menandai \`ImageDataGenerator\` sebagai usang dan menyarankan \`image_dataset_from_directory\` bersama lapisan praproses.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# dari cnn_rockpaperscissors.py praktikum
model = Sequential([
    Conv2D(32, (3,3), activation='relu', input_shape=(150, 150, 3)),
    MaxPooling2D(2,2),
    Conv2D(64, (3,3), activation='relu'),
    MaxPooling2D(2,2),
    Conv2D(128, (3,3), activation='relu'),
    MaxPooling2D(2,2),
    Flatten(),
    Dense(512, activation='relu'),
    Dense(3, activation='softmax')
])`,
      penjelasan: `Sembilan baris, dibaca sebagai dua bagian dengan tugas yang berbeda.

**Bagian pertama: pengekstrak fitur.**

Tiga pasang Conv2D dan MaxPooling2D. Setiap Conv2D menghasilkan sejumlah peta fitur — 32, lalu 64, lalu 128 — dan setiap MaxPooling2D memperkecil peta itu separuh di setiap sisi. Semakin dalam, peta semakin kecil tetapi semakin banyak: 148 × 148 × 32 di awal, 17 × 17 × 128 di akhir.

Pola ini disengaja. Lapisan awal melihat jendela kecil dan mendeteksi pola sederhana seperti tepi. Setelah pooling, setiap posisi di lapisan berikutnya mewakili daerah yang lebih luas di gambar asli, sehingga kernel 3 × 3 yang sama sekarang bisa menangkap pola yang lebih besar — lengkung jari, bentuk kepalan.

**Kenapa parameter konvolusi tidak bergantung ukuran gambar.**

Parameter Conv2D kedua adalah (3 × 3 × 32 + 1) × 64 = 18.496. Angka 32 adalah jumlah kanal masukan — setiap kernel melihat 3 × 3 posisi di **semua** 32 peta sekaligus — dan +1 adalah bias. Ukuran gambar 74 × 74 tidak muncul di rumus sama sekali. Gambar 1000 × 1000 akan memakai jumlah parameter konvolusi yang sama persis.

**Bagian kedua: pengklasifikasi.**

Flatten membentangkan 17 × 17 × 128 menjadi deretan 36.992 angka, dan di sinilah berbagi bobot berakhir. Dense 512 menyambungkan setiap angka ke setiap neuron: (36.992 + 1) × 512 = 18.940.416 parameter. **Di sini ukuran gambar kembali berpengaruh**: masukan 300 × 300 akan membuat Flatten jauh lebih panjang dan lapisan ini jauh lebih besar lagi.

**Kenapa ini penting untuk pelatihan.**

Lapisan dengan hampir 19 juta parameter dilatih dengan sekitar dua ribu gambar. Lapisan sebesar itu mudah menghafal data latih — overfitting dari topik JST. Tanda-tandanya terlihat kalau akurasi latih terus naik sementara akurasi validasi berhenti atau turun.`
    },
    {
      bahasa: 'python',
      kode: String.raw`train_generator = train_datagen.flow_from_directory(
    dataset_path, target_size=(150, 150), batch_size=32,
    class_mode='categorical', subset='training')

print(train_generator.class_indices)
# {'paper': 0, 'rock': 1, 'scissors': 2}   <- urutan kolom predict

prediksi = model.predict(validation_generator)
# generator mengacak urutan secara bawaan (shuffle=True):
# baris prediksi TIDAK sejajar dengan validation_generator.classes`,
      penjelasan: `Tiga hal yang tidak menimbulkan galat, tetapi membuat hasil evaluasi keliru.

**\`class_indices\`: satu-satunya sumber urutan yang benar.**

Kelas diberi nomor menurut urutan abjad nama subfolder. Untuk dataset ini: paper, rock, scissors. Kalau kamu membaca kolom hasil \`predict\` dengan urutan lain — misalnya batu, gunting, kertas seperti di komentar kode — setiap laporan hasil prediksi salah label, walaupun modelnya sendiri benar.

**\`target_size\` mengubah gambar tanpa bertanya.**

Gambar di dataset berukuran 300 × 300 piksel. \`target_size=(150, 150)\` memperkecilnya sebelum masuk model. Ini mengurangi komputasi, tetapi juga membuang detail. Kalau objeknya kecil di dalam gambar, ukuran ini yang menentukan apakah detail penting masih tersisa.

**\`shuffle\` dan urutan prediksi.**

\`flow_from_directory\` secara bawaan mengacak urutan gambar setiap epoch. \`model.predict(validation_generator)\` menghasilkan prediksi dalam urutan acak itu, sedangkan \`validation_generator.classes\` berisi label dalam urutan berkas. Mencocokkan keduanya baris demi baris — misalnya untuk confusion matrix — memberi akurasi yang tampak buruk dan acak. Untuk evaluasi, buat generator dengan \`shuffle=False\`.

Kode praktikum hanya mencetak lima prediksi pertama tanpa labelnya, jadi masalah ini belum muncul — tetapi akan muncul begitu hasilnya dicocokkan dengan label.`
    }
  ],

  kode: { python: String.raw`# ============================================
# CNN: bentuk keluaran, jumlah parameter, konvolusi, softmax, pembagian data
# ============================================
# Arsitektur diambil dari cnn_rockpaperscissors.py (Praktikum KB).
# TensorFlow tidak terpasang di sini, jadi semuanya dihitung dengan
# rumus yang sama dengan yang dipakai Keras, memakai Python murni.
import math

# --------------------------------------------
# 1. Bentuk keluaran dan jumlah parameter tiap lapisan
# --------------------------------------------
MODEL = [("Conv2D", 32), ("MaxPooling2D",), ("Conv2D", 64), ("MaxPooling2D",),
         ("Conv2D", 128), ("MaxPooling2D",), ("Flatten",), ("Dense", 512), ("Dense", 3)]

def ringkas(model, bentuk, cetak=True):
    total, rincian = 0, []
    for lapis in model:
        jenis = lapis[0]
        if jenis == "Conv2D":                      # kernel 3x3, stride 1, tanpa padding
            h, w, c = bentuk
            param = (3 * 3 * c + 1) * lapis[1]
            bentuk = (h - 2, w - 2, lapis[1])
        elif jenis == "MaxPooling2D":              # jendela 2x2
            h, w, c = bentuk
            param, bentuk = 0, (h // 2, w // 2, c)
        elif jenis == "Flatten":
            param, bentuk = 0, (math.prod(bentuk),)
        elif jenis == "GlobalAvgPool":
            param, bentuk = 0, (bentuk[-1],)
        else:                                      # Dense
            param = (bentuk[0] + 1) * lapis[1]
            bentuk = (lapis[1],)
        total += param
        rincian.append((jenis, bentuk, param))
        if cetak:
            print("  " + format(jenis, "<14") + format(str(bentuk), "<17")
                  + format(param, ">12,"))
    return total, rincian

print("--- model praktikum, masukan 150 x 150 x 3 ---")
print("  lapisan       bentuk keluaran     parameter")
total, rincian = ringkas(MODEL, (150, 150, 3))
print("  " + format("total", "<31") + format(total, ">12,"))
dense = rincian[7][2]
print("  Dense(512) saja: " + format(dense, ",") + " = "
      + format(dense / total, ".1%") + " dari seluruh parameter")
konv = sum(p for j, b, p in rincian if j == "Conv2D")
print("  tiga lapisan Conv2D bersama: " + format(konv, ",") + " parameter")

print("\n--- pembanding ---")
langsung = (150 * 150 * 3 + 1) * 512
print("  Dense(512) langsung dari piksel : " + format(langsung, ">12,"))
gap = MODEL[:6] + [("GlobalAvgPool",)] + MODEL[7:]
total_gap, _ = ringkas(gap, (150, 150, 3), cetak=False)
print("  GlobalAvgPool ganti Flatten     : " + format(total_gap, ">12,") + " total")

# --------------------------------------------
# 2. Konvolusi dengan tangan: satu kernel, satu gambar kecil
# --------------------------------------------
def konvolusi(gambar, kernel):
    n, k = len(gambar), len(kernel)
    return [[sum(gambar[i + a][j + b] * kernel[a][b] for a in range(k) for b in range(k))
             for j in range(n - k + 1)] for i in range(n - k + 1)]

def relu(peta):
    return [[max(0, v) for v in baris] for baris in peta]

def maxpool(peta):
    return [[max(peta[i][j], peta[i][j + 1], peta[i + 1][j], peta[i + 1][j + 1])
             for j in range(0, len(peta[0]), 2)] for i in range(0, len(peta), 2)]

TEPI_TEGAK = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]]
gelap_terang = [[0, 0, 0, 1, 1, 1] for _ in range(6)]     # tepi tegak: kiri gelap
terang_gelap = [[1, 1, 1, 0, 0, 0] for _ in range(6)]     # kebalikannya
datar = [[0] * 6 for _ in range(3)] + [[1] * 6 for _ in range(3)]   # tepi mendatar

print("\n--- kernel tepi tegak pada tiga gambar 6x6 ---")
for nama, g in [("gelap|terang", gelap_terang), ("terang|gelap", terang_gelap),
                ("tepi mendatar", datar)]:
    peta = konvolusi(g, TEPI_TEGAK)
    print("  " + format(nama, "<14") + "baris 1 peta " + str(peta[0]).replace(" ", "")
          + " -> ReLU+pool " + str(maxpool(relu(peta))).replace(" ", ""))
print("  bobot kernel: 9 + 1 bias = 10, dipakai ulang di 16 posisi")
print("  Dense 36 -> 16 untuk tugas yang sama: " + str(36 * 16 + 16) + " bobot")

# --------------------------------------------
# 3. Softmax dan categorical cross-entropy
# --------------------------------------------
KELAS = ["paper", "rock", "scissors"]        # urutan abjad nama folder
def softmax(z):
    m = max(z)
    e = [math.exp(v - m) for v in z]
    return [v / sum(e) for v in e]

print("\n--- softmax: urutan kolom = urutan abjad folder ---")
for logit, label in [([0.1, 2.0, 1.0], "rock"), ([0.1, 2.0, 1.0], "paper"),
                     ([0.0, 5.0, 0.0], "paper")]:
    p = softmax(logit)
    rugi = -math.log(p[KELAS.index(label)])
    print("  " + str(logit).replace(" ", "") + " -> "
          + str([round(v, 3) for v in p]).replace(" ", "")
          + "  label " + format(label, "<6") + "loss " + format(rugi, ".3f"))

# --------------------------------------------
# 4. validation_split=0.2 pada flow_from_directory
# --------------------------------------------
# Keras mengurutkan nama berkas setiap kelas, lalu mengambil 20% PERTAMA
# untuk validasi dan sisanya untuk latihan.
nama = sorted("paper" + format(g, "02") + "-" + format(i, "03")
              for g in range(1, 8) for i in range(120))
batas = int(0.2 * len(nama))
validasi, latih = nama[:batas], nama[batas:]
print("\n--- validation_split=0.2 pada folder paper (840 berkas) ---")
print("  validasi: " + str(len(validasi)) + " berkas, " + validasi[0] + " s.d. " + validasi[-1])
print("  latihan : " + str(len(latih)) + " berkas, " + latih[0] + " s.d. " + latih[-1])
kelompok = sorted({n[:7] for n in validasi})
print("  kelompok nama di validasi: " + ", ".join(kelompok))
print("  tiga kelas: latih " + str(3 * len(latih)) + ", validasi " + str(3 * len(validasi)))
print("  batch 32: " + str(math.ceil(3 * len(latih) / 32)) + " langkah latih dan "
      + str(math.ceil(3 * len(validasi) / 32)) + " langkah validasi per epoch")` },
  output: `--- model praktikum, masukan 150 x 150 x 3 ---
  lapisan       bentuk keluaran     parameter
  Conv2D        (148, 148, 32)            896
  MaxPooling2D  (74, 74, 32)                0
  Conv2D        (72, 72, 64)           18,496
  MaxPooling2D  (36, 36, 64)                0
  Conv2D        (34, 34, 128)          73,856
  MaxPooling2D  (17, 17, 128)               0
  Flatten       (36992,)                    0
  Dense         (512,)             18,940,416
  Dense         (3,)                    1,539
  total                            19,035,203
  Dense(512) saja: 18,940,416 = 99.5% dari seluruh parameter
  tiga lapisan Conv2D bersama: 93,248 parameter

--- pembanding ---
  Dense(512) langsung dari piksel :   34,560,512
  GlobalAvgPool ganti Flatten     :      160,835 total

--- kernel tepi tegak pada tiga gambar 6x6 ---
  gelap|terang  baris 1 peta [0,3,3,0] -> ReLU+pool [[3,3],[3,3]]
  terang|gelap  baris 1 peta [0,-3,-3,0] -> ReLU+pool [[0,0],[0,0]]
  tepi mendatar baris 1 peta [0,0,0,0] -> ReLU+pool [[0,0],[0,0]]
  bobot kernel: 9 + 1 bias = 10, dipakai ulang di 16 posisi
  Dense 36 -> 16 untuk tugas yang sama: 592 bobot

--- softmax: urutan kolom = urutan abjad folder ---
  [0.1,2.0,1.0] -> [0.099,0.659,0.242]  label rock  loss 0.417
  [0.1,2.0,1.0] -> [0.099,0.659,0.242]  label paper loss 2.317
  [0.0,5.0,0.0] -> [0.007,0.987,0.007]  label paper loss 5.013

--- validation_split=0.2 pada folder paper (840 berkas) ---
  validasi: 168 berkas, paper01-000 s.d. paper02-047
  latihan : 672 berkas, paper02-048 s.d. paper07-119
  kelompok nama di validasi: paper01, paper02
  tiga kelas: latih 2016, validasi 504
  batch 32: 63 langkah latih dan 16 langkah validasi per epoch`,

  kompleksitas: {
    tabel: [
      { operasi: 'Conv2D satu lapisan', waktu: 'O(H × W × k² × C_masuk × C_keluar)', memori: 'parameter O(k² × C_masuk × C_keluar)' },
      { operasi: 'MaxPooling2D', waktu: 'O(H × W × C)', memori: 'tanpa parameter' },
      { operasi: 'Dense setelah Flatten', waktu: 'O(masukan × neuron)', memori: 'parameter O(masukan × neuron)' },
      { operasi: 'Satu epoch', waktu: 'O(jumlah gambar × biaya satu lintasan)', memori: 'aktivasi satu batch' }
    ],
    intuisi: `Konvolusi dan Dense berkebalikan. Konvolusi punya sedikit parameter tetapi banyak perhitungan: kernel yang sama dijalankan di setiap posisi, sehingga waktunya sebanding dengan luas gambar. Dense punya banyak parameter tetapi perhitungannya cuma satu perkalian per bobot.

Di model praktikum, lapisan konvolusi pertama — dengan hanya 896 parameter — menjalankan perhitungan untuk 148 × 148 posisi, 32 filter, dan 27 bobot per posisi, sekitar 19 juta perkalian untuk satu gambar. Dense 512 punya 19 juta parameter dan juga sekitar 19 juta perkalian. Yang pertama mahal di waktu, yang kedua mahal di memori dan rawan overfitting.`
  },

  proyek: [
    {
      nama: 'CNN batu-gunting-kertas (Praktikum KB Pertemuan 8)',
      isi: `Pembagian validasi, folder test yang tidak dipakai, dan augmentasi yang tidak terjadi sudah dibahas di atas. Ada tiga hal lain dari folder praktikum:

- **Ukuran gambar**: berkas latih berukuran 300 × 300, dan \`target_size=(150, 150)\` memperkecilnya menjadi seperempat jumlah piksel. Itu menghemat komputasi, tetapi detail kecil seperti posisi jari ikut berkurang.
- **Ukuran model**: 19.035.203 parameter × 4 byte ≈ **76 MB** bobot float32. Saat dilatih dengan Adam, setiap parameter punya dua catatan momen tambahan, jadi memori untuk bobot dan momennya sekitar tiga kali lipat (≈ 228 MB), belum termasuk aktivasi.
- **Uji dunia nyata yang terlewat**: folder \`validation\` berisi 33 gambar (27 berukuran 300 × 300 dan 6 berukuran 900 × 900) tanpa subfolder kelas. Karena terpisah dari folder train, folder itu cocok untuk melihat apakah model benar-benar mengenali bentuk tangan, bukan latar atau pencahayaan foto latih. Labelnya hanya perlu dibaca dari nama berkas.

Folder dataset praktikum juga berisi salinan kedua di subfolder \`Rock-Paper-Scissors\`, dengan jumlah berkas yang sama. Kode hanya membaca \`./rockpaperscissors/train\`, jadi salinan itu tidak berpengaruh, tetapi menggandakan ruang disk.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membaca kolom hasil model.predict dengan urutan kelas yang ditulis di komentar kode.',
      kenapa: 'flow_from_directory menomori kelas menurut urutan abjad nama folder: paper, rock, scissors. Kolom pertama adalah kertas, bukan batu.',
      benar: 'Cetak class_indices dan pakai kamus itu untuk menamai setiap kolom.'
    },
    {
      salah: 'Menganggap validation_split memilih data validasi secara acak.',
      kenapa: 'Keras mengambil 20% pertama dari nama berkas yang sudah diurutkan. Di dataset praktikum, itu berarti kelompok 01 seluruhnya dan sebagian kelompok 02 saja.',
      benar: 'Acak daftar berkas sebelum dibagi, atau pakai folder validasi dan test yang sudah disediakan dataset.'
    },
    {
      salah: 'Mengira ImageDataGenerator otomatis melakukan augmentasi.',
      kenapa: 'Augmentasi hanya terjadi kalau parameternya diberikan. Dengan rescale saja, gambar cuma diskalakan ke 0 sampai 1.',
      benar: 'Tulis parameter augmentasi yang dimaksud, seperti rotation_range atau horizontal_flip, dan jangan pakai augmentasi pada data validasi.'
    },
    {
      salah: 'Mencocokkan hasil predict dari generator yang diacak dengan label generator.classes.',
      kenapa: 'Generator mengacak urutan gambar secara bawaan, sehingga baris prediksi tidak sejajar dengan urutan label.',
      benar: 'Buat generator terpisah dengan shuffle=False untuk evaluasi dan confusion matrix.'
    },
    {
      salah: 'Memperbesar target_size tanpa memikirkan lapisan Dense setelah Flatten.',
      kenapa: 'Parameter konvolusi tidak berubah, tetapi Flatten menjadi lebih panjang dan Dense setelahnya membengkak sebanding dengan luas peta fitur terakhir.',
      benar: 'Hitung ulang parameter dengan rumus sebelum mengubah ukuran, atau pakai GlobalAveragePooling2D supaya ukuran Dense tidak bergantung ukuran gambar.'
    },
    {
      salah: 'Menilai model dari akurasi latih saja.',
      kenapa: 'Model dengan belasan juta parameter mudah menghafal dua ribu gambar latih, sehingga akurasi latihnya tinggi walaupun buruk untuk gambar baru.',
      benar: 'Pantau akurasi dan loss validasi setiap epoch, dan uji akhir dengan data test yang tidak pernah dipakai selama pelatihan.'
    }
  ],

  analogi: `Bayangkan **petugas yang memeriksa foto dengan kaca pembesar kecil**.

**Konvolusi** adalah menggeser kaca pembesar itu ke seluruh foto, mencari satu hal saja — misalnya garis tegak. Petugas yang sama, dengan instruksi yang sama, memeriksa setiap sudut foto. Instruksinya cuma satu lembar, berapa pun besar fotonya. Itulah berbagi bobot. Untuk mencari 32 hal yang berbeda, dibutuhkan 32 petugas dengan 32 lembar instruksi.

**Pooling** adalah meringkas laporan: dari setiap kotak 2 × 2 petak, cukup catat temuan terkuatnya. Laporan menjadi seperempat ukurannya, dan temuan yang sedikit bergeser tetap tercatat.

**Flatten dan Dense** adalah rapat besar di akhir. Semua laporan dibentangkan di meja, dan 512 penilai masing-masing membaca **setiap** baris laporan dengan catatan pribadinya sendiri untuk setiap baris. Catatan pribadi itulah 19 juta parameternya. Mengganti Flatten dengan GlobalAveragePooling2D seperti meminta setiap petugas menyerahkan satu angka ringkasan saja — rapatnya jauh lebih kecil.

**validation_split tanpa pengacakan** seperti ujian yang soalnya selalu diambil dari bab 1 dan awal bab 2 buku latihan, karena soal diambil berurutan dari depan. Nilainya hanya mengukur dua bab itu.`,

  latihan: [
    'Hitung bentuk keluaran dan parameter model praktikum kalau target_size diubah menjadi 224 × 224.',
    'Tambahkan satu pasang Conv2D 256 dan MaxPooling2D sebelum Flatten, lalu hitung ulang total parameter dan persentase Dense 512.',
    'Buat kernel tepi mendatar dan uji pada ketiga gambar 6 × 6 di program.',
    'Buat kernel yang mendeteksi tepi tegak dari terang ke gelap, lalu jelaskan kenapa CNN tidak perlu kernel itu ditulis tangan.',
    'Hitung loss categorical cross-entropy untuk prediksi [0,33; 0,33; 0,34] dengan setiap label, lalu jelaskan kenapa ini titik awal yang wajar.',
    'Cetak class_indices dan lima nama berkas pertama dari validation_generator.filenames di kode praktikum.',
    'Acak daftar berkas setiap kelas dengan benih tetap sebelum membagi 80:20, lalu bandingkan akurasi validasinya dengan cara bawaan.',
    'Tambahkan augmentasi rotation_range dan horizontal_flip hanya untuk data latih, lalu bandingkan grafik akurasi latih dan validasi.',
    'Ganti Flatten dengan GlobalAveragePooling2D, latih ulang, dan bandingkan jumlah parameter, waktu per epoch, serta akurasi validasi.',
    'Evaluasi model pada folder test dengan generator shuffle=False, lalu buat confusion matrix untuk ketiga kelas.'
  ],
  kunci: [
    {
      petunjuk: 'Konvolusi 3×3 mengurangi 2, dan pooling membagi 2 lalu membulatkan ke bawah.',
      bahasa: 'python',
      kode: `def hitung(sisi, filter_konv, dense=512, kelas=3):
    kanal, konv = 3, 0
    for f in filter_konv:
        konv += (9 * kanal + 1) * f
        sisi, kanal = (sisi - 2) // 2, f
        print(f"  sesudah Conv {f:<3} dan pooling: {sisi} x {sisi} x {f}")
    datar = sisi * sisi * kanal
    d1, d2 = (datar + 1) * dense, (dense + 1) * kelas
    total = konv + d1 + d2
    print(f"  Flatten {datar:,}, Dense {dense} = {d1:,}, total {total:,}, porsi Dense {d1 / total:.1%}")

for sisi in (150, 224):
    print(f"masukan {sisi} x {sisi}")
    hitung(sisi, (32, 64, 128))`,
      keluaran: `masukan 150 x 150
  sesudah Conv 32  dan pooling: 74 x 74 x 32
  sesudah Conv 64  dan pooling: 36 x 36 x 64
  sesudah Conv 128 dan pooling: 17 x 17 x 128
  Flatten 36,992, Dense 512 = 18,940,416, total 19,035,203, porsi Dense 99.5%
masukan 224 x 224
  sesudah Conv 32  dan pooling: 111 x 111 x 32
  sesudah Conv 64  dan pooling: 54 x 54 x 64
  sesudah Conv 128 dan pooling: 26 x 26 x 128
  Flatten 86,528, Dense 512 = 44,302,848, total 44,397,635, porsi Dense 99.8%`,
      catatan: `Parameter konvolusinya **tidak berubah**, tetap 93.248, karena kernelnya sama-sama 3 × 3. Yang membengkak hanya lapisan Dense setelah Flatten, dari 18,9 juta menjadi 44,3 juta.

Itu bukti lain bahwa Flatten-lah yang membuat model ini besar.`
    },
    {
      petunjuk: 'Lapisan baru menambah parameter, tetapi mengecilkan hasil Flatten.',
      jawab: `| | Sebelum | Sesudah |
|---|---|---|
| Ukuran sebelum Flatten | 17 × 17 × 128 | 7 × 7 × 256 |
| Hasil Flatten | 36.992 | 12.544 |
| Conv2D 256 | tidak ada | (9 × 128 + 1) × 256 = 295.168 |
| Dense 512 | 18.940.416 | (12.544 + 1) × 512 = 6.423.040 |
| Total | 19.035.203 | **6.812.995** |
| Porsi Dense 512 | 99,5% | **94,3%** |

Ukurannya: 17 − 2 = 15, lalu 15 / 2 dibulatkan ke bawah menjadi 7.

Menambah lapisan malah membuat model **hampir tiga kali lebih kecil**. Pooling tambahannya memotong hasil Flatten jauh lebih banyak daripada parameter yang ditambahkan konvolusinya.`
    },
    {
      petunjuk: 'Putar kernel tepi tegak 90 derajat: bandingkan baris bawah dengan baris atas.',
      bahasa: 'python',
      kode: `KERNEL = [[-1, -1, -1], [0, 0, 0], [1, 1, 1]]
gambar = {
    "kiri gelap, kanan terang": [[0, 0, 0, 1, 1, 1]] * 6,
    "kiri terang, kanan gelap": [[1, 1, 1, 0, 0, 0]] * 6,
    "atas gelap, bawah terang": [[0] * 6] * 3 + [[1] * 6] * 3,
}
for nama, g in gambar.items():
    peta = [[sum(g[i + a][j + b] * KERNEL[a][b] for a in range(3) for b in range(3)) for j in range(4)] for i in range(4)]
    print(f"{nama}: kolom pertama peta {[baris[0] for baris in peta]}, terbesar {max(map(max, peta))}")`,
      keluaran: `kiri gelap, kanan terang: kolom pertama peta [0, 0, 0, 0], terbesar 0
kiri terang, kanan gelap: kolom pertama peta [0, 0, 0, 0], terbesar 0
atas gelap, bawah terang: kolom pertama peta [0, 3, 3, 0], terbesar 3`,
      catatan: `Hanya gambar ketiga yang menyala, dan hanya di baris yang berada di sekitar batasnya. Kedua tepi tegak memberi nol, karena baris atas dan baris bawahnya sama persis.

Petanya dibaca per **kolom** di sini, sebab perubahannya terjadi dari atas ke bawah.`
    },
    {
      petunjuk: 'Balik tanda kernel tepi tegak yang lama.',
      jawab: `Kernelnya **[1, 0, −1]** di setiap baris: piksel kiri dikurangi piksel kanan.

- kiri terang, kanan gelap: 3 × (1 − 0) = **3**, menyala
- kiri gelap, kanan terang: 3 × (0 − 1) = **−3**, dibuang ReLU

**Kenapa tidak perlu ditulis tangan:** isi kernel adalah bobot biasa yang ikut dilatih. Awalnya acak. Kalau mengenali tepi terang ke gelap membantu mengurangi galat, backpropagation menggeser angkanya ke arah bentuk itu dengan sendirinya.

Keuntungannya, pelatihan juga menemukan pola yang tidak terpikirkan oleh kita, misalnya gabungan warna dan tekstur kulit. Karena itu lapisan pertamanya punya 32 kernel, bukan 2.`
    },
    {
      petunjuk: 'Loss = −ln(peluang kelas yang benar).',
      bahasa: 'python',
      kode: `import math

for label, p in zip(("paper", "rock", "scissors"), (0.33, 0.33, 0.34)):
    print(f"label {label:<9} loss {-math.log(p):.3f}")
print(f"ln 3 = {math.log(3):.3f}")`,
      keluaran: `label paper     loss 1.109
label rock      loss 1.109
label scissors  loss 1.079
ln 3 = 1.099`,
      catatan: `Model yang belum belajar apa-apa menebak ketiga kelas dengan peluang yang hampir sama. Loss-nya sekitar **ln 3 = 1,099**, apa pun label yang benar.

Ini berguna untuk pemeriksaan cepat. Pada langkah-langkah pertama, loss-nya harus mendekati 1,1. Kalau 5 atau lebih, ada yang salah, misalnya gambar yang lupa dibagi 255. Kalau setelah beberapa epoch masih 1,1, modelnya belum belajar.

Untuk n kelas, titik awalnya ln n.`
    },
    {
      petunjuk: 'Keduanya atribut dari generator, jadi tidak perlu melatih apa pun.',
      jawab: `Tambahkan setelah \`validation_generator\` dibuat:`,
      bahasa: 'python',
      kode: `print(validation_generator.class_indices)
print(validation_generator.filenames[:5])`,
      belumDijalankan: true,
      catatan: `Kode ini butuh TensorFlow dan datasetnya, jadi belum saya jalankan. Yang seharusnya muncul menurut aturan pembagian di materi:

- \`class_indices\`: paper 0, rock 1, scissors 2, menurut abjad
- lima berkas pertama: \`paper01-000\` sampai \`paper01-004\` di dalam folder \`paper\`

Kelima nama itu berurutan dari satu kelompok yang sama. Ini bukti bahwa data validasinya **tidak diacak** saat dipisahkan.`
    },
    {
      petunjuk: 'Acak dulu daftarnya, baru potong 20 persen. Lalu hitung kelompok mana saja yang masuk validasi.',
      bahasa: 'python',
      kode: `import random
from collections import Counter

berkas = [f"paper{k:02d}-{i:03d}" for k in range(1, 8) for i in range(120)]

def bagi(daftar):
    n = int(len(daftar) * 0.2)
    return daftar[:n], daftar[n:]

acak = berkas[:]
random.Random(42).shuffle(acak)
for nama, daftar in (("bawaan", sorted(berkas)), ("diacak", acak)):
    validasi, latih = bagi(daftar)
    print(f"{nama}: validasi {len(validasi)}, per kelompok {dict(sorted(Counter(v[:7] for v in validasi).items()))}")`,
      keluaran: `bawaan: validasi 168, per kelompok {'paper01': 120, 'paper02': 48}
diacak: validasi 168, per kelompok {'paper01': 23, 'paper02': 18, 'paper03': 25, 'paper04': 24, 'paper05': 24, 'paper06': 27, 'paper07': 27}`,
      catatan: `Setelah diacak, ketujuh kelompok terwakili. Akurasinya harus kamu ukur sendiri dengan melatih dua kali, karena bergantung pada datasetnya.

Hati-hati menafsirkannya. Kalau foto dalam satu kelompok hampir kembar, pengacakan menaruh foto yang mirip di kedua sisi, sehingga akurasi validasinya bisa **terlalu bagus**. Pembagian yang paling jujur memisahkan **kelompoknya**: misalnya kelompok 01 sampai 05 untuk latihan, 06 dan 07 untuk validasi.`
    },
    {
      petunjuk: 'Buat dua generator. Hanya yang pertama diberi augmentasi, dan keduanya memakai pembagian yang sama.',
      bahasa: 'python',
      kode: `latih_gen = ImageDataGenerator(rescale=1./255, validation_split=0.2, rotation_range=20, horizontal_flip=True)
validasi_gen = ImageDataGenerator(rescale=1./255, validation_split=0.2)

pilihan = dict(target_size=(150, 150), batch_size=32, class_mode='categorical')
train_generator = latih_gen.flow_from_directory(train_dir, subset='training', **pilihan)
validation_generator = validasi_gen.flow_from_directory(train_dir, subset='validation', **pilihan)`,
      belumDijalankan: true,
      catatan: `Data validasi tidak boleh diaugmentasi, karena tugasnya meniru foto yang akan diterima nanti.

Yang biasanya terlihat di grafik:

- **tanpa augmentasi**: akurasi latih cepat mendekati 100 persen, sedangkan validasinya tertinggal
- **dengan augmentasi**: akurasi latih naik lebih lambat, dan jarak keduanya mengecil

Pilih augmentasi yang tidak mengubah arti. Tangan yang dibalik kiri-kanan tetap gunting. Untuk angka tulisan tangan, membalik gambar akan merusak labelnya.`
    },
    {
      petunjuk: `Ganti satu baris, lalu bandingkan \`model.summary()\`.`,
      jawab: `Ganti \`Flatten()\` dengan \`GlobalAveragePooling2D()\`.

| | Flatten | GlobalAveragePooling2D |
|---|---|---|
| Masukan Dense 512 | 36.992 | 128 |
| Parameter Dense 512 | 18.940.416 | 66.048 |
| Total | 19.035.203 | **160.835** |
| Waktu per epoch | ukur sendiri | ukur sendiri |
| Akurasi validasi | ukur sendiri | ukur sendiri |

Yang bisa diperkirakan:

- **Waktu per epoch** hanya turun sedikit. Sebagian besar waktunya habis di konvolusi, yang tidak berubah.
- **Berkas modelnya** mengecil sekitar 118 kali.
- **Akurasinya** butuh dibuktikan. Model kecil lebih sulit menghafal data latih, tetapi mungkin perlu lebih banyak epoch.

Laporkan angka dari beberapa kali latihan, karena satu kali bisa kebetulan.`
    },
    {
      petunjuk: `Kenapa \`shuffle=False\`? Supaya urutan tebakan cocok dengan urutan labelnya.`,
      bahasa: 'python',
      kode: `uji = ImageDataGenerator(rescale=1./255).flow_from_directory(
    test_dir, target_size=(150, 150), batch_size=32, class_mode='categorical', shuffle=False)

peluang = model.predict(uji)
tebakan = peluang.argmax(axis=1)

matriks = [[0] * 3 for _ in range(3)]
for benar, tebak in zip(uji.classes, tebakan):
    matriks[benar][tebak] += 1

print(uji.class_indices)
for nama, baris in zip(uji.class_indices, matriks):
    print(nama, baris, "recall", baris[list(uji.class_indices).index(nama)] / sum(baris))`,
      belumDijalankan: true,
      catatan: `\`uji.classes\` berisi label menurut urutan berkas. Kalau generatornya mengacak, urutan tebakannya berbeda dari urutan label. Matriksnya lalu tampak seperti tebakan acak, padahal modelnya bagus.

Barisnya label sebenarnya, kolomnya tebakan. Setiap baris harus berjumlah **124**, sesuai banyaknya gambar uji per kelas. Lihat angka terbesar di luar diagonal: itulah dua bentuk tangan yang paling sering tertukar.`
    }
  ]
});

TOPICS.push({
  id: 'kb-pencarian',
  judul: 'Pencarian: BFS, DFS, A* & Minimax',
  kategori: 'kecerdasan-buatan',
  tag: [
    'pencarian',
    'A*',
    'heuristik',
    'greedy',
    'minimax',
    'alpha-beta',
    'ruang keadaan',
    'agen cerdas',
    'PEAS'
  ],
  ringkas: 'Cara mesin berpikir beberapa langkah ke depan, dari mencari jalan di peta sampai mengalahkan lawan.',
  fungsi: `**Dasar dari kecerdasan buatan sebelum ada jaringan syaraf, dan masih dipakai di mana-mana.**

Banyak persoalan bisa ditulis sebagai: mulai dari keadaan ini, ingin sampai ke keadaan itu, boleh melakukan gerakan ini. Mesin tinggal mencari urutan gerakannya. Pertanyaannya hanya satu: **cabang mana yang diperiksa lebih dulu?**

Terpakai di:

- **Peta dan navigasi** — turunan A* mencari rute
- **Game** — musuh yang mengejar pemain, lawan catur
- **Robot gudang** — menghindari rak dan robot lain
- **Teka-teki dan penjadwalan** — puzzle geser, sudoku, jadwal kuliah`,
  feynman: {
    inti: `Kamu tersesat di labirin.

- **BFS**: meminta teman menyebar ke semua arah, selangkah demi selangkah. Pasti menemukan jalan terpendek, tetapi butuh banyak sekali teman.
- **DFS**: berjalan terus sampai buntu, lalu mundur. Hemat, tetapi bisa berputar jauh.
- **A***: kamu melihat menara di atas pintu keluar. Setiap di persimpangan kamu menghitung "langkah yang sudah kuambil" ditambah "perkiraan jarak ke menara", dan memilih yang jumlahnya paling kecil.

Kalau ada **lawan**, seperti catur, kamu berpikir "kalau aku ke sini, dia akan memilih yang terburuk untukku". Itulah **minimax**.`,
    istilah: [
      {
        awam: 'persimpangan yang bisa dikunjungi',
        teknis: 'ruang keadaan'
      },
      {
        awam: 'langkah yang sudah diambil',
        teknis: 'g(n)'
      },
      {
        awam: 'perkiraan jarak ke menara',
        teknis: 'heuristik h(n)'
      },
      {
        awam: 'jumlah keduanya',
        teknis: 'f(n)'
      },
      {
        awam: '"dia pasti memilih yang terburuk untukku"',
        teknis: 'minimax'
      },
      {
        awam: '"cabang ini tidak perlu dilihat lagi"',
        teknis: 'pemangkasan alpha-beta'
      }
    ],
    uji: [
      'Kapan A* berperilaku persis seperti Dijkstra?',
      'Kenapa heuristik tidak boleh melebih-lebihkan jarak?',
      'Kenapa alpha-beta tidak pernah mengubah jawaban minimax?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa mengubah sebuah persoalan menjadi ruang keadaan, memilih algoritmanya, dan membuktikan bedanya dengan menghitung simpul yang diperiksa.',
    alat: [
      'Python 3',
      'Kertas berpetak'
    ],
    langkah: [
      {
        judul: 'Rumuskan persoalannya',
        isi: 'Tulis empat hal: keadaan awal, tujuan, gerakan yang boleh, dan biaya tiap gerakan. Kalau keempatnya jelas, algoritmanya tinggal dipilih.'
      },
      {
        judul: 'Kerjakan BFS di kertas',
        isi: 'Gambar labirin kecil. Beri angka pada petak sesuai urutan dikunjungi. Lihat bagaimana ia menyebar seperti air.'
      },
      {
        judul: 'Hitung heuristik Manhattan',
        isi: 'Untuk gerakan atas, bawah, kiri, dan kanan: selisih baris ditambah selisih kolom. Tulis di tiap petak.'
      },
      {
        judul: 'Kerjakan A* di petak yang sama',
        isi: 'Selalu pilih f terkecil. Bandingkan berapa petak yang tidak pernah disentuh.'
      },
      {
        judul: 'Tambahkan lawan',
        isi: 'Buat pohon permainan dua tingkat dengan nilai di daunnya. Kerjakan minimax dari bawah ke atas.'
      },
      {
        judul: 'Pangkas',
        isi: 'Tandai cabang yang tidak perlu dilihat. Jalankan kodenya dan bandingkan jumlahnya.'
      }
    ],
    cek: [
      'BFS dan A* menghasilkan panjang jalan yang sama',
      'A* memeriksa lebih sedikit petak',
      'Minimax dengan dan tanpa alpha-beta memberi nilai yang sama'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Agen dan lingkungannya**

Kecerdasan buatan klasik merumuskan persoalan dengan **PEAS**: ukuran keberhasilan (*Performance*), lingkungan (*Environment*), penggerak (*Actuators*), dan sensor. Untuk robot penyedot debu: lantai bersih, ruangan, roda dan penyedot, sensor kotoran.

**Pencarian tanpa informasi**

| | Struktur | Jalan terpendek? | Memori |
|---|---|---|---|
| BFS | antrean | ya, kalau semua biaya sama | besar |
| DFS | tumpukan | tidak dijamin | kecil |
| Uniform cost (Dijkstra) | antrean prioritas menurut g | ya | besar |
| Iterative deepening | DFS dengan batas yang dinaikkan | ya, kalau biaya sama | kecil |

**Pencarian dengan informasi**

| | Memilih menurut | Sifat |
|---|---|---|
| Greedy | h saja | cepat, bisa salah |
| A* | g + h | terpendek, kalau h memenuhi syarat |

**Syarat heuristik**

- **Admissible**: tidak pernah melebihi jarak sebenarnya. Ini menjamin jalannya terpendek.
- **Consistent**: tidak turun lebih banyak daripada biaya satu langkah. Ini membuat tiap simpul cukup diproses sekali.

Kalau h selalu nol, A* berubah menjadi Dijkstra. Makin h mendekati kenyataan tanpa melebihinya, makin sedikit yang diperiksa.

**Permainan dua pemain: minimax**

Pemain MAX memilih nilai terbesar, pemain MIN memilih yang terkecil. Nilai dihitung dari ujung pohon lalu naik. Kalau pohonnya terlalu dalam, pencarian dihentikan di kedalaman tertentu dan posisinya dinilai dengan **fungsi evaluasi**.

**Pemangkasan alpha-beta**

- **alpha**: nilai terbaik yang sudah dijamin MAX
- **beta**: nilai terbaik yang sudah dijamin MIN
- Kalau alpha ≥ beta, sisa cabang tidak mungkin dipilih, jadi dilewati.

Hasilnya sama persis dengan minimax. Kalau urutan gerakannya bagus, mesin bisa melihat kira-kira dua kali lebih dalam dengan waktu yang sama.

**Pencarian lokal** cocok kalau jalannya tidak penting dan yang dicari hanya keadaan akhirnya. *Hill climbing* selalu melangkah ke tetangga yang lebih baik, tetapi bisa terjebak di puncak kecil. *Simulated annealing* kadang menerima langkah yang lebih buruk supaya bisa keluar.

**Perencanaan: mencari urutan tindakan**

Pencarian biasa menganggap keadaan sebagai satu benda utuh. Dalam **perencanaan**, keadaan adalah kumpulan fakta, dan setiap tindakan punya tiga bagian. Contoh gaya STRIPS untuk robot yang mengambil kotak:

- **Syarat**: robot di gudang, kotak di gudang, tangan kosong
- **Ditambahkan**: robot memegang kotak
- **Dihapus**: kotak di gudang, tangan kosong

Perencana mencari urutan tindakan yang mengubah keadaan awal menjadi tujuan. Karena syaratnya tertulis, komputer bisa menghitung heuristiknya sendiri, misalnya dengan mengabaikan bagian "dihapus". Bahasa bakunya sekarang adalah **PDDL**.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `f = g[kini] + 1 + h(tetangga)
heapq.heappush(antre, (f, tetangga))`,
      penjelasan: `Seluruh perbedaan empat algoritma ada di satu nilai ini:

- **f = g** menjadi Dijkstra
- **f = h** menjadi greedy
- **f = g + h** menjadi A*
- antrean biasa tanpa f menjadi BFS

\`g\` mencegah A* tertipu oleh jalan yang kelihatan dekat dengan tujuan tetapi sudah terlalu panjang. \`h\` mencegahnya menyebar ke arah yang salah. Keduanya saling mengimbangi.`
    },
    {
      bahasa: 'python',
      kode: `if alpha >= beta:
    break`,
      penjelasan: `Dua baris ini membuat mesin catur masuk akal.

Bayangkan kamu MAX dan sudah punya gerakan bernilai 5. Kamu memeriksa gerakan lain, dan lawan ternyata punya balasan yang membuatnya bernilai 2. Masih ada sepuluh balasan lagi yang belum diperiksa. Perlu dilihat?

Tidak. Lawan akan memilih yang 2 **atau lebih buruk lagi**. Kamu sudah punya 5. Jadi cabang ini pasti tidak akan dipilih, apa pun isi sisanya.`
    }
  ],
  kode: {
    python: String.raw`import heapq
from collections import deque

PETA = ["..............",
        "...###......G.",
        "..............",
        ".S.......###..",
        "..............",
        "..............",
        "..........##.."]
T, L = len(PETA), len(PETA[0])
cari = lambda c: next((b, k) for b in range(T) for k in range(L) if PETA[b][k] == c)
MULAI, TUJUAN = cari("S"), cari("G")

def tetangga(p):
    for db, dk in ((0, 1), (1, 0), (0, -1), (-1, 0)):
        b, k = p[0] + db, p[1] + dk
        if 0 <= b < T and 0 <= k < L and PETA[b][k] != "#":
            yield (b, k)

def manhattan(p):
    return abs(p[0] - TUJUAN[0]) + abs(p[1] - TUJUAN[1])

def panjang(asal):
    n, p = 0, TUJUAN
    while p != MULAI:
        p = asal[p]
        n += 1
    return n

def bfs_dfs(tumpukan):
    antre, asal, diperiksa = deque([MULAI]), {MULAI: None}, 0
    while antre:
        kini = antre.pop() if tumpukan else antre.popleft()
        diperiksa += 1
        if kini == TUJUAN:
            return panjang(asal), diperiksa
        for t in tetangga(kini):
            if t not in asal:
                asal[t] = kini
                antre.append(t)

def terbaik(pakai_g, pakai_h):
    g, asal, selesai = {MULAI: 0}, {MULAI: None}, set()
    antre = [(0, MULAI)]
    while antre:
        _, kini = heapq.heappop(antre)
        if kini in selesai:
            continue
        selesai.add(kini)
        if kini == TUJUAN:
            return panjang(asal), len(selesai)
        for t in tetangga(kini):
            baru = g[kini] + 1
            if baru < g.get(t, 10**9):
                g[t], asal[t] = baru, kini
                f = (baru if pakai_g else 0) + (manhattan(t) if pakai_h else 0)
                heapq.heappush(antre, (f, t))

print("algoritma   panjang  petak diperiksa")
for nama, hasil in (("BFS", bfs_dfs(False)), ("DFS", bfs_dfs(True)),
                    ("Dijkstra", terbaik(True, False)), ("Greedy", terbaik(False, True)),
                    ("A*", terbaik(True, True))):
    print(nama.ljust(12), str(hasil[0]).rjust(5), str(hasil[1]).rjust(12))

# ---------- Tic-tac-toe sempurna ----------
GARIS = [(0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6)]
hitung = 0

def menang(p):
    for a, b, c in GARIS:
        if p[a] != " " and p[a] == p[b] == p[c]:
            return p[a]
    return None

def minimax(p, giliran, alpha, beta, pangkas):
    global hitung
    hitung += 1
    m = menang(p)
    if m:
        return 1 if m == "X" else -1
    if " " not in p:
        return 0
    nilai = -2 if giliran == "X" else 2
    for i in range(9):
        if p[i] != " ":
            continue
        q = p[:i] + giliran + p[i + 1:]
        if giliran == "X":
            nilai = max(nilai, minimax(q, "O", alpha, beta, pangkas))
            alpha = max(alpha, nilai)
        else:
            nilai = min(nilai, minimax(q, "X", alpha, beta, pangkas))
            beta = min(beta, nilai)
        if pangkas and alpha >= beta:
            break
    return nilai

print("\nTic-tac-toe dari papan kosong")
for pangkas in (False, True):
    hitung = 0
    n = minimax(" " * 9, "X", -2, 2, pangkas)
    print("alpha-beta" if pangkas else "minimax   ", "nilai", n, "posisi diperiksa", format(hitung, ","))`
  },
  output: `algoritma   panjang  petak diperiksa
BFS             13           82
DFS             37           44
Dijkstra        13           79
Greedy          15           16
A*              13           16

Tic-tac-toe dari papan kosong
minimax    nilai 0 posisi diperiksa 549,946
alpha-beta nilai 0 posisi diperiksa 18,297`,
  proyek: [
    {
      nama: '32 kombinasi yang bisa disisir (Praktikum KB, pertemuan 10)',
      isi: `Praktikumku menyelesaikan knapsack lima barang dengan algoritma genetika. Karena kombinasinya hanya 2⁵ = 32, semuanya bisa disisir, dan nilai terbaiknya 125.

Dilihat dari halaman ini, menyisir semua kombinasi adalah **pencarian tanpa informasi**, sedangkan algoritma genetika adalah **pencarian lokal**. Untuk 5 barang, menyisir jelas lebih baik: pasti benar dan sekejap. Untuk 50 barang, kombinasinya lebih dari satu kuadriliun, dan barulah cara yang "cukup baik" menjadi masuk akal.`
    },
    {
      nama: 'Permainan ular yang bisa bermain sendiri (proyek PBO)',
      isi: `Game ular Java Swing di proyek PBO kelompokku digerakkan pemain. Halaman ini memberi ide pengembangannya: petak adalah keadaan, badan ular adalah dinding, dan apel adalah tujuan. A* langsung bisa dipakai.

Ada satu jebakan menarik: jalan terpendek ke apel kadang membuat ular **mengurung dirinya sendiri**. Jadi tujuannya bukan cuma "sampai ke apel", tetapi "sampai dan masih punya jalan keluar". Merumuskan tujuan dengan benar lebih sulit daripada menulis algoritmanya.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memakai heuristik yang melebihi jarak sebenarnya.',
      kenapa: 'A* bisa menyingkirkan jalan terbaik karena dikira terlalu jauh, lalu mengembalikan jalan yang lebih panjang.',
      benar: 'Pakai Manhattan untuk gerakan empat arah, dan jarak garis lurus untuk gerakan bebas.'
    },
    {
      salah: 'Memakai DFS untuk mencari jalan terpendek.',
      kenapa: 'DFS mengembalikan jalan pertama yang ditemukan. Jalan itu bisa kebetulan pendek di contoh kecil, lalu buruk di peta lain.',
      benar: 'Pakai BFS kalau biaya sama, atau Dijkstra dan A* kalau berbeda.'
    },
    {
      salah: 'Lupa mencatat simpul yang sudah dikunjungi.',
      kenapa: 'Program berputar di antara dua petak selamanya.',
      benar: 'Simpan himpunan simpul yang selesai, dan lewati kalau muncul lagi.'
    },
    {
      salah: 'Membalik urutan MAX dan MIN di minimax.',
      kenapa: 'Mesin menganggap lawan akan membantunya, sehingga langkahnya terlihat bodoh.',
      benar: 'Ganti giliran di setiap tingkat, dan uji pada posisi yang jawabannya kamu ketahui.'
    }
  ],
  analogi: `Bayangkan mencari kunci yang hilang.

**BFS**: periksa semua tempat dalam jarak satu meter, lalu dua meter, lalu tiga. Teliti, tetapi kamu memeriksa kolong meja yang tidak pernah kamu dekati.

**Greedy**: langsung ke tempat yang paling kamu curigai. Sering berhasil. Kadang kamu berputar-putar di satu ruangan karena "rasanya pasti di sini".

**A***: menimbang dua hal, seberapa jauh kamu sudah berjalan dan seberapa mungkin kuncinya ada di sana.

**Minimax** untuk main catur dengan kakak yang jahil: jangan berharap dia lengah. Anggap dia selalu memilih yang paling menyusahkanmu, lalu pilih langkah yang akibat terburuknya paling ringan.`,
  latihan: [
    'Rumuskan puzzle geser 8 angka sebagai ruang keadaan. Usulkan dua heuristik, dan tentukan mana yang lebih baik.',
    'Di peta contoh, greedy menempuh 15 langkah sedangkan A* 13. Gambar kedua jalannya, lalu tunjukkan di mana greedy salah pilih.',
    'Tulis PEAS untuk ojek otonom.',
    'Pohon permainan dua tingkat: MIN pertama berisi 3, 12, 8; kedua 2, 4, 6; ketiga 14, 5, 2. Tentukan nilai akarnya dan cabang yang terpangkas.',
    'Kenapa catur tidak bisa diselesaikan seperti tic-tac-toe?'
  ],
  kunci: [
    {
      petunjuk: 'Keadaan = susunan kedelapan angka. Aksi = menggeser kotak kosong.',
      jawab: `- **Keadaan**: letak 8 angka dan satu kotak kosong
- **Keadaan awal**: susunan yang diberikan
- **Aksi**: geser kotak kosong ke atas, bawah, kiri, atau kanan
- **Tujuan**: angka berurutan
- **Biaya**: 1 untuk setiap geseran

**Dua heuristik:** h1 = banyaknya angka yang salah tempat. h2 = jumlah jarak setiap angka ke tempatnya (Manhattan).`,
      bahasa: 'python',
      kode: `import heapq

TUJUAN = (1, 2, 3, 4, 5, 6, 7, 8, 0)
h1 = lambda s: sum(v and v != TUJUAN[i] for i, v in enumerate(s))
h2 = lambda s: sum(abs(i // 3 - (v - 1) // 3) + abs(i % 3 - (v - 1) % 3) for i, v in enumerate(s) if v)

def bintang(awal, h):
    g, antre, selesai = {awal: 0}, [(h(awal), awal)], set()
    while antre:
        _, s = heapq.heappop(antre)
        if s == TUJUAN:
            return g[s], len(selesai)
        if s in selesai:
            continue
        selesai.add(s)
        k = s.index(0)
        for j in (k - 3, k + 3, k - 1 if k % 3 else -1, k + 1 if k % 3 < 2 else -1):
            if 0 <= j < 9:
                l = list(s)
                l[k], l[j] = l[j], l[k]
                t = tuple(l)
                if g[s] + 1 < g.get(t, 99):
                    g[t] = g[s] + 1
                    heapq.heappush(antre, (g[t] + h(t), t))

awal = (8, 1, 3, 4, 0, 2, 7, 6, 5)
for nama, h in (("tanpa heuristik", lambda s: 0), ("salah tempat", h1), ("Manhattan", h2)):
    print(f"{nama:<16} h awal {h(awal):>2}, langkah {bintang(awal, h)[0]}, keadaan diperiksa {bintang(awal, h)[1]}")`,
      keluaran: `tanpa heuristik  h awal  0, langkah 14, keadaan diperiksa 4157
salah tempat     h awal  5, langkah 14, keadaan diperiksa 201
Manhattan        h awal 10, langkah 14, keadaan diperiksa 56`,
      catatan: '**Manhattan lebih baik.** Keduanya tidak pernah melebihi biaya sebenarnya, jadi keduanya menemukan jawaban terpendek. Tetapi nilai Manhattan selalu sama atau lebih besar, sehingga lebih dekat ke kenyataan dan lebih sedikit keadaan yang harus diperiksa.'
    },
    {
      petunjuk: 'Simpan asal setiap petak, lalu telusuri mundur dari tujuan untuk menggambarnya.',
      bahasa: 'python',
      kode: `import heapq

PETA = ["..............", "...###......G.", "..............", ".S.......###..", "..............", "..............", "..........##.."]
cari = lambda c: next((b, r.index(c)) for b, r in enumerate(PETA) if c in r)
S, G = cari("S"), cari("G")
h = lambda p: abs(p[0] - G[0]) + abs(p[1] - G[1])

def jalan(pakai_g):
    g, asal, selesai, antre = {S: 0}, {S: None}, set(), [(0, S)]
    while antre:
        _, p = heapq.heappop(antre)
        if p in selesai:
            continue
        selesai.add(p)
        if p == G:
            break
        for db, dk in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            q = p[0] + db, p[1] + dk
            if 0 <= q[0] < 7 and 0 <= q[1] < 14 and PETA[q[0]][q[1]] != "#" and g[p] + 1 < g.get(q, 999):
                g[q], asal[q] = g[p] + 1, p
                heapq.heappush(antre, ((g[q] if pakai_g else 0) + h(q), q))
    rute, p = [], G
    while p:
        rute.append(p)
        p = asal[p]
    return rute[::-1]

for nama, pakai_g in (("Greedy", False), ("A*", True)):
    rute = jalan(pakai_g)
    print(nama, len(rute) - 1, "langkah")
    for b, baris in enumerate(PETA):
        print("  " + "".join("o" if (b, k) in rute and c == "." else c for k, c in enumerate(baris)))`,
      keluaran: `Greedy 15 langkah
  ..ooooooooooo.
  .oo###......G.
  .o............
  .S.......###..
  ..............
  ..............
  ..........##..
A* 13 langkah
  ..............
  ...###ooooooG.
  .oooooo.......
  .S.......###..
  ..............
  ..............
  ..........##..`,
      catatan: `Greedy salah pilih di **baris kedua dari atas**. Ia naik sampai sejajar dengan tujuan, karena jaraknya terus berkurang, lalu tertahan oleh \`###\`. Satu-satunya jalan maju adalah naik satu baris lagi, menyusuri tepi atas, dan turun di ujungnya. Naik dan turun itu dua langkah tambahannya.

\`A*\` juga menghitung langkah yang sudah ditempuh. Saat greedy harus menjauh dari tujuan, f di jalan itu naik menjadi 15. Jalan lewat bawah penghalang masih bernilai 13, jadi jalan itu yang diteruskan.`
    },
    {
      petunjuk: 'Performance, Environment, Actuators, Sensors.',
      jawab: `| Bagian | Ojek otonom |
|---|---|
| **P**erformance (ukuran keberhasilan) | selamat, sampai tepat waktu, mematuhi aturan lalu lintas, nyaman, hemat energi |
| **E**nvironment (lingkungan) | jalan, kendaraan lain, pejalan kaki, cuaca, penumpang |
| **A**ctuators (alat bertindak) | gas, rem, setang, lampu sein, klakson, layar |
| **S**ensors (alat mengindra) | kamera, lidar, GPS, sensor kecepatan, sensor kemiringan, mikrofon |

Ukuran keberhasilannya harus ditulis lebih dulu, dan lengkap. Kalau hanya ditulis "sampai secepat mungkin", agen yang patuh pada ukuran itu akan menerobos lampu merah.`
    },
    {
      petunjuk: 'MIN mengambil yang terkecil di setiap cabang. Akar mengambil yang terbesar.',
      jawab: `- MIN pertama: min(3, 12, 8) = **3**
- MIN kedua: min(2, 4, 6) = **2**
- MIN ketiga: min(14, 5, 2) = **2**
- Akar MAX: max(3, 2, 2) = **3**

**Yang terpangkas: 4 dan 6 di cabang kedua.**

Setelah cabang pertama, MAX sudah punya jaminan 3 (alpha = 3). Di cabang kedua, daun pertamanya 2. MIN pasti memilih 2 atau lebih kecil, jadi cabang ini tidak mungkin mengalahkan 3. Sisanya tidak perlu dilihat.

Di cabang ketiga, 14 dan 5 masih lebih besar dari 3, sehingga harus terus diperiksa. Daun terakhirnya 2, dan sesudahnya tidak ada lagi yang bisa dipangkas.

Kalau urutannya 2, 5, 14, dua daun terakhir akan ikut terpangkas. **Urutan pemeriksaan** menentukan hematnya.`
    },
    {
      petunjuk: 'Bandingkan banyaknya langkah yang mungkin di setiap giliran dan panjang permainannya.',
      jawab: `| | Tic-tac-toe | Catur |
|---|---|---|
| Pilihan per giliran | paling banyak 9, terus berkurang | sekitar 35 |
| Panjang permainan | paling banyak 9 langkah | sekitar 80 langkah |
| Besar pohonnya | 549.946 posisi | sekitar 35⁸⁰, yaitu 10¹²³ |

Memeriksa semiliar posisi per detik sejak alam semesta lahir pun baru sekitar 4 × 10²⁶ posisi.

**Yang dilakukan program catur:** mencari sampai kedalaman tertentu saja, lalu **menaksir** nilai posisinya dengan fungsi evaluasi, misalnya jumlah bidak dan keamanan raja. Alpha-beta memangkas cabang yang tidak berguna. Program modern memakai jaringan syaraf sebagai penaksirnya.

Jadi jawabannya bukan "langkah terbaik", tetapi "langkah terbaik sejauh yang sempat dilihat".`
    }
  ]
});

TOPICS.push({
  id: 'kb-csp',
  judul: 'Kepuasan Kendala (CSP): Backtracking, MRV & Penyempitan',
  kategori: 'kecerdasan-buatan',
  tag: [
    'CSP',
    'constraint satisfaction',
    'kendala',
    'backtracking',
    'forward checking',
    'MRV',
    'LCV',
    'AC-3',
    'pewarnaan peta',
    'penjadwalan'
  ],
  ringkas: 'Mencari jawaban yang memenuhi semua aturan sekaligus, sambil memangkas pilihan yang sudah pasti gagal.',
  fungsi: `**Sudoku, jadwal kuliah, dan mewarnai peta ternyata satu masalah yang sama.**

Terpakai di:

- **Jadwal kuliah dan ujian** — tidak ada mahasiswa yang bentrok
- **Sudoku dan teka-teki silang** — setiap kotak punya aturan
- **Penugasan dan penjadwalan petugas** — siapa bisa di jam berapa
- **Konfigurasi produk** — komponen mana yang cocok satu sama lain`,
  feynman: {
    inti: `Kamu mengatur tempat duduk di acara keluarga. Paman tidak mau dekat bibi. Kakek harus dekat pintu. Dua sepupu harus sebangku.

Cara buruk: coba semua susunan. Cara yang lebih baik: isi satu per satu, dan mundur begitu ada yang bertengkar.

Cara yang pintar menambah dua kebiasaan:

- Dudukkan dulu orang yang **pilihannya paling sedikit**. Kakek dulu, karena kursinya cuma satu
- Setiap kali seseorang duduk, **coret** kursi yang jadi terlarang bagi yang lain. Kalau ada yang tidak punya kursi lagi, langsung mundur`,
    istilah: [
      {
        awam: 'orang yang harus duduk',
        teknis: 'variabel'
      },
      {
        awam: 'kursi yang boleh dipakai',
        teknis: 'domain'
      },
      {
        awam: 'aturan siapa dekat siapa',
        teknis: 'kendala'
      },
      {
        awam: 'dahulukan yang pilihannya sedikit',
        teknis: 'MRV'
      },
      {
        awam: 'mencoret kursi terlarang',
        teknis: 'forward checking'
      }
    ],
    uji: [
      'Kenapa mendahulukan variabel yang pilihannya paling sedikit mempercepat pencarian?',
      'Apa bedanya backtracking biasa dengan forward checking?',
      'Kenapa CSP tidak membutuhkan fungsi jarak seperti A*?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa merumuskan masalah sebagai variabel, domain, dan kendala, lalu menyelesaikannya dengan backtracking yang dipangkas.',
    alat: [
      'Kertas',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Tentukan variabelnya',
        isi: 'Apa saja yang harus diisi?'
      },
      {
        judul: 'Tentukan domainnya',
        isi: 'Nilai apa saja yang boleh untuk masing-masing?'
      },
      {
        judul: 'Tulis kendalanya',
        isi: 'Pasangan mana yang tidak boleh sama, atau syarat lainnya.'
      },
      {
        judul: 'Pilih variabel dengan MRV',
        isi: 'Sisa pilihannya paling sedikit.'
      },
      {
        judul: 'Isi, coret, dan mundur kalau perlu',
        isi: 'Kembalikan domainnya saat mundur.'
      }
    ],
    cek: [
      'Kamu bisa merumuskan jadwal ujian sebagai CSP',
      'Kamu bisa menunjukkan langkah yang dihemat oleh forward checking'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Tiga unsurnya**

- **Variabel**: X₁, X₂, dan seterusnya
- **Domain**: nilai yang boleh untuk setiap variabel
- **Kendala**: gabungan nilai yang diizinkan

Contoh pewarnaan peta: variabelnya wilayah, domainnya warna, kendalanya "yang bertetangga harus berbeda".

**Bedanya dengan pencarian biasa**

Di A*, yang dicari adalah **jalan** menuju tujuan. Di CSP, urutannya tidak penting. Yang dicari hanya **keadaan akhir** yang sah.

**Backtracking**

Isi satu variabel, periksa kendalanya, lanjut. Kalau buntu, batalkan yang terakhir.

**Yang mempercepatnya**

| Teknik | Pertanyaannya | Caranya |
|---|---|---|
| MRV | variabel mana dulu? | yang sisa nilainya paling sedikit |
| Derajat | kalau MRV-nya sama? | yang paling banyak kendalanya dengan yang belum terisi |
| LCV | nilai mana dulu? | yang paling sedikit mencoret pilihan tetangga |
| Forward checking | apa akibatnya? | coret nilai yang terlarang dari tetangga |
| AC-3 | ada akibat lanjutannya? | ulangi pencoretan sampai tidak ada yang berubah |

Kedengarannya berlawanan: variabel dipilih yang **paling sulit**, nilai dipilih yang **paling longgar**. Alasannya, semua variabel harus diisi, jadi lebih baik tahu gagalnya lebih awal. Sedangkan nilai cukup satu yang cocok.

**Konsistensi busur (AC-3)**

Busur X → Y disebut konsisten kalau setiap nilai X punya paling sedikit satu pasangan yang sah di Y. Nilai yang tidak punya pasangan dicoret. Kalau domain X berubah, semua tetangganya diperiksa lagi.

**Kalau tidak perlu lengkap: min-conflicts**

Isi semuanya secara acak, lalu perbaiki satu variabel yang bentrok berulang-ulang. Sering sangat cepat untuk masalah besar, tetapi tidak bisa membuktikan bahwa jawabannya **tidak ada**.

**Biayanya**

Paling buruk tetap eksponensial, dᵐ untuk m variabel dengan d nilai. Pemangkasan memperkecil kenyataannya, bukan batas terburuknya.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `from collections import deque

domain = {"A": {1, 2, 3}, "B": {1, 2, 3}, "C": {1, 2, 3}}
aturan = {("A", "B"): lambda a, b: a < b, ("B", "A"): lambda b, a: a < b,
          ("B", "C"): lambda b, c: b < c, ("C", "B"): lambda c, b: b < c}

antre = deque(aturan)
while antre:
    x, y = antre.popleft()
    buang = {v for v in domain[x] if not any(aturan[x, y](v, w) for w in domain[y])}
    if buang:
        domain[x] -= buang
        print(f"{x} terhadap {y}: coret {sorted(buang)}, sisa {sorted(domain[x])}")
        antre.extend((z, x) for z, t in aturan if t == x)`,
      penjelasan: `Aturannya A < B < C. AC-3 menyelesaikannya **tanpa menebak sama sekali**: A = 1, B = 2, C = 3.

Tidak selalu seberuntung ini. Biasanya AC-3 hanya memperkecil domain, dan sisanya tetap dicari dengan backtracking.`
    }
  ],
  kode: {
    python: String.raw`def selesaikan(domain, bentrok, pintar):
    langkah = 0
    def isi(terisi, dom):
        nonlocal langkah
        if len(terisi) == len(dom): return terisi
        sisa = [v for v in dom if v not in terisi]
        v = min(sisa, key=lambda x: len(dom[x])) if pintar else sisa[0]
        for nilai in dom[v]:
            langkah += 1
            if any(bentrok(v, nilai, u, w) for u, w in terisi.items()): continue
            baru = dom
            if pintar:                                  # forward checking
                baru = {u: ([nilai] if u == v else d if u in terisi else
                            [w for w in d if not bentrok(v, nilai, u, w)]) for u, d in dom.items()}
                if any(not d for d in baru.values()): continue
            hasil = isi({**terisi, v: nilai}, baru)
            if hasil: return hasil
        return None
    return isi({}, domain), langkah

# 1. Jadwal ujian: mata kuliah dengan peserta yang sama tidak boleh satu sesi
PESERTA = {"Algoritma": "ani budi", "Basis Data": "budi citra", "Jaringan": "citra dodi",
           "Statistika": "ani dodi", "AI": "budi dodi", "Web": "ani citra"}
orang = {k: set(v.split()) for k, v in PESERTA.items()}
def bentrok_ujian(a, x, b, y): return x == y and bool(orang[a] & orang[b])

for sesi in (2, 3):
    jawab, _ = selesaikan({m: list(range(1, sesi + 1)) for m in orang}, bentrok_ujian, True)
    print(f"{sesi} sesi:", "tidak mungkin" if jawab is None else "")
    if jawab:
        for s in range(1, sesi + 1): print(f"  sesi {s}: {', '.join(m for m in jawab if jawab[m] == s)}")

# 2. N ratu: satu ratu per baris, isinya kolom
def bentrok_ratu(a, x, b, y): return x == y or abs(a - b) == abs(x - y)
print("\nN ratu   biasa   MRV + forward checking")
for n in (6, 8, 12, 16):
    dom = {i: list(range(n)) for i in range(n)}
    _, biasa = selesaikan(dom, bentrok_ratu, False)
    papan, pintar = selesaikan(dom, bentrok_ratu, True)
    assert all(not bentrok_ratu(a, papan[a], b, papan[b]) for a in papan for b in papan if a < b)
    print(f"{n:>6} {biasa:>7} {pintar:>8}")`
  },
  output: `2 sesi: tidak mungkin
3 sesi: 
  sesi 1: Algoritma, Jaringan
  sesi 2: Basis Data, Statistika
  sesi 3: AI, Web

N ratu   biasa   MRV + forward checking
     6     171       27
     8     876       75
    12    3066      153
    16  160712       44`,
  proyek: [
    {
      nama: 'Menyusun jadwal ujian tanpa bentrok (percobaan untuk catatan ini)',
      isi: `Contoh kode menyusun enam ujian. Dengan dua sesi, program **membuktikan** bahwa jadwalnya mustahil. Dengan tiga sesi, jadwalnya ditemukan.

Bandingkan dengan algoritma genetika. GA bisa memberi jadwal yang hampir bagus untuk masalah besar, tetapi tidak pernah bisa berkata "tidak mungkin". Untuk aturan yang tidak boleh dilanggar sama sekali, mulailah dari CSP.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Lupa mengembalikan domain saat mundur.',
      kenapa: 'Nilai yang dicoret oleh pilihan yang salah tetap hilang, dan jawaban yang sah bisa terlewat.',
      benar: 'Buat salinan domain untuk setiap cabang, seperti di contoh kode, atau catat yang dicoret.'
    },
    {
      salah: 'Memulai dari variabel yang paling mudah.',
      kenapa: 'Kegagalannya baru ketahuan setelah banyak yang terisi.',
      benar: 'Pilih yang sisa nilainya paling sedikit.'
    },
    {
      salah: 'Mencampur aturan wajib dengan keinginan.',
      kenapa: '"Lebih baik pagi" bukan kendala. Kalau dijadikan kendala, jadwalnya mudah menjadi mustahil.',
      benar: 'Penuhi yang wajib dulu, lalu pilih yang terbaik di antara yang sah.'
    }
  ],
  analogi: `Mengisi teka-teki silang.

Kamu tidak mulai dari kotak pertama. Kamu mulai dari kata yang hurufnya sudah hampir penuh, karena kemungkinannya tinggal sedikit. Itu **MRV**. Setiap huruf yang kamu tulis langsung mempersempit kata yang memotongnya. Itu **forward checking**. Kalau sebuah kata tidak punya kemungkinan lagi, kamu menghapus yang terakhir, bukan semuanya.`,
  latihan: [
    'Rumuskan Sudoku 4 × 4 sebagai CSP: sebutkan variabel, domain, dan kendalanya.',
    'Warnai empat wilayah A, B, C, D dengan tiga warna. A bertetangga dengan semuanya, dan B dengan C. Kerjakan dengan forward checking di kertas.',
    'Kenapa MRV memilih yang tersulit, sedangkan LCV memilih yang terlonggar?',
    'Tambahkan kendala ke contoh jadwal: AI tidak boleh di sesi 1. Apakah tiga sesi masih cukup?',
    'Beri satu masalah yang lebih cocok diselesaikan dengan algoritma genetika daripada CSP, beserta alasannya.'
  ],
  kunci: [
    {
      petunjuk: 'Setiap kotak adalah variabel. Berapa kelompok yang isinya tidak boleh kembar?',
      jawab: `- **Variabel**: 16 kotak, misalnya K₁₁ sampai K₄₄
- **Domain**: {1, 2, 3, 4} untuk kotak kosong, dan satu angka saja untuk kotak yang sudah terisi
- **Kendala**: isi harus berbeda di setiap baris (4), kolom (4), dan blok 2 × 2 (4), jadi **12 kendala**

Kalau ditulis sebagai pasangan yang harus berbeda: setiap kotak punya 3 tetangga di baris, 3 di kolom, dan 1 lagi di blok yang belum terhitung, jadi 7. Semuanya 16 × 7 / 2 = **56 pasangan**.

Angka yang sudah terisi mempersempit domain tetangganya sejak awal. Banyak soal mudah selesai hanya dengan penyempitan itu, tanpa mencoba-coba.`
    },
    {
      petunjuk: 'Setiap kali memberi warna, coret warna itu dari daftar tetangganya.',
      jawab: `Warnanya M, H, B.

| Langkah | A | B | C | D |
|---|---|---|---|---|
| Awal | M H B | M H B | M H B | M H B |
| A = M | **M** | H B | H B | H B |
| B = H | M | **H** | B | H B |
| C = B | M | H | **B** | H B |
| D = H | M | H | B | **H** |

Setelah B = H, hanya C yang kehilangan H, karena D tidak bertetangga dengan B. D boleh berwarna sama dengan B.

Seandainya D juga bertetangga dengan B dan C, setelah langkah ketiga daftarnya kosong. Forward checking akan mengetahuinya **sebelum** sampai ke D, lalu mundur.`
    },
    {
      petunjuk: 'Yang satu memilih variabel, yang lain memilih nilai. Mana yang pasti harus dicoba?',
      jawab: `**MRV** memilih **variabel** yang pilihannya tinggal paling sedikit. Semua variabel pada akhirnya harus diisi, jadi kalau ada yang akan gagal, lebih baik ketahuan sekarang daripada setelah sepuluh langkah lagi.

**LCV** memilih **nilai** yang paling sedikit membatasi tetangganya. Tidak semua nilai harus dicoba. Kita hanya butuh satu yang berhasil, jadi mulai dari yang paling mungkin.

Jadi keduanya tidak bertentangan: **gagal secepatnya** untuk variabel, **berhasil secepatnya** untuk nilai.

Kalau yang dicari **semua** jawaban, LCV tidak ada gunanya, karena setiap nilai tetap harus dicoba.`
    },
    {
      petunjuk: 'Nomor sesi hanyalah nama. Apa yang terjadi kalau dua sesi ditukar seluruh isinya?',
      jawab: '**Masih cukup.** Jawaban di materi sudah memenuhinya: AI ada di sesi 3.',
      bahasa: 'python',
      kode: `PESERTA = {"Algoritma": "ani budi", "Basis Data": "budi citra", "Jaringan": "citra dodi",
           "Statistika": "ani dodi", "AI": "budi dodi", "Web": "ani citra"}
orang = {k: set(v.split()) for k, v in PESERTA.items()}

def isi(jadwal, sisa, domain):
    if not sisa:
        return jadwal
    m = min(sisa, key=lambda x: len(domain[x]))
    for s in domain[m]:
        if all(jadwal[l] != s or not orang[l] & orang[m] for l in jadwal):
            hasil = isi({**jadwal, m: s}, [x for x in sisa if x != m], domain)
            if hasil:
                return hasil

domain = {m: [1, 2, 3] for m in orang}
domain["AI"] = [2, 3]
hasil = isi({}, list(orang), domain)
for s in (1, 2, 3):
    print("sesi", s, [m for m in hasil if hasil[m] == s])`,
      keluaran: `sesi 1 ['Algoritma', 'Jaringan']
sesi 2 ['AI', 'Web']
sesi 3 ['Basis Data', 'Statistika']`,
      catatan: `Seandainya AI kebetulan jatuh di sesi 1, cukup tukar seluruh isi sesi 1 dengan sesi lain. Karena sesinya setara, satu larangan seperti ini tidak pernah menambah sesi.

Kalau dua mata kuliah yang bentrok sama-sama dibatasi ke satu sesi yang sama, barulah tidak ada jawabannya.`
    },
    {
      petunjuk: 'CSP mencari jawaban yang memenuhi semua syarat. Bagaimana kalau semua jawaban boleh, tetapi ada yang lebih baik?',
      jawab: `**Menentukan rute 40 titik pengiriman supaya jaraknya sependek mungkin.**

Setiap urutan adalah jawaban yang sah, jadi tidak ada kendala yang bisa dipakai untuk memangkas. Yang dicari adalah yang **terbaik**, dan nilainya bertingkat: 82 km lebih baik daripada 85 km. Algoritma genetika bisa mengikuti tingkatan itu sedikit demi sedikit.

CSP cocok untuk kebalikannya: syaratnya tegas, dan jawaban apa pun yang memenuhinya diterima.

Banyak masalah nyata berada di tengah. Jadwal kuliah punya syarat tegas (tidak boleh bentrok) dan keinginan (jangan ada jeda empat jam). Cara yang umum: pakai CSP untuk menemukan jadwal yang sah, lalu perbaiki dengan pencarian bertahap.`
    }
  ]
});
