/* ============================================================
   komunikasi-data.js — materi Komunikasi Data
   (Teknik Komputer semester 3)

   Mata kuliah ini TIDAK ada di Informatika. Jaringan Komputer
   membahas lapisan di atasnya: alamat, rute, dan aplikasi. Di sini
   yang dibahas adalah bagaimana sebuah bit menyeberang.

   Pokok bahasannya mengikuti silabus Teknik Komputer Undip (2020)
   dan Universitas Brawijaya (2024), dengan rujukan:

     - Stallings, "Data and Computer Communications"
     - Forouzan, "Data Communications and Networking"
     - Spesifikasi CAN (ISO 11898), Modbus, HART, dan RS-485
     - Lembar data transceiver yang umum dipakai

   Semua kanal, derau, dan gangguan di contoh kodenya adalah
   simulasi, bukan pengukuran.
   ============================================================ */

TOPICS.push({
  id: 'komdat-sinyal',
  judul: 'Sinyal, Derau & Laju Galat Bit',
  kategori: 'komdat',
  tag: ['sinyal', 'derau', 'SNR', 'BER', 'desibel', 'diagram mata', 'regenerasi', 'distorsi', 'redaman'],
  ringkas: 'Setiap bit yang dikirim bisa salah dibaca. Pertanyaannya bukan apakah, melainkan seberapa sering, dan berapa harga untuk memperbaikinya.',

  fungsi: `**Menghitung seberapa andal sebuah sambungan sebelum memasangnya.**

Terpakai di:

- **Menentukan jarak terjauh** sebuah kabel atau radio
- **Memilih kecepatan** yang masih bisa dipercaya
- **Membaca lembar data** transceiver: kepekaan pada BER tertentu
- **Mencari sebab** sambungan yang sering mengulang`,

  feynman: {
    inti: `Bayangkan berbicara dengan teman di **pesta yang ramai**. Suaramu harus lebih keras daripada keramaian. Kalau hampir sama kerasnya, temanmu salah dengar satu dari sepuluh kata. Kalau sepuluh kali lebih keras, ia hampir tidak pernah salah.

Bit dikirim sebagai tegangan. Misalnya +1 volt untuk 1 dan −1 volt untuk 0. Di perjalanan, sinyalnya **melemah**, **menjadi tumpul**, dan tercampur **derau**. Penerima hanya melihat angka seperti +0,3, lalu harus memutuskan: "di atas nol, jadi 1".

Kesalahan terjadi kalau deraunya cukup besar untuk menyeberangkan angka itu ke sisi lain.

Yang mengejutkan adalah **betapa tajam** perubahannya. Menaikkan daya dua kali lipat bisa menurunkan kesalahan dari satu per seribu menjadi sekitar enam per sejuta. Karena itu sambungan digital terasa "bagus, bagus, bagus, lalu tiba-tiba putus".`,
    istilah: [
      { awam: 'sinyal dibanding derau', teknis: 'SNR' },
      { awam: 'berapa bit yang salah dari yang dikirim', teknis: 'BER (laju galat bit)' },
      { awam: 'satuan untuk perbandingan yang sangat lebar', teknis: 'desibel (dB)' },
      { awam: 'semua potongan sinyal ditumpuk di satu layar', teknis: 'diagram mata' },
      { awam: 'membaca lalu mengirim ulang sinyal bersih', teknis: 'regenerasi' }
    ],
    uji: [
      'Kenapa menguatkan sinyal di ujung penerima tidak memperbaiki SNR?',
      'Kenapa siaran TV digital tiba-tiba hilang, sedangkan yang analog perlahan bersemut?',
      'Apa bedanya redaman, distorsi, dan derau?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat anggaran sinyal dalam dB dan memperkirakan laju galatnya.',
    alat: ['Lembar data transceiver', 'Python', 'Opsional: osiloskop'],
    langkah: [
      { judul: 'Tulis daya pancarnya dalam dBm', isi: '1 mW = 0 dBm, 100 mW = 20 dBm.' },
      { judul: 'Kurangi semua yang hilang', isi: 'Kabel, sambungan, jarak. Dalam dB tinggal dikurangi.' },
      { judul: 'Bandingkan dengan kepekaan penerima', isi: 'Selisihnya adalah margin.' },
      { judul: 'Ukur BER', isi: 'Kirim pola yang diketahui, hitung yang salah. Untuk membuktikan BER 10⁻⁶ kirim minimal 3 juta bit tanpa kesalahan.' },
      { judul: 'Lihat matanya', isi: 'Di osiloskop, picu dari jam dan tumpuk ribuan bit. Mata yang terbuka lebar berarti aman.' }
    ],
    cek: [
      'Margin minimal 6 dB, atau 10–20 dB untuk radio',
      'BER diukur pada suhu dan panjang kabel terburuk',
      'Satuan dBm (daya) dan dB (perbandingan) tidak tertukar'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: seberapa sering derau menyeberang?',

  konsep: `
**Tiga musuh**

| Musuh | Akibat | Obat |
|---|---|---|
| Redaman | sinyal mengecil | daya, penguat, jarak lebih pendek |
| Distorsi | bentuknya berubah, bit saling menimpa | laju lebih rendah, penyama (equalizer) |
| Derau | bacaannya meleset acak | SNR, pengodean |

**Sumber derau**: panas (selalu ada, −174 dBm per Hz pada suhu ruangan), motor dan catu daya di dekatnya, kabel tetangga (crosstalk), dan sambaran sesaat.

**Desibel**

- dB = 10·log10(daya₁/daya₂)
- +3 dB = dua kali, +10 dB = sepuluh kali
- Semua perkalian menjadi penjumlahan: 20 dBm − 35 dB + 10 dB = −5 dBm

**BER untuk dua tingkat tegangan**: \`BER = ½·erfc(√(Eb/N0))\`

| Eb/N0 | BER |
|---|---|
| 4 dB | 1 dari 80 |
| 7 dB | 1 dari 1.300 |
| 9,6 dB | 1 dari 100.000 |
| 12 dB | 1 dari 100 juta |

Tambahan 2,4 dB (kurang dari dua kali daya) mengurangi kesalahan seribu kali.

**Kenapa digital menang**

Penguat analog menguatkan deraunya juga, dan menambah deraunya sendiri. Setelah sepuluh penguat, deraunya sepuluh kali. **Pengulang digital** membaca bitnya, lalu mengirim sinyal yang baru dan bersih. Deraunya tidak menumpuk.

**Jarak ke batas teori**: rumus Shannon (ada di Jaringan Komputer) memberi laju tertinggi yang mungkin. Sistem tanpa pengodean biasanya 8 sampai 10 dB dari batas itu. Dengan pengodean modern, di bawah 1 dB.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import math

def ber(ebn0_db):
    r = 10 ** (ebn0_db / 10)                   # dB kembali menjadi kelipatan
    return 0.5 * math.erfc(math.sqrt(r))

def butuh(target):                              # kebalikannya, dengan pencarian biner
    a, b = -10, 30
    while b - a > 1e-6:
        t = (a + b) / 2
        a, b = (t, b) if ber(t) > target else (a, t)
    return a`,
      penjelasan: `
\`erfc\` adalah luas ekor kurva lonceng: peluang derau acak melewati suatu jarak. Tidak ada rumus sederhana untuk ekor itu, jadi semua bahasa menyediakannya sebagai fungsi.

\`butuh\` menjawab pertanyaan yang lebih sering diajukan perancang: "aku mau BER satu per sejuta, berapa SNR yang kuperlukan?" Kebalikannya tidak punya rumus, tetapi BER selalu turun saat SNR naik. Itu cukup untuk pencarian biner.

Pola "tidak bisa dibalik, tetapi arahnya pasti" muncul terus di teknik. Pencarian biner menyelesaikannya dalam 25 langkah.
`
    }
  ],

  kode: {
    python: String.raw`# BER simulasi dan teori, penguat melawan pengulang, dan mata yang menutup
import math
import random
random.seed(13)
def ber(db): return 0.5 * math.erfc(math.sqrt(10 ** (db / 10)))

print("1) 200.000 bit lewat kanal berderau")
for db in (0, 4, 7):
    s = math.sqrt(1 / (2 * 10 ** (db / 10)))
    salah = 0
    for _ in range(200000):
        b = random.random() < 0.5
        salah += ((1 if b else -1) + random.gauss(0, s) > 0) != b
    print(f"   Eb/N0 {db} dB: simulasi {salah / 200000:.5f}, teori {ber(db):.5f}")

print("\n2) Sepuluh ruas kabel, Eb/N0 7 dB di setiap ruas")
def rantai(digital, n=10, bit=40000, db=7.0):
    s = math.sqrt(1 / (2 * 10 ** (db / 10)))
    salah = 0
    for _ in range(bit):
        asli = 1 if random.random() < 0.5 else -1
        x = asli
        for _ in range(n):
            x += random.gauss(0, s)
            if digital: x = 1 if x > 0 else -1
        salah += (x > 0) != (asli > 0)
    return salah / bit
print(f"   penguat analog   : BER {rantai(False):.4f}")
print(f"   pengulang digital: BER {rantai(True):.4f}")

print("\n3) Anggaran sinyal radio")
total = 0
for nama, db in (("daya pancar (dBm)", 14), ("antena", 2), ("jarak 800 m", -90), ("dinding", -12), ("antena penerima", 2)):
    total += db
    print(f"   {nama:<20} {db:+4d}  -> {total:+4d}")
derau = -174 + 10 * math.log10(125e3) + 6
print(f"   lantai derau 125 kHz: {derau:.0f} dBm, SNR = {total - derau:.0f} dB")

print("\n4) Kabel panjang menumpulkan bit: seberapa terbuka matanya?")
def mata(tau, n=2000, sub=20):
    y, atas, bawah, lama = 0.0, 9.0, -9.0, 0
    for _ in range(n):
        b = random.choice((-1, 1))
        for _ in range(sub): y += (b - y) / (tau * sub)
        if b > 0: atas = min(atas, y)
        else: bawah = max(bawah, y)
    return max(0, (atas - bawah) / 2)
for tau in (0.1, 0.4, 0.8, 1.5, 3):
    m = mata(tau)
    print(f"   tau {tau:>3} bit: bukaan {m:4.0%} " + "#" * int(m * 30))`
  },

  output: `1) 200.000 bit lewat kanal berderau
   Eb/N0 0 dB: simulasi 0.07788, teori 0.07865
   Eb/N0 4 dB: simulasi 0.01240, teori 0.01250
   Eb/N0 7 dB: simulasi 0.00081, teori 0.00077

2) Sepuluh ruas kabel, Eb/N0 7 dB di setiap ruas
   penguat analog   : BER 0.1582
   pengulang digital: BER 0.0072

3) Anggaran sinyal radio
   daya pancar (dBm)     +14  ->  +14
   antena                 +2  ->  +16
   jarak 800 m           -90  ->  -74
   dinding               -12  ->  -86
   antena penerima        +2  ->  -84
   lantai derau 125 kHz: -117 dBm, SNR = 33 dB

4) Kabel panjang menumpulkan bit: seberapa terbuka matanya?
   tau 0.1 bit: bukaan 100% #############################
   tau 0.4 bit: bukaan  86% #########################
   tau 0.8 bit: bukaan  45% #############
   tau 1.5 bit: bukaan   0% 
   tau   3 bit: bukaan   0%`,

  proyek: [
    {
      nama: 'Gambar pembawa pesan (tugas steganografi, Keamanan Informasi)',
      isi: `Di tugas steganografi, pesan disembunyikan di **bit terakhir** setiap piksel. Berkasku berukuran 28.794 byte. Bagaimana kalau gambar itu dikirim lewat sambungan yang BER-nya 1 per 100.000?

28.794 byte = 230.352 bit. Kesalahan yang diharapkan sekitar **2 bit**. Untuk gambar biasa, dua piksel yang sedikit berubah warna tidak akan terlihat siapa pun.

Untuk pesan tersembunyi, satu bit yang salah mengubah satu huruf. Kalau pesannya dienkripsi, satu bit bisa merusak satu blok penuh. Dan kalau yang terkena adalah bagian panjang pesannya, semuanya hilang.

Jadi "BER 10⁻⁵ sudah cukup" tidak punya arti tanpa pertanyaan lanjutan: cukup **untuk apa**? Video masih enak ditonton pada BER yang akan menghancurkan sebuah berkas program.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menguatkan sinyal yang sudah tercampur derau.', kenapa: 'Derau ikut menguat, dan SNR-nya tetap.', benar: 'Perbaiki sebelum tercampur: antena, kabel, daya pancar.' },
    { salah: 'Menjumlahkan dBm dengan dBm.', kenapa: '20 dBm + 20 dBm bukan 40 dBm, melainkan 23 dBm.', benar: 'dBm hanya boleh ditambah atau dikurangi dB.' },
    { salah: 'Mengukur BER dengan seribu bit.', kenapa: 'BER 10⁻⁵ hampir pasti terlihat sebagai nol.', benar: 'Kirim minimal 3/BER bit.' },
    { salah: 'Mengira sinyal kuat pasti bagus.', kenapa: 'Sinyal kuat yang terdistorsi tetap salah dibaca.', benar: 'Lihat diagram matanya, bukan hanya dayanya.' }
  ],

  analogi: `Bayangkan **permainan pesan berantai**.

Versi analog: setiap orang menirukan **suara** yang didengarnya, termasuk batuk dan gumamannya. Orang kesepuluh mendengar bunyi yang tidak bisa dikenali.

Versi digital: setiap orang **memahami** kalimatnya, lalu mengucapkannya kembali dengan jelas. Batuknya tidak ikut diteruskan. Tetapi kalau satu orang salah paham, kesalahan itu diteruskan dengan sangat jelas.`,

  latihan: [
    'Pemancar 100 mW, kabel antena −3 dB, antena +8 dB, jarak −110 dB, antena penerima +2 dB. Berapa daya terimanya? Kepekaan penerimanya −95 dBm. Berapa marginnya?',
    'Sambungan 10 Mbps dengan BER 10⁻⁸. Berapa kesalahan per jam? Berapa peluang satu paket 1.500 byte rusak?',
    'Kenapa BER sebesar 0,5 adalah yang terburuk, bukan 1?',
    'Tulis program yang memperkirakan BER dari pengukuran dan menuliskan rentang ketidakpastiannya, termasuk saat tidak ada kesalahan sama sekali.',
    'Kabel sensor sepanjang 40 m di sebelah motor besar sering salah baca. Susun langkah perbaikan dari yang termurah.'
  ],
  kunci: [
    {
      petunjuk: 'Ubah semuanya ke dB, lalu jumlahkan.',
      jawab: `100 mW = 20 dBm

20 − 3 + 8 − 110 + 2 = **−83 dBm**

Margin: −83 − (−95) = **12 dB**. Cukup untuk ruang terbuka. Kalau ada pohon yang akan tumbuh di jalurnya, cari 8 dB lagi.`
    },
    {
      petunjuk: 'Kesalahan = laju × waktu × BER.',
      jawab: `Per jam: 10⁷ × 3.600 × 10⁻⁸ = **360 kesalahan**

Satu paket = 12.000 bit. Peluang rusak: 1 − (1 − 10⁻⁸)^12000 ≈ 12.000 × 10⁻⁸ = **0,012%**

Satu dari 8.300 paket. TCP masih nyaman. Tetapi untuk 10 paket yang harus sampai semua tanpa pengiriman ulang, peluang gagalnya 0,12%.`
    },
    {
      petunjuk: 'Apa yang bisa kamu lakukan kalau tahu semua bitnya terbalik?',
      jawab: `BER 1 berarti **setiap** bit salah. Tinggal dibalik, dan semuanya benar. Informasinya utuh.

BER 0,5 berarti jawabannya sama saja dengan melempar koin. Tidak ada informasi yang tersisa.

Kapasitas kanal menggambarkan ini dengan tepat: 1 − H(BER), yang bernilai nol hanya di 0,5.`
    },
    {
      petunjuk: 'Banyaknya kesalahan mengikuti sebaran Poisson. Untuk nol kesalahan, batas atasnya 3/n (95%).',
      bahasa: 'python',
      kode: `import math
def batas_atas(k, yakin=0.975):
    a, b = k, 3 * k + 20                         # cari rata-rata yang peluangnya <= k hanya 1 - yakin
    for _ in range(80):
        m = (a + b) / 2
        p = sum(math.exp(-m + i * math.log(m) - math.lgamma(i + 1)) for i in range(k + 1))
        a, b = (m, b) if p > 1 - yakin else (a, m)
    return a
def lapor(salah, n):
    if salah == 0:
        return f"belum terlihat kesalahan: BER di bawah {-math.log(0.05) / n:.1e} (yakin 95%)"
    atas = batas_atas(salah) / n
    bawah = 0 if salah < 1 else salah * (1 - 1 / (9 * salah) - 1.96 / (3 * math.sqrt(salah))) ** 3 / n
    return f"BER {salah / n:.1e}, kemungkinan antara {bawah:.1e} dan {atas:.1e}"
for s, n in ((0, 1_000_000), (3, 1_000_000), (300, 100_000_000)):
    print(f"{s:>3} salah dari {n:>11,}: {lapor(s, n)}")
print(f"untuk membuktikan BER < 1e-9 pada 100 Mbps: {-math.log(0.05) / 1e-9 / 1e8:.0f} detik tanpa kesalahan")`,
      keluaran: `  0 salah dari   1,000,000: belum terlihat kesalahan: BER di bawah 3.0e-06 (yakin 95%)
  3 salah dari   1,000,000: BER 3.0e-06, kemungkinan antara 6.0e-07 dan 8.8e-06
300 salah dari 100,000,000: BER 3.0e-06, kemungkinan antara 2.7e-06 dan 3.4e-06
untuk membuktikan BER < 1e-9 pada 100 Mbps: 30 detik tanpa kesalahan`,
      catatan: 'Baris pertama paling penting. "Tidak ada kesalahan" bukan berarti BER-nya nol. Artinya hanya "di bawah angka ini", dan angkanya tergantung seberapa lama kamu menguji.'
    },
    {
      petunjuk: 'Jauhkan, seimbangkan, lalu perkuat.',
      jawab: `1. **Pindahkan** kabelnya minimal 30 cm dari kabel motor, dan kalau harus berpotongan, silangkan tegak lurus (gratis)
2. **Kabel berpilin** (twisted pair). Dua kawat menerima gangguan yang hampir sama, dan selisihnya nol
3. **Pelindung** (shield) yang dibumikan di **satu ujung** saja, supaya tidak membentuk putaran ground
4. **Turunkan lajunya** dan tambahkan penyaring RC
5. **Ganti cara mengirimnya**: RS-485 (dua kawat berlawanan) atau 4–20 mA (arus tidak terganggu hambatan kabel)
6. **Isolasi optik** kalau beda tegangan tanahnya besar
7. Beri CRC dan pengiriman ulang, supaya yang salah setidaknya **ketahuan**

Langkah 1 sampai 3 biasanya sudah menyelesaikan sebagian besar kasus.`
    }
  ]
});

TOPICS.push({
  id: 'komdat-media',
  judul: 'Tembaga, Serat Optik & Pantulan di Kabel',
  kategori: 'komdat',
  tag: ['media transmisi', 'twisted pair', 'koaksial', 'serat optik', 'impedansi', 'terminasi', 'dispersi', 'link budget'],
  ringkas: 'Kabel bukan sekadar penyambung. Pada kecepatan tinggi ia bisa memantulkan sinyalmu kembali, seperti gema di lorong.',

  fungsi: `**Memilih media yang tepat dan memasangnya tanpa membuat gema.**

Terpakai di:

- **Kabel jaringan gedung** dan pusat data
- **Serat optik** antar-gedung dan ke rumah
- **Kabel sensor panjang** di pabrik
- **Jalur di papan sirkuit**: USB, HDMI, dan memori`,

  feynman: {
    inti: `Berteriaklah di lorong panjang yang ujungnya **tembok**. Suaramu kembali. Kalau ujungnya **terbuka** ke lapangan, juga ada sebagian yang kembali. Tetapi kalau ujungnya dilapisi **busa peredam**, suaranya habis dan tidak ada gema.

Listrik di kabel panjang berlaku sama. Setiap kabel punya angka khas, namanya **impedansi**, misalnya 100 ohm. Kalau di ujungnya dipasang tahanan 100 ohm, sinyalnya diserap habis. Kalau tidak dipasang, sinyalnya **memantul** dan menimpa bit berikutnya.

Kapan sebuah kabel disebut "panjang"? Bukan diukur dari meternya, tetapi dari **waktunya**. Kalau sinyal butuh waktu lama untuk bolak-balik dibanding cepatnya perubahan sinyal, kabel itu panjang. Jalur 10 cm di papan sirkuit bisa termasuk panjang.

**Serat optik** memakai cahaya yang terkurung di dalam kaca. Tidak terganggu motor, tidak membawa petir, dan bisa puluhan kilometer. Harganya: penyambungannya harus sangat teliti.`,
    istilah: [
      { awam: 'angka khas kabel, dalam ohm', teknis: 'impedansi karakteristik (Z₀)' },
      { awam: 'tahanan di ujung supaya tidak memantul', teknis: 'terminasi' },
      { awam: 'pulsa yang melebar di perjalanan', teknis: 'dispersi' },
      { awam: 'serat dengan satu jalur cahaya', teknis: 'single-mode' },
      { awam: 'kabel berpilin dua', teknis: 'twisted pair' }
    ],
    uji: [
      'Kenapa kabel jaringan dipilin?',
      'Kenapa menambahkan cabang di tengah kabel cepat menimbulkan masalah?',
      'Kapan serat optik tetap dipilih walaupun jaraknya hanya 50 meter?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung terminasi, membuat anggaran daya serat, dan memilih media dari syaratnya.',
    alat: ['Lembar data kabel', 'Python', 'Opsional: osiloskop dan kabel panjang'],
    langkah: [
      { judul: 'Hitung waktu tempuhnya', isi: '5 ns per meter untuk kebanyakan kabel dan serat.' },
      { judul: 'Bandingkan dengan tepi sinyal', isi: 'Kalau bolak-baliknya lebih dari waktu naik, beri terminasi.' },
      { judul: 'Pasang tahanan yang sama dengan Z₀', isi: 'Di kedua ujung untuk bus, di satu ujung untuk titik ke titik.' },
      { judul: 'Buat anggaran serat', isi: 'Daya pancar − redaman serat − sambungan − konektor − margin 3 dB.' },
      { judul: 'Uji', isi: 'Kabel tembaga dengan penguji kabel, serat dengan pengukur daya optik.' }
    ],
    cek: [
      'Tidak ada cabang panjang pada bus cepat',
      'Jari-jari tekukan serat minimal 10 kali diameternya',
      'Konektor serat dibersihkan sebelum dipasang'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: gema di ujung kabel',

  konsep: `
**Perbandingan**

| | Twisted pair (Cat 6) | Koaksial | Serat multimode | Serat single-mode |
|---|---|---|---|---|
| Jarak | 100 m | ratusan meter | 300–550 m | 10–80 km |
| Laju | 1–10 Gbps | 1–10 Gbps | 10–100 Gbps | praktis tak terbatas |
| Gangguan | sedang | kecil | **tidak ada** | tidak ada |
| Membawa daya | ya (PoE) | bisa | tidak | tidak |
| Biaya pasang | murah | sedang | mahal di alatnya | alatnya termahal, seratnya murah |

**Pantulan**

\`Γ = (Z_beban − Z₀) / (Z_beban + Z₀)\`

| Ujung | Γ | Artinya |
|---|---|---|
| Terbuka | +1 | kembali utuh |
| Hubung singkat | −1 | kembali terbalik |
| Sama dengan Z₀ | 0 | habis diserap |

Penguji kabel memakai gema ini untuk menemukan titik putus: waktu gemanya dibagi dua kali kecepatan memberi jaraknya. Namanya TDR.

**Kenapa dipilin**: gangguan dari luar mengenai kedua kawat hampir sama kuat. Penerima hanya membaca **selisih**, sehingga gangguannya saling menghapus. Setiap pasang dipilin dengan kerapatan berbeda supaya tidak saling mengganggu.

**Redaman tembaga** naik dengan akar frekuensi. Kabel yang baik untuk 100 Mbps belum tentu cukup untuk 10 Gbps.

**Serat optik**

| Panjang gelombang | Redaman | Dipakai |
|---|---|---|
| 850 nm | 2,5–3 dB/km | multimode, dalam gedung |
| 1310 nm | 0,35 dB/km | single-mode, kota |
| 1550 nm | 0,2 dB/km | jarak jauh, bisa dikuatkan |

Sambungan las: 0,05–0,1 dB. Konektor: 0,3–0,5 dB. Pembagi 1:32 (internet rumah): sekitar 17 dB.

**Dispersi**: di multimode, cahaya menempuh jalur yang berbeda panjang dan tiba tidak bersamaan. Pulsanya melebar sampai saling menimpa. Karena itu batasnya sering bukan dayanya, melainkan pelebarannya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def gema(z_sumber, z0, z_beban, putaran=6, v=1.0):
    ga = (z_beban - z0) / (z_beban + z0)          # pantulan di ujung jauh
    gs = (z_sumber - z0) / (z_sumber + z0)        # pantulan di ujung pengirim
    gel = v * z0 / (z0 + z_sumber)                # yang masuk ke kabel pertama kali
    beban, h = 0.0, []
    for _ in range(putaran):
        beban += gel * (1 + ga)                   # datang + memantul
        h.append(round(beban, 3))
        gel *= ga * gs                            # pulang, memantul lagi, datang kembali
    return h`,
      penjelasan: `
Tegangan di ujung tidak langsung mencapai nilai akhirnya. Ia tiba **bertahap**, satu kali setiap perjalanan bolak-balik.

\`gel *= ga * gs\` menjelaskan dua cara menghentikannya. Buat **salah satu** dari keduanya nol, dan gemanya berhenti di perjalanan pertama. Terminasi di beban membuat \`ga\` nol. Tahanan seri di dekat pengirim membuat \`gs\` nol.

Cara kedua tidak membuang daya terus-menerus, sehingga dipakai di papan sirkuit. Cara pertama dipakai di bus yang punya banyak pendengar di sepanjang kabelnya.
`
    }
  ],

  kode: {
    python: String.raw`# Pantulan, kapan perlu terminasi, anggaran serat, dan memilih media
import math
def gema(zs, z0, zb, n=6):
    ga, gs = (zb - z0) / (zb + z0), (zs - z0) / (zs + z0)
    g, b, h = z0 / (z0 + zs), 0.0, []
    for _ in range(n):
        b += g * (1 + ga); h.append(b); g *= ga * gs
    return h

print("1) Tegangan 1 V di ujung kabel 100 ohm, setiap kali gelombang tiba")
for nama, zs, zb in (("ujung terbuka", 20, 1e9), ("terminasi 100 ohm", 20, 100), ("seri 80 ohm di pengirim", 100, 1e9)):
    print(f"   {nama:<24} " + "  ".join(f"{x:.2f}" for x in gema(zs, 100, zb)))

print("\n2) Perlukah terminasi? (5 ns per meter)")
for nama, m, naik in (("tombol, kabel 2 m", 2, 1000), ("I2C 100 kHz, 0,3 m", 0.3, 300), ("RS-485 250 kbps, 200 m", 200, 500), ("USB 480 Mbps, 0,2 m", 0.2, 0.5), ("jalur memori DDR4, 0,05 m", 0.05, 0.1)):
    bolak = 2 * m * 5
    print(f"   {nama:<26} bolak-balik {bolak:7.1f} ns, tepi {naik:6.1f} ns -> {'PERLU' if bolak > naik / 2 else 'tidak perlu'}")

print("\n3) Mencari kabel putus dari gemanya")
for ns in (120, 415):
    print(f"   gema kembali sesudah {ns} ns -> putus di {ns / 2 / 5:.1f} m")

print("\n4) Anggaran serat ke rumah (GPON: pancar +2 dBm, kepekaan -27 dBm)")
def serat(km, las, konektor, bagi, pancar=2, peka=-27, margin=3):
    hilang = km * 0.35 + las * 0.1 + konektor * 0.4 + (10 * math.log10(bagi) + 2 if bagi > 1 else 0)
    return pancar - hilang, pancar - hilang - peka - margin
for km, bagi in ((5, 32), (15, 32), (15, 64), (22, 64)):
    t, m = serat(km, 6, 4, bagi)
    print(f"   {km:>2} km, dibagi {bagi}: diterima {t:6.1f} dBm, sisa sesudah margin {m:+5.1f} dB {'' if m >= 0 else '<- TIDAK CUKUP'}")

print("\n5) Multimode: batasnya daya atau pelebaran pulsa? (2000 MHz.km)")
for gbps in (1, 10, 25):
    print(f"   {gbps:>2} Gbps: batas dispersi {2000 / (0.7 * gbps * 1000) * 1000:6.0f} m, batas daya {(7 - 3) / 3 * 1000:.0f} m -> {'dispersi' if 2000 / (0.7 * gbps) < 1333 else 'daya'}")`
  },

  output: `1) Tegangan 1 V di ujung kabel 100 ohm, setiap kali gelombang tiba
   ujung terbuka            1.67  0.56  1.30  0.80  1.13  0.91
   terminasi 100 ohm        0.83  0.83  0.83  0.83  0.83  0.83
   seri 80 ohm di pengirim  1.00  1.00  1.00  1.00  1.00  1.00

2) Perlukah terminasi? (5 ns per meter)
   tombol, kabel 2 m          bolak-balik    20.0 ns, tepi 1000.0 ns -> tidak perlu
   I2C 100 kHz, 0,3 m         bolak-balik     3.0 ns, tepi  300.0 ns -> tidak perlu
   RS-485 250 kbps, 200 m     bolak-balik  2000.0 ns, tepi  500.0 ns -> PERLU
   USB 480 Mbps, 0,2 m        bolak-balik     2.0 ns, tepi    0.5 ns -> PERLU
   jalur memori DDR4, 0,05 m  bolak-balik     0.5 ns, tepi    0.1 ns -> PERLU

3) Mencari kabel putus dari gemanya
   gema kembali sesudah 120 ns -> putus di 12.0 m
   gema kembali sesudah 415 ns -> putus di 41.5 m

4) Anggaran serat ke rumah (GPON: pancar +2 dBm, kepekaan -27 dBm)
    5 km, dibagi 32: diterima  -19.0 dBm, sisa sesudah margin  +5.0 dB 
   15 km, dibagi 32: diterima  -22.5 dBm, sisa sesudah margin  +1.5 dB 
   15 km, dibagi 64: diterima  -25.5 dBm, sisa sesudah margin  -1.5 dB <- TIDAK CUKUP
   22 km, dibagi 64: diterima  -28.0 dBm, sisa sesudah margin  -4.0 dB <- TIDAK CUKUP

5) Multimode: batasnya daya atau pelebaran pulsa? (2000 MHz.km)
    1 Gbps: batas dispersi   2857 m, batas daya 1333 m -> daya
   10 Gbps: batas dispersi    286 m, batas daya 1333 m -> dispersi
   25 Gbps: batas dispersi    114 m, batas daya 1333 m -> dispersi`,

  proyek: [
    {
      nama: 'Router MikroTik di Praktikum Jarkom (laporan kelompok)',
      isi: `Di praktikum Jaringan Komputer, router MikroTik kelompokku tersambung ke laptop dengan kabel jaringan pendek. Kabelnya bekerja, lampunya menyala, dan tidak ada yang memikirkan kabelnya lagi.

Sekarang aku bisa menghitung apa yang tersembunyi di sana. Kabel 2 meter berarti bolak-balik 20 nanodetik. Pada Gigabit Ethernet satu simbol lamanya **8 nanodetik**. Jadi walaupun hanya 2 meter, kabel itu sudah "panjang", dan pantulan bisa menimpa simbol berikutnya.

Yang membuatnya tetap bekerja: impedansi 100 ohm dijaga dari chip, konektor, kabel, sampai chip di seberang, dan kedua ujungnya sudah diterminasi di dalam perangkatnya. Karena itu juga aturan "jangan membuka pilinan lebih dari 13 mm saat memasang konektor" bukan soal kerapian. Bagian yang terbuka mengubah impedansinya, dan di situ gemanya lahir.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memasang tiga terminasi di bus RS-485.', kenapa: 'Bebannya terlalu berat, dan sinyalnya mengecil.', benar: 'Tepat dua: di kedua ujung.' },
    { salah: 'Membuat sambungan berbentuk bintang untuk bus cepat.', kenapa: 'Setiap cabang adalah lorong bergema.', benar: 'Satu garis lurus dengan cabang yang sangat pendek.' },
    { salah: 'Memasang konektor serat tanpa dibersihkan.', kenapa: 'Debu 5 mikron menutupi inti 9 mikron.', benar: 'Lap dengan pembersih khusus setiap kali.' },
    { salah: 'Memakai kabel tembaga antar-gedung.', kenapa: 'Beda tegangan tanah dan petir merambat ke kedua gedung.', benar: 'Serat optik, berapa pun jaraknya.' }
  ],

  analogi: `Bayangkan **tali panjang yang ujungnya diikat ke tembok**.

Kamu menghentak ujungnya sekali. Gelombangnya merambat, menabrak tembok, dan **kembali** ke tanganmu. Kalau ujungnya dipegang teman yang ikut melemas mengikuti gerak tali, gelombangnya habis di tangannya. Teman itu adalah **terminasi**.

Kalau kamu menghentak cepat berkali-kali sementara gema lama belum hilang, bentuk talinya kacau. Itulah bit yang saling menimpa.`,

  latihan: [
    'Kabel 50 ohm diberi beban 75 ohm. Berapa persen tegangan yang memantul? Kalau bebannya 25 ohm?',
    'Hitung anggaran serat: 8 km pada 1310 nm, 4 sambungan las, 2 konektor, pemancar −3 dBm, kepekaan −20 dBm.',
    'Berapa lama sinyal menempuh kabel laut 12.000 km, dan kenapa ping-nya tidak bisa di bawah 118 ms?',
    'Buat simulasi bus dengan satu cabang tanpa terminasi, dan tunjukkan pengaruh panjang cabangnya.',
    'Pilih media untuk: kamera di gerbang 80 m, dua gedung berjarak 200 m, sensor di dalam oven 200°C, rak server ke rak server 3 m. Beri alasannya.'
  ],
  kunci: [
    {
      petunjuk: 'Γ = (Zb − Z₀)/(Zb + Z₀).',
      jawab: `75 ohm: 25/125 = **+20%**, kembali searah

25 ohm: −25/75 = **−33%**, kembali terbalik

Beban yang lebih kecil dari Z₀ membuat tegangan di ujungnya turun, dan yang lebih besar membuatnya naik.`
    },
    {
      petunjuk: 'Jumlahkan semua redaman, lalu bandingkan.',
      jawab: `8 × 0,35 = 2,8 dB. Las 4 × 0,1 = 0,4. Konektor 2 × 0,4 = 0,8. Total **4,0 dB**

Diterima: −3 − 4 = −7 dBm. Margin: −7 − (−20) = **13 dB**. Sangat cukup.

Periksa juga batas **atas** penerimanya. Banyak penerima jarak jauh rusak atau salah baca di atas −3 dBm, dan untuk jarak pendek perlu peredam.`
    },
    {
      petunjuk: '5 mikrodetik per kilometer.',
      jawab: `12.000 × 5 = 60.000 µs = **60 ms** sekali jalan. Bolak-balik 120 ms dengan pembulatan itu, atau sekitar 118 ms dengan indeks bias 1,468.

Itu batas fisika: cahaya di dalam kaca berjalan sekitar 204.000 km per detik. Router secepat apa pun tidak bisa mengurangi angka itu. Yang bisa: memendekkan jalur, atau menaruh salinan datanya lebih dekat (CDN).`
    },
    {
      petunjuk: 'Di titik cabang, gelombang melihat dua kabel sejajar: impedansinya setengah.',
      bahasa: 'python',
      kode: `def bus(cabang_ns, naik_ns=2.0, z0=100, dt=0.1, lama=120):
    n = int(lama / dt)
    d = max(1, int(cabang_ns / dt))
    g = (z0 / 2 - z0) / (z0 / 2 + z0)                     # -1/3 di titik cabang
    t = 1 + g
    masuk = [min(1.0, max(0.0, i * dt / naik_ns)) for i in range(n)]
    naik, turun, keluar = [0.0] * n, [0.0] * n, [0.0] * n  # ke ujung cabang, kembali, ke penerima
    for i in range(n):
        balik = turun[i - 2 * d] if i >= 2 * d else 0.0    # ujung terbuka memantulkan utuh
        naik[i] = t * masuk[i] + g * balik
        turun[i] = naik[i]
        keluar[i] = t * masuk[i] + t * balik
    return sum(0.55 < x < 0.8 for x in keluar) * dt, max(keluar)
for c in (0.1, 0.5, 2, 6):
    ragu, hi = bus(c)
    print(f"cabang {c:>3} ns ({c / 5 * 100:4.0f} cm): tertahan di daerah meragukan {ragu:4.1f} ns, puncak {hi:.2f}")`,
      keluaran: `cabang 0.1 ns (   2 cm): tertahan di daerah meragukan  0.5 ns, puncak 1.01
cabang 0.5 ns (  10 cm): tertahan di daerah meragukan  0.5 ns, puncak 1.04
cabang   2 ns (  40 cm): tertahan di daerah meragukan  2.9 ns, puncak 1.11
cabang   6 ns ( 120 cm): tertahan di daerah meragukan 10.9 ns, puncak 1.11`,
      catatan: 'Selama cabangnya jauh lebih pendek daripada waktu naik sinyal, gemanya tenggelam di dalam tepinya. Cabang panjang membuat tegangannya **berhenti** di sekitar dua pertiga selama gemanya pergi dan kembali. Selama itu penerima ragu, dan sedikit derau bisa membuatnya membaca dua tepi.'
    },
    {
      petunjuk: 'Tanyakan jaraknya, gangguannya, dan apakah alatnya butuh daya.',
      jawab: `| Kebutuhan | Media | Alasan |
|---|---|---|
| Kamera gerbang 80 m | Cat 6 dengan PoE | di bawah 100 m, dan dayanya ikut lewat |
| Gedung 200 m | serat | lewat batas tembaga, dan aman dari petir |
| Sensor di oven | kabel khusus berselubung kaca atau PTFE | selubung PVC meleleh pada 80–100°C |
| Rak ke rak 3 m | tembaga DAC | murah, hemat daya, dan 10–100 Gbps cukup di jarak itu |

Kamera di luar ruangan tetap butuh pelindung petir di kedua ujung kabelnya.`
    }
  ]
});

TOPICS.push({
  id: 'komdat-saluran',
  judul: 'Pengodean Saluran: NRZ, Manchester, 4B/5B & PAM',
  kategori: 'komdat',
  tag: ['line coding', 'NRZ', 'NRZI', 'Manchester', 'AMI', '4B/5B', '8b/10b', 'PAM4', 'pengacakan', 'pemulihan jam'],
  ringkas: 'Seribu angka nol berturut-turut adalah garis lurus. Bagaimana penerima menghitung ada berapa? Itulah masalah yang diselesaikan di sini.',

  fungsi: `**Mengubah deretan bit menjadi bentuk tegangan yang bisa dihitung kembali oleh penerima.**

Terpakai di:

- **Ethernet, USB, SATA, HDMI**: masing-masing punya pengodeannya sendiri
- **RFID dan remote inframerah**: Manchester dan kawan-kawannya
- **Hard disk**: masalah yang sama di atas piringan
- **Merancang protokol sendiri** antara dua mikrokontroler`,

  feynman: {
    inti: `Teman mengirim pesan dengan senter: **nyala** berarti 1, **padam** berarti 0. Ia mengirim nol sebanyak dua puluh kali. Yang kamu lihat: gelap. Lama sekali. Itu 19, 20, atau 21 nol?

Kalian berdua punya jam, tetapi jam kalian tidak persis sama. Setelah cukup lama gelap, hitunganmu meleset.

Solusinya: pastikan senternya **sering berubah**. Setiap perubahan membuatmu bisa menyetel ulang jam. Ada beberapa cara:

- **Manchester**: setiap bit pasti berisi satu perubahan. Aman, tetapi senternya harus berkedip dua kali lebih cepat.
- **4B/5B**: ganti setiap 4 bit dengan 5 bit yang sudah dipilih supaya tidak pernah banyak nol berurutan.
- **Pengacakan**: campur datanya dengan deret acak yang diketahui kedua pihak. Hampir tidak mungkin ada nol yang panjang.`,
    istilah: [
      { awam: 'bentuk tegangan untuk setiap bit', teknis: 'kode saluran (line code)' },
      { awam: 'penerima menyetel jamnya dari perubahan', teknis: 'pemulihan jam (clock recovery)' },
      { awam: 'rata-rata tegangannya nol', teknis: 'seimbang DC' },
      { awam: 'banyaknya perubahan bentuk per detik', teknis: 'baud' },
      { awam: 'empat tingkat tegangan, dua bit sekaligus', teknis: 'PAM4' }
    ],
    uji: [
      'Kenapa rata-rata tegangan yang tidak nol menjadi masalah kalau ada trafo di jalurnya?',
      'Apa bedanya baud dan bit per detik?',
      'Kenapa PAM4 lebih cepat, tetapi lebih rapuh?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menggambar beberapa kode saluran, menghitung kebutuhan lajunya, dan memilih yang cocok.',
    alat: ['Kertas kotak', 'Python', 'Opsional: penganalisis logika'],
    langkah: [
      { judul: 'Ambil satu deret bit', isi: 'Misalnya 1 0 0 0 0 1 1 0.' },
      { judul: 'Gambar NRZ, NRZI, dan Manchester', isi: 'Satu di bawah yang lain, dengan garis bit yang sama.' },
      { judul: 'Tandai perubahannya', isi: 'Hitung jarak terjauh tanpa perubahan.' },
      { judul: 'Hitung baud-nya', isi: 'Banyak bentuk per detik, dibanding bit per detik.' },
      { judul: 'Uji dengan jam meleset', isi: 'Berapa persen jamnya boleh berbeda sebelum salah hitung?' }
    ],
    cek: [
      'Ada jaminan perubahan paling lama setiap sekian bit',
      'Rata-rata tegangannya mendekati nol kalau jalurnya lewat trafo atau kapasitor',
      'Penerima bisa menemukan awal byte'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: tiga kode dalam tiga baris',

  konsep: `
**Yang dicari dari sebuah kode saluran**

1. Cukup banyak perubahan untuk menyetel jam
2. Rata-rata nol, supaya bisa lewat trafo dan kapasitor
3. Tidak boros lebar pita
4. Bisa mendeteksi kesalahan, kalau memungkinkan

**Perbandingan**

| Kode | Aturan | Baud per bit | Jam | DC |
|---|---|---|---|---|
| NRZ-L | 1 tinggi, 0 rendah | 1 | buruk | buruk |
| NRZI | 1 berubah, 0 tetap | 1 | buruk untuk nol | sedang |
| Manchester | 0 turun, 1 naik di tengah bit | **2** | selalu | nol |
| AMI | 0 nol, 1 bergantian +/− | 1 | buruk untuk nol | nol |
| 4B/5B + NRZI | 4 bit menjadi 5 | 1,25 | baik | sedang |
| 8b/10b | 8 bit menjadi 10 | 1,25 | baik | nol |
| 64b/66b | pengacakan + 2 bit | 1,03 | baik (peluang) | hampir nol |
| PAM4 | 2 bit, 4 tingkat | **0,5** | dengan pengacakan | hampir nol |

**Di mana dipakai**

| Sambungan | Kode |
|---|---|
| Ethernet 10 Mbps | Manchester |
| Ethernet 100 Mbps | 4B/5B dan tiga tingkat |
| Gigabit Ethernet tembaga | PAM5 di empat pasang kabel |
| USB 2.0 | NRZI + sisipan bit |
| PCIe 1–2, SATA | 8b/10b |
| PCIe 3–5 | 128b/130b |
| PCIe 6, Ethernet 400G | PAM4 |

**Harga PAM4**: jarak antar-tingkat tinggal sepertiga. SNR yang dibutuhkan naik 9,5 dB. Karena itu PAM4 selalu ditemani koreksi galat.

**Sisipan bit** (USB): setelah enam angka 1 berturut-turut, sisipkan satu 0. Penerima membuangnya. Caranya sama dengan HDLC, tetapi untuk tujuan yang berbeda: jam, bukan batas bingkai.

**Pengacak** memakai LFSR yang sama dari Sistem Digital. Penerima menjalankan LFSR kembar dan meng-XOR-kannya kembali.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def nrzi(bit, awal=-1):
    h, v = [], awal
    for b in bit:
        v = -v if b else v                 # 1 = berubah, 0 = diam
        h += [v, v]
    return h

def manchester(bit):
    return [x for b in bit for x in ((-1, 1) if b else (1, -1))]      # selalu ada perubahan di tengah

def ami(bit):
    h, tanda = [], -1
    for b in bit:
        tanda = -tanda if b else tanda
        h += [tanda * b] * 2
    return h`,
      penjelasan: `
Setiap bit ditulis sebagai **dua** setengah-bit, supaya Manchester bisa digambar di samping yang lain.

NRZI punya satu kelebihan yang tidak langsung terlihat: ia hanya peduli pada **perubahan**. Kalau kedua kabelnya terbalik saat dipasang, NRZ membaca semuanya terbalik, sedangkan NRZI tetap benar.

AMI bisa mendeteksi sebagian kesalahan tanpa bit tambahan. Dua pulsa positif berturut-turut tidak mungkin terjadi, jadi kalau muncul, pasti ada yang rusak di jalan.
`
    }
  ],

  kode: {
    python: String.raw`# Menggambar kode saluran, jam yang meleset, 4B/5B, pengacakan, dan PAM4
import math
import random

def nrz(b): return [x for i in b for x in ((1, 1) if i else (-1, -1))]
def nrzi(b):
    h, v = [], -1
    for i in b: v = -v if i else v; h += [v, v]
    return h
def manchester(b): return [x for i in b for x in ((-1, 1) if i else (1, -1))]
def ami(b):
    h, t = [], -1
    for i in b: t = -t if i else t; h += [t * i] * 2
    return h
def gambar(s): return "".join("▔" if x > 0 else "▁" if x < 0 else "─" for x in s)
def diam(s):
    p = n = 1
    for a, b in zip(s, s[1:]): n = n + 1 if a == b else 1; p = max(p, n)
    return p / 2

bit = [1, 0, 0, 0, 0, 0, 1, 1, 0, 1]
print("1) Bit:       ", " ".join(map(str, bit)))
for nama, f in (("NRZ", nrz), ("NRZI", nrzi), ("Manchester", manchester), ("AMI", ami)):
    s = f(bit)
    print(f"   {nama:<11} {gambar(s)}  diam terlama {diam(s)} bit, rata-rata {sum(s) / len(s):+.2f}")

print("\n2) Seberapa lama boleh diam kalau jam kedua pihak berbeda?")
for beda in (0.02, 0.001, 0.0001):
    print(f"   beda jam {beda:.2%}: salah hitung sesudah {0.5 / beda:,.0f} bit tanpa perubahan")

TABEL = dict(zip(range(16), "11110 01001 10100 10101 01010 01011 01110 01111 10010 10011 10110 10111 11010 11011 11100 11101".split()))
def b45(b): return [int(x) for i in range(0, len(b), 4) for x in TABEL[int("".join(map(str, b[i:i + 4])), 2)]]
def acak(b, s=0b1011101):
    h = []
    for i in b:
        k = (s >> 6 ^ s >> 5) & 1
        s = (s << 1 | k) & 127
        h.append(i ^ k)
    return h
random.seed(2)
nol = [0] * 400
campur = [int(random.random() < 0.5) for _ in range(400)]
print("\n3) Diam terlama (bit data) untuk 400 nol berturut-turut dan untuk data acak")
for nama, f in (("NRZI saja", nrzi), ("4B/5B lalu NRZI", lambda b: nrzi(b45(b))), ("diacak lalu NRZ", lambda b: nrz(acak(b)))):
    print(f"   {nama:<17} nol: {diam(f(nol)):>5.0f}   acak: {diam(f(campur)):.0f}")
print("   dibuka kembali sama dengan aslinya:", acak(acak(campur)) == campur)

print("\n4) Dua tingkat melawan empat tingkat, tegangan tertinggi sama (1 V)")
Q = lambda x: 0.5 * math.erfc(x / math.sqrt(2))
for derau in (0.05, 0.1, 0.2):
    print(f"   derau {derau} V: NRZ BER {Q(1 / derau):.1e}   PAM4 BER {0.75 * Q(1 / 3 / derau):.1e}")
print(f"   jarak antar-tingkat sepertiga = {20 * math.log10(3):.1f} dB lebih menuntut")

print("\n5) Baud yang dibutuhkan untuk 1 Gbps")
for nama, k in (("Manchester", 2), ("8b/10b", 1.25), ("64b/66b", 66 / 64), ("PAM4 + 64b/66b", 66 / 128)):
    print(f"   {nama:<15} {k * 1000:6.0f} juta simbol per detik")`
  },

  output: `1) Bit:        1 0 0 0 0 0 1 1 0 1
   NRZ         ▔▔▁▁▁▁▁▁▁▁▁▁▔▔▔▔▁▁▔▔  diam terlama 5.0 bit, rata-rata -0.20
   NRZI        ▔▔▔▔▔▔▔▔▔▔▔▔▁▁▔▔▔▔▁▁  diam terlama 6.0 bit, rata-rata +0.60
   Manchester  ▁▔▔▁▔▁▔▁▔▁▔▁▁▔▁▔▔▁▁▔  diam terlama 1.0 bit, rata-rata +0.00
   AMI         ▔▔──────────▁▁▔▔──▁▁  diam terlama 5.0 bit, rata-rata +0.00

2) Seberapa lama boleh diam kalau jam kedua pihak berbeda?
   beda jam 2.00%: salah hitung sesudah 25 bit tanpa perubahan
   beda jam 0.10%: salah hitung sesudah 500 bit tanpa perubahan
   beda jam 0.01%: salah hitung sesudah 5,000 bit tanpa perubahan

3) Diam terlama (bit data) untuk 400 nol berturut-turut dan untuk data acak
   NRZI saja         nol:   400   acak: 7
   4B/5B lalu NRZI   nol:     2   acak: 4
   diacak lalu NRZ   nol:     7   acak: 10
   dibuka kembali sama dengan aslinya: True

4) Dua tingkat melawan empat tingkat, tegangan tertinggi sama (1 V)
   derau 0.05 V: NRZ BER 2.8e-89   PAM4 BER 9.8e-12
   derau 0.1 V: NRZ BER 7.6e-24   PAM4 BER 3.2e-04
   derau 0.2 V: NRZ BER 2.9e-07   PAM4 BER 3.6e-02
   jarak antar-tingkat sepertiga = 9.5 dB lebih menuntut

5) Baud yang dibutuhkan untuk 1 Gbps
   Manchester        2000 juta simbol per detik
   8b/10b            1250 juta simbol per detik
   64b/66b           1031 juta simbol per detik
   PAM4 + 64b/66b     516 juta simbol per detik`,

  proyek: [
    {
      nama: 'Remote inframerah di rumah (percobaan untuk catatan ini)',
      isi: `Remote TV memakai protokol NEC. Aku menuliskan aturannya dari dokumentasi, lalu menghitungnya sendiri.

Bit 0: menyala 562 µs, padam 562 µs. Bit 1: menyala 562 µs, padam **1.687 µs**. Jadi yang membedakan bukan terang atau gelap, melainkan **jarak** antar-kilatan. Setiap bit pasti punya satu kilatan, sehingga penerimanya selalu bisa menyetel jam. Itu ide yang sama dengan Manchester.

Lalu alamat dan perintahnya dikirim **dua kali**, yang kedua dibalik semua bitnya. Kupikir itu hanya untuk memeriksa kesalahan. Ternyata ada gunanya yang lain: jumlah 0 dan 1 di setiap pesan menjadi **selalu sama**, sehingga setiap pesan lamanya persis sama, 67,5 milidetik, tombol apa pun yang ditekan.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengira baud sama dengan bit per detik.', kenapa: 'Manchester butuh 2 baud per bit, PAM4 hanya setengah.', benar: 'Sebutkan selalu mana yang dimaksud.' },
    { salah: 'Memakai NRZ polos lewat trafo atau kapasitor.', kenapa: 'Deretan angka yang sama panjang tergeser perlahan ke nol dan salah dibaca.', benar: 'Pakai kode yang seimbang DC.' },
    { salah: 'Mengira pengacakan itu enkripsi.', kenapa: 'Deretnya diketahui umum.', benar: 'Enkripsi dikerjakan terpisah.' },
    { salah: 'Membuat protokol sendiri tanpa jaminan perubahan.', kenapa: 'Bekerja saat diuji, gagal saat datanya kebetulan nol semua.', benar: 'Manchester, sisipan bit, atau kirim jamnya di kabel terpisah.' }
  ],

  analogi: `Bayangkan **dua penabuh gendang di seberang lembah** yang bersandi dengan ketukan.

"Diam berarti nol" berbahaya: setelah sepuluh hitungan diam, keduanya tidak yakin lagi ada di hitungan ke berapa.

Maka mereka sepakat: **setiap hitungan harus ada bunyi**. Tung-tak berarti satu, tak-tung berarti nol. Tangannya dua kali lebih lelah (baud dua kali), tetapi keduanya tidak pernah kehilangan irama. Itulah Manchester.`,

  latihan: [
    'Gambarkan 0 1 1 0 1 0 0 dalam NRZI (mulai rendah) dan Manchester (0 turun, 1 naik).',
    'PCIe 3.0 memakai 128b/130b pada 8 GT/s per jalur. Berapa GB/s untuk 4 jalur? Bandingkan dengan 8b/10b pada laju yang sama.',
    'Jam penerima meleset 100 ppm. Berapa bit boleh berlalu tanpa perubahan sebelum salah hitung? Apa artinya untuk 4B/5B?',
    'Tulis pemulih jam sederhana: penerima 8 cuplikan per bit yang menyesuaikan diri setiap ada perubahan. Uji dengan jam meleset 2%.',
    'Rancang kode saluran untuk dua mikrokontroler lewat satu kabel dan optocoupler lambat (tepi 20 µs), dengan kebutuhan 5 kbps.'
  ],
  kunci: [
    {
      petunjuk: 'NRZI: berubah setiap ada 1. Manchester: lihat arah di tengah bit.',
      jawab: `**NRZI** (mulai rendah): 0 tetap rendah, 1 naik ke tinggi, 1 turun ke rendah, 0 rendah, 1 tinggi, 0 tinggi, 0 tinggi

\`▁▁ ▔▔ ▁▁ ▁▁ ▔▔ ▔▔ ▔▔\`

**Manchester**: \`▔▁ ▁▔ ▁▔ ▔▁ ▁▔ ▔▁ ▔▁\`

Perhatikan bahwa di antara dua bit yang sama, Manchester juga berubah di **batas** bitnya. Penerima harus tahu mana perubahan tengah dan mana perubahan batas, dan itu gunanya pembukaan (preamble).`
    },
    {
      petunjuk: 'Laju × banyak jalur × perbandingan kode ÷ 8.',
      jawab: `8 × 4 × 128/130 / 8 = **3,94 GB/s**

Dengan 8b/10b: 8 × 4 × 0,8 / 8 = 3,2 GB/s

Mengganti kodenya saja menambah 23% tanpa menaikkan frekuensi. Itu alasan perpindahannya terjadi di generasi ketiga.`
    },
    {
      petunjuk: 'Batasnya setengah bit.',
      jawab: `0,5 / 0,0001 = **5.000 bit**

4B/5B menjamin perubahan paling lama setiap beberapa bit, jadi jauh dari batas itu. Jaminan seketat itu bukan karena jamnya buruk, melainkan karena rangkaian pemulih jam bekerja lebih tenang kalau sering diberi petunjuk, dan supaya kesalahan tidak menumpuk.`
    },
    {
      petunjuk: 'Simpan pencacah fase. Setiap ada perubahan, geser sedikit supaya perubahan jatuh di batas bit.',
      bahasa: 'python',
      kode: `import random
random.seed(6)
def kirim(bit, per=8, meleset=0.0):
    n = int(len(bit) * per / (1 + meleset))
    return [bit[min(int(i * (1 + meleset) / per), len(bit) - 1)] for i in range(n)]
def terima(x, per=8, sesuaikan=True):
    fase, h, lama = 0, [], x[0]
    for v in x:
        if v != lama and sesuaikan:              # seharusnya perubahan terjadi saat fase 0
            geser = fase if fase < per / 2 else fase - per
            fase -= max(-1, min(1, geser))
        lama = v
        if int(fase) == per // 2: h.append(v)
        fase = (fase + 1) % per
    return h
def cocok(a, b):
    n = min(len(a), len(b))
    return next((i for i in range(n) if a[i] != b[i]), n)
bit = [1, 0] * 4 + [int(random.random() < 0.5) for _ in range(500)]
for nama, s in (("tanpa menyesuaikan", False), ("menyesuaikan diri", True)):
    print(f"{nama:<19}: benar sampai bit ke-{cocok(bit, terima(kirim(bit, meleset=0.02), sesuaikan=s))} dari {len(bit)}")`,
      keluaran: `tanpa menyesuaikan : benar sampai bit ke-26 dari 508
menyesuaikan diri  : benar sampai bit ke-508 dari 508`,
      catatan: 'Geserannya dibatasi satu cuplikan per perubahan. Kalau langsung digeser penuh, satu lonjakan derau bisa mengacaukan jamnya. Rangkaian sungguhan (PLL) memakai gagasan yang sama: menyesuaikan perlahan.'
    },
    {
      petunjuk: 'Tepi 20 µs membatasi seberapa pendek pulsanya.',
      jawab: `Pulsa terpendek yang aman: sekitar 3 kali waktu tepi = 60 µs.

**Manchester** pada 5 kbps: satu bit 200 µs, setengahnya 100 µs. Lebih besar dari 60: **cukup**, dengan sisa.

Rancangannya:

- Pembukaan 8 bit bergantian, supaya penerima mengenali jamnya
- Satu pola yang melanggar aturan Manchester sebagai tanda awal
- Data, lalu CRC-8

Kelebihan lainnya: rata-ratanya nol, sehingga LED optocouplernya tidak terus menyala, dan nyala serta padam yang tidak simetris bisa diukur lalu dikoreksi. NRZ 5 kbps juga muat, tetapi deretan nol yang panjang akan membuatnya kehilangan hitungan.`
    }
  ]
});

TOPICS.push({
  id: 'komdat-modulasi',
  judul: 'Modulasi: ASK, FSK, PSK, QAM & OFDM',
  kategori: 'komdat',
  tag: ['modulasi', 'ASK', 'FSK', 'PSK', 'QAM', 'konstelasi', 'OFDM', 'cyclic prefix', 'efisiensi spektrum', 'Gray'],
  ringkas: 'Radio tidak bisa mengirim angka 0 dan 1. Ia hanya bisa mengirim gelombang. Modulasi adalah cara menitipkan bit di dalamnya.',

  fungsi: `**Menumpangkan data ke gelombang radio, cahaya, atau suara.**

Terpakai di:

- **Wi-Fi, 4G, 5G**: QAM di atas OFDM
- **Bluetooth, LoRa, RFID**: FSK dan kerabatnya
- **Modem kabel dan serat jarak jauh**
- **Radio FM dan AM**: nenek moyangnya`,

  feynman: {
    inti: `Kamu punya satu gelombang yang bergetar terus. Untuk menitipkan pesan, ada tiga hal yang bisa diubah: **tinggi**-nya (ASK), **cepat**-nya getaran (FSK), atau **posisi awal**-nya (PSK).

Bayangkan jarum jam yang berputar. **Panjang** jarumnya adalah tinggi gelombang, dan **arah** jarumnya adalah posisi awal. Kalau keduanya dipakai sekaligus, kamu punya banyak titik di atas permukaan jam. Setiap titik mewakili sekelompok bit. Itulah **QAM**.

16 titik = 4 bit sekali kirim. 256 titik = 8 bit. 1.024 titik = 10 bit.

Lalu kenapa tidak sejuta titik? Karena titiknya menjadi sangat berdekatan. Derau kecil sudah menggeser satu titik menjadi tetangganya. Karena itu ponselmu **mengubah-ubah** kerapatannya: rapat di dekat pemancar, renggang di pinggiran.`,
    istilah: [
      { awam: 'mengubah tinggi, cepat, atau posisi awal', teknis: 'ASK, FSK, PSK' },
      { awam: 'peta semua titik', teknis: 'konstelasi' },
      { awam: 'tinggi dan posisi awal sekaligus', teknis: 'QAM' },
      { awam: 'dibagi ke ratusan gelombang pelan', teknis: 'OFDM' },
      { awam: 'salinan ekor di depan simbol', teknis: 'cyclic prefix' }
    ],
    uji: [
      'Kenapa titik yang bertetangga sebaiknya hanya berbeda satu bit?',
      'Kenapa radio murah lebih suka FSK daripada QAM?',
      'Masalah apa yang diselesaikan OFDM, yang tidak bisa diselesaikan dengan menaikkan daya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menggambar konstelasi, menghitung laju dari baud dan jumlah titik, dan memilih modulasi menurut SNR.',
    alat: ['Kertas', 'Python', 'Opsional: penerima SDR murah'],
    langkah: [
      { judul: 'Pilih jumlah titik', isi: 'M titik memberi log2(M) bit per simbol.' },
      { judul: 'Hitung lajunya', isi: 'baud × bit per simbol × laju kode.' },
      { judul: 'Beri nama titiknya dengan kode Gray', isi: 'Tetangga hanya berbeda satu bit.' },
      { judul: 'Hitung SNR yang dibutuhkan', isi: 'Naik sekitar 3 dB untuk setiap bit tambahan.' },
      { judul: 'Lihat Wi-Fi-mu', isi: 'Di laptop, periksa laju sambungan saat dekat dan saat jauh. Yang berubah adalah modulasinya.' }
    ],
    cek: [
      'Laju yang dihitung dari baud cocok dengan yang tertulis di alat',
      'SNR terburuk masih memenuhi modulasi yang dipilih',
      'Ada modulasi cadangan yang lebih renggang'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: dari empat bit menjadi satu titik',

  konsep: `
**Perbandingan**

| Modulasi | Bit per simbol | SNR kira-kira untuk BER 10⁻⁵ | Dipakai |
|---|---|---|---|
| OOK/ASK | 1 | 14 dB | RFID, remote 433 MHz |
| FSK | 1 | 13 dB | Bluetooth, telemetri |
| BPSK | 1 | 10 dB | GPS, pinggiran jangkauan |
| QPSK | 2 | 13 dB | satelit, 4G |
| 16-QAM | 4 | 20 dB | 4G, Wi-Fi |
| 64-QAM | 6 | 26 dB | Wi-Fi, TV kabel |
| 256-QAM | 8 | 32 dB | Wi-Fi 5, 5G |
| 1024-QAM | 10 | 38 dB | Wi-Fi 6, dekat sekali |

**Kenapa FSK disukai alat murah**: tinggi gelombangnya tetap, sehingga penguatnya boleh sederhana dan dipakai penuh. QAM butuh penguat yang sangat linear, yang boros listrik.

**Kode Gray**: derau hampir selalu menggeser ke titik **sebelah**. Kalau tetangga hanya berbeda satu bit, satu kesalahan simbol hanya merusak satu bit.

**Masalah jalur ganda**

Gelombang radio sampai lewat beberapa jalan: langsung, memantul dari dinding, memantul dari lemari. Salinannya terlambat 50–500 ns dan menimpa simbol berikutnya.

**OFDM**: daripada satu pembawa yang sangat cepat, pakai ratusan pembawa yang **pelan**. Simbolnya menjadi panjang (12,8 µs di Wi-Fi 6), sehingga gema 0,5 µs hanya mengenai ujungnya. Lalu ekor simbol disalin ke depannya (**cyclic prefix**) sebagai bantalan, sehingga gemanya hanya mengenai bantalan itu.

Semuanya dihitung dengan **FFT**. Itulah alasan OFDM baru terpakai luas setelah chip cukup cepat.

**Laju Wi-Fi 6** (80 MHz, satu antena): 980 pembawa × 10 bit × 5/6 ÷ 13,6 µs = **600 Mbps**.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`GRAY = {(0, 0): -3, (0, 1): -1, (1, 1): 1, (1, 0): 3}
BALIK = {v: k for k, v in GRAY.items()}

def ke_titik(b):                                   # 4 bit -> satu bilangan kompleks
    return complex(GRAY[b[0], b[1]], GRAY[b[2], b[3]])

def ke_bit(z):                                     # titik terdekat -> 4 bit
    dekat = lambda x: min(BALIK, key=lambda v: abs(v - x))
    return BALIK[dekat(z.real)] + BALIK[dekat(z.imag)]`,
      penjelasan: `
Satu bilangan kompleks menyimpan tinggi dan posisi awal sekaligus. Bagian nyata mengatur gelombang kosinus, dan bagian khayal mengatur gelombang sinus. Keduanya bisa dipisahkan lagi di penerima karena saling tegak lurus.

Karena itu 16-QAM bisa diurai menjadi **dua** masalah 4 tingkat yang terpisah. \`ke_bit\` tidak perlu membandingkan dengan 16 titik, cukup 4 dan 4.

Urutan di \`GRAY\` adalah 00, 01, 11, 10. Tetangganya selalu berbeda satu bit. Kalau ditulis urut biasa (00, 01, 10, 11), pergeseran dari 01 ke 10 merusak dua bit.
`
    }
  ],

  kode: {
    python: String.raw`# 16-QAM dengan derau, pengaruh kode Gray, modulasi adaptif, dan OFDM melawan gema
import cmath
import math
import random
random.seed(10)

def pam(M, gray=True):
    n = int(math.log2(M))
    urut = [i ^ (i >> 1) if gray else i for i in range(M)]
    return {tuple(u >> k & 1 for k in range(n - 1, -1, -1)): 2 * i - (M - 1) for i, u in enumerate(urut)}
def uji(M, snr_db, n=6000, gray=True):
    sisi = int(math.sqrt(M)); g = pam(sisi, gray); balik = {v: k for k, v in g.items()}
    k = int(math.log2(sisi)); daya = 2 * sum(v * v for v in g.values()) / sisi
    s = math.sqrt(daya / 10 ** (snr_db / 10) / 2)
    salah = 0
    for _ in range(n):
        for _ in range(2):
            b = tuple(random.getrandbits(1) for _ in range(k))
            y = g[b] + random.gauss(0, s)
            t = max(-(sisi - 1), min(sisi - 1, 2 * round((y + sisi - 1) / 2) - (sisi - 1)))
            salah += sum(p != q for p, q in zip(b, balik[t]))
    return salah / (n * 2 * k)

print("1) Laju galat bit menurut SNR")
print("   SNR      4-QAM     16-QAM    64-QAM    256-QAM")
for snr in (10, 16, 22, 28):
    print(f"   {snr} dB  " + "  ".join(f"{uji(M, snr):8.4f}" for M in (4, 16, 64, 256)))
print(f"   16-QAM pada 14 dB: kode Gray {uji(16, 14, 40000):.4f}, urut biasa {uji(16, 14, 40000, False):.4f}")

print("\n2) Modulasi adaptif: ponsel yang menjauh (20 MHz, laju kode 3/4)")
for jarak in (50, 200, 500, 1000, 2000):
    snr = 45 - 35 * math.log10(jarak / 50) * 0.75
    M = next((m for m, s in ((256, 32), (64, 26), (16, 20), (4, 13)) if snr >= s), None)
    print(f"   {jarak:>5} m: SNR {snr:4.0f} dB -> " + (f"{M}-QAM, {20 * math.log2(M) * 0.75:.0f} Mbps" if M else "putus"))

def dft(x, balik=False):
    N, t = len(x), 1 if balik else -1
    h = [sum(x[n] * cmath.exp(t * 2j * math.pi * k * n / N) for n in range(N)) for k in range(N)]
    return [v / N for v in h] if balik else h
print("\n3) OFDM 64 pembawa, gema 80% terlambat 12 cuplikan")
def ofdm(awalan, simbol=20, N=64, gema=(0.8, 12)):
    kirim, asli = [], []
    for _ in range(simbol):
        X = [random.choice((1+1j, 1-1j, -1+1j, -1-1j)) for _ in range(N)]
        x = dft(X, True); asli.append(X)
        kirim += x[N - awalan:] + x if awalan else x
    y = [v + (gema[0] * kirim[i - gema[1]] if i >= gema[1] else 0) for i, v in enumerate(kirim)]
    H = [1 + gema[0] * cmath.exp(-2j * math.pi * k * gema[1] / N) for k in range(N)]
    salah, L = 0, N + awalan
    for s in range(simbol):
        Y = dft(y[s * L + awalan:(s + 1) * L])
        for k in range(N):
            z = Y[k] / H[k]
            salah += ((z.real > 0) != (asli[s][k].real > 0)) + ((z.imag > 0) != (asli[s][k].imag > 0))
    return salah, simbol * N * 2
for a in (0, 6, 16):
    s, n = ofdm(a)
    print(f"   awalan {a:>2} cuplikan: {s:>3} dari {n} bit salah")`
  },

  output: `1) Laju galat bit menurut SNR
   SNR      4-QAM     16-QAM    64-QAM    256-QAM
   10 dB    0.0003    0.0587    0.1514    0.2370
   16 dB    0.0000    0.0018    0.0482    0.1232
   22 dB    0.0000    0.0000    0.0015    0.0412
   28 dB    0.0000    0.0000    0.0000    0.0013
   16-QAM pada 14 dB: kode Gray 0.0092, urut biasa 0.0128

2) Modulasi adaptif: ponsel yang menjauh (20 MHz, laju kode 3/4)
      50 m: SNR   45 dB -> 256-QAM, 120 Mbps
     200 m: SNR   29 dB -> 64-QAM, 90 Mbps
     500 m: SNR   19 dB -> 4-QAM, 30 Mbps
    1000 m: SNR   11 dB -> putus
    2000 m: SNR    3 dB -> putus

3) OFDM 64 pembawa, gema 80% terlambat 12 cuplikan
   awalan  0 cuplikan: 115 dari 2560 bit salah
   awalan  6 cuplikan:  89 dari 2560 bit salah
   awalan 16 cuplikan:   0 dari 2560 bit salah`,

  proyek: [
    {
      nama: 'Wi-Fi laptopku yang melambat di kamar (percobaan untuk catatan ini)',
      isi: `Kartu Wi-Fi yang umum di laptop bisa memakai **1024-QAM** pada kanal 80 MHz. Aku menghitung apa yang terjadi saat melewati tembok.

Di samping router, SNR-nya sekitar 45 dB. Semua modulasi sanggup. Dua tembok bata memakan sekitar 16 dB, dan jaraknya 8 dB lagi. Sisanya 21 dB. Pada SNR itu yang sanggup hanya **16-QAM**: 4 bit per simbol, bukan 10. Lajunya turun menjadi 40% **tanpa** ada yang rusak, dan indikator Wi-Fi-nya masih menunjukkan sinyal yang cukup.

Itu menjelaskan kenapa mendekat dua langkah kadang terasa sangat berbeda. Modulasinya berpindah satu tingkat, bukan berubah sedikit demi sedikit. Dan itu menjelaskan kenapa menambah satu titik akses di dekat kamar lebih berguna daripada membeli router yang lebih "kencang".`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengira 256-QAM selalu lebih baik.', kenapa: 'Di SNR rendah hampir semua simbolnya salah.', benar: 'Pilih menurut SNR, dan biarkan berubah otomatis.' },
    { salah: 'Menamai titik dengan urutan biner biasa.', kenapa: 'Satu kesalahan simbol merusak dua bit atau lebih.', benar: 'Pakai kode Gray.' },
    { salah: 'Memakai penguat murah untuk QAM.', kenapa: 'Titik terluar tergencet dan bercampur dengan tetangganya.', benar: 'Kurangi dayanya dari titik jenuh, atau pakai FSK.' },
    { salah: 'Membandingkan modulasi tanpa menyamakan daya rata-ratanya.', kenapa: 'Konstelasi besar tampak hebat karena titik luarnya kuat.', benar: 'Bandingkan pada Eb/N0 yang sama.' }
  ],

  analogi: `Bayangkan **lapangan dengan titik-titik kapur**, dan temanmu di menara melihatmu berdiri di salah satunya.

Dengan 4 titik di pojok lapangan, ia tidak pernah salah, bahkan saat berkabut. Setiap kali kamu berpindah, ia mendapat 2 bit.

Dengan 256 titik yang rapat, setiap perpindahan bernilai 8 bit. Tetapi saat kabut turun, ia tidak yakin kamu berdiri di titik yang mana. Maka kalian sepakat: kalau berkabut, pakai yang 4 titik saja.`,

  latihan: [
    'Radio 1 Mbaud memakai 64-QAM dengan laju kode 2/3. Berapa laju datanya?',
    'Kenapa GPS memakai BPSK yang lambat, bukan QAM?',
    'Simbol OFDM 3,2 µs dengan bantalan 0,8 µs. Berapa persen waktunya terbuang, dan berapa jauh selisih jalur pantulan yang masih aman?',
    'Buat simulasi FSK: kirim bit sebagai dua nada, lalu deteksi dengan korelasi. Uji dengan derau yang lebih besar daripada sinyalnya.',
    'Dua alat rumah memakai 433 MHz ASK dan 2,4 GHz FSK. Bandingkan jangkauan, ketahanan terhadap gangguan, dan harganya.'
  ],
  kunci: [
    {
      petunjuk: 'Baud × bit per simbol × laju kode.',
      jawab: `64 titik = 6 bit. 1 juta × 6 × 2/3 = **4 Mbps**

Sepertiga bitnya dipakai untuk memperbaiki kesalahan. Tanpa itu lajunya 6 Mbps di atas kertas, tetapi butuh SNR 5–6 dB lebih tinggi.`
    },
    {
      petunjuk: 'Seberapa kuat sinyal GPS saat tiba di ponselmu?',
      jawab: `Sekitar −130 dBm, **di bawah** lantai derau. SNR-nya negatif. Hanya modulasi paling tahan yang bertahan, ditambah penyebaran: setiap bit dikirim sebagai 20.460 potongan yang dijumlahkan penerima.

Datanya memang hanya 50 bit per detik. Cukup, karena isinya hanya jam dan letak satelit. Yang dicari GPS bukan laju, melainkan ketepatan waktu.`
    },
    {
      petunjuk: 'Bagian yang terbuang dibanding keseluruhan, lalu kalikan bantalan dengan kecepatan cahaya.',
      jawab: `0,8 / 4,0 = **20%**

0,8 µs × 300 m/µs = **240 meter** selisih jalur

Cukup untuk rumah dan kantor. Untuk 4G di kota, bantalannya 4,7 µs (1,4 km), dan ada pilihan 16,7 µs untuk daerah berbukit.`
    },
    {
      petunjuk: 'Kalikan sinyal yang datang dengan kedua nada, jumlahkan, dan pilih yang terbesar.',
      bahasa: 'python',
      kode: `import math
import random
random.seed(5)
N, f0, f1 = 200, 8, 13                              # cuplikan per bit, putaran per bit
def nada(f): return [math.sin(2 * math.pi * f * i / N) for i in range(N)]
S0, S1 = nada(f0), nada(f1)
C0 = [math.cos(2 * math.pi * f0 * i / N) for i in range(N)]
C1 = [math.cos(2 * math.pi * f1 * i / N) for i in range(N)]
def energi(x, s, c):
    a, b = sum(p * q for p, q in zip(x, s)), sum(p * q for p, q in zip(x, c))
    return a * a + b * b                              # tidak perlu tahu posisi awalnya
def ber(derau, bit=1500):
    salah = 0
    for _ in range(bit):
        b, fase = random.getrandbits(1), random.uniform(0, 2 * math.pi)
        f = f1 if b else f0
        x = [math.sin(2 * math.pi * f * i / N + fase) + random.gauss(0, derau) for i in range(N)]
        salah += (energi(x, S1, C1) > energi(x, S0, C0)) != b
    return salah / bit
for d in (1, 3, 5):
    print(f"derau {d} kali puncak sinyal (SNR {10 * math.log10(0.5 / d ** 2):+.0f} dB): BER {ber(d):.3f}")`,
      keluaran: `derau 1 kali puncak sinyal (SNR -3 dB): BER 0.000
derau 3 kali puncak sinyal (SNR -13 dB): BER 0.034
derau 5 kali puncak sinyal (SNR -17 dB): BER 0.175`,
      catatan: 'Pada SNR −13 dB sinyalnya sama sekali tidak terlihat mata, dan 97 dari 100 bitnya masih benar. Menjumlahkan 200 cuplikan mengumpulkan sinyalnya, sedangkan deraunya saling menghapus. Itulah cara GPS dan LoRa bekerja.'
    },
    {
      petunjuk: 'Nilai tiga hal: jangkauan, gangguan, dan apa yang dibayar.',
      jawab: `| | 433 MHz ASK | 2,4 GHz FSK |
|---|---|---|
| Menembus dinding | lebih baik | lebih buruk |
| Gangguan | mudah: apa pun yang memancar terbaca sebagai 1 | lebih tahan, bisa berpindah kanal |
| Keramaian | remote mobil, bel, stasiun cuaca | Wi-Fi, Bluetooth, oven microwave |
| Laju | 1–5 kbps | 250 kbps–2 Mbps |
| Harga | paling murah | sedikit lebih mahal |
| Keamanan | biasanya tidak ada | bisa terenkripsi |

Untuk bel pintu, ASK cukup. Untuk kunci pintu, jangan pakai ASK polos, karena bisa direkam dan diputar ulang dengan alat murah.`
    }
  ]
});

TOPICS.push({
  id: 'komdat-koreksi',
  judul: 'Memperbaiki Galat: Konvolusi, Reed–Solomon & Interleaving',
  kategori: 'komdat',
  tag: ['koreksi galat', 'FEC', 'kode konvolusi', 'Viterbi', 'Reed-Solomon', 'interleaving', 'erasure', 'LDPC', 'coding gain'],
  ringkas: 'Kalau tidak sempat meminta kiriman ulang, kirimkan sedikit petunjuk tambahan sejak awal. Penerima bisa memperbaiki sendiri.',

  fungsi: `**Membuat pesan yang tetap terbaca walaupun sebagian rusak atau hilang.**

Terpakai di:

- **Siaran dan satelit**: tidak ada jalur untuk meminta ulang
- **Wi-Fi, 4G, 5G**: hampir semua paketnya pernah diperbaiki
- **Kode QR** yang sobek, dan cakram yang tergores
- **SSD dan penyimpanan awan**: tetap utuh walaupun beberapa disk mati`,

  feynman: {
    inti: `Coba baca: "Besk pgi kta brngkt jm tjuh". Sebagian hurufnya hilang, tetapi kamu tetap paham, karena bahasa punya **kelebihan** informasi. Kata yang rusak hanya mirip dengan satu kata yang masuk akal.

Koreksi galat menambahkan kelebihan itu dengan sengaja dan dengan hemat. Kode Hamming (ada di Sistem Digital) memperbaiki satu bit di setiap kelompok. Di sini ada tiga alat yang lebih kuat.

**Kode konvolusi**: setiap bit "dioleskan" ke beberapa bit kiriman. Penerima mencari **cerita paling masuk akal** yang cocok dengan semua yang diterimanya.

**Reed–Solomon**: bayangkan dua titik menentukan satu garis lurus. Kalau aku mengirim **lima** titik di garis itu dan tiga hilang, dua sisanya masih cukup untuk menggambar garisnya kembali.

**Interleaving**: kerusakan sering datang bergerombol. Jadi acak dulu urutannya sebelum dikirim. Setelah dikembalikan, kerusakannya tersebar tipis-tipis dan mudah diperbaiki.`,
    istilah: [
      { awam: 'petunjuk tambahan sejak awal', teknis: 'FEC (forward error correction)' },
      { awam: 'bit data dibagi semua bit yang dikirim', teknis: 'laju kode' },
      { awam: 'hemat daya karena pengodean', teknis: 'coding gain' },
      { awam: 'rusak dan tahu letaknya', teknis: 'erasure' },
      { awam: 'menyebar kerusakan yang bergerombol', teknis: 'interleaving' }
    ],
    uji: [
      'Kenapa memperbaiki kerusakan yang **diketahui letaknya** dua kali lebih mudah?',
      'Kenapa interleaving tidak menolong kalau rusaknya memang sudah tersebar?',
      'Kapan meminta ulang (ARQ) lebih baik daripada FEC?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyandikan dengan kode konvolusi, mengembalikannya dengan Viterbi, dan memilih kode sesuai jenis kerusakannya.',
    alat: ['Kertas untuk trellis kecil', 'Python', 'Kode QR cetak'],
    langkah: [
      { judul: 'Kenali dulu kerusakannya', isi: 'Acak tersebar, bergerombol, atau paket yang hilang seluruhnya.' },
      { judul: 'Pilih alatnya', isi: 'Tersebar: konvolusi atau LDPC. Bergerombol: Reed–Solomon atau interleaving. Paket hilang: kode erasure.' },
      { judul: 'Tentukan laju kodenya', isi: 'Makin banyak tambahan, makin kuat, makin lambat.' },
      { judul: 'Ukur sebelum dan sesudah', isi: 'Gambar BER terhadap SNR, dengan daya **per bit data** yang sama.' },
      { judul: 'Coba langsung', isi: 'Cetak kode QR, tutup sebagian kecil dengan kertas, lalu pindai.' }
    ],
    cek: [
      'CRC tetap dipasang di luar FEC untuk memastikan hasilnya',
      'Keterlambatan karena interleaving masih bisa diterima',
      'Perbandingannya memakai Eb/N0, bukan SNR per simbol'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: mencari cerita yang paling masuk akal',

  konsep: `
**ARQ atau FEC?**

| | ARQ (minta ulang) | FEC (perbaiki sendiri) |
|---|---|---|
| Butuh jalur balik | ya | tidak |
| Tambahan data | hanya saat rusak | selalu |
| Keterlambatan | satu bolak-balik atau lebih | tetap |
| Cocok | kabel, BER rendah | radio, satelit, siaran |

Kebanyakan sistem radio memakai keduanya (HARQ): coba perbaiki, dan kalau gagal minta **petunjuk tambahan**, bukan semuanya.

**Keluarga kode**

| Kode | Kekuatan | Dipakai |
|---|---|---|
| Hamming | 1 bit per blok | RAM ECC |
| Konvolusi + Viterbi | tersebar | Wi-Fi lama, GPS, satelit |
| Reed–Solomon (n, k) | (n − k)/2 simbol, atau n − k erasure | QR, CD, penyimpanan |
| LDPC | mendekati batas Shannon | Wi-Fi 6, 5G (data), SSD |
| Polar | sama, untuk blok pendek | 5G (kendali) |

**Kode konvolusi (7, 5)**: ingatan 2 bit. Setiap bit masuk menghasilkan dua bit: jumlah bit sekarang dan dua sebelumnya, serta jumlah bit sekarang dan dua langkah lalu.

**Viterbi**: empat keadaan. Pada setiap langkah, untuk setiap keadaan simpan **satu** jalan terbaik yang sampai ke sana. Yang lain dibuang, karena tidak mungkin menang. Program dinamis yang sama dipakai di pengenalan suara.

**Reed–Solomon**: k simbol data menjadi polinom berderajat k − 1, lalu dikirim nilainya di n titik. Titik mana pun sebanyak k cukup untuk mengembalikannya.

**Kode QR**: empat tingkat, L (7%), M (15%), Q (25%), dan H (30%) bagian yang boleh rusak.

**Lunak atau keras**: penerima yang mengatakan "agak yakin ini 1" memberi lebih banyak informasi daripada "ini 1". Memakai keyakinan itu bernilai sekitar 2 dB.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def viterbi(terima):                                # pasangan bit yang mungkin rusak
    biaya, jalan = {0: 0}, {0: []}
    for x, y in terima:
        b2, j2 = {}, {}
        for s, c in biaya.items():
            for u in (0, 1):
                a, b = s >> 1, s & 1                 # dua bit sebelumnya
                c2 = c + ((u ^ a ^ b) != x) + ((u ^ b) != y)
                t = u << 1 | a
                if c2 < b2.get(t, 1e9):              # hanya simpan yang terbaik
                    b2[t], j2[t] = c2, jalan[s] + [u]
        biaya, jalan = b2, j2
    return jalan[min(biaya, key=biaya.get)]`,
      penjelasan: `
Untuk 100 bit ada 2¹⁰⁰ cerita yang mungkin. Memeriksa semuanya mustahil. Viterbi memeriksanya dengan **800** langkah.

Rahasianya ada di \`if c2 < b2.get(t)\`. Dua jalan yang sampai di keadaan yang sama punya masa depan yang **sama persis**. Jadi yang lebih mahal sekarang tidak mungkin menjadi lebih murah nanti, dan boleh dibuang tanpa menyesal.

\`biaya\` menghitung berapa bit kiriman yang tidak cocok dengan cerita itu. Yang menang adalah cerita yang paling sedikit membutuhkan alasan "ini pasti rusak di jalan".
`
    }
  ],

  kode: {
    python: String.raw`# Viterbi, interleaving melawan kerusakan bergerombol, dan Reed-Solomon untuk paket hilang
import random
random.seed(19)

def sandi(bit):
    a = b = 0; h = []
    for u in bit + [0, 0]:
        h.append((u ^ a ^ b, u ^ b)); a, b = u, a
    return h
def viterbi(t):
    biaya, jalan = {0: 0}, {0: []}
    for x, y in t:
        b2, j2 = {}, {}
        for s, c in biaya.items():
            for u in (0, 1):
                a, b = s >> 1, s & 1
                c2, k = c + ((u ^ a ^ b) != x) + ((u ^ b) != y), u << 1 | a
                if c2 < b2.get(k, 1e9): b2[k], j2[k] = c2, jalan[s] + [u]
        biaya, jalan = b2, j2
    return jalan[0][:-2]

print("1) Pesan 10 bit, dua bit kiriman dirusak")
p = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1]
k = sandi(p)
print("   dikirim  ", " ".join(f"{x}{y}" for x, y in k))
rusak = [(x ^ (i == 2), y ^ (i == 7)) for i, (x, y) in enumerate(k)]
print("   diterima ", " ".join(f"{x}{y}" for x, y in rusak))
print("   diperbaiki:", viterbi(rusak) == p)

print("\n2) BER sesudah Viterbi (20.000 bit)")
for ber in (0.001, 0.01, 0.05, 0.12):
    b = [random.getrandbits(1) for _ in range(20000)]
    salah = 0
    for i in range(0, 20000, 500):
        q = b[i:i + 500]
        t = [(x ^ (random.random() < ber), y ^ (random.random() < ber)) for x, y in sandi(q)]
        salah += sum(m != n for m, n in zip(q, viterbi(t)))
    print(f"   kanal {ber:.3f} -> sesudah {salah / 20000:.5f} {'<- malah lebih buruk' if salah / 20000 > ber else ''}")

print("\n3) Gangguan bergerombol: 12 bit berturut-turut rusak dari 408")
def coba(silang, ulang=200):
    gagal = 0
    for _ in range(ulang):
        q = [random.getrandbits(1) for _ in range(202)]
        s = [v for xy in sandi(q) for v in xy]
        n = len(s); urut = [i for m in range(24) for i in range(m, n, 24)] if silang else list(range(n))
        kirim = [s[i] for i in urut]
        a = random.randrange(n - 12)
        for i in range(a, a + 12): kirim[i] ^= 1
        kembali = [0] * n
        for i, v in zip(urut, kirim): kembali[i] = v
        gagal += viterbi(list(zip(kembali[::2], kembali[1::2]))) != q
    return gagal / ulang
print(f"   tanpa interleaving: {coba(False):.0%} pesan rusak,  dengan interleaving: {coba(True):.0%}")

print("\n4) Reed-Solomon untuk paket hilang (4 data menjadi 7, modulo 257)")
P = 257
def lagrange(titik, x):
    h = 0
    for i, (xi, yi) in enumerate(titik):
        a = b = 1
        for j, (xj, _) in enumerate(titik):
            if i != j: a, b = a * (x - xj) % P, b * (xi - xj) % P
        h = (h + yi * a * pow(b, -1, P)) % P
    return h
data = [72, 97, 108, 111]
kirim = [(x, lagrange(list(enumerate(data)), x)) for x in range(7)]
sampai = [kirim[i] for i in (1, 4, 6, 3)]
print("   dikirim", [y for _, y in kirim], "-> yang sampai hanya titik", [x for x, _ in sampai])
print("   dikembalikan:", bytes(lagrange(sampai, x) for x in range(4)).decode())`
  },

  output: `1) Pesan 10 bit, dua bit kiriman dirusak
   dikirim   11 10 00 01 01 11 11 10 00 01 01 11
   diterima  11 10 10 01 01 11 11 11 00 01 01 11
   diperbaiki: True

2) BER sesudah Viterbi (20.000 bit)
   kanal 0.001 -> sesudah 0.00000 
   kanal 0.010 -> sesudah 0.00005 
   kanal 0.050 -> sesudah 0.00965 
   kanal 0.120 -> sesudah 0.10445 

3) Gangguan bergerombol: 12 bit berturut-turut rusak dari 408
   tanpa interleaving: 100% pesan rusak,  dengan interleaving: 0%

4) Reed-Solomon untuk paket hilang (4 data menjadi 7, modulo 257)
   dikirim [72, 97, 108, 111, 112, 117, 132] -> yang sampai hanya titik [1, 4, 6, 3]
   dikembalikan: Halo`,

  proyek: [
    {
      nama: 'Gambar pembawa pesan (tugas steganografi, Keamanan Informasi)',
      isi: `Tugas steganografiku menyembunyikan pesan di bit terakhir setiap piksel. Kalau gambarnya dikirim lewat aplikasi pesan yang **memampatkan ulang**, hampir semua bit terakhir berubah, dan pesannya hilang seluruhnya.

Bisakah koreksi galat menyelamatkannya? Aku memakai angka dari contoh kode: Viterbi memperbaiki kanal dengan 1% kesalahan sampai hampir sempurna, tetapi pada 12% hasilnya sudah **lebih buruk** daripada tanpa pengodean. Pemampatan ulang membuat bit terakhirnya praktis acak: kira-kira **separuhnya** berubah. Tidak ada kode apa pun yang bisa menolong pada 50%, karena kapasitas kanalnya memang nol.

Jadi koreksi galat bukan sihir. Ia memindahkan batas "cukup baik", tetapi tidak menghapus batasnya. Untuk bertahan dari pemampatan, tempat menyembunyikannya yang harus diganti, bukan kodenya yang ditambah.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memasang FEC tanpa CRC.', kenapa: 'Kalau rusaknya melebihi kemampuan, FEC menghasilkan jawaban yang salah dengan yakin.', benar: 'CRC di luar, FEC di dalam.' },
    { salah: 'Membandingkan BER tanpa menghitung bit tambahannya.', kenapa: 'Kode laju 1/2 memakai energi dua kali per bit data.', benar: 'Bandingkan pada Eb/N0 yang sama.' },
    { salah: 'Memakai kode bit acak untuk kerusakan bergerombol.', kenapa: 'Semua kesalahannya jatuh di satu tempat.', benar: 'Tambahkan interleaving, atau pakai Reed–Solomon.' },
    { salah: 'Interleaving sangat dalam untuk percakapan suara.', kenapa: 'Penerima harus menunggu satu blok penuh.', benar: 'Batasi kedalamannya di bawah sekitar 20 ms.' }
  ],

  analogi: `Bayangkan **detektif yang membaca surat yang terkena hujan**.

Beberapa hurufnya luntur. Detektif biasa menebak huruf itu satu per satu. Detektif **Viterbi** membaca seluruh kalimat dan bertanya: "cerita mana yang paling sedikit membutuhkan kebetulan?"

Pengirim yang cerdik memotong suratnya menjadi guntingan kecil dan mengacaknya sebelum hujan (**interleaving**). Air yang menggenang di satu pojok kini hanya merusak satu huruf di setiap kalimat, bukan satu kalimat penuh.`,

  latihan: [
    'Sandikan 1 1 0 dengan kode (7, 5), termasuk dua nol penutup.',
    'Reed–Solomon (255, 223) memakai byte sebagai simbol. Berapa kesalahan yang bisa diperbaiki? Berapa erasure? Berapa laju kodenya?',
    'Gangguan sepanjang 30 bit, dan kode yang mampu memperbaiki 2 bit per blok 40 bit. Berapa kedalaman interleaving minimalnya?',
    'Tulis kode erasure sederhana: 4 berkas data dan 2 berkas tambahan, sehingga kehilangan dua berkas mana pun bisa dikembalikan.',
    'Pilih FEC, ARQ, atau keduanya: siaran TV, unduhan berkas, panggilan video, dan wahana di planet Mars.'
  ],
  kunci: [
    {
      petunjuk: 'Mulai dari keadaan 00. Keluarkan u+a+b dan u+b, lalu geser.',
      jawab: `| u | a b | keluar |
|---|---|---|
| 1 | 0 0 | 1 1 |
| 1 | 1 0 | 0 1 |
| 0 | 1 1 | 0 1 |
| 0 | 0 1 | 1 1 |
| 0 | 0 0 | 0 0 |

Kirimannya: **11 01 01 11 00**

Dua nol penutup mengembalikan ingatannya ke 00, sehingga penerima tahu pasti di mana ceritanya harus berakhir.`
    },
    {
      petunjuk: '(n − k)/2 untuk kesalahan, n − k untuk erasure.',
      jawab: `Kesalahan: 32/2 = **16 byte** per blok. Erasure: **32 byte**

Laju kode: 223/255 = **87,5%**

Karena simbolnya byte, gangguan yang merusak 8 bit berurutan hanya dihitung satu atau dua kesalahan. Itu yang membuatnya kuat melawan kerusakan bergerombol.`
    },
    {
      petunjuk: 'Sebar 30 bit supaya setiap blok mendapat paling banyak 2.',
      jawab: `30 / 2 = **15 blok**

Tulis 15 blok sebagai 15 baris, lalu kirim menurut kolom. Dua bit bertetangga dari blok yang sama kini berjarak 15 bit.

Harganya: penerima harus menunggu 15 × 40 = 600 bit sebelum mulai memperbaiki. Pada 9.600 bps itu 63 ms.`
    },
    {
      petunjuk: 'Dua petunjuk yang berbeda memberi dua persamaan, cukup untuk dua yang tidak diketahui.',
      bahasa: 'python',
      kode: `P = 257
def buat(d):                                     # d: 4 daftar angka 0..255
    p = [sum(k) % P for k in zip(*d)]
    q = [sum((i + 1) * v for i, v in enumerate(k)) % P for k in zip(*d)]
    return p, q
def pulih(d, p, q):
    hilang = [i for i, x in enumerate(d) if x is None]
    ada = [i for i in range(4) if d[i] is not None]
    n = len(p or q or d[ada[0]])
    d = [x or [0] * n for x in d]
    for k in range(n):
        if len(hilang) == 2:
            i, j = hilang
            s = (p[k] - sum(d[a][k] for a in ada)) % P
            t = (q[k] - sum((a + 1) * d[a][k] for a in ada)) % P
            y = (t - (i + 1) * s) * pow(j - i, -1, P) % P
            d[i][k], d[j][k] = (s - y) % P, y
        elif len(hilang) == 1:
            i = hilang[0]
            if p: d[i][k] = (p[k] - sum(d[a][k] for a in ada)) % P
            else: d[i][k] = (q[k] - sum((a + 1) * d[a][k] for a in ada)) * pow(i + 1, -1, P) % P
    return d
teks = ["nasi", "ayam", "sawi", "tahu"]
asli = [list(t.encode()) for t in teks]
p, q = buat(asli)
from itertools import combinations
baik = 0
for x in combinations(range(6), 2):              # 0-3 data, 4 = p, 5 = q
    d = [None if i in x else list(v) for i, v in enumerate(asli)]
    baik += pulih(d, None if 4 in x else p, None if 5 in x else q) == asli
print(f"kehilangan dua dari enam berkas: {baik} dari 15 kemungkinan berhasil dikembalikan")
d = [None, list(asli[1]), None, list(asli[3])]
print("contoh, berkas 1 dan 3 hilang ->", [bytes(v).decode() for v in pulih(d, p, q)])`,
      keluaran: `kehilangan dua dari enam berkas: 15 dari 15 kemungkinan berhasil dikembalikan
contoh, berkas 1 dan 3 hilang -> ['nasi', 'ayam', 'sawi', 'tahu']`,
      catatan: 'Inilah gagasan RAID 6: dua disk mana pun boleh mati. RAID 6 memakai hitungan di medan GF(256) supaya hasilnya selalu muat dalam satu byte. Di sini dipakai modulo 257 agar mudah dibaca, dan nilainya sesekali bisa 256.'
    },
    {
      petunjuk: 'Tanyakan: ada jalur balik? Bolehkah menunggu?',
      jawab: `| Kasus | Pilihan | Alasan |
|---|---|---|
| Siaran TV | FEC + interleaving | jutaan penerima, tidak ada jalur balik |
| Unduhan | ARQ (TCP), dan FEC di lapisan radionya | harus sempurna, boleh menunggu |
| Panggilan video | FEC ringan, ARQ hanya kalau ping kecil | paket yang terlambat tidak berguna |
| Mars | FEC sangat kuat, lalu ARQ berjam-jam kemudian | bolak-balik 8 sampai 45 menit |

Di Mars, data yang gagal tetap diminta ulang, tetapi esok harinya. Karena itu wahananya menyimpan data sampai ada kabar sudah diterima.`
    }
  ]
});

TOPICS.push({
  id: 'komdat-serial',
  judul: 'Komunikasi Serial: Asinkron, Sinkron, RS-485 & HDLC',
  kategori: 'komdat',
  tag: ['serial', 'UART', 'asinkron', 'sinkron', 'RS-232', 'RS-485', 'HDLC', 'oversampling', 'kendali aliran', 'half duplex'],
  ringkas: 'Satu kabel, satu bit setiap kali. Kesederhanaannya membuat komunikasi serial bertahan enam puluh tahun, dan masih ada di alat terbaru.',

  fungsi: `**Menghubungkan dua alat atau lebih dengan sedikit kabel, dan memastikan keduanya sepakat kapan sebuah bit dimulai.**

Terpakai di:

- **Konsol router** dan mikrokontroler
- **Mesin pabrik**: RS-485 sampai 1.200 meter
- **Modul GPS, GSM, dan sensor**
- **Sambungan WAN**: HDLC dan turunannya`,

  feynman: {
    inti: `**Asinkron**: seperti mengetuk pintu. Tidak ada jam bersama. Penerima diam sampai mendengar **ketukan pertama** (bit mulai), lalu menghitung sendiri dengan jam tangannya. Setelah 10 ketukan, berhenti dan menunggu lagi. Karena hitungannya pendek, jam yang sedikit berbeda tidak masalah.

**Sinkron**: jamnya ikut dikirim, entah lewat kabel sendiri atau diselipkan di dalam datanya. Penerima tidak perlu menebak, sehingga ribuan bit bisa dikirim tanpa jeda.

**RS-232** mengirim tegangan terhadap tanah. Mudah, tetapi hanya untuk belasan meter. **RS-485** mengirim **selisih** dua kawat. Gangguan mengenai keduanya sama rata, sehingga selisihnya tetap. Hasilnya: lebih dari satu kilometer, dan puluhan alat di satu kabel.

Tetapi karena semua alat berbagi kabel, harus ada aturan **siapa boleh bicara**. Biasanya satu alat menjadi pemimpin dan memanggil yang lain satu per satu.`,
    istilah: [
      { awam: 'tanda awal setiap huruf', teknis: 'bit mulai (start bit)' },
      { awam: 'jam ikut dikirim', teknis: 'sinkron' },
      { awam: 'bergantian di satu jalur', teknis: 'half duplex' },
      { awam: 'penerima berkata "tunggu dulu"', teknis: 'kendali aliran (flow control)' },
      { awam: 'memeriksa banyak kali dalam satu bit', teknis: 'oversampling' }
    ],
    uji: [
      'Kenapa asinkron biasanya hanya 8 bit sekali kirim?',
      'Kenapa dua alat yang sama-sama 115.200 baud bisa tetap gagal bicara?',
      'Kenapa RS-485 butuh waktu jeda saat berganti pembicara?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung kesalahan baud, merangkai RS-485 yang benar, dan membaca bingkai serial di penganalisis logika.',
    alat: ['Dua mikrokontroler atau USB-serial', 'Transceiver RS-485', 'Penganalisis logika', 'Python'],
    langkah: [
      { judul: 'Hitung baud sebenarnya', isi: 'Bagi jamnya dengan pembagi yang bulat, lalu bandingkan dengan yang diinginkan.' },
      { judul: 'Periksa selisihnya', isi: 'Total selisih kedua pihak di bawah 2% aman.' },
      { judul: 'Sambungkan', isi: 'TX ke RX, RX ke TX, dan **tanahnya disatukan**.' },
      { judul: 'Untuk RS-485', isi: 'Satu garis lurus, tahanan 120 ohm di kedua ujung, dan tahanan bias di satu tempat.' },
      { judul: 'Rekam satu bingkai', isi: 'Ukur lebar satu bit. 104 µs berarti 9.600 baud.' }
    ],
    cek: [
      'Selisih baud terhitung, bukan diandaikan',
      'Pengirim RS-485 dimatikan setelah bit berhenti terakhir benar-benar keluar',
      'Ada batas waktu di semua pembacaan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: penerima UART yang memeriksa 16 kali per bit',

  konsep: `
**Bingkai asinkron 8N1**

\`mulai (0) | 8 bit data, dari yang terkecil | berhenti (1)\`

10 bit untuk 8 bit data: efisiensi 80%. Pada 115.200 baud, 11.520 byte per detik.

**Berapa selisih jam yang boleh?** Penerima mencuplik di tengah setiap bit. Di bit berhenti (tengahnya 9,5 bit dari awal), kesalahannya harus di bawah setengah bit: \`0,5 / 9,5 ≈ 5%\`. Dikurangi ketelitian pencuplikan, batas praktisnya sekitar **2% per pihak**.

**Standar listrik**

| | RS-232 | RS-485 | TTL |
|---|---|---|---|
| Sinyal | ±3 sampai ±15 V | selisih ±1,5 V | 0 dan 3,3/5 V |
| Jarak | 15 m | 1.200 m (100 kbps) | di bawah 1 m |
| Alat | 2 | 32 atau lebih | 2 |
| Kabel | 3 | 2 + tanah acuan | 3 |

RS-485 hanya mengatur **listriknya**. Bahasanya ditentukan di atasnya: Modbus, DMX (lampu panggung), atau buatan sendiri.

**Sinkron: HDLC**

\`bendera 01111110 | alamat | kendali | data | FCS (CRC) | bendera\`

- Sisipan bit: setelah lima angka 1, sisipkan 0
- Tiga jenis bingkai: I (data bernomor), S (terima, tolak), dan U (membuka, menutup)
- Jendela geser 7 atau 127 bingkai

SDLC adalah leluhurnya, dari komputer besar. PPP dan banyak sambungan WAN adalah turunannya.

**Kendali aliran**

| Cara | Bekerja dengan |
|---|---|
| Perangkat keras | kawat RTS/CTS |
| Perangkat lunak | huruf XON/XOFF di dalam data |
| Protokol | kredit atau jendela |

XON/XOFF bermasalah untuk data biner, karena byte 0x13 di tengah berkas dibaca sebagai "berhenti".
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def terima(jalur, per=16):
    h, i = [], 0
    while i < len(jalur):
        if jalur[i] == 1: i += 1; continue          # diam: menunggu turun
        if sum(jalur[i + 6:i + 11]) > 2:            # tengah bit mulai: benarkah 0?
            i += 1; continue                         # hanya gangguan sesaat
        byte = 0
        for b in range(8):
            t = i + per * (b + 1) + per // 2
            byte |= (sum(jalur[t - 1:t + 2]) >= 2) << b       # suara terbanyak dari tiga
        henti = i + per * 9 + per // 2
        h.append(byte if henti < len(jalur) and jalur[henti] else None)       # None: galat bingkai
        i = henti
    return h`,
      penjelasan: `
Tiga lapis ketahanan ada di sini.

**Memeriksa ulang bit mulai** di tengahnya. Lonjakan satu mikrodetik tidak dianggap awal pesan.

**Suara terbanyak dari tiga** cuplikan di tengah setiap bit. Satu cuplikan yang salah tidak berpengaruh.

**Memeriksa bit berhenti**. Kalau bukan 1, pasti ada yang tidak beres: baud-nya salah, atau kita mulai dari tengah pesan. Hasilnya \`None\`, bukan byte ngawur.

Dan \`i\` di akhir kembali mencari tepi turun **baru**. Jadi kesalahan jam selalu dihapus setiap 10 bit.
`
    }
  ],

  kode: {
    python: String.raw`# Selisih baud, penerima UART, beda tanah pada RS-232 dan RS-485, dan efisiensi HDLC
import random
random.seed(15)

print("1) Pembagi baud bulat, jam 16 MHz, 16 cuplikan per bit")
for baud in (9600, 57600, 115200, 250000):
    d = round(16e6 / 16 / baud); nyata = 16e6 / 16 / d
    print(f"   {baud:>7}: pembagi {d:>3}, sebenarnya {nyata:>9,.0f}, selisih {nyata / baud - 1:+.1%} {'<- berisiko' if abs(nyata / baud - 1) > 0.02 else ''}")

def kirim(data, beda=0.0, per=16, jeda=20):
    x = [1] * jeda
    for d in data:
        bit = [0] + [d >> k & 1 for k in range(8)] + [1]
        x += [bit[min(9, int(i * (1 + beda) / per))] for i in range(round(10 * per / (1 + beda)))]
    return x + [1] * jeda
def terima(j, per=16):
    h, i = [], 0
    while i < len(j):
        if j[i] == 1: i += 1; continue
        if sum(j[i + 6:i + 11]) > 2: i += 1; continue
        by = 0
        for b in range(8):
            t = i + per * (b + 1) + per // 2
            by |= (sum(j[t - 1:t + 2]) >= 2) << b
        e = i + per * 9 + per // 2
        h.append(by if e < len(j) and j[e] else None); i = e
    return h
print("\n2) Satu pesan dengan jam pengirim yang meleset")
pesan = b"Suhu 28.4"
for beda in (0, 0.03, 0.045, 0.07):
    h = terima(kirim(pesan, beda))
    print(f"   {beda:+.1%}: " + "".join("#" if x is None else chr(x) if 32 <= x < 127 else "?" for x in h))
j = kirim(pesan)
for _ in range(40): j[random.randrange(len(j))] ^= 1
h = terima(j)
print("   40 lonjakan acak:", "".join("#" if x is None else chr(x) if 32 <= x < 127 else "?" for x in h))

print("\n3) Gangguan 6 V dari motor pada kabel panjang")
def salah(mode, n=20000):
    s = 0
    for _ in range(n):
        b = random.getrandbits(1); g = random.gauss(0, 6)
        if mode == "RS-232": s += ((6 if b else -6) + g > 0) != b
        else: s += (((1 if b else -1) + g) - ((-1 if b else 1) + g + random.gauss(0, 0.2)) > 0) != b
    return s / n
for m in ("RS-232", "RS-485"): print(f"   {m}: BER {salah(m):.4f}")

print("\n4) HDLC 64 kbps lewat satelit (bolak-balik 540 ms, bingkai 256 byte)")
T = 256 * 8 / 64000
for w in (1, 7, 127):
    print(f"   jendela {w:>3}: pemakaian saluran {min(1, w * T / (T + 0.54)):.0%}")

def sisip(b):
    h, n = "", 0
    for x in b:
        h += x; n = n + 1 if x == "1" else 0
        if n == 5: h += "0"; n = 0
    return h
print("\n5) Sisipan bit HDLC: 01111110 di dalam data ->", sisip("01111110"))`
  },

  output: `1) Pembagi baud bulat, jam 16 MHz, 16 cuplikan per bit
      9600: pembagi 104, sebenarnya     9,615, selisih +0.2% 
     57600: pembagi  17, sebenarnya    58,824, selisih +2.1% <- berisiko
    115200: pembagi   9, sebenarnya   111,111, selisih -3.5% <- berisiko
    250000: pembagi   4, sebenarnya   250,000, selisih +0.0% 

2) Satu pesan dengan jam pengirim yang meleset
   +0.0%: Suhu 28.4
   +3.0%: Suhu 28.4
   +4.5%: Suhu 28.4
   +7.0%: ########?
   40 lonjakan acak: Suhu 08.4

3) Gangguan 6 V dari motor pada kabel panjang
   RS-232: BER 0.1608
   RS-485: BER 0.0000

4) HDLC 64 kbps lewat satelit (bolak-balik 540 ms, bingkai 256 byte)
   jendela   1: pemakaian saluran 6%
   jendela   7: pemakaian saluran 39%
   jendela 127: pemakaian saluran 100%

5) Sisipan bit HDLC: 01111110 di dalam data -> 011111010`,

  proyek: [
    {
      nama: 'Router MikroTik lewat Winbox (laporan kelompok Praktikum Jarkom)',
      isi: `Di praktikum Jarkom, kelompokku bisa membuka router MikroTik lewat Winbox memakai **alamat MAC**, bahkan sebelum router itu punya alamat IP.

Port konsol serial menyelesaikan masalah yang sama dengan cara yang lebih tua dan lebih tahan banting. Tidak ada alamat apa pun, tidak ada jabat tangan, hanya tiga kabel dan kesepakatan **115.200 baud 8N1**. Kalau pengaturan jaringannya rusak total sehingga Winbox pun tidak menemukannya, konsol serial tetap bicara. Bahkan pesan saat router baru menyala terlihat di sana.

Itu sebabnya alat jaringan mahal hampir selalu punya port serial. Jalur penyelamat harus bergantung pada **sesedikit mungkin** hal yang bisa rusak.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Tidak menyatukan tanah kedua alat.', kenapa: 'Tegangan 3,3 V tidak punya arti tanpa acuan bersama.', benar: 'Selalu sambungkan GND.' },
    { salah: 'Menyambungkan RS-232 langsung ke mikrokontroler.', kenapa: '±12 V merusak pin 3,3 V.', benar: 'Pakai pengubah seperti MAX3232.' },
    { salah: 'Mematikan pengirim RS-485 begitu penyangganya kosong.', kenapa: 'Byte terakhir masih keluar dan terpotong.', benar: 'Tunggu tanda "transmit complete".' },
    { salah: 'Memilih 115.200 pada jam 16 MHz tanpa menghitung.', kenapa: 'Dengan 16 cuplikan per bit selisihnya 3,5%.', benar: 'Pakai 8 cuplikan per bit, kristal 14,7456 MHz, atau baud lain.' }
  ],

  analogi: `Bayangkan **dua orang mengobrol lewat ketukan di dinding**.

**Asinkron**: "Tok!" berarti "aku mulai". Sesudah itu delapan ketukan dengan tempo yang sudah disepakati. Tempo keduanya boleh sedikit berbeda, karena sesudah delapan ketukan mereka berhenti dan mulai lagi.

**Sinkron**: ada yang memukul metronom. Mereka bisa mengetuk seribu kali tanpa tersesat, tetapi metronomnya harus terdengar oleh keduanya.`,

  latihan: [
    'Berapa lama mengirim 1 KB pada 9.600 baud 8N1? Berapa kalau 8E2?',
    'Jam 8 MHz dengan 16 cuplikan per bit. Hitung selisih untuk 38.400 baud. Aman?',
    `Tuliskan bit di kabel untuk huruf 'K' (0x4B) dengan 8N1, dari kiri ke kanan.`,
    'Rancang bingkai serial sendiri dengan panjang dan CRC-8, lalu tulis pengurai yang bangkit kembali setelah gangguan.',
    'Sepuluh alat RS-485, dan kadang dua alat bicara bersamaan. Sebutkan tiga kemungkinan penyebab dan cara mencarinya.'
  ],
  kunci: [
    {
      petunjuk: 'Hitung bit per byte dulu.',
      jawab: `8N1: 10 bit per byte. 1.024 × 10 / 9.600 = **1,07 detik**

8E2: 1 mulai + 8 data + 1 paritas + 2 berhenti = 12 bit. **1,28 detik**`
    },
    {
      petunjuk: 'Bulatkan pembaginya, lalu hitung mundur.',
      jawab: `8.000.000 / (16 × 38.400) = 13,02 → 13

Sebenarnya: 8.000.000 / 208 = 38.462. Selisih **+0,16%**. Sangat aman.

Untuk 115.200 pembaginya 4,34 → 4, dan selisihnya +8,5%: tidak akan bekerja.`
    },
    {
      petunjuk: 'Bit mulai, lalu dari yang paling kecil.',
      jawab: `0x4B = 0100 1011. Dari bit terkecil: 1 1 0 1 0 0 1 0

Di kabel: **0** 1 1 0 1 0 0 1 0 **1**

Kalau penganalisis logikamu membaca 0xD2, urutan bitnya terbalik di pengaturannya.`
    },
    {
      petunjuk: 'Tanda awal, panjang, isi, CRC. Kalau CRC salah, mundur dan cari tanda awal berikutnya.',
      bahasa: 'python',
      kode: `import random
def crc8(d):
    c = 0
    for b in d:
        c ^= b
        for _ in range(8): c = (c << 1 ^ 0x07) & 255 if c & 128 else c << 1
    return c
def bungkus(isi): return bytes([0xAA, len(isi)]) + isi + bytes([crc8(bytes([len(isi)]) + isi)])
def urai(aliran):
    h, i = [], 0
    while i < len(aliran) - 2:
        if aliran[i] != 0xAA: i += 1; continue
        n = aliran[i + 1]
        b = aliran[i + 1:i + 2 + n]
        if i + 2 + n < len(aliran) and crc8(b) == aliran[i + 2 + n]:
            h.append(bytes(b[1:])); i += 3 + n
        else: i += 1                              # bukan awal yang sah: maju SATU byte saja
    return h
random.seed(9)
pesan = [f"alat{i:02d}".encode() + bytes([0xAA, i]) for i in range(200)]
aliran = bytearray(b"".join(map(bungkus, pesan)))
for _ in range(30): aliran[random.randrange(len(aliran))] = random.randrange(256)
for _ in range(5): del aliran[random.randrange(len(aliran))]
h = urai(aliran)
print(f"{len(h)} dari 200 bingkai selamat, bingkai palsu: {sum(x not in pesan for x in h)}")`,
      keluaran: '169 dari 200 bingkai selamat, bingkai palsu: 0',
      catatan: `Isinya sengaja mengandung 0xAA. Pengurai yang melompat sejauh \`n\` setelah gagal akan melewati bingkai sehat berikutnya. Maju satu byte lebih lambat, tetapi tidak kehilangan apa pun.`
    },
    {
      petunjuk: 'Cari siapa yang bicara tanpa dipanggil.',
      jawab: `1. **Alamat ganda**: dua alat dengan nomor sama menjawab bersamaan. Cabut satu per satu, atau panggil setiap alamat dan lihat jawaban rusak
2. **Pengirim tidak dimatikan**: satu alat menahan jalurnya setelah selesai. Ukur selisih tegangan saat jalur diam: seharusnya sekitar +0,2 V dari bias, bukan ±2 V
3. **Pemimpin tidak sabar**: batas waktunya lebih pendek dari jawaban alat paling lambat, lalu ia memanggil alat berikutnya. Rekam dengan penganalisis logika dan ukur jeda terpanjang

Tambahkan juga pemeriksaan pemasangan: tahanan ujung tepat dua, dan bias tepat satu.`
    }
  ]
});

TOPICS.push({
  id: 'komdat-jamak',
  judul: 'Multiplexing & Akses Jamak',
  kategori: 'komdat',
  tag: ['multiplexing', 'FDM', 'TDM', 'WDM', 'CDMA', 'ALOHA', 'CSMA/CA', 'spread spectrum', 'FHSS', 'DSSS', 'OFDMA'],
  ringkas: 'Satu udara, seribu pembicara. Semua cara membaginya hanya variasi dari empat jawaban: beda frekuensi, beda waktu, beda kode, atau beda tempat.',

  fungsi: `**Membagi satu saluran untuk banyak pemakai tanpa saling menghancurkan.**

Terpakai di:

- **Jaringan seluler**: setiap generasi berganti cara membaginya
- **Wi-Fi**: bergiliran dengan sopan
- **Serat optik**: puluhan warna dalam satu helai
- **Bluetooth**: berpindah frekuensi 1.600 kali per detik`,

  feynman: {
    inti: `Bayangkan pesta di satu ruangan. Bagaimana supaya semua pasangan bisa mengobrol?

- **Beda ruangan** untuk setiap pasangan: itu FDM. Setiap orang punya frekuensinya sendiri.
- **Bergiliran**, satu menit setiap pasangan: itu TDM.
- **Beda bahasa**: semua bicara bersamaan, tetapi kamu hanya menangkap bahasamu. Yang lain terdengar sebagai gumaman. Itu CDMA.
- **Beda pojok** yang berjauhan: itu SDM. Antena yang mengarah.

Kalau giliran tidak diatur siapa pun, orang harus **sopan**: dengarkan dulu, bicara kalau sepi. Kalau dua orang mulai bersamaan, keduanya berhenti dan menunggu sebentar dengan lama **acak**. Itulah yang dilakukan Wi-Fi.`,
    istilah: [
      { awam: 'dibagi menurut frekuensi', teknis: 'FDM' },
      { awam: 'dibagi menurut giliran waktu', teknis: 'TDM' },
      { awam: 'dibagi menurut kode', teknis: 'CDMA' },
      { awam: 'mendengarkan dulu sebelum bicara', teknis: 'CSMA' },
      { awam: 'menyebar ke pita lebar supaya tahan gangguan', teknis: 'spread spectrum' }
    ],
    uji: [
      'Kenapa menunggu dengan lama acak lebih baik daripada menunggu lama yang sama?',
      'Kenapa Wi-Fi tidak bisa mendeteksi tabrakan saat sedang memancar?',
      'Kenapa jaringan 2G yang penuh menolak panggilan, sedangkan 3G menjadi makin buruk perlahan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung kapasitas TDM, mensimulasikan akses acak, dan memilih kanal Wi-Fi yang tepat.',
    alat: ['Python', 'Aplikasi penganalisis Wi-Fi di ponsel'],
    langkah: [
      { judul: 'Tanyakan pola pemakaiannya', isi: 'Terus-menerus: TDM atau FDM. Meledak-ledak: akses acak.' },
      { judul: 'Hitung kapasitasnya', isi: 'Jangan lupa jarak pengaman antar-slot atau antar-kanal.' },
      { judul: 'Simulasikan beban naik', isi: 'Cari titik di mana hasilnya mulai turun.' },
      { judul: 'Lihat udara di sekitarmu', isi: 'Berapa jaringan di kanal yang sama? Pakai 1, 6, atau 11 di 2,4 GHz.' },
      { judul: 'Pindahkan ke 5 atau 6 GHz', isi: 'Lebih banyak kanal yang tidak bertumpuk.' }
    ],
    cek: [
      'Beban akses acak dijaga di bawah sekitar 60% (CSMA) atau 15% (ALOHA)',
      'Kanal tetangga tidak bertumpuk sebagian',
      'Alat yang tidak boleh terlambat mendapat slot tetap'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: tiga orang bicara bersamaan, dan semuanya terdengar',

  konsep: `
**Pembagian tetap**

| Cara | Yang dibagi | Contoh | Yang terbuang |
|---|---|---|---|
| FDM | frekuensi | radio FM, TV kabel | jarak antar-kanal |
| WDM | warna cahaya | serat jarak jauh, 80 warna × 400 Gbps | |
| TDM | waktu | E1: 32 slot, 2,048 Mbps | jeda, dan slot yang kosong |
| CDMA | kode | 3G, GPS | saling mengganggu perlahan |
| OFDMA | potongan waktu × frekuensi | 4G, 5G, Wi-Fi 6 | paling fleksibel |

**TDM statistik**: slot hanya diberikan kepada yang punya data. Perlu alamat di setiap slot, tetapi bisa melayani jauh lebih banyak pemakai. Itulah *packet switching*.

**Akses acak: berapa yang berhasil?**

| Cara | Terbaik | Pada beban |
|---|---|---|
| ALOHA | 18% | 0,5 |
| ALOHA berslot | 37% | 1 |
| CSMA | 50–90% | tergantung panjang paket |

Rumusnya: \`S = G·e^(−2G)\` dan \`S = G·e^(−G)\`. Lewat dari puncaknya, makin banyak yang mencoba makin **sedikit** yang berhasil.

**CSMA/CD** (Ethernet lama): dengarkan **sambil** bicara, berhenti kalau bertabrakan. **CSMA/CA** (Wi-Fi): tidak bisa mendengar sambil bicara, karena suaranya sendiri jutaan kali lebih kuat. Jadi mundur acak **sebelum** bicara, dan minta pengakuan.

**Stasiun tersembunyi**: A dan C sama-sama mendengar B, tetapi tidak saling mendengar. Keduanya merasa sepi, lalu bertabrakan di B. RTS/CTS mengatasinya.

**Spread spectrum**

- **FHSS**: melompat antar-frekuensi mengikuti urutan rahasia. Satu kanal terganggu hanya merusak sebagian kecil. Bluetooth: 79 kanal
- **DSSS**: setiap bit dikalikan deret panjang. Gangguan sempit menyebar menjadi lemah saat dikalikan kembali. GPS dan 3G

**Masalah jauh-dekat** di CDMA: pemancar dekat menenggelamkan yang jauh. Karena itu ponsel 3G mengatur dayanya 1.500 kali per detik.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def walsh(n):
    H = [[1]]
    while len(H) < n:
        H = [r + r for r in H] + [r + [-x for x in r] for r in H]
    return H

def gabung(pesan, kode):                             # pesan: +1 atau -1 untuk setiap orang
    return [sum(p * k[i] for p, k in zip(pesan, kode)) for i in range(len(kode[0]))]

def dengar(udara, k):
    return sum(u * x for u, x in zip(udara, k)) / len(k)       # kalikan dengan kodenya, rata-ratakan`,
      penjelasan: `
Di udara hanya ada **jumlah** dari semua suara. Tampak mustahil dipisahkan. Tetapi baris-baris matriks Walsh saling **tegak lurus**: dikalikan satu sama lain lalu dijumlah, hasilnya nol.

Jadi \`dengar\` menghapus semua orang lain dan menyisakan satu. Itu perkalian titik dari Aljabar Linear, dipakai sebagai alat pendengar.

Syaratnya, semua orang mulai **serentak**. Kalau ada yang terlambat setengah langkah, kodenya tidak tegak lurus lagi, dan suaranya bocor. Karena itu arah dari menara ke ponsel memakai Walsh, sedangkan arah sebaliknya memakai kode acak yang panjang.
`
    }
  ],

  kode: {
    python: String.raw`# CDMA, akses acak, stasiun tersembunyi, dan lompat frekuensi
import math
import random
random.seed(23)
def walsh(n):
    H = [[1]]
    while len(H) < n: H = [r + r for r in H] + [r + [-x for x in r] for r in H]
    return H
W = walsh(8)
udara = [sum(p * k[i] for p, k in zip((1, -1, -1), W[1:4])) for i in range(8)]
print("1) CDMA: Ani +1, Budi -1, Citra -1 bicara bersamaan")
print("   di udara:", udara)
for nama, k in zip(("Ani", "Budi", "Citra", "kode kosong"), W[1:5]):
    print(f"   mendengar {nama:<12} {sum(u * x for u, x in zip(udara, k)) / 8:+.0f}")
telat = [0] + udara[:-1]
print(f"   kalau semuanya terlambat satu langkah, Ani terdengar {sum(u * x for u, x in zip(telat, W[1])) / 8:+.2f}")

print("\n2) Akses acak: berapa bagian waktu yang benar-benar terpakai?")
def aloha(G, slot, T=40000):
    t, m = 0.0, []
    while t < T: t += random.expovariate(G); m.append(math.ceil(t) if slot else t)
    if slot: return sum(1 for i, x in enumerate(m) if (i == 0 or m[i - 1] != x) and (i + 1 == len(m) or m[i + 1] != x)) / T
    return sum(1 for i, x in enumerate(m) if (i == 0 or x - m[i - 1] >= 1) and (i + 1 == len(m) or m[i + 1] - x >= 1)) / T
def csma(G, a=0.02, T=8000):                          # a: waktu rambat dibanding panjang paket
    t, ok = 0.0, 0
    while t < T:
        t += random.expovariate(G)
        lain = random.expovariate(G)
        if lain > a: ok += 1
        t += 1 + a
    return ok / T
print("   beban    ALOHA   berslot   CSMA")
for G in (0.1, 0.5, 1, 3):
    print(f"   {G:>4}     {aloha(G, False):5.0%}    {aloha(G, True):5.0%}    {csma(G):5.0%}")

print("\n3) Wi-Fi: makin banyak alat, mundur acak dari 16 atau dari 128 slot")
def wifi(n, cw, putaran=6000):
    tabrak = 0
    for _ in range(putaran):
        p = [random.randrange(cw) for _ in range(n)]
        tabrak += p.count(min(p)) > 1
    return tabrak / putaran
for n in (2, 10, 40):
    print(f"   {n:>2} alat: bertabrakan {wifi(n, 16):.0%} (16 slot), {wifi(n, 128):.0%} (128 slot)")

print("\n4) Lompat frekuensi: 79 kanal, 22 di antaranya tertutup Wi-Fi")
for nama, kanal in (("melompat ke semua", list(range(79))), ("menghindari yang buruk", list(range(22, 79)))):
    rusak = sum(random.choice(kanal) < 22 for _ in range(16000)) / 16000
    print(f"   {nama:<23} {rusak:.0%} paket rusak")

print("\n5) TDM E1: 32 slot x 8 bit x 8.000 kali per detik =", f"{32 * 8 * 8000:,} bit per detik")`
  },

  output: `1) CDMA: Ani +1, Budi -1, Citra -1 bicara bersamaan
   di udara: [-1, -1, 3, -1, -1, -1, 3, -1]
   mendengar Ani          +1
   mendengar Budi         -1
   mendengar Citra        -1
   mendengar kode kosong  +0
   kalau semuanya terlambat satu langkah, Ani terdengar -0.88

2) Akses acak: berapa bagian waktu yang benar-benar terpakai?
   beban    ALOHA   berslot   CSMA
    0.1        8%       9%       9%
    0.5       18%      31%      32%
      1       14%      37%      48%
      3        1%      15%      70%

3) Wi-Fi: makin banyak alat, mundur acak dari 16 atau dari 128 slot
    2 alat: bertabrakan 6% (16 slot), 1% (128 slot)
   10 alat: bertabrakan 28% (16 slot), 4% (128 slot)
   40 alat: bertabrakan 79% (16 slot), 15% (128 slot)

4) Lompat frekuensi: 79 kanal, 22 di antaranya tertutup Wi-Fi
   melompat ke semua       28% paket rusak
   menghindari yang buruk  0% paket rusak

5) TDM E1: 32 slot x 8 bit x 8.000 kali per detik = 2,048,000 bit per detik`,

  proyek: [
    {
      nama: 'Aplikasi cuaca dan server yang ramai (percobaan untuk catatan ini)',
      isi: `Aplikasi cuaca Flutter-ku meminta data dari Open-Meteo. Seandainya sepuluh ribu pengguna membuka aplikasinya tepat pukul 06.00, apa yang terjadi?

Itu masalah akses jamak, hanya salurannya bernama "server". Kalau semua yang gagal mencoba lagi **tepat 5 detik** kemudian, mereka bertabrakan lagi bersama-sama, persis seperti ALOHA yang dibebani lewat puncaknya: makin banyak yang mencoba, makin sedikit yang berhasil.

Resepnya sudah ditemukan di Hawaii pada 1970-an untuk radio: mundur dengan lama **acak**, dan gandakan rentangnya setiap kali gagal. Kata "acak" di dokumentasi mudah dilewati begitu saja, padahal itu bagian yang paling penting, dan pengaruhnya bisa dihitung.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memakai kanal Wi-Fi 3 karena "sepi".', kenapa: 'Ia bertumpuk dengan kanal 1 **dan** 6, dan mengganggu keduanya.', benar: 'Pilih 1, 6, atau 11.' },
    { salah: 'Mencoba lagi dengan jeda yang sama.', kenapa: 'Yang bertabrakan akan bertabrakan lagi.', benar: 'Jeda acak yang makin lebar.' },
    { salah: 'Mengira daya pancar besar menyelesaikan stasiun tersembunyi.', kenapa: 'Yang tersembunyi tetap tidak mendengarmu.', benar: 'RTS/CTS, atau pindahkan titik aksesnya.' },
    { salah: 'Memakai TDM untuk pemakai yang jarang bicara.', kenapa: 'Hampir semua slotnya kosong.', benar: 'Akses acak atau TDM statistik.' }
  ],

  analogi: `Bayangkan **jalan sempit satu lajur** dengan mobil dari dua arah.

**TDM**: lampu lalu lintas bergantian. Adil, tetapi kamu menunggu walaupun dari depan kosong.

**CSMA**: lihat dulu, jalan kalau kosong. Kalau dua mobil masuk bersamaan, keduanya mundur. Kalau keduanya lalu menunggu tepat sepuluh detik, mereka bertemu lagi. Jadi masing-masing **melempar dadu**.

**FDM**: melebarkan jalan menjadi dua lajur. Paling enak, kalau lahannya ada.`,

  latihan: [
    'Sepuluh sensor mengirim 20 ms data setiap 10 detik dengan ALOHA polos. Berapa beban G, dan berapa peluang satu pesan selamat?',
    'E1 punya 32 slot, dua dipakai untuk pengaturan. Berapa panggilan suara bersamaan? Berapa Mbps yang terpakai data?',
    'Dengan kode Walsh panjang 4, kirim +1 dari pemakai 1 dan −1 dari pemakai 3. Hitung yang ada di udara, lalu dengarkan pemakai 3.',
    'Tulis simulasi stasiun tersembunyi: dua alat yang tidak saling mendengar, dengan dan tanpa RTS/CTS.',
    'Ruang kelas dengan 60 laptop dan satu titik akses terasa lambat. Susun perbaikannya, dan jelaskan kenapa menambah titik akses di kanal yang sama tidak menolong.'
  ],
  kunci: [
    {
      petunjuk: 'G adalah total waktu bicara dibagi waktu.',
      jawab: `10 × 0,02 / 10 = **0,02**

Selamat: e^(−2 × 0,02) = **96%**

ALOHA sangat sederhana dan cukup baik di beban rendah. Itu alasan LoRaWAN memakainya. Pada 100 sensor: G = 0,2, dan yang selamat tinggal 67%.`
    },
    {
      petunjuk: 'Setiap slot 64 kbps.',
      jawab: `30 slot suara: **30 panggilan**

Data: 30 × 64 = **1,92 Mbps** dari 2,048. Sisanya untuk penyelarasan bingkai dan pensinyalan.`
    },
    {
      petunjuk: 'Baris Walsh 4: [1 1 1 1], [1 −1 1 −1], [1 1 −1 −1], [1 −1 −1 1].',
      jawab: `Pemakai 1 memakai baris ke-2, dan pemakai 3 memakai baris ke-4.

+[1 −1 1 −1] − [1 −1 −1 1] = **[0, 0, 2, −2]**

Dengar pemakai 3: (0·1 + 0·(−1) + 2·(−1) + (−2)·1)/4 = −4/4 = **−1** ✓`
    },
    {
      petunjuk: 'Tabrakan terjadi kalau yang kedua mulai sebelum yang pertama selesai, karena ia tidak mendengarnya.',
      bahasa: 'python',
      kode: `import random
def jalan(rts, beban=0.0012, paket=100, ctl=5, T=400000, benih=3):
    random.seed(benih)
    datang = {n: [] for n in "AC"}
    for n in "AC":
        t = 0
        while t < T: t += random.expovariate(beban); datang[n].append(t)
    acara = sorted((t, n) for n in "AC" for t in datang[n])
    berhasil = tabrak = 0
    sampai, sah = -1.0, False
    for t, n in acara:
        rawan = ctl if rts else paket              # selama ini pihak lain belum tahu
        if t >= sampai:                             # saluran di B memang kosong
            berhasil += sah
            mulai, sampai, sah = t, t + (paket + 2 * ctl if rts else paket), True
        elif t - mulai < rawan:                     # tidak terdengar: ikut memancar
            tabrak += 2 if sah else 1
            sah, sampai = False, max(sampai if not rts else t + ctl, t + (ctl if rts else paket))
        # selain itu: sudah mendengar CTS dari B, jadi menunda (tidak dihitung di sini)
    return berhasil, tabrak
for nama, r in (("tanpa RTS/CTS", False), ("dengan RTS/CTS", True)):
    b, t = jalan(r)
    print(f"{nama:<15} berhasil {b}, terlibat tabrakan {t}")`,
      keluaran: `tanpa RTS/CTS   berhasil 619, terlibat tabrakan 332
dengan RTS/CTS  berhasil 772, terlibat tabrakan 22`,
      catatan: `Dengan RTS/CTS, yang bisa bertabrakan hanya pesan pembuka yang pendek. Sesudah itu semua orang di sekitar B mendengar CTS-nya dan diam.

Untuk paket kecil, RTS/CTS malah memperlambat, karena pembukanya hampir sepanjang datanya. Karena itu biasanya hanya dinyalakan untuk paket besar.`
    },
    {
      petunjuk: 'Hitung waktu udara. Siapa yang menghabiskannya?',
      jawab: `Titik akses kedua di kanal **sama** berbagi udara yang sama. Keduanya saling mendengar dan bergantian, jadi total kapasitasnya tidak bertambah, malah berkurang karena pengumuman tambahannya.

Perbaikan:

1. Pindahkan laptop yang mendukung ke **5 atau 6 GHz**
2. Tambah titik akses di **kanal berbeda**, dengan daya **diturunkan**, supaya setiap laptop memilih yang dekat
3. **Matikan laju lama** (1–11 Mbps). Satu laptop di pojok dengan 6 Mbps memakan waktu udara 50 kali lebih banyak daripada yang 300 Mbps
4. Pakai Wi-Fi 6: OFDMA melayani beberapa laptop dalam satu giliran
5. Kabel untuk proyektor dan komputer meja

Langkah ketiga sering paling terasa dan tidak membutuhkan alat baru.`
    }
  ]
});

TOPICS.push({
  id: 'komdat-bus',
  judul: 'Bus Industri: CAN, Modbus & HART',
  kategori: 'komdat',
  tag: ['CAN bus', 'arbitrase', 'Modbus RTU', 'HART', '4-20 mA', 'PROFINET', 'OPC UA', 'bus lapangan', 'waktu terburuk'],
  ringkas: 'Di pabrik dan mobil, pesan rem tidak boleh kalah cepat dari pesan radio. Bus industri menjamin siapa yang didahulukan.',

  fungsi: `**Menghubungkan mesin, sensor, dan pengendali dengan jaminan waktu dan ketahanan.**

Terpakai di:

- **Mobil dan motor**: puluhan komputer di satu pasang kabel
- **Pabrik**: PLC ke sensor dan penggerak
- **Kilang dan pengolahan air**: 4–20 mA dan HART
- **Panel surya, genset, dan meteran listrik**: Modbus`,

  feynman: {
    inti: `Di kantor, surel yang terlambat dua detik tidak masalah. Di mobil, pesan "rem diinjak" yang terlambat dua detik adalah kecelakaan.

**CAN** punya cara yang sangat cerdik. Semua komputer boleh mulai bicara bersamaan. Mereka menyebutkan **nomor pesannya** bit demi bit sambil mendengarkan kabel. Aturannya: angka 0 selalu mengalahkan angka 1. Yang mendengar 0 padahal ia mengirim 1 langsung **mundur**. Yang nomornya paling kecil menang, dan pesannya **tidak rusak sedikit pun**. Tidak ada waktu yang terbuang.

**Modbus** jauh lebih sederhana: satu pemimpin bertanya, yang lain menjawab. "Alat 3, berapa isi register 40?" Sudah ada sejak 1979 dan dimengerti hampir semua mesin.

**4–20 mA** bahkan lebih tua: suhu diubah menjadi **arus**. 4 mA berarti nol, 20 mA berarti penuh. Kenapa tidak mulai dari 0? Supaya kabel putus (0 mA) bisa dibedakan dari "nilainya nol".`,
    istilah: [
      { awam: 'adu nomor tanpa merusak pesan', teknis: 'arbitrase CAN' },
      { awam: '0 mengalahkan 1 di kabel', teknis: 'dominan / resesif' },
      { awam: 'satu bertanya, yang lain menjawab', teknis: 'master–slave' },
      { awam: 'nilai sebagai arus', teknis: '4–20 mA' },
      { awam: 'data digital menumpang di arus analog', teknis: 'HART' }
    ],
    uji: [
      'Kenapa nomor CAN yang kecil berarti prioritas tinggi?',
      'Kenapa panjang kabel CAN membatasi kecepatannya?',
      'Kenapa arus lebih tahan daripada tegangan untuk kabel sepanjang 500 meter?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat bingkai Modbus dengan tangan, memprioritaskan pesan CAN, dan menghitung waktu tunggu terburuknya.',
    alat: ['Dua modul CAN atau RS-485', 'Python', 'Lembar register sebuah alat Modbus'],
    langkah: [
      { judul: 'Daftar semua pesan', isi: 'Siapa pengirimnya, berapa sering, dan berapa lama boleh terlambat.' },
      { judul: 'Beri nomor', isi: 'Tenggat paling pendek mendapat nomor paling kecil.' },
      { judul: 'Hitung beban bus', isi: 'Jaga di bawah 50–60%.' },
      { judul: 'Hitung yang terburuk', isi: 'Berapa lama pesan paling rendah menunggu saat semua muncul bersamaan?' },
      { judul: 'Baca satu register', isi: 'Kirim bingkai Modbus buatanmu, bandingkan CRC-nya dengan contoh di dokumen.' }
    ],
    cek: [
      'Tahanan 120 ohm di kedua ujung (terukur 60 ohm antara dua kawat)',
      'Nomor register diperiksa: dokumen sering mulai dari 1, kabelnya dari 0',
      'Pesan keselamatan tidak bergantung pada satu bus saja'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: adu nomor tanpa ada yang rusak',

  konsep: `
**CAN**

| Sifat | Nilai |
|---|---|
| Kabel | sepasang berpilin, selisih tegangan |
| Data | 8 byte (CAN FD: 64 byte) |
| Laju | 1 Mbps sampai 40 m, 125 kbps sampai 500 m |
| Alamat | nomor **pesan**, bukan nomor alat |
| Galat | CRC-15, sisipan bit, pengakuan, dan hitungan galat |

Alat yang terus-menerus salah **mengeluarkan dirinya sendiri** dari bus (bus-off), supaya tidak mengganggu yang lain.

**Kenapa panjang kabel membatasi laju**: saat arbitrase, bit dari ujung terjauh harus sampai dan kembali sebelum bitnya berakhir. 40 m × 2 × 5 ns = 400 ns, ditambah rangkaiannya. Pada 1 Mbps hanya ada 1.000 ns.

**Modbus RTU**

\`alamat (1) | fungsi (1) | data | CRC-16 (2, byte rendah dulu)\`

| Fungsi | Guna |
|---|---|
| 01 | baca keluaran (coil) |
| 03 | baca register simpan |
| 04 | baca register masukan |
| 06, 16 | tulis satu, tulis banyak |

Jeda 3,5 huruf menandai akhir bingkai. Modbus TCP membungkus isi yang sama di atas TCP port 502, dan **tidak punya** kata sandi apa pun.

**4–20 mA**

\`nilai = (arus − 4) / 16 × rentang\`

- Di bawah 3,6 mA: kabel putus. Di atas 21 mA: hubung singkat
- Arusnya sama di sepanjang kabel, berapa pun hambatannya
- Alatnya bisa diberi daya lewat dua kabel yang sama

**HART** menumpangkan nada 1.200 Hz (bit 1) dan 2.200 Hz (bit 0) sebesar ±0,5 mA di atas arus itu. Rata-ratanya nol, sehingga alat lama tidak merasakannya.

**Yang lebih baru**: PROFINET dan EtherCAT memakai kabel Ethernet dengan jaminan waktu. OPC UA menyatukan bahasa datanya, dengan enkripsi dan identitas.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def arbitrase(nomor):
    ikut = set(nomor)
    for b in range(10, -1, -1):                          # 11 bit, dari yang terbesar
        kabel = min(n >> b & 1 for n in ikut)            # 0 (dominan) mengalahkan 1
        ikut = {n for n in ikut if n >> b & 1 == kabel}  # yang kalah berhenti bicara
        if len(ikut) == 1: break
    return ikut.pop()`,
      penjelasan: `
\`min\` adalah kabelnya. Secara listrik: siapa pun yang menarik kabel ke 0 menang atas mereka yang membiarkannya di 1. Tidak ada wasit, dan tidak ada komputer pusat.

Yang kalah tahu ia kalah **di bit itu juga**, lalu berhenti sebelum sempat merusak apa pun. Pemenangnya bahkan tidak sadar ada saingan.

Hasil akhirnya selalu nomor terkecil. Jadi menentukan nomor pesan CAN sama dengan menentukan **prioritas** seluruh mobil. Itu dikerjakan di meja rancangan, bukan saat kode ditulis.
`
    }
  ],

  kode: {
    python: String.raw`# Arbitrase CAN, waktu tunggu terburuk, bingkai Modbus, dan 4-20 mA dengan HART
import math
def arbitrase(nomor):
    ikut = set(nomor)
    for b in range(10, -1, -1):
        k = min(n >> b & 1 for n in ikut)
        ikut = {n for n in ikut if n >> b & 1 == k}
    return ikut.pop()
print("1) Empat komputer mobil bicara bersamaan")
antre = {0x0A0: "rem", 0x1F0: "mesin", 0x3C0: "lampu", 0x5E8: "radio"}
urut = []
while antre: n = arbitrase(antre); urut.append(antre.pop(n))
print("   urutan di kabel:", " -> ".join(urut))

PESAN = [("rem", 0x0A0, 8, 10), ("setir", 0x0C0, 8, 10), ("mesin", 0x1F0, 8, 20), ("roda", 0x200, 8, 20), ("pintu", 0x3A0, 2, 100), ("lampu", 0x3C0, 2, 100), ("radio", 0x5E8, 8, 200)]
def lama(byte, kbps): return (55 + 10 * byte) / kbps      # ms, dengan sisipan bit terburuk (11 bit nomor)
print("\n2) Waktu sampai terburuk (ms)")
for kbps in (125, 500):
    beban = sum(lama(b, kbps) / p for _, _, b, p in PESAN)
    h = []
    for i, (nama, _, b, p) in enumerate(PESAN):
        C = lama(b, kbps)
        B = max((lama(x[2], kbps) for x in PESAN[i + 1:]), default=0)
        w = B
        for _ in range(500):
            w2 = B + sum((math.floor((w + 1 / kbps) / x[3]) + 1) * lama(x[2], kbps) for x in PESAN[:i])
            if abs(w2 - w) < 1e-9 or w2 > 1000: break
            w = w2
        h.append(f"{nama} {w2 + C:.1f}" + ("!" if w2 + C > p else ""))
    print(f"   {kbps} kbps, beban {beban:.0%}: " + ", ".join(h))

def crc16(d):
    c = 0xFFFF
    for b in d:
        c ^= b
        for _ in range(8): c = c >> 1 ^ 0xA001 if c & 1 else c >> 1
    return c.to_bytes(2, "little")
print("\n3) Modbus RTU: alat 1, baca 2 register mulai alamat 107")
t = bytes([1, 3, 0, 107, 0, 2]); t += crc16(t)
print("   tanya :", t.hex(" "))
j = bytes([1, 3, 4, 1, 28, 2, 88]); j += crc16(j)
print("   jawab :", j.hex(" "), "-> suhu", int.from_bytes(j[3:5], "big") / 10, "kelembapan", int.from_bytes(j[5:7], "big") / 10)
print("   jawaban diperiksa: CRC", "benar" if crc16(j[:-2]) == j[-2:] else "salah")

print("\n4) Kabel 500 m (hambatan 40 ohm), sensor 0-100 derajat menunjukkan 60")
for beban in (10000, 250):
    v = 6 * beban / (beban + 40)
    print(f"   sinyal 0-10 V, penerima {beban:>5} ohm: terbaca {v * 10:.1f} derajat")
print(f"   sinyal 4-20 mA: {4 + 16 * 0.6:.1f} mA di mana pun -> {(13.6 - 4) / 16 * 100:.1f} derajat")
for ma in (0.0, 3.0, 4.0, 22.5):
    print(f"   {ma:>4} mA -> " + ("kabel putus" if ma < 3.6 else "hubung singkat" if ma > 21 else f"{(ma - 4) / 16 * 100:.1f} derajat"))

n = 1200 * 40
hart = [0.5 * math.sin(2 * math.pi * f * i / n) for f in (1200, 2200) for i in range(n)]
print(f"\n5) Nada HART +-0,5 mA: rata-rata {sum(hart) / len(hart):+.4f} mA, jadi alat analog tetap membaca nilai yang sama")`
  },

  output: `1) Empat komputer mobil bicara bersamaan
   urutan di kabel: rem -> mesin -> lampu -> radio

2) Waktu sampai terburuk (ms)
   125 kbps, beban 34%: rem 2.2, setir 3.2, mesin 4.3, roda 5.4, pintu 6.0, lampu 6.6, radio 6.6
   500 kbps, beban 9%: rem 0.5, setir 0.8, mesin 1.1, roda 1.4, pintu 1.5, lampu 1.6, radio 1.7

3) Modbus RTU: alat 1, baca 2 register mulai alamat 107
   tanya : 01 03 00 6b 00 02 b5 d7
   jawab : 01 03 04 01 1c 02 58 3a 93 -> suhu 28.4 kelembapan 60.0
   jawaban diperiksa: CRC benar

4) Kabel 500 m (hambatan 40 ohm), sensor 0-100 derajat menunjukkan 60
   sinyal 0-10 V, penerima 10000 ohm: terbaca 59.8 derajat
   sinyal 0-10 V, penerima   250 ohm: terbaca 51.7 derajat
   sinyal 4-20 mA: 13.6 mA di mana pun -> 60.0 derajat
    0.0 mA -> kabel putus
    3.0 mA -> kabel putus
    4.0 mA -> 0.0 derajat
   22.5 mA -> hubung singkat

5) Nada HART +-0,5 mA: rata-rata -0.0000 mA, jadi alat analog tetap membaca nilai yang sama`,

  proyek: [
    {
      nama: 'Aplikasi absensi yang mengeluh di iOS (proyek Analisis dan Desain Sistem)',
      isi: `Di mata kuliah Analisis dan Desain Sistem, kelompokku merancang aplikasi absensi. Salah satu keluhan yang tercatat: aplikasinya bermasalah di **iOS**. Setiap merek punya aturannya sendiri, dan kita harus menulis penghubung untuk masing-masing.

Pabrik mengalami hal yang sama selama puluhan tahun: setiap merek mesin punya kabel dan bahasanya sendiri. Modbus menang bukan karena paling canggih. Ia hanya punya beberapa perintah, tanpa kata sandi, dan tanpa satuan. Ia menang karena **terbuka dan sederhana**, sehingga siapa pun bisa memasangnya dalam sehari.

Pelajaran untuk rancangan sistem apa pun: antarmuka yang membosankan dan terdokumentasi baik akan hidup lebih lama daripada yang cerdas tetapi milik satu pihak. Modbus berumur lebih tua daripada aku, dan masih dipasang di alat yang dibuat tahun ini.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Salah satu dalam nomor register.', kenapa: 'Dokumen menulis 40108, dan di kabel alamatnya 107.', benar: 'Kurangi 40001, lalu uji dengan register yang nilainya kamu ketahui.' },
    { salah: 'Memberi nomor CAN menurut urutan pembuatan.', kenapa: 'Pesan radio bisa mendahului rem.', benar: 'Nomor terkecil untuk tenggat terpendek.' },
    { salah: 'Membuka Modbus TCP ke internet.', kenapa: 'Tidak ada kata sandi. Siapa pun bisa mengubah register.', benar: 'Jaringan terpisah, VPN, dan dinding api.' },
    { salah: 'Memasang CAN tanpa dua tahanan ujung.', kenapa: 'Kadang bekerja di meja, gagal di mobil.', benar: 'Ukur 60 ohm antara dua kawat saat mati.' }
  ],

  analogi: `Bayangkan **rapat tanpa pemimpin** dengan aturan aneh.

Kalau beberapa orang ingin bicara, semuanya menyebutkan nomor kartunya **serentak, angka demi angka**. Yang mendengar angka lebih kecil dari angkanya langsung diam. Beberapa detik kemudian tinggal satu orang, dan ia melanjutkan bicara tanpa mengulang apa pun.

Direktur diberi kartu nomor 1, petugas parkir nomor 900. Tidak ada yang tersinggung, dan tidak ada waktu yang hilang. Itulah **arbitrase CAN**.`,

  latihan: [
    'Pesan bernomor 0x123, 0x122, dan 0x1A0 mulai bersamaan. Siapa menang, dan di bit ke berapa masing-masing kalah?',
    'Sensor tekanan 0–16 bar memberi 11,2 mA. Berapa tekanannya? Berapa arus untuk 10 bar?',
    'Buat bingkai Modbus untuk menulis nilai 1 ke register 5 di alat 17 (fungsi 06), tanpa CRC-nya.',
    'Tulis penerima Modbus RTU yang menyusun nilai 32 bit pecahan dari dua register, dan coba keempat kemungkinan urutannya.',
    'Kamu diminta menyambungkan 20 meteran listrik Modbus RTU ke dasbor web. Gambarkan rancangannya, dan hitung selang pembacaan tercepatnya pada 9.600 baud.'
  ],
  kunci: [
    {
      petunjuk: 'Tulis ketiganya dalam 11 bit dan bandingkan dari kiri.',
      jawab: `| Nomor | Biner |
|---|---|
| 0x122 | 001 0010 0010 |
| 0x123 | 001 0010 0011 |
| 0x1A0 | 001 1010 0000 |

0x1A0 kalah di bit ke-4 dari kiri (1 lawan 0). 0x123 kalah di bit terakhir. **0x122 menang.**`
    },
    {
      petunjuk: '(arus − 4)/16 × rentang.',
      jawab: `(11,2 − 4)/16 × 16 = **7,2 bar**

10 bar: 4 + 16 × 10/16 = **14 mA**

Kebetulan rentangnya 16 bar, jadi setiap mA tepat 1 bar. Teknisi menyukai kebetulan seperti itu.`
    },
    {
      petunjuk: 'Alamat, fungsi, alamat register, nilai. Masing-masing dua angka dengan byte besar dulu.',
      jawab: `\`11 06 00 05 00 01\`, lalu dua byte CRC

17 desimal = 0x11. Alat yang berhasil membalas dengan bingkai yang **sama persis**. Itu cara Modbus mengonfirmasi penulisan.`
    },
    {
      petunjuk: 'Dua register = empat byte. Urutan byte dan urutan register bisa berbeda di setiap merek.',
      bahasa: 'python',
      kode: `import struct
def urai(a, b):
    p, q = a.to_bytes(2, "big"), b.to_bytes(2, "big")
    return {
        "ABCD": struct.unpack(">f", p + q)[0],
        "CDAB": struct.unpack(">f", q + p)[0],
        "BADC": struct.unpack(">f", p[::-1] + q[::-1])[0],
        "DCBA": struct.unpack(">f", q[::-1] + p[::-1])[0],
    }
r1, r2 = 0x3D71, 0x435C                       # dari meteran yang layarnya menunjukkan sekitar 220
for nama, v in urai(r1, r2).items():
    masuk = 180 < v < 260
    print(f"{nama}: {v:.6g} {'<- masuk akal untuk tegangan' if masuk else ''}")`,
      keluaran: `ABCD: 0.0589021 
CDAB: 220.24 <- masuk akal untuk tegangan
BADC: 9.37667e+29 
DCBA: 2.20049e+17`,
      catatan: 'Cara mencarinya persis seperti ini: baca register yang nilainya **sudah kamu ketahui** dari layar alatnya, lalu lihat urutan mana yang cocok. Setelah ketemu, semua register lain di alat itu memakai urutan yang sama.'
    },
    {
      petunjuk: 'Hitung waktu satu tanya-jawab dulu.',
      jawab: `Pertanyaan 8 byte, jawaban untuk 10 register 25 byte. Total 33 byte × 10 bit / 9.600 = 34 ms. Tambah waktu alat berpikir (sekitar 50 ms) dan jeda dua kali 3,5 huruf (7 ms): sekitar **91 ms**.

20 meteran × 91 ms = **1,8 detik** per putaran. Pilih 5 atau 10 detik supaya ada ruang untuk pengulangan.

**Rancangan**: 20 meteran di satu garis RS-485 → **gateway** (komputer mini) yang bertanya bergiliran → menyimpan sementara kalau internet putus → MQTT dengan TLS → server dan basis data → dasbor.

Hal yang menentukan keberhasilannya:

- Alamat unik di setiap meteran, dan ditempel stikernya
- Satu meteran yang mati tidak boleh memperlambat yang lain: batas waktu pendek, dan kunjungi lebih jarang
- Dasbor **tidak pernah** berbicara langsung ke meteran
- Tampilkan "terakhir terbaca", bukan hanya nilainya`
    }
  ]
});
