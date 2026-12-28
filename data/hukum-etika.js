/* ============================================================
   hukum-etika.js — materi Hukum dan Etika (Semester 6)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (IF21601, 2 SKS, wajib semester 6 Kurikulum
   2021) BELUM diambil, jadi belum ada slide atau RPS dosen.
   Kerangkanya disusun dari pokok bahasan yang lazim di mata
   kuliah etika profesi dan hukum siber, dari rujukan berikut:

     - UU 11/2008 tentang ITE, diubah UU 19/2016 dan UU 1/2024;
       PP 71/2019 tentang Penyelenggaraan Sistem dan Transaksi
       Elektronik
     - UU 1/2023 tentang KUHP (berlaku 2 Januari 2026) dan
       UU 1/2026 tentang Penyesuaian Pidana
     - UU 27/2022 tentang Pelindungan Data Pribadi, termasuk
       Putusan MK 151/PUU-XXII/2024 soal Pasal 53
     - UU 28/2014 tentang Hak Cipta; UU 13/2016 tentang Paten
       yang terakhir diubah UU 65/2024; UU 20/2016 tentang Merek;
       UU 30/2000 tentang Rahasia Dagang
     - ACM Code of Ethics and Professional Conduct (2018) dan
       Software Engineering Code of Ethics (ACM/IEEE-CS)
     - SE Menkominfo 9/2023 tentang Etika Kecerdasan Artifisial;
       Regulation (EU) 2024/1689 (EU AI Act)
     - Teks lisensi resmi di opensource.org dan spdx.org

   Pasal dicek per Desember 2026. Angka ancaman pidana SENGAJA
   tidak dicantumkan karena ikut disesuaikan UU 1/2026; cek
   naskahnya sebelum mengutip. Isi halaman ini materi belajar,
   BUKAN nasihat hukum. Semua data di contoh kode adalah
   REKAAN, dan setiap program dijalankan sungguhan dengan
   Python murni; isi `output` disalin dari hasilnya.
   ============================================================ */

TOPICS.push({
  id: 'he-etika-profesi',
  judul: 'Etika & Kode Etik Profesi Informatika',
  kategori: 'hukum-etika',
  tag: ['etika profesi', 'kode etik ACM', 'dilema etika', 'utilitarianisme', 'deontologi', 'whistleblowing'],
  ringkas: 'Kode etik bukan daftar larangan untuk dihafal, melainkan alat untuk memutuskan ketika tenggat, atasan, dan pengguna menuntut hal yang berbeda.',

  fungsi: `**Memutuskan dengan alasan yang bisa dipertanggungjawabkan ketika pekerjaan teknis menyentuh kepentingan orang lain.**

Terpakai di:

- **Proyek dengan tenggat** — ketika ada cacat yang diketahui dan rilis tinggal beberapa hari
- **Pengujian keamanan** — memastikan setiap pemindaian punya izin dan batas yang jelas
- **Mengelola data pengguna** — memilih mengumpulkan secukupnya, bukan sebanyak mungkin
- **Tugas kuliah dan skripsi** — menyebut sumber, bantuan AI, dan kontribusi anggota kelompok dengan jujur

Hukum hanya mengatur batas bawah. Banyak keputusan sulit di informatika **legal tetapi tetap salah**, misalnya merilis fitur yang diam-diam melacak pengguna karena belum ada aturan yang melarangnya secara spesifik.`,

  feynman: {
    inti: `Etika profesi berangkat dari satu kenyataan: **kamu tahu lebih banyak daripada orang yang memakai hasil kerjamu.** Pengguna tidak bisa memeriksa apakah datanya aman, jadi mereka terpaksa percaya. Kode etik adalah janji untuk tidak menyalahgunakan kepercayaan itu.

Cara memakainya ada dua langkah. Pertama, **coret pilihan yang melanggar kewajiban**, misalnya berbohong atau mengakses tanpa izin. Kedua, **timbang untung-rugi pilihan yang tersisa**. Kalau urutannya dibalik, hitungan untung-rugi bisa dipakai untuk membenarkan apa saja.`,
    istilah: [
      { awam: 'janji tidak menyalahgunakan kepercayaan', teknis: 'kode etik profesi' },
      { awam: 'menghitung siapa untung dan siapa rugi', teknis: 'utilitarianisme / etika konsekuensi' },
      { awam: 'aturan yang tidak boleh dilanggar apa pun hasilnya', teknis: 'deontologi / etika kewajiban' },
      { awam: 'izin dari pemilik rumah, bukan dari guru', teknis: 'otorisasi pemilik sistem' },
      { awam: 'melapor ke luar setelah jalur dalam buntu', teknis: 'whistleblowing' }
    ],
    uji: [
      'Kenapa kewajiban diperiksa sebelum menghitung untung-rugi?',
      'Apa beda izin dari dosen dan izin dari pemilik sistem?',
      'Sebutkan satu hal yang legal tetapi tidak etis di dunia aplikasi.'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membedah satu dilema etika dari tugas atau magangmu menjadi pihak, pilihan, kewajiban, dan dampak, lalu menulis keputusan beserta alasannya.',
    alat: ['Teks ACM Code of Ethics 2018 (acm.org/code-of-ethics)', 'Lembar kerja atau kertas', 'Python 3 (opsional, untuk contoh kode)'],
    langkah: [
      { judul: 'Tulis faktanya tanpa penilaian',
        isi: `Apa yang terjadi, siapa yang tahu, dan apa yang belum diketahui. Pisahkan **fakta** dari **dugaan**.

"Ada celah yang membuat lokasi pegawai terbaca pengguna lain" adalah fakta. "Tidak akan ada yang menemukannya" adalah dugaan.` },
      { judul: 'Daftar semua pihak yang terdampak',
        isi: `Bukan hanya klien dan tim. Pengguna akhir, orang yang datanya diproses, dan publik sering terlupa, padahal merekalah yang menanggung risiko terbesar.` },
      { judul: 'Susun minimal tiga pilihan',
        isi: `Dilema jarang hanya "lakukan atau jangan". Hampir selalu ada jalan tengah, misalnya rilis dengan fitur berisiko dimatikan.

Kalau kamu hanya menemukan dua pilihan, berarti kamu belum cukup lama memikirkannya.` },
      { judul: 'Periksa setiap pilihan dengan kode etik',
        isi: `Cocokkan dengan prinsip ACM yang relevan, misalnya **1.2** hindari bahaya, **1.3** jujur dan dapat dipercaya, **1.6** hormati privasi, dan **2.8** akses sumber daya hanya bila berwenang.

Pilihan yang melanggar kewajiban dicoret lebih dulu.` },
      { judul: 'Timbang dampak pilihan yang tersisa',
        isi: `Untuk pilihan yang lolos, perkirakan untung-rugi bagi tiap pihak. Ubah bobotnya sedikit dan lihat apakah keputusanmu ikut berubah. Kalau berubah, tulis asumsi mana yang menentukan.` },
      { judul: 'Tulis keputusan dan siapa yang perlu tahu',
        isi: `Satu paragraf: apa yang kamu pilih, kewajiban apa yang dijaga, risiko apa yang diterima, dan kepada siapa kamu menyampaikannya.

Keputusan etis yang disimpan sendiri sering berubah menjadi masalah ketika atasan tidak pernah diberi tahu.` }
    ],
    cek: [
      'Fakta dan dugaan ditulis terpisah',
      'Pengguna akhir dan pemilik data masuk daftar pihak terdampak',
      'Ada minimal tiga pilihan, termasuk jalan tengah',
      'Setiap pilihan yang dicoret menyebut prinsip kode etik yang dilanggarnya',
      'Keputusan akhir menyebut asumsi yang paling menentukan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dua kacamata yang saling melengkapi',

  konsep: `
**Etika** adalah cara menentukan tindakan yang benar ketika kepentingan beberapa pihak bertabrakan. **Etika profesi** menerapkannya pada pekerjaan, karena seorang profesional memegang keahlian yang tidak dimiliki orang yang terdampak oleh hasil kerjanya.

Pengguna aplikasi presensi tidak bisa memeriksa apakah lokasinya aman. Mereka **percaya** pada pembuatnya. Kepercayaan itulah yang membuat kewajiban seorang pengembang lebih besar daripada sekadar "mengikuti perintah klien".

**Tiga kacamata klasik**

| Kacamata | Pertanyaan utamanya | Kelemahannya |
|---|---|---|
| Utilitarian (konsekuensi) | pilihan mana yang memberi manfaat terbesar bagi paling banyak orang? | bisa membenarkan merugikan kelompok kecil demi mayoritas |
| Deontologi (kewajiban) | aturan atau kewajiban apa yang tidak boleh dilanggar apa pun hasilnya? | kaku ketika dua kewajiban bertabrakan |
| Etika keutamaan | apa yang akan dilakukan seorang profesional yang jujur dan cakap? | sulit dipakai untuk menghitung |

Dalam praktik, ketiganya dipakai bersama. Kewajiban menyaring pilihan yang tidak boleh diambil, konsekuensi menimbang yang tersisa, dan keutamaan menjadi pemeriksa akhir: *"apakah aku nyaman kalau keputusan ini dibaca orang lain?"*

**Kode etik ACM 2018**

Kode etik Association for Computing Machinery terdiri atas empat bagian:

1. **Prinsip etika umum** — antara lain 1.1 berkontribusi bagi masyarakat, 1.2 hindari bahaya, 1.3 jujur, 1.4 adil dan tidak diskriminatif, 1.5 hormati karya orang lain, 1.6 hormati privasi, 1.7 jaga kerahasiaan
2. **Tanggung jawab profesional** — antara lain 2.1 kualitas kerja, 2.5 evaluasi risiko sistem secara menyeluruh, 2.8 akses sumber daya hanya bila berwenang, 2.9 rancang sistem yang aman dan mudah dipakai
3. **Prinsip kepemimpinan profesional** — kepentingan publik menjadi perhatian utama
4. **Kepatuhan terhadap kode**

Ada juga **Software Engineering Code of Ethics** dari ACM dan IEEE-CS dengan delapan prinsip: publik, klien dan pemberi kerja, produk, penilaian, manajemen, profesi, kolega, dan diri sendiri. Urutannya disengaja: **publik ditaruh pertama.**

**Izin adalah garis paling tegas**

Prinsip 2.8 ACM menyebut sumber daya komputasi hanya boleh diakses bila berwenang. Di Indonesia, garis ini juga garis hukum: akses tanpa hak ke sistem orang lain dipidana menurut KUHP baru (lihat topik UU ITE & KUHP).

Untuk tugas keamanan, bedakan dua hal:

- **Izin penugasan** — dari dosen, cukup untuk kegiatan pasif yang hanya membaca sumber publik
- **Izin pemilik sistem** — tertulis, dengan batas sasaran dan waktu, wajib sebelum ada interaksi aktif seperti pemindaian port atau percobaan login

**Ketika atasan meminta hal yang salah**

Urutan yang lazim dianjurkan: sampaikan keberatan secara tertulis kepada atasan langsung, naikkan ke jenjang berikutnya bila tidak ditanggapi, dan baru mempertimbangkan pihak luar (*whistleblowing*) bila bahayanya serius dan jalur internal sudah buntu. Simpan catatan setiap langkah.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# KENAPA KEWAJIBAN DIPERIKSA SEBELUM MENGHITUNG
#
# Kalau hanya menjumlah dampak:
#   pilihan A (rilis diam-diam) bisa menang, asal
#   "kepentingan instansi" diberi bobot cukup besar.
#
# Kalau kewajiban dicoret lebih dulu:
#   A gugur karena melanggar 1.2, 1.3, dan 1.6,
#   berapa pun bobot yang dipakai.
#
# Urutannya:
#   1. saring  -> buang pilihan yang melanggar kewajiban
#   2. timbang -> bandingkan dampak pilihan yang tersisa
#   3. uji     -> ubah bobot; kalau hasil ikut berubah,
#                 tulis asumsi itu di keputusanmu
`,
      penjelasan: `
Menjumlah dampak terasa objektif karena hasilnya angka. Padahal **angkanya ditentukan bobot**, dan bobot ditentukan orang yang menghitung.

Di contoh kode, pilihan "rilis dan diam" kalah selama kepentingan instansi diberi bobot 500. Begitu bobotnya dinaikkan menjadi 2000, pilihan itu menang. Tidak ada fakta yang berubah, hanya cara menimbangnya.

Karena itu kewajiban diperiksa **sebelum** menghitung. Membohongi 400 pegawai soal keamanan lokasi mereka tidak menjadi benar hanya karena klien sangat puas.

Uji kepekaan di langkah keempat juga penting. Ia tidak memberi jawaban, tetapi menunjukkan **asumsi mana yang paling menentukan**, sehingga diskusi dengan tim bisa langsung membahas asumsi itu.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Menganalisis dilema etika dengan dua kacamata
# (kasus REKAAN untuk latihan)
# ============================================
# Kasus: aplikasi presensi harus rilis Senin.
# Ditemukan celah: lokasi pegawai bisa dibaca
# pengguna lain. Perbaikan butuh dua minggu.

PIHAK = {            # pihak: jumlah orang
    "pegawai":  400,
    "instansi":   1,
    "tim":        5,
}

PILIHAN = {
    "A rilis, diam saja": {
        "dampak": {"pegawai": -3, "instansi": +5, "tim": +4},
        "langgar": ["1.2 hindari bahaya",
                    "1.3 jujur",
                    "1.6 hormati privasi"],
    },
    "B rilis, fitur lokasi dimatikan & diumumkan": {
        "dampak": {"pegawai": +1, "instansi": +2, "tim": +1},
        "langgar": [],
    },
    "C tunda rilis dua minggu": {
        "dampak": {"pegawai": 0, "instansi": -4, "tim": -2},
        "langgar": [],
    },
}

BOBOT_INSTANSI = 500   # instansi dianggap "mewakili" 500 orang


def utilitas(d):
    total = 0
    for pihak, nilai in d.items():
        orang = PIHAK[pihak]
        if pihak == "instansi":
            orang = BOBOT_INSTANSI
        total += nilai * orang
    return total


print("--- 1. kacamata utilitarian (jumlah dampak) ---")
skor = {}
for nama, p in PILIHAN.items():
    skor[nama] = utilitas(p["dampak"])
    print(f"{nama:<45}{skor[nama]:>7}")
terbaik = max(skor, key=skor.get)
print("pilihan utilitarian:", terbaik)
print()

print("--- 2. kacamata kewajiban (kode etik ACM) ---")
for nama, p in PILIHAN.items():
    status = "LANGGAR " + ", ".join(p["langgar"]) if p["langgar"] else "lolos"
    print(f"{nama:<45}{status}")
print()

print("--- 3. gabungan: saring kewajiban, lalu timbang ---")
lolos = {n: s for n, s in skor.items() if not PILIHAN[n]["langgar"]}
for n, s in lolos.items():
    print(f"{n:<45}{s:>7}")
print("keputusan:", max(lolos, key=lolos.get))
print()

print("--- 4. uji kepekaan: bobot instansi diubah ---")
for b in (100, 500, 2000):
    BOBOT_INSTANSI = b
    s = {n: utilitas(p["dampak"]) for n, p in PILIHAN.items()}
    print(f"bobot {b:>5}: utilitarian memilih {max(s, key=s.get)[:1]}")`
  },

  output: `--- 1. kacamata utilitarian (jumlah dampak) ---
A rilis, diam saja                              1320
B rilis, fitur lokasi dimatikan & diumumkan     1405
C tunda rilis dua minggu                       -2010
pilihan utilitarian: B rilis, fitur lokasi dimatikan & diumumkan

--- 2. kacamata kewajiban (kode etik ACM) ---
A rilis, diam saja                           LANGGAR 1.2 hindari bahaya, 1.3 jujur, 1.6 hormati privasi
B rilis, fitur lokasi dimatikan & diumumkan  lolos
C tunda rilis dua minggu                     lolos

--- 3. gabungan: saring kewajiban, lalu timbang ---
B rilis, fitur lokasi dimatikan & diumumkan     1405
C tunda rilis dua minggu                       -2010
keputusan: B rilis, fitur lokasi dimatikan & diumumkan

--- 4. uji kepekaan: bobot instansi diubah ---
bobot   100: utilitarian memilih B
bobot   500: utilitarian memilih B
bobot  2000: utilitarian memilih A`,

  proyek: [
    {
      nama: 'Laporan footprinting OSINT (SpiderFoot)',
      isi: `Laporan footprinting kami terhadap domain sebuah fakultas di kampus sendiri sudah memuat **Lampiran B: Catatan Metode dan Etika**. Isinya menyebut bahwa kegiatannya pasif dan hanya membaca sumber publik pihak ketiga, tanpa login atau eksploitasi. Lampiran itu juga menyebut bahwa tujuannya defensif, data pribadi tidak dihimpun lebih jauh dari yang perlu, dan penyusunannya dibantu AI atas izin penugasan. Itu sudah contoh praktik yang baik, terutama pengakuan bantuan AI-nya.

Ada tiga hal yang bisa diperketat:

- **Mode pasif dipilih belakangan.** Bagian 3.1 menyebut modul "diaktifkan secara luas agar cakupan temuan maksimal", lalu sifat pasifnya dibuktikan dari log setelah pemindaian selesai. Urutan yang lebih aman adalah memilih mode pasif sebelum menekan tombol mulai, supaya tidak ada modul aktif yang sempat berjalan.
- **Laporannya memuat alamat IP internal dan nama host server lama** milik organisasi sungguhan. Isi seperti itu sebaiknya hanya beredar ke dosen, bukan diunggah ke repositori publik atau media sosial.
- **Temuan "server surel lama masih punya catatan MX"** paling berguna kalau sampai ke pengelola TI kampus. Menyampaikannya lewat jalur resmi adalah bentuk *responsible disclosure* skala kecil.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap sesuatu boleh dilakukan karena belum ada pasal yang melarangnya.',
      kenapa: 'Hukum selalu tertinggal dari teknologi. Kode etik profesi justru dibuat untuk wilayah yang belum diatur, dan kerugian bagi pengguna tetap nyata walaupun tidak ada sanksinya.',
      benar: 'Tanyakan dua hal terpisah: apakah ini legal, dan apakah ini benar menurut kode etik. Keduanya harus terjawab "ya".'
    },
    {
      salah: 'Hanya memikirkan klien dan tim saat menimbang keputusan.',
      kenapa: 'Pengguna akhir dan orang yang datanya diproses biasanya tidak ikut rapat, padahal mereka yang paling terdampak oleh celah keamanan atau pelacakan diam-diam.',
      benar: 'Mulai setiap analisis dengan daftar pihak terdampak, dan pastikan pemilik data selalu ada di daftar itu.'
    },
    {
      salah: 'Menyamakan izin dosen dengan izin pemilik sistem.',
      kenapa: 'Dosen berwenang memberi tugas, bukan mengizinkan pemindaian aktif terhadap server milik unit lain. Tanpa izin pemiliknya, interaksi aktif bisa termasuk akses tanpa hak.',
      benar: 'Untuk kegiatan pasif dari sumber publik, izin penugasan cukup. Untuk pemindaian port, percobaan login, atau eksploitasi, minta izin tertulis pemilik sistem beserta batas sasarannya.'
    },
    {
      salah: 'Memakai hitungan untung-rugi sebagai satu-satunya alasan keputusan.',
      kenapa: 'Hasil hitungan bergantung pada bobot yang dipilih. Bobot yang sedikit berbeda bisa membalik keputusan dan membenarkan merugikan kelompok kecil.',
      benar: 'Saring pilihan dengan kewajiban lebih dulu, baru timbang dampaknya, lalu uji apakah keputusan bertahan bila bobot diubah.'
    },
    {
      salah: 'Diam saja setelah menemukan masalah karena takut dianggap menghambat.',
      kenapa: 'Masalah yang diketahui tetapi tidak dilaporkan menjadi tanggung jawab orang yang mengetahuinya. Prinsip 1.3 ACM meminta kejujuran soal keterbatasan dan risiko sistem.',
      benar: 'Laporkan secara tertulis kepada atasan langsung beserta usulan jalan tengah, misalnya mematikan fitur berisiko sampai diperbaiki.'
    }
  ],

  analogi: `Bayangkan kamu seorang **montir** yang menemukan rem mobil pelanggan hampir habis, padahal pelanggan hanya minta ganti oli dan sedang buru-buru.

Ada beberapa pilihan:

- **Diam dan ganti oli saja.** Pelanggan senang karena cepat. Tetapi kalau remnya blong di jalan, kamu tahu dan memilih tidak bilang.
- **Tahan mobilnya sampai rem diganti.** Aman, tetapi itu bukan keputusanmu; mobilnya milik pelanggan.
- **Ganti oli, lalu beri tahu dengan jelas dan tertulis** bahwa remnya berbahaya, berapa lama perbaikannya, dan apa risikonya kalau ditunda.

Pilihan ketiga adalah inti etika profesi. Kamu tidak memaksakan kehendak, tetapi juga **tidak menyembunyikan bahaya yang hanya kamu yang bisa melihatnya**.

Pelanggan tidak bisa memeriksa rem sendiri, sama seperti pengguna tidak bisa memeriksa keamanan aplikasimu. Keahlianmu membuatmu tahu lebih banyak, dan karena itu kewajibanmu juga lebih besar.`,

  latihan: [
    'Sebutkan tiga kacamata etika klasik dan kelemahan masing-masing.',
    'Jelaskan kenapa Software Engineering Code of Ethics menaruh "publik" sebagai prinsip pertama, di atas klien dan pemberi kerja.',
    'Pada contoh kode, kenapa pilihan A bisa menang di kacamata utilitarian tetapi tetap gugur di keputusan akhir?',
    'Bedakan izin penugasan dan izin pemilik sistem. Kegiatan apa saja yang membutuhkan izin pemilik sistem?',
    'Ambil satu tugas kelompokmu. Tulis analisis dilema singkat tentang pembagian kontribusi yang tidak seimbang memakai enam langkah di bagian praktik.',
    'Ubah bobot instansi di contoh kode menjadi 1000, lalu cari bobot terkecil yang membuat pilihan A menang di kacamata utilitarian.'
  ],
  kunci: [
    {
      petunjuk: 'Hitung akibatnya, periksa kewajibannya, lalu bayangkan orang yang kamu hormati melakukannya.',
      jawab: `| Kacamata | Pertanyaannya | Kelemahannya |
|---|---|---|
| Utilitarian | pilihan mana yang memberi manfaat terbesar bagi paling banyak orang? | bisa membenarkan kerugian kelompok kecil demi yang banyak |
| Deontologi | kewajiban apa yang tidak boleh dilanggar, apa pun hasilnya? | kaku ketika dua kewajiban bertabrakan |
| Etika keutamaan | apa yang akan dilakukan profesional yang jujur dan cakap? | sulit dihitung, dan orang bisa membayangkan sosok yang berbeda |

**Contoh tabrakan dua kewajiban:** kamu wajib menjaga rahasia klien, dan wajib jujur kepada pengguna. Saat klien menyembunyikan kebocoran data, keduanya tidak bisa dipenuhi bersamaan. Deontologi saja tidak memberi tahu mana yang didahulukan.

Karena itu ketiganya dipakai berurutan: kewajiban untuk menyaring, akibat untuk menimbang sisanya, dan keutamaan sebagai pemeriksa akhir.`
    },
    {
      petunjuk: 'Siapa yang bisa berhenti memakai jasamu kalau tidak puas, dan siapa yang bahkan tidak tahu kamu ada?',
      jawab: `**Klien dan pemberi kerja punya kontrak.** Mereka bisa bertanya, menawar, menolak, dan menggugat.

**Publik tidak punya semua itu.** Orang yang datanya bocor tidak pernah duduk di rapatmu, tidak tahu siapa yang menulis kodenya, dan tidak bisa memeriksa apakah kodenya aman. Satu-satunya yang mewakili mereka di ruangan itu adalah pengembangnya.

Kalau urutannya dibalik, "klien yang meminta" menjadi alasan yang sah untuk apa saja.

**Bukan berarti klien diabaikan.** Pada hampir semua pekerjaan, kepentingan klien dan publik searah. Urutan itu baru berguna saat keduanya bertabrakan, dan justru di situ orang membutuhkan pegangan.`
    },
    {
      petunjuk: 'Lihat dari mana angka 1.320 berasal. Lalu, di langkah mana A dicoret?',
      jawab: `**Kenapa A bisa menang di kacamata utilitarian:** angkanya hanya penjumlahan. Kerugian 400 pegawai (−3 masing-masing) bisa **ditutup** oleh keuntungan instansi, asal bobot instansinya cukup besar. Pada bobot 2.000, A menang.

**Kenapa tetap gugur:** langkah ketiga menyaring kewajiban **lebih dulu**. A melanggar 1.2, 1.3, dan 1.6, sehingga tidak ikut ditimbang, berapa pun angkanya.

**Pelajaran yang lebih penting dari programnya:** bobot 500 itu ditentukan oleh orang yang menulis kodenya. Mengubah satu angka sudah cukup untuk mengubah kesimpulannya. Hitungan etika terlihat objektif, padahal yang menentukan hasilnya sering kali anggapan yang tidak ditulis.`
    },
    {
      petunjuk: 'Dosen bisa memberimu izin mengerjakan tugas. Bisakah dosen memberi izin memindai server milik orang lain?',
      jawab: `| | Izin penugasan | Izin pemilik sistem |
|---|---|---|
| **Dari siapa** | dosen atau atasan | yang memiliki atau mengelola sistemnya |
| **Cukup untuk** | membaca sumber publik | menyentuh sistemnya |
| **Bentuk** | soal tugasnya | tertulis, dengan batas sasaran dan waktu |

**Yang butuh izin pemilik sistem:**

- memindai port atau mencari celah
- mencoba masuk, walaupun hanya dengan kata sandi bawaan
- mengirim masukan uji seperti tanda kutip ke formulir
- uji beban
- memasang alat pemantau di jaringannya

**Batas sasarannya harus jelas.** Izin untuk \`uji.contoh.id\` tidak mencakup server lain di jaringan yang sama. Kalau layanannya disewa dari pihak ketiga, pihak itu juga perlu ditanya.

**Cara termudah untuk belajar tanpa urusan izin:** pakai mesin virtual milikmu sendiri.`
    },
    {
      petunjuk: 'Pisahkan dulu yang kamu ketahui dari yang kamu duga tentang anggota yang diam.',
      jawab: `**Contoh** (kasus rekaan, empat anggota, satu tidak mengerjakan bagiannya):

1. **Fakta:** tiga dari empat bagian selesai. Mahasiswa 4 tidak membalas pesan selama enam hari. **Dugaan:** "ia malas". Penyebabnya belum diketahui
2. **Pihak:** tiga anggota lain, Mahasiswa 4, dosen yang menilai, dan kelompok lain yang dinilai dengan ukuran yang sama
3. **Pilihan:** (A) kerjakan bagiannya dan diam, (B) coret namanya tanpa bicara, (C) hubungi langsung, beri tenggat dan bagian yang lebih kecil, lalu tulis pembagian kerja yang sebenarnya di laporan
4. **Kewajiban:** A melanggar kejujuran, karena laporannya mengatakan semua ikut mengerjakan. B melanggar keadilan, karena ia belum didengar
5. **Dampak:** C memakan satu hari. A membuat nilainya tidak mencerminkan siapa pun
6. **Keputusan:** C. Kalau tetap tidak ada kabar, sampaikan kepada dosennya **sebelum** pengumpulan, dan beri tahu Mahasiswa 4 bahwa kamu akan melakukannya

**Langkah pertama yang paling banyak mengubah hasilnya.** Orang yang tidak membalas enam hari bisa saja sedang sakit.`
    },
    {
      petunjuk: 'Tulis nilai A dan B sebagai fungsi dari bobot w. Kapan A melewati B?',
      bahasa: 'python',
      kode: `PIHAK = {"pegawai": 400, "tim": 5}
A = {"pegawai": -3, "instansi": 5, "tim": 4}
B = {"pegawai": 1, "instansi": 2, "tim": 1}
def nilai(d, w): return d["instansi"] * w + sum(d[p] * n for p, n in PIHAK.items())
print("bobot 1000: A =", nilai(A, 1000), " B =", nilai(B, 1000))
w = next(w for w in range(5000) if nilai(A, w) > nilai(B, w))
for x in (w - 1, w): print(f"bobot {x}: A = {nilai(A, x)}, B = {nilai(B, x)}")
print("bobot bulat terkecil yang membuat A menang:", w)`,
      keluaran: `bobot 1000: A = 3820  B = 2405
bobot 528: A = 1460, B = 1461
bobot 529: A = 1465, B = 1463
bobot bulat terkecil yang membuat A menang: 529`,
      catatan: `Pada bobot 1.000, A **sudah menang**. Batasnya **529**.

**Dengan aljabar:** A = 5w − 1.180 dan B = 2w + 405. A > B kalau 3w > 1.585, jadi w > 528,3.

**Yang mengkhawatirkan:** bobot di contohnya 500. Hanya 29 lagi, dan kesimpulannya berbalik. Hitungan yang serapuh itu tidak boleh menjadi satu-satunya dasar keputusan, dan karena itulah saringan kewajiban diletakkan di depan.`
    }
  ]
});

TOPICS.push({
  id: 'he-uu-ite',
  judul: 'UU ITE, KUHP Baru & Bukti Elektronik',
  kategori: 'hukum-etika',
  tag: ['UU ITE', 'KUHP baru', 'akses ilegal', 'bukti elektronik', 'tanda tangan elektronik', 'PSE'],
  ringkas: 'Dokumen elektronik sah sebagai bukti kalau keutuhannya bisa dijamin, dan sejak 2026 kejahatan siber utamanya dijerat KUHP baru, bukan lagi UU ITE.',

  fungsi: `**Mengetahui kapan pekerjaan teknismu punya akibat hukum, baik sebagai pembuat sistem maupun sebagai penguji keamanan.**

Terpakai di:

- **Membuat sistem dokumen elektronik** — surat, sertifikat, atau kontrak yang harus bisa dipakai sebagai bukti
- **Pengujian keamanan** — membedakan uji di lab sendiri dari akses tanpa hak ke sistem orang lain
- **Mengelola layanan daring** — kewajiban penyelenggara sistem elektronik (PSE) untuk menjaga sistemnya andal dan aman
- **Menanggapi insiden** — menjaga log dan berkas agar tetap bernilai sebagai bukti

Peta aturannya berubah pada **2 Januari 2026**, ketika KUHP baru mulai berlaku dan mengambil alih sebagian pasal pidana UU ITE. Banyak artikel dan slide lama belum mengikuti perubahan ini.`,

  feynman: {
    inti: `UU ITE pada dasarnya menyatakan bahwa **berkas digital bisa menjadi bukti yang sah**, sama seperti kertas, asalkan bisa ditunjukkan bahwa isinya tidak berubah dan jelas siapa yang bertanggung jawab atasnya.

Untuk membuktikan "tidak berubah", kita memakai **sidik jari digital** (hash). Tetapi sidik jari saja tidak cukup, karena pemalsu bisa membuat sidik jari baru untuk berkas palsunya. Yang membuktikan **siapa pembuatnya** adalah tanda tangan elektronik yang hanya bisa dibuat oleh pemilik kuncinya.`,
    istilah: [
      { awam: 'berkas digital yang sah sebagai bukti', teknis: 'Informasi/Dokumen Elektronik (Pasal 5 UU ITE)' },
      { awam: 'sidik jari berkas', teknis: 'hash kriptografis (SHA-256)' },
      { awam: 'isinya tidak berubah', teknis: 'keutuhan / integritas' },
      { awam: 'jelas siapa pembuatnya', teknis: 'autentikasi / tanda tangan elektronik' },
      { awam: 'masuk rumah orang tanpa izin, versi digital', teknis: 'akses tanpa hak (Pasal 332 KUHP baru)' }
    ],
    uji: [
      'Kenapa hash saja tidak cukup untuk membuktikan dokumen itu asli?',
      'Sejak kapan akses ilegal dijerat KUHP baru, dan apa yang terjadi pada Pasal 30 UU ITE?',
      'Kenapa menyerang DVWA di VM sendiri berbeda secara hukum dengan menyerang server kampus?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun catatan barang bukti digital sederhana (hash, waktu, dan rantai penguasaan) dan memeriksa apakah sebuah rencana uji keamanan punya dasar izin yang jelas.',
    alat: ['Python 3 atau perintah sha256sum / Get-FileHash', 'Lembar kerja untuk catatan rantai penguasaan', 'Naskah UU ITE dan KUHP dari peraturan.bpk.go.id'],
    langkah: [
      { judul: 'Hitung hash berkas sebelum disentuh',
        isi: `Ambil satu berkas log atau dokumen, lalu hitung SHA-256-nya. Di PowerShell: \`Get-FileHash berkas.log -Algorithm SHA256\`. Di Linux: \`sha256sum berkas.log\`.

Catat hasilnya beserta waktu dan nama orang yang menghitung.` },
      { judul: 'Bekerja pada salinan',
        isi: `Salin berkasnya, lalu hitung ulang hash salinan. Keduanya harus identik. Semua analisis dilakukan pada salinan; berkas asli disimpan dan tidak dibuka lagi.` },
      { judul: 'Buat catatan rantai penguasaan',
        isi: `Satu baris setiap kali berkas berpindah tangan: kapan, dari siapa, ke siapa, untuk apa, dan hash saat itu.

Catatan ini menjawab pertanyaan "bagaimana kami tahu berkas ini tidak diubah di tengah jalan?"` },
      { judul: 'Coba ubah satu karakter',
        isi: `Di salinan lain, ubah satu huruf lalu hitung hash-nya. Bandingkan dengan hash asli. Hampir seluruh digitnya akan berbeda, dan itulah yang membuat perubahan sekecil apa pun bisa ketahuan.` },
      { judul: 'Periksa dasar izin rencana uji keamanan',
        isi: `Untuk setiap sasaran di rencana uji, isi tiga kolom: **pemilik sistem**, **bukti izin tertulis**, dan **batas kegiatan** (pasif atau aktif, rentang waktu).

Sasaran yang kolom izinnya kosong hanya boleh diuji secara pasif dari sumber publik.` }
    ],
    cek: [
      'Hash berkas asli dicatat sebelum analisis dimulai',
      'Hash salinan identik dengan hash asli',
      'Catatan rantai penguasaan punya satu baris untuk setiap perpindahan',
      'Setiap sasaran uji aktif punya izin tertulis dari pemiliknya'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — keutuhan dan keaslian adalah dua hal berbeda',

  konsep: `
**Peta aturan setelah 2 Januari 2026**

| Aturan | Isi yang paling sering kamu temui |
|---|---|
| UU 11/2008 tentang ITE, diubah UU 19/2016 dan UU 1/2024 | dokumen elektronik sebagai bukti, tanda tangan elektronik, kewajiban penyelenggara sistem elektronik, konten |
| PP 71/2019 | rincian penyelenggaraan sistem dan transaksi elektronik, termasuk jenis tanda tangan elektronik |
| UU 1/2023 tentang KUHP, berlaku 2 Januari 2026 | tindak pidana siber yang dipindahkan dari UU ITE, misalnya akses tanpa hak |
| UU 1/2026 tentang Penyesuaian Pidana | menyesuaikan ancaman pidana di undang-undang lain, termasuk UU ITE, dengan sistem KUHP baru |

**Dokumen elektronik sebagai bukti**

Pasal 5 UU ITE menyatakan informasi elektronik, dokumen elektronik, dan hasil cetaknya adalah **alat bukti hukum yang sah**. Pasal 6 memberi syaratnya: dokumen itu dianggap sah sepanjang **dapat diakses, ditampilkan, dijamin keutuhannya, dan dapat dipertanggungjawabkan**.

Kata yang paling teknis di situ adalah **keutuhan**. Di sinilah hash berperan. Kalau hash berkas saat disita sama dengan hash saat dibawa ke persidangan, isinya terbukti tidak berubah.

**Keutuhan belum berarti keaslian**

Hash bisa dihitung oleh siapa saja. Pemalsu yang mengubah isi dokumen bisa menghitung hash baru lalu menempelkannya, dan pemeriksaan "hash cocok dengan isi" tetap lolos.

Untuk membuktikan **siapa** yang membuat dokumen, dibutuhkan sesuatu yang hanya bisa dibuat oleh pemiliknya:

- **HMAC** memakai kunci rahasia bersama. Ini cukup untuk sistem internal, tetapi pemeriksa yang memegang kunci juga bisa membuat tanda.
- **Tanda tangan digital** memakai pasangan kunci privat dan publik. Hanya pemilik kunci privat yang bisa menandatangani, dan siapa pun bisa memeriksanya dengan kunci publik.

Pasal 11 UU ITE memberi tanda tangan elektronik kekuatan hukum yang sah selama memenuhi syarat, antara lain data pembuatannya hanya terkait dengan penanda tangan dan setiap perubahan setelah penandatanganan dapat diketahui. PP 71/2019 membedakan **tanda tangan elektronik tersertifikasi** (dibuat dengan jasa Penyelenggara Sertifikasi Elektronik Indonesia) dan yang tidak tersertifikasi. Yang tersertifikasi lebih mudah dibuktikan.

**Kewajiban penyelenggara sistem elektronik**

Pasal 15 UU ITE mewajibkan setiap penyelenggara sistem elektronik (PSE) menyelenggarakan sistemnya **secara andal dan aman** serta bertanggung jawab atas beroperasinya sistem itu. Aplikasi buatanmu yang dipakai publik menjadikan pemiliknya PSE, sehingga kualitas keamanan bukan lagi sekadar urusan teknis.

**Akses tanpa hak: dari UU ITE ke KUHP**

Dulu akses ilegal diatur Pasal 30 jo. Pasal 46 UU ITE, dan penyadapan diatur Pasal 31 jo. Pasal 47. Menurut pemerintah, pasal-pasal itu termasuk yang dicabut Pasal 622 KUHP baru. Sejak 2 Januari 2026, mengakses komputer atau sistem elektronik orang lain dengan sengaja dan tanpa hak dijerat **Pasal 332 KUHP**. Ancamannya lebih berat bila akses itu bertujuan memperoleh informasi atau dokumen elektronik.

Dua hal tidak berubah:

- **"Tanpa hak" adalah kata kuncinya.** Menguji sistem milik sendiri, atau milik orang lain dengan izin tertulis, bukan akses tanpa hak.
- **Niat belajar bukan pembenaran.** Mencoba payload di server kampus "hanya untuk latihan" tetap akses tanpa hak kalau pemiliknya tidak mengizinkan.

Ancaman pidananya ikut disesuaikan oleh UU 1/2026. Cek naskah terbaru sebelum mengutip angka penjara atau denda.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# TIGA PERTANYAAN UNTUK SETIAP BERKAS BUKTI
#
# 1. Apakah isinya utuh?
#    -> hash sekarang == hash saat pertama dicatat
#
# 2. Siapa yang membuatnya?
#    -> hash TIDAK menjawab ini
#    -> butuh tanda yang hanya bisa dibuat pemiliknya:
#       HMAC (kunci bersama) atau
#       tanda tangan digital (kunci privat)
#
# 3. Siapa saja yang pernah memegangnya?
#    -> catatan rantai penguasaan (chain of custody)
#
# Pasal 6 UU ITE: sah bila dapat diakses, ditampilkan,
# dijamin KEUTUHANNYA, dan dapat DIPERTANGGUNGJAWABKAN.
`,
      penjelasan: `
Tiga pertanyaan ini sering dicampur aduk, padahal alat untuk menjawabnya berbeda.

**Keutuhan** dijawab hash. Satu karakter berubah, hampir seluruh digit hash ikut berubah. Contoh kode memperlihatkan 63 dari 64 digit heksadesimal berbeda hanya karena predikat diubah.

**Keaslian** tidak bisa dijawab hash, karena hash tidak punya rahasia. Bagian kedua contoh kode memperlihatkan pemalsu menghitung ulang hash dan pemeriksaan tetap lolos. Baru di bagian ketiga, dengan kunci yang tidak dimiliki pemalsu, dokumen palsu tertolak.

**Rantai penguasaan** bukan soal kriptografi sama sekali. Ia catatan administrasi biasa, tetapi tanpanya pihak lawan bisa bertanya, *"bagaimana kami tahu berkas ini tidak diganti sebelum hash-nya dihitung?"*

Frasa "dapat dipertanggungjawabkan" di Pasal 6 menyentuh pertanyaan kedua dan ketiga sekaligus.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Keutuhan vs keaslian dokumen elektronik
# (dokumen REKAAN untuk latihan)
# ============================================
import hashlib
import hmac

asli = "Surat Keterangan Lulus\nNama: Rina Anggraini\nPredikat: Sangat Memuaskan\n"
palsu = asli.replace("Sangat Memuaskan", "Dengan Pujian")


def sha(teks):
    return hashlib.sha256(teks.encode()).hexdigest()


# --------------------------------------------
# 1. Hash: perubahan sekecil apa pun terdeteksi
# --------------------------------------------
print("--- 1. hash SHA-256 ---")
h_asli = sha(asli)
print("asli :", h_asli[:32], "...")
print("palsu:", sha(palsu)[:32], "...")
beda = sum(a != b for a, b in zip(h_asli, sha(palsu)))
print("digit hex yang berbeda:", beda, "dari 64")
print()

# --------------------------------------------
# 2. Masalahnya: pemalsu juga bisa menghitung
#    hash baru dan menempelkannya
# --------------------------------------------
print("--- 2. pemalsu menghitung ulang hash ---")
paket = {"isi": palsu, "hash": sha(palsu)}
cocok = sha(paket["isi"]) == paket["hash"]
print("hash cocok dengan isi?", cocok, "-> keutuhan 'terbukti', padahal palsu")
print()

# --------------------------------------------
# 3. Kode autentikasi dengan kunci rahasia:
#    tanpa kunci, pemalsu tidak bisa membuat
#    tanda yang cocok
# --------------------------------------------
print("--- 3. HMAC dengan kunci penerbit ---")
KUNCI = b"kunci-rahasia-penerbit"


def tanda(teks, kunci):
    return hmac.new(kunci, teks.encode(), hashlib.sha256).hexdigest()


resmi = {"isi": asli, "tanda": tanda(asli, KUNCI)}
tebakan = {"isi": palsu, "tanda": tanda(palsu, b"kunci-tebakan")}
for nama, p in (("dokumen resmi", resmi), ("dokumen palsu", tebakan)):
    sah = hmac.compare_digest(p["tanda"], tanda(p["isi"], KUNCI))
    print(f"{nama:<14} sah? {sah}")
print()
print("catatan: HMAC memakai satu kunci bersama, jadi pemeriksa")
print("juga bisa membuat tanda. Untuk membuktikan SIAPA penandatangannya")
print("dibutuhkan tanda tangan digital dengan pasangan kunci publik-privat.")`
  },

  output: `--- 1. hash SHA-256 ---
asli : 030aa27a388bb48f9979fb19865fe02b ...
palsu: 57ac3b016d6513f610009c145f336ddc ...
digit hex yang berbeda: 63 dari 64

--- 2. pemalsu menghitung ulang hash ---
hash cocok dengan isi? True -> keutuhan 'terbukti', padahal palsu

--- 3. HMAC dengan kunci penerbit ---
dokumen resmi  sah? True
dokumen palsu  sah? False

catatan: HMAC memakai satu kunci bersama, jadi pemeriksa
juga bisa membuat tanda. Untuk membuktikan SIAPA penandatangannya
dibutuhkan tanda tangan digital dengan pasangan kunci publik-privat.`,

  proyek: [
    {
      nama: 'Simulasi serangan DVWA dan deteksi Suricata',
      isi: `Tugas ini menjalankan serangan seperti SQL injection dan XSS terhadap DVWA pada tingkat keamanan Low, lalu menangkapnya dengan rule Suricata. Semuanya terjadi **di mesin virtual milik sendiri**. Itulah yang membuatnya sah. Pemilik sistemnya adalah kita, jadi tidak ada akses tanpa hak.

Payload yang persis sama, kalau diarahkan ke formulir login situs kampus tanpa izin pengelolanya, termasuk akses tanpa hak menurut Pasal 332 KUHP, walaupun niatnya "cuma mencoba". Garis pemisahnya bukan teknik serangannya, melainkan **izin pemilik sistem**. Karena itu laporan tugas seperti ini sebaiknya menyebut dengan jelas bahwa sasarannya adalah lab lokal.`
    },
    {
      nama: 'SertiChain (tugas blockchain, Flask)',
      isi: `SertiChain menyimpan hash setiap sertifikat di rantai buatan sendiri, dan status \`ASLI\` berarti data di basis data masih cocok dengan hash di rantai. Dalam bahasa Pasal 6 UU ITE, ini menjawab pertanyaan **keutuhan**.

Yang belum dijawab adalah **siapa penerbitnya**. Hash di rantai tidak ditandatangani, jadi bukti bahwa sertifikat itu dikeluarkan penerbit resmi bergantung pada siapa yang bisa mengakses server. Langkah lanjutan yang paling bernilai secara hukum adalah menandatangani setiap sertifikat dengan kunci privat penerbit. Kalau ingin kekuatan pembuktian paling kuat, pakai tanda tangan elektronik tersertifikasi dari Penyelenggara Sertifikasi Elektronik Indonesia.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Masih menyebut akses ilegal dan penyadapan "diatur Pasal 30 dan 31 UU ITE".',
      kenapa: 'Sejak 2 Januari 2026, pasal-pasal itu termasuk yang dicabut KUHP baru. Akses tanpa hak kini dijerat Pasal 332 KUHP, dan ancaman pidananya disesuaikan UU 1/2026.',
      benar: 'Rujuk KUHP baru (UU 1/2023) untuk tindak pidana siber, dan UU ITE untuk bukti elektronik, tanda tangan elektronik, serta kewajiban PSE.'
    },
    {
      salah: 'Menganggap hash yang cocok membuktikan dokumen asli.',
      kenapa: 'Hash hanya membuktikan isi tidak berubah sejak hash itu dihitung. Pemalsu bisa menghitung hash baru untuk dokumen palsunya.',
      benar: 'Gunakan hash untuk keutuhan dan tanda tangan digital untuk keaslian, lalu simpan hash asli di tempat yang tidak bisa diubah pemalsu.'
    },
    {
      salah: 'Menganalisis berkas bukti asli secara langsung.',
      kenapa: 'Membuka berkas tertentu saja bisa mengubah metadata atau isinya. Setelah itu sulit membuktikan bahwa isinya sama dengan saat ditemukan.',
      benar: 'Hitung hash, buat salinan, cocokkan hash salinan, lalu kerjakan semuanya pada salinan.'
    },
    {
      salah: 'Mengira niat belajar membuat pengujian tanpa izin menjadi boleh.',
      kenapa: 'Unsur pidananya adalah akses yang disengaja dan tanpa hak. Niat belajar tidak mengubah fakta bahwa pemilik sistem tidak mengizinkan.',
      benar: 'Latihan di lab sendiri (DVWA, VM, platform latihan resmi). Untuk sistem orang lain, minta izin tertulis lengkap dengan batas sasarannya.'
    },
    {
      salah: 'Mengutip angka pidana UU ITE dari artikel lama.',
      kenapa: 'Ancaman pidana di luar KUHP disesuaikan oleh UU 1/2026, dan sebagian pasalnya sudah dicabut. Angka dari artikel sebelum 2026 bisa sudah tidak berlaku.',
      benar: 'Cek naskah resmi di peraturan.bpk.go.id, dan tulis tanggal pengecekan di catatanmu.'
    }
  ],

  analogi: `Bayangkan kamu menyegel sebuah **amplop berisi surat penting** dengan lilin.

**Segel lilin yang utuh** membuktikan amplop belum dibuka. Itu fungsi **hash**. Tetapi kalau segelnya polos, siapa saja bisa membuka amplop, mengganti suratnya, lalu menyegel ulang dengan lilin baru. Segelnya tetap utuh, isinya sudah palsu.

Karena itu para raja dulu memakai **cap stempel pribadi** pada lilinnya. Hanya pemilik cincin stempel yang bisa membuat cap itu. Itulah **tanda tangan digital**: kunci privatmu adalah cincin stempelnya.

Lalu ada **buku ekspedisi**, catatan siapa membawa amplop dari mana ke mana. Kalau amplop dibawa ke pengadilan, buku inilah yang menjawab "siapa saja yang pernah memegangnya". Itulah **rantai penguasaan**.

Dan soal KUHP: masuk ke rumah orang tanpa izin tetap pelanggaran walaupun pintunya tidak dikunci dan kamu "cuma ingin melihat-lihat". Versi digitalnya sama.`,

  latihan: [
    'Sebutkan empat syarat dokumen elektronik dianggap sah menurut Pasal 6 UU ITE, dan tunjukkan syarat mana yang dijawab oleh hash.',
    'Pada contoh kode, kenapa pemeriksaan di bagian kedua lolos padahal dokumennya palsu?',
    'Jelaskan beda HMAC dan tanda tangan digital dari sisi siapa yang bisa membuat tanda.',
    'Sejak kapan akses ilegal dijerat KUHP baru? Kenapa angka pidana dari artikel lama perlu dicek ulang?',
    'Susun catatan rantai penguasaan untuk satu berkas log dari tugas Suricata-mu, minimal tiga baris perpindahan.',
    'Ubah contoh kode agar yang diubah hanya satu spasi di akhir dokumen. Berapa digit hash yang berbeda?'
  ],
  kunci: [
    {
      petunjuk: 'Bisa dibuka, bisa dilihat, tidak berubah, dan ada yang bertanggung jawab.',
      jawab: `1. **Dapat diakses:** berkasnya masih bisa dibuka
2. **Dapat ditampilkan:** isinya bisa ditunjukkan kepada orang lain
3. **Dijamin keutuhannya:** tidak berubah ← **dijawab oleh hash**
4. **Dapat dipertanggungjawabkan:** jelas dari mana asalnya dan siapa yang memegangnya

**Hash hanya menjawab nomor 3**, dan itu pun dengan syarat: hash pertamanya dicatat di tempat yang tidak bisa diubah oleh pemegang berkasnya.

**Yang menjawab nomor 4** adalah catatan rantai penguasaan dan tanda tangan digital. Nomor 1 dan 2 terdengar sepele, sampai kamu harus membuka berkas dari aplikasi yang sudah lima tahun tidak ada.`
    },
    {
      petunjuk: 'Siapa yang menghitung hash yang ditempelkan di paket itu?',
      jawab: `Karena hash yang menyertainya **dihitung ulang oleh pemalsunya**. Programnya hanya bertanya "apakah hash ini cocok dengan isi ini?", dan jawabannya memang cocok.

Hash tidak memakai rahasia apa pun. Siapa saja yang punya isinya bisa menghitungnya.

**Tiga cara memperbaikinya:**

1. Simpan hash **di tempat lain** yang tidak bisa diubah pemalsu, misalnya di berita acara yang ditandatangani
2. Pakai **HMAC**, sehingga membuat tanda membutuhkan kunci
3. Pakai **tanda tangan digital**, sehingga hanya pemilik kunci privat yang bisa membuatnya

Itu juga alasan situs yang menaruh berkas unduhan dan hash-nya di server yang sama hanya melindungimu dari unduhan yang rusak, bukan dari server yang dibobol.`
    },
    {
      petunjuk: 'Berapa orang yang memegang kunci untuk membuat tanda pada masing-masing cara?',
      jawab: `| | HMAC | Tanda tangan digital |
|---|---|---|
| Kunci | satu, dipakai bersama | sepasang: privat dan publik |
| **Yang bisa membuat tanda** | **semua** yang memegang kunci, termasuk pemeriksanya | **hanya** pemilik kunci privat |
| Yang bisa memeriksa | pemegang kunci | siapa pun |
| Bisa membuktikan kepada pihak ketiga | tidak | ya |

**Kenapa baris terakhir penting di pengadilan:** kalau bank dan nasabah memakai kunci HMAC yang sama, bank bisa membuat sendiri "bukti" bahwa nasabahnya menyetujui. Nasabahnya bisa berkata begitu, dan tidak ada yang bisa membantahnya.

Dengan tanda tangan digital, hanya nasabah yang bisa membuatnya. Sifat itu disebut *nonrepudiation*.`
    },
    {
      petunjuk: 'Cari tanggal berlakunya KUHP baru. Lalu ada undang-undang lain yang menyesuaikan ancamannya.',
      jawab: `Sejak **2 Januari 2026**, saat UU 1/2023 mulai berlaku. Aksesnya dijerat **Pasal 332 KUHP**, menggantikan Pasal 30 jo. Pasal 46 UU ITE.

**Kenapa angka dari artikel lama perlu dicek ulang:** ada tiga perubahan yang bertumpuk.

1. Pasalnya pindah, dan rumusan ancamannya tidak harus sama
2. KUHP baru memakai **kategori denda**, bukan angka rupiah di setiap pasal
3. UU 1/2026 menyesuaikan ancaman pidana di undang-undang lain

Artikel dari tahun 2023 bisa saja benar saat ditulis, dan salah sekarang.

**Cara mengutip yang aman:** sebutkan pasal beserta undang-undangnya, dan tanggal kamu memeriksa naskahnya. Ambil naskahnya dari situs peraturan resmi, bukan dari artikel yang mengutip artikel lain.`
    },
    {
      petunjuk: 'Siapa, kapan, menerima dari siapa, untuk apa, dan hash-nya masih sama atau tidak.',
      jawab: `**Contoh** (data rekaan). Berkas: \`eve.json\`, dari latihan Suricata di mesin virtual.

| No | Waktu (WIB) | Dari | Kepada | Untuk | Hash cocok? |
|---|---|---|---|---|---|
| 1 | 05-11-2026 20.14 | mesin virtual | Mahasiswa 1 | disalin setelah pengujian selesai | dicatat pertama kali |
| 2 | 05-11-2026 21.02 | Mahasiswa 1 | Mahasiswa 2 | dianalisis, dalam bentuk salinan | ya |
| 3 | 07-11-2026 19.30 | Mahasiswa 2 | Mahasiswa 3 | dimasukkan ke lampiran laporan | ya |

SHA-256 dicatat **sekali di atas tabel**, lalu dihitung ulang pada setiap perpindahan.

**Kesalahan yang sering terjadi:** membuka log aslinya dengan editor lalu menyimpannya. Beberapa editor mengubah akhir barisnya, dan hash-nya tidak cocok lagi walaupun tidak ada yang "diubah". Kerjakan selalu di salinannya.`
    },
    {
      petunjuk: 'Setiap digit hex punya 16 kemungkinan. Kalau hasilnya benar-benar acak, berapa persen yang kebetulan sama?',
      bahasa: 'python',
      kode: `import hashlib
def sha(t): return hashlib.sha256(t.encode()).hexdigest()
asli = "Surat Keterangan Lulus\\nNama: Rina Anggraini\\nPredikat: Sangat Memuaskan\\n"
a, b = sha(asli), sha(asli + " ")
print("berbeda:", sum(x != y for x, y in zip(a, b)), "dari 64 digit")
print("bit yang berbeda:", bin(int(a, 16) ^ int(b, 16)).count("1"), "dari 256")
r = [sum(x != y for x, y in zip(a, sha(asli + " " * k))) for k in range(1, 1001)]
print(f"rata-rata dari 1000 perubahan: {sum(r) / len(r):.1f} digit; paling sedikit {min(r)}")`,
      keluaran: `berbeda: 59 dari 64 digit
bit yang berbeda: 121 dari 256
rata-rata dari 1000 perubahan: 60.0 digit; paling sedikit 53`,
      catatan: `Hampir semuanya berubah. Perubahan satu spasi sama besarnya dengan mengganti seluruh kalimat. Sifat ini disebut *avalanche effect*.

**Kenapa rata-ratanya 60, bukan 64:** dua digit hex yang acak kebetulan sama 1 dari 16 kali. Jadi yang diharapkan berbeda 64 × 15/16 = 60.

Akibatnya, hash tidak memberi tahu **seberapa besar** perubahannya, hanya bahwa ada perubahan.`
    }
  ]
});

TOPICS.push({
  id: 'he-pdp',
  judul: 'Pelindungan Data Pribadi (UU 27/2022)',
  kategori: 'hukum-etika',
  tag: ['UU PDP', 'data pribadi', 'data spesifik', 'pengendali data', 'DPIA', 'kebocoran data', '3x24 jam'],
  ringkas: 'Setiap kolom yang menyimpan data orang butuh dasar yang sah, pengamanan yang layak, dan rencana kalau suatu hari bocor.',

  fungsi: `**Merancang aplikasi yang mengumpulkan data orang tanpa melanggar hak mereka, dan tahu apa yang wajib dilakukan kalau terjadi kebocoran.**

Terpakai di:

- **Merancang basis data** — memutuskan kolom mana yang benar-benar perlu dan mana yang termasuk data spesifik
- **Formulir pendaftaran** — dasar pemrosesan dan pemberitahuan kepada pengguna
- **Menyimpan kata sandi dan nomor identitas** — pengamanan teknis yang layak
- **Menangani insiden** — pemberitahuan tertulis paling lambat 3 x 24 jam

UU 27/2022 diundangkan 17 Oktober 2022 dan masa penyesuaiannya dua tahun, jadi sejak **17 Oktober 2024** kewajibannya berlaku penuh. Ia berlaku untuk perusahaan besar, instansi pemerintah, UMKM, sampai aplikasi tugas yang dipakai orang sungguhan.`,

  feynman: {
    inti: `Data pribadi adalah **barang titipan**, bukan milik aplikasimu. Pemiliknya tetap orang yang datanya kamu simpan. Kamu hanya boleh menerima titipan kalau ada alasan yang sah, misalnya pemiliknya setuju atau datanya diperlukan untuk menjalankan layanan yang dia minta. Titipan itu juga hanya boleh dipakai untuk keperluan yang sudah disebutkan.

Sebagai penerima titipan, kamu wajib **menguncinya dengan layak**. Kalau titipan itu hilang, kamu wajib **memberi tahu pemiliknya dengan cepat**, paling lambat tiga hari. Titipan yang paling sensitif, seperti data kesehatan, wajah, dan rekening, butuh penjagaan paling ketat.`,
    istilah: [
      { awam: 'pemilik barang titipan', teknis: 'Subjek Data Pribadi' },
      { awam: 'penerima titipan yang menentukan tujuannya', teknis: 'Pengendali Data Pribadi' },
      { awam: 'jasa penitipan yang bekerja atas perintah', teknis: 'Prosesor Data Pribadi' },
      { awam: 'titipan yang paling sensitif', teknis: 'data pribadi spesifik (Pasal 4 ayat 2)' },
      { awam: 'titipan hilang', teknis: 'kegagalan pelindungan data pribadi' },
      { awam: 'menilai risiko sebelum menerima titipan besar', teknis: 'penilaian dampak pelindungan data (DPIA, Pasal 34)' }
    ],
    uji: [
      'Sebutkan tiga contoh data pribadi spesifik menurut Pasal 4 UU PDP.',
      'Kenapa nomor induk yang di-hash tanpa garam belum bisa disebut anonim?',
      'Kebocoran diketahui Jumat malam. Kapan tenggat pemberitahuan tertulisnya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat inventaris data untuk satu aplikasi buatanmu, lengkap dengan jenis data, dasar pemrosesan, masa simpan, dan pengamanannya, lalu menyusun rencana pemberitahuan kebocoran.',
    alat: ['Skema basis data salah satu proyekmu', 'Lembar kerja (Excel/Sheets)', 'Python 3 (opsional)'],
    langkah: [
      { judul: 'Daftar semua kolom yang menyimpan data orang',
        isi: `Termasuk yang tersembunyi: alamat IP di log, foto profil, lokasi, dan kolom "catatan" bebas yang sering diisi hal sensitif.` },
      { judul: 'Tandai jenisnya: umum atau spesifik',
        isi: `Data spesifik menurut Pasal 4 ayat (2): data kesehatan, biometrik, genetika, catatan kejahatan, data anak, keuangan pribadi, dan data lain sesuai peraturan.

Kolom spesifik membutuhkan pengamanan dan pertimbangan yang lebih ketat.` },
      { judul: 'Isi dasar pemrosesan untuk setiap kolom',
        isi: `Pilih dari enam dasar di Pasal 20 ayat (2): persetujuan, perjanjian, kewajiban hukum, kepentingan vital, tugas kepentingan umum, atau kepentingan yang sah.

Kolom yang tidak punya dasar **dihapus dari rancangan**, bukan dicarikan alasannya.` },
      { judul: 'Tentukan masa simpan dan cara pemusnahan',
        isi: `Untuk setiap kolom: berapa lama disimpan, dan apa yang terjadi setelahnya. Contohnya, data pelamar yang tidak diterima dihapus 90 hari setelah seleksi selesai.` },
      { judul: 'Periksa pengamanan teknisnya',
        isi: `Kata sandi dengan bcrypt atau Argon2, bukan MD5. Nomor identitas yang perlu disamarkan memakai HMAC dengan kunci rahasia, bukan hash biasa. Data spesifik dienkripsi saat disimpan, dan akses dibatasi sesuai peran.` },
      { judul: 'Tulis rencana 3 x 24 jam',
        isi: `Siapa yang memutuskan bahwa telah terjadi kegagalan pelindungan data, siapa yang menyusun surat pemberitahuan, dan isinya. Minimal: data apa yang terungkap, kapan dan bagaimana terjadinya, serta upaya penanganan dan pemulihan.` }
    ],
    cek: [
      'Setiap kolom berisi data orang punya jenis, dasar pemrosesan, dan masa simpan',
      'Tidak ada kolom yang disimpan "untuk jaga-jaga" tanpa dasar',
      'Kata sandi tidak disimpan dengan MD5 atau SHA tanpa garam',
      'Rencana pemberitahuan menyebut penanggung jawab dan isi minimal surat'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dasar, pengamanan, dan pemberitahuan',

  konsep: `
**Pihak-pihaknya**

| Peran | Siapa | Contoh |
|---|---|---|
| Subjek Data Pribadi | orang yang datanya diproses | mahasiswa yang mendaftar di aplikasi |
| Pengendali Data Pribadi | pihak yang menentukan tujuan dan mengendalikan pemrosesan | kampus atau toko pemilik aplikasi |
| Prosesor Data Pribadi | pihak yang memproses atas nama pengendali | penyedia cloud, vendor pembuat aplikasi |

Pengembang yang membuat aplikasi untuk klien biasanya berposisi sebagai **prosesor**, sedangkan kliennya **pengendali**. Kalau kamu membuat dan mengoperasikan aplikasi sendiri, kamu pengendalinya.

**Data umum dan data spesifik**

Pasal 4 membagi data pribadi menjadi dua:

- **Umum** — nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan, dan data yang bila digabung bisa mengenali seseorang
- **Spesifik** — data dan informasi kesehatan, biometrik, genetika, catatan kejahatan, data anak, keuangan pribadi, dan data lain sesuai peraturan

Foto wajah untuk presensi adalah **biometrik**. Nomor rekening adalah **keuangan pribadi**. Keduanya sering muncul di tugas kuliah tanpa disadari.

**Enam dasar pemrosesan (Pasal 20 ayat 2)**

1. Persetujuan yang sah dan eksplisit
2. Pemenuhan perjanjian dengan subjek data
3. Kewajiban hukum pengendali
4. Kepentingan vital subjek data
5. Tugas untuk kepentingan umum atau pelaksanaan kewenangan
6. Kepentingan sah lainnya, dengan memperhatikan hak subjek data

Persetujuan **bukan satu-satunya dasar**, dan sering bukan yang paling tepat. Alamat pengiriman di toko daring diproses karena perjanjian jual beli, bukan karena pembeli "setuju".

**Hak subjek data**

Antara lain hak mendapat informasi, mengakses dan memperoleh salinan, memperbaiki data, mengakhiri pemrosesan dan meminta penghapusan, menarik persetujuan, serta **mengajukan keberatan atas keputusan yang hanya didasarkan pada pemrosesan otomatis** (Pasal 10). Hak terakhir ini dibahas lagi di topik Etika AI.

**Kewajiban yang paling teknis**

- **Pengamanan** — pengendali wajib melindungi dan memastikan keamanan data yang diprosesnya, dengan langkah teknis dan operasional
- **DPIA** (Pasal 34) — penilaian dampak wajib sebelum pemrosesan berisiko tinggi, misalnya keputusan otomatis yang berakibat hukum, data spesifik, skala besar, pemantauan sistematis, atau penggabungan data
- **Pejabat PDP** (Pasal 53) — wajib ditunjuk dalam kondisi tertentu: pelayanan publik, pemantauan teratur dan sistematis berskala besar, atau pemrosesan skala besar data spesifik. Putusan MK 151/PUU-XXII/2024 (30 Juli 2025) mempersoalkan kata "dan" di huruf b. Menurut ringkasan di situs MK, kata itu dimaknai "dan/atau", sehingga kondisi-kondisi tersebut tidak harus terpenuhi bersamaan.

**Kegagalan pelindungan data (Pasal 46)**

Pengendali wajib memberi pemberitahuan tertulis **paling lambat 3 x 24 jam** kepada subjek data dan lembaga pengawas. Isinya minimal data yang terungkap, kapan dan bagaimana terjadinya, serta upaya penanganan dan pemulihan. Dalam hal tertentu, misalnya bila layanan publik terganggu, masyarakat juga harus diberi tahu.

Undang-undang tidak merinci kapan hitungan 72 jam itu dimulai. Pembacaan yang aman adalah **sejak kegagalan itu diketahui**, dan hitungannya tidak berhenti di akhir pekan.

**Sanksi**

Sanksi administratif (Pasal 57) berupa peringatan tertulis, penghentian sementara pemrosesan, penghapusan atau pemusnahan data, dan denda administratif **paling tinggi 2 persen dari pendapatan atau penerimaan tahunan**. Ada juga ketentuan pidana untuk perbuatan seperti memperoleh atau mengungkap data pribadi orang lain secara melawan hukum. Angka pidananya tidak dicantumkan di sini karena ikut disesuaikan UU 1/2026.

**Sekilas GDPR**

**GDPR** adalah aturan pelindungan data Uni Eropa, berlaku sejak 25 Mei 2018. Banyak gagasan di UU PDP mirip dengannya, seperti pembagian pengendali dan prosesor, serta hak untuk menghapus.

Kenapa pengembang di Indonesia perlu tahu? GDPR juga berlaku bagi organisasi di luar Uni Eropa yang **menawarkan barang atau jasa** kepada orang di sana, atau memantau perilaku mereka.

- Pelanggaran data dilaporkan ke otoritas pengawas dalam **72 jam** sejak diketahui, kecuali kecil kemungkinannya menimbulkan risiko
- Denda tertingginya **20 juta euro atau 4 persen** pendapatan tahunan sedunia, mana yang lebih besar. Ada tingkat yang lebih rendah, yaitu 10 juta euro atau 2 persen, misalnya untuk terlambat melapor
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# HASH BUKAN ANONIMISASI
#
# Nomor induk "IF24xxxx" hanya punya 10.000 kemungkinan.
# Siapa pun yang memegang hash-nya bisa mencoba semuanya:
#
#   for i in range(10000):
#       if sha256(f"IF24{i:04d}") == hash_bocor:
#           ketemu!
#
# Hash tetap DATA PRIBADI kalau masih bisa dikembalikan
# ke orangnya. Pilihan yang lebih aman:
#   - HMAC dengan kunci rahasia (kunci disimpan terpisah)
#   - token acak + tabel padanan yang dijaga ketat
#   - tidak menyimpan nomor induk sama sekali
`,
      penjelasan: `
Hash sering dianggap "sudah dienkripsi", sehingga datanya dianggap aman dibagikan. Padahal hash **tidak punya kunci**. Siapa pun bisa menghitung hash dari semua kemungkinan masukan, lalu mencocokkannya.

Serangan ini efektif kalau **ruang nilainya kecil**. Nomor induk, nomor telepon, tanggal lahir, dan NIK punya pola yang diketahui, sehingga jumlah kemungkinannya terbatas. Di contoh kode, hash yang bocor ditemukan kembali setelah 732 percobaan, dalam waktu kurang dari satu detik.

Akibatnya secara hukum: data yang masih bisa dikembalikan ke orangnya tetap **data pribadi**. Membagikan "data yang sudah di-hash" tanpa kunci rahasia sama saja dengan membagikan data aslinya.

HMAC mengatasi ini karena penyerang tidak bisa menghitung tanda tanpa kuncinya. Syaratnya, kunci itu disimpan terpisah dari data yang dilindunginya.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Tiga pekerjaan rutin UU PDP bagi pengembang
# (data REKAAN untuk latihan)
# ============================================
import hashlib
import time
from datetime import datetime, timedelta

# --------------------------------------------
# 1. Inventaris data: umum atau spesifik?
#    (jenis data spesifik mengikuti Pasal 4
#    ayat (2) UU 27/2022)
# --------------------------------------------
SPESIFIK = {"kesehatan", "biometrik", "genetika",
            "catatan kejahatan", "data anak", "keuangan pribadi"}

KOLOM = [
    ("nama",            "identitas",        "kontrak"),
    ("email",           "identitas",        "kontrak"),
    ("foto_wajah",      "biometrik",        "persetujuan"),
    ("riwayat_alergi",  "kesehatan",        "persetujuan"),
    ("no_rekening",     "keuangan pribadi", "kontrak"),
    ("hobi",            "lain-lain",        "-"),
]

print("--- 1. inventaris data ---")
print(f"{'kolom':<16}{'jenis':<11}{'dasar':<13}catatan")
for kolom, kategori, dasar in KOLOM:
    jenis = "SPESIFIK" if kategori in SPESIFIK else "umum"
    catatan = ""
    if dasar == "-":
        catatan = "tidak ada dasar -> jangan dikumpulkan"
    elif jenis == "SPESIFIK":
        catatan = "risiko tinggi -> pertimbangkan DPIA"
    print(f"{kolom:<16}{jenis:<11}{dasar:<13}{catatan}")
print()

# --------------------------------------------
# 2. Hash bukan anonimisasi: ruang nilai kecil
#    bisa ditebak semuanya
# --------------------------------------------
print("--- 2. menebak balik nomor induk yang di-hash ---")


def h(teks):
    return hashlib.sha256(teks.encode()).hexdigest()


bocor = h("IF240731")                      # yang tersimpan di basis data
mulai = time.perf_counter()
ketemu = None
for i in range(10000):                     # IF240000 .. IF249999
    calon = f"IF24{i:04d}"
    if h(calon) == bocor:
        ketemu = calon
        break
lama = time.perf_counter() - mulai
print("hash yang bocor :", bocor[:24], "...")
print("ditebak menjadi :", ketemu)
print("percobaan       :", i + 1, "dari 10000")
print("waktu           : di bawah 1 detik" if lama < 1 else f"waktu: {lama:.1f} s")
print()

# --------------------------------------------
# 3. Tenggat pemberitahuan kegagalan PDP
#    (Pasal 46: paling lambat 3 x 24 jam)
# --------------------------------------------
print("--- 3. tenggat 3 x 24 jam ---")
HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]


def cetak(label, t):
    print(f"{label:<10}{HARI[t.weekday()]:<8}{t:%d-%m-%Y %H:%M}")


diketahui = datetime(2026, 12, 18, 21, 30)
cetak("diketahui", diketahui)
cetak("tenggat", diketahui + timedelta(hours=72))
print("akhir pekan tetap dihitung: 3 x 24 jam adalah 72 jam kalender")`
  },

  output: `--- 1. inventaris data ---
kolom           jenis      dasar        catatan
nama            umum       kontrak
email           umum       kontrak
foto_wajah      SPESIFIK   persetujuan  risiko tinggi -> pertimbangkan DPIA
riwayat_alergi  SPESIFIK   persetujuan  risiko tinggi -> pertimbangkan DPIA
no_rekening     SPESIFIK   kontrak      risiko tinggi -> pertimbangkan DPIA
hobi            umum       -            tidak ada dasar -> jangan dikumpulkan

--- 2. menebak balik nomor induk yang di-hash ---
hash yang bocor : fa7454e109bb560bcfee388d ...
ditebak menjadi : IF240731
percobaan       : 732 dari 10000
waktu           : di bawah 1 detik

--- 3. tenggat 3 x 24 jam ---
diketahui Jumat   18-12-2026 21:30
tenggat   Senin   21-12-2026 21:30
akhir pekan tetap dihitung: 3 x 24 jam adalah 72 jam kalender`,

  proyek: [
    {
      nama: 'LearnConnect, forum belajar informatika (proyek kelompok Pemrograman Web)',
      isi: `Slide teknologi proyek kelompok kami menulis terus terang: "hashing masih MD5". Untuk catatan Pemrograman Web, laptop yang sama terukur bisa menghitung sekitar 2,98 juta hash MD5 per detik dengan satu inti. Bandingkan dengan sekitar 242 ms untuk satu hash bcrypt dengan cost 12. Untuk aplikasi yang dipakai orang sungguhan, kewajiban pengamanan dari UU PDP menjadikan pilihan ini masalah hukum, bukan lagi sekadar kebiasaan buruk. Kalau basis data bocor, sebagian besar kata sandi bisa ditebak balik dengan cepat. Banyak orang juga memakai kata sandi yang sama di layanan lain.

Perbaikannya kecil: \`password_hash()\` dengan bcrypt saat mendaftar, dan \`password_verify()\` saat login. Hash lama dimigrasikan ketika pengguna berhasil login: cocokkan dulu dengan MD5, lalu langsung simpan ulang dengan \`password_hash()\`.`
    },
    {
      nama: 'SertiChain (tugas blockchain, Flask)',
      isi: `SertiChain sudah memisahkan data lengkap sertifikat (di SQLite, off-chain) dari hash-nya (di rantai). Rancangan ini cocok dengan hak subjek data untuk meminta penghapusan. Data pribadinya bisa dihapus dari SQLite, sementara rantai tetap utuh karena hanya berisi hash.

Ada satu syarat yang perlu dijaga. Kalau isi yang di-hash bisa ditebak (nama, nomor induk, dan tanggal terbit), hash di rantai masih bisa dicocokkan dengan tebakan, persis seperti contoh kode di atas. Menambahkan nilai acak (salt) per sertifikat ke dalam isi yang di-hash membuat hash itu tidak bisa dikembalikan ke orangnya setelah datanya dihapus.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengumpulkan sebanyak mungkin data "untuk jaga-jaga".',
      kenapa: 'Setiap kolom tambahan memperbesar kerugian kalau bocor dan membutuhkan dasar pemrosesan sendiri. Data tanpa tujuan yang jelas sulit dibenarkan.',
      benar: 'Kumpulkan hanya yang dibutuhkan untuk tujuan yang sudah disebutkan, dan hapus kolom yang tidak punya dasar dari rancangan.'
    },
    {
      salah: 'Menganggap persetujuan selalu menjadi dasar pemrosesan.',
      kenapa: 'Persetujuan bisa ditarik kapan saja, dan untuk banyak layanan dasar yang tepat adalah perjanjian atau kewajiban hukum. Memaksakan persetujuan untuk semua hal juga membuat pengguna menyetujui tanpa membaca.',
      benar: 'Pilih dasar yang paling sesuai dari enam dasar di Pasal 20 ayat (2), dan pakai persetujuan untuk pemrosesan yang memang opsional.'
    },
    {
      salah: 'Menyebut data yang sudah di-hash sebagai data anonim.',
      kenapa: 'Hash tanpa kunci bisa dicocokkan dengan semua kemungkinan masukan. Untuk nomor induk atau nomor telepon, hal itu bisa selesai dalam hitungan detik.',
      benar: 'Gunakan HMAC dengan kunci rahasia atau token acak, dan perlakukan hasilnya tetap sebagai data pribadi selama kuncinya ada.'
    },
    {
      salah: 'Menunggu hari kerja untuk mulai menghitung tenggat pemberitahuan kebocoran.',
      kenapa: 'Tenggatnya 3 x 24 jam, tanpa pengecualian akhir pekan. Kebocoran yang diketahui Jumat malam sudah harus diberitahukan paling lambat Senin malam.',
      benar: 'Siapkan rencana pemberitahuan dan templat surat sebelum ada insiden, lengkap dengan siapa yang bisa dihubungi di akhir pekan.'
    },
    {
      salah: 'Mengira aplikasi tugas kuliah tidak terkena UU PDP.',
      kenapa: 'Begitu aplikasi menyimpan data orang sungguhan, misalnya teman sekelas yang mendaftar atau responden kuesioner, datanya tetap data pribadi.',
      benar: 'Pakai data rekaan untuk pengembangan dan demo. Kalau harus memakai data sungguhan, minimalkan kolomnya, amankan, dan hapus setelah tugas selesai.'
    }
  ],

  analogi: `Bayangkan kamu membuka **jasa penitipan tas** di depan perpustakaan.

- Kamu hanya boleh menerima tas kalau **ada alasan yang jelas**, misalnya pemiliknya sedang masuk perpustakaan. Kamu tidak boleh menahan tas orang yang lewat "untuk jaga-jaga".
- Tas dititipkan untuk disimpan, **bukan untuk dibuka dan dilihat isinya**, apalagi dijual ke orang lain.
- Tas yang berisi **dompet atau obat** dijaga di lemari terkunci, bukan di rak terbuka. Itulah data spesifik.
- Nomor tiket yang kamu berikan tidak boleh berupa **nama pemilik yang dibalik hurufnya**, karena orang lain bisa menebaknya. Itulah kenapa hash biasa bukan anonimisasi.
- Kalau lemari dibobol, kamu wajib **segera memberi tahu setiap pemilik tas** apa yang hilang dan apa yang sedang kamu lakukan. Menunggu sampai Senin karena kejadiannya Jumat malam tidak bisa diterima.

Kalau jasa penitipanmu memakai **petugas dari perusahaan lain**, merekalah prosesornya, tetapi kamu tetap pengendali yang bertanggung jawab kepada pemilik tas.`,

  latihan: [
    'Bedakan pengendali dan prosesor data pribadi, lalu tentukan posisimu kalau membuat aplikasi presensi untuk sebuah instansi.',
    'Sebutkan enam dasar pemrosesan di Pasal 20 ayat (2), dan beri contoh kolom data yang cocok untuk masing-masing.',
    'Pada contoh kode, kenapa nomor induk yang bocor bisa ditemukan kembali, dan bagaimana HMAC mencegahnya?',
    'Kebocoran diketahui Kamis pukul 23.00. Kapan tenggat pemberitahuan tertulisnya, dan kepada siapa saja?',
    'Buat inventaris data untuk salah satu proyekmu dengan kolom: nama kolom, jenis, dasar, masa simpan, pengamanan.',
    'Apa yang diputuskan MK dalam Putusan 151/PUU-XXII/2024, dan apa dampaknya bagi kewajiban menunjuk pejabat PDP?'
  ],
  kunci: [
    {
      petunjuk: 'Siapa yang memutuskan datanya dikumpulkan **untuk apa**?',
      jawab: `- **Pengendali:** menentukan tujuan dan mengendalikan pemrosesannya
- **Prosesor:** memproses atas nama pengendali, sesuai perintahnya

**Aplikasi presensi untuk instansi:** instansinya **pengendali**, dan kamu **prosesor**.

**Kapan posisimu berubah menjadi pengendali:** begitu kamu memakai datanya untuk tujuanmu sendiri. Contohnya, menyalin foto wajah pegawai untuk melatih modelmu, atau memakai data mereka di portofolio.

**Yang harus ada di antara keduanya:** perjanjian tertulis. Isinya data apa, untuk apa, berapa lama, siapa yang boleh mengakses, dan apa yang terjadi pada datanya setelah kerja sama berakhir. Yang terakhir paling sering lupa: banyak pengembang masih menyimpan basis data klien bertahun-tahun setelah proyeknya selesai.`
    },
    {
      petunjuk: 'Persetujuan hanya nomor satu. Kenapa alamat pengiriman tidak membutuhkannya?',
      jawab: `| Dasar | Contoh kolom |
|---|---|
| Persetujuan | foto wajah untuk presensi, kalau ada cara lain bagi yang menolak |
| Perjanjian | alamat pengiriman di toko daring |
| Kewajiban hukum | nomor pajak pegawai untuk pelaporan pajak |
| Kepentingan vital | golongan darah pasien yang tidak sadar |
| Kepentingan umum atau kewenangan | data penduduk di layanan pemerintah |
| Kepentingan sah lainnya | alamat IP di log, untuk mendeteksi percobaan pembobolan |

**Kenapa memilih persetujuan untuk semuanya itu keliru:** persetujuan bisa **ditarik** kapan saja. Kalau alamat pengiriman bersandar pada persetujuan, pembeli bisa menariknya setelah barang dikirim. Selain itu, persetujuan pegawai kepada atasannya sulit disebut bebas.

Kolom yang tidak cocok dengan satu pun dasar di atas sebaiknya tidak dikumpulkan.`
    },
    {
      petunjuk: 'Ada berapa nomor induk yang mungkin? Berapa lama menghitung semuanya?',
      jawab: `Bentuknya tetap, \`IF24\` diikuti empat angka. Kemungkinannya hanya **10.000**. Penyerang menghitung hash semuanya lalu mencocokkannya, dan selesai dalam waktu kurang dari sedetik.

SHA-256 tidak dibobol di sini. Yang lemah adalah **ruang nilainya yang kecil**. Hal yang sama berlaku untuk nomor telepon, tanggal lahir, dan nomor kependudukan.`,
      bahasa: 'python',
      kode: `import hashlib, hmac
nilai = "IF240731"
KUNCI = b"rahasia-yang-tidak-ikut-bocor"
biasa = hashlib.sha256(nilai.encode()).hexdigest()
dgn_kunci = hmac.new(KUNCI, nilai.encode(), hashlib.sha256).hexdigest()
def tebak(bocor):
    for i in range(10000):
        c = f"IF24{i:04d}"
        if hashlib.sha256(c.encode()).hexdigest() == bocor: return c
    return "tidak ketemu"
print("hash biasa :", tebak(biasa))
print("HMAC       :", tebak(dgn_kunci))`,
      keluaran: `hash biasa : IF240731
HMAC       : tidak ketemu`,
      catatan: `**HMAC mencegahnya** karena penyerang tidak bisa menghitung hash calonnya tanpa kunci. Syaratnya, kuncinya **tidak** disimpan di basis data yang sama.

Ini disebut **pseudonimisasi**, bukan anonimisasi. Pemegang kuncinya masih bisa mengenali orangnya, sehingga datanya tetap data pribadi.`
    },
    {
      petunjuk: 'Tambahkan 72 jam. Akhir pekan tetap dihitung.',
      jawab: `**Minggu pukul 23.00.** Kamis + 3 hari.

Pemberitahuan tertulisnya kepada **subjek data** dan **lembaga pengawas**. Dalam keadaan tertentu, misalnya layanan publik terganggu, masyarakat juga diberi tahu.

**Isi minimalnya:** data apa yang terungkap, kapan dan bagaimana, serta apa yang sudah dilakukan.

**Yang membuat tenggatnya sulit:** tiga hari itu jatuh di Jumat, Sabtu, dan Minggu. Kalau baru pada saat itu kamu mencari siapa yang berwenang menandatangani, waktunya habis.

**Yang disiapkan sebelumnya:** naskah pemberitahuan yang tinggal diisi, daftar kontak, dan satu orang yang boleh memutuskan di akhir pekan. Kalau belum semua fakta diketahui, kirim yang sudah pasti dan susulkan sisanya.`
    },
    {
      petunjuk: 'Buka struktur tabelnya, lalu tanyakan setiap kolom: untuk apa, dan sampai kapan?',
      jawab: `**Contoh, aplikasi pesan antar milik sebuah warung** (rekaan):

| Kolom | Jenis | Dasar | Masa simpan | Pengamanan |
|---|---|---|---|---|
| nama | umum | perjanjian | sampai akun ditutup | hak akses |
| nomor telepon | umum | perjanjian | sampai akun ditutup | hak akses, disamarkan di layar kasir |
| alamat | umum | perjanjian | 90 hari setelah pesanan terakhir | hak akses |
| kata sandi | umum | perjanjian | sampai akun ditutup | bcrypt |
| lokasi kurir | umum | perjanjian kerja | 7 hari | hanya pemilik |
| tanggal lahir | umum | — | — | **dihapus dari formulir** |

**Baris terakhir yang paling berguna.** Tanggal lahir ada di formulir karena contoh tutorialnya memilikinya. Tidak ada fitur yang memakainya. Data yang tidak dikumpulkan tidak bisa bocor.

**Kolom masa simpan** hanya berarti kalau ada tugas terjadwal yang benar-benar menghapusnya.`
    },
    {
      petunjuk: 'Lihat satu kata penghubung di Pasal 53. Bedanya "dan" dengan "dan/atau".',
      jawab: `Menurut ringkasan di situs Mahkamah Konstitusi, kata **"dan"** di Pasal 53 ayat (1) huruf b dimaknai menjadi **"dan/atau"**.

**Sebelumnya** pasal itu bisa dibaca bahwa ketiga kondisinya harus terpenuhi bersamaan:

- untuk kepentingan pelayanan publik
- kegiatan intinya butuh pemantauan teratur dan sistematis berskala besar
- kegiatan intinya memproses data spesifik berskala besar

**Dampaknya:** satu kondisi saja sudah cukup untuk mewajibkan penunjukan pejabat pelindungan data. Rumah sakit swasta, misalnya, memproses data kesehatan dalam jumlah besar. Dengan bacaan lama, ia bisa berdalih tidak memenuhi dua kondisi lainnya.

**Pelajaran untuk pengembang:** itu persis beda \`&&\` dan \`||\`. Saat menerjemahkan aturan menjadi kode, satu kata penghubung mengubah siapa yang terkena.`
    }
  ]
});

TOPICS.push({
  id: 'he-hki',
  judul: 'Hak Cipta, Paten & Merek Perangkat Lunak',
  kategori: 'hukum-etika',
  tag: ['hak cipta', 'program komputer', 'paten', 'merek', 'rahasia dagang', 'plagiarisme kode', 'UU 28/2014'],
  ringkas: 'Kode yang kamu tulis langsung dilindungi hak cipta tanpa didaftarkan, ide di baliknya tidak, dan nama aplikasimu baru aman setelah didaftarkan sebagai merek.',

  fungsi: `**Mengetahui bagian mana dari perangkat lunak yang milikmu, mana milik orang lain, dan bagaimana melindungi masing-masing.**

Terpakai di:

- **Memakai kode dari tutorial, Stack Overflow, atau GitHub** — kapan boleh, dan apa yang harus dicantumkan
- **Bekerja untuk klien atau perusahaan** — siapa pemegang hak cipta atas kode yang kamu tulis
- **Memberi nama aplikasi** — memastikan nama itu tidak sudah menjadi merek orang lain
- **Tugas kelompok dan skripsi** — membedakan terinspirasi, mengadaptasi, dan menyalin

Empat rezim perlindungan yang berbeda bisa menempel pada satu aplikasi: **hak cipta** untuk kodenya, **paten** untuk invensi teknisnya, **merek** untuk nama dan logonya, dan **rahasia dagang** untuk kode sumber atau algoritma yang sengaja tidak dibuka.`,

  feynman: {
    inti: `Hak cipta melindungi **cara kamu menulis**, bukan **apa yang kamu tulis tentangnya**. Ide "game ular yang memanjang setiap makan apel" milik semua orang. Kode spesifik yang mewujudkannya, baris demi baris, milik orang yang menulisnya, dan hak itu muncul **otomatis** begitu kodenya ditulis.

Karena itu mengganti nama variabel tidak membuat kode orang lain menjadi milikmu. Strukturnya, urutan langkahnya, dan pilihan-pilihan kecilnya tetap sama. Yang membuat kode menjadi milikmu adalah **menulisnya sendiri** dari pemahamanmu.`,
    istilah: [
      { awam: 'cara menulis yang dilindungi', teknis: 'ekspresi / ciptaan (Pasal 40 UU Hak Cipta)' },
      { awam: 'ide yang bebas dipakai siapa saja', teknis: 'ide, metode, konsep (Pasal 41, tidak dilindungi)' },
      { awam: 'muncul otomatis tanpa didaftar', teknis: 'prinsip deklaratif' },
      { awam: 'nama dan logo dagang', teknis: 'merek (UU 20/2016, wajib didaftarkan)' },
      { awam: 'resep rahasia yang tidak dibuka', teknis: 'rahasia dagang (UU 30/2000)' }
    ],
    uji: [
      'Kenapa ide game ular tidak dilindungi hak cipta, tetapi kode tutorialnya dilindungi?',
      'Kamu menulis aplikasi saat bekerja untuk klien tanpa kontrak tertulis. Siapa pemegang hak ciptanya menurut Pasal 36?',
      'Kenapa kemiripan kode naik menjadi 100% setelah nama variabel dinormalkan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menelusuri asal setiap bagian kode di satu proyekmu, mencantumkan sumber dengan benar, dan menulis klausul kepemilikan sederhana untuk proyek kelompok atau pesanan klien.',
    alat: ['Satu proyek lamamu', 'Riwayat git atau catatan pengerjaan', 'Pangkalan data merek DJKI (pdki-indonesia.dgip.go.id)'],
    langkah: [
      { judul: 'Tandai asal setiap berkas',
        isi: `Untuk setiap berkas atau fungsi besar, tulis salah satu: **tulis sendiri**, **diadaptasi dari** (sebut sumbernya), atau **disalin dari** (sebut sumber dan lisensinya).` },
      { judul: 'Cek lisensi sumber yang disalin atau diadaptasi',
        isi: `Kode di tutorial dan repositori publik tidak otomatis bebas dipakai. Kalau tidak ada lisensi, anggap semua hak dilindungi.

Potongan kode Stack Overflow dilisensikan Creative Commons BY-SA, sehingga mensyaratkan atribusi.` },
      { judul: 'Cantumkan sumber di kode dan README',
        isi: `Komentar singkat di atas bagian yang diadaptasi, misalnya \`// pola game loop diadaptasi dari tutorial X (tautan)\`, ditambah bagian "Sumber" di README.

Atribusi tidak menghapus kewajiban lisensi, tetapi tanpa atribusi kamu pasti melanggar.` },
      { judul: 'Tulis klausul kepemilikan untuk kerja kelompok atau pesanan',
        isi: `Dua kalimat sudah cukup untuk awal: siapa pemegang hak cipta, dan lisensi apa yang diberikan kepada anggota atau klien.

Tanpa perjanjian, Pasal 36 UU Hak Cipta menetapkan bahwa ciptaan dalam hubungan kerja atau pesanan dipegang oleh pembuatnya. Klien yang membayar mungkin terkejut.` },
      { judul: 'Cek nama aplikasi di pangkalan data merek',
        isi: `Sebelum mencetak logo atau mendaftarkan domain, cari namanya di pangkalan data DJKI pada kelas yang relevan, misalnya kelas 9 untuk perangkat lunak dan kelas 42 untuk jasa teknologi informasi.` }
    ],
    cek: [
      'Setiap berkas punya tanda asal: tulis sendiri, diadaptasi, atau disalin',
      'Setiap bagian yang disalin atau diadaptasi punya sumber dan lisensi yang jelas',
      'README memuat bagian sumber',
      'Proyek kelompok atau pesanan punya klausul kepemilikan tertulis'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — empat perlindungan untuk satu aplikasi',

  konsep: `
**Empat rezim, empat cara kerja**

| Rezim | Yang dilindungi | Cara memperoleh | Lama perlindungan |
|---|---|---|---|
| Hak cipta (UU 28/2014) | ekspresi: kode sumber, kode objek, antarmuka, dokumentasi | otomatis sejak diwujudkan | program komputer: 50 tahun sejak pertama kali diumumkan |
| Paten (UU 13/2016, diubah terakhir UU 65/2024) | invensi teknis yang baru, punya langkah inventif, dan bisa diterapkan di industri | wajib didaftarkan ke DJKI | 20 tahun; paten sederhana 10 tahun |
| Merek (UU 20/2016) | nama, logo, tanda pembeda barang atau jasa | wajib didaftarkan; yang lebih dulu mendaftar yang dilindungi | 10 tahun, bisa diperpanjang |
| Rahasia dagang (UU 30/2000) | informasi bernilai ekonomi yang dijaga kerahasiaannya | otomatis selama benar-benar dijaga rahasia | selama tetap rahasia |

**Hak cipta: otomatis, tetapi hanya untuk ekspresi**

Hak cipta lahir **otomatis** begitu ciptaan diwujudkan dalam bentuk nyata. Pencatatan ke DJKI tidak wajib (Pasal 64 ayat 2), tetapi berguna sebagai bukti awal kalau terjadi sengketa.

Program komputer termasuk ciptaan yang dilindungi (Pasal 40). Yang **tidak** dilindungi (Pasal 41) antara lain ide, prosedur, sistem, metode, konsep, prinsip, dan data, walaupun sudah diungkapkan. Algoritma quicksort tidak dilindungi. Implementasi quicksort yang kamu tulis dilindungi.

Hak cipta terdiri dari dua bagian:

- **Hak moral** (Pasal 5) — antara lain hak agar namamu dicantumkan dan karyamu tidak didistorsi. Hak ini melekat dan tidak bisa dijual.
- **Hak ekonomi** (Pasal 8 dan 9) — hak menggandakan, mendistribusikan, mengadaptasi, dan mendapat manfaat ekonomi. Hak ini bisa dialihkan atau dilisensikan.

Dua pasal yang langsung menyentuh pekerjaan programmer:

- **Pasal 36** — kecuali diperjanjikan lain, pencipta dan pemegang hak cipta atas ciptaan dalam hubungan kerja atau pesanan adalah **pihak yang membuatnya**. Kontrak kerja dan kontrak pesanan karena itu biasanya mengatur pengalihannya.
- **Pasal 45** — pengguna sah boleh membuat satu salinan atau adaptasi program komputer tanpa izin untuk penelitian dan pengembangan program itu, serta untuk arsip atau cadangan.

**Paten untuk perangkat lunak**

Undang-undang Paten mengecualikan program komputer dari pengertian invensi. Perubahan ketiga (UU 65/2024) menambahkan pengecualian atas pengecualian itu: **invensi yang diimplementasikan komputer**, yaitu solusi teknis yang dijalankan lewat program komputer, dapat dipatenkan. Untuk kode itu sendiri, perlindungan utamanya tetap hak cipta.

**Merek: siapa cepat dia dapat**

Nama aplikasi yang belum didaftarkan tidak terlindungi sebagai merek. Indonesia memakai sistem **first to file**. Orang lain yang lebih dulu mendaftarkan nama yang sama di kelas yang sama bisa menghalangimu memakainya.

**Plagiarisme dan pelanggaran hak cipta tidak sama**

Plagiarisme adalah persoalan **integritas akademik**: mengaku karya orang lain sebagai karyamu. Pelanggaran hak cipta adalah persoalan **hukum**: memakai karya tanpa izin pemiliknya. Menyalin kode berlisensi MIT dengan menyebut sumbernya tidak melanggar hak cipta, tetapi tetap plagiarisme kalau kamu mengakuinya sebagai buatanmu di tugas.
`,

  logicSyntax: [
    {
      bahasa: 'java',
      kode: String.raw`// ASLI
int total = 0;
for (int i = 0; i < nilai.length; i++) {
    if (nilai[i] >= 60) { total = total + nilai[i]; }
}

// "DIUBAH" -- hanya nama yang diganti, ekspresinya sama
int jumlah = 0;
for (int k = 0; k < skor.length; k++) {
    if (skor[k] >= 60) { jumlah = jumlah + skor[k]; }
}

// DITULIS SENDIRI -- tujuan sama, ekspresi berbeda
int lulus = 0, n = 0;
for (int s : skor) {
    n++;
    lulus += (s >= 60) ? s : 0;
}`,
      penjelasan: `
Ketiga potongan menyelesaikan masalah yang sama: menjumlah nilai yang lulus. **Masalahnya tidak dilindungi siapa pun.** Yang dilindungi adalah cara menuliskannya.

Potongan kedua hanya mengganti nama. Urutan perintah, bentuk perulangan, cara menulis penjumlahan, bahkan tanda kurung kurawal di baris yang sama, semuanya sama. Detektor kemiripan yang menormalkan nama variabel akan melihatnya **identik**, dan begitu juga dosen yang membacanya.

Potongan ketiga memakai for-each, operator ternary, dan penghitung terpisah. Tujuannya sama, ekspresinya berbeda. Itulah yang terjadi kalau kamu memahami sebuah tutorial, menutupnya, lalu menulis ulang dari pemahamanmu sendiri.

Contoh kode di bawah mengukur ketiganya dengan kemiripan 3-gram token. Hasilnya, potongan yang diganti namanya hanya 22% mirip kalau dibandingkan apa adanya, tetapi 100% setelah dinormalkan.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Mengganti nama variabel tidak membuat kode
# menjadi karya baru (kode REKAAN untuk latihan)
# ============================================
import re

ASLI = """
int total = 0;
for (int i = 0; i < nilai.length; i++) {
    if (nilai[i] >= 60) { total = total + nilai[i]; }
}
return total / nilai.length;
"""

GANTI_NAMA = """
int jumlah = 0;
for (int k = 0; k < skor.length; k++) {
    if (skor[k] >= 60) { jumlah = jumlah + skor[k]; }
}
return jumlah / skor.length;
"""

TULIS_SENDIRI = """
int lulus = 0, n = 0;
for (int s : skor) {
    n++;
    lulus += (s >= 60) ? s : 0;
}
return n == 0 ? 0 : lulus / n;
"""

KATA_KUNCI = {"int", "for", "if", "return", "length"}


def token(kode, normal):
    hasil = []
    for t in re.findall(r"[A-Za-z_]\w*|\d+|\S", kode):
        if normal and t not in KATA_KUNCI:
            if t[0].isalpha() or t[0] == "_":
                t = "ID"
            elif t.isdigit():
                t = "ANGKA"
        hasil.append(t)
    return hasil


def kemiripan(a, b, normal, n=3):
    ta, tb = token(a, normal), token(b, normal)
    ga = {tuple(ta[i:i + n]) for i in range(len(ta) - n + 1)}
    gb = {tuple(tb[i:i + n]) for i in range(len(tb) - n + 1)}
    return len(ga & gb) / len(ga | gb)


print(f"{'pembanding':<22}{'apa adanya':>12}{'dinormalkan':>13}")
for nama, kode in (("ganti nama variabel", GANTI_NAMA),
                   ("ditulis sendiri", TULIS_SENDIRI)):
    mentah = kemiripan(ASLI, kode, normal=False)
    norm = kemiripan(ASLI, kode, normal=True)
    print(f"{nama:<22}{mentah:>11.0%}{norm:>13.0%}")`
  },

  output: `pembanding              apa adanya  dinormalkan
ganti nama variabel           22%         100%
ditulis sendiri                7%          19%`,

  proyek: [
    {
      nama: 'Game ular dengan Java Swing (proyek mata kuliah PBO)',
      isi: `Bagian GamePanel di game ular kami mengikuti pola kode tutorial game ular Java yang banyak beredar, sedangkan menu dan perpindahan layar dengan CardLayout adalah tambahan sendiri. Secara hukum, ini contoh yang bagus untuk memisahkan ide dan ekspresi:

- **Ide** game ular, aturan memanjang setelah makan, dan mati saat menabrak dinding tidak dilindungi siapa pun. Siapa saja boleh membuat game ular.
- **Ekspresi** kode tutorial, yaitu susunan kelas, nama konstanta, dan urutan langkah di game loop-nya, dilindungi hak cipta pembuat tutorial.
- **Menu dan CardLayout** adalah ekspresi sendiri dan milik penulisnya.

Langkah yang tepat untuk tugas seperti ini adalah menyebut sumber tutorialnya di README dan di komentar GamePanel, lalu menandai bagian mana yang ditulis sendiri. Kalau game ini ingin dipublikasikan atau dijual, periksa juga lisensi kode tutorialnya. Tanpa lisensi, bagian GamePanel sebaiknya ditulis ulang dari pemahaman sendiri.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap kode di internet bebas dipakai karena bisa dilihat siapa saja.',
      kenapa: 'Hak cipta muncul otomatis. Kode yang dipublikasikan tanpa lisensi tetap dilindungi penuh, dan terlihat tidak sama dengan boleh dipakai.',
      benar: 'Cari berkas LICENSE atau keterangan lisensinya. Kalau tidak ada, minta izin atau tulis sendiri dari pemahamanmu.'
    },
    {
      salah: 'Mengganti nama variabel dan urutan beberapa baris lalu menganggap kodenya sudah berbeda.',
      kenapa: 'Struktur dan urutan langkah tetap sama, sehingga detektor kemiripan dan pembaca manusia tetap mengenalinya sebagai salinan.',
      benar: 'Pahami cara kerjanya, tutup sumbernya, lalu tulis ulang. Kalau memang menyalin, sebut sumbernya.'
    },
    {
      salah: 'Mengira klien otomatis memiliki hak cipta atas aplikasi yang dibayarnya.',
      kenapa: 'Pasal 36 UU Hak Cipta menetapkan bahwa, kecuali diperjanjikan lain, pemegang hak cipta atas ciptaan pesanan adalah pihak yang membuatnya.',
      benar: 'Tuliskan di kontrak siapa pemegang hak ciptanya, atau lisensi apa yang diberikan kepada klien.'
    },
    {
      salah: 'Mendaftarkan hak cipta tetapi tidak mendaftarkan merek untuk nama aplikasi.',
      kenapa: 'Hak cipta melindungi kode, bukan nama dagang. Merek baru dilindungi setelah didaftarkan, dan Indonesia memakai sistem first to file.',
      benar: 'Cek dan daftarkan nama aplikasi sebagai merek di kelas yang relevan sebelum promosi besar-besaran.'
    },
    {
      salah: 'Menyamakan plagiarisme dengan pelanggaran hak cipta.',
      kenapa: 'Menyalin kode berlisensi bebas tidak melanggar hak cipta, tetapi mengakuinya sebagai buatan sendiri tetap plagiarisme. Sebaliknya, menyebut sumber tidak membuat pemakaian tanpa izin menjadi legal.',
      benar: 'Penuhi keduanya: pastikan lisensinya mengizinkan, dan sebut sumbernya.'
    }
  ],

  analogi: `Bayangkan **resep rendang**.

Ide memasak daging dengan santan dan rempah sampai kering adalah **milik semua orang**. Tidak ada yang bisa melarangmu memasak rendang.

Tetapi **buku resep** yang ditulis seorang koki, dengan susunan kalimat, urutan langkah, catatan, dan fotonya, adalah ciptaannya. Kalau kamu memfotokopi buku itu lalu mengganti kata "daging" menjadi "sapi" di setiap halaman, isinya tetap buku orang itu. Itulah **hak cipta**.

Kalau koki itu menemukan **mesin pengaduk** yang membuat rendang matang dua kali lebih cepat, mesinnya bisa dipatenkan, tetapi harus didaftarkan dulu. Itulah **paten**.

Nama restorannya, "Rendang Bu Ani", dilindungi kalau didaftarkan. Kalau tidak, restoran lain bisa mendaftarkan nama itu lebih dulu. Itulah **merek**.

Dan **takaran rempah** yang tidak pernah ditulis di buku dan hanya diketahui keluarganya? Itu **rahasia dagang**, dilindungi selama mereka benar-benar menjaganya tetap rahasia.`,

  latihan: [
    'Sebutkan empat rezim perlindungan yang bisa menempel pada satu aplikasi, beserta cara memperoleh dan lama perlindungannya.',
    'Jelaskan beda ide dan ekspresi dengan contoh algoritma sorting.',
    'Apa isi Pasal 36 UU Hak Cipta, dan kenapa penting bagi freelancer?',
    'Pada contoh kode, kenapa kemiripan "ditulis sendiri" tetap 19% setelah dinormalkan, bukan 0%?',
    'Tandai asal setiap berkas di salah satu proyekmu: tulis sendiri, diadaptasi, atau disalin. Tulis bagian "Sumber" untuk README-nya.',
    'Bedakan plagiarisme dan pelanggaran hak cipta. Beri satu contoh yang plagiat tetapi tidak melanggar hak cipta.'
  ],
  kunci: [
    {
      petunjuk: 'Yang dua otomatis, yang dua harus didaftarkan.',
      jawab: `| Rezim | Yang dilindungi di aplikasimu | Cara memperoleh | Lama |
|---|---|---|---|
| **Hak cipta** | kode, tampilan, dokumentasi | otomatis | 50 tahun sejak diumumkan, untuk program komputer |
| **Paten** | cara kerja teknis yang baru | didaftarkan | 20 tahun, atau 10 tahun untuk paten sederhana |
| **Merek** | nama dan logonya | didaftarkan | 10 tahun, bisa diperpanjang |
| **Rahasia dagang** | rumus harga, data pelatihan | otomatis, selama dijaga | selama tetap rahasia |

**Yang saling bertentangan:** paten dan rahasia dagang. Paten mengharuskan caranya **dibuka** kepada umum. Rahasia dagang hilang begitu caranya diketahui umum. Untuk satu hal yang sama, kamu harus memilih.

**Urutan yang masuk akal untuk aplikasi mahasiswa:** hak cipta sudah ada dengan sendirinya. Kalau aplikasinya akan dijual, dahulukan pendaftaran mereknya.`
    },
    {
      petunjuk: 'Langkah quicksort bisa diceritakan. Baris kode yang kamu tulis untuk menjalankannya tidak sama dengan milik orang lain.',
      jawab: `- **Ide, tidak dilindungi:** "pilih satu unsur, pisahkan yang lebih kecil dan yang lebih besar, lalu ulangi pada kedua bagian"
- **Ekspresi, dilindungi:** baris-baris kode yang kamu tulis untuk melakukannya

**Akibatnya:**

- Kamu boleh membaca kode quicksort orang, memahaminya, menutupnya, lalu menulis sendiri
- Kamu tidak boleh menyalin kodenya lalu mengganti nama variabelnya

**Kenapa hukumnya begitu:** kalau ide ikut dilindungi, orang pertama yang menulis quicksort bisa melarang semua orang mengurutkan dengan cara itu.

**Daerah abu-abunya:** kalau hanya ada satu cara wajar untuk menulis sesuatu, misalnya tiga baris menukar dua variabel, kemiripannya tidak berarti apa-apa.`
    },
    {
      petunjuk: 'Kalau kontraknya tidak mengatur apa-apa, siapa yang memegang hak ciptanya?',
      jawab: `**Kecuali diperjanjikan lain, hak ciptanya ada pada yang membuat**, termasuk untuk ciptaan dalam hubungan kerja atau pesanan.

**Kenapa penting bagi pekerja lepas:**

- Kalau kontraknya diam, kodenya **tetap milikmu**. Kliennya memperoleh hak memakainya, dan bukan otomatis hak menjualnya kembali
- Klien yang paham akan meminta pasal **pengalihan hak**. Itu wajar, dan sebaiknya tercermin di harganya
- Kalau haknya dialihkan seluruhnya, kamu tidak boleh memakai lagi potongan kodenya di proyek berikutnya. Karena itu minta pengecualian untuk pustaka umum yang sudah kamu miliki sebelumnya

**Hak moral tetap padamu.** Yang bisa dialihkan hanya hak ekonominya.

Untuk kontrak bernilai besar, mintalah orang yang paham hukum membacanya.`
    },
    {
      petunjuk: 'Setelah semua nama menjadi ID, potongan apa yang pasti ada di setiap perulangan?',
      jawab: `Karena setelah nama diganti \`ID\` dan angka diganti \`ANGKA\`, yang tersisa adalah **bentuk umum bahasanya**. Setiap program yang menjumlahkan nilai pasti memilikinya.`,
      bahasa: 'python',
      kode: `import re
ASLI = "int total = 0; for (int i = 0; i < nilai.length; i++) { if (nilai[i] >= 60) { total = total + nilai[i]; } } return total / nilai.length;"
SENDIRI = "int lulus = 0, n = 0; for (int s : skor) { n++; lulus += (s >= 60) ? s : 0; } return n == 0 ? 0 : lulus / n;"
KUNCI = {"int", "for", "if", "return", "length"}
def potongan(kode):
    t = [x if x in KUNCI or not (x[0].isalnum() or x[0] == "_") else ("ANGKA" if x.isdigit() else "ID")
         for x in re.findall(r"[A-Za-z_]\\w*|\\d+|\\S", kode)]
    return {tuple(t[i:i + 3]) for i in range(len(t) - 2)}
a, b = potongan(ASLI), potongan(SENDIRI)
print(f"{len(a & b)} dari {len(a | b)} = {len(a & b) / len(a | b):.0%}")
for p in sorted(a & b): print("  ", " ".join(p))`,
      keluaran: `14 dari 74 = 19%
   ( int ID
   ) { ID
   ; ID +
   ; for (
   = ANGKA )
   = ANGKA ;
   > = ANGKA
   ANGKA ; for
   ID + +
   ID / ID
   ID = ANGKA
   for ( int
   int ID =
   } return ID`,
      catatan: `Tidak ada satu pun yang menunjukkan penyalinan. Semuanya sekadar cara C dan Java menulis penugasan, perbandingan, dan perulangan.

**Pelajarannya:** angka kemiripan harus dibandingkan dengan **dasarnya**. Dua tugas yang soalnya sama memang akan mirip. Yang mencurigakan adalah pasangan yang jauh di atas pasangan lain di kelas yang sama.`
    },
    {
      petunjuk: 'Untuk setiap berkas, tanyakan: kalau dihapus, bisakah aku menulisnya lagi tanpa melihat?',
      jawab: `**Contoh tabel dan bagian README-nya** (rekaan):

| Berkas | Asal | Keterangan |
|---|---|---|
| \`src/keranjang.php\` | tulis sendiri | |
| \`src/unggah.php\` | diadaptasi | dari dokumentasi PHP, ditambah pemeriksaan jenis berkas |
| \`css/reset.css\` | disalin | berlisensi MIT |
| \`img/latar.jpg\` | disalin | foto berlisensi CC BY |`,
      bahasa: 'teks',
      kode: `## Sumber
- Proses unggah berkas diadaptasi dari contoh di dokumentasi PHP (php.net), bagian "Handling file uploads".
- css/reset.css: <nama pustaka> oleh <pembuat>, lisensi MIT. Teks lisensinya ada di LICENSES/reset.txt.
- img/latar.jpg: foto oleh <nama>, CC BY 4.0, dipotong menjadi 1200 x 600.
- Sebagian fungsi di src/laporan.php ditulis dengan bantuan alat AI, lalu diperiksa dan diuji.`,
      catatan: `**Yang paling sering lupa disebut:** gambar, fon, dan kode dari jawaban forum. Kode di Stack Overflow juga punya lisensi, dan lisensinya meminta sumbernya disebut.`
    },
    {
      petunjuk: 'Yang satu urusan kejujuran, yang lain urusan izin. Cari karya yang tidak butuh izin, tetapi tetap bukan buatanmu.',
      jawab: `| | Plagiarisme | Pelanggaran hak cipta |
|---|---|---|
| Persoalannya | mengaku karya orang lain sebagai karyamu | memakai tanpa izin pemiliknya |
| Aturannya | akademik | hukum |
| Selesai dengan | menyebut sumber | mendapat izin |

**Plagiat tetapi tidak melanggar hak cipta:** mengumpulkan sebagai tulisan sendiri sebuah esai dari tahun 1890 yang masa perlindungannya sudah habis. Tidak ada yang bisa menggugat, tetapi kamu tetap berbohong tentang siapa penulisnya.

**Kebalikannya, melanggar hak cipta tetapi tidak plagiat:** mengunggah seluruh buku teks ke internet, lengkap dengan nama penulisnya. Kamu jujur tentang sumbernya, dan tetap tidak punya izin.

"Sudah kucantumkan sumbernya" hanya menjawab satu dari dua persoalan itu.`
    }
  ]
});

TOPICS.push({
  id: 'he-lisensi',
  judul: 'Lisensi Perangkat Lunak & Open Source',
  kategori: 'hukum-etika',
  tag: ['lisensi', 'open source', 'MIT', 'Apache-2.0', 'GPL', 'copyleft', 'SPDX', 'kepatuhan lisensi'],
  ringkas: 'Lisensi adalah izin tertulis yang mengubah "semua hak dilindungi" menjadi "boleh dipakai dengan syarat", dan syarat itu ikut terbawa ketika kamu mendistribusikan programmu.',

  fungsi: `**Memastikan setiap pustaka yang kamu pakai boleh dipakai dengan cara kamu memakainya, dan memilih lisensi yang tepat untuk karyamu sendiri.**

Terpakai di:

- **Menambah dependensi** — npm, Maven, pip, dan Composer menarik puluhan pustaka dengan lisensinya masing-masing
- **Merilis aplikasi** — APK, JAR, atau installer yang membawa pustaka orang lain di dalamnya
- **Membuka kode di GitHub** — repositori publik tanpa lisensi tetap tidak boleh dipakai ulang orang lain
- **Proyek klien** — klien bisa menolak pustaka copyleft kalau aplikasinya akan dijual tertutup

Pertanyaan kuncinya hampir selalu sama: **apakah programnya didistribusikan?** Sebagian besar kewajiban lisensi baru berlaku ketika salinan program diberikan kepada orang lain.`,

  feynman: {
    inti: `Tanpa lisensi, kode orang lain seperti **rumah yang terkunci**. Kamu bisa melihatnya dari luar, tetapi tidak boleh masuk. Lisensi adalah **kunci beserta syarat pemakaiannya**.

Ada dua keluarga besar. **Lisensi permisif** (MIT, BSD, Apache) berkata: "pakai sesukamu, asal sebut namaku." **Lisensi copyleft** (GPL) berkata: "pakai sesukamu, tetapi kalau kamu membagikan hasilnya, kamu juga harus membagikan kodenya dengan syarat yang sama." Copyleft menular ke program yang menggabungkannya, permisif tidak.`,
    istilah: [
      { awam: 'kunci beserta syaratnya', teknis: 'lisensi perangkat lunak' },
      { awam: '"asal sebut namaku"', teknis: 'lisensi permisif (MIT, BSD, Apache-2.0)' },
      { awam: '"bagikan dengan syarat yang sama"', teknis: 'copyleft (GPL, AGPL)' },
      { awam: 'copyleft yang hanya menular per berkas atau per pustaka', teknis: 'weak copyleft (LGPL, MPL, EPL)' },
      { awam: 'kode pengenal lisensi', teknis: 'SPDX identifier, misalnya Apache-2.0' }
    ],
    uji: [
      'Kenapa repositori publik tanpa berkas LICENSE tidak boleh dipakai ulang orang lain?',
      'Kapan kewajiban GPL berlaku untuk aplikasi web yang hanya berjalan di servermu sendiri?',
      'Apa yang wajib disertakan saat membagikan JAR yang berisi pustaka Apache-2.0?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat daftar lisensi semua dependensi satu proyek, menandai konflik, dan menambahkan berkas lisensi serta atribusi yang dibutuhkan sebelum rilis.',
    alat: ['Satu proyek dengan pengelola paket (Maven, npm, pip, atau Composer)', 'Perintah daftar dependensi pengelola paketnya', 'Teks lisensi dari spdx.org/licenses'],
    langkah: [
      { judul: 'Keluarkan daftar dependensi lengkap',
        isi: `Termasuk dependensi tidak langsung. Contohnya \`mvn dependency:tree\`, \`npm ls --all\`, atau \`pip list\` lalu \`pip show nama\`.

Dependensi tidak langsung sering lebih banyak daripada yang kamu tulis sendiri di berkas konfigurasi.` },
      { judul: 'Catat lisensi dan lingkup setiap dependensi',
        isi: `Pakai kode SPDX (MIT, Apache-2.0, GPL-3.0-only, dan seterusnya). Catat juga lingkupnya: ikut dirilis, atau hanya untuk uji dan build.

Dependensi khusus uji seperti JUnit tidak ikut dalam program yang kamu bagikan.` },
      { judul: 'Tentukan model distribusinya',
        isi: `Apakah programnya dibagikan sebagai berkas (APK, JAR, installer), hanya berjalan di server, atau dipakai sendiri?

Jawabannya menentukan kewajiban mana yang aktif. Ingat bahwa AGPL juga berlaku untuk layanan yang diakses lewat jaringan.` },
      { judul: 'Tandai konflik',
        isi: `Pustaka GPL di program tertutup yang dibagikan, atau Apache-2.0 di proyek GPL-2.0-only, adalah konflik. Pilihannya mengganti pustaka, mengubah lisensi proyek, atau meminta lisensi lain dari pemiliknya.` },
      { judul: 'Siapkan berkas kepatuhan',
        isi: `Berkas \`LICENSE\` untuk proyekmu sendiri, dan berkas \`THIRD-PARTY-NOTICES\` berisi nama, versi, lisensi, dan teks lisensi setiap dependensi. Untuk Apache-2.0, sertakan juga isi berkas \`NOTICE\` dari pustaka itu.` },
      { judul: 'Pilih lisensi untuk karyamu sendiri',
        isi: `MIT kalau kamu ingin orang bebas memakai dengan syarat minimal. Apache-2.0 kalau ingin sama bebasnya ditambah lisensi paten yang tegas. GPL-3.0 kalau ingin turunannya tetap terbuka. Untuk catatan dan materi tulisan, lisensi Creative Commons lebih cocok daripada lisensi perangkat lunak.` }
    ],
    cek: [
      'Semua dependensi, termasuk yang tidak langsung, punya kode lisensi SPDX',
      'Lingkup setiap dependensi tercatat: rilis atau uji',
      'Tidak ada pustaka GPL atau AGPL di program tertutup yang didistribusikan',
      'Program yang dirilis membawa LICENSE dan daftar atribusi pihak ketiga'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — permisif, copyleft, dan kapan kewajiban berlaku',

  konsep: `
**Tanpa lisensi berarti semua hak dilindungi**

Hak cipta muncul otomatis (lihat topik Hak Cipta). Kode di GitHub tanpa berkas LICENSE **tidak** otomatis open source. Orang lain boleh melihatnya, tetapi tidak boleh menyalin, mengubah, atau membagikannya tanpa izin.

UU Hak Cipta mendefinisikan lisensi sebagai **izin tertulis** dari pemegang hak cipta kepada pihak lain untuk melaksanakan hak ekonomi atas ciptaannya dengan syarat tertentu. Berkas LICENSE adalah izin tertulis itu.

**Peta lisensi yang paling sering ditemui**

| Lisensi | Keluarga | Kewajiban utama saat mendistribusikan |
|---|---|---|
| MIT | permisif | sertakan pemberitahuan hak cipta dan teks lisensi |
| BSD-3-Clause | permisif | seperti MIT, ditambah larangan memakai nama pembuat untuk promosi |
| Apache-2.0 | permisif | sertakan LICENSE dan NOTICE, tandai berkas yang diubah; memberi lisensi paten |
| LGPL-2.1 / 3.0 | weak copyleft | perubahan pada pustakanya dibuka; pengguna harus bisa mengganti pustaka itu |
| MPL-2.0 | weak copyleft | berkas MPL yang diubah tetap MPL dan kodenya dibuka |
| EPL-2.0 | weak copyleft | modul EPL yang diubah tetap EPL dan kodenya dibuka |
| GPL-2.0 / 3.0 | copyleft kuat | seluruh program gabungan yang dibagikan ikut GPL, kode sumbernya diberikan |
| AGPL-3.0 | copyleft kuat + jaringan | seperti GPL-3.0, juga untuk pengguna yang mengakses lewat jaringan |

**Distribusi adalah pemicunya**

GPL mengikat ketika kamu **memberikan salinan program** kepada orang lain. Aplikasi web yang hanya berjalan di servermu tidak memberikan salinan apa pun kepada pengunjung, jadi kewajiban GPL tidak aktif. Celah inilah yang ditutup AGPL: pengguna yang berinteraksi lewat jaringan juga berhak atas kode sumbernya.

Untuk aplikasi Android, desktop, atau JAR yang dikirim ke orang lain, distribusi jelas terjadi.

**Kompatibilitas**

Dua lisensi **kompatibel** kalau kodenya boleh digabung menjadi satu program tanpa melanggar salah satunya. Beberapa yang sering menjebak:

- **Permisif ke mana saja** — MIT dan BSD bisa masuk ke proyek berlisensi apa pun
- **Apache-2.0 ke GPL-3.0** — boleh, satu arah
- **Apache-2.0 ke GPL-2.0-only** — **tidak kompatibel** menurut Free Software Foundation, karena syarat paten Apache tidak ada di GPLv2
- **GPL ke proyek tertutup yang didistribusikan** — tidak boleh, kecuali seluruh program dibuka dengan GPL

**Kode SPDX**

Tulis lisensi dengan kode SPDX yang baku, misalnya \`Apache-2.0\` atau \`GPL-3.0-or-later\`, bukan "Apache" atau "GPL". Kata "GPL" saja tidak jelas karena GPL-2.0-only dan GPL-3.0 tidak kompatibel satu sama lain.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# URUTAN PERTANYAAN SEBELUM MEMAKAI SEBUAH PUSTAKA
#
# 1. Apa lisensinya?         -> kode SPDX, bukan tebakan
# 2. Lingkupnya?             -> hanya uji/build = tidak ikut dirilis
# 3. Program didistribusikan? -> APK/JAR/installer = YA
#                               hanya di server     = TIDAK
#                               (kecuali AGPL)
# 4. Lisensi proyekku apa?   -> tertutup, MIT, GPL-3.0, ...
# 5. Kompatibel?
#      permisif              -> hampir selalu ya, sertakan atribusi
#      weak copyleft         -> ya, dengan syarat per berkas/pustaka
#      GPL/AGPL + tertutup   -> TIDAK
#      Apache + GPL-2.0-only -> TIDAK
`,
      penjelasan: `
Urutan ini menyaring sebagian besar kasus sebelum kamu perlu membaca teks lisensi panjang.

Pertanyaan kedua sering terlupa. JUnit berlisensi EPL-2.0, tetapi karena hanya dipakai saat pengujian, ia tidak ikut di JAR yang kamu bagikan. Kewajiban distribusinya tidak aktif.

Pertanyaan ketiga paling menentukan untuk copyleft. Pustaka GPL di aplikasi web yang hanya berjalan di servermu tidak mewajibkan kamu membuka kode, tetapi pustaka yang sama di aplikasi Android yang kamu unggah ke toko aplikasi mewajibkannya.

Contoh kode di bawah menerapkan urutan ini secara sederhana. Aturannya sengaja dipersingkat untuk latihan. Untuk keputusan sungguhan, baca teks lisensinya atau tanyakan ke pihak yang paham hukum.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Memeriksa lisensi dependensi sebelum rilis
# (aturan DISEDERHANAKAN untuk latihan,
#  bukan nasihat hukum)
# ============================================

PERMISIF = {"MIT", "BSD-3-Clause", "Apache-2.0"}

KEWAJIBAN = {
    "MIT":          "sertakan teks lisensi & hak cipta",
    "BSD-3-Clause": "sertakan teks lisensi; jangan pakai nama pembuat untuk promosi",
    "Apache-2.0":   "sertakan LICENSE + NOTICE; tandai berkas yang diubah",
    "LGPL-2.1":     "tautkan dinamis; izinkan pengguna mengganti pustakanya",
    "EPL-2.0":      "berkas EPL yang diubah tetap EPL & kodenya dibuka",
    "GPL-3.0":      "seluruh program yang didistribusikan ikut GPL-3.0",
    "AGPL-3.0":     "seperti GPL-3.0, juga berlaku untuk layanan lewat jaringan",
}


def cek(lisensi_proyek, dep, lingkup):
    if lingkup == "test":
        return "aman", "hanya dipakai saat uji, tidak ikut didistribusikan"
    if dep in PERMISIF:
        if dep == "Apache-2.0" and lisensi_proyek == "GPL-2.0-only":
            return "KONFLIK", "Apache-2.0 tidak cocok dengan GPL-2.0-only"
        return "aman", KEWAJIBAN[dep]
    if dep in ("LGPL-2.1", "EPL-2.0"):
        return "aman bersyarat", KEWAJIBAN[dep]
    if dep in ("GPL-3.0", "AGPL-3.0"):
        if lisensi_proyek in ("GPL-3.0", "AGPL-3.0"):
            return "aman", KEWAJIBAN[dep]
        return "KONFLIK", KEWAJIBAN[dep]
    return "PERIKSA", "lisensi tidak dikenal"


def laporan(judul, lisensi_proyek, deps):
    print(f"--- {judul} (lisensi proyek: {lisensi_proyek}) ---")
    konflik = 0
    for nama, lis, lingkup in deps:
        status, catatan = cek(lisensi_proyek, lis, lingkup)
        konflik += status == "KONFLIK"
        print(f"{nama:<22}{lis:<14}{status:<15}{catatan}")
    print("siap rilis" if not konflik else f"TAHAN RILIS: {konflik} konflik")
    print()


laporan("klien Java jar-with-dependencies", "tertutup", [
    ("mongodb-driver-sync", "Apache-2.0", "rilis"),
    ("opencsv",             "Apache-2.0", "rilis"),
    ("junit-jupiter-api",   "EPL-2.0",    "test"),
])

laporan("aplikasi desktop tertutup", "tertutup", [
    ("pustaka-csv-z",       "BSD-3-Clause", "rilis"),
    ("pustaka-grafik-x",    "GPL-3.0",      "rilis"),
])

laporan("proyek lama berlisensi GPL-2.0-only", "GPL-2.0-only", [
    ("pustaka-json-y",      "Apache-2.0", "rilis"),
])`
  },

  output: `--- klien Java jar-with-dependencies (lisensi proyek: tertutup) ---
mongodb-driver-sync   Apache-2.0    aman           sertakan LICENSE + NOTICE; tandai berkas yang diubah
opencsv               Apache-2.0    aman           sertakan LICENSE + NOTICE; tandai berkas yang diubah
junit-jupiter-api     EPL-2.0       aman           hanya dipakai saat uji, tidak ikut didistribusikan
siap rilis

--- aplikasi desktop tertutup (lisensi proyek: tertutup) ---
pustaka-csv-z         BSD-3-Clause  aman           sertakan teks lisensi; jangan pakai nama pembuat untuk promosi
pustaka-grafik-x      GPL-3.0       KONFLIK        seluruh program yang didistribusikan ikut GPL-3.0
TAHAN RILIS: 1 konflik

--- proyek lama berlisensi GPL-2.0-only (lisensi proyek: GPL-2.0-only) ---
pustaka-json-y        Apache-2.0    KONFLIK        Apache-2.0 tidak cocok dengan GPL-2.0-only
TAHAN RILIS: 1 konflik`,

  proyek: [
    {
      nama: 'UAS Sistem Operasi, klien Java untuk replica set MongoDB',
      isi: `Klien Java di UAS Sistem Operasi kami dibangun dengan Maven dan dibungkus menjadi \`my-app-1.0-SNAPSHOT-jar-with-dependencies.jar\`. Artinya, pustaka pihak ketiga ikut masuk ke dalam satu JAR. Dari \`pom.xml\`-nya:

| Dependensi | Lisensi | Lingkup |
|---|---|---|
| mongodb-driver-sync 4.11.0 | Apache-2.0 | ikut dirilis |
| opencsv 5.7.1 | Apache-2.0 | ikut dirilis |
| junit-jupiter-api | EPL-2.0 | hanya uji |

Tidak ada konflik, seperti hasil baris pertama contoh kode. Tetapi kalau JAR itu dibagikan ke orang lain, Apache-2.0 mewajibkan teks lisensinya dan isi berkas NOTICE kedua pustaka ikut disertakan. Plugin \`maven-assembly-plugin\` tidak menjamin hal ini, karena berkas LICENSE dan NOTICE dari beberapa pustaka bisa saling menimpa saat dibongkar ke dalam satu JAR. Untuk tugas yang hanya dijalankan di laptop sendiri, kewajiban itu belum aktif.`
    },
    {
      nama: 'Situs catatan kuliah ini',
      isi: `Repositori publik situs catatan ini **belum punya berkas LICENSE**. Secara hukum, itu berarti semua hak dilindungi. Orang lain boleh membaca catatannya di GitHub Pages, tetapi tidak boleh menyalin atau memakai ulang materi maupun kodenya tanpa izin, walaupun repositorinya terbuka.

Kalau pemiliknya ingin catatan ini bisa dipakai ulang, satu pilihan yang lazim adalah dua lisensi: Creative Commons BY 4.0 untuk isi materi, dan MIT untuk kode JavaScript dan CSS-nya. Kalau ingin tetap tertutup untuk dipakai ulang, keadaan sekarang sudah sesuai. Ini keputusan pemilik repositori, bukan hal teknis.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap repositori publik di GitHub otomatis open source.',
      kenapa: 'Tanpa berkas lisensi, hak cipta berlaku penuh. Publik hanya berarti bisa dilihat, bukan boleh dipakai ulang.',
      benar: 'Tambahkan berkas LICENSE kalau ingin orang lain boleh memakai karyamu, dan periksa lisensi repositori orang lain sebelum menyalin.'
    },
    {
      salah: 'Menulis "lisensi: GPL" tanpa versi.',
      kenapa: 'GPL-2.0-only dan GPL-3.0 tidak kompatibel satu sama lain, dan kewajibannya berbeda. Tanpa versi, orang lain tidak bisa menentukan apakah kodemu boleh digabung dengan kodenya.',
      benar: 'Pakai kode SPDX lengkap, misalnya GPL-3.0-only atau GPL-3.0-or-later.'
    },
    {
      salah: 'Hanya memeriksa lisensi dependensi langsung.',
      kenapa: 'Satu dependensi bisa menarik belasan dependensi tidak langsung dengan lisensi berbeda, termasuk yang copyleft.',
      benar: 'Keluarkan pohon dependensi lengkap dengan perintah pengelola paket, lalu periksa semuanya.'
    },
    {
      salah: 'Mengira semua kewajiban lisensi berlaku begitu pustaka dipakai.',
      kenapa: 'Sebagian besar kewajiban, termasuk GPL, baru aktif ketika program didistribusikan. Pustaka khusus uji juga tidak ikut didistribusikan.',
      benar: 'Catat lingkup dan model distribusi sebelum menyimpulkan ada konflik. Perhatikan pengecualiannya: AGPL juga berlaku untuk layanan jaringan.'
    },
    {
      salah: 'Memakai lisensi perangkat lunak untuk catatan, artikel, atau gambar.',
      kenapa: 'Lisensi seperti MIT dan GPL ditulis untuk kode, dengan istilah seperti kode sumber dan biner yang tidak cocok untuk tulisan.',
      benar: 'Pakai lisensi Creative Commons untuk materi tulisan dan media, dan lisensi perangkat lunak untuk kodenya.'
    }
  ],

  analogi: `Bayangkan kamu meminjam **foto** dari teman untuk dipakai di poster acara.

- Teman pertama berkata: *"Pakai saja, cantumkan namaku di pojok."* Itulah **MIT**. Poster boleh kamu jual, cetak, atau ubah warnanya, asal namanya tercantum.
- Teman kedua berkata hal yang sama, lalu menambahkan *"dan aku tidak akan menuntutmu soal hak paten kamera yang kupakai."* Itulah **Apache-2.0**.
- Teman ketiga berkata: *"Boleh, tetapi kalau kamu membagikan posternya, berkas desainnya juga harus kamu bagikan dengan syarat yang sama."* Itulah **GPL**. Kalau kamu ingin menjual poster tanpa membuka berkas desainnya, jangan pakai foto teman ketiga.
- Teman keempat hanya mengunggah fotonya ke media sosial tanpa berkata apa-apa. Fotonya bisa kamu lihat, tetapi **belum boleh kamu pakai**. Itulah repositori tanpa lisensi.

Dan kalau posternya hanya kamu tempel di kamarmu sendiri? Kamu belum membagikan apa pun, sehingga syarat teman ketiga belum berlaku.`,

  latihan: [
    'Bedakan lisensi permisif, weak copyleft, dan copyleft kuat, dengan satu contoh masing-masing.',
    'Kenapa Apache-2.0 boleh digabung ke proyek GPL-3.0 tetapi tidak ke proyek GPL-2.0-only?',
    'Jelaskan kenapa pustaka GPL di aplikasi web yang hanya berjalan di server tidak mewajibkan pembukaan kode, sedangkan AGPL mewajibkannya.',
    'Pada contoh kode, kenapa JUnit dinilai aman padahal lisensinya EPL-2.0?',
    'Keluarkan pohon dependensi salah satu proyekmu dan buat tabel lisensinya dengan kode SPDX.',
    'Pilih lisensi untuk satu proyekmu sendiri dan tulis alasannya dalam tiga kalimat.'
  ],
  kunci: [
    {
      petunjuk: 'Tanyakan: kalau kodenya kugabung ke programku lalu programnya kubagikan, seberapa banyak kodeku yang ikut dibuka?',
      jawab: `| Keluarga | Yang harus dibuka saat dibagikan | Contoh |
|---|---|---|
| **Permisif** | tidak ada, cukup sertakan pemberitahuannya | MIT, BSD, Apache-2.0 |
| **Weak copyleft** | perubahan pada **pustakanya** | LGPL, MPL-2.0, EPL-2.0 |
| **Copyleft kuat** | **seluruh** program gabungannya | GPL-3.0 |

**Cara mengingatnya:** bayangkan pustakanya sebagai bahan kue. Yang permisif hanya meminta namanya ditulis di bungkus. Yang weak copyleft meminta resep bahan itu dibuka kalau kamu mengubahnya. Yang kuat meminta resep seluruh kuenya.

AGPL satu tingkat lagi di atasnya: resepnya juga dibuka untuk orang yang hanya mencicipi di tempat.`
    },
    {
      petunjuk: 'Apache-2.0 menambah satu syarat tentang paten. GPL versi mana yang bisa menerimanya?',
      jawab: `Apache-2.0 memuat syarat paten: siapa yang menggugat dengan tuduhan bahwa program itu melanggar patennya akan kehilangan lisensi paten yang diberikan kepadanya.

- **GPL-2.0** melarang penambahan syarat apa pun di luar yang tertulis di dalamnya. Syarat paten Apache termasuk tambahan, jadi menurut Free Software Foundation keduanya tidak bisa digabung
- **GPL-3.0** ditulis belakangan, dan mengatur soal paten sendiri. Karena itu Apache-2.0 bisa masuk

**Arahnya hanya satu.** Kode Apache boleh masuk ke proyek GPL-3.0, dan hasilnya berlisensi GPL-3.0. Kode GPL-3.0 tidak boleh masuk ke proyek yang ingin tetap Apache-2.0.

**Perhatikan akhirannya.** Proyek berlisensi \`GPL-2.0-or-later\` boleh memilih memakai GPL-3.0, sehingga bisa menerima Apache-2.0. Itulah kenapa menulis "GPL" saja tidak cukup.`
    },
    {
      petunjuk: 'Kapan sebuah **salinan program** berpindah tangan pada aplikasi web?',
      jawab: `Kewajiban GPL muncul saat kamu **membagikan salinan** programnya. Pada aplikasi web yang berjalan di servermu, pengunjung hanya menerima HTML-nya. Salinan programnya tidak pernah meninggalkan servermu.

**AGPL menambah satu pemicu:** pengguna yang **berinteraksi lewat jaringan** dengan versi yang sudah kamu ubah berhak memperoleh kode sumbernya.

**Yang sering terlewat:** JavaScript yang dikirim ke peramban **adalah** salinan. Pustaka GPL di sisi depan tetap memicu kewajiban, walaupun aplikasinya "hanya web".

Begitu juga kalau kamu menyerahkan aplikasinya untuk dipasang di server klien. Itu sudah pembagian.`
    },
    {
      petunjuk: 'JUnit dipakai saat apa? Apakah ia ikut di dalam JAR yang dikirim?',
      jawab: `Karena JUnit hanya dipakai **saat menguji**, dan tidak ikut di dalam berkas yang dibagikan. Tidak ada salinan yang berpindah tangan, jadi kewajiban EPL-nya tidak terpicu.

Di Maven, itulah arti \`<scope>test</scope>\`.

**Kalau scope-nya lupa ditulis,** JUnit ikut masuk ke JAR gabungan. EPL-2.0 termasuk weak copyleft, jadi programmu tetap tidak harus dibuka, tetapi kamu wajib menyertakan lisensinya dan memberi tahu di mana kode sumbernya.

**Cara memeriksanya:** buka JAR-nya dan lihat apakah ada kelas \`org.junit\` di dalamnya. Memeriksa isi yang benar-benar dikirim lebih dapat dipercaya daripada membaca \`pom.xml\`.`
    },
    {
      petunjuk: 'Untuk Maven, npm, Composer, dan pip, ada perintah yang mencetak seluruh pohonnya.',
      jawab: `| Alat | Pohon dependensi | Lisensinya |
|---|---|---|
| Maven | \`mvn dependency:tree\` | \`mvn license:third-party-report\` |
| npm | \`npm ls --all\` | kolom \`license\` di setiap \`package.json\` |
| Composer | \`composer show --tree\` | \`composer licenses\` |
| pip | \`pip list\` | \`pip show nama-paket\` |

**Contoh hasilnya, proyek Laravel kecil:**

| Paket | SPDX | Ikut dibagikan? | Kewajiban |
|---|---|---|---|
| laravel/framework | MIT | ya | sertakan teks lisensi |
| monolog/monolog | MIT | ya | sertakan teks lisensi |
| phpunit/phpunit | BSD-3-Clause | tidak, hanya pengujian | — |

**Yang mengejutkan saat pertama kali melakukannya:** kamu memasang lima paket, dan pohonnya berisi puluhan. Lisensi yang bermasalah biasanya ada pada cabang yang tidak pernah kamu pilih sendiri.

Versi dan lisensi paket bisa berubah, jadi catat tanggal pemeriksaannya.`
    },
    {
      petunjuk: 'Mulai dari pertanyaan ini: relakah kamu kalau ada yang memakainya di produk tertutup?',
      jawab: `**Contoh jawaban:**

"Aku memilih **MIT** untuk pustaka kecil pengubah angka menjadi terbilang. Aku ingin orang memakainya sebanyak mungkin, termasuk di aplikasi berbayar, dan aku tidak keberatan kalau perubahannya tidak dikembalikan. Semua dependensinya juga MIT, sehingga tidak ada yang bertabrakan."

**Kalau jawabannya berbeda:**

- tidak rela dipakai di produk tertutup → \`GPL-3.0-or-later\`, atau \`AGPL-3.0-or-later\` untuk aplikasi web
- rela, tetapi khawatir soal paten → \`Apache-2.0\`
- belum memutuskan → jangan menulis apa-apa dulu. Tanpa lisensi, semua haknya tetap padamu

**Sebelum memilih, periksa dua hal:** apakah semua kontributornya setuju, dan apakah kodenya memang milikmu. Tugas kelompok adalah milik bersama.`
    }
  ]
});

TOPICS.push({
  id: 'he-etika-ai',
  judul: 'Etika AI & Keputusan Otomatis',
  kategori: 'hukum-etika',
  tag: ['etika AI', 'bias algoritma', 'keadilan', 'keputusan otomatis', 'human in the loop', 'EU AI Act', 'SE Menkominfo 9/2023'],
  ringkas: 'Model yang akurat secara rata-rata bisa tetap tidak adil bagi satu kelompok, dan orang yang dinilai mesin berhak tahu serta berhak keberatan.',

  fungsi: `**Membuat sistem yang menilai atau memilih orang tanpa merugikan kelompok tertentu secara diam-diam.**

Terpakai di:

- **Sistem pendukung keputusan** — seleksi pelamar, penerima beasiswa, atau kelayakan kredit
- **Model klasifikasi** — memeriksa apakah tingkat kesalahannya sama untuk setiap kelompok pengguna
- **Fitur rekomendasi dan moderasi** — siapa yang lebih sering terkena salah blokir
- **Memakai AI generatif dalam tugas** — kejujuran soal bagian mana yang dibantu AI

Aturannya sedang berkembang cepat. Indonesia baru punya pedoman berbentuk surat edaran, tetapi UU PDP sudah memberi hak keberatan atas keputusan otomatis. Uni Eropa sudah punya undang-undang AI yang berlaku bertahap.`,

  feynman: {
    inti: `Model AI belajar dari data masa lalu. Kalau di masa lalu satu kelompok **lebih jarang dinilai tinggi**, model akan meniru kebiasaan itu dengan sangat rapi, lalu menerapkannya ke ribuan orang sekaligus.

Karena itu "akurasinya 90%" belum cukup. Pertanyaan yang lebih penting adalah: **dari orang-orang yang sebenarnya layak, berapa persen yang diterima di tiap kelompok?** Kalau angkanya jauh berbeda, model itu tidak adil, sekalipun akurasinya tinggi. Yang paling aman adalah tetap ada manusia yang memutuskan, dan orang yang dinilai bisa tahu alasannya.`,
    istilah: [
      { awam: 'meniru kebiasaan lama yang timpang', teknis: 'bias historis dalam data latih' },
      { awam: 'persentase diterima per kelompok', teknis: 'selection rate / demographic parity' },
      { awam: 'dari yang layak, berapa yang lolos', teknis: 'true positive rate / equal opportunity' },
      { awam: 'manusia tetap memutuskan', teknis: 'human in the loop' },
      { awam: 'kriteria netral yang diam-diam mewakili kelompok', teknis: 'variabel proksi' }
    ],
    uji: [
      'Kenapa model dengan akurasi tinggi bisa tetap tidak adil?',
      'Apa yang diukur aturan empat per lima (rasio 0,80)?',
      'Hak apa yang diberikan Pasal 10 UU PDP kepada orang yang dinilai secara otomatis?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengaudit satu model atau sistem pendukung keputusan buatanmu: mengukur tingkat penerimaan dan tingkat lolos-yang-layak per kelompok, lalu menulis kartu ringkas tentang batas pemakaiannya.',
    alat: ['Model atau SPK dari proyekmu', 'Data uji dengan label kebenaran', 'Python 3'],
    langkah: [
      { judul: 'Tentukan keputusan dan pihak yang dinilai',
        isi: `Tulis dalam satu kalimat: sistem ini menilai siapa, untuk keputusan apa, dan apa akibatnya bagi orang itu. Diterima kerja, mendapat beasiswa, atau diblokir adalah akibat yang signifikan.` },
      { judul: 'Pilih kelompok yang perlu diperiksa',
        isi: `Misalnya jenis kelamin, asal daerah, atau kampus asal. Kalau atribut itu tidak dikumpulkan, periksa apakah ada **kriteria yang menjadi proksi**, misalnya "bisa bekerja kapan saja" yang merugikan orang dengan tanggungan.` },
      { judul: 'Ukur dua angka per kelompok',
        isi: `**Tingkat penerimaan**: berapa persen kelompok itu diterima. **Tingkat lolos dari yang layak**: dari yang sebenarnya layak, berapa persen yang diterima.

Angka kedua butuh label kebenaran. Tanpa label itu, kamu hanya bisa mengukur angka pertama.` },
      { judul: 'Bandingkan dan sisir ambangnya',
        isi: `Hitung rasio tingkat penerimaan antarkelompok. Rasio di bawah 0,80 adalah tanda bahaya menurut aturan empat per lima. Lalu ubah ambang dan lihat bagaimana kedua angka bergerak.` },
      { judul: 'Tulis kartu model satu halaman',
        isi: `Isinya: tujuan, data latih, metrik per kelompok, batas pemakaian, dan **siapa manusia yang mengambil keputusan akhir**. Sertakan juga cara orang yang dinilai mengajukan keberatan.` }
    ],
    cek: [
      'Keputusan dan akibatnya bagi orang yang dinilai tertulis jelas',
      'Tingkat penerimaan dihitung per kelompok, bukan hanya rata-rata',
      'Kriteria yang mungkin menjadi proksi sudah diperiksa',
      'Ada manusia yang memutuskan dan jalur keberatan yang jelas'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — akurat belum tentu adil',

  konsep: `
**Dari mana bias datang**

- **Data historis** — keputusan manusia di masa lalu sudah timpang, dan model menirunya
- **Label yang bias** — "layak" didefinisikan dari penilaian yang sudah bias
- **Data yang tidak mewakili** — satu kelompok terlalu sedikit di data latih, sehingga kesalahannya lebih banyak
- **Variabel proksi** — atribut sensitif tidak dipakai, tetapi ada kriteria lain yang berkorelasi kuat dengannya, misalnya kode pos atau ketersediaan waktu

Menghapus kolom jenis kelamin dari data **tidak** otomatis membuat model adil kalau proksinya masih ada.

**Mengukur keadilan**

| Ukuran | Pertanyaannya | Butuh label kebenaran? |
|---|---|---|
| Demographic parity | apakah tingkat penerimaan tiap kelompok sama? | tidak |
| Equal opportunity | dari yang benar-benar layak, apakah tingkat lolosnya sama? | ya |
| Aturan empat per lima | apakah tingkat penerimaan kelompok terendah minimal 80% dari yang tertinggi? | tidak |

Aturan empat per lima berasal dari pedoman seleksi pegawai di Amerika Serikat (1978) dan sering dipakai sebagai batas peringatan awal, bukan bukti diskriminasi.

Ada hasil penting dari penelitian keadilan algoritma: kalau proporsi orang yang layak berbeda antarkelompok, **beberapa ukuran keadilan tidak bisa dipenuhi bersamaan**. Memilih ukuran mana yang diutamakan adalah keputusan etika, bukan keputusan teknis, dan harus ditulis terang-terangan.

**Aturan di Indonesia**

- **SE Menkominfo 9/2023 tentang Etika Kecerdasan Artifisial** (ditandatangani 19 Desember 2023) memuat nilai etika antara lain inklusivitas, kemanusiaan, keamanan, aksesibilitas, transparansi, kredibilitas dan akuntabilitas, pelindungan data pribadi, serta pembangunan dan lingkungan berkelanjutan. Bentuknya surat edaran, jadi berupa pedoman tanpa sanksi.
- **UU PDP Pasal 10** memberi subjek data hak mengajukan **keberatan atas keputusan yang hanya didasarkan pada pemrosesan otomatis**, termasuk pemrofilan, yang berakibat hukum atau berdampak signifikan.
- **UU PDP Pasal 34** mewajibkan penilaian dampak (DPIA) untuk pemrosesan berisiko tinggi, termasuk keputusan otomatis yang berakibat hukum atau berdampak signifikan.

Kata kuncinya adalah **"hanya"**. Sistem yang memberi rekomendasi lalu manusia benar-benar memeriksa dan memutuskan berbeda dengan sistem yang langsung menolak orang tanpa campur tangan manusia.

**EU AI Act sebagai pembanding**

Regulation (EU) 2024/1689 mulai berlaku 1 Agustus 2024, dan larangannya berlaku sejak 2 Februari 2025. Ia membagi sistem AI menurut risiko:

1. **Tidak dapat diterima** — dilarang, misalnya penilaian sosial (social scoring)
2. **Risiko tinggi** — boleh dengan kewajiban ketat; termasuk AI untuk **rekrutmen dan seleksi pekerja**, pendidikan, dan kelayakan kredit
3. **Risiko terbatas** — kewajiban transparansi, misalnya memberi tahu bahwa pengguna sedang berbicara dengan chatbot
4. **Risiko minimal** — tanpa kewajiban khusus

Aturan ini berlaku untuk sistem yang dipasarkan atau dipakai di Uni Eropa, tetapi kategorinya berguna sebagai cara berpikir bagi pengembang di mana pun.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# KENAPA SATU AMBANG BISA TIDAK ADIL
#
# Model memberi skor; yang skornya >= ambang diterima.
# Kalau skor kelompok Y sistematis LEBIH RENDAH untuk
# orang yang sama-sama layak (bias di data latih), maka:
#
#   ambang 65 -> X layak yang lolos 80%
#                Y layak yang lolos 33%
#
# Menurunkan ambang menyamakan "layak yang lolos",
# tetapi ikut menerima lebih banyak yang tidak layak.
#
# Perbaikan yang sebenarnya ada di HULU:
#   - periksa data latih dan labelnya
#   - cari variabel proksi
#   - kalibrasi ulang skor per kelompok
# dan di HILIR:
#   - manusia memeriksa kasus di sekitar ambang
`,
      penjelasan: `
Di data rekaan contoh kode, kelompok Y justru punya **lebih banyak** pelamar yang benar-benar layak (6 dari 10, dibanding 5 dari 10 di kelompok X). Tetapi model memberi mereka skor lebih rendah. Dengan ambang 65, hanya 20% kelompok Y diterima, dibanding 60% kelompok X. Rasionya 0,33, jauh di bawah batas peringatan 0,80.

Yang lebih mengkhawatirkan adalah angka kedua. Dari pelamar Y yang layak, hanya 33% yang lolos, sedangkan di kelompok X 80%. Artinya kesalahan model **tidak tersebar rata**, tetapi menumpuk di satu kelompok.

Menyisir ambang memperlihatkan bahwa tidak ada ambang tunggal yang menyelesaikan semuanya. Pada ambang 50, kedua kelompok sama-sama meloloskan 100% pelamar layak, tetapi rasio penerimaannya masih 0,78 dan lebih banyak pelamar tidak layak ikut diterima.

Masalah seperti ini tidak bisa diperbaiki hanya di ujung. Penyebabnya ada di skor yang bias, jadi perbaikannya harus dimulai dari data dan fitur yang membentuk skor itu.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Mengukur keadilan model seleksi otomatis
# (data REKAAN untuk latihan)
# ============================================
# Setiap pelamar: (kelompok, skor model 0-100,
# benar-benar layak menurut penilaian manusia)
DATA = [
    ("X", 82, 1), ("X", 77, 1), ("X", 74, 0), ("X", 71, 1), ("X", 69, 1),
    ("X", 66, 0), ("X", 63, 1), ("X", 58, 0), ("X", 52, 0), ("X", 45, 0),
    ("Y", 76, 1), ("Y", 68, 1), ("Y", 64, 1), ("Y", 61, 1), ("Y", 59, 1),
    ("Y", 55, 0), ("Y", 51, 1), ("Y", 47, 0), ("Y", 42, 0), ("Y", 38, 0),
]


def ukur(ambang):
    hasil = {}
    for g in ("X", "Y"):
        baris = [d for d in DATA if d[0] == g]
        lolos = [d for d in baris if d[1] >= ambang]
        layak = [d for d in baris if d[2] == 1]
        lolos_layak = [d for d in layak if d[1] >= ambang]
        hasil[g] = (len(lolos) / len(baris), len(lolos_layak) / len(layak))
    return hasil


for g in ("X", "Y"):
    n = sum(1 for d in DATA if d[0] == g and d[2] == 1)
    print(f"kelompok {g}: {n} dari 10 pelamar benar-benar layak")
print()

print("--- satu ambang untuk semua (skor >= 65) ---")
h = ukur(65)
for g, (sel, tpr) in h.items():
    print(f"kelompok {g}: diterima {sel:.0%}, yang layak ikut diterima {tpr:.0%}")
rasio = h["Y"][0] / h["X"][0]
print(f"rasio penerimaan Y/X = {rasio:.2f}", "-> di bawah 0,80" if rasio < 0.8 else "")
print()

print("--- menyisir ambang ---")
print(f"{'ambang':>6}{'terima X':>10}{'terima Y':>10}{'rasio':>7}{'layak X':>9}{'layak Y':>9}")
for a in (75, 70, 65, 60, 55, 50):
    h = ukur(a)
    r = h["Y"][0] / h["X"][0]
    print(f"{a:>6}{h['X'][0]:>10.0%}{h['Y'][0]:>10.0%}{r:>7.2f}{h['X'][1]:>9.0%}{h['Y'][1]:>9.0%}")`
  },

  output: `kelompok X: 5 dari 10 pelamar benar-benar layak
kelompok Y: 6 dari 10 pelamar benar-benar layak

--- satu ambang untuk semua (skor >= 65) ---
kelompok X: diterima 60%, yang layak ikut diterima 80%
kelompok Y: diterima 20%, yang layak ikut diterima 33%
rasio penerimaan Y/X = 0.33 -> di bawah 0,80

--- menyisir ambang ---
ambang  terima X  terima Y  rasio  layak X  layak Y
    75       20%       10%   0.50      40%      17%
    70       40%       10%   0.25      60%      17%
    65       60%       20%   0.33      80%      33%
    60       70%       40%   0.57     100%      67%
    55       80%       60%   0.75     100%      83%
    50       90%       70%   0.78     100%     100%`,

  proyek: [
    {
      nama: 'SPK Profile Matching seleksi admin media sosial UMKM thrifting (proyek kelompok)',
      isi: `SPK kelompok kami memeringkat tujuh pelamar admin media sosial dengan Profile Matching. Dari sisi etika keputusan otomatis, ada dua hal yang sudah tepat:

- **Setiap tahap hitungan ditampilkan**, sehingga pemilik toko bisa memeriksa alasan peringkatnya. Itu bentuk transparansi.
- **Keputusan akhir tetap di tangan pemilik toko.** Karena keputusannya tidak "hanya didasarkan pada pemrosesan otomatis", hak keberatan di Pasal 10 UU PDP tidak langsung terpicu. Meski begitu, menyediakan jalur bertanya tetap praktik yang baik.

Ada tiga hal yang perlu diperiksa:

- **Fleksibilitas waktu** (target 4) bisa menjadi variabel proksi. Pelamar yang masih kuliah atau punya tanggungan keluarga cenderung menilai dirinya lebih rendah di kriteria ini, walaupun kemampuan kerjanya sama.
- **Datanya penilaian diri** dari Google Form. Pelamar yang lebih percaya diri, atau yang paham cara kerja seleksi, bisa mendapat keuntungan. Verifikasi dengan tugas uji singkat membuat nilainya lebih adil.
- **Data pelamar** adalah data pribadi. Perlu ditentukan berapa lama jawaban formulir disimpan setelah seleksi selesai.

Kalau sistem seperti ini dipakai di Uni Eropa, AI untuk seleksi pekerja termasuk kategori risiko tinggi dalam EU AI Act. Itu menunjukkan betapa seriusnya keputusan rekrutmen dipandang.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menilai model hanya dari akurasi keseluruhan.',
      kenapa: 'Akurasi rata-rata bisa tinggi walaupun hampir semua kesalahan menumpuk di satu kelompok kecil.',
      benar: 'Laporkan tingkat penerimaan dan tingkat kesalahan per kelompok, bukan hanya angka keseluruhan.'
    },
    {
      salah: 'Menghapus kolom sensitif lalu menganggap model sudah adil.',
      kenapa: 'Kriteria lain seperti kode pos, sekolah asal, atau ketersediaan waktu bisa menjadi proksi yang berkorelasi kuat dengan kolom yang dihapus.',
      benar: 'Tetap ukur hasil per kelompok, dan periksa korelasi setiap kriteria dengan atribut sensitif.'
    },
    {
      salah: 'Membiarkan sistem langsung menolak orang tanpa pemeriksaan manusia.',
      kenapa: 'UU PDP Pasal 10 memberi hak keberatan atas keputusan yang hanya didasarkan pada pemrosesan otomatis, dan Pasal 34 mewajibkan penilaian dampak untuk pemrosesan seperti itu.',
      benar: 'Jadikan sistem sebagai rekomendasi, pastikan manusia benar-benar memeriksa, terutama kasus di sekitar ambang, dan sediakan jalur keberatan.'
    },
    {
      salah: 'Menganggap memilih ukuran keadilan adalah keputusan teknis.',
      kenapa: 'Ketika proporsi orang layak berbeda antarkelompok, beberapa ukuran keadilan tidak bisa dipenuhi bersamaan. Memilih salah satunya berarti memilih siapa yang menanggung kesalahan.',
      benar: 'Diskusikan pilihannya dengan pemilik keputusan dan pihak terdampak, lalu tuliskan alasan pilihannya di dokumentasi model.'
    },
    {
      salah: 'Memakai AI generatif untuk tugas tanpa menyebutnya.',
      kenapa: 'Mengakui hasil AI sebagai karya sendiri melanggar kejujuran akademik, sama seperti menyalin karya orang lain tanpa menyebut sumber.',
      benar: 'Ikuti aturan dosen, dan sebutkan bagian mana yang dibantu AI serta bagaimana hasilnya kamu periksa.'
    }
  ],

  analogi: `Bayangkan seorang **satpam baru** yang belajar dari buku catatan satpam lama: siapa saja yang dulu diizinkan masuk gedung.

Satpam lama ternyata lebih sering menyuruh tamu bersandal pulang, walaupun banyak dari mereka punya janji resmi. Satpam baru tidak pernah diberi tahu aturan "tolak tamu bersandal". Ia hanya melihat polanya, lalu **menirunya dengan sangat konsisten**.

Hasilnya, secara rata-rata ia sangat "akurat" meniru keputusan lama. Tetapi tamu bersandal yang punya janji resmi terus ditolak.

Melarangnya melihat kaki tamu belum tentu menyelesaikan masalah. Ia bisa menebak dari hal lain, misalnya tamu yang datang jalan kaki lebih sering bersandal. Itulah **variabel proksi**.

Cara yang benar adalah memeriksa catatannya: **dari tamu yang punya janji resmi, berapa persen yang diizinkan masuk di tiap kelompok?** Kalau angkanya timpang, catatan lama itulah yang harus diperbaiki. Sementara itu, setiap tamu yang ditolak berhak memanggil kepala keamanan untuk memeriksa ulang. Itulah **hak keberatan atas keputusan otomatis**.`,

  latihan: [
    'Sebutkan empat sumber bias dalam sistem AI, dengan satu contoh masing-masing.',
    'Bedakan demographic parity dan equal opportunity. Mana yang membutuhkan label kebenaran, dan kenapa?',
    'Pada contoh kode, kenapa kelompok Y lebih jarang diterima padahal jumlah pelamar layaknya lebih banyak?',
    'Jelaskan isi Pasal 10 UU PDP, dan kenapa kata "hanya" di dalamnya penting bagi perancang SPK.',
    'Sebutkan empat kategori risiko EU AI Act, dan tentukan kategori SPK seleksi pegawai.',
    'Audit satu model klasifikasi dari tugas Data Mining atau Kecerdasan Buatanmu: hitung tingkat lolos per kelas atau per kelompok dan tulis kartu model singkatnya.'
  ],
  kunci: [
    {
      petunjuk: 'Datanya, labelnya, wakilnya, dan kolom yang diam-diam mewakili kolom lain.',
      jawab: `| Sumber | Contoh |
|---|---|
| **Data historis** | model seleksi belajar dari sepuluh tahun penerimaan yang hampir semuanya laki-laki |
| **Label yang bias** | "pegawai berkinerja baik" diambil dari penilaian atasan yang pilih kasih |
| **Data yang tidak mewakili** | pengenal wajah dilatih dengan sedikit foto orang berkulit gelap |
| **Variabel proksi** | kode pos ikut menentukan kelayakan kredit, dan daerahnya mewakili penghasilan |

**Yang paling sulit ditemukan nomor empat,** karena kolom terlarangnya memang tidak ada di data. Cara memeriksanya: coba tebak atribut sensitifnya dari kolom-kolom yang tersisa. Kalau tebakannya sering benar, proksinya masih ada.`
    },
    {
      petunjuk: 'Yang satu menghitung siapa yang diterima. Yang lain bertanya, "dari yang memang layak, berapa yang diterima?"',
      jawab: `- **Demographic parity:** tingkat penerimaan setiap kelompok harus sama
- **Equal opportunity:** dari yang benar-benar layak, tingkat lolosnya harus sama

**Yang butuh label kebenaran: equal opportunity.** Untuk menghitungnya, kamu harus tahu siapa yang "benar-benar layak". Demographic parity hanya butuh daftar yang diterima dan kelompoknya.

**Masalah yang tersembunyi:** label "layak" itu dari mana? Pelamar yang ditolak tidak pernah sempat membuktikan dirinya, jadi labelnya hanya ada untuk yang diterima. Selain itu, yang memberi label adalah manusia yang mungkin juga bias.

Karena itu, equal opportunity terdengar lebih adil, tetapi hanya sebaik labelnya.`
    },
    {
      petunjuk: 'Bandingkan skor orang-orang yang layak di kedua kelompok.',
      bahasa: 'python',
      kode: `X = [(82, 1), (77, 1), (74, 0), (71, 1), (69, 1), (66, 0), (63, 1), (58, 0), (52, 0), (45, 0)]
Y = [(76, 1), (68, 1), (64, 1), (61, 1), (59, 1), (55, 0), (51, 1), (47, 0), (42, 0), (38, 0)]
for nama, k in (("X", X), ("Y", Y)):
    layak = [s for s, l in k if l]
    print(f"{nama}: {len(layak)} layak, rata-rata skornya {sum(layak) / len(layak):.1f}, {sum(s >= 65 for s in layak)} yang melewati 65; "
          f"tidak layak tetapi lolos: {sum(s >= 65 for s, l in k if not l)}")`,
      keluaran: `X: 5 layak, rata-rata skornya 72.4, 4 yang melewati 65; tidak layak tetapi lolos: 2
Y: 6 layak, rata-rata skornya 63.2, 2 yang melewati 65; tidak layak tetapi lolos: 0`,
      catatan: `Karena **skornya** yang bermasalah, bukan orangnya. Yang layak dari kelompok Y rata-rata mendapat skor 9 poin lebih rendah daripada yang layak dari kelompok X. Ambang 65 yang "sama untuk semua" jatuh di tengah-tengah orang yang layak dari Y.

**Yang terjadi di kedua sisi:** empat orang Y yang layak ditolak, sedangkan dua orang X yang tidak layak diterima. Jadi seleksinya juga **kurang baik**, bukan hanya kurang adil.

**Yang diperbaiki lebih dulu** adalah cara menghitung skornya. Memakai ambang berbeda untuk setiap kelompok hanya menutupi gejalanya, dan bisa menjadi persoalan hukum tersendiri.`
    },
    {
      petunjuk: '"Keputusan yang **hanya** didasarkan pada pemrosesan otomatis." Apa yang berubah kalau ada orang yang benar-benar memeriksa?',
      jawab: `**Isinya:** subjek data berhak mengajukan keberatan atas keputusan yang hanya didasarkan pada pemrosesan otomatis, termasuk pemrofilan, yang berakibat hukum atau berdampak signifikan baginya.

**Kenapa "hanya" penting:** kalau ada manusia yang sungguh-sungguh menimbang, keputusannya bukan lagi "hanya otomatis". Itu menentukan rancangan sistemnya.

**Yang tidak cukup:** petugas yang menekan "setuju" untuk 200 baris dalam sepuluh menit. Secara teknis ada manusianya, tetapi ia tidak memutuskan apa pun.

**Yang membuatnya sungguhan:**

- tampilkan **alasan** skornya, bukan hanya peringkatnya
- petugas bisa mengubah hasilnya, dan harus menulis alasannya
- catat berapa sering hasilnya diubah. Kalau tidak pernah, pemeriksaannya mungkin hanya di atas kertas
- sediakan jalur keberatan yang dijawab orang lain, bukan sistem yang sama`
    },
    {
      petunjuk: 'Dilarang, tinggi, terbatas, minimal. Seleksi pegawai disebut secara khusus di salah satunya.',
      jawab: `1. **Tidak dapat diterima:** dilarang, misalnya penilaian sosial
2. **Risiko tinggi:** boleh dengan kewajiban ketat
3. **Risiko terbatas:** wajib memberi tahu, misalnya bahwa pengguna sedang berbicara dengan bot
4. **Risiko minimal:** tanpa kewajiban khusus, misalnya penyaring spam

**SPK seleksi pegawai: risiko tinggi.** Rekrutmen dan seleksi pekerja disebut secara khusus.

**Apakah SPK dengan SAW termasuk "AI"?** Bisa diperdebatkan. SAW hanya menjumlahkan nilai berbobot yang ditetapkan manusia, tanpa belajar dari data. Tetapi akibatnya bagi pelamar sama saja. Lebih baik memakai kewajibannya sebagai daftar periksa: catat datanya, jelaskan hasilnya, dan pastikan ada manusia yang mengawasi.

Aturan ini berlaku di Uni Eropa. Di Indonesia ia hanya pembanding.`
    },
    {
      petunjuk: 'Hitung dulu berapa persen setiap kelas ditemukan. Lalu tulis untuk apa modelnya **tidak** boleh dipakai.',
      jawab: '**Contoh, klasifikasi kelulusan tepat waktu** (angka rekaan):',
      bahasa: 'python',
      kode: `# (kelas sebenarnya, ditebak, banyaknya)
hasil = [("tepat", "tepat", 412), ("tepat", "terlambat", 38), ("terlambat", "tepat", 61), ("terlambat", "terlambat", 89)]
benar = sum(n for a, b, n in hasil if a == b); total = sum(n for *_, n in hasil)
print(f"akurasi: {benar / total:.1%}")
for k in ("tepat", "terlambat"):
    semua = sum(n for a, _, n in hasil if a == k)
    print(f"kelas {k:<10} ditemukan {sum(n for a, b, n in hasil if a == b == k) / semua:.0%} dari {semua}")`,
      keluaran: `akurasi: 83.5%
kelas tepat      ditemukan 92% dari 450
kelas terlambat  ditemukan 59% dari 150`,
      catatan: `**Kartu modelnya:**

- **Kegunaan:** membantu wali memilih mahasiswa yang perlu diajak bicara lebih dulu
- **Bukan untuk:** menentukan beasiswa, peringatan, atau penerimaan
- **Data:** 600 mahasiswa dari dua angkatan, satu program studi
- **Kinerja:** akurasi 83,5%, tetapi hanya 59% dari yang terlambat ditemukan
- **Batasannya:** belum diuji pada angkatan lain. Mahasiswa yang bekerja sambil kuliah kemungkinan salah ditebak
- **Penanggung jawab dan tanggal pemeriksaan ulang:** …

**Yang terlihat setelah dihitung per kelas:** akurasinya terdengar baik, tetapi 4 dari 10 mahasiswa yang justru dicari terlewat.`
    }
  ]
});

TOPICS.push({
  id: 'he-profesi-ti',
  judul: 'Kompetensi, Jenis Pekerjaan TI & Sertifikasi Profesi',
  kategori: 'hukum-etika',
  tag: [
    'profesi',
    'kompetensi',
    'SKKNI',
    'KKNI',
    'BNSP',
    'LSP',
    'okupasi',
    'sertifikasi',
    'standardisasi profesi',
    'pekerjaan TI'
  ],
  ringkas: 'Apa yang membedakan profesi dari pekerjaan biasa, bagaimana kompetensi diukur di Indonesia, dan cara membaca lowongan kerja TI.',
  fungsi: `**Ijazah menunjukkan kamu lulus. Kompetensi menunjukkan kamu bisa mengerjakannya.**

Terpakai di:

- **Menyusun portofolio dan CV** — memakai bahasa unit kompetensi, bukan daftar kata kunci
- **Memilih sertifikasi** — tahu mana yang diakui negara dan mana yang dari vendor
- **Tender pemerintah** — sebagian mensyaratkan tenaga ahli bersertifikat
- **Mata kuliah Hukum dan Etika** — kompetensi, klasifikasi pekerjaan, dan standardisasi ada di silabusnya`,
  feynman: {
    inti: `Siapa pun boleh memasak di rumah. Tetapi kalau membuka restoran, orang ingin tahu: dapurnya bersih? Kokinya paham cara menyimpan daging?

Jadi dibuatlah **daftar kemampuan** yang harus dikuasai koki. Lalu ada **penguji** yang melihat ia benar-benar memasak, bukan hanya menjawab soal. Kalau lulus, ia mendapat **kartu**.

Di pekerjaan TI juga begitu. Daftar kemampuannya bernama **SKKNI**. Pengujinya **LSP**. Yang memberi izin kepada penguji adalah **BNSP**. Dan tangga tingkatannya, dari pemula sampai ahli, bernama **KKNI**.`,
    istilah: [
      {
        awam: 'daftar kemampuan',
        teknis: 'SKKNI'
      },
      {
        awam: 'tempat ujiannya',
        teknis: 'LSP (Lembaga Sertifikasi Profesi)'
      },
      {
        awam: 'yang memberi izin penguji',
        teknis: 'BNSP'
      },
      {
        awam: 'tangga tingkatan',
        teknis: 'KKNI, 9 jenjang'
      },
      {
        awam: 'nama jabatan beserta tugasnya',
        teknis: 'okupasi'
      },
      {
        awam: 'kartu tanda mampu',
        teknis: 'sertifikat kompetensi'
      }
    ],
    uji: [
      'Apa bedanya pekerjaan dan profesi?',
      'Kenapa asesmen kompetensi meminta bukti kerja, bukan hanya ujian tertulis?',
      'Apa yang tidak dijamin oleh sebuah sertifikat?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa membaca satu unit kompetensi, membandingkannya dengan kemampuanmu, dan menyusun bukti untuk menutup celahnya.',
    alat: [
      'Satu lowongan kerja yang kamu minati',
      'Dokumen SKKNI yang sesuai',
      'Daftar tugas kuliahmu'
    ],
    langkah: [
      {
        judul: 'Pilih satu jabatan',
        isi: 'Misalnya programmer web junior.'
      },
      {
        judul: 'Tulis tugas utamanya',
        isi: 'Dari lowongan, ambil kata kerjanya: membuat, menguji, merawat.'
      },
      {
        judul: 'Cari unit kompetensinya',
        isi: 'Satu unit berisi elemen dan kriteria unjuk kerja.'
      },
      {
        judul: 'Nilai dirimu',
        isi: 'Untuk setiap unit: belum, pernah dengan bantuan, atau bisa sendiri.'
      },
      {
        judul: 'Tulis buktinya',
        isi: 'Tugas mana yang menunjukkannya? Kalau tidak ada bukti, anggap belum.'
      }
    ],
    cek: [
      'Setiap klaim "bisa" punya bukti yang bisa ditunjukkan',
      'Kamu tahu dua celah yang akan ditutup lebih dulu'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Pekerjaan dan profesi**

Sebuah profesi biasanya punya:

- pengetahuan khusus yang dipelajari lama
- standar kompetensi
- kode etik dan organisasi profesi
- tanggung jawab kepada masyarakat, bukan hanya kepada atasan

Bidang TI memenuhi sebagian besar ciri itu. Tetapi berbeda dari dokter, kebanyakan pekerjaan TI di Indonesia **tidak mewajibkan izin praktik**.

**Kompetensi** terdiri atas tiga bagian: **pengetahuan**, **keterampilan**, dan **sikap kerja**.

**Lembaga dan standarnya**

| Nama | Isinya |
|---|---|
| SKKNI | rumusan kemampuan kerja untuk suatu bidang, ditetapkan Menteri Ketenagakerjaan |
| KKNI | kerangka 9 jenjang kualifikasi (Perpres 8/2012) |
| BNSP | badan yang menjamin sertifikasi kompetensi dan memberi lisensi LSP |
| LSP | lembaga yang melaksanakan uji kompetensinya |
| Peta okupasi | nama-nama jabatan beserta jenjang KKNI-nya |

**Jenjang KKNI dan pendidikan**

| Jenjang | Paling rendah setara lulusan |
|---|---|
| 3 | D1 |
| 4 | D2 |
| 5 | D3 |
| 6 | D4 atau S1 |
| 7 atau 8 | pendidikan profesi |
| 8 | S2 |
| 9 | S3 |

**Kelompok pekerjaan TI**

| Kelompok | Contoh | Menghasilkan |
|---|---|---|
| Pengembangan | programmer, penguji, analis sistem | perangkat lunak |
| Infrastruktur | admin jaringan, admin sistem, teknisi awan | sistem yang tetap hidup |
| Data | analis data, administrator basis data | data yang bisa dipercaya |
| Keamanan | analis keamanan, penguji penetrasi | risiko yang terkendali |
| Tata kelola | manajer proyek, auditor TI | keputusan dan kepatuhan |
| Desain dan konten | perancang UI/UX, pembuat multimedia | pengalaman pengguna |

Nama jabatan berbeda-beda di setiap perusahaan. Yang perlu dibaca adalah **tugasnya**.

**Sertifikat kompetensi dan sertifikat vendor**

| | Kompetensi (BNSP) | Vendor, misalnya jaringan atau awan |
|---|---|---|
| Acuannya | SKKNI atau standar lain yang diakui | produk vendornya |
| Cara menilai | bukti kerja, praktik, wawancara | umumnya ujian |
| Dikenal di | Indonesia, terutama instansi dan tender | internasional |

Sertifikat kelulusan pelatihan bukan keduanya. Ia hanya menyatakan kamu mengikuti pelatihannya. Aturan dan masa berlaku bisa berubah, jadi periksa di situs resminya sebelum mendaftar.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `unit = {"Menulis kode sesuai pedoman": 2, "Menguji unit program": 1, "Memakai basis data": 2, "Membuat dokumen kode": 0}
KATA = ["belum pernah", "dengan bantuan", "bisa sendiri"]
for nama, nilai in sorted(unit.items(), key=lambda x: x[1]):
    print(f"{nama:<30}{KATA[nilai]}")`,
      penjelasan: `Yang ditampilkan paling atas adalah yang paling lemah. Di situlah waktumu paling berharga.

Skala tiga tingkat sengaja dibuat kasar. Menilai diri sendiri dari 1 sampai 100 hanya memberi kesan teliti. Nama unitnya di sini disederhanakan, bukan kutipan SKKNI.`
    },
    {
      bahasa: 'python',
      kode: `def layak(bukti):
    """Bukti yang baik: asli milik sendiri, masih baru, cukup banyak, dan sesuai unitnya."""
    kurang = [n for n in ("asli", "terkini", "cukup", "sesuai") if not bukti[n]]
    return "diterima" if not kurang else "kurang: " + ", ".join(kurang)

print("proyek kelompok tanpa catatan bagianmu:", layak({"asli": False, "terkini": True, "cukup": True, "sesuai": True}))
print("repo pribadi dengan riwayat commit    :", layak({"asli": True, "terkini": True, "cukup": True, "sesuai": True}))`,
      penjelasan: `Asesmen kompetensi menilai bukti dengan pertanyaan seperti ini. Proyek kelompok sering jatuh di "asli": asesor tidak tahu bagian mana yang kamu kerjakan.

Riwayat commit, pembagian tugas tertulis, dan kemampuan menjelaskan kode sendiri menutup celah itu.`
    }
  ],
  kode: {
    python: `# Mencocokkan kemampuan dengan beberapa jabatan (unit dan syaratnya disederhanakan, rekaan)
JABATAN = {
    "Programmer web junior": {"kode": 2, "basis data": 1, "uji unit": 1, "git": 1},
    "Penguji perangkat lunak": {"rancang kasus uji": 2, "uji unit": 1, "laporan cacat": 2, "basis data": 1},
    "Admin jaringan junior": {"subnet": 2, "server linux": 1, "pemantauan": 1, "kode": 1},
}
AKU = {"kode": 2, "basis data": 2, "uji unit": 1, "git": 2, "rancang kasus uji": 2, "laporan cacat": 2, "subnet": 1}
BUKTI = {"kode": "tugas CRUD", "basis data": "tugas ERD", "git": "riwayat commit", "rancang kasus uji": "tugas UKPL", "laporan cacat": "tugas UKPL"}

for jabatan, syarat in JABATAN.items():
    celah = {u: n - AKU.get(u, 0) for u, n in syarat.items() if AKU.get(u, 0) < n}
    tanpa = [u for u in syarat if u not in celah and u not in BUKTI]
    print(f"{jabatan}: {len(syarat) - len(celah)}/{len(syarat)} unit terpenuhi")
    if celah: print("   belajar dulu :", ", ".join(celah))
    if tanpa: print("   siapkan bukti:", ", ".join(tanpa))`
  },
  output: `Programmer web junior: 4/4 unit terpenuhi
   siapkan bukti: uji unit
Penguji perangkat lunak: 4/4 unit terpenuhi
   siapkan bukti: uji unit
Admin jaringan junior: 1/4 unit terpenuhi
   belajar dulu : subnet, server linux, pemantauan`,
  proyek: [
    {
      nama: 'Tugas kuliah sebagai bukti kompetensi (percobaan untuk catatan ini)',
      isi: `Di contoh kode, kemampuan rekaan dicocokkan dengan tiga jabatan. Untuk penguji perangkat lunak, semua unitnya terpenuhi, tetapi "uji unit" belum punya bukti. Jadi yang dibutuhkan bukan belajar lagi, melainkan **menyimpan buktinya**.

Tugas UKPL seperti rancangan kasus uji, laporan cacat, dan laporan regresi sudah berbentuk dokumen kerja. Yang perlu ditambahkan adalah keterangan bagian mana yang kamu kerjakan sendiri. Hapus nama orang lain sebelum dipajang.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menganggap sertifikat pelatihan sama dengan sertifikat kompetensi.',
      kenapa: 'Yang pertama menyatakan hadir atau selesai belajar. Yang kedua menyatakan kemampuannya sudah dinilai.',
      benar: 'Periksa siapa penerbitnya dan standar apa yang diuji.'
    },
    {
      salah: 'Menulis semua teknologi yang pernah dicoba di CV.',
      kenapa: 'Saat ditanya dan tidak bisa menjelaskan, yang lain ikut diragukan.',
      benar: 'Tulis yang punya bukti, beserta hasilnya.'
    },
    {
      salah: 'Menilai pekerjaan dari namanya saja.',
      kenapa: '"Software engineer" di dua perusahaan bisa berisi tugas yang sangat berbeda.',
      benar: 'Baca daftar tugasnya dan tanyakan contoh pekerjaan hariannya.'
    }
  ],
  analogi: `SIM untuk mengemudi.

**SKKNI** adalah daftar yang harus bisa dilakukan: parkir, menanjak, berhenti darurat. **LSP** adalah tempat ujiannya. **BNSP** memastikan semua tempat ujian memakai ukuran yang sama. **KKNI** seperti jenis SIM: motor, mobil, bus.

Punya SIM tidak menjamin kamu tidak akan menabrak. Tetapi tanpa daftar yang sama, setiap orang akan punya arti sendiri tentang "bisa menyetir".`,
  latihan: [
    'Sebutkan empat ciri profesi, lalu nilai apakah programmer memenuhi masing-masing.',
    'Jelaskan hubungan SKKNI, KKNI, BNSP, dan LSP dalam empat kalimat.',
    'Golongkan jabatan berikut: administrator basis data, auditor TI, perancang UI, teknisi awan, penguji.',
    'Ambil satu lowongan nyata, tulis lima unit kemampuannya, dan nilai dirimu beserta buktinya.',
    'Seorang teman ditawari sertifikat "ahli keamanan" setelah pelatihan dua jam. Apa yang sebaiknya ia tanyakan?'
  ],
  kunci: [
    {
      petunjuk: 'Pengetahuan khusus, standar, kode etik, dan tanggung jawab kepada masyarakat.',
      jawab: `| Ciri | Programmer |
|---|---|
| Pengetahuan khusus yang dipelajari lama | ya, walaupun bisa diperoleh tanpa gelar |
| Standar kompetensi | ada (SKKNI), tetapi tidak wajib |
| Kode etik dan organisasi | ada (ACM, IEEE), tetapi tidak mengikat yang bukan anggota |
| Tanggung jawab kepada masyarakat | seharusnya ya |

**Kesimpulannya:** memenuhi sebagian besar cirinya, tetapi tidak ada yang **mencabut izinnya** kalau dilanggar. Dokter yang lalai bisa kehilangan izin praktiknya. Programmer yang menyimpan kata sandi sebagai teks biasa bisa melamar di tempat lain besoknya.

**Kenapa itu bukan alasan untuk longgar:** justru karena tidak ada yang mengawasi dari luar, satu-satunya penjaganya adalah kebiasaan orangnya.`
    },
    {
      petunjuk: 'Satu standar kemampuan, satu tangga jenjang, satu penjamin, dan satu pelaksana ujian.',
      jawab: `**SKKNI** merumuskan kemampuan kerja yang dibutuhkan di suatu bidang. **KKNI** menyusun kualifikasi menjadi sembilan jenjang, sehingga hasil pendidikan dan hasil kerja bisa disetarakan. **BNSP** menjamin mutu sertifikasinya, dan memberi lisensi kepada lembaga yang boleh menguji. **LSP** adalah lembaga berlisensi itu, yang benar-benar menguji pesertanya dengan acuan seperti SKKNI.

**Pengingatnya, dengan ujian mengemudi:** SKKNI adalah daftar yang harus bisa dilakukan, KKNI adalah golongan SIM-nya, BNSP yang memberi wewenang, dan LSP tempat ujiannya.`
    },
    {
      petunjuk: 'Lihat apa yang dihasilkan masing-masing: perangkat lunak, sistem yang hidup, data, keamanan, keputusan, atau pengalaman pengguna?',
      jawab: `| Jabatan | Kelompok |
|---|---|
| Administrator basis data | data |
| Auditor TI | tata kelola |
| Perancang UI | desain dan konten |
| Teknisi awan | infrastruktur |
| Penguji | pengembangan |

**Yang bisa diperdebatkan:** administrator basis data juga menjaga sistemnya tetap hidup, sehingga di sebagian perusahaan ia masuk infrastruktur. Penguji keamanan masuk kelompok keamanan, bukan pengembangan.

Karena itu yang dibaca **tugasnya**, bukan nama jabatannya. "Engineer" di satu perusahaan bisa berarti menulis kode, dan di perusahaan lain memasang kabel.`
    },
    {
      petunjuk: 'Pilih lowongannya dulu. Ubah setiap syarat menjadi sesuatu yang bisa **ditunjukkan**.',
      jawab: `**Contoh, lowongan "junior web developer"** (rekaan):

| Unit kemampuan | Nilai diri | Buktinya |
|---|---|---|
| Membuat halaman responsif | bisa | situs proyek mata kuliah web, dibuka di ponsel |
| Merancang basis data relasional | bisa | skema 8 tabel beserta ERD-nya |
| Memakai Git dalam tim | cukup | riwayat repositori kelompok |
| Menulis pengujian otomatis | kurang | baru pernah mengikuti latihan |
| Memasang aplikasi ke server | belum | — |

**Yang dilakukan dengan dua baris terakhir:** jadikan rencana satu bulan. Tambahkan pengujian ke proyek yang sudah ada, lalu pasang di layanan gratis.

**Aturan yang membuatnya jujur:** kalau kolom bukti kosong, nilainya tidak boleh "bisa".`
    },
    {
      petunjuk: 'Siapa yang menguji, dengan acuan apa, dan apa yang harus ditunjukkan pesertanya?',
      jawab: `**Yang ditanyakan:**

1. **Siapa yang menerbitkan?** LSP berlisensi, vendor yang dikenal, atau penyelenggara pelatihannya sendiri?
2. **Apa acuannya?** SKKNI, kisi-kisi vendor, atau tidak disebutkan?
3. **Bagaimana diujinya?** Kalau tidak ada ujian, yang dibuktikan hanya kehadiran
4. **Berapa lama berlakunya, dan bisakah diperiksa orang lain** lewat nomor atau tautannya?
5. **Siapa yang mengakuinya?** Cari di beberapa lowongan, apakah namanya pernah disebut

**Tanda paling jelas:** kata "ahli" setelah dua jam. Tidak ada bidang yang keahliannya bisa diperoleh secepat itu.

Pelatihan dua jam bisa tetap berguna untuk mengenal suatu topik. Yang keliru hanya menuliskannya di CV sebagai keahlian. Pewawancara yang menanyakannya akan tahu dalam lima menit.`
    }
  ]
});
