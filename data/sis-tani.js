/* ============================================================
   sis-tani.js — materi Sistem Pertanian dan Perikanan
   (mata kuliah pilihan Teknik Komputer)

   Mata kuliah ini TIDAK ada di Informatika. Silabus resminya
   tidak ditemukan di dokumen kurikulum yang dibaca, jadi pokok
   bahasannya disusun dari nama dan uraian mata kuliahnya
   (perancangan, implementasi, dan pengujian sistem), dengan
   rujukan:

     - Panduan FAO tentang irigasi, pascapanen, dan pengkajian
       stok ikan
     - Webster & Oliver, "Geostatistics for Environmental
       Scientists"
     - Buku teks mekanika fluida untuk pompa dan perpipaan

   Sensor tanah, irigasi, rumah kaca, kualitas air, dan citra
   tanaman sudah dibahas di smart-farming.js. Di sini bahasannya
   merangkai alat yang utuh: pakan, pompa, lahan, pascapanen,
   dan penangkapan ikan. Semua angka di contoh kode adalah
   angka buatan.
   ============================================================ */

TOPICS.push({
  id: 'tani-pakan',
  judul: 'Merancang Pemberi Pakan Otomatis, dari Kebutuhan sampai Uji',
  kategori: 'sis-tani',
  tag: ['pemberi pakan', 'load cell', 'takaran', 'macet', 'listrik padam', 'kebutuhan', 'uji lapangan'],
  ringkas: 'Alat yang lupa memberi makan sekali tidak apa-apa. Alat yang memberi makan tiga kali sekaligus bisa membunuh kolamnya.',

  fungsi: `**Merangkai motor, timbangan, jam, dan program menjadi alat yang tetap benar saat listrik padam dan pakannya menggumpal.**

Terpakai di:

- **Kolam** lele, nila, dan udang
- **Kandang ayam** dan sapi
- **Takaran pupuk** dan bahan kimia
- **Mesin kopi**: masalahnya sama persis`,

  feynman: {
    inti: `Menitipkan ikan ke tetangga itu mudah: "Tolong kasih makan jam 8 dan jam 4." Tetangga yang baik melakukan lebih dari itu. Kalau ia terlambat dua hari, ia **tidak** menuangkan pakan dua hari sekaligus. Kalau pakannya menggumpal, ia mengetuk kalengnya. Kalau ikannya tidak mau makan, ia berhenti dan meneleponmu.

Alat otomatis hanya melakukan apa yang ditulis. "Putar motor 10 detik jam 8" terdengar cukup. Lalu pakannya lembap dan menempel di corong. Motornya berputar 10 detik, tidak ada yang jatuh, dan programnya mencatat "sudah diberi makan".

Merancang alat ini berarti menuliskan semua yang dilakukan tetangga yang baik tanpa disuruh.`,
    istilah: [
      { awam: 'sekian persen dari berat ikan', teknis: 'tingkat pemberian pakan' },
      { awam: 'pakan yang membentuk jembatan di corong', teknis: 'bridging' },
      { awam: 'sensor berat dari logam yang melentur', teknis: 'load cell' },
      { awam: 'menakar dengan melihat berat yang berkurang', teknis: 'loss-in-weight' },
      { awam: 'yang harus dilakukan alat, bisa diuji', teknis: 'kebutuhan' }
    ],
    uji: [
      'Kenapa memberi pakan berdasarkan waktu motor kurang bisa dipercaya?',
      'Apa yang harus dilakukan alat setelah listrik padam enam jam?',
      'Bagaimana alat tahu bahwa pakannya benar-benar jatuh?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis kebutuhan sebuah alat takar, membuat purwarupanya, dan mengujinya sampai ia gagal dengan aman.',
    alat: ['Botol besar sebagai corong', 'Motor servo atau stepper', 'Load cell 5 kg dengan HX711', 'ESP32', 'Pakan'],
    langkah: [
      { judul: 'Tulis yang harus dilakukan', isi: 'Berapa gram, berapa kali, selisih yang boleh, dan apa yang terjadi saat gagal.' },
      { judul: 'Hitung pakannya', isi: 'Jumlah ikan × berat rata-rata × persen per hari.' },
      { judul: 'Uji takarannya kosong', isi: 'Seratus kali ke ember. Timbang setiap kali.' },
      { judul: 'Rusak dengan sengaja', isi: 'Pakan basah, corong kosong, listrik dicabut di tengah.' },
      { judul: 'Baru pasang di kolam', isi: 'Seminggu, dengan orang yang tetap memeriksa.' }
    ],
    cek: [
      'Setiap kebutuhan punya uji yang sudah dijalankan',
      'Alat melapor saat takarannya tidak tercapai',
      'Ada cara memberi pakan dengan tangan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: takar, periksa, lalu mengaku',

  konsep: `
**Berapa banyak**

\`pakan per hari = jumlah ikan × berat rata-rata × tingkat pemberian\`

Tingkatnya turun saat ikan membesar: sekitar 5% untuk yang kecil, 2–3% untuk yang besar. Karena itu angkanya diperbarui setiap 1–2 minggu dari **contoh timbangan**.

**Tiga cara menakar**

| Cara | Selisih | Masalahnya |
|---|---|---|
| Waktu motor | 10–20% | berubah menurut kelembapan dan isi corong |
| Volume (sekat putar) | 5–10% | pakan hancur, sekat aus |
| Berat berkurang | 1–3% | angin, getaran, lebih mahal |

**Kalibrasi load cell**: dua titik, kosong dan beban yang diketahui. \`berat = (baca − nol)/skala\`. Nolnya bergeser karena suhu, jadi yang dipakai adalah **selisih** sebelum dan sesudah, bukan nilai mutlaknya.

**Keputusan setelah listrik padam**

- Jam disimpan di RTC berbaterai, bukan dihitung sejak menyala
- Pemberian terakhir disimpan di memori tetap, **sebelum** motor berputar
- Yang terlewat tidak dirapel. Beri satu porsi kalau masih dalam 2 jam, selain itu tunggu jadwal berikutnya

**Yang harus dianggap akan terjadi**: corong kosong, pakan menggumpal, motor macet, timbangan putus, jam salah, tikus.

**Matriks kebutuhan–uji**: setiap baris kebutuhan punya nomor uji. Kebutuhan tanpa uji hanyalah harapan. Cara menulisnya ada di Rekayasa Sistem Berbasis Komputer.

Pakan, oksigen, dan amonia di kolamnya sendiri ada di Smart Farming dan Akuakultur.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def beri(target, berat, motor, simpan, lapor, maks_detik=40):
    """berat(): gram di corong, motor(nyala), simpan(teks): ke memori tetap"""
    awal = berat(); simpan("mulai")
    if awal < target: lapor("corong hampir kosong")
    turun, t, terakhir = 0, 0, 0
    motor(True)
    while turun < target - 6 and t < maks_detik:            # 6 g masih melayang saat motor berhenti
        tunggu(1); t += 1; turun = awal - berat()
        if t % 8 == 0:
            if turun - terakhir < 3: motor(False); goyang(); motor(True)
            terakhir = turun
    motor(False); tunggu(2); turun = awal - berat()
    simpan(f"selesai {turun:.0f}")
    if turun < 0.8 * target: lapor(f"hanya {turun:.0f} dari {target} g")
    return turun`,
      penjelasan: `
\`simpan("mulai")\` ditulis **sebelum** motor berputar. Kalau listrik padam di tengah jalan, setelah menyala program melihat "mulai" tanpa "selesai", dan tahu bahwa sebagian sudah diberikan. Kalau urutannya dibalik, ia akan memberi sekali lagi dari awal.

\`maks_detik\` adalah pengaman terakhir. Timbangan yang putus selalu membaca angka yang sama. Tanpa batas ini, motornya berputar sampai corongnya kosong.

Baris terakhir memisahkan alat yang baik dari yang berbahaya: ia **mengaku** gagal. \`return turun\` mengembalikan yang benar-benar terjadi, bukan yang diminta.
`
    }
  ],

  kode: {
    python: String.raw`# Ransum, tiga cara menakar, pakan yang macet, listrik padam, dan kebutuhan yang belum diuji
import random
random.seed(71)
print("1) Seribu ikan, pakan per hari dan per pemberian (4 kali)")
for w, p in ((10, .05), (50, .04), (150, .03), (300, .02)): h = 1000 * w * p; print(f"   berat {w:>3} g x {p:.0%} -> {h / 1000:4.1f} kg per hari, {h / 4:5.0f} g sekali beri")

def waktu(t, basah, isi): return t * (1 - .25 * basah) * (.85 + .3 * isi) * random.gauss(1, .03)
def volume(t, basah, isi): return round(t / 25) * 25 * (1 - .08 * basah) * random.gauss(1, .02)
def timbang(t, basah, isi): return t + random.gauss(0, 6)
print("\n2) Target 375 g, dua ratus kali, kelembapan dan isi corong berubah")
for n, f in (("waktu motor", waktu), ("sekat putar", volume), ("berat berkurang", timbang)): D = [f(375, random.random(), random.random()) for _ in range(200)]; r = sum(D) / 200; print(f"   {n:<16} rata-rata {r:.0f} g, paling meleset {max(abs(d / 375 - 1) for d in D):.0%}, sebulan (120 kali) selisihnya {(r - 375) * 120 / 1000:+.1f} kg")

def bulan(periksa, hari=60):
    macet, lapar, terpanjang, hitung, catatan = False, 0, 0, 0, 0
    rng = random.Random(3)
    for _ in range(hari * 4):
        macet = macet or rng.random() < .03
        if macet and periksa: macet = rng.random() > .8                             # digoyang, 80% berhasil
        catatan += 1
        if macet: lapar += 1; hitung += 1; terpanjang = max(terpanjang, hitung)
        else: hitung = 0
        if macet and (periksa and hitung >= 2 or rng.random() < .05): macet = False   # orang datang
    return catatan, lapar, terpanjang
print("\n3) Dua bulan, pakan menggumpal 3% dari waktu")
for n, p in (("tidak memeriksa berat", False), ("memeriksa, menggoyang, melapor", True)): c, l, t = bulan(p); print(f"   {n:<31} tercatat 'sudah diberi' {c} kali, sebenarnya kosong {l} kali, terpanjang {t / 4:.1f} hari berturut-turut")

print("\n4) Listrik padam jam 07.00-17.00, jadwal 08, 11, 14, 17 (375 g)")
for n, f in (("menghitung waktu sejak menyala", lambda: [17 + 3 * k for k in range(3)]), ("merapel semua yang terlewat", lambda: [17, 17, 17, 17]), ("yang terlewat dilewati", lambda: [17])): J = f(); m = max(J.count(j) for j in J) * 375; print(f"   {n:<31} memberi jam {', '.join(str(j) for j in J)} -> terbanyak sekaligus {m} g" + ("  BAHAYA: sisanya membusuk malam itu" if m > 750 else ""))

K = [("K1 selisih takaran paling banyak 5%", "U1 seratus kali ke ember", "lulus"), ("K2 melapor dalam 10 menit saat macet", "U2 corong disumbat kain", "lulus"), ("K3 tidak merapel setelah padam", "U3 cabut listrik 6 jam", "gagal"), ("K4 tahan hujan dan tikus", "", ""), ("K5 bisa diberi dengan tangan", "U5 penjaga kolam mencobanya", "lulus")]
print("\n5) Kebutuhan yang belum terbukti:", "; ".join(k + (" (belum ada ujinya)" if not u else f" ({u}: {h})") for k, u, h in K if h != "lulus"))`
  },

  output: `1) Seribu ikan, pakan per hari dan per pemberian (4 kali)
   berat  10 g x 5% ->  0.5 kg per hari,   125 g sekali beri
   berat  50 g x 4% ->  2.0 kg per hari,   500 g sekali beri
   berat 150 g x 3% ->  4.5 kg per hari,  1125 g sekali beri
   berat 300 g x 2% ->  6.0 kg per hari,  1500 g sekali beri

2) Target 375 g, dua ratus kali, kelembapan dan isi corong berubah
   waktu motor      rata-rata 331 g, paling meleset 34%, sebulan (120 kali) selisihnya -5.3 kg
   sekat putar      rata-rata 358 g, paling meleset 12%, sebulan (120 kali) selisihnya -2.0 kg
   berat berkurang  rata-rata 375 g, paling meleset 4%, sebulan (120 kali) selisihnya +0.0 kg

3) Dua bulan, pakan menggumpal 3% dari waktu
   tidak memeriksa berat           tercatat 'sudah diberi' 240 kali, sebenarnya kosong 81 kali, terpanjang 5.8 hari berturut-turut
   memeriksa, menggoyang, melapor  tercatat 'sudah diberi' 240 kali, sebenarnya kosong 3 kali, terpanjang 0.5 hari berturut-turut

4) Listrik padam jam 07.00-17.00, jadwal 08, 11, 14, 17 (375 g)
   menghitung waktu sejak menyala  memberi jam 17, 20, 23 -> terbanyak sekaligus 375 g
   merapel semua yang terlewat     memberi jam 17, 17, 17, 17 -> terbanyak sekaligus 1500 g  BAHAYA: sisanya membusuk malam itu
   yang terlewat dilewati          memberi jam 17 -> terbanyak sekaligus 375 g

5) Kebutuhan yang belum terbukti: K3 tidak merapel setelah padam (U3 cabut listrik 6 jam: gagal); K4 tahan hujan dan tikus (belum ada ujinya)`,

  proyek: [
    {
      nama: 'Biaya terbesar yang tidak pernah ditimbang (UMKM susu sapi perah, KWU)',
      isi: `Dalam rencana usaha susu sapi perah yang disusun kelompokku, pakan adalah biaya terbesar: sekitar **Rp72 juta** setahun. Penjualan setahunnya sekitar Rp220 juta, jadi hampir sepertiga uang yang masuk kembali ke mulut sapi.

Dengan angka itu, ketelitian takaran punya harga. Takaran yang rata-rata 5% terlalu banyak berarti Rp3,6 juta setahun, dan tidak akan terlihat siapa pun, karena sapinya tetap makan dan pakannya tetap habis. Sebaliknya, 5% terlalu sedikit menghemat uang yang sama, tetapi menurunkan susunya.

Alat pertama yang layak dibeli mungkin bukan pemberi pakan otomatis, melainkan **timbangan gantung**. Seminggu menimbang takaran tangan sudah menjawab apakah masalahnya ada. Otomatisasi memperbaiki sesuatu yang sudah diukur. Tanpa ukuran, ia hanya mengulang kesalahannya dengan lebih rapi.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mencatat "sudah diberi" saat motornya selesai berputar.', kenapa: 'Pakannya bisa tidak jatuh sama sekali.', benar: 'Catat dari berat yang berkurang.' },
    { salah: 'Merapel pakan yang terlewat.', kenapa: 'Sisa pakan membusuk dan menghabiskan oksigen.', benar: 'Lewati, atau beri satu porsi saja.' },
    { salah: 'Menguji hanya dengan pakan baru yang kering.', kenapa: 'Musim hujan membuatnya menggumpal.', benar: 'Uji dengan pakan yang sengaja dilembapkan.' },
    { salah: 'Membuat alat tanpa cara manual.', kenapa: 'Satu kerusakan membuat ikan tidak makan.', benar: 'Tutup yang bisa dibuka tangan, dan sendok takar di sebelahnya.' }
  ],

  analogi: `Bayangkan **menitipkan kucing** dengan kertas petunjuk.

"Isi mangkuk jam 7." Orang yang harfiah mengisi mangkuk yang masih penuh, setiap pagi, seminggu. Ia mengikuti petunjuknya dengan sempurna.

Petunjuk yang baik berbunyi: "Isi **kalau kosong**. Kalau dua hari tidak disentuh, telepon aku." Program yang baik adalah petunjuk yang baik.`,

  latihan: [
    'Kolam berisi 2.000 ikan dengan berat rata-rata 80 g dan tingkat pemberian 3%. Berapa pakan per hari, dan berapa sekali beri kalau 3 kali?',
    'Load cell membaca 84.000 saat kosong dan 504.000 dengan beban 2 kg. Berapa gram kalau membaca 294.000?',
    'Alat menakar 4% terlalu banyak. Pakannya 6 kg per hari seharga Rp12.000 per kg. Berapa ruginya selama 100 hari?',
    'Tulis pengatur jadwal yang menyimpan keadaannya, dan buktikan ia benar walaupun listrik padam di saat mana pun.',
    'Penjaga tambak berusia 60 tahun akan memakai alatmu. Rancang apa yang ada di kotaknya: tombol, lampu, dan tulisan.'
  ],
  kunci: [
    {
      petunjuk: 'Kalikan ketiganya.',
      jawab: `2.000 × 80 × 0,03 = 4.800 g = **4,8 kg per hari**

Sekali beri: **1,6 kg**`
    },
    {
      petunjuk: 'Skala = selisih baca dibagi beban.',
      jawab: `420.000/2.000 = 210 per gram

(294.000 − 84.000)/210 = **1.000 g**`
    },
    {
      petunjuk: 'Kelebihannya dikali harga dan hari.',
      jawab: `6 × 0,04 = 0,24 kg per hari

0,24 × 12.000 × 100 = **Rp288.000**, belum termasuk air yang memburuk karena sisanya`
    },
    {
      petunjuk: 'Coba matikan listrik di setiap langkah yang mungkin, lalu periksa hasilnya.',
      bahasa: 'python',
      kode: `JADWAL = [8, 11, 14, 17]
class Mati(Exception): pass
def sehari(padam_di, menyala_lagi):
    """padam_di: nomor langkah saat listrik hilang; menyala_lagi: jamnya. Mengembalikan daftar pemberian."""
    simpan = {"mulai": 0, "selesai": 0}; beri = []; langkah = [0]; aktif = [True]
    def titik():                                        # setiap titik ini bisa menjadi saat listrik padam
        langkah[0] += 1
        if aktif[0] and langkah[0] == padam_di: aktif[0] = False; raise Mati
    def jalan(dari):
        for jam in range(dari, 24):
            J = [j for j in JADWAL if j <= jam and j > simpan["mulai"]]
            if J and jam - J[-1] <= 2:
                titik(); simpan["mulai"] = J[-1]
                titik(); beri.append((jam, J[-1]))
                titik(); simpan["selesai"] = J[-1]
            elif J: simpan["mulai"] = J[-1]             # sudah terlalu lama, dilewati
    try: jalan(0)
    except Mati: jalan(menyala_lagi)
    return beri
buruk = 0; hilang = {}
for p in range(1, 13):
    for m in range(8, 22):
        b = sehari(p, m); jadwal = [j for _, j in b]; jam = [h for h, _ in b]
        buruk += len(jadwal) != len(set(jadwal)) or len(jam) != len(set(jam)); hilang[len(JADWAL) - len(b)] = hilang.get(len(JADWAL) - len(b), 0) + 1
print("168 skenario padam; pemberian ganda:", buruk)
print("banyaknya porsi yang hilang -> jumlah skenario:", dict(sorted(hilang.items())))`,
      keluaran: `168 skenario padam; pemberian ganda: 0
banyaknya porsi yang hilang -> jumlah skenario: {0: 71, 1: 60, 2: 21, 3: 12, 4: 4}`,
      catatan: `Program ini memilih **kehilangan satu porsi** daripada memberi dua kali. Itu keputusan yang disengaja: \`mulai\` ditulis sebelum pakan jatuh. Skenario yang kehilangan dua porsi atau lebih berasal dari padam yang berlangsung berjam-jam. Untuk alat yang memberi obat atau oksigen, pilihannya bisa berbeda.`
    },
    {
      petunjuk: 'Ia tidak akan membuka aplikasi. Yang di kotak harus cukup.',
      jawab: `**Tiga lampu besar**: hijau "sudah makan hari ini 3/4", kuning "isi pakan", merah "tidak jatuh, periksa corong". Tulisannya di sebelah lampunya, bukan di buku.

**Dua tombol**: "BERI SEKARANG" (satu porsi, tidak bisa ditekan dua kali dalam 1 jam) dan "BERHENTI" (merah, paling besar).

**Tidak ada**: menu, layar sentuh, pengaturan jam. Jamnya mengikuti RTC. Jumlah pakan diubah dengan satu putaran bernomor 1–10, dengan tabel kecil di tutupnya: "ikan sebesar jari = 3, setelapak = 6".

**Suara**: satu bunyi pendek saat memberi. Penjaga yang tidak mendengar bunyi jam 8 akan datang sendiri. Itu alarm yang paling andal.

**Pintu samping** untuk menuang dengan tangan, tanpa alat.

**Uji**: minta ia mengisi pakan, membaca lampunya, dan membersihkan sumbatan, sambil kamu diam. Kalau ia bertanya sekali saja, tulisan di titik itu diperbaiki.`
    }
  ]
});

TOPICS.push({
  id: 'tani-pompa',
  judul: 'Pompa & Pipa: Tinggi Angkat, Gesekan & Tenaga Surya',
  kategori: 'sis-tani',
  tag: ['pompa', 'head', 'gesekan pipa', 'Hazen-Williams', 'titik kerja', 'NPSH', 'pompa surya', 'tandon'],
  ringkas: 'Pompa yang sama, pipa yang lebih besar, air dua kali lipat. Masalahnya sering bukan di pompanya.',

  fungsi: `**Memilih pompa, pipa, dan sumber listriknya supaya air sampai ke lahan dengan biaya terendah.**

Terpakai di:

- **Irigasi** dan pengisian kolam
- **Air bersih** desa dan rumah bertingkat
- **Pendingin** pusat data
- **Pemadam kebakaran**`,

  feynman: {
    inti: `Minum jus dengan sedotan. Sedotan biasa: mudah. Sedotan pengaduk kopi yang tipis: pipimu kempot, dan yang naik hanya sedikit. Mulutmu sama kuatnya. Yang berubah **gesekannya**.

Pompa bekerja melawan dua hal. Pertama, ketinggian: mengangkat air ke atas selalu butuh tenaga. Kedua, gesekan di pipa, yang naik **hampir empat kali** kalau alirannya dua kali.

Maka pompa tidak punya "debit 60 liter per menit". Ia punya kurva: di tempat datar banyak, di tempat tinggi sedikit. Pipamu juga punya kurva. Keduanya bertemu di satu titik, dan di titik itulah pompamu bekerja, suka atau tidak.

Dan satu batas yang tidak bisa ditawar: tidak ada pompa di permukaan yang bisa **menghisap** air dari kedalaman 15 meter. Bukan karena lemah. Udaranya yang tidak cukup kuat mendorong.`,
    istilah: [
      { awam: 'tekanan yang dinyatakan sebagai tinggi air', teknis: 'head' },
      { awam: 'hilang karena gesekan pipa', teknis: 'head loss' },
      { awam: 'tempat kurva pompa dan kurva pipa bertemu', teknis: 'titik kerja' },
      { awam: 'air mendidih karena tekanan terlalu rendah', teknis: 'kavitasi' },
      { awam: 'tekanan yang harus tersisa di mulut pompa', teknis: 'NPSH' }
    ],
    uji: [
      'Kenapa dua pompa yang dipasang sejajar tidak menghasilkan debit dua kali?',
      'Kenapa batas menghisap di pegunungan lebih pendek daripada di pantai?',
      'Kenapa menyimpan air sering lebih baik daripada menyimpan listrik?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung kebutuhan head, memilih diameter pipa, dan memperkirakan ukuran panel surya.',
    alat: ['Meteran', 'Ember 20 liter dan stopwatch', 'Data pompa dari pabriknya', 'Python'],
    langkah: [
      { judul: 'Ukur ketinggiannya', isi: 'Dari permukaan air terendah sampai ujung keluaran.' },
      { judul: 'Hitung panjang pipa dan belokannya', isi: 'Setiap siku setara 1–2 meter pipa.' },
      { judul: 'Tentukan debit yang dibutuhkan', isi: 'Liter per hari dibagi jam kerja.' },
      { judul: 'Hitung gesekan untuk tiga diameter', isi: 'Bandingkan harga pipa dengan listriknya.' },
      { judul: 'Ukur debit sebenarnya', isi: 'Berapa detik ember 20 liter penuh?' }
    ],
    cek: [
      'Hisapannya kurang dari 6 meter',
      'Titik kerjanya dekat efisiensi tertinggi pompa',
      'Pompa tidak bisa menyala saat sumurnya kering'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: di mana dua kurva bertemu',

  konsep: `
**Head total** = beda tinggi + gesekan + tekanan yang dibutuhkan di ujung (penyiram tetes: 10 m, penyiram putar: 20–30 m)

**Gesekan (Hazen–Williams)**

\`hf = 10,67·L·Q^1,852/(C^1,852·d^4,87)\`

Q dalam m³/s, d dalam meter, C = 150 untuk PVC. Perhatikan pangkat **4,87** pada diameter: pipa 26% lebih lebar memotong gesekannya menjadi sepertiga.

**Daya**: \`P = ρ·g·Q·H/η\`. Untuk mengangkat 1 m³ setinggi 20 m dengan efisiensi 40%: 0,14 kWh.

Pompa kecil berefisiensi 20–40%, yang besar 60–80%. Pompa kecil yang bekerja jauh dari titik terbaiknya bisa di bawah 10%.

**Batas hisap**

\`hisap maksimum = tekanan udara − tekanan uap − NPSH pompa − gesekan pipa hisap\`

Di pantai: 10,3 − 0,3 − 2,5 − 0,5 = 7 m. Setiap 1.000 m naik, berkurang sekitar 1,2 m. Lebih dalam dari itu: pakai pompa celup, yang **mendorong**.

**Menggabungkan pompa**: sejajar menambah debit (kurang dari dua kali), berurutan menambah tinggi.

**Tenaga surya**

- Jam matahari puncak di Indonesia sekitar 4–5 jam per hari
- \`panel (Wp) = energi per hari/(jam puncak × 0,75)\`
- Tanpa baterai: air dipompa saat ada matahari ke **tandon**, lalu mengalir turun kapan saja. Tandon tahan 20 tahun, baterai 5–10 tahun

**Pukulan air** (*water hammer*): menutup katup mendadak menaikkan tekanan belasan bar. Tutup perlahan, atau pasang tabung udara.

Hukum Bernoulli dan aliran ada di Fisika 1. Kebutuhan air tanamannya ada di Smart Farming dan Akuakultur.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def titik_kerja(pompa, pipa, q_maks):
    """pompa(q) menurun, pipa(q) naik; keduanya mengembalikan head dalam meter"""
    if pompa(0) <= pipa(0): return 0.0                      # tidak sanggup mengangkat
    a, b = 0.0, q_maks
    for _ in range(50):
        m = (a + b) / 2
        if pompa(m) > pipa(m): a = m
        else: b = m
    return a`,
      penjelasan: `
Ini pencarian biner pada selisih dua kurva. Selama pompanya masih "menang" (head yang diberi lebih besar daripada yang diminta), alirannya bertambah. Air sungguhan mencari titik itu sendiri dalam beberapa detik.

Baris pertama menangani kejadian yang membingungkan banyak orang: pompanya berputar, berdengung, memakai listrik, dan **tidak ada air sama sekali**. Tinggi angkatnya kurang satu meter dari yang dibutuhkan. Bukan rusak. Hanya tidak sanggup.

Fungsi ini tidak peduli bentuk kurvanya. Kurva pompa cukup diambil dari tiga titik di brosur, lalu dicocokkan.
`
    }
  ],

  kode: {
    python: String.raw`# Diameter pipa, titik kerja, dua pompa, batas hisap, dan tandon lawan baterai
import math, random
hf = lambda q, d, L: 10.67 * L * (q / 1000) ** 1.852 / (150 ** 1.852 * d ** 4.87)                # q liter per detik
PIPA = {'3/4"': .022, '1"': .028, '1 1/2"': .042, '2"': .054}
print("1) Mengalirkan 1 liter per detik sejauh 100 m")
for n, d in PIPA.items(): h = hf(1, d, 100); print(f'   pipa {n:<7} gesekan setara mengangkat {h:5.1f} m, listrik terbuang {9.81 * h / .4 / 1000 * 5 * 365 / 1.0 :5.0f} kWh setahun (5 jam per hari)')

def kerja(pompa, pipa, a=0.0, b=5.0):
    if pompa(0) <= pipa(0): return 0.0
    for _ in range(50): m = (a + b) / 2; a, b = (m, b) if pompa(m) > pipa(m) else (a, m)
    return a
pompa = lambda q: 32 - 7 * q * q
print("\n2) Pompa yang sama, air dinaikkan 15 m lewat pipa 100 m")
for n, d in PIPA.items(): q = kerja(pompa, lambda q: 15 + hf(q, d, 100)); print(f'   pipa {n:<7} {q * 60:4.0f} liter per menit, head {pompa(q):4.1f} m' if q else f'   pipa {n}: tidak mengalir')
q = kerja(pompa, lambda q: 33 + hf(q, .054, 100)); print(f"   kalau airnya harus naik 33 m: {q:.0f} liter per menit, tetapi listriknya tetap terpakai")

print("\n3) Menambah pompa kedua")
for n, d in (('1"', .028), ('2"', .054)):
    p = lambda q: 15 + hf(q, d, 100); a, s, r = kerja(pompa, p), kerja(lambda q: pompa(q / 2), p), kerja(lambda q: 2 * pompa(q), p); print(f"   pipa {n}: satu {a * 60:3.0f}, sejajar {s * 60:3.0f}, berurutan {r * 60:3.0f} liter per menit")

print("\n4) Paling dalam yang bisa dihisap (NPSH pompa 2,5 m, gesekan 0,5 m)")
for z in (0, 700, 1500, 2500): print(f"   ketinggian {z:>4} m: tekanan udara {10.33 * (1 - 2.2558e-5 * z) ** 5.2559:4.1f} m air -> {10.33 * (1 - 2.2558e-5 * z) ** 5.2559 - .3 - 3:.1f} m")

def setahun(wp, tandon, baterai=0, butuh=10.0, benih=5):
    rng = random.Random(benih); T, B, kurang = tandon, baterai, 0; per = .14
    cuaca = 1.0
    for h in range(365):
        hujan = 90 < h < 210; cuaca = .6 * cuaca + .4 * (rng.uniform(.15, .8) if hujan else rng.uniform(.6, 1.15)); E = wp / 1000 * 4.6 * cuaca * .75
        if baterai: B = min(baterai, B + E * .85); pakai = min(B, butuh * per); B -= pakai; dapat = pakai / per
        else: T = min(tandon, T + E / per); dapat = min(T, butuh); T -= dapat
        kurang += dapat < .98 * butuh
    return kurang
print("\n5) Butuh 10 m3 per hari: berapa hari dalam setahun kekurangan air?")
for wp in (500, 700, 1000): print(f"   panel {wp:>4} Wp: tandon 10 m3 {setahun(wp, 10):>3} hari, tandon 30 m3 {setahun(wp, 30):>3} hari, baterai 1,4 kWh (setara 10 m3) {setahun(wp, 0, 1.4):>3} hari")`
  },

  output: `1) Mengalirkan 1 liter per detik sejauh 100 m
   pipa 3/4"    gesekan setara mengangkat  32.7 m, listrik terbuang  1463 kWh setahun (5 jam per hari)
   pipa 1"      gesekan setara mengangkat  10.1 m, listrik terbuang   452 kWh setahun (5 jam per hari)
   pipa 1 1/2"  gesekan setara mengangkat   1.4 m, listrik terbuang    63 kWh setahun (5 jam per hari)
   pipa 2"      gesekan setara mengangkat   0.4 m, listrik terbuang    18 kWh setahun (5 jam per hari)

2) Pompa yang sama, air dinaikkan 15 m lewat pipa 100 m
   pipa 3/4"      38 liter per menit, head 29.2 m
   pipa 1"        60 liter per menit, head 25.0 m
   pipa 1 1/2"    86 liter per menit, head 17.7 m
   pipa 2"        91 liter per menit, head 15.9 m
   kalau airnya harus naik 33 m: 0 liter per menit, tetapi listriknya tetap terpakai

3) Menambah pompa kedua
   pipa 1": satu  60, sejajar  73, berurutan  87 liter per menit
   pipa 2": satu  91, sejajar 171, berurutan 111 liter per menit

4) Paling dalam yang bisa dihisap (NPSH pompa 2,5 m, gesekan 0,5 m)
   ketinggian    0 m: tekanan udara 10.3 m air -> 7.0 m
   ketinggian  700 m: tekanan udara  9.5 m air -> 6.2 m
   ketinggian 1500 m: tekanan udara  8.6 m air -> 5.3 m
   ketinggian 2500 m: tekanan udara  7.6 m air -> 4.3 m

5) Butuh 10 m3 per hari: berapa hari dalam setahun kekurangan air?
   panel  500 Wp: tandon 10 m3 156 hari, tandon 30 m3 119 hari, baterai 1,4 kWh (setara 10 m3) 302 hari
   panel  700 Wp: tandon 10 m3  85 hari, tandon 30 m3  65 hari, baterai 1,4 kWh (setara 10 m3) 118 hari
   panel 1000 Wp: tandon 10 m3  20 hari, tandon 30 m3   0 hari, baterai 1,4 kWh (setara 10 m3)  43 hari`,

  proyek: [
    {
      nama: 'Titik temu dua kurva di dalam laptopku (pengukuran sendiri, Oktober 2026)',
      isi: `Saat mengukur suhu laptop waktu bermain gim, GPU-nya naik dari 57 °C dan berhenti di sekitar **86 °C**. Bukan karena ada yang menyetel 86. Panas yang dihasilkan tetap, karena dayanya dibatasi 40 W. Panas yang dibuang makin besar saat makin panas. Di 86 °C keduanya sama besar.

Itu persis titik kerja pompa. Satu kurva mendatar atau turun, satu kurva naik, dan sistemnya **mencari sendiri** titik temunya. Mengetahui itu mengubah cara memperbaikinya. Memasang kipas tambahan menggeser kurva pembuangan. Membatasi daya menggeser kurva pemanas. Keduanya memindahkan titik temunya, seperti mengganti pipa atau mengganti pompa.

Dan sama seperti pompa, yang paling murah sering bukan mesin yang lebih kuat. Membersihkan jalan udaranya setara dengan memperbesar pipa.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Membeli pompa yang lebih kuat saat airnya kecil.', kenapa: 'Gesekan naik hampir empat kali, listriknya habis di pipa.', benar: 'Hitung gesekannya dulu, sering kali pipanya yang diganti.' },
    { salah: 'Percaya "maks 60 L/menit, maks 30 m" di kotaknya.', kenapa: 'Keduanya tidak terjadi bersamaan.', benar: 'Baca kurvanya.' },
    { salah: 'Memasang pompa permukaan di atas sumur 12 m.', kenapa: 'Air mendidih di pipa hisap, pompanya berdecit dan rusak.', benar: 'Pompa celup.' },
    { salah: 'Menghitung panel dari matahari rata-rata setahun.', kenapa: 'Musim hujan kekurangan.', benar: 'Pakai bulan terburuk, atau besarkan tandonnya.' }
  ],

  analogi: `Bayangkan **jalan pulang di jam lima sore**.

Mobilmu bisa 180 km per jam. Jalannya macet. Mengganti mobil dengan yang lebih kencang tidak menolong. Melebarkan jalan menolong. Pulang jam tujuh juga menolong.

Pompa adalah mobilnya, pipa adalah jalannya, dan tandon adalah pulang jam tujuh.`,

  latihan: [
    'Permukaan sumur 6 m di bawah tanah, tandon 9 m di atas tanah, gesekan pipa 5 m. Berapa head totalnya?',
    'Berapa energi untuk mengangkat 12 m³ setinggi 20 m dengan efisiensi 40%? (1 kWh = 3,6 MJ, g = 9,8)',
    'Berapa Wp panel yang dibutuhkan untuk nomor 2, dengan 4,5 jam puncak dan faktor 0,75?',
    'Tulis pemilih diameter pipa termurah selama 10 tahun, dengan menghitung harga pipa dan listriknya.',
    'Pompa kelompok tani yang baru dipasang hanya mengeluarkan sepertiga dari yang dijanjikan. Susun urutan pemeriksaanmu.'
  ],
  kunci: [
    {
      petunjuk: 'Jumlahkan semuanya.',
      jawab: '6 + 9 + 5 = **20 m**'
    },
    {
      petunjuk: 'Energi = massa × g × tinggi/efisiensi.',
      jawab: `12.000 × 9,8 × 20 = 2,35 MJ → 0,653 kWh

Dibagi 0,4 = **1,63 kWh**`
    },
    {
      petunjuk: 'Energi dibagi (jam × faktor).',
      jawab: '1.633/(4,5 × 0,75) = **484 Wp**, dibulatkan ke 500 Wp. Untuk musim hujan, tambahkan 30–50% atau besarkan tandonnya.'
    },
    {
      petunjuk: 'Untuk setiap diameter: harga beli + (listrik per tahun × 10).',
      bahasa: 'python',
      kode: `HARGA = {0.022: 7000, 0.028: 10000, 0.036: 15000, 0.042: 19000, 0.054: 28000, 0.068: 42000, 0.082: 58000}   # rupiah per meter
def gesek(q, d, L): return 10.67 * L * (q / 1000) ** 1.852 / (150 ** 1.852 * d ** 4.87)
def biaya(q, L, d, jam, naik=12, tahun=10, tarif=1500, eta=.4):
    H = naik + gesek(q, d, L); kwh = 9.81 * q * H / eta / 1000 * jam * 365
    return HARGA[d] * L, kwh * tarif * tahun, H
for q, jam in ((0.5, 1), (1, 5), (3, 8)):
    semua = {d: biaya(q, 150, d, jam) for d in HARGA}
    b = min(semua, key=lambda d: sum(semua[d][:2])); m = min(d for d in semua if semua[d][2] < 60)
    print(f"{q} L/detik, {jam} jam per hari, 150 m: terbaik {b * 1000:.0f} mm = pipa Rp{semua[b][0] / 1e6:.1f} juta + listrik Rp{semua[b][1] / 1e6:.1f} juta (head {semua[b][2]:.0f} m)")
    if m != b: print(f"    pipa terkecil yang masih mengalir {m * 1000:.0f} mm: pipa Rp{semua[m][0] / 1e6:.1f} juta + listrik Rp{semua[m][1] / 1e6:.1f} juta")`,
      keluaran: `0.5 L/detik, 1 jam per hari, 150 m: terbaik 28 mm = pipa Rp1.5 juta + listrik Rp1.1 juta (head 16 m)
    pipa terkecil yang masih mengalir 22 mm: pipa Rp1.1 juta + listrik Rp1.7 juta
1 L/detik, 5 jam per hari, 150 m: terbaik 42 mm = pipa Rp2.9 juta + listrik Rp9.5 juta (head 14 m)
    pipa terkecil yang masih mengalir 28 mm: pipa Rp1.5 juta + listrik Rp18.2 juta
3 L/detik, 8 jam per hari, 150 m: terbaik 82 mm = pipa Rp8.7 juta + listrik Rp40.7 juta (head 13 m)
    pipa terkecil yang masih mengalir 36 mm: pipa Rp2.2 juta + listrik Rp148.5 juta`,
      catatan: 'Makin lama pompanya menyala, makin layak pipa yang besar. Untuk pompa yang dipakai sejam sehari, pipa sedang sudah cukup.'
    },
    {
      petunjuk: 'Ukur dulu, dari yang gratis. Jangan membongkar pompanya di awal.',
      jawab: `1. **Ukur debitnya** di ujung **dan** tepat di mulut keluar pompa (ember dan stopwatch). Kalau di mulut pompa besar, masalahnya di pipa: bocor, kecil, atau tersumbat
2. **Bandingkan dengan kurvanya**, bukan dengan angka maksimum di kotak. Janjinya mungkin memang tidak masuk akal: "60 L/menit" pada ketinggian nol
3. **Ukur ketinggian sebenarnya** dari permukaan air **saat dipompa**. Sumur sering turun beberapa meter setelah 10 menit
4. **Sisi hisap**: udara masuk di sambungan (gelembung di keluaran), saringan tertutup daun, lebih dari 7 m
5. **Listrik**: tegangan di pompa saat menyala. Kabel panjang yang kecil bisa menurunkan 220 menjadi 180 volt. Pompa tiga fasa yang berputar **terbalik** tetap mengeluarkan air, tetapi sedikit
6. **Baru pompanya**: sudu aus oleh pasir

Tulis hasil setiap langkah. Kalau masalahnya nomor 2, bicaralah dengan penjualnya membawa angka, bukan amarah.`
    }
  ]
});

TOPICS.push({
  id: 'tani-lahan',
  judul: 'Mengukur Lahan: Contoh Tanah, Interpolasi & Petak Percobaan',
  kategori: 'sis-tani',
  tag: ['contoh tanah', 'contoh gabungan', 'interpolasi', 'IDW', 'semivariogram', 'petak percobaan', 'blok', 'heterogenitas'],
  ringkas: 'Tanah di ujung timur dan ujung barat berbeda. Pupuk barumu mungkin tidak hebat. Ia hanya kebagian tanah yang bagus.',

  fungsi: `**Mengambil kesimpulan yang benar dari lahan yang tidak seragam.**

Terpakai di:

- **Menentukan dosis pupuk** dan kapur
- **Menguji** varietas, pupuk, dan alat baru
- **Peta kualitas air** di danau atau tambak
- **Peta sinyal WiFi** di gedung`,

  feynman: {
    inti: `Kamu ingin tahu rasa sup sepanci. Satu sendok dari permukaan yang belum diaduk bisa hanya berisi minyak. Lahan adalah sup yang **tidak bisa diaduk**. Jadi, ambil sedikit dari 15 tempat, campur di ember, dan cicipi campurannya.

Lalu kamu ingin peta: di mana yang asam? Kamu mengukur 30 titik, dan menebak sisanya dari tetangga terdekatnya. Tebakan itu berhasil hanya kalau tanah yang berdekatan memang **mirip**. Kalau tidak, peta berwarna-warni yang indah itu hanya hiasan.

Terakhir, kamu menguji pupuk baru: petak kiri pakai, petak kanan tidak. Kiri lebih tinggi 12%. Hebat? Bagaimana kalau petak kiri memang selalu lebih baik, karena dekat selokan? Obatnya: potong lahannya menjadi beberapa **blok**, dan dalam setiap blok beri keduanya kesempatan, diundi.`,
    istilah: [
      { awam: 'campuran dari banyak titik', teknis: 'contoh komposit' },
      { awam: 'menebak nilai di antara titik ukur', teknis: 'interpolasi' },
      { awam: 'seberapa berbeda dua titik menurut jaraknya', teknis: 'semivariogram' },
      { awam: 'kelompok petak yang tanahnya mirip', teknis: 'blok' },
      { awam: 'letak perlakuan diundi', teknis: 'pengacakan' }
    ],
    uji: [
      'Kenapa 15 cocokan yang dicampur hampir sama baiknya dengan 15 analisis terpisah, padahal biayanya seperlimabelas?',
      'Kapan peta hasil interpolasi tidak lebih baik daripada satu angka rata-rata?',
      'Kenapa membandingkan dua petak bersebelahan tidak membuktikan apa pun?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengambil contoh tanah yang mewakili, membuat peta sederhana, dan merancang percobaan petak yang jujur.',
    alat: ['Cangkul kecil atau bor tanah', 'Ember bersih', 'Kantong plastik', 'Patok', 'Python'],
    langkah: [
      { judul: 'Bagi lahannya dulu', isi: 'Yang jelas berbeda (lereng, bekas kandang) dipisah.' },
      { judul: 'Berjalan zig-zag', isi: '15–20 titik, kedalaman sama, sekitar 20 cm.' },
      { judul: 'Campur, lalu ambil setengah kilo', isi: 'Kering-anginkan. Tulis tanggal dan petaknya.' },
      { judul: 'Rancang bloknya', isi: 'Tegak lurus arah perubahan tanahnya.' },
      { judul: 'Undi letaknya', isi: 'Dengan dadu. Bukan "supaya kelihatan rapi".' }
    ],
    cek: [
      'Setiap perlakuan ada di setiap blok',
      'Baris pinggir tidak ikut dihitung',
      'Orang yang memanen tidak tahu perlakuan petaknya'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: menguji peta dengan menyembunyikan jawabannya',

  konsep: `
**Contoh komposit**: galat rata-ratanya turun seperti \`SD/√n\`. Lima belas cocokan memperkecil galat hampir empat kali, dengan **satu** biaya laboratorium. Yang hilang: kamu tidak lagi tahu ragamnya.

**Interpolasi**

- *Tetangga terdekat*: ambil nilai titik paling dekat
- *IDW* (kebalikan jarak): \`Σ(z/d²)/Σ(1/d²)\`
- *Kriging*: bobotnya dihitung dari semivariogram, dan memberi tahu seberapa ragu ia di setiap tempat

**Semivariogram**: untuk semua pasangan titik berjarak h,

\`γ(h) = rata-rata (z₁ − z₂)²/2\`

| Bagian | Artinya |
|---|---|
| Nugget (nilai di h ≈ 0) | ragam sangat dekat + galat alat |
| Range (jarak saat mendatar) | sejauh ini tanah masih mirip |
| Sill (tinggi datarnya) | ragam seluruh lahan |

Kalau sudah datar sejak awal, tidak ada kemiripan, dan tidak ada gunanya membuat peta. Jarak antartitik contoh sebaiknya **kurang dari setengah range**.

**Uji petanya**: buang satu titik, tebak dari sisanya, bandingkan. Ulangi untuk semua titik. Bandingkan galatnya dengan "tebak rata-rata".

**Rancangan acak kelompok (RAK)**

1. Bagi lahan menjadi blok yang di dalamnya seragam
2. Setiap blok memuat **semua** perlakuan
3. Letak di dalam blok diundi
4. Bandingkan di dalam blok

Perbedaan antarblok (tanah) dikeluarkan dari hitungan, jadi pengaruh perlakuan lebih mudah terlihat. ANOVA dan rancangan lainnya ada di Metodologi Penelitian.

**Efek pinggir**: tanaman di tepi mendapat lebih banyak cahaya. Buang satu baris di setiap sisi.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def idw(titik, x, y, p=2):
    a = b = 0.0
    for tx, ty, z in titik:
        d2 = (tx - x) ** 2 + (ty - y) ** 2
        if d2 == 0: return z
        w = d2 ** (-p / 2); a += w * z; b += w
    return a / b

def uji_silang(titik, cara):
    g = []
    for i, (x, y, z) in enumerate(titik):
        sisa = titik[:i] + titik[i + 1:]                  # titik ini disembunyikan
        g.append((cara(sisa, x, y) - z) ** 2)
    return (sum(g) / len(g)) ** 0.5`,
      penjelasan: `
Baris \`sisa\` adalah kejujurannya. Tanpa membuang titik itu, \`idw\` mengembalikan nilai aslinya persis, dan galatnya selalu nol. Peta apa pun tampak sempurna di titik ukurnya sendiri.

\`uji_silang\` menerima \`cara\` sebagai fungsi. Jadi cara yang paling bodoh pun bisa ikut lomba: \`lambda s, x, y: rata-rata s\`. Kalau IDW tidak mengalahkannya, jangan pasang petanya di laporan.

Yang tidak bisa ditangkap uji ini: daerah yang **tidak pernah** diambil contohnya. Kalau pojok timur laut terlalu berlumpur untuk didatangi, petanya tetap mewarnainya dengan yakin.
`
    }
  ],

  kode: {
    python: String.raw`# Contoh komposit, apakah petanya berguna, semivariogram, blok, dan dua petak bersebelahan
import math, random
random.seed(81)
def lahan(mirip, n=40):
    """pH di petak 40 x 40 m; mirip = jarak kemiripan dalam meter"""
    B = [(random.uniform(-20, 60), random.uniform(-20, 60), random.gauss(0, 1)) for _ in range(260)]
    f = (lambda x, y: sum(w * math.exp(-((x - a) ** 2 + (y - b) ** 2) / (2 * mirip ** 2)) for a, b, w in B)) if mirip else (lambda x, y: random.gauss(0, 1))
    G = [[f(x, y) for x in range(n)] for y in range(n)]; s = [v for r in G for v in r]; m = sum(s) / len(s); sd = math.sqrt(sum((v - m) ** 2 for v in s) / len(s)); return [[5.8 + .5 * (v - m) / sd for v in r] for r in G]
L, A = lahan(6), lahan(0); ukur = lambda G, x, y: G[y][x] + random.gauss(0, .08); acak = lambda: (random.randrange(40), random.randrange(40))
print("1) pH rata-rata sebenarnya 5,80. Hasil dari 2.000 kali mengambil contoh")
for n in (1, 5, 15, 40): H = [sum(L[y][x] for x, y in (acak() for _ in range(n))) / n + random.gauss(0, .08) for _ in range(2000)]; print(f"   {n:>2} cocokan dicampur: 95% hasilnya di antara {sorted(H)[50]:.2f} dan {sorted(H)[1950]:.2f}")

def idw(T, x, y): w = [1 / ((a - x) ** 2 + (b - y) ** 2 + 1e-9) for a, b, _ in T]; return sum(u * t[2] for u, t in zip(w, T)) / sum(w)
dekat = lambda T, x, y: min(T, key=lambda t: (t[0] - x) ** 2 + (t[1] - y) ** 2)[2]; rata = lambda T, x, y: sum(t[2] for t in T) / len(T)
silang = lambda T, f: math.sqrt(sum((f(T[:i] + T[i + 1:], *t[:2]) - t[2]) ** 2 for i, t in enumerate(T)) / len(T))
def contoh(G, n=60): S = set(); [S.add(acak()) for _ in range(9 * n) if len(S) < n]; return [(x, y, ukur(G, x, y)) for x, y in S]
print("\n2) Enam puluh titik, satu disembunyikan bergantian (galat pH)")
TL, TA = contoh(L), contoh(A)
for n, T in (("tanah yang berubah perlahan", TL), ("tanah acak", TA)): print(f"   {n:<28} rata-rata {silang(T, rata):.2f}, tetangga terdekat {silang(T, dekat):.2f}, IDW {silang(T, idw):.2f}")

print("\n3) Semivariogram: seberapa berbeda dua titik yang berjarak h meter?")
for n, T in (("berubah perlahan", contoh(L, 200)), ("acak", contoh(A, 200))):
    print(f"   {n:<17}", end="")
    for a, b in ((0, 3), (3, 6), (6, 10), (10, 15), (15, 25)): V = [(p[2] - q[2]) ** 2 / 2 for i, p in enumerate(T) for q in T[:i] if a < math.dist(p[:2], q[:2]) <= b]; print(f" {a}-{b} m: {sum(V) / len(V):.2f}", end="")
    print()

def coba(naik, blok, n=5):
    lereng = lambda k: 1.6 * k / (2 * n)                                       # tanah membaik ke satu arah, ton per ha
    if blok: P = [(b * 2 + (k := random.randrange(2)), b * 2 + 1 - k) for b in range(n)]; a, b = zip(*P)
    else: s = random.sample(range(2 * n), 2 * n); a, b = s[:n], s[n:]
    y = lambda k, t: 5 + lereng(k) + naik * t + random.gauss(0, .3); A, B = [y(k, 1) for k in a], [y(k, 0) for k in b]
    if blok: D = [p - q for p, q in zip(A, B)]; m = sum(D) / n; return m / math.sqrt(sum((d - m) ** 2 for d in D) / (n - 1) / n) > 2.776
    ma, mb = sum(A) / n, sum(B) / n; return (ma - mb) / math.sqrt((sum((v - ma) ** 2 for v in A) + sum((v - mb) ** 2 for v in B)) / (2 * n - 2) * 2 / n) > 2.306
print("\n4) Sepuluh petak di lahan yang miring. Pupuknya menaikkan 0,6 ton per ha (12%). Seberapa sering terbukti?")
for n, b in (("diundi di seluruh lahan", False), ("dalam lima blok", True)): print(f"   {n:<24} {sum(coba(.6, b) for _ in range(4000)) / 40:.0f}% dari percobaan; kalau pupuknya tidak berpengaruh {sum(coba(0, b) for _ in range(4000)) / 40:.1f}%")

s = sum(abs((L2 := [5 + .5 * L[y][x] + random.gauss(0, .15) for x, y in ((random.randrange(18), random.randrange(40)), (random.randrange(22, 40), random.randrange(40)))])[0] - L2[1]) / L2[1] > .05 for _ in range(4000)) / 4000
print(f"\n5) Dua petak besar, perlakuannya SAMA: selisihnya di atas 5% dalam {s:.0%} percobaan")`
  },

  output: `1) pH rata-rata sebenarnya 5,80. Hasil dari 2.000 kali mengambil contoh
    1 cocokan dicampur: 95% hasilnya di antara 4.86 dan 6.86
    5 cocokan dicampur: 95% hasilnya di antara 5.33 dan 6.26
   15 cocokan dicampur: 95% hasilnya di antara 5.52 dan 6.11
   40 cocokan dicampur: 95% hasilnya di antara 5.58 dan 6.03

2) Enam puluh titik, satu disembunyikan bergantian (galat pH)
   tanah yang berubah perlahan  rata-rata 0.57, tetangga terdekat 0.31, IDW 0.32
   tanah acak                   rata-rata 0.56, tetangga terdekat 0.77, IDW 0.59

3) Semivariogram: seberapa berbeda dua titik yang berjarak h meter?
   berubah perlahan  0-3 m: 0.02 3-6 m: 0.07 6-10 m: 0.18 10-15 m: 0.32 15-25 m: 0.36
   acak              0-3 m: 0.25 3-6 m: 0.29 6-10 m: 0.30 10-15 m: 0.29 15-25 m: 0.28

4) Sepuluh petak di lahan yang miring. Pupuknya menaikkan 0,6 ton per ha (12%). Seberapa sering terbukti?
   diundi di seluruh lahan  27% dari percobaan; kalau pupuknya tidak berpengaruh 2.4%
   dalam lima blok          61% dari percobaan; kalau pupuknya tidak berpengaruh 2.5%

5) Dua petak besar, perlakuannya SAMA: selisihnya di atas 5% dalam 35% percobaan`,

  proyek: [
    {
      nama: 'Percobaan: peta sinyal WiFi di rumah',
      isi: `Percobaan ini memakai cara yang sama persis tanpa lahan. Berjalanlah di rumah dengan ponsel, catat kekuatan sinyal WiFi (dBm) di 15–20 titik beserta letaknya dalam langkah kaki, lalu buat petanya dengan IDW.

Yang menarik adalah tempat petanya **salah**. IDW mengira sinyal berubah perlahan di antara titik. Padahal di balik satu tembok bata, sinyalnya jatuh mendadak. Uji silangnya akan menunjukkan titik mana yang paling meleset, dan titik itu hampir selalu berada di dekat tembok atau kulkas.

Pelajarannya untuk lahan: garis tegas (pematang, bekas jalan, batas pemilik lama) harus digambar **sebelum** interpolasi. Dua sisi pematang bisa berjarak satu meter dan punya riwayat pupuk yang sama sekali berbeda. Rumus jarak tidak tahu itu. Pemilik lahannya tahu.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengambil contoh tanah di tepi jalan karena dekat.', kenapa: 'Tanah tepi tidak mewakili.', benar: 'Zig-zag di seluruh petak.' },
    { salah: 'Menampilkan peta warna tanpa menguji galatnya.', kenapa: 'Orang mempercayai gambar.', benar: 'Uji silang, dan tampilkan titik ukurnya.' },
    { salah: 'Membandingkan satu petak dengan satu petak.', kenapa: 'Perbedaan tanahnya ikut terhitung.', benar: 'Minimal empat atau lima ulangan dalam blok.' },
    { salah: 'Menaruh perlakuan berselang-seling A-B-A-B.', kenapa: 'Kalau airnya masuk dari satu sisi, A selalu mendapat lebih dulu.', benar: 'Undi di setiap blok.' }
  ],

  analogi: `Bayangkan **lomba lari di dua lintasan**: satu menurun, satu menanjak.

Pelari A di lintasan menurun menang. Apakah A lebih cepat? Tidak ada yang tahu. Kamu bisa menyuruh mereka berlari sekali lagi dengan lintasan **ditukar**. Atau menyediakan lima lintasan berbeda, dan di setiap lintasan keduanya berlari.

Blok adalah lintasan. Yang dibandingkan hanya orang yang berlari di lintasan yang sama.`,

  latihan: [
    'pH lahan bervariasi dengan SD 0,6. Berapa galat baku rata-ratanya dari 9 cocokan? Berapa cocokan untuk galat 0,1?',
    'Tiga titik dengan pH 5, 6, dan 7 berjarak 1, 2, dan 2 meter dari tempat yang ingin ditebak. Berapa tebakan IDW (pangkat 2)?',
    'Semivariogram mendatar pada jarak 40 meter. Contohmu berjarak 100 meter. Apa yang bisa dan tidak bisa kamu buat?',
    'Tulis pembuat denah RAK untuk 4 perlakuan dan 5 blok, yang memeriksa bahwa tidak ada perlakuan yang selalu berada di ujung.',
    'Penjual pupuk hayati menunjukkan foto dua petak: kiri subur, kanan kerdil. Tulis pertanyaanmu, dan rancang percobaan kecil yang bisa dilakukan petani sendiri.'
  ],
  kunci: [
    {
      petunjuk: 'SD dibagi akar n.',
      jawab: `0,6/3 = **0,2**

n = (0,6/0,1)² = **36**`
    },
    {
      petunjuk: 'Bobotnya 1, 1/4, dan 1/4.',
      jawab: '(5 + 1,5 + 1,75)/1,5 = **5,5**'
    },
    {
      petunjuk: 'Titik yang berjarak lebih dari range tidak saling memberi tahu.',
      jawab: `Rata-rata seluruh lahan: **bisa**, dan titik-titiknya saling bebas, jadi galatnya mudah dihitung

Peta: **tidak bisa dipercaya**. Di antara dua titik, tebakannya tidak lebih baik daripada rata-rata. Untuk peta, jaraknya sekitar 20 meter.`
    },
    {
      petunjuk: 'Acak di setiap blok, hitung berapa kali setiap perlakuan ada di ujung, ulangi kalau timpang.',
      bahasa: 'python',
      kode: `import random
from collections import Counter
def denah(P, blok, benih):
    rng = random.Random(benih); coba = 0
    while True:
        coba += 1
        D = [rng.sample(P, len(P)) for _ in range(blok)]
        ujung = Counter(b[0] for b in D) + Counter(b[-1] for b in D)
        tumpuk = sum(a == b for x, y in zip(D, D[1:]) for a, b in zip(x, y))          # sama dengan petak di atasnya
        if max(ujung[p] for p in P) - min(ujung[p] for p in P) <= 1 and tumpuk <= blok: return D, ujung, coba
D, u, n = denah(["K", "A", "B", "C"], 5, 12)
for i, b in enumerate(D, 1): print(f"blok {i}: " + " | ".join(b))
print("berapa kali di ujung:", dict(sorted(u.items())), "| dicoba", n, "kali")`,
      keluaran: `blok 1: K | A | C | B
blok 2: B | A | K | C
blok 3: C | A | K | B
blok 4: A | B | C | K
blok 5: C | K | B | A
berapa kali di ujung: {'A': 2, 'B': 3, 'C': 3, 'K': 2} | dicoba 4 kali`,
      catatan: 'Mengulang undian dengan aturan yang ditulis **sebelumnya** tidak apa-apa. Yang tidak boleh adalah mengulang karena "A dapat tanah jelek". Itu memasukkan harapanmu ke dalam percobaan.'
    },
    {
      petunjuk: 'Foto dua petak adalah n = 1. Yang ditanyakan: apa lagi yang berbeda?',
      jawab: `**Pertanyaan**

1. Tanahnya sama? Boleh melihat foto sebelum diperlakukan?
2. Petak kanan diberi pupuk biasa, atau tidak diberi apa pun? (Membandingkan dengan "tidak diberi apa pun" hampir selalu menang)
3. Berapa petak yang tidak menunjukkan perbedaan?
4. Siapa yang mengukur, dan berapa kilogram hasilnya? Foto bukan hasil panen

**Percobaan petani: satu musim, 5 blok**

- Pilih 5 tempat di lahannya. Di setiap tempat, dua petak 3 × 3 m berdampingan
- Lempar koin: kiri atau kanan yang memakai pupuk baru. Keduanya tetap mendapat pupuk biasa yang **biayanya sama**
- Patok diberi nomor, bukan nama. Catatan nomornya disimpan orang lain sampai panen
- Panen 2 × 2 m di tengah setiap petak. Timbang

**Membaca hasilnya tanpa rumus**: di berapa blok pupuk baru menang? 5 dari 5: peluang kebetulan 1/32, layak dicoba lebih luas. 4 dari 5: ulangi musim depan. 3 dari 5: simpan uangmu.

**Lalu hitung uangnya**: tambahan hasil × harga, dikurangi harga pupuknya. Menang 5 dari 5 dengan selisih 3% bisa tetap rugi.`
    }
  ]
});

TOPICS.push({
  id: 'tani-panen',
  judul: 'Sesudah Panen: Pengeringan, Sortir & Rantai Dingin di Desa',
  kategori: 'sis-tani',
  tag: ['pascapanen', 'pengeringan', 'kadar air', 'basis basah', 'sortir', 'pendinginan', 'susut', 'laju respirasi'],
  ringkas: 'Setahun menanam bisa hilang dalam tiga hari setelah panen. Alat paling berguna sering bekerja di sini, bukan di sawah.',

  fungsi: `**Menjaga hasil panen tetap bernilai: dikeringkan, dipilah, dan didinginkan dengan benar.**

Terpakai di:

- **Gabah, jagung, dan kopi**
- **Sayur dan buah** ke pasar yang jauh
- **Susu dan ikan**
- **Gudang** beras`,

  feynman: {
    inti: `Setelah dipetik, tomat **masih hidup**. Ia bernapas, mengeluarkan panas, dan memakan gulanya sendiri. Kamu tidak bisa menghentikannya. Kamu hanya bisa memperlambatnya: dinginkan, dan ia bernapas lebih pelan.

Gabah kebalikannya. Musuhnya air. Gabah basah adalah hotel untuk jamur. Keringkan sampai 14% dan jamur tidak bisa hidup. Terlalu cepat, bulirnya retak dan patah saat digiling. Terlalu kering, beratnya hilang, dan kamu menjual lebih sedikit.

Di sini ada jebakan berhitung yang menipu banyak orang. Menurunkan kadar air dari 25% menjadi 14% **bukan** mengurangi berat 11%. Berat keringnya yang tetap, jadi hitung dari sana.`,
    istilah: [
      { awam: 'air dibagi berat seluruhnya', teknis: 'kadar air basis basah' },
      { awam: 'air dibagi berat keringnya', teknis: 'kadar air basis kering' },
      { awam: 'kadar air yang berhenti turun', teknis: 'kadar air keseimbangan' },
      { awam: 'panas yang dibawa dari ladang', teknis: 'field heat' },
      { awam: 'hilang di antara panen dan pembeli', teknis: 'susut pascapanen' }
    ],
    uji: [
      'Kenapa gabah yang dijemur saat udara lembap berhenti mengering walaupun mataharinya terik?',
      'Kenapa sayur harus didinginkan dalam beberapa jam pertama, bukan malamnya?',
      'Kenapa menaruh pisang di sebelah brokoli memperpendek umur brokolinya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung susut pengeringan, memperkirakan lamanya, dan menilai apakah sebuah alat pascapanen layak.',
    alat: ['Timbangan dapur', 'Oven kecil atau penjemur', 'Satu kilogram gabah atau jagung', 'Termometer'],
    langkah: [
      { judul: 'Ukur kadar airnya', isi: 'Timbang 100 g, keringkan di oven 105 °C semalaman, timbang lagi.' },
      { judul: 'Jemur sisanya', isi: 'Timbang setiap jam.' },
      { judul: 'Gambar kurvanya', isi: 'Cepat di awal, lalu melandai.' },
      { judul: 'Hitung berat jualnya', isi: 'Sebelum dan sesudah, dengan rumus berat kering.' },
      { judul: 'Cari titik terbaiknya', isi: 'Harga per kilogram menurut kadar air.' }
    ],
    cek: [
      'Kadar air dihitung dengan basis yang disebutkan',
      'Suhu gabah untuk benih di bawah sekitar 43 °C',
      'Hasilnya dinyatakan dalam rupiah, bukan persen'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: berapa kilogram yang tersisa untuk dijual',

  konsep: `
**Kadar air**

- Basis basah: \`air/(air + kering)\`. Dipakai pedagang
- Basis kering: \`air/kering\`. Dipakai peneliti
- Berat setelah dikeringkan: \`W₂ = W₁·(1 − M₁)/(1 − M₂)\`

1.000 kg gabah dari 25% ke 14%: 1.000 × 0,75/0,86 = **872 kg**

**Kurva pengeringan**: \`(M − Me)/(M₀ − Me) = e^(−kt)\`. Me adalah kadar air keseimbangan, ditentukan oleh **kelembapan udara**. Udara 75%: gabah berhenti di sekitar 14%. Udara 90%: di sekitar 17–18%, berapa lama pun.

**Energi**: menguapkan 1 kg air butuh minimal 2,5 MJ. Pengering sederhana memakai 5–8 MJ.

**Yang membuatnya rusak**

| Hasil | Musuh utama | Batas |
|---|---|---|
| Gabah, jagung | jamur (aflatoksin) | kadar air ≤ 14% |
| Tomat, sayur daun | panas dan layu | dingin, lembap 90–95% |
| Pisang, mangga | terlalu dingin | jangan di bawah 13 °C |
| Susu | bakteri | 4 °C dalam 2 jam |

**Pendinginan**: \`waktu paruh\` adalah waktu untuk membuang separuh selisih suhunya. Tiga waktu paruh membuang 7/8. Angin dingin yang **menembus** tumpukan jauh lebih cepat daripada udara dingin di sekelilingnya.

**Beban kamar dingin** = panas ladang + respirasi + dinding + pintu + orang. Hari pertama hampir semuanya panas ladang.

**Etilen**: gas pematang dari pisang, apel, dan tomat. Pisahkan dari sayuran daun.

**Sortir otomatis**: kamera atau timbangan memutuskan kelas. Setiap alat punya ragu di dekat batasnya, dan salah ke dua arah harganya berbeda. Model pengenal gambarnya ada di Pengolahan Citra Digital.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def berat_akhir(w, m1, m2):
    return w * (1 - m1) / (1 - m2)

def kadar_terbaik(w, m1, harga, dari=0.10, sampai=0.20, biaya_per_kg_air=300):
    """harga(m) -> rupiah per kg pada kadar air m"""
    pilihan = []
    m = dari
    while m <= sampai + 1e-9:
        b = berat_akhir(w, m1, m)
        pilihan.append((b * harga(m) - (w - b) * biaya_per_kg_air, round(m, 3), b)); m += 0.005
    return max(pilihan)`,
      penjelasan: `
\`berat_akhir\` hanya memakai satu kenyataan: berat kering tidak berubah. \`w * (1 - m1)\` adalah berat kering itu. Dibagi \`(1 - m2)\` mengembalikannya menjadi berat dengan kadar air baru.

Kesalahan yang umum, \`w * (1 - (m1 - m2))\`, memberi 890 kg, bukan 872. Selisih 18 kg per ton. Dalam satu truk, itu cukup untuk bertengkar.

\`kadar_terbaik\` menunjukkan kenapa petani sering menjual basah. Kalau pembeli hanya memotong sedikit untuk gabah basah, mengeringkannya memang merugikan. Itu keputusan yang masuk akal, dan alat pengering tidak akan laku sampai harganya berubah.
`
    }
  ],

  kode: {
    python: String.raw`# Susut pengeringan, kurva dan udara lembap, dingin yang terlambat, sortir di dekat batas, dan pintu yang terbuka
import math, random
random.seed(91)
print("1) Seribu kilogram gabah pada kadar air 25%")
for m in (18, 14, 12): b = 1000 * .75 / (1 - m / 100); print(f"   dikeringkan ke {m}%: tersisa {b:.0f} kg (bukan {1000 * (1 - (25 - m) / 100):.0f}), air yang diuapkan {1000 - b:.0f} kg = minimal {(1000 - b) * 2.5 / 3.6:.0f} kWh panas")

def kering(k, me, jam_per_hari=24, m0=.25, target=.14, batas=30):
    d0, dt = m0 / (1 - m0), target / (1 - target); d, h = d0, 0; de = me / (1 - me)
    while d > dt and h < batas * 24:
        if h % 24 < jam_per_hari: d = de + (d - de) * math.exp(-k)
        h += 1
    return h / 24 if d <= dt else None
print("\n2) Berapa hari sampai 14%?")
for n, k, me, j in (("dijemur, udara 65%", .12, .125, 7), ("dijemur, mendung, udara 85%", .06, .16, 7), ("kipas tanpa pemanas, udara 65%", .035, .125, 24), ("pengering 43 C", .16, .08, 24)): t = kering(k, me, j); print(f"   {n:<31} " + (f"{t:4.1f} hari" if t else f"tidak pernah, berhenti di sekitar {me:.0%}"))

def tomat(tunda, paruh, hari=12):
    T, mutu, h = 32.0, 100.0, 0
    for h in range(hari * 24): T = T if h < tunda else 12 + (T - 12) * .5 ** (1 / paruh); mutu -= .16 * 2.6 ** ((T - 12) / 10) if mutu > 0 else 0
    return mutu
print("\n3) Tomat dipanen siang (32 C), disimpan di 12 C selama 12 hari")
for n, t, p in (("langsung, angin menembus peti", 1, 1.5), ("langsung, hanya ditaruh di kamar dingin", 1, 9), ("menunggu 12 jam di teras", 12, 1.5), ("menunggu 36 jam", 36, 1.5), ("tidak didinginkan", 999, 1)): m = tomat(t, p); print(f"   {n:<40} mutu {max(0, m):3.0f}%" + ("  (busuk sebelum hari ke-12)" if m <= 0 else ""))

print("\n4) Sortir mangga: di atas 300 g kelas A Rp9.000, kelas B Rp5.000. A yang ternyata B ditukar dengan denda Rp12.000")
M = [random.gauss(310, 40) for _ in range(20000)]
for sd in (2, 15):
    H = {b: sum((9000 - (12000 if m < 300 else 0)) if m + e > b else 5000 for m, e in ((m, random.gauss(0, sd)) for m in M)) / len(M) for b in range(290, 331, 5)}; b = max(H, key=H.get); print(f"   timbangan dengan galat {sd:>2} g: batas terbaik {b} g, Rp{H[b]:.0f} per buah (kalau batasnya tetap 300: Rp{H[300]:.0f})")

print("\n5) Kamar dingin 2 ton sayur, 30 -> 4 C dalam 12 jam")
L = {"panas ladang": 2000 * 3.9 * 26 / 3600 / 12, "respirasi": 2 * .12, "dinding": .35, "pintu dan orang": .5}; print("   hari pertama: " + ", ".join(f"{k} {v:.2f} kW" for k, v in L.items()) + f" = {sum(L.values()):.1f} kW"); print(f"   hari berikutnya: {.35 + .5 + 2 * .03:.1f} kW -> mesinnya dipilih untuk hari pertama, atau panennya dicicil")`
  },

  output: `1) Seribu kilogram gabah pada kadar air 25%
   dikeringkan ke 18%: tersisa 915 kg (bukan 930), air yang diuapkan 85 kg = minimal 59 kWh panas
   dikeringkan ke 14%: tersisa 872 kg (bukan 890), air yang diuapkan 128 kg = minimal 89 kWh panas
   dikeringkan ke 12%: tersisa 852 kg (bukan 870), air yang diuapkan 148 kg = minimal 103 kWh panas

2) Berapa hari sampai 14%?
   dijemur, udara 65%               2.2 hari
   dijemur, mendung, udara 85%     tidak pernah, berhenti di sekitar 16%
   kipas tanpa pemanas, udara 65%   2.7 hari
   pengering 43 C                   0.3 hari

3) Tomat dipanen siang (32 C), disimpan di 12 C selama 12 hari
   langsung, angin menembus peti            mutu  52%
   langsung, hanya ditaruh di kamar dingin  mutu  46%
   menunggu 12 jam di teras                 mutu  42%
   menunggu 36 jam                          mutu  20%
   tidak didinginkan                        mutu   0%  (busuk sebelum hari ke-12)

4) Sortir mangga: di atas 300 g kelas A Rp9.000, kelas B Rp5.000. A yang ternyata B ditukar dengan denda Rp12.000
   timbangan dengan galat  2 g: batas terbaik 300 g, Rp7293 per buah (kalau batasnya tetap 300: Rp7293)
   timbangan dengan galat 15 g: batas terbaik 305 g, Rp6771 per buah (kalau batasnya tetap 300: Rp6718)

5) Kamar dingin 2 ton sayur, 30 -> 4 C dalam 12 jam
   hari pertama: panas ladang 4.69 kW, respirasi 0.24 kW, dinding 0.35 kW, pintu dan orang 0.50 kW = 5.8 kW
   hari berikutnya: 0.9 kW -> mesinnya dipilih untuk hari pertama, atau panennya dicicil`,

  proyek: [
    {
      nama: 'Mendinginkan tujuh puluh liter susu (UMKM susu sapi perah, KWU)',
      isi: `Pemilik usaha yang kelompokku wawancarai pernah menjual sampai sekitar **70 liter** susu dalam sehari. Produk olahannya tidak tahan lama, dan itu membatasi ke mana ia bisa menjual.

Halaman ini memberi satu perhitungan yang tidak ada di laporan kami. Susu keluar dari sapi pada sekitar 35 °C. Mendinginkannya ke 4 °C berarti membuang 70 × 3,9 × 31 = 8.463 kJ, sekitar **2,4 kWh** panas. Dalam dua jam, butuh pendingin sekitar 1,2 kW. Kulkas rumah tangga hanya membuang 0,1–0,2 kW. Jadi menaruh 70 liter susu hangat di kulkas biasa berarti susunya masih hangat **berjam-jam**, padahal itulah jam-jam bakteri berkembang.

Jalan murahnya bukan kulkas yang lebih besar. Kaleng susu direndam di air dingin yang mengalir atau air es, sambil diaduk. Air memindahkan panas puluhan kali lebih cepat daripada udara. Kulkasnya cukup menyimpan yang sudah dingin.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menghitung susut dengan mengurangkan persennya.', kenapa: 'Selisih belasan kilogram per ton.', benar: 'Pakai berat kering yang tetap.' },
    { salah: 'Menjemur terus saat udara sangat lembap.', kenapa: 'Gabah tidak mengering lagi, bahkan menyerap air di malam hari.', benar: 'Tutup malam hari, atau panaskan udaranya.' },
    { salah: 'Menumpuk peti rapat di kamar dingin.', kenapa: 'Bagian tengahnya hangat seharian.', benar: 'Beri jalan angin, atau tarik udaranya menembus peti.' },
    { salah: 'Memasang batas sortir tepat di angka kelasnya.', kenapa: 'Separuh yang di dekat batas salah kelas.', benar: 'Geser menurut harga salahnya.' }
  ],

  analogi: `Bayangkan **es krim di dalam mobil**.

Perjalanan pulang 20 menit lebih menentukan daripada seminggu di dalam kulkas. Yang sudah meleleh lalu dibekukan lagi tidak akan kembali seperti semula.

Hasil panen juga begitu. Jam-jam pertama menentukan minggu-minggu berikutnya. Kulkas terbaik tidak bisa memperbaiki teras yang panas.`,

  latihan: [
    '800 kg jagung berkadar air 30% dikeringkan sampai 14%. Berapa berat akhirnya?',
    'Ubah 25% basis basah menjadi basis kering.',
    'Waktu paruh pendinginan sebuah peti 2 jam. Buahnya 30 °C, kamarnya 6 °C. Berapa suhunya setelah 6 jam?',
    'Tulis pengendali kipas pengering yang hanya menyala kalau udara luar bisa **mengeringkan**, bukan membasahi.',
    'Kelompok tani cabai kehilangan 25% panennya sebelum sampai pasar. Dengan uang Rp15 juta, apa yang kamu lakukan?'
  ],
  kunci: [
    {
      petunjuk: 'Berat keringnya 70% dari 800.',
      jawab: '560/0,86 = **651 kg**'
    },
    {
      petunjuk: 'Air 25, kering 75.',
      jawab: '25/75 = **33,3%**'
    },
    {
      petunjuk: 'Tiga waktu paruh menyisakan 1/8 dari selisihnya.',
      jawab: '24/8 = 3 → 6 + 3 = **9 °C**'
    },
    {
      petunjuk: 'Bandingkan kadar air keseimbangan dari udara saat itu dengan kadar air gabahnya.',
      bahasa: 'python',
      kode: `import math
def keseimbangan(rh, t):
    """perkiraan kasar kadar air keseimbangan gabah (basis basah)"""
    return max(.05, .062 + .105 * (rh / 100) ** 1.1 + .06 * (rh / 100) ** 6 - .0006 * (t - 25))
def udara(jam):
    t = 27 + 5 * math.sin((jam - 9) / 24 * 2 * math.pi); return 78 - 17 * math.sin((jam - 9) / 24 * 2 * math.pi), t
def jalan(aturan, hari=10):
    m, nyala = .19, 0
    for h in range(hari * 24):
        rh, t = udara(h % 24); me = keseimbangan(rh, t)
        if aturan(m, me, h % 24): m += (me - m) * .02; nyala += 1
    return m, nyala
for n, a in (("menyala terus", lambda m, me, j: True), ("siang saja (jam 9-17)", lambda m, me, j: 9 <= j < 17), ("kalau udaranya mengeringkan", lambda m, me, j: me < m - .015)):
    m, k = jalan(a); print(f"{n:<28} kadar air {m:.1%} setelah 10 hari, kipas menyala {k} jam, turun {(.19 - m) * 1e4 / k:.1f}% per 100 jam kipas")
rh, t = udara(3); print(f"jam 3 pagi: udara {rh:.0f}%, gabah akan menuju {keseimbangan(rh, t):.1%}"); rh, t = udara(15); print(f"jam 3 sore: udara {rh:.0f}%, menuju {keseimbangan(rh, t):.1%}")`,
      keluaran: `menyala terus                kadar air 15.7% setelah 10 hari, kipas menyala 240 jam, turun 1.4% per 100 jam kipas
siang saja (jam 9-17)        kadar air 14.3% setelah 10 hari, kipas menyala 80 jam, turun 5.8% per 100 jam kipas
kalau udaranya mengeringkan  kadar air 13.9% setelah 10 hari, kipas menyala 82 jam, turun 6.2% per 100 jam kipas
jam 3 pagi: udara 95%, gabah akan menuju 20.7%
jam 3 sore: udara 61%, menuju 12.2%`,
      catatan: 'Aturan ketiga memakai sensor suhu dan kelembapan seharga puluhan ribu rupiah. Listriknya sepertiga dari yang menyala terus, dan gabahnya lebih kering, karena jam yang membasahi tidak dipakai. Jadwal "siang saja" hampir sama baiknya di cuaca yang teratur ini. Bedanya baru terasa saat ada siang yang hujan.'
    },
    {
      petunjuk: 'Cari dulu di mana 25% itu hilang. Uangnya jangan habis untuk alat.',
      jawab: `**Minggu 1: ikuti cabainya (Rp0).** Timbang di lima tempat: dipetik, dikumpulkan, dimasukkan karung, naik truk, dibongkar. Biasanya kerugiannya ada di dua tempat saja, dan sering kali di **karung**: yang di bawah hancur dan berair, lalu busuk menular.

**Perbaikan yang hampir pasti menolong**

1. Panen pagi, jangan kena matahari. Terpal peneduh di pinggir ladang: Rp500 ribu
2. Buang yang luka sebelum dikemas. Satu yang busuk menulari tetangganya
3. **Peti plastik** berlubang, bukan karung: 100 buah × Rp75.000 = Rp7,5 juta. Bisa dipakai bertahun-tahun, ditumpuk tanpa menekan isinya
4. Kipas angin untuk membuang panas ladang malam itu: Rp500 ribu

**Yang belum dibeli**: kamar dingin (di atas Rp50 juta, dan tidak berguna kalau truknya panas), aplikasi pelacakan.

**Sisa sekitar Rp6 juta**: simpan. Ukur lagi setelah satu panen. Kalau dari 25% turun menjadi 12%, pada panen 2 ton dan harga Rp25.000 per kg, tambahan uangnya Rp6,5 juta **sekali panen**. Sisanya bisa dipakai untuk langkah kedua: pengering surya untuk cabai yang tidak lolos kelas segar.`
    }
  ]
});

TOPICS.push({
  id: 'tani-ikan',
  judul: 'Perikanan Tangkap: Sonar, Jejak Kapal & Tangkapan Lestari',
  kategori: 'sis-tani',
  tag: ['sonar', 'echosounder', 'tangkapan lestari', 'model Schaefer', 'MSY', 'jejak kapal', 'VMS', 'kuota'],
  ringkas: 'Makin canggih alat menemukan ikan, makin cepat ikannya habis. Kecuali ada satu angka yang disepakati bersama.',

  fungsi: `**Menemukan ikan dengan suara, mencatat apa yang dilakukan kapal, dan menghitung berapa yang boleh diambil supaya tahun depan masih ada.**

Terpakai di:

- **Kapal nelayan**: mencari gerombolan dan mengukur kedalaman
- **Pengelola perikanan**: menentukan kuota
- **Pemetaan dasar laut** dan survei bendungan
- **Sumber daya bersama** apa pun: air tanah, hutan, jalan raya`,

  feynman: {
    inti: `Berteriaklah di depan tebing dan tunggu gemanya. Tiga detik: tebingnya sekitar 500 meter. Kapal melakukan hal yang sama ke bawah. Gema yang pertama dari ikan, gema yang keras berikutnya dari dasar laut.

Itu bagian mudahnya. Bagian sulitnya bukan teknik.

Bayangkan tabungan di bank dengan bunga 30% setahun. Kalau kamu mengambil bunganya saja, uangnya ada selamanya. Ikan di laut adalah tabungan itu: beranak setiap tahun, dan bunganya bisa dipanen. Tetapi tabungan ini milik **semua orang**. Kalau aku tidak mengambilnya hari ini, kamu yang mengambilnya. Jadi semua mengambil lebih banyak, dan dalam sepuluh tahun tidak ada lagi yang bisa diambil.

Tidak ada yang jahat di cerita itu. Itulah yang membuatnya sulit.`,
    istilah: [
      { awam: 'mengukur dengan gema suara', teknis: 'sonar (echosounder)' },
      { awam: 'tangkapan terbesar yang bisa diulang selamanya', teknis: 'MSY' },
      { awam: 'jumlah kapal kali hari melaut', teknis: 'upaya penangkapan' },
      { awam: 'tangkapan per satuan upaya', teknis: 'CPUE' },
      { awam: 'semua mengambil milik bersama sampai habis', teknis: 'tragedi kepemilikan bersama' }
    ],
    uji: [
      'Kenapa ikan yang sama tampak lebih lemah di layar kalau berada lebih dalam?',
      'Kenapa stok ikan paling produktif saat jumlahnya separuh, bukan saat penuh?',
      'Kenapa tangkapan per kapal bisa tetap bagus sesaat sebelum stoknya runtuh?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengukur jarak dengan gema, memisahkan jejak kapal yang menangkap dan yang berjalan, dan mensimulasikan stok ikan.',
    alat: ['Sensor ultrasonik HC-SR04', 'Ember air (sensornya di atas air)', 'Kelereng atau kacang untuk permainan stok', 'Python'],
    langkah: [
      { judul: 'Ukur tinggi air dengan gema', isi: 'Bandingkan dengan penggaris.' },
      { judul: 'Ubah suhunya', isi: 'Hitung berapa salahnya kalau laju suara dianggap tetap.' },
      { judul: 'Main "kolam bersama"', isi: '20 kacang, 4 orang, setiap putaran boleh mengambil, sisanya berlipat dua (paling banyak 20).' },
      { judul: 'Main lagi dengan berunding', isi: 'Berapa yang diambil setiap orang?' },
      { judul: 'Simulasikan', isi: 'Kuota tetap, kuota yang mengikuti stok.' }
    ],
    cek: [
      'Gema pertama dan gema dasar dibedakan',
      'Ketidakpastian stok ikut diperhitungkan',
      'Data nelayan tidak dibuka per kapal tanpa izin'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: kuota yang ikut turun',

  konsep: `
**Sonar**: \`kedalaman = c·t/2\`. Di laut c sekitar 1.500 m/s, naik sekitar 3 m/s setiap derajat (di air hangat lebih kecil), dan naik sedikit dengan kadar garam dan kedalaman.

- **Ketajaman**: dua ikan baru terpisah kalau jaraknya lebih dari \`c·τ/2\`. Pulsa 0,5 milidetik: 37 cm
- **Meredup**: gema ikan melemah \`40·log₁₀(r)\` desibel ditambah serapan air. Alat menguatkannya kembali menurut waktu (*TVG*), supaya ikan yang sama tampak sama di setiap kedalaman
- **Frekuensi**: 200 kHz tajam tetapi dangkal, 38 kHz dalam tetapi kasar
- Gelembung renang memantulkan paling kuat. Ikan tanpa gelembung renang (tenggiri, tuna muda) tampak lebih lemah

**Model Schaefer**

\`perubahan stok = r·B·(1 − B/K) − tangkapan\`

| Keadaan | Nilai |
|---|---|
| Stok paling produktif | K/2 |
| Tangkapan lestari terbesar | \`MSY = r·K/4\` |
| Upaya untuk itu | \`r/(2q)\` |

Mengambil tepat sebesar MSY setiap tahun terdengar ideal, dan **berbahaya**. Satu tahun buruk membuat stoknya di bawah K/2, pertumbuhannya mengecil, dan tangkapan yang sama sekarang lebih besar daripada bunganya. Ia turun terus. Karena itu kuota yang aman sekitar 70–80% MSY, dan **turun** saat stoknya turun.

**CPUE menipu**: gerombolan ikan berkumpul. Nelayan dengan sonar tetap menemukannya walaupun gerombolannya tinggal sedikit.

**Jejak kapal (VMS/AIS)**: posisi setiap 1–60 menit. Kapal pukat bergerak 2–4 knot saat menarik jaring dan 8–12 knot saat berjalan. Dari kecepatannya saja, kegiatannya bisa ditebak.

**Yang di lapangan**: ukuran mata jaring, musim tutup, daerah larangan, dan ukuran ikan minimum. Semuanya membutuhkan nelayan yang **percaya** aturannya adil.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def kuota(taksiran, K, r, hati=0.75):
    """Aturan panen: penuh saat stok sehat, menurun, lalu berhenti"""
    sehat, batas = 0.5 * K, 0.2 * K
    f = hati * r / 2                                   # bagian stok yang boleh diambil
    if taksiran <= batas: return 0.0
    if taksiran < sehat: f *= (taksiran - batas) / (sehat - batas)
    return f * taksiran`,
      penjelasan: `
Tiga wilayah, tiga sikap. Di atas \`sehat\`: ambil bagian tetap. Di antaranya: bagian itu mengecil. Di bawah \`batas\`: **nol**, sampai pulih.

Yang diambil adalah **bagian** dari stok, bukan ton yang tetap. Kalau stoknya turun separuh, tangkapannya ikut turun lebih dari separuh, tanpa ada rapat.

Contoh nomor 3 memperlihatkan bahwa langkah yang paling menolong adalah itu: bagian, bukan ton. Dua wilayah tambahannya menurunkan tangkapan sedikit, sebagai harga untuk pulih lebih cepat setelah tahun yang buruk.

\`taksiran\` bukan stok sebenarnya. Ia ditebak dari survei dan bisa meleset 30%. Itu alasan \`hati=0.75\`. Kelebihan 25% itu bukan pemborosan. Itu harga dari ketidaktahuan.
`
    }
  ],

  kode: {
    python: String.raw`# Gema dan suhu, ikan yang meredup, stok dan upaya, kuota yang aman, dan membaca jejak kapal
import math, random
c = lambda T, S=35, z=0: 1449.2 + 4.6 * T - .055 * T * T + .00029 * T ** 3 + (1.34 - .01 * T) * (S - 35) + .016 * z
print("1) Gema kembali setelah 0,1333 detik. Berapa dalamnya?")
for n, T, S in (("laut tropis 29 C", 29, 34), ("laut dingin 5 C", 5, 35), ("danau 25 C", 25, 0)): print(f"   {n:<18} suara {c(T, S):.0f} m/s -> {c(T, S) * .1333 / 2:.1f} m")
print("   ikan yang sama tanpa penguatan: " + ", ".join(f"{r} m {-(40 * math.log10(r) + 2 * .05 * r) + 40:.0f} dB" for r in (10, 20, 50, 100)))

r, K, q = .4, 10000, .0005
def setimbang(E): return max(0, K * (1 - q * E / r))
print("\n2) Berapa kapal? (setiap kapal melaut 100 hari, Rp18 juta per ton, biaya Rp60 juta per kapal setahun)")
for k in (1, 2, 4, 6, 7.9): E = k * 100; B = setimbang(E); y = q * E * B; print(f"   {k:>3} kapal: stok {B:5.0f} ton, tangkapan {y:5.0f} ton, per kapal {y / k:4.0f} ton, untung bersama Rp{(y * 18 - k * 60) / 1000:4.1f} miliar")

def tiga_puluh(aturan, n=2000):
    runtuh = ton = 0
    for s in range(n):
        g = random.Random(s); B = 6000.0
        for _ in range(30): taksir = B * math.exp(g.gauss(0, .25)); h = min(.9 * B, aturan(taksir)); ton += h; B = max(1, B + r * B * (1 - B / K) - h) * math.exp(g.gauss(-.016, .18))
        runtuh += B < .1 * K
    return runtuh / n, ton / n / 30
MSY = r * K / 4
def turun(t): f = .75 * r / 2; return 0 if t <= .2 * K else f * t * min(1, (t - .2 * K) / (.3 * K))
print(f"\n3) MSY = {MSY:.0f} ton per tahun. Tiga puluh tahun dengan tahun baik dan buruk")
for n, a in (("selalu 1.000 ton (MSY)", lambda t: MSY), ("selalu 750 ton", lambda t: .75 * MSY), ("20% dari taksiran stok", lambda t: .2 * t), ("kuota yang ikut turun", turun)): x, y = tiga_puluh(a); print(f"   {n:<24} runtuh {x:4.0%}, tangkapan rata-rata {y:4.0f} ton")

print("\n4) Stok menyusut, tetapi gerombolannya tetap ditemukan (CPUE = B^0,3)")
for B in (10000, 5000, 2000, 500): print(f"   stok {B / K:4.0%}: tangkapan per hari yang dirasakan nelayan {(B / K) ** .3:4.0%}")

random.seed(7); sebenarnya, laju = [], []
for tahap, n, v, s in (("jalan", 12, 8, 2.4), ("tangkap", 20, 3, 1), ("jalan", 9, 7, 2.4), ("tangkap", 18, 3.2, 1.1), ("jalan", 11, 8, 2.4)): sebenarnya += [tahap] * n; laju += [max(0, random.gauss(v, s)) for _ in range(n)]
satu = ["tangkap" if 1.5 < v < 4.5 else "jalan" for v in laju]; halus = [max(("tangkap", "jalan"), key=satu[max(0, i - 2):i + 3].count) for i in range(len(satu))]
print(f"\n5) Menebak kegiatan dari kecepatan: per titik {sum(a == b for a, b in zip(satu, sebenarnya)) / len(satu):.0%} benar, dengan suara terbanyak lima titik {sum(a == b for a, b in zip(halus, sebenarnya)) / len(satu):.0%}")`
  },

  output: `1) Gema kembali setelah 0,1333 detik. Berapa dalamnya?
   laut tropis 29 C   suara 1542 m/s -> 102.8 m
   laut dingin 5 C    suara 1471 m/s -> 98.0 m
   danau 25 C         suara 1496 m/s -> 99.7 m
   ikan yang sama tanpa penguatan: 10 m -1 dB, 20 m -14 dB, 50 m -33 dB, 100 m -50 dB

2) Berapa kapal? (setiap kapal melaut 100 hari, Rp18 juta per ton, biaya Rp60 juta per kapal setahun)
     1 kapal: stok  8750 ton, tangkapan   438 ton, per kapal  438 ton, untung bersama Rp 7.8 miliar
     2 kapal: stok  7500 ton, tangkapan   750 ton, per kapal  375 ton, untung bersama Rp13.4 miliar
     4 kapal: stok  5000 ton, tangkapan  1000 ton, per kapal  250 ton, untung bersama Rp17.8 miliar
     6 kapal: stok  2500 ton, tangkapan   750 ton, per kapal  125 ton, untung bersama Rp13.1 miliar
   7.9 kapal: stok   125 ton, tangkapan    49 ton, per kapal    6 ton, untung bersama Rp 0.4 miliar

3) MSY = 1000 ton per tahun. Tiga puluh tahun dengan tahun baik dan buruk
   selalu 1.000 ton (MSY)   runtuh  64%, tangkapan rata-rata  762 ton
   selalu 750 ton           runtuh  11%, tangkapan rata-rata  730 ton
   20% dari taksiran stok   runtuh   0%, tangkapan rata-rata  967 ton
   kuota yang ikut turun    runtuh   0%, tangkapan rata-rata  871 ton

4) Stok menyusut, tetapi gerombolannya tetap ditemukan (CPUE = B^0,3)
   stok 100%: tangkapan per hari yang dirasakan nelayan 100%
   stok  50%: tangkapan per hari yang dirasakan nelayan  81%
   stok  20%: tangkapan per hari yang dirasakan nelayan  62%
   stok   5%: tangkapan per hari yang dirasakan nelayan  41%

5) Menebak kegiatan dari kecepatan: per titik 89% benar, dengan suara terbanyak lima titik 97%`,

  proyek: [
    {
      nama: 'Percobaan: kolam bersama dengan dua puluh kacang',
      isi: `Permainan ini butuh 20 kacang, empat orang, dan sepuluh menit. Kacang diletakkan di tengah. Setiap putaran, semua orang mengambil serentak, sebanyak yang mereka mau, tanpa bicara. Sisa kacangnya digandakan (paling banyak kembali menjadi 20). Kacang yang diambil bisa ditukar hadiah kecil.

Hitungan terbaiknya mudah: sisakan 10, sehingga berlipat menjadi 20 lagi. Berarti boleh diambil 10 setiap putaran, 2 atau 3 per orang, **selamanya**. Tetapi tanpa bicara, kacangnya sering habis di putaran pertama atau kedua. Setiap orang takut yang lain mengambil lebih dulu.

Lalu ulangi, dan izinkan berunding satu menit. Biasanya hasilnya berubah total. Kacangnya sama, orangnya sama, hitungannya sama. Yang ditambahkan hanya **kesepakatan dan saling melihat**. Kalau kamu membuat sistem untuk nelayan, bagian yang paling berguna mungkin bukan sonarnya, melainkan papan yang memperlihatkan bahwa semua orang mematuhi kuotanya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menetapkan kuota tepat di MSY.', kenapa: 'Satu tahun buruk memulai keruntuhan.', benar: '70–80%, dan ikut turun bersama stok.' },
    { salah: 'Menilai stok dari tangkapan per kapal.', kenapa: 'Gerombolan membuatnya tetap bagus sampai terlambat.', benar: 'Survei bebas yang jalurnya acak.' },
    { salah: 'Memakai laju suara 1.500 m/s di mana saja.', kenapa: 'Danau dan laut berbeda beberapa persen.', benar: 'Ukur suhunya, atau kalibrasi dengan pelat di kedalaman yang diketahui.' },
    { salah: 'Membuka peta posisi kapal untuk umum.', kenapa: 'Tempat rahasia setiap nelayan terbongkar, dan mereka mematikan alatnya.', benar: 'Tampilkan gabungan, buka rinciannya hanya untuk pengawas.' }
  ],

  analogi: `Bayangkan **kulkas di kos bersama**.

Setiap orang boleh mengambil telur, dan siapa pun yang sempat mengisinya. Tidak ada yang mencatat. Minggu pertama penuh. Minggu ketiga kosong, dan semua orang yakin orang lain yang menghabiskannya.

Kertas kecil di pintu kulkas dengan nama dan jumlah menyelesaikan lebih banyak daripada kulkas yang lebih besar.`,

  latihan: [
    'Gema dasar laut kembali setelah 0,08 detik dengan laju suara 1.540 m/s. Berapa dalamnya?',
    'r = 0,5 dan K = 8.000 ton. Berapa MSY, dan pada stok berapa?',
    'Stok yang sama sekarang tinggal 2.000 ton. Berapa pertumbuhannya setahun? Apa yang terjadi kalau tangkapannya tetap 1.000 ton?',
    'Tulis simulasi 10 kapal yang masing-masing menambah upaya selama masih untung, dan bandingkan dengan yang berbagi kuota.',
    'Sebuah desa nelayan meminta aplikasi "penunjuk lokasi ikan" dari citra satelit. Apa manfaatnya, apa bahayanya, dan apa yang kamu usulkan?'
  ],
  kunci: [
    {
      petunjuk: 'Bolak-balik, jadi dibagi dua.',
      jawab: '1.540 × 0,08/2 = **61,6 m**'
    },
    {
      petunjuk: 'rK/4 pada K/2.',
      jawab: '0,5 × 8.000/4 = **1.000 ton per tahun**, pada stok **4.000 ton**'
    },
    {
      petunjuk: 'Masukkan ke rumus pertumbuhan.',
      jawab: `0,5 × 2.000 × (1 − 0,25) = **750 ton**

Tangkapan 1.000 lebih besar daripada pertumbuhannya, jadi stoknya turun 250 ton tahun ini, dan makin cepat setiap tahun berikutnya. Angka 1.000 yang "lestari" itu hanya lestari di puncaknya.`
    },
    {
      petunjuk: 'Setiap kapal menghitung untungnya sendiri, bukan pengaruhnya pada yang lain.',
      bahasa: 'python',
      kode: `R, K, Q, HARGA, BIAYA = 0.4, 10000, 0.0005, 18, 0.6          # juta rupiah per ton, per hari melaut
def jalan(aturan, tahun=40):
    B, E = 9000.0, [20.0] * 10; riwayat = []
    for t in range(tahun):
        hasil = min(.95, Q * sum(E)) * B; per = hasil / sum(E) if sum(E) else 0
        untung = [e * (per * HARGA - BIAYA) for e in E]; riwayat.append((B, hasil, sum(untung)))
        B = max(1, B + R * B * (1 - B / K) - hasil)
        E = aturan(E, per, B)
    return riwayat
sendiri = lambda E, per, B: [min(300, e * (1.15 if per * HARGA > BIAYA else .9)) for e in E]
bersama = lambda E, per, B: [min(40, max(0, .75 * R / 2 / Q / 10 * min(1, max(0, (B - .2 * K) / (.3 * K)))))] * 10
for n, a in (("setiap kapal menambah selama untung", sendiri), ("berbagi upaya yang disepakati", bersama)):
    r = jalan(a); print(n)
    for t in (0, 5, 10, 15, 39): print(f"   tahun {t + 1:>2}: stok {r[t][0]:5.0f} ton, tangkapan {r[t][1]:5.0f}, untung bersama Rp{r[t][2] / 1000:5.1f} miliar")
    print(f"   jumlah untung 40 tahun: Rp{sum(x[2] for x in r) / 1000:.0f} miliar")`,
      keluaran: `setiap kapal menambah selama untung
   tahun  1: stok  9000 ton, tangkapan   900, untung bersama Rp 16.1 miliar
   tahun  6: stok  6725 ton, tangkapan  1353, untung bersama Rp 24.1 miliar
   tahun 11: stok  3978 ton, tangkapan  1609, untung bersama Rp 28.5 miliar
   tahun 16: stok   905 ton, tangkapan   736, untung bersama Rp 12.3 miliar
   tahun 40: stok     2 ton, tangkapan     0, untung bersama Rp -0.2 miliar
   jumlah untung 40 tahun: Rp358 miliar
berbagi upaya yang disepakati
   tahun  1: stok  9000 ton, tangkapan   900, untung bersama Rp 16.1 miliar
   tahun  6: stok  6767 ton, tangkapan  1015, untung bersama Rp 18.1 miliar
   tahun 11: stok  6363 ton, tangkapan   954, untung bersama Rp 17.0 miliar
   tahun 16: stok  6276 ton, tangkapan   941, untung bersama Rp 16.8 miliar
   tahun 40: stok  6250 ton, tangkapan   938, untung bersama Rp 16.7 miliar
   jumlah untung 40 tahun: Rp687 miliar`,
      catatan: 'Pada tahun-tahun awal, cara pertama menang. Itulah kenapa kesepakatan sulit dibuat: yang diminta berkorban adalah orang yang sedang berhasil.'
    },
    {
      petunjuk: 'Alat yang membuat setiap orang lebih pandai menangkap bisa membuat semua orang lebih miskin.',
      jawab: `**Manfaatnya nyata**: citra suhu permukaan dan klorofil menunjukkan daerah yang mungkin ada ikan. Penghematan solarnya bisa 10–30% dari biaya melaut, dan nelayan pulang lebih cepat.

**Bahayanya**: kalau semua kapal, termasuk dari luar, menuju titik yang sama, stoknya habis lebih cepat, dan nelayan kecil kalah oleh kapal besar. Awan juga membuat petanya kosong berhari-hari di musim hujan, dan "titik ikan" yang salah menghabiskan solar mereka.

**Usulan: aplikasi yang urutannya berbeda**

1. **Keselamatan dulu**: tinggi gelombang, angin, dan tombol darurat yang bekerja tanpa sinyal. Ini yang menyelamatkan nyawa
2. **Catatan tangkapan** yang mudah: jenis, kilogram, kira-kira daerahnya. Suara atau gambar, bukan formulir. Datanya milik koperasi
3. **Harga** di tiga tempat pendaratan
4. **Peta perkiraan** sebagai daerah luas dengan tingkat keyakinan, hanya untuk anggota, dan **tidak tampil** untuk daerah serta musim yang disepakati tutup

Bicarakan nomor 4 dengan mereka sebelum menulis kodenya. Tanyakan: "Kalau alat ini berhasil, sepuluh tahun lagi ikannya masih ada?" Jawaban mereka lebih berharga daripada rancanganmu.`
    }
  ]
});
