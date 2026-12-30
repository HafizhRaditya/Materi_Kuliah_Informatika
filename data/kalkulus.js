/* ============================================================
   kalkulus.js — materi Kalkulus lanjutan
   (Teknik Komputer semester 3)

   Mata kuliah ini TIDAK ada di Informatika. Limit, turunan,
   integral, deret, dan turunan parsial sudah ditulis di
   matematika-dasar.js, jadi di sini hanya kelanjutannya.
   Pokok bahasannya mengikuti silabus Teknik Komputer Undip
   (2024) dan ITS (2023), dengan rujukan:

     - Kreyszig, "Advanced Engineering Mathematics"
     - Boas, "Mathematical Methods in the Physical Sciences"
     - Schey, "Div, Grad, Curl, and All That"

   Setiap rumus diuji dengan angka memakai Python biasa.
   Bagian proyek yang belum pernah dikerjakan ditulis apa adanya
   sebagai percobaan untuk catatan ini.
   ============================================================ */

TOPICS.push({
  id: 'kalkulus-kompleks',
  judul: 'Bilangan Kompleks & Rumus Euler',
  kategori: 'kalkulus',
  tag: ['bilangan kompleks', 'imajiner', 'Euler', 'bentuk polar', 'fasor', 'akar persamaan', 'De Moivre'],
  ringkas: 'Mengalikan dengan i berarti berputar 90 derajat. Begitu itu dipahami, "bilangan khayal" menjadi alat paling praktis untuk apa pun yang berputar atau bergetar.',

  fungsi: `**Menghitung putaran, getaran, dan gelombang dengan perkalian biasa, bukan dengan rumus trigonometri yang panjang.**

Terpakai di:

- **Listrik bolak-balik**: tegangan dan arus yang bergeser waktu
- **Pengolahan sinyal**: transformasi Fourier dan filter
- **Radio**: sinyal I dan Q pada QAM
- **Grafika**: memutar titik di bidang`,

  feynman: {
    inti: `Di garis bilangan, mengalikan dengan −1 berarti **berbalik arah**: berputar 180 derajat. Sekarang pertanyaan nakalnya: apa yang harus dikalikan **dua kali** supaya berbalik arah?

Setengah dari 180 derajat, yaitu berputar **90 derajat**. Tetapi berputar 90 derajat membawa kita keluar dari garis, ke arah atas. Arah atas itu diberi nama **i**.

Jadi \`i × i = −1\` bukan sulap. Itu hanya kalimat "berputar seperempat, lalu seperempat lagi, sama dengan berbalik".

Bilangan kompleks \`a + bi\` adalah titik di bidang: a ke kanan, b ke atas. Setiap titik punya **panjang** dan **sudut**. Mengalikan dua bilangan kompleks berarti: panjangnya dikalikan, sudutnya dijumlahkan.

Rumus Euler menyebutkannya dengan singkat: \`e^(iθ)\` adalah titik di lingkaran berjari-jari 1, pada sudut θ.`,
    istilah: [
      { awam: 'berputar 90 derajat', teknis: 'satuan imajiner i' },
      { awam: 'jarak titik dari pusat', teknis: 'modulus' },
      { awam: 'arah titik dari sumbu kanan', teknis: 'argumen (fase)' },
      { awam: 'cerminan terhadap sumbu datar', teknis: 'konjugat' },
      { awam: 'getaran yang ditulis sebagai satu titik', teknis: 'fasor' }
    ],
    uji: [
      'Kenapa i⁴ = 1, tanpa menghitung?',
      'Kenapa membagi dengan bilangan kompleks memakai konjugat?',
      'Kenapa akar kompleks sebuah polinom berkoefisien nyata selalu berpasangan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa berpindah antara bentuk kotak dan polar, menghitung akar, dan menjumlahkan dua gelombang tanpa rumus trigonometri.',
    alat: ['Kertas kotak', `Python (tipe \`complex\` sudah tersedia, dengan huruf \`j\`)`],
    langkah: [
      { judul: 'Gambar titiknya', isi: 'a ke kanan, b ke atas. Jangan pernah menghitung tanpa gambar.' },
      { judul: 'Cari panjang dan sudutnya', isi: `Pythagoras dan \`atan2\`, bukan \`atan\`.` },
      { judul: 'Pilih bentuknya', isi: 'Menjumlah: bentuk kotak. Mengalikan: bentuk polar.' },
      { judul: 'Periksa kuadrannya', isi: 'Sudut −1 − i adalah −135°, bukan 45°.' },
      { judul: 'Uji dengan Python', isi: `\`abs(z)\` dan \`cmath.phase(z)\`.` }
    ],
    cek: [
      'Gambarnya cocok dengan hasil hitungan',
      'Sudut dalam radian saat masuk rumus Euler',
      'Hasil fisis (tegangan, posisi) diambil bagian nyatanya'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: menjumlahkan dua gelombang dengan menjumlahkan dua titik',

  konsep: `
**Dua cara menulis titik yang sama**

| Bentuk | Tulisan | Enak untuk |
|---|---|---|
| Kotak | \`z = a + bi\` | menjumlah, mengurang |
| Polar | \`z = r·e^(iθ)\` | mengalikan, membagi, pangkat, akar |

\`r = √(a² + b²)\`, \`θ = atan2(b, a)\`, \`a = r·cos θ\`, \`b = r·sin θ\`

**Aturan hitung**

- Kali: \`r₁r₂ · e^(i(θ₁ + θ₂))\`
- Bagi: \`(r₁/r₂) · e^(i(θ₁ − θ₂))\`
- Konjugat: \`z* = a − bi\`, dan \`z·z* = r²\` (selalu nyata)
- Pangkat (De Moivre): \`zⁿ = rⁿ · e^(inθ)\`

**Rumus Euler**

\`e^(iθ) = cos θ + i·sin θ\`

Asalnya: tulis deret Taylor untuk eˣ, lalu ganti x dengan iθ. Suku genap menjadi deret cosinus, suku ganjil menjadi deret sinus. Untuk θ = π: \`e^(iπ) + 1 = 0\`.

**Akar pangkat n**: selalu ada tepat **n** buah, tersebar rata di lingkaran dengan jarak sudut 360°/n. Itulah titik-titik yang dipakai FFT.

**Fasor**: getaran \`A·cos(ωt + φ)\` adalah bayangan titik yang berputar. Karena semua getaran di satu rangkaian berputar sama cepat, cukup simpan \`A·e^(iφ)\`. Menjumlahkan dua getaran menjadi menjumlahkan dua titik.

**Teorema dasar aljabar**: polinom berderajat n selalu punya n akar di bilangan kompleks. Tidak ada persamaan yang "tidak punya jawaban" lagi.

Insinyur listrik menulis **j**, bukan i, karena i sudah dipakai untuk arus. Python mengikuti mereka.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import cmath, math

def fasor(A, derajat):
    return cmath.rect(A, math.radians(derajat))       # panjang dan sudut -> a + bi

def baca(z):
    return abs(z), math.degrees(cmath.phase(z))       # a + bi -> panjang dan sudut

total = fasor(3, 0) + fasor(4, 90)`,
      penjelasan: `
Dengan trigonometri, \`3cos(ωt) + 4cos(ωt + 90°)\` membutuhkan rumus jumlah sudut, lalu dua persamaan untuk mencari A dan φ.

Dengan fasor: titik 3 ke kanan, titik 4 ke atas, jumlahkan. Hasilnya segitiga 3-4-5 yang sudah kamu kenal: panjang **5**, sudut **53,1°**.

\`cmath.phase\` memakai \`atan2\`, yang tahu titiknya di kuadran mana. \`atan(b/a)\` biasa memberi jawaban yang sama untuk (1, 1) dan (−1, −1), padahal arahnya berlawanan.
`
    }
  ],

  kode: {
    python: String.raw`# Berputar dengan perkalian, menjumlah gelombang, akar pangkat n, dan deret Euler
import cmath
import math
print("1) Mengalikan dengan i berulang kali, mulai dari 3 + 1i")
z = 3 + 1j
for k in range(5):
    print(f"   {k} kali: {z.real:+.0f} {z.imag:+.0f}i   sudut {math.degrees(cmath.phase(z)):+7.1f} derajat")
    z *= 1j

def fasor(A, d): return cmath.rect(A, math.radians(d))
print("\n2) Beberapa sumber listrik dijumlahkan")
for nama, daftar in (("3 V 0 derajat + 4 V 90 derajat", [(3, 0), (4, 90)]), ("tiga fasa 220 V, beda 120 derajat", [(220, 0), (220, 120), (220, 240)]), ("dua sama besar, berlawanan", [(5, 30), (5, 210)])):
    t = sum(fasor(a, d) for a, d in daftar)
    w = [sum(a * math.cos(x / 500 * 2 * math.pi + math.radians(d)) for a, d in daftar) for x in range(500)]
    print(f"   {nama:<35} fasor {abs(t):6.2f} V, puncak dihitung biasa {max(w):6.2f} V")

print("\n3) Semua akar dari z^5 = 32")
for k in range(5):
    r = cmath.rect(32 ** 0.2, 2 * math.pi * k / 5)
    print(f"   {r.real:+.3f} {r.imag:+.3f}i   dipangkatkan 5 = {(r ** 5).real:.3f}")

print("\n4) Deret Taylor untuk e^(i*pi): menuju -1 sambil berputar")
s = suku = 1
for n in range(1, 16):
    suku = suku * (1j * math.pi) / n; s += suku
    if n in (1, 2, 3, 5, 8, 15): print(f"   {n:>2} suku: {s.real:+.5f} {s.imag:+.5f}i")

print("\n5) Memutar segitiga (0,0) (4,0) (4,3) sebesar 90 derajat di sekitar (4,0)")
print("   ", [(round(p.real, 6) + 0.0, round(p.imag, 6) + 0.0) for p in (((q - 4) * 1j + 4) for q in (0, 4, 4 + 3j))])`
  },

  output: `1) Mengalikan dengan i berulang kali, mulai dari 3 + 1i
   0 kali: +3 +1i   sudut   +18.4 derajat
   1 kali: -1 +3i   sudut  +108.4 derajat
   2 kali: -3 -1i   sudut  -161.6 derajat
   3 kali: +1 -3i   sudut   -71.6 derajat
   4 kali: +3 +1i   sudut   +18.4 derajat

2) Beberapa sumber listrik dijumlahkan
   3 V 0 derajat + 4 V 90 derajat      fasor   5.00 V, puncak dihitung biasa   5.00 V
   tiga fasa 220 V, beda 120 derajat   fasor   0.00 V, puncak dihitung biasa   0.00 V
   dua sama besar, berlawanan          fasor   0.00 V, puncak dihitung biasa   0.00 V

3) Semua akar dari z^5 = 32
   +2.000 +0.000i   dipangkatkan 5 = 32.000
   +0.618 +1.902i   dipangkatkan 5 = 32.000
   -1.618 +1.176i   dipangkatkan 5 = 32.000
   -1.618 -1.176i   dipangkatkan 5 = 32.000
   +0.618 -1.902i   dipangkatkan 5 = 32.000

4) Deret Taylor untuk e^(i*pi): menuju -1 sambil berputar
    1 suku: +1.00000 +3.14159i
    2 suku: -3.93480 +3.14159i
    3 suku: -3.93480 -2.02612i
    5 suku: +0.12391 +0.52404i
    8 suku: -0.97602 -0.07522i
   15 suku: -1.00000 -0.00000i

5) Memutar segitiga (0,0) (4,0) (4,3) sebesar 90 derajat di sekitar (4,0)
    [(4.0, -4.0), (4.0, 0.0), (1.0, 0.0)]`,

  proyek: [
    {
      nama: 'Aplikasi cuaca Flutter: kalau arah angin ditambahkan (percobaan untuk catatan ini)',
      isi: `Aplikasi cuacaku mengambil **kecepatan** angin dari Open-Meteo, tetapi belum mengambil arahnya. Seandainya arah itu ditambahkan dan aku ingin menampilkan rata-rata dua jam: 350° dan 10°. Keduanya hampir tepat dari utara.

Rata-rata biasa: (350 + 10)/2 = **180°**. Selatan. Tepat berlawanan dengan kenyataan.

Dengan bilangan kompleks: ubah setiap arah menjadi titik di lingkaran, jumlahkan, lalu ambil sudutnya. Hasilnya **0°**, utara. Bahkan ada bonusnya: panjang jumlahnya menunjukkan seberapa **kompak** arahnya. Kalau mendekati nol, anginnya berputar-putar dan "arah rata-rata" memang tidak punya arti.

Kesalahan yang sama mengintai jam (23.00 dan 01.00), hari dalam seminggu, dan warna di roda warna. Setiap data yang **melingkar** harus dirata-ratakan di lingkaran.`
    }
  ],

  kesalahanUmum: [
    { salah: `Memakai \`atan(b/a)\` untuk sudut.`, kenapa: 'Tidak bisa membedakan kuadran 1 dan 3.', benar: `Pakai \`atan2(b, a)\` atau \`cmath.phase\`.` },
    { salah: `Memasukkan derajat ke \`e^(iθ)\`.`, kenapa: 'Rumusnya hanya benar dalam radian.', benar: 'Kalikan π/180 dulu.' },
    { salah: 'Hanya menulis satu akar untuk z³ = 8.', kenapa: 'Ada tiga: 2 dan dua akar kompleks.', benar: 'Sebar n akar di lingkaran.' },
    { salah: 'Merata-ratakan sudut dengan rata-rata biasa.', kenapa: '359° dan 1° menjadi 180°.', benar: 'Rata-ratakan sebagai titik di lingkaran.' }
  ],

  analogi: `Bayangkan **perintah untuk robot di lapangan**.

Bilangan biasa hanya bisa berkata "maju 3" atau "mundur 3". Bilangan kompleks bisa berkata "**berputar** 90 derajat, lalu maju dua kali lebih jauh". Perintah sepanjang itu cukup ditulis \`2i\`.

Memberi dua perintah berturut-turut sama dengan mengalikannya. Karena itulah perkalian kompleks terasa rumit di atas kertas, tetapi wajar kalau dibayangkan sebagai gerakan.`,

  latihan: [
    'Hitung (2 + 3i)(1 − i) dan (2 + 3i)/(1 − i).',
    'Ubah z = −1 + i√3 ke bentuk polar, lalu hitung z⁶ tanpa mengalikan enam kali.',
    'Selesaikan z² + 2z + 5 = 0 dan gambarkan akarnya.',
    'Tulis fungsi rata-rata arah angin yang juga memberi ukuran kekompakannya, lalu uji dengan data yang berputar ke segala arah.',
    'Dua pengeras suara mengirim nada yang sama ke telingamu, tetapi salah satunya menempuh jarak 1,7 m lebih jauh. Pada frekuensi berapa suaranya saling meniadakan? (Laju suara 340 m/s.)'
  ],
  kunci: [
    {
      petunjuk: 'Kalikan silang seperti biasa, lalu i² = −1. Untuk membagi, kalikan atas dan bawah dengan konjugat.',
      jawab: `(2 + 3i)(1 − i) = 2 − 2i + 3i − 3i² = 2 + i + 3 = **5 + i**

(2 + 3i)(1 + i) / ((1 − i)(1 + i)) = (2 + 2i + 3i − 3)/2 = **−0,5 + 2,5i**`
    },
    {
      petunjuk: 'Panjangnya 2. Sudutnya di kuadran kedua.',
      jawab: `r = √(1 + 3) = 2 dan θ = atan2(√3, −1) = 120°

z = 2·e^(i·2π/3)

z⁶ = 2⁶ · e^(i·720°) = **64**. Dua putaran penuh kembali ke sumbu kanan.`
    },
    {
      petunjuk: 'Rumus kuadrat tetap berlaku, termasuk saat isi akarnya negatif.',
      jawab: `z = (−2 ± √(4 − 20))/2 = (−2 ± 4i)/2 = **−1 ± 2i**

Dua titik di kiri sumbu tegak, saling bercermin terhadap sumbu datar. Di Sistem Kendali, letak ini berarti "bergetar dengan laju 2, sambil meredam dengan laju 1".`
    },
    {
      petunjuk: 'Jumlahkan titik satuannya, lalu bagi dengan banyaknya.',
      bahasa: 'python',
      kode: `import cmath, math
def arah(daftar):
    z = sum(cmath.rect(1, math.radians(d)) for d in daftar) / len(daftar)
    return round(math.degrees(cmath.phase(z)), 6) % 360, abs(z)
for nama, d in (("hampir utara", [350, 10, 355, 5]), ("barat daya", [220, 230, 225, 240]), ("berputar", [0, 90, 180, 270]), ("campur", [10, 60, 300, 340])):
    a, k = arah(d)
    kata = "kompak" if k > 0.9 else "agak menyebar" if k > 0.5 else "tidak punya arah"
    print(f"{nama:<13} rata-rata biasa {sum(d) / len(d):6.1f}, melingkar {a:6.1f}, kekompakan {k:.2f} ({kata})")`,
      keluaran: `hampir utara  rata-rata biasa  180.0, melingkar    0.0, kekompakan 0.99 (kompak)
barat daya    rata-rata biasa  228.8, melingkar  228.7, kekompakan 0.99 (kompak)
berputar      rata-rata biasa  135.0, melingkar  129.6, kekompakan 0.00 (tidak punya arah)
campur        rata-rata biasa  177.5, melingkar  356.7, kekompakan 0.73 (agak menyebar)`,
      catatan: 'Saat kekompakannya nol, sudut yang keluar hanyalah sisa pembulatan. Fungsi yang jujur sebaiknya mengembalikan "tidak ada" pada keadaan itu.'
    },
    {
      petunjuk: 'Saling meniadakan kalau bedanya setengah gelombang.',
      jawab: `Beda jarak 1,7 m = λ/2, jadi λ = 3,4 m dan f = 340/3,4 = **100 Hz**

Juga pada 1,5 dan 2,5 gelombang: **300 Hz, 500 Hz**, dan seterusnya (kelipatan ganjil).

Dengan fasor: gelombang kedua berputar \`−2πf·Δt\`. Pada 100 Hz itu tepat −180°, sehingga kedua titiknya berlawanan dan jumlahnya nol. Gejala ini disebut *comb filter*, dan alasan kenapa letak pengeras suara di ruangan berpengaruh besar.`
    }
  ]
});

TOPICS.push({
  id: 'kalkulus-pd2',
  judul: 'Persamaan Diferensial Orde Dua & Resonansi',
  kategori: 'kalkulus',
  tag: ['persamaan diferensial', 'orde dua', 'persamaan karakteristik', 'redaman', 'resonansi', 'getaran', 'solusi homogen', 'solusi partikular'],
  ringkas: 'Pegas, ayunan, rangkaian RLC, dan jembatan yang bergoyang memakai persamaan yang sama. Tiga angka menentukan semuanya.',

  fungsi: `**Meramalkan gerak apa pun yang punya kelembaman, gaya balik, dan gesekan.**

Terpakai di:

- **Suspensi mobil dan penutup pintu**
- **Rangkaian RLC**: penala radio, filter catu daya
- **Bangunan dan jembatan** terhadap gempa dan angin
- **Animasi antarmuka**: tombol yang terasa "memegas"`,

  feynman: {
    inti: `Tarik sebuah beban yang tergantung di pegas, lalu lepaskan. Ia naik turun, makin lama makin kecil, lalu diam.

Tiga hal bekerja: **kelembaman** (malas berubah), **gaya balik** (pegas menarik ke tengah), dan **gesekan** (menghabiskan tenaga). Persamaannya hanya menjumlahkan ketiganya.

Hasilnya selalu satu dari tiga cerita:

- gesekannya kecil: **bergetar** sambil mengecil
- gesekannya besar: kembali pelan-pelan tanpa bergetar, seperti di dalam madu
- tepat di batasnya: kembali **paling cepat** tanpa melewati

Lalu kalau beban itu didorong berulang-ulang? Biasanya ia ikut bergerak sedikit. Tetapi kalau dorongannya tepat seirama dengan getaran alaminya, setiap dorongan menambah tenaga. Goyangannya menjadi sangat besar. Itulah **resonansi**, dan itu cara anak kecil mengayun ayunan tinggi-tinggi.`,
    istilah: [
      { awam: 'getaran kalau tidak diganggu', teknis: 'frekuensi alami' },
      { awam: 'gesekan dibanding batas bergetar', teknis: 'rasio redaman (ζ)' },
      { awam: 'irama dorongan tepat sama', teknis: 'resonansi' },
      { awam: 'bagian yang hilang sendiri', teknis: 'solusi homogen' },
      { awam: 'bagian yang mengikuti dorongan', teknis: 'solusi partikular' }
    ],
    uji: [
      'Kenapa persamaan orde dua butuh **dua** syarat awal?',
      'Kenapa penutup pintu yang baik diatur di dekat redaman kritis?',
      'Apa yang membatasi besarnya goyangan saat resonansi?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyelesaikan persamaan orde dua dengan tangan, mengenali jenis gerakannya dari tiga angka, dan memeriksanya dengan simulasi.',
    alat: ['Pegas atau karet dan beban', 'Ponsel untuk merekam', 'Python'],
    langkah: [
      { judul: 'Tulis persamaannya', isi: 'm·x″ + c·x′ + k·x = gaya luar.' },
      { judul: 'Selesaikan persamaan karakteristiknya', isi: 'm·r² + c·r + k = 0.' },
      { judul: 'Baca akarnya', isi: 'Dua nyata, kembar, atau pasangan kompleks.' },
      { judul: 'Pakai syarat awal', isi: 'Posisi dan kecepatan saat t = 0 menentukan dua tetapan.' },
      { judul: 'Bandingkan dengan benda aslinya', isi: 'Rekam ayunan, hitung waktu satu getaran dan rasio puncak berurutan.' }
    ],
    cek: [
      'Substitusikan jawabannya kembali ke persamaan awal',
      'Satuan ketiga sukunya sama (newton)',
      'Goyangan resonansi diperiksa terhadap batas kekuatan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: tiga gerakan dari satu fungsi',

  konsep: `
**Bentuk umum**

\`m·x″ + c·x′ + k·x = F(t)\`

| Benda | m | c | k |
|---|---|---|---|
| Pegas | massa | gesekan | kekakuan |
| RLC seri | L | R | 1/C |
| Bandul kecil | 1 | gesekan | g/panjang |

**Dua angka yang mewakili semuanya**

\`ω₀ = √(k/m)\` (laju getar alami) dan \`ζ = c / (2√(km))\` (rasio redaman)

**Cobalah x = e^(rt)**. Setiap turunan hanya mengalikan dengan r, sehingga persamaannya menjadi persamaan kuadrat biasa: \`r = −ζω₀ ± ω₀√(ζ² − 1)\`

| ζ | Akar | Gerak | Solusi |
|---|---|---|---|
| ζ < 1 | kompleks | bergetar, mengecil | \`e^(−ζω₀t)(A cos ω_d t + B sin ω_d t)\` |
| ζ = 1 | kembar | tercepat tanpa lewat | \`(A + Bt)e^(−ω₀t)\` |
| ζ > 1 | dua nyata | lambat | \`A e^(r₁t) + B e^(r₂t)\` |

dengan \`ω_d = ω₀√(1 − ζ²)\`.

**Kalau ada dorongan**: jawabannya **homogen + partikular**. Bagian homogen menghilang. Bagian partikular bertahan. Tebak bentuk yang sama dengan dorongannya:

| F(t) | Tebakan |
|---|---|
| tetapan | tetapan |
| e^(at) | C·e^(at) |
| cos ωt | C cos ωt + D sin ωt |
| polinom | polinom berderajat sama |

Kalau tebakannya sudah menjadi solusi homogen, kalikan dengan t.

**Besar goyangan terhadap irama dorongan**

\`|X| = (F/k) / √((1 − r²)² + (2ζr)²)\`, dengan r = ω/ω₀

Di r = 1 nilainya \`1/(2ζ)\`. Dengan ζ = 0,02, goyangannya **25 kali** lebih besar daripada kalau didorong diam-diam.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import cmath

def gerak(m, c, k, x0, v0):
    akar = cmath.sqrt(c * c - 4 * m * k)               # boleh negatif: hasilnya kompleks
    r1, r2 = (-c + akar) / (2 * m), (-c - akar) / (2 * m)
    if abs(r1 - r2) < 1e-9:                             # kembar: butuh bentuk khusus
        return lambda t: ((x0 + (v0 - r1 * x0) * t) * cmath.exp(r1 * t)).real
    A = (v0 - r2 * x0) / (r1 - r2)                      # dari x(0) dan x'(0)
    B = x0 - A
    return lambda t: (A * cmath.exp(r1 * t) + B * cmath.exp(r2 * t)).real`,
      penjelasan: `
Dengan bilangan nyata, kamu butuh tiga rumus dan tiga cabang \`if\`. Dengan bilangan kompleks, kasus "bergetar" dan "lambat" ternyata **rumus yang sama**.

Saat akarnya kompleks, A dan B juga kompleks dan saling berpasangan. Jumlah keduanya selalu nyata, dan \`.real\` hanya membuang sisa pembulatan sebesar 1e-17.

Hanya kasus kembar yang perlu penanganan sendiri, karena r1 − r2 = 0 akan membuat pembagian dengan nol.
`
    }
  ],

  kode: {
    python: String.raw`# Tiga jenis redaman, resonansi, dan jembatan yang diinjak seirama
import cmath
import math
def gerak(m, c, k, x0, v0):
    a = cmath.sqrt(c * c - 4 * m * k)
    r1, r2 = (-c + a) / (2 * m), (-c - a) / (2 * m)
    if abs(r1 - r2) < 1e-9: return lambda t: ((x0 + (v0 - r1 * x0) * t) * cmath.exp(r1 * t)).real
    A = (v0 - r2 * x0) / (r1 - r2); B = x0 - A
    return lambda t: (A * cmath.exp(r1 * t) + B * cmath.exp(r2 * t)).real
print("1) Pintu ditarik 1 satuan lalu dilepas (m = 1, k = 4)")
print("   redaman     0,5 s   1 s     2 s     4 s     masuk 2% untuk selamanya")
for nama, c in (("0,2 lemah", 0.8), ("0,7 sedang", 2.8), ("1,0 kritis", 4.0), ("3,0 berat", 12.0)):
    x = gerak(1, c, 4, 1, 0)
    akhir = max(i / 100 for i in range(2000) if abs(x(i / 100)) > 0.02)
    print(f"   {nama:<11}" + "".join(f"{x(t):+.3f}  " for t in (0.5, 1, 2, 4)) + f"  {akhir:.1f} s")

print("\n2) Diperiksa dengan simulasi langkah kecil (redaman 0,2)")
x, v, h = 1.0, 0.0, 0.0001
for _ in range(20000): v += (-0.8 * v - 4 * x) * h; x += v * h
print(f"   rumus {gerak(1, 0.8, 4, 1, 0)(2):+.5f}   simulasi {x:+.5f}")

print("\n3) Berapa kali lipat goyangan kalau didorong dengan irama berbeda?")
for z in (0.02, 0.1, 0.5):
    print(f"   redaman {z:<4}: " + "  ".join(f"r={r}: {1 / math.hypot(1 - r * r, 2 * z * r):5.1f}x" for r in (0.5, 0.9, 1, 1.1, 2)))

print("\n4) Jembatan 2 Hz, orang berjalan: goyangan (mm) seiring waktu")
def jembatan(f, z=0.01, f0=2.0, amp=0.5):
    w0, w = 2 * math.pi * f0, 2 * math.pi * f; x = v = 0.0; h = 0.001; puncak = {}
    for i in range(60000):
        v += (amp * w0 * w0 * math.cos(w * i * h) - 2 * z * w0 * v - w0 * w0 * x) * h; x += v * h
        d = i // 1000; puncak[d] = max(puncak.get(d, 0), abs(x))
    return [puncak[d] for d in (1, 5, 15, 59)]
for f in (1.6, 1.9, 2.0): print(f"   langkah {f} Hz: " + "  ".join(f"{v:6.1f}" for v in jembatan(f)) + "   (detik 1, 5, 15, 59)")

r = 1 / (2 * 0.01)
print(f"\n5) Batasnya: 1/(2 x redaman) = {r:.0f} kali, jadi {0.5 * r:.0f} mm. Menaikkan redaman ke 0,05 menurunkannya ke {0.5 / 0.1:.0f} mm.")`
  },

  output: `1) Pintu ditarik 1 satuan lalu dilepas (m = 1, k = 4)
   redaman     0,5 s   1 s     2 s     4 s     masuk 2% untuk selamanya
   0,2 lemah  +0.595  -0.127  -0.385  +0.044    9.8 s
   0,7 sedang +0.694  +0.274  -0.042  +0.001    3.0 s
   1,0 kritis +0.736  +0.406  +0.092  +0.003    2.9 s
   3,0 berat  +0.868  +0.731  +0.519  +0.261    11.5 s

2) Diperiksa dengan simulasi langkah kecil (redaman 0,2)
   rumus -0.38454   simulasi -0.38448

3) Berapa kali lipat goyangan kalau didorong dengan irama berbeda?
   redaman 0.02: r=0.5:   1.3x  r=0.9:   5.2x  r=1:  25.0x  r=1.1:   4.7x  r=2:   0.3x
   redaman 0.1 : r=0.5:   1.3x  r=0.9:   3.8x  r=1:   5.0x  r=1.1:   3.3x  r=2:   0.3x
   redaman 0.5 : r=0.5:   1.1x  r=0.9:   1.1x  r=1:   1.0x  r=1.1:   0.9x  r=2:   0.3x

4) Jembatan 2 Hz, orang berjalan: goyangan (mm) seiring waktu
   langkah 1.6 Hz:    2.6     1.9     1.5     1.4   (detik 1, 5, 15, 59)
   langkah 1.9 Hz:    5.2     7.7     5.8     5.0   (detik 1, 5, 15, 59)
   langkah 2.0 Hz:    5.3    13.1    21.6    25.0   (detik 1, 5, 15, 59)

5) Batasnya: 1/(2 x redaman) = 50 kali, jadi 25 mm. Menaikkan redaman ke 0,05 menurunkannya ke 5 mm.`,

  proyek: [
    {
      nama: 'Tombol yang terasa memegas (redesain IMK, percobaan untuk catatan ini)',
      isi: `Di tugas redesain untuk Interaksi Manusia dan Komputer, aku memakai tombol berukuran 44 × 44 piksel. Kalau tombol itu ditekan dan membal kembali, animasinya biasanya ditulis sebagai kurva Bézier yang dicocokkan dengan mata.

Banyak pustaka antarmuka modern, termasuk milik Android dan iOS, memakai cara lain: animasi **pegas** dengan dua angka, kekakuan dan redaman. Itu persis persamaan di halaman ini. Redaman 1 berarti kembali tanpa membal. Redaman 0,6 memberi satu pantulan kecil yang terasa hidup. Redaman 0,2 membuat tombolnya bergoyang seperti agar-agar.

Keunggulannya baru terasa saat tombolnya **ditekan lagi di tengah animasi**. Kurva Bézier harus mulai dari awal dan terlihat melompat. Pegas cukup meneruskan dari posisi dan **kecepatan** saat itu, karena memang hanya dua syarat awal itulah yang dibutuhkan persamaan orde dua.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Hanya memakai satu syarat awal.', kenapa: 'Orde dua punya dua tetapan.', benar: 'Butuh posisi **dan** kecepatan.' },
    { salah: 'Lupa mengalikan t saat tebakannya sama dengan solusi homogen.', kenapa: 'Semua tetapannya hilang dan muncul 0 = F.', benar: 'Kalikan tebakannya dengan t.' },
    { salah: 'Mengira resonansi tanpa redaman langsung menjadi tak hingga.', kenapa: 'Ia tumbuh **lurus** terhadap waktu, dan perlu waktu untuk menjadi besar.', benar: 'Hitung berapa getaran sampai batas kekuatan.' },
    { salah: 'Mencari frekuensi puncak tepat di ω₀ untuk redaman besar.', kenapa: 'Puncaknya bergeser ke ω₀√(1 − 2ζ²).', benar: 'Di atas ζ = 0,707 bahkan tidak ada puncaknya.' }
  ],

  analogi: `Bayangkan **mengayun adik di taman**.

Kalau kamu mendorong asal-asalan, kadang dorongannya membantu, kadang malah melawan. Ayunannya tidak pernah tinggi.

Kalau kamu mendorong **tepat** setiap kali ayunannya berbalik, dorongan selemah apa pun terus terkumpul. Yang menghentikannya hanya gesekan: pada suatu ketinggian, tenaga yang hilang setiap ayunan sama dengan tenaga dorongannya.

Prajurit yang menyeberangi jembatan diperintahkan **berhenti berbaris seirama** karena alasan yang sama.`,

  latihan: [
    'Selesaikan x″ + 5x′ + 6x = 0 dengan x(0) = 1 dan x′(0) = 0.',
    'Selesaikan x″ + 9x = 0 dengan x(0) = 2 dan x′(0) = 3. Berapa amplitudonya?',
    'Beban 2 kg di pegas 200 N/m. Berapa frekuensi alaminya, dan berapa c agar redamannya kritis?',
    'Tulis program yang memperkirakan redaman dari puncak-puncak getaran yang direkam.',
    'Mesin cuci bergetar hebat sebentar saat mulai memeras, lalu tenang lagi di putaran tinggi. Jelaskan, dan sebutkan dua cara menguranginya.'
  ],
  kunci: [
    {
      petunjuk: 'Akar dari r² + 5r + 6 = 0.',
      jawab: `r = −2 dan −3. x = A·e^(−2t) + B·e^(−3t)

A + B = 1 dan −2A − 3B = 0. Jadi A = 3, B = −2

**x = 3e^(−2t) − 2e^(−3t)**

Periksa: x(0) = 1 ✓ dan x′(0) = −6 + 6 = 0 ✓`
    },
    {
      petunjuk: 'Akarnya ±3i.',
      jawab: `x = A cos 3t + B sin 3t. A = 2, 3B = 3 sehingga B = 1

**x = 2 cos 3t + sin 3t**

Amplitudo: √(4 + 1) = **2,24**. Tanpa redaman, nilainya tidak pernah mengecil.`
    },
    {
      petunjuk: 'ω₀ = √(k/m) dan c = 2√(km).',
      jawab: `ω₀ = √100 = 10 rad/s, jadi f = 10/2π = **1,59 Hz**

c = 2√(200 × 2) = **40 N·s/m**`
    },
    {
      petunjuk: 'Perbandingan dua puncak berurutan selalu sama. Ambil logaritmanya.',
      bahasa: 'python',
      kode: `import math, random
random.seed(8)
def rekam(z, f=1.6, n=12, derau=0.004):
    w = 2 * math.pi * f; wd = w * math.sqrt(1 - z * z)
    return [math.exp(-z * w * k * 2 * math.pi / wd) + random.gauss(0, derau) for k in range(n)]
def redaman(puncak):
    p = [x for x in puncak if x > 0.03]                  # di bawah ini hanya derau
    n = len(p)
    y = [math.log(x) for x in p]
    m = (n - 1) / 2; r = sum(y) / n
    d = -sum((k - m) * (v - r) for k, v in enumerate(y)) / sum((k - m) ** 2 for k in range(n))
    return d / math.hypot(2 * math.pi, d), n
for asli in (0.01, 0.05, 0.15):
    z, n = redaman(rekam(asli))
    print(f"redaman asli {asli:.3f}, diperkirakan {z:.3f} dari {n} puncak")`,
      keluaran: `redaman asli 0.010, diperkirakan 0.010 dari 12 puncak
redaman asli 0.050, diperkirakan 0.048 dari 12 puncak
redaman asli 0.150, diperkirakan 0.148 dari 4 puncak`,
      catatan: 'Logaritma mengubah kurva yang mengecil menjadi garis lurus, dan kemiringannya adalah redamannya. Memakai semua puncak lebih tahan derau daripada hanya memakai dua puncak pertama.'
    },
    {
      petunjuk: 'Dorongannya datang dari cucian yang tidak rata, dan iramanya naik dari nol.',
      jawab: `Drum yang digantung pegas punya frekuensi alami, biasanya di bawah 10 Hz. Saat putarannya naik, iramanya **melewati** frekuensi itu: resonansi sebentar. Di atasnya, r jauh lebih besar dari 1, dan rumus goyangannya mengecil.

Cara menguranginya:

1. **Lewati dengan cepat**: motor menambah kecepatan segera di daerah itu, supaya goyangannya tidak sempat tumbuh
2. **Tambah redaman**: peredam gesek di kaki drum
3. **Kurangi dorongannya**: putar pelan dulu supaya cuciannya merata

Mesin cuci modern juga mengukur goyangannya lebih dulu, dan mengulang perataan kalau terlalu besar.`
    }
  ]
});

TOPICS.push({
  id: 'kalkulus-laplace',
  judul: 'Transformasi Laplace untuk Persamaan Diferensial',
  kategori: 'kalkulus',
  tag: ['transformasi Laplace', 'invers Laplace', 'pecahan parsial', 'fungsi tangga', 'impuls', 'konvolusi', 'nilai awal'],
  ringkas: 'Mengubah persamaan diferensial menjadi aljabar biasa, selesaikan, lalu kembalikan. Seperti logaritma yang mengubah perkalian menjadi penjumlahan.',

  fungsi: `**Menyelesaikan persamaan diferensial yang masukannya mendadak: saklar ditutup, palu dipukul, paket datang.**

Terpakai di:

- **Rangkaian listrik** saat saklar berubah
- **Sistem Kendali**: fungsi alih seluruhnya berdiri di atasnya
- **Teori antrean**: distribusi waktu tunggu
- **Penurunan rumus filter**`,

  feynman: {
    inti: `Dulu, sebelum ada kalkulator, mengalikan 4.827 × 3.916 sangat melelahkan. Orang memakai tabel logaritma: ubah kedua bilangan ke logaritma, **jumlahkan**, lalu ubah kembali. Perkalian yang susah menjadi penjumlahan yang mudah.

Laplace melakukan hal yang sama untuk persamaan diferensial. **Turunan** di dunia waktu menjadi **perkalian dengan s** di dunia Laplace. Persamaan diferensial menjadi persamaan biasa yang bisa diselesaikan anak SMP. Sesudah itu, ubah kembali memakai tabel.

Bonusnya: syarat awal langsung masuk ke dalam hitungan. Tidak perlu mencari tetapan A dan B di akhir.

Dan masukan yang patah-patah, seperti saklar yang dinyalakan pada detik ke-3, bisa ditulis dengan satu rumus.`,
    istilah: [
      { awam: 'dunia tempat turunan menjadi perkalian', teknis: 'domain s' },
      { awam: 'kembali ke dunia waktu', teknis: 'invers Laplace' },
      { awam: 'memecah pecahan besar menjadi pecahan kecil', teknis: 'pecahan parsial' },
      { awam: 'saklar yang ditutup pada saat tertentu', teknis: 'fungsi tangga satuan' },
      { awam: 'pukulan yang sangat singkat', teknis: 'impuls (delta Dirac)' }
    ],
    uji: [
      'Kenapa L{f′} memuat f(0)?',
      'Apa beda isi Laplace dan Fourier?',
      'Kenapa mengalikan di domain s **bukan** berarti mengalikan di domain waktu?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyelesaikan persamaan diferensial dengan tabel Laplace, termasuk yang masukannya terlambat, dan memeriksa hasilnya dengan angka.',
    alat: ['Satu lembar tabel Laplace', 'Kertas', 'Python untuk pemeriksaan'],
    langkah: [
      { judul: 'Ubah setiap suku', isi: 'Pakai tabel, dan masukkan syarat awalnya.' },
      { judul: 'Kumpulkan X(s)', isi: 'Aljabar biasa.' },
      { judul: 'Pecah menjadi pecahan parsial', isi: 'Tutup faktor penyebutnya, lalu masukkan akarnya.' },
      { judul: 'Kembalikan dengan tabel', isi: 'Setiap pecahan kecil punya pasangan.' },
      { judul: 'Periksa tiga hal', isi: 'Nilai saat t = 0, nilai saat t → ∞, dan substitusi ke persamaannya.' }
    ],
    cek: [
      'Teorema nilai awal dan akhir cocok',
      'Masukan yang terlambat memakai u(t − a) di hasil akhirnya',
      'Bagian yang tumbuh (akar di kanan) dicurigai, bukan diabaikan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: pecahan parsial dengan menutup satu faktor',

  konsep: `
**Definisi**: \`F(s) = ∫₀^∞ f(t)·e^(−st) dt\`

Artinya: "seberapa mirip f dengan peluruhan e^(−st)?"

**Tabel yang cukup untuk hampir semua soal**

| f(t) | F(s) |
|---|---|
| 1 | 1/s |
| t | 1/s² |
| tⁿ | n!/s^(n+1) |
| e^(−at) | 1/(s + a) |
| sin ωt | ω/(s² + ω²) |
| cos ωt | s/(s² + ω²) |
| δ(t) (impuls) | 1 |

**Aturan**

| Di waktu | Di s |
|---|---|
| f′ | sF − f(0) |
| f″ | s²F − s·f(0) − f′(0) |
| ∫f | F/s |
| e^(−at)·f(t) | F(s + a) |
| f(t − a)·u(t − a) | e^(−as)·F(s) |
| t·f(t) | −F′(s) |
| f ∗ g (konvolusi) | F·G |

**Pecahan parsial**

- Akar berbeda: \`A/(s + a) + B/(s + b)\`. Tutup faktornya, masukkan akarnya
- Akar kembar: \`A/(s + a) + B/(s + a)²\`
- Kuadrat: lengkapi kuadratnya, lalu cocokkan ke sin dan cos

**Dua teorema pemeriksa**

- Nilai awal: \`f(0⁺) = lim s·F(s)\` untuk s → ∞
- Nilai akhir: \`f(∞) = lim s·F(s)\` untuk s → 0, **hanya kalau** semua akarnya di kiri

**Hubungan dengan Fourier**: ganti s dengan iω. Fourier menanyakan "seberapa mirip dengan getaran tetap?", sedangkan Laplace juga mengizinkan getaran yang mengecil atau membesar. Untuk pembahasannya dalam mesin nyata, lihat Fungsi Alih di Sistem Kendali.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def residu(atas, akar):
    """atas: fungsi pembilang. akar: penyebut (s - p1)(s - p2)..., semuanya berbeda."""
    h = []
    for p in akar:
        bawah = 1
        for q in akar:
            if q != p: bawah *= p - q                 # semua faktor KECUALI yang ditutup
        h.append(atas(p) / bawah)
    return h                                            # x(t) = jumlah A * e^(p t)`,
      penjelasan: `
Cara tangannya: untuk mencari A di \`A/(s + 2)\`, **tutup** faktor (s + 2) dengan jari, lalu masukkan s = −2 ke semua yang tersisa. Fungsi di atas melakukan persis itu.

Kenapa boleh? Kalikan kedua sisi dengan (s + 2), lalu biarkan s menuju −2. Semua suku lain mengandung faktor nol, dan hanya A yang selamat.

\`akar\` boleh kompleks. Hasilnya otomatis menjadi sinus dan cosinus begitu bagian nyatanya diambil. Akar kembar tidak bisa memakai fungsi ini, karena \`p - q\` menjadi nol.
`
    }
  ],

  kode: {
    python: String.raw`# Laplace dihitung dengan angka, PD diselesaikan dengan pecahan parsial, masukan terlambat, dan konvolusi
import cmath
import math
def L(f, s, T=60.0, n=60000):                        # integral Simpson
    h = T / n
    return h / 3 * sum((1 if i in (0, n) else 4 if i % 2 else 2) * f(i * h) * math.exp(-s * i * h) for i in range(n + 1))
print("1) Tabel diperiksa dengan integral sungguhan di s = 1,5")
for nama, f, F in (("1", lambda t: 1, 1 / 1.5), ("t", lambda t: t, 1 / 1.5 ** 2), ("e^-2t", lambda t: math.exp(-2 * t), 1 / 3.5), ("sin 3t", lambda t: math.sin(3 * t), 3 / (1.5 ** 2 + 9))):
    print(f"   {nama:<7} integral {L(f, 1.5):.6f}   tabel {F:.6f}")

def residu(atas, akar):
    h = []
    for p in akar:
        b = 1
        for q in akar:
            if q != p: b *= p - q
        h.append(atas(p) / b)
    return h
print("\n2) x'' + 3x' + 2x = 4, x(0) = 0, x'(0) = 1")
akar = [0, -1, -2]                                   # X = (s + 4) / (s (s + 1)(s + 2))
A = residu(lambda s: s + 4, akar)
print("   x(t) =", " ".join(f"{a:+.0f}e^({p}t)" for a, p in zip(A, akar)))
x, v, h = 0.0, 1.0, 1e-4
for _ in range(15000): x, v = x + v * h, v + (4 - 3 * v - 2 * x) * h
print(f"   pada t = 1,5: rumus {sum(a * math.exp(p * 1.5) for a, p in zip(A, akar)):.4f}, simulasi {x:.4f}")

print("\n3) Akar kompleks: x'' + 2x' + 10x = 0, x(0) = 1, x'(0) = 0")
p = [-1 + 3j, -1 - 3j]; R = residu(lambda s: s + 2, p)
for t in (0, 0.5, 1, 2):
    z = sum(r * cmath.exp(q * t) for r, q in zip(R, p))
    print(f"   t={t:<4} Laplace {z.real:+.5f}   e^-t(cos 3t + sin 3t / 3) {math.exp(-t) * (math.cos(3 * t) + math.sin(3 * t) / 3):+.5f}")

print("\n4) Lampu RC (RC = 1 s): saklar ON di detik 1, OFF di detik 3")
u = lambda t: 1.0 if t >= 0 else 0.0
g = lambda t: 1 - math.exp(-t)
print("   " + "  ".join(f"t={t}: {g(t - 1) * u(t - 1) - g(t - 3) * u(t - 3):.3f}" for t in (0.5, 1, 2, 3, 4, 6)))

print("\n5) Konvolusi: e^-t dengan e^-2t, seharusnya e^-t - e^-2t")
for t in (0.5, 1, 2):
    n = 2000; h = t / n
    k = h * sum(math.exp(-(i + 0.5) * h) * math.exp(-2 * (t - (i + 0.5) * h)) for i in range(n))
    print(f"   t={t}: integral {k:.6f}   rumus {math.exp(-t) - math.exp(-2 * t):.6f}")`
  },

  output: `1) Tabel diperiksa dengan integral sungguhan di s = 1,5
   1       integral 0.666667   tabel 0.666667
   t       integral 0.444444   tabel 0.444444
   e^-2t   integral 0.285714   tabel 0.285714
   sin 3t  integral 0.266667   tabel 0.266667

2) x'' + 3x' + 2x = 4, x(0) = 0, x'(0) = 1
   x(t) = +2e^(0t) -3e^(-1t) +1e^(-2t)
   pada t = 1,5: rumus 1.3804, simulasi 1.3804

3) Akar kompleks: x'' + 2x' + 10x = 0, x(0) = 1, x'(0) = 0
   t=0    Laplace +1.00000   e^-t(cos 3t + sin 3t / 3) +1.00000
   t=0.5  Laplace +0.24457   e^-t(cos 3t + sin 3t / 3) +0.24457
   t=1    Laplace -0.34689   e^-t(cos 3t + sin 3t / 3) -0.34689
   t=2    Laplace +0.11734   e^-t(cos 3t + sin 3t / 3) +0.11734

4) Lampu RC (RC = 1 s): saklar ON di detik 1, OFF di detik 3
   t=0.5: 0.000  t=1: 0.000  t=2: 0.632  t=3: 0.865  t=4: 0.318  t=6: 0.043

5) Konvolusi: e^-t dengan e^-2t, seharusnya e^-t - e^-2t
   t=0.5: integral 0.238651   rumus 0.238651
   t=1: integral 0.232544   rumus 0.232544
   t=2: integral 0.117020   rumus 0.117020`,

  proyek: [
    {
      nama: 'Suhu GPU saat beban mulai dan berhenti (rekaman laptop, Oktober 2026)',
      isi: `Rekaman dari skrip pemantau laptopku menunjukkan suhu GPU naik dari **57 ke 86 °C** saat beban 40 W mulai, dan cocok dengan satu tetapan waktu **86 detik**. Itu persamaan orde satu: \`86·T′ + T = suhu akhir\`.

Dengan Laplace, pertanyaan "bagaimana kalau bebannya hanya **dua menit** lalu berhenti?" tidak perlu diselesaikan dua kali. Masukannya ditulis sebagai satu kalimat: *nyala di 0, dikurangi nyala di 120*. Jawabannya pun satu kalimat: \`29·g(t) − 29·g(t − 120)·u(t − 120)\`, dengan g(t) = 1 − e^(−t/86).

Hasilnya: setelah dua menit suhunya baru naik sekitar **21,8°**, belum sampai puncaknya, lalu turun lagi. Itu sebabnya permainan yang bebannya berselang-seling tidak sepanas uji beban terus-menerus, walaupun daya puncaknya sama.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menulis L{f·g} = F·G.', kenapa: 'Yang benar untuk **konvolusi**, bukan perkalian.', benar: 'Perkalian biasa di waktu tidak punya aturan sesederhana itu.' },
    { salah: 'Memakai teorema nilai akhir pada sistem yang tidak stabil.', kenapa: 'Hasilnya angka yang tampak masuk akal, padahal fungsinya meledak.', benar: 'Periksa letak akarnya dulu.' },
    { salah: 'Lupa u(t − a) pada masukan yang terlambat.', kenapa: 'Hasilnya sudah bergerak sebelum masukannya datang.', benar: 'Setiap e^(−as) selalu berpasangan dengan u(t − a).' },
    { salah: 'Menghilangkan syarat awal.', kenapa: 'Benar hanya kalau semuanya mulai dari nol.', benar: `Tulis \`sF − f(0)\` lengkap.` }
  ],

  analogi: `Bayangkan **menerjemahkan teka-teki ke bahasa lain** karena di bahasa itu jawabannya langsung terlihat.

Dalam bahasa waktu, teka-tekinya berbunyi: "Bilangan apa yang kecepatannya ditambah dirinya sendiri selalu lima?" Membingungkan.

Dalam bahasa Laplace: "\`s·X + X = 5/s\`. Berapa X?" Bagi saja.

Setelah ketemu, buka kamus (tabel) dan terjemahkan kembali. Kamusnya hanya satu halaman.`,

  latihan: [
    'Cari Laplace dari 3 − 2e^(−4t) + 5 sin 2t.',
    'Cari inversnya: (2s + 7)/(s² + 5s + 6).',
    'Selesaikan y′ + 4y = 8, y(0) = 5 dengan Laplace. Periksa nilai awal dan akhirnya.',
    'Tulis program yang menghitung invers Laplace dengan angka (cara Talbot atau Stehfest), lalu uji dengan pasangan yang kamu ketahui.',
    'Dosis obat 1 satuan disuntikkan setiap 6 jam, dan tubuh membuangnya dengan laju e^(−0,2t). Dengan gagasan impuls dan keterlambatan, tulis kadarnya dan hitung kadar puncaknya setelah lama sekali.'
  ],
  kunci: [
    {
      petunjuk: 'Setiap suku dari tabel, lalu jumlahkan.',
      jawab: '**3/s − 2/(s + 4) + 10/(s² + 4)**'
    },
    {
      petunjuk: 'Penyebutnya (s + 2)(s + 3). Tutup satu per satu.',
      jawab: `s = −2: (−4 + 7)/(1) = 3. s = −3: (−6 + 7)/(−1) = −1

**3e^(−2t) − e^(−3t)**

Periksa dengan nilai awal: lim s·F(s) = 2, dan 3 − 1 = 2 ✓`
    },
    {
      petunjuk: 'sY − 5 + 4Y = 8/s.',
      jawab: `Y = (5s + 8)/(s(s + 4))

s = 0: 8/4 = 2. s = −4: (−20 + 8)/(−4) = 3

**y = 2 + 3e^(−4t)**

Awal: 2 + 3 = 5 ✓. Akhir: s·Y saat s → 0 = 8/4 = 2 ✓`
    },
    {
      petunjuk: 'Cara Stehfest hanya membutuhkan nilai F di s nyata.',
      bahasa: 'python',
      kode: `import math
from fractions import Fraction
def bobot(N):
    h = []
    for i in range(1, N + 1):
        s = Fraction(0)
        for k in range((i + 1) // 2, min(i, N // 2) + 1):
            s += Fraction(k ** (N // 2) * math.factorial(2 * k), math.factorial(N // 2 - k) * math.factorial(k) * math.factorial(k - 1) * math.factorial(i - k) * math.factorial(2 * k - i))
        h.append(float((-1) ** (i + N // 2) * s))
    return h
V = bobot(12)
def balik(F, t):
    a = math.log(2) / t
    return a * sum(v * F((i + 1) * a) for i, v in enumerate(V))
uji = [("e^-2t", lambda s: 1 / (s + 2), lambda t: math.exp(-2 * t)),
       ("t^2", lambda s: 2 / s ** 3, lambda t: t * t),
       ("1 - e^-t", lambda s: 1 / (s * (s + 1)), lambda t: 1 - math.exp(-t)),
       ("sin 3t", lambda s: 3 / (s * s + 9), lambda t: math.sin(3 * t))]
for nama, F, f in uji:
    print(f"{nama:<9}" + "  ".join(f"t={t}: {balik(F, t):+.4f} ({f(t):+.4f})" for t in (0.5, 1, 3)))`,
      keluaran: `e^-2t    t=0.5: +0.3679 (+0.3679)  t=1: +0.1354 (+0.1353)  t=3: +0.0023 (+0.0025)
t^2      t=0.5: +0.2500 (+0.2500)  t=1: +1.0000 (+1.0000)  t=3: +8.9996 (+9.0000)
1 - e^-t t=0.5: +0.3935 (+0.3935)  t=1: +0.6321 (+0.6321)  t=3: +0.9501 (+0.9502)
sin 3t   t=0.5: +0.9981 (+0.9975)  t=1: +0.0320 (+0.1411)  t=3: +0.1327 (+0.4121)`,
      catatan: 'Bagus untuk fungsi yang mulus. Untuk sin 3t hasilnya sudah meleset jauh di t = 1 dan t = 3. Cara Stehfest tidak cocok untuk getaran. Untuk itu dipakai cara Talbot, yang mengambil nilai F di bidang kompleks. Selalu uji cara angka dengan jawaban yang sudah kamu ketahui.'
    },
    {
      petunjuk: 'Setiap suntikan adalah impuls yang terlambat.',
      jawab: `Kadar = Σ e^(−0,2(t − 6k))·u(t − 6k) untuk k = 0, 1, 2, …

Tepat setelah suntikan ke-n, semua sisa suntikan sebelumnya membentuk deret geometri dengan rasio e^(−1,2) = 0,301:

puncak = 1/(1 − 0,301) = **1,43 satuan**

Terendah, tepat sebelum suntikan berikutnya: 1,43 × 0,301 = **0,43 satuan**

Kadarnya sudah 97% dari keadaan tetap setelah tiga suntikan. Dokter kadang memberi dosis pertama yang lebih besar (1,43) supaya langsung sampai.`
    }
  ]
});

TOPICS.push({
  id: 'kalkulus-fourier',
  judul: 'Deret Fourier: Menyusun Bentuk Gelombang',
  kategori: 'kalkulus',
  tag: ['deret Fourier', 'harmonik', 'koefisien', 'gelombang kotak', 'Gibbs', 'Parseval', 'THD', 'fungsi periodik'],
  ringkas: 'Bentuk apa pun yang berulang, kotak, gigi gergaji, atau detak jantung, adalah jumlah gelombang sinus. Fourier memberi resepnya.',

  fungsi: `**Memecah sinyal yang berulang menjadi nada-nada murni, supaya bisa dihitung, disaring, dan dimampatkan satu per satu.**

Terpakai di:

- **Listrik**: harmonisa yang memanaskan kabel netral
- **Suara**: kenapa piano dan suling berbeda walaupun nadanya sama
- **Rangkaian digital**: kenapa sinyal 10 MHz butuh kabel yang meloloskan 50 MHz
- **Pemampatan** gambar dan suara`,

  feynman: {
    inti: `Kocok telur, tepung, dan gula menjadi adonan. Bisakah kamu memisahkannya lagi? Tidak. Tetapi untuk gelombang, **bisa**.

Fourier berkata: setiap bentuk yang berulang adalah campuran sinus dengan kecepatan 1×, 2×, 3×, dan seterusnya. Tinggal cari **berapa sendok** untuk masing-masing.

Cara mencarinya cerdik. Kalikan bentuk itu dengan sinus 3×, lalu ambil rata-ratanya. Semua bahan lain rata-ratanya **nol**, karena sinus dengan kecepatan berbeda saling menghapus. Yang tersisa hanya jumlah bahan 3×.

Gelombang kotak misalnya: 1 sendok nada dasar, 1/3 sendok nada ketiga, 1/5 sendok nada kelima. Makin banyak yang dipakai, sudutnya makin tajam.`,
    istilah: [
      { awam: 'nada yang paling lambat', teknis: 'frekuensi dasar' },
      { awam: 'nada kelipatannya', teknis: 'harmonik' },
      { awam: 'sendok untuk tiap nada', teknis: 'koefisien Fourier' },
      { awam: 'sinus berbeda saling menghapus', teknis: 'ortogonal' },
      { awam: 'tanduk kecil di tepi yang tidak mau hilang', teknis: 'gejala Gibbs' }
    ],
    uji: [
      'Kenapa gelombang kotak hanya punya harmonik ganjil?',
      'Kenapa bentuk yang bersudut tajam butuh banyak harmonik?',
      'Kenapa THD penting bagi pemilik gedung perkantoran?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung koefisien Fourier, menyusun kembali bentuknya, dan menilai berapa harmonik yang cukup.',
    alat: ['Python', 'Osiloskop dengan menu FFT (kalau ada)', 'Aplikasi penganalisis spektrum suara di ponsel'],
    langkah: [
      { judul: 'Cari periodenya', isi: 'Semua integral dihitung dalam tepat satu periode.' },
      { judul: 'Manfaatkan simetrinya', isi: 'Fungsi ganjil hanya punya sinus. Fungsi genap hanya cosinus.' },
      { judul: 'Hitung beberapa koefisien pertama', isi: 'Dengan tangan untuk bentuk sederhana, dengan angka untuk sisanya.' },
      { judul: 'Susun kembali', isi: 'Gambar dengan 1, 3, 10, dan 50 harmonik.' },
      { judul: 'Ukur bagian dayanya', isi: 'Berapa persen sudah tertangkap?' }
    ],
    cek: [
      'Jumlah kuadrat koefisien cocok dengan daya sinyal (Parseval)',
      'Suku nol sama dengan nilai rata-rata sinyal',
      'Pita kabel atau pengeras cukup untuk harmonik yang dibutuhkan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: bertanya "ada berapa sendok nada ke-n?"',

  konsep: `
**Rumusnya** (periode T, ω₀ = 2π/T)

\`f(t) = a₀ + Σ [aₙ cos(nω₀t) + bₙ sin(nω₀t)]\`

- \`a₀\` = rata-rata f
- \`aₙ = (2/T) ∫ f·cos(nω₀t) dt\`
- \`bₙ = (2/T) ∫ f·sin(nω₀t) dt\`

**Bentuk kompleks** lebih ringkas: \`f(t) = Σ cₙ·e^(inω₀t)\`, dan \`cₙ = (1/T)∫ f·e^(−inω₀t) dt\`. FFT menghitung cₙ untuk data cuplikan.

**Resep yang sering muncul** (amplitudo 1)

| Bentuk | Isi | Mengecil dengan |
|---|---|---|
| Kotak | (4/π)(sin + sin3/3 + sin5/5 + …) | 1/n |
| Gigi gergaji | (2/π)(sin − sin2/2 + sin3/3 − …) | 1/n |
| Segitiga | (8/π²)(cos + cos3/9 + cos5/25 + …) | 1/n² |

Aturan umum: kalau bentuknya **melompat**, koefisiennya mengecil seperti 1/n. Kalau hanya **bersudut**, 1/n². Makin mulus, makin cepat habis.

**Simetri**

| Simetri | Akibat |
|---|---|
| ganjil: f(−t) = −f(t) | semua aₙ = 0 |
| genap: f(−t) = f(t) | semua bₙ = 0 |
| setengah gelombang: f(t + T/2) = −f(t) | hanya harmonik ganjil |

**Gibbs**: di dekat lompatan selalu ada tanduk setinggi sekitar **9%** dari lompatannya. Menambah harmonik hanya membuatnya lebih **sempit**, bukan lebih rendah.

**Parseval**: daya rata-rata = a₀² + ½Σ(aₙ² + bₙ²). Daya setiap nada bisa dijumlahkan begitu saja.

**THD** = √(V₂² + V₃² + …)/V₁. Listrik rumah yang baik di bawah 5%.

Untuk pemakaiannya pada gambar, lihat Ranah Frekuensi di Pengolahan Citra.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import math

def koefisien(f, n, T=1.0, N=4000):
    a = b = 0.0
    for i in range(N):
        t = (i + 0.5) * T / N
        a += f(t) * math.cos(2 * math.pi * n * t / T)
        b += f(t) * math.sin(2 * math.pi * n * t / T)
    k = (1 if n == 0 else 2) / N
    return a * k, b * k`,
      penjelasan: `
Isinya hanya "kalikan, lalu rata-ratakan". Itu cara umum untuk mengukur **kemiripan** dua sinyal, sama seperti perkalian titik pada vektor. Sinus dan cosinus berperan sebagai sumbu-sumbu yang saling tegak lurus, hanya jumlahnya tak hingga.

\`i + 0.5\` mengambil titik tengah setiap potongan. Untuk gelombang kotak, itu menghindari mengambil nilai tepat di lompatannya.

\`2/N\` kecuali untuk n = 0. Rata-rata sin² adalah setengah, jadi harus dikalikan dua. Rata-rata dari angka tetap adalah dirinya sendiri.
`
    }
  ],

  kode: {
    python: String.raw`# Resep beberapa bentuk, menyusun kembali, tanduk Gibbs, Parseval, dan sinyal digital di kabel sempit
import math
def koef(f, n, N=4000):
    a = sum(f((i + .5) / N) * math.cos(2 * math.pi * n * (i + .5) / N) for i in range(N))
    b = sum(f((i + .5) / N) * math.sin(2 * math.pi * n * (i + .5) / N) for i in range(N))
    k = (1 if n == 0 else 2) / N
    return a * k, b * k
kotak = lambda t: 1.0 if t % 1 < 0.5 else -1.0
gigi = lambda t: 2 * ((t + 0.5) % 1) - 1
tiga = lambda t: 1 - 4 * abs((t + 0.5) % 1 - 0.5)
print("1) Besar setiap harmonik")
for nama, f in (("kotak", kotak), ("gigi gergaji", gigi), ("segitiga", tiga)):
    print(f"   {nama:<13}" + "  ".join(f"{math.hypot(*koef(f, n)):.3f}" for n in range(1, 8)))

def susun(f, m):
    c = [koef(f, n) for n in range(m + 1)]
    return lambda t: c[0][0] + sum(a * math.cos(2 * math.pi * n * t) + b * math.sin(2 * math.pi * n * t) for n, (a, b) in enumerate(c) if n)
print("\n2) Menyusun kembali gelombang kotak")
for m in (1, 5, 25, 99):
    g = susun(kotak, m); y = [g(i / 2000) for i in range(1000)]
    meleset = sum(abs(v - 1) > 0.1 for v in y) / 1000
    print(f"   {m:>2} harmonik: puncak {max(y):.3f}, bagian yang meleset lebih dari 10%: {meleset:.1%}")

print("\n3) Parseval: berapa persen daya di beberapa nada pertama?")
for nama, f in (("kotak", kotak), ("segitiga", tiga)):
    daya = sum(f((i + .5) / 4000) ** 2 for i in range(4000)) / 4000
    print(f"   {nama:<9}" + "  ".join(f"{m} nada: {sum(math.hypot(*koef(f, n)) ** 2 / 2 for n in range(1, m + 1)) / daya:.2%}" for m in (1, 3, 9)))

print("\n4) Arus catu daya komputer: hanya mengalir di puncak tegangan")
def arus(t):
    v = math.sin(2 * math.pi * t)
    return (abs(v) - 0.9) * 10 * (1 if v > 0 else -1) if abs(v) > 0.9 else 0.0
h = [math.hypot(*koef(arus, n)) for n in range(1, 12)]
print("   harmonik 1,3,5,7,9 (% dari dasar):", [round(h[n - 1] / h[0] * 100) for n in (1, 3, 5, 7, 9)])
print(f"   THD {math.sqrt(sum(x * x for x in h[1:])) / h[0]:.0%}")
netral = [sum(arus(i / 600 + k / 3) for k in range(3)) for i in range(600)]
fasa = [arus(i / 600) for i in range(600)]
rms = lambda x: math.sqrt(sum(v * v for v in x) / len(x))
print(f"   arus kabel netral pada tiga fasa seimbang: {rms(netral) / rms(fasa):.2f} kali arus satu fasa (seharusnya 0)")

print("\n5) Data 10 Mbps bolak-balik lewat kabel yang meloloskan ...")
for pita in (5, 15, 50):
    g = susun(kotak, pita // 5)
    naik = next(i for i in range(2000) if g(i / 2000) >= 0.8) / 2000 * 200
    print(f"   {pita:>2} MHz: waktu naik dari 0 ke 80% = {naik:4.1f} ns")`
  },

  output: `1) Besar setiap harmonik
   kotak        1.273  0.000  0.424  0.000  0.255  0.000  0.182
   gigi gergaji 0.637  0.318  0.212  0.159  0.127  0.106  0.091
   segitiga     0.811  0.000  0.090  0.000  0.032  0.000  0.017

2) Menyusun kembali gelombang kotak
    1 harmonik: puncak 1.273, bagian yang meleset lebih dari 10%: 83.4%
    5 harmonik: puncak 1.188, bagian yang meleset lebih dari 10%: 51.6%
   25 harmonik: puncak 1.179, bagian yang meleset lebih dari 10%: 8.5%
   99 harmonik: puncak 1.179, bagian yang meleset lebih dari 10%: 2.3%

3) Parseval: berapa persen daya di beberapa nada pertama?
   kotak    1 nada: 81.06%  3 nada: 90.06%  9 nada: 95.96%
   segitiga 1 nada: 98.55%  3 nada: 99.77%  9 nada: 99.98%

4) Arus catu daya komputer: hanya mengalir di puncak tegangan
   harmonik 1,3,5,7,9 (% dari dasar): [100, 85, 59, 31, 8]
   THD 108%
   arus kabel netral pada tiga fasa seimbang: 1.73 kali arus satu fasa (seharusnya 0)

5) Data 10 Mbps bolak-balik lewat kabel yang meloloskan ...
    5 MHz: waktu naik dari 0 ke 80% = 21.7 ns
   15 MHz: waktu naik dari 0 ke 80% = 11.1 ns
   50 MHz: waktu naik dari 0 ke 80% =  4.5 ns`,

  proyek: [
    {
      nama: 'Berapa batas pita suara video tugasku (tugas Multimedia)',
      isi: `Video tugas Multimediaku memakai suara AAC dengan cuplikan **48 kHz**. Artinya nada tertinggi yang bisa disimpan adalah 24 kHz, dan telinga manusia berhenti di sekitar 20 kHz.

Deret Fourier menjelaskan akibatnya. Nada biola 440 Hz masih bisa menyimpan harmonik sampai ke-54, sehingga warnanya utuh. Tetapi nada 8.000 Hz berbentuk kotak hanya bisa menyimpan harmonik **pertama** (yang ketiga sudah 24 kHz). Setelah direkam, kotak dan sinus pada 8 kHz terdengar **sama persis**.

AAC bekerja dengan gagasan yang serupa: pecah suaranya menjadi nada-nada, lalu buang nada yang tertutup nada lain di dekatnya. Telinga tidak mendengar "bentuk gelombang". Telinga mendengar **resepnya**, karena rumah siput di dalamnya memang memisahkan frekuensi.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menghitung integralnya tidak tepat satu periode.', kenapa: 'Sinus berbeda tidak lagi saling menghapus.', benar: 'Batasnya harus tepat T.' },
    { salah: 'Berharap Gibbs hilang dengan lebih banyak harmonik.', kenapa: 'Tingginya tetap 9%.', benar: 'Haluskan koefisiennya (jendela Lanczos atau Fejér).' },
    { salah: 'Menganggap beban tiga fasa seimbang selalu membuat netral kosong.', kenapa: 'Harmonik ke-3 dari ketiga fasa **menumpuk** di netral.', benar: 'Besarkan kabel netralnya, atau pasang filter.' },
    { salah: 'Memilih kabel dengan pita sama dengan laju datanya.', kenapa: 'Yang lewat tinggal sinus tumpul.', benar: 'Siapkan 3 sampai 5 kali frekuensi dasar.' }
  ],

  analogi: `Bayangkan **resep jus campuran**.

Lidah yang terlatih bisa berkata: "dua bagian jeruk, satu bagian nanas, seperempat jahe". Fourier adalah lidah itu, untuk gelombang.

Piano dan suling yang memainkan nada A sama-sama berisi "jeruk" 440 Hz. Bedanya di jumlah nanas dan jahenya: harmonik 880, 1320, dan seterusnya. Itulah yang kita sebut **warna suara**.`,

  latihan: [
    'Hitung a₀ dan b₁ untuk gelombang yang bernilai 1 selama setengah periode pertama dan 0 pada setengah berikutnya.',
    'Sinyal clock 25 MHz berbentuk kotak. Sebutkan empat frekuensi pertama yang ada di dalamnya.',
    'Tegangan punya dasar 220 V, harmonik ke-3 sebesar 11 V, dan ke-5 sebesar 6 V. Berapa THD-nya? Memenuhi batas 5%?',
    'Tulis program yang menebak nada dari rekaman (dibuat sendiri dari tiga nada) hanya dengan mengukur kemiripannya.',
    'Filter hanya meloloskan nada 3 kHz, dan kamu punya sumber gelombang kotak 1 kHz. Apa yang keluar? Kenapa trik ini berguna di radio?'
  ],
  kunci: [
    {
      petunjuk: 'a₀ adalah rata-ratanya. b₁ dari integral setengah periode.',
      jawab: `a₀ = **0,5**

b₁ = 2 ∫₀^0,5 sin(2πt) dt = 2 × (1/π) = **0,637**

Ini gelombang kotak ±1 yang diperkecil setengah dan digeser naik: 4/π ÷ 2 = 2/π ✓`
    },
    {
      petunjuk: 'Kotak yang simetris hanya punya harmonik ganjil.',
      jawab: `**25, 75, 125, dan 175 MHz**

Itulah sebabnya clock 25 MHz bisa mengganggu radio FM (88–108 MHz) kalau lebarnya sedikit tidak simetris: muncul harmonik genap di 100 MHz.`
    },
    {
      petunjuk: 'Akar jumlah kuadrat, dibagi dasarnya.',
      jawab: `√(121 + 36) = 12,5 V → 12,5/220 = **5,7%**

Tidak memenuhi. Mengurangi harmonik ke-3 menjadi 9 V sudah cukup: √(81 + 36)/220 = 4,9%.`
    },
    {
      petunjuk: 'Kalikan rekamannya dengan sinus dan cosinus dari setiap nada calon.',
      bahasa: 'python',
      kode: `import math, random
random.seed(6)
NADA = {"C": 261.63, "D": 293.66, "E": 329.63, "F": 349.23, "G": 392.0, "A": 440.0, "B": 493.88}
LAJU, LAMA = 8000, 0.5
def rekam(pilih):
    n = int(LAJU * LAMA)
    return [sum(math.sin(2 * math.pi * NADA[p] * i / LAJU + k) for k, p in enumerate(pilih)) + random.gauss(0, 1.5) for i in range(n)]
def kekuatan(x, f):
    a = sum(v * math.cos(2 * math.pi * f * i / LAJU) for i, v in enumerate(x))
    b = sum(v * math.sin(2 * math.pi * f * i / LAJU) for i, v in enumerate(x))
    return 2 * math.hypot(a, b) / len(x)
for akor in ("CEG", "FAC", "GBD"):
    x = rekam(akor)
    k = {n: kekuatan(x, f) for n, f in NADA.items()}
    tebak = {n for n, v in k.items() if v > 0.5}
    print(akor, " ".join(f"{n}={v:.2f}" for n, v in k.items()), "->", "benar" if tebak == set(akor) else "salah")`,
      keluaran: `CEG C=1.08 D=0.03 E=1.01 F=0.08 G=0.96 A=0.02 B=0.03 -> benar
FAC C=1.01 D=0.05 E=0.02 F=1.00 G=0.04 A=0.97 B=0.04 -> benar
GBD C=0.07 D=1.03 E=0.05 F=0.04 G=1.03 A=0.02 B=1.01 -> benar`,
      catatan: 'Deraunya lebih besar daripada setiap nada, tetapi rata-rata dari 4.000 cuplikan menghapusnya. Dengan rekaman 0,05 detik, nada E dan F tidak bisa dibedakan lagi: untuk memisahkan 20 Hz dibutuhkan sekitar 1/20 detik.'
    },
    {
      petunjuk: 'Lihat resep gelombang kotak.',
      jawab: `Yang keluar: **sinus murni 3 kHz** dengan amplitudo sepertiga dari nada dasarnya.

Ini disebut **pengali frekuensi**. Membuat osilator kristal yang stabil di frekuensi tinggi sulit. Lebih mudah membuat kristal di frekuensi rendah, mengubahnya menjadi kotak, lalu mengambil harmonik ketiga atau kelimanya. Kestabilannya ikut terbawa.`
    }
  ]
});

TOPICS.push({
  id: 'kalkulus-vektor',
  judul: 'Kalkulus Vektor: Gradien, Divergensi & Curl',
  kategori: 'kalkulus',
  tag: ['gradien', 'divergensi', 'curl', 'medan vektor', 'medan skalar', 'nabla', 'laplacian', 'potensial'],
  ringkas: 'Tiga pertanyaan tentang angin, panas, dan listrik: ke mana naik paling curam, dari mana ia keluar, dan di mana ia berputar.',

  fungsi: `**Menggambarkan sesuatu yang punya nilai atau arah di setiap titik ruangan.**

Terpakai di:

- **Pembelajaran mesin**: gradien menunjukkan arah belajar
- **Persamaan Maxwell**: seluruhnya ditulis dengan divergensi dan curl
- **Pendingin komputer**: aliran panas dan udara
- **Pengolahan citra**: tepi adalah tempat gradien besar`,

  feynman: {
    inti: `Bayangkan peta cuaca.

**Suhu** di setiap titik hanyalah angka. Itu medan skalar. **Angin** di setiap titik punya arah dan kekuatan. Itu medan vektor. Ada tiga pertanyaan yang bisa diajukan.

**Gradien** (untuk suhu): "Dari titik ini, ke arah mana suhunya naik paling cepat, dan seberapa cepat?" Jawabannya panah. Air mengalir ke arah sebaliknya di lereng gunung.

**Divergensi** (untuk angin): "Di sekitar titik ini, lebih banyak udara yang keluar atau masuk?" Kipas angin meniup ke segala arah: positif. Lubang penyedot debu: negatif.

**Curl** (untuk angin): "Kalau aku meletakkan kincir kecil di sini, apakah ia berputar?" Di pusaran air: ya. Di sungai yang tenang dan rata: tidak.`,
    istilah: [
      { awam: 'arah naik paling curam', teknis: 'gradien' },
      { awam: 'keluar dikurangi masuk', teknis: 'divergensi' },
      { awam: 'kecenderungan berputar', teknis: 'curl (rotasi)' },
      { awam: 'seberapa berbeda dari rata-rata tetangganya', teknis: 'laplacian' },
      { awam: 'medan yang berasal dari sebuah "ketinggian"', teknis: 'medan konservatif' }
    ],
    uji: [
      'Kenapa curl dari gradien selalu nol?',
      'Kenapa gradien tegak lurus garis kontur?',
      'Bisakah air di sungai yang lurus tetap punya curl?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung ketiganya dengan tangan dan dengan angka, lalu menafsirkan artinya untuk medan yang nyata.',
    alat: ['Kertas', 'Python', 'Secangkir teh dan daun teh'],
    langkah: [
      { judul: 'Tulis medannya', isi: 'Skalar f(x, y, z) atau vektor F = (P, Q, R).' },
      { judul: 'Pilih pertanyaannya', isi: 'Ke mana naik (gradien), keluar dari mana (divergensi), berputar di mana (curl).' },
      { judul: 'Turunkan sebagian', isi: 'Yang lain dianggap tetap.' },
      { judul: 'Periksa dengan selisih kecil', isi: 'Hitung di dua titik berdekatan.' },
      { judul: 'Tafsirkan dengan kata-kata', isi: '"Di titik (1, 2) suhunya naik 3° per meter ke arah timur laut."' }
    ],
    cek: [
      'Hasil gradien vektor, divergensi skalar, curl vektor',
      'Tanda positif dan negatifnya diartikan, bukan hanya ditulis',
      'Hasil angka dan rumus cocok sampai 5 digit'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: turunan parsial dengan dua titik berdekatan',

  konsep: `
**Satu lambang, tiga pemakaian**: ∇ = (∂/∂x, ∂/∂y, ∂/∂z)

| Operasi | Tulisan | Masuk | Keluar |
|---|---|---|---|
| Gradien | ∇f | skalar | vektor |
| Divergensi | ∇·F | vektor | skalar |
| Curl | ∇×F | vektor | vektor |
| Laplacian | ∇²f = ∇·(∇f) | skalar | skalar |

**Rumusnya** untuk F = (P, Q, R)

- \`∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z)\`
- \`∇·F = ∂P/∂x + ∂Q/∂y + ∂R/∂z\`
- \`∇×F = (∂R/∂y − ∂Q/∂z, ∂P/∂z − ∂R/∂x, ∂Q/∂x − ∂P/∂y)\`

**Turunan berarah**: kecepatan naik ke arah satuan u adalah \`∇f·u\`. Paling besar kalau u searah gradien, nol kalau tegak lurus (berjalan di garis kontur).

**Dua kenyataan yang selalu berlaku**

- \`∇×(∇f) = 0\`: gunung tidak punya tangga yang terus naik lalu kembali ke tempat semula
- \`∇·(∇×F) = 0\`: pusaran tidak punya sumber

**Medan konservatif**: kalau curl-nya nol di mana-mana (di daerah tanpa lubang), medan itu gradien dari suatu **potensial**. Gravitasi dan medan listrik diam termasuk di sini.

**Laplacian** bertanya: "seberapa berbeda titik ini dari rata-rata sekelilingnya?" Persamaan panas: \`∂T/∂t = α∇²T\`. Titik yang lebih panas dari tetangganya akan mendingin, dan sebaliknya.

| Medan | Divergensi | Curl |
|---|---|---|
| (x, y) menyebar | 2 | 0 |
| (−y, x) berputar kaku | 0 | 2 |
| (y, 0) sungai, deras di atas | 0 | −1 |
| (−y, x)/(x² + y²) pusaran bebas | 0 | 0 kecuali di pusatnya |
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`H = 1e-4
def d(f, titik, k):                              # turunan f terhadap koordinat ke-k
    a, b = list(titik), list(titik)
    a[k] += H; b[k] -= H
    return (f(*a) - f(*b)) / (2 * H)

def grad(f, p): return [d(f, p, k) for k in range(3)]
def div(F, p): return sum(d(lambda *q: F(*q)[k], p, k) for k in range(3))
def curl(F, p):
    D = lambda i, k: d(lambda *q: F(*q)[i], p, k)      # turunan komponen i terhadap sumbu k
    return [D(2, 1) - D(1, 2), D(0, 2) - D(2, 0), D(1, 0) - D(0, 1)]`,
      penjelasan: `
Ketiganya hanya menyusun ulang bahan yang sama: **sembilan** turunan parsial dari tiga komponen terhadap tiga sumbu. Divergensi menjumlahkan yang ada di diagonal. Curl mengurangkan yang berseberangan.

\`(f(a) - f(b)) / (2h)\` mengambil titik di kiri dan kanan. Kesalahannya sebanding dengan h², jauh lebih kecil daripada mengambil satu sisi saja.

H tidak boleh terlalu kecil. Pada 1e-12, selisihnya habis dimakan pembulatan komputer.
`
    }
  ],

  kode: {
    python: String.raw`# Gradien, divergensi, dan curl dengan angka; mendaki bukit; panas di papan sirkuit
import math
H = 1e-4
def d(f, p, k):
    a, b = list(p), list(p); a[k] += H; b[k] -= H
    return (f(*a) - f(*b)) / (2 * H)
grad = lambda f, p: [d(f, p, k) for k in range(len(p))]
def div(F, p): return sum(d(lambda *q, k=k: F(*q)[k], p, k) for k in range(3))
def curl(F, p):
    D = lambda i, k: d(lambda *q: F(*q)[i], p, k)
    return [D(2, 1) - D(1, 2), D(0, 2) - D(2, 0), D(1, 0) - D(0, 1)]
b = lambda v: [round(x, 4) + 0.0 for x in v]
print("1) Empat medan di titik (1, 2, 0)")
for nama, F in (("menyebar (x, y, 0)", lambda x, y, z: (x, y, 0)), ("berputar (-y, x, 0)", lambda x, y, z: (-y, x, 0)), ("sungai (y, 0, 0)", lambda x, y, z: (y, 0, 0)), ("pusaran bebas", lambda x, y, z: (-y / (x * x + y * y), x / (x * x + y * y), 0))):
    print(f"   {nama:<21} divergensi {div(F, (1, 2, 0)):+.3f}   curl-z {curl(F, (1, 2, 0))[2]:+.3f}")
f = lambda x, y, z: x * x * y + math.sin(z) * y
print("\n2) curl(grad f) =", b(curl(lambda *q: grad(f, q), (1, 2, 0.5))), " selalu nol")

print("\n3) Turun gunung mengikuti -gradien, dari (4, 3)")
bukit = lambda x, y: (x - 1) ** 2 + 4 * (y + 1) ** 2
p = [4.0, 3.0]
for i in range(41):
    if i in (0, 1, 2, 5, 20, 40): print(f"   langkah {i:>2}: ({p[0]:+.3f}, {p[1]:+.3f}) tinggi {bukit(*p):8.4f}")
    g = grad(bukit, p); p = [a - 0.1 * v for a, v in zip(p, g)]

print("\n4) Panas menyebar di papan 21 x 21 (laplacian), chip 90 derajat di tengah")
N = 21; T = [[30.0] * N for _ in range(N)]
for langkah in range(1, 2001):
    B = [r[:] for r in T]
    for i in range(1, N - 1):
        for j in range(1, N - 1):
            B[i][j] = T[i][j] + 0.2 * (T[i - 1][j] + T[i + 1][j] + T[i][j - 1] + T[i][j + 1] - 4 * T[i][j])
    B[10][10] = 90.0; T = B
    if langkah in (10, 100, 2000): print(f"   langkah {langkah:>4}: jarak 1, 3, 6 petak dari chip = {T[10][11]:.1f}, {T[10][13]:.1f}, {T[10][16]:.1f} derajat")
rata = (T[10][12] + T[10][14] + T[9][13] + T[11][13]) / 4
print(f"   sesudah tenang, setiap titik = rata-rata tetangganya: {T[10][13]:.4f} dan {rata:.4f}")`
  },

  output: `1) Empat medan di titik (1, 2, 0)
   menyebar (x, y, 0)    divergensi +2.000   curl-z +0.000
   berputar (-y, x, 0)   divergensi +0.000   curl-z +2.000
   sungai (y, 0, 0)      divergensi +0.000   curl-z -1.000
   pusaran bebas         divergensi -0.000   curl-z +0.000

2) curl(grad f) = [0.0, 0.0, 0.0]  selalu nol

3) Turun gunung mengikuti -gradien, dari (4, 3)
   langkah  0: (+4.000, +3.000) tinggi  73.0000
   langkah  1: (+3.400, -0.200) tinggi   8.3200
   langkah  2: (+2.920, -0.840) tinggi   3.7888
   langkah  5: (+1.983, -0.999) tinggi   0.9664
   langkah 20: (+1.035, -1.000) tinggi   0.0012
   langkah 40: (+1.000, -1.000) tinggi   0.0000

4) Panas menyebar di papan 21 x 21 (laplacian), chip 90 derajat di tengah
   langkah   10: jarak 1, 3, 6 petak dari chip = 53.7, 33.2, 30.0 derajat
   langkah  100: jarak 1, 3, 6 petak dari chip = 64.2, 46.0, 35.9 derajat
   langkah 2000: jarak 1, 3, 6 petak dari chip = 66.4, 49.4, 38.7 derajat
   sesudah tenang, setiap titik = rata-rata tetangganya: 49.3803 dan 49.3803`,

  proyek: [
    {
      nama: 'Kenapa posisi sensor suhu menentukan (rekaman laptop, Oktober 2026)',
      isi: `Saat memeriksa laptopku, kolom suhu yang disebut "ACPI" ternyata **macet di 96,1 °C** selama 550 baris rekaman, sementara suhu GPU bergerak naik turun. Sensor itu rusak atau tidak pernah diperbarui. Aku membuangnya dari hitungan.

Tetapi walaupun semua sensornya sehat, angkanya tetap tidak akan sama. Contoh kode di atas menunjukkan alasannya: panas menyebar mengikuti laplacian, dan suhunya **jatuh paling curam tepat di samping chip**. Hanya berjarak beberapa petak, bedanya sudah puluhan derajat.

Jadi kalimat "suhu laptopku 60 derajat" selalu perlu dilanjutkan: diukur **di mana**? Di dalam chip, di pipa pendingin, atau di permukaan papan? Gradiennya besar, dan arah gradien itulah jalan keluarnya panas.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menulis divergensi sebagai vektor.', kenapa: 'Divergensi adalah satu angka di setiap titik.', benar: 'Jumlahkan ketiga turunannya.' },
    { salah: 'Mengira curl hanya ada kalau alirannya melingkar.', kenapa: 'Sungai lurus yang deras di tengah juga memutar kincir.', benar: 'Bandingkan kecepatan di kedua sisi kincir.' },
    { salah: 'Bergerak **searah** gradien untuk mencari minimum.', kenapa: 'Gradien menunjuk ke atas.', benar: 'Kurangi, jangan tambah.' },
    { salah: 'Langkah gradien terlalu besar.', kenapa: 'Melompati lembah, lalu makin jauh.', benar: 'Kecilkan sampai nilainya selalu turun.' }
  ],

  analogi: `Bayangkan **kolam renang** dengan sehelai daun dan kincir kecil.

**Gradien**: kedalaman kolam. Bola di dasarnya menggelinding ke arah berlawanan dengan gradien ketinggian.

**Divergensi**: lubang air masuk di dasar kolam. Daun di atasnya terdorong menjauh ke segala arah. Di lubang pembuangan, semua daun mendekat.

**Curl**: aduk airnya. Kincir kecil yang kamu apungkan ikut berputar. Seberapa cepat ia berputar, itulah curl-nya.`,

  latihan: [
    'Untuk f = x²y + yz³, hitung gradien di (1, 2, −1).',
    'Hitung divergensi dan curl dari F = (xy, yz, zx).',
    'Suhu ruangan T = 100 − x² − 2y². Kamu di (3, 1). Ke arah mana harus bergerak supaya paling cepat hangat? Berapa laju naiknya?',
    'Tulis program yang memeriksa apakah sebuah medan 2D konservatif, dan kalau ya, mencari potensialnya dengan menjumlah sepanjang jalan.',
    'Pada penurunan gradien di contoh kode, langkah 0,1 berhasil. Berapa langkah terbesar yang masih menuju dasar? Turunkan dengan tangan.'
  ],
  kunci: [
    {
      petunjuk: 'Turunkan terhadap satu huruf setiap kali.',
      jawab: `∂f/∂x = 2xy = 4. ∂f/∂y = x² + z³ = 1 − 1 = 0. ∂f/∂z = 3yz² = 6

∇f = **(4, 0, 6)**`
    },
    {
      petunjuk: 'Pakai rumusnya, komponen demi komponen.',
      jawab: `∇·F = y + z + x = **x + y + z**

∇×F = (0 − y, 0 − z, 0 − x) = **(−y, −z, −x)**`
    },
    {
      petunjuk: 'Arah gradien, dan panjangnya adalah lajunya.',
      jawab: `∇T = (−2x, −4y) = (−6, −4)

Arahnya: ke kiri bawah, menuju pusat. Sebagai arah satuan: (−0,83, −0,55)

Laju naik: √(36 + 16) = **7,2 derajat per satuan jarak**

Berjalan ke arah (4, −6) atau sebaliknya: suhunya tidak berubah, karena tegak lurus gradien.`
    },
    {
      petunjuk: 'Periksa ∂Q/∂x = ∂P/∂y di banyak titik. Potensialnya: integral dari titik asal lewat dua jalan berbeda.',
      bahasa: 'python',
      kode: `import math
H = 1e-5
def curl2(P, Q, x, y):
    return (Q(x + H, y) - Q(x - H, y) - P(x, y + H) + P(x, y - H)) / (2 * H)
def jalan(P, Q, titik, n=2000):
    s = 0.0
    for (a, b), (c, d) in zip(titik, titik[1:]):
        for i in range(n):
            t = (i + 0.5) / n
            x, y = a + (c - a) * t, b + (d - b) * t
            s += (P(x, y) * (c - a) + Q(x, y) * (d - b)) / n
    return s
medan = {"(2xy, x^2 + 1)": (lambda x, y: 2 * x * y, lambda x, y: x * x + 1),
         "(-y, x)": (lambda x, y: -y, lambda x, y: x),
         "(e^x cos y, -e^x sin y)": (lambda x, y: math.exp(x) * math.cos(y), lambda x, y: -math.exp(x) * math.sin(y))}
for nama, (P, Q) in medan.items():
    c = max(abs(curl2(P, Q, x / 3, y / 3)) for x in range(-6, 7) for y in range(-6, 7))
    a = jalan(P, Q, [(0, 0), (2, 0), (2, 1)]); b = jalan(P, Q, [(0, 0), (0, 1), (2, 1)])
    print(f"{nama:<25} curl terbesar {c:.4f}, dua jalan ke (2,1): {a:+.4f} dan {b:+.4f} ->", "konservatif" if c < 1e-4 else "tidak")`,
      keluaran: `(2xy, x^2 + 1)            curl terbesar 0.0000, dua jalan ke (2,1): +5.0000 dan +5.0000 -> konservatif
(-y, x)                   curl terbesar 2.0000, dua jalan ke (2,1): +2.0000 dan -2.0000 -> tidak
(e^x cos y, -e^x sin y)   curl terbesar 0.0000, dua jalan ke (2,1): +2.9923 dan +2.9923 -> konservatif`,
      catatan: 'Kalau curl-nya nol, jalan mana pun memberi hasil yang sama, dan hasil itulah potensialnya. Untuk medan pertama: f = x²y + y, dan f(2, 1) = 5 ✓. Untuk (−y, x), jalannya menentukan hasilnya, jadi tidak ada "ketinggian" yang bisa diberikan.'
    },
    {
      petunjuk: 'Lihat setiap sumbu sendiri. Gradien di arah y adalah 8(y + 1).',
      jawab: `Jarak ke dasar di arah y setelah satu langkah: e → e − h·8e = (1 − 8h)·e

Supaya mengecil: |1 − 8h| < 1, jadi **h < 0,25**

Di arah x: |1 − 2h| < 1 memberi h < 1. Yang paling curam menentukan batasnya.

Itulah masalah umum di pembelajaran mesin. Lembah yang sempit memaksa langkah kecil, padahal arah yang landai butuh langkah besar. Penormalan data, momentum, dan Adam semuanya dibuat untuk masalah ini.`
    }
  ]
});

TOPICS.push({
  id: 'kalkulus-garis',
  judul: 'Integral Garis, Permukaan & Teorema Green–Gauss–Stokes',
  kategori: 'kalkulus',
  tag: ['integral garis', 'integral permukaan', 'teorema Green', 'teorema Gauss', 'teorema Stokes', 'fluks', 'sirkulasi', 'kerja'],
  ringkas: 'Yang terjadi di dalam selalu bisa dibaca dari tepinya. Satu gagasan itu punya tiga nama: Green, Gauss, dan Stokes.',

  fungsi: `**Menghitung kerja sepanjang jalan, aliran menembus permukaan, dan luas hanya dari batasnya.**

Terpakai di:

- **Fisika 2**: hukum Gauss, Ampere, dan Faraday
- **Pemetaan**: luas bidang tanah dari titik-titik sudutnya
- **Robot**: kerja dan energi sepanjang lintasan
- **Simulasi aliran**: metode volume hingga`,

  feynman: {
    inti: `**Integral garis**: kamu mendaki sambil membawa ransel. Di setiap langkah, angin kadang mendorong, kadang menahan. Jumlahkan bantuan angin di sepanjang jalan. Itulah **kerja** angin terhadapmu.

**Integral permukaan**: jaring ikan di sungai. Berapa air yang menembusnya setiap detik? Jaring yang tegak lurus arus menangkap banyak. Jaring yang sejajar arus tidak menangkap apa pun. Itulah **fluks**.

Lalu gagasan besarnya. Bayangkan gedung bioskop. Untuk mengetahui apakah jumlah penonton di dalamnya bertambah, kamu **tidak perlu masuk** dan menghitung satu per satu. Cukup berdiri di semua pintunya, lalu hitung yang masuk dan keluar.

Itulah **teorema Gauss**: jumlah semua sumber di dalam sama dengan total yang keluar lewat tepinya. Green dan Stokes mengatakan hal serupa untuk putaran.`,
    istilah: [
      { awam: 'menjumlah sepanjang jalan', teknis: 'integral garis' },
      { awam: 'banyaknya yang menembus', teknis: 'fluks' },
      { awam: 'menjumlah mengelilingi lintasan tertutup', teknis: 'sirkulasi' },
      { awam: 'arah tegak lurus permukaan', teknis: 'vektor normal' },
      { awam: 'mengganti jalan dengan persamaan satu huruf', teknis: 'parametrisasi' }
    ],
    uji: [
      'Kenapa kerja gravitasi mengelilingi gunung dan kembali adalah nol?',
      'Kenapa luas bidang tanah bisa dihitung hanya dari sudut-sudutnya?',
      'Apa yang salah kalau sumbernya tepat berada di permukaannya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung integral garis dan fluks, memilih teorema yang mempermudah, dan menghitung luas dari koordinat GPS.',
    alat: ['Python', 'Penggaris dan denah', 'Titik GPS halaman rumah'],
    langkah: [
      { judul: 'Gambar jalan atau permukaannya', isi: 'Tandai arahnya dengan panah.' },
      { judul: 'Parametrikan', isi: 'Lingkaran: (r cos t, r sin t). Garis: titik awal + t × selisih.' },
      { judul: 'Tanyakan dulu: tertutupkah?', isi: 'Kalau ya, coba Green, Gauss, atau Stokes.' },
      { judul: 'Hitung sisi yang lebih mudah', isi: 'Dalamnya, atau tepinya.' },
      { judul: 'Periksa dengan sisi satunya', isi: 'Dengan komputer, keduanya bisa dihitung.' }
    ],
    cek: [
      'Arah lintasan ditulis (berlawanan jarum jam = positif)',
      'Normal permukaan menunjuk ke luar',
      'Titik yang membuat medannya tak hingga diperiksa: di dalam atau di luar?'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: luas tanah dari titik sudutnya',

  konsep: `
**Integral garis** (kerja): \`W = ∫ F·dr = ∫ (P·x′ + Q·y′ + R·z′) dt\`

- Medan konservatif: hanya bergantung pada ujungnya, \`W = f(B) − f(A)\`, dan nol untuk lintasan tertutup
- Panjang lintasan: \`∫ |r′| dt\`

**Integral permukaan** (fluks): \`Φ = ∬ F·n dA\`

**Tiga teorema, satu gagasan**

| Nama | Dalam | Tepi |
|---|---|---|
| Teorema dasar | ∫ f′ dx | f(b) − f(a) |
| Green (2D) | ∬ (∂Q/∂x − ∂P/∂y) dA | ∮ P dx + Q dy |
| Stokes (3D) | ∬ (∇×F)·n dA | ∮ F·dr |
| Gauss | ∭ ∇·F dV | ∯ F·n dA |

Semuanya berbunyi: **jumlah turunan di dalam = nilai di tepinya.**

**Kenapa bisa?** Bagi daerahnya menjadi kotak-kotak kecil. Aliran antara dua kotak bertetangga dihitung dua kali dengan tanda berlawanan, sehingga hilang. Yang tersisa hanya yang ada di tepi luar.

**Luas dari tepinya** (Green dengan P = −y/2 dan Q = x/2)

\`Luas = ½ ∮ (x dy − y dx)\`

Untuk segi banyak menjadi **rumus tali sepatu**: \`½ |Σ (xᵢyᵢ₊₁ − xᵢ₊₁yᵢ)|\`

**Titik istimewa**: medan \`1/r²\` punya divergensi nol di mana-mana kecuali di pusatnya. Fluks menembus bola apa pun yang memuat pusat itu selalu **4π**, berapa pun jari-jarinya. Itulah hukum Gauss untuk listrik.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def luas(titik):
    s = 0.0
    for i in range(len(titik)):
        x1, y1 = titik[i]
        x2, y2 = titik[(i + 1) % len(titik)]            # titik terakhir kembali ke pertama
        s += x1 * y2 - x2 * y1
    return s / 2                                          # positif: berlawanan arah jarum jam`,
      penjelasan: `
Setiap \`x1 * y2 - x2 * y1\` adalah dua kali luas segitiga antara titik asal dan satu sisi. Segitiga yang "keluar" dari bentuknya terhitung positif saat pergi dan negatif saat kembali, sehingga saling menghapus.

Bentuknya boleh cekung, dan titik asalnya boleh di luar. Yang tidak boleh: sisinya saling memotong.

Tandanya memberi informasi gratis: arah putaran titik-titiknya. Program grafika memakai ini untuk menentukan sisi depan segitiga.
`
    }
  ],

  kode: {
    python: String.raw`# Kerja di dua jalan, luas dari tepi, Green, Gauss, dan hukum Gauss untuk muatan
import math
def garis(F, r, a, b, n=4000):
    s, h = 0.0, (b - a) / n
    for i in range(n):
        p, q = r(a + i * h), r(a + (i + 1) * h)
        m = [(x + y) / 2 for x, y in zip(p, q)]
        s += sum(f * (y - x) for f, x, y in zip(F(*m), p, q))
    return s
lurus = lambda t: (t, t)
lengkung = lambda t: (t, t ** 3)
print("1) Dari (0,0) ke (1,1) lewat dua jalan")
for nama, F in (("konservatif (2xy, x^2)", lambda x, y: (2 * x * y, x * x)), ("berputar (-y, x)", lambda x, y: (-y, x))):
    print(f"   {nama:<24} lurus {garis(F, lurus, 0, 1):+.4f}   lengkung {garis(F, lengkung, 0, 1):+.4f}")

def luas(t): return sum(t[i][0] * t[(i + 1) % len(t)][1] - t[(i + 1) % len(t)][0] * t[i][1] for i in range(len(t))) / 2
L = [(0, 0), (12, 0), (12, 5), (7, 5), (7, 9), (0, 9)]
print("\n2) Tanah berbentuk L:", luas(L), "m2   (12x5 + 7x4 =", 12 * 5 + 7 * 4, "m2)")
lingkar = [(3 * math.cos(2 * math.pi * k / 1000), 3 * math.sin(2 * math.pi * k / 1000)) for k in range(1000)]
print(f"   lingkaran jari-jari 3 sebagai segi-1000: {luas(lingkar):.4f}   (pi r^2 = {9 * math.pi:.4f})")

F = lambda x, y: (x * x - y ** 3, x ** 3 + y)
tepi = garis(F, lambda t: (2 * math.cos(t), 2 * math.sin(t)), 0, 2 * math.pi)
n = 800; dalam = sum(3 * (x * x + y * y) for i in range(n) for j in range(n) for x, y in [((i + .5) / n * 4 - 2, (j + .5) / n * 4 - 2)] if x * x + y * y < 4) * (4 / n) ** 2
print(f"\n3) Green di lingkaran jari-jari 2: tepi {tepi:.3f}, dalam {dalam:.3f}, rumus 24 pi = {24 * math.pi:.3f}")

def fluks_bola(F, R, n=200):
    s = 0.0
    for i in range(n):
        a = (i + .5) * math.pi / n
        for j in range(2 * n):
            b = (j + .5) * math.pi / n
            u = (math.sin(a) * math.cos(b), math.sin(a) * math.sin(b), math.cos(a))
            s += sum(f * k for f, k in zip(F(*(R * k for k in u)), u)) * R * R * math.sin(a) * (math.pi / n) ** 2
    return s
print("\n4) Gauss: F = (x, 2y, 3z), divergensi 6, bola jari-jari 2")
print(f"   fluks lewat permukaan {fluks_bola(lambda x, y, z: (x, 2 * y, 3 * z), 2):.3f}   6 x volume {6 * 4 / 3 * math.pi * 8:.3f}")

def muatan(cx):
    def E(x, y, z):
        r = math.sqrt((x - cx) ** 2 + y * y + z * z) ** 3
        return (x - cx) / r, y / r, z / r
    return E
print("\n5) Medan 1/r^2 dari satu muatan (4 pi = %.3f)" % (4 * math.pi))
for cx, R in ((0, 1), (0, 5), (0.6, 1), (3, 1)):
    print(f"   muatan di x = {cx}, bola jari-jari {R}: fluks {fluks_bola(muatan(cx), R) + 0.0:7.3f}  {'di dalam' if cx < R else 'di luar'}")`
  },

  output: `1) Dari (0,0) ke (1,1) lewat dua jalan
   konservatif (2xy, x^2)   lurus +1.0000   lengkung +1.0000
   berputar (-y, x)         lurus +0.0000   lengkung +0.5000

2) Tanah berbentuk L: 88.0 m2   (12x5 + 7x4 = 88 m2)
   lingkaran jari-jari 3 sebagai segi-1000: 28.2741   (pi r^2 = 28.2743)

3) Green di lingkaran jari-jari 2: tepi 75.398, dalam 75.397, rumus 24 pi = 75.398

4) Gauss: F = (x, 2y, 3z), divergensi 6, bola jari-jari 2
   fluks lewat permukaan 201.065   6 x volume 201.062

5) Medan 1/r^2 dari satu muatan (4 pi = 12.566)
   muatan di x = 0, bola jari-jari 1: fluks  12.566  di dalam
   muatan di x = 0, bola jari-jari 5: fluks  12.566  di dalam
   muatan di x = 0.6, bola jari-jari 1: fluks  12.566  di dalam
   muatan di x = 3, bola jari-jari 1: fluks   0.000  di luar`,

  proyek: [
    {
      nama: `Kelas \`bentuk2d\` yang bisa menampung bentuk apa pun (praktikum PBO)`,
      isi: `Di praktikum PBO aku menulis kelas abstrak \`bentuk2d\` dengan dua metode, \`cetakluas()\` dan \`cetakkeliling()\`, lalu dua turunannya: bujur sangkar dan persegi panjang. Setiap bentuk baru butuh rumus luasnya sendiri. Segitiga, trapesium, dan bentuk L masing-masing menjadi kelas baru.

Rumus tali sepatu mengubah keadaan itu. Cukup **satu** turunan bernama segi banyak yang menyimpan daftar titik sudut. Bujur sangkar dan persegi panjang menjadi kasus khususnya, dan ruangan berbentuk L langsung didukung tanpa menulis rumus apa pun.

Ada pelajaran rancangan di sini. Pewarisan di praktikum itu benar dan memang itu yang sedang dilatih. Tetapi kadang matematika yang lebih umum menghapus kebutuhan akan banyak kelas. Sebelum menambah turunan kelima, tanyakan dulu: adakah satu rumus yang mencakup semuanya?`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memakai Gauss saat titik tak hingganya ada di dalam.', kenapa: 'Divergensinya tampak nol, tetapi fluksnya 4π.', benar: 'Hitung titik itu tersendiri.' },
    { salah: 'Arah lintasannya terbalik.', kenapa: 'Hasilnya benar besarnya, salah tandanya.', benar: 'Tetapkan berlawanan jarum jam dari awal.' },
    { salah: 'Menganggap kerja selalu tidak bergantung pada jalan.', kenapa: 'Itu hanya untuk medan konservatif. Gesekan tidak termasuk.', benar: 'Periksa curl-nya dulu.' },
    { salah: 'Menghitung luas dari derajat GPS langsung.', kenapa: 'Satu derajat bujur dan lintang tidak sama panjang.', benar: 'Ubah ke meter dulu.' }
  ],

  analogi: `Bayangkan **menghitung uang di dompet tanpa membukanya**.

Kalau kamu mencatat setiap uang yang masuk dan keluar dari dompet hari ini, kamu tahu pasti berapa perubahannya. Tidak perlu membuka dan menghitung isinya.

Neraca akuntansi, meteran air di pipa masuk rumah, dan hukum Gauss memakai gagasan yang sama: **jaga tepinya, dan kamu tahu apa yang terjadi di dalam**.`,

  latihan: [
    'Hitung kerja gaya F = (y, x) dari (0, 0) ke (2, 3). Apakah jalannya berpengaruh?',
    'Hitung luas segi empat (1, 1), (5, 2), (6, 6), (2, 4) dengan rumus tali sepatu.',
    'Medan air F = (0, 0, 3) m/s menembus jaring 2 m² yang normalnya miring 60° dari sumbu z. Berapa debitnya?',
    'Tulis program yang menghitung luas halaman dari titik GPS (lintang, bujur), dan bandingkan kalau koreksi bujurnya dilupakan.',
    'Buktikan dengan gambar kotak-kotak kecil kenapa aliran di sisi dalam saling menghapus, lalu jelaskan kenapa simulasi "volume hingga" tidak pernah kehilangan massa.'
  ],
  kunci: [
    {
      petunjuk: 'Periksa ∂Q/∂x = ∂P/∂y dulu.',
      jawab: `Keduanya 1, jadi konservatif. Potensialnya f = xy

W = 2 × 3 − 0 = **6**

Jalannya tidak berpengaruh.`
    },
    {
      petunjuk: 'Kalikan silang berurutan, lalu bagi dua.',
      jawab: `(1×2 − 5×1) + (5×6 − 6×2) + (6×4 − 2×6) + (2×1 − 1×4) = −3 + 18 + 12 − 2 = 25

Luasnya 25/2 = **12,5**`
    },
    {
      petunjuk: 'F·n = |F| cos θ.',
      jawab: `3 × cos 60° × 2 = **3 m³/s**

Kalau jaringnya tegak lurus arus: 6 m³/s. Kalau sejajar: nol.`
    },
    {
      petunjuk: 'Satu derajat lintang sekitar 111,3 km. Satu derajat bujur dikalikan cos(lintang).',
      bahasa: 'python',
      kode: `import math
def meter(titik, koreksi=True):
    la0 = sum(a for a, _ in titik) / len(titik); lo0 = titik[0][1]
    k = math.cos(math.radians(la0)) if koreksi else 1
    return [((lo - lo0) * 111320 * k, (la - la0) * 110574) for la, lo in titik]
def luas(t):
    return abs(sum(x1 * y2 - x2 * y1 for (x1, y1), (x2, y2) in zip(t, t[1:] + t[:1]))) / 2
def persegi(lintang, sisi=100):
    da = sisi / 110574; do = sisi / (111320 * math.cos(math.radians(lintang)))
    return [(lintang, 110), (lintang, 110 + do), (lintang + da, 110 + do), (lintang + da, 110)]
for nama, la in (("khatulistiwa", 0), ("Jawa", -7.4), ("Jepang", 36), ("Norwegia", 60)):
    t = persegi(la)
    print(f"{nama:<13} benar {luas(meter(t)):8.1f} m2, tanpa koreksi {luas(meter(t, False)):8.1f} m2")`,
      keluaran: `khatulistiwa  benar  10000.0 m2, tanpa koreksi  10000.0 m2
Jawa          benar  10000.0 m2, tanpa koreksi  10084.0 m2
Jepang        benar   9999.9 m2, tanpa koreksi  12360.7 m2
Norwegia      benar   9999.9 m2, tanpa koreksi  20000.0 m2`,
      catatan: `Di Jawa kelupaannya hanya 0,8%, sehingga mudah tidak ketahuan. Di Norwegia hasilnya dua kali lipat. Kesalahan yang tidak terlihat di tempat kamu menguji adalah yang paling berbahaya.

GPS ponsel meleset 3–5 m per titik, jadi untuk halaman kecil galat itu jauh lebih besar daripada pilihan rumusnya.`
    },
    {
      petunjuk: 'Tulis aliran keluar setiap kotak, lalu jumlahkan.',
      jawab: `Dua kotak bertetangga A dan B berbagi satu dinding. Aliran keluar dari A lewat dinding itu adalah +q. Bagi B, aliran yang sama **masuk**, jadi keluarnya −q. Jumlahnya nol, berapa pun q.

Setelah semua kotak dijumlahkan, hanya dinding luar yang tersisa.

Metode volume hingga menghitung **satu** angka q untuk setiap dinding, lalu mengurangkannya dari satu kotak dan menambahkannya ke tetangganya. Walaupun q-nya meleset, massanya tidak pernah bertambah atau hilang. Ia hanya bisa salah tempat.

Prinsip yang sama dipakai di pembukuan: setiap transfer dicatat dua kali, dengan tanda berlawanan.`
    }
  ]
});
