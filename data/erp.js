/* ============================================================
   erp.js — materi Enterprise Resource Planning
   (IF21A12, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim dan dari rujukan:

     - Monk & Wagner, Concepts in Enterprise Resource Planning
     - Magal & Word, Integrated Business Processes with ERP
     - Orlicky, Material Requirements Planning
     - Johnson (1954), penjadwalan dua mesin
     - Goldratt, The Goal (teori kendala)
     - Dokumentasi terbuka Odoo dan ERPNext

   Pengertian ERP dan kenapa sulit dipasang disinggung di
   Sistem Informasi (Klasifikasi Sistem Informasi), EOQ dan stok
   pengaman ada di E-Commerce, pengendalian internal ada di
   Audit SI; di sini tidak diulang.

   Semua contoh ditulis dengan Python dan sqlite3 bawaannya,
   memakai data BUATAN, dan isi `output` disalin dari hasil
   eksekusinya. Percobaan di "Dari Proyekku" dijalankan ulang
   untuk catatan ini memakai kode dan data tugas kuliah;
   percobaan itu bukan bagian dari tugas aslinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Rantai Pasok, Efek Cambuk & Penggajian
   - Rekayasa Proses, Perubahan & ERP Awan
   ============================================================ */

TOPICS.push({
  id: 'erp-integrasi',
  judul: 'Integrasi: Dari Pesanan sampai Uang Masuk',
  kategori: 'erp',
  tag: ['ERP', 'order to cash', 'integrasi', 'alur dokumen', 'modul ERP', 'buku besar', 'satu basis data'],
  ringkas: 'Satu pesanan menyentuh penjualan, gudang, dan keuangan; topik ini membangun versi mini yang membuat ketiganya selalu bercerita sama.',

  fungsi: `**Mencatat setiap kejadian sekali saja, lalu membiarkan semua bagian memakai catatan yang sama.**

Terpakai di:

- **SAP, Oracle, Odoo, ERPNext** — semuanya dibangun di atas gagasan ini
- **Toko dengan gudang** — stok berkurang begitu barang dikirim
- **Menelusuri angka** — dari laporan kembali ke nota aslinya
- **Aplikasi buatan sendiri** — pelajaran merancang dokumen dan statusnya`,

  feynman: {
    inti: `Bayangkan tiga orang serumah yang masing-masing punya buku belanja. Kakak membeli beras dan mencatatnya. Adik tidak tahu, lalu membeli beras lagi. Ibu yang memegang uang bingung kenapa uangnya kurang.

Sekarang ganti dengan **satu papan tulis di dapur**. Siapa pun yang membeli menulis di sana, sekali. Yang lain cukup melihat.

ERP adalah papan tulis itu untuk satu perusahaan. Kesulitannya bukan membuat papannya. Kesulitannya, semua orang harus setuju menulis dengan cara yang sama.`,
    istilah: [
      { awam: 'dari pesanan sampai uang masuk', teknis: 'order-to-cash' },
      { awam: 'dokumen yang lahir dari dokumen sebelumnya', teknis: 'alur dokumen (document flow)' },
      { awam: 'bagian ERP untuk satu fungsi', teknis: 'modul' },
      { awam: 'data yang dipakai bersama, jarang berubah', teknis: 'data induk (master data)' },
      { awam: 'jumlah stok yang sudah dijanjikan', teknis: 'stok dipesan (reserved)' }
    ],
    uji: [
      'Kenapa stok yang ada tidak sama dengan stok yang boleh dijual?',
      'Kenapa faktur sebaiknya dibuat dari kiriman, bukan diketik ulang?',
      'Kenapa angka di laporan harus bisa ditelusuri ke dokumennya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang alur dokumen, mencegah langkah yang terlewat atau terulang, dan membuat jurnal otomatis.',
    alat: ['SQL dan transaksi basis data', 'Diagram proses', 'ERPNext atau Odoo versi komunitas untuk mencoba'],
    langkah: [
      { judul: 'Gambar dokumennya',
        isi: `Pesanan, kiriman, faktur, pembayaran, beserta siapa yang membuatnya.` },
      { judul: 'Hubungkan dengan id asal',
        isi: `Setiap dokumen tahu dari mana ia berasal.` },
      { judul: 'Hitung sisanya',
        isi: `Yang boleh dikirim adalah pesanan dikurangi yang sudah dikirim.` },
      { judul: 'Tempelkan jurnalnya',
        isi: `Setiap kiriman, faktur, dan pembayaran punya jurnal tetap.` },
      { judul: 'Bungkus dalam satu transaksi',
        isi: `Stok, dokumen, dan jurnal berubah bersama atau tidak sama sekali.` }
    ],
    cek: [
      'Tidak ada angka yang diketik dua kali',
      'Kiriman tidak bisa melebihi pesanan',
      'Faktur yang sama tidak bisa dibuat dua kali',
      'Pembatalan mengembalikan semua akibatnya'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — satu pesanan 80, empat dokumen, buku besar terisi sendiri',

  konsep: `
**Tiga jenis data**

| Jenis | Contoh | Berubah |
|---|---|---|
| organisasi | perusahaan, gudang, kas | hampir tidak pernah |
| induk | pelanggan, barang, akun | jarang |
| transaksi | pesanan, faktur | setiap menit |

Kesalahan di data induk menular ke semua transaksi sesudahnya, jadi pengubahnya perlu dibatasi.

**Alur dari pesanan ke uang**

| Langkah | Stok | Jurnal |
|---|---|---|
| pesanan | dipesan bertambah | tidak ada |
| kiriman | stok berkurang | beban pokok lawan persediaan |
| faktur | tetap | piutang lawan penjualan |
| pembayaran | tetap | kas lawan piutang |

Pesanan **belum** masuk pembukuan, karena belum ada yang berpindah.

**Membatalkan**

Dokumen yang sudah dibukukan tidak dihapus. Buat dokumen pembalik: retur untuk kiriman, nota kredit untuk faktur. Setiap jalan menuju pembatalan harus menghasilkan akibat yang sama.

**Harga dari integrasi**

Kesalahan ketik di gudang langsung sampai di laporan keuangan. Dulu ada orang di antaranya yang mungkin menyadarinya. Karena itu pemeriksaan di pintu masuk menjadi lebih penting, bukan kurang.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def sisa(asal, jenis):
    """Berapa dari dokumen asal yang belum dilanjutkan."""
    n = q("SELECT jumlah FROM dokumen WHERE id=?", asal)[0][0]
    return n - q("SELECT COALESCE(SUM(jumlah),0) FROM dokumen WHERE"
                 " asal=? AND jenis=?", asal, jenis)[0][0]`,
      penjelasan: `
**Bagian 1**: stok 100, sudah dipesan 80, jadi pesanan 30 ditolak walaupun barangnya masih ada di rak. Setelah 50 dikirim, permintaan kirim 40 ditolak karena sisanya 30. Kiriman yang sama tidak bisa ditagih dua kali.

**Bagian 2**: buku besarnya terisi tanpa ada yang mengetik jurnal. Penjualan 2.500, beban pokok 1.500, dan piutangnya sudah nol karena dibayar.

**Bagian 3**: dari angka kas, dokumennya bisa ditelusuri mundur sampai pesanannya.

**Bagian 4**: kalau setiap bagian mengetik ulang dengan salah 1 dari 100, transaksi yang tidak cocok menjadi 5,8% setelah enam kali ketik. Itu yang dihilangkan integrasi.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Satu transaksi, banyak bagian: dari pesanan
# sampai uang masuk dalam satu sistem.
# ============================================
import random
import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE barang(kode PRIMARY KEY, stok, dipesan, harga, pokok);
CREATE TABLE dokumen(id INTEGER PRIMARY KEY, jenis, asal, kode, jumlah);
CREATE TABLE jurnal(dok, akun, debit, kredit);
INSERT INTO barang VALUES('KOPI', 100, 0, 50, 30);
""")
q = lambda s, *a: db.execute(s, a).fetchall()


def dokumen(jenis, asal, kode, n):
    return db.execute("INSERT INTO dokumen(jenis,asal,kode,jumlah)"
                      " VALUES(?,?,?,?)", (jenis, asal, kode, n)).lastrowid


def jurnal(dok, *baris):
    assert sum(d - k for _, d, k in baris) == 0
    db.executemany("INSERT INTO jurnal VALUES(?,?,?,?)",
                   [(dok, *b) for b in baris])


def sisa(asal, jenis):
    """Berapa dari dokumen asal yang belum dilanjutkan."""
    n = q("SELECT jumlah FROM dokumen WHERE id=?", asal)[0][0]
    return n - q("SELECT COALESCE(SUM(jumlah),0) FROM dokumen WHERE"
                 " asal=? AND jenis=?", asal, jenis)[0][0]


def pesan(kode, n):
    stok, dip = q("SELECT stok, dipesan FROM barang WHERE kode=?", kode)[0]
    if stok - dip < n:
        return None
    db.execute("UPDATE barang SET dipesan=dipesan+? WHERE kode=?", (n, kode))
    return dokumen("pesanan", None, kode, n)


def kirim(p, n):
    if n > sisa(p, "kiriman"):
        return None
    k = q("SELECT kode FROM dokumen WHERE id=?", p)[0][0]
    db.execute("UPDATE barang SET stok=stok-?, dipesan=dipesan-? WHERE"
               " kode=?", (n, n, k))
    d = dokumen("kiriman", p, k, n)
    c = n * q("SELECT pokok FROM barang WHERE kode=?", k)[0][0]
    jurnal(d, ("beban pokok", c, 0), ("persediaan", 0, c))
    return d


def tagih(d):
    k, n = q("SELECT kode, jumlah FROM dokumen WHERE id=?", d)[0]
    if sisa(d, "faktur") <= 0:
        return None
    f = dokumen("faktur", d, k, n)
    v = n * q("SELECT harga FROM barang WHERE kode=?", k)[0][0]
    jurnal(f, ("piutang", v, 0), ("penjualan", 0, v))
    return f


print("1) Pesanan ke uang")
p = pesan("KOPI", 80)
print("   pesan 80:", p, "| pesan 30 lagi:", pesan("KOPI", 30))
k = kirim(p, 50)
print("   kirim 50:", k, "| kirim 40 lagi:", kirim(p, 40))
f = tagih(k)
print("   tagih:", f, "| tagih kiriman yang sama:", tagih(k))
db.execute("INSERT INTO dokumen VALUES(NULL,'bayar',?,'KOPI',50)", (f,))
jurnal(f + 1, ("kas", 2500, 0), ("piutang", 0, 2500))
print("   stok, dipesan:", q("SELECT stok, dipesan FROM barang")[0])

print("\n2) Buku besar terisi sendiri")
for a, s in q("SELECT akun, SUM(debit)-SUM(kredit) FROM jurnal GROUP BY 1"):
    print(f"   {a:<12} {s:6}")

print("\n3) Menelusuri angka sampai ke asalnya")
d = q("SELECT dok FROM jurnal WHERE akun='kas'")[0][0]
jejak = []
while d:
    j, d2 = q("SELECT jenis, asal FROM dokumen WHERE id=?", d)[0]
    jejak.append(f"{j} {d}")
    d = d2
print("  ", " <- ".join(jejak))

print("\n4) Kalau setiap bagian mengetik ulang (salah 1 dari 100)")
r = random.Random(1)
n = 10000
for bagian in (1, 2, 4, 6):
    s = sum(any(r.random() < .01 for _ in range(bagian)) for _ in range(n))
    print(f"   {bagian} kali ketik: {s / n:.1%} transaksi tidak cocok")`
  },

  output: `1) Pesanan ke uang
   pesan 80: 1 | pesan 30 lagi: None
   kirim 50: 2 | kirim 40 lagi: None
   tagih: 3 | tagih kiriman yang sama: None
   stok, dipesan: (50, 30)

2) Buku besar terisi sendiri
   beban pokok    1500
   kas            2500
   penjualan     -2500
   persediaan    -1500
   piutang           0

3) Menelusuri angka sampai ke asalnya
   bayar 4 <- faktur 3 <- kiriman 2 <- pesanan 1

4) Kalau setiap bagian mengetik ulang (salah 1 dari 100)
   1 kali ketik: 1.1% transaksi tidak cocok
   2 kali ketik: 2.2% transaksi tidak cocok
   4 kali ketik: 3.9% transaksi tidak cocok
   6 kali ketik: 5.8% transaksi tidak cocok`,

  proyek: [
    {
      nama: 'Dua jalan pembatalan, dua hasil berbeda (proyek Manajemen Proyek Informatika)',
      isi: `Aplikasi laundry kelompokku sebenarnya ERP kecil: permintaan jemput menjadi transaksi, transaksi menjadi tagihan, tagihan menjadi pembayaran dan poin. Semuanya dibuat dalam satu transaksi basis data. Itu bagian yang sudah benar.

Untuk catatan ini kutelusuri satu alur: pelanggan meminta cuciannya **diantar**, lalu dibatalkan. Ternyata ada dua jalan.

| Yang membatalkan | Permintaan antar | Ongkir di tagihan |
|---|---|---|
| pelanggan, dari portal | dibatalkan | dikembalikan ke nol |
| kasir, dari halaman antar-jemput | dibatalkan | **tetap ditagih** |

Kode untuk pelanggan ditulis dengan hati-hati: total dihitung ulang dari rumus aslinya, bukan dikurangi, supaya aman kalau ditekan dua kali. Kode untuk kasir memakai fungsi umum "ubah status", yang hanya mengganti statusnya. Kalau kasir tidak sadar, pelanggan membayar ongkos untuk pengantaran yang tidak terjadi. Ini hasil membaca kode, belum kujalankan.

Perbaikannya bukan menyalin kode itu ke tempat kedua. Buat **satu** fungsi "batalkan pengantaran", lalu panggil dari kedua jalan. Di ERP, akibat sebuah kejadian harus melekat pada kejadiannya, bukan pada tombol yang memicunya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengetik ulang data dari bagian lain.',
      kenapa: 'Setiap ketikan menambah peluang tidak cocok.',
      benar: 'Buat dokumen dari dokumen sebelumnya.'
    },
    {
      salah: 'Menjual berdasarkan stok di rak.',
      kenapa: 'Barang yang sudah dijanjikan terjual dua kali.',
      benar: 'Kurangi dulu dengan yang dipesan.'
    },
    {
      salah: 'Menghapus faktur yang salah.',
      kenapa: 'Jejaknya hilang dan nomornya bolong.',
      benar: 'Buat nota kredit.'
    },
    {
      salah: 'Menulis akibat pembatalan di setiap tombol.',
      kenapa: 'Satu jalan pasti terlupa.',
      benar: 'Satu fungsi untuk satu kejadian.'
    }
  ],

  analogi: `Bayangkan **estafet dengan satu tongkat**.

Setiap pelari menerima tongkat dari pelari sebelumnya; tidak ada yang mulai dengan tongkat baru. Kalau ada yang berlari tanpa tongkat, semua orang langsung tahu ada langkah yang terlewat. Dan kalau lombanya dihentikan, tongkatnya **dikembalikan melalui jalur yang sama**, bukan ditinggalkan di tengah lapangan.`,

  latihan: [
    'Tambahkan retur: stok kembali, piutang berkurang. Jurnal apa yang dibuat?',
    'Tambahkan pembayaran sebagian. Bagaimana status fakturnya?',
    'Gambarkan alur dokumen untuk peminjaman buku di perpustakaan.',
    'Cari satu proses di aplikasimu yang bisa dipicu dari dua tempat. Apakah akibatnya sama?'
  ],
  kunci: [
    {
      petunjuk: 'Retur adalah kebalikan dari dua dokumen: kiriman dan faktur. Jadi ada dua pasang jurnal.',
      jawab: `Contoh: 10 kopi kembali. Harga jual 50, harga pokok 30.

| Akun | Debit | Kredit | Kenapa |
|---|---|---|---|
| retur penjualan | 500 | | penjualannya batal |
| piutang | | 500 | pelanggan tidak perlu membayar |
| persediaan | 300 | | barangnya kembali ke gudang |
| beban pokok | | 300 | biayanya batal juga |`,
      bahasa: 'python',
      kode: `class Buku:
    def __init__(s): s.stok, s.saldo, s.kirim, s.kembali = 100, {}, {}, {}
    def jurnal(s, *b):
        assert sum(d - k for _, d, k in b) == 0
        for a, d, k in b: s.saldo[a] = s.saldo.get(a, 0) + d - k
    def jual(s, no, n): s.stok -= n; s.kirim[no] = n; s.jurnal(("beban pokok", 30 * n, 0), ("persediaan", 0, 30 * n)); s.jurnal(("piutang", 50 * n, 0), ("penjualan", 0, 50 * n))
    def retur(s, no, n, layak=True):
        if n <= 0 or s.kembali.get(no, 0) + n > s.kirim.get(no, 0): return "ditolak: melebihi yang dikirim"
        s.kembali[no] = s.kembali.get(no, 0) + n; s.jurnal(("retur penjualan", 50 * n, 0), ("piutang", 0, 50 * n)); s.jurnal(("persediaan" if layak else "kerugian barang rusak", 30 * n, 0), ("beban pokok", 0, 30 * n)); s.stok += n * layak; return "dicatat"
b = Buku(); b.jual("K1", 50); print("retur 10       :", b.retur("K1", 10), "| stok", b.stok); print("retur 2, rusak :", b.retur("K1", 2, False), "| stok", b.stok); print("retur 45       :", b.retur("K1", 45)); print(b.saldo, "| jumlah semua akun", sum(b.saldo.values()))`,
      keluaran: `retur 10       : dicatat | stok 60
retur 2, rusak : dicatat | stok 60
retur 45       : ditolak: melebihi yang dikirim
{'beban pokok': 1140, 'persediaan': -1200, 'piutang': 1900, 'penjualan': -2500, 'retur penjualan': 600, 'kerugian barang rusak': 60} | jumlah semua akun 0`,
      catatan: `**Kenapa tidak langsung mengurangi "penjualan"?** Akun tersendiri membuat kamu bisa melihat berapa persen barang yang kembali. Itu tanda mutu.

**Barang yang rusak tidak menambah stok.** Uangnya tetap dikembalikan, tetapi nilainya menjadi kerugian, bukan persediaan.

**Retur harus menunjuk ke kiriman asalnya,** supaya tidak bisa mengembalikan lebih banyak dari yang dibeli.`
    },
    {
      petunjuk: 'Jangan simpan status sebagai tulisan yang diubah-ubah. Hitung dari jumlah pembayarannya.',
      bahasa: 'python',
      kode: `import sqlite3
db = sqlite3.connect(":memory:"); db.executescript("""CREATE TABLE faktur(id INTEGER PRIMARY KEY, nilai INT, jatuh TEXT); CREATE TABLE bayar(kunci TEXT PRIMARY KEY, faktur INT, nilai INT CHECK(nilai > 0), tanggal TEXT);
CREATE VIEW keadaan AS SELECT f.id, f.nilai, COALESCE(SUM(b.nilai), 0) AS dibayar, f.nilai - COALESCE(SUM(b.nilai), 0) AS sisa, f.jatuh FROM faktur f LEFT JOIN bayar b ON b.faktur = f.id GROUP BY f.id;
INSERT INTO faktur VALUES(1, 2500, '2027-03-10');""")
def status(hari): i, n, d, s, j = db.execute("SELECT * FROM keadaan").fetchone(); return f"dibayar {d}, sisa {s}: " + ("lunas" if s == 0 else "lebih bayar" if s < 0 else ("sebagian" if d else "belum dibayar") + (", lewat jatuh tempo" if hari > j else ""))
def bayar(kunci, nilai, hari):
    if nilai > db.execute("SELECT sisa FROM keadaan").fetchone()[0]: return "ditolak, melebihi sisa"
    return "diterima" if db.execute("INSERT OR IGNORE INTO bayar VALUES(?,1,?,?)", (kunci, nilai, hari)).rowcount else "sudah pernah dicatat"
print("03-01", status("2027-03-01")); print("bayar 1000:", bayar("trf-1", 1000, "2027-03-05"), "|", status("2027-03-05")); print("trf-1 terkirim dua kali:", bayar("trf-1", 1000, "2027-03-05")); print("03-12", status("2027-03-12")); print("bayar 2000:", bayar("trf-2", 2000, "2027-03-12")); print("bayar 1500:", bayar("trf-3", 1500, "2027-03-13"), "|", status("2027-03-13"))`,
      keluaran: `03-01 dibayar 0, sisa 2500: belum dibayar
bayar 1000: diterima | dibayar 1000, sisa 1500: sebagian
trf-1 terkirim dua kali: sudah pernah dicatat
03-12 dibayar 1000, sisa 1500: sebagian, lewat jatuh tempo
bayar 2000: ditolak, melebihi sisa
bayar 1500: diterima | dibayar 2500, sisa 0: lunas`,
      catatan: `**Status dihitung, tidak disimpan.** Kalau disimpan, suatu hari ada pembayaran yang dibatalkan, dan statusnya tetap "lunas".

**"Sebagian" dan "lewat jatuh tempo" adalah dua hal yang berbeda.** Faktur bisa mengalami keduanya sekaligus.

**Lebih bayar tidak harus ditolak.** Di dunia nyata uangnya sudah telanjur masuk rekening. Catat sebagai uang muka pelanggan, lalu pakai untuk faktur berikutnya.`
    },
    {
      petunjuk: 'Cari padanannya: apa "pesanan"-nya, apa "kiriman"-nya, dan apa yang menggantikan uang?',
      bahasa: 'teks',
      kode: ` pemesanan (opsional)      buku ditahan 2 hari          stok tersedia -1
        |
        v
 peminjaman  P-17          buku dibawa pulang           di rak -1, dipinjam +1
        |                  jatuh tempo 14 hari
        +--> perpanjangan  jatuh tempo digeser          (ditolak kalau ada yang memesan)
        |
        v
 pengembalian K-09         buku diperiksa               dipinjam -1, di rak +1
        |
        +--> tepat waktu dan utuh  ....................  selesai
        |
        +--> terlambat --> tagihan denda D-04 --> pembayaran --> selesai
        |
        +--> rusak/hilang --> penggantian        --> buku dihapus dari koleksi`,
      catatan: `**Setiap kotak menunjuk ke kotak sebelumnya.** Dari denda D-04, kamu bisa mundur ke pengembalian K-09, lalu ke peminjaman P-17, dan menjawab "denda ini karena apa?"

**Padanannya dengan penjualan:** peminjaman = kiriman, denda = faktur. Bedanya, barangnya **diharapkan kembali**, jadi "buku yang sedang di luar" perlu dipantau seperti piutang.

**Yang sering terlewat:** apa yang terjadi pada pemesan berikutnya kalau buku itu ternyata hilang? Alurnya harus sampai ke sana.`
    },
    {
      petunjuk: 'Cari tindakan yang punya dua tombol, atau yang bisa dipicu oleh orang **dan** oleh sistem.',
      jawab: `**Contoh yang sangat umum: membatalkan pesanan.**

| Dipicu dari | Status | Stok kembali | Poin kembali | Pelanggan dikabari |
|---|---|---|---|---|
| tombol di aplikasi pelanggan | dibatalkan | ya | ya | ya |
| tombol di halaman admin | dibatalkan | ya | **tidak** | **tidak** |
| batas waktu pembayaran habis (otomatis) | dibatalkan | **tidak** | ya | ya |

Statusnya sama, akibatnya berbeda. Orang yang membaca laporan tidak akan melihat apa-apa yang aneh, sampai stoknya dihitung.

**Penyebabnya hampir selalu sama:** kodenya disalin ke tiga tempat, lalu satu tempat diperbaiki dan dua lainnya lupa.

**Perbaikannya:** buat **satu** fungsi \`batalkan_pesanan()\` yang mengerjakan semuanya dalam satu transaksi. Ketiga pemicu hanya memanggilnya, sambil menyebut siapa pemicunya.

**Cara mengujinya:** tulis satu daftar akibat yang wajib terjadi, lalu jalankan uji yang sama untuk ketiga pintu masuknya.

**Tempat lain yang patut dicurigai:** membayar (kasir dan pemberitahuan dari bank), menghapus akun (pengguna dan admin), dan menambah stok (penerimaan dan koreksi).`
    }
  ]
});

TOPICS.push({
  id: 'erp-pengadaan',
  judul: 'Pengadaan & Pencocokan Tiga Dokumen',
  kategori: 'erp',
  tag: ['procure to pay', 'three-way match', 'pengadaan', 'faktur ganda', 'toleransi', 'purchase order', 'kendali internal'],
  ringkas: 'Sebelum membayar pemasok, pesanan, barang yang datang, dan fakturnya harus cocok; topik ini juga menentukan seberapa longgar kecocokannya.',

  fungsi: `**Membayar hanya untuk barang yang memang dipesan, memang datang, dan dengan harga yang disepakati.**

Terpakai di:

- **Bagian keuangan** — ratusan faktur per hari tanpa memeriksa satu per satu
- **Kepanitiaan** — nota pembelian lawan barang yang diterima
- **Audit** — mencari faktur ganda dan pesanan yang dipecah
- **Sistem pemerintahan** — pemesan, penerima, dan pembayar dipisahkan`,

  feynman: {
    inti: `Kamu titip teman membelikan 10 bungkus nasi. Ia pulang membawa 9 bungkus dan nota untuk 10. Kamu bayar berapa?

Kamu melakukan tiga hal tanpa sadar. Mengingat **berapa yang kamu pesan**, menghitung **berapa yang datang**, dan membaca **berapa yang ditagih**. Kalau ketiganya sama, bayar tanpa berpikir. Kalau berbeda, tanya dulu.

Perusahaan melakukan hal yang sama, hanya orangnya berbeda. Yang memesan bukan yang menerima, dan yang menerima bukan yang membayar. Jadi untuk berbuat curang, harus ada dua orang yang bersepakat.`,
    istilah: [
      { awam: 'dari permintaan sampai pembayaran', teknis: 'procure-to-pay' },
      { awam: 'pesanan resmi ke pemasok', teknis: 'purchase order (PO)' },
      { awam: 'catatan barang yang datang', teknis: 'goods receipt (penerimaan)' },
      { awam: 'pesanan, penerimaan, dan faktur dicocokkan', teknis: 'three-way match' },
      { awam: 'selisih yang masih boleh lewat', teknis: 'toleransi' }
    ],
    uji: [
      'Kenapa faktur yang benar jumlahnya bisa tetap ditahan?',
      'Kenapa toleransi nol persen justru melemahkan pengawasan?',
      'Kenapa batas persetujuan perlu dijumlahkan per pemasok?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis aturan pencocokan, memilih toleransi, dan menemukan faktur ganda serta pesanan yang dipecah.',
    alat: ['Daftar pesanan, penerimaan, dan faktur', 'Python atau SQL'],
    langkah: [
      { judul: 'Buat pesanan sebelum membeli',
        isi: `Faktur tanpa pesanan selalu ditahan.` },
      { judul: 'Hitung saat barang datang',
        isi: `Penerima tidak diberi tahu jumlah yang dipesan, supaya benar-benar menghitung.` },
      { judul: 'Cocokkan otomatis',
        isi: `Jumlah dengan penerimaan, harga dengan pesanan.` },
      { judul: 'Pilih toleransi dari data',
        isi: `Lihat sebaran selisih yang wajar, lalu tetapkan sedikit di atasnya.` },
      { judul: 'Periksa ganda dan pecahan',
        isi: `Sebelum dana keluar, bukan setelahnya.` }
    ],
    cek: [
      'Pemesan, penerima, dan pembayar orang berbeda',
      'Nomor faktur dibakukan sebelum dibandingkan',
      'Faktur yang ditahan punya pemilik dan batas waktu',
      'Toleransi ditinjau dari data'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — toleransi 2% menangkap hampir semuanya',

  konsep: `
**Alur pengadaan**

Permintaan, persetujuan, pesanan, penerimaan, faktur, pencocokan, pembayaran. Jurnalnya muncul di dua tempat: saat barang diterima (persediaan lawan utang yang belum difakturkan) dan saat faktur cocok (utang itu dipindahkan ke pemasoknya).

**Dua, tiga, atau empat dokumen**

- **Dua** — pesanan dan faktur; untuk jasa yang tidak bisa dihitung
- **Tiga** — ditambah penerimaan; lazim untuk barang
- **Empat** — ditambah hasil pemeriksaan mutu

**Memilih toleransi**

| Terlalu ketat | Terlalu longgar |
|---|---|
| selisih pembulatan ikut tertahan | kenaikan kecil lolos terus |
| petugas terbiasa menekan "setuju" | pemasok belajar batasnya |
| pemasok terlambat dibayar | kebocoran tidak terlihat |

Petugas yang setiap hari melihat ratusan peringatan palsu akan berhenti membacanya. Sering kali batas **rupiah** dan batas persen dipakai bersama.

**Pola yang perlu dicari**

- **Faktur ganda** — nomor sama dengan tulisan berbeda, atau jumlah dan tanggal yang sama
- **Pesanan dipecah** — beberapa pesanan tepat di bawah batas persetujuan
- **Pemasok yang mirip karyawan** — alamat atau rekening yang sama
- **Penerimaan serba cocok** — tanda tidak ada yang benar-benar menghitung
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`if jumlah > TERIMA.get(po, 0):
    return f"TAHAN: ditagih {jumlah}, diterima {TERIMA.get(po, 0)}"
if harga > h * (1 + tol):
    return f"TAHAN: harga {harga}, disepakati {h}"
return "bayar"`,
      penjelasan: `
**Bagian 1**: dari lima faktur, dua dibayar. Yang harganya naik 1% lolos karena di dalam toleransi. Tiga lainnya ditahan dengan alasan yang jelas.

**Bagian 2**: "INV-0071" dan "INV 71" adalah faktur yang sama. Dibandingkan apa adanya, tidak ada yang ganda. Setelah nomornya dibakukan, ketahuan. Faktur dengan nomor sama dari pemasok **lain** tidak ikut tertangkap.

**Bagian 3**: toleransi 0% menahan 51,8% faktur, dan hanya 6% di antaranya yang memang salah. Dengan 2%, yang ditahan 2,7% dan hampir semuanya memang salah, dengan kebocoran Rp0,5 juta. Dengan 10%, kebocorannya Rp26,5 juta.

**Bagian 4**: pemasok A menerima tiga pesanan 4,9; 4,8; dan 4,7 dalam satu minggu. Masing-masing di bawah batas 5, jumlahnya 14,4.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Membeli dan membayar: pesanan, barang datang,
# dan faktur harus menceritakan hal yang sama.
# ============================================
import random

print("1) Pencocokan tiga dokumen")
PESAN = {"PO1": (100, 5000), "PO2": (40, 12000), "PO3": (10, 90000)}
TERIMA = {"PO1": 100, "PO2": 35, "PO3": 10}


def cocok(po, jumlah, harga, tol=.02):
    if po not in PESAN:
        return "TAHAN: tidak ada pesanan"
    n, h = PESAN[po]
    if jumlah > TERIMA.get(po, 0):
        return f"TAHAN: ditagih {jumlah}, diterima {TERIMA.get(po, 0)}"
    if harga > h * (1 + tol):
        return f"TAHAN: harga {harga}, disepakati {h}"
    return "bayar"


for f in (("PO1", 100, 5000), ("PO1", 100, 5050), ("PO2", 40, 12000),
          ("PO3", 10, 99000), ("PO9", 1, 750000)):
    print("  ", f, "->", cocok(*f))

print("\n2) Faktur yang sama, dikirim dua kali")
F = [("CV Maju", "INV-0071", 500000, "03-02"),
     ("CV Maju", "INV 71", 500000, "03-02"),
     ("CV Maju", "INV-0072", 500000, "03-09"),
     ("CV Jaya", "INV-0071", 500000, "03-02")]


def baku(n):
    return "".join(c for c in n if c.isdigit()).lstrip("0")


for kunci, g in (("nomor apa adanya", lambda f: (f[0], f[1])),
                 ("nomor dibakukan", lambda f: (f[0], baku(f[1]), f[2]))):
    lihat, ganda = set(), []
    for f in F:
        if g(f) in lihat:
            ganda.append(f[1])
        lihat.add(g(f))
    print(f"   {kunci:<17}: ganda {ganda}")

print("\n3) Toleransi: longgar bocor, ketat macet")
r = random.Random(4)
L = []
for _ in range(20000):
    n = r.lognormvariate(13.5, 1)          # nilai faktur
    s = r.gauss(0, .006)                   # pembulatan, kurs
    curang = r.random() < .03
    if curang:
        s += r.uniform(.01, .15)
    L.append((n, s, curang))
for tol in (0, .01, .02, .05, .10):
    tahan = [x for x in L if x[1] > tol]
    bocor = sum(n * s for n, s, c in L if c and s <= tol)
    print(f"   {tol:4.0%}: ditahan {len(tahan) / len(L):5.1%}"
          f" (yang memang salah {sum(c for *_, c in tahan) / len(tahan):4.0%}"
          f"), lolos Rp{abs(bocor) / 1e6:.1f} juta")

print("\n4) Batas persetujuan yang diakali")
B = [("A", "03-01", 4.9), ("A", "03-01", 4.8), ("A", "03-02", 4.7),
     ("B", "03-01", 3.0), ("C", "03-05", 7.5), ("A", "03-20", 2.0)]
BATAS = 5
print("   satu per satu di atas batas:",
      [b for b in B if b[2] > BATAS])
G = {}
for v, t, n in B:
    w = int(t[3:]) // 7                    # minggu
    G.setdefault((v, w), []).append(n)
print("   dijumlah per pemasok per minggu:",
      {k: round(sum(v), 1) for k, v in G.items()
       if sum(v) > BATAS and max(v) <= BATAS})`
  },

  output: `1) Pencocokan tiga dokumen
   ('PO1', 100, 5000) -> bayar
   ('PO1', 100, 5050) -> bayar
   ('PO2', 40, 12000) -> TAHAN: ditagih 40, diterima 35
   ('PO3', 10, 99000) -> TAHAN: harga 99000, disepakati 90000
   ('PO9', 1, 750000) -> TAHAN: tidak ada pesanan

2) Faktur yang sama, dikirim dua kali
   nomor apa adanya : ganda []
   nomor dibakukan  : ganda ['INV 71']

3) Toleransi: longgar bocor, ketat macet
     0%: ditahan 51.8% (yang memang salah   6%), lolos Rp0.0 juta
     1%: ditahan  7.4% (yang memang salah  37%), lolos Rp0.1 juta
     2%: ditahan  2.7% (yang memang salah  99%), lolos Rp0.5 juta
     5%: ditahan  2.0% (yang memang salah 100%), lolos Rp5.6 juta
    10%: ditahan  0.9% (yang memang salah 100%), lolos Rp26.5 juta

4) Batas persetujuan yang diakali
   satu per satu di atas batas: [('C', '03-05', 7.5)]
   dijumlah per pemasok per minggu: {('A', 0): 14.4}`,

  proyek: [
    {
      nama: 'Tiga dokumen untuk satu cucian (proyek Manajemen Proyek Informatika)',
      isi: `Aplikasi laundry kelompokku tidak mengurus pembelian sama sekali: sabun, plastik, dan gas tidak tercatat. Tetapi pencocokan tiga dokumen ternyata ada di sisi lain, yaitu saat cucian **dijemput**.

| Dokumen | Di laundry | Dibuat oleh |
|---|---|---|
| yang diminta | permintaan jemput | pelanggan |
| yang diterima | berat saat ditimbang | kasir |
| yang ditagih | tagihan | sistem, dari berat itu |

Dua di antaranya bagus: tagihan dihitung sistem dari berat, bukan diketik. Dan permintaan jemput yang sudah menjadi transaksi tidak bisa dibuatkan transaksi lagi.

Celahnya ada di kolom kedua dan ketiga. Berat hanya diketik kasir, dan pelanggan baru melihatnya di tagihan. Kalau pelanggan yakin cuciannya 3 kg tetapi tertulis 5 kg, tidak ada dokumen kedua untuk membandingkan. Kasir yang menimbang juga orang yang menerima uangnya.

Perbaikan murah: kirim berat dan totalnya ke pelanggan **saat ditimbang**, bukan saat cucian selesai. Pelanggan menjadi pemeriksa kedua, tanpa menambah pegawai. Aplikasinya sudah punya pengiriman WhatsApp; yang berubah hanya kapan pesannya dikirim.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membayar faktur karena jumlahnya kecil.',
      kenapa: 'Faktur palsu sengaja dibuat kecil.',
      benar: 'Tahan semua yang tidak punya pesanan.'
    },
    {
      salah: 'Memberi tahu penerima berapa yang dipesan.',
      kenapa: 'Ia menulis angka itu tanpa menghitung.',
      benar: 'Biarkan ia mengisi hasil hitungannya sendiri.'
    },
    {
      salah: 'Memakai toleransi nol.',
      kenapa: 'Peringatan palsu membuat yang asli terlewat.',
      benar: 'Tetapkan dari sebaran selisih yang wajar.'
    },
    {
      salah: 'Memeriksa batas persetujuan per pesanan saja.',
      kenapa: 'Pesanan besar cukup dipecah.',
      benar: 'Jumlahkan per pemasok dan per waktu.'
    }
  ],

  analogi: `Bayangkan **penitipan barang di stasiun**.

Kamu punya potongan karcis, petugas punya potongan satunya, dan di tasnya tertempel nomor yang sama. Ketiganya harus cocok sebelum tas berpindah tangan. Karcis saja tidak cukup, karena bisa jatuh dan dipungut orang. Petugas yang mengenalmu pun **tetap meminta karcis**, bukan karena curiga, melainkan supaya besok ia juga memintanya kepada orang yang tidak ia kenal.`,

  latihan: [
    'Tambahkan batas rupiah: selisih di bawah Rp10.000 selalu lolos. Berapa yang tertahan sekarang?',
    'Tulis aturan untuk kiriman yang datang dua kali, 60 dan 40, dengan satu faktur 100.',
    'Cari pola pesanan yang dipecah dalam jendela tujuh hari berjalan, bukan minggu kalender.',
    'Untuk kepanitiaanmu, siapa yang memesan, menerima, dan membayar? Apakah orangnya berbeda?'
  ],
  kunci: [
    {
      petunjuk: 'Faktur ditahan hanya kalau selisihnya melewati batas persen **dan** batas rupiah sekaligus.',
      bahasa: 'python',
      kode: `import random
r = random.Random(4); L = []
for _ in range(20000):
    n, s, c = r.lognormvariate(13.5, 1), r.gauss(0, .006), r.random() < .03
    L.append((n, s + (r.uniform(.01, .15) if c else 0), c))
def nilai(nama, tahan): T = [x for x in L if tahan(x)]; bocor = sum(n * s for n, s, c in L if c and not tahan((n, s, c))); print(f"{nama:<34} ditahan {len(T):>5} ({sum(c for *_, c in T) / len(T):>4.0%} memang salah), lolos Rp{abs(bocor) / 1e6:.2f} juta")
nilai("lebih dari 1%", lambda x: x[1] > .01); nilai("lebih dari 1% DAN Rp10.000", lambda x: x[1] > .01 and x[0] * x[1] > 10000); nilai("lebih dari 2%", lambda x: x[1] > .02); nilai("lebih dari 2% DAN Rp10.000", lambda x: x[1] > .02 and x[0] * x[1] > 10000); nilai("lebih dari 1% ATAU Rp100.000", lambda x: x[1] > .01 or x[0] * x[1] > 1e5)`,
      keluaran: `lebih dari 1%                      ditahan  1489 ( 37% memang salah), lolos Rp0.09 juta
lebih dari 1% DAN Rp10.000         ditahan   943 ( 53% memang salah), lolos Rp0.44 juta
lebih dari 2%                      ditahan   535 ( 99% memang salah), lolos Rp0.51 juta
lebih dari 2% DAN Rp10.000         ditahan   489 ( 99% memang salah), lolos Rp0.81 juta
lebih dari 1% ATAU Rp100.000       ditahan  1495 ( 37% memang salah), lolos Rp0.09 juta`,
      catatan: `**Yang tertahan berkurang banyak, dan yang lolos hanya bertambah sedikit.** Selisih seribu dua ribu rupiah tidak sepadan dengan sepuluh menit kerja petugas.

**Tetapi batas rupiah saja berbahaya.** Pemasok yang tahu batasnya bisa menambahkan Rp9.900 di setiap faktur. Karena itu jumlahkan juga selisih yang lolos **per pemasok per bulan**.

**Baris terakhir memakai ATAU:** faktur besar dengan selisih setengah persen pun bisa berarti ratusan ribu, jadi ikut diperiksa. Di sini tambahannya hanya enam faktur, dan keenamnya bernilai besar.`
    },
    {
      petunjuk: 'Bandingkan faktur dengan **jumlah semua penerimaan** untuk pesanan itu, dikurangi yang sudah pernah difakturkan.',
      bahasa: 'python',
      kode: `PESAN = {"PO1": (100, 5000)}; TERIMA, TAGIH = [], []
def terima(po, n): sudah = sum(m for p, m in TERIMA if p == po); lebih = sudah + n > PESAN[po][0]; TERIMA.append((po, n)); return f"diterima {sudah + n} dari {PESAN[po][0]}" + (" (LEBIH dari pesanan, beri tahu pembelian)" if lebih else "")
def faktur(no, po, n, harga):
    if any(x[0] == no for x in TAGIH): return "TOLAK: nomor sudah pernah masuk"
    boleh = sum(m for p, m in TERIMA if p == po) - sum(m for _, p, m in TAGIH if p == po)
    if n > boleh: return f"TAHAN: ditagih {n}, yang sudah diterima dan belum ditagih {boleh}"
    if harga > PESAN[po][1] * 1.02: return "TAHAN: harga"
    TAGIH.append((no, po, n)); return "bayar"
print("kiriman 60      :", terima("PO1", 60)); print("faktur F1, 100  :", faktur("F1", "PO1", 100, 5000)); print("kiriman 40      :", terima("PO1", 40)); print("F1 diperiksa lagi:", faktur("F1", "PO1", 100, 5000)); print("F1 dikirim ulang:", faktur("F1", "PO1", 100, 5000)); print("F2, 10 lagi     :", faktur("F2", "PO1", 10, 5000))`,
      keluaran: `kiriman 60      : diterima 60 dari 100
faktur F1, 100  : TAHAN: ditagih 100, yang sudah diterima dan belum ditagih 60
kiriman 40      : diterima 100 dari 100
F1 diperiksa lagi: bayar
F1 dikirim ulang: TOLAK: nomor sudah pernah masuk
F2, 10 lagi     : TAHAN: ditagih 10, yang sudah diterima dan belum ditagih 0`,
      catatan: `**Faktur yang datang sebelum kiriman kedua ditahan, bukan ditolak.** Begitu kiriman kedua dicatat, ia diperiksa ulang secara otomatis.

**Yang dibandingkan adalah "sudah diterima dikurangi sudah ditagih".** Kalau hanya "sudah diterima", faktur kedua sebesar 100 juga akan lolos.

**Kalau pemasoknya mengirim dua faktur untuk satu kiriman, atau sebaliknya,** aturan yang sama tetap bekerja, karena yang dihitung jumlahnya, bukan banyaknya dokumen.`
    },
    {
      petunjuk: 'Untuk setiap pesanan, jumlahkan pesanan pemasok yang sama dalam tujuh hari sesudahnya.',
      bahasa: 'python',
      kode: `from datetime import date, timedelta
BATAS = 5; P = [("A", date(2027, 3, 4), 4.8), ("A", date(2027, 3, 8), 4.7), ("B", date(2027, 3, 1), 3.0), ("B", date(2027, 3, 20), 4.0), ("C", date(2027, 3, 5), 7.5), ("D", date(2027, 3, 1), 1.0), ("D", date(2027, 3, 3), 1.2), ("A", date(2027, 3, 25), 2.0)]
minggu = {}; [minggu.setdefault((v, t.isocalendar()[1]), []).append(n) for v, t, n in P]; print("minggu kalender:", {k: round(sum(L), 1) for k, L in minggu.items() if sum(L) > BATAS and max(L) <= BATAS} or "tidak ada")
def berjalan(P, hari=7):
    H = []
    for v in sorted({p[0] for p in P}):
        L = sorted((t, n) for w, t, n in P if w == v and n <= BATAS); i = 0; s = 0
        for j, (t, n) in enumerate(L):
            s += n
            while L[i][0] <= t - timedelta(hari): s -= L[i][1]; i += 1
            if s > BATAS and j > i: H.append((v, f"{L[i][0]:%d-%m} sampai {t:%d-%m}", j - i + 1, round(s, 1)))
    return H
print("tujuh hari berjalan:", berjalan(P))`,
      keluaran: `minggu kalender: tidak ada
tujuh hari berjalan: [('A', '04-03 sampai 08-03', 2, 9.5)]`,
      catatan: `**Dua pesanan pemasok A lolos dari hitungan per minggu,** karena tanggal 4 dan 8 Maret jatuh di minggu kalender yang berbeda. Jendela yang berjalan menangkapnya.

**Ini tanda, bukan bukti.** Mungkin memang ada dua kebutuhan yang berbeda. Tanyakan ke pemesannya dulu.

**Pesanan yang memang sudah di atas batas tidak ikut dihitung,** karena sudah melewati persetujuan.

**Orang yang tahu jendelanya tujuh hari akan menunggu delapan hari.** Karena itu sesekali periksa juga dengan jendela 30 hari, tanpa mengumumkannya.`
    },
    {
      petunjuk: 'Tulis nama orangnya di samping setiap tugas. Kalau satu nama muncul tiga kali, kamu sudah menemukan jawabannya.',
      jawab: `**Contoh kepanitiaan seminar:**

| Tugas | Orang | Masalah |
|---|---|---|
| memilih pemasok konsumsi | ketua konsumsi | |
| memesan | ketua konsumsi | |
| menerima dan menghitung kotaknya | ketua konsumsi | sama dengan pemesan |
| membayar | bendahara | berbeda, bagus |
| mencatat | bendahara | sama dengan yang membayar |

**Akibatnya:** kalau yang datang 90 kotak padahal ditagih 100, hanya satu orang yang tahu.

**Perbaikan yang tidak menambah orang:**

- Yang **menghitung** kotak adalah seksi lain, misalnya penerima tamu, dan ia memotret jumlahnya
- Bendahara membayar hanya kalau ada foto itu
- Catatan kas dibaca bersama di rapat, bukan hanya dilaporkan jumlah akhirnya

**Ini bukan soal tidak percaya.** Pemisahan tugas juga **melindungi** orang yang jujur: kalau uangnya ternyata kurang, ia bisa menunjukkan bahwa bukan dirinya yang memegang semuanya.`
    }
  ]
});

TOPICS.push({
  id: 'erp-mrp',
  judul: 'Perencanaan Kebutuhan Bahan (MRP)',
  kategori: 'erp',
  tag: ['MRP', 'bill of materials', 'waktu tunggu', 'lot sizing', 'kebutuhan bersih', 'perencanaan produksi', 'BOM'],
  ringkas: 'Dari jadwal produk jadi, menghitung mundur bahan apa yang harus dipesan, berapa banyak, dan minggu ke berapa.',

  fungsi: `**Memesan setiap bahan tepat waktu: tidak terlambat, dan tidak menumpuk berbulan-bulan sebelumnya.**

Terpakai di:

- **Pabrik perakitan** — mebel, elektronik, kendaraan
- **Katering** — dari jumlah porsi ke kilogram bawang
- **Acara kampus** — kapan spanduk dipesan supaya jadi sebelum hari H?
- **Modul produksi di semua ERP** — inti asal mula ERP`,

  feynman: {
    inti: `Kamu mau membuat kue ulang tahun untuk hari Sabtu. Kamu tidak mulai dengan "beli telur". Kamu mulai dari **Sabtu**, lalu mundur.

Sabtu kuenya jadi. Berarti Jumat dipanggang. Berarti Kamis semua bahan sudah ada. Cetakan harus dipesan daring dan butuh tiga hari, jadi dipesan Senin. Telur masih ada empat di kulkas, butuh enam, jadi beli dua.

Itulah MRP: **mundur dari tanggalnya, kurangi yang sudah ada, lalu ulangi untuk setiap bahan di dalam bahan**.`,
    istilah: [
      { awam: 'daftar isi sebuah produk, bertingkat', teknis: 'bill of materials (BOM)' },
      { awam: 'kebutuhan sebelum dikurangi stok', teknis: 'kebutuhan kotor' },
      { awam: 'kebutuhan setelah dikurangi stok', teknis: 'kebutuhan bersih' },
      { awam: 'waktu dari pesan sampai datang', teknis: 'waktu tunggu (lead time)' },
      { awam: 'kapan pesanan harus dikeluarkan', teknis: 'planned order release' }
    ],
    uji: [
      'Kenapa baut dihitung paling akhir walaupun dipakai langsung di meja?',
      'Kenapa titik pesan ulang tidak cocok untuk bahan rakitan?',
      'Kenapa perubahan kecil di jadwal bisa mengguncang pesanan ke pemasok?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa meledakkan BOM, menghitung kebutuhan bersih, dan menggeser pesanan menurut waktu tunggunya.',
    alat: ['Python atau lembar kerja', 'BOM dan waktu tunggu', 'Data stok yang bisa dipercaya'],
    langkah: [
      { judul: 'Tetapkan jadwal produk jadi',
        isi: `Per minggu, beberapa minggu ke depan.` },
      { judul: 'Urutkan menurut tingkat terdalam',
        isi: `Bahan yang dipakai di beberapa tingkat dihitung setelah semua pemakainya.` },
      { judul: 'Kurangi dengan stok',
        isi: `Dan dengan pesanan yang sedang di jalan.` },
      { judul: 'Bulatkan ke ukuran pesan',
        isi: `Dus, lusin, atau jumlah minimum pemasok.` },
      { judul: 'Mundurkan sesuai waktu tunggu',
        isi: `Kalau jatuh di masa lalu, itu peringatan: jadwalnya tidak mungkin.` }
    ],
    cek: [
      'BOM sesuai dengan yang benar-benar dirakit',
      'Stok di sistem sama dengan di rak',
      'Pesanan yang terlambat ditandai',
      'Jadwal terdekat dibekukan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — 140 meja, 100 kursi, dan seribu baut',

  konsep: `
**Tiga masukan**

Jadwal induk (apa dan kapan), BOM (terbuat dari apa), dan catatan persediaan (sudah punya berapa). Kalau salah satunya keliru, hasilnya keliru dengan rapi.

**Permintaan bebas dan terikat**

Permintaan meja harus **diramalkan**. Permintaan kaki meja tidak perlu; ia **dihitung** dari jumlah meja. Memakai titik pesan ulang untuk kaki meja berarti meramalkan sesuatu yang sudah diketahui.

**Tingkat terdalam**

Baut dipakai di meja dan di rangka. Kalau dihitung saat memproses meja, kebutuhan dari rangka belum masuk. Karena itu setiap barang dihitung sekali saja, di tingkat terdalam tempat ia muncul.

**Ukuran pesan**

| Cara | Stok sisa | Banyak pesanan |
|---|---|---|
| pas kebutuhan (lot-for-lot) | hampir nol | banyak |
| kelipatan tetap | sedang | sedang |
| gabung beberapa minggu | besar | sedikit |

**Keterbatasan**

MRP menganggap kapasitas tidak terbatas; ia bisa meminta 500 meja minggu depan tanpa bertanya apakah tukangnya cukup. Karena itu MRP II menambahkan kapasitas dan keuangan, dan dari sanalah ERP lahir.

**Kegugupan sistem**

Karena ada pembulatan, perubahan kecil di atas bisa memindahkan pesanan besar di bawah. Obatnya: jadwal beberapa minggu terdekat dibekukan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def tingkat(b):
    """Tingkat terdalam tempat barang ini dipakai."""
    P = [a for a, K in BOM.items() if b in [k for k, _ in K]]
    return 1 + max(map(tingkat, P)) if P else 0`,
      penjelasan: `
**Bagian 1**: satu meja butuh 12 baut: 8 langsung dan 4 di dalam rangkanya.

**Bagian 2**: meja diminta di minggu 6 dan 8, tetapi pesanan besi pertama sudah harus keluar di minggu **2**. Dibaca dari bawah ke atas, tabelnya adalah jadwal kerja.

**Bagian 3**: kalau pesanan 60 meja dimajukan ke minggu 3, papan dan besi sudah terlambat. MRP tidak bisa memperbaikinya, tetapi memberi tahu **sekarang**, bukan di minggu ketiga.

**Bagian 4**: menambah dua meja memindahkan 25 rangka lebih awal seminggu, dan 50 besi ikut maju. Pemasok besi menerima perubahan yang jauh lebih besar daripada dua meja.

**Bagian 5**: stok di sistem kelebihan 10%. Yang dipesan kurang 25 rangka dan 100 besi, dan kekurangannya baru terasa di lantai produksi.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# MRP: dari "100 meja bulan depan" menjadi "beli
# 300 papan minggu ini".
# ============================================
from math import ceil

# barang: [(komponen, jumlah per unit)]
BOM = {"meja": [("rangka", 1), ("papan", 2), ("baut", 8)],
       "kursi": [("rangka", 1), ("papan", 1), ("baut", 6)],
       "rangka": [("besi", 3), ("baut", 4)]}
# stok awal, waktu tunggu (minggu), kelipatan pesan
INFO = {"meja": (20, 1, 1), "kursi": (10, 1, 1), "rangka": (30, 1, 25),
        "papan": (50, 2, 100), "baut": (500, 1, 1000), "besi": (40, 2, 50)}
JADWAL = {"meja": {6: 60, 8: 80}, "kursi": {7: 100}}
T = 9


def meledak(b, n):
    """Kebutuhan kotor semua tingkat, tanpa melihat stok."""
    H = {b: n}
    for k, j in BOM.get(b, ()):
        for x, y in meledak(k, n * j).items():
            H[x] = H.get(x, 0) + y
    return H


print("1) Satu meja butuh apa saja?")
print("  ", meledak("meja", 1))


def tingkat(b):
    """Tingkat terdalam tempat barang ini dipakai."""
    P = [a for a, K in BOM.items() if b in [k for k, _ in K]]
    return 1 + max(map(tingkat, P)) if P else 0


URUT = sorted(INFO, key=tingkat)
print("   urutan hitung:", [(b, tingkat(b)) for b in URUT])


def mrp(jadwal, info):
    kotor = {b: [0] * (T + 1) for b in info}
    for b, J in jadwal.items():
        for t, n in J.items():
            kotor[b][t] += n
    rencana, telat, stok_akhir = {}, [], {}
    for b in URUT:
        stok, tunggu, lot = info[b]
        R = [0] * (T + 1)
        for t in range(1, T + 1):
            stok -= kotor[b][t]
            if stok < 0:
                n = ceil(-stok / lot) * lot
                stok += n
                if t - tunggu < 1:
                    telat.append((b, t, n))
                m = max(1, t - tunggu)
                R[m] += n
                for k, j in BOM.get(b, ()):
                    kotor[k][m] += n * j
        rencana[b], stok_akhir[b] = R, stok
    return rencana, telat, stok_akhir


print("\n2) Kapan memesan, berapa banyak")
R, telat, S = mrp(JADWAL, INFO)
print("   minggu  " + "".join(f"{t:6}" for t in range(1, T + 1)))
for b in URUT:
    print(f"   {b:<8}" + "".join(f"{v or '.':>6}" for v in R[b][1:]))
print("   terlambat:", telat or "tidak ada")

print("\n3) Pesanan 60 meja dimajukan dari minggu 6 ke 3")
_, telat, _ = mrp({**JADWAL, "meja": {3: 60, 8: 80}}, INFO)
print("   terlambat:", telat)

print("\n4) Jadwal digeser sedikit, pemasok bergoyang")
R2, _, _ = mrp({**JADWAL, "meja": {6: 62, 8: 80}}, INFO)
for b in ("rangka", "besi", "papan"):
    print(f"   {b:<7}: {R[b][1:]} -> {R2[b][1:]}")

print("\n5) Stok di sistem salah 10%")
salah = {b: (round(s * 1.1), t, l) for b, (s, t, l) in INFO.items()}
R3, _, _ = mrp(JADWAL, salah)
for b in URUT:
    a, c = sum(R[b]), sum(R3[b])
    if a != c:
        print(f"   {b}: seharusnya {a}, dipesan {c}")`
  },

  output: `1) Satu meja butuh apa saja?
   {'meja': 1, 'rangka': 1, 'besi': 3, 'baut': 12, 'papan': 2}
   urutan hitung: [('meja', 0), ('kursi', 0), ('rangka', 1), ('papan', 1), ('baut', 2), ('besi', 2)]

2) Kapan memesan, berapa banyak
   minggu       1     2     3     4     5     6     7     8     9
   meja         .     .     .     .    40     .    80     .     .
   kursi        .     .     .     .     .    90     .     .     .
   rangka       .     .     .    25    75   100     .     .     .
   papan        .     .   100   100   100     .     .     .     .
   baut         .     .     .  1000  1000     .     .     .     .
   besi         .    50   250   300     .     .     .     .     .
   terlambat: tidak ada

3) Pesanan 60 meja dimajukan dari minggu 6 ke 3
   terlambat: [('papan', 2, 100), ('besi', 1, 50)]

4) Jadwal digeser sedikit, pemasok bergoyang
   rangka : [0, 0, 0, 25, 75, 100, 0, 0, 0] -> [0, 0, 0, 25, 100, 75, 0, 0, 0]
   besi   : [0, 50, 250, 300, 0, 0, 0, 0, 0] -> [0, 50, 300, 250, 0, 0, 0, 0, 0]
   papan  : [0, 0, 100, 100, 100, 0, 0, 0, 0] -> [0, 0, 100, 100, 100, 0, 0, 0, 0]

5) Stok di sistem salah 10%
   meja: seharusnya 120, dipesan 118
   kursi: seharusnya 90, dipesan 89
   rangka: seharusnya 200, dipesan 175
   besi: seharusnya 600, dipesan 500`,

  proyek: [
    {
      nama: 'Daging yang seharusnya dipesan kemarin (Responsi 2 Basis Data)',
      isi: `Responsi semester satuku memuat menu restoran, stok, dan transaksi. Di topik persediaan E-Commerce sudah kuhitung berapa hari stoknya cukup. Sekarang kulanjutkan ke MRP: rencana tujuh hari, dengan andaian penjualan setiap hari sama seperti yang tercatat dan pemasok butuh tiga hari.

| Bahan | Butuh 7 hari | Stok | Harus dibeli | Pesan paling lambat |
|---|---|---|---|---|
| beras | 1.400 g | 1.000 g | 400 g | hari ke-2 |
| tepung | 1.050 g | 1.200 g | tidak perlu | — |
| daging | 4.200 g | 1.500 g | **2.700 g** | **kemarin** |

Daging habis di pertengahan hari ketiga, padahal kiriman baru datang tiga hari setelah dipesan. Tanggal pesannya jatuh sebelum hari ini. Itu persis tanda "terlambat" yang dicetak program di atas.

Yang kusadari: tabel responsiku sebenarnya sudah memuat **BOM** sederhana, yaitu gram bahan per menu. Yang tidak ada adalah waktu tunggu pemasok. Satu kolom itu yang mengubah daftar stok menjadi rencana.

Andaian satu bahan per menu tentu terlalu sederhana. Menu sungguhan punya bumbu dan minyak, dan tukang masak membuang sebagian.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai titik pesan ulang untuk bahan rakitan.',
      kenapa: 'Permintaannya datang bergerombol, bukan merata.',
      benar: 'Hitung dari jadwal produknya.'
    },
    {
      salah: 'Menghitung bahan begitu pertama ditemukan.',
      kenapa: 'Kebutuhan dari tingkat lain belum masuk.',
      benar: 'Urutkan menurut tingkat terdalam.'
    },
    {
      salah: 'Mengubah jadwal minggu ini setiap hari.',
      kenapa: 'Pesanan ke pemasok terus berayun.',
      benar: 'Bekukan jadwal terdekat.'
    },
    {
      salah: 'Mempercayai stok di sistem tanpa menghitung.',
      kenapa: 'Selisih kecil menjadi kekurangan bahan.',
      benar: 'Hitung sebagian kecil setiap hari (cycle count).'
    }
  ],

  analogi: `Bayangkan **membaca resep dari belakang**.

Resep ditulis dari awal ke akhir, tetapi rencana belanja dibaca dari akhir ke awal. "Sajikan hangat pukul tujuh" adalah barisnya yang pertama. Dari situ kamu tahu kapan oven dinyalakan, kapan adonan didiamkan, dan kapan harus ke pasar. Orang yang membaca dari depan akan sampai di kalimat "**diamkan semalam**" pada pukul enam sore.`,

  latihan: [
    'Hitung dengan tangan kebutuhan kotor besi dan baut untuk 10 kursi.',
    'Ubah ukuran pesan rangka menjadi 1. Berapa stok sisanya, dan berapa kali memesan?',
    'Tambahkan pesanan 100 papan yang sudah di jalan dan tiba di minggu 4.',
    'Susun BOM dan waktu tunggu untuk satu acara kampus. Apa yang harus dipesan paling dulu?'
  ],
  kunci: [
    {
      petunjuk: 'Kursi butuh rangka dan baut. Rangka sendiri juga butuh besi dan baut. Telusuri sampai habis.',
      jawab: `- **Besi:** 10 kursi → 10 rangka → 10 × 3 = **30**
- **Baut langsung di kursi:** 10 × 6 = 60
- **Baut di dalam rangka:** 10 × 4 = 40
- **Baut seluruhnya:** 60 + 40 = **100**`,
      bahasa: 'python',
      kode: `BOM = {"meja": [("rangka", 1), ("papan", 2), ("baut", 8)], "kursi": [("rangka", 1), ("papan", 1), ("baut", 6)], "rangka": [("besi", 3), ("baut", 4)]}
def urai(b, n, dalam=0, jejak=()):
    print("   " * dalam + f"{b} {n}"); H = {b: n}
    for k, j in BOM.get(b, ()):
        for x, v in urai(k, n * j, dalam + 1).items(): H[x] = H.get(x, 0) + v
    return H
print("jumlah:", urai("kursi", 10))`,
      keluaran: `kursi 10
   rangka 10
      besi 30
      baut 40
   papan 10
   baut 60
jumlah: {'kursi': 10, 'rangka': 10, 'besi': 30, 'baut': 100, 'papan': 10}`,
      catatan: `**Kesalahan yang paling sering: menjawab 60 baut.** Baut muncul di dua tingkat, dan yang di dalam rangka mudah terlewat.

**Ini kebutuhan kotor.** Stok rangka yang sudah jadi akan mengurangi besi dan sebagian bautnya. Pengurangan itu harus dilakukan **di setiap tingkat**, bukan di akhir.`
    },
    {
      petunjuk: 'Ukuran pesan 1 berarti memesan tepat sebanyak yang kurang. Bandingkan sisa stok dan banyaknya pemesanan.',
      bahasa: 'python',
      kode: `from math import ceil
BUTUH = {5: 40, 6: 90, 7: 80}; STOK = 30                             # kebutuhan rangka dari meja dan kursi di halaman ini
def coba(lot):
    stok, pesan, sisa = STOK, {}, []
    for t in range(1, 10):
        stok -= BUTUH.get(t, 0)
        if stok < 0: n = ceil(-stok / lot) * lot; stok += n; pesan[t - 1] = n
        sisa.append(stok)
    return pesan, stok, sum(sisa) / 9
print("lot   dipesan (minggu: jumlah)            sisa akhir   rata-rata stok"); [print(f"{lot:>3}   {str(p):<36} {s:>9} {r:>13.1f}") for lot in (1, 25, 100, 200) for p, s, r in [coba(lot)]]`,
      keluaran: `lot   dipesan (minggu: jumlah)            sisa akhir   rata-rata stok
  1   {4: 10, 5: 90, 6: 80}                        0          13.3
 25   {4: 25, 5: 75, 6: 100}                      20          21.7
100   {4: 100, 6: 100}                            20          30.0
200   {4: 200}                                    20          52.2`,
      catatan: `**Dengan ukuran 1, stok sisanya nol,** dan tetap memesan tiga kali karena ada tiga minggu yang membutuhkannya.

**Ukuran 25 juga tiga kali memesan,** jadi di sini lot-nya hanya menambah sisa tanpa mengurangi pemesanan. Lot baru menguntungkan kalau cukup besar untuk **melewatkan** satu minggu, seperti 100 dan 200.

**Akibat ke bawah:** pesanan rangka yang pas membuat kebutuhan besi juga pas, sehingga goyangan dari pembulatan hilang.

**Kenapa tidak selalu 1?** Pemasok sering menjual per ikat, dan setiap pemesanan punya ongkos kirim.`
    },
    {
      petunjuk: 'Barang yang sudah di jalan ditambahkan ke stok pada minggu kedatangannya, sebelum menghitung yang kurang.',
      bahasa: 'python',
      kode: `from math import ceil
def mrp(butuh, stok, tunggu, lot, datang={}):
    pesan, baris = {}, []
    for t in range(1, 10):
        stok += datang.get(t, 0) - butuh.get(t, 0)
        if stok < 0: n = ceil(-stok / lot) * lot; stok += n; pesan[t - tunggu] = n
        baris.append(stok)
    return pesan, baris
B = {5: 80, 6: 90, 7: 160}                                            # papan: 40 meja x 2, 90 kursi x 1, 80 meja x 2
for nama, d in (("tanpa kiriman di jalan", {}), ("100 papan tiba minggu 4", {4: 100}), ("100 papan tiba minggu 6", {6: 100})): p, s = mrp(B, 50, 2, 100, d); print(f"{nama:<24} pesan {p} | stok per minggu {s}")`,
      keluaran: `tanpa kiriman di jalan   pesan {3: 100, 4: 100, 5: 100} | stok per minggu [50, 50, 50, 50, 70, 80, 20, 20, 20]
100 papan tiba minggu 4  pesan {4: 100, 5: 100} | stok per minggu [50, 50, 50, 150, 70, 80, 20, 20, 20]
100 papan tiba minggu 6  pesan {3: 100, 5: 100} | stok per minggu [50, 50, 50, 50, 70, 80, 20, 20, 20]`,
      catatan: `**Satu pemesanan hilang,** yaitu yang paling awal. Minggu 5 dan sebagian minggu 6 sudah tertutup oleh 100 papan itu.

**Kalau lupa memasukkannya,** kamu memesan 100 papan lagi untuk kebutuhan yang sama. Ini kesalahan yang sangat biasa, karena barang di jalan tidak terlihat di gudang.

**Baris ketiga:** kiriman yang tiba minggu 6 datang terlambat untuk minggu 5. MRP yang baik akan menyarankan "minta pemasok memajukannya", bukan memesan yang baru.`
    },
    {
      petunjuk: 'Tulis apa saja yang dibutuhkan, berapa hari menyiapkannya, dan apa yang harus selesai sebelum itu. Lalu hitung mundur dari hari acara.',
      bahasa: 'python',
      kode: `from datetime import date, timedelta
ACARA = date(2027, 4, 17); BOM = {"acara": (0, ["ruang", "pemateri", "konsumsi", "peserta"]), "ruang": (14, ["surat izin"]), "surat izin": (7, ["proposal"]), "pemateri": (21, ["proposal"]), "konsumsi": (3, ["jumlah peserta"]), "jumlah peserta": (2, ["peserta"]), "peserta": (14, ["poster"]), "poster": (5, ["pemateri", "ruang"]), "proposal": (4, [])}
akhir = {}
def mundur(b, t):                                                     # t = kapan harus sudah selesai
    if b in akhir and akhir[b] <= t: return
    akhir[b] = t; [mundur(k, t - timedelta(BOM[b][0])) for k in BOM[b][1]]
mundur("acara", ACARA)
for b, t in sorted(akhir.items(), key=lambda x: x[1] - timedelta(BOM[x[0]][0])): print(f"mulai {t - timedelta(BOM[b][0]):%d-%m}  selesai {t:%d-%m}  {b}")`,
      keluaran: `mulai 27-02  selesai 03-03  proposal
mulai 03-03  selesai 10-03  surat izin
mulai 03-03  selesai 24-03  pemateri
mulai 10-03  selesai 24-03  ruang
mulai 24-03  selesai 29-03  poster
mulai 29-03  selesai 12-04  peserta
mulai 12-04  selesai 14-04  jumlah peserta
mulai 14-04  selesai 17-04  konsumsi
mulai 17-04  selesai 17-04  acara`,
      catatan: `**Yang paling dulu adalah proposal,** tujuh minggu sebelum acara. Bukan karena lama dikerjakan, tetapi karena semuanya menunggunya.

**Pemateri lebih mendesak daripada konsumsi,** walaupun konsumsi lebih sering dibicarakan di rapat. Poster butuh nama pemateri, dan pendaftaran butuh poster.

**Bedanya dengan pabrik:** di acara, sebagian besar "komponen" adalah **jawaban orang**. Waktu tunggunya tidak pasti, jadi beri cadangan dan siapkan pemateri kedua.`
    }
  ]
});

TOPICS.push({
  id: 'erp-kapasitas',
  judul: 'Kapasitas, Leher Botol & Penjadwalan',
  kategori: 'erp',
  tag: ['penjadwalan produksi', 'kapasitas', 'leher botol', 'aturan johnson', 'teori kendala', 'utilisasi', 'manufaktur'],
  ringkas: 'Mesin yang paling penuh menentukan hasil seluruh pabrik; topik ini menemukannya, memilih produk yang dibuat, dan mengurutkan pekerjaannya.',

  fungsi: `**Mendapat hasil sebanyak mungkin dari mesin dan orang yang ada, dengan memperhatikan tempat yang benar-benar membatasi.**

Terpakai di:

- **Lantai produksi** — urutan pekerjaan di mesin
- **Percetakan dan laundry** — cuci, kering, setrika
- **Tim perangkat lunak** — satu-satunya peninjau kode
- **Rumah sakit** — ruang operasi, bukan jumlah dokter`,

  feynman: {
    inti: `Satu rumah, satu kamar mandi, lima orang yang harus berangkat pukul tujuh. Membeli kompor kedua tidak membuat siapa pun berangkat lebih cepat. Yang membatasi adalah **kamar mandinya**.

Jadi semua keputusan pagi itu berputar di sana. Siapa mandi duluan? Yang bajunya masih harus disetrika lama, supaya setrikanya jalan sementara yang lain mandi. Dan jangan biarkan kamar mandi kosong satu menit pun.

Pabrik juga begitu. Ada satu mesin yang paling penuh. Satu jam yang hilang di sana hilang untuk seluruh pabrik. Satu jam yang dihemat di tempat lain tidak menghasilkan apa-apa.`,
    istilah: [
      { awam: 'tempat yang paling membatasi', teknis: 'leher botol (bottleneck)' },
      { awam: 'waktu dari pekerjaan pertama sampai terakhir', teknis: 'makespan' },
      { awam: 'porsi waktu mesin terpakai', teknis: 'utilisasi' },
      { awam: 'urutan terbaik untuk dua mesin berurutan', teknis: 'aturan Johnson' },
      { awam: 'perbaiki yang paling membatasi, lalu ulangi', teknis: 'teori kendala' }
    ],
    uji: [
      'Kenapa mempercepat mesin yang bukan leher botol tidak menambah hasil?',
      'Kenapa produk dengan laba terbesar per buah belum tentu diutamakan?',
      'Kenapa mesin yang dipakai 99% justru membuat semua terlambat?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung beban, menemukan leher botol, memilih campuran produk, dan mengurutkan pekerjaan.',
    alat: ['Waktu proses per produk dan mesin', 'Python'],
    langkah: [
      { judul: 'Hitung beban setiap mesin',
        isi: `Jumlah pesanan × waktu, dibandingkan dengan jam tersedia.` },
      { judul: 'Tandai yang di atas 100%',
        isi: `Di sanalah keputusannya.` },
      { judul: 'Pilih produk menurut laba per jam di sana',
        isi: `Bukan per buah.` },
      { judul: 'Urutkan pekerjaannya',
        isi: `Tentukan dulu mau mengejar apa: cepat habis, cepat rata-rata, atau tepat janji.` },
      { judul: 'Sisakan kelonggaran',
        isi: `Beban 100% di atas kertas berarti antrean tanpa ujung.` }
    ],
    cek: [
      'Leher botol diketahui dan disebut namanya',
      'Leher botol tidak pernah menunggu bahan',
      'Aturan urutan sesuai tujuannya',
      'Beban yang direncanakan di bawah 100%'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — potong 118%, jahit 108%, setrika 48%',

  konsep: `
**Lima langkah teori kendala**

Temukan pembatasnya. Manfaatkan sepenuhnya. Sesuaikan yang lain dengannya. Kalau masih kurang, tambah kapasitasnya. Lalu ulangi, karena pembatasnya sekarang mungkin pindah.

**Aturan urutan**

| Aturan | Mengejar |
|---|---|
| datang duluan | rasa adil |
| tersingkat dulu | rata-rata selesai paling cepat |
| batas waktu terdekat | keterlambatan terbesar sekecil mungkin |
| Johnson | selesai semua paling cepat, dua mesin |

Tidak ada yang terbaik untuk semua tujuan. Untuk satu mesin, "tersingkat dulu" terbukti memberi rata-rata terkecil.

**Aturan Johnson**

Pekerjaan yang lebih singkat di mesin pertama ditaruh di depan, mulai dari yang tersingkat. Sisanya di belakang, dimulai dari yang terlama di mesin kedua. Gagasannya: isi mesin kedua secepat mungkin, dan jangan biarkan ia menunggu di akhir. Untuk tiga mesin atau lebih, umumnya tidak ada cara cepat yang pasti terbaik; lihat topik NP-lengkap di Analisis Algoritma.

**Beban dan antrean**

Kalau kedatangan dan pengerjaan tidak teratur, lamanya menunggu naik seperti 1 / (1 − utilisasi). Dari 85% ke 95% bukan tambahan kecil. Karena itu mengejar "semua mesin selalu sibuk" menghasilkan tumpukan barang setengah jadi.

**Waktu ganti pekerjaan**

Kalau mengganti warna benang butuh 30 menit, kelompokkan pekerjaan sewarna. Tetapi lot besar membuat yang lain menunggu, jadi mempersingkat waktu ganti sering lebih berharga daripada mempercepat mesinnya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`depan = sorted((k for k, (x, y) in KERJA.items() if x <= y),
               key=lambda k: KERJA[k][0])
blkg = sorted((k for k, (x, y) in KERJA.items() if x > y),
              key=lambda k: -KERJA[k][1])
return depan + blkg`,
      penjelasan: `
**Bagian 1**: aturan Johnson selesai di jam 29, sama dengan yang terbaik dari 720 urutan. "Tersingkat dulu" baru selesai di jam 35, tetapi rata-rata pekerjaannya selesai paling awal (18,2). Keduanya benar untuk tujuan berbeda.

**Bagian 2**: mesin potong terbebani 118% dan jahit 108%. Mesin setrika hanya 48%; menambahnya tidak ada gunanya.

**Bagian 3**: celana labanya 70 per buah, kemeja 60. Tetapi di mesin potong, kemeja menghasilkan 300 per jam dan celana 233. Mendahulukan kemeja memberi 10.700, mendahulukan celana 9.600. Yang terbaik 10.840, sedikit lebih tinggi, karena mesin jahit ikut membatasi. Untuk dua pembatas, dibutuhkan pemrograman linear.

**Bagian 4**: pada 70% pekerjaan selesai rata-rata 3,3 kali lama pengerjaannya. Pada 95%, **22 kali**.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Kapasitas dan urutan kerja: mesin mana yang
# menentukan, dan siapa yang dikerjakan dulu?
# ============================================
import random
from itertools import permutations

KERJA = {"A": (4, 5), "B": (1, 6), "C": (9, 3), "D": (6, 7), "E": (3, 2),
         "F": (5, 1)}                      # jam di potong, jam di jahit


def jalan(urut):
    """Dua mesin berurutan; kembalikan waktu selesai tiap pekerjaan."""
    a = b = 0
    S = {}
    for k in urut:
        a += KERJA[k][0]
        b = max(a, b) + KERJA[k][1]
        S[k] = b
    return S


def johnson():
    depan = sorted((k for k, (x, y) in KERJA.items() if x <= y),
                   key=lambda k: KERJA[k][0])
    blkg = sorted((k for k, (x, y) in KERJA.items() if x > y),
                  key=lambda k: -KERJA[k][1])
    return depan + blkg


print("1) Dua mesin, enam pekerjaan")
ATUR = [("datang duluan", list(KERJA)),
        ("tersingkat dulu", sorted(KERJA, key=lambda k: sum(KERJA[k]))),
        ("aturan Johnson", johnson())]
for n, u in ATUR:
    S = jalan(u)
    print(f"   {n:<16} {''.join(u)}: semua selesai jam"
          f" {max(S.values())}, rata-rata selesai {sum(S.values()) / 6:.1f}")
best = min(max(jalan(p).values()) for p in permutations(KERJA))
print("   terbaik dari 720 urutan:", best)

print("\n2) Beban lawan kapasitas (jam per minggu)")
RUTE = {"kemeja": {"potong": .2, "jahit": .5, "setrika": .1},
        "celana": {"potong": .3, "jahit": .4, "setrika": .1}}
KAP = {"potong": 40, "jahit": 80, "setrika": 40}
PESAN = {"kemeja": 100, "celana": 90}
beban = {m: sum(PESAN[p] * RUTE[p][m] for p in PESAN) for m in KAP}
for m, b in beban.items():
    print(f"   {m:<8} {b:5.0f} / {KAP[m]} = {b / KAP[m]:.0%}")
print("   menambah mesin setrika tidak menambah keluaran;"
      f" batasnya {max(beban, key=lambda m: beban[m] / KAP[m])}")

print("\n3) Laba per produk atau laba per jam di mesin yang sempit?")
LABA = {"kemeja": 60, "celana": 70}
MAKS = {"kemeja": 120, "celana": 120}


def isi(urut):
    sisa, L, n = dict(KAP), 0, {}
    for p in urut:
        n[p] = min(MAKS[p], int(min(sisa[m] / RUTE[p][m] + 1e-9
                                    for m in KAP)))
        for m in KAP:
            sisa[m] -= n[p] * RUTE[p][m]
        L += n[p] * LABA[p]
    return n, L


print("   laba per buah      :", LABA)
print("   laba per jam potong:",
      {p: round(LABA[p] / RUTE[p]["potong"]) for p in LABA})
print("   celana dulu        :", isi(["celana", "kemeja"]))
print("   kemeja dulu        :", isi(["kemeja", "celana"]))
print("   terbaik dari semua kombinasi:", max(
    60 * k + 70 * c for k in range(121) for c in range(121)
    if all(k * RUTE["kemeja"][m] + c * RUTE["celana"][m] <= KAP[m] + 1e-9
           for m in KAP)))

print("\n4) Terlalu penuh berarti menunggu")
r = random.Random(1)
for u in (.7, .85, .95, .99):
    t = bebas = tunggu = 0
    n = 100000
    for _ in range(n):
        t += r.expovariate(u)
        bebas = max(t, bebas) + r.expovariate(1)
        tunggu += bebas - t
    print(f"   terpakai {u:.0%}: rata-rata selesai {tunggu / n:5.1f} kali"
          " lama pengerjaannya")`
  },

  output: `1) Dua mesin, enam pekerjaan
   datang duluan    ABCDEF: semua selesai jam 30, rata-rata selesai 21.3
   tersingkat dulu  EFBACD: semua selesai jam 35, rata-rata selesai 18.2
   aturan Johnson   BADCEF: semua selesai jam 29, rata-rata selesai 19.2
   terbaik dari 720 urutan: 29

2) Beban lawan kapasitas (jam per minggu)
   potong      47 / 40 = 118%
   jahit       86 / 80 = 108%
   setrika     19 / 40 = 48%
   menambah mesin setrika tidak menambah keluaran; batasnya potong

3) Laba per produk atau laba per jam di mesin yang sempit?
   laba per buah      : {'kemeja': 60, 'celana': 70}
   laba per jam potong: {'kemeja': 300, 'celana': 233}
   celana dulu        : ({'celana': 120, 'kemeja': 20}, 9600)
   kemeja dulu        : ({'kemeja': 120, 'celana': 50}, 10700)
   terbaik dari semua kombinasi: 10840

4) Terlalu penuh berarti menunggu
   terpakai 70%: rata-rata selesai   3.3 kali lama pengerjaannya
   terpakai 85%: rata-rata selesai   6.7 kali lama pengerjaannya
   terpakai 95%: rata-rata selesai  22.1 kali lama pengerjaannya
   terpakai 99%: rata-rata selesai  89.2 kali lama pengerjaannya`,

  proyek: [
    {
      nama: 'Status cucian menunjukkan di mana ia menumpuk (proyek Manajemen Proyek Informatika)',
      isi: `Setiap pesanan di aplikasi laundry kelompokku melewati urutan tetap: diterima, dicuci, dijemur, disetrika, siap diambil, selesai. Status hanya boleh maju, dan setiap perubahan dicatat dengan waktunya.

Itu berarti aplikasinya sudah mengumpulkan data untuk menemukan leher botol, walaupun kami tidak merancangnya untuk itu. Yang dibutuhkan hanya selisih waktu antara dua status:

| Dari | Ke | Yang diukur |
|---|---|---|
| diterima | dicuci | antre mesin cuci |
| dicuci | dijemur | mencuci |
| dijemur | disetrika | mengering, ditambah antre setrika |
| disetrika | siap diambil | menyetrika |

Tahap dengan waktu terpanjang dan paling berubah-ubah adalah calon leher botolnya. Tebakanku jemuran di musim hujan, tetapi itu **tebakan**; aku tidak punya data usahanya.

Ada satu catatan. Kasir boleh melompati status, misalnya dari diterima langsung ke disetrika, dan kasir yang sibuk mungkin memperbarui semuanya sekaligus di sore hari. Kalau begitu, waktunya mencerminkan kebiasaan mengetik, bukan proses mencuci. Sebelum menyimpulkan apa pun, periksa dulu berapa banyak perubahan status yang terjadi dalam menit yang sama.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membuat semua mesin selalu sibuk.',
      kenapa: 'Barang setengah jadi menumpuk di depan leher botol.',
      benar: 'Atur laju menurut leher botolnya.'
    },
    {
      salah: 'Memilih produk menurut laba per buah.',
      kenapa: 'Produk itu mungkin memakan waktu langka.',
      benar: 'Hitung laba per jam di leher botol.'
    },
    {
      salah: 'Memakai satu aturan urutan untuk semua.',
      kenapa: 'Setiap aturan mengejar hal berbeda.',
      benar: 'Tentukan tujuannya dulu.'
    },
    {
      salah: 'Merencanakan beban 100%.',
      kenapa: 'Gangguan kecil membuat antrean tidak pernah habis.',
      benar: 'Sisakan kelonggaran.'
    }
  ],

  analogi: `Bayangkan **rombongan pendaki di jalan setapak**.

Rombongan tiba secepat orang paling lambat, tidak lebih. Pemimpin yang menyuruh pelari di depan berlari hanya memperpanjang barisan. Pemimpin yang baik menaruh orang paling lambat **di depan**, lalu memindahkan isi ranselnya ke orang lain. Kecepatan seluruh rombongan naik, dan tidak ada yang tertinggal di belakang.`,

  latihan: [
    'Terapkan aturan Johnson dengan tangan untuk tiga pekerjaan: (3, 6), (5, 2), (1, 2).',
    'Tambahkan 10 jam lembur di mesin potong. Mesin mana yang sekarang membatasi?',
    'Tambahkan waktu ganti 1 jam setiap kali jenis pekerjaan berubah. Apakah urutan terbaiknya sama?',
    'Siapa atau apa leher botol di kelompok tugasmu semester ini?'
  ],
  kunci: [
    {
      petunjuk: 'Pisahkan dulu: yang mesin pertamanya lebih singkat (atau sama) ke depan, sisanya ke belakang.',
      jawab: `Pekerjaan P(3, 6), Q(5, 2), R(1, 2).

1. **Depan** (pertama ≤ kedua): P (3 ≤ 6) dan R (1 ≤ 2). Urutkan dari mesin pertama yang tersingkat: R, P
2. **Belakang** (pertama > kedua): Q (5 > 2)
3. Urutannya: **R, P, Q**

| | Mesin 1 | Mesin 2 |
|---|---|---|
| R | 0–1 | 1–3 |
| P | 1–4 | 4–10 |
| Q | 4–9 | 10–12 |

Semua selesai pada jam **12**.`,
      bahasa: 'python',
      kode: `from itertools import permutations
K = {"P": (3, 6), "Q": (5, 2), "R": (1, 2)}
def jalan(u):
    a = b = 0
    for k in u: a += K[k][0]; b = max(a, b) + K[k][1]
    return b
for u in sorted(permutations(K), key=jalan): print("".join(u), jalan(u))`,
      keluaran: `RPQ 12
PQR 13
PRQ 13
QRP 15
RQP 15
QPR 16`,
      catatan: `**Tidak bisa lebih cepat dari 12.** Mesin kedua butuh 6 + 2 + 2 = 10 jam, dan ia tidak bisa mulai sebelum jam 1. Batas bawahnya 11, dan sisa satu jamnya terjadi karena mesin kedua menunggu P.

**Urutan terburuk memboroskan beberapa jam** dengan mesin, orang, dan pekerjaan yang persis sama.`
    },
    {
      petunjuk: 'Hitung ulang beban dibagi kapasitas untuk setiap mesin setelah potong menjadi 50 jam.',
      bahasa: 'python',
      kode: `RUTE = {"kemeja": {"potong": .2, "jahit": .5, "setrika": .1}, "celana": {"potong": .3, "jahit": .4, "setrika": .1}}; LABA = {"kemeja": 60, "celana": 70}; PESAN = {"kemeja": 100, "celana": 90}
def lihat(nama, KAP):
    b = {m: sum(PESAN[p] * RUTE[p][m] for p in PESAN) / KAP[m] for m in KAP}; best = max((60 * k + 70 * c, k, c) for k in range(121) for c in range(121) if all(k * RUTE["kemeja"][m] + c * RUTE["celana"][m] <= KAP[m] + 1e-9 for m in KAP))
    print(f"{nama:<22}", {m: f"{v:.0%}" for m, v in b.items()}, "| tersempit:", max(b, key=b.get), "| laba terbaik", best[0], f"(kemeja {best[1]}, celana {best[2]})"); return best[0]
a = lihat("sekarang", {"potong": 40, "jahit": 80, "setrika": 40}); b = lihat("lembur potong +10", {"potong": 50, "jahit": 80, "setrika": 40}); lihat("potong +10, jahit +10", {"potong": 50, "jahit": 90, "setrika": 40}); lihat("potong +20", {"potong": 60, "jahit": 80, "setrika": 40}); print(f"nilai lembur 10 jam: {b - a}, atau {(b - a) / 10:.0f} per jam")`,
      keluaran: `sekarang               {'potong': '118%', 'jahit': '108%', 'setrika': '48%'} | tersempit: potong | laba terbaik 10840 (kemeja 113, celana 58)
lembur potong +10      {'potong': '94%', 'jahit': '108%', 'setrika': '48%'} | tersempit: jahit | laba terbaik 12240 (kemeja 64, celana 120)
potong +10, jahit +10  {'potong': '94%', 'jahit': '96%', 'setrika': '48%'} | tersempit: jahit | laba terbaik 13000 (kemeja 100, celana 100)
potong +20             {'potong': '78%', 'jahit': '108%', 'setrika': '48%'} | tersempit: jahit | laba terbaik 12240 (kemeja 64, celana 120)
nilai lembur 10 jam: 1400, atau 140 per jam`,
      catatan: `**Sekarang jahit yang membatasi.** Itulah yang dimaksud "pembatasnya pindah" di langkah kelima teori kendala.

**Bandingkan nilai lemburnya dengan biayanya.** Kalau satu jam lembur lebih murah dari angka di baris terakhir, lakukan. Kalau tidak, jangan.

**Lembur 20 jam di potong tidak menambah apa-apa lagi,** karena jahit sudah penuh. Uang yang dihabiskan di mesin yang bukan pembatas hilang begitu saja.`
    },
    {
      petunjuk: 'Beri setiap pekerjaan sebuah jenis, misalnya warna. Lalu coba semua 720 urutan dengan waktu gantinya.',
      bahasa: 'python',
      kode: `from itertools import permutations
K = {"A": (4, 5, "putih"), "B": (1, 6, "hitam"), "C": (9, 3, "putih"), "D": (6, 7, "hitam"), "E": (3, 2, "putih"), "F": (5, 1, "hitam")}
def jalan(u, ganti):
    a = b = 0; w = None
    for k in u: a += K[k][0] + (ganti if w and w != K[k][2] else 0); b = max(a, b) + K[k][1]; w = K[k][2]
    return b
pindah = lambda u: sum(K[p][2] != K[q][2] for p, q in zip(u, u[1:]))
for g in (0, 1, 3): u = min(permutations(K), key=lambda u: (jalan(u, g), pindah(u))); j = "BADCEF"; print(f"waktu ganti {g} jam: Johnson {j} selesai jam {jalan(j, g)} ({pindah(j)} kali ganti) | terbaik {''.join(u)} jam {jalan(u, g)} ({pindah(u)} kali ganti)")`,
      keluaran: `waktu ganti 0 jam: Johnson BADCEF selesai jam 29 (4 kali ganti) | terbaik BDACEF jam 29 (2 kali ganti)
waktu ganti 1 jam: Johnson BADCEF selesai jam 33 (4 kali ganti) | terbaik BDFACE jam 31 (1 kali ganti)
waktu ganti 3 jam: Johnson BADCEF selesai jam 41 (4 kali ganti) | terbaik BDFACE jam 33 (1 kali ganti)`,
      catatan: `**Tidak lagi sama.** Aturan Johnson tidak tahu apa-apa tentang waktu ganti, jadi ia dengan senang hati berpindah warna bolak-balik.

**Semakin mahal gantinya, semakin urutan terbaiknya mengelompokkan yang sewarna,** walaupun itu membuat mesin kedua sesekali menunggu.

**Kabar buruknya:** dengan waktu ganti, tidak ada aturan sederhana yang pasti terbaik. Untuk enam pekerjaan, semua 720 urutan bisa dicoba. Untuk dua puluh, pakai pendekatan.

**Pilihan yang sering lebih baik:** perpendek waktu gantinya. Kalau dari 1 jam menjadi 5 menit, masalahnya hampir hilang.`
    },
    {
      petunjuk: 'Cari tempat pekerjaan **menumpuk menunggu**, bukan orang yang paling sibuk.',
      jawab: `**Contoh:** kelompok empat orang. Tiga orang menulis bab masing-masing, satu orang yang bisa memakai aplikasi desainnya menyatukan semuanya.

| Tanda | Yang terlihat |
|---|---|
| Menumpuk di mana? | tiga bab sudah selesai hari Rabu, menunggu digabung |
| Siapa menganggur setelahnya? | tiga penulis, sampai hari Minggu |
| Kapan paniknya? | selalu di malam terakhir |

**Leher botolnya adalah penggabungan,** bukan penulisan.

**Memakai lima langkah teori kendala:**

1. **Temukan:** penggabungan
2. **Manfaatkan sepenuhnya:** jangan beri orang itu tugas menulis juga
3. **Sesuaikan yang lain:** semua penulis memakai templat yang sama, supaya menggabungnya cepat
4. **Tambah kapasitasnya:** ajari satu orang lagi
5. **Ulangi:** sekarang mungkin yang lambat adalah memeriksa isinya

**Bab yang selesai lebih cepat tidak menolong** selama penggabungannya tetap satu orang. Itulah kenapa "ayo kita semua bekerja lebih keras" sering tidak mengubah apa pun.

**Jangan jadikan ini cara menyalahkan orang.** Leher botol adalah **tempat**, dan biasanya diisi oleh orang yang paling bisa diandalkan.`
    }
  ]
});

TOPICS.push({
  id: 'erp-hak-akses',
  judul: 'Peran, Pemisahan Tugas & Jejak Perubahan',
  kategori: 'erp',
  tag: ['hak akses', 'segregation of duties', 'RBAC', 'otorisasi', 'audit trail', 'peran ERP', 'kendali internal'],
  ringkas: 'Dua hak yang masing-masing wajar bisa berbahaya kalau dipegang satu orang; topik ini mencari kombinasinya sebelum diberikan.',

  fungsi: `**Memberi orang akses secukupnya untuk bekerja, tanpa memberi satu orang kunci untuk seluruh urusan uang.**

Terpakai di:

- **Pengaturan peran di ERP** — ratusan hak, puluhan peran
- **Aplikasi kasir** — siapa boleh menghapus transaksi?
- **Organisasi mahasiswa** — ketua, bendahara, dan yang menandatangani
- **Audit tahunan** — bukti bahwa kendalinya ada dan jalan`,

  feynman: {
    inti: `Di kotak amal masjid sering ada dua gembok dengan dua kunci yang dipegang dua orang. Bukan karena salah satunya dicurigai. Justru supaya **tidak ada yang perlu dicurigai**.

Di komputer, gemboknya tidak kelihatan. Seseorang diberi hak membuat pemasok baru. Wajar. Setahun kemudian ia pindah ke keuangan dan diberi hak membayar. Wajar juga. Tetapi sekarang ia bisa membuat pemasok palsu dan membayarnya sendiri, dan tidak ada yang sadar.

Setiap hak itu masuk akal. **Pasangannya** yang tidak.`,
    istilah: [
      { awam: 'hak diberikan lewat jabatan, bukan per orang', teknis: 'role-based access control (RBAC)' },
      { awam: 'tugas yang tidak boleh dipegang satu orang', teknis: 'segregation of duties (SoD)' },
      { awam: 'hak secukupnya untuk bekerja', teknis: 'least privilege' },
      { awam: 'hak menumpuk karena pindah bagian', teknis: 'privilege creep' },
      { awam: 'catatan siapa mengubah apa dan kapan', teknis: 'audit trail' }
    ],
    uji: [
      'Kenapa memeriksa setiap hak satu per satu tidak menemukan masalahnya?',
      'Apa yang dilakukan usaha kecil yang orangnya hanya dua?',
      'Kenapa jejak perubahan tidak boleh bisa diubah oleh administrator?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun matriks bentrok, memeriksa permintaan peran, dan membaca jejak untuk pelanggaran.',
    alat: ['Daftar hak per peran', 'Python atau SQL', 'Catatan perubahan'],
    langkah: [
      { judul: 'Daftar tindakan yang menyentuh uang atau barang',
        isi: `Biasanya belasan, bukan ratusan.` },
      { judul: 'Tentukan pasangan yang berbahaya',
        isi: `Tulis akibatnya: "bisa membayar pemasok fiktif".` },
      { judul: 'Periksa peran, lalu orangnya',
        isi: `Peran bisa sudah bermasalah sendirian.` },
      { judul: 'Periksa saat peran diminta',
        isi: `Lebih mudah menolak daripada mencabut.` },
      { judul: 'Kalau terpaksa, tambahkan pengawasan',
        isi: `Orang ketiga meninjau catatannya setiap minggu.` }
    ],
    cek: [
      'Pasangan yang bentrok tertulis dengan alasannya',
      'Hak lama dicabut saat orang pindah',
      'Tidak ada akun bersama',
      'Jejaknya tidak bisa dihapus pengguna biasa'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — enam orang, empat di antaranya memegang dua kunci',

  konsep: `
**Empat tugas yang dipisahkan**

Untuk setiap urusan berharga: yang **menyetujui**, yang **memegang** barang atau uangnya, yang **mencatat**, dan yang **mencocokkan**. Idealnya empat orang; paling sedikit, yang memegang bukan yang mencatat.

**Peran**

Hak diberikan ke peran, dan peran ke orang. Jebakannya, peran bertambah terus: "kasir", "kasir sore", "kasir boleh diskon". Kalau jumlah peran mendekati jumlah orang, manfaatnya hilang.

**Bentuk pembatasan yang lebih halus**

- **Menurut data** — hanya cabang sendiri
- **Menurut jumlah** — setuju sampai Rp5 juta, di atasnya atasan
- **Menurut dokumen** — boleh menyetujui, kecuali buatan sendiri

Yang terakhir sering lebih praktis daripada memisahkan peran sepenuhnya.

**Usaha kecil**

| Tidak bisa | Penggantinya |
|---|---|
| memisahkan kasir dan pencatat | pemilik mencocokkan kas setiap malam |
| dua orang menyetujui | pemberitahuan otomatis ke pemilik |
| auditor internal | laporan pembatalan dan diskon mingguan |

**Jejak perubahan**

Siapa, kapan, apa, nilai lama, nilai baru. Disimpan di tempat yang tidak bisa diubah pelakunya. Contoh di bawah menunjukkan gunanya: rekening pemasok diubah, dibayar, lalu dikembalikan. Kalau hanya melihat keadaan akhirnya, tidak ada yang aneh.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for b, bahaya in BENTROK.items():
    if b <= h:                       # kedua hak ada pada satu orang
        H.setdefault(o, []).append(bahaya)`,
      penjelasan: `
**Bagian 1**: empat dari enam orang bermasalah. Dua di antaranya karena perannya sendiri: "gudang" bisa menerima barang **dan** mengubah stok, dan "admin" bisa hampir semuanya.

**Bagian 2**: dari sepuluh kombinasi dua peran, hanya satu yang aman. Itu tanda perannya perlu dirancang ulang, bukan orangnya yang salah.

**Bagian 3**: permintaan ani ditolak sebelum menimbulkan masalah.

**Bagian 4**: orang yang pindah bagian dua kali tanpa haknya dicabut memegang enam hak dan tiga bentrokan.

**Bagian 5**: eka mengubah rekening pemasok pukul 09:01, membayar 09:04, dan mengubahnya lagi 09:06. Bima memesan dan menyetujui dalam satu menit. Haknya memungkinkan, dan jejaknya menunjukkan bahwa itu **terjadi**.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Hak akses di ERP: peran, tugas yang tidak
# boleh digabung, dan jejak perubahan.
# ============================================
from itertools import combinations

PERAN = {
    "pembelian": {"buat pemasok", "buat pesanan"},
    "gudang": {"terima barang", "ubah stok"},
    "keuangan": {"catat faktur", "bayar"},
    "penyelia": {"setujui pesanan"},
    "admin": {"buat pemasok", "ubah rekening", "bayar", "atur pengguna"}}
BENTROK = {
    frozenset({"buat pemasok", "bayar"}): "membayar pemasok fiktif",
    frozenset({"buat pesanan", "setujui pesanan"}): "menyetujui diri sendiri",
    frozenset({"terima barang", "bayar"}): "membayar barang yang tak datang",
    frozenset({"terima barang", "ubah stok"}): "menutupi barang hilang",
    frozenset({"ubah rekening", "bayar"}): "membelokkan pembayaran"}
ORANG = {"ani": ["pembelian"], "bima": ["pembelian", "penyelia"],
         "cici": ["gudang"], "dodi": ["keuangan"], "eka": ["admin"],
         "fani": ["keuangan", "gudang"]}


def hak(o, orang=ORANG):
    return set().union(*(PERAN[p] for p in orang[o]))


def periksa(orang=ORANG):
    H = {}
    for o in orang:
        h = hak(o, orang)
        for b, bahaya in BENTROK.items():
            if b <= h:
                H.setdefault(o, []).append(bahaya)
    return H


print("1) Siapa memegang dua kunci sekaligus?")
for o, b in periksa().items():
    print(f"   {o:<5} {'+'.join(ORANG[o]):<20} {'; '.join(b)}")
print("   peran yang sudah bermasalah sendirian:",
      [p for p, h in PERAN.items() if any(b <= h for b in BENTROK)])

print("\n2) Kombinasi peran yang aman")
aman = [(a, b) for a, b in combinations(PERAN, 2)
        if not any(x <= PERAN[a] | PERAN[b] for x in BENTROK)]
print("  ", aman or "tidak ada")

print("\n3) Meminta peran baru: diperiksa sebelum diberi")


def minta(o, p):
    baru = {**ORANG, o: ORANG[o] + [p]}
    t = [b for b in periksa(baru).get(o, []) if b not in
         periksa().get(o, [])]
    return "diberikan" if not t else f"ditolak ({'; '.join(t)})"


print("   ani minta penyelia :", minta("ani", "penyelia"))
print("   cici minta penyelia:", minta("cici", "penyelia"))

print("\n4) Hak yang menumpuk saat pindah bagian")
riwayat = ["gudang", "pembelian", "keuangan"]
punya = []
for p in riwayat:
    punya.append(p)
    n = periksa({"gani": punya}).get("gani", [])
    print(f"   {p:<10} hak {len(hak('gani', {'gani': punya}))},"
          f" bentrok {len(n)}")

print("\n5) Yang boleh dan yang benar-benar terjadi")
LOG = [("eka", "ubah rekening", "V7", "09:01"),
       ("eka", "bayar", "V7", "09:04"), ("dodi", "bayar", "V2", "10:00"),
       ("eka", "ubah rekening", "V7", "09:06"),
       ("ani", "buat pesanan", "P1", "11:00"),
       ("bima", "setujui pesanan", "P1", "11:20"),
       ("bima", "buat pesanan", "P2", "13:00"),
       ("bima", "setujui pesanan", "P2", "13:01")]
for (o, a, x, t), (o2, b, y, t2) in combinations(LOG, 2):
    if o == o2 and x == y and frozenset({a, b}) in BENTROK:
        print(f"   {o} pada {x}: {a} ({t}) dan {b} ({t2})")`
  },

  output: `1) Siapa memegang dua kunci sekaligus?
   bima  pembelian+penyelia   menyetujui diri sendiri
   cici  gudang               menutupi barang hilang
   eka   admin                membayar pemasok fiktif; membelokkan pembayaran
   fani  keuangan+gudang      membayar barang yang tak datang; menutupi barang hilang
   peran yang sudah bermasalah sendirian: ['gudang', 'admin']

2) Kombinasi peran yang aman
   [('keuangan', 'penyelia')]

3) Meminta peran baru: diperiksa sebelum diberi
   ani minta penyelia : ditolak (menyetujui diri sendiri)
   cici minta penyelia: diberikan

4) Hak yang menumpuk saat pindah bagian
   gudang     hak 2, bentrok 1
   pembelian  hak 4, bentrok 1
   keuangan   hak 6, bentrok 3

5) Yang boleh dan yang benar-benar terjadi
   eka pada V7: ubah rekening (09:01) dan bayar (09:04)
   eka pada V7: bayar (09:04) dan ubah rekening (09:06)
   bima pada P2: buat pesanan (13:00) dan setujui pesanan (13:01)`,

  proyek: [
    {
      nama: 'Apa saja yang bisa dilakukan kasir? (proyek Manajemen Proyek Informatika)',
      isi: `Aplikasi laundry kelompokku punya tiga peran: admin, kasir, dan pelanggan. Pembatasannya dipasang di rute, dan itu cara yang benar. Untuk catatan ini kudaftar apa saja yang boleh dilakukan kasir:

| Tindakan | Kasir | Bahaya kalau digabung |
|---|---|---|
| membuat transaksi | ya | — |
| menerima pembayaran | ya | uang diterima, berat ditulis lebih kecil |
| mengubah harga layanan | **ya** | turunkan sebentar, lalu kembalikan |
| menghapus pelanggan | **ya** | transaksinya ikut terhapus |
| melihat laporan pendapatan | tidak | — |

Dua baris pertama wajar untuk outlet kecil. Baris keempat yang mengejutkanku. Basis datanya diatur supaya pesanan ikut terhapus kalau pelanggannya dihapus, lalu tagihan dan pembayarannya juga. Artinya kasir bisa menerima uang, lalu menghapus pelanggannya, dan **catatan uangnya hilang** dari laporan. Laporannya sendiri tidak bisa ia lihat, jadi pemilik hanya melihat angka yang lebih kecil tanpa sebab. Ini hasil membaca kode; akibat penghapusannya kuuji di topik Jurnal & Buku Besar pada Pengantar Akuntansi.

Perbaikan yang kusarankan, dari yang paling penting: larang penghapusan pelanggan yang punya transaksi (layanan sudah dilindungi dengan cara itu), pindahkan perubahan harga ke admin, dan catat siapa yang mengubah harga beserta nilai lamanya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memberi hak admin supaya cepat.',
      kenapa: 'Semua pemisahan tugas langsung batal.',
      benar: 'Beri peran sementara yang berakhir sendiri.'
    },
    {
      salah: 'Memakai satu akun kasir untuk semua giliran.',
      kenapa: 'Jejaknya tidak menunjuk siapa pun.',
      benar: 'Satu orang, satu akun.'
    },
    {
      salah: 'Menambah hak saat orang pindah tanpa mencabut yang lama.',
      kenapa: 'Haknya menumpuk menjadi berbahaya.',
      benar: 'Ganti perannya, jangan ditambah.'
    },
    {
      salah: 'Menyembunyikan tombol tanpa memeriksa di server.',
      kenapa: 'Permintaannya tetap bisa dikirim.',
      benar: 'Periksa hak di setiap permintaan.'
    }
  ],

  analogi: `Bayangkan **brankas yang butuh dua orang**.

Satu memegang kunci, satu menghafal kombinasinya. Masing-masing bebas datang kapan saja, dan masing-masing tidak bisa apa-apa sendirian. Kalau suatu hari pemegang kunci "sementara" diberi kombinasinya karena temannya cuti, brankasnya masih tampak sama dari luar. Yang berubah hanya **satu kalimat yang diucapkan**, dan biasanya tidak ada yang mencatatnya.`,

  latihan: [
    'Pecah peran "gudang" supaya tidak bermasalah. Siapa yang mengubah stok?',
    'Tambahkan aturan "tidak boleh menyetujui buatan sendiri". Apakah bima masih melanggar?',
    'Buat matriks bentrok untuk bendahara dan panitia acara.',
    'Periksa aplikasimu: tindakan apa yang bisa menghapus jejak uang?'
  ],
  kunci: [
    {
      petunjuk: 'Yang memegang barang tidak boleh sendirian mengubah catatannya. Jadi "ubah stok" harus pindah ke orang lain.',
      bahasa: 'python',
      kode: `from itertools import combinations
BENTROK = {frozenset({"buat pemasok", "bayar"}): "pemasok fiktif", frozenset({"buat pesanan", "setujui pesanan"}): "menyetujui diri sendiri", frozenset({"terima barang", "bayar"}): "membayar barang yang tak datang", frozenset({"terima barang", "ubah stok"}): "menutupi barang hilang", frozenset({"ubah rekening", "bayar"}): "membelokkan pembayaran"}
PERAN = {"pembelian": {"buat pemasok", "buat pesanan"}, "penerima barang": {"terima barang", "usul koreksi stok"}, "pengendali stok": {"ubah stok", "hitung ulang"}, "keuangan": {"catat faktur", "bayar"}, "penyelia": {"setujui pesanan"}}
print("peran yang bermasalah sendirian:", [p for p, h in PERAN.items() if any(b <= h for b in BENTROK)] or "tidak ada")
for a, b in combinations(PERAN, 2): s = [v for k, v in BENTROK.items() if k <= PERAN[a] | PERAN[b]]; s and print(f"jangan digabung: {a} + {b} ({', '.join(s)})")`,
      keluaran: `peran yang bermasalah sendirian: tidak ada
jangan digabung: pembelian + keuangan (pemasok fiktif)
jangan digabung: pembelian + penyelia (menyetujui diri sendiri)
jangan digabung: penerima barang + pengendali stok (menutupi barang hilang)
jangan digabung: penerima barang + keuangan (membayar barang yang tak datang)`,
      catatan: `**Yang mengubah stok adalah pengendali stok,** yang tidak memegang barangnya. Petugas gudang hanya bisa **mengusulkan**: "rak A3 kurang dua, sudah kucari".

**Alurnya:** usulan dari gudang → pengendali menghitung ulang sendiri → baru stoknya diubah, lengkap dengan alasan.

**Stok yang berubah karena penerimaan dan penjualan tidak perlu diubah tangan sama sekali.** Itu terjadi otomatis dari dokumennya. Yang dimaksud "ubah stok" di sini hanya koreksi.

**Kalau orangnya hanya satu,** biarkan ia mengoreksi, tetapi setiap koreksi dikirim ke pemilik pada hari yang sama.`
    },
    {
      petunjuk: 'Sekarang pemeriksaannya per dokumen, bukan per peran. Jalankan lagi catatan kejadian di halaman ini.',
      bahasa: 'python',
      kode: `LOG = [("ani", "buat pesanan", "P1", "11:00"), ("bima", "setujui pesanan", "P1", "11:20"), ("bima", "buat pesanan", "P2", "13:00"), ("bima", "setujui pesanan", "P2", "13:01"), ("ani", "setujui pesanan", "P2", "13:05"), ("bima", "ubah pesanan", "P3", "14:00"), ("ani", "buat pesanan", "P3", "13:50"), ("bima", "setujui pesanan", "P3", "14:10")]
HAK = {"ani": {"buat pesanan"}, "bima": {"buat pesanan", "ubah pesanan", "setujui pesanan"}}; menyentuh = {}
for siapa, apa, dok, jam in sorted(LOG, key=lambda x: x[3]):
    if apa not in HAK[siapa]: h = "ditolak: tidak punya hak"
    elif apa == "setujui pesanan" and siapa in menyentuh.get(dok, ()): h = "ditolak: ia ikut membuat atau mengubahnya"
    else: h = "boleh"; apa != "setujui pesanan" and menyentuh.setdefault(dok, set()).add(siapa)
    print(jam, siapa.ljust(5), apa.ljust(16), dok, "->", h)`,
      keluaran: `11:00 ani   buat pesanan     P1 -> boleh
11:20 bima  setujui pesanan  P1 -> boleh
13:00 bima  buat pesanan     P2 -> boleh
13:01 bima  setujui pesanan  P2 -> ditolak: ia ikut membuat atau mengubahnya
13:05 ani   setujui pesanan  P2 -> ditolak: tidak punya hak
13:50 ani   buat pesanan     P3 -> boleh
14:00 bima  ubah pesanan     P3 -> boleh
14:10 bima  setujui pesanan  P3 -> ditolak: ia ikut membuat atau mengubahnya`,
      catatan: `**Bima tidak bisa melanggar lagi, walaupun tetap memegang kedua peran.** P1 boleh ia setujui, karena buatan orang lain. P2 ditolak.

**Perhatikan P3.** Ani yang membuat, tetapi Bima mengubahnya. Kalau aturannya hanya melihat "pembuat", Bima bisa mengubah jumlahnya lalu menyetujuinya sendiri. Karena itu yang dicatat adalah semua orang yang pernah **menyentuh** isinya.

**Sekarang P2 butuh orang lain.** Kalau di kantor itu hanya Bima yang boleh menyetujui, pesanannya macet. Siapkan penyetuju pengganti sebelum aturannya dinyalakan.`
    },
    {
      petunjuk: 'Tulis tugasnya di baris dan kolom. Tandai pasangan yang berbahaya kalau dipegang satu orang.',
      jawab: `| | Memegang uang | Mencatat | Menyetujui | Belanja | Memeriksa |
|---|---|---|---|---|---|
| **Memegang uang** | – | hati-hati | **bentrok** | hati-hati | **bentrok** |
| **Mencatat** | | – | boleh | **bentrok** | **bentrok** |
| **Menyetujui** | | | – | **bentrok** | boleh |
| **Belanja** | | | | – | **bentrok** |

**Alasan yang paling penting:**

- **Memegang uang + memeriksa:** kekurangannya tidak akan pernah dilaporkan
- **Belanja + mencatat:** nota bisa ditulis lebih tinggi dari harga sebenarnya
- **Belanja + menyetujui:** tidak ada yang bertanya "memang perlu?"

**Pembagian untuk empat orang:**

| Orang | Tugas |
|---|---|
| bendahara | memegang uang, mencatat |
| ketua | menyetujui |
| seksi | belanja, dengan nota berfoto |
| sekretaris | memeriksa: mencocokkan catatan dengan saldo rekening tiap dua minggu |

**"Hati-hati" di bendahara** ditutup oleh sekretaris yang memeriksa langsung ke rekening koran, bukan ke catatan bendahara.`
    },
    {
      petunjuk: 'Cari semua tempat yang bisa menghapus, mengubah nilai, atau mengubah tanggal transaksi yang sudah selesai.',
      jawab: `**Daftar yang perlu dicari di kodemu:**

| Tindakan | Kenapa menghapus jejak | Gantinya |
|---|---|---|
| tombol "hapus transaksi" | uangnya ada, catatannya tidak | "batalkan" dengan alasan, barisnya tetap ada |
| ubah nilai pesanan yang sudah dibayar | selisihnya masuk kantong | kunci setelah dibayar; koreksi lewat baris baru |
| ubah tanggal | uang hari ini dipindahkan ke bulan yang sudah tutup | tanggal pencatatan diisi server |
| hapus pelanggan, transaksinya ikut terhapus | \`ON DELETE CASCADE\` | \`RESTRICT\`, atau samarkan namanya |
| "ubah status" bebas di halaman admin | lunas tanpa pembayaran | lunas hanya bisa muncul dari baris pembayaran |
| masuk langsung ke basis data | tidak melewati aplikasi sama sekali | pemicu yang mencatat perubahan, akun terpisah |

**Cara memeriksanya dalam sepuluh menit:** cari kata \`delete\`, \`destroy\`, \`update\`, dan \`cascade\` di seluruh kode. Untuk setiap temuan yang menyentuh uang, tanyakan: "Kalau ini terjadi kemarin, apakah hari ini aku bisa tahu?"

**Kalau jawabannya tidak,** tambahkan satu tabel riwayat: siapa, kapan, apa, nilai lama, nilai baru. Lalu cabut hak menghapus dan mengubah tabel itu dari akun yang dipakai aplikasi.`
    }
  ]
});

TOPICS.push({
  id: 'erp-implementasi',
  judul: 'Memasang ERP: Data, Penyesuaian & Peralihan',
  kategori: 'erp',
  tag: ['implementasi ERP', 'migrasi data', 'fit-gap', 'kustomisasi', 'cutover', 'biaya kepemilikan', 'go-live'],
  ringkas: 'Memindahkan data dengan bukti, memutuskan mana yang disesuaikan, dan memilih antara beralih serentak, bertahap, atau berdampingan.',

  fungsi: `**Mengganti sistem yang menjalankan seluruh usaha tanpa menghentikan usahanya.**

Terpakai di:

- **Pergantian sistem apa pun** — kasir baru, sistem akademik, rekam medis
- **Memilih beli atau buat** — berapa biaya sebenarnya selama delapan tahun?
- **Pemindahan basis data** — bukti bahwa tidak ada yang hilang
- **Proyek akhir** — rencana peralihan sering lupa ditulis`,

  feynman: {
    inti: `Pindah rumah punya tiga pekerjaan yang sering diremehkan. **Memindahkan barang**: jumlah kardusnya sama, tetapi apakah isinya sama? **Menyesuaikan**: rak lama tidak muat; potong raknya, atau ubah kebiasaanmu? Dan **menentukan hari pindah**: semua sekaligus, satu kamar per minggu, atau menyewa dua rumah selama sebulan?

Setiap pilihan punya harga. Yang sekaligus paling murah kalau lancar. Yang menyewa dua rumah paling aman, tetapi kamu membayar dua kali dan mudah lupa barangmu di rumah yang mana.`,
    istilah: [
      { awam: 'mencocokkan kebutuhan dengan kemampuan sistem', teknis: 'analisis fit-gap' },
      { awam: 'mengatur lewat pilihan yang tersedia', teknis: 'konfigurasi' },
      { awam: 'menulis program tambahan', teknis: 'kustomisasi' },
      { awam: 'hari sistem baru mulai dipakai', teknis: 'go-live (cutover)' },
      { awam: 'jumlah atau hasil kali untuk memeriksa pemindahan', teknis: 'control total dan hash total' }
    ],
    uji: [
      'Kenapa jumlah baris dan jumlah uang yang sama belum membuktikan datanya benar?',
      'Kenapa program tambahan dibayar berkali-kali?',
      'Kenapa penurunan kerja di bulan pertama bukan tanda kegagalan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memeriksa hasil pemindahan data, menaksir biaya penyesuaian, dan membandingkan cara beralih.',
    alat: ['Data lama dan baru', 'Daftar kebutuhan', 'Lembar kerja atau Python'],
    langkah: [
      { judul: 'Bersihkan sebelum memindahkan',
        isi: `Data kembar yang dipindah menjadi data kembar yang resmi.` },
      { judul: 'Pisahkan setiap kebutuhan',
        isi: `Cocok, disetel, ubah cara kerja, atau program tambahan.` },
      { judul: 'Latihan pindah beberapa kali',
        isi: `Catat lamanya, dan perbaiki sampai membosankan.` },
      { judul: 'Tentukan cara mundur',
        isi: `Sampai jam berapa keputusan kembali masih mungkin?` },
      { judul: 'Dampingi setelah hari pertama',
        isi: `Sediakan orang yang bisa ditanya, setidaknya sebulan.` }
    ],
    cek: [
      'Pemeriksaan pemindahan menangkap nilai yang tertukar',
      'Setiap program tambahan punya alasan dan pemilik',
      'Ada titik keputusan untuk mundur',
      'Pelatihan selesai sebelum hari pertama'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — jumlahnya cocok, isinya tertukar',

  konsep: `
**Memeriksa pemindahan data**

| Pemeriksaan | Menangkap |
|---|---|
| banyak baris | baris hilang atau berlebih |
| jumlah nilai | nilai berubah |
| nomor × nilai | nilai tertukar antarbaris |
| banding satu per satu | semuanya, kalau datanya muat |

Pindahkan juga yang masih terbuka: faktur belum lunas, pesanan setengah jalan. Riwayat lama cukup sebagai saldo awal, dengan sistem lama tetap bisa dibaca.

**Setel atau ubah program**

Konfigurasi ikut terbawa saat versinya naik. Program tambahan harus diperiksa, sering kali diperbaiki, **setiap** kali. Pertanyaan yang berguna: apakah cara kerja ini membuat kita lebih baik dari pesaing? Kalau tidak, ikuti cara bawaan sistemnya.

**Cara beralih**

- **Serentak** — murah dan cepat, risikonya besar
- **Bertahap** — per modul atau per cabang; butuh jembatan antara lama dan baru
- **Paralel** — dua sistem bersama; orang mengerjakan semuanya dua kali

**Kenapa proyeknya gagal**

Penyebab yang paling sering disebut jarang teknis: tujuan yang tidak jelas, pimpinan yang tidak ikut, pelatihan yang dipotong karena jadwal mundur, dan data lama yang ternyata berantakan.

**Biaya sebenarnya**

Lisensi biasanya bagian kecil. Hitung juga pelatihan, pemindahan data, penyesuaian, jam kerja yang hilang, dan pemeliharaan bertahun-tahun.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`PERIKSA = [("banyak baris", len),
           ("jumlah nilai", lambda D: sum(v for _, v in D)),
           ("jumlah nomor akun", lambda D: sum(k for k, _ in D)),
           ("nomor x nilai", lambda D: sum(k * v for k, v in D))]`,
      penjelasan: `
**Bagian 1**: dua saldo yang tertukar lolos dari tiga pemeriksaan pertama. Hanya "nomor × nilai" yang menemukannya, karena ia mengikat nilai dengan pemiliknya.

**Bagian 2**: dari tujuh kebutuhan, lima selesai tanpa menulis program.

**Bagian 3**: dengan 20 program tambahan, biaya delapan tahun hampir dua kali lipat (1.980 dibanding 1.000 juta). Biaya awalnya hanya sepertiga dari seluruh biaya tambahannya. Angka satuannya andaian.

**Bagian 4**: serentak paling murah rata-rata (76), tetapi 5% terburuknya mencapai 200 juta. Paralel paling mahal dan paling bisa diduga. Bertahap di tengah, asalkan tim benar-benar **belajar** dari modul sebelumnya.

**Bagian 5**: bulan pertama hanya 70% dari biasa. Di bulan ke-6 kerjanya sudah di atas biasa, tetapi kerugian awalnya belum tertutup; itu baru terjadi sebelum bulan ke-12. Orang yang menilai di bulan kedua akan menyimpulkan proyeknya gagal.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Memasang ERP: memindahkan data, menyesuaikan
# program, dan memilih cara beralih.
# ============================================
import random

r = random.Random(8)
print("1) Data pindah: jumlah baris sama belum cukup")
lama = [(1000 + i, r.randrange(1, 900) * 1000) for i in range(500)]
baru = lama[:]
i, j = 40, 41
baru[i], baru[j] = (lama[i][0], lama[j][1]), (lama[j][0], lama[i][1])
baru[200] = (lama[200][0], lama[200][1] // 10)
baru[300] = baru[299]
PERIKSA = [("banyak baris", len), ("jumlah nilai",
                                   lambda D: sum(v for _, v in D)),
           ("jumlah nomor akun", lambda D: sum(k for k, _ in D)),
           ("nomor x nilai", lambda D: sum(k * v for k, v in D))]
tahap = [("tertukar saja", [baru[x] if x in (i, j) else lama[x]
                            for x in range(500)]), ("semua cacat", baru)]
for nama, D in tahap:
    print(f"   {nama:<14}", {n: "cocok" if f(D) == f(lama) else "BEDA"
                             for n, f in PERIKSA})
a, b = dict(lama), dict(baru)
print("   baris bermasalah:", sorted(k for k in a if a[k] != b.get(k)))

print("\n2) Cocok, disetel, atau diprogram ulang?")
BUTUH = [("faktur penjualan", "cocok"), ("poin pelanggan", "tambah"),
         ("persetujuan dua tingkat", "setel"), ("laporan pajak", "setel"),
         ("tarif menurut jarak", "tambah"), ("retur", "cocok"),
         ("kode barang lama", "ubah cara kerja")]
for c in ("cocok", "setel", "ubah cara kerja", "tambah"):
    print(f"   {c:<16}", [n for n, k in BUTUH if k == c])

print("\n3) Biaya 8 tahun: program tambahan dibayar berkali-kali")
for n in (0, 5, 20, 60):
    awal = 400 + n * 15
    tahunan = 60 + n * 2
    naik = 40 + n * 6                      # setiap ganti versi, 2 tahunan
    t = awal + 8 * tahunan + 3 * naik
    print(f"   {n:2} tambahan: awal {awal:4}, 8 tahun {t:4} juta"
          f" (tambahannya {n * (15 + 16 + 18):4})")

print("\n4) Cara beralih, 20.000 simulasi")


def beralih(cara):
    """Biaya (juta): kerja ganda + gangguan kalau gagal."""
    p = .15                                # peluang satu modul bermasalah
    modul = 5
    if cara == "serentak":
        n = sum(r.random() < p for _ in range(modul))
        return 20 + 60 * n * (1 + .5 * (n > 1))
    if cara == "bertahap":
        t = 20 + 12 * modul                # jembatan antarsistem
        for _ in range(modul):
            if r.random() < p:
                t += 40
            p *= .7                        # belajar dari modul sebelumnya
        return t
    n = sum(r.random() < p for _ in range(modul))
    return 20 + 110 + 10 * n               # dua sistem dikerjakan bersama


for c in ("serentak", "bertahap", "paralel"):
    h = sorted(beralih(c) for _ in range(20000))
    print(f"   {c:<9}: rata-rata {sum(h) / len(h):4.0f}, median"
          f" {h[10000]:4.0f}, 5% terburuk >= {h[19000]:.0f} juta")

print("\n5) Produktivitas turun dulu setelah hari pertama")
kum = 0
for m in range(1, 13):
    p = 100 - 30 * .6 ** (m - 1) + 12 * (1 - .75 ** (m - 1))
    kum += p - 100
    if m in (1, 2, 3, 6, 12):
        print(f"   bulan {m:2}: {p:5.0f}% dari biasa, kumulatif {kum:+.0f}")`
  },

  output: `1) Data pindah: jumlah baris sama belum cukup
   tertukar saja  {'banyak baris': 'cocok', 'jumlah nilai': 'cocok', 'jumlah nomor akun': 'cocok', 'nomor x nilai': 'BEDA'}
   semua cacat    {'banyak baris': 'cocok', 'jumlah nilai': 'BEDA', 'jumlah nomor akun': 'BEDA', 'nomor x nilai': 'BEDA'}
   baris bermasalah: [1040, 1041, 1200, 1300]

2) Cocok, disetel, atau diprogram ulang?
   cocok            ['faktur penjualan', 'retur']
   setel            ['persetujuan dua tingkat', 'laporan pajak']
   ubah cara kerja  ['kode barang lama']
   tambah           ['poin pelanggan', 'tarif menurut jarak']

3) Biaya 8 tahun: program tambahan dibayar berkali-kali
    0 tambahan: awal  400, 8 tahun 1000 juta (tambahannya    0)
    5 tambahan: awal  475, 8 tahun 1245 juta (tambahannya  245)
   20 tambahan: awal  700, 8 tahun 1980 juta (tambahannya  980)
   60 tambahan: awal 1300, 8 tahun 3940 juta (tambahannya 2940)

4) Cara beralih, 20.000 simulasi
   serentak : rata-rata   76, median   80, 5% terburuk >= 200 juta
   bertahap : rata-rata   97, median   80, 5% terburuk >= 160 juta
   paralel  : rata-rata  138, median  140, 5% terburuk >= 150 juta

5) Produktivitas turun dulu setelah hari pertama
   bulan  1:    70% dari biasa, kumulatif -30
   bulan  2:    85% dari biasa, kumulatif -45
   bulan  3:    94% dari biasa, kumulatif -51
   bulan  6:   107% dari biasa, kumulatif -39
   bulan 12:   111% dari biasa, kumulatif +23`,

  proyek: [
    {
      nama: 'Migrasi kecil yang punya masalah besar (proyek Manajemen Proyek Informatika)',
      isi: `Di aplikasi laundry kelompokku ada satu pemindahan data sungguhan. Kode pesanan lama memakai tanggal dan jam, lalu diseragamkan menjadi nomor urut seperti ORD-012. Skripnya pendek, dan ada tiga hal di dalamnya yang ternyata berlaku juga untuk ERP besar.

**Dikerjakan dua tahap.** Semua kode diubah dulu menjadi kode sementara, baru ke kode akhir. Tanpa itu, kode baru bisa bertabrakan dengan kode lama yang belum diubah, dan batasan UNIQUE menghentikan prosesnya di tengah.

**Semua atau tidak sama sekali.** Kedua tahap dibungkus satu transaksi. Kalau gagal di baris ke-50, tidak ada pesanan yang tertinggal dengan kode sementara.

**Tidak bisa kembali.** Fungsi untuk membatalkannya sengaja kosong, dengan catatan bahwa kode lama tidak bisa disusun ulang. Kejujuran itu bagus. Yang akan kutambahkan sekarang: simpan kode lama di satu kolom **sebelum** diganti. Pelanggan yang memegang nota lama akan menyebut kode lamanya, dan kasir tidak bisa menemukannya lagi.

Pelajarannya: pertanyaan "bagaimana kalau harus mundur?" perlu dijawab sebelum skripnya jalan. Menambah satu kolom di awal murah. Setelah kodenya tertimpa, tidak ada harga yang bisa membelinya kembali.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memindahkan data lalu mencocokkan jumlahnya saja.',
      kenapa: 'Nilai yang tertukar tidak terlihat.',
      benar: 'Pakai hash total atau banding per baris.'
    },
    {
      salah: 'Meminta sistem baru meniru yang lama persis.',
      kenapa: 'Dibayar mahal untuk mempertahankan kebiasaan.',
      benar: 'Tanyakan dulu kenapa cara lamanya begitu.'
    },
    {
      salah: 'Memotong pelatihan karena waktunya habis.',
      kenapa: 'Orang kembali ke lembar kerja sendiri.',
      benar: 'Undur hari pertamanya, bukan pelatihannya.'
    },
    {
      salah: 'Menilai hasilnya di bulan pertama.',
      kenapa: 'Semua orang sedang belajar.',
      benar: 'Tetapkan ukuran dan waktunya sebelum mulai.'
    }
  ],

  analogi: `Bayangkan **mengganti mesin pesawat yang sedang terbang**.

Tidak ada yang mau mendarat dulu, jadi setiap langkah harus punya jalan kembali. Mekanik yang baik menguji mesin baru di darat berkali-kali, menukar satu mesin lebih dulu kalau pesawatnya punya empat, dan tahu persis sampai titik mana mesin lama masih bisa **dinyalakan lagi**. Yang nekat mengganti keempatnya sekaligus mungkin mendarat lebih cepat. Mungkin.`,

  latihan: [
    'Cari dua kesalahan pemindahan yang lolos dari keempat pemeriksaan sekaligus.',
    'Ubah peluang modul bermasalah menjadi 5% dan 30%. Cara mana yang terbaik di setiap keadaan?',
    'Golongkan lima kebutuhan aplikasimu: cocok, setel, ubah cara kerja, atau tambah.',
    'Tulis rencana mundur satu halaman untuk mengganti sistem absensi organisasimu.'
  ],
  kunci: [
    {
      petunjuk: 'Untuk lolos dari jumlah nilai **dan** nomor × nilai, perubahannya harus saling menghapus di keduanya. Coba tiga nomor yang berurutan.',
      jawab: `**Kesalahan 1:** tiga akun berurutan berubah +1.000, −2.000, +1.000.

- Jumlah nilai: 1 − 2 + 1 = 0
- Nomor × nilai: k − 2(k + 1) + (k + 2) = 0

**Kesalahan 2:** kolom yang tidak ikut dihitung. Misalnya tanggal jatuh tempo semuanya mundur sebulan.`,
      bahasa: 'python',
      kode: `import hashlib, random
r = random.Random(8); lama = [(1000 + i, r.randrange(3, 900) * 1000, f"2027-{r.randrange(1, 10):02d}-15") for i in range(500)]
a = [(k, v + {1050: 1000, 1051: -2000, 1052: 1000}.get(k, 0), t) for k, v, t in lama]; b = [(k, v, f"2027-{int(t[5:7]) + 1:02d}-15") for k, v, t in lama]
PERIKSA = {"banyak baris": len, "jumlah nilai": lambda D: sum(v for _, v, _ in D), "jumlah nomor": lambda D: sum(k for k, *_ in D), "nomor x nilai": lambda D: sum(k * v for k, v, _ in D), "sidik semua kolom": lambda D: hashlib.sha256("\\n".join(map(str, sorted(D))).encode()).hexdigest()}
for nama, D in (("+1000, -2000, +1000", a), ("tanggal mundur sebulan", b)): print(f"{nama:<23}", {n: "cocok" if f(D) == f(lama) else "BEDA" for n, f in PERIKSA.items()}); s = dict((x[0], x) for x in D); print("   baris yang berbeda:", sum(s[x[0]] != x for x in lama))`,
      keluaran: `+1000, -2000, +1000     {'banyak baris': 'cocok', 'jumlah nilai': 'cocok', 'jumlah nomor': 'cocok', 'nomor x nilai': 'cocok', 'sidik semua kolom': 'BEDA'}
   baris yang berbeda: 3
tanggal mundur sebulan  {'banyak baris': 'cocok', 'jumlah nilai': 'cocok', 'jumlah nomor': 'cocok', 'nomor x nilai': 'cocok', 'sidik semua kolom': 'BEDA'}
   baris yang berbeda: 500`,
      catatan: `**Keempat pemeriksaan jumlah tidak menangkap satu pun.** Pemeriksaan kelima, sidik dari **semua kolom**, menangkap keduanya.

**Kenapa tidak langsung memakai sidik saja?** Sidik hanya berkata "ada yang beda". Jumlah dan nomor × nilai membantu mencari **di mana**. Pakai keduanya.

**Syarat sidik:** tulisan kedua sistem harus dibakukan dulu. "15/03/2027" dan "2027-03-15" sama artinya, tetapi sidiknya berbeda.`
    },
    {
      petunjuk: 'Tambahkan peluangnya sebagai masukan, lalu bandingkan rata-rata **dan** kejadian terburuknya.',
      bahasa: 'python',
      kode: `import random
r = random.Random(8)
def beralih(cara, p, modul=5):
    if cara == "bertahap":
        t = 20 + 12 * modul
        for _ in range(modul): t += 40 * (r.random() < p); p *= .7                                   # belajar dari modul sebelumnya
        return t
    n = sum(r.random() < p for _ in range(modul)); return 20 + 60 * n * (1 + .5 * (n > 1)) if cara == "serentak" else 130 + 10 * n
print("peluang   serentak (rata / 5% terburuk)   bertahap          paralel")
for p in (.05, .15, .30):
    b = []
    for c in ("serentak", "bertahap", "paralel"): h = sorted(beralih(c, p) for _ in range(20000)); b.append((sum(h) / 20000, h[19000]))
    print(f"{p:>7.0%}   " + "".join(f"{a:>8.0f} / {w:<17.0f}" for a, w in b), "| rata-rata terbaik:", ("serentak", "bertahap", "paralel")[min(range(3), key=lambda i: b[i][0])])`,
      keluaran: `peluang   serentak (rata / 5% terburuk)   bertahap          paralel
     5%         37 / 80                     85 / 120                   132 / 140               | rata-rata terbaik: serentak
    15%         76 / 200                    96 / 160                   137 / 150               | rata-rata terbaik: serentak
    30%        144 / 290                   113 / 160                   145 / 160               | rata-rata terbaik: bertahap`,
      catatan: `**5%: serentak.** Hampir selalu lancar, jadi tidak perlu membayar jembatan atau kerja ganda.

**30%: bertahap.** Rata-rata serentak kini sama mahalnya dengan paralel, tetapi kejadian terburuknya hampir dua kali lipat, karena masalah di beberapa modul sekaligus saling memperparah.

**Paralel hampir tidak berubah** di semua keadaan. Kamu membayar mahal untuk kepastian.

**Masalahnya: tidak ada yang tahu angka peluangnya.** Cara menaksirnya adalah **latihan**: pindahkan data sungguhan ke sistem percobaan dua kali. Kalau latihan kedua masih bermasalah di dua dari lima modul, peluangmu bukan 5%.`
    },
    {
      petunjuk: 'Untuk setiap kebutuhan, tanyakan: apakah sistemnya sudah bisa? Bisa lewat pengaturan? Atau justru kebiasaan kita yang sebaiknya berubah?',
      jawab: `**Contoh untuk aplikasi pemesanan sebuah usaha kecil:**

| Kebutuhan | Golongan | Alasannya |
|---|---|---|
| mencatat penjualan dan stok | cocok | semua sistem punya |
| diskon khusus anggota | setel | tersedia sebagai daftar harga kedua |
| nota memakai nomor "001/III/2027" | setel, atau ubah cara kerja | formatnya bisa diatur; tanyakan apakah masih perlu |
| satu pesanan ditulis di buku dulu, disalin malamnya | **ubah cara kerja** | bukan kebutuhan, melainkan kebiasaan |
| ongkos antar menurut jarak dan jam sibuk | tambah | itu pembeda usahanya |

**Uji untuk golongan "tambah":** "Kalau pesaing memakai sistem yang sama tanpa tambahan ini, apakah pelanggan akan merasakannya?" Kalau tidak, jangan ditambah.

**Yang paling sering salah digolongkan** adalah baris keempat. Orang menyebutnya "kebutuhan", padahal itu cara mengatasi kekurangan sistem yang lama.

**Hitung biayanya:** di halaman ini, 20 tambahan melipatgandakan biaya delapan tahun. Setiap baris "tambah" harus punya nama orang yang akan merawatnya.`
    },
    {
      petunjuk: 'Tulis untuk orang yang panik: kapan menyerah, siapa yang memutuskan, langkahnya satu per satu, dan bagaimana data yang terlanjur masuk.',
      jawab: `**RENCANA MUNDUR – penggantian presensi**

**Berlaku:** hari pertama sampai hari ke-14 pemakaian sistem baru.

**Mundur kalau salah satu terjadi:**

- Lebih dari 10% anggota gagal presensi dalam satu kegiatan
- Sistem tidak bisa dibuka lebih dari 15 menit saat kegiatan berlangsung
- Ada nama yang tercatat hadir padahal tidak, dan sebabnya belum ditemukan dalam sehari

**Yang memutuskan:** sekretaris. Kalau tidak bisa dihubungi dalam 10 menit, wakil ketua. Tidak perlu rapat.

**Langkahnya:**

1. Umumkan di grup: "Presensi hari ini memakai kertas." Tidak perlu menjelaskan sebabnya
2. Ambil lembar cadangan di map biru. Lembar itu **selalu dibawa** selama 14 hari
3. Unduh data yang sudah masuk, simpan di folder bersama
4. Kunci sistem baru supaya tidak ada dua catatan yang berjalan bersamaan
5. Malamnya, salin yang terlanjur masuk ke catatan lama. Dua orang: satu membaca, satu menulis

**Setelah mundur:** tulis sebabnya dalam satu paragraf, dan tentukan apa yang harus terbukti sebelum mencoba lagi.

**Setelah hari ke-14:** catatan lama ditutup, dan rencana ini tidak berlaku lagi.

**Uji rencananya sekali sebelum mulai.** Rencana mundur yang belum pernah dicoba biasanya gagal di langkah yang tidak disangka, misalnya tidak ada yang tahu di mana mapnya.`
    }
  ]
});

TOPICS.push({
  id: 'erp-rantai-pasok',
  judul: 'Rantai Pasok, Efek Cambuk & Penggajian',
  kategori: 'erp',
  tag: [
    'SCM',
    'rantai pasok',
    'bullwhip effect',
    'SDM',
    'HRM',
    'penggajian',
    'payroll',
    'safety stock',
    'modul ERP'
  ],
  ringkas: 'Dua modul besar ERP yang melewati batas perusahaan dan menyentuh setiap karyawan.',
  fungsi: `**Modul yang paling terasa kalau salah: barang tidak datang, atau gaji tidak masuk.**

Terpakai di:

- **Ujian ERP** — modul SCM dan HRM hampir selalu ada
- **Menjelaskan kelangkaan** — kenapa rak kosong walaupun permintaan hanya naik sedikit
- **Aplikasi penggajian** — salah satu proyek sistem informasi yang paling umum`,
  feynman: {
    inti: `**Efek cambuk**: gerakkan pegangan cambuk sedikit, ujungnya mengayun jauh.

Pembeli membeli 10% lebih banyak. Toko panik, memesan 20% lebih banyak. Pedagang besar melihat lonjakan itu, memesan 40%. Pabrik melihat ledakan. Bulan depan semuanya terlalu penuh, dan pesanan berhenti total.

Tidak ada yang bodoh. Setiap orang hanya melihat **pesanan dari orang di depannya**, bukan pembeli yang sebenarnya.

**Penggajian**: rumusnya sederhana, tetapi bahannya dari mana-mana: absen, cuti, lembur, pajak, iuran. Satu saja terlambat, semua orang mengeluh di hari yang sama.`,
    istilah: [
      {
        awam: 'ujung cambuk mengayun',
        teknis: 'bullwhip effect'
      },
      {
        awam: 'melihat pembeli yang sebenarnya',
        teknis: 'berbagi data permintaan'
      },
      {
        awam: 'barang cadangan untuk berjaga',
        teknis: 'safety stock'
      },
      {
        awam: 'gaji sebelum potongan',
        teknis: 'gaji bruto'
      },
      {
        awam: 'gaji yang diterima',
        teknis: 'gaji neto (take-home pay)'
      }
    ],
    uji: [
      'Sebutkan empat penyebab efek cambuk.',
      'Kenapa berbagi data penjualan mengurangi ayunannya?',
      'Kenapa modul penggajian harus tersambung ke modul keuangan?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menunjukkan efek cambuk dengan angka, dan menghitung satu slip gaji beserta jurnalnya.',
    alat: [
      'Python 3 atau spreadsheet'
    ],
    langkah: [
      {
        judul: 'Mainkan permainan bir',
        isi: 'Empat orang: toko, grosir, distributor, pabrik. Hanya boleh berkomunikasi lewat kertas pesanan.'
      },
      {
        judul: 'Catat pesanan tiap orang',
        isi: 'Gambar keempat garisnya di satu grafik.'
      },
      {
        judul: 'Ulangi dengan data dibagikan',
        isi: 'Semua melihat penjualan toko.'
      },
      {
        judul: 'Hitung satu slip gaji',
        isi: 'Gaji pokok, tunjangan, lembur, lalu potongan.'
      },
      {
        judul: 'Tulis jurnalnya',
        isi: 'Beban gaji di debit. Utang pajak, utang iuran, dan kas di kredit.'
      },
      {
        judul: 'Periksa akibat perubahan',
        isi: 'Tarif iuran berubah pertengahan tahun. Apakah slip bulan lalu ikut berubah? Seharusnya tidak.'
      }
    ],
    cek: [
      'Ayunan pabrik lebih besar daripada ayunan toko',
      'Debit sama dengan kredit',
      'Tarif disimpan dengan tanggal berlakunya'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Aliran di rantai pasok**: barang ke hilir, uang ke hulu, dan **informasi ke dua arah**.

**Model SCOR**: rencanakan, cari sumber, buat, kirim, terima kembali.

**Penyebab efek cambuk dan obatnya**

| Penyebab | Obat |
|---|---|
| Ramalan dari pesanan, bukan penjualan | bagikan data kasir |
| Memesan sekaligus banyak | pesan lebih sering, lebih kecil |
| Promosi dan harga naik turun | harga yang stabil |
| Memesan berlebih saat langka | jatah menurut penjualan sebelumnya |
| Waktu tunggu lama | perpendek |

**VMI** (*vendor-managed inventory*): pemasok yang mengisi stok toko, berdasarkan data tokonya.

**Modul SDM di ERP**

- Data pegawai dan struktur organisasi
- Rekrutmen, pelatihan, penilaian
- Kehadiran dan cuti
- **Penggajian**, tersambung ke keuangan dan pajak

**Potongan yang umum di Indonesia**: PPh 21, BPJS Kesehatan, dan BPJS Ketenagakerjaan. Sebagian iuran dibayar perusahaan, sebagian pegawai. Tarif dan batas upahnya berubah lewat peraturan, jadi simpan sebagai **data bertanggal**, bukan angka di dalam kode.

**Pemisahan tugas**: yang mendaftarkan pegawai tidak boleh menjalankan pembayaran. Tanpa itu, "pegawai hantu" mudah dibuat.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `TARIF = [("2025-01-01", 0.01), ("2026-07-01", 0.02)]          # contoh, bukan tarif resmi

def tarif(tanggal):
    return max((t for t in TARIF if t[0] <= tanggal))[1]

for bulan in ("2026-06-30", "2026-07-31"):
    print(bulan, "iuran", round(5000000 * tarif(bulan)))`,
      penjelasan: `Slip bulan Juni tetap benar walaupun dicetak ulang bulan Desember, karena tarif dicari menurut **tanggal slipnya**, bukan tanggal hari ini.

Kalau tarifnya ditulis langsung di kode, perubahan peraturan akan mengubah semua laporan lama tanpa ada yang sadar.

Perbandingan teks bekerja di sini karena formatnya tahun-bulan-hari. Dengan format hari-bulan-tahun, urutannya kacau.`
    }
  ],
  kode: {
    python: String.raw`import random

# ---------- 1. Efek cambuk ----------
def rantai(berbagi, minggu=300, tunggu=2):
    random.seed(8)
    n = 4; stok = [40.0] * n; jalan = [[10.0] * tunggu for _ in range(n)]; ramal = [10.0] * n
    pesan = [[] for _ in range(n)]; jual = []; kosong = 0
    for _ in range(minggu):
        beli = max(0, random.gauss(10, 1)); jual.append(beli)
        minta = beli
        for i in range(n):
            stok[i] += jalan[i].pop(0)
            kosong += stok[i] < minta
            stok[i] -= minta                                      # minus = utang barang
            ramal[i] += 0.3 * ((beli if berbagi else minta) - ramal[i])
            sasaran = ramal[i] * (tunggu + 2)
            p = max(0, minta + (sasaran - stok[i] - sum(jalan[i])) * 0.5)
            pesan[i].append(p); jalan[i].append(p); minta = p      # pesanannya menjadi permintaan bagi hulu
    def goyang(x):
        x = x[50:]; m = sum(x) / len(x); return (sum((v - m) ** 2 for v in x) / len(x)) ** 0.5
    return [goyang(jual)] + [goyang(p) for p in pesan], kosong
print("== Simpangan pesanan per minggu (rata-rata 10 unit) ==")
print("                     pembeli  toko  grosir  distributor  pabrik")
for nama, b in (("melihat pesanan saja", False), ("data kasir dibagikan", True)):
    g, k = rantai(b)
    print("%-21s %5.1f %6.1f %6.1f %10.1f %9.1f" % (nama, *g))

# ---------- 2. Slip gaji dan jurnal (tarif contoh, bukan tarif resmi) ----------
ATURAN = {"lembur_per_jam": 1 / 173, "iuran_pegawai": 0.03, "iuran_perusahaan": 0.08}
def slip(pokok, tunjangan, jam_lembur, hari_absen, pajak):
    lembur = round(pokok * ATURAN["lembur_per_jam"] * 1.5 * jam_lembur)
    absen = round(pokok / 25 * hari_absen)
    bruto = pokok + tunjangan + lembur - absen
    iuran = round(pokok * ATURAN["iuran_pegawai"])
    return {"bruto": bruto, "pajak": pajak, "iuran": iuran, "neto": bruto - pajak - iuran,
            "iuran_perusahaan": round(pokok * ATURAN["iuran_perusahaan"])}
S = [slip(5000000, 500000, 8, 0, 75000), slip(4000000, 300000, 0, 2, 0)]
print("\n== Slip ==")
for s in S: print(s)
J = {"Beban gaji": sum(s["bruto"] for s in S), "Beban iuran": sum(s["iuran_perusahaan"] for s in S),
     "Utang pajak": -sum(s["pajak"] for s in S), "Utang iuran": -sum(s["iuran"] + s["iuran_perusahaan"] for s in S),
     "Kas": -sum(s["neto"] for s in S)}
print("\n== Jurnal ==")
for a, v in J.items(): print("%-12s %11s %11s" % (a, v if v > 0 else "", -v if v < 0 else ""))
print("seimbang:", sum(J.values()) == 0, "| biaya sebenarnya bagi perusahaan:", J["Beban gaji"] + J["Beban iuran"])

# ---------- 3. Pemeriksaan pegawai hantu ----------
pegawai = {"P1": "rek-11", "P2": "rek-22", "P3": "rek-11"}
hadir = {"P1", "P2"}
print("\nrekening dipakai ganda:", [p for p in pegawai if list(pegawai.values()).count(pegawai[p]) > 1], "| digaji tanpa pernah hadir:", sorted(set(pegawai) - hadir))`
  },
  output: `== Simpangan pesanan per minggu (rata-rata 10 unit) ==
                     pembeli  toko  grosir  distributor  pabrik
melihat pesanan saja    1.0    2.2    4.7        8.8      13.5
data kasir dibagikan    1.0    2.2    4.0        6.5       9.2

== Slip ==
{'bruto': 5846821, 'pajak': 75000, 'iuran': 150000, 'neto': 5621821, 'iuran_perusahaan': 400000}
{'bruto': 3980000, 'pajak': 0, 'iuran': 120000, 'neto': 3860000, 'iuran_perusahaan': 320000}

== Jurnal ==
Beban gaji       9826821            
Beban iuran       720000            
Utang pajak                    75000
Utang iuran                   990000
Kas                          9481821
seimbang: True | biaya sebenarnya bagi perusahaan: 10546821

rekening dipakai ganda: ['P1', 'P3'] | digaji tanpa pernah hadir: ['P3']`,
  proyek: [
    {
      nama: 'Pesanan yang bergerak sendiri (percobaan untuk catatan ini)',
      isi: `Dalam simulasi ini, pembelinya hampir tidak berubah: sekitar sepuluh unit setiap minggu. Pesanan yang sampai ke pabrik tetap berayun jauh lebih besar.

Aku lalu mengubah **satu** hal: semua orang melihat data kasir. Barangnya sama, aturannya sama, orangnya sama. Ayunan di pabrik berkurang sekitar sepertiga. Dulu kukira ERP berguna karena menghemat ketikan. Ternyata nilai besarnya ada di sini: semua orang melihat angka yang sama.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menganggap lonjakan pesanan sebagai lonjakan permintaan.',
      kenapa: 'Pesanan sudah tercampur dengan kepanikan dan stok cadangan pelanggan.',
      benar: 'Lihat penjualan di ujungnya.'
    },
    {
      salah: 'Menulis tarif pajak dan iuran di dalam kode program.',
      kenapa: 'Tarif berubah, dan slip lama ikut berubah.',
      benar: 'Simpan di tabel bersama tanggal berlakunya.'
    },
    {
      salah: 'Memberi satu orang hak menambah pegawai sekaligus membayar gaji.',
      kenapa: 'Ia bisa membuat pegawai yang tidak pernah ada.',
      benar: 'Pisahkan tugasnya, dan cocokkan daftar gaji dengan kehadiran.'
    }
  ],
  analogi: `Permainan pesan berantai. Orang pertama berkata "beli sepuluh telur". Setiap orang menambahkan sedikit "supaya aman". Orang kelima datang membawa satu truk.

Obatnya bukan memilih orang yang lebih pintar. Obatnya membiarkan semua orang **mendengar orang pertama**.`,
  latihan: [
    'Ubah waktu tunggu menjadi 1 dan 4 minggu. Apa pengaruhnya pada pabrik?',
    'Hitung slip: pokok 3.460.000, tanpa tunjangan, lembur 10 jam dengan pengali 1,5, iuran 3%, tanpa pajak.',
    'Tulis tiga pemeriksaan otomatis sebelum gaji dibayarkan.',
    'Jelaskan efek cambuk memakai contoh masker di awal pandemi.'
  ],
  kunci: [
    {
      petunjuk: 'Waktu tunggu muncul di dua tempat: berapa banyak barang di jalan, dan seberapa jauh ramalannya harus menjangkau.',
      bahasa: 'python',
      kode: `import random
def rantai(berbagi, tunggu, minggu=300):
    random.seed(8); n = 4; stok = [10.0 * (tunggu + 2)] * n; jalan = [[10.0] * tunggu for _ in range(n)]; ramal = [10.0] * n; pesan = [[] for _ in range(n)]
    for _ in range(minggu):
        beli = max(0, random.gauss(10, 1)); minta = beli
        for i in range(n): stok[i] += jalan[i].pop(0) - minta; ramal[i] += .3 * ((beli if berbagi else minta) - ramal[i]); p = max(0, minta + (ramal[i] * (tunggu + 2) - stok[i] - sum(jalan[i])) * .5); pesan[i].append(p); jalan[i].append(p); minta = p
    def goyang(x): x = x[50:]; m = sum(x) / len(x); return (sum((v - m) ** 2 for v in x) / len(x)) ** .5
    return [goyang(p) for p in pesan]
print("waktu tunggu         toko  grosir  distributor  pabrik   (pembeli hanya bergoyang 1,0)")
for t in (1, 2, 4):
    for b in (False, True): g = rantai(b, t); print(f"{t} minggu{', data dibagi' if b else '             '} {g[0]:>4.1f} {g[1]:>7.1f} {g[2]:>12.1f} {g[3]:>7.1f}")`,
      keluaran: `waktu tunggu         toko  grosir  distributor  pabrik   (pembeli hanya bergoyang 1,0)
1 minggu               2.0     4.1          7.5    11.6
1 minggu, data dibagi  2.0     3.6          5.9     8.6
2 minggu               2.2     4.7          8.8    13.5
2 minggu, data dibagi  2.2     4.0          6.5     9.2
4 minggu               2.5     6.0         11.1    17.4
4 minggu, data dibagi  2.5     4.7          7.5    10.5`,
      catatan: `**Semakin lama menunggu, semakin parah goyangannya,** dan bertambahnya paling terasa di ujung hulu.

**Kenapa?** Saat memesan, toko harus menebak sampai barangnya tiba. Perubahan kecil di ramalan dikalikan dengan lamanya menunggu, lalu diteruskan ke tingkat berikutnya, dan dikalikan lagi.

**Bandingkan dua obatnya, mulai dari keadaan terburuk (17,4):** membagi data kasir menurunkannya menjadi 10,5, memangkas waktu tunggu dari empat minggu menjadi satu menurunkannya menjadi 11,6. Keduanya sekaligus: 8,6.

**Membagi data biasanya jauh lebih murah** daripada memindahkan pabrik atau menambah truk. Tetapi tidak satu pun menghapus goyangannya.`
    },
    {
      petunjuk: 'Upah per jam = pokok / 173. Iuran dihitung dari pokok saja.',
      jawab: `- Upah per jam: 3.460.000 / 173 = 20.000
- Lembur: 20.000 × 1,5 × 10 = **300.000**
- Bruto: 3.460.000 + 300.000 = **3.760.000**
- Iuran pegawai: 3% × 3.460.000 = **103.800**
- Neto: 3.760.000 − 103.800 = **3.656.200**`,
      bahasa: 'python',
      kode: `def slip(pokok, jam_lembur, pengali=1.5, iuran=3, pajak=0): lembur = round(pokok / 173 * pengali * jam_lembur); bruto = pokok + lembur; potong = pokok * iuran // 100; return {"lembur": lembur, "bruto": bruto, "iuran": potong, "pajak": pajak, "neto": bruto - potong - pajak}
s = slip(3460000, 10); print(s, "| seimbang:", s["bruto"] == s["neto"] + s["iuran"] + s["pajak"])`,
      keluaran: `{'lembur': 300000, 'bruto': 3760000, 'iuran': 103800, 'pajak': 0, 'neto': 3656200} | seimbang: True`,
      catatan: `**Dari mana 173?** 40 jam seminggu × 52 minggu / 12 bulan = 173,3.

**Pengali 1,5 di soal ini disederhanakan.** Di aturan Indonesia, jam lembur pertama dan jam-jam berikutnya memakai pengali yang berbeda. Karena itu simpan aturannya sebagai data bertanggal, dan periksa peraturan yang sedang berlaku sebelum dipakai sungguhan.

**Simpan juga rumusnya di slip.** Pegawai berhak tahu dari mana angkanya.`
    },
    {
      petunjuk: 'Pikirkan tiga jenis masalah: orang yang tidak ada, angka yang melonjak, dan jumlah yang tidak cocok.',
      bahasa: 'python',
      kode: `GAJI = {"P1": (5_000_000, "rek-11"), "P2": (4_100_000, "rek-22"), "P3": (4_000_000, "rek-11"), "P4": (45_000_000, "rek-44"), "P5": (3_900_000, "rek-55")}
LALU = {"P1": 5_000_000, "P2": 4_000_000, "P3": 4_000_000, "P4": 4_500_000}; HADIR = {"P1": 21, "P2": 20, "P3": 0, "P4": 22, "P5": 18}; UBAH_REKENING = {"P2": 3}               # hari sejak diubah
T = []
for p, (n, rek) in GAJI.items():
    if not HADIR.get(p): T.append((p, "digaji tanpa pernah hadir"))
    if [q for q, (_, x) in GAJI.items() if x == rek and q != p]: T.append((p, f"{rek} dipakai lebih dari satu orang"))
    if p in LALU and abs(n / LALU[p] - 1) > .3: T.append((p, f"berubah {n / LALU[p] - 1:+.0%} dari bulan lalu"))
    if p not in LALU: T.append((p, "baru: cocokkan dengan surat penerimaan"))
    if UBAH_REKENING.get(p, 99) < 7: T.append((p, "rekening baru diganti, telepon orangnya"))
for t in T: print(*t, sep=": ")
print(f"jumlah yang ditransfer {sum(n for n, _ in GAJI.values()):,} | bulan lalu {sum(LALU.values()):,} -> {'TAHAN SEMUANYA' if T else 'lanjut'}")`,
      keluaran: `P1: rek-11 dipakai lebih dari satu orang
P2: rekening baru diganti, telepon orangnya
P3: digaji tanpa pernah hadir
P3: rek-11 dipakai lebih dari satu orang
P4: berubah +900% dari bulan lalu
P5: baru: cocokkan dengan surat penerimaan
jumlah yang ditransfer 62,000,000 | bulan lalu 17,500,000 -> TAHAN SEMUANYA`,
      catatan: `**Tiga pemeriksaan pokoknya:** (1) orangnya nyata dan hadir, (2) rekeningnya milik satu orang dan tidak baru saja diganti, (3) perubahannya masuk akal.

**P4 adalah nol yang kelebihan satu.** 45 juta padahal biasanya 4,5 juta. Kesalahan ketik yang sangat biasa.

**Permintaan ganti rekening lewat surel adalah penipuan yang umum.** Selalu telepon nomor yang **sudah lama** tercatat, bukan nomor di surel itu.

**Yang memeriksa bukan yang memasukkan datanya.**`
    },
    {
      petunjuk: 'Ikuti satu permintaan: seorang pembeli, apotek, distributor, pabrik. Di setiap langkah, tanyakan "dia melihat apa, lalu memesan berapa?"',
      jawab: `**Awalnya kecil.** Orang yang biasanya membeli satu kotak masker mulai membeli tiga untuk berjaga-jaga. Kebutuhannya memang naik, tetapi belum tiga kali.

**Apotek** melihat raknya kosong dalam sehari. Ia memesan sepuluh kali biasanya, sebagian untuk pembeli besok, sebagian karena takut tidak kebagian.

**Distributor** menerima pesanan seperti itu dari semua apotek sekaligus. Stoknya hanya cukup untuk sebagian, jadi ia membagi rata. Apotek yang hanya mendapat sepersepuluh belajar satu hal: **pesan lebih banyak lagi supaya jatahnya lebih besar.**

**Pabrik** melihat pesanan yang berlipat puluhan kali. Ia membeli mesin baru, yang datangnya berbulan-bulan kemudian.

**Lalu berbalik.** Saat mesinnya mulai bekerja, orang sudah punya simpanan di rumah, pesanan berlebih dibatalkan, dan gudang penuh.

| Penyebab | Bagian mana dari cerita |
|---|---|
| memesan berlebih saat langka | apotek menaikkan pesanan demi jatah |
| ramalan dari pesanan | pabrik tidak tahu berapa yang benar-benar dipakai |
| waktu tunggu lama | mesin baru datang terlambat |

**Yang menolong:** batas pembelian per orang, jatah menurut penjualan **sebelum** krisis, dan data pemakaian yang sampai langsung ke pabrik.

**Bedanya dengan contoh di program:** di sini permintaan akhirnya memang naik. Efek cambuk tidak menciptakan kelangkaannya; ia membuatnya lebih parah dan lebih lama.`
    }
  ]
});

TOPICS.push({
  id: 'erp-bpr-awan',
  judul: 'Rekayasa Proses, Perubahan & ERP Awan',
  kategori: 'erp',
  tag: [
    'BPR',
    'business process reengineering',
    'change management',
    'manajemen perubahan',
    'ADKAR',
    'SaaS',
    'cloud ERP',
    'TCO',
    'vendor lock-in',
    'pemilihan ERP'
  ],
  ringkas: 'Mengubah cara kerja dulu, mengajak orangnya, baru memilih sewa atau beli.',
  fungsi: `**Bagian ERP yang paling sering menentukan berhasil atau gagalnya, dan paling jarang diajarkan dengan contoh.**

Terpakai di:

- **Ujian ERP** — BPR dan manajemen perubahan
- **Memilih sistem** — ERP awan, pasang sendiri, atau buat sendiri
- **Proyek apa pun** — orang menolak perubahan yang tidak mereka mengerti`,
  feynman: {
    inti: `Jalan setapak di kampung berkelok-kelok karena dulu ada pohon besar. Pohonnya sudah lama tumbang, tetapi semua orang masih berkelok.

**Mengaspal jalan itu** berarti memasang ERP di atas proses lama. Jadi lebih cepat, tetapi tetap berkelok. **BPR** bertanya: "kenapa berkelok?"

Lalu ada **orangnya**. Kakek sudah empat puluh tahun lewat sana. Kalau besok jalannya dipindah tanpa bicara, ia akan membuat jalan setapak baru di samping aspalmu. Namanya **spreadsheet tandingan**.

**Awan**: menyewa rumah. Murah di awal, atapnya diurus pemilik, tetapi tidak boleh membongkar dinding.`,
    istilah: [
      {
        awam: 'mengaspal jalan berkelok',
        teknis: 'mengotomatiskan proses lama'
      },
      {
        awam: 'bertanya kenapa berkelok',
        teknis: 'rekayasa ulang proses (BPR)'
      },
      {
        awam: 'jalan setapak baru di samping aspal',
        teknis: 'shadow IT'
      },
      {
        awam: 'menyewa rumah',
        teknis: 'SaaS'
      },
      {
        awam: 'sulit pindah karena barangnya menyatu',
        teknis: 'vendor lock-in'
      }
    ],
    uji: [
      'Apa bedanya BPR dan perbaikan bertahap (kaizen)?',
      'Kenapa spreadsheet tandingan muncul setelah ERP dipasang?',
      'Apa biaya yang sering terlupa saat membandingkan sewa dan beli?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung waktu proses sebelum dan sesudah diubah, menyusun rencana perubahan, dan membandingkan biaya lima tahun.',
    alat: [
      'Python 3 atau spreadsheet',
      'Kertas tempel'
    ],
    langkah: [
      {
        judul: 'Ikuti satu dokumen',
        isi: 'Dari meja ke meja. Catat waktu **dikerjakan** dan waktu **menunggu**.'
      },
      {
        judul: 'Tanyakan "kenapa" pada setiap persetujuan',
        isi: 'Banyak yang dibuat karena satu kejadian bertahun-tahun lalu.'
      },
      {
        judul: 'Rancang ulang',
        isi: 'Gabungkan langkah, kerjakan bersamaan, dan setujui otomatis untuk nilai kecil.'
      },
      {
        judul: 'Petakan orangnya',
        isi: 'Siapa kehilangan apa? Siapa disegani?'
      },
      {
        judul: 'Jelaskan alasannya sebelum caranya',
        isi: 'Lalu latih dengan pekerjaan mereka sendiri.'
      },
      {
        judul: 'Bandingkan biaya lima tahun',
        isi: 'Termasuk pelatihan, migrasi, dan keluar dari vendor.'
      }
    ],
    cek: [
      'Waktu menunggu lebih banyak dihemat daripada waktu kerja',
      'Setiap kelompok terdampak punya orang yang mendampingi',
      'Ada rencana mengambil data kembali kalau berhenti berlangganan'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**BPR (Hammer dan Champy)**: pemikiran ulang mendasar dan perancangan ulang **radikal** untuk perbaikan dramatis.

| | BPR | Kaizen |
|---|---|---|
| Perubahan | besar, sekali | kecil, terus-menerus |
| Datang dari | atas | siapa saja |
| Risiko | tinggi | rendah |

**Prinsipnya**: susun menurut hasil, bukan tugas. Data ditangkap sekali di sumbernya. Keputusan diambil di tempat pekerjaan dilakukan.

**Pilihan saat proses dan ERP tidak cocok**

- Ubah **prosesnya** mengikuti ERP: untuk hal yang umum, seperti akuntansi
- Ubah **ERP-nya**: hanya untuk hal yang membuat perusahaan unggul. Setiap penyesuaian harus dirawat di setiap pembaruan.

**Manajemen perubahan: ADKAR**

- *Awareness*: tahu kenapa
- *Desire*: mau
- *Knowledge*: tahu caranya
- *Ability*: bisa melakukannya
- *Reinforcement*: dijaga supaya tidak kembali

Pelatihan hanya menyentuh huruf ketiga. Kalau dua yang pertama kosong, pelatihannya sia-sia.

**Pasang sendiri atau awan**

| | Pasang sendiri | Awan (SaaS) |
|---|---|---|
| Biaya awal | besar | kecil |
| Biaya tahunan | perawatan dan orang | langganan per pengguna |
| Pembaruan | kapan mau, sering tertunda | otomatis |
| Penyesuaian | bebas | terbatas |
| Internet putus | tetap jalan di dalam | berhenti |
| Letak data | di tempatmu | baca kontraknya |

Contoh ERP: SAP S/4HANA, Oracle, Microsoft Dynamics 365, dan **Odoo** yang punya edisi sumber terbuka.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def biaya(awal, tahunan, per_orang, orang, tumbuh, tahun=5):
    total = awal
    for t in range(tahun):
        total += tahunan + per_orang * orang * (1 + tumbuh) ** t
    return round(total)

for orang in (15, 60, 200):
    print("%4d orang | pasang sendiri %5d | awan %5d (juta, 5 tahun)" % (orang, biaya(400, 150, 0, orang, 0.1), biaya(50, 20, 4, orang, 0.1)))`,
      penjelasan: `Untuk perusahaan kecil, awan jauh lebih murah. Untuk yang besar, urutannya bisa terbalik. Tidak ada jawaban yang berlaku untuk semua.

Angkanya contoh. Yang berguna adalah **bentuknya**: yang satu hampir tetap, yang lain naik bersama jumlah orang.

Tambahkan biaya pindah di akhir tahun kelima. Itulah saat *vendor lock-in* terasa.`
    }
  ],
  kode: {
    python: String.raw`import random
random.seed(17)

# ---------- 1. Persetujuan pembelian: lama dan baru ----------
# (nama, menit dikerjakan, rata-rata jam menunggu di meja)
LAMA = [("isi formulir", 15, 0), ("atasan", 5, 10), ("gudang cek stok", 10, 6), ("keuangan", 10, 14), ("direktur", 3, 24), ("ketik ulang ke sistem", 12, 8)]
def lama(nilai):
    return sum(k / 60 for _, k, _ in LAMA), sum(random.expovariate(1 / t) for *_, t in LAMA if t)
def baru(nilai):
    kerja, tunggu = 8 / 60, 0                                              # diisi sekali, stok dicek otomatis
    if nilai > 1:                                                          # juta rupiah
        a, b = random.expovariate(1 / 10), random.expovariate(1 / 14)      # atasan dan keuangan bersamaan
        kerja += 15 / 60; tunggu += max(a, b)
    if nilai > 50: kerja += 3 / 60; tunggu += random.expovariate(1 / 24)
    return kerja, tunggu
beli = [random.lognormvariate(0.2, 1.6) for _ in range(3000)]
print("== 3000 permintaan pembelian ==")
print("           dikerjakan  menunggu  (jam per permintaan)")
for nama, f in (("lama", lama), ("aspal", lambda n: tuple(v * s for v, s in zip(lama(n), (0.5, 1)))), ("dirancang", baru)):
    h = [f(n) for n in beli]
    print("%-10s %8.2f %10.1f" % (nama, sum(a for a, _ in h) / 3000, sum(b for _, b in h) / 3000))
print("selesai tanpa menunggu siapa pun: %.0f%% | nilai uang yang tetap diperiksa: %.0f%%" % (sum(n <= 1 for n in beli) / 30, sum(n for n in beli if n > 1) / sum(beli) * 100))

# ---------- 2. Perubahan menyebar lewat orang yang dipercaya ----------
def adopsi(mulai, minggu=20, ulangan=200):
    total = 0
    for _ in range(ulangan):
        n = 60; pengaruh = [8 if i < 5 else 1 for i in range(n)]           # 5 orang yang disegani
        teman = [random.choices(range(n), pengaruh, k=6) for _ in range(n)]
        pakai = set(mulai())
        for _ in range(minggu):
            pakai |= {i for i in range(n) if i not in pakai and sum(t in pakai for t in teman[i]) >= 3}
        total += len(pakai) / n
    return total / ulangan * 100
print("\n== Lima orang dilatih lebih dulu, 60 pegawai, 20 minggu ==")
print("lima orang acak         : %.0f%% akhirnya memakai" % adopsi(lambda: random.sample(range(60), 5)))
print("lima orang yang disegani: %.0f%% akhirnya memakai" % adopsi(lambda: range(5)))`
  },
  output: `== 3000 permintaan pembelian ==
           dikerjakan  menunggu  (jam per permintaan)
lama           0.92       62.1
aspal          0.46       61.6
dirancang      0.27        9.8
selesai tanpa menunggu siapa pun: 46% | nilai uang yang tetap diperiksa: 95%

== Lima orang dilatih lebih dulu, 60 pegawai, 20 minggu ==
lima orang acak         : 14% akhirnya memakai
lima orang yang disegani: 100% akhirnya memakai`,
  proyek: [
    {
      nama: 'Yang lama bukan mengerjakan, tetapi menunggu (percobaan untuk catatan ini)',
      isi: `Baris "aspal" adalah yang paling mengajariku sesuatu. Di situ aku membuat setiap orang bekerja **dua kali lebih cepat**, persis seperti yang dijanjikan banyak aplikasi. Waktu totalnya hampir tidak berubah, karena hampir semua waktunya adalah formulir yang tergeletak di meja.

Bagian keduanya kusimpan untuk proyek berikutnya: sebelum menyerahkan aplikasi, cari tahu siapa yang biasanya ditanya oleh yang lain, lalu latih orang itu lebih dulu.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memindahkan formulir kertas ke layar tanpa mengubah alurnya.',
      kenapa: 'Waktu menunggunya tetap sama.',
      benar: 'Hapus, gabung, atau kerjakan bersamaan dulu.'
    },
    {
      salah: 'Menganggap penolakan sebagai kebodohan pegawai.',
      kenapa: 'Sering kali mereka tahu satu kasus yang dilupakan perancangnya.',
      benar: 'Tanyakan apa yang hilang bagi mereka, lalu perbaiki rancangannya.'
    },
    {
      salah: 'Menghitung hanya biaya langganan.',
      kenapa: 'Pelatihan, migrasi, dan integrasi sering lebih besar.',
      benar: 'Hitung lima tahun, termasuk biaya keluar.'
    }
  ],
  analogi: `Pindah dapur.

**Mengotomatiskan** itu membeli blender untuk dapur yang kompor dan wastafelnya berseberangan. **BPR** itu memindahkan wastafelnya. **Manajemen perubahan** itu mengajak ibu ikut memilih letaknya, karena beliau yang akan memasak di sana setiap hari. Dapur terbaik yang tidak disukai ibu akan kalah dari kompor kecil di teras.`,
  latihan: [
    'Pilih satu urusan administrasi di kampus. Hitung waktu kerja dan waktu tunggunya.',
    'Tulis rencana ADKAR lima baris untuk mengganti presensi kertas menjadi digital.',
    'Hitung titik jumlah pengguna saat awan dan pasang sendiri sama mahalnya.',
    'Sebutkan satu penyesuaian ERP yang layak dilakukan dan satu yang tidak, untuk toko roti.'
  ],
  kunci: [
    {
      petunjuk: 'Ikuti satu berkas. Catat dua angka di setiap meja: berapa menit dikerjakan, dan berapa jam tergeletak.',
      jawab: `**Contoh: surat keterangan aktif kuliah** (angka taksiran; ukurlah milikmu sendiri).

| Langkah | Dikerjakan (menit) | Menunggu (jam) |
|---|---|---|
| mengisi formulir di kertas | 10 | 0 |
| diantar ke loket | 5 | 2 |
| petugas memeriksa status | 3 | 5 |
| diketik | 5 | 18 |
| ditandatangani | 1 | 30 |
| dicap dan diambil | 2 | 16 |`,
      bahasa: 'python',
      kode: `L = [("isi formulir", 10, 0), ("antar", 5, 2), ("periksa status", 3, 5), ("ketik", 5, 18), ("tanda tangan", 1, 30), ("cap, ambil", 2, 16)]; k, t = sum(a for _, a, _ in L), sum(b for *_, b in L); print(f"dikerjakan {k} menit, menunggu {t} jam -> {k / (k + 60 * t):.1%} dari waktunya dipakai bekerja")
print("mengetik dua kali lebih cepat:", f"{(k - 2.5) / 60 + t:.1f} jam"); print("tanda tangan elektronik, status dibaca dari sistem:", f"{(10 + 1) / 60 + 4:.1f} jam")`,
      keluaran: `dikerjakan 26 menit, menunggu 71 jam -> 0.6% dari waktunya dipakai bekerja
mengetik dua kali lebih cepat: 71.4 jam
tanda tangan elektronik, status dibaca dari sistem: 4.2 jam`,
      catatan: `**Kurang dari satu persen waktunya dipakai untuk bekerja.** Mempercepat mengetik tidak terasa sama sekali.

**Pertanyaan perancangan ulang:** surat ini dipakai untuk apa? Kalau untuk membuktikan status, mungkin yang dibutuhkan bukan surat, melainkan halaman yang bisa diperiksa siapa pun lewat kode QR. Prosesnya **hilang**, bukan dipercepat.`
    },
    {
      petunjuk: 'Satu baris untuk setiap huruf. Untuk dua huruf pertama, tulis alasan **mereka**, bukan alasanmu.',
      jawab: `| Huruf | Rencana | Tanda berhasil |
|---|---|---|
| **A**wareness | tunjukkan data: tiga lembar presensi hilang semester lalu, dan dua orang dianggap tidak hadir | orang bisa menyebut masalahnya dengan kata mereka sendiri |
| **D**esire | tanya apa yang mereka benci dari cara lama; jawab yang itu dulu (antre di pintu, rekap manual) | ada yang bertanya "kapan mulai?" |
| **K**nowledge | contoh satu menit di awal rapat, dan lembar satu halaman | 9 dari 10 orang berhasil tanpa dibantu |
| **A**bility | dua minggu dengan pendamping di pintu; kertas tetap tersedia | pendamping tidak lagi dibutuhkan |
| **R**einforcement | rekap otomatis dibagikan tiap minggu; lembar kertas ditarik di minggu ketiga | tidak ada yang meminta kertas kembali |

**Mulailah dari orang yang disegani,** bukan yang paling mahir teknologi. Hasil di halaman ini: lima orang yang disegani membuat semua orang ikut, sedangkan lima orang acak hampir tidak mengubah apa pun.

**Yang paling sering dilewati adalah huruf terakhir.** Kalau kertasnya tetap tersedia selamanya, sebulan kemudian semua orang kembali ke kertas.

**Siapkan juga jawaban untuk yang tidak bisa:** baterai habis, tidak punya ponsel, atau tidak nyaman lokasinya dibaca.`
    },
    {
      petunjuk: 'Biaya awan naik sebanding dengan pengguna. Biaya pasang sendiri hampir tetap. Cari jumlah pengguna tempat keduanya bertemu.',
      jawab: `Angka contoh, untuk 5 tahun:

- **Pasang sendiri:** 300 juta di awal + 80 juta setahun = 700 juta, ditambah 1 juta per pengguna
- **Awan:** 50 juta di awal + Rp200 ribu per pengguna per bulan = 12 juta per pengguna

700 + 1n = 50 + 12n → n = 650 / 11 = 59,1. Jadi **mulai pengguna ke-60** awan lebih mahal.`,
      bahasa: 'python',
      kode: `sendiri = lambda n, th=5, naik=0: 300 + sum(80 * (1 + naik) ** t for t in range(th)) + n; awan = lambda n, th=5, naik=0: 50 + sum(2.4 * n * (1 + naik) ** t for t in range(th))
titik = lambda **k: next((n for n in range(1, 2000) if awan(n, **k) > sendiri(n, **k)), None)
for n in (10, 60, 200): print(f"{n:>3} pengguna: pasang sendiri {sendiri(n):,.0f} juta, awan {awan(n):,.0f} juta")
for nama, k in (("5 tahun", {}), ("3 tahun", {"th": 3}), ("10 tahun", {"th": 10}), ("5 tahun, semua harga naik 10% setahun", {"naik": .1})): print(f"awan lebih mahal mulai, {nama:<39}: {titik(**k)} pengguna")`,
      keluaran: ` 10 pengguna: pasang sendiri 710 juta, awan 170 juta
 60 pengguna: pasang sendiri 760 juta, awan 770 juta
200 pengguna: pasang sendiri 900 juta, awan 2,450 juta
awan lebih mahal mulai, 5 tahun                                : 60 pengguna
awan lebih mahal mulai, 3 tahun                                : 80 pengguna
awan lebih mahal mulai, 10 tahun                               : 46 pengguna
awan lebih mahal mulai, 5 tahun, semua harga naik 10% setahun  : 55 pengguna`,
      catatan: `**Di bawah titik itu awan lebih murah, di atasnya pasang sendiri.** Tetapi titiknya bergeser jauh menurut lamanya pemakaian.

**Yang tidak masuk hitungan sering lebih menentukan:**

- Siapa yang bangun jam dua pagi kalau servernya mati?
- Kalau pegawai yang merawatnya pindah kerja, siapa penggantinya?
- Seberapa sulit mengambil kembali datamu dari awan kalau ingin pindah?

**Untuk usaha dengan sepuluh pengguna, jawabannya hampir selalu awan.**`
    },
    {
      petunjuk: 'Layak kalau itulah yang membuat pelanggan memilih toko ini. Tidak layak kalau hanya meniru kebiasaan lama.',
      jawab: `**Layak: perencanaan panggangan berdasarkan umur roti.** Roti hanya enak sehari. Sistem umum menganggap stok kemarin sama dengan stok hari ini. Tambahannya: setiap loyang punya jam keluar oven, harga turun otomatis di sore hari, dan jumlah panggangan besok dihitung dari sisa hari-hari sebelumnya. Pelanggan **merasakannya** (rotinya selalu segar), dan yang terbuang berkurang.

**Tidak layak: mengubah bentuk laporan laba rugi** supaya sama persis dengan lembar kerja lama pemiliknya, termasuk urutan baris dan warnanya. Tidak ada pelanggan yang merasakannya, dan setiap pembaruan sistem akan merusaknya. Lebih murah belajar membaca laporan bawaannya, atau mengekspor lalu mengatur tampilannya di luar.

| Pertanyaan | Umur roti | Bentuk laporan |
|---|---|---|
| Apakah pelanggan merasakannya? | ya | tidak |
| Bisa lewat pengaturan? | tidak | sebagian |
| Kalau rusak saat pembaruan? | layak diperbaiki | uang terbuang |

**Coba dulu tanpa program.** Sebelum memesan tambahan "umur roti", jalankan aturannya dengan stiker warna selama sebulan. Kalau tidak ada yang mematuhinya, programnya juga tidak akan menolong.`
    }
  ]
});
