/* ============================================================
   elektronika.js — materi Elektronika Dasar
   (Teknik Komputer semester 2, praktikumnya digabung)

   Mata kuliah ini TIDAK ada di Informatika, jadi belum pernah
   kuambil. Pokok bahasannya mengikuti silabus Teknik Komputer
   Undip (2020), Universitas Brawijaya (2024), dan ITS (2023),
   dengan rujukan:

     - Paul Horowitz & Winfield Hill, The Art of Electronics
     - Boylestad & Nashelsky, Electronic Devices and Circuit Theory
     - Lembar data 1N4007, 2N2222, IRLZ44N, dan LM358

   Rangkaiannya dihitung dan disimulasikan dengan program, dan
   keluarannya hasil dijalankan. Tidak ada hasil ukur dari papan
   sungguhan. Tegangan yang dibahas untuk praktik hanya tegangan
   rendah (baterai dan adaptor 5–12 V), bukan listrik rumah.
   ============================================================ */

TOPICS.push({
  id: 'elka-hukum',
  judul: 'Hukum Ohm, Kirchhoff & Pembagi Tegangan',
  kategori: 'elektronika',
  tag: ['tegangan', 'arus', 'resistansi', 'hukum Ohm', 'Kirchhoff', 'KCL', 'KVL', 'pembagi tegangan', 'daya', 'analisis simpul'],
  ringkas: 'Tiga aturan cukup untuk menghitung rangkaian apa pun yang berisi baterai dan resistor, termasuk yang terlalu rumit untuk dikerjakan tangan.',

  fungsi: `**Menghitung tegangan, arus, dan panas di setiap titik rangkaian sebelum dirakit.**

Terpakai di:

- **Resistor LED**: supaya LED tidak terbakar
- **Membaca sensor**: mengubah perubahan resistansi menjadi tegangan
- **Memilih kabel dan catu daya**: cukup atau tidak arusnya
- **Mencari kerusakan**: tegangan yang tidak sesuai hitungan menunjukkan letak masalahnya`,

  feynman: {
    inti: `Bayangkan air di pipa.

- **Tegangan** adalah tekanan airnya. Selalu diukur **di antara dua titik**.
- **Arus** adalah banyaknya air yang lewat setiap detik.
- **Resistansi** adalah sempitnya pipa.

Hukum Ohm: arus = tegangan / resistansi. Tekanan naik, arus naik. Pipa menyempit, arus turun.

Dua aturan Kirchhoff mengatakan hal yang sangat masuk akal:

- Di percabangan, arus yang masuk sama dengan yang keluar. Air tidak menumpuk.
- Kalau kamu berjalan mengelilingi satu putaran dan kembali ke titik awal, jumlah naik-turun tegangannya nol. Seperti mendaki bukit lalu pulang.

**Pembagi tegangan** adalah dua resistor berderet yang membagi tegangan sesuai perbandingannya. Rangkaian paling sederhana dan paling sering dipakai di dunia mikrokontroler.`,
    istilah: [
      { awam: 'tekanan listrik di antara dua titik', teknis: 'tegangan (volt)' },
      { awam: 'aliran muatan setiap detik', teknis: 'arus (ampere)' },
      { awam: 'arus masuk = arus keluar', teknis: 'hukum arus Kirchhoff (KCL)' },
      { awam: 'satu putaran jumlahnya nol', teknis: 'hukum tegangan Kirchhoff (KVL)' },
      { awam: 'titik acuan nol volt', teknis: 'ground (GND)' }
    ],
    uji: [
      'Kenapa burung yang hinggap di satu kabel listrik tidak tersengat?',
      'Kenapa LED butuh resistor, padahal baterainya cocok?',
      'Kenapa pembagi tegangan tidak boleh dipakai untuk memberi daya ke motor?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung resistor LED, merancang pembagi tegangan untuk sensor, dan mengukur dengan multimeter tanpa merusaknya.',
    alat: ['Baterai atau adaptor 5 V', 'Papan breadboard', 'Resistor 220, 1k, 10k', 'LED', 'Multimeter', 'Python'],
    langkah: [
      { judul: 'Hitung resistor LED', isi: `\`R = (V catu − V LED) / I\`. Untuk 5 V, LED merah 2 V, 10 mA: (5 − 2) / 0,01 = 300 ohm. Pakai 330.` },
      { judul: 'Rakit dan ukur tegangannya', isi: 'Tegangan diukur dengan menempelkan probe **sejajar** di kedua ujung komponen. Jumlah tegangan LED dan resistor harus sama dengan catunya.' },
      { judul: 'Ukur arusnya', isi: 'Arus diukur dengan **memutus** rangkaian dan menyisipkan multimeter. Pindahkan juga kabel merahnya ke lubang mA. Kembalikan setelah selesai.' },
      { judul: 'Buat pembagi tegangan', isi: 'Pasang 10k dan termistor 10k berderet di 5 V. Tegangan tengahnya sekitar 2,5 V, dan berubah saat termistornya dipegang.' },
      { judul: 'Tambahkan beban', isi: 'Pasang 1k sejajar resistor bawah. Tegangannya turun. Itulah alasan pembagi tegangan hanya untuk sinyal.' }
    ],
    cek: [
      'Multimeter dalam mode arus tidak pernah ditempelkan langsung ke kedua kutub baterai',
      'Daya tiap resistor kurang dari setengah batasnya',
      'Hasil ukur berbeda dari hitungan tidak lebih dari toleransi resistornya'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: KCL menjadi matriks',

  konsep: `
**Hukum Ohm dan daya**

- \`V = I × R\`
- \`P = V × I = I²·R = V² / R\`

Resistor biasa berukuran 1/4 watt. Kalau dayanya lebih dari itu, resistornya menghitam.

**Seri dan paralel**

| Susunan | Resistansi gabungan | Yang sama |
|---|---|---|
| Seri | R1 + R2 | arusnya |
| Paralel | 1 / (1/R1 + 1/R2) | tegangannya |

Gabungan paralel selalu **lebih kecil** dari yang terkecil.

**Pembagi tegangan**

\`Vout = Vin × R2 / (R1 + R2)\`

Berlaku kalau yang membaca Vout hampir tidak menarik arus. Aturan praktis: beban minimal 10 kali R2.

Untuk sensor yang resistansinya berubah (LDR, termistor), pilih resistor pasangannya kira-kira sama dengan akar dari R terkecil × R terbesar. Di sana perubahan tegangannya paling besar.

**Analisis simpul**

Untuk rangkaian rumit, tulis KCL di setiap simpul: jumlah \`(V simpul − V tetangga) / R = 0\`. Hasilnya sistem persamaan linear, dan komputer menyelesaikannya. Inilah cara kerja semua penyimulasi rangkaian, termasuk SPICE.

**Kode warna resistor**

Hitam 0, coklat 1, merah 2, jingga 3, kuning 4, hijau 5, biru 6, ungu 7, abu-abu 8, putih 9. Dua gelang pertama angka, gelang ketiga jumlah nol, gelang keempat toleransi (emas 5%).

Coklat-hitam-jingga-emas = 10 dan tiga nol = 10.000 ohm ± 5%.

**Ground bukan tanah**

Ground hanyalah titik yang disepakati bernilai 0 V. Semua alat yang saling berkirim sinyal **harus** menyambungkan ground-nya. Lupa menyambungkan ground adalah penyebab nomor satu "kodenya benar, tetapi tidak jalan".
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def simpul(n, resistor, arus):
    G = [[0.0] * n for _ in range(n)]
    for a, b, R in resistor:                 # simpul 0 adalah ground, tidak ikut matriks
        for x, y in ((a, b), (b, a)):
            if x:
                G[x - 1][x - 1] += 1 / R     # semua cabang di simpul ini
                if y:
                    G[x - 1][y - 1] -= 1 / R # pengaruh tetangganya
    return selesaikan(G, arus)               # G x V = I`,
      penjelasan: `
Setiap resistor menyumbang ke empat kotak: dua di diagonal dan dua di luar diagonal dengan tanda negatif. Teknik ini disebut **stempel**, dan rangkaian sebesar apa pun disusun dengan menstempel satu per satu.

Matriks \`G\` berisi konduktansi (1/R). Persamaan \`G × V = I\` adalah hukum Ohm yang ditulis untuk seluruh rangkaian sekaligus.

Kalau ada simpul yang tidak tersambung ke mana pun, satu baris matriksnya nol dan tidak bisa diselesaikan. Penyimulasi menyebutnya "singular matrix". Artinya hampir selalu: ada kabel yang lupa disambung.
`
    }
  ],

  kode: {
    python: String.raw`# Resistor LED, pembagi tegangan, jembatan, dan pengaruh beban
def selesaikan(A, b):
    n = len(b)
    M = [r[:] + [x] for r, x in zip(A, b)]
    for i in range(n):
        p = max(range(i, n), key=lambda r: abs(M[r][i]))
        M[i], M[p] = M[p], M[i]
        for r in range(n):
            if r != i:
                f = M[r][i] / M[i][i]
                M[r] = [x - f * y for x, y in zip(M[r], M[i])]
    return [M[i][n] / M[i][i] for i in range(n)]

def simpul(n, resistor, arus):
    G = [[0.0] * n for _ in range(n)]
    for a, b, R in resistor:
        for x, y in ((a, b), (b, a)):
            if x:
                G[x - 1][x - 1] += 1 / R
                if y:
                    G[x - 1][y - 1] -= 1 / R
    return selesaikan(G, arus)

print("1) Resistor untuk LED, arus 10 mA")
E24 = [220, 270, 330, 470, 680, 1000, 1200]
for catu in (3.3, 5, 12):
    R = (catu - 2) / 0.010
    pilih = min(x for x in E24 if x >= R or x == 1200)
    I = (catu - 2) / pilih
    print(f"   {catu:>4} V: hitungan {R:4.0f} ohm, pasang {pilih}, arus {I * 1000:.1f} mA, panas {I * I * pilih * 1000:.0f} mW")

print("\n2) Pembagi 10k dan 10k di 5 V, diberi beban")
for beban in (None, 1e6, 100e3, 10e3, 1e3):
    bawah = 10e3 if beban is None else 1 / (1 / 10e3 + 1 / beban)
    print(f"   beban {'tidak ada' if beban is None else format(int(beban), ',') + ' ohm':<14} -> {5 * bawah / (10e3 + bawah):.3f} V")

print("\n3) LDR: gelap 200k, terang 1k. Resistor pasangan mana yang paling peka?")
for R in (1e3, 14e3, 100e3):
    gelap, terang = 5 * R / (R + 200e3), 5 * R / (R + 1e3)
    print(f"   {R / 1000:>5.0f}k: gelap {gelap:.2f} V, terang {terang:.2f} V, rentang {terang - gelap:.2f} V")

print("\n4) Jembatan lima resistor, diselesaikan dengan simpul")
# catu 10 V lewat 100 ohm ke simpul 1 = sumber arus 0,1 A sejajar 100 ohm
R = [(0, 1, 100), (1, 2, 1000), (1, 3, 2000), (2, 3, 500), (2, 0, 3000), (3, 0, 1000)]
V = simpul(3, R, [0.1, 0, 0])
print("   tegangan simpul:", ", ".join(f"V{i + 1} = {v:.3f}" for i, v in enumerate(V)))
print(f"   arus jembatan (2 ke 3): {(V[1] - V[2]) / 500 * 1000:.3f} mA")
masuk = (V[0] - V[1]) / 1000
keluar = (V[1] - V[2]) / 500 + V[1] / 3000
print(f"   KCL di simpul 2: masuk {masuk * 1000:.3f} mA, keluar {keluar * 1000:.3f} mA")

print("\n5) Kabel USB 1 meter, dua arah, arus 2 A")
for nama, ohm in (("28 AWG (tipis)", 0.213), ("20 AWG (tebal)", 0.033)):
    turun = 2 * ohm * 2
    print(f"   {nama:<15} tegangan turun {turun:.2f} V, sampai di alat {5 - turun:.2f} V")`
  },

  output: `1) Resistor untuk LED, arus 10 mA
    3.3 V: hitungan  130 ohm, pasang 220, arus 5.9 mA, panas 8 mW
      5 V: hitungan  300 ohm, pasang 330, arus 9.1 mA, panas 27 mW
     12 V: hitungan 1000 ohm, pasang 1000, arus 10.0 mA, panas 100 mW

2) Pembagi 10k dan 10k di 5 V, diberi beban
   beban tidak ada      -> 2.500 V
   beban 1,000,000 ohm  -> 2.488 V
   beban 100,000 ohm    -> 2.381 V
   beban 10,000 ohm     -> 1.667 V
   beban 1,000 ohm      -> 0.417 V

3) LDR: gelap 200k, terang 1k. Resistor pasangan mana yang paling peka?
       1k: gelap 0.02 V, terang 2.50 V, rentang 2.48 V
      14k: gelap 0.33 V, terang 4.67 V, rentang 4.34 V
     100k: gelap 1.67 V, terang 4.95 V, rentang 3.28 V

4) Jembatan lima resistor, diselesaikan dengan simpul
   tegangan simpul: V1 = 9.369, V2 = 5.499, V3 = 4.481
   arus jembatan (2 ke 3): 2.037 mA
   KCL di simpul 2: masuk 3.870 mA, keluar 3.870 mA

5) Kabel USB 1 meter, dua arah, arus 2 A
   28 AWG (tipis)  tegangan turun 0.85 V, sampai di alat 4.15 V
   20 AWG (tebal)  tegangan turun 0.13 V, sampai di alat 4.87 V`,

  proyek: [
    {
      nama: 'Paket makanan dengan invers matriks (proyek kelompok Aljabar Linear)',
      isi: `Di proyek Aljabar Linear, kelompokku mencari porsi tiap makanan supaya gizinya pas, dengan menyelesaikan \`A x = b\`. Matriksnya berisi kandungan gizi, dan jawabannya porsi.

Rangkaian listrik memakai persamaan yang **sama persis**. Matriksnya berisi 1/R, ruas kanannya arus, dan jawabannya tegangan di setiap simpul. Fungsi \`selesaikan\` di atas bisa dipakai untuk kedua masalah tanpa diubah satu baris pun.

Bedanya ada pada arti jawabannya. Porsi makanan yang negatif tidak masuk akal dan harus ditolak. Tegangan negatif wajar saja: simpul itu hanya lebih rendah daripada ground.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memasang LED langsung ke 5 V.', kenapa: 'Setelah menyala, LED hampir tidak punya hambatan. Arusnya melonjak dan LED mati.', benar: 'Selalu pasang resistor seri.' },
    { salah: 'Memberi daya ke modul dengan pembagi tegangan.', kenapa: 'Tegangannya jatuh begitu modulnya menarik arus.', benar: 'Pakai regulator. Pembagi hanya untuk sinyal.' },
    { salah: 'Mengukur arus dengan menempelkan multimeter ke baterai.', kenapa: 'Mode arus hampir tanpa hambatan, jadi sama dengan hubung singkat. Sekringnya putus.', benar: 'Sisipkan berderet dengan bebannya.' },
    { salah: 'Lupa menyatukan ground dua alat.', kenapa: 'Tegangan selalu diukur terhadap acuan. Tanpa acuan bersama, sinyalnya tidak punya arti.', benar: 'Sambungkan kabel ground sebelum kabel sinyal.' }
  ],

  analogi: `Bayangkan **perosotan air di kolam renang**.

**Tegangan** adalah tingginya menara. **Arus** adalah banyaknya orang yang meluncur setiap menit. **Resistansi** adalah sempitnya perosotan.

Orang yang naik tangga harus turun setinggi yang ia naiki, lewat jalur mana pun. Itulah **hukum tegangan Kirchhoff**. Di percabangan, jumlah orang yang masuk sama dengan jumlah yang memilih jalur kiri ditambah kanan. Itulah **hukum arus Kirchhoff**.

**Ground** adalah permukaan kolam. Bukan titik terendah di dunia, hanya tempat semua orang sepakat menyebutnya "nol".`,

  latihan: [
    'LED biru 3,2 V akan dinyalakan 5 mA dari pin 3,3 V. Berapa resistornya? Apa masalahnya?',
    'Rancang pembagi tegangan yang mengubah sinyal 5 V menjadi 3,3 V untuk ESP32. Pilih nilai yang wajar dan jelaskan alasannya.',
    'Baterai 12 V harus dibaca ADC 3,3 V. Tentukan pembaginya kalau tegangan tertinggi baterai 14,8 V dan arus bocornya harus di bawah 50 µA.',
    'Tulis program yang membaca empat gelang warna resistor menjadi nilai dan rentang toleransinya.',
    'Tiga resistor 1k dan satu 2k tersusun: 1k seri dengan (1k paralel dengan (1k seri 2k)), dicatu 9 V. Hitung arus totalnya.'
  ],
  kunci: [
    {
      petunjuk: 'Kurangi tegangan LED dari tegangan pin. Seberapa besar sisanya?',
      jawab: `R = (3,3 − 3,2) / 0,005 = **20 ohm**

Masalahnya, sisa tegangannya hanya 0,1 V. Kalau LED-nya ternyata 3,1 V, arusnya dua kali lipat. Kalau 3,3 V, LED tidak menyala. Setiap LED berbeda sedikit, jadi terangnya tidak bisa diandalkan.

Jalan keluarnya: catu LED dari 5 V lewat transistor, sehingga sisanya 1,8 V dan pengaruh perbedaan antar-LED menjadi kecil.`
    },
    {
      petunjuk: 'Perbandingan R2 / (R1 + R2) harus 0,66 atau sedikit di bawahnya.',
      jawab: `**R1 = 10k, R2 = 20k** → 5 × 20 / 30 = **3,33 V**. Kalau mau lebih aman: 10k dan 18k → 3,21 V.

Kenapa tidak 100 ohm dan 200 ohm? Perbandingannya sama, tetapi arusnya 17 mA terus-menerus, terbuang percuma.

Kenapa tidak 1 megaohm dan 2 megaohm? Kapasitansi kecil di pin membentuk filter RC, sehingga sinyal cepat menjadi tumpul. Untuk serial 115.200 baud, 10k dan 20k masih aman. Untuk SPI yang jauh lebih cepat, pakai IC pengubah level.`
    },
    {
      petunjuk: 'Dua syarat: perbandingannya dari tegangan, dan jumlahnya dari arus.',
      jawab: `Jumlah minimal: 14,8 / 50 µA = **296 kΩ**

Perbandingan: 3,3 / 14,8 = 0,223

Pilih R1 = 270k dan R2 = 68k: jumlahnya 338k, arusnya 44 µA, dan Vout = 14,8 × 68 / 338 = **2,98 V**. Ada sisa 0,3 V untuk lonjakan.

Karena resistornya besar, pasang kapasitor 100 nF sejajar R2. ADC mengambil muatan kecil setiap kali mencuplik, dan resistor sebesar ini terlalu lambat mengisinya kembali.`
    },
    {
      petunjuk: 'Dua gelang pertama angka, ketiga pangkat sepuluh, keempat toleransi.',
      bahasa: 'python',
      kode: `WARNA = ["hitam", "coklat", "merah", "jingga", "kuning", "hijau", "biru", "ungu", "abu-abu", "putih"]
TOL = {"coklat": 1, "merah": 2, "emas": 5, "perak": 10}

def baca(g1, g2, g3, g4):
    pangkat = {"emas": -1, "perak": -2}.get(g3)
    if pangkat is None:
        pangkat = WARNA.index(g3)
    n = (WARNA.index(g1) * 10 + WARNA.index(g2)) * 10.0 ** pangkat
    return n, n * (1 - TOL[g4] / 100), n * (1 + TOL[g4] / 100)

for g in (("coklat", "hitam", "jingga", "emas"), ("merah", "merah", "coklat", "emas"), ("kuning", "ungu", "emas", "perak")):
    n, a, b = baca(*g)
    print(f"{'-'.join(g):<28} {n:g} ohm, antara {a:g} dan {b:g}")`,
      keluaran: `coklat-hitam-jingga-emas     10000 ohm, antara 9500 dan 10500
merah-merah-coklat-emas      220 ohm, antara 209 dan 231
kuning-ungu-emas-perak       4.7 ohm, antara 4.23 dan 5.17`,
      catatan: 'Merah dan jingga, atau coklat dan ungu, sering tertukar di bawah lampu kuning. Kalau ragu, ukur dengan multimeter. Mengukurnya harus **di luar** rangkaian, karena komponen lain ikut terbaca.'
    },
    {
      petunjuk: 'Kerjakan dari dalam ke luar.',
      jawab: `1. Paling dalam: 1k + 2k = 3k
2. Paralel dengan 1k: 1 / (1/1 + 1/3) = 0,75k
3. Seri dengan 1k: **1,75k**

Arus total: 9 / 1.750 = **5,14 mA**

Periksa: tegangan di bagian paralel 5,14 mA × 750 = 3,86 V. Arus cabangnya 3,86 mA dan 1,29 mA. Jumlahnya 5,15 mA, cocok dengan pembulatan.`
    }
  ]
});

TOPICS.push({
  id: 'elka-thevenin',
  judul: 'Thevenin, Norton & Superposisi',
  kategori: 'elektronika',
  tag: ['Thevenin', 'Norton', 'superposisi', 'resistansi dalam', 'transfer daya maksimum', 'garis beban', 'baterai'],
  ringkas: 'Rangkaian serumit apa pun, dilihat dari dua kabelnya, tampak seperti satu baterai dan satu resistor. Itu membuat soal besar menjadi soal kecil.',

  fungsi: `**Mengganti rangkaian rumit dengan satu sumber dan satu resistor, supaya pengaruh beban langsung terlihat.**

Terpakai di:

- **Baterai yang melemah**: tegangannya normal saat diukur, tetapi jatuh saat dipakai
- **Sensor ke ADC**: apakah ADC-nya terlalu membebani sensor
- **Penguat dan pengeras suara**: mencocokkan keluaran dengan beban
- **Rangkaian dengan beberapa sumber**: menghitung pengaruh satu per satu`,

  feynman: {
    inti: `Baterai lama diukur dengan multimeter: 1,4 volt, tampak sehat. Dipasang ke senter: redup. Kenapa?

Karena di dalam baterai ada **resistor tersembunyi**. Multimeter hampir tidak menarik arus, jadi tidak ada tegangan yang jatuh di resistor itu. Senter menarik arus besar, dan sebagian tegangannya habis di dalam baterai.

**Teorema Thevenin** mengatakan semua rangkaian linear seperti itu. Dari luar, apa pun isinya, ia tampak seperti satu sumber tegangan dan satu resistor berderet.

Mencarinya cukup dua ukuran: tegangan saat **tidak ada beban**, dan arus saat kedua ujungnya **dihubung singkat**. Resistansinya adalah tegangan dibagi arus itu.

**Superposisi** untuk rangkaian dengan banyak sumber: nyalakan satu, matikan yang lain, hitung. Ulangi, lalu jumlahkan.`,
    istilah: [
      { awam: 'baterai dan resistor pengganti', teknis: 'rangkaian ekuivalen Thevenin' },
      { awam: 'sumber arus dan resistor sejajar', teknis: 'rangkaian ekuivalen Norton' },
      { awam: 'resistor tersembunyi di dalam sumber', teknis: 'resistansi dalam' },
      { awam: 'menghitung satu sumber sekali jalan', teknis: 'superposisi' },
      { awam: 'beban sama besar dengan resistansi dalam', teknis: 'transfer daya maksimum' }
    ],
    uji: [
      'Kenapa baterai lemah tetap menunjukkan tegangan hampir normal di multimeter?',
      'Bagaimana cara "mematikan" sumber tegangan dan sumber arus saat memakai superposisi?',
      'Kenapa daya terbesar ke beban bukan berarti paling hemat?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mencari ekuivalen Thevenin dari dua pengukuran, menaksir kesehatan baterai, dan memeriksa apakah sebuah sensor bisa langsung masuk ADC.',
    alat: ['Baterai AA baru dan lama', 'Resistor 10 ohm 1 watt', 'Multimeter', 'Python'],
    langkah: [
      { judul: 'Ukur tanpa beban', isi: 'Catat tegangan baterai saat tidak tersambung apa pun. Ini tegangan Thevenin-nya.' },
      { judul: 'Ukur dengan beban', isi: 'Sambungkan 10 ohm selama beberapa detik, catat tegangannya, lalu lepas. Jangan menghubung singkat baterai untuk mengukur arusnya.' },
      { judul: 'Hitung resistansi dalam', isi: `\`Rth = R beban × (V kosong / V berbeban − 1)\`.` },
      { judul: 'Bandingkan', isi: 'Baterai alkalin AA baru sekitar 0,15 sampai 0,3 ohm. Di atas 1 ohm berarti sudah hampir habis untuk alat berarus besar.' },
      { judul: 'Terapkan ke sensor', isi: 'Cari resistansi keluaran sensor. ADC ATmega328P butuh sumber di bawah 10k supaya kapasitor cupliknya terisi penuh.' }
    ],
    cek: [
      'Baterai tidak pernah dihubung singkat',
      'Resistansi dalam dihitung dari perubahan tegangan, bukan ditebak',
      'Resistansi sumber jauh lebih kecil dari yang membacanya'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: Thevenin dari dua pengukuran',

  konsep: `
**Langkah mencari Thevenin**

1. Lepas bebannya
2. Hitung tegangan di kedua ujung yang terbuka → **Vth**
3. Matikan semua sumber: sumber tegangan diganti kabel, sumber arus diganti celah terbuka
4. Hitung resistansi dilihat dari kedua ujung itu → **Rth**

**Norton** adalah bentuk lain dari hal yang sama: sumber arus \`In = Vth / Rth\` sejajar dengan \`Rth\`.

**Pembagi tegangan dalam bentuk Thevenin**

- Vth = Vin × R2 / (R1 + R2)
- Rth = R1 sejajar R2

Jadi pembagi 10k–10k di 5 V adalah sumber 2,5 V dengan resistansi dalam **5k**. Beban 5k langsung membuatnya turun menjadi 1,25 V. Tidak perlu menghitung ulang seluruh rangkaiannya.

**Superposisi**

Hanya berlaku untuk tegangan dan arus di rangkaian **linear**. Daya tidak boleh dijumlahkan, karena bergantung pada kuadrat. Rangkaian dengan dioda atau transistor juga tidak linear.

**Transfer daya maksimum**

Daya terbesar ke beban terjadi saat \`R beban = Rth\`. Efisiensinya hanya **50%**.

| Keperluan | Yang dikejar | Pilihan beban |
|---|---|---|
| Antena, sinyal sangat lemah | daya terbesar | sama dengan Rth |
| Catu daya, baterai | efisiensi | jauh lebih besar dari Rth |
| Membaca sensor | tegangan tidak berubah | jauh lebih besar dari Rth |

**Kenapa elektronika modern lebih suka "rendah ke tinggi"**

Keluaran dibuat beresistansi rendah dan masukan beresistansi tinggi. Dengan begitu balok-balok bisa disambung tanpa saling memengaruhi, seperti memanggil fungsi tanpa efek samping.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def thevenin(v1, r1, v2, r2):
    i1, i2 = v1 / r1, v2 / r2          # dua titik di garis lurus V = Vth - I x Rth
    rth = (v1 - v2) / (i2 - i1)
    return v1 + i1 * rth, rth

thevenin(1.42, 100, 1.28, 10)          # Vth 1.437, Rth 1.23`,
      penjelasan: `
Ini cara yang dipakai saat rangkaiannya **tidak kelihatan**, misalnya baterai atau modul tertutup.

Hubungan tegangan dan arusnya sebuah garis lurus: \`V = Vth − I × Rth\`. Dua titik cukup untuk menentukan garis. Kemiringannya adalah resistansi dalam, dan titik potongnya di arus nol adalah tegangan Thevenin.

Cara ini aman karena tidak pernah menghubung singkat. Kalau hasil dari tiga pasang titik berbeda-beda, berarti bendanya **tidak linear**. Panel surya contohnya: garisnya melengkung, jadi satu nilai Rth tidak cukup.
`
    }
  ],

  kode: {
    python: String.raw`# Baterai, pembagi tegangan, superposisi, daya maksimum, dan ADC
import math

def paralel(*r):
    return 1 / sum(1 / x for x in r)

def thevenin(v1, r1, v2, r2):
    i1, i2 = v1 / r1, v2 / r2
    rth = (v1 - v2) / (i2 - i1)
    return v1 + i1 * rth, rth

print("1) Dua baterai AA, diukur dengan beban 100 ohm dan 10 ohm")
for nama, a, b in (("baru", 1.558, 1.528), ("lama", 1.420, 1.280)):
    v, r = thevenin(a, 100, b, 10)
    print(f"   {nama}: Vth {v:.3f} V, Rth {r:.2f} ohm")
    for alat, beban in (("jam dinding", 5000), ("senter", 5)):
        print(f"      {alat:<12} mendapat {v * beban / (beban + r):.2f} V")

print("\n2) Pembagi tegangan 5 V: hitung sekali, pakai berkali-kali")
vth, rth = 5 * 10 / 20, paralel(10e3, 10e3)
print(f"   Vth {vth} V, Rth {rth:.0f} ohm")
for beban in (1e3, 5e3, 50e3, 500e3):
    print(f"   beban {beban / 1000:>4.0f}k -> {vth * beban / (beban + rth):.3f} V")

print("\n3) Superposisi: 12 V lewat 2k, 5 V lewat 3k, dan 6k ke ground")
a = 12 * paralel(3e3, 6e3) / (2e3 + paralel(3e3, 6e3))
b = 5 * paralel(2e3, 6e3) / (3e3 + paralel(2e3, 6e3))
langsung = (12 / 2e3 + 5 / 3e3) / (1 / 2e3 + 1 / 3e3 + 1 / 6e3)
print(f"   dari 12 V saja {a:.3f} V, dari 5 V saja {b:.3f} V, jumlah {a + b:.3f} V")
print(f"   dihitung langsung {langsung:.3f} V")
print(f"   daya di 6k: {(a + b) ** 2 / 6:.2f} mW, bukan {a * a / 6 + b * b / 6:.2f} mW")

print("\n4) Sumber 10 V dengan Rth 50 ohm")
print("   beban   daya ke beban   efisiensi")
for r in (10, 25, 50, 100, 500):
    i = 10 / (50 + r)
    print(f"   {r:>4}      {i * i * r * 1000:5.0f} mW        {r / (50 + r):.0%}")

print("\n5) Kapasitor cuplik ADC 14 pF, waktu cuplik 12 mikrodetik, ketelitian 10 bit")
for r in (1e3, 10e3, 100e3, 1e6):
    galat = math.exp(-12e-6 / ((r + 10e3) * 14e-12)) * 1024
    print(f"   sumber {r / 1000:>5.0f}k: meleset {galat:6.1f} langkah {'(aman)' if galat < 0.5 else '(SALAH BACA)'}")`
  },

  output: `1) Dua baterai AA, diukur dengan beban 100 ohm dan 10 ohm
   baru: Vth 1.561 V, Rth 0.22 ohm
      jam dinding  mendapat 1.56 V
      senter       mendapat 1.50 V
   lama: Vth 1.437 V, Rth 1.23 ohm
      jam dinding  mendapat 1.44 V
      senter       mendapat 1.15 V

2) Pembagi tegangan 5 V: hitung sekali, pakai berkali-kali
   Vth 2.5 V, Rth 5000 ohm
   beban    1k -> 0.417 V
   beban    5k -> 1.250 V
   beban   50k -> 2.273 V
   beban  500k -> 2.475 V

3) Superposisi: 12 V lewat 2k, 5 V lewat 3k, dan 6k ke ground
   dari 12 V saja 6.000 V, dari 5 V saja 1.667 V, jumlah 7.667 V
   dihitung langsung 7.667 V
   daya di 6k: 9.80 mW, bukan 6.46 mW

4) Sumber 10 V dengan Rth 50 ohm
   beban   daya ke beban   efisiensi
     10        278 mW        17%
     25        444 mW        33%
     50        500 mW        50%
    100        444 mW        67%
    500        165 mW        91%

5) Kapasitor cuplik ADC 14 pF, waktu cuplik 12 mikrodetik, ketelitian 10 bit
   sumber     1k: meleset    0.0 langkah (aman)
   sumber    10k: meleset    0.0 langkah (aman)
   sumber   100k: meleset    0.4 langkah (aman)
   sumber  1000k: meleset  438.3 langkah (SALAH BACA)`,

  proyek: [
    {
      nama: 'Situs catatan kuliah ini',
      isi: `Di situs ini setiap halaman materi memanggil fungsi \`fmt()\` untuk mengubah teks menjadi HTML. Halaman tidak perlu tahu **bagaimana** isinya. Cukup tahu: masuk teks, keluar HTML.

Teorema Thevenin mengatakan hal yang sama untuk listrik. Kamu tidak perlu membuka kotaknya. Dua angka, Vth dan Rth, sudah menjelaskan semua yang akan terjadi pada kabel di luar.

Yang membuatku berhenti adalah peran Rth. Di program, memanggil fungsi tidak pernah mengubah fungsinya. Di listrik, memasang beban **mengubah** keluaran sumbernya, kecuali kalau Rth dibuat sangat kecil. Rancangan elektronik yang rapi berusaha keras supaya kotaknya berperilaku seperti fungsi.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengukur kesehatan baterai tanpa beban.', kenapa: 'Multimeter hampir tidak menarik arus, jadi resistansi dalamnya tidak terlihat.', benar: 'Ukur saat dibebani beberapa detik.' },
    { salah: 'Menjumlahkan daya dengan superposisi.', kenapa: 'Daya sebanding dengan kuadrat tegangan, jadi tidak linear.', benar: 'Jumlahkan tegangannya dulu, baru hitung dayanya sekali.' },
    { salah: 'Mengganti sumber arus dengan kabel saat dimatikan.', kenapa: 'Sumber arus nol berarti tidak ada arus, yaitu celah terbuka.', benar: 'Sumber tegangan menjadi kabel, sumber arus menjadi celah.' },
    { salah: 'Menyambung sensor beresistansi tinggi langsung ke ADC.', kenapa: 'Kapasitor di dalam ADC tidak sempat terisi penuh, sehingga bacaannya tertarik ke kanal sebelumnya.', benar: 'Tambahkan kapasitor 100 nF di pin, atau penguat penyangga.' }
  ],

  analogi: `Bayangkan **warung yang dilihat dari loket**.

Kamu tidak tahu ada berapa koki di dalam. Yang kamu tahu: kalau hanya satu orang yang memesan, makanannya keluar 5 menit. Kalau sepuluh orang memesan bersamaan, setiap pesanan melambat.

Dua angka itu, "secepat apa saat sepi" dan "seberapa melambat saat ramai", cukup untuk meramal antrean berapa pun. Itulah **Vth** dan **Rth**.

**Superposisi** seperti menghitung tagihan patungan: hitung pesanan setiap orang sendiri-sendiri, lalu jumlahkan.`,

  latihan: [
    'Sumber tertutup menghasilkan 9 V tanpa beban dan 7,5 V dengan beban 100 ohm. Berapa Vth, Rth, dan arus Norton-nya?',
    'Dari sumber nomor 1, berapa daya terbesar yang bisa diterima beban, dan pada resistansi berapa?',
    'Sensor pH punya resistansi dalam 100 megaohm. Kenapa tidak bisa dibaca multimeter biasa beresistansi 10 megaohm? Berapa yang terbaca kalau aslinya 0,4 V?',
    'Buat program yang memakai regresi untuk mencari Vth dan Rth dari lima pasang data tegangan-arus yang berderau.',
    'Dua baterai 1,5 V dengan resistansi dalam 0,2 dan 1,0 ohm dipasang sejajar ke beban 5 ohm. Berapa arus tiap baterai? Apa yang terjadi kalau tegangannya 1,5 dan 1,2 V?'
  ],
  kunci: [
    {
      petunjuk: 'Selisih tegangan jatuh di resistansi dalam. Arusnya diketahui dari beban.',
      jawab: `Arus beban: 7,5 / 100 = 75 mA

- **Vth = 9 V**
- **Rth** = (9 − 7,5) / 0,075 = **20 ohm**
- **In** = 9 / 20 = **0,45 A**

Arus Norton itu arus kalau dihubung singkat. Kita menghitungnya **tanpa** pernah menghubung singkat sumbernya.`
    },
    {
      petunjuk: 'Beban sama dengan Rth.',
      jawab: `Beban **20 ohm**. Tegangannya terbagi dua menjadi 4,5 V, dayanya 4,5² / 20 = **1,01 W**.

Di dalam sumbernya juga terbuang 1,01 W. Kalau sumbernya kecil dan tertutup, panas itu bisa merusaknya. Karena itu "daya maksimum" bukan nasihat untuk memakainya terus-menerus.`
    },
    {
      petunjuk: 'Anggap multimeter sebagai beban, lalu pakai pembagi tegangan.',
      jawab: `Terbaca = 0,4 × 10 / (100 + 10) = **0,036 V**

Lebih dari 90% tegangannya jatuh di dalam sensornya sendiri. Multimeternya tidak rusak dan sensornya tidak rusak. Keduanya hanya tidak cocok.

Dibutuhkan penguat dengan resistansi masukan jauh di atas 100 megaohm, misalnya op-amp bermasukan MOSFET yang mencapai ribuan gigaohm. Papan modul pH berisi penguat seperti itu. Kabelnya juga harus bersih, karena keringat jari di papan saja sudah menjadi jalur bocor.`
    },
    {
      petunjuk: 'Cari garis lurus terbaik V = Vth − I·Rth. Kemiringannya negatif.',
      bahasa: 'python',
      kode: `data = [(0.00, 9.03), (0.05, 7.97), (0.10, 7.04), (0.15, 5.98), (0.20, 5.01)]
n = len(data)
ri = sum(i for i, _ in data) / n
rv = sum(v for _, v in data) / n
m = sum((i - ri) * (v - rv) for i, v in data) / sum((i - ri) ** 2 for i, _ in data)
vth, rth = rv - m * ri, -m
print(f"Vth {vth:.2f} V, Rth {rth:.1f} ohm")
for i, v in data:
    print(f"{i:.2f} A: diukur {v:.2f}, garis {vth - i * rth:.2f}, selisih {v - vth + i * rth:+.3f}")`,
      keluaran: `Vth 9.01 V, Rth 20.1 ohm
0.00 A: diukur 9.03, garis 9.01, selisih +0.018
0.05 A: diukur 7.97, garis 8.01, selisih -0.039
0.10 A: diukur 7.04, garis 7.01, selisih +0.034
0.15 A: diukur 5.98, garis 6.00, selisih -0.023
0.20 A: diukur 5.01, garis 5.00, selisih +0.010`,
      catatan: 'Lihat kolom selisihnya, bukan hanya hasilnya. Kalau tandanya acak seperti ini, garis lurus memang cocok. Kalau tandanya berurutan minus-minus-plus-plus-minus, bendanya melengkung dan model Thevenin tidak tepat.'
    },
    {
      petunjuk: 'Pakai KCL di titik temu: arus dari kedua baterai = arus beban.',
      jawab: `**Keduanya 1,5 V**: (1,5 − V)/0,2 + (1,5 − V)/1,0 = V/5 → V = 9 / 6,2 = 1,452 V

- Baterai pertama: 0,242 A
- Baterai kedua: 0,048 A

Yang resistansinya kecil bekerja lima kali lebih keras.

**1,5 V dan 1,2 V**: V = (7,5 + 1,2) / 6,2 = 1,403 V

- Baterai pertama: 0,484 A
- Baterai kedua: (1,2 − 1,403) / 1 = **−0,203 A**

Tandanya negatif: baterai kedua **diisi** oleh yang pertama. Baterai alkalin tidak dirancang untuk itu dan bisa bocor. Itulah alasan di bungkusnya tertulis "jangan mencampur baterai baru dan lama".`
    }
  ]
});

TOPICS.push({
  id: 'elka-transien',
  judul: 'Kapasitor, Induktor & Respons Waktu',
  kategori: 'elektronika',
  tag: ['kapasitor', 'induktor', 'konstanta waktu', 'RC', 'RL', 'RLC', 'redaman', 'decoupling', 'debouncing', 'dioda flyback'],
  ringkas: 'Kapasitor menolak perubahan tegangan, induktor menolak perubahan arus. Keduanya membuat rangkaian butuh waktu, dan waktu itu bisa kamu atur.',

  fungsi: `**Menunda, meratakan, dan menyimpan energi sebentar di dalam rangkaian.**

Terpakai di:

- **Kapasitor 100 nF di setiap IC**: penyelamat dari reset misterius
- **Meredam pantulan tombol** tanpa menulis kode
- **Meratakan PWM** menjadi tegangan
- **Melindungi transistor** dari lonjakan saat motor atau relai dimatikan`,

  feynman: {
    inti: `**Kapasitor** seperti **tangki air kecil**. Mengisinya butuh waktu, dan tegangannya tidak bisa melompat. Mula-mula airnya deras karena tangkinya kosong, lalu makin pelan saat hampir penuh.

**Induktor** seperti **kincir berat**. Memutarnya butuh waktu, dan begitu berputar ia tidak mau berhenti. Kalau alirannya diputus tiba-tiba, ia memaksa terus dan menghasilkan lonjakan tegangan ratusan volt.

Seberapa cepat? Ada satu angka: **konstanta waktu**. Untuk resistor dan kapasitor, \`τ = R × C\`. Setelah satu τ terisi 63%, setelah lima τ dianggap penuh.

Kalau kapasitor dan induktor digabung, energinya bisa bolak-balik di antara keduanya seperti ayunan. Itu **osilasi**, dan resistor bertugas sebagai rem.`,
    istilah: [
      { awam: 'tangki muatan', teknis: 'kapasitor (farad)' },
      { awam: 'kincir arus', teknis: 'induktor (henry)' },
      { awam: 'waktu sampai 63%', teknis: 'konstanta waktu (τ)' },
      { awam: 'masa peralihan sebelum tenang', teknis: 'respons transien' },
      { awam: 'bergoyang atau tidak', teknis: 'redaman (ζ)' }
    ],
    uji: [
      'Kenapa setiap IC dianjurkan punya kapasitor 100 nF sedekat mungkin dengan kakinya?',
      'Kenapa relai butuh dioda sejajar kumparannya?',
      'Apa bedanya respons yang teredam kurang dan teredam lebih?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung konstanta waktu, membuat penyaring tombol dan PWM, dan memasang pelindung untuk beban kumparan.',
    alat: ['Kapasitor 100 nF, 10 µF, 1.000 µF', 'Resistor 10k, 100k', 'Tombol', 'Multimeter', 'Jam', 'Python'],
    langkah: [
      { judul: 'Lihat pengisiannya', isi: '1.000 µF dengan 10k: τ = 10 detik. Ukur tegangannya setiap 5 detik dengan multimeter, lalu gambar kurvanya.' },
      { judul: 'Perhatikan kutubnya', isi: 'Kapasitor elektrolit punya kaki minus bertanda garis. Terbalik berarti panas, menggelembung, bahkan meletus.' },
      { judul: 'Redam pantulan tombol', isi: '10k dan 100 nF memberi τ = 1 ms. Untuk pantulan 5 ms, pakai 10k dan 1 µF.' },
      { judul: 'Ratakan PWM', isi: 'Pilih τ sekitar 10 sampai 50 kali periode PWM. Makin besar makin rata, tetapi makin lambat mengikuti perubahan.' },
      { judul: 'Pasang dioda di relai', isi: 'Katoda (garis) ke sisi positif. Tanpa itu, transistornya mati setelah beberapa kali.' }
    ],
    cek: [
      'Kutub kapasitor elektrolit sudah diperiksa dua kali',
      'Tegangan kerja kapasitor minimal 1,5 kali tegangan rangkaian',
      'Setiap beban kumparan punya jalur untuk arusnya saat dimatikan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: filter RC versi program',

  konsep: `
**Persamaan dasarnya**

| | Kapasitor | Induktor |
|---|---|---|
| Hubungan | i = C·dv/dt | v = L·di/dt |
| Yang tidak bisa melompat | tegangan | arus |
| Saat baru dinyalakan | seperti kabel | seperti putus |
| Setelah lama | seperti putus | seperti kabel |
| Energi | ½·C·V² | ½·L·I² |

**Orde satu**

\`x(t) = x akhir + (x awal − x akhir)·e^(−t/τ)\`

- RC: \`τ = R·C\`
- RL: \`τ = L/R\`

| Waktu | Tercapai |
|---|---|
| 1τ | 63,2% |
| 2τ | 86,5% |
| 3τ | 95,0% |
| 5τ | 99,3% |

**Orde dua (RLC seri)**

- Frekuensi alami: \`ω0 = 1/√(L·C)\`
- Redaman: \`ζ = (R/2)·√(C/L)\`

| ζ | Perilaku |
|---|---|
| < 1 | teredam kurang: melewati target lalu bergoyang |
| = 1 | teredam kritis: tercepat tanpa melewati |
| > 1 | teredam lebih: lambat merayap |

Persamaan yang sama muncul di pegas mobil dan di sistem kendali.

**Kapasitor pelepas (decoupling)**

Saat ribuan transistor berpindah bersamaan, IC minta arus dalam hitungan nanodetik. Kabel catu punya induktansi, jadi tidak bisa memberi secepat itu, dan tegangannya anjlok sesaat. Kapasitor kecil di sebelah kaki IC menjadi persediaan terdekat.

- **100 nF** keramik di setiap IC, sedekat mungkin
- **10–100 µF** di setiap papan, untuk lonjakan yang lebih lama

**Lonjakan induktif**

\`V = L·di/dt\`. Kumparan relai 0,1 H dengan arus 50 mA yang diputus dalam 1 mikrodetik secara teori menghasilkan 5.000 V. Dioda sejajar memberi arus itu jalan memutar.
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: String.raw`/* Tapis lolos-rendah orde satu, persis perilaku RC */
float saring(float lama, float baru, float dt, float tau) {
    float a = dt / (tau + dt);
    return lama + a * (baru - lama);
}

/* Versi bilangan bulat untuk mikrokontroler, a = 1/16 */
int32_t simpan;                                  /* nilai x 16 */
int16_t saring_cepat(int16_t baru) {
    simpan += baru - (simpan >> 4);
    return simpan >> 4;
}`,
      penjelasan: `
Setiap langkah, hasilnya bergeser sebagian kecil ke arah nilai baru. Itu persis kelakuan kapasitor: arus pengisinya sebanding dengan selisih tegangan.

Memilih antara resistor-kapasitor dan program bukan soal selera. Yang di program gratis dan mudah diubah, tetapi hanya bekerja **setelah** ADC. Derau yang lebih cepat dari laju cuplik sudah telanjur menyamar (aliasing). Karena itu biasanya dipakai keduanya: RC sederhana di depan, lalu saringan yang lebih halus di program.

Versi kedua tidak memakai pembagian maupun pecahan. Menyimpan nilai 16 kali lipat membuat pecahannya tidak hilang.
`
    }
  ],

  kode: {
    python: String.raw`# RC, RL, RLC, meratakan PWM, dan lonjakan relai
import math

print("1) Mengisi 1.000 uF lewat 10k dari 5 V (tau 10 s)")
v, dt = 0.0, 0.001
for langkah in range(1, 50001):
    v += (5 - v) / 10 * dt
    if langkah in (5000, 10000, 20000, 50000):
        t = langkah * dt
        print(f"   {t:>3.0f} s: simulasi {v:.3f} V, rumus {5 * (1 - math.exp(-t / 10)):.3f} V")

print("\n2) RLC seri L = 10 mH, C = 1 uF, diberi lompatan 5 V")
L, C = 10e-3, 1e-6
for R in (20, 200, 1000):
    z = R / 2 * math.sqrt(C / L)
    v = i = puncak = 0.0
    dt, tenang = 1e-7, 0.0
    for n in range(200000):
        i += (5 - R * i - v) / L * dt
        v += i / C * dt
        puncak = max(puncak, v)
        if abs(v - 5) > 0.1:
            tenang = n * dt
    jenis = "bergoyang" if z < 0.999 else ("kritis" if z < 1.001 else "merayap")
    print(f"   R {R:>4}: redaman {z:.2f} ({jenis}), puncak {puncak:.2f} V, tenang sesudah {tenang * 1000:.2f} ms")

print("\n3) Meratakan PWM 490 Hz duty 50% dari 5 V")
for tau in (0.001, 0.01, 0.1):
    v, dt, T = 0.0, 1e-5, 1 / 490
    riak, capai = [], None
    for n in range(int(1.2 / dt)):
        t = n * dt
        v += ((5 if (t % T) < T / 2 else 0) - v) / tau * dt
        if capai is None and v > 2.4:
            capai = t
        if t > 1.1:
            riak.append(v)
    print(f"   tau {tau * 1000:>4.0f} ms: riak {(max(riak) - min(riak)) * 1000:5.0f} mV, butuh {capai * 1000:4.0f} ms untuk mendekati 2,5 V")

print("\n4) Relai 12 V, 240 ohm, 0,1 H dimatikan dalam 10 mikrodetik")
arus = 12 / 240
print(f"   tanpa dioda: {0.1 * arus / 10e-6:.0f} V secara teori")
print(f"   dengan dioda: transistor hanya menahan {12 + 0.7:.1f} V, arus habis dalam sekitar {5 * 0.1 / 240 * 1000:.1f} ms")

print("\n5) IC minta 100 mA selama 20 ns, kabel catu tidak sempat memberi")
for nama, c in (("10 nF", 10e-9), ("100 nF", 100e-9)):
    print(f"   kapasitor {nama:<6}: tegangan turun {0.1 * 20e-9 / c * 1000:.0f} mV")`
  },

  output: `1) Mengisi 1.000 uF lewat 10k dari 5 V (tau 10 s)
     5 s: simulasi 1.967 V, rumus 1.967 V
    10 s: simulasi 3.161 V, rumus 3.161 V
    20 s: simulasi 4.323 V, rumus 4.323 V
    50 s: simulasi 4.966 V, rumus 4.966 V

2) RLC seri L = 10 mH, C = 1 uF, diberi lompatan 5 V
   R   20: redaman 0.10 (bergoyang), puncak 8.65 V, tenang sesudah 3.84 ms
   R  200: redaman 1.00 (kritis), puncak 5.00 V, tenang sesudah 0.58 ms
   R 1000: redaman 5.00 (merayap), puncak 5.00 V, tenang sesudah 3.88 ms

3) Meratakan PWM 490 Hz duty 50% dari 5 V
   tau    1 ms: riak  2386 mV, butuh    1 ms untuk mendekati 2,5 V
   tau   10 ms: riak   260 mV, butuh   23 ms untuk mendekati 2,5 V
   tau  100 ms: riak    26 mV, butuh  311 ms untuk mendekati 2,5 V

4) Relai 12 V, 240 ohm, 0,1 H dimatikan dalam 10 mikrodetik
   tanpa dioda: 500 V secara teori
   dengan dioda: transistor hanya menahan 12.7 V, arus habis dalam sekitar 2.1 ms

5) IC minta 100 mA selama 20 ns, kabel catu tidak sempat memberi
   kapasitor 10 nF : tegangan turun 200 mV
   kapasitor 100 nF: tegangan turun 20 mV`,

  proyek: [
    {
      nama: 'Game ular dengan Java Swing (proyek mata kuliah PBO)',
      isi: `Dalam satu langkah ular (200 ms), pemain bisa menekan dua tombol, dan tombol kedua membuat ular berbalik menabrak tubuhnya sendiri. Masalahnya: programku bereaksi pada **setiap** perubahan, sedangkan ularnya hanya bergerak sekali tiap 200 ms.

Rangkaian RC menyelesaikan masalah sejenis dengan cara yang berbeda. Ia tidak memilih tombol mana yang sah. Ia membuat perubahan yang terlalu cepat **tidak terlihat**.

Keduanya mengajarkan pertanyaan yang sama: secepat apa sistemku boleh berubah, dan apa yang harus terjadi pada masukan yang lebih cepat dari itu? Untuk pantulan tombol jawabannya "abaikan". Untuk game jawabannya "simpan di antrean", karena tekanan kedua memang diinginkan pemain.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memasang elektrolit terbalik.', kenapa: 'Lapisan isolatornya rusak, cairannya mendidih, dan kapasitornya meletus.', benar: 'Cocokkan garis minus dengan ground sebelum menyalakan.' },
    { salah: 'Menaruh kapasitor 100 nF jauh dari IC.', kenapa: 'Kabel panjang punya induktansi, sehingga persediaannya datang terlambat.', benar: 'Pasang tepat di antara kaki VCC dan GND.' },
    { salah: 'Menyalakan motor dan mikrokontroler dari catu yang sama tanpa kapasitor besar.', kenapa: 'Saat motor mulai berputar, tegangannya anjlok dan mikrokontroler reset.', benar: 'Tambahkan 470 µF atau lebih, atau pisahkan catunya.' },
    { salah: 'Menggerakkan relai tanpa dioda.', kenapa: 'Lonjakan saat dimatikan merusak transistor, dan kerusakannya bisa baru terasa setelah puluhan kali.', benar: 'Pasang dioda sejajar kumparan, terbalik terhadap catu.' }
  ],

  analogi: `**Kapasitor** seperti **bak mandi**: keran yang dibuka-tutup tidak langsung mengubah tinggi airnya. Bak yang besar meratakan semuanya, tetapi lama terisi.

**Induktor** seperti **gerobak penuh batu**: sulit mulai bergerak, dan sulit dihentikan. Kalau kamu memasang tembok tepat di depannya, temboknya yang jebol. Dioda flyback adalah jalan memutar supaya gerobaknya berhenti pelan-pelan.

**RLC** seperti pintu ayun restoran. Tanpa peredam ia mengayun bolak-balik. Dengan peredam yang pas ia menutup sekali dan diam.`,

  latihan: [
    'Rancang penunda 0,5 detik: kapasitor diisi dari 5 V lewat resistor dan dianggap "aktif" saat mencapai 3,3 V. Pilih R untuk C = 10 µF.',
    'Superkapasitor 1 F dipakai sebagai cadangan jam 3,3 V yang memakai 2 µA dan berhenti di 2,0 V. Berapa lama bertahan?',
    'Kumparan motor kecil 5 mH dan 4 ohm. Berapa konstanta waktunya, dan kenapa frekuensi PWM di bawah 200 Hz membuat motornya bergetar?',
    'Buat program yang mencari nilai R supaya RLC (10 mH, 1 µF) melewati target paling banyak 5% dan setenang mungkin.',
    'Kenapa lampu LED adaptor laptop masih menyala beberapa detik setelah dicabut? Apa bahayanya untuk orang yang membongkarnya?'
  ],
  kunci: [
    {
      petunjuk: 'Pakai rumus pengisian, lalu cari τ dari 3,3 = 5·(1 − e^(−t/τ)).',
      jawab: `e^(−t/τ) = 1 − 0,66 = 0,34 → t/τ = 1,079 → τ = 0,5 / 1,079 = 0,463 s

R = 0,463 / 10 µF = **46,3 kΩ** → pasang **47 kΩ**.

Jangan berharap tepat. Kapasitor elektrolit bertoleransi 20%, jadi tundanya antara 0,4 dan 0,6 detik. Untuk waktu yang tepat, hitung dengan mikrokontroler.`
    },
    {
      petunjuk: 'Arusnya tetap, jadi tegangannya turun lurus: C·ΔV = I·t.',
      jawab: `t = 1 × (3,3 − 2,0) / 0,000002 = 650.000 detik = **7,5 hari**

Itu hitungan ideal. Superkapasitor punya kebocoran sendiri, sering kali beberapa mikroampere, yang bisa **lebih besar** daripada pemakaian jamnya. Kenyataannya mungkin hanya 2 sampai 3 hari. Baterai kancing CR2032 bertahan bertahun-tahun untuk keperluan yang sama.`
    },
    {
      petunjuk: 'τ = L/R. Bandingkan dengan lama satu periode PWM.',
      jawab: `τ = 0,005 / 4 = **1,25 ms**

Pada 200 Hz periodenya 5 ms. Di bagian mati PWM (2,5 ms), arusnya sudah turun sampai 13%. Torsi motor sebanding dengan arus, jadi motornya didorong lalu dilepas 200 kali per detik, dan terasa sebagai getaran.

Di atas beberapa kHz, arusnya hampir rata karena tidak sempat turun. Di atas 20 kHz dengungnya juga tidak terdengar.`
    },
    {
      petunjuk: 'Coba banyak nilai R, simulasikan, lalu saring yang melewati target lebih dari 5%.',
      bahasa: 'python',
      kode: `import math
L, C = 10e-3, 1e-6
def uji(R):
    v = i = puncak = tenang = 0.0
    dt = 5e-7
    for n in range(20000):
        i += (1 - R * i - v) / L * dt
        v += i / C * dt
        puncak = max(puncak, v)
        if abs(v - 1) > 0.05:
            tenang = n * dt
    return puncak - 1, tenang * 1000

terbaik = min((r for r in range(40, 400, 2) if uji(r)[0] <= 0.05), key=lambda r: uji(r)[1])
for R in (60, terbaik, 200, 300):
    lewat, t = uji(R)
    print(f"R {R:>3}: redaman {R / 2 * math.sqrt(C / L):.2f}, melewati {lewat:5.1%}, tenang {t:.2f} ms{'  <- terbaik' if R == terbaik else ''}")`,
      keluaran: `R  60: redaman 0.30, melewati 37.2%, tenang 1.01 ms
R 138: redaman 0.69, melewati  5.0%, tenang 0.28 ms  <- terbaik
R 200: redaman 1.00, melewati -0.0%, tenang 0.47 ms
R 300: redaman 1.50, melewati -0.0%, tenang 0.82 ms`,
      catatan: `Yang tercepat bukan teredam kritis (ζ = 1), melainkan sekitar **0,7**. Melewati target sedikit ternyata lebih cepat daripada merayap mendekatinya.

Angka 0,7 itu akan sering kamu temui lagi di Sistem Kendali dan di rancangan filter.`
    },
    {
      petunjuk: 'Di mana energinya disimpan setelah listriknya dicabut?',
      jawab: `Di kapasitor besar di sisi masukan. Listrik 220 V AC disearahkan menjadi sekitar **310 V DC** dan disimpan di sana supaya keluarannya tetap rata saat gelombang AC-nya melewati nol.

Untuk 100 µF: energinya ½ × 0,0001 × 310² = 4,8 J. Cukup untuk menyengat dengan keras, dan tersimpan berdetik-detik sampai bermenit-menit setelah dicabut.

Karena itu catu daya yang terhubung ke listrik rumah **tidak dibongkar** untuk latihan. Belajarlah dari sisi keluarannya, 5 sampai 19 V.`
    }
  ]
});

TOPICS.push({
  id: 'elka-dioda',
  judul: 'Semikonduktor, Dioda & Catu Daya',
  kategori: 'elektronika',
  tag: ['semikonduktor', 'PN junction', 'dioda', 'penyearah', 'zener', 'LED', 'regulator', 'riak', 'catu daya'],
  ringkas: 'Dioda adalah katup satu arah untuk listrik. Empat buah cukup untuk mengubah listrik bolak-balik menjadi searah.',

  fungsi: `**Mengubah listrik bolak-balik menjadi searah, dan melindungi rangkaian dari tegangan yang salah.**

Terpakai di:

- **Setiap adaptor dan pengisi daya**
- **Pelindung polaritas terbalik**: baterai dipasang terbalik tidak merusak alat
- **Pelindung ESD** di port USB dan pin mikrokontroler
- **LED, panel surya, dan sensor cahaya**: semuanya dioda dalam bentuk lain`,

  feynman: {
    inti: `Pentil ban sepeda membiarkan udara masuk kalau kamu memompa cukup kuat, tetapi tidak membiarkannya keluar. **Dioda** adalah pentil untuk listrik. Dorong dengan lebih dari 0,7 volt, dan arus mengalir deras. Dorong dari arah sebaliknya, dan tidak ada yang lewat.

Dari mana katupnya? Silikon murni hampir tidak menghantar listrik. Kalau dicampur sedikit bahan lain, ia mulai menghantar. Campuran **N** kelebihan elektron, campuran **P** kekurangan. Tempelkan keduanya, dan di perbatasannya muncul semacam bukit kecil setinggi 0,7 volt. Bukit itulah katupnya.

Gunanya terasa saat membuat catu daya. Listrik dari trafo berayun naik-turun, positif-negatif, sedangkan alatmu ingin arus yang searah:

- Empat dioda membalik ayunan negatif ke atas
- Kapasitor besar mengisi lembahnya
- Regulator meratakan sisanya`,
    istilah: [
      { awam: 'silikon yang diberi campuran', teknis: 'doping (tipe P dan tipe N)' },
      { awam: 'perbatasan P dan N', teknis: 'sambungan PN' },
      { awam: 'bayaran 0,7 volt', teknis: 'tegangan maju (forward voltage)' },
      { awam: 'sisa gelombang setelah diratakan', teknis: 'riak (ripple)' },
      { awam: 'dioda yang sengaja dipakai terbalik', teknis: 'dioda zener' }
    ],
    uji: [
      'Kenapa LED biru butuh tegangan lebih tinggi daripada LED merah?',
      'Kenapa jembatan dioda membuang dua kali 0,7 volt, bukan sekali?',
      'Kenapa kapasitor perata yang terlalu besar justru membuat arus puncaknya berbahaya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih dioda, menghitung kapasitor perata, dan memeriksa apakah regulator masih punya cukup tegangan.',
    alat: ['Dioda 1N4007 dan 1N5819', 'Multimeter dengan mode dioda', 'Adaptor 9 atau 12 V', 'Regulator', 'Python'],
    langkah: [
      { judul: 'Tes dioda', isi: 'Mode dioda di multimeter: satu arah menunjukkan sekitar 0,5–0,7 V, arah sebaliknya "OL". Kalau kedua arah berbunyi, diodanya sudah rusak.' },
      { judul: 'Kenali kakinya', isi: 'Garis di badan dioda adalah **katoda** (sisi keluar). Di LED, kaki yang lebih pendek adalah katoda.' },
      { judul: 'Lindungi dari terbalik', isi: 'Pasang Schottky 1N5819 berderet di jalur positif. Rugi tegangannya hanya sekitar 0,3 V.' },
      { judul: 'Hitung kapasitornya', isi: `\`C = I / (2 × f × riak)\`. Untuk 0,5 A, 50 Hz, riak 2 V: 2.500 µF. Pakai 3.300.` },
      { judul: 'Periksa sisa tegangannya', isi: 'Titik terendah riak harus lebih tinggi dari keluaran regulator ditambah tegangan jatuhnya (dropout).' }
    ],
    cek: [
      'Tegangan balik dioda minimal dua kali tegangan puncak',
      'Titik terendah riak masih di atas kebutuhan regulator',
      'Latihan memakai adaptor yang sudah jadi, bukan trafo yang tersambung ke listrik rumah'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: dioda ideal dalam satu baris',

  konsep: `
**Persamaan dioda**

\`I = Is·(e^(V / nVt) − 1)\`, dengan Vt sekitar 26 mV pada suhu ruang.

Eksponensial: setiap tambahan 60 mV membuat arusnya **sepuluh kali** lebih besar. Karena itu tegangan dioda tampak hampir tetap, dan karena itu pula LED tidak boleh tanpa resistor.

| Jenis | Tegangan maju | Dipakai untuk |
|---|---|---|
| Silikon biasa (1N4007) | 0,7–1 V | penyearah 50 Hz |
| Schottky (1N5819) | 0,2–0,4 V | catu daya pensaklaran, pelindung |
| LED merah | sekitar 2,0 V | penanda |
| LED biru dan putih | sekitar 3,0–3,3 V | penerangan |
| Zener | dipakai terbalik, 2,4–200 V | acuan dan pelindung |

Tegangan LED mengikuti energi cahayanya: cahaya biru lebih berenergi, jadi butuh tegangan lebih tinggi.

**Penyearah**

| Susunan | Dioda | Keluaran puncak | Frekuensi riak |
|---|---|---|---|
| Setengah gelombang | 1 | Vp − 0,7 | f |
| Jembatan | 4 | Vp − 1,4 | 2f |

\`Vp = √2 × Vrms\`. Trafo "12 V" berpuncak 17 V.

**Menghaluskan**

Riak kira-kira \`I / (2·f·C)\` untuk jembatan. Kapasitor lebih besar berarti riak lebih kecil, tetapi diisi dalam waktu lebih singkat, sehingga arus puncaknya jauh lebih besar.

**Regulator**

| Jenis | Efisiensi | Derau | Kapan |
|---|---|---|---|
| Linear (7805) | Vout / Vin | sangat rendah | arus kecil, selisih tegangan kecil |
| LDO (AMS1117) | Vout / Vin | rendah | 5 V ke 3,3 V |
| Buck | 85–95% | ada, di frekuensi pensaklaran | selisih besar, baterai |
| Boost | 80–95% | ada | baterai 3,7 V ke 5 V |

**Zener** sejajar beban menahan tegangan pada nilainya. Sebagai regulator boros, tetapi sebagai pelindung lonjakan sangat berguna.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def jembatan(v):
    return max(abs(v) - 2 * 0.7, 0)     # dua dioda selalu menyala bersamaan

def langkah(v_kap, v_masuk, arus_beban, C, dt):
    if v_masuk > v_kap:
        return v_masuk                  # dioda menyala: kapasitor ikut naik
    return v_kap - arus_beban / C * dt  # dioda mati: kapasitor melayani beban sendirian`,
      penjelasan: `
Kunci pemahamannya ada di \`if\`. Dioda hanya menyala saat tegangan masuk **lebih tinggi** dari kapasitor. Itu terjadi sebentar di dekat puncak.

Di sisa waktunya kapasitor bekerja sendirian dan tegangannya turun lurus: \`ΔV = I·Δt / C\`.

Akibat yang sering mengejutkan: semua energi untuk satu periode masuk hanya dalam beberapa milidetik. Beban 0,5 A bisa berarti arus dioda puncak 5 A lebih. Itu sebabnya dioda penyearah selalu dipilih jauh di atas arus rata-ratanya.
`
    }
  ],

  kode: {
    python: String.raw`# Kurva dioda, penyearah, riak, regulator, dan warna LED
import math

print("1) Arus LED merah tanpa dan dengan resistor (model eksponensial)")
def led(v, Is=1e-18, n=2.0):
    return Is * (math.exp(v / (n * 0.026)) - 1)
for v in (1.8, 1.9, 2.0, 2.1):
    print(f"   {v} V -> {led(v) * 1000:9.2f} mA")
def titik_kerja(catu, R):
    a, b = 0.0, catu
    for _ in range(60):                       # bagi dua: arus LED = arus resistor
        m = (a + b) / 2
        a, b = (m, b) if led(m) < (catu - m) / R else (a, m)
    return a, (catu - a) / R
for catu in (4.8, 5.0, 5.2):
    v, i = titik_kerja(catu, 330)
    print(f"   catu {catu} V lewat 330 ohm: LED {v:.3f} V, {i * 1000:.2f} mA")

print("\n2) Trafo 12 V 50 Hz, jembatan, beban 0,5 A")
Vp = 12 * math.sqrt(2)
print(f"   puncak trafo {Vp:.1f} V, sesudah dioda {Vp - 1.4:.1f} V")
print("   kapasitor   terendah   riak    arus dioda puncak")
for C in (470e-6, 1000e-6, 3300e-6):
    v, dt, rendah, tinggi, puncak = Vp - 1.4, 2e-6, 99, 0, 0
    for n in range(50000):
        t = n * dt
        masuk = max(abs(Vp * math.sin(2 * math.pi * 50 * t)) - 1.4, 0)
        baru = masuk if masuk > v else v - 0.5 / C * dt
        if t > 0.04:
            if masuk > v:
                puncak = max(puncak, C * (baru - v) / dt + 0.5)
            rendah, tinggi = min(rendah, baru), max(tinggi, baru)
        v = baru
    print(f"   {C * 1e6:>5.0f} uF    {rendah:5.1f} V   {tinggi - rendah:4.1f} V   {puncak:4.1f} A   {'cukup untuk 7812' if rendah > 14 else 'KURANG untuk 7812 (perlu 14 V)'}")

print("\n3) Dari 12 V ke 5 V, 0,8 A")
for nama, ef in (("linear", 5 / 12), ("buck", 0.90)):
    masuk = 5 * 0.8 / ef
    print(f"   {nama:<7} masuk {masuk:.1f} W, panas {masuk - 4:.1f} W, tahan {12 * 7 / masuk:.0f} jam dari aki 12 V 7 Ah")

print("\n4) Warna LED dan energi cahayanya")
for warna, nm in (("inframerah", 940), ("merah", 630), ("hijau", 525), ("biru", 465)):
    print(f"   {warna:<10} {nm} nm: energi {1239.84 / nm:.2f} eV, jadi butuh minimal sekitar {1239.84 / nm:.1f} V")`
  },

  output: `1) Arus LED merah tanpa dan dengan resistor (model eksponensial)
   1.8 V ->      1.08 mA
   1.9 V ->      7.39 mA
   2.0 V ->     50.54 mA
   2.1 V ->    345.79 mA
   catu 4.8 V lewat 330 ohm: LED 1.909 V, 8.76 mA
   catu 5.0 V lewat 330 ohm: LED 1.912 V, 9.36 mA
   catu 5.2 V lewat 330 ohm: LED 1.916 V, 9.95 mA

2) Trafo 12 V 50 Hz, jembatan, beban 0,5 A
   puncak trafo 17.0 V, sesudah dioda 15.6 V
   kapasitor   terendah   riak    arus dioda puncak
     470 uF      8.5 V    7.1 V    2.5 A   KURANG untuk 7812 (perlu 14 V)
    1000 uF     11.7 V    3.8 V    4.3 A   KURANG untuk 7812 (perlu 14 V)
    3300 uF     14.3 V    1.3 V    7.3 A   cukup untuk 7812

3) Dari 12 V ke 5 V, 0,8 A
   linear  masuk 9.6 W, panas 5.6 W, tahan 9 jam dari aki 12 V 7 Ah
   buck    masuk 4.4 W, panas 0.4 W, tahan 19 jam dari aki 12 V 7 Ah

4) Warna LED dan energi cahayanya
   inframerah 940 nm: energi 1.32 eV, jadi butuh minimal sekitar 1.3 V
   merah      630 nm: energi 1.97 eV, jadi butuh minimal sekitar 2.0 V
   hijau      525 nm: energi 2.36 eV, jadi butuh minimal sekitar 2.4 V
   biru       465 nm: energi 2.67 eV, jadi butuh minimal sekitar 2.7 V`,

  proyek: [
    {
      nama: 'Kapasitor yang tampak cukup (percobaan untuk catatan ini)',
      isi: `Di bagian 2, kapasitor 1.000 µF terlihat masuk akal. Riaknya "hanya" 3,8 V dari 15,6 V, dan rata-ratanya masih di atas 13 V. Kalau diukur dengan multimeter, angkanya tampak aman untuk regulator 12 V.

Yang tidak terlihat di multimeter adalah **titik terendahnya**: 11,7 V, seratus kali setiap detik. Di saat itu regulatornya kehabisan ruang dan keluarannya ikut turun sebentar. Gejalanya di alat: dengung di pengeras suara, atau mikrokontroler yang reset sesekali.

Multimeter menunjukkan rata-rata, sedangkan yang merusak adalah nilai terburuknya. Pelajaran yang sama berlaku saat membaca waktu respons server: rata-rata yang bagus bisa menyembunyikan permintaan yang paling lambat.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memilih dioda dari arus rata-rata bebannya saja.', kenapa: 'Arus puncaknya bisa sepuluh kali lebih besar saat kapasitor diisi.', benar: 'Beri cadangan besar, dan lihat angka arus lonjakan di lembar data.' },
    { salah: 'Mengira trafo 12 V menghasilkan 12 V DC.', kenapa: '12 V itu nilai efektif. Puncaknya 17 V dan bisa merusak kapasitor 16 V.', benar: 'Kalikan √2, lalu pilih kapasitor minimal 25 V.' },
    { salah: 'Memberi 7805 masukan 6 V.', kenapa: 'Ia butuh sekitar 2 V di atas keluarannya. Di bawah itu keluarannya ikut turun.', benar: 'Beri minimal 7 V, atau pakai LDO.' },
    { salah: 'Memasang LED sejajar dengan satu resistor bersama.', kenapa: 'LED yang tegangannya sedikit lebih rendah mengambil hampir semua arus.', benar: 'Satu resistor untuk setiap LED.' }
  ],

  analogi: `Bayangkan **pintu putar stasiun** yang hanya berputar ke dalam.

Orang bisa masuk asal mendorong cukup kuat (0,7 volt), dan tidak bisa keluar lewat pintu yang sama. Itulah **dioda**.

**Jembatan dioda** adalah empat pintu yang disusun supaya orang dari pintu utara maupun selatan selalu berakhir di peron yang sama.

**Kapasitor** adalah ruang tunggu: kereta datang berombongan setiap 10 menit, tetapi orang keluar dari ruang tunggu dengan rata. **Regulator** adalah petugas di pintu keluar yang memastikan jumlahnya selalu sama.`,

  latihan: [
    'Trafo 9 V, jembatan dioda silikon. Berapa tegangan puncak DC-nya? Bolehkah memakai kapasitor bertegangan 10 V?',
    'Alat memakai 200 mA. Hitung kapasitor perata supaya riaknya 1 V pada listrik 50 Hz dengan jembatan.',
    'Zener 5,1 V melindungi pin mikrokontroler dari sinyal 12 V lewat resistor 1k. Berapa arus dan daya zener-nya?',
    'Buat program yang membandingkan penyearah setengah gelombang dan jembatan untuk beban dan kapasitor yang sama.',
    'Pengisi daya ponsel yang dicolokkan tanpa ponsel tetap memakai sekitar 0,1 W. Dari mana hilangnya? Hitung biayanya setahun kalau 1 kWh Rp1.500.'
  ],
  kunci: [
    {
      petunjuk: 'Kalikan √2, lalu kurangi dua dioda.',
      jawab: `9 × 1,414 − 1,4 = **11,3 V**

Tidak boleh memakai kapasitor 10 V. Bahkan 11,3 V itu belum yang terburuk: listrik rumah bisa 10% lebih tinggi, dan trafo tanpa beban mengeluarkan lebih dari angka namanya. Kenyataannya bisa 14 V. Pilih **25 V**.`
    },
    {
      petunjuk: 'C = I / (2·f·riak).',
      jawab: `C = 0,2 / (2 × 50 × 1) = 0,002 F = **2.000 µF** → pasang **2.200 µF**.

Rumus ini sedikit melebihkan, karena menganggap kapasitor bekerja sendirian sepanjang setengah periode penuh. Melebihkan di arah yang aman tidak masalah.`
    },
    {
      petunjuk: 'Resistor menahan sisa tegangannya. Arusnya terbagi antara pin dan zener.',
      jawab: `Arus: (12 − 5,1) / 1.000 = **6,9 mA**. Pin hampir tidak menarik arus, jadi semuanya lewat zener.

Daya zener: 5,1 × 0,0069 = **35 mW**, jauh di bawah batas zener kecil 500 mW.

Untuk pin 3,3 V, zener 3,3 V kurang tajam: ia sudah mulai bocor di 2,5 V dan mengganggu sinyal. Lebih baik memakai pembagi tegangan.`
    },
    {
      petunjuk: 'Yang berubah hanya cara membentuk tegangan masuknya.',
      bahasa: 'python',
      kode: `import math
def uji(jenis, C=1000e-6, I=0.3, Vp=17.0):
    v, dt, rendah, tinggi = 15.0, 5e-6, 99, 0
    for n in range(24000):
        s = Vp * math.sin(2 * math.pi * 50 * n * dt)
        masuk = max(s - 0.7, 0) if jenis == "setengah" else max(abs(s) - 1.4, 0)
        v = masuk if masuk > v else v - I / C * dt
        if n * dt > 0.06:
            rendah, tinggi = min(rendah, v), max(tinggi, v)
    return tinggi, rendah
for j in ("setengah", "jembatan"):
    t, r = uji(j)
    print(f"{j:<9} puncak {t:.1f} V, terendah {r:.1f} V, riak {t - r:.1f} V")`,
      keluaran: `setengah  puncak 16.3 V, terendah 11.1 V, riak 5.2 V
jembatan  puncak 15.6 V, terendah 13.1 V, riak 2.5 V`,
      catatan: 'Setengah gelombang punya puncak sedikit lebih tinggi, tetapi riaknya sekitar dua kali lebih besar karena kapasitornya menunggu dua kali lebih lama. Selisih harga tiga dioda jauh lebih murah daripada kapasitor yang dua kali lebih besar.'
    },
    {
      petunjuk: 'Rangkaian mana yang tetap bekerja walaupun tidak ada beban?',
      jawab: `Pengendali pensaklarannya, kapasitor yang terus bocor sedikit, rugi inti trafo, dan LED penandanya.

0,1 W × 8.760 jam = 0,876 kWh = sekitar **Rp1.300 setahun**.

Jadi mencabut pengisi daya hampir tidak menghemat apa pun. Angka itu berbeda jauh untuk alat lama seperti trafo besi yang memakai 2 sampai 3 W saat menganggur, atau dekoder TV yang memakai 10 W terus-menerus.

Alasan mencabutnya lebih ke keselamatan: alat murah yang rusak bisa memanas tanpa ada yang melihat.`
    }
  ]
});

TOPICS.push({
  id: 'elka-transistor',
  judul: 'Transistor sebagai Sakelar: BJT & MOSFET',
  kategori: 'elektronika',
  tag: ['transistor', 'BJT', 'MOSFET', 'sakelar', 'basis', 'gerbang', 'RDS(on)', 'H-bridge', 'relai', 'level shifter'],
  ringkas: 'Pin mikrokontroler hanya kuat menyalakan LED. Transistor membuat arus sekecil itu mengendalikan motor, relai, dan lampu.',

  fungsi: `**Mengendalikan arus besar dengan arus atau tegangan yang sangat kecil.**

Terpakai di:

- **Menggerakkan motor, relai, pompa, dan pita LED** dari mikrokontroler
- **H-bridge**: memutar motor maju dan mundur
- **Gerbang logika**: prosesor berisi miliaran sakelar ini
- **Memutus daya** ke bagian yang tidak dipakai supaya baterai awet`,

  feynman: {
    inti: `Bayangkan **keran air**. Tanganmu memutar kerannya dengan tenaga kecil, dan air yang deras mengalir. Tenaga airnya bukan dari tanganmu. Tanganmu hanya **mengizinkan**.

Transistor adalah keran untuk listrik.

- **BJT** dibuka dengan **arus** kecil di kaki basis. Setiap 1 mA di basis mengizinkan kira-kira 100 mA lewat.
- **MOSFET** dibuka dengan **tegangan** di kaki gate. Setelah terbuka, ia hampir tidak memakai arus sama sekali.

Sebagai sakelar, ada satu aturan: buka penuh atau tutup penuh. Setengah terbuka berarti ada tegangan **dan** arus bersamaan, dan hasil kalinya menjadi panas.

Karena itu lampu diredupkan dengan membuka-tutup sangat cepat (PWM), bukan dengan membuka setengah.`,
    istilah: [
      { awam: 'keran yang dibuka arus', teknis: 'BJT (basis, kolektor, emitor)' },
      { awam: 'keran yang dibuka tegangan', teknis: 'MOSFET (gate, drain, source)' },
      { awam: 'terbuka penuh', teknis: 'jenuh (BJT) atau daerah ohmik (MOSFET)' },
      { awam: 'hambatan saat terbuka', teknis: 'RDS(on)' },
      { awam: 'empat sakelar pembalik arah', teknis: 'H-bridge' }
    ],
    uji: [
      'Kenapa transistor setengah terbuka lebih panas daripada yang terbuka penuh?',
      'Kenapa IRF540N sering gagal kalau digerakkan langsung dari Arduino atau ESP32?',
      'Kenapa relai yang digerakkan transistor tetap butuh dioda?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung resistor basis, memilih MOSFET untuk mikrokontroler, dan menghitung panasnya.',
    alat: ['Transistor 2N2222', 'MOSFET IRLZ44N', 'Resistor 1k dan 10k', 'Motor DC kecil', 'Dioda', 'Mikrokontroler', 'Lembar data'],
    langkah: [
      { judul: 'Hitung kebutuhan arusnya', isi: 'Ukur atau baca arus beban saat **macet**, bukan saat berputar bebas. Motor kecil bisa 5 sampai 8 kali lebih besar.' },
      { judul: 'BJT: hitung resistor basis', isi: `Pakai penguatan 10, bukan angka hFE di lembar data. \`Rb = (V pin − 0,7) / (I beban / 10)\`.` },
      { judul: 'MOSFET: baca baris yang benar', isi: 'Cari RDS(on) pada **VGS = 4,5 V atau 2,5 V**, bukan VGS(th). VGS(th) hanya batas mulai bocor, bukan batas terbuka.' },
      { judul: 'Pasang pelengkapnya', isi: '100–220 ohm di gate, 10k dari gate ke ground, dan dioda sejajar beban kumparan.' },
      { judul: 'Hitung panasnya', isi: `\`P = I² × RDS(on)\`. Di bawah 0,5 W biasanya aman tanpa heatsink.` }
    ],
    cek: [
      'Ground mikrokontroler tersambung dengan ground catu motor',
      'Gate atau basis tidak mengambang saat mikrokontroler baru menyala',
      'Transistor terasa hangat, bukan panas, setelah 5 menit'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: H-bridge yang tidak pernah hubung singkat',

  konsep: `
**BJT NPN sebagai sakelar**

- Mati: basis di bawah 0,6 V
- Jenuh: arus basis ≥ arus kolektor / 10. Tegangan kolektor-emitor tinggal 0,1–0,3 V
- \`Rb = (V pin − 0,7) × 10 / Ic\`

**MOSFET kanal N sebagai sakelar**

- Mati: VGS di bawah ambang
- Terbuka penuh: VGS cukup tinggi, berperilaku seperti resistor kecil RDS(on)
- Gate adalah kapasitor kecil. Arus hanya mengalir saat berpindah

| | BJT 2N2222 | MOSFET IRLZ44N |
|---|---|---|
| Dikendalikan | arus | tegangan |
| Rugi pada 0,5 A | 0,3 V × 0,5 = 0,15 W | 0,5² × 0,03 = 0,008 W |
| Rugi pada 5 A | tidak sanggup | 0,75 W |
| Harga | sangat murah | sedikit lebih mahal |

**"Logic level"**

MOSFET biasa seperti IRF540N baru terbuka penuh pada 10 V. Dari pin 3,3 V ia setengah terbuka, panas, dan motornya lemah. Huruf **L** di IRLZ44N menandakan jenis yang terbuka pada tegangan rendah. Untuk 3,3 V, cari yang RDS(on)-nya dijamin pada 2,5 V, misalnya AO3400.

**Sisi bawah dan sisi atas**

- Sisi bawah: transistor di antara beban dan ground. Mudah, pakai kanal N
- Sisi atas: transistor di antara catu dan beban. Dibutuhkan kalau bebannya harus tetap ter-ground. Pakai kanal P

**H-bridge**

Empat sakelar. Diagonal yang menyala menentukan arah. Kalau dua sakelar di sisi yang sama menyala bersamaan, catunya terhubung singkat. Karena itu selalu ada **jeda mati** di antara pergantian.

**CMOS: kenapa prosesor hemat**

Setiap gerbang memakai pasangan kanal P dan N. Salah satunya selalu mati, jadi tidak ada arus saat diam. Dayanya hanya terpakai saat berpindah: \`P = C·V²·f\`. Itulah alasan menurunkan tegangan sedikit sangat menghemat.
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: String.raw`typedef enum { DIAM, MAJU, MUNDUR } Arah;

void motor(Arah arah, uint8_t laju) {
    static Arah lama = DIAM;
    if (arah != lama) {
        pwm(KIRI, 0);
        pwm(KANAN, 0);              /* matikan semuanya dulu */
        delay_us(10);               /* jeda mati: tunggu transistor benar-benar tertutup */
        lama = arah;
    }
    pwm(KIRI,  arah == MAJU   ? laju : 0);
    pwm(KANAN, arah == MUNDUR ? laju : 0);
}`,
      penjelasan: `
Bagian terpenting adalah tiga baris di dalam \`if\`. Transistor lebih cepat terbuka daripada tertutup. Kalau arah dibalik tanpa jeda, selama beberapa mikrodetik kedua sisi terbuka bersamaan dan catunya terhubung singkat.

Ini disebut **shoot-through**. Tidak langsung merusak, tetapi menambah panas di setiap pergantian, dan alatnya mati setelah beberapa minggu tanpa sebab yang jelas.

Modul seperti L298N dan DRV8833 sudah memasang jeda itu di dalam chip. Kalau kamu menyusun sendiri dari empat MOSFET, jeda itu menjadi tanggung jawabmu.
`
    }
  ],

  kode: {
    python: String.raw`# Resistor basis, MOSFET dari 3,3 V, panas, PWM, dan daya CMOS
print("1) Resistor basis 2N2222 (pin maksimal 20 mA)")
for beban, ma, pin in (("relai 5 V", 70, 5.0), ("relai 5 V", 70, 3.3), ("motor macet", 600, 5.0)):
    ib = ma / 10
    R = (pin - 0.7) / (ib / 1000)
    print(f"   {beban:<11} {ma:>3} mA dari pin {pin} V: basis {ib:4.1f} mA, resistor {R:4.0f} ohm {'' if ib <= 20 else '<- MELEBIHI kemampuan pin, pakai MOSFET'}")

print("\n2) MOSFET dengan beban 3 A, digerakkan dari pin (nilai RDS(on) khas)")
for nama, tabel in (("IRF540N", {3.3: None, 5: 0.30, 10: 0.044}), ("IRLZ44N", {3.3: 0.060, 5: 0.025, 10: 0.022}), ("AO3400", {3.3: 0.035, 5: 0.028, 10: 0.027})):
    isi = []
    for v, r in tabel.items():
        isi.append(f"{v} V: {'tidak terbuka' if r is None else f'{9 * r:.2f} W'}")
    print(f"   {nama:<8} " + ", ".join(isi))

print("\n3) Setengah terbuka itu panas: beban 12 V 6 ohm, transistor linear vs PWM")
for persen in (100, 75, 50, 25):
    d = persen / 100
    arus = d * 2
    linear = (12 - arus * 6) * arus                 # sisa tegangan x arus
    pwm = 2 ** 2 * 0.025 * d
    print(f"   arus rata-rata {persen:>3}%: linear {linear:4.1f} W, PWM {pwm:.2f} W")

print("\n4) Rugi saat berpindah: 12 V 5 A, naik-turun 100 ns dan 2 us")
for f in (1e3, 20e3, 100e3):
    cepat, lambat = (0.5 * 12 * 5 * 2 * t * f for t in (100e-9, 2e-6))
    print(f"   {f / 1000:>4.0f} kHz: gate kuat {cepat:5.2f} W, gate lemah {lambat:5.2f} W")

print("\n5) Daya CMOS = C x V x V x f")
dasar = 1.2 ** 2 * 4.0
for v, f in ((1.2, 4.0), (1.0, 3.2), (0.8, 2.0)):
    print(f"   {v} V {f} GHz: kerja {f / 4:.0%}, daya {v * v * f / dasar:.0%}")`
  },

  output: `1) Resistor basis 2N2222 (pin maksimal 20 mA)
   relai 5 V    70 mA dari pin 5.0 V: basis  7.0 mA, resistor  614 ohm 
   relai 5 V    70 mA dari pin 3.3 V: basis  7.0 mA, resistor  371 ohm 
   motor macet 600 mA dari pin 5.0 V: basis 60.0 mA, resistor   72 ohm <- MELEBIHI kemampuan pin, pakai MOSFET

2) MOSFET dengan beban 3 A, digerakkan dari pin (nilai RDS(on) khas)
   IRF540N  3.3 V: tidak terbuka, 5 V: 2.70 W, 10 V: 0.40 W
   IRLZ44N  3.3 V: 0.54 W, 5 V: 0.23 W, 10 V: 0.20 W
   AO3400   3.3 V: 0.32 W, 5 V: 0.25 W, 10 V: 0.24 W

3) Setengah terbuka itu panas: beban 12 V 6 ohm, transistor linear vs PWM
   arus rata-rata 100%: linear  0.0 W, PWM 0.10 W
   arus rata-rata  75%: linear  4.5 W, PWM 0.08 W
   arus rata-rata  50%: linear  6.0 W, PWM 0.05 W
   arus rata-rata  25%: linear  4.5 W, PWM 0.03 W

4) Rugi saat berpindah: 12 V 5 A, naik-turun 100 ns dan 2 us
      1 kHz: gate kuat  0.01 W, gate lemah  0.12 W
     20 kHz: gate kuat  0.12 W, gate lemah  2.40 W
    100 kHz: gate kuat  0.60 W, gate lemah 12.00 W

5) Daya CMOS = C x V x V x f
   1.2 V 4.0 GHz: kerja 100%, daya 100%
   1.0 V 3.2 GHz: kerja 80%, daya 56%
   0.8 V 2.0 GHz: kerja 50%, daya 22%`,

  proyek: [
    {
      nama: 'Uji beban prosesor di laptopku (pengukuran sendiri, Oktober 2026)',
      isi: `Laptopku memakai i5-10500H dengan 6 inti. Aku membebani beberapa inti sekaligus dan mencatat kecepatan serta dayanya:

| Inti yang dibebani | Kecepatan | Daya prosesor |
|---|---|---|
| 1 | 3,6 GHz | 27 W |
| 3 | 3,3 GHz | 33 W |
| 6 | 2,9 GHz | 34–35 W |

Dari 3 ke 6 inti pekerjaannya bertambah 76%, tetapi dayanya hampir tidak naik. Bagaimana bisa? Rumus di bagian 5 menjawabnya. Prosesornya menurunkan kecepatan 12%, tegangannya boleh ikut turun, dan tegangan dihitung **kuadrat**.

Banyak inti yang agak lambat ternyata jauh lebih hemat daripada satu inti yang dipaksa cepat. Itu alasan prosesor sekarang menambah inti, bukan menambah gigahertz.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memilih MOSFET dari VGS(th).', kenapa: 'Angka itu hanya batas saat arusnya baru 250 mikroampere.', benar: 'Lihat tegangan gate yang dipakai untuk menjamin RDS(on).' },
    { salah: 'Memakai hFE 100 atau 200 untuk menghitung sakelar.', kenapa: 'Penguatan turun tajam saat jenuh, sehingga transistornya setengah terbuka.', benar: 'Pakai 10 supaya pasti jenuh.' },
    { salah: 'Membiarkan gate mengambang.', kenapa: 'Muatan statis bisa membukanya sendiri, dan motor berputar saat mikrokontroler sedang reset.', benar: 'Pasang 10k dari gate ke ground.' },
    { salah: 'Menghubungkan motor ke catu yang berbeda tanpa menyatukan ground.', kenapa: 'Tegangan gate tidak punya acuan, jadi transistornya tidak terbuka dengan benar.', benar: 'Satukan ground kedua catu.' }
  ],

  analogi: `Bayangkan **bendungan dengan pintu air**.

**BJT** dibuka dengan mengalirkan air kecil ke kincir pembuka. Selama kincirnya dialiri, pintu terbuka. Berhenti, pintunya menutup.

**MOSFET** dibuka dengan menekan tuas. Setelah ditekan, tuasnya diam di tempat tanpa tenaga lagi. Tetapi tuasnya berat, dan menekannya cepat-cepat berkali-kali tetap melelahkan. Itulah arus gate saat PWM.

Pintu yang **setengah terbuka** paling cepat rusak, karena air menghantamnya dengan kecepatan penuh.`,

  latihan: [
    'Pompa 12 V 1,2 A digerakkan dari ESP32 (3,3 V). BJT atau MOSFET? Hitung panasnya kalau RDS(on) 0,05 ohm.',
    'Hitung resistor basis untuk menyalakan buzzer 40 mA dari pin 5 V.',
    'Kenapa gate MOSFET yang besar perlu penggerak khusus untuk PWM 100 kHz? Hitung arusnya kalau muatan gate 60 nC harus dipindahkan dalam 100 ns.',
    'Buat program yang memilih MOSFET termurah dari daftar untuk beban dan tegangan gate tertentu, dengan batas panas 0,5 W.',
    'Rancang rangkaian supaya sensor 5 V hanya diberi daya saat dibaca, sekali tiap 10 menit. Kenapa pakai kanal P?'
  ],
  kunci: [
    {
      petunjuk: 'Berapa arus basis yang dibutuhkan, dan sanggupkah pinnya?',
      jawab: `BJT butuh arus basis 120 mA. ESP32 paling banyak sekitar 20 mA. Jadi **MOSFET**.

Panas: 1,2² × 0,05 = **0,072 W**. Tidak perlu heatsink.

Pilih yang RDS(on)-nya dijamin pada 2,5 V, karena 3,3 V dikurangi kesalahan sedikit saja sudah di bawah syarat 4,5 V. Pompa berisi motor, jadi pasang dioda.`
    },
    {
      petunjuk: 'Arus basis sepersepuluh arus beban.',
      jawab: `Ib = 4 mA → Rb = (5 − 0,7) / 0,004 = 1.075 ohm → pasang **1 kΩ**.

Nilai ini begitu umum sampai "1k ke basis" menjadi kebiasaan. Sekarang kamu tahu asalnya dan tahu kapan tidak cukup: untuk beban 200 mA, 1k hanya memberi separuh arus basis yang dibutuhkan.`
    },
    {
      petunjuk: 'Arus = muatan / waktu.',
      jawab: `60 nC / 100 ns = **0,6 A**

Pin mikrokontroler hanya sanggup 20 sampai 40 mA, jadi perpindahannya memakan sekitar 2 mikrodetik. Selama itu MOSFET setengah terbuka. Bagian 4 menunjukkan akibatnya: pada 100 kHz, ruginya 12 W dibanding 0,6 W.

Penggerak gate seperti TC4427 sanggup 1,5 A. Untuk PWM di bawah 1 kHz, pin langsung sudah cukup.`
    },
    {
      petunjuk: 'Saring yang RDS(on)-nya tersedia pada tegangan gate itu, hitung panas, lalu pilih termurah.',
      bahasa: 'python',
      kode: `MOSFET = [
    ("IRF540N", 6000, {10: 0.044}),
    ("IRLZ44N", 8000, {4.5: 0.035, 10: 0.022}),
    ("AO3400", 1000, {2.5: 0.048, 4.5: 0.033, 10: 0.027}),
    ("IRL7843", 12000, {4.5: 0.004, 10: 0.0033}),
]
def pilih(arus, gate, batas=0.5):
    hasil = []
    for nama, harga, tabel in MOSFET:
        cocok = [v for v in tabel if v <= gate]        # hanya angka yang DIJAMIN pada tegangan ini
        if cocok:
            p = arus ** 2 * tabel[max(cocok)] * 1.5    # x 1,5: RDS(on) naik saat panas
            if p <= batas:
                hasil.append((harga, nama, p))
    return min(hasil) if hasil else None

for arus, gate in ((1.2, 3.3), (2.8, 5), (5, 5), (8, 5), (3, 3.3)):
    h = pilih(arus, gate)
    print(f"{arus:>3} A, gate {gate} V -> " + (f"{h[1]} ({h[2]:.2f} W)" if h else "tidak ada yang cocok"))`,
      keluaran: `1.2 A, gate 3.3 V -> AO3400 (0.10 W)
2.8 A, gate 5 V -> AO3400 (0.39 W)
  5 A, gate 5 V -> IRL7843 (0.15 W)
  8 A, gate 5 V -> IRL7843 (0.38 W)
  3 A, gate 3.3 V -> tidak ada yang cocok`,
      catatan: 'Harganya rekaan. Dua hal yang membuat program ini aman: ia tidak pernah menebak di antara dua kolom lembar data, dan ia mengalikan 1,5 karena RDS(on) naik saat transistornya panas.'
    },
    {
      petunjuk: 'Sensor ingin ground-nya tetap tersambung supaya sinyalnya punya acuan.',
      jawab: `Kalau ground-nya yang diputus (kanal N di sisi bawah), sensor masih mendapat 5 V dan mencari jalan pulang lewat kabel datanya. Arus kecil itu masuk ke pin mikrokontroler dan sensornya setengah hidup.

Dengan **kanal P di sisi atas**, yang diputus adalah jalur 5 V. Semua kaki sensor berada di 0 V.

- Source ke 5 V, drain ke sensor
- Gate ditarik ke 5 V lewat 100k (mati secara bawaan)
- Gate ditarik ke ground lewat transistor NPN kecil yang digerakkan mikrokontroler

Kalau sensornya memakai 15 mA dan dibaca 1 detik tiap 10 menit, arus rata-ratanya turun menjadi 25 mikroampere, **600 kali** lebih hemat.`
    }
  ]
});

TOPICS.push({
  id: 'elka-penguat',
  judul: 'Penguat Transistor & Sinyal Kecil',
  kategori: 'elektronika',
  tag: ['titik kerja', 'bias', 'penguat common emitter', 'model sinyal kecil', 'transkonduktansi', 'impedansi', 'pengikut emitor', 'distorsi'],
  ringkas: 'Transistor juga bisa setengah terbuka dengan sengaja. Di sana, getaran beberapa milivolt keluar menjadi beberapa volt.',

  fungsi: `**Memperbesar sinyal yang terlalu lemah untuk dibaca.**

Terpakai di:

- **Mikrofon**: beberapa milivolt menjadi beberapa volt
- **Penerima radio**: sinyal antena berukuran mikrovolt
- **Di dalam setiap op-amp dan ADC**: isinya transistor yang sama
- **Memahami datasheet** penguat: gain, impedansi, dan distorsi`,

  feynman: {
    inti: `Di topik sebelumnya transistor hanya boleh terbuka penuh atau tertutup. Untuk memperkuat suara, aturannya **dibalik**: ia sengaja ditahan **setengah terbuka**.

Bayangkan keran yang terbuka setengah. Kalau tanganmu bergetar sedikit, aliran airnya ikut naik-turun dengan bentuk getaran yang sama, tetapi jauh lebih besar. Itulah penguat.

Posisi "setengah" itu disebut **titik kerja**. Terlalu tertutup, bagian bawah getarannya terpotong. Terlalu terbuka, bagian atasnya terpotong. Suaranya menjadi pecah.

Masalahnya, titik itu mudah bergeser saat transistornya panas. Trik untuk menahannya adalah **umpan balik**: resistor kecil di kaki emitor. Kalau arusnya naik, resistor itu otomatis menutup kerannya sedikit.`,
    istilah: [
      { awam: 'posisi setengah terbuka', teknis: 'titik kerja (titik Q)' },
      { awam: 'menahan posisi itu', teknis: 'bias' },
      { awam: 'getaran kecil di sekitar titik kerja', teknis: 'model sinyal kecil' },
      { awam: 'seberapa arus berubah per tegangan', teknis: 'transkonduktansi (gm)' },
      { awam: 'puncak gelombang yang terpotong', teknis: 'kliping / distorsi' }
    ],
    uji: [
      'Kenapa penguat membuang daya walaupun tidak ada suara?',
      'Apa yang terdengar kalau titik kerjanya terlalu dekat ke jenuh?',
      'Kenapa pengikut emitor berguna padahal tegangannya tidak diperbesar?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang penguat satu transistor, menghitung gain dan impedansinya, dan mengenali distorsi.',
    alat: ['2N2222 atau BC547', 'Resistor', 'Kapasitor 10 µF', 'Penyimulasi rangkaian (LTspice atau Falstad)', 'Python'],
    langkah: [
      { judul: 'Tentukan arus tenangnya', isi: 'Untuk sinyal kecil, 1 mA cukup. Semakin besar semakin kuat, dan semakin boros.' },
      { judul: 'Taruh kolektor di tengah', isi: 'Pilih Rc supaya tegangan kolektor kira-kira setengah catu. Sinyalnya punya ruang ke atas dan ke bawah.' },
      { judul: 'Tahan dengan resistor emitor', isi: 'Beri sekitar 1 V di Re. Pasang pembagi tegangan di basis yang arusnya 10 kali arus basis.' },
      { judul: 'Hitung gain-nya', isi: `\`gain = −Rc / (re + Re)\` dengan \`re = 26 mV / Ic\`. Kalau Re dipintas kapasitor, tinggal \`−Rc / re\`.` },
      { judul: 'Uji di penyimulasi', isi: 'Masukkan 1 mV, lalu 10 mV, lalu 50 mV. Perhatikan saat bentuknya mulai tidak simetris.' }
    ],
    cek: [
      'Tegangan kolektor tanpa sinyal kira-kira setengah catu',
      'Gain hasil simulasi dalam 20% dari hitungan',
      'Sinyal terbesar yang dipakai belum terpotong di kedua sisi'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: gain dari dua resistor',

  konsep: `
**Dua analisis terpisah**

1. **DC**: tanpa sinyal, kapasitor dianggap putus. Hasilnya titik kerja
2. **AC**: hanya perubahannya, kapasitor dianggap kabel dan catu dianggap ground. Hasilnya gain

Memisahkannya boleh selama sinyalnya kecil, karena kurva dioda di sekitar satu titik hampir lurus.

**Parameter sinyal kecil**

- Transkonduktansi: \`gm = Ic / 26 mV\`. Pada 1 mA: 38 mS
- Resistansi emitor: \`re = 1 / gm = 26 ohm\` pada 1 mA
- Resistansi masukan basis: \`rπ = β / gm\`

**Tiga susunan dasar**

| Susunan | Gain tegangan | Impedansi masuk | Impedansi keluar | Dipakai untuk |
|---|---|---|---|---|
| Common emitter | besar, terbalik | sedang | besar (Rc) | memperkuat tegangan |
| Common collector (pengikut) | hampir 1 | besar | sangat kecil | menggerakkan beban |
| Common base | besar | sangat kecil | besar | frekuensi tinggi |

Pengikut emitor tidak memperbesar tegangan, tetapi membuat sinyal lemah sanggup menggerakkan beban berat. Itu penerapan Thevenin: mengganti Rth besar dengan Rth kecil.

**Umpan balik emitor**

Tanpa dipintas: \`gain ≈ −Rc / Re\`. Gain-nya turun, tetapi hanya ditentukan **dua resistor**, tidak lagi oleh transistor dan suhunya. Menukar gain dengan kepastian adalah ide terpenting di elektronika analog, dan op-amp membawanya sampai ujung.

**Kelas penguat**

| Kelas | Terbuka | Efisiensi terbaik | Catatan |
|---|---|---|---|
| A | selalu | 25–50% | bersih, boros |
| B | setengah gelombang | 78% | ada patahan di titik nol |
| AB | sedikit lebih dari setengah | 50–70% | umum di audio |
| D | sakelar PWM | di atas 90% | ponsel dan pengeras suara mini |

**MOSFET** memakai cara yang sama dengan \`gm = 2·Id / (VGS − Vth)\`, dan masukannya tidak menarik arus.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def rancang(catu, ic, gain):
    ve = 1.0                              # 1 V di emitor: penahan suhu
    re_total = ve / ic
    rc = (catu - ve) / 2 / ic             # kolektor di tengah ruang yang tersisa
    re_dalam = 0.026 / ic                 # bawaan transistor
    re_tampak = rc / gain - re_dalam      # bagian Re yang TIDAK dipintas kapasitor
    return rc, re_total, re_tampak`,
      penjelasan: `
Fungsi ini memecah resistor emitor menjadi dua bagian. Untuk DC, keduanya dihitung, sehingga titik kerjanya stabil. Untuk sinyal, sebagian dipintas kapasitor, sehingga gain-nya naik.

Kalau \`re_tampak\` keluar negatif, artinya gain yang diminta **tidak mungkin** dengan satu transistor pada catu itu. Gain terbesarnya \`Rc / re_dalam\`, sekitar 20 kali tegangan catu dalam volt.

Jalan keluarnya dua tahap penguat, masing-masing bergain sedang. Itu juga membuat lebar pitanya lebih baik.
`
    }
  ],

  kode: {
    python: String.raw`# Titik kerja, gain, distorsi, dan pengaruh suhu pada penguat satu transistor
import math

def ic_dari(vb, Re, Is, Vt=0.026):
    a, b = 0.0, vb                              # cari Ve sehingga Ve/Re = arus transistor
    for _ in range(80):
        m = (a + b) / 2
        a, b = (m, b) if Is * math.exp((vb - m) / Vt) > m / Re else (a, m)
    return a / Re

print("1) Rancangan: catu 9 V, arus 1 mA")
Rc, Re = 4000, 1000
print(f"   Rc {Rc} ohm, Re {Re} ohm, kolektor {9 - Rc * 0.001:.1f} V")
print(f"   gain tanpa kapasitor {-Rc / (Re + 26):.1f}, dengan Re dipintas {-Rc / 26:.0f}")

print("\n2) Titik kerja saat transistor memanas (Is naik 2x tiap 10 derajat, Vb tetap)")
print("   suhu   tanpa Re (bias 0,66 V)   dengan Re 1k (bias 1,66 V)")
for suhu in (25, 35, 45, 55):
    Is = 1e-14 * 2 ** ((suhu - 25) / 10)
    tanpa = min(Is * math.exp(0.66 / 0.026), 9 / Rc)
    dengan = ic_dari(1.66, Re, Is)
    print(f"   {suhu}     {tanpa * 1000:5.2f} mA {'(jenuh)' if tanpa >= 9 / Rc else '       '}          {dengan * 1000:.3f} mA")

print("\n3) Sinyal masuk dan bentuk keluarannya, Re dipintas")
for mv in (1, 5, 20, 50):
    keluar = []
    for n in range(200):
        i = 0.001 * math.exp(mv / 1000 * math.sin(2 * math.pi * n / 200) / 0.026)
        keluar.append(min(max(9 - i * Rc, 1.2), 9))
    naik, turun = max(keluar) - 5, 5 - min(keluar)
    h = [abs(sum(k * complex(math.cos(2 * math.pi * m * n / 200), -math.sin(2 * math.pi * m * n / 200)) for n, k in enumerate(keluar))) for m in range(1, 8)]
    print(f"   {mv:>2} mV: ke atas {naik:.2f} V, ke bawah {turun:.2f} V, distorsi {math.sqrt(sum(x * x for x in h[1:])) / h[0]:.1%}")

print("\n4) Mikrofon 10 mV, resistansi 2k, menggerakkan earphone 32 ohm")
print(f"   langsung: {10 * 32 / 2032:.2f} mV sampai di earphone")
r_keluar = 26 / 10 + 2000 / 100                  # pengikut emitor, arus 10 mA, beta 100
print(f"   lewat pengikut emitor (keluaran {r_keluar:.0f} ohm): {10 * 32 / (32 + r_keluar):.1f} mV")`
  },

  output: `1) Rancangan: catu 9 V, arus 1 mA
   Rc 4000 ohm, Re 1000 ohm, kolektor 5.0 V
   gain tanpa kapasitor -3.9, dengan Re dipintas -154

2) Titik kerja saat transistor memanas (Is naik 2x tiap 10 derajat, Vb tetap)
   suhu   tanpa Re (bias 0,66 V)   dengan Re 1k (bias 1,66 V)
   25      1.06 mA                  1.001 mA
   35      2.12 mA                  1.019 mA
   45      2.25 mA (jenuh)          1.037 mA
   55      2.25 mA (jenuh)          1.054 mA

3) Sinyal masuk dan bentuk keluarannya, Re dipintas
    1 mV: ke atas 0.15 V, ke bawah 0.16 V, distorsi 1.0%
    5 mV: ke atas 0.70 V, ke bawah 0.85 V, distorsi 4.8%
   20 mV: ke atas 2.15 V, ke bawah 3.80 V, distorsi 15.6%
   50 mV: ke atas 3.42 V, ke bawah 3.80 V, distorsi 23.3%

4) Mikrofon 10 mV, resistansi 2k, menggerakkan earphone 32 ohm
   langsung: 0.16 mV sampai di earphone
   lewat pengikut emitor (keluaran 23 ohm): 5.9 mV`,

  proyek: [
    {
      nama: 'Situs catatan kuliah ini',
      isi: `Bagian "Umpan balik emitor" mengingatkanku pada sebuah keputusan di situs ini. Ada pemeriksa otomatis (\`node tools/validasi.js\`) yang dijalankan sebelum materi baru diterbitkan.

Menulis materi menjadi **lebih lambat** karena pemeriksa itu. Setiap topik harus punya semua bagian, jumlah kunci harus sama dengan jumlah latihan, dan bahasanya harus dikenal. Itu persis menukar gain dengan kepastian: kecepatannya turun, tetapi hasilnya tidak lagi bergantung pada seberapa teliti aku hari itu.

Transistor tanpa resistor emitor juga "lebih kuat". Hanya saja kekuatannya berubah setiap kali suhunya berubah.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memberi bias langsung dengan tegangan basis tetap tanpa resistor emitor.', kenapa: 'Arusnya berlipat setiap naik beberapa derajat, dan titik kerjanya lari.', benar: 'Beri sekitar 1 V di resistor emitor.' },
    { salah: 'Menghitung gain dari β.', kenapa: 'β berbeda dua sampai tiga kali antar-transistor bertipe sama.', benar: 'Rancang supaya gain ditentukan perbandingan resistor.' },
    { salah: 'Lupa bahwa beban ikut dihitung.', kenapa: 'Beban sejajar dengan Rc, jadi gain-nya turun.', benar: 'Pakai Rc sejajar beban, atau tambahkan pengikut emitor.' },
    { salah: 'Memakai sinyal 50 mV untuk penguat tanpa umpan balik.', kenapa: 'Kurva eksponensialnya sudah tidak lurus, dan suaranya pecah.', benar: 'Batasi di bawah 5 mV, atau sisakan sebagian Re tanpa dipintas.' }
  ],

  analogi: `Bayangkan **penjaga pintu yang berdiri di tengah ambang**.

Kalau ia bergeser sedikit ke kiri atau ke kanan, jumlah orang yang lolos berubah banyak. Itulah penguatan: gerakan kecil, akibat besar.

Kalau sejak awal ia berdiri terlalu dekat ke satu sisi, ia cepat mentok. Orang-orangnya tetap lewat, tetapi gerakannya tidak lagi tercermin. Itulah **distorsi**.

**Resistor emitor** seperti tali yang mengikatnya ke tengah. Gerakannya menjadi lebih pendek, tetapi ia selalu kembali ke tempat yang sama.`,

  latihan: [
    'Catu 12 V, arus tenang 2 mA. Rancang Rc dan Re, lalu hitung gain dengan dan tanpa kapasitor pemintas.',
    'Penguat dengan Rc 4k dihubungkan ke beban 4k. Berapa gain-nya sekarang dibanding tanpa beban?',
    'Penguat kelas A 5 W harus menyerap berapa daya dari catu? Kenapa ponsel memakai kelas D?',
    'Buat program yang mencari arus kolektor untuk seratus transistor dengan β acak 100 sampai 300, dengan pembagi tegangan yang kuat dan yang lemah.',
    'Dua tahap penguat bergain 20 dirangkai. Berapa gain totalnya dalam angka dan dalam desibel? Kenapa tidak satu tahap bergain 400?'
  ],
  kunci: [
    {
      petunjuk: 'Mulai dari 1 V di emitor, lalu bagi sisa tegangannya.',
      jawab: `- Re = 1 / 0,002 = **500 ohm**
- Rc = (12 − 1) / 2 / 0,002 = **2.750 ohm** → 2k7. Kolektor di 6,6 V
- re = 26 / 2 = 13 ohm

Gain tanpa kapasitor: −2.700 / 513 = **−5,3**

Gain dengan pemintas: −2.700 / 13 = **−208**

Selisihnya 40 kali. Pilihan di antaranya didapat dengan memecah Re: misalnya 100 ohm tidak dipintas dan 400 ohm dipintas, gain −2.700 / 113 = −24.`
    },
    {
      petunjuk: 'Beban sejajar dengan Rc.',
      jawab: `4k sejajar 4k = 2k, jadi gain-nya **setengah**.

Ini penerapan langsung dari Thevenin: penguatnya adalah sumber dengan resistansi dalam Rc. Beban yang sama besar membagi dua tegangannya.`
    },
    {
      petunjuk: 'Efisiensi terbaik kelas A dengan kopling kapasitor hanya 25%.',
      jawab: `5 / 0,25 = **20 W**, terus-menerus, bahkan saat sunyi. Lima belas watt menjadi panas.

Kelas D di atas 90% membutuhkan sekitar 5,5 W saat keras, dan hampir nol saat sunyi. Untuk ponsel dengan baterai 15 Wh, kelas A tidak mungkin dipakai.

Caranya sama dengan transistor sebagai sakelar: PWM ratusan kilohertz yang lebarnya mengikuti suara, lalu diratakan oleh kumparan pengeras suaranya sendiri.`
    },
    {
      petunjuk: 'Resistansi Thevenin pembaginya dikalikan arus basis menggeser tegangan basis.',
      bahasa: 'python',
      kode: `import random
random.seed(7)
def ic(beta, r1, r2, catu=9, Re=1000):
    vth, rth = catu * r2 / (r1 + r2), r1 * r2 / (r1 + r2)
    return (vth - 0.65) / (Re * (1 + 1 / beta) + rth / beta)

b = [random.uniform(100, 300) for _ in range(100)]
for nama, r1, r2 in (("kuat 39k/8k2", 39e3, 8.2e3), ("lemah 1M2/330k", 1.2e6, 330e3)):
    x = [ic(v, r1, r2) * 1000 for v in b]
    kolektor = [9 - v * 4 for v in x]
    print(f"{nama:<15} arus {min(x):.3f}-{max(x):.3f} mA, kolektor {min(kolektor):.2f}-{max(kolektor):.2f} V")`,
      keluaran: `kuat 39k/8k2    arus 0.850-0.890 mA, kolektor 5.44-5.60 V
lemah 1M2/330k  arus 0.370-0.690 mA, kolektor 6.24-7.52 V`,
      catatan: `Pembagi yang kuat membuat seratus transistor berbeda bekerja hampir sama. Pembagi yang lemah membuat sebagian penguatnya bergeser jauh dari tengah.

Harganya arus sekitar 0,19 mA yang mengalir percuma di pembaginya. Untuk alat bertenaga baterai, komprominya diambil di tengah-tengah.`
    },
    {
      petunjuk: 'Gain dikalikan, desibel dijumlahkan.',
      jawab: `20 × 20 = **400**, atau 26 + 26 = **52 dB**.

Alasan memakai dua tahap:

- Gain setiap tahap ditentukan perbandingan resistor, jadi stabil
- Lebar pita berbanding terbalik dengan gain. Satu tahap 400 hanya selebar 1/400, sedangkan dua tahap 20 tetap sekitar 1/31
- Satu tahap 400 tidak punya sisa untuk umpan balik, jadi distorsinya besar

Sebagian besar op-amp di dalamnya memang tersusun dari dua atau tiga tahap seperti ini.`
    }
  ]
});

TOPICS.push({
  id: 'elka-opamp',
  judul: 'Op-Amp & Pengondisi Sinyal',
  kategori: 'elektronika',
  tag: ['op-amp', 'umpan balik negatif', 'penguat membalik', 'pengikut tegangan', 'komparator', 'histeresis', 'penguat instrumentasi', 'sensor'],
  ringkas: 'Op-amp adalah penguat yang nyaris sempurna. Dengan dua resistor, ia mengubah sinyal sensor menjadi rentang yang pas untuk ADC.',

  fungsi: `**Memperkuat, menggeser, membandingkan, dan menyaring sinyal analog dengan hasil yang bisa diprediksi.**

Terpakai di:

- **Sel beban timbangan**: perubahan 10 mV menjadi 3 V
- **Penyangga** antara sensor lemah dan ADC
- **Komparator**: lampu otomatis dan pelindung baterai
- **EKG dan alat medis**: sinyal 1 mV di tengah gangguan ratusan milivolt`,

  feynman: {
    inti: `Taruh gagang sapu di telapak tangan dan jaga supaya tetap tegak. Kamu tidak menghitung apa pun. Kamu hanya melihat miringnya ke mana, lalu tanganmu bergerak **melawan**. Terus-menerus.

**Op-amp** bekerja seperti itu. Ia kotak dengan dua masukan dan satu keluaran. Yang ia lihat hanya **selisih** kedua masukannya, lalu selisih itu diperbesar ratusan ribu kali. Dibiarkan sendiri, ia terlalu galak: beda 0,1 milivolt saja sudah membuatnya mentok.

Kuncinya, sebagian keluarannya **dikembalikan** ke masukan minus. Itulah tangan yang melawan. Op-amp kini terus menyesuaikan keluarannya sampai kedua masukannya sama.

Dari situ lahir dua aturan emas yang cukup untuk hampir semua rangkaian:

1. Tidak ada arus yang masuk ke kedua kaki masukannya.
2. Dengan umpan balik, op-amp membuat kedua masukannya **bertegangan sama**.`,
    istilah: [
      { awam: 'mengembalikan keluaran ke masukan minus', teknis: 'umpan balik negatif' },
      { awam: 'dua masukan dibuat sama', teknis: 'hubung singkat maya (virtual short)' },
      { awam: 'penguat bergain 1 untuk memisahkan', teknis: 'pengikut tegangan (buffer)' },
      { awam: 'hanya menjawab lebih besar atau lebih kecil', teknis: 'komparator' },
      { awam: 'dua ambang supaya tidak bimbang', teknis: 'histeresis' }
    ],
    uji: [
      'Apa yang terjadi kalau umpan baliknya dipasang ke masukan plus?',
      'Kenapa pengikut tegangan bergain 1 tetap berguna?',
      'Kenapa keluaran LM358 tidak bisa mencapai 5 V walaupun catunya 5 V?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang penguat untuk sensor sehingga seluruh rentang ADC terpakai, dan membuat komparator yang tidak berkedip.',
    alat: ['LM358 atau MCP6002', 'Resistor 1%', 'Potensiometer', 'Sensor (LDR, LM35, atau sel beban)', 'Python'],
    langkah: [
      { judul: 'Tulis rentangnya', isi: 'Rentang sensor (misalnya 0,1–0,5 V) dan rentang yang diinginkan ADC (0,1–3,2 V). Gain = selisih keluar / selisih masuk.' },
      { judul: 'Pilih susunannya', isi: `Tidak membalik: \`gain = 1 + Rf / Rg\`. Paling mudah untuk catu tunggal.` },
      { judul: 'Periksa batas op-amp', isi: 'Keluaran LM358 paling tinggi sekitar catu − 1,5 V. Kalau butuh penuh, pakai jenis rail-to-rail seperti MCP6002.' },
      { judul: 'Tambahkan histeresis', isi: 'Untuk komparator, resistor besar dari keluaran ke masukan plus. Tanpa itu, lampunya berkedip saat senja.' },
      { judul: 'Kalibrasi', isi: 'Ukur dua titik yang diketahui, lalu hitung kemiringan dan titik nolnya di program. Toleransi resistor ikut terhapus.' }
    ],
    cek: [
      'Umpan baliknya ke masukan minus (kecuali untuk histeresis)',
      'Keluaran terbesar yang diharapkan masih di bawah batas op-amp',
      'Op-amp yang tidak dipakai di dalam kemasan tidak dibiarkan mengambang'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: histeresis versi program',

  konsep: `
**Rangkaian dasar**

| Rangkaian | Rumus | Kegunaan |
|---|---|---|
| Pengikut | Vo = Vi | memisahkan sumber lemah dari beban |
| Tidak membalik | Vo = Vi·(1 + Rf/Rg) | sensor ke ADC |
| Membalik | Vo = −Vi·Rf/Rin | audio, menjumlahkan |
| Penjumlah | Vo = −Rf·(V1/R1 + V2/R2) | mixer, DAC |
| Selisih | Vo = (V2 − V1)·Rf/Rin | mengukur beda dua titik |
| Integrator | Vo = −∫Vi dt / RC | segitiga, kendali |
| Komparator | Vo = tinggi atau rendah | ambang batas |

**Menurunkan rumus dengan aturan emas**

Penguat tidak membalik: masukan minus sama dengan Vi. Tegangan itu datang dari pembagi Rf–Rg pada keluaran. Jadi \`Vi = Vo·Rg / (Rf + Rg)\`, dan \`Vo = Vi·(1 + Rf/Rg)\`.

**Batas op-amp sungguhan**

| Batas | LM358 | MCP6002 | Akibatnya |
|---|---|---|---|
| Ayunan keluaran (catu 5 V) | 0–3,5 V | hampir 0–5 V | terpotong |
| Tegangan offset | sampai beberapa mV | sampai beberapa mV | ikut diperkuat |
| Gain × lebar pita | sekitar 1 MHz | 1 MHz | gain 100 berarti hanya 10 kHz |
| Laju ubah (slew rate) | sekitar 0,3–0,6 V/µs | 0,6 V/µs | gelombang besar menjadi segitiga |

**Penguat instrumentasi**

Tiga op-amp dalam satu chip (INA333, AD620). Ia hanya memperkuat **selisih**, dan mengabaikan yang sama di kedua kabel. Itulah cara mengambil sinyal jantung 1 mV dari tubuh yang bertindak sebagai antena listrik 50 Hz.

**Histeresis**

Ambang naik dan ambang turun dibuat berbeda. Tanpa histeresis, derau sekecil apa pun di sekitar ambang membuat keluarannya bolak-balik ratusan kali.
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: String.raw`bool lampu(float lux) {
    static bool nyala = false;
    if (nyala) {
        if (lux > 60) nyala = false;    /* harus benar-benar terang untuk mati */
    } else {
        if (lux < 40) nyala = true;     /* harus benar-benar gelap untuk nyala */
    }
    return nyala;
}`,
      penjelasan: `
Di antara 40 dan 60 lux jawabannya adalah "tetap seperti tadi". Fungsinya punya **ingatan** satu bit.

Rangkaian op-amp melakukan hal yang sama tanpa program. Sebagian keluaran dikembalikan ke masukan **plus**, sehingga ambangnya bergeser mengikuti keadaan terakhir.

Kalau lampunya sendiri ikut menerangi sensornya, jarak kedua ambang harus **lebih lebar** dari cahaya lampu itu. Kalau tidak, lampunya menyala, sensornya merasa terang, lampunya mati, dan seterusnya selamanya.
`
    }
  ],

  kode: {
    python: String.raw`# Merancang penguat sensor, gain x bandwidth, offset, dan histeresis
import random
random.seed(4)
E24 = [10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91]

def cari(gain):
    pilihan = [(abs(1 + a * 10 ** k / b - gain), a * 10 ** k, b) for a in E24 for b in E24 for k in (0, 1, 2)]
    return min(pilihan)

print("1) Sensor suhu LM35 (10 mV per derajat), rentang 0-50 derajat, ADC 3,3 V 12 bit")
gain = 3.2 / 0.5
_, rf, rg = cari(gain)
nyata = 1 + rf / rg
print(f"   gain yang diinginkan {gain:.2f}, pakai Rf {rf}k dan Rg {rg}k -> {nyata:.3f}")
for nama, g in (("tanpa penguat", 1), ("dengan penguat", nyata)):
    print(f"   {nama:<15} satu langkah ADC = {3.3 / 4096 / g / 0.010:.3f} derajat")

print("\n2) Sel beban: 2 mV per volt, catu 5 V, beban penuh 10 kg, op-amp ber-offset 2 mV")
penuh = 0.002 * 5
for nama, off in (("LM358", 2e-3), ("INA333", 25e-6)):
    print(f"   {nama:<7} sinyal penuh {penuh * 1000:.0f} mV, offset setara {off / penuh * 10000:.0f} gram")

print("\n3) Gain x lebar pita 1 MHz")
for g in (1, 10, 100, 1000):
    dua = 1e6 / g ** 0.5 * 0.644
    print(f"   gain {g:>4}: satu tahap {1e6 / g / 1000:7.1f} kHz, dua tahap {dua / 1000:6.1f} kHz")

print("\n4) Lampu senja: cahaya turun perlahan, derau +-3 lux")
def berapa_kali(bawah, atas):
    nyala, ganti = False, 0
    for n in range(4000):
        lux = 100 - n * 0.025 + random.gauss(0, 3)
        baru = (lux < bawah) if not nyala else (lux < atas)
        ganti += baru != nyala
        nyala = baru
    return ganti
for a, b in ((50, 50), (48, 52), (40, 60)):
    print(f"   ambang {a}/{b}: lampu berganti {berapa_kali(a, b)} kali")

print("\n5) Keluaran yang diminta 4,5 V dengan catu 5 V")
for nama, batas in (("LM358", 3.5), ("MCP6002", 4.98)):
    print(f"   {nama:<8} keluar {min(4.5, batas)} V {'(terpotong)' if batas < 4.5 else ''}")`
  },

  output: `1) Sensor suhu LM35 (10 mV per derajat), rentang 0-50 derajat, ADC 3,3 V 12 bit
   gain yang diinginkan 6.40, pakai Rf 130k dan Rg 24k -> 6.417
   tanpa penguat   satu langkah ADC = 0.081 derajat
   dengan penguat  satu langkah ADC = 0.013 derajat

2) Sel beban: 2 mV per volt, catu 5 V, beban penuh 10 kg, op-amp ber-offset 2 mV
   LM358   sinyal penuh 10 mV, offset setara 2000 gram
   INA333  sinyal penuh 10 mV, offset setara 25 gram

3) Gain x lebar pita 1 MHz
   gain    1: satu tahap  1000.0 kHz, dua tahap  644.0 kHz
   gain   10: satu tahap   100.0 kHz, dua tahap  203.7 kHz
   gain  100: satu tahap    10.0 kHz, dua tahap   64.4 kHz
   gain 1000: satu tahap     1.0 kHz, dua tahap   20.4 kHz

4) Lampu senja: cahaya turun perlahan, derau +-3 lux
   ambang 50/50: lampu berganti 129 kali
   ambang 48/52: lampu berganti 49 kali
   ambang 40/60: lampu berganti 1 kali

5) Keluaran yang diminta 4,5 V dengan catu 5 V
   LM358    keluar 3.5 V (terpotong)
   MCP6002  keluar 4.5 V`,

  proyek: [
    {
      nama: 'Lampu lalu lintas dengan logika fuzzy (proyek mata kuliah Logika Fuzzy)',
      isi: `Di proyek lampu lalu lintas fuzzy, jumlah kendaraan 0 sampai 70 diubah menjadi durasi 10 sampai 70 detik **secara halus**. Tidak ada ambang yang membuat hasilnya melompat.

Komparator adalah kebalikannya: satu angka memutuskan segalanya. Bagian 4 di atas memperlihatkan harganya. Dengan satu ambang, derau kecil membuat lampunya berkedip berkali-kali.

Histeresis dan fuzzy menyelesaikan masalah yang sama dengan jalan berbeda. Histeresis menambahkan **ingatan** supaya keputusannya tidak plin-plan. Fuzzy menghilangkan keputusan tajamnya sama sekali. Untuk lampu yang hanya bisa nyala atau mati, histeresis lebih cocok. Untuk durasi yang bisa berapa saja, fuzzy lebih cocok.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memasang umpan balik ke masukan plus.', kenapa: 'Setiap kesalahan diperbesar, dan keluarannya mentok ke salah satu ujung.', benar: 'Umpan balik penguat selalu ke masukan minus.' },
    { salah: 'Memakai LM358 dengan catu 3,3 V untuk ADC 3,3 V.', kenapa: 'Keluarannya berhenti di sekitar 1,8 V.', benar: 'Pakai jenis rail-to-rail, atau beri catu lebih tinggi dengan pelindung.' },
    { salah: 'Meminta gain 1.000 dalam satu tahap untuk sinyal audio.', kenapa: 'Lebar pitanya tinggal 1 kHz.', benar: 'Bagi menjadi dua tahap.' },
    { salah: 'Memakai op-amp sebagai komparator cepat.', kenapa: 'Op-amp yang mentok lambat pulih, dan sebagian jenis tidak menyukainya.', benar: 'Pakai komparator khusus seperti LM393.' }
  ],

  analogi: `Bayangkan **sopir yang menjaga mobil tetap di tengah lajur**.

Matanya melihat selisih antara posisi mobil dan garis tengah. Tangannya langsung mengoreksi. Ia tidak perlu tahu berat mobil atau kekuatan angin. Selama koreksinya **melawan** kesalahan, mobilnya tetap di tengah. Itulah umpan balik **negatif**.

Kalau setirnya dipasang terbalik, koreksi kecil justru memperbesar kesalahan, dan mobilnya langsung keluar jalan. Itulah umpan balik **positif**.

**Pengikut tegangan** seperti juru bicara: kata-katanya sama persis, tetapi suaranya cukup keras untuk satu lapangan.`,

  latihan: [
    'Sensor menghasilkan 0,2–0,6 V. Rancang penguat tidak membalik supaya puncaknya 3,0 V. Berapa bagian rentang ADC 3,3 V yang terpakai?',
    'Hitung keluaran penguat membalik dengan Rin 10k dan Rf 47k untuk masukan 0,3 V. Kenapa tidak bisa memakai catu tunggal begitu saja?',
    'Rancang penjumlah tiga saluran mikrofon dengan volume masing-masing. Kenapa mengubah satu volume tidak memengaruhi yang lain?',
    'Buat program kalibrasi dua titik, lalu uji pada penguat yang resistornya meleset 5% dan offset-nya 8 mV.',
    'Elektroda EKG menangkap 1 mV jantung dan 200 mV gangguan 50 Hz yang sama di kedua kabel. Penguat instrumentasi punya CMRR 100 dB. Berapa sisa gangguannya dibanding sinyalnya?'
  ],
  kunci: [
    {
      petunjuk: 'Gain ditentukan puncaknya: 3,0 / 0,6.',
      jawab: `Gain = **5** → Rf = 40k, Rg = 10k. Nilai yang tersedia: 39k dan 10k → 4,9.

Keluaran: 0,2 × 5 = 1,0 V sampai 3,0 V. Yang terpakai 2,0 dari 3,3 V, atau **61%**.

Sepertiga bawahnya terbuang karena sensornya tidak mulai dari nol. Kalau ketelitiannya penting, tambahkan pergeseran supaya 0,2 V menjadi sekitar 0,1 V, dan gain-nya bisa dinaikkan sampai sekitar 7,5.`
    },
    {
      petunjuk: 'Vo = −Vi × Rf / Rin.',
      jawab: `Vo = −0,3 × 4,7 = **−1,41 V**

Dengan catu tunggal 5 V, keluarannya tidak bisa di bawah 0 V. Yang keluar hanya nol.

Jalan keluarnya: beri masukan plus tegangan acuan 2,5 V (dari pembagi tegangan). Semuanya bergeser ke atas, dan sinyal berayun di sekitar 2,5 V.`
    },
    {
      petunjuk: 'Titik jumlahnya dijaga op-amp di 0 V.',
      jawab: `Ketiga mikrofon lewat potensiometer masing-masing, lalu lewat resistor 10k ke masukan minus. Rf 10k dari keluaran ke masukan minus.

Vo = −(V1 + V2 + V3) × 10k / 10k

Masukan minus selalu ditahan di 0 V (ground maya). Setiap saluran hanya "melihat" ground, bukan saluran lain. Jadi arusnya tidak saling mengganggu.

Tanpa op-amp, ketiga resistor bertemu di satu titik yang tegangannya ikut naik-turun, dan memutar satu volume mengubah semuanya.`
    },
    {
      petunjuk: 'Dua titik yang diketahui menentukan satu garis lurus.',
      bahasa: 'python',
      kode: `def penguat_nyata(v):
    return (v + 0.008) * (1 + 47 * 1.05 / (10 * 0.95))   # resistor meleset, offset 8 mV

def kalibrasi(a_benar, a_ukur, b_benar, b_ukur):
    m = (b_benar - a_benar) / (b_ukur - a_ukur)
    return lambda ukur: a_benar + (ukur - a_ukur) * m

ideal = lambda ukur: ukur / 5.7
cocok = kalibrasi(0.05, penguat_nyata(0.05), 0.45, penguat_nyata(0.45))
print("asli    tanpa kalibrasi   dikalibrasi")
for v in (0.05, 0.10, 0.25, 0.40, 0.50):
    u = penguat_nyata(v)
    print(f"{v:.2f} V   {ideal(u):.4f} ({ideal(u) - v:+.4f})   {cocok(u):.4f}")`,
      keluaran: `asli    tanpa kalibrasi   dikalibrasi
0.05 V   0.0630 (+0.0130)   0.0500
0.10 V   0.1174 (+0.0174)   0.1000
0.25 V   0.2804 (+0.0304)   0.2500
0.40 V   0.4434 (+0.0434)   0.4000
0.50 V   0.5521 (+0.0521)   0.5000`,
      catatan: `Dua pengukuran menghapus kesalahan kemiringan **dan** titik nol sekaligus. Resistor murah 5% menjadi setara resistor mahal.

Yang tidak terhapus: perubahan karena suhu setelah kalibrasi, dan kelengkungan sensornya. Untuk yang terakhir dibutuhkan lebih dari dua titik.`
    },
    {
      petunjuk: '100 dB berarti gangguan yang sama di kedua kabel dilemahkan 100.000 kali terhadap sinyalnya.',
      jawab: `200 mV / 100.000 = 0,002 mV, dibanding sinyal 1 mV: hanya **0,2%**.

Tanpa penguat instrumentasi, gangguannya 200 kali **lebih besar** dari sinyalnya.

Dalam praktik kedua elektroda tidak menempel sama baiknya, sehingga sebagian gangguan berubah menjadi selisih dan ikut diperkuat. Karena itu EKG tetap memakai tapis 50 Hz di program, dan elektroda ketiga di kaki kanan untuk menekan gangguannya. Kelanjutannya ada di mata kuliah Informatika Medik.`
    }
  ]
});

TOPICS.push({
  id: 'elka-frekuensi',
  judul: 'Respons Frekuensi, Filter & Penyimulasi',
  kategori: 'elektronika',
  tag: ['respons frekuensi', 'diagram Bode', 'frekuensi potong', 'filter lolos rendah', 'notch', 'resonansi', 'SPICE', 'LTspice', 'osiloskop'],
  ringkas: 'Setiap rangkaian memperlakukan nada rendah dan nada tinggi secara berbeda. Filter memanfaatkannya untuk membuang derau dan menyimpan sinyal.',

  fungsi: `**Memilih frekuensi mana yang boleh lewat, dan memeriksa rangkaian sebelum membuat papannya.**

Terpakai di:

- **Tapis anti-alias** sebelum ADC
- **Membuang dengung 50 Hz** dari sensor dan audio
- **Memisahkan nada** untuk tweeter dan woofer
- **Penyimulasi (SPICE)**: menemukan kesalahan sebelum menyolder`,

  feynman: {
    inti: `Kapasitor memperlakukan setiap frekuensi berbeda. Untuk sinyal lambat ia seperti celah: tidak ada yang lewat. Untuk sinyal cepat ia seperti kabel: lewat begitu saja.

Pasang resistor dan kapasitor, dan kamu mendapat **filter**. Kapasitor ke ground membuang yang cepat, jadi yang lolos hanya yang lambat. Tukar posisinya, dan yang lolos hanya yang cepat.

Batasnya disebut **frekuensi potong**. Bukan tembok, melainkan lereng: di sana sinyalnya tinggal 71%, dan makin jauh makin lemah.

**Diagram Bode** menggambar lereng itu: sumbu mendatar frekuensi, sumbu tegak kekuatannya dalam desibel. Dengan sekali lihat ketahuan apa yang dilewatkan dan apa yang dibuang.`,
    istilah: [
      { awam: 'batas mulai melemah', teknis: 'frekuensi potong (−3 dB)' },
      { awam: 'gambar kekuatan terhadap frekuensi', teknis: 'diagram Bode' },
      { awam: 'hambatan yang bergantung frekuensi', teknis: 'impedansi' },
      { awam: 'menolak satu frekuensi saja', teknis: 'filter notch' },
      { awam: 'program yang menghitung rangkaian', teknis: 'penyimulasi (SPICE)' }
    ],
    uji: [
      'Kenapa di frekuensi potong sinyalnya 71%, bukan 50%?',
      'Kenapa filter anti-alias harus dipasang **sebelum** ADC, bukan sesudahnya?',
      'Apa beda memasang dua filter RC berurutan dan satu filter yang lebih tajam?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang filter RC, membaca diagram Bode, dan memakai penyimulasi untuk memeriksa rangkaianmu.',
    alat: ['LTspice (gratis) atau penyimulasi di browser', 'Resistor dan kapasitor', 'Python', 'Osiloskop kalau ada'],
    langkah: [
      { judul: 'Tentukan yang disimpan dan dibuang', isi: 'Misalnya simpan di bawah 10 Hz (suhu), buang 50 Hz (listrik).' },
      { judul: 'Pilih frekuensi potongnya', isi: `\`fc = 1 / (2π·R·C)\`. Pilih R di antara 1k dan 100k, lalu hitung C.` },
      { judul: 'Gambar di penyimulasi', isi: 'Rakit rangkaiannya, jalankan analisis AC dari 1 Hz sampai 100 kHz, lalu baca garisnya.' },
      { judul: 'Jalankan juga analisis waktu', isi: 'Masukkan sinyal asli ditambah derau. Lihat apakah yang tersisa memang yang kamu mau.' },
      { judul: 'Ubah toleransinya', isi: 'Ganti C dengan ±20% dan lihat apakah rancangannya masih memenuhi syarat.' }
    ],
    cek: [
      'Frekuensi potong di antara sinyal terpenting dan gangguan terdekat',
      'Di setengah laju cuplik, sinyalnya sudah melemah cukup',
      'Rancangan masih lolos dengan komponen terburuk'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: rangkaian AC dengan bilangan kompleks',

  konsep: `
**Impedansi**

| Komponen | Impedansi | Frekuensi rendah | Frekuensi tinggi |
|---|---|---|---|
| Resistor | R | sama | sama |
| Kapasitor | 1 / (j2πfC) | sangat besar | kecil |
| Induktor | j2πfL | kecil | sangat besar |

Huruf j (akar dari −1) menunjukkan bahwa tegangan dan arusnya tidak naik-turun bersamaan. Dengan bilangan kompleks, hukum Ohm dan pembagi tegangan tetap berlaku apa adanya.

**Filter RC orde satu**

- Lolos rendah: \`|H| = 1 / √(1 + (f/fc)²)\`
- Lolos tinggi: \`|H| = (f/fc) / √(1 + (f/fc)²)\`
- \`fc = 1 / (2πRC)\`

Di fc daya tinggal separuh, jadi tegangannya 1/√2 = 71% atau −3 dB. Setelah itu turun **20 dB per dekade**: setiap frekuensi naik 10 kali, sinyalnya tinggal sepersepuluh.

**Orde lebih tinggi**

| Orde | Penurunan | Cara |
|---|---|---|
| 1 | 20 dB/dekade | satu RC |
| 2 | 40 dB/dekade | Sallen-Key dengan op-amp, atau LC |
| 4 | 80 dB/dekade | dua orde dua berurutan |

- **Butterworth**: paling rata di daerah lolos
- **Chebyshev**: lebih tajam, tetapi bergelombang
- **Bessel**: bentuk gelombangnya paling utuh

**Hubungan dengan waktu naik**

\`waktu naik ≈ 0,35 / lebar pita\`. Osiloskop 100 MHz tidak bisa memperlihatkan tepi yang lebih cepat dari 3,5 ns.

**Penyimulasi rangkaian**

SPICE melakukan tiga analisis: titik kerja (\`.op\`), respons frekuensi (\`.ac\`), dan perjalanan waktu (\`.tran\`). Isinya persis yang sudah kamu pelajari: matriks simpul, model dioda, dan langkah waktu kecil.

**Yang tidak diketahui penyimulasi**: kabel panjang, sambungan longgar, komponen palsu, dan panas. Rangkaian yang gagal di simulasi pasti gagal di papan, tetapi yang berhasil di simulasi belum tentu berhasil.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import cmath, math

def rc_rendah(f, R, C):
    zc = 1 / (2j * math.pi * f * C)      # kapasitor adalah "resistor" berbilangan kompleks
    return zc / (R + zc)                 # rumus pembagi tegangan yang sama persis

h = rc_rendah(1591.5, 10e3, 10e-9)
abs(h)                                   # 0.7071 : kekuatannya
math.degrees(cmath.phase(h))             # -45.0  : tertinggal seperdelapan putaran`,
      penjelasan: `
Yang membuatku kagum adalah baris \`return\`. Itu pembagi tegangan dari topik pertama, tanpa perubahan. Hanya bilangannya yang menjadi kompleks.

\`abs(h)\` memberi tahu berapa besar yang lolos, dan \`phase(h)\` seberapa terlambat. Keterlambatan itu tidak penting untuk mendengar musik, tetapi sangat penting untuk **sistem kendali**. Filter yang terlalu lambat di sensor bisa membuat robot bergoyang, karena ia bereaksi terhadap keadaan yang sudah lewat.
`
    }
  ],

  kode: {
    python: String.raw`# Diagram Bode, tapis 50 Hz, anti-alias, dan toleransi komponen
import math
import random
random.seed(2)

def rendah(f, R, C, orde=1):
    return abs(1 / (1 + 2j * math.pi * f * R * C)) ** orde
def db(x):
    return 20 * math.log10(x)

R, C = 10e3, 1e-6
fc = 1 / (2 * math.pi * R * C)
print(f"1) RC 10k dan 1 uF, frekuensi potong {fc:.1f} Hz")
print("      f        lolos     dB   0%                    100%")
for f in (0.1, 1, 5, fc, 50, 500, 5000):
    h = rendah(f, R, C)
    print(f"   {f:7.1f} Hz  {h:6.1%}  {db(h):6.1f}   {'#' * round(h * 26)}")

print("\n2) Sensor suhu berubah pelan, tertumpuk dengung 50 Hz sebesar 200 mV")
def kerja(taps):
    v = [0.0] * len(taps)
    dt, sisa = 1e-4, []
    for n in range(30000):
        x = 1.0 + 0.2 * math.sin(2 * math.pi * 50 * n * dt)
        for i, tau in enumerate(taps):
            v[i] += (x - v[i]) * dt / (tau + dt)
            x = v[i]
        if n * dt > 2:
            sisa.append(x)
    return (max(sisa) - min(sisa)) / 2 * 1000
print(f"   satu RC 16 Hz      : sisa {kerja([0.01]):6.2f} mV")
print(f"   dua RC 16 Hz       : sisa {kerja([0.01, 0.01]):6.2f} mV")
print(f"   satu RC 1,6 Hz     : sisa {kerja([0.1]):6.2f} mV, tetapi bereaksi 10 kali lebih lambat")

print("\n3) Anti-alias: ADC 1.000 cuplik/s, gangguan 950 Hz menyamar menjadi 50 Hz")
for orde in (1, 2, 4):
    h = rendah(950, 1, 1 / (2 * math.pi * 100), orde)
    print(f"   fc 100 Hz orde {orde}: gangguan 1 V tersisa {h * 1000:7.2f} mV = {h / 3.3 * 1024:5.1f} langkah ADC 10 bit")

print("\n4) Toleransi: resistor 1%, kapasitor 20%, seribu papan")
fcs = sorted(1 / (2 * math.pi * R * random.uniform(0.99, 1.01) * C * random.uniform(0.8, 1.2)) for _ in range(1000))
print(f"   frekuensi potong {fcs[0]:.1f} sampai {fcs[-1]:.1f} Hz, 90% papan di antara {fcs[50]:.1f} dan {fcs[949]:.1f} Hz")

print("\n5) Osiloskop dan tepi sinyal")
for mhz in (20, 100, 500):
    print(f"   {mhz:>3} MHz: tepi tercepat yang terlihat {350 / mhz:.1f} ns")`
  },

  output: `1) RC 10k dan 1 uF, frekuensi potong 15.9 Hz
      f        lolos     dB   0%                    100%
       0.1 Hz  100.0%    -0.0   ##########################
       1.0 Hz   99.8%    -0.0   ##########################
       5.0 Hz   95.4%    -0.4   #########################
      15.9 Hz   70.7%    -3.0   ##################
      50.0 Hz   30.3%   -10.4   ########
     500.0 Hz    3.2%   -29.9   #
    5000.0 Hz    0.3%   -49.9   

2) Sensor suhu berubah pelan, tertumpuk dengung 50 Hz sebesar 200 mV
   satu RC 16 Hz      : sisa  60.39 mV
   dua RC 16 Hz       : sisa  18.23 mV
   satu RC 1,6 Hz     : sisa   6.36 mV, tetapi bereaksi 10 kali lebih lambat

3) Anti-alias: ADC 1.000 cuplik/s, gangguan 950 Hz menyamar menjadi 50 Hz
   fc 100 Hz orde 1: gangguan 1 V tersisa  104.68 mV =  32.5 langkah ADC 10 bit
   fc 100 Hz orde 2: gangguan 1 V tersisa   10.96 mV =   3.4 langkah ADC 10 bit
   fc 100 Hz orde 4: gangguan 1 V tersisa    0.12 mV =   0.0 langkah ADC 10 bit

4) Toleransi: resistor 1%, kapasitor 20%, seribu papan
   frekuensi potong 13.2 sampai 20.0 Hz, 90% papan di antara 13.6 dan 19.4 Hz

5) Osiloskop dan tepi sinyal
    20 MHz: tepi tercepat yang terlihat 17.5 ns
   100 MHz: tepi tercepat yang terlihat 3.5 ns
   500 MHz: tepi tercepat yang terlihat 0.7 ns`,

  proyek: [
    {
      nama: 'Video promosi taman kota (proyek kelompok Teknologi Multimedia)',
      isi: `Audio video kelompokku disimpan dengan 48.000 cuplikan per detik. Dengan aturan Nyquist, frekuensi tertinggi yang bisa disimpan adalah 24 kHz, sedikit di atas batas telinga manusia (20 kHz).

Kenapa bukan pas 40.000? Karena tidak ada filter yang memotong tegak lurus. Di antara 20 kHz yang harus lolos dan 24 kHz yang harus sudah hilang, filter anti-alias butuh **ruang untuk melandai**. Selisih 4 kHz itulah lerengnya.

Bagian 3 di atas menunjukkan akibatnya kalau lerengnya terlalu landai: gangguan yang tidak terdengar berubah menjadi nada rendah yang terdengar, dan setelah direkam tidak bisa dibedakan lagi dari suara asli.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menganggap frekuensi potong sebagai tembok.', kenapa: 'Di sana sinyalnya masih 71%, dan dua kali lipatnya masih 45%.', benar: 'Hitung pelemahan pada frekuensi gangguannya, bukan hanya pada fc.' },
    { salah: 'Menyaring di program untuk menghilangkan aliasing.', kenapa: 'Setelah dicuplik, gangguan yang menyamar sudah tidak bisa dibedakan.', benar: 'Pasang filter analog sebelum ADC.' },
    { salah: 'Merangkai dua RC yang sama lalu mengharapkan fc yang sama.', kenapa: 'Yang kedua membebani yang pertama, dan pelemahannya di fc menjadi dua kali lipat.', benar: 'Beri penyangga op-amp, atau hitung ulang fc-nya.' },
    { salah: 'Memercayai simulasi seratus persen.', kenapa: 'Model tidak berisi kabel, sambungan longgar, dan panas.', benar: 'Pakai simulasi untuk menemukan yang pasti salah, lalu ukur papannya.' }
  ],

  analogi: `Bayangkan **saringan di pantai**.

Saringan kasar menahan batu dan meloloskan pasir. Itu filter lolos rendah: yang besar dan lambat disimpan... tergantung sisi mana yang kamu ambil. Tukar embernya, dan kamu mendapat filter lolos tinggi. Saringannya sama, hanya **sisi yang diambil** yang berbeda.

Lubang saringannya tidak pernah tepat seragam, jadi selalu ada butir berukuran sedang yang kadang lolos kadang tidak. Itulah **lereng** di sekitar frekuensi potong.`,

  latihan: [
    'Rancang filter RC lolos rendah 1 kHz dengan C = 10 nF. Berapa R-nya? Berapa pelemahan di 10 kHz dalam desibel?',
    'Dengung 50 Hz harus turun 40 dB, tetapi sinyal 1 Hz tidak boleh turun lebih dari 5%. Cukupkah satu RC? Hitung.',
    'Sinyal digital 1 MHz melewati kabel yang berperilaku seperti RC 100 ohm dan 1 nF. Masih terbacakah?',
    'Tulis program yang mencari frekuensi potong dari data pengukuran amplitudo di beberapa frekuensi.',
    'Rangkaianmu bekerja di simulasi tetapi berosilasi di breadboard. Sebutkan empat penyebab yang tidak ada di simulasi.'
  ],
  kunci: [
    {
      petunjuk: 'Balik rumus fc = 1/(2πRC).',
      jawab: `R = 1 / (2π × 1.000 × 10⁻⁸) = **15,9 kΩ** → pasang 16k.

Di 10 kHz, sepuluh kali fc: |H| = 1/√101 = 0,0995 → **−20 dB**.

Cocok dengan aturan 20 dB per dekade.`
    },
    {
      petunjuk: 'Coba tentukan fc dari syarat 50 Hz, lalu periksa di 1 Hz.',
      jawab: `40 dB berarti 1/100. Untuk satu RC: fc = 50 / 100 = 0,5 Hz. Di 1 Hz: 1/√(1 + 4) = **45%**. Gagal.

Dari sisi lain: 95% di 1 Hz butuh fc = 3 Hz. Di 50 Hz: 1/√(1 + 278) = 6%, yaitu −24 dB. Kurang.

Satu RC tidak cukup. Orde dua Butterworth dengan fc 4 Hz memberi −44 dB di 50 Hz dan 99,8% di 1 Hz.

Pilihan lain yang tidak butuh komponen: ambil rata-rata selama tepat 20 ms (satu periode listrik) di program. Dengung 50 Hz jumlahnya nol.`
    },
    {
      petunjuk: 'Bandingkan waktu naik dengan lama satu bit.',
      jawab: `τ = 100 × 10⁻⁹ = 100 ns. Waktu naik 10–90% = 2,2 τ = **220 ns**.

Setengah periode 1 MHz adalah 500 ns = 5τ, jadi sinyalnya sempat mencapai 99%. **Masih terbaca**, walaupun tepinya tumpul.

Pada 5 MHz setengah periodenya hanya 100 ns = 1τ, dan sinyalnya tidak pernah mencapai batas logika dengan aman. Itulah alasan bus I2C dengan banyak perangkat (kapasitansi besar) harus diperlambat atau memakai pull-up lebih kecil.`
    },
    {
      petunjuk: 'Cari letak amplitudo turun ke 70,7% dari nilai di frekuensi rendah, dengan interpolasi pada skala logaritma.',
      bahasa: 'python',
      kode: `import math
data = [(10, 1.00), (100, 0.995), (300, 0.957), (700, 0.819), (1500, 0.555), (3000, 0.316), (10000, 0.099)]
target = data[0][1] / math.sqrt(2)
for (f1, a1), (f2, a2) in zip(data, data[1:]):
    if a1 >= target > a2:
        t = (a1 - target) / (a1 - a2)
        fc = math.exp(math.log(f1) + t * (math.log(f2) - math.log(f1)))
print(f"frekuensi potong kira-kira {fc:.0f} Hz")
f1, a1 = data[-2]
f2, a2 = data[-1]
print(f"kemiringan di ujung {20 * math.log10(a2 / a1) / math.log10(f2 / f1):.1f} dB per dekade -> orde {round(-20 * math.log10(a2 / a1) / math.log10(f2 / f1) / 20)}")`,
      keluaran: `frekuensi potong kira-kira 967 Hz
kemiringan di ujung -19.3 dB per dekade -> orde 1`,
      catatan: 'Kemiringan di ujung memberi tahu ordenya tanpa membuka rangkaiannya. Data contoh ini dibuat dari RC orde satu dengan fc 1.000 Hz, dan tebakannya dekat walaupun titiknya jarang.'
    },
    {
      petunjuk: 'Apa yang ada di dunia nyata tetapi tidak digambar di skema?',
      jawab: `1. **Kapasitansi breadboard**: beberapa pikofarad antar-jalur, cukup untuk memberi umpan balik pada op-amp
2. **Induktansi kabel catu**: catu ikut bergoyang. Pasang 100 nF di setiap IC
3. **Ground yang dipakai bersama**: arus besar dari satu bagian menggeser acuan bagian lain
4. **Beban kapasitif**: probe osiloskop dan kabel panjang menambah puluhan pikofarad di keluaran op-amp

Tambahan yang sering dilupakan: komponen palsu dari toko daring. Op-amp murah yang "sama" bisa berisi chip berbeda.

Urutan memeriksanya: pasang kapasitor di catu, pendekkan kabel, lepas probe, baru curigai rancangannya.`
    }
  ]
});
