/* ============================================================
   sig.js — materi Sistem Informasi Geografis
   (IF21A06, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim dan dari rujukan:

     - Longley dkk., Geographic Information Science and Systems
     - Snyder (1987), Map Projections: A Working Manual
     - Vincenty (1975), untuk jarak di elipsoid
     - Douglas & Peucker (1973), penyederhanaan garis
     - Guttman (1984), R-Trees
     - Horn (1981), untuk lereng dan bayangan
     - RFC 7946, format GeoJSON

   Dijkstra ada di Matematika Diskrit, K-Means dan evaluasi
   model ada di Data Mining, dan pengolahan citra ada di
   Pengolahan Citra Digital; di sini tidak diulang.

   Semua contoh ditulis dengan Python murni tanpa pustaka
   tambahan, dan isi `output` disalin dari hasil eksekusinya.
   Percobaan di "Dari Proyekku" dijalankan ulang untuk catatan
   ini memakai kode dan data yang dianonimkan; percobaan itu
   bukan bagian dari tugas aslinya. Titik outlet yang dipakai
   adalah titik umum di Surabaya, bukan lokasi usahanya.

   Data suhu: arsip cuaca Open-Meteo.com (CC BY 4.0).

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Georeferensi, GPS & Citra Satelit (NDVI)
   - Kesesuaian Lahan: Overlay Berbobot & AHP
   ============================================================ */

TOPICS.push({
  id: 'sig-koordinat',
  judul: 'Sistem Koordinat, Proyeksi & Jarak',
  kategori: 'sig',
  tag: ['SIG', 'sistem koordinat', 'proyeksi peta', 'datum WGS84', 'UTM', 'haversine', 'mercator'],
  ringkas: 'Bagaimana satu titik di bumi menjadi sepasang angka, kenapa peta datar selalu berbohong tentang sesuatu, dan rumus jarak mana yang dipakai.',

  fungsi: `**Menyatakan lokasi dengan jelas dan menghitung jarak atau luas tanpa salah satuan.**

Terpakai di:

- **Aplikasi antar jemput** — jarak menentukan ongkos
- **Survei dan pembangunan** — koordinat dalam meter
- **Menggabungkan data dari dua sumber** — sistem koordinatnya harus sama
- **Membaca peta dunia** — kenapa Greenland tampak sebesar Afrika`,

  feynman: {
    inti: `Kupas jeruk, lalu coba ratakan kulitnya di meja. Tidak bisa. Selalu ada yang **sobek atau tertarik**. Bumi juga begitu: tidak ada peta datar yang benar dalam segala hal.

Jadi pembuat peta memilih mau berbohong tentang apa. Ada yang menjaga bentuk tetapi mengorbankan ukuran. Ada yang menjaga ukuran tetapi bentuknya gepeng.

Kalau tidak mau berbohong, jangan diratakan. Sebut saja letaknya di kulit jeruk: sekian derajat ke atas atau ke bawah, sekian derajat ke samping. Itulah lintang dan bujur. Tetapi ingat, derajat **bukan meter**. Satu derajat ke samping di khatulistiwa jauh lebih panjang daripada di dekat kutub.`,
    istilah: [
      { awam: 'model bentuk bumi yang dijadikan acuan', teknis: 'datum (misalnya WGS84)' },
      { awam: 'cara meratakan bumi menjadi peta datar', teknis: 'proyeksi' },
      { awam: 'sistem koordinat meter, bumi dibagi 60 zona', teknis: 'UTM' },
      { awam: 'rumus jarak di permukaan bola', teknis: 'haversine' },
      { awam: 'kode angka untuk setiap sistem koordinat', teknis: 'kode EPSG' }
    ],
    uji: [
      'Kenapa selisih derajat tidak boleh langsung dianggap jarak?',
      'Kenapa Mercator cocok untuk navigasi tetapi buruk untuk membandingkan luas?',
      'Kapan rumus bola sudah cukup, dan kapan perlu elipsoid?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih sistem koordinat, menghitung jarak dengan benar, dan mengenali lintang-bujur yang tertukar.',
    alat: ['Python', 'Beberapa koordinat kota', 'QGIS untuk praktik'],
    langkah: [
      { judul: 'Cari tahu sistem koordinatnya',
        isi: `Setiap data harus punya kode EPSG. Kalau tidak ada, tanyakan, jangan menebak.` },
      { judul: 'Simpan dalam WGS84',
        isi: `Lintang dan bujur, EPSG:4326, supaya mudah ditukar.` },
      { judul: 'Hitung dalam meter',
        isi: `Proyeksikan ke UTM setempat, atau pakai rumus jarak di bola.` },
      { judul: 'Periksa urutannya',
        isi: `Untuk Indonesia, lintang antara −11 dan 6, bujur antara 95 dan 141.` },
      { judul: 'Tampilkan dengan proyeksi yang sesuai',
        isi: `Peta luas butuh proyeksi yang menjaga luas.` }
    ],
    cek: [
      'Sistem koordinat setiap data diketahui',
      'Tidak ada jarak yang dihitung dari derajat mentah',
      'Titiknya jatuh di negara yang benar',
      'Jumlah angka di belakang koma masuk akal'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — satu kota, tiga cara menulis letaknya',

  konsep: `
**Bola, elipsoid, dan datum**

Bumi sedikit gepeng: jari-jarinya 6.378 km di khatulistiwa dan 6.357 km di kutub. Elipsoid menggambarkan gepengnya, dan datum menentukan bagaimana elipsoid itu ditempelkan ke bumi. Angka lintang-bujur yang sama dengan datum berbeda bisa meleset ratusan meter.

**Yang dikorbankan proyeksi**

| Menjaga | Contoh | Cocok untuk |
|---|---|---|
| sudut (konformal) | Mercator, UTM | navigasi, survei |
| luas | Albers, Mollweide | peta sebaran |
| jarak dari satu titik | azimuthal ekuidistan | jangkauan |

**UTM**

Bumi dibagi 60 zona selebar 6 derajat. Di setiap zona, letak dinyatakan dalam meter, dan garis tengahnya diberi angka 500.000 supaya tidak ada nilai negatif. Indonesia berada di zona 46 sampai 54. Dua titik di zona berbeda **tidak boleh** dikurangkan langsung.

**Rumus jarak**

- **Pythagoras di UTM** — cukup untuk satu kota
- **Haversine** — bumi dianggap bola, meleset sampai sekitar 0,5%
- **Vincenty atau Karney** — di elipsoid, teliti sampai milimeter

**Urutan lintang dan bujur**

Orang biasa menulis lintang dulu. GeoJSON menulis **bujur dulu**, karena bujur adalah sumbu x. Leaflet memakai lintang dulu. Ini sumber kesalahan paling sering di peta web.

**Kode EPSG yang perlu dihafal**

Setiap sistem koordinat punya nomor, supaya tidak ada yang menebak:

| Kode | Nama | Satuan | Dipakai untuk |
|---|---|---|---|
| EPSG:4326 | WGS 84 | derajat | GPS, GeoJSON |
| EPSG:3857 | Web Mercator | meter, tetapi tidak sesuai jarak asli | ubin peta web |
| EPSG:32748 | WGS 84 / UTM 48S | meter | mengukur di sekitar Jakarta |

Datum resmi Indonesia adalah **SRGI2013**. Untuk peta tugas kuliah, bedanya dengan WGS 84 kecil. Untuk pengukuran tanah yang teliti, bedanya penting.

Jangan mengukur jarak atau luas di EPSG:3857. Ubah dulu ke UTM.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`h = math.sin(a / 2) ** 2 + math.cos(rad(p[0])) * math.cos(
    rad(q[0])) * math.sin(b / 2) ** 2
return 2 * R * math.asin(math.sqrt(h))      # haversine, R = 6371 km`,
      penjelasan: `
**Bagian 1**: haversine meleset −0,10% sampai +0,28% dari hitungan elipsoid. Untuk Jakarta-Medan itu 4 km dari 1.414 km.

**Bagian 2**: satu derajat ke timur 111,2 km di khatulistiwa, tetapi hanya 55,6 km di lintang 60. Di lintang Pulau Jawa bedanya kecil, sehingga kesalahannya mudah tidak terlihat.

**Bagian 3**: lima angka di belakang koma sudah berarti setengah meter. Menulis sepuluh angka tidak membuat GPS lebih teliti.

**Bagian 4**: koordinat Surabaya yang tertukar langsung ketahuan karena lintang tidak mungkin 112. Paris yang tertukar tetap sah, tetapi meleset 6.794 km.

**Bagian 5**: Mercator membesarkan daerah di lintang 72 menjadi 10,5 kali. Greenland aslinya tiga kali Kalimantan, tetapi di peta tampak tiga puluh kali.

**Bagian 6**: di UTM, Pythagoras menghasilkan 1.563,0 m, dibanding 1.562,9 m di elipsoid.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Koordinat bumi: jarak di bola dan elipsoid,
# proyeksi Mercator, dan zona UTM.
# ============================================
import math

rad = math.radians
KOTA = {"Jakarta": (-6.2088, 106.8456), "Surabaya": (-7.2575, 112.7521),
        "Medan": (3.5952, 98.6722), "Jayapura": (-2.5337, 140.7181)}


def haversine(p, q, R=6371.0):
    a, b = rad(q[0] - p[0]), rad(q[1] - p[1])
    h = math.sin(a / 2) ** 2 + math.cos(rad(p[0])) * math.cos(
        rad(q[0])) * math.sin(b / 2) ** 2
    return 2 * R * math.asin(math.sqrt(h))


def vincenty(p, q):
    """Jarak di elipsoid WGS84 (km)."""
    a, f = 6378.137, 1 / 298.257223563
    b = a * (1 - f)
    U = [math.atan((1 - f) * math.tan(rad(v[0]))) for v in (p, q)]
    (s1, c1), (s2, c2) = [(math.sin(u), math.cos(u)) for u in U]
    L = lam = rad(q[1] - p[1])
    for _ in range(100):
        sl, cl = math.sin(lam), math.cos(lam)
        ss = math.hypot(c2 * sl, c1 * s2 - s1 * c2 * cl)
        cs = s1 * s2 + c1 * c2 * cl
        sg = math.atan2(ss, cs)
        sa = c1 * c2 * sl / ss
        ca = 1 - sa * sa
        cm = cs - 2 * s1 * s2 / ca if ca else 0
        C = f / 16 * ca * (4 + f * (4 - 3 * ca))
        lama, lam = lam, L + (1 - C) * f * sa * (
            sg + C * ss * (cm + C * cs * (2 * cm * cm - 1)))
        if abs(lam - lama) < 1e-12:
            break
    u = ca * (a * a - b * b) / (b * b)
    A = 1 + u / 16384 * (4096 + u * (-768 + u * (320 - 175 * u)))
    B = u / 1024 * (256 + u * (-128 + u * (74 - 47 * u)))
    d = B * ss * (cm + B / 4 * (cs * (2 * cm * cm - 1) - B / 6 * cm * (
        4 * ss * ss - 3) * (4 * cm * cm - 3)))
    return b * A * (sg - d)


print("1) Jarak dari Jakarta (km)")
for n in ("Surabaya", "Medan", "Jayapura"):
    h, v = (f(KOTA["Jakarta"], KOTA[n]) for f in (haversine, vincenty))
    print(f"   {n:<9} bola {h:8.2f} | elipsoid {v:8.2f} | beda"
          f" {(h / v - 1):+.2%}")

print("\n2) Panjang satu derajat (km)")
for l in (0, 7, 45, 60):
    print(f"   lintang {l:2}: ke utara {haversine((l, 0), (l + 1, 0)):6.1f},"
          f" ke timur {haversine((l, 0), (l, 1)):6.1f}")

print("\n3) Angka di belakang koma")
for d in (1, 3, 5, 7):
    print(f"   {d} angka: +- {111320 * .5 * 10 ** -d:10.4f} m")

print("\n4) Lintang dan bujur tertukar")
x, y = KOTA["Surabaya"]
print(f"   Surabaya menjadi ({y}, {x}): lintang di luar -90..90 ->",
      not -90 <= y <= 90)
print("   di Eropa, (48.86, 2.35) tertukar tetap sah, tetapi meleset"
      f" {haversine((48.86, 2.35), (2.35, 48.86)):.0f} km")

print("\n5) Mercator membesarkan daerah jauh dari khatulistiwa")
for n, l, luas in (("Kalimantan", 0, 743), ("Jawa", 7, 129),
                   ("Greenland", 72, 2166)):
    k = 1 / math.cos(rad(l)) ** 2
    print(f"   {n:<11} {luas:5} ribu km2, tampak {luas * k:7.0f}"
          f" ({k:.1f} x)")


def utm(lat, lon):
    """Lintang-bujur ke zona dan meter (deret Snyder)."""
    a, e = 6378137.0, .00669437999
    z = int((lon + 180) // 6) + 1
    p, l = rad(lat), rad(lon - (z * 6 - 183))
    N = a / math.sqrt(1 - e * math.sin(p) ** 2)
    e2 = e / (1 - e)
    T, C, A = (math.tan(p) ** 2, e2 * math.cos(p) ** 2,
               math.cos(p) * l)
    M = a * ((1 - e / 4 - 3 * e * e / 64) * p
             - (3 * e / 8 + 3 * e * e / 32) * math.sin(2 * p)
             + 15 * e * e / 256 * math.sin(4 * p))
    x = .9996 * N * (A + (1 - T + C) * A ** 3 / 6) + 500000
    y = .9996 * (M + N * math.tan(p) * (
        A * A / 2 + (5 - T + 9 * C) * A ** 4 / 24))
    return f"{z}{'S' if lat < 0 else 'N'}", x, y + (1e7 if lat < 0 else 0)


print("\n6) UTM: koordinat dalam meter")
a, b = (-7.2575, 112.7521), (-7.2675, 112.7621)
(za, xa, ya), (zb, xb, yb) = utm(*a), utm(*b)
print(f"   zona {za}, x {xa:.0f}, y {ya:.0f}")
print(f"   Pythagoras di UTM {math.hypot(xa - xb, ya - yb):.1f} m,"
      f" elipsoid {vincenty(a, b) * 1000:.1f} m")
for n in ("Medan", "Jakarta", "Surabaya", "Jayapura"):
    print(f"   {n:<9} zona {utm(*KOTA[n])[0]}", end="")
print()`
  },

  output: `1) Jarak dari Jakarta (km)
   Surabaya  bola   662.57 | elipsoid   663.21 | beda -0.10%
   Medan     bola  1418.44 | elipsoid  1414.45 | beda +0.28%
   Jayapura  bola  3776.68 | elipsoid  3780.69 | beda -0.11%

2) Panjang satu derajat (km)
   lintang  0: ke utara  111.2, ke timur  111.2
   lintang  7: ke utara  111.2, ke timur  110.4
   lintang 45: ke utara  111.2, ke timur   78.6
   lintang 60: ke utara  111.2, ke timur   55.6

3) Angka di belakang koma
   1 angka: +-  5566.0000 m
   3 angka: +-    55.6600 m
   5 angka: +-     0.5566 m
   7 angka: +-     0.0056 m

4) Lintang dan bujur tertukar
   Surabaya menjadi (112.7521, -7.2575): lintang di luar -90..90 -> True
   di Eropa, (48.86, 2.35) tertukar tetap sah, tetapi meleset 6794 km

5) Mercator membesarkan daerah jauh dari khatulistiwa
   Kalimantan    743 ribu km2, tampak     743 (1.0 x)
   Jawa          129 ribu km2, tampak     131 (1.0 x)
   Greenland    2166 ribu km2, tampak   22683 (10.5 x)

6) UTM: koordinat dalam meter
   zona 49S, x 693443, y 9197412
   Pythagoras di UTM 1563.0 m, elipsoid 1562.9 m
   Medan     zona 47N   Jakarta   zona 48S   Surabaya  zona 49S   Jayapura  zona 54S`,

  proyek: [
    {
      nama: 'Ongkos antar dari rumus haversine (proyek Manajemen Proyek Informatika)',
      isi: `Aplikasi laundry kelompokku menghitung ongkos dari jarak haversine: gratis sampai 3 km, lalu Rp2.000 untuk setiap km berikutnya, dibulatkan ke atas. Apakah haversine cukup teliti untuk itu?

Untuk catatan ini kubuat 50.000 titik acak dalam radius 10 km dari titik di Surabaya, dan kubandingkan dengan hitungan elipsoid:

| Rumus | Meleset paling jauh | Ongkos berbeda |
|---|---|---|
| haversine | 54 m | 1,6% pelanggan |
| datar, dengan koreksi lintang | 54 m | 1,6% pelanggan |
| datar, dari derajat mentah | 69 m | 4,1% pelanggan |

Ada dua hal yang mengejutkanku. Pertama, untuk jarak sependek ini rumus datar sama baiknya dengan haversine. Kedua, 1,6% itu bukan salah rumusnya, melainkan **ongkosnya yang bertangga**: selisih 54 meter tidak berarti apa-apa, kecuali kalau kebetulan melewati batas kilometer, lalu ongkosnya melompat Rp2.000.

Rumusnya sendiri juga tidak punya batas atas. Titik di Jayapura untuk outlet di Jakarta menghasilkan ongkos **Rp7,5 juta**, bukan penolakan. Di kode yang kubaca, yang diperiksa hanya jarak terdekat (50 meter, untuk mencegah pin yang belum digeser). Batas jangkauan sebaiknya ikut diperiksa di server.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menghitung jarak dengan Pythagoras dari derajat.',
      kenapa: 'Satu derajat ke timur tidak sama dengan satu derajat ke utara.',
      benar: 'Pakai haversine atau proyeksikan dulu.'
    },
    {
      salah: 'Menggabungkan data tanpa memeriksa datumnya.',
      kenapa: 'Bergeser puluhan sampai ratusan meter tanpa galat.',
      benar: 'Samakan kode EPSG-nya dulu.'
    },
    {
      salah: 'Menukar lintang dan bujur saat mengirim GeoJSON.',
      kenapa: 'Titiknya pindah ke lautan atau benua lain.',
      benar: 'Periksa rentangnya sebelum disimpan.'
    },
    {
      salah: 'Membandingkan luas di peta web biasa.',
      kenapa: 'Peta web memakai Mercator.',
      benar: 'Hitung luas di proyeksi yang menjaga luas.'
    }
  ],

  analogi: `Bayangkan memberi petunjuk di **gedung tinggi berbentuk kerucut**.

"Sepuluh langkah ke kanan" di lantai dasar hanya menggeser sedikit. Di dekat puncak, sepuluh langkah sudah mengelilingi gedungnya. Derajat bujur seperti itu: sama angkanya, berbeda jauhnya. Orang yang bekerja di satu lantai saja boleh memakai **penggaris biasa**. Itulah UTM: setiap zona cukup sempit untuk dianggap datar.`,

  latihan: [
    'Hitung jarak dua tempat yang kamu kenal dengan haversine, lalu bandingkan dengan peta daring.',
    'Tulis pemeriksa yang menolak koordinat di luar Indonesia dan menyarankan kalau tertukar.',
    'Tentukan zona UTM untuk Bandung dan Makassar.',
    'Kenapa titik di bujur 107,99 dan 108,01 tidak boleh dikurangkan koordinat UTM-nya?'
  ],
  kunci: [
    {
      petunjuk: 'Salin lintang dan bujurnya dari peta daring, lalu perhatikan jari-jari bumi yang dipakai rumusmu.',
      jawab: 'Contoh: Candi Borobudur (−7,6079; 110,2038) dan Candi Prambanan (−7,7520; 110,4915).',
      bahasa: 'python',
      kode: `import math
def haversine(p, q, R=6371.0): a, b, c, d = map(math.radians, (*p, *q)); h = math.sin((c - a) / 2) ** 2 + math.cos(a) * math.cos(c) * math.sin((d - b) / 2) ** 2; return 2 * R * math.asin(math.sqrt(h))
BOROBUDUR, PRAMBANAN = (-7.6079, 110.2038), (-7.7520, 110.4915)
for nama, R in (("rata-rata bumi, 6371,0", 6371.0), ("khatulistiwa, 6378,137", 6378.137)): print(f"jari-jari {nama}: {haversine(BOROBUDUR, PRAMBANAN, R):.2f} km")
print(f"lintang dan bujur tertukar: {haversine(BOROBUDUR[::-1], PRAMBANAN[::-1]):.2f} km")`,
      keluaran: `jari-jari rata-rata bumi, 6371,0: 35.52 km
jari-jari khatulistiwa, 6378,137: 35.56 km
lintang dan bujur tertukar: 32.47 km`,
      catatan: `**Selisih sepersepuluh persen dengan peta daring itu wajar.** Sebagian peta memakai jari-jari 6.371 km, sebagian 6.378 km, dan yang lebih teliti memakai elipsoid.

**Kalau selisihnya jauh lebih besar,** periksa berurutan:

1. Apakah yang ditampilkan peta itu jarak **garis lurus**, bukan jarak lewat jalan?
2. Apakah lintang dan bujurnya tertukar? Baris terakhir menunjukkan hasilnya tetap tampak wajar, tetapi salah
3. Apakah sudutnya sudah diubah ke radian?`
    },
    {
      petunjuk: 'Batas kasarnya: lintang −11 sampai 6, bujur 95 sampai 141. Setelah ditolak, coba tukar keduanya.',
      bahasa: 'python',
      kode: `def periksa(lat, lon):
    di = lambda a, b: -11.1 <= a <= 6.2 and 94.9 <= b <= 141.1
    if not all(isinstance(v, (int, float)) and v == v for v in (lat, lon)): return "TOLAK: bukan angka"
    if di(lat, lon): return "terima"
    if di(lon, lat): return f"TOLAK: sepertinya tertukar, maksudmu ({lon}, {lat})?"
    if di(-lat, lon): return f"TOLAK: tanda minusnya hilang? maksudmu ({-lat}, {lon})?"
    if (lat, lon) == (0, 0): return "TOLAK: (0, 0) biasanya berarti lokasinya gagal dibaca"
    return "TOLAK: di luar Indonesia"
for p in ((-7.2575, 112.7521), (112.7521, -7.2575), (7.2575, 112.7521), (0, 0), (48.86, 2.35), (float("nan"), 110), (1.35, 103.82)): print(f"{str(p):<22}", periksa(*p))`,
      keluaran: `(-7.2575, 112.7521)    terima
(112.7521, -7.2575)    TOLAK: sepertinya tertukar, maksudmu (-7.2575, 112.7521)?
(7.2575, 112.7521)     TOLAK: tanda minusnya hilang? maksudmu (-7.2575, 112.7521)?
(0, 0)                 TOLAK: (0, 0) biasanya berarti lokasinya gagal dibaca
(48.86, 2.35)          TOLAK: di luar Indonesia
(nan, 110)             TOLAK: bukan angka
(1.35, 103.82)         terima`,
      catatan: `**Sarankan, jangan diam-diam menukar.** Kalau program memperbaikinya sendiri, kesalahannya tidak pernah ketahuan, dan sumbernya terus mengirim data yang salah.

**Baris terakhir adalah Singapura, dan ia lolos.** Batas berbentuk kotak memang kasar: di dalamnya ada juga Timor Leste dan sebagian Malaysia. Kalau harus tepat, periksa dengan poligon batas negara.

**(0, 0) perlu perhatian khusus.** Titik itu ada di laut dekat Afrika, dan sering muncul karena nilai bawaan yang tidak pernah diisi.`
    },
    {
      petunjuk: 'Zona = lantai((bujur + 180) / 6) + 1. Hurufnya mengikuti belahan bumi.',
      jawab: `- **Bandung** (107,61° BT): (107,61 + 180) / 6 = 47,9 → 47 + 1 = **48S**
- **Makassar** (119,43° BT): (119,43 + 180) / 6 = 49,9 → 49 + 1 = **50S**`,
      bahasa: 'python',
      kode: `zona = lambda lat, lon: f"{int((lon + 180) // 6) + 1}{'S' if lat < 0 else 'N'}"
for n, p in (("Bandung", (-6.92, 107.61)), ("Makassar", (-5.15, 119.43)), ("Pontianak", (-0.03, 109.34)), ("Manado", (1.49, 124.84))):
    z = zona(*p); t = int(z[:-1]) * 6 - 183; print(f"{n:<10} zona {z}, bujur {t - 3} sampai {t + 3}, garis tengahnya {t} | kode EPSG:{(32700 if z[-1] == 'S' else 32600) + int(z[:-1])}")`,
      keluaran: `Bandung    zona 48S, bujur 102 sampai 108, garis tengahnya 105 | kode EPSG:32748
Makassar   zona 50S, bujur 114 sampai 120, garis tengahnya 117 | kode EPSG:32750
Pontianak  zona 49S, bujur 108 sampai 114, garis tengahnya 111 | kode EPSG:32749
Manado     zona 51N, bujur 120 sampai 126, garis tengahnya 123 | kode EPSG:32651`,
      catatan: `**"S" di sini berarti selatan (south),** bukan huruf pita lintang. Dalam sistem pita, Bandung berada di 48M, dan kedua cara tulis itu sering tertukar.

**Kode EPSG-nya mudah diingat:** 327 ditambah nomor zona untuk selatan, 326 ditambah nomor zona untuk utara.`
    },
    {
      petunjuk: 'Ada garis batas di antara keduanya. Berapa nilai x masing-masing?',
      jawab: '**Karena keduanya berada di zona yang berbeda.** Bujur 108 adalah batas antara zona 48 dan 49. Setiap zona punya titik nol sendiri: 500.000 meter diletakkan di garis tengahnya masing-masing (105° dan 111°).',
      bahasa: 'python',
      kode: `import math
def utm(lat, lon, z=None):
    z = z or int((lon + 180) // 6) + 1; a, e = 6378137.0, .00669437999; p, l = math.radians(lat), math.radians(lon - (z * 6 - 183)); N = a / math.sqrt(1 - e * math.sin(p) ** 2); e2 = e / (1 - e)
    T, C, A = math.tan(p) ** 2, e2 * math.cos(p) ** 2, math.cos(p) * l; M = a * ((1 - e / 4 - 3 * e * e / 64) * p - (3 * e / 8 + 3 * e * e / 32) * math.sin(2 * p) + 15 * e * e / 256 * math.sin(4 * p))
    return z, .9996 * N * (A + (1 - T + C) * A ** 3 / 6) + 500000, .9996 * (M + N * math.tan(p) * (A * A / 2 + (5 - T + 9 * C) * A ** 4 / 24)) + 1e7
A, B = (-7, 107.99), (-7, 108.01); a, b = utm(*A), utm(*B)
for n, u in (("107,99", a), ("108,01", b)): print(f"bujur {n}: zona {u[0]}, x = {u[1]:,.0f}")
print(f"dikurangkan begitu saja: {abs(a[1] - b[1]) / 1000:.0f} km"); c = utm(*B, z=48); print(f"keduanya dipaksa ke zona 48: {math.hypot(a[1] - c[1], a[2] - c[2]):.0f} m")`,
      keluaran: `bujur 107,99: zona 48, x = 830,395
bujur 108,01: zona 49, x = 169,605
dikurangkan begitu saja: 661 km
keduanya dipaksa ke zona 48: 2212 m`,
      catatan: `**Jarak yang sebenarnya sekitar 2,2 km,** tetapi hasil pengurangannya ratusan kilometer. Angka 830 ribu dan 170 ribu itu diukur dari titik nol yang berbeda.

**Tiga jalan keluarnya:**

- Pakai satu zona untuk semua titik, seperti baris terakhir. Sedikit melewati batas zona masih teliti
- Hitung langsung dari lintang dan bujur dengan haversine
- Untuk wilayah selebar pulau, pakai proyeksi yang memang dibuat untuk itu

**Simpan nomor zona di samping x dan y.** Tanpa nomor itu, koordinat UTM tidak punya arti.`
    }
  ]
});

TOPICS.push({
  id: 'sig-vektor',
  judul: 'Data Vektor: Titik, Garis & Poligon',
  kategori: 'sig',
  tag: ['data vektor', 'GeoJSON', 'point in polygon', 'buffer', 'overlay', 'douglas-peucker', 'topologi'],
  ringkas: 'Menyimpan jalan, rumah, dan batas wilayah sebagai titik, lalu menjawab "di kelurahan mana?" dan "berapa luas yang terjangkau?".',

  fungsi: `**Menyatakan benda di peta dengan bentuk yang tepat dan mengolah hubungan di antaranya.**

Terpakai di:

- **Menentukan wilayah** — alamat ini masuk kecamatan mana?
- **Zona layanan** — dalam radius sekian dari titik ini
- **Tumpang susun** — lahan mana yang masuk daerah rawan banjir?
- **Peta yang ringan** — garis pantai tanpa jutaan titik`,

  feynman: {
    inti: `Kamu berdiri di dalam labirin pagar dan tidak tahu apakah sedang di dalam atau di luar halaman. Caranya mudah: berjalan lurus ke satu arah dan **hitung berapa kali melompati pagar**.

Sekali? Berarti tadi kamu di dalam. Dua kali? Kamu masuk lalu keluar lagi, jadi tadinya di luar. Ganjil berarti di dalam, genap berarti di luar. Serumit apa pun bentuk pagarnya, aturannya tetap.

Komputer melakukan hal yang sama untuk menjawab "rumah ini di kelurahan mana?". Kelurahannya hanyalah pagar: sederet titik yang disambung.`,
    istilah: [
      { awam: 'titik, garis, dan bidang', teknis: 'data vektor' },
      { awam: 'apakah titik ada di dalam bidang', teknis: 'point in polygon' },
      { awam: 'daerah dalam jarak tertentu dari sebuah benda', teknis: 'penyangga (buffer)' },
      { awam: 'menumpuk dua peta dan mencari irisannya', teknis: 'overlay' },
      { awam: 'batas bersama yang tidak boleh bercelah', teknis: 'topologi' }
    ],
    uji: [
      'Kenapa titik tengah sebuah wilayah bisa berada di luar wilayah itu?',
      'Kenapa arah putar titik poligon mengubah tanda luasnya?',
      'Apa yang rusak kalau dua wilayah bertetangga disederhanakan sendiri-sendiri?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menguji titik di dalam poligon, menghitung luas, menyederhanakan garis, dan memotong dua bidang.',
    alat: ['Python', 'Berkas GeoJSON', 'QGIS atau Shapely untuk praktik'],
    langkah: [
      { judul: 'Pilih bentuknya',
        isi: `Halte: titik. Jalan: garis. Kelurahan: poligon. Tergantung skala dan pertanyaannya.` },
      { judul: 'Pastikan poligonnya sah',
        isi: `Tertutup, tidak memotong dirinya sendiri, lubangnya di dalam.` },
      { judul: 'Saring dengan kotak pembatas',
        isi: `Hitungan yang mahal hanya untuk yang kotaknya bersinggungan.` },
      { judul: 'Lakukan operasinya dalam meter',
        isi: `Penyangga 500 tidak berarti apa-apa dalam derajat.` },
      { judul: 'Periksa jumlahnya',
        isi: `Luas semua potongan harus sama dengan luas asalnya.` }
    ],
    cek: [
      'Poligon tertutup dan sah',
      'Lubang diperhitungkan',
      'Satuan jaraknya meter, bukan derajat',
      'Batas bersama tetap berimpit setelah disederhanakan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kelurahan berbentuk L',

  konsep: `
**Bentuk dan atributnya**

Setiap benda punya geometri dan tabel atribut: poligon kelurahan dengan nama dan jumlah penduduknya. GeoJSON menyimpannya sebagai teks, Shapefile sebagai beberapa berkas sekaligus, dan GeoPackage sebagai satu berkas SQLite.

**Titik di tepi**

Aturan ganjil-genap bisa menjawab apa saja untuk titik yang tepat di garis batas. Kalau dua kelurahan berbagi batas, tentukan aturannya supaya titik itu tidak masuk keduanya atau tidak satu pun.

**Operasi yang sering dipakai**

| Operasi | Pertanyaan |
|---|---|
| penyangga | apa yang ada dalam 500 m dari sungai? |
| irisan | bagian mana yang masuk keduanya? |
| gabungan | kecamatan dari beberapa kelurahan |
| selisih | lahan di luar kawasan lindung |
| gabung spasial | setiap rumah, di kelurahan mana? |

**Menyederhanakan garis**

Douglas-Peucker menarik garis dari ujung ke ujung, mencari titik yang paling jauh, lalu membelah di sana. Titik yang lebih dekat dari toleransi dibuang. Panjang garisnya selalu berkurang, karena likunya hilang.

**Membagi menurut luas**

Kalau zona hanya memuat 23% kelurahan, penduduknya sering ditaksir 23% juga. Itu mengandaikan orang tersebar rata, yang jarang benar. Memakai data bangunan memberi taksiran lebih baik.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for (a, b), (c, d) in zip(P, P[1:] + P[:1]):
    if (b > y) != (d > y) and x < a + (y - b) * (c - a) / (d - b):
        h = not h            # satu pagar dilewati`,
      penjelasan: `
**Bagian 1**: luas kelurahan berbentuk L adalah 20, atau −20 kalau titiknya disusun terbalik. Titik tengah kotaknya, (3, 3), **berada di luar** kelurahan. Label nama yang ditaruh di sana akan jatuh di wilayah tetangga. Seratus ribu titik acak memberi 19,95, jadi rumus dan pengujinya cocok.

**Bagian 2**: danau di tengah ditangani dengan "di dalam batas luar dan tidak di dalam lubang".

**Bagian 3**: dengan toleransi 2, sungai 2.001 titik menjadi 47 titik, dan panjangnya berkurang 2,5%. Penyimpangannya selalu di bawah toleransi.

**Bagian 4**: lingkaran berjari-jari 2 dari pusat (3, 3) menutup 23% kelurahan.

**Bagian 5**: 229 dari 1.000 jiwa, dengan catatan penduduknya tersebar rata.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Data vektor: titik di dalam poligon, luas,
# penyederhanaan garis, dan irisan.
# ============================================
import math
import random


def di_dalam(p, P):
    """Tarik garis ke kanan; ganjil berarti di dalam."""
    x, y = p
    h = False
    for (a, b), (c, d) in zip(P, P[1:] + P[:1]):
        if (b > y) != (d > y) and x < a + (y - b) * (c - a) / (d - b):
            h = not h
    return h


def luas(P):
    """Rumus tali sepatu; tandanya menunjukkan arah putar."""
    return sum(a * d - c * b for (a, b), (c, d)
               in zip(P, P[1:] + P[:1])) / 2


L = [(0, 0), (6, 0), (6, 2), (2, 2), (2, 6), (0, 6)]
print("1) Kelurahan berbentuk L")
print("   luas:", luas(L), "| arah terbalik:", luas(L[::-1]))
print("   titik tengah kotaknya (3, 3) di dalam?", di_dalam((3, 3), L))
r = random.Random(1)
n = sum(di_dalam((r.uniform(0, 6), r.uniform(0, 6)), L)
        for _ in range(100000))
print(f"   luas dari 100.000 titik acak: {n / 100000 * 36:.2f}")

print("\n2) Poligon berlubang: danau di tengah")
luar, danau = [(0, 0), (10, 0), (10, 10), (0, 10)], [(4, 4), (6, 4),
                                                    (6, 6), (4, 6)]
darat = lambda p: di_dalam(p, luar) and not di_dalam(p, danau)
print("   (5, 5) darat?", darat((5, 5)), "| (2, 5) darat?", darat((2, 5)))
print("   luas darat:", luas(luar) - luas(danau))


def ke_garis(p, a, b):
    """Jarak titik ke ruas garis."""
    dx, dy = b[0] - a[0], b[1] - a[1]
    t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy
                                                     or 1)
    t = min(1, max(0, t))
    return math.dist(p, (a[0] + t * dx, a[1] + t * dy))


def sederhanakan(G, e):
    """Douglas-Peucker."""
    if len(G) < 3:
        return G
    j, i = max((ke_garis(p, G[0], G[-1]), i)
               for i, p in enumerate(G[1:-1], 1))
    if j <= e:
        return [G[0], G[-1]]
    return sederhanakan(G[:i + 1], e)[:-1] + sederhanakan(G[i:], e)


x = y = 0
sungai = []
for i in range(2001):
    sungai.append((x, y))
    x += 1
    y += math.cos(i / 90) * .8 + r.gauss(0, .3)
panjang = lambda G: sum(map(math.dist, G, G[1:]))
print("\n3) Menyederhanakan sungai 2.001 titik")
for e in (.5, 2, 10, 50):
    S = sederhanakan(sungai, e)
    m = max(min(ke_garis(p, a, b) for a, b in zip(S, S[1:]))
            for p in sungai[::10])
    print(f"   toleransi {e:4}: {len(S):4} titik, panjang"
          f" {panjang(S):6.0f} (asli {panjang(sungai):.0f}),"
          f" meleset {m:.1f}")


def potong(P, Q):
    """Irisan P dengan poligon cembung Q (Sutherland-Hodgman)."""
    for (a, b), (c, d) in zip(Q, Q[1:] + Q[:1]):
        kiri = lambda p: (c - a) * (p[1] - b) - (d - b) * (p[0] - a)
        H = []
        for p, q in zip(P[-1:] + P[:-1], P):
            u, v = kiri(p), kiri(q)
            if (u >= 0) != (v >= 0):
                t = u / (u - v)
                H.append((p[0] + t * (q[0] - p[0]),
                          p[1] + t * (q[1] - p[1])))
            if v >= 0:
                H.append(q)
        P = H
    return P


lingkar = [(3 + 2 * math.cos(2 * math.pi * i / 64),
            3 + 2 * math.sin(2 * math.pi * i / 64)) for i in range(64)]
I = potong(L, lingkar)
print("\n4) Berapa bagian kelurahan yang berjarak 2 dari (3, 3)?")
print(f"   penyangga {luas(lingkar):.2f}, irisannya {luas(I):.2f}"
      f" = {luas(I) / luas(L):.0%} dari kelurahan")

print("\n5) Membagi penduduk menurut luas irisan")
print(f"   1.000 jiwa x {luas(I) / luas(L):.3f} ="
      f" {1000 * luas(I) / luas(L):.0f} jiwa (kalau tersebar rata)")`
  },

  output: `1) Kelurahan berbentuk L
   luas: 20.0 | arah terbalik: -20.0
   titik tengah kotaknya (3, 3) di dalam? False
   luas dari 100.000 titik acak: 19.95

2) Poligon berlubang: danau di tengah
   (5, 5) darat? False | (2, 5) darat? True
   luas darat: 96.0

3) Menyederhanakan sungai 2.001 titik
   toleransi  0.5:  313 titik, panjang   2337 (asli 2369), meleset 0.5
   toleransi    2:   47 titik, panjang   2310 (asli 2369), meleset 1.7
   toleransi   10:   23 titik, panjang   2299 (asli 2369), meleset 7.6
   toleransi   50:    9 titik, panjang   2261 (asli 2369), meleset 27.2

4) Berapa bagian kelurahan yang berjarak 2 dari (3, 3)?
   penyangga 12.55, irisannya 4.59 = 23% dari kelurahan

5) Membagi penduduk menurut luas irisan
   1.000 jiwa x 0.229 = 229 jiwa (kalau tersebar rata)`,

  proyek: [
    {
      nama: 'Berapa luas daerah yang gratis ongkir? (proyek Manajemen Proyek Informatika)',
      isi: `Aturan ongkos di aplikasi laundry kelompokku membentuk **cincin** di peta: gratis sampai 3 km, lalu satu cincin untuk setiap kilometer. Untuk catatan ini kuhitung bagian luasnya dalam radius 10 km, dengan 50.000 titik acak:

| Jarak | Ongkos | Bagian luas |
|---|---|---|
| 0–3 km | gratis | 9,3% |
| 3–4 km | Rp2.000 | 6,9% |
| 6–7 km | Rp8.000 | 12,9% |
| 9–10 km | Rp14.000 | **18,9%** |

Lingkaran gratisnya terasa luas saat dibayangkan, tetapi luasnya hanya 3² / 10² = 9% dari jangkauan 10 km. Cincin terluar, yang paling mahal dan paling jauh, justru dua kali lebih luas.

Itu bukan ramalan pelanggan. Luas bukan penduduk, dan orang biasanya memilih laundry yang dekat. Untuk ramalan sungguhan, cincinnya perlu ditumpuk dengan data penduduk per kelurahan, seperti bagian 4 dan 5 di atas.

Yang bisa langsung dipakai: menggambar cincin itu di peta pemesanan. Pelanggan akan melihat ongkosnya **sebelum** menaruh pin, bukan sesudahnya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membuat penyangga 500 pada data lintang-bujur.',
      kenapa: 'Angka 500 dibaca sebagai derajat.',
      benar: 'Proyeksikan ke meter dulu.'
    },
    {
      salah: 'Menyederhanakan setiap wilayah sendiri-sendiri.',
      kenapa: 'Muncul celah dan tumpang tindih di batas bersama.',
      benar: 'Pakai alat yang menjaga topologi, misalnya TopoJSON.'
    },
    {
      salah: 'Menaruh label di titik tengah kotaknya.',
      kenapa: 'Bisa jatuh di luar wilayahnya.',
      benar: 'Pakai titik yang dijamin di dalam.'
    },
    {
      salah: 'Lupa lubang di dalam poligon.',
      kenapa: 'Danau dihitung sebagai daratan.',
      benar: 'Kurangi luasnya dan periksa kedua batas.'
    }
  ],

  analogi: `Bayangkan membuat **pola baju dari kertas**.

Garis lengkungnya digambar dengan beberapa titik kunci, bukan ribuan. Potongan depan dan belakang harus bertemu pas di jahitan samping; kalau masing-masing dirapikan sendiri-sendiri, jahitannya **tidak ketemu**. Dan kalau ada lubang lengan, kain di situ bukan bagian dari baju, walaupun letaknya di tengah pola.`,

  latihan: [
    'Tulis GeoJSON untuk kelurahan L dan buka di geojson.io. Bagaimana urutan koordinatnya?',
    'Uji titik (2, 2) dan (6, 1) yang berada tepat di sudut dan tepi. Apa jawabannya?',
    'Hitung titik berat kelurahan L. Apakah ia di dalam?',
    'Tambahkan kelurahan kedua yang berbagi batas, lalu sederhanakan keduanya. Apakah batasnya tetap berimpit?'
  ],
  kunci: [
    {
      petunjuk: 'Tempelkan huruf L-nya ke tempat sungguhan, tulis [bujur, lintang], dan tutup cincinnya dengan mengulang titik pertama.',
      bahasa: 'python',
      kode: `import json
L = [(0, 0), (6, 0), (6, 2), (2, 2), (2, 6), (0, 6)]; cincin = [[round(110.40 + x * .01, 2), round(-7.80 + y * .01, 2)] for x, y in L]; cincin.append(cincin[0])
luas = sum(a * d - c * b for (a, b), (c, d) in zip(cincin, cincin[1:])) / 2; assert luas > 0 and cincin[0] == cincin[-1]
print(json.dumps({"type": "Feature", "properties": {"nama": "Kelurahan L", "penduduk": 1000}, "geometry": {"type": "Polygon", "coordinates": [cincin]}}, indent=1).replace("\\n     ", " ").replace("\\n    ]", "]"))`,
      keluaran: `{
 "type": "Feature",
 "properties": {
  "nama": "Kelurahan L",
  "penduduk": 1000
 },
 "geometry": {
  "type": "Polygon",
  "coordinates": [
   [
    [ 110.4, -7.8],
    [ 110.46, -7.8],
    [ 110.46, -7.78],
    [ 110.42, -7.78],
    [ 110.42, -7.74],
    [ 110.4, -7.74],
    [ 110.4, -7.8]
   ]
  ]
 }
}`,
      catatan: `**Urutannya bujur dulu, baru lintang.** Kalau dibalik menjadi [−7,80; 110,40], angka 110 menjadi lintang yang tidak sah.

**Tiga aturan yang sering terlewat:**

- Titik terakhir harus **sama** dengan titik pertama
- \`coordinates\` berisi daftar cincin, jadi kurungnya bersarang tiga. Cincin kedua dan seterusnya adalah lubang
- Cincin luar berputar **berlawanan** arah jarum jam, dan lubangnya searah

**Kalau di geojson.io gambarnya tidak muncul,** perkecil petanya sampai seluruh dunia terlihat. Bentuk yang tersesat biasanya ada di dekat Afrika atau Antartika.`
    },
    {
      petunjuk: 'Jalankan dulu, jangan ditebak. Lalu uji juga titik yang sama dengan arah titik sudut dibalik.',
      bahasa: 'python',
      kode: `def di_dalam(p, P):
    x, y = p; h = False
    for (a, b), (c, d) in zip(P, P[1:] + P[:1]):
        if (b > y) != (d > y) and x < a + (y - b) * (c - a) / (d - b): h = not h
    return h
def di_tepi(p, P): return any((c - a) * (p[1] - b) == (d - b) * (p[0] - a) and min(a, c) <= p[0] <= max(a, c) and min(b, d) <= p[1] <= max(b, d) for (a, b), (c, d) in zip(P, P[1:] + P[:1]))
L = [(0, 0), (6, 0), (6, 2), (2, 2), (2, 6), (0, 6)]
for p in ((2, 2), (6, 1), (0, 1), (3, 0), (3, 2), (1, 1)): print(p, "di dalam?", str(di_dalam(p, L)).ljust(5), "| di garis tepi?", di_tepi(p, L))`,
      keluaran: `(2, 2) di dalam? False | di garis tepi? True
(6, 1) di dalam? False | di garis tepi? True
(0, 1) di dalam? True  | di garis tepi? True
(3, 0) di dalam? True  | di garis tepi? True
(3, 2) di dalam? False | di garis tepi? True
(1, 1) di dalam? True  | di garis tepi? False`,
      catatan: `**Jawabannya "tidak" untuk keduanya, padahal keduanya tepat di garis.** Tetapi titik (0, 1), yang juga tepat di garis, dijawab "ya".

**Aturan ganjil-genap memihak satu sisi:** tepi kiri dan bawah dianggap di dalam, tepi kanan dan atas dianggap di luar. Itu bukan kesalahan. Untuk dua wilayah yang bersebelahan, titik di batasnya jatuh ke **tepat satu** wilayah.

**Kalau kamu butuh jawaban "di garis",** periksa itu dulu dengan fungsi terpisah. Dengan angka pecahan, pakai toleransi, bukan \`==\`.`
    },
    {
      petunjuk: 'Potong L menjadi dua persegi panjang. Rata-ratakan titik tengahnya dengan bobot luasnya.',
      jawab: `- Persegi 6 × 2: luas 12, tengahnya (3, 1)
- Persegi 2 × 4: luas 8, tengahnya (1, 4)
- x = (12 × 3 + 8 × 1) / 20 = **2,2**
- y = (12 × 1 + 8 × 4) / 20 = **2,2**`,
      bahasa: 'python',
      kode: `L = [(0, 0), (6, 0), (6, 2), (2, 2), (2, 6), (0, 6)]; S = [(a * d - c * b, a + c, b + d) for (a, b), (c, d) in zip(L, L[1:] + L[:1])]; A = sum(s for s, *_ in S) / 2; T = tuple(round(sum(s * v[i] for s, *v in S) / (6 * A), 2) for i in (0, 1))
def di_dalam(p, P): return sum((b > p[1]) != (d > p[1]) and p[0] < a + (p[1] - b) * (c - a) / (d - b) for (a, b), (c, d) in zip(P, P[1:] + P[:1])) % 2 == 1
def lebar(y): x = sorted(a + (y - b) * (c - a) / (d - b) for (a, b), (c, d) in zip(L, L[1:] + L[:1]) if (b > y) != (d > y)); return max((q - p, (p + q) / 2, y) for p, q in zip(x[::2], x[1::2]))
print("titik berat", T, "di dalam?", di_dalam(T, L)); w, x, y = max(lebar(i / 10 + .05) for i in range(60)); print(f"titik pengganti ({x:g}, {y:g}) di dalam?", di_dalam((x, y), L))`,
      keluaran: `titik berat (2.2, 2.2) di dalam? False
titik pengganti (3, 1.95) di dalam? True`,
      catatan: `**Titik beratnya berada di luar,** tepat di lekukan L. Untuk bentuk yang melengkung atau berlubang, ini biasa terjadi.

**Akibatnya nyata:** label nama jatuh di kelurahan tetangga, dan "kelurahan mana yang memuat titik ini?" menjawab yang salah.

**Kalau butuh titik yang pasti di dalam,** ambil tengah-tengah dari irisan mendatar yang paling lebar, seperti baris kedua. PostGIS menyediakannya sebagai \`ST_PointOnSurface\`.`
    },
    {
      petunjuk: 'Batas yang sama disimpan dua kali, sekali di setiap poligon. Apakah Douglas-Peucker memulai dari titik yang sama di keduanya?',
      bahasa: 'python',
      kode: `import math, random
def jarak(p, a, b): dx, dy = b[0] - a[0], b[1] - a[1]; t = min(1, max(0, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy or 1))); return math.dist(p, (a[0] + t * dx, a[1] + t * dy))
def dp(G, e):
    if len(G) < 3: return G
    j, i = max((jarak(p, G[0], G[-1]), i) for i, p in enumerate(G[1:-1], 1)); return [G[0], G[-1]] if j <= e else dp(G[:i + 1], e)[:-1] + dp(G[i:], e)
r = random.Random(1); batas = [(10 + 1.5 * math.sin(i / 7) + r.gauss(0, .25), i / 4) for i in range(81)]                 # garis yang dipakai bersama
kiri = [(0, 0)] + batas + [(0, 20)]; kanan = [(20, 20)] + batas[::-1] + [(20, 0)]
luas = lambda P: abs(sum(a * d - c * b for (a, b), (c, d) in zip(P, P[1:] + P[:1]))) / 2; B = set(batas); total = luas(kiri) + luas(kanan)
for e in (.5, 1, 1.5):
    a, b = dp(kiri + kiri[:1], e)[:-1], dp(kanan + kanan[:1], e)[:-1]; g = dp(batas, e); c, d = [(0, 0)] + g + [(0, 20)], [(20, 20)] + g[::-1] + [(20, 0)]
    print(f"toleransi {e:<3}: sendiri-sendiri, titik batas sama {({*a} & B) == ({*b} & B)}, celah/tumpang {luas(a) + luas(b) - total:+.2f} | batasnya dulu: sama {({*c} & B) == ({*d} & B)}, {luas(c) + luas(d) - total:+.2f}")`,
      keluaran: `toleransi 0.5: sendiri-sendiri, titik batas sama False, celah/tumpang -3.03 | batasnya dulu: sama True, +0.00
toleransi 1  : sendiri-sendiri, titik batas sama False, celah/tumpang -2.49 | batasnya dulu: sama True, +0.00
toleransi 1.5: sendiri-sendiri, titik batas sama False, celah/tumpang -2.31 | batasnya dulu: sama True, +0.00`,
      catatan: `**Tidak.** Di ketiga toleransi, titik batasnya berbeda dan luas totalnya berubah (minus berarti ada celah yang tidak dimiliki kelurahan mana pun). Setiap poligon dimulai dari titik yang berbeda, jadi garis batasnya dibelah di tempat yang berbeda, dan titik yang bertahan pun berbeda. Kalau disederhanakan sekali untuk berdua, selisihnya nol.

**Caranya: sederhanakan batasnya, bukan poligonnya.** Simpan setiap garis batas satu kali saja, sederhanakan, lalu susun kembali kedua poligonnya. Itulah gagasan TopoJSON dan fitur topologi di PostGIS.

**Tandanya di peta:** garis putih tipis di antara dua wilayah yang seharusnya bersentuhan.`
    }
  ]
});

TOPICS.push({
  id: 'sig-indeks',
  judul: 'Indeks Spasial: Kisi, R-tree & Geohash',
  kategori: 'sig',
  tag: ['indeks spasial', 'r-tree', 'geohash', 'tetangga terdekat', 'PostGIS', 'kotak pembatas', 'kueri spasial'],
  ringkas: 'Menemukan toko terdekat di antara jutaan titik tanpa menghitung jarak ke semuanya, dan kenapa indeks biasa hanya membantu setengah jalan.',

  fungsi: `**Menjawab "apa yang ada di dekat sini?" dengan cepat walau datanya sangat banyak.**

Terpakai di:

- **Pengemudi terdekat** — dihitung ulang setiap detik
- **Menampilkan peta** — hanya benda di layar yang dimuat
- **Gabung spasial** — sejuta rumah dengan ribuan kelurahan
- **PostGIS, SQLite R*Tree, Elasticsearch** — semuanya punya indeks spasial`,

  feynman: {
    inti: `Kamu mencari warung terdekat. Kamu tidak mengukur jarak ke semua warung di Indonesia. Kamu melihat sekitar, lalu gang sebelah, lalu berhenti begitu yakin tidak ada yang lebih dekat.

Komputer butuh bantuan untuk itu, karena baginya daftar warung hanyalah deretan angka. Mengurutkan menurut lintang membantu separuh: semua yang **seutara** denganmu berkumpul, termasuk yang 2.000 km ke timur.

Jadi titiknya dimasukkan ke **kotak**, kotaknya ke kotak yang lebih besar, dan seterusnya. Kalau kotak besarnya jauh, seluruh isinya dilewati tanpa dilihat.`,
    istilah: [
      { awam: 'kotak terkecil yang memuat sebuah benda', teknis: 'kotak pembatas (MBR)' },
      { awam: 'kotak di dalam kotak di dalam kotak', teknis: 'R-tree' },
      { awam: 'teks pendek, awalannya sama kalau berdekatan', teknis: 'geohash' },
      { awam: 'mencari k benda paling dekat', teknis: 'k-nearest neighbor (kNN)' },
      { awam: 'saring kasar dengan kotak, lalu hitung teliti', teknis: 'filter dan refine' }
    ],
    uji: [
      'Kenapa indeks pada lintang saja tidak cukup?',
      'Kenapa hasil dari kotak pembatas masih harus diperiksa lagi?',
      'Kenapa dua tempat yang bersebelahan bisa punya geohash yang sama sekali berbeda?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih indeks spasial, menulis kueri dua tahap, dan membuktikan hasilnya sama dengan pemeriksaan penuh.',
    alat: ['Python', 'SQLite dengan modul R*Tree', 'PostGIS untuk praktik'],
    langkah: [
      { judul: 'Ukur dulu tanpa indeks',
        isi: `Untuk ribuan titik, memeriksa semuanya mungkin sudah cukup cepat.` },
      { judul: 'Pilih indeksnya',
        isi: `Titik merata: kisi. Bentuk beragam: R-tree. Hanya punya kunci teks: geohash.` },
      { judul: 'Tulis saringan kotaknya',
        isi: `Kotak yang memuat lingkaran pencarian.` },
      { judul: 'Hitung jarak yang teliti',
        isi: `Hanya untuk yang lolos.` },
      { judul: 'Bandingkan dengan pemeriksaan penuh',
        isi: `Pada beberapa ratus kueri acak, hasilnya harus sama persis.` }
    ],
    cek: [
      'Hasilnya sama dengan memeriksa semua',
      'Kueri memakai indeksnya (lihat rencana kueri)',
      'Ada langkah pemeriksaan teliti setelah saringan',
      'Batas dekat garis bujur 180 dipikirkan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dari 20.000 titik menjadi 656 kotak',

  konsep: `
**Kisi**

Bagi peta menjadi petak seukuran. Cepat dan mudah, asalkan ukurannya cocok. Terlalu besar: isinya banyak. Terlalu kecil: petak kosongnya banyak. Data yang mengelompok di kota membuat satu ukuran tidak pas untuk semua tempat.

**R-tree**

Setiap simpul menyimpan kotak yang memuat semua anaknya. Pencarian turun hanya ke kotak yang bersinggungan. Karena kotaknya boleh tumpang tindih, kadang beberapa cabang harus dibuka. Pembangunan sekaligus (STR) mengurutkan menurut x, memotong menjadi pita, lalu mengurutkan menurut y.

**Pohon lain**

- **Quadtree** — setiap kotak dibelah empat kalau terlalu penuh
- **K-d tree** — belah bergantian menurut x dan y; bagus untuk titik

**Tetangga terdekat**

Simpan kotak di antrean menurut jarak terdekatnya. Buka yang paling dekat. Ketika yang keluar adalah titik, bukan kotak, pasti tidak ada yang lebih dekat.

**Geohash**

Belah bujur dan lintang bergantian, dan tulis hasilnya sebagai huruf. Awalan yang sama **menjamin** berdekatan, tetapi kebalikannya tidak: dua titik di kedua sisi garis belah bisa berbeda sejak huruf pertama. Karena itu, selalu cari juga di delapan petak tetangganya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`d, _, (b, isi) = heapq.heappop(A)     # kotak atau titik terdekat
if isinstance(isi, int):
    h.append(isi)                     # titik: pasti yang berikutnya
    continue`,
      penjelasan: `
**Bagian 1**: R-tree memeriksa rata-rata 656 kotak untuk menemukan 407 titik, bukan 20.000. Kisi yang ukurannya pas (200 × 200) sedikit lebih hemat, 591, tetapi kisi yang salah ukuran butuh 1.436. R-tree tidak perlu ditebak ukurannya.

**Bagian 2**: lima terdekat ditemukan dengan 97 kotak, dan sama dengan pemeriksaan penuh di 50 dari 50 percobaan.

**Bagian 3**: Monas dan Istiqlal berbagi awalan "qqgu". Tetapi dua titik yang hanya terpaut 22 meter mendapat geohash "eczbzu" dan "s1b0bh", karena berada di dua sisi bujur nol.

**Bagian 4**: saringan kotak meloloskan 286 titik, dan 207 di antaranya benar-benar di dalam lingkaran. Kalau titiknya merata, perbandingannya mendekati π/4.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Indeks spasial: kisi, geohash, dan R-tree,
# supaya tidak semua titik harus diperiksa.
# ============================================
import heapq
import math
import random

r = random.Random(2)
kota = [(r.random(), r.random()) for _ in range(12)]
T = []
for i in range(20000):
    if i % 4:
        c = r.choice(kota)
        T.append((min(1, max(0, r.gauss(c[0], .02))),
                  min(1, max(0, r.gauss(c[1], .02)))))
    else:
        T.append((r.random(), r.random()))


class RTree:
    """Dibangun sekaligus: urut x, potong, urut y (STR)."""

    def __init__(self, T, muat=16):
        self.periksa = 0
        D = [((x, y, x, y), i) for i, (x, y) in enumerate(T)]
        while len(D) > 1:
            D.sort(key=lambda b: b[0][0] + b[0][2])
            n = math.ceil(math.sqrt(math.ceil(len(D) / muat))) * muat
            N = []
            for a in range(0, len(D), n):
                S = sorted(D[a:a + n], key=lambda b: b[0][1] + b[0][3])
                for i in range(0, len(S), muat):
                    g = S[i:i + muat]
                    N.append(((min(b[0][0] for b in g),
                               min(b[0][1] for b in g),
                               max(b[0][2] for b in g),
                               max(b[0][3] for b in g)), g))
            D = N
        self.akar = D[0]

    def kotak(self, q):
        h, S = [], [self.akar]
        while S:
            b, isi = S.pop()
            self.periksa += 1
            if b[0] > q[2] or b[2] < q[0] or b[1] > q[3] or b[3] < q[1]:
                continue
            if isinstance(isi, int):
                h.append(isi)
            else:
                S += isi
        return h

    def terdekat(self, p, k):
        """Selalu buka kotak yang paling dekat lebih dulu."""
        def j(b):
            return math.hypot(max(b[0] - p[0], 0, p[0] - b[2]),
                              max(b[1] - p[1], 0, p[1] - b[3]))
        A, h, n = [(0, 0, self.akar)], [], 1
        while len(h) < k:
            d, _, (b, isi) = heapq.heappop(A)
            if isinstance(isi, int):
                h.append(isi)
                continue
            for c in isi:
                self.periksa += 1
                heapq.heappush(A, (j(c[0]), n, c))
                n += 1
        return h


pohon = RTree(T)
print("1) Kotak 0,05 x 0,05, rata-rata 200 kueri, 20.000 titik")
Q = [r.choice(T) for _ in range(200)]
kotak = [(x - .025, y - .025, x + .025, y + .025) for x, y in Q]
benar = [sorted(i for i, (x, y) in enumerate(T)
                if a <= x <= c and b <= y <= d) for a, b, c, d in kotak]
print("   periksa semua:", len(T))
ok = all(sorted(pohon.kotak(q)) == b for q, b in zip(kotak, benar))
print(f"   R-tree       : {pohon.periksa / 200:.0f} kotak diperiksa,"
      f" untuk {sum(map(len, benar)) / 200:.0f} hasil, sama: {ok}")
for g in (10, 50, 200):
    K = {}
    for i, (x, y) in enumerate(T):
        K.setdefault((int(x * g), int(y * g)), []).append(i)
    n = 0
    for a, b, c, d in kotak:
        for u in range(math.floor(a * g), math.floor(c * g) + 1):
            for v in range(math.floor(b * g), math.floor(d * g) + 1):
                n += 1 + len(K.get((u, v), ()))
    print(f"   kisi {g:3} x {g:<3}: {n / 200:.0f}")

print("\n2) Lima terdekat")
pohon.periksa = 0
ok = 0
for p in Q[:50]:
    a = pohon.terdekat(p, 5)
    b = heapq.nsmallest(5, range(len(T)), key=lambda i: math.dist(p, T[i]))
    ok += {math.dist(p, T[i]) for i in a} == {math.dist(p, T[i])
                                              for i in b}
print(f"   sama dengan periksa semua: {ok}/50,"
      f" rata-rata {pohon.periksa / 50:.0f} kotak")

HURUF = "0123456789bcdefghjkmnpqrstuvwxyz"


def geohash(lat, lon, n):
    A, B, h, genap = [-90.0, 90.0], [-180.0, 180.0], "", True
    v = 0
    for i in range(n * 5):
        R, x = (B, lon) if genap else (A, lat)
        m = sum(R) / 2
        v = v * 2 + (x >= m)
        R[x < m] = m
        genap = not genap
        if i % 5 == 4:
            h, v = h + HURUF[v], 0
    return h


print("\n3) Geohash: awalan yang sama berarti berdekatan")
for n, p in (("Monas", (-6.17539, 106.82715)),
             ("Istiqlal", (-6.17017, 106.83139)),
             ("Surabaya", (-7.2575, 112.7521))):
    print(f"   {n:<9} {geohash(*p, 8)}")
a, b = (10.0, -.0001), (10.0, .0001)
print("   tetapi dua titik yang terpaut 22 meter:", geohash(*a, 6),
      "dan", geohash(*b, 6))
print("   satu huruf pertama saja mencakup 45 x 45 derajat")

print("\n4) Saringan kotak sebelum rumus jarak")
R, pusat = .03, Q[0]
ada = pohon.kotak((pusat[0] - R, pusat[1] - R, pusat[0] + R, pusat[1] + R))
tepat = [i for i in ada if math.dist(T[i], pusat) <= R]
print(f"   20.000 -> {len(ada)} lolos kotak -> {len(tepat)} di lingkaran"
      f" ({len(tepat) / len(ada):.0%}; pi/4 = {math.pi / 4:.0%})")`
  },

  output: `1) Kotak 0,05 x 0,05, rata-rata 200 kueri, 20.000 titik
   periksa semua: 20000
   R-tree       : 656 kotak diperiksa, untuk 407 hasil, sama: True
   kisi  10 x 10 : 1436
   kisi  50 x 50 : 682
   kisi 200 x 200: 591

2) Lima terdekat
   sama dengan periksa semua: 50/50, rata-rata 97 kotak

3) Geohash: awalan yang sama berarti berdekatan
   Monas     qqguygv1
   Istiqlal  qqguzhb0
   Surabaya  qw8ntwz9
   tetapi dua titik yang terpaut 22 meter: eczbzu dan s1b0bh
   satu huruf pertama saja mencakup 45 x 45 derajat

4) Saringan kotak sebelum rumus jarak
   20.000 -> 286 lolos kotak -> 207 di lingkaran (72%; pi/4 = 79%)`,

  proyek: [
    {
      nama: 'Dua ratus ribu alamat, empat cara mencari (proyek Manajemen Proyek Informatika)',
      isi: `Aplikasi laundry kelompokku hanya membandingkan satu titik dengan satu outlet, jadi tidak butuh indeks spasial. Koordinatnya bahkan tidak disimpan; yang dicatat alamat dan jaraknya. Tetapi bagaimana kalau ada fitur "cari pelanggan di sekitar kurir"? Untuk catatan ini kubuat 200.000 alamat **buatan** di sekitar satu kota, lalu kucari semua yang ada di kotak selebar sekitar 1 km dengan SQLite.

| Cara | Waktu per kueri |
|---|---|
| tanpa indeks | 11,3 ms |
| indeks lintang | 5,2 ms |
| indeks lintang dan bujur | 1,0 ms |
| R-tree | **0,4 ms** |

Indeks lintang hanya mempercepat dua kali. Pita lintang itu berisi 6.133 alamat, padahal yang dicari hanya sekitar 524. Sisanya seutara tetapi terlalu jauh ke timur atau barat.

Ada hasil yang hampir kulewatkan. R-tree menemukan rata-rata 522,9 alamat, bukan 524,0. **Satu alamat hilang** di setiap kueri. Sebabnya: R-tree SQLite menyimpan koordinat dengan ketelitian 32 bit dan membulatkan kotaknya ke luar, jadi titik yang sangat dekat dengan tepi dianggap keluar. Cara yang benar adalah meminta kotak yang **bersinggungan**, lalu memeriksa ulang dengan koordinat aslinya. Kucoba cara itu di 60 kueri, dan semuanya cocok. Persis pola saring lalu teliti di atas.

Kesimpulan untuk proyekku: seandainya fitur itu dibuat, indeks bisa menyusul. Tanpa indeks pun 200.000 alamat selesai dalam 11 milidetik.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menghitung haversine ke semua baris di dalam SQL.',
      kenapa: 'Indeks tidak terpakai karena kolomnya dibungkus rumus.',
      benar: 'Saring dengan kotak dulu, lalu hitung.'
    },
    {
      salah: 'Menganggap isi kotak sama dengan isi lingkaran.',
      kenapa: 'Sudut kotaknya lebih jauh dari jari-jarinya.',
      benar: 'Periksa jarak telitinya.'
    },
    {
      salah: 'Mencari tetangga hanya di petak geohash yang sama.',
      kenapa: 'Yang di seberang garis tidak pernah ditemukan.',
      benar: 'Sertakan delapan petak di sekitarnya.'
    },
    {
      salah: 'Memasang indeks spasial untuk seratus titik.',
      kenapa: 'Kerumitannya tidak terbayar.',
      benar: 'Ukur dulu.'
    }
  ],

  analogi: `Bayangkan mencari buku di **perpustakaan yang pindah gedung**.

Semua buku ada di dalam kardus, kardus di dalam rak, rak di dalam ruangan. Di setiap pintu tertulis rentang isinya. Kamu tidak membuka satu kardus pun di ruangan yang tulisannya tidak cocok. Kadang dua ruangan sama-sama cocok, dan keduanya harus dimasuki. Tetapi dibanding membuka **semua kardus**, itu tetap jauh lebih cepat.`,

  latihan: [
    'Tulis kueri R-tree yang bersinggungan, lalu periksa ulang dengan tabel aslinya. Apakah 524 tercapai?',
    'Ubah banyaknya isi per simpul dari 16 menjadi 4 dan 64. Mana yang paling hemat?',
    'Hitung delapan petak tetangga untuk sebuah geohash.',
    'Buat data yang sangat mengelompok. Kisi atau R-tree yang lebih menderita?'
  ],
  kunci: [
    {
      petunjuk: 'Syaratnya diubah dari "termuat di dalam" menjadi "bersinggungan": batas kanan ≥ kiri kotak, dan batas kiri ≤ kanan kotak.',
      bahasa: 'python',
      kode: `import random, sqlite3
r = random.Random(1); db = sqlite3.connect(":memory:"); db.execute("CREATE TABLE alamat(id INTEGER PRIMARY KEY, lat REAL, lon REAL)"); db.execute("CREATE VIRTUAL TABLE pohon USING rtree(id, a, b, c, d)")
T = [(i, r.gauss(-7.25, .03), r.gauss(112.75, .03)) for i in range(100000)]; db.executemany("INSERT INTO alamat VALUES(?,?,?)", T); db.executemany("INSERT INTO pohon VALUES(?,?,?,?,?)", [(i, y, y, x, x) for i, y, x in T])
BENAR = "SELECT count(*) FROM alamat WHERE lat BETWEEN ? AND ? AND lon BETWEEN ? AND ?"; DALAM = "SELECT count(*) FROM pohon WHERE a >= ? AND b <= ? AND c >= ? AND d <= ?"; SINGGUNG = "SELECT count(*) FROM pohon WHERE b >= ? AND a <= ? AND d >= ? AND c <= ?"
TELITI = "SELECT count(*) FROM pohon JOIN alamat USING(id) WHERE b >= ?1 AND a <= ?2 AND d >= ?3 AND c <= ?4 AND lat BETWEEN ?1 AND ?2 AND lon BETWEEN ?3 AND ?4"
K = [(y - .005, y + .005, x - .005, x + .005) for _, y, x in r.sample(T, 60)]; h = {n: [db.execute(q, k).fetchone()[0] for k in K] for n, q in (("tabel asli", BENAR), ("termuat di dalam", DALAM), ("bersinggungan", SINGGUNG), ("bersinggungan + teliti", TELITI))}
for n, v in h.items(): print(f"{n:<23} rata-rata {sum(v) / 60:.2f} | kueri yang cocok dengan tabel asli: {sum(a == b for a, b in zip(v, h['tabel asli']))} dari 60")`,
      keluaran: `tabel asli              rata-rata 867.08 | kueri yang cocok dengan tabel asli: 60 dari 60
termuat di dalam        rata-rata 865.67 | kueri yang cocok dengan tabel asli: 20 dari 60
bersinggungan           rata-rata 868.40 | kueri yang cocok dengan tabel asli: 20 dari 60
bersinggungan + teliti  rata-rata 867.08 | kueri yang cocok dengan tabel asli: 60 dari 60`,
      catatan: `**Ya, tercapai, asalkan diperiksa ulang.** Data buatan di sini menghasilkan 867 alamat per kueri, bukan 524, tetapi polanya sama: cara pertama kurang satu lebih, cara kedua lebih satu lebih, dan cara ketiga tepat di semua kueri. Masing-masing langkah punya tugas:

- **Bersinggungan** tidak pernah melewatkan yang benar, tetapi bisa memberi kelebihan
- **Periksa ulang** dengan koordinat asli membuang kelebihannya

**Kenapa "termuat di dalam" kehilangan:** R-tree SQLite menyimpan angka 32 bit dan membulatkan kotak ke luar. Titik yang tepat di tepi menjadi kotak kecil yang sedikit menonjol, jadi tidak lagi termuat.

**Pola umumnya:** saringan boleh kelebihan, tidak boleh kekurangan.`
    },
    {
      petunjuk: 'Hitung dua hal: berapa kotak yang diperiksa, dan berapa simpul yang harus dibuka (di disk, satu simpul = satu kali baca).',
      bahasa: 'python',
      kode: `import math, random
r = random.Random(2); pusat = [(r.random(), r.random()) for _ in range(12)]; jepit = lambda v: min(1, max(0, v)); T = []
for i in range(20000): c = r.choice(pusat); T.append((jepit(r.gauss(c[0], .02)), jepit(r.gauss(c[1], .02))) if i % 4 else (r.random(), r.random()))
def bangun(T, muat):
    D = [((x, y, x, y), i) for i, (x, y) in enumerate(T)]
    while len(D) > 1:
        D.sort(key=lambda b: b[0][0] + b[0][2]); n = math.ceil(math.sqrt(math.ceil(len(D) / muat))) * muat; N = []
        for a in range(0, len(D), n):
            S = sorted(D[a:a + n], key=lambda b: b[0][1] + b[0][3])
            for i in range(0, len(S), muat): g = S[i:i + muat]; N.append(((min(b[0][0] for b in g), min(b[0][1] for b in g), max(b[0][2] for b in g), max(b[0][3] for b in g)), g))
        D = N
    return D[0]
def cari(akar, q):
    S, periksa, buka = [akar], 0, 0
    while S:
        b, isi = S.pop(); periksa += 1
        if not (b[0] > q[2] or b[2] < q[0] or b[1] > q[3] or b[3] < q[1]) and not isinstance(isi, int): S += isi; buka += 1
    return periksa, buka
Q = [(x - .025, y - .025, x + .025, y + .025) for x, y in r.sample(T, 200)]
for m in (4, 16, 64, 256): a = bangun(T, m); h = [cari(a, q) for q in Q]; t = math.ceil(math.log(20000, m)); print(f"isi {m:>3}: {sum(p for p, _ in h) / 200:>5.0f} kotak diperiksa, {sum(b for _, b in h) / 200:>4.0f} simpul dibuka, tinggi pohon {t}")`,
      keluaran: `isi   4:   689 kotak diperiksa,  173 simpul dibuka, tinggi pohon 8
isi  16:   647 kotak diperiksa,   41 simpul dibuka, tinggi pohon 4
isi  64:   799 kotak diperiksa,   13 simpul dibuka, tinggi pohon 3
isi 256:  1117 kotak diperiksa,    5 simpul dibuka, tinggi pohon 2`,
      catatan: `**Tergantung apa yang mahal.** Menurut banyaknya pemeriksaan, **16** yang paling hemat. Isi 4 membuat pohonnya dua kali lebih tinggi, sedangkan isi 64 ke atas membuat setiap simpul berisi banyak kotak yang tidak perlu. Tetapi menurut banyaknya simpul yang dibuka, yang besar selalu menang.

- **Di memori,** yang mahal adalah pemeriksaannya: pilih belasan
- **Di disk,** yang mahal adalah pembacaannya: satu simpul dibuat sebesar satu halaman disk, sehingga isinya ratusan

**Karena itu tidak ada satu angka yang benar.** Pustaka di memori biasanya memakai belasan, sedangkan basis data memakai sebanyak yang muat di halamannya.`
    },
    {
      petunjuk: 'Ubah geohash menjadi kotaknya, geser titik tengahnya sejauh satu kotak ke delapan arah, lalu ubah kembali.',
      bahasa: 'python',
      kode: `H = "0123456789bcdefghjkmnpqrstuvwxyz"
def kotak(g):
    A, B, genap = [-90.0, 90.0], [-180.0, 180.0], True
    for h in g:
        for i in range(4, -1, -1): R = B if genap else A; R[not (H.index(h) >> i & 1)] = sum(R) / 2; genap = not genap
    return A, B
def geohash(lat, lon, n):
    A, B, h, genap, v = [-90.0, 90.0], [-180.0, 180.0], "", True, 0
    for i in range(n * 5):
        R, x = (B, lon) if genap else (A, lat); m = sum(R) / 2; v = v * 2 + (x >= m); R[x < m] = m; genap = not genap
        if i % 5 == 4: h, v = h + H[v], 0
    return h
def tetangga(g):
    A, B = kotak(g); t, l, y, x = A[1] - A[0], B[1] - B[0], sum(A) / 2, sum(B) / 2
    return [[geohash(y + dy * t, (x + dx * l + 180) % 360 - 180, len(g)) if -90 < y + dy * t < 90 else "-" for dx in (-1, 0, 1)] for dy in (1, 0, -1)]
for g in ("qqguyg", "eczbzu", "rzzzzz"): print(g); [print("  ", " ".join(b)) for b in tetangga(g)]
print("s1b0bh tetangga eczbzu?", "s1b0bh" in sum(tetangga("eczbzu"), []))`,
      keluaran: `qqguyg
   qqguys qqguyu qqguzh
   qqguye qqguyg qqguz5
   qqguyd qqguyf qqguz4
eczbzu
   eczbzt eczbzv s1b0bj
   eczbzs eczbzu s1b0bh
   eczbze eczbzg s1b0b5
rzzzzz
   xbpbp8 xbpbpb 800000
   rzzzzx rzzzzz 2pbpbp
   rzzzzw rzzzzy 2pbpbn
s1b0bh tetangga eczbzu? True`,
      catatan: `**Baris terakhir menjawab masalah di halaman ini:** dua titik yang terpaut 22 meter punya geohash yang berbeda sejak huruf pertama, tetapi pencarian di sembilan petak tetap menemukannya.

**Dua tepi yang harus diurus:** bujur 180 harus melompat ke −180 (karena itu ada \`% 360\`), dan di kutub tidak ada petak lebih jauh ke utara atau selatan.

**Ukuran petaknya harus lebih besar dari jari-jari pencarian.** Kalau tidak, delapan tetangga tidak cukup.`
    },
    {
      petunjuk: 'Taruh 95% titik di satu tempat sempit. Bandingkan pekerjaan untuk kueri di tempat ramai dan di tempat sepi.',
      bahasa: 'python',
      kode: `import math, random
r = random.Random(5); jepit = lambda v: min(.999999, max(0, v)); RATA = [(r.random(), r.random()) for _ in range(20000)]; KUMPUL = [(jepit(r.gauss(.5, .003)), jepit(r.gauss(.5, .003))) if i % 20 else (r.random(), r.random()) for i in range(20000)]
def bangun(T, muat=16):
    D = [((x, y, x, y), i) for i, (x, y) in enumerate(T)]
    while len(D) > 1:
        D.sort(key=lambda b: b[0][0]); n = math.ceil(math.sqrt(math.ceil(len(D) / muat))) * muat; N = []
        for a in range(0, len(D), n):
            S = sorted(D[a:a + n], key=lambda b: b[0][1])
            for i in range(0, len(S), muat): g = S[i:i + muat]; N.append(((min(b[0][0] for b in g), min(b[0][1] for b in g), max(b[0][2] for b in g), max(b[0][3] for b in g)), g))
        D = N
    return D[0]
def pohon(akar, q):
    S, n, h = [akar], 0, 0
    while S:
        b, isi = S.pop(); n += 1
        if not (b[0] > q[2] or b[2] < q[0] or b[1] > q[3] or b[3] < q[1]):
            if isinstance(isi, int): h += 1
            else: S += isi
    return n, h
def kisi(K, g, q): return sum(1 + len(K.get((u, v), ())) for u in range(int(q[0] * g), int(q[2] * g) + 1) for v in range(int(q[1] * g), int(q[3] * g) + 1))
for nama, T in (("tersebar rata", RATA), ("mengelompok", KUMPUL)):
    akar = bangun(T); Q = [(x - .001, y - .001, x + .001, y + .001) for x, y in r.sample([p for p in T if .01 < p[0] < .99 and .01 < p[1] < .99], 200)]; a = [pohon(akar, q) for q in Q]; print(f"{nama}: hasil rata-rata {sum(h for _, h in a) / 200:.1f} | R-tree {sum(n for n, _ in a) / 200:.0f}", end="")
    for g in (50, 500): K = {}; [K.setdefault((int(x * g), int(y * g)), []).append(i) for i, (x, y) in enumerate(T)]; print(f" | kisi {g}: {sum(kisi(K, g, q) for q in Q) / 200:.0f} (petak terpadat {max(map(len, K.values()))})", end="")
    print()`,
      keluaran: `tersebar rata: hasil rata-rata 1.1 | R-tree 63 | kisi 50: 12 (petak terpadat 17) | kisi 500: 5 (petak terpadat 4)
mengelompok: hasil rata-rata 583.4 | R-tree 904 | kisi 50: 6894 (petak terpadat 4837) | kisi 500: 2203 (petak terpadat 1191)`,
      catatan: `**Kisi yang jauh lebih menderita.** Dengan 50 petak, hampir semua titik jatuh ke beberapa petak saja, jadi setiap kueri memeriksa ribuan titik.

**Kisi yang lebih halus menolong, tetapi belum mengejar R-tree.** Kalau dihaluskan lagi, hampir semua petak di tempat sepi menjadi kosong.

**Lihat juga baris pertama:** untuk titik yang tersebar rata, kisi justru **lebih hemat** dari R-tree. Jadi pilihannya tergantung datanya, bukan soal mana yang lebih canggih.

**R-tree menyesuaikan diri:** kotaknya kecil di tempat ramai dan besar di tempat sepi, karena dibentuk dari datanya, bukan dari ukuran yang ditebak lebih dulu.`
    }
  ]
});

TOPICS.push({
  id: 'sig-raster',
  judul: 'Data Raster: Lereng, Aliran Air & Tumpang Susun',
  kategori: 'sig',
  tag: ['data raster', 'DEM', 'lereng', 'hillshade', 'aliran D8', 'map algebra', 'resolusi spasial'],
  ringkas: 'Peta sebagai kisi angka: menghitung kemiringan dari ketinggian, mengikuti aliran air, dan menumpuk beberapa peta untuk memilih lokasi.',

  fungsi: `**Menganalisis hal yang berubah pelan-pelan di permukaan bumi, seperti ketinggian, suhu, atau tutupan lahan.**

Terpakai di:

- **Rawan longsor** — lereng curam ditambah curah hujan
- **Daerah aliran sungai** — ke mana air dari tempat ini pergi?
- **Citra satelit** — kehijauan tanaman, perubahan hutan
- **Memilih lokasi** — landai, tidak banjir, tidak terlalu tinggi`,

  feynman: {
    inti: `Bayangkan papan catur raksasa di atas kota. Setiap kotak diisi satu angka: tinggi tanahnya. Dengan angka itu saja, kamu bisa tahu banyak.

Lihat satu kotak dan delapan tetangganya. Tetangga timur jauh lebih rendah? Berarti tanahnya **miring ke timur**, dan air hujan di sini akan ke sana. Ikuti dari kotak ke kotak, dan kamu menemukan sungainya tanpa pernah melihat sungai.

Untuk memilih lokasi rumah, tumpuk beberapa papan: papan landai, papan tidak terlalu tinggi, papan jauh dari sungai. Kotak yang lolos di **semua papan** adalah jawabannya.`,
    istilah: [
      { awam: 'kisi angka yang menutupi wilayah', teknis: 'data raster' },
      { awam: 'raster berisi ketinggian', teknis: 'DEM (digital elevation model)' },
      { awam: 'sisi satu sel di lapangan', teknis: 'resolusi spasial' },
      { awam: 'air pergi ke satu dari delapan tetangga', teknis: 'aliran D8' },
      { awam: 'menghitung antarpeta, sel demi sel', teknis: 'aljabar peta (map algebra)' }
    ],
    uji: [
      'Kenapa lereng dari peta kasar selalu tampak lebih landai?',
      'Kenapa sel harus diproses dari yang tertinggi saat menghitung aliran?',
      'Kapan data lebih cocok disimpan sebagai vektor daripada raster?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung lereng dan arah hadap, menelusuri aliran, dan menumpuk syarat lokasi.',
    alat: ['Python', 'DEM (misalnya DEMNAS atau SRTM)', 'QGIS'],
    langkah: [
      { judul: 'Samakan kisinya',
        isi: `Semua raster harus punya sistem koordinat, ukuran sel, dan titik sudut yang sama.` },
      { judul: 'Hitung turunannya',
        isi: `Lereng, arah hadap, dan bayangan dari jendela 3 × 3.` },
      { judul: 'Isi cekungan palsu',
        isi: `Satu sel yang salah rendah menghentikan aliran.` },
      { judul: 'Ubah syarat menjadi ya atau tidak',
        isi: `Atau menjadi skor, kalau syaratnya bisa ditawar.` },
      { judul: 'Tumpuk dan periksa di lapangan',
        isi: `Peta menunjukkan kandidat, bukan keputusan.` }
    ],
    cek: [
      'Satuan tinggi dan jarak sama-sama meter',
      'Resolusi ditulis bersama hasilnya',
      'Tepi peta diperlakukan khusus',
      'Jumlah air keluar sama dengan jumlah sel'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dua bukit dan ke mana airnya pergi',

  konsep: `
**Raster atau vektor**

| | Raster | Vektor |
|---|---|---|
| cocok untuk | suhu, tinggi, citra | jalan, batas, bangunan |
| ketelitian | sebatas ukuran sel | sebatas titiknya |
| menumpuk peta | mudah | rumit |
| memperhalus dua kali | data empat kali | hampir tetap |

**Lereng**

Rumus Horn memakai delapan tetangga, dengan bobot dua untuk yang bersebelahan langsung. Hasilnya perubahan tinggi ke timur dan ke selatan; keduanya digabung menjadi sudut kemiringan. Arah hadap dihitung dari perbandingannya.

**Bayangan bukit**

Terangnya setiap sel tergantung sudut antara permukaannya dan arah matahari. Matahari buatan biasanya dipasang di **barat laut**, karena mata kita terbiasa cahaya dari atas; dari arah sebaliknya, bukit bisa tampak seperti lubang.

**Aliran air**

Setiap sel mengirim airnya ke tetangga yang paling curam turunnya. Proses dari sel tertinggi, dan setiap sel meneruskan semua yang diterimanya. Sel yang menerima banyak adalah alur sungai.

**Aljabar peta**

- **Lokal** — sel dengan sel di posisi sama: lereng < 8 DAN tinggi > 150
- **Fokal** — sel dengan tetangganya: lereng, rata-rata
- **Zonal** — ringkasan per wilayah: rata-rata tinggi per kecamatan

**Indeks tanaman**

NDVI = (NIR − merah) / (NIR + merah). Daun sehat memantulkan inframerah dekat dan menyerap merah, jadi nilainya mendekati 1; air biasanya negatif.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`x = (c + 2 * f + k - a - 2 * d - g) / (8 * sel)    # turun-naik ke timur
y = (g + 2 * h + k - a - 2 * b - c) / (8 * sel)    # ke selatan
lereng = math.degrees(math.atan(math.hypot(x, y)))`,
      penjelasan: `
**Bagian 1**: puncak bukit hampir datar (1,2 derajat), sedangkan lereng timurnya 32,4 derajat dan menghadap 88 derajat, yaitu timur. Cocok dengan bentuk yang dibuat.

**Bagian 2**: lereng tercuram 34,7 derajat dengan sel 30 meter menjadi **18,9** dengan sel 300 meter. Bukitnya sama; yang berubah hanya cara memandangnya. Batas "aman di bawah 25 derajat" bisa lolos hanya karena petanya kasar.

**Bagian 3**: sisi yang membelakangi matahari tampak gelap.

**Bagian 4**: satu titik di tepi menampung 1.719 dari 3.600 sel, hampir separuh wilayah. Jumlah air di semua tempat berhentinya sama dengan jumlah sel, jadi tidak ada yang hilang.

**Bagian 5**: setiap syarat sendiri-sendiri meloloskan 26%, 44%, dan 86%. Ketiganya sekaligus hanya **1,3%**. Kalau tidak saling berhubungan, perkiraannya sekitar 10%; ternyata tanah yang landai di sini kebanyakan berada di luar ketinggian yang dicari.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Data raster: lereng, bayangan, aliran air, dan
# menumpuk peta untuk mencari lokasi.
# ============================================
import math

N, SEL = 60, 30.0                              # 60 x 60 sel, 30 meter


def tinggi(i, j):
    """Dua bukit dan sebuah lembah (buatan)."""
    b = lambda a, c, h, s: h * math.exp(-((i - a) ** 2 + (j - c) ** 2)
                                        / (2 * s * s))
    return 100 + b(15, 18, 300, 9) + b(38, 44, 220, 11) + i * -.8


Z = [[tinggi(i, j) for j in range(N)] for i in range(N)]


def lereng(Z, i, j, sel=SEL):
    """Rumus Horn 3 x 3: kemiringan dan arah hadap (derajat)."""
    a, b, c = Z[i - 1][j - 1:j + 2]
    d, _, f = Z[i][j - 1:j + 2]
    g, h, k = Z[i + 1][j - 1:j + 2]
    x = (c + 2 * f + k - a - 2 * d - g) / (8 * sel)
    y = (g + 2 * h + k - a - 2 * b - c) / (8 * sel)
    return math.degrees(math.atan(math.hypot(x, y))), \
        math.degrees(math.atan2(-x, y)) % 360


DALAM = [(i, j) for i in range(1, N - 1) for j in range(1, N - 1)]
S = {p: lereng(Z, *p) for p in DALAM}
print("1) Lereng dari peta ketinggian")
print(f"   tertinggi {max(map(max, Z)):.0f} m, lereng tercuram"
      f" {max(s for s, _ in S.values()):.1f} derajat")
print(f"   puncak bukit (15, 18): {S[15, 18][0]:.1f} derajat;"
      f" lereng timurnya (15, 27): {S[15, 27][0]:.1f},"
      f" menghadap {S[15, 27][1]:.0f}")

print("\n2) Resolusi mengubah jawaban")
for k in (1, 2, 4, 10):
    M = [[sum(Z[i + a][j + b] for a in range(k) for b in range(k))
          / k ** 2 for j in range(0, N, k)] for i in range(0, N, k)]
    n = len(M)
    c = max(lereng(M, i, j, SEL * k)[0] for i in range(1, n - 1)
            for j in range(1, n - 1))
    print(f"   sel {30 * k:3} m: {n * n:4} sel, lereng tercuram {c:4.1f}")


def bayang(s, a, azimut=315, tinggi=45):
    z, s = math.radians(90 - tinggi), math.radians(s)
    return max(0, math.cos(z) * math.cos(s) + math.sin(z) * math.sin(s)
               * math.cos(math.radians(azimut - a)))


print("\n3) Bayangan bukit (matahari dari barat laut)")
for i in range(3, N - 1, 8):
    print("   " + "".join("@#*+=-. "[int(bayang(*S[i, j]) * 7.99)]
                          for j in range(2, N - 1, 2)))

print("\n4) Air mengalir ke tetangga terendah (D8)")
arah = {}
for i in range(N):
    for j in range(N):
        t = [(max(0, (Z[i][j] - Z[a][b]) / math.dist((i, j), (a, b))), a, b)
             for a in range(max(0, i - 1), min(N, i + 2))
             for b in range(max(0, j - 1), min(N, j + 2))
             if (a, b) != (i, j)]
        m = max(t)
        arah[i, j] = m[1:] if m[0] > 0 else None
air = dict.fromkeys(arah, 1)
for p in sorted(arah, key=lambda p: -Z[p[0]][p[1]]):
    if arah[p]:
        air[arah[p]] += air[p]
m = max(air, key=air.get)
print(f"   muara terbesar di {m}: menampung {air[m]} dari {N * N} sel")
print("   sel yang dilewati lebih dari 50 sel lain:",
      sum(v > 50 for v in air.values()))
print("   air tidak hilang:", sum(air[p] for p in arah
                                  if arah[p] is None) == N * N)

print("\n5) Menumpuk peta: lereng < 8 derajat, 150-300 m, jauh dari alur")
alur = [p for p, v in air.items() if v > 50]
layak = {}
for p in DALAM:
    d = min(math.dist(p, a) for a in alur) * SEL
    layak[p] = (S[p][0] < 8, 150 <= Z[p[0]][p[1]] <= 300, d >= 60)
for k, n in enumerate(("landai", "ketinggian cocok", "jauh dari alur")):
    print(f"   {n:<17}: {sum(v[k] for v in layak.values()) / len(layak):.0%}")
print(f"   ketiganya        :"
      f" {sum(all(v) for v in layak.values()) / len(layak):.1%}"
      f" = {sum(all(v) for v in layak.values()) * SEL ** 2 / 1e4:.1f} ha")`
  },

  output: `1) Lereng dari peta ketinggian
   tertinggi 390 m, lereng tercuram 34.7 derajat
   puncak bukit (15, 18): 1.2 derajat; lereng timurnya (15, 27): 32.4, menghadap 88

2) Resolusi mengubah jawaban
   sel  30 m: 3600 sel, lereng tercuram 34.7
   sel  60 m:  900 sel, lereng tercuram 34.1
   sel 120 m:  225 sel, lereng tercuram 31.1
   sel 300 m:   36 sel, lereng tercuram 18.9

3) Bayangan bukit (matahari dari barat laut)
   ..      ...------------------
   .       .-==+++===-----------
   ...---==+*****++=---....-----
   ---===++***++=--........-----
   ------===----.........--=====
   --------------------==+++++++
   -----------------===+++++++++

4) Air mengalir ke tetangga terendah (D8)
   muara terbesar di (59, 0): menampung 1719 dari 3600 sel
   sel yang dilewati lebih dari 50 sel lain: 279
   air tidak hilang: True

5) Menumpuk peta: lereng < 8 derajat, 150-300 m, jauh dari alur
   landai           : 26%
   ketinggian cocok : 44%
   jauh dari alur   : 86%
   ketiganya        : 1.3% = 4.0 ha`,

  proyek: [
    {
      nama: 'Peta ongkos sebagai raster (proyek Manajemen Proyek Informatika)',
      isi: `Seandainya ongkos antar di aplikasi laundry kelompokku ditampilkan sebagai peta warna, setiap sel berisi satu ongkos. Seberapa halus selnya? Untuk catatan ini kuhitung luas daerah gratis (radius 3 km) dengan berbagai ukuran sel. Luas sebenarnya 28,27 km².

| Ukuran sel | Banyak sel | Luas gratis |
|---|---|---|
| 0,1 km | 40.000 | 28,44 |
| 0,5 km | 1.600 | 28,00 |
| 1 km | 400 | **32,00** |
| 2 km | 100 | **16,00** |

Dengan sel 0,5 km hasilnya sudah meleset hanya 1%. Dengan sel 1 km, daerah gratisnya membesar 13%, dan dengan 2 km menyusut hampir separuh. Kesalahannya **tidak searah**: tergantung titik tengah sel mana yang kebetulan masuk lingkaran.

Menghaluskan dari 0,5 ke 0,1 km butuh 25 kali lebih banyak sel, untuk perbaikan yang tidak terlihat orang.

Dan untuk kasus ini, raster sebenarnya bukan pilihan terbaik. Batasnya lingkaran sempurna, jadi delapan lingkaran vektor lebih tepat dan jauh lebih kecil. Raster baru masuk akal kalau ongkosnya bergantung pada sesuatu yang berubah di setiap tempat, misalnya waktu tempuh lewat jalan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menghitung lereng dari DEM yang jaraknya masih derajat.',
      kenapa: 'Tinggi dalam meter, jarak dalam derajat: semuanya tampak tegak lurus.',
      benar: 'Proyeksikan ke UTM dulu.'
    },
    {
      salah: 'Membandingkan lereng dari dua resolusi.',
      kenapa: 'Peta kasar selalu tampak lebih landai.',
      benar: 'Samakan resolusinya.'
    },
    {
      salah: 'Menumpuk raster yang kisinya bergeser setengah sel.',
      kenapa: 'Syarat diperiksa di tempat yang berbeda.',
      benar: 'Sejajarkan ulang kisinya.'
    },
    {
      salah: 'Memperhalus raster kasar lalu mengira lebih teliti.',
      kenapa: 'Selnya lebih banyak, informasinya sama.',
      benar: 'Cari data yang memang lebih rinci.'
    }
  ],

  analogi: `Bayangkan **sprei yang dibentangkan di atas mainan**.

Dari bentuk kainnya kamu bisa menebak ada bola di sini dan balok di sana. Tuang air, dan ia mengalir ke lekukan. Kalau spreinya tebal dan kaku, lekukan kecil hilang, dan lereng mainan yang curam menjadi landai. Kainnya tidak berbohong; ia hanya **tidak bisa menekuk** lebih tajam daripada tebalnya. Tebal kain itulah ukuran sel.`,

  latihan: [
    'Hitung lereng dengan tangan untuk jendela 3 × 3 yang tingginya naik 10 meter setiap sel ke timur.',
    'Pindahkan matahari ke tenggara. Apakah bukitnya masih tampak menonjol?',
    'Buat satu cekungan palsu di tengah lembah. Berapa air yang tertahan?',
    'Ubah syarat menjadi skor 0 sampai 1 dan jumlahkan. Lokasi mana yang naik peringkatnya?'
  ],
  kunci: [
    {
      petunjuk: 'Masukkan ke rumus Horn: kolom kanan dikurangi kolom kiri, dibagi 8 × ukuran sel.',
      jawab: `Jendelanya (sel 30 meter):

| | barat | tengah | timur |
|---|---|---|---|
| utara | 90 | 100 | 110 |
| tengah | 90 | 100 | 110 |
| selatan | 90 | 100 | 110 |

- Ke timur: ((110 + 2 × 110 + 110) − (90 + 2 × 90 + 90)) / (8 × 30) = (440 − 360) / 240 = **0,333**
- Ke selatan: baris bawah dikurangi baris atas = **0**
- Kemiringan: atan(0,333) = **18,4°**, atau 33,3%
- Menghadap: **barat (270°)**, karena airnya mengalir ke barat`,
      bahasa: 'python',
      kode: `import math
def horn(Z, sel): (a, b, c), (d, _, f), (g, h, k) = Z; x = (c + 2 * f + k - a - 2 * d - g) / (8 * sel); y = (g + 2 * h + k - a - 2 * b - c) / (8 * sel); return round(math.degrees(math.atan(math.hypot(x, y))), 1), round(math.degrees(math.atan2(-x, y)) % 360)
Z = [[90, 100, 110]] * 3
for sel in (30, 10, 100): print(f"sel {sel:>3} m: lereng dan arah hadap", horn(Z, sel))`,
      keluaran: `sel  30 m: lereng dan arah hadap (18.4, 270)
sel  10 m: lereng dan arah hadap (45.0, 270)
sel 100 m: lereng dan arah hadap (5.7, 270)`,
      catatan: `**Pemeriksaan cepat tanpa rumus:** naik 10 meter setiap 30 meter adalah 1 banding 3, dan atan(1/3) = 18,4°. Untuk bidang yang rata miringnya, Horn harus tepat sama dengan itu.

**Ukuran selnya ikut menentukan.** Angka ketinggian yang sama dengan sel 10 meter berarti lereng 45°.`
    },
    {
      petunjuk: 'Tenggara berarti azimut 135. Bandingkan bukit yang diterangi dari tenggara dengan **lubang** yang diterangi dari barat laut.',
      bahasa: 'python',
      kode: `import math
def peta(tanda, azimut):
    Z = [[tanda * 60 * math.exp(-((i - 8) ** 2 + (j - 8) ** 2) / 18) for j in range(17)] for i in range(17)]; H = []
    for i in range(1, 16):
        b = []
        for j in range(1, 16): (p, q, r), (s, _, t), (u, v, w) = (Z[i + d][j - 1:j + 2] for d in (-1, 0, 1)); x, y = (r + 2 * t + w - p - 2 * s - u) / 80, (u + 2 * v + w - p - 2 * q - r) / 80; l = math.atan(math.hypot(x, y)); a = math.atan2(-x, y); b.append(max(0, math.sqrt(.5) * (math.cos(l) + math.sin(l) * math.cos(math.radians(azimut) - a))))
        H.append(b)
    return H
gambar = lambda H: ["".join("@#*+=-. "[min(7, int(v * 7.99))] * 2 for v in b) for b in H[1::2]]
A, B, C = peta(1, 315), peta(1, 135), peta(-1, 315); print("bukit, cahaya barat laut        bukit, cahaya tenggara          LUBANG, cahaya barat laut"); [print(f"{a:<32}{b:<32}{c}") for a, b, c in zip(*map(gambar, (A, B, C)))]
print("beda terbesar antara gambar kedua dan ketiga:", round(max(abs(a - b) for p, q in zip(B, C) for a, b in zip(p, q)), 6))`,
      keluaran: `bukit, cahaya barat laut        bukit, cahaya tenggara          LUBANG, cahaya barat laut
--......      ......----------  --====++++++**++++====--------  --====++++++**++++====--------
....          ....--======----  ==++**##@@@@@@####**++==------  ==++**##@@@@@@####**++==------
..            ..--++****++====  ==++##@@@@@@@@##**++==----....  ==++##@@@@@@@@##**++==----....
..............--**##@@####++==  ==++####@@##**--..............  ==++####@@##**--..............
....----==++**##@@@@@@@@##++==  ====++****++--..            ..  ====++****++--..            ..
------==++**####@@@@@@##**++==  ----======--....          ....  ----======--....          ....
--------====++++**++++++====--  ----------......      ......--  ----------......      ......--
beda terbesar antara gambar kedua dan ketiga: 0.0`,
      catatan: `**Bagi banyak orang, bukitnya berubah menjadi lubang.** Dan itu bukan tipuan mata saja: gambar kedua dan ketiga **persis sama**, angkanya pun sama. Tidak ada apa pun di gambar itu yang bisa membedakan bukit dari lubang.

**Mata kita memutuskan dengan kebiasaan:** cahaya biasanya datang dari atas. Karena itu peta memakai matahari dari barat laut, walaupun di Indonesia matahari sungguhan hanya sesekali berada di arah itu.

**Kalau ragu,** tambahkan garis ketinggian atau warna menurut tinggi.`
    },
    {
      petunjuk: 'Turunkan satu sel di alur utama. Air yang masuk tidak punya tetangga yang lebih rendah untuk dituju.',
      bahasa: 'python',
      kode: `import heapq, math
N = 40; T = lambda i, j: 200 - 2 * i + 3 * abs(j - 20)                          # lembah memanjang, airnya mengalir ke bawah
def arah_air(Z):
    A, W = {}, {(i, j): 1 for i in range(N) for j in range(N)}
    for i, j in W: t = max(((Z[i, j] - Z[a, b]) / math.dist((i, j), (a, b)), a, b) for a in range(max(0, i - 1), min(N, i + 2)) for b in range(max(0, j - 1), min(N, j + 2)) if (a, b) != (i, j)); A[i, j] = t[1:] if t[0] > 0 else None
    for p in sorted(W, key=lambda p: -Z[p]):
        if A[p]: W[A[p]] += W[p]
    return A, W
def isi_cekungan(Z):                                                  # dari tepi ke dalam, selalu yang terendah dulu
    F, Q = {}, [(Z[p], p) for p in Z if 0 in p or N - 1 in p]; heapq.heapify(Q); lihat = {p for _, p in Q}
    while Q:
        z, (i, j) = heapq.heappop(Q); F[i, j] = z
        for p in ((i + a, j + b) for a in (-1, 0, 1) for b in (-1, 0, 1)):
            if p in Z and p not in lihat: lihat.add(p); heapq.heappush(Q, (max(Z[p], z + 1e-4), p))
    return F
Z = {(i, j): T(i, j) for i in range(N) for j in range(N)}; R = dict(Z); R[20, 20] -= 15; dalam = lambda p: 0 < p[0] < N - 1 and 0 < p[1] < N - 1
for nama, X in (("asli", Z), ("ada cekungan", R), ("sudah diisi", isi_cekungan(R))): A, W = arah_air(X); t = [p for p in A if A[p] is None and dalam(p)]; print(f"{nama:<13}: cekungan di dalam {len(t)}, air tertahan {sum(W[p] for p in t):>4} dari {N * N} sel, muara (39, 20) menerima {W[39, 20]}")`,
      keluaran: `asli         : cekungan di dalam 0, air tertahan    0 dari 1600 sel, muara (39, 20) menerima 1600
ada cekungan : cekungan di dalam 1, air tertahan  519 dari 1600 sel, muara (39, 20) menerima 1081
sudah diisi  : cekungan di dalam 0, air tertahan    0 dari 1600 sel, muara (39, 20) menerima 1600`,
      catatan: `**Satu sel yang salah menahan air dari semua sel di atasnya.** Sungai di hilir kehilangan sekitar sepertiga airnya, padahal tidak ada yang berubah di lapangan.

**Cekungan palsu datang dari derau data ketinggian:** pohon, jembatan, atau pembulatan ke meter bulat.

**Cara membetulkannya adalah mengisinya** sampai airnya bisa meluap ke luar, seperti baris ketiga. Hampir semua perangkat lunak SIG menyediakannya sebagai langkah wajib sebelum menghitung aliran.

**Hati-hati di daerah kapur:** di sana cekungannya sungguhan, airnya masuk ke gua, dan mengisinya justru salah.`
    },
    {
      petunjuk: 'Skor lereng misalnya 1 di 0° dan turun menjadi 0 di 16°. Lalu cari lokasi yang gagal di satu syarat, tetapi skornya tinggi.',
      bahasa: 'python',
      kode: `import math
N, SEL = 60, 30.0; T = lambda i, j: 100 + 300 * math.exp(-((i - 15) ** 2 + (j - 18) ** 2) / 162) + 220 * math.exp(-((i - 38) ** 2 + (j - 44) ** 2) / 242) - .8 * i
def lereng(i, j): z = lambda a, b: T(i + a, j + b); x = sum(w * (z(a, 1) - z(a, -1)) for a, w in ((-1, 1), (0, 2), (1, 1))) / (8 * SEL); y = sum(w * (z(1, b) - z(-1, b)) for b, w in ((-1, 1), (0, 2), (1, 1))) / (8 * SEL); return math.degrees(math.atan(math.hypot(x, y)))
jepit = lambda v: min(1, max(0, v)); H = []
for i in range(1, N - 1):
    for j in range(1, N - 1): l, t = lereng(i, j), T(i, j); lolos = l < 8 and 150 <= t <= 300; skor = .5 * jepit(1 - l / 16) + .5 * jepit(1 - abs(t - 225) / 150); H.append((skor, lolos, l, t, (i, j)))
H.sort(reverse=True); n = sum(h[1] for h in H); atas = H[:n]; print(f"lolos kedua syarat: {n} sel. Dari {n} skor tertinggi, yang lolos {sum(h[1] for h in atas)}")
print("naik peringkat, padahal gagal:"); [print(f"   {p} lereng {l:.2f}, tinggi {t:.0f}, skor {s:.2f}") for s, ok, l, t, p in [h for h in atas if not h[1]][:3]]
print("lolos, tetapi skornya rendah:"); [print(f"   {p} lereng {l:.2f}, tinggi {t:.0f}, skor {s:.2f}") for s, ok, l, t, p in [h for h in H if h[1]][-3:]]`,
      keluaran: `lolos kedua syarat: 45 sel. Dari 45 skor tertinggi, yang lolos 40
naik peringkat, padahal gagal:
   (25, 35) lereng 8.01, tinggi 185, skor 0.62
   (26, 35) lereng 8.98, tinggi 190, skor 0.60
   (28, 34) lereng 9.68, tinggi 196, skor 0.60
lolos, tetapi skornya rendah:
   (38, 46) lereng 7.00, tinggi 286, skor 0.58
   (37, 46) lereng 7.04, tinggi 286, skor 0.58
   (36, 42) lereng 7.95, tinggi 285, skor 0.55`,
      catatan: `**Yang naik adalah lokasi yang nyaris lolos di satu syarat, tetapi sangat baik di syarat lain.** Lereng 8,01° dan 7,95° hampir tidak berbeda di lapangan, tetapi cara boolean memperlakukannya seperti langit dan bumi.

**Yang turun adalah yang lolos pas-pasan di semua syarat.**

**Kapan boolean tetap benar?** Kalau batasnya memang aturan: kawasan lindung, jarak minimum dari sungai menurut peraturan. Untuk itu jangan pakai skor, karena skor tinggi di tempat lain bisa menutupinya.`
    }
  ]
});

TOPICS.push({
  id: 'sig-interpolasi',
  judul: 'Interpolasi & Statistik Spasial',
  kategori: 'sig',
  tag: ['interpolasi spasial', 'IDW', 'kriging', 'variogram', 'moran\'s I', 'autokorelasi spasial', 'suhu'],
  ringkas: 'Menaksir nilai di tempat yang tidak diukur, mengetahui kapan taksiran itu bisa dipercaya, dan menguji apakah sesuatu memang mengelompok.',

  fungsi: `**Mengubah beberapa puluh titik ukur menjadi peta yang menutupi seluruh wilayah.**

Terpakai di:

- **Peta curah hujan dan suhu** — dari stasiun yang jarang
- **Kualitas udara** — sensor hanya di beberapa titik
- **Tambang** — asal mula kriging
- **Epidemiologi** — apakah kasusnya mengelompok atau kebetulan?`,

  feynman: {
    inti: `Kamu lupa membawa payung dan bertanya apakah di rumah sedang hujan. Teman yang rumahnya **200 meter** dari rumahmu bilang hujan. Teman di kota sebelah bilang cerah. Kamu percaya yang dekat.

Itulah hukum pertama geografi: semuanya berhubungan, tetapi yang dekat lebih berhubungan. Taksiran di tempat kosong adalah rata-rata tetangganya, dengan suara lebih besar untuk yang dekat.

Tetapi "dekat" bisa menipu. Kota di kaki gunung dan vila di puncaknya hanya berjarak 20 km, dan suhunya berbeda 7 derajat. Di situ, **ketinggian** lebih penting daripada jarak.`,
    istilah: [
      { awam: 'rata-rata dengan bobot jarak terbalik', teknis: 'IDW (inverse distance weighting)' },
      { awam: 'seberapa cepat kemiripan hilang dengan jarak', teknis: 'variogram' },
      { awam: 'taksiran dengan bobot dari variogram', teknis: 'kriging' },
      { awam: 'nilai berdekatan cenderung mirip', teknis: 'autokorelasi spasial' },
      { awam: 'ukuran mengelompok atau acak', teknis: 'Moran\'s I' }
    ],
    uji: [
      'Kenapa pangkat jarak yang lebih besar membuat hasilnya mirip titik terdekat?',
      'Apa yang diberikan kriging tetapi tidak diberikan IDW?',
      'Kapan rata-rata semua titik lebih baik daripada interpolasi?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menginterpolasi dengan IDW, membaca variogram, dan menguji taksiran dengan menahan titik.',
    alat: ['Python', 'Titik ukur dengan koordinat', 'QGIS atau GSTAT untuk praktik'],
    langkah: [
      { judul: 'Petakan titik ukurnya',
        isi: `Lihat di mana kosong dan di mana menumpuk.` },
      { judul: 'Buat variogram',
        isi: `Kalau tidak ada pola menurut jarak, interpolasi tidak akan membantu.` },
      { judul: 'Cari penjelas lain',
        isi: `Ketinggian, jarak ke laut, tutupan lahan.` },
      { judul: 'Bandingkan beberapa cara',
        isi: `Tahan satu titik bergantian, taksir dari yang lain.` },
      { judul: 'Laporkan ketidakpastiannya',
        isi: `Termasuk daerah yang terlalu jauh dari titik ukur.` }
    ],
    cek: [
      'Dibandingkan dengan rata-rata semua titik',
      'Diuji dengan titik yang ditahan',
      'Daerah di luar jangkauan ditandai',
      'Faktor penjelas seperti ketinggian dipertimbangkan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — enam cara menaksir permukaan yang sama',

  konsep: `
**IDW**

Taksiran = jumlah(nilai / jarak^p) / jumlah(1 / jarak^p). Pangkat p mengatur seberapa cepat pengaruhnya hilang. Hasilnya selalu berada di antara nilai terkecil dan terbesar, jadi puncak yang tidak terukur tidak pernah muncul.

**Variogram**

Untuk setiap pasangan titik, hitung setengah kuadrat selisihnya, lalu rata-ratakan menurut jarak. Tiga cirinya:

- **Loncatan (nugget)** — perbedaan pada jarak hampir nol: derau alat
- **Tinggi (sill)** — batas ketika kurvanya mendatar
- **Jangkauan (range)** — jarak setelah itu tidak ada hubungan lagi

**Kriging**

Bobotnya dipilih supaya ragam galatnya terkecil, berdasarkan variogram. Ada dua kelebihan: titik yang menumpuk tidak dihitung berlebihan, dan setiap taksiran punya **simpangan bakunya**. Kelemahannya: hasilnya sebagus variogramnya.

**Memasukkan ketinggian**

Suhu turun kira-kira 6,5 derajat per 1.000 meter. Ubah dulu semua suhu ke permukaan laut, interpolasi, lalu kembalikan menurut ketinggian tempat tujuan. Kriging dengan pergeseran luar melakukan hal serupa secara resmi.

**Moran's I**

Mendekati 1: nilai mirip berkumpul. Mendekati 0: acak. Negatif: berselang-seling seperti papan catur. Artinya diuji dengan mengacak letak nilainya ratusan kali.

**Jebakan wilayah**

Kesimpulan bisa berubah kalau batas wilayahnya digambar ulang (**MAUP**). Dan pola tingkat provinsi belum tentu berlaku untuk orang per orang.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for d in D:
    h = j(p, d)
    w = h ** -pangkat        # makin dekat, makin besar suaranya
    a += w * d[2]
    b += w
return a / b`,
      penjelasan: `
**Bagian 1**: pasangan yang berjarak di bawah 10 km hanya berbeda sedikit (0,32); pada 60–70 km sudah 13,97. Ada pola menurut jarak, jadi interpolasi masuk akal.

**Bagian 2**: IDW pangkat 1 terlalu meratakan (2,11 pada titik baru). Pangkat 4 lebih baik (0,73). Kriging terbaik, 0,16. Perlu diingat bahwa permukaan buatan ini sangat mulus, keadaan yang paling menguntungkan kriging.

**Bagian 3**: di atas titik ukur ketidakpastiannya nol, di tengah data 0,56, dan 50 km di luar data **3,50**. Peta IDW akan menggambar ketiganya dengan warna yang sama yakinnya.

**Bagian 4**: Moran's I 0,92. Dari 999 pengacakan, yang terbesar hanya 0,31, jadi pengelompokannya bukan kebetulan.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Menaksir di antara titik ukur: IDW, kriging,
# dan apakah datanya memang mengelompok.
# ============================================
import math
import random

r = random.Random(4)


def medan(x, y):
    """Permukaan sebenarnya (buatan), 0..100 km."""
    return 25 + 5 * math.sin(x / 18) * math.cos(y / 22) - .03 * y


def ambil(n, derau=.2):
    h = []
    for _ in range(n):
        x, y = r.uniform(0, 100), r.uniform(0, 100)
        h.append((x, y, medan(x, y) + r.gauss(0, derau)))
    return h


D = ambil(60)
j = lambda a, b: math.hypot(a[0] - b[0], a[1] - b[1])


def idw(p, D, pangkat=2):
    a = b = 0
    for d in D:
        h = j(p, d)
        if h < 1e-9:
            return d[2]
        w = h ** -pangkat
        a += w * d[2]
        b += w
    return a / b


def pecahkan(A, b):
    n = len(b)
    M = [v[:] + [w] for v, w in zip(A, b)]
    for i in range(n):
        p = max(range(i, n), key=lambda k: abs(M[k][i]))
        M[i], M[p] = M[p], M[i]
        for k in range(i + 1, n):
            f = M[k][i] / M[i][i]
            M[k] = [u - f * v for u, v in zip(M[k], M[i])]
    x = [0] * n
    for i in range(n - 1, -1, -1):
        x[i] = (M[i][n] - sum(M[i][k] * x[k]
                              for k in range(i + 1, n))) / M[i][i]
    return x


print("1) Variogram: makin jauh, makin berbeda")
E = {}
for i, a in enumerate(D):
    for b in D[:i]:
        E.setdefault(int(j(a, b) // 10), []).append((a[2] - b[2]) ** 2 / 2)
V = {k: sum(v) / len(v) for k, v in sorted(E.items()) if k < 7}
print("  ", {f"{k * 10}-{k * 10 + 10}": round(v, 2) for k, v in V.items()})


def model(h, c0, c, a):
    return 0 if h == 0 else c0 + c * (1 - math.exp(-(h / a) ** 2))


c0, c, a = min(((n, s, t) for n in (0, .05, .2) for s in (4, 6, 8, 10, 12)
                for t in (10, 15, 20, 25, 30, 40)),
               key=lambda P: sum((model(k * 10 + 5, *P) - v) ** 2
                                 for k, v in V.items() if k < 5))
print(f"   model: loncatan {c0}, tinggi {c}, jangkauan {a} km")


def kriging(p, D):
    """Bobot yang meminimalkan ragam galat; jumlahnya 1."""
    n = len(D)
    A = [[model(j(u, v), c0, c, a) for v in D] + [1] for u in D]
    A.append([1] * n + [0])
    b = [model(j(p, u), c0, c, a) for u in D] + [1]
    w = pecahkan(A, b)
    return (sum(x * d[2] for x, d in zip(w, D)),
            math.sqrt(max(0, sum(x * v for x, v in zip(w, b)))))


print("\n2) Menguji dengan menahan satu titik bergantian")
rata = lambda p, D: sum(d[2] for d in D) / len(D)
dekat = lambda p, D: min(D, key=lambda d: j(p, d))[2]
CARA = [("rata-rata semua", rata), ("titik terdekat", dekat),
        ("IDW pangkat 1", lambda p, D: idw(p, D, 1)),
        ("IDW pangkat 2", idw), ("IDW pangkat 4",
                                 lambda p, D: idw(p, D, 4)),
        ("kriging", lambda p, D: kriging(p, D)[0])]
U = [(x, y, medan(x, y)) for x in range(5, 100, 10)
     for y in range(5, 100, 10)]
print("   cara               ditahan   100 titik baru")
for n, f in CARA:
    g = math.sqrt(sum((f(d, D[:i] + D[i + 1:]) - d[2]) ** 2
                      for i, d in enumerate(D)) / len(D))
    u = math.sqrt(sum((f(p, D) - p[2]) ** 2 for p in U) / len(U))
    print(f"   {n:<17} {g:8.2f} {u:12.2f}")

print("\n3) Kriging tahu kapan ia tidak yakin")
for n, p in (("di atas titik ukur", D[0][:2]), ("di tengah data", (50, 50)),
             ("50 km di luar", (150, 50))):
    v, s = kriging(p, D)
    print(f"   {n:<19}: {v:5.1f} +- {s:.2f}")


def moran(X, W):
    n, m = len(X), sum(X) / len(X)
    t = sum(W.values())
    return n / t * sum(w * (X[a] - m) * (X[b] - m) for (a, b), w
                       in W.items()) / sum((x - m) ** 2 for x in X)


print("\n4) Moran I: mengelompok atau acak?")
W = {(p, q): 1 for p in range(60) for q in range(60)
     if p != q and j(D[p], D[q]) < 15}
X = [d[2] for d in D]
I = moran(X, W)
acak = [moran(r.sample(X, 60), W) for _ in range(999)]
print(f"   data asli {I:.2f}; dari 999 pengacakan terbesar"
      f" {max(acak):.2f}, p = {(1 + sum(v >= I for v in acak)) / 1000}")`
  },

  output: `1) Variogram: makin jauh, makin berbeda
   {'0-10': 0.32, '10-20': 1.66, '20-30': 3.44, '30-40': 8.0, '40-50': 9.78, '50-60': 12.74, '60-70': 13.97}
   model: loncatan 0.2, tinggi 12, jangkauan 40 km

2) Menguji dengan menahan satu titik bergantian
   cara               ditahan   100 titik baru
   rata-rata semua       2.91         2.94
   titik terdekat        0.77         1.02
   IDW pangkat 1         2.14         2.11
   IDW pangkat 2         1.19         1.17
   IDW pangkat 4         0.62         0.73
   kriging               0.29         0.16

3) Kriging tahu kapan ia tidak yakin
   di atas titik ukur :  28.9 +- 0.00
   di tengah data     :  22.3 +- 0.56
   50 km di luar      :  23.3 +- 3.50

4) Moran I: mengelompok atau acak?
   data asli 0.92; dari 999 pengacakan terbesar 0.31, p = 0.001`,

  proyek: [
    {
      nama: 'Menaksir suhu kota dari kota lain (aplikasi cuaca Pemrograman Mobile)',
      isi: `Aplikasi cuaca Flutter-ku mengambil suhu dari Open-Meteo untuk setiap kota. Seandainya satu kota tidak tersedia, bisakah ditaksir dari kota lain? Untuk catatan ini kuambil suhu rata-rata November 2026 di 30 kota Indonesia, lalu kutahan satu kota bergantian.

| Cara | Rata-rata meleset (RMSE) |
|---|---|
| kota terdekat | 1,75 °C |
| IDW pangkat 2 | 1,50 °C |
| rata-rata semua kota | **1,16 °C** |
| IDW pangkat 2, dikoreksi ketinggian | **0,88 °C** |

Hasil baris ketiga membuatku berhenti sebentar. IDW **kalah** dari sekadar rata-rata semua kota. Sebabnya terlihat dari kota yang paling meleset: Malang (446 m) ditaksir 29,3 padahal 25,0, karena tetangga dekatnya Surabaya, di tepi laut. Sebaliknya, Surabaya ditaksir terlalu dingin gara-gara Malang.

Jadi jarak mendatar menyesatkan kalau ketinggiannya berbeda. Setelah semua suhu diubah ke permukaan laut dengan 6,5 derajat per 1.000 meter, lalu dikembalikan, galatnya turun menjadi 0,88.

Batasannya: hanya 30 kota, satu bulan, dan datanya sendiri berasal dari model cuaca berkisi, bukan termometer di setiap kota. Model itu juga sudah memperhitungkan ketinggian. Angka 6,5 adalah nilai standar atmosfer; dari 30 kota ini sendiri kemiringannya sekitar 4,8.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Langsung menginterpolasi tanpa pembanding.',
      kenapa: 'Kadang rata-rata biasa lebih baik.',
      benar: 'Selalu bandingkan dengan rata-rata.'
    },
    {
      salah: 'Mengabaikan ketinggian saat memetakan suhu.',
      kenapa: 'Kota pegunungan merusak tetangganya.',
      benar: 'Koreksi dulu, atau masukkan sebagai penjelas.'
    },
    {
      salah: 'Mewarnai seluruh peta dengan keyakinan yang sama.',
      kenapa: 'Daerah tanpa titik ukur tampak sama pastinya.',
      benar: 'Tampilkan ketidakpastian atau kosongkan.'
    },
    {
      salah: 'Melihat pola di peta lalu langsung menyebutnya mengelompok.',
      kenapa: 'Titik acak pun tampak bergerombol.',
      benar: 'Uji dengan Moran\'s I.'
    }
  ],

  analogi: `Bayangkan menebak **rasa sup di tengah panci** dari beberapa sendok di pinggirnya.

Kalau supnya sudah diaduk, sendok mana pun cukup, dan rata-ratanya paling aman. Kalau belum, sendok yang terdekat lebih berguna. Tetapi kalau ada yang tahu garamnya baru ditabur **di sisi kiri**, pengetahuan itu lebih berharga daripada sepuluh sendok tambahan. Variogram memberi tahu apakah supnya sudah diaduk, dan ketinggian adalah pengetahuan tentang garamnya.`,

  latihan: [
    'Hitung IDW dengan tangan untuk tiga titik berjarak 1, 2, dan 4.',
    'Hitung kemiringan suhu terhadap ketinggian dari data yang tersisa saja, lalu pakai sebagai pengganti 6,5.',
    'Buat data tanpa pola ruang. Apa yang terjadi pada variogram dan Moran\'s I?',
    'Tambahkan titik ukur di tempat yang ketidakpastian krigingnya terbesar. Seberapa besar perbaikannya?'
  ],
  kunci: [
    {
      petunjuk: 'Bobotnya 1 / jarak². Bagi jumlah (nilai × bobot) dengan jumlah bobotnya.',
      jawab: `Misalkan suhunya 30, 26, dan 20 derajat.

| Jarak | Bobot 1/d² | Nilai × bobot |
|---|---|---|
| 1 | 1 | 30 |
| 2 | 0,25 | 6,5 |
| 4 | 0,0625 | 1,25 |
| jumlah | 1,3125 | 37,75 |

Taksiran: 37,75 / 1,3125 = **28,76 derajat**`,
      bahasa: 'python',
      kode: `D = [(1, 30), (2, 26), (4, 20)]; idw = lambda p: sum(v / d ** p for d, v in D) / sum(1 / d ** p for d, _ in D)
for p in (0, 1, 2, 4, 20): print(f"pangkat {p:>2}: {idw(p):.2f} | bobot titik terdekat {1 / sum(1 / d ** p for d, _ in D):.0%}")`,
      keluaran: `pangkat  0: 25.33 | bobot titik terdekat 33%
pangkat  1: 27.43 | bobot titik terdekat 57%
pangkat  2: 28.76 | bobot titik terdekat 76%
pangkat  4: 29.73 | bobot titik terdekat 94%
pangkat 20: 30.00 | bobot titik terdekat 100%`,
      catatan: `**Baca dua ujungnya.** Pangkat 0 menjadi rata-rata biasa. Pangkat yang sangat besar menjadi "ikuti yang terdekat saja".

**Pada pangkat 2, titik terdekat memegang 76% keputusannya.** Kalau alat di titik itu salah ukur, taksirannya ikut salah.`
    },
    {
      petunjuk: '"Data yang tersisa saja" berarti: saat menguji satu kota, kota itu tidak boleh ikut menentukan kemiringannya.',
      bahasa: 'python',
      kode: `import math, random
r = random.Random(6); D = []
for _ in range(30): x, y = r.uniform(0, 100), r.uniform(0, 100); t = r.choice([r.uniform(0, 80), r.uniform(300, 1200)]); D.append((x, y, t, 28 + 2 * math.sin(x / 25) - 4.8 * t / 1000 + r.gauss(0, .4)))
def garis(D): m, n = sum(d[2] for d in D) / len(D), sum(d[3] for d in D) / len(D); return -1000 * sum((d[2] - m) * (d[3] - n) for d in D) / sum((d[2] - m) ** 2 for d in D)
def idw(p, D, g): W = [math.dist(p[:2], d[:2]) ** -2 for d in D]; return sum(w * (d[3] + g * d[2] / 1000) for w, d in zip(W, D)) / sum(W) - g * p[2] / 1000
def galat(cara): return math.sqrt(sum((idw(d, S, cara(S)) - d[3]) ** 2 for i, d in enumerate(D) for S in [D[:i] + D[i + 1:]]) / len(D))
print(f"kemiringan dari semua kota: {garis(D):.2f} derajat per 1.000 m"); K = [garis(D[:i] + D[i + 1:]) for i in range(30)]; print(f"kalau satu kota disisihkan: {min(K):.2f} sampai {max(K):.2f}")
for nama, c in (("tanpa koreksi", lambda S: 0), ("koreksi 6,5", lambda S: 6.5), ("kemiringan dari yang tersisa", garis)): print(f"{nama:<29}: galat {galat(c):.2f} derajat")`,
      keluaran: `kemiringan dari semua kota: 4.56 derajat per 1.000 m
kalau satu kota disisihkan: 4.37 sampai 4.70
tanpa koreksi                : galat 2.26 derajat
koreksi 6,5                  : galat 0.96 derajat
kemiringan dari yang tersisa : galat 0.69 derajat`,
      catatan: `**Kemiringan dari data sendiri lebih cocok di sini,** karena data buatannya memang dibuat dengan 4,8, bukan 6,5. Angka 6,5 adalah rata-rata atmosfer bebas; di permukaan tanah nilainya bisa berbeda menurut tempat dan musim.

**Kenapa harus dari yang tersisa?** Kalau kota yang diuji ikut menentukan kemiringannya, ia ikut membantu menebak dirinya sendiri, dan galatnya tampak lebih kecil dari yang sebenarnya.

**Kalau datanya sedikit atau semua kotanya setinggi yang sama,** kemiringannya tidak bisa dihitung dengan baik. Di situlah 6,5 lebih aman.`
    },
    {
      petunjuk: 'Acak saja letak nilainya. Apa yang tersisa dari hubungan "dekat berarti mirip"?',
      bahasa: 'python',
      kode: `import math, random
r = random.Random(4); P = [(r.uniform(0, 100), r.uniform(0, 100)) for _ in range(80)]; pola = [25 + 5 * math.sin(x / 18) * math.cos(y / 22) for x, y in P]; acak = pola[:]; r.shuffle(acak)
def variogram(X):
    E = {}
    for i in range(80):
        for j in range(i): E.setdefault(int(math.dist(P[i], P[j]) // 10), []).append((X[i] - X[j]) ** 2 / 2)
    return [round(sum(E[k]) / len(E[k]), 1) for k in range(6)]
W = [(i, j) for i in range(80) for j in range(80) if i != j and math.dist(P[i], P[j]) < 15]
def moran(X): m = sum(X) / 80; return 80 / len(W) * sum((X[a] - m) * (X[b] - m) for a, b in W) / sum((x - m) ** 2 for x in X)
for nama, X in (("berpola", pola), ("diacak", acak)): I = moran(X); q = [moran(r.sample(X, 80)) for _ in range(499)]; print(f"{nama:<8} variogram {variogram(X)} | Moran I {I:+.2f}, p = {(1 + sum(v >= I for v in q)) / 500}")`,
      keluaran: `berpola  variogram [0.3, 1.5, 3.7, 7.1, 10.8, 12.1] | Moran I +0.93, p = 0.002
diacak   variogram [6.8, 7.8, 7.7, 7.8, 7.4, 7.5] | Moran I +0.01, p = 0.342`,
      catatan: `**Variogramnya mendatar sejak jarak terdekat.** Titik yang bertetangga sama berbedanya dengan titik yang berjauhan. Seluruhnya "loncatan", tanpa jangkauan.

**Moran's I mendekati nol,** dan nilai p-nya besar.

**Artinya untuk interpolasi:** tidak ada gunanya. Taksiran terbaik di mana pun adalah rata-rata semuanya. Kriging akan sampai pada kesimpulan itu sendiri dan memberi simpangan baku yang sama besar di mana-mana. IDW tidak: ia tetap menggambar bukit dan lembah yang tidak ada.

**Karena itu periksa variogramnya sebelum menggambar peta.**`
    },
    {
      petunjuk: 'Pilih titik baru satu per satu: hitung simpangan baku kriging di seluruh peta, taruh alat di yang terbesar, lalu ulangi.',
      bahasa: 'python',
      kode: `import math, random
medan = lambda x, y: 25 + 5 * math.sin(x / 18) * math.cos(y / 22) - .03 * y; g = lambda h: 0 if h == 0 else .05 + 12 * (1 - math.exp(-(h / 30) ** 2))
def balik(A):
    n = len(A); M = [r[:] + [float(i == j) for j in range(n)] for i, r in enumerate(A)]
    for i in range(n):
        p = max(range(i, n), key=lambda k: abs(M[k][i])); M[i], M[p] = M[p], M[i]; f = M[i][i]; M[i] = [v / f for v in M[i]]
        for k in range(n):
            if k != i and M[k][i]: f = M[k][i]; M[k] = [a - f * b for a, b in zip(M[k], M[i])]
    return [r[n:] for r in M]
def kriging(D, U):
    B = balik([[g(math.dist(a[:2], b[:2])) for b in D] + [1] for a in D] + [[1] * len(D) + [0]]); H = []
    for u in U: b = [g(math.dist(u, d[:2])) for d in D] + [1]; w = [sum(p * q for p, q in zip(r, b)) for r in B]; H.append((sum(p * d[2] for p, d in zip(w, D)), math.sqrt(max(0, sum(p * q for p, q in zip(w, b))))))
    return H
U = [(x, y) for x in range(5, 100, 10) for y in range(5, 100, 10)]; r = random.Random(8); D = [(x, y, medan(x, y)) for x, y in ((r.uniform(0, 70), r.uniform(0, 70)) for _ in range(20))]
nilai = lambda D: (lambda H: f"galat {math.sqrt(sum((v - medan(*u)) ** 2 for (v, _), u in zip(H, U)) / 100):.2f}, simpangan baku terbesar {max(s for _, s in H):.2f}")(kriging(D, U))
print("20 titik awal              :", nilai(D)); E = D[:]; letak = []
for _ in range(5): H = kriging(E, U); u = U[max(range(100), key=lambda i: H[i][1])]; letak.append(u); E.append((*u, medan(*u)))
print("+5 di tempat paling tak yakin:", nilai(E), letak); print("+5 di tempat acak          :", nilai(D + [(x, y, medan(x, y)) for x, y in ((r.uniform(0, 100), r.uniform(0, 100)) for _ in range(5))]))`,
      keluaran: `20 titik awal              : galat 1.23, simpangan baku terbesar 3.86
+5 di tempat paling tak yakin: galat 0.67, simpangan baku terbesar 2.49 [(95, 95), (55, 95), (95, 55), (95, 5), (5, 95)]
+5 di tempat acak          : galat 1.01, simpangan baku terbesar 3.70`,
      catatan: `**Titik barunya langsung menuju sudut yang kosong.** Data awalnya hanya menutupi sebagian peta, dan kriging tahu itu tanpa pernah melihat nilai yang sebenarnya.

**Yang menarik: simpangan bakunya tidak bergantung pada nilainya,** hanya pada letak titik dan variogramnya. Jadi jaringan alat ukur bisa dirancang **sebelum** satu pun alat dipasang.

**Pilih satu per satu, bukan lima sekaligus.** Kalau lima titik dengan simpangan terbesar dipilih bersamaan, semuanya bertetangga di sudut yang sama.`
    }
  ]
});

TOPICS.push({
  id: 'sig-web',
  judul: 'Peta Web, Rute & Privasi Lokasi',
  kategori: 'sig',
  tag: ['peta web', 'tile', 'leaflet', 'geocoding', 'rute jalan', 'privasi lokasi', 'OpenStreetMap'],
  ringkas: 'Bagaimana peta di browser dimuat sepotong demi sepotong, kenapa garis lurus bukan jarak tempuh, dan kenapa koordinat rumah perlu dijaga.',

  fungsi: `**Membangun fitur peta di aplikasi yang cepat, jujur soal jarak, dan tidak membocorkan alamat orang.**

Terpakai di:

- **Pesan antar** — pilih titik, hitung jarak, tampilkan rute
- **Pencarian lokasi** — alamat menjadi koordinat dan sebaliknya
- **Dasbor wilayah** — peta warna per kecamatan
- **Data terbuka** — membagikan data lokasi tanpa membuka identitas`,

  feynman: {
    inti: `Peta dunia lengkap sampai tingkat gang tidak muat di ponselmu. Jadi peta dipotong seperti **ubin lantai**. Saat kamu melihat satu kampung, hanya belasan ubin yang diambil. Geser sedikit, beberapa ubin baru datang.

Lalu soal jarak. Di peta, rumahmu dan warung di seberang sungai hanya terpisah 300 meter. Tetapi jembatannya jauh. Burung menempuh 300 meter, kamu menempuh 1,5 km.

Dan soal rahasia. "Titik di peta" terdengar tidak berbahaya. Tetapi titik tempat seseorang menunggu cuciannya adalah **rumahnya**. Tanpa nama pun, titik itu sudah menunjuk orang.`,
    istilah: [
      { awam: 'potongan gambar peta 256 × 256 piksel', teknis: 'petak (tile)' },
      { awam: 'alamat menjadi koordinat', teknis: 'geocoding' },
      { awam: 'koordinat menjadi alamat', teknis: 'reverse geocoding' },
      { awam: 'jarak jalan dibagi garis lurus', teknis: 'faktor kelokan (detour factor)' },
      { awam: 'setiap orang tersembunyi di antara k orang', teknis: 'k-anonimitas' }
    ],
    uji: [
      'Kenapa menambah satu tingkat zoom melipatgandakan petak empat kali?',
      'Kenapa kurir terdekat menurut garis lurus bisa bukan yang tercepat?',
      'Kenapa menghapus nama belum cukup untuk menyamarkan data lokasi?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung alamat petak, membandingkan garis lurus dengan jalan, dan mengurangi risiko data lokasi.',
    alat: ['Leaflet', 'OpenStreetMap', 'OSRM atau layanan rute lain'],
    langkah: [
      { judul: 'Pilih sumber petanya',
        isi: `Baca syarat pemakaiannya dan cantumkan atribusinya.` },
      { judul: 'Batasi panggilan ke layanan luar',
        isi: `Tunda saat pin masih digeser, dan simpan hasil yang sama.` },
      { judul: 'Hitung ulang di server',
        isi: `Jarak dan ongkos dari browser bisa diubah pengguna.` },
      { judul: 'Pakai jarak jalan untuk keputusan',
        isi: `Garis lurus hanya untuk menyaring kandidat.` },
      { judul: 'Tentukan umur dan ketelitian data lokasi',
        isi: `Simpan secukupnya, hapus setelah tidak perlu.` }
    ],
    cek: [
      'Atribusi peta tampil',
      'Panggilan geocoding dibatasi',
      'Ongkos dihitung di server',
      'Pengguna tahu koordinatnya dikirim ke mana'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — sungai, dua jembatan, dan rute 1,5 km',

  konsep: `
**Petak**

Zoom 0: seluruh dunia dalam satu petak. Setiap tingkat membelah petak menjadi empat, jadi zoom z punya 4^z petak. Alamatnya z/x/y. Proyeksinya Web Mercator. Petak bisa berupa gambar jadi atau **vektor**, yang digambar di perangkat sehingga bisa diputar dan diganti gayanya.

**Geocoding**

Nominatim, layanan bersama milik OpenStreetMap, membatasi pemakaian paling banyak satu permintaan per detik dan melarang pelengkapan otomatis saat mengetik. Untuk pemakaian besar, jalankan server sendiri atau pakai layanan berbayar.

**Rute**

Jalan menjadi graf: persimpangan adalah simpul, ruas jalan adalah sisi dengan waktu tempuh. A* memakai garis lurus sebagai petunjuk arah, sehingga lebih sedikit simpul yang dibuka. Layanan rute sungguhan menghitung jalan pintas lebih dulu supaya menjawab dalam milidetik.

**Peta warna (koroplet)**

Warnai menurut **rasio** (per penduduk atau per km²), bukan jumlah mentah. Kalau tidak, petanya hanya menunjukkan di mana orang banyak tinggal.

**Privasi lokasi**

- **Kurangi ketelitian** — bulatkan sebelum dibagikan
- **Gabungkan** — tampilkan jumlah per kelurahan, sembunyikan yang terlalu kecil
- **Batasi umurnya** — titik jemput tidak perlu disimpan selamanya
- **Jejak lebih rawan daripada titik** — beberapa titik dan waktu biasanya cukup untuk mengenali seseorang

Data lokasi yang bisa dikaitkan dengan orang termasuk data pribadi menurut UU 27/2022.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`n = 2 ** z
y = math.log(math.tan(math.radians(lat)) + 1
             / math.cos(math.radians(lat)))
return int((lon + 180) / 360 * n), int((1 - y / math.pi) / 2 * n)`,
      penjelasan: `
**Bagian 1**: di zoom 18, satu piksel mewakili 0,59 meter di Surabaya.

**Bagian 2**: seluruh dunia sampai zoom 18 butuh 91 miliar petak, sedangkan satu layar hanya sekitar 20. Itu sebabnya peta tidak pernah diunduh lengkap.

**Bagian 3**: di kota berpetak dengan sungai, jarak jalan biasanya 1,34 kali garis lurus. Kasus terburuknya 4,2 kali: lurus 361 meter, jalannya 1.500. A* membuka 109 simpul, Dijkstra 309, dengan jarak yang sama.

**Bagian 4**: memilih kurir menurut garis lurus keliru 20 dari 200 kali, dan rata-rata menambah 200 meter.

**Bagian 5**: dengan empat angka di belakang koma, 99,2% rumah sendirian di petaknya. Dengan dua angka, 0,6%. Rumahnya buatan dan cukup rapat; di desa, dua angka pun mungkin belum cukup.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Peta di web: petak (tile), rute jalan lawan
# garis lurus, dan menyamarkan lokasi.
# ============================================
import heapq
import math
import random


def petak(lat, lon, z):
    n = 2 ** z
    y = math.log(math.tan(math.radians(lat)) + 1
                 / math.cos(math.radians(lat)))
    return int((lon + 180) / 360 * n), int((1 - y / math.pi) / 2 * n)


print("1) Alamat petak untuk Surabaya")
for z in (0, 5, 10, 14, 18):
    m = 156543.03 * math.cos(math.radians(-7.2575)) / 2 ** z
    print(f"   zoom {z:2}: petak {petak(-7.2575, 112.7521, z)},"
          f" {m:10.2f} m per piksel")

print("\n2) Banyak petak")
print(f"   seluruh dunia zoom 0-14: {sum(4 ** z for z in range(15)):,}")
print(f"   seluruh dunia zoom 0-18: {sum(4 ** z for z in range(19)):,}")
print(f"   satu layar 1024 x 768  : paling banyak {(4 + 1) * (3 + 1)}")

r = random.Random(3)
N = 25
print("\n3) Kota 25 x 25 blok dengan sungai dan dua jembatan")
G = {}


def sisi(a, b, w):
    G.setdefault(a, []).append((b, w))
    G.setdefault(b, []).append((a, w))


for i in range(N):
    for j in range(N):
        if i + 1 < N and (i != 12 or j in (5, 19)):
            sisi((i, j), (i + 1, j), 100)
        if j + 1 < N:
            sisi((i, j), (i, j + 1), 100)


def rute(a, b, bantu):
    """A*: bantu = 0 menjadi Dijkstra."""
    f = lambda p: bantu * 100 * math.dist(p, b)
    A, D, n = [(f(a), 0, a)], {a: 0}, 0
    while A:
        _, d, p = heapq.heappop(A)
        if d > D[p]:
            continue
        n += 1
        if p == b:
            return d, n
        for q, w in G[p]:
            if d + w < D.get(q, 1e18):
                D[q] = d + w
                heapq.heappush(A, (d + w + f(q), d + w, q))


P = [((r.randrange(N), r.randrange(N)), (r.randrange(N), r.randrange(N)))
     for _ in range(300)]
P = [(a, b) for a, b in P if a != b]
R = [(rute(a, b, 0), rute(a, b, 1), 100 * math.dist(a, b)) for a, b in P]
rasio = sorted(d[0] / g for d, _, g in R)
print(f"   jalan / garis lurus: median {rasio[len(R) // 2]:.2f},"
      f" terbesar {rasio[-1]:.1f}")
i = max(range(len(R)), key=lambda i: R[i][0][0] / R[i][2])
print(f"   terburuk {P[i]}: lurus {R[i][2]:.0f} m, jalan"
      f" {R[i][0][0]} m")
print(f"   simpul dibuka: Dijkstra {sum(a[1] for a, _, _ in R) / len(R):.0f}"
      f", A* {sum(b[1] for _, b, _ in R) / len(R):.0f}; jarak sama:",
      all(a[0] == b[0] for a, b, _ in R))

print("\n4) Kurir terdekat menurut garis lurus, benarkah?")
salah = lebih = 0
for _ in range(200):
    p = (r.randrange(N), r.randrange(N))
    K = r.sample([q for q in G if q != p], 5)
    lurus = min(K, key=lambda k: math.dist(k, p))
    d = {k: rute(k, p, 1)[0] for k in K}
    if d[lurus] > min(d.values()):
        salah += 1
        lebih += d[lurus] - min(d.values())
print(f"   memilih kurir yang keliru {salah} dari 200 kali,"
      f" rata-rata {lebih / salah:.0f} m lebih jauh")

print("\n5) Menyamarkan rumah dengan membulatkan koordinat")
rumah = [(r.gauss(0, .02), r.gauss(0, .02)) for _ in range(5000)]
for d in (4, 3, 2):
    H = {}
    for a, b in rumah:
        k = (round(a, d), round(b, d))
        H[k] = H.get(k, 0) + 1
    s = sum(v for v in H.values() if v == 1)
    print(f"   {d} angka (~{111000 * 10 ** -d:5.0f} m): {s / 5000:5.1%}"
          f" rumah sendirian di petaknya")`
  },

  output: `1) Alamat petak untuk Surabaya
   zoom  0: petak (0, 0),  155288.87 m per piksel
   zoom  5: petak (26, 16),    4852.78 m per piksel
   zoom 10: petak (832, 532),     151.65 m per piksel
   zoom 14: petak (13323, 8523),       9.48 m per piksel
   zoom 18: petak (213175, 136370),       0.59 m per piksel

2) Banyak petak
   seluruh dunia zoom 0-14: 357,913,941
   seluruh dunia zoom 0-18: 91,625,968,981
   satu layar 1024 x 768  : paling banyak 20

3) Kota 25 x 25 blok dengan sungai dan dua jembatan
   jalan / garis lurus: median 1.34, terbesar 4.2
   terburuk ((10, 10), (13, 12)): lurus 361 m, jalan 1500 m
   simpul dibuka: Dijkstra 309, A* 109; jarak sama: True

4) Kurir terdekat menurut garis lurus, benarkah?
   memilih kurir yang keliru 20 dari 200 kali, rata-rata 200 m lebih jauh

5) Menyamarkan rumah dengan membulatkan koordinat
   4 angka (~   11 m): 99.2% rumah sendirian di petaknya
   3 angka (~  111 m): 42.4% rumah sendirian di petaknya
   2 angka (~ 1110 m):  0.6% rumah sendirian di petaknya`,

  proyek: [
    {
      nama: 'Peta jemput laundry: dua hal yang ingin kuperbaiki (proyek Manajemen Proyek Informatika)',
      isi: `Aplikasi laundry kelompokku memakai Leaflet dan OpenStreetMap. Pelanggan menggeser pin ke rumahnya, dan jaraknya dihitung di server. Dua keputusan itu sudah tepat: ongkosnya tidak bisa diubah dari browser. Setelah menulis topik ini, ada dua hal yang kulihat lain.

**Garis lurus menguntungkan pelanggan.** Ongkosnya dihitung dari jarak garis lurus. Seandainya jarak jalan 1,34 kali lebih jauh, seperti kota buatan di atas, dan ongkosnya dihitung dari jalan, 95% titik dalam 10 km akan membayar lebih, rata-rata Rp4.500. Dari yang sekarang gratis, 43% tidak gratis lagi. Ini tidak otomatis salah: garis lurus mudah dijelaskan dan tidak butuh layanan rute. Tetapi pemilik usaha perlu tahu bahwa selisih itu **ditanggung kurirnya**.

**Koordinat rumah dikirim ke pihak ketiga.** Setiap kali pin dilepas atau peta diklik, browser meminta nama alamat ke Nominatim. Itu berarti lokasi rumah pelanggan sampai ke server di luar aplikasi, dan pelanggan yang mengklik berkali-kali bisa melewati batas satu permintaan per detik.

Perbaikan yang akan kulakukan:

- Tunggu sekitar satu detik setelah pin berhenti, baru bertanya
- Beri tahu pelanggan bahwa pencarian alamat memakai layanan OpenStreetMap
- Lewatkan lewat server sendiri dan simpan jawabannya, supaya titik yang sama tidak ditanyakan dua kali

Dua hal sudah baik sejak awal. Basis data aplikasinya tidak menyimpan koordinat, hanya alamat dan jaraknya. Dan kalau layanan alamatnya gagal, pelanggan tetap bisa mengetik sendiri.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mempercayai jarak yang dikirim browser.',
      kenapa: 'Pengguna bisa mengubahnya menjadi nol.',
      benar: 'Kirim koordinatnya, hitung di server.'
    },
    {
      salah: 'Memanggil geocoding di setiap gerakan pin.',
      kenapa: 'Melanggar batas layanan dan bisa diblokir.',
      benar: 'Tunda dan simpan hasilnya.'
    },
    {
      salah: 'Menjanjikan waktu tiba dari garis lurus.',
      kenapa: 'Sungai dan jalan searah tidak terlihat.',
      benar: 'Pakai jarak jalan, atau sebut "perkiraan".'
    },
    {
      salah: 'Membagikan data lokasi setelah menghapus nama.',
      kenapa: 'Titik rumah sudah menunjuk orangnya.',
      benar: 'Bulatkan atau gabungkan per wilayah.'
    }
  ],

  analogi: `Bayangkan memberi tahu orang letak rumahmu lewat **telepon umum yang ramai**.

"Di kota ini" aman diucapkan keras-keras. "Di kelurahan ini" masih boleh. "Gang ketiga, pagar hijau, nomor 12" sebaiknya hanya untuk kurir yang memang akan datang. Isinya sama-sama lokasi; yang berbeda adalah **berapa banyak orang lain yang cocok** dengan keterangan itu. Aplikasi yang baik bertanya dulu, siapa yang sedang mendengarkan.`,

  latihan: [
    'Hitung alamat petak kotamu di zoom 12 dan buka gambarnya di OpenStreetMap.',
    'Tambahkan jembatan ketiga pada bagian 3. Seberapa besar kasus terburuknya turun?',
    'Tulis penunda (debounce) satu detik untuk kejadian klik peta.',
    'Bulatkan titik di data dengan sedikit rumah. Ketelitian berapa yang menyisakan sedikitnya lima rumah per petak?'
  ],
  kunci: [
    {
      petunjuk: 'Alamatnya z/x/y. Bagian x dari bujur, bagian y dari lintang lewat rumus Mercator.',
      bahasa: 'python',
      kode: `import math
def petak(lat, lon, z): n = 2 ** z; y = math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))); return int((lon + 180) / 360 * n), int((1 - y / math.pi) / 2 * n)
def sudut(x, y, z): n = 2 ** z; return round(math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * y / n)))), 4), round(x / n * 360 - 180, 4)
for nama, p in (("Bandung", (-6.9175, 107.6191)), ("Makassar", (-5.1477, 119.4327))):
    x, y = petak(*p, 12); print(f"{nama}: https://tile.openstreetmap.org/12/{x}/{y}.png"); print(f"   memuat lintang {sudut(x, y + 1, 12)[0]} sampai {sudut(x, y, 12)[0]}, bujur {sudut(x, y, 12)[1]} sampai {sudut(x + 1, y, 12)[1]}")`,
      keluaran: `Bandung: https://tile.openstreetmap.org/12/3272/2126.png
   memuat lintang -6.9264 sampai -6.8392, bujur 107.5781 sampai 107.666
Makassar: https://tile.openstreetmap.org/12/3406/2106.png
   memuat lintang -5.1785 sampai -5.0909, bujur 119.3555 sampai 119.4434`,
      catatan: `**Periksa dirimu sendiri:** lintang dan bujur kotanya harus berada di dalam rentang yang tercetak.

**Kalau yang muncul laut kosong,** biasanya x dan y tertukar, atau tanda minus lintangnya hilang.

**Satu petak zoom 12 lebarnya sekitar 10 km,** jadi kota besar terbagi menjadi beberapa petak.

**Buka satu dua petak saja untuk belajar.** Server itu milik bersama; mengunduh ribuan petak sekaligus dilarang oleh aturannya.`
    },
    {
      petunjuk: 'Pakai pasangan titik yang sama sebelum dan sesudah, supaya yang berubah hanya jembatannya.',
      bahasa: 'python',
      kode: `import math, random
from collections import deque
N = 25; r = random.Random(3); P = [(a, b) for a, b in (((r.randrange(N), r.randrange(N)), (r.randrange(N), r.randrange(N))) for _ in range(300)) if a != b]
def jarak(a, jembatan):
    D, Q = {a: 0}, deque([a])
    while Q:
        i, j = Q.popleft()
        for p in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
            if 0 <= p[0] < N and 0 <= p[1] < N and p not in D and ({i, p[0]} != {12, 13} or j in jembatan): D[p] = D[i, j] + 100; Q.append(p)
    return D
def nilai(J): R = [(jarak(a, J)[b], a, b) for a, b in P]; k = [d / (100 * math.dist(a, b)) for d, a, b in R]; i = k.index(max(k)); return f"terburuk {max(k):.2f} kali garis lurus {R[i][1:]}, median {sorted(k)[len(k) // 2]:.2f}, jumlah jarak {sum(d for d, *_ in R) / 1000:.0f} km"
for J in ((5, 19), (5, 12, 19), (5, 19, 24), (0, 5, 19)): print(f"jembatan di {str(J):<12}", nilai(J))
print("letak ketiga yang paling mengurangi jumlah jarak:", min(range(N), key=lambda j: sum(jarak(a, (5, 19, j))[b] for a, b in P[:80])))`,
      keluaran: `jembatan di (5, 19)      terburuk 4.16 kali garis lurus ((10, 10), (13, 12)), median 1.34, jumlah jarak 522 km
jembatan di (5, 12, 19)  terburuk 2.67 kali garis lurus ((12, 1), (16, 2)), median 1.33, jumlah jarak 503 km
jembatan di (5, 19, 24)  terburuk 4.16 kali garis lurus ((10, 10), (13, 12)), median 1.34, jumlah jarak 519 km
jembatan di (0, 5, 19)   terburuk 4.16 kali garis lurus ((10, 10), (13, 12)), median 1.34, jumlah jarak 520 km
letak ketiga yang paling mengurangi jumlah jarak: 13`,
      catatan: `**Di tengah, kasus terburuknya turun paling banyak,** karena di sanalah jarak ke jembatan terdekat paling jauh.

**Mediannya hampir tidak bergerak.** Sebagian besar perjalanan tidak terhalang sungai atau memang sudah dekat jembatan. Rata-rata menyembunyikan orang yang paling dirugikan.

**Jembatan di ujung kurang berguna,** walaupun biayanya mungkin sama. Letak lebih menentukan daripada jumlah.`
    },
    {
      petunjuk: 'Setiap klik membatalkan penunda sebelumnya. Yang dikirim hanya yang terakhir, setelah satu detik tenang.',
      bahasa: 'js',
      kode: `function tunda(kerja, ms, jam = { pasang: setTimeout, batal: clearTimeout }) {
  let t;
  return (...isi) => { jam.batal(t); t = jam.pasang(() => kerja(...isi), ms); };
}
// jam palsu supaya hasilnya pasti dan ujinya tidak perlu menunggu
let kini = 0, antre = [], no = 0;
const jam = { pasang: (f, ms) => { antre.push({ f, pada: kini + ms, no: ++no }); return no; }, batal: n => { antre = antre.filter(a => a.no !== n); } };
const sampai = t => { antre.sort((a, b) => a.pada - b.pada); while (antre.length && antre[0].pada <= t) { const a = antre.shift(); kini = a.pada; a.f(); } kini = t; };

const minta = [];
const klik = tunda(p => minta.push(\`\${kini} ms: cari alamat \${p}\`), 1000, jam);
for (const [t, p] of [[0, 'A'], [200, 'B'], [450, 'C'], [3000, 'D'], [3900, 'E']]) { sampai(t); klik(p); }
sampai(10000);
console.log('5 klik menjadi', minta.length, 'permintaan'); minta.forEach(m => console.log('  ' + m));`,
      keluaran: `5 klik menjadi 2 permintaan
  1450 ms: cari alamat C
  4900 ms: cari alamat E`,
      catatan: `**Klik A dan B tidak pernah dikirim,** karena C menyusul sebelum satu detik. Yang dilayani adalah niat terakhir pengguna.

**Bedanya dengan pembatas (throttle):** pembatas mengirim paling banyak sekali setiap detik **selama** pengguna mengklik. Untuk mengetik alamat, pakai penunda. Untuk peta yang sedang digeser, pakai pembatas.

**Penunda tidak menjamin urutan jawaban.** Kalau jawaban C datang setelah jawaban E, layar menampilkan yang salah. Beri nomor pada setiap permintaan, lalu abaikan jawaban yang bukan nomor terakhir.

**Tampilkan tanda "mencari…" sejak klik pertama,** supaya satu detik itu tidak terasa seperti macet.`
    },
    {
      petunjuk: 'Hitung untuk setiap petak berapa rumah di dalamnya, lalu cari ukuran yang paling halus dengan isi terkecil lima.',
      bahasa: 'python',
      kode: `import random
from collections import Counter
r = random.Random(3); KOTA = [(r.gauss(0, .02), r.gauss(0, .02)) for _ in range(5000)]; DESA = [(r.gauss(0, .02), r.gauss(0, .02)) for _ in range(150)]
def periksa(R, d): C = Counter((round(a, d), round(b, d)) for a, b in R); return sum(v for v in C.values() if v < 5) / len(R)
for nama, R in (("5.000 rumah", KOTA), ("150 rumah", DESA)): print(f"{nama}: di petak berisi kurang dari 5 rumah ->", ", ".join(f"{d} angka (~{111000 * 10 ** -d:.0f} m) {periksa(R, d):.0%}" for d in (3, 2, 1, 0)))
def belah(R, k=5):                                                    # belah dua di tengah selama kedua sisinya masih berisi 5
    if len(R) < 2 * k: return [R]
    s = max((0, 1), key=lambda s: max(p[s] for p in R) - min(p[s] for p in R)); R = sorted(R, key=lambda p: p[s]); m = len(R) // 2; return belah(R[:m]) + belah(R[m:])
sisi = lambda K: max(max(p[s] for p in K) - min(p[s] for p in K) for s in (0, 1)) * 111
for nama, R in (("5.000 rumah", KOTA), ("150 rumah", DESA)): H = belah(R); L = sorted(map(sisi, H)); print(f"petak menyesuaikan, {nama}: {len(H)} petak, isi terkecil {min(map(len, H))}, sisi biasanya {L[len(L) // 2]:.2f} km, terlebar {L[-1]:.1f} km")`,
      keluaran: `5.000 rumah: di petak berisi kurang dari 5 rumah -> 3 angka (~111 m) 94%, 2 angka (~1110 m) 2%, 1 angka (~11100 m) 0%, 0 angka (~111000 m) 0%
150 rumah: di petak berisi kurang dari 5 rumah -> 3 angka (~111 m) 100%, 2 angka (~1110 m) 59%, 1 angka (~11100 m) 3%, 0 angka (~111000 m) 0%
petak menyesuaikan, 5.000 rumah: 904 petak, isi terkecil 5, sisi biasanya 0.25 km, terlebar 3.6 km
petak menyesuaikan, 150 rumah: 22 petak, isi terkecil 5, sisi biasanya 1.99 km, terlebar 4.0 km`,
      catatan: `**Untuk data yang sedikit, pembulatannya harus jauh lebih kasar.** Dua angka di belakang koma hampir aman di kota (tersisa 2%), tetapi di desa lebih dari separuh rumahnya masih mudah dikenali. Satu angka pun masih menyisakan 3%, dan nol angka (111 km) tidak ada gunanya lagi sebagai peta.

**Pembulatan yang seragam selalu merugikan salah satu pihak:** terlalu kasar di tempat ramai, atau terlalu rinci di tempat sepi.

**Petak yang menyesuaikan diri** membelah selama isinya masih cukup, jadi setiap petak dijamin berisi sedikitnya lima rumah.

**Lima rumah belum tentu aman.** Kalau kelima rumah itu sama-sama memesan obat yang sama, rahasianya tetap terbuka.`
    }
  ]
});

/* ============================================================
   TAMBAHAN 26 Desember 2026 — perancangan dan produksi peta
   disebut di deskripsi resmi Kurikulum 2021 tetapi belum ada di
   sini. Rujukan: Slocum dkk., Thematic Cartography and
   Geovisualization; Brewer, Designing Better Maps; dokumentasi
   QGIS. Langkah di QGIS ditulis dari dokumentasinya dan BELUM
   dicoba di komputer ini. Data peta di contoh adalah rekaan.
   ============================================================ */

TOPICS.push({
  id: 'sig-kartografi',
  judul: 'Merancang Peta Tematik',
  kategori: 'sig',
  tag: ['kartografi', 'peta tematik', 'choropleth', 'klasifikasi data', 'skala peta', 'legenda', 'QGIS'],
  ringkas: 'Peta yang benar datanya masih bisa menipu lewat warna, pembagian kelas, dan pertanyaan "per apa?". Semua itu keputusan pembuatnya.',

  fungsi: `**Menyajikan data berlokasi supaya pembaca menyimpulkan hal yang benar dalam beberapa detik.**

Terpakai di:

- **Kesehatan** — di mana kasusnya paling sering, bukan paling banyak
- **Pemilu dan sensus** — wilayah luas bukan berarti banyak orang
- **Laporan skripsi** — peta yang bisa dibaca saat dicetak hitam putih
- **Berita** — peta yang dilihat hanya sekilas`,

  feynman: {
    inti: `Seseorang menunjukkan peta: "Daerah gelap adalah tempat paling berbahaya!" Kamu perhatikan, dan daerah gelapnya adalah **kota-kota besar**. Tentu saja kasusnya banyak. Orangnya juga banyak.

Peta itu tidak berbohong. Setiap angkanya benar. Tetapi yang sebenarnya digambar adalah peta **jumlah penduduk**, dengan judul yang salah.

Membuat peta berarti membuat keputusan: dihitung per apa, dibagi berapa kelas, diwarnai bagaimana. Setiap keputusan mengubah kesimpulan pembacanya.`,
    istilah: [
      { awam: 'peta yang mewarnai wilayah menurut angka', teknis: 'peta choropleth' },
      { awam: 'perbandingan jarak di kertas dan di tanah', teknis: 'skala' },
      { awam: 'angka dibagi penduduk atau luas', teknis: 'normalisasi' },
      { awam: 'batas kelas mengikuti kelompok alami data', teknis: 'Jenks (natural breaks)' },
      { awam: 'warna dari terang ke gelap untuk sedikit ke banyak', teknis: 'skema warna berurutan' }
    ],
    uji: [
      'Kenapa peta jumlah kasus sering sama dengan peta penduduk?',
      'Kapan kelas sama lebar menyembunyikan hampir semua perbedaan?',
      'Kenapa warna pelangi buruk untuk angka?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih normalisasi, pembagian kelas, dan warna yang tepat, lalu menyusun tata letak peta yang lengkap.',
    alat: ['QGIS', 'ColorBrewer untuk memilih warna', 'Python'],
    langkah: [
      { judul: 'Tulis satu kalimat kesimpulannya',
        isi: `Peta dibuat untuk kalimat itu.` },
      { judul: 'Normalkan angkanya',
        isi: `Per penduduk atau per luas.` },
      { judul: 'Pilih kelas dan warnanya',
        isi: `Di QGIS lewat Properties, Symbology, Graduated.` },
      { judul: 'Susun tata letak',
        isi: `Lewat Project, New Print Layout: judul, legenda, skala, arah utara, sumber.` },
      { judul: 'Uji ke orang lain',
        isi: `Minta ia menyebut kesimpulannya setelah lima detik.` }
    ],
    cek: [
      'Judul menyebut apa, di mana, kapan, dan per apa',
      'Terbaca saat dicetak hitam putih',
      'Daerah tanpa data dibedakan dari nol',
      'Sumber data dan proyeksinya ditulis'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — lima belas daerah yang terlihat sama',

  konsep: `
**Skala**

1:25.000 berarti 1 cm di kertas adalah 25.000 cm di tanah. Skala **besar** berarti daerahnya sempit dan rinci. Pada 1:250.000, garis setebal 0,3 mm sudah menutupi 75 meter, jadi ketelitian GPS lima meter tidak ada gunanya di sana.

Skala berupa angka menjadi salah begitu petanya diperbesar atau difotokopi. Skala **batang** ikut membesar, jadi lebih aman.

**Membagi kelas**

| Cara | Baik untuk | Bahayanya |
|---|---|---|
| sama lebar | data yang tersebar rata | satu nilai ekstrem menelan semuanya |
| sama banyak | peringkat | nilai yang jauh berbeda sekelas |
| Jenks | satu peta | tidak bisa dibandingkan dengan peta lain |
| batas bermakna | ada patokan resmi | harus dijelaskan |

**Warna**

- Angka dari sedikit ke banyak: satu warna, terang ke gelap
- Ada titik tengah (naik atau turun): dua warna berlawanan, terang di tengah
- Jenis tanpa urutan: warna berbeda dengan gelap yang setara

Sebagian orang, di beberapa populasi sampai 8% laki-laki, sulit membedakan merah dan hijau, jadi jangan mengandalkan pasangan itu.

**Pilihan selain mewarnai wilayah**

Untuk **jumlah**, lingkaran sebanding lebih jujur daripada mewarnai wilayah, karena wilayah yang luas menarik mata walaupun kosong. Yang disebandingkan adalah luas lingkarannya.

**Tata letak**

Judul, peta, legenda, skala, arah utara, sumber, tanggal, dan proyeksi. Buang bingkai, bayangan, dan hiasan yang tidak menjawab pertanyaan pembaca. Proyeksinya sendiri dibahas di Sistem Koordinat.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`laju = kasus / warga * 1000
jari_jari = math.sqrt(nilai / satuan)   # luasnya sebanding`,
      penjelasan: `
**Bagian 2**: tiga daerah dengan jumlah terbanyak **persis sama** dengan tiga daerah berpenduduk terbanyak. Setelah dihitung per 1.000 warga, ketiganya hilang dan digantikan Gading, Asri, dan Damai.

**Bagian 3**: satu nilai 150 membuat kelas sama lebar menaruh 15 dari 18 daerah di kelas pertama. Kelas sama banyak menyatukan 38 dan 150. Jenks memisahkan kelompok yang memang berkumpul. Perhatikan bahwa angka kecocokannya 0,95 untuk peta yang hampir tidak menunjukkan apa-apa, jadi angka itu pun tidak cukup.

**Bagian 4**: terang warna pelangi naik turun, 0,07 lalu 0,79 lalu 0,72. Saat dicetak hitam putih, urutannya hilang.

**Bagian 5**: kalau jari-jari dibuat sebanding, nilai sembilan kali terlihat **81 kali** lebih besar.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Merancang peta tematik: skala, kelas, warna,
# dan pertanyaan "per apa?". Data rekaan.
# ============================================
import math

print("1) Skala: 1 satuan di peta, berapa di tanah?")
for s in (5000, 25000, 250000):
    print(f"   1:{s:<7,}: 2 cm = {2 * s / 100000:g} km,"
          f" garis 0,3 mm menutupi {.3 * s / 1000:g} m,"
          f" kertas A4 memuat {21 * s / 100000:.1f} km")

NAMA = "Asri Baru Cempaka Damai Elok Fajar Gading Harum Indah Jaya".split()
WARGA = [1200, 48000, 9500, 3100, 60000, 15000, 2200, 7600, 30000, 5200]
KASUS = [18, 240, 38, 40, 270, 45, 33, 30, 90, 42]
LAJU = [k / w * 1000 for k, w in zip(KASUS, WARGA)]


def urut(X):
    return [n for _, n in sorted(zip(X, NAMA), reverse=True)][:3]


print("\n2) Jumlah atau angka per 1.000 warga?")
print("   tiga teratas menurut jumlah    :", ", ".join(urut(KASUS)))
print("   tiga teratas menurut laju      :", ", ".join(urut(LAJU)))
print("   tiga teratas menurut penduduk  :", ", ".join(urut(WARGA)))

X = sorted([2, 3, 3, 4, 4, 5, 5, 6, 7, 8, 9, 11, 12, 14, 38, 41, 45, 150])


def sama_lebar(k):
    d = (X[-1] - X[0]) / k
    return [X[0] + d * i for i in range(1, k)] + [X[-1]]


def sama_banyak(k):
    return [X[math.ceil(len(X) * i / k) - 1] for i in range(1, k + 1)]


def ragam(L):
    m = sum(L) / len(L)
    return sum((v - m) ** 2 for v in L)


def jenks(k):
    """Pecahan dengan sebaran di dalam kelas paling kecil."""
    n = len(X)
    B = [[(ragam(X[:i]), [X[i - 1]]) if i else (0, []) for i in range(n + 1)]]
    for _ in range(k - 1):
        L = B[-1]
        B.append([(0, [])] + [min((L[j][0] + ragam(X[j:i]),
                                   L[j][1] + [X[i - 1]])
                                  for j in range(i)) if i > 1 else L[1]
                              for i in range(1, n + 1)])
    return B[-1][n][1]


print("\n3) Data yang sama, tiga cara membuat 4 kelas")
for nama, f in (("sama lebar", sama_lebar), ("sama banyak", sama_banyak),
                ("Jenks", jenks)):
    B, isi, a = f(4), [], -1
    for b in B:
        isi.append([v for v in X if a < v <= b + 1e-9])
        a = b + 1e-9
    g = 1 - sum(ragam(L) for L in isi if L) / ragam(X)
    print(f"   {nama:<11}: isi kelas {[len(L) for L in isi]},"
          f" batas {[round(b) for b in B]}, kecocokan {g:.2f}")


def terang(h):
    L = []
    for i in (0, 2, 4):
        c = int(h[i:i + 2], 16) / 255
        L.append(c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4)
    return .2126 * L[0] + .7152 * L[1] + .0722 * L[2]


print("\n4) Warna: apakah gelapnya berurutan?")
for nama, W in (("pelangi", "0000ff 00ffff 00ff00 ffff00 ff0000"),
                ("satu warna", "eff3ff bdd7e7 6baed6 3182bd 08519c")):
    T = [terang(w) for w in W.split()]
    turun = all(a > b for a, b in zip(T, T[1:]))
    print(f"   {nama:<10}: {[round(t, 2) for t in T]}"
          f" {'berurutan' if turun else 'TIDAK berurutan'}")

print("\n5) Lingkaran sebanding: luas atau jari-jari?")
for v in (10, 40, 90):
    print(f"   nilai {v}: jari-jari {math.sqrt(v / 10):.1f}"
          f" (benar, luas {v / 10:.0f}x); kalau jari-jari ikut nilai,"
          f" luas {(v / 10) ** 2:.0f}x")

print("\n6) Panjang skala batang yang enak dibaca")
for s in (12500, 40000, 180000):
    km = 4 * s / 100000               # kira-kira 4 cm di kertas
    p = 10 ** math.floor(math.log10(km))
    bulat = max(k * p for k in (1, 2, 5) if k * p <= km)
    print(f"   1:{s:<7,}: {km:g} km -> pakai {bulat:g} km,"
          f" digambar {bulat * 100000 / s:.1f} cm")`
  },

  output: `1) Skala: 1 satuan di peta, berapa di tanah?
   1:5,000  : 2 cm = 0.1 km, garis 0,3 mm menutupi 1.5 m, kertas A4 memuat 1.1 km
   1:25,000 : 2 cm = 0.5 km, garis 0,3 mm menutupi 7.5 m, kertas A4 memuat 5.2 km
   1:250,000: 2 cm = 5 km, garis 0,3 mm menutupi 75 m, kertas A4 memuat 52.5 km

2) Jumlah atau angka per 1.000 warga?
   tiga teratas menurut jumlah    : Elok, Baru, Indah
   tiga teratas menurut laju      : Gading, Asri, Damai
   tiga teratas menurut penduduk  : Elok, Baru, Indah

3) Data yang sama, tiga cara membuat 4 kelas
   sama lebar : isi kelas [15, 2, 0, 1], batas [39, 76, 113, 150], kecocokan 0.95
   sama banyak: isi kelas [5, 4, 5, 4], batas [4, 7, 14, 150], kecocokan 0.57
   Jenks      : isi kelas [9, 5, 3, 1], batas [7, 14, 45, 150], kecocokan 1.00

4) Warna: apakah gelapnya berurutan?
   pelangi   : [0.07, 0.79, 0.72, 0.93, 0.21] TIDAK berurutan
   satu warna: [0.9, 0.65, 0.38, 0.2, 0.08] berurutan

5) Lingkaran sebanding: luas atau jari-jari?
   nilai 10: jari-jari 1.0 (benar, luas 1x); kalau jari-jari ikut nilai, luas 1x
   nilai 40: jari-jari 2.0 (benar, luas 4x); kalau jari-jari ikut nilai, luas 16x
   nilai 90: jari-jari 3.0 (benar, luas 9x); kalau jari-jari ikut nilai, luas 81x

6) Panjang skala batang yang enak dibaca
   1:12,500 : 0.5 km -> pakai 0.5 km, digambar 4.0 cm
   1:40,000 : 1.6 km -> pakai 1 km, digambar 2.5 cm
   1:180,000: 7.2 km -> pakai 5 km, digambar 2.8 cm`,

  proyek: [
    {
      nama: 'Membagi kelas untuk 5.155 game (data Steam, proyek Data Mining)',
      isi: `Datanya bukan peta, tetapi masalah membagi kelasnya sama. Untuk catatan ini kuhitung pemilik setiap game di data Steam proyekku, lalu kubagi menjadi lima kelas seolah akan diwarnai. Separuh game dimiliki paling banyak 5 orang; yang terbanyak dimiliki 4.841.

| Cara | Isi kelas 1 sampai 5 |
|---|---|
| sama lebar | **5.149**, 4, 1, 0, 1 |
| sama banyak | 1.170, 999, 1.007, 949, 1.030 |
| batas 3, 10, 30, 100 | 2.169, 1.210, 905, 621, 250 |

Baris pertama adalah bawaan banyak alat grafik. Kalau dipakai, hampir seluruh gambarnya satu warna, dan satu kelas bahkan kosong.

Baris kedua terlihat adil, tetapi kelas terakhirnya menyatukan game dengan 25 pemilik dan game dengan 4.841 pemilik.

Yang akan kupilih baris ketiga: batasnya kira-kira tiga kali lipat setiap langkah, mudah diingat, dan bisa ditulis di legenda. Kesimpulanku, untuk data yang sangat timpang, lihat dulu sebarannya **sebelum** menekan tombol klasifikasi apa pun.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mewarnai wilayah menurut jumlah',
      kenapa: 'Yang tergambar adalah jumlah penduduk.',
      benar: 'Bagi dengan penduduk atau luas, atau pakai lingkaran.'
    },
    {
      salah: 'Memakai warna pelangi untuk angka',
      kenapa: 'Mata tidak tahu mana yang lebih banyak.',
      benar: 'Satu warna, terang ke gelap.'
    },
    {
      salah: 'Membandingkan dua peta dengan batas kelas berbeda',
      kenapa: 'Warna yang sama berarti angka yang berbeda.',
      benar: 'Pakai batas yang sama untuk keduanya.'
    },
    {
      salah: 'Mewarnai daerah tanpa data sebagai nol',
      kenapa: 'Pembaca mengira tidak ada kasus.',
      benar: 'Beri arsiran dan tulis "tidak ada data".'
    }
  ],

  analogi: `Foto makanan di menu. Makanannya asli, tetapi sudut, lampu, dan piringnya dipilih. Pembuat menu yang jujur memilih sudut yang menunjukkan ukuran sebenarnya. Pembuat peta punya tanggung jawab yang sama.`,

  latihan: [
    'Hitung laju per 1.000 untuk 12 kasus di antara 3.400 warga.',
    'Bagi 1, 2, 3, 20, 21, 50 menjadi tiga kelas dengan ketiga cara.',
    'Cari satu peta di berita dan periksa apakah angkanya sudah dinormalkan.',
    'Buat satu peta di QGIS dari data BPS dan minta teman membacanya selama lima detik.'
  ],
  kunci: [
    {
      petunjuk: 'Bagi jumlah kasusnya dengan jumlah warganya, lalu kalikan 1.000.',
      jawab: '12 / 3.400 × 1.000 = **3,5 kasus per 1.000 warga**',
      bahasa: 'python',
      kode: `laju = lambda k, n: k / n * 1000
for nama, k, n in (("wilayah di soal", 12, 3400), ("wilayah besar", 120, 60000), ("wilayah kecil", 1, 180), ("wilayah kecil, tahun depan", 0, 180)): print(f"{nama:<27} {k:>4} kasus dari {n:>6,} warga: {laju(k, n):.1f} per 1.000")`,
      keluaran: `wilayah di soal               12 kasus dari  3,400 warga: 3.5 per 1.000
wilayah besar                120 kasus dari 60,000 warga: 2.0 per 1.000
wilayah kecil                  1 kasus dari    180 warga: 5.6 per 1.000
wilayah kecil, tahun depan     0 kasus dari    180 warga: 0.0 per 1.000`,
      catatan: `**Bandingkan dua baris pertama:** 120 kasus terdengar jauh lebih gawat daripada 12, padahal lajunya lebih rendah.

**Hati-hati dengan wilayah kecil.** Satu kasus saja membuat lajunya melonjak menjadi 5,6, dan tahun depan bisa menjadi nol. Di peta, wilayah kecil sering tampak sebagai yang terburuk **dan** yang terbaik sekaligus, hanya karena kebetulan.

**Cara menahannya:** gabungkan beberapa tahun, gabungkan wilayah yang berdekatan, atau beri tanda "jumlah kecil, jangan disimpulkan".`
    },
    {
      petunjuk: 'Sama lebar: bagi rentangnya. Sama banyak: bagi jumlah datanya. Jenks: cari celah yang paling besar.',
      jawab: `- **Sama lebar:** (50 − 1) / 3 = 16,3. Batasnya 17,3 dan 33,7 → **1, 2, 3 | 20, 21 | 50**
- **Sama banyak:** enam data, dua per kelas → **1, 2 | 3, 20 | 21, 50**
- **Jenks:** sebaran di dalam kelas paling kecil → **1, 2, 3 | 20, 21 | 50**`,
      bahasa: 'python',
      kode: `from itertools import combinations
X = [1, 2, 3, 20, 21, 50]; ragam = lambda L: sum((v - sum(L) / len(L)) ** 2 for v in L); d = (X[-1] - X[0]) / 3
lebar = [[v for v in X if (v - 1) // d == k or k == 2 and v == 50] for k in range(3)]; banyak = [X[i:i + 2] for i in (0, 2, 4)]; semua = [[X[:a], X[a:b], X[b:]] for a, b in combinations(range(1, 6), 2)]; jenks = min(semua, key=lambda K: sum(map(ragam, K)))
for nama, K in (("sama lebar", lebar), ("sama banyak", banyak), ("Jenks", jenks)): print(f"{nama:<12} {K} kecocokan {1 - sum(map(ragam, K)) / ragam(X):.3f}")`,
      keluaran: `sama lebar   [[1, 2, 3], [20, 21], [50]] kecocokan 0.999
sama banyak  [[1, 2], [3, 20], [21, 50]] kecocokan 0.684
Jenks        [[1, 2, 3], [20, 21], [50]] kecocokan 0.999`,
      catatan: `**Sama lebar dan Jenks kebetulan sama** untuk data ini, karena kelompoknya memang terpisah kira-kira merata.

**Sama banyak memisahkan yang mirip dan menyatukan yang berbeda.** Nilai 3 sewarna dengan 20, padahal 20 dan 21 berbeda warna. Pembaca peta akan mengira 21 jauh lebih buruk dari 20.`
    },
    {
      petunjuk: 'Cari satu kalimat di peta atau keterangannya: "per apa?"',
      jawab: `**Daftar periksanya:**

1. **Judulnya menyebut "jumlah" atau "laju"?** Kalau "jumlah kasus per provinsi" dan wilayahnya diwarnai, itu belum dinormalkan
2. **Per apa?** Per 100.000 penduduk, per km², per rumah tangga, atau persen
3. **Apakah peringkatnya mirip dengan peringkat penduduk?** Kalau Jawa selalu paling gelap untuk hal apa pun, curigalah
4. **Dari tahun berapa** data penduduknya?
5. **Apakah batas kelasnya dijelaskan?**

**Contoh menuliskan temuannya:**

Peta "Jumlah kendaraan listrik per provinsi" mewarnai wilayah menurut jumlah. DKI Jakarta paling gelap. Tidak ada angka per penduduk. Kalau dibagi jumlah penduduk atau jumlah kendaraan, urutannya mungkin berubah.

**Jumlah mentah tidak selalu salah.** Kalau pertanyaannya "di mana harus menaruh 100 petugas?", jumlah justru yang dicari. Tetapi gambarlah sebagai lingkaran, bukan warna wilayah.`
    },
    {
      petunjuk: 'Uji lima detik: perlihatkan, tutup, lalu tanya apa yang diingat. Jangan menjelaskan dulu.',
      jawab: `**Langkah di QGIS:**

1. Unduh tabel dari situs BPS (misalnya persentase penduduk per kabupaten) dan batas wilayahnya dalam GeoJSON atau Shapefile
2. Rapikan tabelnya: satu baris judul, kode wilayah sebagai **teks** supaya angka nol di depan tidak hilang
3. Gabungkan lewat *Properties → Joins*, dengan **kode** wilayah, bukan nama. Ejaan nama sering berbeda
4. *Symbology → Graduated*, pilih satu warna dari terang ke gelap, lima kelas
5. *Print Layout*: judul, legenda, skala batang, sumber, dan tahun

**Pertanyaan untuk temanmu setelah lima detik:**

- "Peta tadi tentang apa?"
- "Wilayah mana yang paling tinggi?"
- "Gelap itu berarti banyak atau sedikit?"

| Kalau jawabannya | Yang diperbaiki |
|---|---|
| "tidak tahu tentang apa" | judulnya: tulis kesimpulannya, bukan nama tabelnya |
| menyebut wilayah yang luas, bukan yang tinggi | pakai laju, atau lingkaran |
| terbalik antara gelap dan terang | warnanya atau legendanya |
| "banyak warnanya" | kurangi jumlah kelasnya |

**Periksa sebelum percaya:** hitung wilayah yang kosong setelah digabung. Kalau ada, kodenya tidak cocok, dan peta itu diam-diam kehilangan data.`
    }
  ]
});

TOPICS.push({
  id: 'sig-citra-satelit',
  judul: 'Georeferensi, GPS & Citra Satelit (NDVI)',
  kategori: 'sig',
  tag: [
    'georeferensi',
    'titik kontrol tanah',
    'GCP',
    'GPS',
    'trilaterasi',
    'penginderaan jauh',
    'NDVI',
    'resolusi',
    'sentinel',
    'akurasi peta'
  ],
  ringkas: 'Bagaimana foto dan sinyal dari langit menjadi data peta yang bisa dihitung.',
  fungsi: `**Asal-usul data yang selama ini kamu anggap sudah jadi.**

Terpakai di:

- **Pertanian** — melihat sawah yang stres sebelum terlihat mata
- **Bencana** — luas banjir dari citra radar
- **Peta lama** — memindai lalu menempelkannya ke koordinat sekarang
- **Ponselmu** — titik biru di peta`,
  feynman: {
    inti: `**Georeferensi**: menempelkan peta kertas ke bola dunia. Tancapkan **jarum** di beberapa tempat yang jelas, misalnya persimpangan. Sisanya ikut menyesuaikan.

**GPS**: tiga teman berteriak dari tempat yang kamu tahu. Dari lamanya suara tiba, kamu tahu jarak ke masing-masing. Hanya ada satu tempat yang cocok. Karena jam di ponselmu tidak tepat, butuh **teman keempat** untuk membetulkan jamnya.

**NDVI**: daun sehat memantulkan cahaya inframerah dekat dengan sangat kuat, dan menelan cahaya merah. Mata tidak bisa melihatnya. Satelit bisa. Bandingkan keduanya, dan kamu tahu mana yang sehat.`,
    istilah: [
      {
        awam: 'jarum di persimpangan',
        teknis: 'titik kontrol tanah (GCP)'
      },
      {
        awam: 'sisa selisih setelah ditempel',
        teknis: 'RMSE'
      },
      {
        awam: 'teman yang berteriak',
        teknis: 'satelit GNSS'
      },
      {
        awam: 'cahaya yang tak terlihat',
        teknis: 'inframerah dekat (NIR)'
      },
      {
        awam: 'nilai kesehatan daun',
        teknis: 'NDVI'
      }
    ],
    uji: [
      'Kenapa GPS butuh empat satelit, bukan tiga?',
      'Kenapa titik kontrol sebaiknya tersebar sampai ke pinggir peta?',
      'Kenapa NDVI dibagi dengan jumlahnya, tidak cukup selisihnya?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung NDVI, menempelkan peta dengan titik kontrol, dan menilai ketelitiannya.',
    alat: [
      'Python 3',
      'QGIS (opsional)',
      'Citra Sentinel-2 gratis dari Copernicus (opsional)'
    ],
    langkah: [
      {
        judul: 'Pilih titik kontrol',
        isi: 'Minimal empat untuk transformasi affine, tersebar, dan jelas di kedua gambar.'
      },
      {
        judul: 'Hitung transformasinya',
        isi: 'Kuadrat terkecil. Catat RMSE.'
      },
      {
        judul: 'Periksa dengan titik lain',
        isi: 'Titik uji tidak boleh ikut dipakai menghitung.'
      },
      {
        judul: 'Hitung NDVI satu piksel',
        isi: 'NIR 0,5 dan merah 0,08.'
      },
      {
        judul: 'Buat peta NDVI',
        isi: 'Kelompokkan: air, tanah, tanaman jarang, tanaman lebat.'
      },
      {
        judul: 'Ukur ketelitiannya',
        isi: 'Datangi beberapa titik, lalu buat matriks kebingungan.'
      }
    ],
    cek: [
      'RMSE dari titik uji dilaporkan, bukan hanya dari titik kontrol',
      'NDVI berada di antara −1 dan 1',
      'Tanggal citra tercantum di peta'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Empat resolusi citra**

| Resolusi | Artinya | Sentinel-2 | Landsat 8/9 |
|---|---|---|---|
| Spasial | ukuran satu piksel | 10 m | 30 m |
| Temporal | berapa sering lewat | sekitar 5 hari dengan dua satelit | 8 hari dengan dua satelit |
| Spektral | jumlah pita warna | 13 | 11 |
| Radiometrik | kehalusan tingkat terang | 12 bit | 12 bit |

Citra yang lebih tajam biasanya lebih jarang atau lebih mahal.

**Indeks**

- **NDVI** = (NIR − merah) / (NIR + merah): tanaman
- **NDWI** = (hijau − NIR) / (hijau + NIR): air
- **NDBI** = (SWIR − NIR) / (SWIR + NIR): bangunan

Pembagian menghilangkan pengaruh terang-gelap. Lereng yang teduh memantulkan separuh cahaya di **kedua** pita, sehingga perbandingannya tetap.

**Optik dan radar**: citra optik terhalang awan. Radar (Sentinel-1) menembus awan dan bekerja malam hari, jadi penting untuk banjir di daerah tropis.

**GPS**

- Tiap satelit mengirim waktu dan posisinya. Jarak = lama perjalanan × kecepatan cahaya.
- Empat hal yang dicari: x, y, z, dan **kesalahan jam**
- Salah jam satu mikrodetik berarti salah sekitar 300 meter
- Ponsel meleset beberapa meter. RTK bisa sampai beberapa sentimeter.

**Akurasi klasifikasi**: *producer's accuracy* menjawab "berapa sawah asli yang ketemu?", *user's accuracy* menjawab "kalau peta bilang sawah, berapa yang benar?".`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `ndvi = lambda nir, merah: (nir - merah) / (nir + merah)
for nama, nir, merah in (("sawah, kena matahari", 0.50, 0.08), ("sawah, lereng teduh", 0.25, 0.04), ("tanah kosong", 0.30, 0.25), ("air", 0.02, 0.05)):
    print("%-21s selisih %5.2f  NDVI %5.2f" % (nama, nir - merah, ndvi(nir, merah)))`,
      penjelasan: `Dua baris pertama adalah tanaman yang sama. Selisihnya beda dua kali lipat, tetapi NDVI-nya **persis sama**. Itulah gunanya pembagian.

Air bernilai negatif karena menyerap inframerah dekat hampir seluruhnya.

Batas angkanya bukan hukum alam. NDVI 0,3 di musim kemarau dan di musim hujan punya arti berbeda, jadi bandingkan dengan tempat yang sama di tanggal yang sebanding.`
    }
  ],
  kode: {
    python: String.raw`import math
import random
random.seed(9)

def selesaikan(A, b):
    n = len(b); M = [r[:] + [v] for r, v in zip(A, b)]
    for i in range(n):
        p = max(range(i, n), key=lambda r: abs(M[r][i])); M[i], M[p] = M[p], M[i]
        for r in range(n):
            if r != i: f = M[r][i] / M[i][i]; M[r] = [a - f * c for a, c in zip(M[r], M[i])]
    return [M[i][n] / M[i][i] for i in range(n)]
def kuadrat(F, y):
    n = len(F[0])
    return selesaikan([[sum(f[i] * f[j] for f in F) for j in range(n)] for i in range(n)], [sum(f[i] * v for f, v in zip(F, y)) for i in range(n)])

# ---------- 1. Georeferensi affine ----------
def bumi(k, b): return 300000 + 2.0 * k + 0.1 * b, 9200000 + 0.1 * k - 2.0 * b     # yang sebenarnya, meter
def coba(gcp):
    data = [((k, b), [v + random.gauss(0, 3) for v in bumi(k, b)]) for k, b in gcp]  # klik meleset sekitar 3 m
    F = [[1, k, b] for (k, b), _ in data]
    X, Y = ([kuadrat(F, [d[1][i] - o for d in data]) for i, o in ((0, 300000), (1, 9200000))])
    def peta(k, b): return 300000 + X[0] + X[1] * k + X[2] * b, 9200000 + Y[0] + Y[1] * k + Y[2] * b
    rms = lambda t: math.sqrt(sum(math.dist(p, q) ** 2 for p, q in t) / len(t))
    uji = [(0, 0), (1000, 0), (0, 800), (1000, 800), (500, 400)]
    return rms([(peta(*a), t) for a, t in data]), rms([(peta(*u), bumi(*u)) for u in uji])
print("== Letak titik kontrol, rata-rata 300 percobaan (meter) ==")
for nama, g in (("6 titik, tersebar", [(50, 50), (950, 60), (60, 750), (940, 740), (500, 100), (480, 700)]),
                ("6 titik, di satu sudut", [(50, 50), (150, 60), (60, 150), (160, 140), (100, 100), (120, 70)])):
    h = [coba(g) for _ in range(300)]
    print("%-23s RMSE titik kontrol %.1f | galat seluruh peta %.1f" % (nama, sum(a for a, _ in h) / 300, sum(b for _, b in h) / 300))

# ---------- 2. GPS: mencari posisi dan kesalahan jam ----------
SAT = [(15e6, 5e6, 20e6), (-12e6, 14e6, 18e6), (3e6, -17e6, 19e6), (-8e6, -6e6, 24e6)]
AKU, JAM = (1200.0, -3400.0, 150.0), 299792458 * 1e-6                                 # jam ponsel salah 1 mikrodetik
ukur = [math.dist(AKU, s) + JAM for s in SAT]
x = [0.0, 0.0, 0.0, 0.0]
for _ in range(8):                                                                    # Newton
    J, r = [], []
    for s, u in zip(SAT, ukur):
        d = math.dist(x[:3], s)
        J.append([(x[i] - s[i]) / d for i in range(3)] + [1]); r.append(u - d - x[3])
    x = [a + b for a, b in zip(x, selesaikan(J, r))]
print("\n== GPS ==")
print("posisi ditemukan:", [round(v, 1) for v in x[:3]], "| jam salah %.0f m" % x[3])
y = [0.0, 0.0, 0.0]
for _ in range(8):
    J = [[(y[i] - s[i]) / math.dist(y, s) for i in range(3)] for s in SAT[:3]]
    y = [a + b for a, b in zip(y, selesaikan(J, [u - math.dist(y, s) for s, u in zip(SAT[:3], ukur)]))]
print("hanya 3 satelit, jam dianggap tepat: meleset %.0f m" % math.dist(y, AKU))

# ---------- 3. Peta NDVI kecil ----------
JENIS = {"~": (0.03, 0.05), ".": (0.28, 0.22), "t": (0.35, 0.15), "#": (0.50, 0.06)}
asli = ["~~~~..tt##", "~~~..ttt##", "~~..tt####", "~...tt####", "..ttt#####"]
def kelas(n): return "~" if n < 0 else "." if n < 0.25 else "t" if n < 0.6 else "#"
def lihat(c):
    terang = random.uniform(0.6, 1.2); nir, merah = (v * terang + random.gauss(0, 0.012) for v in JENIS[c])
    return kelas((nir - merah) / (nir + merah))
hasil = ["".join(map(lihat, b)) for b in asli]
print("\n== Asli dan hasil NDVI (~ air, . tanah, t jarang, # lebat) ==")
for a, h in zip(asli, hasil): print(a, " ", h)
print("benar %d dari 50 piksel" % sum(a == b for x, y in zip(asli, hasil) for a, b in zip(x, y)))`
  },
  output: `== Letak titik kontrol, rata-rata 300 percobaan (meter) ==
6 titik, tersebar       RMSE titik kontrol 2.8 | galat seluruh peta 3.2
6 titik, di satu sudut  RMSE titik kontrol 2.8 | galat seluruh peta 28.8

== GPS ==
posisi ditemukan: [1200.0, -3400.0, 150.0] | jam salah 300 m
hanya 3 satelit, jam dianggap tepat: meleset 410 m

== Asli dan hasil NDVI (~ air, . tanah, t jarang, # lebat) ==
~~~~..tt##   ~~~...tt##
~~~..ttt##   ~~~..ttt##
~~..tt####   ~~..tt####
~...tt####   ....tt####
..ttt#####   ..ttt#####
benar 48 dari 50 piksel`,
  proyek: [
    {
      nama: 'Peta yang kelihatannya sudah pas (percobaan untuk catatan ini)',
      isi: `Aku menempelkan peta dengan enam titik kontrol, sekali tersebar dan sekali berkumpul di satu sudut. RMSE di titik kontrolnya hampir sama, jadi dari laporan perangkat lunaknya kedua peta tampak sama bagus.

Galat di seluruh peta berbeda berkali-kali lipat. Ini pelajaran yang sama dengan data latih dan data uji di machine learning: nilai pada titik yang dipakai menghitung **tidak pernah** cukup sebagai bukti.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menaruh semua titik kontrol di tengah atau di satu sudut.',
      kenapa: 'Kesalahan kecil di sana membesar saat ditarik ke ujung lain.',
      benar: 'Sebar sampai ke keempat pinggir, dan sisakan beberapa untuk menguji.'
    },
    {
      salah: 'Membandingkan NDVI dari dua tanggal tanpa memeriksa awan dan musim.',
      kenapa: 'Bayangan awan menurunkan nilainya, dan panen memang membuat sawah menjadi gundul.',
      benar: 'Pakai citra terkoreksi atmosfer, tutup bagian berawan, dan bandingkan musim yang sama.'
    },
    {
      salah: 'Menulis koordinat GPS ponsel sampai tujuh angka desimal.',
      kenapa: 'Itu menyiratkan ketelitian sentimeter yang tidak dimiliki ponsel.',
      benar: 'Lima desimal sudah sekitar satu meter. Tulis juga perkiraan galatnya.'
    }
  ],
  analogi: `**Georeferensi** seperti menempel stiker besar di dinding. Kalau kamu hanya memegang satu sudut, sudut itu rapi, tetapi ujung seberangnya miring sejengkal.

**GPS** seperti menebak jarak petir dari jeda kilat dan guruh. Kalau jam tanganmu terlambat, semua petir terasa lebih jauh. Tetapi kalau empat petir terdengar terlambat dengan jumlah yang sama, kamu tahu yang salah adalah jammu.`,
  latihan: [
    'Hitung NDVI untuk NIR 0,42 dan merah 0,14, lalu tentukan kelasnya.',
    'Berapa kesalahan jarak kalau jam meleset 10 nanodetik?',
    'Unduh satu citra Sentinel-2 daerah yang kamu kenal. Pita berapa yang merah dan berapa yang inframerah dekat?',
    'Dari 40 titik sawah asli, peta menemukan 34. Dari 50 piksel yang disebut sawah, 34 benar. Hitung kedua akurasinya.'
  ],
  kunci: [
    {
      petunjuk: '(NIR − merah) / (NIR + merah). Lalu lihat batas kelas di program halaman ini.',
      jawab: '(0,42 − 0,14) / (0,42 + 0,14) = 0,28 / 0,56 = **0,50** → **tanaman jarang** (antara 0,25 dan 0,6)',
      bahasa: 'python',
      kode: `ndvi = lambda nir, merah: (nir - merah) / (nir + merah); kelas = lambda n: "air" if n < 0 else "tanah" if n < .25 else "tanaman jarang" if n < .6 else "tanaman lebat"
for nama, nir, m in (("di soal", .42, .14), ("separuh teduh", .21, .07), ("ada kabut tipis +0,05", .47, .19), ("air", .03, .05)): n = ndvi(nir, m); print(f"{nama:<22} {n:.2f} {kelas(n)}")`,
      keluaran: `di soal                0.50 tanaman jarang
separuh teduh          0.50 tanaman jarang
ada kabut tipis +0,05  0.42 tanaman jarang
air                    -0.25 air`,
      catatan: `**Baris kedua tetap 0,50.** Bayangan mengalikan kedua pita dengan angka yang sama, dan pembagian mencoretnya.

**Baris ketiga turun.** Kabut **menambah** cahaya di kedua pita, bukan mengalikannya, sehingga tidak tercoret. Itulah kenapa citra harus dikoreksi atmosfer dulu sebelum NDVI-nya dibandingkan antarwaktu.`
    },
    {
      petunjuk: 'Jarak = waktu × kecepatan cahaya. Satu nanodetik itu sepersemiliar detik.',
      jawab: '10 × 10⁻⁹ detik × 299.792.458 m/detik = **3,0 meter**',
      bahasa: 'python',
      kode: `C = 299_792_458
for nama, t in (("1 nanodetik", 1e-9), ("10 nanodetik", 1e-8), ("1 mikrodetik", 1e-6), ("1 milidetik", 1e-3)): print(f"{nama:<13} {t * C:>12,.1f} m")
print(f"jam satelit tanpa koreksi relativitas (38 mikrodetik per hari): {38e-6 * C / 1000:.1f} km per hari")`,
      keluaran: `1 nanodetik            0.3 m
10 nanodetik           3.0 m
1 mikrodetik         299.8 m
1 milidetik      299,792.5 m
jam satelit tanpa koreksi relativitas (38 mikrodetik per hari): 11.4 km per hari`,
      catatan: `**Pegangan yang mudah diingat:** cahaya menempuh sekitar 30 cm setiap nanodetik.

**Karena itu jam ponsel tidak pernah dipakai apa adanya.** Kesalahannya dianggap sebagai satu besaran yang dicari, bersama x, y, dan z. Itulah alasan butuh empat satelit.

**Kesalahan jaraknya bukan kesalahan posisinya.** Salah 3 meter di satu satelit bisa menjadi 3 atau 10 meter di posisi, tergantung sebaran satelitnya di langit.`
    },
    {
      petunjuk: 'Cari panjang gelombang merah (sekitar 665 nm) dan inframerah dekat (sekitar 842 nm) di daftar pita Sentinel-2.',
      jawab: `| Pita | Isi | Ukuran piksel |
|---|---|---|
| B02 | biru | 10 m |
| B03 | hijau | 10 m |
| **B04** | **merah** | 10 m |
| **B08** | **inframerah dekat** | 10 m |
| B8A | inframerah dekat, lebih sempit | 20 m |

**NDVI = (B08 − B04) / (B08 + B04).**

**Jebakan saat menghitungnya dari berkas aslinya:** nilainya disimpan sebagai bilangan bulat. Bagi 10.000 untuk mendapat pantulan. Sejak awal 2022 (baseline 04.00), ada tambahan 1.000 yang harus dikurangkan lebih dulu.`,
      bahasa: 'python',
      kode: `ndvi = lambda a, b: (a - b) / (a + b); B08, B04 = 4200, 1700
print(f"tanpa mengurangi 1.000: {ndvi(B08, B04):.2f}"); print(f"yang benar            : {ndvi((B08 - 1000) / 10000, (B04 - 1000) / 10000):.2f}")`,
      keluaran: `tanpa mengurangi 1.000: 0.42
yang benar            : 0.64`,
      catatan: `**Kalau dilupakan, seluruh tanaman tampak kurang sehat,** dan citra 2021 tidak bisa dibandingkan dengan citra 2023.

**Pilih produk Level-2A,** yang sudah dikoreksi atmosfernya. Dan pilih tanggal dengan awan sedikit: di musim hujan, sering kali harus melihat beberapa minggu.`
    },
    {
      petunjuk: 'Yang satu dibagi jumlah sawah asli, yang lain dibagi jumlah piksel yang disebut sawah.',
      jawab: `- **Producer's accuracy** = 34 / 40 = **85%**: dari sawah yang benar-benar ada, 85% ditemukan
- **User's accuracy** = 34 / 50 = **68%**: dari yang disebut sawah oleh peta, hanya 68% yang benar`,
      bahasa: 'python',
      kode: `benar, asli, disebut = 34, 40, 50; p, u = benar / asli, benar / disebut
print(f"terlewat {asli - benar} titik sawah, salah sebut {disebut - benar} piksel | F1 {2 * p * u / (p + u):.2f}")
print(f"luas sawah menurut peta {disebut / asli - 1:+.0%} dari yang sebenarnya")`,
      keluaran: `terlewat 6 titik sawah, salah sebut 16 piksel | F1 0.76
luas sawah menurut peta +25% dari yang sebenarnya`,
      catatan: `**Siapa memakai yang mana?**

- Pembuat peta bertanya "berapa yang terlewat?" → producer's
- Pemakai peta yang sedang berdiri di satu titik bertanya "bisa kupercaya tidak?" → user's

**Kalau hanya dilaporkan "akurasi 85%",** pembaca mengira petanya bagus, padahal sepertiga dari yang disebut sawah ternyata bukan.

**Di mata kuliah lain** keduanya dikenal sebagai kelengkapan (recall) dan ketepatan (precision).`
    }
  ]
});

TOPICS.push({
  id: 'sig-kesesuaian',
  judul: 'Kesesuaian Lahan: Overlay Berbobot & AHP',
  kategori: 'sig',
  tag: [
    'kesesuaian lahan',
    'overlay berbobot',
    'AHP',
    'multikriteria',
    'MCDA',
    'buffer',
    'pembatas',
    'analisis sensitivitas',
    'pemilihan lokasi'
  ],
  ringkas: 'Mencari tempat terbaik dengan menumpuk beberapa peta, dan memeriksa apakah jawabannya bisa dipercaya.',
  fungsi: `**Pertanyaan SIG yang paling sering muncul: "di mana sebaiknya ...?"**

Terpakai di:

- **Tata ruang** — lokasi sekolah, puskesmas, tempat pembuangan
- **Pertanian** — lahan yang cocok untuk padi atau kopi
- **Usaha** — cabang baru
- **Skripsi SIG** — gabungan SIG dan AHP adalah salah satu tema yang paling umum`,
  feynman: {
    inti: `Bayangkan beberapa lembar plastik bening di atas satu peta.

- Lembar pertama: makin landai makin hijau
- Lembar kedua: makin dekat jalan makin hijau
- Lembar ketiga: **hitam** di atas sungai dan hutan lindung

Tumpuk semuanya. Tempat paling hijau yang tidak tertutup hitam adalah jawabannya.

Dua keputusan ada di tanganmu, bukan di komputer: seberapa **tebal** warna tiap lembar, dan lembar mana yang **hitam mutlak**.`,
    istilah: [
      {
        awam: 'lembar plastik',
        teknis: 'layer'
      },
      {
        awam: 'hitam mutlak',
        teknis: 'pembatas (constraint)'
      },
      {
        awam: 'hijau bertahap',
        teknis: 'faktor (factor)'
      },
      {
        awam: 'tebal warna',
        teknis: 'bobot'
      },
      {
        awam: 'menyamakan skala warna',
        teknis: 'standardisasi'
      },
      {
        awam: 'menggeser bobot sedikit lalu melihat',
        teknis: 'analisis sensitivitas'
      }
    ],
    uji: [
      'Apa bedanya pembatas dan faktor?',
      'Kenapa setiap peta harus disamakan skalanya sebelum dijumlah?',
      'Apa arti rasio konsistensi AHP di atas 0,1?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa membuat peta kesesuaian dari tiga kriteria, dan menunjukkan apakah lokasi terbaiknya stabil.',
    alat: [
      'Python 3',
      'QGIS dengan Raster Calculator (opsional)'
    ],
    langkah: [
      {
        judul: 'Tulis kriterianya bersama yang paham',
        isi: 'Pisahkan menjadi pembatas dan faktor. Catat dasar aturannya.'
      },
      {
        judul: 'Samakan petanya',
        isi: 'Koordinat, ukuran piksel, dan batas wilayah harus sama.'
      },
      {
        judul: 'Ubah ke skala 0 sampai 1',
        isi: 'Lereng 0 derajat menjadi 1, lereng 15 derajat menjadi 0.'
      },
      {
        judul: 'Tentukan bobot dengan AHP',
        isi: 'Bandingkan berpasangan, lalu periksa konsistensinya.'
      },
      {
        judul: 'Jumlahkan, lalu kalikan pembatas',
        isi: 'Pembatas bernilai 0 atau 1.'
      },
      {
        judul: 'Goyangkan bobotnya',
        isi: 'Naik turun 20%. Apakah lokasinya berpindah?'
      },
      {
        judul: 'Datangi lokasinya',
        isi: 'Peta tidak tahu ada makam keluarga di sana.'
      }
    ],
    cek: [
      'Semua faktor searah: makin besar makin cocok',
      'Tidak ada lokasi terpilih di dalam pembatas',
      'Bobot dan sumber datanya ditulis di peta'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Rumus**

\`S = (Σ wᵢ · xᵢ) × Π cⱼ\`

w adalah bobot (berjumlah 1), x adalah faktor berskala 0–1, dan c adalah pembatas 0 atau 1.

**Menggabungkan peta**

| Cara | Sifat |
|---|---|
| Boolean DAN | semua syarat harus lolos, terlalu kaku |
| Overlay berbobot | kekurangan satu faktor bisa **ditutup** faktor lain |
| Fuzzy minimum | dinilai dari yang **terburuk** |
| OWA | bisa diatur di antara keduanya |

Overlay berbobot berarti kamu menerima bahwa jalan yang dekat boleh menebus lereng yang curam. Kalau tidak boleh, jadikan pembatas.

**AHP singkat**

- Bandingkan berpasangan dengan skala 1–9
- Bobot = vektor eigen utama, bisa didekati dengan rata-rata geometrik
- CI = (λ − n)/(n − 1), CR = CI/RI. **CR ≤ 0,1** dianggap cukup konsisten.

Rincian AHP ada di mata kuliah Sistem Pendukung Keputusan.

**Kelas kesesuaian FAO**: S1 (sangat sesuai), S2 (cukup), S3 (marginal), dan N (tidak sesuai).

**Masalah satuan wilayah** (MAUP): hasil bisa berubah hanya karena ukuran piksel atau batas wilayahnya diganti. Coba dua ukuran.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def ahp(M):
    n = len(M); g = []
    for r in M:
        p = 1
        for v in r: p *= v
        g.append(p ** (1 / n))
    w = [x / sum(g) for x in g]
    lam = sum(sum(M[i][j] * w[j] for j in range(n)) / w[i] for i in range(n)) / n
    return [round(x, 2) for x in w], round((lam - n) / (n - 1) / 0.58, 3)      # RI untuk n = 3

print("lereng 3x jalan, jalan 2x sungai, lereng 5x sungai:", *ahp([[1, 3, 5], [1/3, 1, 2], [1/5, 1/2, 1]]))
print("lereng > jalan > sungai > lereng (berputar)      :", *ahp([[1, 3, 1/3], [1/3, 1, 3], [3, 1/3, 1]]))`,
      penjelasan: `Baris kedua menghasilkan bobot yang rata. Kelihatannya adil, padahal penilaiannya **berputar**: A lebih penting dari B, B dari C, tetapi C dari A.

Angka konsistensinya membongkar itu. Tanpa menghitungnya, bobot 0,33 untuk semua akan diterima begitu saja.

Kalau CR tinggi, jangan mengutak-atik angkanya sampai lolos. Tanyakan lagi ke orangnya bagian mana yang ia ragukan.`
    }
  ],
  kode: {
    python: String.raw`import math
import random
random.seed(14)
T, L = 14, 40

# ---------- Peta dasar buatan ----------
tinggi = lambda b, k: 60 * math.exp(-((k - 32) ** 2 + (b - 3) ** 2) / 60) + 25 * math.exp(-((k - 8) ** 2 + (b - 11) ** 2) / 30)
def lereng(b, k): return math.degrees(math.atan(math.hypot((tinggi(b, k + 1) - tinggi(b, k - 1)) / 2, (tinggi(b + 1, k) - tinggi(b - 1, k)) / 2) / 10))
sungai = {(b, round(18 + 4 * math.sin(b / 3))) for b in range(T)}
jalan = {(7, k) for k in range(L)} | {(b, 27) for b in range(7, T)}
hutan = {(b, k) for b in range(T) for k in range(L) if b < 5 and k < 10}
jarak = lambda p, s: min(math.dist(p, q) for q in s)
sel = [(b, k) for b in range(T) for k in range(L)]

# ---------- Faktor 0..1 (makin besar makin cocok) dan pembatas ----------
JEPIT = lambda v: max(0.0, min(1.0, v))
F = {p: (JEPIT(1 - lereng(*p) / 15), JEPIT(1 - jarak(p, jalan) / 8), JEPIT(jarak(p, sungai) / 12)) for p in sel}
boleh = {p: jarak(p, sungai) > 1.5 and p not in hutan and p not in jalan for p in sel}
def skor(w): return {p: sum(a * b for a, b in zip(w, F[p])) if boleh[p] else 0 for p in sel}
def terbaik(s, n=5): return sorted(sel, key=lambda p: -s[p])[:n]

W = (0.65, 0.23, 0.12)
S = skor(W)
print("== Kesesuaian: 9 terbaik, 0 terburuk; ~ sungai  = jalan  x hutan lindung ==")
pilih = terbaik(S, 1)[0]
for b in range(T):
    print("".join("*" if (b, k) == pilih else "~" if (b, k) in sungai else "=" if (b, k) in jalan else "x" if (b, k) in hutan
                  else " " if not boleh[b, k] else str(min(9, int(S[b, k] * 10))) for k in range(L)))
print("lokasi terbaik:", pilih, "skor %.2f" % S[pilih], "| luas yang boleh: %.0f%%" % (sum(boleh.values()) / len(sel) * 100))

# ---------- Apakah stabil? ----------
from collections import Counter
menang, masuk = Counter(), Counter()
sepuluh = set(terbaik(S, 56))                                       # 10% teratas
irisan = []
for _ in range(300):
    w = [v * random.uniform(0.8, 1.2) for v in W]; w = [v / sum(w) for v in w]
    s = skor(w); menang[terbaik(s, 1)[0]] += 1
    irisan.append(len(sepuluh & set(terbaik(s, 56))) / 56)
print("\n== Bobot digoyang 20%, 300 kali ==")
print("lokasi yang pernah menang:", len(menang), "| pemenang tersering: %d kali" % menang.most_common(1)[0][1])
print("10%% wilayah teratas yang tetap sama: %.0f%%" % (sum(irisan) / 300 * 100))

# ---------- Bobot lain, jawaban lain ----------
print("\n== Siapa yang menentukan bobot? ==")
for nama, w in (("petugas bencana", (0.4, 0.1, 0.5)), ("pedagang", (0.15, 0.75, 0.1))):
    p = terbaik(skor(w), 1)[0]; f = F[p]
    print("%-16s -> %s  lereng %.2f, dekat jalan %.2f, jauh sungai %.2f" % (nama, p, *f))`
  },
  output: `== Kesesuaian: 9 terbaik, 0 terburuk; ~ sungai  = jalan  x hutan lindung ==
xxxxxxxxxx6666666 ~  0000000111111111111
xxxxxxxxxx6666666  ~  000011111111111111
xxxxxxxxxx56667765  ~  11111111131222222
xxxxxxxxxx455667765  ~  11111113*4222222
xxxxxxxxxx3445677754  ~ 1111222242222222
776543222223345777653 ~ 1222222222222222
76543333222223567875  ~ 2222222233333333
=====================~==================
653333222222223467  ~  2222=222233333333
5422222222222223   ~  22222=222222222222
532222234311111  ~   432122=222222222222
43222214841111  ~  65532122=222222222222
4321111242111  ~  666543322=222222222222
4311111111000 ~  5666554433=222221111123
lokasi terbaik: (3, 32) skor 0.87 | luas yang boleh: 72%

== Bobot digoyang 20%, 300 kali ==
lokasi yang pernah menang: 2 | pemenang tersering: 296 kali
10% wilayah teratas yang tetap sama: 98%

== Siapa yang menentukan bobot? ==
petugas bencana  -> (5, 0)  lereng 0.77, dekat jalan 0.75, jauh sungai 1.00
pedagang         -> (6, 0)  lereng 0.69, dekat jalan 0.88, jauh sungai 1.00`,
  proyek: [
    {
      nama: 'Juara yang ternyata puncak bukit (percobaan untuk catatan ini)',
      isi: `Lokasi terbaiknya punya skor tertinggi. Bobotnya kugoyang 300 kali, dan ia hampir selalu tetap menang. Kelihatannya meyakinkan.

Lalu kulihat petanya. Petak itu dikelilingi angka 1 sampai 4. Ternyata itu **puncak bukit**: datar tepat di satu petak, curam di semua sisinya. Hitungannya benar, tetapi tidak ada yang bisa membangun sekolah di sana. Stabil terhadap bobot tidak berarti masuk akal di lapangan. Yang kurang adalah syarat **luas minimum**, dan itu baru ketahuan karena petanya digambar, bukan hanya dicetak skornya.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menjumlahkan jarak dalam meter dengan lereng dalam derajat.',
      kenapa: 'Angka yang besar menguasai hasilnya, bukan yang penting.',
      benar: 'Ubah semuanya ke skala 0 sampai 1 lebih dulu.'
    },
    {
      salah: 'Memasukkan larangan sebagai faktor berbobot.',
      kenapa: 'Hutan lindung bisa "ditebus" oleh jalan yang dekat.',
      benar: 'Jadikan pembatas yang mengalikan dengan nol.'
    },
    {
      salah: 'Menyerahkan bobot kepada satu orang lalu menyebut hasilnya objektif.',
      kenapa: 'Komputernya hanya menghitung pendapat orang itu dengan rapi.',
      benar: 'Tulis siapa yang memberi bobot, dan tunjukkan hasil dari sudut pandang lain.'
    }
  ],
  analogi: `Memilih kos.

**Pembatas**: di luar anggaran, coret. **Faktor**: dekat kampus, sepi, ada jendela. Kamu rela agak jauh kalau sepi. Itulah overlay berbobot.

Temanmu punya daftar kos yang sama, tetapi memilih yang lain. Datanya tidak berbeda. **Bobotnya** yang berbeda.`,
  latihan: [
    'Nilai setiap petak dengan rata-rata 3 × 3 di sekitarnya. Apakah puncak bukit masih menang?',
    'Ganti penjumlahan berbobot dengan nilai minimum. Lokasi mana yang menang sekarang?',
    'Buat matriks AHP 3 × 3 untuk lokasi warung, lalu hitung CR-nya.',
    'Tulis tiga hal yang tidak ada di peta tetapi harus diperiksa di lapangan.'
  ],
  kunci: [
    {
      petunjuk: 'Rumah butuh lahan, bukan satu titik. Rata-rata tetangga menurunkan petak yang bagus tetapi terkepung petak jelek.',
      bahasa: 'python',
      kode: `import math
T, L = 14, 40; tinggi = lambda b, k: 60 * math.exp(-((k - 32) ** 2 + (b - 3) ** 2) / 60) + 25 * math.exp(-((k - 8) ** 2 + (b - 11) ** 2) / 30); lereng = lambda b, k: math.degrees(math.atan(math.hypot((tinggi(b, k + 1) - tinggi(b, k - 1)) / 2, (tinggi(b + 1, k) - tinggi(b - 1, k)) / 2) / 10))
sungai = {(b, round(18 + 4 * math.sin(b / 3))) for b in range(T)}; jalan = {(7, k) for k in range(L)} | {(b, 27) for b in range(7, T)}; hutan = {(b, k) for b in range(5) for k in range(10)}; jarak = lambda p, s: min(math.dist(p, q) for q in s); jepit = lambda v: max(0, min(1, v)); sel = [(b, k) for b in range(T) for k in range(L)]
F = {p: (jepit(1 - lereng(*p) / 15), jepit(1 - jarak(p, jalan) / 8), jepit(jarak(p, sungai) / 12)) for p in sel}; boleh = {p: jarak(p, sungai) > 1.5 and p not in hutan and p not in jalan for p in sel}; W = (.65, .23, .12); S = {p: sum(a * b for a, b in zip(W, F[p])) if boleh[p] else 0 for p in sel}
def rata(p): N = [(p[0] + a, p[1] + b) for a in (-1, 0, 1) for b in (-1, 0, 1)]; return sum(S.get(q, 0) for q in N) / 9
R = {p: rata(p) if boleh[p] else 0 for p in sel}
for nama, X in (("satu petak", S), ("rata-rata 3 x 3", R)): print(nama, "->", ", ".join(f"{p} {X[p]:.2f}" for p in sorted(sel, key=lambda p: -X[p])[:4]))
p = (3, 32); print(f"puncak bukit {p}: sendirian {S[p]:.2f} (peringkat {1 + sum(v > S[p] for v in S.values())}), bersama tetangganya {R[p]:.2f} (peringkat {1 + sum(v > R[p] for v in R.values())}), lereng tetangga timurnya {lereng(3, 33):.0f} derajat")`,
      keluaran: `satu petak -> (3, 32) 0.87, (6, 17) 0.84, (11, 8) 0.83, (5, 16) 0.80
rata-rata 3 x 3 -> (5, 16) 0.75, (5, 17) 0.73, (4, 16) 0.73, (4, 15) 0.71
puncak bukit (3, 32): sendirian 0.87 (peringkat 1), bersama tetangganya 0.37 (peringkat 72), lereng tetangga timurnya 11 derajat`,
      catatan: `**Tidak lagi.** Puncak bukitnya datar sehingga nilainya tinggi, tetapi begitu melangkah satu petak, lerengnya curam. Rata-rata tetangga menangkap itu.

**Ukuran jendelanya harus sesuai kebutuhan.** Untuk satu rumah, satu petak mungkin cukup. Untuk sekolah atau perumahan, pakai jendela seluas lahannya.

**Petak terlarang dihitung nol di sini,** jadi lokasi yang menempel ke jalan atau hutan ikut turun. Kalau menempel ke jalan justru bagus, hitung rata-ratanya hanya dari petak yang boleh dipakai.`
    },
    {
      petunjuk: 'Dengan minimum, setiap lokasi dinilai dari kelemahan terbesarnya. Tidak ada yang bisa ditutupi.',
      bahasa: 'python',
      kode: `import math
T, L = 14, 40; tinggi = lambda b, k: 60 * math.exp(-((k - 32) ** 2 + (b - 3) ** 2) / 60) + 25 * math.exp(-((k - 8) ** 2 + (b - 11) ** 2) / 30); lereng = lambda b, k: math.degrees(math.atan(math.hypot((tinggi(b, k + 1) - tinggi(b, k - 1)) / 2, (tinggi(b + 1, k) - tinggi(b - 1, k)) / 2) / 10))
sungai = {(b, round(18 + 4 * math.sin(b / 3))) for b in range(T)}; jalan = {(7, k) for k in range(L)} | {(b, 27) for b in range(7, T)}; hutan = {(b, k) for b in range(5) for k in range(10)}; jarak = lambda p, s: min(math.dist(p, q) for q in s); jepit = lambda v: max(0, min(1, v)); sel = [(b, k) for b in range(T) for k in range(L)]
F = {p: (jepit(1 - lereng(*p) / 15), jepit(1 - jarak(p, jalan) / 8), jepit(jarak(p, sungai) / 12)) for p in sel if jarak(p, sungai) > 1.5 and p not in hutan and p not in jalan}; jumlah = lambda p: sum(a * b for a, b in zip((.65, .23, .12), F[p])); kecil = lambda p: min(F[p])
for nama, f in (("berbobot", jumlah), ("minimum", kecil)): p = max(F, key=f); print(f"{nama:<9} -> {p}: lereng {F[p][0]:.2f}, dekat jalan {F[p][1]:.2f}, jauh sungai {F[p][2]:.2f} | nilai {f(p):.2f}")
p = max(F, key=jumlah); print("juara berbobot kalau dinilai dengan minimum: peringkat", 1 + sum(kecil(q) > kecil(p) for q in F), "dari", len(F))`,
      keluaran: `berbobot  -> (3, 32): lereng 1.00, dekat jalan 0.50, jauh sungai 0.84 | nilai 0.87
minimum   -> (5, 0): lereng 0.77, dekat jalan 0.75, jauh sungai 1.00 | nilai 0.75
juara berbobot kalau dinilai dengan minimum: peringkat 8 dari 403`,
      catatan: `**Pemenangnya berganti** ke lokasi yang tidak punya kelemahan menonjol, walaupun tidak istimewa di mana pun.

**Bedanya ada pada pertanyaan yang dijawab:**

- **Berbobot:** "seberapa bagus secara keseluruhan?" Lereng yang landai boleh menebus jalan yang jauh
- **Minimum:** "seberapa buruk bagian terburuknya?" Tidak ada yang boleh ditebus

**Pilih minimum untuk hal yang menyangkut keselamatan.** Warga tidak bisa berkata "memang rawan longsor, tetapi dekat jalan".

**Kelemahannya:** banyak lokasi mendapat nilai yang sama, dan perbaikan di faktor lain tidak pernah dihargai.`
    },
    {
      petunjuk: 'Bandingkan berpasangan, ambil rata-rata geometrik tiap baris, lalu hitung λ, CI, dan CR. Untuk n = 3, RI = 0,58.',
      jawab: 'Penilaiannya: keramaian sedikit lebih penting dari sewa (3), dan jauh lebih penting dari tempat parkir (5). Sewa sedikit lebih penting dari parkir (2).',
      bahasa: 'python',
      kode: `import math
def ahp(nama, A):
    n = len(A); g = [math.prod(b) ** (1 / n) for b in A]; w = [v / sum(g) for v in g]; lam = sum(sum(a * b for a, b in zip(r, w)) / v for r, v in zip(A, w)) / n; ci = (lam - n) / (n - 1); print(f"{nama:<14}", [round(v, 3) for v in w], f"lambda {lam:.3f}, CI {ci:.3f}, CR {ci / .58:.3f}", "cukup konsisten" if ci / .58 <= .1 else "PERIKSA LAGI")
ahp("warung", [[1, 3, 5], [1 / 3, 1, 2], [1 / 5, 1 / 2, 1]]); ahp("berputar-putar", [[1, 3, 1 / 5], [1 / 3, 1, 3], [5, 1 / 3, 1]])`,
      keluaran: `warung         [0.648, 0.23, 0.122] lambda 3.004, CI 0.002, CR 0.003 cukup konsisten
berputar-putar [0.278, 0.33, 0.391] lambda 4.838, CI 0.919, CR 1.585 PERIKSA LAGI`,
      catatan: `**Bobotnya: keramaian 65%, sewa 23%, parkir 12%.** Kebetulan, itulah bobot yang dipakai di program halaman ini.

**CR yang kecil berarti jawabanmu tidak saling membantah.** Keramaian 3 kali sewa dan sewa 2 kali parkir seharusnya berarti keramaian 6 kali parkir; kamu menjawab 5, jadi hampir pas.

**Baris kedua berputar-putar:** A lebih penting dari B, B lebih dari C, tetapi C lebih dari A. Bobotnya tetap keluar, tetapi tidak berarti apa-apa.

**CR kecil tidak berarti bobotnya benar.** Orang bisa konsisten dalam pendapat yang keliru.`
    },
    {
      petunjuk: 'Pikirkan siapa yang tinggal di sana, apa yang terjadi di musim yang berbeda, dan milik siapa tanahnya.',
      jawab: `**1. Status dan riwayat tanahnya.** Apakah bersertifikat, sedang disengketakan, atau dipakai bersama oleh warga walaupun tidak tertulis. Tanyakan ke kantor pertanahan **dan** ke orang yang tinggal di sebelahnya.

**2. Keadaan di musim yang lain.** Peta dibuat dari satu waktu. Tanyakan ke warga lama: "pernah banjir sampai mana?", "sumurnya kering di bulan apa?", "jalannya bisa dilewati saat hujan?"

**3. Orang yang terkena akibatnya.** Siapa yang kehilangan sawah, jalan pintas, atau tempat bermain? Apakah mereka setuju, dan apakah mereka sudah ditanya?

**Yang juga sering terlewat:**

| Di peta | Di lapangan |
|---|---|
| ada jalan | jembatannya hanya kuat untuk motor |
| dekat sekolah | sekolahnya sudah penuh |
| landai | tanahnya urukan yang masih turun |

**Bawa petanya saat ke lapangan, dan bawa pulang koreksinya.** Setiap hal yang ternyata salah harus dimasukkan kembali, supaya peta berikutnya lebih baik.

**Peta mempersempit pilihan dari ratusan menjadi beberapa.** Keputusannya tetap dibuat setelah ada yang berdiri di sana.`
    }
  ]
});
