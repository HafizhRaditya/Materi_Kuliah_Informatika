/* ============================================================
   fisika-2.js — materi Fisika 2
   (Teknik Komputer semester 4)

   Mata kuliah ini TIDAK ada di Informatika. Pokok bahasannya
   mengikuti silabus Teknik Komputer Undip (2020 dan 2024),
   ITS (2023), dan Universitas Brawijaya (2024), dengan rujukan:

     - Halliday, Resnick & Walker, "Fundamentals of Physics"
     - Griffiths, "Introduction to Electrodynamics"
     - OpenStax, "University Physics Volume 2 dan 3"
       (tersedia bebas dari penerbitnya)

   Dioda, transistor, dan rangkaiannya dibahas di Elektronika
   Dasar. Di sini yang dijelaskan adalah KENAPA mereka bekerja.
   Bagian proyek yang belum pernah dikerjakan ditulis apa adanya
   sebagai percobaan untuk catatan ini.
   ============================================================ */

TOPICS.push({
  id: 'fis2-medan',
  judul: 'Muatan, Medan & Potensial Listrik',
  kategori: 'fisika-2',
  tag: ['hukum Coulomb', 'medan listrik', 'potensial', 'hukum Gauss', 'tegangan', 'garis medan', 'pelindung Faraday'],
  ringkas: 'Muatan mengubah ruang di sekitarnya. Medan adalah perubahan itu, dan tegangan adalah "ketinggiannya".',

  fungsi: `**Menjelaskan apa yang sebenarnya mendorong elektron di setiap kabel, layar sentuh, dan chip.**

Terpakai di:

- **Layar sentuh kapasitif**
- **Transistor**: medan di gerbangnya membuka jalan
- **Listrik statis** yang merusak RAM
- **Pelindung** kabel dan casing logam`,

  feynman: {
    inti: `Gosok penggaris plastik ke rambut, dekatkan ke sobekan kertas. Kertasnya melompat, padahal tidak tersentuh. Bagaimana penggaris "tahu" ada kertas di sana?

Jawabannya: penggaris yang bermuatan **mengubah ruang** di sekitarnya, bahkan sebelum kertasnya datang. Perubahan itu disebut **medan listrik**. Kertas hanya merasakan medan di tempatnya berada.

Bayangkan karpet karet yang ditekan. Muatan positif membuat **bukit**, muatan negatif membuat **lembah**. Muatan positif lain menggelinding turun dari bukit. Ketinggian karpetnya adalah **potensial** (volt), dan kemiringannya adalah **medan** (volt per meter).

Jadi baterai 9 volt adalah mesin yang menjaga satu ujung selalu 9 "tingkat" lebih tinggi daripada ujung lainnya. Elektron hanya menggelinding.`,
    istilah: [
      { awam: 'perubahan ruang di sekitar muatan', teknis: 'medan listrik' },
      { awam: 'ketinggian di karpet', teknis: 'potensial (volt)' },
      { awam: 'jumlah medan yang menembus permukaan', teknis: 'fluks listrik' },
      { awam: 'ruang kosong di dalam logam bebas medan', teknis: 'sangkar Faraday' },
      { awam: 'pelepasan muatan statis', teknis: 'ESD' }
    ],
    uji: [
      'Kenapa burung aman bertengger di kabel tegangan tinggi?',
      'Kenapa medan di dalam logam yang tenang selalu nol?',
      'Kenapa petir memilih benda yang runcing?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung gaya dan medan beberapa muatan, menggambar potensialnya, dan memakai hukum Gauss untuk bentuk yang simetris.',
    alat: ['Penggaris plastik dan sobekan kertas', 'Aluminium foil dan ponsel', 'Python'],
    langkah: [
      { judul: 'Gambar muatannya', isi: 'Tandai plus dan minus, lalu jaraknya.' },
      { judul: 'Hitung satu per satu', isi: 'Medan setiap muatan, sebagai vektor.' },
      { judul: 'Jumlahkan komponennya', isi: 'Bukan besarnya.' },
      { judul: 'Untuk potensial', isi: 'Jumlahkan angkanya langsung, tanpa arah. Jauh lebih mudah.' },
      { judul: 'Coba sangkar Faraday', isi: 'Bungkus ponsel rapat dengan foil, lalu telepon.' }
    ],
    cek: [
      'Satuan mikro dan nano sudah diubah',
      'Medan mengarah dari potensial tinggi ke rendah',
      'Hasil Gauss dipakai hanya kalau bentuknya simetris'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: medan dijumlah sebagai panah, potensial sebagai angka',

  konsep: `
**Hukum Coulomb**: \`F = k·q₁q₂/r²\`, dengan k = 9 × 10⁹ N·m²/C²

Muatan satu elektron: −1,6 × 10⁻¹⁹ C. Listrik jauh lebih kuat daripada gravitasi: antara dua proton, 10³⁶ kali.

**Medan**: \`E = F/q = kQ/r²\`, arahnya menjauhi muatan positif. Medan dari banyak muatan dijumlahkan sebagai **vektor**.

**Potensial**: \`V = kQ/r\`, dijumlahkan sebagai **angka**. Kerja memindahkan muatan: \`W = q·ΔV\`

Hubungannya: \`E = −∇V\`. Medan menunjuk ke arah potensial turun paling curam. Untuk dua pelat sejajar: \`E = V/d\`.

**Hukum Gauss**: \`∮ E·dA = Q_dalam/ε₀\`

| Bentuk | Medan |
|---|---|
| Titik atau bola (di luar) | kQ/r² |
| Kawat panjang | λ/(2πε₀r) |
| Pelat luas | σ/(2ε₀), tidak bergantung jarak |
| Antara dua pelat | σ/ε₀ |
| Di dalam konduktor | 0 |

**Konduktor yang tenang**

- Muatannya berkumpul di permukaan
- Seluruhnya bertegangan sama
- Medan terkuat di bagian yang **runcing**
- Rongga di dalamnya terlindung

**Udara menyerah** di sekitar 3 juta V/m, yaitu 3 kV per milimeter. Percikan sepanjang 5 mm dari jarimu ke gagang pintu berarti sekitar 15.000 volt. Kamu baru merasakannya di atas 3.000 V, sedangkan chip bisa rusak pada 100 V.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`K = 8.99e9
def medan(muatan, x, y):
    ex = ey = v = 0.0
    for q, a, b in muatan:                           # besar muatan dan letaknya
        dx, dy = x - a, y - b
        r = (dx * dx + dy * dy) ** 0.5
        e = K * q / r ** 2
        ex += e * dx / r                              # arah = (dx, dy) / r
        ey += e * dy / r
        v += K * q / r                                # tidak punya arah
    return ex, ey, v`,
      penjelasan: `
Untuk medan, setiap muatan menyumbang **panah**. Panahnya harus diurai dulu menjadi bagian mendatar dan tegak. \`dx / r\` adalah cosinus sudutnya, tanpa perlu menghitung sudut sama sekali.

Untuk potensial, cukup satu baris. Tandanya mengikuti tanda muatan.

Karena itulah soal yang sulit lewat gaya sering mudah lewat potensial: cari V dulu di semua tempat, lalu medannya tinggal kemiringannya.
`
    }
  ],

  kode: {
    python: String.raw`# Gaya listrik lawan gravitasi, titik tenang, medan dari potensial, dan ujung runcing
import math
K = 8.99e9
def medan(m, x, y):
    ex = ey = v = 0.0
    for q, a, b in m:
        dx, dy = x - a, y - b; r = math.hypot(dx, dy)
        ex += K * q * dx / r ** 3; ey += K * q * dy / r ** 3; v += K * q / r
    return ex, ey, v
e, mp, G = 1.602e-19, 1.673e-27, 6.674e-11
print(f"1) Dua proton: gaya listrik / gravitasi = {K * e * e / (G * mp * mp):.1e}")

print("\n2) Muatan +4 nC di x = 0 dan +1 nC di x = 30 cm")
m = [(4e-9, 0, 0), (1e-9, 0.3, 0)]
for x in (0.1, 0.15, 0.2, 0.25): ex, _, v = medan(m, x, 0); print(f"   x = {x * 100:4.0f} cm: medan {round(ex) + 0:+6d} V/m, potensial {v:6.0f} V")
print("   medannya nol di 20 cm, tetapi potensialnya TIDAK nol")

print("\n3) Dipol +-1 nC berjarak 2 cm: medan dari rumus dan dari kemiringan potensial")
d = [(1e-9, 0.01, 0), (-1e-9, -0.01, 0)]
for p in ((0.05, 0), (0, 0.05), (0.03, 0.04)):
    ex, ey, _ = medan(d, *p); h = 1e-6
    gx = -(medan(d, p[0] + h, p[1])[2] - medan(d, p[0] - h, p[1])[2]) / (2 * h)
    gy = -(medan(d, p[0], p[1] + h)[2] - medan(d, p[0], p[1] - h)[2]) / (2 * h)
    print(f"   {str(p):<13} rumus ({round(ex):+6d}, {round(ey):+6d})   -grad V ({round(gx):+6d}, {round(gy):+6d})")
a, b = (math.hypot(*medan(d, r, 0)[:2]) for r in (0.1, 0.2))
print(f"   menjauh 2x, medan dipol menjadi 1/{a / b:.1f} (muatan tunggal hanya 1/4)")

print("\n4) Dua bola logam disambung kawat pada 10.000 V: mana yang lebih dulu memercik?")
for R in (0.10, 0.01, 0.002):
    E = 10000 / R
    print(f"   jari-jari {R * 1000:>5.0f} mm: medan di permukaan {E / 1e6:.1f} juta V/m {'<- udara menyerah (3 juta)' if E > 3e6 else ''}")

print("\n5) Percikan jari ke gagang pintu")
for mm in (1, 5, 10): print(f"   {mm:>2} mm -> sekitar {3000 * mm:,} V")`
  },

  output: `1) Dua proton: gaya listrik / gravitasi = 1.2e+36

2) Muatan +4 nC di x = 0 dan +1 nC di x = 30 cm
   x =   10 cm: medan  +3371 V/m, potensial    405 V
   x =   15 cm: medan  +1199 V/m, potensial    300 V
   x =   20 cm: medan     +0 V/m, potensial    270 V
   x =   25 cm: medan  -3021 V/m, potensial    324 V
   medannya nol di 20 cm, tetapi potensialnya TIDAK nol

3) Dipol +-1 nC berjarak 2 cm: medan dari rumus dan dari kemiringan potensial
   (0.05, 0)     rumus ( +3122,     +0)   -grad V ( +3122,     +0)
   (0, 0.05)     rumus ( -1356,     +0)   -grad V ( -1356,     +0)
   (0.03, 0.04)  rumus (   +24,  +2034)   -grad V (   +24,  +2034)
   menjauh 2x, medan dipol menjadi 1/8.1 (muatan tunggal hanya 1/4)

4) Dua bola logam disambung kawat pada 10.000 V: mana yang lebih dulu memercik?
   jari-jari   100 mm: medan di permukaan 0.1 juta V/m 
   jari-jari    10 mm: medan di permukaan 1.0 juta V/m 
   jari-jari     2 mm: medan di permukaan 5.0 juta V/m <- udara menyerah (3 juta)

5) Percikan jari ke gagang pintu
    1 mm -> sekitar 3,000 V
    5 mm -> sekitar 15,000 V
   10 mm -> sekitar 30,000 V`,

  proyek: [
    {
      nama: 'RAM dua keping di laptopku (pengamatan perangkat keras)',
      isi: `Laptopku memakai dua keping RAM 8 GB. Kalau suatu saat aku menggantinya sendiri, musuh yang tidak terlihat adalah tubuhku.

Berjalan di karpet pada hari kering bisa memberi tubuh ribuan volt. Aku baru **merasakan** percikannya di atas 3.000 V, sedangkan lapisan isolator di gerbang transistor tebalnya hanya beberapa nanometer. Dengan E = V/d, 5 volt saja pada 2 nm sudah berarti 2,5 miliar V/m, jauh di atas batas kebanyakan isolator.

Pelindungnya sederhana dan masuk akal dari halaman ini: buat **potensial tubuh dan casing sama** sebelum menyentuh apa pun. Sentuh bagian logam casing dulu, pakai gelang antistatis, dan pegang RAM di tepinya. Bukan muatannya yang merusak, melainkan **beda** potensialnya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menjumlahkan besar medan tanpa arah.', kenapa: 'Dua medan berlawanan seharusnya saling mengurangi.', benar: 'Uraikan ke komponen x dan y.' },
    { salah: 'Mengira medan nol berarti potensial nol.', kenapa: 'Di tengah dua muatan positif medannya nol, potensialnya tinggi.', benar: 'Medan adalah kemiringan, bukan ketinggian.' },
    { salah: 'Memakai kQ/r² untuk kawat panjang.', kenapa: 'Medan kawat mengecil dengan 1/r.', benar: 'Pilih rumus sesuai bentuk.' },
    { salah: 'Membungkus ponsel dengan foil berlubang lalu heran masih berdering.', kenapa: 'Celah yang panjang meloloskan gelombang.', benar: 'Bungkus rapat, semua sambungan bersentuhan.' }
  ],

  analogi: `Bayangkan **peta ketinggian gunung**.

Garis kontur adalah **garis tegangan sama**. Berjalan di sepanjangnya tidak butuh tenaga. Kemiringan lerengnya adalah **medan**: makin rapat garisnya, makin curam.

Burung di kabel 20.000 volt aman karena kedua kakinya berada di ketinggian yang **sama**. Yang berbahaya bukan tempat yang tinggi, melainkan **jatuh** dari tinggi ke rendah lewat tubuhmu.`,

  latihan: [
    'Dua muatan +2 µC dan −3 µC berjarak 30 cm. Hitung gayanya. Tarik atau tolak?',
    'Dua pelat sejajar berjarak 2 mm diberi 12 V. Berapa medannya, dan berapa gaya pada satu elektron?',
    'Di mana di antara muatan +9q dan +q (jarak 40 cm) medannya nol?',
    'Tulis program yang menggambar peta potensial dua muatan dengan huruf, lalu tandai garis nolnya.',
    'Kabel koaksial punya inti dan selubung dengan muatan berlawanan sama besar. Pakai Gauss untuk menjelaskan kenapa medan di luar kabel nol, dan apa untungnya.'
  ],
  kunci: [
    {
      petunjuk: 'F = kq₁q₂/r², dengan r dalam meter.',
      jawab: `9×10⁹ × 2×10⁻⁶ × 3×10⁻⁶ / 0,09 = **0,6 N**, tarik-menarik.

Itu setara berat 60 gram, dari muatan yang sangat sedikit.`
    },
    {
      petunjuk: 'E = V/d, lalu F = qE.',
      jawab: `12/0,002 = **6.000 V/m**

F = 1,6×10⁻¹⁹ × 6.000 = **9,6 × 10⁻¹⁶ N**. Kecil, tetapi massa elektron hanya 9,1×10⁻³¹ kg, sehingga percepatannya 10¹⁵ m/s².`
    },
    {
      petunjuk: 'Medan keduanya harus sama besar.',
      jawab: `9/x² = 1/(40 − x)², jadi 3/x = 1/(40 − x), dan x = **30 cm** dari muatan +9q.

Periksa: 9/900 = 0,01 dan 1/100 = 0,01 ✓`
    },
    {
      petunjuk: 'Hitung V di setiap petak, lalu pilih huruf menurut nilainya.',
      bahasa: 'python',
      kode: `import math
def V(x, y, m): return sum(9 * q / max(0.6, math.hypot(x - a, y - b)) for q, a, b in m)
m = [(3, -7, 0), (-1, 7, 0)]
print("muatan +3 (kiri) dan -1 (kanan); # tinggi, + positif, 0 mendekati nol, - negatif")
for y in range(6, -7, -2):
    b = ""
    for x in range(-18, 19):
        v = V(x, y / 1.0, m)
        b += "#" if v > 6 else "0" if abs(v) < 0.35 else "+" if v > 0 else "-"
    print("  " + b)
kanan = next(x / 100 for x in range(701, 3000) if V(x / 100, 0, m) > 0)
kiri = next(x / 100 for x in range(-600, 700) if V(x / 100, 0, m) < 0)
print(f"potensial nol di sumbu: x = {kiri:.1f} dan x = {kanan:.1f}")`,
      keluaran: `muatan +3 (kiri) dan -1 (kanan); # tinggi, + positif, 0 mendekati nol, - negatif
  +++++++++++++++++++++++++000000000000
  +++++++++++#+++++++++++00---000000000
  ++++++++#######+++++++0-------0000000
  +++++++########+++++++---------000000
  ++++++++#######+++++++0-------0000000
  +++++++++++#+++++++++++00---000000000
  +++++++++++++++++++++++++000000000000
potensial nol di sumbu: x = 3.5 dan x = 14.0`,
      catatan: 'Garis nolnya melingkari muatan yang lebih lemah. Di luar lingkaran itu, muatan yang kuat menang di mana-mana.'
    },
    {
      petunjuk: 'Ambil permukaan tabung yang membungkus seluruh kabel.',
      jawab: `Muatan di dalam tabung itu +q dari inti dan −q dari selubung: jumlahnya **nol**. Karena bentuknya simetris, medannya juga nol di semua titik di luar.

Untungnya:

1. Sinyal di dalamnya tidak mengganggu kabel tetangga
2. Gangguan dari luar juga tidak masuk, karena selubungnya melindungi
3. Kabel boleh ditempel ke logam tanpa mengubah sifatnya

Itulah alasan antena TV dan alat ukur memakai koaksial, bukan dua kabel sejajar.`
    }
  ]
});

TOPICS.push({
  id: 'fis2-kapasitor',
  judul: 'Kapasitor, Dielektrik & Arus di Dalam Kawat',
  kategori: 'fisika-2',
  tag: ['kapasitor', 'dielektrik', 'energi medan', 'hambatan jenis', 'kecepatan hanyut', 'DRAM', 'layar sentuh', 'superkapasitor'],
  ringkas: 'Dua pelat yang tidak bersentuhan bisa menyimpan tenaga, mengingat bit, dan merasakan jari.',

  fungsi: `**Memahami penyimpan muatan yang ada di setiap chip dan papan, dan kenapa arus bisa "instan" padahal elektronnya lambat.**

Terpakai di:

- **DRAM**: setiap bit adalah satu kapasitor kecil
- **Layar sentuh**: jarimu menjadi pelat kedua
- **Lampu kilat dan defibrilator**
- **Kapasitor penstabil** di samping setiap chip`,

  feynman: {
    inti: `Letakkan dua lembar aluminium berhadapan tanpa bersentuhan. Sambungkan ke baterai. Elektron berkumpul di satu lembar dan pergi dari lembar satunya. Keduanya saling **menarik** lewat celah, tetapi tidak bisa menyeberang. Cabut baterainya: muatannya tetap di sana. Kamu baru saja menyimpan tenaga.

Mau menyimpan lebih banyak? Perbesar lembarannya, dekatkan jaraknya, atau selipkan bahan yang "membantu" di antaranya, seperti plastik atau keramik.

Sekarang teka-teki: kamu menekan saklar dan lampunya langsung menyala. Secepat apa elektronnya bergerak? Ternyata lebih lambat daripada **siput**, kurang dari satu milimeter per detik.

Yang cepat bukan elektronnya, melainkan **dorongannya**. Seperti selang yang sudah penuh air: begitu keran dibuka, air di ujung langsung keluar, walaupun air dari keran belum sampai.`,
    istilah: [
      { awam: 'kemampuan menyimpan muatan', teknis: 'kapasitansi (farad)' },
      { awam: 'bahan pembantu di antara pelat', teknis: 'dielektrik' },
      { awam: 'kecepatan rata-rata elektron', teknis: 'kecepatan hanyut (drift)' },
      { awam: 'sifat bahan menahan arus', teknis: 'hambatan jenis' },
      { awam: 'mengisi ulang sebelum bocor habis', teknis: 'refresh' }
    ],
    uji: [
      'Kenapa energi kapasitor ½QV, bukan QV?',
      'Kenapa DRAM harus diisi ulang, sedangkan SRAM tidak?',
      'Kenapa layar sentuh tidak bereaksi pada sarung tangan wol?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung kapasitansi, energi, umur muatan sel DRAM, dan hambatan jalur di papan sirkuit.',
    alat: ['Aluminium foil dan plastik pembungkus', 'Multimeter dengan mode kapasitansi', 'Python'],
    langkah: [
      { judul: 'Ukur bentuknya', isi: 'Luas dalam m², jarak dalam meter.' },
      { judul: 'Pakai C = εᵣε₀A/d', isi: 'Lalu periksa besarannya: pF, nF, atau µF?' },
      { judul: 'Hitung energinya', isi: '½CV².' },
      { judul: 'Buat sendiri', isi: 'Dua foil seukuran A4 dengan plastik pembungkus di antaranya.' },
      { judul: 'Bandingkan dengan multimeter', isi: 'Celah udara biasanya membuat hasilnya lebih kecil.' }
    ],
    cek: [
      'Satuan jarak mikron sudah diubah ke meter',
      'Tegangan tembus dielektriknya tidak dilewati',
      'Kapasitor besar dikosongkan dulu sebelum disentuh'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: berapa lama satu bit DRAM bertahan?',

  konsep: `
**Kapasitansi**: \`C = Q/V\`, dan untuk pelat sejajar \`C = εᵣ·ε₀·A/d\` (ε₀ = 8,85 × 10⁻¹² F/m)

| Bahan | εᵣ | Tegangan tembus |
|---|---|---|
| Udara | 1 | 3 kV/mm |
| Plastik | 2–3 | 20–60 kV/mm |
| Kaca, FR-4 | 4–5 | 20 kV/mm |
| Keramik kelas II | 1.000–10.000 | turun dengan tegangan |
| Air | 80 | |

**Energi**: \`U = ½CV² = ½QV\`. Setengahnya karena muatan pertama masuk tanpa perlawanan dan yang terakhir melawan tegangan penuh. Letaknya di **medannya**: \`u = ½εE²\` per meter kubik.

**Gabungan**: paralel dijumlah, seri seperti hambatan paralel. (Kebalikan dari hambatan.)

**Arus**: \`I = n·q·A·v\`. Untuk tembaga, n = 8,5 × 10²⁸ elektron per m³. Banyak sekali, sehingga masing-masing cukup bergerak pelan.

**Hambatan**: \`R = ρL/A\`

| Bahan | ρ (Ω·m) |
|---|---|
| Perak | 1,6 × 10⁻⁸ |
| Tembaga | 1,7 × 10⁻⁸ |
| Aluminium | 2,7 × 10⁻⁸ |
| Nikrom | 1,1 × 10⁻⁶ |
| Silikon murni | 2.000 |
| Kaca | 10¹² |

Hambatan tembaga naik 0,39% setiap derajat.

**Sel DRAM**: sekitar 10 fF pada 1,1 V. Itu hanya sekitar 70.000 elektron, dan mereka bocor. Karena itu setiap baris dibaca dan ditulis ulang setiap 64 ms (32 ms kalau panas).

**Layar sentuh**: kisi elektroda di bawah kaca. Jari yang mendekat mengubah kapasitansinya sekitar 1 pF atau kurang. Chip-nya mengukur perubahan itu lebih dari seratus kali per detik.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`E0 = 8.85e-12; q = 1.602e-19

def umur(C, V, bocor, ambang=0.5):
    """Lama sampai tegangan turun ke 'ambang' kali semula, dengan arus bocor tetap."""
    muatan = C * V
    hilang = muatan * (1 - ambang)
    return hilang / bocor                              # detik = coulomb / ampere

jumlah = 10e-15 * 1.1 / q                               # elektron di satu sel`,
      penjelasan: `
\`Q = CV\` lalu \`t = Q/I\`. Hanya dua pembagian, tetapi hasilnya menjelaskan rancangan seluruh memori komputer.

\`ambang\` adalah batas penguat pembaca masih bisa membedakan 1 dan 0. Penguat itu membandingkan sel dengan tegangan setengah, jadi sel tidak perlu kosong untuk salah dibaca.

Arus bocor naik kira-kira dua kali lipat setiap 10 °C. Itu sebabnya RAM yang panas harus diisi ulang dua kali lebih sering.
`
    }
  ],

  kode: {
    python: String.raw`# Kapasitor foil, sel DRAM dan suhu, elektron yang lambat, serta jalur papan sirkuit
import math
E0, q = 8.85e-12, 1.602e-19
def C(er, luas, jarak): return er * E0 * luas / jarak
print("1) Dari mana farad berasal?")
for nama, er, A, d in (("dua foil A4, plastik 10 um", 2.3, 0.21 * 0.297, 10e-6), ("dua foil A4, celah udara 1 mm", 1, 0.21 * 0.297, 1e-3), ("keramik 0402: 100 lapis, 2 um", 3000, 100 * 0.3e-6, 2e-6), ("ujung jari di atas kaca 1 mm", 6, 0.5e-4, 1e-3)):
    c = C(er, A, d); print(f"   {nama:<31} {c * 1e9:9.4g} nF")

print("\n2) Energi yang disimpan")
for nama, c, v in (("sel DRAM", 10e-15, 1.1), ("penstabil 100 nF", 100e-9, 3.3), ("catu daya 400 uF", 400e-6, 325), ("defibrilator 150 uF", 150e-6, 1700), ("superkapasitor 100 F", 100, 2.7)):
    print(f"   {nama:<21} {0.5 * c * v * v:10.3g} J")

print("\n3) Satu sel DRAM 10 fF pada 1,1 V")
print(f"   isinya {10e-15 * 1.1 / q:,.0f} elektron")
for suhu in (45, 65, 85, 95):
    I = 2e-15 * 2 ** ((suhu - 45) / 10)
    t = 10e-15 * 1.1 * 0.5 / I
    print(f"   {suhu} C: bocor {I * 1e15:5.0f} fA, bertahan {t * 1000:5.0f} ms")
print("   ini sel rata-rata; pabrik menjamin sel TERBURUK, jadi jatahnya 64 ms (32 ms di atas 85 C)")

print("\n4) Kecepatan elektron di kabel 1,5 mm2 yang mengalirkan 5 A")
v = 5 / (8.5e28 * q * 1.5e-6)
print(f"   {v * 1000:.2f} mm per detik; menempuh kabel 5 m butuh {5 / v / 3600:.1f} jam")
print(f"   dorongannya sampai dalam {5 / 2e8 * 1e9:.0f} ns")

print("\n5) Jalur tembaga papan sirkuit, tebal 35 um, panjang 10 cm")
for lebar in (0.2, 1, 3):
    R = 1.7e-8 * 0.1 / (lebar * 1e-3 * 35e-6)
    print(f"   lebar {lebar} mm: {R * 1000:6.1f} mOhm, pada 2 A turun {2 * R * 1000:5.0f} mV dan panas {4 * R:.2f} W")`
  },

  output: `1) Dari mana farad berasal?
   dua foil A4, plastik 10 um            127 nF
   dua foil A4, celah udara 1 mm       0.552 nF
   keramik 0402: 100 lapis, 2 um       398.2 nF
   ujung jari di atas kaca 1 mm     0.002655 nF

2) Energi yang disimpan
   sel DRAM                6.05e-15 J
   penstabil 100 nF        5.44e-07 J
   catu daya 400 uF            21.1 J
   defibrilator 150 uF          217 J
   superkapasitor 100 F         364 J

3) Satu sel DRAM 10 fF pada 1,1 V
   isinya 68,664 elektron
   45 C: bocor     2 fA, bertahan  2750 ms
   65 C: bocor     8 fA, bertahan   688 ms
   85 C: bocor    32 fA, bertahan   172 ms
   95 C: bocor    64 fA, bertahan    86 ms
   ini sel rata-rata; pabrik menjamin sel TERBURUK, jadi jatahnya 64 ms (32 ms di atas 85 C)

4) Kecepatan elektron di kabel 1,5 mm2 yang mengalirkan 5 A
   0.24 mm per detik; menempuh kabel 5 m butuh 5.7 jam
   dorongannya sampai dalam 25 ns

5) Jalur tembaga papan sirkuit, tebal 35 um, panjang 10 cm
   lebar 0.2 mm:  242.9 mOhm, pada 2 A turun   486 mV dan panas 0.97 W
   lebar 1 mm:   48.6 mOhm, pada 2 A turun    97 mV dan panas 0.19 W
   lebar 3 mm:   16.2 mOhm, pada 2 A turun    32 mV dan panas 0.06 W`,

  proyek: [
    {
      nama: 'Kenapa RAM laptopku rela dibaca berkali-kali (pengamatan perangkat keras)',
      isi: `Laptopku punya RAM 16 GB, artinya sekitar **137 miliar** kapasitor kecil. Masing-masing menyimpan puluhan ribu elektron, dan semuanya bocor.

Setiap 64 milidetik, seluruh isinya harus dibaca dan ditulis ulang, tanpa henti, bahkan saat laptopnya diam. Itu sebabnya **mode tidur** masih memakan baterai sedikit demi sedikit: prosesornya mati, tetapi RAM-nya harus terus disegarkan. Hibernasi menyalin isi RAM ke SSD supaya penyegaran itu bisa dihentikan.

Baterai laptopku kesehatannya sekitar 61% menurut penunjuk yang kurang bisa dipercaya. Kalau aku akan meninggalkannya semalaman, hibernasi lebih aman daripada tidur, dan alasannya sekarang bisa dihitung sampai ke jumlah elektronnya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menyentuh kapasitor catu daya yang sudah dicabut.', kenapa: '400 µF pada 325 V menyimpan 21 joule, dan bisa bertahan bermenit-menit.', benar: 'Kosongkan lewat hambatan, lalu ukur.' },
    { salah: 'Menjumlahkan kapasitor seri.', kenapa: 'Seri mengecilkan, paralel yang menjumlahkan.', benar: 'Kebalikan dari hambatan.' },
    { salah: 'Mengira nilai kapasitor keramik tetap.', kenapa: 'Keramik X5R bisa kehilangan lebih dari separuh nilainya di dekat tegangan maksimumnya.', benar: 'Pilih tegangan dua kali lipat, dan baca grafiknya.' },
    { salah: 'Mengira elektron melesat dari sakelar ke lampu.', kenapa: 'Lajunya di bawah 1 mm per detik.', benar: 'Yang cepat adalah medannya.' }
  ],

  analogi: `Bayangkan **balon di dalam pipa air** yang membagi pipa menjadi dua.

Pompa mendorong air di satu sisi. Balonnya melengkung, dan air di sisi lain terdorong keluar. Tidak ada setetes pun yang menembus balon, tetapi untuk sesaat **ada aliran** di kedua sisi.

Makin melengkung, makin kuat balonnya melawan. Kalau pompanya mati, balon mendorong airnya kembali. Kalau terlalu keras, balonnya **pecah**: itulah tegangan tembus.`,

  latihan: [
    'Kapasitor 470 µF diisi sampai 16 V. Berapa muatan dan energinya?',
    'Dua kapasitor 10 µF dipasang seri, lalu paralel. Berapa masing-masing?',
    'Kabel tembaga 2 × 20 m berpenampang 1,5 mm² memberi daya 10 A. Berapa volt yang hilang di jalan?',
    'Tulis simulasi sel DRAM: 100.000 sel dengan arus bocor acak, lalu cari selang penyegaran terpanjang supaya tidak ada yang salah.',
    'Kapasitor 1 (100 µF, 10 V) disambungkan ke kapasitor 2 yang kosong (100 µF). Berapa tegangan akhirnya? Hitung energi sebelum dan sesudah. Ke mana hilangnya?'
  ],
  kunci: [
    {
      petunjuk: 'Q = CV dan U = ½CV².',
      jawab: `Q = 470×10⁻⁶ × 16 = **7,5 mC**

U = 0,5 × 470×10⁻⁶ × 256 = **60 mJ**`
    },
    {
      petunjuk: 'Seri: kebalikannya dijumlah. Paralel: langsung dijumlah.',
      jawab: `Seri: 10 × 10/20 = **5 µF**, dengan ketahanan tegangan dua kali lipat.

Paralel: **20 µF**`
    },
    {
      petunjuk: 'R = ρL/A dengan panjang pergi dan pulang.',
      jawab: `1,7×10⁻⁸ × 40 / 1,5×10⁻⁶ = 0,453 Ω

Hilang: **4,5 V**, dan panasnya 45 W di sepanjang kabel. Untuk 230 V masih boleh (2%). Untuk 12 V ini bencana.`
    },
    {
      petunjuk: 'Yang menentukan bukan sel rata-rata, melainkan yang terburuk.',
      bahasa: 'python',
      kode: `import random, math
random.seed(2)
C, V, AMBANG = 10e-15, 1.1, 0.5
sel = [10e-15 * random.lognormvariate(0, 0.55) for _ in range(100000)]      # arus bocor setiap sel
umur = sorted(C * V * AMBANG / i * 1000 for i in sel)
print(f"rata-rata {sum(umur) / len(umur):.0f} ms, terburuk {umur[0]:.0f} ms, terbaik {umur[-1]:.0f} ms")
for selang in (256, 128, 64, 32):
    gagal = sum(u < selang for u in umur)
    print(f"disegarkan tiap {selang:>3} ms: {gagal} sel salah dari {len(umur):,}")
print(f"kalau 100 sel terburuk diganti cadangan: cukup tiap {umur[100]:.0f} ms")`,
      keluaran: `rata-rata 641 ms, terburuk 50 ms, terbaik 6772 ms
disegarkan tiap 256 ms: 8068 sel salah dari 100,000
disegarkan tiap 128 ms: 397 sel salah dari 100,000
disegarkan tiap  64 ms: 5 sel salah dari 100,000
disegarkan tiap  32 ms: 0 sel salah dari 100,000
kalau 100 sel terburuk diganti cadangan: cukup tiap 101 ms`,
      catatan: 'Inilah alasan pabrik memasang **baris cadangan** di setiap chip. Mengganti seperseribu sel yang paling buruk memperpanjang selangnya, sehingga semua sel lain ikut hemat daya.'
    },
    {
      petunjuk: 'Muatannya tetap. Tegangannya terbagi.',
      jawab: `Muatan: 100 µF × 10 V = 1 mC, terbagi ke 200 µF: **5 V**

Energi awal: 5 mJ. Energi akhir: 0,5 × 200×10⁻⁶ × 25 = 2,5 mJ. **Setengahnya hilang.**

Hilangnya menjadi panas di kabel penghubung. Yang mengejutkan: jumlahnya **selalu** setengah, berapa pun kecil hambatannya. Kalau hambatannya lebih kecil, arusnya lebih besar dan waktunya lebih singkat, dengan hasil sama.

Akibatnya nyata: setiap kali gerbang logika di prosesor berubah, setengah energinya terbuang dengan cara ini. Itu asal rumus daya CPU, \`P ∝ C·V²·f\`.`
    }
  ]
});

TOPICS.push({
  id: 'fis2-magnet',
  judul: 'Medan Magnet, Gaya Lorentz & Motor',
  kategori: 'fisika-2',
  tag: ['medan magnet', 'gaya Lorentz', 'Biot-Savart', 'hukum Ampere', 'motor listrik', 'efek Hall', 'solenoida', 'feromagnet'],
  ringkas: 'Arus membuat medan magnet, dan medan magnet mendorong arus. Dua kalimat itu menggerakkan semua motor di dunia.',

  fungsi: `**Mengubah listrik menjadi gerak, dan membaca gerak menjadi listrik.**

Terpakai di:

- **Kipas laptop, drone, dan mobil listrik**
- **Harddisk dan pita**: bit disimpan sebagai arah magnet
- **Sensor Hall**: mendeteksi penutup laptop yang ditutup
- **Pengeras suara dan relay**`,

  feynman: {
    inti: `Letakkan kompas di dekat kabel. Tidak terjadi apa-apa. Alirkan listrik: jarumnya **berbelok**. Penemuan ini pada tahun 1820 mengejutkan semua orang. Listrik dan magnet ternyata satu hal.

Medannya **melingkari** kawat, seperti cincin di jari. Genggam kawatnya dengan tangan kanan, ibu jari searah arus: jari-jarimu menunjukkan arah medannya.

Lalu kebalikannya: letakkan kawat berarus di dalam medan magnet lain. Kawatnya **terdorong**, ke arah yang tegak lurus terhadap keduanya. Aneh, tetapi sangat berguna. Lilitkan kawatnya menjadi kumparan, dan dorongannya menjadi **putaran**. Itulah motor.

Magnet batang pun sebenarnya arus. Di dalam besi, setiap atom adalah lingkaran arus kecil. Kalau semuanya menghadap arah yang sama, besinya menjadi magnet.`,
    istilah: [
      { awam: 'arus mendorong ke samping', teknis: 'gaya Lorentz' },
      { awam: 'medan melingkari kawat', teknis: 'aturan tangan kanan' },
      { awam: 'kumparan panjang', teknis: 'solenoida' },
      { awam: 'muatan terdorong ke tepi chip', teknis: 'efek Hall' },
      { awam: 'atom-atom searah', teknis: 'magnetisasi' }
    ],
    uji: [
      'Kenapa gaya magnet tidak pernah mempercepat atau memperlambat muatan?',
      'Kenapa memotong magnet tidak memberi kutub utara yang sendirian?',
      'Kenapa motor yang tertahan arusnya melonjak?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung medan kawat dan kumparan, gaya pada kawat, dan momen motor, lalu membuat motor paling sederhana.',
    alat: ['Baterai AA, magnet neodimium, kawat tembaga', 'Kompas di ponsel', 'Python'],
    langkah: [
      { judul: 'Gambar arahnya dulu', isi: 'Tangan kanan: jari ke arah v (atau I), tekuk ke B, ibu jari menunjukkan F.' },
      { judul: 'Pilih rumusnya', isi: 'Kawat lurus, lingkaran, atau solenoida.' },
      { judul: 'Hitung gayanya', isi: 'F = B·I·L·sin θ.' },
      { judul: 'Buat motor homopolar', isi: 'Sekrup, magnet, baterai, dan sepotong kawat.' },
      { judul: 'Ukur dengan ponsel', isi: 'Aplikasi magnetometer membaca µT. Dekatkan ke kabel adaptor.' }
    ],
    cek: [
      'Medan bumi (sekitar 45 µT) dikurangkan dari pengukuran',
      'Arah diperiksa dengan aturan tangan kanan',
      'Magnet kuat dijauhkan dari kartu dan harddisk'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: medan dari kawat berbentuk apa pun',

  konsep: `
**Sumber medan** (μ₀ = 4π × 10⁻⁷ T·m/A)

| Bentuk | B |
|---|---|
| Kawat lurus panjang | μ₀I/(2πr) |
| Pusat lingkaran, N lilit | μ₀NI/(2R) |
| Di dalam solenoida | μ₀(N/L)I |
| Solenoida berinti besi | μᵣ kali lebih besar (sampai jenuh, sekitar 2 T) |

| Contoh | Besar |
|---|---|
| Bumi | 25–65 µT |
| Magnet kulkas | 5 mT |
| Neodimium di permukaan | 0,3–0,5 T |
| MRI | 1,5–3 T |

**Biot–Savart** untuk bentuk apa pun: \`dB = (μ₀/4π)·I·dL × r̂/r²\`. **Ampere** untuk yang simetris: \`∮ B·dl = μ₀·I_dalam\`.

**Gaya**

- Pada muatan: \`F = q(E + v × B)\`
- Pada kawat: \`F = B·I·L·sin θ\`
- Dua kawat sejajar searah **saling menarik**

Karena gayanya selalu tegak lurus gerakan, muatan di medan seragam bergerak **melingkar**: \`r = mv/(qB)\`. Dipakai di pemisah isotop dan siklotron.

**Motor**: momen putar \`τ = N·B·I·A·sin θ\`. Saat berputar, kumparannya juga menghasilkan tegangan yang **melawan** (GGL balik): \`V = I·R + kₑ·ω\`

- Diam atau tertahan: GGL baliknya nol, arusnya V/R, sangat besar
- Tanpa beban: ω naik sampai GGL baliknya hampir sama dengan V

**Motor tanpa sikat** (kipas, drone): magnetnya yang berputar, dan kumparannya diam. Pengendali membalik arus menurut posisi rotor, yang dibaca sensor Hall.

**Efek Hall**: \`V = IB/(nqt)\`. Muatan yang lewat terdorong ke satu tepi, dan tegangannya sebanding dengan medan. Dipakai untuk mengukur arus tanpa memutus kabel.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def biot_savart(jalur, I, titik):
    """jalur: daftar titik (x, y, z) sepanjang kawat"""
    B = [0.0, 0.0, 0.0]
    for (x1, y1, z1), (x2, y2, z2) in zip(jalur, jalur[1:]):
        d = (x2 - x1, y2 - y1, z2 - z1)                                  # potongan kawat
        r = (titik[0] - (x1 + x2) / 2, titik[1] - (y1 + y2) / 2, titik[2] - (z1 + z2) / 2)
        j = (r[0] ** 2 + r[1] ** 2 + r[2] ** 2) ** 1.5
        s = (d[1] * r[2] - d[2] * r[1], d[2] * r[0] - d[0] * r[2], d[0] * r[1] - d[1] * r[0])   # d x r
        for k in range(3): B[k] += 1e-7 * I * s[k] / j                    # mu0 / 4 pi = 1e-7
    return B`,
      penjelasan: `
Setiap potongan kecil kawat menyumbang sedikit medan, dengan arah **tegak lurus** terhadap kawat dan garis ke titik pengamat. Itu yang dihitung perkalian silang di baris \`s\`.

Pangkat 1,5 terlihat aneh. Asalnya: \`r̂/r²\` ditulis sebagai \`r⃗/r³\`, dan r³ adalah (r²)^1,5. Dengan begitu tidak perlu menghitung akar dua kali.

Dengan fungsi ini kamu bisa menghitung medan kumparan persegi, spiral pengisi daya nirkabel, atau jalur di papan sirkuit, tanpa rumus khusus.
`
    }
  ],

  kode: {
    python: String.raw`# Medan dari berbagai kawat, elektron yang melingkar, motor kipas, dan sensor Hall
import math
M0 = 4e-7 * math.pi
def biot(j, I, p):
    B = [0.0] * 3
    for a, b in zip(j, j[1:]):
        d = [y - x for x, y in zip(a, b)]; r = [p[k] - (a[k] + b[k]) / 2 for k in range(3)]
        n = sum(v * v for v in r) ** 1.5
        s = (d[1] * r[2] - d[2] * r[1], d[2] * r[0] - d[0] * r[2], d[0] * r[1] - d[1] * r[0])
        for k in range(3): B[k] += 1e-7 * I * s[k] / n
    return B
print("1) Biot-Savart dibandingkan rumus")
kawat = [(0, 0, z / 100) for z in range(-1000, 1001)]
print(f"   kawat 10 A, jarak 5 cm: {math.hypot(*biot(kawat, 10, (0.05, 0, 0))) * 1e6:6.1f} uT, rumus {M0 * 10 / (2 * math.pi * 0.05) * 1e6:6.1f} uT  (bumi 45 uT)")
ling = [(0.1 * math.cos(t * math.pi / 180), 0.1 * math.sin(t * math.pi / 180), 0) for t in range(361)]
print(f"   lingkaran 10 cm, 1 A : {biot(ling, 1, (0, 0, 0))[2] * 1e6:6.2f} uT, rumus {M0 / 0.2 * 1e6:6.2f} uT")
sol = [(0.01 * math.cos(t * math.pi / 18), 0.01 * math.sin(t * math.pi / 18), t / 36 * 0.001 - 0.05) for t in range(3601)]
print(f"   solenoida 100 lilit 10 cm, 1 A: tengah {biot(sol, 1, (0, 0, 0))[2] * 1000:.3f} mT, ujung {biot(sol, 1, (0, 0, 0.05))[2] * 1000:.3f} mT, rumus {M0 * 1000 * 1000:.3f} mT")

print("\n2) Kabel ganda pergi-pulang 10 A berjarak 3 mm, diukur 5 cm darinya")
dua = [x - y for x, y in zip(biot([(0.0015, 0, z / 100) for z in range(-300, 301)], 10, (0.05, 0, 0)), biot([(-0.0015, 0, z / 100) for z in range(-300, 301)], 10, (0.05, 0, 0)))]
print(f"   medannya tinggal {math.hypot(*dua) * 1e6:.1f} uT: arus yang berlawanan saling menghapus")

print("\n3) Elektron 1.000 km/s di medan 1 mT")
m, q = 9.11e-31, 1.602e-19
x = y = 0.0; vx, vy = 1e6, 0.0; h = 1e-12; jauh = 0
w = q * 1e-3 / m
for _ in range(int(2 * math.pi / w / h)):
    c, s = math.cos(w * h), math.sin(w * h); vx, vy = vx * c - vy * s, vx * s + vy * c
    x += vx * h; y += vy * h; jauh = max(jauh, math.hypot(x, y))
print(f"   garis tengah {jauh * 1000:.2f} mm (rumus {2 * m * 1e6 / (q * 1e-3) * 1000:.2f} mm), laju akhir {math.hypot(vx, vy):,.0f} m/s: tidak berubah")

print("\n4) Kipas 5 V, R = 12 ohm, k = 0,009 V per rad/s")
for beban in (0, 0.5e-3, 1.5e-3, None):
    I = 5 / 12 if beban is None else 0.02 + beban / 0.009
    w = 0 if beban is None else (5 - I * 12) / 0.009
    print(f"   {'tertahan jari' if beban is None else f'beban {beban * 1000:.1f} mN.m':<16} arus {I * 1000:4.0f} mA, putaran {w * 30 / math.pi:5.0f} rpm, panas di kumparan {I * I * 12:.2f} W")

print("\n5) Sensor arus Hall: lempeng 0,1 mm, 5 mA, n = 1e22 per m3")
for ampere in (1, 5, 20):
    B = M0 * ampere / (2 * math.pi * 0.002) * 20
    print(f"   arus {ampere:>2} A -> {B * 1000:5.1f} mT -> {5e-3 * B / (1e22 * q * 1e-4) * 1000:.3f} mV")`
  },

  output: `1) Biot-Savart dibandingkan rumus
   kawat 10 A, jarak 5 cm:   40.0 uT, rumus   40.0 uT  (bumi 45 uT)
   lingkaran 10 cm, 1 A :   6.28 uT, rumus   6.28 uT
   solenoida 100 lilit 10 cm, 1 A: tengah 1.236 mT, ujung 0.627 mT, rumus 1.257 mT

2) Kabel ganda pergi-pulang 10 A berjarak 3 mm, diukur 5 cm darinya
   medannya tinggal 2.4 uT: arus yang berlawanan saling menghapus

3) Elektron 1.000 km/s di medan 1 mT
   garis tengah 11.37 mm (rumus 11.37 mm), laju akhir 1,000,000 m/s: tidak berubah

4) Kipas 5 V, R = 12 ohm, k = 0,009 V per rad/s
   beban 0.0 mN.m   arus   20 mA, putaran  5051 rpm, panas di kumparan 0.00 W
   beban 0.5 mN.m   arus   76 mA, putaran  4343 rpm, panas di kumparan 0.07 W
   beban 1.5 mN.m   arus  187 mA, putaran  2928 rpm, panas di kumparan 0.42 W
   tertahan jari    arus  417 mA, putaran     0 rpm, panas di kumparan 2.08 W

5) Sensor arus Hall: lempeng 0,1 mm, 5 mA, n = 1e22 per m3
   arus  1 A ->   2.0 mT -> 0.062 mV
   arus  5 A ->  10.0 mT -> 0.312 mV
   arus 20 A ->  40.0 mT -> 1.248 mV`,

  proyek: [
    {
      nama: 'Penutup laptop yang tahu dirinya ditutup (pengamatan perangkat keras)',
      isi: `Layar laptop mati begitu ditutup, tetapi tidak ada tombol yang tertekan di engselnya. Pada kebanyakan laptop pelakunya sepasang benda kecil: **magnet** di bingkai layar, dan **sensor Hall** di badan bawah.

Saat ditutup, magnetnya mendekat, medan di sensor naik melewati ambang, dan keluarannya berubah dari 1 menjadi 0. Tidak ada bagian yang bergesekan, jadi tidak pernah aus.

Ini juga menjelaskan gejala yang membingungkan banyak orang: laptop yang tiba-tiba tidur saat **ditumpuk di atas laptop lain**, atau saat ponsel dengan casing magnet diletakkan di samping papan ketik. Sensornya tidak rusak. Ia hanya tidak bisa membedakan magnet mana yang datang. Setiap sensor hanya mengukur satu besaran, dan kesimpulannya adalah tebakan perancangnya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengira gaya magnet searah medannya.', kenapa: 'Gayanya tegak lurus medan **dan** arus.', benar: 'Pakai aturan tangan kanan.' },
    { salah: 'Melilit magnet dengan kabel pergi-pulang sekaligus.', kenapa: 'Medannya saling menghapus.', benar: 'Lewatkan hanya satu kabel di tang ampere.' },
    { salah: 'Menahan kipas atau motor yang menyala.', kenapa: 'GGL baliknya hilang dan arusnya melonjak.', benar: 'Pasang pembatas arus atau deteksi macet.' },
    { salah: 'Memakai μᵣ besi untuk arus sebesar apa pun.', kenapa: 'Besi jenuh di sekitar 2 T.', benar: 'Baca kurva B–H bahannya.' }
  ],

  analogi: `Bayangkan **berenang menyeberangi sungai**.

Kamu berenang lurus ke seberang, tetapi arus mendorongmu ke **samping**. Makin cepat kamu berenang, makin kuat dorongannya. Kalau diam, tidak ada dorongan sama sekali.

Gaya magnet lebih aneh lagi: dorongannya selalu ke samping terhadap arahmu **saat itu**. Karena arahmu terus berubah, kamu akhirnya berputar-putar. Kamu tidak pernah menjadi lebih cepat atau lebih lambat, hanya terus berbelok.`,

  latihan: [
    'Kawat 20 cm mengalirkan 3 A, tegak lurus medan 0,5 T. Berapa gayanya?',
    'Berapa lilitan per meter untuk membuat 10 mT di solenoida udara dengan arus 2 A?',
    'Dua kabel listrik sejajar berjarak 1 cm mengalirkan 100 A berlawanan arah. Berapa gaya per meternya? Tarik atau tolak?',
    'Tulis simulasi motor DC dari diam sampai putaran tetap, dan catat arus puncaknya.',
    'Harddisk menyimpan bit sebagai arah magnet. Kenapa bitnya tidak bisa dibuat sekecil apa pun? Jelaskan tiga hal yang saling bertentangan.'
  ],
  kunci: [
    {
      petunjuk: 'F = BIL.',
      jawab: '0,5 × 3 × 0,2 = **0,3 N**'
    },
    {
      petunjuk: 'B = μ₀nI.',
      jawab: `n = 0,01/(4π×10⁻⁷ × 2) = **3.979 lilit per meter**

Itu 4 lilit per milimeter, jadi butuh beberapa lapis kawat. Dengan inti besi (μᵣ 1.000) cukup 4 lilit per meter.`
    },
    {
      petunjuk: 'Medan satu kawat bekerja pada kawat lain.',
      jawab: `B = μ₀I/(2πr) = 2×10⁻⁷ × 100/0,01 = 2 mT

F per meter = B × I = 0,002 × 100 = **0,2 N**, saling **tolak**.

Saat hubung singkat, arusnya bisa 10.000 A. Gayanya naik dengan kuadrat: 2.000 N per meter. Kabel panel listrik benar-benar bisa terlempar dari dudukannya.`
    },
    {
      petunjuk: 'Dua persamaan: listrik dan putaran. Keduanya saling memengaruhi.',
      bahasa: 'python',
      kode: `def jalan(V, R=1.2, L=0.5e-3, k=0.01, J=2e-6, gesek=1e-6, beban=2e-3, lunak=False):
    i = w = 0.0; h = 1e-5; puncak = 0; t95 = None
    akhir = (V - R * (beban / k)) / k
    for n in range(60000):
        v = min(V, V * n * h / 0.2) if lunak else V
        i += (v - R * i - k * w) / L * h
        dorong = k * i - gesek * w
        w += ((dorong - beban) / J * h) if w > 0 or dorong > beban else 0
        puncak = max(puncak, i)
        if t95 is None and w > 0.9 * akhir: t95 = n * h
    return puncak, i, w * 9.549, t95
for nama, l in (("langsung 12 V", False), ("naik perlahan 0,2 s", True)):
    p, i, rpm, t = jalan(12, lunak=l)
    print(f"{nama:<20} arus puncak {p:5.2f} A, arus akhir {i:.2f} A, {rpm:,.0f} rpm, 90% dalam {t * 1000:.0f} ms")`,
      keluaran: `langsung 12 V        arus puncak  9.47 A, arus akhir 0.32 A, 11,096 rpm, 90% dalam 57 ms
naik perlahan 0,2 s  arus puncak  1.49 A, arus akhir 0.32 A, 11,096 rpm, 90% dalam 207 ms`,
      catatan: 'Arus awalnya mendekati V/R = 10 A, berkali-kali lipat arus kerjanya. Menaikkan tegangan perlahan (*soft start*) menurunkannya drastis dengan harga mulai sedikit lebih lambat. Itulah kenapa lampu rumah meredup sesaat saat pompa air menyala.'
    },
    {
      petunjuk: 'Ukuran butir, ketahanan panas, dan kemampuan menulis.',
      jawab: `1. **Terbaca jelas**: setiap bit butuh cukup banyak butir magnet supaya tepinya rapi. Bit kecil berarti butir harus kecil juga
2. **Tahan panas**: butir yang terlalu kecil arahnya terbalik sendiri oleh getaran panas (superparamagnetik). Harus memakai bahan yang lebih "keras"
3. **Bisa ditulis**: bahan yang keras butuh medan tulis kuat, padahal kepala tulis dibatasi kejenuhan besi

Ini disebut **trilema perekaman magnetik**. Jalan keluarnya: panaskan titiknya sesaat dengan laser saat menulis (HAMR), lalu biarkan dingin. Saat panas bahannya lunak, saat dingin keras lagi.`
    }
  ]
});

TOPICS.push({
  id: 'fis2-induksi',
  judul: 'Induksi, Transformator & Energi Magnet',
  kategori: 'fisika-2',
  tag: ['hukum Faraday', 'hukum Lenz', 'GGL induksi', 'transformator', 'induktor', 'arus pusar', 'pengisian nirkabel', 'generator'],
  ringkas: 'Magnet yang diam tidak menghasilkan apa-apa. Magnet yang bergerak menghasilkan hampir semua listrik di dunia.',

  fungsi: `**Membuat listrik dari gerak, mengubah tegangan, dan mengirim daya tanpa kabel.**

Terpakai di:

- **Semua pembangkit** kecuali panel surya
- **Adaptor laptop dan ponsel**
- **Pengisian nirkabel, kartu tol, dan NFC**
- **Kompor induksi dan rem kereta**`,

  feynman: {
    inti: `Masukkan magnet ke dalam kumparan. Jarum meternya bergerak. **Diamkan** magnetnya di dalam: jarumnya kembali ke nol. Tarik keluar: bergerak ke arah berlawanan.

Jadi yang menghasilkan listrik bukan medannya, melainkan **perubahannya**. Makin cepat berubah, makin besar tegangannya. Itulah hukum Faraday.

Ke arah mana arusnya? **Selalu melawan** perubahan itu. Dorong magnet masuk, dan kumparannya menolak. Tarik keluar, dan ia menahan. Seperti orang keras kepala. Kalau tidak begitu, kita mendapat tenaga gratis, dan alam tidak mengizinkannya.

**Transformator** memakai gagasan ini dua kali. Kumparan pertama membuat medan yang terus berubah. Kumparan kedua merasakannya. Lilitan dua kali lebih banyak, tegangannya dua kali lipat.`,
    istilah: [
      { awam: 'banyaknya medan yang menembus kumparan', teknis: 'fluks magnet' },
      { awam: 'tegangan karena perubahan', teknis: 'GGL induksi' },
      { awam: 'selalu melawan perubahan', teknis: 'hukum Lenz' },
      { awam: 'kelembaman arus', teknis: 'induktansi (henry)' },
      { awam: 'arus berputar di dalam logam padat', teknis: 'arus pusar (eddy)' }
    ],
    uji: [
      'Kenapa transformator tidak bekerja dengan baterai?',
      'Kenapa adaptor sekarang jauh lebih kecil daripada dulu?',
      'Kenapa magnet jatuh sangat pelan di dalam pipa tembaga?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung GGL dan transformator, memperkirakan daya pengisi nirkabel, dan memperagakan hukum Lenz.',
    alat: ['Magnet neodimium dan pipa tembaga atau aluminium', 'Kumparan dan LED', 'Python'],
    langkah: [
      { judul: 'Hitung fluksnya', isi: 'Φ = B·A·cos θ. Apa yang berubah: B, A, atau sudutnya?' },
      { judul: 'Hitung lajunya', isi: 'GGL = N × perubahan fluks / waktu.' },
      { judul: 'Tentukan arahnya', isi: 'Selalu melawan perubahan.' },
      { judul: 'Jatuhkan magnet di pipa', isi: 'Bandingkan dengan kelereng. Pipa itu tidak menempel pada magnet.' },
      { judul: 'Untuk transformator', isi: 'V sebanding lilitan, I sebaliknya. Dayanya hampir sama.' }
    ],
    cek: [
      'Frekuensi dan ukuran inti diperiksa supaya tidak jenuh',
      'Induktor selalu punya jalan untuk arusnya saat diputus',
      'Efisiensi dihitung dari daya masuk dan keluar'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: magnet yang jatuh di pipa tembaga',

  konsep: `
**Faraday dan Lenz**: \`ε = −N·dΦ/dt\`, dengan \`Φ = B·A·cos θ\`

Tiga cara mengubah fluks:

| Yang berubah | Contoh |
|---|---|
| B | transformator, pengisi nirkabel |
| A | batang yang bergeser: ε = B·L·v |
| θ | generator: ε = N·B·A·ω·sin ωt |

**Transformator**: \`V₂/V₁ = N₂/N₁\` dan \`I₂/I₁ = N₁/N₂\` (ideal)

Supaya intinya tidak jenuh: \`V = 4,44·f·N·B·A\`. Frekuensi 1.000 kali lebih tinggi berarti intinya bisa jauh lebih kecil. Adaptor lama bekerja di 50 Hz dan beratnya setengah kilogram. Adaptor GaN bekerja di ratusan kHz dan muat di telapak tangan.

**Kenapa listrik dikirim dengan tegangan tinggi?** Rugi kabel = I²R. Menaikkan tegangan 100 kali menurunkan arus 100 kali, dan ruginya 10.000 kali.

**Induktor**: \`V = L·dI/dt\`, \`L = μ₀μᵣN²A/l\`, energi \`½LI²\`

Arus di induktor **tidak bisa melompat**. Memutusnya mendadak memaksa dI/dt besar, dan muncul ratusan volt. Itulah busi mobil, dan itulah yang merusak transistor tanpa dioda pelindung.

**Arus pusar**: logam padat di medan yang berubah menghasilkan arus melingkar.

- Merugikan di inti transformator → dibuat dari lempeng tipis berlapis isolator
- Menguntungkan di kompor induksi, rem, dan detektor logam

**Pengisian nirkabel (Qi)**: dua kumparan, 100–200 kHz. Kopling k menurun cepat dengan jarak. Resonansi di kedua sisi menolongnya. Efisiensi 70–80%, dan sisanya menjadi panas.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def jatuh(rem, m=0.02, g=9.8, tinggi=1.0, dt=1e-4):
    x = v = t = 0.0
    while x < tinggi:
        a = g - rem * v / m                    # makin cepat jatuh, makin kuat ditahan
        v += a * dt
        x += v * dt
        t += dt
    return t, v`,
      penjelasan: `
Satu baris berisi hukum Lenz: \`rem * v\`. Magnet yang jatuh mengubah fluks di setiap cincin pipa. Cincin itu mengalirkan arus, dan arusnya membuat medan yang **melawan**. Makin cepat jatuhnya, makin cepat perubahannya, makin kuat tahanannya.

Akibatnya ada laju akhir: saat \`rem * v = m * g\`, percepatannya nol. Sama persis dengan penerjun payung.

Energinya tidak hilang. Pipanya menjadi sedikit **hangat**. Energi jatuh berubah menjadi arus, lalu menjadi panas.
`
    }
  ],

  kode: {
    python: String.raw`# Magnet jatuh, generator, transformator kecil karena frekuensi, rugi kabel, dan pengisi nirkabel
import math
def jatuh(rem, m=0.02, g=9.8, tinggi=1.0, h=1e-4):
    x = v = t = 0.0
    while x < tinggi: v += (g - rem * v / m) * h; x += v * h; t += h
    return t, v
print("1) Menjatuhkan magnet 20 g setinggi 1 m")
for nama, r in (("udara", 0), ("pipa aluminium", 0.9), ("pipa tembaga", 1.6), ("pipa tembaga didinginkan (-196 C)", 11)):
    t, v = jatuh(r); print(f"   {nama:<34} {t:6.2f} s, laju akhir {v:5.2f} m/s")

print("\n2) Generator sepeda: 200 lilit, 4 cm2, 0,3 T")
for rpm in (100, 500, 2000):
    w = rpm * math.pi / 30; puncak = 200 * 0.3 * 4e-4 * w
    print(f"   {rpm:>4} rpm: puncak {puncak:.2f} V, frekuensi {rpm / 60:.1f} Hz")

print("\n3) Inti transformator untuk 230 V, 100 lilit, B maksimum tergantung bahan")
for nama, f, B in (("50 Hz, besi", 50, 1.5), ("65 kHz, ferit", 65e3, 0.2), ("300 kHz, ferit (GaN)", 300e3, 0.1)):
    A = 230 / (4.44 * f * 100 * B); print(f"   {nama:<22} penampang inti {A * 1e4:7.3f} cm2")

print("\n4) Mengirim 1 MW lewat kabel 5 ohm")
for kv in (10, 70, 150):
    I = 1e6 / (kv * 1e3); print(f"   {kv:>3} kV: arus {I:6.1f} A, hilang {I * I * 5 / 1e6:.3%}")

print("\n5) Relay 24 V, 50 mA, 1,2 H diputus dalam 10 mikrodetik")
print(f"   tanpa dioda: V = L dI/dt = {1.2 * 0.05 / 10e-6:,.0f} V secara teori (memercik lebih dulu)")
print(f"   energi tersimpan {0.5 * 1.2 * 0.05 ** 2 * 1000:.1f} mJ; dengan dioda arusnya habis dalam sekitar {5 * 1.2 / 480 * 1000:.0f} ms")

print("\n6) Pengisi nirkabel: efisiensi terbaik terhadap jarak (kumparan 5 cm, Q = 80)")
for mm in (2, 5, 10, 20, 40):
    k = 1 / (1 + (mm / 25) ** 2) ** 1.5 * 0.6
    x = (k * 80) ** 2; e = x / (1 + math.sqrt(1 + x)) ** 2
    print(f"   {mm:>2} mm: kopling {k:.2f}, kumparannya {e:.0%}, dengan rangkaiannya sekitar {e * 0.82:.0%}")`
  },

  output: `1) Menjatuhkan magnet 20 g setinggi 1 m
   udara                                0.45 s, laju akhir  4.43 m/s
   pipa aluminium                       4.61 s, laju akhir  0.22 m/s
   pipa tembaga                         8.18 s, laju akhir  0.12 m/s
   pipa tembaga didinginkan (-196 C)   56.12 s, laju akhir  0.02 m/s

2) Generator sepeda: 200 lilit, 4 cm2, 0,3 T
    100 rpm: puncak 0.25 V, frekuensi 1.7 Hz
    500 rpm: puncak 1.26 V, frekuensi 8.3 Hz
   2000 rpm: puncak 5.03 V, frekuensi 33.3 Hz

3) Inti transformator untuk 230 V, 100 lilit, B maksimum tergantung bahan
   50 Hz, besi            penampang inti  69.069 cm2
   65 kHz, ferit          penampang inti   0.398 cm2
   300 kHz, ferit (GaN)   penampang inti   0.173 cm2

4) Mengirim 1 MW lewat kabel 5 ohm
    10 kV: arus  100.0 A, hilang 5.000%
    70 kV: arus   14.3 A, hilang 0.102%
   150 kV: arus    6.7 A, hilang 0.022%

5) Relay 24 V, 50 mA, 1,2 H diputus dalam 10 mikrodetik
   tanpa dioda: V = L dI/dt = 6,000 V secara teori (memercik lebih dulu)
   energi tersimpan 1.5 mJ; dengan dioda arusnya habis dalam sekitar 12 ms

6) Pengisi nirkabel: efisiensi terbaik terhadap jarak (kumparan 5 cm, Q = 80)
    2 mm: kopling 0.59, kumparannya 96%, dengan rangkaiannya sekitar 79%
    5 mm: kopling 0.57, kumparannya 96%, dengan rangkaiannya sekitar 78%
   10 mm: kopling 0.48, kumparannya 95%, dengan rangkaiannya sekitar 78%
   20 mm: kopling 0.29, kumparannya 92%, dengan rangkaiannya sekitar 75%
   40 mm: kopling 0.09, kumparannya 76%, dengan rangkaiannya sekitar 62%`,

  proyek: [
    {
      nama: 'Adaptor laptop dan panas yang tidak perlu (rekaman laptop, Oktober 2026)',
      isi: `GPU laptopku dibatasi **40 watt**, dan dalam rekaman bulan Oktober ia benar-benar menahan diri di 36–40 W. Semua tenaga itu datang lewat adaptor, dan adaptor adalah transformator.

Adaptor generasi lama bekerja di 50 Hz: berat, hangat, dan sebesar batu bata. Rumus \`V = 4,44·f·N·B·A\` menjelaskan kenapa yang sekarang bisa kecil. Naikkan frekuensinya seribu kali, dan intinya boleh jauh lebih kecil untuk tegangan yang sama. Bukan bahannya yang ajaib, melainkan **seberapa sering medannya dibalik**.

Hitungan di atas juga menjelaskan kenapa mengisi ponsel secara nirkabel sambil bermain bukan gagasan yang baik. Seperempat dayanya berubah menjadi panas tepat di punggung ponsel, di tempat baterainya berada.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menghubungkan transformator ke arus searah.', kenapa: 'Fluksnya tidak berubah, dan yang tersisa hanya hambatan kawat yang kecil.', benar: 'Potong-potong dulu arusnya dengan transistor.' },
    { salah: 'Memutus relay atau motor tanpa dioda.', kenapa: 'Arusnya memaksa lewat, dan transistornya jebol.', benar: 'Pasang dioda pembebas arus (freewheel).' },
    { salah: 'Membuat inti dari besi padat.', kenapa: 'Arus pusarnya memanaskan inti.', benar: 'Lempeng tipis berlapis, atau ferit.' },
    { salah: 'Mengira transformator menaikkan daya.', kenapa: 'Tegangan naik, arusnya turun.', benar: 'Daya keluar selalu lebih kecil daripada masuk.' }
  ],

  analogi: `Bayangkan **orang yang membenci perubahan**.

Kamu menyalakan musik: ia mengecilkan suaranya. Kamu mematikannya: ia bersenandung sendiri supaya tetap ada suara. Ia tidak menyukai musik maupun kesunyian. Yang tidak ia sukai adalah **perubahan**.

Setiap kumparan seperti itu. Naikkan arusnya, ia melawan. Turunkan, ia mempertahankan. Kalau kamu memutusnya mendadak, ia berteriak dengan ratusan volt.`,

  latihan: [
    'Kumparan 50 lilit seluas 20 cm² berada di medan yang turun dari 0,4 T ke 0 dalam 10 ms. Berapa GGL-nya?',
    'Transformator 230 V ke 12 V mengeluarkan 5 A. Berapa perbandingan lilitannya dan arus masuknya, kalau efisiensinya 90%?',
    'Berapa energi yang tersimpan di induktor 10 µH dengan arus 8 A? Berapa tegangan kalau arusnya diputus dalam 50 ns?',
    'Tulis simulasi pengubah tegangan *boost*: induktor, saklar, dan dioda, dari 5 V menjadi 12 V.',
    'Kompor induksi memanaskan panci besi, tetapi tidak panci aluminium atau tanganmu. Jelaskan, dan jelaskan kenapa cincin di jari tetap berbahaya.'
  ],
  kunci: [
    {
      petunjuk: 'ε = N·ΔΦ/Δt.',
      jawab: `ΔΦ = 0,4 × 20×10⁻⁴ = 8×10⁻⁴ Wb

ε = 50 × 8×10⁻⁴ / 0,01 = **4 V**`
    },
    {
      petunjuk: 'Tegangan sebanding lilitan. Daya masuk = daya keluar / 0,9.',
      jawab: `Lilitan: 230/12 = **19,2 : 1**

Daya keluar 60 W, daya masuk 66,7 W, arus masuk 66,7/230 = **0,29 A**`
    },
    {
      petunjuk: '½LI² dan L·dI/dt.',
      jawab: `0,5 × 10×10⁻⁶ × 64 = **0,32 mJ**

10×10⁻⁶ × 8 / 50×10⁻⁹ = **1.600 V**. Inilah kenapa jalur di sekitar saklar pengubah tegangan harus sependek mungkin: bahkan 10 nH jalur papan pun menghasilkan 1,6 V.`
    },
    {
      petunjuk: 'Saat saklar tertutup, induktor mengisi. Saat terbuka, tegangannya menumpang di atas sumber.',
      bahasa: 'python',
      kode: `def boost(Vin, D, R=24, L=47e-6, C=220e-6, f=100e3, siklus=4000):
    i, v = 0.0, Vin; h = 1 / f / 100; jejak = []
    for k in range(siklus):
        for n in range(100):
            if n < D * 100: i += Vin / L * h; ic = 0.0           # saklar tertutup: induktor mengisi
            else:
                i = max(0.0, i + (Vin - v - 0.4) / L * h); ic = i  # terbuka: lewat dioda ke beban
            v += (ic - v / R) / C * h
            if k == siklus - 1: jejak.append((i, v))
    return jejak
for D in (0.3, 0.5, 0.6):
    j = boost(5, D)
    v = [x[1] for x in j]; i = [x[0] for x in j]
    print(f"saklar tertutup {D:.0%}: keluar {sum(v) / 100:5.2f} V (rumus {5 / (1 - D) - 0.4:5.2f}), riak {(max(v) - min(v)) * 1000:4.0f} mV, arus induktor {min(i):.2f}-{max(i):.2f} A")`,
      keluaran: `saklar tertutup 30%: keluar  6.74 V (rumus  6.74), riak    4 mV, arus induktor 0.25-0.57 A
saklar tertutup 50%: keluar  9.61 V (rumus  9.60), riak    9 mV, arus induktor 0.53-1.06 A
saklar tertutup 60%: keluar 12.11 V (rumus 12.10), riak   14 mV, arus induktor 0.94-1.57 A`,
      catatan: `Rumusnya \`V = Vin/(1 − D)\`, dikurangi tegangan dioda. Tidak ada yang diciptakan dari kekosongan: arus masuknya lebih besar daripada arus keluarnya, dengan perbandingan yang sama.`
    },
    {
      petunjuk: 'Bandingkan hambatan dan sifat magnet ketiganya.',
      jawab: `**Besi**: feromagnetik, sehingga medannya terkumpul di dasarnya. Hambatannya juga cukup besar, dan arus pusarnya hanya mengalir di lapisan yang sangat tipis. Arus besar lewat jalan sempit: panas sekali.

**Aluminium**: hambatannya kecil dan tidak magnetik. Arusnya menyebar lebih tebal, sehingga I²R-nya kecil. Kompor biasanya juga menolak menyala karena bebannya tidak dikenali.

**Tangan**: hampir tidak menghantar. Tidak ada arus pusar yang berarti.

**Cincin**: logam yang membentuk **lingkaran tertutup**, tepat seperti kumparan satu lilit. Kalau berada sangat dekat dengan permukaan yang sedang bekerja, arusnya bisa besar dan panasnya tidak bisa pergi ke mana-mana. Lepaskan cincin sebelum memegang apa pun di dekat medan bolak-balik yang kuat.`
    }
  ]
});

TOPICS.push({
  id: 'fis2-ac',
  judul: 'Arus Bolak-balik: Impedansi & Faktor Daya',
  kategori: 'fisika-2',
  tag: ['arus bolak-balik', 'impedansi', 'reaktansi', 'faktor daya', 'tiga fasa', 'RMS', 'resonansi seri', 'daya reaktif'],
  ringkas: 'Listrik rumahmu berbalik arah seratus kali per detik. Kapasitor dan kumparan membuat arusnya datang terlalu cepat atau terlambat.',

  fungsi: `**Menghitung listrik yang terus berubah arah dengan cara yang hampir semudah arus searah.**

Terpakai di:

- **Tagihan listrik** industri dan pusat data
- **UPS dan genset**: kenapa ditulis dalam VA, bukan watt
- **Penala radio dan antena**
- **Motor** dan kompensasi dayanya`,

  feynman: {
    inti: `Baterai mendorong terus ke satu arah. Listrik rumah mendorong dan menarik bergantian, 50 kali bolak-balik setiap detik.

Untuk lampu pijar, tidak ada bedanya. Arusnya mengikuti dengan patuh. Tetapi **kapasitor** dan **kumparan** punya watak.

Kapasitor seperti **ember**: arusnya paling deras saat embernya masih kosong, padahal tegangannya masih nol. Jadi arusnya **mendahului**. Kumparan seperti **gerobak berat**: didorong dulu, baru bergerak. Arusnya **terlambat**.

Akibatnya ada saat-saat ketika mereka **mengembalikan** tenaga ke PLN. Tenaga itu bolak-balik di kabel tanpa melakukan apa pun, tetapi kabelnya tetap harus cukup besar untuk mengantarnya. Seperti busa di gelas minuman: memenuhi gelas, tetapi tidak menghilangkan haus.`,
    istilah: [
      { awam: 'nilai yang setara dengan arus searah', teknis: 'RMS (efektif)' },
      { awam: 'hambatan untuk arus bolak-balik', teknis: 'impedansi' },
      { awam: 'arus terlambat atau mendahului', teknis: 'beda fasa' },
      { awam: 'daya yang benar-benar dipakai', teknis: 'watt (daya nyata)' },
      { awam: 'daya yang harus diantar kabel', teknis: 'VA (daya semu)' }
    ],
    uji: [
      'Kenapa 220 V punya puncak 311 V?',
      'Kenapa UPS 1.000 VA mungkin tidak kuat untuk beban 900 W?',
      'Kenapa kabel panjang tanpa beban bisa bertegangan **lebih tinggi** di ujungnya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung arus dan daya rangkaian campuran dengan bilangan kompleks, memilih UPS, dan memperbaiki faktor daya.',
    alat: ['Pengukur daya colokan (watt meter)', 'Python', 'Tagihan listrik'],
    langkah: [
      { judul: 'Hitung reaktansinya', isi: 'X_L = 2πfL dan X_C = 1/(2πfC).' },
      { judul: 'Susun impedansinya', isi: 'Z = R + j(X_L − X_C).' },
      { judul: 'Bagi seperti hukum Ohm', isi: 'I = V/Z, dengan bilangan kompleks.' },
      { judul: 'Baca dayanya', isi: 'P = V·I·cos φ.' },
      { judul: 'Ukur di rumah', isi: 'Bandingkan angka W dan VA pada kipas, lampu LED, dan laptop.' }
    ],
    cek: [
      'Semua nilai RMS, bukan puncak',
      'cos φ di antara 0 dan 1',
      'Kapasitor perbaikan tidak membuat arusnya mendahului berlebihan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: hukum Ohm yang sama, dengan bilangan kompleks',

  konsep: `
**RMS**: \`V_rms = V_puncak/√2\` untuk sinus. 220 V berarti puncak 311 V. Dipilih supaya \`P = V_rms²/R\` tetap berlaku.

**Impedansi** (dengan bilangan kompleks)

| Komponen | Z | Arusnya |
|---|---|---|
| Hambatan | R | sefasa |
| Induktor | jωL | terlambat 90° |
| Kapasitor | 1/(jωC) = −j/(ωC) | mendahului 90° |

Seri dijumlah, paralel dibalik-dijumlah-dibalik. Persis hambatan biasa.

**Tiga macam daya**

| Daya | Rumus | Satuan |
|---|---|---|
| Nyata P | V·I·cos φ | W |
| Reaktif Q | V·I·sin φ | VAR |
| Semu S | V·I | VA |

\`S² = P² + Q²\`. **Faktor daya** = P/S.

| Beban | Faktor daya |
|---|---|
| Pemanas | 1,0 |
| Motor beban penuh | 0,8–0,9 |
| Motor tanpa beban | 0,2–0,3 |
| Adaptor murah | 0,5–0,6 (karena bentuk arusnya) |
| Catu daya 80 PLUS | 0,95+ |

Pelanggan besar PLN dikenai biaya tambahan kalau rata-ratanya di bawah **0,85**.

**Memperbaikinya**: pasang kapasitor paralel. Ia memberi daya reaktif yang diminta motor, sehingga tidak perlu diantar dari jauh. \`C = P(tan φ₁ − tan φ₂)/(ωV²)\`

**Resonansi seri**: saat X_L = X_C, keduanya saling menghapus dan Z = R saja. Tegangan di L dan C bisa **berkali-kali lipat** sumbernya. Penala radio memakainya; di jaringan listrik ia merusak.

**Tiga fasa**: tiga gelombang berjarak 120°. Jumlah dayanya **tetap** sepanjang waktu, sehingga motor besar tidak bergetar. Antar-fasa: 220 × √3 = 380 V.

Untuk filter dan tanggapan frekuensinya, lihat Elektronika Dasar.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import cmath, math

def rangkaian(V, f, R, L=0.0, C=None):
    w = 2 * math.pi * f
    Z = R + 1j * w * L + (1 / (1j * w * C) if C else 0)      # seri: tinggal dijumlahkan
    I = V / Z
    S = V * I.conjugate()                                     # daya kompleks
    return abs(I), math.degrees(cmath.phase(I)), S.real, S.imag`,
      penjelasan: `
Tidak ada satu pun sinus di sini. Bilangan kompleks sudah membawa informasi "berapa besar" dan "terlambat berapa" sekaligus.

\`I = V / Z\` adalah hukum Ohm yang kamu kenal sejak SMP.

\`I.conjugate()\` pada daya terlihat misterius. Alasannya: yang penting adalah **selisih** sudut tegangan dan arus. Mengalikan dengan konjugat mengurangkan sudutnya. Bagian nyatanya menjadi watt, dan bagian khayalnya menjadi VAR.
`
    }
  ],

  kode: {
    python: String.raw`# Rangkaian dengan bilangan kompleks, faktor daya, resonansi, UPS, dan daya tiga fasa
import cmath
import math
def seri(V, f, R, L=0.0, C=None):
    w = 2 * math.pi * f
    Z = R + 1j * w * L + (1 / (1j * w * C) if C else 0); I = V / Z; S = V * I.conjugate()
    return abs(I), math.degrees(cmath.phase(I)), S.real, S.imag
print("1) 220 V, 50 Hz")
for nama, a in (("pemanas 48 ohm", (48,)), ("kipas 300 ohm + 1,2 H", (300, 1.2)), ("lampu 100 ohm + 10 uF", (100, 0, 10e-6))):
    I, sudut, P, Q = seri(220, 50, *a)
    print(f"   {nama:<23} {I:.2f} A, arus {sudut:+5.0f} derajat, {P:5.0f} W, {220 * I:5.0f} VA, faktor daya {P / (220 * I):.2f}")

print("\n2) Diperiksa dengan simulasi waktu (kipas)")
i = 0.0; h = 1e-6; daya = kuadrat = 0.0
for n in range(400000):
    v = 311.13 * math.sin(2 * math.pi * 50 * n * h); i += (v - 300 * i) / 1.2 * h
    if n >= 360000: daya += v * i; kuadrat += i * i
print(f"   {daya / 40000:.0f} W, {math.sqrt(kuadrat / 40000):.2f} A")

print("\n3) Motor 5 kW, faktor daya 0,70, diperbaiki ke 0,95")
w = 2 * math.pi * 50; t = lambda c: math.tan(math.acos(c))
C = 5000 * (t(0.70) - t(0.95)) / (w * 220 ** 2)
a, b = 5000 / 220 / 0.70, 5000 / 220 / 0.95
print(f"   kapasitor {C * 1e6:.0f} uF, arus turun dari {a:.1f} A ke {b:.1f} A, rugi kabel turun {1 - (b / a) ** 2:.0%}")

print("\n4) Penala radio: 100 uH dengan kapasitor yang diputar, hambatan 8 ohm")
for pf in (90, 100, 110, 150):
    f0 = 1 / (2 * math.pi * math.sqrt(100e-6 * pf * 1e-12))
    I1, *_ = seri(1e-3, 1.5915e6, 8, 100e-6, pf * 1e-12)
    print(f"   {pf:>3} pF -> beresonansi di {f0 / 1e3:5.0f} kHz; stasiun 1.592 kHz terdengar {I1 * 2 * math.pi * 1.5915e6 * 100e-6 * 1000:6.1f} mV dari 1 mV")

print("\n5) UPS 1.000 VA / 600 W")
for nama, P, fd in (("6 komputer hemat 80 W, 0,95", 480, 0.95), ("4 komputer lama 130 W, 0,60", 520, 0.60), ("pemanas 700 W, 1,0", 700, 1.0)):
    print(f"   {nama:<29} {P} W, {P / fd:4.0f} VA -> {'cukup' if P <= 600 and P / fd <= 1000 else 'TIDAK'}")

print("\n6) Daya sesaat: satu fasa dan tiga fasa (beban 1 kW per fasa)")
satu = [2 * math.sin(x / 50 * math.pi) ** 2 for x in range(50)]
tiga = [sum(2 * math.sin(x / 50 * math.pi + k * 2 * math.pi / 3) ** 2 for k in range(3)) for x in range(50)]
print(f"   satu fasa naik turun {min(satu):.2f}-{max(satu):.2f} kW, tiga fasa {min(tiga):.2f}-{max(tiga):.2f} kW")`
  },

  output: `1) 220 V, 50 Hz
   pemanas 48 ohm          4.58 A, arus    +0 derajat,  1008 W,  1008 VA, faktor daya 1.00
   kipas 300 ohm + 1,2 H   0.46 A, arus   -51 derajat,    63 W,   100 VA, faktor daya 0.62
   lampu 100 ohm + 10 uF   0.66 A, arus   +73 derajat,    43 W,   145 VA, faktor daya 0.30

2) Diperiksa dengan simulasi waktu (kipas)
   63 W, 0.46 A

3) Motor 5 kW, faktor daya 0,70, diperbaiki ke 0,95
   kapasitor 227 uF, arus turun dari 32.5 A ke 23.9 A, rugi kabel turun 46%

4) Penala radio: 100 uH dengan kapasitor yang diputar, hambatan 8 ohm
    90 pF -> beresonansi di  1678 kHz; stasiun 1.592 kHz terdengar    9.0 mV dari 1 mV
   100 pF -> beresonansi di  1592 kHz; stasiun 1.592 kHz terdengar  125.0 mV dari 1 mV
   110 pF -> beresonansi di  1517 kHz; stasiun 1.592 kHz terdengar   11.0 mV dari 1 mV
   150 pF -> beresonansi di  1299 kHz; stasiun 1.592 kHz terdengar    3.0 mV dari 1 mV

5) UPS 1.000 VA / 600 W
   6 komputer hemat 80 W, 0,95   480 W,  505 VA -> cukup
   4 komputer lama 130 W, 0,60   520 W,  867 VA -> cukup
   pemanas 700 W, 1,0            700 W,  700 VA -> TIDAK

6) Daya sesaat: satu fasa dan tiga fasa (beban 1 kW per fasa)
   satu fasa naik turun 0.00-2.00 kW, tiga fasa 3.00-3.00 kW`,

  proyek: [
    {
      nama: 'UPS untuk replica set dua mesin (ujian akhir Sistem Operasi, percobaan untuk catatan ini)',
      isi: `Di ujian akhir Sistem Operasi, aku menjalankan replica set MongoDB di dua mesin virtual Ubuntu. Seandainya susunan itu dipindahkan ke dua komputer sungguhan yang harus tetap hidup saat listrik padam, UPS sebesar apa yang dibutuhkan?

Dua komputer kecil masing-masing 60 W, satu router 10 W, dan satu layar 25 W: total **155 W**. Dengan faktor daya 0,65 dari adaptor murah, dayanya menjadi **238 VA**. UPS 650 VA/390 W cukup, dengan sisa untuk lonjakan.

Yang sering dilupakan: UPS **tidak** diperlukan untuk bertahan sampai listrik kembali. Ia cukup bertahan sampai kedua komputer **mati dengan rapi**. Untuk MongoDB, itu berarti menulis semuanya ke disk dan menutup dengan benar. Beberapa menit sudah cukup, asalkan ada kabel USB ke UPS dan skrip yang mendengarkannya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menjumlahkan V_R, V_L, dan V_C sebagai angka biasa.', kenapa: 'Fasanya berbeda. Jumlah angkanya melebihi sumber.', benar: 'Jumlahkan sebagai bilangan kompleks.' },
    { salah: 'Memilih UPS dari watt saja.', kenapa: 'Batas VA bisa terlampaui lebih dulu.', benar: 'Periksa keduanya.' },
    { salah: 'Memperbaiki faktor daya sampai lewat dari 1.', kenapa: 'Arusnya menjadi mendahului, dan tegangan malam hari naik.', benar: 'Berhenti di sekitar 0,95–0,98.' },
    { salah: 'Memasang kapasitor untuk beban elektronik.', kenapa: 'Faktor dayanya buruk karena **harmonik**, bukan karena fasa.', benar: 'Pakai catu daya dengan PFC aktif.' }
  ],

  analogi: `Bayangkan **menarik kereta dari samping rel**.

Kamu berjalan di tepi rel sambil menarik kereta dengan tali. Kalau talinya searah rel, semua tenagamu berguna. Kalau miring, sebagian tenagamu hanya menarik kereta **ke samping**, ke arah relnya, tanpa memajukannya.

Tenaga yang kamu keluarkan: **VA**. Yang memajukan kereta: **watt**. Cosinus sudut talinya: **faktor daya**.`,

  latihan: [
    'Hitung impedansi R = 30 Ω seri dengan X_L = 40 Ω. Berapa arus dan faktor dayanya pada 220 V?',
    'Kapasitor 4,7 µF dipasang pada 230 V, 50 Hz. Berapa arusnya? Berapa dayanya?',
    'Rumah dengan daya 2.200 VA menjalankan AC 900 W (faktor daya 0,85) dan pompa 500 W (0,7). Masih boleh menyalakan setrika 800 W?',
    'Tulis program yang mencari kapasitor standar terbaik untuk memperbaiki faktor daya beberapa motor sekaligus.',
    'Lampu LED tetap menyala redup walaupun sakelarnya mati. Jelaskan dengan kapasitansi kabel, dan hitung arusnya untuk kabel 10 m (100 pF/m).'
  ],
  kunci: [
    {
      petunjuk: '|Z| = √(R² + X²).',
      jawab: `Z = 30 + 40j, besarnya **50 Ω**

I = 220/50 = **4,4 A**. Faktor daya = 30/50 = **0,6** (terlambat)

P = 4,4² × 30 = 581 W`
    },
    {
      petunjuk: 'X_C = 1/(2πfC).',
      jawab: `1/(2π × 50 × 4,7×10⁻⁶) = 677 Ω, jadi arusnya **0,34 A**

Daya nyatanya **nol**. Setengah siklus menyimpan, setengah siklus mengembalikan.`
    },
    {
      petunjuk: 'Jumlahkan P dan Q masing-masing, baru cari S.',
      jawab: `AC: P = 900, Q = 900 × 0,620 = 558. Pompa: P = 500, Q = 500 × 1,020 = 510. Setrika: P = 800, Q = 0

Total P = 2.200 dan Q = 1.068. S = √(2.200² + 1.068²) = **2.446 VA**. MCB-nya akan turun.

Menjumlahkan watt saja memberi 2.200 dan tampak "pas". Tanpa setrika: √(1.400² + 1.068²) = 1.761 VA, aman.`
    },
    {
      petunjuk: 'Jumlahkan P dan Q semua motor, lalu coba kapasitor yang dijual.',
      bahasa: 'python',
      kode: `import math
from itertools import combinations_with_replacement as pilih
motor = [("kompresor", 3000, 0.78), ("pompa", 1500, 0.72), ("gergaji", 2200, 0.65)]
V, w = 380, 2 * math.pi * 50
P = sum(p for _, p, _ in motor); Q = sum(p * math.tan(math.acos(f)) for _, p, f in motor)
print(f"sebelum: {P} W, {Q:.0f} VAR, faktor daya {P / math.hypot(P, Q):.3f}")
stok = [500, 1000, 1500, 2500, 5000]                           # VAR per kapasitor
terbaik = None
for n in range(1, 4):
    for k in pilih(stok, n):
        q = Q - sum(k); f = P / math.hypot(P, q)
        if q >= 0 and f >= 0.95 and (terbaik is None or (n, sum(k)) < terbaik[:2]): terbaik = (n, sum(k), k, f)
n, tot, k, f = terbaik
print(f"pasang {k} VAR = {tot / (w * V * V) * 1e6:.0f} uF total, faktor daya menjadi {f:.3f}")
diam = Q * 0.35 - tot
print("kalau hanya sepertiga beban yang menyala:", "kelebihan kompensasi, pasang pengatur otomatis" if diam < 0 else "aman")`,
      keluaran: `sebelum: 6700 W, 6425 VAR, faktor daya 0.722
pasang (5000,) VAR = 110 uF total, faktor daya menjadi 0.978
kalau hanya sepertiga beban yang menyala: kelebihan kompensasi, pasang pengatur otomatis`,
      catatan: 'Kapasitor yang tetap terpasang saat motornya mati membuat arusnya mendahului dan tegangannya naik. Pabrik memakai panel yang memasukkan kapasitor bertahap menurut beban.'
    },
    {
      petunjuk: 'Dua kabel sejajar adalah kapasitor.',
      jawab: `Kabel dari sakelar ke lampu berjalan sejajar dengan kabel yang selalu bertegangan. Kapasitansinya 10 m × 100 pF = 1 nF.

I = 2π × 50 × 10⁻⁹ × 220 = **0,07 mA**

Lampu pijar mengabaikannya. Tetapi rangkaian LED mengumpulkan arus kecil itu di kapasitor penghalusnya sampai cukup untuk menyala redup atau berkedip setiap beberapa detik.

Perbaikannya: pasang kapasitor kecil atau hambatan (*snubber*) sejajar dengan lampu, supaya arusnya punya jalan lain. Periksa juga apakah sakelarnya memutus kabel **netral**, bukan fasa. Kalau begitu, lampunya selalu bertegangan dan itu berbahaya.`
    }
  ]
});

TOPICS.push({
  id: 'fis2-gelombang',
  judul: 'Persamaan Maxwell & Gelombang Elektromagnetik',
  kategori: 'fisika-2',
  tag: ['Maxwell', 'gelombang elektromagnetik', 'cahaya', 'interferensi', 'difraksi', 'polarisasi', 'spektrum', 'antena'],
  ringkas: 'Medan listrik yang berubah membuat medan magnet, yang berubah membuat medan listrik, dan seterusnya, melesat 300.000 km per detik. Itulah cahaya, dan itulah Wi-Fi.',

  fungsi: `**Menyatukan listrik, magnet, dan cahaya dalam empat kalimat, lalu memakainya untuk radio, layar, dan chip.**

Terpakai di:

- **Semua komunikasi nirkabel**
- **Layar LCD**: bekerja dengan polarisasi
- **Pembuatan chip**: dibatasi difraksi cahaya
- **Kamera dan kacamata hitam**`,

  feynman: {
    inti: `Suara butuh udara, dan ombak butuh air. Tetapi cahaya matahari menyeberangi 150 juta kilometer ruang kosong sebelum sampai ke jendelamu. Lewat apa?

Jawabannya ditemukan Maxwell di atas kertas, pada tahun 1860-an. Waktu itu orang sudah tahu bahwa medan magnet yang berubah membuat medan listrik. Maxwell menambahkan **kebalikannya**: medan listrik yang berubah juga membuat medan magnet.

Lalu sesuatu yang luar biasa terjadi. Kalau yang satu membuat yang lain, dan yang lain membuat yang satu, keduanya saling menghidupi dan **berjalan sendiri**, tanpa udara, tanpa kabel, tanpa muatan.

Ia menghitung lajunya hanya dari dua angka yang diukur di meja laboratorium. Hasilnya **300.000 km/detik**. Itu laju cahaya. Dari situ ia tahu: cahaya adalah listrik dan magnet yang saling mengejar.

Wi-Fi, sinar X, panas dari setrika, dan warna merah adalah hal yang sama. Bedanya hanya seberapa cepat bergetarnya.`,
    istilah: [
      { awam: 'medan listrik yang berubah berperan seperti arus', teknis: 'arus perpindahan' },
      { awam: 'jarak satu getaran', teknis: 'panjang gelombang' },
      { awam: 'dua gelombang saling menguatkan atau menghapus', teknis: 'interferensi' },
      { awam: 'gelombang membelok di celah', teknis: 'difraksi' },
      { awam: 'arah getar medan listriknya', teknis: 'polarisasi' }
    ],
    uji: [
      'Kenapa Wi-Fi 5 GHz lebih sulit menembus dinding daripada 2,4 GHz?',
      'Kenapa mikroskop cahaya tidak bisa melihat virus?',
      'Kenapa kacamata terpolarisasi membuat layar ponsel gelap kalau diputar?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung panjang gelombang, pola celah ganda, dan daya antena, lalu memperagakan polarisasi dengan layar.',
    alat: ['Penunjuk laser dan selembar rambut', 'Kacamata terpolarisasi dan layar LCD', 'Python'],
    langkah: [
      { judul: 'Ubah frekuensi ke panjang gelombang', isi: 'λ = c/f. Bandingkan dengan ukuran bendanya.' },
      { judul: 'Tembakkan laser ke rambut', isi: 'Ukur jarak dua titik gelap di dinding.' },
      { judul: 'Hitung tebal rambutnya', isi: 'd = λL/y.' },
      { judul: 'Putar kacamata di depan layar', isi: 'Gelap di satu sudut, terang di sudut tegak lurusnya.' },
      { judul: 'Untuk antena', isi: 'Panjangnya sekitar setengah atau seperempat gelombang.' }
    ],
    cek: [
      'Laser tidak diarahkan ke mata atau pantulan cermin',
      'Jarak ke dinding jauh lebih besar daripada celahnya',
      'Satuan nanometer dan milimeter konsisten'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: gelombang yang berjalan sendiri dari dua baris',

  konsep: `
**Empat persamaan Maxwell dengan kata-kata**

| Hukum | Tulisan | Artinya |
|---|---|---|
| Gauss | ∇·E = ρ/ε₀ | muatan adalah sumber medan listrik |
| Gauss magnet | ∇·B = 0 | tidak ada kutub magnet yang sendirian |
| Faraday | ∇×E = −∂B/∂t | B yang berubah membuat E berputar |
| Ampere–Maxwell | ∇×B = μ₀J + μ₀ε₀∂E/∂t | arus **dan** E yang berubah membuat B berputar |

\`c = 1/√(μ₀ε₀) = 299.792.458 m/s\`. E dan B saling tegak lurus, dan keduanya tegak lurus arah geraknya. \`E = cB\`.

**Spektrum**

| Nama | Panjang gelombang | Pemakaian |
|---|---|---|
| Radio FM | 3 m | siaran |
| Wi-Fi 2,4 / 5 GHz | 12,5 / 6 cm | jaringan |
| Inframerah | 850–1550 nm | remote, serat optik |
| Cahaya tampak | 400–700 nm | mata, kamera |
| EUV | 13,5 nm | membuat chip 7 nm ke bawah |
| Sinar X | 0,01–10 nm | rontgen |

**Kekuatan**: \`S = E²/(377 Ω)\` watt per m². Dari antena: \`S = P·G/(4πr²)\`.

**Interferensi celah ganda**: terang kalau \`d·sin θ = mλ\`. Jarak antar-garis di layar: \`y = λL/d\`.

**Difraksi**: lewat celah selebar a, cahayanya menyebar dengan sudut sekitar λ/a. Batas ketajaman lensa: \`θ = 1,22λ/D\`. Detail terkecil yang bisa dicetak: \`k₁·λ/NA\`.

**Polarisasi**: penyaring hanya meloloskan satu arah getar. Hukum Malus: \`I = I₀·cos²θ\`. LCD memakai dua penyaring bersilangan dengan kristal cair di tengahnya. Tegangan mengubah seberapa jauh cahayanya diputar.

**Kedalaman kulit**: gelombang hanya masuk ke logam sedalam \`δ = √(ρ/(πfμ))\`. Pada tembaga 1 GHz hanya 2 µm. Karena itu foil tipis sudah cukup sebagai pelindung.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def langkah(E, H, S=0.5):
    for i in range(len(H)):
        H[i] += S * (E[i + 1] - E[i])          # E yang tidak rata mengubah H
    for i in range(1, len(E) - 1):
        E[i] += S * (H[i] - H[i - 1])          # H yang tidak rata mengubah E`,
      penjelasan: `
Dua baris ini adalah hukum Faraday dan Ampere–Maxwell di satu dimensi. Tidak ada kata "gelombang", "laju", atau "sinus" di dalamnya.

Tetapi kalau kamu memberi satu tonjolan di E lalu menjalankannya, tonjolan itu terbelah dua dan **berjalan** ke kiri dan kanan. Gelombangnya muncul sendiri.

E dan H disimpan di titik yang **berselang-seling**, setengah langkah satu sama lain. Cara ini bernama FDTD (Yee, 1966), dan masih dipakai untuk merancang antena ponsel. \`S\` harus paling besar 1: informasi tidak boleh bergerak lebih dari satu petak setiap langkah.
`
    }
  ],

  kode: {
    python: String.raw`# Laju cahaya dari dua angka, gelombang yang lahir sendiri, celah ganda, batas ketajaman, dan LCD
import math
e0, m0 = 8.8541878e-12, 4e-7 * math.pi
print(f"1) 1/sqrt(mu0 x eps0) = {1 / math.sqrt(m0 * e0):,.0f} m/s")

N = 400; E = [math.exp(-((i - 100) / 8) ** 2) for i in range(N)]; H = [0.0] * (N - 1)
print("\n2) Satu tonjolan di petak 100, dibiarkan menuruti Maxwell")
for t in range(1, 401):
    for i in range(N - 1): H[i] += 0.5 * (E[i + 1] - E[i])
    for i in range(1, N - 1): E[i] += (0.5 if i < 250 else 0.5 / 4) * (H[i] - H[i - 1])      # mulai petak 250: kaca, eps = 4
    if t in (100, 250, 400):
        p = max(range(N), key=lambda i: abs(E[i])); b = [i for i in range(1, N - 1) if abs(E[i]) > abs(E[i - 1]) and abs(E[i]) >= abs(E[i + 1]) and abs(E[i]) > 0.08]
        print(f"   langkah {t}: puncak di petak " + ", ".join(f"{i} ({E[i]:+.2f})" for i in b))

print("\n3) Celah ganda 0,1 mm, layar 2 m")
for nama, l in (("merah 650 nm", 650e-9), ("hijau 532 nm", 532e-9), ("biru 450 nm", 450e-9)): print(f"   {nama}: jarak antar-garis {l * 2 / 1e-4 * 1000:.1f} mm")
print(f"   rambut dengan laser 650 nm, jarak titik gelap 17 mm: tebalnya {650e-9 * 2 / 0.017 * 1e6:.0f} mikrometer")

print("\n4) Detail terkecil yang bisa dicetak pada chip (k1 = 0,3)")
for nama, l, na in (("DUV kering 193 nm", 193, 0.93), ("DUV rendam air", 193, 1.35), ("EUV 13,5 nm", 13.5, 0.33), ("EUV lensa besar", 13.5, 0.55)): print(f"   {nama:<19} {0.3 * l / na:5.1f} nm")

print("\n5) LCD: penyaring 0 dan 90 derajat, kristal cair memutar cahaya sebesar ...")
for putar in (90, 60, 30, 0): print(f"   {putar:>2} derajat -> lolos {math.cos(math.radians(90 - putar)) ** 2:4.0%}")
print(f"   tiga penyaring 0, 45, 90 derajat tanpa kristal: {math.cos(math.pi / 4) ** 4:.0%} lolos, padahal dua penyaring (0, 90) meloloskan 0%")

print("\n6) Seberapa dalam gelombang masuk ke tembaga?")
for nama, f in (("50 Hz", 50), ("1 MHz", 1e6), ("2,4 GHz", 2.4e9)): print(f"   {nama:<8} {math.sqrt(1.7e-8 / (math.pi * f * m0)) * 1e6:9.1f} mikrometer")`
  },

  output: `1) 1/sqrt(mu0 x eps0) = 299,792,458 m/s

2) Satu tonjolan di petak 100, dibiarkan menuruti Maxwell
   langkah 100: puncak di petak 50 (+0.50), 150 (+0.50)
   langkah 250: puncak di petak 25 (-0.50), 225 (+0.50)
   langkah 400: puncak di petak 100 (-0.50), 199 (-0.17), 274 (+0.33)

3) Celah ganda 0,1 mm, layar 2 m
   merah 650 nm: jarak antar-garis 13.0 mm
   hijau 532 nm: jarak antar-garis 10.6 mm
   biru 450 nm: jarak antar-garis 9.0 mm
   rambut dengan laser 650 nm, jarak titik gelap 17 mm: tebalnya 76 mikrometer

4) Detail terkecil yang bisa dicetak pada chip (k1 = 0,3)
   DUV kering 193 nm    62.3 nm
   DUV rendam air       42.9 nm
   EUV 13,5 nm          12.3 nm
   EUV lensa besar       7.4 nm

5) LCD: penyaring 0 dan 90 derajat, kristal cair memutar cahaya sebesar ...
   90 derajat -> lolos 100%
   60 derajat -> lolos  75%
   30 derajat -> lolos  25%
    0 derajat -> lolos   0%
   tiga penyaring 0, 45, 90 derajat tanpa kristal: 25% lolos, padahal dua penyaring (0, 90) meloloskan 0%

6) Seberapa dalam gelombang masuk ke tembaga?
   50 Hz       9280.2 mikrometer
   1 MHz         65.6 mikrometer
   2,4 GHz        1.3 mikrometer`,

  proyek: [
    {
      nama: 'Dua antena untuk sebuah titik akses (praktikum Jaringan Komputer, percobaan untuk catatan ini)',
      isi: `Di praktikum Jaringan Komputer aku bekerja dengan router. Banyak router Wi-Fi punya **dua antena atau lebih**, dan panduan pemasangannya sering menyarankan salah satunya ditidurkan. Kenapa?

Alasannya polarisasi. Antena tegak memancarkan medan listrik yang tegak. Ponsel yang dipegang mendatar punya antena mendatar, dan menurut hukum Malus, yang tertangkap mendekati **nol**. Pantulan dari dinding mengacak arahnya, sehingga dalam ruangan tidak benar-benar nol, tetapi tetap berkurang.

Dua antena yang saling tegak lurus menjamin setidaknya satu selalu cocok. Jaraknya pun ada gunanya. Kalau di satu antena pantulannya saling menghapus (interferensi), beberapa sentimeter di sebelahnya, setengah gelombang jauhnya, belum tentu begitu. Dua masalah, satu perbaikan murah.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengira gelombang elektromagnetik butuh udara.', kenapa: 'Cahaya matahari menembus ruang hampa.', benar: 'Yang butuh zat perantara adalah bunyi.' },
    { salah: 'Menganggap 5G "berradiasi" seperti sinar X.', kenapa: 'Fotonnya puluhan ribu kali terlalu lemah untuk merusak ikatan kimia.', benar: 'Bandingkan energinya: E = hf.' },
    { salah: 'Memutar satu penyaring lalu heran cahayanya tidak padam.', kenapa: 'Cahaya lampu tidak terpolarisasi.', benar: 'Butuh dua penyaring, atau sumber yang sudah terpolarisasi.' },
    { salah: 'Mengira lensa yang sempurna bisa memperbesar tanpa batas.', kenapa: 'Difraksi membatasi sekitar setengah panjang gelombang.', benar: 'Pakai gelombang yang lebih pendek, misalnya elektron.' }
  ],

  analogi: `Bayangkan **dua orang yang saling melempar bola sambil berlari**.

Orang pertama (listrik) melempar ke orang kedua (magnet). Begitu menangkap, orang kedua melempar kembali, tetapi selalu sedikit **ke depan**. Mereka harus terus berlari untuk menangkapnya.

Kalau salah satu berhenti melempar, keduanya berhenti. Mereka tidak bisa berdiri diam, dan tidak bisa berlari lebih pelan atau lebih cepat. Laju larinya selalu sama: 300.000 kilometer per detik.`,

  latihan: [
    'Berapa panjang gelombang sinyal GPS 1,575 GHz? Berapa panjang antena seperempat gelombangnya?',
    'Celah ganda berjarak 0,2 mm, layar 1,5 m, garis terangnya berjarak 4,5 mm. Berapa panjang gelombangnya? Warnanya?',
    'Titik akses 100 mW memancar rata ke segala arah. Berapa daya per meter persegi pada jarak 10 m? Berapa kuat medan listriknya?',
    'Tulis program pola celah ganda yang memperhitungkan lebar celahnya, dan tunjukkan orde mana yang hilang.',
    'Kenapa oven microwave punya kaca dengan jaring logam berlubang 1–2 mm, dan kamu tetap bisa melihat makanannya? Kenapa makanannya tidak merata panasnya?'
  ],
  kunci: [
    {
      petunjuk: 'λ = c/f.',
      jawab: `3×10⁸ / 1,575×10⁹ = **19 cm**

Seperempatnya: **4,8 cm**. Antena keramik GPS bisa 2,5 cm karena bahannya memperlambat gelombang.`
    },
    {
      petunjuk: 'λ = y·d/L.',
      jawab: '0,0045 × 0,0002 / 1,5 = **600 nm**, jingga.'
    },
    {
      petunjuk: 'Bagi rata di permukaan bola, lalu E = √(377·S).',
      jawab: `S = 0,1/(4π × 100) = **8 × 10⁻⁵ W/m²** (0,08 mW/m²)

E = √(377 × 8×10⁻⁵) = **0,17 V/m**

Sebagai perbandingan, sinar matahari 1.000 W/m², sekitar 12 juta kali lebih kuat.`
    },
    {
      petunjuk: 'Kalikan pola dua celah dengan pola satu celah.',
      bahasa: 'python',
      kode: `import math
def terang(sudut, lam, a, d):
    s = math.sin(sudut)
    b = math.pi * a * s / lam
    satu = 1.0 if abs(b) < 1e-12 else (math.sin(b) / b) ** 2       # lebar celah: selubung
    return satu * math.cos(math.pi * d * s / lam) ** 2              # dua celah: garis halus
lam, a, d = 600e-9, 50e-6, 200e-6
for m in range(0, 10):
    I = terang(math.asin(m * lam / d), lam, a, d)
    print(f"orde {m}: {I:6.1%} " + "#" * round(I * 40) + ("   <- hilang" if I < 1e-6 else ""))`,
      keluaran: `orde 0: 100.0% ########################################
orde 1:  81.1% ################################
orde 2:  40.5% ################
orde 3:   9.0% ####
orde 4:   0.0%    <- hilang
orde 5:   3.2% #
orde 6:   4.5% ##
orde 7:   1.7% #
orde 8:   0.0%    <- hilang
orde 9:   1.0%`,
      catatan: 'Karena d/a = 4, setiap orde keempat jatuh tepat di titik gelap dari pola celah tunggalnya. Dari orde yang hilang, kamu bisa menghitung perbandingan jarak dan lebar celah tanpa mikroskop.'
    },
    {
      petunjuk: 'Bandingkan ukuran lubang dengan panjang gelombangnya.',
      jawab: `Microwave 2,45 GHz panjang gelombangnya **12 cm**, puluhan kali lebih besar daripada lubang jaring. Baginya jaring itu seperti dinding logam utuh. Cahaya tampak 0,0005 mm, ribuan kali lebih kecil daripada lubangnya: lolos dengan mudah.

Panasnya tidak merata karena **gelombang berdiri**. Gelombang yang memantul di dinding saling menguatkan di beberapa titik dan saling menghapus di titik lain, berjarak sekitar 6 cm (setengah gelombang). Piring berputar memindahkan makanan melewati titik-titik itu.

Percobaan yang menyenangkan: lepaskan piring putarnya, masukkan cokelat batangan 20 detik, lalu ukur jarak dua titik yang meleleh. Kalikan dua, kalikan 2,45×10⁹, dan kamu mendapat laju cahaya.`
    }
  ]
});

TOPICS.push({
  id: 'fis2-semikonduktor',
  judul: 'Semikonduktor: Pita Energi, Doping & Sambungan p–n',
  kategori: 'fisika-2',
  tag: ['semikonduktor', 'pita energi', 'celah pita', 'doping', 'sambungan p-n', 'foton', 'LED', 'sel surya', 'efek fotolistrik'],
  ringkas: 'Silikon hampir tidak menghantar. Tambahkan satu atom asing di antara sejuta, dan lahirlah seluruh industri komputer.',

  fungsi: `**Memahami kenapa pasir bisa menjadi prosesor, lampu, kamera, dan panel surya.**

Terpakai di:

- **Dioda dan transistor**: isi semua chip
- **LED, laser, dan layar**
- **Sel surya dan sensor kamera**
- **Memilih bahan**: silikon, GaN, atau SiC`,

  feynman: {
    inti: `Bayangkan gedung parkir dua lantai. Lantai **bawah penuh** mobil, rapat, tidak ada yang bisa bergerak. Lantai **atas kosong**. Itulah silikon murni yang dingin: tidak ada lalu lintas, tidak ada arus.

Kalau satu mobil diangkat ke lantai atas, ia bebas bergerak di sana. Dan di bawah muncul satu **tempat kosong**. Mobil di sebelahnya bisa masuk ke situ, lalu sebelahnya lagi. Tempat kosong itu seolah-olah **berjalan** ke arah berlawanan. Kita menyebutnya *lubang* (hole), dan memperlakukannya sebagai muatan positif.

**Doping** adalah kecurangan yang cerdik. Tambahkan sedikit fosfor: setiap atomnya membawa satu mobil ekstra yang langsung berada di lantai atas (tipe n). Atau boron: setiap atomnya membuat satu tempat kosong di bawah (tipe p).

Lalu tempelkan keduanya. Di perbatasannya terjadi sesuatu yang hanya mengizinkan arus **satu arah**. Itulah dioda.`,
    istilah: [
      { awam: 'lantai bawah yang penuh', teknis: 'pita valensi' },
      { awam: 'lantai atas yang kosong', teknis: 'pita konduksi' },
      { awam: 'tinggi antar-lantai', teknis: 'celah pita (eV)' },
      { awam: 'menambahkan atom asing', teknis: 'doping' },
      { awam: 'tempat kosong yang berjalan', teknis: 'hole' }
    ],
    uji: [
      'Kenapa hambatan silikon turun saat panas, sedangkan tembaga naik?',
      'Kenapa LED biru jauh lebih sulit dibuat daripada merah?',
      'Kenapa panel surya silikon tidak bisa mencapai efisiensi 50%?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung jumlah pembawa muatan, warna LED dari celah pitanya, dan arus dioda pada suhu berbeda.',
    alat: ['LED beberapa warna', 'Multimeter', 'Python'],
    langkah: [
      { judul: 'Cari celah pitanya', isi: 'Si 1,12 eV. GaN 3,4 eV. GaAs 1,42 eV.' },
      { judul: 'Ubah ke warna', isi: 'λ (nm) = 1240 / Eg.' },
      { judul: 'Hitung pembawanya', isi: 'Untuk bahan yang didoping: sama dengan banyak atom dopannya.' },
      { judul: 'Ukur LED', isi: 'Tegangan majunya mendekati Eg dalam volt.' },
      { judul: 'Panaskan dengan pengering rambut', isi: 'Tegangan dioda turun sekitar 2 mV per derajat.' }
    ],
    cek: [
      'Suhu dalam kelvin',
      'Konsentrasi per cm³ atau m³ tidak tertukar',
      'Tegangan LED diukur dengan arus kecil yang sama'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: kenapa chip yang panas bocor',

  konsep: `
**Tiga jenis bahan**

| Jenis | Celah pita | Contoh |
|---|---|---|
| Logam | tidak ada | tembaga |
| Semikonduktor | 0,5–4 eV | Ge 0,67; Si 1,12; GaAs 1,42; SiC 3,3; GaN 3,4 |
| Isolator | di atas 5 eV | SiO₂ 9 |

**Pembawa di bahan murni**: \`nᵢ ∝ T^1,5 · e^(−Eg/2kT)\`. Silikon pada 300 K: 10¹⁰ per cm³. Terdengar banyak, padahal atomnya 5 × 10²² per cm³. Satu di antara lima triliun.

**Doping**: 10¹⁶ per cm³ (satu di antara lima juta) menaikkan pembawanya **sejuta kali**. \`n·p = nᵢ²\` selalu berlaku.

**Sambungan p–n**

1. Elektron dari n menyeberang mengisi lubang di p
2. Di perbatasan tersisa ion yang tidak bisa bergerak: **daerah kosong** (deplesi)
3. Ion itu membuat medan yang menghentikan penyeberangan: penghalang sekitar 0,7 V

\`I = I₀(e^(V/nV_T) − 1)\`, V_T = kT/q = 26 mV pada suhu ruang. Maju: naik 10 kali setiap 60 mV. Mundur: hampir nol.

**Cahaya dan elektron**: energi satu foton \`E = hf = 1240/λ(nm)\` eV

- **LED**: elektron jatuh ke lubang, celahnya menjadi foton
- **Sel surya dan kamera**: foton mengangkat elektron
- Foton dengan energi di bawah celah **lewat begitu saja**

**Efek fotolistrik** (Einstein, 1905): cahaya merah yang sangat terang tidak bisa melepas elektron dari logam, sedangkan cahaya biru redup bisa. Yang penting energi **setiap** foton, bukan jumlahnya.

**Silikon tidak bisa menjadi LED yang baik** karena celahnya "tidak langsung": elektron juga harus mengubah momentumnya. Karena itu LED dan laser memakai GaAs, InP, atau GaN.

**Celah lebar** (SiC, GaN): tahan tegangan tinggi dan panas, dengan saklar yang lebih cepat. Dipakai di adaptor kecil dan mobil listrik.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import math
K = 8.617e-5                                   # tetapan Boltzmann dalam eV per kelvin

def pembawa(Eg, T, n300):
    """Jumlah pembawa muatan bahan murni, dibandingkan nilainya pada 300 K"""
    return n300 * (T / 300) ** 1.5 * math.exp(-Eg / (2 * K) * (1 / T - 1 / 300))`,
      penjelasan: `
Rumus ini punya bentuk yang sama dengan laju reaksi kimia dan penguapan air: \`e^(−energi/kT)\`. Artinya: "berapa peluang sebuah elektron kebetulan mendapat cukup getaran panas untuk melompat?"

\`Eg / 2\`, bukan \`Eg\`, karena setiap lompatan menghasilkan **dua** pembawa (elektron dan lubang).

Untuk silikon dari 25 ke 85 °C, hasilnya naik sekitar 50 kali. Arus bocor transistor mengikutinya. Karena itu chip yang panas memakan lebih banyak daya walaupun sedang diam, lalu menjadi lebih panas lagi.
`
    }
  ],

  kode: {
    python: String.raw`# Pembawa muatan, doping, warna LED, dioda, dan batas sel surya
import math
K, q = 8.617e-5, 1.602e-19
def pembawa(Eg, T, n300): return n300 * (T / 300) ** 1.5 * math.exp(-Eg / (2 * K) * (1 / T - 1 / 300))
print("1) Pembawa muatan bahan murni (per cm3)")
for nama, Eg, n in (("germanium", 0.67, 2.4e13), ("silikon", 1.12, 1e10), ("GaN", 3.4, 2e-10)):
    print(f"   {nama:<10}" + "  ".join(f"{c} C: {pembawa(Eg, c + 273.15, n):8.1e}" for c in (25, 85, 150)))

print("\n2) Menambah fosfor ke silikon")
for d in (0, 1e14, 1e16, 1e19):
    n = d / 2 + math.sqrt((d / 2) ** 2 + 1e20); p = 1e20 / n
    print(f"   {'murni' if d == 0 else f'1 atom per {5e22 / d:,.0f}':<27} elektron {n:.0e}, hole {p:.0e}, hambatan jenis {1 / (q * (n * 1350 + p * 480)):.3g} ohm.cm")

print("\n3) Warna dari celah pita")
for nama, Eg in (("silikon", 1.12), ("GaAs", 1.42), ("AlInGaP merah", 1.95), ("InGaN hijau", 2.36), ("InGaN biru", 2.70), ("GaN", 3.4)):
    l = 1240 / Eg; print(f"   {nama:<14} {Eg:.2f} eV -> {l:5.0f} nm  {'inframerah' if l > 750 else 'ultraviolet' if l < 380 else 'tampak'}")

print("\n4) Dioda silikon pada 0,60 V")
for c in (0, 25, 50, 85):
    T = c + 273.15; I0 = 1e-14 * (pembawa(1.12, T, 1) / pembawa(1.12, 298.15, 1)) ** 2
    V1 = K * T * math.log(1e-3 / I0 + 1)
    print(f"   {c:>2} C: arus {I0 * math.exp(0.60 / (K * T)) * 1000:9.4f} mA; untuk 1 mA butuh {V1:.3f} V")

print("\n5) Sinar matahari (benda hitam 5.778 K): berapa yang bisa menjadi listrik?")
def bagian(Eg):
    kT = K * 5778; guna = semua = 0.0
    for i in range(1, 2400):
        E = i * 0.005; f = E ** 3 / (math.exp(E / kT) - 1); semua += f
        if E >= Eg: guna += f * Eg / E
    return guna / semua
for nama, Eg in (("germanium", 0.67), ("silikon", 1.12), ("perovskit", 1.6), ("GaN", 3.4)): print(f"   {nama:<10} celah {Eg:.2f} eV: paling banyak {bagian(Eg):.0%} (sebelum rugi lain)")`
  },

  output: `1) Pembawa muatan bahan murni (per cm3)
   germanium 25 C:  2.2e+13  85 C:  2.6e+14  150 C:  1.7e+15
   silikon   25 C:  8.7e+09  85 C:  4.4e+11  150 C:  9.2e+12
   GaN       25 C:  1.3e-10  85 C:  1.1e-05  150 C:  6.9e-02

2) Menambah fosfor ke silikon
   murni                       elektron 1e+10, hole 1e+10, hambatan jenis 3.41e+05 ohm.cm
   1 atom per 500,000,000      elektron 1e+14, hole 1e+06, hambatan jenis 46.2 ohm.cm
   1 atom per 5,000,000        elektron 1e+16, hole 1e+04, hambatan jenis 0.462 ohm.cm
   1 atom per 5,000            elektron 1e+19, hole 1e+01, hambatan jenis 0.000462 ohm.cm

3) Warna dari celah pita
   silikon        1.12 eV ->  1107 nm  inframerah
   GaAs           1.42 eV ->   873 nm  inframerah
   AlInGaP merah  1.95 eV ->   636 nm  tampak
   InGaN hijau    2.36 eV ->   525 nm  tampak
   InGaN biru     2.70 eV ->   459 nm  tampak
   GaN            3.40 eV ->   365 nm  ultraviolet

4) Dioda silikon pada 0,60 V
    0 C: arus    0.0167 mA; untuk 1 mA butuh 0.696 V
   25 C: arus    0.1388 mA; untuk 1 mA butuh 0.651 V
   50 C: arus    0.8461 mA; untuk 1 mA butuh 0.605 V
   85 C: arus    7.1446 mA; untuk 1 mA butuh 0.539 V

5) Sinar matahari (benda hitam 5.778 K): berapa yang bisa menjadi listrik?
   germanium  celah 0.67 eV: paling banyak 38% (sebelum rugi lain)
   silikon    celah 1.12 eV: paling banyak 44% (sebelum rugi lain)
   perovskit  celah 1.60 eV: paling banyak 38% (sebelum rugi lain)
   GaN        celah 3.40 eV: paling banyak 7% (sebelum rugi lain)`,

  proyek: [
    {
      nama: 'CPU yang melambat sendiri saat semua inti bekerja (uji beban laptop, Oktober 2026)',
      isi: `Saat menguji laptopku, satu inti berjalan di **3,6 GHz** dengan 27 W. Ketika keenam intinya bekerja, lajunya turun ke **2,9 GHz** dengan 34–35 W.

Fisika di halaman ini menjelaskan setengah ceritanya. Daya untuk berpindah sebanding dengan C·V²·f, dan enam inti berarti enam kali C. Tetapi ada setengah yang lain: **kebocoran**. Transistor yang diam pun meneruskan sedikit arus, dan jumlahnya naik berkali-kali lipat dengan suhu.

Jadi panas menimbulkan kebocoran, dan kebocoran menimbulkan panas. Kalau dibiarkan, lingkaran itu bisa lepas kendali. Pengatur daya di prosesor memutus lingkaran itu dengan menurunkan tegangan dan frekuensinya. Laptop yang "melambat saat panas" bukan laptop yang rusak. Ia sedang menjaga dirinya sendiri.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengira hole adalah partikel.', kenapa: 'Ia hanya tempat kosong yang tampak bergerak.', benar: 'Bayangkan kursi kosong di bioskop yang berpindah.' },
    { salah: 'Mengira tipe n bermuatan negatif.', kenapa: 'Atom dopannya punya proton ekstra juga. Totalnya netral.', benar: 'Yang berlebih hanya pembawa yang **bebas**.' },
    { salah: 'Memasang LED paralel tanpa hambatan masing-masing.', kenapa: 'Yang sedikit lebih panas mengambil arus lebih banyak, lalu makin panas.', benar: 'Satu hambatan untuk setiap LED.' },
    { salah: 'Mengharapkan foton inframerah kuat menyalakan sel surya bercelah lebar.', kenapa: 'Energi tiap fotonnya tidak cukup.', benar: 'Cocokkan celah pita dengan cahayanya.' }
  ],

  analogi: `Bayangkan **tangga yang terlalu tinggi untuk dilompati**.

Logam tidak punya anak tangga: semua orang berjalan bebas. Isolator punya tembok lima meter: tidak ada yang bisa melewatinya. Semikonduktor punya tembok **satu meter**. Kebanyakan orang tidak melompatinya, tetapi kalau lantainya bergetar (panas) atau ada yang mendorong (cahaya), beberapa berhasil.

Pabrik chip menaruh beberapa orang di atas tembok sejak awal. Itulah **doping**.`,

  latihan: [
    'LED memancarkan 525 nm. Berapa celah pitanya, dan kira-kira berapa tegangan majunya?',
    'Silikon didoping boron 2 × 10¹⁷ per cm³. Berapa hole dan elektronnya? Tipe apa?',
    'Penghalang sambungan p–n: V = V_T·ln(N_A·N_D/nᵢ²). Hitung untuk N_A = 10¹⁷ dan N_D = 10¹⁶.',
    'Tulis program yang mensimulasikan elektron acak di dua daerah berbeda konsentrasi, dan tunjukkan bagaimana medan di perbatasan menghentikan penyebarannya.',
    'Kamera ponsel bisa melihat cahaya remote TV (940 nm) sebagai titik ungu, tetapi matamu tidak. Jelaskan, dan jelaskan kenapa kamera belakang sering tidak bisa.'
  ],
  kunci: [
    {
      petunjuk: 'E = 1240/λ.',
      jawab: `1240/525 = **2,36 eV**

Tegangan majunya mulai sekitar 2,3 V. Pada arus kerja, LED hijau InGaN biasanya butuh 2,8–3,2 V karena hambatan bahannya.`
    },
    {
      petunjuk: 'Boron punya tiga elektron valensi: menerima.',
      jawab: `Tipe **p**. Hole = **2 × 10¹⁷** per cm³

Elektron = nᵢ²/p = 10²⁰/2×10¹⁷ = **500** per cm³`
    },
    {
      petunjuk: 'Masukkan ke rumusnya dengan V_T = 0,0259 V.',
      jawab: `N_A·N_D/nᵢ² = 10³³/10²⁰ = 10¹³

ln(10¹³) = 29,9, dikali 0,0259 = **0,78 V**

Menaikkan doping sepuluh kali hanya menambah 0,06 V. Karena itu semua dioda silikon tampak "sekitar 0,7 volt".`
    },
    {
      petunjuk: 'Langkah acak membawa mereka menyeberang. Setiap yang menyeberang meninggalkan muatan yang menarik kembali.',
      bahasa: 'python',
      kode: `import random
random.seed(14)
N = 40000
def jalan(muatan, langkah=400):
    x = [random.uniform(0, 1) for _ in range(N)]             # semua mulai di sisi n (0..1), sisi p di (1..2)
    catat = []
    for t in range(langkah + 1):
        kanan = sum(v > 1 for v in x) / N
        if t in (0, 20, 100, 200, 400): catat.append(kanan)
        dorong = muatan * kanan                                # makin banyak yang pergi, makin kuat ditarik
        for i in range(N):
            v = x[i] + random.gauss(0, 0.04) - (dorong * 0.02 if 0.8 < x[i] < 1.2 else 0)
            x[i] = -v if v < 0 else 4 - v if v > 2 else v
    return catat
for nama, m in (("tanpa medan (muatan diabaikan)", 0), ("dengan medan dari ion yang tertinggal", 40)):
    print(f"{nama:<39}" + "  ".join(f"{v:.1%}" for v in jalan(m)))`,
      keluaran: `tanpa medan (muatan diabaikan)         0.0%  7.1%  16.2%  22.7%  31.8%
dengan medan dari ion yang tertinggal  0.0%  1.2%  1.2%  1.2%  1.2%`,
      catatan: 'Tanpa medan, elektronnya terus menyebar menuju pembagian rata, 50%. Dengan medan, penyebarannya berhenti jauh sebelum itu: yang menyeberang karena acak sama banyak dengan yang ditarik kembali. Keseimbangan itulah daerah deplesi, dan medannya itulah penghalang 0,7 V.'
    },
    {
      petunjuk: 'Bandingkan energi foton 940 nm dengan celah silikon.',
      jawab: `940 nm berarti 1,32 eV, sedikit di atas celah silikon (1,12 eV). Jadi sensor kamera **bisa** menangkapnya. Batas silikon ada di 1.107 nm.

Matamu memakai molekul, bukan silikon, dan molekul itu berhenti bereaksi di sekitar 700–750 nm.

Warnanya ungu karena penyaring merah, hijau, dan biru di atas pikselnya sama-sama bocor di inframerah dekat, sehingga semua piksel terisi sedikit.

Kamera belakang biasanya memakai **penyaring inframerah** yang lebih baik, supaya warna fotonya tidak kacau di bawah sinar matahari. Kamera depan sering memakai yang lebih murah. Itu juga cara cepat menguji apakah remote TV masih hidup.`
    }
  ]
});
