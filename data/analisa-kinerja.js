/* ============================================================
   analisa-kinerja.js — materi Analisa Kinerja Sistem
   (IF21B05, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim dan dari rujukan:

     - Raj Jain, The Art of Computer Systems Performance
       Analysis
     - Denning & Buzen (1978), hukum operasional
     - Neil Gunther, Universal Scalability Law
     - Brendan Gregg, Systems Performance (metode USE)
     - Dean & Barroso (2013), "The Tail at Scale"
     - Gil Tene, istilah coordinated omission

   Bagian "Dari Proyekku" memakai data mentah uji beban JMeter
   proyek UKPL (tiga skenario, 81.049 permintaan) dan catatan
   pemantauan sumber dayanya. Berkas mentahnya dihitung ulang
   untuk catatan ini. Angka yang berasal dari laporan dan angka
   hasil hitung ulang dibedakan di teksnya.

   Contoh kode memakai Python murni. Data di topik metrik,
   pengukuran, dan profiler adalah data tiruan; angka di topik
   hukum operasional berasal dari uji beban sungguhan. Isi
   `output` disalin dari hasil eksekusinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Gustafson, Keandalan, M/G/1 & Jaringan Antrean
   ============================================================ */

TOPICS.push({
  id: 'kinerja-metrik',
  judul: 'Metrik Kinerja, Persentil & Ekor Distribusi',
  kategori: 'kinerja',
  tag: ['latency', 'throughput', 'persentil', 'p95', 'p99', 'median', 'tail latency', 'histogram'],
  ringkas: 'Sebelum mempercepat sistem, tentukan dulu apa yang diukur; rata-rata sering menggambarkan pengguna yang tidak pernah ada, sedangkan persentil dan histogram memperlihatkan siapa yang sebenarnya menunggu.',

  fungsi: `**Mengubah kesan "sistemnya lambat" menjadi angka yang tepat, bisa dibandingkan, dan tidak menipu.**

Terpakai di:

- **Target layanan** — "95% permintaan selesai di bawah 500 ms"
- **Laporan uji beban** — membandingkan versi sebelum dan sesudah perbaikan
- **Pemantauan produksi** — alarm saat ekor distribusi memburuk
- **Pemilihan sistem** — membandingkan dua server atau dua basis data dengan adil

Metrik yang salah membuat tim memperbaiki hal yang salah.`,

  feynman: {
    inti: `Sepuluh orang makan di warung. Sembilan orang dilayani dalam **1 menit**, satu orang menunggu **91 menit**. Rata-ratanya 10 menit. Padahal **tidak ada satu orang pun** yang menunggu sekitar 10 menit.

Karena itu kita memakai **persentil**. Urutkan semua orang dari yang tercepat sampai yang terlama. Orang di tengah barisan adalah **median**, yaitu pengalaman orang biasa. Orang di posisi ke-99 dari 100 adalah **p99**, yaitu pengalaman orang yang sial.

Bagian paling belakang barisan disebut **ekor**. Ekor penting karena orang yang sering datang akan berkali-kali kebagian posisi itu. Kalau satu halaman web memanggil 100 layanan, hampir pasti salah satunya kena ekor.`,
    istilah: [
      { awam: 'lama menunggu dari minta sampai dijawab', teknis: 'waktu respons / latency' },
      { awam: 'berapa yang dilayani per detik', teknis: 'throughput' },
      { awam: 'orang di tengah barisan', teknis: 'median (p50)' },
      { awam: 'orang ke-99 dari 100', teknis: 'persentil 99 (p99)' },
      { awam: 'bagian belakang barisan', teknis: 'tail latency' }
    ],
    uji: [
      'Bagaimana rata-rata bisa menunjukkan waktu yang tidak dialami siapa pun?',
      'Kenapa p95 bisa terlihat baik padahal 4,5% pengguna menunggu 15 detik lebih?',
      'Kenapa ekor makin terasa kalau satu halaman memanggil banyak layanan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa meringkas hasil pengukuran dengan persentil dan histogram, serta mengenali kapan rata-rata menyesatkan.',
    alat: ['Data waktu respons mentah (CSV atau JTL)', 'Python atau spreadsheet'],
    langkah: [
      { judul: 'Simpan data mentah',
        isi: `Simpan waktu setiap permintaan, bukan hanya ringkasannya. Persentil tidak bisa dihitung ulang dari rata-rata.` },
      { judul: 'Hitung median, p95, p99, dan maksimum',
        isi: `Urutkan datanya, lalu ambil nilai di posisi yang sesuai. Bandingkan median dengan rata-rata. Selisih yang besar berarti distribusinya miring atau terbelah.` },
      { judul: 'Gambar histogram',
        isi: `Lihat bentuknya. Satu punuk berarti satu perilaku. Dua punuk berarti ada dua kelompok permintaan yang nasibnya berbeda, dan keduanya perlu dijelaskan terpisah.` },
      { judul: 'Baca bersama throughput dan galat',
        isi: `Waktu respons yang rendah tidak berarti apa-apa kalau separuh permintaan gagal. Selalu laporkan ketiganya bersama beban yang dipakai.` },
      { judul: 'Tulis target sebagai persentil',
        isi: `Contoh: "p95 di bawah 500 ms dan p99 di bawah 2 detik pada 100 permintaan per detik".` }
    ],
    cek: [
      'Data mentah tersimpan',
      'Laporan memuat median, p95, dan p99, bukan rata-rata saja',
      'Ada histogram atau tabel sebaran',
      'Beban dan tingkat galat ditulis di samping waktu respons'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — angka yang mewakili siapa?',

  konsep: `
**Empat metrik dasar**

| Metrik | Pertanyaan | Satuan |
|---|---|---|
| Waktu respons | berapa lama satu permintaan? | ms |
| Throughput | berapa banyak yang selesai? | permintaan per detik |
| Utilisasi | seberapa sibuk sumber dayanya? | persen |
| Galat | berapa yang gagal? | persen |

Waktu respons = waktu menunggu + waktu dilayani. Pada beban rendah hampir tidak ada antrean, sehingga keduanya hampir sama. Pada beban tinggi, waktu menunggu mendominasi.

**Kenapa rata-rata menyesatkan**

Waktu respons tidak pernah negatif tetapi bisa sangat besar, sehingga distribusinya hampir selalu miring ke kanan. Beberapa nilai besar menarik rata-rata jauh dari pengalaman kebanyakan orang.

**Persentil juga punya titik buta**

Kalau 4,5% permintaan sangat lambat, p95 jatuh **tepat sebelum** kelompok lambat itu dan terlihat baik. Karena itu satu persentil saja tidak cukup. Baca beberapa persentil sekaligus dan lihat histogramnya.

**Persentil tidak boleh dirata-ratakan**

Rata-rata dari p99 lima server bukan p99 gabungannya. Gabungkan dulu data mentah atau histogramnya, baru hitung persentilnya.

**Ekor yang membesar (tail at scale)**

Jika satu halaman menunggu n panggilan paralel, peluang minimal satu panggilan lebih lambat dari p99 adalah 1 - 0,99^n. Untuk 100 panggilan nilainya 63,4%. Yang jarang di satu layanan menjadi biasa di tingkat halaman.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Persentil dengan metode nearest-rank
def persentil(data, p):
    urut = sorted(data)
    posisi = ceil(len(urut) * p / 100)   # dihitung dari 1
    return urut[posisi - 1]

# Peluang halaman terkena ekor p99
peluang = 1 - 0.99 ** jumlah_panggilan`,
      penjelasan: `
Data di contoh kode adalah tiruan yang bentuknya meniru uji stres sungguhan: 95,5% permintaan cepat dan 4,5% tertahan 15 sampai 18,5 detik.

**Bagian 1**: kelompok lambat hampir tidak mengubah median (55 menjadi 56 ms), tetapi menaikkan rata-rata dari 60 menjadi 811 ms. P95 hanya 167 ms dan terlihat sehat, sedangkan p99 melonjak ke 17.673 ms.

**Bagian 2**: dari 10.000 permintaan, **tidak ada satu pun** yang waktunya mendekati rata-rata 811 ms.

**Bagian 3**: histogram memperlihatkan dua punuk dengan ruang kosong lebar di antaranya.

**Bagian 4**: halaman yang memanggil 30 layanan punya peluang 26% terkena ekor p99, dan 63,4% untuk 100 panggilan.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Metrik kinerja: rata-rata vs median vs persentil
# Data tiruan meniru bentuk uji stres: sebagian
# besar cepat, sebagian kecil tertahan belasan detik.
# ============================================
import random
import statistics

random.seed(7)


def persentil(data, p):
    """Metode nearest-rank: nilai ke-ceil(n*p/100) setelah diurutkan."""
    urut = sorted(data)
    k = max(1, -(-len(urut) * p // 100))   # pembulatan ke atas
    return urut[int(k) - 1]


def ringkas(nama, data):
    print(f"  {nama:<19} rata {statistics.mean(data):4.0f}"
          f" median {persentil(data, 50):3.0f}"
          f" p95 {persentil(data, 95):4.0f}"
          f" p99 {persentil(data, 99):5.0f}")


# 10.000 permintaan (ms): 95,5% lognormal sekitar 55 ms,
# 4,5% tertahan 15-18,5 detik
cepat = [random.lognormvariate(4.0, 0.45) for _ in range(9550)]
lambat = [random.uniform(15000, 18500) for _ in range(450)]
semua = cepat + lambat
random.shuffle(semua)

print("1) Satu angka tidak cukup (satuan ms)")
ringkas("hanya yang cepat", cepat)
ringkas("semua (4,5% lambat)", semua)

print("\n2) Siapa yang 'diwakili' oleh rata-rata?")
rata = statistics.mean(semua)
dekat = sum(1 for x in semua if 0.5 * rata <= x <= 1.5 * rata)
print(f"  rata-rata {rata:.0f} ms; permintaan yang waktunya")
print(f"  dalam +-50% dari rata-rata: {dekat} dari {len(semua)}")

print("\n3) Histogram: dua punuk")
batas = [0, 100, 200, 500, 1000, 5000, 10000, 15000, 20000]
for a, b in zip(batas, batas[1:]):
    n = sum(1 for x in semua if a <= x < b)
    print(f"  {a:>6}-{b:<6} ms {n:5} {'#' * (n // 200)}")

print("\n4) Ekor makin terasa saat satu halaman butuh banyak panggilan")
print("  peluang minimal satu panggilan > p99, jika halaman memanggil:")
for n in (1, 5, 10, 30, 100):
    print(f"  {n:3} panggilan -> {1 - 0.99 ** n:6.1%}")

print("\n5) Throughput dan galat ikut dibaca")
durasi = 85.0                       # detik
print(f"  {len(semua)} permintaan / {durasi:.0f} s = "
      f"{len(semua) / durasi:.1f} permintaan per detik")
print("  galat 0% tidak berarti baik bila 4,5% menunggu > 15 s")`
  },

  output: `1) Satu angka tidak cukup (satuan ms)
  hanya yang cepat    rata   60 median  55 p95  114 p99   150
  semua (4,5% lambat) rata  811 median  56 p95  167 p99 17673

2) Siapa yang 'diwakili' oleh rata-rata?
  rata-rata 811 ms; permintaan yang waktunya
  dalam +-50% dari rata-rata: 0 dari 10000

3) Histogram: dua punuk
       0-100    ms  8717 ###########################################
     100-200    ms   816 ####
     200-500    ms    17
     500-1000   ms     0
    1000-5000   ms     0
    5000-10000  ms     0
   10000-15000  ms     0
   15000-20000  ms   450 ##

4) Ekor makin terasa saat satu halaman butuh banyak panggilan
  peluang minimal satu panggilan > p99, jika halaman memanggil:
    1 panggilan ->   1.0%
    5 panggilan ->   4.9%
   10 panggilan ->   9.6%
   30 panggilan ->  26.0%
  100 panggilan ->  63.4%

5) Throughput dan galat ikut dibaca
  10000 permintaan / 85 s = 117.6 permintaan per detik
  galat 0% tidak berarti baik bila 4,5% menunggu > 15 s`,

  proyek: [
    {
      nama: 'GTAVerse: uji stres 350 pengguna (proyek UKPL kelompok)',
      isi: `Laporan uji stres mencatat rata-rata 834 ms dan p95 1.108 ms pada fase beban penuh, jadi lulus ambang 2 dan 3 detik. Median-nya hanya 57 ms, sedangkan p99 mencapai 17.279 ms.

Menghitung ulang ke-41.494 permintaan di berkas mentahnya memperlihatkan apa yang terjadi:

| Kelompok | Jumlah | Rata-rata | Bagian dari total waktu tunggu |
|---|---|---|---|
| sampai 5 detik | 39.732 (95,8%) | 82 ms | 10,1% |
| lebih dari 5 detik | 1.762 (4,2%) | 16.291 ms | **89,9%** |

Jadi rata-rata ratusan milidetik itu hampir seluruhnya berasal dari 4,2% permintaan. P95 lolos karena batasnya jatuh persis sebelum kelompok lambat. Kalau ambangnya ditulis sebagai **p99 di bawah 5 detik**, uji yang sama akan **gagal**, dan itu lebih sesuai dengan pengalaman 1 dari 24 permintaan yang menunggu belasan detik.

Pelajarannya untuk proyek berikutnya: tetapkan ambang di p99 juga, dan sertakan histogram di laporan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Melaporkan rata-rata saja.',
      kenapa: 'Beberapa permintaan sangat lambat menarik rata-rata ke angka yang tidak dialami siapa pun.',
      benar: 'Laporkan median, p95, p99, dan maksimum, disertai histogram.'
    },
    {
      salah: 'Merata-ratakan p99 dari beberapa server.',
      kenapa: 'Persentil bukan besaran yang bisa dijumlahkan, sehingga hasilnya tidak punya arti.',
      benar: 'Gabungkan data mentah atau histogram, lalu hitung persentilnya.'
    },
    {
      salah: 'Merasa aman karena p95 bagus.',
      kenapa: 'Masalah yang menimpa kurang dari 5% permintaan tidak terlihat di p95.',
      benar: 'Periksa p99 dan jumlah permintaan di atas batas yang tidak bisa diterima.'
    },
    {
      salah: 'Menghitung waktu respons tanpa menyebut bebannya.',
      kenapa: 'Sistem yang sama bisa 47 ms pada 50 pengguna dan ratusan milidetik pada 350 pengguna.',
      benar: 'Tulis selalu beban, throughput, dan tingkat galat bersama waktu respons.'
    }
  ],

  analogi: `Bayangkan **antrean puskesmas**.

Kepala puskesmas melapor, "rata-rata tunggu 20 menit". Kedengarannya wajar. Padahal kebanyakan pasien selesai dalam 5 menit, sementara beberapa pasien menunggu 5 jam karena kartunya terselip.

Laporan yang jujur berbunyi: "separuh pasien selesai dalam 5 menit (median), 95 dari 100 selesai dalam 15 menit (p95), dan 1 dari 100 menunggu lebih dari 5 jam (p99)". Dari kalimat itu kamu langsung tahu apa yang harus diperbaiki, yaitu **kartu yang terselip**, bukan kecepatan dokternya.`,

  latihan: [
    'Hitung median, p90, dan rata-rata dari: 10, 12, 11, 13, 12, 14, 11, 12, 13, 900.',
    'Sebuah halaman memanggil 20 layanan secara paralel. Berapa peluang minimal satu panggilan melewati p99?',
    'Ubah porsi permintaan lambat di contoh kode dari 4,5% menjadi 5,5%. Apa yang terjadi pada p95, dan kenapa?',
    'Tulis target layanan untuk halaman login yang mencakup persentil, beban, dan tingkat galat.'
  ]
});

TOPICS.push({
  id: 'kinerja-pengukuran',
  judul: 'Metodologi Pengukuran & Benchmark',
  kategori: 'kinerja',
  tag: ['benchmark', 'warm-up', 'selang kepercayaan', 'pengulangan', 'model tertutup', 'model terbuka', 'coordinated omission'],
  ringkas: 'Angka kinerja hanya berguna kalau cara mengukurnya benar: buang fase pemanasan, ulangi beberapa kali, laporkan ketidakpastiannya, dan pastikan alat ujinya tidak menyembunyikan saat sistem macet.',

  fungsi: `**Menghasilkan angka kinerja yang bisa dipercaya dan diulang oleh orang lain.**

Terpakai di:

- **Membandingkan dua versi** — apakah optimasi ini benar-benar membantu, atau hanya kebetulan?
- **Uji beban** — memilih model beban yang sesuai dengan pengguna sungguhan
- **Penelitian** — bab hasil skripsi yang membandingkan algoritma atau arsitektur
- **Keputusan pembelian** — membaca benchmark vendor dengan kritis

Kesalahan pengukuran tidak menimbulkan pesan galat. Hasilnya tetap berupa angka yang rapi, hanya saja salah.`,

  feynman: {
    inti: `Kamu ingin tahu seberapa cepat temanmu berlari.

**Jangan hitung saat ia baru bangun tidur.** Putaran pertama selalu lambat. Sistem komputer juga begitu, karena cache-nya masih kosong. Buang bagian **pemanasan**.

**Jangan percaya satu kali lari.** Bisa saja anginnya sedang membantu. Ulangi beberapa kali, lalu katakan "sekitar 12 detik, kurang lebih setengah detik". Bagian "kurang lebih" itu **selang kepercayaan**.

**Jangan berhenti mencatat saat ia jatuh.** Ini jebakan paling licik. Banyak alat uji menunggu jawaban sebelum mengirim permintaan berikutnya. Saat server macet 2 detik, alatnya ikut diam dan hanya mencatat **satu** kejadian lambat. Di dunia nyata, puluhan pengguna lain tetap berdatangan selama 2 detik itu dan semuanya menunggu.`,
    istilah: [
      { awam: 'putaran awal yang dibuang', teknis: 'warm-up' },
      { awam: 'kurang lebih sekian', teknis: 'selang kepercayaan (confidence interval)' },
      { awam: 'pengguna baru datang setelah dilayani', teknis: 'model tertutup (closed model)' },
      { awam: 'pengguna datang terus apa pun yang terjadi', teknis: 'model terbuka (open model)' },
      { awam: 'alat uji ikut diam saat server macet', teknis: 'coordinated omission' }
    ],
    uji: [
      'Kenapa data dari menit pertama uji beban biasanya dibuang?',
      'Dua sistem berbeda 1,2 permintaan per detik dalam 3 kali percobaan. Kenapa itu belum cukup untuk menyimpulkan?',
      'Kenapa alat uji model tertutup melaporkan p99 yang terlalu bagus saat server macet?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang eksperimen kinerja yang adil dan melaporkannya dengan ketidakpastian yang jujur.',
    alat: ['Alat uji beban (JMeter, k6, wrk2)', 'Lingkungan uji terpisah dari produksi', 'Catatan konfigurasi'],
    langkah: [
      { judul: 'Tulis pertanyaannya dulu',
        isi: `Contoh: "apakah menaikkan jumlah proses PHP dari 50 ke 80 menurunkan p99 pada 350 pengguna?" Pertanyaan yang jelas menentukan metrik, beban, dan apa yang diubah.` },
      { judul: 'Kunci lingkungannya',
        isi: `Catat perangkat keras, versi perangkat lunak, konfigurasi, dan ukuran data. Ubah **satu hal** saja di antara dua pengukuran.` },
      { judul: 'Pilih model beban',
        isi: `Pakai model terbuka kalau pengguna datang tanpa saling menunggu, seperti pengunjung web umum. Pakai model tertutup kalau jumlah penggunanya tetap, seperti pegawai di satu kantor.` },
      { judul: 'Buang pemanasan dan penutupan',
        isi: `Hitung metrik hanya dari fase beban penuh. Fase naik dan fase turun punya jumlah pengguna yang berbeda.` },
      { judul: 'Ulangi dan laporkan selangnya',
        isi: `Jalankan minimal 5 kali, lebih baik 10. Laporkan rata-rata dan selang kepercayaan 95%. Kalau selang selisih kedua sistem masih mencakup nol, jangan mengklaim ada perbedaan.` }
    ],
    cek: [
      'Hanya satu faktor yang berubah antar pengukuran',
      'Fase pemanasan dikeluarkan dari perhitungan',
      'Setiap angka punya jumlah pengulangan dan selang kepercayaan',
      'Model beban (terbuka atau tertutup) disebutkan',
      'Orang lain bisa mengulang percobaannya dari catatanmu'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — supaya angkanya tidak berbohong',

  konsep: `
**Sumber ketidaktepatan**

| Sumber | Contoh | Penanganan |
|---|---|---|
| Pemanasan | cache kosong, koneksi baru, kompilasi JIT | buang fase awal |
| Variasi acak | proses latar, suhu CPU | ulangi dan hitung selang |
| Bias sistematis | alat uji di mesin yang sama | pisahkan mesin, atau sebutkan |
| Model beban keliru | tertutup dipakai untuk web publik | pilih model yang sesuai |

**Selang kepercayaan**

Untuk n pengulangan dengan rata-rata m dan simpangan baku s, selang 95%-nya adalah m ± t × s / √n. Nilai t diambil dari tabel t-Student dengan derajat bebas n - 1: 4,303 untuk 3 pengulangan dan 2,262 untuk 10 pengulangan. Menambah pengulangan mempersempit selang lewat dua jalan sekaligus, yaitu t mengecil dan √n membesar.

Dua selang yang tidak bertumpuk menunjukkan perbedaan yang meyakinkan. Kalau bertumpuk, jangan langsung menyimpulkan keduanya sama. Hitung selang untuk **selisihnya**.

**Model tertutup dan terbuka**

- **Tertutup** — N pengguna, masing-masing mengirim, menunggu jawaban, berpikir sejenak, lalu mengirim lagi. Saat server melambat, beban ikut turun dengan sendirinya.
- **Terbuka** — permintaan datang dengan laju tertentu, tidak peduli server sedang lambat. Antrean bisa terus memanjang.

**Coordinated omission**

Pada model tertutup, alat uji berhenti mengirim selama server macet. Permintaan yang *seharusnya* terkirim pada saat itu tidak pernah tercatat, sehingga persentil atas terlihat jauh lebih baik dari kenyataan. Cara menghindarinya: pakai laju kedatangan tetap, dan hitung waktu respons dari saat permintaan **seharusnya** dikirim.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Selang kepercayaan 95% untuk rata-rata
m = mean(data)
h = t_tabel[n - 1] * stdev(data) / sqrt(n)
print(m - h, m + h)

# Model terbuka: waktu dihitung dari jadwal kirim,
# bukan dari saat server mulai mengerjakan
for kirim in range(0, akhir, jarak):
    mulai = max(kirim, server_bebas)
    server_bebas = mulai + layan
    catat(server_bebas - kirim)`,
      penjelasan: `
**Bagian 1**: 150 permintaan pertama yang lambat menaikkan p99 dari 59,4 menjadi 261,5 ms. Tanpa membuang pemanasan, kamu akan mengejar masalah yang hanya ada di awal.

**Bagian 2**: dengan 3 kali jalan, selang sistem A [86,8; 105,4] dan B [85,7; 104,0] hampir seluruhnya bertumpuk. Dengan 10 kali jalan, selangnya menyempit menjadi [95,2; 98,0] dan [92,8; 95,6]. Keduanya masih bersentuhan sedikit, jadi langkah berikutnya adalah menghitung selang untuk selisihnya.

**Bagian 3**: server macet 2 detik di tengah uji. Model tertutup mencatat **satu** permintaan lambat dari 900 dan p99-nya tetap 10 ms. Model terbuka mencatat **101** permintaan di atas 1 detik, dengan p99 1.910 ms. Kejadiannya sama, tetapi laporannya bertolak belakang.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Metodologi pengukuran: pemanasan, pengulangan
# dengan selang kepercayaan, dan coordinated
# omission pada model tertutup vs terbuka.
# ============================================
import random
import statistics

random.seed(3)


def persentil(data, p):
    urut = sorted(data)
    return urut[max(1, -(-len(urut) * p // 100)) - 1]


# ---------- 1. pemanasan ----------
# 2.000 permintaan; 150 pertama lambat (cache kosong, koneksi baru)
waktu = [random.gauss(45, 6) + (400 * (0.97 ** i) if i < 150 else 0)
         for i in range(2000)]
print("1) Pemanasan (ms)")
print(f"  semua sampel         : rata {statistics.mean(waktu):5.1f}"
      f"  p99 {persentil(waktu, 99):5.1f}")
print(f"  buang 150 pertama    : rata {statistics.mean(waktu[150:]):5.1f}"
      f"  p99 {persentil(waktu[150:], 99):5.1f}")

# ---------- 2. pengulangan ----------
T_95 = {2: 4.303, 4: 2.776, 9: 2.262}       # t-Student dua sisi


def selang(data):
    n = len(data)
    m = statistics.mean(data)
    h = T_95[n - 1] * statistics.stdev(data) / n ** 0.5
    return m, h


print("\n2) Throughput sistem A vs B (permintaan/detik)")
a = [96.8, 92.1, 99.5]
b = [94.0, 98.9, 91.7]
for nama, d in (("A", a), ("B", b)):
    m, h = selang(d)
    print(f"  {nama}, 3 kali jalan : {m:5.1f} +- {h:4.1f}"
          f"  -> [{m - h:5.1f}, {m + h:5.1f}]")
print("  selang bertumpuk: belum bisa bilang A lebih cepat")
a10 = a + [97.2, 95.9, 98.1, 96.4, 97.7, 95.1, 96.9]
b10 = b + [93.5, 94.8, 92.6, 95.3, 93.9, 94.2, 92.9]
for nama, d in (("A", a10), ("B", b10)):
    m, h = selang(d)
    print(f"  {nama}, 10 kali jalan: {m:5.1f} +- {h:4.1f}"
          f"  -> [{m - h:5.1f}, {m + h:5.1f}]")

# ---------- 3. coordinated omission ----------
# Server melayani 10 ms per permintaan, tetapi macet 2 detik
# mulai t = 5.000 ms. Uji berjalan 20 detik, target 50/detik.
LAYAN, MACET_MULAI, MACET_LAMA, AKHIR = 10, 5000, 2000, 20000


def selesai_pada(mulai):
    if MACET_MULAI <= mulai < MACET_MULAI + MACET_LAMA:
        return MACET_MULAI + MACET_LAMA + LAYAN
    return mulai + LAYAN


tertutup, t = [], 0                 # jeda 10 ms setelah dijawab
while t < AKHIR:
    s = selesai_pada(t)
    tertutup.append(s - t)
    t = s + 10
terbuka, bebas = [], 0              # kirim tiap 20 ms apa pun yang terjadi
for kirim in range(0, AKHIR, 20):
    mulai = max(kirim, bebas)
    bebas = selesai_pada(mulai)
    terbuka.append(bebas - kirim)

print("\n3) Server macet 2 detik di tengah uji 20 detik")
for nama, d in (("model tertutup", tertutup), ("model terbuka", terbuka)):
    print(f"  {nama:<15}: {len(d):5} sampel, median"
          f" {persentil(d, 50):5.0f}, p99 {persentil(d, 99):5.0f},"
          f" > 1 s: {sum(x > 1000 for x in d)}")
print("  model tertutup hanya mencatat SATU sampel lambat,")
print("  karena selama macet ia berhenti mengirim permintaan.")`
  },

  output: `1) Pemanasan (ms)
  semua sampel         : rata  51.6  p99 261.5
  buang 150 pertama    : rata  45.1  p99  59.4

2) Throughput sistem A vs B (permintaan/detik)
  A, 3 kali jalan :  96.1 +-  9.3  -> [ 86.8, 105.4]
  B, 3 kali jalan :  94.9 +-  9.1  -> [ 85.7, 104.0]
  selang bertumpuk: belum bisa bilang A lebih cepat
  A, 10 kali jalan:  96.6 +-  1.4  -> [ 95.2,  98.0]
  B, 10 kali jalan:  94.2 +-  1.4  -> [ 92.8,  95.6]

3) Server macet 2 detik di tengah uji 20 detik
  model tertutup :   900 sampel, median    10, p99    10, > 1 s: 1
  model terbuka  :  1000 sampel, median    10, p99  1910, > 1 s: 101
  model tertutup hanya mencatat SATU sampel lambat,
  karena selama macet ia berhenti mengirim permintaan.`,

  proyek: [
    {
      nama: 'GTAVerse: cara uji bebannya dijalankan (proyek UKPL kelompok)',
      isi: `Dilihat dari sisi metodologi, uji beban ini sudah melakukan beberapa hal dengan benar:

- **Fase beban penuh dipisahkan.** Pada uji stres, rata-rata seluruh permintaan 770 ms, sedangkan saat beban penuh 834 ms. Fase naik selama 60 detik membuat angka totalnya terlihat lebih baik.
- **Jeda pengguna dibuat acak**, 1 sampai 3 detik, sehingga pengguna virtual tidak menekan tombol serempak.
- **Keterbatasannya ditulis**: JMeter berjalan di laptop yang sama dengan server.

Yang bisa ditingkatkan:

- **Modelnya tertutup.** Setiap pengguna virtual menunggu jawaban sebelum meminta lagi. Pengguna yang tertahan 16 detik berhenti mengirim selama itu, padahal pada jeda normal ia sudah mengirim sekitar 8 permintaan. Jadi 4,2% permintaan lambat kemungkinan besar **meremehkan** dampak pada pengunjung web sungguhan.
- **Setiap skenario punya satu berkas hasil.** Dari satu kali jalan tidak ada selang kepercayaan, sehingga selisih kecil antar versi belum bisa disimpulkan.
- **Efek di ujung terlihat.** Pada uji normal, p95 per 15 detik stabil di 47 sampai 79 ms setelah pengguna penuh, lalu melonjak ke 911 ms di potongan terakhir. Potongan ujung seperti ini perlu diperiksa atau dikeluarkan.`
    },
    {
      nama: 'Program deadlock pthread (tugas Sistem Operasi)',
      isi: `Percobaan ulang tugas ini adalah contoh kecil kenapa pengulangan penting. Tanpa \`sleep\`, program macet di 117 dari 300 kali jalan. Orang yang mencobanya **sekali** punya peluang sekitar 61% untuk melihat program berjalan lancar dan menyimpulkan tidak ada masalah. Tiga kali percobaan yang semuanya lancar pun masih mungkin terjadi, dengan peluang sekitar 23%.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyimpulkan dari satu kali percobaan.',
      kenapa: 'Variasi antar percobaan bisa lebih besar dari perbedaan yang ingin dibuktikan.',
      benar: 'Ulangi, lalu laporkan rata-rata beserta selang kepercayaannya.'
    },
    {
      salah: 'Mengubah beberapa hal sekaligus lalu mengukur.',
      kenapa: 'Kamu tidak tahu perubahan mana yang berpengaruh, atau apakah dua perubahan saling meniadakan.',
      benar: 'Ubah satu faktor per percobaan, atau pakai rancangan faktorial.'
    },
    {
      salah: 'Memakai model tertutup untuk meniru pengunjung web publik.',
      kenapa: 'Bebannya turun sendiri saat server melambat, sehingga keadaan terburuk tidak pernah terlihat.',
      benar: 'Pakai laju kedatangan tetap (model terbuka) untuk lalu lintas publik.'
    },
    {
      salah: 'Menguji di laptop dengan data 10 baris.',
      kenapa: 'Query tanpa indeks tetap cepat pada tabel kecil dan baru bermasalah di produksi.',
      benar: 'Pakai volume data yang mendekati produksi.'
    }
  ],

  analogi: `Bayangkan kamu **menilai warung bakso** untuk ditulis di blog.

Datang tepat saat warung buka tidak adil, karena kuahnya belum panas (**pemanasan**). Datang sekali juga tidak cukup, karena mungkin juru masaknya sedang libur (**pengulangan**).

Lalu bayangkan kamu mencatat lama tunggu dengan cara memesan, menunggu, makan, baru memesan lagi. Saat gas habis dan dapur berhenti 30 menit, catatanmu hanya berisi **satu** pesanan lambat. Padahal di belakangmu ada dua puluh orang yang juga menunggu dan tidak pernah tercatat. Itulah **coordinated omission**.`,

  latihan: [
    'Lima kali percobaan memberi throughput 101, 98, 104, 99, 103. Hitung selang kepercayaan 95% (t = 2,776).',
    'Pada contoh kode, ubah lama macet menjadi 5 detik. Bagaimana p99 kedua model berubah?',
    'Hitung peluang lima percobaan berturut-turut lancar jika program macet 39% dari waktu.',
    'Rancang percobaan untuk menjawab: apakah indeks baru mempercepat halaman pencarian? Sebutkan faktor yang dikunci.'
  ]
});

TOPICS.push({
  id: 'kinerja-hukum-operasional',
  judul: 'Hukum Operasional: Little, Utilisasi & Titik Lutut',
  kategori: 'kinerja',
  tag: ['hukum Little', 'hukum utilisasi', 'waktu respons interaktif', 'bottleneck', 'batas asimtotik', 'titik lutut', 'think time'],
  ringkas: 'Beberapa persamaan sederhana yang selalu berlaku menghubungkan jumlah pengguna, throughput, waktu respons, dan kesibukan server, sehingga kamu bisa memeriksa hasil uji dan meramalkan titik jenuh dengan kalkulator.',

  fungsi: `**Memeriksa kewajaran hasil pengukuran dan meramalkan batas sistem tanpa simulasi rumit.**

Terpakai di:

- **Memeriksa uji beban** — apakah alat ujinya benar-benar menghasilkan beban yang dimaksud?
- **Meramalkan titik jenuh** — berapa pengguna sebelum waktu respons mulai naik?
- **Menentukan ukuran kolam** — jumlah koneksi basis data atau proses pekerja
- **Mencari bottleneck** — sumber daya mana yang penuh lebih dulu

Hukum-hukum ini tidak membutuhkan asumsi tentang distribusi. Selama sistemnya stabil, persamaannya berlaku.`,

  feynman: {
    inti: `Bayangkan **kolam renang umum**. Setiap jam masuk 60 orang, dan rata-rata setiap orang berenang setengah jam. Berapa orang yang ada di kolam? 60 × 0,5 = **30 orang**. Itulah **Hukum Little**. Kamu tidak perlu tahu siapa yang datang atau kapan persisnya.

Sekarang bayangkan orang yang sama bolak-balik: berenang, istirahat, lalu berenang lagi. Kalau kolamnya masih lega, menambah orang berarti menambah jumlah yang berenang. Tetapi suatu saat kolamnya **penuh**. Setelah titik itu, menambah orang tidak menambah yang berenang. Yang bertambah hanya **antrean di pinggir kolam**.

Titik ketika kolam mulai penuh disebut **titik lutut**. Kita bisa menghitungnya sebelum hari ramai tiba.`,
    istilah: [
      { awam: 'isi kolam = yang masuk per jam × lama berenang', teknis: 'Hukum Little: N = X × R' },
      { awam: 'waktu istirahat di antara dua permintaan', teknis: 'think time (Z)' },
      { awam: 'seberapa sibuk petugasnya', teknis: 'hukum utilisasi: U = X × S' },
      { awam: 'bagian yang penuh paling dulu', teknis: 'bottleneck' },
      { awam: 'saat antrean mulai terbentuk', teknis: 'titik lutut (N*)' }
    ],
    uji: [
      'Sebuah server melayani 200 permintaan per detik dengan waktu respons 0,1 detik. Berapa permintaan yang ada di dalamnya?',
      'Setelah titik lutut, apa yang terjadi pada throughput dan waktu respons jika pengguna ditambah?',
      'Bagaimana Hukum Little bisa membuktikan bahwa pengaturan jeda di alat uji benar?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memeriksa hasil uji beban dengan Hukum Little dan menghitung jumlah pengguna saat sistem mulai jenuh.',
    alat: ['Ringkasan uji beban: N, X, R', 'Kalkulator atau Python'],
    langkah: [
      { judul: 'Kumpulkan tiga angka per skenario',
        isi: `Jumlah pengguna virtual N, throughput X, dan waktu respons rata-rata R, semuanya dari fase beban penuh yang sama.` },
      { judul: 'Hitung jedanya',
        isi: `Z = N / X - R. Bandingkan dengan jeda yang kamu atur di alat uji. Selisih besar berarti alat ujinya kewalahan, atau ada data dari fase naik yang tercampur.` },
      { judul: 'Cari throughput maksimum',
        isi: `Lihat skenario ketika pengguna naik banyak tetapi throughput hampir tidak bertambah. Itulah perkiraan Xmaks.` },
      { judul: 'Hitung titik lutut',
        isi: `N* = (R0 + Z) × Xmaks, dengan R0 waktu respons saat sepi. Di bawah N*, sistem longgar. Di atasnya, setiap pengguna tambahan hanya memperpanjang antrean.` },
      { judul: 'Ramalkan dan periksa',
        isi: `Untuk N di atas titik lutut, R paling rendah = N / Xmaks - Z. Bandingkan dengan hasil ukur.` }
    ],
    cek: [
      'Z hasil hitungan mendekati jeda di skrip uji',
      'N, X, dan R diambil dari fase yang sama',
      'Titik lutut dihitung dan dibandingkan dengan jumlah pengguna yang diharapkan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — persamaan yang selalu berlaku',

  konsep: `
**Lambang**

| Lambang | Arti | Satuan |
|---|---|---|
| N | jumlah pengguna atau permintaan di sistem | buah |
| X | throughput | per detik |
| R | waktu respons | detik |
| Z | jeda berpikir pengguna | detik |
| S | waktu layan per permintaan di satu sumber daya | detik |
| U | utilisasi sumber daya | 0 sampai 1 |

**Hukum Little**: N = X × R. Berlaku untuk sistem apa pun yang stabil: seluruh server, satu antrean, atau satu kolam koneksi. Batasnya bebas dipilih, asalkan N, X, dan R diukur pada batas yang sama.

**Hukum waktu respons interaktif**: R = N / X - Z. Ini Hukum Little untuk sistem tertutup, ketika setiap pengguna bergantian antara menunggu jawaban (R) dan berpikir (Z).

**Hukum utilisasi**: U = X × S. Karena U tidak bisa melebihi 1, throughput satu sumber daya paling tinggi 1 / S. Untuk c pekerja paralel, batasnya c / S.

**Hukum aliran paksa**: jika setiap permintaan mengunjungi sumber daya k sebanyak V kali, throughput di sana adalah X × V. Halaman dengan 11 query pada 100 permintaan per detik berarti 1.100 query per detik di basis data.

**Bottleneck** adalah sumber daya dengan permintaan layan V × S terbesar. Ia penuh lebih dulu dan menentukan Xmaks. Mempercepat bagian lain tidak menaikkan Xmaks sama sekali.

**Batas asimtotik**

- Beban ringan: X ≤ N / (R0 + Z)
- Beban berat: X ≤ Xmaks
- Titik potongnya: N* = (R0 + Z) × Xmaks

Kedua garis itu adalah batas atas. Sistem nyata berada sedikit di bawahnya, terutama di sekitar titik lutut.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`Z      = N / X - R              # periksa jeda pengguna
dalam  = X * R                  # permintaan di dalam server
lutut  = (R0 + Z) * X_maks      # pengguna saat mulai jenuh

# batas untuk N pengguna
X_atas  = min(N / (R0 + Z), X_maks)
R_bawah = max(R0, N / X_maks - Z)`,
      penjelasan: `
Semua angka masukan di contoh kode berasal dari uji beban sungguhan.

**Bagian 1**: jeda yang dihitung dari hasil uji adalah 2,017, 2,014, dan 2,138 detik. Timer di skrip uji diatur 1 detik ditambah acak 0 sampai 2 detik, jadi rata-ratanya 2 detik. Kecocokan ini menunjukkan bebannya memang sesuai rencana.

**Bagian 2**: pada uji normal hanya ada sekitar 1 permintaan di dalam server pada satu waktu. Pada uji stres ada sekitar **98**.

**Bagian 3**: titik lututnya sekitar **241 pengguna**. Pada 200 pengguna, batas throughput 97,7 per detik hampir sama dengan hasil ukur 96,81. Pada 350 pengguna, throughput tertahan.

**Bagian 4**: waktu CPU per permintaan tidak tetap (6,07, 3,39, dan 4,71 ms), karena CPU yang diukur adalah milik seluruh laptop, termasuk proses lain dan alat ujinya. Hukum utilisasi hanya memberi S yang bersih kalau U diukur khusus untuk sumber daya itu.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Hukum operasional: Little, waktu respons
# interaktif, utilisasi, dan batas asimtotik.
# Angka masukan adalah ringkasan uji beban nyata
# (3 skenario, fase beban penuh).
# ============================================

# skenario: pengguna virtual N, throughput X (permintaan/s),
# waktu respons rata-rata R (s), CPU host rata-rata (%)
UJI = [
    ("normal", 50, 24.23, 0.047, 14.7),
    ("puncak", 200, 96.81, 0.052, 32.8),
    ("stres", 350, 117.76, 0.834, 55.5),
]
Z_SKRIP = 1.0 + 2.0 / 2          # timer: 1 s tetap + acak 0..2 s

print("1) Hukum Little untuk sistem tertutup: N = X (R + Z)")
print("   -> waktu jeda Z = N / X - R")
for nama, n, x, r, _ in UJI:
    print(f"  {nama:<7} N={n:3}  X={x:6.2f}/s  R={r:5.3f} s"
          f"  -> Z = {n / x - r:5.3f} s")
print(f"  rata-rata timer di skrip uji        -> Z = {Z_SKRIP:.3f} s")

print("\n2) Jumlah permintaan yang sedang dilayani (Little: N = X R)")
for nama, n, x, r, _ in UJI:
    print(f"  {nama:<7}: {x:6.2f} x {r:5.3f} = {x * r:5.1f} permintaan"
          f" di dalam server")

print("\n3) Batas asimtotik model tertutup")
R0 = 0.047                         # waktu respons saat sepi
XMAKS = 117.76                     # throughput tertinggi teramati
n_lutut = (R0 + Z_SKRIP) * XMAKS
print(f"  X(N) <= min(N / (R0 + Z), Xmaks)")
print(f"  titik lutut N* = (R0 + Z) x Xmaks = {n_lutut:.0f} pengguna")
for n in (50, 200, 240, 300, 350, 500):
    batas = min(n / (R0 + Z_SKRIP), XMAKS)
    r_min = max(R0, n / XMAKS - Z_SKRIP)
    print(f"  N={n:3}: X paling tinggi {batas:6.1f}/s,"
          f" R paling rendah {r_min * 1000:5.0f} ms")

print("\n4) Hukum utilisasi U = X S -> S = U / X (CPU seluruh host)")
for nama, n, x, r, cpu in UJI:
    print(f"  {nama:<7}: {cpu:4.1f}% / {x:6.2f} = "
          f"{cpu / 100 / x * 1000:4.2f} ms CPU per permintaan")
print("  S tidak tetap: ada beban latar, dan antrean ikut memakan CPU")`
  },

  output: `1) Hukum Little untuk sistem tertutup: N = X (R + Z)
   -> waktu jeda Z = N / X - R
  normal  N= 50  X= 24.23/s  R=0.047 s  -> Z = 2.017 s
  puncak  N=200  X= 96.81/s  R=0.052 s  -> Z = 2.014 s
  stres   N=350  X=117.76/s  R=0.834 s  -> Z = 2.138 s
  rata-rata timer di skrip uji        -> Z = 2.000 s

2) Jumlah permintaan yang sedang dilayani (Little: N = X R)
  normal :  24.23 x 0.047 =   1.1 permintaan di dalam server
  puncak :  96.81 x 0.052 =   5.0 permintaan di dalam server
  stres  : 117.76 x 0.834 =  98.2 permintaan di dalam server

3) Batas asimtotik model tertutup
  X(N) <= min(N / (R0 + Z), Xmaks)
  titik lutut N* = (R0 + Z) x Xmaks = 241 pengguna
  N= 50: X paling tinggi   24.4/s, R paling rendah    47 ms
  N=200: X paling tinggi   97.7/s, R paling rendah    47 ms
  N=240: X paling tinggi  117.2/s, R paling rendah    47 ms
  N=300: X paling tinggi  117.8/s, R paling rendah   548 ms
  N=350: X paling tinggi  117.8/s, R paling rendah   972 ms
  N=500: X paling tinggi  117.8/s, R paling rendah  2246 ms

4) Hukum utilisasi U = X S -> S = U / X (CPU seluruh host)
  normal : 14.7% /  24.23 = 6.07 ms CPU per permintaan
  puncak : 32.8% /  96.81 = 3.39 ms CPU per permintaan
  stres  : 55.5% / 117.76 = 4.71 ms CPU per permintaan
  S tidak tetap: ada beban latar, dan antrean ikut memakan CPU`,

  proyek: [
    {
      nama: 'GTAVerse: titik jenuh dari tiga skenario (proyek UKPL kelompok)',
      isi: `Tiga skenario uji beban proyek ini cukup untuk menemukan titik jenuhnya tanpa uji tambahan:

| Skenario | Pengguna | Throughput | Rata-rata | Permintaan di dalam server |
|---|---|---|---|---|
| normal | 50 | 24,23 per detik | 47 ms | 1,1 |
| puncak | 200 | 96,81 per detik | 52 ms | 5,0 |
| stres | 350 | 117,76 per detik | 834 ms | 98,2 |

Dari 50 ke 200 pengguna, throughput naik 4 kali, sebanding dengan penggunanya. Dari 200 ke 350 pengguna (1,75 kali), throughput hanya naik 1,22 kali. Titik jenuhnya ada di antaranya, dan perhitungan memberi angka sekitar **241 pengguna**.

Angka 98,2 juga cocok dengan temuan laporan. Batas proses PHP adalah 50, jadi kalau rata-rata ada 98 permintaan di dalam server, **paling sedikit 48 di antaranya sedang menunggu**.

Untuk 350 pengguna, rumus batas bawah memberi 972 ms, sedangkan yang teramati 834 ms. Nilai teramati bisa lebih rendah karena jeda yang terukur 2,138 detik, sedikit di atas 2 detik yang dipakai di rumus.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mencampur N dari satu fase dengan X dari fase lain.',
      kenapa: 'Hukum Little hanya berlaku kalau ketiga besaran diukur pada batas dan waktu yang sama.',
      benar: 'Ambil semuanya dari fase beban penuh yang stabil.'
    },
    {
      salah: 'Mengira 350 pengguna virtual berarti 350 permintaan serentak.',
      kenapa: 'Sebagian besar pengguna sedang berpikir. Pada 200 pengguna hanya sekitar 5 permintaan yang benar-benar dilayani.',
      benar: 'Hitung permintaan di dalam server dengan X × R.'
    },
    {
      salah: 'Mengoptimalkan bagian yang bukan bottleneck.',
      kenapa: 'Xmaks ditentukan oleh sumber daya dengan V × S terbesar. Mempercepat yang lain tidak mengubahnya.',
      benar: 'Cari bottleneck dulu, perbaiki, lalu cari lagi karena bottleneck akan berpindah.'
    },
    {
      salah: 'Lupa memasukkan jeda berpikir.',
      kenapa: 'Tanpa jeda, 50 pengguna virtual bisa menghasilkan beban setara ribuan pengguna sungguhan.',
      benar: 'Atur jeda yang wajar dan periksa dengan Z = N / X - R.'
    }
  ],

  analogi: `Bayangkan **tempat cuci motor** dengan 3 petugas, dan setiap motor butuh 15 menit.

Paling banyak mereka mencuci 12 motor per jam (**hukum utilisasi**, 3 pekerja dibagi seperempat jam). Kalau setiap jam datang 8 motor dan masing-masing berada di sana setengah jam, rata-rata ada 4 motor di tempat itu (**Hukum Little**).

Kalau yang datang 20 motor per jam, tempat itu tetap hanya menyelesaikan 12. Delapan sisanya menambah antrean setiap jam. Memasang mesin kasir yang lebih cepat tidak menolong, karena **bottleneck-nya petugas cuci**.`,

  latihan: [
    'Sebuah API melayani 500 permintaan per detik dengan waktu respons 80 ms. Berapa koneksi yang terpakai rata-rata?',
    'Uji beban dengan 100 pengguna memberi X = 40 per detik dan R = 0,5 detik. Berapa jeda penggunanya?',
    'Satu halaman menjalankan 6 query, masing-masing 5 ms, pada satu koneksi basis data. Berapa throughput halaman maksimumnya?',
    'Hitung titik lutut di contoh kode jika Xmaks berhasil dinaikkan menjadi 200 per detik.'
  ]
});

TOPICS.push({
  id: 'kinerja-antrean',
  judul: 'Teori Antrean: M/M/1 & M/M/c',
  kategori: 'kinerja',
  tag: ['teori antrean', 'M/M/1', 'M/M/c', 'Erlang C', 'utilisasi', 'variabilitas', 'simulasi'],
  ringkas: 'Teori antrean menjelaskan kenapa sistem yang 80% sibuk masih nyaman tetapi 95% sibuk terasa macet, dan kenapa satu antrean bersama untuk banyak pekerja lebih baik daripada antrean terpisah.',

  fungsi: `**Meramalkan waktu tunggu dari tingkat kesibukan, sebelum sistemnya benar-benar dibangun atau dibebani.**

Terpakai di:

- **Server web** — berapa proses atau thread pekerja yang dibutuhkan?
- **Pusat panggilan dan loket** — berapa petugas supaya 90% penelepon menunggu kurang dari satu menit?
- **Kolam koneksi** — ukuran kolam ke basis data
- **Jaringan** — antrean paket di router

Hasil terpentingnya berlaku luas: **jangan menargetkan utilisasi 100%**.`,

  feynman: {
    inti: `Bayangkan **satu kasir** yang melayani setiap pembeli selama 1 menit. Kalau pembeli datang persis tiap 1 menit, tidak ada antrean. Tetapi pembeli datang **acak**: kadang tiga sekaligus, kadang tidak ada.

Saat sepi, kasir menganggur, dan waktu menganggur itu **tidak bisa ditabung**. Saat ramai, antrean terbentuk. Makin sibuk kasirnya, makin sedikit waktu kosong untuk menghabiskan antrean, sehingga antreannya bertahan lama.

Karena itu waktu tunggu tidak naik lurus. Pada kesibukan 50%, total waktunya 2 kali waktu layan. Pada 90%, 10 kali. Pada 99%, **100 kali**. Tambahan beban 9% terakhir jauh lebih menyakitkan daripada 50% pertama.

Kalau ada **50 kasir dengan satu antrean bersama**, peluang semuanya sibuk bersamaan jauh lebih kecil, jadi mereka bisa lebih sibuk tanpa antrean panjang.`,
    istilah: [
      { awam: 'rata-rata yang datang per detik', teknis: 'laju kedatangan (λ)' },
      { awam: 'seberapa sibuk pelayannya', teknis: 'utilisasi (ρ)' },
      { awam: 'datang acak, layan acak, satu pelayan', teknis: 'M/M/1' },
      { awam: 'satu antrean, banyak pelayan', teknis: 'M/M/c' },
      { awam: 'peluang semua pelayan sedang sibuk', teknis: 'rumus Erlang C' }
    ],
    uji: [
      'Kenapa antrean tetap terbentuk walaupun kasirnya hanya sibuk 80%?',
      'Kenapa 50 pekerja bisa sibuk 90% tanpa antrean panjang, sedangkan satu pekerja tidak?',
      'Apa yang terjadi pada waktu respons M/M/1 saat utilisasi naik dari 90% ke 95%?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memperkirakan waktu respons dari laju kedatangan dan waktu layan, lalu memeriksanya dengan simulasi.',
    alat: ['Python', 'Laju kedatangan dan waktu layan hasil pengukuran'],
    langkah: [
      { judul: 'Ukur λ dan S',
        isi: `λ dari log akses (permintaan per detik), S dari waktu respons saat sistem sepi, ketika belum ada antrean.` },
      { judul: 'Hitung beban dalam Erlang',
        isi: `a = λ × S adalah jumlah pekerja yang sibuk rata-rata. Jumlah pekerja c harus lebih besar dari a, kalau tidak antreannya tumbuh terus.` },
      { judul: 'Hitung waktu respons',
        isi: `Pakai rumus M/M/1 untuk satu pekerja, atau Erlang C untuk banyak pekerja.` },
      { judul: 'Periksa dengan simulasi',
        isi: `Simulasi kejadian diskret hanya butuh belasan baris dengan heap. Kalau hasilnya jauh dari rumus, salah satunya keliru.` },
      { judul: 'Bandingkan dengan pengukuran',
        isi: `Kalau sistem nyata jauh lebih lambat dari ramalan, asumsinya dilanggar. Itu petunjuk berharga, bukan kegagalan model.` }
    ],
    cek: [
      'Utilisasi di bawah 1 dan ada cadangannya',
      'Rumus dan simulasi saling cocok',
      'Perbedaan antara model dan pengukuran dijelaskan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa 95% terasa macet',

  konsep: `
**Notasi Kendall**

Antrean ditulis A/S/c: pola kedatangan, pola layanan, dan jumlah pelayan. Huruf M berarti acak tanpa ingatan (kedatangan Poisson, atau waktu layan eksponensial). D berarti tetap, dan G berarti bebas.

**M/M/1**

- utilisasi: ρ = λ × S
- waktu respons: R = S / (1 - ρ)
- jumlah rata-rata di sistem: N = ρ / (1 - ρ)

Penyebut 1 - ρ itulah yang membuat waktu respons meledak saat ρ mendekati 1. Dari 90% ke 95%, waktu respons menjadi **dua kali lipat**.

**M/M/c**

Dengan c pekerja dan satu antrean bersama, permintaan baru menunggu hanya kalau **semua** pekerja sibuk. Peluangnya diberikan rumus Erlang C. Waktu responsnya R = S + P(menunggu) × S / (c - a).

**Antrean bersama lebih baik daripada antrean terpisah**

Pada antrean terpisah, satu pekerja bisa menganggur sementara pekerja lain punya antrean. Antrean bersama mencegahnya. Itulah alasan bank memakai nomor antrean, dan server web memakai satu antrean untuk semua proses pekerja.

**Variabilitas memperpanjang antrean**

Untuk satu pelayan, pendekatan Kingman menyatakan waktu tunggu sebanding dengan (Ca² + Cs²) / 2, dengan Ca dan Cs koefisien variasi kedatangan dan layanan. Permintaan yang waktunya seragam menghasilkan antrean lebih pendek daripada campuran permintaan ringan dan berat, walaupun rata-ratanya sama. Karena itu pekerjaan berat, seperti ekspor laporan, sebaiknya punya antrean sendiri.

**Batas model**

Rumus ini menganggap sistemnya stabil, kedatangannya acak, dan waktu layannya tidak bergantung pada beban. Di server nyata, waktu layan sering ikut naik saat CPU penuh, sehingga kenyataan lebih buruk daripada rumus.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# M/M/1
rho = lam * S
R = S / (1 - rho)

# Simulasi antrean c pekerja dengan heap
bebas = [0.0] * c                    # kapan tiap pekerja kosong
for _ in range(n):
    t += expovariate(lam)            # kedatangan berikutnya
    mulai = max(t, heappop(bebas))   # pekerja yang paling dulu kosong
    selesai = mulai + expovariate(1 / S)
    heappush(bebas, selesai)
    total += selesai - t`,
      penjelasan: `
**Bagian 1**: waktu respons M/M/1 naik dari 80 ms (utilisasi 50%) ke 400 ms (90%), 800 ms (95%), lalu 4.000 ms (99%).

**Bagian 2**: 50 pekerja tetap nyaman pada utilisasi 92% (44,6 ms). Baru di atas 98% waktunya melonjak, sampai 233,2 ms pada 99,6%.

**Bagian 3**: pada utilisasi yang sama, satu server yang 50 kali lebih cepat memberi 8,0 ms, sedangkan 50 server biasa memberi 42,9 ms. Waktu layan 40 ms pada server biasa tidak bisa dihindari.

**Bagian 4**: simulasi 200.000 permintaan memberi 201,8, 416,0, dan 52,8 ms, dekat dengan rumus 200,0, 400,0, dan 53,9 ms. Selisih terbesar ada di utilisasi 90%, karena antrean di sana berubah lambat dan butuh sampel lebih banyak.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Teori antrean: M/M/1, M/M/c (Erlang C), dan
# simulasi untuk memeriksa rumusnya.
# ============================================
import heapq
import math
import random

random.seed(11)
S = 0.040                                # waktu layan rata-rata 40 ms

print("1) M/M/1: R = S / (1 - rho), S = 40 ms")
for rho in (0.5, 0.7, 0.8, 0.9, 0.95, 0.99):
    r = S / (1 - rho)
    print(f"  utilisasi {rho:4.0%}: R = {r * 1000:6.0f} ms"
          f"  ({r / S:5.1f} x S), antre rata {rho / (1 - rho):5.1f}")


def erlang_c(c, a):
    """Peluang harus menunggu di M/M/c, a = lambda x S (Erlang)."""
    jumlah = sum(a ** k / math.factorial(k) for k in range(c))
    akhir = a ** c / math.factorial(c) * c / (c - a)
    return akhir / (jumlah + akhir)


def mmc(c, lam):
    a = lam * S
    pw = erlang_c(c, a)
    tunggu = pw * S / (c - a)
    return a / c, pw, S + tunggu


print("\n2) M/M/c: 50 pekerja (seperti 50 proses php-cgi), S = 40 ms")
for lam in (500, 1000, 1150, 1200, 1225, 1245):
    u, pw, r = mmc(50, lam)
    print(f"  {lam:4} per detik: utilisasi {u:5.1%}, P(menunggu)"
          f" {pw:5.1%}, R = {r * 1000:6.1f} ms")
print(f"  kapasitas maksimum = 50 / S = {50 / S:.0f} per detik")

print("\n3) Satu server 50x lebih cepat vs 50 server biasa, utilisasi 90%")
lam = 0.9 * 50 / S
r1 = (S / 50) / (1 - 0.9)
print(f"  M/M/1 (S = 0,8 ms) : R = {r1 * 1000:5.1f} ms")
print(f"  M/M/50 (S = 40 ms) : R = {mmc(50, lam)[2] * 1000:5.1f} ms")
print("  server cepat menang di waktu respons, server banyak menang")
print("  di ketahanan: satu permintaan lambat tidak menahan semua")


def simulasi(lam, c, n=200000):
    bebas = [0.0] * c                     # kapan tiap pekerja bebas
    t, total = 0.0, 0.0
    for _ in range(n):
        t += random.expovariate(lam)
        mulai = max(t, heapq.heappop(bebas))
        selesai = mulai + random.expovariate(1 / S)
        heapq.heappush(bebas, selesai)
        total += selesai - t
    return total / n


print("\n4) Simulasi 200.000 permintaan vs rumus")
for c, lam in ((1, 20), (1, 22.5), (50, 1200)):
    rumus = S / (1 - lam * S) if c == 1 else mmc(c, lam)[2]
    print(f"  c={c:2}, lambda={lam:6}/s: simulasi"
          f" {simulasi(lam, c) * 1000:6.1f} ms, rumus {rumus * 1000:6.1f} ms")`
  },

  output: `1) M/M/1: R = S / (1 - rho), S = 40 ms
  utilisasi  50%: R =     80 ms  (  2.0 x S), antre rata   1.0
  utilisasi  70%: R =    133 ms  (  3.3 x S), antre rata   2.3
  utilisasi  80%: R =    200 ms  (  5.0 x S), antre rata   4.0
  utilisasi  90%: R =    400 ms  ( 10.0 x S), antre rata   9.0
  utilisasi  95%: R =    800 ms  ( 20.0 x S), antre rata  19.0
  utilisasi  99%: R =   4000 ms  (100.0 x S), antre rata  99.0

2) M/M/c: 50 pekerja (seperti 50 proses php-cgi), S = 40 ms
   500 per detik: utilisasi 40.0%, P(menunggu)  0.0%, R =   40.0 ms
  1000 per detik: utilisasi 80.0%, P(menunggu)  8.7%, R =   40.3 ms
  1150 per detik: utilisasi 92.0%, P(menunggu) 45.8%, R =   44.6 ms
  1200 per detik: utilisasi 96.0%, P(menunggu) 69.4%, R =   53.9 ms
  1225 per detik: utilisasi 98.0%, P(menunggu) 83.8%, R =   73.5 ms
  1245 per detik: utilisasi 99.6%, P(menunggu) 96.6%, R =  233.2 ms
  kapasitas maksimum = 50 / S = 1250 per detik

3) Satu server 50x lebih cepat vs 50 server biasa, utilisasi 90%
  M/M/1 (S = 0,8 ms) : R =   8.0 ms
  M/M/50 (S = 40 ms) : R =  42.9 ms
  server cepat menang di waktu respons, server banyak menang
  di ketahanan: satu permintaan lambat tidak menahan semua

4) Simulasi 200.000 permintaan vs rumus
  c= 1, lambda=    20/s: simulasi  201.8 ms, rumus  200.0 ms
  c= 1, lambda=  22.5/s: simulasi  416.0 ms, rumus  400.0 ms
  c=50, lambda=  1200/s: simulasi   52.8 ms, rumus   53.9 ms`,

  proyek: [
    {
      nama: 'GTAVerse: ketika teori antrean tidak cocok dengan data (proyek UKPL kelompok)',
      isi: `Laporan menyimpulkan bahwa pada 350 pengguna, permintaan menunggu karena jumlah proses \`php-cgi\` mencapai batas 50. Teori antrean bisa dipakai untuk menguji kesimpulan itu.

350 pengguna dengan jeda 2 detik menghasilkan paling banyak sekitar 171 permintaan per detik. Dengan waktu layan sekitar 52 ms, seperti pada 200 pengguna, proses yang sibuk rata-rata hanya **sekitar 9**. Untuk 50 proses, Erlang C memberi peluang menunggu yang praktis **nol**. Artinya, antrean M/M/50 biasa **tidak bisa** menjelaskan penantian 16 detik.

Data mentahnya juga tidak berbentuk antrean biasa. Antrean biasa memberi sebaran yang menyambung dari pendek ke panjang. Di sini, dari 1.762 permintaan lambat, sekitar 97% mengumpul di 14,5 sampai 19,5 detik, dan hampir tidak ada yang di antara 2 dan 5 detik.

Jadi ada sesuatu yang membuat proses **tertahan jauh lebih lama** dari waktu layan normal, dan jumlah proses yang mencapai 50 bisa jadi **gejala**, bukan akarnya. Dugaan yang perlu diperiksa:

- mekanisme menunggu dan mencoba ulang dengan jeda tetap di \`mod_fcgid\`
- waktu pembuatan proses PHP baru di Windows saat CPU hampir penuh
- penguncian berkas atau sesi yang menahan proses

Percobaan yang bisa membedakannya: naikkan batas proses ke 80 sesuai saran laporan. Kalau gumpalan 16 detik itu tetap ada, penyebabnya memang bukan jumlah proses.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menargetkan server sibuk 100% supaya hemat.',
      kenapa: 'Dengan kedatangan acak, waktu tunggu menuju tak hingga saat utilisasi mendekati 1.',
      benar: 'Sisakan cadangan, misalnya 60 sampai 80%, sesuai jumlah pekerja dan target waktu respons.'
    },
    {
      salah: 'Memakai waktu respons saat ramai sebagai waktu layan S.',
      kenapa: 'Waktu respons saat ramai sudah berisi waktu menunggu, sehingga antrean terhitung dua kali.',
      benar: 'Ukur S saat sistem sepi, atau dari waktu proses di dalam pekerja.'
    },
    {
      salah: 'Memaksa model padahal datanya tidak cocok.',
      kenapa: 'Penyebab sesungguhnya, seperti batas waktu atau penguncian, jadi tertutupi.',
      benar: 'Perlakukan ketidakcocokan sebagai petunjuk dan cari asumsi mana yang dilanggar.'
    },
    {
      salah: 'Mencampur pekerjaan berat dan ringan di satu antrean.',
      kenapa: 'Variasi waktu layan yang besar memperpanjang antrean bagi semua orang.',
      benar: 'Pisahkan pekerjaan berat ke antrean latar belakang.'
    }
  ],

  analogi: `Bayangkan **gerbang tol**.

Satu gardu yang sibuk 95% hampir selalu punya antrean panjang, karena sekali tiga mobil datang bersamaan, tidak ada waktu kosong untuk menghabiskannya. Sepuluh gardu yang masing-masing sibuk 80% terasa lancar, asalkan mobil boleh pindah ke gardu mana pun yang kosong.

Sekarang bayangkan satu mobil mogok di gardu selama 16 menit. Rumus antrean tidak pernah memperhitungkannya. Kalau kamu melihat antrean panjang padahal rumusnya bilang lancar, jangan langsung menambah gardu. **Cari dulu mobil yang mogok.**`,

  latihan: [
    'Satu server punya S = 20 ms dan menerima 40 permintaan per detik. Hitung utilisasi dan waktu responsnya.',
    'Berapa utilisasi paling tinggi di M/M/1 agar waktu respons tidak lebih dari 4 kali waktu layan?',
    'Ubah simulasi agar waktu layannya tetap (bukan acak). Bandingkan hasilnya dengan M/M/1 pada utilisasi 90%.',
    'Bandingkan lewat simulasi: 4 antrean terpisah dengan 1 pekerja masing-masing, dan 1 antrean bersama dengan 4 pekerja.'
  ]
});

TOPICS.push({
  id: 'kinerja-kapasitas',
  judul: 'Skalabilitas & Perencanaan Kapasitas',
  kategori: 'kinerja',
  tag: ['skalabilitas', 'hukum Amdahl', 'USL', 'kapasitas', 'headroom', 'scale up', 'scale out'],
  ringkas: 'Menggandakan perangkat keras jarang menggandakan kinerja; hukum Amdahl dan USL menjelaskan batasnya, dan perencanaan kapasitas mengubahnya menjadi keputusan berapa server yang perlu disiapkan.',

  fungsi: `**Menentukan berapa sumber daya yang dibutuhkan untuk beban yang akan datang, tanpa membeli terlalu banyak atau kehabisan di tengah jalan.**

Terpakai di:

- **Menghadapi lonjakan** — pendaftaran kuliah, penjualan tiket, promo tanggal kembar
- **Anggaran** — membandingkan satu server besar dengan beberapa server kecil
- **Program paralel** — memutuskan jumlah thread yang masuk akal
- **Janji layanan** — berapa pengguna yang sanggup dilayani dengan nyaman?`,

  feynman: {
    inti: `Satu orang menyiapkan hajatan dalam 10 jam. Apakah 10 orang selesai dalam 1 jam? Tidak.

Pertama, ada pekerjaan yang **tidak bisa dibagi**. Menanak nasi satu panci besar tetap 1 jam, berapa pun orangnya. Kalau 1 dari 10 jam itu tidak bisa dibagi, seribu orang pun butuh lebih dari 1 jam. Itulah **hukum Amdahl**.

Kedua, makin banyak orang, makin banyak **obrolan koordinasi**. "Bawangnya sudah?" "Siapa pegang pisau?" Pada titik tertentu, menambah orang membuat dapur **lebih lambat**. Itulah yang ditambahkan **USL**.

Perencanaan kapasitas berarti mengetahui batas dapurmu, lalu menerima pesanan **di bawah batas itu**, supaya masih ada ruang kalau ada tamu tak terduga.`,
    istilah: [
      { awam: 'pekerjaan yang tidak bisa dibagi', teknis: 'bagian serial (hukum Amdahl)' },
      { awam: 'berebut alat yang sama', teknis: 'kontensi (σ)' },
      { awam: 'obrolan koordinasi', teknis: 'koherensi (κ)' },
      { awam: 'ruang cadangan', teknis: 'headroom' },
      { awam: 'membesarkan satu dapur vs membuka dapur baru', teknis: 'scale up vs scale out' }
    ],
    uji: [
      'Kalau 5% program harus berjalan serial, berapa percepatan maksimumnya?',
      'Bagaimana menambah pekerja bisa menurunkan throughput?',
      'Kenapa kapasitas yang dijanjikan sebaiknya hanya 70–80% dari hasil uji?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun rencana kapasitas sederhana dari hasil uji beban.',
    alat: ['Hasil uji beban di beberapa tingkat', 'Perkiraan jumlah pengguna', 'Spreadsheet atau Python'],
    langkah: [
      { judul: 'Tentukan kapasitas satu unit',
        isi: `Ambil throughput tertinggi yang masih memenuhi target waktu respons, bukan throughput tertinggi mutlak.` },
      { judul: 'Terjemahkan pengguna menjadi permintaan',
        isi: `Satu pengguna aktif menghasilkan 1 / (R + Z) permintaan per detik. Pakai jeda yang diukur dari pengguna sungguhan kalau ada.` },
      { judul: 'Tentukan beban puncak',
        isi: `Pakai jam tersibuk, bukan rata-rata harian. Tambahkan pertumbuhan yang diperkirakan.` },
      { judul: 'Sisakan cadangan',
        isi: `Rencanakan pada 70 sampai 80% kapasitas. Kalau satu dari n server boleh mati, sisanya harus sanggup menampung semua beban.` },
      { judul: 'Periksa sumber daya berikutnya',
        isi: `Setelah satu batas dinaikkan, hitung kapan batas berikutnya (RAM, CPU, koneksi basis data) tercapai.` }
    ],
    cek: [
      'Kapasitas dihitung pada target waktu respons, bukan titik patah',
      'Beban puncak dan pertumbuhan masuk hitungan',
      'Ada cadangan dan skenario satu server mati',
      'Rencana diuji ulang setelah konfigurasi berubah'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa dua kali lipat tidak pernah dua kali lipat',

  konsep: `
**Hukum Amdahl**

Percepatan dengan n pekerja = 1 / (s + (1 - s) / n), dengan s bagian yang harus berjalan serial. Untuk n yang sangat besar, percepatannya mentok di 1 / s. Bagian serial 5% membatasi percepatan di 20 kali, berapa pun intinya.

**Universal Scalability Law (USL)**

X(n) = λn / (1 + σ(n - 1) + κn(n - 1))

- **λ** — throughput satu pekerja
- **σ (kontensi)** — berebut sumber daya bersama, seperti kunci atau satu basis data
- **κ (koherensi)** — biaya saling menyelaraskan, tumbuh sebanding n²

Dengan κ = 0, USL sama dengan Amdahl. Dengan κ lebih dari 0, throughput punya **puncak** di sekitar √((1 - σ) / κ), lalu turun.

**Scale up dan scale out**

| Aspek | Scale up (satu server lebih besar) | Scale out (lebih banyak server) |
|---|---|---|
| Perubahan aplikasi | hampir tidak ada | sesi dan berkas harus dibagi bersama |
| Batas | server terbesar yang bisa dibeli | biaya koordinasi |
| Ketahanan | satu titik gagal | bisa bertahan saat satu mati |

**Cadangan (headroom)**

Cadangan melindungi dari tiga hal: lonjakan yang tidak diperkirakan, waktu tunggu yang meledak di dekat kejenuhan, dan server yang mati. Dengan 3 server yang harus tahan kehilangan satu, setiap server paling tinggi dipakai 2/3 kapasitasnya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Amdahl
percepatan = 1 / (s + (1 - s) / n)

# Universal Scalability Law
X = lam * n / (1 + sigma * (n - 1) + kappa * n * (n - 1))
n_puncak = sqrt((1 - sigma) / kappa)

# Kapasitas dalam pengguna
per_pengguna = 1 / (Z + R0)
pengguna = X_maks * target_utilisasi / per_pengguna`,
      penjelasan: `
**Bagian 1**: dengan 10% bagian serial, 16 inti hanya memberi percepatan 6,40 kali, dan 1.000 inti pun hanya 9,91 kali.

**Bagian 2**: dengan angka contoh σ = 0,05 dan κ = 0,002, throughput memuncak di 740 per detik pada 22 pekerja. Dengan 64 pekerja, throughputnya **turun** ke 524 per detik.

**Bagian 3** memakai hasil uji beban sungguhan. Satu pengguna menghasilkan sekitar 0,489 permintaan per detik, jadi 117,76 per detik setara dengan 241 pengguna. Dengan target 70% kapasitas, angka yang aman dijanjikan adalah **169 pengguna serentak**.

**Bagian 4**: menaikkan batas proses PHP dari 50 ke 80 membutuhkan 2,9 sampai 3,7 GB RAM.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Perencanaan kapasitas: hukum Amdahl, Universal
# Scalability Law (USL), dan menghitung ruang
# cadangan dari hasil uji beban.
# ============================================

print("1) Amdahl: bagian serial membatasi percepatan")
print("   percepatan(n) = 1 / (s + (1 - s) / n)")
print("   n inti     s=1%    s=5%   s=10%   s=25%")
for n in (2, 4, 8, 16, 64, 1000):
    baris = "  ".join(f"{1 / (s + (1 - s) / n):6.2f}"
                      for s in (0.01, 0.05, 0.10, 0.25))
    print(f"  {n:5}   {baris}")


def usl(n, lam, sigma, kappa):
    return lam * n / (1 + sigma * (n - 1) + kappa * n * (n - 1))


print("\n2) USL: antrean (sigma) dan koordinasi (kappa)")
LAM, SIG, KAP = 100.0, 0.05, 0.002        # contoh angka
puncak = max(range(1, 200), key=lambda n: usl(n, LAM, SIG, KAP))
print(f"  lambda={LAM:.0f}/s per pekerja, sigma={SIG}, kappa={KAP}")
for n in (1, 4, 8, 16, 22, 32, 64):
    print(f"  {n:3} pekerja -> {usl(n, LAM, SIG, KAP):6.0f}/s")
print(f"  puncak di sekitar {puncak} pekerja; ditambah lagi justru turun")
print(f"  rumus puncak sqrt((1 - sigma) / kappa) = "
      f"{((1 - SIG) / KAP) ** 0.5:.1f}")

print("\n3) Merencanakan kapasitas dari uji beban")
XMAKS = 117.76            # permintaan/detik, throughput tertinggi
Z, R0 = 2.0, 0.047        # jeda pengguna dan waktu respons saat sepi
per_pengguna = 1 / (Z + R0)
print(f"  satu pengguna aktif ~ {per_pengguna:.3f} permintaan/detik")
for target in (1.0, 0.8, 0.7):
    print(f"  pakai {target:4.0%} kapasitas -> "
          f"{XMAKS * target / per_pengguna:4.0f} pengguna serentak")

print("\n4) Menambah pekerja php-cgi: RAM ikut naik")
ram_per_proses = (37.5, 47.7)             # MB: rata-rata dan terbesar
for proses in (50, 80, 120):
    a, b = (proses * m / 1024 for m in ram_per_proses)
    print(f"  {proses:3} proses x 37,5-47,7 MB = {a:4.1f}-{b:4.1f} GB")
print("  menaikkan batas hanya menolong kalau CPU masih longgar")`
  },

  output: `1) Amdahl: bagian serial membatasi percepatan
   percepatan(n) = 1 / (s + (1 - s) / n)
   n inti     s=1%    s=5%   s=10%   s=25%
      2     1.98    1.90    1.82    1.60
      4     3.88    3.48    3.08    2.29
      8     7.48    5.93    4.71    2.91
     16    13.91    9.14    6.40    3.37
     64    39.26   15.42    8.77    3.82
   1000    90.99   19.63    9.91    3.99

2) USL: antrean (sigma) dan koordinasi (kappa)
  lambda=100/s per pekerja, sigma=0.05, kappa=0.002
    1 pekerja ->    100/s
    4 pekerja ->    341/s
    8 pekerja ->    547/s
   16 pekerja ->    717/s
   22 pekerja ->    740/s
   32 pekerja ->    706/s
   64 pekerja ->    524/s
  puncak di sekitar 22 pekerja; ditambah lagi justru turun
  rumus puncak sqrt((1 - sigma) / kappa) = 21.8

3) Merencanakan kapasitas dari uji beban
  satu pengguna aktif ~ 0.489 permintaan/detik
  pakai 100% kapasitas ->  241 pengguna serentak
  pakai  80% kapasitas ->  193 pengguna serentak
  pakai  70% kapasitas ->  169 pengguna serentak

4) Menambah pekerja php-cgi: RAM ikut naik
   50 proses x 37,5-47,7 MB =  1.8- 2.3 GB
   80 proses x 37,5-47,7 MB =  2.9- 3.7 GB
  120 proses x 37,5-47,7 MB =  4.4- 5.6 GB
  menaikkan batas hanya menolong kalau CPU masih longgar`,

  proyek: [
    {
      nama: 'GTAVerse: dari 75 ke 325 pengguna (proyek UKPL kelompok)',
      isi: `Proyek ini memperlihatkan bagaimana batas berpindah setiap kali satu batas dinaikkan:

1. Awalnya permintaan mulai ditolak di atas **75 pengguna**, karena \`ThreadsPerChild\` Apache bernilai 64 dan thread-nya habis dipakai koneksi keep-alive.
2. Setelah dinaikkan ke 256, laporan mencatat kapasitas **325 pengguna**.
3. Pada 350 pengguna, jumlah proses \`php-cgi\` mencapai batasnya, yaitu 50.

Angka 325 dan perhitungan 241 di catatan ini menjawab pertanyaan yang berbeda. Angka 325 adalah pengguna yang masih **dilayani tanpa ditolak**. Angka 241 adalah titik ketika **throughput berhenti bertambah**. Untuk janji ke pengguna, yang dipakai adalah angka kedua dikurangi cadangan, yaitu sekitar 169 sampai 193 pengguna serentak.

Laporan menyarankan \`FcgidMaxProcesses\` dinaikkan ke sekitar 80 sambil memantau RAM. Pemantauan mencatat 50 proses memakai rata-rata 1.876 MB dan paling tinggi 2.383 MB, jadi 80 proses butuh kira-kira 2,9 sampai 3,7 GB. RAM yang tersisa saat uji stres paling sedikit 3.967 MB, sehingga tambahan 30 proses (sekitar 1,1 sampai 1,4 GB) masih muat. CPU perlu lebih diperhatikan, karena puncaknya sudah **95,5%**.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap dua server berarti kapasitas dua kali lipat.',
      kenapa: 'Basis data bersama, sesi, dan koordinasi menambah biaya yang tidak ikut berlipat.',
      benar: 'Ukur pada beberapa ukuran, lalu lihat apakah kurvanya mulai melandai.'
    },
    {
      salah: 'Menjanjikan kapasitas di titik patah.',
      kenapa: 'Di sana waktu respons sudah buruk, dan lonjakan sekecil apa pun membuatnya runtuh.',
      benar: 'Janjikan 70 sampai 80% dari throughput yang masih memenuhi target.'
    },
    {
      salah: 'Menaikkan batas konfigurasi tanpa memeriksa RAM dan CPU.',
      kenapa: 'Batas itu sering melindungi server. Terlalu banyak proses membuat server kehabisan memori.',
      benar: 'Hitung kebutuhan memori per proses, naikkan bertahap, dan pantau.'
    },
    {
      salah: 'Meramalkan jauh di luar rentang yang diuji.',
      kenapa: 'Garis lurus dari 50 dan 200 pengguna meramalkan 350 pengguna baik-baik saja, padahal sistem jenuh di sekitar 241.',
      benar: 'Uji sampai melewati beban puncak yang direncanakan.'
    }
  ],

  analogi: `Bayangkan **dapur katering**.

Menambah juru masak dari 1 menjadi 4 hampir melipatempatkan pesanan yang selesai. Dari 4 menjadi 20, mereka mulai berebut kompor (**kontensi**) dan saling bertanya siapa mengerjakan apa (**koherensi**). Dengan 40 orang di dapur yang sama, tidak ada yang bisa bergerak.

Pemilik katering yang bijak mencatat bahwa dapurnya sanggup 500 porsi sehari, lalu hanya menerima pesanan **400**. Saat satu kompor rusak atau ada tambahan tamu, pesanan tetap terkirim. Kalau pesanan terus naik, ia membuka **dapur kedua**, bukan menjejalkan orang ke dapur yang sama.`,

  latihan: [
    'Sebuah program punya 8% bagian serial. Hitung percepatan pada 8 inti dan batas maksimumnya.',
    'Dengan λ = 50, σ = 0,1, dan κ = 0,001, di berapa pekerja throughput mencapai puncak?',
    'Pendaftaran mata kuliah diikuti 3.000 mahasiswa, 20% aktif bersamaan, jeda 5 detik, R = 0,2 detik. Berapa permintaan per detik yang harus disiapkan?',
    'Kamu punya 4 server dan harus tahan kehilangan satu. Berapa utilisasi maksimum setiap server saat normal?'
  ]
});

TOPICS.push({
  id: 'kinerja-diagnosis',
  judul: 'Diagnosis Bottleneck & Profiling',
  kategori: 'kinerja',
  tag: ['bottleneck', 'metode USE', 'profiler', 'sampling', 'flame graph', 'N+1', 'optimasi'],
  ringkas: 'Mencari penyebab lambat secara sistematis: periksa setiap sumber daya dengan metode USE, temukan kode yang memakan waktu dengan profiler, lalu perbaiki bagian yang benar-benar berpengaruh.',

  fungsi: `**Menemukan penyebab sesungguhnya dari sistem yang lambat, bukan menebaknya.**

Terpakai di:

- **Halaman web lambat** — apakah basis data, kode, atau jaringan?
- **Server penuh** — CPU, memori, disk, atau batas konfigurasi?
- **Optimasi program** — fungsi mana yang layak diperbaiki lebih dulu?
- **Laporan insiden** — membedakan gejala dari akar masalah

Tebakan programmer tentang bagian yang lambat sering salah. Ukur dulu.`,

  feynman: {
    inti: `Motormu tarikannya berat. Montir yang buruk langsung mengganti busi karena "biasanya itu". Montir yang baik **memeriksa satu per satu**: bensin, busi, rantai, rem.

Metode **USE** adalah daftar periksa seperti itu. Untuk setiap komponen, ajukan tiga pertanyaan: seberapa **sibuk**? Apakah ada yang **mengantre**? Apakah ada yang **gagal**?

Setelah tahu komponennya, kamu perlu tahu **bagian mana** di kodenya. **Profiler sampling** bekerja seperti orang yang memotret dapur setiap beberapa detik. Kalau 62 dari 100 foto memperlihatkan juru masak sedang mengupas bawang, berarti sekitar 62% waktunya habis di sana. Tidak perlu merekam semuanya.

Terakhir, perbaiki yang **besar**. Mempercepat pekerjaan yang hanya 2% dari waktu tidak akan terasa oleh siapa pun.`,
    istilah: [
      { awam: 'daftar periksa sibuk, antre, gagal', teknis: 'metode USE (Utilization, Saturation, Errors)' },
      { awam: 'memotret dapur berkala', teknis: 'profiler sampling' },
      { awam: 'mencatat setiap masuk dan keluar fungsi', teknis: 'profiler instrumentasi' },
      { awam: 'gambar tumpukan fungsi, makin lebar makin lama', teknis: 'flame graph' },
      { awam: 'bolak-balik ke gudang untuk satu barang', teknis: 'masalah N+1 query' }
    ],
    uji: [
      'Apa bedanya utilisasi dan saturasi?',
      'Kenapa profiler sampling cukup akurat walaupun hanya melihat sesekali?',
      'Kenapa mempercepat fungsi yang memakan 4% waktu sebanyak 10 kali hampir tidak terasa?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menelusuri sistem lambat dari gejala sampai baris kode, lalu membuktikan perbaikannya.',
    alat: ['Pemantau sumber daya (perfmon, htop, vmstat)', 'Profiler bahasa (cProfile, Xdebug, async-profiler)', 'Log query lambat', 'EXPLAIN'],
    langkah: [
      { judul: 'Rumuskan gejalanya',
        isi: `Apa yang lambat, sejak kapan, untuk siapa, dan pada beban berapa? Catat angka awalnya sebagai pembanding.` },
      { judul: 'Jalankan USE untuk setiap sumber daya',
        isi: `CPU, memori, disk, dan jaringan, lalu juga sumber daya **perangkat lunak**: kolam thread, jumlah proses, koneksi basis data, dan kunci.` },
      { judul: 'Profil jalur yang lambat',
        isi: `Jalankan profiler pada permintaan yang mewakili. Cari bagian terbesar, bukan yang paling mudah diperbaiki.` },
      { judul: 'Hitung batas manfaatnya',
        isi: `Pakai hukum Amdahl sebelum mulai bekerja. Kalau hasil terbaiknya hanya 1,04 kali, cari bagian lain.` },
      { judul: 'Ubah satu hal, ukur lagi',
        isi: `Bandingkan dengan angka awal pada beban yang sama. Simpan perubahan hanya kalau terbukti membantu.` }
    ],
    cek: [
      'Ada angka sebelum dan sesudah pada beban yang sama',
      'Sumber daya perangkat lunak ikut diperiksa',
      'Bagian yang dioptimalkan dipilih berdasarkan hasil profil',
      'Akar masalah dibedakan dari gejalanya'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dari gejala ke akar masalah',

  konsep: `
**Metode USE (Brendan Gregg)**

| Sumber daya | Utilisasi | Saturasi | Galat |
|---|---|---|---|
| CPU | persen sibuk | antrean proses siap jalan | jarang |
| Memori | persen terpakai | swap, paging | gagal alokasi |
| Disk | persen sibuk | panjang antrean I/O | galat baca/tulis |
| Kolam thread | terpakai / batas | permintaan menunggu | ditolak |

Utilisasi menjawab "seberapa sibuk", saturasi menjawab "apakah ada pekerjaan yang tertahan". Sumber daya bisa 100% sibuk tanpa saturasi. Sebaliknya, **rata-rata utilisasi yang rendah bisa menyembunyikan lonjakan singkat** yang penuh.

**Dua jenis profiler**

- **Sampling** — mencatat tumpukan pemanggilan secara berkala. Bebannya ringan, cocok untuk produksi. Ketelitiannya bergantung pada jumlah sampel.
- **Instrumentasi** — mencatat setiap masuk dan keluar fungsi. Lengkap, tetapi memperlambat program dan membuat fungsi kecil yang sering dipanggil terlihat lebih mahal dari aslinya.

**Membaca flame graph**

Lebar kotak menunjukkan porsi waktu, dan tumpukannya menunjukkan siapa memanggil siapa. Sumbu mendatarnya **bukan** urutan waktu. Cari dataran lebar di bagian atas tumpukan.

**Waktu CPU dan waktu tunggu**

Profiler CPU tidak melihat waktu yang dihabiskan untuk menunggu basis data, kunci, atau jaringan. Kalau waktu respons tinggi tetapi CPU rendah, masalahnya ada di **waktu tunggu** (off-CPU).

**Pelaku yang sering muncul**

- masalah **N+1**: satu query untuk daftar, lalu satu query lagi untuk setiap barisnya
- indeks yang tidak ada, sehingga seluruh tabel dibaca
- pekerjaan berat di dalam permintaan, padahal bisa dikerjakan di latar belakang
- batas konfigurasi bawaan yang terlalu kecil
`,

  logicSyntax: [
    {
      bahasa: 'php',
      kode: String.raw`// N+1: 1 query daftar + 1 query untuk setiap artikel
$artikel = Article::all();
foreach ($artikel as $a) {
    echo $a->category->name;
}

// Eager loading: 2 query, berapa pun jumlah artikelnya
$artikel = Article::with('category')->get();`,
      penjelasan: `
**Bagian 1** menerapkan USE pada angka pemantauan uji stres sungguhan. CPU rata-rata 55,5% terlihat longgar, tetapi puncaknya 95,5%. Yang benar-benar menyentuh batas adalah jumlah proses \`php-cgi\`, 50 dari 50. Basis datanya santai.

**Bagian 2**: angka porsi waktunya tiruan. Dengan 1.000 sampel, tebakan profiler sudah meleset kurang dari 1 poin persen. Dengan 10.000 sampel hasilnya sama sampai satu desimal.

**Bagian 3**: halaman daftar berisi 50 item menjalankan 51 query pada pola N+1, dan hanya 2 dengan eager loading.

**Bagian 4**: mempercepat query 10 kali membuat halaman 2,26 kali lebih cepat. Usaha yang sama untuk cache hanya memberi 1,04 kali.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Mendiagnosis bottleneck: metode USE, profiler
# sampling, masalah N+1, dan Amdahl untuk memilih
# bagian yang layak dioptimalkan.
# ============================================
import random

random.seed(5)

print("1) Metode USE: Utilization, Saturation, Errors")
# ringkasan pemantauan saat uji stres (angka nyata dari perfmon)
SUMBER = [
    # nama, utilisasi, tanda saturasi, galat
    ("CPU host", "rata 55,5%, puncak 95,5%", "puncak hampir penuh", "-"),
    ("RAM host", "tersedia min 3.967 MB", "tidak ada", "-"),
    ("proses php-cgi", "50 dari batas 50", "permintaan menunggu", "0%"),
    ("mysqld", "CPU rata 3,3%", "tidak ada", "-"),
]
for nama, u, s, e in SUMBER:
    print(f"  {nama:<14} U: {u}")
    print(f"  {'':<14} S: {s}; E: {e}")

print("\n2) Profiler sampling: menebak dari 'foto' berkala")
# waktu sesungguhnya per fungsi untuk satu halaman (ms)
NYATA = {"query_database": 31.0, "render_view": 12.0,
         "baca_cache": 2.0, "middleware": 4.0, "lainnya": 1.0}
total = sum(NYATA.values())
for jarak in (10.0, 1.0):
    hitung = dict.fromkeys(NYATA, 0)
    for _ in range(200):                      # 200 halaman
        t = random.uniform(0, jarak)          # sampel pertama acak
        while t < total:
            batas = 0.0
            for f, d in NYATA.items():
                batas += d
                if t < batas:
                    hitung[f] += 1
                    break
            t += jarak
    n = sum(hitung.values())
    print(f"  sampel tiap {jarak:4.1f} ms ({n:5} sampel):")
    for f in NYATA:
        print(f"    {f:<15} nyata {NYATA[f] / total:5.1%}"
              f"  tebakan {hitung[f] / n:5.1%}")

print("\n3) Masalah N+1: jumlah query per halaman daftar")
for n in (10, 20, 50):
    print(f"  {n:2} item: N+1 = {1 + n:2} query,"
          f" dengan eager loading = 2 query")

print("\n4) Amdahl untuk optimasi: percepat bagian mana?")
for f, d in NYATA.items():
    sisa = total - d + d / 10                 # bagian itu 10x lebih cepat
    print(f"  {f:<15} 10x lebih cepat -> halaman {total:4.1f} ->"
          f" {sisa:4.1f} ms ({total / sisa:4.2f}x)")`
  },

  output: `1) Metode USE: Utilization, Saturation, Errors
  CPU host       U: rata 55,5%, puncak 95,5%
                 S: puncak hampir penuh; E: -
  RAM host       U: tersedia min 3.967 MB
                 S: tidak ada; E: -
  proses php-cgi U: 50 dari batas 50
                 S: permintaan menunggu; E: 0%
  mysqld         U: CPU rata 3,3%
                 S: tidak ada; E: -

2) Profiler sampling: menebak dari 'foto' berkala
  sampel tiap 10.0 ms ( 1000 sampel):
    query_database  nyata 62.0%  tebakan 61.9%
    render_view     nyata 24.0%  tebakan 23.4%
    baca_cache      nyata  4.0%  tebakan  3.8%
    middleware      nyata  8.0%  tebakan  8.1%
    lainnya         nyata  2.0%  tebakan  2.8%
  sampel tiap  1.0 ms (10000 sampel):
    query_database  nyata 62.0%  tebakan 62.0%
    render_view     nyata 24.0%  tebakan 24.0%
    baca_cache      nyata  4.0%  tebakan  4.0%
    middleware      nyata  8.0%  tebakan  8.0%
    lainnya         nyata  2.0%  tebakan  2.0%

3) Masalah N+1: jumlah query per halaman daftar
  10 item: N+1 = 11 query, dengan eager loading = 2 query
  20 item: N+1 = 21 query, dengan eager loading = 2 query
  50 item: N+1 = 51 query, dengan eager loading = 2 query

4) Amdahl untuk optimasi: percepat bagian mana?
  query_database  10x lebih cepat -> halaman 50.0 -> 22.1 ms (2.26x)
  render_view     10x lebih cepat -> halaman 50.0 -> 39.2 ms (1.28x)
  baca_cache      10x lebih cepat -> halaman 50.0 -> 48.2 ms (1.04x)
  middleware      10x lebih cepat -> halaman 50.0 -> 46.4 ms (1.08x)
  lainnya         10x lebih cepat -> halaman 50.0 -> 49.1 ms (1.02x)`,

  proyek: [
    {
      nama: 'GTAVerse: menelusuri uji stres dengan USE (proyek UKPL kelompok)',
      isi: `Kelompok memantau sumber daya selama uji beban, sehingga metode USE bisa diterapkan tanpa menjalankan ulang apa pun:

| Sumber daya | 200 pengguna | 350 pengguna | Kesimpulan |
|---|---|---|---|
| CPU laptop | rata 32,8%, puncak 81,4% | rata 55,5%, puncak 95,5% | sempat hampir penuh |
| RAM tersedia | min 4.203 MB | min 3.967 MB | longgar |
| proses \`php-cgi\` | 15 | **50 (batas)** | menyentuh batas |
| CPU \`mysqld\` | rata 2,1% | rata 3,3% | bukan CPU basis data |

Penelusuran laporannya juga rapi. Waktu membuka koneksi paling lama 11 ms pada permintaan yang lambat, jadi jaringan dan thread Apache **dicoret** dari daftar tersangka. Itu cara kerja yang benar: menyingkirkan kemungkinan satu per satu dengan bukti.

Satu langkah yang belum dilakukan adalah melihat **apa yang dikerjakan ke-50 proses itu** selama belasan detik. CPU \`mysqld\` yang rendah belum membebaskan basis data sepenuhnya, karena query yang menunggu kunci tidak memakai CPU. Laporan proyek ini sendiri pernah mencatat deadlock saat pembersihan sesi. Langkah lanjutannya: nyalakan log query lambat dan catat waktu mulai serta selesai setiap permintaan di Laravel, lalu cocokkan dengan 1.762 permintaan yang lambat.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Langsung mengoptimalkan kode yang "kelihatannya lambat".',
      kenapa: 'Tebakan sering keliru, dan waktu habis di bagian yang tidak berpengaruh.',
      benar: 'Profil dulu, lalu hitung manfaat terbaiknya dengan hukum Amdahl.'
    },
    {
      salah: 'Menyimpulkan CPU aman dari angka rata-rata.',
      kenapa: 'Rata-rata 55% bisa menyembunyikan lonjakan 95% yang justru menyebabkan antrean.',
      benar: 'Lihat puncaknya, dan pakai selang pengamatan yang pendek.'
    },
    {
      salah: 'Hanya memeriksa perangkat keras.',
      kenapa: 'Batas perangkat lunak seperti jumlah proses atau koneksi bisa habis saat CPU dan RAM masih longgar.',
      benar: 'Masukkan kolam thread, proses, koneksi, dan kunci ke daftar USE.'
    },
    {
      salah: 'Menganggap basis data tidak bersalah karena CPU-nya rendah.',
      kenapa: 'Query yang menunggu kunci atau disk tidak memakai CPU.',
      benar: 'Periksa log query lambat dan daftar kunci yang sedang ditunggu.'
    }
  ],

  analogi: `Bayangkan **dokter** yang memeriksa pasien demam.

Dokter tidak langsung memberi obat penurun panas lalu pulang. Demam hanya **gejala**. Ia memeriksa secara berurutan: tenggorokan, paru-paru, darah. Itulah **metode USE**.

Kalau hasil darahnya mencurigakan, ia memakai alat yang lebih teliti untuk melihat bagian itu saja. Itulah **profiler**.

Setelah obat diberikan, dokter **mengukur suhu lagi**. Kalau tidak turun, diagnosisnya salah dan obatnya dihentikan. Menaikkan batas konfigurasi tanpa mengukur ulang sama seperti menambah dosis tanpa memeriksa pasiennya.`,

  latihan: [
    'Buat tabel USE untuk laptopmu sendiri saat menjalankan aplikasi terberat yang kamu pakai.',
    'Sebuah permintaan memakan 800 ms, 600 ms di antaranya menunggu API luar. Berapa percepatan terbaik jika kodemu dibuat 10 kali lebih cepat?',
    'Cari pola N+1 di salah satu proyek Laravel-mu dan hitung jumlah query sebelum dan sesudah eager loading.',
    'Kenapa profiler instrumentasi bisa membuat fungsi kecil terlihat lebih mahal dari kenyataannya?'
  ]
});

TOPICS.push({
  id: 'kinerja-keandalan',
  judul: 'Gustafson, Keandalan, M/G/1 & Jaringan Antrean',
  kategori: 'kinerja',
  tag: [
    'hukum Gustafson',
    'MTBF',
    'MTTR',
    'availability',
    'M/G/1',
    'Pollaczek-Khinchine',
    'jaringan antrean',
    'MVA'
  ],
  ringkas: 'Mempercepat dengan memperbesar masalah, menghitung peluang sistem tetap hidup, dan antrean yang lebih mirip dunia nyata.',
  fungsi: `**Melengkapi Amdahl dan M/M/1 dengan versi yang asumsinya lebih dekat ke kenyataan.**

- Amdahl menganggap ukuran masalah tetap. **Gustafson** tidak.
- M/M/1 menganggap lama layanan acak secara khusus. **M/G/1** menerima bentuk apa pun.
- Satu antrean jarang berdiri sendiri. **Jaringan antrean** menyambungkan CPU, disk, dan basis data.
- Sistem yang cepat tetapi sering mati tetap buruk. Di situlah **keandalan** dihitung.

Terpakai di:

- **Komputasi ilmiah** — cuaca dan simulasi memakai mesin lebih banyak untuk hasil lebih teliti
- **SLA** — menghitung ketersediaan dari komponennya
- **Perencanaan kapasitas** — menebak komponen mana yang jenuh duluan`,
  feynman: {
    inti: `**Amdahl**: mengecat satu pagar. Menambah orang ada batasnya, karena semua tetap menunggu catnya dibuka.

**Gustafson**: kalau dapat sepuluh orang, siapa yang masih mengecat satu pagar? Kamu akan mengecat **sepuluh pagar**.

**M/G/1**: antrean di kasir. Rata-rata dua menit per orang, tetapi sesekali ada yang membawa tiga troli. Yang membuat antrean panjang bukan rata-ratanya, melainkan **ketidakteraturannya**.

**Keandalan**: lampu hias yang disambung seri mati semua kalau satu putus. Yang paralel tidak.`,
    istilah: [
      {
        awam: 'sepuluh orang, sepuluh pagar',
        teknis: 'hukum Gustafson'
      },
      {
        awam: 'rata-rata umur sebelum rusak',
        teknis: 'MTBF'
      },
      {
        awam: 'rata-rata lama perbaikan',
        teknis: 'MTTR'
      },
      {
        awam: 'sesekali tiga troli',
        teknis: 'ragam waktu layanan'
      },
      {
        awam: 'beberapa loket yang bersambung',
        teknis: 'jaringan antrean'
      }
    ],
    uji: [
      'Kenapa Amdahl dan Gustafson tidak saling bertentangan?',
      'Apa yang lebih murah: menaikkan MTBF dua kali atau memangkas MTTR separuh?',
      'Kenapa dua sistem dengan utilisasi sama bisa punya waktu tunggu berbeda jauh?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung ketersediaan susunan seri dan paralel, dan menemukan komponen yang jenuh lebih dulu.',
    alat: [
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Bandingkan dua hukum',
        isi: 'Bagian serial 5%, prosesor 10, 100, dan 1000. Tulis keduanya berdampingan.'
      },
      {
        judul: 'Gambar susunan sistemmu',
        isi: 'Mana yang seri (semuanya harus hidup) dan mana yang paralel (cukup satu)?'
      },
      {
        judul: 'Hitung ketersediaannya',
        isi: 'Seri dikalikan. Paralel: satu dikurangi peluang semuanya mati.'
      },
      {
        judul: 'Ukur ragam waktu layanan',
        isi: 'Catat 30 lama permintaan. Hitung rata-rata dan simpangan bakunya.'
      },
      {
        judul: 'Masukkan ke rumus Pollaczek-Khinchine',
        isi: 'Bandingkan dengan M/M/1.'
      },
      {
        judul: 'Jalankan MVA',
        isi: 'Naikkan jumlah pengguna sampai throughput-nya berhenti naik. Komponen mana yang 100%?'
      }
    ],
    cek: [
      'Kamu bisa menyebut asumsi tiap hukum',
      'Hitungan M/G/1 cocok dengan simulasi',
      'Titik jenuh hasil MVA sesuai komponen dengan beban terbesar'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Amdahl dan Gustafson** (s = bagian serial, N = prosesor)

| | Rumus | Yang tetap |
|---|---|---|
| Amdahl | 1 / (s + (1 − s)/N) | ukuran masalah |
| Gustafson | s + (1 − s)·N | waktu pengerjaan |

**Ketersediaan**

\`A = MTBF / (MTBF + MTTR)\`

- Seri: A₁ × A₂ × ...
- Paralel: 1 − (1 − A₁)(1 − A₂)...

Rumus paralel menganggap kegagalannya **tidak saling berhubungan**. Dua peladen di satu stopkontak melanggar anggapan itu.

**M/G/1: rumus Pollaczek-Khinchine**

\`Wq = ρ·S/(1 − ρ) × (1 + Cv²)/2\`

Cv adalah simpangan baku dibagi rata-rata.

| Layanan | Cv | Dibanding M/M/1 |
|---|---|---|
| Selalu sama lama | 0 | setengahnya |
| Eksponensial | 1 | sama |
| Sesekali sangat lama | 3 | lima kali |

**Notasi Kendall**: A/B/c, yaitu pola kedatangan, pola layanan, dan jumlah pelayan. M acak, D tetap, G umum.

**Jaringan antrean tertutup dan MVA**

*Mean Value Analysis* menghitung dari 1 pengguna, lalu 2, dan seterusnya. Gagasannya: pengguna ke-n yang tiba melihat antrean seperti saat hanya ada n − 1 pengguna.

Batas throughput ditentukan komponen dengan **permintaan layanan terbesar**. Mempercepat yang lain hampir tidak terasa.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def tersedia(mtbf, mttr):
    return mtbf / (mtbf + mttr)

a = tersedia(1000, 10)
print("satu peladen  : %.3f%%" % (a * 100))
print("MTBF dua kali : %.3f%%" % (tersedia(2000, 10) * 100))
print("MTTR separuh  : %.3f%%" % (tersedia(1000, 5) * 100))
print("dua peladen   : %.4f%%" % ((1 - (1 - a) ** 2) * 100))`,
      penjelasan: `Baris kedua dan ketiga **persis sama**. Yang menentukan hanya perbandingannya.

Tetapi harganya beda. Membuat perangkat dua kali lebih awet itu mahal. Memangkas perbaikan dari 10 jam menjadi 5 jam sering cukup dengan panduan tertulis, pemantauan, dan suku cadang di lemari.

Dua peladen biasa mengalahkan satu peladen yang sangat bagus, asalkan peralihannya otomatis.`
    }
  ],
  kode: {
    python: String.raw`import random
random.seed(5)

print("== Bagian serial 5% ==")
print("prosesor  Amdahl  Gustafson")
for N in (10, 100, 1000):
    print("%8d %7.1f %10.1f" % (N, 1 / (0.05 + 0.95 / N), 0.05 + 0.95 * N))

# ---------- M/G/1: rumus lawan simulasi ----------
def simulasi(layanan, lam, n=400000):
    """Rumus Lindley: tunggu berikutnya = max(0, tunggu + layanan - jarak kedatangan)."""
    w = total = 0.0
    for _ in range(n):
        total += w
        w = max(0.0, w + layanan() - random.expovariate(lam))
    return total / n

print("\n== Tunggu rata-rata, layanan rata-rata 1 detik, utilisasi 80% ==")
def troli():
    return 10.0 if random.random() < 0.05 else 0.5263157894736842
for nama, f, cv2 in (("selalu 1 detik", lambda: 1.0, 0), ("eksponensial", lambda: random.expovariate(1), 1),
                     ("5% sangat lama", troli, 0.05 * 100 + 0.95 * 0.5263157894736842 ** 2 - 1)):
    rumus = 0.8 / 0.2 * (1 + cv2) / 2
    print("%-15s rumus %5.2f  simulasi %5.2f" % (nama, rumus, simulasi(f, 0.8)))

# ---------- MVA ----------
D = {"CPU": 0.010, "disk": 0.030, "basis data": 0.020}      # detik per permintaan
Z = 1.0                                                      # waktu berpikir pengguna
def mva(D, maks):
    Q, hasil = {k: 0.0 for k in D}, {}
    for n in range(1, maks + 1):
        R = {k: D[k] * (1 + Q[k]) for k in D}
        X = n / (Z + sum(R.values()))
        Q = {k: X * R[k] for k in D}
        hasil[n] = (X, sum(R.values()), {k: X * D[k] for k in D})
    return hasil
print("\n== MVA: disk paling berat (30 ms) ==")
h = mva(D, 120)
print("pengguna  permintaan/dtk  respons(ms)  disk sibuk")
for n in (1, 20, 40, 80, 120):
    X, R, U = h[n]
    print("%8d %15.1f %12.0f %10.0f%%" % (n, X, R * 1000, U["disk"] * 100))
for nama, beda in (("CPU dua kali cepat", {"CPU": 0.005}), ("disk dua kali cepat", {"disk": 0.015})):
    print("%-20s -> 120 pengguna: %.1f permintaan/dtk" % (nama, mva({**D, **beda}, 120)[120][0]))`
  },
  output: `== Bagian serial 5% ==
prosesor  Amdahl  Gustafson
      10     6.9        9.6
     100    16.8       95.0
    1000    19.6      950.0

== Tunggu rata-rata, layanan rata-rata 1 detik, utilisasi 80% ==
selalu 1 detik  rumus  2.00  simulasi  2.00
eksponensial    rumus  4.00  simulasi  4.02
5% sangat lama  rumus 10.53  simulasi 10.35

== MVA: disk paling berat (30 ms) ==
pengguna  permintaan/dtk  respons(ms)  disk sibuk
       1             0.9           60          3%
      20            18.2          102         54%
      40            31.3          278         94%
      80            33.3         1400        100%
     120            33.3         2600        100%
CPU dua kali cepat   -> 120 pengguna: 33.3 permintaan/dtk
disk dua kali cepat  -> 120 pengguna: 50.0 permintaan/dtk`,
  proyek: [
    {
      nama: 'Tiga jenis uji, satu pertanyaan (GTAVerse, proyek UKPL)',
      isi: `Uji beban kelompokku memakai tiga skenario JMeter dan melaporkan hasil untuk jumlah pengguna tertentu. Dengan MVA, angka dari **beban kecil** saja sudah bisa dipakai menebak titik jenuhnya: ukur berapa milidetik satu permintaan memakai CPU, disk, dan basis data, lalu hitung.

Tebakan itu tidak menggantikan uji beban. Gunanya sebagai pembanding: kalau hasil ujinya jauh lebih buruk daripada hitungan, berarti ada sesuatu di luar model, misalnya kunci basis data.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memakai Amdahl untuk menyimpulkan bahwa seribu prosesor sia-sia.',
      kenapa: 'Kesimpulan itu hanya benar kalau ukuran masalahnya tetap.',
      benar: 'Tanyakan dulu apakah mesin tambahan dipakai untuk lebih cepat atau untuk lebih besar.'
    },
    {
      salah: 'Menghitung dua peladen di rak yang sama sebagai paralel sempurna.',
      kenapa: 'Listrik, jaringan, dan kesalahan konfigurasi mematikan keduanya bersamaan.',
      benar: 'Pisahkan penyebab kegagalannya, lalu hitung bagian bersamanya sebagai seri.'
    },
    {
      salah: 'Hanya melaporkan rata-rata waktu layanan.',
      kenapa: 'Antrean ditentukan juga oleh ragamnya. Dua sistem dengan rata-rata sama bisa berbeda lima kali.',
      benar: 'Laporkan simpangan baku atau persentilnya.'
    }
  ],
  analogi: `Bayangkan loket di puskesmas.

Pendaftaran, dokter, dan apotek adalah **jaringan antrean**. Menambah petugas pendaftaran hanya memindahkan kerumunan ke depan dokter.

Lima menit per pasien terdengar lancar, sampai satu pasien butuh empat puluh menit, dan semua orang di belakangnya ikut menunggu (**M/G/1**). Karena itu ada loket khusus untuk urusan singkat: rata-ratanya tidak berubah, ragamnya yang diperkecil.`,
  latihan: [
    'Hitung ketersediaan: dua peladen web paralel (99%) seri dengan satu basis data (99,5%).',
    'Berapa bagian serial maksimum supaya 64 prosesor memberi percepatan Amdahl minimal 30?',
    'Hitung Wq untuk layanan 2 detik, Cv = 2, utilisasi 70%.',
    'Tambahkan komponen "jaringan 25 ms" ke MVA. Apakah titik jenuhnya berubah?'
  ]
});

TOPICS.push({
  id: 'kinerja-conops',
  judul: 'Misi, ConOps & Arsitektur Kapabilitas Sistem',
  kategori: 'kinerja',
  tag: [
    'misi',
    'ConOps',
    'konsep operasi',
    'kapabilitas',
    'arsitektur sistem',
    'MOE',
    'MOP',
    'TPM',
    'skenario operasional',
    'ketertelusuran',
    'ISO 29148'
  ],
  ringkas: 'Menurunkan tujuan sebuah sistem menjadi skenario, kapabilitas, dan ukuran, supaya angka kinerja yang diukur memang penting.',
  fungsi: `**Sistem yang cepat untuk hal yang salah tidak membantu siapa pun. Ukuran kinerja harus berasal dari misinya.**

Terpakai di:

- **Menentukan apa yang diukur** — waktu respons mana yang penting?
- **Sistem kritis** — ambulans, penerbangan, perbankan
- **Kesepakatan dengan pengguna** — dalam bahasa mereka, sebelum ada rancangan
- **Memilih arsitektur** — membandingkan dua rancangan dengan ukuran yang sama`,
  feynman: {
    inti: `Kamu diminta membeli kendaraan untuk desa.

Kalau langsung ditanya "mau yang 150 tenaga kuda?", tidak ada yang bisa menjawab. Jadi bertanyalah dari atas:

- **Untuk apa?** Membawa orang sakit ke puskesmas sebelum terlambat.
- **Bagaimana sehari-harinya?** Malam, hujan, jalannya sempit, sopirnya bergantian.
- **Jadi harus bisa apa?** Muat satu tandu, sampai dalam 30 menit, bisa menanjak.
- **Baru angkanya.** Lebar maksimal sekian, tenaga minimal sekian.

Cerita sehari-hari itu namanya **ConOps**. Tanpa cerita itu, orang membeli mobil cepat yang tidak muat di jalannya.`,
    istilah: [
      {
        awam: 'untuk apa',
        teknis: 'misi'
      },
      {
        awam: 'cerita sehari-hari',
        teknis: 'ConOps (Concept of Operations)'
      },
      {
        awam: 'harus bisa apa',
        teknis: 'kapabilitas'
      },
      {
        awam: 'apakah orang sakitnya sampai tepat waktu',
        teknis: 'MOE (ukuran keberhasilan misi)'
      },
      {
        awam: 'seberapa cepat mobilnya',
        teknis: 'MOP (ukuran kinerja sistem)'
      }
    ],
    uji: [
      'Kenapa ConOps ditulis dalam bahasa pengguna?',
      'Kenapa MOP yang bagus bisa disertai MOE yang buruk?',
      'Apa yang terjadi kalau sebuah kapabilitas tidak bisa ditelusuri ke misinya?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menulis ConOps satu halaman dan menurunkannya menjadi ukuran kinerja yang bisa diuji.',
    alat: [
      'Satu sistem yang kamu kenal',
      'Kertas',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Tulis misinya dalam satu kalimat',
        isi: 'Siapa, melakukan apa, dan keberhasilannya diukur dengan apa.'
      },
      {
        judul: 'Ceritakan satu hari biasa',
        isi: 'Sebutkan orangnya, tempatnya, dan urutannya.'
      },
      {
        judul: 'Ceritakan satu hari buruk',
        isi: 'Jaringan putus, orangnya baru, jumlahnya tiga kali lipat.'
      },
      {
        judul: 'Tarik kapabilitasnya',
        isi: '"Sistem harus mampu ..." dari setiap kejadian.'
      },
      {
        judul: 'Tetapkan ukurannya',
        isi: 'MOE untuk misinya, MOP untuk sistemnya.'
      },
      {
        judul: 'Periksa ketertelusurannya',
        isi: 'Setiap ukuran punya asal, setiap misi punya ukuran.'
      }
    ],
    cek: [
      'Pengguna membaca ConOps-nya dan berkata "ya, begitu"',
      'Tidak ada ukuran yang tidak bisa dijelaskan alasannya'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Dari misi ke ukuran**

| Tingkat | Pertanyaan | Contoh layanan ambulans |
|---|---|---|
| Misi | kenapa sistem ini ada? | pasien gawat tertolong tepat waktu |
| ConOps | bagaimana dipakai? | penelepon, petugas, sopir, rumah sakit |
| Kapabilitas | harus mampu apa? | menemukan ambulans terdekat |
| MOE | misinya tercapai? | 90 persen pasien dijangkau dalam 15 menit |
| MOP | sistemnya bekerja seberapa baik? | ambulans ditentukan dalam 5 detik |
| TPM | sesuai rencana selama dibangun? | waktu pencarian di prototipe |

MOE tidak menyebut teknologinya. MOP menyebut.

**Isi ConOps**

1. Keadaan sekarang dan masalahnya
2. Alasan perubahan
3. Konsep sistem yang diusulkan, termasuk siapa saja yang terlibat
4. Lingkungan dan batasannya
5. **Skenario operasional**: hari biasa, hari sibuk, dan saat ada kegagalan
6. Dampaknya terhadap orang dan organisasi
7. Keterbatasan dan alternatifnya

Standar lamanya **IEEE 1362**. Sekarang pokok bahasannya berada di **ISO/IEC/IEEE 29148** tentang rekayasa kebutuhan.

**Arsitektur** menjawab bagaimana kapabilitas dibagi ke bagian-bagian sistem. Tiga sudut pandang yang berguna:

- **Operasional**: orang, kegiatan, pertukaran informasi
- **Fungsional**: apa yang dikerjakan, tanpa menyebut alatnya
- **Fisik**: server, jaringan, perangkat

**Anggaran kinerja**: batas waktu untuk seluruh alur dibagi ke setiap bagian. Kalau satu bagian butuh lebih, bagian lain harus menghemat.

**Ketertelusuran** diperiksa dua arah. Kapabilitas tanpa misi adalah fitur yang tidak diminta. Misi tanpa ukuran adalah harapan.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `anggaran = {"terima panggilan": 45, "tentukan ambulans": 5, "awak berangkat": 60, "perjalanan": 720}   # detik
batas = 15 * 60
print("terpakai", sum(anggaran.values()), "dari", batas, "detik, sisa", batas - sum(anggaran.values()))
for nama, d in anggaran.items():
    print(f"  {nama:<19}{d / batas:>4.0%}  dipercepat dua kali: hemat {d / 2:.1f} detik")`,
      penjelasan: `Mempercepat perangkat lunaknya dua kali lipat hanya menghemat **2,5 detik**. Menempatkan ambulans lebih dekat menghemat beberapa menit.

Ini hukum Amdahl dalam bentuk lain. Tanpa melihat misinya, tim perangkat lunak bisa menghabiskan sebulan untuk 2,5 detik itu.`
    },
    {
      bahasa: 'python',
      kode: `MISI = {"M1": "pasien dijangkau tepat waktu", "M2": "tidak ada panggilan yang hilang"}
KAP = {"K1 cari ambulans terdekat": "M1", "K2 rute hindari macet": "M1", "K3 tema gelap": None}
UKUR = {"K1 cari ambulans terdekat": "di bawah 5 detik"}

print("tanpa misi  :", [k for k, m in KAP.items() if m is None])
print("tanpa ukuran:", [k for k, m in KAP.items() if m and k not in UKUR])
print("misi yang belum didukung:", [MISI[m] for m in MISI if m not in KAP.values()])`,
      penjelasan: 'Baris terakhir yang paling penting. Ada misi yang tidak didukung kapabilitas apa pun, dan itu tidak akan terlihat dari daftar fitur yang panjang.'
    }
  ],
  kode: {
    python: `import random
from math import hypot

def hari(ambulans, panggilan_per_jam, putus=0.0, detik_cari=5, benih=7, jam=24 * 30):
    """Mengembalikan MOE: bagian pasien yang dijangkau dalam 15 menit."""
    acak = random.Random(benih)
    bebas = [0.0] * len(ambulans)
    t, tepat, n = 0.0, 0, 0
    while True:
        t += acak.expovariate(panggilan_per_jam) * 60          # menit
        if t > jam * 60: return tepat / n
        x, y = acak.uniform(0, 20), acak.uniform(0, 20)        # wilayah 20 x 20 km
        terima = 0.75 + detik_cari / 60 + (6 if acak.random() < putus else 0)
        tiba = [max(b, t + terima) + 1 + hypot(x - a, y - c) * 1.3 / 45 * 60 for b, (a, c) in zip(bebas, ambulans)]
        i = min(range(len(tiba)), key=tiba.__getitem__)
        tepat += tiba[i] - t <= 15
        bebas[i] = tiba[i] + 40
        n += 1

SATU_POS = [(10, 10)] * 4
TERSEBAR = [(5, 5), (15, 5), (5, 15), (15, 15)]
print("Bagian pasien yang dijangkau dalam 15 menit (sasaran 90%)")
print(f"{'skenario':<34}{'satu pos':>9}{'tersebar':>10}")
for nama, kw in (("hari biasa, 1 panggilan/jam", dict(panggilan_per_jam=1)),
                 ("hari sibuk, 3 panggilan/jam", dict(panggilan_per_jam=3)),
                 ("jaringan sering putus (30%)", dict(panggilan_per_jam=1, putus=0.3)),
                 ("pencarian 10 kali lebih cepat", dict(panggilan_per_jam=1, detik_cari=0.5))):
    print(f"{nama:<34}{hari(SATU_POS, **kw):>9.0%}{hari(TERSEBAR, **kw):>10.0%}")`
  },
  output: `Bagian pasien yang dijangkau dalam 15 menit (sasaran 90%)
skenario                           satu pos  tersebar
hari biasa, 1 panggilan/jam             42%       85%
hari sibuk, 3 panggilan/jam             29%       43%
jaringan sering putus (30%)             32%       72%
pencarian 10 kali lebih cepat           43%       85%`,
  proyek: [
    {
      nama: 'Yang harus dipercepat bukan programnya (percobaan untuk catatan ini)',
      isi: `Simulasi di contoh kode rekaan: empat ambulans di wilayah 20 × 20 km selama 30 hari. Membuat pencariannya **sepuluh kali lebih cepat** hampir tidak mengubah MOE-nya. Menyebar pos ambulansnya mengubahnya jauh lebih besar, tanpa satu baris kode pun.

Skenario hari sibuk dan jaringan putus ada di tabel karena ConOps memintanya. Pada hari biasa, rancangan yang tersebar mencapai 85 persen, tinggal sedikit lagi menuju sasaran. Pada hari sibuk ia jatuh ke 43 persen. Jadi empat ambulans tidak cukup, dan itu tidak akan terlihat kalau yang diuji hanya hari biasa.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memulai dari daftar fitur.',
      kenapa: 'Tidak ada cara menilai mana yang penting.',
      benar: 'Mulai dari misi dan skenario, lalu tarik kapabilitasnya.'
    },
    {
      salah: 'Melaporkan MOP sebagai bukti misi berhasil.',
      kenapa: 'Server merespons 20 ms, tetapi pasiennya tetap terlambat.',
      benar: 'Laporkan MOE lebih dulu, dan pakai MOP untuk menjelaskannya.'
    },
    {
      salah: 'Menulis ConOps hanya untuk hari yang lancar.',
      kenapa: 'Kebutuhan seperti mode luring dan antrean darurat tidak pernah muncul.',
      benar: 'Tulis minimal satu skenario gagal dan satu skenario sibuk.'
    }
  ],
  analogi: `Merencanakan mendaki gunung.

Misinya melihat matahari terbit lalu pulang dengan selamat. **ConOps** adalah cerita perjalanannya, termasuk kalau hujan. **Kapabilitas**: tetap hangat, tetap terang, tetap punya air. **MOP**: jaketnya tahan air sekian milimeter. Orang yang mulai dari toko alat akan pulang membawa jaket mahal tanpa senter.`,
  latihan: [
    'Tulis misi satu kalimat untuk sistem antrean rumah sakit, lengkap dengan MOE-nya.',
    'Golongkan menjadi MOE atau MOP: waktu muat 1 detik, 95 persen mahasiswa selesai mengisi KRS di hari pertama, 500 transaksi per detik, keluhan turun setengahnya.',
    'Tulis tiga skenario ConOps untuk aplikasi kasir: hari biasa, hari sibuk, dan internet mati.',
    'Alur punya batas 2 detik: gateway 100 ms, layanan 400 ms, basis data 900 ms, tampilan 800 ms. Apakah muat? Bagian mana yang dipangkas?',
    'Buat matriks ketertelusuran untuk tugas besarmu, lalu sebutkan fitur yang tidak punya misi.'
  ]
});
