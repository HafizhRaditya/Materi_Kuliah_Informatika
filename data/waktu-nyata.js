/* ============================================================
   waktu-nyata.js — materi Pemrograman Waktu Nyata
   (IF21B06, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari deskripsi resmi di
   dokumen Kurikulum 2021 (hard dan soft real-time, spesifikasi
   dengan SDL dan Message Sequence Chart, perancangan, contoh
   telekomunikasi sederhana), silabus sejenis dari kampus lain,
   dan rujukan:

     - Buttazzo, Hard Real-Time Computing Systems
     - Burns & Wellings, Real-Time Systems and Programming
       Languages
     - Davis dkk. (2007), analisis waktu pesan CAN
     - ITU-T Z.100 (SDL) dan Z.120 (MSC)

   Super loop, RTOS, batas Liu-Layland, dan cerita Mars
   Pathfinder sudah ada di Pemrograman Sistem Tertanam; di sini
   tidak diulang, hanya diteruskan.

   Semua contoh ditulis dengan Python murni tanpa pustaka
   tambahan, sebagian besar berupa SIMULASI waktu, dan isi
   `output` disalin dari hasil eksekusinya. Percobaan di "Dari
   Proyekku" dijalankan ulang untuk catatan ini memakai aturan
   dari tugas kuliah; percobaan itu bukan bagian dari tugas
   aslinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Jadwal Siklik, Banyak Inti & Redundansi
   ============================================================ */

TOPICS.push({
  id: 'rt-dasar',
  judul: 'Tenggat, Jitter & Jam yang Benar',
  kategori: 'rt',
  tag: ['waktu nyata', 'real-time', 'tenggat', 'deadline', 'jitter', 'jam monoton', 'hard real-time'],
  ringkas: 'Sistem waktu nyata dinilai dari dua hal: jawabannya benar, dan jawabannya datang sebelum tenggat. Cepat rata-rata tidak cukup.',

  fungsi: `**Membuat program yang waktunya bisa dijanjikan, bukan hanya biasanya cepat.**

Terpakai di:

- **Rem ABS dan airbag** — terlambat berarti gagal
- **Audio dan video** — keterlambatan terdengar dan terlihat
- **Robot dan mesin pabrik** — perintah yang basi membuat gerakan goyah
- **Aplikasi timer** — 25 menit harus benar-benar 25 menit`,

  feynman: {
    inti: `Kamu melempar kunci motor ke teman. Ia menangkapnya kalau tangannya sampai **tepat waktu**. Tangan yang sampai setengah detik kemudian, di tempat yang benar, tetap gagal.

Kebanyakan program dinilai seperti ujian tanpa batas waktu: yang penting jawabannya benar. Program waktu nyata dinilai seperti menangkap kunci.

Karena itu pertanyaannya berubah. Bukan "seberapa cepat rata-ratanya?", tetapi "**seberapa lambat paling buruknya?**"`,
    istilah: [
      { awam: 'batas waktu jawaban masih berguna', teknis: 'deadline (tenggat)' },
      { awam: 'naik turunnya waktu mulai', teknis: 'jitter' },
      { awam: 'terlambat berarti celaka', teknis: 'hard real-time (keras)' },
      { awam: 'terlambat berarti jawabannya dibuang', teknis: 'firm real-time (tegas)' },
      { awam: 'terlambat hanya mengurangi mutu', teknis: 'soft real-time (lunak)' }
    ],
    uji: [
      'Kenapa sistem yang lebih cepat bisa lebih buruk untuk waktu nyata?',
      'Kenapa "tidur 100 ms" di dalam perulangan makin lama makin meleset?',
      'Kenapa jam di pojok layar tidak boleh dipakai mengukur durasi?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menentukan jenis tenggat, mengukur keterlambatan dari sisi terburuk, dan menulis perulangan berkala yang tidak melenceng.',
    alat: ['`time.monotonic()` di Python', '`performance.now()` di browser', 'Python'],
    langkah: [
      { judul: 'Tulis tenggatnya',
        isi: `Untuk setiap tugas: harus selesai berapa lama setelah kejadian?` },
      { judul: 'Tentukan akibatnya',
        isi: `Celaka, terbuang, atau sekadar kurang nyaman.` },
      { judul: 'Pakai jadwal mutlak',
        isi: `Tidur sampai waktu berikutnya, bukan tidur selama sekian.` },
      { judul: 'Pakai jam monoton',
        isi: `Jam yang tidak pernah mundur untuk mengukur lama.` },
      { judul: 'Ukur yang terburuk',
        isi: `Catat maksimum dan jumlah keterlambatan, bukan rata-rata.` }
    ],
    cek: [
      'Setiap tugas punya angka tenggat',
      'Perulangan memakai jadwal mutlak',
      'Durasi diukur dengan jam monoton',
      'Laporan memuat nilai terburuk'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — tidur 100 ms sebanyak 600 kali dan terlambat hampir empat detik',

  konsep: `
**Tiga jenis tenggat**

| Jenis | Kalau lewat | Contoh |
|---|---|---|
| keras | sistem dianggap gagal | airbag, rem |
| tegas | hasilnya tidak berguna | bingkai video |
| lunak | nilainya turun perlahan | notifikasi |

Satu alat bisa punya ketiganya. Airbag, pemutar musik, dan pesan masuk ada di mobil yang sama.

**Dari mana melencengnya**

"Kerjakan, lalu tidur 100 ms" menghasilkan jarak 100 ms **ditambah lama kerja**. Kesalahan kecil itu menumpuk di setiap putaran. Obatnya adalah menghitung waktu bangun berikutnya dari awal: mulai + k × 100. Keterlambatan satu putaran tidak diwariskan ke putaran berikutnya.

**Dua jam di dalam komputer**

- **Jam dinding** menjawab "pukul berapa sekarang?". Ia bisa dimajukan, dimundurkan, atau disamakan lewat internet.
- **Jam monoton** menjawab "sudah berapa lama?". Ia hanya bergerak maju.

Pakai yang pertama untuk mencatat tanggal, yang kedua untuk mengukur lama.

**Kenapa keterlambatan membuat alat goyah**

Pengendali bekerja dari bacaan lama. Kalau bacaannya terlalu basi, ia mengoreksi kemiringan yang sudah berubah, dan koreksinya justru memperbesar ayunan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for k in range(600):
    tidur_sampai(mulai + k * 100)     # tidak melenceng
    kerjakan()`,
      penjelasan: `
**Bagian 1**: setelah satu menit, cara "tidur 100 ms" meleset **3.924 ms**. Cara "tidur sampai jadwal" meleset 0, padahal lama kerjanya sama.

**Bagian 2**: sistem B rata-ratanya 2,5 ms, jauh lebih cepat dari A yang 7,0 ms. Tetapi B terlambat 94 kali dari 100.000, dan pada 100 panggilan per detik itu berarti satu keterlambatan tiap 11 detik. Untuk tenggat keras, A yang dipilih.

**Bagian 4**: tongkat tetap tegak dengan keterlambatan sampai 100 ms, lalu jatuh pada 200 ms. Kodenya sama; hanya waktunya yang berbeda.

**Bagian 5**: ketika jam dinding dimundurkan satu jam, selisihnya menjadi −3.599.900 ms. Jam monoton tidak terpengaruh.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Waktu nyata: jawaban yang benar tetapi
# terlambat adalah jawaban yang salah.
# ============================================
import random

r = random.Random(4)
print("1) Tugas setiap 100 ms, 600 kali (satu menit)")


def jalankan(cara):
    """Kembalikan daftar waktu mulai (ms)."""
    t, mulai = 0.0, []
    for k in range(600):
        if cara == "tidur sampai jadwal":
            t = max(t, k * 100)
        mulai.append(t)
        t += r.uniform(3, 9)               # lama kerja
        if cara == "tidur 100 ms":
            t += 100 + r.uniform(0, 1)     # tidur selalu lebih sedikit
    return mulai


for c in ("tidur 100 ms", "tidur sampai jadwal"):
    m = jalankan(c)
    print(f"   {c:<20}: mulai terakhir {m[-1]:8.0f} ms,"
          f" meleset {m[-1] - 59900:.0f} ms")

print("\n2) Dua sistem, tenggat 10 ms")
A = [r.uniform(6, 8) for _ in range(100000)]
B = [2 + r.random() + (40 if r.random() < .001 else 0)
     for _ in range(100000)]
for n, L in (("A, selalu 6-8 ms", A), ("B, cepat tetapi kadang macet", B)):
    print(f"   {n:<29}: rata-rata {sum(L) / len(L):.1f}, terburuk"
          f" {max(L):.0f} ms, terlambat {sum(x > 10 for x in L)} kali")
print(f"   B dipanggil 100 kali per detik: terlambat tiap"
      f" {100000 / sum(x > 10 for x in B) / 100:.0f} detik")

print("\n3) Nilai jawaban setelah tenggatnya lewat")
NILAI = {"keras (airbag)": lambda t: 1 if t <= 0 else -100,
         "tegas (bingkai video)": lambda t: 1 if t <= 0 else 0,
         "lunak (notifikasi)": lambda t: 1 if t <= 0 else max(0, 1 - t / 50)}
for n, f in NILAI.items():
    print(f"   {n:<22}", {f"+{t} ms": round(f(t), 1) for t in (0, 10, 40)})

print("\n4) Menyeimbangkan tongkat: terlambat berarti jatuh")


def tongkat(telat, dt=.01):
    """Kemiringan membesar sendiri; motor memakai bacaan lama."""
    x, v, u = .05, 0.0, [0.0] * (telat + 1)
    for k in range(500):
        u.append(-40 * x - 8 * v)
        v += (10 * x + u[-1 - telat]) * dt
        x += v * dt
        if abs(x) > 1:
            return f"jatuh di detik {k * dt:.2f}"
    return "tegak"


for d in (0, 5, 10, 20):
    print(f"   perintah terlambat {d * 10:3} ms: {tongkat(d)}")

print("\n5) Jam mana yang dipakai mengukur?")
dinding = [0, 100, 200, 300, -3599600, -3599500]   # jam dimundurkan
monoton = [0, 100, 200, 300, 400, 500]
print("   jam dinding :", [b - a for a, b in zip(dinding, dinding[1:])])
print("   jam monoton :", [b - a for a, b in zip(monoton, monoton[1:])])`
  },

  output: `1) Tugas setiap 100 ms, 600 kali (satu menit)
   tidur 100 ms        : mulai terakhir    63824 ms, meleset 3924 ms
   tidur sampai jadwal : mulai terakhir    59900 ms, meleset 0 ms

2) Dua sistem, tenggat 10 ms
   A, selalu 6-8 ms             : rata-rata 7.0, terburuk 8 ms, terlambat 0 kali
   B, cepat tetapi kadang macet : rata-rata 2.5, terburuk 43 ms, terlambat 94 kali
   B dipanggil 100 kali per detik: terlambat tiap 11 detik

3) Nilai jawaban setelah tenggatnya lewat
   keras (airbag)         {'+0 ms': 1, '+10 ms': -100, '+40 ms': -100}
   tegas (bingkai video)  {'+0 ms': 1, '+10 ms': 0, '+40 ms': 0}
   lunak (notifikasi)     {'+0 ms': 1, '+10 ms': 0.8, '+40 ms': 0.2}

4) Menyeimbangkan tongkat: terlambat berarti jatuh
   perintah terlambat   0 ms: tegak
   perintah terlambat  50 ms: tegak
   perintah terlambat 100 ms: tegak
   perintah terlambat 200 ms: jatuh di detik 1.72

5) Jam mana yang dipakai mengukur?
   jam dinding : [100, 100, 100, -3599900, 100]
   jam monoton : [100, 100, 100, 100, 100]`,

  proyek: [
    {
      nama: 'Timer fokus yang tidak menumpuk kesalahan (aplikasi kelompok Pemrograman Mobile)',
      isi: `Aplikasi pomodoro kelompokku berdetak setiap 250 ms. Cara yang mudah ditulis adalah mengurangi sisa waktu di setiap detak. Kode kami tidak begitu: saat fase dimulai, ia menyimpan **waktu selesai**, lalu setiap detak menghitung sisa = waktu selesai − sekarang.

Untuk catatan ini kubandingkan keduanya, dengan anggapan setiap detak terlambat acak 0–40 ms:

- Menghitung detak: 25 menit menjadi **27,0 menit**
- Menyimpan waktu selesai: terlambat **6 milidetik**

Jadi pilihannya sudah tepat. Yang masih kurang ada di sumber jamnya: \`DateTime.now()\` adalah jam dinding. Kalau jam ponsel berubah saat sesi baru berjalan 10 menit, sisa 15 menitnya ikut berubah:

| Jam ponsel | Sisa waktu |
|---|---|
| mundur 1 jam | 75 menit |
| mundur 1 menit | 16 menit |
| maju 1 jam | langsung selesai |

Perbaikannya memakai \`Stopwatch\`, yang di Dart berjalan maju terus. Kodenya sudah menerima sumber waktu dari luar supaya bisa diuji, jadi yang diganti hanya satu bagian. Yang perlu diperiksa sesudahnya: apakah hitungannya tetap berjalan saat ponsel tertidur.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menilai dari rata-rata',
      kenapa: 'Keterlambatan yang jarang tidak kelihatan.',
      benar: 'Laporkan nilai terburuk dan berapa kali tenggat lewat.'
    },
    {
      salah: 'Menulis `sleep(100)` di akhir perulangan',
      kenapa: 'Lama kerja ikut terhitung dan menumpuk.',
      benar: 'Hitung waktu bangun dari titik awal.'
    },
    {
      salah: 'Mengukur lama dengan jam dinding',
      kenapa: 'Jam bisa dimundurkan kapan saja.',
      benar: 'Pakai jam monoton.'
    },
    {
      salah: 'Menganggap semua tenggat keras',
      kenapa: 'Biaya membuatnya sangat mahal.',
      benar: 'Pisahkan yang celaka dari yang sekadar tidak nyaman.'
    }
  ],

  analogi: `Kereta yang berangkat menurut jadwal lawan angkot yang berangkat "10 menit setelah tiba". Kalau satu kereta terlambat, kereta berikutnya tetap pukul 08.10. Angkot yang terlambat 2 menit membuat semua angkot sesudahnya ikut mundur.`,

  latihan: [
    'Tulis tenggat dan jenisnya untuk lima fungsi di ponselmu.',
    'Buat perulangan 100 ms dengan dua cara di Python dan ukur melesetnya setelah satu menit.',
    'Ubah keterlambatan tongkat menjadi 150 ms. Tegak atau jatuh?',
    'Cari di kode lamamu tempat durasi diukur dengan jam dinding.'
  ],
  kunci: [
    {
      petunjuk: 'Untuk setiap fungsi, tanyakan: kalau terlambat dua kali lipat, apakah berbahaya, tidak berguna, atau hanya menjengkelkan?',
      jawab: `| Fungsi | Tenggat kira-kira | Jenis | Kalau lewat |
|---|---|---|---|
| suara saat menelepon | 20 ms per potongan | tegas | potongannya dibuang, terdengar patah |
| menggambar layar (60 kali per detik) | 16,7 ms | tegas | satu gambar terlewat, terasa tersendat |
| membalas sentuhan | sekitar 100 ms | lunak | terasa lambat, tetapi tetap berguna |
| alarm bangun tidur | beberapa detik | lunak | masih berguna, asal tidak satu jam |
| memutus pengisian saat baterai terlalu panas | puluhan sampai ratusan ms | **keras** | bisa merusak atau berbahaya |

**Yang terakhir biasanya tidak dikerjakan aplikasi,** melainkan oleh rangkaian pelindung kecil di baterainya sendiri. Fungsi yang keras sengaja dipisahkan dari sistem yang bisa macet karena sebuah permainan.

**Alarm bisa menjadi keras untuk orang tertentu,** misalnya pengingat minum obat. Jenis tenggat ditentukan oleh akibatnya, bukan oleh teknologinya.`
    },
    {
      petunjuk: 'Cara pertama menidurkan 100 ms setiap putaran. Cara kedua menghitung jadwal berikutnya dari waktu mulai.',
      bahasa: 'python',
      kode: `import time
def putar(cara, n=50, T=.02):
    mulai = time.perf_counter()
    for k in range(n):
        x = sum(i * i for i in range(20000))                                 # pekerjaannya
        if cara == "tidur": time.sleep(T)
        else: time.sleep(max(0, mulai + (k + 1) * T - time.perf_counter()))
    return (time.perf_counter() - mulai) - n * T                             # meleset, dalam detik
a, b = putar("tidur"), putar("jadwal"); print("cara 'tidur' meleset lebih jauh :", a > b); print("melesetnya di atas satu putaran :", a > .02); print("cara 'jadwal' meleset di bawah satu putaran:", b < .02)`,
      keluaran: `cara 'tidur' meleset lebih jauh : True
melesetnya di atas satu putaran : True
cara 'jadwal' meleset di bawah satu putaran: True`,
      berubah: 'satu putaran: (True|False)',
      catatan: `**Supaya tidak menunggu satu menit,** program ini memakai 50 putaran 20 ms. Ganti menjadi \`n=600, T=.1\` untuk satu menit penuh seperti di soal.

**Angkanya sengaja tidak ditulis di sini,** karena berbeda di setiap komputer. Cetak \`a\` dan \`b\` di komputermu. Yang tidak berubah adalah urutannya: cara pertama menumpuk kesalahan, cara kedua tidak.

**Kalau hasil cara kedua pun meleset beberapa milidetik,** itu wajar. Sistem operasi biasa tidak berjanji membangunkanmu tepat waktu. Saat laptopmu sangat sibuk, baris ketiga bahkan bisa menjadi \`False\`.`
    },
    {
      petunjuk: 'Program di halaman ini memakai langkah 10 ms, jadi 150 ms berarti telat = 15.',
      bahasa: 'python',
      kode: `def tongkat(telat, dt=.01, kuat=40, redam=8):
    x, v, u, tinggi = .05, 0.0, [0.0] * (telat + 1), 0
    for k in range(3000):
        u.append(-kuat * x - redam * v); v += (10 * x + u[-1 - telat]) * dt; x += v * dt
        if k > 2500: tinggi = max(tinggi, abs(x))
        if abs(x) > 1: return f"jatuh di detik {k * dt:.2f}"
    return "tegak dan tenang" if tinggi < .001 else f"tidak jatuh, tetapi terus berayun sampai {tinggi:.2f}"
for d in (10, 11, 12, 13, 15, 20): print(f"terlambat {d * 10} ms: {tongkat(d)}")
print("150 ms dengan motor lebih lembut:", tongkat(15, kuat=20, redam=5))`,
      keluaran: `terlambat 100 ms: tegak dan tenang
terlambat 110 ms: tegak dan tenang
terlambat 120 ms: tidak jatuh, tetapi terus berayun sampai 0.03
terlambat 130 ms: jatuh di detik 7.61
terlambat 150 ms: jatuh di detik 3.12
terlambat 200 ms: jatuh di detik 1.72
150 ms dengan motor lebih lembut: tegak dan tenang`,
      catatan: `**Jatuh,** sedetik lebih lama bertahan daripada yang terlambat 200 ms.

**Batasnya sempit.** Di sekitar batas itu, tambahan 10 atau 20 ms sudah mengubah "tegak" menjadi "jatuh". Karena itu perancang selalu menyisakan jarak yang jauh dari batas.

**Baris terakhir menarik:** motor yang lebih **lembut** justru tahan terhadap keterlambatan yang sama. Pengendali yang galak butuh bacaan yang segar.

**Program di halaman ini hanya mengamati 5 detik.** Di sini 30 detik, supaya ayunan yang membesar pelan-pelan juga ketahuan. Yang terlambat 130 ms, misalnya, baru jatuh setelah detik ketujuh.`
    },
    {
      petunjuk: 'Cari nama fungsi yang mengembalikan tanggal atau "waktu sekarang", lalu lihat apakah hasilnya dikurangkan.',
      jawab: `| Bahasa | Jam dinding (jangan untuk mengukur) | Gantinya |
|---|---|---|
| Python | \`time.time()\`, \`datetime.now()\` | \`time.perf_counter()\` atau \`time.monotonic()\` |
| JavaScript | \`Date.now()\`, \`new Date()\` | \`performance.now()\` |
| Java, Kotlin | \`System.currentTimeMillis()\` | \`System.nanoTime()\` |
| Dart | \`DateTime.now()\` | \`Stopwatch()\` |
| PHP | \`microtime(true)\`, \`time()\` | \`hrtime(true)\` |

**Contoh temuan yang khas:** \`const lama = Date.now() - mulai\` di pengukur waktu kuis. Kalau jam ponselnya disamakan lewat internet di tengah kuis, peserta tiba-tiba kehilangan atau mendapat beberapa menit.

**Tidak semuanya salah.** Batas "tawaran berakhir 31 Desember" memang harus memakai jam dinding, karena yang dimaksud adalah tanggal, bukan lamanya.

**Untuk batas waktu yang penting, pakai jam server.** Jam ponsel bisa diubah pemiliknya.`
    }
  ]
});

TOPICS.push({
  id: 'rt-analisis',
  judul: 'Analisis Penjadwalan: Waktu Respons & EDF',
  kategori: 'rt',
  tag: ['penjadwalan', 'edf', 'rate monotonic', 'waktu respons', 'deadline monotonic', 'utilisasi', 'schedulability'],
  ringkas: 'Sebelum alatnya dibuat, bisa dihitung apakah semua tugas pasti selesai tepat waktu, bahkan di saat paling sibuk.',

  fungsi: `**Membuktikan di atas kertas bahwa sekumpulan tugas berkala tidak akan pernah terlambat.**

Terpakai di:

- **Kendali mesin dan pesawat** — bukti diminta sebelum boleh dipakai
- **Memilih prosesor** — cukup yang ini atau perlu yang lebih kencang?
- **Menambah fitur** — apakah tugas baru masih muat?
- **Menentukan prioritas** — berdasarkan hitungan, bukan perasaan`,

  feynman: {
    inti: `Kamu punya tiga kewajiban berulang: memberi makan kucing tiap beberapa jam, mencuci piring sehari sekali, dan menyetrika seminggu sekali. Jumlah waktunya masih jauh di bawah 24 jam. Apakah pasti tidak ada yang terlambat?

Belum tentu. Yang berbahaya adalah saat **ketiganya jatuh tempo bersamaan**. Kalau pada saat paling sibuk itu pun semuanya selesai, saat lain pasti aman.

Jadi cukup hitung satu keadaan: semua dimulai bersamaan. Itulah inti analisis waktu respons.`,
    istilah: [
      { awam: 'lama kerja, jarak ulang, dan tenggat', teknis: 'C, T, D' },
      { awam: 'porsi waktu prosesor yang terpakai', teknis: 'utilisasi U' },
      { awam: 'waktu selesai paling lambat', teknis: 'worst-case response time' },
      { awam: 'yang paling sering diberi prioritas tertinggi', teknis: 'rate monotonic (RM)' },
      { awam: 'yang tenggatnya paling dekat didahulukan', teknis: 'earliest deadline first (EDF)' }
    ],
    uji: [
      'Kenapa pemakaian prosesor 80% belum tentu aman?',
      'Kenapa "yang paling penting didahulukan" bisa membuat semuanya gagal?',
      'Kenapa EDF bisa berhasil saat prioritas tetap gagal?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung waktu respons terburuk setiap tugas dengan tangan dan memilih aturan prioritas yang tepat.',
    alat: ['Kertas', 'Lembar kerja', 'Python'],
    langkah: [
      { judul: 'Daftar tugasnya',
        isi: `C terburuk, T, dan D untuk masing-masing.` },
      { judul: 'Uji cepat',
        isi: `Kalau U di bawah batas, selesai: pasti aman.` },
      { judul: 'Uji tepat',
        isi: `Hitung R = C + gangguan, ulangi sampai angkanya tetap.` },
      { judul: 'Bandingkan',
        isi: `R harus tidak lebih dari D untuk setiap tugas.` },
      { judul: 'Sisakan ruang',
        isi: `C bisa meleset, dan fitur baru pasti datang.` }
    ],
    cek: [
      'C adalah nilai terburuk, bukan rata-rata',
      'Waktu menunggu kunci ikut dihitung',
      'Prioritas mengikuti tenggat atau periode',
      'Masih ada sisa untuk perubahan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dua tugas yang gagal dengan prioritas tetap, berhasil dengan EDF',

  konsep: `
**Rumus waktu respons**

R = C + jumlah dari ⌈R / T_j⌉ × C_j untuk semua tugas j yang lebih penting. R muncul di kedua sisi, jadi mulai dari R = C dan hitung ulang sampai tidak berubah. Topik Penjadwalan di Sistem Tertanam memperkenalkannya; di sini dipakai untuk membandingkan aturan.

**Tiga aturan prioritas**

| Aturan | Yang didahulukan | Cocok saat |
|---|---|---|
| RM | periode terpendek | tenggat = periode |
| DM | tenggat terpendek | tenggat lebih pendek dari periode |
| EDF | tenggat terdekat saat ini | prioritas boleh berubah |

RM dan DM adalah pilihan terbaik di antara prioritas **tetap**. Kalau keduanya gagal, tidak ada urutan tetap lain yang berhasil.

**Kekuatan EDF**

Untuk tugas berkala yang tenggatnya sama dengan periodenya di satu prosesor, EDF berhasil selama U tidak lebih dari 100%. Batas prioritas tetap bisa jauh di bawah itu.

**Kelemahan EDF**

Saat kelebihan beban, tidak bisa ditebak siapa yang terlambat. Dengan prioritas tetap, yang pertama dikorbankan selalu yang prioritasnya terendah. Itu salah satu alasan banyak RTOS memakai prioritas tetap.

**Batas analisis ini**

Rumusnya menganggap satu prosesor, tugas bisa disela, dan tidak saling menunggu. Topik berikutnya menambahkan waktu menunggu kunci.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`R = C
while True:
    baru = C + sum(ceil(R / T[m]) * Cs[m] for m in lebih_penting)
    if baru == R or baru > D:
        break
    R = baru`,
      penjelasan: `
**Bagian 1**: keduanya melewati batas aman RM (78,0% dan 82,8%), jadi uji cepat hanya bisa menjawab "belum tahu".

**Bagian 2**: hitungan tepat memberi jawaban. Himpunan A aman; "layar" selesai paling lambat di 14 dari 16. Himpunan B terlambat: 11 dari 10.

**Bagian 3**: simulasi setuju dengan hitungan. Pada B, RM melewatkan tenggat di waktu 10, sedangkan EDF tidak pernah. Kodenya hanya beda satu kunci pengurutan.

**Bagian 4**: memberi "layar" prioritas tertinggi karena dianggap penting membuat motor gagal: 9 dari 8.

**Bagian 5**: alarm berjalan jarang (tiap 20) tetapi tenggatnya 3. Kalau diurutkan menurut periode, ia selesai di 6. Menurut tenggat, di 1.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Menjamin tenggat sebelum alatnya dibuat:
# waktu respons terburuk dan EDF.
# ============================================
from math import ceil, gcd
from functools import reduce

# nama: (lama terburuk C, periode T, tenggat D)
A = {"motor": (2, 8, 8), "sensor": (3, 10, 10), "layar": (4, 16, 16)}
B = {"motor": (3, 7, 7), "sensor": (5, 10, 10)}


def respons(S, urut):
    """R = C + gangguan semua tugas yang lebih penting."""
    H = {}
    for i, n in enumerate(urut):
        C, _, D = S[n]
        R = C
        while True:
            baru = C + sum(ceil(R / S[m][1]) * S[m][0] for m in urut[:i])
            if baru == R or baru > D:
                break
            R = baru
        H[n] = baru
    return H


def simulasi(S, aturan):
    """Per satuan waktu, sampai pola tugas berulang."""
    H = reduce(lambda a, b: a * b // gcd(a, b), (T for _, T, _ in S.values()))
    kerja, garis, gagal = [], "", []
    for t in range(H):
        for n, (C, T, D) in S.items():
            if t % T == 0:
                kerja.append([n, C, t + D, t])
        for k in kerja:
            if t == k[2] and k[1] > 0:
                gagal.append((k[0], t))
        kerja = [k for k in kerja if k[1] > 0 and k[2] > t]
        if kerja:
            k = min(kerja, key=lambda k: aturan(S, k))
            k[1] -= 1
            garis += k[0][0]
        else:
            garis += "."
    return garis, gagal


RM = lambda S, k: (S[k[0]][1], k[3])       # periode terpendek
EDF = lambda S, k: (k[2], k[3])            # tenggat terdekat
print("1) Uji cepat menurut pemakaian")
for n, S in (("A", A), ("B", B)):
    U = sum(C / T for C, T, _ in S.values())
    b = len(S) * (2 ** (1 / len(S)) - 1)
    print(f"   {n}: terpakai {U:.1%}, batas aman RM {b:.1%} ->",
          "pasti aman" if U <= b else "belum tahu")

print("\n2) Uji tepat: waktu respons terburuk")
for n, S in (("A", A), ("B", B)):
    H = respons(S, sorted(S, key=lambda k: S[k][1]))
    print(f"   {n}:", {k: f"{v}/{S[k][2]}" for k, v in H.items()},
          "aman" if all(v <= S[k][2] for k, v in H.items()) else "TERLAMBAT")

print("\n3) Dijalankan (huruf depan tugas, titik = menganggur)")
for n, S, nama, f in (("A", A, "RM ", RM), ("B", B, "RM ", RM),
                      ("B", B, "EDF", EDF)):
    g, x = simulasi(S, f)
    print(f"   {n} {nama}: {g[:42]}  terlambat: {x[:2] or 'tidak ada'}")

print("\n4) Prioritas menurut 'kepentingan' bisa menggagalkan")
H = respons(A, ["layar", "sensor", "motor"])
print("   layar paling utama:", {k: f"{v}/{A[k][2]}" for k, v in H.items()})

print("\n5) Tenggat lebih pendek dari periode")
C = {"alarm": (1, 20, 3), "motor": (2, 5, 5), "catat": (3, 12, 12)}
for nama, kunci in (("periode", 1), ("tenggat", 2)):
    u = sorted(C, key=lambda k: C[k][kunci])
    print(f"   urut {nama}: {u} ->",
          {k: f"{v}/{C[k][2]}" for k, v in respons(C, u).items()})`
  },

  output: `1) Uji cepat menurut pemakaian
   A: terpakai 80.0%, batas aman RM 78.0% -> belum tahu
   B: terpakai 92.9%, batas aman RM 82.8% -> belum tahu

2) Uji tepat: waktu respons terburuk
   A: {'motor': '2/8', 'sensor': '5/10', 'layar': '14/16'} aman
   B: {'motor': '3/7', 'sensor': '11/10'} TERLAMBAT

3) Dijalankan (huruf depan tugas, titik = menganggur)
   A RM : mmssslllmmsssl..mmllssslmml...ssmmsllll.mm  terlambat: tidak ada
   B RM : mmmssssmmmssssmmms..smmmssssmmmssssmmms.ss  terlambat: [('sensor', 10)]
   B EDF: mmmsssssmmmsssssmmm.smmmssssmmmsssssmmm.ss  terlambat: tidak ada

4) Prioritas menurut 'kepentingan' bisa menggagalkan
   layar paling utama: {'layar': '4/16', 'sensor': '7/10', 'motor': '9/8'}

5) Tenggat lebih pendek dari periode
   urut periode: ['motor', 'catat', 'alarm'] -> {'motor': '2/5', 'catat': '5/12', 'alarm': '6/3'}
   urut tenggat: ['alarm', 'motor', 'catat'] -> {'alarm': '1/3', 'motor': '3/5', 'catat': '8/12'}`,

  proyek: [
    {
      nama: 'Game ular: satu tugas pun punya tenggat (proyek PBO)',
      isi: `Game ular semester tigaku hanya punya satu tugas berkala: setiap **200 ms**, ular bergerak, tabrakan diperiksa, dan layar digambar ulang. Dengan rumus di atas, R = C, jadi syaratnya sederhana: seluruh pekerjaan itu harus di bawah 200 ms. Longgar sekali.

Sekarang misalkan aku ingin menambah tiga hal. Angka C di bawah ini **andaian**, bukan hasil ukur:

| Tugas | C | T | Waktu respons |
|---|---|---|---|
| suara | 5 ms | 20 ms | 5 ms |
| gambar halus | 8 ms | 33 ms | 13 ms |
| gerak ular | 10 ms | 200 ms | 28 ms |

Totalnya 54% dan semuanya aman. Cara mendapatkan angka 28: mulai dari 10, tambah suara dan gambar yang menyela, ulangi sampai tetap (10 → 23 → 28 → 28).

Yang kupelajari: "gerak ular" adalah inti permainannya, tetapi prioritasnya justru paling **rendah**. Ia bisa menunggu 28 ms tanpa ada yang sadar, sedangkan suara yang terlambat 28 ms langsung terdengar putus.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira U di bawah 100% pasti aman',
      kenapa: 'Itu hanya berlaku untuk EDF dengan syarat tertentu.',
      benar: 'Hitung waktu respons terburuknya.'
    },
    {
      salah: 'Memberi prioritas menurut kepentingan',
      kenapa: 'Tugas penting yang jarang dan panjang menggagalkan yang pendek.',
      benar: 'Urutkan menurut periode atau tenggat.'
    },
    {
      salah: 'Memakai C rata-rata',
      kenapa: 'Buktinya runtuh begitu ada putaran yang lambat.',
      benar: 'Pakai C terburuk; lihat topik WCET.'
    },
    {
      salah: 'Menyerah saat uji cepat gagal',
      kenapa: 'Uji cepat hanya syarat cukup.',
      benar: 'Lanjutkan ke uji tepat.'
    }
  ],

  analogi: `Dapur kecil dengan satu kompor. Telur ceplok harus diangkat dalam 3 menit, rendang boleh 3 jam. Rendang lebih mewah, tetapi telur yang didahulukan. Bukan karena telur lebih penting, melainkan karena rendang sanggup menunggu.`,

  latihan: [
    'Hitung dengan tangan waktu respons "layar" di himpunan A.',
    'Naikkan C sensor di A sedikit demi sedikit. Kapan mulai gagal?',
    'Buat tiga tugas yang lolos EDF tetapi gagal RM.',
    'Tambahkan satu tugas ke tabel game ular dan periksa ulang.'
  ],
  kunci: [
    {
      petunjuk: 'Mulai dari R = 4, lalu tambahkan berapa kali motor dan sensor sempat menyela. Ulangi sampai tidak berubah.',
      jawab: `Layar: C = 4. Motor: 2 tiap 8. Sensor: 3 tiap 10.

| Putaran | Motor menyela | Sensor menyela | R baru |
|---|---|---|---|
| mulai | | | 4 |
| 1 | ⌈4/8⌉ = 1 kali → 2 | ⌈4/10⌉ = 1 kali → 3 | 4 + 2 + 3 = 9 |
| 2 | ⌈9/8⌉ = 2 kali → 4 | ⌈9/10⌉ = 1 kali → 3 | 4 + 4 + 3 = 11 |
| 3 | ⌈11/8⌉ = 2 kali → 4 | ⌈11/10⌉ = 2 kali → 6 | 4 + 4 + 6 = 14 |
| 4 | ⌈14/8⌉ = 2 kali → 4 | ⌈14/10⌉ = 2 kali → 6 | 14, **berhenti** |

**Waktu respons terburuk 14, tenggatnya 16.** Aman, dengan sisa 2.

**Kenapa harus diulang?** Selama layar bekerja lebih lama, lebih banyak penyela sempat datang, sehingga ia lebih lama lagi. Hitungan berhenti saat tidak ada penyela baru.

**Kalau R melewati tenggat, berhenti saja.** Hasilnya sudah pasti gagal.`
    },
    {
      petunjuk: 'Ulangi hitungan waktu respons dengan C sensor 3, 4, 5, dan seterusnya. Perhatikan siapa yang gagal lebih dulu.',
      bahasa: 'python',
      kode: `from math import ceil
def respons(S):
    u = sorted(S, key=lambda k: S[k][1]); H = {}
    for i, n in enumerate(u):
        C, D = S[n]; R = C
        while (b := C + sum(ceil(R / S[m][1]) * S[m][0] for m in u[:i])) != R and b <= 200: R = b
        H[n] = (b, D)
    return H
for c in (3, 4, 5, 6, 7, 8, 9):
    S = {"motor": (2, 8), "sensor": (c, 10), "layar": (4, 16)}; H = respons(S); gagal = [n for n, (r, d) in H.items() if r > d]; print(f"C sensor {c}: terpakai {sum(C / T for C, T in S.values()):>4.0%}", {n: f"{r}/{d}" if r <= 200 else f"tak terbatas/{d}" for n, (r, d) in H.items()}, f"-> {', '.join(gagal)} gagal" if gagal else "-> aman")`,
      keluaran: `C sensor 3: terpakai  80% {'motor': '2/8', 'sensor': '5/10', 'layar': '14/16'} -> aman
C sensor 4: terpakai  90% {'motor': '2/8', 'sensor': '6/10', 'layar': '16/16'} -> aman
C sensor 5: terpakai 100% {'motor': '2/8', 'sensor': '7/10', 'layar': '20/16'} -> layar gagal
C sensor 6: terpakai 110% {'motor': '2/8', 'sensor': '8/10', 'layar': '30/16'} -> layar gagal
C sensor 7: terpakai 120% {'motor': '2/8', 'sensor': '11/10', 'layar': '80/16'} -> sensor, layar gagal
C sensor 8: terpakai 130% {'motor': '2/8', 'sensor': '12/10', 'layar': 'tak terbatas/16'} -> sensor, layar gagal
C sensor 9: terpakai 140% {'motor': '2/8', 'sensor': '13/10', 'layar': 'tak terbatas/16'} -> sensor, layar gagal`,
      catatan: `**Yang gagal lebih dulu adalah layar, bukan sensor.** Sensor yang bertambah lambat menghukum tugas di bawahnya.

**Mulai gagal di C = 5.** Di C = 4 semuanya masih tepat waktu, tetapi layar selesai persis di tenggatnya, 16 dari 16. Tidak ada sisa sama sekali.

**Lihat baris C = 5: terpakainya tepat 100%, bukan lebih.** Dengan EDF himpunan ini masih berhasil. Dengan prioritas tetap tidak. Itulah kenapa pemakaian saja tidak cukup untuk menyatakan aman.`
    },
    {
      petunjuk: 'Cari tiga pasang (C, T) yang jumlah C/T-nya di bawah atau sama dengan 100%, tetapi waktu responsnya melewati periode.',
      bahasa: 'python',
      kode: `from math import ceil, lcm
def rm(S):
    S = sorted(S, key=lambda x: x[1])
    for i, (C, T) in enumerate(S):
        R = C
        while (b := C + sum(ceil(R / t) * c for c, t in S[:i])) != R:
            R = b
            if R > T: return False
    return True
def edf(S):
    kerja, H = [], lcm(*(t for _, t in S))
    for t in range(H + 1):
        kerja = [k for k in kerja if k[1]]
        if any(k[0] <= t for k in kerja): return False
        kerja += [[t + T, C] for C, T in S if t % T == 0]
        if kerja: min(kerja)[1] -= 1
    return True
calon = [(c, t) for t in (4, 5, 6, 8, 10) for c in (1, 2, 3)]; H = [(a, b, c) for a in calon for b in calon for c in calon if a[1] < b[1] < c[1] and sum(x / y for x, y in (a, b, c)) <= 1 and not rm((a, b, c))]
print(len(H), "himpunan lolos hitungan 100% tetapi gagal RM; semuanya lolos EDF:", all(edf(S) for S in H))
for S in sorted(H, key=lambda S: sum(c / t for c, t in S))[:3]: print("  ", S, f"terpakai {sum(c / t for c, t in S):.0%}")`,
      keluaran: `25 himpunan lolos hitungan 100% tetapi gagal RM; semuanya lolos EDF: True
   ((2, 6), (2, 8), (3, 10)) terpakai 88%
   ((1, 5), (2, 6), (3, 8)) terpakai 91%
   ((2, 6), (3, 8), (2, 10)) terpakai 91%`,
      catatan: `**Setiap baris adalah jawaban yang benar,** ditulis sebagai (lama, periode).

**Kenapa EDF selalu lolos?** Untuk tugas berkala yang tenggatnya sama dengan periodenya, EDF berhasil selama pemakaiannya tidak lebih dari 100%. Simulasinya hanya membuktikan ulang.

**RM kalah karena prioritasnya tetap.** Tugas berperiode pendek selalu menang, walaupun tenggat tugas lain tinggal satu langkah lagi.`
    },
    {
      petunjuk: 'Pilih tugas baru, taksir C dan T-nya, lalu hitung ulang waktu respons **semua** tugas yang periodenya lebih panjang.',
      jawab: 'Tugas baru: menyimpan skor ke berkas, C = 15 ms, T = 100 ms.',
      bahasa: 'python',
      kode: `from math import ceil
def respons(S):
    u = sorted(S, key=lambda k: S[k][1]); H = {}
    for i, n in enumerate(u):
        C = S[n][0]; R = C
        while (b := C + sum(ceil(R / S[m][1]) * S[m][0] for m in u[:i])) != R and b < 1000: R = b
        H[n] = b
    return H
A = {"suara": (5, 20), "gambar halus": (8, 33), "gerak ular": (10, 200)}
for ket, S in (("semula", A), ("+ simpan skor 15 tiap 100", {**A, "simpan skor": (15, 100)}), ("+ simpan skor 40 tiap 100", {**A, "simpan skor": (40, 100)}), ("+ lawan komputer 120 tiap 200", {**A, "lawan": (120, 201)})):
    H = respons(S); print(f"{ket:<30} terpakai {sum(c / t for c, t in S.values()):.0%} |", ", ".join(f"{n} {r}/{S[n][1]}" + (" GAGAL" if r > S[n][1] else "") for n, r in H.items()))`,
      keluaran: `semula                         terpakai 54% | suara 5/20, gambar halus 13/33, gerak ular 28/200
+ simpan skor 15 tiap 100      terpakai 69% | suara 5/20, gambar halus 13/33, simpan skor 33/100, gerak ular 56/200
+ simpan skor 40 tiap 100      terpakai 94% | suara 5/20, gambar halus 13/33, simpan skor 89/100, gerak ular 99/200
+ lawan komputer 120 tiap 200  terpakai 114% | suara 5/20, gambar halus 13/33, gerak ular 28/200, lawan 287/201 GAGAL`,
      catatan: `**Menyimpan skor aman,** tetapi waktu respons gerak ular naik dua kali lipat, dari 28 menjadi 56. Tugas baru selalu memengaruhi yang di bawahnya.

**Lawan komputer 120 ms tidak muat.** (Periodenya ditulis 201 supaya ia berada di bawah gerak ular.) Suara, gambar, dan ular tetap tepat waktu, tetapi lawannya terlambat. Itulah sifat prioritas tetap: yang dikorbankan bisa ditebak.

**Jalan keluarnya:** potong perhitungan lawannya menjadi beberapa bagian kecil, atau kurangi kedalamannya. Ular tidak butuh lawan yang sempurna.

**Angka C di sini masih andaian.** Ukur dulu di komputermu, lalu tambahkan cadangan.`
    }
  ]
});

TOPICS.push({
  id: 'rt-sumber-daya',
  judul: 'Sumber Daya Bersama: Pewarisan & Langit-langit Prioritas',
  kategori: 'rt',
  tag: ['mutex', 'inversi prioritas', 'pewarisan prioritas', 'priority ceiling', 'blocking', 'kunci', 'deadlock'],
  ringkas: 'Tugas penting bisa tertahan oleh tugas sepele yang memegang kunci. Pewarisan dan langit-langit prioritas membatasi lamanya.',

  fungsi: `**Membuat waktu menunggu kunci punya batas yang bisa dihitung.**

Terpakai di:

- **RTOS** — mutex dengan pewarisan prioritas
- **Bus dan sensor bersama** — dua tugas memakai kabel yang sama
- **Basis data** — transaksi panjang menahan transaksi lain
- **Aplikasi biasa** — memegang kunci sambil menunggu internet`,

  feynman: {
    inti: `Direktur ingin memakai ruang rapat, tetapi staf magang sedang di dalam merapikan kursi. Wajar, sebentar lagi selesai. Lalu datang manajer yang berkata kepada si magang, "Tinggalkan dulu, bantu aku dua jam."

Manajer tidak butuh ruang rapat. Tetapi karena ia menarik si magang, ruangannya tetap terkunci. **Direktur menunggu dua jam karena manajer**, yang pangkatnya lebih rendah.

Obatnya: selama direktur menunggu, si magang **meminjam pangkat direktur**. Manajer tidak bisa lagi menariknya. Ia selesai, membuka pintu, lalu kembali menjadi magang.`,
    istilah: [
      { awam: 'tugas penting tertahan tugas tak berkepentingan', teknis: 'priority inversion' },
      { awam: 'pemegang kunci meminjam prioritas penunggunya', teknis: 'priority inheritance' },
      { awam: 'prioritas tertinggi di antara semua pemakai kunci', teknis: 'priority ceiling' },
      { awam: 'waktu menunggu tugas yang lebih rendah', teknis: 'blocking time (B)' },
      { awam: 'saling menunggu selamanya', teknis: 'deadlock' }
    ],
    uji: [
      'Kenapa menambah panjang tugas "Sedang" memperlambat tugas "Tinggi"?',
      'Kenapa pewarisan prioritas tidak mencegah deadlock?',
      'Bagaimana langit-langit prioritas mencegahnya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengenali inversi prioritas, memilih protokol kunci, dan memasukkan waktu menunggu ke dalam hitungan tenggat.',
    alat: ['Dokumentasi mutex RTOS', 'Kertas untuk menggambar garis waktu', 'Python'],
    langkah: [
      { judul: 'Daftar kuncinya',
        isi: `Siapa memakai apa, dan berapa lama paling lama.` },
      { judul: 'Pendekkan isinya',
        isi: `Hanya yang benar-benar berbagi yang boleh di dalam kunci.` },
      { judul: 'Nyalakan pewarisan',
        isi: `Sering berupa pilihan yang harus dipilih sendiri.` },
      { judul: 'Hitung B',
        isi: `Bagian terkunci terpanjang milik tugas yang lebih rendah.` },
      { judul: 'Masukkan ke R',
        isi: `R = C + B + gangguan.` }
    ],
    cek: [
      'Tidak ada operasi lambat di dalam kunci',
      'Pewarisan atau langit-langit prioritas aktif',
      'Urutan mengambil kunci selalu sama',
      'B sudah masuk hitungan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — tugas penting yang menunggu 15, lalu 27, karena orang lain',

  konsep: `
**Dua macam menunggu**

Menunggu pemegang kunci menyelesaikan bagian terkuncinya tidak bisa dihindari, dan lamanya diketahui. Menunggu tugas tengah yang kebetulan menyela tidak ada batasnya. Protokol kunci menghapus yang kedua.

**Tiga cara**

| Cara | Menunggu tugas tengah? | Deadlock? |
|---|---|---|
| mutex biasa | ya, tanpa batas | mungkin |
| pewarisan prioritas | tidak | mungkin |
| langit-langit prioritas | tidak | tidak mungkin |

**Langit-langit prioritas**

Setiap kunci diberi angka: prioritas tertinggi di antara semua yang pernah memakainya. Sebuah tugas hanya boleh mengambil kunci kalau prioritasnya **di atas** langit-langit semua kunci yang sedang dipegang orang lain. Kalau tidak, ia menunggu, bahkan ketika kunci yang ia minta sedang bebas.

Terasa terlalu hati-hati, tetapi hasilnya kuat: tidak ada deadlock, dan setiap tugas terhalang **paling banyak satu kali**.

**Waktu menunggu ke dalam rumus**

R = C + B + gangguan. B adalah bagian terkunci terpanjang milik tugas berprioritas lebih rendah yang bisa menghalangi. Karena itu memendekkan bagian terkunci langsung memperbaiki tenggat tugas lain.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`if milik.get(a, n) != n:
    halang[n] = milik[a]
for n, m in halang.items():
    S[m]["p"] = max(S[m]["p"], S[n]["p"])`,
      penjelasan: `
**Bagian 1**: huruf menunjukkan siapa yang berjalan. Tanpa pewarisan, delapan S menyela di tengah dan Tinggi selesai di 15. Dengan pewarisan, R langsung melanjutkan dan Tinggi selesai di **7**.

**Bagian 2**: Sedang diperpanjang dari 2 ke 20, Tinggi ikut mundur dari 9 ke 27. Dengan pewarisan tetap 7. Itulah arti "punya batas".

**Bagian 3**: dua kunci diambil dengan urutan terbalik. Biasa dan pewarisan sama-sama macet. Dengan langit-langit, Tinggi ditahan sebentar dan keduanya selesai.

**Bagian 5**: bagian terkunci dipendekkan dari 6 ke 1, dan Tinggi selesai di 2, bukan 7. Jumlah kerja Rendah tidak berkurang; hanya dipindah ke luar kunci.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Kunci bersama: tugas penting menunggu tugas
# sepele, dan cara membatasinya.
# ============================================


def jalan(tugas, cara, langit=None, batas=60):
    """tugas: nama -> (prioritas, mulai, langkah). Langkah: 'k' kerja,
    '+A' kunci A, '-A' lepas A. Prioritas besar = penting."""
    S = {n: {"p": p, "asli": p, "t": t, "L": list(L), "kunci": []}
         for n, (p, t, L) in tugas.items()}
    milik, garis, selesai = {}, "", {}
    for t in range(batas):
        while True:
            siap = [n for n in S if S[n]["t"] <= t and S[n]["L"]]
            for n in siap:
                S[n]["p"] = S[n]["asli"]
            halang = {}
            for n in siap:                 # siapa menunggu siapa?
                a = S[n]["L"][0]
                if a[0] == "+" and milik.get(a[1], n) != n:
                    halang[n] = milik[a[1]]
                elif a[0] == "+" and cara == "langit-langit":
                    x = [(langit[k], m) for k, m in milik.items() if m != n]
                    if x and max(x)[0] >= S[n]["asli"]:
                        halang[n] = max(x)[1]
            if cara != "biasa":            # wariskan prioritas
                for _ in S:
                    for n, m in halang.items():
                        S[m]["p"] = max(S[m]["p"], S[n]["p"])
            bisa = [n for n in siap if n not in halang]
            if not bisa:
                break
            n = max(bisa, key=lambda n: S[n]["p"])
            a = S[n]["L"].pop(0)
            if a[0] == "+":
                milik[a[1]] = n
            elif a[0] == "-":
                del milik[a[1]]
            if not S[n]["L"]:
                selesai[n] = t + (a == "k")
            if a == "k":
                break
        if not siap:
            break
        garis += n[0] if bisa else "!"
        if not bisa:
            return garis[:26] + " MACET", selesai
    return garis, selesai


print("1) Tugas Tinggi terhalang Rendah, lalu Sedang menyela")
T = {"Rendah": (1, 0, ["k", "+A", "k", "k", "k", "-A", "k"]),
     "Tinggi": (3, 2, ["k", "+A", "k", "-A", "k"]),
     "Sedang": (2, 4, ["k"] * 8)}
for c in ("biasa", "pewarisan"):
    g, s = jalan(T, c)
    print(f"   {c:<10}: {g}  Tinggi selesai di {s['Tinggi']}")

print("\n2) Sedang makin panjang, Tinggi makin lama?")
for n in (2, 8, 20):
    X = {**T, "Sedang": (2, 4, ["k"] * n)}
    print(f"   Sedang {n:2}: biasa {jalan(X, 'biasa')[1]['Tinggi']:2},"
          f" pewarisan {jalan(X, 'pewarisan')[1]['Tinggi']}")

print("\n3) Dua kunci dengan urutan terbalik")
D = {"Rendah": (1, 0, ["+A", "k", "k", "+B", "k", "-B", "-A"]),
     "Tinggi": (3, 1, ["+B", "k", "+A", "k", "-A", "-B"])}
for c in ("biasa", "pewarisan", "langit-langit"):
    g, s = jalan(D, c, {"A": 3, "B": 3})
    print(f"   {c:<14}: {g:<14} selesai: {s}")

print("\n4) Batas menunggu masuk ke hitungan tenggat")
C, B, lain, T1 = 2, 3, 1, 5
R = C + B
while True:
    baru = C + B + -(-R // T1) * lain
    if baru == R:
        break
    R = baru
print(f"   kerja {C}, terhalang paling lama {B}, disela {lain} tiap {T1}"
      f" -> respons terburuk {R}")

print("\n5) Memendekkan bagian terkunci")
for isi in (["k"] * 6, ["k"]):
    X = {"Rendah": (1, 0, ["+A"] + isi + ["-A"] + ["k"] * (7 - len(isi))),
         "Tinggi": (3, 1, ["+A", "k", "-A"])}
    print(f"   terkunci {len(isi)} satuan: Tinggi selesai di"
          f" {jalan(X, 'pewarisan')[1]['Tinggi']}")`
  },

  output: `1) Tugas Tinggi terhalang Rendah, lalu Sedang menyela
   biasa     : RRTRSSSSSSSSRTTR  Tinggi selesai di 15
   pewarisan : RRTRRTTSSSSSSSSR  Tinggi selesai di 7

2) Sedang makin panjang, Tinggi makin lama?
   Sedang  2: biasa  9, pewarisan 7
   Sedang  8: biasa 15, pewarisan 7
   Sedang 20: biasa 27, pewarisan 7

3) Dua kunci dengan urutan terbalik
   biasa         : RTR! MACET     selesai: {}
   pewarisan     : RTR! MACET     selesai: {}
   langit-langit : RRRTT          selesai: {'Rendah': 3, 'Tinggi': 5}

4) Batas menunggu masuk ke hitungan tenggat
   kerja 2, terhalang paling lama 3, disela 1 tiap 5 -> respons terburuk 7

5) Memendekkan bagian terkunci
   terkunci 6 satuan: Tinggi selesai di 7
   terkunci 1 satuan: Tinggi selesai di 2`,

  proyek: [
    {
      nama: 'Menunggu WhatsApp sambil memegang kunci (proyek Manajemen Proyek Informatika)',
      isi: `Saat cucian ditandai "siap diambil", aplikasi laundry kelompokku mengubah status, mencatat riwayat, lalu mengirim pesan WhatsApp. Ketiganya ada di dalam **satu transaksi basis data**.

Artinya, sesudah baris pesanan diubah dan sebelum transaksinya selesai, program menunggu jawaban server WhatsApp. Kodenya tidak menetapkan batas waktu sendiri, jadi yang berlaku bawaan Laravel: 30 detik. Di basis data seperti MySQL, baris itu tetap terkunci selama menunggu. Kasir lain yang ingin mengubah pesanan yang sama ikut menunggu.

Untuk satu outlet, dampaknya hampir tidak terasa. Tetapi bentuknya persis Bagian 5: pekerjaan yang tidak perlu kunci ada di dalam kunci.

Susunan yang lebih baik:

- Di dalam transaksi: ubah status, catat riwayat, tulis "pesan perlu dikirim"
- Setelah transaksi selesai: kirim pesannya, lalu catat hasilnya
- Beri batas waktu pendek, misalnya 5 detik

Ada untung kedua. Dengan susunan sekarang, pesan bisa terlanjur terkirim padahal transaksinya batal, misalnya karena server mati tepat setelah mengirim. Pelanggan diberi tahu cuciannya siap, sedangkan di aplikasi belum.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memegang kunci sambil menunggu jaringan',
      kenapa: 'Lamanya ditentukan pihak luar.',
      benar: 'Keluarkan dari bagian terkunci.'
    },
    {
      salah: 'Menganggap pewarisan mencegah deadlock',
      kenapa: 'Ia hanya mengatur prioritas.',
      benar: 'Samakan urutan mengambil kunci, atau pakai langit-langit.'
    },
    {
      salah: 'Lupa menyalakan pewarisan',
      kenapa: 'Di sebagian sistem bawaannya mati.',
      benar: 'Periksa jenis mutex yang dibuat.'
    },
    {
      salah: 'Tidak menghitung B',
      kenapa: 'Bukti tenggatnya terlalu optimis.',
      benar: 'Tambahkan bagian terkunci terpanjang dari bawah.'
    }
  ],

  analogi: `Ambulans terjebak di belakang truk sampah di jalan satu lajur, dan mobil-mobil dari gang terus menyelip di depan truk. Memberi truk itu hak lewat seperti ambulans membuatnya cepat keluar dari jalan. Truknya tidak menjadi penting; ia hanya harus cepat menyingkir.`,

  latihan: [
    'Gambar garis waktu Bagian 1 dengan tangan dan cocokkan.',
    'Balik urutan kunci salah satu tugas di Bagian 3. Masih macet?',
    'Tambahkan tugas ketiga yang memakai kunci A. Berapa langit-langitnya?',
    'Cari di proyekmu kunci atau transaksi yang di dalamnya ada panggilan jaringan.'
  ],
  kunci: [
    {
      petunjuk: 'Tulis angka waktu 0 sampai 15 di sumbu mendatar. Di setiap kotak, tanyakan: siapa prioritas tertinggi yang **bisa** berjalan?',
      bahasa: 'teks',
      kode: ` waktu      0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15
 biasa      R [R] T [R  S  S  S  S  S  S  S  S  R] T  T  R
                  |                             |
                  T meminta A di waktu 3        R melepas A

 pewarisan  R [R] T [R  R] T  T  S  S  S  S  S  S  S  S  R
                  |      |
                  T meminta A, R mewarisi prioritas T`,
      catatan: `Tanda \`[\` dan \`]\` menunjukkan saat Rendah memegang kunci A.

**Baca baris "biasa" di waktu 4 sampai 11.** Sedang berjalan delapan langkah, padahal Tinggi sudah menunggu sejak waktu 3. Sedang tidak memakai kunci apa pun. Ia menang hanya karena prioritasnya di atas Rendah.

**Baca baris "pewarisan" di waktu 4.** Rendah meminjam prioritas Tinggi, sehingga Sedang tidak bisa menyelanya. Rendah selesai, melepas kunci, lalu langsung kembali menjadi rendah.

**Kerjanya sama banyak di kedua baris:** 16 langkah. Yang berubah hanya urutannya, dan Tinggi selesai di 7, bukan 15.

**Kalau gambarmu berbeda satu kotak,** periksa saat kunci dilepas. Melepas kunci tidak memakan waktu di model ini.`
    },
    {
      petunjuk: 'Kalau kedua tugas mengambil A dulu baru B, siapa yang bisa memegang B sambil menunggu A?',
      bahasa: 'python',
      kode: `def jalan(T):
    S = {n: [p, t, list(L)] for n, (p, t, L) in T.items()}; milik, garis = {}, ""
    for t in range(40):
        while True:
            siap = [n for n in S if S[n][1] <= t and S[n][2]]; bisa = [n for n in siap if S[n][2][0][0] != "+" or milik.get(S[n][2][0][1], n) == n]
            if not bisa: break
            n = max(bisa, key=lambda n: S[n][0]); a = S[n][2].pop(0)
            if a[0] == "+": milik[a[1]] = n
            elif a[0] == "-": del milik[a[1]]
            else: garis += n[0]; break
        if not siap and t > 1: return garis + "  selesai semua"
        if siap and not bisa: return garis + f"  MACET, pemegang kunci: {milik}"
R = ["+A", "k", "k", "+B", "k", "-B", "-A"]
print("Rendah A-B, Tinggi B-A:", jalan({"Rendah": (1, 0, R), "Tinggi": (3, 1, ["+B", "k", "+A", "k", "-A", "-B"])})); print("Rendah A-B, Tinggi A-B:", jalan({"Rendah": (1, 0, R), "Tinggi": (3, 1, ["+A", "k", "+B", "k", "-B", "-A"])}))`,
      keluaran: `Rendah A-B, Tinggi B-A: RTR  MACET, pemegang kunci: {'A': 'Rendah', 'B': 'Tinggi'}
Rendah A-B, Tinggi A-B: RRRTT  selesai semua`,
      catatan: `**Tidak macet lagi.** Tinggi meminta A lebih dulu, dan A sedang dipegang, jadi ia menunggu **tanpa memegang apa pun**. Lingkaran saling menunggu tidak bisa terbentuk.

**Aturannya berlaku untuk berapa pun kuncinya:** beri setiap kunci nomor, dan semua tugas mengambilnya dari nomor kecil ke besar.

**Kesulitannya di kode sungguhan:** kunci kedua sering diambil di dalam fungsi lain yang tidak kamu tulis. Karena itu jangan memanggil fungsi asing selagi memegang kunci.

**Di basis data sama saja.** Dua transfer uang yang berlawanan arah bisa macet. Kuncilah selalu rekening bernomor kecil lebih dulu.`
    },
    {
      petunjuk: 'Langit-langit sebuah kunci = prioritas tertinggi di antara **semua** tugas yang pernah memakainya.',
      jawab: `Kunci A sekarang dipakai Rendah (1) dan Tinggi (3), jadi langit-langitnya 3.

| Tugas ketiga yang memakai A | Langit-langit A |
|---|---|
| Sedang, prioritas 2 | tetap **3** |
| Darurat, prioritas 4 | menjadi **4** |`,
      bahasa: 'python',
      kode: `PAKAI = {"Rendah": (1, "AB"), "Tinggi": (3, "AB")}
def langit(P): return {k: max(p for p, K in P.values() if k in K) for k in "AB"}
print("semula             :", langit(PAKAI)); print("+ Sedang (2) pakai A:", langit({**PAKAI, "Sedang": (2, "A")})); print("+ Darurat (4) pakai A:", langit({**PAKAI, "Darurat": (4, "A")}))
print("kalau hanya Sedang dan Rendah yang memakai B:", langit({"Rendah": (1, "AB"), "Sedang": (2, "B"), "Tinggi": (3, "A")}))`,
      keluaran: `semula             : {'A': 3, 'B': 3}
+ Sedang (2) pakai A: {'A': 3, 'B': 3}
+ Darurat (4) pakai A: {'A': 4, 'B': 3}
kalau hanya Sedang dan Rendah yang memakai B: {'A': 3, 'B': 2}`,
      catatan: `**Tugas berprioritas rendah tidak pernah menaikkan langit-langit.** Yang menentukan hanya yang tertinggi.

**Akibat kalau menjadi 4:** selama siapa pun memegang A, tugas berprioritas 4 ke bawah tidak bisa mengambil kunci **apa pun**. Jadi satu tugas darurat yang sesekali memakai A membuat semua orang lebih sering menunggu.

**Pelajaran untuk perancang:** jangan biarkan tugas paling penting berbagi kunci dengan tugas sepele. Beri ia salinan datanya sendiri.

**Langit-langit dihitung sebelum program berjalan.** Kalau ada tugas baru yang memakai kunci itu tetapi lupa didaftarkan, jaminannya hilang.`
    },
    {
      petunjuk: `Cari \`beginTransaction\`, \`synchronized\`, atau \`lock\`, lalu baca apa saja yang dipanggil sebelum penutupnya.`,
      jawab: '**Contoh yang sangat sering ditemukan:**',
      bahasa: 'teks',
      kode: ` SEBELUM                               SESUDAH
 mulai transaksi                       mulai transaksi
   kurangi stok                          kurangi stok
   simpan pesanan                        simpan pesanan, status "menunggu"
   panggil layanan pembayaran  <- 2-30 dtk    simpan tugas "minta pembayaran"
   kirim surel                 <- 1-10 dtk  selesai transaksi          <- beberapa ms
 selesai transaksi                     pekerja terpisah: panggil pembayaran, kirim surel`,
      catatan: `**Akibat bentuk sebelah kiri:** baris stok terkunci selama layanan luar berpikir. Sepuluh pembeli barang yang sama mengantre di belakangnya. Kalau layanannya mati, semuanya ikut mati.

**Ada masalah kedua:** kalau transaksinya dibatalkan **setelah** pembayaran berhasil, uangnya sudah terpotong tetapi pesanannya tidak ada.

**Bentuk sebelah kanan** menulis "yang harus dikerjakan" di dalam transaksi yang sama, lalu mengerjakannya di luar. Kalau gagal, bisa diulang tanpa mengunci siapa pun.

**Cara cepat memeriksanya:** ukur lama setiap transaksi. Yang lebih dari 100 ms hampir pasti menunggu sesuatu dari luar.`
    }
  ]
});

TOPICS.push({
  id: 'rt-wcet',
  judul: 'Waktu Eksekusi Terburuk (WCET)',
  kategori: 'rt',
  tag: ['wcet', 'waktu eksekusi terburuk', 'cache', 'batas perulangan', 'garbage collector', 'analisis statis', 'alokasi memori'],
  ringkas: 'Semua bukti tenggat berdiri di atas satu angka: berapa lama kode ini paling lama. Mengukur saja tidak pernah cukup.',

  fungsi: `**Menentukan batas atas lama jalan sebuah kode yang bisa dipercaya.**

Terpakai di:

- **Analisis penjadwalan** — nilai C berasal dari sini
- **Sertifikasi perangkat kritis** — angka terburuk harus punya dasar
- **Game dan audio** — mencari sumber tersendat sesekali
- **Memilih algoritma** — yang terburuknya diketahui, bukan yang rata-ratanya cepat`,

  feynman: {
    inti: `Berapa lama perjalananmu ke kampus? Kamu menghitung selama sebulan: paling lama 25 menit. Lalu kamu berjanji, "Pasti sampai dalam 25 menit." Di bulan kedua ada pohon tumbang.

Mengukur hanya memberi tahu apa yang **pernah** terjadi. Yang dibutuhkan adalah apa yang **bisa** terjadi.

Cara lainnya adalah melihat peta: jalan terjauh yang mungkin, lampu merah terlama di setiap persimpangan, lalu dijumlahkan. Hasilnya berlebihan, tetapi tidak akan pernah terlampaui.`,
    istilah: [
      { awam: 'lama jalan paling buruk', teknis: 'worst-case execution time (WCET)' },
      { awam: 'terlama yang pernah teramati', teknis: 'high-water mark' },
      { awam: 'menghitung dari struktur kode', teknis: 'static timing analysis' },
      { awam: 'data tidak ada di memori cepat', teknis: 'cache miss' },
      { awam: 'berhenti sejenak untuk membersihkan memori', teknis: 'garbage collection pause' }
    ],
    uji: [
      'Kenapa mengukur 100.000 kali masih belum membuktikan apa-apa?',
      'Kenapa hasil hitungan bisa jauh lebih besar dari hasil ukur?',
      'Kenapa perulangan `while` sulit dianalisis?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung WCET kode sederhana dari strukturnya dan menulis kode yang waktunya mudah dibatasi.',
    alat: ['Osiloskop atau pin GPIO untuk mengukur', 'Alat analisis statis seperti OTAWA', 'Python'],
    langkah: [
      { judul: 'Beri batas perulangan',
        isi: `Setiap perulangan punya jumlah putaran maksimum.` },
      { judul: 'Ambil cabang termahal',
        isi: `Untuk setiap percabangan.` },
      { judul: 'Jumlahkan',
        isi: `Urutan dijumlah, perulangan dikali.` },
      { judul: 'Ukur juga',
        isi: `Hasil ukur harus selalu di bawah hasil hitung.` },
      { judul: 'Beri cadangan',
        isi: `Kalau hanya bisa mengukur, tambahkan ruang dan tulis alasannya.` }
    ],
    cek: [
      'Tidak ada perulangan tanpa batas',
      'Tidak ada alokasi memori di jalur kritis',
      'Hasil ukur tidak melebihi hitungan',
      'Cache dan interupsi ikut dipikirkan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — seratus ribu pengukuran yang tidak pernah mendekati batasnya',

  konsep: `
**Aturan menghitung**

| Bentuk | Batas terburuk |
|---|---|
| A lalu B | A + B |
| jika c maka A selain itu B | c + yang lebih besar |
| ulangi paling banyak n kali | n × isi |

**Kenapa hasilnya berlebihan**

Aturan itu menganggap semua hal buruk terjadi bersamaan. Kadang itu mustahil: cabang mahal pertama hanya diambil kalau \`a\` benar, yang kedua hanya kalau \`a\` salah. Alat analisis yang baik membuang jalur mustahil seperti ini.

**Perangkat keras ikut menentukan**

Cache, pipeline, dan tebakan cabang membuat instruksi yang sama bisa puluhan kali lebih lama. Karena itu sistem yang sangat kritis sering memakai prosesor sederhana, atau mengunci isi cachenya.

**Menulis kode yang mudah dibatasi**

- Perulangan dengan batas tetap, bukan "sampai ketemu"
- Memori dipesan di awal, bukan saat berjalan
- Tanpa rekursi yang kedalamannya tidak diketahui
- Struktur data yang terburuknya diketahui

**Mengukur tetap berguna**

Hasil ukur bisa membuktikan bahwa hitunganmu **salah** (kalau terlampaui), dan menunjukkan di mana waktu habis. Yang tidak bisa dibuktikannya adalah bahwa kamu aman.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`if j == "urut":
    return sum(map(terburuk, p[1]))
if j == "ulang":
    return p[1] * terburuk(p[2])
return 1 + max(terburuk(p[1]), terburuk(p[2]))`,
      penjelasan: `
**Bagian 1**: rekor terlama naik terus: 156, 164, lalu 212 setelah 100.000 kali. Hitungan dari struktur memberi **766**. Jarak itu bukan kesalahan. Untuk mencapainya, sepuluh putaran harus sama-sama mengenai cabang yang peluangnya kurang dari 0,1%.

**Bagian 2**: tanpa memperhatikan syarat, batasnya 170. Dengan syarat, 95.

**Bagian 3**: membaca tabel per baris meleset 128 kali; per kolom **1.024** kali. Biayanya 7.424 lawan 52.224 siklus untuk jumlah pekerjaan yang sama.

**Bagian 4**: "besar sesekali" dan "kecil sering" punya rata-rata sama, 5,08 ms. Yang pertama melewati 10 ms sebanyak 20 kali, yang kedua tidak pernah.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Berapa lama kode ini, paling lama? Mengukur
# saja tidak cukup untuk menjawabnya.
# ============================================
import random

r = random.Random(6)
# potongan program: (nama, siklus) atau struktur di dalamnya
PROG = ("urut", [("blok", 5),
                 ("ulang", 10, ("cabang", ("blok", 3),
                                ("urut", [("blok", 8),
                                          ("cabang", ("blok", 2),
                                           ("blok", 60), .002)]), .3)),
                 ("cabang", ("blok", 4), ("ulang", 5, ("blok", 12)), .05)])


def terburuk(p):
    """Jumlahkan urutan, ambil cabang termahal, kalikan ulangan."""
    j = p[0]
    if j == "blok":
        return p[1]
    if j == "urut":
        return sum(map(terburuk, p[1]))
    if j == "ulang":
        return p[1] * terburuk(p[2])
    return 1 + max(terburuk(p[1]), terburuk(p[2]))


def jalankan(p):
    j = p[0]
    if j == "blok":
        return p[1]
    if j == "urut":
        return sum(map(jalankan, p[1]))
    if j == "ulang":
        return sum(jalankan(p[2]) for _ in range(p[1]))
    return 1 + jalankan(p[2] if r.random() < p[3] else p[1])


print("1) Diukur lawan dihitung (siklus)")
W = terburuk(PROG)
for n in (100, 1000, 100000):
    U = [jalankan(PROG) for _ in range(n)]
    print(f"   {n:7,} kali diukur: rata-rata {sum(U) / n:4.0f},"
          f" terlama {max(U)}")
print(f"   dihitung dari strukturnya: {W}")
U.sort()
print(f"   99,9% selesai di bawah {U[int(.999 * len(U))]},"
      f" jadi {W} tampak berlebihan; tetapi itulah jaminannya")

print("\n2) Jalur yang tidak mungkin terjadi")
print("   if a: 90 else: 10; if not a: 80 else: 5")
print("   tiap cabang diambil termahal:", 90 + 80)
print("   dengan syarat yang sama     :", max(90 + 5, 10 + 80))

print("\n3) Tembolok (cache) 4 baris: urutan membaca menentukan")


def meleset(alamat, isi=4):
    C, m = [], 0
    for a in alamat:
        b = a // 8                         # satu baris berisi 8 angka
        if b in C:
            C.remove(b)
        else:
            m += 1
            C = C[-(isi - 1):]
        C.append(b)
    return m


n = 32
for nama, A in (("per baris", [i * n + j for i in range(n)
                               for j in range(n)]),
                ("per kolom", [i * n + j for j in range(n)
                               for i in range(n)])):
    m = meleset(A)
    print(f"   {nama}: {m:4} kali meleset dari {n * n},"
          f" {n * n * 1 + m * 50} siklus")

print("\n4) Pengumpul sampah di tengah pekerjaan")
for nama, tiap, jeda in (("besar sesekali", 1000, 80),
                         ("kecil sering", 50, 4), ("tanpa alokasi", 0, 0)):
    L = [5 + (jeda if tiap and k % tiap == 0 else 0)
         for k in range(1, 20001)]
    print(f"   {nama:<15}: rata-rata {sum(L) / len(L):.2f} ms, terburuk"
          f" {max(L)} ms, lewat 10 ms: {sum(x > 10 for x in L)}")

print("\n5) Pencarian: rata-rata cepat atau terburuk yang diketahui?")
for n in (64, 1024):
    print(f"   {n:5} data: tabel hash rata-rata ~1 langkah, terburuk {n};"
          f" cari biner selalu <= {n.bit_length()}")`
  },

  output: `1) Diukur lawan dihitung (siklus)
       100 kali diukur: rata-rata   80, terlama 156
     1,000 kali diukur: rata-rata   78, terlama 164
   100,000 kali diukur: rata-rata   77, terlama 212
   dihitung dari strukturnya: 766
   99,9% selesai di bawah 156, jadi 766 tampak berlebihan; tetapi itulah jaminannya

2) Jalur yang tidak mungkin terjadi
   if a: 90 else: 10; if not a: 80 else: 5
   tiap cabang diambil termahal: 170
   dengan syarat yang sama     : 95

3) Tembolok (cache) 4 baris: urutan membaca menentukan
   per baris:  128 kali meleset dari 1024, 7424 siklus
   per kolom: 1024 kali meleset dari 1024, 52224 siklus

4) Pengumpul sampah di tengah pekerjaan
   besar sesekali : rata-rata 5.08 ms, terburuk 85 ms, lewat 10 ms: 20
   kecil sering   : rata-rata 5.08 ms, terburuk 9 ms, lewat 10 ms: 0
   tanpa alokasi  : rata-rata 5.00 ms, terburuk 5 ms, lewat 10 ms: 0

5) Pencarian: rata-rata cepat atau terburuk yang diketahui?
      64 data: tabel hash rata-rata ~1 langkah, terburuk 64; cari biner selalu <= 7
    1024 data: tabel hash rata-rata ~1 langkah, terburuk 1024; cari biner selalu <= 11`,

  proyek: [
    {
      nama: 'Makanan ular yang waktunya pasti, tempatnya tidak (proyek PBO)',
      isi: `Fungsi \`newApple()\` di game ularku memilih satu petak acak dari 26 × 15 = **390 petak**, lalu selesai. Dilihat dari WCET, ini ideal: dua angka acak, tanpa perulangan.

Tetapi ada harganya. Fungsi itu tidak memeriksa apakah petaknya sedang ditempati ular. Peluang makanan muncul **di dalam badan**:

| Panjang ular | Muncul di badan | Kalau diulang sampai kosong |
|---|---|---|
| 6 | 1,5% | rata-rata 1,02 kali |
| 100 | 26% | rata-rata 1,34 kali |
| 300 | 77% | rata-rata 4,3 kali |

Perbaikan yang langsung terpikir adalah "acak lagi sampai dapat yang kosong". Rata-ratanya kecil, tetapi batas atasnya **tidak ada**. Dan kalau ular memenuhi layar, game berhenti selamanya.

Cara yang waktunya terbatas: kumpulkan dulu petak yang kosong (paling banyak 390 langkah), lalu pilih satu secara acak. Untuk game ini, kedua cara sama-sama terasa instan. Tetapi hanya satu yang bisa kujanjikan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap hasil ukur terlama sebagai WCET',
      kenapa: 'Kejadian langka belum tentu muncul saat diukur.',
      benar: 'Hitung dari struktur, atau beri cadangan yang beralasan.'
    },
    {
      salah: 'Mengulang sampai berhasil',
      kenapa: 'Batas atasnya tidak ada.',
      benar: 'Tetapkan jumlah percobaan atau pakai cara yang pasti.'
    },
    {
      salah: 'Memesan memori di jalur kritis',
      kenapa: 'Lamanya tidak menentu.',
      benar: 'Siapkan semuanya di awal.'
    },
    {
      salah: 'Mengukur di laptop, memasang di alat',
      kenapa: 'Cache dan kecepatannya berbeda.',
      benar: 'Ukur di perangkat yang sebenarnya.'
    }
  ],

  analogi: `Jembatan tidak diberi batas beban dengan menunggu sebulan dan mencatat truk terberat yang lewat. Batasnya dihitung dari bahannya. Truk yang lewat hanya bisa membuktikan bahwa hitungannya keliru.`,

  latihan: [
    'Hitung dengan tangan batas 766 dari struktur programnya.',
    'Ubah peluang cabang mahal menjadi 0,5. Seberapa dekat hasil ukurnya?',
    'Tulis ulang satu `while` di kodemu menjadi perulangan berbatas.',
    'Bandingkan membaca matriks per baris dan per kolom di C.'
  ],
  kunci: [
    {
      petunjuk: 'Kerjakan dari dalam ke luar: cabang terdalam dulu, lalu perulangannya, lalu jumlahkan.',
      jawab: `1. Cabang terdalam: 1 + maks(2, 60) = 61
2. Urutan 8 lalu cabang itu: 8 + 61 = 69
3. Cabang luarnya: 1 + maks(3, 69) = 70
4. Diulang 10 kali: 10 × 70 = 700
5. Cabang terakhir: 1 + maks(4, 5 × 12) = 61
6. Seluruhnya: 5 + 700 + 61 = **766**

**Angka 1 di setiap cabang adalah biaya memeriksa syaratnya.** Mudah terlewat, dan di sini jumlahnya 21 siklus.

**Kenapa hasil ukur tidak pernah mendekati 766?** Untuk mencapainya, cabang mahal yang peluangnya 0,3 × 0,002 harus terjadi sepuluh kali berturut-turut. Itu hampir mustahil dengan masukan acak. Tetapi masukan sungguhan tidak acak. Satu berkas yang aneh bisa memicunya terus-menerus.`
    },
    {
      petunjuk: 'Ganti kedua peluang di program menjadi 0,5, lalu ukur lagi. Bandingkan yang terlama dengan 766.',
      bahasa: 'python',
      kode: `import random
r = random.Random(6)
def jalankan(p1, p2, p3):
    t = 5
    for _ in range(10): t += 1 + ((8 + 1 + (60 if r.random() < p2 else 2)) if r.random() < p1 else 3)
    return t + 1 + (60 if r.random() < p3 else 4)
for ket, P in (("semula (0,3 / 0,002 / 0,05)", (.3, .002, .05)), ("cabang mahal terdalam 0,5", (.3, .5, .05)), ("semua 0,5", (.5, .5, .5)), ("semua 0,9", (.9, .9, .9))):
    U = [jalankan(*P) for _ in range(100000)]; print(f"{ket:<28} rata-rata {sum(U) / 1e5:>4.0f}, terlama {max(U)} ({max(U) / 766:.0%} dari 766)")
print(f"peluang semua cabang mahal sekaligus, semua 0,5: 1 dari {round(1 / (.25 ** 10 * .5)):,}")`,
      keluaran: `semula (0,3 / 0,002 / 0,05)  rata-rata   77, terlama 212 (28% dari 766)
cabang mahal terdalam 0,5    rata-rata  164, terlama 578 (75% dari 766)
semua 0,5                    rata-rata  263, terlama 644 (84% dari 766)
semua 0,9                    rata-rata  643, terlama 766 (100% dari 766)
peluang semua cabang mahal sekaligus, semua 0,5: 1 dari 2,097,152`,
      catatan: `**Semakin sering cabang mahalnya diambil, semakin dekat hasil ukurnya.** Batas 766 sendiri tidak berubah sama sekali, karena strukturnya sama.

**Dengan semua peluang 0,5 pun, 100.000 kali percobaan tidak menyentuhnya.** Peluangnya satu dari dua juta.

**Baru di 0,9 hasil ukurnya mencapai batas.** Di keadaan itu, mengukur dan menghitung memberi jawaban yang sama. Masalahnya, kamu jarang tahu peluang yang sebenarnya.

**Cara menguji yang lebih baik daripada acak:** susun masukan yang sengaja memicu cabang mahal. Itu menguji hitunganmu, bukan keberuntunganmu.`
    },
    {
      petunjuk: 'Tanyakan: "paling banyak berapa kali perulangan ini masuk akal?" Lalu tulis juga apa yang terjadi kalau batasnya tercapai.',
      bahasa: 'python',
      kode: `def cari_akar(f, a, b, teliti=1e-9, maks=60):
    """Dulu: while b - a > teliti. Berhenti kalau beruntung."""
    for k in range(maks):
        if b - a <= teliti: return (a + b) / 2, k, "ketemu"
        m = (a + b) / 2; a, b = (m, b) if f(m) < 0 else (a, m)
    return (a + b) / 2, maks, "BATAS TERCAPAI, pakai dengan hati-hati"
f = lambda x: x * x - 2
print("teliti 1e-9 :", *cari_akar(f, 0, 2)); print("teliti 0    :", *cari_akar(f, 0, 2, teliti=0))
a, b, k = 0, 2, 0
while b - a > 0 and k < 100000: m = (a + b) / 2; a, b = (m, b) if f(m) < 0 else (a, m); k += 1
print("versi while tanpa batas masih berputar setelah", k, "kali; b - a =", b - a)`,
      keluaran: `teliti 1e-9 : 1.4142135619185865 31 ketemu
teliti 0    : 1.414213562373095 60 BATAS TERCAPAI, pakai dengan hati-hati
versi while tanpa batas masih berputar setelah 100000 kali; b - a = 2.220446049250313e-16`,
      catatan: `**Versi \`while\`-nya tidak pernah berhenti** kalau ketelitian yang diminta lebih halus daripada yang bisa disimpan komputer. Dua angka terakhirnya bertetangga, jadi titik tengahnya selalu salah satu dari keduanya.

**Dua hal yang wajib ada di penggantinya:** batas yang bisa dijelaskan (60 kali membagi dua sudah lebih teliti daripada bilangan pecahan biasa), dan tanda bahwa batasnya tercapai.

**Jangan diam-diam mengembalikan jawaban setengah jadi.** Pemanggilnya harus tahu.

**Tempat lain yang patut dicari:** \`while (!terhubung)\`, \`while (data belum datang)\`, dan perulangan coba lagi.`
    },
    {
      petunjuk: 'Isi matriks besar, jumlahkan dengan dua urutan, dan ukur masing-masing. Pastikan hasil jumlahnya dipakai supaya tidak dibuang kompilator.',
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#define N 4096
static double detik(void) { struct timespec t; timespec_get(&t, TIME_UTC); return t.tv_sec + t.tv_nsec / 1e9; }
int main(void) {
    int *a = malloc(sizeof(int) * N * (size_t)N); long long b = 0, k = 0; double tb = 1e9, tk = 1e9;
    for (size_t i = 0; i < (size_t)N * N; i++) a[i] = (int)(i % 7);
    for (int u = 0; u < 3; u++) {                                     /* ambil yang tercepat dari tiga kali */
        double t = detik(); b = 0; for (int i = 0; i < N; i++) for (int j = 0; j < N; j++) b += a[(size_t)i * N + j];
        double d = detik() - t; if (d < tb) tb = d;
        t = detik(); k = 0; for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) k += a[(size_t)i * N + j];
        d = detik() - t; if (d < tk) tk = d;
    }
    printf("jumlahnya sama: %s (%lld)\\n", b == k ? "ya" : "tidak", b);
    printf("per kolom lebih lambat: %s\\n", tk > tb ? "ya" : "tidak");
    printf("lebih dari dua kali lipat: %s\\n", tk > 2 * tb ? "ya" : "tidak");
    free(a); return 0;
}`,
      keluaran: `jumlahnya sama: ya (50331645)
per kolom lebih lambat: ya
lebih dari dua kali lipat: ya`,
      catatan: `**Banyaknya penjumlahan persis sama: 16,7 juta.** Yang berbeda hanya urutan mengambilnya dari memori.

**Per baris:** 16 bilangan bertetangga datang sekaligus dalam satu baris cache. **Per kolom:** setiap bilangan berada di baris cache yang lain, dan saat kembali ke baris yang sama, isinya sudah tergusur.

**Cetak juga \`tk / tb\` di komputermu.** Angkanya tidak ditulis di sini karena bergantung pada prosesor dan pilihan \`-O\`.

**Kenapa tidak memakai \`clock()\`?** Di sebagian sistem ketelitiannya hanya belasan milidetik. Untuk mengukur lama yang serius, pakai jam monoton dari sistem operasinya, karena \`TIME_UTC\` adalah jam dinding.`
    }
  ]
});

TOPICS.push({
  id: 'rt-aperiodik',
  judul: 'Kejadian Tak Terduga: Server, Interupsi & Beban Lebih',
  kategori: 'rt',
  tag: ['aperiodik', 'sporadic', 'deferrable server', 'polling server', 'interupsi', 'debounce', 'beban lebih'],
  ringkas: 'Tombol, paket data, dan alarm datang sesukanya. Mereka dilayani cepat dengan jatah waktu yang dibatasi, supaya tugas berjadwal tidak terganggu.',

  fungsi: `**Memberi respons cepat kepada kejadian acak tanpa merusak janji kepada tugas berkala.**

Terpakai di:

- **Tombol dan sensor** — ditekan kapan saja
- **Penerima data** — paket datang bergerombol
- **Server web** — membatasi permintaan supaya yang lain tetap jalan
- **Interupsi mikrokontroler** — kerja sedikit, sisanya ditunda`,

  feynman: {
    inti: `Dokter punya jadwal pasien setiap 15 menit. Lalu ada orang yang datang tanpa janji. Kalau selalu dilayani langsung, pasien terjadwal terlantar. Kalau baru dilayani setelah semua selesai, ia menunggu sampai sore.

Jalan tengahnya: sediakan **satu slot kosong setiap jam** untuk yang datang mendadak. Orang pertama masuk cepat. Kalau mendadak datang tiga puluh orang, slotnya habis, dan pasien terjadwal tetap aman.

Slot itu yang disebut **server**: jatah waktu yang terisi kembali secara berkala.`,
    istilah: [
      { awam: 'kejadian yang datang sesukanya', teknis: 'aperiodic task' },
      { awam: 'kejadian acak dengan jarak minimum', teknis: 'sporadic task' },
      { awam: 'jatah hangus kalau tidak ada tamu', teknis: 'polling server' },
      { awam: 'jatah disimpan sampai periodenya habis', teknis: 'deferrable server' },
      { awam: 'kerja kecil langsung, sisanya nanti', teknis: 'deferred interrupt handling' }
    ],
    uji: [
      'Kenapa "layani langsung" berbahaya saat kejadian membanjir?',
      'Apa beda jatah yang hangus dan jatah yang disimpan?',
      'Kenapa penangan interupsi harus pendek?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih cara melayani kejadian acak dan membuktikan bahwa tugas berkala tetap aman saat kejadian membanjir.',
    alat: ['Interupsi dan antrean di RTOS', 'Alat analisis logika', 'Python'],
    langkah: [
      { judul: 'Kenali polanya',
        isi: `Seberapa sering, dan seberapa buruk saat bergerombol?` },
      { judul: 'Pendekkan interupsinya',
        isi: `Salin data, tandai, keluar.` },
      { judul: 'Beri jatah',
        isi: `Lama dan periode server, dihitung seperti tugas berkala.` },
      { judul: 'Tentukan saat penuh',
        isi: `Tolak, buang yang lama, atau turunkan mutu.` },
      { judul: 'Uji banjir',
        isi: `Kirim kejadian sebanyak mungkin, lihat tugas berkalanya.` }
    ],
    cek: [
      'Penangan interupsi hanya menyalin dan menandai',
      'Server masuk hitungan penjadwalan',
      'Antrean punya batas',
      'Perilaku saat penuh sudah ditentukan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — melayani tamu secepatnya, lalu sepertiga jadwal berantakan',

  konsep: `
**Empat cara melayani**

| Cara | Respons | Aman untuk jadwal? |
|---|---|---|
| kalau senggang | lambat | ya |
| server berkala | sedang | ya |
| server menunda | cepat | ya, dengan hitungan khusus |
| langsung | tercepat | tidak |

Server berkala membuang jatahnya kalau antrean kosong saat gilirannya. Tamu yang datang sedetik kemudian harus menunggu periode berikutnya. Server menunda **menyimpan** jatah itu.

Kebaikan itu ada biayanya. Jatah yang disimpan bisa dipakai di akhir satu periode, lalu langsung disambung jatah periode berikutnya. Tugas lain terganggu dua kali berturut-turut, dan rumusnya harus memperhitungkan itu. **Sporadic server** memperbaikinya dengan mengatur kapan jatah kembali.

**Interupsi**

Selama penangan berjalan, interupsi lain sering tertahan. Karena itu polanya: ambil data, beri tanda, keluar. Pengolahannya dikerjakan tugas biasa yang punya prioritas dan bisa dihitung.

**Saat beban melebihi kemampuan**

Tidak ada penjadwal yang bisa menyelamatkan semuanya. Pilihannya: semua terlambat sedikit, atau sebagian ditolak supaya sisanya tepat. Yang penting pilihannya dibuat **sebelum** kejadian, bukan oleh kebetulan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`if cara == "server berkala" and t % T == 0:
    sisa = jatah if antre else 0
if cara == "server menunda" and t % T == 0:
    sisa = jatah`,
      penjelasan: `
**Bagian 1**: saat kejadian jarang, server menunda memberi respons rata-rata 1,0, sama dengan "langsung", tanpa satu pun tenggat terlewat. "Langsung" sudah melewatkan satu.

**Bagian 2**: kejadian naik menjadi 60%, padahal tugas berkala butuh 50%. "Langsung" tetap merespons dalam 1,0, tetapi **33,5% tenggat terlewat**. Tiga cara lain menjaga jadwal tetap utuh, dan antrean tamunya yang memanjang. Total bebannya 110%, jadi pasti ada yang dikorbankan.

**Bagian 3**: penangan 90 mikrodetik lebih lama dari jarak antarbyte (87), jadi ada data yang hilang.

**Bagian 4**: karena sudah terlambat 3 di awal, menerima semua pekerjaan membuat **kelimanya** terlambat. Menolak satu menyelamatkan empat. Ini dikenal sebagai efek domino.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Kejadian yang datang sesukanya: dilayani
# cepat tanpa mengorbankan tugas berjadwal.
# ============================================
import random

r = random.Random(3)
TUGAS = [(2, 8), (3, 12)]                  # (lama, periode), penuh 50%
N = 60000


def datang(laju):
    return [int(r.random() < laju) for _ in range(N)]


def layani(K, cara, jatah=2, T=6):
    """Kembalikan respons kejadian dan banyak tenggat terlewat."""
    sisa, tugas, antre, H, gagal = 0, [], [], [], 0
    for t in range(N):
        if K[t]:
            antre.append([t, 1])
        for C, P in TUGAS:
            if t % P == 0:
                gagal += sum(k[0] == P for k in tugas)
                tugas = [k for k in tugas if k[0] != P] + [[P, C]]
        if cara == "server berkala" and t % T == 0:
            sisa = jatah if antre else 0   # tak ada tamu, jatah hangus
        if cara == "server menunda" and t % T == 0:
            sisa = jatah                   # jatah disimpan sampai T habis
        dulu = (cara == "langsung" or cara.startswith("server") and sisa)
        if antre and (dulu or not tugas):
            antre[0][1] -= 1
            sisa -= bool(dulu)
            if not antre[0][1]:
                H.append(t + 1 - antre.pop(0)[0])
        elif tugas:
            k = min(tugas)
            k[1] -= 1
            if not k[1]:
                tugas.remove(k)
    return H, gagal


print("1) Kejadian jarang (10% waktu)")
K = datang(.10)
CARA = ("kalau senggang", "server berkala", "server menunda", "langsung")
for c in CARA:
    H, g = layani(K, c)
    print(f"   {c:<15}: respons rata-rata {sum(H) / len(H):4.1f},"
          f" terlama {max(H):3}, tenggat terlewat {g}")

print("\n2) Kejadian membanjir (60% waktu)")
K = datang(.60)
for c in CARA:
    H, g = layani(K, c)
    print(f"   {c:<15}: respons rata-rata {sum(H) / len(H):6.1f},"
          f" tenggat terlewat {g / (N / 8 + N / 12):.1%}")

print("\n3) Interupsi: kerja sedikit di penangan, sisanya nanti")
for nama, isr in (("semua di penangan", 90), ("salin lalu tunda", 5)):
    print(f"   {nama:<18}: interupsi lain tertahan {isr} us,"
          f" byte serial 115200 tiba tiap {10 / 115200 * 1e6:.0f} us ->"
          f" {'HILANG' if isr > 10 / 115200 * 1e6 else 'aman'}")

print("\n4) Kelebihan beban: semua terlambat atau sebagian ditolak?")


def beban(aturan, tolak):
    """Lima pekerjaan (nama, lama, tenggat), total 25."""
    P = [("a", 5, 7), ("b", 5, 11), ("c", 5, 15), ("d", 5, 19), ("e", 5, 23)]
    t, tepat = 3, []                       # sudah terlambat 3 di awal
    for n, C, D in sorted(P, key=aturan):
        if tolak and t + C > D:
            continue
        t += C
        if t <= D:
            tepat.append(n)
    return tepat


print("   tenggat terdekat, semua diterima :",
      beban(lambda p: p[2], False) or "tidak ada yang tepat")
print("   tenggat terdekat, yang mustahil ditolak:",
      beban(lambda p: p[2], True))

print("\n5) Tombol yang bergetar")
B = [0, 1, 3, 4, 7, 400, 402, 405]         # ms saat kontak berubah
hasil, akhir = [], -1000
for t in B:
    if t - akhir > 30:
        hasil.append(t)
        akhir = t
print(f"   {len(B)} interupsi, {len(hasil)} tekanan: {hasil}")`
  },

  output: `1) Kejadian jarang (10% waktu)
   kalau senggang : respons rata-rata  2.3, terlama   7, tenggat terlewat 0
   server berkala : respons rata-rata  1.8, terlama   6, tenggat terlewat 0
   server menunda : respons rata-rata  1.0, terlama   6, tenggat terlewat 0
   langsung       : respons rata-rata  1.0, terlama   1, tenggat terlewat 1

2) Kejadian membanjir (60% waktu)
   kalau senggang : respons rata-rata 5337.8, tenggat terlewat 0.0%
   server berkala : respons rata-rata 5335.8, tenggat terlewat 0.0%
   server menunda : respons rata-rata 5335.8, tenggat terlewat 0.0%
   langsung       : respons rata-rata    1.0, tenggat terlewat 33.5%

3) Interupsi: kerja sedikit di penangan, sisanya nanti
   semua di penangan : interupsi lain tertahan 90 us, byte serial 115200 tiba tiap 87 us -> HILANG
   salin lalu tunda  : interupsi lain tertahan 5 us, byte serial 115200 tiba tiap 87 us -> aman

4) Kelebihan beban: semua terlambat atau sebagian ditolak?
   tenggat terdekat, semua diterima : tidak ada yang tepat
   tenggat terdekat, yang mustahil ditolak: ['b', 'c', 'd', 'e']

5) Tombol yang bergetar
   8 interupsi, 2 tekanan: [0, 400]`,

  proyek: [
    {
      nama: 'Dua tombol dalam satu detak (game ular, proyek PBO)',
      isi: `Di game ularku, tombol panah adalah kejadian acak, dan gerakan ular adalah tugas berkala 200 ms. Penangan tombolnya sudah singkat: ia hanya mengubah variabel \`direction\`, lalu keluar. Itu pola "tandai lalu keluar".

Yang tidak ada adalah **antrean**. Kalau dalam satu detak dua tombol ditekan, tombol kedua menimpa yang pertama. Akibatnya dua macam:

- Belokan cepat "atas lalu kiri" kehilangan "atas"-nya
- Pemeriksaan "tidak boleh berbalik arah" hanya melihat arah terakhir, bukan arah gerak terakhir. Ular yang ke kanan bisa menerima "atas" lalu "kiri" sebelum bergerak, dan menabrak badannya sendiri

Obatnya satu antrean kecil berisi paling banyak dua tombol, dan setiap detak mengambil satu. Pemeriksaan berbalik arah dilakukan saat tombol **diambil**, bukan saat ditekan.

Batas dua itu juga keputusan beban lebih. Kalau antreannya tidak dibatasi, orang yang menekan tombol sepuluh kali akan melihat ularnya berbelok sendiri selama dua detik.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengolah data di dalam interupsi',
      kenapa: 'Interupsi lain tertahan dan data hilang.',
      benar: 'Salin, tandai, olah di tugas biasa.'
    },
    {
      salah: 'Memberi prioritas tertinggi tanpa jatah',
      kenapa: 'Banjir kejadian menghentikan segalanya.',
      benar: 'Pakai server dengan jatah tetap.'
    },
    {
      salah: 'Antrean tanpa batas',
      kenapa: 'Pekerjaan lama menumpuk dan semuanya terlambat.',
      benar: 'Tentukan batas dan apa yang dibuang.'
    },
    {
      salah: 'Satu tekanan dihitung berkali-kali',
      kenapa: 'Kontak tombol bergetar beberapa milidetik.',
      benar: 'Abaikan perubahan dalam 20–30 ms sesudahnya.'
    }
  ],

  analogi: `Loket stasiun dengan jendela khusus pembatalan. Jendela itu buka sepuluh menit setiap jam. Kalau antrean pembatalan sedang meledak, penumpang yang mau berangkat tetap terlayani di jendela lain, dan kereta tidak menunggu.`,

  latihan: [
    'Ubah jatah server menjadi 1. Apa yang terjadi pada responsnya?',
    'Hitung utilisasi tugas berkala ditambah server di contoh.',
    'Tambahkan aturan "buang yang paling lama" pada antrean di Bagian 2.',
    'Rancang antrean dua tombol untuk game ular dengan pseudocode.'
  ],
  kunci: [
    {
      petunjuk: 'Jatahnya terisi lebih sedikit setiap periode. Bandingkan saat kejadiannya jarang dan saat membanjir.',
      bahasa: 'python',
      kode: `import random
r = random.Random(3); TUGAS, N = [(2, 8), (3, 12)], 60000; K = {l: [int(r.random() < l) for _ in range(N)] for l in (.10, .30)}
def layani(K, jatah, T=6):
    sisa, tugas, antre, H, gagal = 0, [], [], [], 0
    for t in range(N):
        if K[t]: antre.append(t)
        for C, P in TUGAS:
            if t % P == 0: gagal += sum(k[0] == P for k in tugas); tugas = [k for k in tugas if k[0] != P] + [[P, C]]
        if t % T == 0: sisa = jatah                                                               # server menunda
        if antre and (sisa or not tugas): sisa -= bool(sisa); H.append(t + 1 - antre.pop(0))
        elif tugas:
            k = min(tugas); k[1] -= 1
            if not k[1]: tugas.remove(k)
    return sum(H) / len(H), max(H), gagal
print("kejadian   jatah   respons rata-rata   terlama   tenggat terlewat")
for l in K:
    for j in (2, 1, 0): a, b, g = layani(K[l], j); print(f"{l:>8.0%} {j:>7} {a:>19.1f} {b:>9} {g:>18}")`,
      keluaran: `kejadian   jatah   respons rata-rata   terlama   tenggat terlewat
     10%       2                 1.0         6                  0
     10%       1                 1.3         7                  0
     10%       0                 2.3         7                  0
     30%       2                 1.6        12                  0
     30%       1                 2.4        13                  0
     30%       0                 3.1        13                  0`,
      catatan: `**Saat kejadiannya jarang, bedanya kecil.** Hampir tidak pernah ada dua kejadian dalam satu periode, jadi jatah kedua jarang terpakai.

**Saat lebih ramai, jatah yang kecil mulai terasa.** Kejadian kedua harus menunggu periode berikutnya, atau menunggu prosesornya senggang.

**Tidak satu pun tenggat terlewat,** dengan jatah berapa pun. Itulah janji server: tamu sebanyak apa pun tidak bisa merusak jadwal.

**Jatah yang kecil dengan periode yang pendek** sering lebih baik daripada jatah besar dengan periode panjang, walaupun utilisasinya sama.`
    },
    {
      petunjuk: 'Utilisasi = lama dibagi periode, dijumlahkan. Server dihitung seperti tugas biasa: jatah dibagi periodenya.',
      jawab: `- Tugas pertama: 2/8 = 25%
- Tugas kedua: 3/12 = 25%
- Server: 2/6 = 33,3%
- **Jumlah: 83,3%**`,
      bahasa: 'python',
      kode: `from math import ceil
S = [("server", 2, 6), ("tugas 1", 2, 8), ("tugas 2", 3, 12)]; print(f"terpakai {sum(c / t for _, c, t in S):.1%}, batas cepat untuk tiga tugas {3 * (2 ** (1 / 3) - 1):.1%}")
def respons(i, menunda):
    R = C = S[i][1]
    while (b := C + sum(ceil((R + (menunda and n == "server") * (6 - 2)) / t) * c for n, c, t in S[:i])) != R and b < 99: R = b
    return b
for ket, m in (("server berkala", False), ("server menunda", True)): print(f"{ket}:", {S[i][0]: f"{respons(i, m)}/{S[i][2]}" for i in range(3)})`,
      keluaran: `terpakai 83.3%, batas cepat untuk tiga tugas 78.0%
server berkala: {'server': '2/6', 'tugas 1': '4/8', 'tugas 2': '11/12'}
server menunda: {'server': '2/6', 'tugas 1': '6/8', 'tugas 2': '13/12'}`,
      catatan: `**Di atas batas cepat (78%),** jadi belum tentu aman. Harus dihitung waktu responsnya.

**Server menunda lebih berat bagi tugas lain.** Ia bisa memakai jatahnya di akhir satu periode, lalu langsung jatah berikutnya. Karena itu di rumusnya ditambahkan 6 − 2 = 4.

**Tugas 2 sekarang di atas 12.** Artinya, dengan server menunda, ada kemungkinan terburuk yang melewati tenggat. Simulasi di halaman ini tidak menemukannya karena kejadian acak jarang jatuh tepat di susunan terburuk itu. **Tidak terlihat bukan berarti tidak mungkin.**

**Perbaikannya:** kecilkan jatahnya menjadi 1, atau pakai server sporadis.`
    },
    {
      petunjuk: 'Beri antrean batas panjang. Kalau penuh, keluarkan yang paling depan, lalu catat berapa yang dibuang.',
      bahasa: 'python',
      kode: `import random
from collections import deque
r = random.Random(3); TUGAS, N = [(2, 8), (3, 12)], 60000; K = [int(r.random() < .6) for _ in range(N)]
def layani(batas, buang):
    sisa, tugas, antre, H, gagal, hilang = 0, [], deque(), [], 0, 0
    for t in range(N):
        if K[t]:
            if len(antre) >= batas:
                hilang += 1
                if buang == "paling lama": antre.popleft(); antre.append(t)
            else: antre.append(t)
        for C, P in TUGAS:
            if t % P == 0: gagal += sum(k[0] == P for k in tugas); tugas = [k for k in tugas if k[0] != P] + [[P, C]]
        if t % 6 == 0: sisa = 2
        if antre and (sisa or not tugas): sisa -= bool(sisa); H.append(t + 1 - antre.popleft())
        elif tugas:
            k = min(tugas); k[1] -= 1
            if not k[1]: tugas.remove(k)
    return f"respons rata-rata {sum(H) / len(H):>7.1f}, terlama {max(H):>6}, dibuang {hilang / sum(K):.0%}, tenggat terlewat {gagal}"
print("tanpa batas               :", layani(10 ** 9, "")); print("batas 5, buang yang baru  :", layani(5, "baru")); print("batas 5, buang paling lama:", layani(5, "paling lama"))`,
      keluaran: `tanpa batas               : respons rata-rata  4995.6, terlama   9864, dibuang 0%, tenggat terlewat 0
batas 5, buang yang baru  : respons rata-rata     7.5, terlama     12, dibuang 17%, tenggat terlewat 0
batas 5, buang paling lama: respons rata-rata     6.1, terlama     12, dibuang 17%, tenggat terlewat 0`,
      catatan: `**Respons turun dari ribuan menjadi beberapa langkah,** dengan membuang sebagian kejadian. Tidak ada cara lain: yang datang memang lebih banyak daripada yang bisa dilayani.

**Kenapa membuang yang lama, bukan yang baru?** Untuk bacaan sensor, yang lama sudah basi. Yang terbaru paling berguna.

**Kapan sebaliknya?** Untuk pesanan atau pembayaran, tidak satu pun boleh dibuang diam-diam. Tolak yang baru dengan jawaban "sedang penuh", supaya pengirimnya tahu dan mencoba lagi.

**Selalu hitung yang dibuang.** Angka itu yang memberi tahu bahwa alatnya kurang kuat.`
    },
    {
      petunjuk: 'Simpan paling banyak dua tombol. Periksa "tidak boleh berbalik" terhadap arah **terakhir di antrean**, bukan arah gerak sekarang.',
      bahasa: 'python',
      kode: `from collections import deque
LAWAN = {"atas": "bawah", "bawah": "atas", "kiri": "kanan", "kanan": "kiri"}
class Kendali:
    def __init__(s, arah): s.arah, s.antre = arah, deque()
    def tekan(s, a):                                                     # dipanggil penangan tombol: singkat
        akhir = s.antre[-1] if s.antre else s.arah
        if len(s.antre) < 2 and a != akhir and a != LAWAN[akhir]: s.antre.append(a)
    def detak(s):                                                        # dipanggil tiap 200 ms
        if s.antre: s.arah = s.antre.popleft()
        return s.arah
def lama(arah, tombol):                                                  # cara semula: satu variabel
    baru = arah
    for a in tombol: baru = a if a != LAWAN[baru] else baru
    return [baru, baru]
for ket, T in (("atas lalu kiri", ["atas", "kiri"]), ("kiri saja (berbalik)", ["kiri"]), ("atas, atas, kiri, bawah", ["atas", "atas", "kiri", "bawah"])): k = Kendali("kanan"); [k.tekan(a) for a in T]; print(f"{ket:<25} antrean: {[k.detak(), k.detak()]} | cara lama: {lama('kanan', T)}")`,
      keluaran: `atas lalu kiri            antrean: ['atas', 'kiri'] | cara lama: ['kiri', 'kiri']
kiri saja (berbalik)      antrean: ['kanan', 'kanan'] | cara lama: ['kanan', 'kanan']
atas, atas, kiri, bawah   antrean: ['atas', 'kiri'] | cara lama: ['bawah', 'bawah']`,
      catatan: `**Dalam pseudocode:**

- saat tombol ditekan: ambil arah terakhir di antrean (atau arah gerak kalau kosong); abaikan kalau sama atau berlawanan; masukkan kalau antreannya belum dua
- setiap detak: ambil satu dari depan kalau ada, lalu bergerak

**Baris pertama adalah kesalahan yang diceritakan di halaman ini.** Cara lama langsung bergerak ke kiri, menabrak badannya sendiri. Antrean bergerak ke atas dulu.

**Kenapa hanya dua?** Kalau sepuluh tombol disimpan, ular masih menuruti tombol yang ditekan dua detik lalu. Pemain merasa kendalinya "tidak mau mendengar".`
    }
  ]
});

TOPICS.push({
  id: 'rt-andal',
  judul: 'Bus CAN, Watchdog & Menyamakan Jam',
  kategori: 'rt',
  tag: ['can bus', 'watchdog', 'heartbeat', 'sinkronisasi jam', 'ntp', 'arbitrasi', 'toleransi kesalahan'],
  ringkas: 'Kalau komputernya lebih dari satu, waktu pengiriman harus ikut dijamin, yang mati harus ketahuan, dan jamnya harus sepakat.',

  fungsi: `**Menjaga janji waktu tetap berlaku ketika tugasnya tersebar di beberapa komputer dan sebagian bisa rusak.**

Terpakai di:

- **Mobil** — puluhan komputer kecil di satu kabel CAN
- **Pabrik** — mesin yang harus bergerak serempak
- **Cluster server** — detak jantung menentukan siapa yang dianggap mati
- **Alat di lapangan** — bangun sendiri setelah macet`,

  feynman: {
    inti: `Sekelompok orang di ruang gelap ingin bicara bergantian. Aturannya: mulai menyebut nomor urut bersama-sama, angka demi angka, dan **siapa mendengar angka yang lebih kecil dari miliknya langsung diam**.

Orang dengan nomor terkecil tidak pernah berhenti bicara. Ia bahkan tidak tahu ada yang ikut mencoba. Tidak ada tabrakan dan tidak ada yang mengulang.

Itulah kabel CAN di mobil. Nomor pesan sekaligus menjadi prioritasnya, dan karena itu waktu tunggunya bisa dihitung seperti tugas di prosesor.`,
    istilah: [
      { awam: 'berebut kabel tanpa merusak pesan', teknis: 'arbitrasi bit demi bit' },
      { awam: 'kabar berkala bahwa masih hidup', teknis: 'heartbeat' },
      { awam: 'penghitung yang menyalakan ulang kalau tidak disapa', teknis: 'watchdog timer' },
      { awam: 'selisih dua jam yang makin lebar', teknis: 'clock drift' },
      { awam: 'berhenti ke keadaan aman saat rusak', teknis: 'fail-safe' }
    ],
    uji: [
      'Kenapa pesan bernomor kecil tidak pernah kalah di CAN?',
      'Apa yang salah kalau watchdog diberi makan oleh timer?',
      'Kenapa jam tidak bisa disamakan dengan sempurna lewat jaringan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung waktu sampai terburuk sebuah pesan, menentukan batas detak jantung, dan memasang watchdog yang benar.',
    alat: ['`can-utils` di Linux', 'Modul MCP2515 untuk mikrokontroler', 'Python'],
    langkah: [
      { judul: 'Beri nomor menurut tenggat',
        isi: `Tenggat terpendek mendapat nomor terkecil.` },
      { judul: 'Hitung waktu sampai',
        isi: `Menunggu pesan yang sedang lewat, lalu yang lebih penting.` },
      { judul: 'Tambahkan galat',
        isi: `Pesan yang rusak dikirim ulang.` },
      { judul: 'Tetapkan batas mati',
        isi: `Dari sebaran waktu nyata, bukan dari tebakan.` },
      { judul: 'Rancang keadaan aman',
        isi: `Apa yang dilakukan kalau kabar tidak datang?` }
    ],
    cek: [
      'Nomor pesan mengikuti tenggat',
      'Waktu terburuk dihitung termasuk galat',
      'Watchdog hanya diberi makan kalau semua tugas hidup',
      'Keadaan aman sudah ditentukan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — alat yang macet selama 150 detik karena watchdog-nya kenyang',

  konsep: `
**Waktu pesan CAN**

Pesan yang sudah mulai tidak bisa disela. Jadi waktu terburuk = pesan terpanjang yang kebetulan sedang lewat + semua pesan yang lebih penting + pesannya sendiri. Rumusnya mirip waktu respons tugas, dengan "yang sedang lewat" sebagai pengganti B.

**Menganggap mati**

| Batas | Akibat |
|---|---|
| terlalu pendek | yang hidup dituduh mati, sistem pindah tanpa alasan |
| terlalu panjang | yang mati terlambat ketahuan |

Tidak ada batas yang benar sekaligus. Dari kejauhan, "mati" dan "lambat" terlihat sama. Meminta dua kali berturut-turut lewat batas sering lebih baik daripada memperpanjang batasnya.

**Watchdog**

Watchdog menyalakan ulang alat kalau tidak disapa dalam waktu tertentu. Kesalahan yang umum adalah menyapanya dari interupsi timer: timer tetap jalan walaupun program utamanya macet. Yang benar, setiap tugas penting melapor, dan sapaan dikirim hanya kalau **semuanya** melapor.

**Menyamakan jam**

Klien mencatat waktu kirim dan terima, server mencatat waktunya sendiri. Selisihnya dihitung dengan anggapan perjalanan pergi dan pulang sama lama. Kalau tidak sama, ada galat yang **tidak bisa diketahui dari dalam**. Yang bisa diketahui hanya batasnya: setengah waktu bolak-balik.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for b in range(10, -1, -1):
    bus = min((v >> b) & 1 for v in ikut.values())
    ikut = {n: v for n, v in ikut.items() if (v >> b) & 1 == bus}`,
      penjelasan: `
**Bagian 2**: pesan rem sampai paling lambat dalam 2,16 ms walaupun harus menunggu pesan log yang sedang lewat. Dengan dua galat menjadi 4,82 ms, masih di bawah periodenya yang 5 ms.

**Bagian 3**: batas 150 ms salah menuduh **836 kali sehari**. Kalau harus dua kali berturut-turut, tinggal 7. Angkanya dari sebaran buatan, tetapi bentuknya umum.

**Bagian 4**: tugas ukur macet di detik 50. Watchdog yang diberi makan timer tidak pernah sadar. Yang menunggu laporan semua tugas menyalakan ulang di detik 55.

**Bagian 5**: perjalanan pulang 50 ms lebih lama membuat galat 25 ms. Klien hanya tahu galatnya paling besar 35.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Waktu nyata lewat kabel: siapa bicara dulu,
# kapan menganggap mati, dan jam siapa benar?
# ============================================
import random
from math import ceil

r = random.Random(5)
print("1) CAN: nomor terkecil menang tanpa tabrakan")
ID = {"rem": 0x0A0, "mesin": 0x120, "jendela": 0x3F0}
ikut, jejak = dict(ID), ""
for b in range(10, -1, -1):                # bit demi bit, 0 menang
    bus = min((v >> b) & 1 for v in ikut.values())
    ikut = {n: v for n, v in ikut.items() if (v >> b) & 1 == bus}
    jejak += str(bus)
print(f"   di kabel {jejak}, yang tersisa: {list(ikut)}")

print("\n2) Waktu sampai terburuk (ms), kabel 125 kbit/dtk")
bit = 1 / 125                              # ms per bit
PESAN = [("rem", 8, 5), ("mesin", 8, 10), ("suhu", 8, 20),
         ("jendela", 8, 50), ("log", 8, 100)]
C = {n: (8 * s + 47 + (34 + 8 * s - 1) // 4) * bit for n, s, _ in PESAN}


def respons(i, galat=0):
    """Tunggu pesan yang sedang lewat, lalu semua yang lebih penting."""
    n, _, T = PESAN[i]
    tahan = max([C[m] for m, *_ in PESAN[i + 1:]], default=0)
    w = tahan
    while True:
        baru = tahan + galat * (C[n] + 31 * bit) + sum(
            ceil((w + bit) / Tm) * C[m] for m, _, Tm in PESAN[:i])
        if baru == w or baru > 10 * T:
            return baru + C[n]
        w = baru


for i, (n, _, T) in enumerate(PESAN):
    print(f"   {n:<8} tiap {T:3} ms: {respons(i):5.2f},"
          f" dengan 2 galat {respons(i, 2):5.2f}")
print(f"   kabel terpakai {sum(C[n] / T for n, _, T in PESAN):.0%}")

print("\n3) Detak jantung: berapa lama sebelum dianggap mati?")
L = [20 + r.expovariate(1 / 15) + (r.uniform(100, 400)
                                   if r.random() < .01 else 0)
     for _ in range(86400)]                # sehari, satu per detik
for batas in (60, 150, 300, 500):
    print(f"   batas {batas:3} ms: salah tuduh"
          f" {sum(x > batas for x in L):5} kali sehari")
print("   dua kali berturut-turut lewat 150 ms:",
      sum(a > 150 and b > 150 for a, b in zip(L, L[1:])))

print("\n4) Anjing penjaga (watchdog)")


def alat(beri_makan):
    """Tugas ukur macet di detik 50; siapa yang sadar?"""
    makan = 0
    for t in range(200):
        hidup = {"ukur": t < 50, "kedip": True}
        if beri_makan == "timer" and hidup["kedip"]:
            makan = t
        if beri_makan == "semua tugas melapor" and all(hidup.values()):
            makan = t
        if t - makan > 5:
            return f"dinyalakan ulang di detik {t}"
    return "tidak pernah dinyalakan ulang, padahal macet"


for c in ("timer", "semua tugas melapor"):
    print(f"   diberi makan oleh {c}: {alat(c)}")

print("\n5) Menyamakan jam lewat jaringan (ms)")
selisih = 250                              # jam klien terlambat 250
for pergi, pulang in ((10, 10), (10, 60)):
    t1 = 1000
    t2 = t1 + pergi + selisih
    t3 = t2 + 5
    t4 = t1 + pergi + 5 + pulang
    s = ((t2 - t1) + (t3 - t4)) / 2
    print(f"   pergi {pergi}, pulang {pulang}: ditaksir {s:.0f},"
          f" galat {s - selisih:+.0f}, batas galat"
          f" {((t4 - t1) - (t3 - t2)) / 2:.0f}")`
  },

  output: `1) CAN: nomor terkecil menang tanpa tabrakan
   di kabel 00010100000, yang tersisa: ['rem']

2) Waktu sampai terburuk (ms), kabel 125 kbit/dtk
   rem      tiap   5 ms:  2.16, dengan 2 galat  4.82
   mesin    tiap  10 ms:  3.24, dengan 2 galat  5.90
   suhu     tiap  20 ms:  4.32, dengan 2 galat  8.06
   jendela  tiap  50 ms:  5.40, dengan 2 galat  9.14
   log      tiap 100 ms:  5.40, dengan 2 galat  9.14
   kabel terpakai 41%

3) Detak jantung: berapa lama sebelum dianggap mati?
   batas  60 ms: salah tuduh  6921 kali sehari
   batas 150 ms: salah tuduh   836 kali sehari
   batas 300 ms: salah tuduh   404 kali sehari
   batas 500 ms: salah tuduh     0 kali sehari
   dua kali berturut-turut lewat 150 ms: 7

4) Anjing penjaga (watchdog)
   diberi makan oleh timer: tidak pernah dinyalakan ulang, padahal macet
   diberi makan oleh semua tugas melapor: dinyalakan ulang di detik 55

5) Menyamakan jam lewat jaringan (ms)
   pergi 10, pulang 10: ditaksir 250, galat +0, batas galat 10
   pergi 10, pulang 60: ditaksir 225, galat -25, batas galat 35`,

  proyek: [
    {
      nama: 'Dua mesin yang tidak bisa saling menuduh (UAS Sistem Operasi, replica set MongoDB)',
      isi: `UAS Sistem Operasiku memasang MongoDB di **dua** mesin virtual. Keduanya saling mengirim detak jantung. Bawaan MongoDB mengirim tiap 2 detik dan menganggap primary hilang setelah 10 detik.

Kenapa selama itu? Bagian 3 menjawabnya. Mesin virtual di laptop bisa berhenti sejenak saat laptopnya sibuk. Batas yang pendek akan memicu pemilihan ulang padahal tidak ada yang mati.

Yang lebih menarik: kalau satu mesin tidak lagi mendengar kabar, ia tidak bisa membedakan "dia mati" dari "kabelnya putus". Kalau ia langsung mengangkat diri, bisa ada dua primary yang sama-sama menerima tulisan. MongoDB memilih aman: tanpa suara mayoritas, **berhenti menerima tulisan**.

Itu contoh keadaan aman. Dalam mobil bentuknya berbeda (mesin diperlambat), tetapi keputusannya sama: kalau tidak yakin, pilih kerusakan yang paling bisa diperbaiki.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memberi makan watchdog dari timer',
      kenapa: 'Program utama macet tanpa ketahuan.',
      benar: 'Beri makan hanya kalau semua tugas melapor.'
    },
    {
      salah: 'Batas detak jantung dari perasaan',
      kenapa: 'Terlalu sering salah tuduh, atau terlambat sadar.',
      benar: 'Ukur sebarannya, lalu pilih.'
    },
    {
      salah: 'Menomori pesan CAN sembarangan',
      kenapa: 'Pesan sepele mengalahkan rem.',
      benar: 'Nomor mengikuti tenggat.'
    },
    {
      salah: 'Mengurutkan kejadian dari jam dua komputer',
      kenapa: 'Selisih jamnya bisa lebih besar dari jarak kejadiannya.',
      benar: 'Pakai nomor urut, atau hitung ketidakpastiannya.'
    }
  ],

  analogi: `Pendaki yang berpencar dan sepakat menelepon pos tiap jam. Satu panggilan terlewat mungkin karena sinyal. Dua kali berturut-turut, tim penolong berangkat. Kalau pos yang menelepon dirinya sendiri lalu mencatat "semua aman", tidak ada yang akan dicari.`,

  latihan: [
    'Tukar nomor "rem" dan "log". Berapa waktu terburuk rem sekarang?',
    'Ubah aturan mati menjadi tiga kali berturut-turut lewat 100 ms.',
    'Hitung galat jam kalau pergi 60 dan pulang 10.',
    'Tentukan keadaan aman untuk pintu lift, lampu lalu lintas, dan pompa infus.'
  ],
  kunci: [
    {
      petunjuk: 'Rem sekarang bernomor terbesar, jadi ia kalah dari semua pesan lain. Siapa saja yang harus ditunggunya?',
      bahasa: 'python',
      kode: `from math import ceil
bit = 1 / 125; C = (8 * 8 + 47 + (34 + 64 - 1) // 4) * bit
def respons(P, i):
    tahan = C if i < len(P) - 1 else 0; w = tahan
    while (b := tahan + sum(ceil((w + bit) / T) * C for _, T in P[:i])) != w and b < 500: w = b
    return b + C
A = [("rem", 5), ("mesin", 10), ("suhu", 20), ("jendela", 50), ("log", 100)]; B = [("log", 100), ("mesin", 10), ("suhu", 20), ("jendela", 50), ("rem", 5)]
for ket, P in (("semula", A), ("ditukar", B)): print(f"{ket:<8}", ", ".join(f"{n} {respons(P, i):.2f}/{T}" + (" TERLAMBAT" if respons(P, i) > T else "") for i, (n, T) in enumerate(P)))`,
      keluaran: `semula   rem 2.16/5, mesin 3.24/10, suhu 4.32/20, jendela 5.40/50, log 5.40/100
ditukar  log 2.16/100, mesin 3.24/10, suhu 4.32/20, jendela 5.40/50, rem 5.40/5 TERLAMBAT`,
      catatan: `**Rem menjadi 5,40 ms, padahal dikirim setiap 5 ms.** Pesan rem yang lama belum sampai saat yang baru sudah harus dikirim.

**Kabelnya sama, bebannya sama, 41%.** Yang berubah hanya nomor. Di CAN, memilih nomor **adalah** memilih prioritas.

**Log malah dilayani paling cepat,** padahal tidak ada yang membutuhkannya cepat.

**Aturan yang aman:** urutkan nomor menurut periode atau tenggatnya, bukan menurut urutan alat dibuat. Dan sisakan nomor kosong di antaranya, supaya pesan baru bisa disisipkan nanti.`
    },
    {
      petunjuk: 'Hitung berapa kali ada tiga detak berturut-turut yang semuanya lewat 100 ms. Bandingkan juga waktu yang dibutuhkan untuk sadar.',
      bahasa: 'python',
      kode: `import random
r = random.Random(5); L = [20 + r.expovariate(1 / 15) + (r.uniform(100, 400) if r.random() < .01 else 0) for _ in range(86400)]
def tuduh(batas, kali):
    n = b = 0
    for x in L:
        b = b + 1 if x > batas else 0
        if b == kali: n += 1; b = 0
    return n
print("batas   berturut-turut   salah tuduh sehari   sadar kalau benar mati (detik)")
for batas, kali in ((100, 1), (150, 2), (100, 2), (100, 3), (500, 1)): print(f"{batas:>5} {kali:>16} {tuduh(batas, kali):>20} {kali - 1 + batas / 1000:>32.1f}")`,
      keluaran: `batas   berturut-turut   salah tuduh sehari   sadar kalau benar mati (detik)
  100                1                 1317                              0.1
  150                2                    7                              1.1
  100                2                   17                              1.1
  100                3                    0                              2.1
  500                1                    0                              0.5`,
      catatan: `**Tiga kali berturut-turut lewat 100 ms tidak pernah salah tuduh** di simulasi sehari ini. Bandingkan dengan satu kali lewat 100 ms, yang salah lebih dari seribu kali.

**Baris terakhir juga nol, dan sadarnya lebih cepat.** Tetapi itu hanya karena di simulasi ini tidak ada detak yang terlambat lebih dari setengah detik. Di jaringan sungguhan tidak ada yang menjaminnya, sedangkan aturan "berturut-turut" tetap bertahan.

**Harganya waktu.** Karena detaknya sekali per detik, kamu baru sadar setelah lebih dari dua detik. Untuk membangunkan server cadangan, itu cepat. Untuk rem, itu terlalu lama.

**Jalan tengahnya: percepat detaknya.** Kalau detaknya setiap 100 ms, tiga kali berturut-turut hanya butuh sekitar 0,3 detik.

**Hitungan ini menganggap kelambatan setiap detak tidak saling terkait.** Di jaringan sungguhan kelambatan datang bergerombol, jadi salah tuduhnya akan lebih banyak.`
    },
    {
      petunjuk: 'Pakai rumus yang sama: ((t2 − t1) + (t3 − t4)) / 2. Tandanya akan terbalik dari contoh.',
      jawab: `Selisih sebenarnya 250, klien mengirim di t1 = 1000.

- t2 = 1000 + 60 + 250 = 1310
- t3 = 1310 + 5 = 1315
- t4 = 1000 + 60 + 5 + 10 = 1075
- Taksiran = ((1310 − 1000) + (1315 − 1075)) / 2 = (310 + 240) / 2 = **275**
- **Galat: +25 ms**

**Rumus singkatnya:** galat = (pergi − pulang) / 2 = (60 − 10) / 2 = 25.

**Batas galatnya:** setengah waktu bolak-balik = (75 − 5) / 2 = 35. Galat 25 masih di dalamnya, seperti yang dijanjikan.

**Dari sisi klien, kedua keadaan terlihat sama persis:** bolak-baliknya 70 ms. Tidak ada cara mengetahui mana yang lambat. Itu bukan kelemahan program, melainkan memang tidak bisa diketahui dari dalam.

**Yang bisa dilakukan:** ukur beberapa kali, lalu pakai yang bolak-baliknya **paling singkat**. Semakin singkat, semakin sempit batas galatnya.`
    },
    {
      petunjuk: 'Untuk masing-masing, tanyakan dua kali: apa bahayanya kalau berhenti, dan apa bahayanya kalau terus?',
      jawab: `| Alat | Keadaan aman | Kenapa bukan yang lain |
|---|---|---|
| pintu lift | kabin **berhenti** di lantai terdekat, pintu terbuka | terbuka di antara dua lantai justru berbahaya; tertutup mengurung orang |
| lampu lalu lintas | **kuning berkedip** di semua arah | mati total membuat orang ragu; hijau di dua arah berarti tabrakan |
| pompa infus | **berhenti mengalirkan** dan berbunyi keras | dosis yang terus mengalir tanpa kendali bisa mematikan |

**Pompa infus tidak sesederhana itu.** Untuk obat penyangga tekanan darah, berhenti tiba-tiba juga berbahaya. Karena itu alarmnya harus segera didengar orang, dan untuk obat tertentu disediakan pompa kedua. **Keadaan aman bergantung pada obatnya, bukan hanya pada alatnya.**

**Lift punya pertahanan yang tidak butuh program sama sekali:** rem mekanis yang tertutup sendiri kalau listriknya mati. Keadaan aman yang terbaik adalah yang terjadi **tanpa** ada yang harus bekerja.

**Untuk ketiganya, tulis juga cara keluarnya.** Siapa yang boleh menyalakan kembali, dan apa yang harus diperiksa sebelumnya?`
    }
  ]
});

TOPICS.push({
  id: 'rt-spesifikasi',
  judul: 'Mesin Keadaan, SDL & Message Sequence Chart',
  kategori: 'rt',
  tag: ['mesin keadaan', 'state machine', 'sdl', 'message sequence chart', 'msc', 'spesifikasi', 'batas waktu'],
  ringkas: 'Sebelum menulis kode, tulis dulu semua keadaan, pesan, dan batas waktunya. Banyak kesalahan sudah kelihatan di tabel itu.',

  fungsi: `**Menggambarkan perilaku sistem yang bereaksi terhadap kejadian, cukup teliti untuk diperiksa sebelum dibuat.**

Terpakai di:

- **Telepon dan jaringan** — SDL lahir dari dunia telekomunikasi
- **Protokol** — TCP dijelaskan dengan diagram keadaan
- **Lift, mesin cuci, lampu lalu lintas** — semuanya mesin keadaan
- **Aplikasi dengan banyak layar** — tombol apa yang sah di layar mana`,

  feynman: {
    inti: `Mesin kopi di kantor: masukkan koin, pilih minuman, tunggu, ambil. Mudah. Sekarang tanyakan yang tidak ditulis di petunjuknya. Bagaimana kalau orang memasukkan koin **saat mesin sedang menuang**? Bagaimana kalau ia memilih lalu pergi?

Program yang bereaksi terhadap kejadian jarang rusak di jalan utamanya. Rusaknya di pertanyaan seperti itu.

Caranya: buat tabel. Baris berisi keadaan mesin, kolom berisi semua kejadian. **Setiap kotak harus diisi**, walaupun isinya hanya "abaikan". Kotak yang kosong adalah bug yang belum terjadi.`,
    istilah: [
      { awam: 'situasi yang diingat sistem', teknis: 'state (keadaan)' },
      { awam: 'perpindahan karena sebuah pesan', teknis: 'transition' },
      { awam: 'bahasa gambar untuk perilaku tiap proses', teknis: 'SDL (Specification and Description Language)' },
      { awam: 'gambar pesan antarproses dari atas ke bawah', teknis: 'MSC (Message Sequence Chart)' },
      { awam: 'keadaan tanpa jalan keluar', teknis: 'deadlock atau keadaan buntu' }
    ],
    uji: [
      'Kenapa kotak kosong di tabel keadaan berbahaya?',
      'Apa yang diperlihatkan MSC tetapi tidak oleh diagram keadaan?',
      'Kenapa pesan dan batas waktu yang datang bersamaan perlu dipikirkan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis tabel keadaan dengan batas waktu, menggambar MSC-nya, dan memeriksa keadaan buntu dengan program.',
    alat: ['PlantUML atau Mermaid', 'PragmaDev Studio untuk SDL', 'Python'],
    langkah: [
      { judul: 'Daftar keadaannya',
        isi: `Apa saja yang perlu diingat sistem?` },
      { judul: 'Daftar pesannya',
        isi: `Dari pengguna, alat, dan batas waktu.` },
      { judul: 'Isi semua kotak',
        isi: `Pindah, abaikan, atau galat; jangan dikosongkan.` },
      { judul: 'Gambar beberapa MSC',
        isi: `Jalan normal, batas waktu habis, dan balapan.` },
      { judul: 'Telusuri otomatis',
        isi: `Semua keadaan bisa dicapai dan bisa pulang.` }
    ],
    cek: [
      'Setiap pasangan keadaan dan pesan punya jawaban',
      'Setiap keadaan menunggu punya batas waktu',
      'Batas waktu dilepas saat tidak diperlukan',
      'Tidak ada keadaan buntu'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — satu baris yang lupa ditulis, dan telepon tidak pernah kembali',

  konsep: `
**Dua gambar yang saling melengkapi**

| Gambar | Menjawab | Lemah di |
|---|---|---|
| diagram keadaan atau SDL | apa yang mungkin terjadi | satu proses saja per gambar |
| MSC | siapa mengirim apa, urutannya bagaimana | hanya satu cerita per gambar |

Sequence diagram di UML, yang dibahas di Analisis dan Perancangan Sistem, adalah kerabat dekat MSC.

**SDL**

SDL membagi sistem menjadi blok, dan blok menjadi proses. Setiap proses adalah mesin keadaan dengan **antrean pesan** dan timer sendiri. Lambangnya baku: keadaan, terima pesan, kirim pesan, keputusan. Karena artinya tepat, model SDL bisa disimulasikan dan bahkan diubah menjadi kode.

Pemakaiannya sekarang jauh berkurang di luar telekomunikasi. Tetapi cara berpikirnya, yaitu proses yang hanya berbicara lewat pesan, hidup di model aktor dan mesin keadaan UML.

**Batas waktu adalah pesan juga**

Timer yang habis diperlakukan sebagai pesan biasa. Dengan begitu ia masuk ke tabel yang sama dan ikut diperiksa. Dua hal yang sering lupa: melepas timer saat sudah tidak perlu, dan menerima timer yang **terlanjur habis** setelah keadaannya berubah.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`if (s, m) not in aturan:
    J.append((t, m, s, "(diabaikan)"))
    continue
s, A = aturan[s, m]`,
      penjelasan: `
**Bagian 1**: ada kejadian yang tidak kurencanakan. Setelah nomor diputar, timer T1 tidak dilepas, sehingga di detik 10 ia tetap habis. Untungnya di keadaan "memanggil" pesan itu diabaikan. Ini kubiarkan sebagai contoh: menulis "pasang T1" selalu perlu pasangannya.

**Bagian 3**: dari 40 pasangan, baru 11 yang ditulis. **29 lainnya** belum dipikirkan.

**Bagian 4**: orang menjawab di detik 34, tepat saat batas waktunya habis. Program ini mendahulukan pesan, jadi teleponnya tersambung. Satu detik kemudian hasilnya kebalikannya. Tidak ada yang salah dari keduanya, asalkan dipilih dengan sengaja.

**Bagian 5**: menghapus satu baris membuat "ditolak" buntu, dan program menemukannya tanpa menjalankan satu panggilan pun.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Menulis perilaku sebelum kodenya: keadaan,
# pesan, batas waktu, dan diagram urutan.
# (Kasus: sambungan telepon sederhana.)
# ============================================
from collections import deque

# (keadaan, pesan) -> (keadaan baru, aksi)
PUTUS = {
    ("diam", "angkat"): ("siap", ["nada_siap", "pasang T1"]),
    ("siap", "nomor"): ("memanggil", ["dering", "pasang T2"]),
    ("siap", "T1"): ("ditolak", ["nada_sibuk"]),
    ("siap", "tutup"): ("diam", ["lepas T1"]),
    ("memanggil", "dijawab"): ("bicara", ["sambung", "lepas T2"]),
    ("memanggil", "sibuk"): ("ditolak", ["nada_sibuk", "lepas T2"]),
    ("memanggil", "T2"): ("ditolak", ["nada_sibuk", "henti_dering"]),
    ("memanggil", "tutup"): ("diam", ["henti_dering", "lepas T2"]),
    ("bicara", "tutup"): ("diam", ["putus"]),
    ("bicara", "lawan_tutup"): ("ditolak", ["putus"]),
    ("ditolak", "tutup"): ("diam", [])}
BATAS = {"T1": 10, "T2": 30}               # detik


def jalan(kejadian, aturan=PUTUS):
    """kejadian: [(detik, pesan)]. Kembalikan jejaknya."""
    s, timer, J = "diam", {}, []
    K = deque(sorted(kejadian))
    while K or timer:
        tk = min(timer.items(), key=lambda x: x[1]) if timer else (0, 1e9)
        if K and K[0][0] <= tk[1]:
            t, m = K.popleft()
        else:
            m, t = tk
            del timer[m]
        if (s, m) not in aturan:
            J.append((t, m, s, "(diabaikan)"))
            continue
        s, A = aturan[s, m]
        for a in A:
            if a.startswith("pasang"):
                timer[a[-2:]] = t + BATAS[a[-2:]]
            if a.startswith("lepas"):
                timer.pop(a[-2:], None)
        J.append((t, m, s, ", ".join(A)))
    return J


print("1) Satu panggilan yang tidak diangkat")
J = jalan([(0, "angkat"), (4, "nomor"), (50, "tutup")])
for t, m, s, a in J:
    print(f"   detik {t:2}: {m:<7} -> {s:<10} {a}")

print("\n2) Diagram urutan pesan (MSC)")
print("   Penelepon      Sentral       Tujuan")
KIRI, KANAN = ("nada_siap", "nada_sibuk"), ("dering", "henti_dering")
for t, m, s, a in J:
    if m in ("angkat", "nomor", "tutup"):
        print(f"      |--{m + ' ':-<11}>|              |")
    else:
        print(f"      |              * {m} habis     |")
    for x in a.split(", "):
        if x in KIRI:
            print(f"      |<-{x + ' ':-<12}|              |")
        if x in KANAN:
            print(f"      |              |-{x + ' ':-<12}>|")

print("\n3) Pasangan keadaan dan pesan yang belum dipikirkan")
S = {k for k, _ in PUTUS} | {v[0] for v in PUTUS.values()}
M = {m for _, m in PUTUS}
kurang = sorted((s, m) for s in S for m in M if (s, m) not in PUTUS)
print(f"   {len(S)} keadaan x {len(M)} pesan = {len(S) * len(M)},"
      f" ditulis {len(PUTUS)}, belum {len(kurang)}")
print("   contoh:", kurang[:3])

print("\n4) Balapan: dijawab tepat saat batas waktunya habis")
for t in (33, 34, 35):
    J = jalan([(0, "angkat"), (4, "nomor"), (t, "dijawab"), (60, "tutup")])
    print(f"   dijawab di detik {t}:", [f"{m}->{s}" for _, m, s, _ in J[2:4]])

print("\n5) Menelusuri semua kemungkinan")


def buntu(aturan):
    """Keadaan yang bisa dicapai tetapi tak punya jalan pulang."""
    maju = {s: {v[0] for (a, _), v in aturan.items() if a == s} for s in S}
    capai, K = {"diam"}, ["diam"]
    while K:
        for b in maju[K.pop()] - capai:
            capai.add(b)
            K.append(b)
    pulang = {"diam"}
    for _ in S:
        pulang |= {s for s in S if maju[s] & pulang}
    return sorted(capai - pulang) or "tidak ada"


print("   buntu:", buntu(PUTUS))
rusak = {k: v for k, v in PUTUS.items() if k != ("ditolak", "tutup")}
print("   satu baris lupa ditulis, buntu:", buntu(rusak))`
  },

  output: `1) Satu panggilan yang tidak diangkat
   detik  0: angkat  -> siap       nada_siap, pasang T1
   detik  4: nomor   -> memanggil  dering, pasang T2
   detik 10: T1      -> memanggil  (diabaikan)
   detik 34: T2      -> ditolak    nada_sibuk, henti_dering
   detik 50: tutup   -> diam       

2) Diagram urutan pesan (MSC)
   Penelepon      Sentral       Tujuan
      |--angkat ---->|              |
      |<-nada_siap --|              |
      |--nomor ----->|              |
      |              |-dering ----->|
      |              * T1 habis     |
      |              * T2 habis     |
      |<-nada_sibuk -|              |
      |              |-henti_dering >|
      |--tutup ----->|              |

3) Pasangan keadaan dan pesan yang belum dipikirkan
   5 keadaan x 8 pesan = 40, ditulis 11, belum 29
   contoh: [('bicara', 'T1'), ('bicara', 'T2'), ('bicara', 'angkat')]

4) Balapan: dijawab tepat saat batas waktunya habis
   dijawab di detik 33: ['T1->memanggil', 'dijawab->bicara']
   dijawab di detik 34: ['T1->memanggil', 'dijawab->bicara']
   dijawab di detik 35: ['T1->memanggil', 'T2->ditolak']

5) Menelusuri semua kemungkinan
   buntu: tidak ada
   satu baris lupa ditulis, buntu: ['ditolak']`,

  proyek: [
    {
      nama: 'Tabel keadaan timer pomodoro (aplikasi kelompok Pemrograman Mobile)',
      isi: `Untuk catatan ini kubaca lagi pengatur waktu di aplikasi pomodoro kelompokku dan kutulis sebagai tabel:

| Keadaan | mulai | jeda | lanjut | hentikan | waktu habis |
|---|---|---|---|---|---|
| siap | fokus | – | – | – | – |
| fokus | – | jeda | – | siap, dicatat | istirahat |
| istirahat | – | jeda | – | siap | fokus |
| jeda | – | – | kembali berjalan | siap | – |

Tanda "–" berarti diabaikan. Mengisi tabel ini memaksaku memeriksa satu kotak yang belum pernah kupikirkan: **hentikan saat sedang dijeda**. Lama sesi yang ditinggalkan dihitung dari waktu mulai sampai sekarang, dan waktu mulainya tidak digeser saat jeda. Jadi orang yang fokus 5 menit, menjeda 40 menit untuk makan, lalu menekan hentikan akan tercatat **45 menit**.

Itu bukan kesalahan yang terlihat di layar, dan tidak ada pengujian yang gagal. Ia baru muncul ketika setiap kotak ditanya satu per satu. Perbaikannya: simpan juga total waktu jeda, lalu kurangkan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Hanya menggambar jalan yang mulus',
      kenapa: 'Kerusakannya justru di jalan lain.',
      benar: 'Isi semua kotak di tabel.'
    },
    {
      salah: 'Lupa melepas timer',
      kenapa: 'Pesan basi datang di keadaan yang salah.',
      benar: 'Setiap "pasang" punya "lepas".'
    },
    {
      salah: 'Memakai banyak variabel ya/tidak sebagai keadaan',
      kenapa: 'Muncul gabungan yang tidak masuk akal.',
      benar: 'Pakai satu variabel keadaan.'
    },
    {
      salah: 'Menunggu tanpa batas waktu',
      kenapa: 'Satu pesan hilang menghentikan segalanya.',
      benar: 'Setiap keadaan menunggu punya timer.'
    }
  ],

  analogi: `Naskah drama lawan peta labirin. MSC adalah naskah: satu cerita dari awal sampai akhir. Diagram keadaan adalah petanya: semua cerita yang mungkin, termasuk lorong buntu yang tidak ada di naskah mana pun.`,

  latihan: [
    'Lengkapi 29 pasangan yang belum ditulis: pindah, abaikan, atau galat?',
    'Tambahkan pelepasan T1 saat nomor diputar, lalu jalankan ulang.',
    'Gambar MSC untuk panggilan yang dijawab dan ditutup lawan bicara.',
    'Buat tabel keadaan untuk satu layar di aplikasimu.'
  ],
  kunci: [
    {
      petunjuk: 'Kerjakan per pesan, bukan per keadaan. Untuk setiap pesan, tanyakan: mungkinkah ia datang di keadaan ini?',
      bahasa: 'python',
      kode: `S = ["diam", "siap", "memanggil", "bicara", "ditolak"]; M = ["angkat", "nomor", "dijawab", "sibuk", "lawan_tutup", "tutup", "T1", "T2"]
PUTUS = {("diam", "angkat"): "siap", ("siap", "nomor"): "memanggil", ("siap", "T1"): "ditolak", ("siap", "tutup"): "diam", ("memanggil", "dijawab"): "bicara", ("memanggil", "sibuk"): "ditolak", ("memanggil", "T2"): "ditolak", ("memanggil", "tutup"): "diam", ("bicara", "tutup"): "diam", ("bicara", "lawan_tutup"): "ditolak", ("ditolak", "tutup"): "diam"}
def putuskan(s, m):
    if (s, m) in PUTUS: return "=" + PUTUS[s, m]
    if m in ("T1", "T2"): return "abaikan"                                # timer yang terlanjur habis
    if m == "angkat": return "GALAT"                                     # gagang sudah terangkat
    if m == "tutup": return "abaikan"                                    # sudah tertutup
    if m == "nomor": return "GALAT" if s == "diam" else "abaikan"        # menekan tombol saat bicara itu biasa
    return "putuskan" if m == "dijawab" else "abaikan"                   # jawaban yang datang terlambat
print(f"{'':<11}" + "".join(f"{s:>12}" for s in S)); [print(f"{m:<11}" + "".join(f"{putuskan(s, m):>12}" for s in S)) for m in M]
from collections import Counter; print(Counter("pindah" if putuskan(s, m)[0] == "=" else putuskan(s, m) for s in S for m in M))`,
      keluaran: `                   diam        siap   memanggil      bicara     ditolak
angkat            =siap       GALAT       GALAT       GALAT       GALAT
nomor             GALAT  =memanggil     abaikan     abaikan     abaikan
dijawab        putuskan    putuskan     =bicara    putuskan    putuskan
sibuk           abaikan     abaikan    =ditolak     abaikan     abaikan
lawan_tutup     abaikan     abaikan     abaikan    =ditolak     abaikan
tutup           abaikan       =diam       =diam       =diam       =diam
T1              abaikan    =ditolak     abaikan     abaikan     abaikan
T2              abaikan     abaikan    =ditolak     abaikan     abaikan
Counter({'abaikan': 20, 'pindah': 11, 'GALAT': 5, 'putuskan': 4})`,
      catatan: `**Tiga jenis jawaban, dan masing-masing punya arti:**

- **abaikan:** wajar terjadi dan tidak perlu ditanggapi. Timer yang habis setelah keadaannya berpindah termasuk di sini
- **GALAT:** seharusnya mustahil. Catat, karena berarti ada yang rusak di alat atau di programnya
- **putuskan:** lawan bicara menjawab, tetapi penelepon sudah pergi. Kalau diabaikan, telepon di seberang akan tetap tersambung ke kesunyian

**Yang terakhir itulah hadiahnya.** Tanpa mengisi tabel sampai penuh, kamu tidak akan pernah memikirkan "dijawab" di keadaan "diam". Di dunia nyata, ini terjadi setiap kali orang menutup telepon tepat sebelum diangkat.`
    },
    {
      petunjuk: 'Tambahkan "lepas T1" ke aksi baris (siap, nomor). Apa yang hilang dari jejaknya?',
      bahasa: 'python',
      kode: `from collections import deque
def aturan(lepas): return {("diam", "angkat"): ("siap", ["nada_siap", "pasang T1"]), ("siap", "nomor"): ("memanggil", ["dering", "pasang T2"] + ["lepas T1"] * lepas), ("siap", "T1"): ("ditolak", ["nada_sibuk"]), ("memanggil", "T2"): ("ditolak", ["nada_sibuk", "henti_dering"]), ("ditolak", "tutup"): ("diam", [])}
def jalan(kejadian, A, BATAS={"T1": 10, "T2": 30}):
    s, timer, J, K = "diam", {}, [], deque(kejadian)
    while K or timer:
        tk = min(timer.items(), key=lambda x: x[1]) if timer else (0, 1e9)
        if K and K[0][0] <= tk[1]: t, m = K.popleft()
        else: m, t = tk; del timer[m]
        if (s, m) not in A: J.append((t, m, s, "(diabaikan)")); continue
        s, aksi = A[s, m]
        for a in aksi:
            if a.startswith("pasang"): timer[a[-2:]] = t + BATAS[a[-2:]]
            if a.startswith("lepas"): timer.pop(a[-2:], None)
        J.append((t, m, s, ", ".join(aksi)))
    return J
for lepas in (False, True): print("T1 dilepas:" if lepas else "T1 dibiarkan:"); [print(f"   detik {t:>2} {m:<7} -> {s:<10} {a}") for t, m, s, a in jalan([(0, "angkat"), (4, "nomor"), (50, "tutup")], aturan(lepas))]`,
      keluaran: `T1 dibiarkan:
   detik  0 angkat  -> siap       nada_siap, pasang T1
   detik  4 nomor   -> memanggil  dering, pasang T2
   detik 10 T1      -> memanggil  (diabaikan)
   detik 34 T2      -> ditolak    nada_sibuk, henti_dering
   detik 50 tutup   -> diam       
T1 dilepas:
   detik  0 angkat  -> siap       nada_siap, pasang T1
   detik  4 nomor   -> memanggil  dering, pasang T2, lepas T1
   detik 34 T2      -> ditolak    nada_sibuk, henti_dering
   detik 50 tutup   -> diam`,
      catatan: `**Baris "T1 (diabaikan)" di detik 10 hilang.** Hasil akhirnya sama, tetapi jejaknya bersih.

**Kenapa tetap layak diperbaiki?** Kebetulan T1 tidak berarti apa-apa di "memanggil". Kalau suatu hari ada yang menambahkan arti di sana, timer yang lupa dilepas akan memicunya entah kapan.

**Tetapi jangan membuang baris "abaikan" dari tabelnya.** Timer bisa habis **tepat** saat nomor diputar, dan pesannya sudah terlanjur masuk antrean. Melepas timer mengurangi kejadiannya, bukan menghapusnya.`
    },
    {
      petunjuk: 'Tiga garis tegak: penelepon, sentral, tujuan. Ikuti waktunya dari atas ke bawah, dan tandai timer yang dipasang dan dilepas.',
      bahasa: 'teks',
      kode: ` Penelepon           Sentral              Tujuan
    |---- angkat ------>|                    |
    |<--- nada siap ----|  pasang T1         |
    |---- nomor ------->|  lepas T1          |
    |                   |------ dering ----->|   pasang T2
    |                   |<----- dijawab -----|
    |                   |  lepas T2          |
    |<==== bicara ======+====== bicara =====>|
    |                   |                    |
    |                   |<--- lawan tutup ---|
    |<--- nada sibuk ---|                    |
    |---- tutup ------->|                    |
    |                   |  kembali diam      |`,
      catatan: `**Periksa terhadap tabel keadaannya:** diam → siap → memanggil → bicara → ditolak → diam. Setiap panah masuk ke Sentral harus punya barisnya di tabel.

**Satu hal yang terlihat dari gambar ini:** di tabel halaman ini, aksi untuk "lawan tutup" hanya "putus". Penelepon tidak diberi nada sibuk, jadi ia mendengar kesunyian. Menggambar ceritanya membuat kekurangan itu kelihatan.

**Gambar satu cerita per diagram.** Kalau mulai menulis "atau" di dalamnya, buat diagram kedua.`
    },
    {
      petunjuk: 'Ambil layar yang memuat data. Tulis keadaannya, bukan variabelnya. Lalu isi setiap kotak.',
      jawab: `**Contoh: layar riwayat pesanan.**

| Keadaan | dibuka | data datang | gagal | tarik ke bawah | keluar |
|---|---|---|---|---|---|
| kosong | → memuat | – | – | – | – |
| memuat | – | → tampil, atau → tanpa isi | → galat | abaikan | batalkan, → kosong |
| tampil | – | ganti isinya | tetap tampil, beri pesan | → memuat ulang | → kosong |
| tanpa isi | – | → tampil | → galat | → memuat | → kosong |
| galat | – | → tampil | – | → memuat | → kosong |
| memuat ulang | – | → tampil | → tampil, beri pesan | abaikan | batalkan, → kosong |

**Yang langsung ketahuan setelah tabelnya diisi:**

- "Tanpa isi" dan "galat" adalah dua hal berbeda. Banyak aplikasi menampilkan "Belum ada pesanan" saat jaringannya mati, dan itu menakutkan
- "Memuat ulang" dipisah dari "memuat", supaya daftar lamanya tidak hilang dari layar
- Data yang datang setelah layar ditutup harus dibatalkan

**Di kode,** pakai satu variabel \`keadaan\`, bukan tiga boolean \`memuat\`, \`galat\`, \`kosong\`. Tiga boolean punya delapan gabungan, dan sebagian mustahil, misalnya memuat dan galat sekaligus.`
    }
  ]
});

TOPICS.push({
  id: 'rt-siklik-multiinti',
  judul: 'Jadwal Siklik, Banyak Inti & Redundansi',
  kategori: 'rt',
  tag: [
    'cyclic executive',
    'jadwal siklik',
    'multicore',
    'penjadwalan partisi',
    'efek Dhall',
    'TMR',
    'redundansi',
    'Ada',
    'Ravenscar',
    'toleransi kesalahan'
  ],
  ringkas: 'Jadwal yang disusun di muka, kejutan saat memakai banyak inti, dan cara tetap benar walau satu komponen rusak.',
  fungsi: `**Tiga hal yang muncul begitu sistem waktu nyata keluar dari laboratorium.**

Terpakai di:

- **Pesawat dan satelit** — jadwal siklik masih dipakai karena mudah dibuktikan
- **Mobil** — satu prosesor banyak inti menggantikan puluhan pengendali kecil
- **Sistem keselamatan** — tiga komputer yang saling memeriksa`,
  feynman: {
    inti: `**Jadwal siklik** seperti jadwal pelajaran di dinding. Tidak ada yang memutuskan saat itu juga, karena semuanya sudah ditulis. Membosankan, dan justru itu bagusnya. Kelemahannya: satu pelajaran baru berarti menyusun ulang semuanya.

**Banyak inti**: menambah kasir tidak selalu mempercepat. Kalau semua pelanggan kecil diutamakan dan menempati semua kasir bersamaan, satu pelanggan besar datang terlambat walaupun kasirnya hampir menganggur sepanjang hari.

**Redundansi**: bertanya jam ke satu orang, kamu percaya saja. Ke dua orang yang jawabannya beda, kamu bingung. Ke **tiga** orang, kamu ikut dua yang sama.`,
    istilah: [
      {
        awam: 'jadwal pelajaran di dinding',
        teknis: 'cyclic executive'
      },
      {
        awam: 'satu jam pelajaran',
        teknis: 'minor cycle (frame)'
      },
      {
        awam: 'jadwal berulang setelah seminggu',
        teknis: 'major cycle (hyperperiod)'
      },
      {
        awam: 'setiap orang punya kasir tetap',
        teknis: 'penjadwalan partisi'
      },
      {
        awam: 'boleh pindah kasir',
        teknis: 'penjadwalan global'
      },
      {
        awam: 'tanya tiga orang',
        teknis: 'triple modular redundancy (TMR)'
      }
    ],
    uji: [
      'Apa panjang major cycle untuk periode 20, 25, dan 50?',
      'Kenapa sistem dengan utilisasi rendah bisa gagal di banyak inti?',
      'Kesalahan apa yang tidak tertolong oleh tiga komputer identik?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menyusun jadwal siklik, membagi tugas ke beberapa inti, dan menghitung untung redundansi.',
    alat: [
      'Python 3',
      'Kertas'
    ],
    langkah: [
      {
        judul: 'Hitung major cycle',
        isi: 'Kelipatan persekutuan terkecil dari semua periode.'
      },
      {
        judul: 'Pilih panjang frame',
        isi: 'Cukup untuk tugas terpanjang, membagi habis major cycle, dan tiap tugas sempat selesai sebelum tenggat.'
      },
      {
        judul: 'Isi framenya',
        isi: 'Tugas dengan tenggat terdekat lebih dulu.'
      },
      {
        judul: 'Bagi ke inti',
        isi: 'Urutkan dari utilisasi terbesar, taruh di inti pertama yang muat.'
      },
      {
        judul: 'Uji tiap inti sendiri',
        isi: 'Pakai analisis waktu respons biasa.'
      },
      {
        judul: 'Hitung TMR',
        isi: 'Peluang paling sedikit dua dari tiga masih hidup.'
      }
    ],
    cek: [
      'Tidak ada frame yang melebihi panjangnya',
      'Setiap inti lulus uji jadwalnya',
      'Kamu bisa menyebut kapan TMR lebih buruk daripada satu komputer'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Syarat panjang frame f**

- f ≥ waktu eksekusi terpanjang
- f membagi habis major cycle H
- 2f − gcd(f, T) ≤ D untuk setiap tugas

| | Siklik | Berprioritas |
|---|---|---|
| Keputusan | saat merancang | saat berjalan |
| Kunci dan semaphore | tidak perlu | perlu |
| Menambah tugas | susun ulang | cukup uji lagi |
| Tugas panjang | harus dipotong | didahului otomatis |

**Banyak inti**

- **Partisi**: tiap tugas punya inti tetap. Sederhana, tetapi membaginya adalah masalah *bin packing* yang NP-hard.
- **Global**: satu antrean untuk semua inti. Merata, tetapi ada ongkos pindah dan **efek Dhall**.
- **Kluster**: di antaranya.

**Efek Dhall**: di penjadwalan global dengan prioritas menurut periode, satu tugas berat bisa gagal walaupun utilisasi per inti mendekati nol.

Di banyak inti, WCET juga sulit karena inti lain berebut cache dan bus memori.

**Toleransi kesalahan**

- **TMR**: tiga salinan dan satu pemilih suara. R = 3R² − 2R³.
- **N-version programming**: tiga **tim berbeda** menulis program yang sama
- **Recovery block**: jalankan, periksa, kalau gagal pakai cadangan
- **Degradasi anggun**: fungsi berkurang, tetapi tetap aman

**Bahasa**: **Ada** punya tugas, waktu, dan prioritas di dalam bahasanya. Profil **Ravenscar** membatasinya supaya bisa dianalisis. **C** paling umum, ditambah aturan MISRA. **Rust** mencegah banyak kesalahan memori saat kompilasi.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def tmr(r): return 3 * r ** 2 - 2 * r ** 3

for r in (0.99, 0.9, 0.5, 0.4):
    print("satu komputer %.2f -> tiga komputer %.4f" % (r, tmr(r)), "" if tmr(r) > r else "(tidak menolong)")`,
      penjelasan: `Kalau setiap komputer lebih sering benar daripada salah, tiga lebih baik. Di bawah 0,5, suara terbanyak justru menguatkan kesalahan.

Keandalan turun seiring waktu. Karena itu TMR sangat baik untuk tugas **pendek**, tetapi untuk misi yang sangat lama tanpa perbaikan ia bisa kalah dari satu komputer.

Rumusnya menganggap pemilih suaranya tidak pernah rusak. Di sistem sungguhan, pemilihnya juga digandakan.`
    }
  ],
  kode: {
    python: String.raw`from math import gcd, lcm, ceil

# ---------- 1. Jadwal siklik ----------
TUGAS = {"kemudi": (25, 6), "sensor": (25, 5), "layar": (50, 9), "catat": (100, 12)}      # periode, waktu
H = lcm(*(t for t, _ in TUGAS.values()))
frame = [f for f in range(max(c for _, c in TUGAS.values()), H + 1) if H % f == 0 and all(2 * f - gcd(f, t) <= t for t, _ in TUGAS.values())]
f = frame[-1]
print("== Jadwal siklik ==\nmajor cycle", H, "| panjang frame yang sah:", frame, "| dipakai", f)
isi = [[] for _ in range(H // f)]; sisa = [f] * (H // f)
kerja = sorted((r + t, r, n, c) for n, (t, c) in TUGAS.items() for r in range(0, H, t))
for tenggat, rilis, n, c in kerja:
    for i in range(H // f):
        if i * f >= rilis and (i + 1) * f <= tenggat and sisa[i] >= c:
            isi[i].append(n); sisa[i] -= c; break
    else: print("tidak muat:", n)
for i, x in enumerate(isi): print("%3d-%3d" % (i * f, (i + 1) * f), " + ".join(x), "| longgar", sisa[i])

# ---------- 2. Efek Dhall ----------
def simulasi(tugas, inti, sampai):
    """Prioritas menurut periode, satu antrean untuk semua inti. Tugas: (periode, waktu)."""
    sisa, telat = {}, set()
    for t in range(sampai):
        for i, (T, C) in enumerate(tugas):
            if t % T == 0:
                if sisa.get(i, 0) > 0: telat.add(i)
                sisa[i] = C
        for i in sorted((i for i in sisa if sisa[i] > 0), key=lambda i: tugas[i][0])[:inti]: sisa[i] -= 1
    return telat
m = 4
T = [(100, 2)] * m + [(101, 100)]                                       # empat kecil, satu besar
u = [c / t for t, c in T]
print("\n== Empat inti, utilisasi total %.2f dari 4 ==" % sum(u))
print("global : tugas yang telat", simulasi(T, m, 1000) or "tidak ada")
inti = [[] for _ in range(m)]
def lulus(g):                                                            # analisis waktu respons
    g = sorted(g)
    for i, (t, c) in enumerate(g):
        r = c
        while (b := c + sum(ceil(r / tj) * cj for tj, cj in g[:i])) != r:
            r = b
            if r > t: return False
        if r > t: return False
    return True
for x in sorted(T, key=lambda x: -x[1] / x[0]):
    next(g for g in inti if lulus(g + [x])).append(x)
print("partisi:", inti, "| semua lulus:", all(map(lulus, inti)))

# ---------- 3. TMR menurut lama misi ----------
import math
print("\n== Peluang selamat, tiap komputer rata-rata rusak setelah 1000 jam ==")
for jam in (10, 100, 693, 2000):
    r = math.exp(-jam / 1000)
    print("%5d jam: satu %.4f | tiga %.4f" % (jam, r, 3 * r ** 2 - 2 * r ** 3))`
  },
  output: `== Jadwal siklik ==
major cycle 100 | panjang frame yang sah: [25] | dipakai 25
  0- 25 kemudi + sensor + layar | longgar 5
 25- 50 kemudi + sensor + catat | longgar 2
 50- 75 kemudi + sensor + layar | longgar 5
 75-100 kemudi + sensor | longgar 14

== Empat inti, utilisasi total 1.07 dari 4 ==
global : tugas yang telat {4}
partisi: [[(101, 100)], [(100, 2), (100, 2), (100, 2), (100, 2)], [], []] | semua lulus: True

== Peluang selamat, tiap komputer rata-rata rusak setelah 1000 jam ==
   10 jam: satu 0.9900 | tiga 0.9997
  100 jam: satu 0.9048 | tiga 0.9746
  693 jam: satu 0.5001 | tiga 0.5001
 2000 jam: satu 0.1353 | tiga 0.0500`,
  proyek: [
    {
      nama: 'Tiga peladen yang meniru kesalahan yang sama (percobaan untuk catatan ini)',
      isi: `Halaman Sistem Tersebar mengajariku kenapa replika sebaiknya berjumlah ganjil. TMR punya alasan yang sama: supaya selalu ada suara terbanyak.

Bedanya, di sini aku menyadari batasnya. Kalau tiga komputer menjalankan **program yang sama**, bug yang sama akan membuat ketiganya salah dengan kompak, dan pemilih suaranya akan percaya. Redundansi melindungi dari kerusakan, bukan dari kekeliruan perancang.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memindahkan sistem satu inti ke banyak inti lalu menganggap pasti lebih aman.',
      kenapa: 'Dua tugas yang dulu tidak mungkin berjalan bersamaan kini bisa.',
      benar: 'Uji ulang data bersama dan jadwalnya per inti.'
    },
    {
      salah: 'Memilih frame sembarangan pada jadwal siklik.',
      kenapa: 'Tugas bisa melewati tenggat hanya karena datang tepat setelah framenya mulai.',
      benar: 'Periksa ketiga syaratnya.'
    },
    {
      salah: 'Menganggap TMR selalu lebih andal.',
      kenapa: 'Untuk misi yang panjang tanpa perbaikan, dua dari tiga lebih cepat rusak.',
      benar: 'Hitung menurut lama misi, dan ganti yang rusak.'
    }
  ],
  analogi: `Dapur katering.

**Siklik**: daftar menempel di dinding, "07.00 nasi, 07.25 sayur". Semua orang tahu. Kalau ada pesanan mendadak, daftarnya berantakan. **Banyak inti**: empat kompor. Kalau semua kompor dipakai merebus telur sebentar tepat pukul tujuh, rendang yang butuh seharian penuh sudah terlambat memulai. Beri rendang **satu kompor khusus**. **TMR**: tiga orang mencicipi garamnya.`,
  latihan: [
    'Cari semua panjang frame yang sah untuk tugas (4,1), (5,2), dan (20,5), masing-masing (periode, waktu).',
    'Tambahkan tugas (50, 10) ke jadwal di atas. Masih muat?',
    'Hitung keandalan TMR kalau pemilih suaranya sendiri 0,999.',
    'Rancang degradasi anggun untuk mobil yang kehilangan sensor parkirnya.'
  ],
  kunci: [
    {
      petunjuk: 'Periksa ketiga syarat satu per satu. Kalau tidak ada yang lolos, tugas mana yang memaksa framenya terlalu panjang?',
      bahasa: 'python',
      kode: `from math import gcd, lcm
def frame(T, potong=None):
    H = lcm(*(p for p, _ in T)); C = potong or max(c for _, c in T); return H, [(f, "sah" if f >= C and all(2 * f - gcd(f, p) <= p for p, _ in T) else "terlalu pendek" if f < C else "gagal: " + ", ".join(f"2x{f}-{gcd(f, p)}={2 * f - gcd(f, p)}>{p}" for p, _ in T if 2 * f - gcd(f, p) > p)) for f in range(1, H + 1) if H % f == 0]
T = [(4, 1), (5, 2), (20, 5)]; H, F = frame(T); print("major cycle", H, "| utilisasi", sum(c / p for p, c in T)); [print("  frame", f, s) for f, s in F]
print("tugas 5 dipotong menjadi 2 + 2 + 1:", [f for f, s in frame(T, 2)[1] if s == "sah"])`,
      keluaran: `major cycle 20 | utilisasi 0.9
  frame 1 terlalu pendek
  frame 2 terlalu pendek
  frame 4 terlalu pendek
  frame 5 gagal: 2x5-1=9>4
  frame 10 gagal: 2x10-2=18>4, 2x10-5=15>5
  frame 20 gagal: 2x20-4=36>4, 2x20-5=35>5
tugas 5 dipotong menjadi 2 + 2 + 1: [2]`,
      catatan: `**Jawabannya: tidak ada.** Tugas (20, 5) memaksa framenya sedikitnya 5, sedangkan tugas (4, 1) memaksa framenya paling panjang 4.

**Itu hasil yang sah, dan sangat biasa.** Jalan keluarnya adalah memotong tugas yang panjang. Setelah dipotong menjadi paling lama 2, frame 2 menjadi sah.

**Sah belum berarti muat.** Setelah memilih framenya, setiap potongan masih harus ditempatkan. Di sini utilisasinya 90%, dan setiap tugas (5, 2) menghabiskan satu frame penuh, jadi susunannya sangat sempit. Dalam praktik, tugas (20, 5) dipotong lebih halus lagi menjadi lima potongan 1.

**Harga memotong:** programmu harus menyimpan keadaannya di antara potongan. Itulah alasan orang akhirnya pindah ke penjadwal berprioritas.`
    },
    {
      petunjuk: 'Lihat kolom "longgar". Tugas baru muncul dua kali, sekali di setiap 50. Bisakah susunannya digeser?',
      bahasa: 'python',
      kode: `from itertools import product
f, H = 25, 100
def susun(TUGAS):
    kerja = [(n, c, r, r + t) for n, (t, c) in TUGAS.items() for r in range(0, H, t)]; pilih = [[i for i in range(4) if i * f >= r and (i + 1) * f <= d] for _, _, r, d in kerja]
    for P in product(*pilih):
        isi = [0] * 4
        for (n, c, *_), i in zip(kerja, P): isi[i] += c
        if max(isi) <= f: return [" + ".join(k[0] for k, i in zip(kerja, P) if i == j) + f" ({isi[j]})" for j in range(4)]
A = {"kemudi": (25, 6), "sensor": (25, 5), "layar": (50, 9), "catat": (100, 12)}; B = {**A, "baru": (50, 10)}
print("terpakai", sum(c * H / t for t, c in B.values()), "dari 100 | muat:", susun(B) or "tidak, semua kemungkinan sudah dicoba")
C = {k: v for k, v in B.items() if k != "catat"} | {"catat-1": (100, 5), "catat-2": (100, 4), "catat-3": (100, 3)}; print("catat dipotong 5 + 4 + 3:"); [print("  ", x) for x in susun(C)]`,
      keluaran: `terpakai 94.0 dari 100 | muat: tidak, semua kemungkinan sudah dicoba
catat dipotong 5 + 4 + 3:
   kemudi + sensor + layar + catat-1 (25)
   kemudi + sensor + baru + catat-2 (25)
   kemudi + sensor + layar + catat-3 (23)
   kemudi + sensor + baru (21)`,
      catatan: `**Tidak muat, padahal hanya 94% terpakai.** Setelah kemudi dan sensor, setiap frame punya sisa 14. Lima pekerjaan (9, 9, 10, 10, 12) harus masuk ke empat kotak berisi 14, dan tidak ada dua yang muat bersama.

**Kosongnya ada, tetapi terpecah-pecah.** Ini masalah yang sama dengan fragmentasi memori.

**Setelah "catat" dipotong tiga, semuanya masuk.** Ia dipilih karena paling longgar: hanya perlu selesai sekali dalam 100.

**Penjadwal berprioritas** tidak punya masalah ini, karena tugas bisa disela di mana saja.`
    },
    {
      petunjuk: 'Sistemnya bekerja kalau pemilih suaranya bekerja **dan** sedikitnya dua dari tiga komputernya bekerja.',
      jawab: 'R = 0,999 × (3r² − 2r³)',
      bahasa: 'python',
      kode: `tmr = lambda r, v=1.0: v * (3 * r ** 2 - 2 * r ** 3)
print("satu komputer   tiga, pemilih sempurna   tiga, pemilih 0,999")
for r in (.90, .95, .99, .9995, .9999): print(f"{r:>13} {tmr(r):>24.6f} {tmr(r, .999):>21.6f}", "" if tmr(r, .999) > r else "  <- lebih buruk daripada satu komputer")
print("tiga pemilih, masing-masing 0,999, untuk r = 0,9995:", round(tmr(.999) * tmr(.9995), 6))`,
      keluaran: `satu komputer   tiga, pemilih sempurna   tiga, pemilih 0,999
          0.9                 0.972000              0.971028 
         0.95                 0.992750              0.991757 
         0.99                 0.999702              0.998702 
       0.9995                 0.999999              0.998999   <- lebih buruk daripada satu komputer
       0.9999                 1.000000              0.999000   <- lebih buruk daripada satu komputer
tiga pemilih, masing-masing 0,999, untuk r = 0,9995: 0.999996`,
      catatan: `**Pemilih suara menjadi mata rantai terlemah.** Keandalan keseluruhan tidak pernah bisa melewati 0,999.

**Kalau komputernya sudah sangat andal, menambah dua lagi malah merugikan,** karena kamu menambahkan satu alat yang lebih rapuh di ujungnya.

**Karena itu dua hal dilakukan bersamaan:** pemilihnya dibuat sangat sederhana (sedikit bagian, sedikit yang bisa rusak), dan di sistem yang kritis pemilihnya juga ada tiga.

**Semua hitungan ini menganggap kerusakannya tidak saling terkait.** Kesalahan program yang sama di ketiganya tidak akan pernah tertangkap.`
    },
    {
      petunjuk: 'Tulis tingkatannya dari "semua berfungsi" sampai "hanya yang penting". Di setiap tingkat, pengemudi harus **tahu** apa yang hilang.',
      jawab: `| Tingkat | Yang rusak | Yang masih berjalan | Yang diberitahukan |
|---|---|---|---|
| 0 | tidak ada | bunyi, gambar jarak, rem otomatis saat parkir | – |
| 1 | satu dari empat sensor | bunyi dari tiga sisi; sisi yang mati diberi warna abu-abu | "Sensor belakang kiri mati", sekali, di layar |
| 2 | dua sensor atau lebih | kamera mundur saja, tanpa garis jarak | bunyi khas saat gigi mundur, bukan diam |
| 3 | seluruh sistem parkir | mobil biasa | lampu tanda menyala terus |

**Tiga aturan di balik tabel itu:**

- **Jangan diam.** Tidak ada bunyi biasanya berarti "aman". Kalau sensornya mati lalu tidak ada bunyi, pengemudi percaya di belakangnya kosong. Itu lebih berbahaya daripada tidak pernah punya sensor
- **Rem otomatis dimatikan lebih dulu,** karena rem yang mengerem sendiri berdasarkan data yang salah bisa menyebabkan tabrakan
- **Yang penting tidak ikut turun.** Rem biasa, kemudi, dan lampu tidak bergantung pada apa pun di tabel ini

**Uji dengan sengaja mencabut kabelnya.** Degradasi yang hanya ada di dokumen biasanya tidak bekerja.`
    }
  ]
});
