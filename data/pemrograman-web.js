/* ============================================================
   pemrograman-web.js — materi Pemrograman Web 1 (Semester 3)

   Disusun dari berkas kuliah sendiri:
     - Tugas Menginstall CI_*.docx  pemasangan CodeIgniter 4 lewat
                                    Composer di Laragon, lalu
                                    php spark serve
     - Tugas Pemweb Pertemuan 4_*.docx
     - LearnConnect.pptx            projek kelompok
     - Praktikum Pemograman Web 1/  latihan HTML, CSS, form, tabel,
                                    hyperlink, dan JavaScript

   Bagian HTML, CSS, dan JavaScript SENGAJA TIDAK diulang di sini,
   karena sudah dibahas tuntas di mata kuliah Web Desain semester 2.
   Materi ini fokus pada yang membedakan Pemrograman Web 1: sisi
   SERVER — PHP, pola MVC, dan framework CodeIgniter 4.

   Topik di sini memakai `judulLogicSyntax` menjadi "Bedah Kode".

   Tiga topik tambahan (anatomi HTTP, form & pola PRG, unggah
   berkas yang aman) disusun dari REFERENSI LUAR -- keterangan
   lengkapnya ada di kepala bagian tambahan di bawah.
   ============================================================ */

TOPICS.push({
  id: 'pemweb-php-dasar',
  judul: 'PHP & Pemrograman Sisi Server',
  kategori: 'pemrograman-web',
  tag: ['PHP', 'server-side', 'GET', 'POST', 'superglobal', 'session'],
  ringkas: 'Kode yang berjalan di server sebelum halaman dikirim — dan kenapa itu mengubah segalanya soal keamanan.',

  fungsi: `**Membuat halaman yang isinya berubah menurut data, bukan tetap seperti HTML biasa.**

Terpakai di:

- **Setiap aplikasi web** yang menyimpan data — pendaftaran, katalog, laporan
- **Menghubungkan halaman dengan basis data**
- **Menangani formulir** — menerima, memvalidasi, menyimpan
- **Sesi dan autentikasi** — mengingat siapa yang sedang masuk

Yang paling perlu dipahami sejak awal, dan sering keliru: **kode sisi peladen berjalan sebelum halaman sampai ke peramban.**

Pengguna **tidak pernah** melihat kode PHP-mu — ia hanya melihat hasilnya. Karena itu validasi di JavaScript bisa dilewati, sedangkan validasi di PHP tidak.

Dan sebaliknya: apa pun yang kamu tulis ke halaman **pasti terlihat**, termasuk komentar dan data yang tidak sengaja ikut tercetak.`,

  feynman: {
    inti: `Server itu **dapur restoran**, browser itu **meja tamu**. Tamu hanya melihat piring yang keluar (HTML), tidak pernah melihat dapurnya (kode PHP). Karena itu semua pemeriksaan penting harus dilakukan di dapur. Pemeriksaan di meja, seperti atribut \`required\` di form, hanya sopan santun yang bisa dilewati siapa pun yang mengirim pesanan langsung ke dapur.

Session itu **nomor meja**. Server mencatat pesanan per nomor meja lewat cookie, jadi tamu di meja lain punya catatannya sendiri. Data yang disimpan di session milik satu browser, bukan milik semua orang.`,
    istilah: [
      { awam: 'dapur', teknis: 'server (PHP)' },
      { awam: 'meja tamu', teknis: 'browser / klien' },
      { awam: 'piring yang keluar', teknis: 'respons HTML' },
      { awam: 'nomor meja', teknis: 'session ID di cookie' },
      { awam: 'catatan pesanan per meja', teknis: '$_SESSION' },
      { awam: 'pemeriksaan di dapur', teknis: 'validasi sisi server' }
    ],
    uji: [
      'Kenapa atribut required dan min di form tidak cukup untuk menjaga data?',
      'Kenapa inventaris yang dibuka di browser lain isinya berbeda?',
      'Apa bedanya kata sandi yang disimpan dengan md5() dan dengan password_hash()?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya halaman PHP yang menerima formulir, memvalidasi masukannya di sisi peladen, dan menyimpannya ke basis data dengan aman.`,
    alat: [
      'XAMPP, Laragon, atau PHP built-in server',
      'Peramban',
      'MySQL atau SQLite'
    ],
    langkah: [
      { judul: 'Jalankan peladen tanpa memasang apa pun berat',
        isi: `PHP punya peladen bawaan: \`php -S localhost:8000\` di folder proyekmu.

Cukup untuk belajar dan mengembangkan. XAMPP atau Laragon baru diperlukan kalau kamu butuh MySQL sekalian.` },
      { judul: 'Buktikan kode berjalan di peladen',
        isi: `Buat halaman yang mencetak waktu sekarang, lalu buka **View Source** di peramban.

Kamu akan melihat **hasilnya** saja — tag \`<?php\` tidak ada di sana.

Ini bukti langsung bahwa kodenya dijalankan sebelum dikirim, dan penjelasan terbaik tentang apa arti "sisi peladen".` },
      { judul: 'Terima formulir dengan metode yang tepat',
        isi: `- **GET** untuk pencarian dan penyaringan — bisa di-bookmark dan dibagikan
- **POST** untuk yang **mengubah data** — pendaftaran, penyuntingan, penghapusan

Jangan pernah memakai GET untuk mengubah data. Ia bisa terpanggil ulang oleh peramban, terekam di riwayat, dan terlihat di log peladen.` },
      { judul: 'Validasi ulang di sisi peladen',
        isi: `Apa pun yang kamu periksa di JavaScript, **periksa lagi** di PHP.

Siapa pun bisa mematikan JavaScript atau mengirim permintaan langsung tanpa peramban.

Pakai \`filter_var($email, FILTER_VALIDATE_EMAIL)\` dan pemeriksaan panjang, bukan menulis pola sendiri.` },
      { judul: 'Jinakkan keluaran',
        isi: `Setiap data yang berasal dari pengguna dan ditampilkan kembali harus dilewatkan \`htmlspecialchars\`.

Buktikan: kirim \`<b>tebal</b>\` lewat formulir dan lihat apakah ia tampil tebal atau sebagai teks.

Kalau tampil tebal, halamanmu rentan XSS.` },
      { judul: 'Pakai sesi untuk mengingat pengguna',
        isi: `- \`session_start()\` di paling atas, **sebelum keluaran apa pun**
- \`$_SESSION['user_id'] = $id;\` setelah berhasil masuk
- periksa keberadaannya di tiap halaman yang butuh login

Galat "headers already sent" hampir selalu berarti ada spasi atau keluaran sebelum \`session_start\`.` },
      { judul: 'Pisahkan berkas konfigurasi',
        isi: `Simpan kredensial basis data di berkas terpisah yang **tidak** masuk Git.

Tambahkan ke \`.gitignore\`, dan sediakan \`config.contoh.php\` berisi nama variabelnya saja.

Ini kebiasaan yang mencegah kebocoran paling sering terjadi.` }
    ],
    cek: [
      'View Source tidak menampilkan satu pun tag PHP',
      'Formulirmu menolak data tidak sah meski JavaScript dimatikan',
      'Masukan berisi tag HTML ditampilkan sebagai teks, bukan dijalankan'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',

  konsep: `
Di Web Desain kamu menulis **HTML, CSS, dan JavaScript** — semuanya berjalan di **peramban pengguna**. Itu disebut **sisi klien**.

**PHP berjalan di sisi server.** Bedanya menentukan hampir segalanya.

**Apa yang sebenarnya terjadi**

- Peramban meminta \`/produk.php\`
- **Server menjalankan** kode PHP-nya
- PHP menghasilkan **HTML biasa**
- **HTML itu** yang dikirim ke peramban

Perhatikan akibatnya: **pengguna tidak pernah melihat kode PHP-mu.** Yang sampai ke peramban hanya hasilnya. Klik kanan lalu *View Source* tidak akan menampilkan satu baris PHP pun.

Inilah yang membuat PHP bisa dipercaya untuk hal yang tidak boleh dipercayakan ke JavaScript: **kata sandi basis data, kunci API, dan aturan yang tidak boleh dilanggar.**

Ini melanjutkan langsung prinsip dari topik Keamanan Informasi: **pemeriksaan di sisi klien untuk kenyamanan, pemeriksaan di sisi server untuk jaminan.**

**Sintaks dasar**

- Kode dibungkus **\`<?php ... ?>\`**
- Setiap pernyataan diakhiri **titik koma**
- Variabel selalu berawalan **\`$\`**, dan **peka huruf besar-kecil**
- Tipe datanya **dinamis** — tidak perlu dideklarasikan
- Penyambung teks memakai **titik**, bukan plus

Titik sebagai penyambung sering menjebak orang yang terbiasa JavaScript. Di PHP, \`"a" + "b"\` bukan penyambungan.

**Superglobal**

Variabel bawaan yang bisa diakses dari mana saja:

- **\`$_GET\`** — data dari parameter URL
- **\`$_POST\`** — data dari form yang dikirim dengan metode POST
- **\`$_SESSION\`** — data yang bertahan antar-permintaan
- **\`$_COOKIE\`** — data yang tersimpan di peramban
- **\`$_FILES\`** — berkas yang diunggah
- **\`$_SERVER\`** — keterangan tentang permintaan dan server

**GET dan POST — kapan memakai yang mana**

- **GET** — data ada di URL, terlihat, bisa di-bookmark, panjangnya terbatas. Untuk **mengambil** data: pencarian, penyaringan, halaman.
- **POST** — data di badan permintaan, tidak terlihat di URL, panjangnya jauh lebih longgar. Untuk **mengubah** data: login, pendaftaran, penyimpanan.

Aturannya: **GET tidak boleh mengubah apa pun.** Kalau sebuah tautan menghapus data, mesin pencari yang menjelajahi situsmu bisa **menghapus seluruh isinya** tanpa niat jahat.

**HTTP tidak punya ingatan**

Setiap permintaan HTTP berdiri sendiri; server **tidak mengingat** siapa kamu dari permintaan sebelumnya. **Session** dipakai untuk menambal ini: server menyimpan data di sisinya, lalu memberi pengunjung sebuah **ID sesi** lewat cookie.

**Tiga bahaya yang harus disadari sejak awal**

- **SQL injection** — masukan pengguna disambung mentah ke kueri. Sudah dibahas di topik DCL Basis Data. Penyelesaiannya **prepared statement**.
- **XSS** — masukan pengguna ditampilkan mentah sebagai HTML. Penyelesaiannya **\`htmlspecialchars()\`** saat menampilkan.
- **Menyimpan sandi apa adanya** — pakai **\`password_hash()\`** dan **\`password_verify()\`**, yang memakai bcrypt.

Ketiganya adalah penerapan langsung dari yang kamu pelajari di Basis Data dan PTI.
`,

  logicSyntax: [
    {
      bahasa: 'php',
      kode: '<?php\n// Kode ini berjalan di SERVER. Pengguna tidak pernah melihatnya.\n$sandi_db = "rahasia123";      // aman -- tidak ikut terkirim\n$nama = "Haikal";\n\n// Yang SAMPAI ke peramban hanya hasilnya:\necho "<h1>Halo " . $nama . "</h1>";\n// -> <h1>Halo Haikal</h1>\n?>\n\n<!-- Bandingkan: JavaScript berjalan di PERAMBAN.\n     Apa pun yang ditulis di sana BISA DIBACA siapa saja. -->',
      penjelasan: `
Perbedaan tempat berjalan inilah yang menentukan **apa yang boleh kamu percayakan** ke masing-masing.

Variabel \`$sandi_db\` di atas **tidak pernah meninggalkan server**. Ia dipakai untuk menyambung ke basis data, lalu dibuang saat permintaan selesai. Pengguna yang membuka *View Source* hanya melihat \`<h1>Halo Haikal</h1>\` — tidak ada jejak PHP sama sekali.

Bandingkan dengan menaruh sandi yang sama di JavaScript: **siapa pun bisa membacanya** dalam tiga detik.

Perhatikan **penyambungan memakai titik**, bukan plus:

\`"<h1>Halo " . $nama . "</h1>"\`

Ini menjebak orang yang terbiasa JavaScript. Di PHP, tanda plus **selalu berarti penjumlahan angka**. Menulis \`"5" + "3"\` menghasilkan **8**, bukan \`"53"\`.

PHP juga punya **interpolasi**: variabel di dalam **kutip ganda** langsung diganti nilainya, sehingga \`"Halo $nama"\` bekerja. Tetapi di dalam **kutip tunggal**, tidak — \`'Halo $nama'\` menghasilkan teks apa adanya. Pembedaan ini sering jadi sumber bug yang membingungkan.

Sekarang bahaya yang perlu disadari sejak baris pertama: \`echo\` menuliskan isinya **sebagai HTML**. Kalau \`$nama\` berasal dari pengguna dan berisi \`<script>\`, tag itu **akan berjalan** di peramban pengunjung lain.

Itulah **XSS**, dan penyelesaiannya membungkusnya:

\`echo htmlspecialchars($nama);\`

Fungsi itu mengubah \`<\` menjadi \`&lt;\` sehingga ditampilkan sebagai teks, bukan dijalankan sebagai tag. **Aturannya: keluarkan apa pun yang berasal dari pengguna lewat htmlspecialchars, tanpa pengecualian.**
`
    }
  ],

  kode: {
    php: String.raw`<?php
// ============================================
// PHP dasar: yang berjalan di SISI SERVER
// ============================================

// ---------- Variabel & tipe dinamis ----------
$nama   = "Haikal";          // string
$umur   = 19;                 // int
$ipk    = 3.75;               // float
$aktif  = true;               // bool
$matkul = ["Alpro", "Basdat", "Pemweb"];   // array

// Penyambung teks: TITIK, bukan plus
echo "Nama: " . $nama . ", umur: " . $umur . "\n";

// Interpolasi hanya berlaku di kutip GANDA
echo "Halo $nama\n";          // -> Halo Haikal
echo 'Halo $nama' . "\n";     // -> Halo $nama  (apa adanya)

// JEBAKAN: plus SELALU penjumlahan angka
echo "5" + "3";               // -> 8, BUKAN "53"
echo "\n";
echo "5" . "3";               // -> 53
echo "\n";


// ---------- Array asosiatif ----------
$mahasiswa = [
    "nim"  => "A1B024001",
    "nama" => "Haikal Satrio Pradana",
    "ipk"  => 3.75,
];

foreach ($mahasiswa as $kunci => $nilai) {
    echo str_pad($kunci, 6) . ": " . $nilai . "\n";
}


// ---------- Fungsi dengan tipe ----------
function hitungPredikat(float $ipk): string
{
    if ($ipk >= 3.51) {
        return "Cum Laude";
    } elseif ($ipk >= 3.01) {
        return "Sangat Memuaskan";
    }
    return "Memuaskan";
}

echo "Predikat: " . hitungPredikat($ipk) . "\n";


// ============================================
// Menerima data dari pengguna
// ============================================

// GET  -> dari URL:  /cari.php?kata=basis+data
// POST -> dari form dengan method="post"

// SELALU periksa keberadaannya dulu -- kalau tidak,
// akan muncul warning "Undefined array key"
$kata = $_GET['kata'] ?? '';        // ?? = null coalescing

// ---------- TIGA aturan keamanan ----------

// 1. XSS: apa pun dari pengguna, keluarkan lewat htmlspecialchars
echo "Kamu mencari: " . htmlspecialchars($kata) . "\n";
// tanpa ini, <script>alert(1)</script> akan BERJALAN

// 2. SQL injection: pakai prepared statement, jangan sambung teks
//
//    SALAH -- masukan disambung mentah:
//    $sql = "SELECT * FROM produk WHERE nama = '" . $kata . "'";
//
//    BENAR -- nilai dikirim terpisah dari perintahnya:
$pdo  = new PDO("mysql:host=localhost;dbname=toko", "app_baca", "sandi");
$stmt = $pdo->prepare("SELECT * FROM produk WHERE nama = ?");
$stmt->execute([$kata]);
$hasil = $stmt->fetchAll();

// 3. Sandi: JANGAN pernah disimpan apa adanya
$hash = password_hash("rahasia123", PASSWORD_DEFAULT);   // bcrypt
$cocok = password_verify("rahasia123", $hash);
echo "Sandi cocok: " . ($cocok ? "ya" : "tidak") . "\n";


// ============================================
// Session: menambal HTTP yang tidak punya ingatan
// ============================================
session_start();

// Menyimpan setelah login berhasil
$_SESSION['nim']  = "A1B024001";
$_SESSION['peran'] = "mahasiswa";

// Memeriksa di halaman lain
if (isset($_SESSION['nim'])) {
    echo "Sudah login sebagai " . htmlspecialchars($_SESSION['nim']) . "\n";
} else {
    echo "Belum login\n";
}

// Logout
// session_destroy();
?>`,

    html: String.raw`<!-- Form: GET untuk MENGAMBIL, POST untuk MENGUBAH -->

<!-- GET: data tampil di URL, bisa di-bookmark, bisa dibagikan.
     Cocok untuk pencarian. -->
<form action="cari.php" method="get">
  <input type="text" name="kata" placeholder="Cari produk" />
  <button type="submit">Cari</button>
</form>
<!-- menghasilkan: /cari.php?kata=laptop -->


<!-- POST: data di badan permintaan, tidak tampil di URL.
     WAJIB untuk apa pun yang mengubah data. -->
<form action="login.php" method="post">
  <label for="nim">NIM</label>
  <input type="text" id="nim" name="nim" required />

  <label for="sandi">Kata sandi</label>
  <input type="password" id="sandi" name="sandi" required />

  <button type="submit">Masuk</button>
</form>


<!-- YANG TIDAK BOLEH: tautan yang MENGHAPUS.
     Mesin pencari yang menjelajahi situsmu akan
     mengikuti setiap tautan -- dan menghapus semuanya. -->
<!-- <a href="hapus.php?id=5">Hapus</a>   <- BAHAYA -->

<!-- Yang benar: form POST -->
<form action="hapus.php" method="post">
  <input type="hidden" name="id" value="5" />
  <button type="submit">Hapus</button>
</form>`
  },

  output: `Nama: Haikal, umur: 19
Halo Haikal
Halo $nama
8
53
nim   : A1B024001
nama  : Haikal Satrio Pradana
ipk   : 3.75
Predikat: Cum Laude
Kamu mencari:
Sandi cocok: ya
Sudah login sebagai A1B024001


Yang dilihat pengguna saat View Source:

  <h1>Halo Haikal</h1>

  Tidak ada satu baris PHP pun. Sandi basis data,
  kunci API, dan logika bisnis TIDAK PERNAH terkirim.

  Bandingkan dengan JavaScript, yang seluruh isinya
  bisa dibaca siapa saja dalam tiga detik.`,

  proyek: [
    {
      nama: 'Inventaris barang berbasis session (tugas Pemrograman Web 1 Pertemuan 4)',
      isi: `Tugas pertemuan 4 kami adalah aplikasi tambah, ubah, hapus barang untuk inventaris seorang tokoh fiksi, disimpan di \`$_SESSION\`. Kode dari laporan dijalankan ulang untuk catatan ini dengan PHP 8.4, dengan setiap halaman dipanggil seperti permintaan browser:

- **Tampilan sudah aman dari HTML sisipan.** Nama barang \`<b>tebal</b>\` tampil sebagai teks biasa karena daftar memakai \`htmlspecialchars\`.
- **Validasi hanya ada di browser.** Form memakai \`required\` dan \`min="1"\`, tetapi POST langsung dengan nama kosong dan jumlah −5 tetap diterima dan tampil sebagai "(Jumlah: -5)". Jumlah "abc" menjadi 0 karena \`(int)\`.
- **Data menempel pada session, bukan pada pengguna.** Session kedua melihat inventaris awalnya sendiri (2 barang), tanpa barang yang ditambahkan di session pertama. Tujuan yang ditulis di laporan, memantau barang masuk dan keluar untuk satu klien, membutuhkan database.`
    },
    {
      nama: 'LearnConnect, forum belajar informatika (proyek kelompok Pemrograman Web)',
      isi: `Slide teknologi proyek kelompok kami menulis terus terang: "hashing masih MD5". Di laptop yang sama, PHP 8.4 menghitung sekitar **2,98 juta MD5 per detik** dengan satu inti. Sementara itu \`password_hash()\` bawaan (bcrypt cost 12) butuh **242 ms** untuk satu hash. Bagi penebak kata sandi, itu sekitar 720.000 kali lebih lambat, dan kelambatan itulah tujuannya. \`password_hash()\` juga menambahkan salt acak, sehingga dua pengguna dengan kata sandi yang sama tetap punya hash berbeda.

Perbaikannya kecil: \`password_hash()\` saat registrasi dan \`password_verify()\` saat login. Hash MD5 lama bisa dimigrasi ketika pengguna berhasil login: cocokkan dulu dengan \`md5()\`, lalu langsung simpan ulang dengan \`password_hash()\`.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai tanda plus untuk menyambung teks, seperti di JavaScript.',
      kenapa: 'Di PHP, plus selalu berarti penjumlahan angka. Menulis "5" + "3" menghasilkan 8, bukan "53". Kalau salah satu bukan angka, PHP versi baru melempar TypeError sedangkan versi lama diam-diam mengubahnya jadi nol, sehingga hasilnya salah tanpa peringatan.',
      benar: 'Pakai titik untuk menyambung teks, atau manfaatkan interpolasi di dalam kutip ganda.'
    },
    {
      salah: 'Menampilkan masukan pengguna langsung dengan echo tanpa htmlspecialchars.',
      kenapa: 'Isi yang dimasukkan diperlakukan sebagai HTML, sehingga tag script di dalamnya ikut berjalan di peramban pengunjung lain. Inilah celah XSS, dan penyerang bisa mencuri sesi lewat kolom komentar atau nama profil.',
      benar: 'Bungkus setiap keluaran yang berasal dari pengguna dengan htmlspecialchars, tanpa pengecualian.'
    },
    {
      salah: 'Memakai tautan biasa untuk aksi yang menghapus atau mengubah data.',
      kenapa: 'GET seharusnya tidak mengubah apa pun. Mesin pencari dan pemuat awal peramban akan mengikuti setiap tautan yang ditemukannya, sehingga seluruh data bisa terhapus tanpa ada manusia yang mengkliknya. Ini pernah terjadi pada aplikasi nyata.',
      benar: 'Pakai form dengan metode POST untuk setiap aksi yang mengubah data, dan tambahkan token CSRF.'
    },
    {
      salah: 'Menyambung masukan pengguna langsung ke dalam kueri SQL.',
      kenapa: 'Masukan yang memuat tanda kutip bisa mengubah struktur kueri, sehingga penyerang dapat membaca atau menghapus seluruh basis data. Ini persis celah yang dibahas di topik DCL pada Basis Data, dan PHP adalah tempat ia paling sering muncul.',
      benar: 'Pakai prepared statement dengan tanda tanya sebagai penampung, lalu kirim nilainya lewat execute. Nilai tidak akan pernah dibaca sebagai perintah.'
    },
    {
      salah: 'Mengakses $_GET atau $_POST tanpa memeriksa keberadaannya.',
      kenapa: 'Kalau parameternya tidak ada, PHP memunculkan warning Undefined array key dan nilainya null. Pada halaman yang mengandalkan nilai itu, alurnya jadi tidak terduga, dan pesan warning yang bocor ke halaman bisa membocorkan jalur berkas di server.',
      benar: 'Pakai operator null coalescing untuk memberi nilai bawaan, misalnya $_GET dengan tanda tanya ganda diikuti string kosong.'
    }
  ],

  analogi: `Bayangkan restoran dengan **dapur tertutup**.

**JavaScript** adalah **meja saji di ruang makan**. Semua yang kamu taruh di situ terlihat pelanggan. Kalau kamu menempelkan resep rahasia di meja itu, siapa pun bisa memotretnya.

**PHP** adalah **dapurnya**. Pelanggan tidak pernah masuk. Yang keluar dari sana **hanya piring berisi makanan** — bukan resepnya, bukan daftar pemasoknya, bukan kombinasi brankasnya.

Itulah kenapa kata sandi basis data boleh berada di PHP tetapi **tidak boleh** di JavaScript.

Sekarang **GET dan POST**:

- **GET** adalah **bertanya lewat papan pengumuman** — pertanyaanmu tertulis di depan, terbaca semua orang, dan bisa difoto lalu ditanyakan ulang persis sama. Cocok untuk *"tunjukkan menu ayam"*.
- **POST** adalah **menyerahkan formulir tertutup** ke pelayan. Tidak terpampang, dan tidak dimaksudkan untuk diulang begitu saja.

Dan aturan **GET tidak boleh mengubah apa pun** punya alasan yang mengerikan kalau dilanggar. Bayangkan kamu menulis di papan pengumuman: *"tekan tombol ini untuk membatalkan pesanan nomor 5"*.

Lalu datang **petugas sensus** yang tugasnya mendatangi setiap papan pengumuman di kota dan mencatat isinya — dan untuk mencatat, dia menekan setiap tombol yang dilihatnya.

Petugas itu adalah **mesin pencari**. Dan dalam semalam, seluruh pesanan restoranmu **dibatalkan** — tanpa satu pun manusia yang berniat jahat.

Terakhir, **session**: pelayan restoran punya ingatan seburuk ikan. Setiap kali kamu memanggilnya, dia **lupa siapa kamu**. Session adalah **nomor meja** yang diberikan saat kamu datang — kamu cukup menyebut nomornya, dan pelayan membuka catatan tentangmu.`,

  latihan: [
    'Jelaskan perbedaan kode sisi klien dan sisi server, lalu jelaskan kenapa kata sandi basis data boleh ada di PHP tetapi tidak boleh di JavaScript.',
    'Tuliskan skrip PHP yang menerima nama lewat GET lalu menampilkannya dengan aman. Jelaskan apa yang terjadi tanpa htmlspecialchars.',
    'Jelaskan kapan memakai GET dan kapan POST, lalu jelaskan bahaya nyata dari memakai tautan GET untuk menghapus data.',
    'Tuliskan kueri PHP yang mencari produk berdasarkan masukan pengguna, sekali dengan penyambungan mentah dan sekali dengan prepared statement. Tunjukkan masukan yang membobol versi pertama.',
    'Jelaskan kenapa HTTP disebut tidak punya ingatan, dan bagaimana session menambalnya. Sebutkan apa yang disimpan di server dan apa yang disimpan di peramban.',
    'Jelaskan perbedaan hasil "5" + "3" dan "5" . "3" di PHP, lalu jelaskan kenapa kebiasaan dari JavaScript sering menyebabkan bug di sini.'
  ],
  kunci: [
    {
      petunjuk: 'Tanyakan: kodenya dijalankan di komputer siapa, dan siapa yang bisa membacanya?',
      jawab: `| | Sisi klien | Sisi server |
|---|---|---|
| Berjalan di | peramban pengguna | komputer server |
| Contoh | JavaScript | PHP |
| Bisa dibaca pengguna | **ya**, seluruhnya | tidak, hanya hasilnya |
| Bisa diubah pengguna | ya | tidak |

**Kata sandi basis data** boleh ada di PHP karena yang dikirim ke peramban hanya HTML hasilnya. Kode PHP-nya sendiri tetap di server.

Di JavaScript, seluruh berkasnya diunduh ke komputer pengguna. Siapa pun bisa membukanya lewat alat pengembang dan membaca sandinya.

Lebih baik lagi kalau sandinya disimpan di berkas pengaturan seperti \`.env\`, bukan langsung di dalam kode PHP, supaya tidak ikut masuk Git.`
    },
    {
      petunjuk: `Setiap data dari pengguna harus melewati \`htmlspecialchars\` sebelum dicetak ke halaman.`,
      bahasa: 'php',
      kode: `<?php
function sapa(array $get): string {
    $nama = trim($get['nama'] ?? '');
    if ($nama === '') $nama = 'tamu';
    return '<p>Halo, ' . htmlspecialchars($nama, ENT_QUOTES, 'UTF-8') . '</p>';
}

// di halaman sungguhan: echo sapa($_GET);
echo sapa(['nama' => 'Rina']), "\\n";
echo sapa([]), "\\n";
echo sapa(['nama' => '<script>alert(1)</script>']), "\\n";`,
      keluaran: `<p>Halo, Rina</p>
<p>Halo, tamu</p>
<p>Halo, &lt;script&gt;alert(1)&lt;/script&gt;</p>`,
      catatan: `Tanpa \`htmlspecialchars\`, baris ketiga menjadi tag \`<script>\` sungguhan, dan peramban **menjalankannya**.

Penyerang cukup mengirim tautan berisi \`?nama=<script>...\` kepada korban. Kodenya berjalan di halamanmu, sehingga bisa mengambil sesi korban. Serangan ini bernama **XSS**.`
    },
    {
      petunjuk: 'Apakah permintaan itu mengubah sesuatu? Dan siapa saja yang bisa membuka tautan tanpa bertanya?',
      jawab: `- **GET** untuk **mengambil**: pencarian, membuka halaman, menyaring daftar. Datanya ada di alamat, sehingga bisa disimpan dan dibagikan.
- **POST** untuk **mengubah**: mendaftar, menyimpan, menghapus, dan masuk.

**Bahaya tautan \`hapus.php?id=5\`:**

- **Mesin pencari atau pemuat awal** mengikuti semua tautan di halaman, dan semua data ikut terhapus.
- **Orang lain** bisa menaruh \`<img src="https://situsmu/hapus.php?id=5">\` di halamannya. Begitu kamu membukanya saat masih masuk, permintaannya terkirim dengan sesimu. Ini **CSRF**.
- Menekan tombol kembali atau membuka riwayat bisa mengulang penghapusannya.

POST saja belum cukup untuk mencegah CSRF. Tambahkan token rahasia di formulirnya.`
    },
    {
      petunjuk: 'Bandingkan apa yang diterima basis data: satu teks gabungan, atau perintah dan datanya terpisah?',
      bahasa: 'php',
      kode: `<?php
$db = new PDO('sqlite::memory:');
$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$db->exec("CREATE TABLE produk (nama TEXT, harga INT, tampil INT);
           INSERT INTO produk VALUES ('Buku tulis', 5000, 1), ('Pulpen', 3000, 1), ('Barang rahasia', 1, 0)");

function mentah(PDO $db, string $cari): array {                      // JANGAN ditiru
    return $db->query("SELECT nama FROM produk WHERE tampil = 1 AND nama LIKE '%$cari%'")->fetchAll(PDO::FETCH_COLUMN);
}
function aman(PDO $db, string $cari): array {
    $q = $db->prepare('SELECT nama FROM produk WHERE tampil = 1 AND nama LIKE ?');
    $q->execute(["%$cari%"]);
    return $q->fetchAll(PDO::FETCH_COLUMN);
}

foreach (['Buku', "x' OR '1' LIKE '1"] as $cari) {
    echo "cari: $cari\\n  mentah: ", json_encode(mentah($db, $cari)), "\\n  aman  : ", json_encode(aman($db, $cari)), "\\n";
}`,
      keluaran: `cari: Buku
  mentah: ["Buku tulis"]
  aman  : ["Buku tulis"]
cari: x' OR '1' LIKE '1
  mentah: ["Buku tulis","Pulpen","Barang rahasia"]
  aman  : []`,
      catatan: `Pada versi mentah, tanda kutip dari pengguna **menutup** teksnya, dan sisanya dibaca sebagai perintah. Syaratnya menjadi selalu benar, sehingga barang yang disembunyikan ikut keluar.

Pada *prepared statement*, perintahnya dikirim lebih dulu. Isian pengguna menyusul sebagai **data**, sehingga tidak pernah dibaca sebagai perintah, apa pun isinya.`
    },
    {
      petunjuk: 'Setiap permintaan datang seperti dari orang asing. Apa yang membuat server mengenalinya lagi?',
      jawab: `**HTTP tidak punya ingatan** karena setiap permintaan berdiri sendiri. Server menjawab, lalu melupakannya. Permintaan berikutnya dari orang yang sama terlihat seperti orang baru.

**Session** menambalnya dengan nomor pengenal:

1. Saat pertama datang, server membuat nomor acak dan mengirimkannya sebagai cookie.
2. Peramban mengirim cookie itu pada setiap permintaan.
3. Server mencari data yang tersimpan untuk nomor itu.

| Di server | Di peramban |
|---|---|
| isi sesinya: id pengguna, peran, keranjang | hanya nomor pengenalnya, misalnya \`PHPSESSID\` |

Ini mirip penitipan tas: tasnya disimpan petugas, dan kamu hanya memegang nomor. Kalau nomornya dicuri, orang lain bisa mengambil tasmu. Karena itu cookie sesi diberi tanda \`HttpOnly\` dan \`Secure\`.`
    },
    {
      petunjuk: 'Di PHP, titik untuk menyambung dan plus hanya untuk angka.',
      bahasa: 'php',
      kode: `<?php
var_dump("5" + "3", "5" . "3");
try {
    var_dump("Halo " + "Rina");
} catch (TypeError $e) {
    echo get_class($e), ": ", $e->getMessage(), "\\n";
}`,
      keluaran: `int(8)
string(2) "53"
TypeError: Unsupported operand types: string + string`,
      catatan: `- \`"5" + "3"\`: PHP mengubah keduanya menjadi angka, hasilnya **8**.
- \`"5" . "3"\`: disambung sebagai teks, hasilnya **"53"**.

Di JavaScript, \`"5" + "3"\` menghasilkan \`"53"\`. Orang yang terbiasa dengan itu menulis \`"Halo " + $nama\` di PHP dan mendapat galat.

Yang lebih berbahaya kalau kedua isinya kebetulan angka, misalnya kode pos \`"53" + "122"\`. Tidak ada galat, dan hasilnya 175.`
    }
  ]
});

TOPICS.push({
  id: 'pemweb-mvc',
  judul: 'Pola MVC',
  kategori: 'pemrograman-web',
  tag: ['MVC', 'model', 'view', 'controller', 'pemisahan tanggung jawab'],
  ringkas: 'Memisahkan data, tampilan, dan pengatur — supaya mengubah satu tidak merusak yang lain.',

  fungsi: `**Memisahkan tampilan, data, dan alur supaya tidak bercampur jadi satu berkas raksasa.**

Terpakai di:

- **Setiap kerangka kerja web** — Laravel, CodeIgniter, Django, Rails, Spring
- **Kerja kelompok** — satu orang mengerjakan tampilan, yang lain logika, tanpa bentrok
- **Mengubah tampilan tanpa menyentuh logika** — dan sebaliknya
- **Pengujian** — logika yang terpisah dari tampilan bisa diuji sendiri

Yang paling terasa manfaatnya: **kamu tahu harus membuka berkas mana.**

Tanpa pemisahan, mencari tempat mengubah perhitungan diskon berarti menyisir semua berkas. Dengan MVC, ia ada di Model — dan cuma di situ.

Kesalahan yang paling sering: **menaruh logika bisnis di Controller**. Controller seharusnya tipis; ia mengarahkan, bukan menghitung.`,

  feynman: {
    inti: `MVC seperti restoran dengan **pembagian kerja**. Pelayan (controller) menerima pesanan dan meneruskannya. Koki dan gudang (model) mengurus bahan serta aturannya. Penata piring (view) menyajikan hasilnya.

Kalau satu orang mengerjakan semuanya di satu meja, restoran kecil masih bisa jalan. Begitu menu bertambah, setiap perubahan resep memaksa orang membongkar seluruh meja, dan aturan yang sama ditulis ulang di banyak tempat. Cukup satu tempat lupa ikut diubah, dan aturannya bocor.`,
    istilah: [
      { awam: 'pelayan', teknis: 'controller' },
      { awam: 'koki dan gudang beserta aturannya', teknis: 'model' },
      { awam: 'penata piring', teknis: 'view' },
      { awam: 'satu orang mengerjakan semua', teknis: 'halaman PHP prosedural' },
      { awam: 'aturan "siapa boleh apa"', teknis: 'otorisasi / filter' }
    ],
    uji: [
      'Di aplikasi inventaris, baris mana yang termasuk model, view, dan controller?',
      'Kenapa perulangan "cari barang berdasarkan id" sebaiknya hanya ditulis sekali?',
      'Di mana aturan "hanya pemilik atau admin yang boleh menghapus" sebaiknya diletakkan?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa memecah aplikasi satu berkas menjadi struktur MVC, dan tahu apa yang boleh dan tidak boleh ada di tiap bagian.`,
    alat: [
      'PHP',
      'Satu proyek lamamu yang masih satu berkas'
    ],
    langkah: [
      { judul: 'Ambil satu berkas lamamu yang bercampur',
        isi: `Cari berkas yang di dalamnya ada koneksi basis data, kueri, perhitungan, **dan** HTML sekaligus.

Hampir setiap mahasiswa punya satu. Itulah yang akan kita pecah.` },
      { judul: 'Tandai tiap baris dengan huruf',
        isi: `Beri tanda di setiap bagian: **M** untuk yang menyentuh data, **V** untuk yang menghasilkan HTML, **C** untuk yang mengatur alur.

Tandai dulu di kertas atau lewat komentar sebelum memindahkan apa pun. Ini membuat pemecahannya jauh lebih mudah.` },
      { judul: 'Pindahkan Model lebih dulu',
        isi: `Buat berkas terpisah berisi kelas yang mengurus tabelmu, dengan method seperti \`ambilSemua\`, \`cari\`, dan \`simpan\`.

Aturannya: **Model tidak boleh mencetak apa pun**. Ia mengembalikan data, bukan menampilkannya.` },
      { judul: 'Pindahkan View',
        isi: `View hanya berisi HTML dan perulangan sederhana untuk menampilkan data.

Aturannya: **View tidak boleh menyentuh basis data**. Kalau kamu menemukan kueri di dalam View, itu tanda pemecahannya belum selesai.

Selalu lewatkan data lewat variabel dari Controller.` },
      { judul: 'Jaga Controller tetap tipis',
        isi: `Controller cuma: menerima permintaan, memanggil Model, lalu memilih View.

Kalau Controller-mu lebih dari sekitar dua puluh baris per aksi, biasanya ada logika yang seharusnya pindah ke Model.` },
      { judul: 'Uji Model tanpa peramban',
        isi: `Tulis skrip PHP kecil yang memanggil Model-mu langsung dari baris perintah dan mencetak hasilnya.

Kalau berhasil, berarti Model-mu benar-benar terpisah — dan itu bukti pemecahanmu berhasil.

Kalau ia menuntut sesi atau variabel permintaan, ia masih tercampur.` },
      { judul: 'Cegah View diakses langsung',
        isi: `Taruh berkas View di luar folder publik, atau tambahkan pemeriksaan di atasnya agar tidak bisa dibuka langsung lewat URL.

Tanpa itu, seseorang bisa memanggil View tanpa melewati Controller — dan variabel yang seharusnya ada menjadi kosong.` }
    ],
    cek: [
      'Model-mu bisa dipanggil dan diuji dari baris perintah tanpa peramban',
      'Tidak ada kueri basis data di dalam berkas View',
      'Tiap aksi Controller-mu kurang dari sekitar dua puluh baris'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa dipisah begitu',

  konsep: `
Coba bayangkan satu berkas PHP yang memuat semuanya: sambungan basis data, kueri SQL, logika bisnis, dan tag HTML — semuanya bercampur.

Untuk halaman kecil, itu bekerja. Untuk aplikasi sungguhan, ia menjadi tidak terurus:

- Mengubah tampilan berisiko merusak kueri
- Kueri yang sama disalin ke banyak berkas
- Dua orang tidak bisa mengerjakan berkas yang sama
- Menguji logika mustahil tanpa menjalankan seluruh halaman

**MVC** memisahkannya menjadi tiga bagian dengan tanggung jawab yang tegas.

**Tiga bagiannya**

- **Model** — mengurus **data**. Menyambung basis data, menjalankan kueri, dan menegakkan aturan tentang data. **Tidak tahu apa-apa soal HTML.**
- **View** — mengurus **tampilan**. Menerima data yang sudah jadi lalu menampilkannya. **Tidak melakukan kueri.**
- **Controller** — **pengatur lalu lintas**. Menerima permintaan, meminta data ke Model, memilih View, lalu menyerahkan datanya.

**Alurnya**

- Pengguna meminta sebuah alamat
- **Router** menentukan Controller mana yang menanganinya
- **Controller** meminta data ke **Model**
- **Model** mengambilnya dari basis data lalu mengembalikannya
- **Controller** menyerahkan data itu ke **View**
- **View** menghasilkan HTML
- HTML dikirim ke peramban

Perhatikan bahwa **Model dan View tidak pernah bicara langsung**. Semuanya lewat Controller.

**Kenapa pemisahan ini berguna**

- **Mengubah tampilan tidak menyentuh logika.** Perancang bisa menyunting View tanpa risiko merusak kueri.
- **Kueri ditulis sekali.** Satu Model dipakai banyak Controller.
- **Bisa dikerjakan bersamaan.** Satu orang di Model, satu di View.
- **Bisa diuji.** Logika di Model diuji tanpa perlu menjalankan halaman.
- **Satu Model, banyak tampilan.** Data yang sama bisa disajikan sebagai HTML, JSON untuk aplikasi ponsel, atau PDF — cukup ganti View-nya.

Manfaat terakhir itu yang membuat MVC bertahan: **API untuk aplikasi mobile bisa dibuat tanpa menulis ulang logikanya sama sekali.**

**Aturan yang menjaga MVC tetap bermanfaat**

Ini bagian yang paling sering dilanggar, dan begitu dilanggar, seluruh manfaatnya hilang:

- **View tidak boleh melakukan kueri.** Kalau View memanggil basis data, ia bukan lagi sekadar tampilan.
- **Controller tidak boleh memuat logika bisnis yang rumit.** Ia pengatur, bukan pekerja. Controller yang gemuk disebut *fat controller*, dan itu tanda logikanya salah tempat.
- **Model tidak boleh menghasilkan HTML.** Begitu Model mengeluarkan tag, ia terikat pada satu bentuk tampilan.

**Kaitannya dengan yang sudah kamu pelajari**

Pemisahan ini gagasan yang sama dengan **HTML, CSS, dan JavaScript** di Web Desain: struktur, tampilan, dan perilaku dipisah supaya masing-masing bisa diubah sendiri.

Sama pula dengan **Knowledge Base dan Inference Engine** di Kecerdasan Buatan, dan dengan **data dan program** di Basis Data. **Memisahkan hal yang berubah dengan alasan berbeda** adalah salah satu gagasan paling berulang di seluruh informatika.
`,

  logicSyntax: [
    {
      bahasa: 'php',
      kode: '<?php\n// TANPA MVC: semuanya bercampur di satu berkas\n$koneksi = new PDO("mysql:host=localhost;dbname=toko", "root", "");\n$hasil = $koneksi->query("SELECT * FROM produk WHERE stok > 0");\nforeach ($hasil as $baris) {\n    echo "<div class=\'kartu\'>";\n    echo "<h3>" . $baris["nama"] . "</h3>";\n    echo "</div>";\n}\n\n// Mengubah tampilan -> menyentuh berkas yang sama dengan kueri\n// Kueri yang sama disalin ke setiap halaman yang butuh\n// Tidak bisa diuji tanpa menjalankan seluruh halaman',
      penjelasan: `
Kode ini **bekerja**, dan untuk satu halaman sederhana tidak ada yang salah dengannya. Persoalannya muncul saat aplikasinya tumbuh.

Perhatikan berapa banyak tanggung jawab yang menumpuk di satu tempat:

- **Sambungan basis data** — termasuk kata sandinya, tertulis langsung
- **Kueri SQL** — aturan tentang produk mana yang ditampilkan
- **Tampilan HTML** — termasuk nama kelas CSS

Sekarang bayangkan tiga hal yang wajar terjadi:

**Perancang ingin mengubah tata letak kartunya.** Ia harus membuka berkas yang memuat kata sandi basis data, dan satu salah ketik di baris kueri bisa merusak halamannya.

**Halaman lain juga butuh daftar produk.** Kuerinya disalin. Sekarang ada dua tempat, dan ketika aturannya berubah — misalnya produk yang ditandai *arsip* juga harus disembunyikan — kamu harus ingat memperbaiki keduanya. Yang terlupa akan menampilkan data yang salah.

**Aplikasi ponsel butuh data yang sama dalam bentuk JSON.** Kamu harus menulis ulang seluruh kuerinya, karena yang ada terlanjur menyatu dengan \`echo\` HTML.

Ada bahaya keamanan juga yang mudah terlewat: \`$baris["nama"]\` dikeluarkan **tanpa \`htmlspecialchars\`**. Kalau nama produk pernah dimasukkan pengguna, ini celah XSS. Dan karena keluarannya bercampur dengan kueri, kesalahan seperti ini **lebih sulit terlihat saat ditinjau**.

MVC menyelesaikan semuanya dengan satu tindakan: **pisahkan berdasarkan alasan berubahnya.** Tampilan berubah karena selera perancang. Kueri berubah karena aturan bisnis. Keduanya tidak pernah berubah bersamaan, jadi tidak seharusnya berada di satu berkas.
`
    }
  ],

  kode: {
    php: String.raw`<?php
// ============================================
// MVC: tiga berkas, tiga tanggung jawab
// ============================================

// --------------------------------------------
// app/Models/ProdukModel.php
// Mengurus DATA. Tidak tahu apa-apa soal HTML.
// --------------------------------------------
namespace App\Models;

use CodeIgniter\Model;

class ProdukModel extends Model
{
    protected $table         = 'produk';
    protected $primaryKey    = 'id';
    protected $allowedFields = ['nama', 'harga', 'stok'];
    protected $returnType    = 'array';

    /* Aturan bisnis ditulis SEKALI di sini,
       lalu dipakai semua Controller yang butuh. */
    public function tersedia(): array
    {
        return $this->where('stok >', 0)
                    ->where('arsip', 0)
                    ->orderBy('nama', 'ASC')
                    ->findAll();
    }

    public function cari(string $kata): array
    {
        return $this->like('nama', $kata)
                    ->where('stok >', 0)
                    ->findAll();
    }
}


// --------------------------------------------
// app/Controllers/Produk.php
// PENGATUR. Tipis: minta data, pilih view, serahkan.
// --------------------------------------------
namespace App\Controllers;

use App\Models\ProdukModel;

class Produk extends BaseController
{
    public function index(): string
    {
        $model = new ProdukModel();

        $data = [
            'judul'  => 'Daftar Produk',
            'produk' => $model->tersedia(),
        ];

        return view('produk/daftar', $data);
    }

    /* Model yang SAMA, View yang BERBEDA.
       Aplikasi ponsel dapat JSON tanpa menulis ulang logika. */
    public function api()
    {
        $model = new ProdukModel();
        return $this->response->setJSON($model->tersedia());
    }
}
?>`,

    html: String.raw`<!-- ============================================
     app/Views/produk/daftar.php
     TAMPILAN. Menerima data yang SUDAH JADI.
     Tidak melakukan kueri sama sekali.
     ============================================ -->

<?= $this->extend('layout/utama') ?>

<?= $this->section('konten') ?>

  <h1><?= esc($judul) ?></h1>

  <?php if (empty($produk)): ?>

    <p class="kosong">Belum ada produk tersedia.</p>

  <?php else: ?>

    <div class="daftar-kartu">
      <?php foreach ($produk as $p): ?>
        <article class="kartu">
          <!-- esc() = htmlspecialchars versi CodeIgniter.
               WAJIB untuk apa pun yang berasal dari basis data. -->
          <h3><?= esc($p['nama']) ?></h3>
          <p class="harga">
            Rp <?= number_format($p['harga'], 0, ',', '.') ?>
          </p>
          <p class="stok">Stok: <?= esc($p['stok']) ?></p>
        </article>
      <?php endforeach ?>
    </div>

  <?php endif ?>

<?= $this->endSection() ?>


<!-- YANG TIDAK BOLEH ADA DI VIEW:

     <?php
       $model = new ProdukModel();      // <- kueri di View
       $produk = $model->tersedia();
     ?>

     Begitu View melakukan kueri, ia bukan lagi tampilan.
     Perancang tidak bisa lagi menyuntingnya dengan aman,
     dan data yang sama jadi diambil dua kali. -->`
  },

  output: `Alur satu permintaan halaman:

  1. peramban        GET /produk
  2. Router          -> Controller Produk, method index()
  3. Controller      minta data ke ProdukModel
  4. Model           SELECT * FROM produk
                     WHERE stok > 0 AND arsip = 0
                     ORDER BY nama ASC
  5. Model           kembalikan array ke Controller
  6. Controller      serahkan ke view('produk/daftar', $data)
  7. View            hasilkan HTML
  8. peramban        terima HTML

  Perhatikan: Model dan View TIDAK PERNAH bicara langsung.


Satu Model, banyak View:

  GET /produk        -> view HTML   -> halaman web
  GET /produk/api    -> setJSON()   -> aplikasi ponsel
  GET /produk/cetak  -> view PDF    -> laporan

  Logikanya ditulis SEKALI di ProdukModel::tersedia().
  Aturan berubah? Cukup satu tempat yang disunting.


Tanda MVC yang dilanggar:

  View melakukan kueri        -> bukan tampilan lagi
  Controller ratusan baris    -> fat controller, logika salah tempat
  Model menghasilkan <div>    -> terikat pada satu bentuk tampilan`,

  proyek: [
    {
      nama: 'LearnConnect, forum belajar informatika (proyek kelompok Pemrograman Web)',
      isi: `Slide menyebut strukturnya "halaman PHP prosedural dengan include (config, functions, header/footer)". Include sudah memisahkan tampilan bersama dan fungsi bantu, jadi langkah pertama menuju MVC sebenarnya sudah ada.

Yang belum terpisah adalah aturan bisnisnya. Aturan "edit dan hapus hanya oleh pemilik atau admin" berlaku untuk post, thread, komentar post, dan komentar thread, sehingga harus diperiksa di setiap halaman yang mengubah atau menghapus keempatnya. Satu halaman yang lupa memeriksa sudah cukup untuk membuka celah. Dalam MVC, aturan itu menjadi satu method model atau satu filter yang dipanggil oleh semua controller.`
    },
    {
      nama: 'Inventaris barang berbasis session (tugas Pemrograman Web 1 Pertemuan 4)',
      isi: `Laporan memuat tiga versi kode daftar barang: tanpa tautan, dengan tautan Hapus (id di-\`urlencode\`), dan dengan Edit | Hapus (id tidak di-\`urlencode\` lagi). Itu gejala tampilan yang menempel pada logika, karena setiap fitur baru menyalin ulang perulangan yang sama. Perulangan "cari barang berdasarkan id" juga ditulis tiga kali, di \`edit.php\`, \`proses_edit.php\`, dan \`delete.php\`.

Pembagian MVC-nya:

- **Model**: fungsi tambah, ubah, hapus, dan cari terhadap \`$_SESSION['inventory']\`, ditulis sekali.
- **Controller**: aksi daftar, tambah, ubah, dan hapus yang memanggil model lalu memilih view.
- **View**: satu templat daftar barang dan satu templat form.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Melakukan kueri basis data di dalam berkas View.',
      kenapa: 'View berhenti menjadi sekadar tampilan, sehingga perancang tidak bisa lagi menyuntingnya dengan aman. Data yang sama juga sering diambil berkali-kali karena tiap bagian View memanggil sendiri, dan jumlah kueri membengkak tanpa disadari.',
      benar: 'Ambil seluruh data di Controller lewat Model, lalu serahkan sebagai array ke View. View hanya menampilkan apa yang diterimanya.'
    },
    {
      salah: 'Menumpuk logika bisnis yang rumit di dalam Controller.',
      kenapa: 'Controller yang gemuk membuat logikanya tidak bisa dipakai ulang oleh Controller lain, dan tidak bisa diuji tanpa menjalankan seluruh permintaan HTTP. Aturan yang sama akhirnya disalin ke beberapa Controller, dan ketika berubah, ada yang terlupa.',
      benar: 'Pindahkan aturan bisnis ke Model atau ke kelas layanan tersendiri. Controller cukup meminta data, memilih view, dan menyerahkannya.'
    },
    {
      salah: 'Menghasilkan tag HTML dari dalam Model.',
      kenapa: 'Model jadi terikat pada satu bentuk tampilan, sehingga data yang sama tidak bisa dipakai untuk JSON maupun PDF tanpa menulis ulang. Keunggulan utama MVC, yaitu satu Model untuk banyak tampilan, hilang sepenuhnya.',
      benar: 'Model mengembalikan data mentah berupa array atau objek. Pembentukan tampilan sepenuhnya urusan View.'
    },
    {
      salah: 'Menampilkan data dari basis data tanpa esc atau htmlspecialchars, dengan alasan datanya berasal dari basis data sendiri.',
      kenapa: 'Data di basis data pada akhirnya berasal dari masukan pengguna. Nama produk atau komentar yang memuat tag script akan berjalan saat ditampilkan, sehingga celah XSS tetap terbuka meski sumbernya terlihat tepercaya.',
      benar: 'Bungkus setiap keluaran dengan esc di CodeIgniter. Perlakukan data dari basis data sama waspadanya dengan masukan langsung.'
    }
  ],

  analogi: `Bayangkan sebuah restoran, dan perhatikan pembagian kerjanya.

- **Model** adalah **dapur dan gudang**. Ia tahu bahan apa yang ada, mana yang habis, dan aturan mana yang tidak boleh dilanggar. Ia **tidak tahu** bagaimana piring ditata.
- **View** adalah **penataan piring**. Ia menerima makanan yang sudah matang lalu menyajikannya dengan rapi. Ia **tidak memasak**.
- **Controller** adalah **pelayannya**. Menerima pesanan, meneruskan ke dapur, mengambil hasilnya, memilih piring yang sesuai, lalu mengantarkannya.

Perhatikan bahwa **dapur dan penata piring tidak pernah bicara langsung**. Semuanya lewat pelayan.

Sekarang **kenapa pemisahan ini penting**:

Kalau restoran ingin mengganti seluruh gaya penyajian — dari piring keramik ke kotak bekal untuk pesan antar — **dapurnya tidak perlu diubah sama sekali**. Resepnya sama, bahannya sama. Cuma wadahnya yang berganti.

Itulah *"satu Model, banyak View"*. Data yang sama disajikan sebagai halaman web, sebagai JSON untuk aplikasi ponsel, atau sebagai PDF untuk laporan.

Dan **tanda pembagian yang dilanggar**:

- **Penata piring ikut memasak** — sekarang perancang tampilan harus tahu resep, dan mengubah tata letak berisiko merusak makanannya. Itulah View yang melakukan kueri.
- **Pelayan memasak sendiri di meja** — dapurnya menganggur, dan resep itu cuma ada di kepala satu pelayan. Pelayan lain tidak bisa memakainya. Itulah *fat controller*.
- **Dapur mengirim makanan yang sudah tertata di piring keramik** — sekarang kamu tidak bisa lagi melayani pesan antar tanpa membongkar ulang. Itulah Model yang menghasilkan HTML.`,

  latihan: [
    'Sebutkan tiga bagian MVC beserta tanggung jawab masing-masing, dan jelaskan mana yang tidak boleh bicara langsung satu sama lain.',
    'Urutkan alur satu permintaan halaman dari peramban sampai HTML terkirim, sebutkan peran tiap bagian di setiap langkah.',
    'Ambil satu berkas PHP yang mencampur kueri dan HTML, lalu pecah menjadi Model, View, dan Controller. Jelaskan apa yang jadi lebih mudah sesudahnya.',
    'Jelaskan apa itu fat controller, kenapa ia bermasalah, dan ke mana logikanya seharusnya dipindahkan.',
    'Jelaskan bagaimana satu Model bisa melayani halaman web dan aplikasi ponsel sekaligus. Tuliskan dua method Controller yang membuktikannya.',
    'Kaitkan pemisahan MVC dengan pemisahan HTML, CSS, dan JavaScript di Web Desain. Prinsip apa yang sama di antara keduanya?'
  ],
  kunci: [
    {
      petunjuk: 'Model mengurus data, View mengurus tampilan. Siapa yang menghubungkan keduanya?',
      jawab: `| Bagian | Tanggung jawab |
|---|---|
| **Model** | mengambil dan menyimpan data, menegakkan aturan datanya |
| **View** | menyusun tampilan dari data yang sudah jadi |
| **Controller** | menerima permintaan, meminta data ke Model, memilih View |

**Yang tidak boleh bicara langsung: Model dan View.**

- Model yang mencetak HTML tidak bisa dipakai untuk API.
- View yang menjalankan kueri membuat perancang tampilan bisa merusak data, dan kuerinya tersebar di mana-mana.`
    },
    {
      petunjuk: 'Router lebih dulu. HTML dibuat paling akhir.',
      jawab: `1. **Peramban** meminta \`/produk/5\`.
2. **Router** mencocokkan alamatnya dengan \`Produk::tampil(5)\`.
3. **Controller** memeriksa isiannya, lalu meminta produk nomor 5.
4. **Model** menjalankan kueri ke basis data dan mengembalikan datanya.
5. **Controller** memutuskan: kalau datanya tidak ada, jawab 404. Kalau ada, serahkan ke View.
6. **View** menyusun HTML dari data itu.
7. **Controller** mengirim HTML ke peramban.

Basis data hanya disentuh di langkah 4, dan HTML hanya dibuat di langkah 6. Kalau ada yang salah di halaman, urutan ini juga urutan mencarinya.`
    },
    {
      petunjuk: 'Kueri pindah ke Model, HTML pindah ke View, sisanya di Controller.',
      jawab: `Contoh berkas awalnya: satu halaman yang membuka basis data, menjalankan \`SELECT\`, lalu mencetak \`<li>\` di dalam perulangan. Setelah dipecah:`,
      bahasa: 'php',
      kode: `<?php
class ProdukModel {
    public function __construct(private PDO $db) {}
    public function tersedia(): array {
        return $this->db->query('SELECT nama, harga FROM produk WHERE stok > 0 ORDER BY nama')->fetchAll(PDO::FETCH_ASSOC);
    }
}

function lihatDaftar(array $produk): string {                       // View
    $baris = array_map(fn($p) => '  <li>' . htmlspecialchars($p['nama']) . ', Rp ' . number_format($p['harga'], 0, ',', '.') . '</li>', $produk);
    return "<ul>\\n" . implode("\\n", $baris) . "\\n</ul>";
}

class ProdukController {
    public function __construct(private ProdukModel $model) {}
    public function index(): string {
        return lihatDaftar($this->model->tersedia());
    }
}

$db = new PDO('sqlite::memory:');
$db->exec("CREATE TABLE produk (nama TEXT, harga INT, stok INT); INSERT INTO produk VALUES ('Pulpen', 3000, 12), ('Buku <A5>', 5000, 4), ('Tas', 90000, 0)");
echo (new ProdukController(new ProdukModel($db)))->index(), "\\n";`,
      keluaran: `<ul>
  <li>Buku &lt;A5&gt;, Rp 5.000</li>
  <li>Pulpen, Rp 3.000</li>
</ul>`,
      catatan: `**Yang jadi lebih mudah:**

- mengganti \`<ul>\` menjadi tabel tanpa menyentuh kueri
- memakai \`tersedia()\` di halaman lain
- menguji Model tanpa membuka peramban, seperti pada kode ini dengan basis data di memori`
    },
    {
      petunjuk: 'Kalau Controller-mu panjangnya 300 baris, apa saja yang seharusnya bukan miliknya?',
      jawab: `**Fat controller** adalah Controller yang mengerjakan semuanya: memeriksa isian, menghitung diskon, menjalankan kueri, dan mengirim email.

**Masalahnya:**

- Logikanya tidak bisa dipakai ulang. Aturan diskon yang sama harus disalin ke Controller untuk API.
- Sulit diuji, karena untuk menguji satu hitungan harus membuat permintaan HTTP.
- Semua orang mengubah berkas yang sama.

**Pindahkan ke:**

| Isi | Tempatnya |
|---|---|
| kueri dan aturan data | Model |
| hitungan bisnis, misalnya diskon | kelas layanan (*service*) |
| aturan isian | aturan validasi |
| susunan tampilan | View |

Controller yang baik biasanya terbaca seperti daftar isi: terima, minta, pilih tampilan, jawab.`
    },
    {
      petunjuk: 'Model mengembalikan data, bukan HTML. Jadi hanya cara menampilkannya yang berbeda.',
      bahasa: 'php',
      kode: `<?php
class ProdukModel {
    public function semua(): array {
        return [['id' => 1, 'nama' => 'Pulpen', 'harga' => 3000], ['id' => 2, 'nama' => 'Buku', 'harga' => 5000]];
    }
}

class ProdukController {
    public function __construct(private ProdukModel $model) {}

    public function halaman(): string {                             // untuk peramban
        $baris = '';
        foreach ($this->model->semua() as $p) $baris .= '<li>' . htmlspecialchars($p['nama']) . '</li>';
        return "<ul>$baris</ul>";
    }
    public function api(): string {                                 // untuk aplikasi ponsel
        return json_encode(['data' => $this->model->semua()]);
    }
}

$c = new ProdukController(new ProdukModel());
echo $c->halaman(), "\\n", $c->api(), "\\n";`,
      keluaran: `<ul><li>Pulpen</li><li>Buku</li></ul>
{"data":[{"id":1,"nama":"Pulpen","harga":3000},{"id":2,"nama":"Buku","harga":5000}]}`,
      catatan: `Kedua method memanggil \`semua()\` yang sama. Kalau kelak produk yang tidak aktif harus disembunyikan, cukup diubah di Model, dan keduanya langsung mengikuti.`
    },
    {
      petunjuk: 'Cari kalimat yang sama untuk keduanya: "satu bagian, satu ..."',
      jawab: `| MVC | Web Desain |
|---|---|
| Model: datanya | HTML: isinya |
| View: tampilannya | CSS: tampilannya |
| Controller: pengaturnya | JavaScript: perilakunya |

**Prinsip yang sama:** setiap bagian punya **satu alasan untuk berubah**. Namanya *separation of concerns*. Mengganti warna tidak boleh berisiko merusak data, dan mengganti kueri tidak boleh merusak warna.

Padanannya tidak sempurna. HTML, CSS, dan JavaScript semuanya berada di dalam View kalau dilihat dari MVC. Yang sama adalah cara berpikirnya, bukan pasangan satu-satunya.`
    }
  ]
});

TOPICS.push({
  id: 'pemweb-codeigniter',
  judul: 'CodeIgniter 4 — Struktur & Routing',
  kategori: 'pemrograman-web',
  tag: ['CodeIgniter', 'framework', 'Composer', 'routing', 'spark', 'Laragon'],
  ringkas: 'Kerangka kerja yang sudah menyiapkan MVC — dari pemasangan sampai halaman pertama.',

  fungsi: `**Memakai kerangka kerja supaya tidak menulis ulang hal yang sudah ada.**

Terpakai di:

- **Membangun aplikasi lebih cepat** — routing, validasi, dan keamanan sudah tersedia
- **Struktur yang seragam** — orang lain bisa membaca proyekmu tanpa dijelaskan
- **Keamanan bawaan** — perlindungan CSRF, pelarian keluaran, query builder
- **Tugas akhir** — kerangka kerja hampir selalu diminta atau setidaknya disarankan

Yang perlu disadari: **kerangka kerja tidak menggantikan pemahaman.**

Kalau kamu tidak paham MVC, kerangka kerja hanya menyembunyikan kebingunganmu. Kalau kamu tidak paham SQL injection, query builder melindungimu **sampai** kamu menulis kueri mentah — dan saat itu kamu tidak tahu apa yang hilang.`,

  feynman: {
    inti: `Framework seperti rumah dengan **denah standar**: dapur dan kamar mandi selalu ada di tempat yang sama, jadi tukang mana pun langsung tahu harus ke mana. CodeIgniter menyediakan denah itu (folder Controllers, Models, Views, dan daftar rute) beserta perkakasnya (\`spark\`). Kita tinggal mengisi ruangannya, tidak perlu membangun fondasi sendiri.

Tanda rumah sudah berdiri bukan berarti kita bisa membuka pintunya dengan editor kode. Tandanya adalah rumah itu bisa **dihuni**: server menyala dan halaman selamat datangnya muncul di browser.`,
    istilah: [
      { awam: 'denah standar', teknis: 'struktur proyek / konvensi framework' },
      { awam: 'perkakas', teknis: 'spark (alat baris perintah CodeIgniter)' },
      { awam: 'pintu masuk tunggal', teknis: 'public/index.php (front controller)' },
      { awam: 'daftar alamat ruangan', teknis: 'rute di app/Config/Routes.php' },
      { awam: 'mendirikan rumah dari paket', teknis: 'composer create-project' }
    ],
    uji: [
      'Di port berapa php spark serve berjalan secara bawaan?',
      'Kenapa membuka folder proyek di VS Code belum membuktikan CodeIgniter terpasang?',
      'Bagaimana rute inventaris ditulis di Routes.php kalau tugasnya dipindah ke CodeIgniter?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya aplikasi CodeIgniter 4 yang berjalan dengan CRUD lengkap, routing yang rapi, dan validasi yang benar.`,
    alat: [
      'PHP 7.4 ke atas',
      'Composer',
      'MySQL atau SQLite'
    ],
    langkah: [
      { judul: 'Pasang lewat Composer',
        isi: `- \`composer create-project codeigniter4/appstarter nama-proyek\`
- masuk ke foldernya, lalu \`php spark serve\`

Buka \`localhost:8080\`. Kalau halaman selamat datang muncul, pemasangannya berhasil.

Salin \`env\` menjadi \`.env\`, dan setel \`CI_ENVIRONMENT = development\` agar galatnya ditampilkan lengkap.` },
      { judul: 'Atur basis data dan jalankan migrasi',
        isi: `Setel kredensial di \`.env\`, lalu buat migrasi:

- \`php spark make:migration CreateMahasiswaTable\`
- isi method \`up()\` dan \`down()\`
- \`php spark migrate\`

Migrasi membuat strukturmu **tercatat dan bisa diulang** di komputer lain — jauh lebih baik daripada mengekspor SQL manual.` },
      { judul: 'Buat Model dengan aturan validasi',
        isi: `- \`php spark make:model MahasiswaModel\`

Isi \`$allowedFields\` — kolom yang boleh diisi massal. Ini penting: tanpa itu, penyerang bisa mengirim kolom yang tidak kamu maksudkan.

Taruh \`$validationRules\` di Model, bukan di Controller, supaya berlaku dari mana pun datanya masuk.` },
      { judul: 'Buat Controller dan routing',
        isi: `- \`php spark make:controller Mahasiswa --restful\`
- daftarkan dengan \`$routes->resource('mahasiswa')\`

Periksa dengan \`php spark routes\` — ia menampilkan seluruh rute yang aktif.

Perintah ini sangat berguna saat rutemu tidak jalan dan kamu tidak tahu kenapa.` },
      { judul: 'Nyalakan perlindungan CSRF',
        isi: `Setel \`$CSRFProtect = true\` di konfigurasi keamanan, lalu tambahkan \`<?= csrf_field() ?>\` di setiap formulir.

Uji dengan mengirim formulir **tanpa** token — ia harus ditolak.

Ini pengaman yang gratis dan sering dilupakan.` },
      { judul: 'Pakai query builder, hindari kueri mentah',
        isi: `- \`$this->where('angkatan', $th)->findAll()\` aman secara bawaan

Kalau terpaksa memakai kueri mentah, **selalu** pakai binding:

- \`$db->query('SELECT * FROM t WHERE id = ?', [$id])\`

Menyatukan variabel langsung ke teks kueri mengembalikan seluruh risiko SQL injection.` },
      { judul: 'Cegah kebocoran saat dipublikasikan',
        isi: `Sebelum mengunggah, setel \`CI_ENVIRONMENT = production\`.

Pada mode pengembangan, galat menampilkan **jejak lengkap beserta potongan kode dan kredensial** — dan itu hadiah besar bagi penyerang.

Pastikan juga \`.env\` tidak ikut ke Git.` }
    ],
    cek: [
      'Perintah php spark routes menampilkan seluruh rutemu',
      'Formulir tanpa token CSRF ditolak',
      'Berkas .env tidak muncul di git status'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',

  konsep: `
**Framework** adalah kerangka kerja yang sudah menyediakan struktur dan alat baku, sehingga kamu tidak menulis semuanya dari nol.

Yang sudah disiapkan CodeIgniter: routing, pola MVC, lapisan basis data, validasi, penanganan sesi, dan pengamanan dasar seperti perlindungan CSRF.

**Framework atau menulis sendiri?**

Keduanya punya tempat:

- **Menulis sendiri** — lebih ringan dan sepenuhnya kamu kendalikan. Cocok untuk halaman kecil.
- **Framework** — struktur sudah baku, keamanan dasar sudah ditangani, dan orang lain bisa langsung paham kodenya. Cocok untuk aplikasi yang tumbuh.

Yang sering diremehkan adalah alasan **keamanan**. Menulis sendiri berarti kamu harus mengingat sendiri perlindungan CSRF, penyaringan masukan, dan pengelolaan sesi yang aman. Framework sudah menanganinya, dan sudah diuji ribuan orang.

**Pemasangan lewat Composer**

**Composer** adalah pengelola paket untuk PHP — padanan npm di JavaScript. Tugas kuliahmu memakai **Laragon**, paket yang sudah memuat PHP, MySQL, dan Composer sekaligus.

Langkahnya sesuai tugasmu:

- Buka terminal Laragon
- Jalankan **\`composer create-project codeigniter4/appstarter nama-folder\`**
- Masuk ke foldernya
- Jalankan **\`php spark serve\`**
- Buka **\`localhost:8080\`**

**\`spark\`** adalah alat baris perintah bawaan CodeIgniter, dipakai untuk banyak hal selain menjalankan server.

**Struktur folder**

- **\`app/Controllers\`** — Controller
- **\`app/Models\`** — Model
- **\`app/Views\`** — View
- **\`app/Config\`** — pengaturan, termasuk \`Routes.php\` dan \`Database.php\`
- **\`public/\`** — satu-satunya folder yang boleh diakses dari luar
- **\`writable/\`** — log, cache, unggahan
- **\`.env\`** — pengaturan rahasia, **tidak boleh masuk Git**

**Kenapa hanya \`public/\` yang boleh diakses?**

Ini keputusan keamanan yang penting. Seluruh kode aplikasimu berada **di luar** folder yang dilayani web server, sehingga **tidak mungkin diakses langsung** lewat URL. Kalau seseorang mencoba membuka \`/app/Config/Database.php\`, server tidak akan menemukannya.

Kalau seluruh proyek ditaruh di folder publik, satu salah konfigurasi bisa membuat berkas berisi kata sandi terunduh utuh.

**Routing**

Router menentukan **alamat mana ditangani Controller apa**. Diatur di \`app/Config/Routes.php\`:

\`$routes->get('/produk', 'Produk::index');\`

Bacanya: permintaan **GET** ke \`/produk\` ditangani method **\`index\`** di Controller **\`Produk\`**.

Perhatikan bahwa **metode HTTP ikut ditentukan**. Rute yang didaftarkan dengan \`get()\` **tidak akan** menanggapi POST. Ini menegakkan aturan dari topik PHP: GET untuk mengambil, POST untuk mengubah.

**Parameter dan penempat**

\`$routes->get('/produk/(:num)', 'Produk::detail/$1');\`

**\`(:num)\`** hanya cocok dengan angka, **\`(:segment)\`** cocok dengan satu ruas apa pun, **\`(:any)\`** cocok dengan sisanya.

Memakai \`(:num)\` alih-alih \`(:any)\` adalah **lapis pertama validasi** — permintaan dengan ruas bukan angka ditolak sebelum sampai ke Controller.

**\`.env\` dan kenapa tidak boleh masuk Git**

Berkas \`.env\` memuat kata sandi basis data dan kunci rahasia. Kalau ikut ter-commit ke repositori publik, siapa pun bisa membacanya — dan riwayat Git menyimpannya **selamanya**, bahkan setelah berkasnya dihapus.
`,

  logicSyntax: [
    {
      bahasa: 'php',
      kode: '<?php\n// app/Config/Routes.php\n\n// Metode HTTP ikut ditentukan.\n// Rute get() TIDAK akan menanggapi POST.\n$routes->get(\'/\',            \'Home::index\');\n$routes->get(\'/produk\',      \'Produk::index\');\n$routes->get(\'/produk/(:num)\', \'Produk::detail/$1\');\n\n// Mengubah data -> WAJIB post()\n$routes->post(\'/produk/simpan\', \'Produk::simpan\');\n$routes->post(\'/produk/hapus/(:num)\', \'Produk::hapus/$1\');\n\n// (:num)     -> hanya angka       -> lapis validasi pertama\n// (:segment) -> satu ruas apa pun\n// (:any)     -> sisa alamat',
      penjelasan: `
Perhatikan bahwa **metode HTTP ikut menjadi bagian rute**. Ini bukan sekadar kerapian — ia menegakkan aturan yang kamu pelajari di topik PHP.

Rute \`/produk/hapus/5\` didaftarkan dengan **\`post()\`**. Artinya kalau ada yang mencoba membukanya sebagai tautan biasa — atau kalau mesin pencari menjelajahi situsmu — permintaan itu **ditolak** dengan 404. Bahaya "mesin pencari menghapus seluruh datamu" tertutup di tingkat router.

Sekarang **\`(:num)\`**, dan kenapa memilihnya penting.

Kalau kamu menulis \`(:any)\`, maka permintaan ke \`/produk/abc\` akan **diteruskan ke Controller** dengan \`"abc"\` sebagai parameter. Kalau Controller-mu langsung memakainya untuk kueri tanpa memeriksa, kamu bergantung sepenuhnya pada pemeriksaan di sana.

Dengan \`(:num)\`, permintaan itu **tidak pernah sampai** ke Controller. Router menolaknya lebih dulu. Ini **lapis pertahanan pertama**, dan ia gratis.

Perhatikan pula bahwa ini bukan pengganti validasi di Controller — ia **tambahan**. Prinsip yang sama dengan yang kamu pelajari di Keamanan Informasi: **pertahanan berlapis**, karena satu lapis bisa saja salah.

Soal **\`$1\`** di ujung: itu menandakan ruas yang tertangkap diteruskan sebagai **argumen pertama** method. Jadi \`/produk/5\` memanggil \`detail(5)\`.

Satu hal yang membedakan CodeIgniter 4 dari versi lamanya: **rute harus didaftarkan secara tegas.** CodeIgniter 3 punya *auto-routing* yang otomatis memetakan alamat ke Controller — praktis, tetapi berbahaya, karena **setiap method publik jadi bisa diakses dari luar** meski tidak kamu maksudkan begitu. Di versi 4, auto-routing dimatikan secara bawaan, dan itu perbaikan keamanan yang disengaja.
`
    }
  ],

  kode: {
    php: String.raw`<?php
// ============================================
// CodeIgniter 4: Controller lengkap
// app/Controllers/Produk.php
// ============================================
namespace App\Controllers;

use App\Models\ProdukModel;

class Produk extends BaseController
{
    protected $model;

    public function __construct()
    {
        $this->model = new ProdukModel();
    }

    /* GET /produk */
    public function index(): string
    {
        return view('produk/daftar', [
            'judul'  => 'Daftar Produk',
            'produk' => $this->model->tersedia(),
        ]);
    }

    /* GET /produk/5  -- (:num) sudah menjamin angka */
    public function detail($id): string
    {
        $produk = $this->model->find($id);

        if ($produk === null) {
            throw \CodeIgniter\Exceptions\PageNotFoundException::forPageNotFound();
        }

        return view('produk/detail', ['produk' => $produk]);
    }

    /* POST /produk/simpan */
    public function simpan()
    {
        // Validasi di SERVER -- yang di peramban cuma kenyamanan
        $aturan = [
            'nama'  => 'required|min_length[3]|max_length[100]',
            'harga' => 'required|numeric|greater_than[0]',
            'stok'  => 'required|integer|greater_than_equal_to[0]',
        ];

        if (! $this->validate($aturan)) {
            return redirect()->back()
                             ->withInput()
                             ->with('errors', $this->validator->getErrors());
        }

        $this->model->save([
            'nama'  => $this->request->getPost('nama'),
            'harga' => $this->request->getPost('harga'),
            'stok'  => $this->request->getPost('stok'),
        ]);

        return redirect()->to('/produk')
                         ->with('pesan', 'Produk berhasil disimpan');
    }

    /* GET /produk/api  -- Model SAMA, View berbeda */
    public function api()
    {
        return $this->response->setJSON($this->model->tersedia());
    }
}
?>`,

    sql: String.raw`-- ============================================
-- Migration: struktur tabel ditulis sebagai KODE
-- app/Database/Migrations/2025-01-01-000000_BuatTabelProduk.php
-- menghasilkan SQL berikut saat dijalankan
-- ============================================

CREATE TABLE produk (
  id         INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  nama       VARCHAR(100)  NOT NULL,
  harga      DECIMAL(12,2) NOT NULL DEFAULT 0,
  stok       INT           NOT NULL DEFAULT 0,
  arsip      TINYINT(1)    NOT NULL DEFAULT 0,
  created_at DATETIME      NULL,
  updated_at DATETIME      NULL,
  PRIMARY KEY (id),
  KEY idx_stok_arsip (stok, arsip)
);

-- Kenapa migration, bukan mengetik SQL langsung di phpMyAdmin:
--
--   1. Struktur tabel ikut masuk Git, jadi punya riwayat
--   2. Anggota tim lain cukup jalankan: php spark migrate
--   3. Bisa dibatalkan: php spark migrate:rollback
--   4. Server produksi dapat struktur yang SAMA PERSIS
--
-- Tanpa migration, struktur tabel cuma ada di kepala orang
-- yang membuatnya, dan menyamakan basis data antar anggota
-- tim jadi pekerjaan manual yang rawan terlewat.

-- Perhatikan DECIMAL untuk harga, bukan FLOAT --
-- persis alasan yang dibahas di topik DDL Basis Data.`
  },

  output: `Pemasangan CodeIgniter 4 lewat Laragon:

  $ composer create-project codeigniter4/appstarter MenginstallCI
    Installing codeigniter4/appstarter ...
    Package operations: 38 installs
    Generating autoload files

  $ cd /laragon/www/MenginstallCI
  $ php spark serve

    CodeIgniter v4.6.3 Command Line Tool
    Server berjalan di http://localhost:8080

  Buka localhost:8080 -> halaman selamat datang CodeIgniter


Struktur folder:

  app/
    Config/        Routes.php, Database.php
    Controllers/   Produk.php
    Models/        ProdukModel.php
    Views/         produk/daftar.php
    Database/      Migrations/
  public/          <- SATU-SATUNYA yang diakses dari luar
    index.php
  writable/        log, cache, unggahan
  .env             <- kata sandi. JANGAN masuk Git.


Perintah spark yang sering dipakai:

  php spark serve                    jalankan server
  php spark make:controller Produk   buat controller
  php spark make:model ProdukModel   buat model
  php spark make:migration BuatTabelProduk
  php spark migrate                  jalankan migration
  php spark migrate:rollback         batalkan yang terakhir
  php spark routes                   lihat seluruh rute terdaftar


Hasil php spark routes:

  Method  Route                Handler
  GET     /                    App\Controllers\Home::index
  GET     produk               App\Controllers\Produk::index
  GET     produk/([0-9]+)      App\Controllers\Produk::detail/$1
  GET     produk/api           App\Controllers\Produk::api
  POST    produk/simpan        App\Controllers\Produk::simpan
  POST    produk/hapus/([0-9]+) App\Controllers\Produk::hapus/$1

  Perhatikan (:num) menjadi ([0-9]+) -- alamat dengan ruas
  bukan angka ditolak SEBELUM sampai ke Controller.`,

  proyek: [
    {
      nama: 'Tutorial pemasangan CodeIgniter 4 dengan Laragon (tugas Pemrograman Web 1)',
      isi: `Tutorial yang kami tulis sudah memuat langkah yang benar: \`composer create-project codeigniter4/appstarter\`, masuk ke foldernya, lalu \`php spark serve\`. Dua bagian perlu dibetulkan:

- **Alamatnya tertulis "localhost/8000".** Screenshot di tutorial yang sama menunjukkan "CodeIgniter development server started on http://localhost:8080" (CodeIgniter v4.6.3, PHP 8.4.12). Pemisah port adalah titik dua, dan port bawaannya 8080, jadi alamat yang benar adalah \`http://localhost:8080\`.
- **Langkah "cek apakah CI sudah terinstall" memakai \`code .\`** untuk membuka VS Code. Itu hanya membuktikan foldernya ada. Bukti yang lebih kuat adalah baris pertama keluaran \`php spark\`, yang mencetak versi CodeIgniter, atau halaman selamat datang di browser.

Kalau inventaris Pertemuan 4 dipindah ke CodeIgniter, empat file PHP-nya menjadi satu controller dengan rute seperti \`$routes->get('inventory', 'Inventory::index')\`, \`$routes->post('inventory', 'Inventory::tambah')\`, dan \`$routes->post('inventory/(:segment)/hapus', 'Inventory::hapus/$1')\`. Hapus memakai POST, alasannya dibahas di topik HTTP.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memasukkan berkas .env ke dalam Git.',
      kenapa: 'Berkas itu memuat kata sandi basis data dan kunci rahasia. Setelah ter-commit, riwayat Git menyimpannya selamanya meski berkasnya kemudian dihapus, sehingga siapa pun yang bisa mengambil repositori itu bisa membacanya. Pada repositori publik, kebocorannya permanen.',
      benar: 'Pastikan .env tercantum di .gitignore sejak awal. Bagikan .env.example yang berisi nama pengaturannya saja tanpa nilai rahasianya.'
    },
    {
      salah: 'Menaruh seluruh folder proyek di dalam direktori yang dilayani web server.',
      kenapa: 'Berkas di app dan writable jadi bisa diakses langsung lewat URL, sehingga satu salah konfigurasi membuat berkas konfigurasi berisi kata sandi terunduh utuh. Struktur CodeIgniter sengaja menaruh kode di luar folder publik justru untuk mencegah ini.',
      benar: 'Arahkan document root web server ke folder public saja. Sisanya berada di luar jangkauan permintaan HTTP.'
    },
    {
      salah: 'Memakai (:any) untuk parameter yang seharusnya berupa angka.',
      kenapa: 'Permintaan dengan ruas apa pun akan diteruskan ke Controller, sehingga kamu bergantung sepenuhnya pada pemeriksaan di sana. Kalau pemeriksaan itu terlewat, nilai tak terduga masuk ke kueri. Padahal router bisa menolaknya lebih dulu tanpa biaya.',
      benar: 'Pakai (:num) untuk angka dan (:segment) untuk satu ruas. Perlakukan ini sebagai lapis pertahanan pertama, bukan pengganti validasi di Controller.'
    },
    {
      salah: 'Mendaftarkan rute yang mengubah data dengan metode get.',
      kenapa: 'Rute itu jadi bisa dipanggil lewat tautan biasa, sehingga mesin pencari yang menjelajahi situs bisa menjalankan penghapusan tanpa ada manusia yang mengkliknya. Bahaya ini nyata dan pernah terjadi pada aplikasi sungguhan.',
      benar: 'Daftarkan aksi yang mengubah data dengan post, dan pastikan formnya memakai metode POST beserta token CSRF.'
    },
    {
      salah: 'Membuat tabel langsung lewat phpMyAdmin alih-alih migration.',
      kenapa: 'Struktur tabel jadi tidak punya riwayat dan tidak ikut masuk Git, sehingga anggota tim lain harus membuatnya manual dan mudah berbeda. Saat naik ke server produksi, tidak ada jaminan strukturnya sama persis, dan perbedaan kecil bisa membuat aplikasi gagal dengan cara yang sulit dilacak.',
      benar: 'Tulis perubahan struktur sebagai migration, lalu jalankan dengan php spark migrate. Struktur jadi bagian dari kode dan bisa dibatalkan.'
    }
  ],

  analogi: `Bayangkan membangun rumah.

**Menulis sendiri dari nol** adalah menebang pohon, menggergaji papan, dan membuat paku sendiri. Kamu mengendalikan segalanya — dan menghabiskan berbulan-bulan sebelum tembok pertama berdiri.

**Framework** adalah **rumah prefabrikasi**: pondasi, rangka, dan instalasi listrik sudah terpasang. Kamu tinggal menata ruangan dan mengisi perabot.

Yang paling sering diremehkan bukan soal waktu, melainkan **keamanannya**. Instalasi listrik pada rumah prefabrikasi sudah **diperiksa ribuan kali** oleh ribuan penghuni sebelumnya. Instalasi buatanmu sendiri belum pernah diperiksa siapa pun — dan kesalahan pada listrik tidak selalu terlihat sampai kebakaran.

**Routing** adalah **denah dan papan penunjuk arah**. *"Tamu yang mencari ruang tamu, lewat sini. Yang mencari dapur, lewat sana."*

Dan perhatikan bahwa papan penunjuk juga bisa **menolak**. Rute \`(:num)\` seperti pintu yang bertuliskan *"hanya untuk yang membawa nomor antrean"* — orang tanpa nomor **tidak pernah masuk ruangan**, jadi petugas di dalam tidak perlu memeriksanya.

**Folder \`public/\`** adalah **teras rumah**. Hanya bagian itu yang boleh dimasuki tamu. Ruang tidur, brankas, dan lemari arsip berada di dalam, **di luar jangkauan** — bukan karena dikunci, tetapi karena **tidak ada pintunya dari luar**.

Dan **\`.env\`** adalah **kunci brankasmu**. Memasukkannya ke Git seperti **memfoto kunci itu lalu mengunggahnya**. Menghapus fotonya nanti tidak menolong — sudah ada yang menyimpannya, dan album lamanya tetap ada.

Terakhir, **migration** adalah **denah bangunan yang tersimpan rapi**. Tanpa itu, satu-satunya catatan tentang di mana tembok berdiri ada **di ingatan tukang yang membangunnya** — dan ketika rumah kedua harus dibangun sama persis, tidak ada yang bisa memastikannya.`,

  latihan: [
    'Sebutkan langkah pemasangan CodeIgniter 4 lewat Composer di Laragon, sesuai tugas kuliahmu.',
    'Jelaskan struktur folder CodeIgniter 4, dan jelaskan kenapa hanya folder public yang boleh diakses dari luar.',
    'Tuliskan rute untuk: menampilkan daftar artikel, menampilkan satu artikel berdasarkan angka id, dan menyimpan artikel baru. Perhatikan metode HTTP-nya.',
    'Jelaskan perbedaan (:num), (:segment), dan (:any), lalu jelaskan kenapa memilih yang paling ketat adalah lapis pertahanan pertama.',
    'Jelaskan kenapa berkas .env tidak boleh masuk Git, dan kenapa menghapusnya belakangan tidak menyelesaikan masalah.',
    'Jelaskan empat keuntungan memakai migration dibanding membuat tabel langsung lewat phpMyAdmin.'
  ],
  kunci: [
    {
      petunjuk: `Composer mengunduh kerangkanya, lalu \`spark\` menjalankan servernya.`,
      jawab: `1. Nyalakan Laragon, lalu buka terminalnya.
2. Pastikan Composer ada: \`composer --version\`.
3. Buat proyeknya: \`composer create-project codeigniter4/appstarter belajar-ci\`.
4. Masuk ke foldernya: \`cd belajar-ci\`.
5. Salin \`env\` menjadi \`.env\`, lalu ubah \`CI_ENVIRONMENT\` menjadi \`development\` supaya pesan galatnya terlihat.
6. Jalankan: \`php spark serve\`.
7. Buka \`http://localhost:8080\`.

Kalau pemasangannya gagal, sebab yang paling sering adalah ekstensi **intl** yang belum aktif. Nyalakan dari menu PHP di Laragon. Kalau pesannya soal versi, pilih versi PHP yang lebih baru dari menu yang sama.`
    },
    {
      petunjuk: 'Folder public berisi pintu masuknya. Sisanya tidak boleh punya alamat.',
      jawab: `| Folder | Isi |
|---|---|
| \`app/Controllers\` | pengatur permintaan |
| \`app/Models\` | data |
| \`app/Views\` | tampilan |
| \`app/Config\` | pengaturan, termasuk rute dan basis data |
| \`public\` | \`index.php\`, CSS, JavaScript, gambar |
| \`writable\` | log, cache, unggahan |
| \`vendor\` | pustaka dari Composer |

**Kenapa hanya public:** semua permintaan harus masuk lewat \`public/index.php\`. Kalau seluruh proyek bisa diakses, orang bisa membuka \`/.env\` dan mengunduh sandi basis datamu, atau membaca log di \`writable\`.

Dengan hanya \`public\` yang dilayani, berkas lain **tidak punya alamat**. Jadi walaupun ada salah pengaturan, tidak ada yang bisa dibuka.`
    },
    {
      petunjuk: `Dua kali GET, satu kali POST. Angka id memakai \`(:num)\`.`,
      bahasa: 'php',
      kode: `<?php
// app/Config/Routes.php
$routes->get('artikel', 'Artikel::index');
$routes->get('artikel/(:num)', 'Artikel::tampil/$1');
$routes->post('artikel', 'Artikel::simpan');`,
      belumDijalankan: true,
      catatan: `Alamat \`artikel\` muncul dua kali, tetapi tidak bertabrakan karena **metodenya** berbeda. GET menampilkan daftar, POST menyimpan yang baru.

\`$1\` berisi angka yang tertangkap oleh \`(:num)\`, dan diteruskan ke \`tampil($id)\`.

Menulis \`$routes->add(...)\` untuk menerima semua metode memang bisa, tetapi itu membuat penyimpanan bisa dipicu lewat tautan biasa.`
    },
    {
      petunjuk: 'Urutkan dari yang paling sempit: angka saja, satu bagian alamat, lalu apa saja.',
      jawab: `| Penanda | Yang cocok | \`artikel/12\` | \`artikel/halo\` | \`artikel/a/b\` |
|---|---|---|---|---|
| \`(:num)\` | angka saja | ya | tidak | tidak |
| \`(:segment)\` | apa saja tanpa garis miring | ya | ya | tidak |
| \`(:any)\` | apa saja, termasuk garis miring | ya | ya | ya |

**Kenapa yang paling ketat dulu:** kalau id-nya memang angka, \`(:num)\` langsung menolak \`artikel/1' OR '1'='1\`, sebelum satu baris Controller pun dijalankan. Masukan yang tidak pernah masuk tidak bisa merusak apa-apa.

Ini lapis **pertama**, bukan satu-satunya. Kuerinya tetap harus memakai *prepared statement* atau Query Builder.`
    },
    {
      petunjuk: 'Git menyimpan semua versi, termasuk yang sudah dihapus.',
      jawab: `\`.env\` berisi sandi basis data dan kunci aplikasi. Kalau masuk Git, semua orang yang bisa membuka repositorinya bisa membacanya, termasuk siapa pun kalau repositorinya umum.

**Kenapa menghapusnya tidak cukup:** Git menyimpan **riwayat**. Berkas yang dihapus di commit terbaru masih utuh di commit sebelumnya. Ada juga program yang terus memindai repositori umum, dan sandinya bisa terambil dalam hitungan menit.

**Yang harus dilakukan kalau telanjur:**

1. **Ganti sandi dan kuncinya sekarang.** Anggap sudah bocor.
2. Tambahkan \`.env\` ke \`.gitignore\`.
3. Baru bersihkan riwayatnya kalau perlu.

Untuk teman satu tim, simpan berkas \`env\` contoh yang nama kolomnya lengkap dan isinya kosong.`
    },
    {
      petunjuk: 'Bayangkan tim empat orang yang masing-masing punya basis data di laptopnya.',
      jawab: `1. **Semua orang punya tabel yang sama.** Cukup \`php spark migrate\`, tidak perlu saling mengirim berkas \`.sql\`.
2. **Perubahannya tercatat di Git.** Terlihat siapa menambah kolom apa, dan kapan.
3. **Bisa dibatalkan** dengan \`php spark migrate:rollback\`, selama method \`down()\`-nya ditulis.
4. **Server produksi mengikuti perintah yang sama**, sehingga tidak ada kolom yang lupa dibuat.

Dengan phpMyAdmin, perubahannya hanya ada di laptop yang mengkliknya. Orang lain baru tahu saat programnya galat dengan "Unknown column".

Hati-hati dengan \`migrate:rollback\` di produksi. Kalau \`down()\` menghapus tabel, isinya ikut hilang.`
    }
  ]
});


/* ------------------------------------------------------------
   TAMBAHAN dari referensi luar (tiga topik di bawah).

   Tiga topik di atas disusun dari berkas kuliah sendiri (PHP,
   MVC, CodeIgniter 4). Tiga topik berikutnya mengisi pokok
   bahasan yang ada di RPS Pemrograman Web kampus lain tetapi
   tidak ada bahannya di drive: protokol HTTP (permintaan dan
   jawaban), pemrosesan dan validasi form, serta unggah berkas.

   Keamanan yang sudah dibahas di Pemrograman Web II (XSS, CSRF,
   SQL injection, kata sandi) sengaja tidak diulang, cuma
   dirujuk. Setiap program menjalankan peladen bawaan PHP
   sungguhan lewat proc_open lalu mengirim teks HTTP mentah lewat
   socket, sehingga yang tampil di keluaran adalah percakapan
   HTTP yang benar-benar terjadi. Data pendaftar adalah TIRUAN.
   ------------------------------------------------------------ */
TOPICS.push({
  id: 'pemweb-http',
  judul: 'Anatomi HTTP — Permintaan & Jawaban',
  kategori: 'pemrograman-web',
  tag: ['HTTP', 'request', 'response', 'header', 'kode status', 'ETag', 'redirect', 'socket'],
  ringkas: 'Di balik setiap halaman PHP ada percakapan teks biasa antara peramban dan peladen — ditunjukkan di sini dengan mengirim teks mentah lewat socket ke peladen PHP sungguhan.',

  fungsi: `**Memahami apa yang sebenarnya dikirim peramban dan dijawab peladen, sehingga $_GET, $_POST, header(), dan kode status tidak lagi terasa seperti sihir.**

Topik PHP dasar memakai \`$_GET\`, \`$_POST\`, dan \`header()\`. Topik ini membuka apa yang ada di bawahnya: teks HTTP yang benar-benar lewat di jaringan.

Terpakai di:

- **Men-debug aplikasi web** — tab Network di alat pengembang peramban menampilkan persis teks-teks ini
- **Memahami kenapa header() harus sebelum echo** — kepala dikirim sebelum badan, dan tidak bisa ditarik kembali
- **Membuat halaman lebih cepat** — ETag dan 304 membuat peramban tidak mengunduh ulang yang tidak berubah
- **Bekerja dengan API** — REST API di Pemrograman Web II adalah HTTP yang sama, dengan badan JSON

Yang paling penting dipahami: **HTTP hanyalah teks.** Satu baris permintaan, beberapa baris kepala, satu baris kosong, lalu badan. Program di topik ini membuktikannya dengan mengirim teks itu langsung lewat socket, tanpa peramban.

Dan satu kebiasaan yang membedakan situs lambat dari situs cepat: **jawaban 304 Not Modified** — tidak mengirim ulang sesuatu yang sudah dimiliki peramban.`,

  feynman: {
    inti: `HTTP seperti **surat-menyurat dengan formulir baku**. Setiap surat punya jenis (GET untuk "minta lihat", POST untuk "kirim perubahan") dan alamat. Setiap balasan diawali kode status: 200 berarti beres, 404 berarti tidak ada, 400 berarti permintaannya salah.

GET dianggap **hanya melihat**, sehingga browser, mesin pencari, dan pratinjau tautan merasa bebas mengirimnya kapan saja, bahkan sebelum tautannya diklik. Kalau sebuah GET mengubah data, siapa pun yang sekadar "melihat" bisa ikut mengubahnya.`,
    istilah: [
      { awam: 'jenis surat', teknis: 'method HTTP (GET, POST)' },
      { awam: 'kode di kepala balasan', teknis: 'status code' },
      { awam: 'hanya melihat, aman diulang', teknis: 'safe method' },
      { awam: 'hasilnya sama walau diulang', teknis: 'idempotent' },
      { awam: 'tautan yang diambil duluan', teknis: 'prefetch / pratinjau tautan' }
    ],
    uji: [
      'Kenapa tautan Hapus sebaiknya diganti dengan form POST?',
      'Status apa yang dikirim oleh die("ID tidak ditemukan!"), dan status apa yang lebih tepat?',
      'Kenapa pesan Warning PHP tidak boleh tampil di server produksi?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membaca permintaan dan jawaban HTTP mentah, menjelaskan setiap bagiannya, memakai kode status dan header yang tepat dari PHP, dan menerapkan ETag untuk jawaban 304.',
    alat: ['PHP 8 dengan peladen bawaan (php -S) atau Laragon', 'Alat pengembang peramban, tab Network', 'curl dengan opsi -v'],
    langkah: [
      { judul: 'Lihat HTTP di peramban',
        isi: `Buka alat pengembang, tab Network, lalu muat halaman PHP-mu. Klik satu permintaan dan lihat Request Headers dan Response Headers. Itulah teks yang dibahas topik ini, ditampilkan lebih rapi.` },
      { judul: 'Lihat HTTP dengan curl',
        isi: `Jalankan \`curl -v http://localhost:8000/halo?nama=Rina\`. Baris berawalan > adalah permintaan yang dikirim, < adalah jawaban yang diterima — tanda yang sama dengan keluaran program topik ini.` },
      { judul: 'Kirim HTTP mentah sendiri',
        isi: `Buka socket ke peladen dengan \`fsockopen\`, tulis teks permintaan — baris permintaan, kepala, baris kosong — lalu baca jawabannya. Tidak ada pustaka yang dibutuhkan.` },
      { judul: 'Atur kode status dan kepala dari PHP',
        isi: `\`http_response_code(404)\` mengubah baris status. \`header('Location: /baru', true, 301)\` mengalihkan. \`header('Content-Type: text/plain; charset=utf-8')\` memberi tahu peramban cara membaca badan.

Semuanya harus dipanggil **sebelum** ada keluaran apa pun — termasuk spasi atau baris kosong sebelum \`<?php\`.` },
      { judul: 'Terapkan ETag',
        isi: `Hitung sidik isi — misalnya hash-nya — dan kirim sebagai kepala \`ETag\`. Saat peramban mengirim \`If-None-Match\` dengan nilai yang sama, jawab \`304\` tanpa badan.

Periksa di tab Network: permintaan kedua berstatus 304 dan ukurannya jauh lebih kecil.` },
      { judul: 'Bedakan 301, 302, 303, dan 307',
        isi: `301: pindah permanen — peramban dan mesin pencari mengingatnya. 302 dan 303: pindah sementara; 303 secara tegas meminta GET, cocok setelah POST. 307: sementara, dan metodenya harus dipertahankan.` }
    ],
    cek: [
      'Kamu bisa menunjuk baris permintaan, kepala, baris kosong, dan badan dalam teks HTTP mentah',
      'Kamu bisa menjelaskan kenapa header() gagal setelah ada echo',
      'Halaman PHP-mu menjawab 304 untuk permintaan kedua yang membawa ETag yang sama',
      'Kamu memilih kode pengalihan yang tepat untuk setiap situasi'
    ]
  },

  judulLogicSyntax: 'Bedah Kode — kenapa header() harus sebelum echo',

  konsep: `Topik PHP dan pemrograman sisi server menjelaskan alurnya: peramban mengirim permintaan, peladen menjalankan PHP, PHP menghasilkan jawaban. Topik ini memperlihatkan **isi** permintaan dan jawaban itu, huruf demi huruf.

**Bentuk permintaan**

Program membuka socket ke peladen PHP bawaan dan mengirim teks ini apa adanya:

- GET /halo?nama=Rina HTTP/1.1
- Host: localhost
- Connection: close
- (baris kosong)

Baris pertama adalah **baris permintaan**: metode, jalur beserta query string, dan versi protokol. Baris-baris sesudahnya adalah **kepala** berbentuk Nama: nilai. **Baris kosong** menandai akhir kepala. Kalau ada badan, ia datang sesudah baris kosong itu.

Dari teks ini, PHP mengisi \`$_SERVER['REQUEST_METHOD']\` dengan "GET", dan \`$_GET['nama']\` dengan "Rina" — hasil mengurai query string.

**Bentuk jawaban**

- HTTP/1.1 200 OK
- Content-Type: text/plain; charset=utf-8
- (baris kosong)
- Halo, Rina

Baris pertama adalah **baris status**: versi, kode, dan frasa. Sisanya sama: kepala, baris kosong, badan. Setiap \`header()\` di PHP menambah satu baris kepala; setiap \`echo\` menambah ke badan.

**POST: data di badan, bukan di alamat**

Formulir yang dikirim dengan POST menaruh datanya di badan:

| Bagian | Isi |
|---|---|
| baris permintaan | POST /daftar HTTP/1.1 |
| Content-Type | application/x-www-form-urlencoded |
| Content-Length | 31 |
| badan | nim=A1B000000&prodi=Informatika |

Content-Length memberi tahu peladen berapa byte badan yang harus dibaca. Formatnya sama dengan query string; PHP mengurainya ke \`$_POST\`.

**Kode status**

| Permintaan | Status | Artinya |
|---|---|---|
| GET /halo | 200 OK | berhasil, badan berisi hasilnya |
| GET /jadwal kedua kali | 304 Not Modified | yang kamu punya masih berlaku |
| GET /lama | 301 Moved Permanently | pindah ke alamat di kepala Location |
| GET /tidak-ada | 404 Not Found | tidak ada di sini |

**ETag dan 304: tidak mengirim ulang yang tidak berubah**

Permintaan pertama ke /jadwal dijawab dengan badan lengkap dan kepala **ETag: "3b64cc85"** — sidik dari isinya.

Peramban menyimpan jawaban itu beserta ETag-nya. Saat meminta lagi, ia mengirim kepala **If-None-Match: "3b64cc85"**. Peladen menghitung ETag isi sekarang; karena sama, ia menjawab **304 Not Modified tanpa badan**. Peramban memakai salinan yang sudah ada.

Untuk jadwal satu baris, penghematannya kecil. Untuk halaman berisi data ribuan baris, atau gambar dan skrip, penghematannya besar — dan peladen juga tidak perlu mengirim ulang data yang sama.

Kepala **Cache-Control: no-cache** berarti "boleh disimpan, tetapi tanyakan dulu setiap kali" — bukan "jangan disimpan". Nama yang menyesatkan ini sering disalahpahami.

**Yang ditambahkan PHP sendiri**

Pada jawaban 304 dan 301, program tidak mengirim Content-Type, tetapi keluarannya tetap memuat **Content-type: text/html; charset=UTF-8**. Itu kepala bawaan yang ditambahkan PHP ke setiap jawaban — dan alasan jawaban teks biasa harus menyetel Content-Type sendiri, kalau tidak peramban akan membacanya sebagai HTML.`,

  logicSyntax: [
    {
      bahasa: 'php',
      kode: String.raw`function kirim($teks) {
    $s = fsockopen('127.0.0.1', PORT);
    fwrite($s, $teks);                     // tulis teks HTTP apa adanya
    $jawab = stream_get_contents($s);      // baca sampai peladen menutup
    fclose($s);
    return $jawab;
}

kirim("GET /halo?nama=Rina HTTP/1.1\r\n"
    . "Host: localhost\r\n"
    . "Connection: close\r\n"
    . "\r\n");                               // baris kosong: akhir kepala

// HTTP/1.1 200 OK
// Content-Type: text/plain; charset=utf-8
//
// Halo, Rina`,
      penjelasan: `Klien HTTP dalam lima baris — tanpa curl, tanpa Guzzle, tanpa peramban. Yang tersisa hanyalah teks yang ditulis ke socket.

**Kenapa \`\\r\\n\`, bukan \`\\n\`.**

Spesifikasi HTTP/1.1 menetapkan akhir baris sebagai CR LF — dua karakter, "carriage return" dan "line feed", peninggalan mesin ketik. Banyak peladen memaafkan \`\\n\` saja, tetapi tidak semua, dan klien yang benar selalu memakai \`\\r\\n\`.

**Baris kosong yang wajib.**

Permintaan diakhiri \`\\r\\n\\r\\n\`: akhir baris terakhir kepala, lalu satu baris kosong. Tanpa baris kosong itu, peladen menunggu kepala berikutnya selamanya — dan program menggantung.

Baris kosong itu yang memisahkan kepala dari badan. Semua yang sebelumnya adalah kepala; semua yang sesudahnya adalah badan.

**Kenapa Host wajib.**

Satu peladen — satu alamat IP — bisa melayani banyak situs. Kepala Host memberi tahu situs mana yang dimaksud. HTTP/1.1 mewajibkannya; tanpa itu, peladen boleh menolak dengan 400.

**Connection: close.**

Secara bawaan, HTTP/1.1 membiarkan sambungan tetap terbuka untuk permintaan berikutnya. Itu menghemat waktu bagi peramban, tetapi membuat \`stream_get_contents\` menunggu sampai batas waktu, karena peladen tidak pernah menutup sambungan. Connection: close meminta peladen menutupnya setelah menjawab, sehingga pembacaan selesai dengan rapi.

**Satu peladen, dua peran.**

Program ini berkas yang sama untuk peladen dan klien. Saat dijalankan lewat \`php -S\`, \`PHP_SAPI\` bernilai "cli-server" dan berkas bertindak sebagai router. Saat dijalankan dari baris perintah, ia menjalankan peladen itu di proses terpisah dengan \`proc_open\`, lalu menjadi kliennya. Dengan begitu seluruh percakapan HTTP bisa dijalankan dan diperiksa dalam satu perintah.`
    },
    {
      bahasa: 'php',
      kode: String.raw`$isi = "Senin 07.00 Pemrograman Web";
$etag = '"' . substr(md5($isi), 0, 8) . '"';
header('ETag: ' . $etag);
header('Cache-Control: no-cache');
if (($_SERVER['HTTP_IF_NONE_MATCH'] ?? '') === $etag) {
    http_response_code(304);      // tidak berubah: tanpa badan
    return true;
}
header('Content-Type: text/plain; charset=utf-8');
echo $isi;`,
      penjelasan: `Tujuh baris yang membuat jawaban kedua jauh lebih kecil dari yang pertama — dan menjelaskan aturan "header() harus sebelum echo".

**ETag adalah sidik isi.**

Setiap versi isi punya sidik yang berbeda; isi yang sama selalu punya sidik yang sama. Program memakai sebagian hash MD5 — di sini MD5 tidak dipakai untuk keamanan, cuma untuk mendeteksi perubahan, jadi kelemahan MD5 terhadap serangan tidak relevan.

Tanda kutip di sekeliling nilai ETag adalah bagian dari formatnya, bukan hiasan.

**Kepala dari peramban muncul di $_SERVER.**

Peramban mengirim If-None-Match. PHP menaruhnya di \`$_SERVER['HTTP_IF_NONE_MATCH']\`: nama kepala diubah menjadi huruf kapital, tanda hubung menjadi garis bawah, dan diberi awalan HTTP_. Aturan yang sama berlaku untuk semua kepala permintaan — User-Agent menjadi \`HTTP_USER_AGENT\`.

**304 tanpa badan.**

Kalau ETag-nya cocok, peladen cukup mengirim baris status dan kepala — tanpa badan. Peramban memakai salinan yang sudah disimpannya. Penghematan terbesar bukan cuma ukuran jawaban, tetapi juga kerja peladen: kalau isinya dihasilkan dari kueri basis data yang mahal, peladen yang cerdas bisa menghitung ETag dari sesuatu yang murah — misalnya waktu terakhir data berubah — dan melewati kuerinya sama sekali.

**Kenapa header() harus sebelum echo.**

Lihat urutan teks jawaban: baris status, kepala, baris kosong, badan. Begitu \`echo\` pertama dijalankan, PHP harus mulai mengirim badan — dan untuk itu, baris status dan semua kepala harus dikirim **lebih dulu**, diikuti baris kosong.

Setelah itu, kepala sudah terkirim melewati jaringan dan tidak bisa ditarik kembali. \`header()\` yang dipanggil sesudahnya tidak punya tempat lagi, dan PHP memberi peringatan "headers already sent".

Itu juga sebabnya satu spasi atau baris kosong sebelum \`<?php\` di berkas mana pun yang di-include bisa merusak pengalihan: spasi itu adalah keluaran, dan ia memaksa kepala terkirim.`
    }
  ],

  kode: { php: String.raw`<?php
// ============================================
// Anatomi HTTP: permintaan dan jawaban yang sebenarnya
// ============================================
// Berkas ini dipakai dua kali: sebagai PELADEN (lewat php -S)
// dan sebagai KLIEN yang mengirim teks HTTP mentah lewat socket.

if (PHP_SAPI === 'cli-server') {
    $jalur = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
    if ($jalur === '/halo') {
        $nama = $_GET['nama'] ?? 'tamu';
        header('Content-Type: text/plain; charset=utf-8');
        echo "Halo, " . $nama;
    } elseif ($jalur === '/daftar' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        header('Content-Type: text/plain; charset=utf-8');
        echo "diterima: nim=" . ($_POST['nim'] ?? '') . ", prodi=" . ($_POST['prodi'] ?? '');
    } elseif ($jalur === '/jadwal') {
        $isi = "Senin 07.00 Pemrograman Web";
        $etag = '"' . substr(md5($isi), 0, 8) . '"';
        header('ETag: ' . $etag);
        header('Cache-Control: no-cache');
        if (($_SERVER['HTTP_IF_NONE_MATCH'] ?? '') === $etag) {
            http_response_code(304);               // tidak berubah: tanpa badan
            return true;
        }
        header('Content-Type: text/plain; charset=utf-8');
        echo $isi;
    } elseif ($jalur === '/lama') {
        header('Location: /halo', true, 301);
    } else {
        http_response_code(404);
        header('Content-Type: text/plain; charset=utf-8');
        echo "tidak ada";
    }
    return true;
}

// -------------------- klien --------------------
const PORT = 8765;
$peladen = proc_open([PHP_BINARY, '-S', '127.0.0.1:' . PORT, __FILE__],
                     [1 => ['file', 'NUL', 'w'], 2 => ['file', 'NUL', 'w']], $pipa);
for ($i = 0; $i < 50; $i++) {                       // tunggu peladen siap
    $s = @fsockopen('127.0.0.1', PORT);
    if ($s) { fclose($s); break; }
    usleep(100000);
}

function kirim($teks) {
    $s = fsockopen('127.0.0.1', PORT);
    fwrite($s, $teks);
    $jawab = stream_get_contents($s);
    fclose($s);
    return $jawab;
}

function tampil($judul, $permintaan) {
    echo "\n--- $judul ---\n";
    echo "  PERMINTAAN (dikirim klien):\n";
    [$kepala_minta, $badan_minta] = explode("\r\n\r\n", $permintaan, 2);
    foreach (explode("\r\n", $kepala_minta) as $b) {
        echo "  > $b\n";
    }
    echo "  >\n";                                   // baris kosong pemisah
    if ($badan_minta !== '') echo "  > $badan_minta\n";
    $jawab = kirim($permintaan);
    [$kepala, $badan] = array_pad(explode("\r\n\r\n", $jawab, 2), 2, '');
    echo "  JAWABAN (dikirim peladen):\n";
    foreach (explode("\r\n", $kepala) as $b) {
        // Date berubah setiap detik, X-Powered-By bergantung versi
        if (preg_match('/^(Date|X-Powered-By|Host):/i', $b)) continue;
        echo "  < $b\n";
    }
    echo "  <\n";
    if ($badan !== '') echo "  < $badan\n";
    return $kepala;
}

tampil("GET dengan query string",
    "GET /halo?nama=Rina HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n");

$badan = "nim=A1B000000&prodi=Informatika";
tampil("POST dari formulir",
    "POST /daftar HTTP/1.1\r\nHost: localhost\r\n"
    . "Content-Type: application/x-www-form-urlencoded\r\n"
    . "Content-Length: " . strlen($badan) . "\r\nConnection: close\r\n\r\n" . $badan);

$k = tampil("GET pertama ke /jadwal",
    "GET /jadwal HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n");
preg_match('/ETag: (".*")/', $k, $m);
tampil("GET kedua, membawa ETag yang disimpan peramban",
    "GET /jadwal HTTP/1.1\r\nHost: localhost\r\nIf-None-Match: {$m[1]}\r\n"
    . "Connection: close\r\n\r\n");

tampil("alamat yang sudah pindah",
    "GET /lama HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n");
tampil("alamat yang tidak ada",
    "GET /tidak-ada HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n");

proc_terminate($peladen);
echo "\n  HTTP hanyalah teks: satu baris permintaan, beberapa baris\n";
echo "  kepala, satu baris kosong, lalu badan. Semua yang dilakukan\n";
echo "  \$_GET, \$_POST, header(), dan http_response_code() adalah\n";
echo "  membaca dan menulis teks seperti di atas.\n";` },
  output: `
--- GET dengan query string ---
  PERMINTAAN (dikirim klien):
  > GET /halo?nama=Rina HTTP/1.1
  > Host: localhost
  > Connection: close
  >
  JAWABAN (dikirim peladen):
  < HTTP/1.1 200 OK
  < Connection: close
  < Content-Type: text/plain; charset=utf-8
  <
  < Halo, Rina

--- POST dari formulir ---
  PERMINTAAN (dikirim klien):
  > POST /daftar HTTP/1.1
  > Host: localhost
  > Content-Type: application/x-www-form-urlencoded
  > Content-Length: 31
  > Connection: close
  >
  > nim=A1B000000&prodi=Informatika
  JAWABAN (dikirim peladen):
  < HTTP/1.1 200 OK
  < Connection: close
  < Content-Type: text/plain; charset=utf-8
  <
  < diterima: nim=A1B000000, prodi=Informatika

--- GET pertama ke /jadwal ---
  PERMINTAAN (dikirim klien):
  > GET /jadwal HTTP/1.1
  > Host: localhost
  > Connection: close
  >
  JAWABAN (dikirim peladen):
  < HTTP/1.1 200 OK
  < Connection: close
  < ETag: "3b64cc85"
  < Cache-Control: no-cache
  < Content-Type: text/plain; charset=utf-8
  <
  < Senin 07.00 Pemrograman Web

--- GET kedua, membawa ETag yang disimpan peramban ---
  PERMINTAAN (dikirim klien):
  > GET /jadwal HTTP/1.1
  > Host: localhost
  > If-None-Match: "3b64cc85"
  > Connection: close
  >
  JAWABAN (dikirim peladen):
  < HTTP/1.1 304 Not Modified
  < Connection: close
  < ETag: "3b64cc85"
  < Cache-Control: no-cache
  < Content-type: text/html; charset=UTF-8
  <

--- alamat yang sudah pindah ---
  PERMINTAAN (dikirim klien):
  > GET /lama HTTP/1.1
  > Host: localhost
  > Connection: close
  >
  JAWABAN (dikirim peladen):
  < HTTP/1.1 301 Moved Permanently
  < Connection: close
  < Location: /halo
  < Content-type: text/html; charset=UTF-8
  <

--- alamat yang tidak ada ---
  PERMINTAAN (dikirim klien):
  > GET /tidak-ada HTTP/1.1
  > Host: localhost
  > Connection: close
  >
  JAWABAN (dikirim peladen):
  < HTTP/1.1 404 Not Found
  < Connection: close
  < Content-Type: text/plain; charset=utf-8
  <
  < tidak ada

  HTTP hanyalah teks: satu baris permintaan, beberapa baris
  kepala, satu baris kosong, lalu badan. Semua yang dilakukan
  $_GET, $_POST, header(), dan http_response_code() adalah
  membaca dan menulis teks seperti di atas.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Satu permintaan dengan sambungan baru', waktu: '1 kali jabat tangan TCP + kirim + terima', memori: 'sebesar jawaban' },
      { operasi: 'Jawaban 200 dengan badan b byte', waktu: 'sebanding b', memori: 'O(b)' },
      { operasi: 'Jawaban 304', waktu: 'hanya kepala', memori: 'badan tidak dikirim' },
      { operasi: 'Menghitung ETag dari isi', waktu: 'O(ukuran isi)', memori: 'O(1)' }
    ],
    intuisi: `Biaya permintaan HTTP punya dua bagian: menyiapkan sambungan, dan memindahkan data. Untuk jawaban kecil, menyiapkan sambungan — jabat tangan TCP, dan untuk HTTPS juga jabat tangan TLS — sering lebih mahal dari datanya sendiri. Itulah alasan HTTP/1.1 membiarkan sambungan tetap terbuka secara bawaan, dan program ini sengaja menutupnya dengan Connection: close supaya pembacaannya sederhana.

304 memotong bagian kedua: data tidak dipindahkan sama sekali. Menghitung ETag dari isi masih butuh isinya — jadi untuk isi yang mahal dihasilkan, ETag sebaiknya dihitung dari sesuatu yang lebih murah, seperti waktu perubahan terakhir atau nomor versi data.`
  },

  proyek: [
    {
      nama: 'Inventaris barang berbasis session (tugas Pemrograman Web 1 Pertemuan 4)',
      isi: `Di inventaris pertemuan 4, menghapus barang memakai tautan biasa ke \`delete.php?id=...\`. GET seharusnya tidak mengubah apa pun, sehingga fitur yang menganggapnya aman, seperti prefetch tautan atau pratinjau tautan di aplikasi chat, bisa ikut menghapus barang tanpa diklik. Halaman lain juga bisa menyelipkan gambar yang alamatnya \`delete.php?id=...\`, dan browser akan mengirimnya bersama cookie session. Form \`method="post"\` dengan tombol Hapus, ditambah token CSRF, menutup kedua jalan itu.

Kesalahan juga belum punya status. \`die("ID tidak ditemukan!")\` dan \`die("Item tidak ditemukan!")\` membalas dengan status **200 OK**, sehingga bagi browser dan alat pemantau permintaan itu tercatat berhasil. Status yang tepat adalah 400 untuk id yang tidak dikirim dan 404 untuk barang yang tidak ada, dengan \`http_response_code()\` sebelum pesannya.

Uji ulang untuk catatan ini (PHP 8.4) juga menemukan bahwa membuka \`edit.php?id=...\` dari session baru memunculkan dua Warning PHP yang mencetak **path lengkap file di server**. Di server produksi, \`display_errors\` harus dimatikan dan error dicatat ke log.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memanggil header() setelah ada keluaran, termasuk spasi sebelum <?php.',
      kenapa: 'Kepala dikirim sebelum badan. Begitu ada keluaran, kepala sudah terkirim dan tidak bisa ditambah, sehingga pengalihan atau kode status diam-diam tidak berlaku.',
      benar: 'Panggil semua header() sebelum echo, dan hapus spasi atau baris kosong di luar tag PHP, terutama di berkas yang di-include.'
    },
    {
      salah: 'Menulis kepala HTTP dengan akhir baris \\n saja.',
      kenapa: 'Spesifikasi HTTP menetapkan CR LF. Sebagian peladen memaafkan \\n, sebagian tidak, dan klien yang bergantung pada kemurahan itu gagal di peladen yang ketat.',
      benar: 'Pakai \\r\\n untuk setiap akhir baris dan \\r\\n\\r\\n untuk mengakhiri kepala.'
    },
    {
      salah: 'Mengira Cache-Control: no-cache berarti jangan disimpan.',
      kenapa: 'no-cache berarti boleh disimpan tetapi harus ditanyakan ulang ke peladen setiap kali. Yang berarti jangan disimpan sama sekali adalah no-store.',
      benar: 'Pakai no-cache bersama ETag untuk isi yang boleh disimpan tetapi harus selalu diperiksa, dan no-store untuk data sensitif.'
    },
    {
      salah: 'Memakai 301 untuk pengalihan sementara.',
      kenapa: 'Peramban dan mesin pencari mengingat 301 sebagai permanen. Kalau pengalihannya dicabut kemudian, pengguna tetap dialihkan dari salinan yang tersimpan di peramban mereka.',
      benar: 'Pakai 302 atau 303 untuk pengalihan sementara, dan 301 hanya untuk pindah alamat yang benar-benar permanen.'
    },
    {
      salah: 'Tidak menyetel Content-Type untuk jawaban yang bukan HTML.',
      kenapa: 'PHP menambahkan Content-type text/html secara bawaan, sehingga teks biasa atau JSON dibaca peramban sebagai HTML.',
      benar: 'Setel Content-Type yang tepat, seperti text/plain; charset=utf-8 atau application/json, sebelum mengirim badan.'
    },
    {
      salah: 'Menganggap data POST lebih aman dari GET karena tidak terlihat di alamat.',
      kenapa: 'Badan POST adalah teks biasa yang bisa dibaca siapa pun di jalur jaringan tanpa HTTPS, dan bisa dikirim siapa pun dengan socket seperti di program ini.',
      benar: 'Pakai HTTPS untuk kerahasiaan, pilih POST karena permintaan itu mengubah data, dan validasi semuanya di peladen.'
    }
  ],

  analogi: `Bayangkan kamu memesan buku lewat **surat** ke sebuah toko buku.

**Permintaan.** Suratmu punya susunan baku. Baris pertama: apa yang kamu minta — "MOHON KIRIM katalog halaman 3". Lalu beberapa baris keterangan: "Untuk: Toko Buku Pelita" (itu Host — satu kantor pos melayani banyak toko), "Balas dalam bahasa Indonesia". Lalu satu baris kosong. Kalau kamu memesan sesuatu, isian formulirnya ditulis setelah baris kosong itu.

**Jawaban.** Balasan toko juga baku. Baris pertama: kabar singkatnya — "200 BERHASIL", "404 TIDAK ADA", "301 KAMI SUDAH PINDAH, alamat baru: ...". Lalu keterangan: "isinya berupa daftar teks". Lalu baris kosong. Lalu isinya.

**Kenapa keterangan harus sebelum isi.** Petugas toko menulis kabar dan keterangan di amplop, lalu mulai memasukkan isi. Begitu amplop ditutup dan dikirim, ia tidak bisa menambah keterangan "oh ya, sebenarnya kami sudah pindah". Itulah header() yang terlambat.

**ETag.** Bulan lalu kamu sudah menerima katalog, dengan tanda "edisi 3b64". Bulan ini kamu menulis: "kalau katalognya masih edisi 3b64, tidak usah dikirim ulang". Toko memeriksa — masih sama — lalu membalas dengan kartu pos kecil: "304: masih sama, pakai yang kamu punya". Tidak perlu mengirim katalog tebal lagi.

**301 dan 302.** "Kami pindah permanen" — kamu mencoret alamat lama di buku alamatmu. "Kami sedang renovasi, sementara di alamat ini" — kamu tetap menyimpan alamat lama, karena nanti mereka kembali.`,

  latihan: [
    'Buka tab Network di peramban, muat satu halaman PHP-mu, dan salin kepala permintaan dan jawabannya ke catatanmu.',
    'Jalankan curl -v ke halaman PHP-mu dan tandai baris permintaan, kepala, baris kosong, dan badan.',
    'Ubah program klien di topik ini untuk mengirim permintaan HEAD, lalu jelaskan perbedaan jawabannya dengan GET.',
    'Hapus baris kosong di akhir permintaan, jalankan, lalu jelaskan kenapa program menggantung.',
    'Tulis halaman PHP yang menaruh echo sebelum header(\'Location: ...\'), lalu amati peringatan dan akibatnya di peramban.',
    'Terapkan ETag pada halaman daftar mata kuliah yang datanya berasal dari basis data, dengan ETag dihitung dari waktu perubahan terakhir tabel.',
    'Buat pengalihan 301, muat di peramban, lalu ubah menjadi 302 dan jelaskan kenapa peramban mungkin masih mengikuti pengalihan lama.',
    'Kirim POST dengan Content-Length yang lebih kecil dari badan sebenarnya, lalu jelaskan apa yang diterima PHP.',
    'Tampilkan semua kepala permintaan yang diterima PHP dengan getallheaders() atau $_SERVER, lalu cocokkan namanya dengan aturan awalan HTTP_.',
    'Jelaskan perbedaan Cache-Control no-cache dan no-store dengan contoh halaman yang cocok untuk masing-masing.'
  ],
  kunci: [
    {
      petunjuk: 'Tekan F12, buka Network, lalu muat ulang halamannya. Baris paling atas adalah halamannya sendiri.',
      jawab: `Isinya bergantung pada halamanmu. Yang harus ada di catatan:

| Bagian | Contoh |
|---|---|
| Baris permintaan | \`GET /produk.php?id=5 HTTP/1.1\` |
| Kepala permintaan | \`Host\`, \`User-Agent\`, \`Accept\`, \`Cookie\` |
| Baris status | \`HTTP/1.1 200 OK\` |
| Kepala jawaban | \`Content-Type\`, \`Set-Cookie\`, \`Cache-Control\` |

Peramban merapikan tampilannya. Untuk melihat teks aslinya, nyalakan pilihan **Raw** di bagian kepala.

**Jangan menyalin nilai \`Cookie\` ke catatan yang dibagikan.** Di dalamnya ada nomor sesimu, dan siapa pun yang memegangnya bisa masuk sebagai kamu.

Perhatikan juga banyaknya baris lain: satu halaman memicu permintaan terpisah untuk setiap CSS, skrip, dan gambar.`
    },
    {
      petunjuk: `Di \`curl -v\`, tanda \`>\` berarti dikirim dan \`<\` berarti diterima.`,
      jawab: `Contoh hasil dari peladen bawaan PHP, setelah baris tentang sambungannya dibuang:

| Baris | Bagian |
|---|---|
| \`> GET /halo HTTP/1.1\` | **baris permintaan** |
| \`> Host: 127.0.0.1:8099\` | kepala permintaan |
| \`> User-Agent: curl/8.18.0\` | kepala permintaan |
| \`> Accept: */*\` | kepala permintaan |
| \`>\` | **baris kosong**, akhir permintaan |
| \`< HTTP/1.1 200 OK\` | **baris status** |
| \`< Content-type: text/plain;charset=UTF-8\` | kepala jawaban |
| \`<\` | **baris kosong**, akhir kepala |
| \`Halo, ini badannya\` | **badan** |

Badannya tidak punya tanda di depan, karena baris yang bertanda itu keterangan dari curl. Perintah \`curl -s URL\` hanya mencetak badannya.`
    },
    {
      petunjuk: 'Pada HEAD, peladen menjalankan semuanya lalu membuang badannya.',
      jawab: `Ubah permintaannya menjadi \`"HEAD /halo?nama=Rina HTTP/1.1\\r\\nHost: localhost\\r\\nConnection: close\\r\\n\\r\\n"\`. Cara cepatnya: \`curl -I URL\`.

| | GET | HEAD |
|---|---|---|
| Baris status | 200 OK | 200 OK |
| Kepala | lengkap | **sama** |
| Badan | ada | **tidak ada** |

Kepalanya sama karena HEAD memang dibuat untuk bertanya "apa yang akan kudapat kalau GET?" tanpa mengunduhnya.

Kegunaannya: memeriksa apakah tautan masih hidup, atau melihat ukuran berkas besar sebelum mengunduh.

Di PHP, kodenya tetap dijalankan sampai selesai. Kalau halamanmu butuh 3 detik untuk GET, HEAD pun kira-kira 3 detik.`
    },
    {
      petunjuk: 'Dari mana peladen tahu bahwa kepalanya sudah habis?',
      jawab: `Baris kosong adalah satu-satunya tanda bahwa kepalanya selesai. Tanpa itu, peladen mengira masih ada baris kepala lain yang belum tiba, jadi ia **menunggu**.

Klien juga menunggu, yaitu menunggu jawaban. Keduanya saling menunggu sampai salah satu menyerah. Saat dicoba pada peladen bawaan PHP dengan batas tunggu 2 detik, tidak ada satu byte pun yang diterima.

Peladen sungguhan memasang batas waktu, lalu menjawab **408 Request Timeout** atau memutus sambungan. Batas itu penting, karena ada serangan bernama *Slowloris* yang sengaja membuka ribuan permintaan dan tidak pernah menyelesaikannya.`
    },
    {
      petunjuk: `Kepala harus dikirim sebelum badan. Lihat juga pengaturan \`output_buffering\` di php.ini.`,
      jawab: 'Kodenya:',
      bahasa: 'php',
      kode: `<?php
echo "oops";
header('Location: /halo');`,
      belumDijalankan: true,
      catatan: `Hasil dari dua pengaturan \`output_buffering\`:

| \`output_buffering\` | Status | Yang terlihat |
|---|---|---|
| 0 | **200 OK** | \`oops\`, lalu peringatan "Cannot modify header information - headers already sent" |
| 4096 | **302 Found** | pengalihannya berhasil |

Dengan nilai 0, \`echo\` langsung mengirim badan, dan kepala sudah telanjur berangkat bersamanya. Pengalihannya gagal, dan pengguna tetap di halaman itu.

Dengan 4096, tulisannya ditampung dulu, sehingga kesalahannya **tersembunyi**. Itu sebab klasik dari "di laptopku jalan, di hosting tidak".

Perbaikannya selalu sama: letakkan \`header()\` sebelum keluaran apa pun, termasuk spasi sebelum tag pembuka PHP.`
    },
    {
      petunjuk: 'ETag tidak harus dihitung dari isinya. Cukup sesuatu yang pasti berubah kalau datanya berubah.',
      bahasa: 'php',
      kode: `<?php
function daftarMatkul(PDO $db, ?string $punyaKlien): array {
    [$waktu, $banyak] = $db->query('SELECT MAX(diubah), COUNT(*) FROM matkul')->fetch(PDO::FETCH_NUM);
    $etag = '"' . substr(md5("$waktu|$banyak"), 0, 8) . '"';
    if ($punyaKlien === $etag) return [304, $etag, ''];             // tanpa mengambil daftarnya
    $isi = json_encode($db->query('SELECT nama FROM matkul ORDER BY nama')->fetchAll(PDO::FETCH_COLUMN));
    return [200, $etag, $isi];
}

$db = new PDO('sqlite::memory:');
$db->exec("CREATE TABLE matkul (nama TEXT, diubah TEXT);
           INSERT INTO matkul VALUES ('Basis Data', '2026-12-01 08:00'), ('Jaringan', '2026-12-01 08:00')");

$j = daftarMatkul($db, null);           echo implode('  ', $j), "\\n";
$j = daftarMatkul($db, $j[1]);          echo implode('  ', $j), "(badan kosong)\\n";
$db->exec("INSERT INTO matkul VALUES ('Aljabar', '2026-12-02 09:30')");
$j = daftarMatkul($db, $j[1]);          echo implode('  ', $j), "\\n";`,
      keluaran: `200  "ae16e911"  ["Basis Data","Jaringan"]
304  "ae16e911"  (badan kosong)
200  "c88ce669"  ["Aljabar","Basis Data","Jaringan"]`,
      catatan: `Di halaman sungguhan, \`$punyaKlien\` adalah \`$_SERVER['HTTP_IF_NONE_MATCH'] ?? null\`. Kirim hasilnya dengan \`http_response_code()\` dan \`header('ETag: ...')\`.

**Kenapa banyaknya baris ikut dihitung:** kalau satu baris dihapus, \`MAX(diubah)\` bisa tetap sama, dan klien akan terus melihat data lama.

Kelemahan yang tersisa: satu baris dihapus lalu satu ditambah dengan waktu yang sama. Kalau itu mungkin terjadi, simpan nomor versi yang dinaikkan pada setiap perubahan.`
    },
    {
      petunjuk: 'Arti "Permanently" ditangkap peramban secara harfiah.',
      jawab: `**301** berarti pindah **selamanya**. Peramban boleh mengingatnya, dan biasanya memang begitu. Kunjungan berikutnya langsung ke alamat baru **tanpa bertanya** ke peladen lagi.

Jadi setelah kodemu diganti menjadi 302, peramban yang sudah telanjur ingat tidak pernah tahu. Permintaannya tidak sampai ke peladen.

**Cara mengujinya:** buka alat pengembang, centang **Disable cache**, atau pakai jendela penyamaran. \`curl -I\` juga selalu bertanya langsung.

**Pelajarannya:** pakai 302 selama masih mencoba-coba. Ganti ke 301 setelah yakin alamat lama tidak akan dipakai lagi, karena salah 301 sulit ditarik kembali dari peramban orang lain.`
    },
    {
      petunjuk: 'Peladen hanya membaca sebanyak yang dijanjikan. Lalu apa yang terjadi dengan sisanya?',
      jawab: `Badan yang dikirim: \`nama=Rina&kota=Solo\`, yaitu 19 byte. Hasil percobaan pada peladen bawaan PHP:

| Content-Length | Yang terjadi |
|---|---|
| 19 | \`nama\` = Rina, \`kota\` = Solo |
| 15 | \`nama\` = Rina, \`kota\` **kosong** |
| 10 | ditolak: "Malformed HTTP request", tanpa jawaban |
| 40 | peladen menunggu 21 byte yang tidak pernah datang |

Peladen berhenti membaca tepat pada angka itu. Sisanya dianggap **awal permintaan berikutnya**. Karena "kota=Solo" bukan permintaan yang sah, seluruhnya ditolak. Peladen lain bisa berbeda. Node.js, misalnya, menjawab 400 Bad Request.

Perbedaan cara membaca panjang ini bukan sekadar keanehan. Kalau dua peladen yang berderet membacanya berbeda, penyerang bisa menyelipkan permintaan tersembunyi. Namanya *HTTP request smuggling*.`
    },
    {
      petunjuk: 'Huruf besar, tanda hubung menjadi garis bawah, dan diberi awalan.',
      bahasa: 'php',
      kode: `<?php
function namaServer(string $kepala): string {
    $nama = strtoupper(str_replace('-', '_', $kepala));
    return in_array($nama, ['CONTENT_TYPE', 'CONTENT_LENGTH']) ? $nama : "HTTP_$nama";
}
foreach (['Host', 'Accept-Language', 'If-None-Match', 'X-Kelas', 'Content-Type'] as $k) {
    echo str_pad($k, 16), '-> $_SERVER[\\'', namaServer($k), "']\\n";
}`,
      keluaran: `Host            -> $_SERVER['HTTP_HOST']
Accept-Language -> $_SERVER['HTTP_ACCEPT_LANGUAGE']
If-None-Match   -> $_SERVER['HTTP_IF_NONE_MATCH']
X-Kelas         -> $_SERVER['HTTP_X_KELAS']
Content-Type    -> $_SERVER['CONTENT_TYPE']`,
      catatan: `Untuk mencobanya, buat halaman berisi \`print_r(getallheaders());\`, lalu panggil dengan \`curl -H "X-Kelas: A" URL\`.

\`Content-Type\` dan \`Content-Length\` adalah pengecualian: keduanya **tanpa** awalan \`HTTP_\`.

Awalan itu ada gunanya. Tanpa awalan, klien bisa mengirim kepala bernama \`Remote-Addr\` dan menimpa nilai asli dari peladen. Artinya semua yang berawalan \`HTTP_\` ditulis klien, jadi jangan dipercaya begitu saja.`
    },
    {
      petunjuk: 'Satu berarti "simpan, tapi tanya dulu". Satu lagi berarti "jangan simpan".',
      jawab: `| | \`no-cache\` | \`no-store\` |
|---|---|---|
| Boleh disimpan? | ya | **tidak** |
| Sebelum dipakai lagi | tanya peladen, bisa dijawab 304 | unduh ulang seluruhnya |
| Cocok untuk | jadwal kuliah, daftar berita | mutasi rekening, hasil pemeriksaan medis |

**Jadwal kuliah** jarang berubah, tetapi harus selalu benar. \`no-cache\` dengan ETag membuat pertanyaannya murah dan jawabannya selalu baru.

**Mutasi rekening** tidak boleh tertinggal di komputer warnet. Dengan \`no-store\`, orang berikutnya yang menekan tombol kembali tidak menemukan apa-apa.

Yang sering terjadi: orang menulis \`no-cache\` untuk halaman rahasia karena namanya terdengar seperti "jangan disimpan".`
    }
  ]
});


TOPICS.push({
  id: 'pemweb-form-prg',
  judul: 'Form: Validasi Peladen & Pola PRG',
  kategori: 'pemrograman-web',
  tag: ['form', 'validasi', 'filter_var', 'isian lengket', 'Post/Redirect/Get', '303', 'pesan kilat', 'sesi'],
  ringkas: 'Kenapa validasi di peramban tidak melindungi apa pun, dan kenapa menekan refresh setelah mengisi formulir bisa mendaftarkan orang yang sama dua kali.',

  fungsi: `**Menerima isian formulir dengan aman: memeriksa setiap kolom di peladen, mengembalikan semua galat sekaligus, dan mencegah formulir yang sama terkirim dua kali.**

Topik PHP dasar menunjukkan cara membaca \`$_POST\`. Topik ini membahas yang terjadi sesudahnya — bagian yang paling sering salah di tugas dan projek.

Terpakai di:

- **Setiap formulir di aplikasimu** — pendaftaran, masuk, pengajuan, pembayaran
- **Mencegah data ganda** — satu orang yang menekan refresh tidak boleh terdaftar dua kali
- **Pengalaman pengguna** — semua kesalahan ditunjukkan sekaligus, dan isian yang benar tidak hilang
- **CodeIgniter dan kerangka kerja lain** — pustaka validasi mereka mengerjakan hal yang sama, dan memahaminya membuat pesan galatnya lebih mudah dibaca

Yang paling penting dipahami: **validasi di peramban bukan pengaman.** Atribut \`required\` dan JavaScript membantu pengguna yang jujur, tetapi program di topik ini mengirim formulir langsung lewat socket — tanpa HTML dan tanpa JavaScript — dan hanya validasi di peladen yang menghentikannya.

Dan pola yang mencegah data ganda: **Post/Redirect/Get.** Setelah POST berhasil, jangan menampilkan halaman; alihkan ke GET. Refresh lalu mengulang GET yang tidak berbahaya, bukan POST.`,

  feynman: {
    inti: `PRG seperti kasir yang, setelah menerima pembayaran, langsung memberi struk lalu memintamu pindah ke antrean pengambilan barang. Kalau kamu menekan refresh, yang terulang hanya "lihat struk", bukan "bayar lagi". Tanpa PRG, refresh setelah mengirim form berarti mengirim ulang form itu, dan datanya tercatat dua kali.

Validasi form punya dua lapis. Lapis browser ramah dan cepat, tetapi bisa dilewati. Lapis server wajib ada dan tidak bisa dilewati.`,
    istilah: [
      { awam: 'membayar', teknis: 'POST' },
      { awam: 'struk dan pindah antrean', teknis: 'redirect (header Location)' },
      { awam: 'melihat struk', teknis: 'GET' },
      { awam: 'refresh mengirim ulang', teknis: 'form resubmission' },
      { awam: 'pemeriksaan di browser', teknis: 'validasi klien (required, min)' },
      { awam: 'pemeriksaan di server', teknis: 'validasi server (filter_var)' }
    ],
    uji: [
      'Baris mana di add.php yang menerapkan pola PRG?',
      'Kenapa exit() wajib dipanggil setelah header("Location: ...")?',
      'Bagaimana memeriksa di server bahwa jumlah barang minimal 1?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis fungsi validasi peladen yang mengembalikan semua galat per kolom, mengembalikan isian lama dengan aman, menerapkan PRG dengan kode 303, dan menampilkan pesan kilat lewat sesi.',
    alat: ['PHP 8 dengan peladen bawaan atau Laragon', 'Alat pengembang peramban, tab Network'],
    langkah: [
      { judul: 'Tulis aturan per kolom',
        isi: `Untuk setiap kolom, tentukan aturan yang pasti: nama 3–50 karakter, email yang sah, NIM berformat A1B diikuti 6 angka, angkatan bilangan bulat 2019–2026, kotak persetujuan dicentang.

Tulis aturannya di satu fungsi yang mengembalikan larik galat per kolom — kosong kalau semuanya sah.` },
      { judul: 'Pakai filter bawaan PHP',
        isi: `\`filter_var($email, FILTER_VALIDATE_EMAIL)\` untuk email. \`filter_var($x, FILTER_VALIDATE_INT, ['options' => ['min_range' => 2019, 'max_range' => 2026]])\` untuk bilangan bulat dalam rentang. Keduanya mengembalikan false kalau tidak sah.

Hati-hati: angka 0 yang sah juga "falsy". Selalu bandingkan dengan \`=== false\`.` },
      { judul: 'Kembalikan semua galat sekaligus',
        isi: `Jangan berhenti di galat pertama. Periksa semua kolom, lalu kembalikan daftar lengkapnya dengan kode 422, supaya pengguna bisa memperbaiki semuanya dalam satu kali.` },
      { judul: 'Isi ulang formulir dengan aman',
        isi: `Saat formulir ditampilkan lagi, isi setiap kolom dengan nilai yang tadi dikirim — disebut isian lengket — supaya pengguna tidak mengetik ulang. Cetak setiap nilai lewat \`htmlspecialchars\`: isian itu datang dari pengguna, dan mencetaknya mentah membuka celah XSS yang dibahas di Pemrograman Web II.` },
      { judul: 'Alihkan setelah berhasil',
        isi: `Setelah data tersimpan, kirim \`header('Location: /pendaftaran', true, 303)\` lalu berhenti. Jangan menampilkan halaman "berhasil" langsung dari POST.

303 See Other secara tegas meminta peramban mengikuti pengalihan dengan GET.` },
      { judul: 'Tampilkan pesan kilat',
        isi: `Simpan pesan "pendaftaran berhasil" di \`$_SESSION\` sebelum mengalihkan. Halaman tujuan menampilkannya lalu langsung menghapusnya — sehingga pesan muncul sekali, dan hilang saat refresh berikutnya.` },
      { judul: 'Uji dengan refresh',
        isi: `Kirim formulir yang sah, lalu tekan F5. Dengan PRG, peramban mengulang GET dan data tetap satu. Tanpa PRG, peramban bertanya "kirim ulang formulir?" — dan kalau pengguna menjawab ya, data menjadi dua.` }
    ],
    cek: [
      'Fungsi validasimu mengembalikan semua galat sekaligus, per kolom',
      'Setiap isian lama yang dicetak ulang melewati htmlspecialchars',
      'Setiap POST yang berhasil diakhiri pengalihan 303, bukan halaman',
      'Menekan refresh setelah berhasil tidak membuat data ganda'
    ]
  },

  judulLogicSyntax: 'Bedah Kode — kenapa jawaban POST adalah pengalihan',

  konsep: `Topik PHP dasar membaca isian formulir dari \`$_POST\`. Topik ini menjawab dua pertanyaan yang muncul segera setelahnya: bagaimana kalau isiannya salah, dan bagaimana kalau formulirnya terkirim dua kali?

**Validasi peramban bukan pengaman**

HTML punya \`required\`, \`type="email"\`, \`pattern\`, dan \`min\`/\`max\`. JavaScript bisa memeriksa lebih banyak. Semuanya berguna — pengguna mendapat umpan balik seketika, tanpa menunggu peladen.

Tetapi semuanya berjalan di komputer **pengguna**, dan bisa dilewati. Program di topik ini mengirim formulir langsung lewat socket, tanpa HTML dan tanpa JavaScript — seperti yang bisa dilakukan siapa pun dengan curl atau Postman. Satu-satunya yang menghentikan isian yang salah adalah pemeriksaan di peladen.

Aturannya: validasi di peramban untuk **kenyamanan**, validasi di peladen untuk **keamanan**. Yang kedua wajib; yang pertama tambahan.

**Semua galat sekaligus**

Isian yang salah di semua kolom — nama "R", email "rina@<b>", NIM "12345", angkatan 2030, tanpa centang persetujuan:

| Kolom | Galat |
|---|---|
| nama | panjang 3 sampai 50 karakter |
| email | bukan alamat email yang sah |
| nim | format A1B diikuti 6 angka |
| angkatan | bilangan bulat 2019 sampai 2026 |
| setuju | harus menyetujui tata tertib |

Jawabannya **422** — "bisa dibaca, tetapi isinya melanggar aturan", sama seperti di topik REST API Pemrograman Web II. Semua galat dikembalikan dalam satu jawaban. Formulir yang cuma menyebut galat pertama memaksa pengguna mengirim, memperbaiki, mengirim, memperbaiki — lima kali untuk lima kesalahan.

Isian email dikembalikan sebagai \`rina@&lt;b&gt;\` — sudah diamankan dengan \`htmlspecialchars\`. Isian lengket adalah data dari pengguna yang dicetak ke halaman, dan harus diamankan seperti keluaran lain.

Satu catatan dari keluaran program: peladen bawaan PHP menulis baris status "422 Unknown Status Code" — ia tidak mengenal frasa untuk 422. Kodenya tetap benar, dan klien membaca angkanya, bukan frasanya.

**Masalah refresh**

Tanpa PRG, peladen menjawab POST yang berhasil dengan halaman "tersimpan":

| Tindakan | Jawaban |
|---|---|
| kirim formulir | 200 — tersimpan, pendaftar ke-1 |
| tekan refresh | 200 — tersimpan, pendaftar ke-2 |

Refresh mengulang **permintaan terakhir** — dan permintaan terakhir adalah POST. Satu orang, dua pendaftaran. Peramban memang biasanya bertanya "kirim ulang formulir?", tetapi banyak pengguna menekan "ya" tanpa membaca.

**Post/Redirect/Get**

Dengan PRG, POST yang berhasil tidak dijawab dengan halaman, melainkan dengan pengalihan:

| Tindakan | Jawaban |
|---|---|
| kirim formulir | 303 See Other, Location: /pendaftaran |
| peramban mengikuti | 200 — pendaftaran berhasil (pendaftar ke-1) |
| tekan refresh | 200 — (tanpa pesan) |

Permintaan terakhir sekarang adalah **GET** ke /pendaftaran. Refresh mengulang GET itu — yang tidak mengubah apa pun. Data tetap satu.

**Pesan kilat**

Pesan "pendaftaran berhasil" disimpan di sesi sebelum pengalihan, lalu dibaca dan **langsung dihapus** oleh halaman tujuan. Ia muncul tepat sekali. Refresh berikutnya menampilkan halaman tanpa pesan — yang benar, karena tidak ada pendaftaran baru.

Pesan seperti ini disebut *flash message*, dan CodeIgniter menyediakannya lewat \`session()->setFlashdata()\`. Program ini menulisnya sendiri supaya mekanismenya terlihat: sesi, lalu unset.`,

  logicSyntax: [
    {
      bahasa: 'php',
      kode: String.raw`function validasi($d) {
    $galat = [];
    $nama = trim($d['nama'] ?? '');
    if (mb_strlen($nama) < 3 || mb_strlen($nama) > 50) {
        $galat['nama'] = 'panjang 3 sampai 50 karakter';
    }
    if (!filter_var($d['email'] ?? '', FILTER_VALIDATE_EMAIL)) {
        $galat['email'] = 'bukan alamat email yang sah';
    }
    if (!preg_match('/^A1B\d{6}$/', $d['nim'] ?? '')) {
        $galat['nim'] = 'format A1B diikuti 6 angka';
    }
    $angkatan = filter_var($d['angkatan'] ?? '', FILTER_VALIDATE_INT,
        ['options' => ['min_range' => 2019, 'max_range' => 2026]]);
    if ($angkatan === false) {
        $galat['angkatan'] = 'bilangan bulat 2019 sampai 2026';
    }
    return $galat;             // kosong = semua sah
}`,
      penjelasan: `Satu fungsi yang tidak menampilkan apa pun dan tidak menyimpan apa pun — cuma mengembalikan daftar galat. Pemisahan itu yang membuatnya mudah diuji dan dipakai ulang.

**\`?? ''\` di setiap kolom.**

Pengguna bisa mengirim formulir tanpa kolom tertentu sama sekali — lewat socket, atau karena HTML-nya diubah. \`$d['nama']\` yang tidak ada memicu peringatan. \`$d['nama'] ?? ''\` menggantinya dengan teks kosong, yang lalu gagal di aturan panjang dengan pesan yang jelas.

**\`trim\` lalu \`mb_strlen\`.**

\`trim\` membuang spasi di awal dan akhir, supaya nama "   " — tiga spasi — tidak lolos sebagai tiga karakter. \`mb_strlen\` menghitung **karakter**, bukan byte: nama dengan huruf seperti é dihitung benar. \`strlen\` biasa menghitung byte UTF-8, sehingga "Andé" terhitung lima, bukan empat.

**Kenapa \`filter_var\`, bukan pola buatan sendiri.**

Aturan alamat email yang benar sangat rumit. Pola buatan sendiri hampir selalu menolak alamat yang sah — misalnya yang memakai tanda plus — atau menerima yang tidak sah. \`FILTER_VALIDATE_EMAIL\` sudah menangani sebagian besar kasusnya.

Tetapi ingat batasnya: ia memeriksa **bentuk**, bukan apakah alamatnya benar-benar ada. Untuk memastikan email itu milik pendaftar, kirim tautan konfirmasi.

**\`=== false\`, bukan \`!\`.**

\`FILTER_VALIDATE_INT\` mengembalikan bilangannya kalau sah, false kalau tidak. Kalau rentang yang sah memuat 0, maka \`!$angkatan\` salah menganggap 0 sebagai galat, karena 0 bernilai "falsy" di PHP. Perbandingan \`=== false\` membedakan keduanya. Di sini rentangnya 2019–2026, jadi tidak ada masalah — tetapi kebiasaan yang benar mencegah bug saat aturannya berubah.

**Kenapa semua kolom diperiksa, tidak berhenti di galat pertama.**

Fungsi ini sengaja tidak memakai \`return\` di tengah. Setiap aturan diperiksa, setiap galat dikumpulkan. Pengguna melihat semua yang salah sekaligus.

**Ketika validasinya sendiri kurang teliti.**

Versi pertama contoh di program ini memakai nama \`<b>R</b>\`, dengan harapan ditolak karena terlalu pendek. Ternyata lolos: \`mb_strlen\` menghitung tag HTML-nya juga, sehingga panjangnya 8. Aturan "panjang 3 sampai 50" memeriksa **teks yang dikirim**, bukan nama yang terlihat. Kalau memang tag tidak boleh ada, aturan itu harus ditulis terpisah — misalnya membandingkan isian dengan hasil \`strip_tags\`-nya.`
    },
    {
      bahasa: 'php',
      kode: String.raw`$galat = validasi($_POST);
if ($galat) {
    http_response_code(422);
    // tampilkan galat, isi ulang formulir dengan htmlspecialchars
    return;
}
$n = simpan($_POST);
$_SESSION['kilat'] = "pendaftaran berhasil (pendaftar ke-$n)";
header('Location: /pendaftaran', true, 303);   // Post/Redirect/Get
exit;

// di halaman GET /pendaftaran:
echo $_SESSION['kilat'] ?? '';
unset($_SESSION['kilat']);                      // sekali tampil`,
      penjelasan: `Delapan baris yang mengubah perilaku tombol refresh — dan satu fungsi PHP yang sering dilupakan setelah \`header\`.

**Dua jalan keluar dari POST.**

Kalau galat: jawab 422, tampilkan galat, dan isi ulang formulir. **Jangan** mengalihkan. Isian lama dan daftar galat perlu ditampilkan di jawaban yang sama, dan pengalihan akan menghilangkannya — kecuali disimpan dulu di sesi, yang menambah kerumitan tanpa manfaat berarti.

Kalau sah: simpan, lalu **alihkan**. Tidak ada halaman yang dicetak dari POST yang berhasil.

**Kenapa 303, bukan 302.**

Secara historis, 302 berarti "pindah sementara, dengan metode yang sama" — tetapi hampir semua peramban mengubah POST menjadi GET saat mengikutinya, bertentangan dengan spesifikasi awalnya. 303 See Other dibuat untuk menyatakan maksud itu secara tegas: "hasilnya ada di sana, ambil dengan GET". Untuk PRG, 303 adalah kode yang paling jelas maknanya.

**\`exit\` setelah \`header('Location...')\`.**

\`header\` cuma **menambah kepala**; ia tidak menghentikan skrip. Tanpa \`exit\`, kode di bawahnya tetap berjalan — dan kalau di bawahnya ada kode yang menampilkan halaman atau, lebih buruk, menyimpan lagi, semuanya ikut dijalankan. Peramban mengikuti pengalihan, tetapi pekerjaan di peladen sudah terjadi.

Kebiasaan yang aman: setiap \`header('Location: ...')\` langsung diikuti \`exit\`. Di router program ini, \`return true\` melakukan peran yang sama.

**Pesan kilat: tulis, baca sekali, hapus.**

Sesi bertahan di antara permintaan, jadi pesan yang ditulis saat POST masih ada saat GET berikutnya. Halaman GET membacanya lalu langsung menghapusnya. Refresh berikutnya tidak menemukan pesan — dan memang tidak seharusnya, karena tidak ada pendaftaran baru.

Klien di program ini menyimpan cookie sesi dari kepala Set-Cookie dan mengirimkannya kembali di setiap permintaan, persis seperti peramban. Tanpa cookie itu, setiap permintaan mendapat sesi baru, dan pesan kilat tidak pernah terbaca.`
    }
  ],

  kode: { php: String.raw`<?php
// ============================================
// Form: validasi sisi peladen dan pola Post/Redirect/Get
// ============================================
const BERKAS = __DIR__ . '/pendaftar.json';

function validasi($d) {
    $galat = [];
    $nama = trim($d['nama'] ?? '');
    if (mb_strlen($nama) < 3 || mb_strlen($nama) > 50) {
        $galat['nama'] = 'panjang 3 sampai 50 karakter';
    }
    if (!filter_var($d['email'] ?? '', FILTER_VALIDATE_EMAIL)) {
        $galat['email'] = 'bukan alamat email yang sah';
    }
    if (!preg_match('/^A1B\d{6}$/', $d['nim'] ?? '')) {
        $galat['nim'] = 'format A1B diikuti 6 angka';
    }
    $angkatan = filter_var($d['angkatan'] ?? '', FILTER_VALIDATE_INT,
        ['options' => ['min_range' => 2019, 'max_range' => 2026]]);
    if ($angkatan === false) {
        $galat['angkatan'] = 'bilangan bulat 2019 sampai 2026';
    }
    if (($d['setuju'] ?? '') !== 'ya') {
        $galat['setuju'] = 'harus menyetujui tata tertib';
    }
    return $galat;
}

function simpan($d) {
    $semua = json_decode(@file_get_contents(BERKAS) ?: '[]', true);
    $semua[] = $d['nim'];
    file_put_contents(BERKAS, json_encode($semua));
    return count($semua);
}

if (PHP_SAPI === 'cli-server') {
    session_start();
    $jalur = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
    $metode = $_SERVER['REQUEST_METHOD'];
    header('Content-Type: text/plain; charset=utf-8');

    if ($jalur === '/pendaftaran' && $metode === 'POST') {
        $galat = validasi($_POST);
        if ($galat) {
            http_response_code(422);
            foreach ($galat as $kolom => $pesan) echo "galat $kolom: $pesan\n";
            // isian lama dikembalikan -- DIAMANKAN sebelum dicetak
            echo "isian email dikembalikan: "
                . htmlspecialchars($_POST['email'] ?? '', ENT_QUOTES) . "\n";
            return true;
        }
        $n = simpan($_POST);
        $_SESSION['kilat'] = "pendaftaran berhasil (pendaftar ke-$n)";
        header('Location: /pendaftaran', true, 303);   // PRG
        return true;
    }
    if ($jalur === '/pendaftaran') {
        echo ($_SESSION['kilat'] ?? '(tanpa pesan)') . "\n";
        unset($_SESSION['kilat']);                      // pesan kilat: sekali tampil
        return true;
    }
    if ($jalur === '/tanpa-prg' && $metode === 'POST') {
        if (!validasi($_POST)) {
            echo "tersimpan, pendaftar ke-" . simpan($_POST) . "\n";
        }
        return true;
    }
    http_response_code(404);
    return true;
}

// -------------------- klien --------------------
@unlink(BERKAS);
const PORT = 8766;
$peladen = proc_open([PHP_BINARY, '-S', '127.0.0.1:' . PORT, __FILE__],
                     [1 => ['file', 'NUL', 'w'], 2 => ['file', 'NUL', 'w']], $pipa);
for ($i = 0; $i < 50; $i++) {
    $s = @fsockopen('127.0.0.1', PORT);
    if ($s) { fclose($s); break; }
    usleep(100000);
}
$KUKI = '';                                   // wadah cookie, seperti peramban

function minta($metode, $jalur, $data = null) {
    global $KUKI;
    $badan = $data === null ? '' : http_build_query($data);
    $teks = "$metode $jalur HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n";
    if ($KUKI) $teks .= "Cookie: $KUKI\r\n";
    if ($data !== null) {
        $teks .= "Content-Type: application/x-www-form-urlencoded\r\n"
               . "Content-Length: " . strlen($badan) . "\r\n";
    }
    $s = fsockopen('127.0.0.1', PORT);
    fwrite($s, $teks . "\r\n" . $badan);
    $jawab = stream_get_contents($s);
    fclose($s);
    [$kepala, $isi] = array_pad(explode("\r\n\r\n", $jawab, 2), 2, '');
    if (preg_match('/Set-Cookie: (PHPSESSID=[^;]+)/', $kepala, $m)) $KUKI = $m[1];
    preg_match('/^HTTP\/1\.1 (\d+ [^\r]*)/', $kepala, $st);
    preg_match('/Location: ([^\r]*)/', $kepala, $lok);
    echo "  $metode $jalur -> " . $st[1] . (isset($lok[1]) ? " -> Location: $lok[1]" : "") . "\n";
    foreach (explode("\n", rtrim($isi)) as $b) {
        if ($b !== '') echo "      $b\n";
    }
}

echo "--- 1. isian yang salah semua ---\n";
minta('POST', '/pendaftaran', ['nama' => 'R', 'email' => 'rina@<b>',
      'nim' => '12345', 'angkatan' => '2030']);
echo "  Semua galat dikembalikan sekaligus, per kolom. Isian email yang\n";
echo "  berisi tag HTML dikembalikan sudah diamankan, bukan mentah.\n";
echo "  (Peladen bawaan PHP tidak mengenal frasa untuk 422 -- klien\n";
echo "  membaca angkanya, bukan frasanya.)\n";

$SAH = ['nama' => 'Rina Kartika', 'email' => 'rina@contoh.ac.id',
        'nim' => 'A1B000000', 'angkatan' => '2024', 'setuju' => 'ya'];

echo "\n--- 2. tanpa PRG: peladen langsung menjawab POST ---\n";
minta('POST', '/tanpa-prg', $SAH);
echo "  (pengguna menekan refresh -- peramban mengirim ulang POST)\n";
minta('POST', '/tanpa-prg', $SAH);
echo "  Satu orang, dua pendaftaran.\n";

@unlink(BERKAS);
echo "\n--- 3. dengan PRG: POST dijawab pengalihan 303 ---\n";
minta('POST', '/pendaftaran', $SAH);
minta('GET', '/pendaftaran');
echo "  (pengguna menekan refresh -- yang diulang adalah GET)\n";
minta('GET', '/pendaftaran');
echo "  Tetap satu pendaftaran. Pesan kilat tampil sekali, lalu hilang.\n";

proc_terminate($peladen);
@unlink(BERKAS);
echo "\n  Permintaan di atas dikirim langsung lewat socket, tanpa formulir\n";
echo "  HTML dan tanpa JavaScript. Validasi di peramban bisa dilewati\n";
echo "  semudah itu -- yang melindungi data hanya validasi di peladen.\n";` },
  output: `--- 1. isian yang salah semua ---
  POST /pendaftaran -> 422 Unknown Status Code
      galat nama: panjang 3 sampai 50 karakter
      galat email: bukan alamat email yang sah
      galat nim: format A1B diikuti 6 angka
      galat angkatan: bilangan bulat 2019 sampai 2026
      galat setuju: harus menyetujui tata tertib
      isian email dikembalikan: rina@&lt;b&gt;
  Semua galat dikembalikan sekaligus, per kolom. Isian email yang
  berisi tag HTML dikembalikan sudah diamankan, bukan mentah.
  (Peladen bawaan PHP tidak mengenal frasa untuk 422 -- klien
  membaca angkanya, bukan frasanya.)

--- 2. tanpa PRG: peladen langsung menjawab POST ---
  POST /tanpa-prg -> 200 OK
      tersimpan, pendaftar ke-1
  (pengguna menekan refresh -- peramban mengirim ulang POST)
  POST /tanpa-prg -> 200 OK
      tersimpan, pendaftar ke-2
  Satu orang, dua pendaftaran.

--- 3. dengan PRG: POST dijawab pengalihan 303 ---
  POST /pendaftaran -> 303 See Other -> Location: /pendaftaran
  GET /pendaftaran -> 200 OK
      pendaftaran berhasil (pendaftar ke-1)
  (pengguna menekan refresh -- yang diulang adalah GET)
  GET /pendaftaran -> 200 OK
      (tanpa pesan)
  Tetap satu pendaftaran. Pesan kilat tampil sekali, lalu hilang.

  Permintaan di atas dikirim langsung lewat socket, tanpa formulir
  HTML dan tanpa JavaScript. Validasi di peramban bisa dilewati
  semudah itu -- yang melindungi data hanya validasi di peladen.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Validasi k kolom', waktu: 'O(k)', memori: 'O(k) untuk daftar galat' },
      { operasi: 'POST tanpa PRG, lalu refresh', waktu: '2 kali simpan', memori: 'data ganda' },
      { operasi: 'POST dengan PRG, lalu refresh', waktu: '1 kali simpan + 2 GET', memori: 'data tetap tunggal' },
      { operasi: 'Pesan kilat lewat sesi', waktu: 'satu baca + satu hapus', memori: 'satu entri sesi' }
    ],
    intuisi: `PRG menambah satu perjalanan pulang-pergi: setelah POST, peramban harus mengirim GET. Untuk formulir pendaftaran, tambahan beberapa puluh milidetik itu tidak terasa — dan harganya jauh lebih murah dari data ganda yang harus dibersihkan dengan tangan.

Validasi sendiri hampir gratis. Yang mahal adalah kesalahan yang lolos karena validasi dianggap cukup di peramban: data rusak di basis data yang harus diperbaiki satu per satu, atau celah keamanan.`
  },

  proyek: [
    {
      nama: 'Inventaris barang berbasis session (tugas Pemrograman Web 1 Pertemuan 4)',
      isi: `\`add.php\` dan \`proses_edit.php\` sudah menerapkan PRG dengan benar. Setelah memproses POST, keduanya memanggil \`header('Location: inventory.php')\` lalu \`exit()\`. Refresh setelah menambah barang hanya memuat ulang daftar, tanpa menambah barang dobel.

Yang belum ada adalah lapis validasi server. Hasil uji untuk catatan ini (PHP 8.4):

| Kiriman POST | Hasil di daftar |
|---|---|
| nama kosong, jumlah -5 | "(Jumlah: -5)" tanpa nama |
| jumlah "abc" | "(Jumlah: 0)" |
| nama <b>tebal</b> | tampil sebagai teks (aman) |

Atribut \`required\` dan \`min="1"\` hanya berlaku di browser. Validasi server cukup beberapa baris: \`trim\` nama dan tolak kalau kosong, lalu periksa jumlah dengan \`filter_var\` memakai \`FILTER_VALIDATE_INT\` dan \`min_range\` 1. Kalau gagal, tampilkan lagi form beserta pesan errornya tanpa redirect, karena data yang salah perlu dikoreksi pengguna.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengandalkan atribut required dan JavaScript untuk memvalidasi.',
      kenapa: 'Keduanya berjalan di komputer pengguna dan bisa dilewati dengan mengirim permintaan langsung, seperti yang dilakukan program di topik ini lewat socket.',
      benar: 'Validasi semua kolom di peladen, dan anggap validasi peramban hanya sebagai kenyamanan bagi pengguna.'
    },
    {
      salah: 'Berhenti dan menampilkan galat pertama saja.',
      kenapa: 'Pengguna harus mengirim berulang kali untuk menemukan kesalahan berikutnya satu per satu.',
      benar: 'Periksa semua kolom, kumpulkan galatnya per kolom, dan tampilkan semuanya di jawaban yang sama.'
    },
    {
      salah: 'Mencetak isian lama ke formulir tanpa htmlspecialchars.',
      kenapa: 'Isian itu datang dari pengguna. Tag atau skrip di dalamnya dijalankan peramban, membuka celah XSS.',
      benar: 'Cetak setiap nilai lewat htmlspecialchars dengan ENT_QUOTES.'
    },
    {
      salah: 'Menampilkan halaman "berhasil" langsung sebagai jawaban POST.',
      kenapa: 'Refresh mengulang POST, sehingga data tersimpan dua kali. Pada program di topik ini, satu orang menjadi dua pendaftar.',
      benar: 'Alihkan dengan 303 ke halaman GET setelah POST berhasil.'
    },
    {
      salah: 'Tidak memanggil exit setelah header Location.',
      kenapa: 'header hanya menambah kepala dan tidak menghentikan skrip, sehingga kode di bawahnya tetap berjalan meskipun peramban dialihkan.',
      benar: 'Selalu ikuti header Location dengan exit.'
    },
    {
      salah: 'Menghitung panjang teks dengan strlen.',
      kenapa: 'strlen menghitung byte, bukan karakter. Nama dengan huruf beraksen atau aksara non-Latin terhitung lebih panjang dari sebenarnya.',
      benar: 'Pakai mb_strlen untuk teks dari pengguna.'
    },
    {
      salah: 'Memeriksa hasil filter_var dengan operator !.',
      kenapa: 'Nilai sah seperti 0 atau teks kosong dianggap salah karena bernilai falsy di PHP.',
      benar: 'Bandingkan hasilnya dengan === false.'
    }
  ],

  analogi: `Bayangkan kamu mendaftar kegiatan di **loket sekretariat** himpunan.

**Validasi peramban.** Di depan loket ada papan: "Formulir harus diisi lengkap dengan tinta hitam." Papan itu membantu orang yang jujur mengisi dengan benar. Tetapi papan tidak bisa menolak formulir yang salah — yang bisa hanya petugas di balik loket. Kalau petugas tidak memeriksa karena "sudah ada papannya", formulir asal-asalan masuk begitu saja.

**Semua galat sekaligus.** Petugas yang baik memeriksa seluruh formulir, lalu mengembalikannya dengan lima coretan merah sekaligus: "nama kurang lengkap, email salah, NIM salah format, angkatan salah, belum tanda tangan". Petugas yang buruk mengembalikannya dengan satu coretan, lalu kamu antre lagi, lalu satu coretan lagi.

**Isian lengket.** Petugas yang baik mengembalikan formulirmu yang sama, dengan isian yang benar masih tertulis — kamu cuma perlu memperbaiki yang dicoret. Petugas yang buruk memberi formulir kosong baru.

**Tanpa PRG.** Kamu menyerahkan formulir, dan petugas bilang "sudah, terima kasih". Kamu tidak yakin, jadi kamu menyerahkan formulir yang sama sekali lagi. Petugas menerimanya lagi. Sekarang namamu tercatat dua kali.

**Dengan PRG.** Kamu menyerahkan formulir, dan petugas bilang: "sudah diterima — silakan cek papan pengumuman untuk konfirmasinya". Kamu berjalan ke papan dan melihat namamu. Kalau kamu ragu dan melihat papan sekali lagi, namamu tetap satu — melihat papan tidak mendaftarkanmu lagi. Itu perbedaan antara mengulang POST dan mengulang GET.

**Pesan kilat.** Di papan ada catatan kecil "pendaftaran Rina berhasil" yang dicabut begitu Rina sudah membacanya. Kalau ia kembali lagi nanti, catatannya sudah tidak ada — karena tidak ada pendaftaran baru untuk diumumkan.`,

  latihan: [
    'Tulis fungsi validasi untuk formulir peminjaman ruang dengan lima kolom dan aturan pilihanmu, yang mengembalikan galat per kolom.',
    'Kirim formulirmu lewat curl tanpa satu kolom pun, lalu pastikan peladen mengembalikan galat yang jelas, bukan peringatan PHP.',
    'Tampilkan formulir HTML dengan isian lengket dan pesan galat di bawah setiap kolom, dengan semua nilai melewati htmlspecialchars.',
    'Coba kirim nama berisi tag <script> dan tunjukkan bahwa halaman menampilkannya sebagai teks, bukan menjalankannya.',
    'Buat versi tanpa PRG, kirim formulir, tekan F5, lalu hitung datanya di basis data.',
    'Ubah versi itu menjadi PRG dengan 303 dan pesan kilat, lalu ulangi percobaan F5.',
    'Hapus exit setelah header Location dan tambahkan echo di bawahnya, lalu amati apa yang terjadi di peladen dan di peramban.',
    'Bandingkan strlen dan mb_strlen untuk nama "Andé Siregar" dan jelaskan hasilnya.',
    'Tambahkan aturan yang menolak nama berisi tag HTML dengan membandingkan isian dengan strip_tags-nya.',
    'Terjemahkan fungsi validasi di topik ini menjadi aturan validasi CodeIgniter 4, lalu bandingkan pesan galatnya.'
  ],
  kunci: [
    {
      petunjuk: 'Kembalikan larik berisi nama kolom dan pesannya. Larik kosong berarti semuanya benar.',
      bahasa: 'php',
      kode: `<?php
function validasiPinjam(array $d): array {
    $galat = [];
    if (!in_array($d['ruang'] ?? '', ['R101', 'R102', 'Aula'], true)) $galat['ruang'] = 'pilih ruang dari daftar';
    $tgl = DateTime::createFromFormat('!Y-m-d', $d['tanggal'] ?? '');
    if (!$tgl || $tgl->format('Y-m-d') !== $d['tanggal']) $galat['tanggal'] = 'format tahun-bulan-tanggal yang sah';
    $jam = '/^([01]\\d|2[0-3]):[0-5]\\d$/';
    if (!preg_match($jam, $d['mulai'] ?? '')) $galat['mulai'] = 'format jam 00:00 sampai 23:59';
    if (!preg_match($jam, $d['selesai'] ?? '')) $galat['selesai'] = 'format jam 00:00 sampai 23:59';
    elseif (!isset($galat['mulai']) && $d['selesai'] <= $d['mulai']) $galat['selesai'] = 'harus setelah jam mulai';
    $n = mb_strlen(trim($d['keperluan'] ?? ''));
    if ($n < 10 || $n > 200) $galat['keperluan'] = 'panjang 10 sampai 200 karakter';
    return $galat;
}

$benar = ['ruang' => 'Aula', 'tanggal' => '2027-02-15', 'mulai' => '09:00', 'selesai' => '11:00', 'keperluan' => 'Rapat panitia seminar'];
$uji = ['benar' => $benar, 'tanggal 30 Februari' => ['tanggal' => '2027-02-30'] + $benar,
        'selesai lebih awal' => ['selesai' => '08:00'] + $benar, 'kosong' => []];
foreach ($uji as $nama => $d) echo $nama, ': ', json_encode(validasiPinjam($d)), "\\n";`,
      keluaran: `benar: []
tanggal 30 Februari: {"tanggal":"format tahun-bulan-tanggal yang sah"}
selesai lebih awal: {"selesai":"harus setelah jam mulai"}
kosong: {"ruang":"pilih ruang dari daftar","tanggal":"format tahun-bulan-tanggal yang sah","mulai":"format jam 00:00 sampai 23:59","selesai":"format jam 00:00 sampai 23:59","keperluan":"panjang 10 sampai 200 karakter"}`,
      catatan: `Pemeriksaan tanggalnya dua kali. \`createFromFormat\` menerima 30 Februari dan menggesernya menjadi 2 Maret, jadi hasilnya harus dibandingkan lagi dengan isian aslinya.

Aturan yang masih kurang: apakah ruangnya sudah dipakai pada jam itu? Itu harus ditanyakan ke basis data, dan dikunci supaya dua orang tidak lolos bersamaan.`
    },
    {
      petunjuk: `Pakai \`$_POST['nama'] ?? ''\`, bukan \`$_POST['nama']\`.`,
      jawab: `Perintahnya: \`curl -i -X POST http://localhost:8000/pendaftaran\`

Yang benar: status **422** dan pesan untuk setiap kolom.

Kalau kodenya menulis \`strlen($_POST['nama'])\` tanpa pengaman, inilah yang keluar:

- \`Warning: Undefined array key "nama" in ... on line 7\`
- \`Deprecated: strlen(): Passing null to parameter #1 ($string) of type string is deprecated\`

Ada tiga kerugiannya: pesannya tidak berguna untuk pengguna, letak berkas di servermu terbaca orang lain, dan statusnya tetap 200 seolah berhasil.

**Dua perbaikan:** pakai \`??\` untuk setiap kolom, dan matikan \`display_errors\` di server produksi. Galatnya tetap dicatat di log.`
    },
    {
      petunjuk: `Dua hal per kolom: nilai lama di \`value\`, pesannya di bawah. Keduanya diamankan.`,
      bahasa: 'php',
      kode: `<?php
$e = fn($s) => htmlspecialchars((string) $s, ENT_QUOTES, 'UTF-8');

function kolom(string $nama, string $label, array $isi, array $galat): string {
    global $e;
    $pesan = $galat[$nama] ?? '';
    return "<label for=\\"$nama\\">{$e($label)}</label>\\n"
         . "<input id=\\"$nama\\" name=\\"$nama\\" value=\\"{$e($isi[$nama] ?? '')}\\"" . ($pesan ? " aria-invalid=\\"true\\" aria-describedby=\\"g-$nama\\"" : '') . ">\\n"
         . ($pesan ? "<p id=\\"g-$nama\\" class=\\"galat\\">{$e($pesan)}</p>\\n" : '');
}

$isi = ['nama' => 'Rina "Ina" Kartika', 'email' => 'rina@<b>'];
$galat = ['email' => 'bukan alamat email yang sah'];
echo "<form method=\\"post\\">\\n", kolom('nama', 'Nama', $isi, $galat), kolom('email', 'Email', $isi, $galat), "<button>Kirim</button>\\n</form>\\n";`,
      keluaran: `<form method="post">
<label for="nama">Nama</label>
<input id="nama" name="nama" value="Rina &quot;Ina&quot; Kartika">
<label for="email">Email</label>
<input id="email" name="email" value="rina@&lt;b&gt;" aria-invalid="true" aria-describedby="g-email">
<p id="g-email" class="galat">bukan alamat email yang sah</p>
<button>Kirim</button>
</form>`,
      catatan: `\`ENT_QUOTES\` penting di sini. Tanpa mengamankan tanda kutip, isian \`"Ina"\` menutup atribut \`value\` di tengah jalan, dan penyerang bisa menambahkan atribut lain seperti \`onfocus\`.

Atribut \`aria-describedby\` membuat pembaca layar membacakan pesan galatnya saat kolom itu dipilih.`
    },
    {
      petunjuk: 'Lihat dua hal: tampilan di halaman, dan *View Source*-nya.',
      bahasa: 'php',
      kode: `<?php
$nama = '<script>alert("kena")</script>';
echo 'mentah    : <p>Halo, ', $nama, "</p>\\n";
echo 'diamankan : <p>Halo, ', htmlspecialchars($nama, ENT_QUOTES, 'UTF-8'), "</p>\\n";`,
      keluaran: `mentah    : <p>Halo, <script>alert("kena")</script></p>
diamankan : <p>Halo, &lt;script&gt;alert(&quot;kena&quot;)&lt;/script&gt;</p>`,
      catatan: `- **Mentah**: peramban menemukan tag skrip dan menjalankannya. Kotak peringatan muncul.
- **Diamankan**: peramban menampilkan tulisan \`<script>...\` apa adanya, karena \`&lt;\` berarti "gambar tanda kurung sudut", bukan "mulai tag".

Untuk bukti, muat halamannya dan pastikan **tidak ada** kotak peringatan. Lalu buka *View Source* dan cari \`&lt;script&gt;\`.

Amankan saat **mencetak**, bukan saat menyimpan. Data yang sama bisa keluar sebagai HTML, JSON, atau CSV, dan masing-masing butuh pengamanan yang berbeda.`
    },
    {
      petunjuk: 'Jawab POST langsung dengan halaman, lalu tekan F5 dan pilih "kirim ulang".',
      jawab: `Hasil yang kamu harapkan:

| Tindakan | Baris di tabel |
|---|---|
| kirim formulir | 1 |
| F5, lalu setuju mengirim ulang | **2** |
| F5 sekali lagi | **3** |

Periksa dengan \`SELECT COUNT(*) FROM pendaftar WHERE nim = 'A1B000000'\`.

Peramban memang bertanya dulu, tetapi pertanyaannya tentang "mengirim ulang data". Kebanyakan orang tidak tahu artinya "mendaftar dua kali".

Untuk pendaftaran, akibatnya data kembar. Untuk pembayaran, akibatnya tagihan kembar.`
    },
    {
      petunjuk: 'Tiga langkah: simpan pesannya ke sesi, alihkan dengan 303, lalu berhenti.',
      bahasa: 'php',
      kode: `<?php
session_start();
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $galat = validasi($_POST);
    if (!$galat) {
        simpan($_POST);
        $_SESSION['kilat'] = 'Pendaftaran berhasil.';
        header('Location: /pendaftaran', true, 303);
        exit;
    }
    http_response_code(422);
}
$kilat = $_SESSION['kilat'] ?? '';
unset($_SESSION['kilat']);`,
      belumDijalankan: true,
      catatan: `Ulangi percobaannya: setelah mengirim, F5 berapa kali pun, barisnya tetap **1**. Pesannya hanya muncul sekali.

PRG tidak menutup semuanya. Pengguna yang menekan tombol **Kirim** dua kali dengan cepat tetap mengirim dua POST. Untuk itu, pasang \`UNIQUE\` pada kolom NIM di basis data.`
    },
    {
      petunjuk: `\`header()\` hanya menambah satu baris kepala. Ia tidak menghentikan programnya.`,
      jawab: `Kode yang dicoba: \`header('Location: /tujuan', true, 303);\` lalu \`echo "bocoran setelah header";\` dan satu baris yang menulis ke berkas, tanpa \`exit\`.

| Di mana | Yang terjadi |
|---|---|
| Peladen | semua baris di bawahnya **tetap dijalankan**, dan berkasnya tertulis |
| Isi jawaban | kepala \`303 See Other\`, lalu badan berisi "bocoran setelah header" |
| Peramban | langsung pindah, sehingga bocorannya **tidak terlihat** |
| curl | bocorannya terbaca |

Inilah yang berbahaya. Contoh yang sering terjadi: \`if (!masuk()) header('Location: /login');\` tanpa \`exit\`, lalu halaman admin dicetak di bawahnya. Di peramban tampak aman. Dengan curl, seluruh halaman admin terbaca tanpa masuk.

Biasakan menulis \`header(...); exit;\` sebagai satu pasang.`
    },
    {
      petunjuk: `\`strlen\` menghitung byte. Berapa byte huruf é di UTF-8?`,
      bahasa: 'php',
      kode: `<?php
$nama = "Andé Siregar";
echo strlen($nama), ' byte, ', mb_strlen($nama), " karakter\\n";
echo bin2hex("é"), "\\n";
echo json_encode(substr($nama, 0, 4), JSON_INVALID_UTF8_SUBSTITUTE), ' ', json_encode(mb_substr($nama, 0, 4), JSON_UNESCAPED_UNICODE), "\\n";`,
      keluaran: `13 byte, 12 karakter
c3a9
"And\\ufffd" "Andé"`,
      catatan: `Huruf **é** memakai dua byte di UTF-8, jadi \`strlen\` memberi 13, sedangkan manusia menghitung 12.

Baris ketiga menunjukkan akibat yang lebih buruk. \`substr\` memotong di **tengah** huruf é, sehingga hasilnya rusak. \`\\ufffd\` adalah tanda "karakter ini tidak bisa dibaca".

Pakai \`mb_\` untuk apa pun yang dilihat pengguna. \`strlen\` tetap benar untuk hal yang memang diukur dalam byte, misalnya \`Content-Length\`.`
    },
    {
      petunjuk: `Kalau hasil \`strip_tags\` berbeda dari aslinya, berarti ada yang dibuang.`,
      bahasa: 'php',
      kode: `<?php
function berisiTag(string $nama): bool { return strip_tags($nama) !== $nama; }

foreach (['Rina Kartika', "O'Brien", '<b>Rina</b>', 'Rina <3 kopi', 'a < b'] as $n) {
    echo str_pad($n, 14), berisiTag($n) ? 'ditolak' : 'diterima', "   sisa: ", strip_tags($n), "\\n";
}`,
      keluaran: `Rina Kartika  diterima   sisa: Rina Kartika
O'Brien       diterima   sisa: O'Brien
<b>Rina</b>   ditolak   sisa: Rina
Rina <3 kopi  ditolak   sisa: Rina 
a < b         diterima   sisa: a < b`,
      catatan: `\`Rina <3 kopi\` ikut ditolak, padahal tidak berbahaya. \`strip_tags\` hanya menebak mana yang tampak seperti tag, dan tebakannya bisa keliru.

Aturan ini **tambahan** untuk kerapian data, bukan pengganti \`htmlspecialchars\`. Untuk nama, aturan yang lebih tepat adalah daftar putih: huruf, spasi, titik, tanda hubung, dan apostrof.`
    },
    {
      petunjuk: `Setiap \`if\` di fungsi itu punya padanan satu kata di CodeIgniter.`,
      bahasa: 'php',
      kode: `<?php
$aturan = [
    'nama'     => 'required|min_length[3]|max_length[50]',
    'email'    => 'required|valid_email',
    'nim'      => 'required|regex_match[/^A1B\\d{6}$/]',
    'angkatan' => 'required|integer|greater_than_equal_to[2019]|less_than_equal_to[2026]',
    'setuju'   => 'required|in_list[ya]',
];
$pesan = ['nim' => ['regex_match' => 'Format NIM: A1B diikuti 6 angka.']];

if (!$this->validate($aturan, $pesan)) {
    return redirect()->back()->withInput()->with('errors', $this->validator->getErrors());
}
$data = $this->validator->getValidated();`,
      belumDijalankan: true,
      catatan: `| | Fungsi sendiri | CodeIgniter |
|---|---|---|
| Pesan | tulisanmu | bawaan berbahasa Inggris, misalnya "The nama field is required." |
| Mengganti pesan | langsung | larik \`$pesan\`, atau berkas bahasa |
| Beberapa galat per kolom | yang pertama saja | yang pertama saja |

\`getValidated()\` hanya mengembalikan kolom yang punya aturan. Kolom tambahan yang diselipkan pengirim, misalnya \`peran=admin\`, tidak ikut.`
    }
  ]
});


TOPICS.push({
  id: 'pemweb-unggah',
  judul: 'Unggah Berkas yang Aman',
  kategori: 'pemrograman-web',
  tag: ['upload', 'multipart/form-data', '$_FILES', 'finfo', 'MIME', 'nama acak', 'batas ukuran'],
  ringkas: 'Nama berkas, ekstensi, dan jenis yang dikirim peramban ditulis oleh pengguna — satu-satunya yang bisa dipercaya adalah isi berkas yang benar-benar diterima.',

  fungsi: `**Menerima berkas dari pengguna — pas foto, dokumen tugas, bukti pembayaran — tanpa membuka jalan bagi berkas berbahaya atau berkas raksasa.**

Terpakai di:

- **Unggah pas foto dan dokumen** di formulir pendaftaran
- **Pengumpulan tugas** di aplikasi kuliah
- **Bukti pembayaran** di toko daring
- **Setiap fitur yang menyimpan berkas dari pengguna** ke peladen

Yang paling penting dipahami: **tiga hal yang dikirim bersama berkas bisa diisi apa saja oleh pengirimnya** — nama berkas, ekstensinya, dan jenis yang diakuinya. Program di topik ini mengirim berkas PHP bernama "pasfoto.jpg" yang mengaku image/jpeg. Hanya pemeriksaan **isi** berkas yang menolaknya.

Dan satu kebiasaan yang menutup sebagian besar celah sekaligus: **peladen yang memberi nama.** Berkas disimpan dengan nama acak buatan peladen dan ekstensi yang ditentukan dari isinya — nama kiriman tidak pernah dipakai untuk apa pun.`,

  feynman: {
    inti: `Unggah berkas seperti **menerima paket di pos satpam**. Label paket (nama file dan tipenya) ditulis oleh pengirim, jadi bisa dipalsukan. Satpam yang baik membuka dan memeriksa isinya, membatasi ukurannya, memberi nomor sendiri, lalu menyimpannya di gudang tempat barang apa pun tidak bisa "dinyalakan".

Paket juga harus ikut dibuang saat pemiliknya membatalkan pesanan. Kalau tidak, paket itu tetap bisa diambil siapa pun yang tahu nomor raknya.`,
    istilah: [
      { awam: 'label paket', teknis: 'nama file dan $_FILES["type"] dari klien' },
      { awam: 'membuka dan memeriksa isi', teknis: 'deteksi tipe dari isi (finfo, getimagesize)' },
      { awam: 'nomor dari satpam', teknis: 'nama file acak buatan server' },
      { awam: 'gudang yang tidak bisa menyala', teknis: 'folder tanpa eksekusi skrip' },
      { awam: 'batas ukuran', teknis: 'upload_max_filesize dan pemeriksaan di server' }
    ],
    uji: [
      'Kenapa ekstensi .jpg belum menjamin isinya gambar?',
      'Apa bahayanya menyimpan unggahan dengan nama aslinya di folder yang menjalankan PHP?',
      'Apa yang terjadi pada gambar sebuah post setelah post itu dihapus?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat formulir unggah, memeriksa kode galat unggahan, membatasi ukuran dari berkas yang diterima, menentukan jenis dari isi dengan finfo, dan menyimpan berkas dengan nama acak di luar folder publik.',
    alat: ['PHP 8 dengan ekstensi fileinfo (bawaan di Laragon)', 'Peladen bawaan PHP atau Laragon'],
    langkah: [
      { judul: 'Buat formulir yang benar',
        isi: `Formulir unggah wajib memakai \`method="post"\` dan \`enctype="multipart/form-data"\`. Tanpa enctype itu, peramban hanya mengirim nama berkasnya, bukan isinya, dan \`$_FILES\` kosong.` },
      { judul: 'Periksa kode galat lebih dulu',
        isi: `\`$_FILES['berkas']['error']\` harus \`UPLOAD_ERR_OK\`. Kode lain berarti unggahan gagal di tengah jalan — terlalu besar untuk batas php.ini, terputus, atau tidak ada berkas sama sekali. Jangan menyentuh berkasnya kalau kodenya bukan OK.` },
      { judul: 'Batasi ukuran dari berkas yang diterima',
        isi: `Ukur dengan \`filesize($_FILES['berkas']['tmp_name'])\`, bukan dari \`$_FILES['berkas']['size']\` atau kepala Content-Length yang dikirim klien. Setel juga \`upload_max_filesize\` dan \`post_max_size\` di php.ini sebagai pagar pertama.` },
      { judul: 'Tentukan jenis dari isi',
        isi: `\`(new finfo(FILEINFO_MIME_TYPE))->file($tmp)\` membaca beberapa byte awal berkas dan mengenali jenisnya dari penanda formatnya — seperti penanda PNG yang dibahas di topik Komputer Forensik.

Terima hanya jenis dalam daftar yang diizinkan. Abaikan \`$_FILES['berkas']['type']\` — itu tulisan klien.` },
      { judul: 'Buat nama sendiri',
        isi: `Nama baru: \`bin2hex(random_bytes(8))\` ditambah ekstensi yang ditentukan dari **jenis isi**, bukan dari nama kiriman. Simpan nama asli di basis data kalau perlu ditampilkan — setelah diamankan dengan htmlspecialchars.` },
      { judul: 'Simpan di luar folder publik',
        isi: `Pindahkan dengan \`move_uploaded_file\` ke folder yang tidak bisa diakses langsung lewat URL. Tampilkan berkasnya lewat skrip PHP yang memeriksa hak akses lalu mengirim isinya dengan Content-Type yang benar.

Kalau terpaksa di folder publik, pastikan peladen tidak pernah menjalankan skrip di folder itu.` }
    ],
    cek: [
      'Formulirmu memakai enctype multipart/form-data',
      'Ukuran diperiksa dari berkas yang diterima, dan jenis dari isinya dengan finfo',
      'Berkas disimpan dengan nama acak buatan peladen dan ekstensi dari jenis isi',
      'Berkas yang diunggah tidak bisa dijalankan sebagai skrip oleh peladen'
    ]
  },

  judulLogicSyntax: 'Bedah Kode — kenapa nama kiriman tidak pernah dipakai',

  konsep: `Topik form membahas validasi isian teks. Berkas butuh validasi yang lebih ketat, karena berkas yang salah bukan cuma data yang rusak — di peladen yang salah dikonfigurasi, berkas PHP yang berhasil diunggah bisa **dijalankan**.

**Apa yang dikirim peramban**

Formulir dengan \`enctype="multipart/form-data"\` mengirim badan yang dipotong-potong oleh sebuah **pembatas**. Untuk setiap berkas, ada tiga keterangan dan isinya:

| Bagian | Contoh | Siapa yang menulis |
|---|---|---|
| name (nama kolom) | berkas | formulir |
| filename | pasfoto.jpg | **pengirim** |
| Content-Type | image/jpeg | **pengirim** |
| isi | byte-byte berkas | **pengirim** |

PHP menaruh semuanya di \`$_FILES\`: filename di \`['name']\`, Content-Type di \`['type']\`, dan isinya di berkas sementara yang ditunjuk \`['tmp_name']\`.

Tiga dari empat baris itu ditulis pengirim. Peramban yang jujur mengisinya dengan benar. Tetapi program di topik ini membangun badan multipart sendiri dan mengirimnya lewat socket — dan bisa menulis apa saja.

**Lima kiriman**

| Kiriman | Isi sebenarnya | Hasil |
|---|---|---|
| pasfoto.png, mengaku image/png | PNG sungguhan | **201** disimpan |
| pasfoto.jpg, mengaku image/jpeg | kode PHP | **415** ditolak |
| tugas.php, mengaku application/x-php | PNG sungguhan | **201** disimpan sebagai .png |
| ../../index.png, mengaku image/png | PNG sungguhan | **201** disimpan |
| besar.png, mengaku image/png | 300 KB | **413** terlalu besar |

**Kiriman kedua** adalah alasan utama topik ini. Nama berakhiran .jpg, Content-Type image/jpeg — semua yang dilihat pemeriksaan sederhana mengatakan "gambar". Tetapi finfo membaca isinya dan mengenalinya sebagai **text/x-php**. Ditolak.

Peladen yang memeriksa ekstensi saja akan menyimpannya. Kalau folder simpanannya bisa diakses lewat URL, dan peladen dikonfigurasi menjalankan PHP berdasarkan isi atau nama tertentu, berkas itu bisa berubah menjadi skrip yang dijalankan.

**Kiriman ketiga** kebalikannya: gambar yang sah, dengan nama yang mencurigakan. Ia diterima — karena isinya memang PNG — tetapi disimpan sebagai **.png**, ekstensi dari isinya. Nama "tugas.php" tidak pernah menyentuh sistem berkas.

**Kiriman keempat** mencoba menaruh berkas di luar folder dengan \`../../\`. PHP sendiri sudah membuang bagian folder dari nama unggahan — \`$_FILES['berkas']['name']\` tinggal "index.png". Tetapi pertahanan yang sebenarnya adalah tidak memakai nama itu sama sekali.

**Kiriman kelima** ditolak 413 karena ukurannya diukur dari berkas yang diterima: 300 KB, batasnya 200 KB.

**Ukuran: pagar berlapis**

php.ini punya dua batas: \`upload_max_filesize\` untuk satu berkas dan \`post_max_size\` untuk seluruh permintaan. Berkas yang melampauinya ditolak sebelum kode PHP-mu berjalan — kode galat \`UPLOAD_ERR_INI_SIZE\`, atau untuk \`post_max_size\`, \`$_POST\` dan \`$_FILES\` kosong sama sekali.

Batas di kode — di sini 200 KB — adalah pagar kedua yang lebih ketat, sesuai kebutuhan fitur: pas foto tidak perlu 2 MB.

**Kenapa nama acak**

Nama yang dibuat peladen menutup beberapa masalah sekaligus:

- **Menimpa berkas lain**: dua pengguna mengunggah "foto.jpg" — nama acak tidak bertabrakan.
- **Menebak alamat berkas**: nama urut seperti foto_1, foto_2 bisa ditebak; 16 karakter heksadesimal acak tidak.
- **Karakter aneh di nama**: spasi, kutip, huruf non-Latin, atau nama sangat panjang — tidak pernah menjadi masalah.
- **Ekstensi berbahaya**: ekstensi ditentukan dari jenis isi, sehingga tidak pernah .php.`,

  logicSyntax: [
    {
      bahasa: 'php',
      kode: String.raw`const JENIS_BOLEH = ['image/png' => 'png', 'image/jpeg' => 'jpg'];

$f = $_FILES['berkas'] ?? null;
if (!$f || $f['error'] !== UPLOAD_ERR_OK) { http_response_code(400); exit; }

$ukuran = filesize($f['tmp_name']);                // dari berkas nyata
if ($ukuran > 200 * 1024) { http_response_code(413); exit; }

$jenis = (new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']);  // dari ISI
if (!isset(JENIS_BOLEH[$jenis])) { http_response_code(415); exit; }

$nama = bin2hex(random_bytes(8)) . '.' . JENIS_BOLEH[$jenis];     // buatan peladen
move_uploaded_file($f['tmp_name'], SIMPANAN . '/' . $nama);`,
      penjelasan: `Empat pemeriksaan berurutan, dan tidak satu pun yang memakai \`$f['name']\` atau \`$f['type']\` — dua nilai yang ditulis pengirim.

**Kode galat dulu.**

Unggahan bisa gagal sebelum kodemu berjalan: terlalu besar untuk php.ini, terputus di tengah, atau tidak ada berkas yang dipilih. Dalam semua kasus itu, \`tmp_name\` bisa kosong atau tidak berarti. Memeriksa \`error\` lebih dulu mencegah kode di bawahnya bekerja dengan berkas yang tidak ada.

**Ukuran dari berkas yang benar-benar ada.**

\`$f['size']\` dihitung PHP dari data yang diterima, jadi biasanya benar — tetapi \`filesize\` pada berkas sementara adalah ukuran yang pasti, tanpa perlu memikirkan dari mana angka itu datang. Yang **tidak** boleh dipakai adalah angka yang dikirim klien, seperti Content-Length, atau kolom tersembunyi MAX_FILE_SIZE di formulir — keduanya bisa diisi apa saja.

**Jenis dari isi: finfo.**

finfo membaca byte-byte awal berkas dan mencocokkannya dengan basis data penanda format. PNG selalu diawali delapan byte yang sama; JPEG diawali FF D8 FF; kode PHP diawali \`<?php\`. Itu penanda yang sama — *magic number* — yang dipakai topik carving di Komputer Forensik untuk mengenali berkas tanpa namanya.

Daftar yang diizinkan ditulis sebagai **daftar putih**: hanya PNG dan JPEG. Daftar hitam — "tolak PHP, EXE, dan JS" — selalu kelupaan satu jenis berbahaya.

**Batas finfo.**

finfo memeriksa awal berkas, bukan seluruh isinya. Berkas yang diawali penanda PNG sah lalu diikuti kode lain akan terbaca image/png. Karena itu pemeriksaan jenis bukan satu-satunya pagar: nama acak dengan ekstensi .png, dan folder simpanan yang tidak menjalankan skrip, memastikan berkas seperti itu tetap diperlakukan sebagai gambar — tidak pernah dijalankan. Untuk gambar, pagar tambahan yang kuat adalah membuat ulang gambarnya dengan GD, yang membuang apa pun yang bukan data gambar.

**Nama: sepenuhnya milik peladen.**

\`random_bytes(8)\` memberi 64 bit acak dari sumber acak yang aman secara kriptografis — 16 karakter heksadesimal. Ekstensinya diambil dari \`JENIS_BOLEH[$jenis]\`, yang hanya bisa bernilai png atau jpg.

**\`move_uploaded_file\`, bukan \`rename\`.**

\`move_uploaded_file\` memeriksa bahwa berkas sumbernya benar-benar hasil unggahan HTTP, bukan jalur lain yang disisipkan ke \`tmp_name\`. Ia adalah satu-satunya cara yang benar untuk memindahkan berkas unggahan.`
    },
    {
      bahasa: 'php',
      kode: String.raw`function unggah($nama, $jenis_klaim, $isi) {
    $batas = '----batas' . bin2hex(random_bytes(6));
    $badan = "--$batas\r\n"
        . "Content-Disposition: form-data; name=\"berkas\"; "
        . "filename=\"$nama\"\r\n"
        . "Content-Type: $jenis_klaim\r\n\r\n"
        . $isi . "\r\n--$batas--\r\n";
    // ... kirim sebagai POST dengan
    // Content-Type: multipart/form-data; boundary=$batas
}

unggah('pasfoto.jpg', 'image/jpeg', "<?php echo 'bukan foto'; ?>");
// 415: isi berkas terbaca text/x-php`,
      penjelasan: `Klien yang membangun badan multipart dengan tangan — untuk menunjukkan bahwa setiap bagian yang biasanya diisi peramban bisa diisi apa saja.

**Bentuk multipart.**

Badan dipotong oleh **pembatas** — teks acak yang tidak mungkin muncul di isi berkas. Setiap potongan diawali dua tanda hubung dan pembatasnya, lalu kepala potongan, baris kosong, dan isinya. Badan diakhiri pembatas dengan dua tanda hubung di belakangnya.

Pembatas yang sama diumumkan di kepala permintaan: \`Content-Type: multipart/form-data; boundary=...\`. Dari situ PHP tahu cara memotong badannya.

**Tiga kebohongan dalam satu permintaan.**

\`filename="pasfoto.jpg"\` — pengirim yang menulisnya. \`Content-Type: image/jpeg\` — pengirim yang menulisnya. Isinya kode PHP — dan itu yang sebenarnya.

Peramban biasa mengisi filename dari nama berkas di komputer pengguna, dan Content-Type dari ekstensinya. Tetapi tidak ada yang memaksa pengirim memakai peramban biasa. Program ini, curl, Postman, atau skrip dalam bahasa apa pun bisa mengirim apa saja.

**Kenapa ini diuji dengan kode, bukan dengan peramban.**

Menguji fitur unggah lewat formulir di peramban hanya menguji jalur yang jujur. Pengirim yang berniat buruk tidak memakai formulirmu. Uji keamanan unggahan harus mengirim permintaan yang dibuat dengan tangan — nama yang menyesatkan, jenis yang berbohong, isi yang tidak cocok — dan memastikan setiap kombinasinya ditangani benar.

**Satu catatan dari pengerjaan program ini.**

Versi pertama kiriman kedua berisi satu baris kode PHP yang meniru skrip berbahaya. Hasilnya bukan 415: finfo gagal membuka berkas sementaranya. Penyebab yang paling mungkin adalah antivirus Windows, yang mengenali pola itu dan menghapus berkasnya begitu ditulis. Isinya lalu diganti kode PHP yang tidak berbahaya — yang tetap memperlihatkan hal yang sama, tanpa memicu antivirus. Pelajarannya: di peladen sungguhan, antivirus bisa menjadi satu lapis pertahanan tambahan, tetapi kodemu tidak boleh bergantung padanya.`
    }
  ],

  kode: { php: String.raw`<?php
// ============================================
// Unggah berkas: jangan percaya nama, jenis, maupun ukuran kiriman
// ============================================
const SIMPANAN = __DIR__ . '/simpanan';      // DI LUAR folder publik
const BATAS = 200 * 1024;                   // 200 KB
const JENIS_BOLEH = ['image/png' => 'png', 'image/jpeg' => 'jpg'];

if (PHP_SAPI === 'cli-server') {
    header('Content-Type: text/plain; charset=utf-8');
    $f = $_FILES['berkas'] ?? null;
    if (!$f || $f['error'] !== UPLOAD_ERR_OK) {
        http_response_code(400);
        echo "tidak ada berkas yang sah (kode galat " . ($f['error'] ?? '-') . ")";
        return true;
    }
    // 1. ukuran: dari berkas yang benar-benar diterima, bukan dari klien
    $ukuran = filesize($f['tmp_name']);
    if ($ukuran > BATAS) {
        http_response_code(413);
        echo "terlalu besar: " . round($ukuran / 1024) . " KB, batas 200 KB";
        return true;
    }
    // 2. jenis: dari ISI berkas, bukan dari nama atau Content-Type kiriman
    $jenis = (new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']);
    if (!isset(JENIS_BOLEH[$jenis])) {
        http_response_code(415);
        echo "jenis ditolak: isi berkas terbaca $jenis "
           . "(nama '{$f['name']}', klien mengaku '{$f['type']}')";
        return true;
    }
    // 3. nama: dibuat peladen, ekstensi dari jenis isi
    $acak = bin2hex(random_bytes(8));
    $nama = $acak . '.' . JENIS_BOLEH[$jenis];
    move_uploaded_file($f['tmp_name'], SIMPANAN . '/' . $nama);
    http_response_code(201);
    echo "disimpan sebagai " . strlen($acak) . " karakter acak + ." . JENIS_BOLEH[$jenis]
       . " (nama kiriman '{$f['name']}' diabaikan)";
    return true;
}

// -------------------- klien --------------------
@mkdir(SIMPANAN);
const PORT = 8767;
$peladen = proc_open([PHP_BINARY, '-S', '127.0.0.1:' . PORT, __FILE__],
                     [1 => ['file', 'NUL', 'w'], 2 => ['file', 'NUL', 'w']], $pipa);
for ($i = 0; $i < 50; $i++) {
    $s = @fsockopen('127.0.0.1', PORT);
    if ($s) { fclose($s); break; }
    usleep(100000);
}

function unggah($nama, $jenis_klaim, $isi) {
    $batas = '----batas' . bin2hex(random_bytes(6));
    $badan = "--$batas\r\n"
        . "Content-Disposition: form-data; name=\"berkas\"; filename=\"$nama\"\r\n"
        . "Content-Type: $jenis_klaim\r\n\r\n" . $isi . "\r\n--$batas--\r\n";
    $teks = "POST /unggah HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n"
        . "Content-Type: multipart/form-data; boundary=$batas\r\n"
        . "Content-Length: " . strlen($badan) . "\r\n\r\n" . $badan;
    $s = fsockopen('127.0.0.1', PORT);
    fwrite($s, $teks);
    $jawab = stream_get_contents($s);
    fclose($s);
    [$kepala, $isi_jawab] = explode("\r\n\r\n", $jawab, 2);
    preg_match('/^HTTP\/1\.1 (\d+)/', $kepala, $st);
    echo "  kirim '$nama' (" . strlen($isi) . " byte, mengaku $jenis_klaim)\n";
    echo "    -> " . $st[1] . ": " . wordwrap($isi_jawab, 56, "\n       ", true) . "\n";
}

// gambar PNG kecil sungguhan, dibuat dengan GD
$g = imagecreatetruecolor(8, 8);
ob_start(); imagepng($g); $png = ob_get_clean();

echo "--- lima kiriman ---\n";
unggah('pasfoto.png', 'image/png', $png);
unggah('pasfoto.jpg', 'image/jpeg', "<?php echo 'bukan foto'; ?>");
unggah('tugas.php', 'application/x-php', $png);
unggah('../../index.png', 'image/png', $png);
unggah('besar.png', 'image/png', str_repeat("\x89", 300 * 1024));

proc_terminate($peladen);
$tersimpan = glob(SIMPANAN . '/*');
echo "\n  berkas di folder simpanan: " . count($tersimpan) . "\n";
foreach ($tersimpan as $b) unlink($b);
rmdir(SIMPANAN);
echo "\n  Nama berkas, Content-Type, dan ekstensi ditulis oleh KLIEN --\n";
echo "  siapa pun bisa mengisinya apa saja. Yang bisa dipercaya hanya\n";
echo "  isi berkas yang benar-benar diterima, diperiksa di peladen.\n";` },
  output: `--- lima kiriman ---
  kirim 'pasfoto.png' (90 byte, mengaku image/png)
    -> 201: disimpan sebagai 16 karakter acak + .png (nama kiriman
       'pasfoto.png' diabaikan)
  kirim 'pasfoto.jpg' (27 byte, mengaku image/jpeg)
    -> 415: jenis ditolak: isi berkas terbaca text/x-php (nama
       'pasfoto.jpg', klien mengaku 'image/jpeg')
  kirim 'tugas.php' (90 byte, mengaku application/x-php)
    -> 201: disimpan sebagai 16 karakter acak + .png (nama kiriman
       'tugas.php' diabaikan)
  kirim '../../index.png' (90 byte, mengaku image/png)
    -> 201: disimpan sebagai 16 karakter acak + .png (nama kiriman
       'index.png' diabaikan)
  kirim 'besar.png' (307200 byte, mengaku image/png)
    -> 413: terlalu besar: 300 KB, batas 200 KB

  berkas di folder simpanan: 3

  Nama berkas, Content-Type, dan ekstensi ditulis oleh KLIEN --
  siapa pun bisa mengisinya apa saja. Yang bisa dipercaya hanya
  isi berkas yang benar-benar diterima, diperiksa di peladen.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Menerima berkas b byte', waktu: 'O(b)', memori: 'ditulis ke berkas sementara, bukan ke memori' },
      { operasi: 'Mengukur dengan filesize', waktu: 'O(1)', memori: 'O(1)' },
      { operasi: 'Mengenali jenis dengan finfo', waktu: 'membaca awal berkas', memori: 'O(1)' },
      { operasi: 'Membuat ulang gambar dengan GD', waktu: 'O(piksel)', memori: 'seluruh gambar di memori' }
    ],
    intuisi: `Menerima berkas tidak bisa lebih murah dari O(b): setiap byte harus lewat jaringan dan ditulis ke diska. Karena itu batas ukuran penting bukan cuma untuk keamanan, tetapi juga untuk sumber daya: satu permintaan 2 GB yang diterima sampai habis sudah menghabiskan pita dan diska, bahkan kalau akhirnya ditolak.

Itulah alasan batas di php.ini adalah pagar pertama — ia menolak sebelum seluruh berkas diterima — dan batas di kode adalah pagar kedua yang lebih ketat.

Pemeriksaan jenis dengan finfo murah, karena cuma membaca awal berkas. Membuat ulang gambar dengan GD jauh lebih mahal — seluruh gambar diurai ke memori — tetapi memberi jaminan terkuat bahwa yang disimpan benar-benar gambar dan tidak ada yang lain.`
  },

  proyek: [
    {
      nama: 'LearnConnect, forum belajar informatika (proyek kelompok Pemrograman Web)',
      isi: `LearnConnect punya fitur unggah gambar opsional untuk post. Kodenya tersimpan di GitHub, bukan di folder kuliah, jadi catatan ini berupa daftar periksa untuk fitur itu, disusun dari arsitektur yang ditulis di slide (PHP prosedural, PDO, MySQL, session):

- **Tipe dicek dari isi**, dengan \`finfo_file\` atau \`getimagesize\`, bukan dari ekstensi atau \`$_FILES['type']\` yang dikirim browser.
- **Nama file dibuat server**, misalnya dari \`bin2hex(random_bytes(16))\` ditambah ekstensi hasil deteksi. Tabel posts cukup menyimpan nama itu.
- **Folder unggahan tidak boleh menjalankan PHP.** Kalau seseorang berhasil mengunggah \`gambar.php\` ke folder yang mengeksekusi skrip, berkas itu menjadi pintu belakang.
- **Ukuran dibatasi di server**, tidak hanya di form.
- **Gambar ikut dihapus saat post dihapus** oleh pemilik atau admin. Kalau tidak, gambarnya tetap bisa dibuka lewat URL langsung.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memeriksa jenis berkas dari ekstensi nama atau dari $_FILES type.',
      kenapa: 'Keduanya ditulis pengirim. Berkas PHP bernama pasfoto.jpg yang mengaku image/jpeg lolos kedua pemeriksaan itu.',
      benar: 'Tentukan jenis dari isi dengan finfo, dan terima hanya jenis dalam daftar putih.'
    },
    {
      salah: 'Menyimpan berkas dengan nama aslinya.',
      kenapa: 'Nama asli bisa menimpa berkas lain, bisa ditebak, bisa berisi karakter yang merusak jalur, dan bisa berakhiran ekstensi yang dijalankan peladen.',
      benar: 'Buat nama acak dengan random_bytes dan ekstensi dari jenis isi, dan simpan nama asli di basis data bila perlu.'
    },
    {
      salah: 'Menyimpan unggahan di folder yang bisa diakses dan dijalankan lewat URL.',
      kenapa: 'Kalau satu berkas berbahaya lolos pemeriksaan, peladen bisa menjalankannya saat alamatnya dibuka.',
      benar: 'Simpan di luar folder publik dan kirim isinya lewat skrip PHP, atau matikan eksekusi skrip di folder unggahan.'
    },
    {
      salah: 'Memakai daftar hitam jenis berkas yang dilarang.',
      kenapa: 'Selalu ada jenis berbahaya yang terlupa, seperti .phtml, .phar, atau .svg yang bisa memuat skrip.',
      benar: 'Pakai daftar putih jenis yang dibutuhkan fitur, dan tolak semua yang lain.'
    },
    {
      salah: 'Melupakan enctype multipart/form-data di formulir.',
      kenapa: 'Tanpa enctype itu, peramban hanya mengirim nama berkas sebagai teks biasa, dan $_FILES kosong.',
      benar: 'Selalu tulis method="post" dan enctype="multipart/form-data" pada formulir unggah.'
    },
    {
      salah: 'Tidak memeriksa kode galat unggahan sebelum memakai berkasnya.',
      kenapa: 'Unggahan yang gagal, misalnya terlalu besar untuk php.ini, tetap muncul di $_FILES dengan tmp_name kosong, sehingga kode di bawahnya bekerja dengan berkas yang tidak ada.',
      benar: 'Periksa bahwa error sama dengan UPLOAD_ERR_OK sebelum menyentuh berkasnya.'
    },
    {
      salah: 'Memindahkan berkas unggahan dengan rename atau copy.',
      kenapa: 'Kedua fungsi itu tidak memeriksa bahwa sumbernya benar-benar berkas hasil unggahan HTTP.',
      benar: 'Pakai move_uploaded_file.'
    }
  ],

  analogi: `Bayangkan kamu petugas **penitipan barang** di perpustakaan kampus.

**Label yang ditulis penitip.** Setiap orang menyerahkan tas dengan label yang mereka tulis sendiri: "isi: buku", "nama pemilik: Rina". Kamu tidak bisa memercayai label itu begitu saja. Seseorang bisa menulis "isi: buku" di tas yang isinya sesuatu yang dilarang masuk.

**Memeriksa isi, bukan label.** Petugas yang baik membuka tas dan melihat isinya. Kalau labelnya bilang buku tetapi isinya bukan, tas ditolak — apa pun yang tertulis di label.

**Nomor loker buatan petugas.** Petugas tidak menyimpan tas di loker yang dipilih penitip — "taruh di loker nomor 1, loker Pak Kepala". Petugas memberi nomor sendiri dari tumpukan kartu acak. Tidak ada yang bisa menimpa tas orang lain, dan tidak ada yang bisa menebak di loker mana tas tertentu berada.

**Ruang penitipan tertutup.** Tas disimpan di ruang di balik meja, bukan di rak terbuka di lobi. Kalau pun satu tas berbahaya lolos pemeriksaan, ia tidak bisa diambil atau dibuka sembarang orang yang lewat. Untuk mengambilnya, harus lewat petugas lagi — yang memeriksa kartu penitipan.

**Batas ukuran.** Tas sebesar lemari ditolak di pintu masuk, sebelum sempat dibawa ke meja. Itulah batas di php.ini — menolak sebelum semua data diterima. Lalu di meja, ada batas yang lebih ketat sesuai keperluan: "ruang ini untuk tas kecil saja".`,

  latihan: [
    'Buat formulir unggah pas foto dengan method dan enctype yang benar, lalu tampilkan isi $_FILES setelah mengunggah.',
    'Unggah berkas yang melebihi upload_max_filesize di php.ini-mu, lalu tampilkan kode galat yang diterima.',
    'Tulis pemeriksaan jenis dengan finfo, lalu uji dengan berkas teks yang diganti namanya menjadi .png.',
    'Kirim unggahan lewat curl dengan opsi -F dan nama berkas palsu, misalnya -F "berkas=@foto.png;filename=tugas.php".',
    'Buat skrip tampil.php yang mengirim gambar dari folder di luar folder publik dengan Content-Type yang benar.',
    'Ganti pemeriksaan finfo dengan membuat ulang gambar memakai GD (imagecreatefromstring lalu imagepng), dan jelaskan apa yang dibuang.',
    'Simpan nama asli berkas di basis data bersama nama acaknya, lalu tampilkan nama asli dengan aman di daftar unggahan.',
    'Jelaskan kenapa daftar putih lebih aman dari daftar hitam, dengan contoh ekstensi berbahaya yang mudah terlupa.',
    'Tambahkan batas banyaknya unggahan per pengguna per jam memakai sesi atau basis data.',
    'Periksa satu fitur unggah di projek kelompokmu terhadap enam langkah praktik di topik ini, dan catat yang belum dipenuhi.'
  ],
  kunci: [
    {
      petunjuk: `Dua atribut wajib di formulirnya. Tanpa salah satunya, \`$_FILES\` kosong.`,
      bahasa: 'html',
      kode: `<form action="/unggah.php" method="post" enctype="multipart/form-data">
  <label for="berkas">Pas foto (PNG atau JPG, paling besar 200 KB)</label>
  <input id="berkas" name="berkas" type="file" accept="image/png,image/jpeg" required>
  <button>Unggah</button>
</form>`,
      catatan: `Di \`unggah.php\`, tulis \`<pre><?php print_r($_FILES); ?></pre>\`. Isinya enam hal:

| Kunci | Isi |
|---|---|
| \`name\`, \`full_path\` | nama dari pengirim |
| \`type\` | jenis menurut pengirim |
| \`tmp_name\` | letak berkas sementara di server |
| \`error\` | 0 kalau berhasil |
| \`size\` | ukurannya dalam byte |

\`accept\` hanya menyaring kotak pemilihan berkas. Pengguna tetap bisa memilih "semua berkas", jadi pemeriksaannya harus diulang di server.

Berkas sementaranya dihapus otomatis begitu skripnya selesai. Kalau tidak dipindahkan, berkasnya hilang.`
    },
    {
      petunjuk: 'Kecilkan dulu batasnya supaya mudah dicoba. Kode galatnya 1.',
      jawab: `Jalankan peladen dengan batas kecil: \`php -d upload_max_filesize=2K -d post_max_size=8K -S 127.0.0.1:8099\`

| Kiriman | Yang diterima |
|---|---|
| 3 KB, di atas \`upload_max_filesize\` | \`error\` = **1** (\`UPLOAD_ERR_INI_SIZE\`), \`size\` = 0 |
| 9 KB, di atas \`post_max_size\` | \`$_FILES\` **kosong sama sekali** |

Kasus kedua sering membingungkan. Tidak ada kode galat, dan semua isian formulir lain ikut hilang, sehingga pengguna mendapat pesan "nama wajib diisi" padahal sudah diisi.

Cara mengenalinya: kalau metodenya POST, \`$_POST\` dan \`$_FILES\` kosong, tetapi \`CONTENT_LENGTH\` lebih dari 0, berarti kirimannya terlalu besar.`
    },
    {
      petunjuk: `\`finfo\` melihat isi berkasnya, jadi mengganti nama tidak menolong.`,
      bahasa: 'php',
      kode: `<?php
const BOLEH = ['image/png' => 'png', 'image/jpeg' => 'jpg'];

function ekstensiDari(string $jalur): ?string {
    return BOLEH[(new finfo(FILEINFO_MIME_TYPE))->file($jalur)] ?? null;
}

ob_start(); imagepng(imagecreatetruecolor(8, 8)); $png = ob_get_clean();
$uji = ['asli.png' => $png, 'teks.png' => "ini hanya teks\\n", 'skrip.png' => "<?php echo 'bukan foto';", 'foto.txt' => $png];
foreach ($uji as $nama => $isi) {
    $sementara = tempnam(sys_get_temp_dir(), 'uji');
    file_put_contents($sementara, $isi);
    $jenis = (new finfo(FILEINFO_MIME_TYPE))->file($sementara);
    echo str_pad($nama, 10), str_pad($jenis, 14), ekstensiDari($sementara) ? 'diterima sebagai .' . ekstensiDari($sementara) : 'ditolak', "\\n";
    unlink($sementara);
}`,
      keluaran: `asli.png  image/png     diterima sebagai .png
teks.png  text/plain    ditolak
skrip.png text/x-php    ditolak
foto.txt  image/png     diterima sebagai .png`,
      catatan: `\`teks.png\` ditolak karena isinya teks. \`foto.txt\` diterima, lalu disimpan sebagai \`.png\`, karena yang menentukan adalah isinya.

\`finfo\` hanya membaca penanda di awal berkas. Gambar PNG sungguhan yang diberi sisipan kode PHP di belakangnya tetap terbaca \`image/png\`. Karena itu nama dan foldernya juga harus aman.`
    },
    {
      petunjuk: `Setelah \`@\` nama berkas aslinya. Setelah \`;filename=\` nama yang diakui.`,
      jawab: `Perintahnya: \`curl -F "berkas=@foto.png;filename=tugas.php" http://localhost:8000/unggah.php\`

Hasil dua percobaan:

| Pilihan curl | \`name\` | \`type\` | Isi menurut finfo |
|---|---|---|---|
| \`;filename=tugas.php\` | tugas.php | image/png | image/png |
| \`;type=text/plain\` | foto.png | **text/plain** | image/png |

Nama dan jenisnya bisa ditulis sesuka hati oleh pengirim, dan PHP meneruskannya apa adanya. Yang tidak bisa dipalsukan hanya **isinya**.

Kalau servermu menyimpan dengan \`move_uploaded_file(..., 'unggahan/' . $_FILES['berkas']['name'])\`, sekarang ada berkas bernama \`tugas.php\` di foldermu.`
    },
    {
      petunjuk: 'Terima id, bukan nama berkas. Periksa polanya, periksa haknya, baru kirim isinya.',
      bahasa: 'php',
      kode: `<?php
// tampil.php?b=3f9a1c0d5e7b2a48.png
session_start();
$nama = $_GET['b'] ?? '';
if (!preg_match('/^[0-9a-f]{16}\\.(png|jpg)$/', $nama, $m)) { http_response_code(400); exit('nama tidak sah'); }

$jalur = __DIR__ . '/../simpanan/' . $nama;
if (!is_file($jalur) || !bolehMelihat($_SESSION['id'] ?? null, $nama)) { http_response_code(404); exit('tidak ditemukan'); }

header('Content-Type: ' . ['png' => 'image/png', 'jpg' => 'image/jpeg'][$m[1]]);
header('Content-Length: ' . filesize($jalur));
header('X-Content-Type-Options: nosniff');
readfile($jalur);`,
      belumDijalankan: true,
      catatan: `Pola di baris ketiga menutup \`../../.env\`. Nama yang tidak berbentuk 16 karakter heksadesimal tidak pernah sampai ke sistem berkas.

\`nosniff\` melarang peramban menebak jenisnya sendiri.

Jawaban untuk "tidak ada" dan "tidak berhak" sengaja dibuat sama, supaya orang tidak bisa memeriksa berkas mana saja yang ada.`
    },
    {
      petunjuk: 'Bandingkan isi berkas sebelum dan sesudah dibuat ulang. Cari kode yang disisipkan.',
      bahasa: 'php',
      kode: `<?php
ob_start(); imagepng(imagecreatetruecolor(8, 8)); $png = ob_get_clean();
$sisip = $png . "<?php echo 'sisipan'; ?>";

function buatUlang(string $isi): ?string {
    $g = @imagecreatefromstring($isi);
    if (!$g) return null;                                  // bukan gambar yang bisa dibaca
    ob_start();
    imagepng($g);
    return ob_get_clean();
}

$cek = fn($s) => str_contains($s, '<?php') ? 'berisi kode PHP' : 'bersih';
echo 'finfo menilai sisipan: ', (new finfo(FILEINFO_MIME_TYPE))->buffer($sisip), "\\n";
echo 'sebelum: ', $cek($sisip), "\\nsesudah: ", $cek(buatUlang($sisip)), "\\n";
echo 'berkas teks: ', var_export(buatUlang('ini teks'), true), "\\n";`,
      keluaran: `finfo menilai sisipan: image/png
sebelum: berisi kode PHP
sesudah: bersih
berkas teks: NULL`,
      catatan: `GD membaca **piksel-pikselnya**, lalu menulis berkas baru dari nol. Semua yang bukan piksel terbuang:

- kode yang disisipkan di belakang gambar
- keterangan EXIF, termasuk **koordinat GPS** tempat fotonya diambil

Yang ikut hilang juga: arah foto dari EXIF, sehingga foto dari HP bisa tampil miring, dan sedikit mutu untuk JPG.

Batasi ukuran pikselnya sebelum membaca. Gambar 20.000 × 20.000 yang berkasnya kecil bisa menghabiskan memori server.`
    },
    {
      petunjuk: 'Dua kolom nama: satu untuk sistem berkas, satu untuk dibaca orang.',
      bahasa: 'php',
      kode: `<?php
$db = new PDO('sqlite::memory:');
$db->exec('CREATE TABLE unggahan (id INTEGER PRIMARY KEY, nama_acak TEXT UNIQUE, nama_asli TEXT)');

function catat(PDO $db, string $namaKiriman, string $acak): void {
    $bersih = mb_substr(basename(str_replace('\\\\', '/', $namaKiriman)), 0, 100);
    $db->prepare('INSERT INTO unggahan (nama_acak, nama_asli) VALUES (?, ?)')->execute([$acak, $bersih]);
}

catat($db, 'pas foto.png', '3f9a1c0d5e7b2a48.png');
catat($db, '../../<img src=x onerror=alert(1)>.png', '91be07aa42cd6610.png');

foreach ($db->query('SELECT nama_acak, nama_asli FROM unggahan') as $b) {
    echo '<li><a href="tampil.php?b=', rawurlencode($b['nama_acak']), '">', htmlspecialchars($b['nama_asli'], ENT_QUOTES, 'UTF-8'), "</a></li>\\n";
}`,
      keluaran: `<li><a href="tampil.php?b=3f9a1c0d5e7b2a48.png">pas foto.png</a></li>
<li><a href="tampil.php?b=91be07aa42cd6610.png">&lt;img src=x onerror=alert(1)&gt;.png</a></li>`,
      catatan: `Di program sungguhan, \`$acak\` dibuat dengan \`bin2hex(random_bytes(8))\`. Di sini ditulis langsung supaya hasilnya tetap.

Nama asli tidak pernah menyentuh sistem berkas. Ia hanya teks, dan diperlakukan seperti isian lain: *prepared statement* saat menyimpan, \`htmlspecialchars\` saat mencetak.`
    },
    {
      petunjuk: 'Daftar hitam harus memikirkan semua yang buruk. Daftar putih cukup menyebut yang kamu butuhkan.',
      jawab: `**Daftar hitam** menolak yang dikenal berbahaya. Kalau satu saja terlupa, pertahanannya bocor. Di luar \`.php\`, masih ada:

- \`.phtml\`, \`.phar\`, \`.php5\`, \`.pht\`: bisa dijalankan sebagai PHP di sebagian pengaturan server
- \`.htaccess\`: bisa mengubah aturan Apache di folder itu
- \`.svg\`: gambar yang boleh berisi JavaScript
- \`.html\`: halaman palsu di domainmu
- \`.PHP\` atau \`foto.php.jpg\`: lolos dari pemeriksaan yang ceroboh

**Daftar putih** hanya menerima yang disebut, misalnya PNG dan JPG. Jenis yang belum kamu ketahui otomatis ditolak.

Perbedaannya terlihat saat kamu lupa. Lupa menulis satu jenis di daftar putih membuat pengguna mengeluh. Lupa menulis satu jenis di daftar hitam membuat servermu diambil alih.`
    },
    {
      petunjuk: 'Hitung unggahan dalam satu jam terakhir sebelum menerima yang baru.',
      bahasa: 'php',
      kode: `<?php
$db = new PDO('sqlite::memory:');
$db->exec('CREATE TABLE unggahan (id_pengguna INT, waktu INT)');

function boleh(PDO $db, int $pengguna, int $sekarang, int $batas = 3): bool {
    $q = $db->prepare('SELECT COUNT(*) FROM unggahan WHERE id_pengguna = ? AND waktu > ?');
    $q->execute([$pengguna, $sekarang - 3600]);
    if ($q->fetchColumn() >= $batas) return false;
    $db->prepare('INSERT INTO unggahan VALUES (?, ?)')->execute([$pengguna, $sekarang]);
    return true;
}

foreach ([0, 10, 20, 30, 59, 61, 65] as $menit) {
    echo 'menit ', str_pad($menit, 3), boleh($db, 7, 1_000_000 + $menit * 60) ? 'diterima' : 'ditolak (429)', "\\n";
}`,
      keluaran: `menit 0  diterima
menit 10 diterima
menit 20 diterima
menit 30 ditolak (429)
menit 59 ditolak (429)
menit 61 diterima
menit 65 ditolak (429)`,
      catatan: `Pada menit 61, unggahan pertama sudah lewat satu jam, jadi satu tempat kosong lagi. Pada menit 65, tempat itu sudah terpakai.

**Kenapa basis data, bukan sesi:** pengguna bisa menghapus cookie dan mendapat sesi baru dengan hitungan nol. Kalau dihitung menurut id pengguna, ia harus membuat akun baru.

Kirim kepala \`Retry-After\` bersama status 429 supaya klien tahu kapan boleh mencoba lagi.`
    },
    {
      petunjuk: 'Pakai enam langkah sebagai daftar periksa, lalu tulis bukti untuk setiap jawaban "ya".',
      jawab: `| Langkah | Dipenuhi? | Bukti di kode |
|---|---|---|
| Formulir memakai POST dan \`multipart/form-data\` | | |
| Kode galat diperiksa lebih dulu | | |
| Ukuran diukur dari berkas yang diterima | | |
| Jenis ditentukan dari isi, dengan \`finfo\` | | |
| Nama dibuat server, ekstensi dari jenis isi | | |
| Disimpan di luar folder publik | | |

Kolom "bukti" harus berisi nomor baris. Kalau tidak bisa menunjuk barisnya, jawabannya belum.

Yang paling sering belum dipenuhi: ekstensi diambil dari \`pathinfo($_FILES[...]['name'])\`, dan berkasnya disimpan di \`public/uploads\`.

Tambahan yang sering terlupa: apakah gambarnya ikut dihapus saat datanya dihapus?`
    }
  ]
});

TOPICS.push({
  id: 'pemweb-ajax',
  judul: 'fetch, JSON, CORS, WebSocket & Penyimpanan Peramban',
  kategori: 'pemrograman-web',
  tag: [
    'fetch',
    'AJAX',
    'JSON',
    'CORS',
    'localStorage',
    'sessionStorage',
    'cookie',
    'WebSocket',
    'SPA',
    'asinkron'
  ],
  ringkas: 'Mengambil data tanpa memuat ulang halaman, kenapa peramban kadang memblokirnya, dan di mana menyimpan data di sisi pengguna.',
  fungsi: `**Kamu menekan suka, angkanya berubah, dan halamannya tidak berkedip. Di baliknya ada satu permintaan kecil.**

Terpakai di:

- **Pencarian sambil mengetik** — hasil muncul tanpa pindah halaman
- **Peta dan linimasa** — data baru diambil saat digulir
- **Obrolan dan notifikasi** — WebSocket menjaga sambungan tetap terbuka
- **Aplikasi satu halaman (SPA)** — seluruh tampilannya dirakit dari data JSON`,
  feynman: {
    inti: `Dulu, setiap kali kamu ingin tambahan sambal di restoran, kamu harus keluar, masuk lagi, dan memesan ulang semuanya. Itu halaman web tanpa AJAX.

Sekarang kamu cukup memanggil pelayan: "tambah sambal". Mejamu tetap. Itu **fetch**.

Pelayan butuh waktu, jadi kamu tetap mengobrol sambil menunggu. Itu **asinkron**.

Kalau kamu menyuruh pelayan mengambil sesuatu dari restoran **sebelah**, ia bertanya dulu ke sana: "boleh tamu kami memakai ini?" Kalau tidak ada jawaban boleh, pesanannya tidak diserahkan kepadamu. Itu **CORS**.`,
    istilah: [
      {
        awam: 'memanggil pelayan tanpa keluar',
        teknis: 'AJAX, sekarang memakai fetch'
      },
      {
        awam: 'mengobrol sambil menunggu',
        teknis: 'asinkron (promise, async/await)'
      },
      {
        awam: 'restoran sebelah',
        teknis: 'asal (origin) lain'
      },
      {
        awam: 'izin dari restoran sebelah',
        teknis: 'header Access-Control-Allow-Origin'
      },
      {
        awam: 'telepon yang tidak ditutup',
        teknis: 'WebSocket'
      }
    ],
    uji: [
      'Kenapa fetch tidak melempar galat saat server menjawab 404?',
      'Siapa yang memblokir jawaban pada CORS, server atau peramban?',
      'Kenapa token login di localStorage berisiko?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa mengambil data dengan fetch, menangani kegagalannya, membaca pesan galat CORS, dan memilih tempat penyimpanan.',
    alat: [
      'Peramban dengan tab Network',
      'Node.js 18 ke atas, untuk menjalankan contohnya'
    ],
    langkah: [
      {
        judul: 'Kirim permintaannya',
        isi: '`await fetch(url)` menghasilkan objek jawaban.'
      },
      {
        judul: 'Periksa jawaban.ok',
        isi: 'Kode 404 dan 500 tetap dianggap berhasil sampai oleh fetch.'
      },
      {
        judul: 'Urai isinya',
        isi: '`await jawaban.json()`.'
      },
      {
        judul: 'Tampilkan dengan textContent',
        isi: 'Bukan innerHTML, supaya data tidak dijalankan sebagai kode.'
      },
      {
        judul: 'Tangani gagalnya',
        isi: 'Beri pesan yang jelas dan tombol coba lagi.'
      }
    ],
    cek: [
      'Kamu melihat permintaanmu di tab Network',
      'Kamu bisa menjelaskan pesan galat CORS dengan kalimatmu sendiri'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**fetch dan JSON**

fetch mengembalikan **janji** (*promise*). \`await\` menunggu tanpa membekukan halaman.

fetch hanya gagal kalau jaringannya bermasalah atau diblokir. Kode 404 dan 500 **tidak** dianggap gagal. Karena itu \`ok\` harus diperiksa sendiri.

**Asal dan CORS**

Asal adalah gabungan **skema, host, dan port**. \`http://localhost:3000\` dan \`http://localhost:8000\` adalah dua asal yang berbeda.

Peramban melarang skrip **membaca** jawaban dari asal lain, kecuali server itu mengizinkan lewat header:

\`Access-Control-Allow-Origin: http://localhost:3000\`

- Yang menegakkan aturan ini **peramban**. Postman dan curl tidak terpengaruh
- Untuk permintaan yang tidak sederhana, misalnya \`PUT\` atau berisi JSON, peramban mengirim **OPTIONS** dulu untuk bertanya. Namanya *preflight*
- Memperbaikinya di **server**, bukan di JavaScript

CORS bukan pelindung server. Permintaan sederhana tetap sampai dan bisa mengubah data. Untuk itu kamu butuh perlindungan **CSRF**.

**Tempat menyimpan di peramban**

| Tempat | Umur | Ikut terkirim ke server | Cocok untuk |
|---|---|---|---|
| Cookie | sampai kedaluwarsa | ya, otomatis | sesi login |
| localStorage | sampai dihapus | tidak | tema, draf |
| sessionStorage | sampai tab ditutup | tidak | isian bertahap |
| IndexedDB | sampai dihapus | tidak | data besar, luring |

localStorage bisa dibaca **semua** skrip di halaman itu. Kalau ada celah XSS, isinya ikut dicuri. Cookie dengan tanda \`HttpOnly\` tidak bisa dibaca JavaScript, jadi lebih aman untuk sesi.

**Menerima kabar dari server**

- **Polling**: bertanya berkala. Sederhana, tetapi boros
- **Server-Sent Events**: satu arah, dari server ke peramban
- **WebSocket**: dua arah, lewat satu sambungan yang tetap terbuka. Dimulai sebagai HTTP, lalu beralih dengan kode **101**

**SPA**

Server mengirim satu halaman HTML, lalu JavaScript mengurus sisanya. React, Vue, dan Angular dibuat untuk ini. Pindah halaman terasa cepat, tetapi muatan awalnya lebih besar, dan tombol kembali serta mesin pencari perlu diurus.`,
  logicSyntax: [
    {
      bahasa: 'js',
      kode: `async function ambil(jawaban) {
  if (!jawaban.ok) throw new Error("Server menjawab " + jawaban.status);
  return jawaban.json();
}

const berhasil = new Response('{"nama":"kopi"}', { status: 200 });
const hilang = new Response("{}", { status: 404 });

(async () => {
  console.log(await ambil(berhasil));
  try { await ambil(hilang); } catch (e) { console.log("Ditangkap:", e.message); }
})();`,
      penjelasan: `\`Response\` di sini dibuat sendiri supaya contohnya bisa dijalankan tanpa server. Di aplikasimu, objek itu datang dari \`await fetch(url)\`.

Tanpa baris pertama di fungsinya, jawaban 404 akan lolos dan program bekerja dengan data kosong.`
    },
    {
      bahasa: 'js',
      kode: `const simpan = { tema: "gelap", ukuran: 18, terakhir: new Date(0), hapus: undefined };
const teks = JSON.stringify(simpan);
console.log(teks);
const kembali = JSON.parse(teks);
console.log(typeof kembali.ukuran, typeof kembali.terakhir, "hapus" in kembali);`,
      penjelasan: `localStorage hanya menyimpan **teks**, jadi objek harus diubah ke JSON dulu.

Perhatikan yang berubah. Tanggal kembali sebagai teks, dan \`undefined\` hilang. Ubah tanggalnya sendiri dengan \`new Date(...)\` setelah dibaca.`
    }
  ],
  kode: {
    js: `const http = require("node:http");

const barang = [{ id: 1, nama: "kopi" }, { id: 2, nama: "teh" }];
const BOLEH = "http://toko.test";

const server = http.createServer((minta, jawab) => {
  if (minta.headers.origin === BOLEH) jawab.setHeader("Access-Control-Allow-Origin", BOLEH);
  jawab.setHeader("Vary", "Origin");
  if (minta.method === "OPTIONS") {
    jawab.setHeader("Access-Control-Allow-Methods", "GET, POST");
    jawab.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return jawab.writeHead(204).end();
  }
  jawab.setHeader("Content-Type", "application/json");
  const kode = minta.url === "/barang" ? 200 : 404;
  jawab.writeHead(kode).end(JSON.stringify(kode === 200 ? barang : { galat: "tidak ada" }));
});

// Meniru pemeriksaan yang dilakukan peramban
function bolehDibaca(asal, jawaban) {
  const izin = jawaban.headers.get("access-control-allow-origin");
  return izin === "*" || izin === asal;
}

server.listen(0, "127.0.0.1", async () => {
  const alamat = \`http://127.0.0.1:\${server.address().port}\`;

  for (const jalur of ["/barang", "/salah"]) {
    const j = await fetch(alamat + jalur);
    console.log(jalur, "->", j.status, "ok:", j.ok, JSON.stringify(await j.json()));
  }

  console.log("\\nSiapa yang boleh membaca jawabannya?");
  for (const asal of ["http://toko.test", "http://lain.test", "https://toko.test"]) {
    const j = await fetch(alamat + "/barang", { headers: { Origin: asal } });
    console.log(" ", asal.padEnd(18), "server menjawab", j.status, "| peramban:", bolehDibaca(asal, j) ? "diserahkan" : "diblokir (CORS)");
  }

  const pra = await fetch(alamat + "/barang", { method: "OPTIONS", headers: { Origin: BOLEH } });
  console.log("\\nPreflight:", pra.status, "| metode yang diizinkan:", pra.headers.get("access-control-allow-methods"));

  await Promise.all([1, 2, 3].map(() => fetch(alamat + "/barang")));
  console.log("Tiga permintaan sekaligus selesai dengan Promise.all");
  server.closeAllConnections();
  server.close();
});`
  },
  output: `/barang -> 200 ok: true [{"id":1,"nama":"kopi"},{"id":2,"nama":"teh"}]
/salah -> 404 ok: false {"galat":"tidak ada"}

Siapa yang boleh membaca jawabannya?
  http://toko.test   server menjawab 200 | peramban: diserahkan
  http://lain.test   server menjawab 200 | peramban: diblokir (CORS)
  https://toko.test  server menjawab 200 | peramban: diblokir (CORS)

Preflight: 204 | metode yang diizinkan: GET, POST
Tiga permintaan sekaligus selesai dengan Promise.all`,
  proyek: [
    {
      nama: 'Pencarian sambil mengetik (percobaan untuk catatan ini)',
      isi: `Fitur yang paling sering diminta di tugas web: hasil muncul saat pengguna mengetik. Tiga hal yang biasanya terlewat:

- **Tunda sebentar** sebelum mengirim, sekitar 300 ms, supaya tidak ada satu permintaan per huruf
- **Buang jawaban lama**. Jawaban untuk "ko" bisa datang setelah jawaban untuk "kopi". Pakai \`AbortController\` untuk membatalkannya
- **Tampilkan keadaan kosong**. "Tidak ada hasil untuk kopi" lebih baik daripada layar putih

Pada contoh kodenya, perhatikan asal \`http://lain.test\`. Server tetap menjawab 200. Yang menahan jawabannya adalah peramban.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memperbaiki galat CORS dengan `mode: "no-cors"`.',
      kenapa: 'Galatnya hilang, tetapi jawabannya menjadi buram dan tidak bisa dibaca.',
      benar: 'Tambahkan header izin di server, atau panggil lewat server sendiri.'
    },
    {
      salah: 'Memakai `await fetch(url)` tanpa memeriksa `ok`.',
      kenapa: 'Halaman galat 500 diperlakukan sebagai data yang sah.',
      benar: 'Periksa `ok` dulu, lalu urai isinya.'
    },
    {
      salah: 'Mengizinkan asal apa pun dengan memantulkan header Origin sambil mengizinkan kredensial.',
      kenapa: 'Situs mana pun bisa membaca data pengguna yang sedang login.',
      benar: 'Bandingkan dengan **daftar asal yang diizinkan**.'
    }
  ],
  analogi: `Jendela drive-thru.

**fetch** adalah memesan tanpa turun dari mobil. **JSON** adalah tulisan di kertas pesanan yang dipahami kedua pihak. **CORS** adalah petugas yang tidak menyerahkan pesanan ke mobil yang tidak ada di daftar, walaupun makanannya sudah dimasak. **WebSocket** adalah telepon yang dibiarkan tersambung, jadi dapur bisa berbicara lebih dulu.`,
  latihan: [
    'Tulis fungsi yang mengambil daftar mahasiswa dari `/api/mahasiswa` dan menampilkan pesan kalau gagal.',
    'Halaman di `http://localhost:5500` memanggil `http://localhost:8000/api`. Kenapa diblokir, dan di mana memperbaikinya?',
    'Pilih cookie, localStorage, atau sessionStorage untuk: sesi login, pilihan tema, dan isian formulir tiga langkah.',
    'Kenapa menampilkan data dari server dengan `innerHTML` berbahaya?',
    'Pilih polling, Server-Sent Events, atau WebSocket untuk: obrolan, skor pertandingan, dan status pesanan yang berubah tiap beberapa menit.'
  ],
  kunci: [
    {
      petunjuk: `Dua macam kegagalan: jaringannya putus, atau server menjawab 404 dan 500. \`fetch\` hanya menganggap yang pertama sebagai galat.`,
      bahasa: 'js',
      kode: `const http = require("node:http");

async function ambilMahasiswa(alamat) {
  try {
    const j = await fetch(alamat);
    if (!j.ok) return \`Gagal: server menjawab \${j.status}\`;
    const data = await j.json();
    return data.length ? data.map((m) => m.nama).join(", ") : "Belum ada mahasiswa.";
  } catch {
    return "Gagal: tidak bisa menghubungi server.";
  }
}

const server = http.createServer((q, r) => {
  r.writeHead(q.url === "/api/mahasiswa" ? 200 : 500, { "Content-Type": "application/json" });
  r.end(JSON.stringify([{ nama: "Rina" }, { nama: "Dodi" }]));
}).listen(0, "127.0.0.1", async () => {
  const asal = \`http://127.0.0.1:\${server.address().port}\`;
  console.log(await ambilMahasiswa(asal + "/api/mahasiswa"));
  console.log(await ambilMahasiswa(asal + "/api/rusak"));
  server.closeAllConnections();
  await new Promise((s) => server.close(s));
  console.log(await ambilMahasiswa(asal + "/api/mahasiswa"));
});`,
      keluaran: `Rina, Dodi
Gagal: server menjawab 500
Gagal: tidak bisa menghubungi server.`,
      catatan: `Tanpa pemeriksaan \`j.ok\`, panggilan kedua akan menampilkan data dari jawaban 500 seolah-olah berhasil.

Di halaman, tampilkan hasilnya dengan \`textContent\`, dan beri tulisan "Memuat..." sebelum panggilannya dimulai.`
    },
    {
      petunjuk: 'Asal terdiri dari skema, host, dan port. Bagian mana yang berbeda?',
      jawab: `**Portnya berbeda**: 5500 dan 8000. Untuk peramban, itu dua asal yang berlainan, jadi jawabannya tidak boleh dibaca oleh skrip.

**Memperbaikinya di server** \`localhost:8000\`, dengan menambahkan kepala:

\`Access-Control-Allow-Origin: http://localhost:5500\`

Kalau permintaannya berisi JSON, server juga harus menjawab **OPTIONS** dengan \`Access-Control-Allow-Methods\` dan \`Access-Control-Allow-Headers: Content-Type\`.

Tidak ada perbaikan di JavaScript, karena aturan ini memang dibuat supaya halaman tidak bisa mengizinkan dirinya sendiri. Pilihan \`mode: "no-cors"\` hanya menyembunyikan galatnya. Jawabannya tetap tidak bisa dibaca.

Jangan menulis \`*\` untuk API yang memakai cookie. Peramban akan menolaknya, dan memang seharusnya begitu.`
    },
    {
      petunjuk: 'Tanyakan: apakah server perlu tahu, dan sampai kapan data itu berguna?',
      jawab: `| Data | Pilihan | Alasan |
|---|---|---|
| Sesi login | **cookie** dengan \`HttpOnly\`, \`Secure\`, \`SameSite\` | server membutuhkannya di setiap permintaan, dan JavaScript tidak boleh membacanya |
| Pilihan tema | **localStorage** | harus tetap ada besok, dan server tidak perlu tahu |
| Isian tiga langkah | **sessionStorage** | hanya berguna selama tab ini terbuka |

Untuk isian formulir, sessionStorage juga mencegah data tertinggal di komputer umum setelah tabnya ditutup. Dua tab pun tidak saling menimpa.

Jangan menaruh token login di localStorage. Satu celah XSS sudah cukup untuk mencurinya.`
    },
    {
      petunjuk: 'Data itu ditulis oleh siapa? Lalu apa yang dilakukan peramban dengan tag di dalamnya?',
      jawab: `\`innerHTML\` membaca teksnya sebagai **HTML**. Kalau seseorang mendaftar dengan nama \`<img src=x onerror="kirimCookie()">\`, kodenya berjalan di peramban semua orang yang membuka daftar itu. Ini **XSS tersimpan**.

"Datanya dari server sendiri" bukan jaminan, karena server mendapatkannya dari pengguna.

**Yang aman:** \`li.textContent = m.nama;\`

\`textContent\` selalu menampilkan tulisannya apa adanya.

Catatan kecil: tag \`<script>\` yang dimasukkan lewat \`innerHTML\` memang tidak dijalankan. Banyak orang mencobanya, melihat tidak terjadi apa-apa, lalu menyimpulkan aman. Atribut seperti \`onerror\` tetap berjalan.

Kalau memang butuh HTML dari pengguna, misalnya tulisan bercetak tebal, bersihkan dulu dengan pustaka seperti DOMPurify.`
    },
    {
      petunjuk: 'Siapa yang berbicara: satu arah atau dua arah? Seberapa sering?',
      jawab: `| Kebutuhan | Pilihan | Alasan |
|---|---|---|
| Obrolan | **WebSocket** | kedua pihak mengirim, dan harus seketika |
| Skor pertandingan | **Server-Sent Events** | hanya server yang mengirim |
| Status pesanan | **polling** tiap 1 atau 2 menit | jarang berubah, dan paling sederhana |

Hitungan untuk status pesanan: 200 pengguna yang bertanya tiap menit hanya menghasilkan sekitar 3 permintaan per detik. Tidak perlu menjaga 200 sambungan tetap terbuka.

Server-Sent Events punya kelebihan yang sering dilupakan: peramban **menyambung ulang sendiri** kalau terputus. Pada WebSocket, bagian itu harus kamu tulis.

Aturan praktisnya: mulai dari yang paling sederhana, lalu naik kalau memang terasa lambat.`
    }
  ]
});
