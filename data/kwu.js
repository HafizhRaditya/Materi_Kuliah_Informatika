/* ============================================================
   kwu.js — materi Kewirausahaan (Semester 5)


   Ditambahkan 27 Des 2026 untuk menutup celah silabus, dari buku ajar
   dan standar yang umum dipakai; kodenya dijalankan sungguhan:
     - kwu-model-bisnis
   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Saat berkas ini ditulis, folder "Semester Lima/KWU" masih
   KOSONG. Sejak itu sudah ada 13 slide/PDF dan tugas proyek;
   isi di bawah BELUM dicocokkan ulang dengan bahan itu.
   Kerangkanya diambil dari pokok bahasan yang kutuliskan
   sendiri:

      1  Silabus & Pengantar Kewirausahaan
      2  Menjadi Wirausaha
      3  Berfikir Perubahan
      4  Berfikir Kreatif
      5  Berorientasi Pada Tindakan
      6  Pengambilan Resiko
      7  Kepemimpinan
      8  Etika Bisnis
      9  Faktor X
     10  Mencari Gagasan Usaha
     11  Pemasaran
     12  Manajemen Keuangan dan Pembiayaan Usaha
     13  Memulai Sebuah Usaha Baru
     14  Rencana Bisnis

   Urutan dan istilah itu -- khususnya "Berpikir Perubahan" dan
   "Faktor X" -- adalah ciri modul Kewirausahaan Rhenald Kasali
   dkk yang dipakai luas di perguruan tinggi Indonesia. Isi di
   sini disusun mengikuti kerangka itu ditambah pengetahuan
   umum, BUKAN dari slide dosen. Cocokkan lagi begitu materinya
   keluar.

   Bagian hitungan (BEP, marjin, arus kas, biaya akuisisi
   pelanggan) dihitung sungguhan dengan Python, karena di situlah
   mahasiswa Informatika bisa menambahkan ketelitian yang sering
   hilang dari rencana bisnis mahasiswa.
   ============================================================ */

TOPICS.push({
  id: 'kwu-pola-pikir',
  judul: 'Pola Pikir Wirausaha',
  kategori: 'kwu',
  tag: ['wirausaha', 'berpikir perubahan', 'kreatif', 'Faktor X', 'tindakan'],
  ringkas: 'Yang membedakan wirausaha bukan modal atau gagasan, melainkan cara menghadapi ketidakpastian.',

  fungsi: `**Melihat perubahan sebagai peluang, dan bertindak sebelum sepenuhnya yakin.**

Terpakai di:

- **Mencari ide usaha** — dari perubahan yang sedang terjadi
- **Kerja apa pun** — intrapreneur menciptakan hal baru di dalam perusahaan
- **Tugas kelompok** — orang yang bertindak lebih dulu biasanya yang memimpin
- **Menemukan keunggulanmu sendiri** — Faktor X sering terasa biasa bagi pemiliknya

Yang paling langsung berguna: **pisahkan menghasilkan gagasan dari menilainya.**

Keduanya memakai cara berpikir yang berlawanan. Melakukannya bersamaan membuat orang berhenti mengusulkan setelah dua penolakan — dan gagasan terbaik sering yang ketiga.

Dan satu kaidah yang menghemat banyak waktu: **sebagian besar ketidakpastian hanya bisa dijawab dengan mencoba**, bukan dengan berdebat.`,

  feynman: {
    inti: `Bayangkan dua orang yang sama-sama ingin memasak malam ini. Orang pertama menulis menu dulu, lalu berbelanja semua bahannya. Orang kedua membuka kulkas, melihat ada telur, sisa nasi, dan sedikit sayur, lalu bertanya, "Apa yang bisa kubuat dari ini?"

Wirausaha lebih sering berpikir seperti orang kedua. Ia mulai dari **apa yang sudah ia punya**: keterampilan, kenalan, bahan yang terbuang. Ia mencoba langkah kecil yang kerugiannya masih sanggup ditanggung, lalu menyesuaikan arah dari hasilnya.

Jadi yang membedakan wirausaha bukan modal besar atau ide brilian, melainkan **cara menghadapi ketidakpastian**: melihat sisa sebagai bahan, melihat masalah sebagai pesanan, dan tetap bergerak ketika rencana awal gagal.`,
    istilah: [
      { awam: 'mulai dari isi kulkas', teknis: 'prinsip bird in hand (effectuation)' },
      { awam: 'kerugian yang masih sanggup ditanggung', teknis: 'affordable loss' },
      { awam: 'mengubah arah setelah mencoba', teknis: 'pivot' },
      { awam: 'sisa yang diolah jadi produk', teknis: 'penciptaan nilai dari sumber daya terbuang' },
      { awam: 'potensi yang baru terlihat saat diuji', teknis: 'faktor X' },
      { awam: 'berwirausaha di dalam perusahaan', teknis: 'intrapreneur' }
    ],
    uji: [
      'Kenapa memulai dari sumber daya yang sudah dimiliki mengurangi risiko?',
      'Beri contoh sesuatu yang dianggap sisa tetapi bisa menjadi produk.',
      'Apa bedanya pemilik usaha dengan wirausaha?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya daftar gagasan usaha yang berasal dari perubahan nyata, dan tahu Faktor X-mu sendiri.`,
    alat: [
      'Kertas',
      'Beberapa teman untuk curah gagasan'
    ],
    langkah: [
      { judul: 'Daftar perubahan di sekitarmu',
        isi: `Tulis sepuluh hal yang **berubah** dalam dua tahun terakhir di lingkunganmu: kebiasaan, teknologi, peraturan, harga.

Untuk tiap perubahan, tanyakan: **kebutuhan baru apa yang ia ciptakan, yang belum ada yang melayani?**` },
      { judul: 'Jalankan curah gagasan yang terpisah',
        isi: `Dua puluh menit **tanpa penilaian sama sekali**. Gagasan aneh diterima, dicatat, dan dilanjutkan.

Baru setelah waktunya habis, nilai dengan tegas.

Bandingkan jumlah gagasan yang keluar dengan sesi biasa yang menilai sambil jalan. Selisihnya besar.` },
      { judul: 'Temukan Faktor X-mu',
        isi: `Tanyakan ke lima orang: *"menurutmu, apa yang aku kuasai yang orang lain kesulitan?"*

Jawabannya sering mengejutkan, karena Faktor X biasanya terasa **biasa saja** bagi pemiliknya — justru karena ia menguasainya tanpa merasa berusaha.

Untuk mahasiswa Informatika, kemampuan menjelaskan hal teknis ke orang awam sangat sering muncul.` },
      { judul: 'Uji satu gagasan dalam satu hari',
        isi: `Ambil satu gagasan, lalu **hari ini juga** tawarkan ke sepuluh orang.

Satu hari mencoba menjawab lebih pasti daripada seminggu berdebat.

Catat jawabannya apa adanya, termasuk yang menolak — penolakan adalah informasi.` },
      { judul: 'Hitung nilai pelanggan dengan jujur',
        isi: `Untuk gagasanmu, hitung: berapa ia belanja per bulan, berapa lama bertahan, berapa orang yang ia rujuk.

Angka ini menjelaskan kenapa etika bisnis bukan sekadar moral — kepercayaan yang hilang jauh lebih mahal daripada keuntungan sesaat.` },
      { judul: 'Amati penurunan yang belum terasa',
        isi: `Kalau kamu punya usaha atau mengamati satu usaha, hitung perubahannya dalam **persentase**, bukan selisih mutlak.

Penurunan tetap dua puluh persen per tahun terasa ringan bertahun-tahun lalu tiba-tiba parah.

Saat perubahannya sudah jelas terasa, sebagian besar waktu untuk menanggapinya sudah habis.` },
      { judul: 'Kerjakan satu hal kecil minggu ini',
        isi: `Berorientasi pada tindakan bukan slogan. Pilih satu langkah yang bisa selesai minggu ini: satu wawancara, satu maket, satu penawaran.

Yang membedakan orang yang berwirausaha dari yang cuma punya gagasan adalah **langkah pertama yang benar-benar dikerjakan**.` }
    ],
    cek: [
      'Kamu punya sepuluh perubahan beserta kebutuhan baru yang ia ciptakan',
      'Sesi curah gagasan terpisah menghasilkan jauh lebih banyak gagasan',
      'Kamu sudah menawarkan satu gagasan ke sepuluh orang sungguhan'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa bukan soal gagasan',

  konsep: `
**Kewirausahaan** adalah kemampuan **menciptakan nilai** dari sumber daya yang ada, dengan menanggung **risiko dan ketidakpastian**.

Perhatikan dua kata terakhir. Menciptakan nilai saja bisa dilakukan karyawan. Yang membedakan wirausaha adalah **siapa yang menanggung akibatnya kalau salah**.

**Wirausaha bukan berarti punya usaha**

Salah paham yang paling dasar. Orang bisa punya toko dan **tidak berwirausaha sama sekali** — kalau ia cuma menjalankan pola yang sudah ada tanpa mengubah apa pun.

Sebaliknya, karyawan bisa **berwirausaha di dalam perusahaan** — disebut *intrapreneur*.

Yang menentukan bukan status kepemilikan, melainkan **apakah kamu menciptakan sesuatu yang belum ada dan menanggung risikonya**.

**Berpikir perubahan**

Modul kewirausahaan menaruh ini di awal karena satu alasan: **wirausaha hidup dari perubahan**.

Perubahan yang bagi orang lain adalah ancaman, bagi wirausaha adalah **peluang** — karena setiap perubahan menciptakan kebutuhan baru yang belum ada yang melayani.

Yang menghalangi bukan ketidaktahuan, melainkan **kenyamanan**. Orang menolak perubahan bukan karena tidak paham, melainkan karena **yang lama masih cukup enak**.

Dan di sinilah letak jebakannya: **yang lama berhenti cukup enak secara mendadak**, bukan perlahan. Warung fotokopi tidak menyusut sedikit demi sedikit — ia baik-baik saja sampai tiba-tiba tidak.

**Berpikir kreatif**

Kreativitas dalam kewirausahaan **bukan** soal menemukan sesuatu yang belum pernah ada. Ia soal **menghubungkan hal yang sudah ada dengan cara yang belum terpikir**.

Penghambat yang lazim disebut:

- **Merasa tidak kreatif** — kepercayaan yang memenuhi dirinya sendiri
- **Takut salah dan ditertawakan**
- **Terpaku pada satu jawaban benar** — kebiasaan dari sekolah
- **Terlalu cepat menilai** — gagasan dibunuh sebelum sempat berkembang
- **Menganggap bermain itu tidak serius**

Butir keempat yang paling merugikan saat curah gagasan. Menilai dan menghasilkan gagasan memakai **cara berpikir yang berlawanan**; melakukan keduanya bersamaan membuat keduanya buruk.

**Berorientasi pada tindakan**

Ciri wirausaha yang paling membedakan dalam praktik: ia **lebih cepat mencoba daripada menyempurnakan rencana**.

Bukan karena rencana tidak penting, melainkan karena **sebagian besar ketidakpastian hanya bisa dijawab dengan mencoba**.

Kamu bisa berdebat berminggu-minggu tentang apakah orang mau membayar; satu hari menawarkannya kepada sepuluh orang **menjawabnya lebih pasti** daripada seluruh perdebatan itu.

**Faktor X**

Istilah dari modul Kasali: **potensi yang dimiliki setiap orang, yang bisa berkembang menjadi keunggulan**.

Ciri-cirinya:

- **Dimiliki setiap orang**, tetapi **tidak semua menemukannya**
- **Tersembunyi**, dan sering baru terlihat saat diuji keadaan
- **Berkembang kalau diasah**, mengecil kalau diabaikan
- **Berbeda-beda** antar orang — dan itu justru kekuatannya

Faktor X sering berupa hal yang bagimu **terasa biasa saja**, justru karena kamu menguasainya tanpa merasa berusaha.

Contoh untuk mahasiswa Informatika: kemampuan **menjelaskan hal teknis kepada orang awam** terasa biasa bagimu — dan sangat langka bagi orang yang membutuhkannya.

**Kepemimpinan**

Wirausaha harus memimpin sebelum punya wewenang. Ia mengajak orang bekerja untuk sesuatu yang **belum terbukti**, sering tanpa bisa membayar setimpal.

Yang dipakai bukan jabatan, melainkan **kejelasan arah** dan **kepercayaan**.

**Etika bisnis**

Sering dianggap pelajaran moral yang ditempelkan. Padahal ia punya alasan yang sangat praktis.

Bisnis berjalan di atas **kepercayaan**, dan kepercayaan adalah aset yang **dibangun lambat dan hilang seketika**. Keuntungan sekali dari menipu pelanggan hampir selalu **lebih kecil** daripada nilai hubungan jangka panjang yang hilang.

Untuk usaha kecil yang bergantung pada **cerita dari mulut ke mulut**, hitungannya bahkan tidak dekat.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# KENAPA MENILAI DAN MENGGAGAS TIDAK BOLEH BERSAMAAN\n#\n# Menghasilkan gagasan menuntut cara berpikir MELEBAR:\n#   "apa lagi? apa lagi? tidak apa-apa kalau aneh"\n#\n# Menilai gagasan menuntut cara berpikir MENYEMPIT:\n#   "mana yang paling mungkin? apa kelemahannya?"\n#\n# Keduanya BERLAWANAN. Melakukannya bersamaan\n# membuat keduanya buruk:\n#\n#   gagasan ke-1  -> langsung dinilai -> "ah, tidak mungkin"\n#   gagasan ke-2  -> langsung dinilai -> "sudah ada yang buat"\n#   gagasan ke-3  -> tidak jadi diucapkan sama sekali\n#\n# Yang hilang bukan gagasan buruk yang tersaring.\n# Yang hilang adalah gagasan BAIK yang tidak sempat\n# muncul, karena orangnya berhenti mencoba.',
      penjelasan: `
Ini satu-satunya bagian dari "berpikir kreatif" yang bisa **dibuktikan dengan angka**, dan hasilnya mengejutkan.

Bayangkan sesi curah gagasan dua puluh menit dengan lima orang.

Pada **cara yang bercampur**, setiap gagasan langsung ditanggapi. Tanggapan itu makan waktu — mungkin satu menit per gagasan untuk berdebat.

Dan ada akibat kedua yang lebih besar: setelah dua atau tiga gagasan ditolak, **orang berhenti mengusulkan**. Bukan karena kehabisan gagasan, melainkan karena **biaya sosial** mengusulkan sesuatu yang akan ditertawakan terasa lebih besar daripada manfaatnya.

Pada **cara yang dipisah**, dua puluh menit pertama **tidak ada penilaian sama sekali**. Gagasan aneh diterima, dicatat, dan dilanjutkan.

Sekarang perhatikan apa yang sebenarnya hilang pada cara pertama.

Bukan gagasan buruk — itu memang layak tersaring. Yang hilang adalah **gagasan baik yang tidak sempat muncul**, dan itu terjadi karena dua sebab yang saling menguatkan:

**Pertama**, gagasan baik sering **datang setelah** gagasan buruk. Gagasan ke-15 lahir karena gagasan ke-12 yang konyol memancing arah baru. Kalau ke-12 dibunuh, ke-15 **tidak pernah ada**.

**Kedua**, orang yang gagasannya ditolak dua kali akan **menyimpan yang ketiga**. Dan yang ketiga itu mungkin yang terbaik — kamu tidak akan pernah tahu.

Karena itu aturan curah gagasan yang lazim bukan sekadar sopan santun. **"Jangan menilai dulu"** adalah aturan **teknis** untuk menjaga jumlah gagasan tetap mengalir.

Dan aturan pendampingnya sama pentingnya: **setelah waktunya habis, barulah menilai — dan menilailah dengan tegas.** Curah gagasan yang tidak pernah masuk tahap penilaian menghasilkan daftar panjang yang tidak berujung pada apa pun.

Pemisahan itulah kuncinya. Bukan "selalu terbuka", bukan "selalu kritis" — melainkan **terbuka dulu, kritis kemudian**.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Pola pikir wirausaha -- dengan hitungan
# ============================================

# --------------------------------------------
# 1. Wirausaha bukan soal status kepemilikan
# --------------------------------------------
ORANG = [
    ("Pemilik warung yang menjual sama seperti 20 tahun lalu",
     True, False, "punya usaha, tapi tidak berwirausaha"),
    ("Karyawan yang merintis lini produk baru di perusahaannya",
     False, True, "intrapreneur -- berwirausaha tanpa memiliki"),
    ("Mahasiswa yang membuat jasa titip dan menanggung ruginya",
     False, True, "berwirausaha meski belum punya badan usaha"),
    ("Pewaris toko yang menjalankan pola yang sudah ada",
     True, False, "memiliki, tapi tidak menciptakan apa pun baru"),
]

print("--- wirausaha bukan soal status kepemilikan ---")
print("  " + "orang".ljust(56) + "punya".rjust(7) +
      "wirausaha".rjust(11))
for nama, punya, wira, ket in ORANG:
    print("  " + nama.ljust(56) + ("ya" if punya else "tidak").rjust(7) +
          ("YA" if wira else "tidak").rjust(11))
    print("  " + " " * 56 + "-> " + ket)

print("")
print("  Yang menentukan bukan kepemilikan, melainkan apakah")
print("  kamu MENCIPTAKAN sesuatu yang belum ada dan MENANGGUNG")
print("  risikonya.")


# --------------------------------------------
# 2. Kenapa menilai dan menggagas harus DIPISAH
# --------------------------------------------
def sesi_bercampur(menit, orang):
    """Tiap gagasan langsung dinilai; setelah 2 penolakan
       tiap orang, ia berhenti mengusulkan."""
    gagasan = 0
    berhenti = 0
    penolakan = {i: 0 for i in range(orang)}
    waktu = 0.0
    giliran = 0
    while waktu < menit and berhenti < orang:
        i = giliran % orang
        giliran += 1
        if penolakan[i] >= 2:
            continue
        gagasan += 1
        waktu += 0.3          # mengusulkan
        waktu += 1.0          # berdebat menilainya
        if gagasan % 3 != 0:  # 2 dari 3 ditolak
            penolakan[i] += 1
            if penolakan[i] == 2:
                berhenti += 1
    return gagasan, berhenti


def sesi_dipisah(menit, orang):
    """Tidak ada penilaian selama waktu menggagas."""
    waktu = 0.0
    gagasan = 0
    while waktu < menit:
        gagasan += 1
        waktu += 0.3
    return gagasan, 0


print("")
print("--- sesi curah gagasan 20 menit, 5 orang ---")
print("  " + "cara".ljust(28) + "gagasan".rjust(9) +
      "orang yang berhenti".rjust(22))
for nama, fungsi in [("Menilai sambil menggagas", sesi_bercampur),
                     ("Menggagas dulu, nilai nanti", sesi_dipisah)]:
    g, b = fungsi(20, 5)
    print("  " + nama.ljust(28) + str(g).rjust(9) + str(b).rjust(22))

print("")
print("  Yang hilang pada cara pertama BUKAN gagasan buruk --")
print("  itu memang layak tersaring.")
print("")
print("  Yang hilang adalah gagasan BAIK yang tidak sempat")
print("  muncul, karena dua sebab yang saling menguatkan:")
print("      (a) gagasan baik sering datang SETELAH gagasan")
print("          buruk yang memancing arah baru")
print("      (b) orang yang ditolak dua kali menyimpan yang")
print("          ketiga -- dan yang ketiga mungkin yang terbaik")


# --------------------------------------------
# 3. Berorientasi tindakan: berdebat vs mencoba
# --------------------------------------------
print("")
print("--- berdebat vs mencoba ---")
PERTANYAAN = [
    ("Apakah orang mau membayar untuk ini?",
     "berminggu-minggu", "tawarkan ke 10 orang, 1 hari"),
    ("Berapa harga yang pas?",
     "berhari-hari", "coba 3 harga berbeda, 1 minggu"),
    ("Fitur mana yang paling dicari?",
     "berjam-jam rapat", "tanya 20 calon pengguna, 2 hari"),
    ("Apakah namanya mudah diingat?",
     "berdebat tanpa ujung", "sebut ke 15 orang, 1 jam"),
]
print("  " + "pertanyaan".ljust(38) + "kalau didebatkan".ljust(20) +
      "kalau dicoba")
for tanya, debat, coba in PERTANYAAN:
    print("  " + tanya.ljust(38) + debat.ljust(20) + coba)

print("")
print("  Bukan berarti rencana tidak penting. Tapi sebagian besar")
print("  ketidakpastian HANYA BISA dijawab dengan mencoba --")
print("  dan mencobanya sering jauh lebih murah daripada")
print("  memperdebatkannya.")


# --------------------------------------------
# 4. Faktor X: sering terasa biasa bagi pemiliknya
# --------------------------------------------
print("")
print("--- Faktor X ---")
CIRI = [
    "Dimiliki SETIAP orang, tapi tidak semua menemukannya",
    "Tersembunyi -- sering baru terlihat saat diuji keadaan",
    "Berkembang kalau diasah, mengecil kalau diabaikan",
    "Berbeda-beda antar orang, dan itu justru kekuatannya",
]
for c in CIRI:
    print("  - " + c)

print("")
print("  Faktor X sering berupa hal yang bagimu TERASA BIASA,")
print("  justru karena kamu menguasainya tanpa merasa berusaha.")
print("")
CONTOH = [
    ("Menjelaskan hal teknis ke orang awam",
     "biasa saja", "sangat langka & dicari"),
    ("Sabar menelusuri bug berjam-jam",
     "biasa saja", "banyak orang menyerah di menit ke-20"),
    ("Merapikan data berantakan",
     "membosankan", "dibayar mahal di banyak tempat"),
    ("Kenal banyak orang lintas jurusan",
     "kebetulan", "jalan masuk ke pasar pertama"),
]
print("  " + "kemampuan".ljust(38) + "terasa".ljust(14) + "sebenarnya")
for nama, rasa, nyata in CONTOH:
    print("  " + nama.ljust(38) + rasa.ljust(14) + nyata)


# --------------------------------------------
# 5. Etika bisnis, dihitung
# --------------------------------------------
def nilai_pelanggan(belanja_per_bulan, bulan_bertahan, rujukan):
    """Nilai seorang pelanggan = belanjanya sendiri
       + belanja orang yang ia rujuk."""
    sendiri = belanja_per_bulan * bulan_bertahan
    dari_rujukan = rujukan * belanja_per_bulan * bulan_bertahan
    return sendiri + dari_rujukan


print("")
print("--- etika bisnis, dihitung ---")
print("  Usaha kecil yang hidup dari cerita mulut ke mulut.")
print("")

BELANJA = 150_000
BULAN = 24
RUJUKAN = 2.5

jujur = nilai_pelanggan(BELANJA, BULAN, RUJUKAN)
untung_menipu = 200_000       # untung sekali dari menaikkan harga diam-diam
# kalau ketahuan: pelanggan pergi DAN merujuk secara negatif
menipu = untung_menipu + nilai_pelanggan(BELANJA, 1, -1.5)

def rp(x):
    tanda = "-" if x < 0 else ""
    return tanda + "Rp " + format(int(abs(x)), ",d").replace(",", ".")

print("  " + "pilihan".ljust(46) + "nilai seorang pelanggan")
print("  " + "Jujur, pelanggan bertahan 24 bulan".ljust(46) + rp(jujur))
print("  " + "  belanja sendiri".ljust(46) +
      rp(BELANJA * BULAN))
print("  " + "  dari 2,5 orang yang ia rujuk".ljust(46) +
      rp(RUJUKAN * BELANJA * BULAN))
print("")
print("  " + "Menipu sekali lalu ketahuan".ljust(46) + rp(menipu))
print("  " + "  untung sekali dari menipu".ljust(46) + rp(untung_menipu))
print("  " + "  belanja 1 bulan lalu pergi".ljust(46) + rp(BELANJA))
print("  " + "  1,5 orang BATAL datang karena cerita buruk".ljust(46) +
      rp(-1.5 * BELANJA))
print("")
print("  selisih: " + rp(jujur - menipu))
print("")
print("  Etika bisnis sering dianggap pelajaran moral yang")
print("  ditempelkan. Padahal alasannya sangat praktis:")
print("  kepercayaan DIBANGUN LAMBAT dan HILANG SEKETIKA,")
print("  dan untuk usaha yang hidup dari cerita mulut ke mulut,")
print("  hitungannya bahkan tidak dekat.")


# --------------------------------------------
# 6. Kenapa perubahan terasa mendadak
# --------------------------------------------
print("")
print("--- kenapa yang lama berhenti 'cukup enak' secara MENDADAK ---")
print("")
print("  " + "tahun".rjust(6) + "pelanggan".rjust(11) +
      "pendapatan".rjust(14) + "  rasanya")
pelanggan = 1000.0
for tahun in range(0, 8):
    pendapatan = pelanggan * 50_000
    if pelanggan >= 800:   rasa = "aman"
    elif pelanggan >= 500: rasa = "agak sepi, musiman mungkin"
    elif pelanggan >= 250: rasa = "mulai mengkhawatirkan"
    else:                  rasa = "TERLAMBAT"
    print("  " + str(2019 + tahun).rjust(6) +
          str(int(pelanggan)).rjust(11) +
          rp(pendapatan).rjust(14) + "  " + rasa)
    pelanggan *= 0.72          # turun 28% per tahun, tetap

print("")
print("  Penurunannya TETAP 28 persen setiap tahun -- tidak ada")
print("  yang mendadak sama sekali dalam angkanya.")
print("")
print("  Yang mendadak adalah KAPAN ia TERASA. Dua tahun")
print("  pertama masih bisa disebut 'musiman'; baru di tahun")
print("  kelima keadaannya jelas terlambat -- dan pada saat")
print("  itu yang tersisa tinggal seperlima.")
print("")
print("  Itulah kenapa berpikir perubahan ditaruh di AWAL modul:")
print("  saat perubahannya sudah TERASA, sebagian besar waktu")
print("  untuk menanggapinya sudah habis.")`
  },

  output: `--- wirausaha bukan soal status kepemilikan ---
  orang                                                     punya  wirausaha
  Pemilik warung yang menjual sama seperti 20 tahun lalu       ya      tidak
                                                          -> punya usaha, tapi tidak berwirausaha
  Karyawan yang merintis lini produk baru di perusahaannya  tidak         YA
                                                          -> intrapreneur -- berwirausaha tanpa memiliki
  Mahasiswa yang membuat jasa titip dan menanggung ruginya  tidak         YA
                                                          -> berwirausaha meski belum punya badan usaha
  Pewaris toko yang menjalankan pola yang sudah ada            ya      tidak
                                                          -> memiliki, tapi tidak menciptakan apa pun baru

  Yang menentukan bukan kepemilikan, melainkan apakah
  kamu MENCIPTAKAN sesuatu yang belum ada dan MENANGGUNG
  risikonya.

--- sesi curah gagasan 20 menit, 5 orang ---
  cara                          gagasan   orang yang berhenti
  Menilai sambil menggagas           14                     5
  Menggagas dulu, nilai nanti        67                     0

  Yang hilang pada cara pertama BUKAN gagasan buruk --
  itu memang layak tersaring.

  Yang hilang adalah gagasan BAIK yang tidak sempat
  muncul, karena dua sebab yang saling menguatkan:
      (a) gagasan baik sering datang SETELAH gagasan
          buruk yang memancing arah baru
      (b) orang yang ditolak dua kali menyimpan yang
          ketiga -- dan yang ketiga mungkin yang terbaik

--- berdebat vs mencoba ---
  pertanyaan                            kalau didebatkan    kalau dicoba
  Apakah orang mau membayar untuk ini?  berminggu-minggu    tawarkan ke 10 orang, 1 hari
  Berapa harga yang pas?                berhari-hari        coba 3 harga berbeda, 1 minggu
  Fitur mana yang paling dicari?        berjam-jam rapat    tanya 20 calon pengguna, 2 hari
  Apakah namanya mudah diingat?         berdebat tanpa ujungsebut ke 15 orang, 1 jam

  Bukan berarti rencana tidak penting. Tapi sebagian besar
  ketidakpastian HANYA BISA dijawab dengan mencoba --
  dan mencobanya sering jauh lebih murah daripada
  memperdebatkannya.

--- Faktor X ---
  - Dimiliki SETIAP orang, tapi tidak semua menemukannya
  - Tersembunyi -- sering baru terlihat saat diuji keadaan
  - Berkembang kalau diasah, mengecil kalau diabaikan
  - Berbeda-beda antar orang, dan itu justru kekuatannya

  Faktor X sering berupa hal yang bagimu TERASA BIASA,
  justru karena kamu menguasainya tanpa merasa berusaha.

  kemampuan                             terasa        sebenarnya
  Menjelaskan hal teknis ke orang awam  biasa saja    sangat langka & dicari
  Sabar menelusuri bug berjam-jam       biasa saja    banyak orang menyerah di menit ke-20
  Merapikan data berantakan             membosankan   dibayar mahal di banyak tempat
  Kenal banyak orang lintas jurusan     kebetulan     jalan masuk ke pasar pertama

--- etika bisnis, dihitung ---
  Usaha kecil yang hidup dari cerita mulut ke mulut.

  pilihan                                       nilai seorang pelanggan
  Jujur, pelanggan bertahan 24 bulan            Rp 12.600.000
    belanja sendiri                             Rp 3.600.000
    dari 2,5 orang yang ia rujuk                Rp 9.000.000

  Menipu sekali lalu ketahuan                   Rp 125.000
    untung sekali dari menipu                   Rp 200.000
    belanja 1 bulan lalu pergi                  Rp 150.000
    1,5 orang BATAL datang karena cerita buruk  -Rp 225.000

  selisih: Rp 12.475.000

  Etika bisnis sering dianggap pelajaran moral yang
  ditempelkan. Padahal alasannya sangat praktis:
  kepercayaan DIBANGUN LAMBAT dan HILANG SEKETIKA,
  dan untuk usaha yang hidup dari cerita mulut ke mulut,
  hitungannya bahkan tidak dekat.

--- kenapa yang lama berhenti 'cukup enak' secara MENDADAK ---

   tahun  pelanggan    pendapatan  rasanya
    2019       1000 Rp 50.000.000  aman
    2020        720 Rp 36.000.000  agak sepi, musiman mungkin
    2021        518 Rp 25.920.000  agak sepi, musiman mungkin
    2022        373 Rp 18.662.400  mulai mengkhawatirkan
    2023        268 Rp 13.436.928  mulai mengkhawatirkan
    2024        193  Rp 9.674.588  TERLAMBAT
    2025        139  Rp 6.965.703  TERLAMBAT
    2026        100  Rp 5.015.306  TERLAMBAT

  Penurunannya TETAP 28 persen setiap tahun -- tidak ada
  yang mendadak sama sekali dalam angkanya.

  Yang mendadak adalah KAPAN ia TERASA. Dua tahun
  pertama masih bisa disebut 'musiman'; baru di tahun
  kelima keadaannya jelas terlambat -- dan pada saat
  itu yang tersisa tinggal seperlima.

  Itulah kenapa berpikir perubahan ditaruh di AWAL modul:
  saat perubahannya sudah TERASA, sebagian besar waktu
  untuk menanggapinya sudah habis.`,

  proyek: [
    {
      nama: 'UMKM susu sapi perah (proyek KWU kelompok)',
      isi: `Proyek ini mempelajari sebuah usaha keluarga peternak sapi perah lewat kunjungan dan wawancara sekitar 33 menit dengan pemiliknya. Usahanya lahir persis dari pola pikir "mulai dari yang ada". Peternak biasanya menyetor susu ke koperasi, dan banyak susu yang tidak tertampung. Keluarga ini lalu menjual sisanya langsung ke konsumen untuk menambah penghasilan, dimulai, menurut pemiliknya, "dari tidak punya apa-apa".

Faktor X-nya terlihat pada **kolostrum**, susu dari hari-hari pertama setelah sapi melahirkan. Kolostrum tidak laku dijual sebagai susu biasa dan akan terbuang. Pemilik mengolahnya menjadi tahu susu yang menggumpal sendiri tanpa bahan penggumpal. Perjalanan usahanya juga memuat pivot yang menyakitkan: penjualan sempat mencapai 70 liter per hari di sebuah lapak ramai, lalu lapaknya dipindahkan ke lokasi yang sepi dan sebagian pelanggan tidak ikut pindah.

Kelompok sendiri ikut menyesuaikan arah. Produk yang awalnya dipilih untuk dipromosikan sudah diangkat kelompok lain, jadi fokusnya diganti ke tahu susu. Karena tidak ada fotonya, kelompok menggambar ilustrasi sederhana dan memakainya di semua media supaya seragam.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyamakan berwirausaha dengan memiliki usaha.',
      kenapa: 'Orang bisa memiliki toko dan sekadar menjalankan pola yang sudah ada tanpa menciptakan apa pun, sedangkan karyawan bisa merintis lini baru di perusahaannya dan menanggung risikonya. Yang menentukan adalah penciptaan nilai baru beserta risikonya, bukan status kepemilikan.',
      benar: 'Nilai dari dua hal: apakah ada sesuatu yang belum ada yang kamu ciptakan, dan apakah kamu yang menanggung akibatnya kalau salah.'
    },
    {
      salah: 'Menilai gagasan sambil mengumpulkannya dalam satu sesi curah gagasan.',
      kenapa: 'Menghasilkan gagasan menuntut cara berpikir yang melebar sedangkan menilai menuntut yang menyempit, sehingga melakukan keduanya bersamaan membuat keduanya buruk. Setelah dua atau tiga penolakan orang berhenti mengusulkan, dan gagasan baik yang biasanya lahir dari gagasan konyol sebelumnya tidak pernah muncul.',
      benar: 'Pisahkan waktunya: kumpulkan tanpa menilai sama sekali, lalu setelah waktunya habis nilailah dengan tegas.'
    },
    {
      salah: 'Menyempurnakan rencana bisnis sebelum menguji apakah ada yang mau membayar.',
      kenapa: 'Sebagian besar ketidakpastian sebuah usaha hanya bisa dijawab dengan mencoba, dan mencobanya biasanya jauh lebih murah daripada memperdebatkannya. Menawarkan kepada sepuluh orang dalam satu hari menjawab lebih pasti daripada rapat berminggu-minggu.',
      benar: 'Cari pertanyaan yang bisa diuji murah, uji lebih dulu, lalu susun rencana di atas jawaban yang sudah didapat.'
    },
    {
      salah: 'Mengira Faktor X berupa bakat luar biasa yang jelas terlihat.',
      kenapa: 'Faktor X justru sering berupa hal yang terasa biasa bagi pemiliknya, karena ia menguasainya tanpa merasa berusaha. Kemampuan menjelaskan hal teknis kepada orang awam terasa sepele bagi mahasiswa Informatika padahal sangat langka bagi yang membutuhkannya.',
      benar: 'Cari hal yang bagi orang lain sulit tetapi bagimu tidak terasa berat, dan tanyakan kepada orang lain apa yang mereka anggap kamu kuasai.'
    },
    {
      salah: 'Memandang etika bisnis sebagai pelajaran moral yang tidak berhubungan dengan keuntungan.',
      kenapa: 'Bisnis berjalan di atas kepercayaan, yang dibangun lambat dan hilang seketika. Untuk usaha kecil yang hidup dari cerita mulut ke mulut, keuntungan sekali dari menipu jauh lebih kecil daripada nilai pelanggan beserta orang-orang yang ia rujuk.',
      benar: 'Hitung nilai pelanggan sepanjang hubungannya beserta rujukannya, lalu bandingkan dengan keuntungan sesaat yang ditawarkan jalan pintas.'
    },
    {
      salah: 'Menunggu sampai penurunan usaha benar-benar terasa sebelum menanggapi perubahan.',
      kenapa: 'Penurunan yang tetap secara persentase terasa ringan bertahun-tahun lalu tiba-tiba menjadi parah, karena yang berkurang selalu persentase dari sisa yang makin kecil. Saat perubahannya terasa jelas, sebagian besar waktu untuk menanggapinya sudah habis.',
      benar: 'Pantau kecenderungan dalam persentase, bukan selisih mutlak, dan tanggapi ketika angkanya masih terlihat baik-baik saja.'
    }
  ],

  analogi: `Bayangkan dua orang menghadapi **jembatan yang sedang dibangun** menuju kota sebelah.

Yang pertama berpikir: *"Wah, kalau jembatannya jadi, orang tidak lewat depan warung saya lagi."*

Yang kedua berpikir: *"Kalau jembatannya jadi, akan ada ribuan orang yang lewat setiap hari — dan tidak satu pun tahu di mana beli makan di sisi sana."*

**Fakta yang sama. Kesimpulan yang berlawanan.**

Dan itulah yang dimaksud **berpikir perubahan**: bukan menyukai perubahan, melainkan **melihat kebutuhan baru yang ia ciptakan**.

Sekarang **kenapa perubahan terasa mendadak**.

Bayangkan warung yang pelanggannya berkurang **28 persen setiap tahun** — tetap, tidak pernah berubah.

Tahun pertama: dari 1000 jadi 720. Terasa seperti tahun yang sepi.
Tahun kedua: 518. *"Musiman, nanti juga ramai lagi."*
Tahun ketiga: 373. Mulai gelisah, tetapi masih bisa bertahan.
Tahun keempat: 268. **Sekarang jelas ada yang salah.**

Empat tahun untuk **menyadari**. Dan pada saat itu, yang tersisa tinggal **seperempat**.

Angkanya **tidak pernah mendadak**. Yang mendadak adalah **kapan ia terasa** — karena yang hilang selalu persentase dari sisa yang makin kecil.

Sekarang **kenapa curah gagasan harus memisahkan menggagas dan menilai**.

Bayangkan mencari kunci yang hilang di rumah. Ada dua cara mencari:

**Melebar** — buka semua laci, angkat semua bantal, periksa semua saku. Tidak berpikir, cuma membuka.

**Menyempit** — berhenti, pikirkan terakhir kali kamu memegangnya, dan periksa satu tempat itu dengan teliti.

Keduanya berguna. Tetapi mencoba melakukan **keduanya sekaligus** menghasilkan yang terburuk: kamu membuka satu laci, berhenti untuk berpikir, lupa laci mana yang sudah dibuka, mulai ragu, dan akhirnya berdiri di tengah ruangan **tanpa membuka apa-apa**.

Dan **Faktor X** adalah hal yang paling mudah terlewat justru karena ia dekat.

Bayangkan seseorang yang seumur hidup tinggal di dekat laut. Baginya, mengetahui **kapan ombak aman untuk melaut** bukan keahlian — itu cuma **tahu**.

Sampai suatu hari datang orang dari kota yang bersedia **membayar** untuk pengetahuan itu.

Ia tidak pernah menganggapnya berharga, **justru karena ia tidak pernah harus berusaha untuk memilikinya.**`,

  latihan: [
    'Jelaskan definisi kewirausahaan dan tunjukkan bagian mana yang membedakannya dari sekadar bekerja.',
    'Beri satu contoh orang yang punya usaha tetapi tidak berwirausaha, dan satu contoh orang yang berwirausaha tanpa memiliki usaha.',
    'Jelaskan maksud berpikir perubahan, dan berikan satu contoh perubahan di sekitarmu beserta peluang yang ia ciptakan.',
    'Sebutkan lima penghambat berpikir kreatif, dan jelaskan kenapa yang keempat paling merugikan saat curah gagasan.',
    'Jelaskan kenapa menilai dan menghasilkan gagasan tidak boleh dilakukan bersamaan, beserta dua sebab hilangnya gagasan baik.',
    'Tulis tiga pertanyaan tentang gagasan usahamu yang lebih murah dijawab dengan mencoba daripada didebatkan.',
    'Jelaskan apa itu Faktor X beserta empat cirinya, lalu sebutkan dua kemampuanmu yang terasa biasa tetapi mungkin langka.',
    'Hitung nilai seorang pelanggan yang berbelanja 200 ribu per bulan selama 18 bulan dan merujuk 2 orang, lalu bandingkan dengan keuntungan sesaat 500 ribu dari jalan pintas.'
  ],
  kunci: [
    {
      petunjuk: 'Baca dua kata terakhir definisinya. Siapa yang menanggung kalau hasilnya buruk?',
      jawab: `**Kewirausahaan** adalah kemampuan menciptakan nilai dari sumber daya yang ada, **dengan menanggung risiko dan ketidakpastian**.

Bagian yang tebal itulah pembedanya. Karyawan juga menciptakan nilai: tukang roti di pabrik membuat roti yang dibeli orang. Tetapi kalau rotinya tidak laku, gajinya tetap dibayar. Yang menanggung ruginya pemilik pabrik.

Pertanyaan yang memisahkannya: **"Kalau ini salah, siapa yang kehilangan sesuatu?"** Yang hilang tidak selalu uang. Bisa juga waktu, nama baik, atau kesempatan lain.`
    },
    {
      petunjuk: 'Cari pemilik yang hanya meneruskan pola lama, dan karyawan yang merintis sesuatu.',
      jawab: `**Punya usaha, tidak berwirausaha:** pewaris toko alat tulis yang menjual barang yang sama, dari pemasok yang sama, dengan cara yang sama seperti 15 tahun lalu. Tokonya bisa saja untung. Ia menjalankan usaha, dan itu pekerjaan yang terhormat, tetapi tidak ada yang diciptakannya.

**Berwirausaha tanpa memiliki usaha:** pustakawan yang mengusulkan layanan antar buku ke desa, meminta izin mencoba tiga bulan, dan mempertaruhkan namanya kalau gagal. Orang seperti ini disebut *intrapreneur*.

Status di kartu nama tidak menentukan apa-apa. Yang menentukan adalah ada tidaknya **hal baru** dan **risiko yang ditanggung**.`
    },
    {
      petunjuk: 'Cari sesuatu yang berubah dua tahun terakhir, lalu tanyakan: siapa yang sekarang kerepotan karenanya?',
      jawab: `**Berpikir perubahan** berarti melihat perubahan sebagai munculnya kebutuhan yang belum dilayani, bukan sebagai gangguan.

**Contoh:** pembayaran tunai makin jarang, dan hampir semua orang memakai QRIS.

- **Yang kerepotan:** pedagang pasar yang harus mencocokkan puluhan notifikasi dengan barang yang terjual di penghujung hari.
- **Peluangnya:** jasa pencatatan yang mencocokkan pembayaran dengan penjualan, dan mengirim ringkasannya lewat WhatsApp setiap malam.

**Langkahnya bisa diulang untuk perubahan apa pun:** apa yang berubah, siapa yang kerepotan, dan apa yang mereka lakukan sekarang untuk mengatasinya.

Mulailah dari yang kerepotan. Kalau dimulai dari teknologinya, yang didapat biasanya solusi yang mencari masalah.`
    },
    {
      petunjuk: 'Lihat daftar di materi. Untuk nomor empat, bayangkan rapat yang setiap usulannya langsung dikomentari.',
      jawab: `1. Merasa tidak kreatif
2. Takut salah dan ditertawakan
3. Terpaku pada satu jawaban benar
4. **Terlalu cepat menilai**
5. Menganggap bermain itu tidak serius

**Kenapa nomor 4 paling merugikan saat curah gagasan:** empat yang lain mengurangi gagasan **satu orang**. Nomor 4 mengurangi gagasan **semua orang di ruangan**.

Satu komentar "itu sudah pernah dicoba" membuat orang itu diam, dan membuat empat orang lain menimbang dulu sebelum bicara. Di contoh kode, cara itu menghasilkan 14 gagasan, sedangkan menunda penilaian menghasilkan 67.

Obatnya sederhana: pisahkan waktunya. Dua puluh menit pertama hanya menulis, dan penilaian baru dimulai setelahnya.`
    },
    {
      petunjuk: 'Menggagas butuh melebar, menilai butuh menyempit. Apa yang terjadi kalau keduanya dilakukan bergantian setiap menit?',
      jawab: `**Karena keduanya memakai cara berpikir yang berlawanan.** Menggagas mencari kemungkinan sebanyak-banyaknya. Menilai mencari alasan untuk membuang. Berpindah bolak-balik membuat keduanya setengah jadi.

**Dua sebab gagasan baik hilang:**

1. **Gagasan baik sering lahir dari gagasan buruk.** "Kirim cucian pakai drone" tidak masuk akal, tetapi memancing "kenapa harus diambil ke rumah? Taruh saja lokernya di kos". Kalau yang pertama langsung ditertawakan, yang kedua tidak pernah muncul.
2. **Orangnya berhenti bicara.** Setelah ditolak dua kali, usul ketiganya disimpan sendiri. Bisa jadi itulah yang terbaik.

Kerugiannya tidak terlihat. Rapatnya terasa efisien, dan tidak ada yang tahu apa yang tidak jadi diucapkan.`
    },
    {
      petunjuk: 'Cari pertanyaan yang jawabannya ada pada orang lain, bukan pada kelompokmu.',
      jawab: `**Contoh, gagasan jasa cetak foto antar ke kos:**

| Pertanyaan | Kalau didebatkan | Kalau dicoba |
|---|---|---|
| Apakah mahasiswa mau membayar ongkos antar Rp3.000? | dua kali rapat | tawarkan ke 15 orang di grup angkatan, sore ini |
| Berapa lama mencetak dan mengantar 10 pesanan? | tebak-tebakan | kerjakan 10 pesanan, catat waktunya |
| Apakah mereka lebih suka memesan lewat formulir atau chat? | selera masing-masing | sediakan keduanya selama sepekan, hitung |

**Tanda pertanyaannya cocok dicoba:** jawabannya ada di luar ruangan, biaya mencobanya di bawah Rp100 ribu, dan hasilnya datang dalam beberapa hari.

Yang **tidak** cocok dicoba langsung: hal yang kalau salah tidak bisa dibatalkan, misalnya menandatangani sewa dua tahun.`
    },
    {
      petunjuk: 'Yang terasa biasa bagimu justru petunjuknya. Apa yang sering ditanyakan orang kepadamu?',
      jawab: `**Faktor X** adalah potensi yang dimiliki setiap orang dan bisa berkembang menjadi keunggulan.

**Empat cirinya:** dimiliki setiap orang walaupun tidak semua menemukannya; tersembunyi dan sering baru terlihat saat diuji keadaan; berkembang kalau diasah; dan berbeda-beda antar orang.

**Contoh dua kemampuan yang terasa biasa:**

- **Menjelaskan hal teknis tanpa istilah.** Kalau keluargamu selalu menelepon *kamu* saat ponselnya bermasalah, itu bukan karena kamu satu-satunya yang mengerti, melainkan karena penjelasanmu bisa dimengerti.
- **Merapikan data yang berantakan.** Bagi mahasiswa Informatika itu pekerjaan sejam. Bagi pemilik toko, itu masalah yang sudah dibiarkan dua tahun.

**Cara mencarinya:** ingat tiga hal yang membuat orang berkata "kok bisa cepat?", sementara kamu merasa tidak melakukan apa-apa.`
    },
    {
      petunjuk: 'Belanja per bulan × lama × (1 + yang dirujuk). Lalu tanyakan: itu omzet atau keuntungan?',
      bahasa: 'python',
      kode: `BELANJA, BULAN, RUJUK = 200_000, 18, 2
rp = lambda x: "Rp" + f"{x:,.0f}".replace(",", ".")
satu = BELANJA * BULAN
print("satu pelanggan    :", rp(satu))
print("dengan 2 rujukan  :", rp(satu * (1 + RUJUK)))
for marjin in (1.0, 0.3, 0.1):
    nilai = satu * (1 + RUJUK) * marjin
    print(f"marjin {marjin:>4.0%}: {rp(nilai):>12} = {nilai / 500_000:.1f} x jalan pintas")`,
      keluaran: `satu pelanggan    : Rp3.600.000
dengan 2 rujukan  : Rp10.800.000
marjin 100%: Rp10.800.000 = 21.6 x jalan pintas
marjin  30%:  Rp3.240.000 = 6.5 x jalan pintas
marjin  10%:  Rp1.080.000 = 2.2 x jalan pintas`,
      catatan: `Nilai belanjanya **Rp10,8 juta**, atau 21,6 kali keuntungan sesaatnya.

**Hati-hati membandingkan.** Rp10,8 juta adalah omzet, sedangkan Rp500 ribu adalah keuntungan. Yang adil adalah membandingkan keuntungan dengan keuntungan. Dengan marjin 30%, nilainya Rp3,24 juta, atau 6,5 kali. Dengan marjin 10% pun masih dua kali lipat.

Kesimpulannya tetap sama, dan sekarang bisa dipertahankan kalau ada yang menyanggah.`
    }
  ]
});

TOPICS.push({
  id: 'kwu-risiko-gagasan',
  judul: 'Risiko & Mencari Gagasan Usaha',
  kategori: 'kwu',
  tag: ['risiko', 'gagasan usaha', 'peluang', 'validasi', 'kegagalan'],
  ringkas: 'Wirausaha bukan penyuka risiko — ia orang yang pandai memperkecilnya sebelum melangkah.',

  fungsi: `**Memperkecil risiko sebelum melangkah, dan menguji gagasan sebelum membangun.**

Terpakai di:

- **Memutuskan apakah gagasan layak dilanjutkan**
- **Membatasi kerugian** kalau ternyata salah
- **Menghindari membangun yang tidak dibutuhkan** — kesalahan termahal
- **Tugas akhir** — validasi kebutuhan sebelum membangun sistem

Kaidah yang paling menyelamatkan: **kegagalan tidak bisa dihindari, tetapi biayanya bisa diatur.**

Gagal setelah dua minggu dan tiga ratus ribu adalah pelajaran. Gagal setelah delapan bulan dan tabungan orang tua adalah bencana — padahal kesalahannya bisa sama persis.

Dan yang paling sering menjatuhkan mahasiswa: **bertanya "mau pakai nggak?"** — pertanyaan yang menjawabnya gratis, jadi jawabannya tidak memberi informasi apa pun.`,

  feynman: {
    inti: `Orang sering membayangkan wirausaha sebagai pemberani yang melompat ke jurang. Yang bertahan justru lebih mirip **pendaki yang memasang tali** sebelum naik: ia tetap mendaki, tetapi setiap kemungkinan jatuh sudah dipikirkan jalannya.

Sebelum melangkah, sebuah gagasan dinilai dengan beberapa pertanyaan sederhana. Ada yang mau membeli? Bisa tumbuh? Hitungannya masuk akal? Apa yang bisa membuatnya gagal? Gagasan yang lolos belum tentu berhasil, tetapi gagasan yang gagal di salah satu pertanyaan itu sudah memberi tanda.

Lalu setiap risiko diberi **antisipasi**. Yang terbaik biasanya bukan yang mahal, melainkan **kebiasaan kecil**: membuat sesuai pesanan supaya tidak ada stok basi, menyisihkan kas sebelum musim sulit, dan tidak menjanjikan sesuatu yang tidak bisa dipastikan.`,
    istilah: [
      { awam: 'memasang tali sebelum mendaki', teknis: 'mitigasi risiko' },
      { awam: 'kemungkinannya bisa diperkirakan', teknis: 'risiko' },
      { awam: 'kemungkinannya pun tidak diketahui', teknis: 'ketidakpastian' },
      { awam: 'ada yang beli, bisa tumbuh, hitungan masuk akal, bisa gagal karena apa', teknis: 'kriteria penilaian peluang: pasar, pertumbuhan, ekonomi, risiko' },
      { awam: 'mencoba sedikit dulu', teknis: 'uji coba skala kecil' },
      { awam: 'uang untuk masa sulit', teknis: 'cadangan kas' }
    ],
    uji: [
      'Kenapa wirausaha yang bertahan lebih tepat disebut pengelola risiko daripada pengambil risiko?',
      'Empat pertanyaan apa yang dipakai menilai sebuah peluang usaha?',
      'Kenapa antisipasi risiko yang paling baik sering berupa kebiasaan, bukan modal?'
    ]
  },

  praktik: {
    tujuan: `Kamu sudah menguji satu gagasan dengan pertanyaan yang ada harganya, sebelum membangun apa pun.`,
    alat: [
      'Kertas',
      'Akses ke sepuluh calon pengguna'
    ],
    langkah: [
      { judul: 'Tentukan kerugian yang sanggup kamu tanggung',
        isi: `Jangan bertanya *"berapa keuntungan yang mungkin?"*. Tanyakan **"berapa kerugian yang sanggup saya tanggung?"**

Lalu batasi taruhanmu sampai angka itu. Cara ini tidak menuntut kamu meramalkan masa depan, dan itu yang membuatnya tahan banting.` },
      { judul: 'Tanyakan apa yang SUDAH mereka lakukan',
        isi: `Ini pertanyaan paling jujur, karena ia menanyakan **kenyataan**, bukan niat:

*"Sekarang kalau menghadapi masalah itu, biasanya bagaimana?"*

- *"Ya sudah, dibiarkan"* → masalahnya ringan
- *"Saya sampai bikin catatan sendiri"* → menjanjikan
- *"Saya bayar orang"* → calon pembeli terbaik` },
      { judul: 'Ajukan pertanyaan yang ada harganya',
        isi: `Urutan dari lemah ke kuat:

- *"Mau pakai?"* — nol biaya, nol informasi
- *"Boleh saya kabari kalau jadi?"* — minta nomor, biaya kecil
- *"Bayar di muka lima puluh ribu"* — biaya nyata, informasi nyata

Sebuah jawaban hanya memberi informasi kalau **menjawabnya ada biayanya**.` },
      { judul: 'Buat versi paling murah yang bisa diuji',
        isi: `Sebelum membangun aplikasi, layani **manual** dulu.

Terima pesanan lewat pesan, kerjakan dengan tangan, kirim hasilnya. Kalau sepuluh orang mau membayar untuk itu, barulah membangun.

Ini menghemat berbulan-bulan, dan sering mengubah gagasan awalmu secara mendasar.` },
      { judul: 'Ceritakan gagasanmu, jangan disembunyikan',
        isi: `Gagasan hampir tidak bernilai sendirian; yang bernilai adalah pelaksanaannya.

Yang kamu dapat dari merahasiakan sangat kecil. Yang kamu kehilangan — masukan yang bisa menyelamatkanmu dari membangun sesuatu yang tidak dibutuhkan — sangat besar.` },
      { judul: 'Buat kegagalannya cepat dan murah',
        isi: `Rancang percobaanmu supaya kalau salah, ketahuan dalam **hitungan minggu**, bukan bulan.

Untuk tiap rencana, tanyakan: *"kalau ini salah, kapan saya tahu, dan berapa yang sudah terbuang?"*` },
      { judul: 'Hitung ruang pencariannya kalau perlu',
        isi: `Untuk gagasan yang menuntut pemilihan dari banyak kemungkinan, hitung dulu jumlahnya seperti di Matematika Diskrit.

Kalau di bawah sejuta, cara sederhana sudah cukup. Kalau jauh lebih besar, baru butuh pendekatan rumit.` }
    ],
    cek: [
      'Kamu tahu berapa kerugian maksimal yang sanggup kamu tanggung',
      `Kamu sudah bertanya apa yang sudah dilakukan calon pengguna, bukan cuma apa yang mereka mau`,
      'Kamu sudah melayani sedikitnya satu orang secara manual sebelum membangun apa pun'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa bukan penjudi',

  konsep: `
Salah paham paling luas tentang wirausaha: bahwa ia **berani mengambil risiko besar**.

Yang benar hampir kebalikannya. Wirausaha yang bertahan adalah orang yang **pandai memperkecil risiko** sebelum melangkah — dan hanya menanggung risiko yang **tidak bisa dihilangkan**.

**Risiko dan ketidakpastian itu berbeda**

- **Risiko** — hasilnya belum pasti, tetapi **kemungkinannya bisa diperkirakan**. Seperti melempar dadu.
- **Ketidakpastian** — kemungkinannya pun **tidak diketahui**. Seperti menebak apakah orang akan menyukai produk yang belum pernah ada.

Kewirausahaan sebagian besar berurusan dengan yang **kedua**. Dan karena kemungkinannya tidak bisa dihitung, satu-satunya cara mengeceknya adalah **mencobanya dalam skala kecil**.

**Tiga sikap terhadap risiko**

- **Penghindar risiko** — memilih yang pasti meski hasilnya kecil
- **Pengambil risiko terukur** — menghitung, memperkecil, lalu melangkah
- **Penjudi** — menanggung risiko besar tanpa mengukurnya

Wirausaha berada di tengah. Yang membedakannya dari penjudi bukan keberaniannya, melainkan **apa yang ia lakukan sebelum melangkah**.

**Memperkecil risiko: empat cara**

- **Perkecil taruhannya** — uji dengan modal yang kalau hilang tidak mematikan
- **Perkecil kerugiannya** — sewa dulu, jangan beli; kerjakan sendiri dulu, jangan rekrut
- **Perbanyak informasinya** — tanya calon pembeli sebelum membuat
- **Buat kegagalannya cepat dan murah** — kalau salah, ketahuan dalam minggu, bukan tahun

Butir terakhir sering paling menentukan. **Kegagalan tidak bisa dihindari; yang bisa diatur adalah biayanya.**

Usaha yang gagal setelah **tiga minggu dan dua juta rupiah** adalah pelajaran. Usaha yang gagal setelah **tiga tahun dan tabungan orang tua** adalah bencana — padahal kesalahannya bisa jadi sama persis.

**Prinsip affordable loss**

Alih-alih bertanya *"berapa keuntungan yang mungkin?"*, tanyakan **"berapa kerugian yang sanggup saya tanggung?"**

Lalu batasi taruhannya sampai angka itu.

Ini membalik cara berpikir yang lazim, dan ia jauh lebih tahan banting: kamu **tidak perlu meramalkan masa depan** untuk memakainya.

**Mencari gagasan usaha**

Sumber gagasan yang lazim disebut:

- **Masalah yang kamu alami sendiri** — sumber paling baik, karena kamu tahu bahwa masalahnya nyata
- **Keluhan orang di sekitarmu** — dengarkan kata *"kenapa tidak ada yang..."*
- **Ketidakefisienan** — proses yang jelas boros tetapi diterima begitu saja
- **Perubahan** — peraturan baru, teknologi baru, kebiasaan baru
- **Menyalin dengan penyesuaian** — model yang berhasil di tempat lain, disesuaikan dengan keadaan setempat
- **Menggabungkan dua hal** yang sudah ada

**Gagasan itu murah**

Bagian yang paling perlu diterima: **gagasan hampir tidak bernilai sendirian**.

Yang bernilai adalah **pelaksanaan** — dan pelaksanaan menuntut hal yang tidak dimiliki gagasan: waktu, ketekunan, kemauan mendengar, dan kesanggupan mengubah rencana ketika kenyataan tidak sesuai.

Karena itu **merahasiakan gagasan** hampir selalu keliru. Yang kamu dapat dari merahasiakannya sangat kecil; yang kamu kehilangan — masukan yang bisa menyelamatkanmu dari membangun sesuatu yang tidak dibutuhkan — sangat besar.

**Menguji gagasan sebelum membangun**

Urutan yang menghemat paling banyak waktu:

- **Apakah masalahnya nyata?** — tanya sepuluh orang tanpa menyebut solusimu
- **Apakah cukup menyakitkan?** — apa yang mereka lakukan sekarang untuk mengatasinya
- **Maukah mereka membayar?** — tawarkan, jangan tanya "kira-kira mau tidak"
- **Bisakah kamu melayaninya?** — baru di sini bicara teknologi

Kebanyakan orang **mulai dari langkah keempat**, dan itulah sebabnya banyak aplikasi mahasiswa selesai dengan rapi lalu tidak dipakai siapa pun.

**Perbedaan "mau" dan "bayar"**

Pertanyaan *"apakah kamu mau memakai ini?"* hampir selalu dijawab **ya** — karena menjawab ya itu **gratis dan menyenangkan**.

Pertanyaan yang benar-benar menguji adalah yang **ada harganya**: *"saya jual seharga sekian, mau pesan sekarang?"* — atau bahkan sekadar meminta alamat surel dan komitmen.

Jawaban yang **tidak ada biayanya** tidak memberi informasi apa pun.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# KENAPA "MAU" TIDAK SAMA DENGAN "BAYAR"\n#\n# Pertanyaan yang GRATIS dijawab:\n#   "Kalau ada aplikasi begini, mau pakai?"\n#   -> 9 dari 10 bilang YA\n#   -> karena menjawab ya itu gratis DAN menyenangkan:\n#      tidak enak mengecewakan orang yang bersemangat\n#\n# Pertanyaan yang ADA HARGANYA:\n#   "Harganya 25 ribu sebulan. Mau pesan sekarang?"\n#   -> mungkin 1 dari 10\n#\n# Selisihnya BUKAN karena orang berbohong.\n# Mereka memang "mau" -- dalam arti tidak keberatan.\n# Yang belum teruji adalah apakah mereka mau\n# MENGELUARKAN SESUATU untuk itu.\n#\n# Jawaban yang tidak ada biayanya tidak memberi\n# informasi apa pun.',
      penjelasan: `
Ini kesalahan yang membunuh paling banyak usaha rintisan mahasiswa, dan penyebabnya bukan kebodohan — melainkan **kesopanan orang yang ditanya**.

Bayangkan kamu ditanya temanmu yang bersemangat: *"Aku mau bikin aplikasi buat cari tempat fotokopi terdekat. Kira-kira kamu mau pakai nggak?"*

Menjawab **"nggak"** berarti mengecewakannya, terdengar meremehkan, dan mungkin harus menjelaskan kenapa. Menjawab **"wah boleh tuh"** memakan nol usaha dan membuat suasana menyenangkan.

Jadi orang menjawab ya. **Dan mereka tidak berbohong** — mereka memang tidak keberatan memakainya, kalau kebetulan ada, kalau gratis, kalau ingat.

Yang **belum diuji sama sekali** adalah apakah masalah itu cukup mengganggu sehingga mereka bersedia **mengeluarkan sesuatu** — uang, waktu, atau sekadar upaya memasang aplikasi.

Sekarang inti gagasannya, dan ia berlaku jauh melampaui kewirausahaan: **sebuah jawaban hanya memberi informasi kalau menjawabnya ada biayanya.**

Karena itu urutan pertanyaan yang menguji, dari yang paling lemah ke yang paling kuat:

- *"Mau pakai?"* — **nol biaya**, nol informasi
- *"Sekarang kamu mengatasinya bagaimana?"* — sedikit biaya, dan **jauh lebih jujur**, karena ia menanyakan **kenyataan**, bukan niat
- *"Boleh saya minta nomor kamu untuk saya kabari?"* — ada biaya kecil
- *"Bayar di muka 50 ribu, saya kirim bulan depan"* — **biaya nyata**, informasi nyata

Perhatikan pertanyaan kedua secara khusus. Ia tidak menanyakan **masa depan** sama sekali — ia menanyakan **apa yang sudah orang itu lakukan**.

Kalau jawabannya *"ya saya tanya-tanya teman saja"*, itu berarti masalahnya **ada tetapi ringan**. Kalau jawabannya *"saya sampai bikin catatan sendiri di ponsel"*, itu **jauh lebih menjanjikan** — ia sudah berusaha, artinya masalahnya cukup mengganggu.

Orang yang **sudah repot-repot mencari jalan sendiri** adalah calon pembeli terbaik yang bisa kamu temukan.

Dan ada akibat lanjutan yang menghemat banyak waktu: kamu bisa melakukan **seluruh pengujian ini sebelum menulis satu baris kode**. Kebanyakan orang membaliknya — membangun dulu, bertanya belakangan — dan itulah sebabnya banyak aplikasi mahasiswa selesai dengan rapi lalu tidak dipakai siapa pun.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Risiko, gagasan usaha, dan mengujinya
# ============================================

def rp(x):
    return "Rp " + format(int(round(x)), ",d").replace(",", ".")


# --------------------------------------------
# 1. Risiko vs ketidakpastian
# --------------------------------------------
print("--- risiko vs ketidakpastian ---")
CONTOH = [
    ("Melempar dadu", "risiko",
     "peluang tiap sisi 1/6 -- bisa dihitung tepat"),
    ("Membuka warung kopi ke-5 di jalan yang sama", "risiko",
     "ada data 4 warung sebelumnya untuk diperkirakan"),
    ("Menjual produk yang belum pernah ada", "ketidakpastian",
     "tidak ada data untuk memperkirakan apa pun"),
    ("Masuk pasar di kota yang belum pernah dikunjungi", "ketidakpastian",
     "peluangnya sendiri tidak diketahui"),
]
print("  " + "keadaan".ljust(44) + "jenis".ljust(17) + "kenapa")
for nama, jenis, alasan in CONTOH:
    print("  " + nama.ljust(44) + jenis.ljust(17) + alasan)

print("")
print("  Kewirausahaan sebagian besar berurusan dengan yang KEDUA.")
print("  Dan karena peluangnya tidak bisa dihitung, satu-satunya")
print("  cara mengeceknya adalah MENCOBANYA DALAM SKALA KECIL.")


# --------------------------------------------
# 2. Wirausaha bukan penjudi
# --------------------------------------------
def hasil_taruhan(modal, peluang_berhasil, kelipatan, kali=1):
    """Nilai harapan sederhana dari sebuah taruhan."""
    untung = modal * kelipatan * peluang_berhasil
    rugi = modal * (1 - peluang_berhasil)
    return (untung - rugi) * kali


print("")
print("--- tiga sikap terhadap risiko ---")
SIKAP = [
    ("Penghindar risiko", 500_000, 0.95, 0.2,
     "aman, tapi hampir tidak tumbuh"),
    ("Pengambil risiko terukur", 2_000_000, 0.35, 5.0,
     "menghitung dulu, lalu melangkah"),
    ("Penjudi", 50_000_000, 0.10, 5.0,
     "besar, tanpa diukur"),
]
print("  " + "sikap".ljust(26) + "taruhan".rjust(14) +
      "peluang".rjust(9) + "nilai harapan".rjust(16))
for nama, modal, p, k, ket in SIKAP:
    nh = hasil_taruhan(modal, p, k)
    print("  " + nama.ljust(26) + rp(modal).rjust(14) +
          ("%.0f%%" % (p * 100)).rjust(9) + rp(nh).rjust(16))
    print("  " + " " * 26 + "-> " + ket)

print("")
print("  Nilai harapan penjudi bisa saja POSITIF. Yang membuatnya")
print("  penjudi bukan angka itu, melainkan bahwa satu kegagalan")
print("  MENGHABISKANNYA -- dan ia tidak punya kesempatan kedua.")


# --------------------------------------------
# 3. Kenapa 'affordable loss' lebih tahan banting
# --------------------------------------------
def simulasi_berulang(modal_awal, taruhan_persen, peluang, kelipatan,
                      putaran, benih=42):
    import random
    acak = random.Random(benih)
    uang = float(modal_awal)
    mati = None
    for i in range(1, putaran + 1):
        taruhan = uang * taruhan_persen
        if taruhan < 1:
            mati = i
            break
        uang -= taruhan
        if acak.random() < peluang:
            uang += taruhan * kelipatan
        if uang < modal_awal * 0.02:
            mati = i
            break
    return uang, mati


print("")
print("--- bertaruh besar vs bertaruh terbatas ---")
print("  modal awal Rp 10.000.000, peluang berhasil 35%,")
print("  kalau berhasil balik 5 kali lipat, dicoba 15 kali")
print("")
print("  " + "porsi tiap taruhan".ljust(22) + "sisa modal".rjust(16) +
      "  keterangan")
for persen in [1.00, 0.50, 0.20, 0.10]:
    sisa, mati = simulasi_berulang(10_000_000, persen, 0.35, 5.0, 15)
    ket = ("HABIS di putaran %d" % mati) if mati else "masih hidup"
    print("  " + ("%.0f%% dari modal" % (persen * 100)).ljust(22) +
          rp(sisa).rjust(16) + "  " + ket)

print("")
print("  Peluang dan imbalannya SAMA PERSIS di keempat baris.")
print("  Yang berbeda cuma berapa banyak yang dipertaruhkan.")
print("")
print("  Bertaruh seluruh modal berarti satu kegagalan mengakhiri")
print("  permainan -- dan dengan peluang 35 persen, kegagalan itu")
print("  hampir pasti datang.")
print("")
print("  Prinsip affordable loss membalik pertanyaannya: bukan")
print("  'berapa keuntungan yang mungkin?' melainkan 'BERAPA")
print("  KERUGIAN YANG SANGGUP SAYA TANGGUNG?' -- lalu batasi")
print("  taruhannya sampai angka itu.")


# --------------------------------------------
# 4. Biaya kegagalan: yang bisa diatur
# --------------------------------------------
print("")
print("--- kegagalan tidak bisa dihindari; biayanya bisa diatur ---")
JALAN = [
    ("Bangun aplikasi lengkap dulu, baru cari pengguna",
     8, 25_000_000, "kesalahan ketahuan setelah 8 bulan"),
    ("Bangun versi paling sederhana, cari 10 pengguna",
     2, 3_000_000,  "kesalahan ketahuan setelah 2 bulan"),
    ("Tawarkan dulu lewat pesan, layani manual",
     0.5, 300_000,  "kesalahan ketahuan setelah 2 minggu"),
]
print("  " + "cara".ljust(50) + "waktu".rjust(9) + "biaya".rjust(16))
for nama, bulan, biaya, ket in JALAN:
    print("  " + nama.ljust(50) +
          ("%.1f bln" % bulan).rjust(9) + rp(biaya).rjust(16))
    print("  " + " " * 50 + "-> " + ket)

termahal = JALAN[0][2]
termurah = JALAN[2][2]
print("")
print("  Kesalahannya bisa SAMA PERSIS di ketiga jalan.")
print("  Yang berbeda cuma berapa mahal untuk mengetahuinya:")
print("  %s lawan %s -- %.0f kali lipat."
      % (rp(termahal), rp(termurah), termahal / termurah))


# --------------------------------------------
# 5. Sumber gagasan usaha
# --------------------------------------------
print("")
print("--- sumber gagasan usaha ---")
SUMBER = [
    ("Masalah yang kamu alami sendiri",
     "paling baik -- kamu TAHU masalahnya nyata"),
    ("Keluhan orang di sekitarmu",
     "dengarkan kalimat 'kenapa tidak ada yang...'"),
    ("Ketidakefisienan yang diterima begitu saja",
     "proses boros yang tidak ada yang mempertanyakan"),
    ("Perubahan",
     "peraturan baru, teknologi baru, kebiasaan baru"),
    ("Menyalin dengan penyesuaian",
     "model yang berhasil di tempat lain"),
    ("Menggabungkan dua hal yang sudah ada",
     "kreativitas = menghubungkan, bukan menciptakan"),
]
for nama, ket in SUMBER:
    print("  " + nama)
    print("      " + ket)


# --------------------------------------------
# 6. Menguji gagasan: pertanyaan yang ADA HARGANYA
# --------------------------------------------
print("")
print("--- kenapa 'mau' tidak sama dengan 'bayar' ---")

DITANYA = 40
PERTANYAAN = [
    ("Kalau ada aplikasi begini, mau pakai?",
     0.90, "nol biaya menjawab ya"),
    ("Sekarang kamu mengatasinya bagaimana?",
     0.35, "menanyakan KENYATAAN, bukan niat"),
    ("Boleh saya kabari kalau sudah jadi? (minta nomor)",
     0.20, "ada biaya kecil"),
    ("Bayar di muka 50 ribu, saya kirim bulan depan",
     0.05, "biaya nyata -> informasi nyata"),
]
print("  ditanya ke %d orang" % DITANYA)
print("")
print("  " + "pertanyaan".ljust(50) + "menjawab ya".rjust(13) +
      "  keterangan")
for tanya, porsi, ket in PERTANYAAN:
    n = round(DITANYA * porsi)
    print("  " + tanya.ljust(50) + ("%d (%.0f%%)" % (n, porsi * 100)).rjust(13) +
          "  " + ket)

print("")
print("  Selisihnya BUKAN karena orang berbohong. Mereka memang")
print("  'mau' -- dalam arti tidak keberatan. Yang belum teruji")
print("  adalah apakah mereka mau MENGELUARKAN SESUATU untuk itu.")
print("")
print("  Sebuah jawaban hanya memberi informasi kalau MENJAWABNYA")
print("  ADA BIAYANYA.")


# --------------------------------------------
# 7. Pertanyaan kedua: yang paling sering dilewatkan
# --------------------------------------------
print("")
print("--- 'sekarang kamu mengatasinya bagaimana?' ---")
JAWABAN = [
    ("Ya sudah, saya biarkan saja",
     0, "masalahnya ADA tapi tidak mengganggu"),
    ("Saya tanya-tanya teman",
     1, "ringan; mungkin tidak cukup untuk dibayar"),
    ("Saya bikin catatan sendiri di ponsel",
     2, "MENJANJIKAN -- ia sudah berusaha"),
    ("Saya bayar orang untuk mengurusnya",
     3, "CALON PEMBELI TERBAIK -- sudah mengeluarkan uang"),
]
print("  " + "jawaban calon pengguna".ljust(42) + "sinyal".rjust(8) +
      "  arti")
for jwb, nilai, arti in JAWABAN:
    bintang = "*" * nilai if nilai else "-"
    print("  " + jwb.ljust(42) + bintang.rjust(8) + "  " + arti)

print("")
print("  Pertanyaan ini tidak menanyakan MASA DEPAN sama sekali.")
print("  Ia menanyakan apa yang SUDAH orang itu lakukan.")
print("")
print("  Orang yang sudah repot-repot mencari jalan sendiri adalah")
print("  calon pembeli terbaik yang bisa kamu temukan -- karena ia")
print("  sudah membuktikan masalahnya cukup mengganggu.")


# --------------------------------------------
# 8. Urutan menguji gagasan
# --------------------------------------------
print("")
print("--- urutan yang menghemat paling banyak waktu ---")
URUT = [
    (1, "Apakah masalahnya nyata?",
     "tanya 10 orang TANPA menyebut solusimu"),
    (2, "Apakah cukup menyakitkan?",
     "tanya apa yang mereka lakukan sekarang"),
    (3, "Maukah mereka membayar?",
     "TAWARKAN, jangan tanya 'kira-kira mau tidak'"),
    (4, "Bisakah kamu melayaninya?",
     "BARU di sini bicara teknologi"),
]
for no, tanya, cara in URUT:
    print("  " + str(no) + ". " + tanya.ljust(32) + cara)

print("")
print("  Kebanyakan orang MULAI DARI LANGKAH KEEMPAT.")
print("")
print("  Itulah sebabnya banyak aplikasi mahasiswa selesai dengan")
print("  rapi, berjalan tanpa bug, terdokumentasi baik -- dan")
print("  tidak dipakai siapa pun.")
print("")
print("  Seluruh langkah 1 sampai 3 bisa dikerjakan SEBELUM")
print("  menulis satu baris kode.")`
  },

  output: `--- risiko vs ketidakpastian ---
  keadaan                                     jenis            kenapa
  Melempar dadu                               risiko           peluang tiap sisi 1/6 -- bisa dihitung tepat
  Membuka warung kopi ke-5 di jalan yang sama risiko           ada data 4 warung sebelumnya untuk diperkirakan
  Menjual produk yang belum pernah ada        ketidakpastian   tidak ada data untuk memperkirakan apa pun
  Masuk pasar di kota yang belum pernah dikunjungiketidakpastian   peluangnya sendiri tidak diketahui

  Kewirausahaan sebagian besar berurusan dengan yang KEDUA.
  Dan karena peluangnya tidak bisa dihitung, satu-satunya
  cara mengeceknya adalah MENCOBANYA DALAM SKALA KECIL.

--- tiga sikap terhadap risiko ---
  sikap                            taruhan  peluang   nilai harapan
  Penghindar risiko             Rp 500.000      95%       Rp 70.000
                            -> aman, tapi hampir tidak tumbuh
  Pengambil risiko terukur    Rp 2.000.000      35%    Rp 2.200.000
                            -> menghitung dulu, lalu melangkah
  Penjudi                    Rp 50.000.000      10%  Rp -20.000.000
                            -> besar, tanpa diukur

  Nilai harapan penjudi bisa saja POSITIF. Yang membuatnya
  penjudi bukan angka itu, melainkan bahwa satu kegagalan
  MENGHABISKANNYA -- dan ia tidak punya kesempatan kedua.

--- bertaruh besar vs bertaruh terbatas ---
  modal awal Rp 10.000.000, peluang berhasil 35%,
  kalau berhasil balik 5 kali lipat, dicoba 15 kali

  porsi tiap taruhan          sisa modal  keterangan
  100% dari modal                   Rp 0  HABIS di putaran 1
  50% dari modal          Rp 512.578.125  masih hidup
  20% dari modal          Rp 231.105.324  masih hidup
  10% dari modal           Rp 70.586.533  masih hidup

  Peluang dan imbalannya SAMA PERSIS di keempat baris.
  Yang berbeda cuma berapa banyak yang dipertaruhkan.

  Bertaruh seluruh modal berarti satu kegagalan mengakhiri
  permainan -- dan dengan peluang 35 persen, kegagalan itu
  hampir pasti datang.

  Prinsip affordable loss membalik pertanyaannya: bukan
  'berapa keuntungan yang mungkin?' melainkan 'BERAPA
  KERUGIAN YANG SANGGUP SAYA TANGGUNG?' -- lalu batasi
  taruhannya sampai angka itu.

--- kegagalan tidak bisa dihindari; biayanya bisa diatur ---
  cara                                                  waktu           biaya
  Bangun aplikasi lengkap dulu, baru cari pengguna    8.0 bln   Rp 25.000.000
                                                    -> kesalahan ketahuan setelah 8 bulan
  Bangun versi paling sederhana, cari 10 pengguna     2.0 bln    Rp 3.000.000
                                                    -> kesalahan ketahuan setelah 2 bulan
  Tawarkan dulu lewat pesan, layani manual            0.5 bln      Rp 300.000
                                                    -> kesalahan ketahuan setelah 2 minggu

  Kesalahannya bisa SAMA PERSIS di ketiga jalan.
  Yang berbeda cuma berapa mahal untuk mengetahuinya:
  Rp 25.000.000 lawan Rp 300.000 -- 83 kali lipat.

--- sumber gagasan usaha ---
  Masalah yang kamu alami sendiri
      paling baik -- kamu TAHU masalahnya nyata
  Keluhan orang di sekitarmu
      dengarkan kalimat 'kenapa tidak ada yang...'
  Ketidakefisienan yang diterima begitu saja
      proses boros yang tidak ada yang mempertanyakan
  Perubahan
      peraturan baru, teknologi baru, kebiasaan baru
  Menyalin dengan penyesuaian
      model yang berhasil di tempat lain
  Menggabungkan dua hal yang sudah ada
      kreativitas = menghubungkan, bukan menciptakan

--- kenapa 'mau' tidak sama dengan 'bayar' ---
  ditanya ke 40 orang

  pertanyaan                                          menjawab ya  keterangan
  Kalau ada aplikasi begini, mau pakai?                  36 (90%)  nol biaya menjawab ya
  Sekarang kamu mengatasinya bagaimana?                  14 (35%)  menanyakan KENYATAAN, bukan niat
  Boleh saya kabari kalau sudah jadi? (minta nomor)       8 (20%)  ada biaya kecil
  Bayar di muka 50 ribu, saya kirim bulan depan            2 (5%)  biaya nyata -> informasi nyata

  Selisihnya BUKAN karena orang berbohong. Mereka memang
  'mau' -- dalam arti tidak keberatan. Yang belum teruji
  adalah apakah mereka mau MENGELUARKAN SESUATU untuk itu.

  Sebuah jawaban hanya memberi informasi kalau MENJAWABNYA
  ADA BIAYANYA.

--- 'sekarang kamu mengatasinya bagaimana?' ---
  jawaban calon pengguna                      sinyal  arti
  Ya sudah, saya biarkan saja                      -  masalahnya ADA tapi tidak mengganggu
  Saya tanya-tanya teman                           *  ringan; mungkin tidak cukup untuk dibayar
  Saya bikin catatan sendiri di ponsel            **  MENJANJIKAN -- ia sudah berusaha
  Saya bayar orang untuk mengurusnya             ***  CALON PEMBELI TERBAIK -- sudah mengeluarkan uang

  Pertanyaan ini tidak menanyakan MASA DEPAN sama sekali.
  Ia menanyakan apa yang SUDAH orang itu lakukan.

  Orang yang sudah repot-repot mencari jalan sendiri adalah
  calon pembeli terbaik yang bisa kamu temukan -- karena ia
  sudah membuktikan masalahnya cukup mengganggu.

--- urutan yang menghemat paling banyak waktu ---
  1. Apakah masalahnya nyata?        tanya 10 orang TANPA menyebut solusimu
  2. Apakah cukup menyakitkan?       tanya apa yang mereka lakukan sekarang
  3. Maukah mereka membayar?         TAWARKAN, jangan tanya 'kira-kira mau tidak'
  4. Bisakah kamu melayaninya?       BARU di sini bicara teknologi

  Kebanyakan orang MULAI DARI LANGKAH KEEMPAT.

  Itulah sebabnya banyak aplikasi mahasiswa selesai dengan
  rapi, berjalan tanpa bug, terdokumentasi baik -- dan
  tidak dipakai siapa pun.

  Seluruh langkah 1 sampai 3 bisa dikerjakan SEBELUM
  menulis satu baris kode.`,

  proyek: [
    {
      nama: 'UMKM susu sapi perah (proyek KWU kelompok)',
      isi: `Peluang pengembangan usaha ini dinilai dengan empat kriteria. **Pasar** baik: pelanggan tetap bahkan memilih menunggu saat susu habis. **Potensi pertumbuhan** cukup: kebiasaan minum susu naik sejak pandemi, tetapi produk olahan belum banyak dipasarkan. **Ekonomi** baik: bahan baku dari peternakan sendiri. **Risiko** cukup: pakan sulit saat kemarau, produksi berhenti di masa kering kandang, dan olahan tidak tahan lama.

Di rencana bisnis individunya, setiap risiko diberi antisipasi. Tahu susu tidak bisa dibuat sesuai janji karena kelahiran sapi tidak bisa dipastikan, maka dipakai **daftar antrean** tanpa menjanjikan tanggal dan dengan status stok yang jujur. Kolostrum beku belum pernah dicoba, maka diuji dalam jumlah kecil dulu. Masa kering kandang ditanggulangi dengan menyisihkan kas setiap bulan. Belum ada izin usaha, maka promosi tidak memakai klaim halal, PIRT, atau BPOM.

Kesimpulannya ditulis terang: hampir semua antisipasi kembali ke beberapa kebiasaan, yaitu membuat sesuai pesanan, menyisihkan kas untuk masa sulit, dan jujur soal stok. Semuanya bisa dijalankan tanpa modal tambahan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira wirausaha adalah orang yang berani mengambil risiko besar.',
      kenapa: 'Wirausaha yang bertahan justru pandai memperkecil risiko sebelum melangkah, dan hanya menanggung yang tidak bisa dihilangkan. Yang membedakannya dari penjudi bukan keberaniannya melainkan apa yang ia lakukan sebelum melangkah.',
      benar: 'Perkecil taruhannya, perkecil kerugiannya, perbanyak informasinya, dan buat kegagalannya cepat serta murah.'
    },
    {
      salah: 'Mempertaruhkan seluruh modal pada satu percobaan karena nilai harapannya positif.',
      kenapa: 'Nilai harapan yang positif tidak berarti apa-apa kalau satu kegagalan menghabiskan modalmu, sebab kamu tidak akan punya kesempatan kedua untuk mengambil rata-ratanya. Dengan peluang berhasil sepertiga, kegagalan itu hampir pasti datang.',
      benar: 'Pakai prinsip affordable loss: tentukan berapa kerugian yang sanggup ditanggung, lalu batasi setiap taruhan sampai angka itu.'
    },
    {
      salah: 'Membangun produk lengkap lebih dulu, baru mencari pengguna.',
      kenapa: 'Kesalahan yang sama bisa terjadi pada jalan mana pun, tetapi biaya mengetahuinya berbeda puluhan kali lipat. Gagal setelah dua minggu dan tiga ratus ribu adalah pelajaran, sedangkan gagal setelah delapan bulan dan dua puluh lima juta adalah bencana.',
      benar: 'Rancang percobaan yang membuat kesalahan ketahuan dalam hitungan minggu, misalnya melayani manual lebih dulu sebelum membangun apa pun.'
    },
    {
      salah: 'Merahasiakan gagasan usaha karena takut ditiru.',
      kenapa: 'Gagasan hampir tidak bernilai sendirian; yang bernilai adalah pelaksanaan yang menuntut waktu, ketekunan, dan kesanggupan mengubah rencana. Yang didapat dari merahasiakan sangat kecil, sedangkan yang hilang adalah masukan yang bisa menyelamatkanmu dari membangun sesuatu yang tidak dibutuhkan.',
      benar: 'Ceritakan gagasanmu kepada calon pengguna sedini mungkin, dan perlakukan penolakan mereka sebagai penghematan waktu.'
    },
    {
      salah: 'Menguji minat dengan bertanya apakah orang mau memakai produkmu.',
      kenapa: 'Menjawab ya tidak ada biayanya dan menyenangkan bagi yang ditanya, apalagi kalau penanyanya terlihat bersemangat. Jawabannya karena itu tidak memberi informasi apa pun tentang apakah mereka bersedia mengeluarkan uang, waktu, atau upaya.',
      benar: 'Ajukan pertanyaan yang ada biayanya, seperti meminta nomor kontak, pemesanan di muka, atau tanyakan apa yang sudah mereka lakukan untuk mengatasi masalahnya.'
    },
    {
      salah: 'Melewatkan pertanyaan tentang bagaimana calon pengguna mengatasi masalahnya sekarang.',
      kenapa: 'Pertanyaan itu satu-satunya yang menanyakan kenyataan dan bukan niat, sehingga jawabannya jauh lebih jujur. Orang yang sudah membuat catatan sendiri atau membayar orang lain telah membuktikan masalahnya cukup mengganggu, dan ia calon pembeli terbaik yang bisa ditemukan.',
      benar: 'Jadikan pertanyaan itu sebagai langkah kedua yang wajib, sebelum menawarkan apa pun dan jauh sebelum membangun apa pun.'
    }
  ],

  analogi: `Bayangkan kamu ingin tahu apakah **air di kolam itu dingin**.

**Penjudi** melompat masuk dengan kepala lebih dulu. Kalau airnya hangat, ia yang paling cepat menikmatinya. Kalau airnya beku — atau dangkal — ia tidak punya kesempatan kedua.

**Penghindar risiko** berdiri di tepi selama dua jam, membaca ramalan cuaca, dan pulang tanpa pernah tahu.

**Wirausaha** **mencelupkan satu jari**.

Perhatikan bahwa ia **tidak menghindari risiko** — ia tetap menyentuh air yang mungkin sangat dingin. Yang ia lakukan adalah **memperkecil taruhannya** sampai kesalahan menjadi murah.

Dan setelah jarinya masuk, ia **tahu sesuatu yang tidak bisa dikatakan ramalan cuaca mana pun**.

Sekarang **kenapa "mau" bukan "bayar"**.

Bayangkan kamu berdiri di depan gerbang kampus membawa nampan **kue yang belum kamu buat**, dan bertanya kepada orang yang lewat:

*"Kalau saya jualan kue di sini, kira-kira mau beli nggak?"*

Hampir semua akan bilang **"boleh"**, sambil tersenyum, sambil terus berjalan. Menjawab begitu **tidak memakan apa pun** dari mereka — tidak uang, tidak waktu, bahkan tidak perlu berhenti.

Sekarang ubah pertanyaannya: *"Kuenya lima ribu. Mau ambil sekarang?"*

Tiba-tiba orang **berhenti berjalan**. Mereka melihat kuenya. Mereka mengecek dompet. Beberapa bilang **"lain kali ya"** — dan itu jawaban yang **seratus kali lebih berguna** daripada "boleh" tadi.

Tetapi ada pertanyaan yang **lebih baik lagi**, dan ia sering dilewatkan:

*"Biasanya kalau lapar sebelum kelas, kamu makan apa?"*

Pertanyaan ini **tidak menanyakan masa depan sama sekali**. Ia menanyakan **kebiasaan yang sudah ada**.

Kalau jawabannya *"biasanya sih nggak makan"* — masalahnya ringan.
Kalau jawabannya *"saya sengaja bawa roti dari kos karena di sini nggak ada yang jual"* — itu **jauh lebih menjanjikan**.

Orang kedua **sudah repot-repot mencari jalan sendiri**. Ia sudah membuktikan masalahnya nyata — **dengan tindakan, bukan dengan kalimat sopan**.

Dan yang paling penting: kamu bisa mengetahui semua itu **sebelum membuat satu kue pun**.`,

  latihan: [
    'Jelaskan perbedaan risiko dan ketidakpastian, dan jelaskan mana yang lebih banyak dihadapi wirausaha beserta akibatnya.',
    'Sebutkan tiga sikap terhadap risiko, dan jelaskan apa yang membedakan pengambil risiko terukur dari penjudi.',
    'Sebutkan empat cara memperkecil risiko, dan jelaskan kenapa membuat kegagalan cepat dan murah sering paling menentukan.',
    'Jelaskan prinsip affordable loss dan tunjukkan bagaimana ia membalik pertanyaan yang biasa diajukan.',
    'Sebutkan enam sumber gagasan usaha, lalu tulis satu gagasan yang berasal dari masalah yang kamu alami sendiri.',
    'Jelaskan kenapa merahasiakan gagasan usaha hampir selalu keliru.',
    'Jelaskan kenapa pertanyaan "apakah kamu mau memakai ini" tidak memberi informasi, dan tulis tiga pertanyaan pengganti yang ada biayanya.',
    'Jelaskan kenapa pertanyaan tentang cara mengatasi masalah sekarang lebih jujur daripada pertanyaan tentang niat, dan tafsirkan empat kemungkinan jawabannya.',
    'Sebutkan empat langkah menguji gagasan secara berurutan, dan jelaskan kenapa kebanyakan orang mulai dari langkah keempat.'
  ],
  kunci: [
    {
      petunjuk: 'Dadu dan produk yang belum pernah ada: mana yang peluangnya bisa ditulis sebagai angka?',
      jawab: `- **Risiko:** hasilnya belum pasti, tetapi peluangnya bisa diperkirakan. Contohnya membuka warung kopi kelima di jalan yang sama, karena ada data empat warung lain.
- **Ketidakpastian:** peluangnya pun tidak diketahui. Contohnya menjual sesuatu yang belum pernah ada.

**Wirausaha lebih banyak menghadapi yang kedua.**

**Akibatnya:** menghitung lebih teliti tidak menolong, karena tidak ada angka yang bisa dihitung. Rencana 40 halaman untuk produk yang belum pernah ada berisi 40 halaman tebakan. Satu-satunya cara mendapat angkanya adalah **mencoba dalam skala kecil**, dan setelah itu ketidakpastiannya berubah menjadi risiko.`
    },
    {
      petunjuk: 'Menghindar, menghitung, atau bertaruh. Apa yang dilakukan masing-masing **sebelum** melangkah?',
      jawab: `- **Penghindar risiko:** memilih yang pasti walaupun hasilnya kecil
- **Pengambil risiko terukur:** menghitung, memperkecil, lalu melangkah
- **Penjudi:** menanggung risiko besar tanpa mengukurnya

**Pembedanya bukan keberaniannya.** Keduanya bisa mempertaruhkan jumlah yang sama. Bedanya ada pada jawaban tiga pertanyaan ini:

1. Berapa yang hilang kalau gagal, dan apakah aku masih bisa melanjutkan hidup?
2. Apa yang sudah kulakukan untuk memperkecilnya?
3. Kapan aku akan berhenti?

Penjudi tidak punya jawaban untuk nomor 3. Satu kegagalan menghabiskannya, dan ia tidak punya kesempatan kedua.`
    },
    {
      petunjuk: 'Perkecil taruhan, perkecil kerugian, perbanyak informasi, percepat kegagalan.',
      jawab: `1. **Perkecil taruhannya:** mulai dengan modal yang kalau hilang tidak mematikan
2. **Perkecil kerugiannya:** sewa dulu, jangan beli
3. **Perbanyak informasinya:** tanya calon pembeli sebelum membuat
4. **Buat kegagalannya cepat dan murah**

**Kenapa nomor 4 sering paling menentukan:** tiga yang pertama mengurangi peluang atau besarnya kegagalan. Nomor 4 menerima bahwa kegagalan **pasti** terjadi pada sebagian gagasan, lalu mengatur harganya.

Dengan tabungan Rp10 juta, orang yang setiap percobaannya Rp10 juta hanya punya satu kesempatan. Orang yang setiap percobaannya Rp1 juta punya sepuluh. Kalau peluang berhasil setiap percobaan 20%, peluang setidaknya satu berhasil adalah 20% untuk yang pertama, dan sekitar **89%** untuk yang kedua (1 − 0,8 pangkat 10).`
    },
    {
      petunjuk: 'Pertanyaan biasa: "berapa untungnya?" Pertanyaan yang dibalik?',
      jawab: `**Affordable loss**: tentukan lebih dulu berapa kerugian yang sanggup ditanggung, lalu batasi taruhannya sampai angka itu.

| | Cara biasa | Affordable loss |
|---|---|---|
| Pertanyaan | "berapa keuntungan yang mungkin?" | "berapa yang rela kuhilangkan?" |
| Yang dibutuhkan | ramalan pasar | keadaan dompetmu sendiri |
| Bisa diketahui sekarang | tidak | **ya** |

**Contoh:** "Aku punya tabungan Rp4 juta. Yang rela hilang Rp1,5 juta dan 6 akhir pekan." Dari situ bentuk percobaannya mengikuti: tidak bisa menyewa tempat, tetapi bisa menerima 20 pesanan dari kamar kos.

Batas waktunya sama pentingnya. Uangnya mungkin masih ada, tetapi enam bulan yang hilang tidak bisa kembali.`
    },
    {
      petunjuk: 'Masalah sendiri, keluhan orang, ketidakefisienan, perubahan, menyalin, menggabungkan.',
      jawab: `1. Masalah yang kamu alami sendiri
2. Keluhan orang di sekitarmu
3. Ketidakefisienan yang diterima begitu saja
4. Perubahan aturan, teknologi, atau kebiasaan
5. Menyalin dengan penyesuaian
6. Menggabungkan dua hal yang sudah ada

**Contoh dari masalah sendiri:** setiap tanggal tua, kelompok tugas menagih uang cetak ke lima orang lewat chat, dan selalu ada yang lupa. Gagasannya: satu tautan yang berisi daftar siapa yang sudah membayar, dan mengingatkan sendiri setiap Senin.

**Kelebihan sumber ini:** kamu tahu masalahnya nyata, dan kamu bisa menilai sendiri apakah solusinya enak dipakai.

**Jebakannya:** masalahmu belum tentu masalah orang banyak. Tanyakan kepada sepuluh orang di luar kelompokmu sebelum membangun apa pun.`
    },
    {
      petunjuk: 'Apa yang kamu dapat dari merahasiakannya, dan apa yang hilang?',
      jawab: `**Yang didapat hampir tidak ada.** Gagasan itu murah. Orang lain kemungkinan sudah memikirkannya, dan yang jarang ada adalah orang yang mau mengerjakannya selama setahun. Pesaing besar juga tidak sedang mengintip gagasan mahasiswa.

**Yang hilang besar:** masukan. Orang pertama yang kamu ceritai mungkin berkata "oh, itu sudah ada di aplikasi X, tapi aku berhenti memakainya karena …". Satu kalimat itu bernilai tiga bulan kerja.

**Kapan merahasiakan masih masuk akal:**

- ada sesuatu yang bisa **dipatenkan** dan belum didaftarkan
- ada rahasia yang bukan gagasan, misalnya resep, daftar pelanggan, atau data

Ceritakan masalahnya dan solusinya. Simpan datanya.`
    },
    {
      petunjuk: 'Berapa biaya bagi orang itu untuk menjawab "ya"?',
      jawab: `**Karena menjawab "ya" gratis dan menyenangkan.** Orang tidak ingin mengecewakanmu, dan tidak ada akibat apa pun kalau ternyata ia tidak jadi memakainya.

**Tiga pengganti yang ada biayanya:**

1. "Pesanan pertama dibuka hari ini, Rp15.000, dibayar sekarang. Mau yang mana?" Biayanya **uang**.
2. "Boleh minta nomor WhatsApp-mu? Sabtu pagi aku kabari untuk mencobanya selama 20 menit." Biayanya **waktu dan nomor pribadi**.
3. "Siapa satu temanmu yang juga butuh ini? Boleh kamu kenalkan sekarang?" Biayanya **nama baiknya**.

Yang dihitung hanya yang benar-benar dilakukan. "Nanti aku kabari ya" dihitung sebagai **tidak**.`
    },
    {
      petunjuk: 'Masa lalu bisa diperiksa. Niat tidak bisa.',
      jawab: `**Pertanyaan tentang niat** ("apakah kamu akan memakai ini?") meminta orang meramalkan dirinya sendiri, dan orang selalu optimistis tentang itu.

**Pertanyaan tentang cara sekarang** ("terakhir kali ini terjadi, apa yang kamu lakukan?") meminta orang menceritakan sesuatu yang sudah terjadi. Ceritanya punya rincian yang bisa diperiksa.

| Jawabannya | Artinya |
|---|---|
| "Aku bayar orang untuk mengurusnya" | masalahnya nyata, dan **sudah ada uangnya** |
| "Aku buat sendiri di Excel, repot sih" | masalahnya nyata. Kamu harus jauh lebih enak daripada Excel |
| "Ya dibiarkan saja" | terganggu, tetapi tidak cukup untuk berbuat sesuatu |
| "Hmm, jarang terjadi sih" | **bukan masalah**. Ucapkan terima kasih, lalu pindah |

Jawaban ketiga paling sering disalahartikan. Orangnya mengeluh dengan sungguh-sungguh, dan tetap tidak akan membayar.`
    },
    {
      petunjuk: 'Masalahnya nyata? Cukup menyakitkan? Mau membayar? Bisa kamu layani?',
      jawab: `1. **Apakah masalahnya nyata?** Tanya sepuluh orang tanpa menyebut solusimu
2. **Apakah cukup menyakitkan?** Apa yang mereka lakukan sekarang
3. **Maukah mereka membayar?** Tawarkan
4. **Bisakah kamu melayaninya?** Baru di sini bicara teknologi

**Kenapa banyak yang mulai dari langkah 4:**

- itu yang **dikuasai**. Mahasiswa Informatika nyaman menulis kode, dan tidak nyaman menyapa orang asing
- hasilnya **terlihat**. Sepekan menulis kode menghasilkan layar yang bisa ditunjukkan. Sepekan bertanya menghasilkan catatan yang mungkin berkata "jangan dibuat"
- langkah 1 sampai 3 bisa **mematikan** gagasannya, dan tidak ada yang senang dengan itu

Itulah gunanya. Gagasan yang mati di langkah 1 menghabiskan dua hari, dan gagasan yang mati setelah langkah 4 menghabiskan satu semester.`
    }
  ]
});

TOPICS.push({
  id: 'kwu-bisnis-keuangan',
  judul: 'Pemasaran, Keuangan & Rencana Bisnis',
  kategori: 'kwu',
  tag: ['pemasaran', 'BEP', 'arus kas', 'marjin', 'rencana bisnis', 'unit economics'],
  ringkas: 'Angka-angka yang menentukan usaha bertahan atau tidak — dan yang paling sering dilewatkan mahasiswa.',

  fungsi: `**Menghitung apakah usahamu bisa bertahan — dengan angka, bukan perasaan.**

Terpakai di:

- **Rencana bisnis** — bab keuangan hampir selalu diminta
- **Menentukan harga** yang masuk akal
- **Menilai apakah promosi sepadan**
- **Menghindari kehabisan uang** meski untung di atas kertas

Yang paling sering mematikan usaha, dan paling jarang dipahami mahasiswa: **untung dan kas itu berbeda.**

Usaha bisa untung besar di atas kertas dan berhenti karena tidak bisa membayar gaji — dan itu justru sering terjadi ketika penjualan **sedang tumbuh pesat**, karena tumbuh berarti membeli lebih banyak bahan lebih dulu.

Di sinilah mahasiswa Informatika punya keunggulan: **kamu bisa menghitungnya dengan kode.**`,

  feynman: {
    inti: `"Sehari laku 40 liter, seliter Rp 12.000, berarti sebulan hampir Rp 15 juta!" Kalimat ini salah di dua tempat.

Pertama, itu **omzet**, bukan laba. Pakan sapi, upah, kemasan, dan bensin harus dibayar dari situ. Kedua, gaji pemiliknya sendiri sering lupa dihitung. Kalau pemilik mengambil Rp 6 juta sebulan untuk rumah tangga, uang itu adalah biaya, dan laba yang sebenarnya adalah sisanya.

Lalu ada **pemasaran**: bukan membujuk orang membeli, melainkan memastikan orang yang membutuhkan **tahu** produknya ada, paham isinya, dan tahu cara memesannya. Produk yang bagus tetapi hanya dikenal kenalan sama saja dengan toko tanpa papan nama.

Satu kebiasaan menentukan semuanya: **mencatat**. Tanpa catatan, kamu tidak bisa tahu produk mana yang benar-benar menghasilkan, dan kekayaan usahamu sendiri tidak bisa dihitung.`,
    istilah: [
      { awam: 'uang yang masuk dari penjualan', teknis: 'omzet / pendapatan' },
      { awam: 'sisa setelah semua biaya', teknis: 'laba' },
      { awam: 'biaya yang naik turun mengikuti produksi', teknis: 'biaya variabel' },
      { awam: 'biaya yang tetap dibayar walau sepi', teknis: 'biaya tetap' },
      { awam: 'gaji pemilik', teknis: 'pengambilan pemilik (prive) yang dicatat sebagai biaya' },
      { awam: 'produk, harga, tempat, promosi', teknis: 'bauran pemasaran 4P' },
      { awam: 'gambar usaha dalam satu halaman', teknis: 'Business Model Canvas' },
      { awam: 'daftar kekayaan dan utang', teknis: 'neraca' }
    ],
    uji: [
      'Kenapa omzet yang besar belum berarti usahanya untung?',
      'Kenapa gaji pemilik harus dihitung sebagai biaya?',
      'Kapan produk yang hampir tidak menghasilkan laba tetap layak dipertahankan?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya proyeksi keuangan yang memuat arus kas, bukan hanya laba rugi, dan asumsinya bisa dibantah.`,
    alat: [
      'Spreadsheet atau Python',
      'Data harga nyata dari survei kecil'
    ],
    langkah: [
      { judul: 'Pisahkan biaya tetap dan variabel',
        isi: `Uji tiap pos dengan satu pertanyaan: **kalau bulan ini tidak menjual apa pun, apakah biaya ini tetap keluar?**

Kalau ya, ia tetap. Salah menggolongkan membuat semua perhitungan berikutnya salah.` },
      { judul: 'Hitung marjin kontribusi dan BEP',
        isi: `- marjin kontribusi = harga jual dikurangi biaya variabel per unit
- BEP = biaya tetap dibagi marjin kontribusi

Ubah menjadi per hari. Kalau BEP-nya melebihi kapasitasmu, rencananya **sudah gagal di atas kertas** — dan itu ketahuan sebelum satu rupiah dikeluarkan.` },
      { judul: 'Uji beberapa tingkat harga',
        isi: `Hitung BEP untuk beberapa harga berbeda.

Kamu akan melihat bahwa menurunkan harga membuat marjin turun **jauh lebih tajam** daripada harganya, karena biaya variabelnya tidak ikut turun.

Harga murah terasa aman, padahal ia mempersempit ruang gerak.` },
      { judul: 'Buat proyeksi KAS bulanan',
        isi: `Bukan laba rugi — **kas**. Catat kapan uang benar-benar masuk dan keluar.

Kalau pelanggan membayar tempo tiga puluh hari sementara bahan dibayar tunai, tulis begitu.

Periksa kolom **kas terendah**. Begitu ia menyentuh nol, usahamu berhenti hari itu juga.` },
      { judul: 'Uji cara memperbaiki kasnya',
        isi: `Coba empat hal dan bandingkan kas terendahnya: menambah modal awal, meminta uang muka, mempersingkat tempo, dan tumbuh lebih pelan.

Perhatikan bahwa **keuntungannya sama** di keempatnya. Yang berubah cuma **kapan** uang berpindah.` },
      { judul: 'Hitung apakah promosinya sepadan',
        isi: `- biaya mendapatkan pelanggan = biaya promosi dibagi jumlah pelanggan yang didapat
- nilai pelanggan = **marjin** dikali frekuensi beli dikali lama bertahan

Pakai **marjin**, bukan harga jual — kesalahan ini membesar-besarkan nilai pelanggan beberapa kali lipat.

Patokan: nilai pelanggan minimal tiga kali biaya mendapatkannya.` },
      { judul: 'Tulis asumsi yang bisa dibantah',
        isi: `Buruk: *"kami memperkirakan 500 pelanggan"*.

Baik: *"ada 3.000 mahasiswa di gedung ini; dari 40 yang kami tanya, 12 bersedia mencoba; kami menargetkan 5 persen mencoba bulan pertama"*.

Yang kedua bisa dipersoalkan satu per satu — dan justru itu yang membuatnya berguna.` },
      { judul: 'Hitung beberapa skenario',
        isi: `Jalankan proyeksimu untuk keadaan sesuai rencana, setengah dari harapan, dan lebih baik dari harapan.

Periksa asumsi mana yang kalau meleset paling cepat membuat rencanamu gagal. Itulah yang harus paling kamu jaga.` }
    ],
    cek: [
      'Proyeksimu memuat kolom kas, bukan hanya laba rugi',
      'Kas terendahmu tidak pernah menyentuh nol pada skenario sesuai rencana',
      'Setiap angka proyeksimu bisa ditelusuri ke asumsi yang bisa dibantah'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa untung bisa bangkrut',

  konsep: `
Bagian ini yang paling sering dikerjakan asal-asalan pada tugas rencana bisnis mahasiswa — padahal di sinilah **mahasiswa Informatika justru punya keunggulan**, karena terbiasa dengan angka.

**Pemasaran bukan penjualan**

- **Penjualan** — membujuk orang membeli apa yang **sudah kamu buat**
- **Pemasaran** — mencari tahu **apa yang orang mau beli**, lalu menyediakannya

Pemasaran datang **lebih dulu**, dan kalau ia dikerjakan dengan baik, penjualan menjadi jauh lebih mudah.

**Bauran pemasaran (4P)**

- **Product** — apa yang ditawarkan, dan **masalah apa yang ia selesaikan**
- **Price** — berapa harganya, dan **atas dasar apa**
- **Place** — di mana orang bisa mendapatkannya
- **Promotion** — bagaimana orang tahu ia ada

Untuk jasa sering ditambah tiga lagi: **People, Process, Physical evidence**.

**Menentukan harga**

Tiga dasar yang lazim:

- **Berdasarkan biaya** — biaya ditambah marjin. Paling aman, tetapi **mengabaikan berapa yang sebenarnya mau dibayar orang**.
- **Berdasarkan pesaing** — mengikuti harga pasar. Mudah, tetapi **menjebak ke perang harga**.
- **Berdasarkan nilai** — berapa nilai masalah yang kamu selesaikan bagi pembeli. **Paling menguntungkan**, dan paling sulit.

**Kesalahan harga yang paling sering: memasang terlalu murah.**

Terasa aman, padahal ia **mempersempit ruang gerak**. Harga rendah menuntut **jumlah penjualan jauh lebih besar** untuk mencapai untung yang sama, sementara biayanya sering ikut naik.

Dan menaikkan harga nanti **jauh lebih sulit** daripada menurunkannya.

**Segmentasi dan target**

Melayani **semua orang** berarti melayani **tidak seorang pun dengan baik**.

Menyempitkan pasar terasa seperti membuang peluang, padahal ia **menajamkan** — karena kamu bisa berbicara dengan bahasa yang tepat, dan mereka merasa produk itu **memang untuk mereka**.

**Biaya tetap dan biaya variabel**

- **Biaya tetap** — tidak berubah meski produksi naik-turun. Sewa, gaji tetap, langganan peladen.
- **Biaya variabel** — naik seiring jumlah yang dijual. Bahan baku, ongkos kirim, komisi.

Pembedaan ini **wajib benar**, karena seluruh perhitungan berikutnya bergantung padanya.

**Marjin kontribusi**

\`harga jual − biaya variabel per unit\`

Inilah yang **tersisa dari tiap penjualan** untuk menutup biaya tetap. Kalau ia **nol atau negatif**, menjual lebih banyak justru **memperbesar kerugian**.

**Titik impas (BEP)**

\`BEP (unit) = biaya tetap ÷ marjin kontribusi\`

Berapa unit harus terjual supaya **tidak rugi dan tidak untung**.

Angka ini yang seharusnya **paling dulu dihitung**, karena ia langsung menjawab: *"apakah ini masuk akal sama sekali?"*

Kalau BEP-nya 4.000 porsi per bulan sementara kapasitasmu 1.200, rencananya **sudah gagal di atas kertas** — dan itu ketahuan sebelum satu rupiah pun dikeluarkan.

**Untung dan kas itu berbeda**

Bagian yang **paling sering tidak dipahami**, dan paling sering mematikan usaha.

- **Untung** — pendapatan dikurangi biaya, dicatat **saat transaksi terjadi**
- **Kas** — uang yang **benar-benar ada** di tangan sekarang

Usaha bisa **untung di atas kertas dan bangkrut karena kehabisan kas**.

Sebabnya sederhana: pelanggan membayar **belakangan**, sementara pemasok dan karyawan menuntut dibayar **sekarang**. Selisih waktu itu harus **ditalangi**, dan kalau tidak ada yang menalangi, usahanya berhenti.

Dan ini terjadi justru ketika penjualan **sedang tumbuh pesat** — karena tumbuh berarti membeli lebih banyak bahan lebih dulu.

**Rencana bisnis**

Isi yang lazim: ringkasan eksekutif, gambaran usaha, analisis pasar, rencana pemasaran, rencana operasional, rencana keuangan, dan analisis risiko.

**Gunanya bukan dokumennya.** Gunanya adalah **memaksa kamu memikirkan hal yang ingin kamu hindari** — terutama angkanya.

Rencana bisnis yang bagus **memuat asumsi yang bisa dibantah**, bukan angka yang terlihat meyakinkan. *"Kami memperkirakan 500 pelanggan"* tidak berarti apa-apa. *"Ada 3.000 mahasiswa di gedung ini, kami menargetkan 5 persen mencoba dalam bulan pertama, berdasarkan 12 dari 40 orang yang kami tanya bersedia mencoba"* — itu **bisa diperiksa dan bisa salah**, dan justru itu yang membuatnya berguna.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# KENAPA USAHA BISA UNTUNG TAPI BANGKRUT\n#\n# Bulan ini:\n#   penjualan (dibayar 30 hari lagi)   Rp 50.000.000\n#   biaya (dibayar SEKARANG)           Rp 35.000.000\n#   ---------------------------------------------\n#   UNTUNG di atas kertas              Rp 15.000.000\n#   KAS yang benar-benar masuk         Rp  0\n#   KAS yang benar-benar keluar        Rp 35.000.000\n#   ---------------------------------------------\n#   KAS berubah                       -Rp 35.000.000\n#\n# Dan makin CEPAT tumbuh, makin PARAH -- karena tumbuh\n# berarti membeli lebih banyak bahan LEBIH DULU.\n#\n# Untung dicatat saat transaksi TERJADI.\n# Kas berubah saat uang BERPINDAH.\n# Usaha mati karena kehabisan KAS, bukan karena rugi.',
      penjelasan: `
Ini penyebab kematian usaha kecil yang paling sering, dan yang paling sulit dipercaya sebelum mengalaminya: **usaha bisa mati justru ketika sedang berhasil.**

Mulai dari sebab yang sederhana. Ada **selisih waktu** antara dua hal:

- Kamu **membayar** bahan, gaji, dan sewa — **sekarang**
- Pelanggan **membayarmu** — **tiga puluh hari lagi**, atau lebih

Selama tiga puluh hari itu, **kamu yang menalangi**. Dan uang talangan itu harus datang dari suatu tempat.

Sekarang bagian yang membalik dugaan: **makin cepat kamu tumbuh, makin besar lubangnya.**

Bulan ini kamu menjual seratus juta, jadi bulan depan kamu membeli bahan untuk **seratus lima puluh juta** — karena permintaannya naik. Tetapi uang dari penjualan seratus juta itu **belum masuk**.

Jadi setiap bulan pertumbuhan **memperbesar** jarak antara uang keluar dan uang masuk. Laporan labamu terlihat **semakin bagus** sementara rekeningmu **semakin kosong**.

Dan inilah kalimat yang layak diingat: **usaha tidak mati karena rugi; ia mati karena tidak bisa membayar.**

Perusahaan yang rugi tetapi punya kas masih bisa berjalan bertahun-tahun. Perusahaan yang untung tetapi tidak bisa membayar gaji **berhenti bulan itu juga**.

Sekarang apa yang bisa dilakukan, dan perhatikan bahwa **tidak satu pun berkaitan dengan menaikkan keuntungan**:

- **Persingkat waktu tagihan** — minta bayar di muka, atau sebagian di muka
- **Perpanjang waktu bayar ke pemasok** — negosiasikan tempo
- **Kurangi persediaan** — jangan menumpuk barang yang uangnya tertahan di rak
- **Sediakan penyangga kas** — cukup untuk beberapa bulan biaya tetap
- **Tumbuh lebih pelan** kalau kasnya tidak sanggup

Butir terakhir terasa berlawanan dengan naluri, dan justru itu yang paling sering menyelamatkan.

Ada satu kaidah praktis yang menutup seluruh gagasan ini: **buat proyeksi kas bulanan, bukan cuma proyeksi laba rugi.**

Rencana bisnis mahasiswa hampir selalu memuat tabel laba rugi yang rapi, dan **hampir tidak pernah** memuat proyeksi kas. Padahal yang membunuh usaha adalah **yang kedua** — dan ia bisa dihitung sebelum apa pun dimulai.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Pemasaran, keuangan, dan rencana bisnis
# Kasus: kedai kopi kecil di dekat kampus
# ============================================

def rp(x):
    tanda = "-" if x < 0 else ""
    return tanda + "Rp " + format(int(round(abs(x))), ",d").replace(",", ".")


# --------------------------------------------
# 1. Biaya tetap vs biaya variabel
# --------------------------------------------
BIAYA_TETAP = {
    "Sewa tempat":            3_500_000,
    "Gaji 2 barista":         5_000_000,
    "Listrik & air (tetap)":    800_000,
    "Langganan internet":       300_000,
    "Penyusutan alat":          700_000,
}
BIAYA_VARIABEL = {
    "Biji kopi":       4_500,
    "Susu":            3_000,
    "Gelas & tutup":   1_200,
    "Gula & sirup":      800,
}
HARGA_JUAL = 18_000

tetap = sum(BIAYA_TETAP.values())
variabel = sum(BIAYA_VARIABEL.values())

print("--- biaya tetap (per bulan) ---")
for nama, n in BIAYA_TETAP.items():
    print("  " + nama.ljust(26) + rp(n).rjust(14))
print("  " + "TOTAL".ljust(26) + rp(tetap).rjust(14))

print("")
print("--- biaya variabel (per gelas) ---")
for nama, n in BIAYA_VARIABEL.items():
    print("  " + nama.ljust(26) + rp(n).rjust(14))
print("  " + "TOTAL".ljust(26) + rp(variabel).rjust(14))


# --------------------------------------------
# 2. Marjin kontribusi & titik impas
# --------------------------------------------
marjin = HARGA_JUAL - variabel
bep_unit = tetap / marjin
bep_rupiah = bep_unit * HARGA_JUAL

print("")
print("--- marjin kontribusi & titik impas ---")
print("  harga jual per gelas        " + rp(HARGA_JUAL).rjust(14))
print("  biaya variabel per gelas    " + rp(variabel).rjust(14))
print("  " + "-" * 42)
print("  MARJIN KONTRIBUSI           " + rp(marjin).rjust(14) +
      "   (%.0f%% dari harga)" % (marjin / HARGA_JUAL * 100))
print("")
print("  BEP = biaya tetap / marjin kontribusi")
print("      = %s / %s" % (rp(tetap), rp(marjin)))
print("      = %.0f gelas per bulan" % bep_unit)
print("      = %.0f gelas per hari (26 hari kerja)" % (bep_unit / 26))
print("      = %s omzet per bulan" % rp(bep_rupiah))

print("")
print("  Inilah angka yang seharusnya PALING DULU dihitung,")
print("  karena ia langsung menjawab: apakah ini masuk akal")
print("  sama sekali?")


# --------------------------------------------
# 3. Kenapa harga murah TIDAK aman
# --------------------------------------------
print("")
print("--- kenapa memasang harga terlalu murah berbahaya ---")
print("  " + "harga".rjust(9) + "marjin".rjust(10) +
      "BEP/bulan".rjust(12) + "BEP/hari".rjust(10) +
      "  butuh berapa kali lipat")
dasar = None
for harga in [12_000, 15_000, 18_000, 22_000, 25_000]:
    m = harga - variabel
    if m <= 0:
        print("  " + rp(harga).rjust(9) + rp(m).rjust(10) +
              "MUSTAHIL".rjust(12))
        continue
    b = tetap / m
    if harga == 18_000:
        dasar = b
    lipat = "" if dasar is None else " %.2fx" % (b / dasar)
    print("  " + rp(harga).rjust(9) + rp(m).rjust(10) +
          ("%.0f" % b).rjust(12) + ("%.0f" % (b / 26)).rjust(10) +
          "  " + lipat)

m12 = 12_000 - variabel
m25 = 25_000 - variabel
print("")
print("  Harga turun dari 25 ribu ke 12 ribu = turun %.0f%%,"
      % ((25_000 - 12_000) / 25_000 * 100))
print("  tapi marjinnya turun dari %s ke %s = turun %.0f%%."
      % (rp(m25), rp(m12), (m25 - m12) / m25 * 100))
print("")
print("  Marjin turun JAUH LEBIH TAJAM daripada harganya, karena")
print("  biaya variabelnya tidak ikut turun sama sekali.")
print("")
print("  Dan menaikkan harga NANTI jauh lebih sulit daripada")
print("  menurunkannya.")


# --------------------------------------------
# 4. UNTUNG lawan KAS
# --------------------------------------------
print("")
print("--- untung lawan kas: enam bulan pertama ---")
print("  Pelanggan korporat membayar 30 hari setelah tagihan.")
print("  Bahan dan gaji dibayar SEKARANG.")
print("")

penjualan = [20_000_000, 30_000_000, 45_000_000,
             65_000_000, 90_000_000, 120_000_000]

kas = 25_000_000          # modal awal
print("  " + "bln".rjust(4) + "penjualan".rjust(16) +
      "biaya".rjust(16) + "untung".rjust(16) +
      "kas masuk".rjust(16) + "kas akhir".rjust(16))

laba_kumulatif = 0
for i, jual in enumerate(penjualan):
    # biaya bulan ini disiapkan untuk penjualan BULAN INI
    biaya = tetap + (jual / HARGA_JUAL) * variabel
    untung = jual - biaya
    laba_kumulatif += untung

    # uang masuk = penjualan BULAN LALU (tempo 30 hari)
    masuk = penjualan[i - 1] if i > 0 else 0
    kas += masuk - biaya

    tanda = "   <-- KAS HABIS" if kas < 0 else ""
    print("  " + str(i + 1).rjust(4) + rp(jual).rjust(16) +
          rp(biaya).rjust(16) + rp(untung).rjust(16) +
          rp(masuk).rjust(16) + rp(kas).rjust(16) + tanda)

print("")
print("  laba kumulatif enam bulan : " + rp(laba_kumulatif))
print("  kas di akhir bulan keenam : " + rp(kas))

print("")
print("  Usahanya UNTUNG BESAR di atas kertas dan tetap kehabisan")
print("  uang -- karena penjualannya TUMBUH, dan tumbuh berarti")
print("  membeli lebih banyak bahan LEBIH DULU.")
print("")
print("  Usaha tidak mati karena rugi. Ia mati karena tidak bisa")
print("  MEMBAYAR.")


# --------------------------------------------
# 5. Apa yang menolong -- dan tidak satu pun
#    berkaitan dengan menaikkan keuntungan
# --------------------------------------------
def jalankan_kas(penjualan, modal, tempo_bulan, uang_muka=0.0):
    kas = float(modal)
    terendah = kas
    for i, jual in enumerate(penjualan):
        biaya = tetap + (jual / HARGA_JUAL) * variabel
        masuk = jual * uang_muka
        if i - tempo_bulan >= 0:
            masuk += penjualan[i - tempo_bulan] * (1 - uang_muka)
        kas += masuk - biaya
        terendah = min(terendah, kas)
    return kas, terendah


print("")
print("--- apa yang menolong ---")
PILIHAN = [
    ("Apa adanya (tempo 30 hari)",       25_000_000, 1, 0.00),
    ("Modal awal ditambah 40 juta",      65_000_000, 1, 0.00),
    ("Minta 50% uang muka",              25_000_000, 1, 0.50),
    ("Bayar tunai (tanpa tempo)",        25_000_000, 0, 0.00),
]
print("  " + "cara".ljust(32) + "kas akhir".rjust(17) +
      "kas terendah".rjust(17) + "  selamat?")
for nama, modal, tempo, dp in PILIHAN:
    akhir, rendah = jalankan_kas(penjualan, modal, tempo, dp)
    print("  " + nama.ljust(32) + rp(akhir).rjust(17) +
          rp(rendah).rjust(17) +
          ("  ya" if rendah >= 0 else "  TIDAK"))

print("")
print("  Keuntungan enam bulan SAMA PERSIS di keempat baris:")
print("  " + rp(laba_kumulatif) + ". Yang berubah cuma KAPAN uangnya")
print("  berpindah tangan.")
print("")
print("  Kas akhir yang berbeda-beda BUKAN untung yang berbeda --")
print("  itu cuma bagian yang SUDAH TERTAGIH sampai bulan keenam.")
print("  Sisanya masih berupa piutang yang belum dibayar.")
print("")
print("  Yang benar-benar menentukan hidup mati adalah kolom")
print("  KAS TERENDAH: begitu ia menyentuh nol, usahanya berhenti")
print("  hari itu juga -- betapa pun bagus kolom untungnya.")
print("")
print("  Karena itu jalan keluarnya tidak ada hubungannya dengan")
print("  menaikkan untung: persingkat tempo tagihan, minta uang")
print("  muka, kurangi persediaan, sediakan penyangga kas, atau")
print("  TUMBUH LEBIH PELAN.")


# --------------------------------------------
# 6. Biaya mendapatkan pelanggan
# --------------------------------------------
print("")
print("--- apakah promosinya sepadan? ---")
PROMOSI = [
    ("Sebar brosur di kampus",   500_000,  40, 3, 6),
    ("Iklan media sosial",     2_000_000, 260, 2, 4),
    ("Diskon pembukaan 50%",   3_000_000, 400, 1, 2),
    ("Endorse mahasiswa",      1_500_000,  55, 4, 9),
]
print("  " + "cara".ljust(24) + "biaya".rjust(13) +
      "pelanggan".rjust(11) + "CAC".rjust(11) +
      "nilai seumur".rjust(14) + "  putusan")
for nama, biaya, dapat, per_bulan, bulan in PROMOSI:
    cac = biaya / dapat
    nilai = per_bulan * bulan * marjin       # marjin, bukan harga jual
    putusan = "LANJUT" if nilai > cac * 3 else (
              "hati-hati" if nilai > cac else "RUGI")
    print("  " + nama.ljust(24) + rp(biaya).rjust(13) +
          str(dapat).rjust(11) + rp(cac).rjust(11) +
          rp(nilai).rjust(14) + "  " + putusan)

print("")
print("  CAC = biaya promosi / jumlah pelanggan yang didapat.")
print("  Nilai seumur hidup dihitung dari MARJIN, bukan dari")
print("  harga jual -- kesalahan yang sangat sering terjadi.")
print("")
print("  Patokan yang lazim: nilai seumur hidup minimal 3 kali CAC,")
print("  supaya masih ada ruang untuk biaya tetap dan kesalahan.")


# --------------------------------------------
# 7. Asumsi yang bisa dibantah
# --------------------------------------------
print("")
print("--- rencana bisnis: asumsi yang BISA DIBANTAH ---")
print("")
print("  BURUK  : 'Kami memperkirakan 500 pelanggan per bulan.'")
print("           -> tidak bisa diperiksa, tidak bisa salah,")
print("              jadi tidak berguna")
print("")
print("  BAIK   : 'Ada 3.000 mahasiswa di gedung ini. Dari 40")
print("            yang kami tanya, 12 bersedia mencoba (30%).")
print("            Kami menargetkan 5% mencoba bulan pertama")
print("            = 150 orang, dengan 3 kali beli per bulan.'")
print("")

MAHASISWA = 3000
DITANYA, BERSEDIA = 40, 12
TARGET_COBA = 0.05
BELI_PER_BULAN = 3

porsi = BERSEDIA / DITANYA
mencoba = MAHASISWA * TARGET_COBA
gelas = mencoba * BELI_PER_BULAN

print("  " + "dari survei 40 orang".ljust(34) +
      ("%d bersedia (%.0f%%)" % (BERSEDIA, porsi * 100)).rjust(20))
print("  " + "target mencoba bulan pertama".ljust(34) +
      ("%.0f orang (%.0f%%)" % (mencoba, TARGET_COBA * 100)).rjust(20))
print("  " + "gelas per bulan".ljust(34) + ("%.0f" % gelas).rjust(20))
print("  " + "BEP yang dibutuhkan".ljust(34) +
      ("%.0f gelas" % bep_unit).rjust(20))
print("")
if gelas >= bep_unit:
    print("  %.0f >= %.0f -> proyeksinya MELAMPAUI titik impas"
          % (gelas, bep_unit))
    print("  dengan kelebihan %.0f gelas (%.0f%%)."
          % (gelas - bep_unit, (gelas / bep_unit - 1) * 100))
else:
    print("  %.0f < %.0f -> proyeksinya BELUM mencapai titik impas."
          % (gelas, bep_unit))
    print("  Kurang %.0f gelas (%.0f%%)."
          % (bep_unit - gelas, (1 - gelas / bep_unit) * 100))

print("")
print("  Angka kedua BISA DIBANTAH: orang boleh mempersoalkan")
print("  apakah 40 responden cukup, apakah 5 persen masuk akal,")
print("  apakah 3 kali sebulan terlalu optimistis.")
print("")
print("  Dan justru ITULAH yang membuatnya berguna. Rencana yang")
print("  tidak bisa salah juga tidak bisa memberi tahu apa-apa.")


# --------------------------------------------
# 8. Menguji asumsi yang paling rapuh
# --------------------------------------------
print("")
print("--- kalau asumsinya meleset ---")
print("  " + "skenario".ljust(30) + "gelas/bln".rjust(11) +
      "vs BEP".rjust(11) + "  hasil")
SKENARIO = [
    ("Sesuai rencana",              0.05, 3),
    ("Yang mencoba separuhnya",     0.025, 3),
    ("Beli 2x sebulan, bukan 3x",   0.05, 2),
    ("Keduanya meleset",            0.025, 2),
    ("Lebih baik dari harapan",     0.08, 3),
]
for nama, coba, beli in SKENARIO:
    g = MAHASISWA * coba * beli
    selisih = g - bep_unit
    hasil = "UNTUNG" if selisih > 0 else "RUGI"
    print("  " + nama.ljust(30) + ("%.0f" % g).rjust(11) +
          ("%+.0f" % selisih).rjust(11) + "  " + hasil)

print("")
print("  Inilah gunanya rencana bisnis yang sesungguhnya: bukan")
print("  dokumennya, melainkan MEMAKSA kamu memikirkan hal yang")
print("  ingin kamu hindari.")`
  },

  output: `--- biaya tetap (per bulan) ---
  Sewa tempat                 Rp 3.500.000
  Gaji 2 barista              Rp 5.000.000
  Listrik & air (tetap)         Rp 800.000
  Langganan internet            Rp 300.000
  Penyusutan alat               Rp 700.000
  TOTAL                      Rp 10.300.000

--- biaya variabel (per gelas) ---
  Biji kopi                       Rp 4.500
  Susu                            Rp 3.000
  Gelas & tutup                   Rp 1.200
  Gula & sirup                      Rp 800
  TOTAL                           Rp 9.500

--- marjin kontribusi & titik impas ---
  harga jual per gelas             Rp 18.000
  biaya variabel per gelas          Rp 9.500
  ------------------------------------------
  MARJIN KONTRIBUSI                 Rp 8.500   (47% dari harga)

  BEP = biaya tetap / marjin kontribusi
      = Rp 10.300.000 / Rp 8.500
      = 1212 gelas per bulan
      = 47 gelas per hari (26 hari kerja)
      = Rp 21.811.765 omzet per bulan

  Inilah angka yang seharusnya PALING DULU dihitung,
  karena ia langsung menjawab: apakah ini masuk akal
  sama sekali?

--- kenapa memasang harga terlalu murah berbahaya ---
      harga    marjin   BEP/bulan  BEP/hari  butuh berapa kali lipat
  Rp 12.000  Rp 2.500        4120       158  
  Rp 15.000  Rp 5.500        1873        72  
  Rp 18.000  Rp 8.500        1212        47   1.00x
  Rp 22.000 Rp 12.500         824        32   0.68x
  Rp 25.000 Rp 15.500         665        26   0.55x

  Harga turun dari 25 ribu ke 12 ribu = turun 52%,
  tapi marjinnya turun dari Rp 15.500 ke Rp 2.500 = turun 84%.

  Marjin turun JAUH LEBIH TAJAM daripada harganya, karena
  biaya variabelnya tidak ikut turun sama sekali.

  Dan menaikkan harga NANTI jauh lebih sulit daripada
  menurunkannya.

--- untung lawan kas: enam bulan pertama ---
  Pelanggan korporat membayar 30 hari setelah tagihan.
  Bahan dan gaji dibayar SEKARANG.

   bln       penjualan           biaya          untung       kas masuk       kas akhir
     1   Rp 20.000.000   Rp 20.855.556     -Rp 855.556            Rp 0    Rp 4.144.444
     2   Rp 30.000.000   Rp 26.133.333    Rp 3.866.667   Rp 20.000.000   -Rp 1.988.889   <-- KAS HABIS
     3   Rp 45.000.000   Rp 34.050.000   Rp 10.950.000   Rp 30.000.000   -Rp 6.038.889   <-- KAS HABIS
     4   Rp 65.000.000   Rp 44.605.556   Rp 20.394.444   Rp 45.000.000   -Rp 5.644.444   <-- KAS HABIS
     5   Rp 90.000.000   Rp 57.800.000   Rp 32.200.000   Rp 65.000.000    Rp 1.555.556
     6  Rp 120.000.000   Rp 73.633.333   Rp 46.366.667   Rp 90.000.000   Rp 17.922.222

  laba kumulatif enam bulan : Rp 112.922.222
  kas di akhir bulan keenam : Rp 17.922.222

  Usahanya UNTUNG BESAR di atas kertas dan tetap kehabisan
  uang -- karena penjualannya TUMBUH, dan tumbuh berarti
  membeli lebih banyak bahan LEBIH DULU.

  Usaha tidak mati karena rugi. Ia mati karena tidak bisa
  MEMBAYAR.

--- apa yang menolong ---
  cara                                    kas akhir     kas terendah  selamat?
  Apa adanya (tempo 30 hari)          Rp 17.922.222    -Rp 6.038.889  TIDAK
  Modal awal ditambah 40 juta         Rp 57.922.222    Rp 33.961.111  ya
  Minta 50% uang muka                 Rp 77.922.222    Rp 13.011.111  ya
  Bayar tunai (tanpa tempo)          Rp 137.922.222    Rp 24.144.444  ya

  Keuntungan enam bulan SAMA PERSIS di keempat baris:
  Rp 112.922.222. Yang berubah cuma KAPAN uangnya
  berpindah tangan.

  Kas akhir yang berbeda-beda BUKAN untung yang berbeda --
  itu cuma bagian yang SUDAH TERTAGIH sampai bulan keenam.
  Sisanya masih berupa piutang yang belum dibayar.

  Yang benar-benar menentukan hidup mati adalah kolom
  KAS TERENDAH: begitu ia menyentuh nol, usahanya berhenti
  hari itu juga -- betapa pun bagus kolom untungnya.

  Karena itu jalan keluarnya tidak ada hubungannya dengan
  menaikkan untung: persingkat tempo tagihan, minta uang
  muka, kurangi persediaan, sediakan penyangga kas, atau
  TUMBUH LEBIH PELAN.

--- apakah promosinya sepadan? ---
  cara                            biaya  pelanggan        CAC  nilai seumur  putusan
  Sebar brosur di kampus     Rp 500.000         40  Rp 12.500    Rp 153.000  LANJUT
  Iklan media sosial       Rp 2.000.000        260   Rp 7.692     Rp 68.000  LANJUT
  Diskon pembukaan 50%     Rp 3.000.000        400   Rp 7.500     Rp 17.000  hati-hati
  Endorse mahasiswa        Rp 1.500.000         55  Rp 27.273    Rp 306.000  LANJUT

  CAC = biaya promosi / jumlah pelanggan yang didapat.
  Nilai seumur hidup dihitung dari MARJIN, bukan dari
  harga jual -- kesalahan yang sangat sering terjadi.

  Patokan yang lazim: nilai seumur hidup minimal 3 kali CAC,
  supaya masih ada ruang untuk biaya tetap dan kesalahan.

--- rencana bisnis: asumsi yang BISA DIBANTAH ---

  BURUK  : 'Kami memperkirakan 500 pelanggan per bulan.'
           -> tidak bisa diperiksa, tidak bisa salah,
              jadi tidak berguna

  BAIK   : 'Ada 3.000 mahasiswa di gedung ini. Dari 40
            yang kami tanya, 12 bersedia mencoba (30%).
            Kami menargetkan 5% mencoba bulan pertama
            = 150 orang, dengan 3 kali beli per bulan.'

  dari survei 40 orang                 12 bersedia (30%)
  target mencoba bulan pertama            150 orang (5%)
  gelas per bulan                                    450
  BEP yang dibutuhkan                         1212 gelas

  450 < 1212 -> proyeksinya BELUM mencapai titik impas.
  Kurang 762 gelas (63%).

  Angka kedua BISA DIBANTAH: orang boleh mempersoalkan
  apakah 40 responden cukup, apakah 5 persen masuk akal,
  apakah 3 kali sebulan terlalu optimistis.

  Dan justru ITULAH yang membuatnya berguna. Rencana yang
  tidak bisa salah juga tidak bisa memberi tahu apa-apa.

--- kalau asumsinya meleset ---
  skenario                        gelas/bln     vs BEP  hasil
  Sesuai rencana                        450       -762  RUGI
  Yang mencoba separuhnya               225       -987  RUGI
  Beli 2x sebulan, bukan 3x             300       -912  RUGI
  Keduanya meleset                      150      -1062  RUGI
  Lebih baik dari harapan               720       -492  RUGI

  Inilah gunanya rencana bisnis yang sesungguhnya: bukan
  dokumennya, melainkan MEMAKSA kamu memikirkan hal yang
  ingin kamu hindari.`,

  proyek: [
    {
      nama: 'UMKM susu sapi perah (proyek KWU kelompok)',
      isi: `Masalah usaha ini dipetakan dengan 4P. Produknya disukai, tetapi olahan kurang dikenal. Harganya Rp 12.000 per liter untuk susu dan Rp 10.000 per kemasan olahan, dan olahan dianggap mahal. Tempat penjualannya hanya di rumah, antar langsung, dan satu toko pemesan. Promosinya hanya dari mulut ke mulut dan status WhatsApp. Jawaban kelompok adalah website promosi di GitHub Pages dengan form pesan yang menghitung perkiraan total lalu membuka WhatsApp, ditambah peta lokasi. Business Model Canvas sembilan bloknya diperbarui setelah website ada, terutama di blok segmen pelanggan, saluran, dan aktivitas kunci.

Rencana bisnis individunya menyusun laba rugi **simulasi** 2027 dengan setiap asumsi diberi sumber, "wawancara" atau "asumsi". Penjualan Rp 220.320.000, biaya variabel Rp 116.958.000 (pakan saja Rp 72 juta), biaya tetap Rp 74.990.000 yang sudah memasukkan pengambilan pemilik Rp 6 juta per bulan sebagai gaji, dan biaya administrasi Rp 5.100.000, sehingga laba sebelum pajak Rp 23.272.000.

Dua kejujuran di dalamnya layak ditiru. Tahu susu dalam setahun hanya menghasilkan Rp 1.200.000, dikurangi bahan Rp 240.000 dan iklan Rp 900.000, sisanya sekitar Rp 60.000. Produk itu tetap dipertahankan karena bahannya kolostrum yang memang tidak bisa dijual, dan justru produk inilah yang membuat orang baru menghubungi usahanya. Lalu **neraca tidak disusun**, karena nilai tanah, kandang, sapi, dan peralatan belum pernah dihitung, dan keuangannya, kata pemiliknya, "mengalir saja" tanpa catatan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyusun proyeksi laba rugi tanpa proyeksi arus kas.',
      kenapa: 'Usaha bisa untung besar di atas kertas dan tetap berhenti karena tidak bisa membayar gaji, sebab pelanggan membayar belakangan sementara pemasok menuntut dibayar sekarang. Yang membunuh usaha adalah kehabisan kas, bukan kerugian.',
      benar: 'Buat proyeksi kas bulanan yang mencatat kapan uang benar-benar berpindah, dan periksa apakah kas terendahnya pernah menyentuh nol.'
    },
    {
      salah: 'Memasang harga serendah mungkin agar terasa aman.',
      kenapa: 'Biaya variabel tidak ikut turun ketika harga diturunkan, sehingga marjin kontribusi menyusut jauh lebih tajam daripada harganya. Titik impasnya melonjak, dan menaikkan harga di kemudian hari jauh lebih sulit daripada menurunkannya.',
      benar: 'Hitung marjin kontribusi dan titik impas untuk beberapa tingkat harga lebih dulu, dan tetapkan harga berdasarkan nilai yang kamu berikan, bukan sekadar biaya.'
    },
    {
      salah: 'Menghitung nilai pelanggan seumur hidup dari harga jual, bukan dari marjin.',
      kenapa: 'Harga jual masih memuat biaya variabel yang harus dikeluarkan untuk melayani pelanggan itu, sehingga memakainya membesar-besarkan nilai pelanggan beberapa kali lipat. Promosi yang sebenarnya rugi jadi terlihat menguntungkan.',
      benar: 'Pakai marjin kontribusi dikali frekuensi beli dikali lama bertahan, lalu bandingkan dengan biaya mendapatkan pelanggan.'
    },
    {
      salah: 'Menaruh biaya yang sebenarnya variabel ke dalam kelompok biaya tetap, atau sebaliknya.',
      kenapa: 'Seluruh perhitungan marjin kontribusi dan titik impas bergantung pada pembedaan itu, sehingga satu kesalahan penggolongan membuat semua angka berikutnya salah. Titik impas bisa terlihat setengah dari yang sebenarnya.',
      benar: 'Uji tiap pos dengan pertanyaan sederhana: kalau bulan ini tidak menjual apa pun, apakah biaya ini tetap keluar. Kalau ya, ia tetap.'
    },
    {
      salah: 'Menulis proyeksi penjualan berupa angka bulat tanpa dasar.',
      kenapa: 'Angka seperti lima ratus pelanggan per bulan tidak bisa diperiksa dan tidak bisa dibantah, sehingga ia tidak memberi informasi apa pun kepada pembaca maupun kepada penulisnya sendiri. Rencana yang tidak bisa salah juga tidak bisa memberi tahu apa-apa.',
      benar: 'Turunkan angkanya dari asumsi yang bisa dipersoalkan satu per satu, misalnya jumlah calon pengguna dikali porsi yang mencoba dikali frekuensi beli, dan sebutkan dari mana tiap angka berasal.'
    },
    {
      salah: 'Menghitung satu skenario saja pada rencana keuangan.',
      kenapa: 'Asumsi yang paling menentukan hampir selalu meleset, dan rencana satu skenario tidak memberi tahu seberapa besar kelonggaran yang kamu punya. Kamu tidak tahu apakah meleset dua puluh persen masih aman atau sudah mematikan.',
      benar: 'Hitung sedikitnya tiga skenario dan periksa asumsi mana yang kalau meleset paling cepat membuat rencananya gagal.'
    }
  ],

  analogi: `Bayangkan kamu **menyewa perahu untuk mengantar orang menyeberang sungai**.

**Biaya tetap** adalah sewa perahunya — kamu membayarnya **entah ada penumpang atau tidak**. Sepuluh penumpang atau nol, harganya sama.

**Biaya variabel** adalah bensin per penyeberangan. Tidak menyeberang, tidak ada bensin.

**Marjin kontribusi** adalah **ongkos dikurangi bensin** — yang tersisa dari tiap penyeberangan untuk **mencicil sewa perahu**.

Dan dari situ **titik impas** menjadi jelas: berapa kali harus menyeberang sampai sewa perahunya tertutup.

Kalau sewanya sejuta sebulan dan tiap penyeberangan menyisakan sepuluh ribu, kamu butuh **seratus penyeberangan**. Kalau sungainya cuma bisa dilewati **enam puluh kali sebulan**, kamu **sudah rugi sebelum berangkat** — dan itu ketahuan tanpa membasahi kaki.

Sekarang **kenapa menurunkan ongkos itu berbahaya**.

Misalkan ongkosnya lima belas ribu dan bensin lima ribu. Marjinmu sepuluh ribu.

Kamu turunkan ongkos jadi **sepuluh ribu** — turun sepertiga, terdengar wajar.

Tetapi bensinnya **tetap lima ribu**. Marjinmu kini **lima ribu** — turun **separuh**.

Dan titik impasmu **berlipat dua**: dari seratus penyeberangan jadi dua ratus.

Ongkos turun sepertiga, kerja **naik dua kali lipat**.

Sekarang bagian yang paling sering mematikan: **untung lawan kas**.

Bayangkan sebuah sekolah menyewamu untuk mengantar murid, dan berjanji **membayar akhir bulan**.

Setiap hari kamu menyeberang, mencatat pendapatan, dan angkanya bagus. Di buku catatanmu, kamu **untung besar**.

Tetapi **bensin dibayar hari itu juga**. Sewa perahu dibayar tanggal satu.

Dan sekolahnya semakin senang, jadi bulan depan mereka minta **dua kali lebih banyak** — yang berarti kamu harus membeli **dua kali lebih banyak bensin**, masih dengan uang sendiri.

Semakin **berhasil** kamu, semakin **besar** uang yang harus kamu talangi.

Sampai suatu pagi, pemilik perahu datang menagih, dan kamu **tidak punya uang** — meski catatanmu menunjukkan keuntungan puluhan juta.

**Perahunya diambil.** Bukan karena kamu rugi, melainkan karena **kamu tidak bisa membayar hari itu**.`,

  latihan: [
    'Jelaskan perbedaan pemasaran dan penjualan, dan jelaskan kenapa urutannya penting.',
    'Sebutkan empat unsur bauran pemasaran beserta pertanyaan yang dijawab masing-masing.',
    'Jelaskan tiga dasar penentuan harga beserta kelemahan masing-masing.',
    'Golongkan pos berikut sebagai biaya tetap atau variabel: sewa kios, kemasan, gaji pegawai tetap, ongkos kirim, langganan peladen, komisi penjualan.',
    'Hitung marjin kontribusi dan titik impas untuk usaha dengan biaya tetap 6 juta per bulan, harga jual 25 ribu, dan biaya variabel 9 ribu per unit.',
    'Untuk usaha pada soal sebelumnya, hitung ulang titik impasnya kalau harga diturunkan menjadi 18 ribu, lalu jelaskan kenapa marjinnya turun lebih tajam daripada harganya.',
    'Jelaskan perbedaan untung dan kas, dan jelaskan kenapa usaha yang tumbuh pesat justru lebih rawan kehabisan kas.',
    'Sebutkan lima cara memperbaiki keadaan kas, dan jelaskan kenapa tidak satu pun berkaitan dengan menaikkan keuntungan.',
    'Hitung biaya mendapatkan pelanggan untuk promosi berbiaya 4 juta yang mendatangkan 80 pelanggan, lalu tentukan apakah sepadan bila tiap pelanggan membeli 2 kali sebulan selama 5 bulan dengan marjin 12 ribu.',
    'Tulis ulang proyeksi "kami memperkirakan 800 pelanggan per bulan" menjadi bentuk yang asumsinya bisa dibantah satu per satu.'
  ],
  kunci: [
    {
      petunjuk: 'Mana yang dimulai dari barangnya, dan mana yang dimulai dari orangnya?',
      jawab: `- **Penjualan** membujuk orang membeli apa yang **sudah** kamu buat.
- **Pemasaran** mencari tahu apa yang ingin dibeli orang, lalu menyediakannya.

**Kenapa urutannya penting:** kalau pemasaran dikerjakan lebih dulu, barang yang dibuat memang dicari orang, dan penjualannya tinggal memberi tahu. Kalau dibalik, kamu punya 200 kaus dengan desain yang kamu sukai, dan tugas penjualannya membujuk 200 orang yang tidak mencarinya.

Tanda bahwa urutannya terbalik: rapatnya terus membahas diskon dan iklan, dan tidak ada yang pernah bertanya kepada calon pembeli.`
    },
    {
      petunjuk: 'Empat P: apa, berapa, di mana, bagaimana orang tahu.',
      jawab: `| Unsur | Pertanyaannya | Contoh, katering kos |
|---|---|---|
| **Product** | apa yang ditawarkan, dan masalah apa yang diselesaikan? | makan malam yang diantar pukul 18.30, untuk yang malas keluar |
| **Price** | berapa, dan atas dasar apa? | Rp15.000, sama dengan makan di luar tanpa ongkos |
| **Place** | di mana orang mendapatkannya? | pesan lewat WhatsApp, diantar ke pagar kos |
| **Promotion** | bagaimana orang tahu ini ada? | brosur di papan pengumuman kos, dan satu porsi gratis untuk ketua kos |

**Keempatnya harus cocok satu sama lain.** Harga murah dengan kemasan mewah membuat marjinnya habis. Produk untuk orang tua yang hanya dipromosikan di TikTok tidak sampai ke pembelinya.`
    },
    {
      petunjuk: 'Biaya, pesaing, nilai. Apa yang diabaikan masing-masing?',
      jawab: `| Dasar | Caranya | Kelemahannya |
|---|---|---|
| **Biaya** | biaya ditambah marjin | mengabaikan berapa yang sebenarnya mau dibayar orang. Bisa terlalu murah, dan bisa juga tidak laku |
| **Pesaing** | mengikuti harga pasar | menjebak ke perang harga. Lagi pula biaya pesaing mungkin lebih rendah daripada biayamu |
| **Nilai** | sebesar nilai masalah yang diselesaikan | paling sulit diketahui, dan harus bisa dijelaskan |

**Contoh bedanya:** membuat situs sederhana butuh 10 jam. Menurut biaya, harganya Rp500 ribu. Kalau situs itu menghemat Rp400 ribu per bulan bagi pemiliknya, menurut nilai harganya bisa Rp2 juta, dan pembelinya tetap untung dalam lima bulan.

Dalam praktik ketiganya dipakai bersama. Biaya menentukan **batas bawah**, nilai menentukan **batas atas**, dan harga pesaing menunjukkan apa yang dianggap wajar.`
    },
    {
      petunjuk: 'Kalau bulan depan tidak ada satu pun penjualan, mana yang tetap harus dibayar?',
      jawab: `| Pos | Golongan | Alasannya |
|---|---|---|
| Sewa kios | tetap | dibayar walaupun tidak ada yang laku |
| Kemasan | variabel | satu untuk setiap barang |
| Gaji pegawai tetap | tetap | sama setiap bulan |
| Ongkos kirim | variabel | mengikuti jumlah pesanan |
| Langganan peladen | tetap | sama setiap bulan, selama paketnya tidak berubah |
| Komisi penjualan | variabel | hanya dibayar kalau ada penjualan |

**Yang bisa menipu:** "tetap" hanya berlaku dalam rentang tertentu. Kalau pesanannya naik sepuluh kali lipat, kiosnya terlalu kecil dan peladennya perlu paket lebih besar. Biaya seperti itu naik **bertingkat**.

Upah lembur pegawai tetap termasuk variabel, walaupun orangnya sama.`
    },
    {
      petunjuk: 'Marjin = harga − biaya variabel. Titik impas = biaya tetap ÷ marjin.',
      jawab: `**Marjin kontribusi** = 25.000 − 9.000 = **Rp16.000** per unit

**Titik impas** = 6.000.000 / 16.000 = **375 unit** per bulan

Kalau buka 25 hari sebulan, itu **15 unit per hari**. Angka per hari lebih mudah dinilai: apakah 15 orang akan lewat dan membeli?

Omzet di titik impas = 375 × 25.000 = Rp9.375.000. Omzet di bawah angka itu berarti rugi, walaupun setiap barangnya dijual dengan untung.`
    },
    {
      petunjuk: 'Biaya variabelnya tetap Rp9.000. Berapa yang tersisa dari Rp18.000?',
      bahasa: 'python',
      kode: `from math import ceil
TETAP, VAR = 6_000_000, 9_000
awal = None
for harga in (25_000, 21_500, 18_000, 12_000):
    m = harga - VAR
    awal = awal or (harga, m)
    print(f"harga {harga:>6}: marjin {m:>6}, impas {ceil(TETAP / m):>5} unit   harga {harga / awal[0] - 1:+.0%}, marjin {m / awal[1] - 1:+.0%}")`,
      keluaran: `harga  25000: marjin  16000, impas   375 unit   harga +0%, marjin +0%
harga  21500: marjin  12500, impas   480 unit   harga -14%, marjin -22%
harga  18000: marjin   9000, impas   667 unit   harga -28%, marjin -44%
harga  12000: marjin   3000, impas  2000 unit   harga -52%, marjin -81%`,
      catatan: `Titik impasnya menjadi **667 unit**, dari 375. Penjualannya harus naik 78% hanya untuk kembali tidak rugi.

**Kenapa marjinnya turun lebih tajam:** potongan Rp7.000 itu **seluruhnya** diambil dari marjin. Biaya variabel Rp9.000 tidak ikut turun. Tujuh ribu adalah 28% dari harga, tetapi 44% dari marjin.

Makin tipis marjinnya, makin berbahaya diskonnya. Usaha dengan marjin 20% yang memberi diskon 20% menjual tanpa sisa sama sekali.`
    },
    {
      petunjuk: 'Kapan untung dicatat, dan kapan uangnya datang? Siapa yang harus dibayar lebih dulu?',
      jawab: `- **Untung**: pendapatan dikurangi biaya, dicatat saat transaksinya terjadi.
- **Kas**: uang yang benar-benar ada sekarang.

**Kenapa usaha yang tumbuh pesat lebih rawan:** pertumbuhan berarti membeli bahan untuk pesanan **bulan depan** dengan uang dari penjualan **bulan lalu**, yang jumlahnya lebih kecil dan mungkin belum dibayar.`,
      bahasa: 'python',
      kode: `kas, pesanan = 5_000_000, 20
print("bulan pesanan   untung  kas akhir")
masuk = 0
for bulan in range(1, 6):
    keluar = pesanan * 200_000                  # bahan dibayar di muka
    kas += masuk - keluar                       # pembayaran datang sebulan kemudian
    print(f"{bulan:>5}{pesanan:>8}{pesanan * 100_000:>9}{kas:>11}{'  <- tidak bisa membeli bahan' if kas < 0 else ''}")
    masuk, pesanan = pesanan * 300_000, pesanan * 2`,
      keluaran: `bulan pesanan   untung  kas akhir
    1      20  2000000    1000000
    2      40  4000000   -1000000  <- tidak bisa membeli bahan
    3      80  8000000   -5000000  <- tidak bisa membeli bahan
    4     160 16000000  -13000000  <- tidak bisa membeli bahan
    5     320 32000000  -29000000  <- tidak bisa membeli bahan`,
      catatan: 'Setiap bulan **untung**, dan untungnya berlipat ganda. Kasnya tetap habis, karena yang dibayar di muka juga berlipat ganda.'
    },
    {
      petunjuk: 'Percepat uang masuk, perlambat uang keluar. Tidak ada yang menyentuh harga jualnya.',
      jawab: `1. **Minta uang muka**, misalnya 50% saat memesan
2. **Tagih lebih cepat**: kirim tagihan di hari barang selesai, bukan di akhir bulan
3. **Minta tempo ke pemasok**: bayar 30 hari setelah barang diterima
4. **Kurangi stok**: beli sesuai pesanan
5. **Sewa, jangan beli** alat yang mahal

**Kenapa tidak ada yang menaikkan keuntungan:** masalahnya bukan jumlah uangnya, melainkan **waktunya**. Kelima cara itu memindahkan uang masuk lebih awal atau uang keluar lebih lambat.

Beberapa malah **mengurangi** keuntungan: sewa lebih mahal dalam jangka panjang, dan membeli sedikit-sedikit tidak mendapat potongan harga. Itu harga yang wajar untuk tetap hidup.`
    },
    {
      petunjuk: 'Biaya per pelanggan = biaya promosi ÷ pelanggan baru. Bandingkan dengan marjin seumur hubungannya.',
      jawab: `- **Biaya mendapatkan satu pelanggan** = 4.000.000 / 80 = **Rp50.000**
- **Nilai satu pelanggan** = 2 kali × 5 bulan × Rp12.000 = **Rp120.000**

Nilainya 2,4 kali biayanya, dan setiap pelanggan menyisakan **Rp70.000**. Jadi sepadan.

**Dua hal yang tetap harus dilihat:**

- **Kapan kembali modalnya?** Per bulan setiap pelanggan memberi Rp24.000, sehingga Rp50.000 baru tertutup di bulan ketiga. Selama itu Rp4 juta harus ditalangi.
- **Seberapa yakin dengan 5 bulan?** Kalau ternyata rata-rata hanya 2 bulan, nilainya Rp48.000 dan promosinya **rugi**.

Pegangan yang sering dipakai adalah nilai pelanggan setidaknya tiga kali biayanya, supaya ada ruang untuk salah tebak.`
    },
    {
      petunjuk: 'Pecah 800 menjadi beberapa angka yang dikalikan. Setiap angka harus punya sumber.',
      jawab: `"Dalam radius 1 km ada sekitar **2.500** kamar kos (dihitung dari peta dan ditanyakan ke 12 pemilik kos). Dari 50 penghuni yang kami tanya, **16 orang** (32%) mencuci di luar minimal sekali sepekan. Kami menargetkan **seperempatnya** beralih dalam enam bulan, karena waktu selesai kami sehari lebih cepat. Jadi 2.500 × 32% × 25% = **200 pelanggan**, yang masing-masing datang 4 kali sebulan, atau **800 kedatangan** per bulan."

**Yang sekarang bisa dibantah:**

| Asumsi | Cara membantahnya |
|---|---|
| 2.500 kamar | hitung ulang |
| 32% mencuci di luar | tanya 50 orang lain |
| 25% beralih | **paling lemah**: belum ada buktinya. Buka uji coba dua pekan |
| 4 kali sebulan | lihat catatan pelanggan pertama |

Ada satu hal lagi yang terungkap: "800 pelanggan" ternyata 200 orang yang datang 4 kali. Itu dua usaha yang sangat berbeda.`
    }
  ]
});


TOPICS.push({
  id: 'kwu-kepemimpinan-etika',
  judul: 'Kepemimpinan & Etika Bisnis',
  kategori: 'kwu',
  tag: ['kepemimpinan', 'delegasi', 'gaya kepemimpinan', 'etika bisnis', 'kepercayaan', 'konflik'],
  ringkas: 'Mendelegasikan memang lebih lambat — sampai tugas keempat. Kebanyakan orang menyerah di tugas ketiga.',

  fungsi: `**Bekerja lewat orang lain, dan menjaga kepercayaan yang membuat mereka mau.**

Terpakai di:

- **Tugas kelompok** — sekarang juga, bukan nanti
- **Menjalankan usaha** yang sudah lebih dari satu orang
- **Kerja di perusahaan** — memimpin tanpa jabatan tetap memimpin
- **Keputusan sulit** yang aturannya tidak jelas

Yang paling sering membuat orang tidak pernah lepas dari mengerjakan sendiri: **mendelegasikan memang lebih lambat di awal.**

Titik impasnya datang belakangan, dan kebanyakan orang menyerah tepat sebelum itu. Kesimpulan *"lebih cepat saya kerjakan sendiri"* **benar untuk hari itu** dan **salah untuk tahun itu**.

Dan untuk etika, satu hitungan yang bertahan bahkan saat alasan moral terasa jauh: **keuntungan curang bersifat sekali, kerugiannya berulang.**`,

  feynman: {
    inti: `**Kepemimpinan** dalam usaha kecil sering dimulai dari satu pertanyaan yang tidak nyaman: pekerjaan mana yang hanya bisa kukerjakan sendiri, dan mana yang sebenarnya bisa kuajarkan? Mengajari orang lain memang lebih lambat daripada mengerjakan sendiri, untuk tugas pertama, kedua, dan ketiga. Setelah itu, waktumu bebas untuk hal yang benar-benar hanya bisa kamu kerjakan. Usaha yang semua resepnya hanya ada di kepala satu orang akan berhenti bersamanya.

**Etika bisnis** paling mudah dipahami dengan satu pertanyaan: kalau aku yang membeli, apa yang ingin kuketahui? Berapa isinya, apa bahannya, kapan kedaluwarsanya, dan apakah janji di iklannya benar.

Pelanggan lama membeli karena **percaya pada orangnya**. Pelanggan baru tidak punya kepercayaan itu, dan yang menjadi jaminan bagi mereka hanyalah label, izin, dan kejujuran promosi.`,
    istilah: [
      { awam: 'mengajari supaya bisa dikerjakan orang lain', teknis: 'delegasi' },
      { awam: 'resep yang hanya ada di satu kepala', teknis: 'ketergantungan pada pemilik (key person risk)' },
      { awam: 'kalau aku yang membeli', teknis: 'etika sebagai melayani sesama' },
      { awam: 'ucapan sama dengan tindakan', teknis: 'walk the talk' },
      { awam: 'hak tahu isi, bahan, kedaluwarsa', teknis: 'hak konsumen atas informasi' },
      { awam: 'janji yang belum terbukti', teknis: 'klaim kesehatan berlebihan' },
      { awam: 'semua pihak yang ikut menanggung', teknis: 'pemangku kepentingan' }
    ],
    uji: [
      'Kenapa delegasi terasa rugi di awal tetapi menguntungkan setelah beberapa kali?',
      'Kenapa label dan izin lebih penting bagi pembeli baru daripada pembeli lama?',
      'Beri contoh pihak yang dirugikan oleh sebuah usaha walaupun pembelinya puas.'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa memilih gaya memimpin yang tepat per orang, melewati titik impas delegasi, dan punya alat uji untuk keputusan sulit.`,
    alat: [
      'Kertas',
      'Satu tim nyata — tugas kelompok pun cukup'
    ],
    langkah: [
      { judul: 'Nilai tiap anggota pada dua sumbu',
        isi: `Untuk tiap orang di timmu, nilai dua hal terpisah: seberapa **mampu**, dan seberapa **mau**.

Keduanya berbeda dan sering tertukar. Orang yang mampu tapi tidak mau butuh perlakuan yang sama sekali berbeda dari yang mau tapi belum mampu.` },
      { judul: 'Pilih gaya per orang, bukan per tim',
        isi: `- baru dan bersemangat → **mengarahkan**
- sudah mencoba dan mulai patah → **melatih**
- mampu tapi ragu → **mendukung**
- mampu dan percaya diri → **mendelegasikan**

Memakai satu gaya untuk semua orang pasti salah di sebagian besar kasus.` },
      { judul: 'Hitung titik impas delegasi sebelum memulai',
        isi: `Perkirakan tiga angka: berapa jam kalau dikerjakan sendiri, berapa jam mengajari, berapa jam memeriksa tiap kali.

- impas = jam mengajari dibagi (jam sendiri dikurangi jam memeriksa)

Tulis angkanya. Kamu akan membutuhkannya di langkah berikutnya.` },
      { judul: 'Berkomitmen melewati titik impasnya',
        isi: `Sebelum mendelegasikan, putuskan: **saya akan melewati sekian tugas sebelum menilai ulang.**

Tanpa komitmen itu, kamu akan menyerah di tugas ketiga — dan kesimpulanmu akan terasa masuk akal, karena memang benar untuk hari itu.` },
      { judul: 'Latih menangani satu konflik yang dipendam',
        isi: `Cari satu perbedaan pendapat yang selama ini dihindari di timmu.

Bahas dengan tiga langkah: pisahkan **orangnya** dari **masalahnya**, cari **kepentingan** di balik posisi masing-masing, lalu sepakati **kriteria** sebelum membahas jawabannya.` },
      { judul: 'Hitung nilai pelanggan berulang',
        isi: `Untuk satu usaha nyata, hitung: marjin per pembelian, dikali frekuensi, dikali lama bertahan, dikali satu ditambah jumlah rujukan.

Bandingkan dengan keuntungan sekali dari berlaku curang. Selisihnya biasanya berlipat-lipat.` },
      { judul: 'Pakai empat pertanyaan pada keputusan nyata',
        isi: `- **Legal** — melanggar hukum atau aturan?
- **Terbuka** — sanggup dijelaskan di depan umum?
- **Bertukar** — kalau saya di posisi mereka, saya terima?
- **Berulang** — kalau semua melakukannya, masih jalan?

Yang **kedua** paling cepat menjawab. Keputusan yang harus disembunyikan sudah menjawab dirinya sendiri.` },
      { judul: 'Periksa empat persoalan khas bidangmu',
        isi: `Untuk proyek yang sedang kamu kerjakan, periksa:

- **data pengguna** — apa yang dikumpulkan, berapa lama disimpan
- **lisensi** pustaka yang dipakai
- **lubang keamanan** yang kamu tahu dan belum dilaporkan
- **estimasi** yang kamu sanggupi padahal tahu mustahil

Yang terakhir paling sering terjadi dan paling jarang disebut sebagai persoalan etika.` }
    ],
    cek: [
      'Kamu punya penilaian mampu dan mau untuk tiap anggota, beserta gayanya',
      'Kamu tahu titik impas delegasimu dan sudah berkomitmen melewatinya',
      'Kamu sudah memeriksa keempat persoalan etika khas bidangmu pada proyek berjalan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa curang selalu kalah dalam hitungan',

  konsep: `
Wirausaha yang berhasil hampir selalu berhenti sebagai pekerja tunggal pada suatu titik. Sejak titik itu, yang menentukan bukan lagi seberapa baik ia bekerja, melainkan **seberapa baik orang lain bekerja karenanya**.

**Memimpin bukan mengelola**

| Hal | Manajer | Pemimpin |
|---|---|---|
| Sumber kewenangan | jabatan | kepercayaan |
| Pertanyaan pokok | bagaimana | kenapa & ke mana |
| Cara menggerakkan | menugaskan | meyakinkan |
| Ukuran berhasil | rencana jalan | orang mau ikut |

Keduanya dibutuhkan, dan **bukan orang yang berbeda**. Yang membedakan: kewenangan jabatan bisa diberikan lewat satu surat keputusan; kepercayaan tidak bisa.

**Gaya yang cocok bergantung keadaan**

Tidak ada satu gaya yang benar untuk semua orang dan semua saat. Yang menentukan dua hal: seberapa **mampu** anggotanya, dan seberapa **mau**.

- **baru, semangat tinggi** → **mengarahkan** — beri tahu apa dan bagaimana
- **sudah mencoba, mulai patah** → **melatih** — arahkan sekaligus dorong semangatnya
- **mampu tetapi ragu** → **mendukung** — dampingi, jangan diambil alih
- **mampu dan percaya diri** → **mendelegasikan** — serahkan, lalu menyingkir

Memakai satu gaya untuk semua orang **pasti salah** di sebagian besar kasus. Mendelegasikan ke orang baru membuatnya tenggelam; mengarahkan orang yang sudah mahir membuatnya tersinggung dan pergi.

**Mendelegasikan terasa merugikan di awal**

Ini yang membuat banyak orang tidak pernah lepas dari mengerjakan sendiri.

Mengajari orang butuh waktu di depan. Untuk beberapa tugas pertama, mendelegasikan **memang lebih lambat** daripada mengerjakan sendiri. Titik impasnya datang belakangan.

Dan di situlah kebanyakan orang menyerah — **tepat sebelum keuntungannya mulai**. Mereka menyimpulkan *"lebih cepat saya kerjakan sendiri"*, dan kesimpulan itu **benar untuk hari itu** serta **salah untuk tahun itu**.

**Menangani konflik**

Konflik dalam tim tidak selalu buruk; yang buruk adalah konflik yang **dipendam**. Beberapa hal yang membantu:

- pisahkan **orangnya** dari **masalahnya**
- cari **kepentingan** di balik posisi, bukan menawar posisinya
- sepakati **kriteria** yang bisa diperiksa sebelum membahas jawabannya

**Etika bisnis bukan sekadar soal moral**

Etika sering diajarkan sebagai kewajiban, dan itu benar. Tetapi bagi wirausaha ada alasan kedua yang lebih dingin dan sama kuatnya: **hitungannya tidak pernah menguntungkan.**

Keuntungan dari berlaku curang bersifat **sekali**. Kerugiannya bersifat **berulang** — pelanggan yang tidak kembali, rujukan yang tidak terjadi, dan kabar buruk yang menyebar lebih cepat daripada kabar baik.

**Empat pertanyaan sebelum memutuskan**

- **Legal** — apakah ini melanggar hukum atau aturan?
- **Terbuka** — sanggupkah saya menjelaskannya di depan umum?
- **Bertukar** — kalau saya di posisi mereka, saya terima?
- **Berulang** — kalau semua orang melakukannya, masih jalan?

Pertanyaan **kedua** paling tajam dan paling cepat. Keputusan yang harus disembunyikan hampir selalu sudah menjawab dirinya sendiri, jauh sebelum aturannya sempat diperiksa.

**Yang khusus untuk bidangmu**

Sebagai orang Informatika, ada beberapa hal yang akan kamu hadapi lebih cepat daripada yang lain:

- **data pengguna** — apa yang boleh dikumpulkan, berapa lama disimpan, siapa boleh melihat
- **lisensi** — memakai pustaka tanpa mematuhi lisensinya adalah pelanggaran, bukan kelalaian teknis
- **keamanan** — mengetahui ada lubang dan diam adalah keputusan, bukan penundaan
- **estimasi** — menyanggupi jadwal yang kamu tahu mustahil adalah bentuk ketidakjujuran yang paling lazim di bidang ini

Yang terakhir itu paling sering terjadi dan paling jarang disebut sebagai persoalan etika.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# NILAI SATU PELANGGAN: SEKALI vs BERULANG\n#\n# Marjin per pembelian  : Rp 20.000\n# Beli 12x setahun, bertahan 3 tahun, merujuk 2 orang\n#\n# curang sekali          : Rp    50.000\n# jujur (pelanggan saja) : Rp   720.000\n# jujur + rujukannya     : Rp 2.160.000\n#\n# Curang menghasilkan 2% dari yang didapat dengan jujur.\n#\n# Dan itu belum menghitung kabar buruknya. Cerita baik\n# dan cerita buruk sama-sama BERLIPAT, tetapi yang\n# buruk berlipat lebih cepat.',
      penjelasan: `
Etika biasanya dibela dengan alasan moral, dan alasan itu sah. Tetapi ada alasan kedua yang lebih dingin, dan justru alasan kedua ini yang bertahan ketika seseorang sedang tergoda: **hitungannya tidak pernah menguntungkan.**

Sebabnya terletak pada satu perbedaan yang mudah dilewatkan: **keuntungan curang bersifat sekali, kerugiannya bersifat berulang.**

Ambil satu pelanggan. Ia membeli dua belas kali setahun dengan marjin dua puluh ribu, dan bertahan tiga tahun. Nilainya **tujuh ratus dua puluh ribu**.

Ia juga merujuk dua orang, dan mereka berperilaku serupa. Nilai sesungguhnya menjadi **dua juta seratus enam puluh ribu**.

Sekarang bandingkan dengan mengambil seluruh uangnya sekali lalu tidak mengirim barangnya: **lima puluh ribu**.

Dua persen. Dan itu belum menghitung apa pun yang terjadi setelahnya.

Sekarang bagian yang membuatnya jauh lebih buruk lagi.

Cerita menyebar secara **berlipat**, bukan bertambah. Satu orang bercerita ke beberapa orang, dan tiap orang itu bercerita lagi. Baik maupun buruk, keduanya berlipat.

Tetapi keduanya berlipat dengan **laju yang berbeda**. Orang jauh lebih terdorong menceritakan pengalaman buruk daripada pengalaman biasa-biasa saja yang berjalan sesuai harapan. Layanan yang baik dianggap **seharusnya**; layanan yang buruk adalah **cerita**.

Setelah beberapa putaran, selisihnya bukan sedikit — ia berlipat ganda berkali-kali.

Dan sekarang persoalan yang lebih dalam, yang tidak muncul dari perhitungan mana pun.

Andai kamu memilih curang. Sekarang kamu harus **mengingat** kepada siapa kamu berkata apa. Kamu harus menghindari mempertemukan dua pelanggan yang menerima janji berbeda. Kamu harus menyaring apa yang boleh dibicarakan karyawanmu di luar.

Semua itu **memakan perhatian** — sumber daya yang paling langka bagi wirausaha, dan yang seharusnya dipakai untuk membangun.

Kejujuran punya keuntungan yang jarang disebut: ia **tidak menuntut ingatan**. Kamu bisa mengatakan hal yang sama ke semua orang tanpa memeriksa apa pun lebih dulu.

Terakhir, satu keberatan yang jujur perlu diakui.

Semua hitungan di atas mengandaikan pelanggan yang **berulang** dan komunitas yang **saling bicara**. Ada usaha yang tidak begitu — pedagang di jalur wisata yang pembelinya lewat sekali seumur hidup, misalnya. Di situ hitungan sempitnya bisa saja mendukung yang sebaliknya.

Dan justru di situlah alasan moral menjadi penting, karena ia **tidak bergantung pada hitungannya**. Yang menarik: usaha yang membuat pilihan itu hampir selalu tetap kecil dan tetap di tempatnya — karena ia tidak pernah punya pelanggan yang kembali untuk membuatnya tumbuh.
`
    }
  ],

  kode: { python: String.raw`# ============================================
# Kepemimpinan & etika bisnis
# ============================================

# --------------------------------------------
# 1. Memimpin bukan mengelola
# --------------------------------------------
print("--- manajer dan pemimpin ---")
BEDA = [
    ("Sumber kewenangan", "jabatan",        "kepercayaan"),
    ("Pertanyaan pokok",  "bagaimana",      "kenapa & ke mana"),
    ("Cara menggerakkan", "menugaskan",     "meyakinkan"),
    ("Ukuran berhasil",   "rencana jalan",  "orang mau ikut"),
]
print("  " + "hal".ljust(20) + "manajer".ljust(16) + "pemimpin")
for hal, m, p in BEDA:
    print("  " + hal.ljust(20) + m.ljust(16) + p)
print("")
print("  Keduanya dibutuhkan, dan bukan orang yang berbeda.")
print("  Yang membedakan: kewenangan jabatan bisa diberikan")
print("  dalam satu surat keputusan; kepercayaan tidak.")

# --------------------------------------------
# 2. Gaya memimpin bergantung keadaan
# --------------------------------------------
print("")
print("--- gaya yang cocok bergantung pada anggotanya ---")
ANGGOTA = [
    ("baru, semangat tinggi",   "rendah", "tinggi", "mengarahkan"),
    ("sudah coba, mulai patah", "sedang", "rendah", "melatih"),
    ("mampu, ragu-ragu",        "tinggi", "sedang", "mendukung"),
    ("mampu & percaya diri",    "tinggi", "tinggi", "mendelegasikan"),
]
print("  " + "keadaan anggota".ljust(26) + "mampu".ljust(8)
      + "mau".ljust(8) + "gaya")
for keadaan, mampu, mau, gaya in ANGGOTA:
    print("  " + keadaan.ljust(26) + mampu.ljust(8) + mau.ljust(8) + gaya)
print("")
print("  Memakai satu gaya untuk semua orang pasti salah di")
print("  sebagian besar kasus. Mendelegasikan ke orang baru")
print("  membuatnya tenggelam; mengarahkan orang mahir")
print("  membuatnya tersinggung dan pergi.")

# --------------------------------------------
# 3. Kenapa mendelegasikan terasa merugikan di awal
# --------------------------------------------
print("")
print("--- mengerjakan sendiri vs mendelegasikan ---")
sendiri_per_tugas = 2.0        # jam
ajar = 6.0                     # jam sekali di depan
periksa = 0.5                  # jam per tugas setelah diajari

print("  " + "tugas ke-".rjust(10) + "sendiri".rjust(11)
      + "delegasi".rjust(11) + "selisih".rjust(10))
total_s = 0.0
total_d = ajar
impas = None
for n in range(1, 21):
    total_s += sendiri_per_tugas
    total_d += periksa
    if impas is None and total_d <= total_s:
        impas = n
    if n in (1, 2, 4, 6, 8, 12, 20):
        print("  " + str(n).rjust(10) + ("%.1f j" % total_s).rjust(11)
              + ("%.1f j" % total_d).rjust(11)
              + ("%+.1f j" % (total_s - total_d)).rjust(10))
print("")
print("  Impas di tugas ke-" + str(impas) + ". Sebelum titik itu,")
print("  mendelegasikan memang LEBIH LAMBAT, dan di situlah")
print("  kebanyakan orang menyerah lalu kembali mengerjakan")
print("  sendiri -- tepat sebelum keuntungannya mulai.")
print("  Setelah 20 tugas, selisihnya "
      + ("%.0f jam" % (total_s - total_d)) + ".")

# --------------------------------------------
# 4. Etika bisnis: sekali untung, lalu berhenti
# --------------------------------------------
print("")
print("--- curang sekali, lalu apa? ---")
harga = 50_000
marjin = 20_000
beli_per_tahun = 12
tahun_bertahan = 3
rujukan = 2

nilai_jujur = marjin * beli_per_tahun * tahun_bertahan
nilai_dengan_rujukan = nilai_jujur * (1 + rujukan)
untung_curang = harga            # ambil seluruh uangnya, tidak kirim

print("  satu pelanggan, marjin Rp "
      + f"{marjin:,}".replace(",", ".") + " per pembelian")
print("  beli " + str(beli_per_tahun) + "x setahun, bertahan "
      + str(tahun_bertahan) + " tahun, merujuk "
      + str(rujukan) + " orang")
print("")
print("  " + "pilihan".ljust(24) + "hasil".rjust(16))
print("  " + "curang sekali".ljust(24)
      + ("Rp " + f"{untung_curang:,}".replace(",", ".")).rjust(16))
print("  " + "jujur (pelanggan saja)".ljust(24)
      + ("Rp " + f"{nilai_jujur:,}".replace(",", ".")).rjust(16))
print("  " + "jujur + rujukannya".ljust(24)
      + ("Rp " + f"{nilai_dengan_rujukan:,}".replace(",", ".")).rjust(16))
print("")
print("  Curang menghasilkan "
      + ("%.0f%%" % (untung_curang / nilai_dengan_rujukan * 100))
      + " dari yang didapat dengan jujur.")
print("  Dan itu belum menghitung kabar buruk yang menyebar.")

# --------------------------------------------
# 5. Kabar buruk menyebar lebih cepat
# --------------------------------------------
print("")
print("--- satu pelanggan kecewa memberi tahu berapa orang ---")
print("  " + "putaran".rjust(8) + "cerita baik".rjust(14)
      + "cerita buruk".rjust(15))
baik, buruk = 1, 1
for putaran in range(1, 6):
    baik *= 2          # cerita baik: tiap orang cerita ke 2
    buruk *= 5         # cerita buruk: tiap orang cerita ke 5
    print("  " + str(putaran).rjust(8) + str(baik).rjust(14)
          + str(buruk).rjust(15))
print("")
print("  Angka 2 dan 5 itu andaian, bukan hasil pengukuran.")
print("  Yang nyata perbandingannya: keduanya sama-sama")
print("  BERLIPAT, dan yang buruk berlipat lebih cepat.")
print("  Karena itu satu keputusan curang tidak berhenti")
print("  pada satu pelanggan.")

# --------------------------------------------
# 6. Uji sederhana sebelum memutuskan
# --------------------------------------------
print("")
print("--- empat pertanyaan sebelum memutuskan ---")
UJI = [
    ("Legal",       "apakah ini melanggar hukum atau aturan?"),
    ("Terbuka",     "sanggupkah saya menjelaskannya di depan umum?"),
    ("Bertukar",    "kalau saya di posisi mereka, saya terima?"),
    ("Berulang",    "kalau semua orang melakukannya, masih jalan?"),
]
for nama, tanya in UJI:
    print("  " + nama.ljust(11) + tanya)
print("")
print("  Pertanyaan kedua paling tajam. Keputusan yang harus")
print("  disembunyikan hampir selalu sudah menjawab dirinya")
print("  sendiri, jauh sebelum aturannya diperiksa.")` },
  output: `--- manajer dan pemimpin ---
  hal                 manajer         pemimpin
  Sumber kewenangan   jabatan         kepercayaan
  Pertanyaan pokok    bagaimana       kenapa & ke mana
  Cara menggerakkan   menugaskan      meyakinkan
  Ukuran berhasil     rencana jalan   orang mau ikut

  Keduanya dibutuhkan, dan bukan orang yang berbeda.
  Yang membedakan: kewenangan jabatan bisa diberikan
  dalam satu surat keputusan; kepercayaan tidak.

--- gaya yang cocok bergantung pada anggotanya ---
  keadaan anggota           mampu   mau     gaya
  baru, semangat tinggi     rendah  tinggi  mengarahkan
  sudah coba, mulai patah   sedang  rendah  melatih
  mampu, ragu-ragu          tinggi  sedang  mendukung
  mampu & percaya diri      tinggi  tinggi  mendelegasikan

  Memakai satu gaya untuk semua orang pasti salah di
  sebagian besar kasus. Mendelegasikan ke orang baru
  membuatnya tenggelam; mengarahkan orang mahir
  membuatnya tersinggung dan pergi.

--- mengerjakan sendiri vs mendelegasikan ---
   tugas ke-    sendiri   delegasi   selisih
           1      2.0 j      6.5 j    -4.5 j
           2      4.0 j      7.0 j    -3.0 j
           4      8.0 j      8.0 j    +0.0 j
           6     12.0 j      9.0 j    +3.0 j
           8     16.0 j     10.0 j    +6.0 j
          12     24.0 j     12.0 j   +12.0 j
          20     40.0 j     16.0 j   +24.0 j

  Impas di tugas ke-4. Sebelum titik itu,
  mendelegasikan memang LEBIH LAMBAT, dan di situlah
  kebanyakan orang menyerah lalu kembali mengerjakan
  sendiri -- tepat sebelum keuntungannya mulai.
  Setelah 20 tugas, selisihnya 24 jam.

--- curang sekali, lalu apa? ---
  satu pelanggan, marjin Rp 20.000 per pembelian
  beli 12x setahun, bertahan 3 tahun, merujuk 2 orang

  pilihan                            hasil
  curang sekali                  Rp 50.000
  jujur (pelanggan saja)        Rp 720.000
  jujur + rujukannya          Rp 2.160.000

  Curang menghasilkan 2% dari yang didapat dengan jujur.
  Dan itu belum menghitung kabar buruk yang menyebar.

--- satu pelanggan kecewa memberi tahu berapa orang ---
   putaran   cerita baik   cerita buruk
         1             2              5
         2             4             25
         3             8            125
         4            16            625
         5            32           3125

  Angka 2 dan 5 itu andaian, bukan hasil pengukuran.
  Yang nyata perbandingannya: keduanya sama-sama
  BERLIPAT, dan yang buruk berlipat lebih cepat.
  Karena itu satu keputusan curang tidak berhenti
  pada satu pelanggan.

--- empat pertanyaan sebelum memutuskan ---
  Legal      apakah ini melanggar hukum atau aturan?
  Terbuka    sanggupkah saya menjelaskannya di depan umum?
  Bertukar   kalau saya di posisi mereka, saya terima?
  Berulang   kalau semua orang melakukannya, masih jalan?

  Pertanyaan kedua paling tajam. Keputusan yang harus
  disembunyikan hampir selalu sudah menjawab dirinya
  sendiri, jauh sebelum aturannya diperiksa.`,

  proyek: [
    {
      nama: 'UMKM susu sapi perah (proyek KWU kelompok)',
      isi: `Dari sisi kepemimpinan, usaha ini menunjukkan dua arah sekaligus. Pemiliknya meyakini peternakan tidak bisa diserahkan begitu saja kepada pekerja, jadi pemilik ikut turun ke kandang. Di sisi lain, semua produk olahan dibuat sendiri oleh pemilik, padahal dulu pernah ada karyawan khusus pengolahan. Keterampilan yang menjadi pembeda usahanya hanya tersimpan di satu orang.

Studi kasus etika kelompok menemukan empat persoalan, dan menyatakan sejak awal bahwa semuanya **bukan kesalahan yang disengaja**: produk pangan dijual tanpa izin, informasi kemasan belum lengkap, kemungkinan klaim kesehatan pada tahu susu, dan godaan mengurangi setoran ke koperasi saat permintaan tinggi. Pemeriksaannya juga jujur soal batas bukti: bagian depan kemasan tidak memuat berat bersih, komposisi, atau tanggal kedaluwarsa, tetapi bagian belakangnya tidak difoto, sehingga ditulis "masih perlu dipastikan".

Analisisnya melihat semua pihak yang ikut menanggung, termasuk yang paling mudah terlupa: **anak sapi**, yang membutuhkan kolostrum sebagai makanan pertamanya. Kelompok mengakui hal ini tidak sempat ditanyakan saat wawancara, lalu mengusulkan aturan yang aman: yang diolah hanyalah sisa setelah kebutuhan anak sapi terpenuhi. Kurangnya informasi juga merugikan usahanya sendiri. Pembeli menganggap karamel mahal karena tidak tahu bahwa 2 liter susu hanya menjadi sekitar 400 gram. Usulan penyelesaiannya disusun dari yang paling mendesak dan hampir semuanya murah: mengurus NIB, melengkapi label, dan menjelaskan tahu susu apa adanya tanpa menyebut bisa mengobati penyakit.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai satu gaya kepemimpinan untuk semua anggota tim.',
      kenapa: 'Gaya yang cocok ditentukan oleh seberapa mampu dan seberapa mau tiap orang, dan keduanya berbeda-beda. Mendelegasikan ke orang baru membuatnya tenggelam, sementara mengarahkan orang yang sudah mahir membuatnya tersinggung dan pergi.',
      benar: 'Nilai kemampuan dan kemauan tiap anggota secara terpisah, lalu pilih gaya untuk orang itu, bukan untuk tim secara keseluruhan.'
    },
    {
      salah: 'Kembali mengerjakan sendiri karena mendelegasikan terasa lebih lambat.',
      kenapa: 'Mengajari butuh waktu di depan, sehingga untuk beberapa tugas pertama mendelegasikan memang lebih lambat. Kesimpulan bahwa lebih cepat dikerjakan sendiri benar untuk hari itu dan salah untuk tahun itu, dan orang yang menyerah biasanya berhenti tepat sebelum titik impasnya.',
      benar: 'Hitung titik impasnya lebih dulu, lalu berkomitmen melewati jumlah tugas itu sebelum menilai ulang.'
    },
    {
      salah: 'Menghindari konflik dalam tim demi menjaga suasana.',
      kenapa: 'Konflik yang dipendam tidak hilang melainkan berpindah menjadi kerja yang melambat dan orang yang berhenti bicara. Yang berbahaya bukan adanya perbedaan pendapat, melainkan perbedaan yang tidak pernah dibahas.',
      benar: 'Pisahkan orangnya dari masalahnya, cari kepentingan di balik posisi masing-masing, dan sepakati kriteria sebelum membahas jawabannya.'
    },
    {
      salah: 'Membela etika hanya dengan alasan moral saat berhadapan dengan orang yang sedang tergoda.',
      kenapa: 'Alasan moral sah tetapi mudah ditunda ketika tekanannya besar. Hitungan nilai pelanggan menunjukkan keuntungan curang bersifat sekali sementara kerugiannya berulang, dan angka itu bertahan justru pada saat alasan moral terasa jauh.',
      benar: 'Sampaikan keduanya: hitung nilai pelanggan berulang beserta rujukannya, lalu sebutkan alasan moralnya sebagai dasar yang tidak bergantung pada hitungan.'
    },
    {
      salah: 'Menyanggupi jadwal yang sudah diketahui mustahil demi memenangkan proyek.',
      kenapa: 'Ini bentuk ketidakjujuran yang paling lazim di bidang perangkat lunak dan paling jarang disebut sebagai persoalan etika. Akibatnya bukan cuma keterlambatan, melainkan mutu yang diam-diam dikorbankan dan kepercayaan yang habis di proyek berikutnya.',
      benar: 'Sampaikan estimasi yang kamu percayai beserta asumsinya, lalu tawarkan pengurangan lingkup sebagai jalan mencapai tanggal yang diminta.'
    },
    {
      salah: 'Mengumpulkan data pengguna sebanyak mungkin karena mungkin berguna nanti.',
      kenapa: 'Data yang disimpan adalah data yang bisa bocor, dan tanggung jawabnya melekat sejak ia dikumpulkan, bukan sejak ia dipakai. Kepercayaan pengguna yang hilang karena kebocoran jauh lebih mahal daripada nilai data yang belum tentu terpakai.',
      benar: 'Kumpulkan hanya yang dibutuhkan sekarang, tetapkan berapa lama disimpan, dan hapus setelahnya.'
    }
  ],

  analogi: `Bayangkan **warung makan di dekat kampus**.

Suatu hari kehabisan ayam. Pemiliknya punya dua pilihan.

**Pilihan pertama**: pakai ayam kemarin, tidak usah bilang. Hari ini untung penuh — katakan lima puluh ribu dari sepuluh porsi.

**Pilihan kedua**: bilang apa adanya, tawarkan menu lain, atau kasih tahu besok saja.

Hitung pilihan pertama sampai selesai.

Sepuluh mahasiswa makan ayam kemarin. Mungkin tidak ada yang sakit. Tapi rasanya beda, dan mereka **tahu**.

Sepuluh orang itu tidak kembali. Tiap orang makan tiga kali seminggu selama empat tahun kuliah. Itu bukan sepuluh porsi yang hilang — itu **ribuan porsi**.

Dan mereka bercerita. Di kos, di grup angkatan, di kelas. Cerita buruk berjalan lebih cepat daripada cerita baik, karena tidak ada yang bercerita tentang ayam yang biasa-biasa saja.

Untung hari itu: lima puluh ribu.

Sekarang bagian yang tidak muncul di hitungan mana pun.

Pemilik yang memilih pilihan pertama sekarang harus **ingat** hari apa ia memakai ayam kemarin. Ia harus waspada kalau ada yang bertanya. Ia harus memastikan pegawainya tidak keceplosan.

Pemilik yang memilih pilihan kedua **tidak perlu mengingat apa pun**. Ia bisa mengatakan hal yang sama kepada siapa saja, kapan saja.

Itu bukan kebaikan hati. **Itu kepala yang kosong untuk memikirkan hal lain** — dan bagi orang yang sedang membangun usaha, itu barang yang paling mahal.`,

  latihan: [
    'Jelaskan beda manajer dan pemimpin pada empat hal, lalu jelaskan kenapa kepercayaan tidak bisa diberikan lewat surat keputusan.',
    'Sebutkan empat gaya kepemimpinan beserta keadaan anggota yang cocok untuk masing-masing.',
    'Ambil tiga orang yang pernah bekerja denganmu, nilai kemampuan dan kemauannya, lalu tentukan gaya yang cocok untuk tiap orang.',
    'Hitung titik impas mendelegasikan untuk tugas yang butuh 3 jam bila dikerjakan sendiri, dengan 8 jam mengajari dan 1 jam memeriksa per tugas.',
    'Jelaskan kenapa kebanyakan orang menyerah mendelegasikan tepat sebelum titik impasnya.',
    'Sebutkan tiga cara menangani konflik dalam tim, dan jelaskan kenapa konflik yang dipendam lebih berbahaya.',
    'Hitung nilai satu pelanggan berulang beserta rujukannya untuk satu usaha nyata di sekitarmu, lalu bandingkan dengan keuntungan sekali dari berlaku curang.',
    'Jelaskan kenapa cerita buruk menyebar lebih cepat daripada cerita baik, dan apa akibatnya bagi satu keputusan curang.',
    'Sebutkan empat pertanyaan uji etika, lalu terapkan pada satu keputusan nyata yang pernah kamu ragukan.',
    'Sebutkan empat persoalan etika yang khusus dihadapi orang Informatika, dan jelaskan kenapa menyanggupi jadwal yang mustahil termasuk di dalamnya.'
  ],
  kunci: [
    {
      petunjuk: 'Sumber kewenangan, pertanyaan pokok, cara menggerakkan, ukuran berhasil.',
      jawab: `| Hal | Manajer | Pemimpin |
|---|---|---|
| Sumber kewenangan | jabatan | kepercayaan |
| Pertanyaan pokok | bagaimana | kenapa dan ke mana |
| Cara menggerakkan | menugaskan | meyakinkan |
| Ukuran berhasil | rencananya jalan | orangnya mau ikut |

**Kenapa kepercayaan tidak bisa diberikan lewat surat keputusan:** surat bisa mengatur apa yang **harus** dilakukan orang, dan tidak bisa mengatur apa yang mereka **yakini**. Kepercayaan tumbuh dari melihat janji ditepati berkali-kali, termasuk saat menepatinya merugikan.

Ketua kelompok yang baru ditunjuk sudah punya jabatan. Kepercayaannya baru dimulai saat ia berkata "bagianku terlambat, maaf, aku selesaikan malam ini", dan malam itu benar-benar selesai.`
    },
    {
      petunjuk: 'Dua sumbu: mampu dan mau.',
      jawab: `| Gaya | Cocok untuk anggota yang | Yang dilakukan |
|---|---|---|
| **Mengarahkan** | baru, semangatnya tinggi | beri tahu apa dan bagaimana |
| **Melatih** | sudah mencoba, mulai patah semangat | arahkan sekaligus kuatkan |
| **Mendukung** | mampu, tetapi ragu | dampingi, jangan diambil alih |
| **Mendelegasikan** | mampu dan percaya diri | serahkan, lalu menyingkir |

**Yang perlu diingat:** keadaan itu melekat pada **tugasnya**, bukan pada orangnya. Teman yang mahir membuat tampilan mungkin baru pertama kali menulis laporan. Ia butuh didelegasikan untuk yang satu, dan diarahkan untuk yang lain.`
    },
    {
      petunjuk: 'Nilai untuk satu tugas tertentu, bukan untuk orangnya secara umum. Samarkan namanya.',
      jawab: `**Contoh, tugas: membuat halaman daftar produk**

| Orang | Mampu | Mau | Gaya |
|---|---|---|---|
| Rekan A | tinggi, sudah pernah membuat dua kali | tinggi | mendelegasikan. Sepakati tenggat, dan jangan menanyakan setiap hari |
| Rekan B | sedang | rendah, karena kodenya pernah ditulis ulang orang lain tanpa bicara | melatih. Kerjakan berdua satu jam, dan jelaskan kenapa bagiannya penting |
| Rekan C | tinggi | sedang, selalu bertanya "ini benar tidak ya?" | mendukung. Jawab dengan "menurutmu bagaimana?", lalu setujui keputusannya |

**Yang sering terungkap dari latihan ini:** selama ini ketiganya diperlakukan sama. Biasanya dengan gaya yang **kamu** sukai kalau dipimpin orang lain.

Periksa juga penilaianmu untuk kolom "mau". Orang yang terlihat malas sering kali sebenarnya tidak tahu harus mulai dari mana, dan itu masalah di kolom "mampu".`
    },
    {
      petunjuk: 'Samakan 3n dengan 8 + 1n.',
      jawab: '3n = 8 + n, jadi 2n = 8, dan **n = 4 tugas**.',
      bahasa: 'python',
      kode: `SENDIRI, AJAR, PERIKSA = 3, 8, 1
for n in (1, 2, 4, 6, 10, 20):
    s, d = SENDIRI * n, AJAR + PERIKSA * n
    print(f"tugas ke-{n:<3} sendiri {s:>3} jam, delegasi {d:>3} jam, selisih {s - d:+d}")`,
      keluaran: `tugas ke-1   sendiri   3 jam, delegasi   9 jam, selisih -6
tugas ke-2   sendiri   6 jam, delegasi  10 jam, selisih -4
tugas ke-4   sendiri  12 jam, delegasi  12 jam, selisih +0
tugas ke-6   sendiri  18 jam, delegasi  14 jam, selisih +4
tugas ke-10  sendiri  30 jam, delegasi  18 jam, selisih +12
tugas ke-20  sendiri  60 jam, delegasi  28 jam, selisih +32`,
      catatan: `Di tugas keempat keduanya sama-sama 12 jam. Mulai tugas kelima, setiap tugas menghemat 2 jam. Setelah 20 tugas, yang dihemat 32 jam.

**Yang tidak masuk hitungan:** jam yang dipakai rekanmu mengerjakannya. Kalau dihitung sebagai satu tim, jamnya tidak hilang, hanya berpindah. Yang didapat adalah **dua orang** yang bisa mengerjakannya, dan pekerjaanmu tidak berhenti saat kamu sakit.`
    },
    {
      petunjuk: 'Lihat selisih di tugas pertama dan kedua. Apa yang dirasakan orang saat itu?',
      jawab: `**Karena kerugiannya terasa sekarang, dan keuntungannya baru datang nanti.**

Di tugas pertama, mendelegasikan menghabiskan 9 jam untuk pekerjaan 3 jam. Di tugas kedua masih 10 jam berbanding 6. Semua pengalaman yang dimiliki sampai saat itu berkata "ini tidak berhasil".

Kesimpulannya, "lebih cepat kukerjakan sendiri", **benar untuk hari itu**. Yang salah adalah memakainya untuk memutuskan setahun ke depan.

**Yang menolong:**

- **Hitung titik impasnya di awal**, lalu tulis: "sampai tugas keempat memang akan terasa rugi". Rasa ruginya menjadi sesuatu yang sudah diperkirakan.
- **Pilih tugas yang berulang.** Kalau hanya terjadi dua kali, mengerjakannya sendiri memang lebih baik.
- **Catat waktu memeriksanya.** Kalau tidak turun setelah beberapa tugas, yang bermasalah cara mengajarinya.`
    },
    {
      petunjuk: 'Orang dan masalah, posisi dan kepentingan, kriteria sebelum jawaban.',
      jawab: `1. **Pisahkan orangnya dari masalahnya.** "Bagian ini belum selesai" berbeda dengan "kamu selalu terlambat".
2. **Cari kepentingan di balik posisinya.** Dua orang berebut mengerjakan tampilan. Yang satu ingin menambah portofolio, dan yang lain hanya takut dengan bagian basis data. Kepentingannya tidak bertabrakan.
3. **Sepakati kriterianya dulu**, baru bahas jawabannya. "Kita pilih yang bisa selesai sebelum Jumat dan bisa dijelaskan semua orang."

**Kenapa yang dipendam lebih berbahaya:** konflik yang terbuka punya waktu selesai. Yang dipendam tidak, dan ia berubah bentuk: pesan yang dibalas lama, pekerjaan yang dikerjakan asal, sindiran di grup.

Saat akhirnya keluar, biasanya mendekati tenggat, yang diperdebatkan sudah bukan masalah awalnya. Yang keluar adalah daftar semua kekesalan selama dua bulan, dan waktu untuk memperbaikinya sudah tidak ada.`
    },
    {
      petunjuk: 'Marjin per pembelian × pembelian per tahun × lama tahun × (1 + rujukan).',
      jawab: '**Contoh, fotokopi langganan mahasiswa:** marjin Rp1.500 per kunjungan, 3 kunjungan sepekan selama 40 pekan kuliah, bertahan 3 tahun, dan mengajak 2 teman.',
      bahasa: 'python',
      kode: `marjin, kunjungan, tahun, rujukan = 1_500, 3 * 40, 3, 2
satu = marjin * kunjungan * tahun
print("satu pelanggan :", f"Rp{satu:,}".replace(",", "."))
print("dengan rujukan :", f"Rp{satu * (1 + rujukan):,}".replace(",", "."))
curang = 5_000
print(f"curang sekali Rp5.000 = {curang / satu / (1 + rujukan):.2%} dari nilai itu")
print("harus tidak ketahuan", satu * (1 + rujukan) // curang, "kali untuk setara")`,
      keluaran: `satu pelanggan : Rp540.000
dengan rujukan : Rp1.620.000
curang sekali Rp5.000 = 0.31% dari nilai itu
harus tidak ketahuan 324 kali untuk setara`,
      catatan: `Menagih 20 lembar untuk 15 lembar menghasilkan beberapa ribu rupiah. Kalau ketahuan, yang hilang Rp1,62 juta.

Angkanya boleh kamu ganti. Bahkan kalau rujukannya nol dan pelanggannya hanya bertahan setahun, nilainya masih Rp180 ribu, atau 36 kali lipat dari kecurangannya.`
    },
    {
      petunjuk: 'Cerita mana yang lebih enak diceritakan: "fotokopinya bagus", atau "aku ditipu tukang fotokopi"?',
      jawab: `**Karena cerita baik adalah sesuatu yang memang diharapkan.** "Aku memesan, dan barangnya datang" tidak layak diceritakan. "Aku memesan, dan yang datang batu bata" diceritakan berkali-kali.

Ada dua sebab lagi. Kemarahan mendorong orang bicara lebih kuat daripada kepuasan. Dan memperingatkan teman terasa seperti berbuat baik.

**Akibatnya bagi satu keputusan curang:**

- yang mendengar bukan satu orang, melainkan grup angkatan
- yang mendengar **tidak pernah menjadi pelangganmu**, jadi kamu tidak melihat kehilangannya
- ulasannya tertulis, dan masih terbaca tiga tahun kemudian

Karena itu hitungan di soal sebelumnya sebenarnya terlalu ramah. Ia hanya menghitung pelanggan yang pergi, dan bukan yang tidak pernah datang.`
    },
    {
      petunjuk: 'Legal, terbuka, bertukar, berulang.',
      jawab: `**Empat pertanyaannya:**

1. **Legal:** apakah melanggar hukum atau aturan?
2. **Terbuka:** sanggupkah aku menjelaskannya di depan umum?
3. **Bertukar:** kalau aku di posisi mereka, apakah aku terima?
4. **Berulang:** kalau semua orang melakukannya, apakah masih jalan?

**Contoh keputusan:** satu anggota kelompok tidak mengerjakan apa pun, dan namanya tetap dicantumkan di laporan.

| Uji | Jawabannya |
|---|---|
| Legal | tergantung aturan mata kuliahnya. Banyak yang meminta pembagian tugas ditulis |
| Terbuka | tidak nyaman kalau dosennya bertanya "bagian dia yang mana?" |
| Bertukar | kalau aku yang bekerja sendirian semalam, aku kesal |
| Berulang | kalau semua kelompok begitu, nilai kelompok tidak berarti apa-apa |

**Yang diputuskan sesudahnya:** bicara dulu dengan orangnya dan tawarkan satu bagian yang masih bisa dikerjakan. Kalau tetap tidak, tulis pembagian tugasnya apa adanya.

Uji kedua biasanya sudah cukup. Kalau kamu sudah menyiapkan alasan sebelum ditanya, jawabannya sudah kamu ketahui.`
    },
    {
      petunjuk: 'Data pengguna, lisensi, keamanan, estimasi.',
      jawab: `1. **Data pengguna:** apa yang dikumpulkan, berapa lama disimpan, siapa yang boleh melihat
2. **Lisensi:** memakai pustaka tanpa mematuhi syaratnya adalah pelanggaran
3. **Keamanan:** mengetahui ada lubang dan diam adalah keputusan
4. **Estimasi:** menyanggupi jadwal yang kamu tahu mustahil

**Kenapa yang keempat termasuk etika:** orang lain mengambil keputusan berdasarkan jawabanmu. Klien memesan tempat, mencetak undangan, atau memberhentikan sistem lama karena kamu berkata "bisa, dua pekan".

Kalau kamu tahu itu tidak mungkin, "bisa" adalah kebohongan, walaupun niatnya menyenangkan orang. Yang menanggung akibatnya bukan kamu saja.

**Jawaban yang jujur dan tetap menolong:** "Dua pekan cukup untuk pendaftaran dan pembayaran. Laporannya butuh dua pekan lagi. Mana yang harus ada di hari pertama?"`
    }
  ]
});

TOPICS.push({
  id: 'kwu-model-bisnis',
  judul: 'Business Model Canvas, SWOT, MVP & Pitch',
  kategori: 'kwu',
  tag: [
    'business model canvas',
    'BMC',
    'SWOT',
    'design thinking',
    'MVP',
    'pitch',
    'lean startup',
    'legalitas usaha'
  ],
  ringkas: 'Memetakan usaha di satu halaman, menguji gagasannya dengan murah, dan menyampaikannya dalam beberapa menit.',
  fungsi: `**Mengubah gagasan menjadi sesuatu yang bisa diuji, bukan hanya diceritakan.**

Rencana bisnis 40 halaman terasa meyakinkan, tetapi isinya tebakan. Alat di halaman ini memaksa tebakan itu terlihat, lalu mengujinya sebelum uangnya habis.

Terpakai di:

- **Lomba dan program kewirausahaan** — BMC hampir selalu diminta
- **Memulai usaha** — menguji minat sebelum menyewa tempat
- **Usaha yang sudah jalan** — SWOT untuk menentukan langkah berikutnya
- **Mencari dana** — pitch`,
  feynman: {
    inti: `**BMC** itu denah usaha di satu kertas. Kanan: siapa pelanggannya dan bagaimana uang masuk. Kiri: apa yang harus dikerjakan dan bagaimana uang keluar. Tengah: **kenapa orang mau membeli**.

**MVP** itu mencicipi kuah sebelum memasak satu panci. Bukan masakan yang gagal, tetapi satu sendok yang cukup untuk menjawab "asin atau tidak?"

**SWOT** itu bercermin (kuat dan lemah), lalu melihat ke luar jendela (peluang dan ancaman).

**Pitch** itu bercerita di lift. Orangnya turun di lantai lima.`,
    istilah: [
      {
        awam: 'denah usaha di satu kertas',
        teknis: 'Business Model Canvas'
      },
      {
        awam: 'kenapa orang mau membeli',
        teknis: 'proposisi nilai'
      },
      {
        awam: 'satu sendok kuah',
        teknis: 'MVP'
      },
      {
        awam: 'mengubah arah setelah mencicipi',
        teknis: 'pivot'
      },
      {
        awam: 'bercermin lalu melihat ke luar jendela',
        teknis: 'SWOT'
      }
    ],
    uji: [
      'Kotak mana di BMC yang harus diisi lebih dulu?',
      'Apa beda MVP dan produk setengah jadi?',
      'Kenapa "banyak pesaing" tidak otomatis menjadi ancaman?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa mengisi BMC untuk satu gagasan, menemukan asumsi yang paling berbahaya, dan mengujinya dalam seminggu.',
    alat: [
      'Kertas besar dan kertas tempel',
      'Lima calon pelanggan yang mau diajak bicara',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Dengarkan dulu',
        isi: 'Tanya lima orang tentang **masalahnya**, bukan tentang gagasanmu. "Kapan terakhir kali itu terjadi? Apa yang kamu lakukan?"'
      },
      {
        judul: 'Isi kotak pelanggan dan nilai',
        isi: 'Satu kertas tempel, satu gagasan. Jangan menulis "semua orang".'
      },
      {
        judul: 'Isi tujuh kotak sisanya',
        isi: 'Saluran, hubungan, pendapatan, sumber daya, kegiatan, mitra, dan biaya.'
      },
      {
        judul: 'Tandai asumsi yang paling berbahaya',
        isi: 'Yang kalau salah membuat seluruh usahanya runtuh. Biasanya: apakah mereka mau **membayar**?'
      },
      {
        judul: 'Rancang uji termurah',
        isi: 'Halaman pendaftaran, sepuluh porsi pertama, atau jasa yang dikerjakan manual dulu.'
      },
      {
        judul: 'Tentukan angka lulusnya sebelum mulai',
        isi: '"Minimal 4 dari 20 orang membayar uang muka." Tulis sekarang, supaya hasilnya tidak ditafsirkan sesuka hati.'
      }
    ],
    cek: [
      'Setiap kotak BMC berisi hal konkret',
      'Asumsi terbesar punya uji dan angka lulus',
      'Kamu bisa menjelaskan usahanya dalam 60 detik'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',
  konsep: `**Sembilan kotak Business Model Canvas** (Osterwalder dan Pigneur)

| Kotak | Pertanyaannya |
|---|---|
| Segmen pelanggan | untuk siapa? |
| Proposisi nilai | kenapa mereka mau? |
| Saluran | bagaimana sampai ke mereka? |
| Hubungan pelanggan | bagaimana mereka bertahan? |
| Arus pendapatan | bagaimana dibayar? |
| Sumber daya utama | apa yang harus dimiliki? |
| Kegiatan utama | apa yang harus dikerjakan? |
| Mitra utama | siapa yang membantu? |
| Struktur biaya | uangnya habis untuk apa? |

**Lean Canvas** adalah turunannya untuk usaha rintisan. Beberapa kotaknya diganti menjadi masalah, solusi, metrik kunci, dan keunggulan yang sulit ditiru.

**Design thinking**: empati, rumuskan masalah, cari ide, buat prototipe, uji. Urutannya boleh berputar balik.

**MVP dan lingkaran belajar**

Buat, ukur, pelajari. MVP adalah versi **terkecil yang bisa menjawab satu pertanyaan**. Bentuknya tidak harus aplikasi. Setelah itu ada dua pilihan: **lanjut** atau **pivot**.

**SWOT dan TOWS**

SWOT saja hanya daftar. Yang berguna adalah menyilangkannya:

| | Peluang | Ancaman |
|---|---|---|
| Kekuatan | pakai kekuatan untuk mengambil peluang | pakai kekuatan untuk menahan ancaman |
| Kelemahan | perbaiki supaya peluang bisa diambil | kurangi dan hindari |

Kekuatan dan kelemahan berasal dari **dalam**. Peluang dan ancaman dari **luar**.

**Pitch yang ringkas**: masalah, solusi, bukti bahwa orang mau, pasar, cara mendapat uang, tim, dan apa yang diminta.

**Legalitas dasar di Indonesia**

- **NIB** (Nomor Induk Berusaha) diurus daring lewat sistem **OSS**. Untuk usaha berisiko rendah, NIB sekaligus menjadi izinnya.
- Izin tambahan mengikuti jenis usahanya, misalnya **PIRT** untuk pangan olahan rumahan dan **sertifikat halal**.
- Usaha mikro dan kecil bisa mendirikan **perseroan perorangan**.
- Merek didaftarkan ke DJKI. Yang mendaftar lebih dulu yang dilindungi.

Aturannya sering diperbarui, jadi periksa situs resminya sebelum mengurus.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `asumsi = [("pelanggan mau membayar", 5, 5), ("bahan mudah didapat", 4, 1), ("warna logonya disukai", 1, 4)]
for apa, dampak, ragu in sorted(asumsi, key=lambda a: -a[1] * a[2]):
    print(dampak * ragu, apa)`,
      penjelasan: `Setiap asumsi diberi dua angka: seberapa parah akibatnya kalau salah, dan seberapa ragu kamu. **Hasil kalinya** menentukan urutan pengujian.

Asumsi yang sangat penting tetapi sudah pasti tidak perlu diuji. Asumsi yang meragukan tetapi tidak penting juga tidak.

Logo sering dikerjakan pertama karena menyenangkan dan tidak bisa gagal. Angka di sini menunjukkan ia seharusnya terakhir.`
    }
  ],
  kode: {
    python: String.raw`import math

# ---------- 1. BMC: periksa yang kosong dan yang terlalu umum ----------
bmc = {"segmen pelanggan": ["mahasiswa kos tanpa mesin cuci"],
       "proposisi nilai": ["ambil dan antar, selesai 24 jam"],
       "saluran": ["grup WhatsApp kos"], "hubungan pelanggan": ["kartu 10 kali cuci"],
       "arus pendapatan": ["Rp7.000 per kg"], "sumber daya utama": ["2 mesin", "1 motor"],
       "kegiatan utama": ["mencuci", "antar jemput"], "mitra utama": [],
       "struktur biaya": ["sewa", "listrik", "semua orang butuh"]}
UMUM = ("semua orang", "berkualitas", "terbaik", "murah meriah")
print("== Pemeriksaan BMC ==")
for kotak, isi in bmc.items():
    if not isi:
        print("-", kotak, ": masih kosong")
    for x in isi:
        if any(u in x for u in UMUM):
            print("-", kotak, ": '%s' terlalu umum" % x)

# ---------- 2. Apakah model ini bisa hidup? ----------
print("\n== Hitungan sederhana ==")
harga, variabel, tetap = 7000, 3200, 3_800_000
impas = math.ceil(tetap / (harga - variabel))
print("impas:", format(impas, ","), "kg per bulan =", math.ceil(impas / 4 / 4), "pelanggan, kalau tiap orang 4 kg seminggu")

# ---------- 3. Hasil MVP: 20 orang ditawari ----------
print("\n== Uji MVP: ambang ditulis SEBELUM mulai ==")
def wilson(k, n, z=1.96):
    p = k / n
    t = p + z * z / (2 * n)
    s = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))
    return (t - s) / (1 + z * z / n), (t + s) / (1 + z * z / n)

ambang, n = 4, 20
for apa, k in (("bilang 'menarik'", 17), ("mendaftar", 9), ("membayar uang muka", 3)):
    a, b = wilson(k, n)
    print("%-20s %2d dari %d (perkiraan %.0f%% sampai %.0f%%)" % (apa, k, n, a * 100, b * 100))
print("ambang", ambang, "pembayar ->", "lanjut" if 3 >= ambang else "belum lulus: ubah tawarannya, uji lagi")

# ---------- 4. SWOT -> TOWS ----------
print("\n== TOWS ==")
kuat, lemah = "selesai 24 jam", "hanya 2 mesin"
peluang, ancaman = "300 kamar kos baru", "gerai koin buka di sebelah"
print("kuat  x peluang :", kuat, "+", peluang, "-> tawarkan paket per kos")
print("lemah x peluang :", lemah, "+", peluang, "-> batasi area dulu")
print("kuat  x ancaman :", kuat, "+", ancaman, "-> jual antar jemputnya, bukan cucinya")`
  },
  output: `== Pemeriksaan BMC ==
- mitra utama : masih kosong
- struktur biaya : 'semua orang butuh' terlalu umum

== Hitungan sederhana ==
impas: 1,000 kg per bulan = 63 pelanggan, kalau tiap orang 4 kg seminggu

== Uji MVP: ambang ditulis SEBELUM mulai ==
bilang 'menarik'     17 dari 20 (perkiraan 64% sampai 95%)
mendaftar             9 dari 20 (perkiraan 26% sampai 66%)
membayar uang muka    3 dari 20 (perkiraan 5% sampai 36%)
ambang 4 pembayar -> belum lulus: ubah tawarannya, uji lagi

== TOWS ==
kuat  x peluang : selesai 24 jam + 300 kamar kos baru -> tawarkan paket per kos
lemah x peluang : hanya 2 mesin + 300 kamar kos baru -> batasi area dulu
kuat  x ancaman : selesai 24 jam + gerai koin buka di sebelah -> jual antar jemputnya, bukan cucinya`,
  proyek: [
    {
      nama: 'Sisa susu yang menjadi usaha (proyek KWU kelompok)',
      isi: `Usaha susu sapi yang diwawancarai kelompokku tidak pernah menulis BMC, tetapi modelnya bisa dibaca dengan jelas. Peternak biasanya menyetor ke koperasi, dan banyak susu tidak tertampung. Keluarga itu menjual sisanya **langsung ke konsumen**.

Di BMC, yang berubah hanya dua kotak: segmen pelanggan dan saluran. Produk, sapi, dan kegiatannya sama. Dari sini terlihat bahwa model bisnis baru tidak selalu butuh produk baru. Menjual sisa yang memang sudah ada juga MVP yang hampir tanpa risiko.`
    },
    {
      nama: 'Omzet Rp240 juta yang ternyata Rp130 juta (proposal jasa pemasaran digital)',
      isi: 'Proposalku mengalikan omzet bulan terbaik dengan dua belas, padahal kliennya baru lengkap di akhir tahun. Kalau disusun dengan cara halaman ini, asumsi paling berbahayanya akan muncul di urutan pertama: **secepat apa klien bertambah?** Ujinya murah, yaitu menawarkan jasa ke sepuluh usaha dalam dua minggu lalu menghitung yang membayar, sebelum menulis satu pun angka tahunan.'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Mengisi segmen pelanggan dengan "semua orang".',
      kenapa: 'Kalau pelanggannya semua orang, tidak ada saluran, harga, atau kalimat promosi yang tepat.',
      benar: 'Mulai dari satu kelompok yang bisa kamu temui minggu ini.'
    },
    {
      salah: 'Menganggap pujian sebagai bukti.',
      kenapa: 'Orang memuji supaya sopan. Tidak ada biaya untuk berkata "menarik".',
      benar: 'Ukur tindakan yang ada harganya: waktu, data kontak, atau uang.'
    },
    {
      salah: 'Membuat MVP selama enam bulan.',
      kenapa: 'Itu sudah produk lengkap yang belum pernah diuji.',
      benar: 'Tanyakan apa yang bisa menjawab pertanyaannya minggu ini.'
    },
    {
      salah: 'Menulis SWOT lalu berhenti.',
      kenapa: 'Daftarnya tidak menghasilkan keputusan apa pun.',
      benar: 'Silangkan menjadi TOWS, lalu pilih satu tindakan.'
    }
  ],
  analogi: `Bayangkan ingin membuka warung bakso.

**Design thinking**: duduk di warung orang dan perhatikan apa yang dikeluhkan. **BMC**: satu lembar kertas berisi siapa yang makan, kenapa di sini, dan uangnya ke mana. **MVP**: jual 30 mangkuk di depan rumah hari Minggu, bukan menyewa ruko setahun. **Pivot**: ternyata yang laris es tehnya. **SWOT**: kuahmu enak, tempatmu sempit, ada kos baru, dan ada waralaba yang akan datang. **Pitch**: apa yang kamu katakan ke pamanmu yang punya modal, sebelum ia selesai minum kopi.`,
  latihan: [
    'Isi BMC untuk usaha yang kamu lewati setiap hari. Kotak mana yang paling sulit ditebak?',
    'Tulis tiga asumsi gagasanmu, beri nilai dampak dan keraguan, lalu rancang uji untuk yang tertinggi.',
    'Buat MVP tanpa menulis kode untuk aplikasi titip makan di kampus.',
    'Ubah SWOT sebuah usaha menjadi empat strategi TOWS.',
    'Tulis pitch 60 detik, rekam, lalu hapus semua kata sifatnya. Apa yang tersisa?'
  ],
  kunci: [
    {
      petunjuk: 'Mulai dari segmen dan proposisi nilai. Struktur biaya biasanya bisa ditebak dengan melihat dari luar.',
      jawab: `**Contoh, penjual jus di depan gerbang:**

| Kotak | Isi |
|---|---|
| Segmen pelanggan | mahasiswa yang keluar kelas pukul 10 sampai 14 |
| Proposisi nilai | segar, 3 menit jadi, tidak perlu masuk kantin yang antre |
| Saluran | gerobak di gerbang |
| Hubungan pelanggan | hafal pesanan langganan |
| Arus pendapatan | Rp8.000 sampai Rp12.000 per gelas |
| Sumber daya utama | gerobak, blender, tempat di gerbang |
| Kegiatan utama | belanja buah subuh, mengupas, melayani |
| Mitra utama | pedagang buah di pasar, pengelola tempat |
| Struktur biaya | buah, es, gelas, iuran tempat, buah yang busuk |

**Yang paling sulit ditebak** biasanya **mitra utama** dan **struktur biaya**. Dari luar tidak terlihat apakah ia membayar iuran, berhutang buah sampai sore, atau membuang sepertiga buahnya setiap hujan.

Kedua kotak itulah yang paling sering salah diisi orang yang ingin meniru usahanya. Yang terlihat mudah hanya bagian yang menghadap ke jalan.`
    },
    {
      petunjuk: 'Skor = dampak × keraguan. Uji yang tertinggi dulu, dengan ambang yang ditulis sebelum mulai.',
      jawab: `**Gagasan: jasa servis laptop panggilan ke kos**

| Asumsi | Dampak | Keraguan | Skor |
|---|---|---|---|
| Orang mau laptopnya diservis di kamar kos oleh orang yang belum dikenal | 5 | 5 | **25** |
| Mereka mau membayar Rp50.000 untuk kedatangan | 5 | 3 | 15 |
| Aku bisa menyelesaikan 70% kerusakan di tempat | 4 | 2 | 8 |

**Uji untuk yang tertinggi:** pasang tawaran di tiga grup kos: "Servis laptop ke kamarmu, Rabu dan Sabtu, uang datang Rp50.000. Balas untuk memesan jam."

- **Lama:** 10 hari
- **Ambang, ditulis sebelum mulai:** minimal 6 pesanan dari sekitar 300 anggota grup
- **Yang dicatat juga:** pertanyaan apa yang muncul. "Bisa di ruang tamu saja tidak?" adalah jawaban yang sangat berharga

**Kenapa ambangnya ditulis dulu:** setelah melihat hasilnya, 3 pesanan pun akan terasa "lumayan menjanjikan".`
    },
    {
      petunjuk: 'Apa yang dilakukan aplikasinya, dan bagian mana yang bisa dikerjakan manusia dengan chat dan tabel?',
      jawab: `**Pertanyaan yang ingin dijawab:** apakah mahasiswa mau membayar Rp3.000 supaya tidak antre di kantin?

**MVP-nya:**

- **Pemesanan:** Google Formulir berisi 6 menu, dibuka pukul 09.00 dan ditutup 10.30
- **Pembayaran:** QRIS, buktinya dikirim di formulir
- **Pengiriman:** kamu dan satu teman membeli semuanya sekaligus, lalu membagikannya di satu titik pukul 12.00
- **Catatan:** satu lembar kerja berisi nama, pesanan, jam sampai

**Lama:** 5 hari kuliah. **Ambang:** 15 pesanan per hari di hari keempat dan kelima, karena hari pertama biasanya teman sendiri.

**Yang diketahui setelahnya** dan tidak bisa diketahui dari menulis kode: berapa lama mengantre untuk 15 pesanan, menu apa yang tumpah di jalan, dan berapa orang yang memesan lagi.

Kalau hasilnya buruk, yang hilang satu pekan. Kalau bagus, kamu sudah tahu fitur mana yang harus dibuat pertama.`
    },
    {
      petunjuk: 'Silangkan setiap pasangan: S×O, W×O, S×T, W×T.',
      jawab: `**Contoh, toko buku bekas dekat kampus:**

- **Kekuatan:** punya 4.000 judul, pemiliknya hafal isinya
- **Kelemahan:** tidak ada katalog, buka hanya sampai pukul 16.00
- **Peluang:** harga buku kuliah baru naik, mahasiswa mencari lewat ponsel
- **Ancaman:** salinan PDF beredar di grup angkatan

| | Peluang | Ancaman |
|---|---|---|
| **Kekuatan** | buat daftar "buku wajib semester ini, versi bekas" untuk 10 mata kuliah | jual yang tidak ada PDF-nya: buku lama, cetakan luar, dan buku bertanda tangan |
| **Kelemahan** | foto 200 judul terlaris dan unggah, jangan menunggu katalog lengkap | buka sampai pukul 20.00 dua hari sepekan, saat mahasiswa sempat mampir |

**Tanda TOWS yang baik:** setiap kotak berisi **tindakan** yang bisa dimulai pekan depan. "Meningkatkan promosi digital" belum memenuhinya.`
    },
    {
      petunjuk: 'Masalah, solusi, bukti, cara mendapat uang, permintaan. Setelah direkam, coret semua kata yang tidak bisa diukur.',
      jawab: `**Sebelum:**

"Kami menghadirkan solusi laundry *modern* yang *sangat cepat* dan *terpercaya* untuk mahasiswa *milenial*. Dengan sistem *canggih* kami, pelanggan mendapat pengalaman *terbaik*. Pasarnya *sangat besar*."

**Setelah kata sifatnya dihapus:** "Kami menghadirkan solusi laundry untuk mahasiswa. Dengan sistem kami, pelanggan mendapat pengalaman." Hampir tidak ada yang tersisa. Artinya sejak awal memang tidak ada isinya.

**Ditulis ulang:**

"Mahasiswa di sekitar kampus menunggu tiga hari untuk cuciannya. Kami mengembalikannya dalam 24 jam, dan kalau terlambat uangnya kembali. Selama dua bulan, 41 orang memakai jasa kami dan 29 di antaranya kembali. Setiap kilogram menyisakan Rp2.500. Kami mencari Rp12 juta untuk satu mesin pengering, karena saat hujan kami menolak sekitar 10 pesanan sehari."

Hapus kata sifatnya, dan tidak ada yang berubah. Semua kalimatnya berdiri di atas angka atau kejadian.`
    }
  ]
});

TOPICS.push({
  id: 'kwu-pembiayaan',
  judul: 'Mencari Modal: Uang Sendiri, Pinjaman & Investor',
  kategori: 'kwu',
  tag: [
    'pembiayaan',
    'modal',
    'bootstrapping',
    'angel investor',
    'modal ventura',
    'crowdfunding',
    'KUR',
    'dilusi',
    'valuasi',
    'cicilan'
  ],
  ringkas: 'Dari mana modal bisa datang, apa yang kamu bayar untuk setiap jenisnya, dan cara menghitung cicilan serta dilusi.',
  fungsi: `**Tidak ada modal yang gratis. Ada yang dibayar dengan bunga, ada yang dibayar dengan kepemilikan.**

Terpakai di:

- **Rencana bisnis** — bagian kebutuhan dana dan sumbernya
- **Lomba dan inkubator** — pertanyaan "uangnya untuk apa?" pasti muncul
- **Membuka usaha kecil** — memilih antara menabung dulu atau meminjam
- **Membaca berita startup** — memahami arti "mendapat pendanaan"`,
  feynman: {
    inti: `Kamu ingin membuka kedai es teh dan kurang lima juta.

- **Pecahkan celengan**. Tidak berutang kepada siapa pun, tetapi mulainya kecil.
- **Pinjam**. Harus dikembalikan setiap bulan, laku atau tidak laku. Tetapi kedainya tetap milikmu.
- **Ajak teman ikut punya**. Tidak ada cicilan. Tetapi keuntungannya dibagi, dan ia ikut memutuskan rasanya.
- **Minta pelanggan membayar di muka**. Mereka dapat es teh gratis nanti, dan kamu tahu bahwa mereka memang mau.

Tidak ada yang selalu benar. Yang penting, kamu tahu **apa yang kamu berikan** sebagai gantinya.`,
    istilah: [
      {
        awam: 'memecahkan celengan',
        teknis: 'bootstrapping'
      },
      {
        awam: 'meminjam',
        teknis: 'pembiayaan utang'
      },
      {
        awam: 'mengajak teman ikut punya',
        teknis: 'pembiayaan ekuitas'
      },
      {
        awam: 'bagianmu mengecil',
        teknis: 'dilusi'
      },
      {
        awam: 'pelanggan membayar di muka',
        teknis: 'crowdfunding berbasis imbalan atau pra-pesan'
      }
    ],
    uji: [
      'Kenapa pinjaman berbahaya untuk usaha yang pendapatannya belum menentu?',
      'Kenapa kebanyakan usaha kecil tidak cocok dengan modal ventura?',
      'Kalau bagianmu turun dari 100 menjadi 80 persen, apakah kamu pasti rugi?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung kebutuhan dana, cicilan, dan dilusi, lalu memilih sumber yang sesuai.',
    alat: [
      'Rencana usaha sederhana',
      'Kertas dan kalkulator'
    ],
    langkah: [
      {
        judul: 'Hitung kebutuhannya',
        isi: 'Alat, bahan awal, dan biaya hidup usaha selama beberapa bulan pertama.'
      },
      {
        judul: 'Kurangi',
        isi: 'Mana yang bisa disewa, dipinjam, atau ditunda?'
      },
      {
        judul: 'Hitung kemampuan membayar',
        isi: 'Berapa sisa uang per bulan pada penjualan yang **sepi**?'
      },
      {
        judul: 'Bandingkan sumbernya',
        isi: 'Cicilan untuk utang, persentase untuk ekuitas.'
      },
      {
        judul: 'Tulis penggunaannya',
        isi: 'Setiap rupiah punya tujuan dan tenggat.'
      }
    ],
    cek: [
      'Cicilan tetap terbayar pada bulan yang sepi',
      'Kamu tahu persentase kepemilikanmu setelah dana masuk'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Sumber dana**

| Sumber | Yang dibayar | Cocok untuk |
|---|---|---|
| Tabungan sendiri (bootstrapping) | pertumbuhan lebih lambat | hampir semua usaha di awal |
| Keluarga dan teman | hubungan baik, kalau tidak jelas perjanjiannya | jumlah kecil |
| Hibah dan lomba | waktu dan laporan | mahasiswa, riset |
| Pinjaman, termasuk KUR | bunga dan cicilan tetap | usaha yang sudah berjalan |
| Angel investor | sebagian kepemilikan | gagasan awal yang bisa tumbuh cepat |
| Modal ventura | kepemilikan dan suara dalam keputusan | usaha dengan pasar sangat besar |
| Crowdfunding | imbalan, atau saham lewat platform berizin | produk yang mudah diceritakan |

**KUR** (Kredit Usaha Rakyat) adalah pinjaman untuk UMKM yang bunganya disubsidi pemerintah. Plafon dan bunganya diatur ulang secara berkala, jadi periksa angka terbaru di bank penyalur atau situs resmi pemerintah.

**Urun dana saham** (*securities crowdfunding*) di Indonesia harus lewat penyelenggara yang berizin OJK. Menawarkan saham ke umum lewat media sosial tanpa izin adalah pelanggaran.

**Cicilan tetap**

cicilan = P × i / (1 − (1 + i)^−n), dengan i bunga per bulan dan n banyaknya bulan

**Valuasi dan dilusi**

- **Pre-money**: nilai usaha sebelum dana masuk
- **Post-money** = pre-money + dana
- **Bagian investor** = dana / post-money

Contoh: pre-money 400 juta, dana 100 juta. Post-money 500 juta, jadi investor memegang **20 persen**.

**Yang sering ditanyakan pemberi dana**

1. Masalah apa yang diselesaikan, dan siapa yang sudah membayar?
2. Uangnya untuk apa saja?
3. Kapan dana itu habis, dan apa yang sudah tercapai saat itu?`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def cicilan(P, bunga_tahun, bulan):
    i = bunga_tahun / 12
    return P * i / (1 - (1 + i) ** -bulan)

for bunga in (0.06, 0.12, 0.24):
    c = cicilan(20_000_000, bunga, 24)
    print(f"bunga {bunga:.0%} per tahun: {c:>10,.0f} per bulan, total bunga {c * 24 - 20_000_000:>10,.0f}")`,
      penjelasan: `Pinjamannya sama, 20 juta selama 24 bulan. Selisih bunganya menentukan berapa banyak yang kamu bayar di luar pokok.

Tanyakan selalu apakah bunganya **efektif** atau **flat**. Bunga flat dihitung dari pokok awal terus-menerus, jadi untuk angka yang sama ia lebih mahal.`
    },
    {
      bahasa: 'python',
      kode: `pendiri = 1.0
for nama, pre, dana in (("angel", 400, 100), ("ventura", 1600, 400), ("lanjutan", 7500, 2500)):
    bagian = dana / (pre + dana)
    pendiri *= 1 - bagian
    print(f"{nama:<9} investor baru {bagian:.0%}, pendiri {pendiri:.1%}, nilainya {pendiri * (pre + dana):,.0f} juta")`,
      penjelasan: `Persentase pendiri turun terus, tetapi nilai bagiannya naik. Potongan yang lebih kecil dari kue yang jauh lebih besar.

Itu hanya benar kalau **valuasinya sungguh naik**. Kalau dana masuk pada valuasi yang turun, kamu rugi dua kali.`
    }
  ],
  kode: {
    python: String.raw`def cicilan(P, bunga_tahun, bulan):
    i = bunga_tahun / 12
    return P * i / (1 - (1 + i) ** -bulan)

BUTUH = {"alat": 9_000_000, "bahan awal": 2_000_000, "sewa 3 bulan": 4_500_000, "cadangan": 2_500_000}   # kedai rekaan
total = sum(BUTUH.values())
print(f"Kebutuhan dana: {total:,}")

SISA = {"sepi": 700_000, "biasa": 1_800_000, "ramai": 3_200_000}    # sisa kas per bulan sebelum cicilan
print("\nPinjam semuanya, bunga 6% efektif")
for n in (12, 24, 36):
    c = cicilan(total, 0.06, n)
    ket = ", ".join(f"{k} {'aman' if s >= c else 'KURANG'}" for k, s in SISA.items())
    print(f"  {n} bulan: {c:>9,.0f} per bulan -> {ket}")

print("\nPinjam hanya untuk alat, sisanya tabungan")
c = cicilan(BUTUH["alat"], 0.06, 24)
print(f"  24 bulan: {c:,.0f} per bulan -> sepi {'aman' if SISA['sepi'] >= c else 'KURANG'}")

print("\nAtau menjual 30% kepemilikan, tanpa cicilan (dihitung pada bulan biasa)")
for tahun in (1, 2, 5):
    dibagi = 0.3 * SISA["biasa"] * 12 * tahun
    print(f"  setelah {tahun} tahun, yang dibagikan: {dibagi:>12,.0f}")
print(f"  bunga pinjaman 24 bulan sebagai pembanding: {cicilan(total, 0.06, 24) * 24 - total:,.0f}")`
  },
  output: `Kebutuhan dana: 18,000,000

Pinjam semuanya, bunga 6% efektif
  12 bulan: 1,549,196 per bulan -> sepi KURANG, biasa aman, ramai aman
  24 bulan:   797,771 per bulan -> sepi KURANG, biasa aman, ramai aman
  36 bulan:   547,595 per bulan -> sepi aman, biasa aman, ramai aman

Pinjam hanya untuk alat, sisanya tabungan
  24 bulan: 398,885 per bulan -> sepi aman

Atau menjual 30% kepemilikan, tanpa cicilan (dihitung pada bulan biasa)
  setelah 1 tahun, yang dibagikan:    6,480,000
  setelah 2 tahun, yang dibagikan:   12,960,000
  setelah 5 tahun, yang dibagikan:   32,400,000
  bunga pinjaman 24 bulan sebagai pembanding: 1,146,504`,
  proyek: [
    {
      nama: 'Yang kelihatan gratis ternyata paling mahal (percobaan untuk catatan ini)',
      isi: `Kedai di contoh kode rekaan dan butuh 18 juta. Kalau semuanya dipinjam 24 bulan, cicilannya tidak terbayar pada bulan **sepi**. Kalau yang dipinjam hanya untuk alat, aman.

Menjual 30 persen kepemilikan tidak punya cicilan, jadi terasa paling ringan. Tetapi setelah lima tahun, keuntungan yang dibagikan sudah **32,4 juta**, jauh di atas bunga pinjamannya yang sekitar 1,1 juta. Sebagai gantinya, investor ikut menanggung rugi kalau kedainya tutup, sedangkan bank tidak.

Jadi pertanyaannya bukan mana yang murah, tetapi **siapa yang menanggung risikonya**.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Meminjam untuk menutup kerugian bulanan.',
      kenapa: 'Kerugiannya tetap ada, dan sekarang ditambah cicilan.',
      benar: 'Perbaiki dulu untung per produknya. Pinjam untuk sesuatu yang menghasilkan.'
    },
    {
      salah: 'Membagi kepemilikan sama rata tanpa perjanjian.',
      kenapa: 'Kalau satu orang berhenti di bulan ketiga, ia tetap memegang bagiannya.',
      benar: 'Tulis perjanjiannya, dengan kepemilikan yang diperoleh bertahap (*vesting*).'
    },
    {
      salah: 'Mencampur uang usaha dan uang pribadi.',
      kenapa: 'Kamu tidak tahu apakah usahanya untung, dan pemberi dana tidak bisa memeriksa.',
      benar: 'Pisahkan rekeningnya sejak hari pertama.'
    }
  ],
  analogi: `Menumpang menyeberang sungai.

Berenang sendiri: lambat, tetapi bebas. Menyewa perahu: cepat, dan sewanya tetap dibayar walaupun kamu tidak jadi ke pasar. Ikut kapal orang lain: tidak bayar, tetapi kaptennya ikut menentukan arah.

Sebelum memilih, ukur dulu **lebar sungainya**. Banyak sungai yang ternyata bisa diseberangi dengan berjalan kaki.`,
  latihan: [
    'Hitung cicilan untuk pinjaman 12 juta, bunga 12 persen efektif per tahun, selama 12 bulan.',
    'Pre-money 900 juta dan dana masuk 300 juta. Berapa persen bagian investor? Kalau pendiri tadinya 100 persen, berapa sisanya?',
    'Sebutkan sumber dana yang paling cocok untuk: jasa fotokopi, aplikasi yang ingin dipakai se-Indonesia, prototipe alat riset, dan produksi kaus angkatan.',
    'Buat daftar kebutuhan dana untuk satu gagasan usahamu, lalu pangkas separuhnya. Apa yang ditunda?',
    'Dua orang teman mendirikan usaha 50 banding 50. Tulis lima hal yang perlu disepakati sebelum mulai.'
  ],
  kunci: [
    {
      petunjuk: 'Bunga per bulan = 12% ÷ 12 = 1%. Pakai rumus cicilan tetap dengan n = 12.',
      bahasa: 'python',
      kode: `P, i, n = 12_000_000, 0.12 / 12, 12
cicilan = P * i / (1 - (1 + i) ** -n)
rp = lambda x: "Rp" + f"{x:,.0f}".replace(",", ".")
print("cicilan per bulan:", rp(cicilan), "  total bunga:", rp(cicilan * n - P))
sisa = P
for b in range(1, n + 1):
    bunga = sisa * i
    sisa -= cicilan - bunga
    if b in (1, 2, 12):
        print(f"bulan {b:>2}: bunga {rp(bunga):>10}, pokok {rp(cicilan - bunga):>10}, sisa {rp(abs(sisa)):>13}")
flat = P / n + P * 0.12 / 12
print("kalau 12% itu bunga FLAT:", rp(flat), "  total bunga:", rp(flat * n - P))`,
      keluaran: `cicilan per bulan: Rp1.066.185   total bunga: Rp794.226
bulan  1: bunga  Rp120.000, pokok  Rp946.185, sisa  Rp11.053.815
bulan  2: bunga  Rp110.538, pokok  Rp955.647, sisa  Rp10.098.167
bulan 12: bunga   Rp10.556, pokok Rp1.055.629, sisa           Rp0
kalau 12% itu bunga FLAT: Rp1.120.000   total bunga: Rp1.440.000`,
      catatan: `Cicilannya sekitar **Rp1,07 juta** per bulan. Bagian bunganya mengecil setiap bulan, karena dihitung dari sisa pinjaman.

**Baris terakhir penting saat membandingkan tawaran.** Bunga flat dihitung dari pinjaman awal sampai akhir, walaupun sebagian sudah dibayar. "12% flat" hampir dua kali lebih mahal daripada "12% efektif". Selalu tanyakan jenis bunganya, dan bandingkan **total yang dibayar**.`
    },
    {
      petunjuk: 'Post-money = pre-money + dana. Bagian investor = dana ÷ post-money.',
      jawab: `- **Post-money** = 900 + 300 = **Rp1.200 juta**
- **Bagian investor** = 300 / 1.200 = **25%**
- **Sisa pendiri** = **75%**

**Kesalahan yang umum:** menghitung 300 / 900 = 33%. Uang yang masuk ikut menjadi milik usahanya, jadi penyebutnya adalah nilai **setelah** dana masuk.

**Apakah pendirinya rugi?** Sebelumnya 100% dari usaha bernilai Rp900 juta. Sekarang 75% dari Rp1.200 juta, yaitu Rp900 juta juga. Nilainya sama, dan yang berkurang adalah **bagiannya dalam keputusan** dan dalam keuntungan mendatang.

Kalau putaran berikutnya melepas 25% lagi, pendirinya memegang 75% × 75% = 56,25%.`
    },
    {
      petunjuk: 'Untuk setiap usaha: apakah hasilnya tetap setiap bulan? Apakah bisa tumbuh sangat besar? Apakah harus mengembalikan uang?',
      jawab: `| Kebutuhan | Yang cocok | Alasannya |
|---|---|---|
| Jasa fotokopi | tabungan sendiri, lalu KUR untuk mesin | penghasilannya rutin sehingga sanggup mencicil. Pertumbuhannya terbatas, jadi investor tidak tertarik |
| Aplikasi yang ingin dipakai se-Indonesia | tabungan sampai ada pemakainya, lalu angel investor | butuh dana besar sebelum menghasilkan, dan bisa tumbuh cepat |
| Prototipe alat riset | hibah atau lomba | belum menghasilkan apa pun, jadi tidak bisa mencicil. Hibah tidak harus dikembalikan |
| Kaus angkatan | **uang muka dari pemesannya** | pembelinya sudah pasti. Tidak perlu modal dari siapa pun |

Baris terakhir sering terlewat. Pesanan yang dibayar di muka adalah sumber dana paling murah: tanpa bunga, tanpa melepas kepemilikan, dan sekaligus membuktikan barangnya laku.

**Pantangannya:** meminjam untuk sesuatu yang belum terbukti laku. Cicilannya tetap datang walaupun penjualannya tidak.`
    },
    {
      petunjuk: 'Setelah dipangkas separuh, tanyakan untuk setiap barang: apa yang tidak bisa dimulai tanpanya?',
      jawab: `**Contoh, jasa cetak foto antar ke kos:**

| Kebutuhan | Rencana awal | Setelah dipangkas |
|---|---|---|
| Pencetak foto | Rp3.500.000 (baru) | Rp1.400.000 (bekas) |
| Kertas dan tinta | Rp800.000 | Rp400.000 (untuk dua pekan) |
| Aplikasi pemesanan | Rp2.000.000 | Rp0 (formulir dan chat) |
| Kemasan bermerek | Rp600.000 | Rp100.000 (amplop polos dan stiker) |
| Iklan | Rp500.000 | Rp200.000 |
| Cadangan | Rp600.000 | Rp600.000 |
| **Jumlah** | **Rp8.000.000** | **Rp2.700.000** |

**Yang ditunda:** aplikasi, kemasan, dan pencetak baru. Ketiganya dibeli dari hasil penjualan, kalau memang ada.

**Yang tidak dipangkas: cadangan.** Pencetak bekas lebih mungkin rusak, jadi cadangannya justru makin penting.

Biasanya hasilnya lebih rendah daripada separuh. Itu menunjukkan berapa banyak dari rencana awal yang sebenarnya dibeli supaya terlihat seperti usaha sungguhan.`
    },
    {
      petunjuk: 'Bayangkan tiga hal: kalian tidak sepakat, salah satunya berhenti, atau usahanya mendadak untung besar.',
      jawab: `1. **Siapa yang memutuskan kalau suaranya sama kuat.** Bagi menurut bidang: yang satu memutuskan soal produk, dan yang lain soal uang. Atau tunjuk orang ketiga yang disetujui bersama.
2. **Berapa jam sepekan masing-masing**, dan apa yang terjadi kalau tidak terpenuhi selama dua bulan.
3. **Kepemilikan yang didapat bertahap** (*vesting*), misalnya selama empat tahun dengan masa tunggu satu tahun. Kalau salah satu berhenti di bulan ketiga, ia tidak membawa pergi separuh usahanya.
4. **Uang:** siapa menyetor berapa, kapan mulai digaji, berapa yang disimpan di usaha, dan pengeluaran di atas berapa yang butuh persetujuan berdua.
5. **Kalau ada yang keluar:** bagaimana bagiannya dinilai dan dibeli, dan milik siapa kode, akun, serta nama usahanya.

**Tulis, tanggali, dan tanda tangani**, walaupun hanya dua halaman. Membahasnya terasa canggung justru karena kalian berteman, dan itulah alasannya dibahas sekarang.

Lima puluh banding lima puluh bukan masalah. Yang menjadi masalah adalah lima puluh banding lima puluh **tanpa** nomor 1.`
    }
  ]
});
