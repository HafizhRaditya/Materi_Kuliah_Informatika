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
  ]
});
