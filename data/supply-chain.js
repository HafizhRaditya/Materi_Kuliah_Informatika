/* ============================================================
   supply-chain.js — materi Supply Chain Management
   (mata kuliah pilihan Teknik Komputer)

   Mata kuliah ini TIDAK ada di Informatika. Silabus resminya
   tidak ditemukan di dokumen kurikulum yang dibaca, jadi pokok
   bahasannya disusun dari nama dan uraian mata kuliahnya, dengan
   rujukan:

     - Chopra & Meindl, "Supply Chain Management: Strategy,
       Planning, and Operation"
     - Hyndman & Athanasopoulos, "Forecasting: Principles and
       Practice"
     - Standar GS1 untuk kode barang dan EPCIS

   EOQ, stok pengaman, dan efek cambuk sudah dibahas di mpi.js
   dan erp.js, jadi di sini tidak diulang. Semua angka penjualan
   dan ongkos di contoh kode adalah angka buatan.
   ============================================================ */

TOPICS.push({
  id: 'scm-ramal',
  judul: 'Meramal Permintaan: Tren, Musim & Mengukur Galatnya',
  kategori: 'scm',
  tag: ['peramalan', 'forecasting', 'Holt-Winters', 'exponential smoothing', 'MASE', 'bias', 'permintaan jarang', 'Croston'],
  ringkas: 'Setiap ramalan pasti salah. Yang membedakan ramalan yang baik: ia tahu seberapa salah dirinya.',

  fungsi: `**Memperkirakan berapa yang akan laku, dan seberapa jauh perkiraan itu bisa meleset.**

Terpakai di:

- **Toko dan gudang**: beli berapa minggu depan?
- **Pabrik**: berapa bahan dan lembur
- **Server**: kapan harus menambah kapasitas
- **Rumah sakit** dan persediaan obat`,

  feynman: {
    inti: `Penjual es teh tahu besok akan laku kira-kira sebanyak hari ini. Itu ramalan paling malas, dan ternyata **sulit dikalahkan**. Setiap rumus canggih harus dibandingkan dengan si pemalas itu dulu. Kalau kalah, buang rumusnya.

Lalu ia memperhatikan pola. Akhir pekan lebih ramai: itu **musim**. Setiap bulan naik sedikit: itu **tren**. Kemarin ada rombongan bus: itu **kebetulan**, dan tidak boleh diikuti.

Ramalan yang baik memisahkan ketiganya. Ia belajar dari hari-hari terakhir lebih banyak daripada tahun lalu, tetapi tidak panik karena satu hari yang aneh.

Dan ia selalu menyebut dua angka: "Kira-kira 120, bisa meleset 25." Angka kedua itulah yang menentukan berapa stok cadangannya.`,
    istilah: [
      { awam: 'besok sama dengan hari ini', teknis: 'ramalan naif' },
      { awam: 'data baru lebih dipercaya daripada data lama', teknis: 'pemulusan eksponensial' },
      { awam: 'naik turun yang berulang', teknis: 'musiman' },
      { awam: 'selalu meleset ke arah yang sama', teknis: 'bias' },
      { awam: 'galat dibanding ramalan naif', teknis: 'MASE' }
    ],
    uji: [
      'Kenapa galat ramalan di data yang sudah pernah dilihat tidak boleh dipercaya?',
      'Kenapa meramal seluruh toko lebih mudah daripada meramal satu barang?',
      'Apa yang salah dengan MAPE untuk barang yang kadang tidak laku sama sekali?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa meramal penjualan sebuah barang, membandingkannya dengan ramalan naif, dan mendeteksi saat ramalannya mulai berat sebelah.',
    alat: ['Catatan penjualan minimal dua tahun bulanan atau dua bulan harian', 'Python'],
    langkah: [
      { judul: 'Gambar datanya dulu', isi: 'Tren? Musim? Lubang karena stok habis?' },
      { judul: 'Sisihkan bagian akhirnya', isi: 'Seperempat terakhir tidak boleh dilihat model.' },
      { judul: 'Hitung ramalan naif', isi: 'Dan naif musiman: sama dengan bulan yang sama tahun lalu.' },
      { judul: 'Coba pemulusan', isi: 'Tanpa tren, dengan tren, dengan musim.' },
      { judul: 'Bandingkan MASE-nya', isi: 'Di bawah 1 berarti mengalahkan si pemalas.' }
    ],
    cek: [
      'Hari stok habis ditandai, bukan dicatat sebagai "permintaan nol"',
      'Ramalan selalu disertai rentangnya',
      'Bias dipantau setiap bulan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: menguji ramalan tanpa curang',

  konsep: `
**Pemulusan eksponensial**: \`ramalan = α·nyata + (1 − α)·ramalan_lama\`. α besar: cepat berubah, gelisah. α kecil: tenang, terlambat.

**Holt–Winters**: tiga catatan yang dimuluskan sendiri-sendiri.

- Tingkat: \`L = α·(y − S_lama) + (1 − α)·(L + T)\`
- Tren: \`T = β·(L − L_lama) + (1 − β)·T\`
- Musim: \`S = γ·(y − L) + (1 − γ)·S_lama\`

Ramalan h langkah ke depan: \`L + h·T + S\`. Kalau goyangan musimnya membesar bersama tingkatnya, pakai versi perkalian.

**Mengukur galat**

| Ukuran | Rumus | Catatan |
|---|---|---|
| MAE | rata-rata besarnya galat, tanpa tanda | dalam satuan barang |
| MAPE | rata-rata besarnya galat/nyata | meledak saat nyata mendekati nol |
| MASE | MAE/MAE naif | 1 = sama dengan naif |
| Bias | rata-rata galat | harus dekat nol |

**Sinyal lacak** = jumlah galat/MAD. Di luar ±4: ramalannya sudah berat sebelah.

**Aturan umum**

- Makin jauh ke depan, makin meleset
- Gabungan lebih mudah diramal daripada satuannya
- Rata-rata dari beberapa cara sering mengalahkan yang terbaik

**Permintaan jarang** (suku cadang: 0, 0, 0, 5, 0, …): pemulusan biasa memberi jawaban yang aneh. **Croston** meramal dua hal terpisah: seberapa besar kalau ada, dan seberapa sering.

**Data yang bohong**: penjualan bukan permintaan. Saat stok habis, penjualannya nol, tetapi pembelinya ada. Promosi dan lebaran ditandai sendiri.

Regresi dan selang keyakinan ada di Probabilitas dan Statistika. Jaringan saraf untuk deret waktu ada di Jaringan Syaraf Tiruan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def uji_mundur(data, cara, mulai):
    """Setiap langkah hanya boleh melihat masa lalunya sendiri."""
    galat = []
    for t in range(mulai, len(data)):
        ramal = cara(data[:t])                    # data[t] belum terlihat
        galat.append(data[t] - ramal)
    return galat

def mase(galat, data):
    naif = [abs(b - a) for a, b in zip(data, data[1:])]
    return (sum(map(abs, galat)) / len(galat)) / (sum(naif) / len(naif))`,
      penjelasan: `
Seluruh kejujurannya ada di \`data[:t]\`. Irisan itu berhenti **sebelum** t. Satu huruf salah (\`data[:t+1]\`) membuat modelnya mengintip jawaban, dan hasilnya tampak luar biasa sampai dipakai sungguhan.

Cara ini disebut *rolling origin*. Berbeda dari memecah data secara acak, yang untuk deret waktu berarti belajar dari **bulan depan** untuk meramal bulan lalu.

\`mase\` membandingkan dengan ramalan paling malas. Hasil 0,6 berarti galatnya 40% lebih kecil daripada orang yang hanya berkata "sama seperti kemarin".
`
    }
  ],

  kode: {
    python: String.raw`# Lima cara meramal, bias yang tertangkap, gabungan lebih mudah, stok habis yang menipu, dan Croston
import math, random
random.seed(14)
MUSIM = [-18, -12, -5, 0, 6, 14, 8, 2, -4, -2, 5, 26]
data = [100 + 1.4 * t + MUSIM[t % 12] + random.gauss(0, 6) for t in range(60)]
def hw(d, a=.3, b=.08, g=.3, m=12):
    L = sum(d[:m]) / m; T = (sum(d[m:2 * m]) - sum(d[:m])) / m / m; S = [v - L for v in d[:m]]
    for t in range(m, len(d)): lama = L; L = a * (d[t] - S[t % m]) + (1 - a) * (L + T); T = b * (L - lama) + (1 - b) * T; S[t % m] = g * (d[t] - L) + (1 - g) * S[t % m]
    return L + T + S[len(d) % m]
def ses(d, a=.3):
    r = d[0]
    for v in d: r = a * v + (1 - a) * r
    return r
CARA = {"naif (sama dengan bulan lalu)": lambda d: d[-1], "rata-rata 3 bulan": lambda d: sum(d[-3:]) / 3, "pemulusan eksponensial": ses, "sama dengan tahun lalu": lambda d: d[-12], "Holt-Winters": hw}
uji = lambda f, d=data, s=36: [d[t] - f(d[:t]) for t in range(s, len(d))]
mae = lambda g: sum(map(abs, g)) / len(g); dasar = mae(uji(CARA["naif (sama dengan bulan lalu)"]))
print("1) Lima tahun penjualan, dua tahun terakhir diramal satu per satu")
for n, f in CARA.items(): g = uji(f); print(f"   {n:<30} MAE {mae(g):5.1f}, bias {sum(g) / len(g):+5.1f}, dibanding naif {mae(g) / dasar:.2f}")

print("\n2) Pesaing buka di bulan ke-49 dan penjualan turun 25%. Kapan sinyal lacak berbunyi?")
d2 = [v * (.75 if t >= 48 else 1) for t, v in enumerate(data)]
for n in ("pemulusan eksponensial", "sama dengan tahun lalu"):
    jum, mad = 0.0, 8.0; bunyi = None
    for t in range(40, 60):
        e = d2[t] - CARA[n](d2[:t]); jum += e; mad = .1 * abs(e) + .9 * mad
        if abs(jum / mad) > 4 and t >= 48 and bunyi is None: bunyi = t
        if t == 47: jum = 0
    print(f"   {n:<25} " + (f"bulan ke-{bunyi + 1}" if bunyi else "tidak berbunyi"))

print("\n3) Dua puluh varian rasa: meramal satu per satu atau gabungannya?")
varian = [[max(0, random.gauss(20, 8)) for _ in range(60)] for _ in range(20)]; total = [sum(v[t] for v in varian) for t in range(60)]
cv = lambda d: mae(uji(ses, d)) / (sum(d) / 60); print(f"   galat per varian rata-rata {sum(cv(v) for v in varian) / 20:.0%}, galat totalnya {cv(total):.0%}")

print("\n4) Permintaan sebenarnya 20 per hari, stok 15 dan sering habis")
minta = [max(0, round(random.gauss(20, 5))) for _ in range(200)]; jual = [min(15, m) for m in minta]; penuh = [j for j in jual if j < 15]
print(f"   permintaan {sum(minta) / 200:.1f}, yang tercatat terjual {sum(jual) / 200:.1f} -> diramal {sum(jual) / 200:.0f}, dibeli {sum(jual) / 200:.0f}, habis lagi")

jarang = [random.choice((4, 5, 6)) if random.random() < .15 else 0 for _ in range(120)]; z, p, q = 5.0, 6.0, 0
for v in jarang:
    q += 1
    if v: z += .15 * (v - z); p += .15 * (q - p); q = 0
print(f"\n5) Suku cadang yang jarang laku: contoh {jarang[:14]}")
print(f"   Croston: kalau dibeli sekitar {z:.1f} buah, setiap {p:.1f} minggu -> {z / p:.2f} per minggu (nyata {sum(jarang) / 120:.2f}); pemulusan biasa sesudah laku 5: {ses(jarang + [5]):.2f}, tiga minggu kemudian {ses(jarang + [5, 0, 0, 0]):.2f}")`
  },

  output: `1) Lima tahun penjualan, dua tahun terakhir diramal satu per satu
   naif (sama dengan bulan lalu)  MAE  11.8, bias  +1.5, dibanding naif 1.00
   rata-rata 3 bulan              MAE  12.2, bias  +2.8, dibanding naif 1.04
   pemulusan eksponensial         MAE  11.8, bias  +4.6, dibanding naif 1.01
   sama dengan tahun lalu         MAE  15.7, bias +15.7, dibanding naif 1.34
   Holt-Winters                   MAE   6.2, bias  +0.4, dibanding naif 0.52

2) Pesaing buka di bulan ke-49 dan penjualan turun 25%. Kapan sinyal lacak berbunyi?
   pemulusan eksponensial    bulan ke-49
   sama dengan tahun lalu    bulan ke-52

3) Dua puluh varian rasa: meramal satu per satu atau gabungannya?
   galat per varian rata-rata 32%, galat totalnya 8%

4) Permintaan sebenarnya 20 per hari, stok 15 dan sering habis
   permintaan 20.3, yang tercatat terjual 14.7 -> diramal 15, dibeli 15, habis lagi

5) Suku cadang yang jarang laku: contoh [0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0]
   Croston: kalau dibeli sekitar 5.2 buah, setiap 7.4 minggu -> 0.71 per minggu (nyata 0.68); pemulusan biasa sesudah laku 5: 2.48, tiga minggu kemudian 0.85`,

  proyek: [
    {
      nama: 'Mengalahkan peramal paling malas (aplikasi cuaca, responsi Flutter)',
      isi: `Aplikasi cuacaku menampilkan prakiraan dari Open-Meteo. Aplikasinya hanya meneruskan angka itu. Tidak ada bagian yang memeriksa **seberapa bagus** prakiraannya.

Halaman ini memberi cara bertanya yang adil. Simpan prakiraan suhu untuk besok, tunggu, lalu bandingkan dengan yang terjadi. Setelah sebulan, hitung MAE-nya. Setelah itu hitung MAE peramal paling malas: "besok sama dengan hari ini".

Di daerah tropis, si pemalas cukup tangguh untuk **suhu**, karena suhunya memang mirip setiap hari. Jadi selisihnya mungkin kecil. Untuk **hujan** ceritanya lain. Tanpa pembanding, angka "meleset 1 derajat" terdengar hebat. Dengan pembanding, kita tahu apakah kehebatan itu milik modelnya atau milik cuacanya yang membosankan.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menyombongkan galat di data latih.', kenapa: 'Modelnya sudah pernah melihat jawabannya.', benar: 'Uji mundur dengan data yang belum dilihat.' },
    { salah: 'Mencatat hari stok habis sebagai permintaan nol.', kenapa: 'Ramalannya turun, belinya makin sedikit, habis lagi.', benar: 'Tandai, lalu isi dengan taksiran.' },
    { salah: 'Memakai MAPE untuk barang yang jarang laku.', kenapa: 'Dibagi nol, atau membesar tanpa arti.', benar: 'Pakai MASE.' },
    { salah: 'Mengubah ramalan karena satu hari ramai.', kenapa: 'Besoknya kelebihan stok.', benar: 'Biarkan α yang memutuskan seberapa cepat percaya.' }
  ],

  analogi: `Bayangkan **menebak kapan temanmu datang**.

Biasanya ia terlambat 15 menit (tingkat). Kalau hujan, tambah 10 (musim). Belakangan makin parah (tren). Kemarin terlambat satu jam karena ban bocor (kebetulan, lupakan).

Dan kalau kamu **selalu** menebak terlalu cepat, masalahnya bukan pada temanmu. Tebakanmu yang harus digeser.`,

  latihan: [
    'Penjualan tiga bulan: 120, 130, 125. Berapa ramalan rata-rata 3 bulan? Kalau ramalan lama 120, yang terjadi 130, dan α = 0,3, berapa ramalan berikutnya?',
    'Nyata 100, 110, 90. Ramalan 95, 100, 100. Hitung MAE dan bias (nyata − ramalan).',
    'MAE modelmu 8 dan MAE naif 12. Berapa MASE-nya? Kalau toko sebelah punya MAE 3, apakah modelnya lebih baik?',
    'Tulis pencari α terbaik dengan uji mundur, lalu periksa apakah α itu tetap baik di masa sesudahnya.',
    'Produk baru belum punya riwayat sama sekali. Susun cara meramalnya untuk 8 minggu pertama.'
  ],
  kunci: [
    {
      petunjuk: 'Rata-rata biasa. Lalu α × nyata + (1 − α) × lama.',
      jawab: `(120 + 130 + 125)/3 = **125**

0,3 × 130 + 0,7 × 120 = **123**`
    },
    {
      petunjuk: 'Galatnya +5, +10, −10.',
      jawab: `MAE = 25/3 = **8,3**

Bias = 5/3 = **+1,7** (sedikit terlalu rendah)`
    },
    {
      petunjuk: 'Bagi. Lalu ingat bahwa satuannya berbeda.',
      jawab: `8/12 = **0,67**: galatnya sepertiga lebih kecil daripada naif

Belum tentu. Toko sebelah mungkin hanya menjual 10 barang sehari, sehingga galat 3 justru buruk. Bandingkan MASE, bukan MAE.`
    },
    {
      petunjuk: 'Dua lapis: pilih α di bagian tengah, nilai di bagian akhir.',
      bahasa: 'python',
      kode: `import random
random.seed(6)
def buat(jenis, n=160):
    d, tingkat = [], 100.0
    for t in range(n):
        tingkat += random.gauss(0, 4) if jenis == "bergeser" else 0
        d.append(tingkat + random.gauss(0, 10 if jenis != "bergeser" else 4))
    return d
def galat(d, a, mulai, akhir):
    r, g = d[0], []
    for t in range(1, akhir):
        if t >= mulai: g.append(abs(d[t] - r))
        r = a * d[t] + (1 - a) * r
    return sum(g) / len(g)
for jenis in ("tenang", "bergeser"):
    d = buat(jenis); pilihan = [i / 20 for i in range(1, 20)]
    a = min(pilihan, key=lambda a: galat(d, a, 30, 100)); b = min(pilihan, key=lambda a: galat(d, a, 100, 160))
    print(f"{jenis:<9} alfa terpilih {a:.2f} -> MAE di masa depan {galat(d, a, 100, 160):.1f} (naif {galat(d, 1.0, 100, 160):.1f}); alfa terbaik di masa depan ternyata {b:.2f} dengan MAE {galat(d, b, 100, 160):.1f}")`,
      keluaran: `tenang    alfa terpilih 0.05 -> MAE di masa depan 8.9 (naif 11.5); alfa terbaik di masa depan ternyata 0.05 dengan MAE 8.9
bergeser  alfa terpilih 0.80 -> MAE di masa depan 6.2 (naif 6.6); alfa terbaik di masa depan ternyata 0.50 dengan MAE 6.1`,
      catatan: 'Data yang tenang memilih α kecil, data yang bergeser memilih α besar. α terbaik masa lalu bukan yang terbaik di masa depan, tetapi selisih galatnya kecil. Itu melegakan: kamu tidak perlu mencari α sampai dua angka di belakang koma.'
    },
    {
      petunjuk: 'Pinjam riwayat dari yang mirip, lalu cepat belajar.',
      jawab: `**Sebelum dijual**: cari 3–5 produk lama yang mirip (harga, jenis, pembeli). Ambil **bentuk** kurva 8 minggu pertamanya, dinyatakan sebagai persen dari total. Untuk besarnya, tanyakan taksiran kepada tiga orang secara **terpisah**, lalu rata-ratakan.

**Minggu 1–2**: pesan sedikit, dengan pemasok yang bisa mengirim ulang cepat walaupun lebih mahal. Tujuan minggu ini adalah belajar, bukan untung.

**Minggu 3**: penjualan dua minggu dibagi persen kumulatif kurvanya = taksiran total. Contoh: terjual 60 dan kurvanya biasanya sudah 20%, maka totalnya sekitar 300.

**Seterusnya**: perbarui setiap minggu. Bobot data sendiri naik, bobot produk mirip turun.

**Sebutkan rentangnya**: minggu pertama ±60%, minggu keempat ±25%. Orang yang memesan bahan harus tahu bahwa angkanya masih kasar.`
    }
  ]
});

TOPICS.push({
  id: 'scm-sedia',
  judul: 'Kebijakan Persediaan: Sekali Pesan, (s, S) & Menggabungkan Gudang',
  kategori: 'scm',
  tag: ['persediaan', 'newsvendor', 'titik pesan', 'kebijakan s S', 'risk pooling', 'ABC XYZ', 'tingkat layanan'],
  ringkas: 'Roti yang sisa merugikan. Roti yang habis juga merugikan. Berapa yang dipanggang?',

  fungsi: `**Menentukan kapan memesan dan berapa banyak, saat permintaannya tidak pasti.**

Terpakai di:

- **Toko roti**, koran, dan tiket
- **Apotek** dan gudang suku cadang
- **Baju musiman**
- **Server cadangan**: berapa banyak yang disiapkan`,

  feynman: {
    inti: `Kamu membuat roti seharga 5.000, menjualnya 8.000, dan sisanya laku 2.000 di malam hari. Kelebihan satu: rugi 3.000. Kekurangan satu: kehilangan untung 3.000. Sama sakitnya, jadi buat sebanyak permintaan **tengah-tengah**.

Kalau sisanya bisa dijual 4.500, kelebihan hampir tidak sakit. Buat lebih banyak. Kalau sisanya dibuang, buat lebih sedikit. Jawabannya **bukan rata-rata permintaan**. Jawabannya tergantung pada perbandingan dua rasa sakit itu.

Untuk barang yang bisa dipesan ulang, pertanyaannya menjadi dua angka: **kapan** (stok tinggal berapa) dan **sampai berapa** (isi lagi hingga penuh).

Dan ada satu keajaiban kecil: menggabungkan empat gudang kecil menjadi satu mengurangi stok cadangan menjadi **separuhnya**, karena jarang keempat daerah ramai bersamaan.`,
    istilah: [
      { awam: 'satu kali kesempatan memesan', teknis: 'masalah penjual koran (newsvendor)' },
      { awam: 'rugi kurang dibagi rugi kurang ditambah lebih', teknis: 'rasio kritis' },
      { awam: 'kalau stok di bawah s, isi sampai S', teknis: 'kebijakan (s, S)' },
      { awam: 'menggabungkan ketidakpastian', teknis: 'risk pooling' },
      { awam: 'peluang tidak kehabisan', teknis: 'tingkat layanan' }
    ],
    uji: [
      'Kenapa memesan sebanyak rata-rata permintaan sering salah?',
      'Apa beda tingkat layanan per siklus dan persen permintaan yang terpenuhi?',
      'Kapan menggabungkan gudang justru merugikan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung pesanan terbaik untuk barang sekali pesan dan mencari s dan S lewat simulasi.',
    alat: ['Catatan permintaan harian', 'Python'],
    langkah: [
      { judul: 'Tulis dua rasa sakitnya', isi: 'Rugi per barang yang kurang, rugi per barang yang lebih.' },
      { judul: 'Hitung rasio kritisnya', isi: 'Lalu cari permintaan pada persentil itu.' },
      { judul: 'Kelompokkan barangmu', isi: 'ABC menurut nilai, XYZ menurut keteraturan.' },
      { judul: 'Simulasikan (s, S)', isi: 'Setahun, dengan waktu tunggu yang bervariasi.' },
      { judul: 'Bandingkan ongkosnya', isi: 'Simpan, pesan, dan kehabisan.' }
    ],
    cek: [
      'Setiap kelompok punya aturan sendiri, bukan satu aturan untuk semua',
      'Barang dalam perjalanan ikut dihitung',
      'Stok di sistem dicocokkan dengan rak'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: barang di jalan juga barang',

  konsep: `
EOQ, stok pengaman, dan efek cambuk ada di Manajemen Proyek dan ERP. Halaman ini membahas yang belum ada di sana.

**Sekali pesan**

\`rasio kritis = Cu/(Cu + Co)\`

- Cu: rugi karena kurang satu = harga jual − harga beli
- Co: rugi karena lebih satu = harga beli − harga sisa

Pesan sampai peluang permintaan ≤ pesanan sama dengan rasio itu. Untuk sebaran normal: \`μ + z·σ\`.

**Bisa pesan ulang**

| Kebijakan | Aturan | Cocok untuk |
|---|---|---|
| (s, Q) | di bawah s, pesan Q | dipantau terus-menerus |
| (s, S) | di bawah s, isi sampai S | permintaan tidak sama besar |
| (R, S) | setiap R hari, isi sampai S | truk datang setiap Senin |

**Posisi stok** = di rak + dalam perjalanan − utang ke pembeli. Lupa menghitung yang di perjalanan membuatmu memesan **dua kali**.

**Dua arti "layanan 95%"**

- Per siklus: 95 dari 100 kali memesan, tidak kehabisan
- Persen terpenuhi (*fill rate*): 95% barang yang diminta langsung ada. Biasanya jauh lebih tinggi daripada yang pertama

**Menggabungkan**: cadangan n gudang yang permintaannya saling bebas turun dari \`n·z·σ\` menjadi \`√n·z·σ\`. Kalau semuanya ramai bersamaan (lebaran), tidak ada penghematan.

**Menunda** (*postponement*): cat dasar putih dicampur warna di toko. Kaos polos disablon setelah tahu tim mana yang menang.

**ABC–XYZ**

| | X teratur | Y sedang | Z tidak teratur |
|---|---|---|---|
| **A** mahal | otomatis, sering | pantau | pesan sesuai permintaan |
| **B** | otomatis | cadangan sedang | cadangan lebih |
| **C** murah | dua kotak | dua kotak | stok banyak atau hapus |
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def perlu_pesan(rak, dijalan, utang, s, S):
    posisi = rak + sum(dijalan) - utang
    return S - posisi if posisi <= s else 0

def rasio_kritis(jual, beli, sisa):
    kurang, lebih = jual - beli, beli - sisa
    return kurang / (kurang + lebih)`,
      penjelasan: `
Kesalahan klasik ada pada satu kata: \`rak\`. Program yang hanya melihat rak akan memesan lagi **setiap hari** selama kiriman pertama masih di jalan. Tiga hari kemudian datang tiga kiriman sekaligus.

\`posisi\` memperbaikinya. Yang sudah dipesan dianggap sudah dimiliki, yang sudah dijanjikan ke pembeli dianggap sudah pergi.

\`rasio_kritis\` tidak memuat permintaan sama sekali. Ia hanya berbicara tentang **uang**. Permintaannya baru masuk sesudah itu, saat rasionya diubah menjadi jumlah. Memisahkan keduanya membuatmu bisa berdiskusi dengan bagian keuangan tanpa membawa statistik.
`
    }
  ],

  kode: {
    python: String.raw`# Roti sekali pesan, (s, S) dengan barang di jalan, menggabungkan gudang, dua arti layanan, dan ABC-XYZ
import math, random
from statistics import NormalDist
random.seed(10); N = NormalDist()
print("1) Roti: buat Rp5.000, jual Rp8.000, permintaan sekitar 100 +- 25")
minta = [max(0, random.gauss(100, 25)) for _ in range(20000)]
for sisa in (0, 2000, 4500):
    r = 3000 / (3000 + 5000 - sisa); q = 100 + 25 * N.inv_cdf(r); u = lambda q: sum(8000 * min(q, d) + sisa * max(0, q - d) - 5000 * q for d in minta) / len(minta)
    print(f"   sisa laku Rp{sisa:>4}: rasio {r:.2f} -> buat {q:.0f}, untung Rp{u(q) / 1000:.0f} ribu (kalau membuat rata-rata 100: Rp{u(100) / 1000:.0f} ribu)")

def toko(s, S, lihat_jalan=True, hari=3000, tunggu=(3, 6)):
    rng = random.Random(1); rak, jalan = S, []; simpan = pesan = kurang = total = 0; puncak = 0
    for h in range(hari):
        rak += sum(q for t, q in jalan if t == h); jalan = [(t, q) for t, q in jalan if t > h]; d = max(0, round(rng.gauss(20, 7))); total += d; j = min(rak, d); kurang += d - j; rak -= j
        pos = rak + (sum(q for _, q in jalan) if lihat_jalan else 0)
        if pos <= s: jalan.append((h + rng.randint(*tunggu), S - pos)); pesan += 1
        simpan += rak; puncak = max(puncak, rak)
    return simpan / hari, pesan / hari * 30, 1 - kurang / total, puncak
print("\n2) Permintaan 20 per hari, kiriman datang 3-6 hari, s = 120 dan S = 260")
for n, l in (("menghitung barang di jalan", True), ("hanya melihat rak", False)): a, p, f, m = toko(120, 260, l); print(f"   {n:<27} stok rata-rata {a:4.0f}, puncak {m:>4}, pesan {p:4.1f} kali per bulan, terpenuhi {f:.1%}")
ongkos = lambda x: x[0] * 30 * 40 + x[1] * 90000 + (1 - x[2]) * 600 * 5000
b = min(((s, S) for s in range(60, 181, 20) for S in range(s + 60, s + 401, 20)), key=lambda k: ongkos(toko(*k, hari=800))); print(f"   pasangan termurah dari simulasi: s = {b[0]}, S = {b[1]}")

print("\n3) Empat gudang, masing-masing 100 +- 30 per minggu, layanan 97,5%")
for rho in (0, .5, 1): g = math.sqrt(4 * 900 + 12 * rho * 900); print(f"   hubungan antardaerah {rho}: cadangan terpisah {4 * 1.96 * 30:.0f}, digabung {1.96 * g:.0f} (hemat {1 - g / 120:.0%})")

print("\n4) Pesan 400 sekali jalan, selama menunggu laku 100 +- 30, titik pesan 100")
k = [max(0, random.gauss(100, 30) - 100) for _ in range(20000)]; print(f"   siklus tanpa kehabisan {sum(x == 0 for x in k) / 200:.0f}%, tetapi permintaan yang langsung terpenuhi {1 - sum(k) / len(k) / 400:.1%}")

B = [("laptop", 7e6, [4, 5, 4, 5]), ("beras", 14e3, [900, 880, 910, 905]), ("tinta", 9e4, [30, 5, 60, 12]), ("payung", 45e3, [2, 80, 5, 3]), ("pulpen", 3e3, [200, 210, 195, 205]), ("kabel", 25e3, [40, 12, 55, 30])]
nilai = sorted(B, key=lambda b: -b[1] * sum(b[2])); T = sum(b[1] * sum(b[2]) for b in B); kum = 0; print("\n5) ABC (nilai) dan XYZ (keteraturan)")
for n, h, d in nilai:
    a = "A" if kum < .8 * T else "B" if kum < .95 * T else "C"; kum += h * sum(d); m = sum(d) / 4; cv = math.sqrt(sum((v - m) ** 2 for v in d) / 4) / m; print(f"   {n:<7} {h * sum(d) / T:4.0%} dari nilai, keragaman {cv:.2f} -> {a}{'X' if cv < .25 else 'Y' if cv < .7 else 'Z'}")`
  },

  output: `1) Roti: buat Rp5.000, jual Rp8.000, permintaan sekitar 100 +- 25
   sisa laku Rp   0: rasio 0.38 -> buat 92, untung Rp224 ribu (kalau membuat rata-rata 100: Rp220 ribu)
   sisa laku Rp2000: rasio 0.50 -> buat 100, untung Rp240 ribu (kalau membuat rata-rata 100: Rp240 ribu)
   sisa laku Rp4500: rasio 0.86 -> buat 127, untung Rp280 ribu (kalau membuat rata-rata 100: Rp265 ribu)

2) Permintaan 20 per hari, kiriman datang 3-6 hari, s = 120 dan S = 260
   menghitung barang di jalan  stok rata-rata  109, puncak  231, pesan  3.9 kali per bulan, terpenuhi 99.3%
   hanya melihat rak           stok rata-rata  417, puncak 1246, pesan  3.2 kali per bulan, terpenuhi 99.9%
   pasangan termurah dari simulasi: s = 120, S = 420

3) Empat gudang, masing-masing 100 +- 30 per minggu, layanan 97,5%
   hubungan antardaerah 0: cadangan terpisah 235, digabung 118 (hemat 50%)
   hubungan antardaerah 0.5: cadangan terpisah 235, digabung 186 (hemat 21%)
   hubungan antardaerah 1: cadangan terpisah 235, digabung 235 (hemat 0%)

4) Pesan 400 sekali jalan, selama menunggu laku 100 +- 30, titik pesan 100
   siklus tanpa kehabisan 50%, tetapi permintaan yang langsung terpenuhi 97.0%

5) ABC (nilai) dan XYZ (keteraturan)
   laptop   64% dari nilai, keragaman 0.11 -> AX
   beras    26% dari nilai, keragaman 0.01 -> AX
   tinta     5% dari nilai, keragaman 0.79 -> BZ
   payung    2% dari nilai, keragaman 1.48 -> BZ
   kabel     2% dari nilai, keragaman 0.46 -> CY
   pulpen    1% dari nilai, keragaman 0.03 -> CX`,

  proyek: [
    {
      nama: 'Toko yang berhenti di min() (Praktikum Alpro, pertemuan 2)',
      isi: `Program belanja di praktikum Algoritma pertamaku mengurus enam barang. Aturannya: kalau yang dibeli melebihi stok, hitung sebanyak stoknya. Versi Python-nya satu baris per barang: \`hberas * min(bberas, sberas)\`.

Baris itu benar untuk **kasir**. Untuk **pemilik toko**, ada kabar yang hilang di dalam \`min()\`. Pembeli meminta 10, stok tinggal 6, dan program mencatat 6. Empat permintaan yang tidak terpenuhi lenyap tanpa jejak. Di akhir bulan, catatannya berkata "terjual 6", dan pemilik memesan 6 lagi.

Tambahannya satu baris: \`luput = max(0, minta - stok)\`. Angka itu yang dibutuhkan setiap rumus di halaman ini. Soal praktikumnya memang hanya meminta totalnya, jadi programnya tidak salah. Hanya saja, angka yang dibuang itu justru yang paling dicari pemilik toko.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memesan sebanyak rata-rata permintaan.', kenapa: 'Untuk barang yang untungnya besar, terlalu sering habis.', benar: 'Hitung rasio kritisnya.' },
    { salah: 'Melihat rak saja saat memutuskan memesan.', kenapa: 'Memesan berkali-kali selama kiriman di jalan.', benar: 'Pakai posisi stok.' },
    { salah: 'Satu aturan "stok dua minggu" untuk semua barang.', kenapa: 'Laptop menumpuk, beras habis.', benar: 'Kelompokkan ABC–XYZ.' },
    { salah: 'Menggabungkan semua gudang karena cadangannya hemat.', kenapa: 'Ongkos kirim dan waktu tunggunya naik.', benar: 'Gabungkan yang mahal dan jarang laku saja.' }
  ],

  analogi: `Bayangkan **membawa payung**.

Kalau kehujanan membuat laptopmu rusak, kamu membawa payung walaupun peluang hujannya hanya 20%. Kalau hanya membuat rambut basah, kamu menunggu sampai 70%.

Kamu tidak pernah bertanya "rata-ratanya hujan atau tidak?". Kamu membandingkan dua rasa sakit. Itulah rasio kritis.`,

  latihan: [
    'Beli 5.000, jual 8.000, sisa laku 2.000. Permintaan 100 ± 20. Berapa yang dipesan?',
    'Barang yang sama, tetapi untung per barangnya 12.000 dan rugi sisanya 3.000. Berapa (z untuk 0,8 adalah 0,84)?',
    'Sembilan toko masing-masing menyimpan cadangan 60. Berapa cadangannya kalau disatukan, dengan permintaan saling bebas?',
    'Tulis simulasi untuk barang yang **kedaluwarsa** setelah 3 hari, dan cari sampai berapa raknya diisi setiap pagi.',
    'Kantin kampusmu punya 12 menu dan sering kehabisan tiga menu favorit jam 12.30. Rancang aturan persediaannya tanpa membeli perangkat lunak apa pun.'
  ],
  kunci: [
    {
      petunjuk: 'Cu = 3.000 dan Co = 3.000.',
      jawab: `Rasio = 0,5, z = 0

Pesan **100**. Di sini rata-rata kebetulan benar.`
    },
    {
      petunjuk: 'Rasio = 12/(12 + 3).',
      jawab: '0,8 → 100 + 0,84 × 20 = **117**'
    },
    {
      petunjuk: 'Dibagi akar jumlah toko.',
      jawab: `Terpisah: 9 × 60 = 540

Digabung: 540/√9 = **180**`
    },
    {
      petunjuk: 'Simpan stok sebagai daftar umur. Jual yang paling tua lebih dulu.',
      bahasa: 'python',
      kode: `import random
def untung(S, umur=3, hari=6000, tua_dulu=True):
    rng = random.Random(2); rak = [0] * umur; hasil = buang = luput = 0
    for _ in range(hari):
        buang += rak.pop(0); rak.append(max(0, S - sum(rak))); hasil -= rak[-1] * 5      # pagi: buang yang basi, isi sampai S
        d = max(0, round(rng.gauss(40, 14)))
        for i in (range(umur) if tua_dulu else range(umur - 1, -1, -1)):
            j = min(rak[i], d); rak[i] -= j; d -= j; hasil += j * 9
        luput += d
    return hasil / hari, buang / hari, luput / hari
for S in (30, 40, 50, 60, 80, 120):
    a, b, c = untung(S); print(f"isi sampai {S:>3}: untung {a:6.1f} ribu per hari, dibuang {b:4.1f}, luput {c:4.1f}")
a, b, c = untung(60, tua_dulu=False); print(f"isi sampai  60, pembeli mengambil yang paling baru: untung {a:.1f} ribu, dibuang {b:.1f}")`,
      keluaran: `isi sampai  30: untung  112.1 ribu per hari, dibuang  0.0, luput 11.9
isi sampai  40: untung  137.5 ribu per hari, dibuang  0.0, luput  5.5
isi sampai  50: untung  151.9 ribu per hari, dibuang  0.0, luput  1.9
isi sampai  60: untung  157.6 ribu per hari, dibuang  0.0, luput  0.5
isi sampai  80: untung  157.9 ribu per hari, dibuang  0.3, luput  0.0
isi sampai 120: untung  137.7 ribu per hari, dibuang  4.4, luput  0.0
isi sampai  60, pembeli mengambil yang paling baru: untung 135.0 ribu, dibuang 4.6`,
      catatan: 'Kalau pembeli bebas memilih dari rak, mereka mengambil yang paling segar, dan yang tua dibuang. Karena itu rak susu di toko diisi dari **belakang**.'
    },
    {
      petunjuk: 'Yang dibutuhkan catatan sederhana dan satu keputusan jam 11.',
      jawab: `**Seminggu mencatat**: untuk tiga menu favorit, tulis jam berapa habis dan **berapa orang yang masih menanyakannya** setelah itu (coret garis di kertas). Tanpa angka kedua, permintaannya tidak pernah diketahui.

**Hitung**: untung per porsi 6.000, rugi sisa 3.000 (bisa menjadi menu sore). Rasio = 0,67, jadi siapkan sekitar rata-rata + 0,4 simpangan baku. Bukan rata-rata.

**Keputusan di tengah hari**: masak dua kali. Batch pertama 70% jam 10. Jam 11.30 lihat sisanya: kalau tinggal separuh, masak batch kedua lebih banyak. Ini *postponement*: menunda keputusan sampai tahu lebih banyak.

**Bahan yang sama**: tiga menu favorit dibuat memakai ayam yang sama dengan bumbu akhir berbeda. Cadangan ayamnya digabung, tidak perlu tiga cadangan.

**Hapus**: menu yang laku di bawah 3 porsi sehari. Dari 12 menjadi 8 menu, dapurnya lebih cepat dan sisanya berkurang.

**Ukur lagi** setelah dua minggu: berapa coretan yang tersisa?`
    }
  ]
});

TOPICS.push({
  id: 'scm-gudang',
  judul: 'Gudang & RFID: Penempatan, Pengambilan & Ketelitian Stok',
  kategori: 'scm',
  tag: ['gudang', 'slotting', 'order picking', 'RFID', 'barcode', 'EAN-13', 'cycle counting', 'slotted ALOHA', 'ketelitian stok'],
  ringkas: 'Di gudang, separuh waktu kerja habis untuk berjalan. Pindahkan barangnya, bukan orangnya.',

  fungsi: `**Menyimpan barang supaya cepat ditemukan, dan membuat catatan yang cocok dengan rak.**

Terpakai di:

- **Gudang toko daring**
- **Perpustakaan** dan arsip
- **Apotek** rumah sakit
- **Pakaian**: stok opname dengan RFID dalam hitungan menit`,

  feynman: {
    inti: `Lihat dapur di rumahmu. Garam ada di dekat kompor. Cetakan kue lebaran ada di lemari paling atas. Tidak ada yang mengajarimu, tetapi kamu sudah menerapkan aturan pertama gudang: **yang sering diambil diletakkan paling dekat**.

Aturan kedua: jangan bolak-balik. Kalau lima pesanan butuh barang di lorong yang sama, ambil sekaligus.

Lalu masalah yang lebih licik. Komputer berkata "ada 3". Raknya kosong. Barang itu hilang, salah taruh, atau salah hitung. Komputer tidak akan memesan lagi, karena menurutnya masih ada tiga. Barang itu **tidak akan pernah laku lagi**, dan tidak ada yang tahu kenapa. Namanya stok hantu.

RFID membantu di sini: ratusan barang bisa "disapa" sekaligus tanpa dilihat satu per satu.`,
    istilah: [
      { awam: 'menentukan letak setiap barang', teknis: 'slotting' },
      { awam: 'mengambil barang untuk pesanan', teknis: 'picking' },
      { awam: 'tanda yang dibaca dengan radio', teknis: 'RFID' },
      { awam: 'menghitung sebagian kecil setiap hari', teknis: 'cycle counting' },
      { awam: 'ada di komputer, tidak ada di rak', teknis: 'stok hantu' }
    ],
    uji: [
      'Kenapa stok hantu lebih merusak daripada stok yang tercatat nol?',
      'Apa yang bisa dilakukan RFID tetapi tidak bisa dilakukan barcode, dan sebaliknya?',
      'Kenapa menghitung semua barang sekali setahun kurang berguna?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menata ulang letak barang dari data pengambilan, dan merancang penghitungan berkala.',
    alat: ['Catatan pengambilan barang', 'Denah gudang', 'Python'],
    langkah: [
      { judul: 'Hitung seberapa sering', isi: 'Berapa kali setiap barang diambil, bukan berapa banyak jumlahnya.' },
      { judul: 'Hitung jarak setiap rak', isi: 'Dari meja pengemasan, dengan berjalan.' },
      { judul: 'Cocokkan urutannya', isi: 'Tersering ke terdekat. Berat di bawah.' },
      { judul: 'Cari pasangan', isi: 'Barang yang sering dipesan bersama diletakkan berdekatan.' },
      { judul: 'Buat jadwal hitung', isi: 'A setiap bulan, B setiap tiga bulan, C dua kali setahun.' }
    ],
    cek: [
      'Setiap lokasi punya kode yang bisa dibaca',
      'Selisih dicari sebabnya, bukan hanya dikoreksi',
      'Jarak jalan per pesanan diukur sebelum dan sesudahnya'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: angka periksa yang menangkap salah ketik',

  konsep: `
**Waktu petugas pengambil**: berjalan sekitar 50%, mencari 20%, mengambil 15%, sisanya administrasi.

**Slotting**: urutkan menurut \`ruang yang dibutuhkan/jumlah pengambilan\`. Yang kecil dan sering: di depan, setinggi pinggang.

**Cara mengambil**

| Cara | Cara kerja | Cocok untuk |
|---|---|---|
| Per pesanan | satu orang, satu pesanan | pesanan besar |
| Kelompok (*batch*) | beberapa pesanan sekali jalan | pesanan kecil |
| Daerah (*zone*) | setiap orang menjaga daerahnya | gudang besar |
| Barang ke orang | robot membawa raknya | sangat besar |

**Rute ular (S-shape)**: masuk setiap lorong yang perlu dari satu ujung, keluar di ujung lain.

**Barcode dan RFID**

| | Barcode | RFID pasif UHF |
|---|---|---|
| Harga tanda | hampir gratis | Rp500–2.000 |
| Harus terlihat | ya | tidak |
| Sekali baca | satu | ratusan per detik |
| Jarak | puluhan cm | 1–10 m |
| Musuhnya | sobek, kotor | logam dan cairan |
| Tahu setiap barang | jenisnya saja | setiap **buah** punya nomor sendiri |

**EAN-13**: angka terakhir adalah angka periksa. Kalikan bergantian 1 dan 3 dari kiri, jumlahkan, lalu lengkapi sampai kelipatan 10.

**Tabrakan RFID**: semua tanda menjawab bersamaan. Pembaca memberi beberapa **slot**, setiap tanda memilih acak (slotted ALOHA). Hasil terbaik saat slot sebanyak tanda: 37% slot berhasil. Sisanya diulang.

**Ketelitian stok** = lokasi yang cocok/lokasi yang dihitung. Toko biasa sering hanya 60–70% tepat per barang. Dengan RFID bisa di atas 95%.

**Aturan praktis**: setiap pindah tempat = satu pemindaian. Yang tidak dipindai adalah asal semua selisih.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def periksa(kode12):
    s = sum(int(c) * (3 if i % 2 else 1) for i, c in enumerate(kode12))
    return (10 - s % 10) % 10

def sah(kode13):
    return len(kode13) == 13 and kode13.isdigit() and periksa(kode13[:12]) == int(kode13[12])`,
      penjelasan: `
Kenapa dikalikan 1 dan 3 bergantian? Kalau semua dikali 1, menukar dua angka (\`12\` menjadi \`21\`) tidak mengubah jumlahnya. Dengan 1 dan 3, sebagian besar pertukaran tertangkap.

Sebagian besar, bukan semua. Menukar dua angka bersebelahan yang selisihnya **5** (misalnya 1 dan 6) lolos, karena bedanya 2 × 5 = 10. Satu angka yang salah selalu tertangkap, karena 3 tidak punya faktor persekutuan dengan 10.

\`(10 - s % 10) % 10\` punya \`% 10\` di ujungnya untuk kasus s kelipatan 10. Tanpa itu, angka periksanya menjadi 10, dan setiap kesepuluh barang ditolak.
`
    }
  ],

  kode: {
    python: String.raw`# Menata rak, mengambil berkelompok, tabrakan RFID, stok hantu, dan ketelitian angka periksa
import random
random.seed(13)
LORONG, RAK = 10, 20; jarak = lambda a: abs(a[0] - 4.5) * 3 + a[1] * 1.2 + 4
tempat = [(l, r) for l in range(LORONG) for r in range(RAK)]; bobot = [1 / (i + 1) ** .9 for i in range(200)]
pesanan = [set(random.choices(range(200), bobot, k=random.choice((1, 2, 2, 3, 4)))) for _ in range(1200)]
def ular(isi, letak):
    if not isi: return 0
    L = sorted({letak[b][0] for b in isi}); return len(L) * RAK * 1.2 + (len(L) % 2) * RAK * 1.2 + 3 * (max(L[-1], 4.5) - min(L[0], 4.5)) * 2
acak = dict(zip(range(200), random.sample(tempat, 200))); dekat = dict(zip(range(200), sorted(tempat, key=lambda t: (abs(t[0] - 4.5), t[1])))) 
print("1) 200 barang, 1.200 pesanan: berjalan berapa meter per pesanan?")
for n, l in (("letak acak", acak), ("tersering paling dekat", dekat)):
    satu = sum(ular(p, l) for p in pesanan) / 1200; k = [set().union(*pesanan[i:i + 6]) for i in range(0, 1200, 6)]; print(f"   {n:<23} satu per satu {satu:5.0f} m, enam pesanan sekali jalan {sum(ular(p, l) for p in k) / 1200:5.0f} m")

def baca(n, slot):
    sisa, putaran, pakai = n, 0, 0
    while sisa and putaran < 400:
        f = slot(sisa); isi = [0] * f
        for _ in range(sisa): isi[random.randrange(f)] += 1
        sisa -= isi.count(1); pakai += f; putaran += 1
    return putaran, pakai, sisa
print("\n2) Membaca 200 tanda RFID (1 slot = 1,5 milidetik)")
for n, f in (("selalu 64 slot", lambda s: 64), ("selalu 1.024 slot", lambda s: 1024), ("menyesuaikan jumlah tersisa", lambda s: max(4, s))): p, s, r = baca(200, f); print(f"   {n:<28} {p:>3} putaran, {s:>5} slot = {s * 1.5 / 1000:.2f} detik" + (f", {r} tidak terbaca" if r else ""))

def toko(hitung, hari=720):
    rng = random.Random(4); rak = [30] * 200; komputer = [30] * 200; luput = minta = 0
    for h in range(hari):
        for b in range(200):
            d = rng.choice((0, 0, 1, 1, 2, 3)); minta += d; j = min(d, rak[b]); luput += d - j; rak[b] -= j; komputer[b] -= j
            if rng.random() < .012: rak[b] = max(0, rak[b] - rng.choice((1, 2, 3)))              # hilang, rusak, salah taruh
            if komputer[b] <= 8: rak[b] += 30; komputer[b] += 30
        for b in hitung(h): komputer[b] = rak[b]
    return luput / minta, sum(r == k for r, k in zip(rak, komputer)) / 200, sum(r == 0 and k > 0 for r, k in zip(rak, komputer))
print("\n3) Dua tahun, 1,2% barang hilang satu-tiga buah setiap hari")
for n, f in (("tidak pernah dihitung", lambda h: []), ("semua, setahun sekali", lambda h: range(200) if h % 360 == 359 else []), ("lima barang setiap hari", lambda h: [(h * 5 + i) % 200 for i in range(5)])): l, a, s = toko(f); print(f"   {n:<24} pembeli kecewa {l:5.1%}, catatan cocok {a:4.0%}, stok hantu {s} barang")

periksa = lambda k: (10 - sum(int(c) * (3 if i % 2 else 1) for i, c in enumerate(k)) % 10) % 10
salah1 = tukar = nt = 0
for _ in range(20000):
    k = [str(random.randrange(10)) for _ in range(12)]; k.append(str(periksa(k))); i = random.randrange(12); u = k[:]; u[i] = str((int(u[i]) + random.randrange(1, 10)) % 10); salah1 += periksa(u[:12]) != int(u[12])
    if k[i] != k[i + 1]: nt += 1; u = k[:]; u[i], u[i + 1] = u[i + 1], u[i]; tukar += periksa(u[:12]) != int(u[12])
print(f"\n4) EAN-13: satu angka salah tertangkap {salah1 / 200:.0f}%, dua angka tertukar tertangkap {tukar / nt:.0%}")`
  },

  output: `1) 200 barang, 1.200 pesanan: berjalan berapa meter per pesanan?
   letak acak              satu per satu    91 m, enam pesanan sekali jalan    40 m
   tersering paling dekat  satu per satu    72 m, enam pesanan sekali jalan    30 m

2) Membaca 200 tanda RFID (1 slot = 1,5 milidetik)
   selalu 64 slot                13 putaran,   832 slot = 1.25 detik
   selalu 1.024 slot              2 putaran,  2048 slot = 3.07 detik
   menyesuaikan jumlah tersisa   10 putaran,   496 slot = 0.74 detik

3) Dua tahun, 1,2% barang hilang satu-tiga buah setiap hari
   tidak pernah dihitung    pembeli kecewa 42.0%, catatan cocok   0%, stok hantu 184 barang
   semua, setahun sekali    pembeli kecewa 13.4%, catatan cocok 100%, stok hantu 0 barang
   lima barang setiap hari  pembeli kecewa  0.0%, catatan cocok  76%, stok hantu 0 barang

4) EAN-13: satu angka salah tertangkap 100%, dua angka tertukar tertangkap 89%`,

  proyek: [
    {
      nama: 'Buku yang ada di sistem, tidak ada di rak (tugas UML perpustakaan desa, ADS)',
      isi: `Di mata kuliah Analisis dan Desain Sistem, kelompokku merancang peminjaman buku untuk perpustakaan desa. Status pinjamannya dua: **AKTIF** dan **SELESAI**. Rancangan itu mengandaikan satu hal tanpa menuliskannya: buku yang tidak sedang dipinjam **pasti ada di rak**.

Halaman ini membuat andaian itu kelihatan. Buku yang salah taruh, terbawa, atau rusak akan terus tercatat "tersedia". Warga datang, mencari setengah jam, dan pulang. Petugas tidak tahu, karena tidak ada yang tercatat salah. Itu stok hantu dalam bentuk buku.

Yang kurang bukan RFID yang mahal. Cukup satu tombol "**tidak ditemukan**" di halaman buku, dan kebiasaan memeriksa satu rak setiap hari. Sepuluh rak berarti seluruh perpustakaan diperiksa setiap dua minggu, tanpa pernah menutup pintunya sehari pun.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menata rak menurut abjad atau jenis barang.', kenapa: 'Yang tersering ada di ujung paling jauh.', benar: 'Tata menurut seringnya diambil.' },
    { salah: 'Membeli RFID untuk botol air dan kaleng.', kenapa: 'Cairan dan logam menghalangi radionya.', benar: 'Uji dulu, atau tetap barcode.' },
    { salah: 'Mengoreksi selisih tanpa mencari sebabnya.', kenapa: 'Minggu depan terjadi lagi.', benar: 'Catat alasan: hilang, salah taruh, salah satuan.' },
    { salah: 'Memindai sekali lalu mengetik jumlahnya.', kenapa: 'Dua rasa berbeda tercatat sebagai satu.', benar: 'Pindai setiap buah, atau setiap kotak yang isinya pasti.' }
  ],

  analogi: `Bayangkan **kunci rumah**.

Kamu yakin kuncinya ada di laci. Jadi kamu tidak membuat duplikat. Padahal kuncinya sudah hilang seminggu lalu. Kamu baru tahu pada malam hujan saat berdiri di depan pintu.

Kalau kamu **tahu** kuncinya hilang, masalahnya selesai dalam sehari. Yang berbahaya bukan kehilangan, melainkan **merasa masih punya**.`,

  latihan: [
    'Petugas berjalan 40 m per pesanan dengan laju 1 m/s, ditambah 15 detik mengambil. Berapa pesanan per jam?',
    'Hitung angka periksa untuk 899123456789.',
    'Pembaca RFID harus membaca 100 tanda. Dengan jumlah slot yang ideal, kira-kira berapa slot seluruhnya, dan berapa lama kalau satu slot 2 ms?',
    'Tulis pencari pasangan barang yang sering dipesan bersama, lalu usulkan mana yang didekatkan.',
    'Gudang toko daring milik keluarga (400 barang, 60 pesanan per hari, 2 orang) sering salah kirim. Susun perbaikannya menurut urutan biaya.'
  ],
  kunci: [
    {
      petunjuk: 'Waktu per pesanan 40 + 15 detik.',
      jawab: '3.600/55 = **65 pesanan per jam**'
    },
    {
      petunjuk: 'Kalikan 1, 3, 1, 3, …',
      jawab: `8 + 27 + 9 + 3 + 2 + 9 + 4 + 15 + 6 + 21 + 8 + 27 = 139

140 − 139 = **1**. Kodenya 8991234567891.`
    },
    {
      petunjuk: 'Setiap slot berhasil dengan peluang 1/e.',
      jawab: `100 × 2,72 = **sekitar 272 slot**

272 × 2 ms = **0,54 detik**`
    },
    {
      petunjuk: 'Hitung pasangan, lalu bandingkan dengan yang diharapkan kalau kebetulan (lift).',
      bahasa: 'python',
      kode: `import random
from itertools import combinations
from collections import Counter
random.seed(3)
BARANG = ["kopi", "filter", "gula", "gelas", "teh", "sabun", "sikat", "baterai", "senter", "lakban"]
def pesan():
    p = {b for b in BARANG if random.random() < 0.12}
    if random.random() < 0.18: p |= {"kopi", "filter"}
    if random.random() < 0.08: p |= {"senter", "baterai"}
    if random.random() < 0.30: p.add("gula")
    return p
P = [p for p in (pesan() for _ in range(4000)) if len(p) > 1]
n = len(P); satu = Counter(b for p in P for b in p); dua = Counter(c for p in P for c in combinations(sorted(p), 2))
print(f"{'pasangan':<20}{'bersama':>8}{'lift':>7}")
for (a, b), k in sorted(dua.items(), key=lambda t: -t[1])[:6]:
    print(f"{a + ' + ' + b:<20}{k:>8}{k * n / satu[a] / satu[b]:>7.2f}")
kuat = [(k * n / satu[a] / satu[b], a, b) for (a, b), k in dua.items() if k > 100]
print("didekatkan:", ", ".join(f"{a}-{b}" for l, a, b in sorted(kuat, reverse=True) if l > 1.3))`,
      keluaran: `pasangan             bersama   lift
filter + kopi            781   1.66
gula + kopi              440   0.83
filter + gula            427   0.81
baterai + senter         369   1.96
gula + senter            275   0.81
baterai + gula           267   0.80
didekatkan: baterai-senter, filter-kopi`,
      catatan: 'Gula muncul di banyak pasangan karena memang sering dibeli, bukan karena berhubungan. Lift-nya sekitar 1 atau di bawahnya. Letakkan gula di **depan**, dan dekatkan yang lift-nya tinggi.'
    },
    {
      petunjuk: 'Sebagian besar salah kirim terjadi karena dua barang mirip bersebelahan.',
      jawab: `**Gratis**

1. Catat dua minggu: barang apa tertukar dengan apa. Biasanya 10 pasang menyumbang separuh kesalahan
2. Pisahkan yang mirip. Dua ukuran baju yang sama tidak boleh bersebelahan
3. Beri nomor rak yang besar: A-03-2. Daftar ambil dicetak menurut **urutan rak**, bukan urutan pesanan

**Murah (di bawah Rp500 ribu)**

4. Label barcode dan pemindai (atau kamera ponsel). Saat mengemas, pindai barangnya: layar hijau atau merah
5. Foto isi paket sebelum ditutup. Menyelesaikan sengketa, dan orang lebih teliti saat difoto

**Nanti**

6. Ambil berkelompok: 60 pesanan dalam 10 putaran dengan keranjang bersekat 6
7. RFID: **belum perlu**. Dengan 60 pesanan, barcode menyelesaikan masalahnya

**Ukur**: salah kirim per 100 pesanan sebelum dan sesudah. Orang yang mengambil sebaiknya bukan orang yang memeriksa. Dengan dua orang, mereka bisa bertukar peran setiap hari.`
    }
  ]
});

TOPICS.push({
  id: 'scm-rute',
  judul: 'Rute Pengiriman: Savings, 2-opt & Jendela Waktu',
  kategori: 'scm',
  tag: ['rute', 'VRP', 'TSP', 'Clarke-Wright', '2-opt', 'jendela waktu', 'last mile', 'kapasitas kendaraan'],
  ringkas: 'Kurir berpengalaman menggambar rute tanpa garis bersilangan. Matematika setuju dengannya.',

  fungsi: `**Membagi paket ke kendaraan dan mengurutkan pemberhentiannya, supaya jaraknya pendek dan janjinya ditepati.**

Terpakai di:

- **Kurir** dan pengantaran makanan
- **Bus sekolah** dan jemputan karyawan
- **Truk sampah**
- **Teknisi** yang mengunjungi pelanggan`,

  feynman: {
    inti: `Kamu punya 20 alamat. Cara mengurutkannya lebih banyak daripada jumlah butir pasir di semua pantai. Tidak ada komputer yang bisa mencoba semuanya. Untungnya, kita tidak butuh yang sempurna. Kita butuh yang **cukup bagus dalam satu detik**.

Mulai dari yang bodoh: setiap paket diantar satu mobil, pulang pergi. Boros sekali. Lalu tanyakan untuk setiap pasang alamat: "Kalau keduanya digabung dalam satu perjalanan, berapa yang dihemat?" Gabungkan dari yang paling hemat. Itu metode **savings**, ditemukan tahun 1964 dan masih dipakai.

Setelah itu rapikan: kalau ada dua garis yang **bersilangan**, tukar ujungnya. Rute yang bersilangan selalu bisa dipendekkan. Selalu.

Yang membuatnya sulit di dunia nyata bukan jaraknya, melainkan janjinya: "Antar antara jam 10 dan 12."`,
    istilah: [
      { awam: 'satu kendaraan mengunjungi semua', teknis: 'TSP' },
      { awam: 'banyak kendaraan dengan muatan terbatas', teknis: 'VRP' },
      { awam: 'hemat karena digabung', teknis: 'savings' },
      { awam: 'membalik sepotong rute', teknis: '2-opt' },
      { awam: 'rentang waktu yang dijanjikan', teknis: 'jendela waktu' }
    ],
    uji: [
      'Kenapa rute yang bersilangan pasti bukan yang terpendek?',
      'Kenapa mengantar 100 paket tidak dua kali lebih jauh daripada 50 paket di kota yang sama?',
      'Apa yang terjadi pada jumlah kendaraan kalau semua pelanggan minta jam 10–11?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat rute untuk puluhan alamat dengan muatan dan jendela waktu, lalu menilainya dengan jujur.',
    alat: ['Daftar alamat dengan koordinat', 'Python', 'Peta'],
    langkah: [
      { judul: 'Kumpulkan titik dan waktunya', isi: 'Berapa menit di setiap pemberhentian? Sering lebih lama daripada berjalannya.' },
      { judul: 'Pakai jarak jalan, bukan garis lurus', isi: 'Kalau tidak ada, kalikan 1,3–1,4.' },
      { judul: 'Bangun dengan savings', isi: 'Perhatikan muatannya.' },
      { judul: 'Rapikan dengan 2-opt', isi: 'Sampai tidak ada yang membaik.' },
      { judul: 'Tunjukkan ke kurirnya', isi: 'Jalan mana yang tidak masuk akal? Dengarkan.' }
    ],
    cek: [
      'Rute bisa diubah kurirnya di lapangan',
      'Waktu tempuh memakai jam sibuk',
      'Yang diukur: tepat waktu, bukan hanya kilometer'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: membuang garis yang bersilangan',

  konsep: `
**Savings (Clarke–Wright)**: \`s(i, j) = d(depot, i) + d(depot, j) − d(i, j)\`. Urutkan dari yang terbesar, gabungkan kalau muatannya cukup dan keduanya masih di ujung rute. Biasanya 5–15% di atas terbaik.

**2-opt**: hapus dua garis, balik potongan di antaranya. Terima kalau lebih pendek. **Or-opt**: pindahkan 1–3 titik berurutan ke tempat lain.

**Lebih jauh**: simulated annealing, tabu search, atau pustaka seperti OR-Tools. Untuk 100 titik, hasilnya 1–3% dari yang terbaik.

**Panjang rute terbaik untuk n titik acak di daerah seluas A**

\`≈ 0,71·√(n·A)\` (untuk puluhan titik, kenyataannya 15–50% lebih panjang karena banyak titik di tepi)

Dua kali lebih banyak paket hanya menambah 41% jarak. Karena itu **kepadatan** adalah segalanya di pengiriman: ongkos per paket turun seperti 1/√n.

**Yang ikut membatasi**

- Muatan: berat **dan** isi. Bantal penuh sebelum berat
- Jam kerja kurir
- Jendela waktu: datang terlalu awal harus menunggu, terlambat melanggar janji
- Ganjil-genap, jalan satu arah, parkir

**Waktu, bukan jarak**: mengantar 60 paket × 4 menit = 4 jam hanya untuk **berhenti**. Mengurangi 1 menit per pemberhentian sering lebih berharga daripada rute yang 5% lebih pendek.

**Gagal antar**: penerima tidak ada. Satu kegagalan berarti dua perjalanan. Loker, titik ambil, dan pesan "20 menit lagi" menurunkannya.

**Rute tetap atau berubah**: kurir yang mengenal daerahnya lebih cepat walaupun rutenya tidak optimal. Banyak perusahaan memakai daerah tetap dengan penyesuaian harian.

Peta, jarak di permukaan bumi, dan privasi lokasi ada di Sistem Informasi Geografis.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def dua_opt(r, d):
    """r: urutan titik, diawali dan diakhiri depot"""
    baik = True
    while baik:
        baik = False
        for i in range(1, len(r) - 2):
            for j in range(i + 1, len(r) - 1):
                lama = d(r[i - 1], r[i]) + d(r[j], r[j + 1])
                baru = d(r[i - 1], r[j]) + d(r[i], r[j + 1])
                if baru < lama - 1e-9:
                    r[i:j + 1] = r[i:j + 1][::-1]
                    baik = True
    return r`,
      penjelasan: `
Hanya **dua** jarak lama dan dua jarak baru yang dibandingkan, bukan seluruh rute. Bagian tengahnya dibalik, dan panjangnya tidak berubah, selama jaraknya sama dari kedua arah.

Syarat terakhir itu mudah dilupakan. Di jalan satu arah, d(a, b) tidak sama dengan d(b, a), dan pembalikan mengubah seluruh potongannya. Untuk kota sungguhan, hitung ulang potongan yang dibalik.

\`- 1e-9\` mencegah putaran tak berujung akibat pembulatan: dua rute yang sama panjang bisa saling dianggap "lebih baik" selamanya.
`
    }
  ],

  kode: {
    python: String.raw`# Empat cara membuat rute, kepadatan, jendela waktu, dan berapa harga satu menit
import math, random
random.seed(17)
D = (10, 10); T = [(random.uniform(0, 20), random.uniform(0, 20)) for _ in range(30)]; berat = [random.choice((1, 2, 3)) for _ in T]; KAP = 16; d = math.dist
panjang = lambda r: sum(d(a, b) for a, b in zip([D] + r, r + [D])); total = lambda R: sum(map(panjang, R))
def dua(r):
    r = [D] + r + [D]; baik = True
    while baik:
        baik = False
        for i in range(1, len(r) - 2):
            for j in range(i + 1, len(r) - 1):
                if d(r[i-1], r[j]) + d(r[i], r[j+1]) < d(r[i-1], r[i]) + d(r[j], r[j+1]) - 1e-9: r[i:j+1] = r[i:j+1][::-1]; baik = True
    return r[1:-1]
B = dict(zip(T, berat)); muat = lambda r: sum(B[t] for t in r)
def urut_daftar():
    R = [[]]
    for t in T:
        if muat(R[-1]) + B[t] > KAP: R.append([])
        R[-1].append(t)
    return R
def terdekat():
    sisa, R = set(T), []
    while sisa:
        r, k = [], D
        while (c := [t for t in sisa if muat(r) + B[t] <= KAP]): k = min(c, key=lambda t: d(k, t)); r.append(k); sisa.remove(k)
        R.append(r)
    return R
def savings():
    R = [[t] for t in T]
    for s, a, b in sorted(((d(D, a) + d(D, b) - d(a, b), a, b) for i, a in enumerate(T) for b in T[i+1:]), reverse=True):
        x, y = next(r for r in R if a in r), next(r for r in R if b in r)
        if x is not y and muat(x) + muat(y) <= KAP and a in (x[0], x[-1]) and b in (y[0], y[-1]): R.remove(x); R.remove(y); R.append((x if x[-1] == a else x[::-1]) + (y if y[0] == b else y[::-1]))
    return R
print(f"1) 30 alamat, muatan {KAP}, total beban {sum(berat)}")
for n, f in (("menurut daftar pesanan", urut_daftar), ("selalu ke yang terdekat", terdekat), ("savings", savings)): R = f(); print(f"   {n:<24} {len(R)} mobil, {total(R):5.0f} km; setelah 2-opt {total([dua(r) for r in R]):5.0f} km")

print("\n2) Satu kurir, kota 10 x 10 km: makin padat makin murah")
for n in (10, 20, 40, 80):
    P = [(random.uniform(0, 10), random.uniform(0, 10)) for _ in range(n)]; r, k, s = [], (5, 5), set(P); D = (5, 5)
    while s: k = min(s, key=lambda t: d(k, t)); r.append(k); s.remove(k)
    r = dua(r); print(f"   {n:>2} paket: {panjang(r):4.0f} km (rumus {.71 * math.sqrt(n * 100):3.0f}), {panjang(r) / n:.1f} km per paket")

D = (10, 10); laju, layan = 24 / 60, 5
def dengan_janji(lebar, benih):
    rng = random.Random(benih); J = {}
    for t in T: a = rng.uniform(0, 480 - lebar); J[t] = (a, a + lebar)
    R = []
    for t in sorted(T, key=lambda t: J[t][1]):
        pilih = None
        for r in R:
            for i in range(len(r) + 1):
                u = r[:i] + [t] + r[i:]; w, k, ok = 0.0, D, True
                for x in u:
                    w = max(w + d(k, x) / laju, J[x][0]); k = x
                    if w > J[x][1]: ok = False; break
                    w += layan
                if ok and (pilih is None or panjang(u) - panjang(r) < pilih[0]): pilih = (panjang(u) - panjang(r), r, i)
        if pilih: pilih[1].insert(pilih[2], t)
        else: R.append([t])
    return R
print("\n3) Alamat yang sama, muatan cukup, dengan janji waktu dalam 8 jam kerja (rata-rata 8 hari)")
for n, l in (("sepanjang hari", 480), ("rentang 4 jam", 240), ("rentang 2 jam", 120), ("rentang 1 jam", 60)): H = [dengan_janji(l, b) for b in range(8)]; print(f"   {n:<15} {sum(map(len, H)) / 8:.1f} mobil, {sum(map(total, H)) / 8:4.0f} km")

print("\n4) 60 paket, 50 km, 25 km/jam: mana yang lebih menghemat waktu?")
for n, km, m in (("sekarang", 50, 4), ("rute 10% lebih pendek", 45, 4), ("berhenti 1 menit lebih cepat", 50, 3)): print(f"   {n:<29} {km / 25 + 60 * m / 60:.1f} jam")`
  },

  output: `1) 30 alamat, muatan 16, total beban 60
   menurut daftar pesanan   4 mobil,   360 km; setelah 2-opt   201 km
   selalu ke yang terdekat  4 mobil,   162 km; setelah 2-opt   158 km
   savings                  4 mobil,   127 km; setelah 2-opt   127 km

2) Satu kurir, kota 10 x 10 km: makin padat makin murah
   10 paket:   33 km (rumus  22), 3.3 km per paket
   20 paket:   40 km (rumus  32), 2.0 km per paket
   40 paket:   54 km (rumus  45), 1.4 km per paket
   80 paket:   73 km (rumus  64), 0.9 km per paket

3) Alamat yang sama, muatan cukup, dengan janji waktu dalam 8 jam kerja (rata-rata 8 hari)
   sepanjang hari  1.0 mobil,   94 km
   rentang 4 jam   2.0 mobil,  150 km
   rentang 2 jam   2.1 mobil,  189 km
   rentang 1 jam   2.5 mobil,  219 km

4) 60 paket, 50 km, 25 km/jam: mana yang lebih menghemat waktu?
   sekarang                      6.0 jam
   rute 10% lebih pendek         5.8 jam
   berhenti 1 menit lebih cepat  5.0 jam`,

  proyek: [
    {
      nama: 'Percobaan: menggambar rute tanpa komputer',
      isi: `Percobaan ini cukup dengan selembar kertas. Cetak 12 titik acak, lalu hubungkan dengan garis sependek mungkin memakai mata saja. Setelah itu jalankan 2-opt dari contoh kode di atas pada titik yang sama, dan bandingkan panjangnya.

Orang biasanya cukup pandai dalam hal ini. Tanpa rumus, kita cenderung menggambar lingkaran di tepi lalu menarik titik tengah ke dalam, dan jarang membuat garis bersilangan. Untuk belasan titik, hasil mata sering tidak jauh dari hasil komputer.

Yang tidak bisa dilakukan mata adalah **syarat tambahan**. Tambahkan "titik 3 sebelum jam 10" dan "muatan maksimal 8", dan gambarnya tidak lagi membantu. Di situlah programnya berguna. Pembagian kerjanya jadi jelas: komputer menghitung janji dan muatan, orang memeriksa apakah gambarnya masuk akal.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memakai jarak garis lurus.', kenapa: 'Sungai tanpa jembatan membuat 1 km menjadi 9 km.', benar: 'Pakai jarak jalan.' },
    { salah: 'Menghitung kilometer saja.', kenapa: 'Waktu berhentinya tidak terlihat.', benar: 'Hitung waktu total per kurir.' },
    { salah: 'Menawarkan jendela satu jam secara gratis.', kenapa: 'Butuh lebih banyak kendaraan.', benar: 'Jadikan pilihan berbayar, atau beri pilihan yang sudah dekat dengan rute lain.' },
    { salah: 'Memaksa kurir mengikuti rute komputer.', kenapa: 'Kurir tahu gang mana yang buntu.', benar: 'Beri tombol "ubah" dan pelajari alasannya.' }
  ],

  analogi: `Bayangkan **berbelanja di pasar dengan daftar belanja**.

Mengikuti urutan daftar: bolak-balik dari ujung ke ujung. Selalu ke kios terdekat: awalnya enak, di akhir harus kembali jauh untuk satu barang yang terlewat.

Yang berpengalaman melihat daftarnya dulu, membaginya menurut lorong, lalu berjalan sekali putar. Dan kalau ikan harus dibeli **terakhir** supaya tetap dingin, itulah jendela waktu.`,

  latihan: [
    'Jarak depot ke A 10, ke B 12, dan A ke B 5. Berapa penghematannya kalau digabung?',
    '50 titik di daerah 100 km². Perkirakan panjang rute terbaiknya. Berapa kalau titiknya 200?',
    '60 paket dengan 4 menit per berhenti dan rute 50 km pada 25 km/jam. Cukupkah hari kerja 8 jam? Berapa paket maksimalnya kalau jaraknya dianggap tetap?',
    'Tulis pemeriksa jadwal: dari urutan alamat dan jendela waktunya, laporkan jam tiba, menunggu, dan yang terlambat, lalu cari jam berangkat terbaik.',
    'Usaha rumahan mengirim 25 kue ulang tahun per hari dengan dua motor. Rancang sistem rutenya, termasuk apa yang tidak perlu dibuat.'
  ],
  kunci: [
    {
      petunjuk: 'Dua perjalanan pulang pergi dibanding satu putaran.',
      jawab: `10 + 12 − 5 = **17**

Periksa: terpisah 20 + 24 = 44, digabung 10 + 5 + 12 = 27.`
    },
    {
      petunjuk: '0,71 × √(n × A).',
      jawab: `0,71 × √5.000 = **50 km**

200 titik: **100 km**. Empat kali paket, dua kali jarak.`
    },
    {
      petunjuk: 'Jam menyetir ditambah jam berhenti.',
      jawab: `2 + 4 = **6 jam**. Cukup

Sisa untuk berhenti: 8 − 2 = 6 jam = 360 menit/4 = **90 paket** (jaraknya akan sedikit bertambah, jadi sekitar 85)`
    },
    {
      petunjuk: 'Berangkat lebih siang mengurangi menunggu, sampai ada yang mulai terlambat.',
      bahasa: 'python',
      kode: `RUTE = [("A", 12, 540, 600), ("B", 9, 570, 660), ("C", 15, 570, 630), ("D", 8, 690, 750), ("E", 20, 660, 780)]   # menit tempuh, buka, tutup
LAYAN = 6
jam = lambda m: f"{int(m) // 60:02d}.{int(m) % 60:02d}"
def jalan(berangkat):
    t, tunggu, lambat, log = berangkat, 0, 0, []
    for n, tempuh, buka, tutup in RUTE:
        t += tempuh; w = max(0, buka - t); telat = max(0, t - tutup); tunggu += w; lambat += telat
        log.append((n, t, w, telat)); t += w + LAYAN
    return tunggu, lambat, t, log
terbaik = min(range(480, 661), key=lambda b: (jalan(b)[1], jalan(b)[0], -b))
for b in (480, terbaik, terbaik + 30):
    w, l, selesai, log = jalan(b)
    print(f"berangkat {jam(b)}: menunggu {w} menit, terlambat {l} menit, selesai {jam(selesai)} | " + ", ".join(f"{n} {jam(t)}{'+' + str(x) if x else ''}{'!' if y else ''}" for n, t, x, y in log))`,
      keluaran: `berangkat 08.00: menunggu 148 menit, terlambat 0 menit, selesai 12.02 | A 08.12+48, B 09.15+15, C 09.51, D 10.05+85, E 11.56
berangkat 09.42: menunggu 46 menit, terlambat 0 menit, selesai 12.02 | A 09.54, B 10.09, C 10.30, D 10.44+46, E 11.56
berangkat 10.12: menunggu 16 menit, terlambat 54 menit, selesai 12.02 | A 10.24!, B 10.39, C 11.00!, D 11.14+16, E 11.56`,
      catatan: `Berangkat pagi terasa rajin, tetapi hanya memindahkan waktu istirahat ke pinggir jalan. Tanda \`+\` adalah menunggu dan \`!\` terlambat.`
    },
    {
      petunjuk: '25 kue dengan dua motor adalah soal kecil. Yang sulit kue-nya, bukan rutenya.',
      jawab: `**Batasan sebenarnya**: satu motor membawa 3–4 kue dalam kotak datar, jadi sekitar 7 putaran sehari. Kue tidak tahan panas lebih dari sekitar 45 menit. Hampir semua pelanggan ingin **sebelum jam pesta**.

**Yang dibuat**

1. Formulir pesanan dengan pilihan rentang 2 jam. Jumlah per rentang dibatasi 4, sehingga jadwalnya terbentuk **saat memesan**
2. Kelompokkan pesanan per rentang menurut arah: utara, selatan. Satu lembar kerja sudah cukup
3. Urutan di dalam satu putaran (3–4 titik): coba semua kemungkinan, hanya 24
4. Pesan otomatis "berangkat, sekitar 20 menit lagi" dengan nomor pengantar

**Yang tidak dibuat**: pelacakan langsung, algoritma genetika, aplikasi kurir. Dengan 25 kiriman, orang yang mengenal kotanya mengalahkan semuanya.

**Kapan berubah pikiran**: di atas sekitar 80 kiriman atau 5 kurir, orang mulai kewalahan. Simpan datanya dari sekarang (alamat, jam janji, jam sampai), supaya nanti ada bahan untuk memutuskan.`
    }
  ]
});

TOPICS.push({
  id: 'scm-lokasi',
  judul: 'Merancang Jaringan: Lokasi Gudang & Masalah Transportasi',
  kategori: 'scm',
  tag: ['lokasi fasilitas', 'titik berat', 'Weiszfeld', 'p-median', 'masalah transportasi', 'biaya tetap', 'jaringan distribusi'],
  ringkas: 'Berapa gudang yang dibutuhkan, di mana, dan siapa melayani siapa. Keputusan yang salah di sini tidak bisa diperbaiki dengan rute.',

  fungsi: `**Menentukan jumlah dan letak gudang, lalu aliran barang yang paling murah di antaranya.**

Terpakai di:

- **Gudang** toko daring yang ingin sampai dalam sehari
- **Pabrik** dan cabangnya
- **Server CDN**: persis soal yang sama
- **Puskesmas** dan pos pemadam`,

  feynman: {
    inti: `Bayangkan peta di atas tripleks. Buat lubang di setiap kota, masukkan tali, ikat semua ujung atasnya menjadi satu simpul, dan gantungkan beban sebesar permintaan kota itu di bawahnya. Lepaskan. Simpulnya akan bergeser dan berhenti di tempat yang **ongkos angkutnya paling murah**. Itu alat sungguhan yang dipakai lebih dari seratus tahun lalu.

Kejutannya: kalau satu kota jauh lebih besar daripada yang lain, simpulnya berhenti **tepat di kota itu**, bukan di tengah-tengah.

Lalu berapa gudang? Satu gudang: murah disewa, jauh ke mana-mana. Sepuluh gudang: dekat ke semua orang, tetapi sewanya sepuluh dan stok cadangannya membengkak. Jumlahkan ketiganya, dan ada titik terendah di tengah.`,
    istilah: [
      { awam: 'rata-rata letak menurut berat', teknis: 'titik berat' },
      { awam: 'letak dengan jumlah jarak terpendek', teknis: 'median geometri' },
      { awam: 'memilih p tempat terbaik', teknis: 'p-median' },
      { awam: 'siapa mengirim ke siapa supaya termurah', teknis: 'masalah transportasi' },
      { awam: 'sewa yang dibayar walaupun kosong', teknis: 'biaya tetap' }
    ],
    uji: [
      'Kenapa titik berat bukan tempat termurah?',
      'Biaya apa yang naik saat gudang ditambah, dan apa yang turun?',
      'Kenapa membuka gudang ketiga lebih berguna daripada yang kesepuluh?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mencari lokasi gudang dari data permintaan, menentukan jumlahnya, dan membagi pengirimannya.',
    alat: ['Daftar kota, permintaan, dan koordinat', 'Ongkos sewa', 'Python'],
    langkah: [
      { judul: 'Kumpulkan permintaan per daerah', isi: 'Gabungkan menjadi 20–50 titik, tidak perlu per alamat.' },
      { judul: 'Cari letak teoritisnya', isi: 'Median geometri. Lalu lihat apa yang ada di sana (sering kali sawah atau laut).' },
      { judul: 'Pilih dari calon nyata', isi: 'Tanah tersedia, dekat tol, tidak banjir.' },
      { judul: 'Hitung untuk 1, 2, 3, … gudang', isi: 'Angkut, sewa, dan persediaan.' },
      { judul: 'Goyangkan angkanya', isi: 'Bagaimana kalau bensin naik 30%?' }
    ],
    cek: [
      'Biaya persediaan ikut dihitung',
      'Hasil hitungan dibahas dengan orang yang tahu lapangannya',
      'Ada rencana kalau satu gudang tutup sebulan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: simpul yang mencari tempatnya sendiri',

  konsep: `
**Titik berat**: \`x = Σ w·x/Σ w\`. Meminimalkan jumlah **kuadrat** jarak. Mudah, tetapi terlalu takut pada kota yang jauh.

**Median geometri** (Weiszfeld): ulangi \`x = Σ(w·x/d)/Σ(w/d)\`. Meminimalkan jumlah jarak × berat, yaitu ongkos sebenarnya.

Kalau berat satu kota ≥ separuh total, jawabannya **pasti** kota itu.

**Jumlah gudang**

| Biaya | Saat gudang bertambah |
|---|---|
| Antar ke pelanggan | turun, makin lama makin sedikit |
| Kiriman pabrik ke gudang | naik sedikit |
| Sewa dan pegawai | naik lurus |
| Persediaan | naik seperti √n |
| Waktu sampai | turun |

**p-median**: pilih p dari calon tempat supaya jumlah jarak berbobot terkecil. Untuk calon sedikit, coba semuanya. Untuk banyak: mulai dari yang serakah, lalu coba tukar satu per satu.

**Penutupan (*covering*)**: untuk ambulans dan pemadam, yang penting bukan rata-rata melainkan "**semua orang terjangkau dalam 8 menit**".

**Masalah transportasi**: pabrik i punya pasokan, kota j punya permintaan, ongkos c(i, j).

1. Jawaban awal: ongkos terkecil dulu, atau metode Vogel (yang penyesalannya terbesar dulu)
2. Periksa setiap jalur kosong: kalau satu unit dipindahkan ke sana, ongkosnya naik atau turun?
3. Ulangi sampai tidak ada yang turun

Serakah tidak selalu terbaik: jalur termurah bisa memaksa yang lain memakai jalur termahal.

**Yang tidak ada di rumus**: pajak, rencana jalan tol baru, tenaga kerja, banjir, dan izin. Rumus menyempitkan 100 pilihan menjadi 5. Manusia memilih dari yang 5 itu.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import math

def median_geometri(titik, putaran=500):
    """titik: [(x, y, berat), ...]"""
    W = sum(w for *_, w in titik)
    x, y = sum(a * w for a, _, w in titik) / W, sum(b * w for _, b, w in titik) / W    # mulai dari titik berat
    for _ in range(putaran):
        d = [max(1e-9, math.hypot(a - x, b - y)) for a, b, _ in titik]
        s = sum(w / k for (*_, w), k in zip(titik, d))
        x, y = sum(a * w / k for (a, _, w), k in zip(titik, d)) / s, sum(b * w / k for (_, b, w), k in zip(titik, d)) / s
    return x, y`,
      penjelasan: `
Setiap putaran adalah titik berat **baru**, dengan bobot yang dibagi jaraknya. Kota yang jauh menarik lebih lemah. Diulang terus sampai tidak bergerak lagi.

\`max(1e-9, …)\` menjaga pembagian saat simpulnya mendarat tepat di sebuah kota. Itu bukan kasus langka: justru sering terjadi kalau ada satu kota besar.

Hasilnya titik di peta, bukan alamat. Pemakaiannya yang benar: gambar lingkaran 20 km di sekitarnya, lalu cari tanah yang dijual di dalamnya. Pindah 10 km dari titik terbaik biasanya hanya menambah ongkos 1–2%.
`
    }
  ],

  kode: {
    python: String.raw`# Titik berat atau median, berapa gudang, siapa melayani siapa, dan gudang yang tutup
import math, random
from itertools import combinations
def median(P):
    W = sum(p[2] for p in P); x, y = (sum(p[i] * p[2] for p in P) / W for i in (0, 1)); awal = (x, y)
    for _ in range(800): d = [max(1e-9, math.hypot(p[0] - x, p[1] - y)) for p in P]; s = sum(p[2] / k for p, k in zip(P, d)); x, y = (sum(p[i] * p[2] / k for p, k in zip(P, d)) / s for i in (0, 1))
    return awal, (x, y)
ongkos = lambda P, a: sum(p[2] * math.hypot(p[0] - a[0], p[1] - a[1]) for p in P)
print("1) Titik berat dibanding median geometri")
for n, P in (("empat kota setara", [(0, 0, 10), (100, 0, 10), (100, 80, 10), (0, 90, 10)]), ("satu kota raksasa", [(0, 0, 60), (100, 0, 15), (90, 80, 15), (20, 120, 10)]), ("satu kota sangat jauh", [(0, 0, 10), (20, 10, 10), (10, 30, 10), (400, 300, 10)])): a, b = median(P); print(f"   {n:<22} titik berat ({a[0]:.0f}, {a[1]:.0f}) ongkos {ongkos(P, a):6.0f}; median ({b[0]:.0f}, {b[1]:.0f}) ongkos {ongkos(P, b):6.0f} ({1 - ongkos(P, b) / ongkos(P, a):.0%} lebih murah)")

random.seed(20); K = [(random.uniform(0, 300), random.uniform(0, 180), random.randint(5, 40)) for _ in range(40)]; calon = [(random.uniform(20, 280), random.uniform(20, 160)) for _ in range(12)]; W = sum(k[2] for k in K)
layan = lambda S: sum(k[2] * min(math.hypot(k[0] - a[0], k[1] - a[1]) for a in S) for k in K)
print("\n2) Berapa gudang? (juta rupiah per bulan)"); hasil = {}
for n in range(1, 8):
    S = min(combinations(calon, n), key=layan); antar = layan(S) * .018; sewa = 45 * n; stok = 90 * math.sqrt(n); hasil[n] = (antar + sewa + stok, S)
    print(f"   {n} gudang: antar {antar:5.0f} + sewa {sewa:3.0f} + stok {stok:3.0f} = {antar + sewa + stok:5.0f}, rata-rata {layan(S) / W:3.0f} km" + ("" if n < 2 else f", hemat antar {lama - antar:4.0f}")); lama = antar
b = min(hasil, key=lambda n: hasil[n][0]); print(f"   terbaik: {b} gudang")

print("\n3) Kalau satu gudang tutup sebulan (rancangan terbaik)"); S = hasil[b][1]
for i, a in enumerate(S): r = [x for x in S if x != a]; print(f"   gudang {i + 1} tutup: ongkos antar naik {layan(r) / layan(S) - 1:.0%}")

P, M, C = [50, 40, 30], [30, 45, 45], [[11, 6, 4], [5, 7, 2], [10, 3, 12]]
def serakah(kunci):
    p, m, X, t = P[:], M[:], [[0] * 3 for _ in P], 0
    for i, j in kunci: q = min(p[i], m[j]); X[i][j] = q; p[i] -= q; m[j] -= q; t += q * C[i][j]
    return X, t
sudut, tx = serakah([(i, j) for i in range(3) for j in range(3)]); murah, tm = serakah(sorted(((i, j) for i in range(3) for j in range(3)), key=lambda k: C[k[0]][k[1]]))
def perbaiki(X):
    X = [r[:] for r in X]
    while True:
        g = [(C[i][l] + C[k][j] - C[i][j] - C[k][l], i, j, k, l) for i in range(3) for k in range(3) for j in range(3) for l in range(3) if i != k and j != l and X[i][j] and X[k][l]]
        t = min(g); 
        if t[0] >= 0: return X, sum(X[i][j] * C[i][j] for i in range(3) for j in range(3))
        _, i, j, k, l = t; q = min(X[i][j], X[k][l]); X[i][j] -= q; X[k][l] -= q; X[i][l] += q; X[k][j] += q
baik, tb = perbaiki(sudut); print("\n4) Tiga pabrik (50, 40, 30) ke tiga kota (30, 45, 45)")
for n, X, t in (("isi berurutan", sudut, tx), ("jalur termurah dulu", murah, tm), ("ditukar sampai tidak membaik", baik, tb)): print(f"   {n:<30} ongkos {t}: {X}")`
  },

  output: `1) Titik berat dibanding median geometri
   empat kota setara      titik berat (50, 42) ongkos   2627; median (53, 42) ongkos   2626 (0% lebih murah)
   satu kota raksasa      titik berat (30, 24) ongkos   5623; median (0, 0) ongkos   4523 (20% lebih murah)
   satu kota sangat jauh  titik berat (108, 85) ongkos   7272; median (18, 14) ongkos   5224 (28% lebih murah)

2) Berapa gudang? (juta rupiah per bulan)
   1 gudang: antar  1434 + sewa  45 + stok  90 =  1569, rata-rata 105 km
   2 gudang: antar   993 + sewa  90 + stok 127 =  1210, rata-rata  73 km, hemat antar  441
   3 gudang: antar   846 + sewa 135 + stok 156 =  1137, rata-rata  62 km, hemat antar  147
   4 gudang: antar   725 + sewa 180 + stok 180 =  1085, rata-rata  53 km, hemat antar  121
   5 gudang: antar   672 + sewa 225 + stok 201 =  1098, rata-rata  49 km, hemat antar   53
   6 gudang: antar   649 + sewa 270 + stok 220 =  1139, rata-rata  48 km, hemat antar   23
   7 gudang: antar   639 + sewa 315 + stok 238 =  1192, rata-rata  47 km, hemat antar   10
   terbaik: 4 gudang

3) Kalau satu gudang tutup sebulan (rancangan terbaik)
   gudang 1 tutup: ongkos antar naik 38%
   gudang 2 tutup: ongkos antar naik 17%
   gudang 3 tutup: ongkos antar naik 20%
   gudang 4 tutup: ongkos antar naik 17%

4) Tiga pabrik (50, 40, 30) ke tiga kota (30, 45, 45)
   isi berurutan                  ongkos 1015: [[30, 20, 0], [0, 25, 15], [0, 0, 30]]
   jalur termurah dulu            ongkos 610: [[30, 15, 5], [0, 0, 40], [0, 30, 0]]
   ditukar sampai tidak membaik   ongkos 490: [[0, 15, 35], [30, 0, 10], [0, 30, 0]]`,

  proyek: [
    {
      nama: 'Hub yang dipilih direksi, bukan rumus (studi kasus lokasi, SPK)',
      isi: `Dalam tugas Sistem Pendukung Keputusan, kasusnya sebuah perusahaan logistik yang memilih lokasi hub dari lima kota dengan SAW. Empat kriterianya: harga tanah, jarak ke gerbang tol, risiko banjir, dan UMR. Sistemnya merekomendasikan Kota A. Direksi memilih **Kota B**, karena ada rencana kawasan industri baru di sana.

Dilihat dari halaman ini, ada yang menarik: keempat kriteria itu semuanya tentang **tanahnya**. Tidak satu pun tentang **pelanggannya**. Jarak ke gerbang tol hanya wakil yang kasar. Tidak ada pertanyaan "dari sini, berapa kilometer rata-rata ke tempat barangnya dikirim?"

Padahal di contoh nomor 2, ongkos antar adalah angka terbesar. Alasan direksi pun sebenarnya tentang permintaan: kawasan industri berarti pelanggan baru. Mereka mungkin sedang menambal kriteria yang hilang itu. Rumusnya tidak salah menghitung. Ia hanya tidak pernah ditanya hal yang paling penting.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memakai titik berat sebagai jawaban akhir.', kenapa: 'Satu kota yang jauh menariknya terlalu kuat.', benar: 'Median geometri, lalu cari calon nyata.' },
    { salah: 'Membandingkan sewa dan ongkos kirim saja.', kenapa: 'Stok cadangan ikut membengkak saat gudang bertambah.', benar: 'Masukkan biaya persediaan.' },
    { salah: 'Meminimalkan rata-rata jarak untuk ambulans.', kenapa: 'Satu desa jauh mengorbankan nyawanya demi rata-rata.', benar: 'Pakai penutupan: semua dalam 8 menit.' },
    { salah: 'Memilih jaringan termurah tanpa cadangan.', kenapa: 'Satu banjir menghentikan semuanya.', benar: 'Hitung ongkosnya kalau satu tutup.' }
  ],

  analogi: `Bayangkan **memilih tempat bertemu** untuk sepuluh teman.

Rata-rata alamatnya jatuh di tengah danau. Kalau enam dari mereka tinggal di satu kos, bertemu saja **di kos itu**: empat orang berjalan, enam orang tidak perlu apa-apa.

Tetapi kalau tujuannya "tidak ada yang berjalan lebih dari 20 menit", jawabannya berbeda lagi. Pertanyaannya menentukan tempatnya.`,

  latihan: [
    'Kota A di (0, 0) dengan permintaan 100 dan B di (10, 0) dengan 300. Di mana titik beratnya? Di mana sebaiknya gudangnya? Bandingkan ongkosnya.',
    'Pabrik P (50) dan Q (40) melayani kota 1 (30) dan 2 (60). Ongkos: P→1 4, P→2 6, Q→1 5, Q→2 3. Cari pembagian termurahnya.',
    'Gudang keempat menghemat ongkos antar Rp450 juta setahun. Sewanya Rp300 juta. Biaya persediaan sekarang (3 gudang) Rp400 juta. Layakkah dibuka?',
    'Tulis pencari lokasi pos ambulans: jumlah pos paling sedikit supaya semua desa terjangkau dalam 10 menit.',
    'Toko daring dari satu kota ingin menjanjikan "sampai besok" ke seluruh Jawa. Bandingkan membuka gudang sendiri, menitip di gudang pihak ketiga, dan mengirim lewat udara.'
  ],
  kunci: [
    {
      petunjuk: 'Rata-rata berbobot. Lalu coba taruh di kota yang besar.',
      jawab: `Titik berat: 3.000/400 = **(7,5; 0)**. Ongkos: 100 × 7,5 + 300 × 2,5 = 1.500

Di kota B: 100 × 10 = **1.000**, sepertiga lebih murah

B memegang lebih dari separuh permintaan, jadi pasti di sana.`
    },
    {
      petunjuk: 'Q→2 paling murah, isi penuh. Sisanya dari P.',
      jawab: `Q→2: 40, P→2: 20, P→1: 30

120 + 120 + 120 = **360**

Periksa: memindahkan satu unit ke Q→1 mengubah ongkos 5 − 3 + 6 − 4 = +4. Naik, jadi sudah terbaik.`
    },
    {
      petunjuk: 'Persediaan naik menurut akar jumlah gudang.',
      jawab: `400 × √(4/3) = 462, naik Rp62 juta

450 − 300 − 62 = **+Rp88 juta**. Layak, tetapi tipis. Tanpa menghitung persediaan, untungnya tampak hampir dua kali lipat.`
    },
    {
      petunjuk: 'Mulai dari satu pos, coba semua gabungan, tambah satu kalau belum bisa.',
      bahasa: 'python',
      kode: `import math, random
from itertools import combinations
random.seed(8)
desa = [(random.uniform(0, 25), random.uniform(0, 20)) for _ in range(30)]
calon = desa
menit = lambda a, b: math.dist(a, b) * 1.35 / 55 * 60                 # jalan berkelok, 55 km/jam
def cari(batas):
    jangkau = [{i for i, d in enumerate(desa) if menit(c, d) <= batas} for c in calon]
    for n in range(1, 8):
        for S in combinations(range(len(calon)), n):
            if len(set().union(*(jangkau[s] for s in S))) == len(desa): return n, S
    return None, ()
for batas in (8, 10, 15, 20):
    n, S = cari(batas)
    if n: r = [min(menit(calon[s], d) for s in S) for d in desa]; print(f"semua dalam {batas} menit: {n} pos, rata-rata {sum(r) / len(r):.1f} menit, terjauh {max(r):.1f}")
    else: print(f"semua dalam {batas} menit: lebih dari 7 pos")
n = cari(10)[0]; S = min(combinations(range(len(calon)), n), key=lambda S: sum(min(menit(calon[s], d) for s in S) for d in desa))
r = [min(menit(calon[s], d) for s in S) for d in desa]; print(f"{n} pos dengan rata-rata terbaik: rata-rata {sum(r) / len(r):.1f}, tetapi terjauh {max(r):.1f} menit")`,
      keluaran: `semua dalam 8 menit: 6 pos, rata-rata 4.1 menit, terjauh 7.9
semua dalam 10 menit: 4 pos, rata-rata 5.4 menit, terjauh 9.7
semua dalam 15 menit: 3 pos, rata-rata 6.7 menit, terjauh 14.4
semua dalam 20 menit: 2 pos, rata-rata 8.9 menit, terjauh 18.9
4 pos dengan rata-rata terbaik: rata-rata 4.7, tetapi terjauh 11.6 menit`,
      catatan: 'Bandingkan baris 10 menit dengan baris terakhir. Jumlah posnya sama. Yang satu punya rata-rata lebih kecil, tetapi melanggar janji 10 menit untuk desa yang paling jauh. Untuk ambulans, janji itulah yang dipegang.'
    },
    {
      petunjuk: 'Hitung per pesanan, dan lihat berapa banyak pesanannya.',
      jawab: `| Pilihan | Biaya tetap | Per paket | Cocok |
|---|---|---|---|
| Gudang sendiri di 2 kota lain | Rp60–100 juta/bulan | rendah | di atas ~10.000 paket/bulan |
| Gudang pihak ketiga | hampir nol | ongkos simpan dan proses Rp5–10 ribu | 500–10.000 |
| Kirim udara dari satu tempat | nol | Rp20–40 ribu lebih mahal | di bawah 500, barang ringan dan mahal |

**Yang mudah terlupa**: membagi stok ke tiga tempat membutuhkan stok cadangan √3 = 1,7 kali. Untuk 1.000 barang yang lakunya jarang, itu mahal.

**Usulan**: 20% barang yang menyumbang 80% penjualan dititipkan di gudang pihak ketiga di dua kota. Sisanya tetap di satu tempat, dengan janji "2–3 hari" yang **ditulis jelas di halaman produknya**. Janji yang berbeda per barang lebih baik daripada satu janji yang sering dilanggar.

**Uji dulu**: satu kota, 50 barang, tiga bulan. Apakah penjualan di sana naik karena lebih cepat? Kalau tidak, pelanggannya ternyata tidak peduli, dan kamu menghemat banyak.`
    }
  ]
});

TOPICS.push({
  id: 'scm-pemasok',
  judul: 'Memilih & Mengelola Pemasok: Biaya Total, Risiko & Kontrak',
  kategori: 'scm',
  tag: ['pemasok', 'TCO', 'OTIF', 'variasi waktu tunggu', 'dua pemasok', 'kontrak beli kembali', 'risiko gangguan'],
  ringkas: 'Harga paling murah sering berubah menjadi yang paling mahal, tiga bulan kemudian.',

  fungsi: `**Memilih dari siapa membeli, dan membuat perjanjian yang membuat keduanya ingin hal yang sama.**

Terpakai di:

- **Pabrik** dan bengkel
- **Rumah makan** dan kantin
- **Proyek perangkat lunak**: penyedia hosting dan API
- **Pengadaan** kantor pemerintah`,

  feynman: {
    inti: `Dua penjual sayur. Yang pertama 10% lebih murah, tetapi sering datang siang dan sepertiga sayurnya layu. Yang kedua selalu datang jam enam. Pemilik warung tidak perlu rumus untuk memilih.

Rumus dibutuhkan saat beda itu tersembunyi: barang cacat yang harus diperiksa, stok tambahan karena kirimannya tidak pasti, waktu untuk menelepon menanyakan "sudah sampai mana?". Jumlahkan semuanya, dan itulah **harga sebenarnya**.

Pertanyaan kedua: satu pemasok atau dua? Satu: murah dan akrab. Dua: kalau yang satu kebakaran, kamu masih bisa berjualan.

Pertanyaan ketiga yang paling menarik. Kalau pemasok dan toko sama-sama hanya memikirkan untungnya sendiri, keduanya berakhir **lebih miskin** daripada kalau berbagi risiko. Kontrak yang baik memperbaiki itu tanpa meminta siapa pun menjadi dermawan.`,
    istilah: [
      { awam: 'harga ditambah semua akibatnya', teknis: 'biaya kepemilikan total (TCO)' },
      { awam: 'tepat waktu dan lengkap', teknis: 'OTIF' },
      { awam: 'memecah pembelian ke dua pihak', teknis: 'dua pemasok (dual sourcing)' },
      { awam: 'masing-masing mengambil untung lalu pasarnya mengecil', teknis: 'marjinalisasi ganda' },
      { awam: 'sisa boleh dikembalikan', teknis: 'kontrak beli kembali' }
    ],
    uji: [
      'Kenapa variasi waktu tunggu bisa lebih mahal daripada waktu tunggunya sendiri?',
      'Kenapa penjual mau menerima barang sisa?',
      'Kapan dua pemasok tidak mengurangi risiko sama sekali?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membandingkan pemasok dengan biaya total, memantau kinerjanya, dan menghitung nilai pemasok cadangan.',
    alat: ['Riwayat pembelian (tanggal pesan, janji, datang, jumlah, cacat)', 'Python'],
    langkah: [
      { judul: 'Hitung OTIF setiap pemasok', isi: 'Tepat waktu **dan** lengkap, untuk setiap pesanan.' },
      { judul: 'Hitung rata-rata dan simpangan waktu tunggunya', isi: 'Yang kedua sering lebih penting.' },
      { judul: 'Rupiahkan akibatnya', isi: 'Cacat, stok tambahan, waktu mengurus.' },
      { judul: 'Tulis yang terjadi kalau ia hilang', isi: 'Berapa hari sampai ada pengganti?' },
      { judul: 'Bagikan rapornya', isi: 'Pemasok berhak tahu nilainya dan alasannya.' }
    ],
    cek: [
      'Penilaian memakai data, bukan kejadian terakhir yang diingat',
      'Pemasok kecil dibayar tepat waktu',
      'Setiap barang penting punya jawaban untuk "kalau ia berhenti?"'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: harga sebenarnya sebuah barang',

  konsep: `
**Biaya total per barang** = harga + kirim + cacat × kerugian per cacat + persediaan tambahan + waktu mengurus

**Stok pengaman dengan waktu tunggu yang tidak pasti**

\`SS = z·√(L·σ_d² + d²·σ_L²)\`

d permintaan per hari, L waktu tunggu. Suku kedua memuat d **kuadrat**: untuk barang yang laku keras, ketidakpastian kiriman menguasai segalanya.

**Rapor pemasok**

| Ukuran | Cara |
|---|---|
| OTIF | pesanan tepat dan lengkap/semua pesanan |
| Cacat | PPM |
| Tanggapan | jam sampai dijawab |
| Perbaikan | apakah masalah yang sama terulang? |

Pembobotannya (SAW, AHP) ada di Sistem Pendukung Keputusan. Pencocokan pesanan, terima, dan tagihan ada di ERP.

**Matriks Kraljic**

| | Risiko rendah | Risiko tinggi |
|---|---|---|
| **Nilai besar** | adu harga | **mitra jangka panjang** |
| **Nilai kecil** | sederhanakan | amankan stoknya |

**Dua pemasok** hanya menolong kalau sebab gagalnya **berbeda**. Dua pemasok di kawasan banjir yang sama, atau yang membeli bahan dari pabrik yang sama, adalah satu pemasok dengan dua nama.

**Marjinalisasi ganda**: penjual menaikkan harga, toko memesan sedikit karena takut sisa. Total untungnya di bawah yang mungkin.

- **Beli kembali**: sisa dikembalikan dengan harga b. Toko berani memesan lebih banyak
- **Bagi hasil**: harga beli murah, sebagian penjualan disetor. Dipakai penyewaan film dan toko aplikasi

**Waktu pulih**: kalau pemasok butuh 6 minggu untuk bangkit dan stokmu hanya 2 minggu, ada lubang 4 minggu. Tutup dengan stok, pemasok cadangan, atau bahan pengganti.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import math

def biaya_total(p, d_hari, sd_hari, z=1.65, simpan=0.25, jam=60000):
    ss = z * math.sqrt(p["L"] * sd_hari ** 2 + d_hari ** 2 * p["sL"] ** 2)
    tahun = d_hari * 300
    stok = ss + p["moq"] / 2 + p["L"] * d_hari              # cadangan + separuh pesanan + yang di jalan
    return (p["harga"] + p["kirim"] + p["cacat"] * p["rugi_cacat"]
            + stok * p["harga"] * simpan / tahun
            + p["jam_urus"] * 12 * jam / tahun)`,
      penjelasan: `
Dua baris terakhir dibagi jumlah setahun. Karena itu jawabannya bisa berubah menurut seberapa banyak kamu membeli. Pemasok yang merepotkan, atau yang meminta pesanan minimum satu kontainer (\`moq\`), masuk akal untuk pembelian besar, tetapi tidak untuk yang kecil.

\`simpan=0.25\` artinya menyimpan barang setahun menghabiskan 25% dari harganya: bunga uang, sewa rak, rusak, dan usang. Banyak orang mengira nol karena tidak ada tagihannya.

\`jam_urus\` adalah suku yang paling jujur. Waktu yang dihabiskan menelepon pemasok yang tidak jelas tidak pernah muncul di faktur mana pun.
`
    }
  ],

  kode: {
    python: String.raw`# Biaya total, waktu tunggu yang tidak pasti, satu atau dua pemasok, dan kontrak yang memperbaiki keduanya
import math, random
P = {"Murah Jaya": dict(harga=9200, kirim=300, cacat=.035, rugi_cacat=30000, L=12, sL=4.0, jam_urus=10, moq=100), "Tepat Selalu": dict(harga=10000, kirim=400, cacat=.004, rugi_cacat=30000, L=7, sL=.5, jam_urus=1, moq=100), "Impor": dict(harga=8100, kirim=700, cacat=.015, rugi_cacat=30000, L=45, sL=9.0, jam_urus=4, moq=6000)}
def total(p, d, sd): ss = 1.65 * math.sqrt(p["L"] * sd ** 2 + d ** 2 * p["sL"] ** 2); th = d * 300; return (p["harga"], p["kirim"], p["cacat"] * p["rugi_cacat"], (ss + p["moq"] / 2 + p["L"] * d) * p["harga"] * .25 / th, p["jam_urus"] * 12 * 60000 / th), ss
for d in (20, 400):
    print(f"{'1' if d == 20 else '2'}) Membeli {d} buah per hari (rupiah per buah: harga, kirim, cacat, stok, urusan)")
    for n, p in P.items(): b, ss = total(p, d, d * .3); print(f"   {n:<13} " + " + ".join(f"{x:.0f}" for x in b) + f" = {sum(b):6.0f}  (cadangan {ss:.0f})")

print("\n3) Permintaan 100 +- 20 per hari, waktu tunggu 4 hari")
for sL in (0, .5, 1, 2): print(f"   simpangan kiriman {sL} hari: cadangan {1.65 * math.sqrt(4 * 400 + 1e4 * sL ** 2):.0f}")
print(f"   waktu tunggu 8 hari tetapi pasti: cadangan {1.65 * math.sqrt(8 * 400):.0f}  <- lebih sedikit daripada 4 hari yang meleset 1 hari")

def sepuluh_tahun(bagi, bersama, n=4000):
    rng = random.Random(3); rugi = 0; parah = 0
    for _ in range(n):
        t = 0
        for _ in range(10):
            daerah = rng.random() < bersama; a = rng.random() < .04 or daerah; b = rng.random() < .04 or daerah; hilang = (a if bagi == 1 else a * bagi + b * (1 - bagi)); hilang = max(0, hilang - (.2 if bagi < 1 and a != b else 0)); t += hilang * 900; t += 25 if bagi < 1 else 0
        rugi += t; parah += t > 800
    return rugi / n, parah / n
print("\n4) Sepuluh tahun, gangguan 4% per tahun, dua pemasok Rp25 juta lebih mahal per tahun")
for n, b, s in (("satu pemasok", 1, 0), ("dua pemasok 70:30", .7, 0), ("dua pemasok, satu kawasan banjir", .7, .04), ("satu pemasok, kawasan banjir", 1, .04)): r, p = sepuluh_tahun(b, s); print(f"   {n:<33} rata-rata biaya Rp{r:4.0f} juta, peluang rugi besar {p:4.0%}")

rng = random.Random(1); minta = [rng.uniform(0, 200) for _ in range(20000)]; jual, buat = 100, 40
def untung(q, grosir, kembali=0): j = sum(min(q, d) for d in minta) / 20000; s = q - j; return j * jual + s * kembali - q * grosir, q * (grosir - buat) - s * kembali
print("\n5) Jual 100, ongkos buat 40, permintaan 0-200")
for n, g, k in (("harga grosir 70, sisa ditanggung toko", 70, 0), ("grosir 70, sisa dibeli kembali 50", 70, 50)): q = 200 * (jual - g) / (jual - k); a, b = untung(q, g, k); print(f"   {n:<39} toko memesan {q:3.0f}: toko {a:4.0f} + pembuat {b:4.0f} = {a + b:4.0f}")
print(f"   {'kalau keduanya satu perusahaan':<39} membuat   120: {sum(untung(120, 40)):.0f}")`
  },

  output: `1) Membeli 20 buah per hari (rupiah per buah: harga, kirim, cacat, stok, urusan)
   Murah Jaya    9200 + 300 + 1050 + 163 + 1200 =  11913  (cadangan 136)
   Tepat Selalu  10000 + 400 + 120 + 92 + 120 =  10732  (cadangan 31)
   Impor         8100 + 700 + 450 + 1419 + 480 =  11149  (cadangan 304)
2) Membeli 400 buah per hari (rupiah per buah: harga, kirim, cacat, stok, urusan)
   Murah Jaya    9200 + 300 + 1050 + 145 + 60 =  10755  (cadangan 2728)
   Tepat Selalu  10000 + 400 + 120 + 72 + 6 =  10598  (cadangan 619)
   Impor         8100 + 700 + 450 + 457 + 24 =   9731  (cadangan 6087)

3) Permintaan 100 +- 20 per hari, waktu tunggu 4 hari
   simpangan kiriman 0 hari: cadangan 66
   simpangan kiriman 0.5 hari: cadangan 106
   simpangan kiriman 1 hari: cadangan 178
   simpangan kiriman 2 hari: cadangan 337
   waktu tunggu 8 hari tetapi pasti: cadangan 93  <- lebih sedikit daripada 4 hari yang meleset 1 hari

4) Sepuluh tahun, gangguan 4% per tahun, dua pemasok Rp25 juta lebih mahal per tahun
   satu pemasok                      rata-rata biaya Rp 361 juta, peluang rugi besar  34%
   dua pemasok 70:30                 rata-rata biaya Rp 474 juta, peluang rugi besar   8%
   dua pemasok, satu kawasan banjir  rata-rata biaya Rp 817 juta, peluang rugi besar  38%
   satu pemasok, kawasan banjir      rata-rata biaya Rp 699 juta, peluang rugi besar  56%

5) Jual 100, ongkos buat 40, permintaan 0-200
   harga grosir 70, sisa ditanggung toko   toko memesan  60: toko  889 + pembuat 1800 = 2689
   grosir 70, sisa dibeli kembali 50       toko memesan 120: toko 1799 + pembuat 1799 = 3597
   kalau keduanya satu perusahaan          membuat   120: 3597`,

  proyek: [
    {
      nama: 'Satu penyedia untuk seluruh pesan (aplikasi laundry, proyek MPI)',
      isi: `Proyek laundry kelompokku punya tiga "pemasok": domain, hosting, dan API WhatsApp. API WhatsApp dianggarkan Rp66.000 per bulan, sekitar 42% dari seluruh biaya infrastruktur setahun yang Rp1.892.000.

Kontraknya sudah punya satu perlindungan bagus: semua akun didaftarkan atas nama **klien**, sehingga mereka tidak bergantung pada kami. Yang belum dibahas adalah kebergantungan yang lain: bagaimana kalau penyedia WhatsApp-nya berhenti atau menaikkan harga tiga kali lipat?

Dengan kacamata halaman ini, API WhatsApp ada di kotak "nilai kecil, risiko tinggi". Obatnya bukan negosiasi harga, melainkan **membuatnya bisa diganti**: satu fungsi \`kirim_pesan()\` di satu tempat, dan cadangan yang sederhana, misalnya petugas menekan tautan WhatsApp biasa. Dalam perangkat lunak, pemasok kedua sering cukup berupa antarmuka yang rapi. Biayanya hanya beberapa jam, asalkan dikerjakan di awal.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memilih dari harga satuan.', kenapa: 'Cacat dan keterlambatannya dibayar belakangan.', benar: 'Hitung biaya totalnya.' },
    { salah: 'Menuntut kiriman lebih cepat tetapi mengabaikan kepastiannya.', kenapa: 'Stok cadangannya tetap besar.', benar: 'Minta kepastian dulu, baru kecepatan.' },
    { salah: 'Dua pemasok dengan pabrik bahan yang sama.', kenapa: 'Keduanya berhenti pada hari yang sama.', benar: 'Telusuri satu tingkat lagi ke atas.' },
    { salah: 'Menunda bayaran pemasok kecil demi arus kas.', kenapa: 'Ia bangkrut, dan kamu kehilangan pemasok terbaik.', benar: 'Bayar tepat waktu, atau lebih awal dengan potongan.' }
  ],

  analogi: `Bayangkan **teman seperjalanan**.

Satu orang selalu terlambat, entah 5 menit atau 2 jam. Yang lain selalu terlambat tepat 30 menit. Yang kedua lebih mudah diajak pergi. Kamu tinggal menyuruhnya datang 30 menit lebih awal.

**Kepastian** lebih berharga daripada kecepatan. Karena itu pertanyaan pertama kepada pemasok bukan "berapa hari?" melainkan "seberapa sering tepat?"`,

  latihan: [
    'Pemasok A Rp10.000 dengan cacat 4%. B Rp11.000 dengan cacat 0,5%. Setiap cacat merugikan Rp50.000. Mana yang lebih murah?',
    'Dari 200 pesanan, 180 tepat waktu, 170 lengkap, dan 160 keduanya. Berapa OTIF-nya?',
    'd = 100, σ_d = 20, L = 4 hari, z = 1,65. Hitung cadangan untuk σ_L = 0 dan σ_L = 1 hari.',
    'Tulis rapor pemasok dari catatan pengiriman, termasuk peringatan kalau kinerjanya **memburuk** walaupun rata-ratanya masih baik.',
    'Pemasok terbaikmu, sebuah usaha keluarga, tiba-tiba minta kenaikan 15%. Susun langkahmu sebelum menjawab.'
  ],
  kunci: [
    {
      petunjuk: 'Harga + cacat × kerugian.',
      jawab: `A: 10.000 + 2.000 = 12.000

B: 11.000 + 250 = **11.250**. B lebih murah Rp750`
    },
    {
      petunjuk: 'Yang dihitung hanya yang memenuhi keduanya.',
      jawab: `160/200 = **80%**

Melaporkan "90% tepat waktu dan 85% lengkap" terdengar lebih baik, tetapi pelangganmu merasakan yang 80%.`
    },
    {
      petunjuk: 'SS = z√(Lσ_d² + d²σ_L²).',
      jawab: `σ_L = 0: 1,65 × √1.600 = **66**

σ_L = 1: 1,65 × √11.600 = **178**

Meleset satu hari hampir melipatgandakan cadangan tiga kali.`
    },
    {
      petunjuk: 'Bandingkan rata-rata seluruhnya dengan 10 pesanan terakhir.',
      bahasa: 'python',
      kode: `import random
random.seed(4)
def catatan(n, telat, kurang, memburuk=0.0):
    d = []
    for i in range(n):
        t = telat + memburuk * (i / n) ** 4
        d.append((max(-1, round(random.gauss(0, .6) + (random.randint(1, 5) if random.random() < t else 0))), 1.0 if random.random() > kurang else random.uniform(.7, .97)))
    return d
P = {"Sentosa": catatan(60, .05, .04), "Barokah": catatan(60, .25, .10), "Mitra Lama": catatan(60, .0, .02, memburuk=.95)}
otif = lambda d: sum(t <= 0 and j >= 1 for t, j in [(x if x > 1 else 0, y) for x, y in d]) / len(d)
print(f"{'pemasok':<12}{'OTIF':>6}{'10 terakhir':>13}{'telat rata2':>13}{'  penilaian'}")
for n, d in P.items():
    a, b = otif(d), otif(d[-10:]); r = sum(max(0, t) for t, _ in d) / len(d)
    kata = "MEMBURUK, telepon minggu ini" if b < a - .15 else "baik" if a > .85 else "perlu dibicarakan"
    print(f"{n:<12}{a:>6.0%}{b:>13.0%}{r:>11.1f} hr  {kata}")`,
      keluaran: `pemasok       OTIF  10 terakhir  telat rata2  penilaian
Sentosa        98%         100%        0.3 hr  baik
Barokah        75%          80%        0.8 hr  perlu dibicarakan
Mitra Lama     85%          50%        0.6 hr  MEMBURUK, telepon minggu ini`,
      catatan: '"Mitra Lama" masih tampak setara atau lebih baik daripada "Barokah" kalau hanya melihat rata-ratanya. Sepuluh pesanan terakhirnya bercerita lain. Pemasok yang memburuk biasanya sedang punya masalah, dan telepon yang ramah lebih awal sering menyelamatkan keduanya.'
    },
    {
      petunjuk: 'Cari tahu dulu kenapa, dan berapa harga kehilangannya.',
      jawab: `1. **Tanya alasannya, dengan sungguh-sungguh**: bahan naik? Pegawai keluar? Selama ini terlalu murah? Minta rinciannya, bukan bukti
2. **Periksa sendiri**: harga bahan bakunya memang naik berapa? Kalau bahan 60% dari biayanya dan naik 20%, kenaikan yang wajar 12%
3. **Hitung biaya mengganti**: cari pemasok baru 2 bulan, uji mutu, cacat di awal. Misalnya setara 8% pembelian setahun
4. **Lihat apa yang bisa ditukar**: pesanan lebih teratur, bayar 7 hari alih-alih 45 hari, spesifikasi yang lebih mudah dibuat. Bagi usaha keluarga, **uang yang datang cepat** sering lebih berharga daripada harga
5. **Tawarkan**: naik 8% sekarang, bayar dalam 7 hari, dan rumus penyesuaian yang mengikuti harga bahan, naik **maupun turun**
6. **Sambil jalan**, kenali satu pemasok lain dengan pesanan kecil. Bukan untuk mengancam, melainkan karena kejadian ini memperlihatkan bahwa kamu tidak punya cadangan

Menekan sampai mereka menyerah bisa berhasil sekali. Tahun depan mereka memilih pelanggan lain, atau diam-diam menurunkan mutunya.`
    }
  ]
});

TOPICS.push({
  id: 'scm-lacak',
  judul: 'Ketertelusuran, EPCIS & Rantai Dingin',
  kategori: 'scm',
  tag: ['ketertelusuran', 'traceability', 'penarikan produk', 'EPCIS', 'lot', 'rantai dingin', 'FEFO', 'umur simpan', 'blockchain'],
  ringkas: 'Satu botol tercemar. Kamu menarik 200 botol, atau 2 juta botol? Bedanya hanya catatan.',

  fungsi: `**Mengetahui dari mana sebuah barang berasal, ke mana saja ia pergi, dan apa yang ia alami di jalan.**

Terpakai di:

- **Makanan dan obat**: penarikan produk
- **Vaksin** yang tidak boleh hangat
- **Kopi, kayu, dan ikan**: bukti asal-usul
- **Suku cadang** pesawat`,

  feynman: {
    inti: `Temanmu sakit perut setelah acara makan. Kalau kamu ingat siapa makan apa, masalahnya selesai dalam lima menit: "Hanya yang makan sambal." Kalau tidak ada yang ingat, semua makanan harus dibuang.

Pabrik mengalami itu dengan jutaan barang. Setiap adukan diberi **nomor lot**. Setiap lot dicatat: bahannya dari mana, dikirim ke mana. Saat ada masalah, telusuri ke belakang untuk mencari sebabnya, lalu ke depan untuk mencari korban lainnya.

Untuk makanan dingin ada pertanyaan ketiga: **apa yang terjadi di jalan?** Susu yang pernah duduk tiga jam di bawah matahari tampak persis sama dengan yang tidak. Bedanya baru terasa besok. Karena itu ada pencatat suhu kecil yang ikut di dalam kotaknya.`,
    istilah: [
      { awam: 'satu adukan dengan nomor yang sama', teknis: 'lot (batch)' },
      { awam: 'ke belakang mencari sebab', teknis: 'telusur mundur' },
      { awam: 'ke depan mencari korban', teknis: 'telusur maju' },
      { awam: 'apa, kapan, di mana, kenapa', teknis: 'peristiwa EPCIS' },
      { awam: 'yang paling cepat basi keluar dulu', teknis: 'FEFO' }
    ],
    uji: [
      'Kenapa lot yang kecil lebih mahal sehari-hari tetapi lebih murah saat ada masalah?',
      'Apa yang bisa dan tidak bisa dibuktikan oleh blockchain?',
      'Kenapa rata-rata suhu bisa menyembunyikan kerusakan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat catatan lot yang bisa ditelusuri dua arah, dan menghitung sisa umur barang dingin.',
    alat: ['Kertas label', 'Pencatat suhu (atau sensor suhu kecil)', 'SQLite', 'Python'],
    langkah: [
      { judul: 'Beri nomor lot', isi: `Tanggal, mesin, urutan: \`261230-A-02\`.` },
      { judul: 'Catat setiap perubahan', isi: 'Masuk, diolah, dikemas, dikirim. Siapa dan jam berapa.' },
      { judul: 'Sambungkan bahan dengan hasilnya', isi: 'Lot bahan mana yang masuk ke lot hasil mana.' },
      { judul: 'Latihan penarikan', isi: 'Pilih satu lot acak. Berapa menit sampai daftar tujuannya lengkap?' },
      { judul: 'Ikutkan pencatat suhu', isi: 'Hitung umur yang terpakai, bukan rata-ratanya.' }
    ],
    cek: [
      'Satu nomor lot tidak pernah dipakai ulang',
      'Latihan penarikan dilakukan setahun dua kali',
      'Catatannya tidak bisa diubah tanpa jejak'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: menelusuri ke dua arah',

  konsep: `
**Tiga kewajiban dasar**: tahu satu langkah ke belakang, satu langkah ke depan, dan hubungan di dalam.

**EPCIS** (standar GS1): setiap peristiwa menjawab empat pertanyaan.

| Tanya | Isi |
|---|---|
| Apa | nomor barang atau lot |
| Kapan | waktu dengan zona |
| Di mana | tempat baca dan lokasi |
| Kenapa | menerima, mengolah, mengirim, … |

Jenisnya: objek (diamati), penggabungan (masuk ke palet), dan **perubahan** (bahan A dan B menjadi C).

**Ukuran lot**: besar = hemat ganti mesin, tetapi sekali salah semuanya ditarik. Mencampur sisa lot lama ke lot baru (*rework*) menyambungkan rantainya **tanpa ujung**.

**Rantai dingin**

- Laju kerusakan naik \`Q10\` kali setiap 10 °C. Makanan umumnya 2–4
- Umur terpakai = \`Σ waktu × Q10^((T − T_acuan)/10)\`
- **MKT** (suhu kinetik rata-rata): satu suhu yang merusak sama banyak dengan suhu yang naik turun itu. Selalu di atas rata-rata biasa
- Vaksin umumnya 2–8 °C. **Membeku** juga merusak sebagian vaksin

**FIFO dan FEFO**: yang datang dulu belum tentu yang paling cepat basi. FEFO mengeluarkan yang **sisa umurnya** paling pendek.

**Blockchain**: membuat catatan yang sudah ditulis sulit diubah oleh satu pihak. Ia **tidak** memastikan yang ditulis itu benar. Orang yang menempel label "organik" pada barang biasa tetap berbohong, hanya sekarang kebohongannya abadi. Kalau semua pihak percaya pada satu pengelola, basis data biasa dengan catatan berantai sudah cukup.

**Kode 2D** (QR, DataMatrix) memuat jenis, lot, dan kedaluwarsa sekaligus. Kasir bisa menolak barang yang sudah ditarik.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`from collections import defaultdict

maju, mundur = defaultdict(set), defaultdict(set)
def ubah(masuk, keluar):                          # peristiwa: bahan-bahan menjadi hasil
    for a in masuk:
        for b in keluar: maju[a].add(b); mundur[b].add(a)

def telusur(mulai, arah):
    lihat, antre = set(), [mulai]
    while antre:
        for n in arah[antre.pop()]:
            if n not in lihat: lihat.add(n); antre.append(n)
    return lihat`,
      penjelasan: `
Catatan rantai pasok adalah **graf**. Penarikan produk adalah penelusuran graf, sama persis dengan BFS di Struktur Data.

Urutan yang benar saat ada keluhan: \`telusur(botol, mundur)\` untuk menemukan bahan yang dicurigai. Lalu, setelah bahannya terbukti, \`telusur(bahan, maju)\` untuk menemukan **semua** yang tersentuh, termasuk yang belum ada keluhannya.

Himpunan \`lihat\` bukan sekadar mempercepat. Pabrik yang mencampur sisa ke adukan berikutnya membuat lingkaran dalam graf, dan tanpa \`lihat\` program ini berputar selamanya.
`
    }
  ],

  kode: {
    python: String.raw`# Penarikan produk, harga sebuah lot besar, umur yang terpakai di jalan, FEFO, dan catatan berantai
import hashlib, math, random
from collections import defaultdict
random.seed(18); maju, mundur = defaultdict(set), defaultdict(set)
def ubah(masuk, keluar): [(maju[a].add(b), mundur[b].add(a)) for a in masuk for b in keluar]
def telusur(x, arah):
    L, q = set(), [x]
    while q:
        for n in arah[q.pop()]:
            if n not in L: L.add(n); q.append(n)
    return L
for h in range(1, 7): ubah([f"susu-{h}", f"gula-{(h + 1) // 2}"] + ([f"adonan-{h - 1}"] if h == 5 else []), [f"adonan-{h}"]); ubah([f"adonan-{h}"], [f"botol-{h}{c}" for c in "AB"]); [ubah([f"botol-{h}{c}"], [f"toko-{(h * 2 + i) % 7}"]) for i, c in enumerate("AB")]
print("1) Keluhan pada botol-3A"); print("   bahannya  :", sorted(x for x in telusur("botol-3A", mundur) if x[:4] in ("susu", "gula")))
for b in ("susu-3", "gula-2"): t = telusur(b, maju); print(f"   kalau {b} biangnya: tarik {sum(x.startswith('botol') for x in t)} lot dari {sum(x.startswith('toko') for x in t)} toko: {sorted(x for x in t if x.startswith('botol'))}")
print("   (sisa adonan-4 dicampurkan ke adonan-5, jadi masalah gula-2 merambat sampai hari kelima)")

print("\n2) Berapa besar lotnya? 1,2 juta botol setahun, satu masalah mutu setahun")
for n in (1000, 5000, 20000, 100000): ganti = 1.2e6 / n * 150000; tarik = n * 9000 * 1.5; print(f"   lot {n:>6}: ganti mesin Rp{ganti / 1e6:5.0f} juta + penarikan Rp{tarik / 1e6:5.0f} juta = Rp{(ganti + tarik) / 1e6:5.0f} juta")

Q = 3.0; laju = lambda t: Q ** ((t - 4) / 10)
def mkt(T): return 10000 / -math.log(sum(math.exp(-10000 / (t + 273.15)) for t in T) / len(T)) - 273.15
J = {"dingin terus": [4.0] * 24, "3 jam di teras toko": [4.0] * 14 + [31.0] * 3 + [4.0] * 7, "pendingin lemah": [9.0] * 24}
print("\n3) Susu berumur 10 hari pada 4 C, setelah 24 jam perjalanan")
for n, T in J.items(): u = sum(laju(t) for t in T) / 24; print(f"   {n:<20} rata-rata {sum(T) / 24:4.1f} C, MKT {mkt(T):4.1f} C, umur terpakai {u:.1f} hari, sisa {10 - u:.1f}")

def gudang(aturan):
    rng = random.Random(6); rak, buang, jual = [], 0, 0
    for h in range(400):
        if h % 2 == 0: rak += [(h, h + rng.choice((5, 9, 10, 10, 12))) for _ in range(20)]
        buang += sum(e <= h for _, e in rak); rak = [x for x in rak if x[1] > h]; rak.sort(key=aturan)
        d = min(len(rak), rng.randint(6, 13)); jual += d; rak = rak[d:]
    return buang / (buang + jual)
print("\n4) Barang datang dengan sisa umur berbeda-beda"); print(f"   yang datang dulu keluar dulu (FIFO): {gudang(lambda x: x[0]):.1%} dibuang\n   yang paling cepat basi dulu (FEFO) : {gudang(lambda x: x[1]):.1%} dibuang")

C = []; H = lambda s: hashlib.sha256(s.encode()).hexdigest()[:10]
def catat(isi): C.append((isi, H((C[-1][1] if C else "awal") + isi)))
def periksa(): return next((i for i, (isi, h) in enumerate(C) if h != H((C[i - 1][1] if i else "awal") + isi)), None)
for s in ("lot-7 diterima 4,1 C", "lot-7 dikirim 4,3 C", "lot-7 tiba 11,8 C", "lot-7 dijual"): catat(s)
print("\n5) Catatan berantai utuh:", periksa() is None); C[2] = ("lot-7 tiba 4,2 C", C[2][1]); print("   setelah suhunya diubah diam-diam: rusak di catatan ke-", periksa() + 1, sep="")
C[2:] = []; [catat(s) for s in ("lot-7 tiba 4,2 C", "lot-7 dijual")]; print("   setelah pemiliknya menulis ulang semua ekornya: utuh =", periksa() is None, "-> simpan sidik terakhirnya di pihak lain")`
  },

  output: `1) Keluhan pada botol-3A
   bahannya  : ['gula-2', 'susu-3']
   kalau susu-3 biangnya: tarik 2 lot dari 2 toko: ['botol-3A', 'botol-3B']
   kalau gula-2 biangnya: tarik 6 lot dari 6 toko: ['botol-3A', 'botol-3B', 'botol-4A', 'botol-4B', 'botol-5A', 'botol-5B']
   (sisa adonan-4 dicampurkan ke adonan-5, jadi masalah gula-2 merambat sampai hari kelima)

2) Berapa besar lotnya? 1,2 juta botol setahun, satu masalah mutu setahun
   lot   1000: ganti mesin Rp  180 juta + penarikan Rp   14 juta = Rp  194 juta
   lot   5000: ganti mesin Rp   36 juta + penarikan Rp   68 juta = Rp  104 juta
   lot  20000: ganti mesin Rp    9 juta + penarikan Rp  270 juta = Rp  279 juta
   lot 100000: ganti mesin Rp    2 juta + penarikan Rp 1350 juta = Rp 1352 juta

3) Susu berumur 10 hari pada 4 C, setelah 24 jam perjalanan
   dingin terus         rata-rata  4.0 C, MKT  4.0 C, umur terpakai 1.0 hari, sisa 9.0
   3 jam di teras toko  rata-rata  7.4 C, MKT 15.0 C, umur terpakai 3.3 hari, sisa 6.7
   pendingin lemah      rata-rata  9.0 C, MKT  9.0 C, umur terpakai 1.7 hari, sisa 8.3

4) Barang datang dengan sisa umur berbeda-beda
   yang datang dulu keluar dulu (FIFO): 3.7% dibuang
   yang paling cepat basi dulu (FEFO) : 2.7% dibuang

5) Catatan berantai utuh: True
   setelah suhunya diubah diam-diam: rusak di catatan ke-3
   setelah pemiliknya menulis ulang semua ekornya: utuh = True -> simpan sidik terakhirnya di pihak lain`,

  proyek: [
    {
      nama: 'Susu tanpa tanggal kedaluwarsa di depan (UMKM susu sapi perah, KWU)',
      isi: `Di proyek Kewirausahaan, kelompokku mempelajari sebuah usaha keluarga peternak sapi perah. Dalam studi kasus etikanya, kami mencatat bahwa bagian depan kemasan tidak memuat berat bersih, komposisi, atau tanggal kedaluwarsa. Bagian belakangnya tidak sempat kami foto, jadi kami menulis "masih perlu dipastikan".

Dari sudut pandang halaman ini, tanggal kedaluwarsa adalah separuh dari yang dibutuhkan. Separuh lainnya adalah **tanggal perahnya**. Dengan satu angka itu, pertanyaan pembeli "ini susu kapan?" bisa dijawab, dan kalau ada keluhan, pemiliknya tahu pagi yang mana.

Tidak perlu sistem apa pun. Spidol dan tulisan \`30/12 P\` (pagi) atau \`S\` (sore) di tutup botol sudah merupakan nomor lot. Buku tulis berisi "30/12 P: 18 botol, siapa saja pembelinya" sudah merupakan telusur maju. Ketertelusuran adalah kebiasaan dulu, baru teknologi.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Nomor lot hanya berisi tanggal.', kenapa: 'Satu masalah kecil menarik produksi sehari penuh.', benar: 'Tambah mesin dan urutan.' },
    { salah: 'Melaporkan suhu rata-rata perjalanan.', kenapa: 'Tiga jam 31 °C menjadi "rata-rata 7 °C".', benar: 'Hitung umur terpakai atau MKT, dan tampilkan puncaknya.' },
    { salah: 'Memakai blockchain untuk membuktikan keaslian.', kenapa: 'Labelnya tetap bisa ditempel ke barang palsu.', benar: 'Segel fisik dan pemeriksaan di pintu masuk.' },
    { salah: 'Menghabiskan sisa adukan ke adukan berikutnya tanpa mencatat.', kenapa: 'Penarikannya merambat tanpa batas.', benar: 'Catat, atau beri batas berapa kali boleh dicampur.' }
  ],

  analogi: `Bayangkan **buku tamu dan CCTV** di sebuah pesta.

Kalau ada yang kehilangan dompet, buku tamu memberi tahu siapa saja yang datang. CCTV memberi tahu siapa yang duduk di dekatnya. Tanpa keduanya, semua orang dicurigai.

Menulis buku tamu terasa merepotkan sepanjang malam. Nilainya baru terasa pada satu malam yang buruk.`,

  latihan: [
    'Satu drum sirup dipakai di 2 lot, masing-masing 5.000 botol. Berapa botol ditarik? Kalau catatannya hanya "dipakai hari Selasa" dan hari itu ada 6 lot?',
    'Umur simpan 10 hari pada 5 °C dengan Q10 = 3. Berapa umurnya pada 15 °C? Berapa bagian umur yang terpakai dalam satu hari di sana?',
    'Gudang punya tiga kotak: A datang Senin, basi tanggal 20. B datang Selasa, basi tanggal 15. C datang Rabu, basi tanggal 25. Urutan keluar menurut FIFO dan FEFO?',
    'Tulis pemeriksa peristiwa yang menemukan barang yang "melompat": dikirim tetapi tidak pernah diterima, atau muncul di dua tempat sekaligus.',
    'Rancang pemantauan vaksin dari gudang kabupaten ke 15 puskesmas, sebagian tanpa sinyal. Apa yang dicatat, siapa yang memutuskan vaksinnya masih baik?'
  ],
  kunci: [
    {
      petunjuk: 'Kalikan jumlah lot yang tersentuh.',
      jawab: `2 × 5.000 = **10.000 botol**

Tanpa catatan rinci: 6 × 5.000 = **30.000 botol**. Catatan yang malas berharga 20.000 botol.`
    },
    {
      petunjuk: 'Dibagi Q10 untuk setiap 10 derajat.',
      jawab: `10/3 = **3,3 hari**

Satu hari = 1/3,3 = **30%** umurnya`
    },
    {
      petunjuk: 'Tanggal datang dibanding tanggal basi.',
      jawab: `FIFO: A, B, C

FEFO: **B, A, C**`
    },
    {
      petunjuk: 'Urutkan menurut waktu untuk setiap barang, lalu periksa pasangan peristiwanya.',
      bahasa: 'python',
      kode: `from collections import defaultdict
E = [("08:00", "V-1", "kirim", "gudang"), ("11:30", "V-1", "terima", "puskesmas A"),
     ("08:05", "V-2", "kirim", "gudang"),
     ("08:10", "V-3", "kirim", "gudang"), ("10:00", "V-3", "terima", "puskesmas B"), ("10:20", "V-3", "pakai", "puskesmas C"),
     ("09:00", "V-4", "terima", "puskesmas A"),
     ("08:15", "V-5", "kirim", "gudang"), ("08:40", "V-5", "terima", "puskesmas D")]
TEMPUH = {("gudang", "puskesmas D"): 95, ("gudang", "puskesmas A"): 180, ("gudang", "puskesmas B"): 90}
menit = lambda j: int(j[:2]) * 60 + int(j[3:])
R = defaultdict(list)
for e in sorted(E): R[e[1]].append(e)
for b, r in sorted(R.items()):
    m = []
    if r[0][2] != "kirim": m.append(f"muncul di {r[0][3]} tanpa pernah dikirim")
    if r[-1][2] == "kirim": m.append("dikirim, tidak pernah diterima")
    for (t1, _, a1, l1), (t2, _, a2, l2) in zip(r, r[1:]):
        if a1 == "kirim" and menit(t2) - menit(t1) < 0.6 * TEMPUH.get((l1, l2), 0): m.append(f"sampai {l2} terlalu cepat ({menit(t2) - menit(t1)} menit)")
        if a1 != "kirim" and l1 != l2: m.append(f"diterima di {l1}, tetapi dipakai di {l2}")
    print(f"{b}: {'; '.join(m) if m else 'wajar'}")`,
      keluaran: `V-1: wajar
V-2: dikirim, tidak pernah diterima
V-3: diterima di puskesmas B, tetapi dipakai di puskesmas C
V-4: muncul di puskesmas A tanpa pernah dikirim
V-5: sampai puskesmas D terlalu cepat (25 menit)`,
      catatan: 'Tidak semua keanehan adalah kecurangan. "Terlalu cepat" sering berarti seseorang memindai sebelum barangnya turun dari mobil. Itu pun perlu diketahui, karena suhunya jadi tidak bisa dipercaya.'
    },
    {
      petunjuk: 'Vaksin yang tampak baik tidak bisa dibedakan dari yang rusak. Keputusannya harus dari catatan.',
      jawab: `**Dicatat**: pencatat suhu di setiap kotak, setiap 5 menit, disimpan di dalam alatnya. Nomor lot dan jumlah vial. Jam kotak dibuka dan ditutup. Nama yang menerima.

**Tanpa sinyal**: data disimpan di alat, disalin lewat Bluetooth ke ponsel petugas saat tiba, dan terkirim saat ada sinyal. Lampu di kotaknya cukup untuk keputusan segera: **hijau** (selalu 2–8 °C), **merah** (pernah di luar batas).

**Siapa yang memutuskan**

- Hijau: petugas puskesmas menerima langsung
- Merah: **jangan dibuang dan jangan dipakai**. Pisahkan, beri tanda, tetap dinginkan. Laporkan ke pengelola kabupaten, yang membandingkan lama dan suhunya dengan ketentuan produsen untuk vaksin itu
- Pernah **di bawah 0 °C**: untuk vaksin yang peka beku, anggap rusak walaupun sudah mencair lagi

**Selain alat**: indikator kimia di setiap vial (VVM) yang berubah warna, tidak butuh baterai. Pelatihan 2 jam. Cadangan kotak es untuk perjalanan yang tertunda.

**Diukur**: berapa persen kotak yang tiba hijau per rute. Kalau satu rute selalu merah, masalahnya mungkin mobil yang diparkir di tempat panas, bukan kotaknya.`
    }
  ]
});
