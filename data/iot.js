/* ============================================================
   iot.js — materi Internet of Things
   (Teknik Komputer semester 5)

   Mata kuliah ini TIDAK ada di Informatika. Pokok bahasannya
   mengikuti silabus Teknik Komputer Universitas Brawijaya (2024)
   dan Undip (2020), dengan rujukan:

     - Spesifikasi MQTT 5.0 (OASIS) dan CoAP (RFC 7252)
     - OWASP IoT Top 10 dan NIST IR 8259
     - LoRaWAN Regional Parameters (AS923)
     - Lembar data ESP32, BME280, dan SX1276

   Dasar mikrokontroler, UART, I2C, dan pengenalan MQTT sudah ada
   di mata kuliah Pemrograman Sistem Tertanam. Di sini yang dibahas
   adalah seluruh rantainya, dari sensor sampai keputusan.

   Semua contoh berjalan di komputer sebagai simulasi. Tidak ada
   alat sungguhan yang diukur, dan angka lapangannya angka contoh.
   ============================================================ */

TOPICS.push({
  id: 'iot-arsitektur',
  judul: 'Arsitektur IoT & Perjalanan Satu Data',
  kategori: 'iot',
  tag: ['IoT', 'arsitektur', 'lapisan', 'gateway', 'edge', 'cloud', 'telemetri', 'state machine', 'latensi'],
  ringkas: 'Satu angka suhu melewati lima tempat sebelum menjadi keputusan. Merancang IoT berarti memutuskan apa yang dikerjakan di tempat mana.',

  fungsi: `**Merancang sistem yang menghubungkan benda di lapangan dengan orang yang perlu tahu.**

Terpakai di:

- **Pertanian**: kelembapan tanah menyalakan pompa
- **Gedung**: listrik, suhu, dan pintu terpantau dari satu layar
- **Pabrik**: mesin memberi tahu sebelum rusak
- **Rumah sakit**: suhu kulkas vaksin tidak boleh lolos dari pengawasan`,

  feynman: {
    inti: `Bayangkan **pos ronda di desa besar**.

Setiap pos punya penjaga yang melihat dan mendengar. Itu **alat** dengan sensornya. Penjaga melapor ke balai desa lewat kentongan atau radio. Itu **jaringan**. Balai desa mencatat, menggabungkan laporan, lalu memutuskan. Itu **server**. Warga melihat papan pengumuman. Itu **aplikasi**.

Pertanyaan terpentingnya: **siapa yang boleh memutuskan sendiri?** Kalau ada kebakaran, penjaga harus langsung memukul kentongan, bukan menunggu rapat. Kalau menentukan jadwal ronda bulan depan, serahkan ke balai desa.

Begitu juga alat. Yang mendesak dan sederhana diputuskan **di tempat**. Yang butuh data banyak dan boleh terlambat diputuskan **di server**.`,
    istilah: [
      { awam: 'alat dengan sensor', teknis: 'node / perangkat' },
      { awam: 'penghubung alat kecil ke internet', teknis: 'gateway' },
      { awam: 'memutuskan di dekat alatnya', teknis: 'edge computing' },
      { awam: 'laporan rutin dari alat', teknis: 'telemetri' },
      { awam: 'perintah dari jauh ke alat', teknis: 'perintah turun (downlink)' }
    ],
    uji: [
      'Kenapa pompa air tidak boleh bergantung pada internet untuk **berhenti**?',
      'Apa bedanya telemetri, peristiwa, dan perintah?',
      'Kapan gateway diperlukan, dan kapan alat bisa langsung ke internet?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menggambar arsitektur IoT, membagi tugas antar-lapisan, dan menghitung data serta biayanya sebelum membeli apa pun.',
    alat: ['Kertas atau alat diagram', 'Python', 'Opsional: ESP32 dan satu sensor'],
    langkah: [
      { judul: 'Tulis keputusannya dulu', isi: '"Kalau tanah kering, siram 10 menit." Bukan "ingin memasang sensor kelembapan".' },
      { judul: 'Beri tenggat', isi: 'Berapa lama keputusan itu boleh terlambat? Di bawah satu detik berarti harus di alat.' },
      { judul: 'Hitung datanya', isi: 'ukuran pesan × pesan per hari × jumlah alat. Sering kali jauh lebih kecil dari dugaan.' },
      { judul: 'Tanyakan "kalau putus?"', isi: 'Untuk setiap panah di gambarmu, tulis apa yang terjadi kalau panah itu hilang satu jam.' },
      { judul: 'Mulai dari satu alat', isi: 'Satu alat yang berjalan sebulan mengajarkan lebih banyak daripada seratus alat di atas kertas.' }
    ],
    cek: [
      'Setiap sensor punya keputusan yang memakainya',
      'Bagian yang berbahaya tetap aman tanpa internet',
      'Ada rencana mengganti baterai dan memperbarui program'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: mesin keadaan sebuah alat',

  konsep: `
**Lapisan**

| Lapisan | Isi | Contoh |
|---|---|---|
| Perangkat | sensor, aktuator, mikrokontroler | ESP32, sensor suhu, katup |
| Jaringan | cara data keluar dari lapangan | Wi-Fi, LoRa, seluler, gateway |
| Pesan | mengantar dan mengantre | broker MQTT |
| Pengolahan | menyimpan, memeriksa aturan | basis data deret waktu |
| Aplikasi | dasbor, notifikasi, laporan | web, ponsel |

**Tiga jenis pesan**

| Jenis | Sifat | Kalau hilang |
|---|---|---|
| Telemetri | rutin, banyak | tidak apa-apa, sebentar lagi ada yang baru |
| Peristiwa | jarang, penting | tidak boleh hilang |
| Perintah | dari server ke alat | harus dikonfirmasi, dan aman diulang |

**Di mana memutuskan**

| Pertimbangan | Di alat | Di server |
|---|---|---|
| Tenggat | milidetik–detik | detik–jam |
| Tanpa internet | tetap jalan | berhenti |
| Data yang dibutuhkan | miliknya sendiri | gabungan banyak alat |
| Mengubah aturannya | perlu pembaruan alat | mudah |

**Mesin keadaan di alat**

Program alat yang andal hampir selalu berupa mesin keadaan: MULAI → MENYAMBUNG → BEKERJA → PUTUS → MENYAMBUNG. Setiap keadaan punya batas waktu, supaya tidak ada tempat untuk macet selamanya.

**Bayangan perangkat (device shadow)**

Server menyimpan dua hal untuk setiap alat: keadaan **yang diinginkan** dan **yang dilaporkan**. Kalau alatnya sedang tidur, perintahnya menunggu di sana. Saat bangun, alat membandingkan keduanya dan mengejar selisihnya.

**Kenapa banyak proyek IoT berhenti setelah percobaan**

Bukan karena teknologinya, melainkan karena tidak ada yang mengganti baterai, tidak ada yang melihat dasbornya, atau datanya tidak mengubah keputusan apa pun.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def langkah(k, kejadian, sekarang):
    if k.nama == "MENYAMBUNG":
        if kejadian == "tersambung":     return pindah(k, "BEKERJA", sekarang)
        if sekarang - k.sejak > 30:      return pindah(k, "TIDUR", sekarang)     # menyerah dulu
    elif k.nama == "BEKERJA":
        if kejadian == "putus":          return pindah(k, "MENYAMBUNG", sekarang)
    elif k.nama == "TIDUR":
        if sekarang - k.sejak > k.jeda:  return pindah(k, "MENYAMBUNG", sekarang)
    return k`,
      penjelasan: `
Setiap keadaan menjawab dua pertanyaan: **kejadian apa** yang membuatnya pindah, dan **berapa lama** ia boleh berada di sana.

Pertanyaan kedua yang sering dilupakan. Program alat pemula biasanya berisi \`while (belum tersambung) {}\`. Kalau Wi-Fi-nya mati, alat itu macet selamanya, termasuk bagian yang seharusnya mematikan pompa.

\`k.jeda\` sebaiknya bertambah setiap kali gagal: 10 detik, 20, 40, sampai beberapa menit. Tanpa itu, seribu alat yang putus bersamaan akan menyerbu servernya bersamaan pula.
`
    }
  ],

  kode: {
    python: String.raw`# Menghitung data, membagi keputusan, dan alat yang putus-sambung
import random
random.seed(5)

print("1) Seberapa banyak datanya? (pesan 60 byte + 40 byte bungkus)")
for nama, alat, detik in (("kebun: 20 sensor tiap 10 menit", 20, 600), ("gedung: 300 sensor tiap menit", 300, 60), ("pabrik: 50 mesin 100x per detik", 50, 0.01)):
    sehari = alat * 86400 / detik
    print(f"   {nama:<33} {sehari:>13,.0f} pesan/hari = {sehari * 100 / 1e6:>10,.2f} MB/hari")

print("\n2) Keputusan mana dikerjakan di mana?")
KEPUTUSAN = [("hentikan motor saat macet", 0.05, 1, True), ("matikan pompa saat tangki penuh", 2, 1, True),
             ("siram kalau tanah kering", 600, 1, False), ("perkirakan panen dari semua lahan", 86400, 50, False)]
for nama, tenggat, sumber, bahaya in KEPUTUSAN:
    tempat = "alat" if bahaya or tenggat < 1 else ("server" if sumber > 1 else "alat atau server")
    print(f"   {nama:<35} tenggat {tenggat:>7} s -> {tempat}")

print("\n3) Pompa yang dimatikan lewat internet, tangki 500 L diisi 25 L/menit (30 hari)")
def sebulan(lokal):
    meluap = 0
    for _ in range(30 * 4):                                # empat pengisian per hari
        putus = random.random() < 0.03                     # 3% kemungkinan jaringan sedang putus
        lama = random.expovariate(1 / 40) if putus else 0  # menit
        meluap += 0 if lokal else 25 * lama
    return meluap
print(f"   keputusan di server: {sebulan(False):.0f} liter meluap")
print(f"   keputusan di alat  : {sebulan(True):.0f} liter meluap")

print("\n4) Seribu alat putus bersamaan, lalu menyambung lagi")
def serbu(mundur):
    detik = [0] * 600
    for _ in range(1000):
        t, jeda = random.random(), 5
        while t < 600:
            detik[int(t)] += 1
            if t > 60 and random.random() < 0.9:           # server pulih pada detik ke-60
                break
            t += random.uniform(0, jeda) if mundur else 5
            jeda = min(jeda * 2, 120)
    return max(detik[60:]), sum(detik[:60])
for nama, m in (("coba lagi tiap 5 detik", False), ("jeda bertambah dan diacak", True)):
    puncak, sia = serbu(m)
    print(f"   {nama:<26} puncak sesudah pulih {puncak} sambungan/detik, percobaan sia-sia {sia}")`
  },

  output: `1) Seberapa banyak datanya? (pesan 60 byte + 40 byte bungkus)
   kebun: 20 sensor tiap 10 menit            2,880 pesan/hari =       0.29 MB/hari
   gedung: 300 sensor tiap menit           432,000 pesan/hari =      43.20 MB/hari
   pabrik: 50 mesin 100x per detik     432,000,000 pesan/hari =  43,200.00 MB/hari

2) Keputusan mana dikerjakan di mana?
   hentikan motor saat macet           tenggat    0.05 s -> alat
   matikan pompa saat tangki penuh     tenggat       2 s -> alat
   siram kalau tanah kering            tenggat     600 s -> alat atau server
   perkirakan panen dari semua lahan   tenggat   86400 s -> server

3) Pompa yang dimatikan lewat internet, tangki 500 L diisi 25 L/menit (30 hari)
   keputusan di server: 7038 liter meluap
   keputusan di alat  : 0 liter meluap

4) Seribu alat putus bersamaan, lalu menyambung lagi
   coba lagi tiap 5 detik     puncak sesudah pulih 1000 sambungan/detik, percobaan sia-sia 12000
   jeda bertambah dan diacak  puncak sesudah pulih 27 sambungan/detik, percobaan sia-sia 5269`,

  proyek: [
    {
      nama: 'Aplikasi cuaca Flutter (tugas Pemrograman Mobile)',
      isi: `Aplikasi cuacaku mengambil suhu dari Open-Meteo. Aku hanya melihat ujungnya: satu permintaan, satu jawaban JSON.

Setelah mempelajari topik ini, aku bisa membayangkan sisanya. Di baliknya ada **perangkat** (stasiun cuaca dan satelit), **jaringan** yang mengirim datanya, **pengolahan** yang menggabungkan jadi model, dan **aplikasi**. Aplikasiku hanya lapisan terakhir dari rantai yang sama persis dengan sistem IoT.

Bedanya, suhu yang kutampilkan adalah hasil **model** untuk satu kotak wilayah, bukan ukuran di halaman rumah penggunanya. Kalau suatu saat aku memasang satu sensor sendiri dan membandingkannya, selisihnya akan mengajarkan lebih banyak tentang data daripada angkanya sendiri.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memulai dari sensornya.', kenapa: 'Datanya terkumpul, tetapi tidak ada yang tahu untuk apa.', benar: 'Mulai dari keputusan yang ingin diperbaiki.' },
    { salah: 'Menaruh semua keputusan di server.', kenapa: 'Internet putus berarti pompa tidak bisa berhenti.', benar: 'Yang berbahaya selalu diputuskan di alat.' },
    { salah: 'Mengirim setiap bacaan.', kenapa: 'Boros baterai dan kuota, padahal suhu tidak berubah tiap detik.', benar: 'Kirim kalau berubah cukup banyak, ditambah satu pesan "aku masih hidup".' },
    { salah: 'Menunggu sambungan tanpa batas waktu.', kenapa: 'Satu gangguan membuat alatnya macet sampai ada yang menekan reset.', benar: 'Setiap keadaan punya batas waktu.' }
  ],

  analogi: `Bayangkan **tubuhmu saat menyentuh panci panas**.

Tanganmu ditarik **sebelum** otakmu sadar. Keputusannya diambil sumsum tulang belakang, karena menunggu otak terlalu lama. Itulah keputusan di alat.

Setelah itu otak mencatat: "jangan memegang panci tanpa kain". Itulah keputusan di server: lebih lambat, lebih pintar, dan berlaku untuk lain kali.`,

  latihan: [
    'Rancang pemantau kulkas vaksin: 2–8°C, peringatan paling lambat 5 menit, listrik bisa padam. Apa yang dikerjakan di alat dan di server?',
    'Lima puluh alat mengirim 80 byte tiap 5 menit lewat kartu seluler. Berapa kuota per alat per bulan kalau bungkus pesannya 60 byte?',
    'Kenapa perintah "naikkan 1 derajat" lebih berbahaya daripada "atur ke 24 derajat"?',
    'Buat program yang hanya mengirim kalau suhunya berubah 0,3 derajat atau sudah 30 menit diam. Berapa pesan yang dihemat, dan berapa kesalahan terbesarnya?',
    'Pemilik kebun meminta "dasbor dengan 40 grafik". Pertanyaan apa yang kamu ajukan sebelum membuatnya?'
  ],
  kunci: [
    {
      petunjuk: 'Bayangkan listrik dan internet mati bersamaan. Siapa yang masih bisa memperingatkan?',
      jawab: `**Di alat**: membaca suhu tiap 30 detik, membunyikan alarm kalau di luar rentang selama 2 menit, menyimpan catatan ke kartu memori, dan baterai cadangan minimal 24 jam.

**Di server**: mengirim pesan ke petugas, menyimpan riwayat untuk laporan, dan yang terpenting: memberi peringatan kalau alatnya **tidak melapor** selama 5 menit. Alat yang mati tidak bisa melaporkan bahwa ia mati.

Jeda 2 menit mencegah alarm palsu setiap kali pintunya dibuka.`
    },
    {
      petunjuk: '(isi + bungkus) × pesan per bulan.',
      jawab: `140 byte × 12 × 24 × 30 = 140 × 8.640 = **1,2 MB per bulan**

Sangat kecil. Yang mahal biasanya bukan kuotanya, melainkan biaya aktif kartu dan energi modemnya. Sambungan TLS baru di setiap pesan menambah sekitar 5 KB, dan totalnya melonjak menjadi 45 MB. Pertahankan sambungannya, atau kirim beberapa bacaan sekaligus.`
    },
    {
      petunjuk: 'Apa yang terjadi kalau pesannya terkirim dua kali?',
      jawab: `Jaringan sering mengirim ulang pesan yang sebenarnya sudah sampai.

- "Naikkan 1 derajat" dua kali: naik **2** derajat
- "Atur ke 24 derajat" dua kali: tetap 24

Yang kedua **idempoten**: aman diulang. Semua perintah ke alat sebaiknya menyebut keadaan akhir yang diinginkan. Kalau terpaksa memakai perintah relatif, beri nomor unik dan minta alat mengabaikan nomor yang sudah dikerjakan.`
    },
    {
      petunjuk: 'Simpan nilai terakhir yang dikirim dan kapan, lalu bandingkan setiap bacaan baru.',
      bahasa: 'python',
      kode: `import math
import random
random.seed(2)
suhu = [27 + 4 * math.sin((m - 480) / 1440 * 2 * math.pi) + random.gauss(0, 0.05) for m in range(1440)]
kirim, terakhir, kapan, salah = 0, None, -999, []
for m, s in enumerate(suhu):
    if terakhir is None or abs(s - terakhir) >= 0.3 or m - kapan >= 30:
        terakhir, kapan = s, m
        kirim += 1
    salah.append(abs(s - terakhir))
print(f"dibaca {len(suhu)} kali, dikirim {kirim} kali ({1 - kirim / len(suhu):.0%} dihemat)")
print(f"selisih terbesar di server {max(salah):.2f}, rata-rata {sum(salah) / len(salah):.2f} derajat")`,
      keluaran: `dibaca 1440 kali, dikirim 59 kali (96% dihemat)
selisih terbesar di server 0.30, rata-rata 0.10 derajat`,
      catatan: `Selisih terbesarnya dijamin di bawah ambang, jadi kamu tahu persis apa yang dikorbankan.

Batas 30 menit itu penting. Tanpanya, server tidak bisa membedakan "suhunya tetap" dan "alatnya mati".`
    },
    {
      petunjuk: 'Tanyakan keputusannya, bukan grafiknya.',
      jawab: `1. Keputusan apa yang kamu ambil setiap pagi dari data ini?
2. Angka berapa yang membuatmu pergi ke lahan? (itu menjadi **peringatan**, bukan grafik)
3. Siapa yang melihatnya, dan lewat ponsel atau komputer?
4. Kalau hanya boleh tiga angka, mana yang kamu pilih?
5. Apa yang kamu lakukan sekarang tanpa sistem ini?

Biasanya hasilnya satu layar dengan tiga angka besar dan dua peringatan. Tiga puluh tujuh grafik lainnya tetap tersimpan untuk saat dibutuhkan, tetapi tidak di halaman depan.`
    }
  ]
});

TOPICS.push({
  id: 'iot-sensor',
  judul: 'Sensor, Kalibrasi & Data yang Bisa Dipercaya',
  kategori: 'iot',
  tag: ['sensor', 'akurasi', 'presisi', 'resolusi', 'kalibrasi', 'penyimpangan', 'filter median', 'pencilan', 'validasi'],
  ringkas: 'Angka dengan dua desimal bukan berarti benar. Bagian ini tentang mengetahui seberapa salah sensormu, dan membuatnya lebih benar.',

  fungsi: `**Mengubah bacaan mentah menjadi angka yang layak dipakai mengambil keputusan.**

Terpakai di:

- **Memilih sensor** sesuai kebutuhan, bukan yang paling mahal
- **Mengalibrasi** alat rakitan sendiri
- **Membuang bacaan aneh** sebelum membunyikan alarm
- **Menulis laporan** dengan ketelitian yang jujur`,

  feynman: {
    inti: `Bayangkan **timbangan di kamar mandi** yang selalu menunjukkan 2 kg lebih berat. Ia konsisten, hanya salah. Itu **presisi** tetapi tidak **akurat**. Setelah kamu tahu selisihnya, tinggal dikurangi 2.

Timbangan lain menunjukkan angka yang berbeda-beda setiap kali diinjak, tetapi rata-ratanya benar. Itu akurat tetapi tidak presisi. Obatnya: timbang beberapa kali, lalu rata-ratakan.

**Kalibrasi** adalah membandingkan dengan sesuatu yang kamu tahu pasti benar. Air es adalah 0 derajat. Air mendidih di pantai adalah 100. Dua titik itu cukup untuk memperbaiki termometer murah.

Dan kadang sensor **berbohong total**: kabelnya longgar, lalu keluar −127 atau 85. Angka seperti itu harus dikenali dan dibuang, bukan dirata-ratakan.`,
    istilah: [
      { awam: 'dekat dengan yang sebenarnya', teknis: 'akurasi' },
      { awam: 'konsisten setiap kali diukur', teknis: 'presisi' },
      { awam: 'langkah terkecil yang terbaca', teknis: 'resolusi' },
      { awam: 'membandingkan dengan yang pasti benar', teknis: 'kalibrasi' },
      { awam: 'perlahan bergeser seiring waktu', teknis: 'penyimpangan (drift)' }
    ],
    uji: [
      'Kenapa sensor beresolusi 0,01 derajat bisa tetap meleset 2 derajat?',
      'Kenapa median lebih baik daripada rata-rata untuk membuang pencilan?',
      'Kenapa sensor suhu di dalam kotak alat selalu terbaca terlalu panas?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengalibrasi sensor dua titik, menyaring bacaan aneh, dan menuliskan ketidakpastiannya.',
    alat: ['Dua sensor suhu', 'Termometer yang dipercaya', 'Air es', 'Python'],
    langkah: [
      { judul: 'Bandingkan dua sensor', isi: 'Letakkan berdampingan sejam. Selisih rata-ratanya adalah kesalahan tetap, dan goyangannya adalah derau.' },
      { judul: 'Ambil dua titik acuan', isi: 'Air es yang diaduk (0°C) dan air hangat dengan termometer tepercaya. Tunggu sampai stabil.' },
      { judul: 'Hitung koreksinya', isi: `\`benar = a × terbaca + b\`. Simpan a dan b di alatnya.` },
      { judul: 'Pasang penyaring', isi: 'Tolak yang di luar rentang fisik, tolak lompatan yang mustahil, lalu ambil median lima bacaan.' },
      { judul: 'Ulangi tiap beberapa bulan', isi: 'Catat tanggalnya. Sensor kelembapan dan gas bergeser paling cepat.' }
    ],
    cek: [
      'Sensor jauh dari sumber panas alatnya sendiri',
      'Bacaan gagal dilaporkan sebagai "tidak ada", bukan sebagai 0',
      'Angka yang ditampilkan tidak lebih teliti dari sensornya'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: penyaring bacaan',

  konsep: `
**Membaca lembar data**

| Istilah | Contoh (sensor suhu murah) |
|---|---|
| Rentang | −40 sampai 85°C |
| Resolusi | 0,1°C |
| Akurasi | ±0,5°C di 25°C, ±2°C di ujung rentang |
| Pengulangan | ±0,2°C |
| Waktu tanggap | 5–30 detik, di udara diam lebih lama |
| Penyimpangan | ±0,1°C per tahun |

Angka akurasi yang ditulis besar biasanya hanya berlaku di tengah rentang. Selalu baca kurvanya.

**Sensor yang sering dipakai**

| Yang diukur | Sensor | Catatan |
|---|---|---|
| Suhu air | DS18B20 | 85°C berarti belum mengukur, −127 berarti kabel putus |
| Suhu dan kelembapan udara | SHT3x, BME280 | jauh lebih baik daripada DHT11 |
| Jarak | HC-SR04, VL53L0X | ultrasonik dan cahaya |
| Kelembapan tanah | kapasitif | jenis resistif cepat berkarat |
| Arus listrik | INA219 (DC), PZEM (AC) | |
| Gas | MQ-xx | perlu pemanasan, tidak khusus satu gas |

**Tahap pembersihan**

1. **Rentang**: suhu udara 140°C pasti salah
2. **Laju**: suhu kolam tidak bisa naik 5 derajat dalam satu menit
3. **Median** dari beberapa bacaan: membuang lonjakan tunggal
4. **Rata-rata bergerak**: menghaluskan derau yang tersisa
5. **Tandai**, jangan hapus: simpan data mentah dan alasannya ditolak

**Rata-rata mengurangi derau, bukan kesalahan tetap**

Merata-ratakan n bacaan mengecilkan derau menjadi \`1/√n\`. Kesalahan tetap tidak berubah sedikit pun, berapa kali pun diulang.

**Ketidakpastian**: laporkan "24,3 ± 0,5°C", bukan "24,31". Dua ruangan yang berbeda 0,2 derajat dengan sensor ±0,5 **belum terbukti berbeda**.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`from statistics import median

class Saring:
    def __init__(self, bawah, atas, laju):
        self.b, self.a, self.laju, self.isi, self.lama = bawah, atas, laju, [], None
    def masuk(self, x, dt):
        if x is None or not self.b <= x <= self.a:
            return None, "di luar rentang"
        if self.lama is not None and abs(x - self.lama) > self.laju * dt:
            self.lama = x                      # ingat dulu: kalau berulang, berarti memang berubah
            return None, "melompat"
        self.lama = x
        self.isi = (self.isi + [x])[-5:]
        return median(self.isi), "baik"`,
      penjelasan: `
Baris yang paling mudah salah ada di pemeriksaan lompatan: \`self.lama = x\` tetap dijalankan walaupun bacaannya ditolak.

Tanpa baris itu, kalau suhunya **memang** berubah besar (sensor dipindahkan ke ruangan lain), semua bacaan berikutnya ditolak selamanya, karena terus dibandingkan dengan nilai lama yang sudah tidak berlaku.

Dengan baris itu, paling banyak satu bacaan baik ikut terbuang, yaitu yang datang tepat sesudah lompatan. Penyaring yang baik harus bisa **berubah pikiran**.
`
    }
  ],

  kode: {
    python: String.raw`# Akurasi dan presisi, kalibrasi, penyaring, dan rata-rata
import math
import random
from statistics import mean, median, pstdev
random.seed(11)

print("1) Tiga sensor mengukur air 25,00 derajat, masing-masing 200 kali")
for nama, geser, derau in (("A", 1.8, 0.05), ("B", 0.05, 0.9), ("C", 0.1, 0.1)):
    x = [25 + geser + random.gauss(0, derau) for _ in range(200)]
    print(f"   sensor {nama}: rata-rata {mean(x):.2f}, simpangan {pstdev(x):.2f} -> {'akurat' if abs(mean(x) - 25) < 0.3 else 'TIDAK akurat'}, {'presisi' if pstdev(x) < 0.3 else 'TIDAK presisi'}")

print("\n2) Kalibrasi dua titik")
def sensor(t):
    return 1.04 * t - 1.3 + random.gauss(0, 0.08)
def rata(t, n=20):
    return mean(sensor(t) for _ in range(n))
u0, u50 = rata(0), rata(50)
a = 50 / (u50 - u0)
b = -a * u0
print(f"   air es terbaca {u0:.2f}, air 50 derajat terbaca {u50:.2f} -> koreksi {a:.4f} x + {b:.3f}")
for t in (10, 28, 37, 70):
    m = rata(t)
    print(f"   sebenarnya {t}: mentah {m:.2f} (meleset {m - t:+.2f}), dikoreksi {a * m + b:.2f} (meleset {a * m + b - t:+.2f})")

print("\n3) Penyaring pada suhu kolam dengan gangguan")
data = [28.1, 28.2, 28.1, -127.0, 28.3, 85.0, 28.2, 33.9, 28.3, 28.4, 28.3]
isi, lama = [], None
for x in data:
    if not 0 <= x <= 45:
        status = "di luar rentang"
    elif lama is not None and abs(x - lama) > 1:
        status, lama = "melompat", x
        if len(isi) and abs(x - isi[-1]) < 1:
            lama = x
    else:
        status, lama = "baik", x
        isi.append(x)
    print(f"   {x:7.1f}  {status:<16} median {median(isi[-5:]):.1f}")
print(f"   rata-rata tanpa penyaring: {mean(data):.1f} derajat")

print("\n4) Merata-ratakan sensor yang meleset 0,5 dan berderau 0,4")
for n in (1, 4, 16, 100):
    e = [abs(mean(20.5 + random.gauss(0, 0.4) for _ in range(n)) - 20) for _ in range(400)]
    print(f"   {n:>3} bacaan: derau tinggal {0.4 / math.sqrt(n):.2f}, tetapi tetap meleset {mean(e):.2f}")`
  },

  output: `1) Tiga sensor mengukur air 25,00 derajat, masing-masing 200 kali
   sensor A: rata-rata 26.81, simpangan 0.05 -> TIDAK akurat, presisi
   sensor B: rata-rata 25.01, simpangan 0.86 -> akurat, TIDAK presisi
   sensor C: rata-rata 25.10, simpangan 0.10 -> akurat, presisi

2) Kalibrasi dua titik
   air es terbaca -1.30, air 50 derajat terbaca 50.69 -> koreksi 0.9617 x + 1.252
   sebenarnya 10: mentah 9.08 (meleset -0.92), dikoreksi 9.99 (meleset -0.01)
   sebenarnya 28: mentah 27.82 (meleset -0.18), dikoreksi 28.00 (meleset +0.00)
   sebenarnya 37: mentah 37.20 (meleset +0.20), dikoreksi 37.03 (meleset +0.03)
   sebenarnya 70: mentah 71.50 (meleset +1.50), dikoreksi 70.01 (meleset +0.01)

3) Penyaring pada suhu kolam dengan gangguan
      28.1  baik             median 28.1
      28.2  baik             median 28.1
      28.1  baik             median 28.1
    -127.0  di luar rentang  median 28.1
      28.3  baik             median 28.1
      85.0  di luar rentang  median 28.1
      28.2  baik             median 28.2
      33.9  melompat         median 28.2
      28.3  melompat         median 28.2
      28.4  baik             median 28.2
      28.3  baik             median 28.3
   rata-rata tanpa penyaring: 19.8 derajat

4) Merata-ratakan sensor yang meleset 0,5 dan berderau 0,4
     1 bacaan: derau tinggal 0.40, tetapi tetap meleset 0.55
     4 bacaan: derau tinggal 0.20, tetapi tetap meleset 0.50
    16 bacaan: derau tinggal 0.10, tetapi tetap meleset 0.51
   100 bacaan: derau tinggal 0.04, tetapi tetap meleset 0.50`,

  proyek: [
    {
      nama: 'Kalkulator BMI (situs Flask, proyek kelompok)',
      isi: `Situs BMI kelompokku menghitung rata-rata, median, dan modus sekelompok orang. Kalau ada data yang **gagal dibaca**, programnya memasukkan angka **0**. Seseorang dengan berat nol kilogram ikut dirata-ratakan.

Itu kesalahan yang sama persis dengan sensor yang mengirim 0 saat kabelnya putus. Komputer tidak bisa membedakan "nol" dan "tidak tahu" kalau kita sendiri tidak membedakannya.

Setelah mempelajari penyaring di atas, aturannya jelas: data yang gagal diberi tanda **None** beserta alasannya, tidak pernah angka yang tampak wajar. Lalu tampilkan juga berapa data yang dibuang. "Rata-rata 21,97 dari 4 orang, 1 data tidak terbaca" jauh lebih jujur daripada satu angka saja.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengira resolusi sama dengan akurasi.', kenapa: 'Dua desimal hanya berarti langkahnya kecil. Angkanya tetap bisa meleset 2 derajat.', benar: 'Lihat baris "accuracy" di lembar data.' },
    { salah: 'Mengirim 0 saat sensor gagal.', kenapa: 'Nol adalah suhu yang sah, dan alarmnya salah arah.', benar: 'Kirim "tidak ada data" beserta sebabnya.' },
    { salah: 'Menaruh sensor suhu di sebelah ESP32.', kenapa: 'Chip Wi-Fi memanaskan udara di sekitarnya 2 sampai 5 derajat.', benar: 'Beri jarak, lubang udara, atau kabel pendek.' },
    { salah: 'Mengalibrasi sekali seumur hidup.', kenapa: 'Sensor bergeser, terutama kelembapan, pH, dan gas.', benar: 'Jadwalkan dan catat tanggalnya.' }
  ],

  analogi: `Bayangkan **pemanah**.

Semua anak panahnya menancap rapat di pojok kiri atas: **presisi**, tidak akurat. Geser bidikannya sekali, dan semuanya masuk ke tengah. Itulah **kalibrasi**.

Pemanah lain anak panahnya tersebar di seluruh papan, tetapi titik tengah sebarannya tepat di pusat: **akurat**, tidak presisi. Untuknya, satu panah tidak berarti apa-apa. Lihat sepuluh.

Anak panah yang menancap di pohon sebelah bukan bagian dari keduanya. Itu **pencilan**, dan harus ditanyakan kenapa.`,

  latihan: [
    'Sensor membaca 1,2 di air es dan 98,9 di air mendidih (100°C). Berapa suhu sebenarnya kalau terbaca 36,0?',
    'Dua kamar terukur 26,4 dan 26,9 dengan sensor ±0,5. Bolehkah menyimpulkan yang kedua lebih panas?',
    'Berapa bacaan yang harus dirata-ratakan supaya derau 0,8 menjadi 0,1? Apa yang tidak bisa diperbaiki dengan cara itu?',
    'Buat program yang mendeteksi sensor yang mulai menyimpang dengan membandingkan tiga sensor yang berdekatan.',
    'Sensor kelembapan tanah memberi angka 0–1023. Bagaimana mengubahnya menjadi "persen air" yang berarti, dengan alat dapur?'
  ],
  kunci: [
    {
      petunjuk: 'Dua titik menentukan satu garis.',
      jawab: `a = 100 / (98,9 − 1,2) = 1,0235

b = −1,0235 × 1,2 = −1,228

Suhu = 1,0235 × 36,0 − 1,228 = **35,6°C**

Ingat bahwa air mendidih pada 100°C hanya di dekat permukaan laut. Di ketinggian 1.500 m titik didihnya sekitar 95°C. Kalibrasi dengan angka yang salah membuat sensor yang tadinya lumayan menjadi salah dengan yakin.`
    },
    {
      petunjuk: 'Gambarkan rentang kemungkinan keduanya.',
      jawab: `Yang pertama antara 25,9 dan 26,9. Yang kedua antara 26,4 dan 27,4. Rentangnya **bertumpuk**, jadi belum boleh.

Cara mengetahuinya: **tukar** kedua sensornya. Kalau selisihnya ikut berpindah, yang berbeda sensornya. Kalau selisihnya tetap di kamar yang sama, kamarnya memang lebih panas.`
    },
    {
      petunjuk: 'Derau mengecil dengan akar jumlah bacaan.',
      jawab: `0,8 / √n = 0,1 → n = **64 bacaan**

Yang tidak bisa diperbaiki: kesalahan tetap (kalibrasi), penyimpangan, dan letak sensor yang salah. Rata-rata dari 64 bacaan sensor yang menempel di dinding panas tetap suhu dinding.`
    },
    {
      petunjuk: 'Ambil median ketiganya sebagai acuan, lalu lihat selisih setiap sensor dalam jangka panjang.',
      bahasa: 'python',
      kode: `import math
import random
random.seed(9)
hari, selisih, lapor = 120, [[], [], []], None
for h in range(hari):
    asli = 27 + 2 * math.sin(h / 9)
    x = [asli + 0.10 + random.gauss(0, 0.15), asli - 0.05 + random.gauss(0, 0.15),
         asli + 0.02 + max(0, h - 50) * 0.012 + random.gauss(0, 0.15)]       # sensor 3 mulai bergeser hari ke-50
    tengah = sorted(x)[1]
    for i in range(3):
        selisih[i].append(x[i] - tengah)
    if h >= 30 and lapor is None:
        for i in range(3):
            awal, kini = sum(selisih[i][:20]) / 20, sum(selisih[i][-14:]) / 14
            if abs(kini - awal) > 0.25:
                lapor = (h, i + 1, kini - awal)
print(f"hari ke-{lapor[0]}: sensor {lapor[1]} bergeser {lapor[2]:+.2f} derajat")`,
      keluaran: 'hari ke-92: sensor 3 bergeser +0.26 derajat',
      catatan: `Median dipakai karena satu sensor yang salah tidak bisa menariknya. Dengan rata-rata, sensor yang menyimpang ikut menggeser acuannya sendiri dan lebih lama ketahuan.

Dengan dua sensor kamu hanya tahu bahwa ada yang salah. Dengan **tiga** kamu tahu yang mana.`
    },
    {
      petunjuk: 'Buat dua titik acuan sendiri: kering dan jenuh.',
      jawab: `1. Ambil tanah dari lahannya. Keringkan di oven atau jemur sampai beratnya tidak berubah. Itu titik 0%
2. Timbang tanah kering, misalnya 400 g. Tambahkan air 40 g: itu **10% berat**
3. Aduk rata, diamkan sejam, baca sensornya
4. Ulangi di 20% dan 30%, lalu buat garis atau kurva dari keempat titiknya

Dengan timbangan dapur kamu mendapat angka yang berarti untuk tanah **itu**. Tanah berpasir dan tanah liat butuh kalibrasi berbeda. Karena itu angka "persen" bawaan pustaka sensor hampir tidak ada artinya.`
    }
  ]
});

TOPICS.push({
  id: 'iot-mqtt',
  judul: 'MQTT Mendalam: Topik, QoS, Retain & Pesan Wasiat',
  kategori: 'iot',
  tag: ['MQTT', 'broker', 'publish subscribe', 'QoS', 'retain', 'last will', 'wildcard', 'sesi', 'topik'],
  ringkas: 'MQTT adalah kantor pos untuk alat. Pengirim tidak perlu tahu siapa penerimanya, dan pesan tetap sampai walaupun jaringannya buruk.',

  fungsi: `**Menghubungkan banyak alat dan aplikasi tanpa saling mengenal.**

Terpakai di:

- **Rumah pintar**: Home Assistant dan sebagian besar alatnya
- **Pabrik dan energi**: ribuan mesin ke satu broker
- **Pelacakan kendaraan** lewat jaringan seluler yang putus-sambung
- **Aplikasi pesan**: protokolnya ringan dan hemat baterai`,

  feynman: {
    inti: `Kalau setiap alat harus tahu alamat semua aplikasi yang membutuhkan datanya, menambah satu aplikasi berarti memprogram ulang semua alat.

MQTT memakai **papan pengumuman**. Alat menempelkan pesan di papan bernama, misalnya \`kebun/lahan1/suhu\`. Siapa pun yang berlangganan papan itu mendapat salinannya. Papan pengumumannya dijaga oleh **broker**.

Ada empat hal yang membuatnya cocok untuk alat:

- **QoS**: seberapa keras broker harus memastikan pesannya sampai
- **Retain**: papan menyimpan pesan terakhir, jadi yang baru datang langsung tahu keadaan sekarang
- **Pesan wasiat**: alat menitipkan surat "kalau aku menghilang, umumkan ini"
- **Sesi**: broker menyimpan surat untuk penerima yang sedang tidur`,
    istilah: [
      { awam: 'penjaga papan pengumuman', teknis: 'broker' },
      { awam: 'menempel dan berlangganan', teknis: 'publish / subscribe' },
      { awam: 'tingkat jaminan pengiriman', teknis: 'QoS 0, 1, 2' },
      { awam: 'pesan terakhir disimpan', teknis: 'retained message' },
      { awam: 'surat kalau aku menghilang', teknis: 'last will (LWT)' }
    ],
    uji: [
      'Kenapa QoS 1 bisa membuat pesan datang dua kali?',
      'Kapan pesan retain justru berbahaya?',
      'Bagaimana aplikasi tahu bahwa sebuah alat mati, kalau alat mati tidak bisa bicara?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang nama topik, memilih QoS yang tepat, dan membuat status hidup-mati alat yang benar.',
    alat: ['Mosquitto (broker dan alat baris perintahnya)', 'MQTT Explorer', 'Python', 'Opsional: ESP32'],
    langkah: [
      { judul: 'Jalankan broker lokal', isi: `Pasang Mosquitto, lalu buka dua terminal: \`mosquitto_sub -v -t 'kebun/#'\` dan \`mosquitto_pub -t kebun/lahan1/suhu -m 28.4\`.` },
      { judul: 'Rancang topiknya', isi: `Dari umum ke khusus: \`lokasi/alat/jenis\`. Huruf kecil, tanpa spasi, tanpa garis miring di depan.` },
      { judul: 'Coba retain', isi: `Terbitkan dengan \`-r\`, tutup pelanggan, buka lagi. Pesannya langsung muncul.` },
      { judul: 'Pasang wasiat', isi: `Saat menyambung, titipkan \`offline\` ke topik status dengan retain. Setelah tersambung, terbitkan \`online\` ke topik yang sama.` },
      { judul: 'Cabut kabelnya', isi: 'Matikan alat dengan paksa. Hitung berapa detik sampai statusnya menjadi offline.' }
    ],
    cek: [
      'Perintah tidak pernah diterbitkan dengan retain',
      'Penerima tetap benar kalau pesan yang sama datang dua kali',
      'Broker memakai kata sandi dan TLS sebelum dibuka ke internet'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: mencocokkan topik dengan wildcard',

  konsep: `
**Nama topik dan wildcard**

- \`+\` menggantikan satu tingkat: \`kebun/+/suhu\`
- \`#\` menggantikan semua sisanya, hanya di akhir: \`kebun/#\`

| Baik | Buruk | Kenapa |
|---|---|---|
| \`kebun/lahan1/suhu\` | \`data\` | tidak bisa disaring |
| \`kebun/lahan1/pompa/perintah\` | \`kebun/lahan1/pompa\` | perintah dan keadaan tercampur |

**QoS**

| QoS | Janji | Pesan bolak-balik | Untuk |
|---|---|---|---|
| 0 | paling banyak sekali | 1 | telemetri rutin |
| 1 | paling sedikit sekali | 2 | peristiwa, perintah idempoten |
| 2 | tepat sekali | 4 | jarang dipakai |

QoS berlaku **per langkah**: alat ke broker, lalu broker ke pelanggan. QoS 2 mahal dan tidak menjamin apa pun setelah pesannya diserahkan ke programmu. Cara yang lebih umum: QoS 1 dan nomor unik di isi pesannya.

**Retain**

Cocok untuk **keadaan** ("pintu tertutup"). Berbahaya untuk **perintah**: alat yang baru menyala akan mengerjakan perintah "buka pintu" dari kemarin.

**Hidup atau mati**

1. Alat mengirim PING setiap *keep alive* (misalnya 60 detik)
2. Broker menunggu 1,5 kali waktu itu
3. Kalau tidak ada kabar, broker menerbitkan pesan wasiatnya

**Sesi tetap**

Broker menyimpan langganan dan pesan QoS 1 dan 2 untuk alat yang sedang terputus. Beri batas umur, supaya alat yang tidur seminggu tidak kebanjiran ribuan pesan basi.

**Isi pesan**

JSON mudah dibaca. Untuk alat dengan kuota kecil, CBOR atau biner bisa menghemat separuh sampai tiga perempatnya. Selalu sertakan waktu pengukuran **di alat**, bukan waktu pesannya tiba.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def cocok(pola, topik):
    p, t = pola.split("/"), topik.split("/")
    for i, x in enumerate(p):
        if x == "#":
            return True                    # sisanya bebas
        if i >= len(t) or x not in ("+", t[i]):
            return False
    return len(p) == len(t)

cocok("kebun/+/suhu", "kebun/lahan1/suhu")         # True
cocok("kebun/+/suhu", "kebun/lahan1/utara/suhu")   # False: + hanya satu tingkat
cocok("kebun/#", "kebun")                          # True: # juga cocok dengan induknya`,
      penjelasan: `
Broker menjalankan pencocokan ini untuk setiap pesan dan setiap pelanggan. Broker sungguhan memakai **pohon** (trie) per tingkat topik, sehingga seratus ribu langganan tidak perlu diperiksa satu per satu.

Baris terakhir \`len(p) == len(t)\` mudah terlupa. Tanpa itu, pola \`kebun/lahan1\` ikut cocok dengan \`kebun/lahan1/suhu\`.

Karena yang memisahkan tingkat adalah garis miring, topik yang dirancang baik membuat hak akses juga mudah: alat lahan 1 hanya boleh menulis ke \`kebun/lahan1/#\`.
`
    }
  ],

  kode: {
    python: String.raw`# Broker MQTT kecil: wildcard, retain, wasiat, sesi, dan QoS pada jaringan buruk
import random

def cocok(pola, topik):
    p, t = pola.split("/"), topik.split("/")
    for i, x in enumerate(p):
        if x == "#":
            return True
        if i >= len(t) or x not in ("+", t[i]):
            return False
    return len(p) == len(t)

class Broker:
    def __init__(self):
        self.simpan, self.klien = {}, {}
    def sambung(self, nama, terima, wasiat=None):
        k = self.klien.setdefault(nama, {"pola": [], "antre": []})
        k.update(terima=terima, wasiat=wasiat, hidup=True)
        antre, k["antre"] = k["antre"], []
        for t, isi in antre:
            terima(t, isi, "dari antrean")
    def langganan(self, nama, pola):
        k = self.klien[nama]
        k["pola"].append(pola)
        for t, isi in self.simpan.items():
            if cocok(pola, t):
                k["terima"](t, isi, "retain")
    def terbit(self, t, isi, retain=False, qos=0):
        if retain:
            self.simpan[t] = isi
        for k in self.klien.values():
            if any(cocok(p, t) for p in k["pola"]):
                if k["hidup"]:
                    k["terima"](t, isi, "")
                elif qos:
                    k["antre"].append((t, isi))
    def hilang(self, nama):
        k = self.klien[nama]
        k["hidup"] = False
        if k["wasiat"]:
            self.terbit(*k["wasiat"], retain=True)

def penerima(nama):
    return lambda t, isi, ket: print(f"   [{nama}] {t} = {isi} {'(' + ket + ')' if ket else ''}")

b = Broker()
print("1) Retain: aplikasi yang datang belakangan langsung tahu keadaan")
b.sambung("alat1", penerima("alat1"), ("kebun/lahan1/status", "offline"))
b.terbit("kebun/lahan1/status", "online", retain=True)
b.terbit("kebun/lahan1/suhu", 28.4, retain=True)
b.terbit("kebun/lahan1/pintu", "dibuka")
b.sambung("aplikasi", penerima("aplikasi"))
b.langganan("aplikasi", "kebun/+/+")

print("2) Alat mati tanpa pamit, broker mengumumkan wasiatnya")
b.hilang("alat1")

print("3) Aplikasi tidur, dua peristiwa QoS 1 dan satu QoS 0 datang, lalu bangun")
b.hilang("aplikasi")
b.terbit("kebun/lahan2/bocor", "ya", qos=1)
b.terbit("kebun/lahan2/suhu", 30.1, qos=0)
b.terbit("kebun/lahan2/bocor", "teratasi", qos=1)
b.sambung("aplikasi", penerima("aplikasi"))

print("4) Seribu pesan lewat jaringan yang kehilangan 20% paket")
random.seed(3)
def kirim(qos):
    sampai = ganda = paket = 0
    for _ in range(1000):
        n = 0
        while True:
            paket += 1
            tiba = random.random() > 0.2
            n += tiba
            if qos == 0:
                break
            if tiba:
                paket += 1
                if random.random() > 0.2:         # balasan PUBACK sampai
                    break
        sampai += n > 0
        ganda += max(n - 1, 0)
    return sampai, ganda, paket
for q in (0, 1):
    s, g, p = kirim(q)
    print(f"   QoS {q}: {s} pesan sampai, {g} salinan ganda, {p} paket dikirim")`
  },

  output: `1) Retain: aplikasi yang datang belakangan langsung tahu keadaan
   [aplikasi] kebun/lahan1/status = online (retain)
   [aplikasi] kebun/lahan1/suhu = 28.4 (retain)
2) Alat mati tanpa pamit, broker mengumumkan wasiatnya
   [aplikasi] kebun/lahan1/status = offline 
3) Aplikasi tidur, dua peristiwa QoS 1 dan satu QoS 0 datang, lalu bangun
   [aplikasi] kebun/lahan2/bocor = ya (dari antrean)
   [aplikasi] kebun/lahan2/bocor = teratasi (dari antrean)
4) Seribu pesan lewat jaringan yang kehilangan 20% paket
   QoS 0: 789 pesan sampai, 0 salinan ganda, 1000 paket dikirim
   QoS 1: 1000 pesan sampai, 212 salinan ganda, 2735 paket dikirim`,

  proyek: [
    {
      nama: 'Aplikasi laundry dengan notifikasi WhatsApp (proyek MPI kelompok)',
      isi: `Aplikasi laundry kelompokku mengirim pesan WhatsApp saat cucian selesai, lewat API pihak ketiga. Kalau API-nya lambat menjawab, program tidak tahu: pesannya gagal, atau sudah terkirim tetapi **jawabannya** yang hilang?

Itu persis keadaan QoS 1. Mengirim ulang berarti pelanggan mungkin menerima dua pesan. Tidak mengirim ulang berarti mungkin tidak menerima sama sekali.

MQTT tidak menghilangkan pilihan itu. Ia hanya memberi nama dan membuatku memilih dengan sadar. Untuk "cucian selesai", dua pesan lebih baik daripada nol. Untuk "saldo dipotong", penerimanya harus bisa mengenali nomor transaksi yang sama.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menerbitkan perintah dengan retain.', kenapa: 'Setiap kali menyala ulang, alat mengerjakan perintah lama.', benar: 'Retain hanya untuk keadaan.' },
    { salah: 'Memakai nama klien yang sama untuk dua alat.', kenapa: 'Broker memutus yang lama setiap kali yang baru masuk, dan keduanya saling menendang tanpa henti.', benar: 'Pakai nomor unik chip sebagai nama.' },
    { salah: `Berlangganan \`#\` di alat kecil.`, kenapa: 'Semua pesan masuk dan memorinya penuh.', benar: 'Langganan hanya topik miliknya.' },
    { salah: 'Membuka broker tanpa kata sandi di internet.', kenapa: 'Siapa pun bisa membaca semua data dan mengirim perintah.', benar: 'Kata sandi per alat, TLS, dan aturan akses per topik.' }
  ],

  analogi: `Bayangkan **grup pengumuman RT**.

Kamu tidak mengirim pesan ke setiap rumah. Kamu menulis di grup "Kebersihan", dan yang peduli kebersihan membacanya.

**Retain** adalah pesan yang disematkan: warga baru langsung tahu jadwal sampah tanpa bertanya. **Wasiat** adalah titipan kepada ketua RT: "Kalau aku tidak menyapa dua hari, tolong periksa rumahku."

Perintah yang disematkan? "Tolong matikan air sekarang" yang disematkan seminggu akan dikerjakan setiap orang yang baru masuk grup.`,

  latihan: [
    'Rancang topik untuk 3 gedung, tiap gedung 10 ruangan, tiap ruangan punya suhu, lampu, dan pintu. Tulis langganan untuk: semua suhu, semua isi gedung B, dan status seluruh alat.',
    'Pilih QoS dan retain untuk: suhu tiap menit, alarm kebakaran, perintah lampu, versi program alat.',
    'Keep alive 60 detik. Berapa lama paling buruk sampai alat yang mati ketahuan? Apa harga menurunkannya menjadi 10 detik?',
    'Tulis penerima yang mengabaikan pesan ganda memakai nomor unik, dengan memori terbatas 100 nomor.',
    'Dua ratus alat mengirim JSON 180 byte tiap 10 detik. Bandingkan dengan biner 24 byte dalam GB per bulan. Kapan JSON tetap pilihan yang benar?'
  ],
  kunci: [
    {
      petunjuk: 'Urutkan dari yang paling sering disaring.',
      jawab: `Topik: \`gedung/{A,B,C}/ruang/{01-10}/{suhu,lampu,pintu}\` dan \`gedung/A/ruang/01/status\`

- Semua suhu: \`gedung/+/ruang/+/suhu\`
- Semua isi gedung B: \`gedung/B/#\`
- Status seluruh alat: \`gedung/+/ruang/+/status\`

Untuk lampu, pisahkan \`.../lampu/keadaan\` (retain) dan \`.../lampu/perintah\` (tanpa retain).`
    },
    {
      petunjuk: 'Tanya dua hal: apa akibatnya kalau hilang, dan apakah pesan lama masih benar?',
      jawab: `| Pesan | QoS | Retain |
|---|---|---|
| Suhu tiap menit | 0 | ya, supaya dasbor langsung terisi |
| Alarm kebakaran | 1 | ya untuk keadaannya ("aktif"/"aman") |
| Perintah lampu | 1 | **tidak** |
| Versi program | 1 | ya |

Untuk alarm, jangan mengandalkan MQTT saja. Sirenenya harus berbunyi di tempat tanpa menunggu siapa pun.`
    },
    {
      petunjuk: 'Broker menunggu satu setengah kali keep alive sejak kabar terakhir.',
      jawab: `Paling buruk: 1,5 × 60 = **90 detik**.

Dengan 10 detik: 15 detik. Harganya, alat bangun 8.640 kali sehari hanya untuk berkata "aku hidup". Untuk alat bertenaga baterai itu menghabiskan baterai jauh lebih banyak daripada datanya sendiri. Lewat jaringan seluler juga menambah kuota.

Untuk alat yang memang tidur, jangan pakai cara ini. Server cukup memeriksa: "sudah berapa lama sejak laporan terakhir?"`
    },
    {
      petunjuk: 'Simpan nomor yang sudah dikerjakan, dan buang yang paling tua kalau penuh.',
      bahasa: 'python',
      kode: `import random
from collections import OrderedDict

class Sekali:
    def __init__(self, muat=100):
        self.muat, self.lihat = muat, OrderedDict()
    def baru(self, nomor):
        if nomor in self.lihat:
            self.lihat.move_to_end(nomor)
            return False
        self.lihat[nomor] = True
        if len(self.lihat) > self.muat:
            self.lihat.popitem(last=False)
        return True

random.seed(1)
kiriman = []
for n in range(500):
    kiriman += [n] * (1 + (random.random() < 0.25))
    if random.random() < 0.05 and n > 20:
        kiriman.append(n - random.randint(1, 20))     # salinan yang datang terlambat
s = Sekali()
dikerjakan = [n for n in kiriman if s.baru(n)]
print(f"{len(kiriman)} pesan datang, {len(dikerjakan)} dikerjakan, tepat sekali: {dikerjakan == sorted(set(kiriman))}")
print(f"memori: {len(s.lihat)} nomor")`,
      keluaran: `642 pesan datang, 500 dikerjakan, tepat sekali: True
memori: 100 nomor`,
      catatan: 'Memori 100 nomor cukup selama salinan tidak datang lebih terlambat dari 100 pesan. Kalau alatnya menyala ulang, daftarnya hilang, jadi nomor terakhir yang penting sebaiknya disimpan di flash.'
    },
    {
      petunjuk: '(isi + bungkus) × jumlah pesan. Bungkus MQTT dan TCP sekitar 60 byte.',
      jawab: `Pesan per bulan: 200 × 8.640 × 30 = 51,8 juta

- JSON: 240 byte → **12,4 GB**
- Biner: 84 byte → **4,4 GB**

JSON tetap benar kalau alatnya memakai Wi-Fi atau kabel, kalau isinya masih sering berubah, atau kalau banyak orang perlu membacanya saat mencari kesalahan. Kemudahan itu bernilai jauh lebih besar daripada 8 GB.

Biner benar untuk LoRa dan satelit, yang membatasi 11 sampai 50 byte per pesan. Perhatikan juga: menghemat isi tidak menghemat bungkusnya. Mengirim sepuluh bacaan sekaligus menghemat keduanya.`
    }
  ]
});

TOPICS.push({
  id: 'iot-api',
  judul: 'HTTP, CoAP & API untuk Alat',
  kategori: 'iot',
  tag: ['HTTP', 'REST', 'CoAP', 'UDP', 'webhook', 'polling', 'idempotensi', 'versi API', 'batch', 'kode status'],
  ringkas: 'Tidak semua alat butuh MQTT. Kalau alatnya hanya melapor sejam sekali lalu tidur, satu permintaan HTTP sering lebih sederhana.',

  fungsi: `**Memilih cara bicara yang tepat antara alat dan server, dan merancang API yang tahan gangguan.**

Terpakai di:

- **Alat yang jarang bicara**: laporan sekali sejam
- **Menghubungkan ke layanan lain** lewat webhook
- **Pembaruan program**: mengunduh berkas besar
- **Alat sangat kecil** di jaringan sempit: CoAP`,

  feynman: {
    inti: `**HTTP** seperti menelepon: kamu bertanya, dijawab, lalu tutup. Semua orang tahu caranya, dan semua jaringan mengizinkannya. Kekurangannya, server tidak bisa menelepon alatmu duluan.

**MQTT** seperti radio panggil yang selalu menyala: dua arah kapan saja, tetapi harus terus tersambung.

**CoAP** seperti kartu pos: sangat kecil, tanpa basa-basi menyapa, cocok untuk alat yang sangat lemah. Tetapi kartu pos bisa hilang, dan sebagian jaringan menolaknya.

Apa pun pilihannya, ada satu kenyataan: **jawabannya bisa hilang setelah permintaannya dikerjakan**. Alat yang mengirim ulang harus bisa melakukannya tanpa membuat data ganda.`,
    istilah: [
      { awam: 'bertanya berkala "ada perintah?"', teknis: 'polling' },
      { awam: 'server menunggu sampai ada kabar', teknis: 'long polling' },
      { awam: 'server memanggil alamat kita', teknis: 'webhook' },
      { awam: 'nomor supaya kiriman ulang dikenali', teknis: 'kunci idempotensi' },
      { awam: 'mengirim banyak bacaan sekaligus', teknis: 'batch' }
    ],
    uji: [
      'Kenapa alat di belakang router rumah tidak bisa dipanggil langsung dari internet?',
      'Apa yang harus dilakukan alat saat mendapat jawaban 429 atau 503?',
      'Kapan CoAP lebih baik daripada HTTP, dan kenapa sering tidak bisa dipakai?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang API penerima data alat, menangani kiriman ulang, dan memilih protokol dengan hitungan.',
    alat: [`\`curl\` atau Postman`, 'Python atau Node.js untuk server kecil', 'Opsional: ESP32'],
    langkah: [
      { judul: 'Tentukan alamatnya', isi: `\`POST /v1/alat/{id}/bacaan\` untuk melapor, \`GET /v1/alat/{id}/pengaturan\` untuk mengambil perintah.` },
      { judul: 'Kirim berkelompok', isi: 'Isi satu permintaan dengan beberapa bacaan beserta waktunya masing-masing.' },
      { judul: 'Beri nomor kiriman', isi: 'Nomor yang sama dikirim ulang harus dijawab "sudah", bukan disimpan lagi.' },
      { judul: 'Bedakan jenis kegagalan', isi: '4xx berarti pesannya salah, jangan diulang. 5xx, 429, dan putus berarti coba lagi nanti.' },
      { judul: 'Simpan dulu, hapus setelah dijawab', isi: 'Bacaan dihapus dari memori alat hanya setelah server menjawab berhasil.' }
    ],
    cek: [
      'Mengirim ulang permintaan yang sama tidak menambah data',
      'Alat berhenti mencoba saat dijawab 400 atau 401',
      'Setiap bacaan membawa waktu pengukurannya sendiri'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: server yang aman dikirimi dua kali',

  konsep: `
**Perbandingan**

| | HTTP | MQTT | CoAP |
|---|---|---|---|
| Dasar | TCP + TLS | TCP + TLS | UDP + DTLS |
| Pola | tanya-jawab | langganan | tanya-jawab, bisa mengamati |
| Bungkus terkecil | ratusan byte | 2 byte | 4 byte |
| Server memanggil alat | tidak | ya | ya, kalau jalurnya terbuka |
| Lewat firewall | hampir selalu | sering | kadang |
| Cocok untuk | jarang, besar | sering, dua arah | sangat kecil dan lemah |

**Biaya menyambung**

Sambungan baru dengan TLS 1.3 butuh 2 kali bolak-balik dan 3 sampai 5 KB sebelum data pertama terkirim. Untuk laporan 100 byte, 97% isinya adalah pembukaan. Obatnya: sambungan yang dipertahankan, sesi TLS yang dilanjutkan, atau pengiriman berkelompok.

**Mengambil perintah lewat HTTP**

| Cara | Keterlambatan | Biaya |
|---|---|---|
| Polling tiap 60 detik | rata-rata 30 detik | 1.440 permintaan sehari |
| Long polling | hampir langsung | sambungan terbuka terus |
| Titip di jawaban laporan | sampai laporan berikutnya | gratis |

Yang ketiga cocok untuk alat yang tidur. Perintahnya menunggu, lalu ikut di jawaban saat alat melapor.

**Kode status dan sikap alat**

| Kode | Artinya | Sikap alat |
|---|---|---|
| 200, 201, 204 | diterima | hapus dari antrean |
| 400, 422 | pesannya salah | buang dan catat, jangan diulang |
| 401, 403 | tidak berhak | berhenti, minta perhatian |
| 409 | sudah ada | anggap berhasil |
| 429, 503 | sedang sibuk | tunggu sesuai \`Retry-After\` |
| putus | tidak tahu | ulangi dengan nomor yang sama |

**Merancang untuk umur panjang**: alat di lapangan bisa berumur 10 tahun. Pasang versi di alamatnya (\`/v1/\`), jangan pernah mengubah arti kolom lama, dan server harus mengabaikan kolom yang tidak dikenal.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def terima(alat, nomor, bacaan):
    if (alat, nomor) in sudah:
        return 200, sudah[(alat, nomor)]          # jawaban yang SAMA seperti tadi
    if not bacaan or any("waktu" not in b for b in bacaan):
        return 422, "setiap bacaan harus punya waktu"
    simpan(alat, bacaan)
    sudah[(alat, nomor)] = f"{len(bacaan)} diterima"
    return 201, sudah[(alat, nomor)]`,
      penjelasan: `
Urutannya penting. Pemeriksaan nomor ada **paling atas**, sebelum apa pun disimpan.

Di server sungguhan, \`simpan\` dan penandaan \`sudah\` harus berada dalam **satu transaksi** basis data. Kalau listrik mati di antara keduanya, datanya tersimpan tetapi nomornya tidak tercatat, dan kiriman ulangnya menjadi ganda.

Cara yang lebih sederhana: jadikan (alat, waktu ukur, jenis) sebagai **kunci unik** di tabelnya. Basis datanya sendiri yang menolak kembaran, apa pun yang terjadi di program.
`
    }
  ],

  kode: {
    python: String.raw`# Server yang tahan kiriman ulang, alat dengan antrean, dan hitungan protokol
import random
random.seed(12)

class Server:
    def __init__(self, idempoten):
        self.data, self.sudah, self.idem = [], set(), idempoten
    def terima(self, nomor, bacaan):
        if self.idem and nomor in self.sudah:
            return 200
        if random.random() < 0.05:
            return 503
        self.data += bacaan
        self.sudah.add(nomor)
        return 201

def alat(server, jam=24 * 14):
    antre, nomor, tunggu, coba, tertunda = [], 0, 0, 0, None
    for t in range(jam):
        antre.append(t)
        if t < tunggu:
            continue
        if tertunda is None:
            tertunda = (nomor, antre[:24])
            nomor += 1
        berangkat = random.random() > 0.15             # permintaan bisa hilang
        kode = server.terima(*tertunda) if berangkat else None
        if kode and random.random() < 0.15:            # jawabannya bisa hilang SESUDAH dikerjakan
            kode = None
        if kode in (200, 201):
            antre = antre[len(tertunda[1]):]
            tertunda, coba = None, 0
        else:
            coba += 1
            tunggu = t + min(2 ** coba, 12)
    return jam, antre

print("1) Dua minggu di jaringan buruk (permintaan dan jawaban masing-masing hilang 15%)")
for nama, idem in (("tanpa nomor kiriman", False), ("dengan nomor kiriman", True)):
    s = Server(idem)
    total, sisa = alat(s)
    print(f"   {nama:<21} {total} bacaan dibuat, tersimpan {len(s.data)}, ganda {len(s.data) - len(set(s.data))}, masih di alat {len(sisa)}, hilang {total - len(set(s.data) | set(sisa))}")

print("\n2) Byte per hari untuk bacaan 40 byte")
print("   laporan/hari   HTTP baru tiap kali   HTTP kelompok 12   MQTT tersambung terus   CoAP")
for n in (24, 288, 8640):
    http = n * (4500 + 350 + 40)
    kelompok = -(-n // 12) * (4500 + 350 + 12 * 40)
    mqtt = 4500 + n * (40 + 60) + 1440 * 2 * 50
    coap = n * (40 + 45 + 45)
    print(f"   {n:>8}       {http / 1000:>10,.0f} KB        {kelompok / 1000:>8,.0f} KB        {mqtt / 1000:>8,.0f} KB        {coap / 1000:>8,.0f} KB")

print("\n3) Sikap alat terhadap jawaban server")
def sikap(k):
    if k is None: return "ulangi dengan nomor yang sama"
    if 200 <= k < 300 or k == 409: return "hapus dari antrean"
    if k in (429, 503) or k >= 500: return "tunggu, lalu ulangi"
    return "jangan diulang, catat kesalahannya"
for k in (201, 409, 422, 401, 503, None):
    print(f"   {str(k):<5} -> {sikap(k)}")`
  },

  output: `1) Dua minggu di jaringan buruk (permintaan dan jawaban masing-masing hilang 15%)
   tanpa nomor kiriman   336 bacaan dibuat, tersimpan 394, ganda 58, masih di alat 0, hilang 0
   dengan nomor kiriman  336 bacaan dibuat, tersimpan 336, ganda 0, masih di alat 0, hilang 0

2) Byte per hari untuk bacaan 40 byte
   laporan/hari   HTTP baru tiap kali   HTTP kelompok 12   MQTT tersambung terus   CoAP
         24              117 KB              11 KB             151 KB               3 KB
        288            1,408 KB             128 KB             177 KB              37 KB
       8640           42,250 KB           3,838 KB           1,012 KB           1,123 KB

3) Sikap alat terhadap jawaban server
   201   -> hapus dari antrean
   409   -> hapus dari antrean
   422   -> jangan diulang, catat kesalahannya
   401   -> jangan diulang, catat kesalahannya
   503   -> tunggu, lalu ulangi
   None  -> ulangi dengan nomor yang sama`,

  proyek: [
    {
      nama: 'Toko daring dengan Flutter dan API (proyek kelompok Pemrograman Mobile)',
      isi: `Di proyek Mobile, aplikasi Flutter mengambil dan mengirim data lewat API. Kalau pengguna menekan tombol "pesan" dua kali karena layarnya lama berputar, apa yang terjadi?

Tanpa nomor kiriman, jawabannya: dua pesanan. Aplikasinya bisa menonaktifkan tombol setelah ditekan, dan itu menolong sebagian. Tetapi kalau **jawabannya** yang hilang di jalan, aplikasi menampilkan "gagal" dan pengguna menekan lagi. Pesanannya sudah ada, dan sekarang ada dua.

Alat IoT menghadapi hal ini setiap hari tanpa manusia yang bisa menilai. Karena itu solusinya harus di **server**: nomor yang sama, hasil yang sama. Cara ini kemudian juga berlaku untuk tombol pesan.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengulang permintaan yang dijawab 400.', kenapa: 'Isinya tetap salah, dan akan ditolak selamanya sambil menghabiskan baterai.', benar: 'Buang, catat, dan lanjut ke bacaan berikutnya.' },
    { salah: 'Menghapus data dari alat sebelum dijawab.', kenapa: 'Kalau permintaannya hilang, datanya ikut hilang.', benar: 'Hapus setelah ada jawaban berhasil.' },
    { salah: 'Memakai waktu server sebagai waktu pengukuran.', kenapa: 'Bacaan yang tertunda dua jam tercatat dua jam lebih muda.', benar: 'Kirim waktu ukur dari alat, dan sinkronkan jamnya dengan NTP.' },
    { salah: 'Mengubah arti kolom di API yang sudah dipakai alat lapangan.', kenapa: 'Alat lama tidak bisa ikut berubah, dan datanya menjadi salah diam-diam.', benar: 'Buat versi baru dan biarkan yang lama tetap hidup.' }
  ],

  analogi: `Bayangkan **mengirim uang lewat pos zaman dulu**.

Kamu mengirim amplop dan menunggu surat balasan. Sebulan tidak ada kabar. Uangnya hilang, atau balasannya yang hilang?

Kalau kamu mengirim lagi, saudaramu mungkin menerima dua kali. Jadi di amplop pertama kamu menulis: "**Kiriman nomor 17**". Kalau nomor 17 datang lagi, ia tahu itu salinan dan hanya membalas "sudah kuterima". Itulah **kunci idempotensi**.`,

  latihan: [
    'Alat bertenaga surya melapor sekali sejam dan jarang menerima perintah. HTTP atau MQTT? Jelaskan dengan hitungan dari bagian 2.',
    'Rancang jawaban server yang sekaligus menitipkan perintah untuk alat yang sebagian besar waktunya tidur.',
    `Kenapa \`GET /pompa/nyala\` adalah rancangan yang buruk? Sebutkan dua akibat nyatanya.`,
    'Buat program yang menghitung lama sampai semua data terkirim setelah internet putus 6 jam, untuk kiriman satu-satu dan berkelompok.',
    'API versi 1 mengirim suhu dalam Fahrenheit, dan kamu ingin Celsius. Tulis rencana perpindahannya untuk 500 alat yang tidak semuanya bisa diperbarui.'
  ],
  kunci: [
    {
      petunjuk: 'Bandingkan byte dan lama radio menyala untuk 24 laporan per hari.',
      jawab: `Dari tabel: HTTP 117 KB, HTTP berkelompok 11 KB, dan MQTT tersambung terus 151 KB (hampir semuanya PING).

**HTTP**, sebaiknya berkelompok 12 bacaan kalau boleh terlambat setengah hari. MQTT hanya menang kalau alatnya sering bicara atau perlu menerima perintah segera.

MQTT dengan sambungan sebentar juga masuk akal: menyambung, mengirim, menunggu satu detik untuk perintah, lalu putus.`
    },
    {
      petunjuk: 'Letakkan pengaturan yang diinginkan di badan jawabannya, dengan nomor versi.',
      bahasa: 'teks',
      kode: `{
  "diterima": 12,
  "jam_server": 1798600000,
  "pengaturan": { "versi": 8, "selang_menit": 30, "ambang_kering": 35 },
  "pembaruan": null
}`,
      catatan: `Alat membandingkan \`versi\` dengan miliknya. Kalau berbeda, ia menerapkan yang baru, lalu menyebutkan versi yang sedang dipakai di laporan berikutnya. Server jadi tahu perintahnya benar-benar sudah dijalankan.

\`jam_server\` memperbaiki jam alat tanpa permintaan tambahan.`
    },
    {
      petunjuk: 'GET seharusnya hanya membaca. Siapa saja yang memanggil GET tanpa disuruh?',
      jawab: `1. **Pratinjau tautan**: aplikasi pesan membuka alamat itu untuk membuat pratinjau, dan pompanya menyala
2. **Browser** memuat ulang tab lama saat dibuka kembali, dan perayap mesin pencari mengikuti semua tautan

GET juga boleh disimpan di cache, jadi permintaan kedua mungkin tidak pernah sampai ke alat.

Yang benar: \`PUT /v1/pompa/1/keadaan\` dengan isi \`{"nyala": true}\`. PUT menyebut keadaan akhir dan aman diulang.`
    },
    {
      petunjuk: 'Hitung sambungan yang dibutuhkan dan lama satu sambungan.',
      bahasa: 'python',
      kode: `def lama(bacaan, kelompok, sambung=1.8, per_bacaan=0.02, baru=1 / 60):
    antre, detik, permintaan = bacaan, 0.0, 0
    while antre >= 1:
        n = min(kelompok, int(antre))
        d = sambung + n * per_bacaan
        detik += d
        antre += d * baru - n          # bacaan baru terus berdatangan
        permintaan += 1
    return detik, permintaan
for k in (1, 10, 60):
    d, p = lama(360, k)
    print(f"kelompok {k:>2}: {p:>3} permintaan, {d / 60:5.1f} menit")
seribu = 1000 * 360
print(f"kalau 1.000 alat pulih bersamaan: {seribu:,} permintaan satu-satu, {seribu // 60:,} berkelompok")`,
      keluaran: `kelompok  1: 371 permintaan,  11.3 menit
kelompok 10:  37 permintaan,   1.2 menit
kelompok 60:   6 permintaan,   0.3 menit
kalau 1.000 alat pulih bersamaan: 360,000 permintaan satu-satu, 6,000 berkelompok`,
      catatan: 'Mengirim satu-satu bukan hanya lambat untuk alatnya. Baris terakhir memperlihatkan akibatnya bagi server: serbuan yang bisa menjatuhkannya lagi tepat setelah pulih.'
    },
    {
      petunjuk: `Jangan pernah mengubah arti \`suhu\` yang lama.`,
      jawab: `1. Buat \`/v2/\` dengan kolom \`suhu_c\`. Nama kolom menyebut satuannya
2. Server menerima keduanya dan mengubah v1 menjadi Celsius **saat masuk**. Di dalam basis data hanya ada satu satuan
3. Perbarui alat yang bisa diperbarui, sedikit demi sedikit: 5, 50, lalu sisanya
4. Pantau berapa alat yang masih memakai v1 setiap minggu
5. Untuk yang tidak bisa diperbarui, biarkan v1 hidup sampai alatnya diganti

Kesalahan yang sering terjadi: mengubah satuan di v1 "karena tinggal sedikit yang memakai". Alat yang tersisa itulah yang paling sulit didatangi.`
    }
  ]
});

TOPICS.push({
  id: 'iot-nirkabel',
  judul: 'Memilih Konektivitas: Wi-Fi, BLE, LoRa & Seluler',
  kategori: 'iot',
  tag: ['Wi-Fi', 'BLE', 'Zigbee', 'LoRaWAN', 'NB-IoT', 'jangkauan', 'link budget', 'duty cycle', 'gateway'],
  ringkas: 'Jauh, cepat, hemat. Kamu hanya boleh memilih dua. Bagian ini membantu memilih dua yang tepat.',

  fungsi: `**Memilih jaringan yang sampai, cukup cepat, dan tidak menghabiskan baterai.**

Terpakai di:

- **Kebun dan tambak** yang jauh dari Wi-Fi
- **Gelang dan sensor tubuh**: BLE ke ponsel
- **Meteran air dan listrik**: sekali sehari, bertahun-tahun
- **Pelacak kendaraan**: jaringan seluler`,

  feynman: {
    inti: `Bayangkan orang yang berbicara.

- **Berbisik cepat** ke orang di sebelah: itu BLE. Hemat tenaga, jaraknya pendek.
- **Berbicara biasa** di dalam rumah: itu Wi-Fi. Cepat, boros, dan terhalang tembok.
- **Berteriak pelan-pelan sekali**, satu suku kata setiap detik, ke bukit seberang: itu LoRa. Sangat jauh dan hemat, tetapi hanya bisa menyampaikan sedikit.
- **Menelepon**: itu seluler. Sampai ke mana-mana, tetapi ada tagihannya.

Tidak ada yang bisa cepat, jauh, dan hemat sekaligus. Itu bukan soal teknologinya yang belum maju. Itu **hukum fisika**: energi per bit yang sampai harus cukup besar untuk mengalahkan derau.`,
    istilah: [
      { awam: 'sisa kekuatan sinyal sampai batas', teknis: 'margin tautan (link margin)' },
      { awam: 'hitungan kekuatan dari ujung ke ujung', teknis: 'link budget' },
      { awam: 'seberapa lama boleh memancar', teknis: 'duty cycle' },
      { awam: 'makin lambat makin jauh', teknis: 'spreading factor (LoRa)' },
      { awam: 'satu titik penghubung ke internet', teknis: 'gateway' }
    ],
    uji: [
      'Kenapa LoRa bisa mencapai 10 km dengan daya sekecil lampu LED?',
      'Kenapa LoRa tidak cocok untuk mengirim foto?',
      'Kenapa sensor di dalam kulkas logam sering terputus?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung link budget, menguji jangkauan di lapangan, dan memilih jaringan dengan tabel syarat.',
    alat: ['Ponsel dengan aplikasi penganalisis Wi-Fi', 'Peta', 'Python', 'Opsional: dua modul LoRa'],
    langkah: [
      { judul: 'Tulis empat syaratnya', isi: 'Jarak, byte per hari, umur baterai, dan biaya per alat per bulan.' },
      { judul: 'Coret yang tidak mungkin', isi: 'Biasanya dua pilihan langsung gugur hanya karena jarak atau umur baterai.' },
      { judul: 'Hitung link budget-nya', isi: 'Daya pancar + penguatan antena − redaman jalur − halangan − kepekaan penerima. Sisakan minimal 10 dB.' },
      { judul: 'Uji di tempatnya', isi: 'Berjalanlah dengan alatnya, catat RSSI setiap 50 m, saat cuaca basah dan saat daunnya lebat.' },
      { judul: 'Periksa aturannya', isi: 'Pita, daya, dan lama memancar diatur pemerintah. Pakai modul yang bersertifikat.' }
    ],
    cek: [
      'Margin tautan minimal 10 dB di titik terburuk',
      'Antena tidak menempel pada logam atau baterai',
      'Ada rencana untuk alat yang tidak terjangkau'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: sampai atau tidak?',

  konsep: `
**Perbandingan (angka kira-kira)**

| | Jangkauan | Laju | Umur baterai | Biaya bulanan |
|---|---|---|---|---|
| BLE | 10–100 m | 1–2 Mbps | bulan–tahun | tidak ada |
| Zigbee, Thread | 10–100 m, bisa berantai | 250 kbps | tahun | tidak ada |
| Wi-Fi | 30–100 m | puluhan Mbps | hari–bulan | tidak ada |
| LoRaWAN | 2–15 km | 0,3–5 kbps | 5–10 tahun | tidak ada kalau gateway sendiri |
| NB-IoT, LTE-M | sejauh sinyal seluler | 20 kbps–1 Mbps | bulan–tahun | ada |
| 4G | sejauh sinyal | Mbps | jam–hari | ada |

**Link budget**

\`daya terima = daya pancar + antena − FSPL − halangan\`

\`FSPL (dB) = 20·log10(jarak km) + 20·log10(MHz) + 32,45\`

Setiap jarak dua kali lipat mengurangi 6 dB di ruang terbuka. Dekat tanah dan di antara pepohonan bisa 9 sampai 12 dB.

| Halangan | Redaman kira-kira |
|---|---|
| Dinding bata | 6–10 dB |
| Beton bertulang | 15–25 dB |
| Daun lebat 10 m | 5–10 dB |
| Tubuh manusia | 3–10 dB (2,4 GHz) |
| Logam tertutup | hampir semuanya |

**LoRa dan spreading factor**

| SF | Laju (125 kHz) | Kepekaan | Lama kirim 20 byte isi (33 dengan bungkus) |
|---|---|---|---|
| 7 | 5,5 kbps | −123 dBm | sekitar 72 ms |
| 10 | 1 kbps | −132 dBm | sekitar 450 ms |
| 12 | 0,3 kbps | −137 dBm | sekitar 1,8 s |

Naik satu SF menambah jangkauan, tetapi menggandakan waktu kirim, energi, dan kemungkinan bertabrakan.

**Aturan**: Indonesia memakai pita 920–923 MHz (AS923) untuk LoRaWAN. Lama memancar dibatasi, sehingga alat SF12 hanya bisa mengirim sekitar 20 pesan pendek per jam. Periksa aturan terbaru sebelum memasang.

**Topologi**: bintang (semua ke gateway) sederhana. Jala (mesh) saling meneruskan, menjangkau lebih jauh, tetapi alat perantaranya tidak boleh tidur.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import math

def margin(jarak_km, mhz, pancar_dbm, peka_dbm, antena_db=4, halangan_db=0):
    fspl = 20 * math.log10(jarak_km) + 20 * math.log10(mhz) + 32.45
    terima = pancar_dbm + antena_db - fspl - halangan_db
    return terima - peka_dbm

margin(5, 922, 14, -137, halangan_db=25)    # 24.3 dB : LoRa SF12
margin(5, 2437, 20, -90, halangan_db=25)    # -25.2 dB : Wi-Fi, tidak sampai`,
      penjelasan: `
Wi-Fi memancar **lebih kuat** (20 dBm dibanding 14) dan tetap kalah jauh. Penyebabnya ada di \`peka_dbm\`: penerima LoRa bisa mendengar sinyal 47 dB lebih lemah, atau 50.000 kali.

Kepekaan itu dibayar dengan kecepatan. Setiap bit LoRa dipancarkan berpuluh milidetik, sehingga energinya terkumpul cukup banyak. Wi-Fi memberi setiap bitnya hanya sepersejuta detik.

Hasil positif bukan berarti aman. Hujan, daun, dan tetangga yang membangun tembok memakan margin. Di bawah 10 dB, anggap suatu hari akan putus.
`
    }
  ],

  kode: {
    python: String.raw`# Link budget, lama di udara, tabrakan, dan memilih jaringan
import math
import random

def margin(km, mhz, pancar, peka, antena=4, halangan=0):
    return pancar + antena - (20 * math.log10(km) + 20 * math.log10(mhz) + 32.45) - halangan - peka

print("1) Margin tautan dengan halangan 20 dB (dB, minus berarti tidak sampai)")
print("   jarak      BLE    Wi-Fi    LoRa SF7   LoRa SF12")
for km in (0.03, 0.2, 1, 5, 15):
    m = [margin(km, 2440, 4, -96, 0, 20), margin(km, 2437, 20, -90, 4, 20), margin(km, 922, 14, -123, 4, 20), margin(km, 922, 14, -137, 4, 20)]
    print(f"   {km:>5} km " + "  ".join(f"{x:7.0f}" for x in m))

def udara(byte, sf, bw=125000):                       # lama paket LoRa (rumus lembar data SX127x)
    ts = 2 ** sf / bw
    de = 1 if sf >= 11 else 0
    n = 8 + max(math.ceil((8 * byte - 4 * sf + 28 + 16) / (4 * (sf - 2 * de))) * 5, 0)
    return (12.25 + n) * ts

print("\n2) LoRa: 20 byte isi + 13 byte bungkus LoRaWAN")
for sf in (7, 9, 10, 12):
    t = udara(33, sf)
    print(f"   SF{sf:<2} {t * 1000:6.0f} ms di udara, energi {t * 0.044 * 3.3 * 1000:5.1f} mJ, paling banyak {0.01 * 3600 / t:4.0f} pesan per jam (duty cycle 1%)")

print("\n3) Banyak alat di satu kanal, tanpa saling menunggu (ALOHA), kirim tiap 10 menit")
random.seed(4)
for sf in (7, 12):
    t = udara(33, sf)
    for alat in (50, 500):
        mulai = sorted(random.uniform(0, 3600) for _ in range(alat * 6))
        tabrak = sum(1 for i, m in enumerate(mulai) if (i and m - mulai[i - 1] < t) or (i + 1 < len(mulai) and mulai[i + 1] - m < t))
        print(f"   SF{sf:<2} {alat:>3} alat: {tabrak / len(mulai):.0%} pesan bertabrakan")

print("\n4) Memilih jaringan dari syaratnya")
JARINGAN = {"BLE": (0.05, 5e7, 2, 0), "Wi-Fi": (0.05, 1e11, 0.3, 0), "LoRaWAN": (8, 20e3, 7, 0), "NB-IoT": (99, 5e6, 5, 5000), "4G": (99, 1e10, 0.05, 25000)}
for nama, km, byte, tahun, dana in (("kelembapan 40 lahan", 3, 2e3, 3, 1000), ("kamera gerbang", 0.03, 5e8, 0, 0), ("gelang detak jantung", 0.005, 2e6, 0.02, 0), ("pelacak truk", 50, 1e5, 0, 10000)):
    lolos = [k for k, (j, b, t, d) in JARINGAN.items() if j >= km and b >= byte and t >= tahun and d <= dana]
    print(f"   {nama:<22} -> {', '.join(lolos) or 'tidak ada, longgarkan satu syarat'}")`
  },

  output: `1) Margin tautan dengan halangan 20 dB (dB, minus berarti tidak sampai)
   jarak      BLE    Wi-Fi    LoRa SF7   LoRa SF12
    0.03 km      10       24       60       74
     0.2 km      -6        8       43       57
       1 km     -20       -6       29       43
       5 km     -34      -20       15       29
      15 km     -44      -30        6       20

2) LoRa: 20 byte isi + 13 byte bungkus LoRaWAN
   SF7      72 ms di udara, energi  10.4 mJ, paling banyak  500 pesan per jam (duty cycle 1%)
   SF9     247 ms di udara, energi  35.8 mJ, paling banyak  146 pesan per jam (duty cycle 1%)
   SF10    453 ms di udara, energi  65.7 mJ, paling banyak   80 pesan per jam (duty cycle 1%)
   SF12   1810 ms di udara, energi 262.9 mJ, paling banyak   20 pesan per jam (duty cycle 1%)

3) Banyak alat di satu kanal, tanpa saling menunggu (ALOHA), kirim tiap 10 menit
   SF7   50 alat: 2% pesan bertabrakan
   SF7  500 alat: 11% pesan bertabrakan
   SF12  50 alat: 29% pesan bertabrakan
   SF12 500 alat: 95% pesan bertabrakan

4) Memilih jaringan dari syaratnya
   kelembapan 40 lahan    -> LoRaWAN
   kamera gerbang         -> Wi-Fi
   gelang detak jantung   -> BLE, Wi-Fi
   pelacak truk           -> NB-IoT`,

  proyek: [
    {
      nama: 'Router MikroTik di Praktikum Jarkom (laporan kelompok Pertemuan 5 dan 6)',
      isi: `Di praktikum Jarkom, jaringan LAN kelompokku memakai kabel dan alamat 192.168.30.x lewat router MikroTik. Semuanya berjarak beberapa meter, dan "sinyal" tidak pernah menjadi pertanyaan.

Seandainya jaringan yang sama harus menjangkau 40 titik di lahan seluas 3 km, hampir semua keputusannya berubah. Alamat IP per alat tidak lagi wajar, karena bungkusnya saja lebih besar daripada datanya. DHCP yang meminta empat pesan sebelum mulai bekerja juga terlalu mahal.

LoRaWAN membuang semua itu: alamat 4 byte, tanpa "berkenalan" setiap kali, dan gateway yang menerjemahkannya ke dunia IP. Lapisan jaringan yang kupelajari di praktikum masih ada, hanya **dipindahkan ke gateway**.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menguji jangkauan di lapangan kosong saat kemarau.', kenapa: 'Setelah daun tumbuh dan hujan turun, marginnya hilang.', benar: 'Uji di keadaan terburuk, atau sisakan 15–20 dB.' },
    { salah: 'Memilih LoRa untuk data yang sering atau besar.', kenapa: 'Duty cycle dan tabrakan membatasinya.', benar: 'Kirim ringkasan, bukan data mentah.' },
    { salah: 'Menaruh antena di dalam kotak logam.', kenapa: 'Sinyalnya hampir seluruhnya terpantul ke dalam.', benar: 'Antena di luar, atau kotak plastik.' },
    { salah: 'Menganggap jaringan mesh gratis.', kenapa: 'Alat perantaranya harus terus bangun dan memakai listrik.', benar: 'Pastikan perantaranya tercolok listrik.' }
  ],

  analogi: `Bayangkan **mengirim kabar ke puncak gunung**.

Dengan **senter** kamu bisa berkedip cepat, tetapi hanya terlihat dari dekat. Itu Wi-Fi.

Dengan **api unggun** yang ditutup-buka selimut, satu huruf butuh setengah menit, tetapi terlihat dari puluhan kilometer. Itu LoRa.

Kamu tidak akan mengirim novel dengan api unggun. Tetapi untuk "musuh datang", tiga kedipan sudah cukup.`,

  latihan: [
    'Tambak berjarak 1,2 km dari rumah dengan pepohonan (redaman 25 dB). Hitung margin LoRa SF9 (kepekaan −129 dBm, 14 dBm, antena total 4 dB, 922 MHz).',
    'Meteran air mengirim 12 byte sehari sekali selama 10 tahun. Jaringan apa yang kamu pilih, dan apa risikonya?',
    'Kenapa menaikkan daya pancar 3 dB tidak menggandakan jangkauan? Berapa kelipatannya di ruang terbuka?',
    'Buat program yang memilih SF terkecil untuk setiap alat dengan margin minimal 10 dB, lalu bandingkan total waktu di udara dengan "semua SF12".',
    'Gedung empat lantai beton, 60 sensor suhu bertenaga baterai. Bandingkan Wi-Fi, Zigbee, dan LoRa untuk kasus ini.'
  ],
  kunci: [
    {
      petunjuk: 'Hitung FSPL dulu, lalu jumlahkan semuanya.',
      jawab: `FSPL = 20·log10(1,2) + 20·log10(922) + 32,45 = 1,58 + 59,29 + 32,45 = 93,3 dB

Terima = 14 + 4 − 93,3 − 25 = −100,3 dBm

Margin = −100,3 − (−129) = **28,7 dB**. Sangat aman, bahkan SF7 (−123) masih bersisa 22,7 dB. Pakai SF7 dan hemat energinya.`
    },
    {
      petunjuk: 'Datanya sangat kecil, umurnya sangat panjang.',
      jawab: `**LoRaWAN atau NB-IoT.** Keduanya sanggup.

- LoRaWAN: tanpa biaya bulanan, tetapi kamu harus merawat gateway-nya selama 10 tahun
- NB-IoT: operatornya yang merawat, tetapi bergantung pada satu perusahaan dan pada keputusan mereka 7 tahun lagi. Jaringan 3G sudah dimatikan di banyak tempat

Risiko lain: meteran di dalam tanah dengan tutup besi. Uji sinyalnya dengan **tutup terpasang**.`
    },
    {
      petunjuk: 'Jarak dua kali lipat membutuhkan 6 dB.',
      jawab: `3 dB = 10^(3/20) = **1,41 kali** lebih jauh.

Dekat tanah dan di antara bangunan, redamannya lebih curam (pangkat 3 sampai 4), sehingga 3 dB hanya memberi 1,2 sampai 1,26 kali.

Menaikkan antena dari 1 m ke 5 m sering menambah jangkauan jauh lebih banyak daripada menggandakan daya, tidak memakan baterai, dan tidak melanggar aturan.`
    },
    {
      petunjuk: 'Hitung margin untuk setiap SF, ambil yang pertama lolos.',
      bahasa: 'python',
      kode: `import math
import random
random.seed(7)
PEKA = {7: -123, 8: -126, 9: -129, 10: -132, 11: -134.5, 12: -137}
def udara(b, sf):
    de = sf >= 11
    n = 8 + max(math.ceil((8 * b - 4 * sf + 44) / (4 * (sf - 2 * de))) * 5, 0)
    return (12.25 + n) * 2 ** sf / 125000
def pilih(km, halangan):
    terima = 18 - (20 * math.log10(km) + 20 * math.log10(922) + 32.45) - halangan
    return next((sf for sf in PEKA if terima - PEKA[sf] >= 10), None)
alat = [(random.uniform(0.2, 6), random.uniform(15, 45)) for _ in range(200)]
sf = [pilih(*a) for a in alat]
print("jumlah alat per SF:", {s: sf.count(s) for s in PEKA}, "| tidak terjangkau:", sf.count(None))
adaptif = sum(udara(33, s) for s in sf if s)
semua12 = sum(udara(33, 12) for s in sf if s)
print(f"total di udara: {adaptif:.0f} detik, dibanding {semua12:.0f} detik kalau semuanya SF12 ({semua12 / adaptif:.0f}x)")`,
      keluaran: `jumlah alat per SF: {7: 116, 8: 17, 9: 11, 10: 10, 11: 12, 12: 13} | tidak terjangkau: 21
total di udara: 53 detik, dibanding 324 detik kalau semuanya SF12 (6x)`,
      catatan: 'Inilah yang dilakukan LoRaWAN secara otomatis, disebut **ADR** (adaptive data rate). Alat yang dekat memakai SF kecil, sehingga kanalnya lega untuk yang jauh.'
    },
    {
      petunjuk: 'Beton 15 sampai 25 dB per lantai. Siapa yang bisa meneruskan, dan siapa yang bisa menembus?',
      jawab: `| | Wi-Fi | Zigbee | LoRa |
|---|---|---|---|
| Menembus 3 lantai | butuh titik akses tiap lantai | berantai lewat alat bercolokan | satu gateway sering cukup |
| Baterai dengan laporan 5 menit | beberapa bulan | 2–5 tahun | 3–8 tahun |
| Perawatan | sandi Wi-Fi berganti, 60 alat putus | koordinator per lantai | satu gateway |
| Pembaruan program jarak jauh | mudah | lambat | sangat lambat |

**LoRa** paling sederhana dipasang. **Zigbee** masuk akal kalau di setiap lantai sudah ada lampu atau stopkontak pintar yang bisa meneruskan. **Wi-Fi** hanya kalau sensornya boleh dicolok.

Pertanyaan yang sering menentukan: siapa yang akan mengganti 60 baterai?`
    }
  ]
});

TOPICS.push({
  id: 'iot-baterai',
  judul: 'Umur Baterai, Tidur & Tenaga Surya',
  kategori: 'iot',
  tag: ['baterai', 'deep sleep', 'mAh', 'duty cycle', 'arus puncak', 'panel surya', 'pengosongan sendiri', 'anggaran energi'],
  ringkas: 'Alat yang sama bisa hidup seminggu atau lima tahun. Bedanya hampir seluruhnya ada pada berapa lama ia tidur.',

  fungsi: `**Menghitung dan memperpanjang umur alat yang tidak tercolok listrik.**

Terpakai di:

- **Sensor lapangan** yang sulit didatangi
- **Alat di tubuh**: gelang, alat bantu dengar
- **Pelacak hewan dan barang**
- **Menentukan ukuran panel surya** untuk alat di kebun`,

  feynman: {
    inti: `Bayangkan kamu punya tabungan **2.000 rupiah** dan tidak ada pemasukan. Kalau hidupmu menghabiskan 100 rupiah per jam, uangnya habis dalam 20 jam. Kalau kamu **tidur** hampir sepanjang waktu dengan biaya 1 sen per jam, dan hanya bangun sebentar untuk belanja, uangnya cukup bertahun-tahun.

Baterai persis begitu. Isinya ditulis dalam **mAh**: miliampere dikali jam. ESP32 yang menyala dengan Wi-Fi memakan sekitar 100 mA. Saat tidur nyenyak, 0,01 mA. **Sepuluh ribu kali** lebih sedikit.

Jadi pertanyaannya bukan "seberapa hemat chip-nya", melainkan "berapa **persen waktunya** ia bangun?". Bangun 5 detik setiap jam berarti 0,14% dari waktunya.

Dan satu kejutan: banyak alat boros bukan karena chip utamanya, tetapi karena **lampu LED kecil** dan pengubah tegangan yang tidak ikut tidur.`,
    istilah: [
      { awam: 'isi baterai', teknis: 'kapasitas (mAh)' },
      { awam: 'tidur dengan hampir semuanya mati', teknis: 'deep sleep' },
      { awam: 'bagian waktu saat bangun', teknis: 'duty cycle' },
      { awam: 'arus tertinggi sesaat', teknis: 'arus puncak' },
      { awam: 'berkurang sendiri walaupun tidak dipakai', teknis: 'pengosongan sendiri (self-discharge)' }
    ],
    uji: [
      'Kenapa mengurangi arus tidur bisa lebih penting daripada mempercepat pengiriman?',
      'Kenapa alat yang gagal menyambung Wi-Fi mati lebih cepat daripada yang berhasil?',
      'Kenapa baterai koin tidak kuat menyalakan Wi-Fi, walaupun isinya cukup di atas kertas?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat anggaran energi, mengukur arus tidur yang sebenarnya, dan memilih panel surya.',
    alat: ['Lembar data chip dan modul', 'Multimeter dengan rentang µA', 'Python', 'Opsional: alat ukur arus USB'],
    langkah: [
      { judul: 'Daftar semua keadaan', isi: 'Tidur, bangun, membaca sensor, menyambung, mengirim. Untuk masing-masing: arus dan lamanya.' },
      { judul: 'Kalikan', isi: 'arus × detik ÷ 3.600 = mAh per putaran. Jumlahkan semuanya, termasuk tidurnya.' },
      { judul: 'Cari yang terbesar', isi: 'Perbaiki yang teratas dulu. Mengoptimalkan yang lain tidak terasa.' },
      { judul: 'Ukur arus tidurnya', isi: 'Pasang multimeter seri. Kalau hasilnya jauh di atas lembar data, ada komponen yang belum tidur.' },
      { judul: 'Kurangi sesuai kenyataan', isi: 'Pakai 70–80% dari kapasitas yang tertulis, karena suhu dingin, umur, dan tegangan putusnya.' }
    ],
    cek: [
      'Arus tidur yang **terukur** cocok dengan hitungan',
      'Setiap percobaan menyambung punya batas waktu',
      'Tegangan baterai ikut dilaporkan supaya bisa diganti sebelum mati'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: siapa yang memakan baterainya?',

  konsep: `
**Anggaran energi**

\`rata-rata arus = Σ (arus × lama) ÷ lama satu putaran\`

\`umur (jam) = kapasitas terpakai ÷ rata-rata arus\`

**Arus yang umum (kira-kira)**

| Keadaan | ESP32 | Mikrokontroler hemat + LoRa |
|---|---|---|
| Memancar | 160–300 mA | 25–120 mA |
| Bangun, tanpa radio | 30–50 mA | 2–10 mA |
| Tidur nyenyak (chip saja) | 0,01 mA | 0,001–0,002 mA |
| Tidur di papan pengembangan | 0,5–10 mA | 0,1–3 mA |

Baris terakhir sering mengejutkan. Pengubah tegangan, chip USB, dan LED di papan pengembangan tidak ikut tidur.

**Jenis baterai**

| Jenis | Isi | Hilang sendiri | Arus puncak |
|---|---|---|---|
| AA alkali | 2.500 mAh | 2–3% per tahun | baik |
| Koin CR2032 | 220 mAh | 1% per tahun | sekitar 15 mA saja |
| Li-ion 18650 | 2.500–3.500 mAh | 2–3% per bulan | sangat baik |
| Litium tionil (Li-SOCl₂) | 2.600 mAh (AA) | di bawah 1% per tahun | rendah, perlu kapasitor |

**Cara memperpanjang, dari yang paling berpengaruh**

1. Bangun lebih jarang, kirim beberapa bacaan sekaligus
2. Turunkan arus tidur: matikan sensor lewat transistor, buang LED
3. Persingkat menyambung: IP tetap, simpan kanal dan alamat titik akses
4. Batasi percobaan ulang, dengan jeda yang makin panjang
5. Kirim hanya kalau berubah

**Tenaga surya**

\`watt panel = energi per hari ÷ (jam matahari puncak × efisiensi)\`

Di Indonesia sekitar 4 jam matahari puncak per hari. Rancang untuk **bulan terburuk**, dan beri baterai yang sanggup menjembatani beberapa hari mendung.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def umur(kap_mah, putaran_s, keadaan, tidur_ma, sisa=0.75):
    bangun = sum(lama for _, _, lama in keadaan)
    mas = {nama: ma * lama for nama, ma, lama in keadaan}
    mas["tidur"] = tidur_ma * (putaran_s - bangun)
    rata = sum(mas.values()) / putaran_s
    return kap_mah * sisa / rata / 24, mas

umur(2500, 3600, [("sambung", 120, 3), ("kirim", 180, 1)], tidur_ma=0.012)   # sekitar 482 hari
umur(2500, 3600, [("sambung", 120, 3), ("kirim", 180, 1)], tidur_ma=2.0)     # sekitar 36 hari`,
      penjelasan: `
Dua baris terakhir hanya berbeda di arus **tidurnya**, dan umurnya berbeda 13 kali lipat.

Nilai kembaliannya bukan hanya umur, tetapi juga **rinciannya** (\`mas\`). Itu yang membuat fungsi ini berguna. Angka umur saja tidak memberi tahu apa yang harus diperbaiki.

\`sisa=0.75\` adalah kejujuran. Baterai 2.500 mAh jarang bisa diambil semuanya: alat berhenti bekerja sebelum tegangannya nol, dan isinya berkurang karena umur serta suhu.
`
    }
  ],

  kode: {
    python: String.raw`# Anggaran energi, papan pengembangan yang boros, gagal menyambung, dan panel surya
import random

def rinci(putaran, keadaan, tidur, kap=2500, sisa=0.75, bocor_tahun=0.03):
    m = {n: a * t for n, a, t in keadaan}
    m["tidur"] = tidur * (putaran - sum(t for _, _, t in keadaan))
    rata = sum(m.values()) / putaran + kap * bocor_tahun / 8760
    return kap * sisa / rata / 24, m

WIFI = [("bangun dan baca sensor", 40, 0.5), ("menyambung Wi-Fi", 120, 3), ("mengirim", 180, 0.5)]
print("1) ESP32, dua baterai AA (2.500 mAh), lapor tiap jam")
for nama, tidur in (("papan pengembangan (tidur 5 mA)", 5), ("papan dirapikan (tidur 0,012 mA)", 0.012)):
    hari, m = rinci(3600, WIFI, tidur)
    t = sum(m.values())
    print(f"   {nama:<33} {hari:6.0f} hari | " + ", ".join(f"{k} {v / t:.0%}" for k, v in sorted(m.items(), key=lambda x: -x[1])))

print("\n2) Mengubah satu hal setiap kali (mulai dari papan yang rapi)")
cepat = [("bangun", 40, 0.5), ("sambung cepat", 120, 0.8), ("kirim", 180, 0.5)]
lora = [("bangun", 5, 0.5), ("kirim LoRa", 45, 0.08)]
for nama, p, k, t in (("awal", 3600, WIFI, .012), ("sambung cepat (IP tetap)", 3600, cepat, .012), ("lapor tiap 4 jam", 14400, WIFI, .012), ("ganti ke LoRa", 3600, lora, .003)):
    tahun = rinci(p, k, t)[0] / 365
    print(f"   {nama:<26} {tahun:5.1f} tahun{' (baterainya kedaluwarsa lebih dulu, sekitar 10 tahun)' if tahun > 10 else ''}")

print("\n3) Wi-Fi mati seminggu, alat bangun tiap jam")
for nama, detik in (("mencoba terus tanpa batas", 3600), ("menyerah sesudah 10 detik", 10)):
    pakai = 7 * 24 * detik * 120 / 3600
    print(f"   {nama:<27} {pakai:7.0f} mAh dari 1.875 mAh yang bisa dipakai {'-> MATI' if pakai > 1875 else ''}")

print("\n4) Alat 1,2 Wh per hari dengan panel surya, setahun dengan musim hujan")
def setahun(panel_w, baterai_wh):
    random.seed(6)
    isi, padam = baterai_wh, 0
    for h in range(365):
        hujan = h < 90 or h > 320
        jam = random.choice([0.6, 1.0, 1.5, 3.0]) if hujan else random.uniform(3.5, 5)
        isi = min(isi + panel_w * jam * 0.65, baterai_wh)
        isi -= 1.2
        if isi < 0:
            padam, isi = padam + 1, 0
    return padam
for p, b in ((0.5, 5), (1, 5), (1, 10), (2, 5), (2, 10)):
    print(f"   panel {p:>3} W, baterai {b:>2} Wh: padam {setahun(p, b)} hari")`
  },

  output: `1) ESP32, dua baterai AA (2.500 mAh), lapor tiap jam
   papan pengembangan (tidur 5 mA)       15 hari | tidur 97%, menyambung Wi-Fi 2%, mengirim 0%, bangun dan baca sensor 0%
   papan dirapikan (tidur 0,012 mA)     517 hari | menyambung Wi-Fi 70%, mengirim 18%, tidur 8%, bangun dan baca sensor 4%

2) Mengubah satu hal setiap kali (mulai dari papan yang rapi)
   awal                         1.4 tahun
   sambung cepat (IP tetap)     2.8 tahun
   lapor tiap 4 jam             4.0 tahun
   ganti ke LoRa               16.1 tahun (baterainya kedaluwarsa lebih dulu, sekitar 10 tahun)

3) Wi-Fi mati seminggu, alat bangun tiap jam
   mencoba terus tanpa batas     20160 mAh dari 1.875 mAh yang bisa dipakai -> MATI
   menyerah sesudah 10 detik        56 mAh dari 1.875 mAh yang bisa dipakai 

4) Alat 1,2 Wh per hari dengan panel surya, setahun dengan musim hujan
   panel 0.5 W, baterai  5 Wh: padam 121 hari
   panel   1 W, baterai  5 Wh: padam 39 hari
   panel   1 W, baterai 10 Wh: padam 20 hari
   panel   2 W, baterai  5 Wh: padam 0 hari
   panel   2 W, baterai 10 Wh: padam 0 hari`,

  proyek: [
    {
      nama: 'Baterai laptopku yang indikatornya tidak bisa dipercaya (catatan sendiri, 2026)',
      isi: `Baterai laptopku tinggal sekitar **61%** dari kapasitas pabrik, dan laptopnya pernah mati mendadak saat memakai baterai, padahal indikatornya masih menunjukkan isi.

Itu mengajarkan dua hal yang berlaku untuk alat sekecil apa pun. **Pertama**, kapasitas yang tertulis bukan kapasitas yang kamu punya. Merancang alat lapangan dengan angka di bungkusnya berarti merencanakan kegagalan di tahun kedua.

**Kedua**, persentase baterai adalah **perkiraan**, bukan ukuran. Baterai tua yang diberi beban mendadak tegangannya turun tajam, dan alatnya padam walaupun "masih 30%". Karena itu alat IoT sebaiknya melaporkan **tegangan saat memancar**, bukan hanya saat diam. Di situlah tanda-tandanya muncul lebih dulu.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menghitung dengan arus tidur dari lembar data chip.', kenapa: 'Papannya punya pengubah tegangan dan LED yang tetap menyala.', benar: 'Ukur arus tidur alat yang sudah jadi.' },
    { salah: 'Mencoba menyambung tanpa batas waktu.', kenapa: 'Satu gangguan Wi-Fi menghabiskan baterai dalam hitungan hari.', benar: 'Batasi 10 detik, simpan datanya, tidur lagi.' },
    { salah: 'Menyalakan radio dari baterai koin.', kenapa: 'Hambatan dalamnya tinggi, tegangannya jatuh, dan alatnya reset berulang.', benar: 'Tambahkan kapasitor besar atau pakai baterai lain.' },
    { salah: 'Merancang panel surya dengan rata-rata setahun.', kenapa: 'Bulan hujan jauh di bawah rata-rata.', benar: 'Hitung untuk bulan terburuk.' }
  ],

  analogi: `Bayangkan **beruang yang tidur di musim dingin**.

Ia bertahan berbulan-bulan bukan karena makannya sangat banyak, melainkan karena detak jantungnya turun dari 50 menjadi 10 per menit.

Kalau setiap jam ada yang membangunkannya untuk berlari sebentar, cadangannya habis sebelum musim semi. Kalau tidurnya gelisah (arus tidur tinggi), sama saja akibatnya, walaupun ia tidak pernah berlari.`,

  latihan: [
    'Alat memakai 80 mA selama 4 detik setiap 15 menit, tidur 0,02 mA. Berapa rata-rata arusnya, dan berapa lama dengan 3.000 mAh (75% terpakai)?',
    'Dari soal nomor 1, mana yang lebih menguntungkan: mempersingkat bangun menjadi 2 detik, atau menurunkan arus tidur menjadi 0,005 mA?',
    'Kenapa alat dengan pelaporan setiap 10 detik tidak pernah bisa hidup setahun dari dua baterai AA lewat Wi-Fi? Buktikan.',
    'Buat program yang mencari selang lapor terpendek supaya alat bertahan minimal 2 tahun.',
    'Pemantau tambak: ESP32, pompa udara kecil 3 W menyala 2 jam sehari, lapor tiap 15 menit. Rancang panel dan baterainya.'
  ],
  kunci: [
    {
      petunjuk: 'Jumlahkan mA × detik dalam satu putaran, lalu bagi dengan lama putaran.',
      jawab: `80 × 4 = 320 mAs, dan 0,02 × 896 = 17,9 mAs

Rata-rata: 337,9 / 900 = **0,375 mA**

Umur: 2.250 / 0,375 = 5.993 jam = **250 hari**`
    },
    {
      petunjuk: 'Hitung ulang dengan setiap perubahan.',
      jawab: `- Bangun 2 detik: (160 + 18) / 900 = 0,198 mA → **474 hari**
- Tidur 0,005 mA: (320 + 4,5) / 900 = 0,361 mA → 260 hari

Mempersingkat bangun jauh lebih menguntungkan, karena bangunnya memakan 95% energi. Kalau pelaporannya sekali sehari, jawabannya terbalik.`
    },
    {
      petunjuk: 'Hitung hanya energi menyambungnya.',
      jawab: `Satu sambungan cepat: 120 mA × 1 detik = 120 mAs, ditambah mengirim 90 mAs = 210 mAs.

Per hari: 8.640 × 210 / 3.600 = **504 mAh**. Dua baterai AA (1.875 mAh terpakai) habis dalam 4 hari.

Setahun butuh rata-rata 0,21 mA. Dengan 210 mAs per laporan, selang terpendeknya sekitar 1.000 detik, atau 17 menit, dan itu pun kalau tidurnya gratis.`
    },
    {
      petunjuk: 'Umur bertambah kalau selangnya bertambah, jadi pencarian biner berlaku.',
      bahasa: 'python',
      kode: `def umur_hari(selang, bangun_mas, tidur_ma=0.015, kap=2500, sisa=0.75, bocor=0.03):
    rata = (bangun_mas + tidur_ma * selang) / selang + kap * bocor / 8760
    return kap * sisa / rata / 24

def selang_minimum(bangun_mas, target):
    if umur_hari(10 ** 9, bangun_mas) < target:
        return None
    a, b = 1, 10 ** 9
    while a < b:
        t = (a + b) // 2
        a, b = (a, t) if umur_hari(t, bangun_mas) >= target else (t + 1, b)
    return a

for nama, mas in (("Wi-Fi biasa", 470), ("Wi-Fi cepat", 206), ("LoRa SF7", 6), ("LoRa SF12", 84)):
    s = selang_minimum(mas, 730)
    print(f"{nama:<12} minimal tiap {s / 60:6.1f} menit ({86400 / s:.0f} laporan sehari)")
print("20 tahun dengan baterai yang sama:", selang_minimum(6, 7300))`,
      keluaran: `Wi-Fi biasa  minimal tiap   93.9 menit (15 laporan sehari)
Wi-Fi cepat  minimal tiap   41.1 menit (35 laporan sehari)
LoRa SF7     minimal tiap    1.2 menit (1200 laporan sehari)
LoRa SF12    minimal tiap   16.8 menit (86 laporan sehari)
20 tahun dengan baterai yang sama: None`,
      catatan: `Baris terakhir \`None\`: tidak ada selang yang cukup panjang, karena arus tidur dan kebocoran baterainya saja sudah melewati jatah 20 tahun. Program harus bisa berkata "tidak mungkin", bukan mengembalikan angka aneh.`
    },
    {
      petunjuk: 'Jumlahkan energi per hari. Siapa yang paling rakus?',
      jawab: `1. **Pompa udara**: 3 × 2 = 6 Wh
2. **ESP32**: 96 laporan × 470 mAs × 3,7 V / 3.600 = 0,05 Wh. Ditambah tidur, sekitar 0,06 Wh
3. Total sekitar 6,1 Wh. Dengan rugi pengubah tegangan: 7,5 Wh per hari

**Baterai**: 3 hari mendung → 22 Wh, dan hanya memakai 80% → **28 Wh** (LiFePO₄ 12 V 3 Ah cukup)

**Panel**: di musim hujan sekitar 1,5 jam puncak → 7,5 / (1,5 × 0,65) = 7,7 W → pilih **10 W**

Elektroniknya hampir tidak berarti. Semua keputusan ditentukan pompanya. Dan pompa udara yang mati di malam hari bisa membunuh ikan, jadi alarm "baterai rendah" harus datang jauh sebelum itu.`
    }
  ]
});

TOPICS.push({
  id: 'iot-data',
  judul: 'Data Deret Waktu: Menyimpan, Membersihkan & Memberi Peringatan',
  kategori: 'iot',
  tag: ['deret waktu', 'time series', 'retensi', 'downsampling', 'histeresis', 'anomali', 'zona waktu', 'kompresi', 'alarm'],
  ringkas: 'Sensor yang rajin menghasilkan jutaan baris yang hampir sama. Bagian ini tentang menyimpannya dengan hemat dan hanya membangunkan orang saat memang perlu.',

  fungsi: `**Mengubah aliran angka tanpa henti menjadi grafik yang jujur dan peringatan yang dipercaya.**

Terpakai di:

- **Dasbor pemantauan** kebun, gedung, dan server
- **Peringatan dini**: mesin yang mulai panas
- **Laporan bulanan** dari data yang tidak lengkap
- **Pemantauan aplikasi**: jumlah permintaan dan lama jawabannya`,

  feynman: {
    inti: `Tinggi badan anak sering dicatat di kusen pintu. Catatannya **berurutan waktu**, tidak pernah **diubah**, dan angka bulan ini **mirip** dengan bulan lalu. Data sensor punya tiga sifat yang sama, hanya saja datangnya setiap beberapa detik.

Karena mirip, catatannya bisa dibuat sangat pendek. Daripada menulis "28,1. 28,1. 28,2. 28,1", cukup tulis "28,1 lalu +0, +0,1, −0,1".

Setahun kemudian, tidak ada yang bertanya suhu tepat jam 03.17.20. Jadi data lama **diringkas**: simpan terendah, tertinggi, dan rata-rata per jam. Rinciannya boleh dibuang.

Lalu soal **alarm**. Kalau suhunya naik-turun di sekitar batas, alarmnya berbunyi 40 kali semalam. Orang akan mematikannya, dan saat kebakaran sungguhan tidak ada yang mendengar. Alarm yang baik **jarang** berbunyi.`,
    istilah: [
      { awam: 'angka yang dicatat menurut waktu', teknis: 'deret waktu (time series)' },
      { awam: 'meringkas data lama', teknis: 'downsampling' },
      { awam: 'berapa lama data disimpan', teknis: 'retensi' },
      { awam: 'batas nyala dan batas mati yang berbeda', teknis: 'histeresis' },
      { awam: 'terlalu banyak alarm sampai diabaikan', teknis: 'alarm fatigue' }
    ],
    uji: [
      'Kenapa rata-rata per jam bisa menyembunyikan kejadian berbahaya?',
      'Kenapa waktu harus disimpan dalam UTC?',
      'Apa bedanya "suhunya nol" dan "tidak ada data"?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang tabel deret waktu, meringkasnya tanpa menghilangkan puncak, dan menyusun alarm yang tidak menyebalkan.',
    alat: ['SQLite, PostgreSQL, atau InfluxDB', 'Python', 'Data sensor apa pun'],
    langkah: [
      { judul: 'Rancang tabelnya', isi: `\`(alat, jenis, waktu, nilai)\` dengan kunci unik di tiga kolom pertama. Kiriman ganda langsung tertolak.` },
      { judul: 'Simpan waktu UTC', isi: 'Ubah ke WIB hanya saat ditampilkan.' },
      { judul: 'Tentukan retensinya', isi: 'Misalnya mentah 30 hari, per 10 menit setahun, per jam selamanya.' },
      { judul: 'Ringkas dengan empat angka', isi: 'terendah, tertinggi, rata-rata, dan **jumlah data**. Yang terakhir memperlihatkan lubang.' },
      { judul: 'Rancang alarmnya', isi: 'Batas nyala, batas mati, lama minimal, dan satu kalimat tentang apa yang harus dilakukan penerimanya.' }
    ],
    cek: [
      'Grafik memperlihatkan lubang data sebagai celah, bukan garis lurus',
      'Puncak sesaat masih terlihat di ringkasan',
      'Setiap alarm punya tindakan yang jelas'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: alarm dengan histeresis dan lama minimal',

  konsep: `
**Hitung dulu besarnya**

100 alat × 5 sensor × tiap menit = 720.000 baris per hari. Dengan 50 byte per baris: 13 GB per tahun. Setelah dimampatkan: di bawah 1 GB.

**Pemampatan**

| Cara | Untuk | Hasil |
|---|---|---|
| Selisih dari selisih (delta-of-delta) | waktu yang teratur | sering 1 bit per titik |
| XOR nilai berurutan | angka pecahan | beberapa bit kalau mirip |
| Simpan hanya kalau berubah | keadaan (buka/tutup) | sangat kecil |

**Menampilkan grafik**

Layar hanya punya sekitar 1.000 titik mendatar. Jangan mengirim sejuta baris ke browser. Kelompokkan menjadi 1.000 kotak dan kirim **terendah dan tertinggi** setiap kotak.

**Lubang data**

- Jangan disambung dengan garis lurus, karena itu mengarang data
- Jangan diisi nol
- Tampilkan celahnya, dan hitung persentase kelengkapan

**Alarm yang baik**

| Unsur | Contoh |
|---|---|
| Batas nyala dan mati berbeda | nyala di atas 32, mati di bawah 30,5 |
| Lama minimal | bertahan 5 menit |
| Tingkat | kuning (dasbor), merah (telepon) |
| Tindakan | "Buka ventilasi sisi barat" |
| Alarm diam | tidak ada data 15 menit |

**Mencari yang aneh**

Bandingkan dengan **kebiasaan pada jam yang sama**, bukan dengan satu batas tetap. Suhu 29 pada pukul 13.00 itu wajar. Pukul 04.00, itu tanda ada yang salah.

**Waktu**

Simpan UTC. Perhatikan jam alat yang belum disetel (tahun 1970), data yang datang terlambat, dan data dari masa depan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`class Alarm:
    def __init__(self, nyala, mati, lama):
        self.nyala, self.mati, self.lama = nyala, mati, lama
        self.aktif, self.sejak = False, None
    def periksa(self, x, t):
        syarat = x > self.nyala if not self.aktif else x < self.mati
        if not syarat:
            self.sejak = None                # hitungan diulang dari awal
            return None
        self.sejak = t if self.sejak is None else self.sejak
        if t - self.sejak >= self.lama:
            self.aktif, self.sejak = not self.aktif, None
            return "NYALA" if self.aktif else "aman"
        return None`,
      penjelasan: `
Baris \`syarat\` adalah intinya. Pertanyaan yang diajukan **berbeda** tergantung keadaannya: saat aman, "apakah melewati batas atas?". Saat aktif, "apakah sudah turun di bawah batas bawah?".

Dua batas mencegah kedip-kedip. Lama minimal mencegah satu bacaan nakal membangunkan orang. Keduanya mengerjakan hal yang berbeda, jadi dua-duanya diperlukan.

Kelas ini hanya mengembalikan sesuatu saat keadaan **berubah**. Karena itu tidak ada notifikasi yang sama setiap menit.
`
    }
  ],

  kode: {
    python: String.raw`# Memampatkan, meringkas, lubang data, dan alarm
import math
import random
random.seed(21)
suhu = [round(27 + 3 * math.sin((m - 540) / 1440 * 2 * math.pi) + random.gauss(0, 0.08), 1) for m in range(1440)]
suhu[700] = suhu[701] = 58.0                              # dua menit panas sekali

print("1) Memampatkan satu hari (1.440 titik)")
def bit_delta(v):                                          # selisih kecil memakai kode pendek
    b, lama = 32, v[0]
    for x in v[1:]:
        d = abs(round((x - lama) * 10))
        b += 1 if d == 0 else 5 if d <= 4 else 9 if d <= 64 else 20
        lama = x
    return b
teks = sum(len(f"alat01,suhu,2026-10-04T00:00:00Z,{x}\n") for x in suhu)
biner = 1440 * 16
padat = (bit_delta(suhu) + 1440 + 64) // 8                 # nilai + 1 bit per waktu yang teratur
print(f"   CSV {teks:,} byte, biner (8+8) {biner:,}, selisih {padat:,} byte: {teks / padat:.0f} kali lebih kecil dari CSV")

print("\n2) Meringkas per jam: apa yang terjadi pada lonjakan 58 derajat?")
jam = suhu[660:720]
print(f"   rata-rata {sum(jam) / 60:.1f} (tampak biasa), terendah {min(jam)}, tertinggi {max(jam)} <- terlihat")

print("\n3) Laporan bulanan dengan lubang data (alat mati setiap siang yang panas)")
bulan = [(27 + 4 * math.sin((j - 9) / 24 * 2 * math.pi)) for j in range(720)]
ada = [x for x in bulan if x < 30.2 or random.random() > 0.8]
print(f"   sebenarnya {sum(bulan) / 720:.2f}, tercatat {sum(ada) / len(ada):.2f}, kelengkapan {len(ada) / 720:.0%}")

print("\n4) Alarm suhu di atas 32 pada hari yang naik-turun di sekitar batas")
def alarm(v, nyala, mati, lama):
    aktif, sejak, kali = False, None, 0
    for t, x in enumerate(v):
        if not (x > nyala if not aktif else x < mati):
            sejak = None
            continue
        sejak = t if sejak is None else sejak
        if t - sejak >= lama:
            aktif, sejak = not aktif, None
            kali += aktif
    return kali
ramai = [31.2 + 1.2 * math.sin(m / 1440 * 2 * math.pi) + random.gauss(0, 0.5) for m in range(1440)]
for nama, a in (("satu batas", (32, 32, 0)), ("batas nyala 32, mati 30,5", (32, 30.5, 0)), ("ditambah lama 5 menit", (32, 30.5, 5))):
    print(f"   {nama:<28} {alarm(ramai, *a):>3} kali berbunyi")

print("\n5) Aneh menurut jamnya, bukan menurut batas tetap")
biasa = {h: 27 + 4 * math.sin((h - 9) / 24 * 2 * math.pi) for h in range(24)}
for h, x in ((13, 30.6), (4, 28.5), (22, 26.0)):
    z = (x - biasa[h]) / 0.6
    print(f"   pukul {h:02d}: {x} derajat, biasanya {biasa[h]:.1f} -> {'ANEH' if abs(z) > 3 else 'wajar'} (z = {z:+.1f})")`
  },

  output: `1) Memampatkan satu hari (1.440 titik)
   CSV 54,720 byte, biner (8+8) 23,040, selisih 860 byte: 64 kali lebih kecil dari CSV

2) Meringkas per jam: apa yang terjadi pada lonjakan 58 derajat?
   rata-rata 29.8 (tampak biasa), terendah 28.4, tertinggi 58.0 <- terlihat

3) Laporan bulanan dengan lubang data (alat mati setiap siang yang panas)
   sebenarnya 27.00, tercatat 26.33, kelengkapan 85%

4) Alarm suhu di atas 32 pada hari yang naik-turun di sekitar batas
   satu batas                   130 kali berbunyi
   batas nyala 32, mati 30,5     10 kali berbunyi
   ditambah lama 5 menit          1 kali berbunyi

5) Aneh menurut jamnya, bukan menurut batas tetap
   pukul 13: 30.6 derajat, biasanya 30.5 -> wajar (z = +0.2)
   pukul 04: 28.5 derajat, biasanya 23.1 -> ANEH (z = +8.9)
   pukul 22: 26.0 derajat, biasanya 26.0 -> wajar (z = +0.1)`,

  proyek: [
    {
      nama: 'Rekaman suhu laptopku saat bermain game (pengukuran sendiri, Oktober 2026)',
      isi: `Aku pernah merekam suhu dan beban laptopku tiap detik saat bermain game, dengan skrip buatan sendiri. Satu rekaman berisi **2.188 baris dalam 37 menit**.

Setelah mempelajari topik ini, aku membuka lagi berkasnya. Ada tiga hal yang dulu tidak kusadari:

- **Suhu kartu grafis jarang berubah.** Pada 83% baris, nilainya sama dengan baris sebelumnya. Kalau hanya dicatat saat berubah 2 derajat, cukup **73 baris**
- **Satu kolom suhu ternyata mati.** Di rekaman lain, suhu sistem tertulis 96,1°C di **550 baris berturut-turut**, persis sama. Sensor sungguhan tidak pernah sediam itu. Angkanya tampak masuk akal, dan karena itulah berbahaya
- **Beban prosesor pernah tercatat 120%.** Mustahil untuk "persen dari seluruh kemampuan". Penyebabnya, Windows menghitungnya terhadap kecepatan dasar, dan prosesorku bisa berlari di atasnya

Jadi pemeriksaan data yang baik mencari tiga hal: nilai yang **mustahil**, nilai yang **terlalu diam**, dan nilai yang **artinya bukan seperti dugaanmu**.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menyimpan rata-rata saja saat meringkas.', kenapa: 'Lonjakan dua menit yang membakar motor hilang.', benar: 'Simpan juga terendah, tertinggi, dan jumlah data.' },
    { salah: 'Menyambung lubang data dengan garis lurus.', kenapa: 'Pembacanya mengira suhunya diukur.', benar: 'Tampilkan celah dan persentase kelengkapan.' },
    { salah: 'Satu batas untuk nyala dan mati.', kenapa: 'Alarmnya berkedip di sekitar batas sampai dimatikan orang.', benar: 'Pakai dua batas dan lama minimal.' },
    { salah: 'Menyimpan waktu setempat tanpa zona.', kenapa: 'Data dari WIB dan WITA tidak bisa dibandingkan.', benar: 'Simpan UTC, ubah saat menampilkan.' }
  ],

  analogi: `Bayangkan **buku harian penjaga mercusuar**.

Hari biasa cukup satu baris: "tenang". Hari badai ditulis setengah halaman. Itu **menyimpan kalau berubah**.

Setelah sepuluh tahun, ia meringkas tiap bulan: "ombak tertinggi 6 meter, tanggal 14". Bukan "rata-rata ombak 0,8 meter", karena kapal tenggelam oleh yang tertinggi, bukan oleh rata-ratanya.

Dan ia hanya membunyikan lonceng saat perlu. Lonceng yang berbunyi setiap malam akan dianggap suara angin.`,

  latihan: [
    'Hitung ruang setahun untuk 40 alat, 3 sensor, tiap 5 menit, 40 byte per baris. Perlukah basis data khusus?',
    'Tulis kebijakan retensi untuk pemantau tambak yang datanya dipakai untuk peringatan harian, perbandingan musim, dan bukti saat ikan mati.',
    'Tulis SQL yang meringkas per jam lengkap dengan jumlah data, dan jelaskan kenapa jumlah itu penting.',
    'Buat program yang menemukan sensor macet (nilainya persis sama terlalu lama) tanpa salah menuduh sensor yang memang stabil.',
    'Alarm gudang pendingin berbunyi 25 kali seminggu dan tidak ada yang peduli lagi. Susun langkah memperbaikinya.'
  ],
  kunci: [
    {
      petunjuk: 'Baris per hari × 365 × ukuran.',
      jawab: `40 × 3 × 288 = 34.560 baris per hari → 12,6 juta baris per tahun → **505 MB**

Tidak perlu. PostgreSQL dengan indeks \`(alat, jenis, waktu)\`, bahkan SQLite, sanggup menanganinya. Basis data deret waktu mulai terasa manfaatnya di ratusan juta baris, atau kalau kamu membutuhkan retensi dan ringkasan otomatis.`
    },
    {
      petunjuk: 'Setiap kegunaan butuh ketelitian dan lama yang berbeda.',
      jawab: `| Data | Disimpan | Untuk |
|---|---|---|
| Mentah (tiap menit) | 60 hari | peringatan, dan bukti kejadian baru |
| Per 10 menit (rendah, tinggi, rata, jumlah) | 3 tahun | perbandingan musim |
| Per hari | selamanya | tren |
| Mentah di sekitar kejadian | selamanya | bukti |

Baris terakhir yang sering terlupa: saat ada kejadian, **salin** data mentah beberapa hari di sekitarnya ke tempat yang tidak ikut terhapus otomatis.`
    },
    {
      petunjuk: 'Kelompokkan menurut jam, lalu hitung empat angka.',
      bahasa: 'teks',
      kode: `SELECT alat, jenis,
       date_trunc('hour', waktu) AS jam,
       min(nilai) AS terendah, max(nilai) AS tertinggi,
       avg(nilai) AS rata, count(*) AS jumlah
FROM bacaan
WHERE waktu >= now() - interval '1 day'
GROUP BY alat, jenis, jam;`,
      catatan: `\`jumlah\` memperlihatkan seberapa boleh dipercaya barisnya. Rata-rata dari 60 bacaan dan dari 2 bacaan tampak sama di grafik, padahal tidak setara.

Jumlah juga diperlukan untuk meringkas lagi. Rata-rata harian harus dihitung dengan bobot jumlah, bukan rata-rata dari rata-rata.`
    },
    {
      petunjuk: 'Bandingkan lamanya diam dengan kebiasaan sensor itu sendiri.',
      bahasa: 'python',
      kode: `import random
random.seed(17)
def deret(v):
    n, isi = 1, []
    for a, b in zip(v, v[1:]):
        if a == b: n += 1
        else: isi.append(n); n = 1
    return isi + [n]
def macet(v, latih=1000):
    biasa = deret(v[:latih])
    batas = max(30, 4 * max(biasa))
    n = 1
    for i in range(1, len(v)):
        n = n + 1 if v[i] == v[i - 1] else 1
        if n > batas: return i, batas
    return None, batas
lincah = [round(28 + random.gauss(0, 0.2), 1) for _ in range(2000)]
stabil, x = [], 5.0
for _ in range(2000):
    x += 0.1 * (random.random() < 0.02) * random.choice([-1, 1])
    stabil.append(round(x, 1))
rusak = lincah[:1400] + [lincah[1399]] * 600
for nama, v in (("lincah", lincah), ("memang stabil", stabil), ("macet sejak 1400", rusak)):
    i, b = macet(v)
    print(f"{nama:<17} batas diam {b:>4} bacaan -> {'MACET, ketahuan di ' + str(i) if i else 'baik'}")`,
      keluaran: `lincah            batas diam   30 bacaan -> baik
memang stabil     batas diam  720 bacaan -> baik
macet sejak 1400  batas diam   30 bacaan -> MACET, ketahuan di 1429`,
      catatan: `Batasnya dipelajari dari sensor itu sendiri. Suhu di dalam tangki besar memang jarang berubah, dan batas yang sama untuk semua sensor akan menuduhnya setiap hari.

Kelemahannya: kalau sensornya sudah macet **selama masa belajar**, kemacetan dianggap kebiasaan. Karena itu periksa dulu data belajarnya dengan mata.`
    },
    {
      petunjuk: 'Perlakukan setiap alarm sebagai pertanyaan: apa yang seharusnya dilakukan orang?',
      jawab: `1. **Kumpulkan** 25 alarm terakhir. Untuk tiap alarm: apakah ada tindakan? Biasanya 20 di antaranya "tidak"
2. **Cari penyebab palsunya**: pintu dibuka saat memuat barang, proses pencairan es terjadwal
3. **Perbaiki aturannya**: lama minimal 15 menit, dua batas, dan jeda selama pencairan es
4. **Pisahkan tingkatnya**: kuning hanya di dasbor, merah menelepon
5. **Tulis tindakannya** di isi alarm: "Suhu −12, seharusnya −18. Periksa pintu 2, lalu hubungi teknisi pendingin"
6. **Uji** aturan baru dengan data setahun terakhir: apakah kejadian sungguhan tetap tertangkap?
7. **Tinjau** tiap bulan. Alarm tanpa tindakan harus dihapus

Targetnya: setiap kali merah berbunyi, orang langsung bergerak karena terbukti selalu benar.`
    }
  ]
});

TOPICS.push({
  id: 'iot-aman',
  judul: 'Keamanan Alat & Pembaruan Jarak Jauh (OTA)',
  kategori: 'iot',
  tag: ['keamanan IoT', 'OTA', 'tanda tangan digital', 'secure boot', 'HMAC', 'replay', 'rollback', 'OWASP IoT', 'identitas'],
  ringkas: 'Alat di lapangan bisa dipegang siapa saja dan harus tetap aman sepuluh tahun. Tanpa cara memperbaruinya dari jauh, satu celah berarti mengganti semuanya.',

  fungsi: `**Menjaga alat, datanya, dan jaringan tempatnya terpasang.**

Terpakai di:

- **Kamera dan kunci pintar**: sasaran favorit penyerang
- **Alat kesehatan** dan industri, yang akibatnya nyata
- **Memperbaiki bug** di ribuan alat tanpa mendatanginya
- **Mematuhi aturan**: beberapa negara sudah melarang kata sandi bawaan yang sama`,

  feynman: {
    inti: `Server ada di ruangan terkunci. Alat IoT ada di **pagar, tiang, dan dinding**. Orang bisa membawanya pulang, membukanya, dan membaca isinya.

Jadi aturan pertamanya: **satu alat dibobol tidak boleh membuka alat lainnya**. Setiap alat punya kuncinya sendiri. Kalau semua alat memakai kata sandi yang sama, membongkar satu berarti menguasai semuanya.

Aturan kedua: **jangan percaya hanya karena pesannya rapi**. Pesan "buka pintu" yang direkam kemarin bisa diputar ulang hari ini. Karena itu setiap pesan diberi nomor urut dan segel yang hanya bisa dibuat pemilik kuncinya.

Aturan ketiga: **pasti ada celah yang belum ketahuan**. Jadi alat harus bisa diperbarui dari jauh, dengan aman. Kalau pembaruannya gagal di tengah jalan karena listrik padam, alatnya harus tetap hidup dengan versi lama.`,
    istilah: [
      { awam: 'pembaruan lewat jaringan', teknis: 'OTA (over-the-air)' },
      { awam: 'segel dengan kunci bersama', teknis: 'HMAC' },
      { awam: 'segel yang bisa diperiksa siapa pun', teknis: 'tanda tangan digital' },
      { awam: 'memutar ulang pesan lama', teknis: 'serangan replay' },
      { awam: 'hanya mau menyala dengan program asli', teknis: 'secure boot' }
    ],
    uji: [
      'Kenapa hash di sebelah berkasnya tidak cukup untuk membuktikan keaslian?',
      'Kenapa alat butuh dua ruang program untuk diperbarui dengan aman?',
      'Kenapa alat harus menolak pembaruan ke versi yang lebih lama?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memeriksa keamanan alat IoT dengan daftar pendek, menyegel pesan, dan merancang pembaruan bertahap.',
    alat: ['Daftar OWASP IoT Top 10', 'Python', 'Opsional: ESP32 dengan dua partisi OTA'],
    langkah: [
      { judul: 'Inventaris dulu', isi: 'Alat apa saja, versinya berapa, terhubung ke mana. Yang tidak terdaftar tidak akan diperbarui.' },
      { judul: 'Ganti semua kata sandi bawaan', isi: 'Dan pastikan alat menolak bekerja sebelum diganti.' },
      { judul: 'Pisahkan jaringannya', isi: 'Alat IoT di VLAN atau Wi-Fi tamu, tidak bisa menjangkau komputer kerja.' },
      { judul: 'Tutup yang tidak perlu', isi: 'Telnet, halaman web lokal, port debug.' },
      { judul: 'Uji pembaruannya', isi: 'Cabut listrik di tengah unduhan dan di tengah penulisan. Alatnya harus selalu hidup lagi.' }
    ],
    cek: [
      'Setiap alat punya kunci yang berbeda',
      'Program baru diperiksa tanda tangannya **sebelum** dijalankan',
      'Ada cara mencabut akses satu alat yang hilang'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: perintah yang tidak bisa dipalsukan atau diputar ulang',

  konsep: `
**Masalah yang paling sering (diringkas dari OWASP IoT)**

| Masalah | Penangkal |
|---|---|
| Kata sandi lemah atau bawaan | unik per alat, wajib diganti |
| Layanan jaringan terbuka | matikan yang tidak dipakai |
| Antarmuka server yang lemah | pemeriksaan hak di setiap permintaan |
| Tidak ada pembaruan aman | OTA dengan tanda tangan |
| Komponen usang | daftar komponen (SBOM), pantau celahnya |
| Data tidak dilindungi | TLS, dan kumpulkan seperlunya |
| Perangkat mudah dibongkar | kunci port debug, enkripsi flash |

**Hash, HMAC, tanda tangan**

| | Membuktikan | Kunci |
|---|---|---|
| Hash | isinya tidak rusak | tidak ada, siapa pun bisa membuatnya |
| HMAC | dari pemegang kunci bersama | sama di dua sisi |
| Tanda tangan digital | dari pemilik kunci rahasia | alat hanya menyimpan kunci **publik** |

Untuk pembaruan, pakai tanda tangan digital. Alat yang dibongkar hanya membocorkan kunci publik, yang memang boleh diketahui siapa saja.

**Melawan pemutaran ulang**: sertakan nomor yang selalu naik, dan tolak yang tidak lebih besar daripada yang terakhir.

**OTA dengan dua ruang (A/B)**

1. Program berjalan di A. Yang baru ditulis ke B
2. Periksa tanda tangan dan versinya
3. Tandai "coba B sekali", lalu nyalakan ulang
4. B memeriksa dirinya: sensor terbaca, server tersambung
5. Kalau sehat, B dikukuhkan. Kalau tidak, kembali ke A sendiri

**Penyebaran bertahap**: 1%, 10%, 50%, 100%. Berhenti otomatis kalau tingkat kegagalannya naik.

**Akhir hidup**: tulis sampai kapan alat akan mendapat pembaruan. Alat yang sudah tidak didukung sebaiknya diputus dari internet.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import hashlib, hmac, json

def segel(kunci, nomor, isi):
    badan = json.dumps([nomor, isi], separators=(",", ":")).encode()
    return badan, hmac.new(kunci, badan, hashlib.sha256).hexdigest()

def terima(kunci, badan, tanda, terakhir):
    benar = hmac.new(kunci, badan, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(benar, tanda):
        return None, "segel salah"
    nomor, isi = json.loads(badan)              # baru dibaca SESUDAH segelnya terbukti
    if nomor <= terakhir:
        return None, "pesan lama diputar ulang"
    return nomor, isi`,
      penjelasan: `
Dua urutan yang tidak boleh ditukar.

**Periksa segel dulu, baru baca isinya.** Kalau dibaca dulu, pesan palsu sempat masuk ke pengurai JSON-mu, dan pengurai adalah tempat celah sering bersembunyi.

**Nomornya ikut disegel.** Kalau nomor dikirim di luar segel, penyerang tinggal menggantinya dengan yang lebih besar.

\`compare_digest\` membandingkan dengan lama yang selalu sama. Tanda \`==\` biasa berhenti di huruf pertama yang berbeda, dan selisih waktunya bisa dipakai menebak segelnya huruf demi huruf.
`
    }
  ],

  kode: {
    python: String.raw`# Segel pesan, pembaruan yang tahan listrik padam, dan penyebaran bertahap
import hashlib
import hmac
import json
import random

def segel(k, nomor, isi):
    b = json.dumps([nomor, isi]).encode()
    return b, hmac.new(k, b, hashlib.sha256).hexdigest()

print("1) Pintu gerbang menerima perintah")
kunci, terakhir = b"kunci-khusus-alat-07", 40
asli = segel(kunci, 41, "buka")
palsu = (json.dumps([42, "buka"]).encode(), "0" * 64)
ubah = (asli[0].replace(b"41", b"43"), asli[1])
lain = segel(b"kunci-khusus-alat-12", 44, "buka")
for nama, (b, t) in (("perintah asli", asli), ("direkam lalu diputar ulang", asli), ("segel karangan", palsu), ("nomor diganti", ubah), ("kunci curian dari alat lain", lain)):
    if not hmac.compare_digest(hmac.new(kunci, b, hashlib.sha256).hexdigest(), t):
        h = "DITOLAK, segel salah"
    else:
        n, isi = json.loads(b)
        h = f"dijalankan: {isi}" if n > terakhir else "DITOLAK, nomor lama"
        terakhir = max(terakhir, n)
    print(f"   {nama:<28} {h}")

print("\n2) 2.000 alat diperbarui, listrik bisa padam kapan saja (1% kemungkinan)")
random.seed(14)
def perbarui(dua_ruang):
    padam = random.random() < 0.01
    if not padam: return "baru"
    return "lama, coba lagi besok" if dua_ruang else "MATI TOTAL"
for nama, ab in (("menimpa program lama", False), ("dua ruang A/B", True)):
    h = [perbarui(ab) for _ in range(2000)]
    print(f"   {nama:<22} " + ", ".join(f"{k}: {h.count(k)}" for k in sorted(set(h))))

print("\n3) Pembaruan yang ternyata merusak 6% alat (model lama)")
def sebar(tahap, batas=0.02, n=10000):
    random.seed(8)
    rusak, sudah = 0, 0
    for porsi in tahap:
        target = int(n * porsi)
        gagal = sum(random.random() < 0.06 for _ in range(target - sudah))
        rusak += gagal
        laju = gagal / (target - sudah)
        sudah = target
        if laju > batas and porsi < 1:
            return f"dihentikan di {porsi:.0%}, {rusak} alat rusak"
    return f"selesai, {rusak} alat rusak"
print("   langsung ke semua  :", sebar([1]))
print("   1% -> 10% -> 100%  :", sebar([0.01, 0.1, 1]))

print("\n4) Aturan menerima program baru")
def boleh(paket, versi_kini):
    if not paket["tanda_tangan_sah"]: return "tolak: bukan dari kita"
    if paket["model"] != "K2": return "tolak: untuk model lain"
    if paket["versi"] <= versi_kini: return "tolak: versi lama (bisa berisi celah yang sudah ditutup)"
    return "terima"
for p in ({"versi": 9, "model": "K2", "tanda_tangan_sah": True}, {"versi": 9, "model": "K2", "tanda_tangan_sah": False}, {"versi": 5, "model": "K2", "tanda_tangan_sah": True}, {"versi": 9, "model": "K1", "tanda_tangan_sah": True}):
    print(f"   v{p['versi']} {p['model']}: {boleh(p, 8)}")`
  },

  output: `1) Pintu gerbang menerima perintah
   perintah asli                dijalankan: buka
   direkam lalu diputar ulang   DITOLAK, nomor lama
   segel karangan               DITOLAK, segel salah
   nomor diganti                DITOLAK, segel salah
   kunci curian dari alat lain  DITOLAK, segel salah

2) 2.000 alat diperbarui, listrik bisa padam kapan saja (1% kemungkinan)
   menimpa program lama   MATI TOTAL: 15, baru: 1985
   dua ruang A/B          baru: 1989, lama, coba lagi besok: 11

3) Pembaruan yang ternyata merusak 6% alat (model lama)
   langsung ke semua  : selesai, 583 alat rusak
   1% -> 10% -> 100%  : dihentikan di 1%, 3 alat rusak

4) Aturan menerima program baru
   v9 K2: terima
   v9 K2: tolak: bukan dari kita
   v5 K2: tolak: versi lama (bisa berisi celah yang sudah ditutup)
   v9 K1: tolak: untuk model lain`,

  proyek: [
    {
      nama: 'Aplikasi verifikasi sertifikat (tugas blockchain Keamanan Informasi)',
      isi: `Aplikasi verifikasi sertifikat di tugas blockchain-ku menyimpan **hash** setiap sertifikat di rantai buatan sendiri. Kalau isi sertifikatnya diubah satu huruf, hash-nya tidak cocok lagi.

Aku sempat mengira cara yang sama cukup untuk pembaruan alat: taruh hash di sebelah berkasnya. Ternyata tidak. Hash hanya membuktikan berkasnya **tidak rusak**. Penyerang yang bisa mengganti berkas di server juga bisa mengganti hash-nya sekalian.

Yang kurang adalah bukti **siapa** yang membuatnya. Itu tugas tanda tangan digital, dan aplikasiku juga belum memilikinya: siapa pun yang membuka halaman penerbitan bisa mengetik nama penerbit apa saja. Jadi kekurangan yang kutemukan di tugasku sendiri adalah kekurangan yang sama yang membuat alat IoT murah mudah diambil alih.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menanam satu kunci yang sama di semua alat.', kenapa: 'Membongkar satu alat berarti menguasai semuanya.', benar: 'Kunci unik per alat, ditanam saat produksi.' },
    { salah: 'Memeriksa hash tetapi tidak memeriksa tanda tangan.', kenapa: 'Hash membuktikan keutuhan, bukan asal-usul.', benar: 'Tanda tangani dengan kunci rahasia yang tidak pernah ada di alat.' },
    { salah: 'Memperbarui semua alat sekaligus.', kenapa: 'Satu bug membuat semuanya mati bersamaan.', benar: 'Bertahap, dan berhenti otomatis.' },
    { salah: 'Membuka port alat ke internet lewat router.', kenapa: 'Ditemukan pemindai otomatis dalam hitungan jam.', benar: 'Biarkan alat yang menghubungi server.' }
  ],

  analogi: `Bayangkan **kurir yang mengantar surat perintah ke pos-pos penjagaan**.

Setiap pos punya cap lilin rahasianya sendiri. Kalau satu cap dicuri, pos lain tetap aman. Suratnya bernomor, sehingga surat lama yang ditemukan musuh di tempat sampah tidak berlaku lagi.

Saat peraturan baru datang, penjaga tidak langsung membakar buku lama. Ia membaca buku baru, mencobanya sehari, dan baru menyimpannya kalau masuk akal. Kalau halamannya sobek, ia kembali ke buku lama. Itulah **dua ruang A/B**.`,

  latihan: [
    `Pabrik memakai kata sandi \`admin123\` di 5.000 kamera. Jelaskan akibatnya dan perbaikan untuk kamera yang sudah terpasang.`,
    'Alat mengirim suhu dengan HMAC tanpa nomor urut. Serangan apa yang masih bisa dilakukan? Apakah berbahaya untuk data suhu?',
    'Kenapa alat harus tetap menyimpan kunci publik untuk memeriksa pembaruan, dan apa yang terjadi kalau kunci rahasianya bocor?',
    'Tulis simulasi A/B lengkap: unduh, periksa, coba, kukuhkan, atau kembali. Uji dengan program rusak dan listrik padam.',
    'Susun daftar periksa satu halaman untuk seseorang yang ingin memasang lima kamera dan dua kunci pintar di rumahnya.'
  ],
  kunci: [
    {
      petunjuk: 'Pikirkan apa yang dilakukan program jahat yang otomatis mencoba kata sandi umum.',
      jawab: `**Akibat**: jaringan alat yang diambil alih (botnet) mencoba daftar kata sandi umum di seluruh internet. Kamera yang terbuka masuk dalam hitungan jam, lalu dipakai menyerang pihak lain, mengintip rumah, atau masuk ke jaringan di belakangnya.

**Yang sudah terpasang**: kirim pembaruan yang (1) memaksa pemilik mengganti kata sandi saat login berikutnya, (2) menutup akses dari internet sampai diganti, dan (3) mematikan telnet.

**Produksi berikutnya**: kata sandi acak berbeda di setiap stiker, atau tanpa kata sandi sama sekali: pendaftaran lewat kode QR yang hanya berlaku sekali.`
    },
    {
      petunjuk: 'Apa yang bisa dilakukan orang yang hanya bisa merekam dan mengirim ulang?',
      jawab: `**Pemutaran ulang.** Penyerang merekam "suhu 4°C" yang asli dan sah, lalu mengirimkannya terus saat kulkasnya sebenarnya sudah mati. Segelnya benar, karena pesannya memang asli.

Untuk grafik suhu ruangan, akibatnya kecil. Untuk kulkas vaksin atau alarm kebakaran, sangat berbahaya.

Obatnya: nomor urut atau waktu yang ikut disegel, dan server menolak yang tidak lebih baru.`
    },
    {
      petunjuk: 'Siapa yang membuat segel, dan siapa yang hanya memeriksa?',
      jawab: `Kunci publik hanya bisa **memeriksa**. Alat yang dibongkar tidak membocorkan kemampuan membuat pembaruan palsu.

Kalau kunci **rahasianya** bocor, penyerang bisa menandatangani program jahat yang diterima semua alat. Persiapannya:

- Simpan kunci di perangkat khusus (HSM), bukan di laptop
- Tanam **dua** kunci publik: utama dan cadangan. Kunci cadangan dipakai untuk mengirim pembaruan yang mencabut kunci utama
- Batasi siapa yang boleh menandatangani, dan catat setiap tanda tangan`
    },
    {
      petunjuk: 'Buat keadaan yang bertahan melewati listrik padam: ruang aktif, ruang percobaan, dan penanda.',
      bahasa: 'python',
      kode: `import random
class Alat:
    def __init__(self):
        self.ruang = {"A": ("v1", True), "B": (None, False)}   # versi, sehat
        self.aktif, self.coba = "A", None
    def nyala(self):
        if self.coba:
            r, self.coba = self.coba, None                       # hanya satu kesempatan
            if self.ruang[r][0] and self.ruang[r][1]:
                self.aktif = r                                   # sehat: dikukuhkan
        return self.ruang[self.aktif][0]
    def perbarui(self, versi, sehat, padam=None):
        lain = "B" if self.aktif == "A" else "A"
        self.ruang[lain] = (None, False)
        if padam == "saat menulis": return self.nyala()
        self.ruang[lain] = (versi, sehat)
        if padam == "sebelum menandai": return self.nyala()
        self.coba = lain
        return self.nyala()
a = Alat()
print("v2 sehat              ->", a.perbarui("v2", True))
print("v3 rusak              ->", a.perbarui("v3", False))
print("v3b, padam saat tulis ->", a.perbarui("v3b", True, "saat menulis"))
print("v3b diulang           ->", a.perbarui("v3b", True))
random.seed(4)
hidup = 0
for i in range(5000):
    hidup += a.perbarui(f"x{i}", random.random() < 0.7, random.choice([None, None, "saat menulis", "sebelum menandai"])) is not None
print(f"5.000 pembaruan acak: {hidup} kali tetap hidup")`,
      keluaran: `v2 sehat              -> v2
v3 rusak              -> v2
v3b, padam saat tulis -> v2
v3b diulang           -> v3b
5.000 pembaruan acak: 5000 kali tetap hidup`,
      catatan: `Kuncinya: ruang yang sedang dipakai **tidak pernah** disentuh. Penanda \`coba\` dihapus sebelum percobaannya dimulai, sehingga program yang macet hanya mendapat satu kesempatan.`
    },
    {
      petunjuk: 'Urutkan dari yang paling mengurangi risiko.',
      jawab: `**Sebelum membeli**
- Mereknya masih memberi pembaruan? Sampai kapan?
- Bisa bekerja tanpa server pabrik?

**Saat memasang**
- Ganti kata sandi, masing-masing berbeda
- Aktifkan verifikasi dua langkah di akunnya
- Masukkan ke Wi-Fi tamu, terpisah dari laptop
- Matikan UPnP di router, jangan membuka port
- Jangan mengarahkan kamera ke kamar atau rumah tetangga

**Sesudahnya**
- Pembaruan otomatis menyala, dan periksa tiap 3 bulan
- Kunci pintar: selalu ada kunci fisik, dan coba apa yang terjadi saat baterainya habis
- Saat dijual atau dibuang: kembalikan ke setelan pabrik dan hapus dari akun`
    }
  ]
});
