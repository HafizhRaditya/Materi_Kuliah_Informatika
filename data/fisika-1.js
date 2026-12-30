/* ============================================================
   fisika-1.js — materi Fisika 1
   (Teknik Komputer semester 2, praktikumnya digabung)

   Mata kuliah ini TIDAK ada di Informatika, jadi belum pernah
   kuambil. Pokok bahasannya mengikuti silabus Teknik Komputer
   Undip (2020) dan ITS (2023), dengan rujukan:

     - Halliday, Resnick & Walker, Fundamentals of Physics
     - Young & Freedman, University Physics
     - OpenStax, University Physics Volume 1 (gratis)

   Contohnya dipilih yang dekat dengan komputer: game, sensor,
   pendingin, dan diska. Semua angka dihitung dengan program, dan
   keluarannya hasil dijalankan. Tidak ada data percobaan
   laboratorium; percobaan di bagian praktik memakai ponsel.
   ============================================================ */

TOPICS.push({
  id: 'fisika1-gerak',
  judul: 'Besaran, Vektor & Gerak',
  kategori: 'fisika-1',
  tag: ['satuan SI', 'vektor', 'kecepatan', 'percepatan', 'gerak jatuh bebas', 'gerak parabola', 'angka penting', 'fisika game'],
  ringkas: 'Tiga angka cukup untuk meramal gerak: di mana, secepat apa, dan bagaimana kecepatannya berubah. Komputer meramalnya dengan melangkah sedikit demi sedikit.',

  fungsi: `**Meramal posisi benda di waktu mendatang dari keadaannya sekarang.**

Terpakai di:

- **Mesin game**: setiap bingkai memperbarui posisi dan kecepatan
- **Sensor gerak ponsel**: percepatan diolah menjadi langkah dan arah
- **Robot dan drone**: merencanakan lintasan dan jarak pengereman
- **Memeriksa hitungan apa pun**: satuan yang tidak cocok langsung menunjukkan rumus yang salah`,

  feynman: {
    inti: `Saat naik motor, ada tiga hal yang bisa kamu amati:

- Patok kilometer di pinggir jalan. Itu **posisi**: di mana sekarang?
- Jarum speedometer. Itu **kecepatan**: posisinya berubah berapa setiap detik?
- Tubuhmu yang tertarik ke belakang saat gas diputar. Itu **percepatan**: kecepatannya berubah berapa setiap detik?

Kalau jarumnya diam di 80, tubuhmu tidak merasakan tarikan apa pun, walaupun motornya kencang.

Benda yang dilepas dari tangan bertambah cepat 9,8 m/s **setiap detik**. Beratnya tidak berpengaruh, selama hambatan udaranya kecil.

Kecepatan juga punya **arah**, jadi ia sebuah **vektor**. Kuncinya: gerak mendatar dan gerak tegak **tidak saling mengganggu**. Bola yang dilempar mendatar dan bola yang dijatuhkan dari ketinggian yang sama sampai di tanah bersamaan.

Komputer tidak perlu rumus jadi. Untuk setiap selang waktu kecil, tambahkan percepatan ke kecepatan, lalu kecepatan ke posisi. Ulangi.`,
    istilah: [
      { awam: 'besaran yang punya arah', teknis: 'vektor' },
      { awam: 'laju perubahan posisi', teknis: 'kecepatan (v)' },
      { awam: 'laju perubahan kecepatan', teknis: 'percepatan (a)' },
      { awam: 'gerak melengkung karena gravitasi', teknis: 'gerak parabola' },
      { awam: 'satuan baku internasional', teknis: 'SI (meter, kilogram, sekon)' }
    ],
    uji: [
      'Kenapa bola yang dilempar mendatar jatuh bersamaan dengan bola yang dijatuhkan?',
      'Apa bedanya kecepatan dan percepatan, dalam kata-katamu sendiri?',
      'Bagaimana satuan bisa menunjukkan bahwa sebuah rumus salah?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memecah gerak menjadi dua arah, menghitung lintasan parabola, dan mengukur percepatan gravitasi dengan ponsel.',
    alat: ['Ponsel dengan kamera', 'Penggaris atau meteran', 'Bola kecil', 'Python'],
    langkah: [
      { judul: 'Periksa satuannya dulu', isi: 'Tulis satuan di setiap angka. Kecepatan (m/s) kali waktu (s) menghasilkan meter. Kalau hasil akhirnya bukan satuan yang kamu cari, rumusnya salah.' },
      { judul: 'Pecah menjadi mendatar dan tegak', isi: `\`vx = v cos θ\` dan \`vy = v sin θ\`. Kerjakan keduanya sebagai dua soal terpisah yang berbagi waktu yang sama.` },
      { judul: 'Rekam bola jatuh', isi: 'Jatuhkan bola di samping meteran dari 1,5 m. Rekam 120 bingkai per detik kalau bisa.' },
      { judul: 'Hitung bingkainya', isi: `Waktu jatuh = jumlah bingkai / laju bingkai. Lalu \`g = 2h / t²\`.` },
      { judul: 'Taksir ketidakpastiannya', isi: 'Meleset satu bingkai mengubah hasil berapa persen? Tulis hasilnya sebagai rentang, bukan satu angka.' }
    ],
    cek: [
      'Satuan di kedua ruas sama',
      'Hasil g antara 9 dan 10,5 m/s²',
      'Waktu yang dipakai untuk arah mendatar dan tegak adalah waktu yang sama'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: dua baris yang urutannya penting',

  konsep: `
**Satuan adalah pemeriksa rumus yang gratis**

Hanya besaran sejenis yang boleh dijumlahkan. \`s = v·t + ½·a·t²\` benar secara satuan: (m/s)·s = m, dan (m/s²)·s² = m. Kalau kamu lupa kuadratnya, sukunya menjadi m/s dan ketahuan salah.

**Vektor**

- Besarnya: \`|v| = √(vx² + vy²)\`
- Arahnya: \`θ = atan2(vy, vx)\`. Pakai \`atan2\`, bukan \`atan\`, supaya kuadrannya benar

**Gerak dengan percepatan tetap**

| Rumus | Dipakai saat tidak tahu |
|---|---|
| v = v0 + a·t | jarak |
| s = v0·t + ½·a·t² | kecepatan akhir |
| v² = v0² + 2·a·s | waktu |

Ketiganya **hanya** berlaku kalau percepatannya tetap.

**Gerak parabola**

- Mendatar: kecepatan tetap, \`x = v0 cos θ · t\`
- Tegak: dipercepat gravitasi, \`y = v0 sin θ · t − ½·g·t²\`
- Jarak jatuh terjauh di tanah datar: \`v0² sin 2θ / g\`, paling jauh pada 45°. Sudut 30° dan 60° jatuh di tempat yang sama

**Menghitung dengan langkah kecil**

Kalau percepatannya berubah-ubah, misalnya karena hambatan udara, rumus di atas tidak berlaku. Komputer melangkah dengan selang \`dt\`:

- **Euler biasa**: posisi dulu, baru kecepatan. Energinya perlahan bertambah
- **Euler semi-implisit**: kecepatan dulu, baru posisi. Hanya menukar dua baris, dan jauh lebih stabil. Ini yang dipakai kebanyakan mesin game
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`while y >= 0:
    v_total = math.hypot(vx, vy)
    ax = -k * v_total * vx            # hambatan udara melawan arah gerak
    ay = -g - k * v_total * vy
    vx += ax * dt                     # kecepatan diperbarui DULU
    vy += ay * dt
    x += vx * dt                      # baru posisi, memakai kecepatan yang baru
    y += vy * dt`,
      penjelasan: `
Inilah seluruh isi mesin fisika sederhana. Hambatan udara ditulis \`k × laju × kecepatan\`, sehingga arahnya selalu berlawanan dengan gerak dan besarnya sebanding dengan kuadrat laju.

Kalau dua baris terakhir ditaruh di atas, hasilnya masih mirip untuk lemparan pendek. Untuk pegas atau orbit yang berputar terus, energinya bertambah sampai bendanya terlempar keluar.

\`math.hypot(vx, vy)\` sama dengan akar dari jumlah kuadrat, tetapi aman dari luapan angka.
`
    }
  ],

  kode: {
    python: String.raw`# Gerak parabola: rumus, simulasi, hambatan udara, dan stabilitas
import math
g = 9.8

def lempar(v0, derajat, k=0.0, dt=0.001):
    vx, vy = v0 * math.cos(math.radians(derajat)), v0 * math.sin(math.radians(derajat))
    x = y = t = tinggi = 0.0
    while y >= 0:
        laju = math.hypot(vx, vy)
        vx -= k * laju * vx * dt
        vy -= (g + k * laju * vy) * dt
        x += vx * dt
        y += vy * dt
        t += dt
        tinggi = max(tinggi, y)
    return x, tinggi, t

print("1) Jarak lemparan 20 m/s tanpa udara")
for d in (30, 45, 60):
    rumus = 20 ** 2 * math.sin(math.radians(2 * d)) / g
    x, h, t = lempar(20, d)
    print(f"   {d} derajat: rumus {rumus:.2f} m, simulasi {x:.2f} m, tinggi {h:.2f} m, {t:.2f} s")

print("\n2) Dengan hambatan udara (k = 0,02 per meter)")
terbaik = max(range(20, 60), key=lambda d: lempar(20, d, 0.02, 0.005)[0])
for d in (30, 45, 60):
    print(f"   {d} derajat: {lempar(20, d, 0.02)[0]:.2f} m")
print(f"   sudut terjauh bukan 45, melainkan {terbaik} derajat")

print("\n3) Mendatar dan dijatuhkan dari 5 m")
t = math.sqrt(2 * 5 / g)
for v in (0, 10):
    print(f"   kecepatan mendatar {v:>2} m/s: sampai tanah {t:.3f} s, jatuh {v * t:.2f} m dari titik awal")

print("\n4) Pegas selama 100 detik, dt = 0,05 (energi awal 0,500)")
for nama, dulu in (("posisi dulu", False), ("kecepatan dulu", True)):
    x, v, dt = 1.0, 0.0, 0.05
    for _ in range(2000):
        if dulu:
            v += -x * dt
            x += v * dt
        else:
            x, v = x + v * dt, v - x * dt
    print(f"   {nama:<15} energi akhir {0.5 * (x * x + v * v):.3f}")

print("\n5) Mengukur g dari video 120 bingkai per detik, tinggi 1,5 m")
for bingkai in (65, 66, 67):
    t = bingkai / 120
    print(f"   {bingkai} bingkai: g = {2 * 1.5 / t ** 2:.2f} m/s2")`
  },

  output: `1) Jarak lemparan 20 m/s tanpa udara
   30 derajat: rumus 35.35 m, simulasi 35.33 m, tinggi 5.10 m, 2.04 s
   45 derajat: rumus 40.82 m, simulasi 40.81 m, tinggi 10.20 m, 2.89 s
   60 derajat: rumus 35.35 m, simulasi 35.34 m, tinggi 15.30 m, 3.53 s

2) Dengan hambatan udara (k = 0,02 per meter)
   30 derajat: 24.23 m
   45 derajat: 25.84 m
   60 derajat: 21.77 m
   sudut terjauh bukan 45, melainkan 42 derajat

3) Mendatar dan dijatuhkan dari 5 m
   kecepatan mendatar  0 m/s: sampai tanah 1.010 s, jatuh 0.00 m dari titik awal
   kecepatan mendatar 10 m/s: sampai tanah 1.010 s, jatuh 10.10 m dari titik awal

4) Pegas selama 100 detik, dt = 0,05 (energi awal 0,500)
   posisi dulu     energi akhir 73.745
   kecepatan dulu  energi akhir 0.511

5) Mengukur g dari video 120 bingkai per detik, tinggi 1,5 m
   65 bingkai: g = 10.22 m/s2
   66 bingkai: g = 9.92 m/s2
   67 bingkai: g = 9.62 m/s2`,

  proyek: [
    {
      nama: 'Game ular dengan Java Swing (proyek mata kuliah PBO)',
      isi: `Ularku bergerak satu kotak setiap tik timer. Kecepatannya ditentukan oleh **jarak antar tik**, bukan oleh rumus gerak. Kalau komputernya lambat, tiknya terlambat, dan ularnya ikut melambat.

Mesin game memisahkan dua hal itu: hitung berapa detik yang benar-benar berlalu (\`dt\`), lalu \`posisi += kecepatan × dt\`. Dengan cara itu ular bergerak sama cepat di laptop mana pun.

Bagian 4 di atas menunjukkan jebakan berikutnya. Kalau \`dt\`-nya berubah-ubah dan terlalu besar, hasil fisikanya ikut berubah. Karena itu mesin game yang rapi memakai \`dt\` **tetap** untuk fisika, dan membiarkan hanya penggambarannya yang naik-turun.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mencampur kilometer per jam dengan meter per sekon.', kenapa: '60 km/jam bukan 60 m/s, melainkan 16,7 m/s. Hasilnya meleset 3,6 kali.', benar: 'Ubah semua angka ke SI di baris pertama hitungan.' },
    { salah: 'Memakai rumus percepatan tetap untuk benda yang kena hambatan udara.', kenapa: 'Percepatannya berubah setiap saat.', benar: 'Hitung dengan langkah kecil.' },
    { salah: 'Mengira di titik tertinggi percepatannya nol.', kenapa: 'Yang nol hanya kecepatan tegaknya. Gravitasi tetap bekerja, kalau tidak, bolanya akan diam di sana.', benar: 'Ingat bahwa a = −g sepanjang lintasan.' },
    { salah: 'Memberi derajat ke fungsi sin di program.', kenapa: 'math.sin menerima radian, jadi sin(30) menghasilkan −0,99.', benar: 'Ubah dulu dengan math.radians.' }
  ],

  analogi: `Bayangkan **rekening bank**.

**Posisi** adalah saldo. **Kecepatan** adalah uang yang masuk setiap bulan. **Percepatan** adalah kenaikan gaji. Saldo bisa masih kecil walaupun gajinya sudah besar, dan saldo bisa terus naik walaupun gajinya mulai turun.

Bola di titik tertinggi seperti bulan saat pemasukan dan pengeluaran tepat sama: saldonya berhenti naik, tetapi pengeluaran terus membesar, jadi bulan depan saldonya turun.`,

  latihan: [
    'Mobil melaju 72 km/jam dan mengerem dengan percepatan −5 m/s². Berapa jarak berhentinya? Bagaimana kalau 144 km/jam?',
    'Karakter game harus melompat setinggi 2 m dan kembali ke tanah dalam 0,8 detik. Berapa gravitasi dan kecepatan awal yang harus dipakai?',
    `Periksa dengan satuan: mana yang mungkin benar untuk jarak pengereman, \`v / a\`, \`v² / 2a\`, atau \`v·a / 2\`?`,
    'Bandingkan simulasi parabola untuk dt 0,1; 0,01; dan 0,001 dengan rumusnya. Bagaimana galatnya mengecil?',
    'Sensor percepatan ponsel yang diletakkan diam di meja menunjukkan 9,8, bukan 0. Kenapa?'
  ],
  kunci: [
    {
      petunjuk: 'Tidak ada waktu di soal, jadi pakai v² = v0² + 2as. Ubah dulu ke m/s.',
      jawab: `72 km/jam = 20 m/s. 0 = 20² − 2 × 5 × s → s = 400 / 10 = **40 m**

144 km/jam = 40 m/s → s = 1.600 / 10 = **160 m**

Kecepatannya dua kali, jaraknya **empat** kali, karena \`s\` bergantung pada kuadrat kecepatan. Itu belum termasuk jarak selama pengemudi bereaksi: pada 144 km/jam, setengah detik saja sudah 20 m.`
    },
    {
      petunjuk: 'Naik dan turun masing-masing 0,4 detik. Di puncak, kecepatannya nol.',
      jawab: `Saat turun dari 2 m selama 0,4 s: 2 = ½·g·0,4² → **g = 25 m/s²**

Kecepatan awal = g × 0,4 = **10 m/s**

Gravitasinya 2,5 kali Bumi. Itu wajar di game: dengan 9,8, lompatan setinggi 2 m berlangsung 1,28 detik dan terasa seperti melayang. Perancang game biasanya memilih tinggi dan lama lompatan dulu, lalu menghitung gravitasinya, persis seperti ini.`
    },
    {
      petunjuk: 'Tulis m/s untuk v dan m/s² untuk a, lalu sederhanakan.',
      jawab: `| Rumus | Satuan | |
|---|---|---|
| v / a | (m/s) / (m/s²) = s | itu **waktu**, bukan jarak |
| v² / 2a | (m²/s²) / (m/s²) = m | **mungkin benar** |
| v·a / 2 | (m/s)·(m/s²) = m²/s³ | bukan jarak |

Satuan tidak bisa membuktikan angka 2-nya. Ia hanya bisa menolak yang pasti salah, dan itu sudah membuang dua dari tiga pilihan.`
    },
    {
      petunjuk: 'Jalankan tiga kali dan bagi galatnya.',
      bahasa: 'python',
      kode: `import math
def jarak(dt, v=20, d=45, g=9.8):
    vx, vy = v * math.cos(math.radians(d)), v * math.sin(math.radians(d))
    x = y = 0.0
    while True:
        vy -= g * dt
        xb, yb = x + vx * dt, y + vy * dt
        if yb < 0:                              # potong tepat di tanah
            return x + (xb - x) * y / (y - yb)
        x, y = xb, yb

benar = 20 ** 2 / 9.8
for dt in (0.1, 0.01, 0.001):
    r = jarak(dt)
    print(f"dt {dt:<6} jarak {r:.4f} m, galat {abs(r - benar):.4f} m")
print(f"rumus      jarak {benar:.4f} m")`,
      keluaran: `dt 0.1    jarak 39.3959 m, galat 1.4204 m
dt 0.01   jarak 40.6748 m, galat 0.1415 m
dt 0.001  jarak 40.8022 m, galat 0.0141 m
rumus      jarak 40.8163 m`,
      catatan: 'Langkah sepuluh kali lebih kecil membuat galat sepuluh kali lebih kecil. Itu ciri cara **orde satu**. Runge-Kutta orde 4 membuatnya sepuluh ribu kali lebih kecil untuk penurunan langkah yang sama; dibahas di Metode Numerik.'
    },
    {
      petunjuk: 'Apa yang sebenarnya diukur sensor itu: gerak, atau dorongan pada benda kecil di dalamnya?',
      jawab: `Di dalamnya ada massa kecil yang digantung pada pegas mikro. Yang diukur adalah **lenturan pegasnya**.

Saat ponsel diam di meja, gravitasi menarik massa itu ke bawah dan pegasnya menahan. Pegasnya melentur, jadi terbaca 9,8. Saat ponsel **jatuh bebas**, pegas dan massanya jatuh bersama, tidak ada yang melentur, dan sensornya menunjukkan **0**.

Itu dipakai untuk mendeteksi laptop yang jatuh: begitu bacaan mendekati nol, kepala hard disk segera diparkir sebelum menyentuh lantai.`
    }
  ]
});

TOPICS.push({
  id: 'fisika1-gaya',
  judul: 'Gaya, Hukum Newton & Gesekan',
  kategori: 'fisika-1',
  tag: ['hukum Newton', 'gaya', 'massa', 'berat', 'gesekan', 'diagram benda bebas', 'bidang miring', 'torsi motor'],
  ringkas: 'Gaya tidak membuat benda bergerak, gaya mengubah geraknya. Satu persamaan itu cukup untuk memilih motor robot atau menjelaskan kenapa ban selip.',

  fungsi: `**Menghitung gaya yang bekerja pada benda, lalu mendapatkan percepatannya.**

Terpakai di:

- **Memilih motor robot**: berapa torsi yang dibutuhkan untuk menanjak
- **Mesin fisika game**: tumbukan, dorongan, dan gesekan
- **Merancang dudukan dan braket**: gaya yang harus ditahan
- **Rem ABS**: menjaga ban tetap berputar supaya gesekannya paling besar`,

  feynman: {
    inti: `Tiga hukum Newton dalam bahasa sehari-hari:

- **Pertama**: benda yang dibiarkan akan terus seperti semula. Yang diam tetap diam, yang meluncur tetap meluncur.
- **Kedua**: dorongan yang sama mempercepat benda ringan lebih banyak daripada benda berat. \`F = m × a\`.
- **Ketiga**: kalau kamu mendorong dinding, dinding mendorongmu sama kuat. Itulah sebabnya kamu bisa berjalan: kakimu mendorong lantai ke belakang.

Yang menentukan gerak adalah **jumlah** semua gaya. Buku di meja punya dua gaya, berat ke bawah dan dorongan meja ke atas. Jumlahnya nol, jadi bukunya diam.

**Gesekan** selalu melawan gerakan. Mulai menggeser lemari lebih berat daripada mempertahankan gesernya, karena gesekan saat diam lebih besar daripada saat bergerak.`,
    istilah: [
      { awam: 'jumlah semua gaya', teknis: 'resultan gaya (ΣF)' },
      { awam: 'dorongan permukaan tegak lurus', teknis: 'gaya normal (N)' },
      { awam: 'tarikan gravitasi pada massa', teknis: 'berat (w = m·g)' },
      { awam: 'gambar satu benda dengan semua gayanya', teknis: 'diagram benda bebas' },
      { awam: 'gesekan sebelum bergerak dan saat bergerak', teknis: 'gesekan statis dan kinetis' }
    ],
    uji: [
      'Apa bedanya massa dan berat?',
      'Kenapa benda yang bergerak lurus dengan kecepatan tetap tidak butuh gaya total?',
      'Kenapa rem ABS mencegah roda terkunci?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menggambar diagram benda bebas, mengurai gaya di bidang miring, dan menghitung torsi motor yang dibutuhkan robot beroda.',
    alat: ['Kertas dan penggaris', 'Papan dan buku', 'Busur atau aplikasi pengukur sudut di ponsel', 'Python'],
    langkah: [
      { judul: 'Gambar satu benda saja', isi: 'Pilih satu benda, gambar sebagai titik, lalu gambar setiap gaya yang bekerja **padanya**. Jangan gambar gaya yang ia berikan ke benda lain.' },
      { judul: 'Miringkan sumbunya', isi: `Di bidang miring, pilih sumbu x sejajar bidang. Berat terurai menjadi \`mg sin θ\` menuruni bidang dan \`mg cos θ\` menekan bidang.` },
      { judul: 'Tulis ΣF = m·a per arah', isi: `Tegak lurus bidang tidak ada percepatan, jadi \`N = mg cos θ\`. Sejajar bidang ada percepatan.` },
      { judul: 'Ukur koefisien gesekan', isi: 'Letakkan buku di papan, miringkan perlahan sampai buku mulai meluncur. Koefisien statisnya = tan(sudut itu).' },
      { judul: 'Hitung torsi motor', isi: 'Gaya dorong × jari-jari roda = torsi. Bagi dengan jumlah roda penggerak, lalu kalikan 2 sebagai cadangan.' }
    ],
    cek: [
      'Setiap gaya di gambar punya sumber yang bisa disebut',
      'Gaya normal tidak otomatis sama dengan berat',
      'Torsi motor yang dipilih punya cadangan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: gesekan yang menyesuaikan diri',

  konsep: `
**Hukum kedua adalah persamaan vektor**

\`ΣFx = m·ax\` dan \`ΣFy = m·ay\`, dikerjakan terpisah. Satuannya newton: 1 N = 1 kg·m/s².

**Massa dan berat**

Massa (kg) adalah banyaknya materi dan sama di mana saja. Berat (N) adalah tarikan gravitasi. Massa 2 kg beratnya 19,6 N di Bumi dan 3,2 N di Bulan. Di Bulan ia mudah **diangkat**, tetapi tetap sesulit di Bumi untuk **dipercepat** ke samping.

**Gesekan**

- Statis: \`f ≤ μs·N\`. Besarnya menyesuaikan sampai batas
- Kinetis: \`f = μk·N\`. Biasanya lebih kecil dari batas statis

| Pasangan permukaan | μs kira-kira | μk kira-kira |
|---|---|---|
| Karet di aspal kering | 0,9 | 0,7 |
| Karet di aspal basah | 0,6 | 0,4 |
| Kayu di kayu | 0,4 | 0,2 |
| Baja di baja berpelumas | 0,1 | 0,05 |

Angkanya hanya perkiraan. Nilai sebenarnya bergantung pada keadaan permukaan, jadi ukur sendiri untuk rancanganmu.

**Bidang miring**

- Menuruni bidang: \`mg sin θ\`
- Menekan bidang: \`mg cos θ\`
- Mulai meluncur saat \`tan θ = μs\`. Massanya tidak berpengaruh

**Hambatan udara dan kecepatan akhir**

\`F = ½·ρ·Cd·A·v²\`. Makin cepat, makin besar. Benda jatuh berhenti bertambah cepat saat hambatannya sama dengan beratnya. Untuk penerjun payung sekitar 55 m/s.

**Roda robot**

Gaya dorong datang dari **gesekan** ban dengan lantai, bukan dari motor secara langsung. Kalau torsinya melebihi \`μs·N·r\`, rodanya selip, dan menambah tenaga motor tidak menolong.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def percepatan(m, dorong, mu_s, mu_k, v, g=9.8):
    N = m * g
    if v == 0 and abs(dorong) <= mu_s * N:
        return 0.0                              # gesekan statis menahan persis sebesar dorongan
    arah = 1 if v > 0 or (v == 0 and dorong > 0) else -1
    return (dorong - arah * mu_k * N) / m`,
      penjelasan: `
Gesekan statis tidak punya satu nilai. Ia **mengikuti** doronganmu: didorong 5 N ia menahan 5 N, didorong 8 N ia menahan 8 N, sampai batasnya terlampaui.

Karena itu programnya butuh \`if\`. Kalau gesekan selalu dihitung \`μ·N\`, benda diam yang tidak didorong akan bergerak **mundur** sendiri. Itu bug yang sangat umum di mesin fisika buatan sendiri.

Arahnya ditentukan oleh **kecepatan**, bukan oleh dorongan. Benda yang masih meluncur ke kanan tetap digesek ke kiri walaupun doronganmu sudah berbalik.
`
    }
  ],

  kode: {
    python: String.raw`# Gesekan, bidang miring, jarak henti, kecepatan akhir, dan torsi robot
import math
g = 9.8

def percepatan(m, dorong, mu_s, mu_k, v):
    N = m * g
    if v == 0 and abs(dorong) <= mu_s * N:
        return 0.0
    arah = 1 if v > 0 or (v == 0 and dorong > 0) else -1
    return (dorong - arah * mu_k * N) / m

print("1) Mendorong lemari 40 kg (statis 0,4 kinetis 0,2)")
for F in (100, 156, 157, 200):
    print(f"   {F} N: percepatan {percepatan(40, F, 0.4, 0.2, 0):.2f} m/s2")
print(f"   sesudah bergerak, cukup {0.2 * 40 * g:.1f} N untuk mempertahankan lajunya")

print("\n2) Sudut mulai meluncur")
for mu in (0.2, 0.4, 0.6, 0.9):
    print(f"   koefisien {mu}: {math.degrees(math.atan(mu)):.1f} derajat")

print("\n3) Jarak henti dari 60 km/jam")
v = 60 / 3.6
for nama, mu in (("kering, roda berputar (ABS)", 0.9), ("kering, roda terkunci", 0.7),
                 ("basah, roda berputar (ABS)", 0.6), ("basah, roda terkunci", 0.4)):
    print(f"   {nama:<28} {v * v / (2 * mu * g):5.1f} m")

print("\n4) Kecepatan akhir penerjun 80 kg")
rho, Cd, A = 1.2, 1.0, 0.45
v = t = 0.0
catat = {1, 5, 10, 20}
while t < 20.0005:
    if round(t, 3) in catat:
        print(f"   {t:>4.0f} s: {v:5.1f} m/s")
    v += (g - 0.5 * rho * Cd * A * v * v / 80) * 0.001
    t += 0.001
print(f"   rumus: {math.sqrt(2 * 80 * g / (rho * Cd * A)):.1f} m/s")

print("\n5) Torsi tiap motor robot 3 kg, 2 roda penggerak, jari-jari 3,3 cm, percepatan 0,5 m/s2")
for sudut in (0, 10, 20):
    F = 3 * (g * math.sin(math.radians(sudut)) + 0.5) + 0.03 * 3 * g * math.cos(math.radians(sudut))
    print(f"   tanjakan {sudut:>2} derajat: dorong {F:5.2f} N, torsi {F * 0.033 / 2 / g * 100:.2f} kg.cm, dengan cadangan {2 * F * 0.033 / 2 / g * 100:.2f}")`
  },

  output: `1) Mendorong lemari 40 kg (statis 0,4 kinetis 0,2)
   100 N: percepatan 0.00 m/s2
   156 N: percepatan 0.00 m/s2
   157 N: percepatan 1.96 m/s2
   200 N: percepatan 3.04 m/s2
   sesudah bergerak, cukup 78.4 N untuk mempertahankan lajunya

2) Sudut mulai meluncur
   koefisien 0.2: 11.3 derajat
   koefisien 0.4: 21.8 derajat
   koefisien 0.6: 31.0 derajat
   koefisien 0.9: 42.0 derajat

3) Jarak henti dari 60 km/jam
   kering, roda berputar (ABS)   15.7 m
   kering, roda terkunci         20.2 m
   basah, roda berputar (ABS)    23.6 m
   basah, roda terkunci          35.4 m

4) Kecepatan akhir penerjun 80 kg
      1 s:   9.7 m/s
      5 s:  38.8 m/s
     10 s:  51.1 m/s
     20 s:  53.8 m/s
   rumus: 53.9 m/s

5) Torsi tiap motor robot 3 kg, 2 roda penggerak, jari-jari 3,3 cm, percepatan 0,5 m/s2
   tanjakan  0 derajat: dorong  2.38 N, torsi 0.40 kg.cm, dengan cadangan 0.80
   tanjakan 10 derajat: dorong  7.47 N, torsi 1.26 kg.cm, dengan cadangan 2.52
   tanjakan 20 derajat: dorong 12.38 N, torsi 2.09 kg.cm, dengan cadangan 4.17`,

  proyek: [
    {
      nama: 'Video promosi taman kota (proyek kelompok Teknologi Multimedia)',
      isi: `Video taman seperti buatan kelompokku banyak berisi adegan bergerak. Kalau kameranya dipegang sambil berjalan, gambarnya berguncang setiap kali kaki menapak. Itu hukum pertama dan kedua sekaligus: tangan mendorong ponsel naik-turun, dan ponsel yang **ringan** mudah sekali dipercepat.

Penyeimbang kamera dan tripod yang dipegang bekerja dengan menambah **massa** dan menjauhkannya dari titik pegangan. Gaya yang sama dari tangan menghasilkan percepatan yang lebih kecil, sehingga gambarnya lebih tenang.

Cara gratisnya memakai alasan yang sama: pasang ponsel di benda yang berat, pegang dengan dua tangan, dan tekuk lutut. Lutut menjadi pegas yang menyerap dorongan sebelum sampai ke kamera.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menganggap gaya normal selalu sama dengan berat.', kenapa: 'Di bidang miring nilainya mg cos θ, dan di lift yang naik dipercepat nilainya lebih besar dari berat.', benar: 'Selalu cari dari ΣF tegak lurus permukaan.' },
    { salah: 'Memasukkan pasangan aksi-reaksi ke satu diagram.', kenapa: 'Kedua gaya itu bekerja pada dua benda yang berbeda, jadi tidak saling meniadakan.', benar: 'Gambar hanya gaya yang bekerja pada benda yang kamu pilih.' },
    { salah: 'Menghitung gesekan statis langsung dengan μs × N.', kenapa: 'Itu nilai tertingginya. Benda yang tidak didorong tidak mengalami gesekan.', benar: 'Bandingkan dulu dorongannya dengan batas itu.' },
    { salah: 'Memilih motor dari kecepatannya saja.', kenapa: 'Motor cepat dengan torsi kecil tidak bisa mulai bergerak di tanjakan.', benar: 'Hitung torsi yang dibutuhkan, lalu pilih rasio gigi.' }
  ],

  analogi: `Bayangkan **mendorong troli belanja**.

Troli kosong langsung melesat. Troli penuh air galon butuh dorongan jauh lebih kuat untuk percepatan yang sama. Itu **hukum kedua**.

Begitu troli penuh itu melaju, menghentikannya juga sulit. Itu **hukum pertama**.

Kalau kamu memakai kaus kaki di lantai licin lalu mendorong troli, justru kamu yang mundur. Itu **hukum ketiga**: troli mendorongmu sama kuat, dan kamu tidak punya gesekan untuk menahannya.`,

  latihan: [
    'Lift bermassa total 800 kg naik dengan percepatan 1,5 m/s². Berapa tegangan kabelnya? Berapa saat turun dengan percepatan yang sama?',
    'Buku mulai meluncur di papan pada 22° dan, setelah meluncur, butuh 18° untuk menjaga kecepatannya tetap. Berapa μs dan μk?',
    'Laptop 2 kg di jok mobil dengan μs 0,5. Berapa perlambatan mobil terbesar sebelum laptopnya meluncur? Apakah massanya berpengaruh?',
    'Simulasikan balok 5 kg yang didorong 30 N selama 3 detik lalu dilepas (μs 0,4; μk 0,3). Seberapa jauh ia bergerak?',
    'Robot 3 kg memakai ban dengan μs 0,8. Berapa tanjakan paling curam yang bisa dinaiki kalau semua berat bertumpu pada roda penggerak? Bagaimana kalau hanya setengahnya?'
  ],
  kunci: [
    {
      petunjuk: 'Gambar dua gaya: kabel ke atas dan berat ke bawah.',
      jawab: `**Naik dipercepat**: T − mg = m·a → T = 800 × (9,8 + 1,5) = **9.040 N**

**Turun dipercepat**: mg − T = m·a → T = 800 × (9,8 − 1,5) = **6.640 N**

Beratnya sendiri 7.840 N. Timbangan di lantai lift menunjukkan perubahan yang sama: orang 60 kg terbaca 69 kg saat lift mulai naik.`
    },
    {
      petunjuk: 'Keduanya memakai tangen sudut, untuk dua keadaan yang berbeda.',
      jawab: `- **μs = tan 22° = 0,40**
- **μk = tan 18° = 0,32**

Pada 18° gaya yang menuruni bidang tepat sama dengan gesekan kinetis, sehingga kecepatannya tetap. Massa bukunya hilang dari kedua persamaan, jadi percobaan ini tidak butuh timbangan.`
    },
    {
      petunjuk: 'Satu-satunya gaya yang mengerem laptop adalah gesekan dari jok.',
      jawab: `Gesekan terbesar = μs·m·g. Percepatan terbesar = μs·m·g / m = μs·g = 0,5 × 9,8 = **4,9 m/s²**

Massanya **tidak berpengaruh**, karena muncul di atas dan di bawah.

Pengereman mendadak di jalan kering bisa mencapai 8 m/s² atau lebih. Jadi laptop di jok hampir pasti jatuh saat rem mendadak. Taruh di lantai mobil.`
    },
    {
      petunjuk: 'Ada dua tahap: dipercepat selama 3 detik, lalu diperlambat gesekan.',
      bahasa: 'python',
      kode: `g, m, mu_s, mu_k, dt = 9.8, 5, 0.4, 0.3, 0.001
x = v = t = 0.0
print("batas statis:", round(mu_s * m * g, 1), "N")
lepas = None
while True:
    F = 30 if t < 3 else 0
    if t >= 3 and lepas is None:
        lepas = (x, v)
    v += (F - mu_k * m * g) / m * dt
    if v <= 0:
        break
    x += v * dt
    t += dt
print(f"saat dilepas: {lepas[0]:.2f} m, {lepas[1]:.2f} m/s")
print(f"berhenti    : {x:.2f} m pada {t:.2f} s")`,
      keluaran: `batas statis: 19.6 N
saat dilepas: 13.78 m, 9.18 m/s
berhenti    : 28.12 m pada 6.12 s`,
      catatan: `Periksa dengan rumus: a = (30 − 14,7) / 5 = 3,06 m/s², v = 9,18 m/s, jarak pertama 13,77 m, lalu 9,18² / (2 × 2,94) = 14,33 m. Totalnya 28,1 m, cocok.

Dorongan 30 N melewati batas statis 19,6 N, jadi baloknya memang mulai bergerak. Dengan dorongan 15 N ia tidak bergerak sama sekali.`
    },
    {
      petunjuk: 'Gaya dorong terbesar adalah gesekan. Bandingkan dengan mg sin θ.',
      jawab: `**Semua berat di roda penggerak**: μs·mg cos θ = mg sin θ → tan θ = 0,8 → **38,7°**

**Setengah berat**: 0,5 × 0,8 = 0,4 → tan θ = 0,4 → **21,8°**

Motor sekuat apa pun tidak mengubah angka ini. Yang mengubahnya: ban yang lebih lengket, penggerak di semua roda, atau memindahkan baterai ke atas roda penggerak.`
    }
  ]
});

TOPICS.push({
  id: 'fisika1-energi',
  judul: 'Energi, Momentum & Tumbukan',
  kategori: 'fisika-1',
  tag: ['kerja', 'energi kinetik', 'energi potensial', 'daya', 'momentum', 'impuls', 'tumbukan', 'efisiensi', 'baterai'],
  ringkas: 'Dua hal yang jumlahnya tidak pernah berubah: energi dan momentum. Dengan mencocokkan sebelum dan sesudah, soal yang rumit jadi hitungan satu baris.',

  fungsi: `**Menghitung hasil akhir tanpa perlu tahu apa yang terjadi di tengah-tengahnya.**

Terpakai di:

- **Memilih baterai**: berapa lama alat menyala
- **Tumbukan di game** dan simulasi biliar
- **Casing dan bantalan**: melindungi barang yang jatuh
- **Pusat data**: hampir semua listrik yang masuk menjadi panas yang harus dibuang`,

  feynman: {
    inti: `**Energi** seperti uang yang bisa berganti bentuk tetapi tidak bisa muncul atau hilang. Bola yang diangkat menyimpan energi. Saat jatuh, simpanannya berubah menjadi gerak. Saat memantul lebih rendah, sisanya berubah menjadi panas dan bunyi.

**Daya** adalah seberapa cepat energi itu dipakai. Lampu 10 watt memakai 10 joule setiap detik.

**Momentum** adalah massa kali kecepatan, "seberapa sulit menghentikannya". Saat dua benda bertabrakan, momentum yang hilang dari yang satu tepat sama dengan yang diterima yang lain.

Bedanya: momentum **selalu** utuh dalam tumbukan. Energi geraknya hanya utuh kalau tumbukannya lenting sempurna. Kalau kedua bendanya lengket, sebagian besar bisa berubah menjadi panas dan penyok.`,
    istilah: [
      { awam: 'gaya kali jarak searah', teknis: 'kerja / usaha (joule)' },
      { awam: 'energi karena bergerak', teknis: 'energi kinetik (½mv²)' },
      { awam: 'energi karena ketinggian', teknis: 'energi potensial (mgh)' },
      { awam: 'energi per detik', teknis: 'daya (watt)' },
      { awam: 'gaya kali lama waktu', teknis: 'impuls' }
    ],
    uji: [
      'Kenapa mobil yang dua kali lebih cepat butuh jarak henti empat kali lebih panjang?',
      'Kenapa bantal melindungi telur yang jatuh, padahal momentumnya sama?',
      'Apa yang selalu tetap dalam semua tumbukan, dan apa yang belum tentu?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memakai kekekalan energi dan momentum, menghitung lama baterai, dan mengukur koefisien pantul dengan ponsel.',
    alat: ['Ponsel perekam suara', 'Bola pingpong atau karet', 'Meteran', 'Python'],
    langkah: [
      { judul: 'Tulis keadaan awal dan akhir', isi: 'Buat dua kolom. Isi energi potensial, energi kinetik, dan energi yang hilang. Jumlah kedua kolom harus sama.' },
      { judul: 'Pilih titik nol', isi: 'Tinggi diukur dari titik yang kamu pilih sendiri. Yang penting konsisten.' },
      { judul: 'Rekam pantulannya', isi: 'Jatuhkan bola dari 1 m ke lantai keras dan rekam bunyinya. Jarak waktu antar bunyi = waktu melayang.' },
      { judul: 'Hitung koefisien pantul', isi: `Tinggi pantulan = \`g·t²/8\`. Koefisiennya = akar dari (tinggi sesudah / tinggi sebelum), dan juga = waktu melayang berikutnya / sebelumnya.` },
      { judul: 'Hitung baterainya', isi: 'Wh = V × Ah. Bagi dengan daya rata-rata, lalu kalikan 0,8 untuk kerugian.' }
    ],
    cek: [
      'Tidak ada energi yang muncul dari ketiadaan',
      'Momentum sebelum dan sesudah tumbukan sama, termasuk tandanya',
      'Perbandingan waktu pantulan kira-kira tetap dari pantulan ke pantulan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: satu rumus untuk semua tumbukan',

  konsep: `
**Kerja dan energi**

- Kerja: \`W = F·s·cos θ\`. Gaya yang tegak lurus gerak tidak melakukan kerja
- Kinetik: \`½·m·v²\`
- Potensial gravitasi: \`m·g·h\`
- Potensial pegas: \`½·k·x²\`
- Kerja total = perubahan energi kinetik

**Daya dan listrik**

\`P = W / t = F·v\`. Untuk listrik \`P = V × I\`. Satu kWh = 3,6 juta joule.

| Benda | Energi kira-kira |
|---|---|
| Baterai ponsel 5.000 mAh, 3,85 V | 19 Wh = 69 kJ |
| Baterai laptop | 50 Wh = 180 kJ |
| Laptop 2 kg diangkat ke meja 0,75 m | 15 J |
| Satu sendok makan gula | sekitar 200 kJ |

**Momentum dan impuls**

- \`p = m·v\`, sebuah vektor
- \`F·Δt = Δp\`. Untuk perubahan momentum yang sama, waktu yang lebih lama berarti gaya yang lebih kecil. Itulah kerja bantalan, sabuk pengaman, dan kantong udara

**Tumbukan satu garis**

| Jenis | Momentum | Energi kinetik | Koefisien pantul e |
|---|---|---|---|
| Lenting sempurna | tetap | tetap | 1 |
| Sebagian | tetap | berkurang | antara 0 dan 1 |
| Tidak lenting (menempel) | tetap | paling banyak berkurang | 0 |

Rumus umumnya, dengan \`e\` koefisien pantul:

- \`v1' = (m1·v1 + m2·v2 + m2·e·(v2 − v1)) / (m1 + m2)\`
- \`v2' = (m1·v1 + m2·v2 + m1·e·(v1 − v2)) / (m1 + m2)\`

**Kenapa komputer panas**

Prosesor tidak mengangkat atau menggerakkan apa pun. Jadi hampir semua listriknya berakhir sebagai panas. Laptop 60 W memanaskan ruangan persis seperti pemanas 60 W.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def tumbuk(m1, v1, m2, v2, e):
    p = m1 * v1 + m2 * v2                       # tidak pernah berubah
    v1b = (p + m2 * e * (v2 - v1)) / (m1 + m2)
    v2b = (p + m1 * e * (v1 - v2)) / (m1 + m2)
    return v1b, v2b`,
      penjelasan: `
Baca rumusnya sebagai dua bagian. \`p / (m1 + m2)\` adalah kecepatan kalau keduanya **menempel**. Bagian yang mengandung \`e\` adalah tambahan karena keduanya saling mendorong menjauh.

Dengan \`e = 0\`, bagian kedua hilang dan keduanya bergerak bersama. Dengan \`e = 1\`, semua energinya dikembalikan.

Tanda sangat penting. Benda yang datang dari kanan punya kecepatan **negatif**. Kalau kamu memasukkan nilai positif untuk keduanya, programnya menghitung dua benda yang bergerak searah.
`
    }
  ],

  kode: {
    python: String.raw`# Tumbukan, pantulan, bantalan, baterai, dan panas komputer
import math
g = 9.8

def tumbuk(m1, v1, m2, v2, e):
    p = m1 * v1 + m2 * v2
    return (p + m2 * e * (v2 - v1)) / (m1 + m2), (p + m1 * e * (v1 - v2)) / (m1 + m2)

print("1) Tumbukan satu garis")
print("   kasus                          sesudah           momentum       energi tersisa")
for nama, m1, v1, m2, v2, e in (
        ("sama berat, lenting", 1, 4, 1, 0, 1.0),
        ("sama berat, menempel", 1, 4, 1, 0, 0.0),
        ("berlawanan arah, e 0,5", 2, 3, 1, -3, 0.5),
        ("bola ke dinding (1000 kg)", 0.06, 20, 1000, 0, 0.8)):
    a, b = tumbuk(m1, v1, m2, v2, e)
    ek = lambda x, y: 0.5 * m1 * x * x + 0.5 * m2 * y * y
    print(f"   {nama:<28} {a:6.2f} dan {b:5.2f}   {m1 * v1 + m2 * v2:5.2f} -> {m1 * a + m2 * b:5.2f}   {ek(a, b) / ek(v1, v2):6.1%}")

print("\n2) Bola jatuh dari 1 m, koefisien pantul 0,8")
h, t = 1.0, math.sqrt(2 / g)
for n in range(1, 5):
    h *= 0.8 ** 2
    layang = 2 * math.sqrt(2 * h / g)
    t += layang
    print(f"   pantulan {n}: tinggi {h * 100:5.1f} cm, melayang {layang:.3f} s")

print("\n3) Ponsel 0,2 kg jatuh dari 1,2 m")
v = math.sqrt(2 * g * 1.2)
print(f"   menyentuh lantai {v:.2f} m/s, energi {0.2 * g * 1.2:.2f} J")
for nama, d in (("lantai keramik, berhenti 0,5 mm", 0.0005), ("casing karet, 3 mm", 0.003), ("bantal, 50 mm", 0.05)):
    a = v * v / (2 * d)
    print(f"   {nama:<33} {a / g:6.0f} g, gaya rata-rata {0.2 * a:7.0f} N")

print("\n4) Lama baterai 18650 (3,7 V, 2.600 mAh, dipakai 80%)")
wh = 3.7 * 2.6
for nama, mA in (("ESP32, Wi-Fi terus menyala", 120), ("ESP32, tidur 99% waktu", 0.01 * 120 + 0.99 * 0.01)):
    jam = wh * 0.8 / (mA / 1000 * 3.3)
    print(f"   {nama:<28} {mA:6.2f} mA -> {jam:7.0f} jam = {jam / 24:5.1f} hari")

print("\n5) Memanaskan ruangan 3 x 3 x 3 m (tertutup rapat, dinding diabaikan)")
for w in (15, 60, 400):
    print(f"   {w:>3} W selama 30 menit: naik {w * 1800 / (27 * 1.2 * 1005):.1f} derajat")`
  },

  output: `1) Tumbukan satu garis
   kasus                          sesudah           momentum       energi tersisa
   sama berat, lenting            0.00 dan  4.00    4.00 ->  4.00   100.0%
   sama berat, menempel           2.00 dan  2.00    4.00 ->  4.00    50.0%
   berlawanan arah, e 0,5         0.00 dan  3.00    3.00 ->  3.00    33.3%
   bola ke dinding (1000 kg)    -16.00 dan  0.00    1.20 ->  1.20    64.0%

2) Bola jatuh dari 1 m, koefisien pantul 0,8
   pantulan 1: tinggi  64.0 cm, melayang 0.723 s
   pantulan 2: tinggi  41.0 cm, melayang 0.578 s
   pantulan 3: tinggi  26.2 cm, melayang 0.463 s
   pantulan 4: tinggi  16.8 cm, melayang 0.370 s

3) Ponsel 0,2 kg jatuh dari 1,2 m
   menyentuh lantai 4.85 m/s, energi 2.35 J
   lantai keramik, berhenti 0,5 mm     2400 g, gaya rata-rata    4704 N
   casing karet, 3 mm                   400 g, gaya rata-rata     784 N
   bantal, 50 mm                         24 g, gaya rata-rata      47 N

4) Lama baterai 18650 (3,7 V, 2.600 mAh, dipakai 80%)
   ESP32, Wi-Fi terus menyala   120.00 mA ->      19 jam =   0.8 hari
   ESP32, tidur 99% waktu         1.21 mA ->    1928 jam =  80.3 hari

5) Memanaskan ruangan 3 x 3 x 3 m (tertutup rapat, dinding diabaikan)
    15 W selama 30 menit: naik 0.8 derajat
    60 W selama 30 menit: naik 3.3 derajat
   400 W selama 30 menit: naik 22.1 derajat`,

  proyek: [
    {
      nama: 'Situs catatan kuliah ini',
      isi: `Situs ini berisi ratusan halaman dan bisa dibuka tanpa server yang menghitung apa pun. Setiap halaman sudah jadi, tinggal dikirim.

Dari sudut pandang energi, itu bukan hal sepele. Server yang menyusun halaman untuk setiap kunjungan memakai listrik setiap kali, dan listrik itu **seluruhnya** menjadi panas yang harus dibuang lagi oleh pendingin ruangan. Halaman yang sudah jadi hanya perlu dibaca dari diska.

Mode luringnya menghemat lebih jauh. Kunjungan kedua tidak mengirim apa pun lewat radio, padahal di ponsel radio adalah salah satu pemakai baterai terbesar setelah layar.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memakai kekekalan energi kinetik untuk semua tumbukan.', kenapa: 'Kebanyakan tumbukan nyata membuang energi menjadi panas dan bunyi.', benar: 'Pakai momentum dulu, dan energi hanya kalau tumbukannya lenting sempurna.' },
    { salah: 'Mengabaikan arah saat menjumlahkan momentum.', kenapa: 'Dua benda yang saling mendekat punya momentum berlawanan tanda.', benar: 'Tetapkan arah positif, lalu tulis tandanya.' },
    { salah: 'Menghitung lama baterai dari mAh saja.', kenapa: 'mAh pada tegangan yang berbeda berarti energi yang berbeda.', benar: 'Ubah dulu ke Wh, dan perhitungkan kerugian pengubah tegangan.' },
    { salah: 'Mengira menahan beban berat tanpa bergerak melakukan kerja.', kenapa: 'Jaraknya nol, jadi kerjanya nol. Ototmu lelah karena alasan biologis.', benar: 'Hitung kerja hanya dari gaya yang searah perpindahan.' }
  ],

  analogi: `Bayangkan **uang di beberapa rekening**.

**Energi** adalah uangnya. Bisa dipindah dari rekening "ketinggian" ke rekening "gerak", tetapi jumlahnya sama. Setiap pemindahan kena biaya kecil yang masuk ke rekening "panas", dan dari sana sangat sulit diambil kembali.

**Daya** adalah seberapa cepat kamu membelanjakannya.

**Momentum** seperti catatan utang antara dua orang. Berapa pun yang berpindah, kalau yang satu berkurang 10, yang lain pasti bertambah 10.`,

  latihan: [
    'Bola 0,5 kg dilepas dari 5 m. Berapa kecepatannya di tanah? Kerjakan dengan energi, lalu periksa dengan rumus gerak.',
    'Mobil 1.200 kg dengan 15 m/s menabrak mobil 800 kg yang diam dan keduanya menempel. Berapa kecepatannya sesudah itu, dan berapa persen energi geraknya hilang?',
    'Bola dijatuhkan dari 1 m dan memantul setinggi 49 cm. Berapa koefisien pantulnya? Berapa tinggi pantulan ketiga?',
    'Buat simulasi dua bola di lintasan tertutup dengan dinding di kedua ujung (semua lenting). Buktikan energinya tetap, dan jelaskan kenapa momentumnya tidak.',
    'Panel surya 5 W mendapat sinar penuh setara 4 jam sehari. Bisakah menghidupi alat IoT 120 mA pada 3,3 V sepanjang hari?'
  ],
  kunci: [
    {
      petunjuk: 'Energi di atas semuanya menjadi energi gerak di bawah.',
      jawab: `mgh = ½mv² → v = √(2gh) = √(2 × 9,8 × 5) = **9,90 m/s**

Dengan rumus gerak: v² = 0 + 2 × 9,8 × 5 = 98 → 9,90 m/s. Sama.

Massa 0,5 kg tidak terpakai karena muncul di kedua ruas. Kelebihan cara energi terasa kalau lintasannya melengkung, misalnya perosotan: selama gesekannya diabaikan, jawabannya tetap 9,90 m/s, sedangkan rumus percepatan tetap tidak bisa dipakai.`
    },
    {
      petunjuk: 'Momentum total dibagi massa total, lalu bandingkan energi kinetiknya.',
      jawab: `Kecepatan = 1.200 × 15 / 2.000 = **9 m/s**

- Sebelum: ½ × 1.200 × 225 = 135.000 J
- Sesudah: ½ × 2.000 × 81 = 81.000 J

Hilang 54.000 J = **40%**. Energi itu dipakai untuk membengkokkan logam. Bagian depan mobil memang dirancang untuk penyok, supaya energi itu tidak sampai ke penumpang.`
    },
    {
      petunjuk: 'Tinggi sebanding dengan kuadrat kecepatan.',
      jawab: `e = √(49 / 100) = **0,7**

Setiap pantulan mengalikan tinggi dengan 0,49: 49 cm → 24,0 cm → **11,8 cm**.

Walaupun jumlah pantulannya secara hitungan tidak terbatas, total waktunya terbatas, karena setiap lamanya 0,7 kali sebelumnya. Itu deret geometri yang konvergen.`
    },
    {
      petunjuk: 'Tukar kecepatan saat bertemu, balik tandanya saat menyentuh dinding.',
      bahasa: 'python',
      kode: `m1, m2, L, dt = 1.0, 3.0, 10.0, 0.0005
x1, v1, x2, v2 = 2.0, 3.0, 7.0, -1.0
E = lambda: 0.5 * m1 * v1 ** 2 + 0.5 * m2 * v2 ** 2
P = lambda: m1 * v1 + m2 * v2
print(f"awal    energi {E():.3f}  momentum {P():6.3f}")
kejadian = 0
while kejadian < 5:
    x1 += v1 * dt
    x2 += v2 * dt
    apa = None
    if x1 >= x2 and v1 > v2:
        p = P()
        v1, v2 = (p + m2 * (v2 - v1)) / 4, (p + m1 * (v1 - v2)) / 4
        apa = "bertumbukan"
    elif x1 <= 0 and v1 < 0:
        v1, apa = -v1, "bola 1 dinding"
    elif x2 >= L and v2 > 0:
        v2, apa = -v2, "bola 2 dinding"
    if apa:
        kejadian += 1
        print(f"{apa:<15} energi {E():.3f}  momentum {P():6.3f}")`,
      keluaran: `awal    energi 6.000  momentum  0.000
bertumbukan     energi 6.000  momentum  0.000
bola 1 dinding  energi 6.000  momentum  6.000
bola 2 dinding  energi 6.000  momentum  0.000
bertumbukan     energi 6.000  momentum  0.000
bola 2 dinding  energi 6.000  momentum -6.000`,
      catatan: `Energinya tetap di semua kejadian. Momentumnya tetap saat kedua bola bertumbukan, tetapi berubah setiap kali **dinding** ikut campur.

Momentumnya tidak hilang. Dindingnya yang menerima, dan karena menempel ke Bumi, geraknya terlalu kecil untuk terlihat. Hukum kekekalan hanya berlaku kalau **semua** benda yang terlibat dihitung.`
    },
    {
      petunjuk: 'Bandingkan energi yang masuk dan keluar dalam sehari, dalam Wh.',
      jawab: `- Masuk: 5 W × 4 jam = 20 Wh. Dengan kerugian pengisian sekitar 30%, tersisa **14 Wh**
- Keluar: 3,3 V × 0,12 A × 24 jam = **9,5 Wh**

Cukup di hari cerah, dengan sisa sekitar 4,5 Wh. Tetapi satu hari mendung penuh butuh cadangan 9,5 Wh. Untuk bertahan dua hari mendung diperlukan sekitar 19 Wh, yaitu dua sampai tiga sel 18650.

Yang jauh lebih murah daripada memperbesar panel adalah membuat alatnya **tidur**. Dari bagian 4 di contoh kode, tidur 99% waktu memperpanjang umurnya sekitar 100 kali.`
    }
  ]
});

TOPICS.push({
  id: 'fisika1-rotasi',
  judul: 'Rotasi, Torsi & Keseimbangan',
  kategori: 'fisika-1',
  tag: ['kecepatan sudut', 'torsi', 'momen inersia', 'momentum sudut', 'titik berat', 'keseimbangan', 'roda gigi', 'giroskop'],
  ringkas: 'Semua hukum gerak lurus punya kembaran untuk benda berputar. Massa diganti dengan "seberapa jauh massanya dari poros".',

  fungsi: `**Menghitung putaran, gaya puntir, dan apakah sebuah benda akan terguling.**

Terpakai di:

- **Motor dan roda gigi** robot
- **Hard disk**: 7.200 putaran per menit, dengan bit yang lewat di bawah kepala baca
- **Giroskop ponsel** dan penyeimbang drone
- **Merancang dudukan**: rak server, lengan monitor, dan robot yang tidak mudah terguling`,

  feynman: {
    inti: `Dorong pintu di dekat engselnya: berat sekali. Dorong di dekat gagangnya: ringan. Gayanya sama, tetapi **jaraknya dari poros** berbeda. Gaya kali jarak itu disebut **torsi**.

Benda berputar juga punya "kemalasan" sendiri, disebut **momen inersia**. Yang menentukan bukan hanya massanya, melainkan **letak** massanya. Tongkat yang dipegang di tengah mudah diputar, sedangkan yang bebannya di kedua ujung sulit, walaupun beratnya sama.

Kalau tidak ada torsi dari luar, **momentum sudut** tetap. Penari yang merapatkan tangan berputar lebih cepat, karena massanya mendekati poros.

Benda **seimbang** kalau jumlah gaya dan jumlah torsinya sama-sama nol. Ia mulai terguling saat titik beratnya melewati tepi alasnya.`,
    istilah: [
      { awam: 'gaya kali lengan', teknis: 'torsi (τ)' },
      { awam: 'kemalasan untuk berputar', teknis: 'momen inersia (I)' },
      { awam: 'putaran per detik dalam radian', teknis: 'kecepatan sudut (ω)' },
      { awam: 'titik tempat berat seolah berkumpul', teknis: 'titik berat' },
      { awam: 'jumlah putaran yang kekal', teknis: 'momentum sudut (L = Iω)' }
    ],
    uji: [
      'Kenapa gagang pintu dipasang jauh dari engsel?',
      'Kenapa penari yang merapatkan tangan berputar lebih cepat?',
      'Kapan tepatnya sebuah lemari mulai terguling?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung torsi dan rasio gigi, mencari titik berat, dan menentukan sudut guling sebuah robot.',
    alat: ['Penggaris', 'Buku dan koin', 'Benang dengan pemberat', 'Python'],
    langkah: [
      { judul: 'Seimbangkan penggaris', isi: 'Letakkan penggaris di atas pensil. Taruh 1 koin di 10 cm dari poros, lalu cari letak 2 koin di sisi lain. Harusnya 5 cm.' },
      { judul: 'Cari titik berat karton', isi: 'Gantung karton dari satu titik, tarik garis tegak dengan benang berpemberat. Ulangi dari titik lain. Titik beratnya di perpotongan.' },
      { judul: 'Hitung kecepatan roda', isi: `\`ω = 2π × rpm / 60\`, lalu \`v = ω × r\`.` },
      { judul: 'Pilih rasio gigi', isi: 'Rasio 1:48 membagi kecepatan dengan 48 dan mengalikan torsi dengan sekitar 48, dikurangi kerugian gesekan.' },
      { judul: 'Hitung sudut guling', isi: `\`tan θ = (setengah lebar alas) / (tinggi titik berat)\`.` }
    ],
    cek: [
      'Torsi searah dan berlawanan jarum jam sama besar',
      'Satuan sudut sudah radian sebelum dipakai di v = ωr',
      'Sudut guling lebih besar dari tanjakan paling curam yang akan dilalui'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: sudut dari dua sensor',

  konsep: `
**Kembaran gerak lurus dan putar**

| Gerak lurus | Gerak putar | Hubungan |
|---|---|---|
| jarak s | sudut θ (radian) | s = r·θ |
| kecepatan v | kecepatan sudut ω | v = r·ω |
| percepatan a | percepatan sudut α | a = r·α |
| massa m | momen inersia I | I = Σ m·r² |
| gaya F | torsi τ | τ = r·F·sin θ |
| F = m·a | τ = I·α | |
| p = m·v | L = I·ω | |
| ½·m·v² | ½·I·ω² | |

**Momen inersia bentuk yang sering muncul**

| Bentuk | I |
|---|---|
| Cincin tipis | m·r² |
| Silinder pejal | ½·m·r² |
| Bola pejal | ⅖·m·r² |
| Batang, poros di tengah | m·L²/12 |
| Batang, poros di ujung | m·L²/3 |

**Percepatan sentripetal**

Benda yang berputar dengan laju tetap tetap dipercepat **ke pusat**: \`a = v²/r = ω²·r\`. Gaya "terlempar keluar" yang terasa hanyalah tubuhmu yang ingin bergerak lurus.

**Roda gigi**

\`rasio = gigi roda besar / gigi roda kecil\`. Kecepatan dibagi rasio, torsi dikali rasio × efisiensi. Dayanya tidak pernah bertambah.

**Keseimbangan benda tegar**

- \`ΣF = 0\` dan \`Στ = 0\`, dari poros mana pun
- Pilih poros di titik yang gayanya tidak diketahui, supaya gaya itu hilang dari persamaan

**Giroskop ponsel**

Di dalam chip ada massa kecil yang digetarkan. Saat ponsel berputar, massa itu terdorong ke samping (efek Coriolis). Simpangannya diukur dan diubah menjadi kecepatan sudut. Untuk mendapatkan sudut, kecepatannya dijumlahkan terus, sehingga kesalahan kecilnya ikut menumpuk. Karena itu giroskop selalu digabung dengan sensor percepatan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def saring(sudut, gyro, akselero, dt, a=0.98):
    dari_gyro = sudut + gyro * dt          # halus, tetapi melenceng perlahan
    return a * dari_gyro + (1 - a) * akselero   # akselero: berisik, tetapi tidak melenceng`,
      penjelasan: `
Ini **penyaring komplementer**, satu baris yang membuat robot penyeimbang bisa berdiri.

Giroskop bagus untuk perubahan cepat, tetapi kesalahan kecilnya menumpuk. Sensor percepatan tahu arah bawah, tetapi ikut terguncang setiap ada getaran.

Dengan \`a = 0,98\`, setiap langkah memercayai giroskop 98% dan menariknya 2% ke arah sensor percepatan. Dalam waktu singkat yang terlihat adalah giroskop. Dalam jangka panjang penyimpangannya selalu dikoreksi.
`
    }
  ],

  kode: {
    python: String.raw`# Torsi, rasio gigi, hard disk, momentum sudut, guling, dan penyaring sudut
import math
import random
g = 9.8

print("1) Motor kecil: 0,08 kg.cm, 10.000 rpm. Roda jari-jari 3,3 cm, efisiensi gigi 60%")
for rasio in (1, 48, 120):
    rpm, torsi = 10000 / rasio, 0.08 * rasio * (0.6 if rasio > 1 else 1)
    v = rpm * 2 * math.pi / 60 * 0.033
    print(f"   rasio 1:{rasio:<4} {rpm:7.0f} rpm, {v:6.2f} m/s, torsi {torsi:5.2f} kg.cm")

print("\n2) Hard disk 7.200 rpm")
w = 7200 * 2 * math.pi / 60
for r in (1.5, 4.6):
    print(f"   lintasan {r} cm: {w * r / 100:5.1f} m/s ({w * r / 100 * 3.6:.0f} km/jam), percepatan {w * w * r / 100 / g:.0f} g")
print(f"   rata-rata menunggu setengah putaran: {0.5 * 60000 / 7200:.2f} ms")

print("\n3) Menggelinding dari ketinggian 1 m, siapa paling cepat?")
for nama, k in (("balok tanpa gesekan", 0), ("bola pejal", 0.4), ("silinder pejal", 0.5), ("cincin", 1)):
    print(f"   {nama:<20} {math.sqrt(2 * g / (1 + k)):.2f} m/s")

print("\n4) Penari: tangan terbuka 4,0 kg.m2 pada 1,5 putaran/s, dirapatkan 1,6 kg.m2")
w2 = 4.0 * 1.5 / 1.6
print(f"   menjadi {w2:.2f} putaran/s, energi putar {1.6 * w2 ** 2 / (4.0 * 1.5 ** 2):.1f} kali semula")

print("\n5) Sudut guling robot dengan lebar alas 14 cm")
for t in (4, 8, 15):
    print(f"   titik berat {t:>2} cm: {math.degrees(math.atan(7 / t)):.0f} derajat")

print("\n6) Sudut robot sebenarnya 5 derajat dan diam, sesudah 60 detik")
random.seed(1)
gyro_saja, gabung, akhir = 5.0, 5.0, []
for _ in range(6000):
    gyro = 0.05 + random.gauss(0, 0.3)          # meleset tetap 0,05 derajat/s
    aks = 5 + random.gauss(0, 2)                # berisik, rata-ratanya benar
    gyro_saja += gyro * 0.01
    gabung = 0.98 * (gabung + gyro * 0.01) + 0.02 * aks
    akhir.append((abs(aks - 5), abs(gyro_saja - 5), abs(gabung - 5)))
for i, nama in enumerate(("sensor percepatan saja", "giroskop saja", "digabung")):
    print(f"   {nama:<23} galat rata-rata 10 detik terakhir {sum(x[i] for x in akhir[-1000:]) / 1000:.2f} derajat")`
  },

  output: `1) Motor kecil: 0,08 kg.cm, 10.000 rpm. Roda jari-jari 3,3 cm, efisiensi gigi 60%
   rasio 1:1      10000 rpm,  34.56 m/s, torsi  0.08 kg.cm
   rasio 1:48       208 rpm,   0.72 m/s, torsi  2.30 kg.cm
   rasio 1:120       83 rpm,   0.29 m/s, torsi  5.76 kg.cm

2) Hard disk 7.200 rpm
   lintasan 1.5 cm:  11.3 m/s (41 km/jam), percepatan 870 g
   lintasan 4.6 cm:  34.7 m/s (125 km/jam), percepatan 2668 g
   rata-rata menunggu setengah putaran: 4.17 ms

3) Menggelinding dari ketinggian 1 m, siapa paling cepat?
   balok tanpa gesekan  4.43 m/s
   bola pejal           3.74 m/s
   silinder pejal       3.61 m/s
   cincin               3.13 m/s

4) Penari: tangan terbuka 4,0 kg.m2 pada 1,5 putaran/s, dirapatkan 1,6 kg.m2
   menjadi 3.75 putaran/s, energi putar 2.5 kali semula

5) Sudut guling robot dengan lebar alas 14 cm
   titik berat  4 cm: 60 derajat
   titik berat  8 cm: 41 derajat
   titik berat 15 cm: 25 derajat

6) Sudut robot sebenarnya 5 derajat dan diam, sesudah 60 detik
   sensor percepatan saja  galat rata-rata 10 detik terakhir 1.60 derajat
   giroskop saja           galat rata-rata 10 detik terakhir 2.75 derajat
   digabung                galat rata-rata 10 detik terakhir 0.13 derajat`,

  proyek: [
    {
      nama: 'Data mesin motor dan traktor (Responsi 2 Praktikum PBO)',
      isi: `Di responsi PBO, atribut \`tenagaHP\` kuisi 125 untuk Honda Supra X 125 dan 250 untuk Yamaha R25. Angka itu sebenarnya isi silinder dalam cc, bukan tenaga. Traktornya kuisi 520 HP, padahal model itu bertenaga sekitar 52 HP.

Fisika bisa menangkap kesalahan seperti itu sebelum dosen menangkapnya. Tenaga = torsi × kecepatan sudut. Motor bebek 125 cc bertorsi sekitar 9 N·m pada 6.000 rpm, jadi tenaganya 9 × 628 = 5.700 W, atau sekitar **8 HP**. Angka 125 HP mustahil.

Kalau kelasnya kutulis lagi, aku akan menyimpan torsi dan putaran, lalu **menghitung** tenaganya di sebuah method. Dengan begitu tidak mungkin ada objek yang ketiga angkanya saling bertentangan.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memakai rpm langsung di v = ω·r.', kenapa: 'ω harus dalam radian per detik. Hasilnya meleset hampir sepuluh kali.', benar: 'Kalikan rpm dengan 2π/60 lebih dulu.' },
    { salah: 'Mengira roda gigi menambah daya.', kenapa: 'Torsi naik karena kecepatannya turun, dan sebagian hilang karena gesekan.', benar: 'Hitung dayanya dulu, baru bagi antara torsi dan kecepatan.' },
    { salah: 'Menaruh baterai di bagian paling atas robot.', kenapa: 'Titik beratnya naik, sehingga robotnya mudah terguling saat mengerem.', benar: 'Taruh benda paling berat paling rendah.' },
    { salah: 'Menghitung torsi dari jarak lurus tanpa memperhatikan arah gaya.', kenapa: 'Hanya bagian gaya yang tegak lurus lengan yang memutar.', benar: 'Pakai r·F·sin θ, atau ukur jarak tegak lurus dari poros ke garis gaya.' }
  ],

  analogi: `Bayangkan **jungkat-jungkit**.

Anak kecil bisa mengangkat orang dewasa kalau ia duduk jauh di ujung dan orang dewasanya dekat poros. Yang dibandingkan bukan beratnya, melainkan **berat kali jarak**. Itulah torsi.

Sekarang putar jungkat-jungkit itu seperti baling-baling. Kalau kedua anak duduk di ujung, memulai dan menghentikannya sama-sama sulit. Kalau keduanya merapat ke tengah, mudah. Itulah **momen inersia**.`,

  latihan: [
    'Kunci inggris sepanjang 25 cm ditekan 80 N tegak lurus di ujungnya. Berapa torsinya? Berapa kalau ditekan miring 30° dari gagangnya?',
    'Lengan monitor sepanjang 40 cm menahan monitor 4,5 kg di ujungnya, dan lengannya sendiri 1 kg. Berapa torsi di pangkalnya?',
    'Rak setinggi 1,8 m dengan alas 60 cm punya titik berat di 1,2 m. Pada kemiringan berapa ia terguling? Bagaimana kalau alat beratnya dipindah sehingga titik beratnya 0,6 m?',
    'Buat program yang menghitung titik berat robot dari beberapa bagian, lalu uji pengaruh memindahkan baterainya.',
    'Drone empat baling-baling memutar dua baling-baling searah jarum jam dan dua berlawanan. Kenapa?'
  ],
  kunci: [
    {
      petunjuk: 'τ = r·F·sin θ, dengan θ sudut antara lengan dan gaya.',
      jawab: `**Tegak lurus**: 0,25 × 80 × sin 90° = **20 N·m**

**Miring 30°**: 0,25 × 80 × sin 30° = **10 N·m**

Setengah tenagamu terbuang untuk menarik kuncinya memanjang, bukan memutarnya.`
    },
    {
      petunjuk: 'Berat lengan bekerja di tengahnya, bukan di ujungnya.',
      jawab: `- Monitor: 4,5 × 9,8 × 0,40 = 17,64 N·m
- Lengan: 1 × 9,8 × 0,20 = 1,96 N·m

Total **19,6 N·m**.

Menekuk lengannya sehingga monitornya hanya 20 cm dari pangkal mengurangi bagian terbesarnya menjadi separuh. Itu sebabnya spesifikasi lengan monitor selalu menyebut beban pada jarak terjauh.`
    },
    {
      petunjuk: 'Setengah lebar alas dibagi tinggi titik berat.',
      jawab: `- Titik berat 1,2 m: tan θ = 30 / 120 → **14°**
- Titik berat 0,6 m: tan θ = 30 / 60 → **26,6°**

Karena itu aturan memasang rak: alat paling berat, seperti UPS dan penyimpanan, ditaruh **paling bawah**. Rak juga dibaut ke lantai, karena menarik satu server keluar memindahkan titik berat ke depan.`
    },
    {
      petunjuk: 'Titik berat = jumlah (massa × posisi) dibagi massa total, untuk setiap sumbu.',
      bahasa: 'python',
      kode: `import math
def titik_berat(bagian):
    m = sum(b[1] for b in bagian)
    return m, [sum(b[1] * b[2 + i] for b in bagian) / m for i in (0, 1)]

rangka = [("rangka", 0.4, 0, 4), ("motor", 0.3, -5, 3), ("papan", 0.1, 2, 9)]
print("letak baterai      titik berat x, y   guling saat mengerem")
for nama, x, y in (("atas belakang", -4, 12), ("bawah belakang", -4, 3), ("bawah tengah", 0, 3)):
    m, (cx, cy) = titik_berat(rangka + [("baterai", 0.35, x, y)])
    depan = 8 - cx                              # roda depan di x = 8 cm
    print(f"{nama:<16}   {cx:5.2f}, {cy:5.2f} cm   {depan / cy * 9.8:5.1f} m/s2")`,
      keluaran: `letak baterai      titik berat x, y   guling saat mengerem
atas belakang      -2.35,  6.61 cm    15.3 m/s2
bawah belakang     -2.35,  3.87 cm    26.2 m/s2
bawah tengah       -1.13,  3.87 cm    23.1 m/s2`,
      catatan: `Kolom terakhir adalah perlambatan terbesar sebelum roda belakangnya terangkat. Memindahkan baterai dari atas ke bawah menaikkannya sekitar 70%, tanpa menambah komponen apa pun.

Baris ketiga menunjukkan bahwa maju-mundurnya juga berpengaruh. Baterai yang digeser ke tengah membuat titik beratnya lebih dekat ke roda depan, sehingga robotnya lebih mudah terjungkal ke depan.`
    },
    {
      petunjuk: 'Apa yang terjadi pada badan drone kalau motornya memutar baling-baling?',
      jawab: `Hukum ketiga Newton berlaku juga untuk putaran. Motor memutar baling-baling searah jarum jam, dan baling-baling memutar **badan** drone berlawanan arah. Kalau keempatnya searah, badannya berputar terus.

Dengan dua pasang yang berlawanan, torsi reaksinya saling meniadakan.

Drone berbelok justru dengan memanfaatkan hal itu: percepat sedikit pasangan yang searah jarum jam dan perlambat pasangan lainnya. Daya angkat totalnya tetap, tetapi torsinya tidak lagi seimbang, sehingga badannya berputar. Helikopter menyelesaikan masalah yang sama dengan baling-baling ekor.`
    }
  ]
});

TOPICS.push({
  id: 'fisika1-fluida',
  judul: 'Fluida & Tekanan',
  kategori: 'fisika-1',
  tag: ['tekanan', 'hidrostatis', 'Archimedes', 'kontinuitas', 'Bernoulli', 'debit', 'pendingin cair', 'sensor tekanan'],
  ringkas: 'Air dan udara sama-sama fluida. Tekanan, daya apung, dan aliran menjelaskan sensor ketinggian air, kipas laptop, dan pompa akuarium.',

  fungsi: `**Menghitung tekanan, daya apung, dan aliran air atau udara.**

Terpakai di:

- **Sensor tinggi air** untuk tandon, kolam, dan peringatan banjir
- **Pendingin komputer**: aliran udara kipas dan pendingin cair
- **Barometer ponsel**: memperkirakan lantai gedung dari tekanan udara
- **Pompa dan pipa** di akuakultur dan hidroponik`,

  feynman: {
    inti: `**Tekanan** adalah gaya yang dibagi luas. Orang yang sama menekan lantai lebih kuat dengan hak sepatu yang runcing daripada sepatu datar.

Di dalam air, makin **dalam** makin besar tekanannya, karena air di atasnya makin banyak. Bentuk wadahnya tidak berpengaruh, hanya kedalamannya.

Benda terapung karena air di bawahnya menekan lebih kuat daripada air di atasnya. Besarnya dorongan itu sama dengan **berat air yang tersingkir**.

Kalau pipa menyempit, airnya mengalir lebih cepat, karena jumlah air yang lewat setiap detik harus sama. Di tempat yang lebih cepat itu, tekanannya justru **lebih rendah**.`,
    istilah: [
      { awam: 'gaya per luas', teknis: 'tekanan (pascal)' },
      { awam: 'tekanan karena kedalaman', teknis: 'tekanan hidrostatis (ρgh)' },
      { awam: 'dorongan ke atas dari fluida', teknis: 'gaya apung Archimedes' },
      { awam: 'volume yang lewat setiap detik', teknis: 'debit (Q)' },
      { awam: 'cepat berarti tekanan rendah', teknis: 'prinsip Bernoulli' }
    ],
    uji: [
      'Kenapa bendungan dibuat lebih tebal di bagian bawah?',
      'Kenapa kapal baja bisa terapung sedangkan paku baja tenggelam?',
      'Kenapa kipas yang ditutup rapat tidak mendinginkan apa pun walaupun berputar kencang?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengubah bacaan sensor tekanan menjadi tinggi air, menghitung debit pompa, dan memperkirakan aliran udara untuk mendinginkan alat.',
    alat: ['Botol plastik berlubang', 'Gelas ukur dan jam', 'Ponsel dengan barometer kalau ada', 'Python'],
    langkah: [
      { judul: 'Lubangi botol di tiga ketinggian', isi: 'Isi penuh, lalu amati. Pancaran dari lubang terbawah paling deras, karena tekanannya paling besar.' },
      { judul: 'Ukur debit keran', isi: 'Tampung selama 10 detik, baca volumenya, bagi 10. Hasilnya liter per detik.' },
      { judul: 'Hitung kecepatan di pipa', isi: 'Debit dibagi luas penampang. Ubah semua ke meter dulu.' },
      { judul: 'Baca sensor tekanan', isi: 'Tinggi air = (tekanan di dasar − tekanan udara) / (1.000 × 9,8). Selalu kurangi tekanan udaranya.' },
      { judul: 'Naiki tangga dengan barometer', isi: 'Tekanan turun sekitar 0,12 hPa setiap naik satu meter. Hitung tinggi satu lantai.' }
    ],
    cek: [
      'Tekanan udara sudah dikurangkan dari bacaan sensor',
      'Debit yang masuk sama dengan debit yang keluar',
      'Satuan luas dalam meter persegi, bukan sentimeter persegi'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: dari sensor ke tinggi air',

  konsep: `
**Tekanan**

- \`P = F / A\`, satuannya pascal (N/m²). 1 atmosfer = 101.325 Pa = 1.013 hPa
- Hidrostatis: \`P = P0 + ρ·g·h\`. Setiap 10 m air menambah kira-kira 1 atmosfer
- **Pascal**: tekanan yang diberikan di satu titik fluida tertutup diteruskan sama besar ke semua titik. Itulah rem hidrolik: gaya kecil di luasan kecil menjadi gaya besar di luasan besar

**Archimedes**

\`F apung = ρ fluida × g × volume tercelup\`

| Keadaan | Syarat |
|---|---|
| Terapung | massa jenis benda < fluida |
| Melayang | sama |
| Tenggelam | massa jenis benda > fluida |

Bagian yang tercelup = ρ benda / ρ fluida. Es di air laut tercelup sekitar 90%.

**Fluida mengalir**

- Kontinuitas: \`A1·v1 = A2·v2\`
- Bernoulli: \`P + ½·ρ·v² + ρ·g·h = tetap\`, untuk fluida tanpa gesekan pada satu garis aliran
- Torricelli: air keluar dari lubang sedalam h dengan \`v = √(2gh)\`

**Yang tidak dihitung Bernoulli: gesekan**

Di pipa sungguhan tekanan turun sepanjang aliran. Untuk aliran tenang (laminer), penurunannya berbanding terbalik dengan **pangkat empat** diameter. Pipa setengah diameter butuh tekanan 16 kali lebih besar.

**Aliran udara untuk mendinginkan**

\`P = ρ × Q × c × ΔT\`. Dengan udara, \`Q (m³/s) ≈ daya / (1.200 × ΔT)\`. Kipas selalu punya dua angka: aliran saat bebas dan tekanan saat ditutup. Di dalam casing, nilainya ada di antara keduanya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def tinggi_air(p_dasar_pa, p_udara_pa, rho=1000):
    return (p_dasar_pa - p_udara_pa) / (rho * 9.8)

tinggi_air(114050, 101300)   # 1.301 m
tinggi_air(114050, 100300)   # 1.403 m : udara turun 10 hPa saat mau hujan`,
      penjelasan: `
Dua baris terakhir memperlihatkan jebakan sensor tekanan yang ditenggelamkan. Tekanan udara berubah 10 sampai 20 hPa menurut cuaca, dan itu setara dengan **10 sampai 20 cm air**.

Kalau tekanan udaranya dianggap tetap, tandonmu tampak naik-turun sendiri. Pemecahannya: pasang barometer kedua di atas air, atau pakai sensor yang punya selang ventilasi ke udara.

Air laut lebih berat, sekitar 1.025 kg/m³. Untuk tambak, ganti nilai \`rho\`-nya.
`
    }
  ],

  kode: {
    python: String.raw`# Sensor tinggi air, daya apung, pipa, pengosongan tandon, dan kipas
import math
g = 9.8

print("1) Sensor di dasar kolam membaca 114.050 Pa")
for cuaca, p0 in (("udara 1013 hPa", 101300), ("udara 1003 hPa", 100300)):
    print(f"   {cuaca}: tinggi air tawar {(114050 - p0) / (1000 * g):.3f} m, air laut {(114050 - p0) / (1025 * g):.3f} m")

print("\n2) Barometer ponsel: tekanan 1013,25 hPa di lantai dasar")
for tinggi in (3.5, 35, 100):
    p = 1013.25 * math.exp(-tinggi * 0.029 * g / (8.314 * 300))
    print(f"   naik {tinggi:>5} m: {p:.2f} hPa (turun {1013.25 - p:.2f})")

print("\n3) Rakit sensor 2,5 kg dengan pelampung pipa, diameter 11 cm panjang 60 cm")
v = math.pi * 0.055 ** 2 * 0.6
print(f"   volume satu pipa {v * 1000:.2f} liter, mengangkat {v * 1000:.2f} kg")
for n in (1, 2):
    muat = n * v * 1000 - 2.5
    print(f"   {n} pipa: {'terapung, tercelup ' + format(2.5 / (n * v * 1000), '.0%') if muat > 0 else 'tidak terapung'}, sisa daya angkat {muat:.2f} kg")

print("\n4) Pompa 20 liter/menit")
Q = 20 / 1000 / 60
for d in (25, 16, 8):
    kec = Q / (math.pi * (d / 2000) ** 2)
    re = 1000 * kec * d / 1000 / 0.001
    print(f"   pipa {d:>2} mm: {kec:.2f} m/s, bilangan Reynolds {re:,.0f} ({'turbulen' if re > 4000 else 'tenang'})")

print("\n5) Mengosongkan tandon 1 m lewat lubang 2 cm (luas alas 1 m2)")
h, t, dt = 1.0, 0.0, 0.5
A = math.pi * 0.01 ** 2 * 0.62                 # 0,62: pancaran menyempit
batas = [0.75, 0.5, 0.25, 0.01]
while batas:
    h -= A * math.sqrt(2 * g * max(h, 0)) * dt
    t += dt
    if h <= batas[0]:
        print(f"   tinggal {batas.pop(0) * 100:>4.0f} cm pada {t / 60:5.1f} menit")

print("\n6) Aliran udara untuk membuang panas, udara boleh naik 10 derajat")
for nama, w in (("laptop 60 W", 60), ("PC 400 W", 400), ("rak server 8 kW", 8000)):
    q = w / (1.2 * 1005 * 10)
    print(f"   {nama:<16} {q * 1000:6.1f} liter/s = {q * 2118.9:6.1f} CFM")`
  },

  output: `1) Sensor di dasar kolam membaca 114.050 Pa
   udara 1013 hPa: tinggi air tawar 1.301 m, air laut 1.269 m
   udara 1003 hPa: tinggi air tawar 1.403 m, air laut 1.369 m

2) Barometer ponsel: tekanan 1013,25 hPa di lantai dasar
   naik   3.5 m: 1012.85 hPa (turun 0.40)
   naik    35 m: 1009.22 hPa (turun 4.03)
   naik   100 m: 1001.77 hPa (turun 11.48)

3) Rakit sensor 2,5 kg dengan pelampung pipa, diameter 11 cm panjang 60 cm
   volume satu pipa 5.70 liter, mengangkat 5.70 kg
   1 pipa: terapung, tercelup 44%, sisa daya angkat 3.20 kg
   2 pipa: terapung, tercelup 22%, sisa daya angkat 8.90 kg

4) Pompa 20 liter/menit
   pipa 25 mm: 0.68 m/s, bilangan Reynolds 16,977 (turbulen)
   pipa 16 mm: 1.66 m/s, bilangan Reynolds 26,526 (turbulen)
   pipa  8 mm: 6.63 m/s, bilangan Reynolds 53,052 (turbulen)

5) Mengosongkan tandon 1 m lewat lubang 2 cm (luas alas 1 m2)
   tinggal   75 cm pada   5.2 menit
   tinggal   50 cm pada  11.3 menit
   tinggal   25 cm pada  19.3 menit
   tinggal    1 cm pada  34.8 menit

6) Aliran udara untuk membuang panas, udara boleh naik 10 derajat
   laptop 60 W         5.0 liter/s =   10.5 CFM
   PC 400 W           33.2 liter/s =   70.3 CFM
   rak server 8 kW   663.3 liter/s = 1405.6 CFM`,

  proyek: [
    {
      nama: 'CMS situs perusahaan pertanian presisi (proyek RPL Waterfall kelompok)',
      isi: `Di mata kuliah RPL, kelompokku merancang CMS untuk situs perusahaan pertanian presisi. Yang kami rancang hanya situsnya: konten halaman, katalog produk, rilis media, dan data calon pelanggan. Alat yang dijual perusahaan seperti itu bekerja dengan fisika di topik ini.

Contohnya sensor tinggi air di saluran irigasi. Kalau halaman produk hanya menulis "akurasi 1 cm", pembaca yang paham akan bertanya: apakah tekanan udaranya dikoreksi? Bagian 1 di atas menunjukkan selisihnya bisa **10 cm** hanya karena cuaca.

Pelajarannya untuk pembuat situs: kolom spesifikasi di CMS sebaiknya tidak hanya satu kotak teks bebas. Rentang ukur, ketelitian, dan syaratnya perlu kolom sendiri, supaya angka yang tampil bisa dipertanggungjawabkan.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengira tekanan bergantung pada banyaknya air.', kenapa: 'Yang menentukan hanya kedalaman dan massa jenis. Pipa tipis setinggi 10 m menekan sama kuat dengan kolam sedalam 10 m.', benar: 'Pakai ρ·g·h.' },
    { salah: 'Menganggap tekanan udara tetap.', kenapa: 'Perubahan cuaca setara dengan belasan sentimeter air.', benar: 'Ukur tekanan udara di waktu yang sama, lalu kurangkan.' },
    { salah: 'Memakai Bernoulli untuk pipa panjang dan sempit.', kenapa: 'Gesekan di dinding pipa tidak dihitung, sehingga hasilnya terlalu optimis.', benar: 'Tambahkan kehilangan tekanan, atau pakai grafik pompa dan pipa.' },
    { salah: 'Membandingkan kipas hanya dari CFM.', kenapa: 'Angka itu diukur tanpa hambatan. Lewat radiator atau saringan debu, alirannya turun jauh.', benar: 'Lihat juga tekanan statisnya.' }
  ],

  analogi: `Bayangkan **antrean masuk stadion**.

**Kontinuitas**: jumlah orang yang masuk lorong setiap menit sama dengan yang keluar. Kalau lorongnya menyempit, orang harus berjalan lebih cepat.

**Bernoulli**: di lorong yang sempit itu orang bergerak cepat ke depan dan saling berdesakan ke samping lebih sedikit. Dinding lorong ditekan lebih lemah.

**Tekanan hidrostatis** seperti tumpukan orang di piramida manusia: yang paling bawah menahan semuanya, berapa pun lebar piramidanya di atas.`,

  latihan: [
    'Berapa tekanan total di dasar kolam ikan sedalam 1,5 m? Berapa gaya air pada penutup lubang berdiameter 10 cm di dasarnya?',
    'Rakit sensor bermassa 3 kg harus terapung dengan paling banyak 60% pelampungnya tercelup. Berapa volume pelampung yang dibutuhkan?',
    'Pipa 25 mm bercabang menjadi dua pipa 16 mm. Air masuk 1 m/s. Berapa kecepatan di setiap cabang?',
    'Buat program yang mengubah data sensor tekanan dasar dan tekanan udara menjadi tinggi air, lalu bandingkan dengan yang tidak dikoreksi.',
    'Kenapa cairan bisa mendinginkan prosesor dengan selang sekecil itu, sedangkan udara butuh kipas besar? Bandingkan dengan angka.'
  ],
  kunci: [
    {
      petunjuk: 'Tekanan total memakai tekanan udara, tetapi gaya bersih pada penutup tidak.',
      jawab: `Total: 101.325 + 1.000 × 9,8 × 1,5 = **116.025 Pa**

Luas penutup: π × 0,05² = 0,00785 m². Gaya dari air: 14.700 × 0,00785 = **115 N**, seperti beban hampir 12 kg.

Tekanan udaranya tidak ikut dihitung, karena ia menekan dari kedua sisi kalau sisi lain penutupnya terbuka ke udara. Itu sebabnya sumbat kolam sulit ditarik saat penuh dan mudah saat kosong.`
    },
    {
      petunjuk: 'Air yang tersingkir harus seberat rakitnya.',
      jawab: `3 kg air = 3 liter tersingkir. Kalau itu 60% dari volume pelampung: 3 / 0,6 = **5 liter**.

Sisa 40% adalah cadangan 2 kg, untuk alat tambahan, lumut yang menempel, dan ombak. Tanpa cadangan, satu burung yang hinggap sudah menenggelamkannya.`
    },
    {
      petunjuk: 'Debit yang masuk terbagi dua. Bandingkan luasnya lewat kuadrat diameter.',
      jawab: `v cabang = 1 × 25² / (2 × 16²) = 625 / 512 = **1,22 m/s**

Dua pipa 16 mm punya luas gabungan **lebih kecil** daripada satu pipa 25 mm, walaupun 16 + 16 lebih dari 25. Yang berlaku adalah kuadratnya. Untuk mempertahankan kecepatan, diameter setiap cabang harus 25 / √2 = 17,7 mm.`
    },
    {
      petunjuk: 'Kurangi setiap bacaan dengan tekanan udara pada waktu yang sama.',
      bahasa: 'python',
      kode: `dasar = [111100, 111050, 110600, 110400, 110900, 111400]
udara = [101300, 101250, 100800, 100500, 100900, 101200]
print("jam  dikoreksi  tanpa koreksi")
a, b = [], []
for j, (d, u) in enumerate(zip(dasar, udara)):
    x, y = (d - u) / 9800, (d - 101325) / 9800
    a.append(x)
    b.append(y)
    print(f"{j * 4:>2}   {x:.3f} m    {y:.3f} m")
print(f"rentang: {100 * (max(a) - min(a)):.1f} cm dan {100 * (max(b) - min(b)):.1f} cm")`,
      keluaran: `jam  dikoreksi  tanpa koreksi
 0   1.000 m    0.997 m
 4   1.000 m    0.992 m
 8   1.000 m    0.946 m
12   1.010 m    0.926 m
16   1.020 m    0.977 m
20   1.041 m    1.028 m
rentang: 4.1 cm dan 10.2 cm`,
      catatan: 'Yang dikoreksi menunjukkan air naik perlahan sampai 4 cm. Yang tidak dikoreksi menunjukkan air **turun 7 cm lalu naik lagi 10 cm**. Kalau alarmnya memakai kolom kedua, ia berbunyi karena mendung, bukan karena banjir.'
    },
    {
      petunjuk: 'Bandingkan panas yang dibawa satu liter air dan satu liter udara untuk kenaikan suhu yang sama.',
      jawab: `| | Massa 1 liter | Panas per derajat |
|---|---|---|
| Air | 1 kg | 4.186 J |
| Udara | 1,2 g | 1,2 J |

Satu liter air membawa panas sekitar **3.500 kali** lebih banyak.

Untuk 150 W dengan kenaikan 5 derajat: air cukup 0,43 liter per menit, sedangkan udara butuh 25 liter per **detik**.

Tetapi panasnya tetap harus dibuang ke ruangan. Pendingin cair hanya **memindahkan** panas dari chip kecil ke radiator yang luas. Di radiator itu, kipas besar tetap diperlukan.`
    }
  ]
});

TOPICS.push({
  id: 'fisika1-termo',
  judul: 'Suhu, Kalor & Termodinamika',
  kategori: 'fisika-1',
  tag: ['kalor', 'kapasitas kalor', 'konduksi', 'konveksi', 'radiasi', 'resistansi termal', 'gas ideal', 'entropi', 'pendingin'],
  ringkas: 'Panas mengalir dari yang panas ke yang dingin, dan lajunya bisa dihitung seperti arus listrik. Dari situ ketahuan heatsink sebesar apa yang kamu butuhkan.',

  fungsi: `**Memperkirakan suhu alat elektronik dan memilih cara mendinginkannya.**

Terpakai di:

- **Memilih heatsink** untuk regulator, transistor, dan prosesor
- **Pusat data**: pendinginan memakan sebagian besar listrik di luar servernya
- **Sensor suhu**: kenapa bacaannya terlambat beberapa detik
- **Memahami batas** laptop yang melambat saat panas`,

  feynman: {
    inti: `**Suhu** menunjukkan seberapa kencang partikel bergetar. **Kalor** adalah energi yang berpindah karena perbedaan suhu. Secangkir kopi lebih panas dari kolam renang, tetapi kolamnya menyimpan jauh lebih banyak energi.

Panas berpindah dengan tiga cara:

- **Konduksi**: lewat sentuhan, seperti sendok di sup panas
- **Konveksi**: dibawa udara atau air yang bergerak
- **Radiasi**: lewat cahaya, seperti hangatnya matahari

Aliran panas mirip aliran listrik. Beda suhu adalah tegangannya, daya adalah arusnya, dan bahan yang dilewati adalah hambatannya. Karena itu suhu chip bisa dihitung dengan "hukum Ohm" untuk panas.

Ada dua aturan yang tidak bisa dilanggar: energi tidak hilang, dan panas tidak mengalir sendiri dari dingin ke panas. AC bisa melakukannya hanya karena diberi listrik.`,
    istilah: [
      { awam: 'energi untuk menaikkan 1 kg sebesar 1 derajat', teknis: 'kalor jenis (c)' },
      { awam: 'hambatan terhadap aliran panas', teknis: 'resistansi termal (derajat per watt)' },
      { awam: 'batas suhu di dalam chip', teknis: 'suhu sambungan (junction temperature)' },
      { awam: 'energi tidak hilang', teknis: 'hukum pertama termodinamika' },
      { awam: 'panas mengalir ke yang dingin', teknis: 'hukum kedua termodinamika' }
    ],
    uji: [
      'Kenapa lantai keramik terasa lebih dingin daripada karpet, padahal suhunya sama?',
      'Kenapa pasta termal diperlukan di antara dua logam yang sudah menempel?',
      'Kenapa membuka pintu kulkas tidak mendinginkan dapur?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung suhu chip dari dayanya, memilih heatsink, dan mengukur tetapan waktu sebuah sensor suhu.',
    alat: ['Termometer digital atau sensor suhu', 'Gelas air hangat', 'Jam', 'Python', 'Program pemantau suhu di laptop'],
    langkah: [
      { judul: 'Susun rantai panasnya', isi: 'Tulis urutannya: chip → kemasan → pasta → heatsink → udara. Setiap panah punya resistansi dalam derajat per watt.' },
      { judul: 'Jumlahkan', isi: 'Suhu chip = suhu ruang + daya × jumlah resistansi. Bandingkan dengan batas di lembar data.' },
      { judul: 'Cari heatsink-nya', isi: 'Balik rumusnya: resistansi yang tersisa = (batas − ruang) / daya − resistansi lain.' },
      { judul: 'Ukur tetapan waktu', isi: 'Pindahkan sensor dari udara ke air hangat, catat tiap 5 detik. Tetapan waktunya adalah saat perubahannya mencapai 63%.' },
      { judul: 'Amati laptopmu', isi: 'Jalankan pekerjaan berat 5 menit sambil memantau suhu dan frekuensi prosesor. Cari titik saat frekuensinya mulai turun.' }
    ],
    cek: [
      'Suhu chip dihitung pada suhu ruang terburuk, bukan 25 derajat',
      'Ada cadangan minimal 20 derajat dari batas lembar data',
      'Sensor diberi waktu sekitar lima kali tetapan waktunya sebelum dibaca'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: suhu dan pelambatan otomatis',

  konsep: `
**Menaikkan suhu dan mengubah wujud**

- \`Q = m·c·ΔT\`
- \`Q = m·L\` untuk mencair atau menguap. Suhunya tetap selama wujudnya berubah

| Bahan | Kalor jenis (J/kg·°C) | Konduktivitas (W/m·°C) |
|---|---|---|
| Air | 4.186 | 0,6 |
| Aluminium | 900 | 235 |
| Tembaga | 385 | 400 |
| Pasta termal | — | 1–12 |
| Udara | 1.005 | 0,026 |

Udara menghantar sekitar 10.000 kali lebih buruk daripada aluminium. Celah udara setipis rambut di bawah heatsink sudah merusak segalanya, dan **itulah** alasan pasta termal dipakai.

**Tiga jalan perpindahan**

- Konduksi: \`P = k·A·ΔT / d\`
- Konveksi: \`P = h·A·ΔT\`. Nilai h sekitar 5–10 untuk udara diam, dan 25–100 dengan kipas
- Radiasi: \`P = ε·σ·A·(T⁴ − T0⁴)\`, suhunya dalam kelvin

**Resistansi termal**

\`T chip = T udara + P × (Rjc + Rcs + Rsa)\`

Rjc dari chip ke kemasan (lembar data), Rcs pasta atau bantalan, dan Rsa dari heatsink ke udara.

**Tetapan waktu**

Suhu mendekati nilai akhirnya secara eksponensial: \`T(t) = T akhir + (T awal − T akhir)·e^(−t/τ)\`, dengan \`τ = R × C\`. Bentuknya sama persis dengan pengisian kapasitor.

**Gas ideal**

\`P·V = n·R·T\`, suhunya dalam kelvin. Gas yang ditekan cepat menjadi panas, dan yang mengembang cepat menjadi dingin. Kulkas dan AC bekerja dengan itu.

**Hukum termodinamika**

- Pertama: \`ΔU = Q − W\`
- Kedua: entropi sistem tertutup tidak pernah berkurang
- Efisiensi mesin panas paling tinggi: \`1 − T dingin / T panas\`, tidak peduli sebagus apa mesinnya
- Pemindah panas (AC): COP = panas yang dipindah / listrik. COP 3 berarti 1 kW listrik memindahkan 3 kW panas
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`suhu += (daya * R - (suhu - ruang)) / (R * C) * dt     # mendekati ruang + daya * R
if suhu > 95:
    daya = max(daya - 1, 15)                            # throttling: turunkan kerja
elif suhu < 90 and daya < 45:
    daya += 1                                           # sudah dingin: naikkan lagi`,
      penjelasan: `
Baris pertama adalah seluruh fisika pendinginan dalam bentuk langkah kecil. Kalau suhunya masih di bawah \`ruang + daya × R\`, ia naik. Kalau di atasnya, ia turun. Makin jauh jaraknya, makin cepat.

Dua \`if\` di bawahnya adalah yang dilakukan laptopmu saat bermain game. Ada **jarak** antara 95 dan 90. Tanpa jarak itu, dayanya naik-turun puluhan kali per detik. Itu disebut histeresis, dan juga dipakai di termostat.

\`R\` turun kalau kipasnya kencang atau debunya dibersihkan. \`C\` menentukan seberapa lama laptop masih terasa cepat sebelum melambat.
`
    }
  ],

  kode: {
    python: String.raw`# Rantai resistansi termal, heatsink, pelambatan, sensor, dan AC
import math

print("1) Regulator 7805: masuk 12 V, keluar 5 V, arus 0,5 A, ruang 40 derajat")
P = (12 - 5) * 0.5
print(f"   daya yang menjadi panas {P:.1f} W dari {12 * 0.5:.0f} W (efisiensi {5 / 12:.0%})")
for nama, R in (("tanpa heatsink (65 derajat/W)", 65), ("heatsink kecil (5 + 1 + 20)", 26), ("heatsink besar (5 + 1 + 8)", 14)):
    t = 40 + P * R
    print(f"   {nama:<31} chip {t:5.1f} derajat {'MELEBIHI BATAS 125' if t > 125 else 'aman'}")

print("\n2) Beda suhu di celah 0,05 mm, prosesor 45 W, luas 1,5 cm2")
for nama, k in (("udara", 0.026), ("pasta biasa", 4), ("pasta bagus", 10), ("tembaga", 400)):
    print(f"   {nama:<12} {45 * 5e-5 / (k * 1.5e-4):7.1f} derajat")

print("\n3) Laptop dengan daya puncak 45 W, ruang 30 derajat")
for nama, R in (("kipas bersih, 1,3 derajat/W", 1.3), ("kipas berdebu, 2,2 derajat/W", 2.2)):
    suhu, daya, dt, catat, turun = 45.0, 45.0, 1.0, [], None
    for t in range(1, 1201):
        suhu += (daya * R - (suhu - 30)) / (R * 60) * dt
        if suhu > 95:
            daya = max(daya - 1, 15)
            turun = turun or t
        elif suhu < 90 and daya < 45:
            daya += 1
        catat.append((suhu, daya))
    print(f"   {nama}: {'mulai melambat detik ke-' + str(turun) if turun else 'tidak pernah melambat'}, "
          f"5 menit terakhir {sum(c[0] for c in catat[-300:]) / 300:.0f} derajat dan {sum(c[1] for c in catat[-300:]) / 300:.0f} W")

print("\n4) Sensor suhu dipindah dari 28 ke 60 derajat, tetapan waktu 8 detik")
for t in (4, 8, 16, 40):
    print(f"   {t:>2} s: terbaca {60 + (28 - 60) * math.exp(-t / 8):.1f}")

print("\n5) AC memindahkan panas 2.600 W")
for cop in (2.5, 3.5):
    print(f"   COP {cop}: listrik {2600 / cop:.0f} W, panas dibuang ke luar {2600 + 2600 / cop:.0f} W")
print(f"   batas teori dari 25 ke 40 derajat: COP {298 / 15:.1f}")`
  },

  output: `1) Regulator 7805: masuk 12 V, keluar 5 V, arus 0,5 A, ruang 40 derajat
   daya yang menjadi panas 3.5 W dari 6 W (efisiensi 42%)
   tanpa heatsink (65 derajat/W)   chip 267.5 derajat MELEBIHI BATAS 125
   heatsink kecil (5 + 1 + 20)     chip 131.0 derajat MELEBIHI BATAS 125
   heatsink besar (5 + 1 + 8)      chip  89.0 derajat aman

2) Beda suhu di celah 0,05 mm, prosesor 45 W, luas 1,5 cm2
   udara          576.9 derajat
   pasta biasa      3.8 derajat
   pasta bagus      1.5 derajat
   tembaga          0.0 derajat

3) Laptop dengan daya puncak 45 W, ruang 30 derajat
   kipas bersih, 1,3 derajat/W: tidak pernah melambat, 5 menit terakhir 88 derajat dan 45 W
   kipas berdebu, 2,2 derajat/W: mulai melambat detik ke-119, 5 menit terakhir 94 derajat dan 29 W

4) Sensor suhu dipindah dari 28 ke 60 derajat, tetapan waktu 8 detik
    4 s: terbaca 40.6
    8 s: terbaca 48.2
   16 s: terbaca 55.7
   40 s: terbaca 59.8

5) AC memindahkan panas 2.600 W
   COP 2.5: listrik 1040 W, panas dibuang ke luar 3640 W
   COP 3.5: listrik 743 W, panas dibuang ke luar 3343 W
   batas teori dari 25 ke 40 derajat: COP 19.9`,

  proyek: [
    {
      nama: 'Situs catatan kuliah ini',
      isi: `Halaman terberat di situs ini adalah **Coba kode**, karena kodenya dijalankan di browser pembaca, bukan di server. Itu keputusan yang memindahkan pekerjaan, dan bersama pekerjaannya berpindah juga **panasnya**.

Kalau seratus orang menjalankan contoh Python bersamaan di server, server itulah yang memanas dan harus didinginkan. Di sini, setiap laptop menanggung bagiannya sendiri selama beberapa detik, lalu dingin lagi.

Bagian 3 di atas menjelaskan kenapa contoh yang singkat selalu terasa cepat. Laptop butuh waktu untuk memanas sebelum melambat. Perulangan yang selesai dalam dua detik tidak pernah sampai ke sana, sedangkan pelatihan model setengah jam pasti sampai.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menghitung suhu dengan ruang 25 derajat.', kenapa: 'Di dalam casing tertutup di siang hari bisa 45 sampai 50 derajat.', benar: 'Pakai suhu terburuk di tempat alatnya bekerja.' },
    { salah: 'Mengoleskan pasta termal tebal-tebal.', kenapa: 'Pasta menghantar jauh lebih buruk daripada logam. Tugasnya hanya mengisi celah.', benar: 'Oleskan setipis mungkin, cukup untuk menutup permukaan.' },
    { salah: 'Memakai derajat Celsius di rumus gas dan radiasi.', kenapa: 'Rumus itu berlaku untuk suhu mutlak. Hasilnya bisa meleset jauh, bahkan negatif.', benar: 'Tambahkan 273,15 lebih dulu.' },
    { salah: 'Membaca sensor suhu segera setelah dipindahkan.', kenapa: 'Sensornya sendiri belum mencapai suhu barunya.', benar: 'Tunggu sekitar lima kali tetapan waktu.' }
  ],

  analogi: `Bayangkan **orang keluar dari gedung bioskop**.

**Daya** adalah banyaknya orang yang keluar dari ruangan setiap menit. **Resistansi termal** adalah sempitnya pintu. **Suhu** adalah kepadatan orang di dalam.

Pintunya berderet: pintu ruangan (kemasan chip), lorong (pasta termal), dan pintu gedung (heatsink). Memperlebar pintu gedung tidak menolong kalau yang macet ternyata lorongnya. Karena itu heatsink besar tanpa pasta termal tetap gagal.`,

  latihan: [
    'Berapa lama ketel 1.000 W mendidihkan 1 liter air dari 28°C? Berapa lama lagi sampai habis menguap (L = 2,26 juta J/kg)?',
    'MOSFET membuang 4 W. Rjc 1,5; bantalan 0,5; ruang 45°C; batas chip 150°C dengan cadangan 25°C. Heatsink berapa derajat per watt yang dibutuhkan?',
    'Kenapa mengganti regulator linear dengan buck converter berefisiensi 90% membuat heatsink bisa dibuang? Hitung untuk 12 V ke 5 V, 0,5 A.',
    'Dari data suhu sensor yang dicelupkan ke air 60°C, tentukan tetapan waktunya dengan program.',
    'Ruang server berisi peralatan 5 kW dengan AC ber-COP 3. Berapa listrik AC-nya, dan apa yang terjadi pada suhu ruangan kalau AC-nya mati?'
  ],
  kunci: [
    {
      petunjuk: 'Q = m·c·ΔT untuk memanaskan, lalu Q = m·L untuk menguapkan.',
      jawab: `**Mendidih**: 1 × 4.186 × 72 = 301.000 J → 301 detik ≈ **5 menit**

**Menguap habis**: 1 × 2.260.000 = 2.260.000 J → 2.260 detik ≈ **38 menit**

Menguapkan butuh 7,5 kali energi untuk mendidihkannya. Itu sebabnya keringat sangat efektif mendinginkan tubuh, dan kenapa heat pipe di laptop memakai cairan yang menguap di sisi panas lalu mengembun di sisi dingin.`
    },
    {
      petunjuk: 'Jatah total = (suhu chip yang diizinkan − ruang) / daya.',
      jawab: `Suhu chip yang diizinkan: 150 − 25 = 125°C

Jatah: (125 − 45) / 4 = 20 derajat per watt

Heatsink: 20 − 1,5 − 0,5 = **18 derajat per watt atau kurang**

Makin **kecil** angkanya makin baik. Katalog heatsink sering membuat bingung karena yang lebih besar badannya punya angka lebih kecil.`
    },
    {
      petunjuk: 'Bandingkan daya yang terbuang pada keluaran yang sama, 2,5 W.',
      jawab: `- Linear: (12 − 5) × 0,5 = **3,5 W** terbuang
- Buck 90%: 2,5 / 0,9 − 2,5 = **0,28 W** terbuang

Dengan 65 derajat per watt tanpa heatsink, buck hanya naik 18 derajat. Yang linear naik 228 derajat, jauh melewati batas.

Harganya: buck menghasilkan derau kecil pada frekuensi pensaklarannya. Untuk ADC yang teliti, sering dipakai keduanya: buck dulu ke 5,5 V, lalu linear ke 5 V.`
    },
    {
      petunjuk: 'Ambil logaritma dari selisih ke suhu akhir. Kemiringannya adalah −1/τ.',
      bahasa: 'python',
      kode: `import math
data = [(0, 28.0), (5, 42.9), (10, 50.9), (15, 55.1), (20, 57.4), (30, 59.2)]
x = [t for t, _ in data]
y = [math.log(60 - s) for _, s in data]
n = len(data)
rx, ry = sum(x) / n, sum(y) / n
m = sum((a - rx) * (b - ry) for a, b in zip(x, y)) / sum((a - rx) ** 2 for a in x)
tau = -1 / m
print(f"tetapan waktu {tau:.2f} s")
for t, s in data:
    print(f"{t:>2} s: diukur {s:.1f}, model {60 + (28 - 60) * math.exp(-t / tau):.1f}")
print(f"tunggu {5 * tau:.0f} s supaya galatnya di bawah 1% dari lonjakannya")`,
      keluaran: `tetapan waktu 8.11 s
 0 s: diukur 28.0, model 28.0
 5 s: diukur 42.9, model 42.7
10 s: diukur 50.9, model 50.7
15 s: diukur 55.1, model 55.0
20 s: diukur 57.4, model 57.3
30 s: diukur 59.2, model 59.2
tunggu 41 s supaya galatnya di bawah 1% dari lonjakannya`,
      catatan: `Mengambil logaritma mengubah kurva menjadi garis lurus, sehingga regresi biasa bisa dipakai. Cara yang sama dipakai untuk mencari tetapan waktu rangkaian RC.

Hati-hati dengan titik terakhir. Saat selisihnya tinggal 0,8 derajat, kesalahan baca 0,1 derajat sudah mengubah logaritmanya banyak.`
    },
    {
      petunjuk: 'Semua listrik peralatan menjadi panas yang harus dipindahkan AC.',
      jawab: `Listrik AC: 5.000 / 3 = **1.667 W**. Totalnya 6.667 W untuk pekerjaan 5.000 W, jadi PUE-nya sekitar 1,33.

Kalau AC mati, di ruangan 4 × 5 × 3 m = 60 m³ ada 72 kg udara. Kenaikannya 5.000 / (72 × 1.005) = 0,07 derajat per **detik**, atau sekitar 4 derajat per menit kalau hanya udaranya yang memanas.

Kenyataannya dinding dan rak ikut menyerap, jadi lebih lambat. Tetapi dalam 10 sampai 20 menit suhunya sudah berbahaya. Karena itu pusat data punya AC cadangan dan server yang mematikan dirinya sendiri.`
    }
  ]
});

TOPICS.push({
  id: 'fisika1-gelombang',
  judul: 'Getaran, Gelombang & Bunyi',
  kategori: 'fisika-1',
  tag: ['gerak harmonik', 'frekuensi', 'resonansi', 'cepat rambat bunyi', 'ultrasonik', 'desibel', 'Doppler', 'gelombang berdiri'],
  ringkas: 'Getaran yang merambat menjadi gelombang. Dari pegas, gitar, sampai sensor jarak ultrasonik, semuanya memakai hubungan yang sama antara frekuensi dan panjang gelombang.',

  fungsi: `**Mengukur jarak dengan bunyi, menghindari getaran yang merusak, dan memahami sinyal audio.**

Terpakai di:

- **Sensor jarak ultrasonik** di robot dan sensor parkir
- **Sonar kapal dan USG**: melihat dengan pantulan bunyi
- **Pengolahan suara**: nada, kekerasan, dan peredam derau
- **Merancang mesin**: menghindari resonansi pada kipas, motor, dan rangka drone`,

  feynman: {
    inti: `Dorong anak di ayunan, lalu biarkan. Ia bolak-balik karena ada yang selalu **menariknya kembali** ke tengah. Semua getaran begitu: pegas, senar gitar, juga gendang telingamu.

**Frekuensi** adalah berapa kali bolak-balik per detik. **Periode** adalah lama satu kali bolak-balik. Ayunan punya kejutan: periodenya hanya bergantung pada panjang talinya, bukan pada berat anaknya.

Kalau getaran itu ditularkan ke sebelahnya, jadilah **gelombang**. Yang merambat adalah **energinya**, bukan bendanya. Lempar batu ke kolam: daun di permukaannya naik-turun, tetapi tidak ikut pergi bersama riak.

Satu rumus untuk semua gelombang: kecepatan = frekuensi × panjang gelombang.

Sekarang dorong ayunan tadi tepat seirama dengan goyangannya. Dorongan kecil pun membuatnya makin tinggi. Itulah **resonansi**, dan hal yang sama bisa mematahkan rangka drone.`,
    istilah: [
      { awam: 'bolak-balik per detik', teknis: 'frekuensi (hertz)' },
      { awam: 'jarak antara dua puncak', teknis: 'panjang gelombang (λ)' },
      { awam: 'simpangan terjauh', teknis: 'amplitudo' },
      { awam: 'dorongan yang tepat seirama', teknis: 'resonansi' },
      { awam: 'nada berubah karena sumbernya bergerak', teknis: 'efek Doppler' }
    ],
    uji: [
      'Kenapa ayunan anak dan orang dewasa berayun dengan waktu yang hampir sama?',
      'Kenapa sirene ambulans terdengar turun nadanya setelah lewat?',
      'Kenapa sensor ultrasonik salah mengukur saat udaranya panas?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengukur jarak dengan pantulan bunyi, mengoreksi suhu, dan menemukan frekuensi alami sebuah benda.',
    alat: ['Ponsel dengan aplikasi penganalisis spektrum', 'Tali dan pemberat', 'Python', 'Opsional: HC-SR04 dan mikrokontroler'],
    langkah: [
      { judul: 'Ukur g dengan bandul', isi: `Gantung pemberat pada tali 1 m. Ukur waktu 20 ayunan, bagi 20. Hitung \`g = 4π²L / T²\`.` },
      { judul: 'Tepuk tangan di depan dinding', isi: 'Dari jarak 50 m, tepuk tangan seirama gemanya. Waktu antar tepukan = 100 m / kecepatan bunyi.' },
      { judul: 'Hitung jarak ultrasonik', isi: 'Jarak = kecepatan × waktu / 2. Dibagi dua karena bunyinya pergi dan kembali.' },
      { judul: 'Koreksi suhunya', isi: `\`v = 331,3 + 0,606 × suhu (°C)\`. Ambil suhunya dari sensor, jangan dianggap tetap.` },
      { judul: 'Lihat spektrumnya', isi: 'Buka aplikasi penganalisis, lalu ketuk gelas berisi air dengan ketinggian berbeda. Puncaknya bergeser.' }
    ],
    cek: [
      'Waktu diukur dari banyak ayunan, lalu dibagi',
      'Hasil jarak sudah dibagi dua',
      'Suhu dimasukkan ke hitungan kecepatan bunyi'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: dari waktu gema ke jarak',

  konsep: `
**Gerak harmonik sederhana**

Gaya kembalinya sebanding dengan simpangan: \`F = −k·x\`. Hasilnya selalu sinus: \`x(t) = A·cos(2πf·t + φ)\`.

| Sistem | Periode |
|---|---|
| Massa pada pegas | 2π·√(m/k) |
| Bandul, simpangan kecil | 2π·√(L/g) |

**Redaman dan resonansi**

Getaran nyata selalu kehilangan energi. Kalau didorong terus pada frekuensi yang mendekati frekuensi alaminya, amplitudonya membesar, dan hanya redaman yang membatasinya. Faktor mutu \`Q\` menunjukkan berapa kali lipat pembesarannya.

**Gelombang**

\`v = f × λ\`

- **Transversal**: getarnya tegak lurus arah rambat (senar, cahaya)
- **Longitudinal**: getarnya searah arah rambat (bunyi)

| Bahan | Cepat rambat bunyi |
|---|---|
| Udara 20°C | 343 m/s |
| Air | sekitar 1.480 m/s |
| Baja | sekitar 5.900 m/s |

**Bunyi**

- Terdengar: 20 Hz sampai 20 kHz. Di atasnya ultrasonik, di bawahnya infrasonik
- Kekerasan dalam desibel: \`L = 10·log10(I / I0)\`. Naik 10 dB berarti energinya **10 kali**, dan terasa kira-kira dua kali lebih keras
- Dua sumber yang sama kuat menambah 3 dB, bukan menggandakan angkanya
- Jarak dua kali lipat mengurangi 6 dB di ruang terbuka

**Doppler**

\`f' = f × v / (v − v sumber)\` saat sumber mendekat. Radar kecepatan dan USG aliran darah memakai pergeseran ini.

**Gelombang berdiri**

Senar yang kedua ujungnya terikat hanya bisa bergetar pada \`f = n·v / 2L\`. Itulah nada dasar dan harmoniknya. Antena dan kabel yang tidak cocok ujungnya punya masalah yang sama.

**Kenapa ultrasonik memakai 40 kHz**

Tidak terdengar, panjang gelombangnya 8,6 mm sehingga bisa memantul dari benda kecil, dan komponennya murah. Makin tinggi frekuensinya makin teliti, tetapi makin cepat diserap udara.
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: String.raw`float jarak_cm(unsigned long gema_us, float suhu_c) {
    if (gema_us == 0 || gema_us > 25000) return -1;   /* tidak ada pantulan */
    float v = 331.3f + 0.606f * suhu_c;               /* m/s */
    return gema_us * v / 20000.0f;                    /* us * m/s / 2 -> cm */
}`,
      penjelasan: `
Pembaginya 20.000 karena tiga hal digabung: dibagi 1.000.000 untuk mengubah mikrodetik ke detik, dikali 100 untuk mengubah meter ke sentimeter, dan dibagi 2 karena bunyinya bolak-balik.

Rumus yang beredar di internet, \`gema / 58\`, adalah hasil yang sama untuk suhu sekitar 22 derajat. Pada 35 derajat rumus itu meleset sekitar 2%.

Baris pertama sering dilupakan. Kalau tidak ada benda di depannya, atau permukaannya miring dan empuk, tidak ada pantulan yang kembali. Mengembalikan 0 membuat robot mengira ada tembok tepat di depannya.
`
    }
  ],

  kode: {
    python: String.raw`# Bandul, resonansi, ultrasonik, desibel, Doppler, dan senar
import math
g = 9.8

print("1) Bandul: rumus dan simulasi")
for L, derajat in ((1.0, 5), (1.0, 60), (0.25, 5)):
    a, w, t, dt = math.radians(derajat), 0.0, 0.0, 0.0001
    while a > 0:                                   # seperempat ayunan
        w -= g / L * math.sin(a) * dt
        a += w * dt
        t += dt
    print(f"   tali {L} m, simpangan {derajat:>2} derajat: rumus {2 * math.pi * math.sqrt(L / g):.3f} s, simulasi {4 * t:.3f} s")

print("\n2) Resonansi rangka drone, frekuensi alami 95 Hz, Q = 20")
for rpm in (3000, 5000, 5700, 7200, 12000):
    r = rpm / 60 / 95
    besar = 1 / math.sqrt((1 - r * r) ** 2 + (r / 20) ** 2)
    print(f"   {rpm:>5} rpm = {rpm / 60:5.0f} Hz: getaran {besar:5.1f} kali")

print("\n3) Ultrasonik: gema 5.800 mikrodetik")
for suhu in (10, 22, 35):
    v = 331.3 + 0.606 * suhu
    print(f"   {suhu} derajat: {5800 * v / 20000:.1f} cm   (rumus /58: {5800 / 58:.1f} cm)")

print("\n4) Desibel tidak dijumlahkan biasa")
def gabung(*db):
    return 10 * math.log10(sum(10 ** (x / 10) for x in db))
print(f"   60 dB + 60 dB = {gabung(60, 60):.1f} dB")
print(f"   60 dB + 40 dB = {gabung(60, 40):.2f} dB")
print(f"   10 kipas @ 30 dB = {gabung(*[30] * 10):.1f} dB")
print(f"   90 dB pada 1 m, didengar dari 8 m = {90 - 20 * math.log10(8):.0f} dB")

print("\n5) Sirene 700 Hz, ambulans 80 km/jam")
v = 80 / 3.6
print(f"   mendekat {700 * 343 / (343 - v):.0f} Hz, menjauh {700 * 343 / (343 + v):.0f} Hz")

print("\n6) Senar A gitar 65 cm bernada 110 Hz")
print("   harmonik:", ", ".join(f"{110 * n} Hz" for n in range(1, 6)))
print(f"   ditekan di {65 * (1 - 2 ** (-5 / 12)):.1f} cm (fret 5): {110 * 2 ** (5 / 12):.1f} Hz")`
  },

  output: `1) Bandul: rumus dan simulasi
   tali 1.0 m, simpangan  5 derajat: rumus 2.007 s, simulasi 2.008 s
   tali 1.0 m, simpangan 60 derajat: rumus 2.007 s, simulasi 2.154 s
   tali 0.25 m, simpangan  5 derajat: rumus 1.004 s, simulasi 1.004 s

2) Resonansi rangka drone, frekuensi alami 95 Hz, Q = 20
    3000 rpm =    50 Hz: getaran   1.4 kali
    5000 rpm =    83 Hz: getaran   4.3 kali
    5700 rpm =    95 Hz: getaran  20.0 kali
    7200 rpm =   120 Hz: getaran   1.7 kali
   12000 rpm =   200 Hz: getaran   0.3 kali

3) Ultrasonik: gema 5.800 mikrodetik
   10 derajat: 97.8 cm   (rumus /58: 100.0 cm)
   22 derajat: 99.9 cm   (rumus /58: 100.0 cm)
   35 derajat: 102.2 cm   (rumus /58: 100.0 cm)

4) Desibel tidak dijumlahkan biasa
   60 dB + 60 dB = 63.0 dB
   60 dB + 40 dB = 60.04 dB
   10 kipas @ 30 dB = 40.0 dB
   90 dB pada 1 m, didengar dari 8 m = 72 dB

5) Sirene 700 Hz, ambulans 80 km/jam
   mendekat 748 Hz, menjauh 657 Hz

6) Senar A gitar 65 cm bernada 110 Hz
   harmonik: 110 Hz, 220 Hz, 330 Hz, 440 Hz, 550 Hz
   ditekan di 16.3 cm (fret 5): 146.8 Hz`,

  proyek: [
    {
      nama: 'Video promosi taman kota (proyek kelompok Teknologi Multimedia)',
      isi: `Audio video kelompokku terukur −12,6 LUFS, sedangkan platform video umumnya menormalkannya ke sekitar −14 LUFS. Selisihnya 1,4 dB. Kedengarannya kecil, tetapi berapa sebenarnya?

Dari rumus desibel: 10^(1,4/10) = 1,38. Artinya energi suaranya dikurangi sekitar **28%**. Telinga hampir tidak merasakannya, karena perubahan 1 dB kira-kira adalah batas yang bisa dibedakan orang.

Itu mengajarkan kenapa audio memakai desibel. Telinga bekerja dengan **perbandingan**, bukan selisih. Dari bisikan ke konser, energinya naik satu miliar kali, tetapi dalam desibel hanya dari 30 ke 120.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Lupa membagi dua jarak pantulan.', kenapa: 'Waktunya mencakup pergi dan pulang.', benar: 'Bagi dua, atau bayangkan bunyinya menempuh dua kali jarak.' },
    { salah: 'Menjumlahkan desibel seperti angka biasa.', kenapa: '60 dB + 60 dB bukan 120 dB, melainkan 63 dB.', benar: 'Ubah ke perbandingan energi, jumlahkan, lalu kembalikan ke desibel.' },
    { salah: 'Menembakkan beberapa sensor ultrasonik bersamaan.', kenapa: 'Satu sensor menerima gema dari sensor lain.', benar: 'Nyalakan bergantian dengan jeda sekitar 60 ms.' },
    { salah: 'Memakai rumus bandul untuk ayunan yang lebar.', kenapa: 'Rumusnya hanya berlaku untuk simpangan kecil. Pada 60 derajat meleset sekitar 7%.', benar: 'Batasi simpangan di bawah 10 derajat, atau hitung dengan simulasi.' }
  ],

  analogi: `Bayangkan **gelombang penonton di stadion**.

Setiap orang hanya berdiri lalu duduk. Tidak ada yang pindah tempat. Tetapi gelombangnya mengelilingi stadion. Itulah gelombang: **gerakannya** yang merambat, bukan orangnya.

**Resonansi** seperti mendorong ayunan. Dorongan sekecil apa pun, kalau selalu tepat saat ayunannya mulai menjauh, membuatnya makin tinggi. Dorongan yang jauh lebih kuat tetapi tidak seirama hanya membuatnya bergoyang tidak karuan.`,

  latihan: [
    'Berapa panjang bandul yang berayun tepat satu detik untuk satu kali bolak-balik?',
    'Sensor parkir mendeteksi gema setelah 2,9 milidetik pada suhu 30°C. Berapa jarak temboknya?',
    'Di ruang server ada 20 kipas yang masing-masing 45 dB. Berapa totalnya? Berapa kipas yang harus dimatikan supaya turun 3 dB?',
    'Buat program yang menebak nada dari data suara buatan dengan mencari pengulangan bentuknya (autokorelasi).',
    'Kenapa sensor ultrasonik sering gagal membaca tirai, busa, dan dinding miring? Apa jalan keluarnya?'
  ],
  kunci: [
    {
      petunjuk: 'Balik rumus T = 2π√(L/g).',
      jawab: `L = g·T² / 4π² = 9,8 / 39,48 = **24,8 cm**

Bandul jam dinding tua panjangnya sekitar 99 cm. Itu untuk periode **dua** detik, supaya setiap sekali lewat tengah terdengar satu tik.`
    },
    {
      petunjuk: 'Hitung kecepatan bunyinya dulu, lalu bagi dua.',
      jawab: `v = 331,3 + 0,606 × 30 = 349,5 m/s

Jarak = 349,5 × 0,0029 / 2 = **0,507 m**, sekitar 51 cm.

Kalau suhunya dianggap 20°C hasilnya 49,8 cm. Untuk parkir tidak berarti apa-apa. Untuk mengukur tinggi air di tandon 3 m, selisih yang sama persentasenya sudah hampir 5 cm.`
    },
    {
      petunjuk: 'Jumlah sumber yang sama menambah 10·log10(jumlahnya).',
      jawab: `45 + 10·log10(20) = 45 + 13 = **58 dB**

Turun 3 dB berarti energinya setengah, jadi **10 kipas** harus dimatikan.

Itu yang membuat meredam bising terasa mengecewakan: setengah kipas dimatikan, dan telinga hanya merasakan "sedikit lebih pelan". Lebih efektif memperlambat semuanya, karena bising kipas turun sekitar 15 dB kalau putarannya setengah.`
    },
    {
      petunjuk: 'Geser salinan sinyalnya sampai paling mirip dengan aslinya. Pergeseran itu adalah periodenya.',
      bahasa: 'python',
      kode: `import math
import random
random.seed(3)
LAJU = 8000

def tebak(x, bawah=60, atas=500):
    skor = {}
    for geser in range(LAJU // atas, LAJU // bawah + 1):
        skor[geser] = sum(a * b for a, b in zip(x, x[geser:])) / (len(x) - geser)
    tinggi = max(skor.values())
    for g in sorted(skor):                                   # ambil puncak pertama yang hampir tertinggi
        if skor[g] > 0.9 * tinggi and skor[g] >= skor.get(g + 1, -9):
            return LAJU / g

for nada in (110, 196, 330):
    x = [math.sin(2 * math.pi * nada * n / LAJU) + 0.7 * math.sin(4 * math.pi * nada * n / LAJU)
         + random.gauss(0, 0.3) for n in range(1600)]
    print(f"nada asli {nada} Hz, ditebak {tebak(x):.1f} Hz")`,
      keluaran: `nada asli 110 Hz, ditebak 109.6 Hz
nada asli 196 Hz, ditebak 195.1 Hz
nada asli 330 Hz, ditebak 333.3 Hz`,
      catatan: `Tebakannya tidak tepat karena pergeserannya harus bilangan bulat. Pada 8.000 cuplikan per detik, nada 330 Hz berperiode 24,2 cuplikan, dan yang tersedia hanya 24 atau 25. Pencari nada yang bagus menaksir puncak di antara dua cuplikan.

Harmonik keduanya sengaja ditambahkan. Kalau hanya mencari puncak spektrum tertinggi, program mudah tertipu oleh harmonik dan menjawab satu oktaf terlalu tinggi.`
    },
    {
      petunjuk: 'Apa yang terjadi pada bunyi setelah mengenai permukaan itu?',
      jawab: `- **Tirai dan busa** menyerap bunyi. Yang kembali terlalu lemah
- **Dinding miring** memantulkan bunyi ke arah lain, seperti cermin. Pada sudut lebih dari sekitar 15 sampai 20 derajat, gemanya tidak kembali ke sensor

Jalan keluarnya: perlakukan "tidak ada gema" sebagai **tidak tahu**, bukan sebagai jalan kosong. Robot melambat, lalu mencoba lagi dari sudut sedikit berbeda.

Untuk alat yang harus andal, gabungkan dua jenis sensor. Sensor cahaya gagal pada kaca dan permukaan hitam, sedangkan ultrasonik justru bagus di sana. Kelemahan keduanya berbeda, jadi jarang gagal bersamaan.`
    }
  ]
});

TOPICS.push({
  id: 'fisika1-optik',
  judul: 'Cahaya, Lensa & Serat Optik',
  kategori: 'fisika-1',
  tag: ['pemantulan', 'pembiasan', 'hukum Snellius', 'pemantulan sempurna', 'serat optik', 'lensa', 'jarak fokus', 'kamera', 'pencahayaan'],
  ringkas: 'Cahaya berbelok saat pindah bahan. Dari situ lahir kacamata, kamera ponsel, dan serat optik yang membawa internet antarbenua.',

  fungsi: `**Mengarahkan cahaya: ke sensor kamera, ke dalam serat, atau ke mata.**

Terpakai di:

- **Serat optik**: hampir semua lalu lintas internet jarak jauh
- **Kamera ponsel dan kamera pabrik**: menentukan jarak fokus dan bidang pandang
- **Sensor cahaya dan LiDAR**: mengukur jarak dengan pantulan
- **Layar dan kacamata VR**: memperbesar layar kecil menjadi dunia luas`,

  feynman: {
    inti: `Cahaya berjalan lurus, sampai ia bertemu bahan lain. Di sana ada dua kemungkinan: **memantul** seperti di cermin, atau masuk dan **berbelok**.

Ia berbelok karena kecepatannya berubah. Bayangkan mobil yang roda kanannya masuk pasir lebih dulu: mobilnya menikung ke arah pasir.

**Lensa** memakai belokan itu untuk mengumpulkan cahaya ke satu titik. Jarak titik itu dari lensa disebut **jarak fokus**. Pendek berarti pandangan lebar, panjang berarti memperbesar benda jauh.

Kalau cahaya hendak keluar dari kaca ke udara dengan sudut yang terlalu miring, ia **tidak bisa keluar sama sekali**. Semuanya memantul ke dalam. Itulah serat optik: pipa cahaya yang dindingnya cermin sempurna.`,
    istilah: [
      { awam: 'seberapa lambat cahaya di suatu bahan', teknis: 'indeks bias (n)' },
      { awam: 'aturan sudut belokan', teknis: 'hukum Snellius' },
      { awam: 'tidak bisa keluar, semua memantul', teknis: 'pemantulan internal sempurna' },
      { awam: 'jarak dari lensa ke titik kumpul', teknis: 'jarak fokus (f)' },
      { awam: 'terang yang jatuh di suatu permukaan', teknis: 'iluminansi (lux)' }
    ],
    uji: [
      'Kenapa sedotan di gelas air tampak patah?',
      'Kenapa cahaya di serat optik tidak bocor keluar walaupun seratnya bening?',
      'Kenapa ponsel dengan "zoom 5x" butuh lensa yang lebih panjang?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung sudut bias, jarak fokus kamera untuk kebutuhan tertentu, dan memeriksa kecukupan cahaya ruangan.',
    alat: ['Gelas dan air', 'Penggaris', 'Kaca pembesar', 'Ponsel dengan aplikasi pengukur cahaya', 'Python'],
    langkah: [
      { judul: 'Ukur jarak fokus', isi: 'Arahkan kaca pembesar ke jendela yang jauh, jatuhkan bayangannya ke kertas. Jarak lensa ke kertas saat bayangannya tajam adalah jarak fokusnya. Jangan arahkan ke matahari.' },
      { judul: 'Lihat pemantulan sempurna', isi: 'Lihat permukaan air akuarium dari bawah samping. Pada sudut tertentu permukaannya menjadi cermin.' },
      { judul: 'Hitung bidang pandang', isi: `\`lebar yang terlihat = lebar sensor × jarak / fokus\`. Tentukan jaraknya dulu, lalu cari fokusnya.` },
      { judul: 'Hitung piksel per benda', isi: 'Bagi jumlah piksel dengan lebar yang terlihat. Untuk membaca kode batang butuh minimal 2 sampai 3 piksel per garis tertipis.' },
      { judul: 'Ukur lux mejamu', isi: 'Aplikasi pengukur cahaya cukup untuk perbandingan. Meja belajar yang nyaman sekitar 300 sampai 500 lux.' }
    ],
    cek: [
      'Sudut diukur dari garis tegak lurus permukaan, bukan dari permukaannya',
      'Tanda jarak bayangan diperiksa (negatif berarti maya)',
      'Benda terkecil yang harus terbaca mendapat cukup piksel'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: hukum Snellius dan sudut yang tidak ada',

  konsep: `
**Pemantulan dan pembiasan**

- Pantul: sudut datang = sudut pantul, diukur dari garis normal
- Bias (Snellius): \`n1 sin θ1 = n2 sin θ2\`

| Bahan | Indeks bias |
|---|---|
| Udara | 1,0003 |
| Air | 1,33 |
| Kaca biasa | sekitar 1,5 |
| Inti serat optik | sekitar 1,468 |
| Selubung serat optik | sekitar 1,463 |

Kecepatan cahaya di bahan = c / n. Di serat optik sekitar 204.000 km/s, dua pertiga dari di ruang hampa.

**Sudut kritis**

\`sin θc = n2 / n1\`, hanya ada kalau dari bahan yang lebih rapat ke yang lebih renggang. Di atas sudut itu tidak ada cahaya yang keluar.

Di serat optik selisih indeksnya sengaja dibuat **kecil**. Cahayanya hanya bisa merambat hampir lurus, sehingga jalur terpendek dan terpanjang hampir sama dan pulsanya tidak melebar.

**Lensa tipis**

\`1/f = 1/s + 1/s'\` dan perbesaran \`M = −s' / s\`

| Letak benda | Bayangan |
|---|---|
| lebih jauh dari 2f | nyata, terbalik, diperkecil (kamera) |
| antara f dan 2f | nyata, terbalik, diperbesar (proyektor) |
| lebih dekat dari f | maya, tegak, diperbesar (kaca pembesar) |

**Kamera**

- Bidang pandang: \`2·atan(lebar sensor / 2f)\`
- Bukaan \`f/2\` lebih besar dari \`f/8\`, dan menerima cahaya 16 kali lebih banyak
- Yang menentukan ketajaman bukan hanya megapiksel, tetapi juga batas difraksi lensanya

**Fotometri**

Lumen adalah total cahaya, lux adalah lumen per meter persegi. Di titik sejauh r dari lampu kecil, terangnya turun dengan **kuadrat** jarak.

**Batas kecepatan cahaya**

Dari Jakarta ke Singapura sekitar 900 km, serat optik butuh minimal 4,4 ms sekali jalan. Ping di bawah 9 ms mustahil, sebagus apa pun paketmu.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import math

def bias(n1, n2, derajat):
    s = n1 * math.sin(math.radians(derajat)) / n2
    if abs(s) > 1:
        return None                     # tidak ada sudut bias: semua memantul
    return math.degrees(math.asin(s))

bias(1.00, 1.33, 60)   # 40.6  : masuk ke air, mendekati garis normal
bias(1.33, 1.00, 60)   # None  : dari air, terlalu miring untuk keluar`,
      penjelasan: `
Baris \`if\` itu adalah seluruh rahasia serat optik. Secara matematika, \`sin\` tidak pernah lebih dari 1, jadi persamaannya **tidak punya jawaban**. Alam menjawabnya dengan memantulkan semua cahayanya.

Tanpa pemeriksaan itu, \`math.asin\` melempar galat. Program yang menggambar cahaya dengan menelusuri sinar (ray tracing) melewati baris ini jutaan kali per gambar, dan kaca di game terlihat meyakinkan berkat cabang \`None\` tersebut.
`
    }
  ],

  kode: {
    python: String.raw`# Pembiasan, serat optik, lensa, kamera inspeksi, lux, dan batas ping
import math

def bias(n1, n2, d):
    s = n1 * math.sin(math.radians(d)) / n2
    return None if abs(s) > 1 else math.degrees(math.asin(s))

print("1) Pembiasan")
for nama, n1, n2, d in (("udara ke air", 1.0, 1.33, 60), ("air ke udara", 1.33, 1.0, 40), ("air ke udara", 1.33, 1.0, 60)):
    r = bias(n1, n2, d)
    print(f"   {nama}, datang {d} derajat: {'memantul semua' if r is None else f'{r:.1f} derajat'}")

print("\n2) Serat optik, inti 1,468 selubung 1,463")
kritis = math.degrees(math.asin(1.463 / 1.468))
na = math.sqrt(1.468 ** 2 - 1.463 ** 2)
print(f"   sudut kritis {kritis:.1f} derajat, NA {na:.3f}, cahaya diterima sampai {math.degrees(math.asin(na)):.1f} derajat")
for nama, n2 in (("selisih indeks kecil", 1.463), ("tanpa selubung (udara)", 1.0)):
    lebar = 1.468 / 299792.458 * (1.468 / n2 - 1) * 1e9
    print(f"   {nama:<23} pulsa melebar {lebar:7.1f} ns per km, laju kira-kira {500 / lebar:6.2f} Mbps sejauh 1 km")

print("\n3) Lensa fokus 50 mm")
for s in (1000, 75, 30):
    b = 1 / (1 / 50 - 1 / s)
    print(f"   benda {s:>4} mm: bayangan {b:7.1f} mm, perbesaran {-b / s:6.2f} ({'nyata terbalik' if b > 0 else 'maya tegak'})")

print("\n4) Kamera pemeriksa kemasan: sensor 4,8 mm, 1.280 piksel, jarak 400 mm")
for f in (4, 8, 16):
    lebar = 4.8 * 400 / f
    print(f"   fokus {f:>2} mm: terlihat {lebar:.0f} mm, {1280 / lebar:.1f} piksel per mm, garis 0,33 mm = {0.33 * 1280 / lebar:.1f} piksel")

print("\n5) Lampu 800 lumen menyebar setengah bola")
for r in (0.5, 1, 2, 3):
    print(f"   jarak {r} m: {800 / (2 * math.pi * r * r):.0f} lux")

print("\n6) Batas ping lewat serat, jarak garis lurus x 1,5")
for kota, km in (("Jakarta-Singapura", 900), ("Jakarta-Tokyo", 5800), ("Jakarta-Virginia", 16300)):
    print(f"   {kota:<18} {2 * km * 1.5 * 1.468 / 299.792:.0f} ms")`
  },

  output: `1) Pembiasan
   udara ke air, datang 60 derajat: 40.6 derajat
   air ke udara, datang 40 derajat: 58.7 derajat
   air ke udara, datang 60 derajat: memantul semua

2) Serat optik, inti 1,468 selubung 1,463
   sudut kritis 85.3 derajat, NA 0.121, cahaya diterima sampai 7.0 derajat
   selisih indeks kecil    pulsa melebar    16.7 ns per km, laju kira-kira  29.88 Mbps sejauh 1 km
   tanpa selubung (udara)  pulsa melebar  2291.7 ns per km, laju kira-kira   0.22 Mbps sejauh 1 km

3) Lensa fokus 50 mm
   benda 1000 mm: bayangan    52.6 mm, perbesaran  -0.05 (nyata terbalik)
   benda   75 mm: bayangan   150.0 mm, perbesaran  -2.00 (nyata terbalik)
   benda   30 mm: bayangan   -75.0 mm, perbesaran   2.50 (maya tegak)

4) Kamera pemeriksa kemasan: sensor 4,8 mm, 1.280 piksel, jarak 400 mm
   fokus  4 mm: terlihat 480 mm, 2.7 piksel per mm, garis 0,33 mm = 0.9 piksel
   fokus  8 mm: terlihat 240 mm, 5.3 piksel per mm, garis 0,33 mm = 1.8 piksel
   fokus 16 mm: terlihat 120 mm, 10.7 piksel per mm, garis 0,33 mm = 3.5 piksel

5) Lampu 800 lumen menyebar setengah bola
   jarak 0.5 m: 509 lux
   jarak 1 m: 127 lux
   jarak 2 m: 32 lux
   jarak 3 m: 14 lux

6) Batas ping lewat serat, jarak garis lurus x 1,5
   Jakarta-Singapura  13 ms
   Jakarta-Tokyo      85 ms
   Jakarta-Virginia   239 ms`,

  proyek: [
    {
      nama: 'Router MikroTik di Praktikum Jarkom (laporan kelompok Pertemuan 5 dan 6)',
      isi: `Di praktikum, ping ke 8.8.8.8 tidak pernah berhasil: yang menjawab justru perangkat lab dengan status **host prohibited**. Seandainya berhasil, berapa angka yang wajar?

Fisika memberi batas bawahnya. Kalau servernya di Singapura, bagian 6 di atas menghitung sekitar 13 ms untuk serat yang jalurnya berbelok-belok. Jadi ping 15 sampai 30 ms masuk akal, sedangkan ping 1 ms ke alamat luar negeri berarti yang menjawab **bukan** server itu.

Sekarang aku membaca angka ping dengan dua pertanyaan: siapa yang menjawab, dan apakah waktunya mungkin secara fisika. Pertanyaan kedua kadang membongkar yang pertama.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengukur sudut dari permukaan.', kenapa: 'Semua rumus memakai sudut dari garis tegak lurus. Hasilnya tertukar antara sinus dan kosinus.', benar: 'Gambar garis normalnya dulu.' },
    { salah: 'Mengira indeks bias besar berarti cahayanya lebih cepat.', kenapa: 'Kecepatannya c / n, jadi makin besar n makin lambat.', benar: 'Ingat bahwa n = 1 adalah ruang hampa, yang tercepat.' },
    { salah: 'Membeli kamera dari megapikselnya saja.', kenapa: 'Kalau bidang pandangnya terlalu lebar, benda kecil hanya mendapat beberapa piksel.', benar: 'Hitung piksel per milimeter pada benda yang harus dibaca.' },
    { salah: 'Menekuk kabel serat optik terlalu tajam.', kenapa: 'Di tikungan, sudut datangnya turun di bawah sudut kritis dan cahayanya bocor.', benar: 'Patuhi jari-jari tekuk terkecil, biasanya sekitar 3 cm untuk kabel rumah.' }
  ],

  analogi: `Bayangkan **barisan orang yang berjalan bergandengan** dari aspal ke pasir dengan arah miring.

Orang yang lebih dulu masuk pasir melambat, sedangkan yang masih di aspal tetap cepat. Barisannya **berputar**. Itulah pembiasan.

Sekarang balik: barisan itu berjalan dari pasir ke aspal dengan arah yang sangat miring. Yang lebih dulu sampai di aspal mempercepat langkah sedemikian rupa sehingga barisannya berputar kembali ke pasir. Mereka tidak pernah keluar. Itulah **pemantulan sempurna** di serat optik.`,

  latihan: [
    'Cahaya masuk dari udara ke kaca (n = 1,5) dengan sudut 45°. Berapa sudut biasnya? Berapa sudut kritis kaca ke udara?',
    'Kamera pengawas dengan sensor selebar 5,4 mm harus melihat gerbang selebar 6 m dari jarak 10 m. Berapa jarak fokusnya?',
    'Berapa lama cahaya menempuh serat optik 5.000 km? Berapa bit yang sedang berada di dalam kabel pada 100 Gbps?',
    'Simulasikan sinar yang memantul di dalam serat dan hitung berapa kali ia memantul sepanjang 1 meter.',
    'Kenapa sinyal di serat optik jarak jauh memakai cahaya inframerah 1.550 nm, bukan cahaya merah yang terlihat?'
  ],
  kunci: [
    {
      petunjuk: 'Snellius dua kali: sekali masuk, sekali untuk mencari sudut yang membuat sin = 1.',
      jawab: `**Sudut bias**: sin θ = sin 45° / 1,5 = 0,471 → **28,1°**

**Sudut kritis**: sin θc = 1 / 1,5 → **41,8°**

Karena 45° lebih besar dari 41,8°, prisma kaca siku-siku memantulkan cahaya dengan sempurna tanpa lapisan cermin sama sekali. Teropong memakai prisma untuk alasan itu.`
    },
    {
      petunjuk: 'Lebar yang terlihat / jarak = lebar sensor / fokus.',
      jawab: `f = 5,4 mm × 10 / 6 = **9 mm**

Di pasaran tersedia 8 mm atau 12 mm. Pilih **8 mm**: yang terlihat 6,75 m, jadi ada sisa di kedua sisi. Dengan 12 mm hanya 4,5 m, dan orang di tepi gerbang tidak terekam.`
    },
    {
      petunjuk: 'Pakai kecepatan di kaca, bukan di ruang hampa.',
      jawab: `Waktu: 5.000 / 204.000 = **24,5 ms** sekali jalan

Bit di dalam kabel: 100 × 10⁹ × 0,0245 = 2,45 miliar bit = **306 MB**

Ratusan megabita sudah terkirim sebelum bit pertama tiba. Itu disebut hasil kali lebar pita dan tunda, dan itulah alasan jendela TCP harus besar untuk jarak jauh.`
    },
    {
      petunjuk: 'Setiap pantulan memajukan sinar sejauh diameter / tan(sudut terhadap sumbu).',
      bahasa: 'python',
      kode: `import math
def pantul(diameter_um, sudut_sumbu, panjang_m):
    maju = diameter_um * 1e-6 / math.tan(math.radians(sudut_sumbu))
    lintasan = panjang_m / math.cos(math.radians(sudut_sumbu))
    return int(panjang_m / maju), lintasan

batas = 90 - math.degrees(math.asin(1.463 / 1.468))
print(f"sudut terbesar terhadap sumbu: {batas:.2f} derajat")
for d, nama in ((50, "multimode 50 um"), (9, "single-mode 9 um")):
    for s in (1.0, batas):
        n, l = pantul(d, s, 1.0)
        print(f"{nama:<17} sudut {s:.2f}: {n:>5} pantulan per meter, lintasan {(l - 1) * 1000:.2f} mm lebih panjang")`,
      keluaran: `sudut terbesar terhadap sumbu: 4.73 derajat
multimode 50 um   sudut 1.00:   349 pantulan per meter, lintasan 0.15 mm lebih panjang
multimode 50 um   sudut 4.73:  1654 pantulan per meter, lintasan 3.42 mm lebih panjang
single-mode 9 um  sudut 1.00:  1939 pantulan per meter, lintasan 0.15 mm lebih panjang
single-mode 9 um  sudut 4.73:  9194 pantulan per meter, lintasan 3.42 mm lebih panjang`,
      catatan: `Ribuan pantulan per meter, dan tidak ada yang hilang. Cermin terbaik pun menyerap sekitar 0,1% setiap kali. Setelah 1.700 pantulan, cahayanya tinggal sekitar 18%. Pemantulan sempurna benar-benar sempurna.

Untuk serat 9 µm gambaran "sinar yang memantul" sebenarnya sudah tidak tepat. Diameternya hanya beberapa kali panjang gelombang, sehingga cahaya harus dibayangkan sebagai gelombang, dan hanya ada satu cara merambat. Karena itu namanya single-mode.`
    },
    {
      petunjuk: 'Bukan karena kecepatannya, melainkan karena seberapa banyak yang hilang di jalan.',
      jawab: `Kaca paling bening justru di sekitar **1.550 nm**. Redamannya hanya sekitar 0,2 dB per km.

| Cahaya | Redaman kira-kira | Sisa setelah 50 km |
|---|---|---|
| merah 650 nm | 10 dB/km di serat kaca | praktis nol |
| 1.310 nm | 0,35 dB/km | 1,8% |
| 1.550 nm | 0,2 dB/km | 10% |

Cahaya berpanjang gelombang pendek lebih banyak dihamburkan oleh ketidakteraturan kaca. Itu hamburan Rayleigh, yang juga membuat langit berwarna biru.

**Karena tidak terlihat, serat aktif berbahaya bagi mata.** Jangan pernah melihat ke ujung konektor untuk memeriksa apakah menyala. Pakai kamera ponsel atau alat ukur.`
    }
  ]
});
