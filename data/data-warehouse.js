/* ============================================================
   data-warehouse.js — materi Data Warehouse
   (IF21A07, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim dan dari rujukan:

     - Kimball & Ross, The Data Warehouse Toolkit
     - Inmon, Building the Data Warehouse
     - Harinarayan, Rajaraman & Ullman (1996), Implementing
       Data Cubes Efficiently
     - Stonebraker dkk. (2005), C-Store
     - Flajolet dkk. (2007), HyperLogLog

   Perkenalan OLTP, OLAP, ETL, dan skema bintang sudah ada di
   Data Mining (topik Pengenalan Data Mining & Data Warehouse),
   dan indeks basis data ada di Basis Data; di sini tidak
   diulang.

   Semua contoh ditulis dengan Python dan sqlite3 bawaannya,
   dan isi `output` disalin dari hasil eksekusinya. Percobaan
   di "Dari Proyekku" dijalankan ulang untuk catatan ini memakai
   data dan kode tugas kuliah; percobaan itu bukan bagian dari
   tugas aslinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Membangun Gudang Data: Siklus, Staging & Metadata
   ============================================================ */

TOPICS.push({
  id: 'dw-dimensional',
  judul: 'Pemodelan Dimensional & Butir Fakta',
  kategori: 'dw',
  tag: ['skema bintang', 'tabel fakta', 'tabel dimensi', 'grain', 'aditif', 'fan-out', 'kimball'],
  ringkas: 'Merancang tabel fakta dan dimensi mulai dari pertanyaan "satu baris mewakili apa?", serta tiga cara angka yang tampak benar ternyata berlipat ganda.',

  fungsi: `**Menyusun gudang data yang mudah ditanyai dan jumlahnya tidak pernah menipu.**

Terpakai di:

- **Laporan penjualan** — per produk, toko, dan bulan dari satu tabel
- **Power BI, Tableau, Metabase** — semuanya paling nyaman dengan skema bintang
- **Laporan stok dan saldo** — ukuran yang tidak boleh dijumlah antarhari
- **Memeriksa kueri orang lain** — kenapa totalnya dua kali lipat?`,

  feynman: {
    inti: `Bayangkan buku catatan warung. Sebelum menulis apa pun, kamu harus memutuskan: satu baris itu **satu pembeli**, atau **satu barang**?

Kalau satu baris satu barang, ongkos kirim menjadi masalah. Pembeli yang membeli tiga barang membayar ongkir sekali, tetapi catatannya tiga baris. Tulis ongkirnya di setiap baris, dan saat dijumlahkan kamu merasa menerima tiga kali lipat.

Keputusan "satu baris mewakili apa" disebut **butir**. Hampir semua kesalahan jumlah di gudang data berasal dari dua hal yang butirnya berbeda tetapi dicampur.`,
    istilah: [
      { awam: 'satu baris mewakili apa', teknis: 'butir (grain)' },
      { awam: 'tabel berisi kejadian dan angkanya', teknis: 'tabel fakta' },
      { awam: 'tabel berisi siapa, apa, di mana, kapan', teknis: 'tabel dimensi' },
      { awam: 'angka yang boleh dijumlah ke segala arah', teknis: 'ukuran aditif' },
      { awam: 'baris berlipat karena digabung dengan tabel yang lebih rinci', teknis: 'fan-out' }
    ],
    uji: [
      'Kenapa butir harus ditentukan sebelum kolomnya?',
      'Kenapa stok boleh dijumlah antartoko tetapi tidak antarhari?',
      'Kenapa rata-rata dari persentase hampir selalu salah?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menentukan butir, memilih dimensi dan ukuran, serta menemukan jumlah ganda dalam sebuah kueri.',
    alat: ['Daftar pertanyaan bisnis', 'Contoh data transaksi', 'SQL'],
    langkah: [
      { judul: 'Pilih proses bisnisnya',
        isi: `Penjualan, retur, stok. Satu proses, satu tabel fakta.` },
      { judul: 'Ucapkan butirnya',
        isi: `"Satu baris adalah satu jenis barang dalam satu nota." Kalau perlu kata "atau", pecah tabelnya.` },
      { judul: 'Pilih dimensinya',
        isi: `Tanyakan siapa, apa, di mana, kapan, dan bagaimana untuk satu baris itu.` },
      { judul: 'Pilih ukurannya',
        isi: `Hanya angka yang benar pada butir itu. Angka dari butir lain dibagi atau dipindahkan.` },
      { judul: 'Cocokkan totalnya',
        isi: `Bandingkan jumlah di gudang dengan jumlah di sumber sebelum dipakai orang.` }
    ],
    cek: [
      'Butir tertulis dalam satu kalimat',
      'Setiap ukuran benar pada butir itu',
      'Total gudang sama dengan total sumber',
      'Rasio disimpan sebagai pembilang dan penyebut'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — ongkir yang membengkak 2,4 kali',

  konsep: `
**Fakta dan dimensi**

Tabel fakta panjang dan kurus: beberapa kunci dan beberapa angka. Tabel dimensi pendek dan lebar: banyak kolom deskripsi untuk menyaring dan mengelompokkan. Hampir semua pertanyaan berbentuk sama: gabungkan fakta dengan dimensi, saring, kelompokkan, jumlahkan.

**Tiga jenis tabel fakta**

- **Transaksi** — satu baris per kejadian
- **Potret berkala** — keadaan pada setiap akhir hari atau bulan, misalnya stok
- **Potret akumulasi** — satu baris per pesanan yang diperbarui di setiap tahap

**Tiga jenis ukuran**

| Jenis | Contoh | Boleh dijumlah |
|---|---|---|
| aditif | omzet, jumlah barang | ke semua arah |
| semi-aditif | stok, saldo | kecuali antarwaktu |
| tidak aditif | persentase, harga satuan | tidak |

**Bintang atau kepingan salju**

Skema bintang menyimpan kategori langsung di dimensi produk, walau berulang. Skema kepingan salju memecahnya menjadi tabel sendiri. Yang kedua sedikit lebih hemat, tetapi menambah gabungan di setiap kueri. Dimensi biasanya kecil dibanding fakta, jadi penghematannya jarang terasa.

**Ongkir dan diskon tingkat nota**

Ada dua cara yang benar: buat tabel fakta terpisah dengan butir nota, atau **bagi** nilainya ke setiap baris barang. Pembagian perlu aturan yang disepakati, misalnya rata atau menurut nilai barang.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`SELECT SUM(ongkir) FROM nota;                  -- benar

SELECT SUM(n.ongkir)                           -- berlipat ganda
FROM fakta_jual f JOIN nota n ON n.id = f.nota;`,
      penjelasan: `
**Bagian 1**: tiga pertanyaan berbeda dijawab kueri yang bentuknya sama; hanya nama dimensinya yang diganti. Itulah keuntungan utama skema bintang.

**Bagian 2**: ongkir sebenarnya 20 juta. Setelah digabung dengan tabel barang menjadi 47,9 juta, 2,40 kali lipat, karena rata-rata nota berisi 2,4 jenis barang. Tidak ada pesan galat apa pun. Kalau dibagi rata ke setiap barang, jumlahnya kembali tepat.

**Bagian 3**: stok 90 hari dijumlah menjadi 243.033 unit, padahal barang yang sama dihitung setiap hari. Yang berarti adalah rata-rata hariannya, 2.700.

**Bagian 4**: tiga promo dengan tingkat pembelian 50%, 10%, dan 5% rata-ratanya 21,7%. Yang benar 6,8%, karena promo 50% itu hanya dilihat 10 orang.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Skema bintang: butir (grain), jebakan jumlah
# ganda, dan ukuran yang tidak boleh dijumlah.
# ============================================
import random
import sqlite3

r = random.Random(1)
db = sqlite3.connect(":memory:")
q = lambda s, *a: db.execute(s, a).fetchall()
db.executescript("""
CREATE TABLE dim_tanggal(id INTEGER PRIMARY KEY, bulan, akhir_pekan);
CREATE TABLE dim_produk(id INTEGER PRIMARY KEY, nama, kategori);
CREATE TABLE dim_toko(id INTEGER PRIMARY KEY, nama, kota);
CREATE TABLE nota(id INTEGER PRIMARY KEY, tanggal, toko, ongkir);
CREATE TABLE fakta_jual(nota, tanggal, toko, produk, jumlah, omzet);
CREATE TABLE fakta_stok(tanggal, toko, produk, sisa);
""")
KAT = ["minuman", "makanan", "alat tulis"]
for i in range(90):
    q("INSERT INTO dim_tanggal VALUES(?,?,?)", i, i // 30 + 1, i % 7 > 4)
for i in range(30):
    q("INSERT INTO dim_produk VALUES(?,?,?)", i, f"P{i}", KAT[i % 3])
for i, k in enumerate(["Utara", "Utara", "Selatan", "Timur"]):
    q("INSERT INTO dim_toko VALUES(?,?,?)", i, f"T{i}", k)
harga = [r.randrange(2, 40) * 1000 for _ in range(30)]
for n in range(4000):
    t, k = r.randrange(90), r.randrange(4)
    q("INSERT INTO nota VALUES(?,?,?,?)", n, t, k, 5000)
    for p in r.sample(range(30), r.choice((1, 1, 2, 3, 5))):
        j = r.randint(1, 4)
        q("INSERT INTO fakta_jual VALUES(?,?,?,?,?,?)",
          n, t, k, p, j, j * harga[p])
for t in range(90):
    for k in range(4):
        for p in range(30):
            q("INSERT INTO fakta_stok VALUES(?,?,?,?)", t, k, p,
              r.randint(5, 40))

print("1) Satu pola kueri untuk semua pertanyaan")
for kolom, dim in (("kategori", "produk"), ("kota", "toko"),
                   ("bulan", "tanggal")):
    h = q(f"SELECT d.{kolom}, SUM(omzet) FROM fakta_jual f JOIN"
          f" dim_{dim} d ON d.id = f.{dim} GROUP BY 1")
    print(f"  per {kolom:<8}:", {a: round(b / 1e6, 1) for a, b in h},
          "juta")

print("\n2) Jebakan jumlah ganda: ongkir ada di butir NOTA")
benar = q("SELECT SUM(ongkir) FROM nota")[0][0]
ganda = q("SELECT SUM(n.ongkir) FROM fakta_jual f"
          " JOIN nota n ON n.id = f.nota")[0][0]
print(f"  dari nota            : {benar:,}")
print(f"  digabung dengan item : {ganda:,} ({ganda / benar:.2f} x)")
db.execute("CREATE VIEW alokasi AS SELECT f.*, n.ongkir * 1.0 /"
           " (SELECT COUNT(*) FROM fakta_jual g WHERE g.nota = f.nota)"
           " AS ongkir_bagian FROM fakta_jual f"
           " JOIN nota n ON n.id = f.nota WHERE f.nota < 400")
a = q("SELECT ROUND(SUM(ongkir_bagian)) FROM alokasi")[0][0]
print(f"  400 nota, dibagi rata ke item: {a:,.0f} (benar"
      f" {400 * 5000:,})")

print("\n3) Stok boleh dijumlah antartoko, tidak antarhari")
s = q("SELECT SUM(sisa) FROM fakta_stok")[0][0]
h = q("SELECT AVG(x) FROM (SELECT SUM(sisa) x FROM fakta_stok"
      " GROUP BY tanggal)")[0][0]
print(f"  dijumlah 90 hari: {s:,} unit (tidak berarti)")
print(f"  rata-rata harian: {h:,.0f} unit")

print("\n4) Rasio: hitung dari jumlahnya, bukan rata-rata dari rasio")
db.executescript("CREATE TABLE promo(toko, dilihat, dibeli);"
                 "INSERT INTO promo VALUES('A',10,5),('B',1000,100),"
                 "('C',2000,100);")
a, b = q("SELECT AVG(dibeli * 1.0 / dilihat),"
         " SUM(dibeli) * 1.0 / SUM(dilihat) FROM promo")[0]
print(f"  rata-rata dari rasio: {a:.1%} | rasio dari jumlah: {b:.1%}")`
  },

  output: `1) Satu pola kueri untuk semua pertanyaan
  per kategori: {'alat tulis': 156.8, 'makanan': 187.3, 'minuman': 117.0} juta
  per kota    : {'Selatan': 115.2, 'Timur': 116.3, 'Utara': 229.6} juta
  per bulan   : {1: 145.3, 2: 166.2, 3: 149.5} juta

2) Jebakan jumlah ganda: ongkir ada di butir NOTA
  dari nota            : 20,000,000
  digabung dengan item : 47,935,000 (2.40 x)
  400 nota, dibagi rata ke item: 2,000,000 (benar 2,000,000)

3) Stok boleh dijumlah antartoko, tidak antarhari
  dijumlah 90 hari: 243,033 unit (tidak berarti)
  rata-rata harian: 2,700 unit

4) Rasio: hitung dari jumlahnya, bukan rata-rata dari rasio
  rata-rata dari rasio: 21.7% | rasio dari jumlah: 6.8%`,

  proyek: [
    {
      nama: 'Steam: 129.511 jam yang tidak pernah dimainkan (data proyek Data Mining)',
      isi: `Dataset Steam yang kupakai di proyek Data Mining punya dua butir di satu tabel. Baris "purchase" berarti game dibeli, baris "play" berarti dimainkan. Kolom angkanya sama: jam bermain untuk play, dan selalu **1.0** untuk purchase.

Untuk catatan ini kuhitung akibatnya kalau kolom itu dipakai tanpa menyaring:

| Ukuran | Semua baris | Hanya play |
|---|---|---|
| jumlah | 3.574.877 | 3.445.366 |
| rata-rata | 17,9 | **48,9** |

Jumlahnya hanya meleset 3,8%, jadi mudah lolos dari pemeriksaan. Rata-ratanya **kurang dari separuh** yang benar, karena 129.511 baris pembelian ikut menjadi pembagi.

Dalam gudang data, keduanya seharusnya menjadi dua tabel fakta: pembelian (butir: satu pengguna membeli satu game) dan permainan (butir: satu pengguna pada satu game). Dimensi pengguna dan gamenya dipakai bersama.

Di proyek aslinya kami hanya memakai baris pembelian untuk mencari pola, jadi jebakan ini tidak mengenai hasilnya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memilih kolom sebelum menentukan butir.',
      kenapa: 'Baris dengan arti berbeda bercampur di satu tabel.',
      benar: 'Tulis butirnya dulu.'
    },
    {
      salah: 'Menggabungkan nota dengan barang lalu menjumlah ongkir.',
      kenapa: 'Ongkirnya terhitung sebanyak barangnya.',
      benar: 'Bagi ke setiap barang, atau hitung dari tabel nota.'
    },
    {
      salah: 'Menyimpan persentase sebagai ukuran.',
      kenapa: 'Tidak bisa digulung ke tingkat di atasnya.',
      benar: 'Simpan pembilang dan penyebutnya.'
    },
    {
      salah: 'Memakai DISTINCT untuk menghilangkan angka ganda.',
      kenapa: 'Dua nota dengan ongkir sama ikut terhapus.',
      benar: 'Perbaiki butirnya, bukan hasilnya.'
    }
  ],

  analogi: `Bayangkan menghitung **penumpang kereta** dari foto-foto.

Kalau setiap foto adalah satu gerbong pada satu saat, kamu boleh menjumlah foto dari semua gerbong. Tetapi kalau kamu juga menjumlah foto dari stasiun ke stasiun, penumpang yang duduk manis sejak awal terhitung berkali-kali. Fotonya tidak salah. Yang salah adalah lupa **satu foto itu mewakili apa**.`,

  latihan: [
    'Tentukan butir untuk absensi kuliah. Apa ukurannya, kalau tidak ada angka sama sekali?',
    'Bagi ongkir menurut nilai barang, bukan rata. Apa yang harus dijaga supaya totalnya tetap tepat?',
    'Rancang skema bintang untuk peminjaman perpustakaan.',
    'Cari satu laporan di aplikasimu yang menggabungkan induk dan anaknya. Apakah ada angka induk yang ikut dijumlah?'
  ]
});

TOPICS.push({
  id: 'dw-scd',
  judul: 'Dimensi yang Berubah Pelan (SCD)',
  kategori: 'dw',
  tag: ['SCD', 'slowly changing dimension', 'surrogate key', 'riwayat data', 'tipe 2', 'dimensi', 'fakta terlambat'],
  ringkas: 'Pelanggan pindah kota dan harga layanan naik; topik ini membahas cara menyimpan perubahannya supaya laporan tahun lalu tidak ikut berubah.',

  fungsi: `**Menjaga supaya laporan lama tetap sama walaupun data induknya sudah diperbarui.**

Terpakai di:

- **Omzet per wilayah** — pelanggan yang pindah kota
- **Kinerja tenaga penjual** — anggota tim yang berpindah
- **Harga dan tarif** — nota lama memakai harga lama
- **Audit** — apa yang diketahui sistem pada tanggal itu?`,

  feynman: {
    inti: `Temanmu pindah dari Bandung ke Medan bulan Juni. Kalau kamu **menghapus** alamat lamanya di buku telepon dan menulis yang baru, bukumu benar untuk hari ini. Tetapi kalau ditanya "bulan Februari kamu mengirim paket ke mana?", bukumu menjawab Medan. Salah.

Cara lain: coret alamat lama dengan tanggal, dan tulis alamat baru di baris berikutnya. Sekarang bukumu bisa menjawab dua pertanyaan: di mana ia **sekarang**, dan di mana ia **waktu itu**.

Harganya: orang yang sama punya dua baris. Jadi setiap baris butuh nomornya sendiri, dan paket bulan Februari menunjuk ke nomor yang lama.`,
    istilah: [
      { awam: 'menimpa nilai lama', teknis: 'SCD tipe 1' },
      { awam: 'menutup baris lama dan membuat baris baru', teknis: 'SCD tipe 2' },
      { awam: 'menyimpan nilai sebelumnya di kolom tambahan', teknis: 'SCD tipe 3' },
      { awam: 'nomor buatan gudang, bukan kode dari sumber', teknis: 'kunci pengganti (surrogate key)' },
      { awam: 'transaksi lama yang baru tiba', teknis: 'fakta terlambat' }
    ],
    uji: [
      'Kenapa kode pelanggan dari sumber tidak cukup sebagai kunci?',
      'Kapan menimpa justru pilihan yang tepat?',
      'Kenapa tipe 2 buruk untuk atribut yang berubah setiap hari?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih tipe untuk setiap atribut, menulis pembaruannya, dan mencari versi yang berlaku pada tanggal tertentu.',
    alat: ['SQL', 'Daftar atribut dimensi', 'Contoh perubahan'],
    langkah: [
      { judul: 'Daftar atributnya satu per satu',
        isi: `Tipe dipilih per kolom, bukan per tabel.` },
      { judul: 'Tanyakan akibat perubahannya',
        isi: `Kalau nilainya berubah, haruskah laporan lama ikut berubah? Ya: tipe 1. Tidak: tipe 2.` },
      { judul: 'Tambahkan kunci pengganti dan masa berlaku',
        isi: `Kolom mulai, sampai, dan penanda aktif.` },
      { judul: 'Bandingkan sebelum menulis',
        isi: `Hanya buat baris baru kalau nilainya benar-benar berbeda.` },
      { judul: 'Cari kunci menurut tanggal transaksi',
        isi: `Bukan menurut baris yang sedang aktif.` }
    ],
    cek: [
      'Setiap kode punya tepat satu baris aktif',
      'Masa berlaku tidak tumpang tindih dan tidak bolong',
      'Fakta memakai kunci pengganti',
      'Menjalankan pembaruan dua kali tidak menambah baris'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — satu pelanggan, dua baris, dua kota',

  konsep: `
**Tiga tipe utama**

| Tipe | Cara | Riwayat | Cocok untuk |
|---|---|---|---|
| 1 | timpa | hilang | perbaikan salah tulis |
| 2 | baris baru | lengkap | kota, segmen, harga |
| 3 | kolom "sebelumnya" | satu langkah | perubahan organisasi sekali waktu |

Ada juga tipe 0 (tidak pernah berubah, seperti tanggal lahir) dan gabungan, misalnya tipe 2 dengan kolom tambahan berisi nilai terkini supaya kedua pertanyaan bisa dijawab.

**Masa berlaku setengah terbuka**

Tulis mulai <= tanggal < sampai. Dengan begitu akhir baris lama sama dengan awal baris baru, tanpa celah dan tanpa tumpang tindih. Untuk baris aktif, sampai diisi tanggal yang sangat jauh, supaya kuerinya tidak perlu menangani nilai kosong.

**Kunci pengganti**

Bilangan urut buatan gudang. Alasannya:

- Satu pelanggan bisa punya banyak versi
- Kode dari dua sistem sumber bisa bertabrakan
- Kode sumber kadang dipakai ulang

**Atribut yang berubah cepat**

Umur, skor, atau saldo membuat tipe 2 membengkak. Jalan keluarnya: pindahkan ke tabel fakta, atau buat **dimensi mini** berisi rentang nilai.

**Dimensi terlambat**

Kadang transaksi tiba sebelum data pelanggannya. Buat baris sementara "belum dikenal" dengan kode itu, lalu lengkapi kemudian. Jangan membuang transaksinya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`SELECT kunci FROM pelanggan2
WHERE kode = ? AND mulai <= ? AND ? < sampai;
-- tanggalnya tanggal TRANSAKSI, bukan hari ini`,
      penjelasan: `
**Bagian 1**: kepindahan P1 menghasilkan satu baris baru. Menerapkan data yang sama lagi tidak mengubah apa pun, jadi prosesnya aman diulang.

**Bagian 2**: pertanyaan "omzet per kota" dijawab berbeda. Tipe 1 menyatakan semuanya di Medan, 600. Tipe 2 menyatakan 300 di Bandung dan 300 di Medan. Keduanya sah untuk pertanyaan yang berbeda: "pelanggan yang sekarang di Medan" atau "penjualan yang terjadi di Medan".

**Bagian 3**: nota bulan Mei yang baru tiba bulan Agustus tetap ditempelkan ke Bandung.

**Bagian 4**: menggabungkan lewat kode, bukan kunci pengganti, membuat setiap transaksi P1 terhitung dua kali: 1.100 alih-alih 600.

**Bagian 5**: atribut yang berubah setiap hari membuat 100.000 pelanggan menjadi 109,6 juta baris dalam tiga tahun.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Dimensi yang berubah pelan: menimpa, membuat
# baris baru, dan fakta yang datang terlambat.
# ============================================
import sqlite3

db = sqlite3.connect(":memory:")
q = lambda s, *a: db.execute(s, a).fetchall()
db.executescript("""
CREATE TABLE pelanggan1(kode, kota);
CREATE TABLE pelanggan2(kunci INTEGER PRIMARY KEY, kode, kota,
                        mulai, sampai, aktif);
CREATE TABLE beli(kunci, kode, tanggal, nilai);
""")
JAUH = "9999-12-31"


def terapkan(kode, kota, tgl):
    """Tipe 1 menimpa; tipe 2 menutup baris lama, menambah baru."""
    if q("SELECT 1 FROM pelanggan1 WHERE kode=?", kode):
        q("UPDATE pelanggan1 SET kota=? WHERE kode=?", kota, kode)
    else:
        q("INSERT INTO pelanggan1 VALUES(?,?)", kode, kota)
    lama = q("SELECT kota FROM pelanggan2 WHERE kode=? AND aktif", kode)
    if lama and lama[0][0] == kota:
        return "tidak berubah"
    q("UPDATE pelanggan2 SET sampai=?, aktif=0 WHERE kode=? AND aktif",
      tgl, kode)
    q("INSERT INTO pelanggan2(kode,kota,mulai,sampai,aktif)"
      " VALUES(?,?,?,?,1)", kode, kota, tgl, JAUH)
    return "baris baru"


def versi(kode, tgl):
    return q("SELECT kunci FROM pelanggan2 WHERE kode=? AND mulai<=?"
             " AND ?<sampai", kode, tgl, tgl)[0][0]


def beli(kode, tgl, nilai):
    q("INSERT INTO beli VALUES(?,?,?,?)", versi(kode, tgl), kode, tgl,
      nilai)


terapkan("P1", "Bandung", "2026-01-01")
terapkan("P2", "Medan", "2026-01-01")
beli("P1", "2026-02-10", 300)
beli("P2", "2026-02-11", 100)
print("1) P1 pindah kota pada 1 Juni")
print("  ", terapkan("P1", "Medan", "2026-06-01"), "|",
      terapkan("P1", "Medan", "2026-06-02"))
beli("P1", "2026-07-01", 200)
for b in q("SELECT * FROM pelanggan2 ORDER BY kode, mulai"):
    print("  ", b)

print("\n2) Omzet per kota, pertanyaan sama, dua jawaban")
print("   tipe 1:", q("SELECT kota, SUM(nilai) FROM beli JOIN pelanggan1"
                      " USING(kode) GROUP BY 1 ORDER BY 1"))
print("   tipe 2:", q("SELECT kota, SUM(nilai) FROM beli JOIN pelanggan2"
                      " USING(kunci) GROUP BY 1 ORDER BY 1"))

print("\n3) Nota bertanggal 20 Mei, baru tiba bulan Agustus")
k = versi("P1", "2026-05-20")
print("   kunci menurut tanggal transaksi:", k,
      q("SELECT kota FROM pelanggan2 WHERE kunci=?", k)[0][0])
k = q("SELECT kunci, kota FROM pelanggan2 WHERE kode='P1' AND aktif")[0]
print("   kalau asal pakai baris aktif   :", *k, "(keliru)")

print("\n4) Lupa memakai kunci pengganti: jumlahnya menggelembung")
print("   total sebenarnya :", q("SELECT SUM(nilai) FROM beli")[0][0])
print("   join lewat kode  :", q("SELECT SUM(nilai) FROM beli JOIN"
                                 " pelanggan2 USING(kode)")[0][0])

print("\n5) Tipe 2 untuk atribut yang sering berubah")
for ubah in (1, 12, 365):
    n = 100_000 * (1 + ubah * 3)
    print(f"   100.000 pelanggan, {ubah:3} perubahan/tahun, 3 tahun:"
          f" {n:>12,} baris")`
  },

  output: `1) P1 pindah kota pada 1 Juni
   baris baru | tidak berubah
   (1, 'P1', 'Bandung', '2026-01-01', '2026-06-01', 0)
   (3, 'P1', 'Medan', '2026-06-01', '9999-12-31', 1)
   (2, 'P2', 'Medan', '2026-01-01', '9999-12-31', 1)

2) Omzet per kota, pertanyaan sama, dua jawaban
   tipe 1: [('Medan', 600)]
   tipe 2: [('Bandung', 300), ('Medan', 300)]

3) Nota bertanggal 20 Mei, baru tiba bulan Agustus
   kunci menurut tanggal transaksi: 1 Bandung
   kalau asal pakai baris aktif   : 3 Medan (keliru)

4) Lupa memakai kunci pengganti: jumlahnya menggelembung
   total sebenarnya : 600
   join lewat kode  : 1100

5) Tipe 2 untuk atribut yang sering berubah
   100.000 pelanggan,   1 perubahan/tahun, 3 tahun:      400,000 baris
   100.000 pelanggan,  12 perubahan/tahun, 3 tahun:    3,700,000 baris
   100.000 pelanggan, 365 perubahan/tahun, 3 tahun:  109,600,000 baris`,

  proyek: [
    {
      nama: 'Harga layanan di aplikasi laundry (proyek Manajemen Proyek Informatika)',
      isi: `Aplikasi laundry kelompokku punya tabel layanan dengan kolom harga, dan tabel pesanan yang menunjuk ke layanan itu. Apa yang terjadi pada pesanan lama kalau harganya dinaikkan?

Kubaca lagi struktur tabelnya untuk catatan ini. Ternyata pesanan menyimpan **subtotal** yang dihitung saat pesanan dibuat. Ongkos antar dan diskonnya juga disalin. Jadi menaikkan harga tidak mengubah total nota lama. Itu keputusan yang tepat, dan pada dasarnya gagasan yang sama dengan tipe 2: catat nilai yang berlaku **waktu itu**.

Yang belum tersimpan adalah harga satuannya dan nama layanannya. Akibatnya:

- Harga per kilogram lama masih bisa dihitung balik dari subtotal dibagi berat, asalkan beratnya tidak dikoreksi belakangan
- Kalau nama layanan diubah, semua nota lama ikut berganti nama

Untuk aplikasi satu outlet, itu cukup. Kalau suatu hari dibuat laporan "omzet per jenis layanan selama tiga tahun", nama yang berubah akan menulis ulang sejarah. Perbaikannya sederhana: salin nama dan harga satuan ke pesanan, atau jangan mengubah layanan lama, melainkan nonaktifkan dan buat baris baru.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai kode sumber sebagai kunci gabungan di tipe 2.',
      kenapa: 'Setiap transaksi dikalikan banyaknya versi.',
      benar: 'Pakai kunci pengganti.'
    },
    {
      salah: 'Menempelkan fakta terlambat ke baris aktif.',
      kenapa: 'Penjualan lama tercatat di tempat baru.',
      benar: 'Cari versi menurut tanggal transaksinya.'
    },
    {
      salah: 'Memakai tipe 2 untuk semua kolom.',
      kenapa: 'Perbaikan salah ketik pun membuat baris baru.',
      benar: 'Pilih tipe per kolom.'
    },
    {
      salah: 'Membiarkan sampai kosong untuk baris aktif.',
      kenapa: 'Perbandingan dengan nilai kosong selalu gagal.',
      benar: 'Isi tanggal yang sangat jauh.'
    }
  ],

  analogi: `Bayangkan **kartu identitas lama** yang disimpan, tidak dibuang.

Foto dan alamatmu di sana sudah tidak berlaku, tetapi kontrak yang kamu tanda tangani lima tahun lalu merujuk ke kartu itu, bukan yang sekarang. Setiap kartu punya nomor seri dan masa berlaku sendiri. Kalau semua kartu lama ditimpa dengan yang baru, kontrak lamamu akan tampak ditandatangani orang yang **tinggal di alamat yang waktu itu belum ada**.`,

  latihan: [
    'Tambahkan kolom kota_kini di pelanggan2 supaya kedua pertanyaan bisa dijawab dari satu tabel.',
    'Tulis kueri yang menemukan masa berlaku yang tumpang tindih.',
    'Untuk dimensi mahasiswa, pilih tipe untuk: nama, prodi, IPK, dan tanggal lahir.',
    'Apa yang terjadi kalau dua perubahan untuk pelanggan yang sama tiba dalam satu hari?'
  ]
});

TOPICS.push({
  id: 'dw-etl',
  judul: 'ETL: Muat Bertahap & Kualitas Data',
  kategori: 'dw',
  tag: ['ETL', 'ELT', 'idempoten', 'incremental load', 'CDC', 'kualitas data', 'upsert'],
  ringkas: 'Memindahkan data setiap malam tanpa ada yang hilang atau terhitung dua kali, termasuk ketika prosesnya gagal di tengah jalan.',

  fungsi: `**Membuat pemindahan data yang aman diulang, cepat, dan jujur tentang data yang rusak.**

Terpakai di:

- **Pembaruan laporan harian** — hanya yang baru yang dipindahkan
- **Sinkronisasi antarsistem** — kasir ke pusat, aplikasi ke gudang
- **Impor berkas** — unggahan yang ditekan dua kali
- **Data untuk machine learning** — baris ganda merusak pelatihannya`,

  feynman: {
    inti: `Setiap malam kamu menyalin buku kas warung ke buku besar. Menyalin semuanya dari halaman pertama selalu benar, tetapi makin lama makin melelahkan.

Jadi kamu memberi pembatas halaman: malam ini lanjut dari sana. Cepat. Lalu listrik mati saat kamu baru menyalin separuh. Besok, kamu mulai lagi dari pembatas yang lama, dan separuh tadi **tertulis dua kali**.

Kecuali kamu punya aturan lain: setiap nota punya nomor, dan nomor yang sudah ada **ditimpa**, bukan ditambah. Sekarang kamu boleh mengulang sesering apa pun, dan hasilnya tetap sama.`,
    istilah: [
      { awam: 'diulang berkali-kali, hasilnya tetap sama', teknis: 'idempoten' },
      { awam: 'hanya mengambil yang berubah sejak terakhir', teknis: 'muat bertahap (incremental)' },
      { awam: 'pembatas "sudah sampai sini"', teknis: 'watermark' },
      { awam: 'perbarui kalau ada, tambahkan kalau belum', teknis: 'upsert (merge)' },
      { awam: 'membaca catatan perubahan basis data', teknis: 'change data capture (CDC)' }
    ],
    uji: [
      'Kenapa "tambahkan saja" berbahaya kalau prosesnya bisa diulang?',
      'Kenapa batas waktu harus dimundurkan sedikit?',
      'Kenapa baris yang dihapus di sumber tidak pernah ketahuan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis pemuatan yang idempoten, menangani data terlambat, dan memisahkan data rusak tanpa membuangnya.',
    alat: ['SQL dengan upsert', 'Tabel catatan proses', 'Aturan pemeriksaan'],
    langkah: [
      { judul: 'Simpan mentahannya dulu',
        isi: `Salinan apa adanya membuat semua langkah berikutnya bisa diulang.` },
      { judul: 'Tentukan kuncinya',
        isi: `Setiap baris harus punya tanda pengenal yang tetap.` },
      { judul: 'Ambil dengan batas yang longgar',
        isi: `Mundurkan batas waktunya sejauh data biasanya terlambat.` },
      { judul: 'Muat dengan upsert, dalam satu transaksi',
        isi: `Batas waktunya dimajukan hanya kalau seluruh muatan berhasil.` },
      { judul: 'Periksa dan cocokkan',
        isi: `Banyak baris masuk = lolos + karantina. Selisih berarti ada yang hilang.` }
    ],
    cek: [
      'Menjalankan dua kali memberi hasil sama',
      'Batas waktu dimajukan paling akhir',
      'Baris rusak masuk karantina dengan alasannya',
      'Ada pencocokan berkala dengan sumber'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — sepuluh malam, satu kegagalan',

  konsep: `
**ETL dan ELT**

ETL mengolah data sebelum dimuat. ELT memuat mentahannya lebih dulu, lalu mengolahnya di dalam gudang. ELT populer karena gudang modern cukup kuat, dan karena mentahannya tersimpan: kalau aturannya berubah, cukup diolah ulang.

**Lapisan yang lazim**

- **Mentah** — persis seperti sumbernya
- **Bersih** — tipe data benar, nama seragam, tanpa kembar
- **Siap pakai** — skema bintang

**Cara mengetahui apa yang berubah**

| Cara | Menangkap hapus | Beban sumber |
|---|---|---|
| muat semua | ya | besar |
| kolom waktu ubah | tidak | kecil |
| pemicu (trigger) | ya | sedang |
| CDC dari log basis data | ya | sangat kecil |

**Hapus lunak**

Kalau hanya ada kolom waktu ubah, mintalah aplikasi sumber menandai baris sebagai terhapus alih-alih menghapusnya. Atau bandingkan daftar kuncinya sesekali.

**Pemeriksaan kualitas**

- **Lengkap** — kolom wajib terisi
- **Sah** — nilai di rentang yang masuk akal
- **Unik** — kunci tidak berulang
- **Rujukan utuh** — kode pelanggannya ada di dimensi
- **Segar** — data terbaru tidak lebih tua dari yang dijanjikan
- **Wajar** — jumlah hari ini tidak jauh dari biasanya

Tentukan tindakannya: hentikan semuanya, karantina barisnya, atau hanya beri peringatan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`baru = {k: v for k, v in s.baris.items() if v[1] > batas}
gudang.update(baru)        # upsert: kunci yang sama ditimpa
batas = s.jam              # maju PALING AKHIR, setelah berhasil`,
      penjelasan: `
**Bagian 1**: sekali kegagalan di malam kelima. "Tambah saja" berakhir di 498.326 padahal sumbernya 399.592. Dua penyebabnya: separuh muatan yang terulang, dan koreksi nilai lama yang menjadi baris tambahan. "Perbarui menurut kunci" tepat, dan hanya membaca 9.518 baris dibanding 43.887 kalau memuat ulang semuanya.

**Bagian 2**: 5% data tiba sampai 3 jam terlambat. Tanpa kelonggaran, 421 baris hilang **selamanya**, tanpa pesan apa pun. Mundur 180 menit menghilangkan masalahnya, dengan harga setiap baris dibaca kira-kira empat kali. Itu aman karena pemuatannya idempoten.

**Bagian 3**: 20 baris dihapus di sumber, dan gudang tidak pernah tahu. Baris hantu itu terus ikut dijumlah.

**Bagian 4**: empat baris bermasalah masuk karantina bersama alasannya, dan jumlahnya cocok: 7 = 3 + 4.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# ETL yang boleh diulang: muat bertahap, data
# terlambat, percobaan ulang, dan pemeriksaan.
# ============================================
import random

r = random.Random(3)


class Sumber:
    """Tabel transaksi yang terus berubah."""

    def __init__(self):
        self.baris, self.jam = {}, 0

    def sibuk(self, n):
        for _ in range(n):
            self.jam += 1
            if self.baris and r.random() < .2:     # koreksi nilai lama
                k = r.choice(list(self.baris))
                self.baris[k] = (r.randint(1, 99), self.jam)
            else:
                self.baris[len(self.baris)] = (r.randint(1, 99), self.jam)

    def hapus(self, n):
        for k in r.sample(list(self.baris), n):
            del self.baris[k]
            self.baris[-k - 1] = (0, -1)           # penanda, tidak dikirim


def total(d):
    return sum(v for v, _ in d.values())


def jalankan(cara, malam=10):
    global r
    r = random.Random(3)
    s, gudang, batas, dibaca, tambah = Sumber(), {}, 0, 0, []
    for m in range(malam):
        s.sibuk(1000)
        if cara == "muat ulang semua":
            gudang = {k: v for k, v in s.baris.items() if v[1] >= 0}
            dibaca += len(gudang)
            continue
        baru = {k: v for k, v in s.baris.items() if v[1] > batas}
        dibaca += len(baru)
        if m == 4:                    # gagal separuh jalan, lalu diulang
            setengah = dict(list(baru.items())[:len(baru) // 2])
            tambah += setengah.items()
            gudang.update(setengah)
        tambah += baru.items()
        gudang.update(baru)
        batas = s.jam
    if cara == "tambah saja (append)":
        return sum(v for _, (v, _) in tambah), total(s.baris), dibaca
    return total(gudang), total(s.baris), dibaca


print("1) Sepuluh malam, sekali gagal di tengah lalu diulang")
print("   cara                    gudang   sumber   baris dibaca")
for c in ("muat ulang semua", "tambah saja (append)",
          "perbarui menurut kunci"):
    g, s, b = jalankan(c)
    print(f"   {c:<22} {g:7} {s:8} {b:10}  {'cocok' if g == s else 'SALAH'}")

print("\n2) Batas waktu yang terlalu percaya diri")
r = random.Random(5)
data = [(i, i + (r.randint(1, 180) if r.random() < .05 else 0))
        for i in range(10000)]        # (waktu kejadian, waktu tiba), menit
for longgar in (0, 60, 180):
    ada, ulang = set(), 0
    for jam in range(0, 10200, 60):
        for i, (t, tiba) in enumerate(data):
            if jam - 60 - longgar <= t < jam and tiba < jam:
                ulang += i in ada
                ada.add(i)
    print(f"   mundur {longgar:3} menit: hilang {10000 - len(ada):3},"
          f" dibaca ulang {ulang}")

print("\n3) Baris yang dihapus tidak punya waktu ubah")
r = random.Random(3)
s, g = Sumber(), {}
s.sibuk(1000)
g.update(s.baris)
s.hapus(20)
g.update({k: v for k, v in s.baris.items() if v[1] > 1000})
hidup = {k for k, v in s.baris.items() if v[1] >= 0}
print(f"   di sumber {len(hidup)}, di gudang {len(g)};"
      f" hantu: {len(set(g) - hidup)}")

print("\n4) Gerbang pemeriksaan sebelum dimuat")
kiriman = [(1, "2026-03-01", 50), (2, "2026-03-01", -10),
           (2, "2026-03-01", 70), (3, "2026-13-01", 20),
           (4, "2026-03-02", None), (5, "2026-03-02", 45),
           (5, "2026-03-02", 45)]
ATURAN = [("nilai kosong", lambda b, L: b[2] is None),
          ("nilai negatif", lambda b, L: b[2] is not None and b[2] < 0),
          ("bulan tidak sah", lambda b, L: not 1 <= int(b[1][5:7]) <= 12),
          ("kunci ganda", lambda b, L: b[0] in L)]
lolos, karantina = {}, []
for b in kiriman:
    g = [n for n, f in ATURAN if f(b, lolos)]
    if g:
        karantina.append((b[0], g))
    else:
        lolos[b[0]] = b
print("   lolos:", sorted(lolos), "| karantina:", karantina)
print(f"   {len(kiriman)} masuk = {len(lolos)} lolos +"
      f" {len(karantina)} karantina")`
  },

  output: `1) Sepuluh malam, sekali gagal di tengah lalu diulang
   cara                    gudang   sumber   baris dibaca
   muat ulang semua        399592   399592      43887  cocok
   tambah saja (append)    498326   399592       9518  SALAH
   perbarui menurut kunci  399592   399592       9518  cocok

2) Batas waktu yang terlalu percaya diri
   mundur   0 menit: hilang 421, dibaca ulang 0
   mundur  60 menit: hilang 249, dibaca ulang 9579
   mundur 180 menit: hilang   0, dibaca ulang 29195

3) Baris yang dihapus tidak punya waktu ubah
   di sumber 774, di gudang 794; hantu: 20

4) Gerbang pemeriksaan sebelum dimuat
   lolos: [1, 2, 5] | karantina: [(2, ['nilai negatif']), (3, ['bulan tidak sah']), (4, ['nilai kosong']), (5, ['kunci ganda'])]
   7 masuk = 3 lolos + 4 karantina`,

  proyek: [
    {
      nama: 'Memuat data Steam dua kali (data proyek Data Mining)',
      isi: `Dataset Steam proyekku berisi 200.000 baris. Untuk catatan ini kucari baris yang persis sama, dan ada **707**. Semuanya baris pembelian: pengguna yang sama, game yang sama, muncul dua kali.

Apakah itu data ganda atau dua pembelian sungguhan, misalnya hadiah? Datanya tidak punya nomor transaksi atau tanggal, jadi **tidak bisa dipastikan**. Itu pelajaran pertamanya: tanpa kunci dari sumber, kita hanya bisa membuat kebijakan, bukan mengetahui kebenaran.

Akibat kebijakan itu terlihat saat menggabungkan pembelian dengan permainan:

| Cara | Total jam |
|---|---|
| langsung dari baris permainan | 3.445.366 |
| digabung dengan pembelian yang masih kembar | 3.452.238 |

Kelebihannya hanya 6.872 jam, 0,2%. Terlalu kecil untuk terlihat di grafik, dan cukup besar untuk membuat dua laporan tidak pernah cocok.

Pola pembelian tidak terpengaruh, karena algoritmanya bekerja dengan **himpunan** game per pengguna; game yang muncul dua kali tetap satu anggota. Kunci (pengguna, game) dengan upsert akan memberi hasil yang sama untuk semua keperluan lain, dan memuat berkas itu dua kali tidak akan mengubah apa pun.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memajukan batas waktu sebelum muatannya selesai.',
      kenapa: 'Kalau gagal, sisanya tidak pernah diambil lagi.',
      benar: 'Majukan dalam transaksi yang sama, paling akhir.'
    },
    {
      salah: 'Membuang baris rusak diam-diam.',
      kenapa: 'Totalnya kurang dan tidak ada yang tahu sebabnya.',
      benar: 'Simpan di karantina dengan alasannya.'
    },
    {
      salah: 'Mengandalkan waktu ubah untuk baris yang dihapus.',
      kenapa: 'Baris yang sudah tidak ada tidak bisa mengaku berubah.',
      benar: 'Pakai hapus lunak, CDC, atau pencocokan kunci.'
    },
    {
      salah: 'Membersihkan langsung di berkas sumber.',
      kenapa: 'Tidak bisa diulang dan tidak ada jejaknya.',
      benar: 'Simpan mentahannya, bersihkan dengan kode.'
    }
  ],

  analogi: `Bayangkan **mengisi air minum** dari sumur ke bak setiap malam dengan ember.

"Tuang tiga ember" salah kalau kemarin sudah sempat dituang satu lalu kamu dipanggil pergi. "**Isi sampai garis**" selalu benar, berapa kali pun kamu mulai lagi. Perintah pertama bercerita tentang tindakan, yang kedua tentang **hasil akhir**. Pemuatan yang idempoten selalu ditulis dengan cara kedua.`,

  latihan: [
    'Tulis upsert di SQLite dengan INSERT ... ON CONFLICT dan jalankan dua kali.',
    'Tambahkan pencocokan kunci pada bagian 3 supaya baris hantu ditandai.',
    'Aturan mana yang sebaiknya menghentikan seluruh proses, dan mana yang cukup karantina?',
    'Kalau data bisa terlambat sampai 7 hari tetapi 99,9%-nya tiba dalam 1 jam, apa strategimu?'
  ]
});

TOPICS.push({
  id: 'dw-olap',
  judul: 'Kubus OLAP & Ringkasan Tersimpan',
  kategori: 'dw',
  tag: ['OLAP', 'kubus data', 'materialized view', 'roll-up', 'drill-down', 'HyperLogLog', 'agregat'],
  ringkas: 'Menggulung dan menggali data dari banyak arah, memilih ringkasan mana yang layak disimpan, dan kenapa hitungan orang unik tidak bisa dijumlahkan.',

  fungsi: `**Menjawab pertanyaan ringkasan dengan cepat tanpa menyimpan semua ringkasan yang mungkin.**

Terpakai di:

- **Dasbor yang interaktif** — klik bulan, muncul harinya
- **Tabel pivot** — kubus kecil di lembar kerja
- **Pengunjung unik** — harian, mingguan, bulanan
- **Tagihan gudang awan** — makin sedikit baris dibaca, makin murah`,

  feynman: {
    inti: `Kamu punya sejuta struk belanja. Bos bertanya omzet per toko. Kamu menjumlah semuanya, satu jam. Besok ia bertanya per bulan. Satu jam lagi.

Lebih baik buat rekap. Tetapi rekap yang mana? Per toko, per bulan, per produk, dan semua gabungannya: terlalu banyak. Untungnya rekap "per toko per bulan" bisa dipakai menjawab "per toko" **dan** "per bulan", tinggal dijumlah lagi.

Satu hal yang tidak bisa dijumlah lagi: **orang**. Pembeli bulan Januari 100, Februari 100. Berapa pembelinya selama dua bulan? Mungkin 200. Mungkin tetap 100 orang yang sama.`,
    istilah: [
      { awam: 'dari hari ke bulan ke tahun', teknis: 'menggulung (roll-up)' },
      { awam: 'dari tahun ke bulan ke hari', teknis: 'menggali (drill-down)' },
      { awam: 'mengunci satu dimensi pada satu nilai', teknis: 'mengiris (slice)' },
      { awam: 'ringkasan yang disimpan sebagai tabel', teknis: 'materialized view' },
      { awam: 'semua kombinasi dimensi beserta hubungannya', teknis: 'kisi kuboid (lattice)' }
    ],
    uji: [
      'Kenapa ringkasan per hari per produk bisa hampir sebesar datanya sendiri?',
      'Kenapa memilih beberapa ringkasan sudah cukup?',
      'Kenapa sketsa bisa digabung, sedangkan jumlah orang unik tidak?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menaksir ukuran kubus, memilih ringkasan yang disimpan, dan menghitung unik dengan benar.',
    alat: ['SQL dengan GROUP BY', 'Data fakta', 'Catatan kueri yang sering dipakai'],
    langkah: [
      { judul: 'Kumpulkan pertanyaan yang sering',
        isi: `Dari catatan kueri, bukan dari bayangan.` },
      { judul: 'Hitung ukuran setiap kombinasi',
        isi: `Kombinasi yang ukurannya hampir sama dengan fakta tidak layak disimpan.` },
      { judul: 'Pilih satu per satu',
        isi: `Ambil yang paling banyak mengurangi baris dibaca, lalu hitung ulang.` },
      { judul: 'Berhenti saat manfaatnya kecil',
        isi: `Setiap ringkasan harus diperbarui setiap malam.` },
      { judul: 'Pisahkan ukuran yang tidak bisa digulung',
        isi: `Orang unik, median, dan persentil butuh cara khusus.` }
    ],
    cek: [
      'Ringkasan memberi angka yang sama dengan fakta',
      'Ringkasan ikut diperbarui bersama fakta',
      'Hitungan unik tidak dijumlah antarbulan',
      'Hirarki tanggalnya jelas (minggu tidak pas di dalam bulan)'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — enam belas kombinasi, lima yang dipilih',

  konsep: `
**Kubus**

Dengan n dimensi ada 2^n kombinasi, dari yang paling rinci sampai total. Kalau setiap dimensi punya tingkatan (hari, bulan, tahun), kombinasinya lebih banyak lagi. SQL menyediakannya lewat GROUP BY CUBE dan ROLLUP.

**Kenapa ukurannya mengejutkan**

Ringkasan mengecil hanya kalau banyak fakta jatuh di sel yang sama. Untuk 360 hari × 200 produk × 20 toko ada 1,44 juta sel, jauh lebih banyak dari 60.000 faktanya. Jadi hampir tidak ada yang tergabung.

**Memilih dengan cara rakus**

Setiap kombinasi bisa dijawab dari ringkasan mana pun yang memuat semua dimensinya. Algoritma rakus: simpan yang paling banyak menurunkan total baris dibaca, lalu ulangi. Harinarayan dan rekannya membuktikan cara ini mendapat sedikitnya 63% dari manfaat terbaik yang mungkin.

**Tiga jenis fungsi ringkasan**

- **Distributif** — jumlah, banyak, terbesar: bisa digulung langsung
- **Aljabar** — rata-rata: simpan jumlah dan banyaknya
- **Holistik** — median, orang unik: tidak bisa dari ringkasan

**Sketsa**

HyperLogLog menghitung orang unik secara kira-kira dengan mengingat, di setiap ember, deret nol terpanjang dari hasil hash. Dua sketsa digabung dengan mengambil **yang terbesar** per ember, jadi orang yang sama tidak terhitung dua kali. Galat bakunya sekitar 1,04 / akar(m), dengan m banyak ember.

**ROLAP dan MOLAP**

ROLAP menghitung dari tabel biasa. MOLAP menyimpan kubusnya sebagai larik. Gudang berbasis kolom sekarang cukup cepat sehingga banyak orang tidak lagi membuat kubus penuh.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def biaya(S):
    """Baris yang dibaca kalau setiap kombinasi ditanya sekali."""
    return sum(min(UKUR[s] for s in S if set(d) <= set(s)) for d in UKUR)

b = min((d for d in UKUR if d not in simpan),
        key=lambda d: biaya(simpan + [d]))`,
      penjelasan: `
**Bagian 1**: tiga toko teratas, lalu digali menjadi omzet bulanan satu toko.

**Bagian 2**: menyimpan **semua** kombinasi butuh 228.887 baris, hampir empat kali faktanya. Ringkasan "hari × produk × toko" berisi 57.341 baris dari 60.000 fakta, jadi nyaris tidak meringkas apa pun.

**Bagian 3**: dua ringkasan pertama saja sudah menurunkan baris dibaca dari 934.560 menjadi 351.348. Ringkasan keempat besar (42.746 baris) dan manfaatnya jauh lebih kecil. Di sekitar situlah biasanya kita berhenti.

**Bagian 4**: menjumlahkan pembeli unik per bulan memberi 37.881, padahal pembelinya hanya **5.000**. Dua belas sketsa berisi 1.024 angka digabung menjadi 5.076, meleset 1,5%. Galat baku untuk ukuran ini sekitar 3%.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Kubus OLAP: menggulung, memilih ringkasan yang
# layak disimpan, dan hitungan unik.
# ============================================
import random
from itertools import combinations

r = random.Random(7)
DIM = {"hari": 360, "produk": 200, "toko": 20, "member": 2}
F = []
for _ in range(60000):
    F.append((r.randrange(360), int(200 * r.random() ** 2),
              r.randrange(20), int(r.random() < .3),
              r.randint(1, 9), r.randrange(5000)))
NAMA = list(DIM)


def gulung(dims, dari=F, kolom=NAMA):
    """Ringkas ke dims; kembalikan tabel (kunci -> jumlah)."""
    i = [kolom.index(d) for d in dims]
    h = {}
    for b in dari:
        k = tuple(b[j] for j in i)
        h[k] = h.get(k, 0) + b[len(kolom)]
    return h


print("1) Menggulung, memotong, menggali")
t = gulung(("toko",))
print("  per toko (3 teratas):", sorted(t.items(), key=lambda x: -x[1])[:3])
bulan = {}
for (h, k), v in gulung(("hari", "toko")).items():
    if k == 3:
        bulan[h // 30 + 1] = bulan.get(h // 30 + 1, 0) + v
print("  toko 3 per bulan    :", list(bulan[b] for b in range(1, 13)))

print("\n2) Semua 16 kombinasi: berapa barisnya?")
UKUR, V = {}, {}
for n in range(5):
    for d in combinations(NAMA, n):
        V[d] = gulung(d)
        UKUR[d] = len(V[d])
for d in (tuple(NAMA), ("hari", "produk", "toko"), ("hari", "produk"),
          ("produk", "toko"), ("hari", "toko"), ("produk",), ()):
    print(f"  {' x '.join(d) or 'total':<30} {UKUR[d]:6}")
print("  jumlah semuanya", sum(UKUR.values()), "dari", len(F), "fakta")

print("\n3) Memilih ringkasan yang disimpan (rakus)")
puncak = tuple(NAMA)
simpan = [puncak]


def biaya(S):
    """Baris yang dibaca kalau setiap kombinasi ditanya sekali."""
    return sum(min(UKUR[s] for s in S if set(d) <= set(s)) for d in UKUR)


print(f"  hanya puncak: {biaya(simpan)} baris dibaca")
for _ in range(5):
    b = min((d for d in UKUR if d not in simpan),
            key=lambda d: biaya(simpan + [d]))
    simpan.append(b)
    print(f"  + {' x '.join(b):<24} ({UKUR[b]:5} baris) ->"
          f" {biaya(simpan):7}")
print(f"  semua disimpan: {biaya(list(UKUR))} baris dibaca")
a = gulung(("toko",), [k + (v,) for k, v in V["produk", "toko"].items()],
           ["produk", "toko"])
print("  digulung dari ringkasan = dari fakta:", a == V["toko",])

print("\n4) Pembeli unik tidak bisa dijumlahkan")
per = {}
for h, _, _, _, _, p in F:
    per.setdefault(h // 30, set()).add(p)
print("  jumlah pembeli unik 12 bulan:", sum(map(len, per.values())))
print("  pembeli unik setahun        :", len(set().union(*per.values())))


def acak(x):
    x = (x + 1) * 0x9E3779B97F4A7C15 % 2 ** 64
    x = (x ^ x >> 30) * 0xBF58476D1CE4E5B9 % 2 ** 64
    x = (x ^ x >> 27) * 0x94D049BB133111EB % 2 ** 64
    return x ^ x >> 31


def sketsa(orang, m=1024):
    """HyperLogLog: ingat deret nol terpanjang per ember."""
    R = [0] * m
    for o in orang:
        h = acak(o)
        w = h >> 10
        R[h % m] = max(R[h % m], 55 - w.bit_length())
    return R


S = [sketsa(p) for p in per.values()]
G = [max(k) for k in zip(*S)]              # gabungan 12 bulan
m = 1024
taksir = .7213 / (1 + 1.079 / m) * m * m / sum(2.0 ** -x for x in G)
print(f"  sketsa 1.024 angka per bulan, digabung: {taksir:.0f}")`
  },

  output: `1) Menggulung, memotong, menggali
  per toko (3 teratas): [((2,), 15376), ((11,), 15354), ((1,), 15349)]
  toko 3 per bulan    : [1249, 1464, 1237, 1316, 1124, 1327, 1169, 1240, 1224, 1128, 1220, 1046]

2) Semua 16 kombinasi: berapa barisnya?
  hari x produk x toko x member   58410
  hari x produk x toko            57341
  hari x produk                   35835
  produk x toko                    3999
  hari x toko                      7199
  produk                            200
  total                               1
  jumlah semuanya 228887 dari 60000 fakta

3) Memilih ringkasan yang disimpan (rakus)
  hanya puncak: 934560 baris dibaca
  + produk x toko x member   ( 7813 baris) ->  529784
  + hari x toko x member     (13801 baris) ->  351348
  + hari x member            (  720 baris) ->  311000
  + hari x produk x member   (42746 baris) ->  279672
  + toko x member            (   40 baris) ->  262766
  semua disimpan: 228887 baris dibaca
  digulung dari ringkasan = dari fakta: True

4) Pembeli unik tidak bisa dijumlahkan
  jumlah pembeli unik 12 bulan: 37881
  pembeli unik setahun        : 5000
  sketsa 1.024 angka per bulan, digabung: 5076`,

  proyek: [
    {
      nama: 'Kubus kecil dari data Steam (data proyek Data Mining)',
      isi: `Data Steam punya tiga dimensi: pengguna, game, dan perilaku (beli atau main). Ada delapan kombinasi, dan untuk catatan ini kuhitung ukurannya:

| Kombinasi | Baris |
|---|---|
| pengguna × game × perilaku | 199.281 |
| pengguna × game | 128.804 |
| pengguna × perilaku | 23.743 |
| game × perilaku | **8.755** |
| pengguna | 12.393 |
| game | 5.155 |
| perilaku | 2 |

Pertanyaan yang paling sering untuk data ini adalah tentang game: paling banyak dibeli, paling lama dimainkan. Ringkasan "game × perilaku" menjawab semuanya dengan membaca 8.755 baris, bukan 199.281. Sekitar **23 kali** lebih sedikit, dan sekaligus bisa digulung menjadi "game" atau "perilaku".

Lalu jebakannya. Dari ringkasan itu aku bisa mendapat jumlah pemain unik per game. Kalau dijumlahkan, hasilnya 70.477. Pemain uniknya sebenarnya **11.350**: rata-rata satu orang memainkan enam game, jadi ia terhitung enam kali. Angka 70.477 tidak salah, tetapi artinya "pasangan pemain-game", bukan "pemain".`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyimpan semua kombinasi.',
      kenapa: 'Lebih besar dari datanya dan lama diperbarui.',
      benar: 'Pilih yang paling banyak menghemat.'
    },
    {
      salah: 'Menjumlah pengunjung unik harian menjadi bulanan.',
      kenapa: 'Orang yang sama terhitung setiap hari.',
      benar: 'Hitung ulang dari data rinci atau gabungkan sketsa.'
    },
    {
      salah: 'Lupa memperbarui ringkasan setelah koreksi data.',
      kenapa: 'Dasbor dan laporan rinci tidak cocok.',
      benar: 'Perbarui keduanya dalam satu proses.'
    },
    {
      salah: 'Menggulung minggu ke bulan.',
      kenapa: 'Satu minggu bisa berada di dua bulan.',
      benar: 'Gulung dari hari.'
    }
  ],

  analogi: `Bayangkan **peta dengan beberapa tingkat perbesaran**.

Tidak ada yang mencetak peta untuk setiap jarak pandang yang mungkin. Beberapa tingkat sudah cukup: negara, provinsi, kota. Tingkat di antaranya didapat dengan menggabungkan yang lebih rinci. Tetapi kalau ditanya "berapa **bahasa** yang dipakai di negara ini?", kamu tidak boleh menjumlah banyaknya bahasa di setiap kota; bahasa yang sama dipakai di mana-mana.`,

  latihan: [
    'Tulis GROUP BY untuk keempat kombinasi dari dua dimensi, lalu gabungkan dengan UNION ALL.',
    'Ubah bobotnya: kalau pertanyaan "per produk" sepuluh kali lebih sering, ringkasan mana yang terpilih?',
    'Simpan jumlah dan banyaknya per hari, lalu hitung rata-rata per bulan. Kenapa tidak boleh merata-ratakan rata-ratanya?',
    'Kurangi embernya menjadi 64. Seberapa jauh taksirannya meleset?'
  ]
});

TOPICS.push({
  id: 'dw-kolom',
  judul: 'Penyimpanan Kolom, Kompresi & Partisi',
  kategori: 'dw',
  tag: ['columnar', 'parquet', 'kompresi', 'run-length encoding', 'dictionary encoding', 'partisi', 'bitmap index'],
  ringkas: 'Kenapa gudang data menyimpan tabel per kolom, bagaimana data yang sama menjadi belasan kali lebih kecil, dan kenapa urutan baris ikut menentukan.',

  fungsi: `**Membaca sesedikit mungkin data untuk menjawab kueri ringkasan.**

Terpakai di:

- **Parquet dan ORC** — format berkas untuk data besar
- **BigQuery, Snowflake, ClickHouse, DuckDB** — semuanya berbasis kolom
- **Menekan biaya** — banyak layanan menagih menurut byte yang dibaca
- **Analisis di laptop** — jutaan baris tanpa server`,

  feynman: {
    inti: `Bayangkan arsip formulir mahasiswa, satu lembar per orang. Untuk menghitung rata-rata IPK, kamu harus membuka **setiap lembar**, walau yang dilihat hanya satu kotak kecil.

Sekarang bayangkan formulirnya digunting. Semua kotak IPK ditempel berderet di satu gulungan, semua kota di gulungan lain. Untuk rata-rata IPK, cukup buka satu gulungan.

Ada bonusnya. Gulungan kota berisi "Medan, Medan, Medan, Medan". Tidak perlu ditulis empat kali; cukup "**Medan × 4**". Isi yang sejenis dan berdekatan selalu lebih mudah dipadatkan.`,
    istilah: [
      { awam: 'nilai satu kolom disimpan berdampingan', teknis: 'penyimpanan kolom (columnar)' },
      { awam: 'nilai diganti nomor pendek', teknis: 'dictionary encoding' },
      { awam: 'nilai berulang ditulis sekali dengan banyaknya', teknis: 'run-length encoding (RLE)' },
      { awam: 'catatan nilai terkecil dan terbesar per blok', teknis: 'zone map (min-max index)' },
      { awam: 'data dipecah menurut tanggal atau wilayah', teknis: 'partisi' }
    ],
    uji: [
      'Kenapa mengurutkan baris bisa mengecilkan berkas?',
      'Kenapa penyimpanan kolom buruk untuk aplikasi kasir?',
      'Kenapa partisi menurut nomor pelanggan biasanya keputusan buruk?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menaksir berapa byte yang dibaca sebuah kueri, serta memilih urutan dan partisi yang membantu.',
    alat: ['Data dengan beberapa kolom', 'Python', 'DuckDB atau Parquet untuk praktik'],
    langkah: [
      { judul: 'Lihat kueri yang sering',
        isi: `Kolom mana yang dipilih, dan kolom mana yang dipakai menyaring?` },
      { judul: 'Sebutkan kolomnya',
        isi: `Hindari SELECT bintang; di simpanan kolom, setiap kolom tambahan berarti byte tambahan.` },
      { judul: 'Partisi menurut kolom penyaring utama',
        isi: `Hampir selalu tanggal. Jaga supaya setiap partisi tidak terlalu kecil.` },
      { judul: 'Urutkan di dalam partisi',
        isi: `Mulai dari kolom yang nilainya sedikit dan sering disaring.` },
      { judul: 'Ukur byte yang dibaca',
        isi: `Bukan hanya lamanya.` }
    ],
    cek: [
      'Kueri hanya menyebut kolom yang dipakai',
      'Saringan tanggal benar-benar melewati blok lain',
      'Partisi tidak terlalu banyak dan kecil',
      'Data ditulis dalam kelompok besar, bukan satu per satu'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kolom tanggal: 800 KB menjadi 0,4 KB',

  konsep: `
**Baris lawan kolom**

| | Simpanan baris | Simpanan kolom |
|---|---|---|
| mengambil satu nota utuh | cepat | lambat |
| menjumlah satu kolom | membaca semuanya | membaca satu kolom |
| menambah satu baris | murah | mahal |
| kompresi | sedang | tinggi |

**Pemadatan ringan**

- **Kamus** — lima nama kota cukup 3 bit per baris
- **RLE** — nilai dan banyaknya; sangat tergantung urutan
- **Selisih (delta)** — simpan beda dari nilai sebelumnya; cocok untuk waktu
- **Bit-packing** — angka kecil tidak perlu 64 bit

Pemadatan ini murah dibuka, dan sebagian operasi bisa dikerjakan **tanpa** membukanya: "Medan × 4000" langsung dihitung 4.000.

**Melewati blok**

Setiap blok menyimpan nilai terkecil dan terbesarnya. Kalau tanggal yang dicari di luar rentang itu, bloknya tidak dibaca. Ini hanya berguna kalau datanya **terurut** atau setidaknya mengelompok.

**Partisi**

Setiap partisi menjadi folder atau berkas sendiri. Terlalu banyak partisi kecil justru lambat, karena setiap berkas punya biaya buka.

**Indeks bitmap**

Satu deret bit untuk setiap nilai. "Medan DAN batal" menjadi satu operasi AND. Bagus untuk kolom dengan sedikit nilai, buruk untuk data yang sering diubah.

**Cara menangani perubahan**

Baris baru ditampung dulu di simpanan kecil berbasis baris, lalu digabung ke simpanan kolom secara berkala.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def kamus(k):
    """Setiap nilai unik disimpan sekali; isinya nomor sependek mungkin."""
    u = set(k)
    bit = max(1, (len(u) - 1).bit_length())
    return polos(u) + len(k) * bit // 8`,
      penjelasan: `
**Bagian 1**: dari 3.959 KB menjadi 375 KB hanya dengan memilih pemadatan terbaik per kolom. Setelah barisnya **diurutkan**, menjadi 253 KB. Kolom tanggal turun dari 800 KB ke 0,4 KB karena hanya ada 28 deret. Kolom nilai, yang acak dan ada di urutan terakhir, hampir tidak terpengaruh.

**Bagian 2**: menjumlah nilai untuk satu kota membaca 154 KB, bukan 3.959.

**Bagian 3**: tanpa urutan, tanggal 15 mungkin ada di semua 50 blok. Setelah diurutkan, cukup 3.

**Bagian 4**: satu operasi AND menemukan 212 baris, sama dengan pemeriksaan satu per satu.

**Bagian 5**: harganya. Mengubah satu baris menyentuh lima kolom dan menulis ulang bloknya, jadi simpanan kolom bukan untuk transaksi harian.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Penyimpanan kolom: kamus, deret berulang, dan
# melompati blok yang tidak perlu dibaca.
# ============================================
import random

r = random.Random(2)
KOTA = ["Jakarta", "Surabaya", "Medan", "Makassar", "Bandung"]
STATUS = ["selesai", "selesai", "selesai", "batal", "dikirim"]
N = 100_000
B = [(20260101 + r.randrange(28), r.choice(KOTA), r.choice(STATUS),
      r.randrange(1000), r.randrange(1, 500) * 1000) for _ in range(N)]
KOLOM = ["tanggal", "kota", "status", "produk", "nilai"]


def polos(k):
    """Byte kalau ditulis apa adanya: angka 8, teks 1 + panjang."""
    return sum(8 if isinstance(v, int) else len(v) + 1 for v in k)


def kamus(k):
    """Setiap nilai unik disimpan sekali; isinya nomor sependek mungkin."""
    u = set(k)
    bit = max(1, (len(u) - 1).bit_length())
    return polos(u) + len(k) * bit // 8


def deret(k):
    """Nilai berulang ditulis sekali dengan banyaknya (4 byte)."""
    n = 1 + sum(a != b for a, b in zip(k, k[1:]))
    u = set(k)
    bit = max(1, (len(u) - 1).bit_length())
    return polos(u) + n * (4 + (bit + 7) // 8)


def ukur(B):
    h = {}
    for i, n in enumerate(KOLOM):
        k = [b[i] for b in B]
        h[n] = (polos(k), kamus(k), deret(k))
    return h


print("1) Ukuran 100.000 baris (KB)")
print("   kolom      polos   kamus   deret   deret (terurut)")
U, T = ukur(B), ukur(sorted(B))
for n in KOLOM:
    print(f"   {n:<8}", *(f"{v / 1000:7.1f}" for v in U[n]),
          f"{T[n][2] / 1000:9.1f}")
total = sum(u[0] for u in U.values())
acak = sum(min(u) for u in U.values())
urut = sum(min(u) for u in T.values())
print(f"   terbaik per kolom: {total / 1000:.0f} -> {acak / 1000:.0f}"
      f" -> {urut / 1000:.0f} KB setelah diurutkan")

print("\n2) SUM(nilai) WHERE kota = 'Medan': byte yang dibaca")
print(f"   baris: {total / 1000:.0f} KB | kolom:"
      f" {(min(U['kota']) + min(U['nilai'])) / 1000:.0f} KB")


def blok(B, ukuran=2000):
    """Catat nilai terkecil dan terbesar tanggal di setiap blok."""
    return [(min(b[0] for b in B[i:i + ukuran]),
             max(b[0] for b in B[i:i + ukuran]))
            for i in range(0, len(B), ukuran)]


print("\n3) Melompati blok: WHERE tanggal = 20260115")
for nama, D in (("urut kedatangan acak", B), ("diurutkan tanggal",
                                              sorted(B))):
    Z = blok(D)
    n = sum(a <= 20260115 <= b for a, b in Z)
    print(f"   {nama:<22}: {n} dari {len(Z)} blok dibaca")

print("\n4) Indeks bitmap: kota = Medan DAN status = batal")
bit = {}
for i, b in enumerate(B):
    for v in b[1:3]:
        bit[v] = bit.get(v, 0) | (1 << i) if i < 5000 else bit.get(v, 0)
h = bit["Medan"] & bit["batal"]
print(f"   5.000 baris, satu operasi AND: {h.bit_count()} cocok, benar:",
      h.bit_count() == sum(b[1] == "Medan" and b[2] == "batal"
                           for b in B[:5000]))

print("\n5) Harganya: mengubah satu baris")
print(f"   simpanan baris: 1 tempat | simpanan kolom: {len(KOLOM)} kolom,"
      f" masing-masing blok 2.000 nilai ditulis ulang")`
  },

  output: `1) Ukuran 100.000 baris (KB)
   kolom      polos   kamus   deret   deret (terurut)
   tanggal    800.0    62.7   482.1       0.4
   kota       799.6    37.5   401.2       0.7
   status     759.7    25.0   278.8       2.1
   produk     800.0   133.0   607.5     524.5
   nilai      800.0   116.5   603.0     602.9
   terbaik per kolom: 3959 -> 375 -> 253 KB setelah diurutkan

2) SUM(nilai) WHERE kota = 'Medan': byte yang dibaca
   baris: 3959 KB | kolom: 154 KB

3) Melompati blok: WHERE tanggal = 20260115
   urut kedatangan acak  : 50 dari 50 blok dibaca
   diurutkan tanggal     : 3 dari 50 blok dibaca

4) Indeks bitmap: kota = Medan DAN status = batal
   5.000 baris, satu operasi AND: 212 cocok, benar: True

5) Harganya: mengubah satu baris
   simpanan baris: 1 tempat | simpanan kolom: 5 kolom, masing-masing blok 2.000 nilai ditulis ulang`,

  proyek: [
    {
      nama: 'Berkas CSV Steam dilihat per kolom (data proyek Data Mining)',
      isi: `Berkas CSV Steam di proyekku berukuran 8,96 MB. Untuk catatan ini kuhitung ukurannya kalau disimpan per kolom, dengan memilih kamus atau RLE yang lebih kecil:

| Kolom | Sebagai teks | Setelah dipadatkan |
|---|---|---|
| nama game | 3,93 MB | 0,44 MB |
| pengguna | 1,88 MB | 0,19 MB |
| perilaku | 1,52 MB | 0,03 MB |
| jam | 0,83 MB | 0,28 MB |
| **jumlah** | 8,16 MB | **0,94 MB** |

Hampir sepuluh kali lebih kecil. Kompresi umum (zlib) pada berkas aslinya menghasilkan 1,52 MB, dan harus dibuka seluruhnya untuk membaca satu kolom.

Lalu kucoba mengurutkannya, dan hasilnya **tidak** seperti yang kuharapkan. Diurutkan menurut perilaku lalu game, kolom game turun drastis ke 0,17 MB, tetapi kolom pengguna naik dari 0,19 ke 0,47 MB karena penggunanya sekarang tercerai-berai. Totalnya 0,92 MB, nyaris sama.

Sebabnya: data aslinya **sudah** terurut menurut pengguna. Mengurutkan ulang hanya memindahkan keuntungannya ke kolom lain. Jadi pilihan urutan bukan soal ukuran, melainkan soal kueri: kalau yang ditanya tentang game, urutkan menurut game.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai SELECT bintang di gudang kolom.',
      kenapa: 'Semua kolom dibaca, termasuk teks yang panjang.',
      benar: 'Sebut kolom yang diperlukan.'
    },
    {
      salah: 'Menulis satu baris setiap transaksi.',
      kenapa: 'Setiap tulisan mengganggu semua kolom.',
      benar: 'Kumpulkan, lalu tulis ribuan sekaligus.'
    },
    {
      salah: 'Membuat partisi untuk setiap pelanggan.',
      kenapa: 'Ribuan berkas kecil, masing-masing dengan biaya buka.',
      benar: 'Partisi menurut tanggal, urutkan menurut pelanggan.'
    },
    {
      salah: 'Membungkus kolom penyaring dengan fungsi.',
      kenapa: 'Nilai terkecil dan terbesar blok tidak bisa dipakai.',
      benar: 'Bandingkan kolomnya langsung dengan rentang.'
    }
  ],

  analogi: `Bayangkan **rak supermarket** dibanding **keranjang belanja**.

Keranjang memuat sedikit dari segalanya untuk satu orang: mudah dibawa ke kasir. Rak memuat banyak dari satu jenis: mudah dihitung dan ditumpuk rapat. Kalau ditanya "berapa botol kecap yang ada?", kamu ke rak, bukan membuka semua keranjang. Tetapi kalau harus menyiapkan **satu keranjang** dengan mengambil dari dua puluh rak, kamu akan berkeliling lama.`,

  latihan: [
    'Tambahkan pemadatan selisih untuk kolom tanggal yang terurut. Bandingkan dengan RLE.',
    'Urutkan menurut kota dulu, baru tanggal. Kolom mana yang membaik dan memburuk?',
    'Simpan sebuah CSV-mu sebagai Parquet dan bandingkan ukurannya.',
    'Untuk kueri dengan saringan kota dan rentang tanggal, urutan mana yang kamu pilih?'
  ]
});

TOPICS.push({
  id: 'dw-arsitektur',
  judul: 'Arsitektur, Dimensi Bersama & Definisi Metrik',
  kategori: 'dw',
  tag: ['arsitektur data warehouse', 'data mart', 'dimensi bersama', 'drill-across', 'inmon', 'lakehouse', 'definisi metrik'],
  ringkas: 'Kenapa dua laporan dari perusahaan yang sama bisa menyebut angka berbeda, dan bagaimana dimensi bersama serta definisi metrik mencegahnya.',

  fungsi: `**Membangun gudang bagian demi bagian tanpa berakhir dengan pulau-pulau data yang tidak bisa dibandingkan.**

Terpakai di:

- **Laporan lintas bagian** — penjualan, retur, dan stok berdampingan
- **Dasbor pimpinan** — satu angka "pelanggan aktif", bukan tiga
- **Penggabungan sistem** — nama provinsi yang ditulis berbeda
- **Memilih arsitektur** — gudang, danau data, atau gabungannya`,

  feynman: {
    inti: `Tiga orang diminta menghitung tamu pesta. Satu menghitung yang **mengisi buku tamu**, satu yang **makan**, satu yang masih ada **di akhir acara**. Angkanya 120, 95, dan 40. Tidak ada yang berbohong.

Masalahnya muncul ketika ketiganya menulis "jumlah tamu" di laporan, tanpa penjelasan. Lalu orang berdebat angka siapa yang benar, padahal yang berbeda adalah **pertanyaannya**.

Gudang data yang baik menyelesaikan ini dua kali: semua bagian memakai daftar tamu yang sama, dan setiap istilah punya satu definisi tertulis.`,
    istilah: [
      { awam: 'gudang kecil untuk satu bagian', teknis: 'data mart' },
      { awam: 'dimensi yang sama persis di semua bagian', teknis: 'dimensi bersama (conformed dimension)' },
      { awam: 'meringkas masing-masing fakta lalu menyandingkannya', teknis: 'drill-across' },
      { awam: 'tabel proses bisnis lawan dimensi yang dipakai', teknis: 'matriks bus' },
      { awam: 'penyimpanan mentah berharga murah', teknis: 'danau data (data lake)' }
    ],
    uji: [
      'Kenapa dua tabel fakta tidak boleh digabung langsung?',
      'Apa yang harus sama supaya dua data mart bisa dibandingkan?',
      'Kenapa definisi metrik sebaiknya ditulis di satu tempat, bukan di setiap dasbor?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun matriks bus, membandingkan dua fakta dengan benar, dan mendokumentasikan definisi metrik.',
    alat: ['Daftar proses bisnis', 'SQL', 'Kamus metrik'],
    langkah: [
      { judul: 'Daftar proses bisnisnya',
        isi: `Penjualan, retur, stok, gaji. Itu baris matriksnya.` },
      { judul: 'Tandai dimensinya',
        isi: `Kolom yang ditandai di banyak baris harus dirancang bersama lebih dulu.` },
      { judul: 'Bakukan isinya',
        isi: `Satu ejaan, satu kode, satu tingkat rincian.` },
      { judul: 'Bangun satu proses sampai selesai',
        isi: `Lalu yang berikutnya, dengan dimensi yang sama.` },
      { judul: 'Tulis definisi metriknya',
        isi: `Rumus, saringan, sumber, dan pemiliknya.` }
    ],
    cek: [
      'Setiap metrik penting punya satu definisi tertulis',
      'Dimensi bersama dipelihara di satu tempat',
      'Dua fakta selalu diringkas sebelum disandingkan',
      'Kesegaran data tertulis di dasbor'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — omzet 450 yang menjadi 950',

  konsep: `
**Dua aliran**

| | Kimball | Inmon |
|---|---|---|
| mulai dari | data mart per proses | gudang perusahaan yang dinormalisasi |
| bentuk inti | skema bintang | bentuk normal ketiga |
| hasil pertama | cepat | lama |
| yang menyatukan | dimensi bersama | model perusahaan |

Praktik modern sering mencampurnya: lapisan inti yang rapi, lalu skema bintang di atasnya. Ada juga **data vault**, yang memisahkan kunci, hubungan, dan atribut supaya mudah menambah sumber baru.

**Drill-across**

Dua tabel fakta yang digabung langsung menghasilkan semua pasangan baris, dan angkanya berlipat. Yang benar: ringkas masing-masing ke tingkat yang sama, lalu gabungkan hasilnya. Ini hanya bisa kalau dimensinya bersama.

**Dimensi bersama**

Bukan sekadar nama kolom yang sama. Kuncinya, ejaannya, dan tingkat rinciannya harus sama. Ringkasannya juga harus sejalan: kalau satu bagian memakai bulan kalender dan yang lain bulan fiskal, keduanya tidak bisa disandingkan.

**Gudang, danau, dan lakehouse**

- **Gudang** — skema ditentukan saat ditulis; rapi, terbatas pada tabel
- **Danau** — berkas apa saja, skema saat dibaca; murah, mudah menjadi rawa kalau tidak ada katalog
- **Lakehouse** — berkas kolom di penyimpanan murah, ditambah lapisan yang memberi transaksi dan versi

**Tata kelola**

Katalog (data apa saja yang ada), silsilah (angka ini berasal dari mana), hak akses, dan pemilik setiap tabel. Data pribadi perlu perhatian khusus: gudang mengumpulkan semuanya di satu tempat, jadi kebocorannya juga lebih besar.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`SELECT produk, SUM(o), SUM(n) FROM (
  SELECT produk, omzet o, 0 n FROM jual
  UNION ALL
  SELECT produk, 0, nilai FROM retur
) GROUP BY produk;`,
      penjelasan: `
**Bagian 1**: produk A punya dua penjualan dan tiga retur di bulan yang sama. Digabung langsung, setiap penjualan bulan itu berulang tiga kali, dan omzet 450 menjadi **950**. Retur produk B hilang sama sekali, karena bulannya berbeda.

**Bagian 2**: setelah diringkas masing-masing, semuanya benar, termasuk retur B dan produk C yang tidak pernah diretur.

**Bagian 3**: dari tiga provinsi, hanya satu yang cocok apa adanya. "JABAR" dan spasi di belakang "Bali" cukup untuk membuat dua wilayah hilang dari laporan gabungan.

**Bagian 4**: "pelanggan aktif" berjumlah 3, 2, atau 4, tergantung siapa yang ditanya. Hanya pelanggan "a" yang disetujui semuanya.

**Bagian 5**: matriks bus menunjukkan tanggal dan produk dipakai paling banyak proses, jadi keduanya dirancang lebih dulu.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Banyak data mart, satu kebenaran: dimensi
# bersama, drill-across, dan definisi metrik.
# ============================================
import sqlite3

db = sqlite3.connect(":memory:")
q = lambda s: db.execute(s).fetchall()
db.executescript("""
CREATE TABLE jual(produk, bulan, omzet);
CREATE TABLE retur(produk, bulan, nilai);
INSERT INTO jual VALUES('A',1,100),('A',1,150),('A',2,200),
                       ('B',1,300),('C',2,50);
INSERT INTO retur VALUES('A',1,20),('A',1,10),('A',1,5),('B',2,40);
""")
print("1) Dua tabel fakta digabung langsung")
for b in q("SELECT produk, SUM(omzet), SUM(nilai) FROM jual"
           " LEFT JOIN retur USING(produk, bulan) GROUP BY 1"):
    print("  ", b)
print("   omzet A sebenarnya:",
      q("SELECT SUM(omzet) FROM jual WHERE produk='A'")[0][0])

print("\n2) Drill-across: ringkas dulu, baru gabungkan")
for b in q("""
    SELECT produk, SUM(o), SUM(n) FROM (
      SELECT produk, omzet o, 0 n FROM jual UNION ALL
      SELECT produk, 0, nilai FROM retur) GROUP BY 1"""):
    print("  ", b)

print("\n3) Dimensi yang tidak seragam antarbagian")
penjualan = {"Jawa Barat": 500, "Jawa Tengah": 300, "Bali": 120}
gudang = {"JABAR": 450, "Jawa Tengah": 280, "Bali ": 100}
sama = set(penjualan) & set(gudang)
print("   cocok apa adanya :", sorted(sama))
baku = {"JABAR": "Jawa Barat"}
g = {baku.get(k.strip(), k.strip()): v for k, v in gudang.items()}
print("   setelah dibakukan:", sorted(set(penjualan) & set(g)))

print("\n4) 'Pelanggan aktif' menurut tiga bagian")
akses = {  # hari sejak: masuk terakhir, beli terakhir; langganan?
    "a": (2, 5, True), "b": (3, 90, True), "c": (45, 45, False),
    "d": (1, 400, False), "e": (60, 20, True), "f": (200, 200, True)}
for nama, f in (("pemasaran: masuk <= 30 hari", lambda m, b, l: m <= 30),
                ("keuangan : beli <= 30 hari", lambda m, b, l: b <= 30),
                ("layanan  : masih berlangganan", lambda m, b, l: l)):
    s = sorted(k for k, v in akses.items() if f(*v))
    print(f"   {nama:<32}: {len(s)} {s}")

print("\n5) Matriks bus: siapa memakai dimensi apa")
BUS = {"penjualan": "TPKS", "retur": "TPK", "stok": "TPG",
       "gaji": "TS"}
ARTI = {"T": "tanggal", "P": "produk", "K": "pelanggan",
        "S": "pegawai", "G": "gudang"}
print("   " + " " * 10, *(f"{v:>9}" for v in ARTI.values()))
for f, d in BUS.items():
    print(f"   {f:<10}", *(f"{'x' if k in d else '.':>9}" for k in ARTI))`
  },

  output: `1) Dua tabel fakta digabung langsung
   ('A', 950, 70)
   ('B', 300, None)
   ('C', 50, None)
   omzet A sebenarnya: 450

2) Drill-across: ringkas dulu, baru gabungkan
   ('A', 450, 35)
   ('B', 300, 40)
   ('C', 50, 0)

3) Dimensi yang tidak seragam antarbagian
   cocok apa adanya : ['Jawa Tengah']
   setelah dibakukan: ['Bali', 'Jawa Barat', 'Jawa Tengah']

4) 'Pelanggan aktif' menurut tiga bagian
   pemasaran: masuk <= 30 hari     : 3 ['a', 'b', 'd']
   keuangan : beli <= 30 hari      : 2 ['a', 'e']
   layanan  : masih berlangganan   : 4 ['a', 'b', 'e', 'f']

5) Matriks bus: siapa memakai dimensi apa
                tanggal    produk pelanggan   pegawai    gudang
   penjualan          x         x         x         x         .
   retur              x         x         x         .         .
   stok               x         x         .         .         x
   gaji               x         .         .         x         .`,

  proyek: [
    {
      nama: 'Berapa "pemain" di data Steam? (data proyek Data Mining)',
      isi: `Di beberapa catatan di situs ini aku menulis bahwa data Steam proyekku memuat 12.393 pengguna, dan di tempat lain 11.350. Keduanya benar, dan itu contoh yang sempurna untuk topik ini. Untuk catatan ini kuhitung beberapa definisi "pemain" pada data yang sama:

| Definisi | Banyak orang |
|---|---|
| muncul di data | 12.393 |
| pernah bermain | 11.350 |
| total bermain sedikitnya 1 jam | 9.656 |
| total bermain sedikitnya 10 jam | 6.588 |

Dari definisi paling longgar ke paling ketat, angkanya turun hampir **separuh**. Kalau dihitung "rata-rata jam per pemain", pembagiannya ikut berubah: 278 jam dengan definisi pertama, 304 jam dengan yang kedua.

Tidak ada definisi yang paling benar. Untuk pola pembelian, semua 12.393 pengguna relevan. Untuk penilaian game, orang yang tidak pernah bermain tidak punya pendapat.

Kebiasaan yang kuambil: tulis definisinya **di sebelah angkanya**. "11.350 pemain (punya catatan jam bermain)" tidak bisa disalahpahami. "11.350 pemain" bisa.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menggabungkan dua tabel fakta langsung.',
      kenapa: 'Barisnya saling mengalikan.',
      benar: 'Ringkas dulu, lalu sandingkan.'
    },
    {
      salah: 'Membangun setiap data mart sendiri-sendiri.',
      kenapa: 'Kode dan ejaannya tidak bisa dicocokkan.',
      benar: 'Mulai dari matriks bus dan dimensi bersama.'
    },
    {
      salah: 'Menghitung metrik dengan rumus sendiri di setiap dasbor.',
      kenapa: 'Angkanya berbeda dan tidak ada yang tahu kenapa.',
      benar: 'Simpan definisinya di satu tempat.'
    },
    {
      salah: 'Menumpuk semua berkas di danau data tanpa katalog.',
      kenapa: 'Tidak ada yang tahu isinya atau siapa pemiliknya.',
      benar: 'Catat sumber, arti kolom, dan pemilik sejak awal.'
    }
  ],

  analogi: `Bayangkan membangun kota dari **balok susun merek berbeda**.

Setiap orang bisa membangun rumahnya sendiri dengan cepat. Tetapi kalau tonjolan baloknya tidak seukuran, rumah-rumah itu tidak pernah bisa disambung menjadi jalan. Dimensi bersama adalah kesepakatan **ukuran tonjolannya**. Kamu tidak perlu membangun seluruh kota sekaligus, asalkan setiap potongan baru bisa dipasang ke yang lama.`,

  latihan: [
    'Susun matriks bus untuk kampus: pendaftaran, perkuliahan, pembayaran, dan perpustakaan.',
    'Tulis definisi "mahasiswa aktif" selengkap mungkin. Siapa yang mungkin tidak setuju?',
    'Pada bagian 1, apakah DISTINCT bisa memperbaikinya? Buktikan dengan contoh.',
    'Cari dua angka di situs atau laporan yang seharusnya sama tetapi berbeda. Apa bedanya?'
  ]
});

TOPICS.push({
  id: 'dw-siklus-hidup',
  judul: 'Membangun Gudang Data: Siklus, Staging & Metadata',
  kategori: 'dw',
  tag: [
    'siklus Kimball',
    'staging area',
    'metadata',
    'katalog data',
    'lineage',
    'matriks bus',
    'dasbor',
    'MOLAP',
    'ROLAP',
    'keamanan data'
  ],
  ringkas: 'Urutan membangun gudang data dari pertanyaan pertama sampai dasbor yang dipercaya orang.',
  fungsi: `**Menghubungkan semua teknik di mata kuliah ini menjadi satu proyek.**

Banyak gudang data gagal bukan karena skema bintangnya salah, melainkan karena tidak ada yang memakainya.

Terpakai di:

- **Tugas besar Data Warehouse** — urutan kerja dan dokumennya
- **Pekerjaan data engineer** — staging, katalog, dan lineage dipakai setiap hari
- **Rapat** — menjawab "angka ini dari mana?"`,
  feynman: {
    inti: `Membangun gudang data itu seperti membuka supermarket, bukan gudang penyimpanan.

- **Tanya dulu** apa yang ingin dibeli orang
- **Ruang penerimaan** di belakang: barang datang, diperiksa, dilabeli. Pembeli tidak boleh masuk ke sini.
- **Rak** disusun menurut cara orang mencari
- **Label**: isi, asal, dan tanggal kedaluwarsa. Tanpa label, tidak ada yang berani membeli.

Kalau ada barang busuk, kamu harus bisa menelusuri: ini datang dari truk mana?`,
    istilah: [
      {
        awam: 'ruang penerimaan',
        teknis: 'staging area'
      },
      {
        awam: 'label barang',
        teknis: 'metadata'
      },
      {
        awam: 'menelusuri sampai truknya',
        teknis: 'lineage'
      },
      {
        awam: 'daftar rak dan isinya',
        teknis: 'katalog data'
      },
      {
        awam: 'tabel proses dan dimensi',
        teknis: 'matriks bus'
      }
    ],
    uji: [
      'Kenapa proyek dimulai dari proses bisnis, bukan dari tabel sumber?',
      'Apa tiga jenis metadata, dan siapa yang memakainya?',
      'Kenapa pengguna tidak boleh melihat staging?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menyusun rencana gudang data kecil, lengkap dengan matriks bus dan pemeriksaan mutunya.',
    alat: [
      'Python 3 dengan SQLite',
      'Kertas atau spreadsheet'
    ],
    langkah: [
      {
        judul: 'Wawancarai calon pemakai',
        isi: 'Tanyakan keputusan apa yang mereka ambil setiap minggu, bukan "data apa yang kamu mau".'
      },
      {
        judul: 'Buat matriks bus',
        isi: 'Baris: proses bisnis. Kolom: dimensi. Beri tanda silang.'
      },
      {
        judul: 'Pilih satu proses dulu',
        isi: 'Yang bernilai tinggi **dan** datanya tersedia.'
      },
      {
        judul: 'Salin ke staging apa adanya',
        isi: 'Tanpa diubah, ditambah waktu ambil dan nama sumbernya.'
      },
      {
        judul: 'Pasang pemeriksaan',
        isi: 'Jumlah baris, total, nilai kosong, dan kunci yang tidak punya pasangan.'
      },
      {
        judul: 'Catat asal setiap angka',
        isi: 'Tabel, kolom, aturan, dan nomor muatannya.'
      },
      {
        judul: 'Uji bersama pemakai',
        isi: 'Angkanya harus cocok dengan laporan yang mereka percaya. Kalau beda, cari tahu kenapa.'
      }
    ],
    cek: [
      'Total di gudang cocok dengan sumbernya',
      'Setiap ukuran di dasbor punya definisi tertulis',
      'Muatan yang gagal tidak setengah masuk'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Siklus hidup Kimball**

- Rencana dan kebutuhan
- Tiga jalur berjalan bersamaan: **teknologi**, **data** (model, fisik, ETL), dan **aplikasi** (laporan, dasbor)
- Penerapan, pemeliharaan, lalu **proses berikutnya**

**Top-down atau bottom-up**

| | Inmon | Kimball |
|---|---|---|
| Mulai dari | gudang perusahaan, bentuk normal | satu proses, skema bintang |
| Hasil pertama | lama | cepat |
| Kesatuan dijaga oleh | satu model besar | dimensi bersama |

**Matriks bus** (contoh)

| Proses | Tanggal | Produk | Toko | Pelanggan |
|---|---|---|---|---|
| Penjualan | ✓ | ✓ | ✓ | ✓ |
| Stok | ✓ | ✓ | ✓ | |
| Retur | ✓ | ✓ | ✓ | ✓ |

**Tiga jenis metadata**

| Jenis | Isi | Pemakai |
|---|---|---|
| Bisnis | arti "pelanggan aktif" | analis, pimpinan |
| Teknis | tipe, kunci, asal kolom | pengembang |
| Operasional | kapan dimuat, berapa baris, gagal atau tidak | operator |

**Tempat menyimpan OLAP**

- **ROLAP**: langsung di basis data relasional. Muat banyak, lebih lambat.
- **MOLAP**: kubus dihitung di muka. Cepat, ukurannya terbatas.
- **HOLAP**: ringkasan di kubus, rincian di tabel.

**Dasbor yang baik**: satu layar, setiap angka punya pembanding, dan ada keterangan "data per tanggal".

**Keamanan**: batasi per baris (kepala cabang hanya cabangnya) dan samarkan data pribadi sejak staging.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""CREATE TABLE stg(id, tgl, jumlah); CREATE TABLE fakta(id PRIMARY KEY, tgl NOT NULL, jumlah);
INSERT INTO stg VALUES (1,'2026-12-01',50),(2,'2026-12-01',70),(3,NULL,20)""")
try:
    with db:                                          # semua atau tidak sama sekali
        db.execute("INSERT INTO fakta SELECT * FROM stg")
except sqlite3.IntegrityError as e:
    print("dibatalkan:", e)
print("baris di fakta:", db.execute("SELECT COUNT(*) FROM fakta").fetchone()[0], "(bukan 2)")`,
      penjelasan: `Satu baris yang rusak menggagalkan seluruh muatan, dan itu **disengaja**. Dasbor yang menampilkan data kemarin lebih baik daripada dasbor yang menampilkan separuh data hari ini.

Alternatifnya: pisahkan baris rusak ke tabel karantina, muat sisanya, dan **tampilkan jumlah yang ditahan**. Yang tidak boleh adalah membuangnya diam-diam.`
    }
  ],
  kode: {
    python: String.raw`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE stg_jual(muatan, sumber, id, tgl, kode_produk, jumlah);
CREATE TABLE karantina(muatan, id, alasan);
CREATE TABLE dim_produk(sk INTEGER PRIMARY KEY, kode UNIQUE, nama, kategori);
CREATE TABLE fakta_jual(id PRIMARY KEY, tgl, sk_produk, jumlah, muatan);
CREATE TABLE log_muat(muatan PRIMARY KEY, masuk, dimuat, ditahan, total_sumber, total_gudang, status);
CREATE TABLE katalog(ukuran PRIMARY KEY, arti, rumus, pemilik);
INSERT INTO dim_produk(kode,nama,kategori) VALUES ('P1','Kopi','Minuman'),('P2','Teh','Minuman'),('P3','Roti','Makanan');
INSERT INTO katalog VALUES ('omzet','Nilai penjualan sebelum retur','SUM(fakta_jual.jumlah)','Keuangan');
""")

ATURAN = [("tanggal kosong", "tgl IS NULL"),
          ("jumlah tidak wajar", "jumlah IS NULL OR jumlah <= 0 OR jumlah > 1000000"),
          ("produk tidak dikenal", "kode_produk NOT IN (SELECT kode FROM dim_produk)")]

def muat(no, baris, total_sumber):
    with db:
        db.execute("DELETE FROM stg_jual WHERE muatan=?", (no,))            # boleh diulang
        db.executemany("INSERT INTO stg_jual VALUES (?,'kasir',?,?,?,?)", [(no, *b) for b in baris])
        db.execute("DELETE FROM karantina WHERE muatan=?", (no,))
        for alasan, syarat in ATURAN:
            db.execute(f"""INSERT INTO karantina SELECT muatan,id,? FROM stg_jual WHERE muatan=? AND ({syarat})
                           AND id NOT IN (SELECT id FROM karantina WHERE muatan=?)""", (alasan, no, no))
        db.execute("""INSERT OR REPLACE INTO fakta_jual SELECT s.id, s.tgl, p.sk, s.jumlah, s.muatan
                      FROM stg_jual s JOIN dim_produk p ON p.kode=s.kode_produk
                      WHERE s.muatan=? AND s.id NOT IN (SELECT id FROM karantina WHERE muatan=?)""", (no, no))
        dimuat, total = db.execute("SELECT COUNT(*), COALESCE(SUM(jumlah),0) FROM fakta_jual WHERE muatan=?", (no,)).fetchone()
        tahan = len(baris) - dimuat
        status = "cocok" if total == total_sumber else "SELISIH %d" % (total_sumber - total)
        db.execute("INSERT OR REPLACE INTO log_muat VALUES (?,?,?,?,?,?,?)", (no, len(baris), dimuat, tahan, total_sumber, total, status))

hari1 = [(1, "2026-12-01", "P1", 15000), (2, "2026-12-01", "P3", 12000), (3, "2026-12-01", "P2", 8000)]
hari2 = [(4, "2026-12-02", "P1", 30000), (5, None, "P2", 8000), (6, "2026-12-02", "P9", 25000), (7, "2026-12-02", "P3", 24000)]
muat(1, hari1, 35000)
muat(2, hari2, 87000)
muat(2, hari2, 87000)                                                        # tidak sengaja dijalankan dua kali
print("== Catatan muatan (metadata operasional) ==")
print("no masuk dimuat ditahan  sumber  gudang status")
for r in db.execute("SELECT * FROM log_muat"): print("%2d %5d %6d %7d %7d %7d %s" % r)
print("\n== Yang ditahan ==")
for r in db.execute("SELECT * FROM karantina"): print(r)

db.execute("INSERT INTO dim_produk(kode,nama,kategori) VALUES ('P9','Donat','Makanan')")
muat(2, hari2, 87000)
print("\nsetelah produk P9 didaftarkan:", db.execute("SELECT dimuat, ditahan, status FROM log_muat WHERE muatan=2").fetchone())

print("\n== Dasbor ==")
for r in db.execute("""SELECT p.kategori, SUM(f.jumlah) FROM fakta_jual f JOIN dim_produk p ON p.sk=f.sk_produk GROUP BY 1 ORDER BY 2 DESC"""):
    print("%-8s %6d %s" % (r[0], r[1], "#" * (r[1] // 4000)))
print("omzet artinya:", *db.execute("SELECT arti, pemilik FROM katalog WHERE ukuran='omzet'").fetchone(), sep=" | ")
print("data per:", db.execute("SELECT MAX(tgl) FROM fakta_jual").fetchone()[0], "| baris masih ditahan:", db.execute("SELECT COUNT(*) FROM karantina").fetchone()[0])
print("angka 25000 berasal dari:", db.execute("SELECT s.sumber, s.muatan, s.id FROM stg_jual s JOIN fakta_jual f USING(id) WHERE f.jumlah=25000").fetchone())`
  },
  output: `== Catatan muatan (metadata operasional) ==
no masuk dimuat ditahan  sumber  gudang status
 1     3      3       0   35000   35000 cocok
 2     4      2       2   87000   54000 SELISIH 33000

== Yang ditahan ==
(2, 5, 'tanggal kosong')
(2, 6, 'produk tidak dikenal')

setelah produk P9 didaftarkan: (3, 1, 'SELISIH 8000')

== Dasbor ==
Makanan   61000 ###############
Minuman   53000 #############
omzet artinya: | Nilai penjualan sebelum retur | Keuangan
data per: 2026-12-02 | baris masih ditahan: 1
angka 25000 berasal dari: ('kasir', 2, 6)`,
  proyek: [
    {
      nama: 'Laporan yang angkanya tidak cocok (percobaan untuk catatan ini)',
      isi: `Dalam percobaan ini, total gudang tidak sama dengan total kasir pada hari kedua. Yang penting bukan selisihnya, melainkan bahwa selisih itu **terlihat**, lengkap dengan alasan dan nomor barisnya.

Tanpa catatan muatan, selisih seperti itu baru ketahuan saat ada yang protes. Dengan catatan, ia ketahuan sebelum dasbornya dibuka.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Membersihkan data langsung di sistem sumber.',
      kenapa: 'Data asli hilang, dan sistem operasionalnya bisa terganggu.',
      benar: 'Salin apa adanya ke staging, lalu bersihkan di sana.'
    },
    {
      salah: 'Membuang baris rusak tanpa catatan.',
      kenapa: 'Totalnya tidak cocok, dan tidak ada yang tahu sebabnya.',
      benar: 'Simpan di karantina dengan alasannya, dan tampilkan jumlahnya.'
    },
    {
      salah: 'Membangun gudang lengkap selama setahun sebelum dipakai siapa pun.',
      kenapa: 'Kebutuhannya sudah berubah, dan kepercayaan sudah habis.',
      benar: 'Selesaikan satu proses dalam beberapa minggu, lalu lanjutkan.'
    }
  ],
  analogi: `Perpustakaan yang baik.

Buku sumbangan masuk lewat **ruang belakang**, diperiksa, dan yang berjamur dipisahkan. Setiap buku dicatat di **katalog**: judul, pengarang, letak rak, dan dari siapa. Raknya disusun menurut topik, bukan menurut warna atau tanggal datang.

Perpustakaan tanpa katalog tetap punya semua buku itu. Hanya saja tidak ada yang bisa menemukannya.`,
  latihan: [
    'Buat matriks bus untuk klinik: pendaftaran, pemeriksaan, dan penjualan obat.',
    'Tambahkan aturan mutu "tanggal tidak boleh di masa depan".',
    'Tulis definisi bisnis "pelanggan aktif" yang tidak bisa ditafsirkan dua cara.',
    'Kapan karantina lebih baik daripada menolak seluruh muatan, dan sebaliknya?'
  ]
});

TOPICS.push({
  id: 'dw-administrasi',
  judul: 'Administrasi Gudang Data: Cadangan, Replikasi & Pemantauan',
  kategori: 'dw',
  tag: [
    'administrasi data warehouse',
    'cadangan',
    'RPO',
    'RTO',
    'replikasi',
    'pemantauan',
    'kesegaran data',
    'hak akses',
    'partisi',
    'retensi',
    'CDC'
  ],
  ringkas: 'Menjaga gudang data tetap segar, aman, dan bisa dipulihkan setelah hari peluncurannya lewat.',
  fungsi: `**Membangun gudang data butuh beberapa bulan. Merawatnya butuh bertahun-tahun, dan di situlah kebanyakan orang berhenti percaya.**

Terpakai di:

- **Laporan pagi** — sudah berisi data kemarin, atau masih yang lusa?
- **Pemulihan** — tabel terhapus pukul 10, kapan bisa kembali?
- **Biaya** — data lima tahun yang tidak pernah dibuka
- **Hak akses** — siapa boleh melihat gaji?`,
  feynman: {
    inti: `Bayangkan perpustakaan yang sudah jadi dan penuh buku.

Setiap malam ada kiriman buku baru. Harus ada yang **memeriksa** kirimannya datang. Buku penting punya **fotokopi** di gedung lain, supaya kalau kebakaran tidak hilang. Kalau pengunjungnya ramai, dibuka **cabang** dengan isi yang sama. Buku yang tidak pernah dibuka dipindah ke **gudang belakang**. Dan ada ruangan yang hanya boleh dimasuki orang tertentu.

Fotokopi dan cabang kelihatannya sama. Bedanya: kalau seseorang merobek halaman di perpustakaan utama, cabang ikut **merobek halamannya**. Fotokopi tidak.`,
    istilah: [
      {
        awam: 'kiriman setiap malam',
        teknis: 'muatan ETL'
      },
      {
        awam: 'fotokopi di gedung lain',
        teknis: 'cadangan (backup)'
      },
      {
        awam: 'cabang dengan isi yang sama',
        teknis: 'replika'
      },
      {
        awam: 'gudang belakang',
        teknis: 'arsip dan retensi'
      },
      {
        awam: 'paling lama berapa data boleh hilang',
        teknis: 'RPO'
      },
      {
        awam: 'paling lama berapa boleh mati',
        teknis: 'RTO'
      }
    ],
    uji: [
      'Kenapa replika tidak bisa menggantikan cadangan?',
      'Kenapa ETL yang "berhasil" tetap bisa memberi laporan yang salah?',
      'Apa yang menentukan seberapa sering cadangan dibuat?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menentukan jadwal cadangan dari RPO dan RTO, memilih cara replikasi, dan menulis pemeriksaan kesegaran data.',
    alat: [
      'Satu basis data kecil',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Tanyakan RPO dan RTO',
        isi: 'Kepada pemilik laporannya, bukan kepada admin.'
      },
      {
        judul: 'Susun jadwal cadangannya',
        isi: 'Penuh, lalu tambahan di antaranya.'
      },
      {
        judul: 'Pulihkan',
        isi: 'Ke mesin lain. Catat berapa lama.'
      },
      {
        judul: 'Pasang pemeriksaan',
        isi: 'Kapan terakhir dimuat, dan berapa barisnya.'
      },
      {
        judul: 'Atur hak aksesnya',
        isi: 'Per peran, bukan per orang.'
      }
    ],
    cek: [
      'Cadangannya pernah benar-benar dipulihkan',
      'Ada peringatan sebelum pengguna yang menemukan masalahnya'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Cadangan**

| Jenis | Isinya | Waktu memulihkan |
|---|---|---|
| Penuh | semuanya | satu langkah |
| Diferensial | perubahan sejak cadangan **penuh** terakhir | penuh + satu |
| Inkremental | perubahan sejak cadangan **apa pun** yang terakhir | penuh + semua sesudahnya |

- **RPO**: paling banyak berapa lama data yang boleh hilang. Menentukan **seberapa sering** dicadangkan.
- **RTO**: paling lama berapa sistem boleh mati. Menentukan **cara** memulihkannya.
- **Aturan 3-2-1**: tiga salinan, dua media berbeda, satu di tempat lain.

Gudang data punya keuntungan: sebagian isinya bisa dimuat ulang dari sumbernya. Tetapi riwayat di sumber sering sudah ditimpa, jadi jangan mengandalkan itu untuk tabel fakta lama dan dimensi SCD tipe 2.

**Replikasi**

| Cara | Kelebihan | Kekurangan |
|---|---|---|
| Sinkron | tidak ada data hilang | setiap tulis menunggu replika |
| Asinkron | cepat | replika sedikit tertinggal |
| Snapshot berkala | sederhana | tertinggal sampai jadwal berikutnya |
| CDC (dari log perubahan) | hampir seketika, ringan di sumber | lebih rumit dirawat |

Replika dipakai supaya kueri laporan yang berat tidak mengganggu pemuatan, atau untuk berpindah saat mesin utama mati.

**Yang dipantau**

| Pertanyaan | Ukuran |
|---|---|
| Datanya segar? | waktu muatan terakhir |
| Jumlahnya wajar? | baris hari ini dibanding biasanya |
| Isinya sah? | persentase kosong, kunci yang tidak ditemukan |
| Cukup cepat? | persentil ke-95 waktu kueri |
| Masih muat? | pertumbuhan ruang per bulan |

**Retensi**: buang atau arsipkan per **partisi**. Melepas satu partisi hampir seketika, sedangkan DELETE jutaan baris lama dan memenuhi log.

**Hak akses**: beri lewat peran, batasi kolom sensitif, dan sembunyikan identitas orang kalau laporannya hanya butuh jumlah.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def pulihkan(hari_rusak, jenis):          # penuh setiap Minggu (hari 0), sisanya tiap malam
    if jenis == "penuh saja": return ["penuh-0"], hari_rusak
    if hari_rusak <= 1: return ["penuh-0"], hari_rusak
    malam = range(1, hari_rusak)
    return ["penuh-0"] + ([f"dif-{malam[-1]}"] if jenis == "diferensial" else [f"ink-{h}" for h in malam]), 1

for j in ("penuh saja", "diferensial", "inkremental"):
    berkas, hilang = pulihkan(5, j)
    print(f"{j:<12} rusak hari 5: pulihkan {berkas}, hilang paling banyak {hilang} hari")`,
      penjelasan: 'Inkremental paling hemat ruang, tetapi kalau **satu** berkas di tengahnya rusak, sesudahnya tidak bisa dipakai. Diferensial lebih besar, tetapi hanya butuh dua berkas.'
    },
    {
      bahasa: 'python',
      kode: `from statistics import mean, stdev

lalu = [10210, 9980, 10340, 10105, 9890, 10260, 10150]
def nilai(baris):
    z = (baris - mean(lalu)) / stdev(lalu)
    return f"{baris:>6} baris, z = {z:>6.1f}  {'wajar' if abs(z) <= 3 else 'PERIKSA'}"

for b in (10050, 5030, 20300): print(nilai(b))`,
      penjelasan: `Baris kedua adalah muatan yang berhenti di tengah. Baris ketiga adalah muatan yang berjalan **dua kali**. Keduanya selesai tanpa pesan galat, dan keduanya akan muncul di laporan direktur.

Bandingkan dengan hari yang sama di minggu-minggu sebelumnya kalau usahanya ramai di akhir pekan.`
    }
  ],
  kode: {
    python: `import sqlite3
from datetime import datetime, timedelta

SEKARANG = datetime(2026, 3, 10, 7, 0)
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE muatan(tabel TEXT, selesai TEXT, baris INT);
CREATE TABLE fakta(tgl TEXT, produk INT, nilai INT);
CREATE TABLE produk(id INT PRIMARY KEY, nama TEXT);
INSERT INTO produk VALUES (1,'teh'),(2,'kopi');
""")
for tabel, jam, n in (("fakta", 4, 5000), ("produk", 5, 2), ("pelanggan", 53, 800)):
    db.execute("INSERT INTO muatan VALUES (?,?,?)", (tabel, (SEKARANG - timedelta(hours=jam)).isoformat(), n))
db.executemany("INSERT INTO fakta VALUES (?,?,?)", [("2026-03-09", 1 + (i % 50 == 0) * 8 + i % 2 * (i % 50 != 0), None if i % 100 == 0 else 10) for i in range(5000)])

print("1. Kesegaran (batas 26 jam)")
for tabel, selesai in db.execute("SELECT tabel, MAX(selesai) FROM muatan GROUP BY tabel"):
    umur = (SEKARANG - datetime.fromisoformat(selesai)).total_seconds() / 3600
    print(f"   {tabel:<10} {umur:>4.0f} jam  {'segar' if umur <= 26 else 'BASI'}")

print("2. Isi")
kosong, = db.execute("SELECT 100.0 * SUM(nilai IS NULL) / COUNT(*) FROM fakta").fetchone()
yatim, = db.execute("SELECT COUNT(*) FROM fakta f LEFT JOIN produk p ON p.id = f.produk WHERE p.id IS NULL").fetchone()
print(f"   nilai kosong {kosong:.1f}%, baris tanpa produk {yatim}")

print("3. Replika bukan cadangan")
utama = {"jan": 100, "feb": 120, "mar": 90}
cadangan = dict(utama)                    # dibuat semalam
replika = dict(utama)
del utama["feb"]                          # salah hapus pada pukul 10
replika = dict(utama)                     # replika mengikuti beberapa detik kemudian
print("   replika :", replika)
print("   cadangan:", cadangan)
db.close()`
  },
  output: `1. Kesegaran (batas 26 jam)
   fakta         4 jam  segar
   pelanggan    53 jam  BASI
   produk        5 jam  segar
2. Isi
   nilai kosong 1.0%, baris tanpa produk 100
3. Replika bukan cadangan
   replika : {'jan': 100, 'mar': 90}
   cadangan: {'jan': 100, 'feb': 120, 'mar': 90}`,
  proyek: [
    {
      nama: 'Laporan yang cantik dari data dua hari lalu (percobaan untuk catatan ini)',
      isi: `Di contoh kode, tabel pelanggan terakhir dimuat **53 jam** yang lalu. Dasbornya tetap terbuka, grafiknya tetap muncul, dan tidak ada yang tahu. Pemeriksaan kesegaran menangkapnya dalam satu kueri.

Pemeriksaan kedua menemukan **100 baris** penjualan yang produknya tidak dikenal. Kalau laporannya memakai INNER JOIN, 100 baris itu hilang begitu saja dan totalnya lebih kecil daripada kenyataan.

Karena itu, tampilkan "data per tanggal ..." di setiap laporan. Satu baris kecil itu mencegah banyak keputusan yang salah.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menganggap replika sebagai cadangan.',
      kenapa: 'Penghapusan yang salah ikut disalin dalam hitungan detik.',
      benar: 'Punya keduanya: replika untuk tetap hidup, cadangan untuk kembali ke masa lalu.'
    },
    {
      salah: 'Tidak pernah mencoba memulihkan cadangan.',
      kenapa: 'Baru ketahuan rusak pada hari dibutuhkan.',
      benar: 'Jadwalkan latihan pemulihan, dan catat lamanya sebagai bukti RTO.'
    },
    {
      salah: 'Hanya memantau apakah ETL-nya selesai.',
      kenapa: 'Selesai dengan setengah data juga disebut selesai.',
      benar: 'Pantau jumlah baris, kesegaran, dan isinya.'
    }
  ],
  analogi: `Merawat kebun, bukan membangunnya.

Hari menanam ada fotonya. Hari-hari sesudahnya tidak. Tetapi kebun yang tidak disiram dua minggu tidak akan ditolong oleh foto itu. **Pemantauan** adalah berkeliling setiap pagi. **Cadangan** adalah benih yang disimpan di rumah. **Retensi** adalah memangkas supaya yang hidup mendapat tempat.`,
  latihan: [
    'RPO 4 jam dan RTO 1 jam. Seberapa sering cadangan dibuat, dan apa yang harus dibuktikan?',
    'Cadangan penuh setiap Minggu dan inkremental tiap malam. Basis data rusak Kamis siang. Berkas apa saja yang dibutuhkan, dan data mana yang hilang?',
    'Pilih replikasi sinkron atau asinkron untuk: laporan penjualan bulanan, dan saldo rekening di dua kota. Beri alasannya.',
    'Tulis kueri yang mencari baris fakta tanpa pasangan di tabel dimensi pelanggan.',
    'Susun lima pemeriksaan harian untuk gudang data perpustakaan, lengkap dengan batas peringatannya.'
  ]
});
