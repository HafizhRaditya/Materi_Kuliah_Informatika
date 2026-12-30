/* ============================================================
   sistem-kendali.js — materi Sistem Kendali
   (Teknik Komputer semester 5)

   Mata kuliah ini TIDAK ada di Informatika. Pokok bahasannya
   mengikuti silabus Teknik Komputer Undip (2020 dan 2024),
   ITS (2023), dan Universitas Brawijaya (2024), dengan rujukan:

     - Ogata, "Modern Control Engineering"
     - Nise, "Control Systems Engineering"
     - Åström dan Murray, "Feedback Systems" (tersedia bebas
       dari penulisnya)

   Matematikanya dijelaskan dari arti fisiknya dulu. Semua contoh
   memakai Python tanpa pustaka tambahan, supaya bisa dijalankan
   langsung di halaman ini.

   Data suhu di topik respons waktu adalah pengukuran sendiri.
   Sistem lain di contoh kodenya adalah simulasi.
   ============================================================ */

TOPICS.push({
  id: 'kendali-loop',
  judul: 'Loop Terbuka, Loop Tertutup & Umpan Balik',
  kategori: 'kendali',
  tag: ['umpan balik', 'loop tertutup', 'setpoint', 'aktuator', 'gangguan', 'on-off', 'histeresis', 'diagram blok', 'sensitivitas'],
  ringkas: 'Kipas angin tidak tahu ruangannya sudah dingin. AC tahu. Perbedaan kecil itu adalah seluruh isi mata kuliah ini.',

  fungsi: `**Membuat sebuah alat mencapai keadaan yang diinginkan, walaupun keadaan di sekitarnya berubah.**

Terpakai di:

- **AC, kulkas, dan setrika**: suhu
- **Motor listrik dan drone**: kecepatan dan kemiringan
- **Pabrik**: tekanan, tinggi cairan, campuran
- **Komputer**: kecepatan kipas dan prosesor, laju pengiriman TCP`,

  feynman: {
    inti: `Bayangkan kamu menuang air dengan **mata tertutup**. Kamu menghitung sampai tiga lalu berhenti. Kalau kerannya biasa, hasilnya pas. Kalau tekanannya naik, gelasnya meluap. Itu **loop terbuka**: ada perintah, tidak ada pemeriksaan.

Sekarang **buka matamu**. Kamu melihat tinggi airnya, membandingkannya dengan yang kamu mau, lalu mengecilkan keran sedikit demi sedikit. Tekanan berubah pun tidak masalah. Itu **loop tertutup**.

Bedanya satu: ada **ukuran hasil yang kembali** ke pengambil keputusan. Namanya umpan balik.

Umpan balik punya harga. Kalau matamu terlambat melihat, tanganmu terlambat mengecilkan, dan airnya tetap meluap. Kalau kamu terlalu panik, kerannya diputar bolak-balik. Seluruh ilmu kendali adalah tentang memakai umpan balik **tanpa** menjadi panik.`,
    istilah: [
      { awam: 'keadaan yang diinginkan', teknis: 'setpoint / referensi' },
      { awam: 'selisih yang diinginkan dan yang terjadi', teknis: 'galat (error)' },
      { awam: 'alat yang mengubah keadaan', teknis: 'aktuator' },
      { awam: 'benda yang dikendalikan', teknis: 'plant' },
      { awam: 'hal luar yang mengacaukan', teknis: 'gangguan (disturbance)' }
    ],
    uji: [
      'Kenapa setrika punya umpan balik, sedangkan pemanggang roti berpengatur waktu tidak?',
      'Kenapa AC tidak menyala-mati setiap detik di sekitar 24 derajat?',
      'Apa akibat sensor yang terlambat melapor?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menggambar diagram blok sebuah sistem, mengenali bagiannya, dan membandingkan kendali terbuka dengan tertutup lewat simulasi.',
    alat: ['Kertas', 'Python', 'Benda sehari-hari yang punya pengatur otomatis'],
    langkah: [
      { judul: 'Pilih satu alat', isi: 'Misalnya penanak nasi, tangki air dengan pelampung, atau kipas laptop.' },
      { judul: 'Isi lima kotak', isi: 'Setpoint, pengendali, aktuator, plant, sensor. Tulis satuannya di setiap panah.' },
      { judul: 'Cari gangguannya', isi: 'Apa yang berubah tanpa diperintah? Pintu dibuka, beban bertambah, tegangan turun.' },
      { judul: 'Potong umpan baliknya', isi: 'Bayangkan sensornya rusak. Apa yang terjadi, dan apakah berbahaya?' },
      { judul: 'Simulasikan', isi: 'Tulis plant-nya sebagai satu baris: "suhu berubah sebesar pemanas dikurangi yang bocor".' }
    ],
    cek: [
      'Setiap panah punya nama dan satuan',
      'Tanda minus ada di tempat pembandingan',
      'Ada jawaban untuk "kalau sensornya mati"'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: tiga cara memanaskan ruangan',

  konsep: `
**Bagian-bagian loop tertutup**

\`setpoint → (+) → pengendali → aktuator → plant → hasil\`

\`hasil → sensor → (−) kembali ke pembanding\`

| Bagian | AC ruangan | Kipas laptop |
|---|---|---|
| Setpoint | 24°C | batas suhu chip |
| Sensor | termistor | sensor di dalam chip |
| Pengendali | mikrokontroler | pengendali tertanam (EC) |
| Aktuator | kompresor | kipas, dan kecepatan chip |
| Plant | udara ruangan | chip dan pendinginnya |
| Gangguan | pintu dibuka, orang masuk | beban program |

**Terbuka atau tertutup?**

| | Terbuka | Tertutup |
|---|---|---|
| Biaya | murah, tanpa sensor | perlu sensor |
| Gangguan | tidak dilawan | dilawan |
| Plant berubah | hasil ikut berubah | hampir tidak terasa |
| Bisa berosilasi | tidak | **bisa** |
| Cocok | proses tetap, gangguan kecil | selebihnya |

**Rumus umpan balik**

\`hasil ÷ setpoint = L ÷ (1 + L)\`, dengan L = penguatan seluruh loop

- L = 1: hasilnya hanya setengah dari yang diminta
- L = 100: 99%
- Gangguan dan perubahan plant dikecilkan menjadi \`1 ÷ (1 + L)\`

Jadi makin besar L makin baik? Hanya sampai keterlambatan di dalam loop mulai mengubahnya menjadi osilasi. Pertarungan antara keduanya mengisi sisa mata kuliah ini.

**Kendali on-off**

Paling sederhana: menyala kalau kurang, mati kalau lebih. Beri **histeresis** (jarak antara batas nyala dan batas mati), supaya tidak menyala-mati terlalu sering. Hasilnya tidak pernah tepat, tetapi naik-turun di dalam pita yang diketahui.

**Umpan maju (feedforward)**

Kalau gangguannya bisa diukur, bertindaklah **sebelum** hasilnya berubah. Pintu gudang pendingin dibuka? Nyalakan kompresor sekarang, jangan menunggu suhunya naik. Umpan maju dan umpan balik paling baik dipakai bersama.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def pemanas(cara, suhu, target, menyala, K=0.4):
    if cara == "terbuka":  return 0.5                              # selalu setengah daya
    if cara == "on-off":                                            # histeresis 1 derajat
        if suhu < target - 0.5: return 1.0
        if suhu > target + 0.5: return 0.0
        return menyala                                              # di tengah: teruskan yang tadi
    return min(1.0, max(0.0, 0.5 + K * (target - suhu)))            # proporsional`,
      penjelasan: `
Cara pertama bahkan tidak membaca \`suhu\`. Itulah arti terbuka.

Cara kedua punya baris yang sering dilupakan: \`return menyala\`. Di antara dua batas, ia **tidak memutuskan apa-apa** dan meneruskan keadaan sebelumnya. Tanpa ingatan itu, relai akan bergetar.

Cara ketiga membalas sesuai besarnya kesalahan. Angka 0,5 adalah daya yang kira-kira dibutuhkan (umpan maju), dan umpan balik hanya memperbaiki sisanya.

\`min\` dan \`max\` mengingatkan bahwa aktuator punya batas. Pemanas tidak bisa 130%.
`
    }
  ],

  kode: {
    python: String.raw`# Terbuka, on-off, dan proporsional pada ruangan yang sama
def pemanas(cara, suhu, target, menyala, K=0.4):
    if cara == "terbuka": return 0.5
    if cara == "on-off":
        return 1.0 if suhu < target - 0.5 else 0.0 if suhu > target + 0.5 else menyala
    return min(1.0, max(0.0, 0.5 + K * (target - suhu)))

def ruang(cara, luar, menit=300, target=24.0, tau=60, kuat=20.0):
    suhu, u, saklar, catat = 18.0, 0.0, 0, []
    for m in range(menit):
        baru = pemanas(cara, suhu, target, u)
        saklar += cara == "on-off" and baru != u
        u = baru
        suhu += (luar(m) + kuat * u - suhu) / tau
        catat.append(suhu)
    return catat, saklar

print("1) Pemanas ruangan, target 24. Udara luar 14 derajat, lalu turun ke 8 pada menit ke-150")
cuaca = lambda m: 14 if m < 150 else 8
for cara in ("terbuka", "on-off", "proporsional"):
    c, s = ruang(cara, cuaca)
    print(f"   {cara:<13} menit 140: {c[140]:.1f}   menit 299: {c[299]:.1f}   saklar berubah {s} kali")

print("\n2) Histeresis: ketelitian ditukar dengan umur relai (udara luar tetap 14)")
def onoff(pita, menit=1000):
    s, u, n, lo, hi = 24.0, 0, 0, 99, 0
    for m in range(menit * 10):
        baru = 1 if s < 24 - pita / 2 else 0 if s > 24 + pita / 2 else u
        n += baru != u
        u = baru
        s += (14 + 20 * u - s) / 600
        if m > 2000: lo, hi = min(lo, s), max(hi, s)
    return n / (menit / 60), hi - lo
for pita in (0.05, 0.5, 2):
    n, r = onoff(pita)
    print(f"   pita {pita:>4} derajat: saklar {n:5.0f} kali per jam, suhu naik-turun {r:.2f} derajat")

print("\n3) Umpan balik mengecilkan pengaruh plant yang berubah 20%")
for L in (1, 10, 100):
    a, b = L / (1 + L), 0.8 * L / (1 + 0.8 * L)
    print(f"   penguatan loop {L:>3}: hasil {a:.3f}, sesudah plant melemah {b:.3f} (berubah {1 - b / a:.1%})")
print("   tanpa umpan balik : hasil 1.000, sesudah plant melemah 0.800 (berubah 20.0%)")

print("\n4) Sensor yang terlambat")
for lambat in (0, 5, 15, 30):
    s, riwayat = 18.0, [18.0] * 40
    keluar = []
    for m in range(400):
        u = min(1, max(0, 0.5 + 0.4 * (24 - riwayat[-1 - lambat])))
        s += (14 + 20 * u - s) / 60
        riwayat.append(s)
        keluar.append(s)
    print(f"   terlambat {lambat:>2} menit: suhu akhir naik-turun {max(keluar[-150:]) - min(keluar[-150:]):.1f} derajat")`
  },

  output: `1) Pemanas ruangan, target 24. Udara luar 14 derajat, lalu turun ke 8 pada menit ke-150
   terbuka       menit 140: 23.4   menit 299: 18.4   saklar berubah 0 kali
   on-off        menit 140: 24.1   menit 299: 24.0   saklar berubah 33 kali
   proporsional  menit 140: 24.0   menit 299: 23.3   saklar berubah 0 kali

2) Histeresis: ketelitian ditukar dengan umur relai (udara luar tetap 14)
   pita 0.05 derajat: saklar   150 kali per jam, suhu naik-turun 0.07 derajat
   pita  0.5 derajat: saklar    19 kali per jam, suhu naik-turun 0.52 derajat
   pita    2 derajat: saklar     5 kali per jam, suhu naik-turun 2.01 derajat

3) Umpan balik mengecilkan pengaruh plant yang berubah 20%
   penguatan loop   1: hasil 0.500, sesudah plant melemah 0.444 (berubah 11.1%)
   penguatan loop  10: hasil 0.909, sesudah plant melemah 0.889 (berubah 2.2%)
   penguatan loop 100: hasil 0.990, sesudah plant melemah 0.988 (berubah 0.2%)
   tanpa umpan balik : hasil 1.000, sesudah plant melemah 0.800 (berubah 20.0%)

4) Sensor yang terlambat
   terlambat  0 menit: suhu akhir naik-turun 0.0 derajat
   terlambat  5 menit: suhu akhir naik-turun 0.0 derajat
   terlambat 15 menit: suhu akhir naik-turun 3.5 derajat
   terlambat 30 menit: suhu akhir naik-turun 7.0 derajat`,

  proyek: [
    {
      nama: 'Kartu grafis laptopku menjaga dayanya sendiri (pengukuran sendiri, Oktober 2026)',
      isi: `Saat merekam laptopku bermain game, daya kartu grafisnya menarik perhatianku. Selama beban penuh, angkanya terus bergerak di sekitar **36 sampai 40 watt** dan hampir tidak pernah melewatinya, padahal bebannya berubah-ubah.

Itu loop tertutup. **Setpoint**-nya batas daya 40 watt dari pabrik. **Sensornya** pengukur daya di papan kartu grafis. **Aktuatornya** kecepatan chip: kalau dayanya mendekati batas, kecepatannya diturunkan sedikit.

Dari luar aku hanya melihat "game-nya tidak bisa lebih cepat lagi". Setelah tahu ini loop tertutup, pertanyaannya menjadi lebih tepat: bukan "kenapa lambat?", melainkan "**batas mana** yang sedang dijaga?". Pendingin yang lebih baik tidak akan menaikkan kecepatannya, selama yang membatasi adalah daya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengira sistem yang memakai pengatur waktu adalah loop tertutup.', kenapa: 'Waktu bukan hasil. Pemanggang roti tidak tahu rotinya sudah gosong.', benar: 'Tanyakan: apakah hasilnya diukur dan memengaruhi keputusan?' },
    { salah: 'Menyambung umpan balik dengan tanda yang terbalik.', kenapa: 'Kesalahan diperbesar, bukan diperkecil, dan sistemnya lari ke ujung.', benar: 'Uji tandanya dengan daya kecil sebelum menyalakan penuh.' },
    { salah: 'Kendali on-off tanpa histeresis.', kenapa: 'Relai menyala-mati berkali-kali per detik sampai rusak.', benar: 'Beri pita, dan waktu minimal antar-perubahan.' },
    { salah: 'Menaikkan penguatan terus karena galatnya mengecil.', kenapa: 'Pada suatu titik keterlambatan mengubahnya menjadi osilasi.', benar: 'Periksa kestabilannya dulu.' }
  ],

  analogi: `Bayangkan **mandi dengan air panas di kos**.

Kamu memutar keran panas, tetapi pipanya panjang. Sepuluh detik tidak ada perubahan, jadi kamu putar lagi. Tiba-tiba airnya mendidih. Kamu putar balik, dan sepuluh detik kemudian airnya sedingin es.

Kamu punya umpan balik (kulitmu), tetapi **keterlambatannya** membuatmu berosilasi. Orang yang sudah lama tinggal di sana memutar sedikit, lalu **menunggu**.`,

  latihan: [
    'Untuk masing-masing, tentukan terbuka atau tertutup: mesin cuci berpengatur waktu, kloset dengan pelampung, lampu jalan dengan sensor cahaya, menembak bola basket.',
    'Gambar diagram blok penyeimbang kecepatan mobil (cruise control). Sebutkan tiga gangguannya.',
    'Penguatan loop 24. Berapa galat relatifnya? Berapa penguatan yang dibutuhkan supaya galatnya 1%?',
    'Tambahkan umpan maju ke simulasi pemanas: pengendali mengetahui suhu luar. Bandingkan galat terbesarnya saat udara luar turun mendadak.',
    'TCP mengatur laju pengiriman tanpa tahu kapasitas jaringan. Jelaskan sebagai loop tertutup: apa sensornya, dan apa aktuatornya?'
  ],
  kunci: [
    {
      petunjuk: 'Tanyakan: apakah hasil akhirnya diukur?',
      jawab: `| Alat | Jenis | Alasan |
|---|---|---|
| Mesin cuci berpengatur waktu | terbuka | tidak memeriksa bersihnya |
| Kloset pelampung | tertutup | tinggi air menutup kerannya |
| Lampu jalan | **terbuka** | yang diukur cahaya langit, bukan hasil lampunya |
| Melempar bola basket | terbuka saat bola di udara | tertutup dari lemparan ke lemparan |

Lampu jalan sering dikira tertutup karena punya sensor. Sensornya mengukur **gangguan** (gelap), bukan hasil. Itu umpan maju.`
    },
    {
      petunjuk: 'Mulai dari hasil yang ingin dijaga: kecepatan.',
      jawab: `\`kecepatan yang diinginkan → (+) → pengendali → bukaan gas → mesin dan mobil → kecepatan → sensor roda → (−)\`

Gangguan: tanjakan, angin dari depan, dan muatan yang bertambah.

Perhatikan bahwa pengemudi yang menginjak rem harus **memutus** loop ini. Mode seperti itu bagian dari rancangan, bukan tambahan belakangan.`
    },
    {
      petunjuk: 'Galat = 1 ÷ (1 + L).',
      jawab: `L = 24: 1/25 = **4%**

Untuk 1%: 1 + L = 100 → L = **99**

Empat kali lebih teliti membutuhkan penguatan empat kali lebih besar, dan setiap kenaikan mendekatkan sistem ke osilasi. Karena itu galat sisa biasanya dihilangkan dengan cara lain: bagian integral.`
    },
    {
      petunjuk: 'Hitung daya yang dibutuhkan dari suhu luar, lalu biarkan umpan balik memperbaiki sisanya.',
      bahasa: 'python',
      kode: `def jalan(maju, K=0.2):
    s, terbesar = 24.0, 0
    for m in range(400):
        luar = 14 if m < 100 else 6
        dasar = (24 - luar) / 20 * 0.9 if maju else 0.5      # 0,9: model kita tidak sempurna
        u = min(1, max(0, dasar + K * (24 - s)))
        s += (luar + 20 * u - s) / 60
        terbesar = max(terbesar, abs(24 - s))
    return terbesar, 24 - s
for nama, f in (("umpan balik saja", False), ("ditambah umpan maju", True)):
    b, a = jalan(f)
    print(f"{nama:<20} galat terbesar {b:.2f}, galat akhir {a:+.2f} derajat")`,
      keluaran: `umpan balik saja     galat terbesar 1.60, galat akhir +1.60 derajat
ditambah umpan maju  galat terbesar 0.36, galat akhir +0.36 derajat`,
      catatan: 'Modelnya sengaja salah 10%, dan hasilnya tetap jauh lebih baik. Umpan maju tidak perlu tepat. Ia mengerjakan sebagian besar pekerjaan, dan umpan balik membereskan sisanya.'
    },
    {
      petunjuk: 'Apa yang diukur pengirim, dan apa yang bisa ia ubah?',
      jawab: `- **Setpoint**: selaju mungkin tanpa membuat jaringan macet
- **Sensor**: pengakuan (ACK) yang datang, paket yang hilang, dan waktu bolak-balik
- **Aktuator**: ukuran jendela, yaitu berapa banyak data yang boleh terbang sekaligus
- **Plant**: jaringan beserta antreannya
- **Gangguan**: pengguna lain
- **Keterlambatan**: satu waktu bolak-balik

Naik perlahan, dan turun setengah saat ada yang hilang, adalah hukum kendalinya. Gerigi gergaji pada grafik laju TCP adalah osilasi yang **disengaja**: dengan cara itu ia terus menyelidiki apakah ada ruang lebih.`
    }
  ]
});

TOPICS.push({
  id: 'kendali-alih',
  judul: 'Fungsi Alih, Laplace & Diagram Blok',
  kategori: 'kendali',
  tag: ['fungsi alih', 'transformasi Laplace', 'kutub', 'nol', 'diagram blok', 'Mason', 'signal flow graph', 'model'],
  ringkas: 'Persamaan diferensial bisa diubah menjadi pecahan aljabar biasa. Setelah itu menggabungkan sistem hanya perkalian dan pembagian.',

  fungsi: `**Menuliskan perilaku sebuah benda dalam satu rumus pendek yang bisa digabung-gabung.**

Terpakai di:

- **Memodelkan** motor, pemanas, tangki, dan rangkaian
- **Merancang pengendali** sebelum alatnya dibuat
- **Menyederhanakan** diagram blok yang rumit
- **Mengenali** sistem berbeda yang ternyata sama`,

  feynman: {
    inti: `Kamu menyalakan pemanas air. Suhunya tidak langsung naik, tetapi menyusul pelan-pelan. "Kalau pemanasnya kuubah begini, suhunya nanti bagaimana?" Menjawabnya butuh persamaan tentang perubahan, yaitu **persamaan diferensial**, dan menggabungkan lima di antaranya membuat kepala pusing.

**Laplace** adalah semacam **kamus penerjemah**. Di bahasa sana, "laju perubahan" menjadi "dikali s", dan "menumpuk" menjadi "dibagi s". Soal yang rumit berubah menjadi pecahan biasa.

Pecahan itu disebut **fungsi alih**: keluaran dibagi masukan. Menyambung dua alat berurutan sama dengan **mengalikan** dua pecahan.

Yang paling berharga adalah **penyebutnya**. Angka s yang membuat penyebutnya nol disebut **kutub**. Kutub adalah watak asli benda itu: seberapa cepat ia mereda, dan apakah ia bergoyang dulu. Masukannya boleh apa saja, wataknya tetap.`,
    istilah: [
      { awam: 'keluaran dibagi masukan, dalam bahasa s', teknis: 'fungsi alih G(s)' },
      { awam: 'nilai s yang membuat penyebut nol', teknis: 'kutub (pole)' },
      { awam: 'nilai s yang membuat pembilang nol', teknis: 'nol (zero)' },
      { awam: 'masukan yang mendadak naik lalu tetap', teknis: 'masukan tangga (step)' },
      { awam: 'rumus menggabungkan banyak jalur', teknis: 'rumus Mason' }
    ],
    uji: [
      'Kenapa rangkaian RC, tangki air, dan ruangan yang dipanaskan punya fungsi alih yang bentuknya sama?',
      'Apa arti kutub di −5 dibandingkan kutub di −0,1?',
      'Kenapa penyebut 1 + GH selalu muncul di loop tertutup?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menurunkan fungsi alih benda sederhana, menggabungkan diagram blok, dan mencari kutubnya.',
    alat: ['Kertas', 'Tabel Laplace', 'Python'],
    langkah: [
      { judul: 'Tulis hukum fisikanya', isi: 'Yang masuk dikurangi yang keluar sama dengan yang menumpuk.' },
      { judul: 'Ganti turunannya dengan s', isi: `\`dy/dt\` menjadi \`sY\`, dengan keadaan awal nol.` },
      { judul: 'Susun menjadi pecahan', isi: 'Y dibagi U. Bagi atas dan bawah supaya konstantanya 1.' },
      { judul: 'Baca parameternya', isi: `\`K / (τs + 1)\`: K adalah hasil akhirnya, dan τ adalah waktu mencapai 63%.` },
      { judul: 'Gabungkan', isi: `Berurutan dikali, sejajar dijumlah, umpan balik \`G / (1 + GH)\`.` }
    ],
    cek: [
      'Satuan K masuk akal, misalnya derajat per watt',
      'Nilai s = 0 memberi hasil akhir yang benar',
      'Semua kutub ada di kiri untuk benda yang memang stabil'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: diagram blok adalah aljabar pecahan',

  konsep: `
**Kamus kecil Laplace**

| Waktu | s |
|---|---|
| Tangga (langsung 1) | 1/s |
| Garis naik t | 1/s² |
| e^(−at) | 1/(s + a) |
| sin ωt | ω/(s² + ω²) |
| turunan y | sY (awal nol) |
| integral y | Y/s |
| terlambat T detik | e^(−sT) |

**Benda berbeda, bentuk sama**

| Benda | Persamaan | τ | K |
|---|---|---|---|
| Rangkaian RC | RC·v' + v = u | R·C | 1 |
| Ruangan dipanaskan | RC·T' + T = R·P | R·C panas | R |
| Tangki bocor | A·R·h' + h = R·q | A·R | R |
| Motor DC (sederhana) | τ·ω' + ω = K·V | mekanik | putaran per volt |

Semuanya \`K / (τs + 1)\`. Belajar satu berarti memahami keempatnya.

**Aljabar diagram blok**

| Susunan | Hasil |
|---|---|
| Berurutan | G₁·G₂ |
| Sejajar | G₁ + G₂ |
| Umpan balik negatif | G / (1 + G·H) |
| Umpan balik positif | G / (1 − G·H) |

**Rumus Mason** untuk jalur yang bersilangan:

\`T = Σ Pₖ·Δₖ ÷ Δ\`, dengan \`Δ = 1 − Σ loop + Σ pasangan loop yang tidak bersentuhan − …\`

**Teorema nilai akhir**: untuk masukan tangga, hasil akhirnya G(0). Hanya berlaku kalau semua kutubnya di kiri.

**Batasnya**: fungsi alih berlaku untuk sistem **linear** yang sifatnya tidak berubah. Benda nyata dibuat linear dulu di sekitar titik kerjanya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def kali(a, b):
    h = [0] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            h[i + j] += x * y
    return h
def tambah(a, b):
    n = max(len(a), len(b))
    return [x + y for x, y in zip([0] * (n - len(a)) + a, [0] * (n - len(b)) + b)]

def balik(G, H=([1], [1])):                      # G / (1 + GH)
    (gn, gd), (hn, hd) = G, H
    return kali(gn, hd), tambah(kali(gd, hd), kali(gn, hn))`,
      penjelasan: `
Fungsi alih disimpan sebagai dua daftar koefisien: pembilang dan penyebut, dari pangkat tertinggi. \`([1], [1, 2, 0])\` berarti \`1 / (s² + 2s)\`.

Perhatikan penyebut hasil umpan balik: \`gd·hd + gn·hn\`. Pembilang G **masuk ke penyebut**. Itu cara umpan balik mengubah sifat asli sebuah benda: kutubnya berpindah.

Itu sekaligus kekuatannya (benda yang lambat bisa dibuat cepat) dan bahayanya (benda yang stabil bisa dibuat tidak stabil).
`
    }
  ],

  kode: {
    python: String.raw`# Fungsi alih sebagai pecahan polinom: gabungkan, cari kutub, dan gambar responsnya
def kali(a, b):
    h = [0.0] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            h[i + j] += x * y
    return h
def tambah(a, b):
    n = max(len(a), len(b))
    return [x + y for x, y in zip([0.0] * (n - len(a)) + a, [0.0] * (n - len(b)) + b)]
def seri(G, H): return kali(G[0], H[0]), kali(G[1], H[1])
def balik(G, H=([1.0], [1.0])):
    return kali(G[0], H[1]), tambah(kali(G[1], H[1]), kali(G[0], H[0]))
def nilai(p, s):
    h = 0
    for c in p: h = h * s + c
    return h
def akar(p):                                          # Durand-Kerner
    p = [c / p[0] for c in p]
    z = [(0.4 + 0.9j) ** k * (1 + max(map(abs, p))) ** 0.5 for k in range(len(p) - 1)]
    for _ in range(300):
        for i in range(len(z)):
            d = 1
            for j in range(len(z)):
                if i != j: d *= z[i] - z[j]
            z[i] -= nilai(p, z[i]) / d
    return sorted(z, key=lambda x: (x.real, x.imag))
def tulis(z): return ", ".join(f"{x.real:.2f}" if abs(x.imag) < 1e-6 else f"{x.real:.2f}{x.imag:+.2f}j" for x in z)
def tangga(G, t):                                     # respons tangga: jumlah residu
    p = akar(G[1])
    dp = [c * (len(G[1]) - 1 - i) for i, c in enumerate(G[1][:-1])]
    return nilai(G[0], 0) / nilai(G[1], 0) + sum((nilai(G[0], z) / (z * nilai(dp, z)) * 2.718281828459045 ** (z * t)).real for z in p)

print("1) Tiga benda berbeda, satu bentuk")
for nama, K, tau, sat in (("rangkaian RC 10 kOhm, 100 uF", 1, 1.0, "V/V"), ("motor kecil", 25, 0.4, "putaran/s per V"), ("ruangan", 0.02, 3600, "derajat per W")):
    print(f"   {nama:<30} G = {K} / ({tau}s + 1)  [{sat}], kutub {-1 / tau:.4f}, 63% dalam {tau} s")

motor = ([25.0], [0.4, 1.0])
print("\n2) Motor diberi umpan balik kecepatan dengan penguat Kp")
for Kp in (0.04, 0.4, 4):
    T = balik(seri(([Kp], [1.0]), motor))
    print(f"   Kp {Kp:>4}: kutub {tulis(akar(T[1])):>8}, hasil akhir {T[0][-1] / T[1][-1]:.3f}, pada 0,1 detik {tangga(T, 0.1):.3f}")

print("\n3) Posisi (motor lalu integrator): sekarang bisa bergoyang")
posisi = ([25.0], [0.4, 1.0, 0.0])
for Kp in (0.01, 0.025, 0.4):
    T = balik(seri(([Kp], [1.0]), posisi))
    y = [tangga(T, k * 0.02) for k in range(400)]
    print(f"   Kp {Kp:>5}: kutub {tulis(akar(T[1])):<26} puncak {max(y):.2f}")

print("\n4) Dua loop bersarang disederhanakan dari dalam ke luar")
dalam = balik(([10.0], [1.0, 1.0]), ([0.5], [1.0]))
luar = balik(seri(([2.0], [1.0]), seri(dalam, ([1.0], [1.0, 0.0]))))
print(f"   dalam: {dalam[0]} / {dalam[1]}   luar: {luar[0]} / {luar[1]}   kutub {tulis(akar(luar[1]))}")`
  },

  output: `1) Tiga benda berbeda, satu bentuk
   rangkaian RC 10 kOhm, 100 uF   G = 1 / (1.0s + 1)  [V/V], kutub -1.0000, 63% dalam 1.0 s
   motor kecil                    G = 25 / (0.4s + 1)  [putaran/s per V], kutub -2.5000, 63% dalam 0.4 s
   ruangan                        G = 0.02 / (3600s + 1)  [derajat per W], kutub -0.0003, 63% dalam 3600 s

2) Motor diberi umpan balik kecepatan dengan penguat Kp
   Kp 0.04: kutub    -5.00, hasil akhir 0.500, pada 0,1 detik 0.197
   Kp  0.4: kutub   -27.50, hasil akhir 0.909, pada 0,1 detik 0.851
   Kp    4: kutub  -252.50, hasil akhir 0.990, pada 0,1 detik 0.990

3) Posisi (motor lalu integrator): sekarang bisa bergoyang
   Kp  0.01: kutub -2.22, -0.28               puncak 0.88
   Kp 0.025: kutub -1.25, -1.25               puncak 1.00
   Kp   0.4: kutub -1.25-4.84j, -1.25+4.84j   puncak 1.44

4) Dua loop bersarang disederhanakan dari dalam ke luar
   dalam: [10.0] / [1.0, 6.0]   luar: [20.0] / [1.0, 6.0, 20.0]   kutub -3.00-3.32j, -3.00+3.32j`,

  proyek: [
    {
      nama: 'Lampu lalu lintas fuzzy (tugas Logika Fuzzy)',
      isi: `Di tugas fuzzy, aku membuat pengatur lampu: jumlah kendaraan **0 sampai 70** diubah menjadi lama hijau **10 sampai 70 detik**. Bisakah itu ditulis sebagai fungsi alih?

Tidak, karena hubungannya **tidak linear**: di beberapa bagian kurvanya landai, di bagian lain curam. Fungsi alih menuntut "masukan dua kali lipat, keluaran dua kali lipat".

Tetapi di **sekitar satu titik** kurvanya hampir lurus. Pada titik itu pengaturnya bisa diganti satu angka: kemiringannya, misalnya 0,9 detik per kendaraan. Itulah yang disebut melinearkan. Jadi fuzzy dan kendali klasik bukan dua dunia yang bermusuhan. Di sekitar titik kerjanya, pengatur fuzzy sederhana berperilaku seperti pengendali proporsional yang penguatannya berubah-ubah.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengalikan fungsi alih dua rangkaian yang saling membebani.', kenapa: 'Rangkaian kedua mengubah perilaku yang pertama.', benar: 'Pisahkan dengan penyangga, atau hitung sebagai satu sistem.' },
    { salah: 'Memakai teorema nilai akhir pada sistem tidak stabil.', kenapa: 'Hasilnya angka yang tampak wajar, padahal keluarannya meledak.', benar: 'Periksa kutubnya dulu.' },
    { salah: 'Mencoret kutub dan nol yang sama di sebelah kanan.', kenapa: 'Bagian yang tidak stabil masih ada di dalam, hanya tidak terlihat dari luar.', benar: 'Jangan pernah menghilangkan kutub kanan dengan pencoretan.' },
    { salah: 'Menulis G/(1 − GH) untuk umpan balik negatif.', kenapa: 'Tandanya terbalik, dan semua kesimpulannya ikut terbalik.', benar: 'Negatif: 1 **+** GH.' }
  ],

  analogi: `Bayangkan **menerjemahkan soal cerita ke bahasa matematika**.

"Uang Budi tiga kali uang Ani, jumlahnya 40 ribu." Dalam bahasa cerita, kamu harus menebak-nebak. Setelah diterjemahkan menjadi 3a + a = 40, tinggal dihitung.

**Laplace** menerjemahkan cerita tentang perubahan menjadi aljabar. Kamu mengerjakannya di sana, lalu menerjemahkan jawabannya kembali. **Kutub** adalah sidik jari ceritanya: siapa pun yang membacanya langsung tahu apakah akhirnya tenang atau kacau.`,

  latihan: [
    'Turunkan fungsi alih tangki air: luas alas 2 m², lubang keluar dengan hambatan 100 s/m². Berapa τ dan K?',
    'G = 5/(s + 2) diberi umpan balik satuan. Tentukan kutub sebelum dan sesudahnya, serta hasil akhir untuk masukan tangga.',
    'Sederhanakan: G₁ = 2, G₂ = 1/(s + 1), dan umpan balik H = 3 yang mengelilingi G₂ saja, dengan G₁ di depan.',
    'Tulis program yang mengurai G(s) = 10/((s + 1)(s + 5)) menjadi jumlah dua eksponensial, lalu bandingkan dengan simulasi langsung.',
    'Dua sistem punya kutub −1 dan −20. Bolehkah kutub −20 diabaikan? Uji dengan angka.'
  ],
  kunci: [
    {
      petunjuk: 'Yang masuk dikurangi yang keluar sama dengan yang menumpuk.',
      jawab: `Keluar = h/R. Persamaannya: A·h' = q − h/R → A·R·h' + h = R·q

H/Q = R / (A·R·s + 1) = **100 / (200s + 1)**

τ = 200 detik. K = 100: debit tetap 0,01 m³/s akhirnya memberi tinggi 1 m.`
    },
    {
      petunjuk: 'Tambahkan pembilang ke penyebut.',
      jawab: `Sebelum: kutub −2. Hasil akhir 5/2 = 2,5.

Sesudah: 5 / (s + 2 + 5) = 5/(s + 7). Kutub **−7**, hasil akhir 5/7 = **0,714**.

Tiga setengah kali lebih cepat, tetapi hasilnya hanya 71% dari yang diminta. Penguat proporsional saja selalu menyisakan galat untuk benda seperti ini.`
    },
    {
      petunjuk: 'Selesaikan loop yang paling dalam dulu.',
      jawab: `Loop dalam: [1/(s + 1)] / [1 + 3/(s + 1)] = 1/(s + 4)

Dikali G₁: **2/(s + 4)**

Kutubnya berpindah dari −1 ke −4: empat kali lebih cepat, dengan hasil akhir 0,5. Tanpa umpan balik hasil akhirnya 2. Kecepatan dibeli dengan penguatan.`
    },
    {
      petunjuk: 'Residu di setiap kutub: pembilang dibagi hasil kali jarak ke kutub lain.',
      bahasa: 'python',
      kode: `import math
kutub = [-1.0, -5.0]
def residu(i):
    r = 10
    for j, p in enumerate(kutub):
        if j != i: r /= kutub[i] - p
    return r
R = [residu(0), residu(1)]
print("respons denyut:", " + ".join(f"{r:.1f} e^({p:.0f}t)" for r, p in zip(R, kutub)))

def langsung(t, dt=1e-4):                    # y'' + 6y' + 5y = 10 u, u = denyut -> y'(0) = 10
    y, v = 0.0, 10.0
    for _ in range(round(t / dt)):
        a = -6 * v - 5 * y
        y, v = y + v * dt, v + a * dt
    return y
for t in (0.1, 0.5, 1, 2):
    rumus = sum(r * math.exp(p * t) for r, p in zip(R, kutub))
    print(f"t = {t}: rumus {rumus:.4f}, simulasi {langsung(t):.4f}")`,
      keluaran: `respons denyut: 2.5 e^(-1t) + -2.5 e^(-5t)
t = 0.1: rumus 0.7458, simulasi 0.7459
t = 0.5: rumus 1.3111, simulasi 1.3112
t = 1: rumus 0.9029, simulasi 0.9028
t = 2: rumus 0.3382, simulasi 0.3382`,
      catatan: 'Dua residunya sama besar dan berlawanan tanda, sehingga keluarannya mulai dari nol. Bagian e^(−5t) menghilang dalam setengah detik. Setelah itu yang terlihat hanya e^(−t).'
    },
    {
      petunjuk: 'Bandingkan waktu meredanya.',
      jawab: `Kutub −20 mereda dalam 4/20 = 0,2 detik, dan kutub −1 dalam 4 detik. Setelah 0,2 detik hampir seluruh perilakunya milik kutub −1.

Pada t = 0,5: sistem lengkap 1 − 1,0526·e^(−0,5) + 0,0526·e^(−10) = 0,3616. Yang disederhanakan 1 − e^(−0,5) = 0,3935. Selisih 8%.

Pada t = 2: 0,8575 dan 0,8647, selisih di bawah 1%.

**Boleh** untuk perkiraan kasar, dengan aturan umum: kutub yang 5 sampai 10 kali lebih jauh boleh diabaikan. Tetapi **jangan** diabaikan saat menghitung kestabilan dengan penguatan tinggi. Kutub cepat itulah yang akhirnya membuat sistemnya berosilasi.`
    }
  ]
});

TOPICS.push({
  id: 'kendali-respons',
  judul: 'Respons Waktu & Galat Akhir',
  kategori: 'kendali',
  tag: ['orde satu', 'orde dua', 'redaman', 'overshoot', 'settling time', 'rise time', 'tipe sistem', 'galat tunak'],
  ringkas: 'Seberapa cepat, seberapa kebablasan, dan seberapa tepat akhirnya. Tiga pertanyaan itu cukup untuk menilai hampir semua sistem.',

  fungsi: `**Menilai dan menentukan perilaku sebuah sistem sebelum dan sesudah dibuat.**

Terpakai di:

- **Menulis syarat**: "sampai dalam 2 detik, kebablasan paling banyak 5%"
- **Menebak parameter** dari grafik pengukuran
- **Lengan robot, lift, dan drone**: cepat tetapi tidak boleh melewati batas
- **Komputer**: suhu, kipas, dan penyesuaian jumlah server`,

  feynman: {
    inti: `Dorong sebuah benda secara mendadak, lalu lihat apa yang terjadi. Dari satu percobaan itu kamu bisa mengenali hampir semua sifatnya.

**Benda sederhana** (orde satu) seperti air panas yang mendingin: cepat di awal, lalu makin lambat. Satu angka cukup: **τ**, waktu mencapai 63%. Setelah 4τ, anggap saja selesai.

**Benda yang punya "pegas"** (orde dua) bisa kebablasan lalu kembali. Ayunan, suspensi motor, dan lengan robot begitu. Dua angka cukup: seberapa **cepat** ia bergoyang, dan seberapa kuat **redamannya**.

Redaman kecil: bergoyang lama. Redaman besar: lambat sekali. Yang pas ada di tengah: sekitar **0,7**, dengan kebablasan 5% tetapi cepat sampai.`,
    istilah: [
      { awam: 'waktu mencapai 63%', teknis: 'konstanta waktu (τ)' },
      { awam: 'kebablasan melewati target', teknis: 'overshoot' },
      { awam: 'waktu sampai tenang dalam pita 2%', teknis: 'settling time' },
      { awam: 'seberapa cepat goyangannya mati', teknis: 'rasio redaman (ζ)' },
      { awam: 'selisih yang tidak pernah hilang', teknis: 'galat keadaan tunak' }
    ],
    uji: [
      'Kenapa 4τ dianggap selesai, padahal kurvanya tidak pernah benar-benar sampai?',
      'Kenapa lift dirancang dengan redaman lebih besar daripada lengan robot perakit?',
      'Kenapa bagian integral menghilangkan galat akhir?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membaca τ, redaman, dan galat akhir dari grafik, lalu memeriksa apakah sebuah sistem memenuhi syaratnya.',
    alat: ['Data pengukuran atau simulasi', 'Penggaris', 'Python'],
    langkah: [
      { judul: 'Beri masukan tangga', isi: 'Naikkan setpoint mendadak, dan catat keluarannya dengan jeda minimal 10 kali lebih rapat dari τ.' },
      { judul: 'Ukur hasil akhirnya', isi: 'Tunggu sampai benar-benar datar.' },
      { judul: 'Baca τ', isi: 'Waktu saat mencapai 63,2% dari perubahannya.' },
      { judul: 'Kalau kebablasan, ukur puncaknya', isi: '(puncak − akhir) ÷ akhir memberi redaman.' },
      { judul: 'Bandingkan dengan syarat', isi: 'Tulis tabel: diminta, terukur, lulus atau tidak.' }
    ],
    cek: [
      'Percobaannya diulang dengan ukuran tangga berbeda dan hasilnya sebanding',
      'Model yang ditebak digambar di atas data aslinya',
      'Ada catatan kapan modelnya mulai meleset'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: dari syarat menjadi letak kutub',

  konsep: `
**Orde satu**: \`K / (τs + 1)\`

| Waktu | Tercapai |
|---|---|
| τ | 63% |
| 2τ | 86% |
| 3τ | 95% |
| 4τ | 98% |
| 5τ | 99,3% |

**Orde dua**: \`ωn² / (s² + 2ζωn·s + ωn²)\`

| Redaman ζ | Perilaku | Kebablasan |
|---|---|---|
| 0 | bergoyang selamanya | 100% |
| 0,2 | bergoyang lama | 53% |
| 0,5 | sedikit bergoyang | 16% |
| 0,7 | hampir pas | 5% |
| 1 | tercepat tanpa kebablasan | 0 |
| > 1 | lambat | 0 |

**Rumus yang dipakai sehari-hari**

- Kebablasan = \`e^(−πζ / √(1 − ζ²))\`, hanya bergantung pada ζ
- Waktu puncak = \`π / (ωn·√(1 − ζ²))\`
- Waktu tenang (2%) = \`4 / (ζ·ωn)\`

Kutubnya di \`−ζωn ± jωn√(1 − ζ²)\`. **Makin ke kiri makin cepat tenang. Makin dekat sumbu mendatar makin sedikit bergoyang.**

**Galat akhir dan tipe sistem**

Tipe = banyaknya integrator (faktor 1/s) di dalam loop.

| Tipe | Target tetap | Target bergerak lurus | Target dipercepat |
|---|---|---|---|
| 0 | 1/(1 + K) | tak terhingga | tak terhingga |
| 1 | **0** | 1/K | tak terhingga |
| 2 | 0 | **0** | 1/K |

Integrator tidak berhenti selama galatnya belum nol. Karena itu galatnya pasti habis, kalau sistemnya stabil.

**Batas nyata**: aktuator punya batas. Tangga besar membuatnya mentok, dan responsnya lebih lambat dari rumus.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import math

def dari_syarat(kebablasan, tenang):
    L = math.log(kebablasan)
    zeta = -L / math.sqrt(math.pi ** 2 + L ** 2)       # kebalikan rumus kebablasan
    wn = 4 / (zeta * tenang)
    return zeta, wn, complex(-zeta * wn, wn * math.sqrt(1 - zeta ** 2))

dari_syarat(0.05, 2.0)     # zeta 0.690, wn 2.90, kutub -2.00+2.10j`,
      penjelasan: `
Fungsi ini menerjemahkan bahasa pelanggan ("tidak boleh kebablasan lebih dari 5%, tenang dalam 2 detik") menjadi bahasa perancang: di mana kutubnya harus berada.

Perhatikan bagian nyata kutubnya: −2,00 = −4/\`tenang\`. Waktu tenang **hanya** menentukan seberapa ke kiri kutubnya. Kebablasan hanya menentukan sudutnya. Dua syarat, dua arah yang terpisah.

Setelah kutub tujuannya diketahui, tugas selanjutnya (root locus, PID, ruang keadaan) adalah membawa kutub sistem ke sana.
`
    }
  ],

  kode: {
    python: String.raw`# Mengenali sistem dari datanya: suhu laptop sungguhan, lalu orde dua dan galat akhir
import math

DATA = [(0, 57), (30, 65), (61, 73), (91, 77), (121, 78), (152, 81), (182, 82), (212, 83), (243, 84), (273, 84), (303, 85), (334, 86), (364, 86), (394, 86)]
awal, akhir = 57, 86

print("1) Suhu kartu grafis sejak beban naik dari 12 ke sekitar 36 watt (pengukuran)")
target = awal + 0.632 * (akhir - awal)
for (t0, a), (t1, b) in zip(DATA, DATA[1:]):
    if a <= target <= b:
        tau = t0 + (target - a) / (b - a) * (t1 - t0)
        break
print(f"   63,2% dari kenaikan = {target:.1f} derajat, tercapai pada {tau:.0f} detik")
def satu(t, tau): return akhir - (akhir - awal) * math.exp(-t / tau)
def dua(t, p): a, t1, t2 = p; return akhir - (akhir - awal) * (a * math.exp(-t / t1) + (1 - a) * math.exp(-t / t2))
def galat(f, p): return math.sqrt(sum((f(t, p) - y) ** 2 for t, y in DATA) / len(DATA))
s = min(range(20, 200), key=lambda x: galat(satu, x))
d = min(((a / 20, x, y) for a in range(2, 20) for x in range(10, 90, 5) for y in range(90, 400, 10)), key=lambda p: galat(dua, p))
print(f"   satu konstanta waktu : {s} detik, meleset rata-rata {galat(satu, s):.2f} derajat")
print(f"   dua konstanta waktu  : {d[1]} dan {d[2]} detik, meleset {galat(dua, d):.2f} derajat")
print("   detik   terukur   satu    dua")
for t, y in DATA[::3]:
    print(f"   {t:>4}     {y}      {satu(t, s):.1f}    {dua(t, d):.1f}")

print("\n2) Orde dua: pengaruh redaman (wn = 2)")
def orde2(z, wn=2.0, dt=0.001, lama=12):
    y = v = 0.0
    h = []
    for _ in range(int(lama / dt)):
        v += (wn * wn * (1 - y) - 2 * z * wn * v) * dt
        y += v * dt
        h.append(y)
    tenang = next(i for i in range(len(h) - 1, -1, -1) if abs(h[i] - 1) > 0.02) * dt
    return max(h) - 1, tenang
for z in (0.2, 0.5, 0.7, 1.0, 2.0):
    o, t = orde2(z)
    rumus = math.exp(-math.pi * z / math.sqrt(1 - z * z)) if z < 1 else 0
    print(f"   redaman {z}: kebablasan {max(o, 0):5.1%} (rumus {rumus:5.1%}), tenang dalam {t:.1f} detik")

print("\n3) Galat akhir: tanpa dan dengan integrator")
def loop(Kp, Ki, target, lama=60, dt=0.01):
    y = I = 0.0
    for k in range(int(lama / dt)):
        e = target(k * dt) - y
        I += e * dt
        y += (Kp * e + Ki * I - y) * dt
    return target(lama) - y
for nama, f in (("target tetap 1", lambda t: 1.0), ("target naik 0,1 per detik", lambda t: 0.1 * t)):
    print(f"   {nama:<26} P saja (K = 4): {loop(4, 0, f):.3f}   PI: {loop(4, 2, f):.3f}")`
  },

  output: `1) Suhu kartu grafis sejak beban naik dari 12 ke sekitar 36 watt (pengukuran)
   63,2% dari kenaikan = 75.3 derajat, tercapai pada 78 detik
   satu konstanta waktu : 86 detik, meleset rata-rata 0.64 derajat
   dua konstanta waktu  : 50 dan 100 detik, meleset 0.60 derajat
   detik   terukur   satu    dua
      0     57      57.0    57.0
     91     77      75.9    76.1
    182     82      82.5    82.3
    273     84      84.8    84.6
    364     86      85.6    85.4

2) Orde dua: pengaruh redaman (wn = 2)
   redaman 0.2: kebablasan 52.7% (rumus 52.7%), tenang dalam 9.8 detik
   redaman 0.5: kebablasan 16.3% (rumus 16.3%), tenang dalam 4.0 detik
   redaman 0.7: kebablasan  4.6% (rumus  4.6%), tenang dalam 3.0 detik
   redaman 1.0: kebablasan  0.0% (rumus  0.0%), tenang dalam 2.9 detik
   redaman 2.0: kebablasan  0.0% (rumus  0.0%), tenang dalam 7.4 detik

3) Galat akhir: tanpa dan dengan integrator
   target tetap 1             P saja (K = 4): 0.200   PI: 0.000
   target naik 0,1 per detik  P saja (K = 4): 1.216   PI: 0.050`,

  proyek: [
    {
      nama: 'Kurva pemanasan laptopku (pengukuran sendiri, Oktober 2026)',
      isi: `Angka di bagian pertama contoh kode adalah **data asli**. Aku merekam suhu kartu grafis laptopku tiap detik. Saat game mulai, dayanya naik dari sekitar 12 ke 36 watt, dan suhunya merambat dari **57 ke 86 derajat** dalam enam menit.

Dugaan pertamaku: pasti butuh dua konstanta waktu, satu untuk chip dan satu untuk badan laptop yang ikut menghangat. Datanya **tidak setuju**. Satu konstanta (86 detik) sudah meleset hanya 0,64 derajat, dan menambah konstanta kedua memperbaikinya menjadi 0,60. Selisih sekecil itu tidak berarti, apalagi sensornya hanya membaca derajat bulat.

Pelajarannya dua. Model yang lebih rumit harus **membuktikan** gunanya. Dan menguji pendingin satu menit saja akan menghasilkan kesimpulan yang salah, karena suhunya baru setengah jalan. Tes suhu perlu minimal **empat kali konstanta waktu**, dan untuk laptopku itu hampir enam menit.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Membaca τ sebagai waktu sampai selesai.', kenapa: 'Pada τ baru tercapai 63%.', benar: 'Selesai sekitar 4τ.' },
    { salah: 'Memakai rumus orde dua untuk sistem dengan kutub lain yang sama lambatnya.', kenapa: 'Kebablasannya bisa jauh berbeda dari rumus.', benar: 'Periksa apakah kutub lainnya minimal 5 kali lebih jauh.' },
    { salah: 'Mengira galat akhir hilang dengan menunggu lebih lama.', kenapa: 'Sistem tanpa integrator berhenti di galat yang tetap.', benar: 'Tambahkan bagian integral.' },
    { salah: 'Mengukur respons dengan tangga yang terlalu besar.', kenapa: 'Aktuatornya mentok, dan yang terukur adalah batasnya.', benar: 'Mulai dari perubahan kecil di sekitar titik kerja.' }
  ],

  analogi: `Bayangkan **pintu dengan penutup otomatis**.

Pegas saja tanpa peredam: pintunya membanting dan memantul berkali-kali (redaman kecil). Peredamnya terlalu kencang: pintunya butuh semenit untuk menutup (redaman besar). Yang disetel baik menutup cepat, lalu melambat tepat sebelum menyentuh kusen.

Teknisi yang memutar sekrup kecil di atas pintu itu sedang mengatur **ζ**.`,

  latihan: [
    'Sensor suhu dipindahkan dari 25°C ke 85°C. Setelah 8 detik terbaca 62,9°C. Berapa τ, dan kapan terbaca dalam 1 derajat dari nilai akhir?',
    'Respons sebuah lengan robot punya puncak 1,25 pada 0,4 detik, dengan akhir 1,00. Hitung ζ dan ωn.',
    'Loop dengan G = 20/(s(s + 4)). Berapa tipenya, dan berapa galat akhirnya untuk target tetap dan target yang bergerak 0,5 satuan per detik?',
    'Tulis program yang menerima deret data respons dan melaporkan waktu naik, kebablasan, waktu tenang, dan galat akhir.',
    'Jumlah server otomatis bertambah kalau beban di atas 70%, dan server baru butuh 3 menit untuk siap. Jelaskan perilakunya dengan istilah topik ini.'
  ],
  kunci: [
    {
      petunjuk: '62,9 itu berapa persen dari perjalanannya?',
      jawab: `(62,9 − 25) / 60 = 63,2%. Jadi **τ = 8 detik**.

Dalam 1 derajat: 60·e^(−t/8) = 1 → t = 8·ln 60 = **32,8 detik**

Termometer yang dibaca setelah 10 detik masih meleset 17 derajat.`
    },
    {
      petunjuk: 'Kebablasan memberi ζ, waktu puncak memberi ωn.',
      jawab: `Kebablasan 0,25 → ln = −1,386 → ζ = 1,386 / √(π² + 1,386²) = **0,404**

ωn = π / (0,4 × √(1 − 0,163)) = 7,854 / 0,915 = **8,58 rad/s**

Waktu tenangnya 4 / (0,404 × 8,58) = 1,15 detik.`
    },
    {
      petunjuk: 'Hitung banyaknya faktor s yang berdiri sendiri di penyebut.',
      jawab: `Satu faktor s: **tipe 1**.

- Target tetap: galat **0**
- Target bergerak: Kv = 20/4 = 5, galat = 0,5/5 = **0,1 satuan**, tetap tertinggal selamanya

Periksa juga perilakunya: s² + 4s + 20 → ωn = 4,47 dan ζ = 0,447. Kebablasannya sekitar 21%. Galat kecil saja belum berarti sistemnya bagus.`
    },
    {
      petunjuk: 'Tentukan nilai akhir dari bagian terakhir data, lalu cari setiap peristiwa.',
      bahasa: 'python',
      kode: `import math
def laporan(t, y, target):
    akhir = sum(y[-len(y) // 10:]) / len(y[-len(y) // 10:])
    naik = [next(ti for ti, v in zip(t, y) if v >= p * akhir) for p in (0.1, 0.9)]
    tenang = next((t[i + 1] for i in range(len(y) - 2, -1, -1) if abs(y[i] - akhir) > 0.02 * abs(akhir)), 0)
    return naik[1] - naik[0], max(0, max(y) / akhir - 1), tenang, target - akhir

t = [i * 0.01 for i in range(1500)]
z, w, K = 0.35, 1.8, 0.92
wd = w * math.sqrt(1 - z * z)
y = [K * (1 - math.exp(-z * w * x) * (math.cos(wd * x) + z * w / wd * math.sin(wd * x))) for x in t]
n, o, s, e = laporan(t, y, 1.0)
print(f"waktu naik {n:.2f} s, kebablasan {o:.1%}, tenang {s:.2f} s, galat akhir {e:+.3f}")
print(f"menurut rumus: kebablasan {math.exp(-math.pi * z / math.sqrt(1 - z * z)):.1%}, tenang {4 / (z * w):.2f} s")`,
      keluaran: `waktu naik 0.77 s, kebablasan 30.9%, tenang 6.11 s, galat akhir +0.080
menurut rumus: kebablasan 30.9%, tenang 6.35 s`,
      catatan: 'Waktu tenang dari rumus adalah perkiraan (selubungnya), jadi sedikit berbeda dari yang terukur. Untuk membandingkan dua rancangan, pakailah cara ukur yang **sama**.'
    },
    {
      petunjuk: 'Apa sensornya, apa aktuatornya, dan berapa keterlambatannya?',
      jawab: `Bebannya naik. Pengendali menambah server, tetapi selama 3 menit bebannya tetap tinggi. Pengendali mengira tindakannya belum cukup, lalu menambah lagi, dan lagi. Saat semuanya siap, servernya kebanyakan. Bebannya jatuh di bawah batas, dan server dikurangi. Itu **kebablasan** dan **osilasi** akibat keterlambatan.

Perbaikannya, dalam bahasa kendali:

1. **Tunggu** setelah bertindak (masa jeda minimal 3 menit)
2. **Hitung juga server yang sedang disiapkan**, sehingga pengendali tahu tindakannya sudah berjalan
3. **Dua batas**: tambah di atas 70%, kurangi di bawah 40%
4. **Umpan maju**: tambah server sebelum jam ramai yang sudah diketahui`
    }
  ]
});

TOPICS.push({
  id: 'kendali-stabil',
  judul: 'Kestabilan, Routh–Hurwitz & Root Locus',
  kategori: 'kendali',
  tag: ['kestabilan', 'kutub', 'Routh-Hurwitz', 'root locus', 'penguatan kritis', 'bidang s', 'osilasi'],
  ringkas: 'Sistem yang tidak stabil bukan sekadar tidak tepat. Ia lari, bergoyang makin besar, dan merusak dirinya sendiri.',

  fungsi: `**Memastikan sebuah loop tidak akan mengamuk, sebelum dinyalakan.**

Terpakai di:

- **Menentukan batas penguatan** yang aman
- **Drone, roket, dan robot berdiri**: benda yang aslinya memang tidak stabil
- **Pengeras suara yang melengking** saat mikrofon terlalu dekat
- **Sistem komputer**: percobaan ulang yang saling menumpuk`,

  feynman: {
    inti: `Letakkan kelereng di dalam **mangkuk**. Dorong sedikit, ia kembali. Itu **stabil**. Letakkan di atas **bola**. Dorong sedikit, ia jatuh dan tidak kembali. Itu **tidak stabil**.

Umpan balik bisa mengubah mangkuk menjadi bola, dan sebaliknya.

Cara mengetahuinya tanpa mencoba: lihat **kutub**. Kalau semuanya di **kiri** sumbu tegak, setiap goyangan mereda. Kalau ada satu saja di **kanan**, goyangannya membesar. Tepat di garisnya: bergoyang selamanya.

**Root locus** adalah peta perjalanan kutub saat penguatannya kamu naikkan sedikit demi sedikit. Kamu bisa melihat kapan mulai bergoyang, dan kapan menyeberang ke wilayah berbahaya.`,
    istilah: [
      { awam: 'setiap goyangan mereda', teknis: 'stabil' },
      { awam: 'kutub di sebelah kanan', teknis: 'tidak stabil' },
      { awam: 'penguatan tepat saat mulai bergoyang terus', teknis: 'penguatan kritis (Ku)' },
      { awam: 'memeriksa tanpa mencari akarnya', teknis: 'tabel Routh–Hurwitz' },
      { awam: 'jejak kutub saat penguatan dinaikkan', teknis: 'root locus' }
    ],
    uji: [
      'Kenapa menaikkan penguatan bisa mengubah sistem yang stabil menjadi tidak stabil?',
      'Kenapa sistem berorde satu tidak pernah menjadi tidak stabil hanya karena penguatannya besar, di atas kertas?',
      'Kenapa benda nyata yang "orde satu" tetap bisa berosilasi?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung batas penguatan dengan tabel Routh, membaca root locus, dan memilih penguatan yang memenuhi syarat.',
    alat: ['Kertas', 'Python', 'Opsional: plant kecil seperti motor'],
    langkah: [
      { judul: 'Tulis persamaan karakteristiknya', isi: '1 + L(s) = 0, lalu kalikan supaya menjadi polinom.' },
      { judul: 'Susun tabel Routh', isi: 'Dua baris pertama dari koefisiennya, sisanya dihitung silang.' },
      { judul: 'Baca kolom pertama', isi: 'Semua positif berarti stabil. Banyaknya pergantian tanda sama dengan banyaknya kutub di kanan.' },
      { judul: 'Sisakan K sebagai huruf', isi: 'Syarat positifnya memberi rentang K yang aman.' },
      { judul: 'Uji di alat dari K kecil', isi: 'Naikkan perlahan sambil siap mematikan. Bandingkan K kritis nyata dengan hitungan.' }
    ],
    cek: [
      'Penguatan yang dipakai paling banyak setengah dari batasnya',
      'Tombol darurat sudah dicoba sebelum pengujian',
      'Keterlambatan sensor ikut dimasukkan ke model'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: tabel Routh dalam sebelas baris',

  konsep: `
**Letak kutub**

| Letak | Perilaku |
|---|---|
| Kiri, di sumbu mendatar | mereda tanpa bergoyang |
| Kiri, berpasangan | bergoyang lalu mereda |
| Tepat di sumbu tegak | bergoyang selamanya |
| Kanan | membesar |

**Tabel Routh**, untuk \`a₃s³ + a₂s² + a₁s + a₀\`:

| | | |
|---|---|---|
| s³ | a₃ | a₁ |
| s² | a₂ | a₀ |
| s¹ | (a₂a₁ − a₃a₀)/a₂ | 0 |
| s⁰ | a₀ | |

Orde tiga stabil kalau semua koefisien positif **dan** \`a₂·a₁ > a₃·a₀\`. Hafalkan yang satu ini, karena paling sering muncul.

**Aturan root locus** (untuk K dari 0 ke tak terhingga)

1. Jejaknya **mulai** di kutub loop terbuka, dan **berakhir** di nol atau di tak terhingga
2. Di sumbu mendatar, jejak ada di sebelah kiri dari kutub + nol yang jumlahnya ganjil
3. Yang pergi ke tak terhingga mengikuti garis dengan sudut \`(2k + 1)·180° / (n − m)\`
4. Garis-garis itu bertemu di \`(Σ kutub − Σ nol) / (n − m)\`

Kalau kutubnya tiga lebih banyak daripada nolnya, dua jejak **pasti** menuju kanan. Penguatan besar selalu membuatnya tidak stabil.

**Kenapa benda nyata selalu punya batas**

Model "orde satu" hanya pendekatan. Sensor, penguat, komputer, dan sinyal yang merambat menambah keterlambatan kecil. Pada penguatan tinggi, semua yang kecil itu ikut berbicara.

**Memindahkan jejak**: menambahkan nol di kiri (bagian D, atau kompensator *lead*) menarik jejaknya ke kiri. Menambahkan kutub (penyaring, bagian I) mendorongnya ke kanan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def routh(a):
    n = len(a)
    lebar = (n + 1) // 2
    b = [a[0::2] + [0] * (lebar - len(a[0::2])), a[1::2] + [0] * (lebar - len(a[1::2]))]
    for _ in range(n - 2):
        x, y = b[-2], b[-1]
        if abs(y[0]) < 1e-12: y[0] = 1e-9            # nol di kolom pertama: geser sedikit
        b.append([(y[0] * x[i + 1] - x[0] * y[i + 1]) / y[0] for i in range(lebar - 1)] + [0])
    kolom = [r[0] for r in b]
    return kolom, sum(1 for p, q in zip(kolom, kolom[1:]) if p * q < 0)`,
      penjelasan: `
Yang dikembalikan adalah kolom pertama dan **banyaknya pergantian tanda**. Angka itu sama persis dengan banyaknya kutub di sebelah kanan.

Rumus di tengah selalu berbentuk sama: kali silang, dibagi angka pertama baris terakhir. Kalau angka itu nol, pembagiannya gagal. Menggantinya dengan angka sangat kecil adalah cara baku yang juga dipakai di atas kertas.

Kelebihan Routh di zaman komputer: ia bekerja dengan **huruf**. Kamu bisa menyisakan K dan mendapat syaratnya dalam bentuk rumus, bukan hanya jawaban ya atau tidak untuk satu angka.
`
    }
  ],

  kode: {
    python: String.raw`# Batas penguatan dengan Routh, jejak kutub, dan pengaruh keterlambatan
import math
def routh(a):
    n = len(a); w = (n + 1) // 2
    b = [a[0::2] + [0] * (w - len(a[0::2])), a[1::2] + [0] * (w - len(a[1::2]))]
    for _ in range(n - 2):
        x, y = b[-2], b[-1]
        if abs(y[0]) < 1e-12: y[0] = 1e-9
        b.append([(y[0] * x[i + 1] - x[0] * y[i + 1]) / y[0] for i in range(w - 1)] + [0])
    k = [r[0] for r in b]
    return k, sum(1 for p, q in zip(k, k[1:]) if p * q < 0)
def akar(p):
    p = [c / p[0] for c in p]
    z = [(0.4 + 0.9j) ** k * (1 + max(map(abs, p))) ** 0.5 for k in range(len(p) - 1)]
    for _ in range(400):
        for i in range(len(z)):
            h = 0
            for c in p: h = h * z[i] + c
            d = 1
            for j in range(len(z)):
                if i != j: d *= z[i] - z[j]
            z[i] -= h / d
    return sorted(z, key=lambda x: (x.real, x.imag))

print("1) G = K / (s (s+1) (s+5)) -> s^3 + 6s^2 + 5s + K")
for K in (5, 29, 31, 60):
    kol, ganti = routh([1, 6, 5, K])
    print(f"   K = {K:>2}: kolom pertama {[round(x, 2) for x in kol]}, {'STABIL' if ganti == 0 else f'TIDAK, {ganti} kutub di kanan'}")
a, b = 0, 100
for _ in range(50):
    t = (a + b) / 2
    a, b = (t, b) if routh([1, 6, 5, t])[1] == 0 else (a, t)
print(f"   penguatan kritis {a:.2f} (hitungan tangan: 6 x 5 = 30), bergoyang {math.sqrt(5):.2f} rad/s")

print("\n2) Jejak kutub saat K dinaikkan")
for K in (0, 1, 1.13, 4, 12, 30, 45):
    z = akar([1, 6, 5, K])
    w = [x for x in z if abs(x.imag) > 1e-3]
    red = f"redaman {-w[0].real / abs(w[0]):.2f}" if w else "tidak bergoyang"
    print(f"   K = {K:>5}: " + ", ".join(f"{x.real:6.2f}" + (f"{x.imag:+.2f}j" if abs(x.imag) > 1e-3 else "") for x in z) + f"   {red}")

print("\n3) Kelereng di atas bola: 1/(s^2 - 4) diberi PD")
for Kp, Kd in ((3, 0), (10, 0), (10, 4)):
    z = akar([1, Kd, Kp - 4])
    print(f"   Kp {Kp:>2}, Kd {Kd}: kutub " + ", ".join(f"{x.real:.2f}{x.imag:+.2f}j" for x in z) + (" -> stabil" if max(x.real for x in z) < -1e-6 else " -> TIDAK stabil"))

print("\n4) 'Orde satu' yang di atas kertas selalu stabil, ditambah keterlambatan sensor")
def goyang(K, lambat, dt=0.001):
    y, r = 0.0, [0.0] * (int(lambat / dt) + 1)
    besar = []
    for i in range(int(12 / dt)):
        y += (K * (1 - r[i]) - y) * dt
        r.append(y)
        besar.append(y)
        if abs(y) > 1e6: return "MELEDAK"
    e = besar[-3000:]
    return "tenang" if max(e) - min(e) < 0.02 else "bergoyang" if max(e) < 3 else "membesar"
for lambat in (0, 0.05, 0.2):
    print(f"   terlambat {lambat:>4} s: " + ", ".join(f"K={K} {goyang(K, lambat)}" for K in (2, 5, 10, 40)))`
  },

  output: `1) G = K / (s (s+1) (s+5)) -> s^3 + 6s^2 + 5s + K
   K =  5: kolom pertama [1, 6, 4.17, 5.0], STABIL
   K = 29: kolom pertama [1, 6, 0.17, 29.0], STABIL
   K = 31: kolom pertama [1, 6, -0.17, 31.0], TIDAK, 2 kutub di kanan
   K = 60: kolom pertama [1, 6, -5.0, 60.0], TIDAK, 2 kutub di kanan
   penguatan kritis 30.00 (hitungan tangan: 6 x 5 = 30), bergoyang 2.24 rad/s

2) Jejak kutub saat K dinaikkan
   K =     0:  -5.00,  -1.00,   0.00   tidak bergoyang
   K =     1:  -5.05,  -0.64,  -0.31   tidak bergoyang
   K =  1.13:  -5.06,  -0.47-0.02j,  -0.47+0.02j   redaman 1.00
   K =     4:  -5.18,  -0.41-0.78j,  -0.41+0.78j   redaman 0.46
   K =    12:  -5.49,  -0.26-1.46j,  -0.26+1.46j   redaman 0.17
   K =    30:  -6.00,   0.00-2.24j,   0.00+2.24j   redaman -0.00
   K =    45:  -6.33,   0.17+2.66j,   0.17-2.66j   redaman -0.06

3) Kelereng di atas bola: 1/(s^2 - 4) diberi PD
   Kp  3, Kd 0: kutub -1.00+0.00j, 1.00+0.00j -> TIDAK stabil
   Kp 10, Kd 0: kutub 0.00-2.45j, 0.00+2.45j -> TIDAK stabil
   Kp 10, Kd 4: kutub -2.00-1.41j, -2.00+1.41j -> stabil

4) 'Orde satu' yang di atas kertas selalu stabil, ditambah keterlambatan sensor
   terlambat    0 s: K=2 tenang, K=5 tenang, K=10 tenang, K=40 tenang
   terlambat 0.05 s: K=2 tenang, K=5 tenang, K=10 tenang, K=40 MELEDAK
   terlambat  0.2 s: K=2 tenang, K=5 tenang, K=10 membesar, K=40 MELEDAK`,

  proyek: [
    {
      nama: 'Percobaan ulang yang menjatuhkan server (percobaan untuk catatan ini)',
      isi: `Aplikasi ponsel sering diprogram begini: kalau server tidak menjawab dalam 2 detik, coba lagi. Terdengar wajar. Mari dilihat sebagai loop.

Server lambat → permintaan habis waktu → semua aplikasi mengirim ulang → beban naik → server makin lambat. Tanda umpan baliknya **positif**. Kelerengnya ada di atas bola.

Di bawah beban tertentu gangguan kecil mereda sendiri, karena sebagian besar percobaan pertama berhasil. Di atasnya, satu lonjakan singkat cukup untuk menjatuhkan server, dan ia **tidak bangun lagi** walaupun lonjakannya sudah lewat, karena yang tersisa adalah percobaan ulang.

Obatnya mengubah tandanya: jeda yang makin panjang setiap kali gagal membuat beban **turun** saat server kesulitan. Itulah umpan balik negatif, dan itu alasan sebenarnya di balik aturan "exponential backoff".`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memeriksa hanya apakah semua koefisiennya positif.', kenapa: 'Itu perlu, tetapi belum cukup mulai dari orde tiga.', benar: 'Susun tabel Routh-nya.' },
    { salah: 'Memilih penguatan tepat di bawah batas kritis.', kenapa: 'Suhu, umur, dan beban menggeser batasnya.', benar: 'Paling banyak setengahnya.' },
    { salah: 'Menguji kestabilan dengan masukan kecil sekali saja.', kenapa: 'Sistem nyata bisa stabil untuk gangguan kecil dan lari untuk yang besar.', benar: 'Uji juga gangguan terbesar yang mungkin.' },
    { salah: 'Mengabaikan keterlambatan karena "hanya 50 milidetik".', kenapa: 'Pada penguatan tinggi, itu yang menentukan batasnya.', benar: 'Ukur seluruh rantainya, dari sensor sampai aktuator.' }
  ],

  analogi: `Bayangkan **mikrofon di depan pengeras suara**.

Bunyi kecil masuk mikrofon, diperkuat, keluar dari pengeras suara, lalu masuk lagi ke mikrofon. Kalau sekali putaran bunyinya mengecil, tidak terjadi apa-apa. Kalau membesar walau sedikit, dalam sedetik ruangan melengking.

Tombol volume adalah **K**. Ada satu titik di mana lengkingannya mulai, dan titik itu adalah **penguatan kritis**. Penata suara yang baik menurunkannya jauh dari sana, karena orang berjalan di panggung mengubah batasnya.`,

  latihan: [
    'Stabilkah s³ + 2s² + 3s + 10? Kerjakan dengan aturan orde tiga dan sebutkan banyaknya kutub di kanan.',
    'Tentukan rentang K yang stabil untuk loop K/((s + 1)(s + 2)(s + 3)).',
    'Root locus G = K/(s(s + 4)): di mana mulai bergoyang, dan berapa K supaya redamannya 0,707?',
    'Tulis program yang mencari K terbesar dengan redaman minimal 0,5 untuk G = K/(s(s + 1)(s + 5)), lalu periksa kebablasannya dengan simulasi.',
    'Robot roda dua hanya bisa berdiri dengan umpan balik. Apa yang harus dilakukan programnya saat sensornya mati selama 100 ms?'
  ],
  kunci: [
    {
      petunjuk: 'Periksa a₂·a₁ terhadap a₃·a₀.',
      jawab: `2 × 3 = 6, dan 1 × 10 = 10. Karena 6 < 10, **tidak stabil**, walaupun semua koefisiennya positif.

Kolom pertamanya: 1, 2, (6 − 10)/2 = −2, 10. Tandanya berganti dua kali: **dua kutub di kanan** (sepasang yang bergoyang membesar).`
    },
    {
      petunjuk: 'Kalikan dulu penyebutnya, lalu tambahkan K.',
      jawab: `(s + 1)(s + 2)(s + 3) = s³ + 6s² + 11s + 6

Persamaan karakteristik: s³ + 6s² + 11s + (6 + K)

Syarat: 6 × 11 > 6 + K → K < 60. Dan 6 + K > 0 → K > −6.

**−6 < K < 60**. Yang dipakai sebaiknya di bawah 30.`
    },
    {
      petunjuk: 'Kutubnya mulai di 0 dan −4, lalu saling mendekat.',
      jawab: `Bertemu di tengah: **s = −2**, pada K = 4. Setelah itu keduanya naik dan turun lurus.

Redaman 0,707 berarti sudutnya 45°: kutub di −2 ± 2j. Persamaannya s² + 4s + 8, jadi **K = 8**.

Untuk G ini K sebesar apa pun tidak membuatnya tidak stabil di atas kertas. Jejaknya tidak pernah menyeberang.`
    },
    {
      petunjuk: 'Redaman mengecil saat K naik, jadi pencarian biner berlaku. Kebablasannya diperiksa dengan simulasi.',
      bahasa: 'python',
      kode: `import cmath, math
def kubik(a, b, c):                          # akar x^3 + ax^2 + bx + c
    z = [1, 0.4 + 0.9j, (0.4 + 0.9j) ** 2]
    for _ in range(300):
        for i in range(3):
            p = ((z[i] + a) * z[i] + b) * z[i] + c
            d = 1
            for j in range(3):
                if j != i: d *= z[i] - z[j]
            z[i] -= p / d
    return z
def redaman(K):
    w = [x for x in kubik(6, 5, K) if x.imag > 1e-6]
    return -w[0].real / abs(w[0]) if w else 1
a, b = 0.1, 30
for _ in range(60):
    t = (a + b) / 2
    a, b = (t, b) if redaman(t) >= 0.5 else (a, t)
K = a
y = v = w = 0.0
puncak = 0
for _ in range(40000):
    d = K * (1 - y) - 5 * v - 6 * w
    y, v, w = y + v * 0.0005, v + w * 0.0005, w + d * 0.0005
    puncak = max(puncak, y)
print(f"K = {K:.2f}, redaman {redaman(K):.3f}")
print(f"kebablasan simulasi {puncak - 1:.1%}, rumus orde dua {math.exp(-math.pi * 0.5 / math.sqrt(0.75)):.1%}")`,
      keluaran: `K = 3.59, redaman 0.500
kebablasan simulasi 16.1%, rumus orde dua 16.3%`,
      catatan: 'Keduanya hampir sama karena kutub ketiganya jauh di kiri (di bawah −5), sehingga sistemnya berperilaku seperti orde dua.'
    },
    {
      petunjuk: 'Tanyakan: selama 100 ms, ke mana robotnya bergerak tanpa umpan balik?',
      jawab: `Tanpa kendali, kemiringannya membesar secara eksponensial. Untuk robot setinggi 30 cm, waktu gandanya sekitar 0,1 detik, jadi kemiringan 2 derajat menjadi sekitar 4 derajat. Masih bisa diselamatkan kalau motornya kuat.

Program yang baik:

1. **Tahu** bahwa datanya basi: setiap bacaan membawa waktu
2. Selama beberapa puluh milidetik, pakai **perkiraan** dari giroskop dan model
3. Lewat dari batas (misalnya 150 ms), **matikan motornya**. Robot yang jatuh pelan lebih baik daripada robot yang berlari dengan data palsu
4. Setelah sensornya kembali, jangan langsung berdaya penuh

Yang paling buruk: memakai bacaan terakhir terus-menerus seolah-olah masih berlaku.`
    }
  ]
});

TOPICS.push({
  id: 'kendali-bode',
  judul: 'Diagram Bode, Margin & Kriteria Nyquist',
  kategori: 'kendali',
  tag: ['Bode', 'margin fasa', 'margin penguatan', 'Nyquist', 'respons frekuensi', 'bandwidth', 'keterlambatan', 'lead lag'],
  ringkas: 'Goyangkan sistemnya pelan lalu makin cepat, dan catat balasannya. Dari catatan itu kamu tahu seberapa jauh ia dari bencana.',

  fungsi: `**Mengukur seberapa aman sebuah loop, bahkan tanpa mengetahui persamaannya.**

Terpakai di:

- **Catu daya**: margin fasa diukur di setiap rancangan
- **Hard disk, pemutar cakram, drone**
- **Benda yang tidak bisa dimodelkan**: cukup diukur
- **Memilih kecepatan pengambilan data** untuk kendali digital`,

  feynman: {
    inti: `Dorong ayunan **pelan-pelan**, dan ia mengikutimu persis. Dorong **cepat sekali**, dan ia hampir tidak bergerak, bahkan bergerak ke arah yang berlawanan dengan tanganmu.

Setiap benda begitu: makin cepat masukannya bergoyang, makin **kecil** dan makin **terlambat** balasannya.

Sekarang bayangkan umpan balik. Kamu berniat mendorong ke arah yang benar, tetapi balasannya terlambat setengah putaran. Doronganmu tiba tepat saat seharusnya kamu **menarik**. Koreksi berubah menjadi hasutan.

Kalau pada frekuensi itu penguatannya masih lebih dari satu, goyangannya membesar. Jadi ada dua ukuran keamanan: berapa **derajat** lagi sebelum terlambat setengah putaran, dan berapa **kali lipat** lagi sebelum penguatannya mencapai satu.`,
    istilah: [
      { awam: 'kelipatan penguatan, dalam satuan log', teknis: 'desibel (dB)' },
      { awam: 'keterlambatan dalam derajat', teknis: 'fasa' },
      { awam: 'sisa derajat sebelum −180°', teknis: 'margin fasa' },
      { awam: 'sisa penguatan sebelum bergoyang', teknis: 'margin penguatan' },
      { awam: 'frekuensi saat penguatannya tepat satu', teknis: 'frekuensi silang (crossover)' }
    ],
    uji: [
      'Kenapa −180° adalah angka keramat?',
      'Kenapa keterlambatan murni sangat berbahaya, padahal tidak mengubah besarnya sinyal?',
      'Kenapa margin fasa 60° lebih disukai daripada 20°?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menggambar diagram Bode dengan garis lurus, membaca kedua margin, dan memperbaikinya.',
    alat: ['Kertas semilog', 'Python', 'Untuk alat sungguhan: pembangkit sinyal dan osiloskop'],
    langkah: [
      { judul: 'Tulis loop terbukanya', isi: 'L(s), termasuk sensor, penguat, dan keterlambatan komputernya.' },
      { judul: 'Cari titik-titik patahnya', isi: 'Setiap kutub membelokkan garis ke bawah 20 dB per dekade. Setiap nol ke atas.' },
      { judul: 'Cari frekuensi silang', isi: 'Saat besarnya 0 dB.' },
      { judul: 'Baca fasanya di sana', isi: '180° ditambah fasa adalah margin fasa.' },
      { judul: 'Perbaiki', isi: 'Kurang margin? Turunkan penguatan, percepat sensornya, atau tambahkan kompensator lead.' }
    ],
    cek: [
      'Margin fasa 45° sampai 60°',
      'Margin penguatan minimal 6 dB (2 kali)',
      'Keterlambatan perhitungan dan ZOH sudah ikut dihitung'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: mencari kedua margin',

  konsep: `
**Desibel**: \`20·log10(kelipatan)\`. Dua kali = 6 dB. Sepuluh kali = 20 dB. Setengah = −6 dB.

**Menggambar dengan garis lurus**

| Unsur | Besar | Fasa |
|---|---|---|
| K | tetap | 0° |
| 1/s | −20 dB/dekade | −90° |
| 1/(τs + 1) | datar, lalu −20 sesudah 1/τ | 0 ke −90°, tepat −45° di 1/τ |
| (τs + 1) | datar, lalu +20 | 0 ke +90° |
| e^(−sT) | **tidak berubah** | −57,3·ω·T derajat |

**Margin dan perilaku**

| Margin fasa | Redaman kira-kira | Kebablasan |
|---|---|---|
| 20° | 0,17 | 57% |
| 45° | 0,42 | 23% |
| 60° | 0,6 | 9% |

Aturan kasar: redaman ≈ margin fasa ÷ 100, untuk margin sampai sekitar 60°.

**Kriteria Nyquist**: gambar L(jω) di bidang kompleks. Kalau loop terbukanya stabil, loop tertutupnya stabil selama kurvanya **tidak mengelilingi titik −1**. Jarak terdekat ke −1 adalah ukuran keamanan yang paling jujur.

**Memperbaiki bentuk**

- **Lead**: menambah fasa di sekitar frekuensi silang. Mirip bagian D. Mempercepat, tetapi memperkuat derau
- **Lag**: menambah penguatan hanya di frekuensi rendah. Mirip bagian I. Lebih tepat, tetapi sedikit lebih lambat

**Bentuk loop yang diidamkan**

- Rendah: penguatan besar (tepat, melawan gangguan)
- Sekitar silang: kemiringan −20 dB/dekade (aman)
- Tinggi: penguatan kecil (derau sensor tidak diikuti)
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import cmath, math

def margin(L):
    w, wc, wg = 1e-3, None, None
    lama = L(1j * w); fasa = math.degrees(cmath.phase(lama))
    while w < 1e4:
        w2 = w * 1.002
        kini = L(1j * w2)
        fasa2 = fasa + math.degrees(cmath.phase(kini / lama))      # tambah selisihnya saja
        if abs(lama) >= 1 > abs(kini): wc = (w2, 180 + fasa2)
        if fasa > -180 >= fasa2 and wg is None: wg = (w2, 1 / abs(kini))
        w, lama, fasa = w2, kini, fasa2
    return wc, wg`,
      penjelasan: `
Baris yang paling penting adalah \`fasa2\`. Fungsi \`phase\` hanya mengembalikan angka antara −180 dan 180. Fasa −190 akan terbaca +170, dan margin yang seharusnya **negatif** tampak seperti margin yang sangat aman.

Obatnya: jangan membaca fasanya langsung. Jumlahkan **selisih** kecil dari satu titik ke titik berikutnya. Dengan langkah 0,2%, selisihnya tidak pernah mendekati setengah putaran.

Kesalahan ini juga muncul di grafik Bode buatan alat ukur, sebagai loncatan tegak dari −180 ke +180. Jangan dibaca sebagai kejadian nyata.
`
    }
  ],

  kode: {
    python: String.raw`# Diagram Bode dalam teks, margin, keterlambatan, dan perbaikan dengan lead
import cmath
import math
def margin(L):
    w, wc, wg = 1e-3, None, None
    lama = L(1j * w); fasa = math.degrees(cmath.phase(lama))
    while w < 1e4:
        w2 = w * 1.002; kini = L(1j * w2)
        f2 = fasa + math.degrees(cmath.phase(kini / lama))
        if abs(lama) >= 1 > abs(kini): wc = (w2, 180 + f2)
        if fasa > -180 >= f2 and wg is None: wg = (w2, 1 / abs(kini))
        w, lama, fasa = w2, kini, f2
    return wc, wg
def teks(L):
    c, g = margin(L)
    return f"silang {c[0]:5.2f} rad/s, margin fasa {c[1]:6.1f} derajat, margin penguatan {('%.1f dB' % (20 * math.log10(g[1]))) if g else 'tak terhingga'}"

G = lambda s, K=10: K / (s * (s + 1) * (0.2 * s + 1) * 5)
print("1) L = 2 / (s (s+1) (0,2s+1))")
print("   rad/s     dB    fasa")
fasa = -90.0
for w in (0.1, 0.3, 1, 1.3, 2.236, 5, 10):
    L = G(1j * w)
    f = -90 - math.degrees(math.atan(w)) - math.degrees(math.atan(0.2 * w))
    db = 20 * math.log10(abs(L))
    print(f"   {w:>5}  {db:6.1f}  {f:6.0f}   " + "#" * max(0, int((db + 60) / 2.5)))
print("  ", teks(G))

print("\n2) Menaikkan penguatan")
for K in (2.5, 10, 30, 40):
    c, g = margin(lambda s: G(s, K))
    print(f"   K = {K / 5:>3}: {teks(lambda s: G(s, K))}  {'stabil' if c[1] > 0 else 'TIDAK STABIL'}")

print("\n3) Keterlambatan komputer memakan margin fasa (K = 2)")
for T in (0, 0.05, 0.2, 0.4):
    c, _ = margin(lambda s: G(s) * cmath.exp(-s * T))
    print(f"   {T * 1000:>4.0f} ms: margin fasa {c[1]:6.1f} derajat {'' if c[1] > 0 else '<- TIDAK STABIL'}")

def simulasi(K, lead, T=0, dt=0.001, lama=25):
    x1 = x2 = x3 = z = 0.0
    h = [0.0] * int(T / dt + 1); puncak = 0
    for _ in range(int(lama / dt)):
        e = 1 - h[-1 - int(T / dt)]
        if lead:                                  # (0,9 s + 1) / (0,09 s + 1)
            z += (e - z) / 0.09 * dt
            u = z + 0.9 * (e - z) / 0.09
        else: u = e
        x3 += (K * u - x3) / 0.2 * dt
        x2 += (x3 - x2) * dt
        x1 += x2 * dt
        h.append(x1); puncak = max(puncak, x1)
    t = next(i for i in range(len(h) - 1, 0, -1) if abs(h[i] - 1) > 0.02) * dt
    return puncak - 1, t
print("\n4) Kompensator lead (0,9s+1)/(0,09s+1)")
C = lambda s: (0.9 * s + 1) / (0.09 * s + 1)
for nama, f, l in (("tanpa", G, False), ("dengan lead", lambda s: G(s) * C(s), True)):
    o, t = simulasi(2, l)
    print(f"   {nama:<12} {teks(f)} | kebablasan {o:.0%}, tenang {t:.1f} s")`
  },

  output: `1) L = 2 / (s (s+1) (0,2s+1))
   rad/s     dB    fasa
     0.1    26.0     -97   ##################################
     0.3    16.1    -110   ##############################
       1     2.8    -146   #########################
     1.3    -0.8    -157   #######################
   2.236    -9.5    -180   ####################
       5   -25.1    -214   #############
      10   -41.0    -238   #######
   silang  1.23 rad/s, margin fasa   25.4 derajat, margin penguatan 9.6 dB

2) Menaikkan penguatan
   K = 0.5: silang  0.45 rad/s, margin fasa   60.4 derajat, margin penguatan 21.6 dB  stabil
   K = 2.0: silang  1.23 rad/s, margin fasa   25.4 derajat, margin penguatan 9.6 dB  stabil
   K = 6.0: silang  2.24 rad/s, margin fasa   -0.1 derajat, margin penguatan 0.0 dB  TIDAK STABIL
   K = 8.0: silang  2.58 rad/s, margin fasa   -6.0 derajat, margin penguatan -2.5 dB  TIDAK STABIL

3) Keterlambatan komputer memakan margin fasa (K = 2)
      0 ms: margin fasa   25.4 derajat 
     50 ms: margin fasa   21.9 derajat 
    200 ms: margin fasa   11.3 derajat 
    400 ms: margin fasa   -2.8 derajat <- TIDAK STABIL

4) Kompensator lead (0,9s+1)/(0,09s+1)
   tanpa        silang  1.23 rad/s, margin fasa   25.4 derajat, margin penguatan 9.6 dB | kebablasan 48%, tenang 12.7 s
   dengan lead  silang  1.73 rad/s, margin fasa   59.4 derajat, margin penguatan 18.8 dB | kebablasan 9%, tenang 2.5 s`,

  proyek: [
    {
      nama: 'Suara video yang terlalu keras (proyek kelompok Teknologi Multimedia)',
      isi: `Video taman buatan kelompokku diukur kekerasannya **−12,6 LUFS**, sekitar 1,4 dB lebih keras dari patokan platform video (−14). Dari situ aku pertama kali terbiasa dengan desibel.

Di Bode, satuan yang sama dipakai untuk alasan yang sama: perbandingannya merentang sangat lebar. Penguatan 10.000 kali dan 0,001 kali muat di satu grafik sebagai 80 dan −60. Dan perkalian berubah menjadi **penjumlahan**, sehingga empat bagian loop tinggal ditumpuk.

Yang perlu diingat, ada dua rumus. Untuk **daya** dipakai 10·log, dan untuk **besaran** (tegangan, posisi) dipakai 20·log. Turun 1,4 dB berarti amplitudonya dikali 0,85, bukan dikurangi 1,4 persen.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Membaca fasa +170° sebagai aman.', kenapa: 'Itu sebenarnya −190°, sudah lewat batas.', benar: 'Ikuti fasanya terus-menerus dari frekuensi rendah.' },
    { salah: 'Menghitung margin tanpa keterlambatan komputer.', kenapa: 'Alat sungguhan bergoyang padahal hitungannya aman.', benar: 'Masukkan satu setengah kali waktu cuplik sebagai keterlambatan.' },
    { salah: 'Mengejar bandwidth setinggi mungkin.', kenapa: 'Derau sensor ikut diperkuat dan aktuatornya aus.', benar: 'Cukup setinggi yang dibutuhkan.' },
    { salah: 'Menambah lead untuk semua masalah.', kenapa: 'Lead memperkuat frekuensi tinggi, sampai 10 kali di contoh ini.', benar: 'Periksa dulu seberapa berderau sensornya.' }
  ],

  analogi: `Bayangkan **mendorong anak di ayunan**.

Kalau kamu mendorong tepat saat ia mulai menjauh, ayunannya makin tinggi. Kalau kamu berniat **menghentikannya**, kamu mendorong melawan geraknya.

Sekarang tutup matamu dan bereaksi setengah ayunan terlambat. Niatmu menghentikan, tetapi doronganmu tiba tepat saat ia menjauh. Makin keras kamu berusaha menghentikan, makin tinggi ayunannya. Terlambat setengah putaran itulah **−180°**.`,

  latihan: [
    'Berapa dB penguatan 50 kali? Berapa kali lipat −26 dB?',
    'L = 10/(s + 1). Hitung frekuensi silang dan margin fasanya. Bisakah tidak stabil karena K?',
    'Loop dari soal 2 dikendalikan komputer dengan keterlambatan total 100 ms. Hitung margin fasanya sekarang.',
    'Tulis program yang mencari keterlambatan terbesar yang masih stabil (margin keterlambatan) untuk sebuah L, lalu buktikan dengan simulasi.',
    'Kamu mengukur drone: penguatan 0 dB pada 30 rad/s, fasa −155°. Komputernya bekerja 50 kali per detik. Apa saranmu?'
  ],
  kunci: [
    {
      petunjuk: '20·log10, dan kebalikannya.',
      jawab: `50 kali: 20 × 1,699 = **34 dB**

−26 dB: 10^(−1,3) = **0,05 kali**. Ingat saja: −20 dB = 0,1 dan −6 dB = 0,5, jadi −26 dB = 0,05.`
    },
    {
      petunjuk: 'Besarnya 10/√(ω² + 1) = 1.',
      jawab: `ω = √99 = **9,95 rad/s**

Fasa = −atan(9,95) = −84,3° → margin fasa **95,7°**

Fasanya tidak pernah melewati −90°, jadi di atas kertas **tidak bisa** menjadi tidak stabil. Margin penguatannya tak terhingga.`
    },
    {
      petunjuk: 'Keterlambatan mengurangi fasa sebesar 57,3·ω·T.',
      jawab: `57,3 × 9,95 × 0,1 = 57° → margin fasa 95,7 − 57 = **38,7°**

Masih stabil, tetapi mulai bergoyang. Dengan 170 ms marginnya habis. Itu jawaban untuk "kenapa sistem orde satu bisa berosilasi": di dunia nyata selalu ada keterlambatan.`
    },
    {
      petunjuk: 'Margin keterlambatan = margin fasa (radian) ÷ frekuensi silang.',
      bahasa: 'python',
      kode: `import cmath, math
def silang(L):
    w = 1e-3
    while abs(L(1j * w)) > 1: w *= 1.0005
    return w
L = lambda s: 10 / (s + 1)
w = silang(L)
pm = math.pi + cmath.phase(L(1j * w))
Tm = pm / w
print(f"silang {w:.2f} rad/s, margin fasa {math.degrees(pm):.1f} derajat, margin keterlambatan {Tm * 1000:.0f} ms")

def besar(T, dt=0.0005):
    y, h, n = 0.0, [0.0] * (int(T / dt) + 1), int(T / dt)
    for _ in range(int(8 / dt)):
        y += (10 * (1 - h[-1 - n]) - y) * dt
        h.append(y)
    a, b = h[-6000:-4000], h[-2000:]
    return (max(b) - min(b)) / max(max(a) - min(a), 1e-12)
for f in (0.8, 0.95, 1.05):
    r = besar(Tm * f)
    print(f"terlambat {Tm * f * 1000:.0f} ms: goyangan {'mengecil' if r < 0.98 else 'MEMBESAR'}")`,
      keluaran: `silang 9.95 rad/s, margin fasa 95.7 derajat, margin keterlambatan 168 ms
terlambat 134 ms: goyangan mengecil
terlambat 159 ms: goyangan mengecil
terlambat 176 ms: goyangan MEMBESAR`,
      catatan: 'Rumus sependek itu memberi angka yang langsung bisa dipakai saat memilih sensor, jaringan, dan kecepatan komputernya.'
    },
    {
      petunjuk: 'Hitung margin yang ada, lalu berapa yang sudah dimakan komputernya.',
      jawab: `Margin fasa: 180 − 155 = **25°**. Terlalu tipis. Kebablasannya sekitar setengah.

Komputer 50 Hz: periodenya 20 ms. Keterlambatan khasnya 1,5 periode = 30 ms → 57,3 × 30 × 0,03 = **52°**.

Artinya, lebih dari separuh masalahnya berasal dari komputer yang lambat. Saran, berurutan:

1. Naikkan menjadi **250–500 Hz**. Dengan 250 Hz yang hilang tinggal 10°, sehingga marginnya menjadi 67°
2. Kurangi keterlambatan penyaring sensornya
3. Baru sesudah itu setel PID-nya

Menurunkan penguatan juga menambah margin, tetapi membuat drone lamban melawan angin.`
    }
  ]
});

TOPICS.push({
  id: 'kendali-pid',
  judul: 'PID: Menyetel, Anti-Windup & Kode yang Benar',
  kategori: 'kendali',
  tag: ['PID', 'proporsional', 'integral', 'turunan', 'Ziegler-Nichols', 'anti-windup', 'bumpless', 'penyaring turunan'],
  ringkas: 'Tiga angka mengendalikan sebagian besar mesin di dunia. Rumusnya sebaris. Kode yang benar butuh sedikit lebih banyak.',

  fungsi: `**Membuat pengendali yang cepat, tepat, dan tidak mengamuk, tanpa perlu model yang sempurna.**

Terpakai di:

- **Printer 3D**: suhu ujungnya
- **Motor, drone, dan lengan robot**
- **Pabrik**: sebagian besar loopnya memakai PI atau PID
- **Kipas laptop**, catu daya, dan pengisi baterai`,

  feynman: {
    inti: `Bayangkan kamu menyetir dan ingin tetap di tengah jalur.

**P** (sekarang): makin jauh dari tengah, makin besar kamu memutar setir. Sederhana, tetapi kalau ada angin samping, kamu akan terus sedikit melenceng.

**I** (masa lalu): "sudah lama aku melenceng ke kiri". Kesalahan yang menumpuk membuatmu menambah putaran, sampai anginnya terlawan sepenuhnya.

**D** (masa depan): "aku mendekati tengah terlalu cepat". Kamu mulai meluruskan setir **sebelum** sampai, supaya tidak kebablasan.

P saja tidak tepat. I saja lambat dan bergoyang. D saja tidak tahu tujuannya. Bertiga, mereka menutupi kelemahan satu sama lain.`,
    istilah: [
      { awam: 'membalas sebesar kesalahan', teknis: 'proporsional (Kp)' },
      { awam: 'menumpuk kesalahan', teknis: 'integral (Ki)' },
      { awam: 'membalas laju kesalahan', teknis: 'turunan (Kd)' },
      { awam: 'tumpukan yang keterlaluan saat aktuator mentok', teknis: 'integral windup' },
      { awam: 'menyetel dari percobaan goyang', teknis: 'Ziegler–Nichols' }
    ],
    uji: [
      'Kenapa P saja selalu menyisakan selisih?',
      'Kenapa turunan sebaiknya dihitung dari hasil ukur, bukan dari galatnya?',
      'Apa yang terjadi pada bagian I kalau motornya tersangkut selama semenit?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis PID yang aman untuk alat sungguhan dan menyetelnya dengan urutan yang jelas.',
    alat: ['Plant yang aman (pemanas kecil, motor 5 V)', 'Mikrokontroler', 'Python untuk mencoba dulu'],
    langkah: [
      { judul: 'Mulai dari nol', isi: 'Kp = Ki = Kd = 0. Pastikan tanda umpan baliknya benar dengan Kp sangat kecil.' },
      { judul: 'Naikkan Kp', isi: 'Sampai responsnya cepat dan mulai sedikit bergoyang. Ambil sekitar 60%-nya.' },
      { judul: 'Tambahkan Ki', isi: 'Sedikit demi sedikit, sampai galat akhirnya hilang dalam waktu yang masuk akal.' },
      { judul: 'Tambahkan Kd hanya kalau perlu', isi: 'Untuk mengurangi kebablasan. Kalau aktuatornya bergetar, kecilkan atau saring.' },
      { judul: 'Uji keadaan buruk', isi: 'Aktuator mentok, target berubah mendadak, sensor putus.' }
    ],
    cek: [
      'Keluarannya dibatasi, dan integralnya berhenti saat mentok',
      'Waktu cuplik tetap, atau dt diukur',
      'Ada batas aman yang tidak bergantung pada PID'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: PID yang layak dipasang di alat',

  konsep: `
**Rumus**

\`u = Kp·e + Ki·∫e dt + Kd·de/dt\`

| Menaikkan | Kecepatan | Kebablasan | Galat akhir | Derau |
|---|---|---|---|---|
| Kp | naik | naik | turun | naik sedikit |
| Ki | naik sedikit | naik | **hilang** | tetap |
| Kd | naik sedikit | **turun** | tetap | **naik banyak** |

**Ziegler–Nichols (loop tertutup)**

1. Matikan I dan D, naikkan Kp sampai bergoyang tetap. Catat **Ku** dan periodenya **Tu**
2. Pakai tabel

| | Kp | Ti | Td |
|---|---|---|---|
| P | 0,5·Ku | | |
| PI | 0,45·Ku | Tu/1,2 | |
| PID | 0,6·Ku | Tu/2 | Tu/8 |

\`Ki = Kp/Ti\`, dan \`Kd = Kp·Td\`. Hasilnya agresif, dengan kebablasan bisa di atas 40%. Anggap sebagai titik awal, bukan hasil akhir.

**Empat perbaikan yang wajib di kode sungguhan**

1. **Batasi keluaran** sesuai kemampuan aktuator
2. **Anti-windup**: jangan menumpuk saat keluarannya mentok
3. **Turunan dari hasil ukur**, bukan dari galat, supaya perubahan target tidak menimbulkan sentakan
4. **Saring turunannya**, karena selisih dua bacaan berderau dibagi angka kecil menjadi sangat besar

**Kapan PID tidak cukup**: keterlambatan yang jauh lebih lama dari τ, banyak masukan dan keluaran yang saling memengaruhi, atau batas-batas yang harus dihormati bersamaan. Di sana dipakai kendali prediktif (MPC) atau ruang keadaan.
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: String.raw`typedef struct { float kp, ki, kd, i, y_lama, d, bawah, atas; } Pid;

float pid(Pid *p, float target, float y, float dt) {
    float e = target - y;
    float d_kini = -(y - p->y_lama) / dt;            // dari hasil ukur, bukan dari e
    p->d += 0.2f * (d_kini - p->d);                  // saring
    float u = p->kp * e + p->i + p->kd * p->d;
    float batas = u < p->bawah ? p->bawah : u > p->atas ? p->atas : u;
    if (u == batas || (u - batas) * e < 0)           // tidak mentok, atau sedang kembali
        p->i += p->ki * e * dt;
    p->y_lama = y;
    return batas;
}`,
      penjelasan: `
Perhatikan apa yang disimpan di \`i\`: bukan jumlah galat, melainkan **sudah dikalikan Ki**. Dengan begitu, mengubah Ki saat mesin berjalan tidak membuat keluarannya meloncat.

Syarat sebelum menumpuk punya dua bagian. Kalau keluarannya tidak mentok, menumpuk seperti biasa. Kalau mentok, hanya boleh menumpuk ke arah yang **mengurangi** kementokan.

Tanda minus pada \`d_kini\` muncul karena e = target − y. Saat targetnya tetap, turunan e sama dengan minus turunan y. Bedanya hanya terasa saat targetnya diubah mendadak: cara ini tidak ikut kaget.
`
    }
  ],

  kode: {
    python: String.raw`# Membandingkan P, PI, PID, lalu Ziegler-Nichols, windup, dan sentakan turunan
def jalan(kp, ki, kd, lama=40, dt=0.02, bawah=-1e9, atas=1e9, anti=True, turunan="y", target=lambda t: 1.0, ganggu=lambda t: 0.0):
    a = b = c = 0.0                                # plant: 1 / (s+1)(0,5s+1)(0,2s+1)
    I = d = 0.0; y0 = 0.0; e0 = 0.0
    ys, us = [], []
    for k in range(int(lama / dt)):
        t = k * dt; y = c; e = target(t) - y
        mentah = -(y - y0) / dt if turunan == "y" else (e - e0) / dt
        d += 0.4 * (mentah - d)
        u = kp * e + I + kd * d
        v = min(atas, max(bawah, u))
        if not anti or u == v or (u - v) * e < 0: I += ki * e * dt
        y0, e0 = y, e
        for _ in range(4):
            h = dt / 4
            a += (v + ganggu(t) - a) * h; b += (a - b) / 0.5 * h; c += (b - c) / 0.2 * h
        ys.append(y); us.append(v)
    return ys, us
def nilai(ys, dt=0.02, akhir=1.0):
    t = next((i for i in range(len(ys) - 1, -1, -1) if abs(ys[i] - akhir) > 0.02), 0) * dt
    return f"kebablasan {max(0, max(ys) - akhir):4.0%}, tenang {('%.1f s' % t) if t < len(ys) * dt - 1 else 'TIDAK':>6}, akhir {ys[-1]:.3f}"

print("1) Peran masing-masing")
for nama, k in (("P  (Kp 3)", (3, 0, 0)), ("PI (Kp 3, Ki 2)", (3, 2, 0)), ("PID (3, 2, 1)", (3, 2, 1))):
    print(f"   {nama:<17} {nilai(jalan(*k)[0])}")

print("\n2) Ziegler-Nichols: cari Ku dan Tu dari percobaan")
def rasio(kp):
    y = jalan(kp, 0, 0)[0]
    return (max(y[-400:]) - min(y[-400:])) / max(max(y[600:1000]) - min(y[600:1000]), 1e-9)
lo, hi = 1, 40
for _ in range(25):
    m = (lo + hi) / 2
    lo, hi = (m, hi) if rasio(m) < 1 else (lo, m)
Ku = lo
y = jalan(Ku, 0, 0)[0]; rt = sum(y[1000:]) / len(y[1000:])
naik = [i for i in range(1000, len(y) - 1) if y[i] < rt <= y[i + 1]]
Tu = (naik[-1] - naik[0]) / (len(naik) - 1) * 0.02
print(f"   Ku = {Ku:.1f}, Tu = {Tu:.2f} s")
zn = (0.6 * Ku, 0.6 * Ku / (Tu / 2), 0.6 * Ku * Tu / 8)
halus = (zn[0] * 0.5, zn[1] * 0.28, zn[2])
for nama, k in (("tabel Z-N", zn), ("sesudah dihaluskan", halus)):
    print(f"   {nama:<19} Kp {k[0]:.1f} Ki {k[1]:.1f} Kd {k[2]:.1f}: {nilai(jalan(*k)[0])}")

print("\n3) Aktuator mentok di 1,3 (target 1): windup")
for nama, a in (("tanpa anti-windup", False), ("dengan anti-windup", True)):
    print(f"   {nama:<19} {nilai(jalan(*halus, bawah=0, atas=1.3, anti=a)[0])}")

print("\n4) Target berubah mendadak: lonjakan keluaran pertama")
for nama, t in (("turunan dari galat", "e"), ("turunan dari ukuran", "y")):
    print(f"   {nama:<20} {max(jalan(*halus, turunan=t)[1][:5]):6.1f}")

print("\n5) Gangguan -0,5 pada detik ke-20 (P menyisakan, I menghapus)")
g = lambda t: -0.5 if t > 20 else 0
for nama, k in (("P  (Kp 3)", (3, 0, 0)), ("PID halus", halus)):
    y = jalan(*k, ganggu=g)[0]
    print(f"   {nama:<10} turun {y[990] - min(y[1000:]):.2f}, akhirnya {y[-1] - y[990]:+.3f} dari semula")`
  },

  output: `1) Peran masing-masing
   P  (Kp 3)         kebablasan   0%, tenang  TIDAK, akhir 0.750
   PI (Kp 3, Ki 2)   kebablasan  35%, tenang  6.3 s, akhir 1.000
   PID (3, 2, 1)     kebablasan  12%, tenang  4.5 s, akhir 1.000

2) Ziegler-Nichols: cari Ku dan Tu dari percobaan
   Ku = 12.2, Tu = 1.54 s
   tabel Z-N           Kp 7.3 Ki 9.5 Kd 1.4: kebablasan  59%, tenang  4.1 s, akhir 1.000
   sesudah dihaluskan  Kp 3.7 Ki 2.7 Kd 1.4: kebablasan  14%, tenang  4.5 s, akhir 1.000

3) Aktuator mentok di 1,3 (target 1): windup
   tanpa anti-windup   kebablasan  27%, tenang  7.6 s, akhir 1.000
   dengan anti-windup  kebablasan   1%, tenang  2.9 s, akhir 1.000

4) Target berubah mendadak: lonjakan keluaran pertama
   turunan dari galat     31.8
   turunan dari ukuran     3.8

5) Gangguan -0,5 pada detik ke-20 (P menyisakan, I menghapus)
   P  (Kp 3)  turun 0.16, akhirnya -0.125 dari semula
   PID halus  turun 0.10, akhirnya +0.000 dari semula`,

  proyek: [
    {
      nama: 'Lampu lalu lintas fuzzy (tugas Logika Fuzzy)',
      isi: `Di tugas fuzzy, lama lampu hijau dihitung dari jumlah kendaraan: **0 sampai 70 kendaraan** menjadi **10 sampai 70 detik**. Kalau dilihat dengan kacamata PID, itu pengendali **P** dengan kurva yang melengkung. Ia hanya melihat keadaan sekarang.

Apa akibatnya? Bayangkan satu arah yang setiap putaran selalu menyisakan 8 kendaraan. Pengatur P akan memberi lama yang sama terus, dan 8 kendaraan itu selalu tersisa. Itu galat akhir.

Bagian I akan berkata: "sudah lima putaran arah ini tersisa, tambah sedikit". Bagian D akan berkata: "antreannya sedang bertambah cepat, bersiaplah". Keduanya bisa ditambahkan ke sistem fuzzy sebagai masukan baru. Jadi pertanyaannya bukan fuzzy **atau** PID, melainkan informasi apa yang belum dilihat pengaturnya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menaikkan Kd untuk mengatasi getaran.', kenapa: 'Kalau getarannya dari derau sensor, Kd memperparah.', benar: 'Saring dulu, atau kecilkan Kd.' },
    { salah: 'Tidak membatasi integral.', kenapa: 'Setelah mentok lama, sistemnya kebablasan jauh dan butuh waktu sangat lama untuk kembali.', benar: 'Anti-windup, selalu.' },
    { salah: 'Memanggil PID dengan jeda yang berubah-ubah tanpa mengukur dt.', kenapa: 'Ki dan Kd ikut berubah, dan setelannya tidak berlaku lagi.', benar: 'Pakai timer, atau ukur dt setiap putaran.' },
    { salah: 'Mengandalkan PID untuk keselamatan.', kenapa: 'Kalau sensornya putus, PID memanaskan sekuat tenaga.', benar: 'Batas suhu terpisah, idealnya perangkat keras.' }
  ],

  analogi: `Bayangkan **tiga penasihat di dapur yang menjaga suhu minyak**.

**P** melihat termometer: "Kurang 20 derajat, besarkan apinya." **I** memegang buku catatan: "Sudah 5 menit kita selalu kurang 3 derajat, tambah sedikit lagi." **D** melihat jarumnya bergerak: "Naiknya cepat sekali, kecilkan sekarang sebelum gosong."

Kalau kompornya kehabisan gas, si pencatat (**I**) terus menulis "kurang, kurang, kurang". Begitu gasnya diisi, ia menuntut api sebesar-besarnya karena utangnya menumpuk. Itulah **windup**. Suruh ia berhenti mencatat selama gasnya habis.`,

  latihan: [
    'Kp = 4, Ki = 0,5, Kd = 2, dt = 0,1 s. Galat berturut-turut: 10, 8, 5. Hitung keluaran di langkah ketiga (integral dimulai dari nol dan menjumlah ketiganya).',
    'Plant dengan penguatan akhir 2 dikendalikan P dengan Kp = 4. Berapa hasil akhirnya untuk target 50? Berapa Kp untuk galat di bawah 2%?',
    'Percobaan memberi Ku = 12 dan Tu = 0,8 s. Hitung Kp, Ki, dan Kd menurut Ziegler–Nichols.',
    'Buat program yang menyetel PI otomatis dengan mencoba banyak pasangan dan menilai jumlah galat mutlak dikali waktu (ITAE).',
    'Pemanas printer 3D melaju terus sampai 300°C karena termistornya lepas. Rancang tiga lapis pengamannya.'
  ],
  kunci: [
    {
      petunjuk: 'P dari galat terakhir, I dari jumlahnya, D dari selisih dua terakhir.',
      jawab: `- P = 4 × 5 = 20
- I = 0,5 × (10 + 8 + 5) × 0,1 = 1,15
- D = 2 × (5 − 8)/0,1 = −60

u = **−38,85**

Bagian D mengalahkan segalanya dan menyuruh mengerem keras, padahal masih kurang 5. Itu tanda Kd terlalu besar untuk dt sependek ini, atau pengukurannya perlu disaring.`
    },
    {
      petunjuk: 'Penguatan loop L = Kp × 2.',
      jawab: `L = 8 → hasil = 50 × 8/9 = **44,4**. Galatnya 11%.

Untuk 2%: 1/(1 + L) < 0,02 → L > 49 → **Kp > 24,5**. Kemungkinan besar sistemnya sudah bergoyang sebelum itu. Tambahkan bagian I.`
    },
    {
      petunjuk: 'Pakai baris PID dari tabel.',
      jawab: `Kp = 0,6 × 12 = **7,2**

Ti = 0,4 → Ki = 7,2/0,4 = **18**

Td = 0,1 → Kd = 7,2 × 0,1 = **0,72**

Perkirakan kebablasan yang besar. Mulailah menghaluskan dengan membagi dua Kp dan Ki.`
    },
    {
      petunjuk: 'Simulasikan setiap pasangan, beri nilai, dan simpan yang terbaik.',
      bahasa: 'python',
      kode: `def itae(kp, ki, dt=0.02, lama=20):
    a = b = I = J = 0.0
    puncak = 0
    for k in range(int(lama / dt)):
        e = 1 - b
        u = kp * e + I
        v = min(3, max(0, u))
        if u == v: I += ki * e * dt
        a += (v - a) * dt                       # plant 1/((s+1)(0,4s+1))
        b += (a - b) / 0.4 * dt
        J += k * dt * abs(e) * dt
        puncak = max(puncak, b)
    return J, puncak - 1
hasil = [(itae(p / 4, i / 4), p / 4, i / 4) for p in range(1, 33) for i in range(1, 25)]
(j, o), kp, ki = min(hasil)
print(f"terbaik ITAE          : Kp {kp}, Ki {ki}, nilai {j:.3f}, kebablasan {o:.1%}")
aman = [h for h in hasil if h[0][1] < 0.02]
(j, o), kp, ki = min(aman)
print(f"dengan kebablasan < 2%: Kp {kp}, Ki {ki}, nilai {j:.3f}, kebablasan {o:.1%}")
print(f"{len(hasil)} pasangan dicoba, {len(aman)} memenuhi syarat kebablasan")`,
      keluaran: `terbaik ITAE          : Kp 5.25, Ki 6.0, nilai 0.356, kebablasan 7.8%
dengan kebablasan < 2%: Kp 1.5, Ki 1.25, nilai 0.510, kebablasan 1.1%
768 pasangan dicoba, 155 memenuhi syarat kebablasan`,
      catatan: `ITAE mengalikan galat dengan waktu, jadi galat yang bertahan lama dihukum berat, sedangkan galat di awal (yang tidak bisa dihindari) hampir gratis.

Mengubah ukurannya mengubah pemenangnya. Karena itu "setelan terbaik" selalu perlu disertai "menurut ukuran apa".`
    },
    {
      petunjuk: 'Kegagalan sensor membuat PID yakin suhunya rendah. Siapa yang masih waras?',
      jawab: `1. **Di program**: termistor lepas terbaca sangat dingin (misalnya −20°C). Di luar rentang masuk akal → matikan pemanas dan berhenti
2. **Logika kewajaran**: pemanas menyala penuh 20 detik tetapi suhunya tidak naik 2 derajat → ada yang salah, matikan. Lapisan ini menangkap termistor yang lepas tetapi masih terbaca suhu ruangan
3. **Perangkat keras**: sekring suhu di blok pemanas yang putus di 250°C, tanpa program sama sekali. Ditambah pengawas (watchdog) kalau programnya macet

Lapis ketiga yang paling penting, karena tetap bekerja walaupun mikrokontrolernya rusak dan transistornya macet menyala.`
    }
  ]
});

TOPICS.push({
  id: 'kendali-digital',
  judul: 'Kendali Digital: Cuplik, Tahan & Bidang z',
  kategori: 'kendali',
  tag: ['kendali digital', 'waktu cuplik', 'zero order hold', 'bidang z', 'diskritisasi', 'Tustin', 'aliasing', 'jitter'],
  ringkas: 'Komputer hanya melihat dunia lewat kedipan. Di antara dua kedipan ia buta, dan perintahnya tetap berlaku.',

  fungsi: `**Memindahkan pengendali dari kertas ke mikrokontroler tanpa membuatnya bergoyang.**

Terpakai di:

- **Semua pengendali modern**: drone, motor, pemanas
- **Memilih kecepatan mikrokontroler** dan sensornya
- **Menerjemahkan** rumus s menjadi beberapa baris C
- **Memeriksa** apakah sistem operasi yang dipakai cukup tepat waktu`,

  feynman: {
    inti: `Bayangkan menyetir dengan **mata tertutup yang dibuka sebentar setiap dua detik**. Di jalan lurus, aman. Di tikungan, kamu keluar jalur di antara dua kedipan.

Komputer bekerja seperti itu. Pada setiap kedipan ia membaca sensor, menghitung, lalu memberi perintah. Perintahnya **ditahan** sampai kedipan berikutnya.

Makin jarang kedipannya, makin basi informasinya. Rata-rata perintah itu setengah kedipan terlambat, ditambah waktu menghitungnya. Keterlambatan itulah yang memakan margin kestabilan.

Aturan praktisnya: berkediplah **10 sampai 30 kali** lebih cepat daripada gerak tercepat yang ingin dikendalikan. Lebih cepat dari itu hampir tidak menambah apa-apa, malah menimbulkan masalah pembulatan.`,
    istilah: [
      { awam: 'jarak antar-kedipan', teknis: 'waktu cuplik (Ts)' },
      { awam: 'perintah ditahan sampai kedipan berikutnya', teknis: 'zero order hold (ZOH)' },
      { awam: 'mundur satu kedipan', teknis: 'z⁻¹' },
      { awam: 'menerjemahkan rumus kontinu ke langkah', teknis: 'diskritisasi' },
      { awam: 'jarak kedipan yang tidak rata', teknis: 'jitter' }
    ],
    uji: [
      'Kenapa sistem yang stabil di kertas bisa bergoyang saat dijalankan komputer lambat?',
      'Kenapa lingkaran, bukan garis, yang menjadi batas kestabilan di bidang z?',
      'Kenapa waktu cuplik yang terlalu pendek juga buruk?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih waktu cuplik, menerjemahkan pengendali menjadi persamaan selisih, dan mengukur ketepatan waktunya di alat.',
    alat: ['Python', 'Mikrokontroler dengan timer', 'Osiloskop atau penganalisis logika'],
    langkah: [
      { judul: 'Tentukan bandwidth yang diinginkan', isi: 'Misalnya 2 Hz untuk pemanas kecil atau 50 Hz untuk drone.' },
      { judul: 'Pilih Ts', isi: '1/(20 × bandwidth) sebagai titik awal.' },
      { judul: 'Terjemahkan', isi: 'Ganti s dengan rumus Tustin, lalu susun menjadi u[k] = ...' },
      { judul: 'Jalankan dari timer', isi: 'Baca sensor di **awal** interupsi, keluarkan perintah secepatnya.' },
      { judul: 'Ukur di alatnya', isi: 'Balikkan satu pin di awal dan di akhir perhitungan. Lihat lama dan jitternya.' }
    ],
    cek: [
      'Perhitungan selesai dalam 50% waktu cuplik pada kasus terburuk',
      'Penyaring anti-aliasing dipasang sebelum ADC',
      'Koefisiennya dihitung ulang kalau Ts berubah'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: kompensator lead menjadi tiga perkalian',

  konsep: `
**Dari s ke z**: \`z = e^(s·Ts)\`

| Di bidang s | Di bidang z |
|---|---|
| setengah kiri | **di dalam lingkaran satuan** |
| sumbu tegak | tepat di lingkaran |
| setengah kanan | di luar |
| makin ke kiri (cepat) | makin dekat ke 0 |

**Tiga cara menerjemahkan**

| Cara | Ganti s dengan | Catatan |
|---|---|---|
| Euler maju | (z − 1)/Ts | mudah, bisa menjadi tidak stabil |
| Euler mundur | (z − 1)/(Ts·z) | selalu aman, sedikit meredam |
| Tustin | (2/Ts)·(z − 1)/(z + 1) | paling sering dipakai |

**Plant dengan ZOH**: untuk K/(τs + 1), hasilnya tepat:

\`y[k+1] = a·y[k] + K(1 − a)·u[k]\`, dengan \`a = e^(−Ts/τ)\`

**Memilih Ts**

- 20–40 kali bandwidth loop tertutup: hampir seperti kontinu
- Di bawah 6 kali: buruk
- Keterlambatan total ≈ Ts/2 (ZOH) + waktu hitung. Kalau perintahnya baru keluar di kedipan berikutnya: 1,5·Ts

**Terlalu cepat juga buruk**

Selisih dua bacaan menjadi lebih kecil daripada satu langkah ADC, sehingga bagian D hanya melihat 0 atau lonjakan. Pada angka 16 bit, \`Ki × e × Ts\` bisa membulat menjadi nol dan bagian I berhenti bekerja.

**Jitter**: kedipan yang tidak rata muncul sebagai derau di bagian **turunan**, karena jaraknya dianggap tetap padahal tidak. Bagian P dan I hampir tidak terganggu. Usahakan di bawah 10% Ts, atau ukur dt-nya. Interupsi timer: mikrodetik. Linux biasa: milidetik, kadang puluhan.

**Anti-aliasing**: getaran di atas setengah laju cuplik menyamar menjadi gerakan pelan, dan pengendali akan melawannya padahal tidak ada. Hanya penyaring **analog** sebelum ADC yang bisa mencegahnya.
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: String.raw`/* C(s) = K (T1 s + 1) / (T2 s + 1), diterjemahkan dengan Tustin, Ts = 0.01 */
#define TS 0.01f
static const float A = 2 * 0.09f / TS;                    /* T2 */
static const float B = 2 * 0.90f / TS;                    /* T1 */
static float e1, u1;

float lead(float e) {
    float u = (2.0f * ((B + 1) * e + (1 - B) * e1) - (1 - A) * u1) / (A + 1);
    e1 = e;                                               /* ingat untuk kedipan berikutnya */
    u1 = u;
    return u;
}`,
      penjelasan: `
Dari mana asalnya? Ganti \`s\` dengan \`(2/Ts)(z − 1)/(z + 1)\`, kalikan silang, lalu baca \`z⁻¹\` sebagai "nilai pada kedipan sebelumnya". Hanya aljabar.

Fungsi alih orde satu butuh ingatan satu galat dan satu keluaran. Orde dua butuh dua-dua. Itulah seluruh memorinya: delapan byte.

\`A\` dan \`B\` dihitung saat kompilasi, karena keduanya bergantung pada \`TS\`. Kalau ada yang mengubah kecepatan timer tanpa mengubah \`TS\`, pengendalinya menjadi pengendali lain. Tautkan keduanya ke satu angka yang sama.
`
    }
  ],

  kode: {
    python: String.raw`# Pengaruh waktu cuplik, tiga cara diskritisasi, terlalu cepat, dan jitter
import cmath
import math
import random

def loop(Ts, Kp=4, Ki=4, lama=10, jitter=0.0, hitung=0.0, benih=1):
    random.seed(benih)
    dt = 0.0005
    a = b = I = u = 0.0; antre = []; nanti = 0.0
    puncak = 0; ys = []
    for k in range(int(lama / dt)):
        t = k * dt
        if t >= nanti:
            e = 1 - b
            I += Ki * e * Ts
            antre.append((t + hitung, Kp * e + I))
            nanti += Ts * (1 + random.uniform(-jitter, jitter))
        while antre and antre[0][0] <= t: u = antre.pop(0)[1]
        a += (u - a) * dt; b += (a - b) / 0.3 * dt
        ys.append(b); puncak = max(puncak, abs(b))
        if puncak > 1e4: return "MELEDAK"
    e = [abs(1 - y) for y in ys]
    t = next((i for i in range(len(e) - 1, -1, -1) if e[i] > 0.02), 0) * dt
    return f"kebablasan {max(0, max(ys) - 1):4.0%}, tenang {t:.1f} s" if t < lama - 0.5 else f"terus bergoyang (puncak {max(ys):.1f})"

print("1) PI yang sama, waktu cuplik berbeda")
for Ts in (0.001, 0.02, 0.1, 0.3, 0.6):
    print(f"   Ts {Ts * 1000:>4.0f} ms: {loop(Ts)}")
print("   Ts  100 ms, perintah keluar satu kedipan kemudian:", loop(0.1, hitung=0.0999))

print("\n2) Kutub s = -8 dan pasangan -2+6j di bidang z")
for Ts in (0.01, 0.1, 0.3):
    z = [cmath.exp(s * Ts) for s in (-8, complex(-2, 6))]
    m = [1 + s * Ts for s in (-8, complex(-2, 6))]
    print(f"   Ts {Ts}: tepat |z| = {abs(z[0]):.2f}, {abs(z[1]):.2f}   Euler maju |z| = {abs(m[0]):.2f}, {abs(m[1]):.2f} {'<- keluar lingkaran' if max(map(abs, m)) > 1 else ''}")

print("\n3) Penyaring 1/(0,05s+1) pada 10 rad/s, Ts = 20 ms")
w, tau, Ts = 10, 0.05, 0.02
z = cmath.exp(1j * w * Ts)
for nama, s in (("kontinu", 1j * w), ("Euler maju", (z - 1) / Ts), ("Euler mundur", (z - 1) / (Ts * z)), ("Tustin", 2 / Ts * (z - 1) / (z + 1))):
    H = 1 / (tau * s + 1)
    print(f"   {nama:<13} besar {abs(H):.3f}, fasa {math.degrees(cmath.phase(H)):6.1f}")

print("\n4) Terlalu cepat: turunan dari ADC 12 bit (gerak 1 satuan per detik, rentang 10)")
for Ts in (0.0001, 0.001, 0.01, 0.05):
    q = 10 / 4096
    y = [round(k * Ts / q) * q for k in range(200)]
    d = [(q2 - q1) / Ts for q1, q2 in zip(y, y[1:])]
    print(f"   Ts {Ts * 1000:>5} ms: laju terbaca antara {min(d):6.2f} dan {max(d):6.2f}")

print("\n5) Jitter: laju dihitung dengan menganggap Ts selalu 10 ms (gerak 1 satuan per detik)")
for j in (0, 0.1, 0.5):
    random.seed(1)
    langkah = [0.01 * (1 + random.uniform(-j, j)) for _ in range(300)]
    d = [x / 0.01 for x in langkah]                          # dt yang dipakai salah
    print(f"   jitter {j:>4.0%}: laju terbaca {min(d):.2f} sampai {max(d):.2f}   (kalau dt diukur: selalu 1.00)")
print("   PI tanpa turunan, jitter 80%:", loop(0.1, jitter=0.8), "<- hampir tidak terasa")`
  },

  output: `1) PI yang sama, waktu cuplik berbeda
   Ts    1 ms: kebablasan  20%, tenang 2.3 s
   Ts   20 ms: kebablasan  22%, tenang 2.3 s
   Ts  100 ms: kebablasan  29%, tenang 2.9 s
   Ts  300 ms: kebablasan  55%, tenang 5.6 s
   Ts  600 ms: terus bergoyang (puncak 2.0)
   Ts  100 ms, perintah keluar satu kedipan kemudian: kebablasan  57%, tenang 6.6 s

2) Kutub s = -8 dan pasangan -2+6j di bidang z
   Ts 0.01: tepat |z| = 0.92, 0.98   Euler maju |z| = 0.92, 0.98 
   Ts 0.1: tepat |z| = 0.45, 0.82   Euler maju |z| = 0.20, 1.00 
   Ts 0.3: tepat |z| = 0.09, 0.55   Euler maju |z| = 1.40, 1.84 <- keluar lingkaran

3) Penyaring 1/(0,05s+1) pada 10 rad/s, Ts = 20 ms
   kontinu       besar 0.894, fasa  -26.6
   Euler maju    besar 0.933, fasa  -27.6
   Euler mundur  besar 0.861, fasa  -25.3
   Tustin        besar 0.894, fasa  -26.6

4) Terlalu cepat: turunan dari ADC 12 bit (gerak 1 satuan per detik, rentang 10)
   Ts   0.1 ms: laju terbaca antara   0.00 dan  24.41
   Ts   1.0 ms: laju terbaca antara   0.00 dan   2.44
   Ts  10.0 ms: laju terbaca antara   0.98 dan   1.22
   Ts  50.0 ms: laju terbaca antara   0.98 dan   1.03

5) Jitter: laju dihitung dengan menganggap Ts selalu 10 ms (gerak 1 satuan per detik)
   jitter   0%: laju terbaca 1.00 sampai 1.00   (kalau dt diukur: selalu 1.00)
   jitter  10%: laju terbaca 0.90 sampai 1.10   (kalau dt diukur: selalu 1.00)
   jitter  50%: laju terbaca 0.50 sampai 1.49   (kalau dt diukur: selalu 1.00)
   PI tanpa turunan, jitter 80%: kebablasan  29%, tenang 2.9 s <- hampir tidak terasa`,

  proyek: [
    {
      nama: 'Game ular Java Swing (tugas Pemrograman Berorientasi Objek)',
      isi: `Game ular di tugas PBO-ku bergerak satu langkah setiap **200 milidetik**. Kalau dua tombol ditekan dalam satu langkah, ularnya bisa berbalik ke badannya sendiri. Dulu kuanggap itu hanya bug logika.

Dalam bahasa topik ini, game itu sistem digital dengan **waktu cuplik 200 ms**. Di antara dua kedipan, tombol boleh berubah berkali-kali, tetapi yang terlihat hanya yang terakhir. Pemeriksaan "tidak boleh berbalik" membandingkan dengan arah yang **diinginkan**, padahal seharusnya dengan arah yang **terakhir benar-benar dijalankan**.

Itu kesalahan yang sama dengan pengendali yang memakai perintahnya sendiri sebagai pengganti hasil ukur. Aturannya: di setiap kedipan, ambil masukan **sekali**, lalu bandingkan dengan keadaan nyata pada kedipan sebelumnya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memilih Ts sesudah menyetel PID.', kenapa: 'Ki dan Kd yang sama memberi perilaku berbeda.', benar: 'Tentukan Ts dulu.' },
    { salah: 'Menjalankan kendali di loop utama bersama tampilan dan Wi-Fi.', kenapa: 'Jaraknya berubah-ubah, dan sesekali terlambat ratusan milidetik.', benar: 'Pakai interupsi timer atau tugas berprioritas tertinggi.' },
    { salah: 'Menyaring aliasing dengan perangkat lunak.', kenapa: 'Setelah dicuplik, penyamarnya tidak bisa dibedakan lagi.', benar: 'Penyaring RC sebelum ADC.' },
    { salah: 'Mengira makin cepat selalu makin baik.', kenapa: 'Turunannya menjadi derau pembulatan.', benar: '20–40 kali bandwidth sudah cukup.' }
  ],

  analogi: `Bayangkan **pelatih yang memberi arahan pelari lewat pesan singkat**.

Pesan dikirim setiap 10 detik. Pelarinya menuruti pesan terakhir sampai pesan berikutnya datang (**ZOH**). Kalau lintasannya lurus, tidak masalah. Kalau berkelok setiap 5 detik, pesannya selalu sudah basi.

Kalau pesannya dikirim setiap setengah detik, isinya menjadi "kiri 1 cm, kanan 1 cm", dan pelarinya kebingungan oleh hal yang tidak berarti.`,

  latihan: [
    'Loop tertutup dengan bandwidth 5 Hz. Pilih Ts dan hitung keterlambatan totalnya kalau perintahnya keluar satu kedipan kemudian.',
    'Kutub kontinu −3 ± 4j dengan Ts = 0,1 s. Di mana letaknya di bidang z, dan apakah stabil?',
    'Terjemahkan C(s) = 2/(0,1s + 1) dengan Euler mundur untuk Ts = 0,02 s menjadi persamaan selisih.',
    'Tulis fungsi yang menerjemahkan fungsi alih orde dua apa pun dengan Tustin, lalu bandingkan respons tangganya dengan yang kontinu.',
    'Tugas kendali 1 kHz berjalan di Raspberry Pi dengan Linux biasa, dan kadang terlambat 8 ms. Apa pilihanmu?'
  ],
  kunci: [
    {
      petunjuk: 'Dua puluh kali bandwidth, lalu 1,5 kali Ts.',
      jawab: `Laju cuplik 20 × 5 = 100 Hz → **Ts = 10 ms**

Keterlambatan: 1,5 × 10 = **15 ms**

Margin fasa yang hilang pada 5 Hz (31,4 rad/s): 57,3 × 31,4 × 0,015 = 27°. Masih besar. Kalau marginnya tipis, pilih 40 kali atau keluarkan perintah segera setelah dihitung.`
    },
    {
      petunjuk: 'z = e^(s·Ts). Besarnya hanya bergantung pada bagian nyata.',
      jawab: `|z| = e^(−0,3) = **0,741**, sudut 0,4 rad = 22,9°

z = 0,741·(cos 22,9° ± j·sin 22,9°) = **0,682 ± 0,288j**

Di dalam lingkaran satuan: stabil. Bagian nyata menjadi jarak ke pusat, dan bagian khayal menjadi sudut.`
    },
    {
      petunjuk: 'Ganti s dengan (1 − z⁻¹)/Ts.',
      jawab: `u·(0,1·(1 − z⁻¹)/0,02 + 1) = 2e

u·(5(1 − z⁻¹) + 1) = 2e → 6u[k] − 5u[k−1] = 2e[k]

**u[k] = (5·u[k−1] + 2·e[k]) / 6**

Periksa hasil akhirnya: kalau u tetap, 6u − 5u = 2e → u = 2e. Sama dengan penguatan aslinya, 2.`
    },
    {
      petunjuk: 'Untuk setiap pangkat s, kalikan dengan (z − 1) dan (z + 1) yang sesuai, lalu kumpulkan.',
      bahasa: 'python',
      kode: `import math
def kali(a, b):
    h = [0.0] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        for j, y in enumerate(b): h[i + j] += x * y
    return h
def tustin(num, den, Ts):
    n = len(den) - 1
    num = [0.0] * (n + 1 - len(num)) + num
    def ubah(p):
        h = [0.0] * (n + 1)
        for i, c in enumerate(p):
            k = n - i                                      # pangkat s
            q = [c * (2 / Ts) ** k]
            for _ in range(k): q = kali(q, [1, -1])
            for _ in range(n - k): q = kali(q, [1, 1])
            h = [x + y for x, y in zip(h, q)]
        return h
    b, a = ubah(num), ubah(den)
    return [x / a[0] for x in b], [x / a[0] for x in a]

z, w = 0.4, 5.0
b, a = tustin([w * w], [1, 2 * z * w, w * w], 0.05)
print("b =", [round(x, 4) for x in b], " a =", [round(x, 4) for x in a])
y, u = [0.0, 0.0], [0.0, 0.0]
for k in range(60):
    u.append(1.0)
    y.append(sum(b[i] * u[-1 - i] for i in range(3)) - sum(a[i] * y[-i] for i in range(1, 3)))
wd = w * math.sqrt(1 - z * z)
for k in (5, 12, 20, 50):
    t = k * 0.05
    tepat = 1 - math.exp(-z * w * t) * (math.cos(wd * t) + z * w / wd * math.sin(wd * t))
    print(f"t = {t:.2f}: digital {y[k + 2]:.3f}, kontinu {tepat:.3f}")`,
      keluaran: `b = [0.014, 0.028, 0.014]  a = [1.0, -1.7647, 0.8207]
t = 0.25: digital 0.580, kontinu 0.509
t = 0.60: digital 1.241, kontinu 1.228
t = 1.00: digital 1.061, kontinu 1.076
t = 2.50: digital 0.999, kontinu 1.000`,
      catatan: 'Selisih kecilnya wajar: Tustin menganggap masukannya naik miring di antara dua kedipan, sehingga keluarannya sedikit lebih maju di awal. Hasil akhirnya tetap sama persis.'
    },
    {
      petunjuk: 'Delapan kedipan hilang berturut-turut. Berbahayakah itu, dan siapa yang bisa menggantikan?',
      jawab: `Untuk motor atau drone, 8 ms tanpa kendali bisa berarti jatuh. Pilihan, dari yang terbaik:

1. **Pindahkan** loop 1 kHz ke mikrokontroler murah. Raspberry Pi hanya mengirim target 50 kali per detik. Ini susunan yang dipakai hampir semua drone dan robot
2. **Linux dengan PREEMPT_RT**, prioritas waktu nyata, dan satu inti yang dikhususkan. Jitternya turun menjadi puluhan sampai ratusan mikrodetik
3. **Turunkan kebutuhannya**: apakah benar perlu 1 kHz? Kalau plant-nya lambat, 50 Hz cukup

Apa pun pilihannya, tambahkan **watchdog**: kalau tidak ada perintah baru selama 5 ms, motornya menuju keadaan aman sendiri.`
    }
  ]
});

TOPICS.push({
  id: 'kendali-ruang',
  judul: 'Ruang Keadaan, Penempatan Kutub & Pengamat',
  kategori: 'kendali',
  tag: ['ruang keadaan', 'state space', 'controllability', 'observability', 'penempatan kutub', 'Ackermann', 'LQR', 'observer'],
  ringkas: 'Alih-alih melihat satu keluaran, lihat semua yang terjadi di dalam. Dengan begitu kutubnya bisa kamu letakkan di mana pun.',

  fungsi: `**Mengendalikan sistem dengan banyak bagian yang saling memengaruhi.**

Terpakai di:

- **Robot berdiri dan drone**: kemiringan, kecepatan, dan posisi sekaligus
- **Satelit dan roket**
- **Filter Kalman**: memakai model yang sama
- **Kendali prediktif** di kendaraan dan pabrik`,

  feynman: {
    inti: `PID melihat satu angka: galatnya. Tetapi robot berdiri punya **empat** hal penting sekaligus: miringnya, laju miringnya, posisinya, dan kecepatannya. Mengurus satu saja membuat yang lain berantakan.

**Keadaan** (state) adalah daftar angka yang, kalau kamu tahu nilainya sekarang, cukup untuk meramal masa depan. Untuk bola yang dilempar: posisi dan kecepatan. Warnanya tidak perlu.

Setelah keadaannya terdaftar, aturan mainnya menjadi satu kalimat: keadaan berikutnya = **A** × keadaan sekarang + **B** × perintah.

Lalu pengendalinya sederhana sekali: perintah = −(K × keadaan). Setiap keadaan diberi bobot. Kalau semua keadaan bisa diukur dan bisa dipengaruhi, kamu bebas menentukan **secepat apa dan setenang apa** sistemnya.

Kalau ada yang tidak bisa diukur? **Tebak** dengan model yang berjalan di komputer, lalu perbaiki tebakannya dengan yang terukur. Itulah pengamat.`,
    istilah: [
      { awam: 'angka yang cukup untuk meramal', teknis: 'keadaan (state)' },
      { awam: 'semua keadaan bisa digerakkan', teknis: 'terkendali (controllable)' },
      { awam: 'semua keadaan bisa ditebak dari ukuran', teknis: 'teramati (observable)' },
      { awam: 'memilih letak kutub sesuka hati', teknis: 'penempatan kutub' },
      { awam: 'tiruan di komputer yang menebak keadaan', teknis: 'pengamat (observer)' }
    ],
    uji: [
      'Kenapa posisi saja tidak cukup untuk meramal gerak bola?',
      'Apa arti fisik dari "tidak terkendali"?',
      'Kenapa pengamat harus lebih cepat daripada pengendalinya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis model ruang keadaan, memeriksa keterkendaliannya, dan menghitung penguatannya.',
    alat: ['Kertas', 'Python', 'Untuk sistem besar: NumPy atau python-control'],
    langkah: [
      { judul: 'Pilih keadaannya', isi: 'Satu untuk setiap penyimpan energi: massa yang bergerak, pegas, kapasitor, kumparan.' },
      { judul: 'Tulis persamaannya', isi: 'Satu baris untuk setiap keadaan: "lajunya = ...".' },
      { judul: 'Susun A, B, C', isi: 'Baris menjadi baris matriks.' },
      { judul: 'Periksa determinannya', isi: 'det[B AB …] tidak nol berarti terkendali.' },
      { judul: 'Pilih kutub dan hitung K', isi: 'Mulai dari yang tidak terlalu cepat, lalu lihat besar perintahnya.' }
    ],
    cek: [
      'Satuan setiap baris A dan B konsisten',
      'Perintah terbesar masih di dalam kemampuan aktuator',
      'Pengamat 3–5 kali lebih cepat dari pengendali'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: menempatkan kutub sistem dua keadaan',

  konsep: `
**Bentuk umum**

\`ẋ = A·x + B·u\` (bagaimana keadaan berubah)

\`y = C·x\` (apa yang terukur)

**Kutub sistem adalah nilai eigen A.** Semua yang dipelajari di Aljabar Linear kembali terpakai.

**Contoh**: massa m yang didorong, dengan gesekan b. Keadaan: posisi p dan kecepatan v.

| | p | v | u |
|---|---|---|---|
| ṗ = | 0 | 1 | 0 |
| v̇ = | 0 | −b/m | 1/m |

**Umpan balik keadaan**: \`u = −K·x\` → \`ẋ = (A − B·K)·x\`

Kutub barunya adalah nilai eigen (A − BK), dan K bisa dipilih supaya kutubnya di mana saja, **asalkan terkendali**.

**Syarat**

| | Matriks | Harus |
|---|---|---|
| Terkendali | [B, AB, A²B, …] | berpangkat penuh |
| Teramati | [C; CA; CA²; …] | berpangkat penuh |

Tidak terkendali berarti ada bagian yang tidak tersentuh perintahmu, seperti dua gerbong identik yang ingin dijauhkan dengan mendorong keduanya sama kuat.

**Pengamat (Luenberger)**: \`x̂˙ = A·x̂ + B·u + L·(y − C·x̂)\`

Bagian terakhir adalah koreksi: selisih antara yang terukur dan yang ditebak. L besar berarti lebih percaya sensor. Filter Kalman memilih L terbaik menurut besarnya derau.

**LQR**: daripada menebak letak kutub, tulis **harganya**: seberapa mahal penyimpangan, seberapa mahal tenaga. Komputer mencari K yang total harganya terkecil.

**Target dan galat tetap**: \`−Kx\` hanya membawa ke nol. Untuk target, tambahkan \`Kr·r\`, dan tambahkan integral galat sebagai keadaan baru supaya gangguan tetap terhapus.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def tempatkan(A, B, p1, p2):
    (a, b), (c, d) = A
    AB = (a * B[0] + b * B[1], c * B[0] + d * B[1])
    det = B[0] * AB[1] - AB[0] * B[1]                       # det [B  AB]
    if abs(det) < 1e-12:
        raise ValueError("tidak terkendali")
    s, h = -(p1 + p2), p1 * p2                              # s^2 + s*x + h yang diinginkan
    M = ((a*a + b*c + s*a + h, a*b + b*d + s*b), (c*a + d*c + s*c, c*b + d*d + s*d + h))
    return [(-B[1] * M[0][j] + B[0] * M[1][j]) / det for j in (0, 1)]        # Ackermann`,
      penjelasan: `
\`M\` adalah A² + s·A + h·I: polinom yang diinginkan, dievaluasi pada **matriks** A. Kalau A sudah punya kutub itu, hasilnya nol (teorema Cayley–Hamilton), dan K-nya nol: tidak perlu melakukan apa-apa.

\`det\` muncul sebagai pembagi. Kalau hampir nol, K-nya menjadi raksasa. Artinya secara fisik: aktuatormu **hampir** tidak bisa menyentuh salah satu keadaan, dan harus berteriak supaya terdengar.

Karena itu keterkendalian bukan hanya ya atau tidak. Determinan yang sangat kecil adalah peringatan untuk memindahkan aktuatornya.
`
    }
  ],

  kode: {
    python: String.raw`# Bandul terbalik: keterkendalian, penempatan kutub, pengamat, dan harga kecepatan
import math
def tempatkan(A, B, p1, p2):
    (a, b), (c, d) = A
    AB = (a * B[0] + b * B[1], c * B[0] + d * B[1])
    det = B[0] * AB[1] - AB[0] * B[1]
    if abs(det) < 1e-12: raise ValueError("tidak terkendali: det [B AB] = 0")
    s, h = -(p1 + p2), p1 * p2
    M = ((a*a + b*c + s*a + h, a*b + b*d + s*b), (c*a + d*c + s*c, c*b + d*d + s*d + h))
    K = [(-B[1] * M[0][j] + B[0] * M[1][j]) / det for j in (0, 1)]
    return [k.real if isinstance(k, complex) else k for k in K]
def eigen(A):
    t, d = A[0][0] + A[1][1], A[0][0] * A[1][1] - A[0][1] * A[1][0]
    r = (t * t / 4 - d) ** 0.5
    return t / 2 + r, t / 2 - r
def tampil(z): return ", ".join(f"{complex(x).real:.2f}" + (f"{complex(x).imag:+.2f}j" if abs(complex(x).imag) > 1e-9 else "") for x in z)

g, l = 9.81, 0.5
A, B = ((0.0, 1.0), (g / l, -0.2)), (0.0, 1.0)            # keadaan: sudut (rad), laju sudut
print("1) Bandul terbalik 0,5 m tanpa kendali: kutub", tampil(eigen(A)), "-> jatuh")
for p in ((-3, -4), (complex(-4, 3), complex(-4, -3)), (-15, -20)):
    K = tempatkan(A, B, *p)
    Ac = ((A[0][0] - B[0] * K[0], A[0][1] - B[0] * K[1]), (A[1][0] - B[1] * K[0], A[1][1] - B[1] * K[1]))
    print(f"   kutub diminta {tampil(p):<24} K = [{K[0]:6.1f}, {K[1]:5.1f}]  didapat {tampil(eigen(Ac))}")

print("\n2) Makin cepat makin mahal (mulai miring 5 derajat, bandul tidak dilinearkan)")
def simulasi(K, batas=60.0, th=math.radians(5), dt=0.001, lama=4):
    w = 0.0; terbesar = 0
    for k in range(int(lama / dt)):
        u = max(-batas, min(batas, -(K[0] * th + K[1] * w)))
        terbesar = max(terbesar, abs(u))
        w += (g / l * math.sin(th) - 0.2 * w + u) * dt
        th += w * dt
        if abs(th) > 1.5: return f"JATUH pada {k * dt:.2f} s"
    return f"tegak, perintah terbesar {terbesar:.1f} rad/s2"
for nama, p in (("tenang (-3, -4)", (-3, -4)), ("cepat (-15, -20)", (-15, -20))):
    print(f"   {nama:<17} {simulasi(tempatkan(A, B, *p))}")
print(f"   tenang, miring 25 derajat, motor hanya sanggup 6: {simulasi(tempatkan(A, B, -3, -4), 6, math.radians(25))}")

print("\n3) Hanya sudut yang diukur: laju sudutnya ditebak pengamat")
def dengan_pengamat(kutub, dt=0.001):
    s, h = -(kutub[0] + kutub[1]), kutub[0] * kutub[1]
    L = (s + A[1][1], h + A[1][0] + A[1][1] * (s + A[1][1]))
    K = tempatkan(A, B, -3, -4)
    th, w, eth, ew, puncak = math.radians(5), 0.3, 0.0, 0.0, 0
    for _ in range(4000):
        u = -(K[0] * eth + K[1] * ew)
        e = th - eth
        w += (g / l * math.sin(th) - 0.2 * w + u) * dt; th += w * dt
        eth, ew = eth + (ew + L[0] * e) * dt, ew + (g / l * eth - 0.2 * ew + u + L[1] * e) * dt
        puncak = max(puncak, abs(math.degrees(th)))
        if puncak > 80: return "JATUH"
    return f"tegak, miring terbesar {puncak:.1f} derajat"
for p in ((-4, -5), (-15, -20)):
    print(f"   kutub pengamat {p}: {dengan_pengamat(p)}")

print("\n4) Dua gerbong kembar didorong sama kuat: bisakah jaraknya diatur?")
try:
    tempatkan(((-1.0, 0.0), (0.0, -1.0)), (1.0, 1.0), -3, -4)
except ValueError as e:
    print("  ", e)`
  },

  output: `1) Bandul terbalik 0,5 m tanpa kendali: kutub 4.33, -4.53 -> jatuh
   kutub diminta -3.00, -4.00             K = [  31.6,   6.8]  didapat -3.00, -4.00
   kutub diminta -4.00+3.00j, -4.00-3.00j K = [  44.6,   7.8]  didapat -4.00+3.00j, -4.00-3.00j
   kutub diminta -15.00, -20.00           K = [ 319.6,  34.8]  didapat -15.00, -20.00

2) Makin cepat makin mahal (mulai miring 5 derajat, bandul tidak dilinearkan)
   tenang (-3, -4)   tegak, perintah terbesar 2.8 rad/s2
   cepat (-15, -20)  tegak, perintah terbesar 27.9 rad/s2
   tenang, miring 25 derajat, motor hanya sanggup 6: JATUH pada 0.72 s

3) Hanya sudut yang diukur: laju sudutnya ditebak pengamat
   kutub pengamat (-4, -5): tegak, miring terbesar 9.0 derajat
   kutub pengamat (-15, -20): tegak, miring terbesar 6.0 derajat

4) Dua gerbong kembar didorong sama kuat: bisakah jaraknya diatur?
   tidak terkendali: det [B AB] = 0`,

  proyek: [
    {
      nama: 'Paket makanan dengan invers matriks (tugas Aljabar Linear)',
      isi: `Di tugas Aljabar Linear, kelompokku mencari porsi nasi, ayam, dan alpukat supaya gizinya tepat **130, 80, dan 50**. Jawabannya diperoleh dengan invers matriks: **30, 2,5, dan 7,5** porsi.

Cara itu berhasil karena determinannya tidak nol. Artinya, dengan tiga bahan itu, target gizi **apa pun** bisa dicapai di atas kertas. Kalau dua bahannya punya perbandingan gizi yang sama, determinannya nol dan sebagian target mustahil.

Keterkendalian adalah pertanyaan yang persis sama: "dengan perintah yang kupunya, bisakah **setiap** keadaan dicapai?" Dan jawaban 30 porsi nasi mengingatkanku pada sisi lainnya. Bisa dicapai di atas kertas belum tentu masuk akal. Perhitungan K juga begitu: rumusnya selalu memberi angka, tetapi hanya kita yang tahu motornya sanggup atau tidak.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Meminta kutub yang sangat cepat karena rumusnya mengizinkan.', kenapa: 'Aktuatornya mentok, dan sistem yang tidak stabil jatuh.', benar: 'Periksa perintah terbesarnya di simulasi dengan batas.' },
    { salah: 'Pengamat yang lebih lambat daripada pengendali.', kenapa: 'Pengendali bertindak dari tebakan yang belum benar.', benar: '3–5 kali lebih cepat.' },
    { salah: 'Pengamat yang sangat cepat dengan sensor berderau.', kenapa: 'Deraunya ikut masuk ke tebakan.', benar: 'Cari tengahnya, atau pakai filter Kalman.' },
    { salah: 'Memakai model linear jauh dari titik kerjanya.', kenapa: 'Pada kemiringan 40 derajat, sin θ bukan lagi θ.', benar: 'Batasi daerah kerjanya, atau jadwalkan beberapa K.' }
  ],

  analogi: `Bayangkan **kapten kapal dengan empat jarum penunjuk**: arah, kecepatan, kemiringan, dan posisi.

Nakhoda baru hanya melihat arah, dan kapalnya oleng. Kapten lama melihat keempatnya **sekaligus** dan memutar kemudi berdasarkan campuran semuanya. Bobot campurannya adalah **K**.

Suatu malam jarum kecepatannya rusak. Kapten tidak panik. Ia menghitung di kepalanya dari posisi tadi dan posisi sekarang, lalu memperbaiki tebakannya setiap kali melihat mercusuar. Itulah **pengamat**.`,

  latihan: [
    'Tulis ruang keadaan rangkaian RLC seri. Apa dua keadaannya?',
    'A = [[0, 1], [−2, −3]]. Hitung kutubnya, lalu hitung K supaya kutubnya di −5 dan −6 dengan B = [0, 1].',
    'Periksa keteramatan: A = [[0, 1], [0, 0]]. Bandingkan mengukur posisi saja dengan mengukur kecepatan saja.',
    'Tulis program yang mencari K dengan meminimalkan harga ∫(q·θ² + r·u²) lewat pencarian, lalu tunjukkan pengaruh r.',
    'Kapan kamu memilih PID, dan kapan ruang keadaan? Beri dua contoh untuk masing-masing.'
  ],
  kunci: [
    {
      petunjuk: 'Cari dua tempat penyimpan energi.',
      jawab: `Kapasitor menyimpan tegangan **v**, dan kumparan menyimpan arus **i**.

- v̇ = i/C
- i̇ = (u − R·i − v)/L

A = [[0, 1/C], [−1/L, −R/L]] dan B = [0, 1/L]

Persis seperti massa, pegas, dan peredam: v berperan sebagai posisi, i sebagai kecepatan.`
    },
    {
      petunjuk: 'Untuk bentuk seperti ini, K tinggal menambah koefisien.',
      jawab: `Persamaan karakteristik: s² + 3s + 2 → kutub **−1 dan −2**

Yang diinginkan: (s + 5)(s + 6) = s² + 11s + 30

s² + (3 + k₂)s + (2 + k₁) → k₁ = 28 dan k₂ = 8. **K = [28, 8]**`
    },
    {
      petunjuk: 'Hitung det [C; CA] untuk masing-masing.',
      jawab: `**Posisi saja**: C = [1, 0], CA = [0, 1]. Determinannya 1 → **teramati**. Kecepatan bisa ditebak dari perubahan posisi.

**Kecepatan saja**: C = [0, 1], CA = [0, 0]. Determinannya 0 → **tidak teramati**. Posisi awalnya tidak akan pernah diketahui.

Inilah alasan robot yang hanya mengandalkan putaran roda perlahan-lahan tersesat, dan perlu sesekali melihat tanda yang posisinya sudah diketahui.`
    },
    {
      petunjuk: 'Simulasikan harga untuk setiap pasangan K, lalu ambil yang termurah.',
      bahasa: 'python',
      kode: `def harga(k1, k2, r, dt=0.005):
    th, w, J, U = 0.1, 0.0, 0.0, 0.0
    for _ in range(1200):
        u = -(k1 * th + k2 * w)
        J += (th * th + r * u * u) * dt
        U = max(U, abs(u))
        w += (19.62 * th - 0.2 * w + u) * dt
        th += w * dt
        if abs(th) > 5: return 1e9, U
    return J, U
for r in (0.0001, 0.01, 1):
    k1, k2, h = 45.0, 12.0, 8.0
    J, U = harga(k1, k2, r)
    while h > 0.02:
        lebih = [(harga(k1 + a * h, k2 + b * h, r), k1 + a * h, k2 + b * h) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, -1))]
        (J2, U2), a, b = min(lebih)
        if J2 < J: J, U, k1, k2 = J2, U2, a, b
        else: h /= 2
    print(f"harga tenaga {r:<6}: K = [{k1:6.1f}, {k2:5.1f}], perintah terbesar {U:5.1f}")`,
      keluaran: `harga tenaga 0.0001: K = [ 117.6,  14.8], perintah terbesar  11.8
harga tenaga 0.01  : K = [  41.2,   8.7], perintah terbesar   4.1
harga tenaga 1     : K = [  38.8,   8.5], perintah terbesar   3.9`,
      catatan: `Kalau tenaga murah, K besar dan sistemnya cepat. Kalau mahal, K mengecil sampai batas yang hanya cukup membuatnya tetap berdiri, sekitar dua kali 19,6.

Itulah gagasan LQR. Rumus aslinya (persamaan Riccati) memberi jawaban yang sama tanpa mencoba-coba.`
    },
    {
      petunjuk: 'Hitung banyaknya hal yang saling memengaruhi.',
      jawab: `**PID**, kalau satu masukan, satu keluaran, dan modelnya tidak diketahui pasti:

- Suhu pemanas
- Kecepatan satu motor

**Ruang keadaan**, kalau beberapa hal saling memengaruhi atau sistemnya tidak stabil:

- Robot berdiri: kemiringan dan posisi harus dijaga bersama dengan satu motor
- Drone: enam derajat kebebasan, empat motor

Dalam praktik keduanya sering bertumpuk. Ruang keadaan atau MPC menentukan targetnya, dan PID cepat di dalam menjaga setiap motornya.`
    }
  ]
});
