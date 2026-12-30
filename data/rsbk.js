/* ============================================================
   rsbk.js — materi Rekayasa Sistem Berbasis Komputer
   (Teknik Komputer semester 6)

   Mata kuliah ini TIDAK ada di Informatika. Rekayasa Perangkat
   LUNAK sudah ditulis di rpl.js; di sini yang direkayasa adalah
   gabungan perangkat keras, perangkat lunak, manusia, dan
   lingkungannya. Pokok bahasannya mengikuti silabus Teknik
   Komputer Undip (2020 dan 2024) dan UB (2024), dengan rujukan:

     - INCOSE, "Systems Engineering Handbook"
     - NASA, "Systems Engineering Handbook"
     - Sommerville, "Software Engineering" (bagian sistem kritis)
     - ISO/IEC/IEEE 15288 (siklus hidup sistem) dan IEC 61508
       (keselamatan fungsional), hanya diringkas

   Bagian proyek yang belum pernah dikerjakan ditulis apa adanya
   sebagai percobaan untuk catatan ini.
   ============================================================ */

TOPICS.push({
  id: 'rsbk-siklus',
  judul: 'Siklus Hidup Sistem & V-Model',
  kategori: 'rsbk',
  tag: ['rekayasa sistem', 'siklus hidup', 'V-model', 'purwarupa', 'jadwal', 'jalur kritis', 'biaya perubahan'],
  ringkas: 'Perangkat lunak bisa diperbaiki malam ini. Papan sirkuit yang salah menunggu tiga minggu. Urutan kerja menjadi penting.',

  fungsi: `**Menyusun urutan kerja untuk sesuatu yang terdiri dari papan, kode, casing, dan manusia, supaya semuanya bertemu di waktu yang tepat.**

Terpakai di:

- **Alat elektronik**: papan, firmware, casing, dan aplikasinya
- **Tugas akhir** yang memakai perangkat keras
- **Mobil, satelit, alat medis**
- **Pemasangan sistem** di pabrik atau rumah sakit`,

  feynman: {
    inti: `Membangun rumah dan menulis cerita sama-sama bisa salah. Bedanya, kalimat yang salah tinggal dihapus. Pondasi yang salah harus dibongkar.

Alat elektronik adalah campuran keduanya. Kodenya seperti cerita, papan dan casingnya seperti pondasi. Memesan papan butuh dua atau tiga minggu. Kalau baru setelah papannya datang kamu sadar kaki sensornya tertukar, kamu menunggu tiga minggu **lagi**.

Karena itu ada satu kebiasaan yang memisahkan proyek yang selesai dari yang tidak: saat menulis **apa yang diinginkan**, tulis sekalian **bagaimana nanti membuktikannya**. Kalau digambar, sisi kiri menurun dari keinginan ke rincian, sisi kanan naik dari pengujian bagian ke pengujian keseluruhan. Bentuknya huruf **V**.`,
    istilah: [
      { awam: 'dari gagasan sampai alatnya dibuang', teknis: 'siklus hidup' },
      { awam: 'setiap tahap rancangan punya pasangan ujinya', teknis: 'V-model' },
      { awam: 'kegiatan yang tidak boleh terlambat', teknis: 'jalur kritis' },
      { awam: 'menguji gagasan yang paling meragukan dulu', teknis: 'purwarupa berbasis risiko' },
      { awam: 'dari pesan sampai barang datang', teknis: 'lead time' }
    ],
    uji: [
      'Kenapa uji penerimaan dirancang di awal, bukan di akhir?',
      'Kenapa Scrum dua mingguan sulit dipakai untuk papan sirkuit?',
      'Apa yang harus dibuat paling dulu: yang paling mudah atau yang paling meragukan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun rencana untuk alat kecil dari gagasan sampai dipakai, menemukan jalur kritisnya, dan menaruh purwarupa di tempat yang tepat.',
    alat: ['Kertas besar', 'Daftar komponen dengan waktu kirimnya', 'Python'],
    langkah: [
      { judul: 'Tulis tujuan dan pembuktiannya', isi: 'Satu kalimat tujuan, satu kalimat cara mengujinya.' },
      { judul: 'Pecah menjadi papan, kode, mekanik, data', isi: 'Setiap bagian punya pemilik.' },
      { judul: 'Catat yang harus ditunggu', isi: 'Papan, komponen impor, izin, sertifikat.' },
      { judul: 'Cari yang paling meragukan', isi: 'Buat purwarupanya minggu ini, dengan papan coba.' },
      { judul: 'Hitung jalur kritisnya', isi: 'Mulai yang ada di jalur itu lebih dulu.' }
    ],
    cek: [
      'Setiap kebutuhan punya cara uji sebelum papannya dipesan',
      'Ada jatah untuk papan putaran kedua',
      'Kode bisa dikerjakan sebelum papannya datang'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: purwarupa membeli informasi',

  konsep: `
**V-model**

| Turun (merancang) | Naik (membuktikan) |
|---|---|
| Kebutuhan pengguna | Validasi: alat yang benar? |
| Kebutuhan sistem | Uji sistem |
| Arsitektur | Uji integrasi |
| Rancangan rinci | Uji unit dan papan |
| | Pembuatan (di dasar V) |

**Verifikasi**: dibuat dengan benar? **Validasi**: yang dibuat memang yang dibutuhkan?

**Tahap siklus hidup** (ISO/IEC/IEEE 15288): konsep → pengembangan → produksi → pemakaian → dukungan → penghentian. Untuk sistem yang dipakai bertahun-tahun, sebagian besar biayanya jatuh **sesudah** alatnya jadi.

**Biaya memperbaiki** naik di setiap tahap

| Ditemukan saat | Kira-kira |
|---|---|
| Kebutuhan | 1× |
| Rancangan | 3–8× |
| Integrasi | 20–80× |
| Dipakai pelanggan | 30–1.000× |

Angkanya berbeda di setiap penelitian. Arahnya tidak pernah berbeda.

**Model lain**

- **Spiral**: setiap putaran membunuh risiko terbesar dulu
- **Agile untuk kode, bertahap untuk papan**: gabungan yang paling umum. Kode berjalan di papan pengembangan sambil menunggu
- **EVT → DVT → PVT**: uji rekayasa, uji rancangan, uji produksi. Istilah umum di pabrik elektronik

**Jalur kritis**: rantai kegiatan terpanjang. Mempercepat kegiatan di luar jalur ini tidak mempercepat apa pun. Rumusnya ada di Manajemen Proyek Informatika.

**Gerbang** di antara tahap: jangan memesan papan sebelum skemanya diperiksa orang lain, tapak kakinya dicetak 1:1 di kertas, dan komponennya diletakkan di atasnya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def tanpa_purwarupa(p, papan, minggu_kirim):
    return minggu_kirim + p * (minggu_kirim + 1)              # salah: perbaiki seminggu, pesan lagi

def dengan_purwarupa(p, papan, minggu_kirim, minggu_coba=1, tertangkap=0.8):
    sisa = p * (1 - tertangkap)
    return minggu_coba + minggu_kirim + sisa * (minggu_kirim + 1)`,
      penjelasan: `
\`p\` adalah peluang ada yang salah di papan pertama. Untuk rancangan yang belum pernah dibuat, jujur saja: di atas 60%.

Purwarupa di papan coba memakan satu minggu dan terlihat seperti **menunda**. Kalau p kecil (menyalin rancangan yang sudah terbukti), memang benar menunda. Kalau p besar, satu minggu itu membeli peluang untuk tidak kehilangan empat minggu.

Titik impasnya: \`p × tertangkap × (minggu_kirim + 1) > minggu_coba\`. Semakin lama kirimnya, semakin berharga purwarupanya. Pabrik chip menunggu tiga bulan, jadi mereka menyimulasikan berbulan-bulan sebelum memesan.
`
    }
  ],

  kode: {
    python: String.raw`# Jalur kritis alat IoT, nilai purwarupa, biaya terlambat menemukan, dan biaya seumur hidup
import random
random.seed(8)
K = {"kebutuhan & uji terima": (5, []), "skema papan": (6, ["kebutuhan & uji terima"]), "tata letak papan": (5, ["skema papan"]),
     "pabrik papan": (15, ["tata letak papan"]), "rakit": (3, ["pabrik papan"]), "firmware di papan coba": (15, ["kebutuhan & uji terima"]),
     "casing": (12, ["tata letak papan"]), "server & aplikasi": (18, ["kebutuhan & uji terima"]), "integrasi": (8, ["rakit", "firmware di papan coba", "server & aplikasi"]),
     "uji lapangan": (14, ["integrasi", "casing"])}
def jadwal(K):
    s = {}
    for k in K: s[k] = max((s[p] + K[p][0] for p in K[k][1]), default=0)
    akhir = max(s[k] + K[k][0] for k in K); l = {}
    for k in reversed(list(K)): l[k] = min((l[n] for n in K if k in K[n][1]), default=akhir) - K[k][0]
    return s, l, akhir
s, l, akhir = jadwal(K)
print(f"1) Alat IoT selesai dalam {akhir} hari kerja")
for k in K: print(f"   {k:<24} mulai {s[k]:>2}, lama {K[k][0]:>2}, longgar {l[k] - s[k]:>2} {'<- jalur kritis' if l[k] == s[k] else ''}")
for k, h in (("server & aplikasi", 9), ("pabrik papan", 7)):
    K2 = {**K, k: (K[k][0] - h, K[k][1])}; print(f"   mempercepat '{k}' {h} hari: selesai {jadwal(K2)[2]} hari")

print("\n2) Purwarupa seminggu dulu, atau langsung pesan papan (kirim 3 minggu)?")
for p in (0.1, 0.3, 0.6, 0.9): a, b = 3 + p * 4, 1 + 3 + p * .2 * 4; print(f"   peluang salah {p:.0%}: langsung {a:.1f} minggu, purwarupa {b:.1f} minggu -> {'langsung' if a < b else 'purwarupa'}")

T = ["kebutuhan", "rancangan", "pembuatan", "integrasi", "dipakai"]; B = [1, 5, 10, 40, 200]
def proyek(tangkap, n=60):
    total = 0; lolos = 0
    for _ in range(n):
        asal = random.choices(range(3), [0.4, 0.4, 0.2])[0]
        t = next((t for t in range(asal, 4) if random.random() < tangkap[t]), 4); total += B[t]; lolos += t == 4
    return total, lolos
print("\n3) Enam puluh kesalahan: di mana ditemukan menentukan biayanya (rata-rata 300 proyek)")
for nama, c in (("uji hanya di akhir", [0.05, 0.05, 0.2, 0.7]), ("tinjauan rancangan", [0.4, 0.5, 0.3, 0.7]), ("tinjauan + uji unit", [0.4, 0.5, 0.7, 0.8])):
    h = [proyek(c) for _ in range(300)]; print(f"   {nama:<20} biaya {sum(a for a, _ in h) / 300:6.0f}, sampai ke pelanggan {sum(b for _, b in h) / 300:4.1f}")

print("\n4) Biaya 500 alat pemantau selama 5 tahun (juta rupiah)")
def umur(beli, rusak, kunjungan, langganan, bangun): return bangun, 500 * beli / 1000, 500 * 5 * rusak * (kunjungan + beli) / 1000, 500 * 60 * langganan / 1000
for nama, a in (("murah: 250 rb, rusak 15%/th", (250, .15, 300, 5, 150)), ("bagus: 400 rb, rusak 3%/th", (400, .03, 300, 5, 180))):
    b, u, r, g = umur(*a); print(f"   {nama:<29} bangun {b}, alat {u:.0f}, perbaikan {r:.0f}, data {g:.0f} = {b + u + r + g:.0f}")`
  },

  output: `1) Alat IoT selesai dalam 56 hari kerja
   kebutuhan & uji terima   mulai  0, lama  5, longgar  0 <- jalur kritis
   skema papan              mulai  5, lama  6, longgar  0 <- jalur kritis
   tata letak papan         mulai 11, lama  5, longgar  0 <- jalur kritis
   pabrik papan             mulai 16, lama 15, longgar  0 <- jalur kritis
   rakit                    mulai 31, lama  3, longgar  0 <- jalur kritis
   firmware di papan coba   mulai  5, lama 15, longgar 14 
   casing                   mulai 16, lama 12, longgar 14 
   server & aplikasi        mulai  5, lama 18, longgar 11 
   integrasi                mulai 34, lama  8, longgar  0 <- jalur kritis
   uji lapangan             mulai 42, lama 14, longgar  0 <- jalur kritis
   mempercepat 'server & aplikasi' 9 hari: selesai 56 hari
   mempercepat 'pabrik papan' 7 hari: selesai 49 hari

2) Purwarupa seminggu dulu, atau langsung pesan papan (kirim 3 minggu)?
   peluang salah 10%: langsung 3.4 minggu, purwarupa 4.1 minggu -> langsung
   peluang salah 30%: langsung 4.2 minggu, purwarupa 4.2 minggu -> langsung
   peluang salah 60%: langsung 5.4 minggu, purwarupa 4.5 minggu -> purwarupa
   peluang salah 90%: langsung 6.6 minggu, purwarupa 4.7 minggu -> purwarupa

3) Enam puluh kesalahan: di mana ditemukan menentukan biayanya (rata-rata 300 proyek)
   uji hanya di akhir   biaya   4090, sampai ke pelanggan 13.5
   tinjauan rancangan   biaya   2074, sampai ke pelanggan  6.3
   tinjauan + uji unit  biaya    993, sampai ke pelanggan  1.8

4) Biaya 500 alat pemantau selama 5 tahun (juta rupiah)
   murah: 250 rb, rusak 15%/th   bangun 150, alat 125, perbaikan 206, data 150 = 631
   bagus: 400 rb, rusak 3%/th    bangun 180, alat 200, perbaikan 52, data 150 = 582`,

  proyek: [
    {
      nama: 'Yang tidak masuk 83 hari-orang (rencana aplikasi laundry)',
      isi: `Rencana aplikasi laundry menaksir pengerjaannya **83 hari-orang**, dan infrastrukturnya **Rp1.892.000 per tahun**. Angka kedua itu menunjukkan bahwa biaya **sesudah** aplikasinya jadi sudah dipikirkan. Itu bagian siklus hidup yang paling sering dilupakan.

Dengan kacamata halaman ini, daftarnya masih bisa ditambah: siapa yang memperbarui kerangka kerjanya setiap tahun, siapa yang menjawab saat WhatsApp API berubah, dan bagaimana datanya dipindahkan kalau usahanya berganti aplikasi. Itu tahap **dukungan** dan **penghentian**.

Beruntungnya, proyek itu murni perangkat lunak. Kesalahan di kebutuhan bisa diperbaiki dengan menulis ulang satu halaman. Seandainya ada timbangan digital dan pencetak label yang harus dirancang sendiri, urutan V-model berubah dari kebiasaan baik menjadi keharusan.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memesan papan supaya "ada kemajuan".', kenapa: 'Papan yang salah menghabiskan tiga minggu berikutnya.', benar: 'Buktikan bagian yang meragukan di papan coba dulu.' },
    { salah: 'Menulis firmware setelah papannya datang.', kenapa: 'Semua pekerjaan menumpuk di akhir.', benar: 'Mulai di papan pengembangan dengan chip yang sama.' },
    { salah: 'Mempercepat pekerjaan yang longgar.', kenapa: 'Tanggal selesainya tidak bergerak.', benar: 'Cari jalur kritisnya dulu.' },
    { salah: 'Menghitung biaya hanya sampai peluncuran.', kenapa: 'Alat murah yang sering rusak ternyata lebih mahal.', benar: 'Hitung biaya selama umur pakainya.' }
  ],

  analogi: `Bayangkan **menyelenggarakan pernikahan**.

Undangan harus dicetak dua bulan sebelumnya, gedung dipesan setahun sebelumnya, dan bunga dibeli kemarin. Semuanya harus bertemu di jam yang sama.

Mengerjakan bunga lebih cepat tidak menolong kalau gedungnya belum dipesan. Dan kalau nama di undangan salah, lebih baik ketahuan di layar daripada setelah lima ratus lembar tercetak.`,

  latihan: [
    'Kegiatan: A 4 hari; B 6 hari setelah A; C 10 hari setelah A; D 3 hari setelah B dan C. Berapa total, mana jalur kritisnya, dan berapa kelonggaran B?',
    'Kirim papan 4 minggu, purwarupa 1,5 minggu, menangkap 75% kesalahan. Di atas peluang berapa purwarupa menguntungkan?',
    'Sebutkan pasangan uji untuk: (a) "alat bertahan 6 bulan dengan satu baterai", (b) "modul radio mengirim lewat SPI", (c) "petani bisa memakainya tanpa pelatihan".',
    'Tulis simulasi jadwal dengan durasi acak, lalu hitung seberapa sering setiap kegiatan menjadi kritis.',
    'Susun rencana 14 minggu untuk tugas akhir berupa alat pemantau dengan papan buatan sendiri. Tandai gerbang dan purwarupanya.'
  ],
  kunci: [
    {
      petunjuk: 'Hitung kedua jalurnya.',
      jawab: `A–B–D = 13. A–C–D = **17 hari**

Jalur kritis: **A–C–D**. Kelonggaran B: 17 − 13 = **4 hari**`
    },
    {
      petunjuk: 'Bandingkan yang dihemat dengan yang dipakai.',
      jawab: `Dihemat: p × 0,75 × (4 + 1) = 3,75p

3,75p > 1,5 → p > **40%**`
    },
    {
      petunjuk: 'Kebutuhan sistem diuji di sistem, antarmuka di integrasi, kebutuhan pengguna divalidasi.',
      jawab: `(a) **Uji sistem**: ukur arus rata-rata, lalu hitung. Tidak perlu menunggu 6 bulan

(b) **Uji integrasi**: kirim 10.000 paket dan bandingkan isinya

(c) **Validasi**: berikan ke lima petani tanpa penjelasan, lalu amati`
    },
    {
      petunjuk: 'Acak durasinya, hitung jalur kritis setiap kali, catat siapa yang kelonggarannya nol.',
      bahasa: 'python',
      kode: `import random
random.seed(3)
K = {"kebutuhan": ((4, 5, 9), []), "papan": ((18, 25, 45), ["kebutuhan"]), "firmware": ((15, 22, 50), ["kebutuhan"]),
     "aplikasi": ((10, 16, 40), ["kebutuhan"]), "integrasi": ((5, 8, 20), ["papan", "firmware", "aplikasi"])}
def hitung(d):
    s = {}
    for k in K: s[k] = max((s[p] + d[p] for p in K[k][1]), default=0)
    akhir = max(s[k] + d[k] for k in K); l = {}
    for k in reversed(list(K)): l[k] = min((l[n] for n in K if k in K[n][1]), default=akhir) - d[k]
    return akhir, [k for k in K if abs(l[k] - s[k]) < 1e-9]
wajar = hitung({k: v[0][1] for k, v in K.items()})
print(f"dengan angka wajar: {wajar[0]} hari, kritis: {', '.join(wajar[1])}")
N = 5000; h = []; kali = dict.fromkeys(K, 0)
for _ in range(N):
    a, kr = hitung({k: random.triangular(v[0][0], v[0][2], v[0][1]) for k, v in K.items()}); h.append(a)
    for k in kr: kali[k] += 1
h.sort()
print(f"simulasi: tengah {h[N // 2]:.0f} hari, 80% aman {h[N * 8 // 10]:.0f} hari, peluang tepat waktu {sum(x <= wajar[0] for x in h) / N:.0%}")
for k, n in kali.items(): print(f"  {k:<10} kritis {n / N:4.0%}")`,
      keluaran: `dengan angka wajar: 38 hari, kritis: kebutuhan, papan, integrasi
simulasi: tengah 50 hari, 80% aman 56 hari, peluang tepat waktu 2%
  kebutuhan  kritis 100%
  papan      kritis  45%
  firmware   kritis  43%
  aplikasi   kritis  12%
  integrasi  kritis 100%`,
      catatan: 'Firmware yang di atas kertas longgar ternyata sering menjadi penentu. Jalur kritis tunggal adalah penyederhanaan. Yang perlu diawasi adalah **semua** yang sering kritis.'
    },
    {
      petunjuk: 'Mundur dari tanggal sidang, lalu taruh yang berisiko di depan.',
      jawab: `| Minggu | Kegiatan | Gerbang |
|---|---|---|
| 1–2 | kebutuhan, cara uji, anggaran daya | pembimbing setuju dengan **cara ujinya** |
| 2–4 | purwarupa di papan coba: sensor dan radio | sensor terbukti cukup teliti |
| 4–5 | skema dan tata letak | diperiksa orang lain, dicetak 1:1 |
| 6–8 | menunggu papan; firmware dan server di papan coba | data tampil dari ujung ke ujung |
| 9 | rakit dan uji papan | semua tegangan benar |
| 10 | cadangan untuk papan putaran kedua | |
| 10–12 | uji lapangan 2 minggu | |
| 13–14 | olah data dan menulis | |

Penulisan sebenarnya berjalan sejak minggu 1. Kalau uji lapangan gagal, minggu 10 adalah satu-satunya ruang bernapas. Jangan memakainya untuk fitur tambahan.`
    }
  ]
});

TOPICS.push({
  id: 'rsbk-kebutuhan',
  judul: 'Kebutuhan Sistem & Anggaran Teknis',
  kategori: 'rsbk',
  tag: ['rekayasa kebutuhan', 'ConOps', 'pemangku kepentingan', 'anggaran daya', 'anggaran latensi', 'margin', 'TPM', 'ketertelusuran'],
  ringkas: '"Alatnya harus awet dan cepat" bukan kebutuhan. "Bertahan 180 hari dan menjawab dalam 2 detik" adalah kebutuhan.',

  fungsi: `**Mengubah keinginan menjadi angka yang bisa dibuktikan, lalu membagi angka itu ke setiap bagian.**

Terpakai di:

- **Alat bertenaga baterai**: siapa yang memakan jatah daya?
- **Sistem waktu nyata**: siapa yang memakan jatah waktu?
- **Kontrak** dengan klien atau pemasok
- **Tim** yang terbagi antara papan, firmware, dan server`,

  feynman: {
    inti: `Kamu berkata kepada tukang: "Buatkan lemari yang besar dan kuat." Ia membuatnya. Ternyata tidak muat di pintu. Siapa yang salah?

Dalam sistem, kata "cepat", "awet", dan "mudah" adalah lemari yang "besar". Setiap orang membayangkan angka yang berbeda. Rekayasa kebutuhan adalah memaksa angka itu keluar dari kepala, sebelum kayunya dipotong.

Lalu ada langkah kedua yang khas untuk sistem. "Menjawab dalam 2 detik" adalah janji **seluruhnya**. Sensornya butuh 0,3 detik, radionya 0,8, servernya 0,4, ponselnya 0,5. Setiap bagian harus diberi **jatah**, persis uang belanja keluarga. Kalau radio meminta lebih, yang lain harus mengalah, dan itu harus diputuskan **bersama**.`,
    istilah: [
      { awam: 'cerita sehari-hari alat itu dipakai', teknis: 'konsep operasi (ConOps)' },
      { awam: 'siapa saja yang peduli hasilnya', teknis: 'pemangku kepentingan' },
      { awam: 'jatah untuk setiap bagian', teknis: 'anggaran teknis (budget)' },
      { awam: 'sisa yang sengaja disimpan', teknis: 'margin' },
      { awam: 'angka penting yang dipantau setiap minggu', teknis: 'TPM (technical performance measure)' }
    ],
    uji: [
      'Kenapa kebutuhan sebaiknya tidak menyebut cara membuatnya?',
      'Kenapa margin di awal proyek lebih besar daripada di akhir?',
      'Siapa pemangku kepentingan yang paling sering terlupakan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis kebutuhan yang bisa diuji, membagi anggaran daya dan waktu, dan menemukan kebutuhan yang tidak punya bukti.',
    alat: ['Kertas', 'Lembar data komponen', 'Python'],
    langkah: [
      { judul: 'Tulis satu hari dalam hidup alat itu', isi: 'Dari dibuka kotaknya sampai baterainya habis.' },
      { judul: 'Daftar semua yang tersentuh', isi: 'Pengguna, teknisi, pembeli, tetangga, pengatur aturan.' },
      { judul: 'Tulis kebutuhan bernomor', isi: '"Sistem harus … dalam kondisi … dengan ukuran …".' },
      { judul: 'Bagi anggarannya', isi: 'Daya, waktu, biaya, ukuran, memori. Sisakan margin.' },
      { judul: 'Periksa silang', isi: 'Setiap kebutuhan punya asal dan uji.' }
    ],
    cek: [
      'Tidak ada kata "cepat", "mudah", "sekitar", "dan lain-lain"',
      'Satu kalimat, satu kebutuhan',
      'Setiap anggaran punya margin yang tertulis'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: memeriksa kalimat kebutuhan secara otomatis',

  konsep: `
**Bentuk kalimat yang baik**

"Saat **[kondisi]**, sistem harus **[tindakan]** dengan **[ukuran]**."

| Buruk | Baik |
|---|---|
| Alarm harus cepat | Saat suhu melewati batas, alarm berbunyi dalam 5 detik |
| Tahan air | Bekerja setelah uji IP65 |
| Memakai ESP32 | (itu rancangan, bukan kebutuhan) |
| Mudah dipakai | 8 dari 10 pengguna baru menyelesaikan pemasangan dalam 10 menit |

**Jenis**: fungsi, kinerja, antarmuka, lingkungan, keselamatan, aturan, dan biaya.

**Ciri kebutuhan yang baik**: perlu, tunggal, jelas, bisa dicapai, bisa diuji, dan bebas dari cara membuatnya.

**Anggaran teknis**

| Dijumlah biasa | Dijumlah kuadrat (akar) |
|---|---|
| daya, berat, biaya, latensi terburuk | galat acak yang saling bebas |

**Galat pengukuran**: sensor 0,3°, ADC 0,2°, kalibrasi 0,2° → \`√(0,09 + 0,04 + 0,04) = 0,41°\`, bukan 0,7°.

**Margin** menurut kematangan

| Tahap | Margin daya atau berat |
|---|---|
| Gagasan | 30% |
| Rancangan | 20% |
| Purwarupa terukur | 10% |
| Produksi | 5% |

Anggarannya diisi angka **perkiraan** dulu, lalu diganti angka **terukur** satu per satu. Margin yang mengecil lebih cepat daripada jadwal adalah alarm.

**Ketertelusuran**: kebutuhan pengguna → kebutuhan sistem → kebutuhan bagian → rancangan → uji. Bagian yang tidak punya induk adalah fitur yang diselundupkan (*gold plating*).

Cara menggali kebutuhan dari orang (wawancara, pengamatan) dibahas di Analisis & Desain Sistem.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import re

KABUR = "cepat|mudah|sekitar|kira-kira|fleksibel|modern|optimal|efisien|baik|dan lain-lain|dll|jika memungkinkan|secukupnya|andal"
CARA = "ESP32|Arduino|MySQL|Python|Raspberry"

def periksa(k):
    salah = []
    if m := re.findall(rf"\b({KABUR})\b", k, re.I): salah.append("kabur: " + ", ".join(m))
    if m := re.findall(rf"\b({CARA})\b", k): salah.append("menyebut cara: " + ", ".join(m))
    if "harus" not in k: salah.append("tidak ada kata 'harus'")
    if len(re.findall(r"\bharus\b", k)) > 1 or " serta " in k: salah.append("lebih dari satu kebutuhan")
    if not re.search(r"\d", k): salah.append("tidak ada angka")
    return salah`,
      penjelasan: `
Program sebodoh ini menangkap sebagian besar kebutuhan yang buruk. Bukan karena ia mengerti isinya, melainkan karena kebutuhan yang kabur punya **tanda bahasa** yang sama di mana-mana.

"Tidak ada angka" memang bisa keliru. "Sistem harus menyimpan log saat listrik mati" sah tanpa angka. Karena itu hasilnya peringatan, bukan penolakan. Manusianya yang memutuskan.

Jalankan di dokumen kebutuhanmu sendiri. Hampir selalu ada kejutan.
`
    }
  ],

  kode: {
    python: String.raw`# Memeriksa kalimat, anggaran daya dan waktu dengan margin, galat gabungan, dan penelusuran
import math, re
KABUR = "cepat|mudah|sekitar|kira-kira|fleksibel|modern|optimal|efisien|baik|dan lain-lain|jika memungkinkan|secukupnya|andal"
def periksa(k):
    s = []
    if m := re.findall(rf"\b({KABUR})\b", k, re.I): s.append("kabur: " + ", ".join(m))
    if m := re.findall(r"\b(ESP32|Arduino|MySQL|Python)\b", k): s.append("menyebut cara: " + ", ".join(m))
    if len(re.findall(r"\bharus\b", k)) > 1 or " serta " in k: s.append("lebih dari satu")
    if not re.search(r"\d", k): s.append("tanpa angka")
    return s
print("1) Memeriksa lima kalimat")
for k in ("Alat harus mudah dipasang dan cepat", "Alat harus memakai ESP32 dan MySQL", "Saat suhu melewati 60 C alarm harus berbunyi dalam 5 detik",
          "Alat harus tahan 180 hari serta harus kedap air", "Alat harus mengirim data setiap 15 menit"): print(f"   {k:<60} {'; '.join(periksa(k)) or 'baik'}")

print("\n2) Anggaran daya: baterai 2.600 mAh harus bertahan 180 hari")
B = [("tidur", 0.015, 86400), ("bangun + sensor", 25, 96 * 0.8), ("kirim radio", 110, 96 * 1.2), ("layar saat dilihat", 18, 60)]
pakai = [(n, i * t / 3600) for n, i, t in B]; total = sum(v for _, v in pakai); jatah = 2600 * 0.8 / 180
for n, v in pakai: print(f"   {n:<20} {v:5.2f} mAh per hari ({v / total:.0%})")
print(f"   total {total:.2f}, jatah {jatah:.2f} (baterai dihitung 80%) -> margin {1 - total / jatah:.0%}, umur {2080 / total:.0f} hari")

print("\n3) Anggaran waktu: alarm sampai di ponsel dalam 5 detik")
W = [("sensor dibaca", 0.5, 1.0, "terukur"), ("putusan alarm", 0.1, 0.1, "terukur"), ("radio tersambung", 1.5, 2.2, "terukur"), ("server", 0.3, 0.2, "perkiraan"), ("notifikasi ponsel", 1.2, 1.0, "perkiraan")]
for n, j, a, s in W: print(f"   {n:<18} jatah {j:.1f}, kini {a:.1f} ({s}) {'<- melewati jatah' if a > j else ''}")
kini = sum(a for _, _, a, _ in W); print(f"   jumlah {kini:.1f} dari 5,0 detik: margin {1 - kini / 5:.0%}; dari jatah semula margin {1 - sum(j for _, j, _, _ in W) / 5:.0%}")

print("\n4) Galat suhu +-0,5 derajat: apakah cukup?")
g = [("sensor", 0.3), ("pengubah ADC", 0.2), ("kalibrasi", 0.2), ("pemanasan sendiri", 0.15)]
print(f"   dijumlah lurus {sum(v for _, v in g):.2f}, akar jumlah kuadrat {math.sqrt(sum(v * v for _, v in g)):.2f}")
for n, v in g: print(f"   seandainya {n:<18} dihapus: {math.sqrt(sum(w * w for m, w in g if m != n)):.2f}")

P = {"P1": "tahu suhu gudang dari rumah", "P2": "tidak perlu sering dirawat"}
Q = {"S1": ("P1", "kirim tiap 15 menit"), "S2": ("P1", "alarm 5 detik"), "S3": ("P2", "baterai 180 hari"), "S4": (None, "lampu warna-warni"), "S5": ("P1", "galat 0,5 derajat")}
U = {"U1": "S1", "U2": "S2", "U3": "S3"}
print("\n5) Penelusuran\n   tanpa uji  :", [f"{k} ({v[1]})" for k, v in Q.items() if k not in U.values()])
print("   tanpa asal :", [f"{k} ({v[1]})" for k, v in Q.items() if v[0] is None])`
  },

  output: `1) Memeriksa lima kalimat
   Alat harus mudah dipasang dan cepat                          kabur: mudah, cepat; tanpa angka
   Alat harus memakai ESP32 dan MySQL                           menyebut cara: ESP32, MySQL
   Saat suhu melewati 60 C alarm harus berbunyi dalam 5 detik   baik
   Alat harus tahan 180 hari serta harus kedap air              lebih dari satu
   Alat harus mengirim data setiap 15 menit                     baik

2) Anggaran daya: baterai 2.600 mAh harus bertahan 180 hari
   tidur                 0.36 mAh per hari (8%)
   bangun + sensor       0.53 mAh per hari (11%)
   kirim radio           3.52 mAh per hari (75%)
   layar saat dilihat    0.30 mAh per hari (6%)
   total 4.71, jatah 11.56 (baterai dihitung 80%) -> margin 59%, umur 441 hari

3) Anggaran waktu: alarm sampai di ponsel dalam 5 detik
   sensor dibaca      jatah 0.5, kini 1.0 (terukur) <- melewati jatah
   putusan alarm      jatah 0.1, kini 0.1 (terukur) 
   radio tersambung   jatah 1.5, kini 2.2 (terukur) <- melewati jatah
   server             jatah 0.3, kini 0.2 (perkiraan) 
   notifikasi ponsel  jatah 1.2, kini 1.0 (perkiraan) 
   jumlah 4.5 dari 5,0 detik: margin 10%; dari jatah semula margin 28%

4) Galat suhu +-0,5 derajat: apakah cukup?
   dijumlah lurus 0.85, akar jumlah kuadrat 0.44
   seandainya sensor             dihapus: 0.32
   seandainya pengubah ADC       dihapus: 0.39
   seandainya kalibrasi          dihapus: 0.39
   seandainya pemanasan sendiri  dihapus: 0.41

5) Penelusuran
   tanpa uji  : ['S4 (lampu warna-warni)', 'S5 (galat 0,5 derajat)']
   tanpa asal : ['S4 (lampu warna-warni)']`,

  proyek: [
    {
      nama: 'Rp30 juta, enam bulan, dan keluhan iOS (aplikasi absensi, Analisis & Desain Sistem)',
      isi: `Di tugas Analisis & Desain Sistem, aplikasi absensi punya anggaran **Rp30 juta** dan waktu **enam bulan**. Belakangan muncul keluhan: pengguna iPhone tidak terlayani.

Dengan alat dari halaman ini, keluhan itu adalah **pemangku kepentingan yang terlupakan**. Tidak ada kalimat kebutuhan yang berkata "sistem harus berjalan di Android versi sekian **dan** iOS versi sekian". Karena tidak tertulis, tidak ada yang menguji, dan tidak ada yang memberi anggaran.

Memperbaikinya di awal hanya satu baris. Memperbaikinya setelah jadi berarti membagi ulang Rp30 juta yang mungkin sudah habis. Pertanyaan yang seharusnya diajukan saat menyusun daftar pemangku kepentingan sederhana: **siapa yang tidak hadir di rapat ini, tetapi akan memakainya?**`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menulis rancangan sebagai kebutuhan.', kenapa: 'Mengunci pilihan sebelum dipikirkan.', benar: 'Tanyakan "kenapa?" sampai muncul tujuannya.' },
    { salah: 'Memberi seluruh anggaran tanpa margin.', kenapa: 'Satu bagian meleset, semuanya gagal.', benar: 'Simpan 20–30% di tangan ketua tim.' },
    { salah: 'Menjumlahkan galat acak secara lurus.', kenapa: 'Memaksa membeli sensor yang terlalu mahal.', benar: 'Akar jumlah kuadrat, asal saling bebas.' },
    { salah: 'Menganggap diam berarti setuju.', kenapa: 'Orang gudang yang memakainya tidak pernah ditanya.', benar: 'Tunjukkan cerita pemakaiannya dan minta dibantah.' }
  ],

  analogi: `Bayangkan **merencanakan perjalanan mudik sekeluarga**.

"Sampai sebelum buka puasa" adalah kebutuhan. Lalu dibagi: tol 4 jam, istirahat 1 jam, jalan kecil 1,5 jam, dan 1 jam **disimpan** untuk macet.

Kalau istirahatnya molor setengah jam, semua orang tahu dari mana setengah jam itu diambil. Tanpa pembagian, kalian baru sadar terlambat ketika azan sudah terdengar.`,

  latihan: [
    'Perbaiki: "Sistem harus andal dan mudah digunakan oleh petugas."',
    'Baterai 1.200 mAh (dipakai 85%), target 90 hari, margin 20%. Berapa arus rata-rata yang boleh?',
    'Galat total harus ±1,0. Sudah ada 0,6 dan 0,5 yang saling bebas. Berapa sisa untuk bagian ketiga?',
    'Tulis program yang memantau margin dari minggu ke minggu dan memperingatkan kalau turunnya lebih cepat daripada rencana.',
    'Tulis konsep operasi dan delapan kebutuhan untuk alat pengingat minum obat bagi orang lanjut usia. Sertakan pemangku kepentingan yang tidak jelas.'
  ],
  kunci: [
    {
      petunjuk: 'Pecah menjadi dua, beri kondisi dan angka.',
      jawab: `**K1**: Dalam 30 hari pemakaian, sistem harus tersedia 99,5% dari jam kerja (07.00–17.00).

**K2**: Setelah pelatihan 15 menit, 9 dari 10 petugas harus dapat mencatat satu barang masuk dalam 60 detik tanpa bantuan.`
    },
    {
      petunjuk: 'Kapasitas berguna, dikurangi margin, dibagi jam.',
      jawab: `1.200 × 0,85 × 0,8 = 816 mAh

90 hari = 2.160 jam. 816/2.160 = **0,378 mA**`
    },
    {
      petunjuk: 'Kurangkan kuadratnya.',
      jawab: `1,0 − 0,36 − 0,25 = 0,39, akarnya **0,62**

Dengan penjumlahan lurus sisanya minus 0,1, dan proyeknya tampak mustahil.`
    },
    {
      petunjuk: 'Rencanakan garis margin menurun ke batas akhir, lalu bandingkan.',
      bahasa: 'python',
      kode: `RENCANA = {"gagasan": 0.30, "rancangan": 0.20, "purwarupa": 0.10, "produksi": 0.05}
batas = 11.5                                            # mAh per hari
catatan = [("gagasan", 2, 7.9), ("gagasan", 4, 8.1), ("rancangan", 6, 8.8), ("rancangan", 8, 9.0), ("purwarupa", 10, 10.1), ("purwarupa", 12, 10.6)]
lama = None
print("minggu  tahap       pakai  margin  rencana")
for tahap, m, v in catatan:
    g = 1 - v / batas; s = "" if g >= RENCANA[tahap] else "<- di bawah rencana"
    if lama and v > lama[1]:
        laju = (v - lama[1]) / (m - lama[0]); habis = m + (batas - v) / laju
        if habis < 24: s += f" (kalau terus begini, habis di minggu {habis:.0f})"
    print(f"{m:>4}    {tahap:<11} {v:4.1f}  {g:5.0%}   {RENCANA[tahap]:4.0%}    {s}"); lama = (m, v)`,
      keluaran: `minggu  tahap       pakai  margin  rencana
   2    gagasan      7.9    31%    30%    
   4    gagasan      8.1    30%    30%    <- di bawah rencana
   6    rancangan    8.8    23%    20%     (kalau terus begini, habis di minggu 14)
   8    rancangan    9.0    22%    20%    
  10    purwarupa   10.1    12%    10%     (kalau terus begini, habis di minggu 13)
  12    purwarupa   10.6     8%    10%    <- di bawah rencana (kalau terus begini, habis di minggu 16)`,
      catatan: 'Angka pemakaian yang naik perlahan terlihat tidak berbahaya setiap minggunya. Tren membuatnya terlihat. Margin adalah tabungan yang hanya bisa dibelanjakan sekali.'
    },
    {
      petunjuk: 'Ceritakan satu hari, lalu dengarkan siapa yang muncul di dalamnya.',
      jawab: `**Cerita**: pukul 07.00 alat berbunyi. Bu Sari (72 tahun, pendengarannya berkurang) membuka tutup kotak bertanda. Lampunya padam. Kalau 30 menit tidak dibuka, anaknya di kota lain mendapat pesan. Setiap Minggu, tetangganya mengisi ulang kotaknya.

**Pemangku kepentingan yang tidak jelas**: tetangga pengisi, apotek yang mengubah dosis, cucu yang memainkan tombolnya, dan orang serumah yang terganggu bunyinya.

**Kebutuhan**

1. Saat jadwal tiba, alat harus berbunyi setidaknya 75 dB pada 1 meter dan menyalakan lampu berkedip
2. Bunyi harus berhenti dalam 1 detik setelah kotak yang benar dibuka
3. Kalau kotak tidak dibuka dalam 30 menit, pesan harus sampai ke pengasuh dalam 2 menit
4. Alat harus bekerja 48 jam tanpa listrik
5. Mengisi 7 hari obat harus selesai dalam 10 menit oleh orang yang belum pernah melakukannya
6. Kotak yang salah tidak boleh bisa dibuka tanpa tenaga lebih dari yang ditentukan
7. Jam harus menyimpang paling banyak 1 menit per bulan
8. Kalau gagal, alat harus memberi tahu bahwa ia gagal dalam 5 menit

Kebutuhan nomor 8 paling sering terlupa. Pengingat yang mati **diam-diam** lebih berbahaya daripada tidak punya pengingat.`
    }
  ]
});

TOPICS.push({
  id: 'rsbk-arsitektur',
  judul: 'Arsitektur Sistem & Menimbang Pilihan',
  kategori: 'rsbk',
  tag: ['arsitektur sistem', 'trade study', 'kepekaan bobot', 'pembagian perangkat keras dan lunak', 'DSM', 'kopling', 'modularitas'],
  ringkas: 'Memilih chip itu mudah. Yang sulit adalah menjelaskan setahun kemudian kenapa kamu memilihnya.',

  fungsi: `**Memecah sistem menjadi bagian yang bisa dikerjakan terpisah, dan memilih di antara rancangan dengan alasan yang bisa dipertanggungjawabkan.**

Terpakai di:

- **Memilih** prosesor, radio, baterai, atau penyedia layanan
- **Membagi kerja**: apa yang di alat, di gerbang, di server?
- **Membagi tim** supaya tidak saling menunggu
- **Mengganti satu bagian** lima tahun lagi`,

  feynman: {
    inti: `Sebuah alat bisa dipecah dengan banyak cara. Pemecahan yang baik punya satu ciri: kalau satu bagian diganti, yang lain **tidak perlu tahu**. Stopkontak adalah contoh terbaik. Kamu mengganti kipas angin tanpa memanggil tukang listrik.

Setelah dipecah, setiap bagian punya beberapa pilihan. Radio Wi-Fi atau LoRa? Orang cenderung memilih yang disukai, lalu mencari alasannya belakangan. Cara yang jujur dibalik: tulis dulu **apa yang penting** dan seberapa penting, baru beri nilai pada setiap pilihan.

Lalu ajukan pertanyaan yang paling sering dilewatkan: "Kalau bobotnya kugeser sedikit, **apakah pemenangnya berganti?**" Kalau ya, kamu belum punya jawaban. Kamu baru punya selera.`,
    istilah: [
      { awam: 'membandingkan pilihan dengan bobot', teknis: 'trade study' },
      { awam: 'apakah pemenangnya mudah berganti', teknis: 'analisis kepekaan' },
      { awam: 'seberapa erat dua bagian saling bergantung', teknis: 'kopling' },
      { awam: 'tabel siapa bergantung kepada siapa', teknis: 'DSM (design structure matrix)' },
      { awam: 'memutuskan mana di chip, mana di kode', teknis: 'pembagian HW/SW' }
    ],
    uji: [
      'Kenapa harga tidak boleh diberi nilai tanpa skala yang jelas?',
      'Kenapa pilihan yang gagal di syarat wajib tidak boleh ikut dinilai?',
      'Kapan sesuatu lebih baik dikerjakan perangkat keras?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat trade study dengan uji kepekaan, menggambar DSM, dan menulis keputusan yang bisa dibaca orang lain.',
    alat: ['Tabel', 'Python', 'Lembar data'],
    langkah: [
      { judul: 'Tulis syarat wajibnya', isi: 'Yang gagal langsung dicoret, tidak dinilai.' },
      { judul: 'Pilih 4–6 ukuran', isi: 'Yang membedakan pilihan. Yang sama di semua pilihan dibuang.' },
      { judul: 'Beri bobot sebelum melihat nilainya', isi: 'Supaya tidak curang tanpa sadar.' },
      { judul: 'Ubah data menjadi skala 0–1', isi: 'Dengan rumus yang tertulis.' },
      { judul: 'Goyangkan bobotnya', isi: 'Seribu kali acak. Berapa persen pemenangnya tetap?' }
    ],
    cek: [
      'Keputusan ditulis satu halaman, termasuk yang ditolak',
      'Ada catatan: "akan dipertimbangkan ulang kalau …"',
      'Setiap bagian punya antarmuka tertulis'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: apakah pemenangnya kokoh?',

  konsep: `
**Trade study**

\`nilai = Σ bobot × skor\`, setelah semua skor diubah ke skala yang sama

- Makin besar makin baik: \`(x − min)/(maks − min)\`
- Makin kecil makin baik: \`(maks − x)/(maks − min)\`

Ini cara SAW dari Sistem Pendukung Keputusan. Yang ditambahkan rekayasa sistem adalah **syarat wajib** di depan dan **kepekaan** di belakang.

**Perangkat keras atau lunak?**

| Lebih baik di perangkat keras | Lebih baik di perangkat lunak |
|---|---|
| butuh nanodetik atau selalu tepat waktu | sering berubah |
| harus hemat daya dan terus menyala | rumit, banyak cabang |
| keselamatan (pemutus arus) | jumlah produksi kecil |
| diproduksi jutaan | perlu diperbarui jarak jauh |

**Di mana dihitung?**

| Tempat | Unggul | Lemah |
|---|---|---|
| Di alat | cepat, tetap jalan tanpa jaringan, privasi | daya dan memori terbatas |
| Di gerbang | menggabungkan banyak alat | satu titik gagal |
| Di awan | kuat, mudah diperbarui | terlambat, butuh jaringan |

Kirim **kesimpulan**, bukan data mentah, kalau jaringannya mahal.

**DSM**: baris dan kolomnya bagian yang sama. Tanda di (i, j) berarti i membutuhkan j. Urutkan sampai tandanya berkumpul di sekitar diagonal. Kotak yang padat adalah **modul**, dan tanda yang jauh di luar adalah antarmuka yang perlu dirundingkan.

**Hukum Conway**: bentuk sistem meniru bentuk tim. Kalau papan dan firmware dikerjakan dua kelompok yang jarang berbicara, antarmukanya akan aneh.

**Catatan keputusan** (ADR): konteks, pilihan, keputusan, akibat. Satu halaman.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import random

def kokoh(skor, bobot, goyang=0.5, n=2000):
    menang = dict.fromkeys(skor, 0)
    for _ in range(n):
        w = [b * random.uniform(1 - goyang, 1 + goyang) for b in bobot]      # bobot digeser +-50%
        s = sum(w); w = [x / s for x in w]
        nilai = {k: sum(a * b for a, b in zip(w, v)) for k, v in skor.items()}
        menang[max(nilai, key=nilai.get)] += 1
    return {k: v / n for k, v in menang.items()}`,
      penjelasan: `
Tidak ada orang yang tahu bahwa bobot harga "seharusnya" 0,30 dan bukan 0,25. Jadi berpura-puralah tidak tahu: geser semua bobot secara acak, dan hitung berapa sering setiap pilihan menang.

Kalau pilihan A menang 96%, keputusannya kokoh, dan rapat soal bobot bisa diakhiri. Kalau A menang 52% dan B 48%, keduanya **sama baiknya** menurut pengetahuanmu saat ini. Pilih yang lebih mudah dibatalkan, atau cari data baru.

Fungsi ini sering menghemat lebih banyak waktu daripada trade study-nya sendiri.
`
    }
  ],

  kode: {
    python: String.raw`# Memilih radio dengan syarat wajib dan kepekaan, tempat menghitung, HW atau SW, dan merapikan DSM
import random
random.seed(17)
R = {"Wi-Fi": (60, 120, 5000, 0, 45), "LoRa": (3000, 40, 0.3, 0, 90), "NB-IoT": (9000, 110, 20, 5, 140), "BLE": (40, 8, 200, 0, 35), "Zigbee": (90, 20, 80, 0, 70)}
kolom = ("jangkauan m", "mA kirim", "kbps", "biaya/bln", "harga rb"); w = (0.30, 0.25, 0.10, 0.20, 0.15); besar = (1, 0, 1, 0, 0)
wajib = lambda v: v[0] >= 80 and v[2] >= 0.2
print("1) Radio untuk sensor kebun: wajib menjangkau 80 m")
L = {k: v for k, v in R.items() if wajib(v)}; print("   dicoret:", ", ".join(k for k in R if k not in L))
def skor(L):
    c = list(zip(*L.values())); return {k: [(x - min(q)) / (max(q) - min(q)) if b else (max(q) - x) / (max(q) - min(q)) for x, q, b in zip(v, c, besar)] for k, v in L.items()}
S = skor(L); nilai = {k: sum(a * b for a, b in zip(w, v)) for k, v in S.items()}
for k in sorted(nilai, key=nilai.get, reverse=True): print(f"   {k:<7} {nilai[k]:.3f}  " + " ".join(f"{x:.2f}" for x in S[k]))
def kokoh(S, w, g, n=2000):
    m = dict.fromkeys(S, 0)
    for _ in range(n): v = [b * random.uniform(1 - g, 1 + g) for b in w]; m[max(S, key=lambda k: sum(a * b for a, b in zip(v, S[k])))] += 1
    return {k: f"{x / n:.0%}" for k, x in m.items()}
for g in (0.2, 0.5, 0.9): print(f"   bobot digoyang +-{g:.0%}: menang", kokoh(S, w, g))

print("\n2) Deteksi suara mesin: hitung di alat atau di awan? (per hari)")
for nama, kirim, hitung, telat in (("kirim suara mentah", 86400 * 16, 0, 1500), ("kirim ciri tiap menit", 1440 * 0.5, 900, 1500), ("putuskan di alat", 5 * 0.5, 2600, 60)):
    print(f"   {nama:<22} data {kirim / 1000:7.1f} MB, energi {kirim * 0.02 + hitung * 0.05:8.0f} J, terlambat {telat} ms")

print("\n3) Saringan sinyal: perangkat lunak atau chip khusus?")
for n in (100, 5000, 200000):
    sw, hw = 20e6 + n * 38e3, 600e6 + n * 9e3; print(f"   {n:>7} buah: lunak Rp{sw / n / 1000:6.0f} rb, chip Rp{hw / n / 1000:6.0f} rb per alat -> {'lunak' if sw < hw else 'chip'}")

B = ["sensor", "layar", "ADC", "tombol", "filter", "menu", "radio", "antre", "server"]
D = {("ADC", "sensor"), ("filter", "ADC"), ("sensor", "filter"), ("menu", "tombol"), ("layar", "menu"), ("menu", "layar"), ("radio", "antre"), ("antre", "server"), ("server", "radio"), ("antre", "filter"), ("layar", "filter")}
jauh = lambda u: sum((u.index(a) - u.index(b)) ** 2 for a, b in D)
u = B[:]; terbaik = jauh(u), u[:]
for _ in range(20):
    random.shuffle(u); maju = True
    while maju:
        maju = False
        for i in range(len(u)):
            for j in range(i):
                v = u[:]; v[i], v[j] = v[j], v[i]
                if jauh(v) < jauh(u): u, maju = v, True
    if jauh(u) < terbaik[0]: terbaik = jauh(u), u[:]
print(f"\n4) DSM: jarak ketergantungan {jauh(B)} -> {terbaik[0]}")
for a in terbaik[1]: print(f"   {a:<7}" + "".join(" o" if a == b else " x" if (a, b) in D else " ." for b in terbaik[1]))`
  },

  output: `1) Radio untuk sensor kebun: wajib menjangkau 80 m
   dicoret: Wi-Fi, BLE
   Zigbee  0.700  0.00 1.00 1.00 1.00 1.00
   LoRa    0.600  0.33 0.78 0.00 1.00 0.71
   NB-IoT  0.325  1.00 0.00 0.25 0.00 0.00
   bobot digoyang +-20%: menang {'LoRa': '0%', 'NB-IoT': '0%', 'Zigbee': '100%'}
   bobot digoyang +-50%: menang {'LoRa': '1%', 'NB-IoT': '0%', 'Zigbee': '99%'}
   bobot digoyang +-90%: menang {'LoRa': '9%', 'NB-IoT': '5%', 'Zigbee': '85%'}

2) Deteksi suara mesin: hitung di alat atau di awan? (per hari)
   kirim suara mentah     data  1382.4 MB, energi    27648 J, terlambat 1500 ms
   kirim ciri tiap menit  data     0.7 MB, energi       59 J, terlambat 1500 ms
   putuskan di alat       data     0.0 MB, energi      130 J, terlambat 60 ms

3) Saringan sinyal: perangkat lunak atau chip khusus?
       100 buah: lunak Rp   238 rb, chip Rp  6009 rb per alat -> lunak
      5000 buah: lunak Rp    42 rb, chip Rp   129 rb per alat -> lunak
    200000 buah: lunak Rp    38 rb, chip Rp    12 rb per alat -> chip

4) DSM: jarak ketergantungan 84 -> 23
   server  o x . . . . . . .
   radio   . o x . . . . . .
   antre   x . o . x . . . .
   sensor  . . . o x . . . .
   filter  . . . . o x . . .
   ADC     . . . x . o . . .
   layar   . . . . x . o x .
   menu    . . . . . . x o x
   tombol  . . . . . . . . o`,

  proyek: [
    {
      nama: 'Empat ukuran untuk sebuah hub logistik (SAW, tugas kelompok)',
      isi: `Di mata kuliah Sistem Pendukung Keputusan, kelompokku memilih lokasi hub logistik dengan SAW dan **empat ukuran**, yang keempatnya jenis biaya: makin kecil makin baik.

Dengan kacamata trade study, dua pertanyaan belum kami jawab. Pertama, **syarat wajib**. SAW mengizinkan nilai buruk di satu ukuran ditutupi nilai bagus di ukuran lain. Lokasi yang sangat murah tetapi jalannya tidak bisa dilewati truk tetap bisa menang. Yang seperti itu harus dicoret sebelum dihitung.

Kedua, **kepekaan**. Kami melaporkan satu pemenang dari satu susunan bobot. Seandainya bobotnya digeser 20%, apakah pemenangnya tetap? Kalau tidak, laporan yang jujur berbunyi "dua lokasi ini setara, pilih menurut hal di luar tabel". Menambah uji kepekaan hanya butuh sepuluh baris, dan mengubah tabel nilai menjadi sebuah **argumen**.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menilai pilihan yang gagal di syarat wajib.', kenapa: 'Bisa menang karena murah.', benar: 'Coret lebih dulu.' },
    { salah: 'Mengubah bobot sampai favoritnya menang.', kenapa: 'Tabelnya menjadi hiasan.', benar: 'Tetapkan bobot sebelum melihat nilai, dan simpan tanggalnya.' },
    { salah: 'Memasukkan ukuran yang mirip dua kali.', kenapa: '"Hemat daya" dan "umur baterai" dihitung ganda.', benar: 'Pilih salah satu.' },
    { salah: 'Memecah sistem menurut orang yang ada.', kenapa: 'Antarmukanya mengikuti pertemanan.', benar: 'Pecah menurut ketergantungan, lalu bagi orangnya.' }
  ],

  analogi: `Bayangkan **menata dapur restoran**.

Kompor, talenan, dan bumbu saling membutuhkan setiap menit, jadi diletakkan berdekatan. Gudang beras dibutuhkan sehari sekali, boleh di belakang. Itulah **DSM**.

Memilih kompornya? Syarat wajib: muat di ruangannya. Setelah itu baru harga, panas, dan kemudahan membersihkan. Dan kalau juru masak dan pemilik memberi bobot berbeda tetapi kompornya tetap sama, berhentilah berdebat.`,

  latihan: [
    'Pilihan X: harga 100, daya 20. Y: harga 60, daya 50. Bobot harga 0,6 dan daya 0,4 (keduanya makin kecil makin baik). Siapa yang menang?',
    'Pada bobot harga berapa pemenangnya berganti?',
    'Tentukan perangkat keras atau lunak: (a) memutus motor saat arus berlebih, (b) menerjemahkan menu, (c) menghitung pulsa enkoder 200 kHz, (d) jadwal penyiraman.',
    'Tulis pencari pilihan yang tidak terkalahkan (Pareto) dan jelaskan gunanya sebelum memberi bobot.',
    'Tulis catatan keputusan satu halaman: memilih antara satu mikrokontroler besar atau dua kecil untuk alat yang mengendalikan motor dan menyajikan halaman web.'
  ],
  kunci: [
    {
      petunjuk: 'Dengan dua pilihan, skor setiap ukuran menjadi 1 atau 0.',
      jawab: `X: harga 0, daya 1 → **0,4**. Y: harga 1, daya 0 → **0,6**

**Y** menang.`
    },
    {
      petunjuk: 'Nilai Y = bobot harga, nilai X = 1 − bobot harga.',
      jawab: `Berganti pada **0,5**

Bobot semula 0,6 cukup dekat. Pemenangnya rapuh.`
    },
    {
      petunjuk: 'Tanyakan: seberapa cepat, dan apa akibatnya kalau programnya macet?',
      jawab: `(a) **Perangkat keras**. Harus bekerja walaupun prosesornya mati

(b) **Lunak**. Sering berubah

(c) **Perangkat keras**: penghitung di dalam mikrokontroler. 200.000 interupsi per detik akan menghabiskan prosesornya

(d) **Lunak**`
    },
    {
      petunjuk: 'Buang semua yang kalah atau seri di setiap ukuran dari satu pilihan lain.',
      bahasa: 'python',
      kode: `P = {"A": (45, 120, 60), "B": (90, 40, 3000), "C": (95, 60, 2500), "D": (35, 8, 40), "E": (140, 110, 9000), "F": (70, 20, 90), "G": (75, 25, 80)}
def kalah(a, b):                                     # b mengalahkan a? harga, daya: kecil; jangkauan: besar
    p = (b[0] <= a[0], b[1] <= a[1], b[2] >= a[2])
    return all(p) and b != a
sisa = {}
for k, v in P.items():
    o = [n for n, u in P.items() if kalah(v, u)]
    print(f"{k}: harga {v[0]:>3}, daya {v[1]:>3}, jangkauan {v[2]:>4}  {'dikalahkan ' + ', '.join(o) if o else 'bertahan'}")
    if not o: sisa[k] = v
print("yang layak ditimbang:", ", ".join(sisa))`,
      keluaran: `A: harga  45, daya 120, jangkauan   60  bertahan
B: harga  90, daya  40, jangkauan 3000  bertahan
C: harga  95, daya  60, jangkauan 2500  dikalahkan B
D: harga  35, daya   8, jangkauan   40  bertahan
E: harga 140, daya 110, jangkauan 9000  bertahan
F: harga  70, daya  20, jangkauan   90  bertahan
G: harga  75, daya  25, jangkauan   80  dikalahkan F
yang layak ditimbang: A, B, D, E, F`,
      catatan: 'Dua pilihan gugur tanpa perlu membahas satu bobot pun, karena ada yang mengalahkannya di **semua** ukuran. Lakukan ini dulu. Perdebatannya menjadi lebih pendek, dan tidak ada yang tersinggung.'
    },
    {
      petunjuk: 'Konteks, pilihan, keputusan, akibat.',
      jawab: `**Judul**: Dua mikrokontroler, bukan satu

**Konteks**: motor membutuhkan kendali setiap 50 µs tanpa boleh terlambat. Halaman web membutuhkan Wi-Fi dan memori, dan bisa sibuk 200 ms. Produksi 300 alat per tahun.

**Pilihan**

| | Satu besar (dua inti) | Dua kecil |
|---|---|---|
| Harga | Rp65.000 | Rp85.000 |
| Kalau web macet | motor mungkin ikut | motor tetap aman |
| Pembaruan jarak jauh | menghentikan motor | hanya web |
| Kerumitan | berbagi memori | protokol UART |

**Keputusan**: dua mikrokontroler, disambung UART dengan CRC. Motor berhenti sendiri kalau 500 ms tidak mendengar kabar.

**Akibat**: tambahan Rp6 juta per tahun, dua program yang harus dirawat, dan satu antarmuka yang harus ditulis. Sebagai gantinya, kode motor bisa diuji sekali dan jarang disentuh lagi.

**Pertimbangkan ulang kalau**: produksi melewati 5.000 per tahun, atau ruang papannya tidak cukup.`
    }
  ]
});

TOPICS.push({
  id: 'rsbk-model',
  judul: 'Memodelkan Sistem: SysML, Mesin Keadaan & Kontrak Antarmuka',
  kategori: 'rsbk',
  tag: ['SysML', 'diagram blok', 'mesin keadaan', 'ICD', 'antarmuka', 'diagram N2', 'MBSE', 'versi protokol'],
  ringkas: 'Sebagian besar kegagalan sistem terjadi bukan di dalam bagiannya, melainkan di sambungannya.',

  fungsi: `**Menggambar sistem dengan aturan yang cukup ketat supaya kesalahannya terlihat sebelum dibuat.**

Terpakai di:

- **Tim papan dan tim firmware** yang harus sepakat tentang satu pin
- **Dua perusahaan** yang membuat dua bagian satu alat
- **Alat dengan banyak keadaan**: mesin cuci, lift, pengisi daya
- **Dokumentasi** yang bisa diperiksa mesin`,

  feynman: {
    inti: `Dua tim membangun jembatan dari dua sisi sungai. Keduanya bekerja dengan sempurna. Di tengah sungai, jalannya berbeda tinggi 54 sentimeter. Itu pernah benar-benar terjadi di perbatasan dua negara yang memakai titik nol laut berbeda. Bedanya diketahui, tetapi dikoreksi ke **arah yang salah**.

Sistem komputer punya versi yang sama setiap hari. Satu sisi mengirim suhu dalam **persepuluhan** derajat, yang lain membacanya sebagai derajat. Satu sisi mengirim angka dari ujung besar, yang lain dari ujung kecil. Setiap bagiannya lulus uji. Gabungannya gagal.

Karena itu sambungan harus **ditulis**, lebih teliti daripada isinya. Dan keadaan alat harus **digambar**, karena mata manusia langsung melihat panah yang hilang, sedangkan di dalam kode ia bersembunyi di antara \`if\`.`,
    istilah: [
      { awam: 'bahasa gambar untuk sistem', teknis: 'SysML' },
      { awam: 'bagian dan sambungannya', teknis: 'diagram blok (BDD dan IBD)' },
      { awam: 'gambar keadaan dan perpindahannya', teknis: 'state machine' },
      { awam: 'dokumen kesepakatan di sambungan', teknis: 'ICD (interface control document)' },
      { awam: 'tabel siapa mengirim apa ke siapa', teknis: 'diagram N²' }
    ],
    uji: [
      'Kenapa menulis "suhu, 2 byte" belum cukup di ICD?',
      'Apa bedanya "tidak ada panah" dengan "panah yang sengaja diabaikan"?',
      'Kenapa nomor versi perlu ada di byte pertama?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menggambar blok dan keadaan sebuah alat, menulis ICD, dan memeriksa keduanya dengan program.',
    alat: ['Kertas atau PlantUML', `Python (\`struct\`)`],
    langkah: [
      { judul: 'Gambar batasnya', isi: 'Apa yang di dalam, apa yang di luar? Setiap garis yang menyeberang adalah antarmuka.' },
      { judul: 'Beri nama setiap garis', isi: 'Apa yang lewat, arah, satuan, seberapa sering.' },
      { judul: 'Gambar keadaannya', isi: 'Mati, siap, bekerja, galat. Setiap panah punya pemicu.' },
      { judul: 'Isi tabel keadaan × kejadian', isi: 'Tidak boleh ada kotak kosong.' },
      { judul: 'Tulis ICD lalu buat ujinya', isi: 'Satu contoh pesan yang sudah dikerjakan dengan tangan.' }
    ],
    cek: [
      'Setiap angka punya satuan, skala, dan batas',
      'Setiap keadaan punya jalan keluar',
      'Kedua tim memakai contoh pesan yang sama sebagai uji'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: satu tabel untuk kode, dokumen, dan uji',

  konsep: `
**Sembilan diagram SysML**, yang paling sering dipakai

| Diagram | Menjawab |
|---|---|
| Kebutuhan | apa yang dijanjikan, dan siapa yang memenuhinya |
| Definisi blok (BDD) | terdiri dari apa |
| Blok internal (IBD) | tersambung bagaimana |
| Keadaan | berperilaku bagaimana |
| Urutan | siapa berbicara dengan siapa, kapan |
| Parametrik | rumus yang mengikat angkanya |

SysML adalah saudara UML. Yang ditambahkan: kebutuhan, aliran benda (listrik, air, panas), dan rumus. UML-nya ada di Analisis & Desain Sistem.

**Isi ICD untuk satu sambungan**

| Hal | Contoh |
|---|---|
| Fisik | konektor 4 kaki, 3,3 V, maksimum 50 mA |
| Listrik | UART 115.200, 8N1 |
| Bingkai | 0xAA, versi, jenis, panjang, isi, CRC-16 |
| Arti | suhu: int16, 0,1 °C, −400 sampai 1.250, 0x7FFF = tidak ada |
| Urutan byte | ujung kecil dulu |
| Waktu | setiap 1 detik ± 50 ms; dianggap putus setelah 3 detik |
| Kalau salah | dibuang, penghitung galat ditambah |

**Mesin keadaan yang sehat**

- Setiap keadaan bisa dicapai
- Setiap keadaan punya jalan keluar (kecuali yang memang akhir)
- Setiap pasangan (keadaan, kejadian) punya jawaban: pindah, abaikan, atau galat
- Setiap keadaan menunggu punya **batas waktu**

**Versi**: penerima menolak versi mayor yang tidak dikenal, dan **mengabaikan** kolom tambahan di belakang pada versi minor. Dengan begitu alat lama dan baru bisa hidup bersama.

**MBSE**: model menjadi sumber kebenaran, dan dokumen, kode tabel, serta uji dibangkitkan darinya. Manfaatnya datang dari satu hal: hanya ada **satu tempat** untuk mengubah sesuatu.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import struct

ICD = [("suhu", "h", 0.1, "C", -40, 125), ("lembap", "B", 0.5, "%", 0, 100), ("baterai", "H", 0.001, "V", 0, 5)]
FORMAT = "<BB" + "".join(f for _, f, *_ in ICD)             # < : ujung kecil dulu; versi, panjang, lalu isi

def kemas(d):
    isi = []
    for nama, _, skala, satuan, a, b in ICD:
        if not a <= d[nama] <= b: raise ValueError(f"{nama} {d[nama]} {satuan} di luar {a}..{b}")
        isi.append(round(d[nama] / skala))
    return struct.pack(FORMAT, 1, struct.calcsize(FORMAT) - 2, *isi)`,
      penjelasan: `
\`ICD\` adalah satu-satunya tempat yang menyebut skala, satuan, dan batas. Fungsi pengemas, pembongkar, tabel di dokumen, dan ujinya semua membaca daftar yang sama. Mengubah skala suhu berarti mengubah **satu** angka.

Tanda \`<\` pada format hanya satu huruf, dan melupakannya menyebabkan dua masalah: urutan byte ikut mesin, **dan** struct menyisipkan byte kosong supaya rata. Keduanya tidak terlihat di laptopmu dan muncul di alat orang lain.

Batas diperiksa saat **mengirim**. Kesalahan yang ditangkap di sumbernya jauh lebih mudah dicari daripada yang muncul di grafik tiga hari kemudian.
`
    }
  ],

  kode: {
    python: String.raw`# Memeriksa mesin keadaan, mengemas pesan dari satu tabel, salah paham antarmuka, dan diagram N2
import struct
M = {("mati", "tombol"): "siap", ("siap", "tombol"): "mati", ("siap", "mulai"): "isi air", ("isi air", "penuh"): "cuci", ("cuci", "selesai"): "buang", ("buang", "kosong"): "siap",
     ("cuci", "pintu dibuka"): "jeda", ("jeda", "pintu ditutup"): "cuci", ("isi air", "pintu dibuka"): "galat", ("uji pabrik", "tombol"): "mati"}
def periksa(M, awal):
    K = sorted({a for a, _ in M} | set(M.values())); E = sorted({e for _, e in M}); capai, antre = {awal}, [awal]
    while antre:
        k = antre.pop()
        for (a, _), b in M.items():
            if a == k and b not in capai: capai.add(b); antre.append(b)
    return K, E, [k for k in K if k not in capai], [k for k in K if not any(a == k for a, _ in M)], [(k, e) for k in K for e in E if (k, e) not in M]
K, E, tak, buntu, kosong = periksa(M, "mati")
print(f"1) Mesin cuci: {len(K)} keadaan, {len(E)} kejadian, {len(M)} panah")
print("   tidak bisa dicapai :", tak, "\n   tidak ada jalan keluar:", buntu)
print(f"   belum dijawab       : {len(kosong)} pasangan, misalnya", [f"{a} + {b}" for a, b in kosong if b == "pintu dibuka"])
print("   'buang + pintu dibuka' tidak dijawab: airnya bisa tumpah")

ICD = [("suhu", "h", 0.1, "C", -40, 125), ("lembap", "B", 0.5, "%", 0, 100), ("baterai", "H", 0.001, "V", 0, 5)]
F = "<BB" + "".join(r[1] for r in ICD)
def kemas(d):
    for n, _, _, s, a, b in ICD:
        if not a <= d[n] <= b: raise ValueError(f"{n} {d[n]} {s} di luar {a}..{b}")
    return struct.pack(F, 1, struct.calcsize(F) - 2, *(round(d[n] / k) for n, _, k, *_ in ICD))
def bongkar(p):
    v, panjang = p[0], p[1]
    if v != 1: raise ValueError(f"versi {v} tidak dikenal")
    return {n: round(x * k, 3) for (n, _, k, *_), x in zip(ICD, struct.unpack(F, p[:struct.calcsize(F)])[2:])}
p = kemas({"suhu": -7.3, "lembap": 81.5, "baterai": 3.712})
print("\n2) Pesan:", p.hex(" "), "->", bongkar(p)); print("   pesan versi minor dengan 2 byte tambahan tetap terbaca:", bongkar(p + b"\x10\x20") == bongkar(p))
for d in ({"suhu": 300, "lembap": 50, "baterai": 3.7},):
    try: kemas(d)
    except ValueError as e: print("   ditolak saat mengirim:", e)

print("\n3) Pesan yang sama dibaca oleh penerima yang salah paham")
print(f"   urutan byte terbalik : suhu {struct.unpack('>h', p[2:4])[0] * 0.1:.1f} C")
print(f"   lupa tanda           : suhu {struct.unpack('<H', p[2:4])[0] * 0.1:.1f} C")
print(f"   lupa skala           : suhu {struct.unpack('<h', p[2:4])[0]} C")
print(f"   ukuran tanpa '<'     : {struct.calcsize(F[1:])} byte, padahal kesepakatannya {struct.calcsize(F)}")

B = ["sensor", "pengendali", "motor", "radio"]
N = {("sensor", "pengendali"): "suhu 10/s", ("pengendali", "motor"): "PWM", ("motor", "pengendali"): "arus 1k/s", ("pengendali", "radio"): "laporan 1/m", ("radio", "pengendali"): "perintah"}
print("\n4) Diagram N2 (baris mengirim ke kolom)")
print("   " + " " * 12 + "".join(f"{b:<14}" for b in B))
for a in B: print(f"   {a:<12}" + "".join(f"{('[' + a[:9] + ']') if a == b else N.get((a, b), '-'):<14}" for b in B))`
  },

  output: `1) Mesin cuci: 8 keadaan, 7 kejadian, 10 panah
   tidak bisa dicapai : ['uji pabrik'] 
   tidak ada jalan keluar: ['galat']
   belum dijawab       : 46 pasangan, misalnya ['buang + pintu dibuka', 'galat + pintu dibuka', 'jeda + pintu dibuka', 'mati + pintu dibuka', 'siap + pintu dibuka', 'uji pabrik + pintu dibuka']
   'buang + pintu dibuka' tidak dijawab: airnya bisa tumpah

2) Pesan: 01 05 b7 ff a3 80 0e -> {'suhu': -7.3, 'lembap': 81.5, 'baterai': 3.712}
   pesan versi minor dengan 2 byte tambahan tetap terbaca: True
   ditolak saat mengirim: suhu 300 C di luar -40..125

3) Pesan yang sama dibaca oleh penerima yang salah paham
   urutan byte terbalik : suhu -1843.3 C
   lupa tanda           : suhu 6546.3 C
   lupa skala           : suhu -73 C
   ukuran tanpa '<'     : 8 byte, padahal kesepakatannya 7

4) Diagram N2 (baris mengirim ke kolom)
               sensor        pengendali    motor         radio         
   sensor      [sensor]      suhu 10/s     -             -             
   pengendali  -             [pengendal]   PWM           laporan 1/m   
   motor       -             arus 1k/s     [motor]       -             
   radio       -             perintah      -             [radio]`,

  proyek: [
    {
      nama: 'Kontrak di antara aplikasi dan API-nya (toko Flutter, tugas kelompok)',
      isi: `Tugas kelompok toko daring kami terdiri dari dua bagian: aplikasi Flutter dan API-nya. Di antara keduanya mengalir JSON. Itu **antarmuka**, dan ICD-nya biasanya hanya ada di kepala orang yang menulis API.

JSON menyelesaikan masalah urutan byte, tetapi tidak menyelesaikan masalah **arti**. Apakah \`"harga": 15000\` itu rupiah atau sen? Apakah stok \`null\` berarti habis atau tidak diketahui? Apakah tanggalnya waktu setempat? Aplikasi yang menebak akan benar hampir selalu, dan salah di hari yang paling tidak nyaman.

Versi termurah dari ICD untuk proyek seperti itu bukan dokumen tebal. Cukup satu berkas contoh jawaban untuk setiap alamat, disimpan di repo, dan **dipakai oleh uji di kedua sisi**. Kalau pembuat API mengubah nama kolom, ujinya gagal di tempatnya sendiri, bukan di ponsel penguji.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menulis "suhu" tanpa satuan dan skala.', kenapa: 'Penerima menebak.', benar: 'Tulis tipe, skala, satuan, batas, dan nilai "tidak ada".' },
    { salah: 'Menggambar hanya jalan yang lancar.', kenapa: 'Pintu yang dibuka saat membuang air tidak terjawab.', benar: 'Isi semua kotak tabel keadaan × kejadian.' },
    { salah: 'Keadaan "menunggu" tanpa batas waktu.', kenapa: 'Alat menggantung selamanya.', benar: 'Setiap penantian punya batas.' },
    { salah: 'Diagram yang tidak pernah diperbarui.', kenapa: 'Lebih menyesatkan daripada tidak ada.', benar: 'Bangkitkan dari tabel, atau hapus.' }
  ],

  analogi: `Bayangkan **dua orang memesan kue lewat telepon**.

"Kuenya yang besar, ya." Besar menurut siapa? "Diantar jam tujuh." Pagi atau malam?

Toko kue yang baik mengulang: "Diameter 24 sentimeter, tulisan 'Selamat Ulang Tahun', diantar jam 19.00, bayar di tempat." Pengulangan itu terasa cerewet. Itulah **ICD**, dan itulah sebabnya kuenya benar.`,

  latihan: [
    `Pesan berisi byte \`F6 FF\` (ujung kecil dulu, bertanda, skala 0,1 °C). Berapa suhunya?`,
    'Mesin keadaan punya 5 keadaan dan 6 kejadian dengan 11 panah. Berapa pasangan yang belum dijawab?',
    'Lengkapi ICD ini: "Alat mengirim kecepatan motor ke layar lewat UART."',
    'Tulis pembangkit uji dari mesin keadaan: urutan kejadian terpendek yang melewati setiap panah.',
    'Dua tim menemukan bahwa ICD-nya salah setelah 200 alat terpasang. Alat lama mengirim suhu dalam °F, dokumen berkata °C. Susun jalan keluarnya.'
  ],
  kunci: [
    {
      petunjuk: 'Balik urutannya, lalu baca sebagai bilangan bertanda.',
      jawab: '0xFFF6 = −10. Dikali 0,1 = **−1,0 °C**'
    },
    {
      petunjuk: 'Semua pasangan dikurangi panahnya.',
      jawab: `5 × 6 − 11 = **19**

Setiap satu dari 19 itu harus menjadi "abaikan", "galat", atau panah baru. Keputusannya sadar.`
    },
    {
      petunjuk: 'Fisik, bingkai, arti, waktu, dan kegagalan.',
      jawab: `- **Fisik**: konektor 3 kaki (TX, RX, GND), 3,3 V, kabel paling panjang 1 m
- **Listrik**: 115.200 bps, 8N1
- **Bingkai**: 0xAA, versi (1), panjang, isi, CRC-8 polinomial 0x07
- **Isi**: kecepatan int16, 1 putaran/menit, ujung kecil dulu, −6.000 sampai 6.000, positif = searah jarum jam dilihat dari poros. 0x7FFF = sensor rusak
- **Waktu**: setiap 100 ms ± 10 ms. Layar menulis "--" kalau 500 ms tidak ada pesan
- **Salah CRC**: dibuang, tidak dibalas
- **Contoh**: 1.500 putaran/menit → \`AA 01 02 DC 05 CRC\``
    },
    {
      petunjuk: 'Cari jalan terpendek ke panah yang belum dilewati, berulang kali.',
      bahasa: 'python',
      kode: `from collections import deque
M = {("mati", "tombol"): "siap", ("siap", "tombol"): "mati", ("siap", "mulai"): "isi", ("isi", "penuh"): "cuci", ("cuci", "selesai"): "buang",
     ("buang", "kosong"): "siap", ("cuci", "buka"): "jeda", ("jeda", "tutup"): "cuci", ("isi", "macet"): "galat", ("galat", "tombol"): "mati"}
def jalan(k, sisa):
    q, lihat = deque([(k, [])]), {k}
    while q:
        s, j = q.popleft()
        for (a, e), b in M.items():
            if a != s: continue
            if (a, e) in sisa: return j + [e], b
            if b not in lihat: lihat.add(b); q.append((b, j + [e]))
    return None, k
sisa, k, urut = set(M), "mati", []
while sisa:
    j, _ = jalan(k, sisa)
    if j is None: print("panah yang tidak bisa dicapai:", sisa); break
    for e in j: sisa.discard((k, e)); k = M[(k, e)]; urut.append(e)
print(f"{len(urut)} kejadian melewati {len(M)} panah:")
print("  " + " > ".join(urut))
print("  berakhir di:", k)`,
      keluaran: `15 kejadian melewati 10 panah:
  tombol > tombol > tombol > mulai > penuh > selesai > kosong > mulai > macet > tombol > tombol > mulai > penuh > buka > tutup
  berakhir di: cuci`,
      catatan: 'Satu urutan pendek menguji semua perpindahan yang sah. Untuk yang tidak sah, kirim setiap kejadian lain di setiap keadaan dan pastikan keadaannya tidak berubah.'
    },
    {
      petunjuk: 'Jangan mengubah arti di tempat. Tambahkan yang baru, lalu pindahkan perlahan.',
      jawab: `1. **Kenali yang lama**: apakah ada nomor versi? Kalau ada, versi 1 berarti °F. Perbaiki dokumennya supaya jujur: "versi 1 mengirim °F"
2. **Versi 2** mengirim °C, dengan byte versi yang berbeda
3. **Server** menerima keduanya dan mengubah versi 1 di satu tempat, tepat di pintu masuk. Bagian lain hanya mengenal °C
4. **Data lama** di basis data: tandai, ubah dengan skrip yang bisa diulang, dan simpan nilai aslinya
5. Alat diperbarui bertahap. Pantau berapa yang masih versi 1. Hapus penerjemahnya setelah nol selama tiga bulan

Kalau **tidak ada** nomor versi, server terpaksa membedakan dari nomor seri. Itulah kenapa satu byte versi di pesan pertama yang pernah dikirim adalah byte paling murah dalam seluruh proyek.`
    }
  ]
});

TOPICS.push({
  id: 'rsbk-andal',
  judul: 'Menganalisis Kegagalan: FMEA & Pohon Kesalahan',
  kategori: 'rsbk',
  tag: ['FMEA', 'FTA', 'RPN', 'cut set', 'titik gagal tunggal', 'penyebab bersama', 'redundansi', 'peluang gagal'],
  ringkas: 'Ada dua cara mencari masalah sebelum terjadi: mulai dari setiap baut, atau mulai dari bencananya.',

  fungsi: `**Menemukan cara sistem akan gagal selagi memperbaikinya masih berupa coretan pensil.**

Terpakai di:

- **Alat medis, mobil, pesawat**
- **Server dan layanan** yang tidak boleh mati
- **Tugas akhir**: bab yang membuat penguji terkesan
- **Kejadian nyata**: mencari sebab dari akibat`,

  feynman: {
    inti: `Cara pertama: ambil setiap bagian dan tanyakan, "Kalau **ini** rusak, apa yang terjadi?" Sekrup kendur. Kabel putus. Sensor macet. Tulis akibatnya, seberapa parah, seberapa sering, dan apakah ketahuan. Itulah **FMEA**. Dari bawah ke atas.

Cara kedua: bayangkan bencananya dulu. "Air meluap." Lalu bertanya, "Apa yang harus terjadi supaya itu mungkin?" Pompa tidak berhenti **dan** pelampung darurat gagal. Kenapa pompa tidak berhenti? Sensornya macet **atau** relaynya lengket. Itulah **pohon kesalahan**. Dari atas ke bawah.

Pohon memperlihatkan sesuatu yang indah. Selama ada kata "**dan**", kamu aman: butuh dua kesialan sekaligus. Yang berbahaya adalah jalur yang hanya berisi "**atau**", sebab satu kerusakan cukup untuk menjatuhkan semuanya. Itulah **titik gagal tunggal**.`,
    istilah: [
      { awam: 'dari bagian ke akibat', teknis: 'FMEA' },
      { awam: 'dari akibat ke sebab', teknis: 'pohon kesalahan (FTA)' },
      { awam: 'kumpulan kerusakan terkecil yang menjatuhkan sistem', teknis: 'minimal cut set' },
      { awam: 'satu kerusakan cukup', teknis: 'titik gagal tunggal' },
      { awam: 'satu sebab merusak dua cadangan', teknis: 'common cause' }
    ],
    uji: [
      'Kenapa mengalikan parah × sering × tersembunyi bisa menyesatkan?',
      'Apa arti cut set yang isinya hanya satu?',
      'Kenapa dua sensor dari pabrik dan kelompok produksi yang sama bukan dua sensor?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun FMEA satu halaman, menggambar pohon kesalahan, dan menghitung perbaikan mana yang paling berguna.',
    alat: ['Diagram blok', 'Tabel', 'Python'],
    langkah: [
      { judul: 'Mulai dari diagram blok', isi: 'Setiap blok dan **setiap garis**.' },
      { judul: 'Tulis 2–3 cara gagal untuk masing-masing', isi: 'Mati, macet di satu nilai, salah sedikit, terlambat.' },
      { judul: 'Nilai keparahannya', isi: 'Yang melukai orang dikerjakan apa pun peluangnya.' },
      { judul: 'Gambar pohon untuk satu bencana terburuk', isi: 'Berhenti di kejadian yang peluangnya kamu ketahui.' },
      { judul: 'Cari cut set berisi satu', isi: 'Tambahkan "dan" di sana.' }
    ],
    cek: [
      'Setiap cara gagal yang parah punya tindakan dan pemilik',
      '"Tidak ketahuan" dianggap masalah tersendiri',
      'Diulang setiap kali rancangannya berubah'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: mencari semua kombinasi yang menjatuhkan sistem',

  konsep: `
**FMEA**

| Kolom | Isi |
|---|---|
| Bagian, fungsi | sensor suhu, membaca air |
| Cara gagal | macet di nilai terakhir |
| Akibat | pemanas terus menyala |
| Keparahan (S) 1–10 | 9 |
| Sering (O) 1–10 | 4 |
| Tersembunyi (D) 1–10 | 8 (tidak ada yang memberi tahu) |
| Tindakan | bandingkan dengan laju pemanasan |

**RPN = S × O × D**. Mudah, tetapi cacat: 10 × 2 × 2 = 40 (bisa membunuh) tampak lebih ringan daripada 3 × 5 × 5 = 75 (mengganggu). Aturan modern: urutkan menurut **S dulu**, baru O, lalu D.

**Pohon kesalahan**

- Gerbang ATAU: \`P = 1 − (1 − P₁)(1 − P₂) ≈ P₁ + P₂\`
- Gerbang DAN: \`P = P₁ × P₂\`, **kalau** saling bebas

**Minimal cut set**: kumpulan terkecil yang kalau semuanya gagal, bencananya terjadi. Peluang puncak kira-kira jumlah peluang semua cut set.

**Ukuran penting**

- **Fussell–Vesely**: berapa persen bencana yang melibatkan bagian ini? Kalau besar, perbaiki
- **RAW**: berapa kali lipat risikonya kalau bagian ini mati? Kalau besar, jaga jangan sampai mati

**Penyebab bersama**: model β. Dari semua kegagalan, sebagian (β = 2–10%) mengenai semua cadangan sekaligus. Dua cadangan dengan P = 0,01 dan β = 5%:

\`P ≈ 0,01² + 0,05 × 0,01 = 0,0001 + 0,0005\`

Yang kedua menang. Menambah cadangan ketiga hampir tidak menolong. **Membedakannya** menolong.

**FMEA menemukan yang tunggal. FTA menemukan gabungan.** Pakai keduanya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`from itertools import product

POHON = {"meluap": ("DAN", ["pompa jalan terus", "darurat gagal"]),
         "pompa jalan terus": ("ATAU", ["sensor macet", "relay lengket", "program hang"]),
         "darurat gagal": ("ATAU", ["pelampung tersangkut", "relay lengket"])}

def cut(k):
    if k not in POHON: return {frozenset([k])}
    jenis, anak = POHON[k]; c = [cut(a) for a in anak]
    h = set().union(*c) if jenis == "ATAU" else {frozenset().union(*p) for p in product(*c)}
    return {x for x in h if not any(y < x for y in h)}                # buang yang memuat cut set lebih kecil`,
      penjelasan: `
ATAU menggabungkan daftarnya. DAN mengambil semua **pasangan**. Dua baris itu sudah seluruh aljabarnya.

Baris terakhir membuang yang mubazir. Kalau "relay lengket" sendirian sudah cukup, "relay lengket + sensor macet" tidak menambah pengetahuan.

Lihat apa yang terjadi di sini. Pohonnya punya gerbang DAN di puncak, sehingga tampak aman. Tetapi relay yang **sama** muncul di kedua sisi. Hasilnya cut set berisi satu. Rancangan yang terlihat punya cadangan ternyata punya titik gagal tunggal, dan hampir tidak ada orang yang melihatnya di gambar.
`
    }
  ],

  kode: {
    python: String.raw`# FMEA diurutkan dua cara, pohon kesalahan, cut set, ukuran penting, dan penyebab bersama
from itertools import product
import math
F = [("sensor suhu", "macet di nilai lama", 9, 4, 8), ("sensor suhu", "kabel putus", 6, 3, 2), ("relay pemanas", "kontak lengket", 10, 2, 3), ("layar", "gelap sebagian", 3, 5, 5), ("Wi-Fi", "putus sejam", 2, 9, 5), ("catu daya", "tegangan turun", 5, 3, 6)]
print("1) FMEA pemanas air: urutan menurut RPN dan menurut keparahan")
a = sorted(F, key=lambda f: -f[2] * f[3] * f[4]); b = sorted(F, key=lambda f: (-f[2], -f[3], -f[4]))
for i, (x, y) in enumerate(zip(a, b), 1): print(f"   {i}. {x[0] + ' ' + x[1]:<32} RPN {x[2] * x[3] * x[4]:>3}   |  {y[0] + ' ' + y[1]:<32} S {y[2]}")

P = {"sensor macet": 0.02, "relay lengket": 0.004, "program hang": 0.01, "pelampung tersangkut": 0.03, "relay darurat lengket": 0.004}
def cut(T, k):
    if k not in T: return {frozenset([k])}
    j, anak = T[k]; c = [cut(T, x) for x in anak]; h = set().union(*c) if j == "ATAU" else {frozenset().union(*p) for p in product(*c)}
    return {x for x in h if not any(y < x for y in h)}
def peluang(C, P):
    n = sorted(P); total = 0
    for s in product((0, 1), repeat=len(n)):
        g = {k for k, v in zip(n, s) if v}
        if any(c <= g for c in C): total += math.prod(P[k] if v else 1 - P[k] for k, v in zip(n, s))
    return total
A = {"meluap": ("DAN", ["pompa jalan terus", "darurat gagal"]), "pompa jalan terus": ("ATAU", ["sensor macet", "relay lengket", "program hang"]), "darurat gagal": ("ATAU", ["pelampung tersangkut", "relay lengket"])}
B = {**A, "darurat gagal": ("ATAU", ["pelampung tersangkut", "relay darurat lengket"])}
print("\n2) Tangki meluap dalam setahun")
for nama, T in (("satu relay untuk keduanya", A), ("relay darurat terpisah", B)):
    C = cut(T, "meluap"); p = peluang(C, P); print(f"   {nama}: peluang {p:.5f} (sekali dalam {1 / p:,.0f} tahun)")
    for c in sorted(C, key=lambda c: -math.prod(P[k] for k in c))[:3]: print(f"      {math.prod(P[k] for k in c):.6f}  {' + '.join(sorted(c))}{'   <- titik gagal tunggal' if len(c) == 1 else ''}")

print("\n3) Bagian mana yang diperbaiki dulu? (rancangan dengan relay terpisah)")
C = cut(B, "meluap"); p = peluang(C, P)
for k in sorted((k for k in P if any(k in c for c in C)), key=lambda k: peluang(C, {**P, k: 0})):
    print(f"   {k:<22} kalau sempurna risiko turun {1 - peluang(C, {**P, k: 0}) / p:4.0%}, kalau mati naik {peluang(C, {**P, k: 1}) / p:4.0f} kali")

print("\n4) Menambah cadangan sensor (masing-masing gagal 1%), dengan dan tanpa penyebab bersama")
for n in (1, 2, 3):
    print(f"   {n} sensor: saling bebas {0.01 ** n:.0e}   sejenis (beta 5%) {(0.0095 ** n + 0.0005 if n > 1 else 0.01):.2e}   beda jenis (beta 0,5%) {(0.00995 ** n + 0.00005 if n > 1 else 0.01):.2e}")`
  },

  output: `1) FMEA pemanas air: urutan menurut RPN dan menurut keparahan
   1. sensor suhu macet di nilai lama  RPN 288   |  relay pemanas kontak lengket     S 10
   2. Wi-Fi putus sejam                RPN  90   |  sensor suhu macet di nilai lama  S 9
   3. catu daya tegangan turun         RPN  90   |  sensor suhu kabel putus          S 6
   4. layar gelap sebagian             RPN  75   |  catu daya tegangan turun         S 5
   5. relay pemanas kontak lengket     RPN  60   |  layar gelap sebagian             S 3
   6. sensor suhu kabel putus          RPN  36   |  Wi-Fi putus sejam                S 2

2) Tangki meluap dalam setahun
   satu relay untuk keduanya: peluang 0.00489 (sekali dalam 204 tahun)
      0.004000  relay lengket   <- titik gagal tunggal
      0.000600  pelampung tersangkut + sensor macet
      0.000300  pelampung tersangkut + program hang
   relay darurat terpisah: peluang 0.00114 (sekali dalam 876 tahun)
      0.000600  pelampung tersangkut + sensor macet
      0.000300  pelampung tersangkut + program hang
      0.000120  pelampung tersangkut + relay lengket

3) Bagian mana yang diperbaiki dulu? (rancangan dengan relay terpisah)
   pelampung tersangkut   kalau sempurna risiko turun  88%, kalau mati naik   30 kali
   sensor macet           kalau sempurna risiko turun  59%, kalau mati naik   30 kali
   program hang           kalau sempurna risiko turun  29%, kalau mati naik   30 kali
   relay lengket          kalau sempurna risiko turun  12%, kalau mati naik   30 kali
   relay darurat lengket  kalau sempurna risiko turun  11%, kalau mati naik   30 kali

4) Menambah cadangan sensor (masing-masing gagal 1%), dengan dan tanpa penyebab bersama
   1 sensor: saling bebas 1e-02   sejenis (beta 5%) 1.00e-02   beda jenis (beta 0,5%) 1.00e-02
   2 sensor: saling bebas 1e-04   sejenis (beta 5%) 5.90e-04   beda jenis (beta 0,5%) 1.49e-04
   3 sensor: saling bebas 1e-06   sejenis (beta 5%) 5.01e-04   beda jenis (beta 0,5%) 5.10e-05`,

  proyek: [
    {
      nama: 'Ketika WhatsApp tidak terkirim (aplikasi laundry)',
      isi: `Aplikasi laundry mengabari pelanggan lewat **WhatsApp API**, dan menjanjikan selesai dalam 24, 48, atau 72 jam. Itu baris FMEA yang bagus untuk latihan.

| Cara gagal | Akibat | S | O | D |
|---|---|---|---|---|
| Pesan ditolak API | pelanggan tidak tahu cuciannya selesai | 4 | 3 | **8** |
| Nomor salah ketik | orang lain mendapat pesannya | 5 | 4 | **9** |
| Token kedaluwarsa | semua pesan gagal sejak hari itu | 6 | 2 | **9** |

Angka D yang tinggi menceritakan masalah sebenarnya: tidak ada yang **tahu** bahwa pesannya gagal. Pelanggan yang tidak dikabari tidak akan mengeluh karena tidak dikabari. Ia hanya merasa laundry itu lambat.

Tindakannya tidak perlu mahal: simpan status setiap pesan, dan tampilkan di dasbor kasir "3 pelanggan belum dikabari, telepon". Itu menurunkan D dari 9 menjadi 2, tanpa membuat WhatsApp lebih andal sedikit pun. Sering kali, **membuat kegagalan terlihat** lebih murah daripada mencegahnya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengurutkan hanya menurut RPN.', kenapa: 'Yang bisa membunuh kalah oleh yang sering mengganggu.', benar: 'Keparahan dulu.' },
    { salah: 'Hanya memikirkan "mati".', kenapa: 'Yang macet di nilai wajar jauh lebih berbahaya.', benar: 'Tulis juga: macet, melenceng, terlambat.' },
    { salah: 'Mengalikan peluang dua cadangan sejenis.', kenapa: 'Panas atau bug yang sama menjatuhkan keduanya.', benar: 'Tambahkan suku β.' },
    { salah: 'Membuat FMEA setelah alatnya jadi.', kenapa: 'Menjadi dokumen, bukan alat berpikir.', benar: 'Buat saat masih berupa diagram blok.' }
  ],

  analogi: `Bayangkan **mencegah telat ke ujian**.

**FMEA**: motor mogok, ban bocor, alarm tidak bunyi, hujan. Tulis satu per satu, siapkan jawabannya.

**Pohon kesalahan**: "Telat ujian." Karena bangun kesiangan **atau** perjalanan terganggu. Bangun kesiangan karena alarm ponsel mati **dan** teman tidak menelepon.

Dua alarm di ponsel yang **sama** bukan dua alarm. Kalau baterainya habis, keduanya diam. Itulah penyebab bersama.`,

  latihan: [
    'Pohon: puncak = A DAN (B ATAU C). Tulis semua cut set-nya. Kalau P(A) = 0,1, P(B) = 0,02, dan P(C) = 0,03, berapa peluang puncaknya?',
    'Dua cara gagal: (S 10, O 2, D 3) dan (S 4, O 6, D 4). Hitung RPN-nya. Mana yang dikerjakan dulu?',
    'Dua catu daya gagal 2% per tahun, β = 5%. Berapa peluang keduanya gagal? Berapa kalau β = 1%?',
    'Tulis program yang membaca daftar sambungan sebuah sistem dan menemukan semua titik gagal tunggal di antara sensor dan server.',
    'Buat FMEA (6 baris) dan pohon kesalahan untuk "pintu otomatis mengunci orang di dalam saat kebakaran".'
  ],
  kunci: [
    {
      petunjuk: 'DAN memasangkan A dengan setiap isi ATAU.',
      jawab: `Cut set: **{A, B}** dan **{A, C}**

P(B ATAU C) = 1 − 0,98 × 0,97 = 0,0494

Puncak: 0,1 × 0,0494 = **0,00494**`
    },
    {
      petunjuk: 'Kalikan, lalu curigai hasilnya.',
      jawab: `RPN: 60 dan 96

Dikerjakan dulu: **yang pertama**, karena keparahannya 10. Angka RPN yang lebih kecil tidak mengubah kenyataan bahwa ia bisa melukai.`
    },
    {
      petunjuk: 'P² ditambah β·P.',
      jawab: `β 5%: 0,0004 + 0,001 = **0,0014**

β 1%: 0,0004 + 0,0002 = **0,0006**

Tanpa β orang mengira 0,0004. Kenyataannya tiga setengah kali lebih buruk.`
    },
    {
      petunjuk: 'Hapus setiap bagian satu per satu, lalu periksa apakah masih ada jalan.',
      bahasa: 'python',
      kode: `S = [("sensor A", "node 1"), ("sensor B", "node 2"), ("node 1", "gateway"), ("node 2", "gateway"), ("gateway", "router"), ("gateway", "modem 4G"),
     ("router", "internet"), ("modem 4G", "internet"), ("internet", "server"), ("server", "basis data")]
def sampai(S, mati, dari, ke):
    lihat, q = {d for d in dari if d != mati}, [d for d in dari if d != mati]
    while q:
        x = q.pop()
        for a, b in S:
            if a == x and b != mati and b not in lihat: lihat.add(b); q.append(b)
    return ke in lihat
dari, ke = ["sensor A", "sensor B"], "basis data"
semua = sorted({x for s in S for x in s} - {ke})
tunggal = [x for x in semua if not sampai(S, x, dari, ke)]
print("titik gagal tunggal:", ", ".join(tunggal))
pasang = [(a, b) for i, a in enumerate(semua) for b in semua[i + 1:] if a not in tunggal and b not in tunggal
          and not sampai([s for s in S if b not in s], a, [d for d in dari if d != b], ke)]
print("pasangan berbahaya :", "; ".join(" + ".join(p) for p in pasang))`,
      keluaran: `titik gagal tunggal: gateway, internet, server
pasangan berbahaya : modem 4G + router; node 1 + node 2; node 1 + sensor B; node 2 + sensor A; sensor A + sensor B`,
      catatan: 'Router dan modem yang rajin dicadangkan tidak menolong kalau keduanya bergantung pada satu gateway. Uang untuk modem 4G mungkin lebih berguna untuk gateway kedua.'
    },
    {
      petunjuk: 'Bencananya: orang tidak bisa keluar. Prinsipnya: gagal harus berarti **terbuka**.',
      jawab: `| Bagian | Cara gagal | Akibat | S |
|---|---|---|---|
| Catu daya | padam | kunci tetap tertutup (kalau jenisnya terkunci saat mati) | 10 |
| Alarm kebakaran | sinyal tidak sampai | pintu tidak terbuka sendiri | 10 |
| Tombol keluar | kabel putus | tidak ada reaksi | 9 |
| Program | hang | semua perintah diabaikan | 10 |
| Kunci magnet | lengket | tertahan walaupun dilepas | 9 |
| Sensor gerak | kotor | tidak membuka otomatis | 6 |

**Pohon**: terkunci = (alarm gagal membuka) **DAN** (tombol gagal) **DAN** (gagang mekanis gagal)

Dengan kunci yang dilepas program, "program hang" muncul di dua cabang pertama: penyebab bersama.

**Perbaikan**

1. Pilih kunci yang **terbuka saat listrik mati**
2. Relay alarm memutus daya kunci **langsung**, tidak lewat program
3. Gagang mekanis dari dalam yang selalu bekerja, apa pun keadaan elektroniknya
4. Uji setiap bulan: tarik alarm, lihat pintunya

Perbaikan nomor 3 tidak punya elektronik sama sekali. Untuk keselamatan, itulah keunggulannya.`
    }
  ]
});

TOPICS.push({
  id: 'rsbk-selamat',
  judul: 'Rekayasa Keselamatan: Bahaya, SIL & Keadaan Aman',
  kategori: 'rsbk',
  tag: ['keselamatan fungsional', 'SIL', 'matriks risiko', 'keadaan aman', 'interlock', 'STPA', 'sistem kritis', 'uji berkala'],
  ringkas: 'Sistem yang andal selalu bekerja. Sistem yang selamat tidak melukai siapa pun, terutama saat tidak bekerja.',

  fungsi: `**Memastikan alat gagal dengan cara yang tidak melukai orang.**

Terpakai di:

- **Mesin pabrik**, lift, pintu otomatis
- **Kendaraan** dan robot
- **Alat medis** dan pemanas
- **Lampu lalu lintas**, palang kereta`,

  feynman: {
    inti: `Lift tua yang talinya putus tidak jatuh. Rem di sisinya menjepit rel, dan rem itu **ditahan terbuka** oleh tali. Begitu talinya putus, tidak ada lagi yang menahannya. Tidak ada komputer, tidak ada sensor. Kegagalannya sendiri yang mengerem.

Itulah gagasan terpenting halaman ini: tanyakan, "Kalau semuanya mati, **ke mana sistem ini jatuh?**" Lalu atur supaya jatuhnya ke tempat yang aman. Itu disebut **keadaan aman**. Untuk pemanas: mati. Untuk lampu lalu lintas: merah berkedip. Untuk pesawat: tidak ada. Itulah kenapa pesawat jauh lebih mahal.

Selamat dan andal adalah dua hal berbeda. Mobil yang tidak pernah menyala sangat selamat, dan tidak berguna. Mobil yang selalu menyala walaupun remnya rusak sangat andal, dan berbahaya.`,
    istilah: [
      { awam: 'sesuatu yang bisa melukai', teknis: 'bahaya (hazard)' },
      { awam: 'parah dikali mungkin', teknis: 'risiko' },
      { awam: 'ke mana sistem jatuh saat gagal', teknis: 'keadaan aman' },
      { awam: 'tingkat kepercayaan fungsi pengaman', teknis: 'SIL' },
      { awam: 'dua hal yang tidak boleh terjadi bersamaan', teknis: 'interlock' }
    ],
    uji: [
      'Apa keadaan aman untuk ventilator pasien? Kenapa itu sulit?',
      'Kenapa fungsi pengaman sebaiknya terpisah dari fungsi pengendali?',
      'Kenapa alat pengaman yang jarang bekerja harus diuji berkala?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mendaftar bahaya, menilai risikonya, menentukan keadaan aman, dan menghitung selang uji alat pengaman.',
    alat: ['Diagram blok', 'Tabel bahaya', 'Python'],
    langkah: [
      { judul: 'Cari sumber tenaganya', isi: 'Panas, listrik, gerak, tekanan, bahan kimia. Bahaya selalu tenaga yang lepas.' },
      { judul: 'Nilai risikonya tanpa pengaman', isi: 'Seberapa parah, seberapa sering orang ada di sana.' },
      { judul: 'Hilangkan dulu', isi: 'Tegangan 12 V tidak perlu pelindung sengatan.' },
      { judul: 'Lalu lindungi, terakhir baru beri peringatan', isi: 'Stiker adalah pertahanan terlemah.' },
      { judul: 'Tentukan keadaan amannya dan ujilah', isi: 'Cabut listriknya saat sedang bekerja.' }
    ],
    cek: [
      'Setiap bahaya parah punya pengaman yang tidak bergantung pada program utama',
      'Kegagalan pengaman bisa ketahuan',
      'Ada jadwal uji berkala'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: seberapa sering pengaman harus diuji',

  konsep: `
**Urutan mengatasi bahaya**: hilangkan → ganti → sekat → kendalikan otomatis → aturan dan pelatihan → alat pelindung diri. Makin ke kanan makin bergantung pada manusia yang tidak pernah lupa.

**Matriks risiko**

| | Jarang | Kadang | Sering |
|---|---|---|---|
| Luka ringan | rendah | rendah | sedang |
| Cacat | sedang | tinggi | tinggi |
| Meninggal | tinggi | tidak boleh | tidak boleh |

**SIL** (IEC 61508): peluang pengaman gagal **saat dibutuhkan** (PFD)

| SIL | PFD | Mengurangi risiko |
|---|---|---|
| 1 | 10⁻² – 10⁻¹ | 10–100 kali |
| 2 | 10⁻³ – 10⁻² | 100–1.000 |
| 3 | 10⁻⁴ – 10⁻³ | 1.000–10.000 |
| 4 | 10⁻⁵ – 10⁻⁴ | 10.000–100.000 |

**Satu pengaman yang diuji setiap T jam**: \`PFD ≈ λ_DU · T/2\`

λ_DU adalah laju kegagalan berbahaya yang **tidak ketahuan**. Dua tuas: buat supaya ketahuan (diagnosa sendiri), atau uji lebih sering.

**Susunan pemungutan suara**

| Susunan | Selamat | Sering berhenti palsu |
|---|---|---|
| 1oo1 | dasar | dasar |
| 1oo2 (satu cukup) | paling selamat | lebih sering |
| 2oo2 (harus dua) | kurang selamat | jarang |
| 2oo3 (mayoritas) | selamat | jarang |

**Pola yang teruji**

- **Kabel aktif-tertutup**: tombol darurat memakai sambungan yang **terputus** saat ditekan. Kabel putus = berhenti
- **Watchdog** eksternal dengan sumber waktu sendiri
- **Interlock** perangkat keras: dua lampu hijau yang bersilangan tidak mungkin menyala bersama
- **Dua saluran** yang saling memeriksa

**STPA**: kecelakaan bisa terjadi walaupun **tidak ada yang rusak**. Tanyakan untuk setiap perintah: apa yang terjadi kalau tidak diberikan, diberikan padahal tidak boleh, terlalu cepat atau lambat, atau terlalu lama?
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def pfd(laju_du, T, susunan="1oo1", beta=0.05):
    x = laju_du * T
    if susunan == "1oo1": return x / 2
    if susunan == "1oo2": return x * x / 3 + beta * x / 2
    if susunan == "2oo3": return x * x + beta * x / 2

def sil(p):
    return next((s for s, b in ((4, 1e-4), (3, 1e-3), (2, 1e-2), (1, 1e-1)) if p < b), 0)`,
      penjelasan: `
Kenapa **setengah** T? Karena pengaman yang rusak di hari acak rata-rata sudah rusak selama setengah selang uji ketika orang memeriksanya.

Rumus itu memperlihatkan sesuatu yang tidak disukai manajer: SIL bukan sifat **alatnya** saja. Alat yang sama menjadi SIL 2 kalau diuji setiap tahun, dan SIL 1 kalau diuji setiap sepuluh tahun. Membeli yang mahal lalu tidak pernah mengujinya hanya membeli stiker.

Suku \`beta\` muncul lagi. Untuk dua pengaman yang sejenis, suku itulah yang menentukan hasilnya.
`
    }
  ],

  kode: {
    python: String.raw`# Risiko, SIL dan selang uji, pemungutan suara, keadaan aman, dan interlock lampu lalu lintas
import random
random.seed(12)
def pfd(l, T, s="1oo1", b=0.05): x = l * T; return {"1oo1": x / 2, "1oo2": x * x / 3 + b * x / 2, "2oo3": x * x + b * x / 2}[s]
def sil(p): return next((s for s, b in ((4, 1e-4), (3, 1e-3), (2, 1e-2), (1, 1e-1)) if p < b), 0)
print("1) Ketel meledak: 0,1 kali per tahun tanpa pengaman, yang boleh 0,00005")
butuh = 0.00005 / 0.1; print(f"   pengaman harus gagal paling sering {butuh:.0e} -> SIL {sil(butuh * 0.999)}")
for s in ("1oo1", "1oo2", "2oo3"):
    print(f"   {s}: " + "   ".join(f"uji tiap {n}: {pfd(2e-6, j, s):.1e} (SIL {sil(pfd(2e-6, j, s))})" for n, j in (("bulan", 730), ("tahun", 8760), ("10 th", 87600))))

def pungut(k, n, bahaya, p_gagal, p_palsu, N=200000):
    luput = palsu = 0
    for _ in range(N):
        s = sum(random.random() > p_gagal for _ in range(n)) if bahaya else sum(random.random() < p_palsu for _ in range(n)); luput += bahaya and s < k; palsu += (not bahaya) and s >= k
    return (luput or palsu) / N
print("\n2) Sensor gagal melihat bahaya 2%, membunyikan palsu 3%")
for n, k, m in (("1oo1", 1, 1), ("1oo2", 1, 2), ("2oo2", 2, 2), ("2oo3", 2, 3)): print(f"   {n}: bahaya terlewat {pungut(k, m, 1, .02, .03):.3%}, berhenti palsu {pungut(k, m, 0, .02, .03):.3%}")

print("\n3) Ke mana sistem jatuh? (1 = kejadian, 0 = tidak)")
for nama, tutup in (("tombol darurat aktif-terbuka", False), ("tombol darurat aktif-tertutup", True)):
    for ditekan, putus in ((1, 0), (0, 1), (1, 1)):
        arus = (not ditekan if tutup else ditekan) and not putus; berhenti = (not arus) if tutup else arus
        print(f"   {nama:<30} ditekan {ditekan}, kabel putus {putus} -> {'berhenti' if berhenti else 'JALAN TERUS' + (' (berbahaya!)' if ditekan else ' (tidak ada yang tahu)')}")

print("\n4) Lampu persimpangan, program dibuat ngawur 1 dari 200 langkah")
def lampu(interlock, N=100000):
    tabrak = padam = 0; h = [1, 0]
    for t in range(N):
        minta = [1, 0] if t // 30 % 2 == 0 else [0, 1]
        if random.random() < 0.005: minta = [random.randint(0, 1), random.randint(0, 1)]
        if interlock and minta == [1, 1]: minta = [0, 0]; padam += 1       # rangkaian relay, bukan program
        tabrak += minta == [1, 1]
    return tabrak, padam
for i in (0, 1): a, b = lampu(i); print(f"   {'dengan' if i else 'tanpa '} interlock: hijau bersamaan {a} kali, dipaksa merah semua {b} kali")`
  },

  output: `1) Ketel meledak: 0,1 kali per tahun tanpa pengaman, yang boleh 0,00005
   pengaman harus gagal paling sering 5e-04 -> SIL 3
   1oo1: uji tiap bulan: 7.3e-04 (SIL 3)   uji tiap tahun: 8.8e-03 (SIL 2)   uji tiap 10 th: 8.8e-02 (SIL 1)
   1oo2: uji tiap bulan: 3.7e-05 (SIL 4)   uji tiap tahun: 5.4e-04 (SIL 3)   uji tiap 10 th: 1.5e-02 (SIL 1)
   2oo3: uji tiap bulan: 3.9e-05 (SIL 4)   uji tiap tahun: 7.4e-04 (SIL 3)   uji tiap 10 th: 3.5e-02 (SIL 1)

2) Sensor gagal melihat bahaya 2%, membunyikan palsu 3%
   1oo1: bahaya terlewat 1.959%, berhenti palsu 2.974%
   1oo2: bahaya terlewat 0.037%, berhenti palsu 5.953%
   2oo2: bahaya terlewat 3.920%, berhenti palsu 0.100%
   2oo3: bahaya terlewat 0.136%, berhenti palsu 0.252%

3) Ke mana sistem jatuh? (1 = kejadian, 0 = tidak)
   tombol darurat aktif-terbuka   ditekan 1, kabel putus 0 -> berhenti
   tombol darurat aktif-terbuka   ditekan 0, kabel putus 1 -> JALAN TERUS (tidak ada yang tahu)
   tombol darurat aktif-terbuka   ditekan 1, kabel putus 1 -> JALAN TERUS (berbahaya!)
   tombol darurat aktif-tertutup  ditekan 1, kabel putus 0 -> berhenti
   tombol darurat aktif-tertutup  ditekan 0, kabel putus 1 -> berhenti
   tombol darurat aktif-tertutup  ditekan 1, kabel putus 1 -> berhenti

4) Lampu persimpangan, program dibuat ngawur 1 dari 200 langkah
   tanpa  interlock: hijau bersamaan 127 kali, dipaksa merah semua 0 kali
   dengan interlock: hijau bersamaan 0 kali, dipaksa merah semua 124 kali`,

  proyek: [
    {
      nama: 'Lampu lalu lintas fuzzy: siapa yang menjamin tidak tabrakan? (tugas Logika Fuzzy)',
      isi: `Tugas fuzzy-ku menghitung lama lampu hijau: 0 sampai 70 kendaraan menjadi 10 sampai 70 detik. Halaman ini mengajukan pertanyaan yang tidak ada di tugas itu: apa yang terjadi kalau hitungannya **salah**?

Kalau sensornya macet dan melapor 70 kendaraan terus-menerus, satu arah mendapat 70 detik selamanya. Mengganggu, tetapi tidak melukai siapa pun. Batas 10–70 detik itu ternyata sudah berperan sebagai pengaman: sebodoh apa pun masukannya, keluarannya tetap masuk akal.

Yang melukai adalah **dua arah hijau bersamaan**. Itu tidak boleh diserahkan kepada logika fuzzy, jaringan syaraf, atau program apa pun yang rumit. Persimpangan sungguhan punya alat terpisah yang mengawasi tegangan lampu, dan memaksa semuanya merah berkedip kalau ada pertentangan. Pembagiannya jelas: bagian pintar mengatur **kenyamanan**, bagian bodoh menjaga **nyawa**.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menaruh pengaman di program yang sama dengan pengendalinya.', kenapa: 'Satu hang mematikan keduanya.', benar: 'Saluran terpisah, sebaiknya tanpa program.' },
    { salah: 'Mengandalkan stiker dan pelatihan.', kenapa: 'Orang lelah dan lupa.', benar: 'Hilangkan atau sekat bahayanya dulu.' },
    { salah: 'Menganggap tidak pernah bekerja berarti baik.', kenapa: 'Pengaman bisa sudah mati setahun.', benar: 'Uji berkala dengan memicunya sungguhan.' },
    { salah: 'Mematikan pengaman karena sering palsu.', kenapa: 'Kecelakaan berikutnya tidak tertahan.', benar: 'Kurangi yang palsu dengan 2oo3 atau sensor yang lebih baik.' }
  ],

  analogi: `Bayangkan **mesin pemotong rumput** dengan tuas yang harus terus digenggam.

Pingsan, tersandung, atau kaget: tangan terbuka, mesin mati. Tidak ada yang perlu **memutuskan** untuk mematikannya. Keadaan aman adalah keadaan yang terjadi kalau tidak ada yang melakukan apa-apa.

Bandingkan dengan tombol "tekan untuk mematikan". Tombol itu hanya bekerja kalau orangnya masih bisa menekan.`,

  latihan: [
    'Pengaman dengan λ_DU = 5 × 10⁻⁷ per jam diuji setiap tahun. Berapa PFD dan SIL-nya?',
    'Seberapa sering harus diuji supaya menjadi SIL 3?',
    'Tentukan keadaan aman untuk: (a) pemanas air, (b) palang kereta, (c) pompa insulin, (d) drone di atas kerumunan.',
    'Tulis simulasi pengaman yang diuji berkala, dan bandingkan PFD hasil simulasi dengan rumusnya.',
    'Terapkan empat pertanyaan STPA pada perintah "buka katup gas" di kompor otomatis.'
  ],
  kunci: [
    {
      petunjuk: 'λ·T/2.',
      jawab: `5 × 10⁻⁷ × 8.760/2 = **2,2 × 10⁻³**

**SIL 2**`
    },
    {
      petunjuk: 'PFD harus di bawah 10⁻³.',
      jawab: `T < 2 × 10⁻³/(5 × 10⁻⁷) = 4.000 jam, sekitar **5,5 bulan**

Praktisnya, dua kali setahun hampir cukup. Setiap triwulan aman.`
    },
    {
      petunjuk: 'Tanyakan: apa yang terjadi kalau semuanya berhenti sekarang?',
      jawab: `(a) **Mati**, dan tekanannya dilepas katup mekanis

(b) **Palang turun**. Jatuh oleh beratnya sendiri saat listrik padam

(c) Berhenti memberi insulin **dan** membunyikan alarm. Berhenti terlalu lama juga berbahaya, jadi keadaan amannya hanya sementara dan harus memanggil manusia

(d) Tidak ada yang benar-benar aman. Terbaik: payung otomatis atau turun perlahan di titik yang sudah dipilih. Karena itu terbang di atas orang diatur ketat`
    },
    {
      petunjuk: 'Rusakkan pada waktu acak, perbaiki saat diuji, dan hitung berapa bagian waktu ia rusak.',
      bahasa: 'python',
      kode: `import random
def simulasi(l, T, n=300000):
    random.seed(1); rusak = 0.0
    for _ in range(n):
        t = random.expovariate(l)                      # kapan rusak dalam selang uji ini
        if t < T: rusak += T - t
    return rusak / (n * T)
def dua(l, T, n=400000):
    random.seed(2); rusak = 0.0
    for _ in range(n):
        t = max(random.expovariate(l), random.expovariate(l))
        if t < T: rusak += T - t
    return rusak / (n * T)
l = 2e-5
print("selang uji    simulasi    rumus   |  dua pengaman (tanpa sebab bersama)")
for T in (720, 2160, 8760): print(f"{T:>6} jam    {simulasi(l, T):.5f}   {l * T / 2:.5f}  |  {dua(l, T):.2e}   rumus {(l * T) ** 2 / 3:.2e}")`,
      keluaran: `selang uji    simulasi    rumus   |  dua pengaman (tanpa sebab bersama)
   720 jam    0.00709   0.00720  |  6.85e-05   rumus 6.91e-05
  2160 jam    0.02121   0.02160  |  6.16e-04   rumus 6.22e-04
  8760 jam    0.08252   0.08760  |  8.93e-03   rumus 1.02e-02`,
      catatan: 'Rumusnya cocok selama λT kecil. Untuk selang yang panjang, rumus sedikit terlalu pesimis, dan itu arah yang benar untuk keselamatan.'
    },
    {
      petunjuk: 'Empat pertanyaan untuk satu perintah.',
      jawab: `| Pertanyaan | Bahaya | Pengaman |
|---|---|---|
| Tidak diberikan | kompor tidak menyala | tidak berbahaya |
| Diberikan padahal tidak boleh | gas keluar tanpa api | katup hanya terbuka kalau pemantik aktif |
| Terlalu cepat atau lambat | gas terkumpul, lalu menyambar | api harus terdeteksi dalam 3 detik, kalau tidak katup menutup |
| Terlalu lama | api padam karena angin, gas terus keluar | termokopel menahan katup: api mati, katup menutup sendiri |

Pengaman terakhir sudah dipakai kompor gas selama puluhan tahun, tanpa baterai: panas apinya sendiri yang menghasilkan listrik penahan katup. Pertanyaan ketiga menunjukkan nilai STPA: **tidak ada satu bagian pun yang rusak**, tetapi urutan waktunya yang membahayakan.`
    }
  ]
});

TOPICS.push({
  id: 'rsbk-vv',
  judul: 'Integrasi, Verifikasi & Validasi, serta Mengelola Perubahan',
  kategori: 'rsbk',
  tag: ['integrasi sistem', 'verifikasi', 'validasi', 'manajemen konfigurasi', 'dampak perubahan', 'risiko', 'serah terima'],
  ringkas: 'Semua bagian sudah jadi dan lulus uji. Sekarang bagian tersulitnya: menyatukannya.',

  fungsi: `**Menyatukan papan, kode, dan orang tanpa kejutan, membuktikan hasilnya, dan tetap tahu versi mana yang terpasang di mana.**

Terpakai di:

- **Menyatukan** karya beberapa tim
- **Serah terima** ke klien
- **Pembaruan** alat yang sudah terpasang
- **Mencari sebab** saat satu dari 300 alat berperilaku aneh`,

  feynman: {
    inti: `Kamu menyatukan sepuluh bagian sekaligus dan menyalakannya. Tidak jalan. Siapa yang salah? Ada 45 sambungan yang mungkin. Kamu bisa mencari berhari-hari.

Sekarang satukan **satu per satu**. Bagian 1 dan 2: jalan. Tambah bagian 3: tidak jalan. Kamu langsung tahu harus melihat ke mana. Total waktunya terasa lebih lama, dan ternyata jauh lebih cepat.

Setelah menyatu, ada dua pertanyaan berbeda. **Verifikasi**: apakah sesuai yang ditulis? **Validasi**: apakah yang ditulis itu memang yang dibutuhkan? Alat bisa lulus semua uji dan tetap ditinggalkan di gudang.

Terakhir, dunia berubah. Seseorang mengganti satu resistor. Uji mana yang harus diulang? Alat mana yang memakai resistor lama? Kalau tidak dicatat, tidak ada yang bisa menjawab.`,
    istilah: [
      { awam: 'menyatukan bagian satu per satu', teknis: 'integrasi bertahap' },
      { awam: 'sesuai yang ditulis', teknis: 'verifikasi' },
      { awam: 'sesuai yang dibutuhkan', teknis: 'validasi' },
      { awam: 'tahu versi setiap bagian di setiap alat', teknis: 'manajemen konfigurasi' },
      { awam: 'apa saja yang tersentuh satu perubahan', teknis: 'analisis dampak' }
    ],
    uji: [
      'Kenapa integrasi sekaligus terasa cepat tetapi sebenarnya lambat?',
      'Beri contoh alat yang lolos verifikasi tetapi gagal validasi.',
      'Kenapa perubahan kecil perlu dicatat walaupun "tidak mungkin berpengaruh"?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun urutan integrasi, memilih cara pembuktian untuk setiap kebutuhan, dan mengelola perubahan pada alat yang sudah terpasang.',
    alat: ['Diagram ketergantungan', 'Tabel kebutuhan', 'Git', 'Python'],
    langkah: [
      { judul: 'Gambar ketergantungannya', isi: 'Siapa butuh siapa untuk bisa diuji?' },
      { judul: 'Mulai dari yang paling meragukan', isi: 'Biasanya antarmuka antar-tim.' },
      { judul: 'Siapkan tiruan untuk yang belum jadi', isi: 'Sepuluh baris sudah cukup.' },
      { judul: 'Pilih cara buktinya', isi: 'Uji, analisis, periksa, atau peragaan.' },
      { judul: 'Beri nomor pada semuanya', isi: 'Papan revisi, firmware versi, dokumen versi, dan nomor seri.' }
    ],
    cek: [
      'Setiap langkah integrasi punya syarat lulus',
      'Alat bisa menyebutkan versinya sendiri',
      'Perubahan punya alasan, dampak, dan persetujuan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: perubahan ini menyentuh apa saja?',

  konsep: `
**Empat cara membuktikan**

| Cara | Contoh | Biaya |
|---|---|---|
| Periksa (inspection) | ada label tegangan | rendah |
| Analisis | umur baterai dari arus terukur | rendah |
| Peragaan (demonstration) | pengguna mengganti baterai | sedang |
| Uji (test) | suhu 60 °C selama 96 jam | tinggi |

Setiap kebutuhan mendapat **satu** cara, ditulis sejak awal. "Umur 10 tahun" hanya bisa dianalisis. Mengujinya butuh 10 tahun.

**Urutan integrasi**

- Dari perangkat keras ke atas: papan → penggerak → fungsi → jaringan → aplikasi
- Atau **benang tipis**: satu fungsi dari ujung ke ujung dulu (satu sensor sampai ke layar), lalu ditebalkan. Ini yang paling cepat menemukan salah paham antarmuka
- Setiap hari ada versi yang **menyala**

**Mencari kesalahan** di antara n bagian yang baru ditambahkan: belah dua. \`log₂ n\` percobaan.

**Kapan berhenti menguji?** Kurva penemuan kesalahan mendatar: \`N(t) = a(1 − e^(−bt))\`. Taksiran a − N(t) adalah yang belum ditemukan.

**Manajemen konfigurasi**

- **Garis dasar** (baseline): kumpulan versi yang dinyatakan cocok bersama
- Papan rev C + firmware 1.4 + server 2.0. Bukan "yang terbaru"
- Alat melaporkan ketiganya saat tersambung

**Perubahan**: usul → dampak (kebutuhan, bagian, uji, alat terpasang) → putusan → kerjakan → uji ulang → garis dasar baru.

**Daftar risiko**: \`paparan = peluang × kerugian\`. Kerjakan yang \`(paparan sebelum − sesudah)/biaya\`-nya terbesar.

**Validasi** dilakukan oleh **pengguna asli** di tempat asli, dengan pekerjaan asli. Bukan oleh pembuatnya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def dampak(graf, ubah):
    """graf: bagian -> siapa yang memakainya. Telusuri semua yang ikut terpengaruh."""
    kena, antre = {ubah: [ubah]}, [ubah]
    while antre:
        x = antre.pop(0)
        for y in graf.get(x, []):
            if y not in kena: kena[y] = kena[x] + [y]; antre.append(y)
    return kena`,
      penjelasan: `
Yang disimpan bukan hanya **siapa** yang terkena, melainkan **jalannya**. "Uji penerimaan nomor 7 harus diulang" akan ditolak orang. "Karena resistor R12 mengubah penguatan, yang mengubah batas alarm, yang diuji nomor 7" tidak bisa dibantah.

Hasilnya sering terlalu banyak. Itu wajar, karena graf ini tidak tahu **seberapa kuat** pengaruhnya. Manusia yang mencoret mana yang tidak perlu, dan menuliskan alasannya.

Pada perangkat lunak, graf itu bisa dibuat otomatis dari \`import\`. Pada perangkat keras, ia berasal dari kebiasaan mencatat.
`
    }
  ],

  kode: {
    python: String.raw`# Integrasi sekaligus atau bertahap, belah dua, kapan berhenti menguji, dampak perubahan, dan risiko
import math, random
random.seed(14)
def cari(n_baru, n_sudah): return 2 + 1.5 * (n_baru * (n_baru - 1) / 2 + n_baru * n_sudah) ** 0.5
def integrasi(langkah, n=12, p=0.08):
    jam = sudah = 0
    while sudah < n:
        baru = min(langkah, n - sudah); jam += 1.5; sambungan = baru * (baru - 1) // 2 + baru * min(sudah, 3)
        for _ in range(sambungan):
            if random.random() < p: jam += cari(baru, sudah) * (1 + 0.4 * (baru - 1))
        sudah += baru
    return jam
print("1) Menyatukan 12 bagian (rata-rata 2.000 proyek)")
for l in (12, 4, 2, 1): h = sorted(integrasi(l) for _ in range(2000)); print(f"   {l:>2} sekaligus: rata-rata {sum(h) / 2000:5.0f} jam, 10% terburuk di atas {h[1800]:5.0f} jam")

print("\n2) Satu dari 64 perubahan merusak sesuatu")
lo, hi, n = 0, 63, 0
while lo < hi: m = (lo + hi) // 2; n += 1; lo, hi = (lo, m) if 40 <= m else (m + 1, hi)
print(f"   belah dua: perubahan ke-{lo} ketemu dalam {n} percobaan; satu per satu: 41")

temu = [14, 11, 9, 6, 6, 4, 3, 2]; kum = [sum(temu[:i + 1]) for i in range(8)]
terbaik = min(((sum((a * (1 - math.exp(-b * (i + 1))) - k) ** 2 for i, k in enumerate(kum)), a, b) for a in range(55, 90) for b in [x / 100 for x in range(5, 80)]))
print(f"\n3) Kesalahan per minggu {temu}: ditemukan {kum[-1]}, ditaksir semuanya {terbaik[1]}")
for m in (8, 10, 12): print(f"   setelah minggu {m:>2}: tersisa sekitar {terbaik[1] * math.exp(-terbaik[2] * m):.1f}")

G = {"R12 (penguat)": ["pembacaan arus"], "pembacaan arus": ["batas alarm", "laporan energi"], "batas alarm": ["uji 7: alarm 5 detik", "K3: keselamatan"], "laporan energi": ["uji 11: galat 2%", "dasbor"], "font layar": ["uji 20: terbaca 1 m"]}
def dampak(G, x):
    k, q = {x: [x]}, [x]
    while q:
        a = q.pop(0)
        for b in G.get(a, []):
            if b not in k: k[b] = k[a] + [b]; q.append(b)
    return k
print("\n4) Resistor R12 diganti karena stoknya habis. Yang harus diulang:")
for y, j in dampak(G, "R12 (penguat)").items():
    if y.startswith(("uji", "K")): print("   " + " > ".join(j))

R = [("papan rev A salah", .5, 40, .1, 3), ("server penuh", .1, 60, .02, 8), ("teman sakit di akhir", .3, 25, .1, 1), ("sensor tidak dijual lagi", .15, 80, .03, 2), ("casing tidak pas", .4, 10, .05, 1)]
print("\n5) Risiko: paparan sebelum, tindakan, dan hasil per juta rupiah")
for n, p, k, q, b in sorted(R, key=lambda r: -(r[1] - r[3]) * r[2] / r[4]): print(f"   {n:<26} paparan {p * k:4.1f} -> {q * k:4.1f} juta, biaya {b}, manfaat {(p - q) * k / b:4.1f} kali")`
  },

  output: `1) Menyatukan 12 bagian (rata-rata 2.000 proyek)
   12 sekaligus: rata-rata   407 jam, 10% terburuk di atas   614 jam
    4 sekaligus: rata-rata    74 jam, 10% terburuk di atas   124 jam
    2 sekaligus: rata-rata    36 jam, 10% terburuk di atas    58 jam
    1 sekaligus: rata-rata    32 jam, 10% terburuk di atas    43 jam

2) Satu dari 64 perubahan merusak sesuatu
   belah dua: perubahan ke-40 ketemu dalam 6 percobaan; satu per satu: 41

3) Kesalahan per minggu [14, 11, 9, 6, 6, 4, 3, 2]: ditemukan 55, ditaksir semuanya 64
   setelah minggu  8: tersisa sekitar 8.7
   setelah minggu 10: tersisa sekitar 5.3
   setelah minggu 12: tersisa sekitar 3.2

4) Resistor R12 diganti karena stoknya habis. Yang harus diulang:
   R12 (penguat) > pembacaan arus > batas alarm > uji 7: alarm 5 detik
   R12 (penguat) > pembacaan arus > batas alarm > K3: keselamatan
   R12 (penguat) > pembacaan arus > laporan energi > uji 11: galat 2%

5) Risiko: paparan sebelum, tindakan, dan hasil per juta rupiah
   papan rev A salah          paparan 20.0 ->  4.0 juta, biaya 3, manfaat  5.3 kali
   teman sakit di akhir       paparan  7.5 ->  2.5 juta, biaya 1, manfaat  5.0 kali
   sensor tidak dijual lagi   paparan 12.0 ->  2.4 juta, biaya 2, manfaat  4.8 kali
   casing tidak pas           paparan  4.0 ->  0.5 juta, biaya 1, manfaat  3.5 kali
   server penuh               paparan  6.0 ->  1.2 juta, biaya 8, manfaat  0.6 kali`,

  proyek: [
    {
      nama: 'Denda 5% per 7 hari: benar dihitung, benarkah diinginkan? (Kosku)',
      isi: `Aplikasi pengelola kos punya aturan denda: **5% untuk setiap 7 hari** keterlambatan. Aturan itu mudah diverifikasi. Terlambat 7 hari: 5%. Terlambat 14 hari: 10%. Tulis tiga uji, semuanya hijau.

Validasi bertanya hal lain kepada pemilik kos. Terlambat 6 hari, dendanya nol. Memang itu maksudnya? Terlambat 5 bulan, dendanya di atas 100%. Apakah ada pemilik yang akan menagihnya? Penghuni yang sudah berjanji membayar tanggal 10 dan menepatinya, apakah tetap didenda?

Tidak ada satu pun uji otomatis yang bisa menjawabnya, karena programnya **tidak salah**. Yang mungkin keliru adalah kalimat kebutuhannya. Cara termurah menemukannya: ambil lima kejadian nyata dari buku catatan pemilik, jalankan di aplikasi, dan tanyakan, "Apakah Bapak atau Ibu akan menagih sebesar ini?"`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menyatukan semuanya di minggu terakhir.', kenapa: 'Semua kesalahan muncul bersamaan.', benar: 'Satu benang tipis di minggu kedua.' },
    { salah: 'Menguji hanya oleh pembuatnya.', kenapa: 'Ia tahu tombol mana yang tidak boleh ditekan.', benar: 'Validasi oleh orang yang belum pernah melihatnya.' },
    { salah: 'Mengganti komponen "yang setara" tanpa catatan.', kenapa: 'Dua puluh alat berperilaku lain dan tidak ada yang tahu sebabnya.', benar: 'Revisi papan naik, dan nomor serinya dicatat.' },
    { salah: 'Memasang "versi terbaru" dari semuanya.', kenapa: 'Kombinasi itu mungkin belum pernah diuji.', benar: 'Pasang garis dasar yang sudah dinyatakan cocok.' }
  ],

  analogi: `Bayangkan **orkestra yang berlatih**.

Pemain biola berlatih sendiri sampai sempurna, begitu juga pemain terompet. Kalau mereka baru bertemu di malam konser, hasilnya kacau, walaupun tidak ada satu pun yang salah memainkan bagiannya.

Dirigen yang baik memulai dengan empat orang dan delapan birama. **Verifikasi**: apakah nadanya sesuai partitur? **Validasi**: apakah penontonnya ingin mendengar lagu itu?`,

  latihan: [
    'Sepuluh bagian disatukan sekaligus. Berapa pasangan yang mungkin bermasalah? Berapa kalau bagian ke-10 ditambahkan ke 9 yang sudah jalan?',
    'Pilih cara pembuktian untuk: (a) casing berwarna oranye, (b) umur 10 tahun, (c) teknisi mengganti sensor dalam 5 menit, (d) alarm dalam 2 detik.',
    'Risiko A: peluang 40%, rugi 20 juta, bisa menjadi 10% dengan biaya 2 juta. Risiko B: 10%, rugi 100 juta, bisa menjadi 5% dengan biaya 4 juta. Mana yang dikerjakan dulu?',
    'Tulis program yang memeriksa armada alat: mana yang kombinasi versinya belum pernah dinyatakan cocok.',
    'Susun rencana integrasi 3 minggu untuk alat IoT dengan empat anggota (papan, firmware, server, aplikasi). Apa yang harus menyala di akhir setiap minggu?'
  ],
  kunci: [
    {
      petunjuk: 'Pasangan = n(n − 1)/2.',
      jawab: `Sekaligus: **45**

Bagian ke-10 saja: paling banyak **9**, dan semuanya melibatkan bagian yang baru.`
    },
    {
      petunjuk: 'Pilih yang termurah yang masih meyakinkan.',
      jawab: '(a) **Periksa**. (b) **Analisis**, dari uji dipercepat dan data komponen. (c) **Peragaan** oleh teknisi asli. (d) **Uji**, diulang banyak kali, dilaporkan persentil 95-nya'
    },
    {
      petunjuk: 'Manfaat dibagi biaya.',
      jawab: `A: (0,4 − 0,1) × 20 = 6 juta, dibagi 2 = **3 kali**

B: (0,1 − 0,05) × 100 = 5 juta, dibagi 4 = 1,25 kali

**A dulu**. Tetapi kalau rugi 100 juta berarti usahanya tutup, B tetap layak dikerjakan. Rata-rata tidak berlaku untuk kerugian yang tidak bisa dipulihkan.`
    },
    {
      petunjuk: 'Simpan daftar garis dasar yang sah, lalu cocokkan setiap alat.',
      bahasa: 'python',
      kode: `from collections import Counter
SAH = {("B", "1.2", "1"), ("B", "1.4", "2"), ("C", "1.4", "2"), ("C", "1.5", "2")}            # papan, firmware, protokol
ARMADA = [("A001", "B", "1.2", "1"), ("A002", "B", "1.4", "2"), ("A003", "B", "1.5", "2"), ("A004", "C", "1.5", "2"),
          ("A005", "C", "1.2", "1"), ("A006", "B", "1.2", "2"), ("A007", "C", "1.4", "2")]
def dekat(v): return min(SAH, key=lambda s: (s[0] != v[0], sum(a != b for a, b in zip(s, v)), s))
masalah = []
for no, *v in ARMADA:
    v = tuple(v)
    if v not in SAH: masalah.append(no); d = dekat(v); print(f"{no}: papan {v[0]}, firmware {v[1]}, protokol {v[2]} belum pernah diuji bersama -> pasang firmware {d[1]}, protokol {d[2]}")
print(f"{len(masalah)} dari {len(ARMADA)} alat di luar garis dasar")
print("sebaran firmware:", dict(sorted(Counter(a[2] for a in ARMADA).items())))`,
      keluaran: `A003: papan B, firmware 1.5, protokol 2 belum pernah diuji bersama -> pasang firmware 1.4, protokol 2
A005: papan C, firmware 1.2, protokol 1 belum pernah diuji bersama -> pasang firmware 1.4, protokol 2
A006: papan B, firmware 1.2, protokol 2 belum pernah diuji bersama -> pasang firmware 1.2, protokol 1
3 dari 7 alat di luar garis dasar
sebaran firmware: {'1.2': 3, '1.4': 2, '1.5': 2}`,
      catatan: 'Papan tidak bisa diganti dari jauh, jadi saran selalu mempertahankan revisi papannya. Program sependek ini, dijalankan setiap malam, menjawab pertanyaan pertama saat ada keluhan: "versi berapa alatnya?"'
    },
    {
      petunjuk: 'Satu benang tipis dulu, lalu ditebalkan.',
      jawab: `| Minggu | Yang harus menyala | Tiruan yang dipakai |
|---|---|---|
| 1 | **satu angka palsu** dari papan pengembangan sampai ke ponsel | sensor tiruan, halaman aplikasi polos |
| 2 | sensor asli, papan asli, data tersimpan, aplikasi menggambar grafik | alarm masih tiruan |
| 3 | alarm, penanganan putus jaringan, 5 alat bersamaan, uji 48 jam | tidak ada |

**Aturan harian**: cabang utama selalu bisa dijalankan. Setiap sore, satu orang (bergiliran) menyalakan semuanya dari nol mengikuti README.

Minggu 1 terasa sia-sia karena angkanya palsu. Di situlah semua salah paham tentang format, alamat, dan jam muncul, saat memperbaikinya masih berarti mengganti sebaris kode dan bukan memesan papan baru.`
    }
  ]
});
