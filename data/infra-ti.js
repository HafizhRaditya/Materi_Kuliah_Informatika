/* ============================================================
   infra-ti.js — materi Infrastruktur Teknologi Informasi
   (Semester 6)


   Ditambahkan 27 Des 2026 untuk menutup celah silabus, dari buku ajar
   dan standar yang umum dipakai; kodenya dijalankan sungguhan:
     - infra-jaringan-layanan
   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (IF21604, 3 SKS, wajib semester 6 Kurikulum
   2021) BELUM diambil, jadi belum ada slide atau RPS dosen.
   Kerangkanya disusun dari pokok bahasan yang lazim di mata
   kuliah infrastruktur TI dan dari rujukan berikut:

     - NIST SP 800-145 (2011), definisi komputasi awan
     - NIST SP 800-34 Rev. 1, perencanaan kontinjensi
       (RPO, RTO, situs cadangan)
     - The Green Grid, definisi PUE
     - Uptime Institute, klasifikasi Tier pusat data
     - Dokumentasi MongoDB tentang replica set dan mayoritas
     - Dokumentasi GitHub tentang batas ukuran berkas dan
       repositori, serta GitHub Pages

   Contoh dari proyek memakai berkas tugasmu sendiri: log dan
   berkas .vbox UAS Sistem Operasi, laporan Talos Linux,
   CPMK04 (Flutter + Supabase), praktikum MikroTik, dan
   inventarisasi sistem jurusan. Angka host di contoh kode
   topik pertama diambil dari log VirtualBox UAS; selebihnya
   data REKAAN. Setiap program dijalankan sungguhan dengan
   Python murni, dan isi `output` disalin dari hasilnya.
   Cocokkan lagi dengan RPS begitu mata kuliahnya berjalan.
   ============================================================ */

TOPICS.push({
  id: 'iti-komponen',
  judul: 'Komponen, Lapisan & Perencanaan Kapasitas',
  kategori: 'infra-ti',
  tag: ['infrastruktur TI', 'lapisan infrastruktur', 'inventaris aset', 'CMDB', 'kapasitas', 'sizing', 'shadow IT'],
  ringkas: 'Infrastruktur TI adalah semua yang harus ada agar aplikasi bisa berjalan, dan merencanakannya dimulai dari tahu apa yang dimiliki dan berapa yang dibutuhkan.',

  fungsi: `**Memetakan apa saja yang menopang sebuah layanan, lalu menghitung apakah sumber dayanya cukup sebelum terlanjur kekurangan.**

Terpakai di:

- **Menyiapkan server untuk proyek** — berapa CPU, RAM, dan disk yang dibutuhkan
- **Menjalankan VM di laptop** — memastikan host tidak kehabisan memori
- **Mengelola TI sebuah organisasi** — tahu aset apa saja yang ada dan siapa yang bertanggung jawab
- **Menelusuri gangguan** — tahu lapisan mana yang bermasalah: jaringan, server, atau aplikasinya

Gangguan paling sering justru datang dari **hal yang tidak tercatat**: server lama yang masih menyala, spreadsheet yang diam-diam menjadi sistem utama, atau RAM yang dijanjikan melebihi yang ada.`,

  feynman: {
    inti: `Aplikasi seperti **lampu di rumah**. Agar lampu menyala, harus ada kabel, sakelar, meteran listrik, dan pembangkit di ujung sana. Infrastruktur TI adalah semua "kabel dan pembangkit" itu: gedung, listrik, jaringan, server, sistem operasi, sampai basis data.

Merencanakan kapasitas sama seperti menghitung daya listrik rumah sebelum membeli AC baru. Kalau total pemakaian melebihi daya terpasang, sesuatu akan mati. Di komputer, yang terjadi biasanya bukan mati, tetapi **melambat drastis** karena memori dipindahkan ke disk.`,
    istilah: [
      { awam: 'kabel dan pembangkit di balik lampu', teknis: 'lapisan infrastruktur (fasilitas, jaringan, komputasi, penyimpanan, platform)' },
      { awam: 'daftar semua barang di rumah', teknis: 'inventaris aset / CMDB' },
      { awam: 'menghitung daya sebelum beli AC', teknis: 'perencanaan kapasitas (capacity planning)' },
      { awam: 'sisa daya untuk jaga-jaga', teknis: 'headroom' },
      { awam: 'colokan liar yang tidak dipasang tukang', teknis: 'shadow IT' }
    ],
    uji: [
      'Sebutkan lapisan infrastruktur dari bawah ke atas untuk sebuah aplikasi web.',
      'Kenapa dua VM 2.352 MB tidak muat di laptop UAS walaupun totalnya hanya 4,6 GB dari 7,8 GB?',
      'Apa bahaya spreadsheet yang diam-diam menjadi sistem utama sebuah unit?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat peta lapisan dan inventaris untuk satu layanan, lalu menghitung kebutuhan RAM, CPU, dan disk beserta headroom-nya.',
    alat: ['Satu layanan yang kamu kenal (proyek sendiri atau layanan kampus)', 'Task Manager / htop', 'Lembar kerja', 'Python 3 (opsional)'],
    langkah: [
      { judul: 'Gambar lapisannya dari bawah',
        isi: `Fasilitas (listrik, ruangan) → jaringan (router, switch, internet) → komputasi (server atau VM) → penyimpanan → sistem operasi → platform (web server, runtime, basis data) → aplikasi.

Tulis apa yang ada di setiap lapisan untuk layananmu.` },
      { judul: 'Isi inventaris',
        isi: `Untuk setiap komponen: nama, lokasi, pemilik, versi, dan tanggal akhir dukungan. Tanggal akhir dukungan sering terlupa, padahal komponen yang sudah tidak didukung tidak lagi menerima perbaikan keamanan.` },
      { judul: 'Cari yang tidak resmi',
        isi: `Tanyakan kepada pengguna: "data apa yang kalian catat di luar aplikasi resmi?" Spreadsheet, grup percakapan, dan folder bersama sering menyimpan data penting tanpa cadangan dan tanpa kendali akses.` },
      { judul: 'Ukur pemakaian nyata',
        isi: `Catat pemakaian RAM, CPU, dan disk saat sepi dan saat sibuk. Angka saat sibuk yang menentukan kapasitas, bukan rata-rata.` },
      { judul: 'Hitung kebutuhan dengan headroom',
        isi: `Jumlahkan kebutuhan semua komponen lalu bandingkan dengan kapasitas. Sisakan **15–30%** untuk lonjakan. Kalau rasionya di atas 100%, sistem akan memakai disk sebagai memori dan melambat drastis.` }
    ],
    cek: [
      'Setiap lapisan punya minimal satu komponen yang tercatat',
      'Setiap komponen punya pemilik dan tanggal akhir dukungan',
      'Sistem tidak resmi ikut masuk inventaris',
      'Rencana kapasitas memakai angka saat sibuk dan menyisakan headroom'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — lapisan, inventaris, dan kapasitas',

  konsep: `
**Lapisan infrastruktur**

| Lapisan | Contoh komponen | Pertanyaan saat gangguan |
|---|---|---|
| Fasilitas | listrik, UPS, pendingin, rak | apakah perangkatnya menyala? |
| Jaringan | router, switch, firewall, akses internet | apakah paketnya sampai? |
| Komputasi | server fisik, VM, kontainer | apakah prosesnya berjalan? |
| Penyimpanan | disk, RAID, NAS, penyimpanan objek | apakah datanya terbaca? |
| Sistem operasi | Linux, Windows Server | apakah ada sumber daya yang habis? |
| Platform | web server, runtime, basis data | apakah layanannya merespons? |
| Aplikasi | kode yang ditulis tim | apakah logikanya benar? |

Saat menelusuri gangguan, mulai dari bawah. Aplikasi yang "error" bisa saja hanya korban dari disk yang penuh atau DNS yang salah.

**Inventaris dan CMDB**

Organisasi yang tertata menyimpan semua komponen beserta hubungannya di **CMDB** (*configuration management database*). Isinya bukan sekadar daftar barang, melainkan juga **ketergantungan**: layanan presensi bergantung pada server X, server X bergantung pada switch Y. Dari situ bisa dijawab "kalau switch Y mati, layanan apa saja yang ikut mati?"

**Shadow IT**

Sistem yang dipakai tanpa dikelola unit TI disebut **shadow IT**: spreadsheet pribadi, grup percakapan, akun cloud gratis. Biasanya ia muncul karena sistem resmi tidak memenuhi kebutuhan. Melarangnya jarang berhasil. Yang lebih efektif adalah mencatatnya, menilai risikonya, lalu memindahkan yang penting ke sistem yang dikelola.

**Perencanaan kapasitas**

Tiga langkah dasarnya:

1. **Ukur** pemakaian sekarang, terutama saat sibuk
2. **Ramalkan** pertumbuhannya (lihat topik Pusat Data & Pemantauan)
3. **Sediakan** kapasitas dengan headroom, sebelum batasnya tercapai

Untuk memori ada jebakan khusus. Sistem operasi tidak langsung gagal ketika RAM habis. Ia memindahkan halaman memori ke disk (*paging* atau *swap*). Hasilnya, semua masih berjalan, tetapi jauh lebih lambat, dan penyebabnya sering tidak disadari.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# RUMUS DASAR KAPASITAS
#
#   kebutuhan = pemakaian_sekarang + tambahan_baru
#   rasio     = kebutuhan / kapasitas
#
#   rasio <= 0.85  -> aman (headroom 15%)
#   rasio <= 1.00  -> mepet, lonjakan kecil sudah terasa
#   rasio >  1.00  -> kurang, OS memakai disk sebagai memori
#
# Yang sering salah: "pemakaian_sekarang" dianggap nol.
# Laptop yang "punya 8 GB" belum tentu punya 8 GB BEBAS.
`,
      penjelasan: `
Kesalahan paling umum dalam menghitung kapasitas adalah hanya menjumlah yang **baru** dan melupakan yang **sudah berjalan**.

Contoh kode memakai angka sungguhan dari log VirtualBox UAS Sistem Operasi. Laptop punya 8.013 MB. Pada sesi terakhir di hari pengerjaan, sebelum VM pertama menyala, hanya 1.658 MB yang bebas, padahal di sesi-sesi sebelumnya hari itu masih 3–4 GB. Sisanya, 6.355 MB, sudah dipakai Windows dan aplikasi lain. Dua VM dengan jatah 2.352 MB menambah 4.704 MB, sehingga totalnya 138% dari kapasitas.

Skenario berikutnya menunjukkan pengaruh tiap keputusan. Mengecilkan jatah VM saja belum cukup (105%). Menutup aplikasi lain yang berat, dengan asumsi browser memakai sekitar 1,5 GB, menurunkannya ke 86%. Memakai satu VM saja memberi ruang aman.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Menghitung kebutuhan RAM sebelum menyalakan VM
# (angka host dari log VirtualBox UAS Sistem
#  Operasi; skenario perbaikan adalah usulan)
# ============================================

RAM_HOST = 8013          # MB, total RAM laptop menurut log
BEBAS = 1658             # MB, bebas sebelum VM pertama menyala
TERPAKAI = RAM_HOST - BEBAS
BATAS_AMAN = 0.85        # sisakan 15% untuk lonjakan


def cek(judul, vm, hemat=0):
    kebutuhan = TERPAKAI - hemat + sum(vm)
    rasio = kebutuhan / RAM_HOST
    if rasio <= BATAS_AMAN:
        status = "aman"
    elif rasio <= 1:
        status = "mepet"
    else:
        status = "KURANG -> paging ke disk"
    print(f"{judul:<34}{kebutuhan:>7} MB {rasio:>6.0%}  {status}")


print(f"terpakai host sebelum VM: {TERPAKAI} MB dari {RAM_HOST} MB")
print()
print(f"{'skenario':<34}{'butuh':>10} {'rasio':>6}  status")
cek("2 VM x 2352 MB (seperti UAS)", [2352, 2352])
cek("2 VM x 1024 MB", [1024, 1024])
cek("2 VM x 1024 MB, browser ditutup", [1024, 1024], hemat=1500)
cek("1 VM x 1024 MB, browser ditutup", [1024], hemat=1500)`
  },

  output: `terpakai host sebelum VM: 6355 MB dari 8013 MB

skenario                               butuh  rasio  status
2 VM x 2352 MB (seperti UAS)        11059 MB   138%  KURANG -> paging ke disk
2 VM x 1024 MB                       8403 MB   105%  KURANG -> paging ke disk
2 VM x 1024 MB, browser ditutup      6903 MB    86%  mepet
1 VM x 1024 MB, browser ditutup      5879 MB    73%  aman`,

  proyek: [
    {
      nama: 'Inventarisasi sistem jurusan (tugas individu Sistem Informasi)',
      isi: `Tugas ini menemukan **13 mekanisme pencatatan** di sebuah jurusan, dan hanya 4 di antaranya aplikasi resmi. Sembilan sisanya, seperti spreadsheet absensi ketua kelas, catatan nilai pribadi dosen, grup percakapan, dan berkas bersama kelas, adalah shadow IT.

Dari sisi infrastruktur, sembilan sistem itu punya tiga masalah yang sama. Tidak ada yang mengelola cadangannya, tidak ada kendali akses yang tercatat, dan tidak ada yang tahu sistem itu ada kalau pemiliknya pindah tugas. Kehadiran yang dicatat di tiga tempat berbeda adalah contoh nyatanya: ketika angkanya berbeda, tidak ada sumber yang bisa disebut benar.

Langkah infrastruktur yang paling murah adalah memasukkan kesembilannya ke inventaris, lengkap dengan pemilik dan tempat penyimpanannya, sebelum memutuskan mana yang dipindahkan ke sistem resmi.`
    },
    {
      nama: 'UAS Sistem Operasi, replica set MongoDB di dua VM Ubuntu',
      isi: `Contoh kode di atas memakai angka dari log VirtualBox UAS kami. Pelajarannya untuk perencanaan kapasitas: tanyakan berapa RAM yang **bebas**, bukan berapa RAM yang **ada**. Untuk data sekecil di UAS itu, dua VM Ubuntu Server tanpa desktop dengan 1 GB masing-masing sudah cukup, asalkan aplikasi berat di Windows ditutup selama praktik.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menghitung kapasitas dari total RAM, bukan dari RAM yang bebas.',
      kenapa: 'Sistem operasi dan aplikasi yang sudah berjalan memakai sebagian besar memori. Menjumlah kebutuhan baru tanpa memperhitungkannya membuat rencana tampak aman padahal kurang.',
      benar: 'Ukur pemakaian saat ini dulu, terutama saat sibuk, lalu tambahkan kebutuhan baru dan bandingkan dengan kapasitas.'
    },
    {
      salah: 'Merencanakan kapasitas dari pemakaian rata-rata.',
      kenapa: 'Gangguan terjadi saat puncak, misalnya hari pertama pendaftaran atau tenggat pengumpulan tugas, bukan saat rata-rata.',
      benar: 'Pakai angka saat sibuk, lalu tambahkan headroom 15–30%.'
    },
    {
      salah: 'Menganggap inventaris cukup berisi perangkat keras.',
      kenapa: 'Gangguan juga datang dari lisensi yang kedaluwarsa, sertifikat TLS yang habis masa berlakunya, dan perangkat lunak yang sudah tidak didukung.',
      benar: 'Catat juga versi perangkat lunak, tanggal akhir dukungan, sertifikat, dan lisensi beserta tanggal kedaluwarsanya.'
    },
    {
      salah: 'Melarang shadow IT tanpa memahami kenapa ia muncul.',
      kenapa: 'Shadow IT biasanya muncul karena sistem resmi tidak memenuhi kebutuhan. Larangan hanya membuatnya makin tersembunyi.',
      benar: 'Catat, nilai risikonya, lalu pindahkan yang penting ke sistem yang dikelola atau perbaiki sistem resminya.'
    },
    {
      salah: 'Menelusuri gangguan dari lapisan aplikasi lebih dulu.',
      kenapa: 'Banyak gangguan aplikasi sebenarnya berasal dari lapisan bawah, misalnya disk penuh, DNS salah, atau memori habis.',
      benar: 'Periksa dari bawah: daya, jaringan, sumber daya server, platform, baru aplikasi.'
    }
  ],

  analogi: `Bayangkan kamu mengelola **listrik sebuah kos**.

Sebelum membeli rice cooker baru, kamu perlu tahu dua hal: **daya terpasang** (misalnya 2.200 VA) dan **berapa yang sudah terpakai** saat semua penghuni menyalakan kipas, lampu, dan laptop di malam hari. Kalau kamu hanya melihat daya terpasang, rice cooker 400 W terlihat aman, padahal di jam sibuk sisa dayanya tinggal 300 W.

Lalu ada **daftar peralatan**: siapa punya apa, dan colokan mana tersambung ke MCB mana. Kalau satu MCB turun, kamu langsung tahu kamar mana saja yang gelap. Itulah inventaris dan CMDB.

Dan ada **colokan terminal sambungan** yang dipasang penghuni sendiri tanpa sepengetahuanmu. Ia muncul karena colokan resmi kurang. Melarangnya tidak menyelesaikan masalah. Yang perlu dilakukan adalah mencatatnya dan menambah colokan resmi. Itulah shadow IT.`,

  latihan: [
    'Sebutkan tujuh lapisan infrastruktur dan satu pertanyaan diagnosis untuk masing-masing.',
    'Apa beda daftar aset biasa dengan CMDB?',
    'Pada contoh kode, kenapa skenario "2 VM x 1024 MB" masih kurang, padahal jatah VM-nya sudah dikecilkan lebih dari separuh?',
    'Jelaskan apa itu shadow IT, kenapa ia muncul, dan bagaimana menanganinya.',
    'Buat peta lapisan dan inventaris untuk salah satu proyekmu, termasuk tanggal akhir dukungan setiap komponen.',
    'Ukur pemakaian RAM laptopmu saat sepi dan saat membuka semua aplikasi kuliah, lalu hitung berapa RAM yang aman diberikan ke satu VM.'
  ]
});

TOPICS.push({
  id: 'iti-virtualisasi',
  judul: 'Virtualisasi, Kontainer & Kubernetes',
  kategori: 'infra-ti',
  tag: ['virtualisasi', 'hypervisor', 'VM', 'kontainer', 'Docker', 'Kubernetes', 'overcommit', 'OS imutabel'],
  ringkas: 'VM membagi satu mesin menjadi beberapa komputer lengkap, kontainer membagi satu sistem operasi menjadi beberapa ruang terpisah, dan pilihan di antaranya menentukan berapa banyak layanan yang muat.',

  fungsi: `**Memilih cara menjalankan banyak layanan di sedikit mesin, dan memahami batas keamanan serta kinerja masing-masing cara.**

Terpakai di:

- **Lab di laptop** — VirtualBox atau VMware untuk mencoba sistem operasi lain dan menjalankan Kali, DVWA, atau server latihan
- **Server kampus dan kantor** — satu server fisik menjalankan puluhan VM
- **Deploy aplikasi** — Docker untuk membungkus aplikasi beserta dependensinya
- **Skala besar** — Kubernetes untuk mengatur ratusan kontainer di banyak mesin

Hampir semua layanan cloud yang kamu pakai berjalan di atas salah satu dari keduanya, atau keduanya sekaligus.`,

  feynman: {
    inti: `VM seperti **membangun beberapa rumah kecil di satu tanah**. Setiap rumah punya fondasi, dapur, dan kamar mandinya sendiri (sistem operasi lengkap). Aman dan terpisah, tetapi boros tempat.

Kontainer seperti **kamar-kamar kos dalam satu rumah**. Semua penghuni berbagi fondasi dan dapur yang sama (kernel), tetapi punya kamar sendiri yang terkunci. Jauh lebih hemat tempat, tetapi kalau fondasinya bermasalah, semua kamar ikut terdampak. Kubernetes adalah **pengelola kos** untuk ratusan rumah sekaligus: ia memutuskan penghuni ditaruh di kamar mana dan mengganti yang pergi.`,
    istilah: [
      { awam: 'rumah kecil lengkap', teknis: 'mesin virtual (VM) dengan OS tamu' },
      { awam: 'pemilik tanah yang membagi kavling', teknis: 'hypervisor' },
      { awam: 'kamar kos berbagi dapur', teknis: 'kontainer berbagi kernel host' },
      { awam: 'pengelola banyak rumah kos', teknis: 'orkestrator kontainer (Kubernetes)' },
      { awam: 'menjanjikan kamar lebih banyak dari yang ada', teknis: 'overcommit' }
    ],
    uji: [
      'Kenapa kontainer jauh lebih hemat memori daripada VM?',
      'VirtualBox termasuk hypervisor tipe berapa, dan apa artinya bagi kinerja?',
      'Kenapa Talos Linux sengaja tidak menyediakan shell dan SSH?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menjalankan aplikasi yang sama di VM dan di kontainer, lalu membandingkan pemakaian memori, waktu mulai, dan ukuran berkasnya.',
    alat: ['VirtualBox', 'Docker Desktop atau Docker di Linux', 'Satu aplikasi web kecil (misalnya proyek Flask atau PHP)'],
    langkah: [
      { judul: 'Jalankan di VM',
        isi: `Pasang Ubuntu Server di VirtualBox dengan RAM 1 GB, lalu pasang aplikasi beserta dependensinya. Catat ukuran berkas disk VM dan waktu dari tombol Start sampai aplikasi bisa diakses.` },
      { judul: 'Bungkus dalam kontainer',
        isi: `Tulis Dockerfile sederhana, misalnya mulai dari \`FROM python:3.12-slim\`, salin kode, pasang dependensi, lalu jalankan. Bangun dengan \`docker build -t aplikasi .\`` },
      { judul: 'Bandingkan angka-angkanya',
        isi: `Pakai \`docker stats\` untuk memori kontainer dan Task Manager untuk memori proses VirtualBox. Bandingkan juga ukuran image dengan ukuran berkas VDI, serta waktu mulai keduanya.` },
      { judul: 'Jalankan tiga salinan',
        isi: `Coba tiga VM dan tiga kontainer. Perhatikan mana yang lebih dulu membuat laptop melambat.` },
      { judul: 'Periksa batas pemisahnya',
        isi: `Di dalam kontainer, jalankan \`uname -r\`. Bandingkan dengan \`uname -r\` di host Linux, atau di VM Docker Desktop. Kernelnya sama, karena kontainer berbagi kernel host. Di VM, kernelnya milik OS tamu sendiri.` }
    ],
    cek: [
      'Aplikasi yang sama berjalan di VM dan di kontainer',
      'Ada tabel perbandingan memori, ukuran berkas, dan waktu mulai',
      'Kamu bisa menunjukkan bahwa kontainer berbagi kernel host',
      'Kamu tahu batas jumlah salinan yang nyaman di laptopmu'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dua cara memisahkan beban kerja',

  konsep: `
**Hypervisor tipe 1 dan tipe 2**

| Tipe | Berjalan di atas | Contoh | Dipakai untuk |
|---|---|---|---|
| Tipe 1 (bare metal) | langsung di perangkat keras | VMware ESXi, Microsoft Hyper-V, KVM, Xen | server pusat data dan cloud |
| Tipe 2 (hosted) | sistem operasi biasa | VirtualBox, VMware Workstation | laptop, lab, pengembangan |

Tipe 2 lebih mudah dipasang, tetapi setiap VM harus bersaing dengan aplikasi lain di sistem operasi host. Di VirtualBox, setiap vCPU hanyalah satu thread biasa yang dijadwalkan Windows bersama browser dan aplikasi lain.

**VM dan kontainer**

| Aspek | VM | Kontainer |
|---|---|---|
| Yang dipisahkan | seluruh mesin, termasuk kernel | proses, berkas, dan jaringan; kernel dipakai bersama |
| Ukuran | GB (berisi OS lengkap) | MB sampai ratusan MB |
| Waktu mulai | puluhan detik sampai menit | biasanya kurang dari beberapa detik |
| Pemisahan keamanan | kuat | lebih lemah; celah kernel berdampak ke semua kontainer |
| Bisa menjalankan OS berbeda? | ya (Windows di atas Linux, dan sebaliknya) | tidak; kontainer Linux butuh kernel Linux |

Kontainer di Linux dibangun dari dua fitur kernel: **namespace** (memisahkan apa yang bisa dilihat proses) dan **cgroup** (membatasi berapa sumber daya yang bisa dipakai). Docker Desktop di Windows sebenarnya menjalankan kontainer Linux di dalam sebuah VM ringan.

**Overcommit**

Hypervisor bisa **menjanjikan lebih banyak** CPU atau RAM daripada yang dimiliki, dengan anggapan tidak semua VM sibuk bersamaan. Untuk CPU, ini lazim dan biasanya aman. Untuk RAM, ini berbahaya. Begitu semua VM benar-benar memakai jatahnya, host terpaksa memakai disk sebagai memori, dan semua VM melambat bersamaan.

**Kubernetes dan OS imutabel**

Kubernetes mengatur kontainer di banyak mesin. Kamu menulis keadaan yang diinginkan, misalnya "tiga salinan aplikasi ini", dan Kubernetes terus menyesuaikan keadaan nyata agar sama.

Mesin yang menjalankan Kubernetes tidak perlu banyak alat. Karena itu muncul **sistem operasi imutabel** yang hanya berisi yang dibutuhkan untuk menjalankan kontainer. Sistem berkasnya hanya-baca, dan pembaruannya dipasang sebagai satu image utuh. Server diperlakukan sebagai barang yang bisa diganti, bukan sesuatu yang dirawat satu per satu.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# KENAPA KONTAINER MUAT JAUH LEBIH BANYAK
#
# per layanan = kebutuhan aplikasi + overhead isolasi
#
#   VM        : 300 MB aplikasi + ~1024 MB OS tamu = 1324 MB
#   kontainer : 300 MB aplikasi +    ~30 MB         =  330 MB
#
# Di VM, sebagian besar RAM habis untuk MENJALANKAN OS,
# bukan untuk aplikasinya.
#
# Tetapi:
#   - semua kontainer berbagi SATU kernel
#   - celah di kernel = celah di semua kontainer
#   -> beban kerja yang tidak saling percaya
#      (misalnya milik pelanggan berbeda) tetap dipisah VM
`,
      penjelasan: `
Contoh kode di bawah menghitung berapa layanan yang muat di server 64 GB setelah menyisakan 20% untuk host. Dengan angka rekaan yang masuk akal, VM memuat 39 layanan dan kontainer 158.

Kolom **efisiensi** menunjukkan bagian RAM yang benar-benar dipakai aplikasi. Di VM hanya 23%; sisanya untuk menjalankan sistem operasi tamu. Di kontainer 91%.

Bagian kedua contoh kode memperlihatkan overcommit. Menjanjikan 40 VM × 2 GB di server 64 GB menghasilkan rasio 1,25. Ini bisa berjalan selama VM-VM itu tidak sibuk bersamaan, tetapi begitu sibuk bersamaan, semuanya melambat.

Cloud publik memakai keduanya. Pelanggan yang berbeda dipisahkan dengan VM karena pemisahannya kuat, sementara di dalam VM milik satu pelanggan, aplikasinya dijalankan dalam kontainer.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# VM atau kontainer: berapa layanan muat di satu
# server? (angka REKAAN untuk latihan)
# ============================================

RAM_SERVER = 64 * 1024     # MB
CADANGAN = 0.20            # 20% untuk hypervisor/host dan lonjakan
RAM_APLIKASI = 300         # MB yang benar-benar dipakai satu layanan

OVERHEAD = {               # MB tambahan per layanan
    "VM (OS tamu penuh)":   1024,
    "kontainer":              30,
}

tersedia = RAM_SERVER * (1 - CADANGAN)
print(f"RAM tersedia untuk layanan: {tersedia:.0f} MB")
print()
print(f"{'model':<22}{'per layanan':>12}{'muat':>7}{'efisiensi':>11}")
for model, ekstra in OVERHEAD.items():
    per = RAM_APLIKASI + ekstra
    muat = int(tersedia // per)
    efisiensi = RAM_APLIKASI / per
    print(f"{model:<22}{per:>9} MB{muat:>7}{efisiensi:>11.0%}")
print()

# --------------------------------------------
# Overcommit: menjanjikan lebih dari yang ada
# --------------------------------------------
print("--- overcommit RAM pada VM ---")
JATAH_VM = 2048
for jumlah in (30, 40, 50):
    dijanjikan = jumlah * JATAH_VM
    rasio = dijanjikan / RAM_SERVER
    catatan = "belum overcommit" if rasio <= 1 else "overcommit: bergantung VM tidak sibuk bersamaan"
    print(f"{jumlah} VM x {JATAH_VM} MB = {dijanjikan:>6} MB  rasio {rasio:.2f}  {catatan}")`
  },

  output: `RAM tersedia untuk layanan: 52429 MB

model                  per layanan   muat  efisiensi
VM (OS tamu penuh)         1324 MB     39        23%
kontainer                   330 MB    158        91%

--- overcommit RAM pada VM ---
30 VM x 2048 MB =  61440 MB  rasio 0.94  belum overcommit
40 VM x 2048 MB =  81920 MB  rasio 1.25  overcommit: bergantung VM tidak sibuk bersamaan
50 VM x 2048 MB = 102400 MB  rasio 1.56  overcommit: bergantung VM tidak sibuk bersamaan`,

  proyek: [
    {
      nama: 'UAS Sistem Operasi, replica set MongoDB di dua VM Ubuntu',
      isi: `UAS kami memakai VirtualBox 7.1.8, sebuah **hypervisor tipe 2**, untuk menjalankan dua VM Ubuntu Server 20.04 dengan 2 vCPU dan 2.352 MB RAM masing-masing. Kartu jaringannya memakai mode **Bridged Adapter** ke kartu jaringan laptop, sehingga kedua VM mendapat alamat di jaringan yang sama dengan laptop dan bisa saling menghubungi.

Dua hal dari log VirtualBox-nya relevan dengan topik ini:

- **Guest Additions yang terdeteksi versi 6.1.50** (bawaan Ubuntu), padahal VirtualBox-nya 7.1.8. Versi yang tidak sama biasanya tetap berjalan, tetapi fitur seperti folder bersama dan clipboard bisa bermasalah. Memasang Guest Additions dari menu Devices VirtualBox menyamakan versinya.
- **Total RAM yang dijanjikan ke dua VM melebihi RAM yang bebas di host** (lihat topik pertama). Itu overcommit di laptop, dengan akibat yang sama seperti di server: semuanya melambat bersamaan.

Untuk praktik seperti ini, dua kontainer MongoDB di Docker akan memakai memori jauh lebih sedikit. Tetapi tujuan UAS-nya memang belajar memasang dan mengelola sistem operasi, jadi VM tetap pilihan yang tepat.`
    },
    {
      nama: 'Analisis OS Talos Linux (tugas kelompok)',
      isi: `Talos Linux, yang dianalisis di tugas kelompok Keamanan Informasi kami, adalah contoh nyata OS imutabel untuk Kubernetes. Tidak ada shell dan tidak ada SSH. Pengelolaannya hanya lewat API \`talosctl\` dengan mTLS, sistem berkas akarnya squashfs hanya-baca, dan pembaruannya berupa image utuh yang dipasang secara atomik.

Dari sisi infrastruktur, artinya server tidak lagi "dirawat" dengan masuk dan mengubah berkas satu per satu. Kalau ada yang salah, mesinnya dipasang ulang dari image yang sama. Konsekuensinya, semua konfigurasi harus tertulis di berkas konfigurasi mesin, karena perubahan manual tidak mungkin dilakukan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap kontainer sama amannya dengan VM.',
      kenapa: 'Semua kontainer di satu host berbagi kernel yang sama. Celah di kernel bisa dipakai untuk keluar dari kontainer dan menyentuh kontainer lain.',
      benar: 'Pisahkan beban kerja yang tidak saling percaya dengan VM, dan gunakan kontainer di dalam batas itu.'
    },
    {
      salah: 'Memberi VM RAM sebesar mungkin "supaya cepat".',
      kenapa: 'RAM yang diberikan ke VM diambil dari host. Kalau total jatahnya melebihi RAM bebas, host memakai disk sebagai memori dan semuanya justru melambat.',
      benar: 'Beri RAM secukupnya sesuai kebutuhan OS tamu dan aplikasinya, dan sisakan ruang untuk host.'
    },
    {
      salah: 'Menyimpan data penting di dalam kontainer tanpa volume.',
      kenapa: 'Kontainer dirancang untuk dibuang dan dibuat ulang. Data yang ditulis di lapisan kontainer hilang ketika kontainernya dihapus.',
      benar: 'Simpan data di volume atau penyimpanan di luar kontainer, dan perlakukan kontainer sebagai barang yang bisa diganti.'
    },
    {
      salah: 'Mengubah konfigurasi server imutabel atau kontainer secara manual saat berjalan.',
      kenapa: 'Perubahan manual hilang begitu mesin atau kontainer dibuat ulang, dan keadaan nyata menjadi berbeda dari yang tertulis.',
      benar: 'Ubah berkas konfigurasi atau Dockerfile, lalu bangun dan pasang ulang.'
    },
    {
      salah: 'Mengira Docker Desktop di Windows menjalankan kontainer langsung di Windows.',
      kenapa: 'Kontainer Linux butuh kernel Linux. Docker Desktop menjalankannya di dalam VM ringan (lewat WSL 2 atau Hyper-V).',
      benar: 'Perhitungkan VM tersembunyi itu saat menghitung pemakaian memori laptop.'
    }
  ],

  analogi: `Bayangkan pemilik tanah luas yang ingin menampung banyak keluarga.

**Cara pertama: membangun beberapa rumah kecil.** Setiap keluarga punya fondasi, dapur, kamar mandi, dan pagar sendiri. Kalau satu rumah kebakaran, rumah lain aman. Tetapi setiap rumah butuh dapur sendiri, jadi tanahnya cepat habis. Itulah **VM**, dan pemilik tanah yang membagi kavling adalah **hypervisor**.

**Cara kedua: satu rumah besar dengan banyak kamar kos.** Semua penghuni berbagi fondasi, dapur, dan saluran air. Setiap kamar punya kunci sendiri dan batas listrik sendiri. Jauh lebih banyak orang yang tertampung. Tetapi kalau saluran air utama rusak, semua kamar terdampak. Itulah **kontainer**: kamar adalah namespace, batas listrik adalah cgroup, saluran air bersama adalah kernel.

Kalau kamu punya **ratusan rumah kos** di berbagai tempat, kamu butuh **pengelola** yang mencatat kamar mana kosong, memindahkan penghuni kalau satu rumah direnovasi, dan mencari penghuni baru kalau ada yang pergi. Itulah **Kubernetes**.

Dan rumah yang **tidak punya pintu servis sama sekali**, hanya bisa dirombak dengan membongkar dan membangun ulang dari cetak biru? Itulah **OS imutabel** seperti Talos.`,

  latihan: [
    'Bedakan hypervisor tipe 1 dan tipe 2, beserta dua contoh masing-masing.',
    'Jelaskan peran namespace dan cgroup dalam kontainer Linux.',
    'Pada contoh kode, kenapa efisiensi VM hanya 23%? Apa yang terjadi kalau aplikasinya butuh 3 GB?',
    'Kenapa overcommit CPU umumnya lebih aman daripada overcommit RAM?',
    'Kenapa penyedia cloud tetap memisahkan pelanggan dengan VM walaupun kontainer lebih hemat?',
    'Jalankan aplikasi yang sama di VM dan di kontainer, lalu buat tabel perbandingan memori, ukuran, dan waktu mulai.'
  ]
});

TOPICS.push({
  id: 'iti-cloud',
  judul: 'Komputasi Awan: IaaS, PaaS, SaaS',
  kategori: 'infra-ti',
  tag: ['cloud computing', 'NIST SP 800-145', 'IaaS', 'PaaS', 'SaaS', 'shared responsibility', 'biaya cloud', 'vendor lock-in'],
  ringkas: 'Cloud bukan sekadar "server orang lain"; ia memindahkan sebagian tanggung jawab ke penyedia, tetapi tidak pernah memindahkan semuanya.',

  fungsi: `**Memilih model layanan cloud yang tepat, tahu bagian keamanan mana yang tetap menjadi tanggung jawabmu, dan menghitung biayanya dengan jujur.**

Terpakai di:

- **Proyek mobile dan web** — Firebase, Supabase, atau Vercel sebagai backend tanpa mengelola server
- **Hosting statis** — GitHub Pages atau Netlify untuk situs seperti catatan ini
- **Skala organisasi** — memutuskan antara server sendiri, cloud publik, atau campuran
- **Biaya** — menghindari tagihan yang tumbuh diam-diam karena layanan yang lupa dimatikan

Banyak kebocoran data di cloud bukan karena penyedia diretas, melainkan karena **pelanggan salah mengatur** bagian yang menjadi tanggung jawabnya sendiri.`,

  feynman: {
    inti: `Cloud seperti **memilih cara makan**. Kamu bisa menyewa dapur kosong lalu memasak sendiri dari bahan mentah (IaaS). Kamu bisa menyewa dapur lengkap dengan kompor dan peralatan, lalu tinggal memasak resepmu (PaaS). Atau kamu bisa langsung memesan makanan jadi (SaaS).

Makin ke arah makanan jadi, makin sedikit yang perlu kamu urus. Tetapi ada yang **selalu tetap urusanmu**: siapa yang boleh ikut makan, dan apa yang kamu masukkan ke piring. Di cloud, itu berarti hak akses dan datamu sendiri. Penyedia tidak bisa menebak siapa yang seharusnya boleh membaca tabelmu.`,
    istilah: [
      { awam: 'sewa dapur kosong', teknis: 'IaaS (Infrastructure as a Service)' },
      { awam: 'sewa dapur lengkap', teknis: 'PaaS (Platform as a Service)' },
      { awam: 'pesan makanan jadi', teknis: 'SaaS (Software as a Service)' },
      { awam: 'pembagian siapa mengurus apa', teknis: 'model tanggung jawab bersama (shared responsibility)' },
      { awam: 'terlanjur terbiasa dengan satu restoran', teknis: 'vendor lock-in' }
    ],
    uji: [
      'Sebutkan lima karakteristik cloud menurut NIST.',
      'Di Supabase, siapa yang bertanggung jawab memastikan pengguna A tidak bisa membaca data pengguna B?',
      'Kenapa titik impas cloud dan server sendiri berubah ketika pemakaian tumbuh?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memetakan setiap komponen proyekmu ke model layanan cloud, menuliskan siapa bertanggung jawab atas apa, dan memperkirakan biaya bulanannya.',
    alat: ['Satu proyek yang memakai layanan cloud', 'Halaman harga penyedia', 'Lembar kerja', 'Python 3 (opsional)'],
    langkah: [
      { judul: 'Daftar komponen dan modelnya',
        isi: `Untuk setiap komponen tulis modelnya. Contoh: hosting situs (PaaS statis), basis data dan autentikasi (BaaS, termasuk PaaS), surel kampus (SaaS), VM latihan di cloud (IaaS).` },
      { judul: 'Buat tabel tanggung jawab',
        isi: `Kolomnya: fisik dan jaringan, sistem operasi, runtime, aplikasi, data, identitas dan akses. Isi setiap sel dengan "penyedia" atau "aku".

Kolom data serta identitas dan akses hampir selalu berisi "aku".` },
      { judul: 'Periksa pengaturan yang menjadi bagianmu',
        isi: `Untuk basis data cloud: apakah kebijakan akses baris sudah aktif? Untuk penyimpanan berkas: apakah bucket-nya publik? Untuk kunci API: apakah ada yang ikut ter-commit ke repositori?` },
      { judul: 'Hitung biaya bulanan',
        isi: `Jumlahkan komputasi, penyimpanan, lalu lintas keluar, dan layanan tambahan. Lalu tambahkan skenario pertumbuhan, misalnya 3% per bulan, dan lihat angkanya setelah setahun.` },
      { judul: 'Pasang batas dan pengingat',
        isi: `Aktifkan anggaran atau peringatan tagihan di konsol penyedia. Tandai sumber daya dengan nama proyek agar yang lupa dimatikan mudah ditemukan.` }
    ],
    cek: [
      'Setiap komponen punya model layanan yang jelas',
      'Tabel tanggung jawab menunjukkan data dan akses sebagai tanggung jawabmu',
      'Tidak ada bucket publik atau tabel tanpa kebijakan akses yang tidak disengaja',
      'Ada perkiraan biaya dengan skenario pertumbuhan dan peringatan tagihan aktif'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — definisi NIST, model layanan, dan tanggung jawab',

  konsep: `
**Definisi NIST SP 800-145**

Cloud computing adalah model yang memberi akses jaringan sesuai kebutuhan ke kumpulan sumber daya komputasi yang bisa dikonfigurasi, disediakan dan dilepas dengan cepat dan dengan sedikit campur tangan penyedia. Ciri utamanya ada lima:

1. **Swalayan sesuai kebutuhan** — menambah server tanpa menelepon siapa pun
2. **Akses jaringan yang luas** — bisa dipakai dari berbagai perangkat
3. **Penggabungan sumber daya** — banyak pelanggan dilayani dari sumber daya yang sama
4. **Elastisitas cepat** — kapasitas bisa naik dan turun mengikuti beban
5. **Layanan terukur** — pemakaian diukur dan ditagih sesuai pemakaian

Server yang disewa per tahun tanpa bisa ditambah sendiri belum memenuhi definisi ini, walaupun letaknya di pusat data orang lain.

**Model layanan dan model penerapan**

| Model layanan | Yang kamu kelola | Contoh |
|---|---|---|
| IaaS | OS, runtime, aplikasi, data | VM di AWS EC2, Google Compute Engine |
| PaaS | aplikasi dan data | Google App Engine, Heroku, Vercel; BaaS seperti Supabase dan Firebase |
| SaaS | data dan pengaturan akses | Google Workspace, LMS berbasis cloud |

NIST juga menyebut empat **model penerapan**: publik, privat, komunitas, dan hibrida.

**Tanggung jawab bersama**

Penyedia bertanggung jawab atas keamanan **cloud-nya**: gedung, perangkat keras, jaringan, dan hypervisor. Pelanggan bertanggung jawab atas keamanan **di dalam cloud**: data, identitas, hak akses, dan konfigurasi. Makin tinggi modelnya (dari IaaS ke SaaS), makin banyak yang diurus penyedia. Tetapi **data serta pengaturan akses tidak pernah berpindah tangan**.

**Biaya: belanja modal dan belanja operasional**

Server sendiri adalah **belanja modal** (CapEx): bayar besar di awal, lalu biaya rutin kecil. Cloud adalah **belanja operasional** (OpEx): tanpa biaya awal, tetapi tagihan bulanan yang ikut naik ketika pemakaian naik.

Cloud murah untuk beban kecil, beban yang naik turun, dan proyek yang belum pasti. Untuk beban besar yang stabil dan berjalan bertahun-tahun, server sendiri bisa lebih murah, asalkan biaya listrik, pendinginan, cadangan, dan tenaga pengelolanya ikut dihitung.

**Vendor lock-in**

Layanan khusus penyedia, seperti basis data dengan bahasa kueri sendiri atau fungsi serverless dengan format khusus, membuat pindah penyedia mahal. Memilih layanan berbasis standar terbuka (PostgreSQL, kontainer, S3-compatible storage) mengurangi risiko ini.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# TITIK IMPAS SERVER SENDIRI VS CLOUD
#
#   server(b) = beli_awal + bulanan_server * b
#   cloud(b)  = jumlah tagihan cloud selama b bulan
#
#   titik impas = bulan pertama ketika cloud(b) >= server(b)
#
# Dua hal yang sering terlupa:
#   1. server punya UMUR; setelah itu beli lagi
#   2. tagihan cloud TUMBUH kalau pemakaian tumbuh,
#      sedangkan kapasitas server sendiri TETAP
#      (tumbuh melewati kapasitas = beli server lagi)
`,
      penjelasan: `
Contoh kode memakai harga rekaan dalam ribuan rupiah: server Rp60 juta di awal ditambah Rp1,5 juta per bulan, dibanding cloud Rp3,2 juta per bulan.

Tanpa pertumbuhan, cloud lebih murah sampai bulan ke-36. Kalau umur server 48 bulan, server sendiri baru lebih hemat di tahun terakhirnya.

Dengan pertumbuhan pemakaian 3% per bulan, titik impasnya maju ke bulan ke-21, karena tagihan cloud ikut membesar. Tetapi perbandingan ini sedikit tidak adil bagi cloud. Server sendiri juga butuh tambahan kapasitas kalau pemakaian terus tumbuh, dan biaya itu tidak ada di rumus sederhana ini.

Pelajarannya bukan "cloud mahal" atau "server sendiri murah", melainkan bahwa **keputusan ini bergantung pada pola pemakaian**, dan pola itu harus diperkirakan dengan jujur.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Server sendiri atau cloud? Hitung titik impas
# (harga REKAAN untuk latihan, dalam ribu rupiah)
# ============================================

SERVER_BELI = 60000        # pembelian server + UPS + rak
SERVER_BULANAN = 1500      # listrik, internet, perawatan
UMUR_SERVER = 48           # bulan sebelum perlu diganti

CLOUD_BULANAN = 3200       # mesin virtual + disk + lalu lintas


def total_server(bulan):
    return SERVER_BELI + SERVER_BULANAN * bulan


def total_cloud(bulan, tumbuh=0.0):
    total, biaya = 0.0, CLOUD_BULANAN
    for _ in range(bulan):
        total += biaya
        biaya *= 1 + tumbuh
    return total


def rp(x):
    return f"{x:,.0f}".replace(",", ".")


print(f"{'bulan':>5}{'server sendiri':>16}{'cloud':>12}{'cloud +3%/bln':>15}")
for b in (6, 12, 24, 36, 48):
    print(f"{b:>5}{rp(total_server(b)):>16}{rp(total_cloud(b)):>12}{rp(total_cloud(b, 0.03)):>15}")
print()


def impas(tumbuh):
    for b in range(1, 121):
        if total_cloud(b, tumbuh) >= total_server(b):
            return b
    return None


for t in (0.0, 0.03):
    b = impas(t)
    teks = f"bulan ke-{b}" if b else "tidak dalam 10 tahun"
    lewat = " (melewati umur server!)" if b and b > UMUR_SERVER else ""
    print(f"pertumbuhan {t:.0%}/bulan: titik impas {teks}{lewat}")`
  },

  output: `bulan  server sendiri       cloud  cloud +3%/bln
    6          69.000      19.200         20.699
   12          78.000      38.400         45.414
   24          96.000      76.800        110.165
   36         114.000     115.200        202.483
   48         132.000     153.600        334.107

pertumbuhan 0%/bulan: titik impas bulan ke-36
pertumbuhan 3%/bulan: titik impas bulan ke-21`,

  proyek: [
    {
      nama: 'CPMK04: catatan keuangan (Flutter + Supabase)',
      isi: `CPMK04 memakai Supabase sebagai backend: basis data PostgreSQL, autentikasi, dan API yang dibuat otomatis. Dalam peta NIST, ini PaaS, lebih tepatnya *backend as a service*. Supabase mengurus server, pembaruan PostgreSQL, dan jaringannya.

Yang tetap menjadi tanggung jawab kami terlihat jelas di \`schema.sql\`. Row Level Security dinyalakan pada tabel \`transaksi\`, semua hak \`anon\` dicabut, dan empat kebijakan untuk \`authenticated\` membatasi setiap operasi ke baris dengan \`(select auth.uid()) = user_id\`. Tanpa baris-baris itu, API yang dibuat otomatis oleh Supabase bisa membiarkan siapa pun yang memegang kunci publik aplikasi membaca seluruh tabel. Itulah model tanggung jawab bersama dalam satu berkas: penyedia menyediakan mekanismenya, pelanggan wajib menyalakan dan mengaturnya.`
    },
    {
      nama: 'Situs catatan kuliah ini',
      isi: `Situs ini di-hosting di GitHub Pages, layanan hosting statis yang termasuk PaaS. Tidak ada server yang perlu dirawat, tidak ada biaya, dan HTTPS-nya diurus GitHub.

Batasnya juga bagian dari keputusan infrastruktur. GitHub Pages hanya melayani berkas statis, sehingga fitur yang butuh server, seperti login atau komentar, harus memakai layanan lain. Dokumentasi GitHub juga menyebut batas ukuran situs dan lalu lintas bulanan yang wajar. Untuk catatan berupa teks dan kode, batas itu jauh dari tercapai.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap keamanan data sepenuhnya urusan penyedia cloud.',
      kenapa: 'Penyedia hanya menjamin keamanan infrastrukturnya. Data, hak akses, dan konfigurasi tetap tanggung jawab pelanggan, dan sebagian besar kebocoran di cloud berasal dari salah konfigurasi.',
      benar: 'Buat tabel tanggung jawab untuk setiap layanan, lalu periksa pengaturan yang menjadi bagianmu: kebijakan akses, bucket publik, dan kunci API.'
    },
    {
      salah: 'Membuat tabel di Supabase atau Firebase tanpa aturan akses.',
      kenapa: 'API yang dibuat otomatis bisa diakses dengan kunci publik yang memang ikut terkirim di aplikasi. Tanpa aturan akses, siapa pun yang memegang kunci itu bisa membaca atau mengubah data.',
      benar: 'Nyalakan Row Level Security atau Security Rules sejak tabel dibuat, dan uji dengan akun lain bahwa data orang lain tidak bisa dibaca.'
    },
    {
      salah: 'Membandingkan biaya cloud dan server sendiri hanya dari harga perangkat.',
      kenapa: 'Server sendiri juga butuh listrik, pendinginan, UPS, internet, cadangan, dan orang yang merawatnya. Cloud juga punya biaya lalu lintas keluar dan layanan tambahan.',
      benar: 'Hitung biaya total selama umur server, dengan skenario pertumbuhan yang realistis.'
    },
    {
      salah: 'Lupa mematikan sumber daya setelah praktik.',
      kenapa: 'VM, disk, dan alamat IP tetap ditagih selama ada, walaupun tidak dipakai.',
      benar: 'Pasang peringatan anggaran, beri label setiap sumber daya, dan hapus semuanya setelah praktik selesai.'
    },
    {
      salah: 'Menyebut setiap server sewaan sebagai cloud.',
      kenapa: 'Definisi NIST mensyaratkan swalayan, elastisitas, dan layanan terukur. Server yang disewa per tahun tanpa bisa ditambah sendiri hanyalah hosting biasa.',
      benar: 'Cek lima karakteristik NIST sebelum menyebut sebuah layanan sebagai cloud.'
    }
  ],

  analogi: `Bayangkan kamu ingin menyediakan **makan siang untuk acara**.

- **Memasak di dapur sendiri**: beli kompor, panci, dan kulkas di awal, lalu bayar gas dan bahan setiap bulan. Mahal di awal, murah kalau dipakai bertahun-tahun. Itulah **server sendiri**.
- **Menyewa dapur kosong** per jam: kompor dan meja disediakan, kamu bawa panci, bahan, dan juru masak sendiri. Itulah **IaaS**.
- **Menyewa dapur lengkap** dengan peralatan dan bumbu dasar: kamu tinggal membawa resep dan memasak. Itulah **PaaS**.
- **Memesan katering**: makanan datang jadi. Itulah **SaaS**.

Apa pun pilihannya, ada satu hal yang tidak pernah diurus pihak lain: **daftar tamu**. Katering tidak tahu siapa yang boleh mengambil makanan. Kalau pintu dibiarkan terbuka, orang lewat pun ikut makan. Itulah tanggung jawab bersama: penyedia mengurus dapur, kamu mengurus siapa yang boleh masuk.

Dan kalau tamunya bertambah 3% setiap bulan, tagihan katering ikut naik, sedangkan dapur sendiri tetap muat sampai suatu hari harus diperbesar.`,

  latihan: [
    'Sebutkan lima karakteristik cloud menurut NIST SP 800-145, dan tunjukkan karakteristik yang tidak dimiliki hosting sewa tahunan.',
    'Bedakan IaaS, PaaS, dan SaaS dari sisi apa yang dikelola pelanggan, dengan satu contoh masing-masing.',
    'Jelaskan model tanggung jawab bersama memakai contoh Row Level Security di Supabase.',
    'Pada contoh kode, kenapa titik impas maju dari bulan ke-36 menjadi bulan ke-21?',
    'Apa itu vendor lock-in, dan bagaimana memilih layanan yang mengurangi risikonya?',
    'Buat tabel tanggung jawab dan perkiraan biaya bulanan untuk salah satu proyekmu yang memakai layanan cloud.'
  ]
});

TOPICS.push({
  id: 'iti-penyimpanan',
  judul: 'Penyimpanan, RAID & Cadangan',
  kategori: 'infra-ti',
  tag: ['penyimpanan', 'DAS', 'NAS', 'SAN', 'RAID', 'backup', '3-2-1', 'RPO', 'RTO'],
  ringkas: 'RAID menjaga layanan tetap berjalan ketika disk rusak; cadangan menyelamatkan data ketika yang rusak adalah datanya sendiri. Keduanya tidak saling menggantikan.',

  fungsi: `**Memilih cara menyimpan data yang cukup cepat, cukup besar, dan bisa dipulihkan ketika terjadi kesalahan.**

Terpakai di:

- **Menyiapkan server** — memilih level RAID untuk disk-disknya
- **Menyimpan berkas tim** — NAS, penyimpanan cloud, atau repositori
- **Merancang cadangan** — seberapa sering, ke mana, dan berapa lama disimpan
- **Menghadapi ransomware** — memastikan ada salinan yang tidak bisa ikut terenkripsi

Kehilangan data paling sering bukan karena disk rusak, melainkan karena **terhapus tidak sengaja, tertimpa, atau dienkripsi ransomware**. RAID tidak menolong sama sekali untuk ketiganya.`,

  feynman: {
    inti: `RAID seperti **menulis catatan dengan kertas karbon**: setiap tulisanmu langsung tercetak di dua lembar. Kalau satu lembar sobek, lembar lain masih ada. Tetapi kalau kamu **salah menulis**, kesalahannya juga tercetak di kedua lembar.

Cadangan seperti **memfotokopi catatan setiap Minggu dan menyimpannya di rumah orang tua**. Kalau kamu salah menulis hari Rabu, kamu masih punya salinan hari Minggu. Aturan praktisnya **3-2-1**: tiga salinan, di dua jenis media, satu di tempat lain. Rumah yang kebakaran menghanguskan semua kertas di dalamnya, termasuk yang dicetak dengan karbon.`,
    istilah: [
      { awam: 'kertas karbon', teknis: 'RAID 1 (mirroring)' },
      { awam: 'fotokopi mingguan', teknis: 'cadangan penuh (full backup)' },
      { awam: 'hanya halaman yang berubah', teknis: 'cadangan inkremental / diferensial' },
      { awam: 'berapa catatan yang boleh hilang', teknis: 'RPO (recovery point objective)' },
      { awam: 'berapa lama boleh tidak bisa bekerja', teknis: 'RTO (recovery time objective)' }
    ],
    uji: [
      'Kenapa RAID 1 tidak menyelamatkan berkas yang terhapus tidak sengaja?',
      'Kenapa memulihkan dari cadangan inkremental butuh lebih banyak set daripada diferensial?',
      'Apakah repositori GitHub bisa dianggap cadangan? Kapan ya dan kapan tidak?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang dan menguji cadangan 3-2-1 untuk folder tugas atau proyekmu, lengkap dengan RPO, RTO, dan uji pemulihan.',
    alat: ['Folder proyek atau tugas', 'Disk eksternal atau flashdisk', 'Satu penyimpanan cloud', 'robocopy (Windows) atau rsync (Linux)'],
    langkah: [
      { judul: 'Tentukan RPO dan RTO',
        isi: `Tanyakan dua hal: **berapa jam kerja yang rela hilang** (RPO) dan **berapa lama boleh tidak bisa mengakses data** (RTO). Untuk tugas yang tenggatnya besok, RPO-nya mungkin satu jam.` },
      { judul: 'Pilih jadwal cadangan',
        isi: `Cadangan penuh mingguan ditambah cadangan harian. Pilih inkremental kalau ruang terbatas, atau diferensial kalau ingin pemulihan cepat.` },
      { judul: 'Buat salinan kedua di media lain',
        isi: `Di Windows: \`robocopy D:\\Tugas E:\\Cadangan\\Tugas /MIR /R:1 /W:1\`. Hati-hati, /MIR juga **menghapus** di tujuan berkas yang sudah tidak ada di sumber. Jadi ini cermin, bukan arsip riwayat.` },
      { judul: 'Buat salinan ketiga di tempat lain',
        isi: `Penyimpanan cloud atau disk yang disimpan di rumah lain. Pastikan salinan ini **tidak selalu tersambung**, agar ransomware di laptop tidak bisa ikut mengenkripsinya.` },
      { judul: 'Uji pemulihan',
        isi: `Pulihkan satu folder ke lokasi lain, buka beberapa berkasnya, dan catat berapa menit prosesnya. Cadangan yang belum pernah diuji pemulihannya belum bisa disebut cadangan.` }
    ],
    cek: [
      'RPO dan RTO tertulis dalam angka',
      'Ada tiga salinan di dua jenis media dan satu di tempat lain',
      'Satu salinan tidak terus-menerus tersambung',
      'Pemulihan sudah diuji dan waktunya dicatat'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — tempat menyimpan, RAID, dan cadangan',

  konsep: `
**Tiga cara menyambungkan penyimpanan**

| Jenis | Cara tersambung | Dilihat server sebagai | Contoh |
|---|---|---|---|
| DAS (direct-attached) | langsung ke satu server | disk lokal | SSD di laptop, disk di dalam server |
| NAS (network-attached) | lewat jaringan, berbagi berkas | folder bersama (SMB, NFS) | NAS kantor, folder bersama |
| SAN (storage area network) | jaringan khusus penyimpanan | disk blok | penyimpanan pusat data untuk VM |

Ada juga **penyimpanan objek** seperti Amazon S3 dan sejenisnya. Berkas disimpan sebagai objek dengan kunci dan diakses lewat HTTP. Cocok untuk cadangan, gambar, dan berkas besar.

**RAID**

| Level | Cara kerja | Kapasitas dari n disk | Disk boleh rusak |
|---|---|---|---|
| RAID 0 | data dipecah ke semua disk | n | 0 |
| RAID 1 | setiap disk berisi salinan sama | 1 | n − 1 |
| RAID 5 | data + satu paritas tersebar | n − 1 | 1 |
| RAID 6 | data + dua paritas | n − 2 | 2 |
| RAID 10 | cermin, lalu dipecah | n / 2 | 1 pasti; lebih bila beda pasangan |

Disk modern berkapasitas besar butuh waktu lama untuk dibangun ulang setelah diganti. Selama itu, RAID 5 tidak punya cadangan sama sekali, sehingga untuk disk besar RAID 6 atau RAID 10 lebih aman.

**RAID bukan cadangan**

RAID melindungi dari **disk rusak**. Ia tidak melindungi dari berkas yang terhapus, tertimpa, rusak karena bug, atau dienkripsi ransomware, karena semua perubahan langsung ditulis ke semua disk.

**Jenis cadangan**

- **Penuh** — semua data. Paling mudah dipulihkan, paling boros ruang.
- **Inkremental** — hanya yang berubah sejak cadangan **terakhir** (penuh atau inkremental). Hemat ruang, tetapi pemulihan butuh rantai panjang.
- **Diferensial** — hanya yang berubah sejak cadangan **penuh** terakhir. Ukurannya membesar setiap hari, tetapi pemulihan cukup dua set.

**Aturan 3-2-1, RPO, dan RTO**

Tiga salinan data, di dua jenis media berbeda, dengan satu salinan di lokasi lain. Versi yang lebih baru menambahkan satu salinan yang tidak bisa diubah atau tidak tersambung, sebagai perlindungan dari ransomware.

**RPO** adalah batas data yang boleh hilang, diukur dalam waktu. Cadangan harian berarti RPO sampai 24 jam. **RTO** adalah batas lama layanan boleh mati sampai pulih. Keduanya ditetapkan dari kebutuhan bisnis dulu, baru teknologinya dipilih.

**Git bukan sistem cadangan untuk berkas besar**

Git menyimpan riwayat setiap versi, sehingga cocok untuk kode dan teks. Tetapi GitHub menolak berkas di atas 100 MB dan menganjurkan repositori tetap kecil. Video, gambar mentah, dan VM butuh penyimpanan lain, misalnya Git LFS, penyimpanan objek, atau disk cadangan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# KAPASITAS RAID (n disk, masing-masing u TB)
#
#   RAID 0  : n * u          tahan 0 disk
#   RAID 1  : u              tahan n-1 disk
#   RAID 5  : (n - 1) * u    tahan 1 disk
#   RAID 6  : (n - 2) * u    tahan 2 disk
#   RAID 10 : (n / 2) * u    tahan 1 disk (pasti)
#
# RANTAI PEMULIHAN hari ke-k setelah cadangan penuh
#
#   inkremental : 1 penuh + k inkremental  -> k + 1 set
#   diferensial : 1 penuh + 1 diferensial  -> 2 set
#
#   ruang inkremental : penuh + k * ubah
#   ruang diferensial : penuh + ubah * (1 + 2 + ... + k)
`,
      penjelasan: `
Contoh kode menghitung lima level RAID untuk empat disk 4 TB. RAID 5 memberi 12 TB dan tahan satu disk rusak. RAID 6 dan RAID 10 sama-sama memberi 8 TB, tetapi RAID 6 tahan dua disk rusak mana pun, sedangkan RAID 10 hanya pasti tahan satu.

Bagian kedua membandingkan pemulihan hari Jumat dengan cadangan penuh hari Minggu dan 10 GB perubahan per hari. Inkremental hanya butuh 250 GB ruang sampai Jumat, tetapi pemulihannya butuh enam set berurutan. Kalau satu set di tengah rusak, semua set sesudahnya tidak bisa dipakai. Diferensial butuh 350 GB, tetapi cukup dua set.

Jadi pilihannya adalah menukar ruang dengan kecepatan dan keandalan pemulihan.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# RAID dan rantai cadangan
# (4 disk x 4 TB; jadwal REKAAN untuk latihan)
# ============================================

N, UKURAN = 4, 4    # jumlah disk, TB per disk

RAID = {
    # level: (kapasitas pakai, disk boleh rusak (pasti), catatan)
    "RAID 0":  (N * UKURAN,        0, "cepat, satu disk rusak = semua hilang"),
    "RAID 1":  (UKURAN,        N - 1, "semua disk berisi salinan yang sama"),
    "RAID 5":  ((N - 1) * UKURAN,  1, "paritas tersebar"),
    "RAID 6":  ((N - 2) * UKURAN,  2, "dua paritas"),
    "RAID 10": (N // 2 * UKURAN,   1, "bisa 2 asal beda pasangan cermin"),
}

print("--- 1. RAID dengan", N, "disk x", UKURAN, "TB ---")
print(f"{'level':<9}{'pakai':>7}{'efisiensi':>11}{'tahan':>7}  catatan")
for level, (pakai, tahan, cat) in RAID.items():
    print(f"{level:<9}{pakai:>5} TB{pakai / (N * UKURAN):>11.0%}{tahan:>7}  {cat}")
print()

# --------------------------------------------
# 2. Cadangan: penuh tiap Minggu, lalu harian
#    inkremental (sejak cadangan terakhir) atau
#    diferensial (sejak cadangan penuh)
# --------------------------------------------
HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"]
PENUH = 200          # GB
UBAH_HARIAN = 10     # GB data baru per hari

print("--- 2. memulihkan data hari Jumat ---")
for jenis in ("inkremental", "diferensial"):
    simpan, rantai = PENUH, ["penuh Minggu"]
    for i in range(1, 6):                 # Senin..Jumat
        if jenis == "inkremental":
            ukuran = UBAH_HARIAN
            rantai.append(HARI[i])
        else:
            ukuran = UBAH_HARIAN * i
            rantai = ["penuh Minggu", HARI[i]]
        simpan += ukuran
    print(f"{jenis:<12} ruang sampai Jumat {simpan:>3} GB; dipulihkan dari {len(rantai)} set:")
    print("             " + " -> ".join(rantai))`
  },

  output: `--- 1. RAID dengan 4 disk x 4 TB ---
level      pakai  efisiensi  tahan  catatan
RAID 0      16 TB       100%      0  cepat, satu disk rusak = semua hilang
RAID 1       4 TB        25%      3  semua disk berisi salinan yang sama
RAID 5      12 TB        75%      1  paritas tersebar
RAID 6       8 TB        50%      2  dua paritas
RAID 10      8 TB        50%      1  bisa 2 asal beda pasangan cermin

--- 2. memulihkan data hari Jumat ---
inkremental  ruang sampai Jumat 250 GB; dipulihkan dari 6 set:
             penuh Minggu -> Senin -> Selasa -> Rabu -> Kamis -> Jumat
diferensial  ruang sampai Jumat 350 GB; dipulihkan dari 2 set:
             penuh Minggu -> Jumat`,

  proyek: [
    {
      nama: 'Situs catatan kuliah ini',
      isi: `Situs ini punya tiga salinan: folder kerja di laptop, repositori di GitHub, dan situs terbit di GitHub Pages. Untuk kode dan teks catatan, ini sudah mendekati 3-2-1. GitHub juga menyimpan riwayat setiap versi, sehingga berkas yang tertimpa bisa dikembalikan dari commit sebelumnya.

Tetapi bahan mentah kuliah, berupa berkas tugas dan materi, sekitar **25,5 GB** dan tidak bisa ikut masuk repositori. GitHub menolak berkas di atas 100 MB dan menganjurkan repositori tetap kecil. Untuk bahan seperti itu, Git bukan tempatnya. Pilihannya adalah penyimpanan cloud terpisah atau disk eksternal yang disimpan di tempat lain, ditambah satu uji pemulihan sesekali.`
    },
    {
      nama: 'UAS Sistem Operasi, replica set MongoDB di dua VM Ubuntu',
      isi: `Disk kedua VM UAS kami bertipe VDI dinamis. Berkasnya hanya 5,16 GB dan 5,19 GB, karena VirtualBox hanya mengambil ruang yang benar-benar sudah ditulis. Itu hemat, tetapi ada konsekuensinya: kalau disk laptop penuh saat VM sedang menulis, VirtualBox menjeda VM secara paksa sampai ruangnya tersedia lagi.

Replica set di UAS itu juga sering disangka cadangan, padahal bukan. Data yang terhapus di primary ikut terhapus di secondary beberapa saat kemudian. Replikasi melindungi dari server mati, seperti RAID melindungi dari disk rusak. Untuk melindungi dari kesalahan, tetap butuh \`mongodump\` berkala ke tempat lain.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap RAID atau replikasi sebagai cadangan.',
      kenapa: 'RAID dan replikasi menyalin setiap perubahan secara langsung, termasuk penghapusan tidak sengaja dan enkripsi oleh ransomware.',
      benar: 'Pakai RAID dan replikasi untuk ketersediaan, dan cadangan terpisah berversi untuk pemulihan dari kesalahan.'
    },
    {
      salah: 'Membuat cadangan tetapi tidak pernah menguji pemulihannya.',
      kenapa: 'Cadangan bisa gagal diam-diam: folder yang salah, berkas yang terkunci, atau rantai inkremental yang rusak. Kegagalan itu baru ketahuan saat dibutuhkan.',
      benar: 'Uji pemulihan secara berkala ke lokasi lain, dan catat waktu yang dibutuhkan untuk dibandingkan dengan RTO.'
    },
    {
      salah: 'Menyimpan semua salinan di tempat yang sama.',
      kenapa: 'Kebakaran, pencurian, atau banjir menghancurkan laptop dan disk eksternal di meja yang sama sekaligus.',
      benar: 'Simpan satu salinan di lokasi lain, misalnya penyimpanan cloud atau disk di rumah lain.'
    },
    {
      salah: 'Membiarkan disk cadangan selalu tersambung.',
      kenapa: 'Ransomware mengenkripsi semua drive yang bisa dijangkau, termasuk disk cadangan yang tersambung.',
      benar: 'Lepas disk cadangan setelah selesai, atau pakai penyimpanan dengan versi yang tidak bisa diubah.'
    },
    {
      salah: 'Memasukkan video dan berkas besar ke repositori Git.',
      kenapa: 'GitHub menolak berkas di atas 100 MB, dan setiap versi berkas besar ikut tersimpan selamanya di riwayat sehingga repositori membengkak.',
      benar: 'Simpan berkas besar di penyimpanan objek, cloud, atau Git LFS, dan biarkan repositori berisi kode dan teks.'
    }
  ],

  analogi: `Bayangkan kamu menulis **catatan kuliah di buku tulis**.

**Kertas karbon** di bawah setiap halaman membuat salinan otomatis. Kalau satu lembar sobek, salinannya masih ada. Itulah **RAID 1**. Tetapi kalau kamu salah menulis rumus, kesalahannya juga tercetak di lembar karbon.

**Fotokopi seluruh buku setiap Minggu** adalah **cadangan penuh**. **Memfotokopi hanya halaman yang ditulis hari itu** adalah **inkremental**: hemat kertas, tetapi untuk menyusun ulang catatan hari Jumat kamu harus menggabungkan fotokopi Minggu, Senin, Selasa, Rabu, Kamis, dan Jumat. **Memfotokopi semua halaman yang berubah sejak Minggu** adalah **diferensial**: tumpukannya makin tebal setiap hari, tetapi cukup dua tumpukan untuk menyusun ulang.

Lalu **aturan 3-2-1**: buku asli di tas, fotokopi di laci kamar, satu fotokopi lagi di rumah orang tua. Kalau kos kebanjiran, catatanmu masih selamat.`,

  latihan: [
    'Bedakan DAS, NAS, dan SAN dari cara tersambung dan cara dilihat oleh server.',
    'Hitung kapasitas dan ketahanan RAID 5, RAID 6, dan RAID 10 untuk enam disk 8 TB.',
    'Kenapa RAID 5 dianggap berisiko untuk disk berkapasitas sangat besar?',
    'Pada contoh kode, kenapa rantai inkremental lebih rentan daripada diferensial?',
    'Jelaskan RPO dan RTO, lalu tentukan angka yang masuk akal untuk folder tugas kuliahmu.',
    'Rancang dan uji cadangan 3-2-1 untuk folder proyekmu, lalu catat waktu pemulihannya.'
  ]
});

TOPICS.push({
  id: 'iti-ketersediaan',
  judul: 'Ketersediaan Tinggi & Pemulihan Bencana',
  kategori: 'infra-ti',
  tag: ['high availability', 'SLA', 'nines', 'redundansi', 'SPOF', 'failover', 'kuorum', 'disaster recovery', 'BCP'],
  ringkas: 'Ketersediaan dihitung, bukan dirasakan: rangkaian seri melemahkan, cabang paralel menguatkan, dan pemungutan suara mayoritas menentukan berapa server yang boleh mati.',

  fungsi: `**Merancang sistem yang tetap melayani ketika sebagian komponennya rusak, dan punya rencana ketika seluruh lokasi tidak bisa dipakai.**

Terpakai di:

- **Membaca SLA penyedia** — apa arti "99,9%" dalam jam henti per tahun
- **Merancang arsitektur** — di mana harus ada cadangan, dan di mana satu titik kegagalan masih bisa diterima
- **Replikasi basis data** — berapa anggota yang dibutuhkan agar failover benar-benar terjadi
- **Rencana pemulihan bencana** — langkah ketika pusat data terbakar, banjir, atau terkena ransomware

Menambah server tidak otomatis menambah ketersediaan. Server cadangan yang tidak bisa mengambil alih sendiri hanya menambah tagihan listrik.`,

  feynman: {
    inti: `Bayangkan **perjalanan pulang kampung** yang harus naik ojek, lalu kereta, lalu bus. Kalau salah satu batal, kamu tidak sampai. Makin banyak sambungan, makin besar peluang gagal. Itulah **rangkaian seri**.

Sekarang bayangkan ada **dua pilihan kereta** di jam yang sama. Cukup satu yang jalan, kamu tetap sampai. Itulah **paralel**, dan itu cara menambah ketersediaan.

Untuk basis data ada aturan tambahan: keputusan siapa pemimpinnya diambil dengan **suara mayoritas**. Dua orang tidak bisa bermusyawarah kalau satu pergi, karena satu suara dari dua belum mayoritas. Itu sebabnya replica set butuh minimal **tiga** anggota.`,
    istilah: [
      { awam: 'sambungan perjalanan berurutan', teknis: 'komponen seri' },
      { awam: 'dua pilihan kereta di jam yang sama', teknis: 'redundansi paralel' },
      { awam: 'satu-satunya jembatan ke desa', teknis: 'single point of failure (SPOF)' },
      { awam: 'pemungutan suara lebih dari separuh', teknis: 'kuorum mayoritas' },
      { awam: 'rencana kalau rumah kebanjiran', teknis: 'disaster recovery plan (DRP)' }
    ],
    uji: [
      'Kenapa sistem dengan tiga komponen 99% justru lebih jarang hidup daripada satu komponen 99%?',
      'Berapa jam henti per tahun yang diizinkan SLA 99,9%?',
      'Kenapa replica set dua anggota tidak bisa failover ketika salah satunya mati?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menggambar rantai ketergantungan sebuah layanan, menghitung ketersediaannya, menemukan SPOF, dan menyusun rencana pemulihan satu halaman.',
    alat: ['Diagram arsitektur layanan', 'Python 3 atau kalkulator', 'Lembar kerja'],
    langkah: [
      { judul: 'Gambar jalur permintaan',
        isi: `Dari pengguna sampai data: DNS → internet → router → server web → basis data → penyimpanan. Setiap kotak yang **harus** hidup agar layanan jalan adalah komponen seri.` },
      { judul: 'Tandai SPOF',
        isi: `Lingkari setiap komponen yang hanya ada satu. Termasuk yang sering terlewat: satu sumber listrik, satu penyedia internet, satu akun admin, satu orang yang tahu kata sandinya.` },
      { judul: 'Hitung ketersediaannya',
        isi: `Kalikan ketersediaan komponen seri. Untuk komponen yang digandakan, hitung peluang keduanya mati bersamaan, lalu kurangkan dari 1. Ubah hasilnya ke jam henti per tahun.` },
      { judul: 'Periksa mekanisme pengambilalihan',
        isi: `Untuk setiap komponen ganda, tanyakan: siapa yang memutuskan cadangan mengambil alih, dan apakah itu otomatis? Untuk klaster, periksa apakah sisa anggota masih mayoritas.` },
      { judul: 'Tulis rencana pemulihan',
        isi: `Satu halaman: skenario bencana, siapa yang dihubungi, dari mana data dipulihkan, urutan layanan yang dihidupkan, dan target RTO serta RPO. Lalu latihkan setidaknya sekali.` }
    ],
    cek: [
      'Diagram memuat semua komponen seri dari pengguna sampai data',
      'Setiap SPOF tertandai, termasuk orang dan akun',
      'Ketersediaan total dihitung dan diubah ke jam henti per tahun',
      'Rencana pemulihan pernah dilatih, bukan hanya ditulis'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — angka sembilan, seri-paralel, dan kuorum',

  konsep: `
**Ketersediaan dan "angka sembilan"**

Ketersediaan = waktu layanan bisa dipakai ÷ total waktu.

| Ketersediaan | Henti per tahun | Henti per bulan (30 hari) |
|---|---|---|
| 99% | sekitar 87,6 jam | sekitar 7,2 jam |
| 99,9% | sekitar 8,8 jam | sekitar 43 menit |
| 99,99% | sekitar 53 menit | sekitar 4,3 menit |
| 99,999% | sekitar 5,3 menit | sekitar 26 detik |

Setiap tambahan satu angka sembilan memotong waktu henti menjadi sepersepuluh, dan biayanya biasanya naik jauh lebih tajam.

**SLA, SLO, dan SLI**

- **SLI** (indicator): yang diukur, misalnya persentase permintaan yang berhasil
- **SLO** (objective): target internal, misalnya 99,9% per bulan
- **SLA** (agreement): janji tertulis ke pelanggan, biasanya disertai kompensasi kalau tidak tercapai. SLA biasanya lebih longgar daripada SLO, supaya ada ruang sebelum kompensasi harus dibayar.

**Seri dan paralel**

- **Seri**: A × B × C. Selalu lebih kecil daripada komponen terlemah.
- **Paralel**: 1 − (1 − A) × (1 − B). Selalu lebih besar daripada komponen terkuat.

Rumus paralel menganggap kedua cabang rusak secara **independen**. Dua server di rak yang sama, di belakang satu UPS, tidak independen. Kalau UPS-nya mati, keduanya ikut mati.

**Failover dan kuorum**

Cadangan baru berguna kalau ada mekanisme yang memindahkan layanan ke sana. Di sistem terdistribusi, keputusan itu diambil dengan **kuorum mayoritas**: lebih dari separuh anggota harus setuju siapa pemimpinnya.

Mayoritas mencegah **split brain**. Kalau jaringan terbelah dua, hanya satu sisi yang bisa punya mayoritas, sehingga tidak ada dua pemimpin yang menerima tulisan berbeda.

Akibatnya, menambah anggota dari ganjil ke genap tidak menambah ketahanan. Tiga anggota tahan satu mati, empat anggota juga hanya tahan satu.

**Pemulihan bencana**

Rencana kelangsungan usaha (BCP) menjawab "bagaimana organisasi tetap berjalan", dan rencana pemulihan bencana (DRP) menjawab "bagaimana sistem TI dihidupkan lagi". NIST SP 800-34 membedakan jenis situs cadangan:

- **Situs dingin (cold site)**: ruangan dan listrik saja; perangkat harus didatangkan. Murah, pemulihan lama.
- **Situs hangat (warm site)**: perangkat sudah ada, data harus dipulihkan dulu.
- **Situs panas (hot site)**: perangkat dan data hampir sinkron; pemulihan dalam hitungan menit sampai jam.

Makin kecil RTO yang diminta, makin panas situs yang dibutuhkan, dan makin mahal.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# SERI    : semua harus hidup
#   A_total = A1 * A2 * ... * An
#
# PARALEL : cukup salah satu hidup (dan rusaknya independen)
#   A_total = 1 - (1 - A1) * (1 - A2) * ... * (1 - An)
#
# HENTI PER TAHUN
#   jam = (1 - A_total) * 365 * 24
#
# KUORUM MAYORITAS untuk n anggota
#   mayoritas  = n // 2 + 1
#   boleh_mati = n - mayoritas
#
#   n = 2 -> mayoritas 2 -> boleh mati 0
#   n = 3 -> mayoritas 2 -> boleh mati 1
`,
      penjelasan: `
Bagian pertama contoh kode memakai angka rekaan: router 99,5%, server 99%, basis data 99%.

Satu server saja tersedia 99%, setara 87,6 jam henti per tahun. Begitu router dan basis data ikut dihitung sebagai rangkaian seri, ketersediaannya **turun** ke 97,52% (217,3 jam). Menggandakan server saja hanya menaikkannya ke 98,50%, karena basis data dan router masih tunggal. Baru setelah ketiga lapisan digandakan, ketersediaannya mencapai 99,98%, atau sekitar 2 jam henti per tahun.

Pelajarannya, **gandakan SPOF yang paling lemah lebih dulu**, bukan komponen yang paling mudah digandakan.

Bagian kedua menurunkan tabel kuorum. Dua anggota butuh dua suara untuk mayoritas, jadi tidak ada satu pun yang boleh mati. Tiga anggota adalah jumlah minimum agar satu kegagalan bisa diatasi.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Menghitung ketersediaan sistem
# (ketersediaan komponen REKAAN untuk latihan)
# ============================================
JAM_SETAHUN = 365 * 24


def henti(a):
    jam = (1 - a) * JAM_SETAHUN
    return f"{jam:6.1f} jam" if jam >= 1 else f"{jam * 60:6.1f} menit"


def seri(*a):            # semua harus hidup
    hasil = 1.0
    for x in a:
        hasil *= x
    return hasil


def paralel(*a):         # cukup salah satu hidup
    mati = 1.0
    for x in a:
        mati *= 1 - x
    return 1 - mati


ROUTER, SERVER, DB = 0.995, 0.99, 0.99

print("--- 1. seri dan paralel ---")
kasus = {
    "satu server":                      SERVER,
    "router -> server -> DB":           seri(ROUTER, SERVER, DB),
    "router -> 2 server -> DB":         seri(ROUTER, paralel(SERVER, SERVER), DB),
    "router -> 2 server -> 2 DB":       seri(ROUTER, paralel(SERVER, SERVER), paralel(DB, DB)),
    "2 router -> 2 server -> 2 DB":     seri(paralel(ROUTER, ROUTER), paralel(SERVER, SERVER), paralel(DB, DB)),
}
for nama, a in kasus.items():
    print(f"{nama:<32}{a:>9.4%}   henti/tahun {henti(a)}")
print()

print("--- 2. kuorum mayoritas (misalnya replica set) ---")
print(f"{'anggota':>7}{'mayoritas':>11}{'boleh mati':>12}")
for n in range(1, 6):
    mayor = n // 2 + 1
    print(f"{n:>7}{mayor:>11}{n - mayor:>12}")`
  },

  output: `--- 1. seri dan paralel ---
satu server                      99.0000%   henti/tahun   87.6 jam
router -> server -> DB           97.5199%   henti/tahun  217.3 jam
router -> 2 server -> DB         98.4951%   henti/tahun  131.8 jam
router -> 2 server -> 2 DB       99.4801%   henti/tahun   45.5 jam
2 router -> 2 server -> 2 DB     99.9775%   henti/tahun    2.0 jam

--- 2. kuorum mayoritas (misalnya replica set) ---
anggota  mayoritas  boleh mati
      1          1           0
      2          2           0
      3          2           1
      4          3           1
      5          3           2`,

  proyek: [
    {
      nama: 'UAS Sistem Operasi, replica set MongoDB di dua VM Ubuntu',
      isi: `UAS kami membangun replica set MongoDB dengan **dua anggota**, satu di setiap VM. Ini terlihat seperti sistem dengan cadangan, tetapi tabel kuorum di contoh kode menunjukkan masalahnya. Dengan dua anggota, mayoritasnya dua. Kalau satu VM mati, anggota yang tersisa hanya melihat satu suara dari dua. Kalau yang mati adalah primary, sisanya tidak bisa memilih dirinya menjadi primary. Kalau yang mati adalah secondary, primary justru turun menjadi secondary karena tidak lagi melihat mayoritas. Dalam kedua kasus, aplikasi tidak bisa menulis lagi.

Jadi untuk ketersediaan **tulis**, replica set dua anggota tidak lebih baik daripada satu server. Ia justru punya dua titik yang bisa membuat tulisan berhenti. Datanya memang tersalin ke dua tempat, dan itu tetap berguna, tetapi tidak ada failover otomatis.

Perbaikannya sesuai dokumentasi MongoDB: tambah anggota ketiga, atau **arbiter**, yaitu anggota yang hanya ikut memberi suara tanpa menyimpan data. Arbiter cukup kecil untuk dijalankan di VM ketiga yang sangat ringan. Kalau sumber dayanya cukup, anggota ketiga yang menyimpan data lebih baik, karena arbiter tidak menambah salinan data.

Satu hal lagi: kedua VM berjalan di **laptop yang sama**. Kalau laptopnya mati, keduanya ikut mati. Rumus paralel tidak berlaku karena kegagalannya tidak independen. Untuk praktik UAS itu wajar, tetapi di produksi anggota replica set dipisahkan ke mesin, rak, bahkan lokasi yang berbeda.`
    },
    {
      nama: 'Router MikroTik di Praktikum Jarkom (laporan kelompok Pertemuan 5 dan 6)',
      isi: `Di praktikum, setiap kelompok memakai satu router dengan port ether1 tersambung ke jaringan lab dan port lokal untuk dua atau tiga laptop. Dari sisi ketersediaan, router itu adalah SPOF: semua laptop kelompok kehilangan akses begitu router atau kabel ether1-nya bermasalah.

Di jaringan kantor, titik seperti ini biasanya diatasi dengan dua router yang berbagi satu alamat gateway virtual lewat protokol seperti **VRRP**, yang juga didukung RouterOS. Laptop tetap memakai satu alamat gateway, dan router cadangan mengambil alih alamat itu kalau router utama mati.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap dua server otomatis berarti sistem tahan kegagalan.',
      kenapa: 'Tanpa mekanisme pengambilalihan, server kedua hanya diam. Pada klaster dengan kuorum mayoritas, dua anggota bahkan tidak tahan satu kegagalan pun.',
      benar: 'Pastikan ada failover otomatis, dan untuk klaster pakai minimal tiga anggota atau dua anggota plus arbiter.'
    },
    {
      salah: 'Menggandakan komponen yang mudah, tetapi membiarkan SPOF yang lebih lemah.',
      kenapa: 'Ketersediaan seri dibatasi komponen terlemah. Menggandakan server tidak banyak membantu kalau basis data dan router masih tunggal.',
      benar: 'Hitung ketersediaan setiap lapisan dan gandakan yang paling lemah lebih dulu.'
    },
    {
      salah: 'Memakai rumus paralel untuk dua komponen yang bergantung pada hal yang sama.',
      kenapa: 'Dua server di rak yang sama, di belakang satu UPS dan satu switch, bisa mati bersamaan. Kegagalannya tidak independen.',
      benar: 'Pisahkan cadangan ke sumber daya, jaringan, dan lokasi yang berbeda, atau hitung komponen bersama itu sebagai seri.'
    },
    {
      salah: 'Menambah anggota klaster dari tiga menjadi empat agar lebih tahan.',
      kenapa: 'Mayoritas dari empat adalah tiga, jadi empat anggota tetap hanya tahan satu kegagalan, sama seperti tiga.',
      benar: 'Tambah dari ganjil ke ganjil: tiga ke lima untuk tahan dua kegagalan.'
    },
    {
      salah: 'Menulis rencana pemulihan bencana tetapi tidak pernah melatihnya.',
      kenapa: 'Langkah yang belum pernah dijalankan sering gagal karena kata sandi yang hilang, cadangan yang tidak lengkap, atau urutan yang salah.',
      benar: 'Latih rencana itu secara berkala, catat waktunya, dan perbaiki langkah yang macet.'
    }
  ],

  analogi: `Bayangkan **perjalanan pulang kampung**: ojek ke stasiun, kereta ke kota, lalu bus ke desa. Masing-masing tepat waktu 99 dari 100 kali. Peluang ketiganya lancar hanya sekitar 97 dari 100. Setiap sambungan tambahan menurunkan peluang sampai. Itulah **seri**.

Kalau di stasiun ada **dua kereta** ke kota di jam yang sama, kamu cukup butuh salah satunya. Peluang keduanya batal bersamaan sangat kecil. Itulah **paralel**. Tetapi kalau kedua kereta itu memakai **rel yang sama** dan relnya putus, keduanya batal bersamaan. Itulah kegagalan yang tidak independen.

Lalu bayangkan **panitia dua orang** yang setiap keputusannya harus disetujui mayoritas. Kalau satu orang sakit, yang tersisa hanya punya satu suara dari dua, dan tidak ada keputusan yang bisa diambil. Panitia tiga orang masih bisa memutuskan walaupun satu sakit. Itulah **kuorum**.

Dan **rencana pemulihan bencana** adalah rencana kalau stasiunnya kebanjiran: lewat jalur mana, naik apa, siapa yang dihubungi. Rencana itu baru terbukti setelah pernah dicoba.`,

  latihan: [
    'Ubah SLA 99,95% menjadi menit henti per bulan (30 hari).',
    'Bedakan SLI, SLO, dan SLA dengan contoh layanan LMS kampus.',
    'Pada contoh kode, kenapa menggandakan server saja hanya menaikkan ketersediaan dari 97,52% ke 98,50%?',
    'Jelaskan kenapa replica set dua anggota tidak bisa failover, dan dua cara memperbaikinya.',
    'Kenapa klaster empat anggota tidak lebih tahan kegagalan daripada tiga anggota?',
    'Gambar jalur permintaan salah satu proyekmu, tandai semua SPOF, lalu hitung ketersediaannya dengan angka perkiraan.'
  ]
});

TOPICS.push({
  id: 'iti-pusat-data',
  judul: 'Pusat Data, Daya & Pemantauan',
  kategori: 'infra-ti',
  tag: ['pusat data', 'UPS', 'genset', 'pendinginan', 'PUE', 'Tier', 'pemantauan', 'SNMP', 'golden signals', 'capacity forecast'],
  ringkas: 'Server butuh listrik yang tidak putus, udara yang cukup dingin, dan mata yang terus mengawasi; ketiganya menentukan apakah infrastruktur yang dirancang benar-benar berjalan.',

  fungsi: `**Memahami lapisan fisik yang menopang semua server, dan cara mengetahui ada masalah sebelum pengguna yang melaporkannya.**

Terpakai di:

- **Ruang server kampus atau kantor** — UPS, AC, rak, dan pengaturan kabel
- **Memilih penyedia colocation atau cloud** — membaca klaim Tier dan efisiensi energi
- **Pemantauan layanan** — dasbor, ambang peringatan, dan pemeriksaan kesehatan
- **Perencanaan kapasitas** — meramal kapan disk, RAM, atau bandwidth habis

Sebagian besar gangguan besar bukan kejutan. Tanda-tandanya biasanya sudah terlihat di data pemantauan, tetapi tidak ada yang membacanya.`,

  feynman: {
    inti: `Pusat data seperti **ruang ICU untuk komputer**. Pasiennya harus dapat listrik tanpa putus (UPS dan genset), suhu ruangan dijaga (pendingin), dan ada monitor yang terus menampilkan detak jantung serta alarm kalau ada yang tidak normal (pemantauan).

PUE mengukur **seberapa boros rumah sakitnya**: dari semua listrik yang dibayar, berapa yang benar-benar sampai ke pasien dan berapa yang habis untuk AC dan lampu. Angka 1,0 berarti semuanya sampai ke pasien.

Pemantauan yang baik tidak hanya bertanya "pasien masih bernapas?" (ping), tetapi juga "pasien bisa menjawab pertanyaan?" (pemeriksaan tingkat aplikasi).`,
    istilah: [
      { awam: 'aki cadangan saat listrik padam', teknis: 'UPS (uninterruptible power supply)' },
      { awam: 'mesin listrik cadangan untuk padam lama', teknis: 'genset (generator)' },
      { awam: 'seberapa boros listrik gedungnya', teknis: 'PUE (power usage effectiveness)' },
      { awam: 'tingkat kesiapan gedung', teknis: 'klasifikasi Tier Uptime Institute' },
      { awam: 'monitor detak jantung', teknis: 'pemantauan metrik dan pemeriksaan kesehatan' }
    ],
    uji: [
      'Kenapa UPS saja tidak cukup untuk padam listrik berjam-jam?',
      'Pusat data dengan PUE 2,0 memakai berapa banyak energi untuk hal di luar server?',
      'Kenapa ping yang berhasil belum membuktikan layanan web berjalan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memasang pemantauan sederhana untuk satu layanan, menentukan ambang peringatan yang masuk akal, dan meramal kapan sumber dayanya habis.',
    alat: ['Satu layanan web (proyek sendiri atau VM latihan)', 'Uptime Kuma, Prometheus + Grafana, atau skrip sederhana', 'Python 3 untuk ramalan'],
    langkah: [
      { judul: 'Pilih apa yang diukur',
        isi: `Gunakan empat sinyal emas dari buku Site Reliability Engineering Google: **latensi** (berapa lama), **lalu lintas** (berapa banyak), **error** (berapa yang gagal), dan **saturasi** (seberapa penuh sumber dayanya).` },
      { judul: 'Pasang tiga lapis pemeriksaan',
        isi: `Ping ke server, cek port 443 terbuka, dan permintaan HTTP ke halaman kesehatan seperti \`/sehat\` yang ikut memeriksa koneksi basis data. Bandingkan hasilnya ketika basis data sengaja dimatikan.` },
      { judul: 'Tentukan ambang peringatan',
        isi: `Peringatan harus bisa ditindaklanjuti. Misalnya disk 80% (rencanakan), 90% (segera tangani), atau error di atas 1% selama 5 menit. Hindari peringatan yang sering muncul tetapi selalu diabaikan.` },
      { judul: 'Simpan riwayatnya',
        isi: `Catat pemakaian disk, RAM, dan lalu lintas setiap hari. Tanpa riwayat, tidak ada tren yang bisa dibaca.` },
      { judul: 'Ramalkan kapan habis',
        isi: `Tarik garis tren dari riwayat itu dan hitung kapan ambang 80% dan 100% tercapai. Jadwalkan penambahan kapasitas sebelum ambang 80%.` }
    ],
    cek: [
      'Empat sinyal emas terukur untuk layanannya',
      'Pemeriksaan tingkat aplikasi menangkap basis data yang mati, bukan hanya ping',
      'Setiap peringatan punya tindakan yang jelas',
      'Ada ramalan tanggal kapasitas habis dari data riwayat'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — daya, pendinginan, Tier, dan pemantauan',

  konsep: `
**Rantai daya**

Listrik PLN → panel distribusi → **UPS** → PDU di rak → catu daya server. Kalau PLN padam, UPS langsung mengambil alih dari baterainya. Baterai itu biasanya hanya dirancang untuk bertahan beberapa menit, cukup sampai **genset** menyala dan stabil. Genset yang menanggung padam berjam-jam, selama bahan bakarnya ada.

| Jenis UPS | Cara kerja | Cocok untuk |
|---|---|---|
| Offline / standby | beban memakai listrik PLN; baterai baru tersambung saat padam | PC dan perangkat kecil |
| Line-interactive | seperti standby, ditambah pengatur tegangan untuk naik turun ringan | ruang server kecil |
| Online (double conversion) | listrik selalu diubah ke DC lalu kembali ke AC, jadi tidak ada jeda pindah | pusat data |

Server dengan **dua catu daya** sebaiknya disambungkan ke dua jalur listrik yang berbeda. Kalau keduanya dicolok ke PDU yang sama, redundansinya hilang.

**Pendinginan**

Hampir semua listrik yang masuk ke server berubah menjadi panas. ASHRAE merekomendasikan suhu udara masuk server sekitar **18–27 °C**. Rak disusun **lorong dingin dan lorong panas**: bagian depan server saling berhadapan menghirup udara dingin, dan bagian belakang membuang udara panas ke lorong lain. Menyekat salah satu lorong mencegah udara panas dan dingin bercampur, dan biasanya cara paling murah untuk memperbaiki efisiensi.

**PUE**

PUE didefinisikan oleh The Green Grid:

PUE = energi total fasilitas ÷ energi perangkat TI

Angka idealnya 1,0, artinya semua energi dipakai perangkat TI. PUE 2,0 berarti untuk setiap 1 kWh yang dipakai server, ada 1 kWh lagi untuk pendinginan, UPS, dan penerangan. Survei Uptime Institute beberapa tahun terakhir melaporkan rata-rata PUE pusat data di sekitar 1,5-an.

**Klasifikasi Tier Uptime Institute**

| Tier | Nama | Inti persyaratannya |
|---|---|---|
| I | Basic Capacity | ada UPS, pendingin, dan genset khusus, tanpa cadangan komponen |
| II | Redundant Capacity Components | komponen daya dan pendingin punya cadangan |
| III | Concurrently Maintainable | setiap komponen bisa dirawat tanpa mematikan perangkat TI |
| IV | Fault Tolerant | satu kegagalan apa pun tidak memengaruhi perangkat TI |

Sertifikasi Tier dikeluarkan Uptime Institute setelah peninjauan desain dan bangunan. Klaim "setara Tier III" tanpa sertifikat hanyalah klaim pemasaran.

**Pemantauan**

- **Metrik**: angka berkala, seperti CPU, RAM, disk, dan latensi
- **Log**: catatan kejadian, seperti error, login, dan permintaan
- **Pemeriksaan sintetis**: permintaan uji dari luar, seperti ping, port, dan HTTP

Perangkat jaringan seperti router dan switch biasanya dipantau lewat **SNMP**. Untuk server, alat seperti Prometheus mengumpulkan metrik, dan Grafana menampilkannya sebagai dasbor.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# RAMALAN KAPASITAS (tren garis lurus, regresi sederhana)
#
#   pakai(hari) = potong + miring * hari
#   miring      = sum((x - rx)(y - ry)) / sum((x - rx)^2)
#   hari_habis  = (target - potong) / miring - hari_terakhir
#
# PUE
#
#   PUE = (energi_TI + energi_non_TI) / energi_TI
#
# PEMERIKSAAN BERLAPIS
#
#   ping       -> apakah mesinnya terjangkau?   (bisa diblokir)
#   port 443   -> apakah prosesnya mendengar?    (belum tentu sehat)
#   GET /sehat -> apakah layanannya BENAR jalan? (ikut cek basis data)
`,
      penjelasan: `
Bagian pertama contoh kode menarik garis tren dari 10 hari data pemakaian disk rekaan. Pertumbuhannya sekitar 5,48 GB per hari, jadi disk 500 GB akan mencapai 80% sekitar 7 hari lagi dan penuh sekitar 25 hari lagi. Ambang 80% memberi waktu seminggu untuk menambah disk atau membersihkan data, tanpa terburu-buru.

Garis lurus adalah ramalan paling sederhana. Pertumbuhan yang musiman, misalnya melonjak saat pendaftaran semester, butuh model yang memperhitungkan pola itu.

Bagian kedua menghitung PUE untuk tiga skenario dengan beban TI yang sama, 120 kW. Menyekat lorong panas dan dingin menurunkan PUE dari 1,90 ke 1,55, karena pendingin tidak lagi melawan udara panas yang bercampur.

Bagian ketiga memperlihatkan kenapa pemeriksaan harus berlapis. Ping gagal karena ICMP diblokir, padahal mesinnya hidup. Port 443 terbuka, padahal aplikasinya tidak bisa menyentuh basis data. Hanya pemeriksaan tingkat aplikasi yang melaporkan keadaan sebenarnya.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Dari data pantauan ke keputusan
# (data REKAAN untuk latihan)
# ============================================

# --------------------------------------------
# 1. Kapan disk penuh? Tren garis lurus dari
#    pemakaian harian (GB) selama 10 hari
# --------------------------------------------
KAPASITAS = 500
pakai = [312, 318, 321, 327, 334, 338, 345, 349, 356, 361]
n = len(pakai)
x = list(range(n))
rx, ry = sum(x) / n, sum(pakai) / n
miring = sum((a - rx) * (b - ry) for a, b in zip(x, pakai)) / sum((a - rx) ** 2 for a in x)
potong = ry - miring * rx

print("--- 1. ramalan kapasitas disk ---")
print(f"pertumbuhan rata-rata : {miring:.2f} GB/hari")
for ambang in (0.8, 0.9, 1.0):
    target = KAPASITAS * ambang
    hari = (target - potong) / miring - (n - 1)
    print(f"mencapai {ambang:>4.0%} ({target:>3.0f} GB) : sekitar {hari:5.1f} hari lagi")
print()

# --------------------------------------------
# 2. Efisiensi daya pusat data (PUE)
#    PUE = energi total fasilitas / energi TI
# --------------------------------------------
print("--- 2. PUE ---")
TI = 120.0                         # kW untuk server, storage, jaringan
skenario = {
    "AC lama, tanpa sekat lorong": 108.0,
    "sekat lorong panas/dingin":    66.0,
    "pendinginan udara luar":       30.0,
}
for nama, non_ti in skenario.items():
    pue = (TI + non_ti) / TI
    print(f"{nama:<30} PUE {pue:.2f}  (non-TI {non_ti:>5.1f} kW)")
print()

# --------------------------------------------
# 3. Pemeriksaan dari luar: ping saja bisa menipu
# --------------------------------------------
print("--- 3. tiga cara memeriksa layanan web ---")
hasil = {
    "ping (ICMP)":         "gagal: ICMP diblokir firewall",
    "port 443 terbuka":    "berhasil",
    "GET /sehat -> 200":   "gagal: basis data tidak terjangkau",
}
for cara, h in hasil.items():
    print(f"{cara:<20}{h}")
print("kesimpulan: hanya pemeriksaan tingkat aplikasi yang menangkap masalah sebenarnya")`
  },

  output: `--- 1. ramalan kapasitas disk ---
pertumbuhan rata-rata : 5.48 GB/hari
mencapai  80% (400 GB) : sekitar   7.2 hari lagi
mencapai  90% (450 GB) : sekitar  16.3 hari lagi
mencapai 100% (500 GB) : sekitar  25.4 hari lagi

--- 2. PUE ---
AC lama, tanpa sekat lorong    PUE 1.90  (non-TI 108.0 kW)
sekat lorong panas/dingin      PUE 1.55  (non-TI  66.0 kW)
pendinginan udara luar         PUE 1.25  (non-TI  30.0 kW)

--- 3. tiga cara memeriksa layanan web ---
ping (ICMP)         gagal: ICMP diblokir firewall
port 443 terbuka    berhasil
GET /sehat -> 200   gagal: basis data tidak terjangkau
kesimpulan: hanya pemeriksaan tingkat aplikasi yang menangkap masalah sebenarnya`,

  proyek: [
    {
      nama: 'Router MikroTik di Praktikum Jarkom (laporan kelompok Pertemuan 5 dan 6)',
      isi: `Laporan Pertemuan 6 menulis hasil \`ping 8.8.8.8\` sebagai "Reply". Screenshot-nya menunjukkan setiap balasan datang dari **192.168.100.9** dengan status **host prohibited**, bukan dari 8.8.8.8. Di Pertemuan 5, ping yang sama berakhir 100% packet loss. Pada saat yang sama, \`ping google.com\` dari router berhasil 20 dari 20 kali.

Ini persis jebakan pemeriksaan satu lapis di contoh kode. Kalau pemantauan hanya memakai ping ke 8.8.8.8, jaringan lab akan dilaporkan "mati" setiap saat, padahal internetnya berjalan, hanya ICMP ke alamat itu yang ditolak. Sebaliknya, membaca "Reply" tanpa melihat kolom alamatnya membuat penolakan terbaca sebagai keberhasilan. Pemeriksaan yang lebih tepat untuk "apakah internet jalan" adalah permintaan nyata ke layanan yang dibutuhkan, misalnya resolusi DNS lalu permintaan HTTP.`
    },
    {
      nama: 'UAS Sistem Operasi, replica set MongoDB di dua VM Ubuntu',
      isi: `Log VirtualBox UAS kami ternyata berisi data pemantauan yang berguna. Setiap kali VM dinyalakan, VirtualBox mencatat RAM host yang tersedia. Di sesi-sesi awal hari pengerjaan, angkanya masih 3.148 sampai 4.136 MB. Di sesi terakhir, VM pertama menyala dengan 1.658 MB tersedia, dan dua menit kemudian VM kedua hanya mendapati 1.166 MB. Padahal setiap VM dijatahi 2.352 MB.

Angka-angka itu menunjukkan dua hal. Pertama, kapasitas bebas berubah-ubah tergantung apa lagi yang berjalan di laptop, jadi angka saat paling sibuk yang menentukan. Kedua, peringatannya sebenarnya sudah tercatat di log (lihat topik pertama). Yang kurang adalah kebiasaan membacanya dan ambang yang memicu peringatan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memantau layanan hanya dengan ping.',
      kenapa: 'Ping bisa gagal karena ICMP diblokir walaupun layanan sehat, dan bisa berhasil walaupun aplikasinya rusak atau basis datanya mati.',
      benar: 'Pakai pemeriksaan berlapis, dengan pemeriksaan tingkat aplikasi yang ikut menguji ketergantungan pentingnya.'
    },
    {
      salah: 'Mengira UPS bisa menanggung padam listrik berjam-jam.',
      kenapa: 'Baterai UPS di pusat data umumnya hanya dirancang untuk beberapa menit, cukup sampai genset menyala.',
      benar: 'Pasangkan UPS dengan genset dan uji keduanya secara berkala, termasuk perpindahan otomatisnya.'
    },
    {
      salah: 'Mencolok dua catu daya server ke PDU atau jalur listrik yang sama.',
      kenapa: 'Kalau PDU atau jalur itu mati, kedua catu daya ikut mati dan redundansinya tidak berguna.',
      benar: 'Sambungkan setiap catu daya ke jalur listrik yang berbeda, idealnya dengan UPS yang berbeda.'
    },
    {
      salah: 'Memasang terlalu banyak peringatan.',
      kenapa: 'Peringatan yang sering muncul tetapi tidak perlu ditindaklanjuti membuat orang terbiasa mengabaikannya, termasuk peringatan yang penting.',
      benar: 'Setiap peringatan harus punya tindakan yang jelas. Hapus atau naikkan ambang peringatan yang selalu diabaikan.'
    },
    {
      salah: 'Menambah kapasitas setelah sumber dayanya habis.',
      kenapa: 'Saat disk penuh atau RAM habis, layanan sudah terganggu, dan pengadaan perangkat butuh waktu.',
      benar: 'Simpan riwayat pemakaian, ramalkan trennya, dan jadwalkan penambahan sebelum ambang 80% tercapai.'
    }
  ],

  analogi: `Bayangkan **ruang ICU di rumah sakit**.

**Listriknya** tidak boleh putus sedetik pun. Kalau PLN padam, aki cadangan langsung mengambil alih beberapa menit, cukup sampai genset rumah sakit menyala. Itulah **UPS dan genset**. Alat penting dicolok ke dua sumber listrik berbeda, supaya satu stopkontak rusak tidak mematikan alatnya.

**Suhu ruangan** dijaga. AC diarahkan supaya udara dingin sampai ke pasien dan udara panas dibuang lewat jalur lain, tidak berputar-putar di ruangan. Itulah **lorong dingin dan lorong panas**.

**Tagihan listrik** rumah sakit itu bisa dibandingkan: dari setiap 2 kWh yang dibayar, berapa yang benar-benar dipakai alat medis? Kalau separuhnya habis untuk AC dan lampu, PUE-nya 2,0.

Dan **monitor pasien** tidak hanya menampilkan apakah pasien bernapas. Perawat juga bertanya "Bapak bisa mendengar saya?", karena pasien yang bernapas belum tentu sadar. Itulah bedanya **ping** dengan **pemeriksaan tingkat aplikasi**. Grafik suhu tubuh selama seminggu membantu dokter melihat tren sebelum demamnya memuncak. Itulah **ramalan kapasitas**.`,

  latihan: [
    'Jelaskan rantai daya dari PLN sampai server, dan peran UPS serta genset di dalamnya.',
    'Bedakan UPS offline, line-interactive, dan online double conversion.',
    'Hitung PUE pusat data yang memakai 500 kW untuk TI dan 250 kW untuk pendinginan serta lainnya.',
    'Bedakan Tier II dan Tier III menurut Uptime Institute.',
    'Pada contoh kode, kenapa ambang 80% lebih berguna daripada menunggu disk penuh?',
    'Pasang pemantauan tiga lapis untuk salah satu proyekmu, lalu matikan basis datanya dan catat lapis mana yang menangkap masalah itu.'
  ]
});

TOPICS.push({
  id: 'infra-jaringan-layanan',
  judul: 'Load Balancer, CDN, IaC & Layanan TI',
  kategori: 'infra-ti',
  tag: [
    'load balancer',
    'CDN',
    'SDN',
    'Infrastructure as Code',
    'Terraform',
    'ITIL',
    'SLA',
    'LDAP',
    'Active Directory'
  ],
  ringkas: 'Membagi beban ke banyak peladen, mendekatkan isi ke pengguna, dan mengelola semuanya lewat kode dan kesepakatan.',
  fungsi: `**Menyambungkan komponen infrastruktur menjadi layanan yang bisa diandalkan.**

- **Load balancer** membagi pengunjung ke beberapa peladen.
- **CDN** menyimpan salinan isi di dekat pengguna.
- **Infrastructure as Code** membuat peladen dari berkas, bukan dari klik.
- **Direktori** menyatukan akun seluruh kantor.
- **ITIL dan SLA** mengatur apa yang dijanjikan kepada pengguna, dan apa yang terjadi saat gagal.

Terpakai di:

- **Situs dengan banyak pengunjung** — hampir semuanya memakai load balancer dan CDN
- **Kantor dan kampus** — satu akun untuk semua komputer
- **Tim operasional** — meja bantuan, pencatatan gangguan, jadwal perubahan`,
  feynman: {
    inti: `**Load balancer** itu petugas di pintu bank yang mengarahkan nasabah ke loket yang kosong. Kalau satu petugas loket sakit, antreannya dialihkan. Nasabah tidak perlu tahu.

**CDN** itu gudang cabang. Barang tidak dikirim dari Jakarta setiap kali ada pesanan di Makassar.

**Infrastructure as Code** itu resep tertulis. Dapur baru bisa dibuka dengan rasa yang sama, dan perubahan resepnya tercatat.

**SLA** itu janji di brosur: "Listrik padam paling lama 4 jam sebulan."`,
    istilah: [
      {
        awam: 'petugas yang mengarahkan ke loket',
        teknis: 'load balancer'
      },
      {
        awam: '"loket tiga masih buka?"',
        teknis: 'health check'
      },
      {
        awam: 'gudang cabang',
        teknis: 'CDN'
      },
      {
        awam: 'resep tertulis untuk peladen',
        teknis: 'Infrastructure as Code'
      },
      {
        awam: 'buku induk pegawai',
        teknis: 'direktori (LDAP, Active Directory)'
      },
      {
        awam: 'janji di brosur',
        teknis: 'SLA'
      }
    ],
    uji: [
      'Apa yang terjadi kalau load balancer-nya sendiri mati?',
      'Isi apa yang tidak boleh disimpan di CDN?',
      'Berapa menit gangguan sebulan yang diizinkan SLA 99,9%?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung manfaat load balancer dan CDN, dan menerjemahkan persen SLA menjadi menit.',
    alat: [
      'Python 3',
      'DevTools di browser'
    ],
    langkah: [
      {
        judul: 'Lihat CDN bekerja',
        isi: 'Buka sebuah situs besar, lalu periksa header balasan gambarnya di tab Network. Cari `cache-control`, `age`, atau `x-cache`.'
      },
      {
        judul: 'Bandingkan cara membagi',
        isi: 'Jalankan contoh kode. Lihat apa yang terjadi pada round robin kalau satu peladen lebih lambat.'
      },
      {
        judul: 'Hitung SLA',
        isi: 'Ubah 99%, 99,9%, dan 99,99% menjadi menit per bulan.'
      },
      {
        judul: 'Tulis infrastruktur sebagai data',
        isi: 'Daftar peladenmu ditulis di satu berkas. Bandingkan dengan keadaan sekarang, lalu cetak selisihnya. Itulah inti Terraform.'
      },
      {
        judul: 'Buat alur gangguan',
        isi: 'Dari laporan pengguna sampai selesai, siapa melakukan apa, dan dalam berapa menit?'
      }
    ],
    cek: [
      'Peladen yang mati tidak lagi menerima pengunjung',
      'Menjalankan IaC dua kali tidak membuat peladen ganda',
      'Kamu bisa membedakan insiden dan masalah'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',
  konsep: `**Load balancer**

| Cara membagi | Cocok untuk |
|---|---|
| Round robin | peladen setara, permintaan seragam |
| Berbobot | peladen berbeda kekuatan |
| Least connections | lama permintaan berbeda-beda |
| Hash alamat | pengguna harus kembali ke peladen yang sama |

- **Layer 4** melihat alamat dan port saja. Cepat.
- **Layer 7** membaca HTTP, jadi bisa mengarahkan \`/api\` dan \`/gambar\` ke tempat berbeda.
- **Sesi** jangan disimpan di satu peladen. Simpan di tempat bersama, misalnya Redis.
- Load balancer juga harus **sepasang**, supaya tidak menjadi titik tunggal kegagalan.

**CDN**

Salinan disimpan di *edge* yang dekat dengan pengguna. Cocok untuk gambar, CSS, JavaScript, dan video. Halaman berisi data pribadi harus diberi \`Cache-Control: private\` atau \`no-store\`. Kalau tidak, orang lain bisa menerima halaman milikmu.

**SDN** (*Software-Defined Networking*) memisahkan otak jaringan dari perangkatnya. Aturan dibuat di satu pengendali, lalu dikirim ke semua switch.

**Infrastructure as Code**

- **Deklaratif** (Terraform): tulis hasil akhir yang diinginkan
- **Prosedural** (skrip): tulis langkahnya
- Ciri terpenting **idempoten**: dijalankan dua kali, hasilnya sama
- Kode disimpan di Git, jadi setiap perubahan punya penulis dan alasan

**Layanan direktori**: LDAP adalah protokolnya. Active Directory adalah produk Microsoft yang memakainya. Pegawai keluar cukup dinonaktifkan di satu tempat.

**Manajemen layanan TI (ITIL)**

| Istilah | Artinya | Tujuan |
|---|---|---|
| Insiden | layanan terganggu | pulihkan secepatnya |
| Masalah | penyebab insiden | cari akarnya |
| Perubahan | penambahan atau penggantian | kendalikan risikonya |
| Permintaan layanan | hal rutin, misalnya atur ulang kata sandi | layani |

**SLA** janji ke pelanggan, **SLO** target di dalam tim, dan **SLI** angka yang diukur. SLO dibuat lebih ketat daripada SLA, supaya ada waktu bertindak sebelum janji dilanggar.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `for sla in (99, 99.9, 99.99):
    print(sla, "% ->", round((100 - sla) / 100 * 30 * 24 * 60, 1), "menit gangguan per 30 hari")`,
      penjelasan: `Beda 99% dan 99,99% terlihat kecil di brosur. Dalam menit, bedanya antara **tujuh jam** dan **empat menit**.

Empat menit lebih pendek daripada waktu yang dibutuhkan seseorang untuk bangun, membuka laptop, dan masuk. Jadi 99,99% tidak bisa dicapai dengan manusia yang siaga. Pemulihannya harus otomatis.

Setiap tambahan angka sembilan biasanya jauh lebih mahal. Tanyakan dulu apakah penggunanya memang membutuhkannya.`
    }
  ],
  kode: {
    python: String.raw`import heapq

# ---------- 1. Load balancer: round robin lawan least connections ----------
def simulasi(cara, n=60):
    """3 peladen, satu permintaan tiap 1,1 detik. Peladen C lebih lambat."""
    lama = {"A": 2.4, "B": 2.4, "C": 6}
    aktif, bebas = {p: [] for p in lama}, {p: 0 for p in lama}
    jumlah, tunggu = {p: 0 for p in lama}, []
    for i in range(n):
        t = i * 1.1
        for p in aktif:
            aktif[p] = [s for s in aktif[p] if s > t]
        p = "ABC"[i % 3] if cara == "round robin" else min(lama, key=lambda x: (len(aktif[x]), x))
        mulai = max(t, bebas[p])
        bebas[p] = mulai + lama[p]
        aktif[p].append(bebas[p])
        jumlah[p] += 1
        tunggu.append(bebas[p] - t)
    return jumlah, sum(tunggu) / n, max(tunggu)

print("== Peladen C 2,5 kali lebih lambat ==")
for cara in ("round robin", "least connections"):
    j, rata, maks = simulasi(cara)
    print(cara.ljust(18), j, "rata-rata %.1f dtk, terlama %.1f dtk" % (rata, maks))

# ---------- 2. CDN ----------
print("\n== CDN ==")
asal, tepi = 180, 15                       # ms ke pusat dan ke edge (contoh)
for kena in (0, 0.8, 0.95):
    print("hit %3d%% -> rata-rata %.0f ms, beban peladen asal %d%%" % (
        kena * 100, kena * tepi + (1 - kena) * (tepi + asal), round((1 - kena) * 100)))

# ---------- 3. Infrastructure as Code: bandingkan keinginan dan kenyataan ----------
print("\n== Rencana perubahan ==")
ingin = {"web-1": {"ram": 2}, "web-2": {"ram": 2}, "db-1": {"ram": 8}}
nyata = {"web-1": {"ram": 2}, "db-1": {"ram": 4}, "uji-lama": {"ram": 1}}

def rencana(ingin, nyata):
    r = [("+ buat", k) for k in ingin if k not in nyata]
    r += [("~ ubah", k + " " + str(nyata[k]) + " -> " + str(ingin[k])) for k in ingin if k in nyata and ingin[k] != nyata[k]]
    return r + [("- hapus", k) for k in nyata if k not in ingin]

for aksi, apa in rencana(ingin, nyata):
    print(aksi, apa)
print("dijalankan kedua kali:", rencana(ingin, dict(ingin)) or "tidak ada perubahan (idempoten)")`
  },
  output: `== Peladen C 2,5 kali lebih lambat ==
round robin        {'A': 20, 'B': 20, 'C': 20} rata-rata 12.2 dtk, terlama 57.3 dtk
least connections  {'A': 28, 'B': 22, 'C': 10} rata-rata 3.6 dtk, terlama 6.0 dtk

== CDN ==
hit   0% -> rata-rata 195 ms, beban peladen asal 100%
hit  80% -> rata-rata 51 ms, beban peladen asal 20%
hit  95% -> rata-rata 24 ms, beban peladen asal 5%

== Rencana perubahan ==
+ buat web-2
~ ubah db-1 {'ram': 4} -> {'ram': 8}
- hapus uji-lama
dijalankan kedua kali: tidak ada perubahan (idempoten)`,
  proyek: [
    {
      nama: 'Tiga belas pencatatan, tanpa satu buku induk (tugas individu Sistem Informasi)',
      isi: 'Inventarisasiku menemukan 13 mekanisme pencatatan di sebuah jurusan, dan hanya 4 yang berupa aplikasi resmi. Dari sudut halaman ini, akibatnya jelas saat seseorang keluar: aksesnya harus dicabut satu per satu, dan pasti ada yang terlewat. Layanan direktori menyelesaikan bagian aplikasinya. Untuk sembilan sisanya, yang dibutuhkan adalah kesepakatan, bukan teknologi.'
    },
    {
      nama: 'Versi lama yang masih terlihat (situs catatan kuliah)',
      isi: 'Berkas situs ini juga disimpan sementara oleh perantara dan browser. Kalau `app.js` diperbarui tetapi namanya sama, pengunjung lama bisa memakai versi lama. Karena itu setiap berkas diberi akhiran versi di `index.html`, dan akhirannya berubah kalau isinya berubah. Cara ini membuat salinan lama tidak pernah tertukar dengan yang baru, tanpa harus menghapus cache siapa pun.'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memasang load balancer, tetapi sesi tetap di memori peladen.',
      kenapa: 'Pengguna dikeluarkan setiap kali permintaannya mendarat di peladen lain.',
      benar: 'Simpan sesi di tempat bersama, atau pakai token.'
    },
    {
      salah: 'Menyimpan halaman profil di CDN.',
      kenapa: 'Halaman milik satu orang bisa disajikan kepada orang lain.',
      benar: 'Beri Cache-Control private atau no-store untuk isi pribadi.'
    },
    {
      salah: 'Mengubah peladen dengan tangan setelah memakai IaC.',
      kenapa: 'Kode dan kenyataan berbeda, dan perubahan itu hilang saat IaC dijalankan lagi.',
      benar: 'Ubah kodenya, tinjau rencananya, baru terapkan.'
    },
    {
      salah: 'Menutup insiden tanpa mencatat penyebabnya.',
      kenapa: 'Gangguan yang sama kembali minggu depan, dan penyelidikannya mulai dari nol.',
      benar: 'Pulihkan dulu, lalu buka catatan masalah untuk mencari akarnya.'
    }
  ],
  analogi: `Bayangkan jaringan minimarket.

**Load balancer** adalah petugas yang berkata "kasir dua kosong, Bu". **Health check** adalah lampu di atas meja kasir. **CDN** adalah gudang di setiap kota. **IaC** adalah buku panduan membuka toko: susunan rak, warna, dan harga sudah ditentukan, jadi toko ke-500 sama dengan toko pertama. **Direktori** adalah daftar pegawai pusat. **SLA** adalah tulisan "antrean lebih dari 5 orang, kami buka kasir baru".`,
  latihan: [
    'Hitung menit gangguan per tahun untuk 99,95%.',
    'Kapan hash alamat lebih baik daripada least connections? Apa kelemahannya?',
    'Tentukan Cache-Control untuk logo, halaman beranda, dan halaman tagihan.',
    'Tulis perbedaan insiden dan masalah untuk kasus "situs lambat setiap Senin pagi".',
    'Kembangkan contoh rencana supaya menolak menghapus basis data tanpa persetujuan.'
  ]
});

TOPICS.push({
  id: 'infra-jaringan-perusahaan',
  judul: 'Jaringan Perusahaan & Perancangan Top-Down',
  kategori: 'infra-ti',
  tag: [
    'jaringan perusahaan',
    'top-down',
    'core',
    'distribution',
    'access',
    'hierarki',
    'redundansi',
    'kebutuhan bandwidth',
    'PPDIOO',
    'oversubscription',
    'VLAN'
  ],
  ringkas: 'Merancang jaringan mulai dari kebutuhan orangnya, bukan dari katalog perangkat, lalu menghitung lebar jalur dan cadangannya.',
  fungsi: `**Membeli switch dulu baru memikirkan kebutuhannya sama seperti membeli sepatu untuk orang yang belum diukur kakinya.**

Terpakai di:

- **Kantor, kampus, dan rumah sakit** — ratusan perangkat yang harus tetap terhubung
- **Lab komputer** — kenapa lambat saat semua mengunduh bersamaan
- **Tugas perancangan jaringan** — susunan laporannya mengikuti langkah di sini
- **Proposal** — setiap perangkat punya alasan yang bisa ditelusuri`,
  feynman: {
    inti: `Bayangkan membangun jalan untuk sebuah kota.

Cara yang salah: membeli aspal banyak-banyak, lalu mencari tempat menuangnya. Cara yang benar: tanyakan dulu siapa yang pergi ke mana, kapan ramainya, dan jalan mana yang tidak boleh putus. Baru gambar petanya.

Kotanya punya tiga jenis jalan. **Gang** di depan rumah. **Jalan raya** yang mengumpulkan gang-gang. Dan **jalan tol** yang menghubungkan jalan-jalan raya. Kalau setiap gang langsung tersambung ke tol, tolnya macet dan tidak ada yang bisa mengatur.`,
    istilah: [
      {
        awam: 'gang di depan rumah',
        teknis: 'lapisan akses (access)'
      },
      {
        awam: 'jalan raya pengumpul',
        teknis: 'lapisan distribusi (distribution)'
      },
      {
        awam: 'jalan tol',
        teknis: 'lapisan inti (core)'
      },
      {
        awam: 'bertanya dulu, baru membangun',
        teknis: 'perancangan top-down'
      },
      {
        awam: 'jalan cadangan',
        teknis: 'redundansi'
      },
      {
        awam: 'banyak gang berbagi satu jalan raya',
        teknis: 'oversubscription'
      }
    ],
    uji: [
      'Kenapa rancangan dimulai dari aplikasi, bukan dari perangkat?',
      'Apa yang sebaiknya tidak dikerjakan di lapisan inti?',
      'Kenapa dua kabel lewat jalur yang sama bukan redundansi yang sesungguhnya?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa mengubah kebutuhan sebuah kantor menjadi rancangan tiga lapis beserta hitungan bandwidth dan ketersediaannya.',
    alat: [
      'Denah gedung, boleh gambar sendiri',
      'Kertas dan kalkulator',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Wawancarai',
        isi: 'Aplikasi apa yang dipakai, berapa orang, dan apa akibatnya kalau mati satu jam?'
      },
      {
        judul: 'Hitung lalu lintasnya',
        isi: 'Pengguna × pemakaian × yang aktif bersamaan.'
      },
      {
        judul: 'Rancang logisnya',
        isi: 'Pembagian VLAN, alamat IP, dan topologi. Belum ada merek apa pun.'
      },
      {
        judul: 'Rancang fisiknya',
        isi: 'Baru pilih perangkat, kabel, dan letaknya.'
      },
      {
        judul: 'Uji',
        isi: 'Matikan satu jalur. Apakah tetap jalan?'
      }
    ],
    cek: [
      'Setiap perangkat bisa ditelusuri ke satu kebutuhan',
      'Ada rencana untuk pertumbuhan beberapa tahun ke depan'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Top-down dan bottom-up**

| | Top-down | Bottom-up |
|---|---|---|
| Mulai dari | tujuan bisnis dan aplikasi | perangkat dan kabel yang ada |
| Kelebihan | sesuai kebutuhan, mudah dipertanggungjawabkan | cepat |
| Risiko | butuh waktu menggali kebutuhan | dirombak ulang ketika kebutuhannya terlihat |

**Tahapannya**

1. **Analisis kebutuhan**: tujuan, batasan, aplikasi, lalu lintas sekarang
2. **Rancangan logis**: topologi, pengalamatan, VLAN, perutean, keamanan
3. **Rancangan fisik**: perangkat, media, penyedia internet
4. **Uji, optimasi, dan dokumentasi**

Siklus hidupnya sering diringkas menjadi **PPDIOO**: *prepare, plan, design, implement, operate, optimize*. Setelah optimize, siklusnya kembali ke awal.

**Model tiga lapis**

| Lapisan | Tugas | Yang dihindari |
|---|---|---|
| Access | menyambungkan pengguna, VLAN, keamanan port | menghubungkan antargedung |
| Distribution | perutean antar-VLAN, aturan akses, meringkas rute | menyambungkan pengguna langsung |
| Core | meneruskan data secepat mungkin | aturan yang rumit |

Kantor kecil biasanya menggabungkan inti dan distribusi. Namanya **collapsed core**.

**Hitungan yang dibutuhkan**

- **Kebutuhan bandwidth** = pengguna × Mbps per pengguna × persentase aktif bersamaan
- **Oversubscription** = jumlah kapasitas port pengguna / kapasitas uplink. Patokan yang sering dipakai sekitar 20 : 1 untuk akses ke distribusi, dan 4 : 1 untuk distribusi ke inti.
- **Ketersediaan seri** = dikalikan. **Paralel** = 1 − perkalian peluang matinya.

**Bagian jaringan perusahaan**: jaringan kampus atau gedung, pusat data, sambungan cabang (WAN atau VPN), akses jarak jauh, tepi internet dengan firewall dan DMZ, serta jaringan nirkabel.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def oversubscription(port, mbps, uplink, uplink_mbps): return port * mbps / (uplink * uplink_mbps)

for nama, a in (("48 port 1G, uplink 1x1G ", (48, 1000, 1, 1000)), ("48 port 1G, uplink 2x1G ", (48, 1000, 2, 1000)), ("48 port 1G, uplink 1x10G", (48, 1000, 1, 10000))):
    r = oversubscription(*a)
    print(f"{nama}  {r:>4.1f} : 1  {'wajar' if r <= 20 else 'terlalu sempit'}")`,
      penjelasan: 'Rasio 48 : 1 tidak langsung bermasalah, karena jarang semua orang memakai penuh bersamaan. Tetapi di lab komputer, tiga puluh orang mengunduh berkas yang sama pada menit yang sama adalah hal **biasa**. Sesuaikan patokannya dengan perilaku penggunanya.'
    },
    {
      bahasa: 'python',
      kode: `def seri(*a):
    h = 1
    for x in a: h *= x
    return h
def paralel(*a): return 1 - seri(*(1 - x for x in a))
def jam(a): return (1 - a) * 8760

satu = seri(0.999, 0.998, 0.995)
dua = seri(0.999, 0.998, paralel(0.995, 0.99))
print(f"satu ISP: {satu:.4%}, mati {jam(satu):.0f} jam per tahun")
print(f"dua ISP : {dua:.4%}, mati {jam(dua):.0f} jam per tahun")`,
      penjelasan: `Menambah ISP kedua yang **lebih buruk** pun memotong waktu matinya lebih dari setengah. Sesudah itu, titik terlemahnya berpindah ke switch dan router yang masih tunggal.

Hitungan paralel menganggap keduanya mati sendiri-sendiri. Kalau kedua kabelnya berada di satu tiang yang sama, anggapan itu tidak berlaku.`
    }
  ],
  kode: {
    python: String.raw`from math import ceil

KANTOR = [   # (bagian, orang, Mbps per orang saat aktif, aktif bersamaan) rekaan
    ("Layanan pelanggan", 60, 2.0, 0.9), ("Keuangan", 25, 1.0, 0.6),
    ("Desain", 20, 15.0, 0.5), ("Tamu Wi-Fi", 80, 3.0, 0.3),
]
TUMBUH = 1.2 ** 3                 # naik 20 persen per tahun selama 3 tahun

print(f"{'bagian':<20}{'orang':>6}{'Mbps':>7}{'3 tahun':>9}  VLAN dan subnet")
total, blok = 0, 0
for i, (nama, n, mbps, aktif) in enumerate(KANTOR):
    butuh = n * mbps * aktif
    total += butuh
    host = ceil(n * TUMBUH * 1.5) + 2           # ada HP dan telepon IP, ditambah alamat jaringan dan broadcast
    bit = 0
    while 2 ** bit < host: bit += 1
    mulai = ceil(blok / 2 ** bit) * 2 ** bit
    blok = mulai + 2 ** bit
    print(f"{nama:<20}{n:>6}{butuh:>7.0f}{butuh * TUMBUH:>9.0f}  {10 * (i + 1)}, 10.20.{mulai // 256}.{mulai % 256}/{32 - bit}")
print(f"{'jumlah':<20}{sum(k[1] for k in KANTOR):>6}{total:>7.0f}{total * TUMBUH:>9.0f}")

port = sum(ceil(n * TUMBUH) for nama, n, _, _ in KANTOR if "Wi-Fi" not in nama)
print(f"\nport kabel tiga tahun lagi: {port}, switch 48 port: {ceil(port / 44)} (disisakan 4 port tiap switch)")
print(f"internet yang disarankan: di atas {ceil(total * TUMBUH / 0.7 / 100) * 100} Mbps, supaya terpakai paling banyak 70 persen")`
  },
  output: `bagian               orang   Mbps  3 tahun  VLAN dan subnet
Layanan pelanggan       60    108      187  10, 10.20.0.0/24
Keuangan                25     15       26  20, 10.20.1.0/25
Desain                  20    150      259  30, 10.20.1.128/26
Tamu Wi-Fi              80     72      124  40, 10.20.2.0/24
jumlah                 185    345      596

port kabel tiga tahun lagi: 183, switch 48 port: 5 (disisakan 4 port tiap switch)
internet yang disarankan: di atas 900 Mbps, supaya terpakai paling banyak 70 persen`,
  proyek: [
    {
      nama: 'Yang paling sedikit orangnya, paling banyak pemakaiannya (percobaan untuk catatan ini)',
      isi: `Kantor di contoh kode rekaan: 185 orang dalam empat bagian. Bagian Desain hanya 20 orang, tetapi kebutuhannya **150 Mbps**, lebih besar daripada Layanan Pelanggan yang 60 orang.

Kalau perancangnya hanya menghitung kepala, Desain akan mendapat jalur paling kecil. Itulah kenapa langkah pertamanya bertanya **aplikasi apa** yang dipakai, bukan berapa orangnya.

Setelah dihitung untuk tiga tahun, totalnya naik sekitar 1,7 kali. Kabel di dalam dinding sulit diganti, jadi yang dihitung untuk jangka panjang terutama kabelnya.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memulai rancangan dari merek dan tipe perangkat.',
      kenapa: 'Kebutuhannya jadi dipaksa mengikuti perangkat yang terlanjur dipilih.',
      benar: 'Selesaikan rancangan logisnya dulu.'
    },
    {
      salah: 'Menaruh aturan firewall yang panjang di lapisan inti.',
      kenapa: 'Semua lalu lintas lewat situ, jadi semuanya ikut melambat.',
      benar: 'Letakkan aturannya di distribusi atau tepi jaringan.'
    },
    {
      salah: 'Memasang dua uplink ke switch distribusi yang sama, lalu menyebutnya aman.',
      kenapa: 'Kalau switch itu mati, keduanya mati.',
      benar: 'Sambungkan ke dua switch yang berbeda, dengan jalur dan listrik terpisah.'
    }
  ],
  analogi: `Aliran darah.

Jantung dan pembuluh besar hanya mengalirkan, secepat mungkin. Pembuluh sedang membagi ke bagian-bagian tubuh. Pembuluh halus menyentuh setiap sel. Tidak ada sel yang tersambung langsung ke jantung. Dan tubuh menyimpan jalur cadangan untuk organ yang tidak boleh kehilangan aliran barang semenit.`,
  latihan: [
    'Sebuah lab berisi 40 komputer, masing-masing 1 Gbps, dengan satu uplink 1 Gbps. Hitung rasionya dan sarankan perbaikannya.',
    'Router 99,9% dan switch 99,5% tersusun seri. Hitung ketersediaannya dan jam mati per tahun. Bagaimana kalau switch-nya dua dan paralel?',
    'Tulis sepuluh pertanyaan wawancara untuk merancang jaringan sebuah klinik.',
    'Tentukan lapisan yang tepat untuk: keamanan port, perutean antar-VLAN, sambungan antargedung berkecepatan tinggi, dan VLAN tamu.',
    'Rancang jaringan sekolah tiga lantai dengan 300 siswa: VLAN, subnet, jumlah switch, dan jalur cadangannya.'
  ]
});
