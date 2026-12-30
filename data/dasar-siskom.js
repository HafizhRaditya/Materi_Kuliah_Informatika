/* ============================================================
   dasar-siskom.js — materi Dasar Sistem Komputer
   (Teknik Komputer semester 2)

   Mata kuliah ini TIDAK ada di Informatika. Silabus terbuka yang
   kutemukan hanya menyebut pokok bahasannya secara umum, jadi
   susunannya kubuat dari silabus Teknik Komputer Undip (2020),
   ITS (2023), dan Universitas Brawijaya (2024), dengan rujukan:

     - Bryant & O'Hallaron, Computer Systems: A Programmer's
       Perspective
     - Patterson & Hennessy, Computer Organization and Design
     - Spesifikasi UEFI, NVMe, PCI Express, dan ATX

   Teori prosesor, cache, dan bus sudah ada di mata kuliah
   Organisasi & Arsitektur Komputer. Di sini yang dibahas adalah
   komputernya sebagai barang: komponennya, cara menyalanya,
   dayanya, penyimpanannya, dan cara mencari kerusakannya.

   Harga dan angka di contoh kode adalah angka contoh, dan setiap
   keluaran adalah hasil dijalankan.
   ============================================================ */

TOPICS.push({
  id: 'siskom-komponen',
  judul: 'Komponen PC, Kecocokan & Titik Sempit',
  kategori: 'dasar-siskom',
  tag: ['motherboard', 'soket', 'chipset', 'RAM', 'PCIe', 'jalur', 'bottleneck', 'merakit PC', 'Amdahl'],
  ringkas: 'Merakit komputer bukan memilih yang paling mahal, melainkan memilih yang cocok satu sama lain dan tidak saling menunggu.',

  fungsi: `**Memilih, merakit, dan meningkatkan komputer tanpa salah beli.**

Terpakai di:

- **Merakit PC** untuk rumah, lab, atau kantor
- **Menentukan apa yang ditingkatkan dulu** kalau dananya terbatas
- **Membaca spesifikasi laptop** dan tahu mana yang bisa diganti
- **Pengadaan**: menulis spesifikasi yang tidak bisa disalahartikan`,

  feynman: {
    inti: `Bayangkan **dapur restoran**.

- **Prosesor** adalah koki.
- **RAM** adalah meja kerja: makin luas, makin banyak masakan yang bisa dikerjakan bersamaan.
- **Penyimpanan** adalah gudang: besar, tetapi jauh.
- **Kartu grafis** adalah ratusan juru potong yang mengerjakan hal yang sama serentak.
- **Motherboard** adalah lantai dan lorong yang menghubungkan semuanya.

Koki terbaik tidak berguna kalau mejanya sempit dan ia terus bolak-balik ke gudang. Bagian yang membuat yang lain menunggu disebut **titik sempit** (bottleneck).

Setiap komputer punya titik sempit. Pertanyaannya hanya: di bagian mana, dan untuk pekerjaan apa?`,
    istilah: [
      { awam: 'bagian yang membuat lain menunggu', teknis: 'bottleneck' },
      { awam: 'bentuk dudukan prosesor', teknis: 'soket' },
      { awam: 'pengatur jalur di motherboard', teknis: 'chipset' },
      { awam: 'jalur cepat ke kartu grafis dan SSD', teknis: 'PCI Express (PCIe)' },
      { awam: 'dua keping RAM bekerja berpasangan', teknis: 'dual channel' }
    ],
    uji: [
      'Kenapa menambah RAM dari 32 ke 64 GB sering tidak terasa sama sekali?',
      'Kenapa dua keping 8 GB lebih cepat daripada satu keping 16 GB?',
      'Kenapa kartu grafis mahal di prosesor lama tidak memberi hasil sebanding?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memeriksa kecocokan komponen, menemukan titik sempit di komputermu sendiri, dan menulis daftar belanja yang masuk akal.',
    alat: [`Task Manager atau \`lscpu\` dan \`lspci\``, 'Situs produsen motherboard', 'Python'],
    langkah: [
      { judul: 'Catat isi komputermu', isi: `Di Windows: \`msinfo32\` dan tab Performance di Task Manager. Di Linux: \`lscpu\`, \`free -h\`, \`lsblk\`, \`lspci\`.` },
      { judul: 'Cari titik sempitnya', isi: 'Jalankan pekerjaan yang terasa lambat sambil melihat grafik. Yang menempel di 100% lebih dulu adalah titik sempitnya.' },
      { judul: 'Periksa kecocokan', isi: 'Soket prosesor, jenis RAM (DDR4 atau DDR5), ukuran casing, panjang kartu grafis, dan jumlah kabel daya.' },
      { judul: 'Hitung kebutuhan daya', isi: 'Jumlahkan daya prosesor dan kartu grafis, tambah 100 W, lalu kalikan 1,3.' },
      { judul: 'Tulis alasannya', isi: 'Untuk setiap komponen tulis satu kalimat: "dipilih karena...". Yang tidak punya alasan biasanya bisa lebih murah.' }
    ],
    cek: [
      'Soket, jenis RAM, dan ukuran fisik cocok',
      'RAM dipasang berpasangan di slot yang benar',
      'Komponen termahal adalah yang paling dipakai pekerjaanmu'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: menemukan titik sempit',

  konsep: `
**Yang harus cocok**

| Pasangan | Yang diperiksa |
|---|---|
| Prosesor – motherboard | soket, dan versi BIOS yang mendukungnya |
| RAM – motherboard | DDR4 atau DDR5 (lekukannya berbeda), kapasitas terbesar |
| Kartu grafis – casing | panjang, tebal, dan ruang untuk kabelnya |
| Kartu grafis – catu daya | watt dan jenis konektor |
| SSD M.2 – slot | NVMe atau SATA, bentuknya mirip |
| Pendingin – casing | tinggi pendingin |

**PCI Express**

Setiap generasi menggandakan kecepatan per jalur:

| Generasi | Per jalur | x4 (SSD) | x16 (kartu grafis) |
|---|---|---|---|
| 3.0 | sekitar 1 GB/s | 3,9 GB/s | 15,8 GB/s |
| 4.0 | sekitar 2 GB/s | 7,9 GB/s | 31,5 GB/s |
| 5.0 | sekitar 4 GB/s | 15,8 GB/s | 63 GB/s |

Jumlah jalur dari prosesor terbatas (biasanya 20 sampai 28). SSD ketiga sering lewat chipset, dan jalur chipset ke prosesor itu dipakai bersama.

**RAM**

- Kecepatan: \`MT/s × 8 byte × jumlah kanal\`. DDR4-3200 dua kanal = 51,2 GB/s
- Satu keping berarti satu kanal, dan kecepatannya separuh
- Kapasitas yang kurang jauh lebih menyakitkan daripada kecepatan yang kurang, karena komputer mulai memakai penyimpanan sebagai RAM (swap), sekitar seribu kali lebih lambat

**Hukum Amdahl**

Kalau bagian yang dipercepat hanya memakan p dari total waktu, percepatan terbesarnya \`1 / (1 − p)\`. Mempercepat bagian 10% sampai tak hingga hanya menghemat 10%.

**Laptop**: periksa dulu apakah RAM dan SSD-nya disolder. Kalau ya, pilihan saat membeli berlaku selamanya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def lama(tugas, pc):
    return {
        "prosesor": tugas["instruksi"] / pc["ips"],
        "penyimpanan": tugas["baca"] / pc["disk"],
        "grafis": tugas["piksel"] / pc["gpu"],
    }

waktu = lama(tugas, pc)
max(waktu, key=waktu.get)      # siapa yang paling ditunggu`,
      penjelasan: `
Modelnya sangat sederhana: setiap bagian punya pekerjaan dan kecepatan, dan yang terlama menentukan.

Yang berharga bukan angkanya, melainkan **pertanyaannya**. Sebelum membeli apa pun, tanyakan bagian mana yang paling lama. Setelah itu diganti, tanyakan lagi. Titik sempitnya selalu berpindah, tidak pernah hilang.

Model ini menganggap ketiganya bekerja bersamaan. Kalau bergantian, waktunya dijumlahkan, dan di situ hukum Amdahl berlaku.
`
    }
  ],

  kode: {
    python: String.raw`# Memeriksa kecocokan, titik sempit, dan peningkatan yang paling berguna
PC = {
    "prosesor": {"soket": "AM4", "watt": 65}, "papan": {"soket": "AM4", "ram": "DDR4", "slot": 4},
    "ram": {"jenis": "DDR5", "keping": 1, "gb": 16}, "grafis": {"watt": 220, "panjang": 330},
    "casing": {"grafis_maks": 310}, "catu": {"watt": 450},
}
def periksa(p):
    m = []
    if p["prosesor"]["soket"] != p["papan"]["soket"]:
        m.append("soket prosesor dan papan berbeda")
    if p["ram"]["jenis"] != p["papan"]["ram"]:
        m.append(f"RAM {p['ram']['jenis']} tidak masuk ke papan {p['papan']['ram']}")
    if p["ram"]["keping"] == 1 and p["papan"]["slot"] >= 2:
        m.append("RAM satu keping: kecepatannya hanya separuh")
    if p["grafis"]["panjang"] > p["casing"]["grafis_maks"]:
        m.append(f"kartu grafis kepanjangan {p['grafis']['panjang'] - p['casing']['grafis_maks']} mm")
    butuh = (p["prosesor"]["watt"] + p["grafis"]["watt"] + 100) * 1.3
    if butuh > p["catu"]["watt"]:
        m.append(f"catu daya kurang: butuh sekitar {butuh:.0f} W, ada {p['catu']['watt']} W")
    return m
print("1) Daftar belanja yang diperiksa program")
for x in periksa(PC):
    print("   -", x)

print("\n2) Titik sempit tiga pekerjaan di komputer yang sama")
pc = {"ips": 40e9, "disk": 500e6, "gpu": 60e9}
tugas = {
    "membuka 300 foto": {"instruksi": 200e9, "baca": 9e9, "piksel": 5e9},
    "kompilasi program": {"instruksi": 3000e9, "baca": 2e9, "piksel": 0},
    "game 60 detik": {"instruksi": 1200e9, "baca": 1e9, "piksel": 4000e9},
}
for nama, t in tugas.items():
    w = {"prosesor": t["instruksi"] / pc["ips"], "penyimpanan": t["baca"] / pc["disk"], "grafis": t["piksel"] / pc["gpu"]}
    print(f"   {nama:<18} " + ", ".join(f"{k} {v:.0f} s" for k, v in w.items()) + f" -> {max(w, key=w.get)}")

print("\n3) Hukum Amdahl: bagian yang dipercepat 60% dari waktu")
for kali in (2, 4, 10, 1000):
    print(f"   bagian itu {kali:>4}x lebih cepat -> keseluruhan {1 / (0.4 + 0.6 / kali):.2f}x")

print("\n4) RAM dan jalur PCIe")
for nama, mts, kanal in (("DDR4-2933 satu keping", 2933, 1), ("DDR4-2933 dua keping", 2933, 2), ("DDR5-5600 dua keping", 5600, 2)):
    print(f"   {nama:<22} {mts * 8 * kanal / 1000:5.1f} GB/s")
print(f"   memindahkan 20 GB: SATA {20e9 / 550e6:.0f} s, NVMe 3.0 {20e9 / 3.4e9:.0f} s, NVMe 4.0 {20e9 / 7e9:.0f} s")`
  },

  output: `1) Daftar belanja yang diperiksa program
   - RAM DDR5 tidak masuk ke papan DDR4
   - RAM satu keping: kecepatannya hanya separuh
   - kartu grafis kepanjangan 20 mm
   - catu daya kurang: butuh sekitar 500 W, ada 450 W

2) Titik sempit tiga pekerjaan di komputer yang sama
   membuka 300 foto   prosesor 5 s, penyimpanan 18 s, grafis 0 s -> penyimpanan
   kompilasi program  prosesor 75 s, penyimpanan 4 s, grafis 0 s -> prosesor
   game 60 detik      prosesor 30 s, penyimpanan 2 s, grafis 67 s -> grafis

3) Hukum Amdahl: bagian yang dipercepat 60% dari waktu
   bagian itu    2x lebih cepat -> keseluruhan 1.43x
   bagian itu    4x lebih cepat -> keseluruhan 1.82x
   bagian itu   10x lebih cepat -> keseluruhan 2.17x
   bagian itu 1000x lebih cepat -> keseluruhan 2.50x

4) RAM dan jalur PCIe
   DDR4-2933 satu keping   23.5 GB/s
   DDR4-2933 dua keping    46.9 GB/s
   DDR5-5600 dua keping    89.6 GB/s
   memindahkan 20 GB: SATA 36 s, NVMe 3.0 6 s, NVMe 4.0 3 s`,

  proyek: [
    {
      nama: 'Laptop yang kupakai untuk semua tugas ini',
      isi: `Laptopku punya RAM 16 GB dalam dua keping 8 GB dari merek berbeda. Kepingnya berlabel 3.200 MT/s, tetapi berjalan di 2.933. Sempat kukira ada yang rusak.

Ternyata itu **batas platform prosesornya**, bukan kerusakan. Bagian 4 di atas menghitung akibatnya: 46,9 GB/s, bukan 51,2. Selisih 8% yang tidak akan terasa.

Yang jauh lebih penting: kedua kepingnya berpasangan, jadi kedua kanal terpakai. Seandainya hanya satu keping 16 GB, kecepatannya tinggal 23,5 GB/s. Membeli RAM yang lebih kencang tidak ada gunanya di laptop ini, sedangkan memasang dua keping sangat berguna.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memasang dua keping RAM di slot yang bersebelahan.', kenapa: 'Pada papan empat slot, pasangannya biasanya slot kedua dan keempat.', benar: 'Ikuti gambar di buku manual papannya.' },
    { salah: 'Membeli SSD NVMe untuk slot M.2 yang hanya SATA.', kenapa: 'Bentuknya hampir sama, tetapi tidak terbaca.', benar: 'Periksa tulisan di manual: "PCIe" atau "SATA".' },
    { salah: 'Menghabiskan dana di prosesor untuk komputer game.', kenapa: 'Pada resolusi tinggi titik sempitnya hampir selalu kartu grafis.', benar: 'Bagi dananya sesuai titik sempit pekerjaannya.' },
    { salah: 'Memakai watt catu daya yang pas-pasan.', kenapa: 'Kartu grafis punya lonjakan beberapa milidetik yang jauh di atas angka resminya.', benar: 'Beri cadangan 30%.' }
  ],

  analogi: `Bayangkan **rombongan yang berjalan bersama**.

Kecepatan rombongan sama dengan kecepatan orang **paling lambat**. Memberi sepatu lari kepada orang tercepat tidak membuat rombongan tiba lebih awal. Beri sepatu kepada yang paling lambat, dan seluruh rombongan ikut cepat.

Setelah itu ada orang lain yang menjadi paling lambat. Itulah **titik sempit yang berpindah**.`,

  latihan: [
    'Komputer lab dipakai untuk mengetik, membuka banyak tab, dan kompilasi kecil. RAM 4 GB, HDD, prosesor 4 inti. Apa yang ditingkatkan dulu dan kenapa?',
    'Rendering video 70% di kartu grafis, 20% prosesor, 10% baca-tulis. Kartu grafis baru 2,5 kali lebih cepat. Berapa percepatan keseluruhannya?',
    'SSD PCIe 4.0 (7 GB/s) dipasang di slot PCIe 3.0 x4. Berapa kecepatannya? Apakah sia-sia?',
    'Buat program yang memilih kombinasi komponen terbaik dengan dana tertentu, tanpa melanggar kecocokan soket.',
    'Tulis spesifikasi pengadaan 30 PC lab pemrograman yang jelas, tanpa menyebut merek.'
  ],
  kunci: [
    {
      petunjuk: 'Apa yang terjadi kalau RAM-nya penuh?',
      jawab: `**RAM dan SSD lebih dulu**, bukan prosesor.

Dengan 4 GB, sepuluh tab sudah memenuhi RAM. Komputernya lalu memakai HDD sebagai pengganti RAM. HDD hanya sanggup sekitar 100 sampai 200 permintaan acak per detik, jadi semuanya terasa macet padahal prosesornya menganggur.

Urutannya: SSD (paling terasa, semua hal menjadi cepat), lalu RAM ke 8 atau 16 GB. Prosesor 4 inti sudah cukup untuk pekerjaan itu.`
    },
    {
      petunjuk: 'Hukum Amdahl dengan p = 0,7 dan percepatan 2,5.',
      jawab: `1 / (0,3 + 0,7 / 2,5) = 1 / 0,58 = **1,72 kali**

Pekerjaan 60 menit menjadi 35 menit. Setelah itu bagian grafis hanya 48% dari waktu, jadi prosesornya mulai layak diperhatikan.`
    },
    {
      petunjuk: 'Yang menentukan adalah yang paling lambat di antara keduanya.',
      jawab: `Sekitar **3,5 GB/s**, dibatasi slotnya.

Tidak sia-sia. Untuk pemakaian sehari-hari yang terasa adalah kecepatan baca **acak** berkas kecil, dan itu sekitar 50 sampai 90 MB/s, jauh di bawah batas slot mana pun. SSD-nya juga bisa dipindah ke komputer berikutnya. Tetapi kalau harganya jauh lebih mahal dari versi 3.0, selisih itu tidak akan kamu rasakan sekarang.`
    },
    {
      petunjuk: 'Coba semua kombinasi, saring yang cocok dan cukup dananya, lalu ambil nilai terbesar.',
      bahasa: 'python',
      kode: `from itertools import product
CPU = [("A4", "AM4", 1500, 60), ("A7", "AM4", 3000, 100), ("B5", "LGA", 2500, 95)]
PAPAN = [("P-AM4", "AM4", 1200), ("P-LGA", "LGA", 1500)]
GPU = [("G1", 2500, 50), ("G2", 4500, 100), ("G3", 7000, 150)]
RAM = [("8 GB", 400, 0.8), ("16 GB", 750, 1.0), ("32 GB", 1400, 1.02)]

def terbaik(dana, bobot_gpu):
    hasil = []
    for c, p, g, r in product(CPU, PAPAN, GPU, RAM):
        harga = c[2] + p[2] + g[1] + r[1] + 1500          # 1500: casing, catu daya, SSD
        if c[1] == p[1] and harga <= dana:
            nilai = min(c[3] / (1 - bobot_gpu), g[2] / bobot_gpu) * r[2]
            hasil.append((nilai, -harga, f"{c[0]}+{g[0]}+{r[0]}"))
    n, h, nama = max(hasil)
    return f"{nama} seharga {-h} ribu, nilai {n:.0f}"
for dana in (8000, 10000, 14000):
    print(f"{dana} ribu: game {terbaik(dana, 0.6)} | kerja {terbaik(dana, 0.2)}")`,
      keluaran: `8000 ribu: game A4+G1+16 GB seharga 7450 ribu, nilai 83 | kerja A4+G1+16 GB seharga 7450 ribu, nilai 75
10000 ribu: game A4+G2+16 GB seharga 9450 ribu, nilai 150 | kerja A7+G1+32 GB seharga 9600 ribu, nilai 128
14000 ribu: game A7+G3+16 GB seharga 13450 ribu, nilai 250 | kerja A7+G1+32 GB seharga 9600 ribu, nilai 128`,
      catatan: `Kata kuncinya \`min(...)\`: nilai komputer ditentukan bagian terlemahnya. Kalau diganti penjumlahan, programnya akan menyarankan kartu grafis termahal dengan prosesor termurah.

Dana yang sama menghasilkan pilihan berbeda untuk game dan kerja. "PC terbaik 10 juta" adalah pertanyaan yang belum lengkap.`
    },
    {
      petunjuk: 'Setiap syarat harus bisa diperiksa dengan alat ukur atau program saat barangnya datang.',
      jawab: `| Bagian | Syarat yang bisa diperiksa |
|---|---|
| Prosesor | minimal 6 inti 12 thread, skor uji (sebut nama ujinya) ≥ nilai tertentu |
| RAM | 16 GB terpasang sebagai 2 keping, masih ada slot kosong atau bisa diganti |
| Penyimpanan | SSD NVMe ≥ 512 GB, baca ≥ 3.000 MB/s, ketahanan tulis ≥ 300 TB |
| Catu daya | bersertifikat efisiensi, daya ≥ 450 W |
| Layar | 1920 × 1080, panel IPS, tinggi bisa diatur |
| Garansi | 3 tahun di tempat, jawaban dalam 1 hari kerja |

Hindari kata "berkualitas", "terbaru", dan "atau setara" tanpa ukuran. Kata-kata itu tidak bisa ditolak saat barang yang datang mengecewakan. Lengkapnya ada di topik kontrak proyek di Manajemen Proyek TI.`
    }
  ]
});

TOPICS.push({
  id: 'siskom-boot',
  judul: 'Dari Tombol Daya sampai Login',
  kategori: 'dasar-siskom',
  tag: ['BIOS', 'UEFI', 'POST', 'bootloader', 'GPT', 'EFI', 'Secure Boot', 'TPM', 'boot', 'CMOS'],
  ringkas: 'Prosesor yang baru menyala tidak tahu apa-apa. Ini perjalanan dari satu alamat memori sampai layar login.',

  fungsi: `**Memahami dan memperbaiki komputer yang tidak mau menyala sampai masuk sistem operasi.**

Terpakai di:

- **Memasang dua sistem operasi** (dual boot)
- **Memperbaiki "No bootable device"**
- **Mengamankan laptop**: Secure Boot dan enkripsi disk
- **Mempercepat waktu menyala** pada alat tertanam dan mesin kasir`,

  feynman: {
    inti: `Kamu terbangun tanpa ingat apa pun. Di tanganmu hanya ada satu catatan: "buka laci nomor satu". Di laci itu ada petunjuk berikutnya.

Komputer bangun seperti itu. Saat listrik masuk, RAM-nya masih kosong, dan prosesor tidak tahu apa itu Windows atau Linux. Ia hanya tahu satu **alamat** yang harus dibaca pertama kali. Di alamat itu ada chip kecil berisi program bawaan pabrik, yaitu **firmware** (BIOS atau UEFI).

Setelah itu terjadi estafet. Setiap pelari hanya tahu cara membangunkan pelari berikutnya:

1. **Firmware** memeriksa RAM, papan ketik, dan layar, lalu mencari penyimpanan.
2. **Bootloader** tahu letak sistem operasi dan memuatnya ke RAM.
3. **Kernel** mengambil alih perangkat keras.
4. **Program pertama** menyalakan layanan satu per satu sampai layar login.

Kalau komputer berhenti di tengah, kamu bisa tahu **pelari mana yang jatuh** dari apa yang terakhir terlihat di layar.`,
    istilah: [
      { awam: 'program bawaan di chip papan', teknis: 'firmware (UEFI/BIOS)' },
      { awam: 'pemeriksaan diri saat menyala', teknis: 'POST' },
      { awam: 'pemuat sistem operasi', teknis: 'bootloader' },
      { awam: 'partisi kecil berisi bootloader', teknis: 'EFI System Partition (ESP)' },
      { awam: 'hanya menjalankan program bertanda tangan', teknis: 'Secure Boot' }
    ],
    uji: [
      'Kenapa prosesor tidak bisa langsung menjalankan Windows dari SSD?',
      'Apa bedanya gejala RAM rusak dan bootloader hilang?',
      'Kenapa jam komputer kembali ke tahun lama saat baterai papannya habis?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membaca tahap yang gagal, memeriksa partisi boot, dan membuat media penyelamat.',
    alat: ['Akses ke pengaturan UEFI', 'USB 8 GB', 'Command Prompt admin atau terminal Linux'],
    langkah: [
      { judul: 'Lihat jenis boot-mu', isi: `Windows: \`msinfo32\`, baris "BIOS Mode". Linux: ada tidaknya folder \`/sys/firmware/efi\`.` },
      { judul: 'Lihat partisinya', isi: `\`diskpart\` lalu \`list partition\`, atau \`lsblk -f\`. Cari partisi kecil FAT32, sekitar 100–500 MB. Jangan dihapus.` },
      { judul: 'Ukur waktu bootnya', isi: `Windows: Event Viewer, Diagnostics-Performance, event 100. Linux: \`systemd-analyze blame\`.` },
      { judul: 'Buat USB penyelamat', isi: 'Buat **sebelum** dibutuhkan. Coba boot dari sana sekali, supaya tahu tombolnya.' },
      { judul: 'Catat kunci pemulihan', isi: 'Kalau disknya terenkripsi BitLocker, simpan kunci pemulihannya di tempat lain sebelum mengubah apa pun di UEFI.' }
    ],
    cek: [
      'Kunci pemulihan enkripsi tersimpan di luar laptop',
      'USB penyelamat pernah dicoba',
      'Tahu tombol untuk masuk UEFI dan menu boot'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: membaca tabel partisi MBR',

  konsep: `
**Urutan lengkapnya**

| Tahap | Yang terjadi | Gejala kalau gagal |
|---|---|---|
| Daya | catu daya stabil, sinyal "power good" | tidak ada lampu, tidak ada kipas |
| Reset | prosesor mengambil perintah pertama | kipas berputar, layar gelap |
| POST | periksa RAM, siapkan layar | bunyi bip atau lampu kode |
| Cari boot | baca daftar di NVRAM | "No bootable device" |
| Bootloader | muat kernel dan driver awal | layar grub, "BCD" error |
| Kernel | kenali perangkat, pasang disk | layar biru, "kernel panic" |
| Layanan | jalankan layanan, tampilkan login | berhenti di logo berputar |

**BIOS lama dan UEFI**

| | BIOS lama | UEFI |
|---|---|---|
| Letak bootloader | 446 byte pertama disk (MBR) | berkas .efi di partisi ESP |
| Tabel partisi | MBR, terbesar 2 TB | GPT, praktis tanpa batas |
| Keamanan | tidak ada | Secure Boot |
| Dual boot | saling menimpa | berdampingan sebagai berkas |

**Rantai kepercayaan**

Secure Boot memeriksa tanda tangan setiap program sebelum menjalankannya. **TPM** adalah chip yang mencatat sidik setiap tahap. Kunci BitLocker hanya dikeluarkan kalau catatannya sama seperti biasanya. Karena itu mengubah pengaturan UEFI bisa membuat laptop meminta kunci pemulihan.

**Alat tertanam**

Estafetnya sama, hanya lebih pendek: ROM di dalam chip → bootloader di flash → program. Banyak alat menyimpan **dua** salinan program, supaya pembaruan yang gagal bisa kembali ke salinan lama.

**Baterai CMOS** menjaga jam dan sebagian pengaturan. Kalau habis, tanggalnya kembali ke awal, dan situs HTTPS menolak karena sertifikatnya "belum berlaku".
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import struct

def baca_mbr(sektor):
    if sektor[510:512] != b"\x55\xaa":
        return "bukan sektor boot"            # tanda wajib di dua byte terakhir
    for i in range(4):
        e = sektor[446 + i * 16: 462 + i * 16]
        jenis = e[4]
        mulai, panjang = struct.unpack("<II", e[8:16])   # dua angka 32 bit
        if jenis:
            print(i + 1, hex(jenis), mulai, panjang * 512)`,
      penjelasan: `
Seluruh tabel partisi lama hanya **64 byte**: empat baris, masing-masing 16 byte. Itulah asal batas "paling banyak empat partisi utama".

Batas 2 TB juga terlihat di sini. Letak dan panjangnya ditulis dengan 32 bit, dan setiap sektor 512 byte: 2³² × 512 = 2 TB. Tidak ada tempat untuk angka yang lebih besar. GPT memakai 64 bit.

Tanda \`55 AA\` hanya dua byte, tetapi kalau rusak, seluruh disk dianggap tidak bisa boot. Data di dalamnya masih utuh.
`
    }
  ],

  kode: {
    python: String.raw`# Membuat dan membaca MBR, rantai kepercayaan, dan mencari tahap yang gagal
import hashlib
import struct

print("1) Membuat sektor boot buatan lalu membacanya")
s = bytearray(512)
def partisi(no, jenis, mulai, mb, aktif=False):
    s[446 + no * 16: 462 + no * 16] = struct.pack("<B3xB3xII", 0x80 if aktif else 0, jenis, mulai, mb * 2048)
partisi(0, 0x07, 2048, 100000, True)
partisi(1, 0x83, 204802048, 50000)
s[510:512] = b"\x55\xaa"
NAMA = {0x07: "NTFS", 0x83: "Linux", 0xEE: "GPT"}
for i in range(4):
    e = bytes(s[446 + i * 16: 462 + i * 16])
    if e[4]:
        mulai, panjang = struct.unpack("<II", e[8:])
        print(f"   partisi {i + 1}: {NAMA[e[4]]:<5} mulai sektor {mulai:>9}, {panjang * 512 / 2 ** 30:.1f} GiB{' (boot)' if e[0] == 0x80 else ''}")
print(f"   ukuran terbesar yang bisa ditulis: {2 ** 32 * 512 / 1e12:.2f} TB")

print("\n2) TPM: catatan yang tidak bisa dimundurkan")
def ukur(rantai):
    pcr = bytes(32)
    for isi in rantai:
        pcr = hashlib.sha256(pcr + hashlib.sha256(isi).digest()).digest()   # menambah, bukan menimpa
    return pcr.hex()[:16]
asli = [b"uefi v1.2", b"bootloader", b"kernel 6.8"]
catatan = ukur(asli)
for nama, r in (("seperti biasa", asli), ("bootloader diganti", [asli[0], b"bootl0ader", asli[2]]), ("UEFI diperbarui", [b"uefi v1.3"] + asli[1:])):
    print(f"   {nama:<19} {ukur(r)} -> {'kunci disk dibuka' if ukur(r) == catatan else 'minta kunci pemulihan'}")

print("\n3) Apa yang terakhir terlihat?")
TAHAP = [("daya", "lampu mati"), ("POST", "layar gelap, kipas berputar"), ("cari boot", "No bootable device"),
         ("kernel", "layar biru"), ("layanan", "logo berputar terus")]
for tahap, gejala in TAHAP:
    lolos = [t for t, _ in TAHAP[:[x[0] for x in TAHAP].index(tahap)]]
    print(f"   {gejala:<28} -> gagal di {tahap:<9} yang sudah pasti sehat: {', '.join(lolos) or '-'}")`
  },

  output: `1) Membuat sektor boot buatan lalu membacanya
   partisi 1: NTFS  mulai sektor      2048, 97.7 GiB (boot)
   partisi 2: Linux mulai sektor 204802048, 48.8 GiB
   ukuran terbesar yang bisa ditulis: 2.20 TB

2) TPM: catatan yang tidak bisa dimundurkan
   seperti biasa       26eb09ec001544ca -> kunci disk dibuka
   bootloader diganti  f34b3936e594126e -> minta kunci pemulihan
   UEFI diperbarui     98733074a71885a2 -> minta kunci pemulihan

3) Apa yang terakhir terlihat?
   lampu mati                   -> gagal di daya      yang sudah pasti sehat: -
   layar gelap, kipas berputar  -> gagal di POST      yang sudah pasti sehat: daya
   No bootable device           -> gagal di cari boot yang sudah pasti sehat: daya, POST
   layar biru                   -> gagal di kernel    yang sudah pasti sehat: daya, POST, cari boot
   logo berputar terus          -> gagal di layanan   yang sudah pasti sehat: daya, POST, cari boot, kernel`,

  proyek: [
    {
      nama: 'UAS Sistem Operasi, replica set MongoDB di dua VM Ubuntu',
      isi: `Di UAS Sistem Operasi, kami memasang Ubuntu Server di dua mesin virtual VirtualBox. Setiap kali VM dinyalakan, seluruh estafet di topik ini terjadi di dalam jendela: logo firmware buatan VirtualBox, bootloader GRUB, pesan kernel, lalu layar login.

Hal yang menarik: firmware-nya **tidak nyata**. Tidak ada chip dan tidak ada tombol. VirtualBox menuliskan programnya ke memori yang dianggap ROM oleh prosesor virtual. Ubuntu tidak bisa membedakannya.

Itu menunjukkan bahwa estafetnya adalah kesepakatan **antarmuka**, bukan perangkat keras. Selama setiap pelari menemukan apa yang ia harapkan di tempat yang disepakati, ia tidak peduli siapa yang menaruhnya di sana.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengubah mode UEFI menjadi Legacy karena mengikuti saran acak.', kenapa: 'Bootloader-nya berupa berkas di ESP dan tidak dikenali mode lama. Komputernya tidak bisa menyala sampai dikembalikan.', benar: 'Catat pengaturan awal sebelum mengubah apa pun.' },
    { salah: 'Menghapus partisi kecil "yang tidak dipakai".', kenapa: 'Itu ESP atau partisi pemulihan.', benar: 'Lihat jenis partisinya, bukan namanya.' },
    { salah: 'Memperbarui UEFI saat baterai hampir habis.', kenapa: 'Kalau terputus di tengah, papannya bisa mati total.', benar: 'Colokkan listrik, dan jangan menyentuhnya sampai selesai.' },
    { salah: 'Mengira layar gelap berarti layarnya rusak.', kenapa: 'Sering kali RAM yang tidak terbaca.', benar: 'Pasang ulang satu keping RAM, lalu coba bergantian.' }
  ],

  analogi: `Bayangkan **kantor yang dibuka pagi hari**.

**Satpam** datang pertama. Ia hanya punya satu kunci dan satu catatan: periksa listrik, lalu telepon kepala kantor. Itu **firmware**.

**Kepala kantor** tahu di mana manajernya dan membukakan pintu ruangannya. Itu **bootloader**. **Manajer** mengatur seluruh ruangan. Itu **kernel**. Ia memanggil **pegawai** satu per satu sampai loket dibuka. Itu **layanan** dan layar login.

Kalau kantornya masih gelap, percuma mencari pegawai loketnya. Cari satpamnya.`,

  latihan: [
    'Kipas menyala, lampu papan menyala, layar gelap, dan terdengar tiga bip berulang. Tahap mana yang gagal, dan apa tiga langkah pertamamu?',
    'Setelah memasang Linux, Windows tidak muncul di menu. Apakah datanya hilang? Apa yang kamu periksa?',
    'Kenapa MBR hanya mendukung empat partisi utama dan 2 TB? Tunjukkan dari struktur datanya.',
    'Buat simulasi pembaruan firmware A/B yang tetap bisa menyala walaupun pembaruannya terputus.',
    'Laptop meminta kunci BitLocker setelah pembaruan UEFI. Jelaskan kenapa kepada orang awam, dan kenapa itu justru bagus.'
  ],
  kunci: [
    {
      petunjuk: 'Bip berarti prosesor dan firmware-nya sudah bekerja. Bagian apa yang diperiksa sebelum layar?',
      jawab: `Gagal di **POST**, hampir selalu RAM. (Arti jumlah bip berbeda di setiap merek, jadi periksa manualnya.)

1. Matikan, cabut listrik, tekan tombol daya beberapa detik
2. Lepas semua RAM, bersihkan kontaknya, pasang **satu** keping di slot yang dianjurkan
3. Coba keping lain dan slot lain bergantian

Dengan mencoba satu-satu kamu bisa membedakan keping rusak dan slot rusak. Kalau semua kombinasi gagal, baru curigai papan atau prosesornya.`
    },
    {
      petunjuk: 'Apa yang sebenarnya diubah pemasangan Linux?',
      jawab: `Datanya hampir pasti **masih ada**. Yang berubah hanya siapa yang menjadi bootloader pertama.

1. Buka menu boot UEFI (F12, F11, atau Esc). Kalau "Windows Boot Manager" ada, Windows-nya sehat
2. Dari Linux: \`lsblk -f\`, pastikan partisi NTFS-nya ada
3. \`sudo update-grub\`, setelah \`GRUB_DISABLE_OS_PROBER=false\` diatur di \`/etc/default/grub\`

Jangan memformat ulang apa pun sebelum langkah pertama.`
    },
    {
      petunjuk: 'Hitung byte yang tersedia.',
      jawab: `MBR adalah satu sektor, 512 byte:

- 446 byte untuk kode bootloader
- 64 byte untuk tabel partisi: 64 / 16 = **4 baris**
- 2 byte tanda 55 AA

Setiap baris menulis letak awal dan panjang dengan 4 byte (32 bit), dalam satuan sektor 512 byte: 2³² × 512 = 2,2 × 10¹² byte = **2,2 TB**.

"Partisi logis" adalah akal-akalan: salah satu dari empat baris menunjuk ke tabel lain. GPT menyediakan 128 baris dengan alamat 64 bit, dan menyimpan salinannya di akhir disk.`
    },
    {
      petunjuk: 'Tulis ke slot yang tidak dipakai, periksa sidiknya, baru pindahkan penunjuknya.',
      bahasa: 'python',
      kode: `import hashlib
sidik = lambda b: hashlib.sha256(b).hexdigest()[:8]

class Alat:
    def __init__(self):
        self.slot = {"A": b"program v1" * 100, "B": b""}
        self.sah = {"A": sidik(self.slot["A"]), "B": ""}
        self.aktif = "A"
    def perbarui(self, isi, putus_di=None):
        lain = "B" if self.aktif == "A" else "A"
        self.slot[lain] = isi[:putus_di]             # listrik bisa mati di sini
        self.sah[lain] = sidik(isi)
        if sidik(self.slot[lain]) == self.sah[lain]:
            self.aktif = lain                        # langkah terakhir dan hanya satu tulisan
            return "berhasil"
        return "rusak, tetap memakai yang lama"
    def nyala(self):
        s = self.aktif
        return f"menyala dari {s}: {self.slot[s][:10].decode()}"

a = Alat()
print(a.nyala())
print("putus di 300 byte:", a.perbarui(b"program v2" * 100, 300), "|", a.nyala())
print("utuh             :", a.perbarui(b"program v2" * 100), "|", a.nyala())`,
      keluaran: `menyala dari A: program v1
putus di 300 byte: rusak, tetap memakai yang lama | menyala dari A: program v1
utuh             : berhasil | menyala dari B: program v2`,
      catatan: `Kuncinya ada di urutan. Program lama tidak pernah disentuh, dan perpindahannya hanya **satu tulisan kecil** di akhir. Tidak ada saat di mana keduanya rusak.

Versi lengkapnya menambahkan "masa percobaan": kalau program baru tidak melapor sehat setelah beberapa kali menyala, alatnya kembali ke slot lama.`
    },
    {
      petunjuk: 'Cari perumpamaan tentang kunci yang mengenali rumahnya.',
      jawab: `"Laptopmu punya penjaga yang menyimpan kunci lemari. Setiap pagi ia memeriksa apakah rumahnya masih sama seperti kemarin. Tadi malam pintu depannya diganti, jadi ia tidak yakin ini rumah yang sama. Ia minta kata sandi cadangan darimu."

Bagusnya: kalau yang mengganti pintu itu pencuri yang memasang SSD-mu di komputer lain, penjaga yang sama akan menolaknya. Tanpa kunci cadangan, isinya tidak terbaca.

Setelah kunci dimasukkan sekali, penjaganya mencatat keadaan baru dan tidak bertanya lagi. Sebelum memperbarui UEFI, BitLocker bisa ditangguhkan sementara supaya pertanyaan itu tidak muncul.`
    }
  ]
});

TOPICS.push({
  id: 'siskom-daya',
  judul: 'Catu Daya, UPS & Umur Baterai',
  kategori: 'dasar-siskom',
  tag: ['PSU', 'efisiensi', '80 Plus', 'UPS', 'baterai lithium', 'SoC', 'SoH', 'watt', 'VA', 'daya siaga'],
  ringkas: 'Komputer yang mati sendiri sering bukan salah program. Ini cara menghitung kebutuhan daya, memilih UPS, dan memahami kenapa baterai laptop menua.',

  fungsi: `**Memberi komputer listrik yang cukup, bersih, dan tetap ada saat PLN padam.**

Terpakai di:

- **Memilih catu daya** untuk PC rakitan
- **Memilih UPS** untuk server kecil, kasir, dan router
- **Merawat baterai laptop** supaya tidak cepat turun
- **Menghitung biaya listrik** alat yang menyala 24 jam`,

  feynman: {
    inti: `Kamu memindahkan air dari sumur ke bak dengan ember yang agak bocor. Dari sepuluh ember, yang sampai hanya sembilan. Sisanya tumpah di jalan.

**Catu daya** adalah ember itu. Ia mengubah listrik rumah menjadi 12 volt untuk komponen, dan sebagian tumpah menjadi panas. **Efisiensi** 90% berarti dari 100 watt yang ditarik, 90 sampai ke komponen.

**UPS** adalah baterai besar di antara colokan dan komputer. Tugasnya seperti lampu darurat di tangga: bukan untuk bekerja berjam-jam, melainkan memberi waktu untuk **menyimpan dan mematikan** dengan benar.

**Baterai lithium** menua karena dua hal: dipakai, dan **dibiarkan penuh dalam keadaan panas**. Yang kedua sering lebih merusak. Laptop yang selalu dicolok 100% di meja yang panas bisa menua lebih cepat daripada yang dibawa ke mana-mana.

Angka persen di layar hanyalah **perkiraan**. Pada baterai tua perkiraan itu bisa meleset, dan laptop mati saat tertulis masih 20%.`,
    istilah: [
      { awam: 'bagian listrik yang sampai ke komponen', teknis: 'efisiensi' },
      { awam: 'isi baterai saat ini', teknis: 'SoC (state of charge)' },
      { awam: 'kesehatan dibanding saat baru', teknis: 'SoH (state of health)' },
      { awam: 'daya nyata dan daya semu', teknis: 'watt dan VA' },
      { awam: 'satu kali pengisian penuh', teknis: 'siklus' }
    ],
    uji: [
      'Kenapa UPS 650 VA tidak sanggup memberi 650 watt?',
      'Kenapa catu daya 1.000 W tidak menghabiskan 1.000 W saat komputernya santai?',
      'Kenapa laptop bisa mati mendadak saat baterainya tertulis 25%?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung daya nyata, memilih UPS untuk waktu tertentu, dan membaca laporan kesehatan baterai laptopmu.',
    alat: ['Colokan pengukur daya kalau ada', `Windows: \`powercfg\``, `Linux: \`upower\``, 'Python'],
    langkah: [
      { judul: 'Baca laporan baterainya', isi: `\`powercfg /batteryreport\`. SoH = "Full charge capacity" dibagi "Design capacity".` },
      { judul: 'Jumlahkan bebannya', isi: 'Daftar alat yang harus tetap hidup saat padam: router, modem, PC, satu layar. Printer laser **jangan**.' },
      { judul: 'Ubah ke VA', isi: 'VA = watt / faktor daya. Kalau tidak tahu, bagi dengan 0,6 untuk UPS murah.' },
      { judul: 'Hitung lamanya', isi: 'Energi baterai (Wh) × 0,8 × 0,85 / beban (W). Kurangi lagi 30% setelah dua tahun.' },
      { judul: 'Uji sungguhan', isi: 'Cabut colokan UPS saat pekerjaan sudah disimpan. Catat berapa menit ia bertahan.' }
    ],
    cek: [
      'UPS pernah diuji dengan dicabut, bukan hanya dipasang',
      'Komputer mati otomatis sebelum baterai UPS habis',
      'Laptop yang selalu dicolok memakai batas pengisian 60–80% kalau tersedia'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: kenapa persentasenya bisa salah',

  konsep: `
**Efisiensi catu daya**

Paling baik di sekitar 40–60% beban, dan turun di beban sangat kecil. Sertifikat 80 Plus menguji di beberapa titik:

| Tingkat (115 V) | 20% | 50% | 100% |
|---|---|---|---|
| 80 Plus | 80% | 80% | 80% |
| Bronze | 82% | 85% | 82% |
| Gold | 87% | 90% | 87% |
| Titanium | 92% | 94% | 90% |

Catu daya hanya menarik **sesuai kebutuhan**. Angka 1.000 W adalah kemampuan terbesarnya.

**Watt dan VA**

\`watt = VA × faktor daya\`. UPS dibatasi oleh **keduanya**. UPS murah 650 VA sering hanya 360 W.

**Jenis UPS**

| Jenis | Waktu pindah | Untuk |
|---|---|---|
| Offline | 5–10 ms | router, PC rumah |
| Line-interactive | 2–6 ms | listrik yang sering turun naik |
| Online | 0 | server, alat medis |

Catu daya PC punya kapasitor yang bertahan sekitar 16 ms, jadi jeda 10 ms biasanya aman.

**Baterai lithium-ion**

- Penuh 4,2 V, kosong sekitar 3,0 V per sel
- Tegangannya hampir datar di tengah, karena itu persentasenya sulit ditebak dari tegangan saja. Chip pengukurnya menjumlahkan arus (coulomb counting), dan kesalahannya menumpuk
- Resistansi dalam naik saat tua. Saat beban melonjak, tegangannya jatuh di bawah batas dan laptop mati, walaupun muatannya masih ada

**Yang mempercepat penuaan**

| Penyebab | Pengaruh |
|---|---|
| Panas di atas 35–40°C | paling besar |
| Disimpan lama di 100% | besar |
| Dikosongkan sampai 0% | sedang |
| Diisi 20–80% | paling awet |
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def pengukur(muatan_dikira, arus_ma, jam, meleset_ma=8):
    return muatan_dikira - (arus_ma + meleset_ma) * jam   # menjumlahkan arus terus-menerus

def persen(muatan_dikira, kapasitas_dikira):
    return 100 * muatan_dikira / kapasitas_dikira          # dua-duanya hanya dugaan`,
      penjelasan: `
Ada **dua** dugaan di sini. Muatan yang dikira didapat dari menjumlahkan arus, dan kesalahan kecil sensornya ikut dijumlahkan setiap detik.

Kapasitas yang dikira adalah ukuran tangkinya. Pada baterai tua tangkinya menyusut, tetapi chipnya baru tahu kalau baterainya pernah benar-benar dikosongkan lalu diisi penuh.

Kalau chip mengira tangkinya 50 Wh padahal tinggal 32, maka saat tertulis "36%" tangkinya sudah kosong. Itulah laptop yang mati mendadak. Kalibrasi (sekali kosongkan, lalu isi penuh) memperbaiki **perkiraannya**, bukan baterainya.
`
    }
  ],

  kode: {
    python: String.raw`# Efisiensi, biaya listrik, UPS, baterai yang menua, dan persentase yang salah
print("1) Beban komputer 300 W, menyala 8 jam sehari, Rp1.500 per kWh")
for nama, ef in (("tanpa sertifikat", 0.72), ("80 Plus Bronze", 0.85), ("80 Plus Gold", 0.90)):
    tarik = 300 / ef
    print(f"   {nama:<17} menarik {tarik:.0f} W, panas {tarik - 300:.0f} W, setahun Rp{tarik / 1000 * 8 * 365 * 1500:,.0f}")

print("\n2) UPS 650 VA / 360 W, baterai 12 V 7 Ah")
wh = 12 * 7
for nama, w, pf in (("router dan modem", 18, 0.6), ("PC kasir", 120, 0.9), ("PC dan 2 layar", 230, 0.9), ("PC game", 420, 0.95)):
    va = w / pf
    if w > 360 or va > 650:
        print(f"   {nama:<17} {w} W / {va:.0f} VA: MELEBIHI, UPS mati seketika")
        continue
    # baterai timbal makin cepat habis pada arus besar (hukum Peukert)
    arus = w / 0.85 / 12
    jam = 20 * (7 / (arus * 20)) ** 1.2
    print(f"   {nama:<17} {w:>3} W / {va:3.0f} VA: baru {jam * 60:4.0f} menit, sesudah 2 tahun {jam * 60 * 0.7:4.0f} menit")

print("\n3) Kesehatan baterai laptop sesudah 3 tahun (model penuaan sederhana)")
def sehat(suhu, rata_isi, siklus_per_tahun, tahun=3):
    kalender = 3.0 * 2 ** ((suhu - 25) / 12) * (1 + 2.0 * max(rata_isi - 0.5, 0)) * tahun ** 0.75
    pakai = 0.018 * siklus_per_tahun * tahun
    return max(100 - kalender - pakai, 0)
for nama, a in (("selalu dicolok 100%, 42 derajat", (42, 1.0, 30)), ("dicolok, dibatasi 60%, 36 derajat", (36, 0.6, 30)),
                ("berpindah-pindah 20-80%, 30 derajat", (30, 0.5, 250))):
    print(f"   {nama:<36} SoH {sehat(*a):.0f}%")

print("\n4) Baterai tua 32 Wh, tetapi chip mengira masih 50 Wh")
for terpakai in (0, 10, 20, 30, 32):
    kira, benar = 100 * (50 - terpakai) / 50, 100 * (32 - terpakai) / 32
    print(f"   terpakai {terpakai:>2} Wh: tertulis {kira:3.0f}%, sebenarnya {benar:3.0f}%{'  <- laptop mati' if benar <= 0 else ''}")`
  },

  output: `1) Beban komputer 300 W, menyala 8 jam sehari, Rp1.500 per kWh
   tanpa sertifikat  menarik 417 W, panas 117 W, setahun Rp1,825,000
   80 Plus Bronze    menarik 353 W, panas 53 W, setahun Rp1,545,882
   80 Plus Gold      menarik 333 W, panas 33 W, setahun Rp1,460,000

2) UPS 650 VA / 360 W, baterai 12 V 7 Ah
   router dan modem   18 W /  30 VA: baru  172 menit, sesudah 2 tahun  121 menit
   PC kasir          120 W / 133 VA: baru   18 menit, sesudah 2 tahun   12 menit
   PC dan 2 layar    230 W / 256 VA: baru    8 menit, sesudah 2 tahun    6 menit
   PC game           420 W / 442 VA: MELEBIHI, UPS mati seketika

3) Kesehatan baterai laptop sesudah 3 tahun (model penuaan sederhana)
   selalu dicolok 100%, 42 derajat      SoH 62%
   dicolok, dibatasi 60%, 36 derajat    SoH 83%
   berpindah-pindah 20-80%, 30 derajat  SoH 77%

4) Baterai tua 32 Wh, tetapi chip mengira masih 50 Wh
   terpakai  0 Wh: tertulis 100%, sebenarnya 100%
   terpakai 10 Wh: tertulis  80%, sebenarnya  69%
   terpakai 20 Wh: tertulis  60%, sebenarnya  38%
   terpakai 30 Wh: tertulis  40%, sebenarnya   6%
   terpakai 32 Wh: tertulis  36%, sebenarnya   0%  <- laptop mati`,

  proyek: [
    {
      nama: 'Baterai laptopku sendiri',
      isi: `Laptopku pernah mati mendadak saat memakai baterai, padahal persentasenya belum habis. Setelah laporannya dibaca, kesehatan baterainya sekitar **61%**, dan alat ukurnya memang sering meleset.

Bagian 4 di atas menirukan keadaan itu dengan angka contoh. Chip yang mengira tangkinya masih besar menulis "36%" tepat saat tangkinya kosong.

Yang kupelajari: "mati mendadak" bukan satu masalah. Saat memakai baterai, tersangka pertamanya adalah baterai. Saat dicolok, tersangkanya berbeda sama sekali: panas, catu daya, atau driver. Mencatat **kapan** matinya jauh lebih berguna daripada langsung menginstal ulang.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memilih UPS dari VA-nya saja.', kenapa: 'Batas watt-nya tercapai lebih dulu.', benar: 'Periksa kedua angkanya.' },
    { salah: 'Menyambungkan printer laser atau pemanas ke UPS.', kenapa: 'Pemanasnya menarik ratusan watt mendadak, dan UPS mati bersama komputernya.', benar: 'Colokkan langsung ke dinding.' },
    { salah: 'Mengisi laptop 100% sepanjang tahun di atas kasur.', kenapa: 'Penuh dan panas bersamaan adalah kombinasi paling merusak.', benar: 'Pakai batas pengisian dan alas yang keras.' },
    { salah: 'Menyimpan laptop kosong berbulan-bulan.', kenapa: 'Selnya turun di bawah batas aman dan tidak bisa diisi lagi.', benar: 'Simpan di sekitar 50%.' }
  ],

  analogi: `Bayangkan **karet gelang**.

Karet yang diregangkan penuh dan dijemur di bawah matahari cepat getas, walaupun tidak pernah dipakai. Karet yang disimpan kendur di tempat sejuk bertahun-tahun masih lentur. Baterai lithium persis seperti itu: **100% dan panas** adalah karet yang ditarik penuh di bawah matahari.

**UPS** seperti ban serep. Ukurannya kecil dan tidak untuk perjalanan jauh. Tugasnya membawamu ke tempat aman.`,

  latihan: [
    'Server kecil 80 W (pf 0,9) harus bertahan 30 menit. Berapa Wh baterai yang dibutuhkan dengan efisiensi 85% dan hanya 80% isinya boleh dipakai?',
    'Router 10 W, kamera 5 W, dan NAS 30 W menyala 24 jam. Berapa biaya setahun dengan Rp1.500/kWh?',
    'Baterai laptop: rancangan 51.000 mWh, penuh sekarang 31.200 mWh. Berapa SoH-nya? Berapa lama bertahan pada pemakaian 12 W?',
    'Buat program yang membaca catatan daya setiap menit dan menghitung energi, puncak, serta biaya bulanannya.',
    'Kenapa pusat data mengirim listrik 48 V ke setiap server, bukan 12 V? Tunjukkan dengan rugi kabel.'
  ],
  kunci: [
    {
      petunjuk: 'Mulai dari energi yang dipakai beban, lalu bagi dengan setiap kerugian.',
      jawab: `Beban: 80 W × 0,5 jam = 40 Wh

Baterai: 40 / (0,85 × 0,8) = **59 Wh**, setara 12 V 5 Ah.

Itu saat baru. Setelah dua atau tiga tahun kapasitasnya tinggal sekitar 70%, jadi beli 59 / 0,7 = **84 Wh** (12 V 7 Ah). UPS yang dibeli pas-pasan akan mengecewakan tepat saat dibutuhkan.`
    },
    {
      petunjuk: 'Jumlahkan, kalikan jam setahun.',
      jawab: `45 W × 8.760 jam = 394 kWh → **Rp591.000 setahun**

NAS-nya dua pertiga dari itu. Kalau hanya dipakai siang hari, mematikannya otomatis 10 jam semalam menghemat sekitar Rp164.000 setahun.`
    },
    {
      petunjuk: 'Bagi penuh sekarang dengan rancangannya.',
      jawab: `SoH = 31.200 / 51.000 = **61%**

Lama = 31,2 / 12 = **2,6 jam**, dibanding 4,25 jam saat baru.

Di bawah 60% biasanya sudah waktunya diganti. Bukan hanya karena lebih singkat, tetapi karena resistansi dalamnya naik sehingga laptop bisa mati saat beban melonjak.`
    },
    {
      petunjuk: 'Energi adalah jumlah daya × selang waktu. Puncak dicari terpisah.',
      bahasa: 'python',
      kode: `import random
random.seed(1)
catatan = []
for menit in range(1440):
    jam = menit / 60
    dasar = 45 + (110 if 8 <= jam < 17 else 0) + (60 if 19 <= jam < 22 else 0)
    catatan.append(max(dasar + random.gauss(0, 12) + (180 if random.random() < 0.004 else 0), 5))
kwh = sum(catatan) / 60 / 1000
print(f"sehari {kwh:.2f} kWh, sebulan Rp{kwh * 30 * 1500:,.0f}")
print(f"rata-rata {sum(catatan) / 1440:.0f} W, puncak {max(catatan):.0f} W")
malam = sum(catatan[:480]) / 60 / 1000
print(f"tengah malam sampai pukul 8: {malam:.2f} kWh ({malam / kwh:.0%}) padahal tidak ada yang bekerja")`,
      keluaran: `sehari 2.26 kWh, sebulan Rp101,888
rata-rata 94 W, puncak 353 W
tengah malam sampai pukul 8: 0.37 kWh (16%) padahal tidak ada yang bekerja`,
      catatan: `Rata-rata menentukan **tagihan**, puncak menentukan **ukuran UPS**. Keduanya tidak bisa saling menggantikan.

Baris terakhir biasanya yang paling mengejutkan pemilik kantor: seperenam tagihannya terpakai saat semua orang tidur, untuk alat yang "tidak melakukan apa-apa".`
    },
    {
      petunjuk: 'Daya sama, tegangan empat kali, arusnya seperempat. Rugi kabel sebanding kuadrat arus.',
      jawab: `Server 1.200 W lewat kabel 2 miliohm:

- 12 V: 100 A → 100² × 0,002 = **20 W** terbuang
- 48 V: 25 A → 25² × 0,002 = **1,25 W** terbuang

Enam belas kali lebih hemat, atau tembaganya bisa jauh lebih tipis.

Di bawah 60 V DC juga masih digolongkan tegangan rendah yang relatif aman disentuh. Itu alasan pilihannya 48 V, bukan 400 V, walaupun pusat data terbesar mulai memakai yang terakhir sampai ke rak.`
    }
  ]
});

TOPICS.push({
  id: 'siskom-simpan',
  judul: 'HDD, SSD & Umur Penyimpanan',
  kategori: 'dasar-siskom',
  tag: ['HDD', 'SSD', 'NAND', 'wear leveling', 'TRIM', 'write amplification', 'TBW', 'SMART', 'IOPS', 'kesehatan disk'],
  ringkas: 'SSD tidak bisa menimpa data. Ia menulis di tempat baru lalu membersihkan belakangan, dan itu menjelaskan kecepatan, umur, dan cara merawatnya.',

  fungsi: `**Memilih penyimpanan, memperkirakan umurnya, dan membaca tanda-tanda akan rusak.**

Terpakai di:

- **Memilih SSD atau HDD** untuk laptop, NAS, dan server
- **Memperkirakan umur SSD** pada mesin yang banyak menulis
- **Membaca SMART** sebelum disk benar-benar mati
- **Menghapus data dengan aman** sebelum menjual laptop`,

  feynman: {
    inti: `Mencari lagu di kaset harus diputar maju-mundur. Di ponsel, kamu tinggal mengetuk judulnya. Kira-kira begitulah beda HDD dan SSD.

**HDD** punya piringan yang berputar dan jarum pembaca. Membaca berurutan cepat. Membaca berserakan lambat, karena jarumnya harus pindah dan menunggu piringannya berputar. **SSD** menyimpan data sebagai muatan listrik di sel kecil. Tidak ada yang bergerak, jadi melompat ke mana pun tetap cepat.

Tetapi SSD punya kebiasaan aneh. Ia menulis sedikit-sedikit, per **halaman**, sedangkan menghapus harus sekaligus banyak, per **blok**. Mirip buku yang ditulis dengan pulpen: kalau ada yang berubah, kamu menulis versi barunya **di tempat lain** dan mencoret yang lama. Nanti, saat senggang, coretannya dikumpulkan dan dibuang sekaligus.

Setiap sel hanya tahan dihapus beberapa ratus sampai beberapa ribu kali. Karena itu SSD membagi rata penulisannya, supaya tidak ada sel yang aus lebih dulu.`,
    istilah: [
      { awam: 'meratakan penulisan ke semua sel', teknis: 'wear leveling' },
      { awam: 'mengumpulkan sampah', teknis: 'garbage collection' },
      { awam: 'memberi tahu SSD bagian yang sudah dihapus', teknis: 'TRIM' },
      { awam: 'tulisan sebenarnya dibagi yang diminta', teknis: 'write amplification' },
      { awam: 'jatah total penulisan', teknis: 'TBW (terabytes written)' }
    ],
    uji: [
      'Kenapa SSD yang hampir penuh menjadi lambat?',
      'Kenapa menghapus berkas di SSD tidak bisa dikembalikan semudah di HDD?',
      'Kenapa defragmentasi baik untuk HDD tetapi tidak berguna untuk SSD?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membaca SMART, menghitung sisa umur SSD, dan mengukur kecepatan yang benar-benar terasa.',
    alat: [`\`smartctl\` dari smartmontools, atau CrystalDiskInfo`, `\`fio\` atau CrystalDiskMark`, 'Python'],
    langkah: [
      { judul: 'Baca kesehatannya', isi: `\`smartctl -a /dev/nvme0\`. Cari "Percentage Used", "Data Units Written", dan "Media Errors".` },
      { judul: 'Hitung lajunya', isi: 'Total yang ditulis dibagi hari sejak dibeli. Bandingkan sisa TBW dengan laju itu.' },
      { judul: 'Ukur yang tepat', isi: 'Lihat baca acak 4K antrean 1, bukan angka besar berurutan di kotaknya.' },
      { judul: 'Pastikan TRIM aktif', isi: `Windows: \`fsutil behavior query DisableDeleteNotify\`, hasilnya 0. Linux: \`systemctl status fstrim.timer\`.` },
      { judul: 'Sisakan ruang', isi: 'Biarkan 10 sampai 20% kosong supaya pengumpulan sampahnya lancar.' }
    ],
    cek: [
      'Media Errors atau Reallocated Sectors tidak bertambah dari bulan ke bulan',
      'TRIM aktif',
      'Data penting punya salinan lain, berapa pun kesehatan disknya'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: SSD tidak pernah menimpa',

  konsep: `
**HDD**

\`waktu akses = waktu cari + setengah putaran + baca\`. Untuk 7.200 rpm sekitar 8 + 4,2 ms, jadi hanya sekitar 80 permintaan acak per detik.

**SSD**

| Jenis sel | Bit per sel | Tahan hapus (kira-kira) | Dipakai |
|---|---|---|---|
| SLC | 1 | 50.000+ | industri, cache |
| MLC | 2 | 3.000–10.000 | jarang |
| TLC | 3 | 1.000–3.000 | umum |
| QLC | 4 | 300–1.000 | besar dan murah |

Makin banyak bit per sel, makin banyak tingkat tegangan yang harus dibedakan. Makin murah, makin lambat, dan makin pendek umurnya.

**Halaman dan blok**: halaman biasanya 16 KB, blok beberapa MB.

**Write amplification**: \`WA = yang ditulis ke NAND / yang diminta sistem\`. SSD longgar dengan tulisan berurutan mendekati 1. SSD penuh dengan tulisan acak kecil bisa 3 sampai 10.

**Umur**: \`TBW ≈ kapasitas × tahan hapus / WA\`

**Cache SLC**: sebagian sel TLC dipakai sementara sebagai SLC supaya cepat. Setelah penuh, kecepatan tulis bisa jatuh dari 5.000 ke 500 MB/s. Itu sebabnya menyalin 200 GB terasa cepat di awal saja.

**SMART: yang paling perlu diperhatikan**

| Atribut | Artinya |
|---|---|
| Reallocated / Media Errors | bagian yang rusak dan dipindahkan. Bertambah = ganti |
| Pending Sector (HDD) | tidak terbaca, menunggu nasib |
| Percentage Used (NVMe) | jatah tulis yang terpakai, bisa lebih dari 100% |
| Power On Hours | umur pakai |

SMART menangkap sebagian kerusakan, bukan semuanya. Disk yang "sehat" tetap bisa mati besok.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def tulis(self, alamat):
    if alamat in self.peta:
        self.sampah.add(self.peta[alamat])     # versi lama hanya ditandai
    tempat = self.halaman_kosong()             # selalu tempat baru
    self.peta[alamat] = tempat                 # alamat yang sama, letak berbeda`,
      penjelasan: `
Kamus \`peta\` inilah otak SSD, disebut **FTL** (flash translation layer). Sistem operasi mengira ia menulis di alamat 1000 berulang kali. Sebenarnya setiap tulisan jatuh di tempat berbeda.

Akibat pertama: umur selnya merata dengan sendirinya. Akibat kedua: menimpa berkas dengan nol **tidak** menghapus isi lamanya. Versi lamanya masih ada di suatu tempat sampai bloknya dibersihkan.

Untuk menghapus SSD dengan aman, pakai perintah Secure Erase dari pabriknya, atau enkripsi seluruh disk sejak awal dan buang kuncinya.
`
    }
  ],

  kode: {
    python: String.raw`# Simulasi SSD kecil: sampah, pengumpulan, write amplification, dan umur
import random

class SSD:
    def __init__(self, blok=64, halaman=64, isi=0.8):
        self.B, self.H = blok, halaman
        self.logis = int(blok * halaman * isi)
        self.peta, self.pemilik = {}, [[None] * halaman for _ in range(blok)]
        self.hapus = [0] * blok
        self.kosong = list(range(1, blok))
        self.kini, self.pos = 0, 0
        self.diminta = self.nand = 0
        self.valid = [0] * blok
    def _taruh(self, a):
        if self.pos == self.H:
            if len(self.kosong) <= 2:
                self._bersihkan()
            if self.pos == self.H:
                self.kini, self.pos = self.kosong.pop(0), 0
        lama = self.peta.get(a)
        if lama:
            self.pemilik[lama[0]][lama[1]] = None
            self.valid[lama[0]] -= 1
        self.pemilik[self.kini][self.pos] = a
        self.valid[self.kini] += 1
        self.peta[a] = (self.kini, self.pos)
        self.pos += 1
        self.nand += 1
    def _bersihkan(self):
        calon = [b for b in range(self.B) if b != self.kini and b not in self.kosong]
        korban = min(calon, key=lambda b: (self.valid[b], self.hapus[b]))
        isi = [a for a in self.pemilik[korban] if a is not None]
        self.kini, self.pos = self.kosong.pop(0), 0
        for a in isi:                                   # selamatkan yang masih dipakai
            self._taruh(a)
        self.pemilik[korban], self.valid[korban] = [None] * self.H, 0
        self.hapus[korban] += 1
        self.kosong.append(korban)
    def tulis(self, a):
        self.diminta += 1
        self._taruh(a)

print("1) Seberapa penuh memengaruhi seberapa banyak SSD bekerja (tulisan acak)")
for isi in (0.5, 0.7, 0.85, 0.92):
    random.seed(1)
    s = SSD(isi=isi)
    for a in range(s.logis):
        s.tulis(a)
    s.diminta = s.nand = 0
    for _ in range(40000):
        s.tulis(random.randrange(s.logis))
    print(f"   terisi {isi:.0%}: write amplification {s.nand / s.diminta:.2f}, blok paling sering dihapus {max(s.hapus)}x, paling jarang {min(s.hapus)}x")

print("\n2) Umur SSD 1 TB")
for jenis, tahan in (("TLC", 2000), ("QLC", 600)):
    for wa in (1.5, 5):
        tbw = 1.0 * tahan / wa
        print(f"   {jenis}, WA {wa}: {tbw:5.0f} TB; laptop 30 GB/hari {tbw * 1000 / 30 / 365:5.0f} tahun, server log 2 TB/hari {tbw / 2 / 365 * 12:4.1f} bulan")

print("\n3) Membaca 1.000 berkas kecil yang berserakan")
for nama, ms in (("HDD 5.400 rpm", 12 + 5.6), ("HDD 7.200 rpm", 8 + 4.2), ("SSD SATA", 0.1), ("SSD NVMe", 0.06)):
    print(f"   {nama:<14} {1000 * ms / 1000:6.2f} detik ({1000 / ms:,.0f} permintaan per detik)")

print("\n4) Menyalin 200 GB ke SSD ber-cache 60 GB (5.000 lalu 500 MB/s)")
print(f"   60 GB pertama {60000 / 5000:.0f} detik, 140 GB sisanya {140000 / 500:.0f} detik")`
  },

  output: `1) Seberapa penuh memengaruhi seberapa banyak SSD bekerja (tulisan acak)
   terisi 50%: write amplification 1.27, blok paling sering dihapus 13x, paling jarang 11x
   terisi 70%: write amplification 1.97, blok paling sering dihapus 21x, paling jarang 18x
   terisi 85%: write amplification 4.06, blok paling sering dihapus 42x, paling jarang 37x
   terisi 92%: write amplification 8.93, blok paling sering dihapus 90x, paling jarang 84x

2) Umur SSD 1 TB
   TLC, WA 1.5:  1333 TB; laptop 30 GB/hari   122 tahun, server log 2 TB/hari 21.9 bulan
   TLC, WA 5:   400 TB; laptop 30 GB/hari    37 tahun, server log 2 TB/hari  6.6 bulan
   QLC, WA 1.5:   400 TB; laptop 30 GB/hari    37 tahun, server log 2 TB/hari  6.6 bulan
   QLC, WA 5:   120 TB; laptop 30 GB/hari    11 tahun, server log 2 TB/hari  2.0 bulan

3) Membaca 1.000 berkas kecil yang berserakan
   HDD 5.400 rpm   17.60 detik (57 permintaan per detik)
   HDD 7.200 rpm   12.20 detik (82 permintaan per detik)
   SSD SATA         0.10 detik (10,000 permintaan per detik)
   SSD NVMe         0.06 detik (16,667 permintaan per detik)

4) Menyalin 200 GB ke SSD ber-cache 60 GB (5.000 lalu 500 MB/s)
   60 GB pertama 12 detik, 140 GB sisanya 280 detik`,

  proyek: [
    {
      nama: 'Situs catatan kuliah ini',
      isi: `Situs ini memakai **service worker** untuk menyimpan ratusan berkas di browser supaya bisa dibuka tanpa internet. Setiap kali materi bertambah, hanya berkas yang **berubah** yang diunduh dan ditulis ulang.

Awalnya alasannya hanya kuota. Setelah mempelajari topik ini, ada alasan kedua: menulis ulang semuanya setiap kali berarti beberapa megabita tulisan sia-sia ke SSD atau memori ponsel setiap pembaca.

Jumlahnya memang kecil. Tetapi pola "tulis hanya yang berubah" adalah pola yang sama yang membedakan basis data yang hemat dan basis data yang menghabiskan SSD server dalam hitungan bulan, seperti di bagian 2.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memakai SSD sampai 99% penuh.', kenapa: 'Pengumpul sampahnya kehabisan ruang, jadi setiap tulisan memicu penyalinan. Lambat dan cepat aus.', benar: 'Sisakan 10–20%.' },
    { salah: 'Menjalankan defragmentasi di SSD.', kenapa: 'Letak data tidak memengaruhi kecepatannya, dan tulisannya sia-sia.', benar: 'Biarkan TRIM yang bekerja.' },
    { salah: 'Menganggap SSD bekas aman setelah diformat cepat.', kenapa: 'Isinya sering masih bisa dibaca dengan alat khusus.', benar: 'Pakai Secure Erase, atau enkripsi sejak awal.' },
    { salah: 'Membandingkan SSD dari angka berurutan di kotaknya.', kenapa: 'Pemakaian harian didominasi baca acak kecil yang angkanya jauh lebih kecil.', benar: 'Lihat 4K acak antrean 1 di ulasan.' }
  ],

  analogi: `Bayangkan **papan tulis yang hanya bisa dihapus seluruhnya**.

Kamu punya 64 papan. Kalau satu kata salah, kamu tidak bisa menghapus kata itu saja. Kamu menulis versi yang benar di papan lain dan mencoret yang lama.

Lama-lama semua papan penuh coretan. Kamu memilih papan dengan coretan terbanyak, menyalin beberapa kalimat yang masih benar ke papan baru, lalu menghapusnya. Itulah **pengumpulan sampah**.

Kalau hampir semua papan penuh kalimat yang masih benar, setiap penghapusan butuh banyak penyalinan. Itulah kenapa SSD yang penuh terasa berat.`,

  latihan: [
    'SSD 500 GB berjatah 300 TBW. Setelah 14 bulan sudah menulis 9,8 TB. Berapa tahun sisanya dengan laju yang sama?',
    'Kamera pengawas merekam 4 Mbps × 8 kamera ke satu SSD QLC 1 TB (tahan hapus 600, WA 1,3). Berapa umurnya? Apa saranmu?',
    'Kenapa HDD bisa membaca 200 MB/s berurutan tetapi hanya 0,6 MB/s untuk berkas 4 KB acak? Hitung.',
    'Tambahkan perintah TRIM ke simulasi dan ukur pengaruhnya kalau 30% data dihapus.',
    'Reallocated Sector Count naik dari 0 menjadi 8 minggu lalu, dan 24 hari ini. Apa yang kamu lakukan, urut dari yang pertama?'
  ],
  kunci: [
    {
      petunjuk: 'Laju = yang sudah ditulis dibagi lamanya.',
      jawab: `9,8 TB / 14 bulan = 0,7 TB per bulan = 8,4 TB per tahun

Sisa: (300 − 9,8) / 8,4 = **34,5 tahun**

Untuk laptop biasa, jatah tulis hampir tidak pernah menjadi masalah. SSD-nya lebih mungkin mati karena pengendali atau lonjakan listrik, dan itu datang tanpa peringatan. Karena itu cadangan tetap perlu.`
    },
    {
      petunjuk: 'Ubah Mbps ke TB per hari dulu.',
      jawab: `32 Mbps = 4 MB/s = 345,6 GB per hari

Jatah: 1 TB × 600 / 1,3 = 461 TB → 461 / 0,3456 = 1.335 hari = **3,7 tahun**

Bisa diterima, tetapi 1 TB hanya menyimpan rekaman sekitar 3 hari. **HDD khusus pengawasan 4 TB** lebih cocok: tulisannya berurutan (kekuatan HDD), menyimpan 11 hari, dan lebih murah per terabita.`
    },
    {
      petunjuk: 'Bandingkan waktu mencari dengan waktu membacanya.',
      jawab: `Setiap berkas 4 KB: mencari 8 ms + menunggu putaran 4,2 ms + membaca 0,02 ms = 12,2 ms

Kecepatan: 4 KB / 12,2 ms = **0,33 MB/s**. Dengan antrean panjang, pengendali mengurutkan permintaannya dan bisa mencapai sekitar 0,6 MB/s.

99,8% waktunya dipakai untuk **bergerak**, bukan membaca. Itulah yang membuat memindahkan sistem operasi ke SSD terasa seperti komputer baru.`
    },
    {
      petunjuk: 'TRIM menghapus pemetaan tanpa menulis apa pun.',
      bahasa: 'python',
      kode: `import random
def simulasi(pakai_trim, B=64, H=64):
    random.seed(5)
    n = int(B * H * 0.9)
    letak, valid, isi = {}, [0] * B, [[] for _ in range(B)]
    kosong, kini, nand = list(range(1, B)), 0, 0
    def taruh(a):
        nonlocal kini, nand
        if len(isi[kini]) == H:
            kini = kosong.pop(0)
        if a in letak:
            valid[letak[a]] -= 1
        isi[kini].append(a); valid[kini] += 1; letak[a] = kini; nand += 1
    def rapikan():
        while len(kosong) < 3:
            k = min((b for b in range(B) if b != kini and b not in kosong), key=lambda b: valid[b])
            hidup = [a for a in dict.fromkeys(isi[k]) if letak.get(a) == k]
            isi[k], valid[k] = [], 0
            for a in hidup:
                del letak[a]
                taruh(a)
            kosong.append(k)
    for a in range(n):
        taruh(a); rapikan()
    dihapus = set(random.sample(range(n), int(n * 0.3)))
    if pakai_trim:
        for a in dihapus:
            valid[letak.pop(a)] -= 1
    hidup, awal = [a for a in range(n) if a not in dihapus], nand
    for _ in range(20000):
        taruh(random.choice(hidup)); rapikan()
    return (nand - awal) / 20000
print(f"tanpa TRIM: write amplification {simulasi(False):.2f}")
print(f"dengan TRIM: write amplification {simulasi(True):.2f}")`,
      keluaran: `tanpa TRIM: write amplification 8.20
dengan TRIM: write amplification 1.68`,
      catatan: 'Tanpa TRIM, SSD tidak tahu bahwa 30% isinya sudah kamu hapus. Ia terus menyalin sampah itu setiap kali membersihkan blok, seolah-olah masih berharga.'
    },
    {
      petunjuk: 'Angkanya bertambah, jadi kerusakannya sedang berjalan.',
      jawab: `1. **Salin data terpenting sekarang juga** ke tempat lain, mulai dari yang tidak bisa dibuat ulang
2. Salin sisanya. Jangan memindai atau memperbaiki dulu, karena itu membebani disk yang sedang sekarat
3. Periksa salinannya: buka beberapa berkas secara acak
4. Pesan penggantinya
5. Baru jalankan uji panjang (\`smartctl -t long\`) kalau ingin tahu lebih banyak
6. Klaim garansi, setelah datanya dihapus dengan aman

Nilai 8 yang **tetap** selama setahun bisa ditoleransi. Yang menakutkan adalah tiga kali lipat dalam seminggu.`
    }
  ]
});

TOPICS.push({
  id: 'siskom-layar',
  judul: 'Layar, Kartu Grafis & Port',
  kategori: 'dasar-siskom',
  tag: ['resolusi', 'refresh rate', 'piksel', 'HDMI', 'DisplayPort', 'USB-C', 'bandwidth', 'VRAM', 'frame time', 'VSync'],
  ringkas: 'Setiap gambar di layar adalah jutaan angka yang dikirim puluhan kali per detik. Kalau jalurnya tidak cukup, layar mahal pun tampil biasa saja.',

  fungsi: `**Mencocokkan kartu grafis, kabel, dan layar, serta memahami kenapa gambar tersendat.**

Terpakai di:

- **Membeli monitor**: apakah laptopmu sanggup mengisinya
- **Memilih kabel dan dok USB-C** yang tidak membatasi layarnya
- **Mengatur game dan aplikasi 3D**: apa yang memakan memori grafis
- **Papan informasi digital**: banyak layar dari satu komputer`,

  feynman: {
    inti: `Bayangkan mewarnai mosaik berisi dua juta kotak kecil, lalu mengulanginya dari awal **60 kali setiap detik**. Itulah pekerjaan layar 1920 × 1080.

Satu pelukis hebat tidak akan sanggup. Ribuan anak yang masing-masing mewarnai beberapa kotak bisa. **Prosesor** adalah pelukis hebatnya: sedikit, tetapi pintar. **Kartu grafis** adalah anak-anaknya: ribuan, dan semuanya mengerjakan hal sederhana yang sama.

Hasilnya masih harus lewat **kabel**. Setiap kotak butuh tiga angka (merah, hijau, biru), jadi sekitar 3 miliar bit per detik. Naik ke 4K, kotaknya empat kali lipat. Naik ke 144 Hz, dikirim lebih dari dua kali lebih sering. Kabel lama tidak sanggup, dan layarnya diam-diam turun ke pengaturan yang lebih rendah.

Yang kamu rasakan sebagai "lancar" bukan rata-rata gambar per detik, melainkan **jarak antar-gambar** yang sama. Satu gambar yang terlambat terasa sebagai sentakan.`,
    istilah: [
      { awam: 'berapa kali layar digambar ulang', teknis: 'refresh rate (Hz)' },
      { awam: 'lama membuat satu gambar', teknis: 'frame time (milidetik)' },
      { awam: 'memori khusus kartu grafis', teknis: 'VRAM' },
      { awam: 'menunggu layar siap sebelum mengirim', teknis: 'VSync' },
      { awam: 'kapasitas kabel', teknis: 'bandwidth tautan' }
    ],
    uji: [
      'Kenapa 60 gambar per detik bisa tetap terasa tersendat?',
      'Kenapa dua colokan USB-C yang bentuknya sama bisa berbeda kemampuannya?',
      'Apa yang terjadi kalau VRAM penuh?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung kebutuhan kabel, memeriksa pengaturan layar yang sebenarnya aktif, dan membaca grafik frame time.',
    alat: ['Pengaturan layar', 'Buku manual laptop dan monitor', 'Alat pencatat frame time (opsional)', 'Python'],
    langkah: [
      { judul: 'Hitung kebutuhannya', isi: 'lebar × tinggi × Hz × bit warna × 1,1 (jeda antarbaris). Bandingkan dengan kapasitas kabelnya.' },
      { judul: 'Periksa yang aktif', isi: 'Windows: Settings, Display, Advanced display. Banyak layar 144 Hz ternyata berjalan di 60.' },
      { judul: 'Baca simbol port-nya', isi: 'USB-C bertanda D berarti mendukung layar. Tanda petir berarti Thunderbolt. Tanpa tanda, periksa manualnya.' },
      { judul: 'Lihat VRAM', isi: 'Task Manager, Performance, GPU, "Dedicated GPU memory". Kalau penuh, turunkan kualitas tekstur, bukan resolusi.' },
      { judul: 'Catat frame time', isi: 'Rekam satu menit. Lihat 1% terlama, bukan rata-ratanya.' }
    ],
    cek: [
      'Refresh rate yang aktif sama dengan yang dibeli',
      'Kabel dan kedua port sama-sama mendukung modenya',
      'VRAM terpakai di bawah sekitar 90%'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: satu gambar yang terlambat',

  konsep: `
**Kebutuhan bit**

\`lebar × tinggi × Hz × bit per piksel × jeda (sekitar 1,05–1,2)\`

| Layar | 24 bit | Cukup dengan |
|---|---|---|
| 1080p 60 Hz | 3,3 Gbps | HDMI 1.4 |
| 1440p 144 Hz | 14 Gbps | HDMI 2.0 (mepet), DP 1.2 |
| 4K 60 Hz | 13 Gbps | HDMI 2.0 |
| 4K 144 Hz | 31 Gbps | HDMI 2.1, atau DP 1.4 dengan kompresi |

**Kapasitas data (setelah dikurangi pengodean)**

| Tautan | Data |
|---|---|
| HDMI 1.4 | 8,2 Gbps |
| HDMI 2.0 | 14,4 Gbps |
| DisplayPort 1.4 | 25,9 Gbps |
| HDMI 2.1 | sekitar 42 Gbps |

**USB-C adalah bentuk colokan, bukan kemampuan**

Satu bentuk yang sama bisa berisi USB 2.0 (0,48 Gbps), USB 10 Gbps, DisplayPort, Thunderbolt 40 Gbps, dan pengisian 100 W, atau hanya salah satunya. Kabelnya juga berbeda-beda.

**VRAM**

- Bingkai gambar: 1080p × 4 byte = 8 MB. Kecil
- Tekstur: satu tekstur 4096 × 4096 terkompres sekitar 21 MB, dan satu adegan memakai ratusan
- Kalau penuh, data dipindahkan lewat PCIe, belasan kali lebih lambat. Hasilnya sentakan, bukan penurunan yang rata

**Frame time**

| Gambar per detik | Jatah satu gambar |
|---|---|
| 30 | 33,3 ms |
| 60 | 16,7 ms |
| 144 | 6,9 ms |

Dari 30 ke 60 menghemat 16,7 ms. Dari 60 ke 120 hanya 8,3 ms. Karena itu peningkatan pertama jauh lebih terasa.

**VSync dan VRR**

VSync menunggu layar, sehingga gambar tidak robek, tetapi gambar yang terlambat sedikit harus menunggu satu putaran penuh. Layar VRR (FreeSync, G-Sync) menyesuaikan diri: ia digambar saat gambarnya siap.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import math

def tampil(frame_ms, hz=60):
    giliran = 1000 / hz
    return math.ceil(frame_ms / giliran) * giliran     # menunggu giliran berikutnya

tampil(16.0)   # 16.7 : tepat waktu
tampil(17.0)   # 33.3 : terlambat 0,3 ms, menunggu satu putaran penuh`,
      penjelasan: `
Selisih **satu milidetik** menggandakan waktu tampilnya. Itu yang terjadi di layar 60 Hz dengan VSync kalau kartu grafisnya sanggup "hampir" 60.

Karena itu banyak pengaturan game yang membatasi di 30 terasa lebih lancar daripada yang naik-turun di antara 45 dan 60. Yang pertama selalu 33,3 ms. Yang kedua bergantian 16,7 dan 33,3 ms, dan mata menangkap iramanya yang pincang.

Fungsi \`ceil\` yang sama muncul di mana-mana: menunggu bus berikutnya, menunggu giliran penjadwal, dan menunggu putaran polling.
`
    }
  ],

  kode: {
    python: String.raw`# Kebutuhan kabel, VRAM, dan frame time yang tidak rata
import math
import random

print("1) Layar apa yang bisa dipasang ke kabel apa (24 bit, jeda 10%)")
KABEL = {"HDMI 1.4": 8.16, "HDMI 2.0": 14.4, "DP 1.4": 25.92, "HDMI 2.1": 42.0}
for nama, w, h, hz in (("1080p 60", 1920, 1080, 60), ("1080p 144", 1920, 1080, 144), ("1440p 144", 2560, 1440, 144), ("4K 60", 3840, 2160, 60), ("4K 144", 3840, 2160, 144)):
    g = w * h * hz * 24 * 1.1 / 1e9
    print(f"   {nama:<10} {g:5.1f} Gbps: {', '.join(k for k, v in KABEL.items() if v >= g)}")

print("\n2) Apa yang memakan VRAM 4 GB?")
bingkai = 1920 * 1080 * 4
isi = {"bingkai dan penyangga (12 lapis)": 12 * bingkai, "MSAA 4x (warna dan kedalaman)": 8 * bingkai,
       "bayangan 4 x 2048": 4 * 2048 ** 2 * 4, "geometri": 500e6}
for kualitas, sisi in (("sedang", 1024), ("tinggi", 2048), ("sangat tinggi", 4096)):
    tekstur = 260 * sisi * sisi * 1.0 * 4 / 3
    total = tekstur + sum(isi.values())
    print(f"   tekstur {kualitas:<14} {tekstur / 1e9:.2f} GB + lainnya {sum(isi.values()) / 1e9:.2f} GB = {total / 1e9:.2f} GB {'PENUH' if total > 4e9 else ''}")

print("\n3) Rata-rata sama, rasanya berbeda (600 gambar)")
random.seed(3)
rata = [16.0 + random.uniform(-0.5, 0.5) for _ in range(600)]
sentak = [14.0 + random.uniform(-0.5, 0.5) if i % 20 else 54.0 for i in range(600)]
for nama, f in (("rata", rata), ("tersentak", sentak)):
    u = sorted(f)
    print(f"   {nama:<10} rata-rata {1000 / (sum(f) / len(f)):.0f} fps, 1% terlama {u[int(len(u) * 0.99)]:.0f} ms, melewati jatah 60 Hz: {sum(x > 16.7 for x in f)} gambar")

print("\n4) VSync di layar 60 Hz")
for ms in (15, 16.5, 17, 25, 34):
    t = math.ceil(ms / (1000 / 60)) * 1000 / 60
    print(f"   gambar jadi dalam {ms:>4} ms -> tampil setiap {t:.1f} ms ({1000 / t:.0f} fps)")`
  },

  output: `1) Layar apa yang bisa dipasang ke kabel apa (24 bit, jeda 10%)
   1080p 60     3.3 Gbps: HDMI 1.4, HDMI 2.0, DP 1.4, HDMI 2.1
   1080p 144    7.9 Gbps: HDMI 1.4, HDMI 2.0, DP 1.4, HDMI 2.1
   1440p 144   14.0 Gbps: HDMI 2.0, DP 1.4, HDMI 2.1
   4K 60       13.1 Gbps: HDMI 2.0, DP 1.4, HDMI 2.1
   4K 144      31.5 Gbps: HDMI 2.1

2) Apa yang memakan VRAM 4 GB?
   tekstur sedang         0.36 GB + lainnya 0.73 GB = 1.10 GB 
   tekstur tinggi         1.45 GB + lainnya 0.73 GB = 2.19 GB 
   tekstur sangat tinggi  5.82 GB + lainnya 0.73 GB = 6.55 GB PENUH

3) Rata-rata sama, rasanya berbeda (600 gambar)
   rata       rata-rata 62 fps, 1% terlama 16 ms, melewati jatah 60 Hz: 0 gambar
   tersentak  rata-rata 63 fps, 1% terlama 54 ms, melewati jatah 60 Hz: 30 gambar

4) VSync di layar 60 Hz
   gambar jadi dalam   15 ms -> tampil setiap 16.7 ms (60 fps)
   gambar jadi dalam 16.5 ms -> tampil setiap 16.7 ms (60 fps)
   gambar jadi dalam   17 ms -> tampil setiap 33.3 ms (30 fps)
   gambar jadi dalam   25 ms -> tampil setiap 33.3 ms (30 fps)
   gambar jadi dalam   34 ms -> tampil setiap 50.0 ms (20 fps)`,

  proyek: [
    {
      nama: 'Video promosi taman kota (proyek kelompok Teknologi Multimedia)',
      isi: `Video kelompokku berukuran 1920 × 1080 dengan 25 gambar per detik. Layar laptopku 60 Hz. Bagaimana 25 gambar dibagi ke 60 giliran?

60 / 25 = 2,4. Tidak bulat. Jadi sebagian gambar ditampilkan 2 kali dan sebagian 3 kali, bergantian: 2, 2, 3, 2, 3. Gerakan kamera yang mulus menjadi sedikit tersendat, walaupun videonya sendiri sempurna.

Kalau direkam 30 gambar per detik, setiap gambar tampil tepat 2 kali. Sebelum merekam, sebaiknya tanyakan dulu **di mana** videonya akan ditonton. Hampir semua ponsel dan laptop memakai 60 Hz, jadi 30 atau 60 lebih aman daripada 25, yang berasal dari siaran televisi 50 Hz.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Membeli monitor 4K 144 Hz untuk laptop dengan HDMI 1.4.', kenapa: 'Kabelnya hanya sanggup 4K 30 Hz, dan kursornya terasa tersendat.', benar: 'Periksa port laptopnya dulu.' },
    { salah: 'Lupa mengubah refresh rate setelah memasang monitor baru.', kenapa: 'Windows sering memilih 60 Hz sebagai bawaan.', benar: 'Atur manual di Advanced display.' },
    { salah: 'Menilai kelancaran dari rata-rata fps.', kenapa: 'Tiga puluh sentakan per menit hilang dalam rata-rata.', benar: 'Lihat 1% terlama.' },
    { salah: 'Mengira semua kabel USB-C bisa menampilkan gambar.', kenapa: 'Kabel pengisi daya bawaan ponsel sering hanya USB 2.0.', benar: 'Cari kabel yang menyebut 10 Gbps, 40 Gbps, atau DisplayPort.' }
  ],

  analogi: `Bayangkan **pabrik komik yang mengirim halaman lewat kereta**.

**Kartu grafis** adalah ruangan berisi seribu juru warna. **VRAM** adalah meja mereka: cat dan contoh gambar harus ada di meja, karena gudang jauh. **Kabel** adalah keretanya, dan **layar** adalah pembaca yang membalik halaman setiap 16,7 milidetik.

Kalau halamannya terlambat sedetik saja dari jadwal kereta, ia menunggu kereta **berikutnya**. Pembacanya melihat halaman lama dua kali. Itulah sentakan.`,

  latihan: [
    'Hitung kebutuhan data untuk 2560 × 1440, 165 Hz, 30 bit, jeda 5%. Kabel apa yang cukup?',
    'Dok USB-C memberi 2 jalur DisplayPort 1.4 (12,96 Gbps). Bisakah menggerakkan dua layar 1080p 60 Hz? Satu 4K 60 Hz?',
    'Dari 40 fps ke 60 fps dan dari 120 ke 180 fps sama-sama naik 50%. Mana yang lebih terasa? Buktikan dalam milidetik.',
    'Buat program yang membaca daftar frame time dan melaporkan rata-rata, 1% terlama, dan jumlah sentakan.',
    'Rancang papan informasi dengan empat layar 1080p dari satu komputer mini. Apa saja yang kamu hitung?'
  ],
  kunci: [
    {
      petunjuk: 'Kalikan semuanya, lalu cari tautan yang lebih besar.',
      jawab: `2560 × 1440 × 165 × 30 × 1,05 = **19,2 Gbps**

- HDMI 2.0 (14,4): tidak cukup. Harus turun ke 24 bit dan 120 Hz
- DisplayPort 1.4 (25,9): **cukup**
- HDMI 2.1: cukup`
    },
    {
      petunjuk: 'Hitung satu layar, lalu bandingkan jumlahnya.',
      jawab: `1080p 60 Hz: sekitar 3,3 Gbps. Dua layar 6,6 Gbps: **bisa**.

4K 60 Hz: 13,1 Gbps dengan jeda 10%. Sedikit di atas 12,96. Dengan jeda pendek (CVT-R2, sekitar 5%) menjadi 12,5 dan **bisa, mepet**. Dok seperti ini sering menulis "4K 60 Hz" dengan catatan kecil bahwa laptopnya harus mendukung DP 1.4. Dengan DP 1.2 hanya 4K 30 Hz.`
    },
    {
      petunjuk: 'Ubah fps menjadi milidetik per gambar.',
      jawab: `- 40 → 60: 25 ms → 16,7 ms, hemat **8,3 ms**
- 120 → 180: 8,3 ms → 5,6 ms, hemat **2,8 ms**

Yang pertama tiga kali lebih terasa, walaupun persentasenya sama. Fps adalah kebalikan dari waktu, jadi kenaikan yang sama besar makin tidak berarti di angka tinggi. Itu alasan para pembuat game bekerja dengan milidetik, bukan fps.`
    },
    {
      petunjuk: 'Sentakan: gambar yang jauh lebih lama daripada tetangganya.',
      bahasa: 'python',
      kode: `import random
random.seed(8)
f = [random.gauss(16, 0.8) for _ in range(1200)]
for i in (200, 201, 640, 1100):
    f[i] = random.uniform(45, 90)

def laporan(f):
    u = sorted(f)
    n = max(1, len(f) // 100)
    satu = sum(u[-n:]) / n
    sentak = [i for i in range(3, len(f)) if f[i] > 2 * sorted(f[i - 3:i])[1]]
    return 1000 * len(f) / sum(f), satu, sentak

r, s, k = laporan(f)
print(f"rata-rata {r:.0f} fps")
print(f"1% terlama rata-rata {s:.0f} ms = {1000 / s:.0f} fps")
print(f"{len(k)} sentakan, pada gambar ke {k}")`,
      keluaran: `rata-rata 62 fps
1% terlama rata-rata 33 ms = 30 fps
4 sentakan, pada gambar ke [200, 201, 640, 1100]`,
      catatan: `Rata-ratanya tampak sehat. Yang mengganggu pemain hanya empat gambar dari 1.200, dan hanya angka kedua dan ketiga yang memperlihatkannya.

Pembandingnya memakai **median** tiga gambar sebelumnya, bukan rata-rata, supaya satu sentakan tidak menyembunyikan sentakan berikutnya.`
    },
    {
      petunjuk: 'Mulai dari yang paling mungkin membatasi.',
      jawab: `1. **Keluaran layar**: berapa layar yang didukung kartu grafisnya bersamaan. Banyak yang hanya 3 atau 4
2. **Port**: 4 × 3,3 = 13,2 Gbps. Satu DP 1.4 dengan hub MST cukup
3. **VRAM dan pemutaran video**: 4 aliran 1080p memakai penguraian perangkat keras. Periksa jumlah aliran yang didukung
4. **Panjang kabel**: HDMI pasif andal sampai sekitar 5 m untuk 1080p. Lebih jauh, pakai kabel aktif, HDMI lewat kabel jaringan, atau satu komputer kecil di setiap layar
5. **Daya dan panas**: menyala 24 jam di dalam kotak tertutup
6. **Kalau mati**: menyala dan membuka tampilannya sendiri tanpa papan ketik

Untuk empat layar yang tersebar di gedung, empat komputer kecil murah biasanya lebih andal daripada satu komputer dengan kabel panjang. Kalau satu rusak, tiga lainnya tetap menyala.`
    }
  ]
});

TOPICS.push({
  id: 'siskom-mini',
  judul: 'Komputer Mini: Assembler & Emulator Buatan Sendiri',
  kategori: 'dasar-siskom',
  tag: ['set instruksi', 'assembler', 'emulator', 'bahasa mesin', 'register', 'opcode', 'tumpukan', 'disassembler'],
  ringkas: 'Cara terbaik memahami komputer adalah membuatnya. Dalam seratus baris Python, kamu punya prosesor, bahasa assembly, dan program yang berjalan di atasnya.',

  fungsi: `**Melihat dengan mata sendiri bagaimana teks program menjadi angka, lalu angka menjadi tindakan.**

Terpakai di:

- **Emulator konsol lama** dan mesin virtual Java, Python, dan .NET
- **Menguji program alat tertanam** sebelum perangkat kerasnya jadi
- **Keamanan**: membaca program tanpa kode sumbernya
- **Mata kuliah berikutnya**: mikrokontroler, sistem operasi, dan kompilator`,

  feynman: {
    inti: `Prosesor hanya mengerti angka. Misalnya angka \`1\` berarti "isi", dan \`2\` berarti "tambah". Setiap pabrik bebas menentukan daftar angkanya, dan daftar itu disebut **set instruksi**.

Menulis program dengan angka sangat melelahkan. Jadi dibuatlah **assembly**: singkatan yang bisa dibaca, seperti \`ISI\` dan \`TAMBAH\`. Program kecil bernama **assembler** menerjemahkannya menjadi angka, satu baris menjadi satu perintah.

Prosesornya sendiri melakukan hal yang sangat membosankan: ambil angka, lihat artinya, kerjakan, maju ke angka berikutnya. Berulang-ulang, miliaran kali per detik.

Karena sesederhana itu, kamu bisa **menirunya** dengan program. Itulah emulator.`,
    istilah: [
      { awam: 'daftar perintah yang dimengerti', teknis: 'set instruksi (ISA)' },
      { awam: 'angka untuk satu perintah', teknis: 'opcode' },
      { awam: 'nama untuk sebuah alamat', teknis: 'label' },
      { awam: 'program peniru prosesor', teknis: 'emulator / mesin virtual' },
      { awam: 'menerjemahkan balik angka ke assembly', teknis: 'disassembler' }
    ],
    uji: [
      'Kenapa program untuk ponsel ARM tidak bisa langsung berjalan di laptop x86?',
      'Kenapa assembler butuh dua kali membaca program?',
      'Apa yang membuat komputer bisa "memilih", kalau ia hanya maju terus?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menambahkan perintah baru ke komputer mini, menulis program assembly untuknya, dan menelusuri jalannya langkah demi langkah.',
    alat: ['Python', 'Kertas untuk menelusuri register', 'Compiler Explorer untuk membandingkan dengan assembly sungguhan'],
    langkah: [
      { judul: 'Jalankan contohnya', isi: 'Baca program faktorial di bawah. Telusuri isi register di kertas untuk tiga putaran pertama.' },
      { judul: 'Ubah programnya', isi: 'Hitung jumlah 1 sampai n, lalu perkalian tanpa perintah KALI.' },
      { judul: 'Tambahkan perintah', isi: `Beri opcode baru \`BAGI\`. Ada dua tempat yang harus diubah: tabel perintah dan bagian yang mengerjakannya.` },
      { judul: 'Buat kesalahan', isi: 'Lupakan perintah HENTI. Amati prosesor membaca data sebagai perintah.' },
      { judul: 'Bandingkan', isi: 'Tulis fungsi yang sama dalam C, lihat hasilnya di Compiler Explorer. Cari padanan setiap perintahmu.' }
    ],
    cek: [
      'Program berhenti dengan perintah HENTI, bukan karena kesalahan',
      'Assembler menolak perintah yang tidak dikenal dan menyebutkan barisnya',
      'Hasilnya sama dengan hitungan tangan untuk tiga masukan berbeda'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: jantung sebuah prosesor',

  konsep: `
**Rancangan komputer mini**

- 8 register: R0 sampai R7
- Memori 256 kotak, program dan data di tempat yang sama
- PC: alamat perintah berikutnya
- Setiap perintah 3 kotak: opcode, operand a, operand b

| Perintah | Arti |
|---|---|
| ISI r, n | r = n |
| SALIN r, s | r = isi s |
| TAMBAH, KURANG, KALI r, s | r = r (op) s |
| MUAT r, s | r = memori[isi s] |
| SIMPAN r, s | memori[isi s] = r |
| LOMPAT x | PC = x |
| NOL r, x | kalau r = 0, PC = x |
| PANGGIL x, KEMBALI | masuk dan keluar fungsi lewat tumpukan |
| CETAK r, HENTI | |

**Assembler dua lintasan**

1. Lintasan pertama: hitung alamat setiap label
2. Lintasan kedua: terjemahkan, dan ganti nama label dengan alamatnya

Dua lintasan diperlukan karena sebuah lompatan boleh menuju label yang **belum** dibaca.

**Yang membuatnya komputer sungguhan**

Tiga kemampuan cukup untuk menghitung apa pun: membaca dan menulis memori, menghitung, dan **melompat dengan syarat**. Tanpa yang ketiga, program hanya bisa mengerjakan daftar yang tetap.

**Program dan data tidak berbeda**

Keduanya angka di memori yang sama. Prosesor menjalankan apa pun yang ditunjuk PC. Dari sini lahir hal yang hebat (program yang memuat program lain) dan hal yang berbahaya (data dari penyerang dijalankan sebagai perintah). Prosesor modern menandai bagian memori yang tidak boleh dijalankan.

**Emulator, interpreter, JIT**

Emulator sederhana 50 sampai 200 kali lebih lambat dari perangkat aslinya, karena setiap perintah tiruan butuh puluhan perintah asli. JIT menerjemahkan potongan yang sering dipakai menjadi bahasa mesin asli, sehingga selisihnya tinggal beberapa kali.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`while True:
    op, a, b = mem[pc], mem[pc + 1], mem[pc + 2]   # ambil
    pc += 3                                         # maju DULU
    if op == TAMBAH:   r[a] += r[b]                 # kerjakan
    elif op == NOL:    pc = b if r[a] == 0 else pc  # lompat bersyarat: hanya mengubah pc
    elif op == HENTI:  break`,
      penjelasan: `
Seluruh siklus **ambil, baca, kerjakan** ada di enam baris ini.

Perhatikan bahwa \`pc\` dimajukan **sebelum** perintahnya dikerjakan. Dengan begitu perintah lompat cukup menimpa \`pc\`, dan perintah PANGGIL bisa menyimpan \`pc\` sebagai alamat kembali tanpa menambah apa pun.

\`if\` di bahasa tingkat tinggi, \`while\`, dan \`for\` semuanya diterjemahkan menjadi baris NOL ini. Prosesor tidak punya konsep "perulangan". Yang ada hanya melompat mundur.
`
    }
  ],

  kode: {
    python: String.raw`# Komputer mini lengkap: assembler, emulator, disassembler, dan tiga program
NAMA = ["HENTI", "ISI", "SALIN", "TAMBAH", "KURANG", "KALI", "MUAT", "SIMPAN", "LOMPAT", "NOL", "PANGGIL", "KEMBALI", "CETAK"]
OP = {n: i for i, n in enumerate(NAMA)}

def rakit(teks):
    baris, label, pc = [], {}, 0
    for no, b in enumerate(teks.splitlines(), 1):          # lintasan 1: alamat label
        b = b.split(";")[0].strip()
        if b.endswith(":"):
            label[b[:-1]] = pc
        elif b:
            baris.append((no, b))
            pc += 3
    kode = []
    for no, b in baris:                                     # lintasan 2: terjemahkan
        nama, _, sisa = b.partition(" ")
        if nama not in OP:
            raise SyntaxError(f"baris {no}: perintah '{nama}' tidak dikenal")
        arg = [x.strip() for x in sisa.split(",") if x.strip()]
        angka = [int(x[1:]) if x[0] == "R" and x[1:].isdigit() else label[x] if x in label else int(x) for x in arg]
        kode += [OP[nama]] + (angka + [0, 0])[:2]
    return kode

def jalan(kode, masuk=(), batas=100000):
    mem = kode + [0] * (256 - len(kode))
    r, pc, tumpuk, keluar, langkah = [0] * 8, 0, [], [], 0
    r[:len(masuk)] = masuk
    while langkah < batas:
        n, a, b = NAMA[mem[pc]], mem[pc + 1], mem[pc + 2]
        pc += 3
        langkah += 1
        if n == "HENTI": break
        elif n == "ISI": r[a] = b
        elif n == "SALIN": r[a] = r[b]
        elif n == "TAMBAH": r[a] += r[b]
        elif n == "KURANG": r[a] -= r[b]
        elif n == "KALI": r[a] *= r[b]
        elif n == "MUAT": r[a] = mem[r[b]]
        elif n == "SIMPAN": mem[r[b]] = r[a]
        elif n == "LOMPAT": pc = a
        elif n == "NOL": pc = b if r[a] == 0 else pc
        elif n == "PANGGIL": tumpuk.append(pc); pc = a
        elif n == "KEMBALI": pc = tumpuk.pop()
        elif n == "CETAK": keluar.append(r[a])
    return keluar, langkah

FAKTORIAL = """
        ISI R1, 1          ; hasil
        ISI R2, 1
ulang:
        NOL R0, selesai
        KALI R1, R0
        KURANG R0, R2
        LOMPAT ulang
selesai:
        CETAK R1
        HENTI
"""
kode = rakit(FAKTORIAL)
print("1) Program faktorial menjadi", len(kode), "angka:")
print("  ", kode)
for n in (1, 5, 10):
    k, l = jalan(kode, [n])
    print(f"   {n}! = {k[0]} dalam {l} perintah")

print("\n2) Angka yang sama dibaca balik (disassembler)")
for i in range(0, 12, 3):
    print(f"   {i:>3}: {NAMA[kode[i]]} {kode[i + 1]}, {kode[i + 2]}")

DERET = """
        ISI R7, 200        ; alamat larik
        ISI R1, 0
        ISI R2, 1
        ISI R6, 1
        ISI R5, 8
isi:
        NOL R5, baca
        SIMPAN R1, R7
        SALIN R3, R1
        TAMBAH R3, R2      ; fibonacci berikutnya
        SALIN R1, R2
        SALIN R2, R3
        TAMBAH R7, R6
        KURANG R5, R6
        LOMPAT isi
baca:
        ISI R7, 200
        ISI R5, 8
        ISI R4, 0
jumlah:
        NOL R5, akhir
        PANGGIL ambil
        TAMBAH R7, R6
        KURANG R5, R6
        LOMPAT jumlah
akhir:
        CETAK R4
        HENTI
ambil:                     ; fungsi: tambahkan isi larik ke R4
        MUAT R3, R7
        CETAK R3
        TAMBAH R4, R3
        KEMBALI
"""
k, l = jalan(rakit(DERET))
print(f"\n3) Fibonacci ke memori lalu dijumlahkan lewat fungsi: {k[:-1]}, jumlah {k[-1]} ({l} perintah)")

print("\n4) Lupa HENTI: data dijalankan sebagai perintah")
try:
    print("  ", jalan(rakit("ISI R1, 7\nCETAK R1") + [99, 0, 0]))
except IndexError:
    print("   berhenti: angka 99 bukan perintah yang dikenal")
try:
    rakit("ISI R1, 3\nTAMBHA R1, R1")
except SyntaxError as e:
    print("  ", e)`
  },

  output: `1) Program faktorial menjadi 24 angka:
   [1, 1, 1, 1, 2, 1, 9, 0, 18, 5, 1, 0, 4, 0, 2, 8, 6, 0, 12, 1, 0, 0, 0, 0]
   1! = 1 dalam 9 perintah
   5! = 120 dalam 25 perintah
   10! = 3628800 dalam 45 perintah

2) Angka yang sama dibaca balik (disassembler)
     0: ISI 1, 1
     3: ISI 2, 1
     6: NOL 0, 18
     9: KALI 1, 0

3) Fibonacci ke memori lalu dijumlahkan lewat fungsi: [0, 1, 1, 2, 3, 5, 8, 13], jumlah 33 (156 perintah)

4) Lupa HENTI: data dijalankan sebagai perintah
   berhenti: angka 99 bukan perintah yang dikenal
   baris 2: perintah 'TAMBHA' tidak dikenal`,

  proyek: [
    {
      nama: 'Seberapa jauh dari prosesor 6502? (percobaan untuk catatan ini)',
      isi: `Aku ingin tahu seberapa jauh komputer mini ini dari komputer sungguhan. Prosesor 6502, yang dipakai di konsol permainan tahun 1980-an, hanya punya **56 perintah** dan tiga register.

Komputer mini di atas punya 13 perintah. Yang benar-benar kurang untuk menjalankan permainan bukan banyaknya perintah, melainkan tiga hal: perintah untuk membaca tombol dan menulis ke layar, interupsi supaya bisa bereaksi tepat waktu, dan operasi bit.

Jadi jarak antara "contoh di catatan kuliah" dan "mesin yang dijual jutaan buah" ternyata bisa ditulis dalam satu daftar pendek. Itu yang membuat komputer terasa tidak lagi seperti sihir.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memajukan PC setelah perintahnya dikerjakan.', kenapa: 'Perintah lompat ikut dimajukan dan mendarat di tempat yang salah.', benar: 'Majukan dulu, baru kerjakan.' },
    { salah: 'Menulis label yang sama dua kali.', kenapa: 'Yang kedua menimpa yang pertama tanpa peringatan.', benar: 'Periksa di lintasan pertama dan tolak.' },
    { salah: 'Mengira assembly sama untuk semua komputer.', kenapa: 'Setiap keluarga prosesor punya daftarnya sendiri.', benar: 'Sebutkan ISA-nya: x86-64, ARM64, atau RISC-V.' },
    { salah: 'Memanggil fungsi tanpa KEMBALI.', kenapa: 'Tumpukannya terus bertambah dan programnya berjalan melewati ujung fungsi.', benar: 'Setiap PANGGIL harus berpasangan dengan KEMBALI di semua jalur.' }
  ],

  analogi: `Bayangkan **permainan papan dengan dadu yang selalu satu**.

Pionmu maju satu kotak setiap giliran dan mengerjakan tulisan di kotak itu: "ambil 5 koin", "tambahkan ke tabungan". Kadang tertulis: "kalau koinmu habis, pindah ke kotak 12". Kadang: "kembali ke kotak 3".

Pionnya bodoh dan tidak tahu tujuan permainannya. Tetapi dengan kotak yang ditulis dengan cerdik, papan itu bisa menghitung apa saja. **PC** adalah pionnya, dan **program** adalah tulisan di kotaknya.`,

  latihan: [
    'Tulis program assembly untuk perkalian dua bilangan tanpa memakai KALI.',
    'Telusuri dengan tangan isi R0, R1, dan PC untuk faktorial 3, sampai berhenti.',
    `Kenapa \`a > b\` tidak bisa ditulis langsung dengan perintah yang ada? Perintah apa yang perlu ditambahkan?`,
    `Tambahkan perintah \`NEGATIF r, x\` (lompat kalau r < 0), lalu tulis program yang mencari nilai terbesar dari tiga bilangan.`,
    'Program 1.000 perintah di emulator Python berjalan 0,4 milidetik. Berapa kali lebih lambat dari prosesor 3 GHz? Bagaimana JIT memperbaikinya?'
  ],
  kunci: [
    {
      petunjuk: 'Perkalian adalah penjumlahan yang diulang.',
      bahasa: 'teks',
      kode: `ISI R2, 0          ; hasil
        ISI R3, 1
ulang:
        NOL R1, selesai    ; R1 kali lagi
        TAMBAH R2, R0
        KURANG R1, R3
        LOMPAT ulang
selesai:
        CETAK R2
        HENTI`,
      catatan: `Masukannya di R0 dan R1. Untuk 6 × 7 ada tujuh putaran.

Supaya cepat, taruh yang **lebih kecil** di R1. Prosesor sungguhan memakai cara geser dan tambah, sehingga cukup sebanyak jumlah bitnya.`
    },
    {
      petunjuk: `PC maju 3 setiap perintah. Label \`ulang\` ada di alamat 6, \`selesai\` di 18.`,
      jawab: `| Perintah | R0 | R1 | PC sesudahnya |
|---|---|---|---|
| ISI R1,1 dan ISI R2,1 | 3 | 1 | 6 |
| NOL (tidak nol) | 3 | 1 | 9 |
| KALI | 3 | 3 | 12 |
| KURANG | 2 | 3 | 15 |
| LOMPAT | 2 | 3 | 6 |
| putaran kedua | 1 | 6 | 6 |
| putaran ketiga | 0 | 6 | 6 |
| NOL (nol) | 0 | 6 | 18 |
| CETAK, HENTI | 0 | 6 | 24 |

Jumlah perintahnya 2 + 3 × 4 + 1 + 2 = 17.`
    },
    {
      petunjuk: 'Apa yang bisa diketahui dari hasil a − b?',
      jawab: `Yang ada hanya "lompat kalau nol". Dengan \`KURANG\`, kita bisa tahu apakah **sama**, tetapi tidak tahu mana yang lebih besar.

Yang dibutuhkan: lompat kalau hasilnya **negatif**. Dengan itu, a > b sama dengan b − a < 0.

Prosesor sungguhan menyimpan beberapa bendera setelah setiap hitungan: nol, negatif, simpanan, dan luapan. Semua perbandingan disusun dari keempatnya.`
    },
    {
      petunjuk: 'Tambahkan satu cabang di emulator, lalu bandingkan dua-dua.',
      bahasa: 'python',
      kode: `NAMA = ["HENTI", "SALIN", "KURANG", "NEGATIF", "LOMPAT", "CETAK"]
def jalan(prog, r):
    alamat, kode = {}, []
    for b in prog.split("\\n"):
        b = b.strip()
        if b.endswith(":"):
            alamat[b[:-1]] = len(kode)
        elif b:
            kode.append(b.replace(",", "").split())
    r, pc = dict(r), 0
    while True:
        n, *a = kode[pc]
        pc += 1
        if n == "HENTI": return
        if n == "SALIN": r[a[0]] = r[a[1]]
        if n == "KURANG": r[a[0]] -= r[a[1]]
        if n == "NEGATIF" and r[a[0]] < 0: pc = alamat[a[1]]
        if n == "LOMPAT": pc = alamat[a[0]]
        if n == "CETAK": print("terbesar:", r[a[0]])

TERBESAR = """
    SALIN R4, R1
    KURANG R4, R0
    NEGATIF R4, lanjut
    SALIN R0, R1
lanjut:
    SALIN R4, R2
    KURANG R4, R0
    NEGATIF R4, cetak
    SALIN R0, R2
cetak:
    CETAK R0
    HENTI
"""
for x in ((3, 9, 5), (7, 2, 1), (4, 6, 8), (5, 5, 5)):
    jalan(TERBESAR, {"R0": x[0], "R1": x[1], "R2": x[2]})`,
      keluaran: `terbesar: 9
terbesar: 7
terbesar: 8
terbesar: 5`,
      catatan: `R0 selalu menyimpan yang terbesar sejauh ini. Pola yang sama persis dengan mencari nilai terbesar di Python, hanya saja setiap \`if\` menjadi pasangan KURANG dan NEGATIF.`
    },
    {
      petunjuk: 'Hitung waktu satu perintah di keduanya.',
      jawab: `Emulator: 0,4 ms / 1.000 = **400 ns** per perintah

Prosesor 3 GHz yang menyelesaikan sekitar satu perintah per detak: 0,33 ns. Selisihnya sekitar **1.200 kali**.

Kelambatannya dari dua lapis: Python sendiri sudah sebuah mesin virtual, dan emulatornya berjalan di atasnya. Ditulis dalam C, selisihnya tinggal puluhan kali.

**JIT** menerjemahkan perulangan yang sering dilewati menjadi bahasa mesin asli, sekali saja, lalu menjalankan hasilnya langsung. Biaya "ambil dan baca" yang berulang hilang. Dengan itu JavaScript di browser bisa mendekati kecepatan C.`
    }
  ]
});

TOPICS.push({
  id: 'siskom-diagnosa',
  judul: 'Mencari Kerusakan Komputer dengan Urut',
  kategori: 'dasar-siskom',
  tag: ['troubleshooting', 'diagnosis', 'bagi dua', 'log', 'memtest', 'layar biru', 'BSOD', 'isolasi', 'preventif'],
  ringkas: 'Mengganti komponen satu per satu sambil berharap itu mahal. Dengan bertanya yang tepat, sepuluh tersangka tinggal satu dalam empat langkah.',

  fungsi: `**Menemukan penyebab kerusakan dengan langkah sesedikit mungkin dan tanpa memperparah.**

Terpakai di:

- **Memperbaiki komputer** sendiri, teman, atau kantor
- **Dukungan teknis**: bertanya yang benar lewat telepon
- **Mencari bug**: cara berpikirnya sama persis
- **Perawatan**: menemukan tanda sebelum rusak`,

  feynman: {
    inti: `Godaan terbesar saat ada yang rusak adalah **langsung mencoba**. Pasang ulang ini, ganti itu. Kadang berhasil, tetapi kamu tidak tahu kenapa, dan masalahnya kembali minggu depan.

Cara dokter lebih baik: **tanya dulu**. Kapan mulai? Apa yang berubah sebelum itu? Terjadi terus atau sesekali? Saat apa?

Setelah itu **bagi dua**. Cari satu percobaan yang, apa pun hasilnya, menyingkirkan separuh tersangka. Misalnya menyalakan komputer dari USB: kalau tetap rusak, bukan Windows-nya. Kalau sehat, bukan perangkat kerasnya. Satu percobaan, setengah dunia tersingkir.

Dan satu aturan emas: **ubah satu hal setiap kali**. Kalau kamu mengganti tiga hal lalu sembuh, kamu tidak belajar apa-apa.`,
    istilah: [
      { awam: 'percobaan yang menyingkirkan separuh', teknis: 'bagi dua (binary search)' },
      { awam: 'memisahkan bagian yang sehat', teknis: 'isolasi' },
      { awam: 'bisa diulang kapan saja', teknis: 'reproduksi' },
      { awam: 'catatan kejadian sistem', teknis: 'log peristiwa' },
      { awam: 'akar masalah, bukan gejalanya', teknis: 'root cause' }
    ],
    uji: [
      'Kenapa "apa yang berubah terakhir?" adalah pertanyaan paling berharga?',
      'Kenapa kerusakan yang kadang-kadang lebih sulit daripada yang selalu?',
      'Kenapa cadangan data harus dibuat sebelum mulai memperbaiki?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun daftar tersangka, memilih percobaan yang paling membagi, dan menulis catatan perbaikan yang berguna.',
    alat: ['USB berisi Linux live', 'MemTest86 atau Windows Memory Diagnostic', 'Event Viewer', 'Buku catatan'],
    langkah: [
      { judul: 'Amankan dulu', isi: 'Kalau disknya masih terbaca, salin data pentingnya sebelum mencoba apa pun.' },
      { judul: 'Tulis gejalanya persis', isi: '"Mati mendadak setelah 40 menit bermain, tidak ada layar biru, hanya saat dicolok." Bukan "sering error".' },
      { judul: 'Tanyakan perubahan', isi: 'Perangkat baru, pembaruan, dipindahkan, terjatuh, listrik padam.' },
      { judul: 'Pilih percobaan pembagi', isi: 'Utamakan yang murah, cepat, dan bisa dibatalkan.' },
      { judul: 'Catat setiap langkah', isi: 'Jam, yang diubah, hasilnya. Kembalikan perubahan yang tidak menolong.' }
    ],
    cek: [
      'Hanya satu hal yang diubah setiap percobaan',
      'Penyebabnya bisa dijelaskan, bukan hanya "sudah sembuh"',
      'Kerusakannya bisa dimunculkan lagi, atau sudah lama tidak muncul dengan pemakaian yang sama'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: percobaan mana yang paling berguna?',

  konsep: `
**Urutan yang masuk akal**

1. Kenali: gejala persis, kapan, seberapa sering
2. Perubahan terakhir
3. Daftar tersangka beserta kemungkinannya
4. Percobaan: pilih yang **informasinya paling banyak per biaya**
5. Perbaiki akarnya
6. Pastikan, lalu catat

**Percobaan pembagi yang ampuh**

| Percobaan | Kalau tetap rusak | Kalau sehat |
|---|---|---|
| Boot dari USB live | perangkat keras | Windows atau drivernya |
| Safe Mode | sistem inti atau perangkat keras | driver atau program tambahan |
| Cabut semua yang tidak wajib | komponen inti | salah satu yang dicabut |
| Akun pengguna baru | sistem | pengaturan akun lama |
| Kabel dan colokan lain | alatnya | kabelnya |

**Membaca gejala**

| Gejala | Tersangka pertama |
|---|---|
| Mati seketika saat beban berat | catu daya atau panas |
| Layar biru dengan kode berbeda-beda | RAM |
| Layar biru dengan kode yang selalu sama | satu driver |
| Makin lama makin lambat | panas, atau memori bocor |
| Lambat dan disk 100% | disk sekarat, atau RAM kurang |
| Hanya saat memakai baterai | baterai |

**Kerusakan yang kadang-kadang**

Catat sebanyak mungkin supaya polanya terlihat: suhu, jam, program yang berjalan. Paksa muncul: beban penuh, panaskan, goyangkan kabelnya. Kalau tidak bisa dimunculkan, kamu tidak bisa membuktikan sudah sembuh.

Berapa lama harus menunggu? Kalau biasanya muncul sekali per minggu, seminggu tanpa gejala belum membuktikan apa pun: kemungkinannya 37% hanya kebetulan. Tiga minggu baru meyakinkan (5%).

**Perawatan yang benar-benar berguna**: cadangan yang teruji, membersihkan debu setahun sekali, dan melihat SMART setiap beberapa bulan. "Pembersih registry" tidak termasuk.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import math

def ragu(p):                                  # entropi: seberapa bingung kita
    return -sum(x * math.log2(x) for x in p.values() if x > 0)

def perbarui(p, percobaan, hasil):            # aturan Bayes
    baru = {k: v * (percobaan[k] if hasil else 1 - percobaan[k]) for k, v in p.items()}
    s = sum(baru.values())
    return {k: v / s for k, v in baru.items()}, s`,
      penjelasan: `
\`ragu\` mengukur kebingungan dalam bit. Delapan tersangka yang sama mungkinnya = 3 bit, jadi butuh paling sedikit tiga percobaan ya/tidak.

Percobaan terbaik bukan yang "biasanya benar", melainkan yang **paling banyak mengurangi keraguan**, apa pun hasilnya. Percobaan yang hampir pasti hasilnya tidak mengajarkan apa pun.

\`perbarui\` adalah aturan Bayes dari mata kuliah Probabilitas. Dokter, mekanik, dan penyaring spam memakai rumus yang sama.
`
    }
  ],

  kode: {
    python: String.raw`# Diagnosis dengan percobaan terbaik, dan berapa lama harus menunggu
import math

AWAL = {"RAM": 0.20, "panas": 0.20, "catu daya": 0.15, "disk": 0.15, "driver": 0.20, "Windows": 0.10}
UJI = {   # peluang gejala TETAP muncul pada percobaan ini, menurut penyebabnya; dan biaya menit
    "boot USB live":        ({"RAM": .9, "panas": .9, "catu daya": .9, "disk": .05, "driver": .05, "Windows": .02}, 15),
    "MemTest semalam":      ({"RAM": .95, "panas": .1, "catu daya": .1, "disk": .01, "driver": .01, "Windows": .01}, 480),
    "bersihkan debu":       ({"RAM": 1, "panas": .2, "catu daya": 1, "disk": 1, "driver": 1, "Windows": 1}, 40),
    "pasang ulang Windows": ({"RAM": 1, "panas": 1, "catu daya": 1, "disk": .9, "driver": .4, "Windows": .02}, 180),
    "satu keping RAM":      ({"RAM": .5, "panas": 1, "catu daya": 1, "disk": 1, "driver": 1, "Windows": 1}, 10),
    "pakai adaptor lain":   ({"RAM": 1, "panas": 1, "catu daya": .1, "disk": 1, "driver": 1, "Windows": 1}, 5),
}
def ragu(p):
    return -sum(x * math.log2(x) for x in p.values() if x > 0)
def perbarui(p, uji, hasil):
    b = {k: v * (uji[k] if hasil else 1 - uji[k]) for k, v in p.items()}
    s = sum(b.values())
    return ({k: v / s for k, v in b.items()}, s) if s > 1e-12 else (p, 0)
def untung(p, uji):
    a, pa = perbarui(p, uji, True)
    b, pb = perbarui(p, uji, False)
    return ragu(p) - pa * ragu(a) - pb * ragu(b)

print(f"1) Laptop sering mati sendiri. Keraguan awal {ragu(AWAL):.2f} bit")
print("   percobaan              informasi   menit   informasi per jam")
for n, (u, m) in sorted(UJI.items(), key=lambda x: -untung(AWAL, x[1][0]) / x[1][1]):
    print(f"   {n:<22} {untung(AWAL, u):.2f} bit   {m:>4}      {untung(AWAL, u) / m * 60:.2f}")

print("\n2) Penyebab sebenarnya: panas. Mengikuti percobaan terbaik")
p, sisa, waktu, benar = dict(AWAL), dict(UJI), 0, "panas"
while max(p.values()) < 0.85 and sisa:
    n = max(sisa, key=lambda x: untung(p, sisa[x][0]) / sisa[x][1])
    u, m = sisa.pop(n)
    hasil = u[benar] >= 0.5
    p, _ = perbarui(p, u, hasil)
    waktu += m
    atas = sorted(p.items(), key=lambda x: -x[1])[:3]
    print(f"   {n:<20} {'tetap rusak' if hasil else 'sembuh':<12} -> " + ", ".join(f"{k} {v:.0%}" for k, v in atas))
print(f"   ketemu dalam {waktu} menit")

print("\n3) Biasanya muncul seminggu sekali. Tenang selama ini hanya kebetulan?")
for hari in (3, 7, 14, 21, 30):
    print(f"   {hari:>2} hari: {math.exp(-hari / 7):.0%}")`
  },

  output: `1) Laptop sering mati sendiri. Keraguan awal 2.55 bit
   percobaan              informasi   menit   informasi per jam
   pakai adaptor lain     0.50 bit      5      6.01
   boot USB live          0.63 bit     15      2.51
   satu keping RAM        0.27 bit     10      1.61
   bersihkan debu         0.49 bit     40      0.73
   pasang ulang Windows   0.50 bit    180      0.17
   MemTest semalam        0.52 bit    480      0.06

2) Penyebab sebenarnya: panas. Mengikuti percobaan terbaik
   pakai adaptor lain   tetap rusak  -> RAM 23%, panas 23%, driver 23%
   boot USB live        tetap rusak  -> RAM 46%, panas 46%, catu daya 3%
   satu keping RAM      tetap rusak  -> panas 59%, RAM 30%, catu daya 4%
   bersihkan debu       sembuh       -> panas 100%, RAM 0%, catu daya 0%
   ketemu dalam 70 menit

3) Biasanya muncul seminggu sekali. Tenang selama ini hanya kebetulan?
    3 hari: 65%
    7 hari: 37%
   14 hari: 14%
   21 hari: 5%
   30 hari: 1%`,

  proyek: [
    {
      nama: 'Laptopku yang mati mendadak (catatan sendiri, 2026)',
      isi: `Laptopku pernah mati mendadak empat kali dalam beberapa minggu. Tidak ada layar biru. Yang tertinggal hanya catatan sistem "listrik terputus tanpa dimatikan".

Godaannya adalah menyatukan semuanya menjadi satu masalah. Setelah setiap kejadian ditulis di tabel, terlihat bahwa keadaannya **berbeda**: satu terjadi saat memakai baterai, satu saat bermain game dengan adaptor tercolok, dan dua lainnya tanpa beban berat.

Itu berarti mungkin ada lebih dari satu penyebab. Yang saat baterai cocok dengan baterai tua. Yang lain **belum terbukti**, dan aku menuliskannya begitu. Menulis "belum tahu" ternyata lebih berguna daripada menebak, karena tebakan yang ditulis lama-lama terbaca seperti fakta.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memasang ulang Windows sebagai langkah pertama.', kenapa: 'Lama, menghapus jejak, dan tidak menolong kalau perangkat kerasnya yang rusak.', benar: 'Boot dari USB live dulu, 15 menit.' },
    { salah: 'Mengubah beberapa hal sekaligus.', kenapa: 'Kalau sembuh, tidak tahu mana yang menyembuhkan. Kalau makin rusak, tidak tahu mana yang merusak.', benar: 'Satu perubahan, satu catatan.' },
    { salah: 'Menjalankan perbaikan disk pada disk yang sekarat.', kenapa: 'Pembacaan berat bisa menjadi pembacaan terakhirnya.', benar: 'Salin datanya dulu.' },
    { salah: 'Menyatakan sembuh setelah satu hari.', kenapa: 'Kerusakan yang jarang muncul butuh waktu pengamatan yang lebih panjang.', benar: 'Tunggu tiga kali jarak kemunculannya.' }
  ],

  analogi: `Bayangkan permainan **tebak angka 1 sampai 100**.

Orang yang tidak sabar menebak "37? 82? 15?". Orang yang tenang bertanya "di atas 50?". Tujuh pertanyaan cukup untuk angka berapa pun.

Mengganti komponen satu per satu adalah cara pertama. Boot dari USB, melepas perangkat tambahan, dan Safe Mode adalah pertanyaan "di atas 50?".`,

  latihan: [
    'Teman menelepon: "Laptopku lemot sekali". Tulis enam pertanyaan yang kamu ajukan, berurutan, dan apa yang disingkirkan setiap jawabannya.',
    'Layar biru muncul dengan lima kode berbeda dalam seminggu. Apa tersangka utamanya, dan percobaan apa yang membuktikannya?',
    'Komputer hanya reset saat mencetak. Printer laser ada di stopkontak yang sama. Jelaskan dan perbaiki.',
    'Buat program yang membaca catatan kejadian dan menghitung kejadian apa yang paling sering muncul 5 menit sebelum mati.',
    'Tulis catatan perbaikan setengah halaman yang berguna untuk orang lain setahun dari sekarang. Apa saja isinya?'
  ],
  kunci: [
    {
      petunjuk: 'Mulai dari yang paling banyak menyingkirkan, bukan dari yang paling teknis.',
      jawab: `1. **Sejak kapan, dan apa yang terjadi sebelum itu?** (perubahan terakhir)
2. **Lambat saat menyala, saat membuka program, atau terus-menerus?** (disk, atau prosesor dan panas)
3. **Buka Task Manager: mana yang 100%?** (langsung membagi empat)
4. **Lambat sejak dinyalakan, atau setelah setengah jam?** (panas atau memori bocor)
5. **Semua program, atau hanya browser?** (sistem, atau satu program)
6. **Berapa ruang kosong di C:?** (di bawah 10% sudah bermasalah)

Pertanyaan ketiga biasanya sudah menyelesaikan separuh kasus. Mintalah fotonya, jangan ceritanya.`
    },
    {
      petunjuk: 'Kode yang acak berarti yang rusak adalah sesuatu yang dipakai **semua** program.',
      jawab: `**RAM.** Kalau satu driver yang salah, kodenya cenderung sama. RAM rusak mengubah bit secara acak, sehingga korbannya berganti-ganti.

Percobaannya: MemTest86 dari USB, minimal empat putaran, biasanya semalam. Satu kesalahan saja sudah cukup sebagai bukti.

Kalau ada kesalahan, uji keping satu per satu di slot yang sama. Kalau semua keping gagal di slot itu tetapi lulus di slot lain, papannya yang rusak. Matikan juga XMP dulu: RAM yang dipaksa melebihi kemampuannya memberi gejala yang sama.`
    },
    {
      petunjuk: 'Apa yang dilakukan printer laser saat mulai mencetak?',
      jawab: `Pemanasnya menyala dan menarik 600 sampai 1.000 watt mendadak. Tegangan di stopkontak bersama **turun sesaat**. Catu daya komputer yang sudah tua tidak sanggup menjembatani penurunan itu, lalu mengirim sinyal reset.

Perbaikannya, dari yang termurah:

1. Pindahkan printer ke stopkontak lain, sebaiknya jalur berbeda
2. Jangan memakai kabel sambungan bertingkat
3. Pasang UPS line-interactive untuk komputernya (printernya jangan)
4. Kalau masih terjadi, ganti catu dayanya

Perhatikan pola penalarannya: kuncinya kata "**hanya saat** mencetak".`
    },
    {
      petunjuk: 'Untuk setiap mati, kumpulkan jenis kejadian dalam jendela 5 menit sebelumnya, lalu bandingkan dengan keadaan biasa.',
      bahasa: 'python',
      kode: `from collections import Counter
import random
random.seed(6)
log, mati = [], [820, 2410, 3999, 5600, 7300]
for m in range(8000):
    if random.random() < 0.05: log.append((m, "jaringan putus sebentar"))
    if random.random() < 0.02: log.append((m, "layanan pembaruan"))
    if random.random() < 0.003: log.append((m, "suhu di atas 95"))
for t in mati:
    log += [(t - 2, "suhu di atas 95")] if t != 2410 else []

def sebelum(waktu, lebar=5):
    return Counter(j for t in waktu for j in {k for m, k in log if t - lebar <= m < t})
kasus = sebelum(mati)
biasa = sebelum(range(100, 8000, 37))
n = len(range(100, 8000, 37))
print("kejadian                   sebelum mati   biasanya   kali lipat")
for j, c in kasus.most_common():
    a, b = c / len(mati), biasa[j] / n
    print(f"{j:<26} {a:>6.0%}        {b:>6.0%}     {a / b:5.1f}")`,
      keluaran: `kejadian                   sebelum mati   biasanya   kali lipat
suhu di atas 95               80%            2%      42.8
jaringan putus sebentar       40%           21%       1.9`,
      catatan: `Kolom kedua saja menyesatkan. "Jaringan putus sebentar" bisa sering muncul sebelum mati hanya karena ia **selalu** sering muncul. Yang bermakna adalah kelipatannya dibanding hari biasa.

Ini tetap baru petunjuk, bukan bukti. Suhu tinggi dan mati mendadak bisa sama-sama disebabkan beban berat.`
    },
    {
      petunjuk: 'Bayangkan pembacanya kamu sendiri yang sudah lupa segalanya.',
      jawab: `- **Tanggal dan alat**: merek, nomor seri, lokasi
- **Gejala persis**, dengan kutipan pesan kesalahannya
- **Kapan muncul** dan cara memunculkannya
- **Yang sudah dicoba dan tidak menolong**. Ini bagian yang paling menghemat waktu orang berikutnya
- **Penyebab** dan **buktinya**. Kalau belum terbukti, tulis "dugaan"
- **Perbaikan**: komponen, versi, dan pengaturan persis
- **Cara memastikan**: apa yang diuji dan berapa lama
- **Kalau muncul lagi**: langkah berikutnya

Yang tidak berguna: "sudah diperbaiki, normal". Kalimat itu tidak bisa dipakai siapa pun.`
    }
  ]
});
