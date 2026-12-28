/* ============================================================
   metpen.js — materi Metode Penelitian Informatika (Semester 6)


   Ditambahkan 27 Des 2026 untuk menutup celah silabus, dari buku ajar
   dan standar yang umum dipakai; kodenya dijalankan sungguhan:
     - metpen-kualitatif-dsr
   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (IF21602, 2 SKS, wajib semester 6 Kurikulum
   2021) BELUM diambil, jadi belum ada slide atau RPS dosen.
   Kerangkanya disusun dari pokok bahasan yang lazim di mata
   kuliah metode penelitian informatika, dari kebutuhan nyata
   skripsi dan artikel jurnal, dan dari rujukan luar berikut:

     - Kitchenham & Charters (2007), pedoman SLR rekayasa
       perangkat lunak; Wohlin (2014), pedoman snowballing
     - Page dkk. (2021), pernyataan PRISMA 2020 (BMJ)
     - Webster & Watson (2002), matriks konsep tinjauan pustaka
     - Peffers dkk. (2007), Design Science Research Methodology
     - Landis & Koch (1977), tafsiran kappa
     - Brooke (1996), System Usability Scale; Sauro (2011)
     - Cochran (1977) dan Yamane (1967), ukuran sampel
     - Wasserstein & Lazar (2016), pernyataan ASA soal nilai-p
     - Dietterich (1998) dan Demšar (2006), membandingkan
       pengklasifikasi secara statistik
     - Permendikbudristek 39/2021 tentang integritas akademik

   Semua data di contoh kode adalah REKAAN untuk latihan. Setiap
   program dijalankan sungguhan dengan Python murni (tanpa numpy
   atau scipy), dan isi `output` disalin dari hasilnya. Cocokkan
   lagi dengan RPS begitu mata kuliahnya berjalan.
   ============================================================ */

TOPICS.push({
  id: 'metpen-masalah',
  judul: 'Masalah, Celah & Pertanyaan Penelitian',
  kategori: 'metpen',
  tag: ['rumusan masalah', 'celah penelitian', 'research gap', 'kontribusi', 'design science', 'FINER'],
  ringkas: 'Penelitian dimulai dari pertanyaan yang bisa dijawab dan celah yang benar-benar ada, bukan dari judul yang terdengar keren.',

  fungsi: `**Mengubah "aku tertarik dengan topik X" menjadi pertanyaan yang bisa dijawab dengan data.**

Terpakai di:

- **Proposal skripsi** — seluruh Bab 1: latar belakang, rumusan masalah, tujuan, batasan, manfaat
- **Memilih judul tugas akhir** — sebelum terlanjur membangun aplikasi yang ternyata tidak bisa diuji
- **Artikel jurnal** — paragraf terakhir pendahuluan selalu menyebut celah dan kontribusi
- **Sidang** — pertanyaan paling sering dari penguji: *"apa bedanya penelitianmu dengan yang sudah ada?"*

Yang paling menghemat waktu: **cari celahnya dari pustaka, bukan dari kepala.**

Celah yang dikarang sendiri hampir selalu salah satu dari dua: sudah ada yang mengerjakan, atau kosong karena memang tidak ada gunanya diisi.`,

  feynman: {
    inti: `Anak kecil jago bertanya "kenapa?". Penelitian adalah kebiasaan yang sama, dengan satu syarat tambahan: kamu harus bisa menjelaskan **bagaimana cara mengetahui jawabannya**.

"Kopi mana yang enak?" sulit dijawab. "Dari 30 orang, berapa yang memilih kopi A kalau mereknya ditutup?" bisa dijawab besok pagi. Pertanyaan yang baik sudah membawa alat ukurnya sendiri.

Lalu periksa apakah pertanyaan dan alat ukurnya **membicarakan hal yang sama**. Kalau kamu bertanya soal rasa tetapi yang dihitung jumlah gelas terjual, jawabanmu benar untuk pertanyaan yang lain.`,
    istilah: [
      { awam: 'hal yang belum diketahui orang', teknis: 'celah penelitian (research gap)' },
      { awam: 'pertanyaan yang membawa alat ukurnya', teknis: 'rumusan masalah' },
      { awam: 'tebakan yang bisa terbukti salah', teknis: 'hipotesis' },
      { awam: 'pagar yang sengaja dipasang', teknis: 'batasan masalah' },
      { awam: 'barang yang dibangun lalu diuji', teknis: 'artefak (design science)' }
    ],
    uji: [
      'Apa yang harus diukur untuk menjawab pertanyaanmu?',
      'Kenapa "belum ada yang meneliti di tempat ini" belum tentu sebuah celah?',
      'Apa beda penelitian dengan proyek membuat aplikasi?'
    ]
  },

  praktik: {
    tujuan: 'Kamu punya rumusan masalah yang terukur, lengkap dengan celah yang didukung pustaka dan satu kalimat kontribusi.',
    alat: ['Google Scholar, Garuda, atau portal Sinta', 'Lembar kerja (Excel/Sheets)', 'Python 3 (opsional)'],
    langkah: [
      { judul: 'Kumpulkan 10–15 artikel terbaru',
        isi: `Pilih satu topik minat, lalu cari artikel **lima tahun terakhir**. Utamakan jurnal terindeks dan prosiding yang jelas penerbitnya.

Jangan berhenti di judul. Baca **abstrak, metode, hasil, dan bagian keterbatasan**.` },
      { judul: 'Isi matriks sintesis',
        isi: `Satu baris per artikel. Kolomnya: metode, data, bahasa data, metrik, hasil, keterbatasan.

Matriks inilah yang nanti berubah menjadi tabel "penelitian terkait" di Bab 2, jadi tidak ada kerja yang terbuang.` },
      { judul: 'Tandai sel kosong, lalu nilai',
        isi: `Silangkan dua kolom yang paling penting, misalnya metode × domain. Sel kosong adalah **calon** celah.

Untuk tiap sel kosong tanyakan dua hal: **apakah ini baru**, dan **apakah ini bisa dikerjakan** dengan data dan waktu yang kamu punya.` },
      { judul: 'Baca saran penelitian lanjutan',
        isi: `Bagian "keterbatasan" dan "penelitian selanjutnya" adalah celah yang **ditulis sendiri oleh penulisnya**.

Celah dari sana paling mudah dipertahankan di sidang, karena kamu bisa menunjuk siapa yang menyatakannya.` },
      { judul: 'Tulis rumusan masalah sebagai pertanyaan terukur',
        isi: `Setiap pertanyaan harus menyebut **apa yang diukur** dan **dengan apa**.

"Bagaimana membuat sistem yang baik" tidak bisa dijawab. "Berapa F1-score metode A pada data B dibanding metode C" bisa.` },
      { judul: 'Uji dengan FINER, lalu tulis kontribusi',
        isi: `Periksa: **F**easible (bisa dikerjakan), **I**nteresting, **N**ovel, **E**thical, **R**elevant.

Terakhir, tulis kontribusi dalam **satu kalimat**. Kalau tidak bisa, rumusan masalahnya belum cukup tajam.` }
    ],
    cek: [
      'Setiap rumusan masalah menyebut variabel yang diukur dan cara mengukurnya',
      'Celah penelitianmu bisa ditunjukkan di matriks sintesis, bukan hanya diklaim',
      'Tujuan penelitian adalah cermin rumusan masalah, satu lawan satu',
      'Kontribusi bisa diucapkan dalam satu kalimat'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa pertanyaan harus bisa dijawab',

  konsep: `
**Penelitian** adalah upaya sistematis menjawab pertanyaan yang jawabannya belum diketahui, dengan cara yang bisa diperiksa ulang oleh orang lain.

Dua kata kuncinya: **belum diketahui** (ada celah) dan **bisa diperiksa ulang** (ada metode).

**Topik, masalah, dan judul itu berbeda**

| Istilah | Contoh |
|---|---|
| Topik | analisis sentimen |
| Masalah | belum diketahui metode mana yang paling tepat untuk ulasan aplikasi berbahasa Indonesia |
| Judul | Perbandingan IndoBERT dan SVM untuk Analisis Sentimen Ulasan Aplikasi Berbahasa Indonesia |

Mahasiswa sering mulai dari **judul**, padahal judul adalah hasil akhir. Yang perlu ditemukan lebih dulu adalah **masalahnya**.

**Jenis penelitian yang lazim di informatika**

- **Kuantitatif** — mengukur dan membandingkan angka: akurasi, waktu respons, skor kepuasan
- **Kualitatif** — memahami alasan dan pengalaman: wawancara pengguna, studi kasus
- **Campuran** — keduanya, misalnya kuesioner lalu wawancara lanjutan
- **Design Science Research (DSR)** — membangun **artefak** (aplikasi, model, algoritma) lalu mengevaluasinya

Banyak skripsi informatika sebenarnya DSR, walaupun tidak menyebut namanya. Peffers dkk. (2007) merumuskan enam kegiatannya: identifikasi masalah, menetapkan tujuan solusi, merancang dan membangun, demonstrasi, **evaluasi**, dan komunikasi.

Kata yang paling sering hilang dari skripsi "membangun aplikasi" adalah **evaluasi**. Aplikasi yang jadi tetapi tidak diukur bukan penelitian, melainkan proyek.

**Struktur Bab 1**

1. **Latar belakang** — masalah nyata beserta buktinya, lalu apa yang sudah dilakukan orang, lalu celahnya
2. **Rumusan masalah** — pertanyaan terukur
3. **Tujuan** — cermin rumusan masalah, satu lawan satu
4. **Batasan** — apa yang sengaja tidak dikerjakan, dan kenapa
5. **Manfaat** — siapa yang terbantu oleh jawabannya

**Bentuk-bentuk celah penelitian**

- **Konteks yang belum diuji** — metode sudah terbukti di bahasa Inggris, belum di bahasa Indonesia
- **Hasil yang bertentangan** — dua penelitian menyimpulkan hal berlawanan
- **Metode baru yang belum dibandingkan** dengan metode lama pada data yang sama
- **Keterbatasan yang disebut penulisnya sendiri**

Dan satu yang **bukan** celah: *"belum ada yang meneliti X di kampus Y."* Itu hanya celah kalau kamu bisa menjelaskan **kenapa kampus Y berbeda** sehingga hasil penelitian lain tidak berlaku di sana.

**Pertanyaan penelitian yang baik**

Spesifik, terukur, dan bisa dijawab dengan data yang mungkin kamu dapatkan. Kriteria FINER membantu menyaringnya: *feasible, interesting, novel, ethical, relevant*.

**Hipotesis** hanya perlu kalau penelitiannya kuantitatif dan ada dasar teori untuk menebak hasilnya. Hipotesis nol (H0) menyatakan tidak ada perbedaan, dan uji statistik dipakai untuk melihat apakah data cukup kuat untuk menolaknya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# KENAPA RUMUSAN MASALAH HARUS BISA DIJAWAB
#
# BURUK : "Bagaimana membangun sistem rekomendasi yang baik?"
#   - "baik" menurut siapa? diukur dengan apa?
#   - tidak ada data yang bisa membuktikan jawabannya salah
#
# LEBIH BAIK:
#   "Berapa precision@10 sistem rekomendasi berbasis
#    item-based CF pada data transaksi toko X, dibanding
#    rekomendasi produk terlaris?"
#
#   - yang diukur jelas    : precision@10
#   - pembandingnya jelas  : produk terlaris (baseline)
#   - datanya jelas        : transaksi toko X
#   - jawabannya BISA salah: CF ternyata tidak lebih baik
`,
      penjelasan: `
Rumusan masalah yang baik punya satu ciri yang jarang disadari: **jawabannya bisa ternyata mengecewakan**.

Pertanyaan "bagaimana membangun sistem yang baik" tidak akan pernah gagal, karena apa pun yang kamu bangun bisa diklaim "baik". Justru karena tidak bisa gagal, pertanyaan itu **tidak menghasilkan pengetahuan apa pun**.

Bandingkan dengan versi kedua. Ia menyebut empat hal:

- **apa yang diukur** — precision@10, bukan "kualitas"
- **apa pembandingnya** — produk terlaris, cara paling sederhana yang bisa dipakai siapa saja
- **data apa** — transaksi toko tertentu, jadi orang lain tahu batas berlakunya hasilmu
- **kemungkinan gagal** — kalau CF tidak lebih baik dari produk terlaris, itu juga temuan yang sah

Poin terakhir itu sering membuat mahasiswa takut. Padahal penguji jauh lebih percaya pada penelitian yang **berani bisa salah** daripada yang hasilnya selalu "sistem berhasil dibangun dan berjalan dengan baik".

Kalimat penutup seperti itu adalah tanda bahwa rumusan masalahnya tidak pernah benar-benar diuji.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Matriks sintesis pustaka -> celah penelitian
# (data pustaka REKAAN untuk latihan)
# ============================================

PUSTAKA = [
    # (kode, tahun, metode, domain, bahasa data)
    ("P01", 2019, "Naive Bayes", "ulasan aplikasi", "Indonesia"),
    ("P02", 2020, "SVM",         "ulasan aplikasi", "Indonesia"),
    ("P03", 2020, "Naive Bayes", "berita",          "Indonesia"),
    ("P04", 2021, "SVM",         "media sosial",    "Indonesia"),
    ("P05", 2021, "LSTM",        "media sosial",    "Inggris"),
    ("P06", 2022, "IndoBERT",    "berita",          "Indonesia"),
    ("P07", 2022, "LSTM",        "ulasan aplikasi", "Inggris"),
    ("P08", 2023, "IndoBERT",    "media sosial",    "Indonesia"),
    ("P09", 2023, "SVM",         "berita",          "Inggris"),
    ("P10", 2024, "Naive Bayes", "media sosial",    "Indonesia"),
    ("P11", 2024, "LSTM",        "berita",          "Inggris"),
    ("P12", 2025, "SVM",         "ulasan aplikasi", "Indonesia"),
]

METODE = ["Naive Bayes", "SVM", "LSTM", "IndoBERT"]
DOMAIN = ["ulasan aplikasi", "berita", "media sosial"]
SINGKAT = {"ulasan aplikasi": "ulasan", "berita": "berita",
           "media sosial": "medsos"}


def matriks(daftar):
    m = {(a, b): [] for a in METODE for b in DOMAIN}
    for kode, _, met, dom, _ in daftar:
        m[(met, dom)].append(kode)
    return m


def cetak(m, judul):
    print("---", judul, "---")
    print(f"{'metode':<12}" + "".join(f"{SINGKAT[d]:>14}" for d in DOMAIN))
    for a in METODE:
        sel = []
        for b in DOMAIN:
            isi = ",".join(m[(a, b)]) or "."
            sel.append(f"{isi:>14}")
        print(f"{a:<12}" + "".join(sel))
    kosong = [(a, b) for a in METODE for b in DOMAIN if not m[(a, b)]]
    print("sel kosong:", len(kosong))
    for a, b in kosong:
        print("  -", a, "x", b)
    print()
    return kosong


# --------------------------------------------
# 1. Semua pustaka: celahnya terlihat sedikit
# --------------------------------------------
semua = cetak(matriks(PUSTAKA), "semua bahasa data")

# --------------------------------------------
# 2. Saring ke data berbahasa Indonesia
# --------------------------------------------
indo = [p for p in PUSTAKA if p[4] == "Indonesia"]
celah = cetak(matriks(indo), "khusus data berbahasa Indonesia")

# --------------------------------------------
# 3. Tidak semua sel kosong layak dikerjakan.
#    Nilai dua hal: BARU (metodenya muncul
#    belakangan) dan TERBUKTI (sudah pernah jalan
#    pada data berbahasa Indonesia, domain lain)
# --------------------------------------------
print("--- menilai celah ---")
for met, dom in celah:
    pertama = min(p[1] for p in PUSTAKA if p[2] == met)
    baru = pertama >= 2022
    terbukti = any(p[2] == met for p in indo)
    if baru and terbukti:
        nilai = "KUAT: baru dan bisa dikerjakan"
    elif terbukti:
        nilai = "lemah: metode lama, kontribusi kecil"
    else:
        nilai = "berisiko: belum terbukti di data Indo"
    print(f"{met:<9} x {SINGKAT[dom]:<6} sejak {pertama}  {nilai}")
print()

# --------------------------------------------
# 4. Dari celah ke pertanyaan penelitian
# --------------------------------------------
pilih = ("IndoBERT", "ulasan aplikasi")
print("--- dari celah ke pertanyaan ---")
print("celah  :", pilih[0], "belum diuji pada", pilih[1],
      "(data Indonesia)")
print("RQ1    : Seberapa tinggi F1-score", pilih[0])
print("         pada", pilih[1], "berbahasa Indonesia?")
print("RQ2    : Apakah selisih F1-nya dengan SVM (P12)")
print("         bermakna secara statistik?")
print("kontrib: hasil pembanding pertama untuk domain ini")`
  },

  output: `--- semua bahasa data ---
metode              ulasan        berita        medsos
Naive Bayes            P01           P03           P10
SVM                P02,P12           P09           P04
LSTM                   P07           P11           P05
IndoBERT                 .           P06           P08
sel kosong: 1
  - IndoBERT x ulasan aplikasi

--- khusus data berbahasa Indonesia ---
metode              ulasan        berita        medsos
Naive Bayes            P01           P03           P10
SVM                P02,P12             .           P04
LSTM                     .             .             .
IndoBERT                 .           P06           P08
sel kosong: 5
  - SVM x berita
  - LSTM x ulasan aplikasi
  - LSTM x berita
  - LSTM x media sosial
  - IndoBERT x ulasan aplikasi

--- menilai celah ---
SVM       x berita sejak 2020  lemah: metode lama, kontribusi kecil
LSTM      x ulasan sejak 2021  berisiko: belum terbukti di data Indo
LSTM      x berita sejak 2021  berisiko: belum terbukti di data Indo
LSTM      x medsos sejak 2021  berisiko: belum terbukti di data Indo
IndoBERT  x ulasan sejak 2022  KUAT: baru dan bisa dikerjakan

--- dari celah ke pertanyaan ---
celah  : IndoBERT belum diuji pada ulasan aplikasi (data Indonesia)
RQ1    : Seberapa tinggi F1-score IndoBERT
         pada ulasan aplikasi berbahasa Indonesia?
RQ2    : Apakah selisih F1-nya dengan SVM (P12)
         bermakna secara statistik?
kontrib: hasil pembanding pertama untuk domain ini`,

  proyek: [
    {
      nama: 'Tujuannya waktu tunggu, yang diukur lama hijau (artikel lampu lalu lintas, Fuzzy)',
      isi: `Pendahuluan artikel kelompokku menyebut tujuannya memvalidasi fuzzy dalam **mengurangi waktu tunggu**. Bagian hasilnya melaporkan 59,82 detik, 17,52 detik, dan 35,00 detik. Itu **lama lampu hijau**, bukan waktu tunggu. Angkanya benar, tetapi menjawab pertanyaan yang berbeda.

Ada dua jalan untuk menyambungkannya:

| Pilihan | Yang diubah |
|---|---|
| Ubah pertanyaannya | "Apakah lama hijau mengikuti perubahan kepadatan?" Data yang ada sudah menjawabnya |
| Tambah pengukurannya | Simulasikan kendaraan datang dan pergi, lalu hitung rata-rata detik menunggu |

Cara memeriksanya sebelum mulai: tulis rumusan masalah di kolom kiri, lalu **judul kolom tabel hasil** di kolom kanan. Kalau satuannya tidak cocok, ada yang perlu diganti.`
    },
    {
      nama: 'Celah yang punya alasan (artikel pola pembelian game, Data Mining)',
      isi: `Artikel kelompokku yang lain memberi contoh celah yang lebih kuat. Kalimatnya bukan sekadar "belum ada yang meneliti game". Ia menjelaskan **kenapa** hasil dari toko biasa belum tentu berlaku: game digital tidak punya batas stok, dan yang dibeli adalah lisensi. Alasan itulah yang mengubah sel kosong menjadi celah.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memulai dari judul atau aplikasi yang ingin dibangun, lalu mencari-cari masalahnya belakangan.',
      kenapa: 'Masalah yang dicari belakangan biasanya dipaksakan agar cocok dengan aplikasinya, sehingga latar belakang terasa dibuat-buat dan penguji langsung menanyakan bukti bahwa masalah itu nyata.',
      benar: 'Temukan masalah dan buktinya lebih dulu, lalu turunkan judul dan solusinya dari situ.'
    },
    {
      salah: 'Mengklaim celah dengan kalimat "belum ada yang meneliti X di tempat Y".',
      kenapa: 'Tempat yang berbeda bukan celah dengan sendirinya. Kalau hasil penelitian lain berlaku juga di tempat Y, mengulangnya di sana tidak menambah pengetahuan.',
      benar: 'Jelaskan apa yang membuat konteks Y berbeda, misalnya bahasa, jenis data, atau kebiasaan pengguna, sehingga hasil lama belum tentu berlaku.'
    },
    {
      salah: 'Menulis rumusan masalah yang tidak terukur, seperti "bagaimana merancang sistem yang efektif".',
      kenapa: 'Tanpa ukuran, tidak ada data yang bisa membuktikan jawabannya salah. Akibatnya bab hasil hanya berisi tangkapan layar dan kesimpulan "sistem berjalan dengan baik".',
      benar: 'Sebut variabel yang diukur dan alat ukurnya, misalnya F1-score, waktu respons, atau skor SUS, beserta pembandingnya.'
    },
    {
      salah: 'Membangun aplikasi tanpa tahap evaluasi lalu menyebutnya penelitian.',
      kenapa: 'Dalam Design Science Research, artefak baru bernilai ilmiah setelah dievaluasi terhadap tujuan yang ditetapkan. Aplikasi yang hanya berhasil dijalankan adalah proyek, bukan jawaban atas pertanyaan.',
      benar: 'Rencanakan evaluasinya sejak proposal: apa yang diukur, pada siapa atau data apa, dan dibandingkan dengan apa.'
    },
    {
      salah: 'Tujuan penelitian tidak sejajar dengan rumusan masalah.',
      kenapa: 'Penguji membaca rumusan masalah, tujuan, dan kesimpulan berdampingan. Kalau jumlah atau isinya tidak cocok, terlihat bahwa ada pertanyaan yang tidak pernah dijawab.',
      benar: 'Buat satu tujuan untuk tiap rumusan masalah, lalu pastikan kesimpulan menjawab keduanya dengan urutan yang sama.'
    },
    {
      salah: 'Menganggap semua sel kosong di matriks pustaka sebagai celah yang layak.',
      kenapa: 'Sel bisa kosong karena kombinasinya tidak masuk akal atau metodenya belum terbukti bisa jalan pada jenis data itu. Mengisinya berisiko gagal atau kontribusinya kecil.',
      benar: 'Nilai tiap calon celah dari kebaruan dan kelayakannya, seperti di contoh kode, lalu pilih yang kuat di keduanya.'
    }
  ],

  analogi: `Bayangkan kamu memegang **peta lama sebuah pulau**, dan beberapa bagian peta masih kosong.

Bagian kosong itu menggoda. *"Belum ada yang ke sana, berarti aku penjelajah pertama!"*

Tetapi penjelajah berpengalaman bertanya dulu: **kenapa kosong?**

- Bisa jadi memang belum dijelajahi, dan di sana ada lembah yang subur. **Itu celah yang sesungguhnya.**
- Bisa jadi sudah dijelajahi orang lain, hanya saja kamu belum membaca catatannya. **Itu celah palsu karena kurang membaca.**
- Bisa jadi itu jurang, dan semua orang tahu tidak ada gunanya turun ke sana. **Itu sel kosong yang memang tidak layak diisi.**

**Matriks sintesis** adalah cara menggambar peta itu dari catatan para penjelajah sebelumnya, yaitu artikel-artikel yang kamu baca.

Dan **rumusan masalah** adalah koordinat tujuanmu. "Pergi ke tempat yang bagus" bukan koordinat. "Menuju lembah di utara sungai, lalu mengukur kesuburan tanahnya dibanding lembah selatan" adalah koordinat: orang lain bisa menyusul, memeriksa, dan **membuktikan kalau kamu keliru**.`,

  latihan: [
    'Jelaskan beda topik, masalah, dan judul penelitian, lalu beri contoh ketiganya dari bidang yang kamu minati.',
    'Sebutkan empat bentuk celah penelitian, dan jelaskan kenapa "belum ada yang meneliti di tempat Y" belum tentu celah.',
    'Ubah rumusan masalah "Bagaimana membangun aplikasi presensi yang efektif?" menjadi pertanyaan yang terukur.',
    'Sebutkan enam kegiatan Design Science Research menurut Peffers dkk., dan tunjukkan kegiatan yang paling sering terlewat di skripsi.',
    'Pada contoh kode, kenapa celah "LSTM × berita" dinilai berisiko padahal metodenya sudah lama dikenal?',
    'Buat matriks sintesis dari lima artikel di bidang minatmu, lalu tunjukkan satu calon celah beserta penilaian kebaruan dan kelayakannya.',
    'Tulis satu kalimat kontribusi untuk penelitian yang menjawab RQ1 dan RQ2 pada contoh kode.'
  ]
});

TOPICS.push({
  id: 'metpen-slr',
  judul: 'Tinjauan Pustaka Sistematis (SLR) & PRISMA',
  kategori: 'metpen',
  tag: ['SLR', 'systematic literature review', 'PRISMA 2020', 'Kitchenham', 'snowballing', 'kappa', 'tinjauan pustaka'],
  ringkas: 'Tinjauan pustaka yang bisa diulang orang lain: pencarian, penyaringan, dan alasan keluar-masuknya setiap artikel tercatat.',

  fungsi: `**Membuat Bab 2 yang bisa dipertanggungjawabkan, bukan kumpulan artikel yang kebetulan ditemukan.**

Terpakai di:

- **Bab 2 skripsi** — terutama tabel penelitian terkait dan penentuan celah
- **Artikel SLR** — jenis artikel yang bisa dikerjakan tanpa membangun aplikasi apa pun
- **Menjawab penguji** — *"kenapa artikel ini masuk dan yang itu tidak?"*
- **Mengikuti perkembangan bidang** — protokol yang sama bisa dijalankan ulang tahun depan

Yang paling sering dilupakan: **kriteria inklusi dan eksklusi ditulis sebelum menyaring**, bukan disesuaikan setelah melihat hasilnya.

Kalau kriterianya disusun belakangan, tinjauan itu tidak lagi sistematis. Ia hanya memilih artikel yang mendukung kesimpulan yang sudah diinginkan.`,

  feynman: {
    inti: `Bayangkan dua orang diminta mencari **semua** kunci yang hilang di rumah. Orang pertama berkeliling sesuka hati lalu berkata, "Sudah, ada tiga." Orang kedua mencatat: kamar mandi kosong, dapur satu, garasi belum diperiksa karena terkunci. Jawaban siapa yang bisa kamu percaya?

Tinjauan sistematis adalah cara orang kedua. Yang membuatnya berharga bukan banyaknya temuan, melainkan **catatan tentang apa yang dibuang dan kenapa**. Pembaca boleh tidak setuju dengan pilihanmu, tetapi ia harus bisa melihatnya.`,
    istilah: [
      { awam: 'aturan yang ditulis sebelum mencari', teknis: 'protokol' },
      { awam: 'syarat masuk dan syarat keluar', teknis: 'kriteria inklusi dan eksklusi' },
      { awam: 'gambar corong berisi angka', teknis: 'diagram alir PRISMA' },
      { awam: 'mengikuti jejak dari daftar pustaka', teknis: 'snowballing' },
      { awam: 'dua orang menilai terpisah', teknis: 'kesepakatan antarpenilai (kappa)' }
    ],
    uji: [
      'Kenapa aturan pemilihan harus ditulis sebelum membaca hasil pencarian?',
      'Apa gunanya mencatat artikel yang tidak jadi dipakai?',
      'Di tahap mana duplikat dibuang?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menjalankan SLR kecil dari protokol sampai diagram alir PRISMA, lengkap dengan angka di setiap tahap.',
    alat: ['Akses Scopus, IEEE Xplore, ACM DL, atau Garuda', 'Pengelola pustaka (Zotero/Mendeley)', 'Lembar kerja', 'Python 3'],
    langkah: [
      { judul: 'Tulis protokol lebih dulu',
        isi: `Isinya: pertanyaan penelitian, basis data yang dicari, string pencarian, rentang tahun, kriteria inklusi, kriteria eksklusi, dan cara menilai kualitas.

Simpan dengan tanggal. Protokol yang ditulis sebelum mencari adalah bukti bahwa kamu tidak memilih-milih.` },
      { judul: 'Susun string pencarian dengan PICO atau kata kunci sinonim',
        isi: `Pecah pertanyaan menjadi konsep, lalu gabungkan sinonim dengan OR dan antarkonsep dengan AND.

Contoh: \`("sentiment analysis" OR "opinion mining") AND (review OR ulasan) AND (Indonesian OR "bahasa Indonesia")\`

Uji dulu: artikel penting yang sudah kamu kenal harus ikut muncul. Kalau tidak, stringnya terlalu sempit.` },
      { judul: 'Ekspor semua hasil dan buang duplikat',
        isi: `Ekspor dari setiap basis data ke format RIS atau CSV, satukan di Zotero, lalu buang duplikat.

Cocokkan berdasarkan DOI lebih dulu, lalu judul yang dinormalkan untuk artikel tanpa DOI. Catat berapa duplikat yang dibuang.` },
      { judul: 'Saring judul dan abstrak berdua',
        isi: `Idealnya dua orang menyaring secara terpisah, lalu membandingkan keputusannya dan menghitung kappa.

Perbedaan keputusan dibahas, bukan dihitung suara terbanyak. Pembahasan itu sering memperjelas kriteria yang ternyata ambigu.` },
      { judul: 'Baca teks lengkap, lalu lakukan snowballing',
        isi: `Artikel yang lolos dibaca utuh dan dinilai kualitasnya. Setelah itu periksa daftar pustakanya (*backward*) dan artikel yang mengutipnya (*forward*).

Snowballing menangkap artikel yang terlewat oleh string pencarian.` },
      { judul: 'Gambar diagram alir PRISMA 2020',
        isi: `Isi angka di setiap kotak: ditemukan, duplikat dibuang, disaring, dikeluarkan beserta alasannya, dinilai teks lengkap, dan diikutkan.

Angka di setiap tahap harus bisa dijumlahkan. Kalau tidak cocok, ada artikel yang hilang tanpa catatan.` }
    ],
    cek: [
      'Protokolmu bertanggal lebih awal dari tanggal pencarian',
      'Setiap artikel yang dikeluarkan punya satu alasan dari daftar kriteria eksklusi',
      'Angka di diagram PRISMA saling cocok di setiap tahap',
      'Kappa antarpenyaring dilaporkan, bukan hanya persentase sepakat'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa persentase sepakat menipu',

  konsep: `
**Tinjauan pustaka sistematis** (*systematic literature review*, SLR) adalah tinjauan yang mengikuti protokol tertulis, sehingga orang lain yang mengikuti protokol yang sama akan menemukan kumpulan artikel yang **hampir sama**.

Bedanya dengan tinjauan pustaka biasa:

| Aspek | Tinjauan biasa | SLR |
|---|---|---|
| Pencarian | sesuai yang ditemukan | string dan basis data dicatat |
| Pemilihan | selera penulis | kriteria tertulis sebelum menyaring |
| Alasan keluar | tidak dicatat | dicatat per artikel |
| Bisa diulang | tidak | ya |

**Tiga tahap menurut Kitchenham & Charters (2007)**

1. **Perencanaan** — merumuskan pertanyaan dan menulis protokol
2. **Pelaksanaan** — mencari, menyaring, menilai kualitas, mengekstraksi data, menyintesis
3. **Pelaporan** — menulis hasil, termasuk diagram alir

Pedoman ini paling sering dirujuk untuk SLR di bidang rekayasa perangkat lunak dan informatika.

**PRISMA 2020**

PRISMA (*Preferred Reporting Items for Systematic reviews and Meta-Analyses*) versi 2020 terdiri atas **daftar periksa 27 butir** dan **diagram alir**. Ia lahir di bidang kesehatan, tetapi diagram alirnya kini dipakai luas di artikel SLR informatika.

Diagram alirnya punya tiga tahap besar:

- **Identifikasi** — jumlah rekaman dari tiap basis data, duplikat yang dibuang
- **Penyaringan** — rekaman yang disaring, dikeluarkan, dicari teks lengkapnya, dinilai kelayakannya, beserta alasan keluar
- **Diikutkan** — jumlah studi akhir

**Kriteria inklusi dan eksklusi**

Contoh yang lazim: rentang tahun, bahasa artikel, jenis publikasi (jurnal atau prosiding), studi primer saja, dan kesesuaian topik.

Setiap artikel yang dikeluarkan harus punya **satu alasan** dari daftar itu. Ini yang membuat diagram PRISMA bisa diperiksa.

**Snowballing**

Wohlin (2014) menyusun pedoman *snowballing*: menelusuri daftar pustaka artikel yang sudah diikutkan (*backward*) dan artikel yang mengutipnya (*forward*), lalu mengulanginya sampai tidak ada artikel baru. Snowballing bisa menjadi pelengkap string pencarian, atau bahkan cara utama mencari.

**Kesepakatan antarpenyaring**

Kalau dua orang menyaring, kesepakatan mereka dilaporkan dengan **Cohen's kappa**, bukan sekadar persentase sepakat. Tafsiran yang lazim (Landis & Koch, 1977): 0,41–0,60 sedang, 0,61–0,80 cukup kuat (*substantial*), di atas 0,80 hampir sempurna.

**Ancaman validitas**

Bagian ini wajib ada di artikel SLR: basis data yang tidak tercakup, bias bahasa, string yang mungkin melewatkan istilah lain, dan subjektivitas penilaian kualitas. Menuliskannya bukan kelemahan, melainkan tanda bahwa penulisnya paham batas hasilnya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# KENAPA KAPPA, BUKAN PERSENTASE SEPAKAT?
#
# Dua penyaring melempar koin untuk tiap abstrak.
# Mereka TIDAK membaca apa pun, tetapi tetap
# sepakat sekitar separuh waktu.
#
#   po = proporsi sepakat sungguhan
#   pe = proporsi sepakat yang diharapkan
#        dari kebetulan saja
#
#   kappa = (po - pe) / (1 - pe)
#
#   kappa = 1 -> sepakat sempurna
#   kappa = 0 -> sepakatnya tidak lebih baik
#                dari lempar koin
`,
      penjelasan: `
Persentase sepakat terdengar meyakinkan, tetapi ia menyembunyikan satu hal: **sebagian kesepakatan terjadi karena kebetulan**.

Bayangkan dua penyaring yang malas. Mereka tidak membaca abstrak sama sekali, hanya melempar koin. Karena masing-masing memilih "masuk" separuh waktu, mereka tetap akan **sepakat sekitar 50%**, tanpa memahami apa pun.

Jadi kesepakatan 85% tidak berarti 85% dari pemahaman. Sebagian dari angka itu adalah **lantai kebetulan**.

Kappa mengukur **seberapa jauh kesepakatan berada di atas lantai itu**, dibandingkan dengan jarak maksimum yang mungkin.

Di contoh kode, dua penyaring sepakat pada 17 dari 20 abstrak (po = 0,85). Penyaring A memilih "masuk" 11 kali (0,55) dan B 10 kali (0,50), sehingga kesepakatan karena kebetulan pe = 0,55 × 0,50 + 0,45 × 0,50 = 0,50.

Jaraknya dari lantai: 0,85 − 0,50 = 0,35. Jarak maksimum: 1 − 0,50 = 0,50. Kappa = 0,35 / 0,50 = **0,70**.

Angka 0,70 masih "cukup kuat" menurut Landis & Koch. Tetapi kesannya jauh lebih jujur daripada "85% sepakat".

Dan perbedaannya makin besar kalau satu kelas sangat dominan. Kalau 95% abstrak jelas keluar, dua penyaring yang selalu menjawab "keluar" akan sepakat 95% dengan kappa mendekati nol, karena mereka tidak pernah benar-benar memutuskan apa pun.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Tinjauan pustaka sistematis: dari hasil
# pencarian ke angka diagram alir PRISMA 2020
# (catatan penyaringan REKAAN untuk latihan)
# ============================================
import re

HASIL = [
    # (sumber, doi, judul, tahun, bahasa, jenis)
    ("Scopus", "10.1/a1", "Sentiment Analysis of App Reviews Using IndoBERT", 2023, "en", "jurnal"),
    ("Garuda", "10.1/a1", "Sentiment analysis of app reviews using IndoBERT.", 2023, "en", "jurnal"),
    ("Scopus", "10.1/a2", "SVM for Indonesian Tweet Classification", 2021, "en", "jurnal"),
    ("IEEE",   "10.1/a3", "A Survey of Transformer Models", 2022, "en", "survei"),
    ("Garuda", "",        "Klasifikasi Ulasan Aplikasi dengan Naive Bayes", 2019, "id", "jurnal"),
    ("Scopus", "10.1/a5", "Deep Learning for Image Captioning", 2022, "en", "jurnal"),
    ("IEEE",   "10.1/a6", "IndoBERT Fine-Tuning for Product Reviews", 2024, "en", "prosiding"),
    ("Garuda", "",        "Klasifikasi ulasan aplikasi dengan Naive Bayes", 2019, "id", "jurnal"),
    ("Scopus", "10.1/a8", "Sentiment of Hotel Reviews in Indonesian", 2017, "en", "jurnal"),
    ("IEEE",   "10.1/a9", "LSTM and SVM Comparison on Indonesian Reviews", 2022, "en", "prosiding"),
]


def kunci(r):
    """Kunci duplikat: DOI kalau ada, kalau tidak judul yang dinormalkan."""
    if r[1]:
        return "doi:" + r[1].lower()
    return "judul:" + re.sub(r"[^a-z0-9]", "", r[2].lower())


# --------------------------------------------
# 1. Buang duplikat antar-basis data
# --------------------------------------------
unik, lihat = [], set()
for r in HASIL:
    k = kunci(r)
    if k not in lihat:
        lihat.add(k)
        unik.append(r)
print("--- tahap identifikasi ---")
print("rekaman ditemukan     :", len(HASIL))
print("duplikat dibuang      :", len(HASIL) - len(unik))
print("rekaman disaring      :", len(unik))
print()

# --------------------------------------------
# 2. Kriteria inklusi/eksklusi DITULIS DULU,
#    baru diterapkan -- bukan sebaliknya
# --------------------------------------------
def alasan_keluar(r):
    _, _, judul, tahun, _, jenis = r
    j = judul.lower()
    if tahun < 2019:
        return "terbit sebelum 2019"
    if jenis == "survei":
        return "bukan studi primer"
    if not any(w in j for w in ("review", "ulasan", "tweet")):
        return "di luar topik"
    return None

print("--- tahap penyaringan judul/abstrak ---")
masuk = []
for r in unik:
    a = alasan_keluar(r)
    print(f"  {'KELUAR' if a else 'masuk '}  {r[2][:34]:<34}  {a or ''}".rstrip())
    if not a:
        masuk.append(r)
print("dikeluarkan           :", len(unik) - len(masuk))
print("studi diikutkan       :", len(masuk))
print()

# --------------------------------------------
# 3. Dua penyaring independen: seberapa sepakat?
#    Cohen's kappa = (po - pe) / (1 - pe)
# --------------------------------------------
A = [1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1]
B = [1, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 1, 1, 1, 0, 0, 1, 0, 1, 0]
n = len(A)
po = sum(a == b for a, b in zip(A, B)) / n
pa, pb = sum(A) / n, sum(B) / n
pe = pa * pb + (1 - pa) * (1 - pb)
kappa = (po - pe) / (1 - pe)
print("--- kesepakatan dua penyaring (20 abstrak) ---")
print(f"sepakat (po)          : {po:.2f}")
print(f"sepakat karena untung : {pe:.2f}")
print(f"Cohen's kappa         : {kappa:.2f}")
print("persentase sepakat terlihat", f"{po:.0%},",
      "tapi kappa yang jujur", f"{kappa:.2f}")`
  },

  output: `--- tahap identifikasi ---
rekaman ditemukan     : 10
duplikat dibuang      : 2
rekaman disaring      : 8

--- tahap penyaringan judul/abstrak ---
  masuk   Sentiment Analysis of App Reviews
  masuk   SVM for Indonesian Tweet Classific
  KELUAR  A Survey of Transformer Models      bukan studi primer
  masuk   Klasifikasi Ulasan Aplikasi dengan
  KELUAR  Deep Learning for Image Captioning  di luar topik
  masuk   IndoBERT Fine-Tuning for Product R
  KELUAR  Sentiment of Hotel Reviews in Indo  terbit sebelum 2019
  masuk   LSTM and SVM Comparison on Indones
dikeluarkan           : 3
studi diikutkan       : 5

--- kesepakatan dua penyaring (20 abstrak) ---
sepakat (po)          : 0.85
sepakat karena untung : 0.50
Cohen's kappa         : 0.70
persentase sepakat terlihat 85%, tapi kappa yang jujur 0.70`,

  proyek: [
    {
      nama: 'Folder jurnalku, dijadikan diagram alir (artikel lampu lalu lintas, Fuzzy)',
      isi: `Waktu menulis artikel lampu lalu lintas, kami mengunduh jurnal ke satu folder. Untuk catatan ini aku mencocokkan isi folder itu dengan daftar pustakanya:

| Tahap | Jumlah |
|---|---|
| Berkas PDF di folder | 26 |
| Duplikat | −1 |
| Artikel unik | 25 |
| Tidak masuk daftar pustaka | −5 |
| **Dipakai** | **20** |

Duplikatnya menarik. Judul dan penulisnya sama persis, tetapi nama berkasnya berbeda, dan isinya tidak sama persis byte demi byte. Memeriksa kesamaan berkas secara otomatis tidak menemukannya. Yang menemukannya adalah **membaca judul**. Karena itu, duplikat di tinjauan sistematis dicari lewat DOI atau judul, bukan lewat nama berkas.

Bagian yang hilang adalah baris keempat. Lima artikel tidak dipakai, dan **alasannya tidak pernah dicatat**. Salah satunya bahkan sangat dekat dengan topik kami: simulasi lampu lalu lintas dengan fuzzy Mamdani. Mungkin alasannya bagus, tetapi sekarang tidak ada yang bisa tahu, termasuk aku.

Obatnya murah. Satu tabel dengan kolom judul, sumber, tanggal unduh, dipakai atau tidak, dan alasannya. Diisi saat mengunduh, bukan di akhir. Untuk tugas kuliah biasa, folder saja sudah wajar. Untuk skripsi, tabel itu menjadi separuh pekerjaan bab dua.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyusun kriteria inklusi dan eksklusi setelah melihat hasil pencarian.',
      kenapa: 'Kriteria yang disesuaikan dengan hasil cenderung meloloskan artikel yang mendukung kesimpulan yang diinginkan. Tinjauannya kehilangan sifat sistematis karena orang lain tidak bisa mengulang keputusan yang dibuat berdasarkan selera.',
      benar: 'Tulis kriteria di protokol bertanggal sebelum mencari, dan catat setiap perubahan protokol beserta alasannya.'
    },
    {
      salah: 'Hanya mencari di satu basis data, misalnya Google Scholar saja.',
      kenapa: 'Setiap basis data punya cakupan dan algoritma pencarian sendiri. Google Scholar juga tidak menjamin hasil yang sama bila pencarian diulang, sehingga sulit dipakai sebagai satu-satunya sumber yang bisa direplikasi.',
      benar: 'Gunakan beberapa basis data yang relevan, misalnya Scopus, IEEE Xplore, ACM DL, dan Garuda untuk artikel Indonesia, lalu lengkapi dengan snowballing.'
    },
    {
      salah: 'Membuang duplikat hanya berdasarkan judul yang sama persis.',
      kenapa: 'Judul yang sama sering berbeda huruf kapital, tanda baca, atau spasi antar-basis data, sehingga duplikat lolos dan jumlah studi menggelembung.',
      benar: 'Cocokkan DOI lebih dulu, lalu judul yang dinormalkan (huruf kecil, tanpa tanda baca) untuk rekaman tanpa DOI, seperti fungsi kunci di contoh kode.'
    },
    {
      salah: 'Melaporkan kesepakatan antarpenyaring sebagai persentase saja.',
      kenapa: 'Sebagian kesepakatan terjadi karena kebetulan. Persentase tinggi bisa menyembunyikan kesepakatan yang sebenarnya lemah, terutama kalau satu keputusan sangat dominan.',
      benar: 'Laporkan Cohen\'s kappa beserta tafsirannya, dan jelaskan bagaimana perbedaan keputusan diselesaikan.'
    },
    {
      salah: 'Angka di diagram alir PRISMA tidak bisa dijumlahkan.',
      kenapa: 'Kalau jumlah yang dikeluarkan ditambah yang diikutkan tidak sama dengan jumlah yang disaring, berarti ada artikel yang hilang tanpa catatan. Penelaah jurnal biasanya memeriksa hal ini lebih dulu.',
      benar: 'Hitung ulang setiap kotak dari catatan penyaringan, bukan dari ingatan, dan pastikan setiap tahap saling cocok.'
    },
    {
      salah: 'Menganggap SLR cukup dengan merangkum isi artikel satu per satu.',
      kenapa: 'Rangkuman per artikel tidak menjawab pertanyaan penelitian. Nilai SLR ada di sintesis: pola, perbandingan, dan celah yang terlihat dari kumpulan artikel.',
      benar: 'Kelompokkan temuan menurut pertanyaan penelitian, lalu tampilkan dalam tabel atau matriks yang memperlihatkan pola dan celah.'
    }
  ],

  analogi: `Bayangkan kamu diminta **menilai warung bakso terenak di kotamu**.

**Cara biasa:** kamu mencoba warung yang kebetulan kamu lewati, ditambah rekomendasi teman. Hasilnya mungkin benar, tetapi orang lain tidak bisa memeriksanya. Mungkin warung terbaik justru ada di jalan yang tidak pernah kamu lewati.

**Cara sistematis:** sebelum mencicipi apa pun, kamu menulis aturan.

- Sumber daftar warung: Google Maps, GoFood, dan grup kuliner kota
- Syarat masuk: buka setiap hari, menjual bakso urat, harga di bawah 30 ribu
- Cara menilai: kuah, daging, harga, masing-masing skala 1–5
- Penilai: dua orang, mencicipi terpisah

Lalu kamu mencatat: 140 warung ditemukan, 25 tercatat dua kali di aplikasi berbeda, 60 tidak menjual bakso urat, 30 tutup di hari Senin, sisanya 25 warung dinilai.

Itulah **diagram alir PRISMA**.

Siapa pun bisa memakai aturanmu, mengulanginya, dan **mendapat daftar yang hampir sama**. Kalau hasil akhirnya berbeda, kalian bisa menunjuk tepat di tahap mana perbedaannya muncul.

Dan kalau dua penilai sepakat 85%, itu belum tentu hebat. Kalau 80% warung memang jelas biasa saja, menjawab "biasa" terus-menerus pun sudah menghasilkan banyak kesepakatan. Kappa adalah cara menghitung seberapa sepakat kalian **di luar yang memang sudah jelas**.`,

  latihan: [
    'Jelaskan tiga perbedaan utama SLR dengan tinjauan pustaka biasa.',
    'Sebutkan tiga tahap SLR menurut Kitchenham & Charters beserta kegiatan di tiap tahap.',
    'Susun string pencarian untuk pertanyaan "metode apa yang dipakai untuk mendeteksi berita palsu berbahasa Indonesia?"',
    'Tuliskan lima kriteria inklusi atau eksklusi untuk pertanyaan di soal sebelumnya.',
    'Dari output contoh kode, berapa rekaman yang disaring dan berapa yang diikutkan, dan apa saja alasan keluarnya?',
    'Dua penyaring sepakat pada 90 dari 100 abstrak, dan masing-masing memilih "masuk" pada 10% abstrak. Hitung kappa-nya dan jelaskan kenapa jauh lebih kecil dari 90%.',
    'Jelaskan beda backward dan forward snowballing, serta kenapa keduanya berguna walaupun string pencarian sudah disusun teliti.',
    'Sebutkan tiga ancaman validitas yang perlu ditulis di artikel SLR.'
  ]
});

TOPICS.push({
  id: 'metpen-eksperimen',
  judul: 'Desain Eksperimen di Informatika',
  kategori: 'metpen',
  tag: ['eksperimen', 'baseline', 'data leakage', 'validasi silang', 'ablation', 'benih acak', 'ancaman validitas'],
  ringkas: 'Tiga jebakan yang paling sering membuat klaim "metodeku lebih baik" runtuh di sidang: tanpa baseline, satu kali uji, dan kebocoran data.',

  fungsi: `**Merancang pengujian supaya selisih yang kamu laporkan memang berasal dari metodemu, bukan dari kebetulan atau kesalahan prosedur.**

Terpakai di:

- **Skripsi berbasis model** — klasifikasi, rekomendasi, deteksi, peramalan
- **Membandingkan algoritma** — tugas Data Mining, Kecerdasan Buatan, Logika Fuzzy
- **Pengujian kinerja sistem** — waktu respons, beban server, penggunaan memori
- **Membaca artikel dengan kritis** — banyak klaim "akurasi 99%" runtuh begitu desainnya diperiksa

Yang paling menyelamatkan: **tentukan baseline dan cara membagi data sebelum mulai bereksperimen.**

Keputusan yang diambil setelah melihat hasil uji hampir selalu, tanpa sengaja, membuat hasilnya tampak lebih baik daripada kenyataannya.`,

  feynman: {
    inti: `Kamu bilang obat flumu manjur karena sembuh dalam tujuh hari. Temanmu yang tidak minum obat juga sembuh dalam tujuh hari. Obatnya manjur atau tidak? Tanpa teman itu, kamu tidak akan pernah tahu.

Eksperimen selalu berisi dua pertanyaan: **dibandingkan dengan apa**, dan **kalau diulang apakah hasilnya tetap sama**? Lalu ada satu kejujuran tambahan: jangan mengintip soal ujian sebelum ujian.`,
    istilah: [
      { awam: 'teman yang tidak minum obat', teknis: 'baseline / kelompok kontrol' },
      { awam: 'mengubah satu hal saja', teknis: 'variabel bebas dan variabel kontrol' },
      { awam: 'mengintip soal ujian', teknis: 'kebocoran data (data leakage)' },
      { awam: 'nomor kocokan yang bisa diulang', teknis: 'benih acak (seed)' },
      { awam: 'mencabut satu bahan, lihat rasanya', teknis: 'studi ablasi' }
    ],
    uji: [
      'Kenapa satu angka akurasi belum cukup untuk dilaporkan?',
      'Apa yang terjadi kalau data yang sama muncul di data latih dan data uji?',
      'Kenapa pembanding harus dinilai dengan ukuran yang sama persis?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang eksperimen yang adil: ada baseline, pembagian data yang bersih, pengulangan, dan laporan yang jujur.',
    alat: ['Python 3', 'Dataset tugas Data Mining atau KB yang pernah kamu pakai', 'Lembar kerja untuk mencatat hasil'],
    langkah: [
      { judul: 'Tulis variabelnya',
        isi: `**Variabel bebas**: yang sengaja kamu ubah, misalnya metode atau nilai parameter.

**Variabel terikat**: yang diukur, misalnya F1-score atau waktu respons.

**Variabel kontrol**: yang harus sama untuk semua perlakuan, misalnya data, pembagian data, perangkat keras, dan praproses.` },
      { judul: 'Pilih baseline yang jujur',
        isi: `Minimal dua: **tebakan paling sederhana** (selalu kelas mayoritas, rata-rata, produk terlaris) dan **metode yang sudah umum dipakai**.

Kalau metodemu tidak mengalahkan tebakan paling sederhana, itu temuan penting, bukan aib.` },
      { judul: 'Bagi data sebelum menyentuhnya',
        isi: `Pisahkan data **latih, validasi, dan uji**, atau pakai validasi silang berstrata. Simpan data uji dan **jangan dilihat** sampai model final dipilih.

Normalisasi, pemilihan fitur, dan penyeimbangan kelas dihitung dari data latih saja.` },
      { judul: 'Ulangi dengan beberapa benih acak',
        isi: `Jalankan setiap konfigurasi dengan beberapa benih acak atau beberapa fold, lalu laporkan **rata-rata dan simpangan bakunya**.

Satu angka dari satu kali jalan tidak bisa membedakan metode yang lebih baik dari yang kebetulan beruntung.` },
      { judul: 'Lakukan ablation',
        isi: `Kalau metodemu terdiri atas beberapa komponen, buang satu per satu dan ukur penurunannya.

Ablation menjawab pertanyaan penguji: *"bagian mana dari metodemu yang sebenarnya berpengaruh?"*` },
      { judul: 'Tulis ancaman validitas',
        isi: `Sebutkan dengan jujur: data dari satu sumber saja, label dibuat sendiri, parameter baseline tidak dituning sebaik metode usulan, dan seterusnya.

Bagian ini menunjukkan bahwa kamu tahu batas berlakunya hasilmu.` }
    ],
    cek: [
      'Ada minimal satu baseline sederhana di tabel hasil',
      'Data uji tidak pernah dipakai untuk memilih parameter atau fitur',
      'Hasil dilaporkan sebagai rata-rata dan simpangan baku dari beberapa kali jalan',
      'Ada paragraf ancaman validitas di bab hasil atau pembahasan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa satu kali uji itu lotre',

  konsep: `
**Eksperimen** adalah pengujian yang sengaja mengubah satu hal (variabel bebas) sambil menjaga hal lain tetap sama (variabel kontrol), lalu mengukur akibatnya (variabel terikat).

Kalau lebih dari satu hal berubah sekaligus, kamu tidak bisa tahu mana yang menyebabkan selisihnya.

**Baseline**

Baseline adalah pembanding yang membuat angkamu punya makna. Akurasi 94% terdengar hebat sampai kamu tahu bahwa **selalu menebak kelas mayoritas pun menghasilkan 94%**.

Jenis baseline yang lazim:

- **Tebakan trivial** — kelas mayoritas, nilai rata-rata, acak berstrata
- **Metode standar** — yang paling sering dipakai di pustaka untuk masalah yang sama
- **Hasil penelitian terdahulu** — hanya adil kalau data dan cara ukurnya sama

**Pembagian data**

| Bagian | Dipakai untuk |
|---|---|
| Latih | membangun model |
| Validasi | memilih parameter dan fitur |
| Uji | mengukur sekali di akhir |

Validasi silang *k-fold* membagi data menjadi *k* bagian dan bergantian menjadikan tiap bagian sebagai data uji. Untuk kelas yang tidak seimbang, pakai versi **berstrata** agar proporsi kelas di tiap fold sama.

**Kebocoran data** (*data leakage*)

Kebocoran terjadi kalau informasi dari data uji ikut masuk ke proses pelatihan. Bentuk yang paling sering:

- **Praproses sebelum membagi** — normalisasi, pemilihan fitur, atau SMOTE dihitung dari seluruh data
- **Duplikat** — contoh yang sama atau hampir sama muncul di data latih dan uji
- **Kebocoran waktu** — memprediksi masa lalu dengan data masa depan, misalnya pembagian acak pada data deret waktu
- **Fitur bocoran** — fitur yang baru tersedia setelah label diketahui
- **Memilih parameter di data uji** — data uji berubah fungsi menjadi data validasi

Gejalanya mudah dikenali: **hasil di skripsi sangat bagus, lalu anjlok saat dipakai pada data baru.**

**Pengulangan dan benih acak**

Banyak algoritma memakai keacakan: inisialisasi bobot, pengacakan data, pemilihan fold. Hasil satu kali jalan bisa berbeda beberapa poin persen dari jalan berikutnya **tanpa ada yang berubah**. Laporkan rata-rata dan simpangan baku dari beberapa kali jalan.

**Ablation study**

Membuang satu komponen metode lalu mengukur ulang. Kalau F1 tidak turun saat komponen itu dibuang, komponen itu tidak berjasa, seberapa pun canggih kedengarannya.

**Ancaman validitas**

Literatur eksperimen rekayasa perangkat lunak membaginya menjadi empat:

- **Internal** — apakah selisihnya benar-benar disebabkan perlakuan?
- **Eksternal** — apakah hasilnya berlaku di data atau tempat lain?
- **Konstruk** — apakah yang diukur benar mewakili yang dimaksud?
- **Kesimpulan** — apakah uji statistiknya tepat dan datanya cukup?
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# KENAPA SATU KALI UJI PADA 100 CONTOH ITU LOTRE
#
# Metode yang benar 80% diuji pada 100 contoh.
# Banyaknya jawaban benar mengikuti sebaran binomial:
#
#   simpangan baku = sqrt(n * p * (1 - p))
#                  = sqrt(100 * 0.8 * 0.2)
#                  = 4 contoh  (= 4 poin persen)
#
# Selisih dua metode yang SAMA kuatnya punya
# simpangan baku sqrt(2) * 4 ~ 5.7 poin persen.
#
# Artinya selisih 5 poin persen pada SATU kali uji
# masih sangat wajar terjadi karena kebetulan saja.
`,
      penjelasan: `
Ini alasan matematis di balik jebakan kedua pada contoh kode.

Setiap contoh uji ibarat **satu lemparan koin yang berat sebelah**: benar dengan peluang 0,8, salah dengan peluang 0,2. Banyaknya jawaban benar dari 100 lemparan tidak selalu tepat 80. Ia berfluktuasi di sekitar 80 dengan simpangan baku **4 contoh**, atau 4 poin persen.

Sekarang bandingkan dua metode yang **sama persis kekuatannya**. Selisih akurasinya juga berfluktuasi, dan karena dua sumber acak dijumlahkan, simpangan bakunya menjadi **sekitar 5,7 poin persen**.

Itulah yang terlihat di keluaran: dua metode yang sama-sama benar 80%, diuji sepuluh kali, menghasilkan selisih dari **−13 sampai +5 poin persen**. Kalau kamu kebetulan hanya menjalankan benih 3, kamu akan menulis "metode B unggul 13 poin" di skripsi, padahal kekuatannya identik.

Dua cara memperkecil lotre ini:

- **Perbanyak data uji.** Simpangan baku menyusut sebanding dengan akar banyaknya data. Data uji empat kali lebih banyak memperkecil fluktuasi menjadi separuh.
- **Ulangi dan uji secara statistik.** Jalankan beberapa benih atau fold, lalu bandingkan dengan uji statistik yang sesuai, yang dibahas di topik berikutnya.

Dan satu cara yang **salah**: menjalankan berkali-kali lalu melaporkan benih yang hasilnya paling bagus. Itu bukan eksperimen, melainkan memilih tiket lotre yang menang setelah undiannya diumumkan.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Desain eksperimen: tiga jebakan yang membuat
# "metodeku lebih baik" ternyata tidak terbukti
# (simulasi dengan bilangan acak berbenih)
# ============================================
import random
import statistics as st

# --------------------------------------------
# 1. Tanpa baseline, akurasi 95% bisa berarti
#    model tidak belajar apa-apa
# --------------------------------------------
rng = random.Random(7)
label = [1 if rng.random() < 0.05 else 0 for _ in range(1000)]
positif = sum(label)

tebak_mayoritas = [0] * len(label)       # selalu jawab "negatif"
benar = sum(t == y for t, y in zip(tebak_mayoritas, label))
print("--- jebakan 1: tanpa baseline ---")
print("data uji              :", len(label), "contoh,",
      positif, "positif")
print(f"akurasi tebak negatif : {benar / len(label):.1%}")
print("recall kelas positif  : 0 dari", positif, "(0.0%)")
print("=> laporkan baseline mayoritas & F1/recall, bukan akurasi")
print()

# --------------------------------------------
# 2. Satu kali uji pada data kecil itu lotre.
#    Dua metode yang SAMA kuatnya (benar 80%)
#    diuji pada 100 contoh, diulang 10 benih.
# --------------------------------------------
def uji_sekali(peluang_benar, n, benih):
    r = random.Random(benih)
    return sum(r.random() < peluang_benar for _ in range(n)) / n

print("--- jebakan 2: satu benih acak saja ---")
selisih = []
for benih in range(10):
    a = uji_sekali(0.80, 100, benih)
    b = uji_sekali(0.80, 100, 1000 + benih)
    selisih.append(a - b)
    print(f"benih {benih}: A={a:.2f} B={b:.2f} selisih={a - b:+.2f}")
print(f"selisih terbesar      : {max(selisih):+.2f}")
print(f"selisih terkecil      : {min(selisih):+.2f}")
print(f"rata-rata selisih     : {st.mean(selisih):+.3f}")
print("=> kekuatan sama, tapi satu benih bisa 'membuktikan'",)
print("   A unggul atau kalah beberapa poin persen")
print()

# --------------------------------------------
# 3. Kebocoran data: menormalkan SEBELUM
#    membagi latih/uji membuat data uji ikut
#    menentukan skala yang dipakai model
# --------------------------------------------
rng = random.Random(3)
latih = [rng.gauss(50, 5) for _ in range(80)]
uji = [rng.gauss(50, 5) for _ in range(19)] + [400.0]  # satu pencilan

def minmax(x, lo, hi):
    return (x - lo) / (hi - lo)

lo_bocor, hi_bocor = min(latih + uji), max(latih + uji)
lo_benar, hi_benar = min(latih), max(latih)
print("--- jebakan 3: normalisasi sebelum dibagi ---")
print(f"skala bocor (latih+uji) : {lo_bocor:.1f} .. {hi_bocor:.1f}")
print(f"skala benar (latih saja): {lo_benar:.1f} .. {hi_benar:.1f}")
x = latih[0]
print(f"contoh latih {x:.1f} -> bocor {minmax(x, lo_bocor, hi_bocor):.3f}"
      f" | benar {minmax(x, lo_benar, hi_benar):.3f}")
print("=> statistik praproses dihitung dari data latih saja,")
print("   lalu diterapkan ke data uji")`
  },

  output: `--- jebakan 1: tanpa baseline ---
data uji              : 1000 contoh, 58 positif
akurasi tebak negatif : 94.2%
recall kelas positif  : 0 dari 58 (0.0%)
=> laporkan baseline mayoritas & F1/recall, bukan akurasi

--- jebakan 2: satu benih acak saja ---
benih 0: A=0.70 B=0.77 selisih=-0.07
benih 1: A=0.80 B=0.78 selisih=+0.02
benih 2: A=0.75 B=0.74 selisih=+0.01
benih 3: A=0.71 B=0.84 selisih=-0.13
benih 4: A=0.77 B=0.78 selisih=-0.01
benih 5: A=0.77 B=0.74 selisih=+0.03
benih 6: A=0.79 B=0.84 selisih=-0.05
benih 7: A=0.82 B=0.81 selisih=+0.01
benih 8: A=0.82 B=0.84 selisih=-0.02
benih 9: A=0.85 B=0.80 selisih=+0.05
selisih terbesar      : +0.05
selisih terkecil      : -0.13
rata-rata selisih     : -0.016
=> kekuatan sama, tapi satu benih bisa 'membuktikan'
   A unggul atau kalah beberapa poin persen

--- jebakan 3: normalisasi sebelum dibagi ---
skala bocor (latih+uji) : 32.0 .. 400.0
skala benar (latih saja): 38.0 .. 59.5
contoh latih 50.5 -> bocor 0.050 | benar 0.581
=> statistik praproses dihitung dari data latih saja,
   lalu diterapkan ke data uji`,

  proyek: [
    {
      nama: 'Satu kocokan data bisa berbohong (klasifikasi iris, Praktikum Kecerdasan Buatan)',
      isi: `Praktikumku membagi 150 data iris menjadi 120 latih dan 30 uji dengan satu benih acak. Untuk catatan ini aku mengulang pembagian itu dengan **200 benih** pada tiga metode sederhana:

| Metode | Rata-rata | Terendah | Tertinggi |
|---|---|---|---|
| Tebak kelas terbanyak | 26,1% | 16,7% | 33,3% |
| Pusat terdekat | 91,6% | 76,7% | 100% |
| Naive Bayes | 94,7% | 83,3% | 100% |
| Tetangga terdekat | 95,4% | 86,7% | 100% |

Dengan 34 benih dari 200, tetangga terdekat mendapat **100%**. Dengan benih yang sial, 86,7%. Metodenya sama, datanya sama. Melaporkan satu angka saja berarti melaporkan keberuntungan kocokannya.

Baris pertama juga punya kejutan. Dengan tiga kelas yang seimbang, orang mengira tebakannya benar 33%. Nyatanya hanya 26%, karena kelas yang **kebanyakan** di data latih pasti **kekurangan** di data uji.

Ada juga kebocoran kecil bawaan. Berkas \`iris.data\` berisi baris yang sama persis lebih dari sekali. Di **68%** pembagian acak, sedikitnya satu data uji punya kembaran di data latih. Pengaruhnya kecil untuk iris, tetapi kebiasaan memeriksa baris ganda sebelum membagi data sangat berguna di dataset lain.`
    },
    {
      nama: 'Pembanding harus dinilai dengan ukuran yang sama (artikel lampu lalu lintas, Fuzzy)',
      isi: `Artikel kelompokku menyebut lampu tetap 30 detik gagal menghabiskan antrean 70 kendaraan. Itu benar. Tetapi ukuran yang sama belum dipakai pada fuzzy. Andaikan satu kendaraan lewat setiap 2 detik:

| Pengatur | Lama hijau | Kendaraan lewat dari 70 |
|---|---|---|
| Tetap | 30 detik | 15 |
| Fuzzy | 59,82 detik | sekitar 30 |

Fuzzy meloloskan dua kali lebih banyak, dan itu kemajuan yang nyata. Tetapi keduanya **sama-sama tidak menghabiskan** antreannya. Kalimat yang adil adalah "dua kali lebih banyak kendaraan lewat", lalu diikuti berapa lama jalur simpang menunggu sebagai gantinya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Melaporkan akurasi tanpa baseline, terutama pada data yang kelasnya tidak seimbang.',
      kenapa: 'Pada data dengan 5,8% kelas positif, menebak "negatif" untuk semua contoh sudah menghasilkan akurasi 94,2% tanpa belajar apa pun. Akurasi tinggi tanpa pembanding tidak membuktikan model berguna.',
      benar: 'Selalu sertakan baseline kelas mayoritas, dan laporkan precision, recall, dan F1 untuk kelas yang penting.'
    },
    {
      salah: 'Menormalkan, memilih fitur, atau menyeimbangkan kelas dengan SMOTE sebelum membagi data.',
      kenapa: 'Statistik yang dihitung dari seluruh data membawa informasi data uji ke dalam pelatihan. Di contoh kode, satu pencilan di data uji mengubah skala sehingga nilai latih 50,5 menjadi 0,050, padahal seharusnya 0,581.',
      benar: 'Bagi data lebih dulu, hitung parameter praproses dari data latih saja, lalu terapkan parameter yang sama ke data uji. Di scikit-learn, bungkus langkah-langkahnya dalam Pipeline.'
    },
    {
      salah: 'Menjalankan eksperimen sekali, atau beberapa kali lalu melaporkan hasil terbaik.',
      kenapa: 'Fluktuasi acak pada data uji kecil bisa mencapai beberapa poin persen. Memilih hasil terbaik dari beberapa kali jalan membuat selisih kebetulan tampak seperti keunggulan metode.',
      benar: 'Tetapkan banyaknya pengulangan sebelum mulai, laporkan rata-rata dan simpangan baku dari semuanya, lalu uji selisihnya secara statistik.'
    },
    {
      salah: 'Memilih parameter dengan melihat hasil pada data uji.',
      kenapa: 'Begitu data uji dipakai untuk memilih, ia ikut "dilatih" secara tidak langsung, sehingga angka akhirnya terlalu optimis dan tidak lagi mencerminkan kinerja pada data baru.',
      benar: 'Pilih parameter dengan data validasi atau validasi silang bersarang (nested cross-validation), dan sentuh data uji sekali saja di akhir.'
    },
    {
      salah: 'Mengacak dan membagi data deret waktu secara acak.',
      kenapa: 'Pembagian acak membuat model dilatih dengan data dari masa depan untuk memprediksi masa lalu. Hasil ujinya terlalu bagus dan tidak mungkin tercapai saat sistem dipakai sungguhan.',
      benar: 'Bagi menurut waktu: latih pada periode awal, uji pada periode sesudahnya, atau pakai validasi silang bergulir (time series split).'
    },
    {
      salah: 'Menuning metode usulan dengan teliti tetapi memakai parameter bawaan untuk baseline.',
      kenapa: 'Selisih yang muncul bisa berasal dari usaha penyetelan yang tidak seimbang, bukan dari keunggulan metode. Penelaah jurnal sering menanyakan hal ini.',
      benar: 'Beri baseline kesempatan penyetelan yang setara, atau tulis ketimpangan itu dengan jujur di bagian ancaman validitas.'
    }
  ],

  analogi: `Bayangkan kamu ingin membuktikan bahwa **sepatu lari barumu membuatmu lebih cepat**.

**Tanpa baseline**: kamu lari 5 km dalam 30 menit dengan sepatu baru, lalu bilang sepatunya hebat. Tetapi berapa waktumu dengan sepatu lama? Kalau juga 30 menit, sepatunya tidak berjasa apa-apa. Waktu 30 menit hanya bermakna kalau ada pembandingnya.

**Satu kali uji**: kamu mencoba sepatu lama hari Senin dan sepatu baru hari Selasa. Selasa ternyata 2 menit lebih cepat. Tetapi hari Senin kamu kurang tidur, dan hari Selasa anginnya bertiup dari belakang. Satu kali lari tidak bisa memisahkan pengaruh sepatu dari pengaruh hari. **Lari sepuluh kali dengan masing-masing sepatu** dan bandingkan rata-ratanya.

**Kebocoran data**: sebelum lomba, pelatihmu memberi tahu rute lomba dan kamu berlatih tepat di rute itu berminggu-minggu. Hasil lombamu bagus sekali. Tetapi itu bukan ukuran kemampuanmu berlari. Itu ukuran seberapa hafal kamu dengan **satu rute tertentu**. Pindah ke kota lain, hasilnya anjlok.

Model yang praprosesnya melihat data uji persis seperti pelari yang sudah hafal rute lomba. Data uji harus menjadi **rute yang belum pernah dilihat**, karena itulah yang akan dihadapi sistemmu saat dipakai sungguhan.`,

  latihan: [
    'Jelaskan beda variabel bebas, terikat, dan kontrol, lalu tentukan ketiganya untuk eksperimen "membandingkan Naive Bayes dan SVM pada data ulasan".',
    'Kenapa akurasi 94,2% di contoh kode tidak membuktikan apa pun? Metrik apa yang lebih tepat dilaporkan?',
    'Sebutkan lima bentuk kebocoran data dan beri satu contoh untuk masing-masing.',
    'Dari keluaran jebakan 2, berapa rentang selisih dua metode yang sebenarnya sama kuat? Apa artinya untuk penelitian yang hanya menguji sekali?',
    'Hitung simpangan baku banyaknya jawaban benar untuk metode dengan akurasi 0,9 yang diuji pada 400 contoh.',
    'Jelaskan apa itu ablation study, dan rancang satu ablation untuk metode "TF-IDF + seleksi fitur chi-square + SVM".',
    'Sebutkan empat jenis ancaman validitas beserta satu contoh untuk penelitian skripsimu.'
  ]
});

TOPICS.push({
  id: 'metpen-kuesioner',
  judul: 'Kuesioner: Validitas, Reliabilitas & Ukuran Sampel',
  kategori: 'metpen',
  tag: ['kuesioner', 'Likert', 'validitas', 'reliabilitas', 'Cronbach alpha', 'SUS', 'Slovin', 'sampel'],
  ringkas: 'Kuesioner adalah alat ukur. Sebelum hasilnya dipercaya, alatnya harus dibuktikan mengukur hal yang benar (valid) dan konsisten (reliabel).',

  fungsi: `**Membuktikan bahwa angka dari kuesionermu layak dipakai untuk menarik kesimpulan.**

Terpakai di:

- **Evaluasi aplikasi di skripsi** — kepuasan pengguna, kemudahan, penerimaan teknologi (TAM, UTAUT)
- **Uji usability** — System Usability Scale (SUS) yang juga dipakai di IMK dan UKPL
- **Pengujian penerimaan (UAT)** — skor persetujuan pengguna terhadap fitur
- **Penelitian sistem informasi** — model kesuksesan SI, kepuasan, niat menggunakan

Yang paling sering dilupakan: **butir yang kalimatnya negatif harus dibalik skornya sebelum dihitung.**

Satu butir yang lupa dibalik bisa menjatuhkan reliabilitas dari "baik" menjadi "tidak dapat diterima", dan penyebabnya sering tidak disadari sampai sidang.`,

  feynman: {
    inti: `Kuesioner adalah **percakapan yang dibekukan**. Kalau pertanyaanmu membingungkan saat mengobrol, temanmu akan bertanya balik. Di kuesioner, ia hanya mencentang sesuatu dan pergi. Kebingungannya tidak pernah sampai kepadamu, tetapi angkanya sampai.

Jadi satu pertanyaan hanya boleh berisi **satu hal**. "Makanannya enak dan pelayanannya cepat?" Kalau enak tetapi lambat, harus menjawab apa? Dan jangan buang jawaban mentahnya. Dari jawaban per butir kamu bisa menghitung total, tetapi dari total kamu tidak bisa kembali ke jawaban per butir.`,
    istilah: [
      { awam: 'mengukur hal yang dimaksud', teknis: 'validitas' },
      { awam: 'hasilnya konsisten', teknis: 'reliabilitas' },
      { awam: 'butir-butirnya kompak', teknis: 'Cronbach\'s alpha' },
      { awam: 'dua pertanyaan dalam satu kalimat', teknis: 'butir berlaras ganda (double-barreled)' },
      { awam: 'seberapa jauh angka ini bisa meleset', teknis: 'selang kepercayaan' }
    ],
    uji: [
      'Kenapa total skor saja tidak cukup untuk menghitung Cronbach\'s alpha?',
      'Apa yang salah dari pertanyaan "aplikasinya cepat dan mudah dipakai"?',
      'Kenapa skor SUS 70 bukan berarti 70% orang puas?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun kuesioner, menguji validitas dan reliabilitasnya, menghitung skor SUS, dan menentukan ukuran sampel dengan alasan yang jelas.',
    alat: ['Google Forms', 'Lembar kerja', 'Python 3 (atau SPSS/JASP bila tersedia)'],
    langkah: [
      { judul: 'Turunkan butir dari konstruk',
        isi: `Mulai dari **konstruk** (misalnya "kemudahan penggunaan"), pecah menjadi **indikator**, lalu tulis satu atau dua butir per indikator.

Kalau memungkinkan, pakai instrumen yang sudah teruji seperti SUS atau kuesioner TAM, lalu terjemahkan dengan hati-hati.` },
      { judul: 'Periksa kalimat setiap butir',
        isi: `Satu butir satu gagasan. Hindari butir ganda seperti *"aplikasi ini cepat dan mudah"*: responden yang setuju dengan satu tapi tidak dengan yang lain tidak bisa menjawab jujur.

Hindari juga kalimat yang menggiring, misalnya *"Apakah Anda setuju bahwa fitur yang sangat membantu ini..."*.` },
      { judul: 'Minta penilaian ahli (validitas isi)',
        isi: `Sebelum disebar, minta dua atau tiga orang yang paham topiknya, misalnya dosen pembimbing, menilai apakah setiap butir mewakili indikatornya.

Perbaiki butir yang dinilai tidak jelas.` },
      { judul: 'Lakukan uji coba pada sekitar 30 responden',
        isi: `Hitung korelasi setiap butir dengan total skor **butir-butir lain**, lalu bandingkan dengan r tabel. Butir yang tidak valid diperbaiki atau dibuang.

Setelah itu hitung Cronbach's alpha untuk butir yang tersisa.` },
      { judul: 'Balik skor butir negatif',
        isi: `Untuk skala 1–5, skor dibalik dengan rumus **6 − skor**. Lakukan ini sebelum menghitung total, korelasi, maupun alpha.

Tandai butir negatif di lembar kerja supaya tidak terlupa saat data diperbarui.` },
      { judul: 'Tentukan ukuran sampel dan cara memilih responden',
        isi: `Tulis populasinya, cara memilih sampel, dan rumus ukuran sampel beserta asumsinya.

Kalau responden dipilih karena mudah dijangkau, akui sebagai *convenience sampling* dan bahas akibatnya terhadap generalisasi.` }
    ],
    cek: [
      'Setiap butir hanya menanyakan satu gagasan',
      'Butir negatif sudah dibalik sebelum perhitungan',
      'Validitas butir dan Cronbach\'s alpha dilaporkan dari data uji coba',
      'Rumus ukuran sampel ditulis beserta asumsinya, bukan hanya hasilnya'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa satu butir terbalik merusak alpha',

  konsep: `
**Kuesioner** adalah alat ukur. Seperti timbangan, ia harus diperiksa dulu sebelum hasilnya dipercaya. Dua pemeriksaan utamanya:

- **Validitas** — apakah alat ini mengukur **hal yang dimaksud**?
- **Reliabilitas** — apakah alat ini memberi hasil yang **konsisten**?

Timbangan yang selalu menunjuk 2 kg lebih berat itu **reliabel tetapi tidak valid**. Alat yang tidak reliabel tidak mungkin valid, tetapi alat yang reliabel belum tentu valid.

**Skala Likert**

Butir Likert meminta tingkat persetujuan, misalnya 1 (sangat tidak setuju) sampai 5 (sangat setuju). Satu butir bersifat **ordinal**: jarak antara 2 dan 3 belum tentu sama dengan jarak antara 4 dan 5. Jumlah beberapa butir yang mengukur konstruk yang sama lazim diperlakukan sebagai skor skala.

**Jenis validitas**

- **Validitas isi** — butir mewakili seluruh aspek konstruk, biasanya dinilai ahli
- **Validitas konstruk** — butir benar-benar mengukur konstruk yang dimaksud, diuji dengan korelasi butir atau analisis faktor
- **Validitas kriteria** — skor sejalan dengan ukuran lain yang sudah diakui

Di skripsi Indonesia, validitas butir paling sering diuji dengan **korelasi butir–total** dibandingkan dengan **r tabel**. Versi yang lebih tepat memakai total **butir lain** (*corrected item-total correlation*), supaya butir tidak berkorelasi dengan dirinya sendiri.

r tabel diturunkan dari distribusi t: r = t / akar(df + t²) dengan df = n − 2. Untuk n = 30 pada taraf 5% dua sisi, t = 2,048 dan r tabel = **0,361**.

**Reliabilitas: Cronbach's alpha**

Alpha = k / (k − 1) × (1 − jumlah ragam butir / ragam skor total), dengan k banyaknya butir.

Batas yang lazim dikutip adalah **0,70**. Tetapi alpha yang terlalu tinggi, di atas sekitar 0,95, justru bisa menandakan butir-butir yang **mengulang kalimat yang sama**. Alpha juga naik dengan sendirinya kalau butirnya makin banyak.

**System Usability Scale (SUS)**

SUS (Brooke, 1996) terdiri atas 10 butir skala 1–5 dengan kalimat positif dan negatif berselang-seling.

- Butir ganjil (positif): skor − 1
- Butir genap (negatif): 5 − skor
- Jumlahkan, lalu kalikan **2,5** sehingga rentangnya 0–100

Skor SUS **bukan persentase**. Rata-rata dari ratusan studi berada di sekitar **68** (Sauro, 2011), jadi skor 70 berarti sedikit di atas rata-rata, bukan "70% puas".

**Ukuran sampel**

| Rumus | Bentuk | Asumsi |
|---|---|---|
| Slovin / Yamane | n = N / (1 + N·e²) | p = 0,5 dan sekitar 95% |
| Cochran | n0 = z²·p(1−p) / e², lalu dikoreksi populasi | bisa diatur |

Rumus Slovin populer di Indonesia, tetapi ia bentuk sederhana dari rumus Yamane dengan asumsi tetap. Kedua rumus hanya berlaku untuk **sampel acak**. Kalau respondennya dipilih karena mudah dijangkau, rumus apa pun tidak membuat sampelnya mewakili populasi.

**Cara memilih sampel**

- **Probabilitas** — acak sederhana, berstrata, klaster: setiap anggota populasi punya peluang yang diketahui
- **Non-probabilitas** — *purposive* (sesuai kriteria), *convenience* (yang mudah dijangkau), *snowball*
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# KENAPA SATU BUTIR TERBALIK MENJATUHKAN ALPHA
#
# alpha = k/(k-1) * (1 - jumlah_ragam_butir / ragam_total)
#
# ragam_total = jumlah ragam butir
#             + 2 * jumlah semua kovarians antarbutir
#
# Butir yang searah   -> kovarians POSITIF -> ragam_total besar
#                     -> pecahan kecil     -> alpha tinggi
#
# Butir yang terbalik -> kovarians NEGATIF dengan butir lain
#                     -> ragam_total mengecil
#                     -> pecahan membesar  -> alpha anjlok
`,
      penjelasan: `
Kunci memahami alpha ada di **ragam skor total**.

Ragam total bukan sekadar jumlah ragam masing-masing butir. Ia juga memuat **kovarians antarbutir**, yaitu seberapa sering butir-butir naik dan turun bersama.

Kalau semua butir mengukur hal yang sama, responden yang menilai tinggi di satu butir cenderung menilai tinggi di butir lain. Kovariansnya positif, ragam total menjadi **jauh lebih besar** daripada jumlah ragam butir, sehingga pecahan di dalam rumus kecil dan **alpha tinggi**.

Sekarang bayangkan butir negatif seperti *"aplikasi ini membingungkan"* yang **lupa dibalik**. Responden yang menyukai aplikasi menjawab 5 di butir lain, tetapi menjawab 1 di butir ini. Butir itu bergerak **berlawanan arah** dengan butir lainnya, kovariansnya negatif, dan ragam total menyusut.

Akibatnya terlihat di keluaran contoh kode. Alpha lima butir yang searah bernilai **0,875**. Begitu B1 dibalik secara keliru, alpha anjlok menjadi **0,375**, padahal datanya sama persis.

Bandingkan juga dua angka lain di keluaran. Alpha enam butir hanya **0,780**, karena B6 tidak berkorelasi dengan butir lain (r = 0,077). Setelah B6 dibuang, alpha naik menjadi **0,875**.

Pelajarannya dua:

- **Alpha rendah sering berarti ada butir yang terbalik atau tidak nyambung**, bukan berarti seluruh kuesionernya buruk.
- Karena itu, periksa validitas butir **sebelum** menghitung alpha, dan pastikan butir negatif sudah dibalik.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Kuesioner: uji validitas butir, reliabilitas
# (Cronbach's alpha), skor SUS, dan ukuran sampel
# (jawaban responden REKAAN, dibangkitkan berbenih)
# ============================================
import math
import random

# --------------------------------------------
# 0. Alat statistik kecil (tanpa numpy/scipy)
# --------------------------------------------
def rata(x):
    return sum(x) / len(x)

def ragam(x):                       # ragam sampel (n - 1)
    m = rata(x)
    return sum((v - m) ** 2 for v in x) / (len(x) - 1)

def pearson(x, y):
    mx, my = rata(x), rata(y)
    sxy = sum((a - mx) * (b - my) for a, b in zip(x, y))
    sxx = sum((a - mx) ** 2 for a in x)
    syy = sum((b - my) ** 2 for b in y)
    return sxy / math.sqrt(sxx * syy)

def t_cdf(t, df):                   # integrasi Simpson pdf t
    c = math.exp(math.lgamma((df + 1) / 2) - math.lgamma(df / 2))
    c /= math.sqrt(df * math.pi)
    f = lambda u: c * (1 + u * u / df) ** (-(df + 1) / 2)
    n, h = 2000, abs(t) / 2000
    s = f(0) + f(abs(t))
    s += sum((4 if i % 2 else 2) * f(i * h) for i in range(1, n))
    luas = s * h / 3
    return 0.5 + luas if t >= 0 else 0.5 - luas

def t_kritis(alfa_dua_sisi, df):    # dicari dengan bagi dua
    lo, hi = 0.0, 50.0
    for _ in range(60):
        mid = (lo + hi) / 2
        if 1 - t_cdf(mid, df) > alfa_dua_sisi / 2:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2

# --------------------------------------------
# 1. Bangkitkan 30 responden, 6 butir Likert 1-5.
#    B1-B5 mengukur hal yang sama ("kemudahan"),
#    B6 ternyata tidak nyambung dengan yang lain.
# --------------------------------------------
rng = random.Random(11)
RESP = []
for _ in range(30):
    sikap = rng.gauss(3.5, 0.8)
    baris = []
    for butir in range(6):
        if butir < 5:
            v = sikap + rng.gauss(0, 0.6)
        else:
            v = rng.gauss(3, 1.0)
        baris.append(min(5, max(1, round(v))))
    RESP.append(baris)

n, k = len(RESP), 6
butir = [[r[j] for r in RESP] for j in range(k)]

# --------------------------------------------
# 2. Validitas butir: korelasi butir dengan total
#    SISA butir lain (corrected item-total),
#    dibandingkan r tabel
# --------------------------------------------
df = n - 2
t = t_kritis(0.05, df)
r_tabel = t / math.sqrt(df + t * t)
print("--- validitas butir (n = 30) ---")
print(f"t kritis (df={df}, 2 sisi 5%) = {t:.3f}")
print(f"r tabel = t / sqrt(df + t^2) = {r_tabel:.3f}")
valid = []
for j in range(k):
    sisa = [sum(r) - r[j] for r in RESP]
    r = pearson(butir[j], sisa)
    ok = r > r_tabel
    if ok:
        valid.append(j)
    print(f"B{j + 1}: r = {r:+.3f}  {'valid' if ok else 'TIDAK valid'}")
print()

# --------------------------------------------
# 3. Reliabilitas: Cronbach's alpha
#    alpha = k/(k-1) * (1 - jumlah ragam butir / ragam total)
# --------------------------------------------
def alpha(kolom):
    kk = len(kolom)
    total = [sum(v) for v in zip(*kolom)]
    return kk / (kk - 1) * (1 - sum(ragam(c) for c in kolom) / ragam(total))

print("--- reliabilitas ---")
print(f"alpha 6 butir           : {alpha(butir):.3f}")
print(f"alpha tanpa butir gugur : {alpha([butir[j] for j in valid]):.3f}")
terbalik = [6 - v for v in butir[0]]   # B1 lupa dibalik
salah = [terbalik] + butir[1:5]
print(f"alpha jika B1 tertukar  : {alpha(salah):.3f}")
print()

# --------------------------------------------
# 4. System Usability Scale: 10 butir 1-5,
#    ganjil (skor-1), genap (5-skor), jumlah x 2.5
# --------------------------------------------
def sus(jawab):
    s = 0
    for i, v in enumerate(jawab, start=1):
        s += (v - 1) if i % 2 else (5 - v)
    return s * 2.5

print("--- skor SUS ---")
for nama, j in [("responden A", [4, 2, 4, 1, 5, 2, 4, 2, 4, 2]),
                ("responden B", [3, 3, 3, 3, 3, 3, 3, 3, 3, 3]),
                ("jumlah mentah", [4, 2, 4, 1, 5, 2, 4, 2, 4, 2])]:
    if nama == "jumlah mentah":
        print(f"{nama:<14}: {sum(j)} (BUKAN skor SUS)")
    else:
        print(f"{nama:<14}: {sus(j):.1f}")
print()

# --------------------------------------------
# 5. Ukuran sampel: Slovin vs Cochran
# --------------------------------------------
def slovin(N, e):
    return math.ceil(N / (1 + N * e * e))

def cochran(N, e, z=1.96, p=0.5):
    n0 = z * z * p * (1 - p) / (e * e)
    return math.ceil(n0 / (1 + (n0 - 1) / N))

print("--- ukuran sampel, galat 5% ---")
print(f"{'populasi':>10} {'Slovin':>8} {'Cochran':>8}")
for N in (100, 500, 2000, 100000):
    print(f"{N:>10} {slovin(N, 0.05):>8} {cochran(N, 0.05):>8}")`
  },

  output: `--- validitas butir (n = 30) ---
t kritis (df=28, 2 sisi 5%) = 2.048
r tabel = t / sqrt(df + t^2) = 0.361
B1: r = +0.629  valid
B2: r = +0.676  valid
B3: r = +0.492  valid
B4: r = +0.749  valid
B5: r = +0.761  valid
B6: r = +0.077  TIDAK valid

--- reliabilitas ---
alpha 6 butir           : 0.780
alpha tanpa butir gugur : 0.875
alpha jika B1 tertukar  : 0.375

--- skor SUS ---
responden A   : 80.0
responden B   : 50.0
jumlah mentah : 30 (BUKAN skor SUS)

--- ukuran sampel, galat 5% ---
  populasi   Slovin  Cochran
       100       80       80
       500      223      218
      2000      334      323
    100000      399      383`,

  proyek: [
    {
      nama: 'Apa yang bisa dan tidak bisa dihitung dari tabel SUS (proyek IMK)',
      isi: `Laporan IMK kelompokku memuat skor SUS 17 responden, dengan rata-rata **86,62**. Di topik IMK angka itu sudah diperiksa. Sekarang pertanyaannya: apa lagi yang bisa dikatakan dari tabel yang sama?

**Yang bisa.** Simpangan bakunya 3,74 dan selang kepercayaan 95%-nya **84,7 sampai 88,5**. Jadi 86,62 sebaiknya ditulis "sekitar 87, lebih kurang 2". Batas bawahnya masih jauh di atas 68, rata-rata umum SUS.

**Yang tidak bisa.** Cronbach's alpha dan korelasi butir. Laporannya hanya menyimpan **total** setiap orang, bukan jawaban atas kesepuluh butirnya. Kita juga tidak bisa memeriksa apakah butir negatifnya sudah dibalik dengan benar. Lampirkan tabel mentah 17 baris kali 10 kolom, dan semua pemeriksaan itu terbuka kembali.

**Yang tidak dijawab oleh selang itu.** Rentang yang sempit hanya berarti orang-orang **ini** kompak. Kalau respondennya kebanyakan mahasiswa, selang itu tidak berbicara tentang warga yang lebih tua.`
    },
    {
      nama: 'Tiga pertanyaan dalam satu kalimat (kuesioner penerimaan GTAVerse, UKPL)',
      isi: `Kuesioner di proyek UKPL-ku punya kebiasaan bagus: di awal ia bertanya apakah pengisinya **anggota tim pembuat**, supaya penilaian dari dalam bisa dipisahkan. Setiap butirnya juga diberi kode, sehingga jawabannya mudah dilacak.

Yang bisa dipertajam adalah butir seperti ini: "Beranda langsung menunjukkan **game, berita, dan karakter** yang saya cari." Orang yang menemukan berita tetapi tidak menemukan karakter akan memilih angka 3, dan angka 3 itu tidak memberi tahu apa yang harus diperbaiki. Pecah menjadi tiga butir, atau pilih satu yang paling penting.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Lupa membalik skor butir yang kalimatnya negatif.',
      kenapa: 'Butir negatif yang tidak dibalik bergerak berlawanan arah dengan butir lain, sehingga kovarians antarbutir menjadi negatif. Di contoh kode, kesalahan pada satu butir menurunkan alpha dari 0,875 menjadi 0,375.',
      benar: 'Tandai butir negatif sejak menyusun kuesioner, lalu balik dengan rumus (nilai maksimum + 1) − skor sebelum perhitungan apa pun.'
    },
    {
      salah: 'Menafsirkan skor SUS sebagai persentase kepuasan.',
      kenapa: 'SUS diubah ke rentang 0–100 hanya agar mudah dibaca. Skor 70 tidak berarti 70% puas. Rata-rata dari ratusan studi berada di sekitar 68, sehingga 70 sedikit di atas rata-rata.',
      benar: 'Bandingkan skor SUS dengan acuan rata-rata 68 atau persentil, dan jelaskan cara menghitungnya.'
    },
    {
      salah: 'Menjumlahkan jawaban SUS mentah tanpa aturan ganjil–genap.',
      kenapa: 'Butir genap SUS berkalimat negatif. Menjumlahkan skor mentah mencampur arah positif dan negatif sehingga angkanya tidak bermakna, seperti angka 30 pada contoh kode.',
      benar: 'Hitung butir ganjil sebagai skor − 1, butir genap sebagai 5 − skor, jumlahkan, lalu kalikan 2,5.'
    },
    {
      salah: 'Memakai rumus Slovin lalu menganggap sampelnya pasti mewakili populasi.',
      kenapa: 'Rumus ukuran sampel hanya berlaku kalau responden dipilih secara acak. Kuesioner yang disebar di grup WhatsApp angkatan tidak acak, sehingga jumlah sebanyak apa pun tidak menjamin hasilnya berlaku untuk seluruh populasi.',
      benar: 'Tulis cara memilih sampel apa adanya, dan bahas keterbatasan generalisasinya di bagian ancaman validitas.'
    },
    {
      salah: 'Menulis butir yang menanyakan dua hal sekaligus.',
      kenapa: 'Responden yang setuju dengan satu bagian tetapi tidak dengan bagian lain terpaksa memilih jawaban yang tidak mewakili pendapatnya. Data dari butir semacam ini tidak bisa ditafsirkan.',
      benar: 'Pecah menjadi dua butir terpisah, misalnya satu tentang kecepatan dan satu tentang kemudahan.'
    },
    {
      salah: 'Mengejar alpha setinggi mungkin, misalnya dengan menambah butir yang mirip.',
      kenapa: 'Alpha naik dengan sendirinya kalau butirnya makin banyak, dan alpha di atas sekitar 0,95 sering menandakan butir yang mengulang kalimat yang sama. Itu membuat kuesioner panjang tanpa menambah informasi.',
      benar: 'Targetkan alpha yang memadai (lazimnya di atas 0,70) dengan butir yang mewakili aspek berbeda dari konstruk.'
    }
  ],

  analogi: `Bayangkan kamu membeli **termometer murah** untuk mengukur suhu badan.

**Uji reliabilitas**: kamu mengukur tiga kali berturut-turut dalam satu menit. Hasilnya 36,5, lalu 38,9, lalu 35,1. Termometer itu **tidak konsisten**. Hasil satu kali ukurnya tidak bisa dipercaya, seberapa pun canggih tampilannya.

**Uji validitas**: termometer lain selalu menunjukkan 36,5 berapa kali pun diukur, bahkan saat kamu jelas sedang demam. Ia konsisten, tetapi **tidak mengukur suhu badan**. Mungkin ia mengukur suhu ruangan.

Kuesioner diperlakukan sama. Butir-butir yang mengukur "kemudahan" harus **naik dan turun bersama**. Itulah yang diperiksa Cronbach's alpha. Dan setiap butir harus **ikut bergerak dengan butir lainnya**. Itulah yang diperiksa korelasi butir–total.

Sekarang bayangkan salah satu termometer dipasang **terbalik**, sehingga semakin panas badanmu, semakin rendah angkanya. Kalau kamu merata-ratakan hasilnya dengan termometer lain, angkanya kacau. Bukan karena termometernya rusak, tetapi karena **arah bacaannya tidak disamakan**.

Itulah butir negatif yang lupa dibalik.`,

  latihan: [
    'Jelaskan beda validitas dan reliabilitas, lalu beri contoh alat ukur yang reliabel tetapi tidak valid.',
    'Hitung r tabel untuk n = 30 pada taraf 5% dua sisi dengan rumus r = t / akar(df + t²), jika t kritis 2,048.',
    'Kenapa korelasi butir dengan total butir lain lebih tepat daripada korelasi dengan total semua butir?',
    'Dari keluaran contoh kode, butir mana yang tidak valid, dan apa yang terjadi pada alpha setelah butir itu dibuang?',
    'Hitung skor SUS responden yang menjawab 5, 1, 5, 2, 4, 2, 5, 1, 4, 2.',
    'Untuk populasi 2.000 mahasiswa dengan galat 5%, berapa ukuran sampel menurut Slovin dan Cochran? Asumsi apa yang dipakai keduanya?',
    'Perbaiki butir "Aplikasi ini cepat, mudah digunakan, dan tampilannya menarik" agar memenuhi aturan satu butir satu gagasan.'
  ]
});

TOPICS.push({
  id: 'metpen-uji-statistik',
  judul: 'Uji Statistik untuk Membandingkan Metode',
  kategori: 'metpen',
  tag: ['uji t', 'uji berpasangan', 'Wilcoxon', 'nilai-p', 'ukuran efek', 'Cohen d', 'Bonferroni', 'p-hacking'],
  ringkas: 'Memilih uji yang sesuai desain, membaca nilai-p dengan benar, dan membedakan "bermakna secara statistik" dari "besar dan penting".',

  fungsi: `**Menjawab pertanyaan "apakah selisih ini nyata, atau hanya kebetulan?" dengan cara yang bisa dipertanggungjawabkan.**

Terpakai di:

- **Bab hasil skripsi** — membandingkan metode usulan dengan baseline
- **Membandingkan sebelum dan sesudah** — skor SUS versi lama dan baru, waktu respons sebelum dan sesudah optimasi
- **Pengujian A/B** — dua versi tampilan, dua strategi rekomendasi
- **Membaca artikel** — mengenali klaim yang bertumpu pada satu nilai-p di antara puluhan uji

Yang paling sering terlewat: **uji harus mengikuti desain data, bukan sebaliknya.**

Data yang berpasangan, misalnya dua metode diuji pada fold yang sama, harus diuji dengan uji berpasangan. Memakai uji tidak berpasangan bisa membuat selisih yang sangat konsisten tampak tidak bermakna.`,

  feynman: {
    inti: `Dua warung bakso. Kamu mencoba masing-masing sekali, dan warung A lebih enak. Yakin? Mungkin hari itu kuahnya baru matang. Uji statistik menghitung **seberapa mudah kebetulan** menghasilkan perbedaan seperti yang kamu lihat.

Ada dua hal yang sering tertukar. **Yakin ada bedanya** tidak sama dengan **bedanya besar**. Dan "tidak terbukti berbeda" tidak sama dengan "terbukti sama". Bisa jadi kamu hanya kurang banyak mencoba.`,
    istilah: [
      { awam: 'kebetulan sudah cukup menjelaskan', teknis: 'hipotesis nol' },
      { awam: 'semudah apa kebetulan membuatnya', teknis: 'nilai p' },
      { awam: 'seberapa besar bedanya', teknis: 'ukuran efek' },
      { awam: 'orang yang sama mencoba keduanya', teknis: 'desain berpasangan' },
      { awam: 'percobaan yang saling meniru', teknis: 'sampel tidak saling bebas' }
    ],
    uji: [
      'Kenapa 8 dari 10 melawan 10 dari 10 belum membuktikan apa-apa?',
      'Kenapa mengulang pengujian pada data yang sama tidak menambah bukti sebanyak kelihatannya?',
      'Apa yang harus dilaporkan selain nilai p?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih uji statistik yang sesuai, menjalankannya, dan melaporkan nilai-p bersama ukuran efek dengan tafsiran yang benar.',
    alat: ['Python 3 (scipy.stats bila tersedia, atau kode murni seperti contoh)', 'Hasil per fold atau per responden dari eksperimenmu'],
    langkah: [
      { judul: 'Tentukan apakah datanya berpasangan',
        isi: `Berpasangan: **unit yang sama diukur dua kali**, misalnya fold yang sama untuk dua metode, atau responden yang sama sebelum dan sesudah.

Tidak berpasangan: **dua kelompok berbeda**, misalnya pengguna versi A dan pengguna versi B.` },
      { judul: 'Pilih uji yang sesuai',
        isi: `- Dua kelompok berpasangan: **uji t berpasangan**, atau **Wilcoxon bertanda** kalau data kecil atau jelas tidak normal
- Dua kelompok bebas: **uji t Welch**, atau **Mann–Whitney U**
- Lebih dari dua metode pada banyak dataset: **Friedman** lalu uji lanjutan (Demšar, 2006)` },
      { judul: 'Tetapkan hipotesis dan taraf sebelum melihat data',
        isi: `H0: tidak ada selisih. H1: ada selisih (dua sisi), kecuali ada alasan kuat untuk satu sisi.

Taraf yang lazim 0,05. Tuliskan sebelum menjalankan uji, bukan setelah melihat hasilnya.` },
      { judul: 'Jalankan uji dan hitung ukuran efek',
        isi: `Laporkan nilai statistik uji, derajat bebas, nilai-p, **dan** ukuran efek beserta selisih rata-ratanya dalam satuan aslinya.

Nilai-p tanpa ukuran efek tidak memberi tahu seberapa besar perbedaannya.` },
      { judul: 'Koreksi kalau mengujinya banyak',
        isi: `Kalau kamu membandingkan banyak pasangan metode atau banyak metrik, peluang menemukan "bermakna" karena kebetulan ikut naik.

Pakai koreksi seperti Bonferroni atau Holm, atau tetapkan satu perbandingan utama sejak awal.` },
      { judul: 'Tulis kesimpulan dengan hati-hati',
        isi: `Nilai-p di atas 0,05 **tidak** membuktikan kedua metode sama. Ia hanya berarti data belum cukup kuat untuk menunjukkan perbedaan.

Tulis apa adanya: besarnya selisih, ketidakpastiannya, dan batas berlakunya.` }
    ],
    cek: [
      'Jenis uji sesuai dengan desain berpasangan atau tidak berpasangan',
      'Setiap nilai-p disertai ukuran efek dan selisih dalam satuan aslinya',
      'Ada koreksi untuk perbandingan ganda bila ujinya lebih dari satu',
      'Tidak ada kalimat "p > 0,05 membuktikan kedua metode sama"'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa uji berpasangan jauh lebih peka',

  konsep: `
**Uji hipotesis** menanyakan: *kalau sebenarnya tidak ada perbedaan (H0 benar), seberapa mungkin kita melihat selisih sebesar ini atau lebih besar?*

Jawaban atas pertanyaan itu adalah **nilai-p**.

**Yang dimaksud nilai-p, dan yang bukan**

- Nilai-p **adalah** peluang memperoleh data seekstrem ini atau lebih, dengan anggapan H0 benar
- Nilai-p **bukan** peluang H0 benar
- Nilai-p **bukan** ukuran besarnya efek: selisih kecil bisa bermakna kalau datanya banyak dan konsisten
- p > 0,05 **bukan** bukti tidak ada perbedaan

Pernyataan American Statistical Association (Wasserstein & Lazar, 2016) menegaskan poin-poin ini, karena salah tafsir nilai-p sangat umum di artikel ilmiah.

**Memilih uji**

| Desain | Data normal | Tanpa asumsi |
|---|---|---|
| 2 berpasangan | t berpasangan | Wilcoxon |
| 2 bebas | t Welch | Mann–Whitney |
| ≥ 3 berpasangan | ANOVA berulang | Friedman |

Uji t Welch lebih aman daripada uji t klasik karena tidak menganggap ragam kedua kelompok sama.

**Ukuran efek**

Cohen's d menyatakan selisih rata-rata dalam satuan simpangan baku. Patokan kasar Cohen (1988): 0,2 kecil, 0,5 sedang, 0,8 besar. Untuk data berpasangan, versi yang dipakai di contoh kode (d_z) membagi rata-rata selisih dengan simpangan baku selisih, sehingga angkanya tidak bisa langsung dibandingkan dengan d antar-kelompok bebas.

Yang terpenting: **laporkan juga selisih dalam satuan aslinya**. "F1 naik 1,9 poin persen" lebih jujur dan lebih berguna daripada "d = 1,91".

**Perbandingan ganda**

Setiap uji pada taraf 0,05 punya peluang 5% memberi hasil "bermakna" padahal tidak ada efek. Kalau 20 uji independen dijalankan, peluang **minimal satu** yang bermakna karena kebetulan adalah 1 − 0,95²⁰ ≈ **0,64**.

Koreksi Bonferroni membagi taraf dengan banyaknya uji: 0,05 / 20 = 0,0025. Koreksi Holm sedikit lebih peka dengan perlindungan yang sama.

**Khusus membandingkan pengklasifikasi**

Uji t berpasangan pada hasil validasi silang k-fold sebenarnya **sedikit terlalu optimis**, karena data latih antar-fold saling tumpang tindih sehingga hasil tiap fold tidak benar-benar independen (Dietterich, 1998). Alternatif yang lebih aman antara lain uji 5×2cv dan *corrected resampled t-test* (Nadeau & Bengio, 2003). Untuk membandingkan beberapa algoritma pada banyak dataset, Demšar (2006) menyarankan Wilcoxon untuk dua algoritma dan Friedman untuk lebih dari dua.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# KENAPA UJI BERPASANGAN JAUH LEBIH PEKA
#
# Tiap fold punya "tingkat kesulitan" sendiri:
#   fold 5 sulit  -> A = 0.70, B = 0.67
#   fold 3 mudah  -> A = 0.88, B = 0.85
#
# Uji TIDAK berpasangan melihat dua tumpukan angka:
#   A: 0.70 ... 0.88   B: 0.67 ... 0.85
#   -> sebarannya lebar, selisih rata-rata 0.019 tenggelam
#
# Uji BERPASANGAN melihat selisih per fold:
#   d = 0.02, 0.01, 0.03, 0.01, 0.03, ...
#   -> kesulitan fold saling meniadakan
#   -> selisihnya kecil tapi SELALU positif
`,
      penjelasan: `
Di contoh kode, dua uji dijalankan pada **data yang persis sama**, dan hasilnya bertolak belakang:

- uji t tidak berpasangan (Welch): **p = 0,498**
- uji t berpasangan: **p = 0,0002**

Keduanya tidak salah hitung. Yang berbeda adalah **pertanyaan yang diajukan**.

Hasil tiap metode bervariasi dari 0,67 sampai 0,88. Sebagian besar variasi itu bukan berasal dari metodenya, melainkan dari **tingkat kesulitan fold**: ada fold yang memang mudah dan ada yang sulit, untuk metode mana pun.

Uji tidak berpasangan memperlakukan dua daftar angka itu sebagai dua kelompok terpisah. Selisih rata-rata 0,019 harus bersaing dengan sebaran yang lebar akibat perbedaan kesulitan fold. Selisih itu tenggelam, sehingga p = 0,498.

Uji berpasangan lebih dulu **menghitung selisih per fold**. Karena A dan B diuji pada fold yang sama, kesulitan fold muncul di kedua angka dan **saling meniadakan** saat dikurangkan. Yang tersisa adalah selisih murni yang kecil tetapi **positif di kesepuluh fold**. Konsistensi itulah yang ditangkap uji berpasangan, sehingga p = 0,0002.

Wilcoxon bertanda sampai pada kesimpulan yang sama dengan cara lain: dari 2¹⁰ = 1024 kemungkinan pola tanda, hanya 2 yang seekstrem "semua positif" atau "semua negatif", sehingga p = 2/1024 ≈ 0,002.

Tetapi perhatikan baris ukuran efek. Selisihnya tetap hanya **1,9 poin persen**. Uji berpasangan membuktikan selisih itu **nyata**, bukan bahwa selisih itu **penting**. Apakah 1,9 poin sepadan dengan model yang mungkin sepuluh kali lebih lambat adalah pertanyaan lain, yang dijawab dengan pertimbangan, bukan dengan nilai-p.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Membandingkan dua metode: uji t berpasangan
# vs tidak berpasangan, Wilcoxon, ukuran efek,
# dan bahaya menguji berkali-kali
# (skor F1 per fold REKAAN untuk latihan)
# ============================================
import itertools
import math
import random

def rata(x):
    return sum(x) / len(x)

def sd(x):
    m = rata(x)
    return math.sqrt(sum((v - m) ** 2 for v in x) / (len(x) - 1))

def t_cdf(t, df):                   # integrasi Simpson pdf t
    c = math.exp(math.lgamma((df + 1) / 2) - math.lgamma(df / 2))
    c /= math.sqrt(df * math.pi)
    f = lambda u: c * (1 + u * u / df) ** (-(df + 1) / 2)
    n, h = 2000, abs(t) / 2000
    s = f(0) + f(abs(t))
    s += sum((4 if i % 2 else 2) * f(i * h) for i in range(1, n))
    luas = s * h / 3
    return 0.5 + luas if t >= 0 else 0.5 - luas

def p_dua_sisi(t, df):
    return 2 * (1 - t_cdf(abs(t), df))

# F1 tiap fold dari validasi silang 10-fold
# (fold yang sama dipakai kedua metode)
A = [0.81, 0.74, 0.88, 0.79, 0.70, 0.85, 0.77, 0.83, 0.72, 0.86]
B = [0.79, 0.73, 0.85, 0.78, 0.67, 0.84, 0.74, 0.82, 0.71, 0.83]
n = len(A)
d = [round(a - b, 6) for a, b in zip(A, B)]   # bulatkan: 0.81-0.79 != 0.02 persis

print("--- data ---")
print(f"rata-rata A = {rata(A):.3f}, B = {rata(B):.3f}")
print(f"A unggul di {sum(x > 0 for x in d)} dari {n} fold")
print()

# --------------------------------------------
# 1. Uji t TIDAK berpasangan (Welch) -- salah
#    pilih, karena mengabaikan bahwa foldnya sama
# --------------------------------------------
va, vb = sd(A) ** 2 / n, sd(B) ** 2 / n
t_w = (rata(A) - rata(B)) / math.sqrt(va + vb)
df_w = (va + vb) ** 2 / (va ** 2 / (n - 1) + vb ** 2 / (n - 1))
print("--- uji t tidak berpasangan (Welch) ---")
print(f"t = {t_w:.3f}, df = {df_w:.1f}, p = {p_dua_sisi(t_w, df_w):.3f}")
print()

# --------------------------------------------
# 2. Uji t berpasangan -- yang sesuai desainnya
# --------------------------------------------
t_p = rata(d) / (sd(d) / math.sqrt(n))
print("--- uji t berpasangan ---")
print(f"t = {t_p:.3f}, df = {n - 1}, p = {p_dua_sisi(t_p, n - 1):.4f}")
print()

# --------------------------------------------
# 3. Wilcoxon bertanda (eksak): tanpa asumsi
#    normal, cocok untuk n kecil
# --------------------------------------------
abs_d = sorted((abs(x), i) for i, x in enumerate(d) if x != 0)
peringkat = [0.0] * n
i = 0
while i < len(abs_d):                 # peringkat rata-rata bila seri
    j = i
    while j + 1 < len(abs_d) and abs_d[j + 1][0] == abs_d[i][0]:
        j += 1
    for k in range(i, j + 1):
        peringkat[abs_d[k][1]] = (i + j) / 2 + 1
    i = j + 1
rk = [peringkat[i] for i in range(n) if d[i] != 0]
w_plus = sum(peringkat[i] for i in range(n) if d[i] > 0)
total = sum(rk)
ekstrem = 0
semua = 0
for tanda in itertools.product((0, 1), repeat=len(rk)):
    w = sum(r for r, s in zip(rk, tanda) if s)
    semua += 1
    if abs(w - total / 2) >= abs(w_plus - total / 2) - 1e-9:
        ekstrem += 1
print("--- Wilcoxon bertanda (eksak) ---")
print(f"W+ = {w_plus}, dari total peringkat {total}")
print(f"p = {ekstrem}/{semua} = {ekstrem / semua:.4f}")
print()

# --------------------------------------------
# 4. Bermakna secara statistik != besar
# --------------------------------------------
dz = rata(d) / sd(d)
print("--- ukuran efek ---")
print(f"selisih rata-rata F1  : {rata(d):.3f} (= {rata(d) * 100:.1f} poin persen)")
print(f"Cohen's d (berpasangan): {dz:.2f}")
print("=> sangat konsisten, tapi selisihnya cuma ~2 poin F1")
print()

# --------------------------------------------
# 5. Menguji 20 hal pada data TANPA efek apa pun
# --------------------------------------------
rng = random.Random(5)
percobaan, kena = 5000, 0
for _ in range(percobaan):
    adakah = False
    for _ in range(20):
        if rng.random() < 0.05:        # p < 0.05 murni kebetulan
            adakah = True
    kena += adakah
print("--- 20 uji pada data tanpa efek ---")
print(f"teori : 1 - 0.95^20 = {1 - 0.95 ** 20:.3f}")
print(f"simulasi {percobaan}x: {kena / percobaan:.3f}")
print(f"Bonferroni: pakai batas 0.05/20 = {0.05 / 20:.4f}")`
  },

  output: `--- data ---
rata-rata A = 0.795, B = 0.776
A unggul di 10 dari 10 fold

--- uji t tidak berpasangan (Welch) ---
t = 0.692, df = 18.0, p = 0.498

--- uji t berpasangan ---
t = 6.042, df = 9, p = 0.0002

--- Wilcoxon bertanda (eksak) ---
W+ = 55.0, dari total peringkat 55.0
p = 2/1024 = 0.0020

--- ukuran efek ---
selisih rata-rata F1  : 0.019 (= 1.9 poin persen)
Cohen's d (berpasangan): 1.91
=> sangat konsisten, tapi selisihnya cuma ~2 poin F1

--- 20 uji pada data tanpa efek ---
teori : 1 - 0.95^20 = 0.642
simulasi 5000x: 0.633
Bonferroni: pakai batas 0.05/20 = 0.0025`,

  proyek: [
    {
      nama: 'Berapa kali harus dijalankan supaya yakin? (algoritma genetika, Praktikum Kecerdasan Buatan)',
      isi: `Algoritma genetika dari praktikumku mencari isi tas terbaik. Di topik Kecerdasan Buatan aku membandingkan dua cara mutasi dengan 1.000 kali jalan: versi asli berhasil **779** kali, versi bit-flip **974** kali. Selisihnya 19,5 poin, lebih kurang 2,8 poin. Hampir mustahil kebetulan.

Bayangkan aku malas dan hanya menjalankannya 10 kali. Hasil yang wajar adalah 8 melawan 10. Uji Fisher memberi p = **0,47**. Perbedaan yang sama-sama nyata, tetapi dengan 10 percobaan ia tidak terlihat sama sekali.

Jadi "p lebih dari 0,05" di laporan kecil sering kali berarti **percobaannya kurang**, bukan metodenya setara.`
    },
    {
      nama: 'Uji t yang terlalu percaya diri (klasifikasi iris, Praktikum Kecerdasan Buatan)',
      isi: `Aku membandingkan tetangga terdekat dengan pusat terdekat pada 200 pembagian acak data iris. Tetangga terdekat menang 128 kali, seri 45, kalah 27. Rata-rata unggul 3,8 poin.

| Cara menguji | Nilai t | Kesimpulan |
|---|---|---|
| Uji t berpasangan biasa | **10,90** | sangat bermakna |
| Uji t terkoreksi (Nadeau dan Bengio) | **1,53** | belum terbukti |

Batasnya sekitar 1,97. Kenapa bisa sejauh itu? Karena ke-200 percobaan itu mengocok **150 bunga yang sama**. Mereka saling meniru, sehingga tidak bernilai 200 bukti terpisah. Uji biasa menghitungnya seolah-olah ada 200 dataset berbeda. Mengulang sampai 2.000 kali akan membuat t biasa makin besar tanpa menambah satu bunga pun.

Obatnya bukan lebih banyak kocokan, melainkan **lebih banyak data**, atau beberapa dataset yang berbeda.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai uji tidak berpasangan untuk data yang sebenarnya berpasangan.',
      kenapa: 'Variasi antarunit, misalnya kesulitan fold atau perbedaan antarresponden, ikut masuk ke galat dan menenggelamkan selisih yang konsisten. Di contoh kode, selisih yang positif di kesepuluh fold menghasilkan p = 0,498 dengan uji Welch.',
      benar: 'Gunakan uji t berpasangan atau Wilcoxon bertanda kalau unit yang sama diukur dengan kedua perlakuan.'
    },
    {
      salah: 'Menyimpulkan "kedua metode sama" karena p > 0,05.',
      kenapa: 'Nilai-p besar hanya berarti data belum cukup untuk menunjukkan perbedaan. Dengan data sedikit, perbedaan yang nyata pun sering menghasilkan p besar.',
      benar: 'Tulis bahwa perbedaan tidak terdeteksi pada data ini, laporkan selisih dan rentang ketidakpastiannya, atau gunakan uji kesetaraan (equivalence test) kalau memang ingin membuktikan kesamaan.'
    },
    {
      salah: 'Menganggap p yang sangat kecil berarti efeknya sangat besar.',
      kenapa: 'Nilai-p bergantung pada besar efek dan banyaknya data sekaligus. Selisih 1,9 poin persen bisa menghasilkan p = 0,0002 kalau sangat konsisten.',
      benar: 'Laporkan ukuran efek dan selisih dalam satuan asli di samping nilai-p, lalu bahas apakah besarnya bermakna secara praktis.'
    },
    {
      salah: 'Menjalankan banyak uji lalu hanya melaporkan yang bermakna.',
      kenapa: 'Dari 20 uji pada data tanpa efek apa pun, peluang mendapat minimal satu hasil bermakna sekitar 64%, seperti dibuktikan simulasi di contoh kode. Melaporkan yang bermakna saja menyajikan kebetulan sebagai temuan.',
      benar: 'Tetapkan perbandingan utama sejak awal, laporkan semua uji yang dijalankan, dan pakai koreksi Bonferroni atau Holm.'
    },
    {
      salah: 'Mengubah hipotesis menjadi satu sisi setelah melihat bahwa uji dua sisi tidak bermakna.',
      kenapa: 'Uji satu sisi menghasilkan nilai-p separuh uji dua sisi. Memilihnya setelah melihat hasil adalah cara halus mengubah kesimpulan agar sesuai keinginan.',
      benar: 'Tentukan arah hipotesis di proposal, sebelum data dikumpulkan, dan gunakan uji dua sisi kalau tidak ada alasan kuat.'
    },
    {
      salah: 'Memperlakukan hasil tiap fold validasi silang sebagai sampel yang benar-benar independen.',
      kenapa: 'Data latih antar-fold saling tumpang tindih, sehingga uji t berpasangan biasa cenderung terlalu sering menyatakan bermakna (Dietterich, 1998).',
      benar: 'Untuk klaim yang penting, gunakan uji 5×2cv atau corrected resampled t-test, atau sebutkan keterbatasan ini di ancaman validitas.'
    }
  ],

  analogi: `Bayangkan kamu ingin tahu apakah **sepatu A membuat pelari lebih cepat daripada sepatu B**.

**Desain tidak berpasangan**: sepuluh pelari memakai A, sepuluh pelari lain memakai B. Masalahnya, kemampuan pelari sangat beragam. Ada atlet dan ada yang jarang olahraga. Selisih karena sepatu tenggelam di antara selisih karena orangnya.

**Desain berpasangan**: setiap pelari mencoba **kedua sepatu**. Sekarang yang dibandingkan adalah waktu si Budi dengan A dan waktu si Budi dengan B. Kemampuan Budi muncul di kedua angka, sehingga **hilang saat dikurangkan**. Yang tersisa adalah pengaruh sepatu.

Kalau setiap dari sepuluh pelari ternyata lebih cepat dengan sepatu A, walaupun hanya beberapa detik, itu bukti yang sangat kuat. Peluang kesepuluh-sepuluhnya kebetulan lebih cepat di sepatu yang sama hanya sekitar 2 dari 1024.

Tetapi lihat juga **berapa detiknya**. Kalau rata-rata hanya 2 detik lebih cepat dalam lari 5 km, dan sepatu A harganya tiga kali lipat, buktinya kuat tetapi keputusannya belum tentu "beli A".

Itulah beda **bermakna secara statistik** dan **penting secara praktis**.

Dan tentang perbandingan ganda: kalau kamu menguji 20 merek sepatu dan satu ternyata "bermakna lebih cepat", jangan langsung percaya. Dengan 20 kali undian, satu yang beruntung hampir pasti muncul.`,

  latihan: [
    'Jelaskan apa yang dimaksud nilai-p, lalu sebutkan tiga tafsiran nilai-p yang keliru.',
    'Untuk setiap desain berikut, pilih uji yang tepat: (a) skor SUS 20 responden sebelum dan sesudah perbaikan, (b) waktu muat halaman pengguna versi A dan versi B yang berbeda orang, (c) empat algoritma pada sepuluh dataset.',
    'Dari keluaran contoh kode, jelaskan kenapa uji Welch menghasilkan p = 0,498 sedangkan uji berpasangan p = 0,0002 pada data yang sama.',
    'Kenapa Wilcoxon bertanda pada contoh kode menghasilkan tepat 2/1024?',
    'Hitung peluang minimal satu hasil bermakna karena kebetulan bila kamu menjalankan 10 uji independen pada taraf 0,05, lalu tentukan batas Bonferroni-nya.',
    'Seorang penulis menyimpulkan "metode A dan B sama baiknya karena p = 0,21". Perbaiki kalimat kesimpulannya.',
    'Jelaskan kenapa uji t berpasangan pada hasil validasi silang 10-fold dianggap terlalu optimis, dan sebutkan satu alternatifnya.'
  ]
});

TOPICS.push({
  id: 'metpen-menulis',
  judul: 'Menulis Artikel Ilmiah, Sitasi & Integritas',
  kategori: 'metpen',
  tag: ['IMRaD', 'abstrak', 'sitasi', 'IEEE', 'APA', 'plagiarisme', 'Sinta', 'jurnal predator', 'integritas akademik'],
  ringkas: 'Struktur artikel yang dipakai hampir semua jurnal, aturan sitasi yang sering salah, dan batas antara parafrase yang sah dengan plagiarisme.',

  fungsi: `**Mengubah hasil penelitian menjadi tulisan yang bisa dibaca, diperiksa, dan diterima jurnal.**

Terpakai di:

- **Skripsi** — terutama abstrak, pendahuluan, pembahasan, dan daftar pustaka
- **Artikel jurnal** — banyak prodi mensyaratkan artikel terbit atau diterima sebelum yudisium
- **Draf karya ilmiah di mata kuliah** — misalnya draf format JUTIF di proyek UKPL
- **Lolos cek kemiripan** — Turnitin atau iThenticate sebelum sidang dan sebelum dikirim ke jurnal

Yang paling sering membuat naskah dikembalikan: **sitasi yang tidak konsisten dengan daftar pustaka.**

Penelaah jurnal memeriksanya dalam hitungan menit, dan naskah yang sitasinya berantakan memberi kesan bahwa bagian lain juga dikerjakan terburu-buru.`,

  feynman: {
    inti: `Menulis artikel adalah **mengantar tamu berkeliling rumah**. Tamu perlu tahu kenapa ia diajak masuk, ruangan apa saja yang ada, dan apa yang istimewa. Ia tidak perlu tahu urutan kamu membangunnya.

Setiap sitasi adalah **janji**: "kalau kamu buka sumber ini, kamu akan menemukan yang kukatakan." Karena itu, kutip hanya yang sudah kamu buka sendiri, dan sebelum mengumpulkan, tepati janjinya satu per satu.`,
    istilah: [
      { awam: 'kenapa, bagaimana, apa hasilnya, apa artinya', teknis: 'IMRaD' },
      { awam: 'janji yang bisa diperiksa pembaca', teknis: 'sitasi' },
      { awam: 'menceritakan ulang dengan pemahamanmu', teknis: 'parafrase' },
      { awam: 'seluruh isi dalam satu paragraf', teknis: 'abstrak' },
      { awam: 'aplikasi pengatur daftar pustaka', teknis: 'Zotero, Mendeley' }
    ],
    uji: [
      'Apa beda isi bagian hasil dan bagian pembahasan?',
      'Kenapa mengganti sinonim bukan parafrase?',
      'Apa saja yang harus dicocokkan antara isi naskah dan daftar pustaka?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun draf artikel berstruktur IMRaD dengan sitasi yang rapi, parafrase yang sah, dan jurnal tujuan yang tepat.',
    alat: ['Zotero atau Mendeley', 'Templat jurnal tujuan', 'Portal Sinta', 'Python 3'],
    langkah: [
      { judul: 'Pilih jurnal tujuan lebih dulu',
        isi: `Baca **lingkup** (*focus and scope*), templat, gaya sitasi, dan biaya publikasinya. Periksa peringkatnya di portal Sinta.

Menulis dulu lalu mencari jurnal belakangan biasanya berarti menulis ulang seluruh format.` },
      { judul: 'Tulis kerangka IMRaD dengan satu kalimat per bagian',
        isi: `Sebelum menulis paragraf, tulis satu kalimat inti untuk Pendahuluan, Metode, Hasil, dan Pembahasan.

Kalau empat kalimat itu belum nyambung menjadi satu cerita, menulis panjang tidak akan memperbaikinya.` },
      { judul: 'Kelola pustaka dengan pengelola referensi',
        isi: `Simpan setiap artikel di Zotero beserta metadata yang benar, lalu sisipkan sitasi lewat plugin Word.

Penomoran gaya IEEE dan urutan daftar pustaka akan diatur otomatis, sehingga kesalahan seperti di contoh kode tidak terjadi.` },
      { judul: 'Parafrase dengan menutup sumbernya',
        isi: `Baca sumber sampai paham, **tutup**, lalu tulis ulang dengan kalimatmu sendiri. Buka lagi untuk memeriksa makna, bukan untuk menyalin.

Tetap cantumkan sitasi. Parafrase tanpa sitasi tetap plagiarisme.` },
      { judul: 'Tulis abstrak paling akhir',
        isi: `Abstrak yang baik memuat empat hal: masalah, metode, hasil utama dengan angka, dan kesimpulan.

Hasil tanpa angka, seperti *"sistem memberikan hasil yang baik"*, membuat abstrak tidak informatif.` },
      { judul: 'Periksa sebelum mengirim',
        isi: `Cocokkan sitasi dengan daftar pustaka, jalankan cek kemiripan, minta teman membaca abstraknya, dan pastikan setiap gambar serta tabel dirujuk di teks.

Nyatakan juga penggunaan alat AI sesuai kebijakan jurnal.` }
    ],
    cek: [
      'Setiap sitasi di teks ada di daftar pustaka, dan sebaliknya',
      'Penomoran gaya IEEE mengikuti urutan pertama kali dikutip',
      'Abstrak memuat hasil utama dalam angka',
      'Jurnal tujuan terdaftar di Sinta dan lingkupnya sesuai topikmu'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa ganti sinonim tetap ketahuan',

  konsep: `
**IMRaD** adalah struktur yang dipakai sebagian besar jurnal sains dan teknik:

| Bagian | Menjawab |
|---|---|
| Introduction | kenapa ini penting dan apa celahnya? |
| Method | bagaimana kamu mengerjakannya, cukup rinci untuk diulang? |
| Results | apa yang kamu temukan, tanpa tafsiran? |
| Discussion | apa artinya, dibandingkan dengan penelitian lain? |

Ditambah **judul, abstrak, kesimpulan, dan daftar pustaka**.

**Pendahuluan berbentuk corong**

Model CARS (*Create A Research Space*) dari Swales menggambarkan tiga gerakan pendahuluan:

1. **Membangun wilayah** — topik ini penting, dan inilah yang sudah diketahui
2. **Menunjukkan celah** — tetapi ada yang belum diketahui atau masih bertentangan
3. **Mengisi celah** — penelitian ini melakukan X, dengan kontribusi Y

Paragraf terakhir pendahuluan hampir selalu berisi tujuan dan kontribusi.

**Hasil dan pembahasan itu berbeda**

Hasil menyajikan **apa yang terjadi**: tabel, grafik, angka. Pembahasan menjelaskan **kenapa** dan **apa artinya**: membandingkan dengan penelitian terdahulu, menjelaskan hasil yang tidak terduga, menyebut keterbatasan. Banyak jurnal Indonesia menggabungkan keduanya, tetapi fungsinya tetap harus terlihat.

**Gaya sitasi**

- **IEEE** — nomor dalam kurung siku [1], dinomori menurut **urutan pertama kali dikutip**, daftar pustaka urut nomor. Lazim di jurnal teknik dan informatika.
- **APA** — nama penulis dan tahun (Wohlin, 2014), daftar pustaka urut abjad. Lazim di jurnal sistem informasi dan ilmu sosial.

Ikuti gaya jurnal tujuan, dan **jangan mencampur** keduanya dalam satu naskah.

**Plagiarisme dan integritas akademik**

Permendikbudristek Nomor 39 Tahun 2021 tentang Integritas Akademik dalam Menghasilkan Karya Ilmiah menyebut beberapa bentuk pelanggaran, di antaranya fabrikasi (mengarang data), falsifikasi (memanipulasi data), dan plagiat.

Bentuk plagiarisme yang sering terjadi tanpa disadari:

- **Menyalin tanpa tanda kutip**, walaupun sitasinya ada
- **Mengganti sinonim** dan menganggapnya parafrase
- **Parafrase tanpa sitasi** — gagasannya tetap milik orang lain
- **Plagiarisme diri** — memakai ulang tulisanmu yang sudah terbit tanpa menyebutnya

Persentase dari Turnitin adalah **kemiripan**, bukan vonis plagiarisme. Kutipan yang disitasi dengan benar dan istilah teknis baku ikut terhitung, sehingga yang perlu diperiksa adalah **bagian mana** yang mirip.

**Memilih jurnal**

Sinta (Science and Technology Index) dikelola kementerian dan memeringkat jurnal Indonesia dari S1 (tertinggi) sampai S6. Waspadai **jurnal predator**: menjanjikan terbit dalam hitungan hari, tanpa penelaahan yang jelas, mengirim undangan massal lewat surel, dan lingkupnya terlalu luas.

**Alat AI dalam penulisan**

Lembaga etika publikasi seperti COPE menyatakan bahwa alat AI **tidak bisa menjadi penulis**, karena tidak bisa bertanggung jawab atas isi naskah. Banyak jurnal mewajibkan penulis **menyatakan** penggunaan alat AI. Penulis tetap bertanggung jawab penuh atas kebenaran setiap kalimat dan setiap rujukan, termasuk memastikan rujukan itu benar-benar ada.

**Pengelola referensi**

Mengetik daftar pustaka dengan tangan hampir pasti menghasilkan sitasi yang tidak punya pasangan. **Zotero** dan **Mendeley** menyimpan artikelmu, menyisipkan sitasi di Word, dan menyusun daftar pustakanya. Kalau gaya sitasinya harus diganti, cukup ubah satu pilihan.

Dua hal yang tetap harus kamu periksa sendiri:

- **Metadata yang diambil otomatis sering keliru**: huruf besar pada judul, nama penulis, dan tahun
- **Sitasi harus dari artikel yang kamu baca**, bukan dari daftar pustaka artikel lain
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# KENAPA MENGGANTI SINONIM TETAP KETAHUAN
#
# Pemeriksa kemiripan memotong teks menjadi
# potongan beberapa kata berturutan, lalu
# membandingkan potongan dengan sumber.
#
#   sumber : "metode naive bayes untuk mengklasifikasikan ulasan"
#   sinonim: "metode naive bayes untuk mengelompokkan ulasan"
#
#   potongan 3 kata yang SAMA:
#     (metode, naive, bayes)
#     (naive, bayes, untuk)
#
#   Satu kata diganti hanya merusak potongan
#   yang memuat kata itu. Sisanya tetap cocok.
`,
      penjelasan: `
Pemeriksa kemiripan tidak membaca makna. Ia mencari **potongan kata yang berurutan sama**.

Contoh kode memakai potongan tiga kata, cara paling sederhana dari gagasan ini. Alat komersial memakai cara yang lebih canggih, tetapi prinsipnya serupa.

Saat kamu mengganti satu kata dengan sinonimnya, kamu hanya merusak potongan yang **memuat kata itu**. Untuk potongan tiga kata, satu penggantian merusak paling banyak tiga potongan. Potongan lain di kalimat yang sama tetap utuh.

Di keluaran contoh kode, versi "ganti sinonim" mengganti beberapa kata, termasuk "Penelitian" menjadi "Studi", "mengklasifikasikan" menjadi "mengelompokkan", dan "akurasi" menjadi "ketepatan", tetapi struktur kalimatnya tetap sama persis. Kemiripannya masih **44%**.

Versi "parafrase utuh" menyusun ulang kalimat dari awal: susunannya berbeda dan kata-katanya dipilih sendiri. Kemiripannya **0%**.

Tetapi angka 0% itu bukan izin untuk tidak menyitasi. Gagasan bahwa Naive Bayes bisa mengklasifikasikan ulasan dengan akurat **tetap milik penulis sumber**. Pemeriksa kemiripan tidak bisa mendeteksinya, tetapi penguji yang membaca pustaka yang sama bisa.

Jadi parafrase yang sah memerlukan dua syarat sekaligus: **kalimatmu sendiri** dan **sitasi ke sumber gagasannya**.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Naskah ilmiah: memeriksa sitasi gaya IEEE dan
# memahami cara kerja pemeriksa kemiripan
# (naskah dan pustaka REKAAN untuk latihan)
# ============================================
import re

NASKAH = """
Analisis sentimen ulasan aplikasi banyak memakai Naive Bayes [2].
Model berbasis transformer seperti IndoBERT dilaporkan lebih
unggul [4], [1]. Namun perbandingan pada ulasan aplikasi
berbahasa Indonesia masih terbatas [2], [5].
"""

PUSTAKA = {
    1: "Penulis A, Tolok ukur NLU bahasa Indonesia, 2020.",
    2: "Penulis B, Klasifikasi ulasan dengan Naive Bayes, 2019.",
    3: "Penulis C, Prapemrosesan teks bahasa Indonesia, 2021.",
    4: "Penulis D, Model transformer dua arah, 2019.",
}

# --------------------------------------------
# 1. Sitasi vs daftar pustaka
# --------------------------------------------
dikutip = [int(x) for x in re.findall(r"\[(\d+)\]", NASKAH)]
urut_muncul = list(dict.fromkeys(dikutip))
print("--- pemeriksaan sitasi ---")
print("urutan kemunculan  :", urut_muncul)
print("tidak ada di daftar:", sorted(set(dikutip) - PUSTAKA.keys()))
print("tak pernah dikutip :", sorted(PUSTAKA.keys() - set(dikutip)))
benar_urut = urut_muncul == list(range(1, len(urut_muncul) + 1))
print("urutan gaya IEEE   :", "benar" if benar_urut else "SALAH")
print()

# --------------------------------------------
# 2. Penomoran ulang otomatis sesuai urutan
#    pertama kali dikutip (aturan gaya IEEE)
# --------------------------------------------
ada = [x for x in urut_muncul if x in PUSTAKA]
peta = {lama: baru for baru, lama in enumerate(ada, start=1)}
baru = re.sub(r"\[(\d+)\]",
              lambda m: f"[{peta.get(int(m.group(1)), '?')}]", NASKAH)
print("--- setelah dinomori ulang ---")
print(baru.strip())
for lama, b in peta.items():
    print(f"[{b}] {PUSTAKA[lama]}")
print()

# --------------------------------------------
# 3. Cara kerja kasar pemeriksa kemiripan:
#    bandingkan potongan 3 kata berturutan
# --------------------------------------------
def potongan(teks, n=3):
    kata = re.findall(r"[a-z]+", teks.lower())
    return {tuple(kata[i:i + n]) for i in range(len(kata) - n + 1)}

def mirip(a, b):
    pa, pb = potongan(a), potongan(b)
    return len(pa & pb) / len(pa | pb)

SUMBER = ("Penelitian ini menggunakan metode Naive Bayes untuk "
          "mengklasifikasikan ulasan aplikasi ke dalam kelas positif "
          "dan negatif dengan akurasi yang tinggi.")
VERSI = {
    "salin langsung": SUMBER,
    "ganti sinonim": ("Studi ini menggunakan metode Naive Bayes untuk "
                      "mengelompokkan ulasan aplikasi ke dalam kelas "
                      "positif dan negatif dengan ketepatan yang tinggi."),
    "parafrase utuh": ("Ulasan aplikasi dipilah menjadi positif atau "
                       "negatif memakai pengklasifikasi Naive Bayes, dan "
                       "hasilnya cukup akurat."),
}
print("--- kemiripan dengan sumber (potongan 3 kata) ---")
for nama, teks in VERSI.items():
    print(f"{nama:<15}: {mirip(SUMBER, teks):.0%}")
print("=> mengganti sinonim tetap menyisakan banyak potongan sama;")
print("   parafrase sungguhan tetap WAJIB mencantumkan sitasi")`
  },

  output: `--- pemeriksaan sitasi ---
urutan kemunculan  : [2, 4, 1, 5]
tidak ada di daftar: [5]
tak pernah dikutip : [3]
urutan gaya IEEE   : SALAH

--- setelah dinomori ulang ---
Analisis sentimen ulasan aplikasi banyak memakai Naive Bayes [1].
Model berbasis transformer seperti IndoBERT dilaporkan lebih
unggul [2], [3]. Namun perbandingan pada ulasan aplikasi
berbahasa Indonesia masih terbatas [1], [?].
[1] Penulis B, Klasifikasi ulasan dengan Naive Bayes, 2019.
[2] Penulis D, Model transformer dua arah, 2019.
[3] Penulis A, Tolok ukur NLU bahasa Indonesia, 2020.

--- kemiripan dengan sumber (potongan 3 kata) ---
salin langsung : 100%
ganti sinonim  : 44%
parafrase utuh : 0%
=> mengganti sinonim tetap menyisakan banyak potongan sama;
   parafrase sungguhan tetap WAJIB mencantumkan sitasi`,

  proyek: [
    {
      nama: 'Pemeriksaan terakhir yang terlewat (dua artikel tugas kelompok, semester 4)',
      isi: `Dua artikel tugasku memakai templat jurnal dan gaya IEEE. Aku memeriksanya lagi seperti seorang penyunting:

| Yang diperiksa | Artikel game | Artikel lampu |
|---|---|---|
| Nomor sitasi berurutan sejak pertama muncul | ya, 1 sampai 13 | ya, 1 sampai 7 |
| Semua isi daftar pustaka disebut dengan nomor | ya | baru sebagian |
| Satu gaya sitasi | ya | bercampur dengan nama dan tahun |
| Daftar pustaka urut nomor | ya | 8 sebelum 7, 25 sebelum 24 |
| Kalimat petunjuk templat sudah dihapus | belum, di ucapan terima kasih | belum, di awal bagian hasil |

Baris terakhir paling mudah terjadi. Kalimat seperti "bagian hasil bisa mencapai 50–65% naskah" adalah **petunjuk untuk penulis**, dan ikut terkumpul karena bahasanya terlihat resmi. Penomoran yang bertukar juga khas daftar pustaka yang diketik manual. Aplikasi seperti Zotero mengurus nomor dan urutannya sendiri.

Pemeriksaan yang tidak bisa dilakukan aplikasi hanya satu, dan itu yang paling penting: buka setiap sumber, lalu tanyakan, "Apakah isinya memang mendukung kalimatku?" Beri waktu satu malam khusus untuk itu.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menomori sitasi gaya IEEE menurut urutan daftar pustaka, bukan urutan pertama kali dikutip.',
      kenapa: 'Gaya IEEE mensyaratkan sitasi pertama di teks bernomor [1], yang kedua [2], dan seterusnya. Naskah yang dimulai dengan [2] lalu [4], seperti di contoh kode, langsung terlihat salah oleh penelaah.',
      benar: 'Gunakan pengelola referensi seperti Zotero dengan gaya IEEE agar penomoran dan urutan daftar pustaka diatur otomatis.'
    },
    {
      salah: 'Mencantumkan pustaka yang tidak pernah dikutip, atau mengutip nomor yang tidak ada di daftar pustaka.',
      kenapa: 'Keduanya menunjukkan daftar pustaka tidak sinkron dengan naskah. Pustaka yang tidak dikutip terlihat sebagai pengisi, dan sitasi tanpa pustaka membuat klaim tidak bisa diperiksa.',
      benar: 'Cocokkan sitasi dengan daftar pustaka sebelum mengirim, secara manual atau dengan skrip seperti contoh kode.'
    },
    {
      salah: 'Menganggap mengganti sinonim sudah termasuk parafrase.',
      kenapa: 'Struktur kalimat dan sebagian besar urutan kata tetap sama, sehingga pemeriksa kemiripan tetap menemukan banyak potongan yang cocok. Di contoh kode, versi ganti sinonim masih 44% mirip.',
      benar: 'Pahami sumbernya, tutup, lalu tulis ulang dengan susunan dan kata-katamu sendiri, dan tetap cantumkan sitasi.'
    },
    {
      salah: 'Mengira persentase kemiripan rendah berarti bebas plagiarisme.',
      kenapa: 'Gagasan yang diambil tanpa sitasi tetap plagiarisme walaupun kalimatnya sudah berbeda total. Pemeriksa kemiripan hanya membandingkan susunan kata, bukan asal gagasan.',
      benar: 'Sitasi setiap gagasan, data, dan temuan yang berasal dari orang lain, berapa pun persentase kemiripannya.'
    },
    {
      salah: 'Menulis abstrak tanpa angka hasil, misalnya "sistem memberikan hasil yang memuaskan".',
      kenapa: 'Pembaca dan penelaah memutuskan membaca lebih lanjut dari abstrak. Tanpa angka, abstrak tidak menyampaikan temuan apa pun dan tidak bisa dibandingkan dengan penelitian lain.',
      benar: 'Cantumkan hasil utama dengan angka, misalnya "IndoBERT mencapai F1 0,87, lebih tinggi 4 poin dari SVM".'
    },
    {
      salah: 'Mengirim naskah ke jurnal yang menjanjikan terbit dalam beberapa hari dengan biaya tinggi.',
      kenapa: 'Itu ciri jurnal predator: penelaahan tidak dilakukan sungguh-sungguh, dan artikel yang terbit di sana sering tidak diakui untuk syarat kelulusan atau angka kredit.',
      benar: 'Periksa peringkat jurnal di Sinta, lihat dewan redaksi dan artikel terbitan sebelumnya, dan waspadai undangan massal lewat surel.'
    },
    {
      salah: 'Memakai rujukan yang disarankan alat AI tanpa memeriksanya.',
      kenapa: 'Alat AI bisa menghasilkan rujukan yang terlihat meyakinkan tetapi tidak pernah ada. Mencantumkannya sama dengan fabrikasi, dan tanggung jawabnya tetap pada penulis.',
      benar: 'Buka dan baca setiap rujukan sebelum mengutipnya, dan nyatakan penggunaan alat AI sesuai kebijakan jurnal.'
    }
  ],

  analogi: `Bayangkan artikel ilmiah sebagai **laporan perjalanan mendaki gunung**.

- **Pendahuluan** — kenapa gunung ini layak didaki, siapa yang sudah pernah ke sana, dan jalur mana yang belum pernah dicoba
- **Metode** — jalur yang kamu ambil, peralatan, waktu berangkat, cukup rinci sehingga orang lain bisa mengikuti persis
- **Hasil** — apa yang kamu temukan di setiap pos: ketinggian, suhu, kondisi jalur, tanpa opini
- **Pembahasan** — kenapa jalur ini lebih cepat atau lebih lambat dari jalur lain, dan apa yang perlu diperhatikan pendaki berikutnya

Sitasi adalah **papan penunjuk jalan** yang menyebut siapa yang pertama kali membuka setiap jalur. Tanpa papan itu, pembaca mengira semua jalur kamu temukan sendiri.

Dan **mengganti sinonim** itu seperti mengecat ulang papan penunjuk jalan orang lain dengan warna berbeda, lalu memasang namamu di atasnya. Bentuk papannya, posisinya, dan arah panahnya tetap sama. Siapa pun yang pernah lewat jalur itu langsung tahu itu papan siapa.

Parafrase yang sah adalah **membuat papan sendiri** dengan kata-katamu, sambil tetap menulis di bawahnya: *"jalur ini pertama kali dibuka oleh ..."*`,

  latihan: [
    'Sebutkan empat bagian IMRaD beserta pertanyaan yang dijawab masing-masing.',
    'Jelaskan tiga gerakan model CARS, lalu tulis satu paragraf pendahuluan singkat untuk topik skripsi yang kamu minati.',
    'Dari keluaran contoh kode, sebutkan tiga masalah sitasi yang ditemukan beserta cara memperbaikinya.',
    'Jelaskan perbedaan gaya sitasi IEEE dan APA dalam penulisan di teks dan urutan daftar pustaka.',
    'Kenapa versi "ganti sinonim" di contoh kode masih 44% mirip, sedangkan parafrase utuh 0%? Apakah versi 0% boleh tanpa sitasi?',
    'Sebutkan empat bentuk plagiarisme yang sering terjadi tanpa disadari mahasiswa.',
    'Sebutkan empat ciri jurnal predator, dan jelaskan cara memeriksa peringkat jurnal Indonesia.',
    'Tulis abstrak 150 kata untuk penelitian fiktif "perbandingan IndoBERT dan SVM untuk ulasan aplikasi", dengan hasil utama dalam angka.'
  ]
});

TOPICS.push({
  id: 'metpen-kualitatif-dsr',
  judul: 'Penelitian Kualitatif, Campuran & Design Science',
  kategori: 'metpen',
  tag: [
    'kualitatif',
    'wawancara',
    'analisis tematik',
    'triangulasi',
    'mixed methods',
    'design science research',
    'R&D',
    'kejenuhan data'
  ],
  ringkas: 'Meneliti "kenapa" dan "bagaimana", serta menjadikan pembuatan aplikasi sebagai penelitian yang sah.',
  fungsi: `**Untuk pertanyaan yang tidak bisa dijawab dengan angka, dan untuk skripsi yang menghasilkan aplikasi.**

Eksperimen menjawab "seberapa cepat". Kuesioner menjawab "berapa banyak". Keduanya tidak bisa menjawab "**kenapa** petugas tetap memakai buku tulis padahal aplikasinya sudah ada".

Terpakai di:

- **Skripsi membangun sistem** — design science memberi kerangka supaya bukan sekadar laporan pembuatan
- **Mencari kebutuhan pengguna** — wawancara dan pengamatan
- **Menjelaskan hasil yang aneh** — angkanya turun, tetapi kenapa?`,
  feynman: {
    inti: `**Kuantitatif** menimbang apel. **Kualitatif** bertanya kenapa apelnya tidak dimakan.

Di penelitian kualitatif kamu tidak butuh seribu orang. Kamu butuh orang yang **tepat**, dan berhenti saat jawaban mulai berulang. Seperti bertanya jalan: setelah lima orang menunjuk arah yang sama, orang keenam jarang menambah apa-apa.

**Design science** itu penelitian tukang. Kamu membuat alat untuk masalah nyata, mencobanya, lalu menuliskan **apa yang dipelajari** sehingga tukang lain bisa memakainya. Alatnya saja belum menjadi penelitian. Pelajarannya yang menjadi penelitian.`,
    istilah: [
      {
        awam: 'jawaban mulai berulang',
        teknis: 'kejenuhan data'
      },
      {
        awam: 'memberi label pada kalimat',
        teknis: 'pengodean (coding)'
      },
      {
        awam: 'label yang digabung menjadi gagasan',
        teknis: 'tema'
      },
      {
        awam: 'memeriksa dari sumber lain',
        teknis: 'triangulasi'
      },
      {
        awam: 'alat yang dibuat untuk diteliti',
        teknis: 'artefak'
      }
    ],
    uji: [
      'Kenapa sampel kualitatif tidak dihitung dengan rumus Slovin?',
      'Apa yang membedakan design science dari sekadar membuat aplikasi?',
      'Bagaimana cara meyakinkan pembaca bahwa temanya bukan karanganmu?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa mengodekan wawancara, mengukur kesepakatan dua pengode, dan menyusun kerangka design science untuk skripsimu.',
    alat: [
      'Transkrip wawancara yang sudah disamarkan',
      'Python 3',
      'Satu teman untuk menjadi pengode kedua'
    ],
    langkah: [
      {
        judul: 'Tulis pertanyaan "bagaimana" atau "kenapa"',
        isi: 'Kalau jawabannya angka, metodenya bukan ini.'
      },
      {
        judul: 'Pilih narasumber dengan alasan',
        isi: 'Yang sering memakai, yang jarang, dan yang menolak. Yang menolak biasanya paling banyak memberi pelajaran.'
      },
      {
        judul: 'Buat panduan, bukan naskah',
        isi: 'Enam sampai sepuluh pertanyaan terbuka. Minta izin merekam, dan jelaskan datanya dipakai untuk apa.'
      },
      {
        judul: 'Beri kode setiap kalimat',
        isi: 'Label pendek, sedekat mungkin dengan kata narasumber.'
      },
      {
        judul: 'Minta teman mengode sebagian',
        isi: `Hitung kesepakatannya dengan Cohen's kappa. Yang berbeda dibicarakan, lalu definisi kodenya diperjelas.`
      },
      {
        judul: 'Gabungkan menjadi tema',
        isi: 'Tiga sampai lima tema. Setiap tema harus didukung beberapa orang, dan cari juga yang **menentangnya**.'
      }
    ],
    cek: [
      'Setiap tema punya kutipan dari lebih dari satu orang',
      'Ada kasus yang tidak cocok, dan kamu membahasnya',
      'Tidak ada narasumber yang bisa dikenali'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',
  konsep: `**Kuantitatif dan kualitatif**

| | Kuantitatif | Kualitatif |
|---|---|---|
| Pertanyaan | berapa, seberapa besar | kenapa, bagaimana |
| Sampel | banyak, sebisa mungkin acak | sedikit, dipilih dengan sengaja |
| Data | angka | kata, tindakan, dokumen |
| Hasil | bisa digeneralisasi ke populasi | pemahaman mendalam |
| Ukuran mutu | validitas, reliabilitas | kredibilitas, keterlacakan |

**Pendekatan kualitatif**: studi kasus, etnografi, fenomenologi, dan *grounded theory*. Untuk skripsi informatika, **studi kasus** paling sering cocok.

**Analisis tematik** (Braun dan Clarke), enam tahap: mengenali data, membuat kode awal, mencari tema, meninjau tema, memberi nama, lalu menulis laporan.

**Menjaga mutu**

- **Triangulasi**: membandingkan wawancara, pengamatan, dan dokumen
- **Pengecekan narasumber**: ringkasannya ditunjukkan kembali
- **Jejak audit**: dari kutipan ke kode ke tema bisa ditelusuri
- **Refleksivitas**: menulis posisi dan prasangka penelitinya sendiri

**Metode campuran**

| Rancangan | Urutannya |
|---|---|
| Eksplanatori | angka dulu, lalu wawancara untuk menjelaskannya |
| Eksploratori | wawancara dulu, lalu kuesioner untuk mengukurnya |
| Konvergen | bersamaan, lalu dibandingkan |

**Design Science Research** (Peffers dan rekan), enam kegiatan

- Kenali masalah dan alasannya
- Tentukan tujuan solusinya
- Rancang dan buat artefaknya
- Tunjukkan bahwa ia bekerja
- **Evaluasi** terhadap tujuannya
- Sampaikan

Yang sering kurang di skripsi adalah nomor lima. "Semua tombol berfungsi" menjawab apakah programnya jalan. Evaluasi menjawab apakah **masalahnya berkurang**.

**R&D** (misalnya model Borg dan Gall, atau ADDIE di pendidikan) mirip, tetapi tekanannya pada produk yang layak pakai.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def kappa(a, b):
    n = len(a)
    sama = sum(x == y for x, y in zip(a, b)) / n
    kebetulan = sum(a.count(k) / n * b.count(k) / n for k in set(a) | set(b))
    return round((sama - kebetulan) / (1 - kebetulan), 2)

a = ["ribet", "ribet", "takut", "ribet", "biaya", "takut", "ribet", "biaya"]
b = ["ribet", "ribet", "takut", "takut", "biaya", "takut", "ribet", "ribet"]
print("sepakat", sum(x == y for x, y in zip(a, b)), "dari 8, kappa", kappa(a, b))`,
      penjelasan: `Dua orang yang menebak asal pun akan sepakat beberapa kali. **Kappa** mengurangi bagian yang kebetulan itu.

Pegangan yang sering dipakai: di atas 0,6 cukup kuat, di atas 0,8 sangat kuat. Batas ini kebiasaan, bukan hukum alam.

Kappa rendah bukan kegagalan. Biasanya artinya definisi kodenya belum jelas. "Ribet" itu langkahnya banyak, atau tombolnya membingungkan? Bicarakan, tulis definisinya, lalu kodekan ulang.`
    }
  ],
  kode: {
    python: String.raw`# Data karangan: 7 petugas ditanya kenapa masih memakai buku tulis
wawancara = [
    ("N1", [("Kalau listrik mati, bukunya tetap bisa dibaca.", "takut hilang"), ("Masuknya harus tiga kali klik.", "langkah banyak")]),
    ("N2", [("Saya pernah kehilangan data sehari.", "takut hilang"), ("Nulis di buku lebih cepat.", "langkah banyak")]),
    ("N3", [("Antrean panjang, saya tidak sempat mengetik.", "langkah banyak")]),
    ("N4", [("Tidak ada yang mengajari.", "kurang latihan"), ("Takut salah pencet.", "takut hilang")]),
    ("N5", [("Atasan tetap minta bukunya.", "aturan ganda")]),
    ("N6", [("Bukunya diperiksa tiap bulan.", "aturan ganda"), ("Klik-nya banyak.", "langkah banyak")]),
    ("N7", [("Saya malah lebih suka aplikasi.", "KASUS LAWAN")]),
]

print("== Kejenuhan: kode baru per narasumber ==")
kenal = set()
for siapa, isi in wawancara:
    baru = [k for _, k in isi if k not in kenal]
    kenal |= set(baru)
    print(siapa, "kode baru:", len(baru), "| total", len(kenal), baru or "")

TEMA = {"Aplikasi memperlambat saat ramai": {"langkah banyak"},
        "Aplikasi belum dipercaya": {"takut hilang", "kurang latihan"},
        "Organisasi masih meminta buku": {"aturan ganda"}}
print("\n== Tema ==")
for tema, kode in TEMA.items():
    orang = [s for s, isi in wawancara if any(k in kode for _, k in isi)]
    kutip = next(t for _, isi in wawancara for t, k in isi if k in kode)
    print("%-34s %d orang %s\n   \"%s\"" % (tema, len(orang), ",".join(orang), kutip))
print("Kasus lawan:", [s for s, isi in wawancara if any(k == "KASUS LAWAN" for _, k in isi)], "-> wajib dibahas")

print("\n== Design science: tujuan lawan evaluasi ==")
tujuan = [("catat satu peminjaman (detik)", 95, 60, 48, "turun"), ("data hilang per bulan", 6, 0, 1, "turun"),
          ("petugas yang memakai (%)", 40, 80, 85, "naik")]
for apa, awal, target, hasil, arah in tujuan:
    capai = hasil <= target if arah == "turun" else hasil >= target
    print("%-31s awal %3d, target %3d, hasil %3d -> %s" % (apa, awal, target, hasil, "tercapai" if capai else "BELUM, tulis kenapa"))`
  },
  output: `== Kejenuhan: kode baru per narasumber ==
N1 kode baru: 2 | total 2 ['takut hilang', 'langkah banyak']
N2 kode baru: 0 | total 2 
N3 kode baru: 0 | total 2 
N4 kode baru: 1 | total 3 ['kurang latihan']
N5 kode baru: 1 | total 4 ['aturan ganda']
N6 kode baru: 0 | total 4 
N7 kode baru: 1 | total 5 ['KASUS LAWAN']

== Tema ==
Aplikasi memperlambat saat ramai   4 orang N1,N2,N3,N6
   "Masuknya harus tiga kali klik."
Aplikasi belum dipercaya           3 orang N1,N2,N4
   "Kalau listrik mati, bukunya tetap bisa dibaca."
Organisasi masih meminta buku      2 orang N5,N6
   "Atasan tetap minta bukunya."
Kasus lawan: ['N7'] -> wajib dibahas

== Design science: tujuan lawan evaluasi ==
catat satu peminjaman (detik)   awal  95, target  60, hasil  48 -> tercapai
data hilang per bulan           awal   6, target   0, hasil   1 -> BELUM, tulis kenapa
petugas yang memakai (%)        awal  40, target  80, hasil  85 -> tercapai`,
  proyek: [
    {
      nama: 'Tiga puluh tiga menit yang bisa dianalisis (proyek KWU kelompok)',
      isi: 'Kelompok KWU-ku mewawancarai pemilik usaha susu selama sekitar 33 menit, lalu menulis hasilnya sebagai cerita. Itu data kualitatif yang bagus dan belum dikodekan. Dengan satu narasumber, temanya tidak bisa disebut pola. Tetapi sebagai **studi kasus tunggal** ia sah, asalkan ditambah sumber lain: pengamatan saat kunjungan dan catatan penjualan. Itulah triangulasi dalam ukuran kecil.'
    },
    {
      nama: 'Aplikasi tugas kuliah yang hampir menjadi penelitian (situs catatan kuliah)',
      isi: 'Banyak proyek di situs ini berhenti di "aplikasinya berjalan". Menurut kerangka design science, tinggal dua bagian yang kurang: tujuan yang terukur **sebelum** membuat, dan evaluasi terhadap tujuan itu. Proyek IMK kelompokku paling dekat, karena punya kebutuhan, prototipe, dan pengujian dengan 17 responden. Yang belum ada adalah angka pembanding dari sistem lamanya.'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memakai rumus Slovin untuk menentukan jumlah narasumber wawancara.',
      kenapa: 'Rumus itu untuk memperkirakan proporsi dari sampel acak, bukan untuk kedalaman.',
      benar: 'Pilih dengan sengaja, dan berhenti saat tidak ada kode baru.'
    },
    {
      salah: 'Menghitung persen dari enam narasumber.',
      kenapa: '"67% petugas mengeluh" terdengar seperti survei, padahal hanya empat orang yang tidak dipilih acak.',
      benar: 'Tulis "empat dari enam narasumber", lalu jelaskan isinya.'
    },
    {
      salah: 'Hanya menampilkan kutipan yang mendukung.',
      kenapa: 'Pembaca tidak bisa menilai apakah temanya dipaksakan.',
      benar: 'Cari kasus yang menentang, dan jelaskan apa yang membuatnya berbeda.'
    },
    {
      salah: 'Menyebut pembuatan aplikasi sebagai penelitian tanpa evaluasi.',
      kenapa: 'Tidak ada pengetahuan baru yang bisa dipakai orang lain.',
      benar: 'Tetapkan tujuan terukur di awal, lalu nilai artefaknya terhadap tujuan itu.'
    }
  ],
  analogi: `Bayangkan dokter hewan dan seekor kucing yang tidak mau makan.

**Kuantitatif**: menimbang makanannya setiap hari. Turun 40%. Angkanya jelas, sebabnya tidak.

**Kualitatif**: duduk di lantai dan memperhatikan. Ternyata mangkuknya dipindah ke sebelah mesin cuci.

**Design science**: membuat mangkuk yang lebih tinggi, mencobanya dua minggu, menimbang lagi, lalu menulis **kenapa** tinggi mangkuk berpengaruh, supaya pemilik kucing lain bisa memakainya.`,
  latihan: [
    'Ubah "apakah aplikasi ini efektif?" menjadi satu pertanyaan kualitatif dan satu pertanyaan kuantitatif.',
    'Wawancarai dua teman tentang kenapa mereka menunda tugas. Kodekan, lalu bandingkan dengan kode temanmu.',
    'Susun enam kegiatan design science untuk aplikasi yang pernah kamu buat.',
    'Pilih rancangan metode campuran untuk menjelaskan kenapa skor SUS turun setelah pembaruan.',
    'Tulis paragraf persetujuan narasumber dengan bahasa yang mudah.'
  ]
});

TOPICS.push({
  id: 'metpen-anova-skala',
  judul: 'ANOVA, Rancangan Percobaan & Skala Sikap',
  kategori: 'metpen',
  tag: [
    'ANOVA',
    'rancangan acak lengkap',
    'RAL',
    'RAK',
    'faktorial',
    'interaksi',
    'Guttman',
    'Thurstone',
    'Likert',
    'diferensial semantik',
    'uji lanjut'
  ],
  ringkas: 'Membandingkan tiga kelompok atau lebih sekaligus, mengatur percobaan supaya adil, dan memilih skala untuk mengukur sikap.',
  fungsi: `**Membandingkan tiga metode dua-dua berarti tiga kali kesempatan untuk salah. ANOVA bertanya sekali saja.**

Terpakai di:

- **Tugas Akhir** — membandingkan beberapa algoritma, desain, atau pengaturan
- **Uji pengguna** — tiga versi tampilan, mana yang tercepat?
- **Penyetelan model** — apakah pengaruh ukuran data bergantung pada algoritmanya?
- **Kuesioner** — memilih skala yang cocok dengan pertanyaannya`,
  feynman: {
    inti: `Tiga kelas belajar dengan cara berbeda. Nilai rata-ratanya 70, 75, dan 80. Apakah caranya memang berpengaruh?

Lihat dulu **di dalam** tiap kelas. Kalau nilai anak-anaknya hampir sama semua, selisih 5 itu besar. Tetapi kalau di setiap kelas ada yang mendapat 40 dan ada yang 100, selisih 5 bisa terjadi begitu saja.

**ANOVA** membandingkan dua hal: seberapa jauh **antarkelas**, dan seberapa ribut **di dalam kelas**. Kalau yang pertama jauh lebih besar, caranya memang berpengaruh.`,
    istilah: [
      {
        awam: 'seberapa jauh antarkelas',
        teknis: 'ragam antarkelompok'
      },
      {
        awam: 'seberapa ribut di dalam kelas',
        teknis: 'ragam dalam kelompok (galat)'
      },
      {
        awam: 'perbandingan keduanya',
        teknis: 'nilai F'
      },
      {
        awam: 'cara belajar',
        teknis: 'perlakuan atau faktor'
      },
      {
        awam: 'kelas pagi dan kelas siang diatur supaya adil',
        teknis: 'blok'
      }
    ],
    uji: [
      'Kenapa tidak memakai uji t berkali-kali saja?',
      'Setelah ANOVA bilang "ada yang berbeda", apa yang belum kamu ketahui?',
      'Apa artinya dua faktor berinteraksi?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung ANOVA satu arah dengan tangan, memilih rancangan percobaan, dan memilih skala sikap.',
    alat: [
      'Kertas dan kalkulator',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Tulis datanya per kelompok',
        isi: 'Hitung rata-rata tiap kelompok dan rata-rata keseluruhan.'
      },
      {
        judul: 'Hitung jumlah kuadrat antarkelompok',
        isi: 'Jumlahkan n × (rata-rata kelompok − rata-rata total)².'
      },
      {
        judul: 'Hitung jumlah kuadrat dalam kelompok',
        isi: 'Jumlahkan (data − rata-rata kelompoknya)².'
      },
      {
        judul: 'Bagi dengan derajat bebasnya',
        isi: 'k − 1 untuk antar, N − k untuk dalam.'
      },
      {
        judul: 'Bagi keduanya',
        isi: 'F = antar / dalam. Bandingkan dengan tabel atau uji permutasi.'
      }
    ],
    cek: [
      'Jumlah kuadrat antar + dalam = jumlah kuadrat total',
      'Kamu menyebut uji lanjut yang akan dipakai'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Kenapa bukan uji t berulang**

Dengan batas 5 persen, setiap uji punya peluang 5 persen salah menyatakan ada beda. Tiga kelompok berarti 3 uji, dan peluang setidaknya satu salah mendekati **14 persen**. Untuk lima kelompok, 10 uji, sekitar **40 persen**.

**ANOVA satu arah**

| Sumber | Jumlah kuadrat | Derajat bebas | Rata-rata kuadrat |
|---|---|---|---|
| Antar | Σ n (x̄ᵢ − x̄)² | k − 1 | KA |
| Dalam | Σ (x − x̄ᵢ)² | N − k | KD |

**F = KA / KD**. Kalau semua kelompok sama, F berada di sekitar 1.

**Syaratnya**: pengamatan saling bebas, sebaran galatnya kira-kira normal, dan ragam antarkelompok mirip. Kalau tidak terpenuhi, pakai Welch ANOVA atau Kruskal-Wallis.

ANOVA hanya berkata "tidak semuanya sama". Untuk tahu **pasangan mana**, pakai uji lanjut seperti Tukey HSD. Laporkan juga ukuran efeknya, misalnya **η² = JK antar / JK total**.

**Rancangan percobaan**

| Rancangan | Kapan dipakai | Contoh |
|---|---|---|
| Acak lengkap (RAL) | satuan percobaannya seragam | 30 percobaan di satu komputer yang sama |
| Acak kelompok (RAK) | ada sumber beda yang diketahui | setiap algoritma dijalankan di semua laptop, laptop menjadi blok |
| Faktorial | ada dua faktor atau lebih | 3 algoritma × 2 ukuran data |

**Faktorial** punya kelebihan: ia menunjukkan **interaksi**. Interaksi berarti pengaruh satu faktor bergantung pada faktor lain. Kalau ada interaksi yang kuat, jangan menyimpulkan "algoritma A terbaik" tanpa menyebut ukuran datanya.

**Skala sikap**

| Skala | Bentuknya | Cocok untuk |
|---|---|---|
| Likert | beberapa pernyataan, setuju sampai tidak setuju | sikap umum |
| Guttman | pernyataan bertingkat, jawabannya ya atau tidak | tahapan yang menumpuk |
| Diferensial semantik | dua kata berlawanan, misalnya rumit sampai sederhana | kesan terhadap produk |
| Thurstone | pernyataan yang bobotnya ditetapkan penilai lebih dulu | sikap, tetapi mahal dibuat |

Pada **Guttman**, orang yang menjawab ya untuk tingkat 3 seharusnya juga ya untuk tingkat 1 dan 2. Seberapa sering pola itu dipatuhi diukur dengan **koefisien reprodusibilitas** = 1 − galat / jumlah jawaban. Patokan yang lazim adalah minimal 0,90.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `for k in (2, 3, 5, 8):
    uji = k * (k - 1) // 2
    print(f"{k} kelompok: {uji:>2} uji t, peluang salah minimal sekali {1 - 0.95 ** uji:.0%}")`,
      penjelasan: 'Angkanya adalah taksiran dengan menganggap semua uji saling bebas. Pada kenyataannya tidak sepenuhnya bebas, tetapi arahnya benar: makin banyak perbandingan, makin mudah "menemukan" beda yang tidak ada.'
    },
    {
      bahasa: 'python',
      kode: `jawaban = {                      # tahap: punya akun, pernah unggah, pernah kolaborasi, pernah merilis
    "R1": [1, 1, 1, 1], "R2": [1, 1, 1, 0], "R3": [1, 1, 0, 0],
    "R4": [1, 0, 1, 0], "R5": [1, 0, 0, 0], "R6": [0, 0, 0, 0],
}
galat = 0
for r, j in jawaban.items():
    skor = sum(j)
    harap = [1] * skor + [0] * (4 - skor)
    e = sum(a != b for a, b in zip(j, harap))
    galat += e
    print(r, j, "sesuai pola" if not e else f"{e} galat")
print(f"koefisien reprodusibilitas = {1 - galat / (len(jawaban) * 4):.3f}")`,
      penjelasan: `R4 melompati satu tahap: pernah berkolaborasi, tetapi belum pernah mengunggah. Jadi polanya tidak rapi.

Kalau skalanya baik, skor 3 saja sudah cukup untuk mengetahui jawaban yang mana. Itulah kelebihan Guttman dibanding Likert.`
    }
  ],
  kode: {
    python: String.raw`import random
from statistics import mean

def anova(kelompok):
    semua = [x for g in kelompok for x in g]
    N, k, m = len(semua), len(kelompok), mean(semua)
    antar = sum(len(g) * (mean(g) - m) ** 2 for g in kelompok)
    dalam = sum((x - mean(g)) ** 2 for g in kelompok for x in g)
    return antar, dalam, k - 1, N - k, (antar / (k - 1)) / (dalam / (N - k))

# Waktu menyelesaikan tugas (detik) pada tiga tampilan menu, data rekaan
DATA = {"menu bawah": [21, 24, 19, 23, 22], "menu samping": [28, 31, 27, 26, 30], "menu tersembunyi": [33, 29, 36, 31, 34]}
a, d, da, dd, F = anova(list(DATA.values()))
for n, g in DATA.items(): print(f"  {n:<18} rata-rata {mean(g):.1f}")
print(f"  antar JK {a:.1f} (db {da}), dalam JK {d:.1f} (db {dd}), F = {F:.2f}, eta kuadrat = {a / (a + d):.2f}")

random.seed(1)
semua = [x for g in DATA.values() for x in g]
lebih = 0
for _ in range(5000):
    random.shuffle(semua)
    lebih += anova([semua[:5], semua[5:10], semua[10:]])[4] >= F
print(f"  uji permutasi: {lebih} dari 5000 acakan mencapai F sebesar itu")

print("\nFaktorial 2 x 2: waktu (ms), rata-rata per sel, rekaan")
SEL = {("indeks", "kecil"): 12, ("indeks", "besar"): 15, ("tanpa indeks", "kecil"): 8, ("tanpa indeks", "besar"): 95}
for alg in ("indeks", "tanpa indeks"):
    print(f"  {alg:<13} kecil {SEL[alg, 'kecil']:>3}  besar {SEL[alg, 'besar']:>3}  pengaruh ukuran {SEL[alg, 'besar'] - SEL[alg, 'kecil']:+}")
print("  selisih pengaruhnya =", (95 - 8) - (15 - 12), "-> ada interaksi yang kuat")`
  },
  output: `  menu bawah         rata-rata 21.8
  menu samping       rata-rata 28.4
  menu tersembunyi   rata-rata 32.6
  antar JK 296.4 (db 2), dalam JK 61.2 (db 12), F = 29.06, eta kuadrat = 0.83
  uji permutasi: 0 dari 5000 acakan mencapai F sebesar itu

Faktorial 2 x 2: waktu (ms), rata-rata per sel, rekaan
  indeks        kecil  12  besar  15  pengaruh ukuran +3
  tanpa indeks  kecil   8  besar  95  pengaruh ukuran +87
  selisih pengaruhnya = 84 -> ada interaksi yang kuat`,
  proyek: [
    {
      nama: 'Indeks yang justru lebih lambat (percobaan untuk catatan ini)',
      isi: `Tabel faktorial di contoh kode memakai angka rekaan, tetapi polanya nyata di basis data. Pada data **kecil**, membaca seluruh tabel lebih cepat daripada memakai indeks. Pada data **besar**, keadaannya berbalik jauh.

Kalau peneliti hanya melaporkan rata-rata, ia akan menulis "indeks lebih cepat", dan itu salah untuk data kecil. Kalau ia hanya menguji data kecil, ia akan menulis kebalikannya. Interaksi seperti ini hanya terlihat kalau **kedua** faktornya diuji bersama.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Langsung menyebut kelompok terbaik setelah ANOVA signifikan.',
      kenapa: 'ANOVA hanya menyatakan tidak semuanya sama.',
      benar: 'Lanjutkan dengan uji lanjut seperti Tukey HSD.'
    },
    {
      salah: 'Menjalankan semua percobaan A dulu, lalu semua B.',
      kenapa: 'Laptop yang makin panas membuat B terlihat lebih lambat.',
      benar: 'Acak urutannya, atau jadikan putaran sebagai blok.'
    },
    {
      salah: 'Menghitung 10 kali pengukuran dari satu orang sebagai 10 responden.',
      kenapa: 'Pengukurannya tidak saling bebas.',
      benar: 'Ambil rata-rata per orang, atau pakai ANOVA pengukuran berulang.'
    }
  ],
  analogi: `Tiga stasiun radio di mobil.

Kalau sinyalnya jernih, kamu langsung tahu ketiganya memutar lagu berbeda. Kalau penuh desis, kamu tidak yakin. **F** adalah perbandingan antara lagunya dan desisnya.

Rancangan yang baik mengecilkan desisnya **sebelum** kamu mulai mendengarkan. Itu selalu lebih murah daripada memutar radio lebih lama.`,
  latihan: [
    'Hitung F untuk tiga kelompok: (4, 5, 6), (6, 7, 8), (8, 9, 10).',
    'Berapa uji t yang dibutuhkan untuk 6 kelompok, dan berapa kira-kira peluang salah minimal sekali?',
    'Kamu membandingkan 4 algoritma di 3 laptop berbeda. Rancangan apa yang dipilih, dan apa bloknya?',
    'Buat empat pernyataan Guttman tentang pemakaian Git, dari yang paling mudah sampai yang paling sulit.',
    'Rancang percobaan faktorial untuk skripsi tentang kecepatan pencarian. Sebutkan faktor, taraf, jumlah sel, dan ulangannya.'
  ]
});
