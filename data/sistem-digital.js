/* ============================================================
   sistem-digital.js — materi Sistem Digital
   (Teknik Komputer semester 1, praktikumnya digabung)

   Mata kuliah ini TIDAK ada di Informatika, jadi belum pernah
   kuambil. Pokok bahasannya mengikuti silabus Teknik Komputer
   Undip (2020), Universitas Brawijaya (2024), dan ITS (2023),
   dengan rujukan:

     - M. Morris Mano & Michael Ciletti, Digital Design
     - Ronald J. Tocci, Digital Systems: Principles and Applications
     - Lembar data keluarga 74HC dan 74LS

   Semua rangkaian disimulasikan dengan Python atau C, dan
   keluarannya hasil dijalankan. Potongan Verilog hanya contoh
   tulisan dan belum disintesis ke papan sungguhan.
   ============================================================ */

TOPICS.push({
  id: 'sisdig-kode',
  judul: 'Kode Biner: BCD, Gray, Paritas & Hamming',
  kategori: 'sisdig',
  tag: ['BCD', 'kode Gray', 'paritas', 'Hamming', 'deteksi kesalahan', 'koreksi kesalahan', 'encoder putar', 'ASCII'],
  ringkas: 'Deretan bit yang sama bisa berarti angka, posisi jarum, atau data yang bisa memperbaiki dirinya sendiri. Yang membedakan hanyalah kesepakatan cara membacanya.',

  fungsi: `**Memilih cara menulis angka supaya mudah ditampilkan, aman dibaca saat bergerak, dan tahan terhadap bit yang rusak.**

Terpakai di:

- **Jam digital dan timbangan**: tiap angka desimal disimpan sendiri (BCD) supaya mudah dikirim ke layar
- **Encoder putar** di kenop volume, mouse, dan sendi robot: memakai kode Gray
- **Komunikasi serial**: satu bit paritas untuk mengetahui data yang rusak
- **RAM server (ECC)** dan memori satelit: kode Hamming memperbaiki satu bit yang terbalik tanpa meminta kirim ulang`,

  feynman: {
    inti: `Kamu dan temanmu sepakat: satu ketukan berarti "ya", dua ketukan berarti "tidak". Ketukannya sendiri tidak punya arti. Yang memberi arti adalah **kesepakatan** kalian. Deretan 0 dan 1 juga begitu, dan kesepakatan membacanya disebut **kode**.

Setiap kode dibuat untuk satu keperluan:

- **BCD**: setiap angka ditulis sendiri-sendiri. 59 menjadi \`0101 1001\`: lima, lalu sembilan. Boros, tetapi mudah ditampilkan di jam digital
- **Kode Gray**: dari satu angka ke angka berikutnya hanya **satu bit** yang berubah. Cocok untuk kenop yang diputar, karena sensornya tidak pernah membaca angka ngawur di tengah perpindahan
- **Paritas**: satu bit tambahan supaya jumlah angka 1 selalu genap. Kalau yang tiba ganjil, pasti ada yang rusak
- **Hamming**: beberapa paritas yang saling tumpang tindih. Dari mana saja yang salah, ketahuan **bit nomor berapa** yang rusak, lalu tinggal dibalik lagi`,
    istilah: [
      { awam: 'satu angka desimal, empat bit', teknis: 'BCD (Binary-Coded Decimal)' },
      { awam: 'urutan yang berubah satu bit tiap langkah', teknis: 'kode Gray' },
      { awam: 'bit tambahan supaya jumlah 1-nya genap', teknis: 'bit paritas' },
      { awam: 'nomor posisi bit yang rusak', teknis: 'sindrom' },
      { awam: 'banyaknya bit yang berbeda antara dua kode', teknis: 'jarak Hamming' }
    ],
    uji: [
      'Kenapa 59 dalam BCD memakai 8 bit, padahal dalam biner biasa cukup 6 bit?',
      'Kenapa sensor putaran memakai kode Gray, bukan biner biasa?',
      'Kenapa satu bit paritas bisa tahu ada yang rusak, tetapi tidak tahu yang mana?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengubah angka ke BCD dan Gray, menghitung paritas, dan memperbaiki satu bit yang rusak dengan Hamming(7,4) di kertas.',
    alat: ['Kertas dan pensil', 'Python', 'Opsional: IC 7447 dan layar tujuh ruas'],
    langkah: [
      { judul: 'Tulis satu angka dalam tiga kode', isi: `Pilih angka 13. Biner biasa: \`1101\`. BCD: \`0001 0011\`. Gray: geser ke kanan satu, lalu XOR dengan aslinya, hasilnya \`1011\`.` },
      { judul: 'Hitung dari 0 sampai 7 dalam Gray', isi: 'Tulis berurutan dan lingkari bit yang berubah. Harus tepat satu lingkaran di setiap langkah.' },
      { judul: 'Buat kata Hamming', isi: 'Letakkan data di posisi 3, 5, 6, dan 7. Posisi 1, 2, dan 4 diisi paritas. Paritas 1 memeriksa posisi 1, 3, 5, 7; paritas 2 memeriksa 2, 3, 6, 7; paritas 4 memeriksa 4, 5, 6, 7.' },
      { judul: 'Rusak satu bit', isi: 'Balik satu bit mana saja, lalu minta temanmu mencari posisinya. Jumlahkan nomor paritas yang salah: itulah posisi bit yang rusak.' },
      { judul: 'Rusak dua bit', isi: 'Ulangi dengan dua bit terbalik. Perhatikan bahwa hasil perbaikannya justru salah. Itulah batas kode ini.' }
    ],
    cek: [
      'Setiap langkah kode Gray hanya mengubah satu bit, termasuk dari angka terakhir kembali ke nol',
      'Tidak ada angka BCD di atas 1001',
      'Satu bit rusak di posisi mana pun bisa ditemukan, termasuk kalau yang rusak bit paritasnya'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: satu XOR yang menemukan bit rusak',

  konsep: `
**BCD: mudah ditampilkan, sulit dihitung**

Empat bit punya 16 kemungkinan, tetapi BCD hanya memakai 0 sampai 9. Enam pola sisanya (\`1010\` sampai \`1111\`) tidak sah. Akibatnya penjumlahan butuh koreksi: kalau hasil satu angka lebih dari 9, tambahkan 6 supaya melompati pola yang tidak sah.

Contoh 8 + 5: \`1000 + 0101 = 1101\` (13, tidak sah). Tambah 6: \`1 0011\`, dibaca 1 dan 3.

**Kode Gray: aman saat berpindah**

Dari 7 ke 8 dalam biner biasa (\`0111\` ke \`1000\`), keempat bitnya berubah. Keempat sensor tidak pernah berubah tepat bersamaan, jadi untuk sesaat bisa terbaca angka apa saja. Dalam Gray, 7 ke 8 adalah \`0100\` ke \`1100\`: hanya satu bit, dan yang terbaca pasti salah satu dari keduanya.

- Biner ke Gray: \`g = n XOR (n >> 1)\`
- Gray ke biner: XOR semua bit dari kiri sampai posisi itu

**Jarak Hamming menentukan kemampuannya**

Jarak Hamming adalah banyaknya bit yang berbeda. Kalau semua kata yang sah berjarak minimal \`d\`:

| Jarak minimal | Bisa mendeteksi | Bisa memperbaiki | Contoh |
|---|---|---|---|
| 1 | tidak ada | tidak ada | biner biasa |
| 2 | 1 bit | tidak ada | satu bit paritas |
| 3 | 2 bit | 1 bit | Hamming(7,4) |
| 4 | 3 bit | 1 bit sekaligus mendeteksi 2 bit | Hamming ditambah paritas (SEC-DED), dipakai RAM ECC |

**Berapa bit paritas yang dibutuhkan?**

Dengan \`r\` bit paritas, sindromnya punya 2^r nilai: satu untuk "tidak ada yang rusak", sisanya untuk setiap posisi. Jadi harus dipenuhi \`2^r ≥ data + r + 1\`. Untuk 4 bit data butuh 3 paritas, untuk 64 bit data hanya butuh 7. Makin panjang datanya, makin murah ongkosnya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def periksa(kata):
    sindrom = 0
    for posisi, bit in enumerate(kata, 1):   # posisi dimulai dari 1
        if bit:
            sindrom ^= posisi
    return sindrom                            # 0 = utuh, selain itu = posisi yang rusak`,
      penjelasan: `
Ketiga paritas Hamming bisa diperiksa sekaligus dengan satu putaran: **XOR-kan nomor semua posisi yang berisi 1**.

Kata yang sah selalu menghasilkan 0, karena bit paritasnya dipilih supaya begitu. Kalau satu bit terbalik, nomor posisinya masuk (atau hilang) dari hitungan itu, sehingga yang tersisa tepat nomor posisi tersebut.

Itu juga alasan bit paritas ditaruh di posisi 1, 2, dan 4. Nomor itu masing-masing hanya punya satu angka 1 dalam biner, sehingga setiap paritas mengatur satu bit sindrom saja.
`
    }
  ],

  kode: {
    python: String.raw`# BCD, Gray, paritas, dan Hamming(7,4)
def bcd(n):
    return " ".join(format(int(d), "04b") for d in str(n))

def gray(n):
    return n ^ (n >> 1)

def beda(a, b):
    return bin(a ^ b).count("1")

def hamming(d1, d2, d3, d4):
    p1 = d1 ^ d2 ^ d4          # memeriksa posisi 1 3 5 7
    p2 = d1 ^ d3 ^ d4          # memeriksa posisi 2 3 6 7
    p4 = d2 ^ d3 ^ d4          # memeriksa posisi 4 5 6 7
    return [p1, p2, d1, p4, d2, d3, d4]

def periksa(kata):
    sindrom = 0
    for posisi, bit in enumerate(kata, 1):
        if bit:
            sindrom ^= posisi
    return sindrom

print("1) Tiga cara menulis angka")
for n in (9, 13, 59):
    print(f"   {n:>2}  biner {n:>6b}   BCD {bcd(n):>9}   Gray {gray(n):>6b}")

print("\n2) Berapa bit berubah di setiap langkah?")
print("   langkah   biner  Gray")
for n in range(8):
    b = (n + 1) % 8
    print(f"   {n} ke {b}      {beda(n, b)}      {beda(gray(n), gray(b))}")

print("\n3) Hamming(7,4) untuk data 1011")
kata = hamming(1, 0, 1, 1)
print("   dikirim  :", *kata, "  sindrom", periksa(kata))
for rusak in ([5], [2], [3, 6]):
    k = kata[:]
    for p in rusak:
        k[p - 1] ^= 1
    s = periksa(k)
    if s:
        k[s - 1] ^= 1
    print(f"   rusak di {rusak}: sindrom {s}, sesudah diperbaiki {'benar' if k == kata else 'SALAH'}")

print("\n4) Bit paritas yang dibutuhkan")
for data in (4, 8, 16, 32, 64, 128):
    r = 0
    while 2 ** r < data + r + 1:
        r += 1
    print(f"   {data:>3} bit data: {r} paritas, tambahan {r / data:.1%}")`
  },

  output: `1) Tiga cara menulis angka
    9  biner   1001   BCD      1001   Gray   1101
   13  biner   1101   BCD 0001 0011   Gray   1011
   59  biner 111011   BCD 0101 1001   Gray 100110

2) Berapa bit berubah di setiap langkah?
   langkah   biner  Gray
   0 ke 1      1      1
   1 ke 2      2      1
   2 ke 3      1      1
   3 ke 4      3      1
   4 ke 5      1      1
   5 ke 6      2      1
   6 ke 7      1      1
   7 ke 0      3      1

3) Hamming(7,4) untuk data 1011
   dikirim  : 0 1 1 0 0 1 1   sindrom 0
   rusak di [5]: sindrom 5, sesudah diperbaiki benar
   rusak di [2]: sindrom 2, sesudah diperbaiki benar
   rusak di [3, 6]: sindrom 5, sesudah diperbaiki SALAH

4) Bit paritas yang dibutuhkan
     4 bit data: 3 paritas, tambahan 75.0%
     8 bit data: 4 paritas, tambahan 50.0%
    16 bit data: 5 paritas, tambahan 31.2%
    32 bit data: 6 paritas, tambahan 18.8%
    64 bit data: 7 paritas, tambahan 10.9%
   128 bit data: 8 paritas, tambahan 6.2%`,

  proyek: [
    {
      nama: 'Suhu 36,6 yang tidak pernah tepat (Praktikum Alpro, pertemuan 1)',
      isi: `Di catatan bilangan aku memeriksa bagaimana Python menyimpan suhu 36,6. Yang tersimpan sebenarnya 36,60000000000000142, karena sepersepuluh tidak bisa ditulis tepat dalam biner.

BCD tidak punya masalah itu. 36,6 ditulis \`0011 0110 0110\` ditambah catatan "koma setelah angka kedua", dan nilainya **tepat**. Itulah alasan kalkulator, timbangan toko, dan tipe \`DECIMAL\` di basis data bekerja per angka desimal.

Harganya adalah ruang dan kecepatan. Tiga angka itu butuh 12 bit, padahal 366 dalam biner cukup 9 bit.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengira BCD sama dengan biner.', kenapa: 'Untuk 0 sampai 9 memang sama, sehingga bedanya baru terlihat mulai angka 10.', benar: 'Ubah setiap angka desimal sendiri-sendiri: 10 menjadi 0001 0000, bukan 1010.' },
    { salah: 'Menjumlahkan BCD seperti biner biasa.', kenapa: 'Hasil di atas 9 jatuh ke pola yang tidak sah.', benar: 'Tambahkan 6 setiap kali satu angka hasilnya lebih dari 9 atau menghasilkan simpanan.' },
    { salah: 'Menghitung nomor posisi Hamming dari 0.', kenapa: 'Sindrom 0 sudah dipakai untuk "tidak ada yang rusak", jadi posisi 0 tidak bisa ditunjuk.', benar: 'Mulai dari posisi 1, dan taruh paritas di posisi 1, 2, 4, 8.' },
    { salah: 'Percaya bahwa Hamming memperbaiki kerusakan apa pun.', kenapa: 'Dua bit yang rusak menghasilkan sindrom yang menunjuk bit ketiga, sehingga "perbaikannya" menambah kerusakan.', benar: 'Tambahkan satu paritas keseluruhan (SEC-DED) supaya dua kesalahan dikenali dan ditolak.' }
  ],

  analogi: `Bayangkan kamu mengirim **tujuh kotak telur** lewat kurir.

**Paritas** seperti menulis di surat jalan "jumlah telurnya genap". Kalau yang tiba ganjil, kamu tahu ada yang pecah, tetapi tidak tahu di kotak mana.

**Hamming** seperti menulis tiga catatan yang tumpang tindih: "kotak 1, 3, 5, 7 genap", "kotak 2, 3, 6, 7 genap", dan "kotak 4, 5, 6, 7 genap". Kalau catatan pertama dan ketiga salah sedangkan yang kedua benar, hanya kotak **5** yang ada di keduanya dan tidak ada di yang kedua.

**Kode Gray** seperti tangga dengan anak tangga yang rapat: kakimu hanya pindah satu langkah, jadi tidak pernah menginjak tempat kosong.`,

  latihan: [
    'Tulis 407 dalam BCD dan dalam biner. Berapa bit yang dipakai masing-masing?',
    'Jumlahkan 47 + 36 dalam BCD dengan aturan tambah 6. Tunjukkan setiap langkahnya.',
    'Buat fungsi yang mengubah kode Gray kembali ke biner, lalu buktikan benar untuk semua angka 0 sampai 255.',
    'Diterima kata Hamming(7,4) 1 0 1 0 1 0 1. Apakah rusak? Kalau rusak, betulkan dan sebutkan datanya.',
    'Tambahkan paritas keseluruhan ke Hamming(7,4) supaya dua bit yang rusak dikenali. Uji semua pasangan bit yang mungkin.'
  ],
  kunci: [
    {
      petunjuk: 'BCD: tiap angka empat bit. Biner: cari pangkat dua terbesar yang masih muat.',
      jawab: `**BCD**: \`0100 0000 0111\` → 12 bit

**Biner**: 256 + 128 + 16 + 4 + 2 + 1 = 407 → \`110010111\` → 9 bit

BCD memakai sepertiga lebih banyak. Yang sering salah adalah angka 0 di tengah: ia tetap harus ditulis \`0000\`, tidak boleh dilewati.`
    },
    {
      petunjuk: 'Mulai dari angka satuan. 7 + 6 lebih dari 9, jadi ada koreksi dan simpanan.',
      jawab: `| Langkah | Puluhan | Satuan |
|---|---|---|
| 47 | 0100 | 0111 |
| 36 | 0011 | 0110 |
| jumlah biner | 0111 | **1101** (13, tidak sah) |
| tambah 6 di satuan | 0111 | 1101 + 0110 = 1 **0011** |
| simpanan ke puluhan | 0111 + 1 = **1000** | 0011 |

Hasilnya \`1000 0011\` = **83**. Puluhannya 8, tidak lebih dari 9, jadi tidak perlu dikoreksi.`
    },
    {
      petunjuk: 'Bit paling kiri sama. Setiap bit berikutnya adalah XOR dari semua bit Gray di kirinya.',
      bahasa: 'python',
      kode: `def gray(n):
    return n ^ (n >> 1)

def dari_gray(g):
    n = 0
    while g:
        n ^= g
        g >>= 1
    return n

for g in (0b0100, 0b1100, 0b1011):
    print(format(g, "04b"), "->", dari_gray(g))
print("cocok semua:", all(dari_gray(gray(n)) == n for n in range(256)))`,
      keluaran: `0100 -> 7
1100 -> 8
1011 -> 13
cocok semua: True`,
      catatan: `\`1100\` menjadi 8 dan \`0100\` menjadi 7. Keduanya bertetangga, dan memang hanya berbeda satu bit.`
    },
    {
      petunjuk: 'XOR-kan nomor semua posisi yang berisi 1.',
      jawab: `Posisi yang berisi 1: 1, 3, 5, dan 7.

\`001 XOR 011 XOR 101 XOR 111 = 000\`

Sindromnya **0**, jadi kata itu **utuh**. Datanya ada di posisi 3, 5, 6, 7, yaitu **1 1 0 1**.

Kalau kamu mendapat sindrom selain 0, periksa lagi apakah nomor posisinya dimulai dari 1.`
    },
    {
      petunjuk: 'Kalau paritas keseluruhannya genap tetapi sindromnya bukan 0, berarti yang rusak dua bit.',
      bahasa: 'python',
      kode: `from itertools import combinations

def hamming8(d1, d2, d3, d4):
    k = [d1 ^ d2 ^ d4, d1 ^ d3 ^ d4, d1, d2 ^ d3 ^ d4, d2, d3, d4]
    return k + [sum(k) % 2]

def nilai(k):
    s = 0
    for p, b in enumerate(k[:7], 1):
        if b:
            s ^= p
    ganjil = sum(k) % 2
    if not s and not ganjil:
        return "utuh"
    return "satu bit, diperbaiki" if ganjil else "dua bit, ditolak"

asli = hamming8(1, 0, 1, 1)
hasil = {}
for banyak in (0, 1, 2):
    for rusak in combinations(range(8), banyak):
        k = asli[:]
        for i in rusak:
            k[i] ^= 1
        hasil.setdefault(banyak, []).append(nilai(k))
for b, h in hasil.items():
    print(f"{b} bit rusak: {len(h)} kasus ->", ", ".join(sorted(set(h))))`,
      keluaran: `0 bit rusak: 1 kasus -> utuh
1 bit rusak: 8 kasus -> satu bit, diperbaiki
2 bit rusak: 28 kasus -> dua bit, ditolak`,
      catatan: 'Semua 28 pasangan dikenali. Yang diperbaiki tetap hanya satu bit, tetapi kesalahan dua bit tidak lagi "dibetulkan" menjadi data yang salah. RAM ECC di server memakai cara yang sama untuk 64 bit data dengan 8 bit tambahan.'
    }
  ]
});

TOPICS.push({
  id: 'sisdig-gerbang',
  judul: 'Gerbang Logika, Aljabar Boolean & Keluarga IC',
  kategori: 'sisdig',
  tag: ['gerbang logika', 'NAND', 'De Morgan', 'aljabar Boolean', 'TTL', 'CMOS', 'noise margin', 'fan-out', 'tunda rambat'],
  ringkas: 'Semua komputer bisa dibangun dari satu jenis gerbang saja, NAND. Yang membuatnya sulit di papan sungguhan adalah tegangan, waktu tunda, dan beban.',

  fungsi: `**Mengubah syarat dalam kalimat menjadi rangkaian yang benar-benar menyala.**

Terpakai di:

- **Pengaman mesin**: motor hanya jalan kalau pintu tertutup DAN tombol darurat tidak ditekan
- **Penghubung antar-chip**: menggabungkan sinyal pilih, tulis, dan alamat
- **Isi prosesor**: miliaran gerbang yang susunannya diperiksa dengan aljabar yang sama
- **Memilih komponen**: apakah keluaran chip 3,3 V bisa langsung dibaca chip 5 V`,

  feynman: {
    inti: `Gerbang logika adalah **saklar yang menyalakan saklar lain**.

- **AND**: dua saklar berderet. Lampu menyala kalau keduanya ditutup.
- **OR**: dua saklar sejajar. Cukup salah satu.
- **NOT**: saklar yang bekerja terbalik.

**NAND** adalah AND yang dibalik, dan ia istimewa: dengan NAND saja, semua gerbang lain bisa dibuat. Pabrik chip menyukainya karena tersusun dari transistor paling sedikit.

**Aljabar Boolean** adalah cara menyederhanakan syarat tanpa mengubah artinya. "Tidak (hujan atau malam)" sama dengan "tidak hujan dan tidak malam". Itu aturan **De Morgan**, dan sering menghemat beberapa gerbang.

Di kertas, 0 dan 1 itu bersih. Di papan, 1 adalah **tegangan yang cukup tinggi**, dan perubahan butuh **waktu**. Rangkaian yang benar secara logika bisa gagal karena dua hal itu.`,
    istilah: [
      { awam: 'gerbang yang bisa membuat semua gerbang lain', teknis: 'gerbang universal (NAND, NOR)' },
      { awam: 'aturan membalik AND menjadi OR', teknis: 'hukum De Morgan' },
      { awam: 'kelonggaran tegangan sebelum salah baca', teknis: 'noise margin' },
      { awam: 'banyaknya masukan yang sanggup digerakkan satu keluaran', teknis: 'fan-out' },
      { awam: 'waktu dari masukan berubah sampai keluaran berubah', teknis: 'tunda rambat (propagation delay)' }
    ],
    uji: [
      'Kenapa NAND disebut gerbang universal?',
      'Apa arti "tidak (A dan B)" kalau ditulis tanpa kata tidak di depan kurungnya?',
      'Kenapa keluaran chip TTL 5 V belum tentu terbaca benar oleh chip CMOS 5 V?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis syarat sebagai ekspresi Boolean, menyederhanakannya, membuatnya dari NAND saja, dan memeriksa apakah dua chip bisa disambung langsung.',
    alat: ['Python', 'Opsional: papan breadboard, IC 74HC00 (empat NAND), LED, resistor 330 ohm, baterai 5 V'],
    langkah: [
      { judul: 'Tulis syaratnya', isi: `"Motor jalan kalau pintu tertutup dan (tombol jalan ditekan atau mode otomatis)". Tulis \`M = P · (T + O)\`.` },
      { judul: 'Buat tabel kebenaran', isi: 'Tiga masukan berarti delapan baris. Isi kolom M untuk setiap baris, lalu tandai yang bernilai 1.' },
      { judul: 'Ubah menjadi NAND saja', isi: `Pakai De Morgan: \`P·(T+O) = ((P·T)' · (P·O)')'\`. Hasilnya tiga NAND, tepat muat di satu IC 74HC00.` },
      { judul: 'Pasang dan beri resistor LED', isi: 'Hubungkan kaki 14 ke 5 V dan kaki 7 ke GND. LED selalu memakai resistor, dan masukan yang tidak dipakai disambungkan ke GND atau 5 V, jangan dibiarkan mengambang.' },
      { judul: 'Cocokkan tegangannya', isi: 'Buka lembar data dua chip yang akan disambung. Bandingkan VOH pengirim dengan VIH penerima, dan VOL pengirim dengan VIL penerima.' }
    ],
    cek: [
      'Tabel kebenaran rangkaian NAND sama persis dengan ekspresi aslinya',
      'Tidak ada masukan CMOS yang dibiarkan tidak tersambung',
      'Noise margin di kedua keadaan bernilai positif'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: semua gerbang dari satu fungsi',

  konsep: `
**Gerbang dan hukum yang sering dipakai**

| Hukum | Bentuk AND | Bentuk OR |
|---|---|---|
| Identitas | A · 1 = A | A + 0 = A |
| Pelenyap | A · 0 = 0 | A + 1 = 1 |
| Komplemen | A · A' = 0 | A + A' = 1 |
| Penyerapan | A · (A + B) = A | A + A·B = A |
| Distributif | A · (B + C) = A·B + A·C | A + B·C = (A + B)(A + C) |
| De Morgan | (A · B)' = A' + B' | (A + B)' = A' · B' |

**NAND membangun semuanya**

- NOT: \`A NAND A\`
- AND: NAND, lalu NOT (2 NAND)
- OR: \`A' NAND B'\` (3 NAND)
- XOR: 4 NAND

**Keluarga IC: angka 0 dan 1 itu tegangan**

| Ukuran, catu 5 V | 74LS (TTL) | 74HC (CMOS) | 74HCT |
|---|---|---|---|
| VOH, keluaran 1 paling rendah | 2,7 V | 4,9 V | 4,9 V |
| VIH, batas masukan dianggap 1 | 2,0 V | 3,5 V | 2,0 V |
| VIL, batas masukan dianggap 0 | 0,8 V | 1,5 V | 0,8 V |
| VOL, keluaran 0 paling tinggi | 0,5 V | 0,1 V | 0,1 V |

Angkanya tipikal untuk beban ringan; pastikan lagi di lembar data komponenmu.

- **Noise margin tinggi** = VOH pengirim − VIH penerima
- **Noise margin rendah** = VIL penerima − VOL pengirim

Dari tabel: 74LS ke 74HC menghasilkan 2,7 − 3,5 = **−0,8 V**. Negatif berarti tidak dijamin terbaca. Itulah alasan 74HCT dibuat: isinya CMOS, tetapi batas masukannya mengikuti TTL.

**Tunda rambat dan jalur terpanjang**

Setiap gerbang butuh beberapa nanodetik. Yang menentukan kecepatan rangkaian adalah **jalur terpanjang** dari masukan ke keluaran, disebut critical path. Menyederhanakan ekspresi berguna bukan hanya untuk menghemat gerbang, tetapi juga untuk memperpendek jalur itu.

**Hazard**

Kalau satu sinyal sampai lewat dua jalur yang tundanya berbeda, keluarannya bisa berkedip sesaat (glitch) walaupun nilai akhirnya benar. Untuk rangkaian yang memicu flip-flop, kedipan itu bisa terhitung sebagai denyut sungguhan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def nand(a, b):
    return 1 - (a & b)

def bukan(a):    return nand(a, a)
def dan(a, b):   return bukan(nand(a, b))
def atau(a, b):  return nand(bukan(a), bukan(b))
def xor(a, b):
    n = nand(a, b)                    # dipakai dua kali, jadi cukup dibuat sekali
    return nand(nand(a, n), nand(b, n))`,
      penjelasan: `
Hanya \`nand\` yang memakai operator bawaan. Sisanya disusun darinya, sama seperti menyambung kabel di papan.

Perhatikan \`xor\`: hasil \`n\` dipakai dua kali. Di papan, itu berarti satu keluaran digambar bercabang ke dua masukan. Karena cabang itu gratis, XOR cukup 4 NAND, bukan 5.

Cara memeriksa dua rangkaian sama atau tidak juga sederhana: coba semua masukan yang mungkin. Untuk 3 masukan hanya 8 kasus.
`
    }
  ],

  kode: {
    python: String.raw`# Gerbang dari NAND, penyederhanaan, dan kecocokan keluarga IC
from itertools import product

hitung = 0
def nand(a, b):
    global hitung
    hitung += 1
    return 1 - (a & b)

def bukan(a):   return nand(a, a)
def dan(a, b):  return bukan(nand(a, b))
def atau(a, b): return nand(bukan(a), bukan(b))
def xor(a, b):
    n = nand(a, b)
    return nand(nand(a, n), nand(b, n))

print("1) Semua gerbang dari NAND")
for nama, f, asli in (("AND", dan, lambda a, b: a & b),
                      ("OR", atau, lambda a, b: a | b),
                      ("XOR", xor, lambda a, b: a ^ b)):
    hitung = 0
    hasil = [f(a, b) for a, b in product((0, 1), repeat=2)]
    benar = hasil == [asli(a, b) for a, b in product((0, 1), repeat=2)]
    print(f"   {nama:<4}{hasil}  {hitung // 4} NAND  {'cocok' if benar else 'BEDA'}")

print("\n2) Motor = pintu DAN (tombol ATAU otomatis)")
def langsung(p, t, o): return dan(p, atau(t, o))
def ringkas(p, t, o):  return nand(nand(p, t), nand(p, o))
for nama, f in (("ditulis apa adanya", langsung), ("sesudah De Morgan", ringkas)):
    hitung = 0
    tabel = "".join(str(f(*x)) for x in product((0, 1), repeat=3))
    print(f"   {nama:<20}{tabel}  {hitung // 8} NAND")

print("\n3) Bisakah disambung langsung? (catu 5 V)")
#            VOH  VIH  VIL  VOL
KELUARGA = {"74LS": (2.7, 2.0, 0.8, 0.5),
            "74HC": (4.9, 3.5, 1.5, 0.1),
            "74HCT": (4.9, 2.0, 0.8, 0.1)}
for kirim in ("74LS", "74HC"):
    for terima in KELUARGA:
        tinggi = KELUARGA[kirim][0] - KELUARGA[terima][1]
        rendah = KELUARGA[terima][2] - KELUARGA[kirim][3]
        ok = tinggi > 0 and rendah > 0
        print(f"   {kirim} ke {terima:<6} tinggi {tinggi:+.1f} V  rendah {rendah:+.1f} V  {'aman' if ok else 'JANGAN'}")

print("\n4) Jalur terpanjang, 9 ns per gerbang")
for nama, tingkat in (("apa adanya", 4), ("sesudah De Morgan", 2)):
    t = tingkat * 9
    print(f"   {nama:<20}{tingkat} tingkat  {t} ns  paling cepat {1000 / t:.0f} MHz")`
  },

  output: `1) Semua gerbang dari NAND
   AND [0, 0, 0, 1]  2 NAND  cocok
   OR  [0, 1, 1, 1]  3 NAND  cocok
   XOR [0, 1, 1, 0]  4 NAND  cocok

2) Motor = pintu DAN (tombol ATAU otomatis)
   ditulis apa adanya  00000111  5 NAND
   sesudah De Morgan   00000111  3 NAND

3) Bisakah disambung langsung? (catu 5 V)
   74LS ke 74LS   tinggi +0.7 V  rendah +0.3 V  aman
   74LS ke 74HC   tinggi -0.8 V  rendah +1.0 V  JANGAN
   74LS ke 74HCT  tinggi +0.7 V  rendah +0.3 V  aman
   74HC ke 74LS   tinggi +2.9 V  rendah +0.7 V  aman
   74HC ke 74HC   tinggi +1.4 V  rendah +1.4 V  aman
   74HC ke 74HCT  tinggi +2.9 V  rendah +0.7 V  aman

4) Jalur terpanjang, 9 ns per gerbang
   apa adanya          4 tingkat  36 ns  paling cepat 28 MHz
   sesudah De Morgan   2 tingkat  18 ns  paling cepat 56 MHz`,

  proyek: [
    {
      nama: 'Dua syarat untuk satu huruf B (Praktikum Alpro, pertemuan 2)',
      isi: `Program nilai C++-ku memakai \`(nilai > 69) && (nilai < 83)\` untuk huruf B. Di kode, itu satu baris.

Di rangkaian digital, baris yang sama menjadi benda yang bisa dipegang: dua **pembanding** yang masing-masing mengeluarkan 0 atau 1, lalu satu gerbang AND. Bedanya, semuanya bekerja **bersamaan**. Tidak ada "syarat kedua tidak diperiksa karena syarat pertama sudah salah" seperti di C++.

Itu mengubah cara berpikir. Di program aku memikirkan **urutan** pemeriksaan. Di rangkaian yang penting adalah **jalur terpanjang** dari masukan ke keluaran.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Membiarkan masukan CMOS yang tidak dipakai tidak tersambung.', kenapa: 'Masukannya melayang di tengah, keluarannya berubah-ubah, dan chipnya bisa panas.', benar: 'Sambungkan ke GND atau ke catu daya.' },
    { salah: 'Menyambung keluaran 74LS langsung ke masukan 74HC.', kenapa: 'Keluaran 1 TTL bisa hanya 2,7 V, padahal 74HC baru menganggap 1 mulai 3,5 V.', benar: 'Pakai 74HCT, atau tambahkan resistor pull-up ke 5 V.' },
    { salah: 'Membalik AND tanpa mengganti operatornya.', kenapa: `(A·B)' bukan A'·B'.`, benar: `Balik semua suku sekaligus ganti AND menjadi OR: A' + B'.` },
    { salah: 'Menggabungkan dua keluaran gerbang biasa menjadi satu kabel.', kenapa: 'Kalau yang satu 1 dan yang lain 0, keduanya saling hubung singkat.', benar: 'Gabungkan lewat gerbang, atau pakai keluaran open-collector atau tri-state.' }
  ],

  analogi: `Bayangkan **pintu brankas dengan dua kunci**.

**AND**: kedua kunci harus diputar. **OR**: ada dua pintu, salah satu saja cukup. **NAND**: alarm yang **mati** hanya kalau kedua kunci diputar. Dari alarm seperti itu, seluruh bank bisa dibangun.

**Noise margin** seperti jarak antara garis "lulus" dan nilaimu. Kalau batas lulus 70 dan nilaimu 90, salah hitung sedikit tidak masalah. Kalau nilaimu 71, satu kesalahan kecil membuatmu gagal. Chip yang saling cocok punya jarak yang lebar.`,

  latihan: [
    `Sederhanakan A·B + A·B' + A'·B dengan hukum aljabar Boolean, lalu buktikan dengan tabel kebenaran.`,
    'Buat gerbang NOR dari NAND saja. Berapa NAND yang dibutuhkan?',
    'Sebuah mikrokontroler 3,3 V punya VOH 2,9 V. Bisakah langsung menggerakkan 74HC dengan catu 5 V? Bagaimana dengan 74HCT?',
    'Rangkaian pengaman: sirene berbunyi kalau alarm aktif dan (pintu terbuka atau jendela terbuka). Buat dari NAND dan buktikan dengan program.',
    'Keluaran satu gerbang 74LS sanggup menyerap 8 mA, dan tiap masukan 74LS mengeluarkan 0,4 mA. Berapa fan-out-nya? Apa yang terjadi kalau dilampaui?'
  ],
  kunci: [
    {
      petunjuk: 'Kelompokkan dua suku pertama, lalu pakai hukum komplemen.',
      jawab: `| Langkah | Hasil | Hukum |
|---|---|---|
| awal | A·B + A·B' + A'·B | |
| 1 | A·(B + B') + A'·B | distributif |
| 2 | A + A'·B | komplemen, B + B' = 1 |
| 3 | (A + A')·(A + B) | distributif bentuk OR |
| 4 | **A + B** | komplemen, A + A' = 1 |

| A | B | Asli | A + B |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 |

Dari tiga AND dan satu OR menjadi satu OR saja. Langkah ketiga memakai hukum distributif bentuk OR, yang tidak ada di aljabar biasa.`
    },
    {
      petunjuk: 'NOR adalah OR yang dibalik. OR butuh berapa NAND?',
      jawab: `OR = \`A' NAND B'\` → 3 NAND. Dibalik lagi dengan satu NAND → **4 NAND**.

\`NOR = NOT( NAND( NOT A, NOT B ) )\`

NOR sendiri juga gerbang universal. Komputer pemandu Apollo dibangun hampir seluruhnya dari gerbang NOR tiga masukan.`
    },
    {
      petunjuk: 'Bandingkan 2,9 V dengan VIH masing-masing.',
      jawab: `- **74HC**: VIH 3,5 V. 2,9 − 3,5 = −0,6 V → **tidak dijamin**
- **74HCT**: VIH 2,0 V. 2,9 − 2,0 = +0,9 V → **aman**

Yang berbahaya dari pasangan pertama adalah kadang ia tampak bekerja. Pada suhu ruang banyak 74HC sudah berpindah di sekitar 2,5 V. Kegagalannya baru muncul saat panas, saat catu dayanya naik sedikit, atau saat chipnya diganti.

Arah sebaliknya juga perlu diperiksa: keluaran 5 V ke masukan 3,3 V bisa merusak mikrokontrolernya.`
    },
    {
      petunjuk: 'Samakan dengan contoh motor: satu sinyal dikalikan dengan jumlah dua sinyal lain.',
      bahasa: 'python',
      kode: `from itertools import product

def nand(a, b): return 1 - (a & b)
def sirene(alarm, pintu, jendela):
    return nand(nand(alarm, pintu), nand(alarm, jendela))

print("alarm pintu jendela -> sirene")
benar = True
for a, p, j in product((0, 1), repeat=3):
    s = sirene(a, p, j)
    benar &= s == (a & (p | j))
    print(f"  {a}     {p}      {j}    ->   {s}")
print("sama dengan syaratnya:", benar)`,
      keluaran: `alarm pintu jendela -> sirene
  0     0      0    ->   0
  0     0      1    ->   0
  0     1      0    ->   0
  0     1      1    ->   0
  1     0      0    ->   0
  1     0      1    ->   1
  1     1      0    ->   1
  1     1      1    ->   1
sama dengan syaratnya: True`,
      catatan: 'Tiga NAND, dan satu NAND di IC 74HC00 masih tersisa. Kelebihannya baru terasa di papan: cukup satu jenis chip untuk semuanya.'
    },
    {
      petunjuk: 'Bagi kemampuan menyerap dengan kebutuhan tiap masukan.',
      jawab: `8 / 0,4 = **20 masukan**.

Kalau dilampaui, tegangan keluaran 0 naik karena arus yang harus diserap terlalu besar. Noise margin rendahnya menyusut, lalu habis, dan masukan yang seharusnya membaca 0 mulai salah.

Di CMOS arus masukannya hampir nol, jadi hitungan ini menghasilkan ribuan. Batasnya di sana bukan arus, melainkan **kapasitansi**: setiap masukan tambahan memperlambat perubahan tegangannya.`
    }
  ]
});

TOPICS.push({
  id: 'sisdig-karnaugh',
  judul: 'Peta Karnaugh & Metode Quine-McCluskey',
  kategori: 'sisdig',
  tag: ['peta Karnaugh', 'SOP', 'POS', 'minterm', 'prime implicant', `don't care`, 'Quine-McCluskey', 'tujuh ruas'],
  ringkas: 'Menyederhanakan fungsi logika dengan melihat, bukan menghafal rumus. Angka 1 yang bertetangga digabung, dan setiap penggabungan membuang satu variabel.',

  fungsi: `**Mendapatkan rangkaian dengan gerbang paling sedikit dari sebuah tabel kebenaran.**

Terpakai di:

- **Dekoder layar tujuh ruas**: menentukan ruas mana yang menyala untuk tiap angka
- **Logika kendali** lift, mesin cuci, dan lampu lalu lintas
- **Rancangan mesin keadaan**: mencari persamaan masukan setiap flip-flop
- **Perangkat lunak sintesis FPGA**: menjalankan versi otomatis dari metode ini untuk ribuan masukan`,

  feynman: {
    inti: `Syarat masuk sebuah acara: "Boleh kalau bawa undangan dan memakai batik. Boleh juga kalau bawa undangan dan tidak memakai batik." Kamu langsung tahu batiknya **tidak berpengaruh**. Syaratnya cuma undangan.

Peta Karnaugh membuat hal seperti itu **terlihat oleh mata**. Untuk empat masukan, ke-16 kemungkinannya ditata menjadi kotak 4 × 4, dengan aturan: kotak yang bersebelahan hanya berbeda **satu** masukan. Kalau dua kotak bersebelahan sama-sama berisi 1, masukan yang berbeda itu boleh dibuang.

Jadi tugasmu seperti permainan: lingkari angka 1 dalam kelompok **sebesar mungkin**, berukuran 1, 2, 4, 8, atau 16. Setiap kali kelompoknya dua kali lebih besar, satu masukan hilang dari rumusnya. Tepi kiri bertetangga dengan tepi kanan, begitu juga atas dan bawah, seolah kertasnya digulung.

Kemungkinan yang **tidak akan pernah terjadi** ditandai X. Itu kartu joker: anggap 1 kalau menguntungkan, dan 0 kalau tidak.`,
    istilah: [
      { awam: 'satu baris tabel yang bernilai 1', teknis: 'minterm' },
      { awam: 'kelompok yang tidak bisa diperbesar lagi', teknis: 'prime implicant' },
      { awam: 'kelompok yang wajib dipakai karena tidak ada penggantinya', teknis: 'essential prime implicant' },
      { awam: 'masukan yang tidak mungkin terjadi', teknis: `don't care (X)` },
      { awam: 'jumlah dari beberapa perkalian', teknis: 'SOP (sum of products)' }
    ],
    uji: [
      'Kenapa judul kolom peta Karnaugh ditulis 00, 01, 11, 10, bukan 00, 01, 10, 11?',
      'Kenapa ukuran kelompok harus 1, 2, 4, atau 8, dan tidak boleh 3 atau 6?',
      'Kapan kotak X boleh dianggap 1?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengisi peta Karnaugh empat variabel, mengelompokkannya, menulis persamaannya, dan memeriksa hasilnya dengan program.',
    alat: ['Kertas kotak-kotak', 'Python'],
    langkah: [
      { judul: 'Isi petanya', isi: 'Beri nomor kotak sesuai urutan Gray. Baris AB = 00, 01, 11, 10 dan kolom CD = 00, 01, 11, 10. Masukkan 1 di setiap minterm, dan X di masukan yang tidak mungkin.' },
      { judul: 'Mulai dari angka 1 yang kesepian', isi: 'Cari angka 1 yang hanya bisa masuk satu kelompok. Kelompok itu pasti dipakai.' },
      { judul: 'Perbesar setiap kelompok', isi: 'Coba gandakan ukurannya, termasuk melewati tepi. Pakai X kalau membantu.' },
      { judul: 'Tulis satu suku per kelompok', isi: 'Ambil hanya variabel yang nilainya sama di seluruh kelompok. Nilai 1 ditulis biasa, nilai 0 diberi tanda aksen.' },
      { judul: 'Periksa dengan tabel', isi: 'Hitung persamaan hasilnya untuk 16 masukan dan bandingkan dengan tabel aslinya.' }
    ],
    cek: [
      'Semua angka 1 sudah masuk ke kelompok',
      'Tidak ada angka 0 yang ikut terlingkari',
      'Tidak ada kelompok yang masih bisa diperbesar'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: menggabungkan dua pola',

  konsep: `
**Kenapa urutannya 00, 01, 11, 10**

Itu urutan **Gray**. Hanya dengan urutan itu setiap kotak yang bersebelahan berbeda tepat satu variabel. Kalau ditulis 00, 01, 10, 11, kolom kedua dan ketiga berbeda dua variabel, dan penggabungannya salah.

**Kenapa ukurannya pangkat dua**

Menggabungkan berarti membuang variabel yang nilainya bebas. Satu variabel bebas mencakup 2 kotak, dua variabel mencakup 4 kotak. Tidak ada cara membuang "satu setengah" variabel untuk mendapatkan 3 kotak.

**Contoh: ruas a pada layar tujuh ruas**

Ruas a menyala untuk angka 0, 2, 3, 5, 6, 7, 8, 9. Angka 10 sampai 15 tidak pernah muncul, jadi X.

| AB \\ CD | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | 1 | 0 | 1 | 1 |
| 01 | 0 | 1 | 1 | 1 |
| 11 | X | X | X | X |
| 10 | 1 | 1 | X | X |

Kelompoknya: seluruh dua baris bawah (\`A\`), seluruh dua kolom kanan (\`C\`), empat kotak tengah (\`B·D\`), dan empat sudut (\`B'·D'\`).

Hasilnya **a = A + C + B·D + B'·D'**. Tanpa memanfaatkan X, persamaannya jauh lebih panjang.

**Kapan peta tidak cukup**

Untuk lima variabel, petanya harus dibayangkan bertumpuk. Di atas itu manusia mulai salah. **Quine-McCluskey** mengerjakan hal yang sama secara mekanis:

- Kelompokkan minterm menurut banyaknya angka 1
- Gabungkan setiap pasangan yang berbeda satu bit, ganti bit itu dengan tanda \`-\`
- Ulangi sampai tidak ada yang bisa digabung. Yang tersisa adalah prime implicant
- Pilih sesedikit mungkin prime implicant yang menutup semua minterm

Langkah terakhir termasuk masalah yang sulit secara komputasi (set cover). Untuk masukan banyak, perangkat lunak memakai cara kira-kira seperti Espresso.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def gabung(a, b):
    beda = [i for i in range(len(a)) if a[i] != b[i]]
    if len(beda) != 1 or "-" in (a[beda[0]], b[beda[0]]):
        return None
    i = beda[0]
    return a[:i] + "-" + a[i + 1:]

gabung("0111", "0101")   # "01-1"
gabung("01-1", "11-1")   # "-1-1"
gabung("0111", "1101")   # None: berbeda dua bit`,
      penjelasan: `
Fungsi ini adalah inti dari kedua metode. Di peta Karnaugh, matamu yang melakukannya; di Quine-McCluskey, program yang mencoba semua pasangan.

Tanda \`-\` berarti "nilainya bebas". Dua pola yang sudah punya tanda \`-\` hanya boleh digabung kalau tanda itu ada di **tempat yang sama**, sebab hanya dengan begitu keduanya benar-benar bertetangga.

Pola \`-1-1\` dibaca: B = 1 dan D = 1, sedangkan A dan C bebas. Itulah suku \`B·D\`.
`
    }
  ],

  kode: {
    python: String.raw`# Quine-McCluskey untuk dekoder BCD ke tujuh ruas
from itertools import combinations

def gabung(a, b):
    beda = [i for i in range(len(a)) if a[i] != b[i]]
    if len(beda) != 1 or "-" in (a[beda[0]], b[beda[0]]):
        return None
    return a[:beda[0]] + "-" + a[beda[0] + 1:]

def prima(angka, n):
    kini, hasil = {format(x, f"0{n}b") for x in angka}, set()
    while kini:
        dipakai, baru = set(), set()
        for a, b in combinations(sorted(kini), 2):
            g = gabung(a, b)
            if g:
                baru.add(g)
                dipakai |= {a, b}
        hasil |= kini - dipakai
        kini = baru
    return sorted(hasil)

def cocok(pola, x):
    return all(p in ("-", b) for p, b in zip(pola, format(x, f"0{len(pola)}b")))

def sederhana(satu, bebas=(), n=4):
    pi = prima(set(satu) | set(bebas), n)
    for k in range(1, len(pi) + 1):                 # jumlah suku paling sedikit
        calon = [c for c in combinations(pi, k)
                 if all(any(cocok(p, m) for p in c) for m in satu)]
        if calon:                                    # lalu yang hurufnya paling sedikit
            return min(calon, key=lambda c: sum(4 - p.count("-") for p in c))

def tulis(suku):
    return " + ".join("".join(h + ("'" if b == "0" else "") for h, b in zip("ABCD", p) if b != "-") or "1"
                      for p in suku)

RUAS = {"a": [0, 2, 3, 5, 6, 7, 8, 9], "b": [0, 1, 2, 3, 4, 7, 8, 9],
        "c": [0, 1, 3, 4, 5, 6, 7, 8, 9], "d": [0, 2, 3, 5, 6, 8, 9],
        "e": [0, 2, 6, 8], "f": [0, 4, 5, 6, 8, 9], "g": [2, 3, 4, 5, 6, 8, 9]}
X = range(10, 16)

print("1) Ruas a, tanpa dan dengan don't care")
print("   tanpa X :", tulis(sederhana(RUAS["a"])))
print("   dengan X:", tulis(sederhana(RUAS["a"], X)))

print("\n2) Ketujuh ruas")
persamaan = {r: sederhana(m, X) for r, m in RUAS.items()}
for r, p in persamaan.items():
    print(f"   {r} = {tulis(p)}")

print("\n3) Dibuktikan dengan menyalakan layarnya")
def nyala(r, x):
    return any(cocok(p, x) for p in persamaan[r])
baris = ["", "", ""]
for x in range(10):
    n = {r: nyala(r, x) for r in RUAS}
    baris[0] += "  " + (" _ " if n["a"] else "   ")
    baris[1] += "  " + ("|" if n["f"] else " ") + ("_" if n["g"] else " ") + ("|" if n["b"] else " ")
    baris[2] += "  " + ("|" if n["e"] else " ") + ("_" if n["d"] else " ") + ("|" if n["c"] else " ")
print("\n".join(b.rstrip() for b in baris))`
  },

  output: `1) Ruas a, tanpa dan dengan don't care
   tanpa X : B'C'D' + A'C + A'BD + AB'C'
   dengan X: C + B'D' + BD + A

2) Ketujuh ruas
   a = C + B'D' + BD + A
   b = C'D' + CD + B'
   c = D + C' + B
   d = CD' + B'D' + B'C + BC'D + A
   e = CD' + B'D'
   f = C'D' + BD' + BC' + A
   g = CD' + B'C + BC' + A

3) Dibuktikan dengan menyalakan layarnya
   _         _    _         _    _    _    _    _
  | |    |   _|   _|  |_|  |_   |_     |  |_|  |_|
  |_|    |  |_    _|    |   _|  |_|    |  |_|   _|`,

  proyek: [
    {
      nama: 'Enam blok kembar dan satu min() (Praktikum Alpro, pertemuan 2)',
      isi: `Program belanja C++-ku punya enam blok \`if-else\` yang bentuknya sama, satu untuk tiap barang: kalau yang dibeli melebihi stok, hitung sebanyak stoknya. Versi Python-nya cukup satu \`min()\` per barang.

Peta Karnaugh memperlihatkan **kenapa** pengulangan seperti itu bisa dibuang. Kalau dua baris tabel hasilnya sama dan hanya berbeda di satu masukan, masukan itu tidak berpengaruh. Di programku, yang berbeda di antara keenam blok hanya **nama barangnya**, dan nama barang tidak pernah memengaruhi aturannya.

Pelajaran yang kubawa: kalau beberapa cabang berisi hal yang sama, cari bagian yang **tidak** memengaruhi hasilnya, lalu jadikan itu masukan, bukan cabang.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menulis judul kolom 00, 01, 10, 11.', kenapa: 'Kolom kedua dan ketiga jadi berbeda dua variabel, sehingga penggabungannya salah.', benar: 'Selalu pakai urutan Gray: 00, 01, 11, 10.' },
    { salah: 'Melingkari tiga atau enam kotak.', kenapa: 'Tidak ada variabel yang bisa dibuang secara utuh.', benar: 'Pakai ukuran 1, 2, 4, 8, atau 16, dan biarkan kelompoknya tumpang tindih.' },
    { salah: 'Lupa bahwa tepinya bersambung.', kenapa: 'Empat sudut sering terlewat, sehingga rumusnya lebih panjang dari seharusnya.', benar: 'Bayangkan petanya digulung ke dua arah.' },
    { salah: 'Menganggap semua X harus dilingkari.', kenapa: 'X hanya alat bantu. Melingkari X yang tidak perlu menambah suku.', benar: 'Pakai X hanya kalau memperbesar kelompok yang berisi angka 1.' }
  ],

  analogi: `Bayangkan **aturan izin pulang malam** di sebuah asrama. Daftarnya panjang: Senin hujan boleh, Senin cerah boleh, Selasa hujan boleh, Selasa cerah boleh.

Kamu sadar bahwa cuacanya tidak pernah berpengaruh, jadi aturannya cukup "Senin dan Selasa boleh". Itulah menggabungkan dua kotak yang bertetangga.

Lalu ada baris "Minggu, asrama kosong". Tidak akan ada yang bertanya, jadi kamu bebas menulis boleh atau tidak, mana saja yang membuat aturannya lebih pendek. Itulah **don't care**.`,

  latihan: [
    'Sederhanakan F(A,B,C,D) dengan minterm 0, 2, 8, 10 memakai peta Karnaugh.',
    'Kenapa F dengan minterm 5, 7, 13, 15 cukup ditulis dengan dua huruf? Sebutkan hurufnya.',
    `Buat persamaan untuk mendeteksi angka prima dari masukan BCD (2, 3, 5, 7) dengan don't care 10 sampai 15.`,
    'Tulis program yang memeriksa apakah dua ekspresi Boolean sama untuk semua masukan, lalu uji hasil nomor 1.',
    'Ruas e hanya butuh dua suku. Hitung berapa gerbang yang dihemat dibandingkan menulis keempat mintermnya apa adanya.'
  ],
  kunci: [
    {
      petunjuk: 'Keempatnya ada di sudut peta. Bukankah tepinya bersambung?',
      jawab: `Keempat sudut bertetangga, jadi menjadi satu kelompok berukuran 4.

| Minterm | A | B | C | D |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 2 | 0 | 0 | 1 | 0 |
| 8 | 1 | 0 | 0 | 0 |
| 10 | 1 | 0 | 1 | 0 |

Yang selalu sama hanya B = 0 dan D = 0. Hasilnya **F = B'·D'**.`
    },
    {
      petunjuk: 'Tulis keempatnya dalam biner dan cari kolom yang tidak pernah berubah.',
      jawab: `0101, 0111, 1101, 1111. Kolom kedua selalu 1 dan kolom keempat selalu 1, sedangkan A dan C mengambil semua kemungkinan.

Hasilnya **F = B·D**. Empat kotak berarti dua variabel hilang, sehingga dari empat huruf tersisa dua.`
    },
    {
      petunjuk: 'Isi petanya, lalu lihat apakah X di baris bawah bisa memperbesar kelompok 2 dan 3.',
      bahasa: 'python',
      kode: `from itertools import product
def f(a, b, c, d):
    return (b and d) or ((not b) and c)

print("angka:", [x for x in range(10)
                 if f(x >> 3 & 1, x >> 2 & 1, x >> 1 & 1, x & 1)])
print("kalau X ikut dibaca:", [x for x in range(10, 16)
                 if f(x >> 3 & 1, x >> 2 & 1, x >> 1 & 1, x & 1)])`,
      keluaran: `angka: [2, 3, 5, 7]
kalau X ikut dibaca: [10, 11, 13, 15]`,
      catatan: `**F = B·D + B'·C**.

- 5 dan 7 digabung dengan 13 dan 15 yang X, menjadi \`B·D\`
- 2 dan 3 digabung dengan 10 dan 11 yang X, menjadi \`B'·C\`

Baris kedua keluarannya mengingatkan harganya: 10, 11, 13, dan 15 dianggap prima. Itu aman **hanya** kalau masukannya benar-benar BCD.`
    },
    {
      petunjuk: 'Coba semua kombinasi masukan. Untuk empat variabel hanya 16.',
      bahasa: 'python',
      kode: `from itertools import product

def sama(f, g, n=4):
    return [x for x in product((0, 1), repeat=n) if bool(f(*x)) != bool(g(*x))]

asli = lambda a, b, c, d: (a * 8 + b * 4 + c * 2 + d) in (0, 2, 8, 10)
hasil = lambda a, b, c, d: not b and not d
keliru = lambda a, b, c, d: not b and not c

print("B'D' beda di:", sama(asli, hasil))
print("B'C' beda di:", sama(asli, keliru))`,
      keluaran: `B'D' beda di: []
B'C' beda di: [(0, 0, 0, 1), (0, 0, 1, 0), (1, 0, 0, 1), (1, 0, 1, 0)]`,
      catatan: 'Daftar kosong berarti sama. Kalau berbeda, daftarnya langsung menunjukkan masukan mana yang salah, jadi kamu tahu kelompok mana yang keliru dilingkari.'
    },
    {
      petunjuk: 'Hitung AND, OR, dan NOT-nya untuk kedua bentuk.',
      jawab: `Dari program, \`e = B'D' + CD'\`.

| Bentuk | AND | OR | NOT |
|---|---|---|---|
| apa adanya: 0, 2, 6, 8 | 4 buah, masing-masing 4 masukan | 1 buah, 4 masukan | A', B', C', D' |
| disederhanakan | 2 buah, masing-masing 2 masukan | 1 buah, 2 masukan | B', D' |

Yang lebih terasa daripada jumlah gerbangnya adalah **jumlah masukan**: dari 20 kaki masukan menjadi 6. Di papan, itu berarti 14 kabel lebih sedikit yang bisa salah pasang.`
    }
  ]
});

TOPICS.push({
  id: 'sisdig-kombinasional',
  judul: 'Adder, Multiplexer, Dekoder & ALU',
  kategori: 'sisdig',
  tag: ['half adder', 'full adder', 'carry lookahead', 'multiplexer', 'dekoder', 'encoder prioritas', 'ALU', 'overflow'],
  ringkas: 'Rangkaian yang keluarannya hanya bergantung pada masukan saat ini. Dari penjumlah satu bit sampai jantung prosesor, semuanya disusun dari balok kecil yang sama.',

  fungsi: `**Menyusun balok siap pakai menjadi rangkaian yang menghitung, memilih, dan mengarahkan data.**

Terpakai di:

- **ALU prosesor**: menjumlah, mengurang, dan membandingkan dengan satu rangkaian
- **Pemilih alamat memori**: dekoder menyalakan satu chip dari delapan
- **Keyboard**: encoder mengubah "tombol ke-5 ditekan" menjadi angka biner 5
- **Menghemat kabel**: multiplexer mengirim banyak sinyal bergantian lewat satu jalur`,

  feynman: {
    inti: `Rangkaian kombinasional **tidak punya ingatan**. Masukan yang sama selalu menghasilkan keluaran yang sama.

- **Half adder** menjumlahkan dua bit. 1 + 1 = 10, jadi keluarannya dua: jumlah dan simpanan.
- **Full adder** menjumlahkan tiga bit, karena simpanan dari kolom sebelumnya juga harus dihitung. Persis seperti menjumlah bersusun di SD.
- **Multiplexer (mux)** adalah sakelar pemilih: "keluarkan masukan nomor 2".
- **Dekoder** kebalikan dari penomoran: diberi angka 5, ia menyalakan kabel nomor 5.
- **Encoder** kebalikan dari dekoder: kabel nomor 5 menyala, ia mengeluarkan angka 5.

Mengurangi tidak butuh rangkaian baru. \`A − B\` sama dengan \`A + (B dibalik semua bitnya) + 1\`. Cukup tambahkan XOR di masukan B.`,
    istilah: [
      { awam: 'penjumlah dengan simpanan masuk', teknis: 'full adder' },
      { awam: 'sakelar pemilih satu dari banyak', teknis: 'multiplexer' },
      { awam: 'angka menjadi satu kabel yang menyala', teknis: 'dekoder' },
      { awam: 'simpanan yang dihitung lebih dulu', teknis: 'carry lookahead' },
      { awam: 'hasil tidak muat di jumlah bitnya', teknis: 'overflow' }
    ],
    uji: [
      'Kenapa penjumlah 32 bit yang disusun berderet menjadi lambat?',
      'Bagaimana satu rangkaian bisa menjumlah sekaligus mengurang?',
      'Apa beda simpanan keluar (carry) dengan overflow?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang penjumlah-pengurang 4 bit, menguji semua masukannya, dan membedakan carry dari overflow.',
    alat: ['Python', 'Kertas', 'Opsional: 74HC283 (penjumlah 4 bit), 74HC86 (XOR), 8 saklar, 5 LED'],
    langkah: [
      { judul: 'Tulis tabel full adder', isi: 'Tiga masukan, delapan baris. Jumlah = A XOR B XOR Cin. Simpanan = 1 kalau minimal dua masukannya 1.' },
      { judul: 'Sambung empat buah', isi: 'Simpanan keluar dari satu full adder masuk ke yang berikutnya. Yang pertama menerima Cin = 0.' },
      { judul: 'Tambahkan mode kurang', isi: `Pasang XOR di setiap bit B dengan sinyal \`kurang\`. Sambungkan \`kurang\` juga ke Cin yang pertama.` },
      { judul: 'Uji semua kombinasi', isi: '16 × 16 × 2 = 512 kasus. Bandingkan dengan hasil komputer.' },
      { judul: 'Tandai overflow', isi: 'Overflow terjadi kalau simpanan yang masuk ke bit tertinggi berbeda dengan yang keluar darinya.' }
    ],
    cek: [
      'Ke-512 kasus cocok',
      '7 + 1 dalam bilangan bertanda dilaporkan overflow, padahal simpanan keluarnya 0',
      '15 + 1 menghasilkan simpanan keluar 1, padahal bukan overflow bertanda (−1 + 1 = 0)'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: penjumlah-pengurang dalam Verilog',

  konsep: `
**Penjumlah berderet dan masalah kecepatannya**

Pada ripple carry adder, bit terakhir menunggu simpanan merambat dari bit pertama. Untuk 32 bit, simpanan itu melewati 32 tahap.

**Carry lookahead** menghitung simpanan langsung dari masukannya. Untuk setiap posisi didefinisikan:

- **G (generate)** = A·B: posisi ini pasti menghasilkan simpanan
- **P (propagate)** = A XOR B: posisi ini meneruskan simpanan kalau ada

Lalu C1 = G0 + P0·C0, C2 = G1 + P1·G0 + P1·P0·C0, dan seterusnya. Semua dihitung bersamaan dalam beberapa tingkat gerbang saja. Harganya, gerbangnya makin banyak dan makin lebar.

**Balok yang sering dipakai**

| Balok | Masukan | Keluaran | Contoh IC |
|---|---|---|---|
| Mux 8 ke 1 | 8 data, 3 pemilih | 1 | 74HC151 |
| Dekoder 3 ke 8 | 3 alamat, enable | 8, satu yang aktif | 74HC138 |
| Encoder prioritas 8 ke 3 | 8 kabel | 3 bit, nomor tertinggi yang aktif | 74HC148 |
| Penjumlah 4 bit | A, B, Cin | jumlah, Cout | 74HC283 |
| Pembanding 4 bit | A, B | lebih, sama, kurang | 74HC85 |

**Mux adalah tabel kebenaran yang bisa disambung kabel**

Mux 8 ke 1 bisa membuat **fungsi tiga variabel apa saja**: hubungkan variabelnya ke pemilih, lalu isi masukan datanya dengan kolom tabel kebenaran. FPGA bekerja dengan cara ini. Isinya ribuan tabel kecil (LUT), dan "memprogram" berarti mengisi tabel itu.

**Carry dan overflow menjawab dua pertanyaan berbeda**

- **Carry**: apakah hasilnya tidak muat kalau dibaca sebagai bilangan **tak bertanda**?
- **Overflow**: apakah hasilnya tidak muat kalau dibaca sebagai bilangan **bertanda**?

Rangkaiannya sama dan bitnya sama. Hanya pembacanya yang tahu mana yang relevan, karena itu prosesor menyediakan keduanya.
`,

  logicSyntax: [
    {
      bahasa: 'verilog',
      kode: String.raw`module tambah_kurang #(parameter N = 4) (
    input  [N-1:0] a, b,
    input          kurang,
    output [N-1:0] hasil,
    output         carry, overflow
);
    wire [N-1:0] bx = b ^ {N{kurang}};      // balik semua bit kalau mengurang
    assign {carry, hasil} = a + bx + kurang; // kurang ikut sebagai simpanan masuk
    assign overflow = (a[N-1] == bx[N-1]) && (hasil[N-1] != a[N-1]);
endmodule`,
      penjelasan: `
Verilog **bukan program yang berjalan dari atas ke bawah**. Ini daftar kabel. Ketiga baris itu bekerja bersamaan, dan urutan penulisannya tidak berpengaruh.

\`{N{kurang}}\` menyalin satu kabel menjadi N kabel. \`b ^ {N{kurang}}\` berarti ada N gerbang XOR.

\`{carry, hasil}\` menggabungkan 1 kabel dan N kabel menjadi satu bilangan N+1 bit, sehingga simpanannya tertangkap.

Overflow ditulis dari sudut pandang tanda: dua bilangan bertanda sama yang dijumlahkan **tidak mungkin** menghasilkan tanda yang berbeda. Kalau itu terjadi, hasilnya tidak muat.
`
    }
  ],

  kode: {
    python: String.raw`# Penjumlah-pengurang 4 bit, lookahead, mux, dan dekoder
N = 4

def full_adder(a, b, c):
    return a ^ b ^ c, (a & b) | (c & (a ^ b))

def alu(a, b, kurang):
    c, hasil, masuk = kurang, 0, 0
    for i in range(N):
        masuk = c                                   # simpanan yang masuk ke bit i
        s, c = full_adder(a >> i & 1, (b >> i & 1) ^ kurang, c)
        hasil |= s << i
    return hasil, c, masuk ^ c                      # hasil, carry, overflow

def tanda(x):
    return x - 16 if x & 8 else x

salah = 0
for a in range(16):
    for b in range(16):
        for k in (0, 1):
            h, c, v = alu(a, b, k)
            benar = a - b if k else a + b
            muat = -8 <= (tanda(a) - tanda(b) if k else tanda(a) + tanda(b)) <= 7
            salah += h != benar % 16 or v == muat
print(f"1) 512 kasus diuji, yang salah: {salah}")

print("\n2) Carry dan overflow tidak sama")
print("   operasi    hasil  carry  overflow  dibaca bertanda")
for a, b, k in ((7, 1, 0), (15, 1, 0), (5, 3, 1), (3, 5, 1), (8, 1, 1)):
    h, c, v = alu(a, b, k)
    print(f"   {a:>2} {'-' if k else '+'} {b}     {h:04b}     {c}       {v}      {tanda(a)} {'-' if k else '+'} {tanda(b)} = {tanda(h)}{'  SALAH' if v else ''}")

print("\n3) Tunda simpanan (2 gerbang per tahap, lookahead per 4 bit)")
import math
for n in (4, 16, 32, 64):
    tingkat = math.ceil(math.log(n, 4))
    print(f"   {n:>2} bit: berderet {2 * n + 1:>3} gerbang, lookahead {4 * tingkat:>2} gerbang")

print("\n4) Mux 8 ke 1 sebagai tabel kebenaran: suara terbanyak dari 3 hakim")
data = [0, 0, 0, 1, 0, 1, 1, 1]
for hakim in ((0, 1, 1), (1, 0, 0), (1, 1, 1)):
    pilih = hakim[0] << 2 | hakim[1] << 1 | hakim[2]
    print(f"   suara {hakim} -> pemilih {pilih} -> {'diterima' if data[pilih] else 'ditolak'}")

print("\n5) Dekoder 3 ke 8 (keluaran aktif rendah, seperti 74HC138)")
for alamat in (0, 5):
    print(f"   alamat {alamat}: {[int(i != alamat) for i in range(8)]}")`
  },

  output: `1) 512 kasus diuji, yang salah: 0

2) Carry dan overflow tidak sama
   operasi    hasil  carry  overflow  dibaca bertanda
    7 + 1     1000     0       1      7 + 1 = -8  SALAH
   15 + 1     0000     1       0      -1 + 1 = 0
    5 - 3     0010     1       0      5 - 3 = 2
    3 - 5     1110     0       0      3 - 5 = -2
    8 - 1     0111     1       1      -8 - 1 = 7  SALAH

3) Tunda simpanan (2 gerbang per tahap, lookahead per 4 bit)
    4 bit: berderet   9 gerbang, lookahead  4 gerbang
   16 bit: berderet  33 gerbang, lookahead  8 gerbang
   32 bit: berderet  65 gerbang, lookahead 12 gerbang
   64 bit: berderet 129 gerbang, lookahead 12 gerbang

4) Mux 8 ke 1 sebagai tabel kebenaran: suara terbanyak dari 3 hakim
   suara (0, 1, 1) -> pemilih 3 -> diterima
   suara (1, 0, 0) -> pemilih 4 -> ditolak
   suara (1, 1, 1) -> pemilih 7 -> diterima

5) Dekoder 3 ke 8 (keluaran aktif rendah, seperti 74HC138)
   alamat 0: [0, 1, 1, 1, 1, 1, 1, 1]
   alamat 5: [1, 1, 1, 1, 1, 0, 1, 1]`,

  proyek: [
    {
      nama: 'Batas kanan yang kelebihan satu (Praktikum Alpro, pertemuan 7)',
      isi: `Di program binary search-ku, batas kanannya kelebihan satu. Saat mencari angka 11, programnya membaca \`array[10]\`, loker yang tidak ada. Jawabannya kebetulan tetap benar, sehingga kesalahannya tidak terlihat.

Penjumlah 4 bit punya kegagalan yang sama licinnya. \`7 + 1\` dalam bilangan bertanda menghasilkan \`1000\`, yang dibaca **−8**. Tidak ada galat, tidak ada peringatan, dan simpanan keluarnya pun 0.

Bedanya, rangkaian digital menyediakan satu kabel khusus yang memberi tahu: **overflow**. Di C++ kabel itu tidak terlihat dari program. Karena itu batas harus diperiksa **sebelum** dijumlahkan, bukan sesudahnya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memakai carry untuk memeriksa bilangan bertanda.', kenapa: '7 + 1 pada 4 bit menghasilkan carry 0 padahal hasilnya salah.', benar: 'Pakai carry untuk bilangan tak bertanda dan overflow untuk yang bertanda.' },
    { salah: 'Lupa menambahkan 1 saat mengurang.', kenapa: 'Membalik bit saja memberi A − B − 1.', benar: 'Sambungkan sinyal kurang ke simpanan masuk pertama.' },
    { salah: 'Memakai encoder biasa untuk banyak tombol.', kenapa: 'Dua tombol yang ditekan bersamaan menghasilkan nomor tombol ketiga.', benar: 'Pakai encoder prioritas, dan sediakan keluaran "ada yang ditekan".' },
    { salah: 'Lupa menutup semua kemungkinan di blok always kombinasional.', kenapa: 'Alat sintesis menganggap nilainya harus diingat, lalu membuat latch yang tidak diinginkan.', benar: 'Beri nilai bawaan di awal blok, atau pakai else dan default.' }
  ],

  analogi: `Bayangkan **kantor pos**.

**Dekoder** adalah petugas yang membaca nomor kotak 5 lalu membuka kotak nomor 5. **Encoder** adalah kebalikannya: melihat kotak mana yang terbuka, lalu menuliskan nomornya. **Multiplexer** adalah satu loket dengan delapan antrean dan petugas yang memutuskan antrean mana yang dilayani.

**Penjumlah berderet** seperti delapan kasir yang harus menunggu uang kembalian dari kasir sebelumnya. **Lookahead** seperti kepala kasir yang melihat semua nota sekaligus dan langsung memberi tahu setiap kasir berapa kembaliannya.`,

  latihan: [
    'Hitung 0110 − 0011 dengan cara membalik bit dan menambah 1. Berapa carry dan overflow-nya?',
    'Buat fungsi "tepat dua dari tiga masukan bernilai 1" dengan mux 8 ke 1. Apa isi kedelapan masukan datanya?',
    'Fungsi yang sama bisa dibuat dengan mux 4 ke 1. Bagaimana caranya?',
    'Buat encoder prioritas 8 ke 3 dan tunjukkan apa yang terjadi kalau tombol 2 dan 6 ditekan bersamaan.',
    'Buat pembanding A < B untuk bilangan 4 bit tak bertanda dan bertanda dengan memakai hasil pengurangan saja.'
  ],
  kunci: [
    {
      petunjuk: 'Balik 0011 menjadi 1100, lalu jumlahkan dengan simpanan masuk 1.',
      bahasa: 'teks',
      kode: `0110      (6)
+ 1100      (3 dibalik)
+    1      (simpanan masuk)
------
1 0011      (3, carry 1)`,
      catatan: `Hasilnya **0011 = 3**, carry **1**, overflow **0**.

Pada pengurangan, carry 1 berarti **tidak** meminjam. Kebalikannya sering membingungkan: 3 − 6 menghasilkan carry 0, artinya A lebih kecil dari B.`
    },
    {
      petunjuk: 'Isi masukan data dengan kolom keluaran tabel kebenaran, sesuai nomor barisnya.',
      jawab: `Baris dengan tepat dua angka 1 adalah 011, 101, dan 110, yaitu nomor 3, 5, dan 6.

| Masukan | D0 | D1 | D2 | D3 | D4 | D5 | D6 | D7 |
|---|---|---|---|---|---|---|---|---|
| Isi | 0 | 0 | 0 | **1** | 0 | **1** | **1** | 0 |

Tidak ada penyederhanaan yang diperlukan. Mengganti fungsinya cukup dengan memindahkan kabel ke 0 atau 5 V.`
    },
    {
      petunjuk: 'Pakai dua variabel sebagai pemilih. Untuk setiap pasangan, keluarannya bergantung pada variabel ketiga.',
      jawab: `Pemilih A dan B, sisanya C:

| A B | Tepat dua bernilai 1 kalau | Masukan data |
|---|---|---|
| 0 0 | tidak mungkin | **0** |
| 0 1 | C = 1 | **C** |
| 1 0 | C = 1 | **C** |
| 1 1 | C = 0 | **C'** |

Jadi D0 = 0, D1 = C, D2 = C, dan D3 = C'. Setiap masukan data mux bisa menerima empat hal: 0, 1, variabel terakhir, atau kebalikannya. Dengan cara ini mux setengah ukuran sudah cukup.`
    },
    {
      petunjuk: 'Periksa dari nomor tertinggi. Yang pertama ditemukan menang.',
      bahasa: 'python',
      kode: `def encoder(kabel):
    for i in range(7, -1, -1):
        if kabel[i]:
            return i, 1
    return 0, 0

def encoder_biasa(kabel):            # hanya OR, tanpa prioritas
    n = 0
    for i, k in enumerate(kabel):
        if k:
            n |= i
    return n

for tekan in ([], [0], [2], [2, 6], [3, 4]):
    kabel = [int(i in tekan) for i in range(8)]
    n, ada = encoder(kabel)
    print(f"ditekan {str(tekan):<7} prioritas {n} (sah {ada})   tanpa prioritas {encoder_biasa(kabel)}")`,
      keluaran: `ditekan []      prioritas 0 (sah 0)   tanpa prioritas 0
ditekan [0]     prioritas 0 (sah 1)   tanpa prioritas 0
ditekan [2]     prioritas 2 (sah 1)   tanpa prioritas 2
ditekan [2, 6]  prioritas 6 (sah 1)   tanpa prioritas 6
ditekan [3, 4]  prioritas 4 (sah 1)   tanpa prioritas 7`,
      catatan: `Baris terakhir memperlihatkan bahayanya: tombol 3 dan 4 yang ditekan bersamaan terbaca **7** oleh encoder biasa, padahal tombol 7 tidak disentuh.

Baris pertama dan kedua menunjukkan kenapa keluaran "sah" diperlukan. Tanpa itu, "tidak ada yang ditekan" dan "tombol 0" terlihat sama.`
    },
    {
      petunjuk: 'Tak bertanda: lihat carry. Bertanda: bandingkan tanda hasil dengan overflow.',
      bahasa: 'python',
      kode: `def kurang(a, b):
    c, h, masuk = 1, 0, 0
    for i in range(4):
        x, y, masuk = a >> i & 1, (b >> i & 1) ^ 1, c
        h |= (x ^ y ^ c) << i
        c = (x & y) | (c & (x ^ y))
    return h, c, masuk ^ c

s = lambda x: x - 16 if x & 8 else x
ok_u = ok_s = True
for a in range(16):
    for b in range(16):
        h, c, v = kurang(a, b)
        ok_u &= (c == 0) == (a < b)
        ok_s &= ((h >> 3) ^ v == 1) == (s(a) < s(b))
print("tak bertanda, A < B kalau carry = 0      :", ok_u)
print("bertanda, A < B kalau tanda beda overflow:", ok_s)
h, c, v = kurang(0b1000, 0b0001)
print(f"contoh 1000 dan 0001: tak bertanda {'<' if c == 0 else '>='}, bertanda {'<' if (h >> 3) ^ v else '>='}")`,
      keluaran: `tak bertanda, A < B kalau carry = 0      : True
bertanda, A < B kalau tanda beda overflow: True
contoh 1000 dan 0001: tak bertanda >=, bertanda <`,
      catatan: `Contoh terakhir adalah pasangan bit yang sama dengan jawaban berlawanan: 8 tidak kurang dari 1, tetapi −8 kurang dari 1. Itulah alasan prosesor x86 punya instruksi lompat \`JB\` untuk tak bertanda dan \`JL\` untuk bertanda.`
    }
  ]
});

TOPICS.push({
  id: 'sisdig-flipflop',
  judul: 'Latch, Flip-Flop, Register & Pencacah',
  kategori: 'sisdig',
  tag: ['latch SR', 'flip-flop D', 'JK', 'register geser', 'pencacah', 'setup time', 'metastabil', 'sinkronisator'],
  ringkas: 'Dua gerbang yang saling menunjuk bisa mengingat satu bit. Dari ingatan kecil itu lahir register, pencacah, dan seluruh gagasan tentang detak.',

  fungsi: `**Memberi rangkaian kemampuan mengingat, menghitung, dan bergerak seirama detak.**

Terpakai di:

- **Register prosesor**: menyimpan nilai yang sedang dihitung
- **Pembagi frekuensi**: kristal 32.768 Hz di jam tangan dibagi dua sebanyak 15 kali menjadi 1 detik
- **Pengiriman serial**: register geser mengubah 8 bit sejajar menjadi berderet
- **Menambah pin**: satu 74HC595 mengubah 3 pin mikrokontroler menjadi 8 keluaran`,

  feynman: {
    inti: `Tekan sakelar lampu di dinding, lalu lepaskan tanganmu. Lampunya **tetap** menyala. Sakelar itu mengingat perintah terakhirmu. Bel pintu tidak: begitu dilepas, bunyinya hilang.

Rangkaian digital juga butuh sakelar yang bisa mengingat. Caranya, dua gerbang saling menahan: selama yang satu 1, yang lain terpaksa 0, dan sebaliknya. Itulah **latch**, ingatan paling kecil: satu bit.

Masalahnya, selama latch dibuka, semua gerakan di masukannya ikut terlihat. Maka dibuat **flip-flop**, yang bekerja seperti kamera. Ia hanya melihat pada **satu saat**, yaitu ketika detak naik.

- **Register** = beberapa kamera yang memotret bersamaan
- **Register geser** = setiap kamera memotret isi tetangganya, jadi isinya bergeser
- **Pencacah** = flip-flop yang menghitung detak

Kalau yang dipotret bergerak tepat saat dijepret, fotonya kabur. Pada flip-flop itu disebut **metastabil**: keluarannya menggantung di tengah sebelum jatuh ke 0 atau 1.`,
    istilah: [
      { awam: 'ingatan satu bit yang terbuka selama diizinkan', teknis: 'latch' },
      { awam: 'ingatan yang hanya melihat saat detak naik', teknis: 'flip-flop (edge-triggered)' },
      { awam: 'masukan harus tenang sebelum detak', teknis: 'setup time' },
      { awam: 'masukan harus tetap tenang sesudah detak', teknis: 'hold time' },
      { awam: 'keluaran menggantung di antara 0 dan 1', teknis: 'metastabil' }
    ],
    uji: [
      'Apa beda latch dengan flip-flop?',
      'Kenapa pencacah asinkron bisa menunjukkan angka yang salah sesaat?',
      'Kenapa sinyal tombol harus lewat dua flip-flop sebelum dipakai?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menggambar diagram waktu flip-flop D, merancang pencacah dengan batas tertentu, dan memasang sinkronisator untuk masukan dari luar.',
    alat: ['Kertas kotak-kotak', 'Python', 'Opsional: 74HC74, 74HC163, 74HC595, 8 LED'],
    langkah: [
      { judul: 'Gambar diagram waktunya', isi: 'Gambar detak, lalu masukan D yang berubah-ubah. Tandai setiap tepi naik, dan salin nilai D tepat sebelum tepi itu ke keluaran Q.' },
      { judul: 'Bagi frekuensi dengan dua', isi: `Sambungkan Q' ke D pada satu flip-flop. Q berganti setiap detak, jadi frekuensinya setengah.` },
      { judul: 'Rancang pencacah sampai 9', isi: 'Pakai pencacah 4 bit. Saat hitungannya 9, minta kembali ke 0 pada detak **berikutnya** (reset sinkron).' },
      { judul: 'Kirim data ke 74HC595', isi: 'Untuk setiap bit dari yang tertinggi: taruh di pin data, beri satu denyut pada detak geser. Setelah 8 bit, beri satu denyut pada detak simpan.' },
      { judul: 'Tambahkan sinkronisator', isi: 'Setiap sinyal dari luar lewat dua flip-flop berderet yang memakai detak yang sama sebelum dipakai rangkaian lain.' }
    ],
    cek: [
      'Q hanya berubah di tepi naik detak',
      'Pencacah tidak pernah menampilkan 10, bahkan sesaat',
      'Tidak ada masukan luar yang langsung masuk ke lebih dari satu flip-flop'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: flip-flop, pencacah, dan sinkronisator',

  konsep: `
**Dari latch ke flip-flop**

| Jenis | Kapan berubah | Kelemahan |
|---|---|---|
| Latch SR | begitu S atau R menjadi 1 | S = R = 1 terlarang |
| Latch D | selama enable = 1 | "tembus pandang": perubahan langsung lewat |
| Flip-flop D | hanya di tepi detak | butuh setup dan hold |
| Flip-flop JK | di tepi detak; J = K = 1 berarti membalik | jarang dipakai di rancangan baru |
| Flip-flop T | di tepi detak; T = 1 berarti membalik | biasanya dibuat dari D |

Rancangan modern hampir semuanya memakai **flip-flop D**. JK dan T berguna untuk memahami pencacah dan sering muncul di soal.

**Batas kecepatan detak**

Setelah tepi detak, data harus: keluar dari flip-flop (\`t_cq\`), lewat gerbang (\`t_logika\`), dan tiba sebelum batas (\`t_setup\`).

\`T minimum = t_cq + t_logika terpanjang + t_setup\`

Hold time dilanggar oleh jalur yang **terlalu pendek**, dan itu tidak bisa diperbaiki dengan memperlambat detak.

**Pencacah asinkron dan sinkron**

- **Asinkron (ripple)**: keluaran satu flip-flop menjadi detak yang berikutnya. Hemat, tetapi bitnya berubah satu per satu. Dari 7 ke 8 ia sempat menampilkan 6, 4, lalu 0.
- **Sinkron**: semua flip-flop memakai detak yang sama. Bit ke-n membalik kalau semua bit di bawahnya 1.

**Metastabil tidak bisa dihilangkan, hanya dibuat langka**

Sinyal dari luar tidak tahu kapan detakmu naik, jadi suatu saat pasti melanggar setup time. Peluang keluaran masih menggantung setelah waktu \`t\` mengecil secara eksponensial. Dua flip-flop berderet memberi waktu satu periode penuh untuk tenang.

\`MTBF = e^(t/τ) / (T0 × f_detak × f_data)\`

\`τ\` dan \`T0\` adalah sifat flip-flop-nya. Karena ada di pangkat, tambahan waktu sedikit saja mengubah jarak antar kegagalan dari detik menjadi ribuan tahun.
`,

  logicSyntax: [
    {
      bahasa: 'verilog',
      kode: String.raw`// Pencacah 0 sampai 9 dengan reset sinkron
always @(posedge clk)
    if (reset || hitung == 4'd9) hitung <= 4'd0;
    else                         hitung <= hitung + 4'd1;

// Sinkronisator dua tahap untuk tombol dari luar
always @(posedge clk) begin
    tahap1 <= tombol;      // boleh metastabil, jangan dipakai
    tahap2 <= tahap1;      // yang ini aman dipakai
end`,
      penjelasan: `
\`posedge clk\` berarti "hanya pada tepi naik detak". Semua yang ditulis di sini menjadi flip-flop.

Tanda \`<=\` memotret semua nilai **lama** dulu, baru mengubah semuanya serentak. Karena itu \`tahap2\` menerima \`tahap1\` yang lama, dan terbentuk dua flip-flop. Kalau ditulis dengan \`=\`, nilainya langsung mengalir dan hanya tersisa satu flip-flop.

Aturan yang aman: \`<=\` untuk blok berdetak, \`=\` untuk blok kombinasional.
`
    }
  ],

  kode: {
    python: String.raw`# Latch, flip-flop, pencacah, register geser, dan sinkronisator
import math

print("1) Latch dan flip-flop pada masukan yang sama")
detak = "0011001100110011"
data_ = "0110111010001101"
latch = ff = 0
lama, l, f = 0, "", ""
for c, d in zip(detak, data_):
    c, d = int(c), int(d)
    if c:
        latch = d                    # terbuka selama detak tinggi
    if c and not lama:
        ff = d                       # hanya di tepi naik
    lama = c
    l += str(latch)
    f += str(ff)
for nama, x in (("detak", detak), ("data", data_), ("latch", l), ("flip-flop", f)):
    print(f"   {nama:<10}" + "".join("▔" if b == "1" else "▁" for b in x))
print(f"   perubahan: latch {sum(a != b for a, b in zip(l, l[1:]))} kali, flip-flop {sum(a != b for a, b in zip(f, f[1:]))} kali")

print("\n2) Pencacah asinkron dari 7 ke 8: yang sempat terlihat")
n, lihat = 7, [7]
for bit in range(4):                 # bit membalik satu per satu
    n ^= 1 << bit
    lihat.append(n)
    if n >> bit & 1:                 # berhenti kalau tidak ada tepi turun
        break
print("   asinkron:", " -> ".join(map(str, lihat)))
print("   sinkron : 7 -> 8")

print("\n3) Kirim 0xB2 ke 74HC595 lewat dua kabel")
reg = 0
for i in range(7, -1, -1):
    reg = (reg << 1 | (0xB2 >> i & 1)) & 0xFF
    if i in (7, 4, 0):
        print(f"   sesudah {8 - i} denyut: {reg:08b}")

print("\n4) Detak tercepat")
for nama, logika in (("penjumlah berderet", 58.0), ("lookahead", 14.0)):
    T = 14 + logika + 20             # t_cq + t_logika + t_setup (ns)
    print(f"   {nama:<19} T = 14 + {logika:.0f} + 20 = {T:.0f} ns -> {1000 / T:.1f} MHz")

print("\n5) Jarak antar kegagalan sinkronisator (tau 0,5 ns, T0 0,1 ns)")
f_detak, f_data = 50e6, 1000
for sisa in (2, 5, 10, 18):
    mtbf = math.exp(sisa / 0.5) / (0.1e-9 * f_detak * f_data)
    satuan = f"{mtbf:.1f} detik" if mtbf < 3600 else (f"{mtbf / 3600:.1f} jam" if mtbf < 3e7 else f"{mtbf / 3.156e7:,.0f} tahun")
    print(f"   sisa waktu {sisa:>2} ns: sekali tiap {satuan}")`
  },

  output: `1) Latch dan flip-flop pada masukan yang sama
   detak     ▁▁▔▔▁▁▔▔▁▁▔▔▁▁▔▔
   data      ▁▔▔▁▔▔▔▁▔▁▁▁▔▔▁▔
   latch     ▁▁▔▁▁▁▔▁▁▁▁▁▁▁▁▔
   flip-flop ▁▁▔▔▔▔▔▔▔▔▁▁▁▁▁▁
   perubahan: latch 5 kali, flip-flop 2 kali

2) Pencacah asinkron dari 7 ke 8: yang sempat terlihat
   asinkron: 7 -> 6 -> 4 -> 0 -> 8
   sinkron : 7 -> 8

3) Kirim 0xB2 ke 74HC595 lewat dua kabel
   sesudah 1 denyut: 00000001
   sesudah 4 denyut: 00001011
   sesudah 8 denyut: 10110010

4) Detak tercepat
   penjumlah berderet  T = 14 + 58 + 20 = 92 ns -> 10.9 MHz
   lookahead           T = 14 + 14 + 20 = 48 ns -> 20.8 MHz

5) Jarak antar kegagalan sinkronisator (tau 0,5 ns, T0 0,1 ns)
   sisa waktu  2 ns: sekali tiap 10.9 detik
   sisa waktu  5 ns: sekali tiap 1.2 jam
   sisa waktu 10 ns: sekali tiap 3 tahun
   sisa waktu 18 ns: sekali tiap 27,320,859 tahun`,

  proyek: [
    {
      nama: 'Program deadlock pthread (tugas Sistem Operasi)',
      isi: `Di tugas Sistem Operasi, dua thread saling menunggu kunci yang dipegang lawannya dan berhenti selamanya. Di sana, saling menunggu adalah **bencana**.

Latch dibuat dari ide yang sama: dua gerbang yang saling bergantung. Bedanya, di sini saling menahan itu justru yang diinginkan, karena keadaan yang tidak berubah adalah **ingatan**.

Yang juga mirip adalah kegagalan yang tidak menentu. Saat \`sleep(1)\`-nya dihapus, programku macet di 117 dari 300 kali percobaan, dan sisanya lolos. Metastabil juga hanya muncul kalau sinyalnya datang pas di tepi detak. Lolos sekali dicoba tidak membuktikan apa pun, dan keduanya diperbaiki dengan **aturan**, bukan dengan mencoba lebih banyak.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memakai sinyal tombol langsung sebagai detak.', kenapa: 'Pantulan tombol menghasilkan banyak tepi, sehingga pencacah melompat.', benar: 'Pakai satu detak untuk semuanya, lalu deteksi perubahan tombol sesudah disinkronkan.' },
    { salah: 'Memasukkan satu sinyal luar ke beberapa flip-flop sekaligus.', kenapa: 'Sebagian bisa membacanya 0 dan sebagian 1 pada detak yang sama.', benar: 'Sinkronkan di satu tempat dulu, lalu sebarkan hasilnya.' },
    { salah: 'Mereset pencacah begitu angkanya menjadi 10.', kenapa: 'Angka 10 sempat muncul sesaat dan bisa memicu rangkaian lain.', benar: 'Kenali angka 9, lalu kembali ke 0 pada detak berikutnya.' },
    { salah: 'Memperlambat detak untuk memperbaiki pelanggaran hold.', kenapa: 'Hold tidak bergantung pada periode detak.', benar: 'Tambahkan tunda pada jalur yang terlalu pendek.' }
  ],

  analogi: `Bayangkan **foto bersama satu kelas**.

**Latch** seperti jendela yang dibuka: siapa pun yang bergerak langsung terlihat. **Flip-flop** seperti kamera: yang tercatat hanya posisi saat tombolnya ditekan.

**Setup time** adalah "jangan bergerak sebelum dijepret", dan **hold time** adalah "jangan langsung lari sesudahnya". Yang melanggar menjadi buram, itulah **metastabil**.

**Pencacah asinkron** seperti domino: kepingnya jatuh satu per satu. **Pencacah sinkron** seperti pasukan yang melangkah bersama begitu mendengar aba-aba.`,

  latihan: [
    'Kristal jam tangan bergetar 32.768 kali per detik. Berapa flip-flop T yang dibutuhkan untuk mendapat denyut 1 Hz?',
    'Rancang pencacah sinkron 3 bit yang menghitung 0, 1, 2, 3, 4, 5 lalu kembali ke 0. Tulis persamaan D untuk setiap bit.',
    'Flip-flop punya t_cq 8 ns dan t_setup 5 ns. Jalur logika terpanjangnya 27 ns. Berapa detak tercepatnya? Apa yang terjadi kalau dipaksa 30 MHz?',
    'Buat register geser dengan umpan balik (LFSR) 4 bit dan tunjukkan berapa langkah sebelum berulang.',
    'Kenapa sinkronisator dua flip-flop tidak boleh dipakai untuk memindahkan 8 bit data sekaligus? Apa gantinya?'
  ],
  kunci: [
    {
      petunjuk: 'Setiap flip-flop T membagi dua. Berapa kali 32.768 harus dibagi dua sampai menjadi 1?',
      jawab: `32.768 = 2^15, jadi **15 flip-flop**.

Angka 32.768 dipilih karena alasan ini. Kristalnya cukup kecil untuk jam tangan, di atas pendengaran manusia, dan pangkat dua, sehingga pembaginya hanya flip-flop tanpa gerbang tambahan.`
    },
    {
      petunjuk: `Tulis tabel keadaan sekarang dan berikutnya. Keadaan 6 dan 7 tidak pernah terjadi, jadi don't care.`,
      bahasa: 'python',
      kode: `def berikut(q2, q1, q0):
    d0 = 1 - q0
    d1 = (q1 & (1 - q0)) | ((1 - q2) & (1 - q1) & q0)
    d2 = (q2 & (1 - q0)) | (q1 & q0)
    return d2, d1, d0

q, jejak = (0, 0, 0), []
for _ in range(8):
    jejak.append(q[0] * 4 + q[1] * 2 + q[2])
    q = berikut(*q)
print("urutan:", jejak)
for awal in (6, 7):
    q = (awal >> 2 & 1, awal >> 1 & 1, awal & 1)
    n = berikut(*q)
    print(f"kalau tersesat di {awal}, berikutnya {n[0] * 4 + n[1] * 2 + n[2]}")`,
      keluaran: `urutan: [0, 1, 2, 3, 4, 5, 0, 1]
kalau tersesat di 6, berikutnya 7
kalau tersesat di 7, berikutnya 4`,
      catatan: `Persamaannya: D0 = Q0', D1 = Q1·Q0' + Q2'·Q1'·Q0, D2 = Q2·Q0' + Q1·Q0.

**Selalu periksa keadaan yang tidak dipakai.** Saat pertama dinyalakan, flip-flop bisa mulai dari 6 atau 7. Di sini keduanya kembali ke jalur yang benar, tetapi rancangan lain bisa terjebak selamanya di sana.`
    },
    {
      petunjuk: 'Jumlahkan ketiganya untuk mendapat periode terpendek.',
      jawab: `T = 8 + 27 + 5 = **40 ns** → 1 / 40 ns = **25 MHz**.

Pada 30 MHz periodenya 33,3 ns, kurang 6,7 ns. Flip-flop memotret sebelum jalur terpanjangnya selesai.

Yang membuatnya sulit dilacak adalah kegagalannya **bergantung data**. Hanya masukan yang melewati jalur terpanjang yang salah, dan hanya saat chipnya panas atau tegangannya turun. Itulah alasan komputer yang di-overclock bisa lulus uji sebentar, lalu gagal sesekali.`
    },
    {
      petunjuk: 'Masukan bit baru adalah XOR dari dua bit tertentu.',
      bahasa: 'python',
      kode: `def lfsr(s):
    return (s << 1 | (s >> 3 ^ s >> 2) & 1) & 15

s, jejak = 1, []
while s not in jejak:
    jejak.append(s)
    s = lfsr(s)
print("urutan:", jejak)
print("panjang:", len(jejak), "langkah")
print("dari 0 :", lfsr(0))`,
      keluaran: `urutan: [1, 2, 4, 9, 3, 6, 13, 10, 5, 11, 7, 15, 14, 12, 8]
panjang: 15 langkah
dari 0 : 0`,
      catatan: `15 langkah, yaitu semua keadaan **kecuali 0**. Dari 0 ia tidak pernah keluar, jadi nilai awalnya tidak boleh nol.

Dua gerbang saja menghasilkan urutan yang terlihat acak. LFSR dipakai untuk mengacak data sebelum dikirim, dan untuk menghitung CRC. Jangan dipakai untuk kunci rahasia: dari beberapa bit keluaran saja, seluruh urutannya bisa dihitung.`
    },
    {
      petunjuk: 'Kedelapan bit bisa tenang pada detak yang berbeda.',
      jawab: `Setiap bit punya sinkronisatornya sendiri. Kalau datanya berubah dari \`01111111\` ke \`10000000\` tepat di tepi detak, sebagian bit sudah baru dan sebagian masih lama. Yang terbaca selama satu detak bisa angka apa saja.

Gantinya:

- **Jabat tangan**: tahan datanya tetap, lalu sinkronkan **satu** bit "data siap". Penerima baru membaca datanya setelah bit itu tiba
- **FIFO dua detak**: untuk data yang mengalir terus. Penunjuknya dikirim dalam **kode Gray**, sehingga hanya satu bit yang berubah dan hasil terburuknya hanya terlambat satu langkah

Kode Gray dari topik pertama kembali dipakai di sini, untuk alasan yang sama.`
    }
  ]
});

TOPICS.push({
  id: 'sisdig-fsm',
  judul: 'Mesin Keadaan: Moore, Mealy & Penyederhanaan',
  kategori: 'sisdig',
  tag: ['FSM', 'Moore', 'Mealy', 'diagram keadaan', 'ASM', 'one-hot', 'reduksi keadaan', 'pendeteksi urutan'],
  ringkas: 'Cara membuat rangkaian yang bereaksi berbeda terhadap masukan yang sama, tergantung apa yang sudah terjadi sebelumnya.',

  fungsi: `**Merancang rangkaian yang bekerja menurut langkah: lampu lalu lintas, mesin penjual, atau pengendali memori.**

Terpakai di:

- **Unit kendali prosesor**: ambil, terjemahkan, jalankan, simpan
- **Protokol komunikasi**: tunggu tanda mulai, terima 8 bit, periksa paritas
- **Peralatan rumah**: mesin cuci berpindah dari isi air, cuci, bilas, ke peras
- **Kunci kombinasi**: hanya terbuka kalau urutannya benar`,

  feynman: {
    inti: `Rangkaian kombinasional seperti orang yang **tidak punya ingatan**. Ditanya "tombol ditekan, lalu apa?", jawabannya selalu sama.

Mesin keadaan punya ingatan kecil: "sekarang aku sedang di langkah mana". Jawabannya bergantung pada **keadaan** dan **masukan**.

Isinya tiga bagian: flip-flop yang mengingat keadaan, logika yang menentukan keadaan berikutnya, dan logika yang menentukan keluaran.

- **Moore**: keluaran hanya bergantung pada keadaan. Seperti lampu lalu lintas: selama di keadaan "hijau", lampunya hijau.
- **Mealy**: keluaran bergantung pada keadaan **dan** masukan saat ini. Lebih cepat satu detak, tetapi ikut berkedip kalau masukannya berkedip.

Merancangnya selalu mulai dari gambar: bulatan untuk keadaan, panah untuk perpindahan.`,
    istilah: [
      { awam: 'gambar bulatan dan panah', teknis: 'diagram keadaan' },
      { awam: 'keluaran hanya dari keadaan', teknis: 'mesin Moore' },
      { awam: 'keluaran dari keadaan dan masukan', teknis: 'mesin Mealy' },
      { awam: 'bagan alir khusus rangkaian digital', teknis: 'ASM (algorithmic state machine)' },
      { awam: 'satu flip-flop untuk setiap keadaan', teknis: 'one-hot encoding' }
    ],
    uji: [
      'Kenapa mesin Moore biasanya butuh lebih banyak keadaan daripada Mealy?',
      'Dua keadaan bisa digabung kalau apa?',
      'Kenapa FPGA sering memakai one-hot, padahal flip-flop-nya lebih banyak?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menggambar diagram keadaan dari kalimat, mengubahnya menjadi tabel, menyederhanakannya, dan menulisnya dalam Verilog.',
    alat: ['Kertas', 'Python', 'Opsional: papan FPGA pemula dan perangkat lunak sintesisnya'],
    langkah: [
      { judul: 'Tulis urutan kejadiannya', isi: 'Untuk kunci dengan sandi 1-0-1-1, tanyakan di setiap titik: "sejauh ini, bagian sandi mana yang sudah cocok?" Setiap jawaban yang berbeda adalah satu keadaan.' },
      { judul: 'Gambar panahnya', isi: 'Setiap keadaan harus punya panah untuk **semua** masukan yang mungkin. Dua masukan berarti dua panah keluar dari setiap bulatan.' },
      { judul: 'Perhatikan panah yang salah', isi: 'Kalau masukannya meleset, jangan langsung kembali ke awal. Cek dulu apakah ujungnya masih cocok dengan awal sandi.' },
      { judul: 'Buat tabelnya', isi: 'Kolom: keadaan sekarang, masukan, keadaan berikutnya, keluaran.' },
      { judul: 'Cari keadaan kembar', isi: 'Dua keadaan yang keluarannya sama dan selalu menuju keadaan yang setara boleh digabung.' },
      { judul: 'Pilih penomorannya', isi: 'Biner untuk hemat flip-flop, one-hot untuk logika yang lebih dangkal.' }
    ],
    cek: [
      'Dari setiap keadaan ada panah untuk setiap masukan',
      'Sandi yang tumpang tindih tetap dikenali',
      'Keadaan yang tidak terpakai punya jalan kembali ke awal'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: FSM tiga blok',

  konsep: `
**Moore dan Mealy untuk soal yang sama: mengenali 1011**

| Hal | Moore | Mealy |
|---|---|---|
| Banyak keadaan | 5 | 4 |
| Keluaran muncul | satu detak sesudah bit terakhir | pada detak yang sama |
| Kedipan di masukan | tidak memengaruhi keluaran | ikut muncul di keluaran |
| Cocok untuk | keluaran yang mengendalikan alat | sinyal di dalam chip yang butuh cepat |

**Menyederhanakan keadaan**

Dua keadaan **setara** kalau untuk setiap masukan keluarannya sama dan keadaan berikutnya setara. Cara mengerjakannya:

- Kelompokkan keadaan menurut keluarannya
- Pecah kelompok kalau anggotanya menuju kelompok yang berbeda
- Ulangi sampai tidak ada yang pecah lagi

Ini algoritma yang sama dengan menyederhanakan DFA di teori otomata.

**Memberi nomor keadaan**

| Cara | Flip-flop untuk 10 keadaan | Kelebihan |
|---|---|---|
| Biner | 4 | paling hemat flip-flop |
| Gray | 4 | satu bit berubah per langkah, hemat daya |
| One-hot | 10 | logikanya dangkal sehingga lebih cepat |

Di FPGA flip-flop melimpah, jadi one-hot sering menjadi pilihan. Di chip khusus, setiap flip-flop memakan luas.

**Diagram ASM**

Bagan ASM mirip bagan alir, tetapi satu blok berarti **satu detak**. Kotak persegi berisi keluaran Moore, belah ketupat berisi keputusan, dan kotak lonjong berisi keluaran Mealy. Semua yang ada di satu blok terjadi bersamaan, bukan berurutan.

**Pola tiga blok**

Menulis FSM dalam Verilog paling aman dengan memisahkan: register keadaan, logika keadaan berikutnya, dan logika keluaran. Keadaan yang tidak dikenal selalu diarahkan ke awal lewat \`default\`.
`,

  logicSyntax: [
    {
      bahasa: 'verilog',
      kode: String.raw`localparam AWAL = 2'd0, S1 = 2'd1, S10 = 2'd2, S101 = 2'd3;
reg [1:0] kini, lanjut;

always @(posedge clk)                    // 1. ingatan
    kini <= reset ? AWAL : lanjut;

always @(*) begin                        // 2. keadaan berikutnya
    case (kini)
        AWAL:    lanjut = masuk ? S1   : AWAL;
        S1:      lanjut = masuk ? S1   : S10;
        S10:     lanjut = masuk ? S101 : AWAL;
        S101:    lanjut = masuk ? S1   : S10;   // bukan AWAL: ujungnya masih cocok
        default: lanjut = AWAL;
    endcase
end

assign cocok = (kini == S101) && masuk;  // 3. keluaran Mealy`,
      penjelasan: `
Baris yang paling sering salah adalah \`S101\`. Sesudah 1-0-1, masukan 0 menghasilkan 1-0-1-0. Dua bit terakhirnya, 1-0, sudah cocok dengan awal sandi. Maka tujuannya **S10**, bukan AWAL.

Hal yang sama berlaku saat sandinya lengkap: 1-0-1-1 berakhir dengan 1, jadi pencarian berikutnya dimulai dari S1. Tanpa itu, urutan yang tumpang tindih terlewat.

\`default\` menjaga rangkaian saat pertama dinyalakan atau kalau gangguan membalik satu flip-flop.
`
    }
  ],

  kode: {
    python: String.raw`# Pendeteksi 1011 (Moore dan Mealy) dan penyederhanaan keadaan
def bangun_mealy(sandi):
    """Keadaan k = sudah cocok k bit. Tujuan dihitung dari ujung yang masih cocok."""
    tabel = {}
    for k in range(len(sandi)):
        for bit in "01":
            teks = sandi[:k] + bit
            keluar = int(teks == sandi)
            n = min(len(teks), len(sandi) - 1)
            while n and teks[-n:] != sandi[:n]:
                n -= 1
            tabel[k, bit] = (n, keluar)
    return tabel

sandi, aliran = "1011", "0101101101110"
mealy = bangun_mealy(sandi)

print("1) Tabel keadaan Mealy untuk", sandi)
print("   keadaan      masuk 0   masuk 1")
for k in range(4):
    a, b = mealy[k, "0"], mealy[k, "1"]
    print(f"   {k} cocok '{sandi[:k]:<3}'  {a[0]} / {a[1]}     {b[0]} / {b[1]}")

k, keluar = 0, ""
for bit in aliran:
    k, z = mealy[k, bit]
    keluar += str(z)
print("\n2) Dijalankan")
print("   masuk :", aliran)
print("   Mealy :", keluar)
print("   Moore :", "0" + keluar[:-1], " (terlambat satu detak)")
print("   dicari dengan teks:", sum(aliran[i:i + 4] == sandi for i in range(len(aliran))), "kali, ditemukan:", keluar.count("1"), "kali")

print("\n3) Menggabungkan keadaan kembar")
#        keadaan: (masuk 0, masuk 1, keluaran)
T = {"A": ("B", "C", 0), "B": ("D", "E", 0), "C": ("F", "G", 0), "D": ("A", "A", 0),
     "E": ("A", "A", 1), "F": ("A", "A", 0), "G": ("A", "A", 1)}
kelompok = {s: str(T[s][2]) for s in T}
putaran = 0
while True:
    baru = {s: (kelompok[s], kelompok[T[s][0]], kelompok[T[s][1]]) for s in T}
    nama = {v: str(i) for i, v in enumerate(sorted(set(baru.values())))}
    baru = {s: nama[baru[s]] for s in T}
    putaran += 1
    if len(set(baru.values())) == len(set(kelompok.values())):
        break
    kelompok = baru
hasil = {}
for s, g in baru.items():
    hasil.setdefault(g, []).append(s)
print(f"   {len(T)} keadaan menjadi {len(hasil)}:", " ".join("{" + ",".join(v) + "}" for v in hasil.values()))

print("\n4) Flip-flop yang dibutuhkan")
for n in (4, 10, 30):
    print(f"   {n:>2} keadaan: biner {(n - 1).bit_length()}, one-hot {n}")`
  },

  output: `1) Tabel keadaan Mealy untuk 1011
   keadaan      masuk 0   masuk 1
   0 cocok '   '  0 / 0     1 / 0
   1 cocok '1  '  2 / 0     1 / 0
   2 cocok '10 '  0 / 0     3 / 0
   3 cocok '101'  2 / 0     1 / 1

2) Dijalankan
   masuk : 0101101101110
   Mealy : 0000100100100
   Moore : 0000010010010  (terlambat satu detak)
   dicari dengan teks: 3 kali, ditemukan: 3 kali

3) Menggabungkan keadaan kembar
   7 keadaan menjadi 4: {A} {B,C} {D,F} {E,G}

4) Flip-flop yang dibutuhkan
    4 keadaan: biner 2, one-hot 4
   10 keadaan: biner 4, one-hot 10
   30 keadaan: biner 5, one-hot 30`,

  proyek: [
    {
      nama: 'Lampu lalu lintas adaptif dengan fuzzy Mamdani (proyek Logika Fuzzy)',
      isi: `Keluaran proyek fuzzy-ku hanya satu angka: lama lampu hijau, antara 10 dan 70 detik. Urutan lampunya sendiri, yaitu hijau, kuning, semua merah, lalu giliran arah lain, bukan urusan fuzzy.

Bagian itu adalah mesin keadaan, dan justru yang paling menyangkut keselamatan. Hasil fuzzy boleh meleset beberapa detik. Tetapi kedua arah **tidak boleh** hijau bersamaan, apa pun masukannya.

Dengan mesin Moore, jaminan itu bisa diperiksa dari tabelnya: lihat setiap keadaan, pastikan tidak ada satu pun yang menyalakan dua hijau. Keadaannya hanya enam, jadi bisa diperiksa semuanya. Fuzzy cukup mengisi waktu tunggunya, dan tidak pernah menyentuh lampu secara langsung.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengembalikan semua masukan yang salah ke keadaan awal.', kenapa: 'Urutan yang tumpang tindih terlewat, misalnya 1011 di dalam 1011011.', benar: 'Cek ujung terpanjang yang masih cocok dengan awal sandi.' },
    { salah: 'Tidak menulis default.', kenapa: 'Kalau rangkaian mulai dari keadaan yang tidak dikenal, ia bisa terjebak selamanya.', benar: 'Arahkan semua keadaan lain ke awal.' },
    { salah: 'Memakai keluaran Mealy langsung untuk mengendalikan motor.', kenapa: 'Kedipan pada masukan langsung sampai ke motor.', benar: 'Pakai Moore, atau simpan keluarannya di flip-flop dulu.' },
    { salah: 'Mencampur logika keadaan dan pencacah waktu dalam satu blok besar.', kenapa: 'Sulit diperiksa dan mudah menambah keadaan tanpa sengaja.', benar: 'Pisahkan pencacah, dan biarkan FSM hanya menerima sinyal "waktunya habis".' }
  ],

  analogi: `Bayangkan **satpam yang mengenali ketukan rahasia**: tok, diam, tok, tok.

Ia tidak mengingat semua bunyi sejak pagi. Ia hanya ingat satu hal: "sejauh ini, ketukan yang cocok sampai bagian mana". Itulah **keadaan**.

Kalau ketukannya meleset, satpam yang ceroboh kembali ke nol. Satpam yang teliti berpikir: "bunyi yang barusan bisa jadi awal ketukan yang baru".

**Moore** adalah satpam yang membuka pintu setelah duduk kembali dan yakin. **Mealy** membuka pintu tepat saat ketukan terakhir terdengar.`,

  latihan: [
    'Gambar tabel keadaan Mealy untuk mendeteksi urutan 110. Berapa keadaannya?',
    'Rancang mesin Moore untuk lampu lalu lintas dua arah dengan jeda semua merah. Sebutkan semua keadaan dan keluarannya, lalu buktikan tidak pernah ada dua hijau.',
    'Mesin penjual minuman seharga Rp5.000 menerima koin Rp1.000 dan uang Rp2.000. Berapa keadaannya? Buat simulasinya, termasuk kembalian.',
    'Kenapa kunci kombinasi sebaiknya tidak memberi tahu pada digit keberapa kesalahannya?',
    'Berapa keadaan paling sedikit untuk mesin yang mengeluarkan 1 kalau banyaknya angka 1 yang sudah masuk habis dibagi 3?'
  ],
  kunci: [
    {
      petunjuk: 'Keadaannya: belum cocok, sudah 1, dan sudah 11.',
      jawab: `Tiga keadaan:

| Keadaan | Masuk 0 | Masuk 1 |
|---|---|---|
| A (belum cocok) | A / 0 | B / 0 |
| B (sudah 1) | A / 0 | C / 0 |
| C (sudah 11) | A / **1** | C / 0 |

Yang perlu diperhatikan adalah C dengan masukan 1. Tiga angka 1 berturut-turut berakhir dengan 11, jadi tetap di **C**, tidak kembali ke B.`
    },
    {
      petunjuk: 'Setiap arah lewat tiga warna, ditambah jeda. Periksa keluaran setiap keadaan.',
      bahasa: 'python',
      kode: `FSM = [("utara hijau", "H", "M", 20), ("utara kuning", "K", "M", 3), ("semua merah", "M", "M", 2),
       ("timur hijau", "M", "H", 15), ("timur kuning", "M", "K", 3), ("semua merah", "M", "M", 2)]
print("keadaan        utara timur detik")
for nama, u, t, d in FSM:
    print(f"{nama:<14} {u}     {t}    {d}")
bahaya = [n for n, u, t, _ in FSM if "M" not in (u, t)]
print("keadaan berbahaya:", bahaya or "tidak ada")
print("satu putaran:", sum(d for *_, d in FSM), "detik")`,
      keluaran: `keadaan        utara timur detik
utara hijau    H     M    20
utara kuning   K     M    3
semua merah    M     M    2
timur hijau    M     H    15
timur kuning   M     K    3
semua merah    M     M    2
keadaan berbahaya: tidak ada
satu putaran: 45 detik`,
      catatan: `Syarat amannya ditulis sebagai kalimat yang bisa diperiksa: di setiap keadaan, minimal satu arah **merah**. Karena keluaran Moore hanya bergantung pada keadaan, enam baris itu sudah mencakup semua kemungkinan.

Lama hijaunya boleh diubah oleh fuzzy tanpa memengaruhi bukti ini.`
    },
    {
      petunjuk: 'Keadaan = uang yang sudah masuk. Apa yang terjadi kalau sudah Rp4.000 lalu dimasukkan Rp2.000?',
      bahasa: 'python',
      kode: `def mesin(masuk):
    saldo, catatan = 0, []
    for uang in masuk:
        saldo += uang
        if saldo >= 5000:
            catatan.append(f"{uang}: keluar minuman, kembali {saldo - 5000}")
            saldo = 0
        else:
            catatan.append(f"{uang}: saldo {saldo}")
    return catatan

for m in ([2000, 2000, 1000], [2000, 2000, 2000], [1000] * 5):
    print(" | ".join(mesin(m)))`,
      keluaran: `2000: saldo 2000 | 2000: saldo 4000 | 1000: keluar minuman, kembali 0
2000: saldo 2000 | 2000: saldo 4000 | 2000: keluar minuman, kembali 1000
1000: saldo 1000 | 1000: saldo 2000 | 1000: saldo 3000 | 1000: saldo 4000 | 1000: keluar minuman, kembali 0`,
      catatan: `**Lima keadaan**: saldo 0, 1.000, 2.000, 3.000, dan 4.000. Saldo 5.000 tidak perlu keadaan sendiri pada mesin Mealy, karena minumannya keluar saat itu juga dan saldonya kembali ke 0.

Kembaliannya hanya mungkin 0 atau 1.000, sebab saldo tertinggi 4.000 ditambah 2.000.`
    },
    {
      petunjuk: 'Bandingkan jumlah percobaan kalau penebaknya tahu digit pertama sudah benar.',
      jawab: `Untuk sandi 4 digit:

- Tanpa petunjuk: sampai 10 × 10 × 10 × 10 = **10.000** percobaan
- Dengan petunjuk per digit: 10 + 10 + 10 + 10 = **40** percobaan

Mesin keadaan yang ditulis apa adanya sering membocorkannya tanpa sengaja, misalnya lampu galat langsung menyala di digit yang salah. Rancangan yang aman menerima keempat digit dulu, baru menjawab, dan lama menunggunya selalu sama.`
    },
    {
      petunjuk: 'Yang perlu diingat bukan jumlahnya, melainkan sisanya.',
      jawab: `**Tiga keadaan**: sisa 0, 1, dan 2. Masukan 1 memindahkan ke sisa berikutnya, masukan 0 tidak mengubah apa pun. Keluarannya 1 di keadaan sisa 0.

Dua keadaan tidak cukup. Setelah satu angka 1 dan setelah dua angka 1, kelanjutannya berbeda: satu lagi angka 1 membuat yang kedua habis dibagi 3, sedangkan yang pertama tidak. Karena masa depannya berbeda, keduanya harus dibedakan.`
    }
  ]
});

TOPICS.push({
  id: 'sisdig-memori',
  judul: 'Memori, PLD & FPGA',
  kategori: 'sisdig',
  tag: ['ROM', 'SRAM', 'DRAM', 'Flash', 'dekoder alamat', 'PLA', 'PAL', 'CPLD', 'FPGA', 'LUT', 'Verilog'],
  ringkas: 'Memori adalah tabel yang dibaca dengan alamat. Kalau tabelnya kecil dan ada ribuan, yang kamu dapat adalah FPGA: chip yang rangkaiannya bisa ditulis ulang.',

  fungsi: `**Menyimpan data di chip, menyusun beberapa chip menjadi memori besar, dan membuat rangkaian sendiri tanpa pabrik.**

Terpakai di:

- **Menentukan peta memori** papan mikroprosesor
- **Membuat fungsi rumit** dengan tabel di ROM, misalnya tabel sinus
- **Purwarupa chip**: rancangan diuji di FPGA sebelum dicetak
- **Pemrosesan cepat**: kartu jaringan, kamera, dan radar memakai FPGA karena banyak hal dikerjakan bersamaan`,

  feynman: {
    inti: `Kamu belum hafal perkalian, jadi semua jawabannya kamu tulis di tabel dan ditempel di dinding. Ditanya 7 × 8, kamu tidak menghitung. Kamu **melihat**.

**Memori** adalah tabel seperti itu, berbentuk lemari loker bernomor. Sebutkan nomornya (**alamat**), dan isinya keluar. Dengan 10 kabel alamat, ada 1.024 loker.

- **ROM**: isinya tetap walaupun listrik mati
- **SRAM**: cepat, tetapi setiap bit butuh 6 transistor
- **DRAM**: setiap bit hanya ember kecil yang bocor, jadi harus **diisi ulang** terus-menerus

Sekarang akalnya. Kalau semua jawaban sudah ditulis di loker, loker itu bisa menggantikan rangkaian logika apa saja.

**FPGA** adalah chip berisi ribuan tabel kecil seperti itu, lengkap dengan flip-flop dan kabel yang sambungannya bisa diatur. "Memprogram" FPGA berarti mengisi tabel dan menyambung kabel, bukan memberi perintah yang dijalankan satu per satu.`,
    istilah: [
      { awam: 'nomor loker', teknis: 'alamat' },
      { awam: 'harus diisi ulang supaya tidak hilang', teknis: 'refresh (DRAM)' },
      { awam: 'tabel kecil yang menjadi gerbang apa saja', teknis: 'LUT (lookup table)' },
      { awam: 'chip yang rangkaiannya bisa ditulis ulang', teknis: 'FPGA' },
      { awam: 'bahasa untuk menggambarkan rangkaian', teknis: 'HDL (Verilog, VHDL)' }
    ],
    uji: [
      'Berapa kabel alamat yang dibutuhkan untuk 64 KB?',
      'Kenapa DRAM lebih murah per bit tetapi lebih rumit dipakai daripada SRAM?',
      'Apa bedanya memprogram FPGA dengan memprogram mikrokontroler?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun beberapa chip memori menjadi satu ruang alamat, menulis dekodernya, dan memperkirakan kebutuhan LUT suatu fungsi.',
    alat: ['Kertas', 'Python', 'Opsional: papan FPGA pemula, perangkat lunak sintesis dari pabriknya, atau penyimulasi Verilog sumber terbuka'],
    langkah: [
      { judul: 'Hitung kabel alamatnya', isi: 'Untuk chip 8 KB: 2^13 = 8.192, jadi 13 kabel. Prosesor dengan 16 kabel punya 3 kabel sisa untuk memilih chip.' },
      { judul: 'Bagi ruang alamatnya', isi: 'Tiga kabel sisa berarti 8 blok berukuran 8 KB. Tentukan blok mana untuk ROM, RAM, dan perangkat.' },
      { judul: 'Pasang dekoder', isi: 'Sambungkan tiga kabel teratas ke 74HC138. Setiap keluarannya mengaktifkan satu chip.' },
      { judul: 'Periksa tumpang tindih', isi: 'Ambil alamat pertama dan terakhir setiap blok. Pastikan tepat satu chip yang aktif.' },
      { judul: 'Tulis fungsi sebagai tabel', isi: 'Untuk fungsi empat variabel, tulis 16 bit isi LUT. Bandingkan dengan jumlah gerbangnya.' }
    ],
    cek: [
      'Setiap alamat mengaktifkan paling banyak satu chip',
      'Alamat awal setelah reset jatuh di ROM, bukan di RAM',
      'Fungsi yang lebih dari jumlah masukan LUT dipecah menjadi beberapa LUT'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: memori dan LUT dalam Verilog',

  konsep: `
**Membandingkan jenis memori**

| Jenis | Hilang saat mati? | Isi satu bit | Kecepatan baca | Dipakai untuk |
|---|---|---|---|---|
| SRAM | ya | 6 transistor | sekitar 1–10 ns | cache, register |
| DRAM | ya, dan perlu refresh | 1 transistor + 1 kapasitor | sekitar 50 ns | memori utama |
| Flash NOR | tidak | 1 transistor khusus | sekitar 50–100 ns | program mikrokontroler |
| Flash NAND | tidak | 1 transistor, dibaca per halaman | puluhan µs per halaman | SSD, kartu memori |
| EEPROM | tidak | 2 transistor | lambat, bisa ditulis per byte | pengaturan alat |

Angkanya kisaran, bukan janji. Lembar data yang menentukan.

**Memperbesar memori**

- **Memperlebar kata**: dua chip 8 bit dipasang sejajar dengan alamat yang sama → 16 bit
- **Memperbanyak alamat**: beberapa chip berbagi kabel data, dipilih oleh dekoder dari kabel alamat teratas

**Tangga perangkat yang bisa diprogram**

| Jenis | Isi | Kapasitas |
|---|---|---|
| PROM | AND tetap, OR bisa diatur | tabel penuh |
| PAL | AND bisa diatur, OR tetap | puluhan sampai ratusan gerbang |
| PLA | keduanya bisa diatur | lebih luwes, lebih lambat |
| CPLD | banyak PAL dan sambungan di tengah | ribuan gerbang, langsung aktif saat dinyalakan |
| FPGA | LUT, flip-flop, blok RAM, pengali | ribuan sampai jutaan LUT |

**Alur kerja FPGA**

Tulis HDL → **simulasi** → **sintesis** (menjadi LUT dan flip-flop) → **penempatan dan penyambungan** → **analisis waktu** → bitstream → papan.

Simulasi yang benar belum berarti papannya bekerja. Analisis waktu memeriksa apakah jalur terpanjang masih muat dalam satu periode detak. Itu dibahas di topik flip-flop.

**FPGA bukan prosesor yang cepat**

Detaknya sering hanya 50 sampai 300 MHz, jauh di bawah laptop. Kelebihannya adalah **bersamaan**: 200 pengali bekerja di setiap detak, dan waktunya selalu sama persis.
`,

  logicSyntax: [
    {
      bahasa: 'verilog',
      kode: String.raw`// RAM 1.024 x 8 yang akan ditempatkan di blok RAM
reg [7:0] ram [0:1023];
always @(posedge clk) begin
    if (tulis) ram[alamat] <= masuk;
    keluar <= ram[alamat];              // baca berdetak: hasilnya satu detak kemudian
end

// Fungsi 4 variabel sebagai isi LUT: suara terbanyak dari 4 (minimal 3)
localparam [15:0] ISI = 16'b1110_1000_1000_0000;
wire diterima = ISI[{a, b, c, d}];`,
      penjelasan: `
Dua cara menulis yang mirip bisa menghasilkan rangkaian yang jauh berbeda. Dengan \`keluar <= ram[alamat]\`, alat sintesis memakai **blok RAM** yang tersedia. Kalau dibaca tanpa detak, blok itu tidak bisa dipakai, dan memori 1 KB menghabiskan ratusan LUT.

\`ISI[{a, b, c, d}]\` adalah LUT dalam bentuk paling telanjang: gabungkan empat masukan menjadi alamat 0 sampai 15, lalu ambil satu bit. Alat sintesis mengubah semua gerbang yang kamu tulis menjadi tabel seperti ini.
`
    }
  ],

  kode: {
    python: String.raw`# Peta memori, refresh DRAM, dan fungsi logika sebagai LUT
import math

print("1) Kabel alamat")
for nama, byte in (("1 KB", 1024), ("8 KB", 8192), ("64 KB", 65536), ("4 GB", 2 ** 32)):
    print(f"   {nama:>5}: {int(math.log2(byte))} kabel")

print("\n2) Dekoder alamat: 16 kabel, chip 8 KB")
PETA = {0: "ROM", 1: "ROM", 2: "RAM", 3: "RAM", 6: "perangkat"}
for a in (0x0000, 0x3FFF, 0x4000, 0x7FFF, 0x8000, 0xC010):
    blok = a >> 13
    print(f"   {a:04X}: tiga bit atas {blok:03b} -> blok {blok} {PETA.get(blok, '(kosong)')}, di dalam chip {a & 0x1FFF:04X}")

print("\n3) Berapa waktu DRAM habis untuk refresh?")
baris, periode_ms, sekali_ns = 8192, 64, 350
sibuk = baris * sekali_ns / (periode_ms * 1e6)
print(f"   {baris} kali tiap {periode_ms} ms, masing-masing {sekali_ns} ns -> {sibuk:.1%} waktunya")

print("\n4) Fungsi empat variabel sebagai isi LUT")
FUNGSI = {"AND 4 masukan": lambda a, b, c, d: a & b & c & d,
          "XOR 4 masukan": lambda a, b, c, d: a ^ b ^ c ^ d,
          "minimal 3 dari 4": lambda a, b, c, d: a + b + c + d >= 3,
          "D kalau A, selain itu B": lambda a, b, c, d: d if a else b}
for nama, f in FUNGSI.items():
    isi = sum(int(f(i >> 3 & 1, i >> 2 & 1, i >> 1 & 1, i & 1)) << i for i in range(16))
    print(f"   {nama:<24} {isi:016b}  (0x{isi:04X})")
print("   semuanya tepat 1 LUT; fungsi yang mungkin:", 2 ** 16)

print("\n5) LUT untuk XOR banyak masukan (LUT 4 masukan)")
for n in (4, 8, 16, 64):
    lut, tingkat, sisa = 0, 0, n
    while sisa > 1:
        pakai = math.ceil(sisa / 4)
        lut += pakai
        sisa = pakai
        tingkat += 1
    print(f"   {n:>2} masukan: {lut:>2} LUT, {tingkat} tingkat")`
  },

  output: `1) Kabel alamat
    1 KB: 10 kabel
    8 KB: 13 kabel
   64 KB: 16 kabel
    4 GB: 32 kabel

2) Dekoder alamat: 16 kabel, chip 8 KB
   0000: tiga bit atas 000 -> blok 0 ROM, di dalam chip 0000
   3FFF: tiga bit atas 001 -> blok 1 ROM, di dalam chip 1FFF
   4000: tiga bit atas 010 -> blok 2 RAM, di dalam chip 0000
   7FFF: tiga bit atas 011 -> blok 3 RAM, di dalam chip 1FFF
   8000: tiga bit atas 100 -> blok 4 (kosong), di dalam chip 0000
   C010: tiga bit atas 110 -> blok 6 perangkat, di dalam chip 0010

3) Berapa waktu DRAM habis untuk refresh?
   8192 kali tiap 64 ms, masing-masing 350 ns -> 4.5% waktunya

4) Fungsi empat variabel sebagai isi LUT
   AND 4 masukan            1000000000000000  (0x8000)
   XOR 4 masukan            0110100110010110  (0x6996)
   minimal 3 dari 4         1110100010000000  (0xE880)
   D kalau A, selain itu B  1010101011110000  (0xAAF0)
   semuanya tepat 1 LUT; fungsi yang mungkin: 65536

5) LUT untuk XOR banyak masukan (LUT 4 masukan)
    4 masukan:  1 LUT, 1 tingkat
    8 masukan:  3 LUT, 2 tingkat
   16 masukan:  5 LUT, 2 tingkat
   64 masukan: 21 LUT, 3 tingkat`,

  proyek: [
    {
      nama: 'Situs catatan kuliah ini',
      isi: `Pencarian di situs ini tidak membaca 500 lebih topik setiap kali kamu mengetik. Sebelum terbit, sebuah skrip menyusun **indeks** yang berisi jawabannya, dan browser tinggal melihat tabel itu.

Itu gagasan yang sama dengan LUT: **hitung dulu semua jawabannya, simpan di tabel, lalu cukup baca**. Yang dibayar adalah ruang, dan yang didapat adalah waktu yang singkat dan selalu sama.

Batasnya juga sama. LUT empat masukan punya 16 kotak. Kalau masukannya 20, kotaknya sudah sejuta. Karena itu FPGA memecah fungsi besar menjadi banyak tabel kecil, dan aku memecah indeks menjadi kata, bukan menyimpan jawaban untuk setiap kalimat yang mungkin diketik.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengira kode Verilog dijalankan baris demi baris.', kenapa: 'Semua blok bekerja bersamaan. Urutan penulisannya tidak menentukan urutan kejadian.', benar: 'Bayangkan rangkaiannya dulu, baru tulis HDL-nya.' },
    { salah: 'Membiarkan sebagian alamat mengaktifkan dua chip.', kenapa: 'Keduanya mengeluarkan data ke kabel yang sama dan saling melawan.', benar: 'Periksa alamat awal dan akhir setiap blok, dan pakai dekoder dengan enable.' },
    { salah: 'Menulis nilai awal RAM lalu berharap isinya tetap setelah reset.', kenapa: 'Reset tidak menghapus maupun mengembalikan isi RAM.', benar: 'Isi ulang lewat rangkaian pengisi kalau memang dibutuhkan.' },
    { salah: 'Langsung menguji di papan tanpa simulasi.', kenapa: 'Di papan hanya terlihat "tidak jalan", tanpa petunjuk di mana.', benar: 'Buat testbench dan lihat gelombangnya lebih dulu.' }
  ],

  analogi: `Bayangkan **papan stopkontak raksasa** berisi ribuan kotak kecil. Setiap kotak punya empat lubang masuk, satu lubang keluar, dan secarik kertas berisi 16 jawaban.

Kamu tidak menyuruh kotaknya "bekerja". Kamu hanya **menulis kertasnya** dan **memasang kabelnya**. Begitu listrik menyala, semuanya bekerja bersamaan. Itulah **FPGA**.

**Mikrokontroler** seperti satu juru masak yang sangat cepat membaca resep dari atas ke bawah. **FPGA** seperti seribu juru masak yang masing-masing hanya bisa satu gerakan, tetapi semuanya bergerak di setiap detak.`,

  latihan: [
    'Susun memori 32 K × 16 dari chip 16 K × 8. Berapa chip yang dibutuhkan dan bagaimana susunannya?',
    `Isi LUT untuk fungsi Y = A·B' + C·D adalah angka heksadesimal berapa? Urutan alamatnya {A,B,C,D}.`,
    'Kenapa blok RAM di FPGA dibaca dengan detak, dan apa akibatnya untuk rancanganmu?',
    'Simulasikan memori dengan dekoder: tulis ke beberapa alamat, lalu tunjukkan bahwa alamat di luar peta tidak menyimpan apa pun.',
    'Kapan sebaiknya memilih mikrokontroler, dan kapan FPGA? Beri dua contoh untuk masing-masing.'
  ],
  kunci: [
    {
      petunjuk: 'Lebarnya dua kali, alamatnya juga dua kali.',
      jawab: `**Empat chip.**

- Dua chip sejajar menghasilkan 16 K × 16 (byte rendah dan byte tinggi)
- Dua pasang seperti itu menghasilkan 32 K × 16

Kabel alamat A0 sampai A13 masuk ke semua chip. A14 memilih pasangan: A14 = 0 untuk pasangan pertama, A14 = 1 untuk pasangan kedua. Cukup satu gerbang NOT, tidak perlu dekoder.`
    },
    {
      petunjuk: 'Hitung nilai Y untuk 16 alamat, lalu tulis dari alamat 15 di kiri ke alamat 0 di kanan.',
      bahasa: 'python',
      kode: `isi = 0
for i in range(16):
    a, b, c, d = i >> 3 & 1, i >> 2 & 1, i >> 1 & 1, i & 1
    y = (a & (1 - b)) | (c & d)
    isi |= y << i
    if i % 4 == 0:
        print(f"alamat {i:>2}-{i + 3:>2}:", end=" ")
    print(y, end="\\n" if i % 4 == 3 else " ")
print(f"isi LUT: {isi:016b} = 0x{isi:04X}")`,
      keluaran: `alamat  0- 3: 0 0 0 1
alamat  4- 7: 0 0 0 1
alamat  8-11: 1 1 1 1
alamat 12-15: 0 0 0 1
isi LUT: 1000111110001000 = 0x8F88`,
      catatan: 'Bagian yang mudah terbalik adalah urutannya. Alamat 0 ada di bit **paling kanan**. Kalau kamu menyalin kolom tabel kebenaran dari atas ke bawah menjadi kiri ke kanan, isinya terbalik dan fungsinya menjadi lain.'
    },
    {
      petunjuk: 'Apa yang dilakukan flip-flop di keluarannya terhadap jalur terpanjang?',
      jawab: `Membaca dari ribuan sel butuh waktu. Kalau hasilnya langsung mengalir ke logika berikutnya, waktu itu menambah jalur terpanjang dan memperlambat **seluruh** rancangan. Dengan flip-flop di keluarannya, pembacaan mendapat satu periode sendiri.

Akibatnya data baru tersedia **satu detak sesudah** alamatnya diberikan. Mesin keadaan yang membaca memori butuh satu keadaan tambahan untuk menunggu. Kesalahan yang paling umum adalah memakai data pada detak yang sama, sehingga yang terbaca adalah isi alamat **sebelumnya**.`
    },
    {
      petunjuk: 'Tiga bit teratas memilih blok. Blok yang tidak ada di peta tidak melakukan apa-apa.',
      bahasa: 'python',
      kode: `class Papan:
    def __init__(self):
        self.ram = {b: bytearray(8192) for b in (2, 3)}
        self.rom = {0: bytes([0xC3] * 8192)}

    def baca(self, a):
        blok, dalam = a >> 13, a & 0x1FFF
        if blok in self.rom:
            return self.rom[blok][dalam]
        if blok in self.ram:
            return self.ram[blok][dalam]
        return 0xFF                      # tidak ada yang menjawab

    def tulis(self, a, v):
        blok, dalam = a >> 13, a & 0x1FFF
        if blok in self.ram:
            self.ram[blok][dalam] = v

p = Papan()
for a, v in ((0x4000, 11), (0x7FFF, 22), (0x0000, 33), (0xA000, 44)):
    p.tulis(a, v)
    print(f"tulis {v} ke {a:04X}, terbaca {p.baca(a)}")`,
      keluaran: `tulis 11 ke 4000, terbaca 11
tulis 22 ke 7FFF, terbaca 22
tulis 33 ke 0000, terbaca 195
tulis 44 ke A000, terbaca 255`,
      catatan: `Menulis ke ROM dan ke alamat kosong **tidak menghasilkan galat**. Prosesor tidak tahu bahwa tidak ada yang mendengarkan. Itu salah satu bug tersulit di papan buatan sendiri: programnya berjalan terus dengan data yang tidak pernah tersimpan.

Nilai 255 pada alamat kosong umum terjadi karena resistor pull-up menarik kabel data ke 1.`
    },
    {
      petunjuk: 'Tanyakan: apakah pekerjaannya berurutan, atau harus terjadi bersamaan dengan waktu yang pasti?',
      jawab: `**Mikrokontroler**, karena pekerjaannya berurutan dan kecepatannya cukup:

- Alat penyiram tanaman yang membaca sensor tiap menit
- Termostat dengan layar dan tombol

**FPGA**, karena banyak hal harus terjadi bersamaan dengan waktu yang pasti:

- Memproses gambar kamera 60 bingkai per detik, piksel demi piksel saat datanya masih mengalir
- Mengukur 32 sinyal dengan ketelitian beberapa nanodetik

Kalau ragu, mulai dari mikrokontroler. Harganya lebih murah, dayanya lebih kecil, dan memperbaiki kesalahannya jauh lebih cepat.`
    }
  ]
});

TOPICS.push({
  id: 'sisdig-konversi',
  judul: 'ADC, DAC & Multivibrator 555',
  kategori: 'sisdig',
  tag: ['DAC R-2R', 'ADC SAR', 'flash ADC', 'sigma-delta', 'Nyquist', 'aliasing', 'sample and hold', 'IC 555', 'Schmitt trigger'],
  ringkas: 'Dunia luar berubah halus, sedangkan komputer hanya kenal tangga. Topik ini tentang membuat dan menuruni tangga itu tanpa kehilangan yang penting.',

  fungsi: `**Menghubungkan rangkaian digital dengan suara, suhu, cahaya, dan waktu.**

Terpakai di:

- **Kartu suara**: ADC untuk mikrofon, DAC untuk pengeras suara
- **Timbangan digital**: ADC sigma-delta 24 bit yang lambat tetapi sangat teliti
- **Osiloskop**: ADC flash yang mengambil miliaran cuplikan per detik
- **Lampu kedip dan pewaktu sederhana**: satu IC 555, dua resistor, satu kapasitor`,

  feynman: {
    inti: `Coba buat lereng bukit dari balok mainan. Dari jauh mirip, tetapi lerengnya menjadi **anak tangga**. Makin kecil baloknya, makin halus. Dunia nyata adalah lereng, dan komputer hanya punya balok.

- **ADC** mengubah tegangan menjadi angka. Cara yang paling umum (SAR) seperti menebak angka dari tengah: terlalu besar atau terlalu kecil? Untuk 10 bit cukup 10 tebakan
- **DAC** mengubah angka menjadi tegangan. Setiap bit adalah balok yang tingginya setengah dari sebelumnya: 2,5 V, 1,25 V, 0,625 V. Tumpuk yang bernilai 1

Ada dua hal yang hilang. Pertama, **halusnya**, karena dibulatkan ke anak tangga terdekat. Kedua, **kejadian di antara dua pengukuran**. Roda mobil di film kadang tampak berputar mundur, karena kameranya terlalu jarang memotret. Itu disebut **aliasing**, dan setelah terjadi tidak bisa diperbaiki.

**Multivibrator** membuat detaknya sendiri: kapasitor diisi sampai batasnya, dikosongkan, lalu diisi lagi.`,
    istilah: [
      { awam: 'angka menjadi tegangan', teknis: 'DAC' },
      { awam: 'tegangan menjadi angka', teknis: 'ADC' },
      { awam: 'menimbang dari yang terbesar', teknis: 'SAR (successive approximation)' },
      { awam: 'sinyal cepat yang menyamar menjadi lambat', teknis: 'aliasing' },
      { awam: 'membekukan tegangan selama diukur', teknis: 'sample and hold' }
    ],
    uji: [
      'Kenapa ADC 10 bit jenis SAR hanya butuh 10 langkah, bukan 1.024?',
      'Kenapa penyaring anti-alias harus dipasang sebelum ADC, bukan sesudahnya?',
      'Kenapa roda mobil di film kadang tampak berputar mundur?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung keluaran DAC R-2R, menjalankan SAR di kertas, memilih laju cuplik, dan merancang pewaktu 555.',
    alat: ['Kertas', 'Python', 'Opsional: IC 555, resistor, kapasitor, 9 resistor untuk R-2R, multimeter'],
    langkah: [
      { judul: 'Rakit DAC 4 bit', isi: 'Pakai resistor R dan 2R saja. Beri masukan 0 sampai 15 dari pencacah, lalu ukur tegangannya. Hasilnya harus tangga yang rata.' },
      { judul: 'Jalankan SAR dengan tangan', isi: 'Tegangan 3,3 V, acuan 5 V, 4 bit. Coba 2,5: masih di bawah, simpan. Coba 3,75: terlalu tinggi, buang. Lanjutkan.' },
      { judul: 'Tentukan laju cuplik', isi: 'Tulis frekuensi tertinggi yang kamu perlukan. Cuplik minimal 2 kali lipat secara teori, dan 5 sampai 10 kali lipat dalam praktik.' },
      { judul: 'Pasang penyaring', isi: 'Hambat semua yang di atas setengah laju cuplik sebelum masuk ADC.' },
      { judul: 'Hitung nilai 555', isi: 'Pilih kapasitornya dulu, karena pilihan nilainya lebih sedikit. Setelah itu hitung resistornya.' }
    ],
    cek: [
      'Tangga DAC tidak pernah turun saat angkanya naik',
      'Hasil SAR sama dengan pembulatan ke bawah dari tegangan / satu langkah',
      'Frekuensi tertinggi yang masuk ADC kurang dari setengah laju cuplik'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: ADC SAR dalam sepuluh baris',

  konsep: `
**DAC R-2R**

DAC berbobot butuh resistor 1R, 2R, 4R, sampai 128R untuk 8 bit. Sulit membuat semuanya setepat itu. Tangga **R-2R** hanya butuh dua nilai, karena setiap simpulnya selalu membagi dua.

\`V = Vref × angka / 2^n\`

**Empat jenis ADC**

| Jenis | Cara kerja | Kecepatan | Ketelitian | Dipakai di |
|---|---|---|---|---|
| Flash | 2^n − 1 pembanding sekaligus | tercepat | 6–8 bit | osiloskop, radar |
| SAR | menimbang bit demi bit | puluhan ribu sampai jutaan per detik | 8–18 bit | mikrokontroler |
| Dual slope | menghitung waktu mengisi dan mengosongkan | lambat | tinggi, tahan derau listrik | multimeter |
| Sigma-delta | mencuplik sangat cepat 1 bit, lalu dirata-ratakan | lambat sampai sedang | 16–24 bit | suara, timbangan |

ADC flash 8 bit butuh 255 pembanding. Menambah satu bit berarti menggandakannya, jadi cara ini berhenti sekitar 8 bit.

**Sample and hold**

SAR butuh beberapa langkah. Kalau tegangannya berubah di tengah jalan, bit-bitnya berasal dari saat yang berbeda. Rangkaian sample and hold membekukannya di kapasitor kecil dulu.

**Derau pembulatan**

Untuk sinyal sinus penuh, perbandingan sinyal terhadap derau pembulatan kira-kira \`6,02 × n + 1,76 dB\`. Setiap bit menambah 6 dB. CD audio 16 bit memberi sekitar 98 dB.

**Multivibrator**

- **Astabil**: tidak punya keadaan tenang, jadi terus berdetak → lampu kedip, detak
- **Monostabil**: sekali dipicu, menyala selama waktu tertentu → pewaktu, penyaring pantulan tombol
- **Bistabil**: dua keadaan tenang → itulah latch

**IC 555 sebagai astabil**: kapasitor naik-turun antara 1/3 dan 2/3 tegangan catu.

- Waktu nyala = 0,693 × (R1 + R2) × C
- Waktu mati = 0,693 × R2 × C

Angka 0,693 adalah ln 2, dan catu dayanya tidak muncul di rumus. Itulah sebabnya 555 tetap stabil walaupun baterainya melemah.

**Schmitt trigger** punya dua ambang: naik di 3 V, turun di 2 V. Sinyal yang bergetar di sekitar satu nilai tidak membuat keluarannya ikut bergetar.
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: String.raw`unsigned sar(double v, double vref, int bit) {
    unsigned hasil = 0;
    for (int i = bit - 1; i >= 0; i--) {
        hasil |= 1u << i;                                  /* coba pasang bit ini */
        double tebakan = vref * hasil / (1u << bit);       /* keluaran DAC di dalamnya */
        if (tebakan > v) hasil &= ~(1u << i);              /* terlalu tinggi: lepas lagi */
    }
    return hasil;
}`,
      penjelasan: `
Ini **pencarian biner** dalam bentuk rangkaian. Setiap langkah membuang setengah dari kemungkinan yang tersisa.

Di dalam ADC SAR memang ada DAC. ADC jenis ini bekerja dengan menebak angka, mengubah tebakannya menjadi tegangan, lalu bertanya kepada **satu** pembanding: terlalu tinggi atau belum?

Karena langkahnya tetap, waktunya juga tetap, apa pun tegangan masukannya. ATmega328P butuh 13 detak ADC untuk 10 bit: sepuluh untuk menebak, sisanya untuk membekukan masukan dan menyimpan hasil.
`
    }
  ],

  kode: {
    c: String.raw`/* DAC R-2R, ADC SAR, aliasing, dan IC 555 */
#include <stdio.h>
#include <math.h>
#define PI 3.14159265358979

static unsigned sar(double v, double vref, int bit, int cetak) {
    unsigned hasil = 0;
    for (int i = bit - 1; i >= 0; i--) {
        hasil |= 1u << i;
        double tebakan = vref * hasil / (1u << bit);
        int lebih = tebakan > v;
        if (cetak) printf("   coba bit %d: %.4f V %s\n", i, tebakan, lebih ? "terlalu tinggi, lepas" : "masih muat, simpan");
        if (lebih) hasil &= ~(1u << i);
    }
    return hasil;
}

/* Tangga R-2R dihitung dari ujungnya, simpul demi simpul (Thevenin) */
static double r2r(unsigned angka, int bit, double vref) {
    double v = 0, r = 2;                     /* ujung: 2R ke tanah */
    for (int i = 0; i < bit; i++) {
        double masuk = (angka >> i & 1) ? vref : 0;
        v = (v * 2 + masuk * r) / (r + 2);   /* digabung dengan cabang 2R */
        r = r * 2 / (r + 2) + 1;             /* lalu lewat resistor R */
    }
    return v;
}

int main(void) {
    printf("1) DAC R-2R 4 bit, acuan 5 V\n");
    unsigned uji[] = {1, 2, 8, 10, 15};
    for (int i = 0; i < 5; i++)
        printf("   %2u: rangkaian %.4f V, rumus %.4f V\n", uji[i], r2r(uji[i], 4, 5), 5.0 * uji[i] / 16);

    printf("\n2) ADC SAR 4 bit untuk 3,30 V\n");
    unsigned h = sar(3.30, 5, 4, 1);
    printf("   hasil %u, yaitu %.4f V (selisih %.4f V)\n", h, 5.0 * h / 16, 3.30 - 5.0 * h / 16);

    printf("\n3) Aliasing: dicuplik 1000 kali per detik\n");
    double f[] = {100, 400, 900, 1100};
    for (int k = 0; k < 4; k++) {
        printf("   %4.0f Hz:", f[k]);
        for (int n = 0; n < 6; n++) printf(" %6.3f", cos(2 * PI * f[k] * n / 1000));
        double tampak = fabs(f[k] - 1000 * round(f[k] / 1000));
        printf("  -> tampak %.0f Hz\n", tampak);
    }

    printf("\n4) Derau pembulatan sinus penuh\n");
    int bit[] = {8, 10, 16};
    for (int k = 0; k < 3; k++) {
        double q = 2.0 / pow(2, bit[k]), s = 0, d = 0;
        for (int n = 0; n < 100000; n++) {
            double x = sin(2 * PI * n * 0.0137), y = q * (floor(x / q) + 0.5);
            s += x * x; d += (x - y) * (x - y);
        }
        printf("   %2d bit: diukur %.1f dB, rumus %.1f dB\n", bit[k], 10 * log10(s / d), 6.02 * bit[k] + 1.76);
    }

    printf("\n5) IC 555 astabil, C = 10 uF, R1 = 1 k\n");
    double r2[] = {10e3, 68e3};
    for (int k = 0; k < 2; k++) {
        double t1 = 0.693 * (1e3 + r2[k]) * 10e-6, t0 = 0.693 * r2[k] * 10e-6;
        printf("   R2 = %2.0f k: nyala %.3f s, mati %.3f s, %.2f Hz, duty %.1f%%\n", r2[k] / 1e3, t1, t0, 1 / (t1 + t0), 100 * t1 / (t1 + t0));
    }
    return 0;
}`
  },

  output: `1) DAC R-2R 4 bit, acuan 5 V
    1: rangkaian 0.3125 V, rumus 0.3125 V
    2: rangkaian 0.6250 V, rumus 0.6250 V
    8: rangkaian 2.5000 V, rumus 2.5000 V
   10: rangkaian 3.1250 V, rumus 3.1250 V
   15: rangkaian 4.6875 V, rumus 4.6875 V

2) ADC SAR 4 bit untuk 3,30 V
   coba bit 3: 2.5000 V masih muat, simpan
   coba bit 2: 3.7500 V terlalu tinggi, lepas
   coba bit 1: 3.1250 V masih muat, simpan
   coba bit 0: 3.4375 V terlalu tinggi, lepas
   hasil 10, yaitu 3.1250 V (selisih 0.1750 V)

3) Aliasing: dicuplik 1000 kali per detik
    100 Hz:  1.000  0.809  0.309 -0.309 -0.809 -1.000  -> tampak 100 Hz
    400 Hz:  1.000 -0.809  0.309  0.309 -0.809  1.000  -> tampak 400 Hz
    900 Hz:  1.000  0.809  0.309 -0.309 -0.809 -1.000  -> tampak 100 Hz
   1100 Hz:  1.000  0.809  0.309 -0.309 -0.809 -1.000  -> tampak 100 Hz

4) Derau pembulatan sinus penuh
    8 bit: diukur 49.8 dB, rumus 49.9 dB
   10 bit: diukur 61.9 dB, rumus 62.0 dB
   16 bit: diukur 98.1 dB, rumus 98.1 dB

5) IC 555 astabil, C = 10 uF, R1 = 1 k
   R2 = 10 k: nyala 0.076 s, mati 0.069 s, 6.87 Hz, duty 52.4%
   R2 = 68 k: nyala 0.478 s, mati 0.471 s, 1.05 Hz, duty 50.4%`,

  proyek: [
    {
      nama: 'Video promosi taman kota (proyek kelompok Teknologi Multimedia)',
      isi: `Audio di berkas video kelompokku tercatat 48 kHz, artinya 48.000 cuplikan per detik. Angka itu bukan kebetulan. Telinga manusia mendengar sampai sekitar 20.000 Hz, dan mencupliknya harus **lebih dari dua kali** itu. Sisa jaraknya dipakai penyaring anti-alias, yang tidak bisa memotong tepat tegak lurus.

Gambarnya juga dicuplik: 25 frame per detik. Batasnya jadi 12,5 putaran per detik. Roda atau kipas yang berputar lebih cepat dari itu akan tampak melambat atau berputar mundur. Itu aliasing yang sama dengan bagian 3 di atas.

Bedanya, untuk suara ada penyaring sebelum ADC. Untuk gambar tidak ada, sehingga aliasing di video sering terlihat dan sudah kita anggap wajar.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menyaring sesudah dicuplik untuk menghilangkan aliasing.', kenapa: 'Sinyal 900 Hz yang dicuplik 1000 Hz sudah menjadi 100 Hz. Angkanya sama persis, jadi tidak bisa dibedakan lagi.', benar: 'Pasang penyaring analog sebelum ADC.' },
    { salah: 'Memilih laju cuplik tepat dua kali frekuensi tertinggi.', kenapa: 'Kalau cuplikannya jatuh tepat di titik nol, sinyalnya hilang sama sekali.', benar: 'Beri kelonggaran, biasanya 5 sampai 10 kali untuk pengukuran.' },
    { salah: 'Mengira menambah bit ADC selalu menambah ketelitian.', kenapa: 'Kalau deraunya 5 mV, langkah 0,1 mV hanya mengukur derau.', benar: 'Kurangi deraunya dulu, atau rata-ratakan banyak cuplikan.' },
    { salah: 'Memakai 555 biasa untuk duty cycle di bawah 50%.', kenapa: 'Waktu nyala selalu melewati R1 + R2, sehingga lebih lama daripada waktu mati.', benar: 'Pasang dioda sejajar R2, atau balik keluarannya.' }
  ],

  analogi: `Bayangkan **menimbang mangga di pasar** dengan anak timbangan 800, 400, 200, dan 100 gram.

Pasang 800: terlalu berat, angkat. Pasang 400: masih kurang, biarkan. Tambah 200: masih kurang, biarkan. Tambah 100: terlalu berat, angkat. Hasilnya 600 gram. Itulah **SAR**, dan selesai dalam empat langkah.

**Sample and hold** adalah menunggu mangganya berhenti bergoyang dulu.

**Aliasing** seperti melihat jam dinding sekali setiap 50 menit. Jarum menitnya tampak **mundur** 10 menit setiap kali kamu melihat, padahal ia maju terus.`,

  latihan: [
    'Berapa tegangan keluaran DAC 8 bit dengan acuan 3,3 V untuk angka 200? Berapa besar satu langkahnya?',
    'Jalankan SAR 4 bit dengan tangan untuk 1,8 V dengan acuan 5 V.',
    'Getaran motor 700 Hz dicuplik 1.000 kali per detik. Tampak berapa hertz? Berapa laju cuplik minimal yang benar?',
    'Rancang 555 yang berkedip satu kali per detik dengan C = 10 µF dan R1 = 10 kΩ.',
    'Simulasikan sigma-delta: hasilkan aliran bit 0 dan 1 yang rata-ratanya sama dengan masukan 0,3 dan 0,75.'
  ],
  kunci: [
    {
      petunjuk: 'Kalikan acuan dengan angka per 2^8.',
      jawab: `V = 3,3 × 200 / 256 = **2,578 V**

Satu langkah = 3,3 / 256 = **12,9 mV**

Angka terbesarnya 255, jadi tegangan tertingginya 3,287 V, satu langkah **di bawah** 3,3 V. Banyak yang mengira 255 menghasilkan tepat 3,3 V.`
    },
    {
      petunjuk: 'Bobotnya 2,5; 1,25; 0,625; dan 0,3125 V.',
      jawab: `| Bit | Tebakan | Dibanding 1,8 V | Hasil |
|---|---|---|---|
| 3 | 2,5 | terlalu tinggi | 0 |
| 2 | 1,25 | masih muat | 1 |
| 1 | 1,25 + 0,625 = 1,875 | terlalu tinggi | 0 |
| 0 | 1,25 + 0,3125 = 1,5625 | masih muat | 1 |

Hasilnya \`0101\` = **5**, yang berarti 1,5625 V. Selisihnya 0,2375 V, kurang dari satu langkah (0,3125 V), jadi sudah benar.`
    },
    {
      petunjuk: 'Cari jarak ke kelipatan laju cuplik yang terdekat.',
      jawab: `|700 − 1.000| = **300 Hz**.

Kelihatannya masuk akal, dan justru itu bahayanya: kamu akan mencari kerusakan yang bergetar 300 Hz, padahal tidak ada.

Laju cuplik minimal secara teori adalah lebih dari 1.400 kali per detik. Dalam praktik ambil 5.000 atau lebih, dan pasang penyaring yang membuang semua di atas 2.500 Hz.`
    },
    {
      petunjuk: 'Periode = 0,693 × (R1 + 2·R2) × C. Cari R2.',
      jawab: `1 = 0,693 × (10.000 + 2·R2) × 0,00001

10.000 + 2·R2 = 144.300 → R2 = **67,2 kΩ**. Nilai yang dijual: **68 kΩ**.

Dengan 68 kΩ: nyala 0,693 × 78.000 × 10 µF = 0,541 s, mati 0,471 s, periode 1,012 s. Meleset sekitar 1%.

Tidak perlu dikejar lebih teliti. Kapasitor elektrolit 10 µF biasanya bertoleransi 20%, jauh lebih besar dari selisih itu. Kalau butuh tepat, pakai kristal.`
    },
    {
      petunjuk: 'Simpan selisih antara masukan dan keluaran. Keluarkan 1 kalau tabungannya sudah cukup.',
      bahasa: 'python',
      kode: `def sigma_delta(x, n):
    tabung, bit = 0.0, []
    for _ in range(n):
        tabung += x
        b = 1 if tabung >= 1 else 0
        tabung -= b
        bit.append(b)
    return bit

for x in (0.3, 0.75):
    b = sigma_delta(x, 1000)
    print(f"masukan {x}: {''.join(map(str, b[:20]))}...")
    for n in (10, 100, 1000):
        print(f"   rata-rata {n:>4} bit: {sum(b[:n]) / n:.3f}")`,
      keluaran: `masukan 0.3: 00010010001001001000...
   rata-rata   10 bit: 0.200
   rata-rata  100 bit: 0.290
   rata-rata 1000 bit: 0.299
masukan 0.75: 01110111011101110111...
   rata-rata   10 bit: 0.700
   rata-rata  100 bit: 0.750
   rata-rata 1000 bit: 0.750`,
      catatan: `ADC-nya hanya 1 bit, tetapi makin banyak yang dirata-ratakan, makin teliti hasilnya. Inilah cara ADC 24 bit di timbangan dibuat: bukan dengan 16 juta tingkat tegangan yang tepat, melainkan dengan **waktu**.

PWM juga menghasilkan rata-rata, tetapi angka 1-nya berkumpul di depan. Di sini angka 1-nya tersebar, sehingga lebih mudah diratakan penyaring.`
    }
  ]
});
