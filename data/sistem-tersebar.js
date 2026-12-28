/* ============================================================
   sistem-tersebar.js — materi Sistem Tersebar
   (IF21B07, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim dan dari rujukan:

     - van Steen & Tanenbaum, Distributed Systems
     - Martin Kleppmann, Designing Data-Intensive Applications
     - Lamport (1978), "Time, Clocks, and the Ordering of
       Events in a Distributed System"
     - Ongaro & Ousterhout (2014), algoritma Raft
     - Gilbert & Lynch (2002), pembuktian CAP

   Bagian "Dari Proyekku" memakai tugas replica set MongoDB,
   aplikasi laundry, aplikasi verifikasi sertifikat, tokokita
   (Flutter), dan proyek UKPL. Sebagian besar proyek itu
   berjalan di satu komputer; kalau begitu, teksnya mengatakan
   demikian dan membahas apa yang akan terjadi bila disebar.

   Semua contoh kode adalah SIMULASI satu proses dengan
   pembangkit acak berbenih tetap, bukan jaringan sungguhan.
   Isi `output` disalin dari hasil eksekusinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - RPC, Layanan Mikro, Antrean Pesan & Pemutus Arus
   - P2P, Gosip, CRDT & MapReduce
   ============================================================ */

TOPICS.push({
  id: 'tersebar-kegagalan',
  judul: 'Sistem Tersebar & Kegagalan Parsial',
  kategori: 'tersebar',
  tag: ['sistem tersebar', 'kegagalan parsial', 'timeout', 'retry', 'idempotensi', 'backoff', 'RPC'],
  ringkas: 'Begitu program berbicara lewat jaringan, sebagian sistem bisa rusak sementara sisanya tetap berjalan; batas waktu, percobaan ulang, dan kunci idempotensi adalah cara hidup dengan kenyataan itu.',

  fungsi: `**Membuat program yang tetap benar walaupun jaringan putus, server mati, atau jawabannya hilang di tengah jalan.**

Terpakai di:

- **Aplikasi mobile** — sinyal hilang tepat saat tombol "Bayar" ditekan
- **Integrasi layanan** — memanggil gerbang pembayaran, WhatsApp, atau peta
- **Microservice** — satu permintaan melewati banyak layanan
- **Basis data tereplikasi** — salah satu server mati, yang lain harus melanjutkan`,

  feynman: {
    inti: `Kamu mengirim surat berisi uang ke temanmu dan meminta balasan. Seminggu berlalu, tidak ada kabar. Apa yang terjadi?

Mungkin suratmu hilang. Mungkin temanmu sudah menerimanya, tetapi **surat balasannya** yang hilang. Dari tempatmu, keduanya terlihat **persis sama**: hening.

Kalau kamu mengirim uang lagi, temanmu mungkin menerima dua kali. Kalau tidak, mungkin ia tidak menerima sama sekali. Itulah kesulitan utama sistem tersebar.

Jalan keluarnya: tulis **nomor unik** di suratnya, misalnya "Kiriman nomor 77". Kamu boleh mengirim ulang berkali-kali, dan temanmu cukup mengabaikan nomor yang sudah pernah ia terima. Dengan nomor itu, mengirim ulang menjadi **aman**.`,
    istilah: [
      { awam: 'sebagian rusak, sebagian jalan', teknis: 'kegagalan parsial' },
      { awam: 'batas menunggu balasan', teknis: 'timeout' },
      { awam: 'nomor kiriman yang unik', teknis: 'kunci idempotensi' },
      { awam: 'diulang berapa kali pun hasilnya sama', teknis: 'idempoten' },
      { awam: 'jeda makin lama, ditambah acakan', teknis: 'exponential backoff dengan jitter' }
    ],
    uji: [
      'Kenapa "waktu habis" tidak berarti "gagal"?',
      'Kenapa menghapus produk nomor 5 aman diulang, sedangkan menambah produk tidak?',
      'Apa gunanya acakan pada jeda percobaan ulang?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat pemanggilan jaringan yang aman diulang.',
    alat: ['Klien HTTP apa pun', 'Basis data dengan batasan UNIQUE', 'Mode pesawat di HP untuk menguji'],
    langkah: [
      { judul: 'Pasang batas waktu',
        isi: `Setiap pemanggilan jaringan harus punya batas waktu. Tanpanya, satu server yang diam bisa membuat aplikasi menunggu selamanya.` },
      { judul: 'Pisahkan galat yang boleh diulang',
        isi: `Waktu habis dan kode 503 boleh diulang. Kode 400 atau 422 tidak, karena hasilnya akan sama.` },
      { judul: 'Buat kunci idempotensi di klien',
        isi: `Buat UUID **saat formulir dibuka**, bukan saat tombol ditekan. Kirim kunci yang sama pada setiap percobaan ulang.` },
      { judul: 'Simpan kuncinya di server',
        isi: `Beri batasan UNIQUE pada kolom kunci, dan simpan dalam transaksi yang sama dengan datanya. Kalau kuncinya sudah ada, kembalikan jawaban yang lama.` },
      { judul: 'Batasi dan acak percobaan ulang',
        isi: `Maksimum beberapa kali, dengan jeda yang berlipat dua dan diacak.` }
    ],
    cek: [
      'Tidak ada pemanggilan jaringan tanpa batas waktu',
      'Percobaan ulang tidak menghasilkan data ganda',
      'Mematikan jaringan di tengah proses sudah diuji',
      'Pengguna melihat status "belum pasti", bukan "gagal", saat waktu habis'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa jaringan bukan pemanggilan fungsi biasa',

  konsep: `
**Apa itu sistem tersebar?**

Kumpulan komputer yang berdiri sendiri tetapi terlihat sebagai satu sistem bagi penggunanya. Ciri pembedanya ada tiga: komponennya bekerja **bersamaan**, tidak punya **jam bersama**, dan bisa **gagal sendiri-sendiri**.

**Kegagalan parsial**

Di satu komputer, program biasanya jalan atau mati seluruhnya. Di sistem tersebar, sebagian bisa mati tanpa diketahui bagian lain. Klien tidak bisa membedakan server yang mati, server yang lambat, dan jaringan yang putus.

**Anggapan yang keliru tentang jaringan**

Daftar ini dikenal sebagai fallacies of distributed computing. Beberapa di antaranya:

- jaringan selalu andal
- jedanya nol
- lebar pitanya tak terbatas
- jaringannya aman
- susunannya tidak berubah

**Tiga jaminan pengiriman**

- **Paling banyak sekali** — tidak pernah diulang; pesan bisa hilang
- **Paling sedikit sekali** — diulang sampai dijawab; pesan bisa ganda
- **Efeknya tepat sekali** — paling sedikit sekali, ditambah penerima yang idempoten

Jaringan sendiri tidak bisa menjamin pesan diterima tepat sekali. Yang bisa dijamin adalah **efeknya** terjadi satu kali.

**REST dan RPC**

RPC membuat pemanggilan jarak jauh terlihat seperti fungsi biasa. Itu nyaman, tetapi menyembunyikan kenyataan bahwa pemanggilannya bisa lambat atau tidak dijawab. Di HTTP, metode GET, PUT, dan DELETE dirancang idempoten, sedangkan POST tidak.

**Badai percobaan ulang**

Kalau semua klien mengulang bersamaan, server yang baru pulih langsung tumbang lagi. Jeda yang diacak menyebarkan bebannya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Server: kunci yang sama tidak dikerjakan dua kali
if kunci in jawaban:
    return jawaban[kunci]        # balas dengan hasil yang lama
hasil = simpan_produk(nama)
jawaban[kunci] = hasil           # di basis data: transaksi yang sama
return hasil

# Klien: jeda berlipat dua dan diacak penuh
jeda = random.uniform(0, 1.0 * 2 ** percobaan)`,
      penjelasan: `
**Bagian 1**: dengan sekali kirim, 958 dari 1.000 produk tersimpan, tetapi klien hanya yakin pada 914. Jadi ada **44 produk yang tersimpan padahal klien mengira gagal**. Mengulang tanpa kunci menyelamatkan semuanya, tetapi menghasilkan 51 baris ganda. Dengan kunci idempotensi, semuanya tersimpan tepat satu kali.

**Bagian 3**: tanpa acakan, 500 klien menyerbu di saat yang sama. Dengan acakan, puncaknya turun ke 80 permintaan per 100 ms.

**Bagian 4**: sepuluh layanan yang masing-masing tersedia 99,9% dan dipanggil berurutan hanya memberi ketersediaan 99,00%. Hitungannya menganggap kegagalan setiap layanan saling bebas.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Kegagalan parsial: jawaban hilang, percobaan
# ulang, kunci idempotensi, dan backoff + jitter.
# Jaringan disimulasikan dengan pembangkit acak.
# ============================================
import random


class Server:
    def __init__(self, pakai_kunci):
        self.pakai_kunci = pakai_kunci
        self.produk = []            # isi "tabel produk"
        self.jawaban = {}           # kunci idempotensi -> jawaban

    def tambah(self, nama, kunci):
        if self.pakai_kunci and kunci in self.jawaban:
            return self.jawaban[kunci]
        self.produk.append(nama)
        hasil = len(self.produk)
        self.jawaban[kunci] = hasil
        return hasil


def kirim(server, nama, kunci, acak, hilang, coba_maks):
    """Satu operasi dari sisi klien. True jika klien tahu berhasil."""
    for _ in range(coba_maks):
        if acak.random() < hilang:       # permintaan hilang di jalan
            continue
        server.tambah(nama, kunci)
        if acak.random() < hilang:       # jawabannya yang hilang
            continue
        return True
    return False


print("1) 1.000 produk dikirim, 5% pesan hilang tiap arah")
for ket, coba, kunci in (("sekali kirim", 1, False),
                         ("ulang maks 5, tanpa kunci", 5, False),
                         ("ulang maks 5, dengan kunci", 5, True)):
    acak = random.Random(21)
    s = Server(kunci)
    yakin = sum(kirim(s, f"P{i}", i, acak, 0.05, coba)
                for i in range(1000))
    ganda = len(s.produk) - len(set(s.produk))
    print(f"  {ket:<26}: yakin {yakin:4}, tersimpan"
          f" {len(set(s.produk)):4}, ganda {ganda:2}")

print("\n2) Dari sisi klien, tiga kejadian ini terlihat SAMA")
for k in ("permintaan hilang di jalan", "server mati saat mengerjakan",
          "server selesai, jawabannya hilang"):
    print(f"  {k:<34} -> 'waktu habis'")

print("\n3) 500 klien mencoba ulang setelah server pulih")


def puncak(jitter):
    acak = random.Random(4)
    ember = {}
    for _ in range(500):
        t = 0.0
        for ke in range(5):
            jeda = 1.0 * 2 ** ke         # 1, 2, 4, 8, 16 detik
            t += acak.uniform(0, jeda) if jitter else jeda
            slot = int(t * 10)           # ember 100 ms
            ember[slot] = ember.get(slot, 0) + 1
    return max(ember.values())


print(f"  backoff tanpa jitter : puncak {puncak(False)} permintaan"
      " per 100 ms")
print(f"  backoff + jitter     : puncak {puncak(True)} permintaan"
      " per 100 ms")

print("\n4) Ketersediaan berantai (tiap layanan 99,9%)")
for n in (1, 5, 10, 30):
    a = 0.999 ** n
    print(f"  {n:2} layanan berurutan: {a:.2%}, mati"
          f" {(1 - a) * 30 * 24 * 60:6.0f} menit per bulan")`
  },

  output: `1) 1.000 produk dikirim, 5% pesan hilang tiap arah
  sekali kirim              : yakin  914, tersimpan  958, ganda  0
  ulang maks 5, tanpa kunci : yakin 1000, tersimpan 1000, ganda 51
  ulang maks 5, dengan kunci: yakin 1000, tersimpan 1000, ganda  0

2) Dari sisi klien, tiga kejadian ini terlihat SAMA
  permintaan hilang di jalan         -> 'waktu habis'
  server mati saat mengerjakan       -> 'waktu habis'
  server selesai, jawabannya hilang  -> 'waktu habis'

3) 500 klien mencoba ulang setelah server pulih
  backoff tanpa jitter : puncak 500 permintaan per 100 ms
  backoff + jitter     : puncak 80 permintaan per 100 ms

4) Ketersediaan berantai (tiap layanan 99,9%)
   1 layanan berurutan: 99.90%, mati     43 menit per bulan
   5 layanan berurutan: 99.50%, mati    216 menit per bulan
  10 layanan berurutan: 99.00%, mati    430 menit per bulan
  30 layanan berurutan: 97.04%, mati   1277 menit per bulan`,

  proyek: [
    {
      nama: 'Laundry: pembayaran yang belum aman diulang (proyek MPI kelompok)',
      isi: `Fungsi pembayaran di aplikasi laundry memeriksa dulu apakah tagihan sudah lunas, lalu menjalankan transaksi yang mengubah status, mencatat pembayaran, dan menambah poin pelanggan. Untuk pemakaian normal, itu bekerja.

Celahnya ada pada **jarak** antara pemeriksaan dan transaksi. Kalau tombol ditekan dua kali dengan cepat, dua permintaan bisa sama-sama membaca "belum lunas" sebelum salah satunya selesai. Keduanya lalu mencatat pembayaran, dan poinnya bertambah dua kali. Tabel pembayarannya juga tidak punya batasan UNIQUE pada kolom \`invoice_id\`, jadi basis data tidak akan menolaknya. Ini hasil membaca kode, belum diuji langsung.

Perbaikannya kecil:

1. Ambil ulang tagihan **di dalam** transaksi dengan \`lockForUpdate()\`, lalu periksa statusnya di sana.
2. Tambahkan batasan UNIQUE pada \`invoice_id\` sebagai pengaman terakhir, selama satu tagihan memang hanya dibayar satu kali.`
    },
    {
      nama: 'Tokokita dan aplikasi cuaca: dengan dan tanpa batas waktu (praktikum Mobile)',
      isi: `Dua aplikasi Flutter-ku memperlihatkan perbedaannya. Aplikasi cuaca memakai \`.timeout(const Duration(seconds: 15))\`, jadi kalau server diam, pengguna mendapat pesan setelah 15 detik.

Di tokokita, kelas \`Api\` hanya menangkap \`SocketException\` dan tidak memasang batas waktu. Kalau server menerima koneksi tetapi tidak pernah menjawab, permintaannya bisa menggantung lama. Kalau jawaban POST hilang, pengguna wajar menekan simpan lagi, dan produknya masuk dua kali.

Perbaikannya: tambahkan batas waktu yang sama, dan kirim kunci idempotensi yang dibuat saat formulir dibuka.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memperlakukan waktu habis sebagai kegagalan pasti.',
      kenapa: 'Server mungkin sudah menyelesaikan pekerjaannya, dan hanya jawabannya yang hilang.',
      benar: 'Anggap statusnya belum diketahui. Periksa ulang, atau ulangi dengan kunci yang sama.'
    },
    {
      salah: 'Mengulang POST begitu saja saat galat.',
      kenapa: 'Setiap percobaan bisa membuat baris baru.',
      benar: 'Sertakan kunci idempotensi dan batasan UNIQUE di server.'
    },
    {
      salah: 'Mengulang terus tanpa jeda.',
      kenapa: 'Ribuan klien yang mengulang bersamaan menahan server tetap tumbang.',
      benar: 'Batasi jumlahnya, lipatgandakan jedanya, dan acak.'
    },
    {
      salah: 'Membuat kunci baru pada setiap percobaan.',
      kenapa: 'Server menganggapnya operasi yang berbeda, sehingga kuncinya tidak berguna.',
      benar: 'Satu niat pengguna, satu kunci, untuk semua percobaan ulang.'
    }
  ],

  analogi: `Bayangkan **memesan makanan lewat telepon** dan sambungannya putus setelah kamu menyebut pesanan.

Apakah pesananmu tercatat? Kamu tidak tahu. Kalau menelepon lagi dan memesan ulang, mungkin datang dua porsi. Kalau diam saja, mungkin tidak datang apa-apa.

Pelanggan yang cerdik berkata, "Ini Budi, pesanan yang tadi terputus, sudah tercatat belum?" Nama dan pesanan yang sama itu berfungsi sebagai **kunci idempotensi**. Warung cukup melihat catatannya, lalu menjawab tanpa membuat pesanan kedua.`,

  latihan: [
    'Tentukan mana yang idempoten: "set stok = 5", "kurangi stok 1", "hapus keranjang", "kirim email". Jelaskan.',
    'Rancang tabel untuk menyimpan kunci idempotensi. Kolom apa saja yang diperlukan, dan kapan barisnya boleh dihapus?',
    'Ubah simulasi agar 20% pesan hilang. Berapa percobaan ulang yang dibutuhkan supaya 99,9% operasi diketahui berhasil?',
    'Sebuah halaman memanggil 8 layanan berurutan, masing-masing tersedia 99,5%. Hitung ketersediaannya.'
  ],
  kunci: [
    {
      petunjuk: 'Jalankan dua kali di kepalamu. Apakah keadaannya sama dengan dijalankan sekali?',
      jawab: `| Perintah | Idempoten? | Alasan |
|---|---|---|
| set stok = 5 | **ya** | diulang berapa kali pun, stoknya tetap 5 |
| kurangi stok 1 | **tidak** | dua kali berarti berkurang 2 |
| hapus keranjang | **ya** | yang sudah kosong tetap kosong |
| kirim email | **tidak** | orangnya menerima dua email |

**"Ya" pada baris ketiga** berlaku untuk keadaannya, bukan untuk jawabannya. Penghapusan kedua mungkin dijawab "tidak ditemukan". Klien harus menganggap itu sebagai berhasil.

**Membuat yang tidak idempoten menjadi idempoten:** beri setiap permintaan sebuah nomor, lalu simpan nomor yang sudah dikerjakan. "Kurangi stok 1 **untuk pesanan 871**" boleh datang sepuluh kali.

**"Set stok = 5" punya bahaya lain:** kalau datang terlambat, ia menimpa nilai yang lebih baru. Idempoten tidak berarti aman ditukar urutannya.`
    },
    {
      petunjuk: 'Simpan kuncinya, sidik jari permintaannya, dan jawabannya. Berapa lama klien masih mungkin mengulang?',
      bahasa: 'sql',
      kode: `CREATE TABLE idempotensi (
  kunci      CHAR(36)   NOT NULL,
  pengguna   INT        NOT NULL,
  sidik      CHAR(64)   NOT NULL,
  status     ENUM('diproses','selesai') NOT NULL DEFAULT 'diproses',
  jawaban    JSON       NULL,
  dibuat     DATETIME   NOT NULL,
  PRIMARY KEY (pengguna, kunci),
  INDEX (dibuat)
);
INSERT INTO idempotensi VALUES (7001, 7, SHA2('gula,2', 256), 'diproses', NULL, '2026-12-29 10:00:00');
UPDATE idempotensi SET status = 'selesai', jawaban = '{"pesanan": 871}' WHERE pengguna = 7 AND kunci = '7001';
INSERT IGNORE INTO idempotensi VALUES (7001, 7, SHA2('gula,2', 256), 'diproses', NULL, '2026-12-29 10:00:04');
SELECT ROW_COUNT() AS baris_baru;
SELECT status, jawaban, sidik = SHA2('gula,2', 256) AS isi_sama, sidik = SHA2('gula,9', 256) AS isi_lain FROM idempotensi;`,
      keluaran: `+------------+
| baris_baru |
+------------+
|          0 |
+------------+
+---------+------------------+----------+----------+
| status  | jawaban          | isi_sama | isi_lain |
+---------+------------------+----------+----------+
| selesai | {"pesanan": 871} |        1 |        0 |
+---------+------------------+----------+----------+`,
      catatan: `**Kegunaan setiap kolom:**

- \`kunci\` dan \`pengguna\`: kunci utamanya. Basis datanya yang menolak kembarannya, bukan kodemu
- \`sidik\`: hash isi permintaan. Kalau kunci yang sama dipakai untuk isi yang berbeda, tolak
- \`status\`: permintaan kedua bisa datang saat yang pertama belum selesai. Jawab "sedang diproses"
- \`jawaban\`: dikirim ulang apa adanya

**Kapan dihapus:** setelah klien pasti sudah berhenti mengulang. **24 jam** sampai 7 hari lazim dipakai. Terlalu cepat dihapus berarti ulangan yang terlambat dianggap permintaan baru.

**Yang paling penting:** baris ini dan perubahan datanya harus berada di **satu transaksi**.`
    },
    {
      petunjuk: 'Satu percobaan berhasil kalau permintaannya **dan** jawabannya sampai.',
      jawab: `Peluang satu percobaan: 0,8 × 0,8 = 0,64. Gagalnya 0,36.

Yang dicari: 0,36ⁿ ≤ 0,001, jadi n = ln 0,001 / ln 0,36 = 6,8 → **7 percobaan**, yaitu 6 kali mengulang.`,
      bahasa: 'python',
      kode: `import random
def uji(maks, hilang=.2, n=200_000):
    r = random.Random(1)
    return sum(any(r.random() >= hilang and r.random() >= hilang for _ in range(maks)) for _ in range(n)) / n
for k in (1, 3, 5, 6, 7): print(f"{k} percobaan: rumus {1 - .36 ** k:.3%}, simulasi {uji(k):.3%}")`,
      keluaran: `1 percobaan: rumus 64.000%, simulasi 63.857%
3 percobaan: rumus 95.334%, simulasi 95.276%
5 percobaan: rumus 99.395%, simulasi 99.370%
6 percobaan: rumus 99.782%, simulasi 99.765%
7 percobaan: rumus 99.922%, simulasi 99.909%`,
      catatan: `**Yang masih gagal setelah 7 kali belum tentu tidak tersimpan.** Klien hanya tidak **tahu**. Karena itu tetap dibutuhkan cara menanyakan: "pesanan dengan kunci ini, sudah ada atau belum?"

**20% kehilangan itu sangat buruk.** Kalau jaringanmu seperti itu, mengulang tujuh kali justru menambah bebannya. Cari dulu penyebabnya.`
    },
    {
      petunjuk: 'Semua harus hidup, jadi kalikan.',
      jawab: '0,995⁸ = **96,07%**',
      bahasa: 'python',
      kode: `for a, n in ((.995, 8), (.995, 4), (.999, 8)):
    x = a ** n; print(f"{n} layanan, masing-masing {a:.1%}: {x:.2%}, mati {(1 - x) * 30 * 24:4.1f} jam per bulan")`,
      keluaran: `8 layanan, masing-masing 99.5%: 96.07%, mati 28.3 jam per bulan
4 layanan, masing-masing 99.5%: 98.01%, mati 14.3 jam per bulan
8 layanan, masing-masing 99.9%: 99.20%, mati  5.7 jam per bulan`,
      catatan: `Dari 3,6 jam mati per bulan untuk satu layanan, menjadi lebih dari **28 jam** untuk halamannya.

**Yang bisa dilakukan, dari yang termurah:**

1. Bagian yang tidak wajib boleh hilang. Rekomendasi yang gagal dimuat tidak perlu menggagalkan halaman
2. Simpan jawaban terakhir yang berhasil, lalu tampilkan itu
3. Kurangi banyaknya layanan yang wajib dipanggil

Hitungan ini menganggap kegagalannya tidak berhubungan. Kalau kedelapannya memakai satu basis data yang sama, semuanya mati bersamaan.`
    }
  ]
});

TOPICS.push({
  id: 'tersebar-waktu',
  judul: 'Waktu, Jam Lamport & Vector Clock',
  kategori: 'tersebar',
  tag: ['jam logis', 'Lamport', 'vector clock', 'NTP', 'happened-before', 'konkuren', 'urutan'],
  ringkas: 'Jam di dua komputer tidak pernah benar-benar sama, jadi urutan kejadian tidak boleh ditentukan dari cap waktu; jam logis mencatat sebab-akibatnya, bukan waktunya.',

  fungsi: `**Menentukan kejadian mana yang lebih dulu di antara komputer yang jamnya berbeda.**

Terpakai di:

- **Penyuntingan bersama** — dua orang mengubah kalimat yang sama
- **Basis data tereplikasi** — menemukan dua tulisan yang bertabrakan
- **Log dari banyak server** — merangkai kronologi insiden
- **Aplikasi luring** — menggabungkan perubahan setelah kembali terhubung`,

  feynman: {
    inti: `Dua saksi menulis jam kejadian. Saksi A menulis 10.00, saksi B menulis 09.58. Apakah kejadian B lebih dulu? Belum tentu. Mungkin **jam tangan B terlambat 5 menit**.

Sekarang lupakan jam tangan. Misalnya A mengirim surat, dan B menulis sesuatu **setelah membaca surat itu**. Tanpa jam pun kita yakin: tulisan B terjadi sesudah surat A. Hubungan **sebab-akibat** tidak bisa bohong.

**Jam Lamport** adalah penghitung sederhana. Setiap kejadian menaikkan hitungan. Saat menerima surat, samakan dulu dengan angka terbesar, lalu naikkan. Akibat selalu mendapat angka lebih besar daripada sebabnya.

**Vector clock** mencatat satu angka untuk **setiap orang**, sehingga kita juga tahu kapan dua kejadian tidak saling mengetahui sama sekali.`,
    istilah: [
      { awam: 'jam tangan yang tidak sama', teknis: 'pergeseran jam (clock skew)' },
      { awam: 'sebab mendahului akibat', teknis: 'relasi happened-before' },
      { awam: 'penghitung yang ikut naik saat menerima surat', teknis: 'jam Lamport' },
      { awam: 'catatan angka untuk setiap orang', teknis: 'vector clock' },
      { awam: 'dua kejadian yang tidak saling tahu', teknis: 'konkuren' }
    ],
    uji: [
      'Kenapa cap waktu yang lebih besar tidak berarti kejadiannya lebih akhir?',
      'Apa yang bisa diketahui vector clock tetapi tidak bisa diketahui jam Lamport?',
      'Apa arti konkuren? Apakah harus terjadi pada detik yang sama?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengurutkan kejadian dari beberapa komputer dan menemukan perubahan yang bertabrakan.',
    alat: ['Python', 'Kertas untuk diagram ruang-waktu'],
    langkah: [
      { judul: 'Gambar diagram ruang-waktu',
        isi: `Satu garis mendatar untuk setiap proses, titik untuk kejadian, dan panah miring untuk pesan.` },
      { judul: 'Isi jam Lamport',
        isi: `Setiap kejadian menaikkan penghitung. Saat menerima, ambil yang terbesar antara penghitung sendiri dan yang ada di pesan, lalu tambah 1.` },
      { judul: 'Isi vector clock',
        isi: `Setiap proses hanya menaikkan angkanya sendiri. Saat menerima, ambil yang terbesar untuk setiap posisi dulu.` },
      { judul: 'Bandingkan pasangan kejadian',
        isi: `Kalau semua angka V(a) lebih kecil atau sama dengan V(b) dan keduanya berbeda, a terjadi sebelum b. Kalau tidak ada yang lebih kecil, keduanya konkuren.` },
      { judul: 'Tentukan cara menyelesaikan tabrakan',
        isi: `Pilih satu aturan: tanya pengguna, gabungkan isinya, atau pilih salah satu dengan sadar bahwa yang lain hilang.` }
    ],
    cek: [
      'Setiap pesan membawa jam pengirimnya',
      'Penerima mengambil nilai terbesar sebelum menaikkan',
      'Kejadian konkuren dikenali, bukan dipaksa berurutan',
      'Cap waktu dinding hanya dipakai untuk ditampilkan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — urutan tanpa jam bersama',

  konsep: `
**Kenapa jam komputer berbeda?**

Kristal di setiap komputer bergetar dengan laju yang sedikit berbeda, sehingga jamnya bergeser terus. NTP menyelaraskannya lewat jaringan, dengan ketelitian yang umumnya beberapa milidetik sampai puluhan milidetik di internet. Jam dinding juga bisa **mundur** saat dikoreksi.

**Dua jenis jam di komputer**

- **Jam dinding** — tanggal dan pukul; bisa melompat. Dipakai untuk ditampilkan.
- **Jam monotonik** — hanya bergerak maju; dipakai untuk mengukur lama waktu di satu komputer.

**Menyelaraskan jam**

Dari empat cap waktu, taksiran selisih jamnya ((t2 - t1) + (t3 - t4)) / 2. Rumus ini menganggap waktu pergi sama dengan waktu pulang. Galatnya paling besar setengah dari waktu bolak-balik.

**Relasi happened-before**

a terjadi sebelum b jika salah satu benar:

1. keduanya di proses yang sama, dan a lebih dulu
2. a adalah pengiriman pesan, dan b penerimaannya
3. ada kejadian c di antaranya: a sebelum c, dan c sebelum b

Kalau tidak ada hubungan ke dua arah, keduanya **konkuren**.

**Lamport dan vector clock**

| Sifat | Jam Lamport | Vector clock |
|---|---|---|
| Ukuran | satu angka | satu angka per proses |
| a sebelum b menjamin L(a) lebih kecil | ya | ya |
| L(a) lebih kecil menjamin a sebelum b | **tidak** | ya |
| Mengenali kejadian konkuren | tidak | ya |

**Tulisan terakhir menang**

Banyak sistem menyelesaikan tabrakan dengan memilih cap waktu terbesar (last write wins). Cara ini mudah, tetapi diam-diam membuang salah satu perubahan, dan bisa memilih yang salah kalau jamnya bergeser.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Jam Lamport
if jenis == "terima":
    L = max(L, L_pesan)
L += 1

# Vector clock untuk proses ke-i
if jenis == "terima":
    V = [max(a, b) for a, b in zip(V, V_pesan)]
V[i] += 1

# a terjadi sebelum b?
all(x <= y for x, y in zip(Va, Vb)) and Va != Vb`,
      penjelasan: `
**Bagian 1**: kalau waktu pergi dan pulang sama-sama 40 ms, taksiran jamnya tepat. Kalau pulangnya 120 ms, taksirannya meleset 40 ms, masih di bawah batas setengah RTT yaitu 80 ms.

**Bagian 2**: jam server B tertinggal 80 ms, sehingga tulisan yang sebenarnya **lebih akhir** mendapat cap waktu lebih kecil dan terbuang.

**Bagian 4**: e3 punya L = 1 dan e4 punya L = 3, padahal keduanya konkuren. Jam Lamport tidak bisa memberi tahu itu, sedangkan vector clock bisa.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Waktu di sistem tersebar: menyelaraskan jam,
# jam Lamport, dan vector clock.
# ============================================

print("1) Menyelaraskan jam dengan empat cap waktu (cara NTP)")
# klien tertinggal 250 ms; perjalanan pergi 40 ms, pulang bervariasi
for pulang in (40, 60, 120):
    benar = 250
    t1 = 1000                              # jam klien saat kirim
    t2 = t1 + benar + 40                   # jam server saat terima
    t3 = t2 + 5                            # jam server saat balas
    t4 = t3 - benar + pulang               # jam klien saat terima
    geser = ((t2 - t1) + (t3 - t4)) / 2
    rtt = (t4 - t1) - (t3 - t2)
    print(f"  pulang {pulang:3} ms: taksiran {geser:5.1f} (benar {benar}),"
          f" galat {abs(geser - benar):4.1f}, RTT/2 {rtt / 2:.0f}")

print("\n2) Jam dinding bisa membalik urutan kejadian")
# jam server B tertinggal 80 ms dari A
kejadian = [("A menulis stok = 5", 1000, 0),
            ("B menulis stok = 4", 1050, -80)]
for nama, nyata, geser in kejadian:
    print(f"  {nama}: waktu nyata {nyata}, cap waktu {nyata + geser}")
menang = max(kejadian, key=lambda k: k[1] + k[2])
print(f"  'tulisan terakhir menang' memilih: {menang[0]}  <- keliru")

# ---------- Lamport dan vector clock ----------
# (proses, jenis, id pesan)
URUTAN = [("A", "lokal", None), ("A", "kirim", "m1"),
          ("C", "lokal", None), ("B", "terima", "m1"),
          ("B", "kirim", "m2"), ("C", "terima", "m2"),
          ("A", "lokal", None)]
PROSES = "ABC"
lam = dict.fromkeys(PROSES, 0)
vec = {p: [0, 0, 0] for p in PROSES}
pesan, catatan = {}, []
for nomor, (p, jenis, m) in enumerate(URUTAN, 1):
    i = PROSES.index(p)
    if jenis == "terima":
        l, v = pesan[m]
        lam[p] = max(lam[p], l)
        vec[p] = [max(a, b) for a, b in zip(vec[p], v)]
    lam[p] += 1
    vec[p][i] += 1
    if jenis == "kirim":
        pesan[m] = (lam[p], vec[p][:])
    catatan.append((f"e{nomor}", p, jenis, m, lam[p], vec[p][:]))

print("\n3) Jam Lamport (L) dan vector clock (V)")
for nama, p, jenis, m, l, v in catatan:
    print(f"  {nama} {p} {jenis:<6} {m or '-':<3} L={l}  V={v}")


def hubungan(a, b):
    va, vb = a[5], b[5]
    if all(x <= y for x, y in zip(va, vb)) and va != vb:
        return "terjadi sebelum"
    if all(x >= y for x, y in zip(va, vb)) and va != vb:
        return "terjadi sesudah"
    return "bersamaan (konkuren) dengan"


print("\n4) Apa yang bisa disimpulkan?")
for x, y in ((1, 5), (2, 3), (6, 5)):
    a, b = catatan[x], catatan[y]
    print(f"  {a[0]} (L={a[4]}) {hubungan(a, b)} {b[0]} (L={b[4]})")
print("  L lebih kecil TIDAK berarti lebih dulu; vector clock tahu")`
  },

  output: `1) Menyelaraskan jam dengan empat cap waktu (cara NTP)
  pulang  40 ms: taksiran 250.0 (benar 250), galat  0.0, RTT/2 40
  pulang  60 ms: taksiran 240.0 (benar 250), galat 10.0, RTT/2 50
  pulang 120 ms: taksiran 210.0 (benar 250), galat 40.0, RTT/2 80

2) Jam dinding bisa membalik urutan kejadian
  A menulis stok = 5: waktu nyata 1000, cap waktu 1000
  B menulis stok = 4: waktu nyata 1050, cap waktu 970
  'tulisan terakhir menang' memilih: A menulis stok = 5  <- keliru

3) Jam Lamport (L) dan vector clock (V)
  e1 A lokal  -   L=1  V=[1, 0, 0]
  e2 A kirim  m1  L=2  V=[2, 0, 0]
  e3 C lokal  -   L=1  V=[0, 0, 1]
  e4 B terima m1  L=3  V=[2, 1, 0]
  e5 B kirim  m2  L=4  V=[2, 2, 0]
  e6 C terima m2  L=5  V=[2, 2, 2]
  e7 A lokal  -   L=3  V=[3, 0, 0]

4) Apa yang bisa disimpulkan?
  e2 (L=2) terjadi sebelum e6 (L=5)
  e3 (L=1) bersamaan (konkuren) dengan e4 (L=3)
  e7 (L=3) bersamaan (konkuren) dengan e6 (L=5)
  L lebih kecil TIDAK berarti lebih dulu; vector clock tahu`,

  proyek: [
    {
      nama: 'Verifikasi sertifikat: urutan dari rantai, bukan dari jam (tugas Keamanan Informasi)',
      isi: `Setiap blok di aplikasi verifikasi sertifikatku menyimpan \`timestamp\` dari \`time.time()\`, tetapi urutan rantainya **tidak** ditentukan olehnya. Yang menentukan adalah \`index\` dan \`previous_hash\`. Fungsi \`validasi()\` juga tidak pernah membandingkan cap waktu.

Itu pilihan yang tepat. Jam laptop bisa dikoreksi mundur, sehingga blok 7 mungkin punya cap waktu lebih kecil daripada blok 6. Rantainya tetap sah, karena blok 7 memuat hash blok 6, dan hash itu hanya bisa diketahui **setelah** blok 6 ada. Jadi \`previous_hash\` adalah bukti sebab-akibat, persis seperti pesan di jam Lamport.

Cap waktu di blok sebaiknya dibaca sebagai keterangan, bukan bukti kapan sertifikat diterbitkan.`
    },
    {
      nama: 'GTAVerse: dua log, satu jam (proyek UKPL kelompok)',
      isi: `Pada uji beban, hasil JMeter dan catatan pemantauan CPU, RAM, dan jumlah \`php-cgi\` dicocokkan berdasarkan waktu. Pencocokan itu wajar karena beban dan servernya berjalan di **laptop yang sama**, jadi keduanya memakai jam yang sama.

Kalau pengujiannya diulang dengan JMeter di komputer lain, kedua log tidak boleh langsung digabung. Selaraskan dulu jamnya dengan NTP, catat selisihnya di awal dan akhir uji, dan jangan menarik kesimpulan dari perbedaan yang lebih kecil daripada selisih jam itu.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengurutkan kejadian dari beberapa server memakai cap waktu.',
      kenapa: 'Selisih jam puluhan milidetik cukup untuk membalik urutannya.',
      benar: 'Pakai jam logis, nomor versi, atau urutan dari satu pemimpin.'
    },
    {
      salah: 'Menganggap L(a) lebih kecil berarti a lebih dulu.',
      kenapa: 'Jam Lamport hanya menjamin arah sebaliknya.',
      benar: 'Pakai vector clock kalau perlu membedakan urutan dari konkuren.'
    },
    {
      salah: 'Mengukur lama proses dengan jam dinding.',
      kenapa: 'Jam dinding bisa dikoreksi di tengah pengukuran, bahkan memberi durasi negatif.',
      benar: 'Pakai jam monotonik, misalnya time.monotonic() atau time.perf_counter() di Python.'
    },
    {
      salah: 'Memakai "tulisan terakhir menang" tanpa sadar akibatnya.',
      kenapa: 'Salah satu perubahan hilang tanpa pemberitahuan.',
      benar: 'Pakai hanya untuk data yang boleh hilang, atau simpan kedua versi untuk digabungkan.'
    }
  ],

  analogi: `Bayangkan **grup chat keluarga** yang jam HP anggotanya berbeda-beda.

Pesan "Oke, aku yang jemput" jelas ditulis setelah "Siapa bisa jemput?", walaupun jam di HP pengirimnya menunjukkan sebaliknya. **Isi balasannya** membuktikan urutannya.

Tetapi kalau dua orang menulis "Aku yang jemput" hampir bersamaan tanpa melihat pesan satu sama lain, tidak ada yang lebih dulu. Keduanya **konkuren**. Tidak ada gunanya memperdebatkan jam; yang diperlukan adalah **menyelesaikan tabrakannya**.`,

  latihan: [
    'Tiga proses bertukar 4 pesan. Gambar diagramnya, lalu isi jam Lamport dan vector clock untuk setiap kejadian.',
    'Diberikan V(a) = [2, 1, 0] dan V(b) = [1, 3, 0]. Apa hubungan keduanya?',
    'Server menjawab dengan t1 = 100, t2 = 180, t3 = 190, t4 = 150. Hitung taksiran selisih jam dan galat maksimumnya.',
    'Dua orang mengubah catatan yang sama saat luring. Rancang cara menggabungkannya tanpa menghilangkan data.'
  ],
  kunci: [
    {
      petunjuk: 'Gambar tiga garis, satu untuk setiap proses. Setiap menerima pesan: ambil yang lebih besar, lalu tambah satu.',
      jawab: `Digambar dari atas ke bawah, satu baris untuk satu kejadian. Tanda \`>m1\` berarti mengirim, \`m1>\` berarti menerima.`,
      bahasa: 'python',
      kode: `P = "ABC"
print("  ".join(f"{q:<8}" for q in P))
K = [("a1", "A", None, None), ("a2", "A", "m1", None), ("c1", "C", "m3", None), ("b1", "B", None, "m1"), ("b2", "B", "m2", None),
     ("b3", "B", None, "m3"), ("c2", "C", None, "m2"), ("c3", "C", "m4", None), ("a3", "A", None, "m4")]
L, V, pesan, hasil = dict.fromkeys(P, 0), {p: [0, 0, 0] for p in P}, {}, {}
for nama, p, kirim, terima in K:
    if terima: l, v = pesan[terima]; L[p] = max(L[p], l); V[p] = [max(a, b) for a, b in zip(V[p], v)]
    L[p] += 1; V[p][P.index(p)] += 1
    if kirim: pesan[kirim] = (L[p], V[p][:])
    hasil[nama] = V[p][:]
    isi = f"{nama} >{kirim}" if kirim else f"{terima}> {nama}" if terima else nama
    print("  ".join(f"{isi if q == p else '|':<8}" for q in P), f"L={L[p]}  V={V[p]}")
def hubungan(x, y):
    a, b = hasil[x], hasil[y]
    return f"{x} sebelum {y}" if all(i <= j for i, j in zip(a, b)) else f"{y} sebelum {x}" if all(i >= j for i, j in zip(a, b)) else f"{x} dan {y} konkuren"
print(hubungan("a1", "c2"), "|", hubungan("b3", "c2"), "|", hubungan("c1", "b2"))`,
      keluaran: `A         B         C       
a1        |         |        L=1  V=[1, 0, 0]
a2 >m1    |         |        L=2  V=[2, 0, 0]
|         |         c1 >m3   L=1  V=[0, 0, 1]
|         m1> b1    |        L=3  V=[2, 1, 0]
|         b2 >m2    |        L=4  V=[2, 2, 0]
|         m3> b3    |        L=5  V=[2, 3, 1]
|         |         m2> c2   L=5  V=[2, 2, 2]
|         |         c3 >m4   L=6  V=[2, 2, 3]
m4> a3    |         |        L=7  V=[3, 2, 3]
a1 sebelum c2 | b3 dan c2 konkuren | c1 dan b2 konkuren`,
      catatan: `**Perhatikan b3 dan c2.** Jam Lamport keduanya sama, dan memang tidak ada hubungan di antara keduanya.

**Perhatikan c1 dan b2.** Lamport-nya 1 dan 4, sehingga terlihat berurutan. Vector clock menunjukkan keduanya konkuren.`
    },
    {
      petunjuk: 'Bandingkan setiap posisinya. Apakah salah satunya selalu lebih kecil atau sama?',
      jawab: `- Posisi pertama: 2 > 1
- Posisi kedua: 1 < 3
- Posisi ketiga: sama

Tidak ada yang selalu lebih kecil. Keduanya **konkuren**: tidak ada yang memengaruhi yang lain.

**Artinya kalau ini dua versi dari data yang sama:** ada dua orang yang mengubahnya tanpa saling tahu. Sistemnya tidak boleh memilih diam-diam. Simpan keduanya, lalu gabungkan.

**Versi gabungannya** membawa V = [2, 3, 0], ditambah satu di posisi yang menggabungkan. Versi itu lebih baru daripada keduanya.

**Bandingkan dengan** [2, 1, 0] dan [2, 3, 0]. Di sana yang kedua melihat semua yang dilihat yang pertama, jadi aman untuk menimpanya.`
    },
    {
      petunjuk: 'Selisih = ((t2 − t1) + (t3 − t4)) / 2. Galat maksimum = setengah waktu bolak-baliknya.',
      jawab: `- Selisih: ((180 − 100) + (190 − 150)) / 2 = (80 + 40) / 2 = **60**. Jam server lebih maju 60
- Bolak-balik: (150 − 100) − (190 − 180) = 40
- Galat maksimum: 40 / 2 = **20**

Jadi selisih yang sebenarnya ada di antara 40 dan 80.`,
      bahasa: 'python',
      kode: `t1, t2, t3, t4 = 100, 180, 190, 150
geser, rtt = ((t2 - t1) + (t3 - t4)) / 2, (t4 - t1) - (t3 - t2)
print("taksiran", geser, "+-", rtt / 2)
for pergi in (0, 10, 20, 30, 40): print(f"kalau perjalanan pergi {pergi:>2} dan pulang {40 - pergi:>2}: selisih sebenarnya {t2 - t1 - pergi}")`,
      keluaran: `taksiran 60.0 +- 20.0
kalau perjalanan pergi  0 dan pulang 40: selisih sebenarnya 80
kalau perjalanan pergi 10 dan pulang 30: selisih sebenarnya 70
kalau perjalanan pergi 20 dan pulang 20: selisih sebenarnya 60
kalau perjalanan pergi 30 dan pulang 10: selisih sebenarnya 50
kalau perjalanan pergi 40 dan pulang  0: selisih sebenarnya 40`,
      catatan: `**Kenapa ada galat:** rumusnya menganggap pergi dan pulang sama lama. Kita hanya tahu **jumlahnya**, tidak pernah tahu masing-masing.

**Cara memperkecilnya:** tanya beberapa kali, lalu pakai jawaban dengan waktu bolak-balik yang **paling pendek**. Itulah yang dilakukan NTP.`
    },
    {
      petunjuk: 'Simpan versi yang terakhir dilihat keduanya. Lalu bandingkan setiap bagian dengan versi itu.',
      jawab: `**Rancangannya: gabung tiga arah.**

1. Setiap salinan menyimpan **versi asal**, yaitu isi saat terakhir tersinkron
2. Untuk setiap bagian catatan, bandingkan kedua perubahannya dengan versi asal
3. Hanya satu yang berubah → ambil yang berubah
4. Keduanya berubah dengan cara berbeda → **simpan keduanya**, lalu tanyakan`,
      bahasa: 'python',
      kode: `def gabung(asal, a, b):
    hasil, bentrok = {}, []
    for k in sorted(asal.keys() | a.keys() | b.keys()):
        o, x, y = asal.get(k), a.get(k), b.get(k)
        if x == y or y == o: v = x
        elif x == o: v = y
        else: v = f"[A] {x} / [B] {y}"; bentrok.append(k)
        if v is not None: hasil[k] = v
    return hasil, bentrok
asal = {"judul": "Rapat", "jam": "09.00", "tempat": "Lab 1"}
a = {"judul": "Rapat", "jam": "10.00", "tempat": "Lab 1", "catatan": "bawa laptop"}
b = {"judul": "Rapat proyek", "jam": "13.00", "tempat": "Lab 1"}
hasil, bentrok = gabung(asal, a, b)
for k, v in hasil.items(): print(f"{k:<8} {v}")
print("ditanyakan ke pengguna:", bentrok)`,
      keluaran: `catatan  bawa laptop
jam      [A] 10.00 / [B] 13.00
judul    Rapat proyek
tempat   Lab 1
ditanyakan ke pengguna: ['jam']`,
      catatan: `**Yang hilang kalau memakai "tulisan terakhir menang":** seluruh perubahan salah satu orang, termasuk bagian yang tidak bentrok sama sekali.

**Untuk teks panjang,** gabungkan per baris seperti Git, atau pakai struktur data yang memang dirancang untuk itu (CRDT).`
    }
  ]
});

TOPICS.push({
  id: 'tersebar-replikasi',
  judul: 'Replikasi, Konsistensi & CAP',
  kategori: 'tersebar',
  tag: ['replikasi', 'konsistensi', 'kuorum', 'CAP', 'PACELC', 'replica set', 'eventual consistency'],
  ringkas: 'Menyalin data ke beberapa server membuatnya tahan mati dan lebih cepat dibaca, tetapi salinannya bisa berbeda sesaat; kuorum dan CAP menjelaskan pilihan yang harus diambil.',

  fungsi: `**Menjaga data tetap tersedia saat ada server mati, sambil mengatur seberapa segar data yang dibaca.**

Terpakai di:

- **Basis data produksi** — satu primary dengan beberapa secondary
- **Membagi beban baca** — laporan dijalankan di salinan, bukan di server utama
- **Aplikasi lintas wilayah** — salinan data dekat dengan pengguna
- **Penyimpanan awan** — berkas disalin ke beberapa mesin`,

  feynman: {
    inti: `Kamu punya satu buku catatan penting. Supaya aman, temanmu menyimpan **salinannya**. Setiap kali kamu menulis, temanmu harus ikut menyalin.

Ada dua cara. Cara pertama: kamu menulis, lalu **langsung lanjut**, dan temanmu menyalin belakangan. Cepat, tetapi kalau bukumu hilang sebelum disalin, tulisan terakhirmu ikut hilang. Cara kedua: kamu **menunggu temanmu selesai menyalin** sebelum lanjut. Aman, tetapi lebih lambat.

Bagaimana kalau ada orang membaca salinan yang belum diperbarui? Ia mendapat **data basi**.

Sekarang bayangkan telepon kalian putus, dan ada orang yang ingin menulis di buku temanmu. Temanmu harus memilih: **menolak** supaya kedua buku tetap sama, atau **menerima** dengan risiko isinya berbeda. Itulah inti **teorema CAP**.`,
    istilah: [
      { awam: 'buku utama dan buku salinan', teknis: 'primary dan secondary' },
      { awam: 'lanjut tanpa menunggu salinan', teknis: 'replikasi asinkron' },
      { awam: 'membaca salinan yang belum diperbarui', teknis: 'bacaan basi (stale read)' },
      { awam: 'jumlah penyimpan yang harus setuju', teknis: 'kuorum (R dan W)' },
      { awam: 'telepon antarbuku putus', teknis: 'partisi jaringan' }
    ],
    uji: [
      'Kenapa R + W yang lebih besar dari N menjamin bacaan bertemu tulisan terbaru?',
      'Apa yang bisa hilang saat primary mati pada replikasi asinkron?',
      'Kenapa CAP baru memaksa memilih ketika jaringannya terputus?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyiapkan replika, mengamati bacaan basi, dan menguji apa yang terjadi saat primary mati.',
    alat: ['MongoDB', 'Tiga mesin virtual atau kontainer', 'mongosh'],
    langkah: [
      { judul: 'Siapkan tiga anggota',
        isi: `Jalankan tiga \`mongod\` dengan nama replica set yang sama, lalu \`rs.initiate()\` dan \`rs.add()\`. Angka tiga penting, seperti dibahas di topik konsensus.` },
      { judul: 'Tulis dan baca',
        isi: `Tulis di primary, lalu baca dari secondary. Di mongosh, izinkan bacaan dari secondary dengan \`db.getMongo().setReadPref("secondary")\`.` },
      { judul: 'Ukur keterlambatan replikasi',
        isi: `\`rs.printSecondaryReplicationInfo()\` menunjukkan seberapa jauh secondary tertinggal.` },
      { judul: 'Matikan primary',
        isi: `Hentikan prosesnya sambil program terus menulis. Catat berapa lama penulisan gagal dan apakah ada data yang hilang.` },
      { judul: 'Bandingkan jaminan tulis',
        isi: `Ulangi dengan writeConcern \`w: 1\` dan \`w: "majority"\`. Bandingkan kecepatan dan data yang hilang.` }
    ],
    cek: [
      'Aplikasi memakai semua alamat anggota, bukan satu alamat saja',
      'Data penting ditulis dengan jaminan mayoritas',
      'Halaman yang harus segar membaca dari primary',
      'Kematian primary sudah pernah diuji'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — segar, cepat, atau tahan putus',

  konsep: `
**Tiga pola replikasi**

- **Satu pemimpin** — semua tulisan lewat primary, lalu disalin. Paling umum dan paling mudah dipahami.
- **Banyak pemimpin** — beberapa server menerima tulisan. Berguna lintas wilayah, tetapi tabrakan harus diselesaikan.
- **Tanpa pemimpin** — klien menulis ke beberapa server sekaligus dan memakai kuorum.

**Sinkron dan asinkron**

Replikasi asinkron cepat, tetapi tulisan yang sudah dijawab "berhasil" bisa hilang kalau primary mati. Replikasi sinkron aman, tetapi setiap tulisan menunggu salinannya.

**Kuorum**

Dengan N salinan, tulisan menunggu W jawaban dan bacaan menanyai R salinan. Kalau **R + W lebih besar dari N**, kedua kelompok pasti punya minimal satu anggota yang sama, sehingga bacaan bertemu tulisan yang sudah selesai.

**Tingkat konsistensi**

| Tingkat | Jaminan |
|---|---|
| Linearizable | seolah hanya ada satu salinan |
| Kausal | akibat tidak pernah terlihat sebelum sebabnya |
| Baca tulisan sendiri | penulis selalu melihat perubahannya |
| Eventual | kalau tulisan berhenti, semua salinan akhirnya sama |

**Teorema CAP**

Saat jaringan terbelah (P), sistem harus memilih:

- **C (konsistensi)** — sisi yang tidak yakin menolak melayani
- **A (ketersediaan)** — semua sisi tetap melayani, dengan risiko isinya berbeda

CAP sering diringkas "pilih dua dari tiga". Itu menyesatkan, karena jaringan yang terbelah bukan pilihan kita. **PACELC** melengkapinya: saat terbelah (P) pilih A atau C; **kalau tidak (E)**, pilih kecepatan (L) atau konsistensi (C).
`,

  logicSyntax: [
    {
      bahasa: 'js',
      kode: String.raw`// Tulis: tunggu sampai mayoritas anggota menyimpannya
db.jurnal.insertOne(
  { Title: "Contoh" },
  { writeConcern: { w: "majority", wtimeout: 5000 } }
)

// Baca dari secondary: ringan untuk primary, bisa basi
db.jurnal.find().readPref("secondary")

// Seberapa jauh secondary tertinggal?
rs.printSecondaryReplicationInfo()`,
      penjelasan: `
**Bagian 1** mencoba semua pasangan. Dengan N = 3, W = 1, R = 1, hanya 3 dari 9 pasangan yang bertemu. Dengan W = 2 dan R = 2, semuanya bertemu. Perhatikan baris N = 2 dan W = 2: tidak ada satu pun anggota yang boleh mati saat menulis.

**Bagian 2** memakai jeda replikasi tiruan dengan rata-rata 20 ms. Bacaan 10 ms setelah tulisan masih basi 60,1% dari waktu. Setelah 100 ms tinggal 0,6%.

**Bagian 3**: kalau primary mati mendadak, rata-rata 3,50 tulisan yang sudah dijawab "berhasil" ikut hilang. Dengan jaminan mayoritas, tidak ada yang hilang.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Replikasi: bacaan basi, kuorum R + W > N, dan
# tulisan yang hilang saat primary mati.
# ============================================
import random
from itertools import combinations

print("1) Kuorum: apakah bacaan pasti bertemu tulisan terbaru?")
for n, w, r in ((3, 1, 1), (3, 2, 2), (3, 3, 1), (5, 3, 3), (2, 2, 1)):
    simpul = range(n)
    total = temu = 0
    for tulis in combinations(simpul, w):
        for baca in combinations(simpul, r):
            total += 1
            temu += bool(set(tulis) & set(baca))
    print(f"  N={n} W={w} R={r}: {temu:3}/{total:<3} bertemu,"
          f" R+W>N: {'ya' if r + w > n else 'tidak':<5},"
          f" boleh mati: {n - w}")

print("\n2) Bacaan basi dari secondary (replikasi asinkron)")
# jeda replikasi rata-rata 20 ms, ekor sesekali panjang
acak = random.Random(8)
jeda = [acak.expovariate(1 / 20) for _ in range(20000)]
for selang in (0, 10, 50, 100, 200):
    basi = sum(j > selang for j in jeda) / len(jeda)
    print(f"  dibaca {selang:3} ms setelah ditulis: {basi:6.1%} basi")

print("\n3) Primary mati mendadak: tulisan yang sudah 'berhasil'")


def hilang(tunggu_mayoritas):
    acak = random.Random(15)
    jumlah = 0
    for _ in range(2000):                    # 2.000 kali kejadian
        mati = 1000.0
        for t in range(0, 1100, 5):          # satu tulisan per 5 ms
            salin = t + acak.expovariate(1 / 20)
            jawab = salin if tunggu_mayoritas else t
            if jawab < mati:                 # klien menerima "berhasil"
                jumlah += salin >= mati      # belum sampai secondary
    return jumlah / 2000


print(f"  w: 1          -> rata-rata {hilang(False):.2f} tulisan hilang"
      " per kejadian")
print(f"  w: 'majority' -> rata-rata {hilang(True):.2f} tulisan hilang"
      " per kejadian")
print("  harga majority: setiap tulisan menunggu salinan (~20 ms)")`
  },

  output: `1) Kuorum: apakah bacaan pasti bertemu tulisan terbaru?
  N=3 W=1 R=1:   3/9   bertemu, R+W>N: tidak, boleh mati: 2
  N=3 W=2 R=2:   9/9   bertemu, R+W>N: ya   , boleh mati: 1
  N=3 W=3 R=1:   3/3   bertemu, R+W>N: ya   , boleh mati: 0
  N=5 W=3 R=3: 100/100 bertemu, R+W>N: ya   , boleh mati: 2
  N=2 W=2 R=1:   2/2   bertemu, R+W>N: ya   , boleh mati: 0

2) Bacaan basi dari secondary (replikasi asinkron)
  dibaca   0 ms setelah ditulis: 100.0% basi
  dibaca  10 ms setelah ditulis:  60.1% basi
  dibaca  50 ms setelah ditulis:   8.1% basi
  dibaca 100 ms setelah ditulis:   0.6% basi
  dibaca 200 ms setelah ditulis:   0.0% basi

3) Primary mati mendadak: tulisan yang sudah 'berhasil'
  w: 1          -> rata-rata 3.50 tulisan hilang per kejadian
  w: 'majority' -> rata-rata 0.00 tulisan hilang per kejadian
  harga majority: setiap tulisan menunggu salinan (~20 ms)`,

  proyek: [
    {
      nama: 'Replica set MongoDB dua server (UAS Sistem Operasi)',
      isi: `Di UAS Sistem Operasi, aku memasang MongoDB 4.4 di dua server Ubuntu, menggabungkannya sebagai replica set \`rs0\`, lalu menulis program Java yang memasukkan data jurnal dari berkas CSV. Hasilnya diperiksa dengan membaca dari secondary setelah menjalankan \`rs.secondaryOk()\`.

Dibaca lagi dengan bekal topik ini:

- **Yang sudah tepat** — alamat **kedua** server ditulis di URI koneksi. Karena itu driver bisa menemukan primary tanpa peduli server mana yang sedang memegang peran itu.
- **Yang tidak terlihat saat itu** — programnya memakai jaminan tulis bawaan. Di MongoDB 4.4 bawaannya \`w: 1\`, jadi primary menjawab "berhasil" **sebelum** salinannya sampai. Mulai versi 5.0, bawaannya umumnya \`"majority"\`.
- **Pemeriksaannya belum menguji replikasi yang sulit** — data dibaca beberapa saat setelah ditulis, ketika salinannya sudah lama sampai. Itu membuktikan replikasi berjalan, tetapi bukan apa yang terjadi saat primary mati.

Percobaan lanjutannya: matikan primary di tengah impor CSV, lalu bandingkan jumlah baris "Inserted" di layar dengan jumlah dokumen yang tersisa.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap replikasi sebagai cadangan (backup).',
      kenapa: 'Perintah hapus yang keliru ikut disalin ke semua anggota dalam sekejap.',
      benar: 'Tetap buat cadangan terpisah yang bisa dipulihkan ke titik waktu tertentu.'
    },
    {
      salah: 'Menulis lalu langsung membaca dari secondary.',
      kenapa: 'Pengguna melihat datanya "hilang" karena salinannya belum sampai.',
      benar: 'Baca dari primary untuk data yang baru diubah oleh pengguna itu sendiri.'
    },
    {
      salah: 'Memahami CAP sebagai "pilih dua dari tiga" setiap saat.',
      kenapa: 'Pilihannya baru muncul saat jaringan terbelah, dan partisi tidak bisa ditolak.',
      benar: 'Tentukan perilaku saat terbelah, lalu tentukan juga pilihan saat normal (PACELC).'
    },
    {
      salah: 'Memakai W = N supaya paling aman.',
      kenapa: 'Satu server mati saja membuat semua penulisan berhenti.',
      benar: 'Pakai mayoritas, sehingga sistem tahan terhadap kehilangan sebagian anggota.'
    }
  ],

  analogi: `Bayangkan **papan pengumuman di tiga gedung kampus**.

Petugas menempel perubahan jadwal di gedung A, lalu berjalan ke B dan C. Selama ia berjalan, mahasiswa di gedung C membaca **jadwal lama**. Itulah bacaan basi, dan lamanya sebesar waktu berjalan.

Kalau setiap perubahan baru dianggap sah setelah ditempel di **dua gedung**, dan setiap mahasiswa memeriksa **dua gedung**, pasti ada satu papan yang sudah diperbarui di antara keduanya. Itulah **kuorum**: 2 + 2 lebih besar dari 3.

Kalau jalan ke gedung C ditutup, gedung C harus memilih: menutup papannya, atau tetap memajang jadwal yang mungkin sudah salah.`,

  latihan: [
    'Dengan N = 5, sebutkan semua pasangan (R, W) yang menjamin bacaan terbaru dan tahan 2 server mati saat menulis.',
    'Pilih konsistensi atau ketersediaan untuk: saldo dompet digital, jumlah suka, stok tiket konser. Beri alasan.',
    'Jalankan percobaan mematikan primary seperti di bagian proyek, dan catat hasilnya.',
    'Kenapa bacaan dari secondary bisa terlihat "mundur" kalau dua bacaan dilayani dua server berbeda?'
  ],
  kunci: [
    {
      petunjuk: 'Dua syarat: R + W > 5, dan tulisan masih jalan saat hanya 3 server yang hidup.',
      jawab: 'Tahan 2 server mati saat menulis berarti W ≤ 3. Bacaan terbaru berarti R > 5 − W.',
      bahasa: 'python',
      kode: `from itertools import combinations
def pasti(N, R, W): return all(set(a) & set(b) for a in combinations(range(N), W) for b in combinations(range(N), R))
print("R  W  bacaan tahan mati  tulisan tahan mati  dua tulisan pasti bertemu")
for W in (3, 2, 1):
    for R in range(1, 6):
        if pasti(5, R, W): print(f"{R}  {W}  {5 - R:>18} {5 - W:>19}  {'ya' if 2 * W > 5 else 'tidak'}")`,
      keluaran: `R  W  bacaan tahan mati  tulisan tahan mati  dua tulisan pasti bertemu
3  3                   2                   2  ya
4  3                   1                   2  ya
5  3                   0                   2  ya
4  2                   1                   3  tidak
5  2                   0                   3  tidak
5  1                   0                   4  tidak`,
      catatan: `**Yang biasanya dipilih: R = 3, W = 3.** Bacaan dan tulisan sama-sama tahan dua server mati.

**Kolom terakhir adalah syarat yang sering terlupa.** Dengan W = 1 atau 2, dua orang bisa menulis ke dua kelompok server yang tidak bertemu, dan keduanya dijawab "berhasil". Bacaannya melihat dua versi sekaligus. Karena itu W sebaiknya lebih dari separuh.`
    },
    {
      petunjuk: 'Mana yang lebih buruk: salah angka, atau tidak bisa dipakai lima menit?',
      jawab: `| Data | Pilihan | Alasan |
|---|---|---|
| Saldo dompet digital | **konsistensi** | uang yang dibelanjakan dua kali tidak bisa ditarik kembali |
| Jumlah suka | **ketersediaan** | tidak ada yang rugi kalau 1.024 tampil sebagai 1.019 |
| Stok tiket konser | **konsistensi** untuk membeli, ketersediaan untuk melihat | kursi yang terjual dua kali menjadi keributan di pintu masuk |

**Baris ketiga menunjukkan pilihan yang sebenarnya:** bukan per aplikasi, melainkan per **tindakan**. Angka "sisa 12" di halaman depan boleh terlambat satu menit. Yang tidak boleh keliru adalah saat tombol beli ditekan.

**Untuk stok barang biasa,** banyak toko justru memilih ketersediaan. Kalau terjual lebih, mereka meminta maaf dan mengembalikan uangnya. Itu keputusan bisnis, bukan keputusan teknis.`
    },
    {
      petunjuk: 'Hitung dua angka: yang dilaporkan "berhasil" oleh programmu, dan yang benar-benar ada setelah primary baru terpilih.',
      jawab: `**Langkahnya:**

1. Jalankan impor, dan catat setiap baris yang dijawab "berhasil"
2. Di tengahnya, matikan primary secara mendadak dengan \`kill -9\`, bukan dengan perintah berhenti yang sopan
3. Tunggu sampai primary baru terpilih, lalu hitung dokumennya
4. Ulangi dengan \`w: "majority"\`

**Masalah pertama yang akan kamu temui:** dengan **dua** server, primary baru tidak pernah terpilih. Satu dari dua bukan mayoritas. Tambahkan anggota ketiga, boleh sebuah *arbiter* yang hanya ikut memilih.

**Yang diharapkan,** ditiru dengan simulasi:`,
      bahasa: 'python',
      kode: `import random
def percobaan(mayoritas, benih):
    r = random.Random(benih); mati = r.uniform(200, 800); yakin = selamat = 0
    for i in range(1000):                                   # satu baris setiap milidetik
        sampai = i + r.expovariate(1 / 20)                  # kapan salinannya tiba di secondary
        dijawab = sampai if mayoritas else i
        if i >= mati: break
        yakin += dijawab < mati; selamat += dijawab < mati and sampai < mati
    return yakin, selamat
for nama, m in (("w: 1", False), ("w: majority", True)):
    print(nama, [f"dijawab {y}, selamat {s}, hilang {y - s}" for y, s in (percobaan(m, b) for b in (1, 2, 3))])`,
      keluaran: `w: 1 ['dijawab 281, selamat 264, hilang 17', 'dijawab 774, selamat 750, hilang 24', 'dijawab 343, selamat 321, hilang 22']
w: majority ['dijawab 264, selamat 264, hilang 0', 'dijawab 750, selamat 750, hilang 0', 'dijawab 321, selamat 321, hilang 0']`,
      catatan: `**Catat hasilmu di tabel yang sama.** Kalau dengan \`w: 1\` hasilnya kebetulan nol, ulangi beberapa kali. Yang diuji adalah kejadian yang tidak selalu muncul.`
    },
    {
      petunjuk: 'Dua secondary tertinggal dengan jarak yang berbeda. Apa yang dilihat orang yang bertanya ke yang lebih baru dulu?',
      jawab: `Karena setiap salinan tertinggal dengan jarak yang **berbeda**:

| Waktu | Kejadian |
|---|---|
| 10.00.00 | komentar baru ditulis ke primary |
| 10.00.01 | bacaan pertama dilayani secondary A, yang sudah menerimanya. Komentar **terlihat** |
| 10.00.02 | bacaan kedua dilayani secondary B, yang tertinggal 5 detik. Komentar **hilang** |

Bagi pengguna, waktu seolah mundur.

**Jaminan yang dilanggar** bernama *monotonic reads*: sekali melihat sesuatu, tidak boleh melihat keadaan yang lebih lama.

**Cara mengatasinya:**

- Arahkan setiap pengguna selalu ke secondary yang **sama**, misalnya menurut hash id-nya
- Atau: klien membawa nomor versi terakhir yang dilihatnya, dan secondary yang belum sampai ke sana harus menunggu atau menolak

Cara pertama gagal saat secondary itu mati dan pengguna dipindahkan. Cara kedua tetap benar.`
    }
  ]
});

TOPICS.push({
  id: 'tersebar-konsensus',
  judul: 'Konsensus, Raft & Pemilihan Pemimpin',
  kategori: 'tersebar',
  tag: ['konsensus', 'Raft', 'pemilihan pemimpin', 'mayoritas', 'split brain', 'etcd', 'FLP'],
  ringkas: 'Konsensus membuat beberapa server menyepakati satu keputusan walaupun sebagian mati; kuncinya adalah suara mayoritas, dan karena itulah jumlah anggota sebaiknya ganjil.',

  fungsi: `**Membuat beberapa komputer sepakat tentang satu hal, misalnya siapa pemimpinnya, tanpa pernah ada dua jawaban berbeda.**

Terpakai di:

- **Kubernetes** — seluruh keadaan klaster disimpan di etcd, yang memakai Raft
- **Basis data** — memilih primary baru setelah yang lama mati
- **Kunci tersebar** — memastikan hanya satu pekerja yang menjalankan tugas terjadwal
- **Blockchain** — menyepakati blok berikutnya di antara pihak yang tidak saling percaya`,

  feynman: {
    inti: `Lima orang menjaga rumah besar dan harus punya **satu** ketua. Kalau ketuanya pingsan, mereka memilih yang baru.

Aturannya: calon menjadi ketua hanya kalau mendapat **lebih dari separuh** suara, yaitu 3 dari 5, dan setiap orang hanya boleh memilih **sekali** per putaran. Mustahil dua calon sama-sama mendapat 3 suara dari 5 orang. Jadi tidak akan pernah ada dua ketua di putaran yang sama.

Bagaimana kalau pintu terkunci dan mereka terbagi 3 dan 2? Kelompok bertiga masih bisa memilih ketua. Kelompok berdua tahu mereka bukan mayoritas, jadi mereka **berhenti dan menunggu**.

Kalau penghuninya hanya **dua orang** dan terpisah, tidak ada yang punya mayoritas. Keduanya berhenti. Karena itulah dua server tidak membuat sistem lebih tahan mati.`,
    istilah: [
      { awam: 'semua sepakat satu jawaban', teknis: 'konsensus' },
      { awam: 'lebih dari separuh suara', teknis: 'mayoritas (kuorum)' },
      { awam: 'putaran pemilihan', teknis: 'term' },
      { awam: 'ketua menyapa berkala: "aku masih di sini"', teknis: 'heartbeat' },
      { awam: 'dua ketua sekaligus', teknis: 'split brain' }
    ],
    uji: [
      'Kenapa dua calon tidak mungkin sama-sama menang di putaran yang sama?',
      'Kenapa 4 anggota tidak lebih tahan mati daripada 3?',
      'Apa gunanya mengacak waktu tunggu sebelum mencalonkan diri?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengamati pemilihan pemimpin sungguhan dan menentukan jumlah anggota yang tepat.',
    alat: ['Replica set MongoDB atau etcd dengan tiga anggota', 'Dua terminal'],
    langkah: [
      { judul: 'Lihat siapa pemimpinnya',
        isi: `Di MongoDB pakai \`rs.status()\`. Di etcd pakai \`etcdctl endpoint status --cluster -w table\`.` },
      { judul: 'Matikan pemimpinnya',
        isi: `Hentikan prosesnya dan ukur berapa detik sampai pemimpin baru muncul.` },
      { judul: 'Matikan satu lagi',
        isi: `Dari tiga anggota kini tinggal satu. Perhatikan bahwa penulisan **ditolak**, walaupun servernya sehat.` },
      { judul: 'Hidupkan kembali',
        isi: `Amati bagaimana anggota yang tertinggal mengejar catatannya.` },
      { judul: 'Ulangi dengan dua anggota',
        isi: `Matikan salah satunya. Bandingkan hasilnya dengan percobaan tiga anggota.` }
    ],
    cek: [
      'Jumlah anggota yang memberi suara ganjil',
      'Anggota ditempatkan di mesin atau lokasi yang berbeda',
      'Waktu tanpa pemimpin sudah diukur',
      'Sisi minoritas terbukti menolak penulisan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa mayoritas cukup',

  konsep: `
**Apa yang dijamin konsensus?**

- **Kesepakatan** — tidak ada dua anggota yang memutuskan hal berbeda
- **Keabsahan** — keputusannya berasal dari usulan salah satu anggota
- **Selesai** — anggota yang hidup akhirnya memutuskan

**Kenapa mayoritas?**

Dua mayoritas dari kelompok yang sama selalu punya minimal satu anggota bersama. Anggota itu mengingat keputusan sebelumnya, sehingga keputusan baru tidak bisa bertentangan dengannya. Untuk tahan terhadap f anggota mati, dibutuhkan 2f + 1 anggota.

**Raft dalam tiga bagian**

1. **Pemilihan pemimpin** — anggota yang lama tidak mendengar heartbeat menaikkan nomor **term**, lalu meminta suara
2. **Penyalinan catatan** — semua perubahan lewat pemimpin, dan dianggap sah setelah tersimpan di mayoritas
3. **Keamanan** — anggota hanya memilih calon yang catatannya tidak lebih tertinggal dari catatannya sendiri

**Nomor term mengusir pemimpin lama**

Pemimpin yang sempat terputus bisa kembali dan merasa masih memimpin. Pesannya membawa nomor term lama, sehingga anggota lain menolaknya dan ia turun sendiri.

**Batas teori: FLP**

Pada 1985, Fischer, Lynch, dan Paterson membuktikan bahwa di jaringan yang jedanya tak terbatas, tidak ada algoritma deterministik yang **pasti selesai** mencapai konsensus kalau satu proses saja bisa mati. Raft tetap aman dalam keadaan apa pun, dan memakai batas waktu yang diacak agar hampir selalu selesai dengan cepat.

**Mati atau berbohong?**

Raft menganggap anggota bisa mati, tetapi tidak berbohong. Untuk anggota yang bisa bertindak jahat (galat Bizantium), dibutuhkan 3f + 1 anggota, atau cara lain seperti Proof of Work di blockchain publik.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Mayoritas dari n anggota
m = n // 2 + 1

# Peluang mayoritas hidup, tiap anggota tersedia a
sum(comb(n, k) * a**k * (1 - a)**(n - k)
    for k in range(m, n + 1))

# Aturan memberi suara di Raft (disederhanakan)
if term_calon > term_ku:
    term_ku, suara_ku = term_calon, None
boleh = (term_calon == term_ku
         and suara_ku in (None, calon)
         and catatan_calon_tidak_tertinggal)`,
      penjelasan: `
**Bagian 1**: 4 anggota hanya boleh kehilangan 1, sama seperti 3 anggota. Anggota keempat menambah biaya tanpa menambah ketahanan.

**Bagian 2**: dengan tiap anggota tersedia 99%, dua anggota memberi 98,01%, **lebih buruk** daripada satu server. Tiga anggota memberi 99,97%.

**Bagian 3**: kalau batas waktunya hampir seragam (150 sampai 175 ms), hanya 16,2% pemilihan yang langsung berhasil, dan yang terburuk butuh 51 putaran. Dengan 150 sampai 300 ms, angkanya naik menjadi 94,6%. Model ini menganggap pesan butuh 15 ms.

**Bagian 4**: pada pembagian 1 lawan 1 dan 2 lawan 2, tidak ada sisi yang boleh menulis.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Konsensus: suara mayoritas, pemilihan pemimpin
# ala Raft (disederhanakan), dan split brain.
# ============================================
import random
from math import comb

print("1) Mayoritas dan jumlah anggota yang boleh mati")
for n in range(1, 8):
    m = n // 2 + 1
    print(f"  {n} anggota: mayoritas {m}, boleh mati {n - m}")


def tersedia(n, a):
    m = n // 2 + 1
    return sum(comb(n, k) * a ** k * (1 - a) ** (n - k)
               for k in range(m, n + 1))


print("\n2) Peluang mayoritas hidup (tiap anggota 99%, saling bebas)")
for n in (1, 2, 3, 5):
    print(f"  {n} anggota: {tersedia(n, 0.99):.4%}")
print("  2 anggota lebih buruk daripada 1 anggota!")


def pemilihan(n, rentang, acak, kirim=15):
    """Putaran sampai ada pemenang. Batas waktu tiap anggota diacak;
    yang habis duluan mencalonkan diri. Pesan butuh 'kirim' ms."""
    putaran = 0
    while True:
        putaran += 1
        habis = sorted(acak.uniform(*rentang) for _ in range(n))
        # calon lain yang muncul sebelum permintaan suara tiba
        calon = sum(h < habis[0] + kirim for h in habis)
        suara = [1] * calon               # calon memilih diri sendiri
        for _ in range(n - calon):
            suara[acak.randrange(calon)] += 1
        if max(suara) > n // 2:
            return putaran


print("\n3) Pemilihan pemimpin 5 anggota, 10.000 percobaan")
for rentang in ((150, 175), (150, 200), (150, 300), (150, 600)):
    acak = random.Random(6)
    hasil = [pemilihan(5, rentang, acak) for _ in range(10000)]
    sekali = sum(h == 1 for h in hasil) / len(hasil)
    print(f"  batas waktu {rentang[0]}-{rentang[1]} ms: langsung"
          f" terpilih {sekali:5.1%}, terlama {max(hasil)} putaran")

print("\n4) Jaringan terbelah: siapa yang boleh menulis?")
for kiri, kanan in ((1, 1), (2, 1), (2, 2), (3, 2)):
    n = kiri + kanan
    m = n // 2 + 1
    s = ["BOLEH menulis" if x >= m else "berhenti"
         for x in (kiri, kanan)]
    print(f"  {kiri} | {kanan} (mayoritas {m}): kiri {s[0]}, kanan {s[1]}")`
  },

  output: `1) Mayoritas dan jumlah anggota yang boleh mati
  1 anggota: mayoritas 1, boleh mati 0
  2 anggota: mayoritas 2, boleh mati 0
  3 anggota: mayoritas 2, boleh mati 1
  4 anggota: mayoritas 3, boleh mati 1
  5 anggota: mayoritas 3, boleh mati 2
  6 anggota: mayoritas 4, boleh mati 2
  7 anggota: mayoritas 4, boleh mati 3

2) Peluang mayoritas hidup (tiap anggota 99%, saling bebas)
  1 anggota: 99.0000%
  2 anggota: 98.0100%
  3 anggota: 99.9702%
  5 anggota: 99.9990%
  2 anggota lebih buruk daripada 1 anggota!

3) Pemilihan pemimpin 5 anggota, 10.000 percobaan
  batas waktu 150-175 ms: langsung terpilih 16.2%, terlama 51 putaran
  batas waktu 150-200 ms: langsung terpilih 63.1%, terlama 9 putaran
  batas waktu 150-300 ms: langsung terpilih 94.6%, terlama 4 putaran
  batas waktu 150-600 ms: langsung terpilih 99.2%, terlama 3 putaran

4) Jaringan terbelah: siapa yang boleh menulis?
  1 | 1 (mayoritas 2): kiri berhenti, kanan berhenti
  2 | 1 (mayoritas 2): kiri BOLEH menulis, kanan berhenti
  2 | 2 (mayoritas 3): kiri berhenti, kanan berhenti
  3 | 2 (mayoritas 3): kiri BOLEH menulis, kanan berhenti`,

  proyek: [
    {
      nama: 'Replica set dua anggota: tersalin, tetapi tidak tahan mati (UAS Sistem Operasi)',
      isi: `Replica set di UAS Sistem Operasi punya **dua** anggota, satu primary dan satu secondary. Tugasnya memang hanya meminta itu, dan datanya terbukti tersalin.

Tetapi dua anggota berarti mayoritasnya 2. Akibatnya:

- Kalau **primary** mati, secondary hanya punya 1 dari 2 suara, jadi ia tidak bisa menjadi primary.
- Kalau **secondary** mati, primary kehilangan mayoritas dan **turun menjadi secondary**. Data masih bisa dibaca, tetapi tidak bisa ditulis.

Jadi susunan itu melindungi **data**, tetapi peluang penulisan berhenti justru lebih besar daripada memakai satu server. Perbaikannya adalah anggota ketiga. Kalau penyimpanannya terbatas, MongoDB menyediakan **arbiter**, yaitu anggota yang hanya memberi suara tanpa menyimpan data. Arbiter punya kekurangan, karena tidak menambah salinan data, sehingga anggota penuh tetap lebih baik.`
    },
    {
      nama: 'Verifikasi sertifikat: Proof of Work tanpa lawan bicara (tugas Keamanan Informasi)',
      isi: `Aplikasi verifikasi sertifikatku memakai Proof of Work ringan, dan komentar kodenya menyebut itu "konsensus". Setelah mempelajari topik ini, istilah itu perlu dikoreksi: rantainya disimpan di **satu berkas di satu komputer**, jadi tidak ada pihak lain yang perlu diajak sepakat.

Yang benar-benar bekerja di sana adalah **deteksi perubahan**, lewat hash yang saling mengikat. Siapa pun yang menguasai komputer itu bisa menambang ulang seluruh rantai, karena tidak ada salinan lain yang membantahnya.

Supaya konsensusnya nyata, beberapa lembaga harus menyimpan salinannya masing-masing. Karena lembaganya dikenal dan jumlahnya sedikit, algoritma suara mayoritas lebih cocok daripada Proof of Work yang boros komputasi.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai dua server supaya tahan mati.',
      kenapa: 'Mayoritas dari 2 adalah 2, sehingga satu server mati menghentikan penulisan.',
      benar: 'Pakai tiga anggota, atau dua anggota data ditambah satu pemberi suara.'
    },
    {
      salah: 'Menambah anggota keempat untuk ketahanan.',
      kenapa: '4 anggota tetap hanya boleh kehilangan 1, dan setiap tulisan menunggu lebih banyak jawaban.',
      benar: 'Naik dari 3 ke 5 kalau perlu tahan terhadap 2 kematian.'
    },
    {
      salah: 'Memaksa sisi minoritas menjadi pemimpin saat jaringan putus.',
      kenapa: 'Kalau sisi lain masih hidup, muncul dua pemimpin dan datanya bercabang.',
      benar: 'Lakukan hanya setelah yakin sisi lain benar-benar mati, dan pahami data yang akan hilang.'
    },
    {
      salah: 'Menyebut setiap Proof of Work sebagai konsensus.',
      kenapa: 'Konsensus memerlukan lebih dari satu pihak yang harus sepakat.',
      benar: 'Bedakan deteksi perubahan (hash) dari kesepakatan (suara atau penambangan bersama).'
    }
  ],

  analogi: `Bayangkan **rapat pengurus RT** yang keputusannya sah hanya kalau dihadiri lebih dari separuh pengurus.

Kalau pengurusnya lima dan dua orang berhalangan, tiga orang masih bisa memutuskan. Kalau hujan deras membelah kampung menjadi 3 dan 2, kelompok berdua **tidak boleh** membuat keputusan sendiri. Kelihatannya merepotkan, tetapi aturan itulah yang mencegah terbitnya dua keputusan yang bertentangan.

RT dengan **dua pengurus** punya masalah lucu: kalau satu orang pulang kampung, tidak ada keputusan yang sah sama sekali.`,

  latihan: [
    'Berapa anggota yang dibutuhkan supaya tahan terhadap 3 kematian? Berapa mayoritasnya?',
    'Klaster 5 anggota terbagi di dua gedung, 3 dan 2. Gedung mana yang tidak boleh mati? Bagaimana memperbaikinya?',
    'Telusuri pemilihan Raft dengan 3 anggota ketika dua calon muncul bersamaan. Apa yang terjadi di putaran berikutnya?',
    'Hitung ketersediaan mayoritas untuk 3 anggota yang masing-masing tersedia 95%.'
  ],
  kunci: [
    {
      petunjuk: 'Untuk tahan f kematian, dibutuhkan 2f + 1.',
      jawab: `2 × 3 + 1 = **7 anggota**, dan mayoritasnya **4**.

Setelah 3 mati, tersisa 4, tepat cukup untuk satu mayoritas.

**Kenapa tidak 6?** Mayoritas dari 6 adalah 4. Setelah 3 mati, tersisa 3. Tidak cukup.

**Kenapa tidak 8?** Mayoritasnya 5, sehingga tetap hanya tahan 3 kematian. Anggota kedelapan menambah biaya dan memperlambat setiap tulisan, tanpa menambah ketahanan. Karena itu jumlahnya selalu ganjil.

**Dalam praktik jarang lebih dari 5.** Setiap tulisan harus menunggu mayoritas. Kalau kamu butuh tahan 3 kematian, tanyakan dulu apakah ketiganya benar-benar mungkin mati bersamaan.`
    },
    {
      petunjuk: 'Mayoritas dari 5 adalah 3. Kalau gedung yang berisi 3 mati, siapa yang tersisa?',
      jawab: `**Gedung yang berisi 3** tidak boleh mati. Dua anggota yang tersisa bukan mayoritas, sehingga seluruh klaster berhenti menerima tulisan.

**Gedung yang berisi 2** boleh mati.

**Membagi 2 dan 3 dengan cara lain tidak menolong.** Dengan dua gedung, salah satunya pasti berisi mayoritas.

**Perbaikannya: gedung ketiga.** Bagi menjadi **2, 2, 1**:

| Gedung yang mati | Tersisa | Masih jalan? |
|---|---|---|
| A (2) | 3 | ya |
| B (2) | 3 | ya |
| C (1) | 4 | ya |

Gedung ketiga cukup berisi satu mesin kecil, asalkan listrik dan jaringannya benar-benar terpisah.

**Kalau tidak ada gedung ketiga,** sewa satu mesin kecil di cloud. Biayanya kecil dibanding klaster yang berhenti setiap kali ada pemadaman listrik.`
    },
    {
      petunjuk: 'Tiga suara, dua calon. Siapa yang menentukan? Lalu, bagaimana kalau ketiganya mencalonkan diri?',
      jawab: `**Dua calon, A dan B, di term 5:**

1. A dan B sama-sama naik ke term 5, dan masing-masing memilih dirinya sendiri: 1 lawan 1
2. C memberi suaranya kepada yang permintaannya **sampai lebih dulu**, misalnya A. Suara A menjadi 2 dari 3. **A menang**
3. B menerima detak dari A dengan term 5, lalu turun menjadi pengikut

Jadi dengan 3 anggota dan dua calon, biasanya tetap ada pemenang.

**Yang buntu: ketiganya mencalonkan diri bersamaan.** Setiap orang punya satu suara, dan tidak ada yang mencapai 2. Setelah batas waktunya habis, semuanya naik ke term 6 dan mencoba lagi.

**Kenapa putaran berikutnya biasanya berhasil:** batas waktunya **diacak ulang**. Satu anggota hampir pasti bangun lebih dulu, dan sudah mengumpulkan suara sebelum yang lain sempat mencalonkan diri.

**Aturan yang mencegah dua pemimpin:** setiap anggota hanya boleh memberi satu suara dalam satu term. Suara itu dicatat di disk, supaya tidak lupa setelah menyala ulang.`
    },
    {
      petunjuk: 'Mayoritas hidup kalau tepat 2 hidup, atau ketiganya hidup.',
      jawab: `- Ketiganya hidup: 0,95³ = 0,8574
- Tepat dua: 3 × 0,95² × 0,05 = 0,1354
- Jumlah: **99,28%**`,
      bahasa: 'python',
      kode: `from math import comb
def sedia(n, a): m = n // 2 + 1; return sum(comb(n, k) * a ** k * (1 - a) ** (n - k) for k in range(m, n + 1))
for n in (1, 2, 3, 5, 7): print(f"{n} anggota: {sedia(n, .95):.2%}, tidak tersedia {(1 - sedia(n, .95)) * 365:5.2f} hari per tahun")`,
      keluaran: `1 anggota: 95.00%, tidak tersedia 18.25 hari per tahun
2 anggota: 90.25%, tidak tersedia 35.59 hari per tahun
3 anggota: 99.28%, tidak tersedia  2.65 hari per tahun
5 anggota: 99.88%, tidak tersedia  0.42 hari per tahun
7 anggota: 99.98%, tidak tersedia  0.07 hari per tahun`,
      catatan: `Dari 18 hari mati setahun menjadi kurang dari 3 hari.

**Dua anggota lebih buruk daripada satu,** karena keduanya harus hidup.

**Hitungan ini menganggap kematiannya tidak berhubungan.** Pembaruan yang dipasang serentak ke tiga anggota bisa mematikan ketiganya dalam satu menit. Perbarui satu per satu.`
    }
  ]
});

TOPICS.push({
  id: 'tersebar-partisi',
  judul: 'Partisi Data & Consistent Hashing',
  kategori: 'tersebar',
  tag: ['partisi', 'sharding', 'consistent hashing', 'hot spot', 'simpul virtual', 'rebalancing'],
  ringkas: 'Kalau data sudah tidak muat di satu server, data harus dibagi; pilihan kunci pembagiannya menentukan apakah bebannya merata dan berapa banyak data yang harus dipindah saat server bertambah.',

  fungsi: `**Membagi data dan beban ke banyak server supaya kapasitasnya bisa terus ditambah.**

Terpakai di:

- **Basis data besar** — sharding di MongoDB, Cassandra, dan sejenisnya
- **Cache tersebar** — menentukan server cache yang menyimpan suatu kunci
- **Jaringan pengiriman konten** — membagi berkas ke banyak server
- **Antrean pesan** — partisi topik di Kafka`,

  feynman: {
    inti: `Perpustakaanmu punya terlalu banyak buku untuk satu rak. Kamu membaginya ke 4 rak. Bagaimana aturannya?

**Menurut abjad**: A–F di rak 1, dan seterusnya. Mencari semua buku berawalan B mudah, cukup satu rak. Tetapi kalau semua buku baru kebetulan berawalan S, satu rak penuh sesak sementara yang lain kosong.

**Menurut undian**: setiap judul diacak dengan rumus tetap untuk menentukan raknya. Isinya merata, tetapi mencari semua buku berawalan B harus memeriksa semua rak.

Masalah berikutnya: raknya ditambah menjadi 5. Kalau rumusnya "sisa bagi jumlah rak", hampir **semua buku pindah tempat**. **Consistent hashing** menyusun rak di sebuah lingkaran, sehingga rak baru hanya mengambil sebagian buku dari rak lain. Sisanya tidak bergerak.`,
    istilah: [
      { awam: 'membagi buku ke beberapa rak', teknis: 'partisi (sharding)' },
      { awam: 'dasar pembagiannya', teknis: 'kunci partisi (shard key)' },
      { awam: 'satu rak yang selalu ramai', teknis: 'hot spot' },
      { awam: 'rak disusun melingkar', teknis: 'consistent hashing' },
      { awam: 'satu rak punya banyak titik di lingkaran', teknis: 'simpul virtual' }
    ],
    uji: [
      'Kenapa rumus "hash sisa bagi n" bermasalah saat n berubah?',
      'Kapan partisi menurut rentang lebih baik daripada menurut hash?',
      'Kenapa satu server diberi banyak titik di lingkaran, bukan satu saja?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih kunci partisi dan memperkirakan akibatnya sebelum datanya dibagi.',
    alat: ['Python', 'Contoh data nyata', 'Daftar query yang paling sering dipakai'],
    langkah: [
      { judul: 'Pastikan partisi memang perlu',
        isi: `Coba dulu indeks, cache, dan server yang lebih besar. Partisi menambah kerumitan yang sulit dibatalkan.` },
      { judul: 'Tulis query yang paling sering',
        isi: `Kunci partisi yang baik muncul di hampir semua query, sehingga setiap query cukup mendatangi satu server.` },
      { judul: 'Periksa sebarannya',
        isi: `Hitung jumlah baris per nilai kunci. Kunci dengan sedikit nilai, seperti status, tidak bisa dibagi merata.` },
      { judul: 'Simulasikan penambahan server',
        isi: `Hitung persentase data yang pindah dari n ke n + 1 server.` },
      { judul: 'Cari kunci yang panas',
        isi: `Satu pelanggan atau produk yang sangat ramai tetap jatuh di satu server, apa pun fungsi hash-nya.` }
    ],
    cek: [
      'Kunci partisi ada di query utama',
      'Beban tersibuk tidak jauh di atas rata-rata',
      'Penambahan server hanya memindahkan sebagian kecil data',
      'Setiap partisi tetap direplikasi'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — memindahkan sesedikit mungkin',

  konsep: `
**Partisi dan replikasi itu berbeda**

- **Replikasi** — data yang **sama** di beberapa server; untuk ketahanan dan beban baca
- **Partisi** — data yang **berbeda** di setiap server; untuk kapasitas dan beban tulis

Sistem besar memakai keduanya: data dibagi menjadi partisi, lalu setiap partisi disalin.

**Dua cara membagi**

| Aspek | Rentang | Hash |
|---|---|---|
| Query rentang | cepat, sedikit server | lambat, semua server |
| Kunci berurutan (waktu, nomor) | menumpuk di partisi terakhir | tersebar |
| Kerataan | bergantung pada data | umumnya merata |

**Consistent hashing**

Server dan kunci diletakkan di lingkaran yang sama memakai fungsi hash. Setiap kunci dimiliki server pertama yang ditemui searah jarum jam. Saat server ke-(n + 1) masuk, ia hanya mengambil kira-kira 1 / (n + 1) dari seluruh data.

**Simpul virtual**

Kalau setiap server hanya punya satu titik, panjang busurnya sangat timpang. Dengan ratusan titik per server, bebannya mendekati rata. Server yang lebih kuat bisa diberi titik lebih banyak.

**Kunci yang panas**

Hash meratakan **kunci**, bukan **permintaan**. Satu akun dengan jutaan pengikut tetap membebani satu server. Cara mengatasinya: pecah kuncinya dengan akhiran acak, atau simpan di cache.

**Harga partisi**

- JOIN dan transaksi lintas partisi menjadi mahal
- batasan UNIQUE sulit ditegakkan kecuali memuat kunci partisi
- mengganti kunci partisi berarti memindahkan seluruh data
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Lingkaran: setiap server punya banyak titik
titik = sorted((h(f"server-{s}#{v}"), s)
               for s in range(n) for v in range(virtual))
posisi = [t[0] for t in titik]

# Pemilik kunci: titik pertama searah jarum jam
i = bisect.bisect(posisi, h(kunci)) % len(titik)
pemilik = titik[i][1]`,
      penjelasan: `
**Bagian 1**: menambah server dari 4 menjadi 5 dengan rumus modulo memindahkan **80,2%** data. Consistent hashing memindahkan 20,2%, sangat dekat dengan batas terendah 20,0%.

**Bagian 2**: dengan satu titik per server, server tersibuk menyimpan 7.250 kunci dan tersepi hanya 833. Dengan 1.000 titik, selisihnya tinggal 4.114 lawan 3.946.

**Bagian 3**: seribu jurnal terbaru dengan nomor berurutan semuanya jatuh ke partisi terakhir. Partisi hash menyebarkannya hampir rata.

**Bagian 4** memperlihatkan harganya: query 50 jurnal berurutan harus bertanya ke semua 5 server.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Partisi data: modulo vs consistent hashing,
# simpul virtual, dan kunci yang menumpuk.
# ============================================
import bisect
import hashlib


def h(s):
    return int(hashlib.sha256(s.encode()).hexdigest()[:16], 16)


KUNCI = [f"jurnal-{i}" for i in range(20000)]


def modulo(n):
    return {k: h(k) % n for k in KUNCI}


def cincin(n, virtual):
    titik = sorted((h(f"server-{s}#{v}"), s)
                   for s in range(n) for v in range(virtual))
    posisi = [t[0] for t in titik]
    return {k: titik[bisect.bisect(posisi, h(k)) % len(titik)][1]
            for k in KUNCI}


def pindah(a, b):
    return sum(a[k] != b[k] for k in KUNCI) / len(KUNCI)


print("1) Menambah server dari 4 menjadi 5: berapa data pindah?")
print(f"  hash modulo n            : {pindah(modulo(4), modulo(5)):.1%}")
print(f"  consistent hashing (v=200):"
      f" {pindah(cincin(4, 200), cincin(5, 200)):.1%}")
print(f"  paling sedikit yang mungkin: {1 / 5:.1%}")

print("\n2) Simpul virtual meratakan beban (5 server)")
for v in (1, 10, 100, 1000):
    isi = [0] * 5
    for s in cincin(5, v).values():
        isi[s] += 1
    print(f"  {v:4} titik per server: tersibuk {max(isi):5},"
          f" tersepi {min(isi):5}, rata-rata {len(KUNCI) // 5}")

print("\n3) Kunci berurutan: 1.000 tulisan terbaru jatuh ke mana?")
baru = range(19000, 20000)
rentang = [0] * 5
acak = [0] * 5
for i in baru:
    rentang[min(4, i // 4000)] += 1           # partisi per rentang
    acak[h(f"jurnal-{i}") % 5] += 1            # partisi per hash
print(f"  partisi rentang: {rentang}")
print(f"  partisi hash   : {acak}")

print("\n4) Harga partisi hash: query rentang")
diminta = [f"jurnal-{i}" for i in range(100, 150)]
print(f"  50 jurnal berurutan, partisi rentang: 1 server")
print(f"  50 jurnal berurutan, partisi hash   :"
      f" {len({h(k) % 5 for k in diminta})} server")`
  },

  output: `1) Menambah server dari 4 menjadi 5: berapa data pindah?
  hash modulo n            : 80.2%
  consistent hashing (v=200): 20.2%
  paling sedikit yang mungkin: 20.0%

2) Simpul virtual meratakan beban (5 server)
     1 titik per server: tersibuk  7250, tersepi   833, rata-rata 4000
    10 titik per server: tersibuk  4982, tersepi  2473, rata-rata 4000
   100 titik per server: tersibuk  4365, tersepi  3719, rata-rata 4000
  1000 titik per server: tersibuk  4114, tersepi  3946, rata-rata 4000

3) Kunci berurutan: 1.000 tulisan terbaru jatuh ke mana?
  partisi rentang: [0, 0, 0, 0, 1000]
  partisi hash   : [189, 204, 199, 208, 200]

4) Harga partisi hash: query rentang
  50 jurnal berurutan, partisi rentang: 1 server
  50 jurnal berurutan, partisi hash   : 5 server`,

  proyek: [
    {
      nama: 'Data jurnal di MongoDB: sudah disalin, belum dibagi (UAS Sistem Operasi)',
      isi: `Dua server di UAS Sistem Operasi menyimpan data jurnal yang **sama persis**. Itu replikasi, bukan partisi. Menambah server ketiga akan menambah ketahanan, tetapi tidak menambah kapasitas simpan.

Seandainya datanya tumbuh sampai tidak muat, inilah pilihan kunci partisinya:

- **Judul jurnal** — program itu mengubah dan menghapus dokumen berdasarkan \`Title\`, jadi kedua operasi itu cukup mendatangi satu server. Pilihan yang masuk akal, dengan hash supaya merata.
- **Penerbit** — nilainya sedikit dan timpang. Penerbit besar akan memenuhi satu server.
- **Nomor urut** — impor baru selalu jatuh ke partisi terakhir kalau dibagi menurut rentang.

Untuk ukuran data tugas itu, satu server masih jauh lebih dari cukup. Memahami kapan partisi **tidak** diperlukan sama pentingnya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai hash(kunci) % n untuk cache yang servernya bisa bertambah.',
      kenapa: 'Saat n berubah, sebagian besar kunci pindah dan cache mendadak kosong, sehingga basis data diserbu.',
      benar: 'Pakai consistent hashing, atau jumlah partisi tetap yang dipetakan ke server.'
    },
    {
      salah: 'Memilih waktu atau nomor urut sebagai kunci partisi rentang.',
      kenapa: 'Semua tulisan baru masuk ke satu partisi.',
      benar: 'Gabungkan dengan kunci lain di depan, misalnya id pelanggan lalu waktu.'
    },
    {
      salah: 'Mempartisi terlalu dini.',
      kenapa: 'JOIN, transaksi, dan batasan UNIQUE menjadi sulit, padahal satu server masih cukup.',
      benar: 'Habiskan dulu pilihan yang lebih sederhana dan ukur kebutuhannya.'
    },
    {
      salah: 'Mengira hash menyelesaikan semua hot spot.',
      kenapa: 'Satu kunci yang sangat populer tetap berada di satu server.',
      benar: 'Tangani kunci panas secara khusus, dengan cache atau pemecahan kunci.'
    }
  ],

  analogi: `Bayangkan **loket pengambilan rapor** yang dibagi menurut abjad nama.

Loket "M–R" selalu paling panjang, karena banyak nama berawalan M dan R. Itulah **hot spot**. Kalau dibagi menurut angka terakhir nomor induk, antreannya lebih rata, tetapi satu keluarga dengan tiga anak harus mendatangi tiga loket.

Saat loket kelima dibuka, aturan "nomor induk sisa bagi jumlah loket" membuat hampir semua orang **pindah antrean**. Lebih baik loket baru mengambil sebagian orang dari setiap antrean, sementara yang lain tetap di tempatnya. Itulah **consistent hashing**.`,

  latihan: [
    'Hitung dengan simulasi: berapa persen data pindah kalau server berkurang dari 5 menjadi 4 dengan consistent hashing?',
    'Aplikasi chat menyimpan pesan. Bandingkan kunci partisi id pengguna, id percakapan, dan waktu kirim.',
    'Tambahkan bobot ke simulasi: server 0 harus menyimpan dua kali lipat data server lain.',
    'Kenapa menambah server cache dengan rumus modulo bisa menumbangkan basis data?'
  ],
  kunci: [
    {
      petunjuk: 'Jalankan cincinnya dua kali, dengan dan tanpa server terakhir. Hitung kunci yang pemiliknya berubah.',
      bahasa: 'python',
      kode: `import bisect, hashlib
h = lambda s: int(hashlib.sha256(s.encode()).hexdigest()[:16], 16)
K = [f"jurnal-{i}" for i in range(20000)]
def cincin(server, v=200):
    t = sorted((h(f"server-{s}#{i}"), s) for s in server for i in range(v)); p = [x[0] for x in t]
    return {k: t[bisect.bisect(p, h(k)) % len(t)][1] for k in K}
a, b = cincin(range(5)), cincin(range(4))
print(f"cincin : {sum(a[k] != b[k] for k in K) / len(K):.1%} pindah, dan isi server 4 sebelumnya {sum(v == 4 for v in a.values()) / len(K):.1%}")
print(f"modulo : {sum(h(k) % 5 != h(k) % 4 for k in K) / len(K):.1%} pindah")
print("pindah ke:", [sum(a[k] == 4 and b[k] == s for k in K) for s in range(4)])`,
      keluaran: `cincin : 20.2% pindah, dan isi server 4 sebelumnya 20.2%
modulo : 80.2% pindah
pindah ke: [924, 887, 1148, 1081]`,
      catatan: `**Sekitar 20%, dan tepat sama dengan isi server yang pergi.** Kunci milik server lain tidak tersentuh.

**Baris terakhir menunjukkan gunanya simpul virtual:** data yang ditinggalkan terbagi ke keempat server yang tersisa. Dengan satu titik per server, semuanya jatuh ke satu tetangga saja, dan server itu tiba-tiba menanggung beban dua kali lipat.`
    },
    {
      petunjuk: 'Pertanyaan yang paling sering diajukan: "tampilkan 50 pesan terakhir di percakapan ini".',
      jawab: `| Kunci partisi | Membuka satu percakapan | Beban tulis | Masalahnya |
|---|---|---|---|
| Id pengguna pengirim | harus bertanya ke partisi setiap anggota grup | tersebar | urutan pesan harus digabung sendiri |
| **Id percakapan** | **satu partisi** | tersebar | grup yang sangat ramai membebani satu server |
| Waktu kirim | banyak partisi | **semua ke partisi terbaru** | satu server bekerja, yang lain menganggur |

**Pilihannya: id percakapan,** dengan waktu kirim sebagai urutan **di dalam** partisinya. Pertanyaan utamanya dijawab satu server, dan hasilnya sudah terurut.

**Yang menjadi lebih mahal:** "semua percakapan milikku". Itu dijawab dengan tabel kedua, yang dipartisi menurut id pengguna dan hanya berisi daftar percakapannya.

**Untuk grup raksasa,** pecah lagi menurut bulan: \`(id percakapan, 2026-12)\`. Pesan lama jarang dibuka.`
    },
    {
      petunjuk: 'Bobot dua kali lipat berarti titik di cincinnya dua kali lebih banyak.',
      bahasa: 'python',
      kode: `import bisect, hashlib
from collections import Counter
h = lambda s: int(hashlib.sha256(s.encode()).hexdigest()[:16], 16)
def bagi(bobot, v=300):
    t = sorted((h(f"server-{s}#{i}"), s) for s, b in enumerate(bobot) for i in range(round(v * b))); p = [x[0] for x in t]
    return Counter(t[bisect.bisect(p, h(f"jurnal-{i}")) % len(t)][1] for i in range(20000))
for bobot in ([1, 1, 1, 1], [2, 1, 1, 1]):
    c = bagi(bobot); total = sum(bobot)
    print(bobot, " ".join(f"s{s}: {c[s] / 20000:.1%} (harap {b / total:.0%})" for s, b in enumerate(bobot)))`,
      keluaran: `[1, 1, 1, 1] s0: 26.6% (harap 25%) s1: 24.1% (harap 25%) s2: 24.1% (harap 25%) s3: 25.2% (harap 25%)
[2, 1, 1, 1] s0: 41.5% (harap 40%) s1: 19.9% (harap 20%) s2: 18.8% (harap 20%) s3: 19.8% (harap 20%)`,
      catatan: `**Hasilnya mendekati, tidak persis.** Makin banyak titik per server, makin dekat. Harganya: tabel cincinnya makin besar, dan pencariannya sedikit lebih lambat.

**Kegunaan praktisnya:** server baru yang lebih kuat bisa diberi bobot lebih besar. Atau, server baru dimasukkan dengan bobot kecil dulu, lalu dinaikkan perlahan supaya perpindahan datanya tidak terjadi sekaligus.`
    },
    {
      petunjuk: 'Berapa persen isi cache yang masih bisa ditemukan setelah pembaginya berubah? Yang tidak ketemu bertanya ke siapa?',
      jawab: '**Karena hampir semua kunci berpindah alamat.** Dari 4 ke 5 server, sekitar 80% kunci dicari di server yang salah. Datanya masih ada, tetapi di tempat yang tidak lagi ditanya.',
      bahasa: 'python',
      kode: `import hashlib
h = lambda i: int(hashlib.sha256(f"jurnal-{i}".encode()).hexdigest()[:16], 16)
minta, kena = 10_000, .95
for a, b in ((4, 5), (10, 11), (4, 8)):
    tetap = sum(h(i) % a == h(i) % b for i in range(20000)) / 20000
    print(f"{a} -> {b} server: yang masih ketemu {kena * tetap:.0%}, ke basis data {minta * (1 - kena):.0f} -> {minta * (1 - kena * tetap):.0f} per detik")`,
      keluaran: `4 -> 5 server: yang masih ketemu 19%, ke basis data 500 -> 8124 per detik
10 -> 11 server: yang masih ketemu 9%, ke basis data 500 -> 9140 per detik
4 -> 8 server: yang masih ketemu 47%, ke basis data 500 -> 5335 per detik`,
      catatan: `Basis data yang biasanya menerima 500 permintaan per detik tiba-tiba menerima lebih dari 8.000. Ia melambat, permintaannya menumpuk, dan cache-nya tidak sempat terisi lagi.

**Ironinya:** server ditambahkan justru karena bebannya sudah tinggi.

**Baris terakhir adalah trik lama:** menggandakan jumlah server hanya memindahkan separuhnya. Consistent hashing memindahkan jauh lebih sedikit: 20% saat dari 4 ke 5.`
    }
  ]
});

TOPICS.push({
  id: 'tersebar-transaksi',
  judul: 'Transaksi Tersebar: 2PC, Saga & Outbox',
  kategori: 'tersebar',
  tag: ['transaksi tersebar', 'two-phase commit', 'saga', 'outbox', 'dual write', 'kompensasi'],
  ringkas: 'Satu tindakan yang menyentuh dua sistem bisa berhenti di tengah jalan; two-phase commit, saga, dan outbox adalah cara agar hasil akhirnya tetap masuk akal.',

  fungsi: `**Menjaga beberapa sistem tetap cocok ketika satu tindakan mengubah semuanya.**

Terpakai di:

- **Pemesanan perjalanan** — tiket, hotel, dan pembayaran di layanan berbeda
- **Toko daring** — stok berkurang, pembayaran tercatat, kurir dijadwalkan
- **Notifikasi** — data tersimpan **dan** pesan WhatsApp terkirim
- **Pencarian** — basis data dan indeks pencarian harus sama isinya`,

  feynman: {
    inti: `Kamu memindahkan uang dari dompet kiri ke dompet kanan. Kamu mengambil Rp50.000 dari kiri, lalu telepon berbunyi dan kamu **lupa**. Uangnya hilang dari catatan kedua dompet.

Di satu basis data, transaksi mencegah hal itu: dua-duanya terjadi, atau tidak sama sekali. Tetapi kalau kedua dompet berada di **dua rumah berbeda**, tidak ada satu transaksi yang mencakup keduanya.

Ada tiga cara. **Two-phase commit**: tanya dulu semua pihak, "Siap?", baru perintahkan "Lakukan!". **Saga**: lakukan satu per satu, dan kalau ada yang gagal, **batalkan yang sudah terjadi** dengan aksi kebalikannya.

**Outbox**: tulis di buku catatanmu sendiri "ambil 50 ribu, dan **ingat antar ke rumah kanan**". Kalau terganggu, kamu cukup membuka buku itu lagi dan menyelesaikan yang belum.`,
    istilah: [
      { awam: 'menulis ke dua tempat tanpa pengaman', teknis: 'dual write' },
      { awam: 'tanya siap dulu, baru jalankan', teknis: 'two-phase commit (2PC)' },
      { awam: 'langkah berurutan dengan aksi pembatalan', teknis: 'saga' },
      { awam: 'aksi kebalikan', teknis: 'transaksi kompensasi' },
      { awam: 'buku "yang harus diantar"', teknis: 'outbox' }
    ],
    uji: [
      'Kenapa menukar urutan dua penulisan tidak menyelesaikan masalah dual write?',
      'Apa kelemahan 2PC ketika koordinatornya mati?',
      'Kenapa pengirim outbox harus aman diulang?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menemukan penulisan ganda di sebuah proyek dan memperbaikinya dengan outbox.',
    alat: ['Proyek Laravel atau sejenisnya', 'Basis data relasional', 'Antrean pekerjaan'],
    langkah: [
      { judul: 'Cari penulisan ganda',
        isi: `Cari fungsi yang mengubah basis data **dan** memanggil API, menulis berkas, atau mengirim pesan.` },
      { judul: 'Tanyakan "bagaimana kalau mati di sini?"',
        isi: `Letakkan pertanyaan itu di antara setiap dua baris. Catat keadaan yang tersisa.` },
      { judul: 'Simpan niatnya dalam transaksi',
        isi: `Buat tabel outbox. Simpan baris outbox di transaksi yang **sama** dengan perubahan datanya.` },
      { judul: 'Kirim dari proses terpisah',
        isi: `Pekerja membaca outbox, mengirim, lalu menandai selesai. Kalau mati di tengah, ia mengulang.` },
      { judul: 'Buat penerimanya idempoten',
        isi: `Sertakan id outbox sebagai kunci, supaya kiriman kedua bisa dikenali.` }
    ],
    cek: [
      'Tidak ada pemanggilan API di dalam transaksi basis data',
      'Setiap niat tersimpan sebelum dijalankan',
      'Mematikan proses di setiap titik sudah diuji',
      'Setiap langkah saga punya pasangan pembatalnya'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kalau mati di tengah jalan',

  konsep: `
**Masalah penulisan ganda**

Menulis ke basis data lalu ke sistem lain selalu punya celah di antaranya. Menukar urutannya hanya mengubah **jenis** kerusakannya: data tanpa pesan, atau pesan tanpa data.

**Two-phase commit**

1. **Siap?** — koordinator bertanya; peserta mengunci data, mencatat, lalu menjawab siap atau tolak
2. **Commit atau abort** — kalau semua siap, koordinator memerintahkan commit

2PC memberi atomisitas yang kuat. Kelemahannya: peserta yang sudah menjawab siap harus **menunggu sambil memegang kunci** kalau koordinatornya mati. Layanan luar seperti gerbang pembayaran juga umumnya tidak mendukungnya.

**Saga**

Rangkaian transaksi lokal, masing-masing dengan transaksi kompensasi. Tidak ada kunci panjang, tetapi keadaan antara **terlihat** oleh pihak lain. Tidak semua hal bisa dibatalkan: pesan yang terkirim tidak bisa ditarik, jadi langkah seperti itu diletakkan paling akhir.

**Outbox**

Niat mengirim disimpan di tabel yang sama basis datanya, dalam satu transaksi lokal. Pengiriman dilakukan belakangan dan boleh diulang. Hasilnya paling sedikit sekali, sehingga penerimanya harus idempoten.

| Cara | Jaminan | Harga | Cocok untuk |
|---|---|---|---|
| 2PC | atomik | menahan kunci | beberapa basis data milik sendiri |
| Saga | akhirnya konsisten | menulis kompensasi | proses bisnis lintas layanan |
| Outbox | akhirnya terkirim | tabel dan pekerja tambahan | notifikasi, sinkronisasi data |

**Pilihan yang sering terlupa**

Kalau kedua data bisa disimpan di **satu** basis data, lakukan itu. Transaksi lokal jauh lebih sederhana daripada ketiga cara di atas.
`,

  logicSyntax: [
    {
      bahasa: 'php',
      kode: String.raw`// Data dan niat mengirim: satu transaksi lokal
DB::transaction(function () use ($order) {
    $order->update(['status' => 'siap_diambil']);
    Outbox::create([
        'jenis'    => 'wa_siap_diambil',
        'order_id' => $order->id,
    ]);
});

// Pekerja terpisah: boleh mati dan diulang
foreach (Outbox::whereNull('terkirim_pada')->get() as $niat) {
    kirimWhatsApp($niat);                       // di luar transaksi
    $niat->update(['terkirim_pada' => now()]);
}`,
      penjelasan: `
**Bagian 1** mematikan proses di setiap titik. Kalau matinya di antara dua penulisan, basis data berisi 1 dan rantai berisi 0.

**Bagian 2** mengulanginya dengan outbox. Di titik mana pun prosesnya mati, setelah pulih keduanya cocok. Mati sebelum langkah 3 berarti pengirimannya diulang, dan pengecekan di \`sebar()\` mencegah data ganda.

**Bagian 3** memperlihatkan aturan keputusan 2PC, lalu keadaan yang membuatnya macet.

**Bagian 4**: saat penjadwalan kurir gagal, poin dikembalikan lebih dulu, baru pesanannya dibatalkan. Urutannya kebalikan dari langkah awal.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Transaksi lintas sistem: tulisan ganda (dual
# write), two-phase commit, saga, dan outbox.
# Kerusakan disuntikkan di setiap titik.
# ============================================


class Mati(Exception):
    pass


def jalankan(langkah, mati_di):
    """Jalankan langkah; proses mati SEBELUM langkah ke-mati_di."""
    for i, f in enumerate(langkah):
        if i == mati_di:
            raise Mati
        f()


print("1) Tulisan ganda: simpan sertifikat, lalu tambah blok")
for mati in (None, 0, 1):
    db, rantai = [], []
    try:
        jalankan([lambda: db.append("S1"),
                  lambda: rantai.append("hash(S1)")], mati)
        ket = "tidak mati"
    except Mati:
        ket = f"mati sebelum langkah {mati + 1}"
    status = "cocok" if len(db) == len(rantai) else "TIDAK COCOK"
    print(f"  {ket:<24}: basis data {len(db)}, rantai"
          f" {len(rantai)} -> {status}")

print("\n2) Outbox: niat dicatat dalam transaksi yang sama")
for mati in (0, 1, 2):
    db, outbox, rantai = [], [], []

    def transaksi():                  # atomik: dua-duanya atau tidak
        db.append("S1")
        outbox.append("S1")

    def sebar():                      # aman diulang: cek dulu
        for s in outbox:
            if f"hash({s})" not in rantai:
                rantai.append(f"hash({s})")

    def hapus():
        outbox.clear()

    try:
        jalankan([transaksi, sebar, hapus], mati)
    except Mati:
        pass
    sebelum = (len(db), len(rantai))
    sebar()                           # proses hidup lagi, sisa dikirim
    hapus()
    print(f"  mati sebelum langkah {mati + 1}: {sebelum} -> setelah pulih"
          f" ({len(db)}, {len(rantai)})")

print("\n3) Two-phase commit: suara peserta menentukan")
for suara in ((1, 1, 1), (1, 0, 1)):
    putus = "COMMIT" if all(suara) else "ABORT"
    teks = ", ".join("siap" if s else "tolak" for s in suara)
    print(f"  {teks:<19} -> semua {putus}")
print("  koordinator mati setelah semua 'siap' -> peserta MENUNGGU")
print("  sambil memegang kunci, tidak boleh memutuskan sendiri")

print("\n4) Saga: batalkan dengan aksi kebalikan, urutan mundur")
LANGKAH = [("buat pesanan", "batalkan pesanan"),
           ("potong poin", "kembalikan poin"),
           ("jadwalkan kurir", "hapus jadwal")]
for gagal in (1, 2):
    jejak = [a for a, _ in LANGKAH[:gagal]]
    jejak.append(f"{LANGKAH[gagal][0]} GAGAL")
    jejak += [b for _, b in reversed(LANGKAH[:gagal])]
    print("  " + "\n    -> ".join(jejak))`
  },

  output: `1) Tulisan ganda: simpan sertifikat, lalu tambah blok
  tidak mati              : basis data 1, rantai 1 -> cocok
  mati sebelum langkah 1  : basis data 0, rantai 0 -> cocok
  mati sebelum langkah 2  : basis data 1, rantai 0 -> TIDAK COCOK

2) Outbox: niat dicatat dalam transaksi yang sama
  mati sebelum langkah 1: (0, 0) -> setelah pulih (0, 0)
  mati sebelum langkah 2: (1, 0) -> setelah pulih (1, 1)
  mati sebelum langkah 3: (1, 1) -> setelah pulih (1, 1)

3) Two-phase commit: suara peserta menentukan
  siap, siap, siap    -> semua COMMIT
  siap, tolak, siap   -> semua ABORT
  koordinator mati setelah semua 'siap' -> peserta MENUNGGU
  sambil memegang kunci, tidak boleh memutuskan sendiri

4) Saga: batalkan dengan aksi kebalikan, urutan mundur
  buat pesanan
    -> potong poin GAGAL
    -> batalkan pesanan
  buat pesanan
    -> potong poin
    -> jadwalkan kurir GAGAL
    -> kembalikan poin
    -> batalkan pesanan`,

  proyek: [
    {
      nama: 'Laundry: WhatsApp di dalam transaksi (proyek MPI kelompok)',
      isi: `Saat status cucian berubah menjadi "siap diambil", aplikasi laundry menjalankan semuanya di dalam satu \`DB::transaction\`: mengubah status, mencatat riwayat, **memanggil API WhatsApp**, lalu mencatat hasilnya.

Ada hal yang sudah bagus. Aplikasinya memeriksa catatan notifikasi supaya pesan yang sudah terkirim tidak dikirim lagi, dan galat pengiriman ditangkap sehingga perubahan statusnya tetap tersimpan.

Masalahnya ada pada tempat pemanggilannya:

- Selama menunggu jawaban API, transaksinya masih terbuka dan baris pesanan **tetap terkunci**. Kalau API-nya lambat, permintaan lain untuk pesanan itu ikut menunggu.
- Kalau commit gagal setelah pesan terkirim, catatan notifikasinya ikut dibatalkan. Pelanggan sudah menerima pesan, tetapi sistem mengira belum, lalu **mengirim lagi**.

Dengan outbox seperti kode di atas, transaksinya selesai dalam sekejap dan pengiriman terjadi sesudahnya. Pesan ganda masih mungkin kalau pekerjanya mati tepat setelah mengirim, tetapi peluangnya jauh lebih kecil.`
    },
    {
      nama: 'Verifikasi sertifikat: basis data dulu, rantai kemudian (tugas Keamanan Informasi)',
      isi: `Fungsi penerbitan di aplikasi sertifikatku menyimpan data ke basis data, lalu menambang dan menulis blok ke berkas JSON. Itulah penulisan ganda yang disimulasikan di Bagian 1.

Kalau aplikasinya mati saat menambang, sertifikatnya ada di basis data tetapi tidak punya blok. Untungnya fungsi verifikasi mengenali keadaan itu dan memberi status \`TIDAK_ADA_DI_LEDGER\`, jadi kerusakannya **terlihat**, bukan tersembunyi. Yang belum ada adalah cara memperbaikinya.

Tambahan kecil sudah cukup: saat aplikasi mulai, cari sertifikat yang belum punya blok, lalu buatkan bloknya. Basis datanya berperan sebagai outbox. Prosesnya aman diulang karena sertifikat yang sudah punya blok dilewati. Satu hal yang harus dijaga: catat kejadiannya, karena blok yang dibuat belakangan hanya membuktikan isi data **saat blok dibuat**, bukan saat sertifikatnya diterbitkan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memanggil API luar di dalam transaksi basis data.',
      kenapa: 'Kunci dan koneksi tertahan selama menunggu, dan rollback tidak bisa menarik kembali panggilannya.',
      benar: 'Simpan niatnya di transaksi, lalu kirim setelah commit.'
    },
    {
      salah: 'Menganggap urutan yang tepat menyelesaikan penulisan ganda.',
      kenapa: 'Proses bisa mati di antara keduanya, apa pun urutannya.',
      benar: 'Jadikan salah satu sebagai sumber kebenaran, dan turunkan yang lain darinya secara berulang.'
    },
    {
      salah: 'Membuat saga tanpa kompensasi yang jelas.',
      kenapa: 'Kegagalan di langkah ketiga meninggalkan dua langkah pertama dalam keadaan menggantung.',
      benar: 'Tulis pasangan pembatalnya bersamaan dengan langkahnya, dan buat keduanya idempoten.'
    },
    {
      salah: 'Memecah aplikasi menjadi banyak layanan sejak awal.',
      kenapa: 'Transaksi sederhana berubah menjadi masalah tersebar yang sulit.',
      benar: 'Mulai dengan satu basis data, dan pisahkan hanya kalau ada alasan kuat.'
    }
  ],

  analogi: `Bayangkan **panitia pernikahan** yang memesan gedung, katering, dan fotografer.

Dengan cara **2PC**, panitia menelepon ketiganya, "Tahan tanggal itu, jangan terima orang lain dulu", lalu baru mengonfirmasi semuanya. Kalau panitianya menghilang, ketiga penyedia terus menolak pelanggan lain.

Dengan cara **saga**, panitia memesan gedung, lalu katering. Kalau fotografernya penuh, panitia membatalkan katering, kemudian gedung. Mungkin ada uang muka yang hangus; itulah harga kompensasi.

**Outbox** adalah daftar tugas di dinding: "Kirim undangan ke Pak RT". Siapa pun yang datang besok bisa melihat apa yang belum dikerjakan.`,

  latihan: [
    'Rancang saga untuk memesan tiket konser: pilih kursi, bayar, kirim e-tiket. Tulis kompensasi setiap langkahnya.',
    'Cari satu penulisan ganda di proyekmu sendiri, lalu tuliskan keadaan yang tersisa kalau proses mati di tengahnya.',
    'Kenapa pengiriman email sebaiknya menjadi langkah terakhir di sebuah saga?',
    'Tambahkan kolom jumlah percobaan ke tabel outbox. Apa yang sebaiknya terjadi setelah 10 kali gagal?'
  ],
  kunci: [
    {
      petunjuk: 'Untuk setiap langkah, tulis kebalikannya. Langkah mana yang tidak punya kebalikan?',
      jawab: `| Langkah | Kompensasi |
|---|---|
| 1. Tahan kursi selama 10 menit | lepaskan kursi |
| 2. Tarik pembayaran | kembalikan uangnya |
| 3. Kursi dipastikan terjual | kursi kembali tersedia |
| 4. Kirim e-tiket | **tidak ada**: tiket yang sudah dibaca tidak bisa ditarik |`,
      bahasa: 'python',
      kode: `def saga(gagal_di=None):
    langkah = [("tahan kursi", "lepaskan kursi"), ("tarik pembayaran", "kembalikan uang"), ("pastikan terjual", "kursi tersedia lagi"), ("kirim e-tiket", None)]
    selesai = []
    for maju, mundur in langkah:
        if maju == gagal_di:
            return [m for m, _ in selesai] + ["GAGAL: " + maju] + [k for _, k in reversed(selesai) if k]
        selesai.append((maju, mundur))
    return [m for m, _ in selesai]
for g in (None, "tarik pembayaran", "pastikan terjual"): print(" > ".join(saga(g)))`,
      keluaran: `tahan kursi > tarik pembayaran > pastikan terjual > kirim e-tiket
tahan kursi > GAGAL: tarik pembayaran > lepaskan kursi
tahan kursi > tarik pembayaran > GAGAL: pastikan terjual > kembalikan uang > lepaskan kursi`,
      catatan: `**Kenapa e-tiket paling akhir:** kalau ia gagal, tidak ada yang perlu dibatalkan. Cukup diulang.

**Kompensasi juga bisa gagal.** Pengembalian uang harus dicatat dan diulang sampai berhasil, dan setelah beberapa hari diserahkan ke manusia.

**Kalau hasil pembayarannya tidak diketahui** (batas waktunya habis), jangan langsung membatalkan. Tanyakan dulu ke penyedia pembayarannya, "transaksi dengan nomor ini berhasil atau tidak?".`
    },
    {
      petunjuk: 'Cari satu fungsi yang menyimpan ke basis data, lalu memanggil sesuatu di luar basis data: berkas, email, atau API.',
      jawab: `**Contoh: mengunggah foto produk.**

1. Berkas gambar disimpan ke folder
2. Baris produk dengan nama berkasnya disimpan ke basis data

| Mati di antara | Yang tersisa | Akibatnya |
|---|---|---|
| Sebelum 1 | tidak ada apa-apa | pengguna mengulang |
| Setelah 1, sebelum 2 | gambar tanpa produk | berkas yatim, memakan ruang |
| Kalau urutannya dibalik | produk tanpa gambar | halaman dengan gambar rusak |

**Urutan pertama lebih baik,** karena sampahnya tidak terlihat oleh siapa pun dan bisa dibersihkan.

**Pembersihnya:** sekali sehari, cari berkas yang lebih tua dari 24 jam dan tidak disebut di basis data. Kenapa 24 jam? Supaya berkas yang **sedang** diunggah tidak ikut terhapus.

**Di proyekmu,** tempat yang paling mungkin: mengirim notifikasi setelah menyimpan pesanan, atau menghapus gambar lama setelah produknya diperbarui.`
    },
    {
      petunjuk: 'Bisakah sebuah email ditarik kembali?',
      jawab: `**Karena email tidak punya kompensasi.** Begitu terkirim, orangnya sudah membacanya. "Mohon abaikan email sebelumnya" bukan pembatalan, melainkan kebingungan tambahan.

**Kalau email dikirim di tengah saga:** pesan "pembayaran berhasil, kursi A12 milikmu" sudah terkirim, lalu langkah berikutnya gagal dan uangnya dikembalikan. Sekarang orang itu datang ke konser dengan tiket yang tidak berlaku.

**Kalau di akhir:** semua yang bisa gagal sudah selesai. Kalau emailnya yang gagal, sisanya tetap benar dan emailnya diulang.

**Aturan umumnya:** urutkan langkah dari yang paling mudah dibatalkan ke yang paling sulit.

1. Yang bisa dibatalkan tanpa bekas, misalnya menahan kursi
2. Yang bisa dibatalkan dengan biaya, misalnya menarik uang
3. Yang tidak bisa dibatalkan, misalnya email, struk, atau barang yang sudah dikirim`
    },
    {
      petunjuk: 'Baris yang gagal terus jangan diulang selamanya, dan jangan dihapus. Ke mana ia dipindahkan?',
      bahasa: 'sql',
      kode: `CREATE TABLE outbox (
  id INT PRIMARY KEY, isi VARCHAR(60) NOT NULL,
  status ENUM('menunggu','terkirim','menyerah') NOT NULL DEFAULT 'menunggu',
  percobaan INT NOT NULL DEFAULT 0, coba_lagi DATETIME NOT NULL, galat VARCHAR(80)
);
INSERT INTO outbox VALUES (1, 'pesanan 871 siap', 'menunggu', 0, '2026-12-29 10:00:00', NULL),
                          (2, 'pesanan 872 siap', 'menunggu', 4, '2026-12-29 10:00:00', NULL),
                          (3, 'pesanan 873 siap', 'menunggu', 9, '2026-12-29 10:00:00', NULL);
UPDATE outbox SET percobaan = percobaan + 1, galat = 'nomor tidak dikenal',
       status = IF(percobaan >= 10, 'menyerah', 'menunggu'),
       coba_lagi = coba_lagi + INTERVAL LEAST(POW(2, percobaan), 360) MINUTE
WHERE status = 'menunggu' AND coba_lagi <= '2026-12-29 10:00:00';
SELECT id, status, percobaan, coba_lagi, galat FROM outbox;`,
      keluaran: `+----+----------+-----------+---------------------+---------------------+
| id | status   | percobaan | coba_lagi           | galat               |
+----+----------+-----------+---------------------+---------------------+
|  1 | menunggu |         1 | 2026-12-29 10:02:00 | nomor tidak dikenal |
|  2 | menunggu |         5 | 2026-12-29 10:32:00 | nomor tidak dikenal |
|  3 | menyerah |        10 | 2026-12-29 16:00:00 | nomor tidak dikenal |
+----+----------+-----------+---------------------+---------------------+`,
      catatan: `**Setelah 10 kali gagal:** statusnya menjadi \`menyerah\`, dan pekerja tidak mengambilnya lagi. Lalu:

- Beri tahu manusia, dengan alasan kegagalan terakhirnya
- Sediakan tombol "coba lagi" untuk mengembalikannya ke antrean
- **Jangan dihapus.** Itu satu-satunya bukti bahwa pelanggan belum diberi tahu

**Jedanya berlipat dua** sampai paling lama 6 jam. Gangguan yang lama tidak membuat pekerja sibuk mengulang hal yang sama.

**Kenapa tidak diulang selamanya:** satu pesan dengan nomor telepon yang salah tidak akan pernah berhasil. Kalau pesan seperti itu menumpuk, pesan yang baik ikut terlambat.

**Catatan MySQL:** di dalam satu \`UPDATE\`, kolom yang disebut lebih dulu sudah memakai nilai barunya. Karena itu \`percobaan\` di baris berikutnya sudah bertambah.`
    }
  ]
});

TOPICS.push({
  id: 'tersebar-layanan',
  judul: 'RPC, Layanan Mikro, Antrean Pesan & Pemutus Arus',
  kategori: 'tersebar',
  tag: [
    'RPC',
    'gRPC',
    'microservice',
    'message queue',
    'Kafka',
    'circuit breaker',
    'API gateway',
    'at-least-once'
  ],
  ringkas: 'Memecah aplikasi menjadi beberapa layanan, dan menjaga supaya satu yang mati tidak menyeret semuanya.',
  fungsi: `**Jawaban atas dua pertanyaan: bagaimana layanan saling bicara, dan apa yang terjadi kalau yang diajak bicara diam?**

Terpakai di:

- **Toko daring** — pesanan, pembayaran, dan pengiriman dijalankan tim berbeda
- **Pekerjaan lama** — mengirim surel atau membuat laporan di belakang layar
- **Keandalan** — rekomendasi mati, tetapi pembayaran tetap jalan
- **Wawancara kerja backend** — hampir selalu ditanyakan`,
  feynman: {
    inti: `**RPC** itu menelepon: kamu menunggu jawabannya. **Antrean pesan** itu menulis surat: masukkan ke kotak, lalu pergi. Tukang pos mengurus sisanya, dan penerima boleh sedang tidur.

**Layanan mikro** itu ruko-ruko kecil, bukan satu toserba. Kalau toko roti tutup, toko buku tetap buka. Tetapi sekarang mereka harus saling menelepon, dan telepon bisa putus.

**Pemutus arus**: kamu menelepon teman yang tidak pernah mengangkat. Setelah lima kali, berhentilah menelepon selama sepuluh menit. Kamu tidak membuang waktu, dan ia sempat beristirahat.`,
    istilah: [
      {
        awam: 'menelepon dan menunggu',
        teknis: 'RPC (sinkron)'
      },
      {
        awam: 'memasukkan surat ke kotak',
        teknis: 'antrean pesan (asinkron)'
      },
      {
        awam: 'ruko-ruko kecil',
        teknis: 'layanan mikro'
      },
      {
        awam: 'berhenti menelepon sementara',
        teknis: 'circuit breaker'
      },
      {
        awam: 'resepsionis di pintu depan',
        teknis: 'API gateway'
      },
      {
        awam: 'surat yang tidak bisa diantar',
        teknis: 'dead letter queue'
      }
    ],
    uji: [
      'Kenapa penerima pesan harus idempoten?',
      'Apa tiga keadaan pemutus arus?',
      'Kapan satu aplikasi besar lebih baik daripada layanan mikro?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menentukan mana yang perlu ditelepon dan mana yang cukup disurati, lalu melindungi keduanya dari kegagalan.',
    alat: [
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Gambar satu alur',
        isi: 'Pesan barang: bayar, kurangi stok, kirim surel, perbarui rekomendasi.'
      },
      {
        judul: 'Tanyakan "apakah pengguna harus menunggu?"',
        isi: 'Bayar: ya. Surel: tidak. Yang tidak ditunggu masuk antrean.'
      },
      {
        judul: 'Beri setiap panggilan batas waktu',
        isi: 'Panggilan tanpa batas waktu akan menggantung selamanya di hari yang buruk.'
      },
      {
        judul: 'Pasang pemutus arus',
        isi: 'Jalankan contoh kode. Hitung berapa detik yang diselamatkan.'
      },
      {
        judul: 'Buat penerima yang tahan pesan kembar',
        isi: 'Simpan nomor pesan yang sudah dikerjakan.'
      },
      {
        judul: 'Tentukan nasib pesan yang selalu gagal',
        isi: 'Setelah beberapa kali, pindahkan ke antrean khusus supaya tidak menghambat yang lain.'
      }
    ],
    cek: [
      'Tidak ada panggilan tanpa batas waktu',
      'Pesan kembar tidak menagih dua kali',
      'Matinya satu layanan tidak mematikan halaman utama'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Sinkron atau asinkron**

| | RPC, REST | Antrean pesan |
|---|---|---|
| Pengirim menunggu | ya | tidak |
| Kalau penerima mati | gagal saat itu juga | pesannya menunggu |
| Lonjakan beban | diteruskan | diredam |
| Kesulitannya | kegagalan beruntun | urutan dan pesan kembar |

**gRPC** memakai HTTP/2 dan Protocol Buffers: bentuk pesan ditulis dulu di berkas \`.proto\`, lalu kodenya dibuatkan untuk banyak bahasa.

**Antrean dan log**

- **RabbitMQ**: pesan dihapus setelah dikerjakan
- **Kafka**: pesan disimpan sebagai **log berurutan** yang bisa dibaca ulang oleh banyak kelompok. Urutan hanya dijamin di dalam satu partisi.

**Jaminan pengiriman**: paling banyak sekali (bisa hilang), minimal sekali (bisa kembar), dan "tepat sekali" yang pada praktiknya adalah minimal sekali **ditambah** penerima idempoten.

**Pemutus arus**

- **Tertutup**: normal, sambil menghitung kegagalan
- **Terbuka**: langsung menolak tanpa menelepon
- **Setengah terbuka**: mencoba satu panggilan. Berhasil berarti tertutup lagi.

**Layanan mikro bukan tujuan.** Ia menukar kerumitan kode dengan kerumitan jaringan. Untuk tim kecil, **monolit yang tersusun rapi** hampir selalu lebih baik. Pecah saat ada alasan: tim yang saling menunggu, atau satu bagian yang butuh dibesarkan sendiri.

**Pelengkapnya**: API gateway di depan, penemuan layanan, dan **pelacakan tersebar**, yaitu satu nomor yang ikut di setiap panggilan supaya perjalanannya bisa disusun ulang.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `sudah = set()
saldo = 100

def tagih(id_pesan, jumlah):
    global saldo
    if id_pesan in sudah:
        return "dilewati, sudah pernah"
    saldo -= jumlah
    sudah.add(id_pesan)
    return "ditagih"

for p in ("P-7", "P-7", "P-8"):
    print(p, tagih(p, 30), "saldo", saldo)`,
      penjelasan: `Antrean mengirim ulang kalau tidak mendapat konfirmasi. Tetapi konfirmasinya bisa hilang **setelah** tagihannya berhasil. Dari sudut antrean, kedua keadaan itu tidak bisa dibedakan.

Jadi penerimalah yang harus menjaga diri.

Di sistem sungguhan, mencatat nomor dan mengurangi saldo harus terjadi dalam **satu transaksi** basis data. Kalau terpisah, mati listrik di antara keduanya mengembalikan masalah yang sama.`
    }
  ],
  kode: {
    python: String.raw`# ---------- 1. Pemutus arus ----------
class Pemutus:
    def __init__(self, batas=3, istirahat=10):
        self.batas, self.istirahat = batas, istirahat
        self.gagal, self.keadaan, self.buka_sejak = 0, "tertutup", 0

    def panggil(self, t, layanan):
        if self.keadaan == "terbuka":
            if t - self.buka_sejak < self.istirahat:
                return "cadangan", 0                      # langsung, tanpa menunggu
            self.keadaan = "setengah terbuka"
        berhasil = layanan(t)
        if berhasil:
            self.gagal, self.keadaan = 0, "tertutup"
            return "berhasil", 0.1
        self.gagal += 1
        if self.gagal >= self.batas or self.keadaan == "setengah terbuka":
            self.keadaan, self.buka_sejak = "terbuka", t
        return "gagal", 5                                 # habis batas waktu 5 detik

mati = lambda t: not 10 <= t < 40                         # layanan mati detik 10 sampai 39
p, tunggu_dengan, tunggu_tanpa, jejak = Pemutus(), 0, 0, []
for t in range(60):
    sebelum = p.keadaan
    hasil, lama = p.panggil(t, mati)
    tunggu_dengan += lama
    tunggu_tanpa += 0.1 if mati(t) else 5
    if p.keadaan != sebelum:
        jejak.append("detik %d: %s" % (t, p.keadaan))
print("== Pemutus arus ==")
print("\n".join(jejak))
print("waktu tunggu tanpa pemutus: %.0f dtk, dengan pemutus: %.0f dtk" % (tunggu_tanpa, tunggu_dengan))

# ---------- 2. Antrean meredam lonjakan ----------
datang = [2, 2, 20, 20, 2, 0, 0, 0, 0, 0, 0]
antre, puncak, hilang, garis = 0, 0, 0, ""
for d in datang:
    hilang += max(0, d - 5)                               # tanpa antrean, kelebihan ditolak
    antre += d
    antre -= min(5, antre)
    puncak = max(puncak, antre)
    garis += "%3d" % antre
print("\n== Lonjakan, kemampuan 5 per detik ==")
print("tanpa antrean ditolak:", hilang, "| dengan antrean: 0, puncak menunggu", puncak)
print("isi antrean tiap detik:", garis)

# ---------- 3. Pesan gagal terus -> antrean khusus ----------
from collections import deque
q, khusus, selesai = deque([("A", 0), ("rusak", 0), ("B", 0)]), [], []
while q:
    isi, coba = q.popleft()
    if isi == "rusak":
        (khusus if coba + 1 == 3 else q).append((isi, coba + 1))
    else:
        selesai.append(isi)
print("\nselesai", selesai, "| dead letter", khusus)

# ---------- 4. Ketersediaan beruntun ----------
print("\n10 layanan 99,9%% dipanggil beruntun: %.2f%%" % (0.999 ** 10 * 100))`
  },
  output: `== Pemutus arus ==
detik 12: terbuka
detik 42: tertutup
waktu tunggu tanpa pemutus: 153 dtk, dengan pemutus: 28 dtk

== Lonjakan, kemampuan 5 per detik ==
tanpa antrean ditolak: 30 | dengan antrean: 0, puncak menunggu 30
isi antrean tiap detik:   0  0 15 30 27 22 17 12  7  2  0

selesai ['A', 'B'] | dead letter [('rusak', 3)]

10 layanan 99,9% dipanggil beruntun: 99.00%`,
  proyek: [
    {
      nama: 'Pesan WhatsApp di tengah simpanan (proyek Manajemen Proyek)',
      isi: `Aplikasi laundry kelompokku mengirim pemberitahuan WhatsApp lewat layanan luar pada saat pesanan disimpan. Kalau layanan itu lambat, kasir ikut menunggu, padahal pesanannya sendiri sudah beres.

Dari halaman ini perbaikannya jelas: simpan pesanan, masukkan "kirim pemberitahuan" ke antrean, lalu selesai. Pelanggan mungkin menerima pesannya dua detik lebih lambat, dan kasir tidak pernah menunggu.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memecah aplikasi menjadi layanan mikro sejak hari pertama.',
      kenapa: 'Batasnya belum jelas, dan setiap perubahan menyentuh beberapa layanan sekaligus.',
      benar: 'Mulai dari satu aplikasi dengan modul yang rapi.'
    },
    {
      salah: 'Mencoba lagi tanpa jeda saat layanan lain gagal.',
      kenapa: 'Ribuan klien yang mencoba bersamaan membuat layanan yang baru bangun langsung jatuh lagi.',
      benar: 'Beri jeda yang membesar dan acak, lalu pasang pemutus arus.'
    },
    {
      salah: 'Mengandalkan urutan pesan di seluruh antrean.',
      kenapa: 'Kebanyakan antrean hanya menjamin urutan per partisi, dan percobaan ulang mengubahnya.',
      benar: 'Pakai kunci partisi yang sama untuk data yang harus berurutan, atau sertakan nomor versi.'
    }
  ],
  analogi: `Bayangkan dapur restoran.

Pelayan yang berdiri menunggu masakan matang adalah **RPC**. Kertas pesanan di jepitan adalah **antrean**: pelayan melayani meja lain, dan saat ramai kertasnya menumpuk tanpa ada yang hilang. Kertas yang tidak terbaca dipindah ke paku khusus supaya tidak menghambat (**dead letter**).

**Pemutus arus** adalah tulisan "es krim habis" di papan. Tanpa itu, setiap pelayan akan berjalan ke dapur, menunggu, lalu kembali dengan tangan kosong.`,
  latihan: [
    'Tentukan sinkron atau asinkron: cek saldo, kirim struk, potong stok, buat laporan bulanan.',
    'Ubah masa istirahat pemutus menjadi 3 dan 30 detik. Apa untung ruginya?',
    'Hitung ketersediaan kalau dua dari sepuluh layanan dipindah ke antrean.',
    'Buat pesan "stok sekarang 5" dan "stok berkurang 1". Mana yang lebih tahan kembar dan tertukar?'
  ],
  kunci: [
    {
      petunjuk: 'Apakah pengguna perlu tahu hasilnya **sekarang**, sebelum bisa melanjutkan?',
      jawab: `| Pekerjaan | Pilihan | Alasan |
|---|---|---|
| Cek saldo | **sinkron** | angkanya yang ditunggu pengguna |
| Kirim struk | **asinkron** | boleh tiba satu menit kemudian |
| Potong stok | **sinkron** | kalau habis, pembeli harus tahu sekarang juga |
| Laporan bulanan | **asinkron** | butuh beberapa menit, beri tahu saat selesai |

**Potong stok bisa diperdebatkan.** Banyak toko besar menerima pesanannya dulu, lalu memeriksa stoknya belakangan. Itu lebih tahan lonjakan, tetapi harus siap mengirim "maaf, ternyata habis".

**Yang harus disediakan untuk yang asinkron:** tempat melihat statusnya. "Laporanmu sedang dibuat" tanpa kabar lagi membuat orang menekan tombolnya lima kali.`
    },
    {
      petunjuk: 'Istirahat yang pendek lebih cepat tahu layanannya pulih. Apa harganya selama layanannya masih mati?',
      bahasa: 'python',
      kode: `def uji(istirahat, pulih, batas=3):
    keadaan, gagal, sejak, tunggu, sia = "tertutup", 0, 0, 0, 0
    for t in range(200):
        hidup = not 10 <= t < pulih
        if keadaan == "terbuka":
            if t - sejak < istirahat: sia += hidup; continue
            keadaan = "setengah terbuka"
        if hidup: keadaan, gagal = "tertutup", 0
        else:
            gagal += 1; tunggu += 5
            if gagal >= batas or keadaan == "setengah terbuka": keadaan, sejak = "terbuka", t
    return tunggu, sia
print("rata-rata untuk layanan yang mati 5 sampai 100 detik")
print("istirahat   menunggu sia-sia   ditolak padahal sudah pulih")
for i in (3, 10, 30):
    h = [uji(i, 10 + mati) for mati in range(5, 101)]
    print(f"{i:>5} dtk {sum(a for a, _ in h) / len(h):>12.0f} dtk {sum(b for _, b in h) / len(h):>19.0f} dtk")`,
      keluaran: `rata-rata untuk layanan yang mati 5 sampai 100 detik
istirahat   menunggu sia-sia   ditolak padahal sudah pulih
    3 dtk           96 dtk                   1 dtk
   10 dtk           38 dtk                   4 dtk
   30 dtk           21 dtk                  15 dtk`,
      catatan: `- **3 detik:** cepat tahu layanannya pulih, tetapi setiap tiga detik ada satu orang yang dikorbankan menunggu sampai batas waktunya habis
- **30 detik:** sedikit yang dikorbankan, tetapi belasan detik orang ditolak padahal layanannya sudah sehat

**Untuk layanan yang sering terganggu sebentar,** pilih yang pendek. **Untuk layanan yang kalau mati biasanya lama,** pilih yang panjang.

**Jalan tengahnya:** mulai dari 3 detik, lalu gandakan setiap kali percobaannya gagal lagi.`
    },
    {
      petunjuk: 'Yang dipindah ke antrean tidak lagi ikut menentukan apakah halamannya berhasil. Tersisa berapa?',
      jawab: 'Delapan layanan: 0,999⁸ = **99,20%**, dari 99,00%.',
      bahasa: 'python',
      kode: `for wajib in (10, 8, 5, 2):
    a = .999 ** wajib; print(f"{wajib:>2} layanan wajib: {a:.2%}, mati {(1 - a) * 30 * 24:.1f} jam per bulan")
a = .999 ** 8 * .9999; print(f"8 layanan + antrean 99,99%: {a:.2%}")`,
      keluaran: `10 layanan wajib: 99.00%, mati 7.2 jam per bulan
 8 layanan wajib: 99.20%, mati 5.7 jam per bulan
 5 layanan wajib: 99.50%, mati 3.6 jam per bulan
 2 layanan wajib: 99.80%, mati 1.4 jam per bulan
8 layanan + antrean 99,99%: 99.19%`,
      catatan: `**Naiknya kecil,** dari 7,2 jam menjadi 5,7 jam per bulan. Ketersediaan bergerak lambat selama masih banyak yang wajib.

**Baris terakhir sering dilupakan:** antreannya sendiri sekarang menjadi bagian yang wajib hidup. Untungnya antrean lebih mudah dibuat andal daripada sepuluh layanan yang masing-masing punya logika sendiri.

**Yang berubah lebih besar daripada angkanya:** kalau layanan email mati selama satu jam, pelanggan tetap bisa berbelanja, dan emailnya menyusul.`
    },
    {
      petunjuk: 'Coba keempat gangguan: normal, kembar, tertukar, dan hilang. Lihat akhirnya.',
      bahasa: 'python',
      kode: `def jalan(pesan):
    a = b = 6; versi = 0
    for no, isi in pesan:
        a = isi                       # "stok sekarang N"
        b -= 1                        # "stok berkurang 1"
    c = 6
    for no, isi in pesan:
        if no > versi: c, versi = isi, no     # "stok sekarang N, versi no"
    return a, b, c
P = [(1, 5), (2, 4), (3, 3)]
print("yang benar: 3\\n             sekarang  berkurang  sekarang+versi")
for nama, p in (("normal", P), ("kembar", [P[0], P[1], P[1], P[2]]), ("tertukar", [P[0], P[2], P[1]]), ("satu hilang", [P[0], P[2]])):
    print(f"{nama:<12} {jalan(p)[0]:>8} {jalan(p)[1]:>10} {jalan(p)[2]:>15}")`,
      keluaran: `yang benar: 3
             sekarang  berkurang  sekarang+versi
normal              3          3               3
kembar              3          2               3
tertukar            4          3               3
satu hilang         3          4               3`,
      catatan: `- **"Stok sekarang 5"** tahan kembar dan tahan hilang, tetapi rusak kalau tertukar
- **"Stok berkurang 1"** tahan tertukar, tetapi rusak kalau kembar atau hilang

**Tambahkan nomor versi** ke pesan pertama, dan keempat keadaan di atas selamat. Kecuali kalau yang hilang pesan **terakhir**: tidak ada cara mengetahuinya sampai pesan berikutnya datang.

**Kapan tetap memakai "berkurang 1":** kalau ada beberapa pengirim yang mengubah stok yang sama tanpa saling tahu. Beri setiap pesan nomor unik, dan penerimanya mengingat nomor yang sudah dikerjakan.`
    }
  ]
});

TOPICS.push({
  id: 'tersebar-p2p',
  judul: 'P2P, Gosip, CRDT & MapReduce',
  kategori: 'tersebar',
  tag: [
    'tabel hash terdistribusi',
    'peer-to-peer',
    'DHT',
    'Chord',
    'gossip',
    'CRDT',
    'MapReduce',
    'HDFS',
    'Spark',
    'sistem tanpa pusat'
  ],
  ringkas: 'Sistem yang bekerja tanpa pemimpin, dan cara menghitung data yang tidak muat di satu mesin.',
  fungsi: `**Empat gagasan yang membuat ribuan mesin bekerja sama tanpa ada yang mengatur semuanya.**

Terpakai di:

- **BitTorrent** — mencari siapa yang punya berkas tanpa peladen pusat
- **Cassandra** — menyebarkan kabar siapa yang mati lewat gosip
- **Dokumen bersama** — dua orang menyunting saat luring lalu digabung
- **Pengolahan data besar** — Hadoop dan Spark`,
  feynman: {
    inti: `**DHT**: buku telepon yang disobek dan dibagi ke seribu orang. Kamu bertanya ke satu orang, dan ia menunjuk orang yang **lebih dekat** ke halaman yang kamu cari. Sepuluh pertanyaan cukup untuk seribu orang.

**Gosip**: satu orang bercerita ke dua orang acak, lalu mereka melakukan hal yang sama. Sekelas tahu dalam beberapa menit.

**CRDT**: dua teman mencatat jumlah tamu di dua pintu. Mereka tidak perlu saling menelepon. Akhir malam, tinggal **dijumlahkan**, dan urutannya tidak penting.

**MapReduce**: menghitung semua kata di perpustakaan. Bagikan satu rak per orang, masing-masing menghitung, lalu yang mengurus kata "kucing" mengumpulkan angka dari semua orang.`,
    istilah: [
      {
        awam: 'buku telepon yang disobek',
        teknis: 'DHT'
      },
      {
        awam: 'bercerita ke dua orang acak',
        teknis: 'protokol gosip'
      },
      {
        awam: 'dijumlahkan dalam urutan apa pun',
        teknis: 'CRDT'
      },
      {
        awam: 'satu rak per orang',
        teknis: 'map'
      },
      {
        awam: 'yang mengumpulkan angka',
        teknis: 'reduce'
      },
      {
        awam: 'mengirim ke pengumpul yang tepat',
        teknis: 'shuffle'
      }
    ],
    uji: [
      'Kenapa pencarian di Chord butuh sekitar log₂ n langkah?',
      'Kenapa penghitung biasa tidak bisa digabung dari dua salinan?',
      'Bagian mana dari MapReduce yang paling mahal, dan kenapa?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menjelaskan keempatnya dengan contoh kecil, dan membuktikan bahwa penggabungan CRDT tidak bergantung urutan.',
    alat: [
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Gambar cincin Chord',
        isi: 'Enam belas nomor, lima mesin. Setiap kunci milik mesin pertama searah jarum jam.'
      },
      {
        judul: 'Buat jalan pintasnya',
        isi: 'Setiap mesin mengenal mesin di jarak 1, 2, 4, 8. Cari satu kunci dan hitung lompatannya.'
      },
      {
        judul: 'Sebarkan gosip',
        isi: 'Jalankan contoh kode dan catat jumlah putaran untuk 100 dan 10.000 mesin.'
      },
      {
        judul: 'Buat penghitung dua salinan',
        isi: 'Tambah di keduanya, gabungkan bolak-balik, lalu gabungkan **dua kali**. Hasilnya harus tetap.'
      },
      {
        judul: 'Hitung kata dengan MapReduce',
        isi: 'Tiga potong teks, dua pengumpul. Tulis isi tiap tahapnya.'
      },
      {
        judul: 'Matikan satu pekerja',
        isi: 'Kerjakan ulang hanya bagiannya. Itu keunggulan terbesar model ini.'
      }
    ],
    cek: [
      'Jumlah lompatan bertambah pelan walaupun mesinnya berlipat',
      'Penggabungan ganda tidak mengubah hasil',
      'Hasil MapReduce sama dengan hitungan satu mesin'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**P2P**

| Jenis | Mencari | Contoh |
|---|---|---|
| Berpusat | tanya peladen indeks | Napster |
| Tak terstruktur | tanya semua tetangga | Gnutella awal |
| Terstruktur (DHT) | ikuti jarak kunci, O(log n) | Chord, Kademlia (BitTorrent) |

**Gosip** (*epidemic*) menyebar ke semua mesin dalam kira-kira log n putaran, tahan terhadap mesin mati, dan bebannya merata. Bayarannya: ada saat ketika sebagian mesin belum tahu.

**CRDT** (*Conflict-free Replicated Data Type*)

Penggabungannya harus memenuhi tiga sifat:

- **komutatif**: urutan tidak penting
- **asosiatif**: pengelompokan tidak penting
- **idempoten**: diulang tidak mengubah hasil

| Nama | Isi | Gabung |
|---|---|---|
| G-Counter | satu angka per mesin | ambil yang terbesar per mesin |
| PN-Counter | dua G-Counter, tambah dan kurang | sama |
| OR-Set | elemen dengan tanda unik | gabungan himpunan |
| LWW-Register | nilai dan waktu | waktu terbaru menang |

**MapReduce**

- **Map**: tiap potong diolah di mesin yang **sudah menyimpan** datanya
- **Shuffle**: hasil dengan kunci sama dikirim ke pengumpul yang sama. Ini yang paling mahal, karena lewat jaringan.
- **Reduce**: digabung

**HDFS** memecah berkas menjadi blok besar (bawaan 128 MB) dan menyimpan tiga salinan. **Spark** menyimpan hasil antara di memori, jadi jauh lebih cepat untuk pekerjaan berulang.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def gabung(a, b):
    return {m: max(a.get(m, 0), b.get(m, 0)) for m in a.keys() | b.keys()}

pintu1, pintu2 = {"p1": 40}, {"p2": 25}
sekali = gabung(pintu1, pintu2)
dua = gabung(sekali, pintu2)                      # kabar yang sama datang lagi
print(sum(sekali.values()), sum(dua.values()), "| kalau hanya dijumlah:", 40 + 25 + 25)`,
      penjelasan: `Setiap mesin hanya menaikkan **angkanya sendiri**. Karena angka itu tidak pernah turun, "ambil yang terbesar" selalu berarti "ambil yang terbaru".

Kabar yang datang dua kali tidak merusak apa pun. Bandingkan dengan penjumlahan biasa, yang menjadi 90.

Inilah kenapa CRDT cocok dengan jaringan yang buruk: pesan boleh terlambat, tertukar, atau kembar.`
    }
  ],
  kode: {
    python: String.raw`import math
import random
from collections import Counter, defaultdict
random.seed(8)

# ---------- 1. Chord ----------
BIT = 20
def chord(n):
    simpul = sorted(random.sample(range(2 ** BIT), n))
    def pemilik(k):
        k %= 2 ** BIT
        return next((s for s in simpul if s >= k), simpul[0]) if n < 200 else simpul[cari(k)]
    def cari(k):
        lo, hi = 0, n
        while lo < hi:
            m = (lo + hi) // 2
            if simpul[m] < k: lo = m + 1
            else: hi = m
        return lo % n
    jari = {s: [pemilik(s + 2 ** i) for i in range(BIT)] for s in simpul}
    jarak = lambda a, b: (b - a) % 2 ** BIT
    total = 0
    for _ in range(300):
        s, k = random.choice(simpul), random.randrange(2 ** BIT)
        while jarak(s, k) and jarak(s, k) > 0 and pemilik(k) != s:
            maju = [f for f in jari[s] if 0 < jarak(s, f) < jarak(s, k)]
            total += 1
            if not maju:
                break
            s = max(maju, key=lambda f: jarak(s, f))
    return total / 300
print("== Chord: rata-rata lompatan ==")
for n in (16, 128, 1024):
    print("%5d mesin: %.1f lompatan (log2 = %d)" % (n, chord(n), math.log2(n)))

# ---------- 2. Gosip ----------
def gosip(n, mati=0.0):
    hidup = {i for i in range(n) if i == 0 or random.random() >= mati}
    tahu, putaran = {0}, 0
    while len(tahu) < len(hidup):
        putaran += 1
        tahu |= {x for _ in tahu for x in random.sample(range(n), 2)} & hidup
    return putaran
print("\n== Gosip ke 2 mesin acak ==")
for n in (100, 10000):
    print("%6d mesin: %d putaran, kalau 20%% mati: %d putaran" % (n, gosip(n), gosip(n, 0.2)))

# ---------- 3. CRDT: enam urutan penggabungan ----------
from itertools import permutations
def gabung(a, b):
    return {m: max(a.get(m, 0), b.get(m, 0)) for m in a.keys() | b.keys()}
salinan = [{"a": 3, "b": 1}, {"b": 4}, {"a": 2, "c": 5}]
hasil = set()
for u in permutations(salinan):
    x = {}
    for s in u: x = gabung(gabung(x, s), s)
    hasil.add(sum(x.values()))
print("\n== CRDT ==\nenam urutan, tiap kabar diulang dua kali, hasil:", hasil)

# ---------- 4. MapReduce ----------
potong = ["ayam makan jagung", "ayam makan ayam", "sapi makan rumput"]
petakan = [[(k, 1) for k in t.split()] for t in potong]
ringkas = [Counter(k for k, _ in p) for p in petakan]         # combiner di mesin asal
kirim = defaultdict(list)
for r in ringkas:
    for k, v in r.items():
        kirim[k].append(v)
print("\n== MapReduce ==")
print("lewat jaringan tanpa combiner:", sum(map(len, petakan)), "pasang, dengan:", sum(map(len, ringkas)))
print({k: sum(v) for k, v in sorted(kirim.items())})`
  },
  output: `== Chord: rata-rata lompatan ==
   16 mesin: 2.8 lompatan (log2 = 4)
  128 mesin: 4.4 lompatan (log2 = 7)
 1024 mesin: 5.8 lompatan (log2 = 10)

== Gosip ke 2 mesin acak ==
   100 mesin: 7 putaran, kalau 20% mati: 7 putaran
 10000 mesin: 14 putaran, kalau 20% mati: 17 putaran

== CRDT ==
enam urutan, tiap kabar diulang dua kali, hasil: {12}

== MapReduce ==
lewat jaringan tanpa combiner: 9 pasang, dengan: 8
{'ayam': 3, 'jagung': 1, 'makan': 3, 'rumput': 1, 'sapi': 1}`,
  proyek: [
    {
      nama: 'Dua anggota yang tidak bisa memilih (UAS Sistem Operasi)',
      isi: `Di UAS, kelompokku memasang replica set MongoDB dengan dua anggota. Kalau yang satu mati, yang tersisa tidak punya mayoritas, sehingga tidak bisa menjadi pemimpin dan tidak menerima tulisan.

Sistem tanpa pemimpin menjawab masalah itu dengan cara lain: keduanya boleh menerima tulisan, lalu digabung belakangan. Harganya, data harus berbentuk sesuatu yang **bisa** digabung. Penghitung bisa. Saldo yang tidak boleh minus tidak bisa, karena dua salinan bisa sama-sama menyetujui penarikan terakhir.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memakai CRDT untuk saldo atau stok yang tidak boleh minus.',
      kenapa: 'Setiap salinan hanya melihat datanya sendiri, jadi aturannya bisa dilanggar bersama-sama.',
      benar: 'Pakai konsensus atau satu pemilik untuk aturan seperti itu.'
    },
    {
      salah: 'Menyelesaikan bentrokan dengan "waktu terbaru menang" tanpa berpikir.',
      kenapa: 'Jam antarmesin berbeda, dan perubahan yang kalah hilang tanpa bekas.',
      benar: 'Pakai jika kehilangan satu perubahan memang bisa diterima.'
    },
    {
      salah: 'Memakai Hadoop untuk data 5 GB.',
      kenapa: 'Menyiapkan dan mengirim datanya lebih lama daripada menghitung di satu laptop.',
      benar: 'Coba satu mesin dengan alat yang baik dulu. Pindah saat benar-benar tidak muat.'
    }
  ],
  analogi: `Bayangkan desa tanpa telepon dan tanpa kepala desa.

Mencari tukang gigi: tanya tetangga, ia menunjuk orang yang lebih dekat ke sana (**DHT**). Kabar hajatan menyebar dari mulut ke mulut (**gosip**). Dua warung mencatat utang di buku masing-masing, lalu disatukan di akhir bulan (**CRDT**). Panen raya: setiap keluarga menimbang ladangnya sendiri, lalu satu orang menjumlahkan padi dan satu orang menjumlahkan jagung (**MapReduce**).`,
  latihan: [
    'Gambar cincin Chord dengan mesin 1, 4, 9, 11, 14 pada ruang 16. Siapa pemilik kunci 12 dan 15?',
    'Buat PN-Counter yang bisa berkurang.',
    'Tulis tahap map dan reduce untuk mencari suhu tertinggi per kota.',
    'Kenapa rata-rata tidak bisa langsung digabung di combiner? Perbaiki caranya.'
  ],
  kunci: [
    {
      petunjuk: 'Pemilik kunci k adalah mesin pertama yang nomornya **k atau lebih**, berjalan searah jarum jam.',
      bahasa: 'python',
      kode: `M = [1, 4, 9, 11, 14]
def pemilik(k): return next((m for m in M if m >= k), M[0])
print("letak :", " ".join(f"[{i}]" if i in M else str(i) for i in range(16)), "-> kembali ke 0")
print("kunci :", {k: pemilik(k) for k in (12, 15, 0, 4)})
for m in M: print(f"mesin {m:>2} menyimpan {[k for k in range(16) if pemilik(k) == m]}, tabel jari {[pemilik((m + 2 ** i) % 16) for i in range(4)]}")`,
      keluaran: `letak : 0 [1] 2 3 [4] 5 6 7 8 [9] 10 [11] 12 13 [14] 15 -> kembali ke 0
kunci : {12: 14, 15: 1, 0: 1, 4: 4}
mesin  1 menyimpan [0, 1, 15], tabel jari [4, 4, 9, 9]
mesin  4 menyimpan [2, 3, 4], tabel jari [9, 9, 9, 14]
mesin  9 menyimpan [5, 6, 7, 8, 9], tabel jari [11, 11, 14, 1]
mesin 11 menyimpan [10, 11], tabel jari [14, 14, 1, 4]
mesin 14 menyimpan [12, 13, 14], tabel jari [1, 1, 4, 9]`,
      catatan: `- **Kunci 12** → mesin **14**, mesin pertama setelah 12
- **Kunci 15** → mesin **1**, karena setelah 14 cincinnya kembali ke awal

**Kalau mesin 14 pergi,** hanya kunci 12, 13, dan 14 yang berpindah, ke mesin 1. Yang lain tidak tersentuh.

**Tabel jari** adalah jalan pintasnya: setiap mesin mengenal tetangga berjarak 1, 2, 4, dan 8. Dari mesin 1, mencari kunci 12 langsung melompat ke 9, lalu 11, lalu 14.`
    },
    {
      petunjuk: 'Pencacah yang hanya bertambah sudah ada. Kalau kamu punya dua, bagaimana membuat yang bisa berkurang?',
      bahasa: 'python',
      kode: `from itertools import permutations
class PN:
    def __init__(self, nama): self.nama, self.p, self.n = nama, {}, {}
    def tambah(self, k=1): self.p[self.nama] = self.p.get(self.nama, 0) + k
    def kurang(self, k=1): self.n[self.nama] = self.n.get(self.nama, 0) + k
    def nilai(self): return sum(self.p.values()) - sum(self.n.values())
    def gabung(self, o):
        for a, b in ((self.p, o.p), (self.n, o.n)):
            for m, v in b.items(): a[m] = max(a.get(m, 0), v)
A, B, C = PN("A"), PN("B"), PN("C")
A.tambah(10); B.kurang(3); C.tambah(5); C.kurang(1)
hasil = set()
for urut in permutations((A, B, C)):
    x = PN("x")
    for s in urut: x.gabung(s); x.gabung(s)               # setiap kabar datang dua kali
    hasil.add(x.nilai())
print("masing-masing melihat:", A.nilai(), B.nilai(), C.nilai())
print("setelah bertukar kabar, enam urutan:", hasil)`,
      keluaran: `masing-masing melihat: 10 -3 4
setelah bertukar kabar, enam urutan: {11}`,
      catatan: `**Kenapa tidak cukup satu angka per mesin yang boleh turun:** penggabungannya mengambil yang **terbesar**. Kalau mesin A turun dari 10 ke 7, kabar lama yang berisi 10 akan menang, dan pengurangannya hilang.

**Yang tidak bisa dijamin PN-Counter:** nilainya tidak pernah di bawah nol. Dua kasir bisa menjual barang terakhir bersamaan, dan hasilnya −1. Untuk batas seperti itu, tetap dibutuhkan kesepakatan.`
    },
    {
      petunjuk: 'Map mengeluarkan pasangan (kota, suhu). Reduce menerima satu kota dengan semua suhunya.',
      bahasa: 'python',
      kode: `from collections import defaultdict
potong = [["Jakarta,33", "Malang,24", "Jakarta,35"], ["Malang,27", "Medan,34", "rusak"], ["Jakarta,31", "Medan,36", "Malang,22"]]
def petakan(baris):
    b = baris.split(",")
    if len(b) == 2: yield b[0], int(b[1])
def ringkas(kota, suhu): return kota, max(suhu)
def jalan(pakai_combiner):
    kirim, n = defaultdict(list), 0
    for p in potong:                                      # setiap potong di mesin yang berbeda
        lokal = defaultdict(list)
        for baris in p:
            for k, v in petakan(baris): lokal[k].append(v)
        for k, v in lokal.items():
            v = [max(v)] if pakai_combiner else v
            kirim[k] += v; n += len(v)
    return dict(ringkas(k, v) for k, v in sorted(kirim.items())), n
for c in (False, True): h, n = jalan(c); print("combiner" if c else "tanpa   ", h, "lewat jaringan:", n)`,
      keluaran: `tanpa    {'Jakarta': 35, 'Malang': 27, 'Medan': 36} lewat jaringan: 8
combiner {'Jakarta': 35, 'Malang': 27, 'Medan': 36} lewat jaringan: 7`,
      catatan: `**Combiner aman di sini** karena suhu tertinggi dari beberapa suhu tertinggi tetap suhu tertinggi.

**Baris yang rusak dilewati,** bukan menghentikan semuanya. Di data sungguhan, hitung berapa yang dilewati. Kalau tiba-tiba 30%, bentuk berkasnya mungkin sudah berubah.`
    },
    {
      petunjuk: 'Rata-rata dari (10, 20) adalah 15, dan rata-rata dari (60) adalah 60. Berapa rata-rata ketiganya?',
      jawab: '**Karena setiap mesin punya jumlah data yang berbeda,** dan rata-ratanya tidak lagi membawa keterangan itu.',
      bahasa: 'python',
      kode: `mesin = [[10, 20], [60], [30, 30, 30]]
semua = [x for m in mesin for x in m]
rata = lambda d: sum(d) / len(d)
print("benar                  :", rata(semua))
print("rata-rata dari rata-rata:", rata([rata(m) for m in mesin]))
kirim = [(sum(m), len(m)) for m in mesin]
print("combiner mengirim      :", kirim)
print("digabung               :", sum(j for j, _ in kirim) / sum(n for _, n in kirim))`,
      keluaran: `benar                  : 30.0
rata-rata dari rata-rata: 35.0
combiner mengirim      : [(30, 2), (60, 1), (90, 3)]
digabung               : 30.0`,
      catatan: `**Perbaikannya:** kirim **jumlah dan banyaknya**, bukan rata-ratanya. Pembagiannya dilakukan sekali, di akhir.

**Aturan umumnya:** combiner hanya boleh melakukan operasi yang boleh dikelompokkan bebas.

| Boleh langsung | Perlu trik |
|---|---|
| jumlah, terbesar, terkecil, banyaknya | rata-rata: jumlah dan banyaknya |
| | simpangan baku: jumlah, jumlah kuadrat, banyaknya |
| | **median: tidak bisa**, kecuali mengirim semua data atau taksiran histogramnya |`
    }
  ]
});

TOPICS.push({
  id: 'tersebar-konkurensi',
  judul: 'Kendali Konkurensi Tersebar: 2PL, Timestamp & MVCC',
  kategori: 'tersebar',
  tag: [
    'concurrency control',
    'kendali konkurensi',
    '2PL',
    'two-phase locking',
    'timestamp ordering',
    'MVCC',
    'serializable',
    'deadlock tersebar',
    'lost update',
    'write skew'
  ],
  ringkas: 'Tiga cara membuat transaksi yang berjalan bersamaan tetap terlihat seperti bergantian, dan masalah barunya ketika datanya ada di beberapa mesin.',
  fungsi: `**Dua orang membeli tiket terakhir pada detik yang sama. Siapa yang mendapatkannya, dan bagaimana supaya bukan keduanya?**

Terpakai di:

- **Penjualan tiket dan stok** — mencegah jumlah menjadi minus
- **Basis data** — PostgreSQL, MySQL InnoDB, dan Oracle memakai MVCC
- **Sistem tersebar** — data satu transaksi berada di beberapa mesin
- **Bug yang hanya muncul saat ramai** — hampir selalu masalah konkurensi`,
  feynman: {
    inti: `Dua orang menulis di satu papan tulis.

- **Pakai kunci**. Siapa yang memegang spidol, dia yang menulis. Aman, tetapi yang lain menunggu. Kalau yang satu memegang spidol dan yang lain memegang penghapus, lalu keduanya saling menunggu, tidak ada yang bergerak.
- **Pakai nomor antrean**. Setiap orang dapat nomor. Kalau nomor kecil datang terlambat dan papannya sudah diubah nomor yang lebih besar, ia harus mengulang.
- **Pakai foto**. Yang membaca melihat foto papan saat ia datang. Yang menulis membuat versi baru. Pembaca tidak pernah menunggu.

Ketiganya punya nama, dan basis data sungguhan mencampurnya.`,
    istilah: [
      {
        awam: 'memegang spidol',
        teknis: 'mengunci data (lock)'
      },
      {
        awam: 'saling menunggu',
        teknis: 'deadlock'
      },
      {
        awam: 'nomor antrean',
        teknis: 'timestamp ordering'
      },
      {
        awam: 'foto papan',
        teknis: 'snapshot pada MVCC'
      },
      {
        awam: 'seolah bergantian',
        teknis: 'serializable'
      }
    ],
    uji: [
      'Kenapa kunci tidak boleh dilepas satu per satu di tengah transaksi?',
      'Kenapa pembaca dan penulis tidak saling menunggu pada MVCC?',
      'Kenapa deadlock lebih sulit ditemukan kalau datanya di dua mesin?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menemukan anomali dalam sebuah jadwal, menjelaskan ketiga cara, dan mencegah deadlock.',
    alat: [
      'Kertas untuk menggambar jadwal',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Gambar dua kolom',
        isi: 'T1 dan T2, waktu berjalan ke bawah.'
      },
      {
        judul: 'Tulis R(x) dan W(x)',
        isi: 'Susun supaya satu pembaruan hilang.'
      },
      {
        judul: 'Gambar panah konflik',
        isi: 'Operasi pada data yang sama, dan salah satunya menulis.'
      },
      {
        judul: 'Cari lingkaran',
        isi: 'Ada lingkaran berarti tidak serializable.'
      },
      {
        judul: 'Tambahkan kunci',
        isi: 'Lihat siapa yang harus menunggu.'
      }
    ],
    cek: [
      'Kamu bisa menunjuk operasi yang membuat pembaruannya hilang',
      'Kamu bisa membuat deadlock dan menghilangkannya'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Serializable** berarti hasilnya sama dengan **suatu** urutan bergantian. Urutan yang mana tidak dipersoalkan.

**Memeriksanya**: gambar **graf pendahulu**. Panah Ti → Tj kalau operasi Ti berkonflik dengan operasi Tj sesudahnya. Kalau grafnya tidak punya lingkaran, jadwalnya serializable (menurut konflik).

**Tiga cara**

| | Two-phase locking (2PL) | Timestamp ordering | MVCC |
|---|---|---|---|
| Sikapnya | cegah dulu | urutan ditentukan di awal | simpan beberapa versi |
| Kalau bentrok | menunggu | yang terlambat diulang | pembaca membaca versi lama |
| Masalahnya | deadlock | banyak pengulangan | ruang untuk versi lama, write skew |

**Two-phase locking**: ada fase **mengambil** kunci, lalu fase **melepas**. Setelah melepas satu kunci, tidak boleh mengambil lagi. Pada **strict 2PL**, kunci tulis ditahan sampai commit, supaya tidak ada yang membaca data yang nanti dibatalkan.

Jangan tertukar dengan **2PC**. 2PL mengatur kunci, 2PC mengatur kesepakatan commit antarmesin.

**MVCC dan snapshot isolation**: setiap transaksi membaca keadaan saat ia mulai. Kalau dua transaksi mengubah baris yang sama, yang kedua gagal. Yang masih lolos adalah **write skew**: keduanya membaca data yang sama, lalu mengubah baris yang **berbeda**.

**Yang berubah di sistem tersebar**

| Masalah | Cara yang lazim |
|---|---|
| Kunci tersebar di banyak mesin | setiap mesin mengelola kunci datanya sendiri |
| Deadlock melewati beberapa mesin | batas waktu, atau wait-die dan wound-wait |
| Tidak ada jam bersama | jam logis, hybrid logical clock, atau jam atom seperti Spanner |
| Pemegang kunci mati | kunci berbatas waktu (lease) dan nomor pagar (fencing token) |

**Wait-die**: transaksi tua boleh menunggu yang muda. Transaksi muda yang bertemu kunci milik yang tua langsung batal, lalu mengulang dengan timestamp **lama**. Karena arahnya selalu sama, lingkaran tidak bisa terbentuk.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def serializable(jadwal):
    panah = {(a, b) for i, (a, x, d) in enumerate(jadwal) for b, y, e in jadwal[i + 1:] if a != b and d == e and "W" in (x, y)}
    ada_lingkaran = any((b, a) in panah for a, b in panah)
    return panah, not ada_lingkaran

for nama, j in (("bergantian", "1Rx 1Wx 2Rx 2Wx"), ("selang-seling", "1Rx 2Rx 1Wx 2Wx")):
    panah, ok = serializable([(k[0], k[1], k[2]) for k in j.split()])
    print(f"{nama:<14}{j}  panah {sorted(a + '->' + b for a, b in panah)}  {'serializable' if ok else 'TIDAK'}")`,
      penjelasan: `Pada jadwal kedua, keduanya membaca nilai lama, lalu keduanya menulis. Pembaruan T1 hilang. Panahnya ke dua arah, jadi tidak ada urutan bergantian yang cocok.

Fungsi ini cukup untuk dua transaksi. Untuk tiga atau lebih, lingkarannya bisa lebih panjang dan perlu penelusuran graf.`
    },
    {
      bahasa: 'python',
      kode: `dokter = {"Ani": True, "Budi": True}              # aturan: minimal satu orang tetap jaga
foto = dict(dokter)                               # kedua transaksi membaca foto yang sama
for nama in ("Ani", "Budi"):
    if sum(foto.values()) >= 2: dokter[nama] = False      # masing-masing mengubah baris sendiri
print(dokter, "-> yang jaga:", sum(dokter.values()))`,
      penjelasan: `Inilah **write skew**. Barisnya berbeda, jadi snapshot isolation tidak melihat adanya bentrokan. Setiap transaksi benar kalau berjalan sendiri, tetapi aturannya dilanggar bersama-sama.

Perbaikannya: pakai tingkat isolasi serializable, atau kunci baris yang dibaca dengan \`SELECT ... FOR UPDATE\`.`
    }
  ],
  kode: {
    python: String.raw`import random

def jalankan(cara, stok=5, pembeli=8, benih=3):
    """Setiap pembeli: baca stok, berpikir, lalu tulis stok-1. Langkahnya diacak."""
    acak = random.Random(benih)
    versi, terjual, ulang, tunggu, pemegang = 0, 0, 0, 0, None
    aktif = {i: None for i in range(pembeli)}
    while aktif:
        i = acak.choice(list(aktif))
        if aktif[i] is None:                                  # tahap baca
            if cara == "kunci" and pemegang not in (None, i): tunggu += 1; continue
            if cara == "kunci": pemegang = i
            aktif[i] = (stok, versi)
        else:                                                 # tahap tulis
            lihat, v = aktif[i]
            if cara == "versi" and v != versi: aktif[i] = None; ulang += 1; continue
            if lihat > 0: stok = lihat - 1; versi += 1; terjual += 1
            if cara == "kunci": pemegang = None
            del aktif[i]
    return terjual, stok, tunggu, ulang

print("Stok 5, pembeli 8")
for cara in ("tanpa kendali", "kunci", "versi"):
    t, s, w, u = jalankan(cara)
    print(f"  {cara:<14} terjual {t}, sisa stok {s}, menunggu {w}, mengulang {u}  {'benar' if t + s == 5 else 'SALAH'}")

def wait_die(umur_peminta, umur_pemegang): return "menunggu" if umur_peminta < umur_pemegang else "batal, lalu ulang"

print("\nTransfer berlawanan arah: T1 (tua) memegang A ingin B, T2 (muda) memegang B ingin A")
print("  tanpa aturan : T1 menunggu T2, T2 menunggu T1 -> macet")
print(f"  wait-die     : T1 {wait_die(1, 2)}, T2 {wait_die(2, 1)}")
print("  urutan tetap : keduanya mengunci A dulu -> tidak ada lingkaran")`
  },
  output: `Stok 5, pembeli 8
  tanpa kendali  terjual 8, sisa stok 4, menunggu 0, mengulang 0  SALAH
  kunci          terjual 5, sisa stok 0, menunggu 22, mengulang 0  benar
  versi          terjual 5, sisa stok 0, menunggu 0, mengulang 9  benar

Transfer berlawanan arah: T1 (tua) memegang A ingin B, T2 (muda) memegang B ingin A
  tanpa aturan : T1 menunggu T2, T2 menunggu T1 -> macet
  wait-die     : T1 menunggu, T2 batal, lalu ulang
  urutan tetap : keduanya mengunci A dulu -> tidak ada lingkaran`,
  proyek: [
    {
      nama: 'Lima tiket, lebih dari lima pembeli yang senang (percobaan untuk catatan ini)',
      isi: `Simulasi di contoh kode menjual 5 tiket kepada 8 pembeli dengan langkah yang diacak. Tanpa kendali, jumlah yang terjual ditambah sisa stok tidak lagi 5, jadi ada tiket yang terjual lebih dari sekali. Tidak ada pesan galat sama sekali.

Dengan **kunci**, hasilnya benar dan pembeli lain menunggu. Dengan **pemeriksaan versi**, tidak ada yang menunggu, tetapi sebagian harus mengulang. Kalau bentrokan jarang, versi lebih cepat. Kalau semua orang berebut satu baris, kunci lebih hemat.

Di SQL, untuk stok seperti ini cukup satu perintah yang memeriksa dan mengubah sekaligus: \`UPDATE tiket SET stok = stok - 1 WHERE id = 7 AND stok > 0\`, lalu periksa apakah ada baris yang berubah.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Membaca stok, menghitung di aplikasi, lalu menulis hasilnya.',
      kenapa: 'Di antara baca dan tulis, orang lain bisa mengubahnya.',
      benar: 'Lakukan dalam satu perintah UPDATE bersyarat, atau kunci barisnya.'
    },
    {
      salah: 'Mengunci baris dalam urutan yang berbeda-beda.',
      kenapa: 'Dua transaksi bisa saling menunggu selamanya.',
      benar: 'Tetapkan satu urutan, misalnya id terkecil dulu.'
    },
    {
      salah: 'Memakai kunci tersebar tanpa batas waktu.',
      kenapa: 'Kalau pemegangnya mati, semua orang menunggu.',
      benar: 'Pakai lease dan nomor pagar, supaya pemegang lama yang bangun kembali ditolak.'
    }
  ],
  analogi: `Memesan ruang rapat.

**Kunci**: ambil kunci ruangannya di resepsionis, yang lain menunggu di luar. **Timestamp**: setiap orang datang dengan nomor, dan yang terlewat harus mengambil nomor baru. **MVCC**: semua orang boleh melihat salinan jadwalnya kapan saja, tetapi saat memesan, resepsionis memeriksa apakah jadwalnya sudah berubah sejak salinan itu dicetak.`,
  latihan: [
    'Tentukan apakah jadwal 1Rx 2Wx 1Wx serializable. Gambar graf pendahulunya.',
    'Apa bedanya 2PL dan 2PC? Beri satu contoh pemakaian masing-masing.',
    'Tulis jadwal dua transaksi yang menimbulkan deadlock pada data A dan B, lalu perbaiki dengan urutan penguncian.',
    'Pada wait-die, T5 memegang kunci dan T3 memintanya. Apa yang terjadi? Bagaimana kalau dibalik?',
    'Beri satu contoh write skew selain dokter jaga, lalu tulis perbaikannya dalam SQL.'
  ],
  kunci: [
    {
      petunjuk: 'Cari operasi yang berkonflik: data yang sama, transaksi berbeda, dan minimal satu menulis.',
      jawab: `**Jadwal:** 1 membaca X, 2 menulis X, 1 menulis X.

| Pasangan | Konflik? | Panah |
|---|---|---|
| 1Rx lalu 2Wx | ya | T1 → T2 |
| 2Wx lalu 1Wx | ya | T2 → T1 |`,
      bahasa: 'python',
      kode: `def graf(jadwal):
    op = [(o[0], o[1], o[2]) for o in jadwal.split()]
    return {(a[0], b[0]) for i, a in enumerate(op) for b in op[i + 1:] if a[0] != b[0] and a[2] == b[2] and "W" in (a[1], b[1])}
def lingkaran(p):
    simpul = {x for e in p for x in e}
    while simpul:
        bebas = [s for s in simpul if not any(b == s and a in simpul for a, b in p)]
        if not bebas: return True
        simpul -= set(bebas)
    return False
for j in ("1Rx 2Wx 1Wx", "1Rx 1Wx 2Wx", "1Rx 2Ry 1Wy 2Wx", "1Rx 2Rx 1Wy"):
    p = graf(j); print(f"{j:<18}", ", ".join(f"T{a}->T{b}" for a, b in sorted(p)) or "(tanpa panah)", "| tidak serializable" if lingkaran(p) else "| serializable")`,
      keluaran: `1Rx 2Wx 1Wx        T1->T2, T2->T1 | tidak serializable
1Rx 1Wx 2Wx        T1->T2 | serializable
1Rx 2Ry 1Wy 2Wx    T1->T2, T2->T1 | tidak serializable
1Rx 2Rx 1Wy        (tanpa panah) | serializable`,
      catatan: `Panahnya membentuk lingkaran, jadi **tidak serializable**.

**Artinya di dunia nyata:** T1 membaca stok 5. T2 menulis stok 4. T1 menulis 4 berdasarkan bacaan lamanya. Dua barang terjual, dan stoknya hanya berkurang satu.`
    },
    {
      petunjuk: 'Huruf L adalah *locking*, huruf C adalah *commit*. Yang satu di dalam satu basis data, yang lain di antara beberapa.',
      jawab: `| | 2PL | 2PC |
|---|---|---|
| Kepanjangan | Two-Phase **Locking** | Two-Phase **Commit** |
| Menjawab | siapa boleh menyentuh data ini sekarang? | apakah semua mesin setuju menyimpan? |
| Fase | mengambil kunci, lalu melepas | bertanya siap, lalu memutuskan |
| Menjaga | isolasi (huruf I di ACID) | atomisitas (huruf A) |
| Masalahnya | deadlock | macet kalau koordinatornya mati |

**Contoh 2PL:** dua kasir mengubah stok barang yang sama di satu basis data. Yang kedua menunggu sampai yang pertama selesai.

**Contoh 2PC:** satu transaksi memindahkan stok dari basis data gudang Jakarta ke basis data gudang Surabaya. Keduanya harus tersimpan, atau tidak sama sekali.

**Keduanya sering dipakai bersama:** selama 2PC menunggu jawaban, setiap mesin **menahan kuncinya** dengan 2PL. Itu sebabnya 2PC yang lambat memacetkan yang lain.`
    },
    {
      petunjuk: 'T1 mengunci A lalu B. T2 mengunci B lalu A. Kapan keduanya saling menunggu?',
      bahasa: 'python',
      kode: `def jalan(t1, t2, giliran):
    kunci, posisi, daftar, log = {}, {1: 0, 2: 0}, {1: t1, 2: t2}, []
    macet = 0
    for t in giliran * 6:
        d = daftar[t]
        if posisi[t] == len(d): continue
        x = d[posisi[t]]
        if kunci.get(x, t) != t: log.append(f"T{t} menunggu {x}"); macet += 1
        else: kunci[x] = t; posisi[t] += 1; log.append(f"T{t} kunci {x}"); macet = 0
        if posisi[t] == len(d):
            for k in [k for k, v in kunci.items() if v == t]: del kunci[k]
            log.append(f"T{t} selesai, melepas semua")
        if macet == 2: return log + ["DEADLOCK"]
        if all(posisi[i] == 2 for i in (1, 2)): return log
print("berlawanan :", ", ".join(jalan("AB", "BA", [1, 2])))
print("urutan sama:", ", ".join(jalan("AB", "AB", [1, 2])))`,
      keluaran: `berlawanan : T1 kunci A, T2 kunci B, T1 menunggu B, T2 menunggu A, DEADLOCK
urutan sama: T1 kunci A, T2 menunggu A, T1 kunci B, T1 selesai, melepas semua, T2 kunci A, T2 kunci B, T2 selesai, melepas semua`,
      catatan: `**Perbaikannya:** keduanya mengunci menurut urutan yang sama, misalnya menurut abjad atau nomor id. Yang kedua menunggu di kunci **pertama**, sebelum memegang apa pun, sehingga lingkarannya tidak bisa terbentuk.

**Dalam SQL:** untuk transfer dari rekening 9 ke rekening 4, tetap kunci nomor 4 dulu.

\`SELECT * FROM rekening WHERE id IN (4, 9) ORDER BY id FOR UPDATE\`

**Tetap siapkan pengulangan.** Basis data bisa mengunci sesuatu yang tidak kamu sadari, misalnya lewat indeks. Tangkap galat deadlock-nya, lalu ulangi transaksinya.`
    },
    {
      petunjuk: 'Nomor lebih kecil berarti lebih tua. Yang tua boleh menunggu. Yang muda harus mati.',
      jawab: `**T3 meminta kunci milik T5.** T3 lebih tua, jadi T3 **menunggu**.

**Dibalik: T5 meminta kunci milik T3.** T5 lebih muda, jadi T5 **dibatalkan**, lalu mengulang.

| | Yang tua meminta | Yang muda meminta |
|---|---|---|
| **Wait-die** | menunggu | batal |
| **Wound-wait** | memaksa pemegangnya batal | menunggu |

**Kenapa deadlock tidak mungkin terjadi:** pada wait-die, yang menunggu selalu lebih tua daripada yang ditunggu. Lingkaran membutuhkan seseorang yang lebih tua daripada dirinya sendiri.

**Yang harus dijaga saat mengulang:** T5 memakai lagi **nomor lamanya**. Kalau diberi nomor baru setiap kali mengulang, ia selalu menjadi yang paling muda, dan bisa dibatalkan selamanya.`
    },
    {
      petunjuk: 'Dua orang membaca syarat yang sama, lalu masing-masing mengubah baris yang **berbeda**. Setelah keduanya selesai, syaratnya dilanggar.',
      jawab: `**Contoh: tabungan bersama.** Suami dan istri punya dua rekening, dengan aturan bahwa **jumlah** keduanya tidak boleh negatif. Isinya 100 dan 100.

- Transaksi 1 membaca jumlahnya 200, lalu menarik 150 dari rekening A
- Transaksi 2 membaca jumlahnya 200, lalu menarik 150 dari rekening B

Barisnya berbeda, jadi tidak ada bentrokan tulisan. Hasilnya −50 dan −50.`,
      bahasa: 'sql',
      kode: `CREATE TABLE rekening (id CHAR(1) PRIMARY KEY, keluarga INT, saldo INT, INDEX (keluarga));
INSERT INTO rekening VALUES ('A', 1, 100), ('B', 1, 100);
START TRANSACTION;
SELECT SUM(saldo) INTO @total FROM (SELECT saldo FROM rekening WHERE keluarga = 1 FOR UPDATE) t;
UPDATE rekening SET saldo = saldo - 150 WHERE id = 'A' AND @total >= 150;
COMMIT;
START TRANSACTION;
SELECT SUM(saldo) INTO @total FROM (SELECT saldo FROM rekening WHERE keluarga = 1 FOR UPDATE) t;
UPDATE rekening SET saldo = saldo - 150 WHERE id = 'B' AND @total >= 150;
SELECT ROW_COUNT() AS ditarik_dari_b;
COMMIT;
SELECT id, saldo FROM rekening;`,
      keluaran: `+----------------+
| ditarik_dari_b |
+----------------+
|              0 |
+----------------+
+----+-------+
| id | saldo |
+----+-------+
| A  |   -50 |
| B  |   100 |
+----+-------+`,
      catatan: `**\`FOR UPDATE\` mengunci semua baris yang dibaca,** bukan hanya yang akan diubah. Transaksi kedua menunggu, lalu melihat jumlahnya tinggal 50, dan penarikannya ditolak.

**Dua cara lain:**

- Tingkat isolasi \`SERIALIZABLE\`. Basis datanya yang menjaga, dan aplikasimu harus siap mengulang
- Simpan jumlahnya di **satu** baris, misalnya di tabel keluarga. Sekarang bentrokannya terlihat`
    }
  ]
});

TOPICS.push({
  id: 'tersebar-objek-berkas',
  judul: 'Objek Tersebar, Penamaan & Sistem Berkas Tersebar',
  kategori: 'tersebar',
  tag: [
    'objek tersebar',
    'RMI',
    'CORBA',
    'stub',
    'skeleton',
    'penamaan',
    'DNS',
    'name service',
    'sistem berkas tersebar',
    'NFS',
    'HDFS',
    'cache'
  ],
  ringkas: 'Memanggil objek di mesin lain seolah lokal, menemukan alamatnya lewat nama, dan membaca berkas yang tersimpan di banyak komputer.',
  fungsi: `**Program sebaiknya tidak perlu tahu di komputer mana datanya berada. Tetapi seseorang harus tahu.**

Terpakai di:

- **DNS** — setiap kali kamu membuka situs
- **Folder bersama di lab** — berkasmu muncul di komputer mana pun
- **Pengolahan data besar** — HDFS dan penyimpanan objek
- **Kubernetes** — layanan dipanggil dengan nama, bukan alamat IP`,
  feynman: {
    inti: `Kamu menelepon restoran dan memesan. Kamu tidak ke dapurnya. Yang bicara denganmu adalah **pelayan telepon**, dan ia meneruskan pesananmu ke dapur. Rasanya seperti bicara langsung dengan kokinya.

Bagaimana kamu tahu nomornya? Dari **buku telepon**. Kalau restorannya pindah, nomornya diganti di buku, dan kamu tetap mencari nama yang sama.

Lalu resep-resepnya disimpan di mana? Di **beberapa lemari** di tempat berbeda, masing-masing dengan salinan. Kalau satu lemari terbakar, resepnya masih ada.`,
    istilah: [
      {
        awam: 'pelayan telepon di sisimu',
        teknis: 'stub atau proxy'
      },
      {
        awam: 'penerima di sisi dapur',
        teknis: 'skeleton'
      },
      {
        awam: 'buku telepon',
        teknis: 'layanan penamaan (name service)'
      },
      {
        awam: 'lemari resep di beberapa tempat',
        teknis: 'sistem berkas tersebar'
      },
      {
        awam: 'menyimpan fotokopi di mejamu',
        teknis: 'cache klien'
      }
    ],
    uji: [
      'Apa yang tidak bisa disembunyikan oleh stub?',
      'Kenapa nama dan alamat sebaiknya dipisah?',
      'Kenapa HDFS buruk untuk jutaan berkas kecil?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menjelaskan perjalanan satu panggilan objek jarak jauh dan memilih jenis penyimpanan yang tepat.',
    alat: [
      'Python 3',
      'Terminal untuk mencoba `nslookup`'
    ],
    langkah: [
      {
        judul: 'Cari satu alamat',
        isi: 'Jalankan `nslookup example.com`.'
      },
      {
        judul: 'Tulis stub sederhana',
        isi: 'Objek yang mengubah pemanggilan metode menjadi pesan.'
      },
      {
        judul: 'Pindahkan servernya',
        isi: 'Ganti alamatnya di layanan penamaan. Kliennya tidak diubah.'
      },
      {
        judul: 'Tambahkan cache',
        isi: 'Lalu ubah datanya di server. Apa yang dibaca klien?'
      },
      {
        judul: 'Potong berkas menjadi blok',
        isi: 'Simpan setiap blok di tiga mesin, lalu matikan satu.'
      }
    ],
    cek: [
      'Kamu bisa menyebutkan urutan stub, jaringan, skeleton',
      'Kamu bisa menjelaskan kenapa cache bisa memberi data basi'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Objek tersebar**

1. Klien memanggil metode pada **stub**
2. Stub membungkus argumennya menjadi byte (*marshalling*) dan mengirimnya
3. **Skeleton** di server membukanya dan memanggil objek yang asli
4. Hasilnya kembali lewat jalan yang sama

| Teknologi | Ciri |
|---|---|
| Java RMI | khusus Java, objek Java bisa dikirim |
| CORBA | lintas bahasa, antarmukanya ditulis dalam IDL |
| gRPC | lintas bahasa, memakai Protocol Buffers, berpusat pada layanan |

CORBA jarang dipakai di proyek baru, tetapi gagasan IDL-nya hidup terus di gRPC.

**Yang tidak bisa disembunyikan**: panggilan jarak jauh jauh lebih lambat, bisa gagal sebagian, dan tidak berbagi memori.

**Penamaan**

| Jenis | Contoh | Ciri |
|---|---|---|
| Datar | kunci hash, UUID | tidak berisi petunjuk letak |
| Bertingkat | \`www.example.com\` | dicari dari kanan, setiap bagian punya pengelola |
| Berdasarkan atribut | "printer warna di lantai 2" | dicari dari sifatnya |

**DNS** mencari bertahap: server akar, lalu \`.com\`, lalu \`example.com\`. Hasilnya disimpan selama **TTL**. TTL panjang mengurangi beban, tetapi perubahan alamat lebih lama menyebar.

**Sistem berkas tersebar**

| | NFS | HDFS |
|---|---|---|
| Tujuan | berkas biasa, folder bersama | berkas sangat besar, dibaca berurutan |
| Letak data | satu server per folder | blok 128 MB (bawaan), tiga salinan |
| Mengubah isi | bisa di mana saja | hanya menambah di akhir |
| Yang mengetahui letak | servernya | NameNode |
| Kelemahan | server bisa menjadi titik mati tunggal | tidak cocok untuk berkas kecil dan akses acak |

**Kesepakatan cache di NFS**: *close-to-open*. Perubahan dikirim ketika berkas ditutup, dan diperiksa ketika berkas dibuka lagi. Dua orang yang membuka berkas yang sama bersamaan bisa melihat isi berbeda.

Penyimpanan objek seperti S3 memakai kunci dan isi, bukan folder sungguhan. Tanda \`/\` di namanya hanya bagian dari nama.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `import json

class Kalkulator:                      # objek asli di server
    def tambah(self, a, b): return a + b

def skeleton(byte_):                   # sisi server: buka pesan, panggil objeknya
    p = json.loads(byte_)
    return json.dumps(getattr(Kalkulator(), p["metode"])(*p["arg"])).encode()

class Stub:                            # sisi klien: panggilan menjadi pesan
    def __getattr__(self, metode):
        def panggil(*arg):
            pesan = json.dumps({"metode": metode, "arg": arg}).encode()
            print("lewat jaringan:", pesan)
            return json.loads(skeleton(pesan))
        return panggil

print("hasil:", Stub().tambah(2, 3))`,
      penjelasan: `Dari sisi klien, \`Stub().tambah(2, 3)\` terlihat seperti panggilan biasa. Di baliknya ada byte yang dikirim.

Contoh ini memanggil metode apa pun yang diminta. Server sungguhan harus punya **daftar metode yang boleh dipanggil**, dan tidak boleh membuka data dengan \`pickle\` dari pihak yang tidak dipercaya.`
    },
    {
      bahasa: 'python',
      kode: `from math import ceil

BLOK = 128                                     # MB
for nama, jumlah, mb in (("1 berkas 10 GB", 1, 10240), ("10.240 berkas 1 MB", 10240, 1)):
    blok = jumlah * ceil(mb / BLOK)
    print(f"{nama:<20} data {jumlah * mb} MB, objek yang dicatat NameNode {jumlah + blok:>6}")`,
      penjelasan: `Jumlah datanya sama, tetapi catatannya 250 kali lebih banyak. NameNode menyimpan semua catatan itu di **memori**, jadi yang habis lebih dulu bukan ruang disk, melainkan RAM-nya.

Berkas kecil tidak memakan 128 MB penuh di disk. Yang boros adalah catatannya.`
    }
  ],
  kode: {
    python: String.raw`import random
from itertools import combinations

class Penamaan:
    def __init__(self): self.tabel = {}
    def daftar(self, nama, alamat, ttl): self.tabel[nama] = (alamat, ttl)

class Klien:
    def __init__(self, pusat): self.pusat, self.cache, self.tanya = pusat, {}, 0
    def cari(self, nama, waktu):
        if nama in self.cache and waktu < self.cache[nama][1]: return self.cache[nama][0]
        self.tanya += 1
        alamat, ttl = self.pusat.tabel[nama]
        self.cache[nama] = (alamat, waktu + ttl)
        return alamat

print("Layanan pindah alamat pada detik 103, klien bertanya setiap detik")
for ttl in (5, 60, 300):
    p = Penamaan(); p.daftar("nilai", "10.0.0.1", ttl)
    k, salah = Klien(p), 0
    for t in range(600):
        if t == 103: p.daftar("nilai", "10.0.0.2", ttl)
        salah += k.cari("nilai", t) != p.tabel["nilai"][0]
    print(f"  TTL {ttl:>3}: bertanya ke pusat {k.tanya:>3} kali, salah alamat {salah:>3} detik")

print("\nBerkas 1 GB, blok 128 MB, tiga salinan di 10 mesin")
acak = random.Random(4)
letak = {b: set(acak.sample(range(10), 3)) for b in range(8)}
print("  blok 0 ada di mesin", sorted(letak[0]))
for mati in (1, 2, 3):
    semua = list(combinations(range(10), mati))
    hilang = sum(any(m <= set(k) for m in letak.values()) for k in semua)
    print(f"  {mati} mesin mati bersamaan: ada blok yang hilang pada {hilang} dari {len(semua)} kemungkinan")`
  },
  output: `Layanan pindah alamat pada detik 103, klien bertanya setiap detik
  TTL   5: bertanya ke pusat 120 kali, salah alamat   2 detik
  TTL  60: bertanya ke pusat  10 kali, salah alamat  17 detik
  TTL 300: bertanya ke pusat   2 kali, salah alamat 197 detik

Berkas 1 GB, blok 128 MB, tiga salinan di 10 mesin
  blok 0 ada di mesin [1, 3, 4]
  1 mesin mati bersamaan: ada blok yang hilang pada 0 dari 10 kemungkinan
  2 mesin mati bersamaan: ada blok yang hilang pada 0 dari 45 kemungkinan
  3 mesin mati bersamaan: ada blok yang hilang pada 8 dari 120 kemungkinan`,
  proyek: [
    {
      nama: 'Menurunkan TTL sehari sebelumnya (percobaan untuk catatan ini)',
      isi: `Simulasi di contoh kode memindahkan sebuah layanan pada detik ke-103. Dengan TTL 300, klien memakai alamat lama selama **197 detik**, tetapi hanya bertanya dua kali. Dengan TTL 5, hanya 2 detik yang salah, tetapi pertanyaannya 120 kali. Paling buruk, lamanya salah alamat sama dengan TTL-nya.

Trik yang lazim dipakai administrator: turunkan TTL **sebelum** hari pemindahan, pindahkan, lalu naikkan lagi.

Bagian kedua menunjukkan kenapa salinannya tiga. Satu atau dua mesin mati tidak menghilangkan apa pun. HDFS juga segera menyalin ulang blok yang salinannya berkurang.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memanggil metode jarak jauh di dalam perulangan.',
      kenapa: 'Seratus panggilan 20 ms berarti dua detik.',
      benar: 'Kirim satu panggilan yang membawa seluruh daftarnya.'
    },
    {
      salah: 'Menulis alamat IP langsung di kode.',
      kenapa: 'Setiap pemindahan server berarti mengubah dan memasang ulang semua klien.',
      benar: 'Pakai nama, dan biarkan layanan penamaan yang menjawab alamatnya.'
    },
    {
      salah: 'Menganggap tiga salinan sama dengan cadangan.',
      kenapa: 'Berkas yang terhapus akan terhapus di ketiganya.',
      benar: 'Tetap buat cadangan terpisah yang punya riwayat.'
    }
  ],
  analogi: `Perpustakaan yang bukunya tersebar di banyak gedung.

**Katalog** memberi tahu gedung dan raknya: itu penamaan. **Petugas** yang mengambilkan buku untukmu adalah stub. Buku yang sering dicari punya beberapa **salinan** di gedung berbeda. Dan fotokopi di tasmu adalah cache: praktis, tetapi tidak ikut berubah kalau edisi barunya terbit.`,
  latihan: [
    'Urutkan: skeleton memanggil objek, stub membungkus argumen, hasil dikirim kembali, klien memanggil metode, server membuka pesan.',
    'TTL sebuah nama 3600 detik dan servernya dipindah sekarang. Berapa lama paling buruk klien memakai alamat lama? Apa yang sebaiknya dilakukan sebelumnya?',
    'Hitung jumlah blok dan ruang disk total untuk berkas 1 GB di HDFS dengan blok 128 MB dan tiga salinan.',
    'Pilih NFS, HDFS, atau penyimpanan objek untuk: folder tugas lab, log web 5 TB, foto profil pengguna. Beri alasannya.',
    'Ubah stub di contoh supaya menolak metode yang tidak ada di daftar yang diizinkan.'
  ],
  kunci: [
    {
      petunjuk: 'Mulai dari klien, lalu ikuti pesannya sampai kembali lagi.',
      jawab: `1. **Klien memanggil metode**
2. **Stub membungkus argumen**
3. **Server membuka pesan**
4. **Skeleton memanggil objek**
5. **Hasil dikirim kembali**

**Yang terlihat oleh pemrogramnya hanya langkah 1 dan 5.** Tiga langkah di tengah dibuatkan oleh alatnya.

**Di setiap langkah ada yang bisa gagal:**

- Langkah 2: argumennya tidak bisa diubah menjadi byte, misalnya sebuah koneksi basis data
- Antara 2 dan 3: jaringannya putus
- Langkah 4: objeknya melempar kesalahan, dan kesalahan itu harus ikut dikirim pulang
- Langkah 5: jawabannya hilang. Metodenya sudah dijalankan, tetapi klien tidak tahu`
    },
    {
      petunjuk: 'Klien yang baru saja bertanya sedetik sebelum dipindah, menyimpan alamat lamanya sampai kapan?',
      jawab: `Paling buruk **3.600 detik, yaitu satu jam**.

**Yang sebaiknya dilakukan sebelumnya:**

1. Minimal satu jam sebelum pindah, turunkan TTL-nya menjadi 60 detik
2. Tunggu sampai satu jam itu lewat. Klien yang masih memegang TTL lama harus habis dulu
3. Pindahkan servernya
4. Biarkan server lama tetap melayani beberapa jam, atau teruskan ke yang baru
5. Setelah tenang, kembalikan TTL-nya ke 3.600`,
      bahasa: 'python',
      kode: `def salah(ttl_lama, ttl_baru, turunkan, pindah):
    terburuk = 0
    for mulai in range(ttl_lama):                       # klien bertanya pada saat yang berbeda-beda
        t = mulai
        while True:
            ttl = ttl_baru if t >= turunkan else ttl_lama
            if t + ttl > pindah: break
            t += ttl
        if t < pindah: terburuk = max(terburuk, t + ttl - pindah)
    return terburuk
print("TTL tidak diturunkan          :", salah(3600, 3600, 0, 20000), "detik")
print("diturunkan 2 jam sebelumnya   :", salah(3600, 60, 12800, 20000), "detik")
print("diturunkan 10 menit sebelumnya:", salah(3600, 60, 19400, 20000), "detik")`,
      keluaran: `TTL tidak diturunkan          : 3599 detik
diturunkan 2 jam sebelumnya   : 59 detik
diturunkan 10 menit sebelumnya: 2999 detik`,
      catatan: `**Baris terakhir adalah kesalahan yang paling umum:** TTL diturunkan terlalu dekat dengan pemindahannya. Hasilnya hampir sama dengan tidak diturunkan.

**Sebagian klien tidak menuruti TTL.** Karena itu langkah 4 jangan dilewati.`
    },
    {
      petunjuk: 'Bagi ukurannya dengan ukuran blok. Lalu setiap blok disimpan tiga kali.',
      jawab: `- Blok: 1.024 / 128 = **8 blok**
- Salinan: 8 × 3 = **24**
- Ruang disk: 1 GB × 3 = **3 GB**`,
      bahasa: 'python',
      kode: `from math import ceil
for nama, mb in (("1 GB", 1024), ("1 GB + 1 MB", 1025), ("10 MB", 10)):
    b = ceil(mb / 128); print(f"{nama:<12} {b} blok, {b * 3} salinan, disk {mb * 3} MB, blok terakhir berisi {mb - (b - 1) * 128} MB")`,
      keluaran: `1 GB         8 blok, 24 salinan, disk 3072 MB, blok terakhir berisi 128 MB
1 GB + 1 MB  9 blok, 27 salinan, disk 3075 MB, blok terakhir berisi 1 MB
10 MB        1 blok, 3 salinan, disk 30 MB, blok terakhir berisi 10 MB`,
      catatan: `**Baris kedua:** blok kesembilannya hanya berisi 1 MB, dan hanya memakai 1 MB di disk. Yang bertambah satu penuh adalah catatannya di NameNode.

**Kenapa harus tiga:** tahan dua mesin mati bersamaan. Untuk data yang jarang dibuka, Hadoop 3 juga menyediakan *erasure coding*: ketahanan serupa dengan ruang sekitar 1,5 kali, tetapi pemulihannya lebih mahal.`
    },
    {
      petunjuk: 'Siapa yang mengubah berkasnya, sebesar apa, dan dibaca dengan cara apa?',
      jawab: `| Kebutuhan | Pilihan | Alasan |
|---|---|---|
| Folder tugas lab | **NFS** | banyak berkas kecil, sering diubah, dan dibuka seperti folder biasa |
| Log web 5 TB | **HDFS** | sangat besar, hanya ditambah, dan dibaca dari awal sampai akhir |
| Foto profil | **penyimpanan objek** | dibaca lewat alamat web, jarang berubah, jumlahnya jutaan |

**Kalau tertukar:**

- Foto profil di HDFS: jutaan berkas kecil menghabiskan memori NameNode
- Folder tugas di penyimpanan objek: mengubah satu baris berarti mengunggah ulang seluruh berkasnya
- Log 5 TB di NFS: satu server harus membaca semuanya sendirian

**Untuk log 5 TB sekarang,** banyak yang memilih penyimpanan objek juga, lalu mengolahnya dengan Spark. Lebih murah, dan mesin pengolahnya bisa dimatikan saat tidak dipakai.`
    },
    {
      petunjuk: 'Pemeriksaannya dipasang di sisi mana? Siapa pun bisa mengirim pesan tanpa memakai stub-mu.',
      bahasa: 'python',
      kode: `import json
class Kalkulator:
    def tambah(self, a, b): return a + b
    def kali(self, a, b): return a * b
    def _hapus_semua(self): return "SEMUA DATA TERHAPUS"
BOLEH = {"tambah": 2, "kali": 2}                              # nama metode -> banyaknya argumen
def skeleton(byte_):                                          # server: pemeriksaan yang sesungguhnya
    p = json.loads(byte_); m, arg = p.get("metode"), p.get("arg", [])
    if m not in BOLEH: return json.dumps({"galat": f"metode {m} tidak diizinkan"}).encode()
    if len(arg) != BOLEH[m]: return json.dumps({"galat": f"{m} butuh {BOLEH[m]} argumen"}).encode()
    return json.dumps({"hasil": getattr(Kalkulator(), m)(*arg)}).encode()
class Stub:
    def __getattr__(self, m):
        if m not in BOLEH: raise AttributeError(f"stub: tidak ada metode {m}")   # klien: supaya cepat ketahuan
        def panggil(*arg):
            j = json.loads(skeleton(json.dumps({"metode": m, "arg": arg}).encode()))
            if "galat" in j: raise RuntimeError(j["galat"])
            return j["hasil"]
        return panggil
print(Stub().tambah(2, 3), Stub().kali(4, 5))
try: Stub()._hapus_semua()
except AttributeError as e: print("ditolak di klien :", e)
print("tanpa stub       :", skeleton(b'{"metode": "_hapus_semua"}').decode())
print("tanpa stub       :", skeleton(b'{"metode": "tambah", "arg": [1]}').decode())`,
      keluaran: `5 20
ditolak di klien : stub: tidak ada metode _hapus_semua
tanpa stub       : {"galat": "metode _hapus_semua tidak diizinkan"}
tanpa stub       : {"galat": "tambah butuh 2 argumen"}`,
      catatan: `**Soalnya meminta mengubah stub, tetapi yang melindungi adalah skeleton.** Penyerang tidak memakai stub-mu. Ia mengirim byte-nya langsung, seperti dua baris terakhir.

Pemeriksaan di stub tetap berguna: salah ketik ketahuan sebelum lewat jaringan.

**Daftar yang diizinkan, bukan daftar yang dilarang.** Metode baru yang kamu tulis bulan depan otomatis tertutup, sampai kamu sengaja membukanya.`
    }
  ]
});
