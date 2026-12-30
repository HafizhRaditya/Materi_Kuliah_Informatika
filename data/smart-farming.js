/* ============================================================
   smart-farming.js — materi Smart Farming dan Akuakultur
   (mata kuliah pilihan Teknik Komputer)

   Mata kuliah ini TIDAK ada di Informatika. Silabus resminya
   tidak ditemukan di dokumen kurikulum yang dibaca, jadi pokok
   bahasannya disusun dari nama dan uraian mata kuliahnya, dengan
   rujukan:

     - Allen dkk., "Crop Evapotranspiration", FAO Irrigation
       and Drainage Paper 56
     - Boyd, "Water Quality: An Introduction"
     - Panduan pengairan berselang (AWD) dari IRRI

   Semua angka lahan dan kolam di contoh kode adalah angka
   buatan yang masuk akal, bukan hasil ukur. Sebelum dipakai di
   lahan sungguhan, ukur sendiri tanah dan airnya.
   ============================================================ */

TOPICS.push({
  id: 'farm-sensor',
  judul: 'Sensor Tanah & Air: Kadar Air, EC, pH & Kalibrasi',
  kategori: 'smart-farming',
  tag: ['kelembapan tanah', 'kapasitas lapang', 'titik layu', 'EC', 'pH', 'kalibrasi', 'sensor kapasitif', 'gravimetrik'],
  ringkas: 'Sensor berkata "57%". Lima puluh tujuh persen dari apa? Tanpa jawaban itu, tanamannya tetap mati.',

  fungsi: `**Mengubah angka mentah dari tanah dan air menjadi keputusan: siram, tunggu, atau tambah pupuk.**

Terpakai di:

- **Kebun dan sawah** yang disiram otomatis
- **Hidroponik**: kepekatan pupuk di airnya
- **Kolam ikan**
- **Penelitian** varietas yang tahan kering`,

  feynman: {
    inti: `Tanah itu seperti **spons**. Siram sampai menetes, lalu diamkan. Yang tertinggal di dalamnya adalah yang bisa ditahan spons itu. Peras kuat-kuat, dan masih ada sedikit air yang tidak mau keluar. Tanaman hanya bisa minum yang **di antara** keduanya.

Sekarang masalahnya: spons pasir dan spons tanah liat berbeda. Pada kadar air 20%, tanaman di pasir segar bugar, sedangkan di tanah liat ia sudah layu. Jadi angka "20%" tidak berarti apa-apa sebelum kamu tahu tanahnya.

Sensor murah malah tidak mengukur air. Ia mengukur **sifat listrik** tanah, lalu menebak airnya. Suhu, pupuk, dan rongga udara ikut mengganggu. Obatnya satu dan sederhana: ambil segenggam tanahmu, timbang, keringkan, timbang lagi, lalu cocokkan dengan sensornya.`,
    istilah: [
      { awam: 'air tertinggi yang bisa ditahan setelah menetes', teknis: 'kapasitas lapang' },
      { awam: 'air yang tidak bisa diambil akar', teknis: 'titik layu permanen' },
      { awam: 'volume air dibagi volume tanah', teknis: 'kadar air volumetrik (VWC)' },
      { awam: 'seberapa pekat garam atau pupuk di air', teknis: 'daya hantar listrik (EC)' },
      { awam: 'menimbang, mengeringkan, menimbang lagi', teknis: 'cara gravimetrik' }
    ],
    uji: [
      'Kenapa kadar air 20% bisa cukup di pasir tetapi kurang di tanah liat?',
      'Kenapa bacaan EC harus disertai suhu?',
      'Apa yang salah dengan "0–100%" dari sensor yang dicelup ke udara dan ke segelas air?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengalibrasi sensor kelembapan murah untuk tanahmu sendiri dan menentukan batas siramnya.',
    alat: ['Sensor kapasitif', 'Timbangan 0,1 g', 'Kaleng yang diketahui volumenya', 'Oven atau jemuran'],
    langkah: [
      { judul: 'Keringkan tanahnya', isi: 'Oven 105 °C selama sehari, atau jemur beberapa hari dan catat bahwa hasilnya kurang tepat.' },
      { judul: 'Buat lima takaran', isi: 'Tambahkan air 5, 10, 20, 30, 40% dari volumenya. Aduk dan padatkan sama.' },
      { judul: 'Baca sensornya', isi: 'Lima kali untuk setiap takaran. Catat suhunya.' },
      { judul: 'Tarik garisnya', isi: 'Lihat apakah lurus atau melengkung.' },
      { judul: 'Cari kapasitas lapangnya', isi: 'Siram pot sampai menetes, tunggu 24 jam, baca.' }
    ],
    cek: [
      'Kalibrasi memakai tanah dari lahan itu, bukan tanah pot',
      'Batas siram ditulis dalam kadar air, bukan angka ADC',
      'Sensor diganti berarti dikalibrasi ulang'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: dari angka ADC ke persen air yang benar',

  konsep: `
**Kadar air**

- Berat: \`(basah − kering)/kering\`
- Volume (VWC): volume air/volume tanah = kadar berat × kerapatan tanah

| Tanah | Titik layu | Kapasitas lapang | Tersedia |
|---|---|---|---|
| Pasir | 5% | 12% | 7% |
| Lempung | 14% | 28% | 14% |
| Liat | 24% | 38% | 14% |

(Angka kira-kira. Tanahmu bisa berbeda.)

**Cara mengukur**

| Cara | Mengukur | Catatan |
|---|---|---|
| Resistif | hambatan | murah, berkarat dalam beberapa minggu |
| Kapasitif | permitivitas | awet kalau tepinya dilapis |
| TDR | waktu pantulan gelombang | teliti, mahal |
| Tensiometer | **hisapan** (kPa) | langsung "seberapa susah akar minum" |

Permitivitas air sekitar 80, tanah 4, dan udara 1. Karena itu air mudah dikenali. Rumus Topp: \`θ = −0,053 + 0,0292·ε − 0,00055·ε² + 0,0000043·ε³\`.

**EC**: naik sekitar 2% setiap derajat. \`EC25 = EC/(1 + 0,02·(T − 25))\`. Satuannya mS/cm = dS/m.

**pH**: elektrode menghasilkan −59,2 mV untuk setiap satu pH (25 °C). Dikalibrasi dengan **dua** larutan, 4 dan 7. Kemiringan di bawah 85% dari seharusnya berarti elektrodenya sudah tua. Jangan pernah disimpan kering.

**Di mana dan berapa**: tanah tidak seragam. Untuk rata-rata dengan ketelitian E%: \`n = (1,96·CV/E)²\`. Letakkan di kedalaman akar aktif, dan satu lagi di bawahnya untuk mengetahui apakah airnya terbuang.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def interpolasi(tabel, x):
    """tabel: [(adc, kadar_air), ...] dari kalibrasi, boleh tidak berurutan"""
    t = sorted(tabel)
    if x <= t[0][0]: return t[0][1]                       # di luar tabel: tahan di ujungnya
    if x >= t[-1][0]: return t[-1][1]
    for (x0, y0), (x1, y1) in zip(t, t[1:]):
        if x0 <= x <= x1: return y0 + (y1 - y0) * (x - x0) / (x1 - x0)

def tersedia(vwc, layu, lapang):
    return max(0.0, min(1.0, (vwc - layu) / (lapang - layu)))`,
      penjelasan: `
Fungsi pertama tidak mengandaikan garis lurus. Sensor kapasitif murah melengkung: peka di tanah kering, tumpul di tanah basah. Lima titik kalibrasi yang dihubungkan jauh lebih jujur daripada satu garis.

Fungsi kedua mengubahnya menjadi angka yang berarti bagi **tanaman**: 0 berarti layu, 1 berarti penuh. Aturan "siram kalau di bawah 0,5" bisa dipakai di pasir maupun di tanah liat tanpa diubah.

Di luar tabel, hasilnya **ditahan**, bukan diteruskan. Kabel yang lepas memberi ADC 4095, dan garis yang diteruskan akan melaporkan tanah minus 30% air.
`
    }
  ],

  kode: {
    python: String.raw`# Angka yang sama di tanah berbeda, kalibrasi melengkung, EC dan suhu, jumlah sensor, dan sensor yang bohong
import math, random
random.seed(8)
TANAH = {"pasir": (.05, .12), "lempung": (.14, .28), "liat": (.24, .38)}
print("1) Kadar air 20% di tiga tanah: berapa persen yang bisa diminum?")
for n, (l, k) in TANAH.items(): a = (.20 - l) / (k - l); print(f"   {n:<8} {'tergenang, sisanya menetes' if a > 1 else 'sudah layu' if a < 0 else f'{a:.0%} dari simpanannya'}")

def adc(v): return 2900 - 3100 * v ** .55 * .62                       # sensor kapasitif: basah = angka kecil
ukur = [(sum(round(adc(v) + random.gauss(0, 12)) for _ in range(5)) / 5, v) for v in (.03, .10, .18, .27, .38)]
def interp(t, x):
    t = sorted(t); x = max(t[0][0], min(t[-1][0], x)); (a, p), (b, q) = next((u, v) for u, v in zip(t, t[1:]) if u[0] <= x <= v[0]); return p + (q - p) * (x - a) / (b - a)
n = len(ukur); mx, my = sum(a for a, _ in ukur) / n, sum(v for _, v in ukur) / n; m = sum((a - mx) * (v - my) for a, v in ukur) / sum((a - mx) ** 2 for a, _ in ukur)
udara, gelas = adc(0), adc(1)
print("\n2) Kalibrasi: air sebenarnya, cara 'udara-gelas', garis lurus, tabel lima titik")
for v in (.06, .14, .22, .32): x = adc(v); print(f"   {v:.0%}: {(udara - x) / (udara - gelas):>5.0%}   {my + m * (x - mx):>6.1%}   {interp(ukur, x):>6.1%}")

print("\n3) Larutan yang sama, EC 2,00 pada 25 derajat, dibaca sepanjang hari")
for t in (18, 25, 34): e = 2 * (1 + .02 * (t - 25)); print(f"   {t} C: terbaca {e:.2f}, dikoreksi {e / (1 + .02 * (t - 25)):.2f}" + ("  <- petani mengira pupuknya terlalu pekat" if t > 30 else ""))

lahan = [[.24 + .05 * math.sin(x / 9) + random.gauss(0, .02) for x in range(60)] for _ in range(40)]; semua = [v for b in lahan for v in b]; rata = sum(semua) / len(semua); cv = math.sqrt(sum((v - rata) ** 2 for v in semua) / len(semua)) / rata
print(f"\n4) Lahan 60 x 40 m, rata-rata {rata:.1%}, keragaman {cv:.0%}. Seberapa meleset rata-rata dari n sensor?")
for k in (1, 3, 9, 25): g = sorted(abs(sum(random.choices(semua, k=k)) / k - rata) for _ in range(4000)); print(f"   {k:>2} sensor: 95% kejadian meleset kurang dari {g[3800]:.1%} (kadar air)")

def periksa(b):
    if b is None: return "tidak ada kabar"
    if not 900 < b[-1] < 3000: return "di luar kemungkinan (kabel?)"
    if len(set(b)) == 1: return "macet: angkanya tidak pernah berubah"
    if max(abs(p - q) for p, q in zip(b, b[1:])) > 500: return "melompat: rongga udara di sekitar sensor?"
    return "wajar"
print("\n5) Menyaring sensor yang bohong")
for n, b in (("A", [1510, 1512, 1509, 1515]), ("B", [4095] * 4), ("C", [1622] * 4), ("D", [1530, 1528, 2410, 1533]), ("E", None)): print(f"   sensor {n}: {periksa(b)}")`
  },

  output: `1) Kadar air 20% di tiga tanah: berapa persen yang bisa diminum?
   pasir    tergenang, sisanya menetes
   lempung  43% dari simpanannya
   liat     sudah layu

2) Kalibrasi: air sebenarnya, cara 'udara-gelas', garis lurus, tabel lima titik
   6%:   21%     6.4%     6.6%
   14%:   34%    16.4%    14.4%
   22%:   43%    23.9%    22.4%
   32%:   53%    31.7%    32.5%

3) Larutan yang sama, EC 2,00 pada 25 derajat, dibaca sepanjang hari
   18 C: terbaca 1.72, dikoreksi 2.00
   25 C: terbaca 2.00, dikoreksi 2.00
   34 C: terbaca 2.36, dikoreksi 2.00  <- petani mengira pupuknya terlalu pekat

4) Lahan 60 x 40 m, rata-rata 24.0%, keragaman 16%. Seberapa meleset rata-rata dari n sensor?
    1 sensor: 95% kejadian meleset kurang dari 6.9% (kadar air)
    3 sensor: 95% kejadian meleset kurang dari 4.4% (kadar air)
    9 sensor: 95% kejadian meleset kurang dari 2.6% (kadar air)
   25 sensor: 95% kejadian meleset kurang dari 1.6% (kadar air)

5) Menyaring sensor yang bohong
   sensor A: wajar
   sensor B: di luar kemungkinan (kabel?)
   sensor C: macet: angkanya tidak pernah berubah
   sensor D: melompat: rongga udara di sekitar sensor?
   sensor E: tidak ada kabar`,

  proyek: [
    {
      nama: 'Data tanah untuk perusahaan pertanian presisi (proyek RPL kelompok)',
      isi: `Di mata kuliah Rekayasa Perangkat Lunak, kelompokku merancang CMS untuk situs sebuah perusahaan **pertanian presisi**. Isinya modul autentikasi, konten, rilis media, dan calon pelanggan. Tidak ada satu sensor pun di sana, karena yang diminta memang situsnya.

Setelah menulis halaman ini, aku melihat satu bagian yang bisa kami tanyakan lebih tajam. Calon pelanggan yang mengisi formulir akan bertanya hal yang sangat praktis: "Lahan saya tanah liat, dua hektar. Butuh berapa sensor?" Formulir di SRS kami hanya menampung nama, email, dan pesan.

Tiga isian tambahan sudah cukup membuat jawabannya tidak perlu bolak-balik: jenis tanah, luas, dan tanamannya. Memahami **bidang** pemakainya mengubah formulir, bukan hanya mengubah kodenya. Itu pelajaran analisis kebutuhan yang baru terasa setelah belajar bidangnya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengalibrasi dengan udara dan segelas air.', kenapa: 'Seluruh rentang tanah terhimpit di tengah-tengah.', benar: 'Pakai tanah sendiri dengan takaran air yang diketahui.' },
    { salah: 'Memakai batas siram dari internet.', kenapa: 'Batas untuk pasir membunuh tanaman di tanah liat.', benar: 'Ukur kapasitas lapang lahanmu.' },
    { salah: 'Memasang sensor tanpa memadatkan tanahnya.', kenapa: 'Rongga udara terbaca sebagai kering.', benar: 'Rapatkan, siram sekali, tunggu sehari.' },
    { salah: 'Menyimpan elektrode pH dalam keadaan kering.', kenapa: 'Kacanya rusak dan bacaannya merayap.', benar: 'Simpan dalam larutan penyimpan (KCl).' }
  ],

  analogi: `Bayangkan **dompet dan harga makan siang**.

"Di dompetku ada 20 ribu." Cukup atau tidak? Tergantung kotanya. Di satu tempat itu dua kali makan, di tempat lain tidak cukup untuk sekali.

Kadar air adalah isi dompetnya. Jenis tanah adalah kotanya. Yang ingin diketahui tanaman hanya satu: **masih bisa makan berapa kali?**`,

  latihan: [
    'Tanah basah 120 g, setelah dikeringkan 100 g, volumenya 80 cm³. Hitung kadar air berat dan volumenya.',
    'EC terbaca 2,4 mS/cm pada 33 °C. Berapa EC25-nya?',
    'Keragaman (CV) lahan 15%. Berapa sensor untuk ketelitian ±5%? Untuk ±10%?',
    'Tulis kalibrasi pH dua titik yang juga menilai kesehatan elektrodenya.',
    'Kamu punya 4 sensor untuk kebun cabai 1 hektar yang miring dengan dua jenis tanah. Di mana dipasang, sedalam apa, dan siapa yang menentukan kapan menyiram?'
  ],
  kunci: [
    {
      petunjuk: 'Air 20 g = 20 cm³.',
      jawab: `Berat: 20/100 = **20%**

Volume: 20/80 = **25%**`
    },
    {
      petunjuk: 'Bagi dengan 1 + 0,02 × 8.',
      jawab: '2,4/1,16 = **2,07 mS/cm**'
    },
    {
      petunjuk: 'n = (1,96·CV/E)².',
      jawab: `±5%: (1,96 × 3)² = 34,6 → **35 sensor**

±10%: (1,96 × 1,5)² = 8,6 → **9 sensor**

Ketelitian dua kali lebih baik berharga empat kali lebih mahal.`
    },
    {
      petunjuk: 'Dari dua larutan didapat kemiringan dan titik nolnya. Bandingkan dengan nilai teori pada suhu itu.',
      bahasa: 'python',
      kode: `def kalibrasi(mv4, mv7, suhu=25.0):
    miring = (mv4 - mv7) / (4 - 7)
    ideal = -0.19842 * (suhu + 273.15)                   # mV per pH
    mutu = miring / ideal
    nilai = "baik" if mutu > .95 else "mulai tua, bersihkan" if mutu > .85 else "ganti elektrodenya"
    if abs(mv7) > 30: nilai += "; titik nolnya bergeser " + f"{mv7:+.0f} mV"
    return miring, mutu, nilai, lambda mv: 7 + (mv - mv7) / miring
for nama, a, b, t in (("baru", 176.0, 1.0, 25), ("setahun", 158.0, -8.0, 27), ("pernah kering", 121.0, -42.0, 26)):
    m, mutu, nilai, ph = kalibrasi(a, b, t)
    print(f"{nama:<14} {m:6.1f} mV/pH, {mutu:4.0%} dari teori -> {nilai}; bacaan 60 mV = pH {ph(60):.2f}")
baru = kalibrasi(176.0, 1.0)[3]
print(f"elektrode tua memakai kalibrasi lama: 60 mV dibaca pH {baru(60):.2f}")`,
      keluaran: `baru            -58.3 mV/pH,  99% dari teori -> baik; bacaan 60 mV = pH 5.99
setahun         -55.3 mV/pH,  93% dari teori -> mulai tua, bersihkan; bacaan 60 mV = pH 5.77
pernah kering   -54.3 mV/pH,  92% dari teori -> mulai tua, bersihkan; titik nolnya bergeser -42 mV; bacaan 60 mV = pH 5.12
elektrode tua memakai kalibrasi lama: 60 mV dibaca pH 5.99`,
      catatan: 'Larutan yang sama terbaca berbeda lebih dari setengah pH kalau kalibrasinya tidak diperbarui. Untuk hidroponik, itu selisih antara sehat dan kekurangan besi.'
    },
    {
      petunjuk: 'Bagi dulu lahannya menurut perbedaannya, bukan menurut kotak yang rapi.',
      jawab: `**Letak**: lahan dibagi menjadi 4 daerah: dua jenis tanah × (atas, bawah lereng). Satu sensor per daerah, di antara dua tanaman yang **tumbuhnya biasa saja**, bukan yang terbaik atau di pinggir.

**Kedalaman**: akar cabai aktif di 20–30 cm. Pasang di 20 cm. Kalau boleh menambah, satu di 45 cm pada bagian bawah lereng: kalau yang ini ikut basah setiap menyiram, airnya terbuang.

**Siapa yang menentukan**

- Setiap daerah punya katup sendiri kalau bisa. Merata-ratakan 4 sensor untuk satu katup berarti menyiram bagian yang sudah basah
- Kalau hanya satu katup, ikuti daerah yang paling cepat **layu**, lalu perbaiki pembagian airnya dengan jumlah penetes
- Petaninya tetap memegang tombol. Seminggu pertama, sistem hanya memberi **saran**, dan dibandingkan dengan keputusan orang yang sudah dua puluh tahun menanam di sana`
    }
  ]
});

TOPICS.push({
  id: 'farm-irigasi',
  judul: 'Irigasi Otomatis: Kebutuhan Air, Neraca & Jadwal',
  kategori: 'smart-farming',
  tag: ['irigasi', 'evapotranspirasi', 'neraca air', 'koefisien tanaman', 'irigasi tetes', 'keseragaman', 'AWD', 'prakiraan cuaca'],
  ringkas: 'Jangan tanya "kapan terakhir disiram". Tanya "berapa banyak yang sudah diminum".',

  fungsi: `**Memberi air sebanyak yang dipakai tanaman, pada saat yang tepat, tanpa membuang.**

Terpakai di:

- **Kebun tetes** dan rumah kaca
- **Sawah** dengan pengairan berselang
- **Taman kota** dan lapangan
- **Lahan kering** yang airnya diangkut`,

  feynman: {
    inti: `Perlakukan tanah seperti **rekening bank**. Hujan dan siraman adalah pemasukan. Tanaman yang minum dan matahari yang menguapkan adalah pengeluaran. Kalau saldonya turun sampai batas tertentu, isi lagi. Jangan mengisi lebih dari kapasitasnya, karena sisanya hilang ke bawah bersama pupukmu.

Pengeluarannya bisa diperkirakan dari cuaca. Hari panas dan berangin: boros. Mendung: hemat. Itu disebut **evapotranspirasi**, dan ada rumus yang bisa menghitungnya dari suhu saja.

Lalu datang akal sehat: kalau besok diperkirakan hujan 15 mm, kenapa menyiram sore ini?`,
    istilah: [
      { awam: 'air yang menguap dari tanah dan daun', teknis: 'evapotranspirasi (ET)' },
      { awam: 'kebutuhan rumput acuan', teknis: 'ET₀' },
      { awam: 'pengali untuk jenis dan umur tanaman', teknis: 'koefisien tanaman (Kc)' },
      { awam: 'seberapa jauh boleh dikosongkan', teknis: 'air mudah tersedia (RAW)' },
      { awam: 'sebagian tanaman dapat banyak, sebagian sedikit', teknis: 'ketidakseragaman' }
    ],
    uji: [
      'Kenapa menyiram sedikit setiap hari sering lebih buruk daripada banyak setiap tiga hari?',
      'Apa yang harus dilakukan pengendali kalau prakiraan hujannya salah?',
      'Kenapa penetes di ujung pipa mengeluarkan lebih sedikit air?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung jadwal siram dari data cuaca dan membuat pengendali katup yang aman.',
    alat: ['Data cuaca harian', 'Penakar hujan (botol pun bisa)', 'Gelas ukur', 'Python'],
    langkah: [
      { judul: 'Hitung simpanan tanahnya', isi: '(kapasitas lapang − titik layu) × kedalaman akar.' },
      { judul: 'Hitung pengeluaran harian', isi: 'ET₀ × Kc.' },
      { judul: 'Buat buku kasnya', isi: 'Satu baris per hari: awal, keluar, hujan, siram, akhir.' },
      { judul: 'Ukur penetesmu', isi: 'Tampung 1 menit di 16 tempat, hitung keseragamannya.' },
      { judul: 'Pasang pengaman', isi: 'Batas waktu, meteran air, dan katup yang tertutup saat listrik padam.' }
    ],
    cek: [
      'Setiap siraman punya alasan yang tercatat',
      'Katup tidak pernah terbuka lebih lama dari batasnya',
      'Buku kasnya dicocokkan dengan sensor tanah setiap minggu'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: buku kas air',

  konsep: `
**ET₀ dari suhu** (Hargreaves)

\`ET₀ = 0,0023·(T_rata + 17,8)·√(T_maks − T_min)·Ra\`

Ra adalah radiasi di atas atmosfer dalam mm per hari, sekitar 14,5–15,5 di dekat khatulistiwa. Rumus lengkapnya (Penman–Monteith) juga memakai angin, kelembapan, dan radiasi.

**Kebutuhan tanaman**: \`ETc = Kc·ET₀\`

| Tahap | Kc cabai/tomat kira-kira |
|---|---|
| Awal | 0,6 |
| Pertumbuhan | 0,6 → 1,1 |
| Berbuah | 1,1 |
| Akhir | 0,8 |

**Simpanan**

- Total: \`TAW = 1000·(θ_lapang − θ_layu)·kedalaman_akar\` (mm)
- Boleh dipakai sebelum tanaman tertekan: \`RAW = p·TAW\`, p sekitar 0,3–0,5

1 mm = 1 liter per m².

**Neraca**: \`kurang_besok = kurang + ETc − hujan − siram\`. Kalau hasilnya negatif, kelebihannya hilang ke bawah.

**Cara memberi**

| Cara | Efisiensi |
|---|---|
| Genangan | 50–60% |
| Curah | 70–80% |
| Tetes | 85–95% |

**Keseragaman (DU)**: rata-rata seperempat terendah dibagi rata-rata semua. Di atas 90% baik. Di bawah 70%, sebagian besar airmu dipakai untuk menutupi penetes yang buruk.

**Pengairan berselang (AWD)** untuk padi: biarkan muka air turun sampai **15 cm di bawah** permukaan (dilihat di pipa berlubang), baru digenangi lagi. Hemat air sekitar seperempat, metana turun jauh. Jaga tergenang saat berbunga.

**Pengaman**: katup biasa-tertutup, batas waktu di perangkat keras, meteran air. Ada air mengalir saat katup tertutup: bocor. Tidak ada air saat terbuka: tersumbat atau pompanya mati.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def putuskan(kurang, raw, ramal_hujan, peluang, eff=0.9):
    """kurang: mm di bawah kapasitas lapang. Mengembalikan mm yang disiram dan alasannya."""
    if kurang < raw: return 0.0, "masih cukup"
    harap = ramal_hujan * peluang if peluang >= 0.6 else 0.0
    if harap >= kurang * 0.5 and kurang < raw * 1.3: return 0.0, "tunggu hujan"
    return (kurang - harap) / eff, "siram"`,
      penjelasan: `
Siramannya sebesar **kekurangannya**, bukan selama "15 menit seperti biasa". Itu inti seluruh irigasi cerdas.

Baris hujan punya dua pengaman. Prakiraan di bawah 60% diabaikan. Dan penundaannya punya batas: \`raw * 1.3\`. Kalau hujan yang dijanjikan tidak juga turun, tanaman tetap disiram sebelum benar-benar menderita. Prakiraan boleh menghemat air, tetapi tidak boleh mengambil keputusan hidup atau mati.

Alasannya ikut dikembalikan, supaya petani yang bertanya "kenapa tadi malam tidak disiram?" mendapat jawaban.
`
    }
  ],

  kode: {
    python: String.raw`# ET dari suhu, buku kas 60 hari untuk empat cara menyiram, keseragaman, dan katup yang aman
import math, random
et0 = lambda tmin, tmax, ra=15.0: .0023 * ((tmin + tmax) / 2 + 17.8) * math.sqrt(tmax - tmin) * ra
print("1) ET0: mendung 24-28 C", round(et0(24, 28), 1), "mm; cerah 22-34 C", round(et0(22, 34), 1), "mm per hari")

random.seed(12); CUACA = []
for h in range(60):
    hujan = random.choice((4, 9, 18, 35)) if random.random() < .22 else 0.0; tmax = 29 if hujan else random.uniform(31, 34); CUACA.append((et0(23, tmax), hujan))
def ramal(h): r = random.Random(h * 7); return next(((x, .75) for x in [CUACA[h + 1][1]] if x and r.random() < .8), (12, .65) if r.random() < .08 else (0, .1)) if h < 59 else (0, .1)
TAW = 1000 * (.28 - .14) * .4; RAW = .45 * TAW; KC = lambda h: .6 if h < 15 else min(1.1, .6 + (h - 15) * .025)
def musim(cara):
    kurang, air, buang, tekan, kali, hasil = 0.0, 0.0, 0.0, 0, 0, 0.0
    for h, (e, hujan) in enumerate(CUACA):
        s = cara(h, kurang); s_masuk = s * .9; air += s; kali += s > 0
        ks = 1.0 if kurang <= RAW else max(0, (TAW - kurang) / (TAW - RAW)); tekan += ks < 1; hasil += ks
        kurang += KC(h) * e * ks - hujan - s_masuk; buang += max(0, -kurang) + s * .1; kurang = min(TAW, max(0, kurang))
    return air, kali, buang, tekan, hasil / 60
def cerdas(pakai_ramal):
    def f(h, k):
        if k < RAW * .9: return 0
        x, p = ramal(h) if pakai_ramal else (0, 0); harap = x * p if p >= .6 else 0
        return 0 if harap >= k * .3 and k < RAW * 1.2 else max(0, k - harap) / .9
    return f
print(f"\n2) Cabai 60 hari, simpanan {TAW:.0f} mm, boleh dikosongkan {RAW:.0f} mm, hujan {sum(x for _, x in CUACA):.0f} mm")
for n, c in (("5 mm setiap hari", lambda h, k: 5), ("20 mm setiap 6 hari", lambda h, k: 20 if h % 6 == 5 else 0), ("buku kas", cerdas(False)), ("buku kas + prakiraan", cerdas(True))): a, k, b, t, y = musim(c); print(f"   {n:<21} air {a:4.0f} mm dalam {k:>2} kali, terbuang (dengan hujan) {b:4.0f} mm, hari tertekan {t:>2}")

random.seed(3); print("\n3) Dua jalur penetes, 16 tempat diukur (L/jam)")
for n, h, s in (("tekanan cukup", .02, .04), ("pipa terlalu kecil, 3 tersumbat", .30, .05)):
    q = [2 * (1 - h * i / 15) * random.gauss(1, s) for i in range(16)]
    if h > .1: q[4] *= .3; q[9] *= .2; q[13] *= .5
    r = sum(q) / 16; du = sum(sorted(q)[:4]) / 4 / r; print(f"   {n:<33} rata-rata {r:.2f}, DU {du:.0%} -> agar yang terburuk cukup, siram {1 / du:.1f} kali lipat")

def katup(minta, aliran, maks=45):
    buka, log, liter = False, [], 0
    for m, q in enumerate(aliran):
        if m == 0: buka = True
        if buka: liter += q
        if buka and m >= 3 and q < 2: buka = False; log.append(f"menit {m}: terbuka tetapi tidak ada air -> tutup, lapor")
        if buka and q > 30: buka = False; log.append(f"menit {m}: {q} L/menit, pipa pecah? -> tutup, lapor")
        if buka and liter >= minta: buka = False; log.append(f"menit {m}: {liter} L tercapai -> tutup")
        if buka and m >= maks: buka = False; log.append(f"menit {m}: batas waktu -> tutup, lapor")
        if not buka and m and q > 1 and aliran[m - 1] > 1 and "tutup" in (log or [""])[-1] and m > int(log[-1].split()[1][:-1]) + 2: log.append(f"menit {m}: katup tertutup tetapi air mengalir -> BOCOR"); break
    return log
print("\n4) Pengendali katup, minta 200 L")
for n, a in (("normal", [10] * 20 + [0] * 5), ("pompa mati", [10, 10] + [0] * 10), ("pipa pecah", [10] * 5 + [42] * 3 + [0] * 5), ("katup macet terbuka", [10] * 40)): print(f"   {n:<20}: " + "; ".join(katup(200, a)))`
  },

  output: `1) ET0: mendung 24-28 C 3.0 mm; cerah 22-34 C 5.5 mm per hari

2) Cabai 60 hari, simpanan 56 mm, boleh dikosongkan 25 mm, hujan 133 mm
   5 mm setiap hari      air  300 mm dalam 60 kali, terbuang (dengan hujan)  194 mm, hari tertekan  0
   20 mm setiap 6 hari   air  200 mm dalam 10 kali, terbuang (dengan hujan)  112 mm, hari tertekan  8
   buku kas              air  166 mm dalam  6 kali, terbuang (dengan hujan)   70 mm, hari tertekan  3
   buku kas + prakiraan  air  156 mm dalam  6 kali, terbuang (dengan hujan)   65 mm, hari tertekan  2

3) Dua jalur penetes, 16 tempat diukur (L/jam)
   tekanan cukup                     rata-rata 2.00, DU 96% -> agar yang terburuk cukup, siram 1.0 kali lipat
   pipa terlalu kecil, 3 tersumbat   rata-rata 1.43, DU 49% -> agar yang terburuk cukup, siram 2.1 kali lipat

4) Pengendali katup, minta 200 L
   normal              : menit 19: 200 L tercapai -> tutup
   pompa mati          : menit 3: terbuka tetapi tidak ada air -> tutup, lapor
   pipa pecah          : menit 5: 42 L/menit, pipa pecah? -> tutup, lapor
   katup macet terbuka : menit 19: 200 L tercapai -> tutup; menit 22: katup tertutup tetapi air mengalir -> BOCOR`,

  proyek: [
    {
      nama: 'Aplikasi cuaca yang bisa menyuruh menunggu (responsi Flutter)',
      isi: `Untuk responsi Flutter, aku membuat aplikasi cuaca yang mengambil data Open-Meteo: antara lain kecepatan angin, curah hujan, dan kode cuaca. Aplikasinya **menampilkan** angka, lalu selesai.

Untuk petani, angka itu baru separuh jalan. "Hujan 12 mm" lebih berguna kalau berbunyi "**tidak usah menyiram sore ini**". Menariknya, sebagian besar bahannya sudah ada di aplikasi itu. Yang kurang hanya tiga: jenis tanaman, jenis tanah, dan catatan kapan terakhir disiram.

Satu bagian yang harus ditulis dengan hati-hati adalah prakiraan yang salah. Kalau aplikasi berkata "tunggu hujan" lalu hujannya tidak turun dua hari berturut-turut, sistemnya harus mengakui dan menyuruh menyiram. Mengubah tampilan data menjadi **saran** berarti ikut menanggung akibatnya, dan itu mengubah cara mengujinya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menyiram sedikit setiap hari.', kenapa: 'Hanya permukaannya basah, akarnya dangkal, dan banyak yang menguap.', benar: 'Lebih banyak, lebih jarang, sampai kedalaman akar.' },
    { salah: 'Percaya penuh pada prakiraan hujan.', kenapa: 'Hujan yang tidak jadi turun membuat tanaman layu.', benar: 'Beri batas penundaan.' },
    { salah: 'Menambah waktu siram karena sebagian tanaman layu.', kenapa: 'Yang lain terendam.', benar: 'Perbaiki penetes yang tersumbat dulu.' },
    { salah: 'Katup tanpa batas waktu.', kenapa: 'Satu program macet menguras sumur semalaman.', benar: 'Batas waktu di perangkat keras dan katup biasa-tertutup.' }
  ],

  analogi: `Bayangkan **mengisi bensin**.

Kamu tidak mengisi 5 liter setiap hari tanpa melihat jarumnya. Kamu juga tidak menunggu sampai mogok. Kamu melihat jarum, memperkirakan perjalanan besok, lalu mengisi secukupnya.

Dan kalau tangkinya sudah penuh, menekan pompa lebih lama hanya membasahi lantai.`,

  latihan: [
    'ET₀ 5 mm, Kc 1,15, luas 200 m², tetes dengan efisiensi 90%. Berapa liter per hari?',
    'θ lapang 0,32, layu 0,15, akar 40 cm, p = 0,4. Hitung TAW dan RAW. Dengan ETc 5,75 mm, menyiram setiap berapa hari?',
    'Penetes 2 L/jam dengan jarak 30 cm di baris yang berjarak 1 m. Berapa jam untuk memberi 20 mm ke tanaman?',
    'Tulis program yang memilih jam menyiram dari tarif listrik, tekanan air, dan penguapan.',
    'Rancang pengairan berselang otomatis untuk 10 petak sawah milik 7 orang yang memakai satu saluran bersama.'
  ],
  kunci: [
    {
      petunjuk: 'ETc × luas, dibagi efisiensi.',
      jawab: `5 × 1,15 = 5,75 mm × 200 m² = 1.150 L

1.150/0,9 = **1.278 liter**`
    },
    {
      petunjuk: 'Selisih kadar air × 1000 × kedalaman.',
      jawab: `TAW = 1000 × 0,17 × 0,4 = **68 mm**

RAW = 0,4 × 68 = **27,2 mm**

27,2/5,75 = 4,7 → **setiap 4 hari**, sekitar 23 mm`
    },
    {
      petunjuk: 'Laju = debit dibagi luas yang dilayani.',
      jawab: `2/(0,3 × 1) = 6,67 mm/jam

20/0,9 = 22,2 mm → 22,2/6,67 = **3,3 jam**`
    },
    {
      petunjuk: 'Beri setiap jam sebuah ongkos per milimeter yang sampai, lalu ambil yang termurah.',
      bahasa: 'python',
      kode: `def jadwal(mm, laju):
    ongkos = []
    for j in range(24):
        siang = max(0.0, 1 - abs(j - 13) / 6)
        hilang = 0.05 + 0.22 * siang                                    # menguap dan tertiup angin
        listrik = 1.5 if 17 <= j < 22 else 1.0                          # beban puncak
        tekanan = 0.7 if j in (5, 6, 7, 16, 17, 18) else 1.0            # warga sedang memakai air
        lembap = 0.25 if 18 <= j or j < 3 else 0.0                      # daun basah semalaman: jamur
        ongkos.append((listrik / (1 - hilang) / tekanan + lembap, j, laju * tekanan * (1 - hilang)))
    pilih, dapat = [], 0.0
    for c, j, m in sorted(ongkos):
        if dapat >= mm: break
        pilih.append(j); dapat += m
    return sorted(pilih), dapat
for mm in (6, 20):
    j, d = jadwal(mm, 6.67); print(f"butuh {mm:>2} mm: jam {', '.join(f'{x:02d}' for x in j)} -> sampai {d:.1f} mm")`,
      keluaran: `butuh  6 mm: jam 03 -> sampai 6.3 mm
butuh 20 mm: jam 03, 04, 08, 09 -> sampai 24.6 mm`,
      catatan: 'Dini hari menang karena anginnya tenang, tekanannya penuh, dan daun segera kering setelah matahari terbit. Jam 5–7 dilompati karena warga sedang memakai air. Jam terakhirnya tidak perlu dijalankan penuh. Untuk tetes, daunnya tidak basah sehingga ongkos jamurnya boleh dihapus.'
    },
    {
      petunjuk: 'Teknologinya mudah. Aturan bersamanya yang sulit.',
      jawab: `**Alat**: di setiap petak, pipa berlubang 30 cm dengan sensor jarak di atasnya (mengukur muka air). Pintu air bermotor di saluran masing-masing. LoRa ke satu gerbang, karena petaknya tersebar dan tidak ada listrik.

**Aturan**

- Buka saat muka air 15 cm di bawah permukaan, tutup saat 5 cm di atas
- Minggu berbunga: jaga selalu tergenang tipis. Tanggalnya diisi pemiliknya
- Kalau dua petak meminta bersamaan, yang paling kering lebih dulu. Seri: giliran

**Manusia**

- Disepakati di pertemuan kelompok tani, **bukan** diputuskan programmer. Biasanya sudah ada orang yang mengatur air. Sistemnya membantu orang itu, tidak menggantikannya
- Pintunya bisa diputar tangan. Setiap putaran tangan tercatat dan terlihat semua orang
- Catatan air per petak terbuka. Pertengkaran soal air sering bukan karena kurang, melainkan karena **tidak kelihatan**

**Uji**: satu musim di 2 petak yang pemiliknya mau, dibandingkan dengan 2 petak biasa. Ukur airnya dan **panennya**. Hemat air dengan panen turun tidak akan diterima siapa pun.`
    }
  ]
});

TOPICS.push({
  id: 'farm-kaca',
  judul: 'Rumah Kaca & Hidroponik: VPD, Cahaya & Nutrisi',
  kategori: 'smart-farming',
  tag: ['rumah kaca', 'VPD', 'DLI', 'hidroponik', 'titik embun', 'ventilasi', 'EC', 'pH', 'kendali iklim'],
  ringkas: 'Tanaman tidak merasakan suhu atau kelembapan. Yang ia rasakan adalah seberapa haus udaranya.',

  fungsi: `**Mengatur udara, cahaya, dan makanan supaya tanaman tumbuh secepat yang ia bisa.**

Terpakai di:

- **Rumah kaca** sayur dan bunga
- **Hidroponik** di atap rumah
- **Pembibitan**
- **Gudang jamur** dan ruang tumbuh laboratorium`,

  feynman: {
    inti: `Jemuran cepat kering di hari yang panas dan kering, lama di hari yang lembap. Daun mengalami hal yang sama. Udara yang "haus" menarik air dari daun, dan tarikan itulah yang membuat akar menyedot air **bersama pupuknya**.

Terlalu haus: daun menutup pori-porinya supaya tidak kekeringan, dan berhenti makan. Kurang haus: air tidak bergerak, kalsium tidak sampai ke pucuk, dan jamur berpesta. Ada daerah nyaman di tengahnya.

Rasa haus itu punya angka: **VPD**. Ia menggabungkan suhu dan kelembapan menjadi satu, sehingga kamu tidak perlu lagi bertengkar soal "30 derajat dengan 70% itu bagus atau tidak".

Hidroponik lebih sederhana lagi: air yang diberi garam-garam pupuk. Dua angka yang dijaga: seberapa pekat (EC) dan seberapa asam (pH).`,
    istilah: [
      { awam: 'seberapa haus udaranya', teknis: 'VPD (kPa)' },
      { awam: 'suhu saat air mulai menempel', teknis: 'titik embun' },
      { awam: 'jumlah cahaya sehari', teknis: 'DLI (mol per m² per hari)' },
      { awam: 'kepekatan pupuk', teknis: 'EC larutan' },
      { awam: 'saling mengganggu antara kipas dan pengabut', teknis: 'kendali yang saling terikat' }
    ],
    uji: [
      'Kenapa RH 80% pada 20 °C berbeda sekali dengan RH 80% pada 32 °C?',
      'Kenapa daun basah justru sering terjadi menjelang pagi?',
      'Kenapa asam tidak boleh dituang sekaligus sampai pH-nya pas?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung VPD dari sensor murah, membuat aturan kipas dan pengabut, dan menakar nutrisi dengan aman.',
    alat: ['Sensor suhu dan kelembapan (SHT31 atau sejenis)', 'EC meter', 'pH meter', 'Python'],
    langkah: [
      { judul: 'Catat suhu dan RH seminggu', isi: 'Setiap 5 menit, di dekat daun, terlindung dari matahari langsung.' },
      { judul: 'Hitung VPD-nya', isi: 'Gambar per jam. Kapan keluar dari daerah nyaman?' },
      { judul: 'Pikirkan urutannya', isi: 'Kipas dulu, baru pengabut, terakhir naungan.' },
      { judul: 'Beri jeda', isi: 'Histeresis dan waktu minimum menyala.' },
      { judul: 'Takar nutrisi bertahap', isi: 'Sedikit, aduk, tunggu, ukur lagi.' }
    ],
    cek: [
      'Sensornya punya pelindung berventilasi',
      'Pompa dosis punya batas mL per jam',
      'Kalau pengendalinya mati, kipas menyala, bukan berhenti'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: menakar sedikit, menunggu, mengukur lagi',

  konsep: `
**VPD**

- Tekanan uap jenuh: \`es = 0,6108·e^(17,27·T/(T + 237,3))\` kPa
- \`VPD = es·(1 − RH/100)\`

| VPD | Artinya |
|---|---|
| di bawah 0,4 | terlalu lembap, risiko jamur |
| 0,8–1,2 | nyaman untuk kebanyakan sayuran |
| di atas 1,6 | daun menutup diri |

**Titik embun**: kalau permukaan daun atau atap lebih dingin dari ini, air mengembun. Terjadi saat fajar: daun mendingin ke langit, udaranya jenuh.

**Cahaya**: \`DLI = PPFD × detik/1.000.000\`. Selada 12–17, tomat 20–30. PPFD dalam µmol/m²/s. **Lux** bukan ukuran yang tepat, karena menurut mata manusia, bukan daun.

**Panas**: matahari 800 W/m² × 0,7 yang masuk × 1.000 m² = 560 kW. Ventilasi harus membuangnya. Aturan praktis: seluruh udara berganti **setiap menit**.

**Pendinginan uap**: suhu paling rendah yang mungkin adalah suhu bola basah. Di daerah lembap, hasilnya hanya 3–5 °C. Di daerah kering bisa 10 °C lebih.

**Kendali yang saling terikat**: kipas menurunkan suhu **dan** kelembapan. Pengabut menurunkan suhu dan **menaikkan** kelembapan. Kendalikan VPD dan suhu bersama, bukan dua termostat yang saling melawan.

**Nutrisi**

- EC selada 1,2–1,8, tomat 2,0–3,5 mS/cm. pH 5,5–6,5
- Pupuk A dan B tidak boleh dicampur saat pekat: kalsium dan sulfat mengendap
- EC naik sendiri: tanaman minum air lebih banyak daripada pupuk. **Tambah air**. EC turun: tambah pupuk
- pH biasanya naik. Skalanya logaritmik: dari 7 ke 6 butuh sedikit, mendekati 5 bisa mendadak

**Kalau listrik padam**: kipas mati di siang hari bisa membawa suhu melewati 45 °C dalam setengah jam. Jendela harus terbuka sendiri oleh pegas atau beratnya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def dosis_ec(ukur, target, volume_l, ml_per_l_per_ec, maks_ml, faktor=0.6):
    kurang = target - ukur
    if kurang < 0.1: return 0.0                                  # sudah cukup dekat
    if ukur < 0.05: raise RuntimeError("EC nol: elektrodenya di udara?")
    return min(maks_ml, faktor * kurang * volume_l * ml_per_l_per_ec)`,
      penjelasan: `
Tiga pengaman dalam empat baris.

\`faktor=0.6\` sengaja memberi **kurang**. Pupuk mudah ditambah, tetapi hanya bisa dikurangi dengan membuang air. Setelah setiap dosis, tunggu sampai airnya berputar merata (15–30 menit untuk tandon besar) sebelum mengukur lagi. Tanpa menunggu, sensor masih melihat air lama, dan pompa menambah lagi dan lagi.

\`maks_ml\` menjaga dari hitungan yang salah.

Dan baris \`RuntimeError\`: kalau tandonya kosong, elektrode berada di udara dan membaca nol. Pengendali yang polos akan menyimpulkan "kurang pupuk" dan menuang seluruh botol ke genangan terakhir.
`
    }
  ],

  kode: {
    python: String.raw`# VPD, embun menjelang pagi, dua termostat yang bertengkar, takaran nutrisi, dan listrik padam
import math
es = lambda t: .6108 * math.exp(17.27 * t / (t + 237.3)); vpd = lambda t, rh: es(t) * (1 - rh / 100)
def embun(t, rh): g = math.log(rh / 100) + 17.27 * t / (t + 237.3); return 237.3 * g / (17.27 - g)
print("1) VPD (kPa) menurut suhu dan kelembapan"); print("   RH     " + "".join(f"{r:>7}%" for r in (50, 60, 70, 80, 90)))
for t in (20, 26, 32): print(f"   {t} C  " + "".join(f"{vpd(t, r):>7.2f}{'*' if .8 <= vpd(t, r) <= 1.2 else ' '}" for r in (50, 60, 70, 80, 90)))
print("\n2) Malam yang cerah: udara mendingin, uap airnya tetap 2,6 kPa")
for jam, t in ((18, 28), (22, 25), (2, 23), (5, 22)): rh = min(100, 2.6 / es(t) * 100); d = embun(t, rh); daun = t - 1.5; print(f"   jam {jam:02d}: udara {t} C, RH {rh:3.0f}%, titik embun {d:.1f}, daun {daun:.1f} -> {'BASAH' if daun < d else 'kering'}")

def rumah(cara, menit=480):
    T, e, kipas, kabut, ubah, nyaman, air = 27.0, 2.6, 0, 0, 0, 0, 0
    for m in range(menit):
        s = math.sin(math.pi * m / menit); luar = 27 + 5 * s; k, b = cara(T, min(100, e / es(T) * 100), kipas, kabut); ubah += (k != kipas) + (b != kabut); kipas, kabut = k, b
        for _ in range(6):                                    # per m2 lantai: panas (joule) dan uap air (gram)
            ganti = (50 if kipas else 8) / 60; uap = 6 * s; kab = 19.6 * kabut * (1 - e / es(T)); air += kab / 6
            T += ((480 * s - 41 * uap - 41 * kab) * 60 - (4824 * ganti + 360) * (T - luar)) / 25000 / 6; e = min(es(T), e + ((uap + kab) / 28.8 - ganti * (e - 2.5)) / 6)
        nyaman += .6 <= es(T) - e <= 1.6
    return nyaman / menit, ubah, air / 1000
def dua_termostat(T, rh, k, b): return int(rh > 70 or T > 30), int(rh < 70 or T > 30)
def dengan_vpd(T, rh, k, b):
    v = vpd(T, rh); k = 1 if T > 32 or v < .6 else 0 if T < 29.5 and v > .8 else k; b = 1 if v > 1.4 else 0 if v < 1.0 else b; return k, b
print("\n3) Siang 8 jam di rumah kaca, matahari dan suhu luar naik lalu turun")
for n, c in (("dua termostat terpisah", dua_termostat), ("satu aturan VPD + histeresis", dengan_vpd)): y, u, a = rumah(c); print(f"   {n:<29} {y:4.0%} waktu nyaman, sakelar berubah {u:>3} kali, kabut {a:.1f} L/m2")

def takar(cara, menit=120):
    larut, terbaca, tuang, puncak = 1.2, 1.2, 0.0, 0.0; antre = []
    for m in range(menit):
        terbaca += (larut - terbaca) * .08
        if cara == "terus" and terbaca < 1.75: d = 20
        elif cara == "bertahap" and m % 25 == 0 and terbaca < 1.7: d = .6 * (1.8 - terbaca) * 100 * 5
        else: d = 0
        tuang += d; larut += d / 500; puncak = max(puncak, larut)
    return tuang, larut, puncak
print("\n4) Tandon 100 L, EC 1,2 menuju 1,8 (5 mL per L menaikkan 1,0)")
for c in ("terus", "bertahap"): t, l, p = takar(c); print(f"   {c:<9}: {t:.0f} mL dituang, EC akhir {l:.2f}{'  -> harus membuang air' if l > 2 else ''}")

print("\n5) Listrik padam jam 12, luar 33 C")
for n, tukar in (("jendela tertutup", .02), ("jendela jatuh terbuka sendiri", .22)):
    T, m = 31.0, 0
    while m < 60 and T < 45: T += 11 * .11 * .45 - tukar * (T - 33) * .5 - .012 * (T - 33); m += 1
    print(f"   {n:<30}: " + (f"45 C setelah {m} menit" if T >= 45 else f"menetap di sekitar {T:.0f} C"))`
  },

  output: `1) VPD (kPa) menurut suhu dan kelembapan
   RH          50%     60%     70%     80%     90%
   20 C     1.17*   0.94*   0.70    0.47    0.23 
   26 C     1.68    1.34    1.01*   0.67    0.34 
   32 C     2.38    1.90    1.43    0.95*   0.48 

2) Malam yang cerah: udara mendingin, uap airnya tetap 2,6 kPa
   jam 18: udara 28 C, RH  69%, titik embun 21.7, daun 26.5 -> kering
   jam 22: udara 25 C, RH  82%, titik embun 21.7, daun 23.5 -> kering
   jam 02: udara 23 C, RH  93%, titik embun 21.7, daun 21.5 -> BASAH
   jam 05: udara 22 C, RH  98%, titik embun 21.7, daun 20.5 -> BASAH

3) Siang 8 jam di rumah kaca, matahari dan suhu luar naik lalu turun
   dua termostat terpisah        100% waktu nyaman, sakelar berubah 361 kali, kabut 2.1 L/m2
   satu aturan VPD + histeresis   99% waktu nyaman, sakelar berubah  40 kali, kabut 1.9 L/m2

4) Tandon 100 L, EC 1,2 menuju 1,8 (5 mL per L menaikkan 1,0)
   terus    : 480 mL dituang, EC akhir 2.16  -> harus membuang air
   bertahap : 265 mL dituang, EC akhir 1.73

5) Listrik padam jam 12, luar 33 C
   jendela tertutup              : 45 C setelah 34 menit
   jendela jatuh terbuka sendiri : menetap di sekitar 37 C`,

  proyek: [
    {
      nama: 'Lampu lalu lintas fuzzy yang belajar menyiram (tugas Logika Fuzzy)',
      isi: `Di mata kuliah Logika Fuzzy, aku membuat pengatur lampu lalu lintas: jumlah kendaraan 0–70 diubah menjadi lama hijau 10–70 detik. Aturannya berbunyi seperti kalimat: "kalau padat, hijaunya lama".

Rumah kaca adalah tempat yang sangat cocok untuk cara itu. Petani berkata, "Kalau udaranya **agak** kering dan **cukup** panas, nyalakan kabut **sebentar**." Kalimat itu hampir bisa langsung menjadi aturan fuzzy, dan hasilnya bukan nyala-mati melainkan **berapa lama**.

Tetapi ada yang harus dilakukan sebelum menulis aturannya, dan halaman ini mengajarkannya: pilih **besaran** yang tepat. Fuzzy dengan masukan suhu dan RH butuh banyak aturan, karena keduanya saling mengubah arti. Dengan VPD, satu masukan sudah menggabungkan keduanya, dan jumlah aturannya menyusut. Fisika yang benar menghemat kecerdasan buatan.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengejar RH 80% siang dan malam.', kenapa: 'Pada 20 °C itu terlalu lembap, pada 32 °C masih terlalu haus.', benar: 'Kendalikan VPD.' },
    { salah: 'Kipas dan pengabut diatur dua termostat.', kenapa: 'Keduanya menyala bersamaan, saling membatalkan.', benar: 'Satu pengendali dengan urutan.' },
    { salah: 'Menuang dosis sampai sensornya menunjukkan angka yang benar.', kenapa: 'Airnya belum tercampur, hasilnya kelebihan.', benar: 'Sedikit, tunggu, ukur.' },
    { salah: 'Mengukur cahaya dengan luxmeter lalu membandingkan lampu LED ungu.', kenapa: 'Mata tidak melihat yang dilihat daun.', benar: 'Pakai PPFD.' }
  ],

  analogi: `Bayangkan **pelari maraton dan botol minumnya**.

Udara kering dan panas: ia berkeringat deras, minum banyak, dan sebentar lagi berhenti karena kehabisan. Udara jenuh: keringatnya tidak menguap, badannya kepanasan walaupun tidak haus.

Yang terbaik adalah udara yang membuatnya berkeringat **secukupnya**, dan pos minum yang airnya tidak terlalu manis.`,

  latihan: [
    'Suhu 30 °C dan RH 60%. Berapa VPD-nya, dan apa artinya?',
    'Lampu memberi 400 µmol/m²/s selama 12 jam. Berapa DLI-nya? Cukup untuk tomat?',
    'Tandon 100 L dengan EC 1,2 harus menjadi 1,8. Stok A dan B masing-masing 5 mL per liter menaikkan EC 1,0. Berapa mL masing-masing?',
    'Tulis pengendali pH yang belajar sendiri seberapa kuat asamnya dari dosis sebelumnya.',
    'Susun daftar kegagalan untuk hidroponik NFT (air mengalir tipis di pipa) dan tentukan berapa lama kamu punya waktu untuk masing-masing.'
  ],
  kunci: [
    {
      petunjuk: 'es pada 30 °C = 4,24 kPa.',
      jawab: `4,24 × 0,4 = **1,70 kPa**

Terlalu haus. Kabut atau naungan dibutuhkan.`
    },
    {
      petunjuk: 'Kalikan dengan jumlah detik, bagi sejuta.',
      jawab: `400 × 43.200/1.000.000 = **17,3 mol/m²/hari**

Cukup untuk selada, kurang untuk tomat (20–30). Dinyalakan 16 jam: 23.`
    },
    {
      petunjuk: 'Kurangnya 0,6.',
      jawab: `0,6 × 5 = 3 mL per liter × 100 = **300 mL** A dan 300 mL B

Beri separuhnya dulu, aduk, lalu ukur.`
    },
    {
      petunjuk: 'Simpan "berapa pH turun per mL", perbarui dari hasil nyata, dan batasi langkahnya.',
      bahasa: 'python',
      kode: `import math
def larutan(ph, ml):                                      # penyangga bikarbonat, asam kuat
    h = 0.0
    a, b = 3.0, 9.0
    def muatan(p): return 2.0 / (1 + 10 ** (6.35 - p)) - 10 ** (3 - p)    # mmol per liter
    tuju = muatan(ph) - ml * 0.012
    for _ in range(60): m = (a + b) / 2; a, b = (m, b) if muatan(m) < tuju else (a, m)
    return (a + b) / 2
def kendali(belajar, target=6.0, ph=7.4, tebak=0.004):
    riwayat = [ph]; k = tebak; total = 0.0
    for n in range(12):
        beda = ph - target
        if beda <= 0.1: break
        d = min(60.0, 0.6 * beda / k); baru = larutan(ph, d); turun = ph - baru; total += d
        if belajar and turun > 0.01: k = 0.5 * k + 0.5 * turun / d
        ph = baru; riwayat.append(round(ph, 2))
    return riwayat, total
for b in (False, True):
    r, t = kendali(b); print(f"{'belajar' if b else 'tetap  '}: {len(r) - 1:>2} dosis, {t:.0f} mL, pH {' -> '.join(map(str, r[:9]))}{' ...' if len(r) > 9 else ''}")
print("air yang sama, 100 mL sekaligus dari pH 6.0:", round(larutan(6.0, 100), 2))`,
      keluaran: `tetap  :  2 dosis, 120 mL, pH 7.4 -> 6.45 -> 5.75
belajar:  3 dosis, 97 mL, pH 7.4 -> 6.45 -> 6.16 -> 6.06
air yang sama, 100 mL sekaligus dari pH 6.0: 3.23`,
      catatan: 'Yang tetap memakai tebakan awalnya dan kebablasan ke 5,75. Yang belajar melihat akibat dosis pertama, lalu mengecilkan yang berikutnya. Kekuatan asamnya memang tidak tetap: air sumur yang kaya kapur melawan lebih kuat. Batas 60 mL dan faktor 0,6 menjaganya tetap aman saat tebakannya salah.'
    },
    {
      petunjuk: 'Yang menentukan bukan seberapa sering, melainkan seberapa cepat tanamannya mati.',
      jawab: `| Kegagalan | Waktu sebelum rugi | Pencegahan |
|---|---|---|
| Pompa mati (siang) | 1–2 jam, akarnya hampir tanpa air | dua pompa bergantian, sensor aliran, alarm ke ponsel |
| Listrik padam | sama | aki untuk pompa DC kecil, tandon di atas dengan keran |
| Pipa bocor | beberapa jam sampai tandon kosong | sensor tinggi air, pompa berhenti sebelum kering |
| Selang tersumbat akar | satu jalur, 2 jam | sensor aliran per kelompok, periksa mingguan |
| EC meter rusak | berhari-hari | batas dosis per hari, cek dengan alat genggam |
| pH melayang | berhari-hari | sama |
| Penyakit akar | menyebar ke semua lewat airnya | lampu UV, pisahkan menjadi beberapa tandon |

NFT menghemat air dan hemat tempat, tetapi **tidak punya cadangan**. Rakit apung (akar tercelup 20 cm air) memberi waktu sehari penuh. Untuk rumah yang sering padam, pilihan sistemnya lebih menentukan daripada alarmnya.`
    }
  ]
});

TOPICS.push({
  id: 'farm-kolam',
  judul: 'Kolam Pintar: Oksigen, Amonia & Pakan',
  kategori: 'smart-farming',
  tag: ['akuakultur', 'oksigen terlarut', 'amonia', 'aerator', 'FCR', 'pakan', 'bioflok', 'kualitas air'],
  ringkas: 'Ikan tidak mati pelan-pelan. Semuanya tampak baik jam sebelas malam, dan pagi harinya mengambang.',

  fungsi: `**Menjaga air tetap bisa dihirup dan pakan tidak menjadi racun.**

Terpakai di:

- **Tambak udang** dan kolam lele
- **Bioflok** di halaman rumah
- **Akuarium** besar dan pembenihan
- **Akuaponik**: kotoran ikan menjadi pupuk`,

  feynman: {
    inti: `Air kolam yang hijau adalah jutaan tanaman kecil. Siang hari mereka membuat oksigen, banyak sekali. Malam hari mereka **ikut bernapas** bersama ikan, dan tidak ada yang membuatnya. Oksigen turun terus sepanjang malam, dan paling rendah tepat **sebelum matahari terbit**.

Karena itu orang yang mengukur jam dua siang selalu mendapat angka bagus. Ukur jam lima pagi.

Racun kedua datang dari kebaikan hati: pakan. Pakan berlebih dan kotoran menjadi **amonia**. Anehnya, amonia yang sama bisa hampir tidak berbahaya atau mematikan, tergantung pH dan suhu. Kolam yang hijau pekat punya pH tinggi di sore hari, dan saat itulah amonia menggigit.`,
    istilah: [
      { awam: 'oksigen yang larut di air', teknis: 'DO (mg/L)' },
      { awam: 'kincir atau gelembung penambah oksigen', teknis: 'aerator' },
      { awam: 'amonia total', teknis: 'TAN' },
      { awam: 'bagian amonia yang beracun', teknis: 'NH₃ (tak terionkan)' },
      { awam: 'pakan per kilogram daging', teknis: 'FCR' }
    ],
    uji: [
      'Kenapa menambah tanaman air tidak selalu menambah oksigen?',
      'Kenapa memberi makan saat oksigen rendah memperburuk keadaan?',
      'Kenapa amonia lebih berbahaya di sore hari?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memperkirakan oksigen terendah malam ini dan membuat aturan aerator serta pakan.',
    alat: ['DO meter (atau sensor galvanik)', 'Termometer', 'pH dan uji amonia', 'Python'],
    langkah: [
      { judul: 'Ukur lima kali sehari', isi: 'Jam 5, 9, 14, 18, dan 22, selama tiga hari.' },
      { judul: 'Gambar kurvanya', isi: 'Tarik garis dari jam 18 dan 22 ke jam 5.' },
      { judul: 'Hitung NH₃-nya', isi: 'Dari TAN, pH, dan suhu sore.' },
      { judul: 'Timbang 30 ekor', isi: 'Kalikan dengan taksiran jumlahnya untuk biomassa.' },
      { judul: 'Tulis aturannya', isi: 'Aerator menyala sebelum rendah, bukan setelah ikan megap-megap.' }
    ],
    cek: [
      'DO terendah selalu di atas 3–4 mg/L',
      'Ada sumber daya cadangan yang pernah dicoba',
      'Pakan dihentikan otomatis saat DO rendah'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: melihat jam lima pagi dari jam sepuluh malam',

  konsep: `
**Oksigen jenuh** (air tawar): 20 °C 9,1; 25 °C 8,3; 30 °C 7,5 mg/L. Makin panas makin sedikit, padahal ikan makin butuh.

| DO (mg/L) | Akibat |
|---|---|
| di atas 5 | nyaman |
| 3–5 | makannya berkurang |
| 1–3 | tertekan, megap-megap |
| di bawah 1 | mati dalam hitungan jam |

(Lele tahan lebih rendah karena bisa mengambil udara. Udang dan nila lebih peka.)

**Neraca oksigen**

\`perubahan = fotosintesis − napas air dan lumpur − napas ikan + aerasi·(jenuh − DO)\`

Aerasi paling manjur saat DO **rendah**. Menyalakannya siang hari, saat air sudah lewat jenuh, malah **membuang** oksigen.

**Amonia**

- \`pKa = 0,09018 + 2729,92/T\` (T dalam kelvin)
- Bagian beracun = \`1/(1 + 10^(pKa − pH))\`
- Batas aman umum: NH₃ di bawah 0,02–0,05 mg/L

Setiap kilogram pakan berprotein 30% menghasilkan sekitar 28–30 g amonia-nitrogen.

Bakteri mengubahnya: amonia → nitrit (beracun) → nitrat (jauh lebih aman). Butuh 3–6 minggu untuk tumbuh di kolam baru. **Bioflok** menambah gula atau tetes tebu supaya bakteri memakan amonianya.

**Pakan**

- Per hari: 3–5% biomassa saat kecil, 1,5–2% saat besar
- \`FCR = pakan/pertambahan berat\`. Lele 1,0–1,2, nila 1,4–1,8
- Berhenti saat 80% kenyang

**Cadangan**: oksigen kolam yang sangat padat habis dalam **30–90 menit** tanpa aerator. Genset yang butuh orang untuk menyalakannya tidak dihitung sebagai cadangan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def ramal_subuh(baca, jam_subuh=5.5):
    """baca: [(jam, DO), ...] setelah gelap; jam 22 = 22, jam 1 dini hari = 25"""
    n = len(baca)
    if n < 2: return None
    mx, my = sum(j for j, _ in baca) / n, sum(d for _, d in baca) / n
    turun = sum((j - mx) * (d - my) for j, d in baca) / sum((j - mx) ** 2 for j, _ in baca)
    return my + turun * (24 + jam_subuh - mx)`,
      penjelasan: `
Di malam hari tidak ada fotosintesis, jadi oksigen turun hampir **lurus**. Dua atau tiga bacaan sudah cukup untuk melihat pagi hari. Ini cara lama para petambak, hanya ditulis sebagai program.

Kegunaannya besar. Alarm biasa berbunyi saat DO sudah 3, ketika semua orang tidur dan waktunya tinggal satu jam. Ramalan ini memberi tahu jam **sepuluh malam**: "Tanpa aerator, subuh nanti 1,4." Pemiliknya masih bangun.

Jam setelah tengah malam ditulis 25, 26, dan seterusnya. Tanpa itu, garisnya berbalik arah tepat pada saat paling penting.
`
    }
  ],

  kode: {
    python: String.raw`# Satu hari oksigen, tiga cara menyalakan aerator, amonia menurut pH, FCR, dan padam di malam hari
import math
jenuh = lambda t: 14.652 - .41022 * t + .007991 * t * t - .000077774 * t ** 3
def hari(alat, ikan=1.0, hijau=1.0, padam=None, n=3):
    do, kwh, rendah, jejak = 6.0, 0.0, [], {}; nyala = False
    for m in range(n * 1440):
        j = (m / 60) % 24; T = 28 + 2 * math.sin(2 * math.pi * (j - 10) / 24); sinar = max(0, math.sin(math.pi * (j - 6) / 12)); nyala = alat(j, do, nyala, jenuh(T)); ada = nyala and not (padam and n * 1440 - 1440 + padam * 60 <= m)
        do += (hijau * 3.1 * sinar - .55 * hijau - .35 * ikan - .1 + (.05 + .55 * ada) * (jenuh(T) - do)) / 60; do = max(0, do)
        if m >= (n - 1) * 1440: kwh += ada * .75 / 60; rendah.append((do, j)); jejak[round(j, 2)] = do
    return min(rendah), kwh, jejak
mati = lambda j, d, n, s: False
_, _, J = hari(mati); print("1) Kolam hijau tanpa aerator (mg/L)"); print("   " + "  ".join(f"jam {h:02d}: {J[float(h)]:.1f}" for h in (2, 5, 9, 14, 18, 22)))
print("\n2) Cara menyalakan aerator 0,75 kW")
for n, f in (("tidak ada", mati), ("menyala terus", lambda j, d, n, s: True), ("jadwal 00-06", lambda j, d, n, s: j < 6), ("di bawah 4, mati di atas 5", lambda j, d, n, s: d < 4 or (n and d < 5))): (r, j), k, _ = hari(f); print(f"   {n:<28} terendah {r:.1f} mg/L (jam {j:04.1f}), listrik {k:4.1f} kWh per hari")
print("   aerator jam 14 saat air lewat jenuh:", f"DO {J[14.0]:.1f} dibanding jenuh {jenuh(29.7):.1f} -> {'membuang' if J[14.0] > jenuh(29.7) else 'menambah'} oksigen")

racun = lambda ph, t: 1 / (1 + 10 ** (.09018 + 2729.92 / (t + 273.15) - ph))
print("\n3) Amonia total 1,5 mg/L: berapa yang beracun?")
for w, ph, t in (("pagi", 7.2, 26), ("siang", 8.2, 29), ("sore, kolam hijau pekat", 9.0, 31)): a = 1.5 * racun(ph, t); print(f"   {w:<24} pH {ph}: {a:.3f} mg/L {'BAHAYA' if a > .05 else 'aman'}")

print("\n4) Dari benih sampai panen: 2.000 ekor, 90 hari")
for nama, boros in (("pakan pas", 1.0), ("diberi 30% lebih banyak", 1.3)):
    w, hidup, pakan = 8.0, 2000.0, 0.0; awal = w * hidup / 1000
    for h in range(90): laju = .045 if w < 50 else .03 if w < 120 else .02; beri = laju * w * hidup / 1000; pakan += beri * boros; w += laju * w / 1.15; hidup *= .9995
    b = w * hidup / 1000; print(f"   {nama:<24} {w:.0f} g per ekor, pakan {pakan:.0f} kg, FCR {pakan / (b - awal):.2f}, amonia di hari terakhir {beri * boros * 29:.0f} g")

print("\n5) Listrik padam jam 1 dini hari")
for n, i in (("kolam biasa", 1.0), ("tebar padat 6 kali", 6.0)):
    d, m = 5.0, 0
    while d > 1.5 and m < 600: d += (-.55 - .35 * i - .1 + .05 * (7.8 - d)) / 60; m += 1
    print(f"   {n:<19}: oksigen kritis setelah {m} menit")`
  },

  output: `1) Kolam hijau tanpa aerator (mg/L)
   jam 02: 4.6  jam 05: 2.3  jam 09: 3.0  jam 14: 12.3  jam 18: 13.0  jam 22: 8.4

2) Cara menyalakan aerator 0,75 kW
   tidak ada                    terendah 1.3 mg/L (jam 06.8), listrik  0.0 kWh per hari
   menyala terus                terendah 6.1 mg/L (jam 22.7), listrik 18.0 kWh per hari
   jadwal 00-06                 terendah 5.9 mg/L (jam 07.1), listrik  4.5 kWh per hari
   di bawah 4, mati di atas 5   terendah 4.0 mg/L (jam 04.5), listrik  0.7 kWh per hari
   aerator jam 14 saat air lewat jenuh: DO 12.3 dibanding jenuh 7.5 -> membuang oksigen

3) Amonia total 1,5 mg/L: berapa yang beracun?
   pagi                     pH 7.2: 0.014 mg/L aman
   siang                    pH 8.2: 0.159 mg/L BAHAYA
   sore, kolam hijau pekat  pH 9.0: 0.693 mg/L BAHAYA

4) Dari benih sampai panen: 2.000 ekor, 90 hari
   pakan pas                139 g per ekor, pakan 293 kg, FCR 1.17, amonia di hari terakhir 152 g
   diberi 30% lebih banyak  139 g per ekor, pakan 381 kg, FCR 1.52, amonia di hari terakhir 197 g

5) Listrik padam jam 1 dini hari
   kolam biasa        : oksigen kritis setelah 273 menit
   tebar padat 6 kali : oksigen kritis setelah 84 menit`,

  proyek: [
    {
      nama: 'Percobaan: berapa menit waktu yang kamu punya?',
      isi: `Catatan ini tidak memakai kolam sungguhan. Yang bisa dilakukan adalah menghitung satu angka yang paling penting di halaman ini: **berapa menit** dari listrik padam sampai ikan mulai mati. Hasilnya ada di contoh nomor 5.

Untuk kolam biasa, waktunya beberapa jam. Untuk kolam yang ditebar enam kali lebih padat, waktunya jauh lebih pendek. Rumusnya sama persis. Yang berubah hanya jumlah mulut.

Angka itu mengubah rancangannya. Dengan beberapa jam, pesan WhatsApp ke pemilik sudah cukup. Dengan kurang dari satu setengah jam, pesan pada pukul satu dini hari belum tentu dibaca tepat waktu, dan yang dibutuhkan adalah sesuatu yang bekerja **tanpa manusia**: tabung oksigen dengan katup yang terbuka saat listrik mati. Pertanyaan "berapa lama aku punya waktu?" sebaiknya ditanyakan sebelum "sensor apa yang dibeli?".`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengukur oksigen hanya di siang hari.', kenapa: 'Selalu terlihat aman.', benar: 'Ukur menjelang subuh.' },
    { salah: 'Memberi makan saat ikan megap-megap.', kenapa: 'Mencerna butuh oksigen, dan sisanya membusuk.', benar: 'Hentikan pakan, nyalakan aerator.' },
    { salah: 'Mengganti separuh air saat amonia tinggi tanpa memeriksa pH air barunya.', kenapa: 'pH naik dan amonianya menjadi lebih beracun.', benar: 'Samakan pH dan suhunya, ganti bertahap.' },
    { salah: 'Memercayai sensor DO yang tidak pernah dibersihkan.', kenapa: 'Lapisan lendir membuat bacaannya turun palsu.', benar: 'Bersihkan mingguan, kalibrasi di udara.' }
  ],

  analogi: `Bayangkan **pesta di ruangan tertutup**.

Siang hari jendelanya terbuka. Malam hari semua jendela ditutup, dan bukan hanya tamu yang bernapas, melainkan juga ratusan orang yang tadi membuka jendela.

Makin banyak makanan yang disajikan, makin berat napas mereka, dan makin kotor lantainya. Yang menyelamatkan pesta itu bukan makanan tambahan, melainkan **kipas** yang menyala sebelum ada yang pingsan.`,

  latihan: [
    '2.000 ekor dengan berat 150 g, pakan 3% per hari. Berapa kilogram?',
    'Pakan habis 540 kg, biomassa naik dari 120 menjadi 480 kg. Berapa FCR-nya?',
    'TAN 2 mg/L pada 28 °C (pKa 9,155). Hitung NH₃ pada pH 7 dan pH 8.',
    'Tulis program yang membandingkan alarm batas biasa dengan alarm ramalan, dan hitung berapa jam lebih awal peringatannya.',
    'Rancang sistem peringatan untuk petambak yang tidur 300 meter dari tambaknya, sinyal selulernya lemah, dan listriknya sering padam.'
  ],
  kunci: [
    {
      petunjuk: 'Biomassa dulu.',
      jawab: `2.000 × 0,15 = 300 kg

3% = **9 kg per hari**, dibagi 3–4 kali`
    },
    {
      petunjuk: 'Pakan dibagi pertambahan.',
      jawab: '540/360 = **1,5**'
    },
    {
      petunjuk: 'Hitung bagiannya, lalu kalikan 2.',
      jawab: `pH 7: 1/(1 + 10^2,155) = 0,7% → **0,014 mg/L**, aman

pH 8: 1/(1 + 10^1,155) = 6,5% → **0,13 mg/L**, berbahaya

Satu tingkat pH mengalikan racunnya hampir sepuluh kali.`
    },
    {
      petunjuk: 'Setelah gelap, tarik garis dari bacaan-bacaannya ke subuh.',
      bahasa: 'python',
      kode: `import random
random.seed(5)
def malam(mulai, turun):
    return [(j / 2, max(0.2, mulai - turun * (j / 2 - 18) + random.gauss(0, 0.12))) for j in range(36, 60)]
def ramal(b, subuh=29.5):
    n = len(b); mx, my = sum(x for x, _ in b) / n, sum(y for _, y in b) / n
    return my + sum((x - mx) * (y - my) for x, y in b) / sum((x - mx) ** 2 for x, _ in b) * (subuh - mx)
jam = lambda x: f"{int(x) % 24:02d}.{int(x % 1 * 60):02d}"
for nama, mulai, turun in (("malam biasa", 8.5, 0.35), ("mendung seharian", 6.8, 0.42), ("ledakan alga", 11.0, 0.85)):
    d = malam(mulai, turun); batas = next((x for x, y in d if y < 3), None); awal = None
    for i in range(6, len(d) + 1):
        if ramal(d[:i]) < 3: awal = d[i - 1][0]; break
    print(f"{nama:<17} alarm batas {jam(batas) if batas else 'tidak bunyi':<12} ramalan {jam(awal) if awal else 'tidak bunyi':<12}" + (f" -> {batas - awal:.1f} jam lebih awal" if batas and awal else ""))`,
      keluaran: `malam biasa       alarm batas tidak bunyi  ramalan tidak bunyi 
mendung seharian  alarm batas 03.00        ramalan 20.30        -> 6.5 jam lebih awal
ledakan alga      alarm batas 03.30        ramalan 20.30        -> 7.0 jam lebih awal`,
      catatan: 'Pada malam biasa, keduanya diam. Pada malam yang buruk, ramalan berbunyi saat pemiliknya masih bangun. "Ledakan alga" paling menipu: sorenya oksigen 11, tampak paling sehat dari ketiganya.'
    },
    {
      petunjuk: 'Anggap jaringan akan mati pada malam yang sama dengan listriknya.',
      jawab: `**Yang bekerja sendiri lebih dulu**: aerator utama padam → relai (tanpa program) menyalakan aerator aki, atau membuka katup tabung oksigen. Ini tidak boleh bergantung pada mikrokontroler.

**Memberi tahu**

1. **LoRa** dari tambak ke rumah (300 m mudah). Di rumah, kotak kecil beraki dengan sirene dan lampu di dekat tempat tidur. Tidak butuh internet
2. Kalau ada sinyal, SMS sebagai tambahan
3. **Detak jantung**: kotak di rumah berbunyi juga kalau **tidak mendengar** kabar 10 menit. Diam bukan berarti baik-baik saja

**Tingkatan**: jam 21, ramalan subuh rendah → bunyi pelan. DO di bawah 3 → sirene. Listrik padam → sirene.

**Supaya tidak diabaikan**: tombol senyap 30 menit, bukan sakelar mati. Uji mingguan setiap Jumat sore: tarik stekernya, dan hitung berapa detik sampai semuanya bereaksi. Cadangan yang tidak pernah dicoba adalah harapan, bukan cadangan.`
    }
  ]
});

TOPICS.push({
  id: 'farm-citra',
  judul: 'Citra Tanaman: Indeks Hijau, Drone & Hama',
  kategori: 'smart-farming',
  tag: ['NDVI', 'ExG', 'drone', 'GSD', 'tutupan tajuk', 'deteksi penyakit', 'penghitungan tanaman', 'presisi dan recall'],
  ringkas: 'Satu foto dari atas bisa menunjukkan pipa yang tersumbat, sebelum petaninya melihat daun menguning.',

  fungsi: `**Mengubah foto lahan menjadi peta: di mana sehat, di mana sakit, dan berapa banyak.**

Terpakai di:

- **Drone** pemetaan sawah dan perkebunan
- **Satelit** pemantau panen
- **Aplikasi ponsel** pengenal penyakit daun
- **Penyemprot** yang hanya menyemprot gulma`,

  feynman: {
    inti: `Daun sehat terlihat hijau karena menyerap merah dan biru. Tetapi ada warna yang tidak bisa kamu lihat: **inframerah dekat**. Daun sehat memantulkannya kuat sekali, seperti cermin. Daun yang sakit atau haus memantulkannya lebih sedikit, **sebelum** warnanya berubah di matamu.

Bandingkan yang inframerah dengan yang merah, dan kamu mendapat satu angka kesehatan: **NDVI**. Tanpa kamera khusus pun, warna hijau biasa sudah bisa memisahkan daun dari tanah.

Yang sulit bukan rumusnya. Yang sulit adalah pertanyaan sesudahnya: "Bagian ini merah di peta. **Karena apa?**" Bisa hama, bisa kurang air, bisa memang jenis padinya berbeda. Peta memberi tahu **ke mana harus berjalan**, bukan apa penyakitnya.`,
    istilah: [
      { awam: 'perbandingan inframerah dan merah', teknis: 'NDVI' },
      { awam: 'hijau dikurangi merah dan biru', teknis: 'ExG' },
      { awam: 'ukuran satu piksel di tanah', teknis: 'GSD' },
      { awam: 'berapa persen tanah tertutup daun', teknis: 'tutupan tajuk' },
      { awam: 'yang ditemukan dari semua yang sakit', teknis: 'recall' }
    ],
    uji: [
      'Kenapa NDVI "mentok" di lahan yang sangat rimbun?',
      'Kenapa bayangan awan bisa merusak peta?',
      'Mana yang lebih buruk untuk penyakit menular: salah menuduh atau terlewat?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memisahkan tanaman dari tanah di foto ponsel, menghitung tutupannya, dan merencanakan penerbangan drone.',
    alat: ['Ponsel dengan tongsis', 'Kertas putih sebagai acuan', 'Python (Pillow boleh dipakai di rumah)'],
    langkah: [
      { judul: 'Foto tegak lurus', isi: 'Dari ketinggian yang sama, jam yang sama, tanpa bayanganmu.' },
      { judul: 'Taruh kertas putih di sudutnya', isi: 'Untuk menyamakan warnanya antarhari.' },
      { judul: 'Hitung ExG setiap piksel', isi: '2g − r − b, setelah dinormalkan.' },
      { judul: 'Pisahkan dengan ambang', isi: 'Hitung persen yang hijau.' },
      { judul: 'Ulangi setiap minggu', isi: 'Kurva tutupannya memberi tahu kapan pertumbuhannya melambat.' }
    ],
    cek: [
      'Setiap foto punya tanggal, jam, dan ketinggian',
      'Hasilnya dicocokkan dengan hitungan tangan di beberapa petak',
      'Drone terbang menurut aturan: ketinggian, izin, dan jarak dari orang'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: memisahkan daun dari tanah tanpa menebak ambang',

  konsep: `
**Indeks**

| Indeks | Rumus | Butuh |
|---|---|---|
| NDVI | (NIR − R)/(NIR + R) | kamera inframerah |
| NDRE | (NIR − RedEdge)/(NIR + RedEdge) | kamera khusus, tidak cepat mentok |
| ExG | 2g − r − b (r, g, b dinormalkan) | kamera biasa |
| VARI | (G − R)/(G + R − B) | kamera biasa |

NDVI: tanah 0,1–0,2, tanaman jarang 0,3–0,5, sehat dan rimbun 0,7–0,9, air negatif.

**GSD**: \`tinggi × lebar_sensor/(fokus × piksel_lebar)\`

| Yang ingin dilihat | GSD |
|---|---|
| Peta kesehatan | 5–10 cm |
| Menghitung tanaman | 1–2 cm |
| Bercak daun | di bawah 1 mm (foto dekat) |

Benda harus menempati minimal 5–10 piksel untuk bisa dikenali.

**Terbang**: tumpang tindih 75% ke depan dan 65% ke samping. Cahaya merata, jam 10–14. Kalibrasi dengan papan abu-abu.

**Memisahkan**: ambang Otsu pada ExG. **Menghitung**: komponen terhubung, lalu bagi yang terlalu besar dengan ukuran rata-rata satu tanaman. Dasarnya ada di Pengolahan Citra Digital.

**Mengenali penyakit**: jaringan saraf yang dilatih dengan foto laboratorium berlatar polos bisa 99% di laboratorium dan jatuh ke 30–60% di lahan. Latih dengan foto dari lahan, dan pisahkan data uji menurut **lahannya**, bukan menurut fotonya.

**Biaya salah tidak sama**: untuk penyakit menular, recall lebih penting. Untuk penyemprotan mahal, presisi ikut penting.

**Dari peta ke tindakan**: bagi lahan menjadi 3–5 daerah, kunjungi masing-masing, tentukan sebabnya, baru buat resep dosisnya. Peta tanpa kunjungan hanyalah gambar yang bagus.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def exg(r, g, b):
    s = r + g + b or 1
    return (2 * g - r - b) / s                        # dinormalkan: tahan terhadap terang dan bayangan

def otsu(nilai, kotak=64):
    a, z = min(nilai), max(nilai); h = [0] * kotak
    for v in nilai: h[min(kotak - 1, int((v - a) / (z - a + 1e-9) * kotak))] += 1
    n, total = len(nilai), sum(i * c for i, c in enumerate(h)); w = s = 0; terbaik = (0, 0)
    for i, c in enumerate(h):
        w += c; s += i * c
        if 0 < w < n: terbaik = max(terbaik, (w * (n - w) * (s / w - (total - s) / (n - w)) ** 2, i))
    return a + (terbaik[1] + 1) * (z - a) / kotak`,
      penjelasan: `
Pembagian dengan \`s\` membuat daun di tempat teduh dan di tempat terang mendapat nilai yang hampir sama. Yang dibandingkan adalah **perbandingan** warnanya, bukan terangnya.

Otsu mencari ambang yang membuat kedua kelompok sejauh mungkin satu sama lain. Ambang tetap "0,1" bekerja hari ini dan gagal besok saat langitnya mendung.

Satu jebakan: Otsu **selalu** membagi dua, walaupun fotonya berisi tanah saja. Karena itu periksa juga jarak kedua kelompoknya. Kalau terlalu dekat, jawabannya "tidak ada tanaman", bukan "50% tanaman".
`
    }
  ],

  kode: {
    python: String.raw`# NDVI, memisahkan daun di bawah bayangan, menghitung tanaman, GSD, dan biaya salah deteksi
import math, random
random.seed(11)
print("1) Pantulan merah dan inframerah -> NDVI")
for n, r, i in (("tanah kering", .22, .28), ("bibit", .14, .32), ("padi sehat", .04, .46), ("padi haus, masih tampak hijau", .06, .31), ("sangat rimbun", .03, .52), ("dua kali lebih rimbun", .025, .55), ("air", .05, .02)): print(f"   {n:<31} {(i - r) / (i + r):5.2f}")

W, H = 64, 40; pusat = [(8 + 12 * i, 8 + 12 * j) for i in range(5) for j in range(3) if (i, j) not in ((1, 2), (3, 0))]; img, asli = [], 0
for y in range(H):
    for x in range(W):
        daun = any(math.hypot(x - a, y - b) < 4.6 for a, b in pusat); asli += daun; t = .45 if x > 38 else 1.0
        img.append(tuple(max(1, c * t + random.gauss(0, 5)) for c in ((70, 125, 50) if daun else (150, 120, 90))))
exg = lambda p: (2 * p[1] - p[0] - p[2]) / sum(p)
def otsu(v, k=64):
    a, z = min(v), max(v); h = [0] * k
    for q in v: h[min(k - 1, int((q - a) / (z - a) * k))] += 1
    n, T, w, s, b = len(v), sum(i * c for i, c in enumerate(h)), 0, 0, (0, 0)
    for i, c in enumerate(h):
        w += c; s += i * c
        if 0 < w < n: b = max(b, (w * (n - w) * (s / w - (T - s) / (n - w)) ** 2, i))
    return a + (b[1] + 1) * (z - a) / k
nilai = [exg(p) for p in img]; am = otsu(nilai); masker = [v > am for v in nilai]; biasa = [p[1] > 100 for p in img]
print(f"\n2) Foto dengan separuh lahan di bawah bayangan; tutupan sebenarnya {asli / len(img):.1%}")
print(f"   ambang hijau > 100: {sum(biasa) / len(img):.1%}   ExG + Otsu (ambang {am:.2f}): {sum(masker) / len(img):.1%}")
def hitung(m):
    lihat, luas = set(), []
    for i in range(len(m)):
        if m[i] and i not in lihat:
            t, a = [i], 0; lihat.add(i)
            while t:
                k = t.pop(); a += 1; x, y = k % W, k // W
                for p, q in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= p < W and 0 <= q < H and m[q * W + p] and q * W + p not in lihat: lihat.add(q * W + p); t.append(q * W + p)
            luas.append(a)
    return [a for a in luas if a > 15]
L = hitung(masker); print(f"   tanaman terhitung {len(L)} dari {len(pusat)} yang ada; 15 lubang tanam, jadi {15 - len(L)} kosong")

print("\n3) Drone: sensor 13,2 mm, fokus 8,8 mm, 5.472 piksel, 1 hektar")
for t in (20, 50, 100): g = t * 13.2 / (8.8 * 5472) * 100; lebar = g / 100 * 5472; jalur = math.ceil(100 / (lebar * .35)); foto = jalur * math.ceil(100 / (lebar * 2 / 3 * .25)); print(f"   {t:>3} m: {g:.1f} cm per piksel, {jalur} jalur, {foto:>3} foto, {'bisa menghitung bibit 10 cm' if 10 / g >= 5 else 'hanya peta kesehatan'}")

print("\n4) 10.000 tanaman, 200 sakit. Terlewat = Rp60.000 (menular), salah semprot = Rp1.500")
skor = [(random.gauss(.68, .15), 1) for _ in range(200)] + [(random.gauss(.35, .13), 0) for _ in range(9800)]
for a in (.35, .45, .55, .65, .75): tp = sum(s > a and y for s, y in skor); fp = sum(s > a and not y for s, y in skor); print(f"   ambang {a}: presisi {tp / (tp + fp):4.0%}, recall {tp / 200:4.0%}, rugi Rp{((200 - tp) * 60000 + fp * 1500) / 1e6:5.2f} juta")`
  },

  output: `1) Pantulan merah dan inframerah -> NDVI
   tanah kering                     0.12
   bibit                            0.39
   padi sehat                       0.84
   padi haus, masih tampak hijau    0.68
   sangat rimbun                    0.89
   dua kali lebih rimbun            0.91
   air                             -0.43

2) Foto dengan separuh lahan di bawah bayangan; tutupan sebenarnya 35.0%
   ambang hijau > 100: 60.9%   ExG + Otsu (ambang 0.28): 34.8%
   tanaman terhitung 13 dari 13 yang ada; 15 lubang tanam, jadi 2 kosong

3) Drone: sensor 13,2 mm, fokus 8,8 mm, 5.472 piksel, 1 hektar
    20 m: 0.5 cm per piksel, 10 jalur, 200 foto, bisa menghitung bibit 10 cm
    50 m: 1.4 cm per piksel, 4 jalur,  36 foto, bisa menghitung bibit 10 cm
   100 m: 2.7 cm per piksel, 2 jalur,  10 foto, hanya peta kesehatan

4) 10.000 tanaman, 200 sakit. Terlewat = Rp60.000 (menular), salah semprot = Rp1.500
   ambang 0.35: presisi   4%, recall  99%, rugi Rp 7.64 juta
   ambang 0.45: presisi   8%, recall  94%, rugi Rp 4.08 juta
   ambang 0.55: presisi  20%, recall  80%, rugi Rp 3.28 juta
   ambang 0.65: presisi  56%, recall  60%, rugi Rp 5.00 juta
   ambang 0.75: presisi  88%, recall  38%, rugi Rp 7.51 juta`,

  proyek: [
    {
      nama: 'Video taman kota dan warna hijaunya (proyek kelompok Teknologi Multimedia)',
      isi: `Untuk Teknologi Multimedia, kelompokku mengedit video sebuah taman kota: 1920 × 1080, 25 bingkai per detik, 281 detik. Itu sekitar **7.000 foto** hijau yang tidak pernah kami lihat sebagai data.

Membayangkan satu bingkainya diolah dengan ExG memperlihatkan dua jebakan. Pertama, videonya sudah melalui **color grading** ke nuansa hangat. Saat kuukur untuk catatan multimedia, warnanya memang condong ke kuning di sebagian besar detiknya, ditambah bintik dari plugin grain. Kuning berarti merahnya naik, dan ExG-nya turun. Rumput yang sama terbaca kurang sehat hanya karena videonya dibuat enak dipandang. Foto untuk diukur tidak boleh dipercantik.

Kedua, sudut pandang. Video untuk ditonton umumnya diambil mendatar: daun di depan menutupi yang di belakang, dan satu piksel di kejauhan mewakili tanah yang jauh lebih luas. "Persen hijau" dari gambar seperti itu tidak berarti apa-apa. Foto yang indah dan foto yang bisa **diukur** diambil dengan cara berbeda, walaupun kameranya sama.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memakai ambang hijau yang tetap.', kenapa: 'Di bawah bayangan, semua tanaman hilang.', benar: 'ExG yang dinormalkan dan Otsu.' },
    { salah: 'Membandingkan NDVI dua hari tanpa kalibrasi.', kenapa: 'Yang berubah mataharinya, bukan tanamannya.', benar: 'Papan abu-abu di setiap penerbangan.' },
    { salah: 'Membagi data latih dan uji secara acak per foto.', kenapa: 'Foto dari daun yang sama ada di keduanya.', benar: 'Pisahkan menurut lahan.' },
    { salah: 'Menyemprot langsung dari peta.', kenapa: 'Bagian merahnya ternyata kekurangan air.', benar: 'Datangi dan periksa sebabnya dulu.' }
  ],

  analogi: `Bayangkan **termometer di dahi**.

Angka 38,5 memberi tahu bahwa ada yang salah, dan pada siapa. Ia tidak memberi tahu apakah itu flu, tifus, atau habis berlari.

Peta NDVI adalah termometer untuk sepuluh ribu pasien sekaligus. Dokternya tetap harus berjalan ke tempat tidur yang angkanya aneh.`,

  latihan: [
    'Ketinggian 50 m, sensor 6,3 mm, fokus 4,5 mm, 4.000 piksel. Berapa GSD-nya?',
    'Hitung NDVI untuk NIR 0,45 dan merah 0,05, lalu NIR 0,25 dan merah 0,18.',
    'Dari 1.000 tanaman, 40 sakit. Detektor menunjuk 50, dan 30 di antaranya benar. Hitung presisi dan recall-nya.',
    'Tulis program yang menghitung tanaman yang daunnya sudah saling bersentuhan.',
    'Kebun sawit 200 hektar ingin menghitung pohonnya dan menemukan yang sakit. Rencanakan penerbangan, pengolahan, dan cara membuktikan hasilnya benar.'
  ],
  kunci: [
    {
      petunjuk: 'tinggi × sensor/(fokus × piksel).',
      jawab: '50.000 mm × 6,3/(4,5 × 4.000) = 17,5 mm = **1,75 cm**'
    },
    {
      petunjuk: 'Selisih dibagi jumlah.',
      jawab: `0,40/0,50 = **0,80**, sehat

0,07/0,43 = **0,16**, hampir tanah saja`
    },
    {
      petunjuk: 'Presisi dari yang ditunjuk, recall dari yang sakit.',
      jawab: `Presisi 30/50 = **60%**

Recall 30/40 = **75%**. Sepuluh tanaman sakit terlewat.`
    },
    {
      petunjuk: 'Pusat tanaman adalah titik yang paling jauh dari tepi. Hitung jarak ke tepi, lalu cari puncaknya.',
      bahasa: 'python',
      kode: `import math
W, H = 46, 22
pusat = [(8, 10), (16, 10), (24, 11), (37, 10)]
M = [[any(math.hypot(x - a, y - b) < 5.2 for a, b in pusat) for x in range(W)] for y in range(H)]
D = [[0.0 if not M[y][x] else 999.0 for x in range(W)] for y in range(H)]
def geser(ys, xs, tetangga):
    for y in ys:
        for x in xs:
            for dy, dx, c in tetangga:
                if 0 <= y + dy < H and 0 <= x + dx < W: D[y][x] = min(D[y][x], D[y + dy][x + dx] + c)
T = ((-1, 0, 1), (0, -1, 1), (-1, -1, 1.414), (-1, 1, 1.414))
geser(range(H), range(W), T); geser(range(H - 1, -1, -1), range(W - 1, -1, -1), [(-a, -b, c) for a, b, c in T])
kolom = sum(1 for x in range(1, W) if any(M[y][x] for y in range(H)) and not any(M[y][x - 1] for y in range(H)))
puncak = []
for d, x, y in sorted(((D[y][x], x, y) for y in range(H) for x in range(W)), reverse=True):
    if d < 3: break
    if all(math.hypot(x - a, y - b) > 5 for a, b in puncak): puncak.append((x, y))
for y in range(3, 18, 2): print("".join("X" if any(abs(a - x) < 1 and abs(b - y) < 2 for a, b in puncak) else "o" if M[y][x] else "." for x in range(W)))
print("gumpalan terpisah:", kolom, " tanaman dari puncak jarak:", len(puncak), " sebenarnya:", len(pusat))`,
      keluaran: `..............................................
.......ooo.....ooo..................ooo.......
....oooooooooooooooooooooooo.....ooooooooo....
...oooooXoooooooXoooooooooooo...oooooXooooo...
...oooooXoooooooXoooooooXooooo..oooooXooooo...
....ooooooooooooooooooooooooo....ooooooooo....
.......ooo.....ooo...ooooooo........ooo.......
..............................................
gumpalan terpisah: 2  tanaman dari puncak jarak: 4  sebenarnya: 4`,
      catatan: 'Tiga tanaman yang menyatu terlihat sebagai satu gumpalan, tetapi masih punya tiga puncak. Cara ini gagal kalau tanamannya sudah saling menutupi. Saat itu, hitung lebih awal, waktu daunnya belum bertemu.'
    },
    {
      petunjuk: 'Tajuk sawit lebarnya 8–10 m, jadi menghitungnya mudah. Yang sulit adalah penyakitnya.',
      jawab: `**Terbang**: ketinggian 100 m, GSD 3–5 cm, tumpang tindih 80%. Drone bersayap tetap menyelesaikan 200 hektar dalam 1–2 penerbangan. Drone baling-baling butuh sekitar 6–10 baterai. Urus izin dan beri tahu warga.

**Olah**: gabungkan menjadi satu peta. Deteksi tajuk dengan model yang dilatih dari 500–1.000 pohon yang ditandai tangan dari **beberapa umur tanam**. Simpan hasilnya sebagai titik bernomor. Untuk kesehatan: NDRE per tajuk dibandingkan dengan **tetangganya**, bukan dengan angka mutlak.

**Membuktikan**

- Hitungan: pilih acak 10 petak × 1 hektar, hitung dengan berjalan. Targetnya selisih di bawah 2%
- Kesehatan: kunjungi 50 pohon "sakit" dan 50 pohon "sehat" **pilihan acak**. Yang kedua sering dilupakan, padahal hanya itu yang mengukur recall
- Pemeriksanya tidak diberi tahu mana yang mana

**Keluaran untuk mandor**: bukan peta NDVI warna-warni, melainkan daftar 120 pohon dengan nomor blok dan baris, diurutkan supaya sekali jalan. Mereka mencentang penyebabnya, dan centang itu menjadi data latih tahun depan.`
    }
  ]
});

TOPICS.push({
  id: 'farm-untung',
  judul: 'Menghitung Untung Rugi Pertanian Cerdas',
  kategori: 'smart-farming',
  tag: ['NPV', 'titik impas', 'analisis sensitivitas', 'formulasi pakan', 'risiko', 'adopsi teknologi', 'koperasi'],
  ringkas: 'Alatmu bekerja sempurna. Petaninya tidak membeli. Biasanya petaninya yang benar.',

  fungsi: `**Menjawab pertanyaan pertama petani: "Kembali modal kapan?"**

Terpakai di:

- **Proposal** alat pertanian dan hibah
- **Usaha rintisan** agritek
- **Koperasi** yang membeli alat bersama
- **Tugas akhir** yang ingin dipakai sungguhan`,

  feynman: {
    inti: `Kamu membuat penyiram otomatis seharga 3 juta. Ia menghemat air senilai 200 ribu setahun. Lima belas tahun untuk kembali modal, padahal alatnya rusak di tahun kelima. Secara teknik hebat, secara hitungan rugi.

Sekarang alat yang sama dipasang di kebun yang airnya dibeli dengan truk tangki. Hematnya 4 juta setahun. Alatnya sama, ceritanya terbalik.

Jadi pertanyaannya bukan "apakah alat ini bagus?" melainkan "**bagi siapa** alat ini menguntungkan?" Jawabannya butuh empat angka: berapa harganya, berapa biaya merawatnya, berapa yang dihemat atau ditambah, dan berapa lama ia hidup.

Lalu satu lagi yang sering lupa: bagaimana kalau tahun itu **gagal panen**?`,
    istilah: [
      { awam: 'nilai uang nanti jika dihitung sekarang', teknis: 'nilai kini (NPV)' },
      { awam: 'luas atau jumlah minimum supaya tidak rugi', teknis: 'titik impas' },
      { awam: 'apa yang terjadi kalau tebakannya meleset', teknis: 'analisis sensitivitas' },
      { awam: 'bahan termurah yang tetap memenuhi gizi', teknis: 'formulasi ransum' },
      { awam: 'menunggu tetangga mencoba dulu', teknis: 'adopsi bertahap' }
    ],
    uji: [
      'Kenapa alat yang sama untung di satu lahan dan rugi di lahan lain?',
      'Mana yang lebih meyakinkan petani: rata-rata untung besar atau jarang rugi?',
      'Biaya apa yang paling sering lupa dihitung?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung kelayakan sebuah alat untuk lahan tertentu dan mengenali angka mana yang paling menentukan.',
    alat: ['Catatan biaya satu musim (tanya petaninya)', 'Lembar kerja atau Python'],
    langkah: [
      { judul: 'Tanya dulu, jangan menebak', isi: 'Berapa biaya air, pupuk, tenaga, dan berapa yang gagal?' },
      { judul: 'Tulis manfaatnya dalam rupiah', isi: 'Hemat, tambahan panen, dan waktu.' },
      { judul: 'Tulis semua ongkosnya', isi: 'Termasuk pulsa, baterai, kunjungan teknisi, dan gantinya.' },
      { judul: 'Hitung NPV dan titik impasnya', isi: 'Untuk luas lahan itu.' },
      { judul: 'Goyangkan setiap angkanya 30%', isi: 'Mana yang membalik keputusannya?' }
    ],
    cek: [
      'Umur alat memakai angka lapangan, bukan brosur',
      'Ada baris "kalau alatnya rusak saat musim"',
      'Petaninya setuju dengan angka-angka itu'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: angka mana yang paling menentukan?',

  konsep: `
**Nilai kini**: \`NPV = −modal + Σ (manfaat − biaya)/(1 + r)^t\`. Positif berarti layak. Dasarnya juga dipakai di Manajemen Proyek dan Kewirausahaan.

**Kembali modal** = modal/(manfaat − biaya per tahun). Mudah dipahami, tetapi mengabaikan yang terjadi sesudahnya.

**Titik impas luas**: biaya tetap per tahun/manfaat bersih per hektar.

**Dari mana manfaatnya**

| Sumber | Besarnya kira-kira | Mudah dibuktikan? |
|---|---|---|
| Tenaga | sering yang terbesar | ya |
| Mencegah gagal | besar tetapi jarang | sulit |
| Panen naik | 5–20% | butuh lahan pembanding |
| Air dan listrik | kecil, kecuali airnya dibeli | ya |
| Mutu dan harga | bergantung pembeli | ya |

**Biaya yang lupa**: kartu SIM, baterai pengganti, kunjungan teknisi 2 jam dari kota, sensor yang dicangkul, dan waktu belajar.

**Risiko**: petani kecil tidak memaksimalkan rata-rata. Mereka menghindari tahun yang **menghabiskan tabungan**. Alat yang menaikkan rata-rata 10% tetapi menambah kemungkinan rugi besar akan ditolak, dan itu keputusan yang waras.

**Cara membayar**

- Beli
- Sewa per musim, dibayar saat panen
- Milik koperasi, dipakai bergiliran
- Jasa: "kami terbangkan, kamu bayar per hektar"

Drone Rp150 juta tidak masuk akal untuk 1 hektar, tetapi jasa Rp200 ribu per hektar masuk akal.

**Formulasi ransum**: cari campuran termurah dengan protein, energi, dan serat yang cukup. Ini program linear. Untuk dua bahan ada **bujur sangkar Pearson**: bagian masing-masing sebanding dengan selisih bahan **lawannya** dari target.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def npv(p):
    bersih = p["luas"] * p["manfaat_ha"] - p["rawat"]
    return -p["modal"] + sum(bersih / (1 + p["bunga"]) ** t for t in range(1, round(p["umur"]) + 1))

def tornado(p, goyang=0.3):
    hasil = []
    for k in p:
        a, b = npv({**p, k: p[k] * (1 - goyang)}), npv({**p, k: p[k] * (1 + goyang)})
        hasil.append((abs(b - a), k, a, b))
    return sorted(hasil, reverse=True)`,
      penjelasan: `
\`tornado\` menggoyang satu angka sekali jalan, lalu mengurutkan dari yang paling berpengaruh. Hasilnya digambar seperti corong angin puting beliung: yang lebar di atas.

Kegunaannya untuk **pekerjaan berikutnya**. Kalau luas lahan menempati urutan pertama dan bunga terakhir, jangan habiskan sore memperdebatkan bunga 8% atau 10%. Pergilah menanyakan luas dan manfaatnya.

Kalau sebuah angka bisa membalik tandanya (positif menjadi negatif) hanya dengan goyangan 30%, dan angka itu hanya **tebakan**, maka proyeknya belum siap diputuskan.
`
    }
  ],

  kode: {
    python: String.raw`# Satu alat untuk empat petani, angka penentu, untung rata-rata dan tahun buruk, serta milik bersama
import random
def npv(p): return -p["modal"] + sum((p["luas"] * p["manfaat_ha"] - p["rawat"]) / (1 + p["bunga"]) ** t for t in range(1, round(p["umur"]) + 1))
D = dict(modal=9.0, rawat=1.1, luas=1.0, manfaat_ha=2.4, umur=5, bunga=.10)
print("1) Penyiram otomatis Rp9 juta, dirawat Rp1,1 juta per tahun, umur 5 tahun")
for n, u in (("cabai 0,3 ha, air sumur", dict(luas=.3, manfaat_ha=5.0)), ("cabai 1 ha, air dibeli", dict(luas=1.0, manfaat_ha=9.0)), ("jagung 1 ha, tadah hujan", dict(luas=1.0, manfaat_ha=.8)), ("melon 0,5 ha, tenaga mahal", dict(luas=.5, manfaat_ha=12.0))):
    p = {**D, **u}; b = p["luas"] * p["manfaat_ha"] - 1.1; print(f"   {n:<27} bersih {b:5.2f} juta/tahun, " + (f"kembali modal {9 / b:4.1f} tahun, " if b > 0 else "tidak pernah kembali,   ") + f"NPV {npv(p):6.1f} juta")

p = {**D, "luas": 1.0, "manfaat_ha": 4.2}; print(f"\n2) Angka mana yang menentukan? (NPV dasar {npv(p):.1f} juta, digoyang 30%)")
for r, k, a, b in sorted(((abs(npv({**p, k: p[k] * 1.3}) - npv({**p, k: p[k] * .7})), k, npv({**p, k: p[k] * .7}), npv({**p, k: p[k] * 1.3})) for k in p), reverse=True): print(f"   {k:<11} {a:6.1f} .. {b:5.1f}  {'#' * round(r * 2)}{'  <- bisa membalik keputusan' if min(a, b) < 0 < max(a, b) else ''}")

random.seed(21)
def musim(alat):
    kering, hama = random.random() < .2, random.random() < .15; hasil = 30.0
    if alat == "tidak ada": return hasil * (.45 if kering else 1) * (.7 if hama else 1) - 20
    if alat == "penyiram": return hasil * 1.03 * (.85 if kering else 1) * (.7 if hama else 1) - 20 - 2.6
    if alat == "pupuk presisi": return hasil * 1.18 * (.45 if kering else 1) * (.7 if hama else 1) - 20 - 2.6
print("\n3) Sepuluh ribu musim, keuntungan per hektar (juta rupiah)")
for a in ("tidak ada", "penyiram", "pupuk presisi"): h = sorted(musim(a) for _ in range(10000)); print(f"   {a:<14} rata-rata {sum(h) / 1e4:5.2f}, rugi di {sum(x < 0 for x in h) / 1e4:4.0%} musim, satu dari dua puluh tahun terburuk {h[500]:6.1f}")

print("\n4) Drone Rp60 juta, umur 4 tahun, operator Rp90 ribu/ha, terbang 3 kali per musim, 2 musim")
for luas in (2, 10, 40, 150): per = 60 / 4 / (luas * 6) + .09; print(f"   {luas:>3} ha: Rp{per * 1000:5.0f} ribu per hektar sekali terbang {'(jasa: Rp200 ribu)' if luas == 2 else '<- lebih murah daripada jasa' if per < .2 else ''}")

print("\n5) Pakan protein 28% dari dua bahan (bujur sangkar Pearson)")
for a, pa, ha, b, pb, hb in (("tepung ikan", 55, 14000, "dedak", 12, 4000), ("bungkil kedelai", 44, 9500, "dedak", 12, 4000)): x = (28 - pb) / (pa - pb); print(f"   {a} {x:.0%} + {b} {1 - x:.0%}: Rp{x * ha + (1 - x) * hb:,.0f} per kg".replace(",", "."))`
  },

  output: `1) Penyiram otomatis Rp9 juta, dirawat Rp1,1 juta per tahun, umur 5 tahun
   cabai 0,3 ha, air sumur     bersih  0.40 juta/tahun, kembali modal 22.5 tahun, NPV   -7.5 juta
   cabai 1 ha, air dibeli      bersih  7.90 juta/tahun, kembali modal  1.1 tahun, NPV   20.9 juta
   jagung 1 ha, tadah hujan    bersih -0.30 juta/tahun, tidak pernah kembali,   NPV  -10.1 juta
   melon 0,5 ha, tenaga mahal  bersih  4.90 juta/tahun, kembali modal  1.8 tahun, NPV    9.6 juta

2) Angka mana yang menentukan? (NPV dasar 2.8 juta, digoyang 30%)
   manfaat_ha    -2.0 ..   7.5  ###################  <- bisa membalik keputusan
   luas          -2.0 ..   7.5  ###################  <- bisa membalik keputusan
   modal          5.5 ..   0.1  ###########
   umur           0.8 ..   4.5  #######
   rawat          4.0 ..   1.5  #####
   bunga          3.7 ..   1.9  ####

3) Sepuluh ribu musim, keuntungan per hektar (juta rupiah)
   tidak ada      rata-rata  5.44, rugi di  21% musim, satu dari dua puluh tahun terburuk   -6.5
   penyiram       rata-rata  6.02, rugi di  15% musim, satu dari dua puluh tahun terburuk   -1.0
   pupuk presisi  rata-rata  7.55, rugi di  20% musim, satu dari dua puluh tahun terburuk   -6.7

4) Drone Rp60 juta, umur 4 tahun, operator Rp90 ribu/ha, terbang 3 kali per musim, 2 musim
     2 ha: Rp 1340 ribu per hektar sekali terbang (jasa: Rp200 ribu)
    10 ha: Rp  340 ribu per hektar sekali terbang 
    40 ha: Rp  152 ribu per hektar sekali terbang <- lebih murah daripada jasa
   150 ha: Rp  107 ribu per hektar sekali terbang <- lebih murah daripada jasa

5) Pakan protein 28% dari dua bahan (bujur sangkar Pearson)
   tepung ikan 37% + dedak 63%: Rp7.721 per kg
   bungkil kedelai 50% + dedak 50%: Rp6.750 per kg`,

  proyek: [
    {
      nama: 'Dari paket makanan ke pakan ikan (tugas invers matriks kelompok)',
      isi: `Di Aljabar Linear, kelompokku menyusun paket makanan dari nasi, ayam, dan alpukat supaya karbohidrat, protein, dan lemaknya tepat 130, 80, dan 50 gram. Kami menyelesaikannya dengan invers matriks: tiga bahan, tiga syarat, satu jawaban.

Pakan ikan adalah soal yang sama dengan dua perbedaan yang mengubah segalanya. Pertama, bahannya bisa **sepuluh**, sedangkan syaratnya tiga. Jawabannya tak hingga banyak, dan kita bebas memilih yang **termurah**. Kedua, syaratnya bukan "tepat 28%" melainkan "**minimal** 28%".

Invers matriks tidak bisa menjawab itu, karena ia hanya mengenal tanda sama dengan. Yang dibutuhkan adalah program linear. Tetapi cara berpikirnya sama: setiap bahan adalah kolom, setiap gizi adalah baris. Pakan biasanya memakan lebih dari separuh biaya budidaya, jadi menghemat Rp500 per kilogram terasa jauh lebih besar daripada alat tercanggih.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menghitung manfaat untuk petani "rata-rata".', kenapa: 'Petani rata-rata tidak ada.', benar: 'Hitung untuk tiga petani sungguhan.' },
    { salah: 'Memakai umur alat dari brosur.', kenapa: 'Sensor di lumpur jarang bertahan 10 tahun.', benar: 'Tanya yang sudah memakainya.' },
    { salah: 'Hanya melaporkan rata-rata keuntungan.', kenapa: 'Petani takut pada tahun terburuk.', benar: 'Tunjukkan juga tahun buruknya.' },
    { salah: 'Memberi alat gratis lalu menganggapnya berhasil.', kenapa: 'Yang gratis tidak dirawat, dan berhenti saat proyeknya selesai.', benar: 'Lihat apakah ada yang mau membayar di musim kedua.' }
  ],

  analogi: `Bayangkan **membeli mesin cuci**.

Untuk keluarga dengan tiga anak, ia kembali modal dalam setahun. Untuk anak kos yang mencuci seminggu sekali, jasa laundry lebih murah selamanya. Mesinnya sama bagusnya.

Penjual yang jujur bertanya dulu: "Mencucinya seberapa banyak?" Baru menjawab beli atau tidak.`,

  latihan: [
    'Modal Rp12 juta, hemat Rp4,5 juta per tahun, perawatan Rp0,9 juta. Kapan kembali modal?',
    'Alat yang sama dengan umur 5 tahun dan bunga 10% (faktor 3,791). Berapa NPV-nya?',
    'Biaya tetap Rp3 juta per tahun, manfaat bersih Rp1,2 juta per hektar. Berapa luas minimumnya?',
    'Tulis pencari ransum termurah dari empat bahan dengan syarat protein, energi, dan batas maksimum dedak.',
    'Kamu ingin menjual alat pemantau kolam ke peternak lele rumahan. Tentukan harganya, cara bayarnya, dan bukti apa yang akan membuat mereka percaya.'
  ],
  kunci: [
    {
      petunjuk: 'Bersihnya dulu.',
      jawab: `4,5 − 0,9 = 3,6 juta

12/3,6 = **3,3 tahun**`
    },
    {
      petunjuk: 'Bersih × faktor − modal.',
      jawab: `3,6 × 3,791 = 13,65

13,65 − 12 = **+Rp1,65 juta**. Layak, tetapi tipis: kalau alatnya mati di tahun keempat, NPV-nya −0,6 juta.`
    },
    {
      petunjuk: 'Biaya tetap dibagi manfaat per hektar.',
      jawab: `3/1,2 = **2,5 hektar**

Di bawah itu, pakai bersama tetangga atau sewa.`
    },
    {
      petunjuk: 'Empat bahan dengan langkah 2% masih bisa dicoba semuanya.',
      bahasa: 'python',
      kode: `BAHAN = {                      # harga per kg, protein %, energi kkal/kg
    "tepung ikan": (14000, 55, 2900), "bungkil kedelai": (9500, 44, 2300),
    "jagung": (6000, 9, 3300), "dedak": (4000, 12, 2000)}
def cari(protein, energi, dedak_maks, langkah=2):
    nama = list(BAHAN); terbaik = None
    for a in range(0, 101, langkah):
        for b in range(0, 101 - a, langkah):
            for c in range(0, 101 - a - b, langkah):
                d = 100 - a - b - c
                if d > dedak_maks: continue
                x = (a, b, c, d); harga, p, e = (sum(k * BAHAN[n][i] for k, n in zip(x, nama)) / 100 for i in range(3))
                if p >= protein and e >= energi and (terbaik is None or harga < terbaik[0]): terbaik = (harga, x, p, e)
    return terbaik
for p, e, d in ((28, 2300, 100), (28, 2300, 20), (32, 2600, 20), (28, 3100, 20)):
    h = cari(p, e, d)
    if h: print(f"protein {p}, energi {e}, dedak maks {d:>3}%: Rp{h[0]:.0f}/kg -> " + ", ".join(f"{n} {k}%" for n, k in zip(BAHAN, h[1]) if k))
    else: print(f"protein {p}, energi {e}, dedak maks {d}%: tidak ada campuran yang memenuhi")`,
      keluaran: `protein 28, energi 2300, dedak maks 100%: Rp7100/kg -> bungkil kedelai 52%, jagung 12%, dedak 36%
protein 28, energi 2300, dedak maks  20%: Rp7490/kg -> bungkil kedelai 54%, jagung 26%, dedak 20%
protein 32, energi 2600, dedak maks  20%: Rp8270/kg -> bungkil kedelai 66%, jagung 32%, dedak 2%
protein 28, energi 3100, dedak maks  20%: Rp9270/kg -> tepung ikan 40%, bungkil kedelai 2%, jagung 58%`,
      catatan: 'Batas dedak menaikkan harganya, tetapi dibutuhkan karena seratnya sulit dicerna. Setiap syarat punya **harga**, dan program seperti ini menunjukkan berapa. Untuk puluhan bahan, pakai metode simpleks.'
    },
    {
      petunjuk: 'Mulai dari kerugian yang mereka takuti, bukan dari fiturnya.',
      jawab: `**Kenali dulu**: tanyakan kepada 10 peternak: "Kapan terakhir ikannya mati banyak? Ruginya berapa?" Misalkan kolam bioflok 2 × 2 m berisi 1.000 ekor, dan setiap dua tahun ada satu kematian massal senilai Rp1,5 juta. Itu Rp750 ribu per tahun.

**Harga**: harus jauh di bawah itu. Alat Rp400 ribu ditambah Rp10 ribu per bulan. Kalau biaya buatnya Rp600 ribu, alat ini **belum punya pasar** di sana. Buang yang tidak perlu: mereka mungkin hanya butuh alarm aerator mati, dan itu cukup dengan sensor arus Rp50 ribu.

**Cara bayar**: uang muka kecil, sisanya setelah panen. Atau lewat penjual pakan yang sudah mereka percayai.

**Bukti**: bukan grafik. Satu tetangga yang sudah memakainya selama dua kali panen. Mulailah dengan 5 orang, gratis satu siklus dengan syarat mau bercerita apa adanya, **termasuk yang jelek**.

**Ukuran berhasil**: berapa yang masih menyalakannya setelah tiga bulan, dan berapa yang membeli yang kedua dengan uang sendiri.`
    }
  ]
});
