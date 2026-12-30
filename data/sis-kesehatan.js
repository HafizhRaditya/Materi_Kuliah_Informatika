/* ============================================================
   sis-kesehatan.js — materi Sistem Kesehatan
   (mata kuliah pilihan Teknik Komputer)

   Mata kuliah ini TIDAK ada di Informatika. Silabus resminya
   tidak ditemukan di dokumen kurikulum yang dibaca, jadi pokok
   bahasannya disusun dari nama dan uraian mata kuliahnya
   (perancangan, implementasi, dan pengujian sistem kesehatan),
   dengan rujukan:

     - Webster, "Medical Instrumentation: Application and Design"
     - ISO 14971 (manajemen risiko alat kesehatan), IEC 62366
       (kegunaan), IEC 62304 (perangkat lunak), ISO 81060-2
       (uji klinis tensimeter)

   Rekam medis, sinyal jantung, citra, dan telemedisin sudah
   dibahas di informatika-medik.js, jadi di sini tidak diulang.

   Semua contoh di berkas ini untuk belajar. Data pasiennya
   buatan, dan programnya BUKAN alat untuk mengobati siapa pun.
   ============================================================ */

TOPICS.push({
  id: 'kes-alat',
  judul: 'Merancang Alat Kesehatan: Tujuan, Kelas Risiko & Salah Pakai',
  kategori: 'sis-kesehatan',
  tag: ['alat kesehatan', 'ISO 14971', 'IEC 62366', 'kelas risiko', 'salah pakai', 'kegunaan', 'manajemen risiko'],
  ringkas: 'Alat yang benar di tangan yang lelah harus tetap aman. Kalau tidak, alatnya yang salah.',

  fungsi: `**Merancang alat kesehatan yang aman, juga saat dipakai orang yang terburu-buru, takut, atau baru pertama kali.**

Terpakai di:

- **Termometer** dan tensimeter rumahan
- **Aplikasi** pengingat obat
- **Alat rumah sakit** yang dipakai bergantian oleh puluhan perawat
- **Kalkulator dosis**`,

  feynman: {
    inti: `Colokan listrik tiga kaki tidak bisa dimasukkan terbalik. Tidak ada tulisan "awas terbalik". Bentuknya sudah melarang. Itu pengaman terbaik: yang salah **tidak mungkin dilakukan**.

Pengaman nomor dua: sekring. Kesalahannya terjadi, tetapi alatnya menghentikan akibatnya.

Pengaman nomor tiga, yang paling lemah: tulisan "Baca petunjuk sebelum memakai." Tidak ada yang membacanya jam tiga pagi.

Di alat kesehatan, aturannya sama. Kalau perawat salah menekan tombol, pertanyaannya bukan "siapa perawatnya?" melainkan "kenapa tombol itu bisa ditekan salah?". Orang akan selalu berbuat salah. Alat yang baik dibuat **untuk** orang yang berbuat salah.`,
    istilah: [
      { awam: 'untuk apa dan siapa alat ini dibuat', teknis: 'tujuan penggunaan (intended use)' },
      { awam: 'seberapa parah dan seberapa sering', teknis: 'risiko' },
      { awam: 'salah pakai yang wajar terjadi', teknis: 'use error' },
      { awam: 'bentuk yang melarang kesalahan', teknis: 'fungsi pemaksa (forcing function)' },
      { awam: 'sisa bahaya setelah semua pengaman', teknis: 'risiko residual' }
    ],
    uji: [
      'Kenapa label peringatan ada di urutan terakhir?',
      'Kenapa tujuan penggunaan harus ditulis sebelum merancang apa pun?',
      'Kenapa lima orang cukup untuk memperbaiki rancangan, tetapi tidak cukup untuk membuktikan keamanannya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis tujuan penggunaan, mendaftar bahayanya, dan menguji rancanganmu dengan orang sungguhan.',
    alat: ['Kertas', 'Prototipe kertas atau Figma', 'Lima orang yang belum pernah melihat alatnya'],
    langkah: [
      { judul: 'Tulis tujuan penggunaan', isi: 'Untuk siapa, oleh siapa, di mana, dan untuk keputusan apa.' },
      { judul: 'Daftar bahayanya', isi: 'Listrik, panas, kuman, angka salah, terlambat, data bocor.' },
      { judul: 'Nilai parah dan seringnya', isi: 'Skala 1 sampai 5, dengan alasan.' },
      { judul: 'Pilih pengamannya dari atas', isi: 'Hilangkan dulu, baru lindungi, baru beri tahu.' },
      { judul: 'Minta orang mencobanya', isi: 'Diam. Catat di mana mereka ragu.' }
    ],
    cek: [
      'Setiap bahaya punya pengaman dan buktinya',
      'Risiko baru dari pengamannya ikut ditulis',
      'Pengujinya bukan temanmu sekelas saja'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: kolom isian yang menolak dengan sopan',

  konsep: `
**Kelas risiko** di Indonesia ada empat.

| Kelas | Risiko | Contoh |
|---|---|---|
| A | rendah | perban, kursi roda |
| B | rendah–sedang | termometer digital, tensimeter |
| C | sedang–tinggi | pompa infus, monitor pasien |
| D | tinggi | alat pacu jantung |

Kelasnya mengikuti **tujuan**, bukan teknologinya. Sensor detak yang sama: di jam olahraga ia barang konsumen, di alat yang dipakai memutuskan obat ia alat kesehatan. Izin edarnya diurus sebelum dijual, dan aturannya perlu diperiksa versi terbarunya.

**Manajemen risiko (ISO 14971)**

1. Kenali bahaya, dan urutan kejadian yang membuatnya mencederai
2. Taksir parah × peluang
3. Kendalikan, berurutan: **rancangan yang aman → pelindung → informasi**
4. Nilai sisanya. Apakah manfaatnya sebanding?
5. Pantau terus setelah dijual

**Perangkat lunak (IEC 62304)**: kelas A tidak bisa mencederai, B cedera ringan, C cedera berat atau kematian. Makin tinggi, makin lengkap bukti yang diminta.

**Salah pakai (IEC 62366)**

- *Slip*: tahu yang benar, tangannya meleset. Obatnya: jarak tombol, batas nilai
- *Lapse*: lupa. Obatnya: pengingat, urutan yang tidak bisa dilompati
- *Mistake*: mengira benar. Obatnya: tampilan yang jelas

**Dua macam uji kegunaan**

- **Formatif**: 5–8 orang, berulang, untuk **menemukan** masalah
- **Sumatif**: minimal 15 orang per kelompok pemakai, sekali, untuk **membuktikan** tugas kritisnya aman

FMEA dan pohon kegagalan ada di Rekayasa Sistem Berbasis Komputer. Kisah Therac-25 ada di Komputer dan Masyarakat.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def baca_dosis(teks, berat_kg, maks_per_kg, satuan="mg"):
    t = teks.strip().replace(",", ".")
    if t.startswith(".") or t.endswith("."): return None, "Tulis angka lengkap, misalnya 0,5"
    try: d = float(t)
    except ValueError: return None, "Bukan angka"
    batas = maks_per_kg * berat_kg
    if d <= 0: return None, "Dosis harus lebih dari nol"
    if d > batas: return None, f"{d:g} {satuan} melebihi batas {batas:g} {satuan} untuk {berat_kg:g} kg"
    return d, f"{d:g} {satuan}"`,
      penjelasan: `
Fungsi ini mengembalikan \`None\`, bukan 0, saat gagal. Nol adalah dosis yang sah di banyak tempat ("tidak diberi"), jadi memakainya sebagai tanda gagal berarti menyembunyikan kesalahan.

Baris kedua menolak \`.5\` dan \`5.\`. Titik yang kecil mudah hilang saat ditulis tangan atau difotokopi. \`.5\` terbaca 5, sepuluh kali lipat. Karena itu pedoman penulisan resep meminta nol di depan (0,5) dan **melarang** nol di belakang (5,0 bisa terbaca 50).

Pesannya menyebut angka, batas, dan alasannya. "Masukan tidak valid" memaksa orang menebak, dan orang yang menebak akan mencoba angka lain sampai diterima.
`
    }
  ],

  kode: {
    python: String.raw`# Berapa penguji yang cukup, tiga rancangan kolom dosis, konfirmasi yang diabaikan, dan urutan risiko
import random
random.seed(21)
print("1) Peluang sebuah masalah muncul setidaknya sekali saat diuji")
print("   dialami oleh    " + "".join(f"{n:>4} orang" for n in (3, 5, 8, 15)))
for p in (.3, .1, .03): print(f"   {p:>4.0%} pemakai   " + "".join(f"{1 - (1 - p) ** n:>10.0%}" for n in (3, 5, 8, 15)))

def ketik(d):
    r = random.random()
    if r < .004: return d * 10                         # koma hilang
    if r < .006: return d / 10
    if r < .010: return round(d * random.choice((.5, 2, 1.1, .9)), 2)
    return d
def coba(cara, n=200000):
    bahaya = ditolak = 0
    for _ in range(n):
        berat = random.uniform(8, 80); d = round(berat * random.uniform(.05, .15), 1); k = ketik(d); batas = {"bebas": 1e9, "batas tetap 20 mg": 20, "batas menurut berat": .2 * berat, "berat + ketik dua kali": .2 * berat}[cara]
        if k > batas: ditolak += 1; continue
        if "dua kali" in cara and ketik(d) != k: ditolak += 1; continue
        bahaya += k > 1.9 * d
    return bahaya / n * 1e5, ditolak / n * 1e5
print("\n2) Dosis 0,05-0,15 mg per kg, salah ketik 1 dari 100 (per 100.000 pengisian)")
for c in ("bebas", "batas tetap 20 mg", "batas menurut berat", "berat + ketik dua kali"): b, t = coba(c); print(f"   {c:<23} lolos dua kali lipat atau lebih {b:4.0f}, ditolak {t:5.0f}")

print("\n3) Kotak 'Anda yakin?' yang muncul setiap kali")
def yakin(porsi, n=60000):
    baca, lolos, salah = 1.0, 0, 0
    for _ in range(n):
        s = random.random() < .004; muncul = s or random.random() < porsi
        if muncul: baca = max(.05, baca * .995) if not s else min(1, baca + .01)
        else: baca = min(1, baca + .00015)
        salah += s; lolos += s and random.random() > baca
    return lolos / salah
for n, p in (("setiap pengisian", 1), ("satu dari 20 pengisian", .05), ("hanya saat nilainya janggal", .004)): print(f"   {n:<28} kesalahan yang tetap diklik 'Ya': {yakin(p):.0%}")

print("\n4) Risiko sebelum dan sesudah pengaman (parah x sering, 1-5)")
R = [("angka lama tampak seperti angka baru", 4, 4, "tampilkan jam ukur, pudar setelah 5 menit", 4, 1), ("manset tidak kempes", 5, 2, "katup kedua yang terbuka saat listrik mati", 5, 1), ("satuan tertukar", 4, 3, "hanya satu satuan, tidak bisa diganti", 4, 1), ("baterai habis di tengah ukur", 2, 4, "tolak mulai di bawah 10%", 2, 1), ("hasil dibaca orang lain", 2, 3, "tulisan di buku petunjuk", 2, 3)]
for n, p, s, k, p2, s2 in sorted(R, key=lambda r: -r[1] * r[2]): print(f"   {p * s:>2} -> {p2 * s2:>2}  {n}: {k}")`
  },

  output: `1) Peluang sebuah masalah muncul setidaknya sekali saat diuji
   dialami oleh       3 orang   5 orang   8 orang  15 orang
    30% pemakai          66%       83%       94%      100%
    10% pemakai          27%       41%       57%       79%
     3% pemakai           9%       14%       22%       37%

2) Dosis 0,05-0,15 mg per kg, salah ketik 1 dari 100 (per 100.000 pengisian)
   bebas                   lolos dua kali lipat atau lebih  487, ditolak     0
   batas tetap 20 mg       lolos dua kali lipat atau lebih  196, ditolak   296
   batas menurut berat     lolos dua kali lipat atau lebih   46, ditolak   451
   berat + ketik dua kali  lolos dua kali lipat atau lebih    0, ditolak  1976

3) Kotak 'Anda yakin?' yang muncul setiap kali
   setiap pengisian             kesalahan yang tetap diklik 'Ya': 96%
   satu dari 20 pengisian       kesalahan yang tetap diklik 'Ya': 27%
   hanya saat nilainya janggal  kesalahan yang tetap diklik 'Ya': 0%

4) Risiko sebelum dan sesudah pengaman (parah x sering, 1-5)
   16 ->  4  angka lama tampak seperti angka baru: tampilkan jam ukur, pudar setelah 5 menit
   12 ->  4  satuan tertukar: hanya satu satuan, tidak bisa diganti
   10 ->  5  manset tidak kempes: katup kedua yang terbuka saat listrik mati
    8 ->  2  baterai habis di tengah ukur: tolak mulai di bawah 10%
    6 ->  6  hasil dibaca orang lain: tulisan di buku petunjuk`,

  proyek: [
    {
      nama: 'Batas yang bocor di kalkulator BMI (situs Flask, proyek kelompok)',
      isi: `Situs BMI kelompokku bukan alat kesehatan, tetapi cukup dekat untuk dijadikan latihan. Ada dua bahaya kecil yang sudah pernah kucatat. Orang dengan BMI 24,91 disebut **obesitas**, karena ada celah antara batas 24,9 dan 25. Dan isian yang gagal dibaca diganti menjadi **0**.

Kalau diisi ke tabel risiko, keduanya bernilai rendah: parahnya 1 atau 2, karena tidak ada yang diobati dari situs itu. Tetapi bayangkan tujuan penggunaannya berubah satu kalimat: "dipakai puskesmas untuk memilih siapa yang dirujuk". Kodenya sama persis, parahnya naik, dan kedua bug itu tidak boleh lolos.

Itulah kenapa tujuan penggunaan ditulis **lebih dulu**. Kode tidak punya kelas risiko. Yang punya kelas risiko adalah keputusan yang diambil darinya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menulis peringatan untuk setiap bahaya.', kenapa: 'Tidak ada yang membacanya.', benar: 'Ubah bentuknya supaya kesalahan itu tidak mungkin.' },
    { salah: 'Kotak "Anda yakin?" di setiap langkah.', kenapa: 'Jari menekan "Ya" sebelum matanya membaca.', benar: 'Munculkan hanya saat ada yang janggal, dan sebutkan apa.' },
    { salah: 'Menguji dengan teman sejurusan.', kenapa: 'Mereka tahu apa yang kamu maksud.', benar: 'Cari orang yang benar-benar akan memakainya.' },
    { salah: 'Mengganti data gagal dengan nilai yang tampak wajar.', kenapa: 'Kesalahannya tidak terlihat.', benar: 'Tampilkan garis putus-putus dan alasannya.' }
  ],

  analogi: `Bayangkan **pintu darurat**.

Tidak ada petunjuk "tarik gagangnya, lalu putar". Ada satu palang lebar yang terbuka kalau **didorong**, ke arah orang berlari. Orang panik pun membukanya dengan benar, bahkan dengan punggungnya.

Perancangnya tidak membayangkan orang yang tenang membaca petunjuk. Ia membayangkan orang yang ketakutan dalam asap. Alat kesehatan dirancang untuk orang itu.`,

  latihan: [
    'Sebuah masalah dialami 20% pemakai. Berapa peluang 5 penguji menemukannya?',
    'Urutkan dari pengaman terkuat: (a) stiker "jangan dicelup air", (b) alat yang kedap air, (c) sekring yang memutus arus saat basah.',
    'Bahaya X: parah 5, sering 2. Bahaya Y: parah 2, sering 5. Nilainya sama. Mana yang didahulukan, dan kenapa?',
    'Tulis pemeriksa untuk kolom tekanan darah (sistolik/diastolik) yang membedakan "tidak mungkin", "janggal, tanya ulang", dan "wajar".',
    'Rancang aplikasi pengingat obat untuk kakek 72 tahun yang minum 5 obat. Tulis tujuan penggunaan, tiga bahaya terbesar, dan pengamannya.'
  ],
  kunci: [
    {
      petunjuk: '1 dikurangi peluang tidak ada yang mengalaminya.',
      jawab: '1 − 0,8⁵ = 1 − 0,328 = **67%**'
    },
    {
      petunjuk: 'Hilangkan, lindungi, beri tahu.',
      jawab: `**b, c, a**

Yang kedap air menghapus bahayanya. Sekring membatasi akibatnya. Stiker hanya berharap.`
    },
    {
      petunjuk: 'Lihat akibatnya, bukan hasil kalinya.',
      jawab: `**X**. Angka 10-nya sama, tetapi yang satu cedera berat, yang lain gangguan ringan

Kebanyakan perusahaan menetapkan bahwa parah 5 selalu butuh pengaman rancangan, berapa pun seringnya. Perkalian hanya alat untuk mengurutkan, bukan untuk memutuskan.`
    },
    {
      petunjuk: 'Batas keras untuk yang mustahil, batas lunak untuk yang jarang.',
      bahasa: 'python',
      kode: `def periksa(teks):
    p = teks.replace(" ", "").split("/")
    if len(p) != 2 or not all(x.isdigit() for x in p): return "TOLAK", "tulis seperti 120/80"
    s, d = map(int, p)
    if s <= d: return "TOLAK", f"angka atas ({s}) harus lebih besar daripada angka bawah ({d}); tertukar?"
    if not 40 <= s <= 300 or not 20 <= d <= 200: return "TOLAK", "di luar yang bisa diukur alat"
    aneh = []
    if s - d < 20: aneh.append(f"selisihnya hanya {s - d}")
    if s >= 180 or d >= 120: aneh.append("sangat tinggi")
    if s < 90: aneh.append("rendah")
    if aneh: return "ULANGI", ", ".join(aneh) + "; ukur lagi setelah duduk 5 menit"
    return "terima", ""
for t in ("120/80", "80/120", "12/80", "120", "185/95", "118/108", "88/60", "1200/80"):
    h, k = periksa(t); print(f"{t:>8} -> {h:<7}{k}")`,
      keluaran: `  120/80 -> terima 
  80/120 -> TOLAK  angka atas (80) harus lebih besar daripada angka bawah (120); tertukar?
   12/80 -> TOLAK  angka atas (12) harus lebih besar daripada angka bawah (80); tertukar?
     120 -> TOLAK  tulis seperti 120/80
  185/95 -> ULANGI sangat tinggi; ukur lagi setelah duduk 5 menit
 118/108 -> ULANGI selisihnya hanya 10; ukur lagi setelah duduk 5 menit
   88/60 -> ULANGI rendah; ukur lagi setelah duduk 5 menit
 1200/80 -> TOLAK  di luar yang bisa diukur alat`,
      catatan: '"ULANGI" bukan penolakan. Tekanan 185/95 bisa saja benar, dan menolaknya sama berbahayanya dengan menerima yang salah. Setelah ukuran kedua, nilainya disimpan bersama tandanya, dan orangnya diarahkan ke tenaga kesehatan.'
    },
    {
      petunjuk: 'Yang paling berbahaya bukan lupa, melainkan minum dua kali.',
      jawab: `**Tujuan penggunaan**: mengingatkan orang dewasa yang minum obat rutin di rumah, sesuai daftar yang ditulis apoteker. **Bukan** untuk memilih obat, mengubah dosis, atau menggantikan saran dokter.

| Bahaya | Parah | Pengaman |
|---|---|---|
| Minum dua kali karena lupa sudah minum | 5 | Tombol besar "SUDAH", lalu layarnya berubah hijau dan menulis jamnya. Paling kuat: kotak obat bersekat per hari, yang kosong terlihat |
| Obat tertukar karena mirip | 4 | Foto obatnya, bukan hanya nama. Diisi bersama anak atau apoteker, bukan oleh kakek |
| Daftar lama setelah resep berubah | 4 | Tanggal "berlaku sampai", dan pengingat memperbarui setelah kontrol |

**Yang harus dihindari**: menyarankan "minum sekarang" untuk dosis yang terlewat 6 jam. Untuk sebagian obat itu berbahaya. Aplikasinya menulis: "Terlewat. Lihat catatan apoteker atau telepon."

**Uji**: lima orang berusia di atas 65, dengan kacamata mereka sendiri, di ponsel mereka sendiri. Tugasnya: "Tunjukkan apakah obat pagi sudah diminum." Kalau satu saja salah membaca, tampilannya yang diperbaiki.`
    }
  ]
});

TOPICS.push({
  id: 'kes-oksimeter',
  judul: 'Oksimeter & Denyut Nadi: Cahaya yang Menjadi Angka SpO₂',
  kategori: 'sis-kesehatan',
  tag: ['oksimeter', 'PPG', 'SpO2', 'rasio merah inframerah', 'denyut nadi', 'indeks perfusi', 'mutu sinyal'],
  ringkas: 'Dua lampu dan satu sensor bisa mengukur oksigen darah tanpa jarum. Rahasianya: hanya bagian yang berdenyut yang dihitung.',

  fungsi: `**Mengukur denyut nadi dan kadar oksigen dari cahaya yang menembus jari.**

Terpakai di:

- **Oksimeter jari** dan monitor pasien
- **Jam tangan** pintar
- **Ruang bersalin**: penapisan penyakit jantung bawaan
- **Pendaki gunung**`,

  feynman: {
    inti: `Tempelkan jarimu ke lampu senter ponsel. Jarimu menyala **merah**. Cahaya merah menembus daging, dan darah menyerap sisanya.

Darah yang penuh oksigen berwarna merah cerah: ia menyerap **sedikit** cahaya merah. Darah yang kekurangan oksigen lebih gelap: ia menyerap **banyak** cahaya merah. Untuk inframerah, kebalikannya. Jadi, bandingkan dua warna, dan kamu tahu kadar oksigennya.

Masalahnya, kulit, tulang, dan kuku juga menyerap cahaya. Bagaimana memisahkan darahnya? Lihat yang **berdenyut**. Tulang tidak berdenyut. Setiap detak jantung mendorong sedikit darah segar ke jari, dan cahayanya berkedip sangat tipis, sekitar 1–2%. Hanya kedipan itu yang dihitung. Sisanya dibuang.`,
    istilah: [
      { awam: 'grafik cahaya yang berdenyut', teknis: 'fotopletismogram (PPG)' },
      { awam: 'bagian yang tetap', teknis: 'komponen DC' },
      { awam: 'bagian yang berkedip mengikuti jantung', teknis: 'komponen AC' },
      { awam: 'perbandingan kedipan merah dan inframerah', teknis: 'rasio R' },
      { awam: 'kedipan dibanding cahaya tetap', teknis: 'indeks perfusi' }
    ],
    uji: [
      'Kenapa oksimeter butuh dua warna, bukan satu?',
      'Kenapa tangan yang dingin membuat angkanya tidak bisa dipercaya?',
      'Kenapa SpO₂ yang normal tidak membuktikan pernapasannya baik-baik saja?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengubah sinyal cahaya menjadi denyut nadi dan SpO₂, serta tahu kapan harus menolak menampilkan angka.',
    alat: ['Modul MAX30102 (sekitar Rp40.000) dan mikrokontroler, atau kamera ponsel', 'Python'],
    langkah: [
      { judul: 'Rekam 30 detik', isi: '100 kali per detik. Diam, tangan hangat, jangan menekan terlalu keras.' },
      { judul: 'Pisahkan AC dan DC', isi: 'DC adalah rata-ratanya. AC adalah tinggi gelombangnya.' },
      { judul: 'Cari puncaknya', isi: 'Jarak antarpuncak memberi denyut nadi.' },
      { judul: 'Hitung R', isi: '(AC/DC merah) dibagi (AC/DC inframerah).' },
      { judul: 'Nilai mutunya dulu', isi: 'Baru tampilkan angkanya.' }
    ],
    cek: [
      'Angka tidak ditampilkan saat sinyalnya buruk',
      'Hasil modul murah tidak dipakai untuk keputusan kesehatan',
      'Dibandingkan dengan oksimeter yang sudah berizin'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: menolak menampilkan angka',

  konsep: `
**Rasio dari rasio**

\`R = (AC_merah/DC_merah)/(AC_ir/DC_ir)\`

Pembagian dengan DC menghapus pengaruh tebal jari dan terang lampu. Pembagian merah dengan inframerah menghapus pengaruh besarnya denyut.

**Dari R ke SpO₂**: \`SpO₂ ≈ 110 − 25·R\` adalah pendekatan yang sering dipakai untuk belajar. Pabrik memakai tabel dari percobaan pada sukarelawan yang oksigennya diturunkan perlahan di laboratorium. Di bawah 70% datanya tidak ada, jadi angkanya hanya tebakan.

| R | SpO₂ kira-kira |
|---|---|
| 0,4 | 100% |
| 0,5 | 97–98% |
| 1,0 | 85% |

**Yang membuatnya salah**

- **Gerakan**: darah vena ikut berdenyut, R mendekati 1, dan hasilnya menuju 85%. Goyangan yang **teratur** bahkan lolos dari penilaian mutu, jadi alat yang baik juga membawa sensor gerak
- **Dingin atau syok**: denyutnya terlalu kecil
- **Kuteks gelap**, cahaya ruangan yang kuat
- **Karbon monoksida**: darahnya tetap merah cerah, SpO₂ tampak normal, padahal orangnya keracunan
- **Warna kulit**: penelitian tahun 2020 pada ribuan pasien menemukan oksimeter lebih sering melewatkan kekurangan oksigen pada pasien berkulit gelap (sekitar 12% dibanding 4%). Data uji yang tidak beragam menghasilkan alat yang tidak adil

**Akurasi**: alat yang baik punya galat akar rata-rata kuadrat sekitar 2–3%. Jadi "94%" berarti kira-kira 90–98%. Yang lebih berguna adalah **perubahannya**.

**Terlambat**: angkanya rata-rata 5–15 detik, dan darah butuh waktu sampai ke jari. Napas yang berhenti baru terlihat puluhan detik kemudian.

Gelombang jantung (EKG) ada di Informatika Medik.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def tampil(ac_m, dc_m, ac_i, dc_i, teratur):
    """teratur: 0-1, seberapa mirip bentuk antardenyut"""
    pi = ac_i / dc_i * 100                         # indeks perfusi, persen
    if dc_i < 1000: return "--", "jari tidak terpasang"
    if pi < 0.2: return "--", "denyut terlalu lemah, hangatkan tangan"
    if teratur < 0.9: return "--", "jangan bergerak"
    r = (ac_m / dc_m) / (ac_i / dc_i)
    return f"{min(100, 110 - 25 * r):.0f}%", ""`,
      penjelasan: `
Tiga dari empat jalan di fungsi ini menghasilkan \`--\`. Itu bukan kelemahan. Alat yang selalu menampilkan angka memaksa orang mempercayai angka yang buruk.

Setiap \`--\` membawa **alasan yang bisa ditindaklanjuti**. "Hangatkan tangan" berguna. "Error 03" tidak.

\`min(100, …)\` menyembunyikan sesuatu: R yang sangat kecil bisa menghasilkan 104%, tanda bahwa ukurannya salah. Untuk alat sungguhan, catat nilai aslinya di log, supaya masalahnya masih bisa ditemukan.
`
    }
  ],

  kode: {
    python: String.raw`# Dari cahaya ke SpO2, bergerak, tangan dingin, keterlambatan rata-rata, dan memilih kapan diam
import math, random
random.seed(31); FS = 50
def rekam(spo2, bpm=72, dtk=20, pi=.015, gerak=0.0, derau=12):
    r = (110 - spo2) / 25; m, i = [], []; f = 0
    for k in range(int(dtk * FS)):
        f += bpm / 60 / FS * random.gauss(1, .08); x = f % 1; d = math.exp(-((x - .2) / .1) ** 2) + .35 * math.exp(-((x - .5) / .12) ** 2); g = gerak * math.sin(2 * math.pi * 1.7 * k / FS + 2 * math.sin(k / 40)) if gerak else 0
        i.append(50000 * (1 - pi * d - g) + random.gauss(0, derau)); m.append(30000 * (1 - pi * r * d - g) + random.gauss(0, derau))
    return m, i
def halus(s, n=5): return [sum(s[max(0, k - n // 2):k + n // 2 + 1]) / len(s[max(0, k - n // 2):k + n // 2 + 1]) for k in range(len(s))]
def acdc(s): dc = sum(s) / len(s); return math.sqrt(sum((v - dc) ** 2 for v in s) / len(s)), dc
def puncak(s):
    h = halus([-v for v in s], 7); rata = halus(h, FS); P = []
    for k in range(2, len(h) - 2):
        if h[k] == max(h[k - 2:k + 3]) and h[k] > rata[k] and (not P or k - P[-1] > .4 * FS): P.append(k)
    return P
def olah(m, i):
    (am, dm), (ai, di) = acdc(halus(m)), acdc(halus(i)); P = puncak(i); J = [b - a for a, b in zip(P, P[1:])] or [1]; med = sorted(J)[len(J) // 2]
    h = [-v for v in halus(i)]; pot = [h[p - 12:p + 20] for p in P if p >= 12 and p + 20 <= len(h)]; rt = [sum(k) / len(pot) for k in zip(*pot)] if pot else [0]; kor = lambda a, b: (lambda x, y: sum((u - x) * (v - y) for u, v in zip(a, b)) / (math.sqrt(sum((u - x) ** 2 for u in a) * sum((v - y) ** 2 for v in b)) or 1))(sum(a) / len(a), sum(b) / len(b))
    return 110 - 25 * (am / dm) / (ai / di), 60 * FS / med, ai / di * 100, sum(kor(p, rt) for p in pot) / max(1, len(pot))
print("1) Darah dengan kadar oksigen berbeda, tangan diam")
for s, h in ((99, 62), (95, 75), (90, 90), (82, 105)): a, b, p, q = olah(*rekam(s, bpm=h)); print(f"   sebenarnya {s}% dan nadi {h:>3} -> terbaca {a:5.1f}% dan {b:3.0f}, mutu {q:.2f}")
print("\n2) Sebenarnya 98%, nadi 72")
for n, k in (("diam", {}), ("jari sangat dingin", dict(pi=.0006, derau=30)), ("tangan gemetar", dict(gerak=.008)), ("tangan bergoyang", dict(gerak=.03))): a, b, p, q = olah(*rekam(98, **k)); print(f"   {n:<19} terbaca {a:5.1f}%, nadi {b:3.0f}, mutu {q:.2f} -> " + (f"tampilkan {a:.0f}%" if q > .9 else "tampilkan --"))

print("\n3) Napas berhenti di detik 0, oksigen turun 0,25% per detik setelah 20 detik")
ny = lambda t: 98 if t < 20 else max(70, 98 - .25 * (t - 20))
for n, L in (("rata-rata 4 detik", 4), ("rata-rata 16 detik", 16)): t = next(t for t in range(400) if sum(ny(max(0, t - 15 - k)) for k in range(L)) / L < 90); print(f"   {n:<19} alarm 90% berbunyi di detik {t}; darah di paru-paru saat itu sudah {ny(t):.0f}%")

print("\n4) Banyak orang, 5% di antaranya kekurangan oksigen (di bawah 88%), galat alat 2,5%, batas alarm 92%")
for n, bias in (("alat tanpa bias", 0), ("alat membaca 2% terlalu tinggi", 2)):
    o = [random.uniform(80, 87.9) if random.random() < .05 else random.uniform(94, 99) for _ in range(100000)]; b = [v + bias + random.gauss(0, 2.5) for v in o]; sakit = [(v, w) for v, w in zip(o, b) if v < 88]
    print(f"   {n:<32} yang terlewat {sum(w >= 92 for _, w in sakit) / len(sakit):.1%}, alarm palsu {sum(w < 92 for v, w in zip(o, b) if v >= 88) / sum(v >= 88 for v in o):.0%}")`
  },

  output: `1) Darah dengan kadar oksigen berbeda, tangan diam
   sebenarnya 99% dan nadi  62 -> terbaca  98.9% dan  61, mutu 1.00
   sebenarnya 95% dan nadi  75 -> terbaca  95.0% dan  75, mutu 1.00
   sebenarnya 90% dan nadi  90 -> terbaca  89.9% dan  91, mutu 0.99
   sebenarnya 82% dan nadi 105 -> terbaca  82.2% dan 103, mutu 1.00

2) Sebenarnya 98%, nadi 72
   diam                terbaca  98.0%, nadi  71, mutu 1.00 -> tampilkan 98%
   jari sangat dingin  terbaca  71.4%, nadi 103, mutu 0.44 -> tampilkan --
   tangan gemetar      terbaca  88.8%, nadi 107, mutu 0.72 -> tampilkan --
   tangan bergoyang    terbaca  85.5%, nadi 107, mutu 0.95 -> tampilkan 85%

3) Napas berhenti di detik 0, oksigen turun 0,25% per detik setelah 20 detik
   rata-rata 4 detik   alarm 90% berbunyi di detik 69; darah di paru-paru saat itu sudah 86%
   rata-rata 16 detik  alarm 90% berbunyi di detik 75; darah di paru-paru saat itu sudah 84%

4) Banyak orang, 5% di antaranya kekurangan oksigen (di bawah 88%), galat alat 2,5%, batas alarm 92%
   alat tanpa bias                  yang terlewat 0.6%, alarm palsu 6%
   alat membaca 2% terlalu tinggi   yang terlewat 3.4%, alarm palsu 1%`,

  proyek: [
    {
      nama: 'Percobaan: nadi dari kamera ponsel',
      isi: `Percobaan ini tidak membeli apa pun. Nyalakan senter ponsel, tutup kamera dan lampunya dengan ujung jari, lalu rekam video 20 detik. Gambarnya merah polos dan tampak membosankan. Tetapi kalau rata-rata kecerahan setiap bingkai dihitung, muncul gelombang kecil yang naik turun mengikuti jantung.

Perhitungannya cukup dengan yang ada di halaman ini: haluskan, cari puncak, bagi 60 dengan jarak rata-ratanya. Bandingkan dengan menghitung denyut di pergelangan tangan selama 30 detik. Pada 30 bingkai per detik, satu bingkai meleset berarti sekitar 3 denyut per menit, jadi ambil rata-rata dari banyak denyut.

Yang tidak bisa dilakukan kamera biasa adalah SpO₂ yang bisa dipercaya. Ia butuh dua warna yang panjang gelombangnya pasti dan kalibrasi pada orang sungguhan. Aplikasi ponsel yang menjanjikannya tanpa izin alat kesehatan sebaiknya dianggap mainan.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memakai nilai cahaya mentah.', kenapa: 'Jari tebal dan tipis menghasilkan "oksigen" berbeda.', benar: 'Bagi AC dengan DC.' },
    { salah: 'Menampilkan angka saat tangan bergerak.', kenapa: 'R mendekati 1, terbaca sekitar 85%, dan orang panik.', benar: `Periksa mutunya, tampilkan \`--\`.` },
    { salah: 'Menganggap SpO₂ 98% berarti aman.', kenapa: 'Keracunan karbon monoksida dan napas yang dangkal tidak terlihat.', benar: 'Lihat orangnya juga: sesak, bingung, warna bibir.' },
    { salah: 'Mengkalibrasi dengan teman satu ruangan saja.', kenapa: 'Semua berkulit dan berumur mirip.', benar: 'Uji pada orang yang beragam.' }
  ],

  analogi: `Bayangkan **mendengar detak jam di tengah pasar**.

Suara pasar seribu kali lebih keras, tetapi rata dan acak. Detaknya kecil, tetapi **teratur**. Kalau kamu hanya memperhatikan yang teratur, kamu bisa mendengarnya.

Dan kalau seseorang memukul meja berulang-ulang di sebelahmu, kamu akan mendengar irama yang salah. Itulah gerakan tangan.`,

  latihan: [
    'Merah: AC 300, DC 30.000. Inframerah: AC 1.000, DC 50.000. Berapa R dan SpO₂-nya?',
    'Puncak muncul di detik 0,5; 1,3; 2,1; 2,9. Berapa nadinya?',
    'Tangan bergoyang sehingga kedua warna berkedip dengan persentase yang sama. Berapa SpO₂ yang terbaca? Kenapa angka itu berbahaya?',
    'Tulis penghitung nadi yang tahan terhadap satu puncak palsu dan satu puncak yang terlewat.',
    'Oksimeter akan dipakai di rumah oleh keluarga pasien penyakit paru. Rancang apa yang tampil di layarnya, dan kapan ia berbunyi.'
  ],
  kunci: [
    {
      petunjuk: 'Hitung AC/DC masing-masing dulu.',
      jawab: `Merah 0,01, inframerah 0,02 → R = **0,5**

110 − 12,5 = **97,5%**`
    },
    {
      petunjuk: 'Jarak antarpuncak 0,8 detik.',
      jawab: '60/0,8 = **75 per menit**'
    },
    {
      petunjuk: 'Persentase sama berarti R = 1.',
      jawab: `110 − 25 = **85%**

Berbahaya karena angkanya masuk akal. 85% adalah keadaan darurat, jadi orang bisa berlari ke IGD, atau sebaliknya, terbiasa mengabaikannya sampai suatu hari angka itu benar.`
    },
    {
      petunjuk: 'Pakai median jaraknya, bukan rata-rata.',
      bahasa: 'python',
      kode: `import random
random.seed(5)
def detak(bpm, n=20):
    t, P = 0.3, []
    for _ in range(n): P.append(t); t += 60 / bpm * random.gauss(1, .03)
    return P
def rata(P): return 60 / ((P[-1] - P[0]) / (len(P) - 1))
def median(P):
    J = sorted(b - a for a, b in zip(P, P[1:])); m = J[len(J) // 2]
    baik = [j for j in J if .75 * m < j < 1.25 * m]           # buang yang terlalu pendek atau panjang
    return 60 / (sum(baik) / len(baik)), len(J) - len(baik)
P = detak(72)
palsu = sorted(P + [P[7] + .25]); luput = P[:12] + P[13:]; parah = sorted(P + [p + .3 for p in P[3:15]])
for n, x in (("bersih", P), ("satu puncak palsu", palsu), ("satu terlewat", luput), ("12 puncak palsu", parah)):
    m, b = median(x); print(f"{n:<18} rata-rata {rata(x):5.1f}, median {m:5.1f}, jarak dibuang {b}" + ("  -> terlalu banyak dibuang, tampilkan --" if b > len(x) / 4 else ""))`,
      keluaran: `bersih             rata-rata  72.7, median  72.7, jarak dibuang 0
satu puncak palsu  rata-rata  76.5, median  72.7, jarak dibuang 2
satu terlewat      rata-rata  68.9, median  72.6, jarak dibuang 1
12 puncak palsu    rata-rata 118.6, median 114.4, jarak dibuang 19  -> terlalu banyak dibuang, tampilkan --`,
      catatan: 'Median tahan sampai kesalahannya mendekati separuh data. Setelah itu ia memberi jawaban yang salah dengan yakin, jadi **jumlah yang dibuang** ikut dipakai sebagai ukuran mutu.'
    },
    {
      petunjuk: 'Keluarga butuh tahu apa yang harus dilakukan, bukan grafik.',
      jawab: `**Di layar**

- SpO₂ besar, nadi lebih kecil, dan garis denyut yang bergerak (kalau garisnya berantakan, angkanya jangan dipercaya)
- Panah: naik, tetap, atau turun dibanding 10 menit lalu
- Saat sinyal buruk: \`--\` dan satu kalimat, "Hangatkan tangan"

**Batasnya diisi dokter untuk pasien itu.** Penderita penyakit paru menahun sering punya target 88–92%, sehingga batas umum 94% akan berbunyi seharian. Keluarga tidak bisa mengubahnya tanpa kode.

**Berbunyi**

| Keadaan | Bunyi |
|---|---|
| Di bawah batas selama 30 detik, sinyal bagus | dua nada, berulang |
| Jauh di bawah batas selama 10 detik | keras, dengan nomor telepon di layar |
| Alat lepas lebih dari 2 menit | satu nada pelan |

**Yang tidak dibuat**: saran "tambah oksigennya". Untuk sebagian pasien paru, oksigen berlebih justru berbahaya. Layarnya menulis: "Ikuti lembar petunjuk dokter, atau telepon."

**Diuji** bersama tiga keluarga selama seminggu: berapa kali bunyi, dan berapa di antaranya yang benar-benar perlu.`
    }
  ]
});

TOPICS.push({
  id: 'kes-tensi',
  judul: 'Tensimeter Digital: Osilometri, Kalibrasi & Bland–Altman',
  kategori: 'sis-kesehatan',
  tag: ['tensimeter', 'tekanan darah', 'osilometrik', 'manset', 'Bland-Altman', 'ISO 81060-2', 'kesepakatan alat'],
  ringkas: 'Dua alat yang "berkorelasi 0,99" bisa berbeda 10 mmHg setiap kali. Korelasi bukan kesepakatan.',

  fungsi: `**Mengukur tekanan darah tanpa stetoskop, dan membuktikan bahwa hasilnya bisa menggantikan alat rujukan.**

Terpakai di:

- **Tensimeter rumahan** dan puskesmas
- **Monitor pasien**
- **Membandingkan alat baru** dengan alat lama, apa pun jenisnya
- **Kalibrasi** timbangan, termometer, dan sensor`,

  feynman: {
    inti: `Lilitkan karet di selang air, lalu kencangkan sampai airnya berhenti. Kendurkan pelan-pelan. Mula-mula tidak ada apa-apa. Lalu selangnya mulai **bergetar** mengikuti pompa. Getarannya membesar, mencapai puncak, lalu mengecil lagi saat karetnya sudah longgar.

Manset tensimeter persis seperti itu. Sensornya merasakan getaran di dalam udara manset. Getaran terbesar terjadi saat tekanan manset sama dengan tekanan **rata-rata** darahmu. Hanya itu yang benar-benar diukur. Angka atas dan bawah yang tampil di layar adalah **perkiraan** dari bentuk naik turunnya getaran, dengan rumus yang dirahasiakan setiap pabrik.

Karena itu setiap alat harus dibandingkan dengan orang yang mengukur memakai stetoskop. Dan membandingkannya ada caranya.`,
    istilah: [
      { awam: 'getaran kecil di tekanan manset', teknis: 'osilasi' },
      { awam: 'tekanan saat getaran terbesar', teknis: 'tekanan arteri rata-rata (MAP)' },
      { awam: 'rata-rata selisih dua alat', teknis: 'bias' },
      { awam: 'kisaran selisih yang wajar', teknis: 'batas kesepakatan (limits of agreement)' },
      { awam: 'angka naik karena takut dokter', teknis: 'efek jas putih' }
    ],
    uji: [
      'Kenapa korelasi yang tinggi tidak membuktikan dua alat sepakat?',
      'Kenapa manset yang terlalu kecil memberi angka terlalu tinggi?',
      'Kenapa sekali mengukur tidak cukup untuk menyebut seseorang hipertensi?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengukur dengan cara yang benar, dan menilai apakah dua alat bisa saling menggantikan.',
    alat: ['Dua alat ukur yang sejenis (tensimeter, timbangan, atau termometer)', 'Lembar kerja atau Python'],
    langkah: [
      { judul: 'Siapkan orangnya', isi: 'Duduk 5 menit, punggung bersandar, kaki menapak, manset setinggi jantung, tidak berbicara.' },
      { judul: 'Ukur bergantian', isi: 'Alat A, alat B, A lagi, B lagi. Jeda semenit.' },
      { judul: 'Ulangi pada banyak orang', isi: 'Dari yang rendah sampai tinggi.' },
      { judul: 'Gambar selisihnya', isi: 'Sumbu tegak A − B, sumbu datar rata-ratanya.' },
      { judul: 'Hitung bias dan batasnya', isi: 'Lalu tanyakan: perbedaan sebesar itu mengubah keputusan?' }
    ],
    cek: [
      'Ukuran manset sesuai lingkar lengan',
      'Batas yang bisa diterima ditentukan sebelum mengukur',
      'Pengukur kedua tidak melihat hasil yang pertama'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: dari puncak getaran ke dua angka',

  konsep: `
**Cara kerja osilometri**

1. Pompa sampai sekitar 30 mmHg di atas sistolik
2. Kempiskan 2–3 mmHg per detik
3. Catat tinggi getaran di setiap denyut
4. Puncaknya = MAP
5. Sistolik: di sisi tinggi, saat getarannya sekitar 0,5–0,6 dari puncak. Diastolik: di sisi rendah, sekitar 0,75–0,85

\`MAP ≈ diastolik + (sistolik − diastolik)/3\`. Untuk 120/80: 93.

**Yang mengacaukan**

| Sebab | Pengaruh |
|---|---|
| Manset terlalu kecil | terlalu tinggi, bisa 5–20 mmHg |
| Lengan di bawah jantung | naik sekitar 0,8 mmHg per cm |
| Berbicara | naik sekitar 10 |
| Kandung kemih penuh | naik sekitar 10 |
| Denyut tidak teratur | bentuk getarannya kacau |

**Bland–Altman**: untuk setiap orang, hitung \`selisih = A − B\`.

- Bias = rata-rata selisih
- Batas kesepakatan = bias ± 1,96·SD

Kira-kira 95% selisih jatuh di dalamnya. **Bias bisa dikoreksi, sebaran tidak.**

**Syarat uji klinis tensimeter (ISO 81060-2)**: minimal 85 orang, tiga ukuran per orang, dengan sebaran tekanan dan ukuran lengan yang ditentukan. Lulus kalau |bias| ≤ 5 mmHg **dan** SD ≤ 8 mmHg. Alat yang tepat di batas itu masih bisa meleset 20 mmHg pada satu orang.

**Kenapa korelasi menyesatkan**: korelasi hanya bertanya "apakah keduanya naik bersama?". Alat yang selalu menunjukkan dua kali lipat berkorelasi sempurna. Korelasi juga membesar kalau orang yang diuji beragam.

**Kalibrasi**: sambungkan manometer rujukan dengan percabangan T, bandingkan di 0, 50, 100, 150, 200, 250 mmHg. Ini memeriksa **sensornya**, bukan rumus rahasianya. Dua hal yang berbeda.

**Mengukur berulang**: ambil 2–3 kali, buang yang pertama, rata-ratakan sisanya. Di rumah: pagi dan malam selama seminggu.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def sistolik_diastolik(P, A, rs=0.55, rd=0.80):
    """P: tekanan manset (menurun), A: tinggi getaran di setiap denyut"""
    k = max(range(len(A)), key=A.__getitem__)
    def potong(rentang, batas):
        for i, j in rentang:
            if (A[i] - batas) * (A[j] - batas) <= 0:
                return P[i] + (batas - A[i]) * (P[j] - P[i]) / (A[j] - A[i] or 1)
    s = potong([(i, i + 1) for i in range(k)], rs * A[k])
    d = potong([(i, i + 1) for i in range(k, len(A) - 1)], rd * A[k])
    return s, P[k], d`,
      penjelasan: `
\`rs\` dan \`rd\` adalah angka ajaibnya. Tidak ada hukum fisika yang menghasilkannya. Keduanya didapat dengan mencocokkan ke hasil stetoskop pada banyak orang. Karena itu alat yang dibuat dari data orang muda bisa meleset pada orang tua yang pembuluhnya kaku.

\`potong\` mencari dua denyut yang mengapit batasnya, lalu menarik garis lurus. Tanpa itu, hasilnya hanya bisa jatuh tepat di sebuah denyut, dan pada nadi 60 dengan laju 3 mmHg per detik, lompatannya 3 mmHg.

Kalau garis itu tidak pernah terpotong, fungsinya mengembalikan \`None\`: mansetnya kurang dipompa. Alat yang baik memompa lagi. Alat yang buruk menampilkan angka tertinggi yang ia punya.
`
    }
  ],

  kode: {
    python: String.raw`# Mengempiskan manset, laju dan denyut tak teratur, korelasi lawan kesepakatan, dan berapa kali mengukur
import math, random
random.seed(41)
def ukur(S, D, laju=3.0, bpm=70, tak_atur=0.0, derau=.05, rs=.55, rd=.80):
    M = D + (S - D) / 3; ls, ld = (S - M) / math.sqrt(-2 * math.log(.55)), (M - D) / math.sqrt(-2 * math.log(.80)); p, P, A = S + 35, [], []
    while p > D - 25: g = math.exp(-((p - M) / (ls if p > M else ld)) ** 2 / 2); P.append(p); A.append(max(.01, g * (1 + random.gauss(0, tak_atur)) + random.gauss(0, derau))); p -= laju * 60 / bpm * (1 + random.gauss(0, tak_atur))
    A = [(A[max(0, i - 1)] + 2 * A[i] + A[min(len(A) - 1, i + 1)]) / 4 for i in range(len(A))]; k = max(range(len(A)), key=A.__getitem__)
    s = next((P[i] + (rs * A[k] - A[i]) * (P[i + 1] - P[i]) / (A[i + 1] - A[i] or 1) for i in range(k - 1, -1, -1) if A[i] <= rs * A[k]), P[0]); d = next((P[i - 1] + (rd * A[k] - A[i - 1]) * (P[i] - P[i - 1]) / (A[i] - A[i - 1] or 1) for i in range(k + 1, len(A)) if A[i] <= rd * A[k]), P[-1]); return s, P[k], d
st = lambda x: (sum(x) / len(x), math.sqrt(sum((v - sum(x) / len(x)) ** 2 for v in x) / (len(x) - 1)))
print("1) Tekanan sebenarnya 130/85, diukur 400 kali (rata-rata dan simpangan)")
for n, k in (("kempis 3 mmHg/detik", {}), ("kempis cepat, nadi 45", dict(laju=12, bpm=45)), ("denyut tidak teratur", dict(tak_atur=.25))): H = [ukur(130, 85, **k) for _ in range(400)]; a, b = st([h[0] for h in H]), st([h[2] for h in H]); print(f"   {n:<22} {a[0]:.0f}/{b[0]:.0f}, simpangan {a[1]:.1f} dan {b[1]:.1f}")

orang = [random.gauss(130, 22) for _ in range(85)]; ruj = [o + random.gauss(0, 3) for o in orang]
def kor(a, b): (ma, sa), (mb, sb) = st(a), st(b); return sum((x - ma) * (y - mb) for x, y in zip(a, b)) / (len(a) - 1) / sa / sb
ALAT = {"A: selalu +12": lambda o: o + 12 + random.gauss(0, 3), "B: tanpa bias, menyebar": lambda o: o + random.gauss(0, 11), "C: bias kecil, rapat": lambda o: o + 2 + random.gauss(0, 5), "D: makin tinggi makin meleset": lambda o: o + .25 * (o - 130) + random.gauss(0, 4)}
print("\n2) Empat alat diuji pada 85 orang dengan rujukan yang sama")
for n, f in ALAT.items(): b = [f(o) for o in orang]; s = [x - y for x, y in zip(b, ruj)]; m, sd = st(s); print(f"   {n:<31} korelasi {kor(b, ruj):.2f}, bias {m:+5.1f}, SD {sd:4.1f}, batas {m - 1.96 * sd:+.0f}..{m + 1.96 * sd:+.0f} -> {'lulus' if abs(m) <= 5 and sd <= 8 else 'tidak lulus'}")

print("\n3) Alat C yang sama, dua kelompok orang")
for n, sd in (("mahasiswa sehat (beragam sedikit)", 6), ("pasien rumah sakit (sangat beragam)", 28)): o = [random.gauss(125, sd) for _ in range(300)]; r = [v + random.gauss(0, 3) for v in o]; c = [ALAT["C: bias kecil, rapat"](v) for v in o]; print(f"   {n:<37} korelasi {kor(c, r):.2f}, SD selisih {st([x - y for x, y in zip(c, r)])[1]:.1f}")

print("\n4) Tekanan sebenarnya 134 (batas 140), naik turun 9 dari waktu ke waktu, ukuran pertama +8")
for n, k in (("sekali di klinik", 1), ("tiga kali, yang pertama dibuang", 3), ("dua kali sehari, seminggu", 14)): s = sum(sum(134 + random.gauss(0, 9) + (8 if i == 0 else 0) for i in range(0 if k == 1 else 1, k)) / (k if k == 1 else k - 1) >= 140 for _ in range(20000)) / 20000; print(f"   {n:<33} salah disebut hipertensi {s:.0%}")`
  },

  output: `1) Tekanan sebenarnya 130/85, diukur 400 kali (rata-rata dan simpangan)
   kempis 3 mmHg/detik    130/86, simpangan 1.4 dan 1.5
   kempis cepat, nadi 45  133/84, simpangan 1.9 dan 1.6
   denyut tidak teratur   123/94, simpangan 7.4 dan 7.0

2) Empat alat diuji pada 85 orang dengan rujukan yang sama
   A: selalu +12                   korelasi 0.98, bias +12.0, SD  4.9, batas +2..+22 -> tidak lulus
   B: tanpa bias, menyebar         korelasi 0.86, bias  -0.6, SD 12.6, batas -25..+24 -> tidak lulus
   C: bias kecil, rapat            korelasi 0.97, bias  +1.8, SD  5.9, batas -10..+13 -> lulus
   D: makin tinggi makin meleset   korelasi 0.98, bias  -0.6, SD  6.9, batas -14..+13 -> lulus

3) Alat C yang sama, dua kelompok orang
   mahasiswa sehat (beragam sedikit)     korelasi 0.67, SD selisih 6.0
   pasien rumah sakit (sangat beragam)   korelasi 0.98, SD selisih 5.9

4) Tekanan sebenarnya 134 (batas 140), naik turun 9 dari waktu ke waktu, ukuran pertama +8
   sekali di klinik                  salah disebut hipertensi 59%
   tiga kali, yang pertama dibuang   salah disebut hipertensi 18%
   dua kali sehari, seminggu         salah disebut hipertensi 1%`,

  proyek: [
    {
      nama: 'Penunjuk baterai yang bergerak bersama, tetapi tidak sepakat (laptopku, 2026)',
      isi: `Indikator baterai laptopku **berkorelasi** baik dengan isi sebenarnya. Saat dipakai, angkanya turun. Saat dicas, naik. Kalau digambar, garisnya rapi. Tetapi laptopnya pernah mati mendadak saat indikatornya masih menunjukkan isi. Kesehatan baterainya tinggal sekitar 61%.

Itu contoh yang bagus untuk nomor 2 di atas. "Naik bersama, turun bersama" adalah korelasi. "Angka 36% berarti masih ada 36%" adalah kesepakatan. Yang kubutuhkan sebelum bepergian adalah yang kedua.

Cara mengujinya juga sama dengan menguji tensimeter: bandingkan dengan rujukan. Untuk baterai, rujukannya adalah jam. Catat angka indikator setiap 10 menit sampai laptopnya mati, lalu hitung selisih antara sisa waktu yang dijanjikan dan yang sebenarnya. Itu grafik Bland–Altman untuk baterai.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Melaporkan "akurat, korelasi 0,98".', kenapa: 'Biasnya bisa 12 mmHg.', benar: 'Laporkan bias dan batas kesepakatan.' },
    { salah: 'Memakai satu ukuran manset untuk semua orang.', kenapa: 'Lengan besar terbaca hipertensi.', benar: 'Sediakan minimal tiga ukuran, dan ukur lingkar lengannya.' },
    { salah: 'Mengkalibrasi sensornya lalu menyebut alatnya akurat.', kenapa: 'Rumus osilometrinya belum diuji.', benar: 'Butuh uji klinis dengan orang.' },
    { salah: 'Menguji hanya pada orang sehat.', kenapa: 'Alatnya belum pernah melihat 180/110.', benar: 'Sebaran tekanannya harus mewakili pemakai.' }
  ],

  analogi: `Bayangkan **dua jam dinding**.

Jam pertama selalu 10 menit lebih cepat. Ia "berkorelasi sempurna" dengan waktu sebenarnya, dan selalu salah. Tetapi kamu tinggal menguranginya di kepala.

Jam kedua kadang cepat 15 menit, kadang lambat 15 menit. Rata-ratanya tepat! Tetapi ia tidak berguna sama sekali. Bias bisa dimaafkan. Sebaran tidak.`,

  latihan: [
    'Hitung MAP untuk 150/90.',
    'Selisih dua alat pada lima orang: +4, +6, +5, +7, +3. Hitung bias, SD, dan batas kesepakatannya.',
    'Lengan pasien berada 15 cm di bawah jantung. Kira-kira berapa angkanya meleset, dan ke arah mana?',
    'Tulis program Bland–Altman yang juga mendeteksi apakah selisihnya **bergantung** pada besar tekanannya.',
    'Puskesmas menerima 20 tensimeter hibah merek tak dikenal. Rancang pemeriksaan satu hari untuk memutuskan apakah layak dipakai.'
  ],
  kunci: [
    {
      petunjuk: 'Diastolik ditambah sepertiga selisihnya.',
      jawab: '90 + 60/3 = **110 mmHg**'
    },
    {
      petunjuk: 'SD dari selisihnya dengan pembagi n − 1.',
      jawab: `Bias = **+5**

SD = √((1 + 1 + 0 + 4 + 4)/4) = √2,5 = **1,58**

Batas: 5 ± 3,1 = **1,9 sampai 8,1**. Biasnya besar tetapi rapat, jadi bisa dikoreksi.`
    },
    {
      petunjuk: 'Tekanan kolom darah sekitar 0,77 mmHg per cm.',
      jawab: `15 × 0,77 = **sekitar 12 mmHg terlalu tinggi**

Cukup untuk mengubah 132 menjadi 144, dari normal tinggi menjadi "hipertensi".`
    },
    {
      petunjuk: 'Cocokkan garis lurus: selisih terhadap rata-rata.',
      bahasa: 'python',
      kode: `import math, random
random.seed(9)
def ba(a, b):
    s = [x - y for x, y in zip(a, b)]; m = [(x + y) / 2 for x, y in zip(a, b)]; n = len(s)
    ms, mm = sum(s) / n, sum(m) / n; sd = math.sqrt(sum((v - ms) ** 2 for v in s) / (n - 1))
    sxx = sum((v - mm) ** 2 for v in m); g = sum((v - mm) * (w - ms) for v, w in zip(m, s)) / sxx
    sisa = math.sqrt(sum((w - ms - g * (v - mm)) ** 2 for v, w in zip(m, s)) / (n - 2)); t = g / (sisa / math.sqrt(sxx))
    return ms, sd, g, t, sisa
asli = [random.uniform(90, 190) for _ in range(85)]
ruj = [v + random.gauss(0, 3) for v in asli]
for n, alat in (("rapat", [v + 2 + random.gauss(0, 4) for v in asli]), ("bergantung tekanan", [v * 1.12 - 15 + random.gauss(0, 4) for v in asli])):
    m, sd, g, t, sisa = ba(alat, ruj)
    print(f"{n}: bias {m:+.1f}, SD {sd:.1f}, batas {m - 1.96 * sd:+.1f} sampai {m + 1.96 * sd:+.1f}")
    print(f"   setiap naik 10 mmHg, selisih berubah {g * 10:+.2f} (t = {t:.1f})" + (f" -> selisihnya bergantung tekanan; setelah dikoreksi SD tinggal {sisa:.1f}" if abs(t) > 3 else " -> tidak ada pola"))`,
      keluaran: `rapat: bias +1.4, SD 4.6, batas -7.6 sampai +10.4
   setiap naik 10 mmHg, selisih berubah +0.06 (t = 0.4) -> tidak ada pola
bergantung tekanan: bias +0.5, SD 5.8, batas -10.9 sampai +11.9
   setiap naik 10 mmHg, selisih berubah +1.15 (t = 7.3) -> selisihnya bergantung tekanan; setelah dikoreksi SD tinggal 4.6`,
      catatan: 'Alat kedua lulus dari sudut bias rata-rata, tetapi terlalu rendah untuk orang bertekanan rendah dan terlalu tinggi untuk yang tinggi. Satu angka bias menyembunyikannya. Gambarnya memperlihatkannya dalam satu detik.'
    },
    {
      petunjuk: 'Periksa sensornya semua, periksa hasilnya sebagian.',
      jawab: `**Pagi: dokumen (30 menit)**. Ada izin edar? Merek dan modelnya pernah diuji klinis? Kalau tidak ada izin edar, **berhenti di sini**. Alat gratis yang salah lebih mahal daripada tidak punya alat.

**Pagi: sensor, semua 20 (2 jam)**. Sambungkan ke manometer rujukan lewat percabangan T. Periksa di 0, 100, 200 mmHg. Meleset lebih dari 3 mmHg: pisahkan. Periksa kebocoran: tahan 200 mmHg selama 1 menit, turun tidak lebih dari sekitar 6.

**Siang: hasil, 3 alat pada 15 orang (3 jam)**. Dua perawat memakai stetoskop, tidak saling melihat. Bergantian dengan alatnya. Hitung bias dan SD. Lima belas orang tidak cukup untuk menyatakan "akurat", tetapi cukup untuk menemukan alat yang jelas salah (bias di atas 10).

**Keputusan**

- Bias ≤ 5 dan tidak ada yang meleset lebih dari 15 → pakai untuk **penapisan**
- Angka yang tinggi dikonfirmasi dengan alat rujukan
- Beri nomor, stiker tanggal periksa, dan jadwal ulang 12 bulan

**Tulis keterbatasannya** di berita acara: siapa yang diuji, siapa yang belum (ibu hamil, denyut tidak teratur, anak).`
    }
  ]
});

TOPICS.push({
  id: 'kes-infus',
  judul: 'Pompa Infus & Alarm: Dosis, Sumbatan & Kelelahan Alarm',
  kategori: 'sis-kesehatan',
  tag: ['pompa infus', 'tetes per menit', 'sumbatan', 'alarm', 'kelelahan alarm', 'mesin keadaan', 'batas dosis'],
  ringkas: 'Alarm yang berbunyi 200 kali sehari tidak membuat orang waspada. Ia mengajari orang untuk tidak mendengar.',

  fungsi: `**Memberi cairan dan obat dengan laju yang tepat, dan memanggil orang hanya saat benar-benar perlu.**

Terpakai di:

- **Pompa infus** dan pompa suntik
- **Monitor pasien** di ruang rawat intensif
- **Pusat pemantauan server**: masalahnya sama persis
- **Alarm pabrik** dan pesawat`,

  feynman: {
    inti: `Infus gravitasi adalah keran yang sangat pelan. Perawat menghitung tetes: 20 tetes sama dengan 1 mL. Kalau pasien harus menerima 500 mL dalam 8 jam, berarti 21 tetes per menit. Pasien menekuk lengan, dan lajunya berubah.

Pompa infus menjaga lajunya tetap. Tetapi ia tidak tahu apakah selangnya tersumbat. Ia mendorong terus, tekanannya naik, selangnya mengembang seperti balon. Baru setelah cukup keras ia sadar. Pada laju yang sangat pelan, itu bisa **satu jam** kemudian.

Lalu ia berbunyi. Bersama 30 alat lain di ruangan yang sama. Kebanyakan bunyinya tidak penting: kabel lepas, pasien bergerak. Setelah seminggu, telinga perawat menyaringnya. Itu bukan kelalaian. Itu cara kerja otak manusia, dan perancang alat harus menghitungnya.`,
    istilah: [
      { awam: 'banyaknya tetes dalam 1 mL', teknis: 'faktor tetes' },
      { awam: 'selang tersumbat', teknis: 'oklusi' },
      { awam: 'cairan yang menyembur setelah sumbatan lepas', teknis: 'bolus pasca-oklusi' },
      { awam: 'terlalu banyak alarm sampai diabaikan', teknis: 'kelelahan alarm' },
      { awam: 'daftar batas dosis untuk setiap obat', teknis: 'pustaka obat' }
    ],
    uji: [
      'Kenapa sumbatan pada laju 1 mL per jam jauh lebih lambat diketahui daripada pada 100 mL per jam?',
      'Kenapa menunda alarm beberapa detik bisa membuat pasien lebih aman?',
      'Apa yang harus terjadi kalau listriknya padam di tengah infus?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung laju infus, merancang keadaan pompanya, dan mengurangi alarm palsu tanpa melewatkan yang benar.',
    alat: ['Kalkulator', 'Kertas untuk diagram keadaan', 'Python'],
    langkah: [
      { judul: 'Hitung lajunya dua cara', isi: 'mL per jam dan tetes per menit. Harus cocok.' },
      { judul: 'Gambar keadaan pompanya', isi: 'Mati, siap, jalan, jeda, alarm. Panah yang tidak ada = dilarang.' },
      { judul: 'Catat alarm sehari', isi: 'Kapan, apa, dan apakah ada yang perlu dilakukan?' },
      { judul: 'Beri jeda', isi: 'Tunggu beberapa detik sebelum berbunyi.' },
      { judul: 'Bandingkan', isi: 'Berapa yang hilang, dan berapa yang terlambat?' }
    ],
    cek: [
      'Setiap alarm punya satu tindakan yang jelas',
      'Tidak ada alarm yang bisa dimatikan selamanya',
      'Keadaan setelah listrik padam sudah ditentukan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: panah yang sengaja tidak ada',

  konsep: `
**Laju**

- \`mL/jam = volume/jam\`
- \`tetes/menit = volume × faktor tetes/menit total\`. Faktor: makro 15 atau 20, mikro 60
- \`mL/jam = dosis (µg/kg/menit) × berat × 60/konsentrasi (µg/mL)\`

Untuk mikro, tetes per menit sama dengan mL per jam. Kebetulan yang sengaja dibuat.

**Lama sampai sumbatan terdeteksi**

\`t = batas tekanan × kelenturan selang/laju\`

Laju 100 mL/jam: di bawah semenit. Laju 1 mL/jam: sekitar satu jam. Selama itu pasien **tidak menerima obatnya**, dan setelah sumbatannya lepas, semua yang tertahan masuk sekaligus.

**Pustaka obat**: setiap obat punya batas lunak (boleh dilewati dengan alasan) dan batas keras (tidak bisa).

**Tingkat alarm (IEC 60601-1-8)**

| Tingkat | Warna | Contoh |
|---|---|---|
| Tinggi | merah, berkedip cepat | jantung berhenti, udara di selang |
| Sedang | kuning | infus hampir habis |
| Rendah | biru atau kuning tetap | baterai 30% |

**Mengurangi alarm**

- **Jeda**: SpO₂ turun 5 detik karena batuk bukan keadaan darurat. Penelitian menemukan jeda belasan detik membuang lebih dari separuh alarm SpO₂
- **Batas per pasien**, bukan batas pabrik
- **Gabungan**: nadi nol di EKG tetapi denyut di oksimeter normal = kabel lepas
- **Penundaan yang berbatas**: tombol diam selama 2 menit, bukan selamanya

**Kalau listrik padam**: baterai minimal beberapa jam. Kalau baterainya juga habis: alarm, lalu berhenti dengan **selang tertutup**, supaya cairannya tidak mengalir bebas.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`PINDAH = {
    ("mati", "nyala"): "swauji", ("swauji", "lulus"): "siap", ("swauji", "gagal"): "rusak",
    ("siap", "mulai"): "jalan", ("jalan", "jeda"): "siap", ("jalan", "sumbat"): "alarm", ("jalan", "udara"): "alarm", ("jalan", "habis"): "alarm",
    ("alarm", "akui"): "siap",
}
def langkah(keadaan, kejadian):
    return PINDAH.get((keadaan, kejadian), keadaan)`,
      penjelasan: `
Bacalah yang **tidak** ada. Tidak ada panah dari \`alarm\` langsung ke \`jalan\`. Perawat harus mengakui alarmnya, lalu menekan mulai. Dua tekanan, karena di antaranya ia harus melihat selangnya.

Tidak ada panah keluar dari \`rusak\`. Alat yang gagal menguji dirinya sendiri tidak bisa dipakai "sebentar saja".

Bagaimana dengan \`ubah laju\` saat \`jalan\`? Kejadian itu tidak ada di tabel, jadi diabaikan. Apakah itu benar? Mungkin tidak: di rumah sakit, laju memang diubah sambil berjalan. Tabel seperti ini membuat pertanyaannya **terlihat**, dan bisa dijawab bersama perawat sebelum ada kode.
`
    }
  ],

  kode: {
    python: String.raw`# Menghitung laju, sumbatan pada berbagai laju, jeda alarm, kelelahan alarm, dan batas dosis
import random
random.seed(51)
print("1) Resep yang sama dalam tiga satuan")
for v, j in ((500, 8), (1000, 24), (100, .5)): print(f"   {v} mL dalam {j} jam = {v / j:5.1f} mL/jam = {v * 20 / (j * 60):4.1f} tetes/menit (makro 20) = {v * 60 / (j * 60):5.1f} (mikro 60)")

print("\n2) Selang tersumbat. Alarm berbunyi di 500 mmHg, selang mengembang 1 mL per 500 mmHg")
for q in (100, 20, 5, 1):
    t = 1.0 / q * 60; print(f"   laju {q:>3} mL/jam: berbunyi setelah {t:5.1f} menit, 1 mL tertahan = dosis untuk {t:.1f} menit masuk sekaligus")

def malam(jam=8):
    """SpO2 setiap detik: turun sebentar karena gerakan sering, turun sungguhan jarang"""
    t, E = 0, []
    while t < jam * 3600: t += random.expovariate(1 / 420); E.append((t, "palsu", random.expovariate(1 / 8) + 2))
    return E + [(random.uniform(0, jam * 3600), "asli", random.uniform(60, 240)) for _ in range(2)]
M = [malam() for _ in range(300)]
print("\n3) Satu pasien, 8 jam: berapa lama menunggu sebelum berbunyi?")
for w in (0, 5, 15, 30, 90): p = sum(d > w for m in M for _, j, d in m if j == "palsu") / 300; a = sum(d > w for m in M for _, j, d in m if j == "asli") / sum(j == "asli" for m in M for _, j, _ in m); print(f"   tunggu {w:>2} detik: {p:4.0f} alarm palsu per malam, kejadian sungguhan yang berbunyi {a:.0%}, terlambat {w} detik")

def ruang(palsu, hari=60):
    waspada, luput, asli, bunyi = .95, 0, 0, 0
    for _ in range(hari * 24):
        for _ in range(max(0, round(random.gauss(palsu, palsu ** .5)))): waspada = max(.25, waspada - .012); bunyi += 1
        if random.random() < .06: asli += 1; ok = random.random() < waspada; luput += not ok; waspada = min(.95, waspada + .15 * ok)
        waspada = min(.95, waspada + .02)
    return bunyi / hari, luput / asli
print("\n4) Model sederhana: setiap alarm palsu sedikit menurunkan kewaspadaan")
for p in (.5, 2, 6): b, l = ruang(p); print(f"   {b:4.0f} alarm palsu per hari -> kejadian penting yang tidak segera ditanggapi {l:.0%}")

PUSTAKA = {"obat A": (2, 8, 15), "obat B": (.05, .3, .5)}
def periksa(obat, dosis):
    lo, lunak, keras = PUSTAKA[obat]
    return "DITOLAK" if dosis > keras else "minta alasan" if dosis > lunak or dosis < lo else "diterima"
print("\n5) Pustaka obat (mikrogram per kg per menit)"); print("   " + ", ".join(f"{o} {d}: {periksa(o, d)}" for o, d in (("obat A", 5), ("obat A", 10), ("obat A", 50), ("obat B", 5), ("obat B", .2), ("obat A", .5))))`
  },

  output: `1) Resep yang sama dalam tiga satuan
   500 mL dalam 8 jam =  62.5 mL/jam = 20.8 tetes/menit (makro 20) =  62.5 (mikro 60)
   1000 mL dalam 24 jam =  41.7 mL/jam = 13.9 tetes/menit (makro 20) =  41.7 (mikro 60)
   100 mL dalam 0.5 jam = 200.0 mL/jam = 66.7 tetes/menit (makro 20) = 200.0 (mikro 60)

2) Selang tersumbat. Alarm berbunyi di 500 mmHg, selang mengembang 1 mL per 500 mmHg
   laju 100 mL/jam: berbunyi setelah   0.6 menit, 1 mL tertahan = dosis untuk 0.6 menit masuk sekaligus
   laju  20 mL/jam: berbunyi setelah   3.0 menit, 1 mL tertahan = dosis untuk 3.0 menit masuk sekaligus
   laju   5 mL/jam: berbunyi setelah  12.0 menit, 1 mL tertahan = dosis untuk 12.0 menit masuk sekaligus
   laju   1 mL/jam: berbunyi setelah  60.0 menit, 1 mL tertahan = dosis untuk 60.0 menit masuk sekaligus

3) Satu pasien, 8 jam: berapa lama menunggu sebelum berbunyi?
   tunggu  0 detik:   69 alarm palsu per malam, kejadian sungguhan yang berbunyi 100%, terlambat 0 detik
   tunggu  5 detik:   48 alarm palsu per malam, kejadian sungguhan yang berbunyi 100%, terlambat 5 detik
   tunggu 15 detik:   14 alarm palsu per malam, kejadian sungguhan yang berbunyi 100%, terlambat 15 detik
   tunggu 30 detik:    2 alarm palsu per malam, kejadian sungguhan yang berbunyi 100%, terlambat 30 detik
   tunggu 90 detik:    0 alarm palsu per malam, kejadian sungguhan yang berbunyi 82%, terlambat 90 detik

4) Model sederhana: setiap alarm palsu sedikit menurunkan kewaspadaan
     14 alarm palsu per hari -> kejadian penting yang tidak segera ditanggapi 7%
     49 alarm palsu per hari -> kejadian penting yang tidak segera ditanggapi 64%
    144 alarm palsu per hari -> kejadian penting yang tidak segera ditanggapi 77%

5) Pustaka obat (mikrogram per kg per menit)
   obat A 5: diterima, obat A 10: minta alasan, obat A 50: DITOLAK, obat B 5: DITOLAK, obat B 0.2: diterima, obat A 0.5: minta alasan`,

  proyek: [
    {
      nama: 'Alarm sepuluh kali dalam tiga puluh detik (tugas DVWA dan Suricata)',
      isi: `Panduan tugasku memuat aturan Suricata untuk brute force: berbunyi setelah **10 percobaan dalam 30 detik**. Bukan setiap satu percobaan.

Bentuknya sama dengan **jeda alarm** di monitor pasien. Satu sandi yang salah adalah batuk: hampir setiap orang mengalaminya. Sepuluh dalam setengah menit barulah layak membangunkan seseorang.

Harganya juga sama. Di catatan Forensik sudah kutulis bahwa penyerang yang mencoba setiap 55 detik tidak pernah menyalakan aturan itu. Di rumah sakit, padanannya adalah pasien yang memburuk **pelan-pelan**, tidak pernah melewati batas cukup lama. Obatnya sama di kedua dunia: aturan kedua dengan jendela panjang yang mengawasi **arahnya**, bukan hanya batasnya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Setiap keadaan janggal diberi alarm.', kenapa: 'Yang penting tenggelam.', benar: 'Kalau tidak ada tindakan yang harus dilakukan, itu catatan, bukan alarm.' },
    { salah: 'Tombol "matikan alarm" permanen.', kenapa: 'Dimatikan malam itu, terlupa selamanya.', benar: 'Diam dua menit, lalu berbunyi lagi.' },
    { salah: 'Meneruskan infus otomatis setelah sumbatan lepas.', kenapa: 'Cairan yang tertahan masuk sekaligus.', benar: 'Turunkan tekanannya dulu, minta orang memulai lagi.' },
    { salah: 'Menampilkan "5" tanpa satuan.', kenapa: 'mL per jam atau µg per menit?', benar: 'Satuan selalu di sebelah angka, dengan ukuran huruf yang terbaca.' }
  ],

  analogi: `Bayangkan **anak yang berteriak "serigala!"**

Orang desa tidak bodoh dan tidak jahat. Mereka berlari tiga kali, dan tiga kali tidak ada apa-apa. Pada kali keempat, tetap di rumah adalah keputusan yang **masuk akal**.

Kalau alatmu berteriak 200 kali sehari, jangan salahkan orang desanya.`,

  latihan: [
    '1.000 mL dalam 12 jam dengan faktor tetes 20. Berapa mL per jam dan tetes per menit?',
    'Pasien 60 kg, dosis 5 µg/kg/menit, konsentrasi 2.000 µg/mL. Berapa mL per jam?',
    'Selang mengembang 1,5 mL sampai alarm sumbatan berbunyi. Berapa lama pada 3 mL per jam? Apa saranmu untuk mempercepatnya?',
    'Tulis penyaring alarm: berbunyi kalau di bawah batas selama 15 detik, **atau** langsung kalau jauh di bawah, dan jangan berulang selama 2 menit setelah diakui.',
    'Tim yang menjaga server menerima 180 pemberitahuan per hari. Pakai pelajaran dari rumah sakit untuk memperbaikinya dalam dua minggu.'
  ],
  kunci: [
    {
      petunjuk: 'Volume dibagi waktu, lalu dikali faktor tetes.',
      jawab: `1.000/12 = **83,3 mL per jam**

1.000 × 20/720 = 27,8 → **28 tetes per menit**`
    },
    {
      petunjuk: 'µg per jam dibagi konsentrasi.',
      jawab: `5 × 60 × 60 = 18.000 µg per jam

18.000/2.000 = **9 mL per jam**`
    },
    {
      petunjuk: 'Volume yang mengembang dibagi laju.',
      jawab: `1,5/3 = 0,5 jam = **30 menit**

Pakai selang yang lebih kaku dan pendek, batas tekanan lebih rendah, atau encerkan obatnya sehingga lajunya lebih besar (kalau diizinkan dokter dan apotekernya).`
    },
    {
      petunjuk: 'Tiga ingatan: sejak kapan di bawah, sejak kapan diakui, dan apakah sedang berbunyi.',
      bahasa: 'python',
      kode: `class Alarm:
    def __init__(s, batas=90, parah=80, tunggu=15, diam=120): s.b, s.p, s.w, s.d = batas, parah, tunggu, diam; s.sejak = None; s.sampai = -1; s.bunyi = False
    def baca(s, t, v):
        if v is None: return "sinyal buruk"
        if v >= s.b: s.sejak = None; s.bunyi = False; return ""
        s.sejak = t if s.sejak is None else s.sejak
        perlu = v < s.p or t - s.sejak >= s.w
        if perlu and not s.bunyi and (t >= s.sampai or v < s.p): s.bunyi = True; return "BUNYI (parah)" if v < s.p else "BUNYI"
        return ""
    def akui(s, t): s.bunyi = False; s.sampai = t + s.d
a = Alarm()
def nilai(t):
    if 20 <= t < 26: return 86                 # batuk
    if 60 <= t < 260: return 87                # turun sungguhan
    if 300 <= t < 306: return 76               # jatuh dalam
    if 40 <= t < 45: return None               # kabel lepas
    return 96
for t in range(0, 330):
    h = a.baca(t, nilai(t))
    if h.startswith("BUNYI"): print(f"detik {t:>3}: {nilai(t)}% {h}"); a.akui(t + 5) if t < 290 else None
    elif t in (22, 42): print(f"detik {t:>3}: {nilai(t)} -> {h or 'diam, masih menunggu'}")`,
      keluaran: `detik  22: 86 -> diam, masih menunggu
detik  42: None -> sinyal buruk
detik  75: 87% BUNYI
detik 200: 87% BUNYI
detik 300: 76% BUNYI (parah)`,
      catatan: 'Yang parah menembus masa diam. Kalau tidak, orang yang mengakui alarm ringan tidak akan mendengar yang berat dua menit kemudian.'
    },
    {
      petunjuk: 'Mulai dari menghitung, bukan dari alatnya.',
      jawab: `**Hari 1–3: catat.** Untuk setiap pemberitahuan: apa, dan **apa yang dilakukan orangnya**. Biasanya lebih dari 80% berakhir dengan "tidak melakukan apa-apa".

**Hari 4: hapus.** Yang tidak pernah ditindaklanjuti dalam sebulan menjadi baris di dasbor, bukan pemberitahuan. Ini langkah yang paling menakutkan dan paling berguna.

**Hari 5–8: tunda dan gabungkan.**

- CPU 90% selama 10 detik = batuk. Tunggu 10 menit
- 40 server melapor "basis data mati" = satu pemberitahuan, bukan 40
- Awasi yang dirasakan pengguna (halaman gagal, lambat), bukan setiap organ dalam

**Hari 9–10: tiga tingkat.**

| Tingkat | Cara | Contoh |
|---|---|---|
| Bangunkan orang | telepon | pengguna tidak bisa membayar |
| Kerjakan hari ini | tiket | cakram penuh dalam 5 hari |
| Catat | dasbor | satu percobaan gagal lalu berhasil |

**Hari 11–14: setiap pemberitahuan punya satu halaman**: artinya apa, langkah pertama apa, dan siapa yang dihubungi kalau tidak berhasil.

**Sasaran**: kurang dari 2 panggilan per malam, dan setiap panggilan ada tindakannya. Tinjau setiap bulan, karena alarm baru selalu tumbuh lagi.`
    }
  ]
});

TOPICS.push({
  id: 'kes-jatuh',
  judul: 'Perangkat Pakai: Deteksi Jatuh & Membuktikan Alat Bekerja',
  kategori: 'sis-kesehatan',
  tag: ['deteksi jatuh', 'akselerometer', 'perangkat pakai', 'ukuran sampel', 'aturan tiga', 'alarm palsu', 'validasi lapangan'],
  ringkas: 'Alat yang 95% tepat bisa salah 19 dari 20 kali saat berbunyi. Keduanya benar, dan perancang harus tahu kenapa.',

  fungsi: `**Mengenali kejadian langka dari gerakan tubuh, dan membuktikan alatnya bekerja di rumah, bukan hanya di laboratorium.**

Terpakai di:

- **Jam tangan** dan kalung darurat untuk orang tua
- **Langkah kaki** dan pemantau tidur
- **Mesin**: mendeteksi getaran janggal
- **Alat apa pun** yang mencari kejadian yang jarang`,

  feynman: {
    inti: `Saat jatuh, tubuhmu sebentar **melayang**. Sensornya, yang biasanya merasakan 1 g, tiba-tiba merasakan hampir nol. Lalu benturan: 3 sampai 6 g. Lalu diam. Melayang, benturan, diam. Tiga bab, dan ceritanya jelas.

Tetapi melempar diri ke sofa juga melayang, membentur, dan diam. Menjatuhkan jamnya ke meja juga. Dalam sehari ada ratusan gerakan yang mirip. Orang tua jatuh mungkin **sekali setahun**. Jadi walaupun alatnya hanya salah satu kali per hari, dalam setahun ia salah 365 kali untuk satu yang benar.

Itulah kenapa alat yang hebat di laboratorium dibuang ke laci setelah seminggu. Yang harus diuji bukan hanya "apakah ia menangkap jatuh?", melainkan "**bisakah orang hidup dengannya?**"`,
    istilah: [
      { awam: 'sensor percepatan tiga arah', teknis: 'akselerometer' },
      { awam: 'panjang gabungan tiga sumbu', teknis: 'magnitudo' },
      { awam: 'dari yang berbunyi, berapa yang benar', teknis: 'nilai prediksi positif' },
      { awam: '0 gagal dari n percobaan masih mungkin gagal', teknis: 'aturan tiga' },
      { awam: 'diuji di tempat sebenarnya', teknis: 'validasi lapangan' }
    ],
    uji: [
      'Kenapa jatuh tiruan di atas matras tidak cukup untuk menguji alatnya?',
      'Kenapa alarm palsu per hari lebih jujur daripada "ketepatan 99%"?',
      'Dari 30 percobaan tidak ada yang gagal. Seberapa yakin kamu bahwa alatnya tidak pernah gagal?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merekam gerakan, membuat pendeteksi jatuh sederhana, dan menghitung berapa pengujian yang dibutuhkan.',
    alat: ['Ponsel dengan aplikasi perekam sensor', 'Matras tebal', 'Bantal', 'Python'],
    langkah: [
      { judul: 'Rekam kegiatan biasa dulu', isi: 'Duduk, berjalan, naik tangga, melempar diri ke kursi. Minimal sejam.' },
      { judul: 'Rekam jatuh tiruan', isi: 'Ponsel di dalam bantal yang dijatuhkan. **Jangan** menjatuhkan dirimu tanpa matras dan teman.' },
      { judul: 'Gambar magnitudonya', isi: 'Cari lembah, puncak, dan datar.' },
      { judul: 'Pasang tiga syarat berurutan', isi: 'Bukan satu ambang.' },
      { judul: 'Hitung alarm palsu per hari', isi: 'Dari rekaman kegiatan biasa.' }
    ],
    cek: [
      'Data biasa jauh lebih banyak daripada data jatuh',
      'Yang diuji bukan orang yang datanya dipakai merancang',
      'Orangnya bisa membatalkan alarm dalam 20 detik'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: tiga bab dalam satu cerita',

  konsep: `
**Magnitudo**: \`a = √(x² + y² + z²)\`, tidak bergantung arah alatnya. Diam = 1 g.

**Tiga tahap jatuh**

1. Melayang: a < 0,5 g selama 0,2–0,5 detik. Dari \`t = √(2h/g)\`: 1 meter = 0,45 detik
2. Benturan: a > 2,5–3 g dalam 1 detik sesudahnya
3. Diam dan berubah posisi: a ≈ 1 g dengan arah berbeda, selama beberapa detik

Satu ambang saja menangkap hampir semua jatuh, dan hampir semua yang bukan jatuh.

**Kejadian langka**

\`PPV = jatuh terdeteksi/(jatuh terdeteksi + alarm palsu)\`

Satu jatuh setahun, alarm palsu satu per minggu, sensitivitas 95%: PPV = 0,95/52,95 = **1,8%**. Pembahasan lengkap sensitivitas dan prevalensi ada di Informatika Medik.

**Berapa orang yang harus diuji?**

- Untuk menaksir sebuah peluang p dengan ketelitian ±e: \`n = 1,96²·p(1 − p)/e²\`
- **Aturan tiga**: 0 kegagalan dari n percobaan berarti peluang gagalnya masih mungkin sampai \`3/n\`

30 percobaan tanpa gagal: masih mungkin gagal 10%.

**Laboratorium dan rumah berbeda**

| Laboratorium | Rumah |
|---|---|
| Orang muda pura-pura jatuh | Orang tua, sering meluncur pelan di dinding |
| Alat terpasang benar | Dipakai longgar, terbalik, atau di laci |
| Diuji 2 jam | Dipakai berbulan-bulan, baterainya habis |

Penelitian yang membandingkan keduanya menemukan ketepatannya turun jauh pada jatuh sungguhan.

**Dipakai atau tidak?** Alat yang dilepas saat mandi tidak menolong di kamar mandi, tempat banyak orang jatuh. Tahan air, baterai seminggu, dan bentuk yang tidak memalukan adalah **syarat keselamatan**, bukan hiasan.

**Privasi**: data gerakan memperlihatkan kapan orang tidur, ke kamar mandi, dan sendirian. Olah di alatnya, kirim hanya kejadiannya, dan tanyakan orangnya, bukan hanya anaknya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def deteksi(a, fs=50, rendah=0.5, tinggi=2.8):
    """a: magnitudo dalam g. Mengembalikan daftar indeks benturan."""
    hasil, i, n = [], 0, len(a)
    while i < n:
        j = i
        while j < n and a[j] < rendah: j += 1
        if j - i >= 0.15 * fs:                                         # bab 1: melayang
            jendela = a[j:j + fs]
            if jendela and max(jendela) > tinggi:                      # bab 2: benturan
                k = j + jendela.index(max(jendela)); sesudah = a[k + fs:k + 3 * fs]
                if len(sesudah) == 2 * fs and max(sesudah) - min(sesudah) < 0.4: hasil.append(k)   # bab 3: diam
                i = k + fs; continue
        i = max(j, i + 1)
    return hasil`,
      penjelasan: `
Urutannya penting. Benturan tanpa melayang adalah tepuk tangan. Melayang tanpa benturan adalah lompat. Keduanya tanpa diam adalah lompat tali.

Contoh kode di bawah menambah satu pemeriksaan kecil. Tubuh yang diam tetap bergetar halus karena napas dan otot. Jam yang jatuh ke lantai benar-benar mati geraknya. Bedanya hanya beberapa perseratus g.

Syarat bab 3 punya harga: orang yang jatuh lalu **berusaha bangun** atau kejang tidak diam, sehingga terlewat. Karena itu alat sungguhan tidak mengandalkan sensor saja. Ada tombol darurat yang bisa ditekan, dan pengingat "Anda baik-baik saja?" yang berbunyi kalau tidak dijawab.

\`i = k + fs\` melompati detik sesudah benturan. Tanpa itu, satu jatuh yang memantul dilaporkan tiga kali.
`
    }
  ],

  kode: {
    python: String.raw`# Membuat gerakan tiruan, satu ambang atau tiga syarat, setahun di rumah, dan berapa pengujian yang cukup
import math, random
random.seed(61); FS = 50; g = random.gauss
diam = lambda s, d=.03: [abs(1 + g(0, d)) for _ in range(int(s * FS))]
def jatuh(lunak=False):
    t = random.uniform(.25, .42); p = random.uniform(3.2, 6) if not lunak else random.uniform(1.6, 3); f = random.uniform(.1, .4) if not lunak else random.uniform(.45, .8)
    return diam(2, .12) + [abs(f + g(0, .06)) for _ in range(int(t * FS))] + [p, p * .6, 1.8, .7, 1.3] + diam(3.5)
def jalan(): return [abs(1 + .35 * math.sin(k * .24) + g(0, .08)) for k in range(6 * FS)]
def sofa(): h = random.uniform(.25, .55); return diam(1) + [abs(h + g(0, .04)) for _ in range(int(random.uniform(.12, .28) * FS))] + [random.uniform(2, 3.3), 1.6, .8] + diam(3.5, .05 if random.random() < .5 else .2)
def lompat(): return diam(1) + [abs(.1 + g(0, .05)) for _ in range(int(.35 * FS))] + [random.uniform(3, 5), 1.7] + jalan()[:3 * FS]
def jam_jatuh(): return diam(1) + [abs(.05 + g(0, .03)) for _ in range(int(random.uniform(.12, .3) * FS))] + [random.uniform(4, 8), 2, 1.2] + diam(3.5, .004)
def tepuk(): return diam(1) + [3.4, .6, 2.9, 1.1] + diam(3, .1)
def tiga(a):
    i, n = 0, len(a)
    while i < n:
        j = i
        while j < n and a[j] < .5: j += 1
        if j - i >= .15 * FS and a[j:j + FS] and max(a[j:j + FS]) > 2.8:
            k = j + a[j:j + FS].index(max(a[j:j + FS])); s = a[k + FS:k + 3 * FS]
            if len(s) == 2 * FS and max(s) - min(s) < .4: return True, max(s) - min(s)
        i = max(j, i + 1)
    return False, 0
satu = lambda a: max(a) > 2.8; tiga_ = lambda a: tiga(a)[0]; hidup = lambda a: tiga(a)[0] and tiga(a)[1] > .05
C = {"satu ambang": satu, "tiga syarat": tiga_, "+ masih bergerak": hidup}
K = {"jatuh keras": jatuh, "jatuh perlahan": lambda: jatuh(True), "ke sofa": sofa, "melompat": lompat, "jam terjatuh": jam_jatuh, "tepuk tangan": tepuk, "berjalan": jalan}
D = {k: [f() for _ in range(400)] for k, f in K.items()}
print("1) Berapa persen yang dianggap jatuh?"); print(" " * 21 + "".join(f"{c:>17}" for c in C))
H = {c: {k: sum(map(f, d)) / 400 for k, d in D.items()} for c, f in C.items()}
for k in K: print(f"   {k:<18}" + "".join(f"{H[c][k]:>17.0%}" for c in C))

HARI = {"ke sofa": 3, "melompat": .5, "jam terjatuh": .3, "tepuk tangan": 4}
print("\n2) Setahun di rumah: satu jatuh keras, satu jatuh perlahan")
for c in C: p = sum(H[c][k] * n for k, n in HARI.items()); b = H[c]["jatuh keras"] + H[c]["jatuh perlahan"]; print(f"   {c:<17} alarm palsu {p:4.2f} per hari ({p * 365:4.0f} setahun), dari yang berbunyi benar {b / (b + p * 365):5.1%}")
p = sum(H["+ masih bergerak"][k] * n for k, n in HARI.items()) * 365; b = sum(H["+ masih bergerak"][k] for k in ("jatuh keras", "jatuh perlahan")); print(f"   + bertanya 20 detik dulu (95% salah dibatalkan orangnya): {p * .05:.0f} panggilan palsu setahun, benar {b / (b + p * .05):.0%}")

print("\n3) Aturan tiga: tidak pernah gagal dalam n percobaan"); print("   " + ", ".join(f"n = {n}: peluang gagal masih mungkin {1 - .05 ** (1 / n):.1%} (3/n = {3 / n:.1%})" for n in (10, 30, 300)))
print("\n4) Sensitivitas sebenarnya 90%, ditaksir dari jatuh tiruan")
for n in (10, 50, 140, 1000): s = sorted(sum(random.random() < .9 for _ in range(n)) / n for _ in range(4000)); print(f"   {n:>4} percobaan: hasilnya bisa {s[100]:.0%} sampai {s[3899]:.0%}")`
  },

  output: `1) Berapa persen yang dianggap jatuh?
                           satu ambang      tiga syarat + masih bergerak
   jatuh keras                    100%             100%             100%
   jatuh perlahan                  14%               0%               0%
   ke sofa                         41%              12%              12%
   melompat                       100%               0%               0%
   jam terjatuh                   100%              76%               0%
   tepuk tangan                   100%               0%               0%
   berjalan                         0%               0%               0%

2) Setahun di rumah: satu jatuh keras, satu jatuh perlahan
   satu ambang       alarm palsu 6.02 per hari (2198 setahun), dari yang berbunyi benar  0.1%
   tiga syarat       alarm palsu 0.57 per hari ( 209 setahun), dari yang berbunyi benar  0.5%
   + masih bergerak  alarm palsu 0.35 per hari ( 126 setahun), dari yang berbunyi benar  0.8%
   + bertanya 20 detik dulu (95% salah dibatalkan orangnya): 6 panggilan palsu setahun, benar 14%

3) Aturan tiga: tidak pernah gagal dalam n percobaan
   n = 10: peluang gagal masih mungkin 25.9% (3/n = 30.0%), n = 30: peluang gagal masih mungkin 9.5% (3/n = 10.0%), n = 300: peluang gagal masih mungkin 1.0% (3/n = 1.0%)

4) Sensitivitas sebenarnya 90%, ditaksir dari jatuh tiruan
     10 percobaan: hasilnya bisa 70% sampai 100%
     50 percobaan: hasilnya bisa 80% sampai 98%
    140 percobaan: hasilnya bisa 85% sampai 95%
   1000 percobaan: hasilnya bisa 88% sampai 92%`,

  proyek: [
    {
      nama: 'Diuji di tempat yang nyaman (aplikasi laundry, proyek MPI)',
      isi: `Aplikasi laundry kelompokku diuji di laptop sendiri: basis datanya SQLite, perambannya Chrome. Semuanya lulus. Pemakainya nanti memegang ponsel di dekat mesin cuci, dengan sinyal yang datang dan pergi, dan servernya memakai basis data lain.

Itu persis perbedaan jatuh di matras dan jatuh di kamar mandi. Hasil "lulus" tidak bohong. Ia hanya menjawab pertanyaan yang lebih mudah: "apakah aplikasinya bekerja **di tempat kami**?"

Aturan tiga juga berlaku di sini. Kalau 20 skenario dijalankan dan tidak ada yang gagal, kegagalan sekitar 15% masih mungkin untuk skenario sejenis, dan tidak ada yang bisa dikatakan tentang skenario yang tidak dicoba. Tambahannya murah: satu sore di outlet, dengan ponsel petugasnya sendiri, dan dua kali mode pesawat dinyalakan di tengah transaksi.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Melaporkan ketepatan 99% untuk kejadian langka.', kenapa: 'Alat yang tidak pernah berbunyi pun 99,9% tepat.', benar: 'Laporkan yang tertangkap dan alarm palsu **per hari**.' },
    { salah: 'Menguji dengan mahasiswa yang menjatuhkan diri.', kenapa: 'Orang tua jatuh dengan cara lain.', benar: 'Rekam kegiatan orang tua sungguhan, dan uji berbulan-bulan.' },
    { salah: 'Langsung menelepon ambulans saat sensor berbunyi.', kenapa: 'Tiga kali salah, alatnya dilepas.', benar: 'Tanya dulu, beri 20 detik untuk membatalkan.' },
    { salah: 'Mengirim semua data gerakan ke awan.', kenapa: 'Kapan orang itu ke kamar mandi ikut terkirim.', benar: 'Olah di alat, kirim kejadiannya saja.' }
  ],

  analogi: `Bayangkan **alarm mobil**.

Saat pertama kali dijual, orang menoleh. Sekarang, siapa yang masih melihat ke luar jendela saat alarm mobil berbunyi?

Alarmnya menangkap semua pencuri. Ia juga menangkap kucing, truk lewat, dan petir. Karena itu ia tidak menangkap siapa pun lagi.`,

  latihan: [
    'Alat dipakai 200 orang selama setahun. Setiap orang jatuh rata-rata 0,5 kali, dan alatnya menangkap 90%. Alarm palsunya 2 per orang per bulan. Berapa persen alarm yang benar?',
    'Berapa lama tubuh melayang kalau jatuh bebas dari ketinggian 0,8 meter (g = 9,8)?',
    'Kamu ingin membuktikan sensitivitasnya 90% dengan ketelitian ±5%. Berapa jatuh yang harus diuji?',
    'Tulis program yang mencari ambang terbaik dengan batas "maksimal satu alarm palsu per minggu", bukan dengan ketepatan tertinggi.',
    'Panti jompo dengan 40 penghuni ingin memasang alat pendeteksi jatuh. Rancang uji cobanya selama tiga bulan sebelum mereka membeli untuk semua orang.'
  ],
  kunci: [
    {
      petunjuk: 'Hitung keduanya untuk setahun penuh.',
      jawab: `Jatuh tertangkap: 200 × 0,5 × 0,9 = 90

Palsu: 200 × 24 = 4.800

90/4.890 = **1,8%**`
    },
    {
      petunjuk: 't = √(2h/g).',
      jawab: `√(1,6/9,8) = **0,40 detik**

Pada 50 cuplikan per detik, itu 20 cuplikan. Pada 10 cuplikan per detik, hanya 4.`
    },
    {
      petunjuk: 'Rumus ukuran sampel untuk sebuah peluang.',
      jawab: '1,96² × 0,9 × 0,1/0,05² = 138,3 → **139 jatuh**'
    },
    {
      petunjuk: 'Urutkan semua ambang, buang yang melanggar batas, ambil yang paling banyak menangkap.',
      bahasa: 'python',
      kode: `import random
random.seed(8)
jatuh = [random.gauss(3.9, .8) for _ in range(300)]                       # puncak benturan, g
biasa = [random.gauss(1.6, .55) for _ in range(30 * 40)]                   # 30 hari, 40 gerakan mirip per hari
HARI = 30
def nilai(b):
    tangkap = sum(v > b for v in jatuh) / len(jatuh); palsu = sum(v > b for v in biasa) / HARI
    return tangkap, palsu, (sum(v > b for v in jatuh) + sum(v <= b for v in biasa)) / (len(jatuh) + len(biasa))
A = [i / 20 for i in range(20, 101)]
tepat = max(A, key=lambda b: nilai(b)[2])
boleh = [b for b in A if nilai(b)[1] <= 1 / 7]
pilih = max(boleh, key=lambda b: nilai(b)[0])
for n, b in (("ketepatan tertinggi", tepat), ("maksimal satu palsu per minggu", pilih)):
    t, p, k = nilai(b); print(f"{n:<31} ambang {b:.2f} g: menangkap {t:.0%}, palsu {p * 7:4.1f} per minggu, ketepatan {k:.1%}")`,
      keluaran: `ketepatan tertinggi             ambang 2.80 g: menangkap 92%, palsu  3.5 per minggu, ketepatan 97.5%
maksimal satu palsu per minggu  ambang 3.15 g: menangkap 82%, palsu  0.9 per minggu, ketepatan 96.2%`,
      catatan: 'Ambang kedua lebih "bodoh" menurut ketepatan, tetapi lebih mungkin masih dipakai bulan depan. Harganya terlihat di kolom menangkap. Kalau harga itu terlalu mahal, jawabannya bukan menggeser ambang lagi, melainkan menambah **syarat lain**: melayang sebelumnya, diam sesudahnya.'
    },
    {
      petunjuk: 'Tiga bulan untuk 40 orang menghasilkan sedikit jatuh, jadi yang bisa dibuktikan terutama alarm palsu dan kebiasaan memakainya.',
      jawab: `**Sebelum mulai**: tanya setiap penghuni, dengan kata-kata biasa, dan keluarganya kalau perlu. Yang menolak tidak dipasangi dan tidak dirugikan. Tentukan siapa yang boleh melihat datanya.

**Bulan 1: diam-diam.** 15 orang. Alat merekam dan mencatat kapan ia **akan** berbunyi, tetapi tidak membunyikan apa pun. Perawat mencatat semua jatuh seperti biasa. Hasilnya: alarm palsu per hari, dan berapa jam alatnya benar-benar dipakai.

**Bulan 2: berbunyi, didampingi.** Orang yang sama. Perawat menulis setiap bunyi: benar, salah, atau tidak tahu. Waktu dari bunyi sampai ada yang datang.

**Bulan 3: bandingkan.** 15 orang lain tetap dengan cara lama. Berapa lama orang yang jatuh menunggu sampai ditemukan? Itu yang sebenarnya ingin diperbaiki.

**Yang diharapkan jujur**: penghuni panti jatuh rata-rata 1–2 kali setahun, jadi 15 orang selama 2 bulan menghasilkan sekitar 4 kejadian. Terlalu sedikit untuk menyatakan "menangkap 95%". Katakan itu di laporannya.

**Lanjut membeli kalau**: alarm palsu di bawah 1 per orang per minggu, dipakai lebih dari 80% waktu, dan perawatnya **sendiri** ingin meneruskan. Yang terakhir paling menentukan.

**Jangan lupa pilihan murahnya**: pegangan di kamar mandi, lampu malam, dan karpet yang direkatkan mencegah jatuh. Alat ini hanya menemukannya.`
    }
  ]
});
