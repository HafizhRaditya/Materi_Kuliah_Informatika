/* ============================================================
   robotika.js — materi Kontrol dan Robotika
   (Teknik Komputer semester 7)

   Mata kuliah ini TIDAK ada di Informatika. Kendalinya sendiri
   (PID, kestabilan) sudah ditulis di sistem-kendali.js; di sini
   robotnya. Pokok bahasannya mengikuti silabus Teknik Komputer
   Undip (2024), ITS (Pengantar Robotika dan Persepsi Robotika,
   2023), dan UB (2024), dengan rujukan:

     - Craig, "Introduction to Robotics: Mechanics and Control"
     - Siegwart dkk., "Introduction to Autonomous Mobile Robots"
     - Thrun dkk., "Probabilistic Robotics"
     - Dokumentasi resmi ROS 2

   Semua contoh disimulasikan dengan Python tanpa pustaka,
   karena belum ada robot sungguhan yang dipakai di sini.
   Bagian proyek yang belum pernah dikerjakan ditulis apa adanya
   sebagai percobaan untuk catatan ini.
   ============================================================ */

TOPICS.push({
  id: 'robot-koordinat',
  judul: 'Kerangka Koordinat, Rotasi & Transformasi Homogen',
  kategori: 'robotika',
  tag: ['kerangka koordinat', 'matriks rotasi', 'transformasi homogen', 'kuaternion', 'gimbal lock', 'sudut Euler', 'tf'],
  ringkas: '"Bolanya di kiri." Kiri siapa? Separuh kesalahan robot berawal dari pertanyaan itu.',

  fungsi: `**Menerjemahkan "di mana" dari sudut pandang kamera, tangan, dan ruangan, tanpa tertukar.**

Terpakai di:

- **Robot** yang mengambil benda yang dilihat kameranya
- **Drone dan ponsel**: ke mana ia menghadap?
- **Permainan 3D** dan realitas tertambah
- **Peta**: dari GPS ke layar`,

  feynman: {
    inti: `Kamu duduk berhadapan dengan temanmu. Ada gelas di antara kalian. Kamu berkata "di kanan", temanmu berkata "di kiri". Keduanya benar. Yang berbeda adalah **siapa yang melihat**.

Robot punya masalah itu berkali-kali lipat. Kamera berkata: "Gelas 40 cm di depanku." Tetapi kameranya menempel miring di kepala, kepalanya di atas badan, dan badannya berada di sudut ruangan. Tangannya butuh jawaban dari sudut pandang **tangan**.

Untungnya, setiap terjemahan hanya terdiri dari dua hal: **putar** lalu **geser**. Keduanya bisa ditulis dalam satu tabel angka kecil. Dan terjemahan dari kamera ke ruangan tinggal mengalikan tabel-tabelnya berurutan, seperti estafet.`,
    istilah: [
      { awam: 'sudut pandang tertentu', teknis: 'kerangka (frame)' },
      { awam: 'tabel untuk memutar', teknis: 'matriks rotasi' },
      { awam: 'putar dan geser dalam satu tabel', teknis: 'transformasi homogen' },
      { awam: 'memutar sekali terhadap satu sumbu miring', teknis: 'kuaternion' },
      { awam: 'dua sumbu berimpit sehingga satu arah hilang', teknis: 'gimbal lock' }
    ],
    uji: [
      'Kenapa putar-lalu-geser berbeda dari geser-lalu-putar?',
      'Bagaimana kebalikan sebuah transformasi dicari tanpa menghitung invers umum?',
      'Kenapa sudut 359° dan 1° bermasalah kalau dirata-rata?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menuliskan rantai kerangka sebuah robot dan menghitung posisi benda dari sudut pandang mana pun.',
    alat: ['Kertas', 'Penggaris', 'Python'],
    langkah: [
      { judul: 'Gambar setiap kerangka', isi: 'Titik nol dan dua (atau tiga) sumbu. Merah x, hijau y, biru z.' },
      { judul: 'Tulis putar dan gesernya', isi: '"Kamera berada di 10 cm depan badan, menunduk 30°."' },
      { judul: 'Beri nama yang jelas', isi: `\`T_ruang_robot\` berarti dari robot ke ruang.` },
      { judul: 'Kalikan berurutan', isi: 'Nama di tengah harus bertemu: ruang←robot, robot←kamera.' },
      { judul: 'Uji dengan titik mudah', isi: 'Titik nol dan satu meter ke depan.' }
    ],
    cek: [
      'Setiap posisi di kode punya nama kerangkanya',
      'Sudut dalam radian di dalam program',
      'Kebalikannya mengembalikan titik semula'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: estafet kerangka',

  konsep: `
**Rotasi 2D** sebesar θ, berlawanan arah jarum jam

\`x' = x·cos θ − y·sin θ\`, \`y' = x·sin θ + y·cos θ\`

**Transformasi homogen** (2D)

| | | |
|---|---|---|
| cos θ | −sin θ | tx |
| sin θ | cos θ | ty |
| 0 | 0 | 1 |

Titik ditulis (x, y, 1). Vektor arah ditulis (x, y, 0), supaya tidak ikut tergeser.

**Rantai**: \`T_ruang_kamera = T_ruang_robot · T_robot_kamera\`

**Kebalikan**: putarannya ditranspos, gesernya \`−Rᵀ·t\`. Murah dan tepat.

**Aturan tangan kanan**: x ke depan, y ke kiri, z ke atas. Sudut positif berlawanan arah jarum jam dilihat dari atas. Layar komputer melanggarnya: y ke bawah.

**Putaran 3D**

| Cara | Angka | Kelebihan | Kekurangan |
|---|---|---|---|
| Sudut Euler (roll, pitch, yaw) | 3 | mudah dibaca | gimbal lock, urutannya penting |
| Matriks | 9 | mudah dikalikan | boros, bisa melenceng |
| Sumbu dan sudut | 4 | mudah dibayangkan | sulit digabung |
| Kuaternion | 4 | ringkas, mulus, tanpa gimbal lock | tidak terbayangkan |

**Kuaternion**: \`q = (cos(θ/2), sumbu·sin(θ/2))\`. Selalu dinormalkan. q dan −q adalah putaran yang **sama**.

**Gimbal lock**: saat pitch = 90°, roll dan yaw memutar terhadap sumbu yang sama. Satu kebebasan hilang. Sensornya baik-baik saja; yang rusak hanya **cara menulisnya**.

**Selisih sudut** yang aman: \`atan2(sin(a − b), cos(a − b))\`

Dasar perkalian matriks ada di Aljabar Linear.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import math

def T(x, y, derajat):                                   # dari kerangka anak ke kerangka induk
    c, s = math.cos(math.radians(derajat)), math.sin(math.radians(derajat))
    return [[c, -s, x], [s, c, y], [0, 0, 1]]

def kali(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(3)) for j in range(3)] for i in range(3)]

def balik(M):
    (a, b, x), (c, d, y), _ = M
    return [[a, c, -(a * x + c * y)], [b, d, -(b * x + d * y)], [0, 0, 1]]

ruang_robot = T(3, 4, 90)
robot_kamera = T(0.2, 0, -30)
ruang_kamera = kali(ruang_robot, robot_kamera)         # ruang <- robot <- kamera`,
      penjelasan: `
Perhatikan **nama** variabelnya. \`ruang_robot\` dikali \`robot_kamera\`: kata di tengah bertemu dan hilang, menyisakan \`ruang_kamera\`. Kalau namanya tidak bertemu, perkaliannya salah. Aturan sesederhana itu menangkap kesalahan yang bisa memakan waktu berjam-jam.

\`balik\` tidak memakai invers umum. Untuk putaran, kebalikannya sama dengan transposnya. Lebih cepat, dan tidak pernah gagal.

Kesalahan paling umum: memakai \`T\` yang arahnya terbalik. Hasilnya **tampak masuk akal** selama robotnya menghadap 0°, lalu kacau begitu ia berbelok.
`
    }
  ],

  kode: {
    python: String.raw`# Rantai kerangka, urutan putar-geser, gimbal lock, kuaternion, dan rata-rata sudut
import math
def T(x, y, d): c, s = math.cos(math.radians(d)), math.sin(math.radians(d)); return [[c, -s, x], [s, c, y], [0, 0, 1]]
def kali(A, B): n = len(A); return [[sum(A[i][k] * B[k][j] for k in range(n)) for j in range(len(B[0]))] for i in range(n)]
def balik(M): (a, b, x), (c, d, y), _ = M; return [[a, c, -(a * x + c * y)], [b, d, -(b * x + d * y)], [0, 0, 1]]
def titik(M, p): return tuple(round(sum(M[i][k] * v for k, v in enumerate((*p, 1))), 3) + 0.0 for i in range(2))
ruang_robot, robot_kamera, robot_tangan = T(3, 4, 90), T(0.2, 0, -30), T(0, -0.15, 0)
gelas = (0.5, 0.1); ruang_kamera = kali(ruang_robot, robot_kamera)
print("1) Kamera melihat gelas di", gelas, "meter")
print("   menurut ruangan:", titik(ruang_kamera, gelas)); print("   menurut badan  :", titik(robot_kamera, gelas))
print("   menurut tangan :", titik(kali(balik(robot_tangan), robot_kamera), gelas))
print("   dibalik lagi ke kamera:", titik(balik(ruang_kamera), titik(ruang_kamera, gelas)))

print("\n2) Titik (1, 0): urutan menentukan hasil")
print("   putar 90 lalu geser (2, 0):", titik(kali(T(2, 0, 0), T(0, 0, 90)), (1, 0)), "  geser lalu putar:", titik(kali(T(0, 0, 90), T(2, 0, 0)), (1, 0)))

def R3(roll, pitch, yaw):
    a, b, c = map(math.radians, (roll, pitch, yaw)); X = [[1, 0, 0], [0, math.cos(a), -math.sin(a)], [0, math.sin(a), math.cos(a)]]
    Y = [[math.cos(b), 0, math.sin(b)], [0, 1, 0], [-math.sin(b), 0, math.cos(b)]]; Z = [[math.cos(c), -math.sin(c), 0], [math.sin(c), math.cos(c), 0], [0, 0, 1]]
    return kali(Z, kali(Y, X))
beda = lambda A, B: max(abs(p - q) for r, s in zip(A, B) for p, q in zip(r, s))
print("\n3) Gimbal lock: roll +20 dibanding yaw -20")
for p in (0, 45, 90): print(f"   pitch {p:>2}: perbedaan hasil {beda(R3(20, p, 0), R3(0, p, -20)):.3f}{'  <- tidak bisa dibedakan' if p == 90 else ''}")

def q(sumbu, d): n = math.sqrt(sum(v * v for v in sumbu)); h = math.radians(d) / 2; return (math.cos(h), *(v / n * math.sin(h) for v in sumbu))
def qk(a, b): w, x, y, z = a; W, X, Y, Z = b; return (w*W - x*X - y*Y - z*Z, w*X + x*W + y*Z - z*Y, w*Y - x*Z + y*W + z*X, w*Z + x*Y - y*X + z*W)
def slerp(a, b, t):
    d = sum(x * y for x, y in zip(a, b)); b, d = (b, d) if d >= 0 else (tuple(-v for v in b), -d); s = math.acos(min(1, d))
    return a if s < 1e-9 else tuple((math.sin((1 - t) * s) * x + math.sin(t * s) * y) / math.sin(s) for x, y in zip(a, b))
sudut = lambda q: 2 * math.degrees(math.acos(min(1, abs(q[0]))))
g = qk(q((0, 0, 1), 90), q((1, 0, 0), 90)); print(f"\n4) Putar 90 terhadap x lalu 90 terhadap z = satu putaran {sudut(g):.0f} derajat terhadap sumbu ({', '.join(f'{v / math.sin(math.acos(g[0])):.2f}' for v in g[1:])})")
print("   dari 0 ke 120 derajat dengan slerp:", [round(sudut(slerp((1, 0, 0, 0), g, t / 4))) for t in range(5)])

a = [350, 355, 5, 10]; m = math.degrees(math.atan2(sum(math.sin(math.radians(v)) for v in a), sum(math.cos(math.radians(v)) for v in a)))
print(f"\n5) Arah {a}: rata-rata biasa {sum(a) / 4:.0f} derajat (menghadap ke belakang!), rata-rata melingkar {abs(round(m, 1)):.0f} derajat")`
  },

  output: `1) Kamera melihat gelas di (0.5, 0.1) meter
   menurut ruangan: (3.163, 4.683)
   menurut badan  : (0.683, -0.163)
   menurut tangan : (0.683, -0.013)
   dibalik lagi ke kamera: (0.5, 0.1)

2) Titik (1, 0): urutan menentukan hasil
   putar 90 lalu geser (2, 0): (2.0, 1.0)   geser lalu putar: (0.0, 3.0)

3) Gimbal lock: roll +20 dibanding yaw -20
   pitch  0: perbedaan hasil 0.342
   pitch 45: perbedaan hasil 0.242
   pitch 90: perbedaan hasil 0.000  <- tidak bisa dibedakan

4) Putar 90 terhadap x lalu 90 terhadap z = satu putaran 120 derajat terhadap sumbu (0.58, 0.58, 0.58)
   dari 0 ke 120 derajat dengan slerp: [0, 30, 60, 90, 120]

5) Arah [350, 355, 5, 10]: rata-rata biasa 180 derajat (menghadap ke belakang!), rata-rata melingkar 0 derajat`,

  proyek: [
    {
      nama: 'Atas yang nilainya berkurang (permainan ular Java Swing, PBO)',
      isi: `Dalam permainan ular yang kubuat dengan Java Swing, bergerak ke **atas** berarti y **dikurangi** satu petak (\`y[0] = y[0] - UNIT_SIZE\`). Titik nol layar ada di pojok kiri **atas**, dan y bertambah ke bawah.

Untuk permainan di atas petak, itu cukup dihafal. Tetapi seandainya ularnya digambar dari peta yang memakai arah matematika (y ke atas), semuanya akan terbalik seperti di cermin, dan "belok kiri" menjadi belok kanan. Bukan karena rumusnya salah, melainkan karena dua kerangka dicampur tanpa diterjemahkan.

Kebiasaan yang mencegahnya: lakukan **semua** hitungan di satu kerangka (matematika), lalu terjemahkan ke layar di **satu** fungsi saja, tepat sebelum menggambar: \`layar_y = tinggi − y\`. Robot memakai aturan yang sama. Terjemahannya ada di tepi, bukan tersebar di mana-mana.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menyimpan posisi tanpa nama kerangka.', kenapa: 'Seminggu kemudian tidak ada yang tahu itu milik siapa.', benar: `\`gelas_di_kamera\`, \`gelas_di_ruang\`.` },
    { salah: 'Mencampur derajat dan radian.', kenapa: 'sin(90) = 0,894, dan robotnya berputar aneh.', benar: 'Radian di dalam, derajat hanya untuk ditampilkan.' },
    { salah: 'Mengurangkan sudut begitu saja.', kenapa: '359° − 1° = 358°, robot berputar hampir penuh.', benar: `Pakai \`atan2(sin, cos)\` dari selisihnya.` },
    { salah: 'Memakai sudut Euler untuk drone yang bisa jungkir balik.', kenapa: 'Gimbal lock.', benar: 'Kuaternion di dalam, Euler hanya untuk dibaca manusia.' }
  ],

  analogi: `Bayangkan **estafet penerjemah** di sidang internasional.

Pembicara berbahasa Jepang. Penerjemah pertama mengubahnya ke Inggris, yang kedua ke Indonesia. Kamu mendengar Indonesia, dan maknanya utuh, **asalkan urutannya benar**.

Kalau penerjemah Inggris–Indonesia berbicara lebih dulu, tidak ada yang bisa dipahami. Itulah kenapa perkalian matriks tidak boleh dibalik.`,

  latihan: [
    'Titik (2, 1) diputar 90° berlawanan arah jarum jam. Di mana?',
    'Robot berada di (3, 4) dan menghadap 90° (ke atas). Ia melihat benda 1 m tepat di depannya. Di mana benda itu menurut ruangan?',
    'Robot yang sama. Ada pintu di (1, 4) menurut ruangan. Di mana pintu itu menurut robot (x depan, y kiri)?',
    'Tulis fungsi yang menerima daftar kerangka bernama dan menghitung transformasi antara dua kerangka mana pun.',
    'Kamera di kepala robot dipasang, tetapi sudutnya tidak diketahui persis. Rancang cara mengukurnya dengan benda yang posisinya diketahui, dan jelaskan akibat salah 2° pada jarak 3 m.'
  ],
  kunci: [
    {
      petunjuk: `x' = −y dan y' = x untuk 90°.`,
      jawab: '**(−1, 2)**'
    },
    {
      petunjuk: 'Arah depannya adalah (cos 90°, sin 90°).',
      jawab: '(3, 4) + (0, 1) = **(3, 5)**'
    },
    {
      petunjuk: 'Kurangi posisinya, lalu putar −90°.',
      jawab: `Selisih: (−2, 0)

x depan = cos 90·(−2) + sin 90·0 = 0

y kiri = −sin 90·(−2) + cos 90·0 = 2

**(0, 2)**: tepat dua meter di kiri. Masuk akal, karena ia menghadap ke atas dan pintunya ke arah barat.`
    },
    {
      petunjuk: 'Setiap kerangka tahu induknya. Naik dari keduanya sampai ke akar.',
      bahasa: 'python',
      kode: `import math
def T(x, y, d): c, s = math.cos(math.radians(d)), math.sin(math.radians(d)); return [[c, -s, x], [s, c, y], [0, 0, 1]]
def kali(A, B): return [[sum(A[i][k] * B[k][j] for k in range(3)) for j in range(3)] for i in range(3)]
def balik(M): (a, b, x), (c, d, y), _ = M; return [[a, c, -(a * x + c * y)], [b, d, -(b * x + d * y)], [0, 0, 1]]
POHON = {"robot": ("ruang", T(2, 1, 45)), "kamera": ("robot", T(0.3, 0, 0)), "bahu": ("robot", T(0, 0.2, 90)), "tangan": ("bahu", T(0.4, 0, -90))}
def ke_akar(k):
    M = T(0, 0, 0)
    while k in POHON: k, A = POHON[k]; M = kali(A, M)
    return k, M
def cari(ke, dari):
    (a, A), (b, B) = ke_akar(ke), ke_akar(dari)
    if a != b: raise ValueError(f"{ke} dan {dari} tidak tersambung")
    return kali(balik(A), B)
for ke, dari in (("ruang", "kamera"), ("tangan", "kamera"), ("kamera", "tangan")):
    M = cari(ke, dari); print(f"{dari} menurut {ke:<7}: x {M[0][2] + 0.0:6.3f}, y {M[1][2] + 0.0:6.3f}, arah {math.degrees(math.atan2(M[1][0], M[0][0])):6.1f}")
I = kali(cari("tangan", "kamera"), cari("kamera", "tangan"))
print("bolak-balik kembali ke identitas:", all(abs(I[i][j] - (i == j)) < 1e-12 for i in range(3) for j in range(3)))
POHON["meja"] = ("dapur", T(0, 0, 0))
try: cari("robot", "meja")
except ValueError as e: print("galat:", e)`,
      keluaran: `kamera menurut ruang  : x  2.212, y  1.212, arah   45.0
kamera menurut tangan : x  0.300, y -0.600, arah    0.0
tangan menurut kamera : x -0.300, y  0.600, arah    0.0
bolak-balik kembali ke identitas: True
galat: robot dan meja tidak tersambung`,
      catatan: 'Ini versi kecil dari **tf2** di ROS 2. Yang asli juga menyimpan **waktu**, supaya bisa menjawab "di mana kameranya saat gambar itu diambil?"'
    },
    {
      petunjuk: 'Cari putaran dan geser yang paling cocok untuk banyak titik.',
      jawab: `**Cara mengukur**

1. Letakkan papan catur (atau penanda bercorak) di beberapa tempat yang posisinya diukur dari badan robot
2. Kamera mencatat posisi titik yang sama menurut dirinya
3. Cari satu putaran dan satu geser yang membuat keduanya berimpit, dengan kuadrat terkecil. Untuk 2D: pusatkan kedua kumpulan titik, lalu \`θ = atan2(Σ(x·Y − y·X), Σ(x·X + y·Y))\`
4. Periksa dengan titik yang tidak ikut dihitung

Memakai 20 titik yang menyebar jauh lebih baik daripada 3 titik berdekatan.

**Akibat salah 2°**: 3 m × tan 2° = **10,5 cm**. Tangannya akan menggenggam udara di samping gelas. Pada jarak 30 cm, salahnya hanya 1 cm. Karena itu banyak robot memasang kamera kedua di pergelangan tangannya.`
    }
  ]
});

TOPICS.push({
  id: 'robot-kinematika',
  judul: 'Kinematika Lengan: Maju, Balik & Jacobian',
  kategori: 'robotika',
  tag: ['kinematika maju', 'kinematika balik', 'Jacobian', 'singularitas', 'lengan robot', 'ruang kerja', 'Denavit-Hartenberg'],
  ringkas: 'Kalau bahu 30° dan siku 45°, di mana tangannya? Mudah. Kalau tangannya harus di sana, berapa sudutnya? Itu cerita lain.',

  fungsi: `**Menggerakkan ujung lengan ke tempat yang diinginkan, padahal yang bisa diputar hanya sendinya.**

Terpakai di:

- **Lengan robot** pabrik dan bedah
- **Animasi**: kaki karakter yang menapak di tangga
- **Mesin gambar** dan pencetak 3D delta
- **Robot berkaki**`,

  feynman: {
    inti: `Pejamkan mata dan sentuh hidungmu. Otakmu baru saja menyelesaikan soal yang sulit: dari posisi hidung, ia menemukan sudut bahu, siku, dan pergelangan. Kamu tidak merasakannya, karena sudah berlatih sejak bayi.

Arah sebaliknya mudah. Kalau aku memberi tahu semua sudutnya, posisi tangan tinggal dihitung: ujung lengan atas, lalu dari sana ujung lengan bawah. Itu **kinematika maju**.

**Kinematika balik** sulit karena tiga hal. Jawabannya bisa **dua** (siku ke atas atau ke bawah). Bisa **tidak ada** (terlalu jauh). Bisa **tak hingga** (kalau sendinya berlebih).

Dan ada tempat yang aneh. Luruskan lenganmu sepenuhnya, lalu coba dorong tangan lebih jauh ke depan. Tidak ada putaran sendi yang bisa melakukannya. Itulah **singularitas**.`,
    istilah: [
      { awam: 'dari sudut sendi ke posisi tangan', teknis: 'kinematika maju' },
      { awam: 'dari posisi tangan ke sudut sendi', teknis: 'kinematika balik' },
      { awam: 'semua tempat yang terjangkau', teknis: 'ruang kerja' },
      { awam: 'tabel "sendi ini bergerak, tangan ke mana"', teknis: 'Jacobian' },
      { awam: 'posisi yang membuat satu arah mustahil', teknis: 'singularitas' }
    ],
    uji: [
      'Kenapa lengan dua ruas punya dua jawaban untuk hampir semua titik?',
      'Apa yang terjadi pada kecepatan sendi di dekat singularitas?',
      'Kenapa lengan industri biasanya punya enam sendi?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung sudut lengan dua ruas untuk titik mana pun, dan menggerakkan lengan yang lebih panjang secara numerik.',
    alat: ['Dua penggaris dan paku payung', 'Busur derajat', 'Python'],
    langkah: [
      { judul: 'Buat lengan kertasnya', isi: 'Dua ruas, 15 cm dan 10 cm.' },
      { judul: 'Tandai ruang kerjanya', isi: 'Putar semuanya. Gambar batas luar dan dalamnya.' },
      { judul: 'Hitung balik untuk satu titik', isi: 'Lalu atur sudutnya dan lihat apakah ujungnya sampai.' },
      { judul: 'Cari jawaban kedua', isi: 'Siku ke arah lain, titik yang sama.' },
      { judul: 'Luruskan lengannya', isi: 'Rasakan arah mana yang tidak bisa digerakkan.' }
    ],
    cek: [
      'Titik di luar jangkauan ditolak, bukan menghasilkan NaN',
      'Batas sudut setiap sendi diperiksa',
      'Jawaban dipilih yang terdekat dengan posisi sekarang'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: dua jawaban, pilih yang paling dekat',

  konsep: `
**Lengan dua ruas** (L₁, L₂)

Maju:

- \`x = L₁·cos θ₁ + L₂·cos(θ₁ + θ₂)\`
- \`y = L₁·sin θ₁ + L₂·sin(θ₁ + θ₂)\`

Balik:

- \`c = (x² + y² − L₁² − L₂²)/(2·L₁·L₂)\`. Kalau |c| > 1, tidak terjangkau
- \`θ₂ = ±acos(c)\`
- \`θ₁ = atan2(y, x) − atan2(L₂·sin θ₂, L₁ + L₂·cos θ₂)\`

**Ruang kerja**: cincin dengan jari-jari luar L₁ + L₂ dan dalam |L₁ − L₂|.

**Jacobian**: \`v_tangan = J(θ)·kecepatan_sendi\`

- \`det J = L₁·L₂·sin θ₂\`. Nol saat lengannya lurus atau terlipat: singularitas
- Kekuatan memakai tabel yang sama, dibalik: \`torsi = Jᵀ·gaya\`

Di singularitas, dorongan luar sebesar apa pun ke arah yang mustahil itu tidak membutuhkan torsi. Karena itu kamu berdiri dengan lutut lurus.

**Banyak sendi**: tidak ada rumus umum. Ulangi \`Δθ = Jᵀ(JJᵀ + λ²I)⁻¹·galat\` (kuadrat terkecil teredam). λ mencegah sendi melesat di dekat singularitas.

**CCD**: putar setiap sendi, dari ujung ke pangkal, supaya tangannya menunjuk ke sasaran. Ulangi. Sederhana dan dipakai di banyak permainan.

**Enam sendi**: tiga untuk posisi, tiga untuk arah. Yang ketujuh memberi kebebasan menghindari rintangan sambil memegang cangkir tetap tegak. Lenganmu punya tujuh.

**Denavit–Hartenberg**: kesepakatan menulis setiap sendi dengan empat angka (a, α, d, θ), supaya kinematika maju menjadi perkalian matriks yang seragam.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import math

def balik(x, y, L1, L2, kini=(0.0, 0.0), batas=((-math.pi, math.pi), (-2.6, 2.6))):
    c = (x * x + y * y - L1 * L1 - L2 * L2) / (2 * L1 * L2)
    if abs(c) > 1: return None                                   # terlalu jauh atau terlalu dekat
    jawab = []
    for t2 in (math.acos(c), -math.acos(c)):
        t1 = math.atan2(y, x) - math.atan2(L2 * math.sin(t2), L1 + L2 * math.cos(t2))
        t1 = math.atan2(math.sin(t1), math.cos(t1))               # rapikan ke -pi..pi
        if all(a <= t <= b for t, (a, b) in zip((t1, t2), batas)): jawab.append((t1, t2))
    return min(jawab, key=lambda t: sum((a - b) ** 2 for a, b in zip(t, kini)), default=None)`,
      penjelasan: `
Rumusnya selalu memberi **dua** jawaban. Memilih yang mana bukan urusan matematika, melainkan urusan akal sehat: yang paling dekat dengan posisi **sekarang**.

Kalau kode selalu mengambil jawaban pertama, lengannya kadang tiba-tiba membalik sikunya di tengah gerakan, menyapu semua yang ada di atas meja. Itu bukan contoh karangan. Itu kecelakaan yang umum pada percobaan pertama.

\`default=None\` menangani kasus kedua jawabannya melanggar batas sendi. Pemanggilnya wajib memeriksa \`None\`.
`
    }
  ],

  kode: {
    python: String.raw`# Dua jawaban, garis lurus dan singularitas, torsi penahan, lengan tiga ruas, dan ruang kerja
import math
def maju(t, L):
    x = y = a = 0.0
    for q, l in zip(t, L): a += q; x += l * math.cos(a); y += l * math.sin(a)
    return x, y
def balik(x, y, L1, L2, kini=(0, 0), semua=False):
    c = (x * x + y * y - L1 * L1 - L2 * L2) / (2 * L1 * L2)
    if abs(c) > 1: return [] if semua else None
    j = [(math.atan2(y, x) - math.atan2(L2 * math.sin(s), L1 + L2 * math.cos(s)), s) for s in (math.acos(c), -math.acos(c))]
    return j if semua else min(j, key=lambda t: sum((a - b) ** 2 for a, b in zip(t, kini)))
D = math.degrees; L = (0.30, 0.20)
print("1) Lengan 30 + 20 cm menuju (30, 20) cm")
for t in balik(.3, .2, *L, semua=True): x, y = maju(t, L); print(f"   bahu {D(t[0]):6.1f}, siku {D(t[1]):6.1f} -> tangan ({x * 100:.1f}, {y * 100:.1f})")
print("   menuju (55, 0):", balik(.55, 0, *L), "  menuju (5, 0):", balik(.05, 0, *L), " (di luar cincin 10-50 cm)")

print("\n2) Bergerak lurus 10 cm/s menjauh: kecepatan sendi yang dibutuhkan")
t = balik(.30, 0, *L)
for x in (0.30, 0.40, 0.45, 0.48, 0.495, 0.499):
    a = balik(x, 0, *L, kini=t); b = balik(x + 1e-6, 0, *L, kini=a); t = a
    print(f"   jarak {x * 100:4.1f} cm: siku {D(a[1]):6.1f}, bahu {abs(D(b[0] - a[0])) * 1e5:6.0f} derajat/s, siku {abs(D(b[1] - a[1])) * 1e5:6.0f} derajat/s")

print("\n3) Torsi untuk menahan 0,5 kg (tanpa berat lengan)")
def torsi(t, L, fx, fy):
    x, y = maju(t, L); x1, y1 = L[0] * math.cos(t[0]), L[0] * math.sin(t[0]); return -y * fx + x * fy, -(y - y1) * fx + (x - x1) * fy
for nama, t in (("lurus mendatar", (0, 0)), ("siku tertekuk 90", (0, math.pi / 2)), ("tegak ke atas", (math.pi / 2, 0))):
    a, b = torsi(t, L, 0, 0.5 * 9.8); print(f"   {nama:<18} bahu {a:5.2f} N.m, siku {b + 0.0:5.2f} N.m")

def dls(t, L, tuju, lam, n=200):
    t = list(t); terbesar = 0
    for k in range(n):
        x, y = maju(t, L); ex, ey = tuju[0] - x, tuju[1] - y
        if math.hypot(ex, ey) < 1e-4: return k, t, terbesar
        J = []; px = py = a = 0.0
        for q, l in zip(t, L): J.append((-(y - py), x - px)); a += q; px += l * math.cos(a); py += l * math.sin(a)
        A = sum(j[0] ** 2 for j in J) + lam; B = sum(j[0] * j[1] for j in J); C = sum(j[1] ** 2 for j in J) + lam; d = A * C - B * B
        u, v = (C * ex - B * ey) / d, (A * ey - B * ex) / d; g = [j[0] * u + j[1] * v for j in J]; terbesar = max(terbesar, max(map(abs, g))); t = [p + q for p, q in zip(t, g)]
    return n, t, terbesar
print("\n4) Lengan tiga ruas (20, 15, 10 cm), dari hampir lurus menuju (15, 20)")
for lam in (1e-8, 0.002):
    n, t, g = dls((0.001, 0.001, 0.001), (.2, .15, .1), (.15, .2), lam); x, y = maju(t, (.2, .15, .1))
    print(f"   redaman {lam:<6g}: {n} putaran, lompatan sendi terbesar {D(g):8.0f} derajat, tangan di ({x * 100:.1f}, {y * 100:.1f})")

print("\n5) Ruang kerja dengan bahu 0..180 dan siku 0..150 derajat ('o' terjangkau, 'S' bahu)")
for y in range(50, -21, -10): print("   " + "".join("S" if (x, y) == (0, 0) else "o" if any(-1e-9 <= a <= math.pi + 1e-9 and 0 <= s <= 2.618 for a, s in balik(x / 100, y / 100, *L, semua=True)) else "." for x in range(-50, 51, 5)))`
  },

  output: `1) Lengan 30 + 20 cm menuju (30, 20) cm
   bahu    0.0, siku   90.0 -> tangan (30.0, 20.0)
   bahu   67.4, siku  -90.0 -> tangan (30.0, 20.0)
   menuju (55, 0): None   menuju (5, 0): None  (di luar cincin 10-50 cm)

2) Bergerak lurus 10 cm/s menjauh: kecepatan sendi yang dibutuhkan
   jarak 30.0 cm: siku  109.5, bahu      7 derajat/s, siku     30 derajat/s
   jarak 40.0 cm: siku   75.5, bahu     14 derajat/s, siku     39 derajat/s
   jarak 45.0 cm: siku   52.8, bahu     20 derajat/s, siku     54 derajat/s
   jarak 48.0 cm: siku   33.2, bahu     33 derajat/s, siku     84 derajat/s
   jarak 49.5 cm: siku   16.6, bahu     66 derajat/s, siku    166 derajat/s
   jarak 49.9 cm: siku    7.4, bahu    148 derajat/s, siku    370 derajat/s

3) Torsi untuk menahan 0,5 kg (tanpa berat lengan)
   lurus mendatar     bahu  2.45 N.m, siku  0.98 N.m
   siku tertekuk 90   bahu  1.47 N.m, siku  0.00 N.m
   tegak ke atas      bahu  0.00 N.m, siku  0.00 N.m

4) Lengan tiga ruas (20, 15, 10 cm), dari hampir lurus menuju (15, 20)
   redaman 1e-08 : 6 putaran, lompatan sendi terbesar    47257 derajat, tangan di (15.0, 20.0)
   redaman 0.002 : 6 putaran, lompatan sendi terbesar       94 derajat, tangan di (15.0, 20.0)

5) Ruang kerja dengan bahu 0..180 dan siku 0..150 derajat ('o' terjangkau, 'S' bahu)
   ..........o..........
   ....ooooooooooooo....
   ..ooooooooooooooooo..
   .ooooooooooooooooooo.
   .ooooooo.............
   ooooooo...S.........o
   .....................
   .....................`,

  proyek: [
    {
      nama: 'Percobaan: lengan yang menulis huruf',
      isi: `Catatan ini tidak memakai lengan robot sungguhan. Yang bisa dicoba tanpa membeli apa pun adalah **lengan khayalan** yang menulis satu huruf di layar, dengan fungsi \`balik\` dari halaman ini.

Percobaan kecilnya: ambil 40 titik di sepanjang huruf "F", hitung sudutnya, gerakkan sendi secara lurus dari satu titik ke titik berikutnya, lalu gambar **jejak tangannya**. Kalau titiknya hanya 6 (ujung-ujung hurufnya saja), garis lurusnya melengkung. Itu mengejutkan sekaligus masuk akal: sudut yang berubah rata tidak menghasilkan garis lurus.

Percobaan kedua: letakkan hurufnya di dekat batas jangkauan. Kecepatan sikunya melonjak, persis angka di contoh nomor 2. Robot sungguhan akan berhenti dengan galat. Pelajarannya murah kalau ditemukan di layar: **letak benda kerja** sama pentingnya dengan rumus lengannya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Selalu mengambil jawaban pertama.', kenapa: 'Sikunya tiba-tiba membalik di tengah gerakan.', benar: 'Pilih yang terdekat dengan posisi sekarang.' },
    { salah: `Memanggil \`acos\` tanpa memeriksa jangkauan.`, kenapa: 'NaN dikirim ke motor.', benar: 'Tolak kalau |c| > 1.' },
    { salah: 'Menggerakkan sendi lurus dan berharap tangannya lurus.', kenapa: 'Tangannya melengkung.', benar: 'Potong jalurnya menjadi titik-titik rapat.' },
    { salah: 'Menaruh meja kerja di ujung jangkauan.', kenapa: 'Sendi harus berputar sangat cepat.', benar: 'Kerja di 40–80% jangkauan.' }
  ],

  analogi: `Bayangkan **jangka dan penggaris lipat**.

Menekuk engselnya dan melihat ujungnya: mudah. Diminta "letakkan ujungnya tepat di titik ini": kamu mencoba, menggeser, mencoba lagi, dan ternyata ada dua cara.

Kalau penggarisnya sudah lurus sempurna, tidak ada tekukan yang bisa membuat ujungnya lebih jauh. Kamu harus **berjalan** mendekat. Robot beroda dengan lengan melakukan persis itu.`,

  latihan: [
    'L₁ = 3 dan L₂ = 2. θ₁ = 90° dan θ₂ = −90°. Di mana tangannya?',
    'Lengan yang sama. Cari kedua jawaban untuk titik (3, 2).',
    'Titik mana yang tidak terjangkau: (0,5; 0), (4; 3), (4; 4)?',
    'Tulis CCD untuk lengan lima ruas, dan bandingkan jumlah putarannya untuk beberapa sasaran.',
    'Lengan harus mengangkat 1 kg pada jarak 40 cm. Beratnya sendiri 0,6 kg dengan pusat massa di 18 cm. Hitung torsi bahunya, pilih servonya, dan usulkan dua cara meringankannya.'
  ],
  kunci: [
    {
      petunjuk: 'Ruas pertama ke atas, ruas kedua kembali mendatar.',
      jawab: '(0, 3) + (2, 0) = **(2, 3)**'
    },
    {
      petunjuk: 'c = (9 + 4 − 9 − 4)/12 = 0.',
      jawab: `θ₂ = **±90°**

θ₂ = 90°: θ₁ = 33,7° − 33,7° = **0°** (mendatar lalu naik)

θ₂ = −90°: θ₁ = 33,7° + 33,7° = **67,4°**`
    },
    {
      petunjuk: 'Cincinnya dari 1 sampai 5.',
      jawab: `(0,5; 0): jarak 0,5, **terlalu dekat**

(4, 3): jarak 5, tepat di batas. Terjangkau, tetapi di singularitas

(4, 4): jarak 5,66, **terlalu jauh**`
    },
    {
      petunjuk: 'Putar setiap sendi supaya tangannya menunjuk ke sasaran, mulai dari ujung.',
      bahasa: 'python',
      kode: `import math
def titik(t, L):
    p, a = [(0.0, 0.0)], 0.0
    for q, l in zip(t, L): a += q; p.append((p[-1][0] + l * math.cos(a), p[-1][1] + l * math.sin(a)))
    return p
def ccd(tuju, L, tol=0.001, maks=500):
    t = [0.3] * len(L)
    for n in range(maks):
        p = titik(t, L)
        if math.dist(p[-1], tuju) < tol: return n, t
        for i in reversed(range(len(L))):
            p = titik(t, L); s = p[i]
            d = math.atan2(tuju[1] - s[1], tuju[0] - s[0]) - math.atan2(p[-1][1] - s[1], p[-1][0] - s[0])
            t[i] += math.atan2(math.sin(d), math.cos(d))
    return None, t
L = [0.12, 0.10, 0.08, 0.06, 0.04]
for tuju in ((0.25, 0.15), (-0.1, 0.2), (0.05, 0.0), (0.38, 0.05), (0.5, 0.0)):
    n, t = ccd(tuju, L); u = titik(t, L)[-1]
    print(f"{tuju}: " + (f"{n} putaran" if n is not None else "tidak terjangkau, berhenti") + f", tangan ({u[0]:.3f}, {u[1]:.3f})")`,
      keluaran: `(0.25, 0.15): 2 putaran, tangan (0.250, 0.150)
(-0.1, 0.2): 3 putaran, tangan (-0.100, 0.200)
(0.05, 0.0): 2 putaran, tangan (0.050, -0.000)
(0.38, 0.05): 18 putaran, tangan (0.379, 0.050)
(0.5, 0.0): tidak terjangkau, berhenti, tangan (0.400, 0.000)`,
      catatan: 'Makin dekat ke batas jangkauan (0,40), makin lambat. CCD tidak pernah meledak, tetapi menghasilkan bentuk yang kadang melingkar aneh, karena sendi ujung selalu mendapat giliran pertama.'
    },
    {
      petunjuk: 'Jumlahkan torsi beban dan torsi lengannya sendiri.',
      jawab: `Beban: 1 × 9,8 × 0,4 = 3,92 N·m

Lengan: 0,6 × 9,8 × 0,18 = 1,06 N·m

Total **4,98 N·m** saat mendatar. Dengan cadangan 2 kali untuk mempercepat gerakan: 10 N·m, sekitar **100 kg·cm**

Servo hobi biasa (20 kg·cm) tidak cukup.

**Cara meringankan**

1. **Pegas atau pemberat** di sisi lain bahu, supaya motor hanya menggerakkan, bukan menahan. Lampu meja arsitek memakai cara ini
2. **Pindahkan motor siku ke bahu** dan teruskan dengan sabuk. Pusat massa lengan turun dari 18 ke sekitar 10 cm

Yang paling murah tetap: dekatkan bendanya. Pada 20 cm, torsi bebannya tinggal separuh.`
    }
  ]
});

TOPICS.push({
  id: 'robot-roda',
  judul: 'Robot Beroda: Odometri & Mengikuti Jalur',
  kategori: 'robotika',
  tag: ['robot beroda', 'penggerak diferensial', 'odometri', 'enkoder', 'pure pursuit', 'line follower', 'roda omni', 'kalibrasi'],
  ringkas: 'Hitung putaran rodanya, dan kamu tahu di mana robotnya. Sebentar. Setelah itu kamu hanya mengira tahu.',

  fungsi: `**Menggerakkan robot beroda ke tempat yang diinginkan, dan memperkirakan posisinya dari putaran roda.**

Terpakai di:

- **Robot penyedot debu**
- **Robot gudang** dan pengantar makanan
- **Kontes robot** pengikut garis
- **Mobil** tanpa pengemudi`,

  feynman: {
    inti: `Tutup matamu dan berjalan sepuluh langkah lurus, belok kanan, lalu lima langkah. Kamu punya gambaran kira-kira di mana kamu berada. Itu **odometri**: menghitung langkah.

Robot dengan dua roda melakukannya dengan menghitung putaran. Kedua roda sama cepat: lurus. Roda kanan lebih cepat: belok kiri. Selisihnya memberi tahu seberapa tajam.

Masalahnya, setiap langkahmu sedikit berbeda panjangnya. Setelah seratus langkah dengan mata tertutup, kamu bisa berada di jalan raya. Dan kesalahan paling jahat bukan salah **jarak**, melainkan salah **arah**: melenceng dua derajat di awal berarti meleset jauh di ujung.

Karena itu odometri dipakai untuk **sesaat**, lalu dikoreksi oleh sesuatu yang benar-benar melihat dunia.`,
    istilah: [
      { awam: 'memperkirakan posisi dari putaran roda', teknis: 'odometri' },
      { awam: 'belok dengan membedakan kecepatan dua roda', teknis: 'penggerak diferensial' },
      { awam: 'penghitung putaran', teknis: 'enkoder' },
      { awam: 'mengejar satu titik di depan pada jalur', teknis: 'pure pursuit' },
      { awam: 'tidak bisa bergerak menyamping', teknis: 'nonholonomik' }
    ],
    uji: [
      'Kenapa salah arah lebih merusak daripada salah jarak?',
      'Apa yang terjadi pada odometri saat rodanya selip?',
      'Kenapa jarak pandang pure pursuit yang terlalu pendek membuat robotnya berkelok?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung posisi robot dari enkoder, mengalibrasinya, dan membuatnya mengikuti jalur.',
    alat: ['Robot dua roda dengan enkoder (atau simulasi)', 'Meteran', 'Lakban'],
    langkah: [
      { judul: 'Ukur keliling roda dengan berjalan', isi: 'Gelindingkan 5 m, bagi dengan jumlah pulsanya.' },
      { judul: 'Ukur jarak rodanya dengan berputar', isi: 'Putar 10 kali di tempat, lalu hitung.' },
      { judul: 'Jalan lurus 5 m', isi: 'Meleset ke mana? Itu perbedaan kedua roda.' },
      { judul: 'Jalan kotak 2 × 2 m, dua arah', isi: 'Searah dan berlawanan jarum jam.' },
      { judul: 'Bandingkan akhir dan awalnya', isi: 'Itulah galat odometrimu.' }
    ],
    cek: [
      'Hitungan enkoder memakai interupsi atau penghitung perangkat keras',
      'Sudut selalu dirapikan ke −π sampai π',
      'Ada batas percepatan supaya roda tidak selip'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: odometri empat baris',

  konsep: `
**Penggerak diferensial** (jari-jari roda r, jarak roda b)

- \`v = r(ω_kanan + ω_kiri)/2\`
- \`ω = r(ω_kanan − ω_kiri)/b\`
- Kebalikannya: \`ω_kanan = (v + ω·b/2)/r\`, \`ω_kiri = (v − ω·b/2)/r\`
- Jari-jari belokan = v/ω

**Odometri** untuk setiap selang kecil

\`d = (d_kanan + d_kiri)/2\`, \`Δθ = (d_kanan − d_kiri)/b\`

\`x += d·cos(θ + Δθ/2)\`, \`y += d·sin(θ + Δθ/2)\`, \`θ += Δθ\`

Memakai θ di **tengah** selang jauh lebih teliti daripada θ awal.

**Sumber galat**

| Sistematis (bisa dikalibrasi) | Acak |
|---|---|
| diameter roda beda | selip |
| jarak roda salah ukur | lantai tidak rata |
| roda tidak sejajar | pembulatan enkoder |

**Susunan roda**

| Susunan | Kelebihan | Kekurangan |
|---|---|---|
| Diferensial | sederhana, berputar di tempat | tidak bisa menyamping |
| Ackermann (mobil) | stabil di kecepatan tinggi | butuh ruang untuk belok |
| Omni, mekanum | ke segala arah | licin, odometrinya buruk |

**Pure pursuit**: pilih titik di jalur sejauh L di depan. Kelengkungan yang dibutuhkan:

\`κ = 2·y_titik/L²\`, dengan y_titik adalah letak menyampingnya menurut robot. Lalu \`ω = v·κ\`.

L pendek: patuh tetapi bergoyang. L panjang: halus tetapi memotong tikungan. Umumnya L sebanding dengan kecepatan.

**Pengikut garis**: baca letak garis dari deretan sensor, lalu PD. Yang paling menolong biasanya bukan Kd, melainkan letak sensornya: cukup jauh di depan roda.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import math

def langkah(x, y, th, kiri, kanan, mm_per_pulsa, jarak_roda):
    dl, dr = kiri * mm_per_pulsa, kanan * mm_per_pulsa
    d, dth = (dl + dr) / 2, (dr - dl) / jarak_roda
    x += d * math.cos(th + dth / 2)
    y += d * math.sin(th + dth / 2)
    th = math.atan2(math.sin(th + dth), math.cos(th + dth))
    return x, y, th`,
      penjelasan: `
\`jarak_roda\` berada di **penyebut**. Artinya jarak roda yang salah ukur 2% membuat setiap belokan salah 2%. Setelah empat belokan 90°, arahnya meleset 7°.

Jarak roda yang benar bukan yang diukur penggaris, melainkan jarak antara titik sentuh **efektif** di lantai. Roda karet yang lebar menyentuh di tempat yang tidak pasti. Karena itu ia diukur dengan berputar, bukan dengan mistar.

Kirim **selisih** pulsa sejak panggilan terakhir, bukan jumlah totalnya. Dan panggil sesering mungkin, minimal 50 kali per detik.
`
    }
  ],

  kode: {
    python: String.raw`# Odometri dan galatnya, kalibrasi kotak, pure pursuit, dan pengikut garis
import math, random
random.seed(6)
def langkah(p, dl, dr, b): x, y, t = p; d, a = (dl + dr) / 2, (dr - dl) / b; return x + d * math.cos(t + a / 2), y + d * math.sin(t + a / 2), t + a
def jalan(perintah, rl=1.0, rr=1.0, b=0.2, selip=0.0, n=100):
    asli = kira = (0.0, 0.0, 0.0)
    for l, r in perintah:
        for _ in range(n): s = random.gauss(0, selip), random.gauss(0, selip); asli = langkah(asli, l / n * (rl + s[0]), r / n * (rr + s[1]), b); kira = langkah(kira, l / n, r / n, 0.2)
    return asli, kira
print("1) Lurus 5 meter")
for nama, a in (("roda kiri 1% lebih besar", dict(rl=1.01)), ("selip acak 5% tiap langkah", dict(selip=.05))):
    p, q = jalan([(5, 5)], **a); print(f"   {nama:<27} odometri ({q[0]:.2f}, {q[1]:.2f}), sebenarnya ({p[0]:.2f}, {p[1]:.2f}), arah {math.degrees(p[2]):5.1f}")

S = math.pi / 2 * 0.2 / 2
def kotak(arah, **a): return jalan([(2, 2), (-S * arah, S * arah)] * 4, **a)[0]
print("\n2) Kotak 2 x 2 m kembali ke awal: dua penyebab, dua pola")
for nama, a in (("jarak roda sebenarnya 20,6 cm", dict(b=.206)), ("roda kiri 1% lebih besar", dict(rl=1.01))):
    k, j = kotak(1, **a), kotak(-1, **a); print(f"   {nama:<30} berlawanan jarum jam ({k[0]:5.2f}, {k[1]:5.2f}), searah ({j[0]:5.2f}, {j[1]:5.2f})")

J = [(i * .05, 0.0) for i in range(40)] + [(2 + .5 * math.sin(a), .5 - .5 * math.cos(a)) for a in [i * .1 for i in range(16)]] + [(2.5, .5 + i * .05) for i in range(1, 40)]
def kejar(L, v=0.5, dt=0.05, telat=3):
    x, y, t, antre, galat, i, kelok, lama = 0.0, 0.15, 0.0, [0.0] * telat, [], 0, 0.0, 0.0
    for _ in range(300):
        i = min(range(i, min(i + 15, len(J))), key=lambda k: math.dist(J[k], (x, y))); k = i
        while k < len(J) - 1 and math.dist(J[k], (x, y)) < L: k += 1
        if i >= len(J) - 3: break
        dx, dy = J[k][0] - x, J[k][1] - y; ys = -math.sin(t) * dx + math.cos(t) * dy; w = max(-4, min(4, v * 2 * ys / max(L, math.hypot(dx, dy)) ** 2))
        antre.append(w); w = antre.pop(0); x += v * dt * math.cos(t); y += v * dt * math.sin(t); t += w * dt; galat.append(math.dist(J[i], (x, y))); kelok += abs(w - lama); lama = w
    g = galat[30:]; return sum(g) / len(g), max(g), kelok
print("\n3) Pure pursuit di jalur berbentuk L (perintah terlambat 0,15 detik)")
for L in (0.10, 0.2, 0.35, 0.7): r, m, k = kejar(L); print(f"   pandangan {L * 100:3.0f} cm: menyimpang rata-rata {r * 100:4.1f} cm, terbesar {m * 100:4.1f} cm, kegelisahan setir {k:5.1f}")

def garis(kp, kd, depan, v=0.6, dt=0.01):
    x, y, t, lama, m, nyata = 0.0, 0.02, 0.0, None, 0.0, 0.0; f = lambda x: 0.12 * math.sin(2.5 * x)
    for n in range(900):
        sx, sy = x + depan * math.cos(t), y + depan * math.sin(t); e = round((f(sx) - sy) / 0.008) * 0.008
        if abs(e) > 0.04: return f"garis hilang di {x:.1f} m"
        d = 0 if lama is None else (e - lama) / dt; lama = e; nyata += (max(-12, min(12, kp * e + kd * d)) - nyata) * dt / 0.08; t += nyata * dt; x += v * dt * math.cos(t); y += v * dt * math.sin(t); m = max(m, abs(f(x) - y)) if n > 60 else m
    return f"selesai {x:.1f} m, menyimpang paling jauh {m * 1000:.0f} mm"
print("\n4) Pengikut garis berkelok, 0,6 m/s, motornya butuh 0,08 detik untuk menurut")
for kp, kd, s in ((60, 0, .02), (60, 4, .02), (60, 0, .10), (60, 4, .10)): print(f"   Kp {kp}, Kd {kd}, sensor {s * 100:.0f} cm di depan roda: {garis(kp, kd, s)}")`
  },

  output: `1) Lurus 5 meter
   roda kiri 1% lebih besar    odometri (5.00, 0.00), sebenarnya (4.97, -0.62), arah -14.3
   selip acak 5% tiap langkah  odometri (5.00, 0.00), sebenarnya (4.97, -0.29), arah  -8.0

2) Kotak 2 x 2 m kembali ke awal: dua penyebab, dua pola
   jarak roda sebenarnya 20,6 cm  berlawanan jarum jam (-0.17,  0.20), searah (-0.17, -0.20)
   roda kiri 1% lebih besar       berlawanan jarum jam (-0.31,  0.45), searah ( 0.49,  0.31)

3) Pure pursuit di jalur berbentuk L (perintah terlambat 0,15 detik)
   pandangan  10 cm: menyimpang rata-rata 10.4 cm, terbesar 18.9 cm, kegelisahan setir 132.1
   pandangan  20 cm: menyimpang rata-rata  2.5 cm, terbesar  6.3 cm, kegelisahan setir  22.5
   pandangan  35 cm: menyimpang rata-rata  2.3 cm, terbesar  5.4 cm, kegelisahan setir   6.0
   pandangan  70 cm: menyimpang rata-rata  5.1 cm, terbesar  9.1 cm, kegelisahan setir   2.2

4) Pengikut garis berkelok, 0,6 m/s, motornya butuh 0,08 detik untuk menurut
   Kp 60, Kd 0, sensor 2 cm di depan roda: garis hilang di 0.4 m
   Kp 60, Kd 4, sensor 2 cm di depan roda: selesai 5.3 m, menyimpang paling jauh 24 mm
   Kp 60, Kd 0, sensor 10 cm di depan roda: selesai 5.3 m, menyimpang paling jauh 8 mm
   Kp 60, Kd 4, sensor 10 cm di depan roda: selesai 5.3 m, menyimpang paling jauh 7 mm`,

  proyek: [
    {
      nama: 'Percobaan: robot khayalan yang menggambar kotak',
      isi: `Catatan ini tidak memakai robot beroda sungguhan. Percobaannya dilakukan di simulasi: contoh nomor 2 di halaman ini. Pertanyaannya sederhana. Kalau robot diminta menjalani kotak lalu **tidak** kembali ke titik awal, bisakah kita tahu apa yang salah dari **arah melesetnya**?

Ternyata bisa. Jarak roda yang salah ukur membuat hasil kedua arah putaran menjadi bayangan cermin satu sama lain. Roda yang berbeda besar memberi pola lain. Dengan menjalani kotak dua kali, searah dan berlawanan arah jarum jam, kedua penyebab itu bisa dipisahkan. Peneliti robot memakai cara ini sejak 1990-an dengan nama **UMBmark**.

Yang kusukai dari cara itu: alat ukurnya hanya lakban di lantai. Sebuah percobaan yang dirancang baik bisa menggantikan sensor yang mahal.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memakai θ awal untuk seluruh selang.', kenapa: 'Posisinya bergeser setiap kali berbelok.', benar: 'Pakai θ + Δθ/2.' },
    { salah: 'Mengukur jarak roda dengan penggaris.', kenapa: 'Titik sentuhnya tidak di tengah roda.', benar: 'Ukur dengan memutar robot 10 kali.' },
    { salah: 'Percaya odometri setelah berjam-jam.', kenapa: 'Salah arahnya menumpuk tanpa batas.', benar: 'Koreksi dengan garis, penanda, LiDAR, atau kamera.' },
    { salah: 'Menaikkan kecepatan tanpa menaikkan jarak pandang.', kenapa: 'Robotnya mulai berkelok.', benar: 'Buat L sebanding v.' }
  ],

  analogi: `Bayangkan **pelaut zaman dulu** tanpa GPS.

Ia mencatat: "Tiga jam ke timur, sepuluh knot." Itu odometri. Berguna, tetapi arus laut mendorong kapalnya tanpa ia sadari.

Setiap malam ia melihat **bintang** dan memperbaiki catatannya. Catatan langkah mengisi waktu di antara dua malam. Tidak satu pun dari keduanya cukup sendirian.`,

  latihan: [
    'r = 3 cm dan b = 20 cm. Roda kiri 10 rad/s dan kanan 12 rad/s. Hitung v, ω, dan jari-jari belokannya.',
    'Enkoder memberi 2.400 hitungan per putaran, dan diameter rodanya 65 mm. Berapa milimeter per hitungan?',
    'Roda kiri 1% lebih besar, jarak roda 20 cm, berjalan "lurus" 5 m. Berapa derajat melencengnya?',
    'Tulis program yang menemukan jarak roda dan perbandingan roda dari catatan percobaan putar dan lurus.',
    'Pilih susunan roda untuk: (a) pengantar makanan di restoran sempit, (b) pemotong rumput, (c) pemindah rak di gudang. Jelaskan cara masing-masing memperbaiki odometrinya.'
  ],
  kunci: [
    {
      petunjuk: 'Masukkan ke rumusnya.',
      jawab: `v = 0,03 × 22/2 = **0,33 m/s**

ω = 0,03 × 2/0,2 = **0,3 rad/s** (17° per detik, ke kiri)

Jari-jari = 0,33/0,3 = **1,1 m**`
    },
    {
      petunjuk: 'Keliling dibagi hitungan.',
      jawab: `π × 65 = 204,2 mm

204,2/2.400 = **0,085 mm**`
    },
    {
      petunjuk: 'Selisih jarak dibagi jarak roda.',
      jawab: `0,01 × 5 = 0,05 m

0,05/0,2 = 0,25 rad = **14,3°** ke kanan

Satu persen perbedaan yang tidak terlihat mata menghasilkan belokan yang jelas.`
    },
    {
      petunjuk: 'Dari percobaan putar didapat jarak roda. Dari percobaan lurus didapat perbandingannya.',
      bahasa: 'python',
      kode: `import math
MM = 0.0851                                             # mm per hitungan, dari lembar data
putar = {"kiri": -73420, "kanan": 73755, "putaran": 10}                      # 10 putaran di tempat
lurus = {"kiri": 58750, "kanan": 58750, "maju": 5003.0, "samping": -310.0}   # mm, diukur meteran
b = (putar["kanan"] - putar["kiri"]) * MM / (putar["putaran"] * 2 * math.pi)
print(f"jarak roda efektif: {b:.1f} mm (penggaris mengatakan 200)")
# busur: menyamping = maju^2 / (2R)  ->  sudut akhir = 2 * samping / maju
sudut = 2 * lurus["samping"] / lurus["maju"]
beda = sudut * b                                       # kanan - kiri, dalam mm
rata = (lurus["kiri"] + lurus["kanan"]) / 2 * MM
print(f"melenceng {math.degrees(sudut):.1f} derajat -> roda kanan menempuh {beda:.1f} mm dibanding kiri")
kr, kl = 1 + beda / rata / 2, 1 - beda / rata / 2
print(f"pengali: kiri {kl:.5f}, kanan {kr:.5f}")
def simulasi(kl, kr, b):
    x = y = t = 0.0
    for _ in range(1000): dl, dr = lurus["kiri"] * MM * kl / 1000, lurus["kanan"] * MM * kr / 1000; d, a = (dl + dr) / 2, (dr - dl) / b; x += d * math.cos(t + a / 2); y += d * math.sin(t + a / 2); t += a
    return x, y
print("odometri sebelum: (%.0f, %.0f)" % simulasi(1, 1, 200)); print("odometri sesudah: (%.0f, %.0f), meteran (5003, -310)" % simulasi(kl, kr, b))`,
      keluaran: `jarak roda efektif: 199.3 mm (penggaris mengatakan 200)
melenceng -7.1 derajat -> roda kanan menempuh -24.7 mm dibanding kiri
pengali: kiri 1.00247, kanan 0.99753
odometri sebelum: (5000, 0)
odometri sesudah: (4987, -309), meteran (5003, -310)`,
      catatan: 'Dua percobaan, dua angka, dan selisih odometri dengan meteran tinggal belasan milimeter. Ulangi setiap kali rodanya diganti atau bannya aus.'
    },
    {
      petunjuk: 'Lihat ruangnya, lantainya, dan apa yang bisa dilihat robot di sana.',
      jawab: `| Tempat | Susunan | Koreksi |
|---|---|---|
| (a) Restoran sempit | diferensial, bisa berputar di tempat | LiDAR dan peta dinding; penanda di langit-langit |
| (b) Pemotong rumput | diferensial dengan roda bergerigi besar | GPS-RTK (2 cm); odometrinya buruk karena selip di rumput basah |
| (c) Pemindah rak | diferensial rendah | kode QR di lantai setiap 1 m: odometri hanya perlu benar selama semeter |

Mekanum tampak menarik untuk (a), tetapi lantai restoran yang licin membuat rodanya selip terus. Untuk (c), perhatikan akalnya: daripada membuat robot yang sangat pintar, mereka membuat **lantainya** yang pintar.`
    }
  ]
});

TOPICS.push({
  id: 'robot-aktuator',
  judul: 'Aktuator & Gerak Halus: DC, Servo, Stepper',
  kategori: 'robotika',
  tag: ['motor DC', 'servo', 'stepper', 'roda gigi', 'torsi', 'profil trapesium', 'jembatan H', 'BLDC', 'pemilihan motor'],
  ringkas: 'Memilih motor itu soal dua angka: seberapa kuat dan seberapa cepat. Lalu menggerakkannya tanpa menyentak.',

  fungsi: `**Mengubah perintah menjadi gerakan yang cukup kuat, cukup teliti, dan tidak merusak dirinya sendiri.**

Terpakai di:

- **Lengan robot** dan robot beroda
- **Pencetak 3D** dan mesin CNC
- **Drone**
- **Pintu otomatis**, keran, dan katup`,

  feynman: {
    inti: `Kayuh sepeda di gigi berat: pelan memulainya, cepat di jalan datar. Di gigi ringan: kuat menanjak, kakimu berputar cepat. **Tenaganya sama**, yang ditukar hanya kuat dengan cepat. Roda gigi di robot melakukan hal yang persis sama.

Ada tiga jenis motor yang akan kamu temui:

- **DC biasa**: diberi listrik, berputar. Tidak tahu sudah sampai mana. Murah
- **Servo**: motor DC yang membawa penggaris dan otak kecil. "Pergi ke 90 derajat." Ia pergi, dan menahan
- **Stepper**: berputar selangkah demi selangkah, 200 langkah per putaran. Tidak perlu penggaris, selama bebannya tidak terlalu berat. Kalau terlalu berat, ia **melewatkan langkah** tanpa memberi tahu siapa pun

Dan jangan menyuruh sesuatu yang berat bergerak seketika. Percepat pelan, jalan rata, lalu perlambat.`,
    istilah: [
      { awam: 'gaya putar', teknis: 'torsi' },
      { awam: 'menukar cepat dengan kuat', teknis: 'perbandingan roda gigi' },
      { awam: 'motor yang tahu posisinya', teknis: 'servo' },
      { awam: 'motor yang bergerak per langkah', teknis: 'stepper' },
      { awam: 'percepat, rata, perlambat', teknis: 'profil trapesium' }
    ],
    uji: [
      'Kenapa stepper bisa kehilangan posisi tanpa ada galat?',
      'Kenapa motor paling panas saat diam tertahan?',
      'Apa yang dihemat profil S dibanding trapesium?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih motor dan roda gigi dari beban, lalu menggerakkannya dengan profil yang halus.',
    alat: ['Motor atau servo', 'Catu daya terpisah', 'Timbangan gantung', 'Python'],
    langkah: [
      { judul: 'Hitung torsi yang dibutuhkan', isi: 'Beban × lengan, ditambah percepatan, dikali 2.' },
      { judul: 'Hitung kecepatannya', isi: 'Berapa putaran per menit di ujung?' },
      { judul: 'Kalikan', isi: 'Daya = torsi × kecepatan sudut. Motormu harus melebihinya.' },
      { judul: 'Pilih roda giginya', isi: 'Kecepatan motor dibagi kecepatan yang dibutuhkan.' },
      { judul: 'Gerakkan dengan profil', isi: 'Bandingkan bunyi dan getarannya dengan gerak langsung.' }
    ],
    cek: [
      'Catu daya motor terpisah dari otaknya, tanahnya disatukan',
      'Ada pembatas arus dan sakelar ujung',
      'Arus saat tertahan tidak melebihi kemampuan drivernya'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: di mana seharusnya posisinya saat ini?',

  konsep: `
**Motor DC**

- Torsi = Kt × arus. Kecepatan turun lurus terhadap torsi
- Daya terbesar di **setengah** kecepatan bebas. Paling hemat di sekitar 80–90%-nya
- Tertahan: arus terbesar, tidak ada gerakan, semuanya menjadi panas

**Roda gigi n:1**: kecepatan ÷ n, torsi × n × efisiensi. Kelembaman beban terasa dibagi **n²** oleh motor.

| Jenis | Kelebihan | Kekurangan | Contoh |
|---|---|---|---|
| DC bersikat | murah, mudah | sikat aus | roda robot kecil |
| Servo hobi | posisi langsung jadi | 180°, plastik | lengan kecil |
| Stepper | teliti tanpa sensor | selalu menarik arus, bergetar | pencetak 3D |
| BLDC | kuat, awet | butuh driver khusus | drone, sepeda listrik |

**Servo hobi**: pulsa 1–2 ms setiap 20 ms. 1,5 ms = tengah.

**Stepper**: 1,8° per langkah. *Microstepping* 16 kali membuatnya halus, bukan 16 kali lebih teliti. Torsinya jatuh pada kecepatan tinggi, jadi harus dipercepat bertahap.

**Profil trapesium** (jarak D, kecepatan v, percepatan a)

- Waktu mempercepat v/a, menempuh v²/2a
- Kalau \`D < v²/a\`, tidak sempat mencapai v: bentuknya **segitiga**, puncaknya √(D·a)
- Waktu total = D/v + v/a

**Profil S**: percepatannya pun naik perlahan. Sentakan (*jerk*) terbatas, getaran berkurang. Lift yang nyaman memakainya.

**Jembatan H**: empat sakelar untuk maju, mundur, rem, dan bebas. Jangan pernah menyalakan dua di sisi yang sama. Kendali kecepatannya (PWM) dan rangkaiannya ada di Elektronika Dasar, dan PID-nya di Sistem Kendali.

**Memilih**: hitung torsi **terus-menerus** (akar rata-rata kuadrat sepanjang siklus) untuk panas, dan torsi **puncak** untuk percepatan. Keduanya harus lolos.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def trapesium(D, v, a, t):
    v = min(v, (D * a) ** 0.5)                       # jarak pendek: jadi segitiga
    ta, T = v / a, D / v + v / a
    if t <= 0: return 0.0, 0.0
    if t < ta: return a * t * t / 2, a * t           # mempercepat
    if t < T - ta: return v * (t - ta / 2), v         # rata
    if t < T: s = T - t; return D - a * s * s / 2, a * s      # memperlambat: cermin dari awal
    return D, 0.0`,
      penjelasan: `
Fungsi ini tidak menggerakkan apa pun. Ia hanya menjawab: "pada detik ke-t, **di mana seharusnya** posisinya, dan seberapa cepat?" Pengendalinya (PID) tinggal mengejar jawaban itu, yang selalu dekat.

Bandingkan dengan menyuruh PID langsung ke tujuan. Galatnya sebesar seluruh jarak, motornya didorong penuh, lalu harus mengerem mendadak. Separuh masalah "PID-ku berosilasi" hilang setelah profil ini dipasang.

Baris perlambatan dihitung dari **belakang**. Dengan begitu posisi akhirnya tepat D, tanpa galat yang menumpuk.
`
    }
  ],

  kode: {
    python: String.raw`# Memilih roda gigi, kurva motor, profil gerak, stepper yang kehilangan langkah, dan panas
import math
print("1) Lengan 0,5 kg di ujung 20 cm harus naik 60 derajat dalam 0,5 detik")
butuh = 0.5 * 9.8 * 0.2 + 0.5 * 0.2 ** 2 * (4 * math.radians(60) / 0.5 ** 2); w = 2 * math.radians(60) / 0.5
print(f"   torsi {butuh:.2f} N.m (cadangan 2x: {2 * butuh:.1f}), puncak {w * 60 / 2 / math.pi:.0f} rpm, daya puncak {butuh * w:.1f} W")
for n in (20, 50, 100, 200):
    t, r = 0.12 * n * 0.8, 7500 / n; sisa = r * (1 - butuh / t) if t > butuh else 0
    print(f"   roda gigi {n:>3}:1: torsi tertahan {t:5.1f} N.m, putaran saat berbeban {sisa:4.0f} rpm -> {'cocok' if t >= 2 * butuh and sisa >= w * 60 / 2 / math.pi else 'kurang kuat' if t < 2 * butuh else 'kurang cepat'}")

print("\n2) Motor DC 12 V: bebas 5.000 rpm 0,2 A, tertahan 0,10 N.m 5 A")
for f in (0, .1, .5, .9, 1):
    T, n = 0.1 * f, 5000 * (1 - f); I = 0.2 + 4.8 * f; P = T * n * 2 * math.pi / 60; print(f"   torsi {T:.2f}: {n:4.0f} rpm, {I:.2f} A, daya keluar {P:4.1f} W, efisiensi {P / (12 * I):4.0%}, panas {12 * I - P:4.1f} W")

def trap(D, v, a, t):
    v = min(v, (D * a) ** .5); ta, T = v / a, D / v + v / a
    if t < ta: return a * t * t / 2, a * t
    if t < T - ta: return v * (t - ta / 2), v
    if t < T: s = T - t; return D - a * s * s / 2, a * s
    return D, 0.0
def gerak(acuan, T=6, dt=0.001):
    x = v = 0.0; F = m = 0
    for i in range(int(T / dt)):
        r, rv = acuan(i * dt); u = max(-6, min(6, 60 * (r - x) + 10 * (rv - v))); v += (u - 0.8 * v) * dt; x += v * dt; F = max(F, abs(u)); m = max(m, x)
    return F, m - 1, x
print("\n3) Memindahkan 1 kg sejauh 1 meter dengan pengendali yang sama")
for nama, f in (("langsung ke tujuan", lambda t: (1, 0)), ("profil trapesium", lambda t: trap(1, .5, 1, t))): F, m, x = gerak(f); print(f"   {nama:<20} gaya terbesar {F:.1f} N, kelewatan {m * 1000:5.1f} mm, akhir {x:.4f} m")
print("   waktu profil: 1 m", 1 / .5 + .5, "s; 10 cm", round(2 * math.sqrt(.1), 2), "s (segitiga, tidak sampai 0,5 m/s)")

def stepper(naik, target=1500, langkah=3000):
    lewat = 0; f = 200.0 if naik else target
    for i in range(langkah):
        torsi = 0.4 * max(0, 1 - f / 2500); beban = 0.08 + (0.00004 * naik if f < target else 0) + (0.35 if not naik and i < 40 else 0)
        lewat += beban > torsi; f = min(target, math.sqrt(f * f + 2 * naik)) if naik else f
    return lewat
print("\n4) Stepper 3.000 langkah pada 1.500 langkah/detik")
for a in (0, 6000, 1500): n = stepper(a); print(f"   {'langsung' if not a else f'dipercepat {a}/s2':<20} langkah terlewat {n:>3} -> meleset {n * 1.8:.0f} derajat, programnya {'tidak tahu' if n else 'benar'}")

siklus = [(0.3, 1.2), (0.6, 0.3), (0.3, 0.9), (1.8, 0.1)]; T = sum(t for t, _ in siklus)
print(f"\n5) Siklus {T:.0f} detik: puncak {max(q for _, q in siklus)} N.m, tetapi untuk panas setara {math.sqrt(sum(t * q * q for t, q in siklus) / T):.2f} N.m terus-menerus")`
  },

  output: `1) Lengan 0,5 kg di ujung 20 cm harus naik 60 derajat dalam 0,5 detik
   torsi 1.32 N.m (cadangan 2x: 2.6), puncak 40 rpm, daya puncak 5.5 W
   roda gigi  20:1: torsi tertahan   1.9 N.m, putaran saat berbeban  118 rpm -> kurang kuat
   roda gigi  50:1: torsi tertahan   4.8 N.m, putaran saat berbeban  109 rpm -> cocok
   roda gigi 100:1: torsi tertahan   9.6 N.m, putaran saat berbeban   65 rpm -> cocok
   roda gigi 200:1: torsi tertahan  19.2 N.m, putaran saat berbeban   35 rpm -> kurang cepat

2) Motor DC 12 V: bebas 5.000 rpm 0,2 A, tertahan 0,10 N.m 5 A
   torsi 0.00: 5000 rpm, 0.20 A, daya keluar  0.0 W, efisiensi   0%, panas  2.4 W
   torsi 0.01: 4500 rpm, 0.68 A, daya keluar  4.7 W, efisiensi  58%, panas  3.4 W
   torsi 0.05: 2500 rpm, 2.60 A, daya keluar 13.1 W, efisiensi  42%, panas 18.1 W
   torsi 0.09:  500 rpm, 4.52 A, daya keluar  4.7 W, efisiensi   9%, panas 49.5 W
   torsi 0.10:    0 rpm, 5.00 A, daya keluar  0.0 W, efisiensi   0%, panas 60.0 W

3) Memindahkan 1 kg sejauh 1 meter dengan pengendali yang sama
   langsung ke tujuan   gaya terbesar 6.0 N, kelewatan  41.6 mm, akhir 1.0000 m
   profil trapesium     gaya terbesar 1.5 N, kelewatan  14.8 mm, akhir 1.0000 m
   waktu profil: 1 m 2.5 s; 10 cm 0.63 s (segitiga, tidak sampai 0,5 m/s)

4) Stepper 3.000 langkah pada 1.500 langkah/detik
   langsung             langkah terlewat  40 -> meleset 72 derajat, programnya tidak tahu
   dipercepat 6000/s2   langkah terlewat 167 -> meleset 301 derajat, programnya tidak tahu
   dipercepat 1500/s2   langkah terlewat   0 -> meleset 0 derajat, programnya benar

5) Siklus 3 detik: puncak 1.2 N.m, tetapi untuk panas setara 0.50 N.m terus-menerus`,

  proyek: [
    {
      nama: 'Dibatasi 40 watt, sama seperti motor (pengamatan laptop, Oktober 2026)',
      isi: `GPU laptopku dibatasi **40 W**. Dalam rekaman, suhunya naik dari 57 ke 86 °C dengan tetapan waktu **86 detik**. Artinya sepuluh detik pertama beban penuh baru menaikkan sekitar 3 °C, dan setelah lima menit suhunya sudah menetap.

Motor bekerja dengan aturan yang sama. Lembar datanya menulis dua torsi: **terus-menerus** dan **puncak**, sering berbeda tiga kali lipat. Puncak boleh dipakai sebentar, karena gulungannya butuh waktu untuk panas. Yang menentukan panas jangka panjang adalah akar rata-rata kuadrat sepanjang siklusnya, seperti contoh nomor 5.

Kesamaan itu menolong saat membaca spesifikasi. "Bisa 3 N·m" adalah kalimat yang belum selesai. Pertanyaan berikutnya selalu: **berapa lama, dan setelah itu istirahatnya berapa lama?**`
    }
  ],

  kesalahanUmum: [
    { salah: 'Memilih motor dari torsi tertahannya.', kenapa: 'Pada torsi itu ia tidak berputar, dan terbakar.', benar: 'Bekerja di bawah 30–50% torsi tertahan.' },
    { salah: 'Memberi daya motor dari pin 5 V papan otaknya.', kenapa: 'Papannya menyala ulang setiap motor bergerak.', benar: 'Catu daya terpisah, tanah disatukan.' },
    { salah: 'Stepper langsung di kecepatan tinggi.', kenapa: 'Langkahnya terlewat dan posisinya salah selamanya.', benar: 'Percepat bertahap, dan cari titik nol dengan sakelar ujung.' },
    { salah: 'Menahan beban dengan servo terus-menerus.', kenapa: 'Panas dan bergetar.', benar: 'Rem, roda gigi cacing, atau pegas penyeimbang.' }
  ],

  analogi: `Bayangkan **mendorong mobil mogok**.

Awalnya berat sekali, lalu makin mudah. Kamu tidak bisa langsung membuatnya melaju. Dan kalau sudah melaju, kamu harus mulai menahannya **jauh sebelum** tembok.

Orang yang mendorong sekuat tenaga lalu berhenti di depan tembok akan menabraknya. Profil trapesium adalah orang yang tahu kapan harus mulai menahan.`,

  latihan: [
    'Beban 0,5 kg di ujung lengan 20 cm. Berapa torsi menahannya, dan servo berapa kg·cm yang dipilih dengan cadangan dua kali?',
    'Motor 0,05 N·m pada 6.000 rpm dengan roda gigi 30:1 berefisiensi 80%. Berapa keluarannya?',
    'Jarak 1 m, kecepatan 0,5 m/s, percepatan 1 m/s². Berapa lama?',
    'Tulis profil S (percepatannya naik perlahan) secara numerik, dan bandingkan sentakan terbesarnya dengan trapesium.',
    'Pilih aktuator untuk: (a) membuka jendela rumah kaca, (b) memutar kamera 360° dengan halus, (c) menggerakkan pena 30 cm dengan ketelitian 0,1 mm, (d) baling-baling drone.'
  ],
  kunci: [
    {
      petunjuk: 'Gaya berat kali lengan.',
      jawab: `0,5 × 9,8 × 0,2 = **0,98 N·m** = 10 kg·cm

Dengan cadangan dua kali: servo **20 kg·cm**`
    },
    {
      petunjuk: 'Kecepatan dibagi, torsi dikali.',
      jawab: '200 rpm dan 0,05 × 30 × 0,8 = **1,2 N·m**'
    },
    {
      petunjuk: 'D/v + v/a.',
      jawab: `1/0,5 + 0,5/1 = **2,5 detik**

Mempercepat 0,5 s (12,5 cm), rata 1,5 s (75 cm), memperlambat 0,5 s.`
    },
    {
      petunjuk: 'Haluskan kecepatan trapesium dengan rata-rata bergerak. Itu memberi percepatan yang miring.',
      bahasa: 'python',
      kode: `def profil(D, v, a, tj, dt=0.001):
    v = min(v, (D * a) ** 0.5); ta, T = v / a, D / v + v / a
    kec = [min(a * i * dt, v, max(0, a * (T - i * dt))) for i in range(int(round(T / dt)) + 1)]
    n = max(1, int(tj / dt)); kec = [0.0] * n + kec + [0.0] * n; hasil, s = [], 0.0
    for i, k in enumerate(kec):
        s += k - (kec[i - n] if i >= n else 0.0); hasil.append(s / n)
    return hasil
for tj in (0.001, 0.1, 0.25):
    dt = 0.001; k = profil(1.0, 0.5, 1.0, tj)
    a = [(q - p) / dt for p, q in zip(k, k[1:])]; j = [(q - p) / dt for p, q in zip(a, a[1:])]
    lama = sum(1 for x in k if x > 1e-9) * dt
    print(f"haluskan {tj:5.3f} s: jarak {sum(k) * dt:.4f} m, waktu {lama:.2f} s, percepatan {max(a):.2f}, sentakan terbesar {max(map(abs, j)):7.1f} m/s3")`,
      keluaran: `haluskan 0.001 s: jarak 1.0000 m, waktu 2.50 s, percepatan 1.00, sentakan terbesar  1000.0 m/s3
haluskan 0.100 s: jarak 1.0000 m, waktu 2.60 s, percepatan 1.00, sentakan terbesar    10.0 m/s3
haluskan 0.250 s: jarak 1.0000 m, waktu 2.75 s, percepatan 1.00, sentakan terbesar     4.0 m/s3`,
      catatan: 'Sentakan 1.000 pada baris pertama hanya sebesar itu karena langkah hitungnya 1 milidetik. Untuk trapesium sempurna, sentakannya tak hingga. Seperempat detik lebih lama membuatnya tinggal 4. Untuk robot yang membawa segelas air, itu pertukaran yang sangat baik. Rata-rata bergerak juga mudah dipasang di mikrokontroler: satu penampung melingkar dan satu penjumlahan.'
    },
    {
      petunjuk: 'Tanyakan: perlu tahu posisi, perlu menahan, seberapa cepat?',
      jawab: `(a) **Motor DC dengan ulir** (aktuator linear). Ulirnya mengunci sendiri, sehingga jendela tertahan tanpa listrik. Dua sakelar ujung sudah cukup, tidak perlu enkoder

(b) **Gimbal BLDC** dengan enkoder magnet. Tidak ada roda gigi, jadi tidak ada sentakan. Stepper dengan microstepping boleh kalau anggarannya kecil

(c) **Stepper dengan sabuk atau ulir**. Sabuk 2 mm dan puli 20 gigi: 40 mm per putaran/200 langkah = 0,2 mm per langkah, jadi butuh microstepping atau ulir. Tambahkan sakelar titik nol

(d) **BLDC** tanpa roda gigi. Hanya itu yang cukup ringan, dan responsnya harus di bawah 50 ms supaya drone-nya bisa seimbang`
    }
  ]
});

TOPICS.push({
  id: 'robot-kalman',
  judul: 'Filter Kalman & Mengetahui Posisi',
  kategori: 'robotika',
  tag: ['filter Kalman', 'fusi sensor', 'pelokalan', 'EKF', 'filter partikel', 'kovarians', 'IMU', 'SLAM'],
  ringkas: 'Dua saksi yang sama-sama tidak bisa dipercaya sepenuhnya, digabung dengan benar, lebih baik daripada saksi terbaik sendirian.',

  fungsi: `**Menggabungkan tebakan dan pengukuran menjadi jawaban yang lebih baik daripada keduanya.**

Terpakai di:

- **GPS di ponsel** yang tetap jalan di terowongan pendek
- **Drone** yang tahu kemiringannya
- **Robot** yang mencari posisinya di peta
- **Radar**, roket, dan pelacakan benda di video`,

  feynman: {
    inti: `Kamu bertanya jam berapa kepada dua orang. Yang satu punya jam bagus dan menjawab 10.02. Yang lain mengira-ngira dari matahari dan menjawab 10.20. Kamu tidak mengambil tengahnya. Kamu memilih angka yang **sangat dekat ke jam bagus**, tetapi sedikit terdorong ke yang lain. Kamu baru saja menghitung filter Kalman.

Untuk robot, "saksi pertama" adalah **tebakan**: "Tadi aku di sini, rodaku berputar sekian, jadi sekarang aku di sana." Makin lama tidak melihat apa-apa, makin ragu. "Saksi kedua" adalah **pengukuran**: "Sensor melihat tembok 2,1 meter di depan."

Rahasianya: filter ini tidak hanya menyimpan jawaban. Ia menyimpan **seberapa yakin** dirinya. Keyakinan itulah yang menentukan siapa yang lebih didengar, dan itu dihitung ulang setiap saat.`,
    istilah: [
      { awam: 'maju menurut model, keraguan bertambah', teknis: 'langkah ramal (predict)' },
      { awam: 'dikoreksi sensor, keraguan berkurang', teknis: 'langkah koreksi (update)' },
      { awam: 'seberapa ragu', teknis: 'variansi (kovarians)' },
      { awam: 'seberapa percaya pada sensor', teknis: 'penguatan Kalman (K)' },
      { awam: 'membuat peta sambil mencari posisi', teknis: 'SLAM' }
    ],
    uji: [
      'Apa yang terjadi pada K kalau sensornya sangat buruk?',
      'Kenapa hasil gabungan selalu lebih yakin daripada masing-masing?',
      'Kapan filter partikel dibutuhkan, dan Kalman tidak cukup?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis filter Kalman satu dan dua keadaan, menyetelnya dari data, dan mengenali saat ia terlalu percaya diri.',
    alat: ['Data sensor (ponsel punya akselerometer dan GPS)', 'Python'],
    langkah: [
      { judul: 'Diamkan sensornya satu menit', isi: 'Variansi bacaannya adalah R.' },
      { judul: 'Tulis modelnya', isi: '"Posisi baru = posisi + kecepatan × waktu."' },
      { judul: 'Kira-kira Q', isi: 'Seberapa jauh modelmu bisa salah dalam satu langkah?' },
      { judul: 'Jalankan dan gambar', isi: 'Tebakan, ukuran, dan pita keraguannya.' },
      { judul: 'Periksa kejutannya', isi: 'Selisih ukuran dan tebakan harus sering berada di dalam pitanya.' }
    ],
    cek: [
      'Q dan R punya satuan dan asal-usul',
      'Bacaan yang mustahil ditolak sebelum masuk',
      'Keraguan awal dibuat besar kalau posisi awalnya tidak tahu'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: dua saksi dan seberapa yakin mereka',

  konsep: `
**Satu dimensi**

Ramal: \`x = x + u\`, \`P = P + Q\`

Koreksi:

- \`K = P/(P + R)\`
- \`x = x + K·(z − x)\`
- \`P = (1 − K)·P\`

P adalah variansi tebakan, R variansi sensor, dan Q ketidakpercayaan pada model.

- R kecil → K mendekati 1 → percaya sensor
- P kecil → K mendekati 0 → percaya diri sendiri

**Banyak dimensi**: x menjadi vektor (posisi, kecepatan), P matriks.

\`x = F·x\`, \`P = F·P·Fᵀ + Q\`, \`K = P·Hᵀ·(H·P·Hᵀ + R)⁻¹\`

Yang menakjubkan: kecepatan yang **tidak pernah diukur** ikut terkoreksi, karena matriks P menyimpan hubungannya dengan posisi.

**Kalau tidak linear** (robot berbelok): luruskan di sekitar tebakan (**EKF**), atau lempar beberapa titik contoh (**UKF**).

**Filter partikel**: ribuan tebakan sekaligus.

1. Gerakkan semuanya, tambahkan sedikit acak
2. Beri bobot: seberapa cocok dengan yang dilihat sensor?
3. Ambil ulang menurut bobotnya

Bisa menangani "aku mungkin di kamar A **atau** kamar B". Kalman tidak bisa, karena ia hanya punya satu gunung.

**Pelengkap (complementary)**: \`sudut = 0,98·(sudut + giro·dt) + 0,02·sudut_akselerometer\`. Kalman dengan K tetap. Cukup untuk robot kecil.

**SLAM**: posisi dan peta sama-sama tidak diketahui. Kuncinya **menutup lingkaran**: mengenali tempat yang pernah dikunjungi, lalu meluruskan seluruh jejaknya.

**Memeriksa**: \`(z − x)²/(P + R)\` rata-ratanya harus sekitar 1. Jauh di atas 1: terlalu percaya diri. Jauh di bawah 1: terlalu penakut.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def ramal(x, P, gerak, Q):
    return x + gerak, P + Q                    # maju, dan menjadi lebih ragu

def koreksi(x, P, z, R, batas=9.0):
    y, S = z - x, P + R                        # kejutan, dan seberapa besar yang wajar
    if y * y / S > batas: return x, P           # lebih dari 3 sigma: mungkin sensornya ngawur
    K = P / S
    return x + K * y, (1 - K) * P`,
      penjelasan: `
Dua fungsi, enam baris. Semua yang lain hanyalah versi matriksnya.

Baris \`if\` tidak ada di kebanyakan buku, dan hampir selalu ada di robot sungguhan. Sensor jarak kadang memantul dari kaca dan melapor 30 meter. Tanpa penolakan, satu bacaan itu menyeret posisi robot menembus dinding.

Tetapi hati-hati: kalau P terlanjur terlalu kecil, filter akan menolak **kebenaran** terus-menerus. Ia yakin, dan salah, dan tidak mau mendengar. Kalau penolakan terjadi berkali-kali berturut-turut, besarkan P dan mulai mendengar lagi.
`
    }
  ],

  kode: {
    python: String.raw`# Menggabungkan dua saksi, melacak dengan sensor putus, IMU, filter terlalu percaya diri, dan partikel
import math, random
random.seed(9)
print("1) Tebakan 10 (variansi 4) dan sensor 12 (variansi 1)")
K = 4 / 5; print(f"   K = {K}, hasil {10 + K * 2}, variansi {4 * (1 - K):.1f} (lebih kecil dari keduanya)")

def lacak(q, r, N=300, dt=.1):
    x = v = 0.0; X = [0.0, 0.0]; P = [[10, 0], [0, 10]]; g = {"sensor": [], "Kalman": [], "saat putus": []}; nis = []; vv = []
    for n in range(N):
        v += random.gauss(0, .15); x += v * dt; ada = not 150 <= n < 180; z = x + random.gauss(0, .5)
        X = [X[0] + X[1] * dt, X[1]]; (a, b), (c, d) = P; P = [[a + dt * (b + c) + dt * dt * d, b + dt * d], [c + dt * d, d + q]]
        if ada:
            y, S = z - X[0], P[0][0] + r; k = P[0][0] / S, P[1][0] / S; X = [X[0] + k[0] * y, X[1] + k[1] * y]; nis.append(y * y / S)
            P = [[(1 - k[0]) * P[0][0], (1 - k[0]) * P[0][1]], [P[1][0] - k[1] * P[0][0], P[1][1] - k[1] * P[0][1]]]; g["sensor"].append(z - x); g["Kalman"].append(X[0] - x)
        else: g["saat putus"].append(X[0] - x)
        if n > 30: vv.append(X[1] - v)
    rms = lambda a: math.sqrt(sum(e * e for e in a) / len(a)); return {k: rms(a) for k, a in g.items()}, rms(vv), sum(nis) / len(nis)
print("\n2) Kereta bergerak, posisinya diukur +-0,5 m, sensor putus 3 detik")
for nama, q, r in (("disetel benar", .0225, .25), ("terlalu percaya model", 1e-5, .25), ("terlalu percaya sensor", 5, .01)):
    random.seed(9); g, vv, nis = lacak(q, r); print(f"   {nama:<23} sensor {g['sensor']:.2f}, Kalman {g['Kalman']:.2f}, saat putus {g['saat putus']:.2f} m; kecepatan {vv:.2f} m/s; kejutan {nis:6.1f} (ideal 1)")

random.seed(2); s = gy = ac = pel = 0.0; e = [0, 0, 0]
for n in range(6000):
    w = 40 * math.cos(n * .013); s += w * .01; giro = w + 1.5 + random.gauss(0, .5); ac = s + random.gauss(0, 6)
    gy += giro * .01; pel = .98 * (pel + giro * .01) + .02 * ac
    for i, v in enumerate((gy, ac, pel)): e[i] += (v - s) ** 2
print("\n3) Kemiringan drone, satu menit: galat " + ", ".join(f"{n} {math.sqrt(v / 6000):.1f}" for n, v in zip(("giroskop saja", "akselerometer saja", "gabungan"), e)) + " derajat")

random.seed(5); PINTU = [2, 5, 9, 14]; posisi = 3.6; part = [random.uniform(0, 18) for _ in range(3000)]
def kelompok(p):
    g, n = [], len(p)
    while p and len(g) < 5:
        c = max((i * .25 for i in range(73)), key=lambda c: sum(abs(a - c) < .5 for a in p)); k = [a for a in p if abs(a - c) < .5]
        p = [a for a in p if abs(a - c) >= .5]; g.append((sum(k) / len(k), len(k) / n))
    return ", ".join(f"{a:.1f} m ({b:.0%})" for a, b in g if b > .08)
print("\n4) Robot di lorong 18 m dengan pintu di", PINTU, "- hanya bisa merasakan ada pintu atau tidak")
for n in range(1, 25):
    posisi += .5; lihat = min(abs(posisi - p) for p in PINTU) < .3; part = [p + .5 + random.gauss(0, .06) for p in part]
    b = [(.9 if (min(abs(p - q) for q in PINTU) < .3) == lihat else .1) * (0 <= p <= 18) for p in part]; part = random.choices(part, b, k=3000)
    if n in (3, 11, 21): print(f"   setelah {n * .5:4.1f} m (sebenarnya {posisi:.1f}): {kelompok(part) or 'belum tahu'}")`
  },

  output: `1) Tebakan 10 (variansi 4) dan sensor 12 (variansi 1)
   K = 0.8, hasil 11.6, variansi 0.8 (lebih kecil dari keduanya)

2) Kereta bergerak, posisinya diukur +-0,5 m, sensor putus 3 detik
   disetel benar           sensor 0.47, Kalman 0.21, saat putus 0.75 m; kecepatan 0.46 m/s; kejutan    0.9 (ideal 1)
   terlalu percaya model   sensor 0.47, Kalman 2.02, saat putus 1.59 m; kecepatan 0.99 m/s; kejutan   18.0 (ideal 1)
   terlalu percaya sensor  sensor 0.47, Kalman 0.43, saat putus 10.85 m; kecepatan 4.57 m/s; kejutan    9.0 (ideal 1)

3) Kemiringan drone, satu menit: galat giroskop saja 51.9, akselerometer saja 5.9, gabungan 0.9 derajat

4) Robot di lorong 18 m dengan pintu di [2, 5, 9, 14] - hanya bisa merasakan ada pintu atau tidak
   setelah  1.5 m (sebenarnya 5.1): 13.9 m (18%), 2.0 m (17%), 8.9 m (16%), 4.9 m (13%)
   setelah  5.5 m (sebenarnya 9.1): 9.0 m (76%), 13.0 m (12%)
   setelah 10.5 m (sebenarnya 14.1): 14.0 m (100%)`,

  proyek: [
    {
      nama: 'Penunjuk baterai yang tidak bisa dipercaya (diagnosis laptop, Oktober 2026)',
      isi: `Kesehatan baterai laptopku terbaca sekitar **61%**, tetapi penunjuknya sendiri kurang bisa dipercaya. Laptopnya juga pernah mati mendadak. Penunjuk baterai adalah masalah fusi sensor yang klasik.

Ada dua saksi. **Penghitung muatan** menjumlahkan arus yang keluar: halus dan cepat, tetapi salahnya menumpuk seperti odometri. **Tegangan** baterai memberi jawaban langsung, tetapi goyah: turun saat beban berat, naik lagi saat istirahat.

Filter Kalman menggabungkan keduanya: penghitung muatan sebagai langkah **ramal**, tegangan sebagai **koreksi**. Saat bebannya berat, R tegangan dibesarkan karena ia sedang tidak bisa dipercaya. Dan ada pelajaran yang lebih dalam: kalau kapasitas aslinya sudah menyusut tetapi modelnya belum tahu, penunjuk akan **yakin dan salah**. Itulah laptop yang mati saat angkanya masih 20%.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Membuat Q sangat kecil supaya hasilnya halus.', kenapa: 'Filternya tidak mau mendengar dan tertinggal.', benar: 'Periksa kejutannya, rata-ratanya harus sekitar 1.' },
    { salah: 'Memasukkan semua bacaan apa adanya.', kenapa: 'Satu pantulan menyeret posisinya.', benar: 'Tolak yang lebih dari 3 sigma.' },
    { salah: 'Memakai Kalman saat ada dua kemungkinan tempat.', kenapa: 'Hasilnya di tengah-tengah, di dalam tembok.', benar: 'Filter partikel.' },
    { salah: 'Mengira dua sensor yang sama membuat dua kali lebih yakin.', kenapa: 'Salah yang sama terhitung dua kali.', benar: 'Galatnya harus saling bebas.' }
  ],

  analogi: `Bayangkan **berjalan di rumah sendiri saat mati lampu**.

Kamu melangkah berdasarkan ingatan (**ramal**). Setiap langkah tanpa menyentuh apa pun, kamu makin ragu. Lalu tanganmu menyentuh sudut meja (**koreksi**): "Oh, aku di sini." Keraguanmu langsung menyusut.

Kalau tanganmu menyentuh sesuatu yang berbulu di tempat yang tidak masuk akal, kamu tidak langsung menyimpulkan pindah rumah. Mungkin itu kucing.`,

  latihan: [
    'Tebakan 10 dengan variansi 4, sensor 12 dengan variansi 1. Hitung K, hasil, dan variansi barunya.',
    'Lanjutkan: ramal satu langkah dengan gerak 3 dan Q = 0,5. Berapa tebakan dan variansinya?',
    'Sensor melapor 40 padahal tebakannya 14,6 (P = 1,3 dan R = 1). Diterima atau ditolak dengan batas 3 sigma?',
    'Tulis filter yang menaksir **bias** giroskop sekaligus sudutnya, dari giroskop dan akselerometer.',
    'Mobil masuk terowongan 2 km. Sensor apa yang tersisa, bagaimana keraguannya tumbuh, dan apa yang harus dilakukan filter saat GPS kembali dengan lompatan 30 m?'
  ],
  kunci: [
    {
      petunjuk: 'K = P/(P + R).',
      jawab: `K = 4/5 = **0,8**

x = 10 + 0,8 × 2 = **11,6**

P = 0,2 × 4 = **0,8**`
    },
    {
      petunjuk: 'Gerak ditambahkan ke x, Q ke P.',
      jawab: 'x = **14,6** dan P = **1,3**'
    },
    {
      petunjuk: 'Kejutan dibagi akar (P + R).',
      jawab: `25,4/√2,3 = 16,7 sigma. **Ditolak**

Batas 3 sigma: hanya diterima di antara 10,05 dan 19,15.`
    },
    {
      petunjuk: 'Keadaannya dua: sudut dan bias. Bias tidak pernah diukur, tetapi ikut terkoreksi.',
      bahasa: 'python',
      kode: `import math, random
random.seed(4)
s, x, b = 0.0, 0.0, 0.0
P = [[10.0, 0.0], [0.0, 10.0]]; dt, Qs, Qb, R = 0.01, 1e-3, 1e-6, 25.0
bias = 2.0; galat = []; giro_saja = 0.0
for n in range(1, 12001):
    if n == 6000: bias = -1.0                                   # biasnya bergeser karena suhu
    w = 30 * math.cos(n * dt); s += w * dt
    g = w + bias + random.gauss(0, 0.3); a = s + random.gauss(0, 5)
    giro_saja += g * dt
    x += (g - b) * dt                                            # ramal, bias sudah dikurangi
    p00, p01, p10, p11 = *P[0], *P[1]
    P = [[p00 - dt * (p01 + p10) + dt * dt * p11 + Qs, p01 - dt * p11], [p10 - dt * p11, p11 + Qb]]
    S = P[0][0] + R; k0, k1 = P[0][0] / S, P[1][0] / S; y = a - x
    x += k0 * y; b += k1 * y
    P = [[(1 - k0) * P[0][0], (1 - k0) * P[0][1]], [P[1][0] - k1 * P[0][0], P[1][1] - k1 * P[0][1]]]
    galat.append((x - s) ** 2)
    if n in (500, 3000, 5999, 7000, 9000, 12000): print(f"detik {n / 100:5.0f}: bias sebenarnya {bias:4.1f}, taksiran {b:5.2f}, galat sudut {abs(x - s):.2f}, giroskop saja {abs(giro_saja - s):5.1f}")
print(f"galat rata-rata {math.sqrt(sum(galat) / len(galat)):.2f} derajat")`,
      keluaran: `detik     5: bias sebenarnya  2.0, taksiran  2.09, galat sudut 0.23, giroskop saja  10.1
detik    30: bias sebenarnya  2.0, taksiran  2.02, galat sudut 0.34, giroskop saja  60.1
detik    60: bias sebenarnya  2.0, taksiran  1.99, galat sudut 0.11, giroskop saja 120.0
detik    70: bias sebenarnya -1.0, taksiran  1.29, galat sudut 3.90, giroskop saja 110.1
detik    90: bias sebenarnya -1.0, taksiran  0.20, galat sudut 1.80, giroskop saja  90.1
detik   120: bias sebenarnya -1.0, taksiran -0.55, galat sudut 0.47, giroskop saja  60.1
galat rata-rata 1.67 derajat`,
      catatan: 'Tidak ada sensor yang mengukur bias. Filter menyimpulkannya dari kenyataan bahwa sudutnya terus-menerus meleset ke arah yang sama. Q bias menentukan seberapa cepat ia mengejar perubahan.'
    },
    {
      petunjuk: 'Yang tersisa: roda, giroskop, akselerometer, dan peta.',
      jawab: `**Selama di dalam**: ramal dengan putaran roda (galat sekitar 1%) dan giroskop. Setelah 2 km, keraguan memanjangnya sekitar 20 m. Ke samping bisa diperkecil dengan **peta**: mobil hampir pasti berada di jalan.

**Saat GPS kembali dengan lompatan 30 m**: keluaran pertamanya sering buruk, karena baru melihat sedikit satelit dan sinyalnya memantul di mulut terowongan.

1. Bandingkan 30 m dengan yang wajar: √(20² + 10²) = 22 m. Kira-kira 1,3 sigma. **Boleh diterima**, tetapi dengan R yang dibesarkan sesuai mutu GPS yang dilaporkannya
2. Tunggu 3–5 bacaan yang sepakat sebelum mempercayai penuh
3. Koreksi titik di layar secara halus selama 2–3 detik, supaya tidak meloncat. Posisi untuk **kendali** boleh langsung
4. Kalau lompatannya 300 m, tolak dulu. Kalau 300 m itu konsisten selama 10 detik, berarti filternya yang salah: besarkan P`
    }
  ]
});

TOPICS.push({
  id: 'robot-jalur',
  judul: 'Peta, A*, RRT & Menghindari Rintangan',
  kategori: 'robotika',
  tag: ['perencanaan jalur', 'A-star', 'RRT', 'peta hunian', 'inflasi', 'penghindaran rintangan', 'dynamic window', 'penghalusan'],
  ringkas: 'Menemukan jalan terpendek itu mudah bagi titik. Robotmu bukan titik, dan kursinya bisa bergerak.',

  fungsi: `**Mencari jalan yang bisa benar-benar dilewati robot, lalu menyesuaikannya saat ada yang menghalangi.**

Terpakai di:

- **Robot rumah** dan gudang
- **Musuh di permainan** yang mengejarmu
- **Lengan robot** yang tidak boleh menabrak meja
- **Drone** di antara pohon`,

  feynman: {
    inti: `Ambil denah rumah, beri petak-petak, dan warnai yang berisi tembok atau meja. Sekarang cari jalan dari kamar ke dapur lewat petak putih. Itu soal labirin, dan algoritma A* menjawabnya: ia mencoba petak yang **sudah dekat** sekaligus **mengarah ke tujuan** lebih dulu.

Ada tiga hal yang membuat robot berbeda dari pensil di kertas:

- Robot punya **badan**. Caranya cerdik: gemukkan semua temboknya sebesar jari-jari robot, lalu anggap robotnya titik
- Robot tidak suka belok 90° mendadak. Jalurnya harus **dihaluskan**
- Orang lewat. Jadi ada **dua** perencana: satu yang pelan dan melihat seluruh peta, satu yang cepat dan hanya melihat dua meter ke depan`,
    istilah: [
      { awam: 'peta petak berisi kosong atau terisi', teknis: 'peta hunian (occupancy grid)' },
      { awam: 'menggemukkan rintangan sebesar robot', teknis: 'inflasi' },
      { awam: 'tebakan jarak yang tidak pernah berlebihan', teknis: 'heuristik admissible' },
      { awam: 'menebar cabang acak sampai kena tujuan', teknis: 'RRT' },
      { awam: 'memilih kecepatan aman untuk sesaat ke depan', teknis: 'dynamic window (DWA)' }
    ],
    uji: [
      'Kenapa heuristik yang terlalu besar bisa memberi jalan yang salah?',
      'Kenapa jalan terpendek biasanya bukan yang terbaik untuk robot?',
      'Kapan RRT lebih baik daripada A*?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat peta petak, menemukan jalur dengan A*, menghaluskannya, dan menghindari rintangan yang bergerak.',
    alat: ['Denah kamar', 'Python'],
    langkah: [
      { judul: 'Tentukan ukuran petaknya', isi: 'Sepertiga lebar robot, umumnya 5 cm.' },
      { judul: 'Gambar temboknya, lalu gemukkan', isi: 'Jari-jari robot ditambah jarak aman.' },
      { judul: 'Jalankan A*', isi: 'Periksa bahwa jalurnya tidak memotong sudut.' },
      { judul: 'Haluskan', isi: 'Buang titik yang bisa dilompati tanpa menabrak.' },
      { judul: 'Tambahkan orang yang lewat', isi: 'Lihat apakah robotnya berhenti atau berputar tanpa henti.' }
    ],
    cek: [
      'Kalau tidak ada jalan, robot melapor dan tidak berputar-putar',
      'Petak yang belum diketahui diperlakukan sesuai risikonya',
      'Ada pengaman jarak yang bekerja walaupun perencananya salah'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: meluruskan jalur yang patah-patah',

  konsep: `
**Peta hunian**: setiap petak menyimpan peluang terisi. Diperbarui dengan log-odds: terlihat terisi +0,85, terlihat kosong −0,4. Kursi yang dipindah akan memudar dari peta.

**A-star**, ditulis A*: \`f = g + h\`

| Heuristik | Untuk gerak |
|---|---|
| Manhattan | 4 arah |
| Oktil: maks + 0,414·min | 8 arah |
| Euclid | sembarang |
| 0 | menjadi Dijkstra |

Heuristik yang tidak pernah melebihi jarak sebenarnya menjamin jalan terpendek. Dikalikan 1,5 membuatnya jauh lebih cepat dengan jalan sedikit lebih panjang. Dasar A* ada di Kecerdasan Buatan.

**Ongkos jarak**: petak yang dekat tembok diberi ongkos lebih mahal. Robot memilih lewat tengah lorong, walaupun sedikit lebih jauh.

**RRT**: ambil titik acak, cari cabang terdekat, tumbuhkan ke arahnya sepanjang satu langkah, ulangi. Cocok untuk **banyak dimensi** (lengan 6 sendi: petaknya 10¹² kotak). Hasilnya berkelok, perlu dihaluskan. **RRT\\*** terus memperbaikinya.

**Dua tingkat**

| | Global | Lokal |
|---|---|---|
| Melihat | seluruh peta | 2–3 m |
| Seberapa sering | saat perlu | 10–20 kali per detik |
| Cara | A*, RRT* | DWA, TEB, MPC |

**DWA**: dari kecepatan yang mungkin dicapai dalam sesaat, simulasikan masing-masing 1–2 detik. Buang yang menabrak. Beri nilai: ke arah tujuan, jarak dari rintangan, dan kecepatan. Pilih yang tertinggi.

**Medan potensial**: tujuan menarik, rintangan mendorong. Sederhana, tetapi robot bisa **terjebak** di cekungan berbentuk U.

**Kecepatan aman**: harus bisa berhenti sebelum menabrak. \`v ≤ √(2·a·jarak)\`, dikurangi waktu reaksi.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def bebas(P, a, b):
    """Apakah garis lurus dari a ke b tidak menyentuh petak terisi?"""
    n = max(abs(b[0] - a[0]), abs(b[1] - a[1])) * 2 or 1
    return all(not P[round(a[1] + (b[1] - a[1]) * i / n)][round(a[0] + (b[0] - a[0]) * i / n)] for i in range(n + 1))

def luruskan(P, jalur):
    hasil, i = [jalur[0]], 0
    while i < len(jalur) - 1:
        j = next(j for j in range(len(jalur) - 1, i, -1) if j == i + 1 or bebas(P, jalur[i], jalur[j]))
        hasil.append(jalur[j]); i = j
    return hasil`,
      penjelasan: `
A* di atas petak hanya mengenal delapan arah, jadi jalannya seperti tangga. Fungsi ini bertanya dari setiap titik: "Titik **terjauh** mana yang bisa kulihat langsung?" Lalu melompat ke sana.

Empat puluh titik sering menyusut menjadi lima. Robotnya berjalan lurus, berhenti lebih sedikit, dan jalurnya lebih pendek daripada hasil "terpendek" A*. Itu bukan pertentangan: A* terpendek **di antara jalan petak**.

Syarat \`j == i + 1\` menjamin selalu ada kemajuan, walaupun pemeriksaan garisnya terlalu ketat.
`
    }
  ],

  kode: {
    python: String.raw`# A* dengan inflasi, meluruskan, bobot heuristik, menghindari orang, dan RRT
import heapq, math, random
D = [".......#......................", ".......#......................", ".......#..............#######.", ".......#......................", "S......#.....####.............", ".............#................", ".............#................", ".............#.......#........", ".......#.....#.......#........", ".......#.....#.......#.......G", ".......#.............#........", ".......#......................"]
W, H = 30, 12; cari = lambda c: next((x, y) for y in range(H) for x in range(W) if D[y][x] == c); S, G = cari("S"), cari("G")
def gemuk(r): return [[any(D[b][a] == "#" and math.hypot(a - x, b - y) <= r for b in range(H) for a in range(W)) for x in range(W)] for y in range(H)]
def oktil(a, b): p, q = abs(a[0] - b[0]), abs(a[1] - b[1]); return max(p, q) + .4142 * min(p, q)
def astar(P, S, G, bobot=1.0):
    q, g, asal, buka = [(0, S)], {S: 0}, {}, set()
    while q:
        _, c = heapq.heappop(q)
        if c in buka: continue
        buka.add(c)
        if c == G:
            j = [c]
            while c in asal: c = asal[c]; j.append(c)
            return j[::-1], g[G], len(buka)
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                n = c[0] + dx, c[1] + dy
                if (dx or dy) and 0 <= n[0] < W and 0 <= n[1] < H and not P[n[1]][n[0]] and not P[c[1]][n[0]] and not P[n[1]][c[0]] and g[c] + math.hypot(dx, dy) < g.get(n, 1e9) - 1e-9:
                    g[n] = g[c] + math.hypot(dx, dy); asal[n] = c; heapq.heappush(q, (g[n] + bobot * oktil(n, G), n))
    return None, None, len(buka)
def bebas(P, a, b): n = max(abs(b[0] - a[0]), abs(b[1] - a[1])) * 4 or 1; return all(not P[round(a[1] + (b[1] - a[1]) * i / n)][round(a[0] + (b[0] - a[0]) * i / n)] for i in range(n + 1))
def luruskan(P, j):
    h, i = [j[0]], 0
    while i < len(j) - 1: i = next(k for k in range(len(j) - 1, i, -1) if k == i + 1 or bebas(P, j[i], j[k])); h.append(j[i])
    return h
panjang = lambda j: sum(math.dist(a, b) for a, b in zip(j, j[1:]))
print("1) Robot dengan jari-jari berbeda (petak 10 cm)")
for r in (0, 1, 2):
    P = gemuk(r); j, g, n = astar(P, S, G); print(f"   jari-jari {r * 10:>2} cm: " + (f"jalur {g / 10:.2f} m, diluruskan {panjang(luruskan(P, j)) / 10:.2f} m, {len(j)} titik -> {len(luruskan(P, j))}" if j else "tidak ada jalan, robotnya terlalu besar"))
P = gemuk(1); j, _, _ = astar(P, S, G); l = luruskan(P, j)
for y in range(H): print("   " + "".join("O" if (x, y) in l else "*" if (x, y) in j else D[y][x] if D[y][x] == "#" else "+" if P[y][x] else "." for x in range(W)))

print("\n2) Heuristik dibobot")
for b in (0, 1, 1.5, 3): j2, g, n = astar(P, S, G, b); print(f"   bobot {b:<3}: {n:>3} petak dibuka, panjang {g:.1f}")

def dwa(orang, T=200, dt=.1):
    x, y, t, v, w = 0.0, 0.0, 0.0, 0.0, 0.0; dekat = 9
    for n in range(T):
        ox, oy = orang(n * dt); vx, vy = (orang(n * dt + .1)[0] - ox) / .1, (orang(n * dt + .1)[1] - oy) / .1; nilai = []
        for dv in (-.1, -.05, 0, .05, .1):
            for dw in (-.4, -.2, 0, .2, .4):
                a, b = max(0, min(.8, v + dv)), max(-1.5, min(1.5, w + dw)); p, q, s, jr = x, y, t, 9
                for k in range(1, 21): s += b * dt; p += a * math.cos(s) * dt; q += a * math.sin(s) * dt; jr = min(jr, math.hypot(p - ox - vx * k * dt, q - oy - vy * k * dt))
                if jr > .45: nilai.append((-1.2 * math.hypot(5 - p, -q) + .25 * min(jr, 1.0) + .1 * a, a, b))
        v, w = max(nilai)[1:] if nilai else (max(0, v - .2), 0); t += w * dt; x += v * math.cos(t) * dt; y += v * math.sin(t) * dt; dekat = min(dekat, math.hypot(x - ox, y - oy))
        if math.hypot(5 - x, y) < .2: return f"sampai dalam {n * dt:.1f} detik, terdekat {dekat:.2f} m"
    return f"belum sampai, di ({x:.1f}, {y:.1f}), terdekat {dekat:.2f} m"
print("\n3) Menghindari orang (jarak aman 0,45 m) menuju 5 m di depan")
for nama, o in (("tidak ada orang", lambda t: (99, 99)), ("berdiri di tengah", lambda t: (2.5, 0.05)), ("menyeberang", lambda t: (2.5, -2.5 + .7 * t)), ("berjalan mendekat", lambda t: (5 - .5 * t, .1))): print(f"   {nama:<18} {dwa(o)}")

random.seed(1); L = [.5, .4, .3]; bola = [(.5, .55, .12), (-.1, .7, .1)]
def aman(q):
    a = x = y = 0.0
    for t, l in zip(q, L):
        a += t
        for k in range(1, 6):
            if any(math.hypot(x + l * k / 5 * math.cos(a) - bx, y + l * k / 5 * math.sin(a) - by) < r for bx, by, r in bola): return False
        x += l * math.cos(a); y += l * math.sin(a)
    return True
A, B = (0.0, 0.0, 0.0), (2.6, -.3, -.3); T, asal, n = [A], {A: None}, 0
while True:
    n += 1; r = B if random.random() < .1 else tuple(random.uniform(-3, 3) for _ in L); c = min(T, key=lambda p: math.dist(p, r)); d = math.dist(c, r)
    q = r if d < .15 else tuple(u + (v - u) * .15 / d for u, v in zip(c, r))
    if aman(q) and q not in asal: T.append(q); asal[q] = c
    if q == B and B in asal: break
j = [B]
while asal[j[-1]]: j.append(asal[j[-1]])
print(f"\n4) RRT untuk lengan 3 sendi: {n} percobaan, {len(T)} cabang, jalur {len(j)} titik. Petak 1 derajat butuh {360 ** 3 / 1e6:.0f} juta kotak")`
  },

  output: `1) Robot dengan jari-jari berbeda (petak 10 cm)
   jari-jari  0 cm: jalur 3.27 m, diluruskan 3.18 m, 30 titik -> 5
   jari-jari 10 cm: jalur 3.44 m, diluruskan 3.25 m, 30 titik -> 5
   jari-jari 20 cm: tidak ada jalan, robotnya terlalu besar
   ......+#+.....................
   ......+#+.............+++++++.
   ......+#+...*O******.+#######+
   ......+#+..*.++++...O.+++++++.
   O****.+#+.*.+####+...****.....
   .....*.+.*..+#+++........*....
   ......**O...+#+......+....*...
   .......+....+#+.....+#+....*..
   ......+#+...+#+.....+#+.....*.
   ......+#+...+#+.....+#+......O
   ......+#+....+......+#+.......
   ......+#+............+........

2) Heuristik dibobot
   bobot 0  : 264 petak dibuka, panjang 34.4
   bobot 1  : 156 petak dibuka, panjang 34.4
   bobot 1.5:  66 petak dibuka, panjang 37.5
   bobot 3  :  46 petak dibuka, panjang 38.9

3) Menghindari orang (jarak aman 0,45 m) menuju 5 m di depan
   tidak ada orang    sampai dalam 8.7 detik, terdekat 9.00 m
   berdiri di tengah  sampai dalam 8.8 detik, terdekat 0.45 m
   menyeberang        sampai dalam 9.1 detik, terdekat 0.51 m
   berjalan mendekat  sampai dalam 8.8 detik, terdekat 0.45 m

4) RRT untuk lengan 3 sendi: 2163 percobaan, 1588 cabang, jalur 85 titik. Petak 1 derajat butuh 47 juta kotak`,

  proyek: [
    {
      nama: 'Percobaan: ular yang mencari makanannya sendiri (permainan Java Swing)',
      isi: `Permainan ular yang kubuat di mata kuliah PBO adalah tempat latihan yang pas: petaknya sudah ada, rintangannya badan ular itu sendiri, dan ia bergerak satu petak setiap 200 milidetik.

Langkah pertamanya mudah: jalankan A* dari kepala ke makanan setiap kali makan. Untuk ular yang masih pendek, itu cukup. Masalahnya datang saat ularnya panjang: ia mengambil jalan terpendek ke makanan, memakannya, dan **mengurung dirinya sendiri**.

Itu pelajaran yang sama dengan robot. A* hanya menjawab "bagaimana sampai ke sana", bukan "apakah setelah sampai aku masih bisa keluar". Perbaikannya: sebelum mengambil jalan ke makanan, periksa apakah dari sana masih ada jalan ke **ekornya sendiri**. Kalau tidak ada, ikuti ekornya dulu. Robot gudang punya aturan serupa: jangan masuk lorong yang tidak bisa kamu tinggalkan.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menganggap robot sebagai titik tanpa inflasi.', kenapa: 'Bahunya menabrak kusen pintu.', benar: 'Gemukkan rintangannya.' },
    { salah: 'Membolehkan gerak miring di antara dua sudut tembok.', kenapa: 'Jalurnya lewat celah selebar nol.', benar: 'Periksa kedua petak di sampingnya.' },
    { salah: 'Menjalankan A* 20 kali per detik di peta besar.', kenapa: 'Komputernya kewalahan dan robotnya tersendat.', benar: 'Dua tingkat: global jarang, lokal sering.' },
    { salah: 'Robot berputar-putar saat jalannya tertutup.', kenapa: 'Baterai habis dan orang kesal.', benar: 'Setelah beberapa kali gagal, berhenti dan minta tolong.' }
  ],

  analogi: `Bayangkan **pergi ke rumah teman di kota lain**.

Malam sebelumnya kamu melihat peta: lewat jalan mana. Itu **perencana global**.

Di jalan, ada truk berhenti. Kamu tidak membuka peta lagi. Kamu melirik spion dan memutar setir sedikit. Itu **perencana lokal**.

Kalau jalannya ditutup total, barulah kamu berhenti dan membuka peta lagi.`,

  latihan: [
    'Untuk gerak 8 arah, kenapa Manhattan bukan heuristik yang sah? Beri contoh dengan angka.',
    'Jari-jari robot 18 cm, jarak aman 5 cm, petak 5 cm. Berapa petak inflasinya?',
    'Robot bisa mengerem 0,8 m/s² dan bereaksi 0,3 detik. Rintangan 1 m di depan. Berapa kecepatan aman terbesarnya?',
    'Tulis peta hunian yang diperbarui dari bacaan jarak, dan tunjukkan kursi yang dipindah memudar.',
    'Robot pengantar di rumah sakit sering macet di depan lift karena orang menunggu. Usulkan penyelesaian dari sisi perencana, perilaku, dan bangunannya.'
  ],
  kunci: [
    {
      petunjuk: 'Bandingkan dengan jarak sebenarnya untuk gerak miring.',
      jawab: `Dari (0, 0) ke (3, 3): jarak sebenarnya 3 × 1,414 = **4,24**

Manhattan memberi **6**, lebih besar dari kenyataan. A* bisa mengabaikan jalan miring yang sebenarnya terbaik.

Oktil memberi 3 + 0,414 × 3 = 4,24. Tepat.`
    },
    {
      petunjuk: 'Bagi, lalu bulatkan ke atas.',
      jawab: '(18 + 5)/5 = 4,6 → **5 petak**'
    },
    {
      petunjuk: 'Jarak reaksi ditambah jarak rem tidak boleh melebihi 1 m.',
      jawab: `0,3v + v²/1,6 = 1

v² + 0,48v − 1,6 = 0 → v = (−0,48 + √(0,2304 + 6,4))/2 = **1,05 m/s**`
    },
    {
      petunjuk: 'Setiap pancaran mengosongkan petak yang dilewati dan mengisi petak ujungnya.',
      bahasa: 'python',
      kode: `import math
W, H = 24, 9
L = [[0.0] * W for _ in range(H)]
def dunia(kursi): return {(x, y) for x in range(W) for y in range(H) if x in (0, W - 1) or y in (0, H - 1)} | ({(12, 4), (12, 5)} if kursi else set())
def pindai(rx, ry, isi):
    for d in range(0, 360, 3):
        lewat = []
        for k in range(1, 400):
            p = int(rx + .1 * k * math.cos(math.radians(d)) + .5), int(ry + .1 * k * math.sin(math.radians(d)) + .5)
            if p in isi:
                L[p[1]][p[0]] = min(4, L[p[1]][p[0]] + .85); break
            if p not in lewat: lewat.append(p)
        for x, y in lewat: L[y][x] = max(-4, L[y][x] - .4)
def gambar(): return ["".join("#" if v > .8 else "." if v < -.8 else "?" for v in r) for r in L]
for _ in range(4): pindai(5, 4, dunia(True))
a = gambar()
for _ in range(2): pindai(5, 4, dunia(False))
b = gambar()
for _ in range(4): pindai(5, 4, dunia(False))
c = gambar()
for i, r in enumerate(zip(a, b, c)): print("   ".join(r))
print(f"{'kursi terlihat':<27}{'baru dipindah':<27}sudah yakin kosong")`,
      keluaran: `?##############?#?#???#?   ?##############?#?#???#?   ?##############?#?#???#?
#......................#   #......................#   #......................#
#......................#   #......................#   #......................#
#...................????   #...................???#   #......................#
#...........#???????????   #...........#..????????#   #......................#
#...........#???????????   #...........#.......???#   #......................#
#..............?????????   #.................?...?#   #......................#
#..................?????   #..................??.?#   #......................#
?##############?#?#?????   ?##############?#?#???#?   ?##############?#?#???#?
kursi terlihat             baru dipindah              sudah yakin kosong`,
      catatan: 'Bayangan di belakang kursi tetap "?" karena memang belum pernah terlihat. Membedakan **kosong** dari **belum tahu** menyelamatkan robot dari melaju ke tangga turun yang tertutup bayangan.'
    },
    {
      petunjuk: 'Masalahnya bukan hanya jalur. Robotnya tidak tahu sopan santun.',
      jawab: `**Perencana**: tandai daerah depan lift sebagai mahal untuk ditunggui. Titik tunggu 2 m di samping, bukan tepat di depan pintu. Manusia diberi inflasi lebih besar, dan lebih besar lagi di **depan** arah jalannya.

**Perilaku**: kalau terhalang 5 detik, berhenti dan berkata, "Permisi, saya perlu naik ke lantai 3." Orang hampir selalu memberi jalan kepada yang meminta. Kalau penuh, tunggu lift berikutnya dan laporkan keterlambatannya. Jangan pernah maju mundur di dekat kaki orang.

**Bangunan**: hubungkan robot dengan sistem lift supaya pintunya ditahan terbuka. Jadwalkan pengantaran di luar jam besuk. Beri garis di lantai: "jalur robot".

Yang paling murah dan paling manjur biasanya yang kedua. Robot yang **menjelaskan maksudnya** jauh lebih mudah diterima daripada yang jalurnya sempurna.`
    }
  ]
});

TOPICS.push({
  id: 'robot-ros',
  judul: 'ROS 2: Node, Topik, Layanan & Simulasi',
  kategori: 'robotika',
  tag: ['ROS 2', 'node', 'topik', 'layanan', 'aksi', 'QoS', 'tf2', 'launch', 'rosbag', 'simulasi'],
  ringkas: 'Robot adalah dua puluh program kecil yang harus mengobrol. ROS 2 adalah aturan mengobrolnya.',

  fungsi: `**Menyusun program robot dari bagian-bagian yang bisa ditulis, diuji, dan diganti terpisah.**

Terpakai di:

- **Robot penelitian** di hampir semua kampus
- **Robot gudang** dan pertanian
- **Kendaraan otonom** pada tahap purwarupa
- **Simulasi** sebelum robotnya ada`,

  feynman: {
    inti: `Bayangkan robotnya satu program raksasa: baca kamera, cari jalan, putar roda, semuanya bergantian. Kalau kameranya macet, rodanya ikut macet. Kalau ingin mengganti kamera, seluruh program dibongkar.

ROS 2 memecahnya menjadi program kecil yang disebut **node**. Satu untuk kamera, satu untuk roda, satu untuk peta. Mereka tidak saling mengenal. Mereka hanya **menempel pengumuman** di papan: node kamera menempel gambar di papan \`/kamera\`, dan siapa pun yang butuh tinggal membacanya.

Keuntungannya terasa saat kamu belum punya robot. Ganti node roda dengan node **simulasi** yang membaca papan yang sama. Program lainnya tidak tahu bedanya. Kamu bisa menulis otak robot berbulan-bulan sebelum badannya datang.

ROS bukan sistem operasi, walaupun namanya begitu. Ia pustaka dan kebiasaan bersama.`,
    istilah: [
      { awam: 'satu program kecil', teknis: 'node' },
      { awam: 'papan pengumuman', teknis: 'topik' },
      { awam: 'tanya lalu dijawab sekali', teknis: 'layanan (service)' },
      { awam: 'tugas lama dengan kabar kemajuan', teknis: 'aksi (action)' },
      { awam: 'aturan mutu pengiriman', teknis: 'QoS' }
    ],
    uji: [
      'Kenapa gambar kamera dikirim lewat topik, bukan layanan?',
      'Kapan pesan yang hilang lebih baik daripada pesan yang terlambat?',
      'Apa gunanya merekam semua topik ke berkas?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membaca susunan node sebuah robot, menulis node sederhana, dan memilih QoS yang benar.',
    alat: ['Ubuntu dengan ROS 2 (atau wadah Docker)', 'turtlesim', 'Python'],
    langkah: [
      { judul: 'Jalankan turtlesim', isi: 'Robot kura-kura dua dimensi, sudah termasuk di ROS 2.' },
      { judul: 'Lihat papannya', isi: `\`ros2 topic list\`, lalu \`ros2 topic echo /turtle1/pose\`.` },
      { judul: 'Tempel pengumuman dari terminal', isi: `Kirim \`Twist\` ke \`/turtle1/cmd_vel\`.` },
      { judul: 'Tulis node sendiri', isi: 'Baca pose, lalu kirim kecepatan untuk menuju satu titik.' },
      { judul: 'Rekam dan putar ulang', isi: `\`ros2 bag record -a\`, lalu jalankan nodemu dari rekamannya.` }
    ],
    cek: [
      'Perintah gerak berhenti sendiri kalau pengirimnya diam',
      'Nama topik dan satuannya mengikuti kebiasaan (m, rad, detik)',
      'Setiap node bisa diuji sendirian'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: node yang berhenti sendiri kalau tidak ada kabar',

  konsep: `
**Tiga cara berbicara**

| Cara | Bentuk | Contoh |
|---|---|---|
| Topik | terus mengalir, banyak ke banyak | gambar, jarak, kecepatan |
| Layanan | tanya jawab singkat | "simpan peta", "nolkan sensor" |
| Aksi | lama, ada kabar, bisa dibatalkan | "pergi ke dapur" |

**Pesan yang sering dipakai**: \`geometry_msgs/Twist\` (kecepatan), \`sensor_msgs/LaserScan\`, \`nav_msgs/Odometry\`, \`sensor_msgs/Image\`.

**QoS**

| Pilihan | Nilai | Untuk |
|---|---|---|
| Reliability | reliable / best effort | perintah / sensor cepat |
| Durability | volatile / transient local | biasa / peta (pendatang baru langsung dapat) |
| Depth | 1, 10, … | berapa pesan yang ditampung |
| Deadline | waktu | memberi tahu kalau pengirim diam |

**Pasangan yang tidak cocok**: pengirim best effort, penerima reliable. Tidak ada galat, tidak ada data. Penyebab "kok topiknya kosong?" nomor satu.

**tf2**: pohon kerangka dengan waktu. \`map → odom → base_link → laser\`. "Di mana laser itu **saat** gambar ini diambil?"

- \`odom → base_link\`: halus, tetapi melenceng (odometri)
- \`map → odom\`: melompat, mengoreksi (pelokalan)

**Susunan umum**: penggerak → pelokalan → **Nav2** (perencana global dan lokal, dengan pohon perilaku) → tugas.

**Di bawahnya**: DDS, sebuah standar tukar pesan tanpa server pusat. Semua komputer di jaringan yang sama saling menemukan. Beri \`ROS_DOMAIN_ID\` yang berbeda kalau ada dua robot di satu ruangan.

**Mikrokontroler**: micro-ROS, atau jembatan serial biasa. Kendali motor 1 kHz tetap di mikrokontroler, ROS 2 cukup mengirim sasaran 20–50 kali per detik.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import math, rclpy
from rclpy.node import Node
from rclpy.qos import qos_profile_sensor_data
from geometry_msgs.msg import Twist
from sensor_msgs.msg import LaserScan

class Penjaga(Node):
    def __init__(self):
        super().__init__("penjaga")
        self.pub = self.create_publisher(Twist, "cmd_vel", 10)
        self.create_subscription(LaserScan, "scan", self.lihat, qos_profile_sensor_data)
        self.create_timer(0.05, self.putuskan)                   # 20 kali per detik
        self.jarak, self.kapan = 0.0, None

    def lihat(self, m):
        depan = [r for i, r in enumerate(m.ranges) if abs(m.angle_min + i * m.angle_increment) < 0.35 and m.range_min < r < m.range_max]
        self.jarak, self.kapan = min(depan, default=math.inf), self.get_clock().now()

    def putuskan(self):
        t = Twist()
        basi = self.kapan is None or (self.get_clock().now() - self.kapan).nanoseconds > 5e8
        if not basi: t.linear.x = min(0.4, max(0.0, 0.5 * (self.jarak - 0.4)))
        self.pub.publish(t)                                       # tetap mengirim, walaupun nol`,
      penjelasan: `
\`lihat\` hanya **menyimpan**. \`putuskan\` yang berpikir, dengan iramanya sendiri. Memisahkan keduanya membuat robot tetap mengambil keputusan 20 kali per detik walaupun lasernya 5 kali atau mati.

Baris \`basi\` adalah yang terpenting. Kalau laser diam lebih dari setengah detik, jarak terakhir sudah tidak berarti. Robotnya **berhenti**. Tanpa itu, kabel laser yang lepas membuat robot melaju dengan ingatan tentang lorong yang kosong.

\`qos_profile_sensor_data\` memakai *best effort*. Penggerak laser biasanya mengirim dengan mutu itu. Memakai angka 10 (reliable) di sini membuat \`lihat\` tidak pernah dipanggil, tanpa pesan galat apa pun.

(Kode ini butuh ROS 2 terpasang. Contoh di bawah menirukan cara kerjanya dengan Python biasa.)
`
    }
  ],

  kode: {
    python: String.raw`# Menirukan ROS 2 dalam 40 baris: papan pengumuman, QoS, antrean basi, penjaga, dan tf dengan waktu
import heapq, math
class Ros:
    def __init__(s): s.t = 0.0; s.q = []; s.n = 0; s.topik = {}; s.akhir = {}
    def nanti(s, dt, f): s.n += 1; heapq.heappush(s.q, (s.t + dt, s.n, f))
    def tiap(s, dt, f): s.nanti(dt, lambda: (f(), s.tiap(dt, f)))
    def baca(s, nama, f, andal=False, simpan=False, dalam=10, kerja=0.0): s.topik.setdefault(nama, []).append(p := dict(f=f, andal=andal, simpan=simpan, dalam=dalam, kerja=kerja, antre=[], sibuk=False, hilang=0)); (simpan and nama in s.akhir) and s.antar(p, s.akhir[nama]); return p
    def kirim(s, nama, m, andal=False, simpan=False):
        if simpan: s.akhir[nama] = m
        for p in s.topik.get(nama, []):
            if not (p["andal"] and not andal) and not (p["simpan"] and not simpan): s.antar(p, m)
    def antar(s, p, m):
        p["antre"].append(m)
        if len(p["antre"]) > p["dalam"]: p["antre"].pop(0); p["hilang"] += 1
        if not p["sibuk"]: p["sibuk"] = True; s.nanti(p["kerja"], lambda: s.olah(p))
    def olah(s, p):
        p["f"](p["antre"].pop(0)); p["sibuk"] = bool(p["antre"])
        if p["sibuk"]: s.nanti(p["kerja"], lambda: s.olah(p))
    def putar(s, T):
        while s.q and s.q[0][0] <= T: s.t, _, f = heapq.heappop(s.q); f()
print("1) Pengirim dan penerima dengan QoS berbeda: berapa pesan yang sampai dari 10?")
for a in (True, False):
    for b in (True, False):
        r = Ros(); n = []; r.baca("scan", n.append, andal=b); r.tiap(.1, lambda: r.kirim("scan", 1, andal=a)); r.putar(1.001)
        print(f"   kirim {'reliable   ' if a else 'best effort'} -> baca {'reliable   ' if b else 'best effort'}: {len(n):>2}{'   <- diam-diam kosong' if not n else ''}")

print("\n2) Node peta mengirim sekali di awal, node navigasi baru menyala 2 detik kemudian")
for simpan in (False, True):
    r = Ros(); n = []; r.kirim("map", "peta", True, simpan); r.nanti(2, lambda: r.baca("map", n.append, True, simpan)); r.putar(5); print(f"   {'transient local' if simpan else 'volatile':<16} -> peta {'diterima' if n else 'tidak pernah datang'}")

print("\n3) Kamera 30 kali per detik, pengenal benda butuh 0,1 detik per gambar")
for d in (1, 5, 30):
    r = Ros(); u = []; p = r.baca("gambar", lambda m: u.append(r.t - m), dalam=d, kerja=.1); r.tiap(1 / 30, lambda: r.kirim("gambar", r.t)); r.putar(10)
    print(f"   antrean {d:>2}: umur gambar saat selesai diolah {u[-1]:.2f} detik, {p['hilang']} dibuang; pada 1 m/s robotnya sudah maju {u[-1]:.1f} m")

print("\n4) Laser mati di detik 3, tembok di 4 m, robot 0,5 m/s")
for jaga in (False, True):
    r = Ros(); s = dict(x=0.0, v=0.0, jarak=0.0, kapan=-9)
    def lihat(m): s["jarak"], s["kapan"] = m, r.t
    def putuskan(): s["v"] = 0.0 if jaga and r.t - s["kapan"] > .5 else .5 if s["jarak"] > .6 else 0.0
    def gerak(): s["x"] = min(4, s["x"] + s["v"] * .02)
    r.baca("scan", lihat, dalam=1); r.tiap(.1, lambda: r.t < 3 and r.kirim("scan", 4 - s["x"])); r.tiap(.05, putuskan); r.tiap(.02, gerak); r.putar(12)
    print(f"   {'dengan' if jaga else 'tanpa '} penjaga: berhenti di {s['x']:.2f} m{' (menabrak tembok)' if s['x'] > 3.9 else ''}")

print("\n5) Robot berputar 90 derajat per detik; laser melihat benda 3 m di depan, datanya diolah 0,12 detik kemudian")
arah = lambda t: math.pi / 2 * t; t0 = 1.0; benda = (3 * math.cos(arah(t0)), 3 * math.sin(arah(t0)))
for nama, t in (("arah saat data DIAMBIL (tf2)", t0), ("arah saat ini", t0 + .12)): print(f"   memakai {nama:<29}: meleset {math.dist(benda, (3 * math.cos(arah(t)), 3 * math.sin(arah(t)))) * 100:4.0f} cm")`
  },

  output: `1) Pengirim dan penerima dengan QoS berbeda: berapa pesan yang sampai dari 10?
   kirim reliable    -> baca reliable   : 10
   kirim reliable    -> baca best effort: 10
   kirim best effort -> baca reliable   :  0   <- diam-diam kosong
   kirim best effort -> baca best effort: 10

2) Node peta mengirim sekali di awal, node navigasi baru menyala 2 detik kemudian
   volatile         -> peta tidak pernah datang
   transient local  -> peta diterima

3) Kamera 30 kali per detik, pengenal benda butuh 0,1 detik per gambar
   antrean  1: umur gambar saat selesai diolah 0.03 detik, 206 dibuang; pada 1 m/s robotnya sudah maju 0.0 m
   antrean  5: umur gambar saat selesai diolah 0.13 detik, 196 dibuang; pada 1 m/s robotnya sudah maju 0.1 m
   antrean 30: umur gambar saat selesai diolah 0.97 detik, 171 dibuang; pada 1 m/s robotnya sudah maju 1.0 m

4) Laser mati di detik 3, tembok di 4 m, robot 0,5 m/s
   tanpa  penjaga: berhenti di 4.00 m (menabrak tembok)
   dengan penjaga: berhenti di 1.65 m

5) Robot berputar 90 derajat per detik; laser melihat benda 3 m di depan, datanya diolah 0,12 detik kemudian
   memakai arah saat data DIAMBIL (tf2) : meleset    0 cm
   memakai arah saat ini                : meleset   56 cm`,

  proyek: [
    {
      nama: 'Dua kelompok di satu jaringan (praktikum jaringan komputer)',
      isi: `Di praktikum jaringan, setiap kelompok mengatur router MikroTik-nya sendiri. Alasannya langsung terasa kalau dibayangkan dengan ROS 2.

Node ROS 2 saling menemukan dengan **menyapa seluruh jaringan**, tanpa server pusat. Di rumah itu ajaib: nyalakan laptop, dan robotnya langsung terlihat. Di laboratorium yang berisi beberapa kelompok, robot kelompok lain juga langsung terlihat, **termasuk topik \`/cmd_vel\`-nya**. Satu kelompok menekan tombol maju, dan robot sebelah ikut maju.

Pilihannya persis yang dipelajari di praktikum itu: pisahkan jaringannya (setiap kelompok di belakang routernya sendiri), atau beri \`ROS_DOMAIN_ID\` yang berbeda. Yang pertama memisahkan sungguhan. Yang kedua hanya **kesepakatan**, dan siapa pun yang salah mengetik angkanya kembali bertemu. Untuk benda yang bisa menabrak kaki orang, pilih yang pertama.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Topiknya ada tetapi kosong.', kenapa: 'QoS pengirim dan penerima tidak cocok.', benar: `Periksa dengan \`ros2 topic info -v\`.` },
    { salah: 'Antrean panjang untuk gambar.', kenapa: 'Robot bereaksi terhadap masa lalu.', benar: 'Kedalaman 1 untuk data yang hanya berguna kalau baru.' },
    { salah: 'Mengerjakan hitungan berat di dalam panggilan balik.', kenapa: 'Node berhenti mendengar yang lain.', benar: 'Simpan dulu, olah di timer atau utas lain.' },
    { salah: 'Mengendalikan motor 1 kHz lewat topik.', kenapa: 'Waktunya tidak pasti.', benar: 'Loop cepat di mikrokontroler, ROS hanya memberi sasaran.' }
  ],

  analogi: `Bayangkan **dapur restoran dengan papan pesanan**.

Pelayan menempel kertas pesanan. Juru masak membaca, memasak, lalu menempel "meja 5 siap". Tidak ada yang perlu tahu nama satu sama lain. Juru masak bisa diganti di tengah malam, dan pelayannya tidak menyadari.

Tetapi kalau kertasnya menumpuk 30 lembar dan juru masak mengerjakannya dari yang paling lama, tamu yang datang sekarang mendapat makanannya besok.`,

  latihan: [
    'Kamera 640 × 480, 3 byte per titik, 30 gambar per detik. Berapa Mbps? Muatkah di Wi-Fi 100 Mbps?',
    'Pilih topik, layanan, atau aksi: (a) suhu motor, (b) "ambil gelas di meja", (c) "nyalakan lampu", (d) posisi robot.',
    'Pengirim memakai best effort dan volatile. Penerima meminta reliable. Apa yang terjadi, dan apa dua cara memperbaikinya?',
    'Tulis pemutar ulang rekaman: baca pesan berwaktu, jalankan fungsi yang diuji, dan bandingkan dua versi algoritma dengan data yang sama.',
    'Robotmu kadang bergerak setengah detik terlambat. Susun urutan pemeriksaannya dari sensor sampai roda.'
  ],
  kunci: [
    {
      petunjuk: 'Kalikan semuanya, lalu delapan.',
      jawab: `640 × 480 × 3 × 30 = 27,6 MB/s = **221 Mbps**

Tidak muat. Kirim yang dimampatkan (JPEG sekitar 10 kali lebih kecil), atau kecilkan gambarnya, atau **olah di robot** dan kirim hasilnya saja.`
    },
    {
      petunjuk: 'Mengalir, tanya jawab, atau lama?',
      jawab: '(a) **Topik**. (b) **Aksi**: lama, ada kemajuan, bisa dibatalkan. (c) **Layanan**. (d) **Topik**'
    },
    {
      petunjuk: 'Penerima meminta lebih daripada yang ditawarkan.',
      jawab: `Keduanya **tidak tersambung**. Tidak ada data dan tidak ada galat di layar. (Ada peringatan di log node.)

**Memperbaiki**: ubah penerima menjadi best effort (tepat untuk sensor), atau ubah pengirim menjadi reliable (kalau pesannya tidak boleh hilang).`
    },
    {
      petunjuk: 'Waktu diambil dari rekaman, bukan dari jam dinding.',
      bahasa: 'python',
      kode: `import math, random
random.seed(3)
rekam = []                                                  # (waktu, topik, isi): tembok didekati lalu dijauhi, dengan bacaan hantu
for i in range(120):
    t = i * 0.1; asli = 2.0 - 0.16 * t if t < 9 else 0.56 + 0.3 * (t - 9)
    rekam.append((t, "scan", 0.2 if random.random() < 0.06 else asli + random.gauss(0, 0.02)))
    if i % 5 == 0: rekam.append((t, "asli", asli))
def versi1():
    return lambda d: d < 0.7                                # rem kalau dekat
def versi2():
    ingat = []
    def f(d): ingat.append(d); del ingat[:-5]; return sorted(ingat)[len(ingat) // 2] < 0.7
    return f
def putar(buat):
    rem = buat(); palsu = luput = 0; asli = 2.0; pertama = None
    for t, topik, isi in rekam:
        if topik == "asli": asli = isi
        else:
            r = rem(isi); palsu += r and asli > 0.85; luput += (not r) and asli < 0.62
            if r and asli < 0.75 and pertama is None: pertama = t
    return palsu, luput, pertama
for nama, v in (("langsung", versi1), ("median 5", versi2)):
    p, l, t = putar(v); print(f"{nama:<9} rem palsu {p}, terlewat {l}, mulai mengerem di detik {t:.1f}")
print("diputar dua kali hasilnya sama:", putar(versi2) == putar(versi2))`,
      keluaran: `langsung  rem palsu 5, terlewat 1, mulai mengerem di detik 8.2
median 5  rem palsu 0, terlewat 0, mulai mengerem di detik 8.4
diputar dua kali hasilnya sama: True`,
      catatan: `Satu rekaman, dua algoritma, jawaban yang adil. Inilah nilai terbesar \`ros2 bag\`: kejadian aneh yang muncul sekali di lapangan bisa diulang seribu kali di meja.`
    },
    {
      petunjuk: 'Ikuti satu pesan dari ujung ke ujung, catat umurnya di setiap tempat.',
      jawab: `1. **Sensor**: \`ros2 topic hz /scan\` dan \`ros2 topic delay /scan\`. Apakah datanya sudah tua saat baru lahir?
2. **Jam**: apakah laptop dan robot memakai jam yang sama? Selisih jam terlihat persis seperti keterlambatan. Pakai NTP atau PTP
3. **Jaringan**: bandingkan umur pesan di robot dan di laptop. Wi-Fi yang penuh gambar menunda semua yang lain
4. **Antrean**: kedalaman berapa? Ubah menjadi 1 dan lihat apakah sembuh
5. **Pengolah**: berapa lama panggilan baliknya? Beban CPU 100% di satu inti?
6. **Penggerak**: apakah mikrokontroler menunggu baris penuh, atau batas waktu serialnya 0,5 detik? (Sebab yang sangat umum. Angka 0,5 yang bulat mencurigakan.)
7. **Mekanik**: batas percepatan yang terlalu kecil juga terasa seperti terlambat

"Kadang-kadang" mengarah ke jaringan atau pengumpulan sampah memori. "Selalu 0,5 detik" mengarah ke batas waktu yang ditulis seseorang.`
    }
  ]
});
