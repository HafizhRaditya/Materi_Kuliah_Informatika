/* ============================================================
   basis-data.js — materi mata kuliah Basis Data (Semester 1)

   Disusun dari berkas kuliah sendiri:
   - Praktikum Basis Data, Pertemuan 1-9 (tes awal & tes akhir).
     Ini sumber terkuat, karena menunjukkan apa yang benar-benar
     dikerjakan di lab: MySQL/MariaDB lewat XAMPP.
   - "Rangkuman Basis Data.docx" — dasar topik Normalisasi.
   - Slide Silberschatz, Database System Concepts 6e (ch1-24),
     dipakai untuk memastikan istilah dan urutannya baku.

   Catatan penulisan:
   - Topik di sini memakai `judulLogicSyntax` menjadi "Bedah Kueri",
     karena yang dibedah perintah SQL, bukan syntax prosedural.
   - Semua contoh diuji dengan pola MySQL/MariaDB, sesuai praktikum.
   - JANGAN memakai backtick untuk nama tabel/kolom di blok kode.
     MySQL memang mengizinkannya, tetapi backtick akan menutup
     String.raw lebih awal dan merusak berkas ini.

   Ditambahkan 27 Des 2026 untuk menutup celah silabus, dari buku ajar
   dan standar yang umum dipakai; kodenya dijalankan sungguhan:
     - basdat-subquery
     - basdat-indeks-transaksi
   ============================================================ */

TOPICS.push({
  id: 'basdat-pengantar',
  judul: 'Pengantar Basis Data & DBMS',
  kategori: 'basis-data',
  tag: ['basis data', 'database', 'DBMS', 'MySQL', 'redundansi'],
  ringkas: 'Kenapa data tidak cukup disimpan di berkas biasa, dan apa sebenarnya tugas sebuah DBMS.',

  fungsi: `**Memutuskan kapan sebuah aplikasi butuh basis data, dan kenapa berkas biasa tidak cukup.**

Banyak tugas mahasiswa dimulai dengan menyimpan data ke berkas teks, lalu berhenti bekerja begitu datanya bertambah atau dipakai dua orang sekaligus.

DBMS menyelesaikan hal-hal yang sangat sulit dibuat sendiri:

- **Banyak pengguna sekaligus** tanpa saling merusak data
- **Pemulihan setelah mati listrik** — transaksi yang belum selesai dibatalkan utuh
- **Pencarian cepat** lewat indeks, tanpa membaca seluruh berkas
- **Aturan yang dijaga basis data**, bukan diandalkan pada kode aplikasi
- **Hak akses** per pengguna dan per tabel

Terpakai di hampir semua mata kuliah setelahnya: Pemrograman Web, Sistem Informasi, Data Mining, dan tugas akhir.

Yang perlu disadari sejak awal: **memakai DBMS tidak otomatis membuat datamu baik.** Rancangan yang buruk tetap buruk — hanya saja sekarang berjalan lebih cepat.`,

  feynman: {
    inti: `Bayangkan gudang arsip dengan **seorang petugas**. Kamu tidak masuk dan mengobrak-abrik rak sendiri. Kamu meminta lewat loket: "Tolong ambilkan nota bulan September." Petugas tahu letaknya, memastikan kamu boleh melihatnya, dan mencegah dua orang mengubah nota yang sama bersamaan.

Raknya adalah **basis data**, petugasnya adalah **DBMS**, dan bahasa di loketnya adalah **SQL**. Menyimpan data di berkas biasa berarti gudang tanpa petugas: cepat dimulai, tetapi tidak ada yang mencegah data ganda, salah jenis, atau tertimpa.`,
    istilah: [
      { awam: 'gudang arsip', teknis: 'basis data' },
      { awam: 'petugas gudang', teknis: 'DBMS (MySQL, MariaDB, PostgreSQL)' },
      { awam: 'bahasa di loket', teknis: 'SQL' },
      { awam: 'satu lemari untuk satu jenis arsip', teknis: 'tabel' },
      { awam: 'aturan yang dijaga petugas', teknis: 'integritas data (constraint)' }
    ],
    uji: [
      'Apa beda basis data dan DBMS?',
      'Apa yang dilakukan DBMS tetapi tidak dilakukan berkas teks biasa?',
      'Kenapa DBMS tidak bisa mencegah semua kesalahan data?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya satu DBMS terpasang dan berjalan, satu basis data kosong siap pakai, dan sudah membandingkan sendiri dengan penyimpanan berkas biasa.`,
    alat: [
      'MySQL atau MariaDB (lewat XAMPP/Laragon), PostgreSQL, atau SQLite',
      'Klien: DBeaver, phpMyAdmin, atau terminal',
      'Python 3 untuk perbandingan'
    ],
    langkah: [
      { judul: 'Pasang satu DBMS dan pastikan ia menyala',
        isi: `Pilihan paling ringan untuk belajar adalah **SQLite** — tidak perlu dipasang sama sekali, sudah ada di Python lewat \`import sqlite3\`.

Untuk pengalaman yang lebih dekat dunia kerja, pasang **MySQL** lewat XAMPP atau Laragon.

Buktikan ia menyala dengan menyambung dari terminal: \`mysql -u root -p\` lalu ketik \`SELECT VERSION();\`` },
      { judul: 'Buat basis data pertamamu',
        isi: `- \`CREATE DATABASE kampus;\`
- \`USE kampus;\` (MySQL) atau \`\\c kampus\` (PostgreSQL)
- \`SHOW DATABASES;\` untuk memastikannya ada

Beri nama yang menyebut isinya, huruf kecil semua, tanpa spasi. Nama basis data akan muncul di banyak tempat dan sulit diubah nanti.` },
      { judul: 'Rasakan sendiri masalah berkas biasa',
        isi: `Buat berkas CSV berisi 200.000 baris data mahasiswa dengan Python. Lalu cari satu NIM tertentu dengan membaca berkasnya dari awal, dan ukur waktunya.

Sekarang masukkan data yang sama ke tabel basis data, beri indeks pada kolom NIM, dan cari hal yang sama.

Selisihnya akan sangat besar — dan itu jawaban paling meyakinkan atas pertanyaan "kenapa tidak pakai berkas saja".` },
      { judul: 'Coba dua penulis sekaligus',
        isi: `Buka dua terminal, sambungkan keduanya ke basis data yang sama, lalu jalankan \`UPDATE\` pada baris yang sama dari keduanya.

DBMS akan mengurusnya — yang satu menunggu yang lain selesai.

Coba hal yang sama dengan dua program yang menulis ke satu berkas CSV. Hasilnya kacau, dan tidak ada yang memberitahumu.` },
      { judul: 'Kenali tiga tingkat abstraksi',
        isi: `- **Fisik** — bagaimana data benar-benar disimpan di disk. Kamu hampir tidak pernah menyentuhnya.
- **Logis** — tabel, kolom, dan hubungannya. Di sinilah kamu bekerja.
- **View** — apa yang dilihat pengguna tertentu, bisa sebagian saja.

Gunanya: mengubah tingkat fisik, misalnya menambah indeks, **tidak mengubah** kueri yang sudah ada.` },
      { judul: 'Catat pilihanmu dan alasannya',
        isi: `Tulis di catatan proyekmu: DBMS apa yang dipakai, versinya berapa, dan kenapa dipilih.

Ini terdengar berlebihan sekarang, tetapi enam bulan lagi ketika kodemu tidak jalan di komputer lain, catatan ini yang menyelamatkanmu.` }
    ],
    cek: [
      'Perintah SELECT VERSION() mengembalikan nomor versi, artinya sambunganmu berhasil',
      'Pencarian di tabel berindeks terbukti jauh lebih cepat daripada membaca CSV 200.000 baris',
      'Dua sambungan yang menulis bersamaan tidak merusak data'
    ]
  },
  judulLogicSyntax: 'Bedah Kueri — kenapa ditulis begitu',

  konsep: `
**Basis data** adalah kumpulan data yang disusun secara terorganisir sehingga mudah diakses, dikelola, dan diperbarui. **DBMS** (*Database Management System*) adalah perangkat lunak yang mengurus basis data itu — MySQL, PostgreSQL, Oracle, SQL Server.

Dua istilah ini sering tertukar. Bedanya sederhana:

- **Basis data** = datanya. Kumpulan tabel berisi mahasiswa, mata kuliah, nilai.
- **DBMS** = programnya. Yang kamu jalankan, yang menerima perintah SQL, yang menyimpan ke disk.

Analoginya, basis data itu isi lemari arsip, DBMS itu petugas arsipnya.

**Kenapa tidak pakai Excel atau berkas teks saja?**

Pertanyaan ini penting, karena jawabannya menjelaskan seluruh mata kuliah ini. Bayangkan data penjualan disimpan di satu berkas seperti ini:

- Setiap baris memuat nama pelanggan, alamat, barang yang dibeli, dan harganya.
- Pelanggan yang belanja sepuluh kali, namanya tertulis sepuluh kali.

Muncul empat masalah yang punya nama resmi:

- **Redundansi data** — data yang sama ditulis berulang-ulang, memboroskan ruang.
- **Inkonsistensi data** — pelanggan pindah alamat, dan kamu hanya sempat memperbarui tujuh dari sepuluh baris. Sekarang basis datamu memuat dua kebenaran yang berbeda, dan tidak ada cara tahu mana yang betul.
- **Anomali penyisipan** — kamu tidak bisa mencatat pelanggan baru sebelum ia membeli sesuatu, karena satu baris wajib berisi transaksi.
- **Anomali penghapusan** — menghapus satu-satunya transaksi seorang pelanggan akan ikut menghapus identitasnya.

DBMS lahir untuk menyelesaikan persoalan itu. Selain menyimpan, ia menjamin **integritas** (data tetap masuk akal), **keamanan** (siapa boleh melihat apa), **akses bersamaan** (banyak orang menulis serentak tanpa saling merusak), dan **pemulihan** (listrik mati di tengah transaksi, data tetap utuh).

**Jenis basis data**

- **Relasional** — data disimpan sebagai tabel yang saling terhubung lewat kunci. Bahasanya SQL. Contoh: MySQL, PostgreSQL, Oracle. Ini yang dipelajari di mata kuliah ini.
- **Non-relasional (NoSQL)** — data disimpan sebagai dokumen, pasangan kunci-nilai, atau graf. Contoh: MongoDB (dokumen), Redis (kunci-nilai), Neo4j (graf).

Di praktikum, DBMS yang dipakai adalah **MariaDB** yang ikut terpasang bersama **XAMPP**. MariaDB adalah percabangan dari MySQL dan perintahnya nyaris sama persis, sehingga sering disebut MySQL saja.
`,

  logicSyntax: [
    {
      bahasa: 'sql',
      kode: 'mysql -u root -p',
      penjelasan: `
Ini bukan perintah SQL, melainkan perintah **shell** untuk masuk ke DBMS. Dibedah per bagian:

- **\`mysql\`** — nama program klien. Ia hanya mengirim perintahmu ke server dan menampilkan balasannya. Server yang sesungguhnya bernama \`mysqld\` (huruf **d** berarti *daemon*, program yang berjalan diam-diam di latar belakang). Kalau XAMPP belum kamu nyalakan, server ini belum hidup dan klien akan menolak dengan pesan *"Can't connect to MySQL server"*.
- **\`-u root\`** — masuk sebagai pengguna \`root\`, yaitu pengguna dengan hak penuh. Perhatikan bahwa ini **root milik MySQL**, bukan administrator Windows. Keduanya tidak berhubungan sama sekali.
- **\`-p\`** — minta kata sandi. Sengaja dibiarkan kosong tanpa menuliskan sandinya, supaya sandi tidak tersimpan di riwayat perintah. MySQL akan menanyakannya setelah Enter ditekan.

Pada XAMPP bawaan, sandi \`root\` **kosong** — cukup tekan Enter saat ditanya. Ini praktis untuk belajar tetapi berbahaya untuk server sungguhan.

Setelah berhasil, prompt-nya berubah menjadi \`MariaDB [(none)]>\`. Tulisan **\`(none)\`** artinya kamu belum memilih basis data mana pun. Bagian itu akan berganti menjadi nama basis data setelah kamu menjalankan \`USE\`.
`
    },
    {
      bahasa: 'sql',
      kode: 'CREATE DATABASE Haikal_A1B024001;\nUSE Haikal_A1B024001;\nSHOW DATABASES;\nDROP DATABASE Haikal_A1B024001;',
      penjelasan: `
Empat perintah pengurus basis data, sebelum menyentuh tabel sama sekali.

**\`CREATE DATABASE\`** membuat wadah kosong. Belum ada tabel di dalamnya — ini seperti membuat folder baru, bukan berkas.

**\`USE\`** memilih basis data yang aktif. Ini yang paling sering terlupa. Tanpa \`USE\`, perintah \`CREATE TABLE\` akan ditolak dengan *"No database selected"*, karena MySQL tidak tahu tabel itu harus ditaruh di mana. Perhatikan bahwa \`USE\` adalah satu-satunya perintah di sini yang **tidak wajib diakhiri titik koma** di klien MySQL, meski menuliskannya tetap aman.

Kesalahan yang lazim: menulis \`USE DATABASE nama;\`. Kata \`DATABASE\` tidak boleh ada di situ, dan MySQL akan mengira \`database\` adalah nama basis datanya, lalu mengeluh *"Unknown database 'database'"*.

**\`SHOW DATABASES;\`** menampilkan semua basis data di server. Kamu akan melihat beberapa nama bawaan yang **jangan disentuh**: \`mysql\` (menyimpan daftar pengguna dan hak akses), \`information_schema\` (katalog berisi keterangan tentang seluruh tabel), \`performance_schema\`, dan \`phpmyadmin\`.

**\`DROP DATABASE\`** menghapus basis data **beserta seluruh tabel dan isinya**, tanpa konfirmasi dan tanpa tong sampah. Tidak ada tombol urung. Perintah ini yang paling sering menimbulkan penyesalan.

Soal titik koma: ia menandai **akhir perintah**, bukan akhir baris. Kalau kamu menekan Enter sebelum menulis titik koma, MySQL menampilkan prompt lanjutan \`->\` dan menunggu. Itu bukan error — ia hanya belum menganggap perintahmu selesai. Ketik titik koma lalu Enter untuk menutupnya.
`
    }
  ],

  kode: {
    sql: String.raw`-- ============================================
-- Sesi pertama: dari nol sampai punya basis data
-- ============================================

-- 1. Lihat dulu apa yang sudah ada di server
SHOW DATABASES;

-- 2. Buat basis data baru
CREATE DATABASE Haikal_A1B024001;

-- Lebih aman: hanya buat kalau belum ada,
-- supaya tidak error saat skrip dijalankan dua kali
CREATE DATABASE IF NOT EXISTS Haikal_A1B024001;

-- 3. Pilih basis data yang mau dipakai
--    Tanpa baris ini, CREATE TABLE akan ditolak
USE Haikal_A1B024001;

-- 4. Pastikan sedang berada di basis data yang benar
SELECT DATABASE();

-- 5. Lihat tabel di dalamnya (masih kosong)
SHOW TABLES;

-- 6. Menghapus basis data -- HATI-HATI, tidak bisa dibatalkan
DROP DATABASE Haikal_A1B024001;`
  },

  output: `MariaDB [(none)]> CREATE DATABASE Haikal_A1B024001;
Query OK, 1 row affected (0.001 sec)

MariaDB [(none)]> USE Haikal_A1B024001;
Database changed

MariaDB [Haikal_A1B024001]> SELECT DATABASE();
+------------------+
| DATABASE()       |
+------------------+
| haikal_a1b024001 |
+------------------+
1 row in set (0.000 sec)

MariaDB [Haikal_A1B024001]> SHOW TABLES;
Empty set (0.000 sec)`,

  proyek: [
    {
      nama: 'Petugas yang menolak dan petugas yang diam (Praktikum Basis Data)',
      isi: `Riwayat perintahku di MariaDB memperlihatkan petugas itu bekerja. Saat aku mengetik \`use database Penjualan_Barang;\`, jawabannya \`Unknown database 'database'\`, karena kata setelah \`use\` dianggap nama. Saat jumlah nilai tidak sama dengan jumlah kolom, datanya ditolak utuh dan tidak masuk separuh.

Tetapi DBMS hanya menjaga aturan yang **diberitahukan** kepadanya. Di basis data latihan yang sama, ada nomor pesanan yang salah ketik: 2005, padahal seharusnya 20005. MariaDB menerimanya tanpa protes, karena 2005 adalah bilangan yang sah. Akibatnya baru terasa beberapa minggu kemudian, dan ceritanya ada di topik JOIN.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menjalankan CREATE TABLE langsung setelah masuk, tanpa USE lebih dulu.',
      kenapa: 'MySQL menolak dengan "ERROR 1046 (3D000): No database selected". Pesannya membingungkan pemula karena perintah CREATE TABLE-nya sendiri sudah benar — yang kurang justru langkah sebelumnya. Prompt yang masih menunjukkan [(none)] adalah petunjuk paling jelas.',
      benar: 'Jalankan USE nama_database; lebih dulu. Perhatikan prompt berubah dari [(none)] menjadi [nama_database], baru lanjut membuat tabel.'
    },
    {
      salah: 'Menulis USE DATABASE Penjualan_Barang;',
      kenapa: 'Kata DATABASE tidak termasuk sintaks USE. MySQL membacanya sebagai nama basis data, lalu melapor "ERROR 1049 (42000): Unknown database \'database\'". Kebingungan muncul karena CREATE DATABASE memang memakai kata itu, sehingga terasa wajar kalau USE juga.',
      benar: 'USE Penjualan_Barang; — langsung namanya saja, tanpa kata DATABASE.'
    },
    {
      salah: 'Menekan Enter tanpa titik koma, lalu panik melihat prompt berubah jadi ->',
      kenapa: 'Titik koma menandai akhir perintah, bukan akhir baris. MySQL menyangka perintahmu belum selesai dan menunggu kelanjutannya. Kalau kamu terus mengetik perintah baru di situ, keduanya akan menyatu menjadi satu perintah rusak dan memicu error sintaks yang menunjuk baris yang terlihat benar.',
      benar: 'Ketik titik koma lalu Enter untuk menutup perintah. Kalau sudah terlanjur kacau, ketik \\c lalu Enter untuk membatalkan perintah yang sedang disusun.'
    },
    {
      salah: 'Menyangka nama basis data di MySQL bersifat peka huruf besar-kecil, atau sebaliknya menyangka selalu tidak peka.',
      kenapa: 'Jawabannya bergantung sistem operasi. Di Windows nama basis data tidak peka huruf, dan MySQL bahkan menyimpannya sebagai huruf kecil semua — itu sebabnya Haikal_A1B024001 muncul sebagai haikal_a1b024001 di SHOW DATABASES. Di Linux nama itu peka huruf. Skrip yang jalan di laptop bisa gagal di server karena hal ini.',
      benar: 'Biasakan menulis nama basis data dan tabel dengan huruf kecil semua sejak awal, supaya perilakunya sama di mana pun.'
    }
  ],

  analogi: `Bayangkan sebuah perpustakaan.

**Basis data** adalah koleksi bukunya. **DBMS** adalah pustakawannya.

Kamu tidak masuk sendiri ke gudang untuk mengambil buku. Kamu bilang ke pustakawan judul yang dicari, dan dia yang tahu rak mana, bagaimana mencarinya cepat, siapa yang sedang meminjam, dan siapa yang boleh membaca koleksi terbatas.

Kalau tanpa pustakawan, dua orang bisa mengambil buku terakhir yang sama secara bersamaan — itulah masalah **akses bersamaan**. Kalau daftar alamat anggota ditulis ulang di setiap kartu peminjaman, satu anggota pindah rumah berarti puluhan kartu harus diperbaiki, dan pasti ada yang terlewat — itulah **redundansi** yang berujung **inkonsistensi**.

\`CREATE DATABASE\` berarti membuka cabang perpustakaan baru. \`USE\` berarti memberi tahu pustakawan cabang mana yang sedang kamu urus. Dan \`DROP DATABASE\` berarti membakar seluruh cabang itu — karena itulah ia perintah yang paling perlu kamu takuti.`,

  latihan: [
    'Jelaskan dengan kalimatmu sendiri perbedaan basis data dan DBMS, lalu beri satu contoh masing-masing.',
    'Sebutkan tiga kelebihan memakai DBMS dibandingkan menyimpan data di spreadsheet, dan kaitkan tiap kelebihan dengan salah satu masalah: redundansi, inkonsistensi, atau anomali.',
    'Buat basis data bernama latihan_toko, pilih basis data tersebut, lalu buktikan bahwa kamu sudah berada di dalamnya dengan SELECT DATABASE().',
    'Jalankan SHOW DATABASES; lalu catat basis data bawaan yang muncul. Cari tahu fungsi information_schema, dan jelaskan kenapa ia tidak boleh dihapus.',
    'Sebuah berkas Excel penjualan memuat kolom: nama_pelanggan, alamat, nama_barang, harga. Tunjukkan satu contoh nyata anomali penyisipan dan satu contoh anomali penghapusan yang bisa terjadi pada berkas itu.'
  ],
  kunci: [
    {
      petunjuk: 'Yang satu adalah datanya, yang lain adalah programnya.',
      jawab: `**Basis data** adalah kumpulan data yang saling berhubungan dan disimpan teratur. Contohnya data mahasiswa, mata kuliah, dan nilai di satu kampus.

**DBMS** adalah perangkat lunak yang mengelolanya: menyimpan, mencari, mengamankan, dan mengatur akses bersama. Contohnya MySQL, PostgreSQL, dan Oracle.

Perumpamaannya: basis data adalah isi perpustakaan, DBMS adalah pustakawannya.`
    },
    {
      petunjuk: 'Tanyakan apa yang terjadi di spreadsheet kalau alamat satu pelanggan muncul di 50 baris.',
      jawab: `- **Redundansi**: di DBMS alamat pelanggan disimpan sekali di tabelnya sendiri, dan tabel lain cukup menunjuk kodenya. Di spreadsheet, alamatnya disalin di setiap baris penjualan.
- **Inkonsistensi**: karena hanya ada satu salinan, alamat tidak mungkin berbeda antarbaris. Aturan seperti \`UNIQUE\` dan \`CHECK\` juga ditegakkan oleh DBMS, bukan oleh ketelitian orang.
- **Anomali**: tabel yang terpisah membuat pelanggan bisa didaftarkan sebelum membeli, dan pesanannya bisa dihapus tanpa menghilangkan pelanggannya. \`FOREIGN KEY\` menolak pesanan untuk pelanggan yang tidak ada.

DBMS tidak otomatis menghapus ketiga masalah itu. Tabel yang dirancang buruk tetap bisa mengalaminya.`
    },
    {
      petunjuk: `Tiga perintah, dan jangan lewatkan \`USE\`.`,
      bahasa: 'sql',
      kode: `CREATE DATABASE latihan_toko;
USE latihan_toko;
SELECT DATABASE();
DROP DATABASE latihan_toko;`,
      keluaran: `+--------------+
| DATABASE()   |
+--------------+
| latihan_toko |
+--------------+`,
      catatan: `Sebelum \`USE\`, \`SELECT DATABASE()\` menghasilkan \`NULL\`. Baris terakhir hanya membersihkan percobaannya.`
    },
    {
      petunjuk: `Bacalah isinya: \`SELECT table_name FROM information_schema.tables LIMIT 5;\``,
      jawab: `Bawaan MySQL ada empat: \`information_schema\`, \`mysql\`, \`performance_schema\`, dan \`sys\`.

\`information_schema\` berisi **data tentang data**: daftar tabel, kolom, tipe, kunci, dan hak akses. Isinya hanya bisa dibaca dan dibuat langsung oleh server saat ditanya, jadi server menolak kalau kamu mencoba menghapusnya. Banyak alat, termasuk phpMyAdmin, membacanya untuk menampilkan struktur tabelmu.

Yang benar-benar berbahaya kalau diubah sembarangan adalah basis data \`mysql\`, karena akun dan hak aksesnya ada di sana.`
    },
    {
      petunjuk: 'Coba masukkan barang yang belum pernah terjual. Lalu hapus satu-satunya penjualan seorang pelanggan.',
      jawab: `**Anomali penyisipan**: toko mendapat barang baru "Lampu meja, 85.000" yang belum laku. Tidak ada barisnya kecuali kolom pelanggan dikosongkan atau diisi nama palsu.

**Anomali penghapusan**: Sari hanya pernah membeli satu kali. Begitu baris penjualannya dihapus, nama dan alamat Sari ikut hilang, begitu juga harga barangnya kalau hanya ia yang pernah membelinya.

Penyebabnya sama: satu baris menyimpan fakta tentang tiga hal sekaligus, yaitu pelanggan, barang, dan penjualan.`
    }
  ]
});

TOPICS.push({
  id: 'basdat-model-relasional',
  judul: 'Model Relasional & Kunci',
  kategori: 'basis-data',
  tag: ['tabel', 'relasi', 'primary key', 'foreign key', 'candidate key', 'NULL'],
  ringkas: 'Tabel, baris, kolom — dan kunci yang membuat tabel-tabel itu bisa saling menunjuk.',

  fungsi: `**Menyusun data ke dalam tabel yang saling terhubung, dengan kunci yang menjaga hubungannya tetap benar.**

Ini pondasi dari semua yang datang sesudahnya. Salah di sini, dan seluruh basis datamu akan menyulitkan sampai akhir.

Terpakai di:

- **Merancang tabel apa pun** — kunci utama dan kunci asing adalah keputusan pertama
- **Menjaga data tetap masuk akal** — basis data menolak menyimpan nilai mahasiswa yang NIM-nya tidak ada
- **JOIN** — hanya mungkin kalau ada kunci yang menghubungkan
- **ORM** di kerangka kerja web — relasi \`hasMany\` dan \`belongsTo\` adalah kunci asing
- **Analisis & Desain Sistem** — diagram kelas diterjemahkan ke tabel lewat aturan ini

Manfaat yang paling sering diremehkan: **integritas referensial**. Ia mencegah baris yatim — data nilai yang menunjuk mahasiswa yang sudah dihapus — dan mencegahnya di **tingkat basis data**, sehingga tetap berlaku meski datanya diubah lewat jalan lain.`,

  feynman: {
    inti: `Bayangkan setumpuk **kartu anggota**. Setiap kartu punya nomor yang tidak pernah kembar. Itu **primary key**. Di buku peminjaman, petugas tidak menulis ulang nama dan alamatmu; cukup nomor kartumu. Nomor yang "menunjuk" ke kartu itu adalah **foreign key**.

Memilih kunci berarti menjawab satu pertanyaan: **apa yang tidak boleh kembar di tabel ini?** Kalau jawabannya salah, tabelnya akan menolak data yang sebenarnya benar, atau menerima data yang seharusnya ditolak.`,
    istilah: [
      { awam: 'nomor kartu yang tidak pernah kembar', teknis: 'primary key' },
      { awam: 'nomor yang menunjuk ke kartu lain', teknis: 'foreign key' },
      { awam: 'kunci dari dua kolom sekaligus', teknis: 'composite key' },
      { awam: 'penunjuk selalu mengarah ke kartu yang ada', teknis: 'integritas referensial' },
      { awam: 'satu baris data', teknis: 'tuple / record' }
    ],
    uji: [
      'Kenapa nama orang tidak cocok dijadikan primary key?',
      'Apa akibatnya kalau id pelanggan dijadikan primary key di tabel nota?',
      'Kapan primary key perlu terdiri dari dua kolom?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya tiga tabel bertautan dengan kunci yang benar, dan sudah membuktikan basis datamu menolak data yang melanggar hubungannya.`,
    alat: [
      'MySQL, PostgreSQL, atau SQLite',
      'Klien basis data'
    ],
    langkah: [
      { judul: 'Tentukan kunci utama tiap tabel',
        isi: `Kunci utama harus: **unik**, **tidak pernah kosong**, dan **tidak pernah berubah**.

Butir terakhir sering dilanggar. Memakai NIM sebagai kunci utama tampak wajar sampai ada mahasiswa yang NIM-nya harus dikoreksi — dan koreksi itu harus merambat ke semua tabel yang menunjuknya.

Karena itu banyak yang memakai **kunci buatan**: kolom \`id\` yang bertambah otomatis dan tidak punya arti apa pun di dunia nyata.` },
      { judul: 'Buat tabel induk lebih dulu',
        isi: `Kunci asing hanya bisa menunjuk tabel yang **sudah ada**. Jadi urutan pembuatannya penting.

Buat \`mahasiswa\` dan \`matakuliah\` dulu, baru \`krs\` yang menunjuk keduanya.

Kalau kamu terbalik, basis datanya akan menolak dengan pesan yang membingungkan.` },
      { judul: 'Nyatakan kunci asing dengan jelas',
        isi: `Tulis lengkap, jangan hanya menyimpan angkanya:

- \`FOREIGN KEY (mahasiswa_id) REFERENCES mahasiswa(id)\`

Menyimpan angka tanpa menyatakannya sebagai kunci asing berarti basis data **tidak menjaga apa-apa** — dan baris yatim akan muncul cepat atau lambat.

Di SQLite, nyalakan dulu dengan \`PRAGMA foreign_keys = ON;\`` },
      { judul: 'Buktikan bahwa ia benar-benar menjaga',
        isi: `Coba masukkan baris \`krs\` dengan \`mahasiswa_id\` yang **tidak ada** di tabel mahasiswa.

Basis datanya menolak. Itu bukti integritas referensial bekerja.

Lalu coba **hapus** mahasiswa yang masih punya baris KRS. Ia juga menolak — kecuali kamu menyatakan \`ON DELETE CASCADE\`.` },
      { judul: 'Pilih perilaku penghapusan dengan sadar',
        isi: `- \`ON DELETE RESTRICT\` — tolak penghapusan selama masih ada anaknya. Aman, dan bawaan di banyak DBMS.
- \`ON DELETE CASCADE\` — hapus anaknya sekalian. Cocok untuk data yang **tidak berarti tanpa induknya**, misalnya detail pesanan.
- \`ON DELETE SET NULL\` — kosongkan acuannya. Cocok kalau anaknya masih bermakna sendiri.

Pilih dengan sadar untuk tiap relasi. Salah pilih di sini bisa menghapus data yang seharusnya disimpan.` },
      { judul: 'Buat relasi banyak-ke-banyak dengan benar',
        isi: `Mahasiswa mengambil banyak mata kuliah, dan satu mata kuliah diambil banyak mahasiswa.

Ini **tidak bisa** diwakili dua tabel saja. Perlu **tabel penghubung** — \`krs\` — yang memuat kunci asing ke keduanya.

Kunci utamanya bisa gabungan keduanya, dan itu sekaligus mencegah satu mahasiswa mengambil mata kuliah yang sama dua kali.` }
    ],
    cek: [
      'Basis data menolak baris KRS yang menunjuk mahasiswa tidak ada',
      'Setiap tabelmu punya kunci utama yang tidak akan pernah perlu diubah',
      'Relasi banyak-ke-banyak memakai tabel penghubung, bukan kolom berisi daftar'
    ]
  },
  judulLogicSyntax: 'Bedah Kueri — kenapa ditulis begitu',

  konsep: `
Dalam **model relasional**, seluruh data disimpan sebagai **tabel**. Tidak ada bentuk lain. Kesederhanaan inilah kekuatannya.

Satu tabel punya istilah resmi dan istilah sehari-hari yang berjalan bersamaan:

- **Relasi** = tabel. Perhatikan: dalam model relasional, kata "relasi" berarti **tabelnya sendiri**, bukan hubungan antartabel. Ini sumber kebingungan yang sering terjadi, karena di ERD kata "relasi" justru berarti hubungan.
- **Tupel** = baris = *record*. Satu tupel mewakili satu kenyataan, misalnya satu pelanggan.
- **Atribut** = kolom = *field*. Satu atribut mewakili satu sifat, misalnya alamat.
- **Domain** = himpunan nilai yang sah untuk sebuah kolom. Kolom \`umur\` berdomain bilangan bulat non-negatif.
- **Kardinalitas** = jumlah baris. **Derajat** = jumlah kolom.

Satu sifat penting: **urutan baris tidak bermakna**. Tabel adalah himpunan, bukan daftar. Kalau kamu ingin hasil berurutan, kamu **wajib** memintanya lewat \`ORDER BY\` — tanpa itu, DBMS boleh mengembalikan baris dalam urutan apa pun, dan urutannya bisa berubah dari waktu ke waktu.

**Kunci — inti dari seluruh model**

Kalau tabel adalah himpunan baris, harus ada cara membedakan satu baris dari yang lain. Itulah tugas kunci.

- **Super key** — kumpulan kolom apa pun yang nilainya unik untuk tiap baris. \`{NIM}\` unik, tetapi \`{NIM, Nama}\` juga unik. Keduanya super key.
- **Candidate key** — super key yang **tidak punya kolom berlebih**. \`{NIM, Nama}\` bukan candidate key karena \`Nama\` bisa dibuang tanpa merusak keunikan. \`{NIM}\` adalah candidate key.
- **Primary key** — satu candidate key yang **kamu pilih** sebagai identitas resmi. Kalau ada dua candidate key, misalnya NIM dan email, kamu memilih salah satu.
- **Alternate key** — candidate key yang tidak terpilih jadi primary key.
- **Foreign key** — kolom yang **menunjuk ke primary key tabel lain**. Inilah yang menyambung tabel-tabel.

**Aturan yang dijamin DBMS**

- **Integritas entitas** — primary key **tidak boleh NULL** dan tidak boleh kembar. Masuk akal: kalau identitasnya kosong, baris itu tidak bisa dibedakan dari baris lain.
- **Integritas referensial** — nilai foreign key **harus benar-benar ada** di tabel yang ditunjuk, atau NULL. Kamu tidak bisa mencatat pesanan atas nama pelanggan yang tidak terdaftar.

**NULL bukan nol, bukan string kosong**

\`NULL\` berarti **nilainya tidak diketahui atau tidak berlaku**. Ini bukan angka 0, bukan teks kosong \`''\`, bukan spasi. Akibatnya sangat praktis: \`NULL = NULL\` **tidak menghasilkan benar** — ia menghasilkan NULL, karena dua hal yang sama-sama tak diketahui belum tentu sama. Itu sebabnya menyaring nilai kosong harus memakai \`IS NULL\`, bukan \`= NULL\`.
`,

  logicSyntax: [
    {
      bahasa: 'sql',
      kode: 'CREATE TABLE customers (\n  cust_id      CHAR(5)     NOT NULL,\n  cust_name    VARCHAR(25) NOT NULL,\n  cust_address VARCHAR(30) NULL,\n  PRIMARY KEY (cust_id)\n);',
      penjelasan: `
Perhatikan tiga keputusan yang dibuat di sini, karena tiap barisnya menyatakan aturan.

**\`cust_id CHAR(5)\`** — dipilih \`CHAR\` alih-alih \`INT\` karena kode pelanggan bukan bilangan yang dihitung. Kamu tidak akan pernah menjumlahkan dua kode pelanggan. Lagi pula kode seperti \`00123\` akan kehilangan nol di depannya kalau disimpan sebagai angka.

**\`NOT NULL\` pada nama, \`NULL\` pada alamat** — ini pernyataan tentang dunia nyata, bukan sekadar teknis. Kamu memutuskan bahwa pelanggan **wajib** punya nama, tetapi **boleh** tidak punya alamat tercatat. Setiap kali menulis \`NOT NULL\`, kamu sedang berjanji bahwa data itu selalu ada.

**\`PRIMARY KEY (cust_id)\`** ditulis terpisah di baris sendiri, bukan menempel seperti \`cust_id CHAR(5) PRIMARY KEY\`. Keduanya sah. Bentuk terpisah lebih disukai karena satu-satunya bentuk yang sanggup menangani **primary key gabungan** — misalnya \`PRIMARY KEY (nim, kode_mk)\` pada tabel KRS.

Satu hal yang tidak terlihat: \`PRIMARY KEY\` diam-diam melakukan tiga hal sekaligus — memaksa unik, memaksa \`NOT NULL\`, dan **membuat indeks**. Indeks inilah yang membuat pencarian berdasarkan \`cust_id\` tetap cepat meski tabelnya jutaan baris.
`
    },
    {
      bahasa: 'sql',
      kode: 'CREATE TABLE orders (\n  order_num  INT      NOT NULL,\n  order_date DATE     NOT NULL,\n  cust_id    CHAR(5)  NOT NULL,\n  PRIMARY KEY (order_num),\n  FOREIGN KEY (cust_id) REFERENCES customers(cust_id)\n);',
      penjelasan: `
Baris \`FOREIGN KEY\` inilah yang mengubah dua tabel terpisah menjadi sebuah basis data.

Bacanya: *"kolom \`cust_id\` di tabel ini menunjuk ke kolom \`cust_id\` di tabel \`customers\`."*

Setelah baris itu ada, DBMS akan **menolak** setiap pesanan yang menyebut pelanggan tak terdaftar. Cobalah menyisipkan pesanan dengan \`cust_id = '99999'\` yang tidak ada di \`customers\`, dan MySQL menjawab *"Cannot add or update a child row: a foreign key constraint fails"*. Penolakan itu bukan gangguan — itu justru layanan. Tanpanya, basis datamu perlahan terisi pesanan hantu.

Dua syarat yang sering menjegal saat membuat foreign key:

- **Tipe datanya harus cocok.** \`cust_id\` di sini \`CHAR(5)\`, sama persis dengan di \`customers\`. Kalau salah satunya \`VARCHAR(5)\` atau \`CHAR(13)\`, MySQL menolak dengan pesan yang tidak informatif, biasanya *errno 150*.
- **Tabel tujuan harus dibuat lebih dulu.** Kamu tidak bisa menunjuk ke sesuatu yang belum ada. Karena itu urutan pembuatan tabel penting: \`customers\` dulu, \`orders\` kemudian.

Di MySQL ada satu jebakan tambahan: foreign key hanya berlaku pada mesin penyimpanan **InnoDB**. Kalau tabelnya dibuat dengan MyISAM, MySQL menerima sintaksnya tanpa protes tetapi **mengabaikannya diam-diam**. MariaDB versi baru memakai InnoDB sebagai bawaan, jadi biasanya aman.
`
    },
    {
      bahasa: 'sql',
      kode: '-- Salah: tidak pernah menemukan apa pun\nSELECT * FROM customers WHERE cust_address = NULL;\n\n-- Benar\nSELECT * FROM customers WHERE cust_address IS NULL;',
      penjelasan: `
Ini jebakan NULL yang paling sering memakan korban, dan gejalanya jahat: **tidak ada error sama sekali**, hanya hasil kosong.

Sebabnya, \`NULL\` bukan sebuah nilai melainkan **penanda ketiadaan nilai**. Membandingkan sesuatu dengan yang tidak diketahui menghasilkan "tidak diketahui" pula. Jadi \`cust_address = NULL\` tidak menghasilkan benar maupun salah — hasilnya NULL, dan \`WHERE\` hanya meloloskan baris yang kondisinya **benar**. Akibatnya tidak ada satu baris pun lolos.

Karena itulah SQL menyediakan operator khusus: **\`IS NULL\`** dan **\`IS NOT NULL\`**.

Akibat lain yang perlu diingat, karena sering muncul di soal:

- \`NULL + 100\` menghasilkan \`NULL\`, bukan 100. Satu nilai kosong mencemari seluruh perhitungan.
- \`COUNT(kolom)\` **melewatkan** baris NULL, sedangkan \`COUNT(*)\` menghitung semua baris. Dua angka ini bisa berbeda pada tabel yang sama.
- \`AVG(kolom)\` juga mengabaikan NULL, sehingga pembaginya bukan jumlah seluruh baris.

Cara membaca nilai NULL sebagai angka pengganti: \`IFNULL(cust_address, 'Belum diisi')\` di MySQL, atau \`COALESCE\` yang berlaku umum di semua dialek SQL.
`
    }
  ],

  kode: {
    sql: String.raw`-- ============================================
-- Dua tabel yang saling terhubung
-- ============================================

CREATE TABLE customers (
  cust_id      CHAR(5)     NOT NULL,
  cust_name    VARCHAR(25) NOT NULL,
  cust_email   VARCHAR(50) NULL,
  cust_address VARCHAR(30) NULL,
  PRIMARY KEY (cust_id),
  UNIQUE (cust_email)          -- alternate key: unik, tapi boleh NULL
);

CREATE TABLE orders (
  order_num  INT     NOT NULL,
  order_date DATE    NOT NULL,
  cust_id    CHAR(5) NOT NULL,
  PRIMARY KEY (order_num),
  FOREIGN KEY (cust_id) REFERENCES customers(cust_id)
);

-- Primary key gabungan: satu mahasiswa boleh mengambil banyak
-- mata kuliah, tapi tidak boleh mengambil mata kuliah yang sama dua kali
CREATE TABLE krs (
  nim     CHAR(10) NOT NULL,
  kode_mk CHAR(6)  NOT NULL,
  nilai   CHAR(1)  NULL,
  PRIMARY KEY (nim, kode_mk)
);

-- Melihat struktur dan kunci sebuah tabel
DESC customers;

-- Membuktikan aturan integritas referensial
INSERT INTO customers VALUES ('10001', 'Haikal', NULL, 'Pekalongan');
INSERT INTO orders    VALUES (2001, '2024-09-01', '10001');   -- berhasil
INSERT INTO orders    VALUES (2002, '2024-09-02', '99999');   -- DITOLAK

-- Menyaring nilai kosong: pakai IS NULL, bukan = NULL
SELECT cust_name FROM customers WHERE cust_email IS NULL;`
  },

  output: `MariaDB [toko]> DESC customers;
+--------------+-------------+------+-----+---------+-------+
| Field        | Type        | Null | Key | Default | Extra |
+--------------+-------------+------+-----+---------+-------+
| cust_id      | char(5)     | NO   | PRI | NULL    |       |
| cust_name    | varchar(25) | NO   |     | NULL    |       |
| cust_email   | varchar(50) | YES  | UNI | NULL    |       |
| cust_address | varchar(30) | YES  |     | NULL    |       |
+--------------+-------------+------+-----+---------+-------+
4 rows in set (0.002 sec)

MariaDB [toko]> INSERT INTO orders VALUES (2002, '2024-09-02', '99999');
ERROR 1452 (23000): Cannot add or update a child row: a foreign key
constraint fails ('toko'.'orders', CONSTRAINT 'orders_ibfk_1'
FOREIGN KEY ('cust_id') REFERENCES 'customers' ('cust_id'))

MariaDB [toko]> SELECT cust_name FROM customers WHERE cust_email IS NULL;
+-----------+
| cust_name |
+-----------+
| Haikal    |
+-----------+
1 row in set (0.000 sec)`,

  proyek: [
    {
      nama: 'Pelanggan yang hanya boleh belanja sekali (Praktikum Basis Data, pertemuan 3)',
      isi: `Di tugas \`Penjualan_Barang\`, aku membuat tabel \`note\` dengan \`cust_id\` sebagai primary key, sedangkan \`note_id\` boleh kosong. Tabelnya berhasil dibuat, dan tugasnya memang hanya sampai di situ.

Aku membangunnya ulang di MySQL sementara dan mencoba memasukkan nota **kedua** untuk pelanggan yang sama. Hasilnya: \`Duplicate entry 'C1' for key 'note.PRIMARY'\`. Primary key berarti tidak boleh kembar, jadi setiap pelanggan hanya bisa punya **satu nota seumur hidup**. Tabel \`details\` bernasib sama, karena kuncinya hanya \`stuff_id\`: setiap barang hanya bisa terjual satu kali.

Kunci yang tepat:

- \`note\` — \`note_id\` sebagai primary key, \`cust_id\` sebagai foreign key
- \`details\` — gabungan \`(note_id, stuff_id)\`, karena satu nota memuat banyak barang dan satu barang muncul di banyak nota

Cara cepat menguji kunci: bayangkan **baris kedua** yang wajar, lalu tanyakan apakah tabelnya menerima.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai WHERE kolom = NULL untuk mencari data yang kosong.',
      kenapa: 'Perbandingan apa pun dengan NULL menghasilkan NULL, bukan benar atau salah, sedangkan WHERE hanya meloloskan baris yang kondisinya benar. Hasilnya selalu kosong. Gejalanya menipu karena tidak ada pesan error sama sekali — kueri dianggap sukses, hanya saja tidak menemukan apa-apa.',
      benar: 'Pakai WHERE kolom IS NULL, atau IS NOT NULL untuk kebalikannya.'
    },
    {
      salah: 'Menyangka NULL sama dengan 0 atau dengan string kosong.',
      kenapa: 'Ketiganya berbeda. 0 adalah angka yang diketahui, string kosong adalah teks yang diketahui panjangnya nol, sedangkan NULL berarti nilainya memang tidak ada. Akibatnya SUM dan AVG memberi hasil yang berbeda: NULL diabaikan sepenuhnya, sedangkan 0 ikut dihitung dan menyeret rata-rata turun.',
      benar: 'Putuskan sejak awal maknanya. Kalau "belum diisi", pakai NULL. Kalau "nilainya memang nol", simpan 0. Jangan campur keduanya dalam satu kolom.'
    },
    {
      salah: 'Membuat foreign key dengan tipe data yang sedikit berbeda dari kolom yang ditunjuk, misalnya CHAR(13) menunjuk ke CHAR(5).',
      kenapa: 'MySQL menolak dengan "errno: 150 Foreign key constraint is incorrectly formed" — pesan yang tidak menyebutkan kolom mana yang bermasalah, sehingga sulit dilacak pada tabel dengan banyak kolom. Panjang dan tipe harus sama persis, termasuk soal bertanda atau tidak pada tipe angka.',
      benar: 'Salin persis tipe kolom yang ditunjuk. Jalankan DESC pada tabel tujuan lebih dulu untuk memastikan.'
    },
    {
      salah: 'Menganggap urutan baris hasil SELECT akan selalu sama dengan urutan saat data dimasukkan.',
      kenapa: 'Tabel relasional adalah himpunan, dan DBMS bebas mengembalikan baris dalam urutan mana pun. Selama tabel masih kecil, urutannya sering kebetulan sama dengan urutan penyisipan sehingga asumsi ini terasa benar. Setelah data bertambah atau indeks berubah, urutannya bisa berubah tanpa peringatan dan laporan yang tadinya rapi jadi berantakan.',
      benar: 'Selalu tulis ORDER BY secara eksplisit kalau urutan itu penting. Jangan pernah mengandalkan urutan bawaan.'
    },
    {
      salah: 'Mengira "relasi" pada model relasional berarti hubungan antartabel.',
      kenapa: 'Dalam model relasional, relasi justru berarti tabelnya sendiri. Hubungan antartabel diwujudkan lewat foreign key. Kekeliruan ini membuat soal ujian yang menanyakan derajat atau kardinalitas sebuah relasi jadi salah dijawab, karena yang dibayangkan adalah garis penghubung di ERD.',
      benar: 'Ingat: relasi = tabel. Kardinalitas relasi = jumlah barisnya, derajat relasi = jumlah kolomnya.'
    }
  ],

  analogi: `Bayangkan buku induk sekolah.

**Tabel** adalah satu halaman besar berisi daftar. **Baris** adalah satu murid. **Kolom** adalah satu jenis keterangan: nama, alamat, tanggal lahir.

**Primary key** adalah nomor induk. Kenapa bukan nama? Karena bisa ada dua murid bernama Budi Santoso, sedangkan nomor induk dijamin tidak pernah kembar. Dan kenapa nomor induk tidak boleh kosong? Karena murid tanpa nomor induk tidak bisa dibedakan dari murid lain yang juga tanpa nomor.

**Foreign key** adalah nomor induk yang ditulis ulang di buku peminjaman perpustakaan. Buku itu tidak mencatat nama dan alamat lagi — cukup nomornya, lalu lihat buku induk kalau butuh keterangan lengkap. Kalau petugas menulis nomor induk yang tidak terdaftar, kepala sekolah akan menolak buku itu. Itulah **integritas referensial**.

**NULL** adalah kolom yang **dikosongkan**, dan ini beda dengan ditulis angka nol. Kolom "nilai ujian" yang kosong berarti *belum ujian*; kolom yang ditulis 0 berarti *sudah ujian dan dapat nol*. Dua keadaan yang sangat berbeda nasibnya, dan itulah kenapa SQL memperlakukan NULL secara khusus.`,

  latihan: [
    'Untuk tabel Mahasiswa(NIM, Nama, Email, Jurusan), sebutkan satu super key yang bukan candidate key, dua candidate key, lalu tentukan mana yang paling pantas jadi primary key dan jelaskan alasanmu.',
    'Buat tabel dosen dan tabel mata_kuliah, dengan mata_kuliah memuat foreign key yang menunjuk ke dosen. Buktikan integritas referensial bekerja dengan sengaja menyisipkan mata kuliah yang dosennya tidak terdaftar, lalu catat pesan errornya.',
    'Jelaskan kenapa PRIMARY KEY (nim, kode_mk) pada tabel KRS lebih tepat daripada menambahkan kolom id tersendiri. Apa yang dicegah oleh kunci gabungan itu?',
    'Sebuah tabel nilai memuat 10 baris, 3 di antaranya kolom nilai-nya NULL. Berapa hasil COUNT(*), COUNT(nilai), dan bagaimana AVG(nilai) menghitung pembaginya? Jelaskan selisihnya.',
    'Rancang tabel buku dan peminjaman untuk perpustakaan, tentukan primary key dan foreign key-nya, lalu tuliskan satu contoh baris yang akan ditolak DBMS beserta alasannya.'
  ],
  kunci: [
    {
      petunjuk: 'Candidate key tidak boleh punya kolom yang bisa dibuang.',
      jawab: `- **Super key yang bukan candidate key**: (NIM, Nama). Ia unik, tetapi Nama bisa dibuang dan sisanya tetap unik.
- **Dua candidate key**: NIM, dan Email kalau setiap mahasiswa wajib punya email yang berbeda.
- **Primary key**: NIM. Ia selalu ada, tidak berubah, dan pendek. Email bisa diganti pemiliknya, dan setiap perubahan harus menjalar ke semua tabel yang menunjuknya.

Email yang tidak dipilih menjadi *alternate key*, dan diberi \`UNIQUE\`.`
    },
    {
      petunjuk: 'Buat tabel induknya lebih dulu, lalu sisipkan kode dosen yang tidak ada.',
      bahasa: 'sql',
      kode: `CREATE TABLE dosen (nip CHAR(5) PRIMARY KEY, nama VARCHAR(50) NOT NULL);
CREATE TABLE mata_kuliah (
  kode_mk CHAR(6) PRIMARY KEY,
  nama_mk VARCHAR(50) NOT NULL,
  nip     CHAR(5) NOT NULL,
  FOREIGN KEY (nip) REFERENCES dosen(nip)
);
INSERT INTO dosen VALUES ('D001', 'Dosen A');
INSERT INTO mata_kuliah VALUES ('MK001', 'Basis Data', 'D001');
INSERT INTO mata_kuliah VALUES ('MK002', 'Algoritma', 'D999');
SELECT * FROM mata_kuliah;`,
      keluaran: `ERROR 1452 (23000): Cannot add or update a child row: a foreign key constraint fails (\`latihan\`.\`mata_kuliah\`, CONSTRAINT \`mata_kuliah_ibfk_1\` FOREIGN KEY (\`nip\`) REFERENCES \`dosen\` (\`nip\`))
+---------+------------+------+
| kode_mk | nama_mk    | nip  |
+---------+------------+------+
| MK001   | Basis Data | D001 |
+---------+------------+------+`,
      catatan: 'Error 1452 berarti baris anak menunjuk induk yang tidak ada. Hanya MK001 yang tersimpan.'
    },
    {
      petunjuk: 'Tanpa kunci gabungan, apa yang terjadi kalau tombol simpan tertekan dua kali?',
      jawab: `Yang membuat satu baris KRS unik memang **pasangannya**: mahasiswa siapa, mata kuliah apa. Kunci gabungan mencegah satu mahasiswa tercatat dua kali di mata kuliah yang sama.

Kalau diganti kolom \`id\` saja, baris kembar akan diterima dengan id berbeda, dan SKS-nya terhitung dua kali. Kolom \`id\` tetap boleh dipakai, misalnya karena framework memintanya, **asalkan** ditambah \`UNIQUE (nim, kode_mk)\`.

Kalau mahasiswa boleh mengulang mata kuliah, tambahkan semester ke dalam kuncinya.`
    },
    {
      petunjuk: `Hanya \`COUNT(*)\` yang menghitung baris. Yang lain menghitung nilai.`,
      bahasa: 'sql',
      kode: `CREATE TABLE nilai (id INT PRIMARY KEY, nilai INT NULL);
INSERT INTO nilai VALUES (1,80),(2,70),(3,NULL),(4,90),(5,60),(6,NULL),(7,75),(8,85),(9,NULL),(10,100);
SELECT COUNT(*), COUNT(nilai), AVG(nilai), SUM(nilai)/COUNT(*) AS null_jadi_nol FROM nilai;`,
      keluaran: `+----------+--------------+------------+---------------+
| COUNT(*) | COUNT(nilai) | AVG(nilai) | null_jadi_nol |
+----------+--------------+------------+---------------+
|       10 |            7 |    80.0000 |       56.0000 |
+----------+--------------+------------+---------------+`,
      catatan: `\`COUNT(*)\` = 10 dan \`COUNT(nilai)\` = 7. \`AVG(nilai)\` membagi dengan **7**, bukan 10, karena NULL dilewati sepenuhnya. Kalau yang kosong seharusnya dianggap nol, tulis \`AVG(COALESCE(nilai, 0))\`.`
    },
    {
      petunjuk: 'Satu buku dipinjam berkali-kali, jadi kuncinya tidak cukup kode buku.',
      bahasa: 'sql',
      kode: `CREATE TABLE buku (kode CHAR(5) PRIMARY KEY, judul VARCHAR(80) NOT NULL);
CREATE TABLE peminjaman (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  kode_buku   CHAR(5) NOT NULL,
  peminjam    VARCHAR(50) NOT NULL,
  tgl_pinjam  DATE NOT NULL,
  tgl_kembali DATE NULL,
  FOREIGN KEY (kode_buku) REFERENCES buku(kode),
  CHECK (tgl_kembali IS NULL OR tgl_kembali >= tgl_pinjam)
);
INSERT INTO buku VALUES ('B001', 'Dasar SQL');
INSERT INTO peminjaman (kode_buku, peminjam, tgl_pinjam) VALUES ('B001', 'Rina', '2026-01-10');
INSERT INTO peminjaman (kode_buku, peminjam, tgl_pinjam) VALUES ('B777', 'Budi', '2026-01-11');
INSERT INTO peminjaman (kode_buku, peminjam, tgl_pinjam, tgl_kembali) VALUES ('B001', 'Sari', '2026-01-12', '2026-01-01');`,
      keluaran: `ERROR 1452 (23000): Cannot add or update a child row: a foreign key constraint fails (\`latihan\`.\`peminjaman\`, CONSTRAINT \`peminjaman_ibfk_1\` FOREIGN KEY (\`kode_buku\`) REFERENCES \`buku\` (\`kode\`))
ERROR 3819 (HY000): Check constraint 'peminjaman_chk_1' is violated.`,
      catatan: `Baris Budi ditolak karena buku B777 tidak terdaftar. Baris Sari ditolak \`CHECK\` karena kembali sebelum meminjam.`
    }
  ]
});

TOPICS.push({
  id: 'basdat-erd',
  judul: 'Entity Relationship Diagram (ERD)',
  kategori: 'basis-data',
  tag: ['ERD', 'entitas', 'atribut', 'relasi', 'kardinalitas', 'one-to-many'],
  ringkas: 'Menggambar dunia nyata sebelum menulis satu baris SQL pun — entitas, atribut, relasi, dan kardinalitasnya.',

  fungsi: `**Merancang struktur basis data di atas kertas sebelum satu tabel pun dibuat.**

Mengubah gambar butuh lima menit. Mengubah tabel yang sudah berisi sepuluh ribu baris dan dipakai lima halaman aplikasi butuh berhari-hari.

Terpakai di:

- **Bab perancangan** pada laporan tugas akhir dan Kerja Praktik — hampir selalu diminta
- **Menyepakati rancangan** dengan anggota kelompok sebelum siapa pun menulis kode
- **Membaca basis data orang lain** — ERD hasil rekayasa balik menjelaskan sistemnya lebih cepat daripada membaca kodenya
- **Analisis & Desain Sistem** — ERD dan diagram kelas saling melengkapi

Manfaat yang paling nyata: **kardinalitas memaksa pertanyaan yang belum terjawab**. Saat kamu harus memutuskan apakah satu dosen membimbing satu atau banyak mahasiswa, kamu menemukan bahwa aturannya **belum pernah ditetapkan siapa pun** — dan itu jauh lebih murah ditemukan sekarang.`,

  feynman: {
    inti: `Sebelum membangun rumah, tukang menggambar **denah**. Di denah, memindahkan pintu cukup dengan penghapus. Setelah tembok berdiri, memindahkan pintu berarti membobol.

ERD adalah denah data. Kotak adalah benda yang ingin dicatat (mahasiswa, buku), oval adalah keterangannya (nama, judul), dan belah ketupat adalah hubungannya (meminjam). Angka di ujung garis menjawab pertanyaan yang paling menentukan: **satu ini bisa punya berapa banyak itu?**`,
    istilah: [
      { awam: 'benda yang dicatat', teknis: 'entitas' },
      { awam: 'keterangan tentang benda itu', teknis: 'atribut' },
      { awam: 'kata kerja di antara dua benda', teknis: 'relasi' },
      { awam: 'satu punya berapa banyak', teknis: 'kardinalitas (1:1, 1:N, M:N)' },
      { awam: 'tabel perantara untuk hubungan banyak-ke-banyak', teknis: 'tabel penghubung (junction table)' }
    ],
    uji: [
      'Kenapa hubungan banyak-ke-banyak memerlukan tabel ketiga?',
      'Di sisi mana foreign key diletakkan pada hubungan satu-ke-banyak?',
      'Bagaimana membedakan entitas dari atribut?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya satu ERD lengkap untuk sistem nyata, sudah diperiksa kardinalitasnya, dan siap diterjemahkan menjadi perintah CREATE TABLE.`,
    alat: [
      'draw.io (gratis, jalan di peramban) atau dbdiagram.io',
      'Kertas untuk sketsa pertama — lebih cepat daripada alat mana pun'
    ],
    langkah: [
      { judul: 'Daftar kata bendanya dulu',
        isi: `Tulis deskripsi sistemmu dalam beberapa kalimat, lalu **lingkari semua kata bendanya**.

*"Mahasiswa mengambil mata kuliah yang diajar dosen di ruang tertentu"* memberi empat kandidat entitas sekaligus.

Tidak semua kata benda jadi entitas, tetapi ini titik awal yang jauh lebih baik daripada menebak.` },
      { judul: 'Bedakan entitas dari atribut',
        isi: `Pertanyaan penentunya: **apakah ia punya sifat lain selain namanya?**

- "Jurusan" yang cuma berisi nama → cukup jadi **atribut**
- "Jurusan" yang punya kaprodi, akreditasi, dan tahun berdiri → jadi **entitas** sendiri

Kalau ragu, jadikan entitas. Memecah nanti lebih mudah daripada menggabung.` },
      { judul: 'Tentukan kardinalitas dengan bertanya DUA ARAH',
        isi: `Untuk setiap hubungan, tanyakan **dua kali**:

- *"Satu dosen membimbing berapa mahasiswa?"* → banyak
- *"Satu mahasiswa dibimbing berapa dosen?"* → satu

Jawaban dua arah itu menentukan jenisnya: satu-ke-banyak.

**Jangan lewatkan arah keduanya.** Di situlah kesalahan rancangan paling sering bersembunyi.` },
      { judul: 'Tandai yang wajib dan yang boleh kosong',
        isi: `Partisipasi **total** berarti setiap baris **harus** punya pasangan; **parsial** berarti boleh tidak punya.

Contoh: setiap KRS **harus** milik seorang mahasiswa (total), tetapi seorang mahasiswa **boleh** belum punya KRS sama sekali (parsial).

Ini yang nanti menentukan kolomnya \`NOT NULL\` atau tidak.` },
      { judul: 'Pecah relasi banyak-ke-banyak',
        isi: `Relasi banyak-ke-banyak **tidak bisa langsung jadi tabel**. Ia harus dipecah menjadi dua relasi satu-ke-banyak lewat entitas penghubung.

Dan sering kali entitas penghubung itu **punya atributnya sendiri** — KRS punya nilai dan semester, yang tidak dimiliki mahasiswa maupun mata kuliah.

Menemukan atribut itu adalah tanda pemecahannya benar.` },
      { judul: 'Terjemahkan ke tabel',
        isi: `Aturannya lugas:

- tiap **entitas** → satu tabel
- tiap **atribut** → satu kolom
- relasi **satu-ke-banyak** → kunci asing di sisi "banyak"
- relasi **banyak-ke-banyak** → tabel baru berisi dua kunci asing

Tulis \`CREATE TABLE\`-nya, jalankan, dan lihat apakah rancanganmu bertahan.` },
      { judul: 'Uji dengan pertanyaan nyata',
        isi: `Sebelum menganggapnya selesai, tulis lima pertanyaan yang **harus** bisa dijawab sistemmu — misalnya *"berapa IPK mahasiswa X semester 3?"*

Telusuri di ERD-mu apakah datanya tersedia. Kalau ada satu saja yang tidak bisa dijawab, rancangannya belum lengkap.

Ini jauh lebih murah dilakukan sekarang daripada setelah tabelnya berisi data.` }
    ],
    cek: [
      'Setiap hubungan di ERD-mu sudah ditanya dari dua arah',
      'Tidak ada relasi banyak-ke-banyak yang tersisa tanpa entitas penghubung',
      'Kelima pertanyaan ujimu bisa dijawab dari struktur yang kamu rancang'
    ]
  },
  judulLogicSyntax: 'Bedah Notasi — kenapa digambar begitu',

  konsep: `
**ERD** adalah gambar rancangan basis data, dibuat **sebelum** tabelnya dibikin. Gunanya memindahkan aturan dunia nyata ke atas kertas, di mana kesalahan masih murah diperbaiki. Mengubah garis di ERD butuh sepuluh detik; mengubah struktur tabel yang sudah berisi sejuta baris butuh semalaman.

**Empat komponen yang wajib dikuasai**

- **Entitas** — objek yang datanya ingin disimpan, dan yang bisa dibedakan satu sama lain. Digambar sebagai **persegi panjang**. Contoh: Mahasiswa, Mata Kuliah, Pelanggan. Cirinya: kalau kamu bisa bertanya *"ada berapa?"* dan jawabannya masuk akal, itu kemungkinan entitas.
- **Atribut** — sifat yang melekat pada entitas. Digambar sebagai **elips**. Contoh: NIM, Nama, Alamat.
- **Relasi** — hubungan antarentitas. Digambar sebagai **belah ketupat**, dan namanya sebaiknya **kata kerja**: *mengambil*, *memiliki*, *memesan*.
- **Kardinalitas** — angka yang menempel di garis relasi, menyatakan **berapa banyak** yang boleh terhubung.

**Jenis atribut yang sering ditanyakan**

- **Atribut kunci** — penanda unik. Digarisbawahi. Contoh: <u>NIM</u>.
- **Atribut komposit** — masih bisa dipecah. \`Alamat\` bisa dipecah menjadi Jalan, Kota, Kode Pos.
- **Atribut multinilai** — satu entitas boleh punya beberapa nilai sekaligus. Satu mahasiswa bisa punya dua nomor telepon. Digambar dengan **elips ganda**.
- **Atribut turunan** — bisa dihitung dari atribut lain, jadi sebenarnya tidak perlu disimpan. \`Umur\` diturunkan dari \`TanggalLahir\`. Digambar dengan **elips putus-putus**.

**Kardinalitas — bagian yang paling menentukan**

- **One-to-One (1:1)** — satu berbanding satu. Satu orang punya satu KTP, dan satu KTP milik satu orang.
- **One-to-Many (1:N)** — satu berbanding banyak. Satu dosen membimbing banyak mahasiswa, tetapi satu mahasiswa dibimbing satu dosen. **Ini yang paling sering muncul.**
- **Many-to-Many (M:N)** — banyak berbanding banyak. Satu mahasiswa mengambil banyak mata kuliah, dan satu mata kuliah diambil banyak mahasiswa.

**Aturan mengubah ERD menjadi tabel**

Inilah bagian yang sering ditanyakan di ujian, dan aturannya sebenarnya cuma tiga:

- **1:1** — foreign key boleh ditaruh di salah satu sisi. Pilih sisi yang lebih jarang kosong.
- **1:N** — foreign key **selalu ditaruh di sisi "banyak"**. Satu dosen membimbing banyak mahasiswa, maka \`kode_dosen\` ditaruh di tabel **mahasiswa**. Kalau dibalik, tabel dosen harus memuat banyak NIM dalam satu kolom — dan itu langsung melanggar 1NF.
- **M:N** — **wajib membuat tabel ketiga**. Tidak ada pilihan lain. Tabel penghubung ini memuat foreign key dari kedua sisi, dan biasanya keduanya sekaligus menjadi primary key gabungan. Tabel KRS adalah contoh klasiknya.

Aturan 1:N di atas layak dihafalkan, karena setengah kesalahan rancangan pemula berasal dari menaruh foreign key di sisi yang salah.
`,

  logicSyntax: [
    {
      bahasa: 'sql',
      kode: '-- ERD:  Dosen  1 ----< membimbing >---- N  Mahasiswa\n--\n-- Foreign key ditaruh di sisi BANYAK, yaitu mahasiswa\n\nCREATE TABLE dosen (\n  nip  CHAR(10) NOT NULL,\n  nama VARCHAR(50) NOT NULL,\n  PRIMARY KEY (nip)\n);\n\nCREATE TABLE mahasiswa (\n  nim         CHAR(10) NOT NULL,\n  nama        VARCHAR(50) NOT NULL,\n  nip_pembimbing CHAR(10) NULL,\n  PRIMARY KEY (nim),\n  FOREIGN KEY (nip_pembimbing) REFERENCES dosen(nip)\n);',
      penjelasan: `
Perhatikan di mana \`nip_pembimbing\` diletakkan: di tabel **mahasiswa**, yaitu sisi "banyak".

Kenapa harus begitu? Coba bayangkan kebalikannya. Kalau foreign key ditaruh di tabel \`dosen\`, satu baris dosen harus menampung NIM semua mahasiswa bimbingannya. Kolomnya jadi berisi \`"A001, A002, A003"\` — satu sel memuat banyak nilai. Itu melanggar aturan paling dasar basis data relasional, yaitu **setiap sel hanya boleh berisi satu nilai**, dan mencarinya pun jadi mimpi buruk.

Sebaliknya, di sisi banyak tiap baris cuma butuh **satu** nilai: satu mahasiswa punya satu pembimbing. Muat sempurna dalam satu kolom.

Cara cepat mengingatnya: **"foreign key ikut yang banyak"**, atau **"anak menunjuk ke induk"**. Mahasiswa (anak) menyimpan NIP induknya, bukan sebaliknya.

Perhatikan juga \`nip_pembimbing\` sengaja dibuat \`NULL\`. Itu keputusan sadar: mahasiswa baru boleh saja belum punya pembimbing. Kalau ditulis \`NOT NULL\`, setiap mahasiswa **wajib** langsung punya pembimbing saat pertama kali dicatat — dan itu belum tentu sesuai kenyataan.
`
    },
    {
      bahasa: 'sql',
      kode: '-- ERD:  Mahasiswa  M ----< mengambil >---- N  MataKuliah\n--\n-- M:N tidak bisa langsung. WAJIB tabel ketiga.\n\nCREATE TABLE krs (\n  nim     CHAR(10) NOT NULL,\n  kode_mk CHAR(6)  NOT NULL,\n  nilai   CHAR(1)  NULL,\n  PRIMARY KEY (nim, kode_mk),\n  FOREIGN KEY (nim)     REFERENCES mahasiswa(nim),\n  FOREIGN KEY (kode_mk) REFERENCES mata_kuliah(kode_mk)\n);',
      penjelasan: `
Relasi banyak-ke-banyak **tidak bisa diwujudkan langsung** dengan foreign key. Coba saja: mau ditaruh di mana? Di tabel mahasiswa, satu baris harus menampung banyak kode mata kuliah. Di tabel mata kuliah, satu baris harus menampung banyak NIM. Dua-duanya melanggar aturan satu sel satu nilai.

Jalan keluarnya hanya satu: **memecahnya menjadi dua relasi 1:N** lewat tabel di tengah. Tabel \`krs\` ini punya beberapa nama: tabel penghubung, tabel asosiatif, atau *junction table*.

Perhatikan **\`PRIMARY KEY (nim, kode_mk)\`** — gabungan dua kolom. Ini bukan sekadar kerapian, melainkan aturan bisnis yang ditegakkan DBMS: **satu mahasiswa tidak boleh mengambil mata kuliah yang sama dua kali dalam satu KRS**. Kalau ada yang mencoba, MySQL menolak dengan *"Duplicate entry"*.

Kolom **\`nilai\`** menunjukkan hal penting lain: tabel penghubung sering punya atribut sendiri. Nilai bukan milik mahasiswa saja, bukan milik mata kuliah saja — ia milik **pasangan** keduanya. Atribut semacam ini disebut **atribut relasi**, dan tempatnya memang di tabel penghubung. Contoh lain: tanggal pinjam pada relasi anggota-buku, jumlah pada relasi pesanan-barang.
`
    },
    {
      bahasa: 'sql',
      kode: '-- Atribut multinilai: satu mahasiswa boleh punya banyak nomor HP\n--\n-- SALAH -- satu sel memuat banyak nilai\n-- mahasiswa(nim, nama, no_hp)  ->  "0812..., 0813..."\n\n-- BENAR -- pecah jadi tabel sendiri\nCREATE TABLE mahasiswa_hp (\n  nim   CHAR(10)    NOT NULL,\n  no_hp VARCHAR(15) NOT NULL,\n  PRIMARY KEY (nim, no_hp),\n  FOREIGN KEY (nim) REFERENCES mahasiswa(nim)\n);',
      penjelasan: `
Atribut multinilai punya satu penyelesaian baku: **jadikan tabel sendiri**.

Godaan pemula biasanya dua-duanya buruk:

- Menyimpannya dalam satu kolom dipisah koma. Mencari siapa pemilik nomor tertentu jadi harus menyisir teks, tidak bisa diindeks, dan menambah satu nomor berarti membaca-mengubah-menulis ulang seluruh isi sel.
- Membuat kolom \`no_hp1\`, \`no_hp2\`, \`no_hp3\`. Kelihatan rapi sampai ada yang punya nomor keempat. Selain itu mencari satu nomor berarti memeriksa tiga kolom sekaligus dengan \`OR\`, dan kebanyakan barisnya akan berisi NULL.

Dengan tabel terpisah, jumlah nomor jadi tak terbatas, pencariannya satu baris kueri, dan tidak ada kolom terbuang.

Perhatikan primary key-nya \`(nim, no_hp)\` — gabungan. Artinya satu mahasiswa boleh punya banyak nomor, tetapi **tidak boleh mendaftarkan nomor yang sama dua kali**. Sekali lagi, aturan dunia nyata ditegakkan lewat pemilihan kunci.
`
    }
  ],

  kode: {
    sql: String.raw`-- ============================================
-- Dari ERD ke tabel: kasus akademik lengkap
-- ============================================
--
-- ERD yang dirancang:
--
--   Dosen ---1---< membimbing >---N--- Mahasiswa
--   Mahasiswa ---M---< mengambil >---N--- MataKuliah
--
-- Aturan yang dipakai:
--   1:N  -> foreign key di sisi banyak
--   M:N  -> buat tabel ketiga

CREATE TABLE dosen (
  nip  CHAR(10)    NOT NULL,
  nama VARCHAR(50) NOT NULL,
  PRIMARY KEY (nip)
);

CREATE TABLE mata_kuliah (
  kode_mk CHAR(6)     NOT NULL,
  nama_mk VARCHAR(50) NOT NULL,
  sks     INT         NOT NULL,
  PRIMARY KEY (kode_mk)
);

-- Relasi 1:N -> nip_pembimbing ikut ke sisi banyak
CREATE TABLE mahasiswa (
  nim            CHAR(10)    NOT NULL,
  nama           VARCHAR(50) NOT NULL,
  tanggal_lahir  DATE        NULL,
  nip_pembimbing CHAR(10)    NULL,
  PRIMARY KEY (nim),
  FOREIGN KEY (nip_pembimbing) REFERENCES dosen(nip)
);

-- Relasi M:N -> tabel penghubung, dengan atribut relasi sendiri
CREATE TABLE krs (
  nim     CHAR(10) NOT NULL,
  kode_mk CHAR(6)  NOT NULL,
  nilai   CHAR(1)  NULL,
  PRIMARY KEY (nim, kode_mk),
  FOREIGN KEY (nim)     REFERENCES mahasiswa(nim),
  FOREIGN KEY (kode_mk) REFERENCES mata_kuliah(kode_mk)
);

-- Atribut multinilai -> tabel sendiri
CREATE TABLE mahasiswa_hp (
  nim   CHAR(10)    NOT NULL,
  no_hp VARCHAR(15) NOT NULL,
  PRIMARY KEY (nim, no_hp),
  FOREIGN KEY (nim) REFERENCES mahasiswa(nim)
);

-- Isi secukupnya; krs hanya menerima nim dan kode_mk yang sudah terdaftar
INSERT INTO mahasiswa VALUES ('A1B024001', 'Haikal', '2006-03-14', NULL);
INSERT INTO mata_kuliah VALUES ('MK001', 'Basis Data', 3);

-- Membuktikan kunci gabungan menolak KRS ganda
INSERT INTO krs VALUES ('A1B024001', 'MK001', NULL);
INSERT INTO krs VALUES ('A1B024001', 'MK001', NULL);   -- DITOLAK

-- Atribut turunan tidak disimpan, tapi dihitung saat dibutuhkan
SELECT nama, TIMESTAMPDIFF(YEAR, tanggal_lahir, CURDATE()) AS umur
FROM mahasiswa;`
  },

  output: `MariaDB [akademik]> INSERT INTO krs VALUES ('A1B024001', 'MK001', NULL);
Query OK, 1 row affected (0.004 sec)

MariaDB [akademik]> INSERT INTO krs VALUES ('A1B024001', 'MK001', NULL);
ERROR 1062 (23000): Duplicate entry 'A1B024001-MK001' for key 'PRIMARY'

MariaDB [akademik]> SELECT nama, TIMESTAMPDIFF(YEAR, tanggal_lahir, CURDATE()) AS umur
    -> FROM mahasiswa;
+--------+------+
| nama   | umur |
+--------+------+
| Haikal |   20 |
+--------+------+
1 row in set (0.001 sec)`,

  proyek: [
    {
      nama: 'Musisi yang tidak terhubung ke albumnya (Praktikum Basis Data, pertemuan 1)',
      isi: `Tes akhir pertemuan pertama meminta ERD dunia musik diubah menjadi tabel. Jawabanku lima tabel: Musisi, Singer, Album, Gedung, dan Promotor, masing-masing dengan kolomnya sendiri.

Dibaca lagi sekarang, semua bendanya ada, tetapi **hubungannya hilang**. Tidak ada satu pun foreign key. Dari lima tabel itu kita tidak bisa menjawab "album ini milik siapa?" atau "konsernya di gedung mana?". Garis-garis di ERD tidak ikut diterjemahkan.

Aturan yang membantu: setiap **belah ketupat** harus meninggalkan jejak di tabel. Hubungan satu-ke-banyak menjadi kolom foreign key di sisi "banyak". Hubungan banyak-ke-banyak menjadi tabel baru. Kalau jumlah garis di diagram lebih banyak daripada jumlah foreign key, ada yang tertinggal.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menaruh foreign key di sisi "satu" pada relasi one-to-many.',
      kenapa: 'Sisi "satu" jadi harus menampung banyak nilai dalam satu sel, misalnya kolom di tabel dosen berisi daftar NIM dipisah koma. Ini melanggar aturan satu sel satu nilai, membuat pencarian tidak bisa memakai indeks, dan menambah satu mahasiswa berarti menyunting teks di dalam sel. Kesalahan ini terasa wajar karena secara bahasa "dosen memiliki mahasiswa" terdengar seperti dosen yang harus menyimpan daftarnya.',
      benar: 'Foreign key selalu di sisi banyak. Ingat "anak menunjuk ke induk": mahasiswa menyimpan NIP pembimbingnya.'
    },
    {
      salah: 'Mencoba menghubungkan relasi many-to-many langsung dengan foreign key di kedua tabel.',
      kenapa: 'Tidak ada susunan yang berhasil. Menaruh kode mata kuliah di tabel mahasiswa memaksa satu sel memuat banyak kode, dan sebaliknya juga sama. Selain itu tidak ada tempat untuk menyimpan atribut milik pasangan, seperti nilai atau tanggal ambil.',
      benar: 'Selalu buat tabel penghubung dengan primary key gabungan dari kedua foreign key. Atribut milik pasangan diletakkan di tabel itu.'
    },
    {
      salah: 'Menyimpan atribut turunan seperti umur atau total_harga sebagai kolom biasa.',
      kenapa: 'Nilainya langsung basi. Umur bertambah tiap tahun tanpa ada yang memperbaruinya, dan total_harga tidak ikut berubah saat salah satu item pesanan disunting. Basis data jadi memuat dua kebenaran yang bertentangan, dan yang salah justru yang lebih sering dibaca orang.',
      benar: 'Simpan yang mendasar saja, yaitu tanggal_lahir dan harga satuan, lalu hitung saat dibutuhkan lewat SELECT. Kalau perhitungannya berat dan sering dipakai, barulah pertimbangkan view.'
    },
    {
      salah: 'Menamai relasi dengan kata benda, misalnya belah ketupat diberi nama "KRS" atau "Data".',
      kenapa: 'Relasi menyatakan tindakan atau keterhubungan, sehingga nama kata benda membuat ERD sulit dibaca sebagai kalimat. Diagram yang baik bisa dibaca lurus: "Mahasiswa mengambil MataKuliah". Kalau belah ketupatnya bernama "KRS", kalimatnya jadi "Mahasiswa KRS MataKuliah" yang tidak berarti apa-apa.',
      benar: 'Beri nama relasi dengan kata kerja: mengambil, membimbing, memesan, meminjam. Nama tabel hasilnya boleh saja tetap krs.'
    },
    {
      salah: 'Menjadikan nama orang sebagai primary key karena terlihat unik di data contoh.',
      kenapa: 'Unik pada sepuluh baris pertama tidak berarti unik selamanya. Begitu ada dua orang bernama sama, penyisipan ditolak dan tidak ada jalan keluar selain mengubah struktur tabel yang sudah berisi data. Nama juga bisa berubah karena pernikahan atau koreksi ejaan, sedangkan primary key idealnya tidak pernah berubah karena dirujuk banyak tabel lain.',
      benar: 'Pakai kode yang memang dirancang unik dan tidak berubah, seperti NIM atau NIP. Kalau tidak ada, buat kolom id tersendiri.'
    }
  ],

  analogi: `Bayangkan kamu merancang denah rumah sebelum membangunnya.

**Entitas** adalah ruangan: kamar, dapur, garasi. **Atribut** adalah sifat ruangan: luas, jumlah jendela. **Relasi** adalah pintu yang menghubungkan ruangan. **Kardinalitas** adalah keterangan berapa ruangan yang bisa dicapai lewat pintu itu.

Kenapa denah digambar dulu? Karena memindahkan tembok di kertas cukup dengan penghapus, sementara memindahkan tembok yang sudah berdiri butuh palu, tukang, dan uang.

Untuk kardinalitas, pakai cara bertanya dua arah — dan **wajib dua-duanya**, karena inilah yang menentukan bentuk tabelmu:

- *"Satu dosen membimbing berapa mahasiswa?"* → banyak
- *"Satu mahasiswa dibimbing berapa dosen?"* → satu

Satu jawaban "banyak" dan satu "satu" berarti **1:N**. Kalau kedua jawabannya "banyak", itu **M:N** dan kamu langsung tahu harus menyiapkan tabel ketiga. Kalau dua-duanya "satu", itu **1:1** dan patut dicurigai — sering kali dua entitas itu sebenarnya bisa digabung jadi satu tabel saja.`,

  latihan: [
    'Sebuah perusahaan punya beberapa departemen; setiap departemen punya banyak karyawan; setiap karyawan bekerja pada satu departemen. Gambarkan ERD-nya lengkap dengan entitas, atribut, relasi, dan kardinalitas, lalu tuliskan CREATE TABLE-nya.',
    'Tentukan kardinalitas untuk tiap pasangan berikut dengan cara bertanya dua arah: Penulis-Buku, Pasien-RekamMedis, Kelas-Siswa, Pesanan-Produk.',
    'Perpustakaan: satu anggota boleh meminjam banyak buku, satu judul buku boleh dipinjam banyak anggota pada waktu berbeda, dan tiap peminjaman punya tanggal pinjam serta tanggal kembali. Rancang tabelnya dan jelaskan kenapa tanggal pinjam harus berada di tabel penghubung.',
    'Diberikan tabel karyawan(nip, nama, no_telp) yang kolom no_telp-nya berisi "0812xxx, 0813xxx". Jelaskan tiga kerugian nyata dari bentuk ini, lalu perbaiki rancangannya.',
    'Kapan relasi 1:1 sebaiknya tetap dipisah menjadi dua tabel, dan kapan sebaiknya digabung jadi satu tabel? Beri satu contoh untuk masing-masing keadaan.'
  ],
  kunci: [
    {
      petunjuk: 'Relasi satu ke banyak: kunci tamunya ada di sisi banyak.',
      jawab: `Entitasnya **departemen** (kode, nama) dan **karyawan** (nip, nama, tanggal masuk). Relasinya *memiliki*, dengan kardinalitas 1 di departemen dan N di karyawan.

\`Departemen ---1---< memiliki >---N--- Karyawan\``,
      bahasa: 'sql',
      kode: `CREATE TABLE departemen (
  kode_dept CHAR(4) PRIMARY KEY,
  nama      VARCHAR(50) NOT NULL
);
CREATE TABLE karyawan (
  nip       CHAR(8) PRIMARY KEY,
  nama      VARCHAR(50) NOT NULL,
  tgl_masuk DATE NULL,
  kode_dept CHAR(4) NOT NULL,
  FOREIGN KEY (kode_dept) REFERENCES departemen(kode_dept)
);
SHOW TABLES;`,
      keluaran: `+-------------------+
| Tables_in_latihan |
+-------------------+
| departemen        |
| karyawan          |
+-------------------+`,
      catatan: `\`NOT NULL\` pada \`kode_dept\` menyatakan bahwa setiap karyawan **wajib** punya departemen.`
    },
    {
      petunjuk: 'Untuk tiap pasangan tanyakan: satu A punya berapa B? Satu B punya berapa A?',
      jawab: `| Pasangan | Dari kiri | Dari kanan | Hasil |
|---|---|---|---|
| Penulis – Buku | satu penulis, banyak buku | satu buku, bisa banyak penulis | M:N |
| Pasien – RekamMedis | satu pasien, satu berkas | satu berkas, satu pasien | 1:1 |
| Kelas – Siswa | satu kelas, banyak siswa | satu siswa, satu kelas | 1:N |
| Pesanan – Produk | satu pesanan, banyak produk | satu produk, banyak pesanan | M:N |

Jawabannya bergantung aturan tempatnya. Kalau RekamMedis berarti satu catatan per **kunjungan**, relasinya menjadi 1:N. Karena itu tulis anggapanmu di samping ERD.`
    },
    {
      petunjuk: 'Tanggal pinjam milik siapa: anggotanya, bukunya, atau pertemuan keduanya?',
      bahasa: 'sql',
      kode: `CREATE TABLE anggota (id_anggota INT PRIMARY KEY, nama VARCHAR(50) NOT NULL);
CREATE TABLE buku (kode_buku CHAR(5) PRIMARY KEY, judul VARCHAR(80) NOT NULL);
CREATE TABLE peminjaman (
  id_anggota  INT NOT NULL,
  kode_buku   CHAR(5) NOT NULL,
  tgl_pinjam  DATE NOT NULL,
  tgl_kembali DATE NULL,
  PRIMARY KEY (id_anggota, kode_buku, tgl_pinjam),
  FOREIGN KEY (id_anggota) REFERENCES anggota(id_anggota),
  FOREIGN KEY (kode_buku)  REFERENCES buku(kode_buku)
);
INSERT INTO anggota VALUES (1, 'Rina');
INSERT INTO buku VALUES ('B001', 'Dasar SQL');
INSERT INTO peminjaman VALUES (1, 'B001', '2026-01-10', '2026-01-17'), (1, 'B001', '2026-03-02', NULL);
SELECT * FROM peminjaman;`,
      keluaran: `+------------+-----------+------------+-------------+
| id_anggota | kode_buku | tgl_pinjam | tgl_kembali |
+------------+-----------+------------+-------------+
|          1 | B001      | 2026-01-10 | 2026-01-17  |
|          1 | B001      | 2026-03-02 | NULL        |
+------------+-----------+------------+-------------+`,
      catatan: `Kalau \`tgl_pinjam\` ditaruh di tabel anggota, seorang anggota hanya punya satu tanggal untuk semua bukunya. Kalau ditaruh di tabel buku, buku itu hanya bisa punya satu peminjaman. Tanggal itu ada karena **pertemuan** keduanya, jadi tempatnya di tabel penghubung. Ia juga ikut menjadi kunci supaya orang yang sama boleh meminjam buku yang sama lagi.`
    },
    {
      petunjuk: 'Coba tulis kueri "siapa pemilik nomor 0813xxx?" pada bentuk itu.',
      jawab: `Kerugiannya:

- **Mencari** harus memakai \`LIKE '%0813%'\`, yang lambat dan bisa salah tangkap
- **Mengubah atau menghapus satu nomor** berarti membongkar teksnya di program
- **Tidak bisa dijaga**: \`UNIQUE\`, panjang, dan format nomor tidak bisa diperiksa per nomor

Perbaikannya, satu nomor satu baris:`,
      bahasa: 'sql',
      kode: `CREATE TABLE karyawan (nip CHAR(5) PRIMARY KEY, nama VARCHAR(50) NOT NULL);
CREATE TABLE telepon_karyawan (
  nip     CHAR(5) NOT NULL,
  no_telp VARCHAR(15) NOT NULL,
  PRIMARY KEY (nip, no_telp),
  FOREIGN KEY (nip) REFERENCES karyawan(nip) ON DELETE CASCADE
);
INSERT INTO karyawan VALUES ('K01', 'Rina');
INSERT INTO telepon_karyawan VALUES ('K01', '0812000111'), ('K01', '0813000222');
SELECT k.nama FROM karyawan k JOIN telepon_karyawan t ON t.nip = k.nip WHERE t.no_telp = '0813000222';`,
      keluaran: `+------+
| nama |
+------+
| Rina |
+------+`
    },
    {
      petunjuk: 'Tanyakan: apakah bagian keduanya selalu ada, dan apakah semua orang boleh melihatnya?',
      jawab: `**Dipisah** kalau bagiannya jarang terisi, besar, atau rahasia. Contoh: \`karyawan\` dan \`data_medis_karyawan\`. Hanya sebagian yang terisi, dan aksesnya bisa dibatasi per tabel.

**Digabung** kalau keduanya selalu ada dan selalu dibaca bersama. Contoh: \`warga\` dan \`nik\`. Memisahkannya hanya menambah JOIN tanpa untung apa pun.

Kalau dipisah, jadikan kunci tamunya \`UNIQUE\` (atau sekaligus primary key). Tanpa itu, relasinya diam-diam menjadi 1:N.`
    }
  ]
});

TOPICS.push({
  id: 'basdat-normalisasi',
  judul: 'Normalisasi (1NF, 2NF, 3NF)',
  kategori: 'basis-data',
  tag: ['normalisasi', '1NF', '2NF', '3NF', 'anomali', 'ketergantungan fungsional'],
  ringkas: 'Memecah tabel gemuk supaya satu fakta hanya disimpan di satu tempat.',

  fungsi: `**Menyusun tabel supaya satu fakta hanya disimpan di satu tempat.**

Kalau nama dosen tersimpan di lima puluh baris, mengubah namanya berarti mengubah lima puluh baris — dan kalau satu terlewat, basis datamu memuat dua kebenaran yang bertentangan.

Terpakai di:

- **Merancang tabel** yang tidak menyulitkan setahun kemudian
- **Memperbaiki basis data warisan** yang datanya sudah kacau
- **Bab perancangan** laporan tugas akhir — hampir selalu diminta menunjukkan tahapan 1NF sampai 3NF
- **Data Warehouse** di Data Mining — di sana justru sengaja **di-denormalisasi**, dan kamu perlu tahu bedanya untuk mengerti kenapa

Tiga anomali yang dicegahnya, dan semuanya nyata:

- **Anomali pembaruan** — mengubah satu fakta menuntut banyak baris diubah
- **Anomali penyisipan** — tidak bisa mencatat dosen baru sebelum ia punya mahasiswa
- **Anomali penghapusan** — menghapus mahasiswa terakhir ikut menghapus data dosennya`,

  feynman: {
    inti: `Kamu menulis alamat seorang teman di sepuluh undangan. Lalu ia pindah rumah. Kalau hanya sembilan undangan yang dibetulkan, sekarang ada **dua alamat** dan tidak ada yang tahu mana yang benar.

Normalisasi mencegahnya dengan satu prinsip: **satu fakta, satu tempat**. Alamat ditulis sekali di buku alamat, dan undangan cukup menunjuk ke sana. Cara mengujinya: untuk setiap kolom, tanyakan "ini keterangan tentang siapa?" Kalau jawabannya bukan tentang kunci tabel itu, kolomnya salah alamat.`,
    istilah: [
      { awam: 'satu kotak satu nilai', teknis: '1NF (nilai atomik)' },
      { awam: 'keterangan tentang seluruh kunci, bukan separuhnya', teknis: '2NF' },
      { awam: 'keterangan tentang kunci, bukan tentang keterangan lain', teknis: '3NF' },
      { awam: 'kolom A menentukan kolom B', teknis: 'ketergantungan fungsional' },
      { awam: 'memecah tanpa kehilangan hubungan', teknis: 'dekomposisi lossless' }
    ],
    uji: [
      'Kenapa tabel dengan primary key satu kolom otomatis memenuhi 2NF setelah 1NF?',
      'Apa itu ketergantungan transitif? Beri contoh dengan pemasok dan alamatnya.',
      'Bagaimana cara memastikan pemecahan tabel tidak menghilangkan informasi?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa mengubah satu tabel berantakan menjadi bentuk 3NF, dan bisa menunjukkan anomali apa yang hilang di tiap tahap.`,
    alat: [
      'DBMS apa pun',
      'Kertas untuk mencatat ketergantungan fungsional'
    ],
    langkah: [
      { judul: 'Mulai dari tabel yang sengaja berantakan',
        isi: `Buat satu tabel yang memuat semuanya sekaligus: NIM, nama mahasiswa, daftar mata kuliah dalam satu kolom, nama dosen, dan ruang.

Isi sepuluh baris. Kamu akan langsung melihat nama dosen yang sama muncul berkali-kali.

Bekerja dari contoh yang buruk membuat perbaikannya masuk akal, bukan sekadar aturan yang dihafal.` },
      { judul: 'Capai 1NF: buang nilai jamak',
        isi: `Kolom yang berisi \`"Basdat, Alpro, Jarkom"\` melanggar 1NF.

Pecah menjadi **satu baris per mata kuliah**. Tabelnya jadi lebih panjang, dan itu memang benar — nilai jamak dalam satu sel membuat pencarian dan penggabungan mustahil dilakukan dengan SQL.

Tandanya kamu melanggar 1NF: kamu berpikir memakai \`LIKE '%Basdat%'\` untuk mencari.` },
      { judul: 'Tulis ketergantungan fungsionalnya',
        isi: `Untuk tiap kolom, tanyakan: **kolom mana yang menentukan nilainya?**

- \`NIM → nama_mahasiswa\`
- \`kode_mk → nama_mk, sks\`
- \`NIM, kode_mk → nilai\`

Daftar ini yang menentukan langkah berikutnya. Menuliskannya sepuluh menit menghemat berjam-jam menebak.` },
      { judul: 'Capai 2NF: buang ketergantungan sebagian',
        isi: `Kalau kunci utamanya gabungan (\`NIM, kode_mk\`), maka kolom yang cuma bergantung pada **sebagian** kunci harus pindah.

\`nama_mahasiswa\` hanya butuh \`NIM\`, bukan keduanya. Jadi ia pindah ke tabel \`mahasiswa\`.

\`nama_mk\` hanya butuh \`kode_mk\`. Pindah ke tabel \`matakuliah\`.

Yang tersisa di tabel penghubung adalah yang benar-benar butuh keduanya: **nilai**.` },
      { judul: 'Capai 3NF: buang ketergantungan transitif',
        isi: `Kalau \`kode_mk → kode_dosen\` dan \`kode_dosen → nama_dosen\`, maka \`nama_dosen\` bergantung pada kunci **secara tidak langsung**.

Pindahkan ke tabel \`dosen\` sendiri.

Uji cepatnya: **setiap kolom bukan-kunci harus bergantung pada kunci, seluruh kunci, dan tidak pada apa pun selain kunci.**` },
      { judul: 'Buktikan anomalinya benar-benar hilang',
        isi: `Sekarang lakukan ketiga hal yang tadinya bermasalah:

- **ubah nama dosen** — sekarang cukup satu baris
- **tambah dosen baru** yang belum mengajar — sekarang bisa
- **hapus satu-satunya mahasiswa** di sebuah kelas — data dosennya tetap ada

Ketiganya adalah bukti langsung bahwa normalisasinya berhasil, dan jauh lebih meyakinkan daripada mengatakan "sudah 3NF".` },
      { judul: 'Ketahui kapan sengaja tidak dinormalisasi',
        isi: `Normalisasi menambah jumlah \`JOIN\`, dan \`JOIN\` punya biaya.

Untuk **laporan dan analisis** yang dibaca jauh lebih sering daripada ditulis, data sering sengaja digabung kembali. Itu disebut **denormalisasi**, dan ia bukan kesalahan — ia pertukaran yang disadari.

Aturannya: **normalisasi dulu sampai 3NF, denormalisasi belakangan kalau memang terbukti lambat.**` }
    ],
    cek: [
      'Tidak ada sel yang berisi lebih dari satu nilai',
      'Mengubah nama seorang dosen hanya menyentuh satu baris',
      'Kamu bisa menambahkan dosen baru yang belum mengajar mata kuliah apa pun'
    ]
  },
  judulLogicSyntax: 'Bedah Kueri — kenapa dipecah begitu',

  konsep: `
**Normalisasi** adalah proses memecah tabel supaya **satu fakta hanya tersimpan di satu tempat**. Itu kalimat kuncinya. Semua aturan 1NF sampai 3NF sebenarnya cuma cara sistematis mencapai keadaan itu.

**Kenapa perlu?** Karena tabel gemuk melahirkan tiga penyakit yang disebut **anomali**:

Bayangkan tabel \`kuliah(nim, nama, kode_mk, nama_mk, dosen, ruang)\`, dengan satu baris untuk tiap mahasiswa di tiap mata kuliah.

- **Anomali pembaruan** — Pak Budi pindah ruang. Karena namanya tertulis di 200 baris, kamu harus mengubah 200 baris. Kalau 3 terlewat, basis datamu memuat dua ruang berbeda untuk mata kuliah yang sama, dan tidak ada cara tahu mana yang benar.
- **Anomali penyisipan** — mata kuliah baru dibuka tetapi belum ada yang mengambil. Kamu tidak bisa mencatatnya, karena tiap baris butuh \`nim\`. Data mata kuliah jadi sandera data mahasiswa.
- **Anomali penghapusan** — mahasiswa terakhir mengundurkan diri dari sebuah mata kuliah. Begitu barisnya dihapus, keterangan mata kuliah itu **ikut lenyap**, padahal mata kuliahnya masih ada.

**Ketergantungan fungsional — alat untuk melihat masalahnya**

Ditulis **A → B**, dibaca *"B bergantung pada A"*, artinya: kalau kamu tahu nilai A, kamu **pasti** tahu nilai B.

- \`nim → nama\` — tahu NIM, pasti tahu namanya. Benar.
- \`kode_mk → nama_mk\` — tahu kode, pasti tahu nama mata kuliahnya. Benar.
- \`nim → kode_mk\` — tahu NIM, pasti tahu mata kuliahnya? **Salah**, satu mahasiswa ambil banyak mata kuliah.

Seluruh normalisasi adalah soal menata ketergantungan ini supaya rapi.

**Tiga tingkat yang wajib dikuasai**

**1NF — semua nilai atomik.** Tidak ada sel yang memuat banyak nilai, tidak ada kelompok kolom berulang seperti \`mk1\`, \`mk2\`, \`mk3\`. Setiap sel berisi tepat satu nilai, dan setiap baris punya pembeda.

**2NF — sudah 1NF, dan tidak ada ketergantungan parsial.** *Ketergantungan parsial* artinya ada kolom yang hanya bergantung pada **sebagian** primary key gabungan. Aturan ini **hanya relevan kalau primary key-nya gabungan**; kalau kuncinya tunggal, 1NF otomatis sudah 2NF. Pada contoh di atas kuncinya \`(nim, kode_mk)\`, sementara \`nama\` cuma bergantung pada \`nim\` saja — itu parsial, dan harus dipisah.

**3NF — sudah 2NF, dan tidak ada ketergantungan transitif.** *Transitif* artinya kolom bukan-kunci bergantung pada kolom bukan-kunci lain. Kalau \`kode_mk → dosen\` dan \`dosen → ruang\`, maka \`ruang\` bergantung pada kunci lewat perantara. Pisahkan \`dosen\` dan \`ruang\` ke tabel sendiri.

Cara menghafal 3NF yang terkenal: **setiap kolom bukan-kunci harus bergantung pada kunci, seluruh kunci, dan tidak pada apa pun selain kunci.** Bagian "pada kunci" adalah 1NF, "seluruh kunci" adalah 2NF, "tidak pada apa pun selain kunci" adalah 3NF.

**Kapan berhenti?** Untuk hampir semua tugas kuliah dan aplikasi biasa, **3NF sudah cukup**. Ada tingkat lebih tinggi (BCNF, 4NF, 5NF) tetapi jarang diperlukan. Sebaliknya, memecah terlalu jauh membuat setiap kueri butuh banyak JOIN dan justru memperlambat — itulah sebabnya sistem pelaporan kadang sengaja **didenormalisasi** kembali.
`,

  logicSyntax: [
    {
      bahasa: 'sql',
      kode: '-- BELUM 1NF: satu sel memuat banyak nilai\n-- nim       | nama   | mata_kuliah\n-- A1B024001 | Haikal | Basis Data, Algoritma\n\n-- SUDAH 1NF: dipecah jadi satu nilai per sel\n-- nim       | nama   | mata_kuliah\n-- A1B024001 | Haikal | Basis Data\n-- A1B024001 | Haikal | Algoritma',
      penjelasan: `
1NF menuntut **satu sel berisi tepat satu nilai**. Bentuk pertama melanggarnya karena \`"Basis Data, Algoritma"\` sebenarnya dua fakta yang dijejalkan jadi satu.

Kenapa ini masalah nyata, bukan sekadar kerapian?

- Mencari siapa saja yang mengambil Basis Data harus memakai pencarian teks \`LIKE '%Basis Data%'\`. Ini tidak bisa memanfaatkan indeks, jadi lambat, dan juga **salah** — mata kuliah bernama "Praktikum Basis Data" akan ikut terjaring.
- Menambah satu mata kuliah berarti membaca isi sel, menyambung teks, lalu menulis ulang. Tiga langkah untuk pekerjaan yang seharusnya satu.
- Menghitung jumlah mata kuliah yang diambil tidak bisa dengan \`COUNT\`; kamu harus menghitung koma.

Bentuk pelanggaran 1NF yang kedua lebih licik: **kolom berulang** seperti \`mk1\`, \`mk2\`, \`mk3\`. Ini kelihatan rapi dan tetap "satu nilai per sel", tetapi tetap salah — jumlah maksimumnya jadi terkunci pada tiga, sebagian besar sel berisi NULL, dan mencari satu mata kuliah berarti memeriksa tiga kolom dengan \`OR\`.

Perhatikan akibat 1NF di bentuk kedua: \`nama\` sekarang **berulang**. Itu memang belum selesai — dan justru itulah yang akan dibereskan 2NF.
`
    },
    {
      bahasa: 'sql',
      kode: '-- Kunci gabungan: (nim, kode_mk)\n-- nama    bergantung hanya pada nim      -> PARSIAL\n-- nama_mk bergantung hanya pada kode_mk  -> PARSIAL\n-- nilai   bergantung pada KEDUANYA       -> penuh, benar\n\n-- 2NF: pisahkan yang parsial ke tabel sendiri\nCREATE TABLE mahasiswa   (nim CHAR(10) PRIMARY KEY, nama VARCHAR(50));\nCREATE TABLE mata_kuliah (kode_mk CHAR(6) PRIMARY KEY, nama_mk VARCHAR(50));\nCREATE TABLE krs (\n  nim CHAR(10), kode_mk CHAR(6), nilai CHAR(1),\n  PRIMARY KEY (nim, kode_mk)\n);',
      penjelasan: `
Cara memeriksa 2NF sebenarnya cuma satu pertanyaan, diajukan ke **setiap** kolom bukan-kunci:

*"Apakah kolom ini butuh **seluruh** primary key untuk ditentukan, atau cukup sebagiannya saja?"*

- \`nama\` — untuk tahu namanya, cukup tahu \`nim\`. \`kode_mk\` tidak berpengaruh sama sekali. **Cukup sebagian → parsial → langgar 2NF.**
- \`nama_mk\` — cukup tahu \`kode_mk\`. **Parsial juga.**
- \`nilai\` — tahu \`nim\` saja tidak cukup, tahu \`kode_mk\` saja juga tidak cukup. Butuh keduanya. **Ini benar, biarkan.**

Perhatikan bahwa \`nilai\` inilah satu-satunya kolom yang memang milik **pasangan**, dan karena itu ia satu-satunya yang berhak tinggal di tabel \`krs\`.

Hasil pemecahan ini persis sama dengan hasil rancangan ERD yang benar untuk relasi M:N. Bukan kebetulan: **ERD yang dirancang baik biasanya sudah menghasilkan tabel ber-3NF.** Normalisasi lebih sering dipakai untuk **memperbaiki** rancangan yang terlanjur salah, atau untuk membuktikan di ujian bahwa rancanganmu sudah benar.

Satu catatan penting: kalau primary key-nya **tunggal**, ketergantungan parsial mustahil terjadi — tidak ada "sebagian kunci" untuk dijadikan penggantung. Jadi tabel ber-1NF dengan kunci tunggal otomatis sudah 2NF.
`
    },
    {
      bahasa: 'sql',
      kode: '-- Tabel mata_kuliah setelah 2NF:\n-- kode_mk | nama_mk    | dosen    | ruang\n-- MK001   | Basis Data | Pak Budi | R.101\n--\n-- kode_mk -> dosen  -> ruang     TRANSITIF, langgar 3NF\n\n-- 3NF: ruang menempel pada dosen, bukan pada mata kuliah\nCREATE TABLE dosen (\n  kode_dosen CHAR(5) PRIMARY KEY,\n  nama_dosen VARCHAR(50),\n  ruang      VARCHAR(10)\n);\nCREATE TABLE mata_kuliah (\n  kode_mk    CHAR(6) PRIMARY KEY,\n  nama_mk    VARCHAR(50),\n  kode_dosen CHAR(5),\n  FOREIGN KEY (kode_dosen) REFERENCES dosen(kode_dosen)\n);',
      penjelasan: `
Ketergantungan **transitif** artinya: kunci menentukan A, lalu A menentukan B. Jadi B bergantung pada kunci **lewat perantara**, bukan langsung.

Di sini \`kode_mk\` menentukan \`dosen\`, dan \`dosen\` menentukan \`ruang\`. Maka \`ruang\` bergantung pada \`kode_mk\` secara tidak langsung.

Kenapa ini merugikan? Karena ruang itu sebenarnya milik **dosen**, bukan milik mata kuliah. Kalau Pak Budi mengajar lima mata kuliah, ruangnya tertulis lima kali. Saat beliau pindah ruang, lima baris harus diubah bersamaan — dan itu persis anomali pembaruan yang ingin kita hindari sejak awal.

Cara memeriksanya juga satu pertanyaan sederhana, diajukan ke setiap kolom bukan-kunci:

*"Kalau aku tahu kolom bukan-kunci yang lain, apakah aku jadi tahu kolom ini?"*

Kalau jawabannya ya, ada ketergantungan transitif dan kolom itu salah tempat.

**Peringatan soal arah ketergantungan.** Kalau ternyata satu mata kuliah selalu diajar di ruang tetap tanpa peduli siapa dosennya, maka \`kode_mk → ruang\` bersifat langsung dan \`ruang\` memang berhak tinggal di tabel \`mata_kuliah\`. Jadi jawabannya **bergantung pada aturan dunia nyata**, bukan pada bentuk tabelnya. Normalisasi tidak bisa dikerjakan hanya dengan melihat data contoh — kamu harus tahu aturannya lebih dulu.
`
    }
  ],

  kode: {
    sql: String.raw`-- ============================================
-- Normalisasi bertahap: dari satu tabel gemuk ke 3NF
-- ============================================

-- ---------- BENTUK AWAL (belum normal) ----------
-- nim       | nama   | mata_kuliah          | dosen    | ruang
-- A1B024001 | Haikal | Basis Data,Algoritma | Pak Budi | R.101
--
-- Masalah: sel "mata_kuliah" memuat dua nilai.

-- ---------- 1NF: pecah nilai jamak ----------
-- nim       | nama   | kode_mk | nama_mk    | dosen    | ruang
-- A1B024001 | Haikal | MK001   | Basis Data | Pak Budi | R.101
-- A1B024001 | Haikal | MK002   | Algoritma  | Pak Andi | R.102
--
-- Sudah atomik, tapi "Haikal" kini berulang.
-- Kunci: (nim, kode_mk)

-- ---------- 2NF: buang ketergantungan parsial ----------
CREATE TABLE mahasiswa (
  nim  CHAR(10)    NOT NULL,
  nama VARCHAR(50) NOT NULL,
  PRIMARY KEY (nim)
);

CREATE TABLE krs (
  nim     CHAR(10) NOT NULL,
  kode_mk CHAR(6)  NOT NULL,
  nilai   CHAR(1)  NULL,          -- hanya ini yang butuh kedua kunci
  PRIMARY KEY (nim, kode_mk)
);

-- ---------- 3NF: buang ketergantungan transitif ----------
-- ruang menempel pada dosen, bukan pada mata kuliah
CREATE TABLE dosen (
  kode_dosen CHAR(5)     NOT NULL,
  nama_dosen VARCHAR(50) NOT NULL,
  ruang      VARCHAR(10) NULL,
  PRIMARY KEY (kode_dosen)
);

CREATE TABLE mata_kuliah (
  kode_mk    CHAR(6)     NOT NULL,
  nama_mk    VARCHAR(50) NOT NULL,
  kode_dosen CHAR(5)     NULL,
  PRIMARY KEY (kode_mk),
  FOREIGN KEY (kode_dosen) REFERENCES dosen(kode_dosen)
);

-- ---------- Pak Budi pindah ruang: cukup SATU baris ----------
UPDATE dosen SET ruang = 'R.205' WHERE kode_dosen = 'D001';

-- ---------- Menyatukan kembali saat dibutuhkan ----------
SELECT m.nama, mk.nama_mk, d.nama_dosen, d.ruang, k.nilai
FROM krs k
JOIN mahasiswa   m  ON k.nim     = m.nim
JOIN mata_kuliah mk ON k.kode_mk = mk.kode_mk
JOIN dosen       d  ON mk.kode_dosen = d.kode_dosen;`
  },

  output: `MariaDB [akademik]> UPDATE dosen SET ruang = 'R.205' WHERE kode_dosen = 'D001';
Query OK, 1 row affected (0.005 sec)
Rows matched: 1  Changed: 1  Warnings: 0

MariaDB [akademik]> SELECT m.nama, mk.nama_mk, d.nama_dosen, d.ruang, k.nilai
    -> FROM krs k
    -> JOIN mahasiswa m ON k.nim = m.nim
    -> JOIN mata_kuliah mk ON k.kode_mk = mk.kode_mk
    -> JOIN dosen d ON mk.kode_dosen = d.kode_dosen;
+--------+------------+------------+-------+-------+
| nama   | nama_mk    | nama_dosen | ruang | nilai |
+--------+------------+------------+-------+-------+
| Haikal | Basis Data | Pak Budi   | R.205 | A     |
| Haikal | Algoritma  | Pak Andi   | R.102 | B     |
+--------+------------+------------+-------+-------+
2 rows in set (0.001 sec)`,

  proyek: [
    {
      nama: 'Dua koreksi di rangkumanku sendiri (Rangkuman Basis Data)',
      isi: `Rangkuman Basis Data-ku memuat latihan: tabel barang dengan KodeBarang, NamaBarang, Kategori, NamaSuplier, dan AlamatSuplier. Jawabannya memecah menjadi Barang dan Supplier, dan itu arahnya benar. Ada dua hal yang perlu dibetulkan.

**Pertama, alasannya.** Rangkuman itu menyebut pemecahan dilakukan untuk 2NF karena alamat pemasok bergantung "secara parsial". Ketergantungan parsial hanya mungkin kalau kuncinya **gabungan**. Di sini kuncinya satu kolom, jadi tabelnya sudah 2NF. Yang terjadi adalah ketergantungan **transitif**: kode barang menentukan pemasok, dan pemasok menentukan alamat. Pemecahannya adalah langkah **3NF**.

**Kedua, hasilnya kehilangan informasi.** Tabel Barang yang baru hanya berisi KodeBarang, NamaBarang, dan Kategori. Kolom pemasoknya ikut terbuang, sehingga kita tidak lagi tahu siapa pemasok pensil. Tabel Barang harus tetap menyimpan NamaSuplier sebagai foreign key.

Uji yang ampuh: setelah memecah, coba gabungkan lagi dengan JOIN. Kalau tabel awalnya tidak bisa dibentuk kembali, pemecahannya keliru.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengecek 2NF pada tabel yang primary key-nya tunggal, lalu bingung mencari ketergantungan parsial.',
      kenapa: 'Ketergantungan parsial hanya mungkin terjadi kalau kuncinya gabungan, karena harus ada "sebagian kunci" untuk digantungi. Mahasiswa sering membuang waktu mencari sesuatu yang secara definisi tidak ada, lalu ragu apakah jawabannya salah.',
      benar: 'Kalau primary key tunggal, tabel yang sudah 1NF otomatis 2NF. Langsung lanjut memeriksa 3NF.'
    },
    {
      salah: 'Menormalisasi berdasarkan data contoh yang kebetulan terlihat, bukan berdasarkan aturan dunia nyata.',
      kenapa: 'Pada sepuluh baris contoh, satu dosen mungkin kebetulan selalu memakai satu ruang, sehingga terlihat ada ketergantungan dosen ke ruang. Padahal aturan sebenarnya bisa saja ruang ditentukan mata kuliah. Rancangan yang dibangun dari kebetulan akan runtuh begitu data sungguhan masuk.',
      benar: 'Tanyakan dulu aturannya: "apakah ruang mengikuti dosen, atau mengikuti mata kuliah?" Baru tentukan ketergantungan fungsionalnya.'
    },
    {
      salah: 'Memecah tabel sampai sejauh mungkin karena mengira makin banyak tabel makin baik.',
      kenapa: 'Setiap pemecahan menambah satu JOIN pada kueri yang membutuhkan data itu. Kueri dengan tujuh JOIN sulit dibaca, sulit dioptimalkan, dan sering lebih lambat daripada tabel yang sedikit gemuk. Normalisasi adalah alat untuk mencegah anomali, bukan lomba memperbanyak tabel.',
      benar: 'Berhenti di 3NF untuk aplikasi biasa. Pecah lebih jauh hanya kalau ada anomali nyata yang benar-benar mengganggu.'
    },
    {
      salah: 'Menganggap kolom yang isinya berulang pasti melanggar normalisasi.',
      kenapa: 'Nilai foreign key memang seharusnya berulang. Kolom kode_dosen di tabel mata_kuliah akan memuat D001 berkali-kali kalau Pak Budi mengajar lima mata kuliah, dan itu benar. Yang dilarang adalah mengulang fakta yang sama, bukan mengulang rujukan.',
      benar: 'Bedakan mengulang rujukan dengan mengulang fakta. Menyimpan kode_dosen berkali-kali itu wajar; menyimpan nama_dosen dan ruang berkali-kali itu masalah.'
    },
    {
      salah: 'Menyebut tabel sudah 3NF tanpa memeriksa 1NF dan 2NF lebih dulu.',
      kenapa: 'Ketiga bentuk normal bertingkat: 3NF mensyaratkan 2NF, dan 2NF mensyaratkan 1NF. Tabel dengan sel berisi nilai jamak tidak mungkin 3NF, sekalipun tidak punya ketergantungan transitif. Jawaban ujian yang langsung melompat ke 3NF biasanya kehilangan nilai di langkah awal.',
      benar: 'Kerjakan berurutan dan tunjukkan tabelnya di tiap tahap: 1NF dulu, lalu 2NF, baru 3NF.'
    }
  ],

  analogi: `Bayangkan buku alamat yang ditulis tangan.

Awalnya kamu menulis satu baris per kiriman paket: nama penerima, alamat lengkap, isi paket, tanggal. Praktis, sampai orang yang sama kirim paket lima puluh kali — alamatnya tertulis lima puluh kali.

Lalu dia pindah rumah. Sekarang kamu harus mencari lima puluh baris dan memperbaikinya satu per satu. Yang terlewat akan mengirim paket ke alamat lama selamanya. **Itu anomali pembaruan.**

Kamu kenal orang baru, tapi belum pernah kirim paket ke dia. Tidak ada tempat menulis alamatnya, karena tiap baris wajib berisi paket. **Itu anomali penyisipan.**

Kamu hapus catatan paket terakhir seseorang, dan alamatnya ikut hilang padahal orangnya masih ada. **Itu anomali penghapusan.**

Jalan keluarnya persis normalisasi: **buat dua buku**. Satu buku alamat, satu buku pengiriman yang cuma menulis nomor orangnya. Pindah rumah cukup diperbaiki di satu tempat, orang baru bisa dicatat tanpa paket, dan menghapus catatan paket tidak menghapus orangnya.

Tapi jangan kebablasan. Kalau kamu bikin buku terpisah untuk nama jalan, buku lain untuk kota, dan buku lain lagi untuk kode pos, mencari satu alamat lengkap butuh membuka empat buku sekaligus. **Itu sebabnya berhenti di 3NF.**`,

  latihan: [
    'Tabel berikut belum normal: barang(kode_barang, nama_barang, kategori, nama_suplier, alamat_suplier). Tuliskan ketergantungan fungsionalnya, lalu normalisasikan sampai 3NF dengan menunjukkan tabel di setiap tahap.',
    'Jelaskan kenapa tabel dengan primary key tunggal yang sudah 1NF otomatis memenuhi 2NF. Gunakan definisi ketergantungan parsial dalam jawabanmu.',
    'Diberikan pesanan(no_pesanan, kode_produk, jumlah, harga_satuan, nama_produk, total). Tentukan kolom mana yang melanggar 2NF, mana yang melanggar 3NF, dan mana yang sebenarnya tidak boleh disimpan sama sekali.',
    'Buat satu contoh nyata di mana denormalisasi justru menguntungkan, lalu jelaskan risiko yang kamu terima sebagai gantinya.',
    'Tabel karyawan(nip, nama, kode_dept, nama_dept, kota_dept) berada di 2NF. Buktikan ia melanggar 3NF dengan menunjukkan rantai ketergantungannya, lalu perbaiki.'
  ],
  kunci: [
    {
      petunjuk: 'Apa yang menentukan alamat suplier: kode barangnya, atau nama supliernya?',
      jawab: `Ketergantungannya:

- kode_barang → nama_barang, kategori, nama_suplier
- nama_suplier → alamat_suplier

**1NF**: sudah terpenuhi, karena setiap sel berisi satu nilai.

**2NF**: sudah terpenuhi, karena kuncinya hanya satu kolom.

**3NF**: belum. Ada rantai kode_barang → nama_suplier → alamat_suplier. Pecah menjadi:

- suplier(**kode_suplier**, nama_suplier, alamat_suplier)
- barang(**kode_barang**, nama_barang, kategori, *kode_suplier*)

\`kode_suplier\` ditambahkan karena nama tidak cocok menjadi kunci: bisa kembar dan bisa berubah.`
    },
    {
      petunjuk: 'Parsial artinya bergantung pada **sebagian** kunci.',
      jawab: `2NF dilanggar kalau ada kolom bukan kunci yang bergantung pada *sebagian* primary key. Kalau kuncinya hanya satu kolom, tidak ada "sebagian": pilihannya cuma bergantung pada seluruh kunci, atau tidak sama sekali. Jadi ketergantungan parsial tidak mungkin terjadi, dan tabelnya otomatis 2NF.

Lebih teliti lagi, syaratnya berlaku untuk **semua** candidate key. Kalau tabel itu juga punya candidate key gabungan, periksa juga yang itu.`
    },
    {
      petunjuk: 'Kuncinya (no_pesanan, kode_produk). Tanyai setiap kolom: kamu butuh kedua kunci, atau cukup satu?',
      jawab: `- **Melanggar 2NF**: \`nama_produk\`, karena cukup ditentukan oleh \`kode_produk\`. Pindahkan ke tabel produk.
- **Melanggar 3NF, dan tidak perlu disimpan**: \`total\`, karena selalu bisa dihitung dari \`jumlah × harga_satuan\`. Ia bergantung pada kolom bukan kunci. Kalau disimpan, suatu saat tidak cocok dengan hitungannya.
- **\`jumlah\`** benar di tempatnya, karena butuh kedua kunci.
- **\`harga_satuan\`** tergantung artinya. Kalau berarti harga katalog, ia milik tabel produk (melanggar 2NF). Kalau berarti harga **saat dipesan**, ia memang harus tetap di sini, supaya nota lama tidak berubah ketika harga naik.`
    },
    {
      petunjuk: 'Cari angka yang dibaca ribuan kali tetapi jarang berubah.',
      jawab: `Contoh: jumlah komentar di setiap artikel. Menghitungnya dengan \`COUNT(*)\` setiap halaman dibuka itu mahal kalau pembacanya banyak, jadi disimpan kolom \`jumlah_komentar\` di tabel artikel.

Risiko yang diterima: angkanya bisa **meleset** dari kenyataan kalau ada jalur yang lupa memperbaruinya. Tulisannya juga lebih berat, karena setiap komentar mengubah dua tabel. Cara menahannya: perbarui dalam transaksi yang sama atau lewat trigger, dan hitung ulang secara berkala.

Lakukan ini setelah terukur lambat, bukan sejak awal.`
    },
    {
      petunjuk: 'Kota itu keterangan tentang karyawan, atau tentang departemen?',
      jawab: `Rantainya: nip → kode_dept → nama_dept, dan nip → kode_dept → kota_dept. \`nama_dept\` dan \`kota_dept\` bergantung pada \`kode_dept\`, padahal \`kode_dept\` bukan kunci. Itu ketergantungan **transitif**, jadi melanggar 3NF.`,
      bahasa: 'sql',
      kode: `CREATE TABLE departemen (kode_dept CHAR(4) PRIMARY KEY, nama_dept VARCHAR(40) NOT NULL, kota_dept VARCHAR(40) NOT NULL);
CREATE TABLE karyawan (nip CHAR(5) PRIMARY KEY, nama VARCHAR(50) NOT NULL, kode_dept CHAR(4) NOT NULL,
  FOREIGN KEY (kode_dept) REFERENCES departemen(kode_dept));
INSERT INTO departemen VALUES ('D01', 'Gudang', 'Solo');
INSERT INTO karyawan VALUES ('K01', 'Rina', 'D01'), ('K02', 'Budi', 'D01');
UPDATE departemen SET kota_dept = 'Semarang' WHERE kode_dept = 'D01';
SELECT k.nama, d.nama_dept, d.kota_dept FROM karyawan k JOIN departemen d USING (kode_dept);`,
      keluaran: `+------+-----------+-----------+
| nama | nama_dept | kota_dept |
+------+-----------+-----------+
| Rina | Gudang    | Semarang  |
| Budi | Gudang    | Semarang  |
+------+-----------+-----------+`,
      catatan: 'Buktinya: departemen pindah kota cukup diubah di **satu** baris, dan semua karyawannya ikut benar.'
    }
  ]
});

TOPICS.push({
  id: 'basdat-ddl',
  judul: 'DDL — CREATE TABLE & Tipe Data',
  kategori: 'basis-data',
  tag: ['DDL', 'CREATE TABLE', 'tipe data', 'CHAR', 'VARCHAR', 'constraint'],
  ringkas: 'Membangun kerangka tabel, dan memilih tipe data yang tidak menyusahkan di kemudian hari.',

  fungsi: `**Membuat struktur tabel dengan tipe dan batasan yang menjaga datanya tetap benar.**

Batasan yang dinyatakan di sini bekerja **di tingkat basis data**, sehingga tetap berlaku meski data dimasukkan lewat skrip impor, lewat phpMyAdmin, atau lewat aplikasi lain yang lupa memvalidasi.

Terpakai di:

- **Setiap proyek** yang menyimpan data
- **Migrasi** di kerangka kerja web — Laravel dan CodeIgniter menuliskan DDL untukmu, tetapi kamu tetap harus tahu apa yang dihasilkannya
- **Menjaga mutu data** — \`NOT NULL\`, \`UNIQUE\`, dan \`CHECK\` menolak data buruk sebelum masuk
- **Kinerja** — tipe yang tepat menghemat ruang dan mempercepat pencarian

Kaidah yang layak dipegang: **aturan yang bisa dijaga basis data, jaga di basis data.** Validasi di aplikasi bisa dilewati; batasan di basis data tidak.`,

  feynman: {
    inti: `Membuat tabel seperti **memesan cetakan kue**. Setelah cetakannya jadi, semua adonan mengikuti bentuknya. Cetakan yang tepat membuat kue salah bentuk mustahil keluar.

Tipe data adalah bentuk cetakan itu. Kalau stok disimpan sebagai **tulisan**, komputer akan memperlakukannya sebagai tulisan: "127" dianggap lebih kecil daripada "16", persis seperti urutan abjad di kamus. Angkanya terlihat benar di layar, tetapi hitungan dan urutannya salah.`,
    istilah: [
      { awam: 'memesan cetakan', teknis: 'CREATE TABLE' },
      { awam: 'bentuk cetakan', teknis: 'tipe data' },
      { awam: 'wajib diisi', teknis: 'NOT NULL' },
      { awam: 'bilangan untuk dihitung', teknis: 'INT / DECIMAL' },
      { awam: 'tulisan dengan panjang bervariasi', teknis: 'VARCHAR' }
    ],
    uji: [
      'Kenapa nomor telepon disimpan sebagai tulisan, sedangkan stok sebagai bilangan?',
      'Kenapa uang lebih aman memakai DECIMAL daripada FLOAT?',
      'Apa beda CHAR(5) dan VARCHAR(5)?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa membuat tabel dengan tipe dan batasan yang tepat, dan sudah membuktikan basis datamu menolak data yang melanggar.`,
    alat: [
      'MySQL, PostgreSQL, atau SQLite',
      'Klien basis data'
    ],
    langkah: [
      { judul: 'Pilih tipe menurut sifat datanya',
        isi: `Pakai kembali tabel keputusan dari topik Variabel:

- teks pendek berbatas → \`VARCHAR(n)\`, dengan n yang masuk akal
- teks panjang → \`TEXT\`
- bilangan bulat → \`INT\` atau \`BIGINT\`
- **uang** → \`DECIMAL(12,2)\`, **jangan pernah** \`FLOAT\`
- tanggal → \`DATE\`; tanggal dan jam → \`DATETIME\` atau \`TIMESTAMP\`
- pilihan terbatas → \`ENUM\` di MySQL, atau \`CHECK\` di yang lain` },
      { judul: 'Tentukan panjang VARCHAR dengan alasan',
        isi: `\`VARCHAR(255)\` untuk semuanya adalah kebiasaan malas.

Pikirkan: nama orang jarang lebih dari 100 karakter, NIM tepat 9, kode pos 5, nomor telepon 15.

Panjang yang masuk akal berfungsi sebagai **batasan tambahan** — ia menolak data yang jelas keliru sebelum sempat masuk.` },
      { judul: 'Nyatakan batasannya, jangan diandalkan pada aplikasi',
        isi: `- \`PRIMARY KEY\` — pengenal baris
- \`NOT NULL\` — wajib diisi
- \`UNIQUE\` — tidak boleh kembar, misalnya surel
- \`DEFAULT\` — nilai bawaan, misalnya \`DEFAULT CURRENT_TIMESTAMP\`
- \`CHECK\` — aturan nilai, misalnya \`CHECK (nilai BETWEEN 0 AND 100)\`
- \`FOREIGN KEY\` — menjaga hubungan antar tabel` },
      { judul: 'Uji setiap batasan dengan sengaja melanggarnya',
        isi: `Ini langkah yang paling sering dilewatkan, dan paling berguna.

Coba masukkan: baris tanpa kolom wajib, surel yang sudah ada, nilai 150 pada kolom yang dibatasi 0 sampai 100.

Ketiganya harus **ditolak**. Kalau ada yang lolos, batasanmu tidak terpasang seperti yang kamu kira.` },
      { judul: 'Perhatikan perbedaan antar DBMS',
        isi: `- \`AUTO_INCREMENT\` di MySQL, \`SERIAL\` di PostgreSQL, \`AUTOINCREMENT\` di SQLite
- \`ENUM\` ada di MySQL, tetapi tidak di SQLite
- \`CHECK\` lama diabaikan MySQL sebelum versi 8.0.16 — periksa versimu

Kalau proyekmu harus jalan di lebih dari satu DBMS, pakai yang paling umum saja.` },
      { judul: 'Simpan skemanya sebagai berkas',
        isi: `Jangan hanya mengetik perintahnya di klien lalu lupa. Simpan seluruh \`CREATE TABLE\` ke berkas \`skema.sql\` dan masukkan ke Git.

Dengan begitu siapa pun bisa membangun ulang basis datanya dari nol, dan perubahan strukturnya punya riwayat.

Ini kebiasaan yang membedakan proyek yang bisa diserahkan dari yang tidak.` }
    ],
    cek: [
      `Setiap batasan yang kamu tulis sudah kamu uji dengan sengaja melanggarnya, dan semuanya ditolak`,
      'Tidak ada kolom uang yang bertipe FLOAT',
      'Berkas skema.sql-mu bisa membangun ulang seluruh basis data dari nol'
    ]
  },
  judulLogicSyntax: 'Bedah Kueri — kenapa ditulis begitu',

  konsep: `
SQL dibagi menjadi beberapa sub-bahasa menurut tugasnya. Pembagian ini sering ditanyakan di ujian:

- **DDL** (*Data Definition Language*) — mengurus **struktur**: \`CREATE\`, \`ALTER\`, \`DROP\`, \`TRUNCATE\`.
- **DML** (*Data Manipulation Language*) — mengurus **isi**: \`INSERT\`, \`UPDATE\`, \`DELETE\`.
- **DQL** (*Data Query Language*) — membaca: \`SELECT\`. Sering dianggap bagian DML.
- **DCL** (*Data Control Language*) — mengurus **hak akses**: \`GRANT\`, \`REVOKE\`.
- **TCL** (*Transaction Control Language*) — \`COMMIT\`, \`ROLLBACK\`.

Topik ini membahas DDL, khususnya \`CREATE TABLE\`.

**Memilih tipe data**

Tipe data bukan sekadar formalitas. Ia menentukan berapa ruang yang dipakai, seberapa cepat pencarian, dan yang terpenting: **nilai apa yang mustahil masuk**. Kolom bertipe \`DATE\` tidak akan pernah menerima "kemarin sore".

**Tipe angka**

- **\`INT\`** — bilangan bulat, 4 byte, jangkauan sekitar minus 2,1 miliar sampai 2,1 miliar.
- **\`TINYINT\`**, **\`SMALLINT\`**, **\`BIGINT\`** — versi lebih kecil dan lebih besar.
- **\`DECIMAL(m, d)\`** — angka pecahan **pasti**, dengan \`m\` digit total dan \`d\` digit di belakang koma. \`DECIMAL(10,2)\` cocok untuk uang.
- **\`FLOAT\`**, **\`DOUBLE\`** — pecahan **hampiran**. Cepat, tapi \`0.1 + 0.2\` tidak persis \`0.3\`. **Jangan dipakai untuk uang.**

**Tipe teks**

- **\`CHAR(n)\`** — panjang **tetap** \`n\` karakter. Kalau diisi lebih pendek, sisanya diganjal spasi. Cocok untuk yang panjangnya memang selalu sama: kode pos, NIM, kode negara.
- **\`VARCHAR(n)\`** — panjang **berubah-ubah**, maksimum \`n\`. Hanya memakai ruang sebanyak isinya, ditambah 1-2 byte penanda panjang. Cocok untuk nama, alamat.
- **\`TEXT\`** — teks panjang, sampai 65 ribu karakter. Untuk artikel atau komentar.

Aturan praktisnya: **panjangnya selalu sama → \`CHAR\`; panjangnya berbeda-beda → \`VARCHAR\`.**

**Tipe tanggal**

- **\`DATE\`** — tanggal saja, formatnya **\`'YYYY-MM-DD'\`**. Perhatikan urutannya: tahun dulu. Menulis \`'01-09-2024'\` akan ditolak atau disalahartikan.
- **\`DATETIME\`** — tanggal dan jam.
- **\`TIMESTAMP\`** — mirip DATETIME tetapi ikut memperhitungkan zona waktu, dan bisa diisi otomatis.

**Constraint — aturan yang dijaga DBMS**

- **\`NOT NULL\`** — wajib diisi.
- **\`PRIMARY KEY\`** — identitas baris; otomatis unik dan \`NOT NULL\`.
- **\`UNIQUE\`** — tidak boleh kembar, tetapi **boleh NULL**. Ini beda pentingnya dengan primary key.
- **\`DEFAULT nilai\`** — dipakai kalau kolomnya tidak disebut saat \`INSERT\`.
- **\`AUTO_INCREMENT\`** — nomor urut otomatis, biasanya menempel pada primary key.
- **\`FOREIGN KEY\`** — menunjuk primary key tabel lain.
- **\`CHECK\`** — syarat bebas, misalnya \`CHECK (sks > 0)\`. MySQL baru benar-benar menegakkannya sejak versi 8.0; MariaDB sejak 10.2. Versi lama menerima sintaksnya lalu mengabaikannya.
`,

  logicSyntax: [
    {
      bahasa: 'sql',
      kode: 'CREATE TABLE customers (\n  cust_id        CHAR(13)    NOT NULL PRIMARY KEY,\n  cust_name      VARCHAR(30) NOT NULL,\n  cust_address   VARCHAR(25) NULL,\n  cust_telephone CHAR(12)    NOT NULL,\n  cust_work      VARCHAR(15) NULL\n);',
      penjelasan: `
Ini bentuk yang dipakai di praktikum. Perhatikan pola tiap barisnya: **nama kolom, tipe data, lalu aturan**. Urutan ketiganya tidak boleh tertukar.

Kenapa \`cust_id\` memakai **\`CHAR(13)\`** dan bukan \`INT\`? Karena kode pelanggan bukan bilangan yang dihitung. Tiga alasan praktis:

- Kode seperti \`0001234567890\` akan kehilangan nol di depan kalau disimpan sebagai angka.
- Kamu tidak akan pernah menjumlahkan atau merata-ratakan kode pelanggan, jadi kemampuan berhitung tipe angka mubazir.
- Kode sering memuat huruf di kemudian hari, misalnya \`CUST-001\`. Kolom \`INT\` akan langsung menolaknya.

Kenapa \`cust_telephone\` juga \`CHAR\` dan bukan angka? Alasan yang sama, ditambah satu: nomor telepon Indonesia diawali \`0\`. Disimpan sebagai \`INT\`, \`081234567890\` berubah menjadi \`81234567890\`. Ini kesalahan klasik yang baru ketahuan setelah data terlanjur banyak.

Perhatikan juga **\`NULL\` ditulis eksplisit** pada \`cust_address\`. Sebenarnya kolom memang boleh NULL secara bawaan, jadi menuliskannya tidak mengubah apa pun. Tapi menuliskannya membuat niatmu jelas terbaca: *"alamat memang sengaja boleh kosong"*, bukan sekadar lupa memikirkannya.

Terakhir, jangan pernah ada **koma sesudah kolom terakhir**. Ini penyebab error sintaks yang paling sering pada \`CREATE TABLE\`, dan pesannya menunjuk ke tanda kurung penutup sehingga terasa membingungkan.
`
    },
    {
      bahasa: 'sql',
      kode: '-- CHAR(5) menyimpan "AB" sebagai "AB   " -> 5 byte selalu\n-- VARCHAR(5) menyimpan "AB" sebagai "AB"    -> 3 byte\n\nCREATE TABLE contoh (\n  kode_pos  CHAR(5),      -- selalu 5 digit\n  nama_kota VARCHAR(50)   -- "Solo" sampai "Kota Administrasi Jakarta Selatan"\n);',
      penjelasan: `
Perbedaan \`CHAR\` dan \`VARCHAR\` sering dianggap sepele, padahal punya akibat nyata.

**\`CHAR(n)\`** selalu memakai tepat \`n\` byte, apa pun isinya. Kalau isinya lebih pendek, MySQL **mengganjalnya dengan spasi** sampai penuh. Keuntungannya: karena tiap baris berukuran sama persis, mesin bisa melompat ke baris ke-1000 dengan perkalian sederhana, tanpa membaca baris sebelumnya. Untuk kolom yang panjangnya memang tetap, ini sedikit lebih cepat.

**\`VARCHAR(n)\`** hanya memakai ruang sebanyak isinya ditambah 1 byte penanda panjang (2 byte kalau \`n\` lebih dari 255). Untuk \`nama_kota\`, ini jelas menang: menyimpan "Solo" di \`CHAR(50)\` memboroskan 46 byte per baris, dan pada satu juta baris itu 46 MB terbuang percuma.

Jebakan yang perlu diketahui: pada \`CHAR\`, **spasi ganjalan di akhir dibuang saat dibaca**. Jadi kalau kamu sengaja menyimpan \`'AB  '\` dengan dua spasi di \`CHAR(5)\`, yang keluar tetap \`'AB'\`. Kalau spasi di akhir itu bermakna bagi datamu, pakai \`VARCHAR\`.

Angka di dalam kurung, \`n\`, adalah **batas jumlah karakter**, bukan alokasi awal. \`VARCHAR(255)\` tidak lebih boros daripada \`VARCHAR(20)\` untuk isi yang sama. Jadi jangan pelit — tetapkan batas yang masuk akal, tetapi jangan terlalu mepet sampai data sungguhan terpotong.
`
    },
    {
      bahasa: 'sql',
      kode: 'CREATE TABLE mahasiswa (\n  id       INT AUTO_INCREMENT PRIMARY KEY,\n  nim      CHAR(10)    NOT NULL UNIQUE,\n  nama     VARCHAR(50) NOT NULL,\n  email    VARCHAR(50) NULL UNIQUE,\n  status   VARCHAR(10) NOT NULL DEFAULT \'aktif\',\n  sks      INT         NOT NULL DEFAULT 0,\n  dibuat   TIMESTAMP   DEFAULT CURRENT_TIMESTAMP\n);',
      penjelasan: `
Tabel ini memperlihatkan constraint yang lebih lengkap, dan tiap barisnya menyatakan aturan yang berbeda.

**\`AUTO_INCREMENT\`** membuat MySQL mengisi sendiri nomor urut. Kamu tidak perlu menyebut kolom \`id\` saat \`INSERT\`. Perhatikan bahwa nomor yang sudah terpakai **tidak didaur ulang** — kalau baris nomor 5 dihapus, baris berikutnya tetap 6, dan lubang nomor 5 dibiarkan. Itu memang disengaja, karena nomor lama mungkin masih dirujuk tabel lain.

**Perbedaan \`PRIMARY KEY\` dan \`UNIQUE\`** terlihat jelas di sini, dan ini sering keluar di ujian:

- Satu tabel hanya boleh punya **satu** primary key, tetapi boleh punya **banyak** kolom \`UNIQUE\`.
- Primary key **tidak boleh NULL**; kolom \`UNIQUE\` **boleh NULL**, bahkan boleh beberapa baris sama-sama NULL.

Itu sebabnya \`email\` di sini \`UNIQUE\` tetapi bukan primary key: tidak semua mahasiswa punya email, tapi yang punya tidak boleh kembar.

Muncul juga pertanyaan lama: kalau \`nim\` sudah unik dan tidak berubah, kenapa masih ada kolom \`id\`? Ini pilihan rancangan. Memakai \`id\` buatan disebut *surrogate key*, dan enaknya kalau format NIM berubah suatu hari, tabel lain yang merujuknya tidak ikut terganggu. Memakai \`nim\` langsung disebut *natural key*, dan enaknya kueri jadi lebih sedikit JOIN. Keduanya sah.

**\`DEFAULT 'aktif'\`** dipakai kalau kolomnya tidak disebut saat \`INSERT\`. Perhatikan nilai teks dibungkus **kutip tunggal**. Sedangkan \`DEFAULT CURRENT_TIMESTAMP\` mengisi waktu saat baris dibuat — berguna untuk jejak audit tanpa kerja tambahan.
`
    }
  ],

  kode: {
    sql: String.raw`-- ============================================
-- DDL: membangun kerangka basis data penjualan
-- ============================================

CREATE DATABASE IF NOT EXISTS penjualan_barang;
USE penjualan_barang;

-- ---------- Tabel induk dibuat lebih dulu ----------
CREATE TABLE customers (
  cust_id        CHAR(13)    NOT NULL,
  cust_name      VARCHAR(30) NOT NULL,
  cust_address   VARCHAR(25) NULL,
  cust_telephone CHAR(12)    NOT NULL,
  cust_work      VARCHAR(15) NULL,
  PRIMARY KEY (cust_id)
);

CREATE TABLE stuff (
  stuff_id    CHAR(20)      NOT NULL,
  stuff_name  VARCHAR(20)   NOT NULL,
  stuff_cost  DECIMAL(10,2) NOT NULL,   -- uang: DECIMAL, bukan FLOAT
  stuff_stock INT           NOT NULL DEFAULT 0,
  PRIMARY KEY (stuff_id)
);

-- ---------- Tabel anak menyusul ----------
CREATE TABLE orders (
  order_num  INT      NOT NULL AUTO_INCREMENT,
  order_date DATE     NOT NULL,
  cust_id    CHAR(13) NOT NULL,
  PRIMARY KEY (order_num),
  FOREIGN KEY (cust_id) REFERENCES customers(cust_id)
);

-- ---------- Memeriksa hasilnya ----------
SHOW TABLES;
DESC customers;
SHOW CREATE TABLE orders;

-- ---------- Format tanggal WAJIB YYYY-MM-DD ----------
INSERT INTO customers VALUES
  ('0001234567890', 'Haikal', 'Pekalongan', '081234567890', 'Mahasiswa');

INSERT INTO orders (order_date, cust_id)      -- order_num diisi otomatis
  VALUES ('2024-09-01', '0001234567890');

-- Salah format: MySQL menolak atau menyimpan 0000-00-00
-- INSERT INTO orders (order_date, cust_id)
--   VALUES ('01-09-2024', '0001234567890');`
  },

  output: `MariaDB [penjualan_barang]> DESC customers;
+----------------+-------------+------+-----+---------+-------+
| Field          | Type        | Null | Key | Default | Extra |
+----------------+-------------+------+-----+---------+-------+
| cust_id        | char(13)    | NO   | PRI | NULL    |       |
| cust_name      | varchar(30) | NO   |     | NULL    |       |
| cust_address   | varchar(25) | YES  |     | NULL    |       |
| cust_telephone | char(12)    | NO   |     | NULL    |       |
| cust_work      | varchar(15) | YES  |     | NULL    |       |
+----------------+-------------+------+-----+---------+-------+
5 rows in set (0.003 sec)

MariaDB [penjualan_barang]> INSERT INTO orders (order_date, cust_id)
    -> VALUES ('2024-09-01', '0001234567890');
Query OK, 1 row affected (0.004 sec)

MariaDB [penjualan_barang]> SELECT * FROM orders;
+-----------+------------+---------------+
| order_num | order_date | cust_id       |
+-----------+------------+---------------+
|         1 | 2024-09-01 | 0001234567890 |
+-----------+------------+---------------+
1 row in set (0.000 sec)`,

  proyek: [
    {
      nama: 'Stok yang terurut seperti kamus (Responsi 1 Basis Data)',
      isi: `Di responsi bertema influencer, tabel \`company\` kubuat dengan \`harga VARCHAR(50)\` dan \`stok VARCHAR(50)\`. Semua datanya masuk tanpa galat dan tampil rapi.

Aku membangun ulang tabel itu dan mengurutkan stoknya:

| Tipe | Hasil ORDER BY stok |
|---|---|
| VARCHAR | 127, 16, 23, 65, 7 |
| dianggap bilangan | 7, 16, 23, 65, 127 |

Lebih berbahaya lagi, \`MAX(stok)\` menjawab **7**. Kalau sebuah aplikasi memakai angka itu untuk melaporkan stok terbanyak, laporannya salah tanpa pesan apa pun.

Pegangan sederhana: kalau nilainya masuk akal untuk **dijumlahkan**, pakai tipe bilangan. Harga dan stok ya, kode pos dan nomor telepon tidak.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menaruh koma sesudah definisi kolom terakhir sebelum tanda kurung penutup.',
      kenapa: 'MySQL mengira masih ada kolom berikutnya, lalu menemukan tanda kurung tutup dan melapor "You have an error in your SQL syntax ... near \')\'". Pesannya menunjuk ke kurung penutup, padahal penyebabnya koma di baris sebelumnya, sehingga mata sering mencari di tempat yang salah.',
      benar: 'Koma memisahkan antarkolom, bukan mengakhiri tiap kolom. Baris terakhir tidak berkoma.'
    },
    {
      salah: 'Menyimpan nomor telepon atau NIM sebagai INT.',
      kenapa: 'Nol di depan hilang, karena bagi tipe angka 081234567890 sama dengan 81234567890. Selain itu nomor telepon panjang bisa melampaui jangkauan INT dan diam-diam terpotong. Kerusakan ini baru ketahuan setelah ratusan baris masuk, dan data aslinya sudah tidak bisa dipulihkan.',
      benar: 'Pakai CHAR atau VARCHAR untuk apa pun yang tidak pernah dihitung secara matematis, meski isinya angka semua.'
    },
    {
      salah: 'Memakai FLOAT atau DOUBLE untuk menyimpan harga dan uang.',
      kenapa: 'FLOAT menyimpan hampiran biner, sehingga 0.1 + 0.2 tidak persis sama dengan 0.3. Pada laporan keuangan, selisih receh ini menumpuk dan membuat total tidak pernah cocok. Yang lebih menjengkelkan, perbandingan seperti WHERE harga = 19.99 bisa gagal menemukan baris yang terlihat jelas ada.',
      benar: 'Pakai DECIMAL(10,2) untuk uang. Ia menyimpan angka desimal secara pasti, bukan hampiran.'
    },
    {
      salah: 'Menulis tanggal dengan format lokal seperti 01-09-2024 atau 1/9/2024.',
      kenapa: 'MySQL hanya mengenali YYYY-MM-DD. Format lain akan ditolak, atau lebih buruk lagi disimpan sebagai 0000-00-00 disertai warning yang mudah terlewat. Baris yang tampak berhasil masuk ternyata tanggalnya kosong, dan baru ketahuan saat dipakai mengurutkan.',
      benar: "Selalu tulis '2024-09-01'. Kalau ragu, jalankan SELECT setelah INSERT untuk memastikan tanggalnya benar-benar tersimpan."
    },
    {
      salah: 'Membuat tabel anak lebih dulu, lalu bingung kenapa FOREIGN KEY gagal.',
      kenapa: 'Foreign key menunjuk ke tabel yang harus sudah ada. Kalau tabel tujuannya belum dibuat, MySQL menolak dengan errno 150 yang tidak menyebutkan tabel mana yang hilang. Pada skrip berisi belasan tabel, penyebabnya sulit ditemukan.',
      benar: 'Buat tabel induk lebih dulu, tabel anak menyusul. Saat menghapus, urutannya justru dibalik: anak dulu, induk belakangan.'
    }
  ],

  analogi: `Bayangkan kamu membuat formulir pendaftaran di atas kertas.

**\`CREATE TABLE\`** adalah mencetak formulirnya, bukan mengisinya. Setelah dicetak, kertasnya masih kosong — itulah kenapa \`SELECT\` setelah \`CREATE TABLE\` menghasilkan *Empty set*.

**Tipe data** adalah bentuk kotak isiannya. Kotak tanggal yang sudah dicetak "__ __ / __ __ / __ __ __ __" memaksa orang menulis tanggal dengan benar. Kotak untuk nomor telepon dibuat 12 petak karena memang selalu segitu — itu \`CHAR\`. Kotak untuk alamat dibuat satu garis panjang karena panjangnya berbeda-beda tiap orang — itu \`VARCHAR\`.

**Constraint** adalah tulisan kecil di formulir. **\`NOT NULL\`** adalah tanda bintang merah "wajib diisi". **\`UNIQUE\`** adalah petugas yang mengecek apakah email itu sudah pernah dipakai orang lain. **\`DEFAULT\`** adalah kotak yang sudah tercetak "aktif", tinggal dibiarkan kalau memang begitu. Dan **\`AUTO_INCREMENT\`** adalah nomor antrean yang dicetak mesin, bukan ditulis pendaftar.

Kenapa memilih tipe data itu penting? Karena mengganti bentuk kotak setelah seribu formulir terisi berarti menyalin ulang seribu formulir. Di basis data, itulah \`ALTER TABLE\` pada tabel besar — bisa mengunci tabel berjam-jam.`,

  latihan: [
    'Buat tabel Dosen dengan kolom NIP sebagai primary key, Nama, dan Alamat. Tentukan tipe data tiap kolom beserta alasannya, lalu jalankan DESC untuk memeriksa hasilnya.',
    'Tulis CREATE TABLE untuk tabel Karyawan dengan ID_Karyawan sebagai primary key, Nama maksimal 50 karakter, Alamat maksimal 100 karakter, dan ID_Departemen sebagai foreign key ke tabel Departemen.',
    'Jelaskan kenapa kode pos sebaiknya CHAR(5) sementara nama kota sebaiknya VARCHAR(50). Hitung berapa byte terbuang per baris kalau nama kota disimpan sebagai CHAR(50) dan isinya rata-rata 8 karakter.',
    'Sebutkan tiga perbedaan antara PRIMARY KEY dan UNIQUE, lalu beri satu contoh kolom yang lebih pantas UNIQUE daripada PRIMARY KEY.',
    'Rancang tabel transaksi yang memuat kolom uang. Jelaskan kenapa DECIMAL(10,2) lebih tepat daripada FLOAT, dan tunjukkan satu kasus perhitungan yang akan meleset kalau memakai FLOAT.'
  ],
  kunci: [
    {
      petunjuk: 'NIP isinya angka, tetapi apakah pernah dijumlahkan?',
      bahasa: 'sql',
      kode: `CREATE TABLE Dosen (
  NIP    CHAR(18)     NOT NULL,
  Nama   VARCHAR(60)  NOT NULL,
  Alamat VARCHAR(100) NULL,
  PRIMARY KEY (NIP)
);
DESC Dosen;`,
      keluaran: `+--------+--------------+------+-----+---------+-------+
| Field  | Type         | Null | Key | Default | Extra |
+--------+--------------+------+-----+---------+-------+
| NIP    | char(18)     | NO   | PRI | NULL    |       |
| Nama   | varchar(60)  | NO   |     | NULL    |       |
| Alamat | varchar(100) | YES  |     | NULL    |       |
+--------+--------------+------+-----+---------+-------+`,
      catatan: `- **NIP \`CHAR(18)\`**: panjangnya selalu sama. Bukan angka, karena tidak pernah dihitung dan nol di depan akan hilang.
- **Nama \`VARCHAR(60)\`**: panjangnya berbeda-beda, dan wajib ada.
- **Alamat \`VARCHAR(100) NULL\`**: boleh belum diketahui.`
    },
    {
      petunjuk: 'Tabel Departemen harus sudah ada lebih dulu.',
      bahasa: 'sql',
      kode: `CREATE TABLE Departemen (ID_Departemen INT PRIMARY KEY, Nama_Departemen VARCHAR(50) NOT NULL);
CREATE TABLE Karyawan (
  ID_Karyawan   INT PRIMARY KEY,
  Nama          VARCHAR(50) NOT NULL,
  Alamat        VARCHAR(100),
  ID_Departemen INT,
  FOREIGN KEY (ID_Departemen) REFERENCES Departemen(ID_Departemen)
);
DESC Karyawan;`,
      keluaran: `+---------------+--------------+------+-----+---------+-------+
| Field         | Type         | Null | Key | Default | Extra |
+---------------+--------------+------+-----+---------+-------+
| ID_Karyawan   | int          | NO   | PRI | NULL    |       |
| Nama          | varchar(50)  | NO   |     | NULL    |       |
| Alamat        | varchar(100) | YES  |     | NULL    |       |
| ID_Departemen | int          | YES  | MUL | NULL    |       |
+---------------+--------------+------+-----+---------+-------+`,
      catatan: `Tipe kunci tamu harus sama dengan kunci yang ditunjuknya. Kalau \`INT\` menunjuk \`BIGINT\`, MySQL menolak membuat tabelnya.`
    },
    {
      petunjuk: `\`CHAR\` selalu memesan tempat penuh, \`VARCHAR\` sesuai isinya ditambah catatan panjang.`,
      jawab: `Kode pos selalu lima karakter, jadi \`CHAR(5)\` tidak menyisakan ruang. Tipe angka tidak cocok, karena kode pos tidak dihitung dan di negara lain bisa berawalan nol.

Nama kota berubah-ubah panjangnya. Dengan rata-rata 8 karakter:

- \`CHAR(50)\`: 50 karakter, terbuang sekitar 50 − 8 = **42 byte** per baris
- \`VARCHAR(50)\`: 8 + 1 byte catatan panjang = 9 byte

Selisih bersihnya sekitar 41 byte per baris, atau kira-kira 41 MB untuk sejuta baris. Hitungan ini untuk huruf satu byte. Dengan \`utf8mb4\`, InnoDB menyimpan \`CHAR\` secara lebih hemat, jadi bedanya bisa mengecil.`
    },
    {
      petunjuk: 'Berapa kali masing-masing boleh muncul dalam satu tabel?',
      jawab: `| | PRIMARY KEY | UNIQUE |
|---|---|---|
| Banyaknya per tabel | satu | boleh beberapa |
| NULL | tidak boleh | boleh (di MySQL bahkan berkali-kali) |
| Peran | identitas baris, rujukan utama tabel lain | menjaga nilai tidak kembar |

Di InnoDB ada beda keempat: data tabel disusun menurut primary key.

Contoh kolom untuk \`UNIQUE\`: **email** pengguna. Tidak boleh kembar, tetapi bisa diganti, jadi tidak cocok sebagai identitas.`
    },
    {
      petunjuk: 'Coba jumlahkan 0.1 sebanyak sepuluh kali.',
      bahasa: 'sql',
      kode: `CREATE TABLE transaksi (
  id     INT AUTO_INCREMENT PRIMARY KEY,
  waktu  DATETIME NOT NULL,
  jumlah DECIMAL(10,2) NOT NULL
);
CREATE TABLE uji (f FLOAT, d DECIMAL(10,2));
INSERT INTO uji VALUES (0.1,0.1),(0.1,0.1),(0.1,0.1);
SELECT SUM(f) AS dengan_float, SUM(d) AS dengan_decimal, SUM(f) = 0.3 AS float_sama, SUM(d) = 0.3 AS decimal_sama FROM uji;`,
      keluaran: `+---------------------+----------------+------------+--------------+
| dengan_float        | dengan_decimal | float_sama | decimal_sama |
+---------------------+----------------+------------+--------------+
| 0.30000000447034836 |           0.30 |          0 |            1 |
+---------------------+----------------+------------+--------------+`,
      catatan: `\`FLOAT\` menyimpan hampiran biner, dan 0,1 tidak punya bentuk biner yang tepat. Selisihnya kecil, tetapi cukup untuk membuat pembukuan tidak cocok. \`DECIMAL(10,2)\` menyimpan angkanya persis, sampai 99.999.999,99. Kalau transaksimu bisa lebih besar, pakai \`DECIMAL(15,2)\`.`
    }
  ]
});

TOPICS.push({
  id: 'basdat-alter',
  judul: 'Mengubah Struktur — ALTER, DROP & TRUNCATE',
  kategori: 'basis-data',
  tag: ['ALTER TABLE', 'DROP', 'TRUNCATE', 'RENAME', 'MODIFY', 'CHANGE'],
  ringkas: 'Membetulkan tabel yang sudah terlanjur dibuat, dan tiga cara menghapus yang akibatnya sangat berbeda.',

  fungsi: `**Mengubah struktur tabel yang sudah berisi data — tanpa kehilangan apa pun.**

Kebutuhan berubah. Kolom baru dibutuhkan, tipe perlu diperbesar, kolom lama tidak terpakai lagi.

Terpakai di:

- **Migrasi basis data** — setiap penambahan fitur biasanya menuntut perubahan struktur
- **Memperbaiki rancangan** yang ternyata kurang tepat
- **Memperbesar kolom** yang ternyata terlalu pendek
- **Membersihkan** kolom yang sudah tidak dipakai

Yang harus dipahami sebelum menyentuhnya: **tiga perintah ini punya tingkat bahaya yang sangat berbeda.**

- \`ALTER\` mengubah struktur — bisa dibalik kalau hati-hati
- \`TRUNCATE\` mengosongkan isi, strukturnya tetap — **tidak bisa dibatalkan**
- \`DROP\` menghapus tabel beserta isinya — **tidak bisa dibatalkan**

Dua yang terakhir tidak menanyakan konfirmasi, dan tidak masuk ke tempat sampah.`,

  feynman: {
    inti: `Mengubah tabel yang sudah dipakai seperti **merenovasi rumah yang dihuni**. Menambah jendela mudah. Mengecilkan kamar yang penuh barang bisa merusak isinya. Dan setiap perubahan mengejutkan penghuni yang sudah hafal letak pintunya.

Tiga perintah penghapus sering tertukar. \`DELETE\` mengeluarkan barang satu per satu. \`TRUNCATE\` mengosongkan rumah sekaligus. \`DROP\` **merobohkan** rumahnya. Setelah dirobohkan, tidak ada lagi yang bisa diisi.`,
    istilah: [
      { awam: 'menambah kolom', teknis: 'ALTER TABLE ... ADD' },
      { awam: 'mengganti bentuk kolom', teknis: 'ALTER TABLE ... MODIFY' },
      { awam: 'mengeluarkan barang tertentu', teknis: 'DELETE' },
      { awam: 'mengosongkan sekaligus', teknis: 'TRUNCATE' },
      { awam: 'merobohkan rumahnya', teknis: 'DROP TABLE' }
    ],
    uji: [
      'Mana dari DELETE, TRUNCATE, dan DROP yang bisa memakai WHERE?',
      'Kenapa menambah satu kolom bisa merusak perintah INSERT yang lama?',
      'Apa yang perlu diperiksa sebelum mengecilkan tipe data sebuah kolom?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa mengubah struktur tabel berisi data dengan aman, dan punya kebiasaan mencadangkan sebelum perintah yang tidak bisa dibatalkan.`,
    alat: [
      'DBMS apa pun',
      'Basis data latihan yang boleh dirusak'
    ],
    langkah: [
      { judul: 'Cadangkan dulu, selalu',
        isi: `Sebelum setiap perubahan struktur pada data yang berarti:

- MySQL: \`mysqldump -u root -p kampus > cadangan.sql\`
- PostgreSQL: \`pg_dump kampus > cadangan.sql\`
- SQLite: cukup salin berkasnya

Ini tiga puluh detik yang beberapa kali dalam hidupmu akan menyelamatkan pekerjaan berminggu-minggu.` },
      { judul: 'Coba dulu di salinan',
        isi: `Buat basis data \`kampus_uji\`, pulihkan cadangan ke sana, dan jalankan perubahanmu di situ lebih dulu.

Kalau berhasil dan hasilnya sesuai harapan, baru jalankan di yang asli.

Untuk perubahan yang rumit, ini bukan kehati-hatian berlebihan — ini prosedur baku.` },
      { judul: 'Tambah kolom dengan nilai bawaan',
        isi: `\`ALTER TABLE mahasiswa ADD COLUMN angkatan INT;\`

Baris yang sudah ada akan berisi \`NULL\`. Kalau kolomnya wajib, beri nilai bawaan:

- \`ADD COLUMN status VARCHAR(20) NOT NULL DEFAULT 'aktif'\`

Menambah kolom \`NOT NULL\` **tanpa** nilai bawaan pada tabel berisi data akan ditolak — karena baris lama tidak punya nilai untuk diisi.` },
      { judul: 'Perbesar kolom, jangan perkecil',
        isi: `Memperbesar aman: \`VARCHAR(50)\` menjadi \`VARCHAR(100)\` tidak menghilangkan apa pun.

Memperkecil **memotong data diam-diam** di sebagian DBMS. Sebelum memperkecil, periksa dulu:

- \`SELECT MAX(LENGTH(nama)) FROM mahasiswa;\`

Kalau hasilnya melebihi ukuran barumu, jangan lanjutkan.` },
      { judul: 'Bedakan DELETE, TRUNCATE, dan DROP',
        isi: `- \`DELETE FROM t WHERE ...\` — menghapus **sebagian**, bisa dibatalkan dalam transaksi, lambat untuk data besar
- \`TRUNCATE TABLE t\` — mengosongkan **semua**, sangat cepat, **tidak bisa dibatalkan**, dan mengembalikan penghitung otomatis ke awal
- \`DROP TABLE t\` — menghapus **tabelnya sekalian**

Ketiganya sering tertukar, dan tertukar di sini berarti kehilangan data.` },
      { judul: 'Biasakan menulis WHERE lebih dulu',
        isi: `Ketik \`WHERE\`-nya **sebelum** mengetik \`DELETE\` atau \`UPDATE\`.

Terdengar aneh, tetapi ini mencegah kecelakaan paling klasik: menekan Enter sebelum sempat mengetik \`WHERE\`, dan seluruh tabel terhapus.

Cara lain: jalankan dulu sebagai \`SELECT\` dengan \`WHERE\` yang sama, lihat berapa baris yang kena, baru ubah jadi \`DELETE\`.` },
      { judul: 'Catat setiap perubahan struktur',
        isi: `Simpan tiap perintah \`ALTER\` ke berkas bernomor: \`001-tambah-angkatan.sql\`, \`002-perbesar-nama.sql\`.

Dengan begitu basis data di komputer lain bisa disamakan dengan menjalankan berkas yang belum dijalankan.

Inilah gagasan **migrasi** yang dipakai kerangka kerja web, dan kamu bisa memakainya tanpa kerangka kerja apa pun.` }
    ],
    cek: [
      'Kamu punya berkas cadangan sebelum setiap perubahan struktur',
      'Perintah SELECT dengan WHERE yang sama sudah kamu jalankan sebelum DELETE',
      'Setiap perubahan struktur tercatat sebagai berkas SQL bernomor'
    ]
  },
  judulLogicSyntax: 'Bedah Kueri — kenapa ditulis begitu',

  konsep: `
Rancangan tabel jarang benar sejak percobaan pertama. \`ALTER TABLE\` adalah perintah untuk membetulkannya **tanpa membuang data yang sudah ada**.

**Yang bisa dilakukan \`ALTER TABLE\`**

- **\`ADD\`** — menambah kolom baru.
- **\`DROP COLUMN\`** — membuang kolom **beserta seluruh isinya**.
- **\`MODIFY\`** — mengubah **tipe data** kolom, namanya tetap.
- **\`CHANGE\`** — mengubah **nama sekaligus tipe** kolom.
- **\`RENAME\`** — mengubah nama tabel.
- **\`ADD/DROP CONSTRAINT\`** — menambah atau membuang aturan seperti foreign key.

**Beda \`MODIFY\` dan \`CHANGE\` — ini sering keluar di ujian**

Keduanya terlihat mirip tetapi tidak saling menggantikan:

- **\`MODIFY\`** hanya menyentuh tipe. Nama kolom disebut **sekali**.
  \`ALTER TABLE details MODIFY stuff_id INT(20);\`
- **\`CHANGE\`** mengganti nama, jadi nama kolom disebut **dua kali** — yang lama lalu yang baru — dan **tipenya wajib ikut ditulis ulang** meski tidak berubah.
  \`ALTER TABLE customers CHANGE cust_id cust_ktp CHAR(15);\`

Melupakan tipe data pada \`CHANGE\` adalah kesalahan yang paling sering terjadi, karena terasa mubazir menulis ulang sesuatu yang tidak diubah.

**Tiga cara menghapus, tiga akibat berbeda**

Bagian ini wajib dipahami betul, karena salah pilih berarti kehilangan data.

- **\`DELETE FROM tabel;\`** — menghapus **isi**, struktur tetap. Bisa disaring dengan \`WHERE\`. Termasuk **DML**, bukan DDL, sehingga bisa dibatalkan dengan \`ROLLBACK\` selama masih dalam transaksi.
- **\`TRUNCATE TABLE tabel;\`** — menghapus **seluruh isi** sekaligus, struktur tetap. **Tidak bisa** disaring dengan \`WHERE\`. Jauh lebih cepat karena tidak menghapus baris satu per satu, melainkan membuang lalu membuat ulang tabelnya. Termasuk **DDL**, jadi **tidak bisa di-\`ROLLBACK\`**, dan penghitung \`AUTO_INCREMENT\` **kembali ke 1**.
- **\`DROP TABLE tabel;\`** — menghapus **tabelnya sendiri**, isi dan struktur, lenyap semua.

Cara mengingatnya: **DELETE mengosongkan lemari, TRUNCATE mengganti lemari dengan yang baru dan kosong, DROP membuang lemarinya.**

**\`ALTER TABLE\` pada tabel besar bukan operasi gratis.** Pada MySQL versi lama, sebagian besar perubahan dikerjakan dengan **menyalin seluruh tabel** ke bentuk baru, lalu menukarnya. Tabel sejuta baris bisa terkunci beberapa menit, dan selama itu aplikasi lain menunggu. Versi baru sudah punya banyak perubahan yang bisa dilakukan di tempat, tetapi kebiasaan berhati-hati tetap berguna.
`,

  logicSyntax: [
    {
      bahasa: 'sql',
      kode: '-- Menambah kolom\nALTER TABLE orders ADD order_quantity INT(30);\n\n-- Mengubah TIPE saja: nama kolom disebut sekali\nALTER TABLE details MODIFY stuff_id INT(20);\n\n-- Mengubah NAMA: kolom disebut dua kali, tipe wajib ditulis ulang\nALTER TABLE customers CHANGE cust_id cust_ktp CHAR(15);\n\n-- Mengubah nama tabel\nALTER TABLE stuff RENAME goods;',
      penjelasan: `
Empat bentuk yang dipakai di praktikum, dan perbedaannya terletak pada berapa kali nama kolom disebut.

**\`ADD\`** menempatkan kolom baru di **paling belakang**. Kalau kamu ingin menaruhnya di posisi tertentu, tambahkan \`AFTER nama_kolom\` atau \`FIRST\`. Posisi kolom sebenarnya tidak memengaruhi apa pun secara teknis — \`SELECT\` tetap bisa menyebut kolom dalam urutan bebas — jadi ini murni soal kerapian saat membaca \`DESC\`.

Yang perlu dipikirkan saat menambah kolom ke tabel yang **sudah berisi data**: baris lama akan diisi apa? Jawabannya \`NULL\`, atau nilai \`DEFAULT\` kalau kamu menentukannya. Karena itu menambah kolom \`NOT NULL\` tanpa \`DEFAULT\` ke tabel berisi data akan **ditolak** — MySQL tidak tahu harus mengisi apa untuk baris lama.

**\`MODIFY\` vs \`CHANGE\`** — jumlah penyebutan nama kolom adalah petunjuk paling gampang:

- \`MODIFY stuff_id INT(20)\` → satu nama. Yang berubah cuma tipe.
- \`CHANGE cust_id cust_ktp CHAR(15)\` → dua nama. Yang pertama nama lama, kedua nama baru.

Kalau kamu menulis \`CHANGE cust_id cust_ktp\` tanpa \`CHAR(15)\`, MySQL menolak dengan error sintaks. Tipe data **selalu wajib** pada \`CHANGE\`, sekalipun tidak diubah, karena bentuk perintahnya memang menuntut definisi kolom yang lengkap.

**\`RENAME\`** mengganti nama tabel. Perhatikan bahwa **semua yang merujuk nama lama akan rusak** — view, trigger, prosedur, dan kode aplikasimu. MySQL tidak akan memperingatkan soal ini.
`
    },
    {
      bahasa: 'sql',
      kode: '-- Mengosongkan isi, struktur tetap\nDELETE FROM orders;                    -- bisa di-ROLLBACK, AUTO_INCREMENT lanjut\nDELETE FROM orders WHERE order_num = 5;  -- bisa disaring\n\nTRUNCATE TABLE orders;                 -- cepat, AUTO_INCREMENT balik ke 1\n-- TRUNCATE TABLE orders WHERE ...;    -- TIDAK ADA. Selalu semua.\n\n-- Menghapus tabelnya sendiri\nDROP TABLE orders;\nDROP TABLE IF EXISTS orders;           -- aman dijalankan dua kali',
      penjelasan: `
Ketiganya menghapus, tetapi apa yang tersisa sesudahnya sangat berbeda. Salah pilih di server sungguhan berarti kehilangan data.

**\`DELETE\`** membuang baris **satu per satu**, dan tiap penghapusan dicatat di log transaksi. Itu sebabnya ia lambat pada tabel besar, tetapi juga sebabnya ia **bisa dibatalkan** dengan \`ROLLBACK\` selama transaksinya belum di-\`COMMIT\`. Penghitung \`AUTO_INCREMENT\` **tidak** direset — kalau baris terakhir bernomor 100, baris berikutnya tetap 101 meski tabelnya sudah kosong.

**\`TRUNCATE\`** tidak repot menghapus baris. Ia membuang tabelnya lalu membuat ulang yang kosong dengan struktur sama. Karena itu ia hampir seketika, tetapi juga karena itu ia **DDL** — tidak ada yang bisa di-\`ROLLBACK\`, dan \`AUTO_INCREMENT\` **kembali ke 1**.

Konsekuensi yang sering mengejutkan: karena TRUNCATE membuang lalu membuat ulang, ia **ditolak** kalau ada tabel lain yang menunjuk tabel ini lewat foreign key — bahkan ketika tabel penunjuk itu kosong. \`DELETE\` dalam keadaan sama justru berhasil.

**\`DROP TABLE\`** menghapus segalanya. Sesudahnya \`SELECT\` akan menjawab *"Table doesn't exist"*.

**\`IF EXISTS\`** layak dibiasakan pada skrip yang dijalankan berulang kali. Tanpanya, menjalankan skrip untuk kedua kalinya berhenti dengan error hanya karena tabelnya memang sudah tidak ada.

Untuk urutan penghapusan tabel yang saling terhubung: **kebalikan dari urutan pembuatan.** Kalau membuat \`customers\` lalu \`orders\`, maka menghapusnya \`orders\` dulu baru \`customers\`. Menghapus induk lebih dulu akan ditolak karena masih ada anak yang menunjuk padanya.
`
    }
  ],

  kode: {
    sql: String.raw`-- ============================================
-- Memperbaiki tabel yang sudah terlanjur dibuat
-- ============================================

USE penjualan_barang;

-- ---------- Keadaan awal ----------
DESC orders;

-- ---------- 1. Menambah kolom ----------
ALTER TABLE orders ADD order_quantity INT NOT NULL DEFAULT 1;

-- Menaruh kolom di posisi tertentu
ALTER TABLE orders ADD catatan VARCHAR(100) NULL AFTER order_date;

-- ---------- 2. Mengubah tipe (nama tetap) ----------
ALTER TABLE orders MODIFY order_quantity INT NOT NULL DEFAULT 0;

-- ---------- 3. Mengubah nama kolom (tipe wajib ditulis ulang) ----------
ALTER TABLE orders CHANGE catatan keterangan VARCHAR(150) NULL;

-- ---------- 4. Membuang kolom ----------
ALTER TABLE orders DROP COLUMN keterangan;

-- ---------- 5. Mengubah nama tabel ----------
ALTER TABLE stuff RENAME goods;

-- ---------- 6. Menambah dan membuang constraint ----------
ALTER TABLE orders ADD UNIQUE (order_num, order_date);
ALTER TABLE orders DROP INDEX order_num;

-- ---------- Tiga cara menghapus ----------
DELETE FROM orders WHERE order_num = 5;   -- satu baris, bisa dibatalkan
DELETE FROM orders;                       -- semua baris, AUTO_INCREMENT lanjut
TRUNCATE TABLE orders;                    -- semua baris, AUTO_INCREMENT reset
DROP TABLE IF EXISTS orders;              -- tabelnya ikut hilang

-- ---------- Urutan menghapus tabel berelasi: anak dulu ----------
DROP TABLE IF EXISTS orders;      -- anak
DROP TABLE IF EXISTS customers;   -- induk`
  },

  output: `MariaDB [penjualan_barang]> ALTER TABLE orders ADD order_quantity INT NOT NULL DEFAULT 1;
Query OK, 0 rows affected (0.031 sec)
Records: 0  Duplicates: 0  Warnings: 0

MariaDB [penjualan_barang]> DESC orders;
+----------------+----------+------+-----+---------+----------------+
| Field          | Type     | Null | Key | Default | Extra          |
+----------------+----------+------+-----+---------+----------------+
| order_num      | int(11)  | NO   | PRI | NULL    | auto_increment |
| order_date     | date     | NO   |     | NULL    |                |
| cust_id        | char(13) | NO   | MUL | NULL    |                |
| order_quantity | int(11)  | NO   |     | 1       |                |
+----------------+----------+------+-----+---------+----------------+
4 rows in set (0.002 sec)

MariaDB [penjualan_barang]> ALTER TABLE orders CHANGE catatan keterangan;
ERROR 1064 (42000): You have an error in your SQL syntax; check the manual
that corresponds to your MariaDB server version for the right syntax to use
near '' at line 1

MariaDB [penjualan_barang]> DROP TABLE customers;
ERROR 1217 (23000): Cannot delete or update a parent row: a foreign key
constraint fails`,

  proyek: [
    {
      nama: 'Kolom baru yang mematahkan INSERT lama (Praktikum Basis Data, pertemuan 4 dan 5)',
      isi: `Di pertemuan 4 aku menambah kolom: \`alter table orders add order_quantity int(30);\`. Berhasil. Di pertemuan 5, perintah yang tadinya wajar malah gagal:

\`insert into orders values('2005','2005-09-01','10002');\`

Jawabannya \`Column count doesn't match value count\`. Tabelnya sekarang punya **empat** kolom, sedangkan aku mengisi tiga. Aku memeriksanya dengan \`desc orders;\`, lalu menambahkan nilai keempat.

Dua pelajaran dari kejadian itu:

- Sebutkan nama kolomnya: \`insert into orders (order_num, order_date, cust_id) values (...)\`. Dengan begitu, penambahan kolom yang boleh kosong tidak mematahkan perintah lama.
- Angka 30 pada \`int(30)\` **bukan** batas jumlah digit. Kapasitas INT tetap sekitar 2,1 miliar. Angka itu hanya lebar tampilan, dan MySQL versi baru sudah meninggalkannya.`
    },
    {
      nama: 'Tabel yang dirobohkan di akhir responsi (Responsi 1 Basis Data)',
      isi: `Nomor terakhir responsi meminta \`drop table company;\`, dan jawabannya \`Query OK\`. Empat tabel lain masih menyimpan \`id_company\` yang menunjuk ke sana, dan sekarang semuanya menunjuk ke tabel yang tidak ada.

MariaDB mengizinkannya karena hubungan itu tidak pernah didaftarkan sebagai foreign key. Kalau didaftarkan, perintahnya akan ditolak selama masih ada tabel yang bergantung kepadanya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menulis ALTER TABLE t CHANGE nama_lama nama_baru; tanpa menyertakan tipe data.',
      kenapa: 'Bentuk CHANGE menuntut definisi kolom yang lengkap, jadi tipe data wajib ditulis ulang meski tidak berubah. MySQL menolak dengan error sintaks yang menunjuk ke akhir baris dan bertuliskan near \'\', sehingga tidak jelas apa yang kurang.',
      benar: 'Sertakan tipenya: ALTER TABLE t CHANGE nama_lama nama_baru VARCHAR(50);. Kalau hanya ingin mengubah tipe tanpa mengganti nama, pakai MODIFY yang cukup menyebut nama sekali.'
    },
    {
      salah: 'Memakai TRUNCATE untuk menghapus sebagian baris dengan menambahkan WHERE.',
      kenapa: 'TRUNCATE tidak menerima WHERE sama sekali — ia selalu mengosongkan seluruh tabel. MySQL menolak dengan error sintaks. Kalau kebiasaan ini terbawa dan WHERE-nya terlanjur dihapus supaya perintahnya jalan, seluruh isi tabel lenyap tanpa bisa di-ROLLBACK.',
      benar: 'Pakai DELETE FROM tabel WHERE syarat; untuk menghapus sebagian. TRUNCATE hanya untuk mengosongkan semuanya.'
    },
    {
      salah: 'Menganggap TRUNCATE dan DELETE tanpa WHERE benar-benar setara.',
      kenapa: 'Tiga perbedaan yang bisa menggigit. TRUNCATE mereset AUTO_INCREMENT ke 1 sedangkan DELETE tidak, sehingga nomor baris baru bisa bentrok dengan nomor lama yang masih dirujuk tabel lain. TRUNCATE tidak bisa di-ROLLBACK. Dan TRUNCATE ditolak kalau ada foreign key yang menunjuk tabel itu.',
      benar: 'Pakai DELETE kalau butuh pembatalan atau ingin nomor urut lanjut. Pakai TRUNCATE kalau ingin benar-benar bersih dan cepat, dan yakin tidak akan menyesal.'
    },
    {
      salah: 'Menambahkan kolom NOT NULL tanpa DEFAULT ke tabel yang sudah berisi data.',
      kenapa: 'Baris lama tidak punya nilai untuk kolom baru itu, dan NOT NULL melarang mereka kosong. MySQL menolak, atau pada mode longgar diam-diam mengisi nilai palsu seperti string kosong dan angka nol, yang lebih berbahaya karena terlihat seperti data sungguhan.',
      benar: 'Sertakan DEFAULT saat menambah kolom NOT NULL ke tabel berisi data. Atau tambahkan dulu sebagai NULL, isi datanya, baru ubah menjadi NOT NULL lewat MODIFY.'
    },
    {
      salah: 'Menghapus tabel induk lebih dulu, sebelum tabel anak yang merujuknya.',
      kenapa: 'Foreign key mencegahnya, dan MySQL menjawab "Cannot delete or update a parent row". Pesan ini membingungkan pada DROP TABLE karena kata "row" terdengar seperti soal baris, padahal yang ditolak adalah penghapusan tabelnya.',
      benar: 'Hapus dari sisi anak ke induk, kebalikan dari urutan membuatnya. Kalau memang perlu memaksa, matikan sementara dengan SET FOREIGN_KEY_CHECKS = 0; lalu nyalakan lagi sesudahnya.'
    }
  ],

  analogi: `Bayangkan lemari arsip yang sudah penuh berkas.

**\`ALTER TABLE ADD\`** adalah menambah laci baru di bawah. Laci itu kosong, dan berkas lama tidak otomatis punya isian untuk laci itu — persis seperti kolom baru yang bernilai NULL untuk baris lama.

**\`MODIFY\`** adalah memperbesar laci yang sudah ada supaya muat map yang lebih tebal. Nama lacinya tetap. **\`CHANGE\`** adalah mengganti label lacinya sekaligus ukurannya — dan karena kamu memesan laci baru, kamu tetap harus menyebutkan ukurannya, meski ukurannya sama seperti dulu.

Untuk tiga cara menghapus, bayangkan lemari berisi map:

- **\`DELETE\`** — mengeluarkan map satu per satu sambil mencatat apa yang dikeluarkan. Lambat, tapi kalau salah, catatannya bisa dipakai mengembalikan. Nomor map berikutnya tetap melanjutkan yang terakhir.
- **\`TRUNCATE\`** — mengangkat seluruh lemari ke truk sampah, lalu menaruh lemari kosong yang identik di tempatnya. Sekejap, tapi tidak ada catatan, tidak ada yang bisa dikembalikan, dan penomoran map dimulai lagi dari satu.
- **\`DROP\`** — membuang lemarinya dan tidak menggantinya. Ruangan itu sekarang kosong melompong.

Dan soal urutan: kamu tidak bisa membuang lemari induk selama masih ada map di lemari lain yang menulis *"lihat berkas di lemari induk"*. Bereskan yang menunjuk dulu.`,

  latihan: [
    'Buat tabel Dosen dengan kolom NIP, Nama, dan Alamat. Tambahkan kolom Telepon setelah tabel jadi, lalu hapus kembali kolom itu. Tuliskan ketiga perintahnya.',
    'Jelaskan perbedaan MODIFY dan CHANGE, lalu tuliskan perintah untuk mengubah kolom cust_id bertipe CHAR(13) menjadi bernama cust_ktp bertipe CHAR(15).',
    'Buat tabel berisi lima baris dengan kolom AUTO_INCREMENT. Jalankan DELETE FROM, sisipkan satu baris, dan catat nomornya. Ulangi percobaan dengan TRUNCATE, lalu jelaskan kenapa hasilnya berbeda.',
    'Kamu punya tabel pesanan berisi satu juta baris dan ingin mengosongkannya secepat mungkin, tetapi ada tabel detail_pesanan yang menunjuk padanya. Perintah mana yang bisa dipakai, mana yang akan ditolak, dan kenapa?',
    'Sebuah tabel karyawan sudah berisi 500 baris. Kamu ingin menambahkan kolom status yang wajib diisi. Jelaskan kenapa ALTER TABLE karyawan ADD status VARCHAR(10) NOT NULL; bermasalah, lalu tuliskan urutan perintah yang aman.'
  ],
  kunci: [
    {
      petunjuk: 'Tiga perintah: buat, tambah, buang.',
      bahasa: 'sql',
      kode: `CREATE TABLE Dosen (NIP CHAR(18) PRIMARY KEY, Nama VARCHAR(60) NOT NULL, Alamat VARCHAR(100));
ALTER TABLE Dosen ADD Telepon VARCHAR(15) NULL;
SHOW COLUMNS FROM Dosen;
ALTER TABLE Dosen DROP COLUMN Telepon;
SHOW COLUMNS FROM Dosen;`,
      keluaran: `+---------+--------------+------+-----+---------+-------+
| Field   | Type         | Null | Key | Default | Extra |
+---------+--------------+------+-----+---------+-------+
| NIP     | char(18)     | NO   | PRI | NULL    |       |
| Nama    | varchar(60)  | NO   |     | NULL    |       |
| Alamat  | varchar(100) | YES  |     | NULL    |       |
| Telepon | varchar(15)  | YES  |     | NULL    |       |
+---------+--------------+------+-----+---------+-------+
+--------+--------------+------+-----+---------+-------+
| Field  | Type         | Null | Key | Default | Extra |
+--------+--------------+------+-----+---------+-------+
| NIP    | char(18)     | NO   | PRI | NULL    |       |
| Nama   | varchar(60)  | NO   |     | NULL    |       |
| Alamat | varchar(100) | YES  |     | NULL    |       |
+--------+--------------+------+-----+---------+-------+`,
      catatan: `\`DROP COLUMN\` ikut membuang isinya, dan tidak bisa dibatalkan dengan \`ROLLBACK\`.`
    },
    {
      petunjuk: 'Salah satunya meminta nama kolom dua kali.',
      jawab: `\`MODIFY\` mengubah tipe atau aturan kolom, namanya tetap. \`CHANGE\` bisa mengubah **nama** sekaligus tipenya, jadi nama lama dan nama baru wajib ditulis.`,
      bahasa: 'sql',
      kode: `CREATE TABLE customers (cust_id CHAR(13) NOT NULL PRIMARY KEY, cust_name VARCHAR(30));
ALTER TABLE customers CHANGE cust_id cust_ktp CHAR(15) NOT NULL;
DESC customers;`,
      keluaran: `+-----------+-------------+------+-----+---------+-------+
| Field     | Type        | Null | Key | Default | Extra |
+-----------+-------------+------+-----+---------+-------+
| cust_ktp  | char(15)    | NO   | PRI | NULL    |       |
| cust_name | varchar(30) | YES  |     | NULL    |       |
+-----------+-------------+------+-----+---------+-------+`,
      catatan: `Tulis ulang \`NOT NULL\`-nya. Aturan yang tidak ditulis ulang akan hilang (untuk kolom kunci utama, MySQL tetap memaksanya).`
    },
    {
      petunjuk: `\`DELETE\` menghapus isi. \`TRUNCATE\` membuat tabelnya seperti baru.`,
      bahasa: 'sql',
      kode: `CREATE TABLE t (id INT AUTO_INCREMENT PRIMARY KEY, x CHAR(1));
INSERT INTO t (x) VALUES ('a'),('b'),('c'),('d'),('e');
DELETE FROM t;
INSERT INTO t (x) VALUES ('f');
SELECT id AS setelah_delete FROM t;
TRUNCATE TABLE t;
INSERT INTO t (x) VALUES ('g');
SELECT id AS setelah_truncate FROM t;`,
      keluaran: `+----------------+
| setelah_delete |
+----------------+
|              6 |
+----------------+
+------------------+
| setelah_truncate |
+------------------+
|                1 |
+------------------+`,
      catatan: `\`DELETE\` menghapus baris satu per satu dan penghitung nomornya dibiarkan, jadi lanjut ke 6. \`TRUNCATE\` membuang lalu membuat ulang tabelnya, sehingga penghitungnya kembali ke 1.`
    },
    {
      petunjuk: 'Yang cepat ditolak justru karena ada yang menunjuk.',
      bahasa: 'sql',
      kode: `CREATE TABLE pesanan (id INT PRIMARY KEY);
CREATE TABLE detail_pesanan (id INT PRIMARY KEY, pesanan_id INT, FOREIGN KEY (pesanan_id) REFERENCES pesanan(id));
INSERT INTO pesanan VALUES (1),(2);
INSERT INTO detail_pesanan VALUES (1,1);
TRUNCATE TABLE pesanan;
DELETE FROM pesanan;
TRUNCATE TABLE detail_pesanan;
DELETE FROM pesanan;
SELECT COUNT(*) FROM pesanan;`,
      keluaran: `ERROR 1701 (42000): Cannot truncate a table referenced in a foreign key constraint (\`latihan\`.\`detail_pesanan\`, CONSTRAINT \`detail_pesanan_ibfk_1\`)
ERROR 1451 (23000): Cannot delete or update a parent row: a foreign key constraint fails (\`latihan\`.\`detail_pesanan\`, CONSTRAINT \`detail_pesanan_ibfk_1\` FOREIGN KEY (\`pesanan_id\`) REFERENCES \`pesanan\` (\`id\`))
+----------+
| COUNT(*) |
+----------+
|        0 |
+----------+`,
      catatan: `- \`TRUNCATE pesanan\` ditolak (1701) selama ada tabel yang menunjuknya, **walaupun** tabel anak itu kosong.
- \`DELETE FROM pesanan\` ditolak (1451) selama ada rincian yang menunjuk.
- Yang bisa: kosongkan \`detail_pesanan\` dengan \`TRUNCATE\`, lalu \`DELETE FROM pesanan\`. Untuk sejuta baris, hapus bertahap dengan \`LIMIT\`.

Mematikan \`FOREIGN_KEY_CHECKS\` memang membuat \`TRUNCATE\` jalan, tetapi rinciannya bisa menjadi yatim kalau lupa dikosongkan.`
    },
    {
      petunjuk: 'Apa isi kolom baru itu untuk 500 baris yang sudah ada?',
      bahasa: 'sql',
      kode: `CREATE TABLE karyawan (id INT PRIMARY KEY, nama VARCHAR(30));
INSERT INTO karyawan VALUES (1,'Rina'),(2,'Budi');
ALTER TABLE karyawan ADD status VARCHAR(10) NOT NULL;
SELECT id, nama, status, status = '' AS kosong FROM karyawan;
ALTER TABLE karyawan DROP COLUMN status;
ALTER TABLE karyawan ADD status VARCHAR(10) NULL;
UPDATE karyawan SET status = 'aktif' WHERE status IS NULL;
ALTER TABLE karyawan MODIFY status VARCHAR(10) NOT NULL;
SELECT * FROM karyawan;`,
      keluaran: `+----+------+--------+--------+
| id | nama | status | kosong |
+----+------+--------+--------+
|  1 | Rina |        |      1 |
|  2 | Budi |        |      1 |
+----+------+--------+--------+
+----+------+--------+
| id | nama | status |
+----+------+--------+
|  1 | Rina | aktif  |
|  2 | Budi | aktif  |
+----+------+--------+`,
      catatan: `MySQL menerimanya, tetapi mengisi baris lama dengan **teks kosong** tanpa memberi tahu. Kolomnya "wajib diisi", padahal isinya tidak berarti. DBMS lain, misalnya PostgreSQL, langsung menolaknya.

Urutan yang aman: tambahkan sebagai \`NULL\`, isi nilainya, baru kunci dengan \`NOT NULL\`. Jalan pintasnya \`NOT NULL DEFAULT 'aktif'\`, kalau satu nilai memang benar untuk semua.`
    }
  ]
});

TOPICS.push({
  id: 'basdat-dml',
  judul: 'DML — INSERT, UPDATE & DELETE',
  kategori: 'basis-data',
  tag: ['DML', 'INSERT', 'UPDATE', 'DELETE', 'WHERE', 'transaksi'],
  ringkas: 'Mengisi, mengubah, dan menghapus data — beserta satu kelalaian yang bisa merusak seluruh tabel.',

  fungsi: `**Memasukkan, mengubah, dan menghapus isi tabel — dengan pengaman supaya tidak salah sasaran.**

Ini perintah yang paling sering dijalankan aplikasi, dan yang paling sering merusak data kalau lengah.

Terpakai di:

- **Setiap fitur aplikasi** — mendaftar, menyunting profil, membatalkan pesanan
- **Mengisi data awal** saat menyiapkan basis data
- **Impor data** dari CSV atau sistem lama
- **Perbaikan data** — memperbaiki nilai yang salah masuk

Kecelakaan paling terkenal di seluruh dunia basis data adalah **UPDATE tanpa WHERE**. Satu Enter, dan setiap baris di tabel berubah.

Karena itu topik ini bukan sekadar sintaks — ia tentang **kebiasaan kerja yang mencegah kecelakaan**.`,

  feynman: {
    inti: `Tiga perintah ini adalah **pensil dan penghapus** untuk isi tabel: \`INSERT\` menulis baris baru, \`UPDATE\` membetulkan, \`DELETE\` menghapus.

Yang membuatnya berbahaya adalah \`WHERE\`. Tanpa \`WHERE\`, perintahnya bukan "betulkan alamat Budi" melainkan "betulkan alamat **semua orang** menjadi alamat ini". Basis data tidak bertanya "yakin?". Ia mengerjakan persis yang diminta, lalu menjawab dengan jumlah baris yang berubah.`,
    istilah: [
      { awam: 'menulis baris baru', teknis: 'INSERT' },
      { awam: 'membetulkan isi', teknis: 'UPDATE' },
      { awam: 'menghapus baris', teknis: 'DELETE' },
      { awam: 'penunjuk baris mana', teknis: 'klausa WHERE' },
      { awam: 'laporan berapa yang berubah', teknis: 'rows affected' }
    ],
    uji: [
      'Apa yang terjadi kalau UPDATE dijalankan tanpa WHERE?',
      'Kenapa jumlah baris yang berubah selalu perlu dibaca?',
      'Bagaimana cara aman mencoba UPDATE sebelum benar-benar menyimpannya?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa mengubah data dengan aman memakai transaksi, dan punya kebiasaan yang membuat UPDATE tanpa WHERE hampir mustahil terjadi.`,
    alat: [
      'DBMS yang mendukung transaksi',
      'Klien basis data'
    ],
    langkah: [
      { judul: 'Sebutkan kolomnya saat INSERT',
        isi: `Tulis \`INSERT INTO mahasiswa (nim, nama, angkatan) VALUES (...)\`, bukan \`INSERT INTO mahasiswa VALUES (...)\`.

Bentuk kedua bergantung pada **urutan kolom**, dan urutan itu bisa berubah kalau ada yang menambah kolom baru.

Bentuk pertama tetap benar apa pun yang terjadi pada strukturnya.` },
      { judul: 'Masukkan banyak baris sekaligus',
        isi: `Satu perintah dengan banyak baris jauh lebih cepat daripada banyak perintah:

- \`INSERT INTO t (a, b) VALUES (1,2), (3,4), (5,6);\`

Untuk seribu baris, selisihnya bisa puluhan kali lipat, karena tiap perintah punya biaya tetap sendiri.` },
      { judul: 'Selalu jalankan SELECT dulu',
        isi: `Sebelum \`UPDATE\` atau \`DELETE\`, jalankan \`SELECT\` dengan **WHERE yang sama persis**.

Lihat berapa baris yang muncul. Kalau jumlahnya tidak sesuai harapanmu, WHERE-mu salah — dan kamu baru saja menghindari kerusakan.

Jadikan ini kebiasaan yang tidak pernah dilewati, bahkan untuk perubahan yang terasa sepele.` },
      { judul: 'Pakai transaksi sebagai jaring pengaman',
        isi: `- \`BEGIN;\` atau \`START TRANSACTION;\`
- jalankan perubahanmu
- \`SELECT\` untuk memeriksa hasilnya
- kalau benar \`COMMIT;\`, kalau salah \`ROLLBACK;\`

Selama belum \`COMMIT\`, semuanya masih bisa dibatalkan. Ini pengaman terbaik yang tersedia, dan gratis.

Catatan: di MySQL, tabel harus bertipe InnoDB agar transaksi bekerja.` },
      { judul: 'Nyalakan mode aman di MySQL',
        isi: `MySQL punya \`SET SQL_SAFE_UPDATES = 1;\` yang **menolak** \`UPDATE\` dan \`DELETE\` tanpa WHERE yang memakai kunci.

Ini pengaman tambahan yang layak dinyalakan di lingkungan pengembangan, dan sangat layak di produksi.` },
      { judul: 'Kenali empat operasi CRUD',
        isi: `Setiap aplikasi berputar di sekitar empat ini:

- **Create** → \`INSERT\`
- **Read** → \`SELECT\`
- **Update** → \`UPDATE\`
- **Delete** → \`DELETE\`

Latihannya: buat satu program kecil yang melakukan keempatnya pada satu tabel. Itu kerangka dari hampir semua aplikasi yang akan kamu buat.` },
      { judul: 'Pertimbangkan penghapusan lunak',
        isi: `Untuk data penting, sering lebih baik **menandai terhapus** daripada benar-benar menghapus:

- tambah kolom \`dihapus_pada DATETIME NULL\`
- alih-alih \`DELETE\`, jalankan \`UPDATE ... SET dihapus_pada = NOW()\`
- semua \`SELECT\` menambahkan \`WHERE dihapus_pada IS NULL\`

Datanya masih ada kalau ternyata dihapus keliru — dan itu sering terjadi.` }
    ],
    cek: [
      'Setiap UPDATE dan DELETE-mu didahului SELECT dengan WHERE yang sama',
      'Kamu sudah pernah membatalkan perubahan dengan ROLLBACK dan datanya kembali utuh',
      'Perintah INSERT-mu selalu menyebutkan nama kolomnya'
    ]
  },
  judulLogicSyntax: 'Bedah Kueri — kenapa ditulis begitu',

  konsep: `
Kalau DDL mengurus kerangka, **DML** mengurus isinya. Hanya ada tiga perintah, tetapi satu di antaranya adalah perintah paling berbahaya di seluruh SQL.

**\`INSERT\` — memasukkan baris baru**

Ada dua bentuk, dan pilihannya bukan soal selera:

- **Tanpa menyebut kolom:** \`INSERT INTO data VALUES ('6104786', 'John Wick', '34th East Boulevard');\` Nilainya harus lengkap dan **urutannya harus persis sama** dengan urutan kolom di tabel.
- **Dengan menyebut kolom:** \`INSERT INTO data (id, nama) VALUES ('6104786', 'John Wick');\` Boleh sebagian kolom saja, urutannya bebas.

Bentuk kedua **lebih dianjurkan**, karena bentuk pertama akan diam-diam salah kalau suatu hari ada yang menambah kolom di tengah lewat \`ALTER TABLE ... AFTER\`.

**\`UPDATE\` — mengubah baris yang sudah ada**

\`UPDATE customer SET cust_address = 'Jalan Melati Nomor 12', cust_city = 'Pekalongan' WHERE cust_id = 10002;\`

Perhatikan polanya: **\`SET\` menyebut apa yang diubah, \`WHERE\` menyebut baris mana yang diubah.** Beberapa kolom dipisah **koma**, bukan \`AND\`. Ini kekeliruan yang sering terjadi karena \`AND\` terasa alami dalam kalimat "ubah alamat **dan** kota".

**\`DELETE\` — membuang baris**

\`DELETE FROM data WHERE data_id = '6104786';\`

**Bahaya \`WHERE\` yang terlupa**

Inilah bagian terpenting dari topik ini.

- \`UPDATE customers SET cust_city = 'Pekalongan';\` — **seluruh** pelanggan pindah ke Pekalongan.
- \`DELETE FROM customers;\` — **seluruh** pelanggan lenyap.

Keduanya dijalankan tanpa peringatan, tanpa konfirmasi. MySQL menganggap kamu memang bermaksud begitu. Kalau tabelnya sejuta baris, sejuta baris itu berubah dalam sekejap.

Dua kebiasaan yang menyelamatkan:

- **Jalankan \`SELECT\` dengan \`WHERE\` yang sama lebih dulu.** Lihat berapa baris yang kena. Kalau angkanya sesuai harapan, baru ganti \`SELECT *\` menjadi \`UPDATE ... SET\` atau \`DELETE\`.
- **Tulis \`WHERE\`-nya lebih dulu**, baru bagian depannya. Terdengar aneh, tetapi menghilangkan kemungkinan lupa.

**Transaksi — jaring pengaman**

\`START TRANSACTION;\` lalu perintahmu, lalu \`COMMIT;\` untuk mengesahkan atau \`ROLLBACK;\` untuk membatalkan. Selama belum \`COMMIT\`, perubahanmu belum permanen dan bisa dibatalkan sepenuhnya. Ini hanya berlaku pada mesin penyimpanan **InnoDB**, yang untungnya sudah menjadi bawaan MariaDB modern.
`,

  logicSyntax: [
    {
      bahasa: 'sql',
      kode: '-- Bentuk 1: tanpa nama kolom, urutan HARUS sama persis\nINSERT INTO data VALUES (\'6104786\', \'John Wick\', \'34th East Boulevard\');\n\n-- Bentuk 2: sebut kolomnya, urutan bebas, boleh sebagian\nINSERT INTO data (data_id, nama) VALUES (\'6104786\', \'John Wick\');\n\n-- Banyak baris sekaligus\nINSERT INTO data (data_id, nama) VALUES\n  (\'001\', \'Andi\'),\n  (\'002\', \'Budi\'),\n  (\'003\', \'Citra\');',
      penjelasan: `
Bentuk pertama lebih pendek, dan itulah yang membuatnya berbahaya.

Ia bergantung sepenuhnya pada **urutan kolom di tabel**. Selama tabelnya belum berubah, tidak masalah. Tapi begitu ada yang menjalankan \`ALTER TABLE data ADD email VARCHAR(50) AFTER nama;\`, seluruh perintah \`INSERT\` bentuk pertama yang sudah kamu tulis jadi salah — alamat akan masuk ke kolom email. Kalau jumlah nilainya jadi tidak cocok, MySQL setidaknya menolak dengan *"Column count doesn't match value count at row 1"*. Yang lebih buruk adalah ketika jumlahnya kebetulan tetap cocok: datanya masuk ke kolom yang salah **tanpa error sama sekali**.

Bentuk kedua kebal terhadap perubahan itu, karena menyebut tujuannya secara eksplisit. Ia juga memungkinkan mengisi sebagian kolom saja — sisanya diisi \`DEFAULT\` atau \`NULL\`. Ini yang kamu butuhkan saat ada kolom \`AUTO_INCREMENT\` yang tidak boleh kamu isi sendiri.

Soal tanda kutip: **nilai teks dan tanggal wajib pakai kutip tunggal**, angka tidak perlu. Menulis \`'123'\` untuk kolom \`INT\` memang tetap diterima MySQL karena ia mengubahnya sendiri, tetapi kebiasaan ini menyembunyikan kesalahan tipe dan sebaiknya dihindari.

Bentuk banyak baris sekaligus jauh lebih cepat daripada menjalankan \`INSERT\` berulang kali, karena hanya sekali perjalanan ke server dan sekali penulisan log.
`
    },
    {
      bahasa: 'sql',
      kode: '-- BENAR: beberapa kolom dipisah KOMA\nUPDATE customer\nSET cust_address = \'Jalan Melati Nomor 12\',\n    cust_city    = \'Pekalongan\',\n    cust_region  = \'JTG\'\nWHERE cust_id = 10002;\n\n-- SALAH: memakai AND -- tidak error, tapi hasilnya kacau\n-- UPDATE customer SET a = 1 AND b = 2 WHERE ...;',
      penjelasan: `
Dua kesalahan khas ada di sini, dan yang kedua jauh lebih licik.

**Pertama, pemisah antar kolom adalah koma, bukan \`AND\`.** Bagian \`SET\` adalah daftar penugasan, sama seperti daftar kolom pada \`CREATE TABLE\`.

Kenapa memakai \`AND\` berbahaya? Karena **MySQL tidak selalu menolaknya**. Ia akan membaca \`a = 1 AND b = 2\` sebagai satu ekspresi logika, menghitungnya menjadi \`0\` atau \`1\`, lalu menyimpan hasil itu ke kolom \`a\`. Kolom \`b\` tidak tersentuh sama sekali. Jadi perintahnya sukses, tidak ada pesan error, dan datamu rusak diam-diam. Ini jenis bug yang paling mahal.

**Kedua, perhatikan bahwa \`WHERE cust_id = 10002\` memakai satu tanda sama dengan.** Di SQL, \`=\` berarti perbandingan pada \`WHERE\` dan berarti penugasan pada \`SET\`. Tidak ada \`==\` seperti di bahasa pemrograman. Kalau kamu terbiasa dengan C atau Python, ini butuh penyesuaian.

Satu kebiasaan yang layak ditiru: sebelum menjalankan \`UPDATE\` ini, jalankan dulu

\`SELECT * FROM customer WHERE cust_id = 10002;\`

Kalau yang muncul memang baris yang kamu maksud, tinggal ganti bagian depannya. Perhatikan juga keluaran MySQL sesudahnya: *"Rows matched: 1 Changed: 1"*. Kalau **matched** menunjukkan angka yang jauh lebih besar dari dugaanmu, kamu baru saja mengubah lebih banyak baris daripada yang diinginkan.
`
    },
    {
      bahasa: 'sql',
      kode: '-- Jaring pengaman: coba dulu, batalkan kalau salah\nSTART TRANSACTION;\n\nDELETE FROM products WHERE prod_id = \'TNT2\';\nSELECT * FROM products;        -- periksa hasilnya\n\nROLLBACK;                      -- batalkan, data kembali utuh\n-- COMMIT;                     -- atau sahkan kalau sudah yakin',
      penjelasan: `
Transaksi adalah tombol urung yang tidak dimiliki perintah biasa.

Antara \`START TRANSACTION\` dan \`COMMIT\`, semua perubahanmu bersifat **sementara**. Kamu bisa melihat hasilnya lewat \`SELECT\`, tetapi pengguna lain **belum** melihatnya. Kalau ternyata salah, \`ROLLBACK\` mengembalikan segalanya seperti semula.

Ini menjawab ketakutan terbesar saat menjalankan \`DELETE\` di data sungguhan. Alih-alih berharap \`WHERE\`-nya benar, kamu bisa membuktikannya dulu.

Empat sifat yang dijamin transaksi dikenal dengan singkatan **ACID**, dan ini sering ditanyakan:

- **Atomicity** — semua berhasil, atau semua batal. Tidak ada setengah jadi.
- **Consistency** — basis data berpindah dari satu keadaan sah ke keadaan sah lain; aturan seperti foreign key tetap terjaga.
- **Isolation** — transaksi yang berjalan bersamaan tidak saling mengintip hasil setengah jadi.
- **Durability** — begitu \`COMMIT\` selesai, datanya bertahan meski listrik mati sedetik kemudian.

Contoh klasik kenapa **atomicity** penting: transfer uang. Kurangi saldo A, tambah saldo B. Kalau server mati di antara keduanya, uang lenyap. Dengan transaksi, keduanya dianggap satu kesatuan yang tidak bisa dipisah.

Perhatikan dua batasan penting: transaksi hanya bekerja pada mesin **InnoDB**, dan perintah **DDL seperti \`CREATE\`, \`ALTER\`, \`TRUNCATE\` tidak bisa di-\`ROLLBACK\`** — bahkan menjalankannya di tengah transaksi akan diam-diam meng-\`COMMIT\` transaksi yang sedang berjalan.
`
    }
  ],

  kode: {
    sql: String.raw`-- ============================================
-- DML: mengisi, mengubah, menghapus
-- ============================================

USE orderentry;

-- ---------- INSERT ----------
-- Bentuk aman: sebut kolomnya
INSERT INTO customers (cust_id, cust_name, cust_city)
  VALUES ('10002', 'Haikal', 'Pekalongan');

-- Banyak baris sekaligus: satu perjalanan ke server
INSERT INTO orders (order_num, order_date, cust_id, order_quantity) VALUES
  (20005, '2005-09-01', '10002', 1),
  (20006, '2005-09-28', '10002', 1),
  (20007, '2005-09-30', '10004', 1);

-- Salah jumlah nilai -> ditolak, untung ketahuan
-- INSERT INTO orders VALUES ('2005', '2005-09-01', '10002');
-- ERROR 1136: Column count doesn't match value count at row 1

-- ---------- UPDATE ----------
-- Langkah 1: pastikan dulu baris mana yang kena
SELECT * FROM customers WHERE cust_id = '10002';

-- Langkah 2: baru ubah. Antar kolom dipisah KOMA
UPDATE customers
SET cust_address = 'Jalan Melati Nomor 12',
    cust_city    = 'Pekalongan'
WHERE cust_id = '10002';

-- ---------- DELETE ----------
DELETE FROM products WHERE prod_id = 'TNT2';
DELETE FROM vendors  WHERE vend_id = 1006;

-- ---------- Yang TIDAK boleh dilakukan ----------
-- UPDATE customers SET cust_city = 'Pekalongan';   -- SEMUA baris kena
-- DELETE FROM customers;                           -- SEMUA baris hilang

-- ---------- Jaring pengaman ----------
START TRANSACTION;
DELETE FROM orders WHERE order_date < '2005-01-01';
SELECT COUNT(*) FROM orders;      -- masih sesuai harapan?
ROLLBACK;                         -- batal; ganti COMMIT kalau sudah yakin`
  },

  output: `MariaDB [orderentry]> INSERT INTO orders VALUES ('2005', '2005-09-01', '10002');
ERROR 1136 (21S01): Column count doesn't match value count at row 1

MariaDB [orderentry]> DESC orders;
+----------------+---------+------+-----+---------+-------+
| Field          | Type    | Null | Key | Default | Extra |
+----------------+---------+------+-----+---------+-------+
| order_num      | int(11) | NO   | PRI | NULL    |       |
| order_date     | date    | NO   |     | NULL    |       |
| cust_id        | char(5) | NO   | MUL | NULL    |       |
| order_quantity | int(30) | YES  |     | NULL    |       |
+----------------+---------+------+-----+---------+-------+
4 rows in set (0.002 sec)

MariaDB [orderentry]> UPDATE customers SET cust_city = 'Pekalongan' WHERE cust_id = '10002';
Query OK, 1 row affected (0.005 sec)
Rows matched: 1  Changed: 1  Warnings: 0

MariaDB [orderentry]> DELETE FROM products WHERE prod_id = 'TNT2';
Query OK, 1 row affected (0.006 sec)`,

  proyek: [
    {
      nama: '"Query OK, 1 row affected, 1 warning" (Praktikum Basis Data, pertemuan 9)',
      isi: `Aku memasukkan pelanggan baru dengan negara bagian \`NewYork\`. Jawabannya \`Query OK, 1 row affected, 1 warning\`. Waktu itu aku tidak memeriksa peringatannya.

Kolomnya bertipe \`varchar(5)\`, sedangkan \`NewYork\` tujuh huruf. Aku mengulanginya di MySQL sementara dengan dua pengaturan:

- mode longgar: diterima dengan peringatan \`Data truncated\`, dan yang tersimpan adalah **NewYo**
- mode ketat: ditolak dengan \`Data too long for column\`

Mode ketat terlihat lebih galak, tetapi justru melindungi data. Kalau muncul kata "warning", jalankan \`SHOW WARNINGS;\` saat itu juga, karena pesannya hilang setelah perintah berikutnya.`
    },
    {
      nama: 'Tanda kutip yang tidak ditutup (Responsi 1 Basis Data)',
      isi: `Di tengah responsi aku mengetik \`'65);\` tanpa kutip penutup. Prompt-nya berubah dari \`->\` menjadi \`'>\`, dan titik koma berikutnya tidak menghasilkan apa-apa.

Prompt \`'>\` adalah pesan: "aku masih menunggu kutip penutup". Semua yang kamu ketik dianggap bagian dari tulisan. Jalan keluarnya: ketik \`'\` untuk menutupnya, lalu titik koma. Perintahnya akan gagal dengan pesan galat, dan prompt-nya kembali normal.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menjalankan UPDATE atau DELETE tanpa WHERE.',
      kenapa: 'Perintahnya berlaku untuk seluruh baris. Tidak ada konfirmasi, tidak ada peringatan, dan pada tabel besar semuanya selesai dalam sekejap. Kalau tidak sedang di dalam transaksi, tidak ada cara mengembalikan selain memulihkan dari cadangan. Ini kesalahan yang paling sering diceritakan orang sebagai pengalaman terburuknya dengan basis data.',
      benar: 'Selalu jalankan SELECT dengan WHERE yang sama lebih dulu untuk melihat baris mana yang kena. Biasakan mengetik bagian WHERE sebelum mengetik bagian UPDATE atau DELETE-nya.'
    },
    {
      salah: 'Memisahkan beberapa kolom pada UPDATE dengan AND, bukan koma.',
      kenapa: 'MySQL tidak selalu menolaknya. Ia membaca a = 1 AND b = 2 sebagai ekspresi logika bernilai 0 atau 1, lalu menyimpan angka itu ke kolom a, sementara kolom b tidak tersentuh. Perintahnya dilaporkan sukses sehingga kerusakan tidak terdeteksi sampai lama kemudian.',
      benar: 'UPDATE t SET a = 1, b = 2 WHERE ...; — koma antar kolom. AND hanya dipakai di bagian WHERE.'
    },
    {
      salah: 'Memakai INSERT INTO tabel VALUES (...) tanpa menyebut kolom.',
      kenapa: 'Perintahnya terikat pada urutan kolom saat itu. Begitu ada yang menambah atau menyisipkan kolom lewat ALTER TABLE, nilai-nilainya masuk ke kolom yang salah. Kalau jumlahnya kebetulan masih cocok, tidak ada error sama sekali dan data tercampur diam-diam.',
      benar: 'Selalu sebut kolomnya: INSERT INTO t (kolom1, kolom2) VALUES (...);. Sedikit lebih panjang, tetapi kebal terhadap perubahan struktur.'
    },
    {
      salah: 'Lupa memberi tanda kutip pada nilai teks dan tanggal.',
      kenapa: 'MySQL akan menganggapnya nama kolom, lalu melapor "Unknown column \'Pekalongan\' in \'where clause\'". Pesan ini membingungkan karena menyebut kata yang jelas-jelas bukan kolom, sehingga pemula sering mencari kesalahan di tempat lain.',
      benar: "Bungkus semua teks dan tanggal dengan kutip tunggal: WHERE cust_city = 'Pekalongan'. Angka murni tidak perlu dikutip."
    },
    {
      salah: 'Mengira transaksi bisa membatalkan segala hal, termasuk TRUNCATE dan ALTER TABLE.',
      kenapa: 'DDL tidak ikut aturan transaksi. Menjalankan TRUNCATE atau ALTER di tengah transaksi justru diam-diam meng-COMMIT transaksi yang sedang berjalan, sehingga perubahan sebelumnya yang tadinya masih bisa dibatalkan malah terlanjur permanen.',
      benar: 'Batasi transaksi untuk INSERT, UPDATE, dan DELETE. Untuk perubahan struktur, buat cadangan dulu dengan mysqldump.'
    }
  ],

  analogi: `Bayangkan buku besar keuangan yang ditulis dengan pena.

**\`INSERT\`** adalah menulis baris baru di bawah. Kalau kamu menulis angka di kolom yang salah karena tidak melihat judul kolomnya, tidak akan ada yang menegur — angkanya terlihat sah, hanya berada di tempat yang keliru. Itulah kenapa menyebut nama kolom pada \`INSERT\` sepadan dengan usahanya.

**\`UPDATE\`** adalah mencoret angka lama dan menulis yang baru. Bagian **\`WHERE\`** adalah jarimu yang menunjuk baris mana yang mau dicoret. **Tanpa jari penunjuk, kamu mencoret seluruh halaman.**

**\`DELETE\`** adalah menghapus baris itu sama sekali. Sama juga: tanpa jari penunjuk, seluruh halaman kosong.

**Transaksi** adalah menulis dulu di kertas buram. Kamu boleh coret-coret sesukanya, melihat hasilnya, dan baru menyalinnya ke buku besar kalau sudah yakin — itu \`COMMIT\`. Kalau ternyata salah, kertas buramnya diremas dan dibuang, buku besarnya tidak pernah tersentuh — itu \`ROLLBACK\`.

Yang perlu diingat: kertas buram ini tidak berlaku untuk pekerjaan tukang. Kalau kamu **merobek halaman** dari buku besar — itu \`TRUNCATE\` dan \`ALTER\` — remasan kertas buram tidak bisa mengembalikan halaman yang sudah robek.`,

  latihan: [
    'Buat tabel data(data_id, nama, alamat), sisipkan tiga baris dengan bentuk INSERT yang menyebut nama kolom, lalu tampilkan isinya.',
    'Tuliskan satu perintah UPDATE yang mengubah alamat, kota, dan wilayah seorang pelanggan sekaligus. Jelaskan kenapa pemisahnya koma dan apa yang terjadi kalau memakai AND.',
    'Jalankan SELECT COUNT(*) dengan syarat tertentu, lalu jalankan DELETE dengan syarat yang sama. Bandingkan angka dari COUNT dengan laporan "rows affected". Kenapa langkah ini layak dibiasakan?',
    'Di dalam transaksi, hapus semua pesanan sebelum tahun 2005, periksa jumlah baris yang tersisa, lalu batalkan dengan ROLLBACK. Buktikan datanya kembali utuh.',
    'Jelaskan keempat sifat ACID dengan contoh transfer uang antarrekening. Sifat mana yang mencegah uang lenyap ketika server mati di tengah proses?'
  ],
  kunci: [
    {
      petunjuk: 'Sebutkan kolomnya, supaya tetap benar walau urutan tabel berubah.',
      bahasa: 'sql',
      kode: `CREATE TABLE data (data_id INT PRIMARY KEY, nama VARCHAR(30) NOT NULL, alamat VARCHAR(50));
INSERT INTO data (data_id, nama, alamat) VALUES (1, 'Rina', 'Solo'), (2, 'Budi', 'Tegal'), (3, 'Sari', NULL);
SELECT * FROM data;`,
      keluaran: `+---------+------+--------+
| data_id | nama | alamat |
+---------+------+--------+
|       1 | Rina | Solo   |
|       2 | Budi | Tegal  |
|       3 | Sari | NULL   |
+---------+------+--------+`
    },
    {
      petunjuk: `\`AND\` menghasilkan satu nilai benar atau salah.`,
      bahasa: 'sql',
      kode: `CREATE TABLE pelanggan (id INT PRIMARY KEY, alamat VARCHAR(30), kota VARCHAR(20), wilayah VARCHAR(20));
INSERT INTO pelanggan VALUES (1, 'Jl. Lama', 'Tegal', 'Barat'), (2, 'Jl. Lama', 'Tegal', 'Barat');
UPDATE pelanggan SET alamat = 'Jl. Melati 12', kota = 'Solo', wilayah = 'Timur' WHERE id = 1;
UPDATE pelanggan SET wilayah = 'Timur' AND kota = 'Solo' WHERE id = 2;
SET SESSION sql_mode = '';                 -- meniru server dengan aturan longgar
UPDATE pelanggan SET wilayah = 'Timur' AND kota = 'Solo' WHERE id = 2;
SELECT * FROM pelanggan;`,
      keluaran: `ERROR 1292 (22007): Truncated incorrect DOUBLE value: 'Timur'
+----+---------------+-------+---------+
| id | alamat        | kota  | wilayah |
+----+---------------+-------+---------+
|  1 | Jl. Melati 12 | Solo  | Timur   |
|  2 | Jl. Lama      | Tegal | 0       |
+----+---------------+-------+---------+`,
      catatan: `Koma memisahkan beberapa penugasan. Dengan \`AND\`, MySQL membaca \`wilayah = ('Timur' AND kota = 'Solo')\`, yaitu **satu** penugasan berisi hasil logika.

Pada aturan bawaan yang ketat, perintah itu ditolak karena 'Timur' bukan angka. Pada server yang longgar, ia diterima: baris 2 tetap di Tegal, dan \`wilayah\`-nya berubah menjadi 0. Kesalahan yang ditolak masih lebih baik daripada yang diam-diam merusak data.`
    },
    {
      petunjuk: 'Syarat yang sama harus menghasilkan angka yang sama.',
      bahasa: 'sql',
      kode: `CREATE TABLE pesanan (id INT PRIMARY KEY, tgl DATE, status VARCHAR(10));
INSERT INTO pesanan VALUES (1,'2025-01-02','batal'),(2,'2025-02-03','selesai'),(3,'2025-03-04','batal');
SELECT COUNT(*) AS akan_dihapus FROM pesanan WHERE status = 'batal';
DELETE FROM pesanan WHERE status = 'batal';
SELECT ROW_COUNT() AS terhapus;`,
      keluaran: `+--------------+
| akan_dihapus |
+--------------+
|            2 |
+--------------+
+----------+
| terhapus |
+----------+
|        2 |
+----------+`,
      catatan: `Kalau \`COUNT\` menjawab 2 padahal kamu mengira 2.000, atau sebaliknya, syaratmu salah dan **belum ada yang hilang**. Biasakan ini, karena \`DELETE\` tidak bertanya "yakin?".`
    },
    {
      petunjuk: `\`START TRANSACTION\`, hapus, periksa, \`ROLLBACK\`, periksa lagi.`,
      bahasa: 'sql',
      kode: `CREATE TABLE pesanan (id INT PRIMARY KEY, tgl DATE);
INSERT INTO pesanan VALUES (1,'2003-05-01'),(2,'2004-12-31'),(3,'2005-01-01'),(4,'2006-07-07');
START TRANSACTION;
DELETE FROM pesanan WHERE tgl < '2005-01-01';
SELECT COUNT(*) AS sisa FROM pesanan;
ROLLBACK;
SELECT COUNT(*) AS setelah_rollback FROM pesanan;`,
      keluaran: `+------+
| sisa |
+------+
|    2 |
+------+
+------------------+
| setelah_rollback |
+------------------+
|                4 |
+------------------+`,
      catatan: `Ini hanya berlaku untuk tabel InnoDB. Perintah DDL seperti \`TRUNCATE\` dan \`DROP\` tidak bisa dibatalkan di MySQL, dan malah mengunci perubahan sebelumnya.`
    },
    {
      petunjuk: `Transfer 50.000 dari Rina ke Budi adalah dua \`UPDATE\`.`,
      jawab: `- **Atomicity**: pengurangan dan penambahan terjadi dua-duanya, atau tidak sama sekali
- **Consistency**: aturan tetap terpenuhi, misalnya saldo tidak negatif dan jumlah uang keseluruhan tetap
- **Isolation**: orang lain yang membaca di tengah proses tidak melihat uang yang "menghilang" sementara
- **Durability**: setelah dinyatakan berhasil, hasilnya tetap ada walaupun listrik padam

Yang mencegah uang lenyap ketika server mati **di tengah** proses adalah **atomicity**: saat menyala lagi, transaksi yang belum \`COMMIT\` dibatalkan. Durability menjaga yang **sudah** \`COMMIT\`.`
    }
  ]
});

TOPICS.push({
  id: 'basdat-select',
  judul: 'SELECT — Menyaring & Mengurutkan',
  kategori: 'basis-data',
  tag: ['SELECT', 'WHERE', 'ORDER BY', 'LIKE', 'BETWEEN', 'IN', 'LIMIT', 'DISTINCT'],
  ringkas: 'Perintah yang paling sering dipakai seumur hidup: mengambil tepat baris yang kamu butuhkan.',

  fungsi: `**Mengambil data yang kamu butuhkan saja — bukan semuanya lalu disaring di aplikasi.**

Ini perintah yang paling sering dipakai, dan yang paling menentukan kecepatan aplikasimu.

Terpakai di:

- **Setiap halaman aplikasi** yang menampilkan data
- **Laporan** — dengan penyaringan, pengurutan, dan pembatasan
- **Pencarian** — kolom cari di aplikasi apa pun
- **Pemeriksaan data** sebelum UPDATE atau DELETE

Kesalahan yang paling mahal dan paling sering: **mengambil seluruh tabel lalu menyaring di kode**.

Basis data punya indeks, pengoptimal kueri, dan bertahun-tahun penyempurnaan. Aplikasimu tidak. Membiarkan basis data yang menyaring hampir selalu **puluhan sampai ribuan kali** lebih cepat.`,

  feynman: {
    inti: `SELECT adalah **memesan dengan tepat**. "Tampilkan semuanya" memang mudah, tetapi seperti meminta pelayan membawakan seluruh isi dapur. Pesanan yang baik menyebut tiga hal: kolom apa, baris yang mana, dan urutannya bagaimana.

Basis data membaca pesanan secara harfiah. Kata **tanpa** tanda kutip dianggap nama kolom. Kata yang salah tempat kadang tidak ditolak, tetapi diartikan lain. Dan tanpa permintaan urutan, basis data tidak menjanjikan urutan apa pun.`,
    istilah: [
      { awam: 'kolom yang diminta', teknis: 'daftar SELECT' },
      { awam: 'baris yang mana', teknis: 'WHERE' },
      { awam: 'urutannya', teknis: 'ORDER BY ... ASC / DESC' },
      { awam: 'nama samaran untuk tampilan', teknis: 'alias (AS)' },
      { awam: 'cocok dengan pola', teknis: 'LIKE dengan %' }
    ],
    uji: [
      'Kenapa WHERE cust_country=USA gagal tetapi \'USA\' berhasil?',
      'Apa arti pola \'%A\'? Negara apa lagi yang akan ikut terambil?',
      'Apa yang dijanjikan basis data tentang urutan baris kalau tidak ada ORDER BY?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menulis SELECT dengan penyaringan, pengurutan, dan pembatasan yang tepat, dan sudah mengukur sendiri kenapa menyaring di basis data jauh lebih cepat.`,
    alat: [
      'DBMS apa pun',
      'Tabel berisi sedikitnya 100.000 baris untuk pengukuran'
    ],
    langkah: [
      { judul: 'Sebutkan kolomnya, jangan pakai bintang',
        isi: `\`SELECT nim, nama FROM mahasiswa\` lebih baik daripada \`SELECT *\`.

Alasannya bukan gaya:

- mengurangi data yang dikirim lewat jaringan
- kadang memungkinkan basis data menjawab **dari indeks saja** tanpa membuka tabelnya
- kodemu tidak rusak kalau ada yang menambah kolom baru

Pakai bintang hanya saat menjelajah data secara manual.` },
      { judul: 'Kuasai WHERE dan operatornya',
        isi: `- perbandingan biasa, \`BETWEEN\`, \`IN\`
- \`LIKE 'Ha%'\` — awalan; \`'%zh'\` akhiran; \`'%fiz%'\` di mana saja
- \`IS NULL\` dan \`IS NOT NULL\` — **bukan** \`= NULL\`

Butir terakhir penting: \`= NULL\` **tidak pernah** bernilai benar, karena NULL berarti "tidak diketahui" dan sesuatu yang tidak diketahui tidak bisa dibandingkan.` },
      { judul: 'Perhatikan bahwa awalan bisa memakai indeks',
        isi: `\`LIKE 'Ha%'\` bisa memakai indeks, karena basis data tahu harus mulai mencari dari mana.

\`LIKE '%zh'\` **tidak bisa** — ia harus memeriksa setiap baris.

Ini menjelaskan kenapa pencarian "mengandung" lambat pada tabel besar, dan kenapa mesin pencari memakai teknik lain untuk itu.` },
      { judul: 'Urutkan dan batasi hasilnya',
        isi: `- \`ORDER BY nilai DESC, nama ASC\` — bertingkat, untuk memecah nilai yang sama
- \`LIMIT 10\` — sepuluh teratas
- \`LIMIT 10 OFFSET 20\` — halaman ketiga

Selalu pasangkan \`LIMIT\` dengan \`ORDER BY\`. Tanpa pengurutan, urutan barisnya **tidak dijamin** — dan halaman kedua bisa memuat baris yang sama dengan halaman pertama.` },
      { judul: 'Ukur bedanya sendiri',
        isi: `Ambil tabel berisi 100.000 baris, lalu bandingkan dua cara mencari mahasiswa angkatan 2024:

- ambil semua ke Python, saring dengan perulangan
- \`SELECT ... WHERE angkatan = 2024\`

Ukur waktunya. Selisihnya akan meyakinkanmu lebih dari penjelasan apa pun.` },
      { judul: 'Baca rencana eksekusinya',
        isi: `Tambahkan \`EXPLAIN\` di depan kuerimu.

Cari kata **"index"** — artinya bagus. Cari **"full table scan"** atau \`type: ALL\` — artinya seluruh tabel dibaca satu per satu.

Lalu tambahkan indeks: \`CREATE INDEX idx_angkatan ON mahasiswa(angkatan);\` dan jalankan \`EXPLAIN\` lagi. Perhatikan perubahannya.

Ini keterampilan yang membedakan orang yang bisa SQL dari orang yang bisa membuat SQL **cepat**.` }
    ],
    cek: [
      'Menyaring di basis data terbukti jauh lebih cepat daripada menyaring di Python',
      'EXPLAIN menunjukkan indeks dipakai setelah kamu membuatnya',
      'Setiap LIMIT di kuerimu dipasangkan dengan ORDER BY'
    ]
  },
  judulLogicSyntax: 'Bedah Kueri — kenapa ditulis begitu',

  konsep: `
\`SELECT\` adalah perintah yang akan kamu tulis ribuan kali. Bentuk lengkapnya punya **urutan klausa yang tidak boleh ditukar**:

\`SELECT\` → \`FROM\` → \`WHERE\` → \`GROUP BY\` → \`HAVING\` → \`ORDER BY\` → \`LIMIT\`

Menukar urutannya langsung menghasilkan error sintaks. Yang menarik, **urutan penulisan berbeda dengan urutan pengerjaan** — dan memahami ini menjelaskan banyak hal yang terasa aneh nanti.

Urutan pengerjaan sesungguhnya:

**\`FROM\`** → **\`WHERE\`** → **\`GROUP BY\`** → **\`HAVING\`** → **\`SELECT\`** → **\`ORDER BY\`** → **\`LIMIT\`**

Perhatikan \`SELECT\` dikerjakan **hampir terakhir**. Inilah sebabnya alias yang kamu buat di \`SELECT\` **tidak bisa dipakai di \`WHERE\`** — saat \`WHERE\` berjalan, aliasnya belum ada. Tetapi alias itu **bisa** dipakai di \`ORDER BY\`, karena \`ORDER BY\` berjalan sesudahnya.

**Menyaring dengan \`WHERE\`**

- Pembanding: \`=\`, \`<>\` atau \`!=\`, \`<\`, \`>\`, \`<=\`, \`>=\`
- Penggabung: \`AND\`, \`OR\`, \`NOT\`
- **\`BETWEEN a AND b\`** — rentang, dan **kedua ujungnya ikut**.
- **\`IN (a, b, c)\`** — cocok dengan salah satu dari daftar. Lebih ringkas daripada berderet \`OR\`.
- **\`LIKE\`** — pencocokan pola. **\`%\`** berarti berapa pun karakter, **\`_\`** berarti tepat satu karakter.
- **\`IS NULL\`** — satu-satunya cara memeriksa nilai kosong.

**\`AND\` lebih kuat daripada \`OR\`.** Ini penyebab bug yang sering luput: \`WHERE kota = 'Solo' OR kota = 'Semarang' AND status = 'aktif'\` dibaca mesin sebagai \`kota = 'Solo' OR (kota = 'Semarang' AND status = 'aktif')\`. Semua orang Solo ikut terjaring, aktif maupun tidak. **Gunakan tanda kurung** setiap kali \`AND\` dan \`OR\` bercampur.

**Mengurutkan dengan \`ORDER BY\`**

\`ASC\` menaik (bawaan, boleh tidak ditulis), \`DESC\` menurun. Bisa beberapa kolom: \`ORDER BY kota ASC, nama DESC\` — urutkan kota dulu, dan di dalam kota yang sama urutkan nama terbalik.

**\`LIMIT\`** membatasi jumlah baris. \`LIMIT 5\` mengambil lima teratas; \`LIMIT 10, 5\` melewati sepuluh lalu mengambil lima — ini yang dipakai untuk halaman kedua dan seterusnya.

**\`DISTINCT\`** membuang baris kembar dari hasil. Perhatikan ia berlaku untuk **seluruh baris hasil**, bukan satu kolom saja.
`,

  logicSyntax: [
    {
      bahasa: 'sql',
      kode: 'SELECT * FROM customers;                    -- semua kolom\nSELECT cust_name, cust_city FROM customers; -- kolom terpilih saja\nSELECT DISTINCT cust_city FROM customers;   -- daftar kota tanpa kembar',
      penjelasan: `
**\`SELECT *\`** mengambil semua kolom. Praktis saat menjelajah, tetapi **hindari di kode aplikasi** karena tiga alasan:

- Ia mengirim kolom yang tidak kamu butuhkan, memboroskan waktu baca dan lalu lintas jaringan. Pada tabel dengan kolom \`TEXT\` besar, bedanya terasa.
- Hasilnya berubah diam-diam kalau ada yang menambah kolom lewat \`ALTER TABLE\`, dan kode yang mengandalkan urutan kolom jadi salah.
- Ia menghalangi optimasi bernama *covering index*, yaitu ketika seluruh kolom yang diminta kebetulan sudah ada di dalam indeks sehingga tabelnya tidak perlu disentuh sama sekali.

**\`DISTINCT\`** membuang baris kembar. Yang sering disalahpahami: ia bekerja pada **seluruh baris hasil**, bukan pada kolom pertama saja. Jadi \`SELECT DISTINCT cust_city, cust_name FROM customers\` tidak memberi daftar kota unik — ia memberi daftar **pasangan** kota dan nama yang unik, dan karena namanya berbeda-beda, hampir semua baris akan lolos.

Kalau yang kamu mau benar-benar daftar kota, sebutkan kolom itu saja. Kalau kamu butuh satu nama contoh per kota, itu pekerjaan \`GROUP BY\`, bukan \`DISTINCT\`.
`
    },
    {
      bahasa: 'sql',
      kode: '-- LIKE: % = berapa pun karakter, _ = tepat satu karakter\nSELECT * FROM customers WHERE cust_name LIKE \'A%\';    -- diawali A\nSELECT * FROM customers WHERE cust_name LIKE \'%di\';   -- diakhiri di\nSELECT * FROM customers WHERE cust_name LIKE \'%an%\';  -- memuat an\nSELECT * FROM customers WHERE cust_id   LIKE \'1____\'; -- 1 lalu 4 karakter',
      penjelasan: `
\`LIKE\` memakai dua tanda pengganti, dan membedakannya penting:

- **\`%\`** — berapa pun karakter, **termasuk nol karakter**. Jadi \`'A%'\` juga cocok dengan teks yang isinya cuma \`"A"\`.
- **\`_\`** — **tepat satu** karakter, tidak boleh kurang tidak boleh lebih. \`'1____'\` hanya cocok dengan teks sepanjang tepat lima karakter yang diawali angka 1.

Perhatikan bahwa keduanya berbeda dari tanda pengganti di terminal, di mana \`*\` yang berarti banyak karakter. Di SQL, \`*\` tidak punya arti khusus di dalam \`LIKE\`.

Soal huruf besar-kecil: pada MySQL dengan pengaturan bawaan, \`LIKE\` **tidak peka huruf**, sehingga \`'a%'\` juga menemukan "Andi". Ini bergantung pada *collation* kolomnya, dan bisa berbeda di DBMS lain — PostgreSQL misalnya peka huruf pada \`LIKE\`.

**Yang penting untuk kinerja:** pola yang **diawali \`%\`** seperti \`'%an%'\` tidak bisa memanfaatkan indeks. Mesin terpaksa memeriksa setiap baris satu per satu. Pada tabel jutaan baris, ini perbedaan antara sepersekian detik dan belasan detik. Pola yang diawali huruf tetap seperti \`'A%'\` masih bisa memakai indeks dengan baik.

Kalau kamu benar-benar butuh pencarian kata di tengah teks panjang, yang tepat adalah **indeks FULLTEXT** dengan \`MATCH ... AGAINST\`, bukan \`LIKE '%kata%'\`.
`
    },
    {
      bahasa: 'sql',
      kode: '-- AND lebih kuat daripada OR -- ini sumber bug\nSELECT * FROM customers\nWHERE cust_city = \'Solo\' OR cust_city = \'Semarang\' AND status = \'aktif\';\n-- dibaca: Solo OR (Semarang AND aktif)\n\n-- Yang dimaksud biasanya ini:\nSELECT * FROM customers\nWHERE (cust_city = \'Solo\' OR cust_city = \'Semarang\') AND status = \'aktif\';\n\n-- Lebih ringkas dengan IN\nSELECT * FROM customers\nWHERE cust_city IN (\'Solo\', \'Semarang\') AND status = \'aktif\';',
      penjelasan: `
Ini bug yang tidak pernah menghasilkan pesan error, sehingga hanya ketahuan kalau kamu memeriksa hasilnya dengan teliti.

Sama seperti perkalian lebih kuat daripada penjumlahan dalam matematika, **\`AND\` lebih kuat daripada \`OR\`** dalam logika. Jadi \`a OR b AND c\` selalu berarti \`a OR (b AND c)\`, bukan \`(a OR b) AND c\`.

Akibatnya pada contoh pertama: semua pelanggan Solo ikut terjaring **tanpa peduli statusnya**, karena syarat \`status = 'aktif'\` hanya menempel pada Semarang. Kalau kebetulan sebagian besar pelanggan Solo memang aktif, kesalahan ini bisa bertahan berbulan-bulan tanpa disadari.

Aturan praktis yang layak dijadikan kebiasaan: **setiap kali \`AND\` dan \`OR\` muncul dalam satu \`WHERE\`, pasang tanda kurung.** Sekalipun urutannya kebetulan sudah benar, tanda kurung membuat maksudmu terbaca jelas oleh orang berikutnya — termasuk dirimu tiga bulan lagi.

Bentuk ketiga memakai **\`IN\`**, dan ini bukan sekadar lebih pendek. Karena daftar nilainya berada dalam satu kurung, tidak ada lagi peluang salah baca antara \`AND\` dan \`OR\`. Untuk daftar yang panjang, \`IN\` juga lebih mudah dibaca daripada sepuluh \`OR\` berderet.

Satu jebakan \`IN\` yang perlu diketahui: **\`NOT IN\` bersama nilai NULL selalu menghasilkan kosong.** Kalau daftarnya memuat NULL, \`x NOT IN (1, 2, NULL)\` tidak pernah bernilai benar, karena perbandingan dengan NULL menghasilkan "tidak diketahui".
`
    },
    {
      bahasa: 'sql',
      kode: 'SELECT cust_name AS nama, cust_city AS kota\nFROM customers\nWHERE cust_city = \'Pekalongan\'\nORDER BY nama ASC\nLIMIT 10;\n\n-- Alias TIDAK bisa dipakai di WHERE:\n-- SELECT harga * 2 AS diskon FROM produk WHERE diskon > 100;  -- ERROR',
      penjelasan: `
**\`AS\`** memberi nama baru pada kolom hasil. Kata \`AS\` sendiri sebenarnya boleh dihilangkan — \`cust_name nama\` sah — tetapi menuliskannya membuat kueri jauh lebih mudah dibaca, terutama saat ada banyak kolom.

Sekarang bagian yang membingungkan: **kenapa alias bisa dipakai di \`ORDER BY\` tetapi tidak di \`WHERE\`?**

Jawabannya ada pada urutan pengerjaan yang disebut di bagian konsep:

\`FROM\` → \`WHERE\` → \`GROUP BY\` → \`HAVING\` → **\`SELECT\`** → \`ORDER BY\` → \`LIMIT\`

Saat \`WHERE\` dikerjakan, klausa \`SELECT\` **belum** berjalan, sehingga alias \`diskon\` belum ada. Mesin menjawab *"Unknown column 'diskon' in 'where clause'"*. Sebaliknya \`ORDER BY\` berjalan **sesudah** \`SELECT\`, jadi aliasnya sudah tersedia.

Jalan keluarnya kalau kamu perlu menyaring berdasarkan hasil perhitungan: **tulis ulang perhitungannya di \`WHERE\`**, misalnya \`WHERE harga * 2 > 100\`. Atau bungkus kueri itu menjadi subkueri, lalu saring di lapisan luar.

**\`LIMIT\`** punya dua bentuk yang sering tertukar. \`LIMIT 10\` mengambil sepuluh baris pertama. \`LIMIT 10, 5\` **melewati** sepuluh baris lalu mengambil lima — angka pertama adalah pergeseran, bukan jumlah. Bentuk yang lebih jelas maksudnya adalah \`LIMIT 5 OFFSET 10\`, yang berarti sama persis.

Satu hal penting: **\`LIMIT\` tanpa \`ORDER BY\` hampir selalu keliru.** Tanpa urutan yang pasti, "sepuluh teratas" tidak punya arti — mesin boleh memberi sepuluh baris mana saja, dan pilihannya bisa berubah antar-jalan.
`
    }
  ],

  kode: {
    sql: String.raw`-- ============================================
-- SELECT: menyaring dan mengurutkan
-- ============================================

USE orderentry;

-- ---------- Dasar ----------
SELECT * FROM customers;
SELECT cust_name, cust_city FROM customers;
SELECT DISTINCT cust_city FROM customers;

-- ---------- Menyaring ----------
SELECT * FROM products WHERE prod_price > 10;
SELECT * FROM products WHERE prod_price BETWEEN 5 AND 20;    -- ujung ikut
SELECT * FROM customers WHERE cust_city IN ('Solo', 'Semarang');
SELECT * FROM customers WHERE cust_email IS NULL;
SELECT * FROM customers WHERE cust_name LIKE 'A%';

-- ---------- AND dan OR bercampur: WAJIB tanda kurung ----------
SELECT * FROM customers
WHERE (cust_city = 'Solo' OR cust_city = 'Semarang')
  AND cust_email IS NOT NULL;

-- ---------- Mengurutkan ----------
SELECT prod_name, prod_price
FROM products
ORDER BY prod_price DESC;

-- Dua kunci: kota menaik, lalu nama menurun di dalam tiap kota
SELECT cust_name, cust_city
FROM customers
ORDER BY cust_city ASC, cust_name DESC;

-- ---------- Alias dan pembatasan ----------
SELECT prod_name AS nama, prod_price AS harga
FROM products
WHERE prod_price > 5          -- pakai kolom asli, BUKAN alias
ORDER BY harga DESC           -- di sini alias boleh
LIMIT 5;

-- ---------- Halaman kedua: lewati 5, ambil 5 ----------
SELECT prod_name FROM products
ORDER BY prod_name
LIMIT 5 OFFSET 5;

-- ---------- Kolom hasil hitungan ----------
SELECT prod_name,
       prod_price,
       prod_price * 1.11 AS harga_ppn
FROM products
ORDER BY harga_ppn DESC;`
  },

  output: `MariaDB [orderentry]> SELECT prod_name, prod_price FROM products ORDER BY prod_price DESC LIMIT 3;
+----------------+------------+
| prod_name      | prod_price |
+----------------+------------+
| Bird bath      |      10.00 |
| Fuses          |       3.42 |
| Safe           |      50.00 |
+----------------+------------+
3 rows in set (0.001 sec)

MariaDB [orderentry]> SELECT prod_price * 2 AS diskon FROM products WHERE diskon > 10;
ERROR 1054 (42S22): Unknown column 'diskon' in 'where clause'

MariaDB [orderentry]> SELECT DISTINCT cust_city FROM customers;
+------------+
| cust_city  |
+------------+
| Pekalongan |
| Solo       |
| Semarang   |
+------------+
3 rows in set (0.000 sec)`,

  proyek: [
    {
      nama: 'Kata "ascending" yang diabaikan diam-diam (Responsi 1 Basis Data)',
      isi: `Soal responsi meminta stok diurutkan naik. Aku menulis \`select stok from company ascending;\`. Tidak ada galat, dan muncul lima baris: 65, 23, 7, 127, 16. Kalau dilihat baik-baik, itu **tidak terurut sama sekali**. Itu urutan saat dimasukkan.

Penyebabnya licik: kata setelah nama tabel dianggap **alias**. MariaDB membacanya sebagai "ambil dari tabel company, yang untuk sementara kita sebut ascending". Perintah yang benar adalah \`order by stok asc\`.

Bandingkan dengan salah ketik \`order by qunatity\` di pertemuan 6, yang langsung dijawab \`Unknown column\`. Kesalahan yang ditolak itu menguntungkan. Kesalahan yang **diterima dengan arti lain** harus kamu tangkap sendiri, dengan memeriksa apakah hasilnya masuk akal.`
    },
    {
      nama: 'Pola yang kebetulan benar (Praktikum Basis Data, pertemuan 6)',
      isi: `Untuk mencari pelanggan dari Amerika, soalnya memakai \`like '%A'\`, artinya "berakhiran huruf A". Hasilnya tepat tiga pelanggan USA. Tetapi begitu ada pelanggan dari Kanada atau Malaysia, keduanya ikut muncul. Pola cocok untuk mencari teks yang tidak pasti. Kalau nilainya sudah pasti, pakai tanda sama dengan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mencampur AND dan OR dalam satu WHERE tanpa tanda kurung.',
      kenapa: 'AND diproses lebih dulu daripada OR, sehingga a OR b AND c berarti a OR (b AND c). Hasilnya memuat baris yang tidak kamu maksud, dan karena tidak ada pesan error, kekeliruan ini bisa bertahan lama. Pada laporan, gejalanya cuma berupa angka yang sedikit lebih besar dari seharusnya.',
      benar: 'Selalu bungkus dengan tanda kurung saat AND dan OR bercampur. Untuk daftar nilai pada kolom yang sama, pakai IN yang lebih aman sekaligus lebih pendek.'
    },
    {
      salah: 'Memakai alias dari SELECT di dalam WHERE.',
      kenapa: 'WHERE dikerjakan sebelum SELECT, jadi aliasnya belum ada saat penyaringan berlangsung. MySQL menjawab "Unknown column ... in \'where clause\'", yang membingungkan karena kolom itu jelas terlihat tertulis di kueri yang sama.',
      benar: 'Tulis ulang perhitungannya di WHERE, misalnya WHERE harga * 2 > 100. Alias tetap boleh dipakai di ORDER BY karena klausa itu berjalan setelah SELECT.'
    },
    {
      salah: 'Memakai LIMIT tanpa ORDER BY lalu menyebut hasilnya "sepuluh teratas".',
      kenapa: 'Tanpa urutan yang ditentukan, DBMS bebas mengembalikan baris mana pun. Hasilnya bisa berubah antar-jalan, terutama setelah data bertambah atau indeks berubah. Selama tabel masih kecil, urutannya sering kebetulan stabil sehingga kesalahan ini terasa aman.',
      benar: 'Selalu pasangkan LIMIT dengan ORDER BY. Kalau tidak ada urutan yang jelas, artinya pertanyaanmu sendiri yang belum lengkap.'
    },
    {
      salah: 'Mengira SELECT DISTINCT kolom1, kolom2 memberi daftar unik untuk kolom1.',
      kenapa: 'DISTINCT bekerja pada seluruh baris hasil, bukan kolom pertama. Karena kolom kedua nilainya berbeda-beda, hampir semua baris dianggap berbeda dan lolos. Hasilnya terlihat seperti tidak ada penyaringan sama sekali.',
      benar: 'Sebutkan hanya kolom yang ingin diunikkan. Kalau butuh keterangan tambahan per nilai unik, gunakan GROUP BY dengan fungsi agregat.'
    },
    {
      salah: 'Memakai LIKE dengan pola berawalan persen, seperti LIKE \'%kata%\', pada tabel besar.',
      kenapa: 'Pola yang diawali persen tidak bisa memanfaatkan indeks, sehingga mesin memeriksa setiap baris satu per satu. Pada tabel jutaan baris, kueri yang seharusnya sepersekian detik bisa memakan belasan detik dan mengunci sumber daya.',
      benar: 'Kalau mungkin, pakai pola berawalan tetap seperti LIKE \'kata%\'. Untuk pencarian kata di tengah teks panjang, gunakan indeks FULLTEXT dengan MATCH AGAINST.'
    }
  ],

  analogi: `Bayangkan kamu mencari buku di perpustakaan besar.

**\`FROM\`** adalah menentukan ruangan mana yang akan disisir. **\`WHERE\`** adalah syarat bukunya: terbit setelah 2010, berbahasa Indonesia. **\`SELECT\`** adalah memutuskan apa yang kamu catat dari tiap buku — cukup judul dan pengarang, tidak perlu seluruh isinya. **\`ORDER BY\`** adalah menyusun catatanmu, dan **\`LIMIT\`** adalah berhenti setelah sepuluh.

Urutan pengerjaannya memperjelas kenapa alias tidak bisa dipakai di \`WHERE\`: kamu **menyaring buku dulu di rak**, baru **mencatat** apa yang kamu ambil. Nama panggilan yang kamu berikan saat mencatat belum ada saat kamu masih berdiri di depan rak.

Untuk \`LIKE\`, bayangkan mencari berdasarkan judul: **\`'A%'\`** berarti "judulnya dimulai huruf A" — kamu bisa langsung menuju laci katalog huruf A. Cepat. Tetapi **\`'%anak%'\`** berarti "judulnya memuat kata anak di mana saja" — tidak ada laci untuk itu, kamu harus membaca **setiap** kartu katalog dari awal sampai akhir. Itulah kenapa persen di depan mahal.

Dan soal \`AND\` dengan \`OR\`: kalau kamu bilang *"ambilkan buku sejarah atau biografi yang terbit setelah 2010"*, petugas bisa saja mengambil **semua** buku sejarah dari tahun kapan pun. Tanda kurung adalah cara kamu memperjelas maksud sebelum dia bergerak.`,

  latihan: [
    'Tampilkan semua produk berharga antara 5 dan 20, diurutkan dari yang termahal, dan batasi lima teratas.',
    'Cari semua pelanggan yang namanya memuat huruf "an" di mana pun. Lalu jelaskan kenapa kueri ini akan melambat pada tabel berisi satu juta baris, dan apa gantinya.',
    'Tuliskan kueri untuk mencari pelanggan dari Solo atau Semarang yang emailnya sudah terisi. Kerjakan dua versi: satu dengan OR dan tanda kurung, satu dengan IN. Jelaskan mana yang lebih aman.',
    'Jelaskan kenapa SELECT harga * 1.11 AS harga_ppn FROM produk WHERE harga_ppn > 100; menghasilkan error, lalu tuliskan dua cara memperbaikinya.',
    'Tampilkan halaman ketiga dari daftar produk kalau setiap halaman memuat 10 baris. Jelaskan arti kedua angka pada LIMIT yang kamu tulis, dan kenapa ORDER BY wajib ada.'
  ],
  kunciData: `CREATE TABLE produk (id INT PRIMARY KEY, nama VARCHAR(20), harga DECIMAL(8,2));
INSERT INTO produk VALUES (1,'Paku',3.00),(2,'Kuas',5.00),(3,'Lem',7.50),(4,'Cat',20.00),(5,'Palu',12.00),(6,'Gergaji',25.00),(7,'Obeng',9.00),(8,'Tang',15.00),(9,'Bor',150.00);
CREATE TABLE pelanggan (id INT PRIMARY KEY, nama VARCHAR(20), kota VARCHAR(20), email VARCHAR(30));
INSERT INTO pelanggan VALUES (1,'Andi','Solo','andi@contoh.id'),(2,'Rina','Semarang',NULL),(3,'Hasan','Tegal','hasan@contoh.id'),(4,'Budi','Solo',NULL),(5,'Intan','Semarang','intan@contoh.id');`,
  kunci: [
    {
      petunjuk: `\`BETWEEN\` menyertakan kedua ujungnya.`,
      bahasa: 'sql',
      kode: `SELECT nama, harga FROM produk
WHERE harga BETWEEN 5 AND 20
ORDER BY harga DESC
LIMIT 5;`,
      keluaran: `+-------+-------+
| nama  | harga |
+-------+-------+
| Cat   | 20.00 |
| Tang  | 15.00 |
| Palu  | 12.00 |
| Obeng |  9.00 |
| Lem   |  7.50 |
+-------+-------+`,
      catatan: 'Cat yang harganya tepat 20 ikut. Kuas yang harganya 5 juga memenuhi syarat, tetapi tersisih karena hanya lima teratas yang diambil.'
    },
    {
      petunjuk: 'Indeks itu seperti kamus. Bisakah kamu mencari kata yang **mengandung** "an" di kamus?',
      bahasa: 'sql',
      kode: `SELECT nama FROM pelanggan WHERE nama LIKE '%an%';`,
      keluaran: `+-------+
| nama  |
+-------+
| Andi  |
| Hasan |
| Intan |
+-------+`,
      catatan: `Indeks disusun menurut huruf pertama. Karena syaratnya diawali \`%\`, huruf pertamanya tidak diketahui, sehingga semua baris harus diperiksa satu per satu. Pada sejuta baris, itu sejuta pemeriksaan setiap kali.

Gantinya: \`LIKE 'an%'\` kalau memang mencari awalan, indeks \`FULLTEXT\` untuk mencari kata, atau mesin pencari khusus kalau kebutuhannya besar.`
    },
    {
      petunjuk: `\`AND\` dikerjakan lebih dulu daripada \`OR\`.`,
      bahasa: 'sql',
      kode: `SELECT nama, kota FROM pelanggan WHERE (kota = 'Solo' OR kota = 'Semarang') AND email IS NOT NULL;
SELECT nama, kota FROM pelanggan WHERE kota IN ('Solo', 'Semarang') AND email IS NOT NULL;
SELECT nama, kota FROM pelanggan WHERE kota = 'Solo' OR kota = 'Semarang' AND email IS NOT NULL;`,
      keluaran: `+-------+----------+
| nama  | kota     |
+-------+----------+
| Andi  | Solo     |
| Intan | Semarang |
+-------+----------+
+-------+----------+
| nama  | kota     |
+-------+----------+
| Andi  | Solo     |
| Intan | Semarang |
+-------+----------+
+-------+----------+
| nama  | kota     |
+-------+----------+
| Andi  | Solo     |
| Budi  | Solo     |
| Intan | Semarang |
+-------+----------+`,
      catatan: `Dua yang pertama benar. Yang ketiga lupa tanda kurung, sehingga Budi ikut walaupun emailnya kosong. \`IN\` lebih aman, karena tidak ada \`OR\` yang bisa salah berpasangan.`
    },
    {
      petunjuk: `\`WHERE\` dikerjakan sebelum \`SELECT\`.`,
      bahasa: 'sql',
      kode: `SELECT harga * 1.11 AS harga_ppn FROM produk WHERE harga_ppn > 100;
SELECT nama, harga * 1.11 AS harga_ppn FROM produk WHERE harga * 1.11 > 100;
SELECT * FROM (SELECT nama, harga * 1.11 AS harga_ppn FROM produk) AS p WHERE harga_ppn > 100;`,
      keluaran: `ERROR 1054 (42S22): Unknown column 'harga_ppn' in 'where clause'
+------+-----------+
| nama | harga_ppn |
+------+-----------+
| Bor  |  166.5000 |
+------+-----------+
+------+-----------+
| nama | harga_ppn |
+------+-----------+
| Bor  |  166.5000 |
+------+-----------+`,
      catatan: `Saat \`WHERE\` berjalan, alias itu belum ada. Cara pertama mengulang rumusnya, cara kedua membungkusnya dalam subquery. Untuk indeks, bentuk \`harga > 100 / 1.11\` lebih baik, karena kolomnya dibiarkan sendirian.`
    },
    {
      petunjuk: 'Halaman ketiga berarti melewati dua halaman.',
      bahasa: 'sql',
      kode: `SELECT id, nama FROM produk ORDER BY id LIMIT 10 OFFSET 20;
SELECT id, nama FROM produk ORDER BY id LIMIT 3 OFFSET 6;`,
      keluaran: `+----+-------+
| id | nama  |
+----+-------+
|  7 | Obeng |
|  8 | Tang  |
|  9 | Bor   |
+----+-------+`,
      catatan: `\`LIMIT 10 OFFSET 20\`: ambil 10 baris setelah melewati 20. Bentuk pendeknya \`LIMIT 20, 10\`, dan urutannya **terbalik**: lewati dulu, baru banyaknya. Kueri pertama tidak menampilkan apa pun karena data contohnya hanya sembilan. Kueri kedua adalah halaman ketiga dengan tiga baris per halaman.

\`ORDER BY\` wajib, karena tanpa itu urutan baris tidak dijamin. Baris yang sama bisa muncul di dua halaman, dan yang lain tidak pernah muncul. Urutkan dengan kolom yang unik.`
    }
  ]
});

TOPICS.push({
  id: 'basdat-agregat',
  judul: 'Fungsi Agregat & GROUP BY',
  kategori: 'basis-data',
  tag: ['COUNT', 'SUM', 'AVG', 'MAX', 'MIN', 'GROUP BY', 'HAVING'],
  ringkas: 'Meringkas banyak baris menjadi satu angka, lalu memecahnya per kelompok.',

  fungsi: `**Meringkas banyak baris menjadi angka yang berarti — total, rata-rata, jumlah, tertinggi.**

Hampir semua laporan adalah agregasi.

Terpakai di:

- **Dasbor dan laporan** — total penjualan per bulan, jumlah mahasiswa per angkatan
- **Menghitung IPK** — rata-rata nilai berbobot SKS
- **Data Mining** — perhitungan frekuensi dan support dimulai dari \`COUNT\`
- **Pemeriksaan data** — mencari duplikat dengan \`GROUP BY ... HAVING COUNT(*) > 1\`

Dua hal yang paling sering salah, dan keduanya diam-diam memberi angka yang keliru:

- **\`COUNT(*)\` versus \`COUNT(kolom)\`** — yang kedua **tidak menghitung NULL**
- **\`WHERE\` versus \`HAVING\`** — yang pertama menyaring **sebelum** dikelompokkan, yang kedua **sesudah**

Salah memilih di antara keduanya menghasilkan laporan yang terlihat wajar tetapi angkanya salah.`,

  feynman: {
    inti: `Agregat adalah **meringkas setumpuk nota menjadi satu angka**: berapa lembar, totalnya berapa, rata-ratanya berapa. \`GROUP BY\` menambahkan satu langkah sebelumnya: pisahkan dulu notanya ke beberapa tumpukan, misalnya per pelanggan, lalu ringkas setiap tumpukan.

Angka ringkasan menyembunyikan isinya. Rata-rata bisa ditarik jauh oleh **satu** nota raksasa. Jadi setiap kali melihat rata-rata, tengok juga nilai terkecil, terbesar, dan jumlah datanya.`,
    istilah: [
      { awam: 'menghitung lembar nota', teknis: 'COUNT' },
      { awam: 'menjumlahkan', teknis: 'SUM' },
      { awam: 'memisahkan ke tumpukan', teknis: 'GROUP BY' },
      { awam: 'menyaring tumpukan', teknis: 'HAVING' },
      { awam: 'menyaring nota sebelum dipisah', teknis: 'WHERE' }
    ],
    uji: [
      'Apa beda WHERE dan HAVING?',
      'Kenapa COUNT(kolom) bisa berbeda dari COUNT(*)?',
      'Kenapa mengelompokkan berdasarkan nama pelanggan berbahaya?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa membuat laporan ringkasan dengan pengelompokan yang benar, dan tahu persis kapan memakai WHERE dan kapan HAVING.`,
    alat: [
      'DBMS apa pun',
      'Tabel dengan data yang cukup beragam'
    ],
    langkah: [
      { judul: 'Kenali lima fungsi agregat pokok',
        isi: `- \`COUNT()\` — menghitung baris
- \`SUM()\` — menjumlahkan
- \`AVG()\` — rata-rata
- \`MAX()\` dan \`MIN()\` — tertinggi dan terendah

Kelimanya mengubah **banyak baris jadi satu nilai**, dan itulah yang membedakannya dari fungsi biasa.` },
      { judul: 'Buktikan perbedaan COUNT(*) dan COUNT(kolom)',
        isi: `Buat tabel yang sebagian kolomnya berisi NULL, lalu jalankan keduanya pada tabel yang sama.

\`COUNT(*)\` menghitung **semua baris**. \`COUNT(nilai)\` hanya menghitung yang **tidak NULL**.

Selisihnya adalah jumlah data yang hilang — dan itu sendiri informasi yang berguna.

Hal yang sama berlaku untuk \`AVG\`: ia **mengabaikan** NULL, bukan menganggapnya nol.` },
      { judul: 'Kelompokkan dengan GROUP BY',
        isi: `\`SELECT angkatan, COUNT(*) FROM mahasiswa GROUP BY angkatan;\`

Aturan yang harus dipatuhi: **setiap kolom di SELECT harus ada di GROUP BY, atau dibungkus fungsi agregat.**

PostgreSQL menolak kalau kamu melanggarnya. MySQL lama membiarkannya dan memberi **nilai sembarang** — yang jauh lebih berbahaya karena tidak ada yang memberitahumu.` },
      { judul: 'Bedakan WHERE dan HAVING dengan percobaan',
        isi: `Jalankan dua kueri pada data yang sama:

- \`WHERE nilai >= 80 GROUP BY kelas\` — buang dulu nilai di bawah 80, baru kelompokkan
- \`GROUP BY kelas HAVING AVG(nilai) >= 80\` — kelompokkan dulu, lalu ambil kelas yang rata-ratanya di atas 80

Hasilnya **berbeda**, dan bandingkan sendiri untuk melihat kenapa. Yang pertama menjawab "nilai bagus per kelas", yang kedua "kelas yang bagus".` },
      { judul: 'Cari duplikat dengan pola baku',
        isi: `\`SELECT surel, COUNT(*) FROM pengguna GROUP BY surel HAVING COUNT(*) > 1;\`

Ini pola yang akan kamu pakai berkali-kali seumur hidup — untuk mencari data kembar sebelum menambahkan batasan \`UNIQUE\`.

Jalankan ini **sebelum** menambah \`UNIQUE\`, karena kalau ada duplikat, penambahan batasannya akan gagal.` },
      { judul: 'Hitung rata-rata berbobot',
        isi: `IPK bukan rata-rata biasa — ia rata-rata **berbobot SKS**:

- \`SELECT SUM(nilai * sks) / SUM(sks) AS ipk FROM krs WHERE nim = '...'\`

Bandingkan dengan \`AVG(nilai)\` pada data yang sama. Keduanya berbeda, dan yang benar adalah yang pertama.

Ini contoh bahwa memilih fungsi agregat yang tepat bukan soal sintaks, melainkan soal **memahami apa yang dihitung**.` }
    ],
    cek: [
      'Kamu bisa menunjukkan selisih antara COUNT(*) dan COUNT(kolom) pada tabel yang punya NULL',
      'Kueri WHERE dan HAVING-mu memberi hasil berbeda, dan kamu bisa menjelaskan kenapa',
      'Rata-rata berbobot SKS memberi angka berbeda dari AVG biasa'
    ]
  },
  judulLogicSyntax: 'Bedah Kueri — kenapa ditulis begitu',

  konsep: `
**Fungsi agregat** memampatkan banyak baris menjadi **satu nilai**. Ada lima yang wajib dikuasai:

- **\`COUNT()\`** — menghitung jumlah baris
- **\`SUM()\`** — menjumlahkan
- **\`AVG()\`** — merata-ratakan
- **\`MAX()\`** — nilai terbesar
- **\`MIN()\`** — nilai terkecil

**Tiga bentuk \`COUNT\` yang berbeda hasilnya**

Ini sering ditanyakan, dan bedanya nyata:

- **\`COUNT(*)\`** — menghitung **semua baris**, termasuk yang kolomnya NULL.
- **\`COUNT(kolom)\`** — menghitung baris yang kolom itu **tidak NULL**. Baris ber-NULL dilewati.
- **\`COUNT(DISTINCT kolom)\`** — menghitung **nilai berbeda**, NULL tetap diabaikan.

Pada tabel 10 baris yang 3 di antaranya \`nilai\`-nya NULL, \`COUNT(*)\` memberi 10 sedangkan \`COUNT(nilai)\` memberi 7.

**Semua fungsi agregat mengabaikan NULL** — kecuali \`COUNT(*)\`. Ini penting untuk \`AVG\`: pembaginya adalah **jumlah baris yang tidak NULL**, bukan jumlah seluruh baris. Kalau kamu ingin NULL dihitung sebagai nol, ubah dulu dengan \`AVG(IFNULL(nilai, 0))\`.

**\`GROUP BY\` — agregat per kelompok**

Tanpa \`GROUP BY\`, agregat menghasilkan **satu baris** untuk seluruh tabel. Dengan \`GROUP BY kota\`, ia menghasilkan **satu baris per kota**.

Aturan besinya: **setiap kolom di \`SELECT\` harus berupa kolom yang di-\`GROUP BY\`, atau berada di dalam fungsi agregat.** Kalau tidak, pertanyaanmu tidak punya jawaban tunggal — meminta \`nama\` untuk kelompok berisi lima orang, maka nama siapa yang harus ditampilkan?

MySQL secara historis longgar soal ini dan diam-diam memilih salah satu nilai secara sembarang, yang membuat banyak orang tidak sadar kuerinya salah. Sejak MySQL 5.7, mode \`ONLY_FULL_GROUP_BY\` aktif secara bawaan dan menolaknya. DBMS lain seperti PostgreSQL selalu menolak sejak dulu.

**\`WHERE\` vs \`HAVING\` — perbedaan yang paling sering ditanyakan**

- **\`WHERE\`** menyaring **baris**, dan berjalan **sebelum** pengelompokan.
- **\`HAVING\`** menyaring **kelompok**, dan berjalan **sesudah** pengelompokan.

Akibat langsungnya: **\`WHERE\` tidak boleh memuat fungsi agregat**, karena saat ia berjalan, kelompoknya belum terbentuk sehingga \`COUNT\` belum punya nilai apa pun.

*"Tampilkan kota yang punya lebih dari 5 pelanggan aktif"* butuh keduanya sekaligus: \`WHERE status = 'aktif'\` menyaring barisnya lebih dulu, lalu \`HAVING COUNT(*) > 5\` menyaring kelompok hasilnya.
`,

  logicSyntax: [
    {
      bahasa: 'sql',
      kode: '-- 10 baris, 3 di antaranya kolom nilai bernilai NULL\nSELECT COUNT(*)              FROM krs;   -- 10, semua baris\nSELECT COUNT(nilai)          FROM krs;   --  7, NULL dilewati\nSELECT COUNT(DISTINCT nilai) FROM krs;   --  4, nilai berbeda saja\nSELECT AVG(nilai_angka)      FROM krs;   -- dibagi 7, bukan 10',
      penjelasan: `
Perbedaan ketiga bentuk \`COUNT\` adalah soal **apa yang dianggap layak dihitung**.

**\`COUNT(*)\`** menghitung baris, titik. Ia tidak peduli isi kolomnya, bahkan tidak perlu membaca kolom mana pun. Karena itu ia biasanya **paling cepat**, dan inilah yang kamu pakai kalau pertanyaannya *"ada berapa baris?"*.

**\`COUNT(nilai)\`** menghitung **berapa baris yang kolom \`nilai\`-nya terisi**. Ini menjawab pertanyaan berbeda: *"berapa mahasiswa yang sudah dinilai?"*.

Selisih antara keduanya sebenarnya informasi berguna: \`COUNT(*) - COUNT(nilai)\` memberi tahu berapa yang belum dinilai.

Yang paling sering menjebak adalah **\`AVG\`**. Pembaginya adalah jumlah baris yang tidak NULL. Kalau 3 dari 10 mahasiswa belum dinilai, rata-ratanya dihitung dari 7 orang. Ini biasanya memang yang kamu mau — mahasiswa yang belum ujian tidak seharusnya menyeret rata-rata turun.

Tetapi kalau aturannya *"yang belum mengumpulkan dianggap nol"*, hasil \`AVG\` bawaan itu **salah** dan akan terlihat terlalu tinggi. Perbaikannya \`AVG(IFNULL(nilai_angka, 0))\`, yang memaksa NULL dibaca sebagai nol sehingga pembaginya kembali 10.

Perbedaan ini bukan soal teknis semata — ia menentukan angka yang muncul di rapor.
`
    },
    {
      bahasa: 'sql',
      kode: '-- Satu baris untuk seluruh tabel\nSELECT COUNT(*), AVG(prod_price) FROM products;\n\n-- Satu baris PER KELOMPOK\nSELECT vend_id,\n       COUNT(*)        AS jumlah_produk,\n       AVG(prod_price) AS rata_harga\nFROM products\nGROUP BY vend_id;',
      penjelasan: `
\`GROUP BY\` mengubah pertanyaan dari *"berapa seluruhnya?"* menjadi *"berapa untuk masing-masing?"*.

Cara membayangkan kerjanya: mesin **memilah baris menjadi tumpukan** berdasarkan nilai \`vend_id\`, lalu menjalankan fungsi agregat **pada tiap tumpukan secara terpisah**. Hasil akhirnya satu baris per tumpukan.

Dari sini muncul aturan yang harus dipatuhi: **kolom di \`SELECT\` harus di-\`GROUP BY\`, atau berada dalam fungsi agregat.**

Perhatikan kenapa. Kalau kamu menulis:

\`SELECT vend_id, prod_name, COUNT(*) FROM products GROUP BY vend_id;\`

satu tumpukan \`vend_id\` bisa berisi lima produk dengan lima nama berbeda. Mesin harus menampilkan **satu** nama — tapi yang mana? Pertanyaannya sendiri tidak punya jawaban.

MySQL lama menjawabnya dengan memilih sembarang, yang berbahaya karena kuerinya terlihat berhasil padahal jawabannya asal. Sejak MySQL 5.7 dan MariaDB 10.x, mode \`ONLY_FULL_GROUP_BY\` menolaknya dengan pesan *"Expression #2 of SELECT list is not in GROUP BY clause"*.

Kalau kamu memang butuh satu nama contoh per kelompok, nyatakan secara tegas mana yang kamu mau: \`MAX(prod_name)\` atau \`MIN(prod_name)\`. Kalau kamu butuh **semua** namanya, yang kamu cari bukan \`GROUP BY\` melainkan daftar biasa, atau \`GROUP_CONCAT(prod_name)\` yang menggabungkannya menjadi satu teks.
`
    },
    {
      bahasa: 'sql',
      kode: '-- WHERE menyaring BARIS, sebelum dikelompokkan\n-- HAVING menyaring KELOMPOK, sesudah dikelompokkan\n\nSELECT cust_city, COUNT(*) AS jumlah\nFROM customers\nWHERE cust_email IS NOT NULL     -- buang baris tanpa email dulu\nGROUP BY cust_city\nHAVING COUNT(*) > 5              -- lalu buang kota yang sedikit\nORDER BY jumlah DESC;\n\n-- SALAH: agregat tidak boleh di WHERE\n-- SELECT cust_city FROM customers WHERE COUNT(*) > 5 GROUP BY cust_city;',
      penjelasan: `
Kueri ini memakai \`WHERE\` dan \`HAVING\` sekaligus, dan itu justru cara terbaik memahami bedanya.

Ikuti urutan pengerjaannya:

- **\`FROM customers\`** — ambil semua baris.
- **\`WHERE cust_email IS NOT NULL\`** — buang baris yang emailnya kosong. Ini terjadi **pada tingkat baris**, satu per satu, sebelum ada kelompok apa pun.
- **\`GROUP BY cust_city\`** — baris yang tersisa dipilah menjadi tumpukan per kota.
- **\`HAVING COUNT(*) > 5\`** — buang **tumpukan** yang isinya kurang dari enam. Ini terjadi **pada tingkat kelompok**.
- **\`ORDER BY jumlah DESC\`** — susun hasil akhirnya.

Sekarang jelas kenapa contoh terakhir salah. Saat \`WHERE\` berjalan, pengelompokan **belum terjadi**, jadi \`COUNT(*)\` tidak punya nilai — tidak ada tumpukan untuk dihitung. MySQL menolak dengan *"Invalid use of group function"*.

Perbedaan ini juga punya akibat pada kecepatan. **\`WHERE\` menyaring lebih awal**, sehingga baris yang tidak perlu tidak ikut dikelompokkan. Kalau syarat yang sama bisa ditulis di \`WHERE\` maupun \`HAVING\`, **selalu pilih \`WHERE\`** — pekerjaan pengelompokan jadi lebih ringan.

Contohnya, \`HAVING cust_city <> 'Solo'\` memberi hasil yang sama dengan \`WHERE cust_city <> 'Solo'\`, tetapi versi \`HAVING\` memaksa mesin mengelompokkan Solo lebih dulu baru membuangnya. Sia-sia.

Aturan sederhananya: **kalau syaratmu memuat fungsi agregat, pakai \`HAVING\`; kalau tidak, pakai \`WHERE\`.**
`
    }
  ],

  kode: {
    sql: String.raw`-- ============================================
-- Fungsi agregat & pengelompokan
-- ============================================

USE orderentry;

-- ---------- Agregat untuk seluruh tabel ----------
SELECT COUNT(*)         AS jumlah_produk,
       SUM(prod_price)  AS total_harga,
       AVG(prod_price)  AS rata_harga,
       MAX(prod_price)  AS termahal,
       MIN(prod_price)  AS termurah
FROM products;

-- ---------- Tiga bentuk COUNT ----------
SELECT COUNT(*)                 AS semua_baris,
       COUNT(cust_email)        AS punya_email,
       COUNT(DISTINCT cust_city) AS jumlah_kota
FROM customers;

-- ---------- Agregat per kelompok ----------
SELECT vend_id,
       COUNT(*)        AS jumlah_produk,
       AVG(prod_price) AS rata_harga
FROM products
GROUP BY vend_id
ORDER BY jumlah_produk DESC;

-- ---------- WHERE dan HAVING bersama ----------
SELECT cust_city, COUNT(*) AS jumlah
FROM customers
WHERE cust_email IS NOT NULL     -- saring baris dulu
GROUP BY cust_city
HAVING COUNT(*) > 1              -- lalu saring kelompok
ORDER BY jumlah DESC;

-- ---------- NULL dianggap nol ----------
SELECT AVG(nilai_angka)              AS rata_yang_sudah_dinilai,
       AVG(IFNULL(nilai_angka, 0))   AS rata_belum_dinilai_jadi_nol
FROM krs;

-- ---------- Mengelompokkan lebih dari satu kolom ----------
SELECT cust_city, cust_country, COUNT(*) AS jumlah
FROM customers
GROUP BY cust_city, cust_country;

-- ---------- Yang DITOLAK ----------
-- SELECT cust_city FROM customers WHERE COUNT(*) > 5 GROUP BY cust_city;
-- ERROR 1111: Invalid use of group function`
  },

  output: `MariaDB [orderentry]> SELECT COUNT(*) AS semua, COUNT(cust_email) AS punya_email
    -> FROM customers;
+-------+-------------+
| semua | punya_email |
+-------+-------------+
|    10 |           7 |
+-------+-------------+
1 row in set (0.001 sec)

MariaDB [orderentry]> SELECT vend_id, COUNT(*) AS jumlah, AVG(prod_price) AS rata
    -> FROM products GROUP BY vend_id;
+---------+--------+-----------+
| vend_id | jumlah | rata      |
+---------+--------+-----------+
|    1001 |      3 |  6.146667 |
|    1002 |      2 |  5.995000 |
|    1003 |      7 | 12.212857 |
+---------+--------+-----------+
3 rows in set (0.001 sec)

MariaDB [orderentry]> SELECT cust_city FROM customers WHERE COUNT(*) > 5 GROUP BY cust_city;
ERROR 1111 (HY000): Invalid use of group function`,

  proyek: [
    {
      nama: 'Rata-rata 15,8 barang per baris (Praktikum Basis Data, pertemuan 6)',
      isi: `Dari 11 baris pesanan, aku menghitung: total 174, rata-rata **15,8182**, terbesar 100, terkecil 1. Kelihatannya setiap baris memuat belasan barang.

Kenyataannya tidak. Setelah diurutkan, isinya 1, 1, 1, 1, 1, 1, 3, 5, 10, 50, 100. Nilai **tengahnya** hanya 1. Dua pesanan besar menarik rata-ratanya ke atas. Selisih jauh antara terkecil dan terbesar sudah memberi petunjuk itu.`
    },
    {
      nama: 'Pembeli terbanyak dengan satu kueri (Praktikum Basis Data, pertemuan 7)',
      isi: `Soal terakhir meminta pelanggan dengan jumlah barang terbanyak. Kuerinya menggabungkan tiga tabel, mengelompokkan per pelanggan, menjumlahkan, mengurutkan turun, lalu mengambil satu: hasilnya 100 barang.

Dua hal yang bisa dibuat lebih kuat:

- Pengelompokannya memakai **nama dan email**. Dua pelanggan bernama sama tanpa email akan digabung menjadi satu. Kelompokkan berdasarkan \`cust_id\`.
- \`LIMIT 1\` hanya menampilkan satu orang walaupun ada yang **seri**. Kalau seri mungkin terjadi, bandingkan dengan nilai maksimumnya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menaruh fungsi agregat di dalam WHERE, misalnya WHERE COUNT(*) > 5.',
      kenapa: 'WHERE berjalan sebelum pengelompokan, sehingga saat itu belum ada kelompok untuk dihitung dan COUNT tidak punya nilai. MySQL menolak dengan "Invalid use of group function". Kesalahan ini wajar terjadi karena secara bahasa "tampilkan kota yang jumlahnya lebih dari lima" terdengar seperti satu penyaringan saja.',
      benar: 'Pakai HAVING untuk syarat yang memuat agregat. WHERE hanya untuk syarat pada kolom biasa.'
    },
    {
      salah: 'Menampilkan kolom yang tidak ada di GROUP BY dan tidak dibungkus fungsi agregat.',
      kenapa: 'Satu kelompok bisa memuat banyak nilai berbeda untuk kolom itu, sehingga tidak jelas mana yang harus ditampilkan. MySQL lama diam-diam memilih sembarang nilai, sehingga kuerinya terlihat berhasil padahal jawabannya asal-asalan dan bisa berubah sewaktu-waktu. MySQL 5.7 ke atas menolaknya.',
      benar: 'Masukkan kolom itu ke GROUP BY, atau bungkus dengan MAX, MIN, atau GROUP_CONCAT sesuai maksudmu yang sebenarnya.'
    },
    {
      salah: 'Menyangka AVG membagi dengan jumlah seluruh baris.',
      kenapa: 'AVG mengabaikan NULL, jadi pembaginya hanya baris yang terisi. Pada tabel 10 baris dengan 3 NULL, rata-ratanya dihitung dari 7 nilai. Kalau aturan sebenarnya adalah "yang kosong dianggap nol", angka yang keluar akan terlihat jauh lebih tinggi daripada seharusnya, dan kesalahannya sulit terdeteksi karena hasilnya tetap masuk akal.',
      benar: 'Putuskan dulu maknanya. Kalau NULL berarti nol, pakai AVG(IFNULL(kolom, 0)). Kalau NULL berarti belum ada data, biarkan AVG bawaan.'
    },
    {
      salah: 'Memakai HAVING untuk syarat yang sebenarnya tidak memuat agregat.',
      kenapa: 'Hasilnya memang benar, tetapi mesin terpaksa mengelompokkan semua baris lebih dulu baru membuang sebagiannya. Pekerjaan pengelompokan yang sia-sia ini terasa nyata pada tabel besar, dan kuerinya bisa berkali lipat lebih lambat daripada versi WHERE.',
      benar: 'Saring sedini mungkin. Kalau syaratnya bisa ditulis di WHERE, tulis di WHERE. Sisakan HAVING hanya untuk syarat yang memuat COUNT, SUM, AVG, MAX, atau MIN.'
    },
    {
      salah: 'Mengira COUNT(*) dan COUNT(nama_kolom) selalu memberi angka yang sama.',
      kenapa: 'Keduanya sama hanya kalau kolom itu tidak pernah NULL. Begitu ada nilai kosong, COUNT(kolom) memberi angka lebih kecil. Pada laporan, selisih ini muncul sebagai persentase yang tidak pernah mencapai seratus tanpa penjelasan yang jelas.',
      benar: 'Pakai COUNT(*) kalau pertanyaannya "ada berapa baris". Pakai COUNT(kolom) kalau pertanyaannya "berapa yang terisi". Sadari keduanya menjawab hal berbeda.'
    }
  ],

  analogi: `Bayangkan setumpuk lembar jawaban ujian.

**Fungsi agregat tanpa \`GROUP BY\`** adalah menghitung seluruh tumpukan sekaligus: berapa lembar, berapa nilai tertinggi, berapa rata-ratanya. Satu tumpukan, satu jawaban.

**\`GROUP BY kelas\`** adalah **memilah lembar itu ke tumpukan-tumpukan kecil per kelas** lebih dulu, lalu menghitung tiap tumpukan sendiri-sendiri. Sepuluh kelas berarti sepuluh baris hasil.

Dari gambaran itu, aturan \`SELECT\` jadi masuk akal: kalau kamu sudah memilah per kelas, kamu boleh menyebut **nama kelasnya** (sama untuk seluruh tumpukan) atau **hasil hitungan tumpukan itu**. Tetapi kamu tidak bisa menyebut **nama satu siswa**, karena satu tumpukan berisi tiga puluh nama dan tidak ada alasan memilih salah satunya.

Untuk \`WHERE\` dan \`HAVING\`:

- **\`WHERE\`** adalah membuang lembar jawaban **sebelum** dipilah — misalnya buang semua yang tidak ada namanya.
- **\`HAVING\`** adalah membuang **tumpukan** sesudah dipilah — misalnya buang kelas yang isinya kurang dari lima lembar.

Kamu tidak bisa bertanya *"kelas ini isinya berapa lembar?"* saat lembarnya masih tercampur di satu tumpukan besar. Itulah sebabnya \`COUNT\` tidak boleh ada di \`WHERE\`.

Dan soal \`AVG\` dengan NULL: lembar yang **kosong tak dikerjakan** disisihkan dan tidak ikut dibagi. Kalau menurut aturan sekolah lembar kosong itu bernilai nol, kamu harus menuliskannya nol dulu — mesin tidak bisa menebak niatmu.`,

  latihan: [
    'Tampilkan jumlah produk, harga tertinggi, harga terendah, dan rata-rata harga dari tabel produk dalam satu kueri.',
    'Pada tabel berisi 10 baris yang 3 di antaranya kolom nilai bernilai NULL, tuliskan hasil COUNT(*), COUNT(nilai), dan jelaskan pembagi yang dipakai AVG(nilai).',
    'Tampilkan jumlah pelanggan per kota, hanya untuk kota yang punya lebih dari dua pelanggan, diurutkan dari yang terbanyak.',
    'Jelaskan kenapa kueri SELECT vend_id, prod_name, COUNT(*) FROM products GROUP BY vend_id; ditolak MySQL modern. Tuliskan dua cara memperbaikinya sesuai maksud yang berbeda.',
    'Sebuah kueri memakai HAVING cust_city = \'Solo\' padahal syarat itu tidak memuat agregat. Jelaskan kenapa hasilnya tetap benar tetapi kuerinya boros, lalu tuliskan versi yang lebih efisien.'
  ],
  kunciData: `CREATE TABLE produk (id INT PRIMARY KEY, nama VARCHAR(20), harga INT);
INSERT INTO produk VALUES (1,'Paku',3000),(2,'Kuas',5000),(3,'Lem',7500),(4,'Cat',20000);
CREATE TABLE pelanggan (id INT PRIMARY KEY, nama VARCHAR(20), kota VARCHAR(20));
INSERT INTO pelanggan VALUES (1,'Andi','Solo'),(2,'Rina','Solo'),(3,'Budi','Solo'),(4,'Sari','Solo'),(5,'Tono','Tegal'),(6,'Joko','Tegal'),(7,'Dewi','Tegal'),(8,'Lina','Kudus');
CREATE TABLE products (prod_id INT PRIMARY KEY, vend_id INT, prod_name VARCHAR(20));
INSERT INTO products VALUES (1,1001,'Paku'),(2,1001,'Mur'),(3,1002,'Cat');`,
  kunci: [
    {
      petunjuk: `Empat fungsi dalam satu \`SELECT\`.`,
      bahasa: 'sql',
      kode: 'SELECT COUNT(*) AS jumlah, MAX(harga) AS tertinggi, MIN(harga) AS terendah, AVG(harga) AS rata_rata FROM produk;',
      keluaran: `+--------+-----------+----------+-----------+
| jumlah | tertinggi | terendah | rata_rata |
+--------+-----------+----------+-----------+
|      4 |     20000 |     3000 | 8875.0000 |
+--------+-----------+----------+-----------+`
    },
    {
      petunjuk: 'NULL dilewati, bukan dianggap nol.',
      jawab: `\`COUNT(*)\` = **10**, karena menghitung baris. \`COUNT(nilai)\` = **7**, karena menghitung yang terisi saja. \`AVG(nilai)\` membagi jumlahnya dengan **7**.

Kalau tiga orang itu belum ujian, 7 memang benar. Kalau mereka tidak mengumpulkan dan nilainya nol, pakai \`AVG(COALESCE(nilai, 0))\`, dan pembaginya menjadi 10. Yang menentukan adalah arti kosongnya, bukan SQL-nya.`
    },
    {
      petunjuk: `Syarat pada hasil hitungan ditulis di \`HAVING\`.`,
      bahasa: 'sql',
      kode: `SELECT kota, COUNT(*) AS jumlah FROM pelanggan
GROUP BY kota HAVING COUNT(*) > 2
ORDER BY jumlah DESC;`,
      keluaran: `+-------+--------+
| kota  | jumlah |
+-------+--------+
| Solo  |      4 |
| Tegal |      3 |
+-------+--------+`,
      catatan: 'Kudus gugur karena hanya satu orang.'
    },
    {
      petunjuk: 'Satu suplier punya beberapa nama produk. Yang mana yang harus ditampilkan?',
      bahasa: 'sql',
      kode: `SELECT vend_id, prod_name, COUNT(*) FROM products GROUP BY vend_id;
SELECT vend_id, COUNT(*) AS jumlah, GROUP_CONCAT(prod_name ORDER BY prod_name) AS daftar FROM products GROUP BY vend_id;
SELECT vend_id, prod_name, COUNT(*) AS jumlah FROM products GROUP BY vend_id, prod_name;`,
      keluaran: `ERROR 1055 (42000): Expression #2 of SELECT list is not in GROUP BY clause and contains nonaggregated column 'latihan.products.prod_name' which is not functionally dependent on columns in GROUP BY clause; this is incompatible with sql_mode=only_full_group_by
+---------+--------+----------+
| vend_id | jumlah | daftar   |
+---------+--------+----------+
|    1001 |      2 | Mur,Paku |
|    1002 |      1 | Cat      |
+---------+--------+----------+
+---------+-----------+--------+
| vend_id | prod_name | jumlah |
+---------+-----------+--------+
|    1001 | Paku      |      1 |
|    1001 | Mur       |      1 |
|    1002 | Cat       |      1 |
+---------+-----------+--------+`,
      catatan: `Satu kelompok hanya menghasilkan satu baris, padahal nama produknya bisa beberapa. MySQL (mode \`ONLY_FULL_GROUP_BY\`) menolak menebak.

- Mau **jumlah per suplier**: buang \`prod_name\`, atau gabungkan dengan \`GROUP_CONCAT\`
- Mau **jumlah per suplier dan produk**: masukkan \`prod_name\` ke \`GROUP BY\``
    },
    {
      petunjuk: `\`WHERE\` menyaring sebelum dikelompokkan, \`HAVING\` sesudahnya.`,
      bahasa: 'sql',
      kode: `SELECT kota, COUNT(*) AS jumlah FROM pelanggan GROUP BY kota HAVING kota = 'Solo';
SELECT kota, COUNT(*) AS jumlah FROM pelanggan WHERE kota = 'Solo' GROUP BY kota;`,
      keluaran: `+------+--------+
| kota | jumlah |
+------+--------+
| Solo |      4 |
+------+--------+
+------+--------+
| kota | jumlah |
+------+--------+
| Solo |      4 |
+------+--------+`,
      catatan: `Hasilnya sama karena \`kota\` adalah kolom pengelompoknya: membuang kelompok Tegal sesudah dihitung sama saja dengan membuang baris Tegal sejak awal. Bedanya di pekerjaannya. Versi \`HAVING\` menghitung semua kota dulu, lalu membuang hampir semuanya. Versi \`WHERE\` hanya menyentuh baris Solo dan bisa memakai indeks.`
    }
  ]
});

TOPICS.push({
  id: 'basdat-join',
  judul: 'JOIN — Menggabungkan Tabel',
  kategori: 'basis-data',
  tag: ['JOIN', 'INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL JOIN', 'ON'],
  ringkas: 'Menyatukan kembali tabel yang sengaja dipisah saat normalisasi.',

  fungsi: `**Menggabungkan data dari beberapa tabel menjadi satu hasil.**

Normalisasi memecah data ke banyak tabel. \`JOIN\` adalah cara menyatukannya kembali saat dibutuhkan.

Terpakai di:

- **Hampir setiap laporan** — nama mahasiswa ada di satu tabel, nilainya di tabel lain
- **Menampilkan data di aplikasi** — tabel dengan kolom dari tiga sumber
- **Mencari data yang TIDAK punya pasangan** — mahasiswa yang belum mengisi KRS, produk yang belum pernah terjual
- **Memeriksa integritas** — mencari baris yatim yang menunjuk induk yang sudah tidak ada

Yang paling sering salah dipahami: **perbedaan INNER dan LEFT JOIN**.

\`INNER JOIN\` hanya menampilkan yang **punya pasangan di kedua sisi**. Kalau kamu memakainya untuk laporan "semua mahasiswa dan nilainya", mahasiswa yang belum punya nilai **hilang dari laporan** — dan tidak ada yang memberitahumu.`,

  feynman: {
    inti: `Kamu punya daftar tamu dan daftar pesanan makanan, dan keduanya memakai nomor meja. JOIN adalah **menjajarkan dua daftar itu berdasarkan nomor meja**.

Pertanyaan pentingnya: bagaimana dengan nomor yang hanya ada di satu daftar? \`INNER JOIN\` membuangnya **tanpa memberi tahu**. \`LEFT JOIN\` tetap menampilkan semua dari daftar pertama dan mengosongkan pasangannya. Karena itu, jumlah baris yang berkurang setelah JOIN selalu layak dicurigai.`,
    istilah: [
      { awam: 'hanya yang punya pasangan', teknis: 'INNER JOIN' },
      { awam: 'semua dari daftar kiri', teknis: 'LEFT JOIN' },
      { awam: 'nomor yang dicocokkan', teknis: 'kondisi ON' },
      { awam: 'baris tanpa pasangan', teknis: 'baris yatim (orphan)' },
      { awam: 'tabel digabung dengan dirinya sendiri', teknis: 'self join' }
    ],
    uji: [
      'Ke mana perginya baris yang tidak punya pasangan pada INNER JOIN?',
      'Bagaimana LEFT JOIN dipakai untuk mencari data yang hilang?',
      'Apa yang terjadi kalau syarat penggabungannya lupa ditulis?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa memilih jenis JOIN yang tepat, dan sudah melihat sendiri data yang hilang saat memakai INNER JOIN untuk kebutuhan yang menuntut LEFT JOIN.`,
    alat: [
      'DBMS apa pun',
      'Sedikitnya tiga tabel bertautan'
    ],
    langkah: [
      { judul: 'Siapkan data yang sengaja timpang',
        isi: `Pastikan datamu memuat:

- mahasiswa yang **punya** KRS
- mahasiswa yang **belum punya** KRS sama sekali
- mata kuliah yang **belum ada** peminatnya

Tanpa data timpang seperti ini, semua jenis JOIN memberi hasil sama dan kamu tidak akan melihat bedanya.` },
      { judul: 'Bandingkan INNER dan LEFT pada data yang sama',
        isi: `Jalankan keduanya dan **hitung jumlah barisnya**:

- \`SELECT ... FROM mahasiswa INNER JOIN krs ON ...\`
- \`SELECT ... FROM mahasiswa LEFT JOIN krs ON ...\`

Selisihnya adalah mahasiswa yang belum punya KRS. Mereka **hilang** pada yang pertama.

Bayangkan kalau ini laporan resmi untuk kaprodi.` },
      { judul: 'Pakai pola baku untuk mencari yang TIDAK punya pasangan',
        isi: `\`SELECT m.* FROM mahasiswa m LEFT JOIN krs k ON m.id = k.mahasiswa_id WHERE k.id IS NULL;\`

Bagian \`WHERE k.id IS NULL\` itulah kuncinya: setelah LEFT JOIN, baris tanpa pasangan punya kolom kanan bernilai NULL.

Pola ini terpakai untuk: mahasiswa tanpa KRS, produk tanpa penjualan, pengguna tanpa aktivitas, dan mencari baris yatim.` },
      { judul: 'Beri alias pada tiap tabel',
        isi: `\`FROM mahasiswa m JOIN krs k ON m.id = k.mahasiswa_id\`

Alias membuat kueri jauh lebih pendek dan **memaksa kamu menyebutkan asal tiap kolom**.

Menyebutkan asalnya wajib begitu ada dua tabel yang punya nama kolom sama — dan hampir selalu ada, karena banyak tabel punya kolom \`id\` dan \`nama\`.` },
      { judul: 'Gabungkan tiga tabel bertahap',
        isi: `Jangan tulis tiga JOIN sekaligus lalu bingung mencari salahnya.

Tulis dua tabel dulu, jalankan, periksa hasilnya. Lalu tambah satu, jalankan lagi.

Kalau jumlah barisnya tiba-tiba melonjak setelah menambah satu JOIN, biasanya syarat \`ON\`-nya kurang lengkap.` },
      { judul: 'Waspadai JOIN yang menggandakan baris',
        isi: `Kalau satu mahasiswa punya lima baris KRS, maka setelah JOIN namanya muncul **lima kali**.

Ini benar dan memang seharusnya begitu — tetapi kalau kamu lalu menjumlahkan sesuatu dari sisi mahasiswa, angkanya akan **terhitung lima kali**.

Ini penyebab laporan keuangan yang totalnya membengkak tanpa sebab yang jelas. Periksa selalu jumlah baris sebelum dan sesudah JOIN.` },
      { judul: 'Kenali CROSS JOIN dan kapan ia tidak disengaja',
        isi: `\`CROSS JOIN\` memasangkan **setiap** baris kiri dengan **setiap** baris kanan. Seratus kali seratus menjadi sepuluh ribu.

Ia jarang disengaja. Kalau hasil kuerimu tiba-tiba berjumlah ribuan padahal datanya ratusan, periksa apakah ada \`JOIN\` yang **lupa syarat \`ON\`**-nya.` }
    ],
    cek: [
      'INNER dan LEFT JOIN memberi jumlah baris yang berbeda pada datamu',
      `Kueri pencari mahasiswa tanpa KRS mengembalikan tepat mahasiswa yang memang belum punya KRS`,
      'Jumlah baris setelah JOIN tiga tabel sesuai dengan yang kamu perkirakan'
    ]
  },
  judulLogicSyntax: 'Bedah Kueri — kenapa ditulis begitu',

  konsep: `
Normalisasi memecah data menjadi banyak tabel supaya tidak ada fakta yang berulang. **\`JOIN\` adalah cara menyatukannya kembali saat dibutuhkan.** Keduanya dua sisi dari satu rancangan yang sama.

**Empat jenis JOIN**

- **\`INNER JOIN\`** — hanya baris yang **cocok di kedua tabel**. Ini irisan. Kalau seorang pelanggan belum pernah memesan, ia tidak muncul.
- **\`LEFT JOIN\`** — **semua baris tabel kiri**, ditambah yang cocok dari kanan. Yang tidak punya pasangan diisi **NULL**.
- **\`RIGHT JOIN\`** — kebalikannya: semua baris tabel kanan.
- **\`FULL OUTER JOIN\`** — semua baris dari kedua sisi. **MySQL dan MariaDB tidak mendukungnya**, jadi harus ditiru dengan \`LEFT JOIN\` di-\`UNION\` dengan \`RIGHT JOIN\`.

Mana yang "kiri" dan mana yang "kanan"? **Kiri adalah tabel yang disebut di \`FROM\`, kanan adalah yang disebut sesudah \`JOIN\`.** Sesederhana urutan penulisan.

**Kapan memilih yang mana**

Pertanyaannya selalu sama: *"apakah baris yang tidak punya pasangan perlu ikut muncul?"*

- *"Tampilkan pesanan beserta nama pelanggannya"* → \`INNER JOIN\`. Pesanan tanpa pelanggan memang tidak seharusnya ada.
- *"Tampilkan semua pelanggan beserta jumlah pesanannya, termasuk yang belum pernah memesan"* → \`LEFT JOIN\`. Pelanggan tanpa pesanan tetap harus muncul, dengan jumlah nol.

Kalimat **"termasuk yang belum"** hampir selalu menandakan \`LEFT JOIN\`.

**\`ON\` menyebut syarat penggabungan**

\`ON k.nim = m.nim\` berarti *"pasangkan baris yang nilai \`nim\`-nya sama"*. Ini biasanya menyandingkan foreign key dengan primary key yang ditunjuknya.

**Alias tabel** seperti \`FROM krs k\` membuat kueri jauh lebih pendek, dan **wajib** kalau kedua tabel punya kolom bernama sama. Menulis \`nim\` saja ketika dua tabel sama-sama punya kolom \`nim\` akan ditolak dengan *"Column 'nim' in field list is ambiguous"*.

**Bahaya melupakan \`ON\`**

\`SELECT * FROM a, b;\` tanpa syarat penggabungan menghasilkan **CROSS JOIN**, yaitu setiap baris \`a\` dipasangkan dengan **setiap** baris \`b\`. Dua tabel berisi 1.000 baris menghasilkan **satu juta** baris. Ini disebut *cartesian product*, dan hampir selalu merupakan kecelakaan.
`,

  logicSyntax: [
    {
      bahasa: 'sql',
      kode: 'SELECT o.order_num, c.cust_name\nFROM orders o\nINNER JOIN customers c ON o.cust_id = c.cust_id;\n\n-- Bentuk lama, hasilnya sama:\nSELECT o.order_num, c.cust_name\nFROM orders o, customers c\nWHERE o.cust_id = c.cust_id;',
      penjelasan: `
Dibedah bagian per bagian:

- **\`FROM orders o\`** — \`o\` adalah alias. Sejak titik ini, \`orders\` bisa disebut \`o\` saja.
- **\`INNER JOIN customers c\`** — tabel kedua, diberi alias \`c\`.
- **\`ON o.cust_id = c.cust_id\`** — syarat pasangannya: baris dipasangkan kalau nilai \`cust_id\`-nya sama.

**Kenapa alias hampir selalu dipakai?** Karena kedua tabel punya kolom bernama \`cust_id\`. Tanpa awalan, MySQL tidak tahu yang mana yang kamu maksud dan menjawab *"Column 'cust_id' in on clause is ambiguous"*. Alias juga memperpendek kueri secara drastis begitu tabelnya bertambah.

Dua bentuk di atas memberi hasil **persis sama**, dan MySQL mengoptimalkannya dengan cara yang sama pula. Tetapi bentuk pertama lebih dianjurkan karena dua alasan nyata:

- **Syarat penggabungan terpisah dari syarat penyaringan.** \`ON\` menjelaskan bagaimana tabel disambung, \`WHERE\` menjelaskan baris mana yang diinginkan. Saat kuerinya panjang, pemisahan ini sangat membantu dibaca.
- **Lupa \`ON\` langsung terlihat sebagai kesalahan sintaks**, sedangkan lupa \`WHERE\` pada bentuk lama menghasilkan cartesian product yang jalan diam-diam dan mengembalikan jutaan baris.

Kata \`INNER\` sendiri boleh dihilangkan — \`JOIN\` saja sudah berarti inner join. Tetapi menuliskannya membuat niatmu jelas, terutama di kueri yang juga memuat \`LEFT JOIN\`.
`
    },
    {
      bahasa: 'sql',
      kode: '-- INNER: hanya yang punya pasangan\nSELECT c.cust_name, o.order_num\nFROM customers c\nINNER JOIN orders o ON c.cust_id = o.cust_id;\n\n-- LEFT: semua pelanggan, termasuk yang belum pernah memesan\nSELECT c.cust_name, o.order_num\nFROM customers c\nLEFT JOIN orders o ON c.cust_id = o.cust_id;\n-- pelanggan tanpa pesanan -> order_num bernilai NULL',
      penjelasan: `
Bandingkan kedua hasil ini pada data yang sama, karena di situlah perbedaannya terasa.

Misalkan ada 10 pelanggan, tetapi hanya 7 yang pernah memesan.

- **\`INNER JOIN\`** memberi baris hanya untuk 7 pelanggan itu. Tiga sisanya **hilang tanpa jejak**. Ini yang kamu mau kalau pertanyaannya *"siapa saja yang pernah memesan"*.
- **\`LEFT JOIN\`** memberi baris untuk **kesepuluh** pelanggan. Tiga yang belum memesan tetap muncul, dengan \`order_num\` bernilai \`NULL\`.

Dari sini muncul kegunaan yang sangat praktis: **mencari baris yang tidak punya pasangan.**

\`SELECT c.cust_name FROM customers c LEFT JOIN orders o ON c.cust_id = o.cust_id WHERE o.order_num IS NULL;\`

Ini menjawab *"pelanggan mana yang belum pernah memesan sama sekali?"* — pertanyaan yang tidak bisa dijawab \`INNER JOIN\`, karena baris yang kamu cari justru yang dibuangnya.

**Jebakan besar \`LEFT JOIN\`**: menaruh syarat tabel kanan di \`WHERE\` akan **mengubahnya diam-diam menjadi \`INNER JOIN\`**.

\`LEFT JOIN orders o ON c.cust_id = o.cust_id WHERE o.order_date > '2024-01-01'\`

Pelanggan tanpa pesanan punya \`order_date\` bernilai NULL, dan \`NULL > '2024-01-01'\` tidak bernilai benar. Maka mereka tersaring keluar, dan sifat "left" itu lenyap.

Perbaikannya: **pindahkan syarat itu ke \`ON\`**, yaitu \`ON c.cust_id = o.cust_id AND o.order_date > '2024-01-01'\`. Syarat di \`ON\` ikut menentukan pasangan, syarat di \`WHERE\` menyaring hasil akhir — dan pada \`LEFT JOIN\` bedanya menentukan.
`
    },
    {
      bahasa: 'sql',
      kode: '-- MySQL tidak punya FULL OUTER JOIN. Ditiru begini:\nSELECT c.cust_name, o.order_num\nFROM customers c LEFT JOIN orders o ON c.cust_id = o.cust_id\nUNION\nSELECT c.cust_name, o.order_num\nFROM customers c RIGHT JOIN orders o ON c.cust_id = o.cust_id;\n\n-- BAHAYA: lupa ON -> cartesian product\n-- SELECT * FROM customers, orders;   -- 10 x 1000 = 10.000 baris',
      penjelasan: `
**\`FULL OUTER JOIN\`** menampilkan semua baris dari kedua sisi: yang berpasangan, yang hanya ada di kiri, dan yang hanya ada di kanan. PostgreSQL, Oracle, dan SQL Server mendukungnya langsung. **MySQL dan MariaDB tidak.**

Cara menirunya adalah menggabungkan \`LEFT JOIN\` dan \`RIGHT JOIN\` dengan \`UNION\`. Yang membuatnya bekerja: **\`UNION\` otomatis membuang baris kembar**, sehingga baris yang berpasangan — dan karenanya muncul di kedua bagian — hanya tampil sekali.

Perhatikan bedanya dengan \`UNION ALL\`, yang **tidak** membuang kembar dan akan menggandakan setiap baris berpasangan. Untuk keperluan ini, \`UNION\` biasa yang benar.

Sekarang bagian yang berbahaya. **Cartesian product** terjadi kalau kamu menyebut dua tabel tanpa syarat penggabungan. Setiap baris tabel pertama dipasangkan dengan **setiap** baris tabel kedua.

Hitungannya perkalian: 10 pelanggan dikali 1.000 pesanan menghasilkan **10.000 baris**. Pada tabel yang masing-masing berisi 100.000 baris, hasilnya sepuluh miliar baris — cukup untuk menggantung server.

Gejalanya khas dan mudah dikenali: **kueri berjalan sangat lama, lalu mengembalikan jauh lebih banyak baris daripada isi kedua tabel digabung**, dengan data yang terlihat berulang-ulang dalam pola aneh. Kalau kamu melihat itu, periksa \`ON\` atau \`WHERE\`-nya.

Ada satu kegunaan sah untuk cross join, misalnya membuat semua kombinasi ukuran dan warna produk. Kalau memang itu maksudmu, tulis \`CROSS JOIN\` secara terang-terangan supaya pembaca berikutnya tahu itu disengaja.
`
    }
  ],

  kode: {
    sql: String.raw`-- ============================================
-- JOIN: menyatukan kembali tabel yang dipisah
-- ============================================

USE akademik;

-- ---------- INNER JOIN: hanya yang berpasangan ----------
SELECT m.nama, mk.nama_mk, k.nilai
FROM krs k
INNER JOIN mahasiswa   m  ON k.nim     = m.nim
INNER JOIN mata_kuliah mk ON k.kode_mk = mk.kode_mk;

-- ---------- LEFT JOIN: semua mahasiswa, termasuk yang belum ambil KRS ----------
SELECT m.nama, COUNT(k.kode_mk) AS jumlah_mk
FROM mahasiswa m
LEFT JOIN krs k ON m.nim = k.nim
GROUP BY m.nim, m.nama;
-- mahasiswa tanpa KRS -> jumlah_mk = 0
-- (COUNT(k.kode_mk) mengabaikan NULL, jadi hasilnya 0 bukan 1)

-- ---------- Mencari yang TIDAK punya pasangan ----------
SELECT m.nama
FROM mahasiswa m
LEFT JOIN krs k ON m.nim = k.nim
WHERE k.nim IS NULL;              -- belum mengambil satu pun mata kuliah

-- ---------- Jebakan: syarat tabel kanan di WHERE ----------
-- SALAH -- LEFT JOIN berubah jadi INNER JOIN diam-diam
SELECT m.nama, k.nilai
FROM mahasiswa m
LEFT JOIN krs k ON m.nim = k.nim
WHERE k.nilai = 'A';

-- BENAR -- syaratnya ikut menentukan pasangan
SELECT m.nama, k.nilai
FROM mahasiswa m
LEFT JOIN krs k ON m.nim = k.nim AND k.nilai = 'A';

-- ---------- Meniru FULL OUTER JOIN ----------
SELECT m.nama, k.kode_mk
FROM mahasiswa m LEFT JOIN krs k ON m.nim = k.nim
UNION
SELECT m.nama, k.kode_mk
FROM mahasiswa m RIGHT JOIN krs k ON m.nim = k.nim;

-- ---------- JOIN bertingkat dengan agregat ----------
SELECT d.nama_dosen,
       COUNT(DISTINCT mk.kode_mk) AS jumlah_mk,
       COUNT(k.nim)               AS total_peserta
FROM dosen d
LEFT JOIN mata_kuliah mk ON d.kode_dosen = mk.kode_dosen
LEFT JOIN krs         k  ON mk.kode_mk   = k.kode_mk
GROUP BY d.kode_dosen, d.nama_dosen
ORDER BY total_peserta DESC;`
  },

  output: `MariaDB [akademik]> SELECT m.nama, COUNT(k.kode_mk) AS jumlah_mk
    -> FROM mahasiswa m LEFT JOIN krs k ON m.nim = k.nim
    -> GROUP BY m.nim, m.nama;
+--------+-----------+
| nama   | jumlah_mk |
+--------+-----------+
| Haikal |         2 |
| Andi   |         1 |
| Citra  |         0 |
+--------+-----------+
3 rows in set (0.001 sec)

MariaDB [akademik]> SELECT m.nama FROM mahasiswa m
    -> LEFT JOIN krs k ON m.nim = k.nim WHERE k.nim IS NULL;
+-------+
| nama  |
+-------+
| Citra |
+-------+
1 row in set (0.000 sec)

MariaDB [akademik]> SELECT nim FROM mahasiswa m JOIN krs k ON m.nim = k.nim;
ERROR 1052 (23000): Column 'nim' in field list is ambiguous`,

  proyek: [
    {
      nama: 'Sebelas baris masuk, enam baris keluar (Praktikum Basis Data, pertemuan 8)',
      isi: `Tabel \`orderitems\`-ku berisi 11 baris dengan total 174 barang. Setelah digabung dengan pesanan, produk, dan pelanggan, hasilnya hanya **6 baris**. Tidak ada galat, jadi waktu itu aku tidak menyadarinya.

Aku membangun ulang datanya dan mencari baris yatimnya:

1. **Nomor pesanan salah ketik.** Pesanan pertama tersimpan sebagai \`2005\`, sedangkan rinciannya memakai \`20005\`. Empat baris rincian kehilangan induknya.
2. **Produk yang sudah dihapus.** Di pertemuan 5 aku menghapus produk TNT2 sesuai perintah soal, lalu mencatat rincian pesanan yang memakai TNT2. Dua baris kehilangan produknya, termasuk pesanan 100 buah.

Satu baris terkena keduanya, jadi 5 baris hilang. Dalam jumlah barang, yang tersisa hanya **55 dari 174**.

Kueri untuk menemukannya:

\`select i.* from orderitems i left join orders o using(order_num) where o.order_num is null;\`

Petunjuknya sebenarnya sudah muncul di soal \`RIGHT JOIN\` pada tugas yang sama: ada dua baris dengan nama produk **NULL**. Foreign key akan mencegah semuanya sejak awal. Saat kucoba memasangnya pada data itu, MySQL langsung menolak karena ada baris yatim.`
    },
    {
      nama: 'Pasangan yang muncul dua kali (Praktikum Basis Data, pertemuan 8)',
      isi: `Soal self join meminta produk dengan harga yang sama. Kueriku memakai \`A.prod_id <> B.prod_id\` dan memberi 8 baris, padahal pasangannya hanya **4**. Wortel–Sekering dan Sekering–Wortel dihitung sebagai dua. Mengganti \`<>\` dengan \`<\` membuat setiap pasangan muncul sekali.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menaruh syarat untuk tabel kanan di WHERE pada sebuah LEFT JOIN.',
      kenapa: 'Baris tanpa pasangan punya nilai NULL di kolom tabel kanan, dan perbandingan apa pun dengan NULL tidak menghasilkan benar. Baris itu ikut tersaring keluar, sehingga LEFT JOIN berubah menjadi INNER JOIN tanpa pesan apa pun. Gejalanya berupa hilangnya baris yang seharusnya muncul dengan nilai kosong.',
      benar: 'Pindahkan syarat itu ke klausa ON: LEFT JOIN krs k ON m.nim = k.nim AND k.nilai = \'A\'. Syarat di ON menentukan pasangan, syarat di WHERE menyaring hasil akhir.'
    },
    {
      salah: 'Menyebut dua tabel di FROM tanpa syarat penggabungan.',
      kenapa: 'Hasilnya cartesian product: setiap baris tabel pertama dipasangkan dengan setiap baris tabel kedua. Dua tabel berisi seribu baris menghasilkan satu juta baris. Kueri berjalan sangat lama dan hasilnya terlihat berulang dalam pola aneh, tanpa satu pun pesan kesalahan.',
      benar: 'Selalu pakai bentuk JOIN ... ON, sehingga lupa menulis syarat langsung terdeteksi sebagai kesalahan sintaks. Kalau memang butuh semua kombinasi, tulis CROSS JOIN secara terang-terangan.'
    },
    {
      salah: 'Memakai COUNT(*) pada LEFT JOIN untuk menghitung anak per induk.',
      kenapa: 'Induk yang tidak punya anak tetap menghasilkan satu baris berisi NULL, dan COUNT(*) menghitung baris itu sebagai satu. Hasilnya setiap induk minimal bernilai 1, sehingga yang seharusnya nol terlihat punya satu anak. Kesalahan ini sulit disadari karena angkanya tetap masuk akal.',
      benar: 'Pakai COUNT(kolom_dari_tabel_kanan), misalnya COUNT(k.kode_mk). Fungsi agregat mengabaikan NULL, sehingga induk tanpa anak benar-benar bernilai 0.'
    },
    {
      salah: 'Menyebut nama kolom tanpa awalan tabel ketika kedua tabel punya kolom bernama sama.',
      kenapa: 'MySQL tidak bisa menebak yang mana yang dimaksud dan menolak dengan "Column ... is ambiguous". Pada kueri panjang dengan empat atau lima tabel, menemukan kolom mana yang bermasalah memakan waktu karena pesannya tidak menyebutkan posisinya.',
      benar: 'Beri alias pada setiap tabel dan selalu awali nama kolom dengan aliasnya, misalnya m.nim dan k.nim. Biasakan sejak kueri masih sederhana.'
    },
    {
      salah: 'Memakai INNER JOIN untuk pertanyaan yang mengandung kata "termasuk yang belum".',
      kenapa: 'INNER JOIN membuang baris yang tidak punya pasangan, padahal justru baris itulah yang diminta. Laporan jadi hanya memuat pelanggan yang sudah pernah memesan, dan yang belum pernah lenyap dari daftar tanpa jejak, sehingga totalnya terlihat lebih kecil daripada kenyataan.',
      benar: 'Kalimat "termasuk yang belum" atau "semua, meski tidak punya" hampir selalu berarti LEFT JOIN. Tanyakan pada dirimu apakah baris tanpa pasangan perlu muncul.'
    }
  ],

  analogi: `Bayangkan dua daftar di atas meja: **daftar anggota klub** dan **daftar kehadiran rapat**.

**\`INNER JOIN\`** adalah mencocokkan keduanya dan hanya mencatat yang **ada di dua-duanya**. Anggota yang tidak pernah hadir tidak masuk catatan, dan tamu yang hadir tanpa jadi anggota juga tidak.

**\`LEFT JOIN\`** adalah mengambil **seluruh daftar anggota**, lalu di sebelah tiap nama dituliskan rapat yang dia hadiri. Anggota yang belum pernah hadir tetap tertulis, tetapi kolom rapatnya **dikosongkan** — itulah NULL.

Dari situ muncul trik yang sering dipakai: kalau kamu ingin tahu **siapa yang belum pernah hadir**, ambil daftar gabungan itu lalu saring yang kolom rapatnya kosong. Dengan \`INNER JOIN\` hal ini mustahil, karena nama-nama itu sudah dibuang sejak awal.

Sekarang jebakannya. Kamu bilang *"ambil semua anggota, dan tuliskan rapat bulan Juni yang dia hadiri"*. Kalau kamu menyaring "bulan Juni" **setelah** daftar gabungan jadi, anggota yang tidak hadir sama sekali ikut terbuang — kolom rapatnya kosong, dan kosong itu bukan bulan Juni. Padahal kamu memintanya tetap muncul. Syarat "bulan Juni" harus ikut dipertimbangkan **saat mencocokkan**, bukan sesudahnya.

Dan **cartesian product** adalah kalau kamu lupa mencocokkan sama sekali: setiap anggota dipasangkan dengan setiap rapat, termasuk rapat yang tidak pernah dia hadiri. Tiga puluh anggota dikali dua puluh rapat menghasilkan enam ratus baris omong kosong.`,

  latihan: [
    'Tampilkan nama mahasiswa beserta nama mata kuliah yang diambilnya, memakai INNER JOIN melalui tabel KRS.',
    'Tampilkan semua mahasiswa beserta jumlah mata kuliah yang diambil, termasuk yang belum mengambil satu pun. Jelaskan kenapa COUNT harus menyebut kolom dari tabel kanan, bukan COUNT(*).',
    'Tuliskan kueri untuk mencari pelanggan yang belum pernah memesan sama sekali. Jelaskan kenapa INNER JOIN tidak bisa menjawab pertanyaan ini.',
    'Diberikan kueri LEFT JOIN yang syarat tabel kanannya berada di WHERE. Jelaskan kenapa hasilnya sama dengan INNER JOIN, lalu perbaiki agar sifat LEFT-nya kembali.',
    'Jelaskan keempat jenis JOIN dengan menggambar dua lingkaran bertumpuk, dan tandai bagian mana yang diambil masing-masing. Sebutkan juga jenis mana yang tidak didukung MySQL dan bagaimana menirunya.'
  ],
  kunciData: `CREATE TABLE mahasiswa (nim CHAR(4) PRIMARY KEY, nama VARCHAR(20));
CREATE TABLE mata_kuliah (kode_mk CHAR(5) PRIMARY KEY, nama_mk VARCHAR(30));
CREATE TABLE krs (nim CHAR(4), kode_mk CHAR(5), nilai CHAR(1), PRIMARY KEY (nim, kode_mk));
INSERT INTO mahasiswa VALUES ('M001','Rina'),('M002','Budi'),('M003','Sari');
INSERT INTO mata_kuliah VALUES ('MK001','Basis Data'),('MK002','Algoritma');
INSERT INTO krs VALUES ('M001','MK001','A'),('M001','MK002','B'),('M002','MK001','B');
CREATE TABLE pelanggan (id INT PRIMARY KEY, nama VARCHAR(20));
CREATE TABLE pesanan (id INT PRIMARY KEY, pelanggan_id INT);
INSERT INTO pelanggan VALUES (1,'Andi'),(2,'Dewi'),(3,'Tono');
INSERT INTO pesanan VALUES (10,1),(11,1),(12,3);`,
  kunci: [
    {
      petunjuk: 'KRS ada di tengah, jadi ada dua JOIN.',
      bahasa: 'sql',
      kode: `SELECT m.nama, mk.nama_mk
FROM krs k
JOIN mahasiswa m    ON m.nim = k.nim
JOIN mata_kuliah mk ON mk.kode_mk = k.kode_mk
ORDER BY m.nama, mk.nama_mk;`,
      keluaran: `+------+------------+
| nama | nama_mk    |
+------+------------+
| Budi | Basis Data |
| Rina | Algoritma  |
| Rina | Basis Data |
+------+------------+`,
      catatan: 'Sari tidak muncul, karena ia belum mengambil apa pun.'
    },
    {
      petunjuk: `Apa isi baris Sari di sisi KRS setelah \`LEFT JOIN\`?`,
      bahasa: 'sql',
      kode: `SELECT m.nama, COUNT(k.kode_mk) AS benar, COUNT(*) AS keliru
FROM mahasiswa m LEFT JOIN krs k ON k.nim = m.nim
GROUP BY m.nim, m.nama;`,
      keluaran: `+------+-------+--------+
| nama | benar | keliru |
+------+-------+--------+
| Rina |     2 |      2 |
| Budi |     1 |      1 |
| Sari |     0 |      1 |
+------+-------+--------+`,
      catatan: `\`LEFT JOIN\` tetap membuat **satu baris** untuk Sari, dengan kolom KRS berisi NULL. \`COUNT(*)\` menghitung baris itu, jadi hasilnya 1. \`COUNT(k.kode_mk)\` melewati NULL, jadi hasilnya 0.`
    },
    {
      petunjuk: 'Cari yang pasangannya kosong.',
      bahasa: 'sql',
      kode: `SELECT p.nama FROM pelanggan p
LEFT JOIN pesanan o ON o.pelanggan_id = p.id
WHERE o.id IS NULL;`,
      keluaran: `+------+
| nama |
+------+
| Dewi |
+------+`,
      catatan: `\`INNER JOIN\` hanya mengembalikan yang **punya** pasangan, sehingga Dewi sudah terbuang sebelum sempat dicari. Bentuk \`NOT EXISTS\` sama benarnya.`
    },
    {
      petunjuk: `NULL = 'A' hasilnya apa?`,
      bahasa: 'sql',
      kode: `SELECT m.nama, k.nilai FROM mahasiswa m LEFT JOIN krs k ON k.nim = m.nim WHERE k.nilai = 'A';
SELECT m.nama, k.nilai FROM mahasiswa m LEFT JOIN krs k ON k.nim = m.nim AND k.nilai = 'A';`,
      keluaran: `+------+-------+
| nama | nilai |
+------+-------+
| Rina | A     |
+------+-------+
+------+-------+
| nama | nilai |
+------+-------+
| Rina | A     |
| Budi | NULL  |
| Sari | NULL  |
+------+-------+`,
      catatan: `Mahasiswa tanpa pasangan punya \`k.nilai\` NULL. Perbandingan \`NULL = 'A'\` tidak bernilai benar, jadi \`WHERE\` membuang mereka, dan yang tersisa sama dengan \`INNER JOIN\`. Pindahkan syaratnya ke \`ON\`: sekarang syarat itu menentukan **pasangannya**, bukan nasib barisnya.`
    },
    {
      petunjuk: 'Arsir irisannya, lalu tambahkan bagian yang tidak punya pasangan.',
      jawab: `| Jenis | Yang diarsir |
|---|---|
| INNER JOIN | irisan saja |
| LEFT JOIN | seluruh lingkaran kiri |
| RIGHT JOIN | seluruh lingkaran kanan |
| FULL OUTER JOIN | kedua lingkaran penuh |

MySQL tidak punya **FULL OUTER JOIN**. Menirunya:`,
      bahasa: 'sql',
      kode: `INSERT INTO pesanan VALUES (13, 99);
SELECT p.nama, o.id AS pesanan FROM pelanggan p LEFT JOIN pesanan o ON o.pelanggan_id = p.id
UNION ALL
SELECT p.nama, o.id FROM pelanggan p RIGHT JOIN pesanan o ON o.pelanggan_id = p.id WHERE p.id IS NULL;`,
      keluaran: `+------+---------+
| nama | pesanan |
+------+---------+
| Andi |      11 |
| Andi |      10 |
| Dewi |    NULL |
| Tono |      12 |
| NULL |      13 |
+------+---------+`,
      catatan: `Bagian kedua hanya mengambil yang tidak punya pasangan di kiri, supaya irisannya tidak muncul dua kali. Dengan begitu \`UNION ALL\` cukup, dan baris yang kebetulan sama tidak ikut hilang.`
    }
  ]
});

TOPICS.push({
  id: 'basdat-view-trigger',
  judul: 'View & Trigger',
  kategori: 'basis-data',
  tag: ['view', 'trigger', 'tabel virtual', 'BEFORE INSERT', 'AFTER UPDATE'],
  ringkas: 'Tabel palsu yang menyembunyikan kueri rumit, dan perintah yang berjalan sendiri saat data berubah.',

  fungsi: `**Menyimpan kueri rumit sebagai nama, dan menjalankan aksi otomatis saat data berubah.**

**View** menyembunyikan kerumitan. Kueri tujuh JOIN yang dipakai di sepuluh tempat cukup ditulis sekali, lalu dipanggil seperti tabel biasa.

**Trigger** menjalankan sesuatu secara otomatis setiap kali data berubah.

Terpakai di:

- **Menyederhanakan laporan** — view untuk data mahasiswa lengkap beserta IPK-nya
- **Membatasi akses** — beri pengguna akses ke view tanpa kolom gaji, bukan ke tabelnya
- **Pencatatan otomatis** — trigger yang mencatat siapa mengubah apa dan kapan
- **Menjaga data turunan** tetap sinkron — memperbarui stok saat transaksi masuk
- **Basis Data II** — PL/SQL memperluas keduanya jauh lebih dalam

Peringatan yang perlu diketahui sejak awal: **trigger berjalan diam-diam**. Ketika data berubah tanpa ada kode aplikasi yang melakukannya, trigger adalah tempat pertama yang harus dicurigai — dan tempat terakhir yang biasanya orang periksa.`,

  feynman: {
    inti: `**View** adalah jendela dengan pemandangan yang sudah diatur. Kamu melihat daftar rapi tanpa tahu bahwa di baliknya ada dua lemari yang digabung. Jendelanya tidak menyimpan apa-apa, sehingga kalau isi lemari berubah, pemandangannya ikut berubah.

**Trigger** adalah alarm pintu. Setiap kali pintu dibuka, alarm mencatat, siapa pun yang membukanya dan dari mana pun. Kamu tidak perlu ingat untuk mencatat. Tetapi alarm yang belum pernah **diuji dengan membuka pintu** belum tentu berfungsi.`,
    istilah: [
      { awam: 'jendela dengan pemandangan teratur', teknis: 'view' },
      { awam: 'alarm yang menyala sendiri', teknis: 'trigger' },
      { awam: 'isi sebelum berubah', teknis: 'OLD' },
      { awam: 'isi sesudah berubah', teknis: 'NEW' },
      { awam: 'buku catatan siapa mengubah apa', teknis: 'tabel log (audit trail)' }
    ],
    uji: [
      'Apakah view menyimpan salinan data?',
      'Kenapa trigger FOR EACH ROW tidak menyala kalau tidak ada baris yang terhapus?',
      'Apakah TRUNCATE menyalakan trigger DELETE?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya satu view yang menyederhanakan kueri rumit dan satu trigger pencatat perubahan, serta tahu kapan keduanya sebaiknya tidak dipakai.`,
    alat: [
      'MySQL atau PostgreSQL (SQLite mendukung view tetapi trigger-nya terbatas)'
    ],
    langkah: [
      { judul: 'Mulai dari kueri yang sudah benar',
        isi: `Ambil kueri berJOIN yang sudah kamu tulis dan sudah kamu pastikan hasilnya benar.

**Jangan membuat view dari kueri yang belum diuji.** Kesalahan di dalam view jauh lebih sulit dilacak karena ia tersembunyi di balik namanya.` },
      { judul: 'Bungkus jadi view',
        isi: `\`CREATE VIEW v_mahasiswa_lengkap AS SELECT ...;\`

Lalu pakai seperti tabel: \`SELECT * FROM v_mahasiswa_lengkap WHERE angkatan = 2024;\`

Beri awalan \`v_\` pada namanya supaya siapa pun langsung tahu itu view, bukan tabel.` },
      { judul: 'Sadari bahwa view tidak menyimpan data',
        isi: `View bawaan **dihitung ulang setiap kali dipanggil**. Ia menyederhanakan penulisan, **bukan** mempercepat.

Kalau kuerinya berat dan sering dipanggil, yang kamu butuhkan adalah **materialized view** — tersedia di PostgreSQL, dan harus disegarkan sendiri dengan \`REFRESH MATERIALIZED VIEW\`.

MySQL tidak punya itu; padanannya adalah tabel ringkasan yang kamu perbarui sendiri.` },
      { judul: 'Buat tabel pencatat lebih dulu',
        isi: `Sebelum menulis trigger, buat tabelnya:

- \`log_nilai(id, krs_id, nilai_lama, nilai_baru, diubah_oleh, diubah_pada)\`

Trigger yang mencatat ke tabel yang belum ada akan gagal, dan pesan galatnya sering membingungkan.` },
      { judul: 'Tulis trigger pencatat',
        isi: `Di MySQL:

- \`CREATE TRIGGER trg_log_nilai AFTER UPDATE ON krs FOR EACH ROW INSERT INTO log_nilai VALUES (NULL, OLD.id, OLD.nilai, NEW.nilai, USER(), NOW());\`

\`OLD\` berisi nilai sebelum perubahan, \`NEW\` sesudahnya. Keduanya hanya tersedia sesuai jenis triggernya — \`OLD\` tidak ada pada INSERT, \`NEW\` tidak ada pada DELETE.` },
      { judul: 'Uji dan lihat efek tersembunyinya',
        isi: `Jalankan \`UPDATE\` pada tabel krs, lalu periksa tabel log.

Perhatikan bahwa **kamu tidak menulis satu baris pun** untuk memasukkan data log itu. Itulah kekuatan trigger — dan sekaligus bahayanya.

Bayangkan orang lain yang membaca kodemu dan bingung dari mana baris log itu datang.` },
      { judul: 'Tulis daftar triggermu di dokumentasi',
        isi: `Karena trigger tidak terlihat di kode aplikasi, **catat semuanya** di satu tempat: nama, tabel, kapan berjalan, dan apa yang dilakukannya.

Untuk melihat yang sudah ada: \`SHOW TRIGGERS;\` di MySQL.

Tanpa catatan ini, trigger berubah dari alat menjadi jebakan bagi orang berikutnya — termasuk dirimu sendiri enam bulan lagi.` }
    ],
    cek: [
      'View-mu bisa dipakai dengan WHERE dan ORDER BY seperti tabel biasa',
      'Setelah UPDATE, tabel log terisi tanpa kamu menulis INSERT apa pun',
      'Kamu punya daftar tertulis semua trigger di basis datamu'
    ]
  },
  judulLogicSyntax: 'Bedah Kueri — kenapa ditulis begitu',

  konsep: `
Dua fitur ini sama-sama berjalan di sisi basis data, bukan di aplikasi. Keduanya menghemat pengulangan, tetapi dengan cara yang berbeda.

**View — tabel virtual**

**\`View\` adalah kueri yang diberi nama.** Ia terlihat dan dipakai seperti tabel biasa, tetapi **tidak menyimpan data sendiri** — setiap kali dipanggil, kueri di baliknya dijalankan ulang terhadap tabel aslinya.

Tiga kegunaan utamanya:

- **Menyederhanakan kueri rumit.** \`JOIN\` empat tabel yang dipakai berulang kali cukup ditulis sekali, lalu dipanggil dengan nama pendek.
- **Membatasi akses data sensitif.** Kamu bisa memberi seseorang izin pada view berisi nama dan jabatan saja, tanpa memberinya akses ke tabel karyawan yang juga memuat gaji.
- **Menjaga kestabilan.** Kalau struktur tabel berubah, definisi view bisa disesuaikan sehingga kode yang memakainya tidak perlu diubah.

Karena tidak menyimpan data, view **selalu menampilkan data terkini**. Tetapi juga tidak mempercepat apa pun — kueri di baliknya tetap berjalan penuh setiap kali. (Yang menyimpan hasil sungguhan disebut *materialized view*, dan MySQL tidak memilikinya.)

View **bisa** dipakai untuk \`INSERT\` dan \`UPDATE\` dalam keadaan sederhana, tetapi menjadi *read-only* begitu memuat \`JOIN\`, \`GROUP BY\`, \`DISTINCT\`, atau fungsi agregat. Masuk akal: kalau satu baris view adalah hasil rata-rata sepuluh baris, tidak jelas baris mana yang harus diubah.

**Trigger — perintah yang berjalan sendiri**

**\`Trigger\` adalah blok perintah yang dijalankan otomatis ketika suatu peristiwa terjadi** pada sebuah tabel. Kamu tidak pernah memanggilnya; ia dipicu sendiri.

Waktu pemicunya ada dua, dikali tiga peristiwa, menghasilkan enam kombinasi:

- **\`BEFORE\`** atau **\`AFTER\`**
- **\`INSERT\`**, **\`UPDATE\`**, atau **\`DELETE\`**

Kegunaan yang lazim: memvalidasi atau membetulkan data sebelum masuk, mencatat log perubahan secara otomatis, dan memperbarui kolom ringkasan seperti stok.

Di dalam trigger tersedia dua kata khusus:

- **\`NEW\`** — nilai baru. Ada pada \`INSERT\` dan \`UPDATE\`.
- **\`OLD\`** — nilai lama. Ada pada \`UPDATE\` dan \`DELETE\`.

Pada trigger **\`BEFORE\`**, nilai \`NEW\` masih **boleh diubah** — inilah cara membetulkan data sebelum tersimpan. Pada trigger \`AFTER\`, datanya sudah masuk sehingga \`NEW\` hanya bisa dibaca.

**Trigger perlu dipakai dengan hati-hati**, karena ia bekerja tak terlihat. Orang yang menjalankan \`INSERT\` sederhana bisa memicu rentetan perubahan di tabel lain tanpa tahu. Saat mencari penyebab data aneh, trigger adalah tempat terakhir yang orang periksa.
`,

  logicSyntax: [
    {
      bahasa: 'sql',
      kode: 'CREATE VIEW v_nilai_mahasiswa AS\nSELECT m.nim, m.nama, mk.nama_mk, k.nilai\nFROM krs k\nJOIN mahasiswa   m  ON k.nim     = m.nim\nJOIN mata_kuliah mk ON k.kode_mk = mk.kode_mk;\n\n-- Dipakai persis seperti tabel biasa\nSELECT * FROM v_nilai_mahasiswa WHERE nilai = \'A\';',
      penjelasan: `
Setelah view ini dibuat, \`JOIN\` tiga tabel di atas **tidak perlu ditulis lagi**. Siapa pun cukup menulis \`SELECT * FROM v_nilai_mahasiswa\`.

Yang perlu dipahami: **view tidak menyimpan hasilnya.** Saat kamu menjalankan \`SELECT ... WHERE nilai = 'A'\`, MySQL menggabungkan kueri view dengan syarat tambahanmu, lalu menjalankan seluruhnya terhadap tabel asli. Jadi ada dua akibat:

- **Datanya selalu terkini.** Baris yang baru dimasukkan ke \`krs\` sedetik lalu langsung terlihat di view.
- **Tidak ada percepatan sama sekali.** Kalau \`JOIN\`-nya lambat, memanggilnya lewat view tetap sama lambatnya. View adalah kemudahan menulis, bukan optimasi.

Awalan **\`v_\`** pada namanya cuma kebiasaan, tetapi kebiasaan yang berguna: saat membaca kueri orang lain, kamu langsung tahu itu view dan bukan tabel sungguhan, sehingga tidak heran kalau \`INSERT\` ke situ ditolak.

Soal bisa-tidaknya diubah: view ini memuat \`JOIN\`, jadi ia **read-only**. Mencoba \`INSERT INTO v_nilai_mahasiswa\` akan ditolak, karena MySQL tidak tahu satu baris view harus dibagi ke tabel mana saja.

Untuk mengubah definisinya, pakai \`CREATE OR REPLACE VIEW\`. Untuk menghapusnya, \`DROP VIEW\` — dan perhatikan bahwa ini **tidak menyentuh data asli** sama sekali, karena memang tidak ada data yang disimpan view.
`
    },
    {
      bahasa: 'sql',
      kode: 'DELIMITER $$\n\nCREATE TRIGGER trg_stok_berkurang\nAFTER INSERT ON detail_pesanan\nFOR EACH ROW\nBEGIN\n  UPDATE produk\n  SET stok = stok - NEW.jumlah\n  WHERE kode_produk = NEW.kode_produk;\nEND$$\n\nDELIMITER ;',
      penjelasan: `
Dibedah baris per baris, karena bentuknya asing bagi yang baru pertama melihat.

**\`DELIMITER $$\`** — ini bukan SQL, melainkan perintah untuk klien MySQL. Masalahnya: badan trigger memuat titik koma di dalamnya, dan klien biasanya menganggap titik koma sebagai akhir perintah. Ia akan memutus trigger di tengah. Dengan mengganti penanda akhir sementara menjadi \`$$\`, seluruh blok bisa dikirim utuh. Setelah selesai, \`DELIMITER ;\` mengembalikannya seperti semula. **Melupakan ini adalah kesalahan paling umum saat membuat trigger.**

**\`AFTER INSERT ON detail_pesanan\`** — pemicunya. Dipilih \`AFTER\` karena barisnya memang perlu benar-benar tersimpan dulu sebelum stok dikurangi.

**\`FOR EACH ROW\`** — trigger berjalan **sekali untuk setiap baris**, bukan sekali per perintah. Kalau kamu menyisipkan lima baris dalam satu \`INSERT\`, trigger ini berjalan lima kali. MySQL hanya mendukung bentuk per-baris ini.

**\`NEW.jumlah\`** dan **\`NEW.kode_produk\`** — nilai dari baris yang baru saja masuk. Untuk trigger \`DELETE\`, yang tersedia adalah \`OLD\`; untuk \`UPDATE\`, keduanya ada sehingga kamu bisa membandingkan nilai sebelum dan sesudah.

Yang membuat trigger ini berguna: **stok berkurang otomatis**, tanpa aplikasi perlu mengingatnya. Yang membuatnya berbahaya: kalau suatu hari stok terlihat aneh, orang akan memeriksa kode aplikasi berjam-jam sebelum terpikir bahwa ada trigger yang bekerja diam-diam.
`
    },
    {
      bahasa: 'sql',
      kode: 'DELIMITER $$\n\n-- BEFORE: nilai NEW masih boleh DIUBAH\nCREATE TRIGGER trg_rapikan_email\nBEFORE INSERT ON pelanggan\nFOR EACH ROW\nBEGIN\n  SET NEW.email = LOWER(TRIM(NEW.email));\nEND$$\n\nDELIMITER ;',
      penjelasan: `
Inilah perbedaan praktis antara \`BEFORE\` dan \`AFTER\`, dan kenapa memilih yang tepat itu penting.

Pada trigger **\`BEFORE\`**, barisnya **belum tersimpan**. Nilai \`NEW\` masih berupa rancangan yang bisa kamu ubah dengan \`SET NEW.kolom = ...\`. Apa pun yang kamu tulis di situlah yang akhirnya masuk ke tabel.

Trigger ini merapikan email sebelum tersimpan: \`TRIM\` membuang spasi di ujung, \`LOWER\` menyeragamkan ke huruf kecil. Jadi \`"  Haikal@Mail.COM "\` masuk sebagai \`"haikal@mail.com"\`. Nilainya konsisten tanpa aplikasi perlu memikirkannya, dan kolom \`UNIQUE\` pada email jadi benar-benar bekerja — tanpa ini, \`"A@mail.com"\` dan \`"a@mail.com"\` akan dianggap dua nilai berbeda.

Pada trigger **\`AFTER\`**, barisnya **sudah tersimpan**. \`SET NEW.kolom\` di situ akan **ditolak** dengan pesan bahwa \`NEW\` tidak bisa diubah pada trigger after. Yang bisa dilakukan hanya membaca nilainya dan bertindak di tempat lain, seperti contoh stok sebelumnya.

Aturan memilihnya sederhana:

- Mau **memeriksa atau membetulkan** data yang masuk → **\`BEFORE\`**.
- Mau **bereaksi** terhadap data yang sudah masuk, misalnya mencatat log atau memperbarui tabel lain → **\`AFTER\`**.

Untuk menolak data yang tidak sah, cara bakunya adalah memicu kesalahan dengan \`SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'pesanmu'\` di dalam trigger \`BEFORE\`. Seluruh perintah \`INSERT\` akan dibatalkan.
`
    }
  ],

  kode: {
    sql: String.raw`-- ============================================
-- View & Trigger
-- ============================================

USE akademik;

-- ---------- VIEW: menyembunyikan JOIN yang rumit ----------
CREATE OR REPLACE VIEW v_nilai_mahasiswa AS
SELECT m.nim, m.nama, mk.nama_mk, mk.sks, k.nilai
FROM krs k
JOIN mahasiswa   m  ON k.nim     = m.nim
JOIN mata_kuliah mk ON k.kode_mk = mk.kode_mk;

SELECT * FROM v_nilai_mahasiswa WHERE nilai = 'A';
SELECT nama, COUNT(*) FROM v_nilai_mahasiswa GROUP BY nama;

-- ---------- VIEW: menyembunyikan kolom sensitif ----------
CREATE VIEW v_karyawan_publik AS
SELECT nip, nama, jabatan          -- kolom gaji sengaja tidak ikut
FROM karyawan;

SHOW CREATE VIEW v_nilai_mahasiswa;
DROP VIEW IF EXISTS v_karyawan_publik;     -- data asli tidak tersentuh

-- ---------- TRIGGER: merapikan data sebelum masuk ----------
DELIMITER $$

CREATE TRIGGER trg_rapikan_email
BEFORE INSERT ON pelanggan
FOR EACH ROW
BEGIN
  SET NEW.email = LOWER(TRIM(NEW.email));
END$$

-- ---------- TRIGGER: menolak data tidak sah ----------
CREATE TRIGGER trg_cek_sks
BEFORE INSERT ON mata_kuliah
FOR EACH ROW
BEGIN
  IF NEW.sks <= 0 THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'SKS harus lebih besar dari nol';
  END IF;
END$$

-- ---------- TRIGGER: mencatat log perubahan ----------
CREATE TRIGGER trg_log_nilai
AFTER UPDATE ON krs
FOR EACH ROW
BEGIN
  IF OLD.nilai <> NEW.nilai THEN
    INSERT INTO log_nilai (nim, kode_mk, nilai_lama, nilai_baru, waktu)
    VALUES (OLD.nim, OLD.kode_mk, OLD.nilai, NEW.nilai, NOW());
  END IF;
END$$

DELIMITER ;

-- ---------- Memeriksa dan menghapus trigger ----------
SHOW TRIGGERS;
DROP TRIGGER IF EXISTS trg_log_nilai;`
  },

  output: `MariaDB [akademik]> SELECT * FROM v_nilai_mahasiswa WHERE nilai = 'A';
+-----------+--------+------------+-----+-------+
| nim       | nama   | nama_mk    | sks | nilai |
+-----------+--------+------------+-----+-------+
| A1B024001 | Haikal | Basis Data |   3 | A     |
+-----------+--------+------------+-----+-------+
1 row in set (0.001 sec)

MariaDB [akademik]> INSERT INTO pelanggan (nama, email)
    -> VALUES ('Haikal', '  Haikal@Mail.COM ');
Query OK, 1 row affected (0.005 sec)

MariaDB [akademik]> SELECT email FROM pelanggan;
+------------------+
| email            |
+------------------+
| haikal@mail.com  |
+------------------+
1 row in set (0.000 sec)

MariaDB [akademik]> INSERT INTO mata_kuliah VALUES ('MK009', 'Uji Coba', 0, NULL);
ERROR 1644 (45000): SKS harus lebih besar dari nol

MariaDB [akademik]> INSERT INTO v_nilai_mahasiswa VALUES (...);
ERROR 1394 (HY000): Can not insert into join view 'akademik.v_nilai_mahasiswa'
without fields list`,

  proyek: [
    {
      nama: 'Alarm yang diuji di pintu yang tidak ada (Praktikum Basis Data, pertemuan 8)',
      isi: `Aku membuat trigger \`hapus_vendor\` yang mencatat pemasok yang dihapus ke tabel \`vendor_hapus\`, lengkap dengan waktu dan pelakunya. Lalu aku mengujinya:

\`DELETE FROM vendors WHERE vend_id = 'V001';\`

Jawabannya \`0 rows affected\`, dan tabel lognya kosong. Trigger-nya **tidak salah**. Tidak ada pemasok berkode V001, karena kodenya 1001 sampai 1005. Tidak ada baris yang dihapus, jadi alarmnya tidak menyala.

Aku mengulanginya dengan kode \`1004\` yang memang ada, dan lognya langsung terisi nama pemasok beserta penggunanya. Aku juga mencoba \`TRUNCATE TABLE vendors\`: semua pemasok hilang, tetapi lognya **tidak bertambah**. Untuk jejak audit, itu celah yang perlu diketahui.

Pelajarannya: uji harus membuktikan sesuatu **terjadi**, bukan hanya bahwa tidak ada galat.`
    },
    {
      nama: 'View yang selalu segar (Praktikum Basis Data, pertemuan 8)',
      isi: `View \`CustomerOrders\` menggabungkan nama pelanggan dan pesanannya, berisi 5 baris. Setelah kutambahkan satu pesanan ke tabel aslinya, view itu langsung menampilkan 6 baris tanpa dibuat ulang. Pengguna view tidak perlu tahu bahwa ada JOIN di baliknya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membuat trigger tanpa mengubah DELIMITER lebih dulu.',
      kenapa: 'Klien MySQL menganggap titik koma pertama di dalam badan trigger sebagai akhir perintah, lalu mengirim potongan yang belum lengkap ke server. Errornya berupa keluhan sintaks di dekat END, yang membingungkan karena bagian itu terlihat baik-baik saja. Penyebabnya berada beberapa baris sebelumnya.',
      benar: 'Bungkus dengan DELIMITER $$ sebelum CREATE TRIGGER, akhiri badan trigger dengan END$$, lalu kembalikan dengan DELIMITER ; sesudahnya.'
    },
    {
      salah: 'Mencoba mengubah nilai NEW di dalam trigger AFTER.',
      kenapa: 'Pada trigger AFTER, barisnya sudah tersimpan sehingga NEW hanya bisa dibaca. MySQL menolak dengan pesan bahwa NEW tidak bisa diubah pada trigger after. Kekeliruan ini muncul karena BEFORE dan AFTER terlihat cuma soal waktu, padahal keduanya menentukan apakah data masih bisa disentuh.',
      benar: 'Pakai BEFORE kalau tujuanmu memeriksa atau membetulkan data yang masuk. Sisakan AFTER untuk bereaksi, seperti menulis log atau memperbarui tabel lain.'
    },
    {
      salah: 'Mengira view menyimpan data sehingga bisa mempercepat kueri yang berat.',
      kenapa: 'View hanya menyimpan definisi kuerinya, bukan hasilnya. Setiap pemanggilan menjalankan ulang seluruh kueri terhadap tabel asli, jadi JOIN yang lambat tetap sama lambatnya. Harapan yang keliru ini membuat orang membungkus kueri berat dengan view lalu heran kenapa tidak ada perbaikan.',
      benar: 'Pakai view untuk kerapian dan pembatasan akses. Untuk mempercepat, benahi indeksnya, atau simpan hasilnya sendiri ke tabel ringkasan yang diperbarui berkala.'
    },
    {
      salah: 'Mencoba INSERT atau UPDATE ke view yang memuat JOIN atau GROUP BY.',
      kenapa: 'MySQL tidak bisa menentukan tabel asal mana yang harus diubah, apalagi kalau satu baris view berasal dari beberapa baris tabel yang diringkas. Penolakannya berbunyi "Can not insert into join view", yang sering tidak terduga karena view itu tampak persis seperti tabel biasa saat dibaca.',
      benar: 'Ubah data langsung di tabel aslinya. Sadari sejak awal bahwa view yang memuat JOIN, GROUP BY, DISTINCT, atau agregat bersifat baca saja.'
    },
    {
      salah: 'Menaruh terlalu banyak logika penting di dalam trigger.',
      kenapa: 'Trigger bekerja tanpa terlihat di kode aplikasi. Orang yang menjalankan INSERT sederhana bisa memicu rentetan perubahan di beberapa tabel tanpa tahu. Saat data terlihat aneh, trigger adalah tempat terakhir yang diperiksa, sehingga pelacakan kesalahan bisa memakan waktu berjam-jam.',
      benar: 'Batasi trigger untuk hal yang benar-benar harus terjamin di tingkat basis data, seperti jejak audit. Letakkan aturan bisnis yang rumit di aplikasi, di mana ia bisa dibaca, diuji, dan dilacak.'
    }
  ],

  analogi: `**View** adalah jendela di dinding gudang.

Gudangnya memuat segala macam barang. Kamu memasang jendela kecil yang hanya memperlihatkan rak tertentu, lalu memberi nama jendela itu "Rak Barang Laris". Siapa pun bisa melihat lewat jendela itu tanpa perlu tahu isi gudang seluruhnya, dan tanpa bisa menyentuh rak yang tidak terlihat.

Yang penting dipahami: **jendela tidak menyimpan barang.** Kalau ada yang menambah barang ke rak itu, jendela langsung memperlihatkannya. Dan kalau raknya jauh di ujung gudang sehingga melihatnya butuh berjalan lama, memasang jendela tidak membuatnya jadi lebih dekat.

**Trigger** adalah alarm yang dipasang di pintu.

Kamu tidak pernah menekan tombolnya. Ia berbunyi sendiri setiap kali pintu dibuka. Kamu bisa memasangnya **sebelum** pintu terbuka — untuk memeriksa dulu apakah orangnya boleh masuk, atau merapikan bawaannya — atau **sesudah** pintu terbuka, untuk mencatat siapa yang tadi lewat.

Kegunaannya jelas: tidak ada yang bisa lupa. Tetapi bahayanya juga jelas. Kalau suatu hari ada barang yang berpindah sendiri, orang akan menyalahkan petugas gudang berhari-hari sebelum ada yang ingat bahwa dulu pernah dipasang alarm yang ikut memindahkan barang. **Yang bekerja diam-diam juga sulit dicurigai.**`,

  latihan: [
    'Buat view yang menampilkan nama mahasiswa, nama mata kuliah, dan nilainya. Panggil view itu untuk mencari semua yang bernilai A, lalu jelaskan kenapa datanya selalu terkini.',
    'Buat view yang menyembunyikan kolom gaji dari tabel karyawan. Jelaskan bagaimana view ini bisa dipakai bersama GRANT untuk membatasi akses seorang pegawai.',
    'Jelaskan fungsi DELIMITER saat membuat trigger, dan tuliskan apa yang terjadi kalau perintah itu dilewatkan.',
    'Buat trigger BEFORE INSERT yang menolak penyisipan mata kuliah dengan SKS kurang dari satu, memakai SIGNAL. Uji dengan data yang sah dan yang tidak sah.',
    'Buat trigger AFTER UPDATE pada tabel KRS yang mencatat perubahan nilai ke tabel log, lengkap dengan nilai lama dan baru. Jelaskan kenapa OLD dan NEW keduanya tersedia di sini tetapi tidak pada trigger INSERT.'
  ],
  kunci: [
    {
      petunjuk: 'View menyimpan **kuerinya**, bukan hasilnya.',
      bahasa: 'sql',
      kode: `CREATE TABLE mahasiswa (nim CHAR(4) PRIMARY KEY, nama VARCHAR(20));
CREATE TABLE mata_kuliah (kode_mk CHAR(5) PRIMARY KEY, nama_mk VARCHAR(30));
CREATE TABLE krs (nim CHAR(4), kode_mk CHAR(5), nilai CHAR(1), PRIMARY KEY (nim, kode_mk));
INSERT INTO mahasiswa VALUES ('M001','Rina'),('M002','Budi');
INSERT INTO mata_kuliah VALUES ('MK001','Basis Data');
INSERT INTO krs VALUES ('M001','MK001','A'),('M002','MK001','B');
CREATE VIEW v_nilai AS
  SELECT m.nama, mk.nama_mk, k.nilai FROM krs k JOIN mahasiswa m USING (nim) JOIN mata_kuliah mk USING (kode_mk);
SELECT * FROM v_nilai WHERE nilai = 'A';
UPDATE krs SET nilai = 'A' WHERE nim = 'M002';
SELECT * FROM v_nilai WHERE nilai = 'A';`,
      keluaran: `+------+------------+-------+
| nama | nama_mk    | nilai |
+------+------------+-------+
| Rina | Basis Data | A     |
+------+------------+-------+
+------+------------+-------+
| nama | nama_mk    | nilai |
+------+------------+-------+
| Rina | Basis Data | A     |
| Budi | Basis Data | A     |
+------+------------+-------+`,
      catatan: 'Setiap kali dipanggil, kuerinya dijalankan ulang terhadap tabel aslinya. Karena itu nilai Budi yang baru diubah langsung terlihat.'
    },
    {
      petunjuk: 'Beri hak pada view-nya, bukan pada tabelnya.',
      bahasa: 'sql',
      kode: `CREATE TABLE karyawan (nip CHAR(4) PRIMARY KEY, nama VARCHAR(20), jabatan VARCHAR(20), gaji INT);
INSERT INTO karyawan VALUES ('K01','Rina','Kasir',4000000);
CREATE VIEW v_karyawan AS SELECT nip, nama, jabatan FROM karyawan;
SELECT * FROM v_karyawan;`,
      keluaran: `+-----+------+---------+
| nip | nama | jabatan |
+-----+------+---------+
| K01 | Rina | Kasir   |
+-----+------+---------+`,
      catatan: `Lalu jalankan \`GRANT SELECT ON hrd.v_karyawan TO 'staf'@'localhost';\` dan **jangan** beri hak apa pun pada tabel \`karyawan\`. Staf bisa membaca view, karena view berjalan dengan hak pembuatnya, tetapi \`SELECT gaji FROM karyawan\` ditolak.`
    },
    {
      petunjuk: 'Apa tanda yang dipakai klien untuk mengetahui bahwa sebuah perintah selesai?',
      jawab: `Klien \`mysql\` mengirim perintah setiap bertemu \`;\`. Isi trigger memuat banyak \`;\`. \`DELIMITER $$\` memberi tahu **klien**: "anggap selesai kalau bertemu \`$$\`". Setelah trigger dibuat, kembalikan dengan \`DELIMITER ;\`.

Kalau dilewatkan, klien memotong di \`;\` pertama. Server menerima potongan \`CREATE TRIGGER ... BEGIN ...;\` tanpa \`END\`, lalu menjawab error 1064. Sisa barisnya dikirim sebagai perintah lain dan ikut error.

\`DELIMITER\` bukan bagian dari SQL. Lewat PHP atau program lain, ia tidak diperlukan dan malah menimbulkan error.`
    },
    {
      petunjuk: `\`NEW\` adalah baris yang hendak masuk.`,
      bahasa: 'sql',
      kode: `CREATE TABLE mata_kuliah (kode CHAR(5) PRIMARY KEY, nama VARCHAR(30), sks INT);
DELIMITER $$
CREATE TRIGGER cek_sks BEFORE INSERT ON mata_kuliah FOR EACH ROW
BEGIN
  IF NEW.sks < 1 OR NEW.sks IS NULL THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'SKS minimal 1';
  END IF;
END$$
DELIMITER ;
INSERT INTO mata_kuliah VALUES ('MK001', 'Basis Data', 3);
INSERT INTO mata_kuliah VALUES ('MK002', 'Seminar', 0);
INSERT INTO mata_kuliah VALUES ('MK003', 'Kosong', NULL);
SELECT * FROM mata_kuliah;`,
      keluaran: `ERROR 1644 (45000): SKS minimal 1
ERROR 1644 (45000): SKS minimal 1
+-------+------------+------+
| kode  | nama       | sks  |
+-------+------------+------+
| MK001 | Basis Data |    3 |
+-------+------------+------+`,
      catatan: `Pemeriksaan \`IS NULL\` perlu ditulis sendiri, karena \`NULL < 1\` tidak bernilai benar. Trigger ini hanya menjaga \`INSERT\`; tambahkan \`BEFORE UPDATE\` untuk perubahan. Untuk aturan sesederhana ini, \`CHECK (sks >= 1)\` dan \`NOT NULL\` lebih ringkas.`
    },
    {
      petunjuk: `Bandingkan nilai lama dan baru dengan \`<=>\` supaya NULL tidak lolos.`,
      bahasa: 'sql',
      kode: `CREATE TABLE krs (nim CHAR(4), kode_mk CHAR(5), nilai CHAR(1), PRIMARY KEY (nim, kode_mk));
CREATE TABLE log_nilai (id INT AUTO_INCREMENT PRIMARY KEY, nim CHAR(4), kode_mk CHAR(5), lama CHAR(1), baru CHAR(1), waktu DATETIME DEFAULT CURRENT_TIMESTAMP);
DELIMITER $$
CREATE TRIGGER catat_nilai AFTER UPDATE ON krs FOR EACH ROW
BEGIN
  IF NOT (OLD.nilai <=> NEW.nilai) THEN
    INSERT INTO log_nilai (nim, kode_mk, lama, baru) VALUES (NEW.nim, NEW.kode_mk, OLD.nilai, NEW.nilai);
  END IF;
END$$
DELIMITER ;
INSERT INTO krs VALUES ('M001', 'MK001', NULL);
UPDATE krs SET nilai = 'B' WHERE nim = 'M001';
UPDATE krs SET nilai = 'B' WHERE nim = 'M001';
UPDATE krs SET nilai = 'A' WHERE nim = 'M001';
SELECT id, nim, kode_mk, lama, baru FROM log_nilai;`,
      keluaran: `+----+------+---------+------+------+
| id | nim  | kode_mk | lama | baru |
+----+------+---------+------+------+
|  1 | M001 | MK001   | NULL | B    |
|  2 | M001 | MK001   | B    | A    |
+----+------+---------+------+------+`,
      catatan: `\`UPDATE\` punya dua keadaan: baris sebelum (\`OLD\`) dan sesudah (\`NEW\`). Pada \`INSERT\` belum ada baris lama, jadi hanya \`NEW\`. Pada \`DELETE\` tidak ada baris baru, jadi hanya \`OLD\`.`
    }
  ]
});

TOPICS.push({
  id: 'basdat-dcl',
  judul: 'DCL — GRANT & REVOKE',
  kategori: 'basis-data',
  tag: ['DCL', 'GRANT', 'REVOKE', 'hak akses', 'privilege', 'keamanan'],
  ringkas: 'Menentukan siapa boleh melakukan apa — dan kenapa aplikasi tidak boleh memakai root.',

  fungsi: `**Mengatur siapa boleh melakukan apa pada basis data.**

Selama belajar, semua orang memakai akun \`root\` dan semuanya berjalan. Kebiasaan itu berbahaya, dan sulit dihilangkan kalau tidak dilatih sejak awal.

Terpakai di:

- **Aplikasi web** — akun aplikasi seharusnya **tidak boleh** menghapus tabel
- **Kerja kelompok** — tiap anggota punya akun sendiri, sehingga jejaknya terlacak
- **Kerja praktik dan magang** — kamu akan diberi akun terbatas, dan harus tahu kenapa
- **Membatasi kerusakan** — kalau aplikasimu diretas, penyerang hanya mendapat sebesar hak akun itu

Prinsipnya bernama **hak paling kecil**: beri hanya yang benar-benar dibutuhkan.

Bedanya nyata. Kalau aplikasimu memakai akun \`root\` dan ada celah SQL injection, penyerang bisa **menghapus seluruh basis data**. Kalau akunnya hanya boleh \`SELECT\` dan \`INSERT\` pada tiga tabel, kerusakannya terbatas pada itu.`,

  feynman: {
    inti: `Pegawai baru di kantor tidak langsung diberi **kunci induk**. Ia mendapat kunci ruangan yang memang ia butuhkan. Kalau kuncinya hilang, yang terancam hanya satu ruangan, bukan seluruh gedung.

\`GRANT\` memberi kunci, \`REVOKE\` menarik kembali. Akun \`root\` adalah kunci induk. Aplikasi yang memakai \`root\` berarti setiap celah kecil di aplikasi membuka seluruh gedung.`,
    istilah: [
      { awam: 'memberi kunci ruangan', teknis: 'GRANT' },
      { awam: 'menarik kunci', teknis: 'REVOKE' },
      { awam: 'kunci induk', teknis: 'akun root' },
      { awam: 'kunci secukupnya saja', teknis: 'prinsip hak akses minimum (least privilege)' },
      { awam: 'melihat daftar kunci yang dipegang', teknis: 'SHOW GRANTS' }
    ],
    uji: [
      'Kenapa aplikasi web tidak boleh terhubung sebagai root?',
      'Kenapa REVOKE pada tingkat basis data gagal kalau haknya diberikan pada tingkat tabel?',
      'Perintah apa yang membuktikan sebuah hak benar-benar sudah dicabut?'
    ]
  },

  praktik: {
    tujuan: `Aplikasimu berjalan memakai akun terbatas, bukan root, dan kamu sudah membuktikan sendiri bahwa akun itu ditolak saat mencoba hal yang tidak diizinkan.`,
    alat: [
      'MySQL atau PostgreSQL',
      'Akses administrator untuk membuat akun'
    ],
    langkah: [
      { judul: 'Daftar dulu apa yang benar-benar dibutuhkan aplikasimu',
        isi: `Telusuri kodemu dan catat: tabel apa saja yang disentuh, dan operasi apa saja pada masing-masing.

Sebagian besar aplikasi hanya butuh \`SELECT\`, \`INSERT\`, dan \`UPDATE\` pada beberapa tabel. Hampir tidak ada yang butuh \`DROP\` atau \`CREATE\` saat berjalan.

Daftar ini yang menjadi dasar pemberian haknya.` },
      { judul: 'Buat akun khusus aplikasi',
        isi: `- \`CREATE USER 'app_kampus'@'localhost' IDENTIFIED BY 'sandi_kuat_dan_panjang';\`

Satu akun per aplikasi, bukan satu akun dipakai semua. Kalau salah satu bocor, yang lain tidak ikut.

Untuk PostgreSQL: \`CREATE ROLE app_kampus LOGIN PASSWORD '...';\`` },
      { judul: 'Beri hak sesempit mungkin',
        isi: `Jangan \`GRANT ALL\`. Sebutkan satu per satu:

- \`GRANT SELECT, INSERT, UPDATE ON kampus.mahasiswa TO 'app_kampus'@'localhost';\`
- \`GRANT SELECT ON kampus.matakuliah TO 'app_kampus'@'localhost';\`

Perhatikan bahwa mata kuliah hanya boleh dibaca — aplikasi tidak perlu mengubahnya.

Lalu \`FLUSH PRIVILEGES;\` di MySQL.` },
      { judul: 'Buktikan batasannya bekerja',
        isi: `Masuk sebagai akun baru itu, lalu coba hal-hal yang **seharusnya ditolak**:

- \`DROP TABLE mahasiswa;\`
- \`DELETE FROM mahasiswa;\`
- \`SELECT * FROM tabel_lain_yang_tidak_diberi_hak;\`

Ketiganya harus ditolak. Kalau ada yang lolos, hakmu terlalu longgar.

**Langkah ini yang paling sering dilewatkan**, dan tanpanya kamu tidak benar-benar tahu apakah pembatasanmu bekerja.` },
      { judul: 'Ganti kredensial di aplikasimu',
        isi: `Ubah berkas konfigurasi aplikasi dari \`root\` menjadi akun baru, lalu jalankan **seluruh** fiturnya.

Kalau ada yang gagal, itu berarti aplikasimu memakai hak yang belum kamu berikan — dan sekarang kamu tahu persis apa saja yang sebenarnya dipakainya.

Tambahkan haknya satu per satu sesuai kebutuhan, jangan langsung \`GRANT ALL\` begitu ada yang gagal.` },
      { judul: 'Jangan simpan sandi di dalam kode',
        isi: `Taruh di berkas \`.env\` yang **tidak dimasukkan ke Git**, dan tambahkan \`.env\` ke \`.gitignore\`.

Sandi basis data yang ikut terunggah ke repositori publik adalah salah satu kebocoran yang paling sering terjadi — dan pemindai otomatis menemukannya dalam hitungan menit.

Simpan \`.env.contoh\` berisi nama variabelnya saja, tanpa nilainya, supaya orang lain tahu apa yang perlu diisi.` },
      { judul: 'Periksa hak yang sudah diberikan',
        isi: `- MySQL: \`SHOW GRANTS FOR 'app_kampus'@'localhost';\`
- PostgreSQL: \`\\dp\` di psql

Periksa berkala, terutama setelah beberapa bulan pengembangan — hak sering bertambah diam-diam saat orang menambal masalah dengan \`GRANT\` tanpa mencatatnya.

Cabut yang tidak perlu dengan \`REVOKE\`.` }
    ],
    cek: [
      'Akun aplikasimu ditolak saat mencoba DROP TABLE',
      'Seluruh fitur aplikasi tetap berjalan memakai akun terbatas itu',
      'Berkas .env tidak muncul di hasil git status maupun di riwayat commit'
    ]
  },

  konsep: `
**DCL** (*Data Control Language*) mengurus **hak akses**. Hanya ada dua perintah utama, tetapi keduanya menentukan seberapa besar kerusakan yang mungkin terjadi kalau ada yang salah.

- **\`GRANT\`** — memberikan izin.
- **\`REVOKE\`** — mencabut izin yang sudah diberikan.

**Bentuk dasarnya**

\`GRANT hak ON objek TO pengguna;\`

Contoh: \`GRANT SELECT ON mahasiswa TO 'budi'@'localhost';\`

Dibaca: *"beri Budi izin membaca tabel mahasiswa"*. Perhatikan tiga bagiannya — **hak apa**, **pada objek mana**, **untuk siapa**.

**Hak yang sering dipakai**

- **\`SELECT\`** — membaca
- **\`INSERT\`**, **\`UPDATE\`**, **\`DELETE\`** — mengubah isi
- **\`CREATE\`**, **\`DROP\`**, **\`ALTER\`** — mengubah struktur
- **\`ALL PRIVILEGES\`** — semuanya

**Cakupan objeknya bertingkat**

- \`*.*\` — seluruh server
- \`toko.*\` — seluruh tabel di basis data \`toko\`
- \`toko.produk\` — satu tabel saja
- \`toko.produk(nama, harga)\` — bahkan bisa sampai tingkat kolom

**Pengguna ditulis dua bagian**

\`'budi'@'localhost'\` berarti pengguna \`budi\` yang **menyambung dari komputer ini saja**. \`'budi'@'%'\` berarti dari mana saja. Ini sering mengejutkan: \`'budi'@'localhost'\` dan \`'budi'@'%'\` adalah **dua pengguna berbeda** dengan hak masing-masing.

**Prinsip hak paling sedikit**

Aturan pokok keamanan basis data: **berikan hak sesedikit mungkin, secukupnya untuk bekerja.**

Aplikasi web yang hanya menampilkan katalog cukup diberi \`SELECT\`. Kalau suatu hari ada celah SQL injection, penyerang paling jauh hanya bisa membaca — tidak bisa menghapus tabel. Kalau aplikasi itu memakai \`root\`, satu celah kecil berarti seluruh basis data bisa lenyap.

Inilah sebabnya **aplikasi tidak boleh memakai \`root\`**, sekalipun terasa lebih praktis saat mengembangkan.

**\`FLUSH PRIVILEGES\`**

Perintah ini memaksa MySQL membaca ulang tabel hak akses. Ia **hanya perlu** kalau kamu mengubah tabel \`mysql.user\` secara langsung dengan \`UPDATE\`. Setelah \`GRANT\` atau \`REVOKE\` biasa, perubahannya sudah langsung berlaku — kebiasaan menuliskannya setiap kali sebenarnya berlebihan, meski tidak berbahaya.
`,

  logicSyntax: [
    {
      bahasa: 'sql',
      kode: '-- Buat penggunanya lebih dulu\nCREATE USER \'budi\'@\'localhost\' IDENTIFIED BY \'sandi_kuat_di_sini\';\n\n-- Beri hak secukupnya\nGRANT SELECT ON toko.produk TO \'budi\'@\'localhost\';\nGRANT SELECT, INSERT, UPDATE ON toko.pesanan TO \'budi\'@\'localhost\';\n\n-- Periksa hasilnya\nSHOW GRANTS FOR \'budi\'@\'localhost\';',
      penjelasan: `
Perhatikan urutannya: **pengguna dibuat dulu, baru diberi hak.** Pada MySQL versi lama, \`GRANT\` bisa sekaligus membuat pengguna baru, tetapi kebiasaan itu sudah dihapus sejak MySQL 8.0 karena rawan — salah ketik nama pengguna diam-diam membuat akun baru alih-alih memberi error.

**\`IDENTIFIED BY\`** menetapkan sandi. Sandinya disimpan sebagai *hash*, bukan teks asli, sehingga administrator pun tidak bisa membacanya kembali.

Sekarang bagian yang sering disalahpahami: **\`'budi'@'localhost'\`**.

Bagian setelah \`@\` disebut **host**, dan ia bagian dari identitas pengguna — bukan keterangan tambahan. Akibatnya:

- \`'budi'@'localhost'\` hanya bisa masuk dari komputer server itu sendiri.
- \`'budi'@'%'\` bisa masuk dari alamat mana pun.
- Keduanya adalah **dua akun terpisah**. Memberi hak pada yang satu tidak memengaruhi yang lain.

Ini penyebab kebingungan klasik: kamu memberi hak pada \`'budi'@'localhost'\`, lalu Budi mencoba menyambung dari laptopnya dan ditolak *"Access denied"*. Bukan sandinya yang salah — akun yang dipakainya memang berbeda.

Perhatikan juga hak yang diberikan **berbeda per tabel**: hanya membaca pada \`produk\`, tetapi boleh menulis pada \`pesanan\`. Inilah wujud nyata prinsip hak paling sedikit — Budi bisa menerima pesanan, tetapi tidak bisa mengubah daftar harga.

**\`SHOW GRANTS\`** layak dijalankan setelah setiap perubahan, karena ia menampilkan keadaan sesungguhnya, bukan yang kamu kira sudah kamu berikan.
`
    },
    {
      bahasa: 'sql',
      kode: '-- Mencabut sebagian\nREVOKE INSERT, UPDATE ON toko.pesanan FROM \'budi\'@\'localhost\';\n\n-- Mencabut semuanya\nREVOKE ALL PRIVILEGES ON toko.* FROM \'budi\'@\'localhost\';\n\n-- Menghapus penggunanya sekalian\nDROP USER \'budi\'@\'localhost\';',
      penjelasan: `
\`REVOKE\` adalah kebalikan \`GRANT\`, dan bentuknya sengaja dibuat mirip — bedanya cuma \`TO\` menjadi **\`FROM\`**.

Yang perlu diperhatikan: **\`REVOKE\` harus mencocokkan tingkat pemberiannya.** Kalau hak diberikan pada tingkat basis data dengan \`GRANT SELECT ON toko.*\`, mencabutnya dengan \`REVOKE SELECT ON toko.produk\` **tidak akan berhasil**. MySQL menolak dengan *"There is no such grant defined for user"*, karena pada tingkat tabel memang tidak pernah ada pemberian.

Karena itu **\`SHOW GRANTS\` sebaiknya dijalankan sebelum mencabut**, untuk melihat pada tingkat mana haknya sebenarnya diberikan.

Perbedaan penting antara **\`REVOKE ALL\`** dan **\`DROP USER\`**:

- \`REVOKE ALL\` mencabut semua hak, tetapi **akunnya masih ada** dan **masih bisa masuk** — hanya saja tidak bisa melihat apa-apa. Ini berguna untuk menonaktifkan sementara.
- \`DROP USER\` menghapus akunnya sama sekali.

Satu hal yang sering mengejutkan: **mencabut hak tidak memutus sesi yang sedang berjalan.** Kalau Budi sedang tersambung saat haknya dicabut, sebagian hak baru berlaku setelah ia menyambung ulang. Untuk memutusnya segera, gunakan \`KILL\` pada koneksinya.

Terakhir, hati-hati dengan \`WITH GRANT OPTION\` pada \`GRANT\`. Imbuhan itu memberi seseorang izin untuk **membagikan haknya kepada orang lain**, dan hak yang sudah terlanjur disebarkan tidak ikut tercabut otomatis saat kamu mencabut haknya.
`
    }
  ],

  kode: {
    sql: String.raw`-- ============================================
-- DCL: mengatur siapa boleh apa
-- ============================================

-- ---------- Membuat pengguna ----------
CREATE USER 'app_baca'@'localhost'  IDENTIFIED BY 'sandi_kuat_1';
CREATE USER 'app_tulis'@'localhost' IDENTIFIED BY 'sandi_kuat_2';
CREATE USER 'admin_toko'@'%'        IDENTIFIED BY 'sandi_kuat_3';

-- ---------- Hak paling sedikit, sesuai tugasnya ----------

-- Akun untuk halaman katalog: cuma boleh membaca
GRANT SELECT ON toko.produk TO 'app_baca'@'localhost';

-- Akun untuk pemrosesan pesanan: boleh menulis pesanan,
-- tapi tetap hanya membaca produk
GRANT SELECT                 ON toko.produk  TO 'app_tulis'@'localhost';
GRANT SELECT, INSERT, UPDATE ON toko.pesanan TO 'app_tulis'@'localhost';

-- Akun pengelola: seluruh basis data toko, tapi bukan server
GRANT ALL PRIVILEGES ON toko.* TO 'admin_toko'@'%';

-- ---------- Hak sampai tingkat kolom ----------
GRANT SELECT (nip, nama, jabatan) ON hrd.karyawan TO 'app_baca'@'localhost';
-- kolom gaji tidak ikut terbaca

-- ---------- Memeriksa ----------
SHOW GRANTS FOR 'app_tulis'@'localhost';
SELECT user, host FROM mysql.user;

-- ---------- Mencabut ----------
REVOKE INSERT, UPDATE ON toko.pesanan FROM 'app_tulis'@'localhost';
REVOKE ALL PRIVILEGES ON toko.* FROM 'admin_toko'@'%';

-- ---------- Menghapus pengguna ----------
DROP USER IF EXISTS 'admin_toko'@'%';

-- ---------- Hanya perlu setelah mengubah mysql.user langsung ----------
FLUSH PRIVILEGES;`,

    python: String.raw`# Kenapa hak paling sedikit itu penting:
# contoh celah SQL injection yang klasik

import mysql.connector

# ---------- SALAH: menyambung sebagai root ----------
db = mysql.connector.connect(
    host="localhost", user="root", password="", database="toko"
)

# ---------- SALAH: menyambung string mentah ke kueri ----------
def cari_produk_rawan(nama):
    cur = db.cursor()
    cur.execute("SELECT * FROM produk WHERE nama = '" + nama + "'")
    return cur.fetchall()

# Kalau nama berisi:  ' OR '1'='1
# kuerinya jadi:      SELECT * FROM produk WHERE nama = '' OR '1'='1'
# -> seluruh isi tabel terbaca
#
# Kalau nama berisi:  '; DROP TABLE produk; --
# dan akunnya root    -> tabelnya benar-benar hilang
# dan akunnya SELECT saja -> serangan gagal, izin ditolak

# ---------- BENAR: akun terbatas + kueri berparameter ----------
db_aman = mysql.connector.connect(
    host="localhost", user="app_baca", password="sandi_kuat_1", database="toko"
)

def cari_produk(nama):
    cur = db_aman.cursor()
    cur.execute("SELECT * FROM produk WHERE nama = %s", (nama,))
    return cur.fetchall()

# Dua lapis pertahanan yang saling melengkapi:
# 1. Kueri berparameter -> nilainya tidak pernah dibaca sebagai perintah
# 2. Hak paling sedikit  -> kalaupun lapis pertama jebol, kerusakan terbatas`
  },

  output: `MariaDB [(none)]> GRANT SELECT ON toko.produk TO 'app_baca'@'localhost';
Query OK, 0 rows affected (0.008 sec)

MariaDB [(none)]> SHOW GRANTS FOR 'app_tulis'@'localhost';
+--------------------------------------------------------------------------+
| Grants for app_tulis@localhost                                           |
+--------------------------------------------------------------------------+
| GRANT USAGE ON *.* TO 'app_tulis'@'localhost' IDENTIFIED BY PASSWORD ...  |
| GRANT SELECT ON 'toko'.'produk' TO 'app_tulis'@'localhost'               |
| GRANT SELECT, INSERT, UPDATE ON 'toko'.'pesanan' TO 'app_tulis'@'local...' |
+--------------------------------------------------------------------------+
3 rows in set (0.000 sec)

-- Saat app_baca mencoba menghapus:
MariaDB [toko]> DELETE FROM produk WHERE prod_id = 'TNT2';
ERROR 1142 (42000): DELETE command denied to user 'app_baca'@'localhost'
for table 'produk'

-- Mencabut pada tingkat yang salah:
MariaDB [(none)]> REVOKE SELECT ON toko.produk FROM 'admin_toko'@'%';
ERROR 1147 (42000): There is no such grant defined for user 'admin_toko'
on host '%' on table 'produk'`,

  proyek: [
    {
      nama: 'Boleh menulis, tidak boleh membaca (Praktikum Basis Data, pertemuan 9)',
      isi: `Aku membuat pengguna baru dan hanya memberinya hak \`INSERT\` pada **satu** tabel pelanggan. Setelah masuk sebagai pengguna itu, hasilnya persis seperti kunci satu ruangan:

- \`show tables\` hanya menampilkan satu tabel, padahal basis datanya punya enam
- \`select\` ditolak: \`SELECT command denied\`
- \`insert\` berhasil

Susunan ini berguna sungguhan, misalnya untuk formulir pendaftaran: aplikasinya bisa menambah pendaftar, tetapi tidak bisa membocorkan daftar pendaftar.

Mencabutnya ternyata lebih sulit. Aku mencoba \`REVOKE ... ON orderentry.*\` dan mendapat \`There is no such grant defined\`. Hak itu diberikan pada tingkat **tabel**, jadi harus dicabut pada tingkat yang sama: \`REVOKE INSERT ON orderentry.customers\`. Akhirnya sebuah perintah pada tingkat global dijawab \`Query OK\`, dan aku berhenti di sana.

Yang belum kulakukan adalah memastikannya dengan \`SHOW GRANTS FOR\` pengguna itu. "Query OK" berarti perintahnya diterima, bukan berarti kuncinya pasti sudah kembali.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai akun root untuk aplikasi karena lebih praktis saat mengembangkan.',
      kenapa: 'Satu celah SQL injection berubah dari sekadar kebocoran data menjadi kehilangan seluruh basis data, karena root boleh menjalankan DROP dan DELETE apa pun. Akun sementara ini juga hampir selalu ikut terbawa saat aplikasi naik ke server sungguhan, sebab tidak ada yang mengingatkan untuk menggantinya.',
      benar: 'Buat akun khusus dengan hak sesuai tugasnya sejak awal pengembangan. Halaman yang hanya menampilkan data cukup diberi SELECT.'
    },
    {
      salah: 'Menyangka \'budi\'@\'localhost\' dan \'budi\'@\'%\' adalah pengguna yang sama.',
      kenapa: 'Host adalah bagian dari identitas pengguna, sehingga keduanya dua akun terpisah dengan hak masing-masing. Gejalanya membingungkan: hak sudah diberikan, sandi sudah benar, tetapi Budi tetap ditolak saat menyambung dari komputer lain karena akun yang dipakainya memang berbeda.',
      benar: 'Periksa dengan SELECT user, host FROM mysql.user; untuk melihat akun mana saja yang benar-benar ada, lalu berikan hak pada kombinasi yang tepat.'
    },
    {
      salah: 'Mencabut hak pada tingkat yang berbeda dari saat memberikannya.',
      kenapa: 'Hak yang diberikan pada tingkat basis data dengan toko.* tidak bisa dicabut sebagian pada tingkat tabel. MySQL menolak dengan "There is no such grant defined for user", yang terasa aneh karena pengguna itu jelas-jelas bisa mengakses tabel tersebut.',
      benar: 'Jalankan SHOW GRANTS lebih dulu untuk melihat tingkat pemberiannya, lalu cabut pada tingkat yang sama persis.'
    },
    {
      salah: 'Memberi WITH GRANT OPTION tanpa memikirkan akibatnya.',
      kenapa: 'Penerima jadi bisa membagikan haknya kepada orang lain. Hak yang sudah disebarkan itu tidak ikut tercabut otomatis saat kamu mencabut hak si penerima, sehingga akses bisa terus hidup lewat akun yang tidak pernah kamu buat dan tidak kamu ketahui.',
      benar: 'Jangan berikan WITH GRANT OPTION kecuali orang itu memang bertugas mengelola pengguna. Periksa berkala dengan SHOW GRANTS untuk seluruh akun.'
    },
    {
      salah: 'Mengira REVOKE langsung memutus pengguna yang sedang tersambung.',
      kenapa: 'Sesi yang sudah berjalan tidak otomatis kehilangan seluruh haknya; sebagian perubahan baru berlaku setelah pengguna menyambung ulang. Dalam penanganan insiden, jeda ini berarti akun yang sudah dicabut haknya masih bisa bekerja beberapa waktu.',
      benar: 'Setelah REVOKE, periksa SHOW PROCESSLIST dan putuskan koneksinya dengan KILL kalau memang mendesak.'
    }
  ],

  analogi: `Bayangkan kunci-kunci di sebuah kantor.

**\`GRANT\`** adalah memberi seseorang kunci. **\`REVOKE\`** adalah memintanya kembali.

Yang menarik, kuncinya bertingkat: ada kunci **gedung** (\`*.*\`), kunci **satu lantai** (\`toko.*\`), kunci **satu ruangan** (\`toko.produk\`), bahkan kunci **satu laci** di dalam ruangan (\`toko.produk(nama, harga)\`).

**Prinsip hak paling sedikit** artinya: petugas kebersihan diberi kunci ruangan yang harus dibersihkan, **bukan** kunci induk gedung. Bukan karena dia dicurigai, melainkan karena kalau kuncinya hilang, yang bisa dibuka orang lain terbatas.

Di situlah letak kesalahan memakai \`root\` untuk aplikasi. Itu sama dengan menitipkan **kunci induk** ke resepsionis yang tugasnya cuma membaca daftar tamu. Selama tidak ada yang jahat, tidak ada masalah. Tetapi kalau ada yang berhasil menipunya — dan SQL injection adalah bentuk penipuan itu — yang hilang bukan cuma daftar tamu, melainkan seluruh isi gedung.

Bagian **\`@'localhost'\`** adalah keterangan **dari pintu mana** kunci itu berlaku. Kunci Budi yang hanya berfungsi di pintu belakang berbeda benda dengan kunci Budi yang berfungsi di semua pintu — sekalipun sama-sama bertuliskan "Budi". Itu sebabnya memberi hak pada satu kunci tidak membuat kunci yang lain ikut bisa.`,

  latihan: [
    'Buat pengguna baru bernama app_baca yang hanya bisa membaca tabel produk pada basis data toko. Uji dengan mencoba DELETE dan catat pesan penolakannya.',
    'Jelaskan perbedaan GRANT SELECT ON toko.* dan GRANT SELECT ON toko.produk, lalu jelaskan kenapa REVOKE pada tingkat yang salah akan gagal.',
    'Tuliskan perintah untuk memberi seorang staf hak membaca kolom nip, nama, dan jabatan saja dari tabel karyawan, tanpa bisa melihat kolom gaji.',
    'Sebuah aplikasi web punya celah SQL injection. Jelaskan perbedaan kerusakan yang mungkin terjadi kalau aplikasi itu memakai akun root dibandingkan akun dengan hak SELECT saja.',
    'Jelaskan perbedaan REVOKE ALL PRIVILEGES dan DROP USER. Dalam keadaan apa kamu memilih yang pertama?'
  ],
  kunci: [
    {
      petunjuk: 'Hak minimal: satu akun, satu perintah, satu tabel.',
      bahasa: 'sql',
      kode: `CREATE TABLE produk (id INT PRIMARY KEY, nama VARCHAR(20));
CREATE USER 'app_baca'@'localhost' IDENTIFIED BY 'ganti-dengan-sandi-sendiri';
GRANT SELECT ON produk TO 'app_baca'@'localhost';
SHOW GRANTS FOR 'app_baca'@'localhost';
DROP USER 'app_baca'@'localhost';`,
      keluaran: `+--------------------------------------------------------------+
| Grants for app_baca@localhost                                |
+--------------------------------------------------------------+
| GRANT USAGE ON *.* TO \`app_baca\`@\`localhost\`                 |
| GRANT SELECT ON \`latihan\`.\`produk\` TO \`app_baca\`@\`localhost\` |
+--------------------------------------------------------------+`,
      catatan: `Masuk sebagai akun itu (\`mysql -u app_baca -p toko\`), lalu coba \`DELETE FROM produk;\`. Jawabannya:

\`ERROR 1142 (42000): DELETE command denied to user 'app_baca'@'localhost' for table 'produk'\`

\`USAGE\` di daftar haknya berarti "boleh masuk, tanpa hak apa pun".`
    },
    {
      petunjuk: `\`*\` mencakup tabel yang belum dibuat.`,
      jawab: `\`toko.*\` memberi hak membaca **semua** tabel di basis data toko, termasuk yang baru dibuat bulan depan. \`toko.produk\` hanya satu tabel itu.

MySQL menyimpan hak di tingkat tempat ia diberikan. Kalau diberikan pada \`toko.*\`, tidak ada catatan khusus untuk \`toko.produk\`, sehingga \`REVOKE SELECT ON toko.produk\` gagal dengan error 1147 (*There is no such grant defined*). Cabut di tingkat yang sama: \`REVOKE SELECT ON toko.*\`. Kalau ingin "semua kecuali satu", beri hak per tabel sejak awal.`
    },
    {
      petunjuk: 'Nama kolom ditulis dalam kurung setelah nama haknya.',
      bahasa: 'sql',
      kode: `CREATE TABLE karyawan (nip CHAR(4) PRIMARY KEY, nama VARCHAR(20), jabatan VARCHAR(20), gaji INT);
CREATE USER 'staf'@'localhost' IDENTIFIED BY 'ganti-dengan-sandi-sendiri';
GRANT SELECT (nip, nama, jabatan) ON karyawan TO 'staf'@'localhost';
SHOW GRANTS FOR 'staf'@'localhost';
DROP USER 'staf'@'localhost';`,
      keluaran: `+---------------------------------------------------------------------------------------+
| Grants for staf@localhost                                                             |
+---------------------------------------------------------------------------------------+
| GRANT USAGE ON *.* TO \`staf\`@\`localhost\`                                              |
| GRANT SELECT (\`jabatan\`, \`nama\`, \`nip\`) ON \`latihan\`.\`karyawan\` TO \`staf\`@\`localhost\` |
+---------------------------------------------------------------------------------------+`,
      catatan: `Akibat yang sering mengejutkan: \`SELECT * FROM karyawan\` ikut ditolak, karena \`*\` mencakup \`gaji\`. Staf harus menyebut kolomnya satu per satu.`
    },
    {
      petunjuk: 'Perintah yang disusupkan berjalan dengan hak akun aplikasinya.',
      jawab: `Dengan akun **root**, penyerang bisa membaca semua basis data di server itu, mengubah nilai, menghapus tabel, dan membuat akun baru untuk kembali lagi. Di pengaturan yang longgar, ia bahkan bisa membaca dan menulis berkas di server.

Dengan akun **SELECT saja** pada tabel yang diperlukan, data di tabel itu tetap bisa bocor, tetapi tidak ada yang bisa diubah atau dihapus, dan tabel lain tetap aman.

Jadi hak minimal **memperkecil kerusakan**, bukan menutup celahnya. Yang menutup celah adalah *prepared statement*.`
    },
    {
      petunjuk: 'Yang satu mengosongkan kantong, yang lain menghapus orangnya.',
      jawab: `\`REVOKE ALL PRIVILEGES\` mencabut haknya, tetapi akunnya tetap ada dan masih bisa masuk. \`DROP USER\` menghapus akun beserta semua haknya.

Pilih yang pertama kalau akunnya masih akan dipakai:

- pegawai pindah bagian dan akan diberi hak yang berbeda
- akses dibekukan sementara selama pemeriksaan (tambahkan \`ALTER USER ... ACCOUNT LOCK\` supaya tidak bisa masuk)
- akun itu tercatat sebagai pembuat view atau procedure, yang bisa rusak kalau akunnya hilang`
    }
  ]
});

TOPICS.push({
  id: 'basdat-subquery',
  judul: 'Subquery, UNION & CTE',
  kategori: 'basis-data',
  tag: [
    'subquery',
    'UNION',
    'CTE',
    'WITH',
    'EXISTS',
    'IN',
    'kueri bersarang'
  ],
  ringkas: 'Memakai hasil satu kueri sebagai bahan kueri lain, dan menumpuk dua hasil menjadi satu.',
  fungsi: `**Menjawab pertanyaan yang butuh dua langkah berpikir, dalam satu perintah.**

"Produk mana yang harganya di atas rata-rata?" tidak bisa dijawab sekali jalan. Rata-ratanya harus diketahui dulu. Subquery menghitung rata-rata itu, lalu kueri luar memakainya.

Terpakai di:

- **Laporan** — pelanggan yang belum pernah belanja, produk di atas rata-rata, penjualan tertinggi per kategori
- **Penggabungan riwayat** — transaksi masuk dan keluar ditampilkan dalam satu daftar memakai \`UNION ALL\`
- **Laporan bertahap** — CTE (\`WITH\`) memberi nama pada tiap langkah supaya kuerinya terbaca
- **Audit data** — mencari baris yang menunjuk ke data yang sudah tidak ada`,
  feynman: {
    inti: `Kamu bertanya ke kasir: "Barang apa yang lebih mahal dari rata-rata?" Kasir tidak bisa langsung menjawab. Dia **menghitung rata-ratanya dulu di kertas kecil**, baru membandingkan barang satu per satu.

Kertas kecil itu **subquery**: pertanyaan kecil yang dijawab lebih dulu supaya pertanyaan besar bisa dijawab.

**UNION** berbeda. Itu seperti menumpuk dua daftar hadir menjadi satu lembar: baris ditambah **ke bawah**. JOIN menambah **ke samping**.`,
    istilah: [
      {
        awam: 'kertas hitungan kecil',
        teknis: 'subquery'
      },
      {
        awam: 'hitungan yang harus diulang untuk tiap barang',
        teknis: 'subquery berkorelasi'
      },
      {
        awam: 'menumpuk dua daftar ke bawah',
        teknis: 'UNION'
      },
      {
        awam: 'kertas hitungan yang diberi judul',
        teknis: 'CTE (WITH)'
      },
      {
        awam: '"ada atau tidak?" tanpa peduli isinya',
        teknis: 'EXISTS'
      }
    ],
    uji: [
      'Kapan subquery dihitung sekali, dan kapan dihitung ulang untuk tiap baris?',
      'Apa beda UNION dan UNION ALL, dan mana yang lebih ringan?',
      'Kenapa satu nilai NULL bisa membuat NOT IN tidak mengembalikan apa-apa?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa memecah pertanyaan dua langkah menjadi subquery, menulis ulang memakai CTE, dan mengenali jebakan NOT IN.',
    alat: [
      'MySQL atau MariaDB (XAMPP atau Laragon)',
      'Skrip di bagian Contoh Kode'
    ],
    langkah: [
      {
        judul: 'Siapkan data kecil yang bisa dihitung di kepala',
        isi: 'Buat tabel pelanggan, produk, dan pesanan dengan lima sampai tujuh baris saja. Data kecil penting: kamu harus bisa memeriksa jawaban kueri dengan mata.'
      },
      {
        judul: 'Jalankan subquery-nya sendirian dulu',
        isi: 'Tulis `SELECT AVG(harga) FROM produk;` dan catat angkanya. **Selalu uji bagian dalam lebih dulu.** Kalau bagian dalamnya salah, bagian luar pasti ikut salah.'
      },
      {
        judul: 'Bungkus menjadi satu perintah',
        isi: 'Masukkan kueri tadi ke dalam kurung: `WHERE harga > (SELECT AVG(harga) FROM produk)`. Hasilnya harus sama dengan kalau angkanya kamu ketik manual.'
      },
      {
        judul: 'Tulis ulang memakai CTE',
        isi: 'Pindahkan subquery ke atas dengan `WITH rata AS (...)`. Bandingkan mana yang lebih enak dibaca setelah satu minggu tidak dibuka.'
      },
      {
        judul: 'Pancing jebakan NULL',
        isi: 'Tambahkan satu pesanan dengan `pelanggan_id` NULL, lalu jalankan `NOT IN`. Hasilnya kosong. Ganti dengan `NOT EXISTS`, dan jawabannya kembali benar.'
      }
    ],
    cek: [
      'Kamu bisa menjelaskan hasil subquery tanpa melihat kueri luarnya',
      'NOT IN dan NOT EXISTS sudah kamu lihat berbeda hasil pada data yang sama',
      'Kamu bisa memilih antara UNION dan UNION ALL beserta alasannya'
    ]
  },
  judulLogicSyntax: 'Bedah Kueri — kenapa ditulis begitu',
  konsep: `**Tiga tempat meletakkan subquery**

| Tempat | Contoh | Hasil yang diharapkan |
|---|---|---|
| Di \`WHERE\` | \`harga > (SELECT AVG(harga) ...)\` | satu nilai, atau satu kolom untuk \`IN\` |
| Di \`FROM\` | \`FROM (SELECT ...) AS t\` | sebuah tabel sementara, **wajib diberi nama** |
| Di \`SELECT\` | \`(SELECT COUNT(*) ...) AS jumlah\` | tepat satu nilai per baris |

Kalau subquery setelah tanda \`=\` atau \`>\` menghasilkan lebih dari satu baris, basis data menolak dengan galat *Subquery returns more than 1 row*.

**Biasa dan berkorelasi**

- **Subquery biasa** tidak menyebut tabel luar. Cukup dihitung sekali.
- **Subquery berkorelasi** menyebut kolom tabel luar, misalnya \`WHERE p2.kategori = p.kategori\`. Secara logika ia dihitung ulang untuk tiap baris luar, jadi bisa lambat pada tabel besar.

**IN, EXISTS, dan NULL**

- \`IN\` bertanya "apakah nilaiku ada di daftar ini?"
- \`EXISTS\` bertanya "apakah ada minimal satu baris?" Pencariannya boleh berhenti begitu ketemu.
- \`NOT IN\` berbahaya kalau daftarnya memuat **NULL**. Perbandingan dengan NULL hasilnya "tidak tahu", bukan "salah". Akibatnya tidak ada baris yang lolos.

**UNION**

- Jumlah kolom kedua kueri harus sama, dan tipenya cocok.
- \`UNION\` **membuang baris kembar**, jadi ada kerja tambahan.
- \`UNION ALL\` menumpuk apa adanya. Pakai ini kalau kamu tahu tidak ada kembaran, atau kembarannya memang harus dihitung.
- \`ORDER BY\` ditulis sekali di paling akhir dan berlaku untuk hasil gabungan.

**CTE (WITH)**

CTE adalah subquery yang diberi nama di depan. Hasilnya sama, tetapi dibaca dari atas ke bawah seperti langkah resep. CTE juga bisa **rekursif**, misalnya untuk menelusuri atasan dari atasan. MySQL mendukungnya mulai versi 8.0.`,
  logicSyntax: [
    {
      bahasa: 'sql',
      kode: `-- Produk termahal di TIAP kategori
SELECT p.kategori, p.nama, p.harga
FROM   produk p
WHERE  p.harga = (SELECT MAX(p2.harga)
                  FROM   produk p2
                  WHERE  p2.kategori = p.kategori);`,
      penjelasan: `Perhatikan \`p2.kategori = p.kategori\`. Di situlah subquery melihat ke luar, sehingga ia **berkorelasi**.

Bacanya begini: ambil satu produk, lalu tanya "berapa harga tertinggi di kategorimu?" Kalau harganya sendiri sama dengan jawaban itu, produk tersebut lolos.

Kenapa tidak cukup \`GROUP BY kategori\` dengan \`MAX(harga)\`? Karena itu hanya memberi **harganya**, bukan **nama produknya**. Menambahkan \`nama\` ke SELECT tanpa mengelompokkannya akan ditolak MySQL pada mode bawaannya.

Kalau dua produk sama-sama termahal, keduanya muncul. Biasanya itu memang yang diinginkan.`
    },
    {
      bahasa: 'sql',
      kode: `-- Jebakan: hasilnya KOSONG kalau ada pelanggan_id yang NULL
SELECT nama FROM pelanggan
WHERE  id NOT IN (SELECT pelanggan_id FROM pesanan);

-- Aman
SELECT nama FROM pelanggan c
WHERE  NOT EXISTS (SELECT 1 FROM pesanan o
                   WHERE  o.pelanggan_id = c.id);`,
      penjelasan: `\`id NOT IN (1, 2, NULL)\` sebenarnya berarti \`id <> 1 AND id <> 2 AND id <> NULL\`.

Bagian terakhir tidak pernah bernilai benar. Membandingkan apa pun dengan NULL menghasilkan **UNKNOWN**, dan \`benar AND tidak tahu\` tetap "tidak tahu". Jadi tidak ada satu baris pun yang lolos, **tanpa pesan galat**.

\`NOT EXISTS\` tidak kena masalah ini karena ia hanya menghitung ada atau tidaknya baris yang cocok. Baris dengan NULL tidak cocok dengan siapa pun, jadi diabaikan.

\`SELECT 1\` di dalam EXISTS hanya kebiasaan. Isi kolomnya tidak pernah dibaca.`
    }
  ],
  kode: {
    sql: `CREATE TABLE pelanggan (id INT PRIMARY KEY, nama VARCHAR(20));
CREATE TABLE produk (id INT PRIMARY KEY, nama VARCHAR(20), kategori VARCHAR(20), harga INT);
CREATE TABLE pesanan (id INT PRIMARY KEY, pelanggan_id INT, produk_id INT, jumlah INT);

INSERT INTO pelanggan VALUES (1,'Rina'),(2,'Budi'),(3,'Sari'),(4,'Tono');
INSERT INTO produk VALUES
  (1,'Buku tulis','Alat tulis',5000), (2,'Pulpen gel','Alat tulis',8000),
  (3,'Kopi susu','Minuman',18000),    (4,'Teh manis','Minuman',6000);
INSERT INTO pesanan VALUES (1,1,3,2),(2,1,1,5),(3,2,4,1),(4,NULL,2,3);

-- 1) Di atas rata-rata (rata-ratanya 9250)
SELECT nama, harga FROM produk
WHERE  harga > (SELECT AVG(harga) FROM produk);

-- 2) Termahal di tiap kategori (subquery berkorelasi)
SELECT p.kategori, p.nama, p.harga FROM produk p
WHERE  p.harga = (SELECT MAX(p2.harga) FROM produk p2
                  WHERE  p2.kategori = p.kategori);

-- 3) Pelanggan yang belum pernah belanja: NOT IN terjebak NULL
SELECT COUNT(*) AS not_in FROM pelanggan
WHERE  id NOT IN (SELECT pelanggan_id FROM pesanan);

SELECT nama AS not_exists FROM pelanggan c
WHERE  NOT EXISTS (SELECT 1 FROM pesanan o WHERE o.pelanggan_id = c.id);

-- 4) UNION membuang kembaran, UNION ALL tidak
SELECT COUNT(*) AS dengan_union FROM
  (SELECT kategori FROM produk UNION SELECT kategori FROM produk) AS a;
SELECT COUNT(*) AS dengan_union_all FROM
  (SELECT kategori FROM produk UNION ALL SELECT kategori FROM produk) AS b;

-- 5) CTE: dua langkah yang diberi nama
WITH belanja AS (
  SELECT o.pelanggan_id, SUM(o.jumlah * p.harga) AS total
  FROM   pesanan o JOIN produk p ON p.id = o.produk_id
  GROUP  BY o.pelanggan_id
)
SELECT c.nama, COALESCE(b.total, 0) AS total
FROM   pelanggan c LEFT JOIN belanja b ON b.pelanggan_id = c.id
ORDER  BY total DESC, c.nama;`
  },
  output: `+-----------+-------+
| nama      | harga |
+-----------+-------+
| Kopi susu | 18000 |
+-----------+-------+
+------------+------------+-------+
| kategori   | nama       | harga |
+------------+------------+-------+
| Alat tulis | Pulpen gel |  8000 |
| Minuman    | Kopi susu  | 18000 |
+------------+------------+-------+
+--------+
| not_in |
+--------+
|      0 |
+--------+
+------------+
| not_exists |
+------------+
| Sari       |
| Tono       |
+------------+
+--------------+
| dengan_union |
+--------------+
|            2 |
+--------------+
+------------------+
| dengan_union_all |
+------------------+
|                8 |
+------------------+
+------+-------+
| nama | total |
+------+-------+
| Rina | 61000 |
| Budi |  6000 |
| Sari |     0 |
| Tono |     0 |
+------+-------+`,
  proyek: [
    {
      nama: 'Rata-rata yang tertipu tipe data (Responsi 1 Basis Data)',
      isi: `Di responsi, kolom \`harga\` dan \`stok\` kubuat sebagai \`VARCHAR(50)\`. Aku menyusun ulang tabelnya di MySQL 8.4 untuk catatan ini, lalu bertanya: stok mana yang di atas rata-rata?

\`stok > (SELECT AVG(stok) FROM company)\` ternyata tetap benar, karena AVG menghasilkan angka sehingga teksnya ikut diubah menjadi angka. Tetapi \`stok = (SELECT MAX(stok) ...)\` **salah**. Dari stok 65, 23, 7, 127, dan 16, \`MAX\` menjawab **7**, karena teks dibandingkan huruf demi huruf dan "7" lebih besar dari "1".

Pelajarannya: subquery hanya sebaik tipe kolomnya. Jalankan bagian dalamnya sendirian, dan jawaban aneh seperti ini langsung kelihatan.`
    },
    {
      nama: 'Mencari pesanan yatim (Praktikum Basis Data, pertemuan 8)',
      isi: 'Di praktikum, tabel `orderitems`-ku punya 11 baris, tetapi setelah JOIN hanya tersisa 6. Pertanyaan yang tepat bukan "kenapa hilang?" melainkan "baris mana yang tidak punya pasangan?" Itu persis bentuk `NOT EXISTS`: tampilkan item yang tidak punya produk dengan nomor yang sama. Satu kueri seperti ini lebih cepat daripada membandingkan dua tabel dengan mata.'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memakai NOT IN pada kolom yang boleh NULL.',
      kenapa: 'Satu NULL di dalam daftar membuat setiap perbandingan menjadi "tidak tahu", sehingga hasilnya selalu kosong tanpa galat.',
      benar: 'Pakai NOT EXISTS, atau tambahkan WHERE kolom IS NOT NULL di dalam subquery.'
    },
    {
      salah: 'Memakai tanda sama dengan untuk subquery yang bisa mengembalikan banyak baris.',
      kenapa: 'Tanda = hanya menerima satu nilai. Selama datanya sedikit kuerinya jalan, lalu suatu hari gagal dengan galat "Subquery returns more than 1 row".',
      benar: 'Pakai IN kalau hasilnya memang bisa banyak, atau pastikan satu baris dengan fungsi agregat.'
    },
    {
      salah: 'Memakai UNION padahal cukup UNION ALL.',
      kenapa: 'UNION mencari dan membuang baris kembar. Selain lebih berat, transaksi yang kebetulan sama persis ikut hilang dan totalnya menjadi salah.',
      benar: 'Pakai UNION ALL sebagai pilihan awal. Ganti ke UNION hanya kalau kembaran memang harus dibuang.'
    },
    {
      salah: 'Lupa memberi nama subquery di FROM.',
      kenapa: 'Tabel sementara butuh nama supaya kolomnya bisa dirujuk. MySQL menolak dengan galat "Every derived table must have its own alias".',
      benar: 'Tutup kurungnya lalu beri nama, misalnya ) AS t.'
    }
  ],
  analogi: `Bayangkan guru yang ingin memberi hadiah kepada murid dengan nilai di atas rata-rata.

**Subquery biasa**: guru menghitung rata-rata kelas **sekali**, menulisnya di papan, lalu memeriksa semua murid.

**Subquery berkorelasi**: hadiahnya untuk yang tertinggi di **kelompoknya**. Untuk tiap murid, guru harus melihat dulu kelompok murid itu. Lebih banyak bolak-balik.

**UNION ALL**: menempel daftar kelas A di atas daftar kelas B. **UNION**: menempel, lalu mencoret nama yang muncul dua kali. Kalau ada dua murid yang kebetulan bernama sama, salah satunya ikut tercoret. Itulah bahayanya.`,
  latihan: [
    'Tampilkan produk yang harganya di bawah rata-rata kategorinya sendiri, bukan rata-rata keseluruhan.',
    'Tulis kueri "produk yang belum pernah dipesan" dengan tiga cara: NOT IN, NOT EXISTS, dan LEFT JOIN. Bandingkan hasilnya saat ada NULL.',
    'Gabungkan tabel kas_masuk dan kas_keluar menjadi satu daftar berurutan tanggal, dengan kolom jenis berisi "masuk" atau "keluar".',
    'Ubah kueri nomor 5 di contoh menjadi subquery tanpa CTE. Mana yang lebih mudah kamu jelaskan ke teman?',
    'Jelaskan kenapa subquery di dalam SELECT harus menghasilkan tepat satu nilai.'
  ],
  kunciData: `CREATE TABLE produk (id INT PRIMARY KEY, nama VARCHAR(20), kategori VARCHAR(20), harga INT);
INSERT INTO produk VALUES (1,'Buku tulis','Alat tulis',5000),(2,'Pulpen gel','Alat tulis',8000),(3,'Kopi susu','Minuman',18000),(4,'Teh manis','Minuman',6000);
CREATE TABLE pesanan (id INT PRIMARY KEY, pelanggan_id INT, produk_id INT, jumlah INT);
INSERT INTO pesanan VALUES (1,1,3,2),(2,1,1,5),(3,2,NULL,1);
CREATE TABLE pelanggan (id INT PRIMARY KEY, nama VARCHAR(20));
INSERT INTO pelanggan VALUES (1,'Rina'),(2,'Budi'),(3,'Sari');`,
  kunci: [
    {
      petunjuk: 'Rata-ratanya harus dihitung ulang untuk kategori baris yang sedang diperiksa.',
      bahasa: 'sql',
      kode: `SELECT p.nama, p.kategori, p.harga FROM produk p
WHERE p.harga < (SELECT AVG(x.harga) FROM produk x WHERE x.kategori = p.kategori);`,
      keluaran: `+------------+------------+-------+
| nama       | kategori   | harga |
+------------+------------+-------+
| Buku tulis | Alat tulis |  5000 |
| Teh manis  | Minuman    |  6000 |
+------------+------------+-------+`,
      catatan: `Rata-rata Alat tulis 6.500 dan Minuman 12.000. Syarat \`x.kategori = p.kategori\` yang membuatnya berbeda dari rata-rata keseluruhan.`
    },
    {
      petunjuk: 'Satu NULL di daftar bisa mengosongkan seluruh jawaban.',
      bahasa: 'sql',
      kode: `SELECT nama AS not_in FROM produk WHERE id NOT IN (SELECT produk_id FROM pesanan);
SELECT COUNT(*) AS hasil_not_in FROM produk WHERE id NOT IN (SELECT produk_id FROM pesanan);
SELECT nama AS not_exists FROM produk p WHERE NOT EXISTS (SELECT 1 FROM pesanan o WHERE o.produk_id = p.id);
SELECT p.nama AS left_join FROM produk p LEFT JOIN pesanan o ON o.produk_id = p.id WHERE o.id IS NULL;`,
      keluaran: `+--------------+
| hasil_not_in |
+--------------+
|            0 |
+--------------+
+------------+
| not_exists |
+------------+
| Pulpen gel |
| Teh manis  |
+------------+
+------------+
| left_join  |
+------------+
| Pulpen gel |
| Teh manis  |
+------------+`,
      catatan: `\`NOT IN\` mengembalikan **nol** baris. \`2 NOT IN (3, 1, NULL)\` berarti "2 bukan 3, bukan 1, dan bukan sesuatu yang tidak diketahui". Bagian terakhir tidak pernah bisa dipastikan, jadi tidak ada yang lolos. Dua cara lainnya benar. Biasakan \`NOT EXISTS\`.`
    },
    {
      petunjuk: `\`UNION ALL\`, bukan \`UNION\`: dua transaksi yang persis sama tetap dua transaksi.`,
      bahasa: 'sql',
      kode: `CREATE TABLE kas_masuk (tgl DATE, jumlah INT);
CREATE TABLE kas_keluar (tgl DATE, jumlah INT);
INSERT INTO kas_masuk VALUES ('2026-01-05',50000),('2026-01-02',20000),('2026-01-02',20000);
INSERT INTO kas_keluar VALUES ('2026-01-03',15000);
SELECT tgl, 'masuk' AS jenis, jumlah FROM kas_masuk
UNION ALL
SELECT tgl, 'keluar', jumlah FROM kas_keluar
ORDER BY tgl;`,
      keluaran: `+------------+--------+--------+
| tgl        | jenis  | jumlah |
+------------+--------+--------+
| 2026-01-02 | masuk  |  20000 |
| 2026-01-02 | masuk  |  20000 |
| 2026-01-03 | keluar |  15000 |
| 2026-01-05 | masuk  |  50000 |
+------------+--------+--------+`,
      catatan: `\`ORDER BY\` di akhir berlaku untuk gabungannya. Dengan \`UNION\`, satu dari dua pemasukan 20.000 pada tanggal 2 akan hilang, dan saldonya salah.`
    },
    {
      petunjuk: `Setiap nama di \`WITH\` menjadi \`( ... ) AS nama\` di dalam \`FROM\`.`,
      jawab: 'Ambil isi CTE, bungkus dengan kurung, taruh di tempat namanya dipakai, lalu beri alias yang sama.',
      bahasa: 'sql',
      kode: `SELECT c.nama, COALESCE(b.total, 0) AS total
FROM   pelanggan c
LEFT JOIN (
  SELECT o.pelanggan_id, SUM(o.jumlah * p.harga) AS total
  FROM   pesanan o JOIN produk p ON p.id = o.produk_id
  GROUP  BY o.pelanggan_id
) AS b ON b.pelanggan_id = c.id
ORDER BY total DESC, c.nama;`,
      keluaran: `+------+-------+
| nama | total |
+------+-------+
| Rina | 61000 |
| Budi |     0 |
| Sari |     0 |
+------+-------+`,
      catatan: 'Hasilnya sama dengan versi CTE. CTE biasanya lebih mudah dijelaskan, karena dibaca dari atas ke bawah: "pertama hitung ini, lalu pakai". Subquery dibaca dari dalam ke luar. Kalau langkahnya cuma satu dan pendek, subquery tidak masalah.'
    },
    {
      petunjuk: 'Satu sel di tabel hasil hanya bisa memuat satu nilai.',
      jawab: `Subquery di dalam \`SELECT\` mengisi **satu kolom untuk satu baris**. Kalau ia mengembalikan dua baris, server tidak tahu mana yang harus ditulis di sel itu:`,
      bahasa: 'sql',
      kode: `SELECT p.nama, (SELECT x.nama FROM produk x WHERE x.kategori = p.kategori) AS teman FROM produk p;
SELECT p.nama, (SELECT COUNT(*) FROM pesanan o WHERE o.produk_id = p.id) AS dipesan FROM produk p;`,
      keluaran: `ERROR 1242 (21000): Subquery returns more than 1 row
+------------+---------+
| nama       | dipesan |
+------------+---------+
| Buku tulis |       1 |
| Pulpen gel |       0 |
| Kopi susu  |       1 |
| Teh manis  |       0 |
+------------+---------+`,
      catatan: `Yang pertama ditolak dengan error 1242. Yang kedua aman, karena fungsi agregat tanpa \`GROUP BY\` selalu menghasilkan tepat satu baris. Kalau subquery tidak menemukan apa pun, hasilnya NULL dan bukan error.`
    }
  ]
});

TOPICS.push({
  id: 'basdat-indeks-transaksi',
  judul: 'Indeks & Transaksi (ACID)',
  kategori: 'basis-data',
  tag: [
    'indeks',
    'query lambat',
    'CREATE INDEX',
    'EXPLAIN',
    'transaksi',
    'ACID',
    'COMMIT',
    'ROLLBACK',
    'isolasi'
  ],
  ringkas: 'Membuat pencarian cepat tanpa membaca seluruh tabel, dan memastikan perubahan berpasangan tidak pernah setengah jadi.',
  fungsi: `**Dua hal yang membedakan basis data dari sekadar berkas Excel: cepat saat datanya banyak, dan aman saat terjadi kegagalan.**

- **Indeks** membuat pencarian di jutaan baris selesai tanpa membaca semuanya.
- **Transaksi** membungkus beberapa perintah menjadi satu: berhasil semua, atau dianggap tidak pernah terjadi.

Terpakai di:

- **Transfer saldo** — mengurangi satu rekening dan menambah rekening lain harus terjadi bersama
- **Toko daring** — membuat pesanan sekaligus mengurangi stok
- **Halaman pencarian dan login** — kolom email diberi indeks supaya tetap cepat
- **Laporan** — angka tidak berubah di tengah pembacaan`,
  feynman: {
    inti: `**Indeks** itu daftar kata di halaman belakang buku. Mau mencari "Hamming"? Kamu tidak membaca 400 halaman. Kamu buka daftar kata yang sudah urut, lihat nomor halamannya, lalu langsung ke sana. Harganya: setiap ada halaman baru, daftar katanya ikut diperbarui.

**Transaksi** itu serah terima uang dan barang. Uang berpindah **dan** barang berpindah. Kalau di tengah jalan ada yang batal, keduanya kembali ke pemilik semula. Tidak ada keadaan "uang sudah hilang, barang belum datang".`,
    istilah: [
      {
        awam: 'daftar kata di belakang buku',
        teknis: 'indeks'
      },
      {
        awam: 'membaca buku dari halaman pertama',
        teknis: 'full table scan'
      },
      {
        awam: 'serah terima yang utuh atau batal',
        teknis: 'transaksi'
      },
      {
        awam: '"jadi!"',
        teknis: 'COMMIT'
      },
      {
        awam: '"batal, kembalikan semua"',
        teknis: 'ROLLBACK'
      },
      {
        awam: 'struk yang tetap ada walau listrik mati',
        teknis: 'durability'
      }
    ],
    uji: [
      'Kenapa tidak semua kolom diberi indeks saja?',
      'Huruf mana di ACID yang dilanggar kalau uang berkurang tetapi tidak sampai?',
      'Kenapa indeks (nama, kota) tidak menolong pencarian berdasarkan kota saja?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa membaca EXPLAIN untuk melihat apakah indeks dipakai, dan membuktikan ROLLBACK benar-benar mengembalikan data.',
    alat: [
      'MySQL 8 (Laragon atau XAMPP)',
      'Dua jendela terminal MySQL untuk percobaan isolasi'
    ],
    langkah: [
      {
        judul: 'Buat tabel yang cukup besar',
        isi: 'Isi 10.000 baris memakai CTE rekursif seperti di contoh kode. Dengan sepuluh baris, indeks tidak akan terlihat gunanya.'
      },
      {
        judul: 'Tanyakan rencananya sebelum ada indeks',
        isi: 'Jalankan `EXPLAIN SELECT ...`. Lihat kolom `type` dan `rows`. Nilai `ALL` berarti seluruh tabel dibaca.'
      },
      {
        judul: 'Buat indeks lalu bandingkan',
        isi: 'Jalankan `CREATE INDEX`, ulangi EXPLAIN yang sama. `type` berubah menjadi `ref`, dan perkiraan `rows` turun jauh.'
      },
      {
        judul: 'Rusak indeksnya dengan fungsi',
        isi: `Tulis \`WHERE UPPER(email) = '...'\`. Indeks tidak lagi dipakai, karena yang urut di indeks adalah email asli, bukan hasil UPPER.`
      },
      {
        judul: 'Uji transaksi yang gagal',
        isi: 'Buka `START TRANSACTION`, kurangi saldo, lalu `ROLLBACK`. Periksa saldonya: harus kembali seperti semula.'
      },
      {
        judul: 'Lihat isolasi dari dua jendela',
        isi: 'Di jendela pertama ubah saldo tanpa COMMIT. Di jendela kedua baca saldonya: yang terlihat masih nilai lama. Setelah COMMIT, transaksi baru di jendela kedua melihat nilai baru.'
      }
    ],
    cek: [
      'EXPLAIN menunjukkan key berisi nama indeksmu',
      'Setelah ROLLBACK, jumlah total saldo sama persis dengan sebelum percobaan',
      'Kamu bisa menyebut satu kerugian indeks'
    ]
  },
  judulLogicSyntax: 'Bedah Perintah — kenapa begitu',
  konsep: `**Cara kerja indeks**

Tanpa indeks, basis data membaca tabel dari awal sampai akhir. Dengan indeks, nilai kolom disimpan **terurut** di struktur **B-tree** beserta penunjuk ke barisnya. Pohon ini sangat lebar, jadi jutaan baris biasanya cukup ditempuh dalam tiga atau empat tingkat.

| Jenis | Kegunaan |
|---|---|
| Primary key | otomatis berindeks; di InnoDB datanya sendiri disusun menurut kunci ini |
| UNIQUE | berindeks sekaligus menolak nilai kembar |
| INDEX biasa | mempercepat pencarian, pengurutan, dan JOIN |
| Indeks gabungan | beberapa kolom sekaligus, **urutannya penting** |

**Aturan awalan kiri.** Indeks \`(kota, nama)\` menolong pencarian \`kota\` saja, atau \`kota\` dan \`nama\`. Ia tidak menolong pencarian \`nama\` saja. Sama seperti buku telepon yang urut kota lalu nama.

**Harga indeks**

- Setiap INSERT, UPDATE, dan DELETE harus memperbarui indeksnya juga.
- Memakan ruang penyimpanan.
- Kurang berguna pada kolom yang nilainya sedikit, misalnya jenis kelamin.

**ACID**

| Huruf | Arti | Janjinya |
|---|---|---|
| A | Atomicity | semua berhasil atau semua batal |
| C | Consistency | aturan data (kunci, CHECK) tetap terpenuhi |
| I | Isolation | transaksi yang bersamaan tidak saling mengacaukan |
| D | Durability | yang sudah COMMIT tidak hilang walau listrik mati |

**Tingkat isolasi**

| Tingkat | Masih mungkin terjadi |
|---|---|
| READ UNCOMMITTED | membaca data yang belum COMMIT (*dirty read*) |
| READ COMMITTED | dibaca dua kali, hasilnya berbeda |
| REPEATABLE READ | bawaan InnoDB; baris hantu sebagian besar dicegah |
| SERIALIZABLE | paling aman, paling banyak menunggu |

Mesin **InnoDB** mendukung transaksi. Mesin **MyISAM** tidak: ROLLBACK di sana tidak mengembalikan apa-apa.

**Mencari kata di dalam teks**

\`LIKE '%kopi%'\` tidak bisa memakai indeks B-tree, karena awal katanya tidak diketahui. Basis data terpaksa membaca semua baris. Sebaliknya, \`LIKE 'kopi%'\` masih bisa memakainya.

Untuk pencarian kata, pakai **indeks teks penuh**. Di MySQL dan MariaDB: buat \`FULLTEXT(judul, isi)\`, lalu cari dengan \`MATCH(judul, isi) AGAINST('kopi susu')\`. Isinya adalah indeks terbalik, yaitu daftar kata beserta baris yang memuatnya. Mesin pencari memakai gagasan yang sama.`,
  logicSyntax: [
    {
      bahasa: 'sql',
      kode: `EXPLAIN SELECT * FROM akun WHERE email = 'user7777@contoh.id';

CREATE INDEX idx_email ON akun (email);

EXPLAIN SELECT * FROM akun WHERE email = 'user7777@contoh.id';`,
      penjelasan: `\`EXPLAIN\` tidak menjalankan kuerinya. Ia menampilkan **rencananya**, jadi aman dipakai pada kueri yang berat.

Tiga kolom yang dibaca lebih dulu:

- \`type\` — \`ALL\` berarti membaca semua baris. \`ref\`, \`range\`, atau \`const\` berarti memakai indeks.
- \`key\` — nama indeks yang dipilih. NULL berarti tidak ada yang dipakai.
- \`rows\` — **perkiraan** jumlah baris yang diperiksa, bukan jumlah hasilnya.

Kalau setelah membuat indeks nilai \`type\` masih \`ALL\`, biasanya kolomnya dibungkus fungsi, atau dicari dengan \`LIKE '%kata'\` yang awalannya tidak diketahui.`
    },
    {
      bahasa: 'sql',
      kode: `START TRANSACTION;
UPDATE rekening SET saldo = saldo - 50000 WHERE id = 1;
UPDATE rekening SET saldo = saldo + 50000 WHERE id = 2;
COMMIT;`,
      penjelasan: `Dua UPDATE ini **tidak boleh** hanya jalan separuh. Tanpa transaksi, peladen yang mati tepat di antara keduanya membuat Rp50.000 lenyap.

Secara bawaan MySQL memakai *autocommit*: setiap perintah langsung disimpan sendiri-sendiri. \`START TRANSACTION\` menunda penyimpanan sampai \`COMMIT\`.

Perhatikan juga \`saldo = saldo - 50000\`. Perhitungannya terjadi di dalam basis data. Kalau aplikasi membaca saldo dulu, menghitung sendiri, lalu menulis hasilnya, dua transaksi bersamaan bisa saling menimpa. Untuk alur seperti itu, baca dengan \`SELECT ... FOR UPDATE\` supaya barisnya terkunci.

Satu jebakan: perintah DDL seperti \`CREATE TABLE\` di MySQL **otomatis meng-COMMIT** transaksi yang sedang berjalan.`
    }
  ],
  kode: {
    sql: `SET SESSION cte_max_recursion_depth = 20000;
CREATE TABLE akun (id INT PRIMARY KEY, email VARCHAR(40));
INSERT INTO akun
WITH RECURSIVE n AS (SELECT 1 AS i UNION ALL SELECT i+1 FROM n WHERE i < 10000)
SELECT i, CONCAT('user', i, '@contoh.id') FROM n;
ANALYZE TABLE akun;

-- Berapa baris yang harus DIPERIKSA untuk menemukan satu email?
FLUSH STATUS;
SELECT id FROM akun WHERE email = 'user7777@contoh.id';
SHOW SESSION STATUS LIKE 'Handler_read_rnd_next';

CREATE INDEX idx_email ON akun (email);
FLUSH STATUS;
SELECT id FROM akun WHERE email = 'user7777@contoh.id';
SHOW SESSION STATUS WHERE Variable_name IN ('Handler_read_rnd_next','Handler_read_key');

-- Transaksi
CREATE TABLE rekening (id INT PRIMARY KEY, nama VARCHAR(10),
                       saldo INT, CHECK (saldo >= 0));
INSERT INTO rekening VALUES (1,'Rina',100000),(2,'Budi',20000);

START TRANSACTION;
UPDATE rekening SET saldo = saldo + 150000 WHERE id = 2;
UPDATE rekening SET saldo = saldo - 150000 WHERE id = 1;   -- ditolak CHECK
SELECT nama, saldo AS di_tengah_transaksi FROM rekening;
ROLLBACK;
SELECT nama, saldo AS setelah_rollback FROM rekening;

START TRANSACTION;
UPDATE rekening SET saldo = saldo + 50000 WHERE id = 2;
UPDATE rekening SET saldo = saldo - 50000 WHERE id = 1;
COMMIT;
SELECT nama, saldo AS setelah_commit FROM rekening;`
  },
  output: `+----------+---------+----------+----------+
| Table    | Op      | Msg_type | Msg_text |
+----------+---------+----------+----------+
| uji.akun | analyze | status   | OK       |
+----------+---------+----------+----------+
+------+
| id   |
+------+
| 7777 |
+------+
+-----------------------+-------+
| Variable_name         | Value |
+-----------------------+-------+
| Handler_read_rnd_next | 10001 |
+-----------------------+-------+
+------+
| id   |
+------+
| 7777 |
+------+
+-----------------------+-------+
| Variable_name         | Value |
+-----------------------+-------+
| Handler_read_key      | 1     |
| Handler_read_rnd_next | 0     |
+-----------------------+-------+
+------+---------------------+
| nama | di_tengah_transaksi |
+------+---------------------+
| Rina |              100000 |
| Budi |              170000 |
+------+---------------------+
+------+------------------+
| nama | setelah_rollback |
+------+------------------+
| Rina |           100000 |
| Budi |            20000 |
+------+------------------+
+------+----------------+
| nama | setelah_commit |
+------+----------------+
| Rina |          50000 |
| Budi |          70000 |
+------+----------------+`,
  proyek: [
    {
      nama: 'Sepuluh ribu baris atau satu (percobaan untuk catatan ini)',
      isi: `Aku mengisi tabel dengan 10.000 email di MySQL 8.4 lalu mencari satu alamat. MySQL menyimpan penghitung berapa kali ia berpindah ke baris berikutnya:

- **Tanpa indeks**: 10.001 kali. Seluruh tabel dibaca, walaupun emailnya sudah ketemu di baris 7.777, karena MySQL tidak tahu apakah masih ada yang sama.
- **Dengan indeks**: 0 kali. Cukup satu pencarian lewat kunci.

Angka ini lebih jujur daripada waktu. Dengan 10.000 baris, keduanya sama-sama terasa sekejap. Bedanya baru terasa saat tabelnya berisi jutaan.`
    },
    {
      nama: 'Replica set dua anggota dan huruf D (UAS Sistem Operasi)',
      isi: 'Di UAS Sistem Operasi, kelompokku memasang MongoDB dengan satu primary dan satu secondary. Di situ aku melihat sisi lain dari **durability**: data yang sudah tertulis di satu mesin belum tentu selamat kalau mesin itu yang rusak. Basis data relasional menjaga huruf D dengan mencatat perubahan ke log di disk sebelum menjawab "COMMIT berhasil". Replikasi menambah lapisan kedua, yaitu salinan di mesin lain.'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memberi indeks ke semua kolom supaya cepat.',
      kenapa: 'Setiap penulisan harus memperbarui semua indeks, sehingga INSERT dan UPDATE melambat dan ruang disk membengkak. Banyak indeks juga tidak pernah dipilih.',
      benar: 'Beri indeks pada kolom yang sering ada di WHERE, JOIN, dan ORDER BY, lalu buktikan dengan EXPLAIN.'
    },
    {
      salah: 'Membungkus kolom berindeks dengan fungsi, misalnya WHERE YEAR(tanggal) = 2026.',
      kenapa: 'Yang urut di indeks adalah tanggal aslinya. Hasil YEAR harus dihitung untuk tiap baris, jadi seluruh tabel dibaca.',
      benar: `Tulis sebagai rentang: tanggal >= '2026-01-01' AND tanggal < '2027-01-01'.`
    },
    {
      salah: 'Mengira galat di tengah transaksi otomatis membatalkan semuanya.',
      kenapa: 'Di MySQL, perintah yang gagal hanya dibatalkan sendiri. Perintah sebelumnya masih menunggu, dan COMMIT akan menyimpan separuhnya.',
      benar: 'Tangkap galatnya di aplikasi lalu panggil ROLLBACK secara eksplisit.'
    },
    {
      salah: 'Membiarkan transaksi terbuka sambil menunggu masukan pengguna.',
      kenapa: 'Baris yang terkunci membuat pengguna lain ikut menunggu, bahkan sampai gagal karena batas waktu.',
      benar: 'Kumpulkan semua masukan dulu, baru buka transaksi yang singkat.'
    }
  ],
  analogi: `**Indeks** itu seperti label di rak perpustakaan. Tanpa label, petugas memeriksa buku satu per satu. Dengan label, dia langsung berjalan ke rak yang tepat. Tetapi setiap buku baru datang, labelnya harus dirapikan. Kalau ada dua puluh macam label untuk tiap buku, petugas lebih sibuk mengurus label daripada melayani.

**Transaksi** itu seperti pindahan rumah dengan truk. Kamu baru menyerahkan kunci rumah lama setelah semua barang sampai. Kalau truknya mogok, semua barang kembali dan kamu masih punya rumah. Yang tidak boleh terjadi: kunci lama sudah diserahkan, barang masih di jalan.`,
  latihan: [
    'Buat indeks gabungan (kota, nama), lalu periksa dengan EXPLAIN tiga pencarian: kota saja, nama saja, dan keduanya. Jelaskan hasilnya.',
    `Kueri WHERE nama LIKE '%adi' tidak memakai indeks, sedangkan LIKE 'adi%' memakainya. Kenapa?`,
    'Rancang transaksi untuk pesanan toko: buat pesanan, isi rinciannya, kurangi stok. Di titik mana ROLLBACK harus dipanggil?',
    'Sebutkan contoh nyata pelanggaran untuk masing-masing huruf ACID.',
    'Dua kasir menjual barang terakhir pada detik yang sama. Jelaskan apa yang terjadi tanpa penguncian, dan perbaikannya.'
  ],
  kunci: [
    {
      petunjuk: 'Indeks (kota, nama) seperti buku telepon yang diurutkan per kota, lalu per nama.',
      bahasa: 'sql',
      kode: `CREATE TABLE orang (id INT AUTO_INCREMENT PRIMARY KEY, kota VARCHAR(20), nama VARCHAR(20), umur INT);
INSERT INTO orang (kota, nama, umur)
WITH RECURSIVE n AS (SELECT 1 AS i UNION ALL SELECT i + 1 FROM n WHERE i < 1000)
SELECT CONCAT('kota', i % 20), CONCAT('nama', i), i % 60 FROM n;
CREATE INDEX idx_kota_nama ON orang (kota, nama);
ANALYZE TABLE orang;
EXPLAIN FORMAT=TREE SELECT * FROM orang WHERE kota = 'kota5';
EXPLAIN FORMAT=TREE SELECT * FROM orang WHERE nama = 'nama5';
EXPLAIN FORMAT=TREE SELECT * FROM orang WHERE kota = 'kota5' AND nama = 'nama5';`,
      keluaran: `+---------------+---------+----------+----------+
| Table         | Op      | Msg_type | Msg_text |
+---------------+---------+----------+----------+
| latihan.orang | analyze | status   | OK       |
+---------------+---------+----------+----------+
+-----------------------------------------------------------------------------------+
| EXPLAIN                                                                           |
+-----------------------------------------------------------------------------------+
| -> Index lookup on orang using idx_kota_nama (kota='kota5')  (cost=8.75 rows=50)
 |
+-----------------------------------------------------------------------------------+
+----------------------------------------------------------------------------------------------------------+
| EXPLAIN                                                                                                  |
+----------------------------------------------------------------------------------------------------------+
| -> Filter: (orang.nama = 'nama5')  (cost=101 rows=100)
    -> Table scan on orang  (cost=101 rows=1000)
 |
+----------------------------------------------------------------------------------------------------------+
+------------------------------------------------------------------------------------------------+
| EXPLAIN                                                                                        |
+------------------------------------------------------------------------------------------------+
| -> Index lookup on orang using idx_kota_nama (kota='kota5', nama='nama5')  (cost=0.35 rows=1)
 |
+------------------------------------------------------------------------------------------------+`,
      catatan: `- **Kota saja**: memakai indeks. Semua orang Solo berkumpul di satu tempat.
- **Nama saja**: tidak bisa. Nama "Rina" tersebar di setiap kota, jadi seluruh tabel dibaca.
- **Keduanya**: memakai indeks penuh, langsung ke satu tempat.

Aturannya disebut *leftmost prefix*. Kalau sering mencari nama saja, buat indeks tersendiri untuk nama. Catatan: MySQL kadang tetap bisa memakai indeks ini lewat *skip scan* atau membaca indeksnya saja, terutama kalau kolom yang diminta sedikit.`
    },
    {
      petunjuk: 'Buka kamus dan cari semua kata yang **berakhir** dengan "adi".',
      jawab: `Indeks diurutkan dari huruf pertama. \`LIKE 'adi%'\` punya awalan yang jelas, sehingga server langsung ke bagian "adi" dan berhenti setelah lewat.

\`LIKE '%adi'\` tidak memberi tahu huruf pertamanya. Kata "Budiadi" dan "Suryadi" ada di tempat yang berjauhan, jadi semua harus diperiksa.

Kalau memang sering mencari akhiran, simpan kolom terbalik (\`REVERSE(nama)\`), beri indeks, lalu cari \`LIKE 'ida%'\`.`
    },
    {
      petunjuk: 'Setiap langkah yang gagal harus membatalkan langkah sebelumnya.',
      bahasa: 'sql',
      kode: `CREATE TABLE produk (id INT PRIMARY KEY, stok INT NOT NULL, CHECK (stok >= 0));
CREATE TABLE pesanan (id INT AUTO_INCREMENT PRIMARY KEY, tgl DATE);
CREATE TABLE rincian (pesanan_id INT, produk_id INT, jumlah INT, FOREIGN KEY (pesanan_id) REFERENCES pesanan(id));
INSERT INTO produk VALUES (1, 5);
DELIMITER $$
CREATE PROCEDURE pesan(IN p_produk INT, IN p_jumlah INT)
BEGIN
  DECLARE EXIT HANDLER FOR SQLEXCEPTION BEGIN ROLLBACK; SELECT 'dibatalkan' AS hasil; END;
  START TRANSACTION;
  INSERT INTO pesanan (tgl) VALUES ('2026-01-01');
  INSERT INTO rincian VALUES (LAST_INSERT_ID(), p_produk, p_jumlah);
  UPDATE produk SET stok = stok - p_jumlah WHERE id = p_produk;
  COMMIT;
  SELECT 'berhasil' AS hasil;
END$$
DELIMITER ;
CALL pesan(1, 3);
CALL pesan(1, 4);
SELECT (SELECT stok FROM produk) AS stok, (SELECT COUNT(*) FROM pesanan) AS pesanan, (SELECT COUNT(*) FROM rincian) AS rincian;`,
      keluaran: `+----------+
| hasil    |
+----------+
| berhasil |
+----------+
+------------+
| hasil      |
+------------+
| dibatalkan |
+------------+
+------+---------+---------+
| stok | pesanan | rincian |
+------+---------+---------+
|    2 |       1 |       1 |
+------+---------+---------+`,
      catatan: `\`ROLLBACK\` dipanggil di titik mana pun yang gagal: pesanan, rincian, atau stok. Pesanan kedua sudah sempat tertulis saat stoknya ketahuan kurang, dan \`ROLLBACK\` menghapusnya lagi. Di aplikasi, polanya \`try { ... commit } catch { rollback }\`.

Satu lubang: kalau \`p_produk\` tidak ada, \`UPDATE\` mengenai nol baris dan tidak dianggap error. Tambahkan kunci tamu ke tabel produk, atau periksa \`ROW_COUNT()\`.`
    },
    {
      petunjuk: 'Cari kejadian yang membuat orang rugi.',
      jawab: `- **A**tomicity: saldo pengirim berkurang, listrik padam, saldo penerima tidak bertambah
- **C**onsistency: stok menjadi −2 karena tidak ada aturan yang menolaknya
- **I**solation: dua orang memesan kursi 12A pada detik yang sama, dan keduanya mendapat tiket
- **D**urability: aplikasi menampilkan "pembayaran berhasil", server mati, dan setelah menyala pembayarannya tidak ada`
    },
    {
      petunjuk: 'Keduanya membaca "stok: 1" sebelum salah satunya menulis.',
      jawab: `Tanpa penguncian: kasir A membaca 1, kasir B membaca 1, A menulis 0, B menulis 0. Dua barang terjual, padahal hanya ada satu. Ini disebut *lost update*.

Perbaikan paling sederhana, jadikan pemeriksaan dan pengurangan **satu** perintah:`,
      bahasa: 'sql',
      kode: `CREATE TABLE produk (id INT PRIMARY KEY, stok INT);
INSERT INTO produk VALUES (1, 1);
UPDATE produk SET stok = stok - 1 WHERE id = 1 AND stok >= 1;
SELECT ROW_COUNT() AS kasir_a;
UPDATE produk SET stok = stok - 1 WHERE id = 1 AND stok >= 1;
SELECT ROW_COUNT() AS kasir_b;
SELECT stok FROM produk;`,
      keluaran: `+---------+
| kasir_a |
+---------+
|       1 |
+---------+
+---------+
| kasir_b |
+---------+
|       0 |
+---------+
+------+
| stok |
+------+
|    0 |
+------+`,
      catatan: `Database mengunci barisnya selama \`UPDATE\`, jadi kasir B menunggu, lalu mendapat 0 baris. Artinya barang habis. Kalau perlu membaca dulu sebelum memutuskan, pakai \`SELECT ... FOR UPDATE\` di dalam transaksi.`
    }
  ]
});

TOPICS.push({
  id: 'basdat-rancangan-fisik',
  judul: 'Tiga Tingkat Abstraksi & Rancangan Fisik',
  kategori: 'basis-data',
  tag: [
    'tiga tingkat abstraksi',
    'ANSI SPARC',
    'kemandirian data',
    'model hierarkis',
    'model jaringan',
    'rancangan fisik',
    'tipe data',
    'primary key'
  ],
  ringkas: 'Kenapa cara menyimpan bisa diubah tanpa merusak aplikasi, model sebelum tabel, dan memilih tipe serta kunci yang hemat.',
  fungsi: `**Merancang basis data sampai ke penyimpanannya, tanpa mengunci aplikasinya.**

ERD dan normalisasi menjawab "data apa yang disimpan". Halaman ini menjawab dua pertanyaan sesudahnya: bagaimana ia disimpan, dan bagaimana supaya keputusan itu bisa diubah nanti.

Terpakai di:

- **Laporan perancangan basis data** — biasanya diminta tiga bagian: konseptual, logis, fisik
- **Aplikasi yang sudah berjalan** — memecah tabel tanpa mengubah semua kuerinya
- **Menghemat ruang** — pilihan kunci utama ikut tersalin ke setiap indeks
- **Memahami NoSQL** — dokumen JSON bersarang mirip dengan model hierarkis dari tahun 1960-an`,
  feynman: {
    inti: `Bayangkan rumah makan.

**Tamu** hanya melihat menu. Tamu vegetarian mendapat menu yang berbeda. Itu **tingkat luar**.

**Kepala dapur** punya daftar lengkap semua bahan dan resep. Itu **tingkat konseptual**.

**Gudang** mengatur bahan di rak mana dan kulkas mana. Itu **tingkat dalam**.

Kalau gudang memindahkan beras ke rak lain, menu tidak perlu dicetak ulang. Itulah **kemandirian data**: satu tingkat berubah, tingkat di atasnya tidak ikut berubah.`,
    istilah: [
      {
        awam: 'menu untuk tamu',
        teknis: 'tingkat eksternal (view)'
      },
      {
        awam: 'daftar lengkap kepala dapur',
        teknis: 'tingkat konseptual (tabel dan relasi)'
      },
      {
        awam: 'susunan rak gudang',
        teknis: 'tingkat internal (indeks, berkas, blok)'
      },
      {
        awam: 'rak dipindah, menu tetap',
        teknis: 'kemandirian data fisik'
      },
      {
        awam: 'resep dipecah, menu tetap',
        teknis: 'kemandirian data logis'
      }
    ],
    uji: [
      'Menambah indeks menyentuh tingkat yang mana?',
      'Mana yang lebih sulit dicapai: kemandirian fisik atau logis? Kenapa?',
      'Apa kesulitan model hierarkis kalau satu barang dipasok dua pemasok?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa memecah sebuah tabel tanpa mengubah kueri aplikasinya, dan bisa memperkirakan ukuran tabel sebelum membuatnya.',
    alat: [
      'MySQL 8 (Laragon atau XAMPP)'
    ],
    langkah: [
      {
        judul: 'Buat tabel dan view untuk aplikasi',
        isi: 'Aplikasi hanya boleh membaca view-nya.'
      },
      {
        judul: 'Ubah tingkat dalam',
        isi: 'Tambahkan indeks. Jalankan kueri aplikasi lagi, hasilnya harus sama.'
      },
      {
        judul: 'Ubah tingkat konseptual',
        isi: 'Pindahkan alamat ke tabel sendiri, lalu hapus kolom lamanya.'
      },
      {
        judul: 'Sesuaikan view-nya',
        isi: '`CREATE OR REPLACE VIEW` dengan JOIN. Kueri aplikasinya tidak disentuh.'
      },
      {
        judul: 'Perkirakan ukuran tabel',
        isi: 'Jumlahkan byte tiap kolom, kalikan jumlah baris, lalu tambahkan ruang untuk indeks.'
      },
      {
        judul: 'Bandingkan dua kunci utama',
        isi: 'Isi 20.000 baris dengan kunci INT dan kunci teks 36 huruf. Bandingkan jumlah halamannya.'
      }
    ],
    cek: [
      'Kueri aplikasi menghasilkan data yang sama di ketiga tahap',
      'Kamu bisa menunjukkan bagian mana yang berubah di tiap tahap',
      'Kamu bisa menjelaskan kenapa indeks sekunder ikut membesar saat kunci utamanya panjang'
    ]
  },
  judulLogicSyntax: 'Bedah Perintah — kenapa begitu',
  konsep: `**Arsitektur tiga tingkat (ANSI/SPARC)**

| Tingkat | Isinya | Wujudnya di MySQL |
|---|---|---|
| Eksternal | yang dilihat tiap kelompok pemakai | view, hak akses |
| Konseptual | seluruh data dan hubungannya | tabel, kunci, constraint |
| Internal | cara menyimpannya | indeks, mesin penyimpanan, berkas |

- **Kemandirian fisik**: tingkat dalam berubah, tabel dan aplikasi tetap. Ini hampir selalu didapat dengan gratis.
- **Kemandirian logis**: tabel berubah, aplikasi tetap. Ini perlu usaha, dan tidak selalu bisa. View hasil JOIN, misalnya, punya batasan untuk INSERT dan DELETE.

**Tiga tahap perancangan**

| Tahap | Hasilnya | Tergantung DBMS? |
|---|---|---|
| Konseptual | ERD | tidak |
| Logis | skema tabel yang sudah normal | jenis modelnya saja |
| Fisik | tipe data, indeks, partisi, perkiraan ukuran | ya |

**Model sebelum relasional**

| Model | Bentuk | Contoh | Kesulitannya |
|---|---|---|---|
| Hierarkis | pohon, satu anak satu induk | IBM IMS | hubungan banyak ke banyak harus digandakan atau disiasati dengan penunjuk |
| Jaringan | graf, satu anak boleh banyak induk | standar CODASYL, IDMS | program harus menelusuri penunjuk satu per satu |
| Relasional | tabel, dihubungkan lewat nilai | MySQL, Oracle | perlu JOIN, tetapi cukup menyebut **apa** yang dicari |

Perbedaan terpentingnya bukan bentuknya, melainkan cara bertanya. Di dua model lama, program menentukan **jalan** menuju data. Kalau jalannya berubah, programnya rusak. Di model relasional, kamu menyebut hasil yang diinginkan, dan DBMS mencari jalannya.

**Daftar periksa rancangan fisik**

- **Tipe data**: pilih yang terkecil yang masih cukup. INT 4 byte, BIGINT 8 byte, DATE 3 byte. Uang memakai DECIMAL, bukan FLOAT.
- **Kunci utama**: pendek dan tidak pernah berubah. Di InnoDB, kunci utama ikut tersimpan di **setiap** indeks sekunder.
- **Indeks**: mulai dari kueri yang paling sering dan paling lambat.
- **Partisi**: memecah tabel yang sangat besar, misalnya per tahun. Baru berguna kalau kuerinya menyaring kolom partisi itu.
- **Denormalisasi**: menyimpan data ganda demi kecepatan membaca. Lakukan terakhir, setelah diukur, dan catat siapa yang menjaga keduanya tetap sama.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `# Hierarkis: tiap barang tinggal DI DALAM satu pemasok
pohon = {
    "Pemasok A": [{"barang": "Gula", "harga": 14000}],
    "Pemasok B": [{"barang": "Gula", "harga": 14000},
                  {"barang": "Kopi", "harga": 90000}],
}
pohon["Pemasok A"][0]["harga"] = 15000
print("hierarkis :", {p: b[0]["harga"] for p, b in pohon.items()})

# Jaringan: barang berdiri sendiri, pemasok menunjuk ke sana
gula, kopi = {"barang": "Gula", "harga": 14000}, {"barang": "Kopi", "harga": 90000}
graf = {"Pemasok A": [gula], "Pemasok B": [gula, kopi]}
graf["Pemasok A"][0]["harga"] = 15000
print("jaringan  :", {p: b[0]["harga"] for p, b in graf.items()})`,
      penjelasan: `Di model hierarkis, gula tersimpan **dua kali** karena punya dua pemasok. Mengubah satu salinan membuat harganya tidak lagi sama.

Di model jaringan, kedua pemasok menunjuk ke gula yang sama, jadi satu perubahan terlihat dari keduanya. Harganya: program harus tahu cara berjalan lewat penunjuk itu.

Dokumen JSON yang bersarang punya sifat yang sama dengan pohon di atas. Kalau satu data dimiliki banyak induk, pisahkan dan simpan kodenya saja.`
    },
    {
      bahasa: 'sql',
      kode: `CREATE OR REPLACE VIEW kontak AS
SELECT p.id, p.nama, a.kota
FROM pelanggan p
JOIN alamat a ON a.pelanggan_id = p.id;`,
      penjelasan: `View adalah titik tukarnya. Aplikasi membaca \`kontak\`, dan tidak tahu datanya sekarang berasal dari dua tabel.

\`CREATE OR REPLACE\` mengganti isinya tanpa menghapus view-nya dulu, jadi tidak ada saat ketika view itu tidak ada.

Perhatikan JOIN-nya. Pelanggan yang belum punya alamat akan **hilang** dari hasil. Kalau dulu barisnya tetap tampil dengan kota kosong, pakai LEFT JOIN supaya janjinya tidak berubah.`
    }
  ],
  kode: {
    sql: `CREATE TABLE pelanggan (id INT PRIMARY KEY, nama VARCHAR(20), kota VARCHAR(20));
INSERT INTO pelanggan VALUES (1,'Rina','Kota A'),(2,'Budi','Kota B'),(3,'Sari','Kota A');
CREATE VIEW kontak AS SELECT id, nama, kota FROM pelanggan;

SELECT 'awal' AS tahap, nama, kota FROM kontak WHERE kota = 'Kota A' ORDER BY id;

-- 1. Tingkat internal berubah
CREATE INDEX idx_kota ON pelanggan (kota);
SELECT 'setelah indeks' AS tahap, nama, kota FROM kontak WHERE kota = 'Kota A' ORDER BY id;

-- 2. Tingkat konseptual berubah: alamat dipindah ke tabel sendiri
CREATE TABLE alamat (pelanggan_id INT PRIMARY KEY, kota VARCHAR(20),
                     FOREIGN KEY (pelanggan_id) REFERENCES pelanggan (id));
INSERT INTO alamat SELECT id, kota FROM pelanggan;
CREATE OR REPLACE VIEW kontak AS
  SELECT p.id, p.nama, a.kota FROM pelanggan p JOIN alamat a ON a.pelanggan_id = p.id;
ALTER TABLE pelanggan DROP COLUMN kota;
SELECT 'setelah dipecah' AS tahap, nama, kota FROM kontak WHERE kota = 'Kota A' ORDER BY id;

-- 3. Rancangan fisik: kunci INT atau kunci teks 36 huruf?
SET SESSION cte_max_recursion_depth = 20000;
CREATE TABLE kunci_int  (id INT PRIMARY KEY, kota INT, tgl DATE, INDEX (kota), INDEX (tgl));
CREATE TABLE kunci_teks (id CHAR(36) CHARACTER SET ascii PRIMARY KEY, kota INT, tgl DATE, INDEX (kota), INDEX (tgl));
INSERT INTO kunci_int
WITH RECURSIVE n AS (SELECT 1 AS i UNION ALL SELECT i+1 FROM n WHERE i < 20000)
SELECT i, i % 100, DATE '2026-01-01' + INTERVAL i % 365 DAY FROM n;
INSERT INTO kunci_teks SELECT CONCAT(MD5(id), '-abc'), kota, tgl FROM kunci_int;
ANALYZE TABLE kunci_int, kunci_teks;
SELECT table_name AS tabel, index_name AS indeks, stat_value AS halaman_daun
FROM mysql.innodb_index_stats
WHERE database_name = DATABASE() AND table_name LIKE 'kunci%' AND stat_name = 'n_leaf_pages'
ORDER BY indeks, tabel;`
  },
  output: `+-------+------+--------+
| tahap | nama | kota   |
+-------+------+--------+
| awal  | Rina | Kota A |
| awal  | Sari | Kota A |
+-------+------+--------+
+----------------+------+--------+
| tahap          | nama | kota   |
+----------------+------+--------+
| setelah indeks | Rina | Kota A |
| setelah indeks | Sari | Kota A |
+----------------+------+--------+
+-----------------+------+--------+
| tahap           | nama | kota   |
+-----------------+------+--------+
| setelah dipecah | Rina | Kota A |
| setelah dipecah | Sari | Kota A |
+-----------------+------+--------+
+----------------+---------+----------+----------+
| Table          | Op      | Msg_type | Msg_text |
+----------------+---------+----------+----------+
| uji.kunci_int  | analyze | status   | OK       |
| uji.kunci_teks | analyze | status   | OK       |
+----------------+---------+----------+----------+
+------------+---------+--------------+
| tabel      | indeks  | halaman_daun |
+------------+---------+--------------+
| kunci_int  | PRIMARY |           41 |
| kunci_teks | PRIMARY |          123 |
| kunci_int  | kota    |           32 |
| kunci_teks | kota    |           82 |
| kunci_int  | tgl     |           25 |
| kunci_teks | tgl     |           69 |
+------------+---------+--------------+`,
  proyek: [
    {
      nama: 'Kunci yang ikut ke mana-mana (percobaan untuk catatan ini)',
      isi: `Aku mengisi dua tabel dengan 20.000 baris yang sama. Satu berkunci INT, satu berkunci teks 36 huruf seperti UUID.

- Data utamanya: **41** halaman daun lawan **123**. Ini masih wajar, karena barisnya memang lebih panjang.
- Indeks pada kolom kota: **32** lawan **82**. Kolom kotanya INT di kedua tabel, jadi yang membesar bukan kotanya.

Penyebabnya: di InnoDB, setiap isi indeks sekunder membawa kunci utama sebagai penunjuk barisnya. Kunci 36 huruf itu tersalin ke semua indeks. Sebagian halamannya juga tidak terisi penuh, karena kunci teksnya masuk dalam urutan acak.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memilih FLOAT untuk uang.',
      kenapa: 'FLOAT menyimpan pendekatan biner. Penjumlahan banyak transaksi bisa meleset beberapa rupiah atau sen.',
      benar: 'Pakai DECIMAL, atau simpan bilangan bulat dalam satuan terkecil.'
    },
    {
      salah: 'Memberi VARCHAR(255) untuk semua kolom teks.',
      kenapa: 'Batasnya menjadi tidak berarti: nomor telepon 200 huruf ikut diterima. Saat mengurutkan, sebagian mesin juga menyiapkan memori menurut panjang maksimumnya.',
      benar: 'Tentukan panjang dari datanya, lalu tambah sedikit kelonggaran.'
    },
    {
      salah: 'Mengira view selalu bisa dipakai untuk menyimpan data.',
      kenapa: 'View yang memakai GROUP BY, DISTINCT, atau fungsi agregat tidak bisa diubah. View hasil JOIN punya batasan sendiri.',
      benar: 'Periksa dulu, atau sediakan prosedur khusus untuk menulisnya.'
    },
    {
      salah: 'Melakukan denormalisasi sejak awal supaya cepat.',
      kenapa: 'Data ganda harus dijaga tetap sama selamanya, padahal belum tentu JOIN-nya yang lambat.',
      benar: 'Normalkan dulu, beri indeks, ukur, baru pertimbangkan data ganda.'
    }
  ],
  analogi: `Membangun gedung. **Rancangan konseptual** adalah sketsa ruangan: ada kelas, ada kantor. **Rancangan logis** adalah denahnya: ukuran dan pintunya jelas. **Rancangan fisik** adalah pilihan bahannya: beton apa, kabel sebesar apa, pipa lewat mana.

Penghuni gedung memakai ruangannya, bukan pipanya. Selama keran tetap mengeluarkan air, jalur pipanya boleh diganti.`,
  latihan: [
    'Sebut tingkat abstraksi yang berubah: menambah indeks, membuat view untuk kasir, memindahkan basis data ke SSD, menambah kolom email.',
    'Tabel nilai berisi nim CHAR(10), kode_mk CHAR(6), nilai DECIMAL(5,2), dan tanggal DATE. Perkirakan ukuran datanya untuk 2 juta baris. DECIMAL(5,2) memakai 3 byte.',
    'Gambarkan data mahasiswa, mata kuliah, dan KRS dalam model hierarkis, jaringan, dan relasional. Di mana data harus digandakan?',
    'Tabel produk punya kolom harga dan stok. Pindahkan stok ke tabel gudang tanpa mengubah kueri SELECT nama, harga, stok FROM v_produk.',
    'Pilih tipe datanya dan beri alasan: nomor telepon, harga, jenis kelamin, waktu pesanan, isi komentar.'
  ],
  kunci: [
    {
      petunjuk: 'Tanyakan siapa yang melihat perubahannya: pemakai tertentu, perancang tabel, atau hanya mesinnya.',
      jawab: `- **Menambah indeks**: internal.
- **Membuat view untuk kasir**: eksternal.
- **Memindahkan ke SSD**: internal, malah hanya tempat penyimpanannya.
- **Menambah kolom email**: konseptual. Aplikasi yang memakai view atau menyebut nama kolomnya tidak terganggu. Kueri \`SELECT *\` bisa terganggu.`
    },
    {
      petunjuk: 'DATE memakai 3 byte. Jumlahkan dulu satu barisnya.',
      jawab: `Satu baris: 10 + 6 + 3 + 3 = **22 byte**. Untuk 2 juta baris: 44.000.000 byte, atau sekitar **44 MB**.

Itu hanya datanya, dengan anggapan nim dan kode_mk berisi huruf dan angka biasa. Ukuran sebenarnya lebih besar, karena InnoDB menambah keterangan di setiap baris, halamannya tidak terisi penuh, dan indeks punya ruang sendiri. Untuk baris sependek ini, tambahannya bisa menyamai datanya. Jadi siapkan minimal dua kalinya, lalu ukur setelah terisi.`
    },
    {
      petunjuk: 'Mahasiswa dan mata kuliah berhubungan banyak ke banyak. Di model mana satu anak hanya boleh punya satu induk?',
      jawab: `- **Hierarkis**: mahasiswa menjadi induk, KRS anaknya, dan data mata kuliah ditulis di dalam KRS. Nama dan SKS mata kuliah **digandakan** untuk setiap mahasiswa yang mengambilnya.
- **Jaringan**: KRS punya dua induk, mahasiswa dan mata kuliah. Tidak ada yang digandakan, tetapi program harus menelusuri penunjuknya.
- **Relasional**: tiga tabel. KRS berisi \`nim\` dan \`kode_mk\` sebagai kunci tamu. Tidak ada yang digandakan kecuali kuncinya.`
    },
    {
      petunjuk: 'Yang boleh berubah hanya isi view-nya. Jangan lupa produk yang belum punya baris di gudang.',
      bahasa: 'sql',
      kode: `CREATE TABLE produk (id INT PRIMARY KEY, nama VARCHAR(20), harga INT, stok INT NOT NULL);
INSERT INTO produk VALUES (1,'Kopi',12000,5),(2,'Teh',8000,0);
CREATE VIEW v_produk AS SELECT id, nama, harga, stok FROM produk;
SELECT nama, harga, stok FROM v_produk ORDER BY nama;

CREATE TABLE gudang (produk_id INT PRIMARY KEY, stok INT NOT NULL,
                     FOREIGN KEY (produk_id) REFERENCES produk (id));
INSERT INTO gudang SELECT id, stok FROM produk;
CREATE OR REPLACE VIEW v_produk AS
  SELECT p.id, p.nama, p.harga, COALESCE(g.stok, 0) AS stok
  FROM produk p LEFT JOIN gudang g ON g.produk_id = p.id;
ALTER TABLE produk DROP COLUMN stok;

INSERT INTO produk VALUES (3,'Susu',10000);
SELECT nama, harga, stok FROM v_produk ORDER BY nama;`,
      keluaran: `+------+-------+------+
| nama | harga | stok |
+------+-------+------+
| Kopi | 12000 |    5 |
| Teh  |  8000 |    0 |
+------+-------+------+
+------+-------+------+
| nama | harga | stok |
+------+-------+------+
| Kopi | 12000 |    5 |
| Susu | 10000 |    0 |
| Teh  |  8000 |    0 |
+------+-------+------+`,
      catatan: `Kuerinya tidak berubah. \`LEFT JOIN\` dan \`COALESCE\` menjaga produk baru tetap tampil dengan stok 0. Dengan JOIN biasa, Susu akan hilang dari daftar.

Untuk data sungguhan, cadangkan dulu dan lakukan saat aplikasi berhenti menulis. Stok yang berubah di antara INSERT dan DROP COLUMN akan hilang.`
    },
    {
      petunjuk: 'Untuk tiap kolom, tanyakan: apakah nilainya akan dihitung?',
      jawab: `- **Nomor telepon**: \`VARCHAR(20)\`. Ada nol di depan dan tanda tambah, dan tidak pernah dijumlahkan.
- **Harga**: \`DECIMAL(12,2)\`, atau \`INT\` kalau selalu rupiah utuh. Bukan FLOAT.
- **Jenis kelamin**: \`CHAR(1)\` dengan CHECK, atau tabel rujukan. Indeks di kolom ini jarang berguna.
- **Waktu pesanan**: \`DATETIME\` atau \`TIMESTAMP\`. TIMESTAMP di MySQL disimpan dalam UTC dan rentangnya hanya sampai 2038.
- **Isi komentar**: \`TEXT\`, atau \`VARCHAR(1000)\` kalau panjangnya memang dibatasi.`
    }
  ]
});

TOPICS.push({
  id: 'basdat-window',
  judul: 'Fungsi Jendela: Peringkat, Total Berjalan & LAG',
  kategori: 'basis-data',
  tag: [
    'window function',
    'fungsi jendela',
    'OVER',
    'PARTITION BY',
    'ROW_NUMBER',
    'RANK',
    'DENSE_RANK',
    'LAG',
    'total berjalan'
  ],
  ringkas: 'Menghitung peringkat, total berjalan, dan selisih dengan baris sebelumnya tanpa kehilangan baris aslinya.',
  fungsi: `**GROUP BY memadatkan baris. Fungsi jendela menghitung hal yang sama, tetapi barisnya tetap utuh.**

Terpakai di:

- **Peringkat** — tiga produk terlaris di setiap kategori
- **Laporan keuangan** — saldo berjalan dari hari ke hari
- **Analisis tren** — penjualan bulan ini dibanding bulan lalu
- **Membersihkan data** — menandai baris kembar, lalu menyisakan satu`,
  feynman: {
    inti: `Kelasmu baru menerima hasil ujian. Ada dua cara melaporkannya.

Cara pertama: tulis satu angka, yaitu rata-rata kelas. Nama-namanya hilang. Itu **GROUP BY**.

Cara kedua: daftar namanya tetap ada, dan di samping setiap nama ditulis peringkatnya serta rata-rata kelasnya. Tidak ada yang hilang. Itu **fungsi jendela**.

Jendelanya adalah baris-baris yang boleh dilihat saat menghitung satu baris. Bisa seluruh kelas, bisa hanya sebangku, bisa dari awal daftar sampai baris ini.`,
    istilah: [
      {
        awam: 'daftar yang boleh diintip',
        teknis: 'jendela (window)'
      },
      {
        awam: 'dipisah per kelas',
        teknis: 'PARTITION BY'
      },
      {
        awam: 'urutan membaca daftarnya',
        teknis: 'ORDER BY di dalam OVER'
      },
      {
        awam: 'dari awal sampai baris ini',
        teknis: 'bingkai (frame)'
      },
      {
        awam: 'melihat baris sebelumnya',
        teknis: 'LAG'
      }
    ],
    uji: [
      'Apa yang hilang kalau kamu memakai GROUP BY untuk membuat peringkat?',
      'Kenapa peringkat setelah dua orang kembar bisa melompat?',
      'Kenapa hasil fungsi jendela tidak bisa disaring di WHERE?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa membuat peringkat per kelompok, total berjalan, dan perbandingan dengan baris sebelumnya.',
    alat: [
      'MySQL 8 atau MariaDB 10.2 ke atas',
      'Satu tabel yang punya kolom kelompok dan kolom angka'
    ],
    langkah: [
      {
        judul: 'Tulis SELECT biasa dulu',
        isi: 'Pastikan barisnya sudah benar sebelum menambah apa pun.'
      },
      {
        judul: 'Tambahkan OVER ()',
        isi: 'Kurung kosong berarti jendelanya seluruh hasil.'
      },
      {
        judul: 'Pisahkan dengan PARTITION BY',
        isi: 'Hitungannya mulai lagi di setiap kelompok.'
      },
      {
        judul: 'Urutkan di dalam OVER',
        isi: 'Peringkat dan total berjalan selalu membutuhkan urutan.'
      },
      {
        judul: 'Bungkus untuk menyaring',
        isi: 'Simpan hasilnya di CTE, lalu saring di luar.'
      }
    ],
    cek: [
      'Jumlah baris hasil sama dengan jumlah baris asli',
      'Kamu bisa menjelaskan beda ROW_NUMBER, RANK, dan DENSE_RANK pada nilai kembar'
    ]
  },
  judulLogicSyntax: 'Bedah Kueri — kenapa begitu',
  konsep: `**Bentuk umumnya**

\`fungsi() OVER (PARTITION BY kelompok ORDER BY urutan)\`

- **PARTITION BY** membagi baris menjadi kelompok. Boleh dikosongkan.
- **ORDER BY** di dalam OVER mengatur urutan menghitung, bukan urutan tampilan.

**Tiga cara memberi peringkat**

Misalkan nilainya 90, 85, 85, 70.

| Fungsi | Hasil | Nilai kembar |
|---|---|---|
| ROW_NUMBER | 1, 2, 3, 4 | tetap dibedakan |
| RANK | 1, 2, 2, 4 | sama, lalu melompat |
| DENSE_RANK | 1, 2, 2, 3 | sama, tidak melompat |

**Fungsi agregat juga bisa**

SUM, AVG, dan COUNT menjadi fungsi jendela begitu diberi OVER. Dengan ORDER BY di dalamnya, SUM menjadi **total berjalan**.

**Bingkai**

Kalau ada ORDER BY dan bingkainya tidak ditulis, yang dipakai adalah \`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\`. Baris dengan nilai urutan yang **sama** dihitung sekaligus. Untuk menghitung baris demi baris, tulis \`ROWS\`.

**Melihat tetangga**

\`LAG(kolom)\` mengambil nilai baris sebelumnya, dan \`LEAD(kolom)\` baris sesudahnya. Baris pertama tidak punya tetangga, jadi hasilnya NULL.

**Kenapa tidak bisa di WHERE?**

WHERE dikerjakan sebelum fungsi jendela. Saat WHERE berjalan, peringkatnya belum ada. Bungkus dulu dengan CTE atau subquery.`,
  logicSyntax: [
    {
      bahasa: 'sql',
      kode: `CREATE TABLE nilai (nama VARCHAR(10), skor INT);
INSERT INTO nilai VALUES ('Ani', 90), ('Budi', 85), ('Citra', 85), ('Dewi', 70);

SELECT nama, skor,
       ROW_NUMBER() OVER (ORDER BY skor DESC, nama) AS nomor,
       RANK()       OVER (ORDER BY skor DESC) AS peringkat,
       DENSE_RANK() OVER (ORDER BY skor DESC) AS peringkat_rapat
FROM nilai
ORDER BY skor DESC, nama;`,
      penjelasan: `Budi dan Citra sama-sama 85. RANK memberi keduanya 2, lalu Dewi menjadi 4. DENSE_RANK memberi Dewi 3.

Pada ROW_NUMBER ada \`nama\` sebagai penentu tambahan. Tanpa itu, siapa yang mendapat nomor 2 **tidak pasti**, dan bisa berubah setiap kali dijalankan.`
    },
    {
      bahasa: 'sql',
      kode: `CREATE TABLE kas (tanggal DATE, jumlah INT);
INSERT INTO kas VALUES ('2026-01-01', 100), ('2026-01-02', 50), ('2026-01-02', 30), ('2026-01-03', -40);

SELECT tanggal, jumlah,
       SUM(jumlah) OVER (ORDER BY tanggal) AS bawaan,
       SUM(jumlah) OVER (ORDER BY tanggal, jumlah DESC ROWS UNBOUNDED PRECEDING) AS per_baris
FROM kas
ORDER BY tanggal, jumlah DESC;`,
      penjelasan: 'Ada dua transaksi pada tanggal 2. Kolom `bawaan` langsung menunjukkan 180 di keduanya, karena tanggal yang sama dihitung sekaligus. Kolom `per_baris` naik satu per satu: 150, lalu 180.'
    }
  ],
  kode: {
    sql: `CREATE TABLE penjualan (
  bulan CHAR(7), kategori VARCHAR(10), produk VARCHAR(12), omzet INT
);
INSERT INTO penjualan VALUES
  ('2026-01', 'minuman', 'kopi', 500), ('2026-01', 'minuman', 'teh', 300),
  ('2026-01', 'minuman', 'susu', 300), ('2026-01', 'roti', 'tawar', 400),
  ('2026-01', 'roti', 'manis', 450), ('2026-02', 'minuman', 'kopi', 650),
  ('2026-02', 'roti', 'manis', 420), ('2026-03', 'minuman', 'kopi', 600),
  ('2026-03', 'roti', 'manis', 510);

-- 1. Terlaris di setiap kategori, tanpa kehilangan nama produknya
WITH urut AS (
  SELECT kategori, produk, SUM(omzet) AS total,
         RANK() OVER (PARTITION BY kategori ORDER BY SUM(omzet) DESC) AS posisi
  FROM penjualan
  GROUP BY kategori, produk
)
SELECT kategori, produk, total FROM urut WHERE posisi = 1 ORDER BY kategori;

-- 2. Omzet per bulan, total berjalan, dan selisih dengan bulan lalu
WITH bulanan AS (
  SELECT bulan, SUM(omzet) AS omzet FROM penjualan GROUP BY bulan
)
SELECT bulan, omzet,
       SUM(omzet) OVER (ORDER BY bulan) AS berjalan,
       omzet - LAG(omzet) OVER (ORDER BY bulan) AS selisih
FROM bulanan
ORDER BY bulan;

-- 3. Porsi setiap produk terhadap kategorinya pada Januari
SELECT kategori, produk, omzet,
       ROUND(100 * omzet / SUM(omzet) OVER (PARTITION BY kategori), 1) AS persen
FROM penjualan
WHERE bulan = '2026-01'
ORDER BY kategori, omzet DESC, produk;`
  },
  output: `+----------+--------+-------+
| kategori | produk | total |
+----------+--------+-------+
| minuman  | kopi   |  1750 |
| roti     | manis  |  1380 |
+----------+--------+-------+
+---------+-------+----------+---------+
| bulan   | omzet | berjalan | selisih |
+---------+-------+----------+---------+
| 2026-01 |  1950 |     1950 |    NULL |
| 2026-02 |  1070 |     3020 |    -880 |
| 2026-03 |  1110 |     4130 |      40 |
+---------+-------+----------+---------+
+----------+--------+-------+--------+
| kategori | produk | omzet | persen |
+----------+--------+-------+--------+
| minuman  | kopi   |   500 |   45.5 |
| minuman  | susu   |   300 |   27.3 |
| minuman  | teh    |   300 |   27.3 |
| roti     | manis  |   450 |   52.9 |
| roti     | tawar  |   400 |   47.1 |
+----------+--------+-------+--------+`,
  proyek: [
    {
      nama: 'Laporan bulanan sebuah toko (percobaan untuk catatan ini)',
      isi: `Tiga kueri di contoh kode menjawab tiga pertanyaan yang hampir selalu muncul di tugas sistem penjualan: siapa terlaris per kategori, naik atau turun dari bulan lalu, dan berapa porsinya.

Tanpa fungsi jendela, pertanyaan pertama membutuhkan subquery berkorelasi, dan yang kedua membutuhkan self join ke bulan sebelumnya. Hasilnya sama, tetapi jauh lebih sulit dibaca.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menulis `WHERE RANK() OVER (...) = 1`.',
      kenapa: 'WHERE dikerjakan sebelum peringkatnya dihitung, jadi basis data menolaknya.',
      benar: 'Hitung peringkatnya di CTE, lalu saring di kueri luar.'
    },
    {
      salah: 'Memakai ROW_NUMBER tanpa urutan yang tuntas.',
      kenapa: 'Kalau ada nilai kembar, baris yang mendapat nomor 1 bisa berganti-ganti.',
      benar: 'Tambahkan kolom unik, misalnya id, di akhir ORDER BY.'
    },
    {
      salah: 'Mengira ORDER BY di dalam OVER mengurutkan tampilan.',
      kenapa: 'Itu hanya urutan menghitung. Urutan hasilnya tidak dijamin.',
      benar: 'Tetap tulis ORDER BY di akhir kueri.'
    }
  ],
  analogi: `Papan klasemen liga.

Nama semua klub tetap ada. Di sampingnya tertulis posisi, jumlah poin sampai pekan ini, dan panah naik atau turun dari pekan lalu. **Posisi** itu RANK, **poin sampai pekan ini** itu total berjalan, dan **panahnya** itu LAG. Kalau ligamu punya grup A dan B, papannya dipisah. Itu PARTITION BY.`,
  latihan: [
    'Tampilkan setiap mahasiswa beserta nilainya dan rata-rata kelasnya, tanpa GROUP BY.',
    'Ambil dua nilai tertinggi di setiap kelas. Apa yang terjadi kalau ada nilai kembar di posisi kedua?',
    'Buat saldo berjalan untuk setiap rekening secara terpisah.',
    'Tabel kontak punya email yang ditulis dua kali. Tandai baris kembarnya, dan sisakan yang id-nya paling kecil.',
    'Hitung rata-rata bergerak tiga hari dari penjualan harian.'
  ],
  kunciData: `CREATE TABLE nilai (kelas CHAR(1), nama VARCHAR(10), skor INT);
INSERT INTO nilai VALUES ('A','Ani',90),('A','Budi',80),('A','Citra',80),('A','Dodi',70),('B','Eka',75),('B','Fajar',95),('B','Gita',85);
CREATE TABLE mutasi (id INT, rekening CHAR(2), jumlah INT);
INSERT INTO mutasi VALUES (1,'R1',500),(2,'R2',300),(3,'R1',-200),(4,'R2',100),(5,'R1',50);
CREATE TABLE kontak (id INT, email VARCHAR(20));
INSERT INTO kontak VALUES (1,'ani@contoh.test'),(2,'budi@contoh.test'),(3,'ani@contoh.test'),(4,'citra@contoh.test'),(5,'budi@contoh.test');
CREATE TABLE harian (tanggal DATE, omzet INT);
INSERT INTO harian VALUES ('2026-03-01',100),('2026-03-02',130),('2026-03-03',160),('2026-03-04',100),('2026-03-05',190);`,
  kunci: [
    {
      petunjuk: 'Rata-rata dengan OVER, dipisah per kelas.',
      bahasa: 'sql',
      kode: `SELECT kelas, nama, skor, ROUND(AVG(skor) OVER (PARTITION BY kelas), 1) AS rata_kelas
FROM nilai
ORDER BY kelas, skor DESC, nama;`,
      keluaran: `+-------+-------+------+------------+
| kelas | nama  | skor | rata_kelas |
+-------+-------+------+------------+
| A     | Ani   |   90 |       80.0 |
| A     | Budi  |   80 |       80.0 |
| A     | Citra |   80 |       80.0 |
| A     | Dodi  |   70 |       80.0 |
| B     | Fajar |   95 |       85.0 |
| B     | Gita  |   85 |       85.0 |
| B     | Eka   |   75 |       85.0 |
+-------+-------+------+------------+`,
      catatan: 'Ketujuh barisnya tetap ada. Dengan GROUP BY hanya tersisa dua baris, satu untuk setiap kelas.'
    },
    {
      petunjuk: 'Hitung peringkatnya di CTE, lalu saring di luar. Coba RANK dan ROW_NUMBER.',
      bahasa: 'sql',
      kode: `WITH urut AS (
  SELECT kelas, nama, skor,
         RANK() OVER (PARTITION BY kelas ORDER BY skor DESC) AS posisi,
         ROW_NUMBER() OVER (PARTITION BY kelas ORDER BY skor DESC, nama) AS nomor
  FROM nilai
)
SELECT * FROM urut WHERE posisi <= 2 ORDER BY kelas, nomor;`,
      keluaran: `+-------+-------+------+--------+-------+
| kelas | nama  | skor | posisi | nomor |
+-------+-------+------+--------+-------+
| A     | Ani   |   90 |      1 |     1 |
| A     | Budi  |   80 |      2 |     2 |
| A     | Citra |   80 |      2 |     3 |
| B     | Fajar |   95 |      1 |     1 |
| B     | Gita  |   85 |      2 |     2 |
+-------+-------+------+--------+-------+`,
      catatan: `Budi dan Citra sama-sama di posisi 2, jadi kelas A mengeluarkan **tiga** orang.

Kalau jumlahnya harus tepat dua, saring dengan \`nomor <= 2\`. Tetapi berarti Citra tersingkir hanya karena abjad. Untuk beasiswa, itu tidak adil. Tanyakan dulu aturannya.`
    },
    {
      petunjuk: 'SUM dengan PARTITION BY rekening dan ORDER BY id.',
      bahasa: 'sql',
      kode: `SELECT id, rekening, jumlah,
       SUM(jumlah) OVER (PARTITION BY rekening ORDER BY id) AS saldo
FROM mutasi
ORDER BY rekening, id;`,
      keluaran: `+------+----------+--------+-------+
| id   | rekening | jumlah | saldo |
+------+----------+--------+-------+
|    1 | R1       |    500 |   500 |
|    3 | R1       |   -200 |   300 |
|    5 | R1       |     50 |   350 |
|    2 | R2       |    300 |   300 |
|    4 | R2       |    100 |   400 |
+------+----------+--------+-------+`,
      catatan: `Saldonya mulai dari nol lagi di R2. Karena \`id\` unik, tidak ada baris yang dihitung sekaligus.`
    },
    {
      petunjuk: 'Beri nomor di dalam setiap email, urut dari id terkecil.',
      bahasa: 'sql',
      kode: `SELECT id, email, IF(nomor = 1, 'simpan', 'kembar') AS tanda
FROM (
  SELECT id, email, ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS nomor
  FROM kontak
) AS k
ORDER BY id;

DELETE FROM kontak
WHERE id IN (
  SELECT id FROM (
    SELECT id, ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS nomor FROM kontak
  ) AS k
  WHERE nomor > 1
);
SELECT * FROM kontak ORDER BY id;`,
      keluaran: `+------+-------------------+--------+
| id   | email             | tanda  |
+------+-------------------+--------+
|    1 | ani@contoh.test   | simpan |
|    2 | budi@contoh.test  | simpan |
|    3 | ani@contoh.test   | kembar |
|    4 | citra@contoh.test | simpan |
|    5 | budi@contoh.test  | kembar |
+------+-------------------+--------+
+------+-------------------+
| id   | email             |
+------+-------------------+
|    1 | ani@contoh.test   |
|    2 | budi@contoh.test  |
|    4 | citra@contoh.test |
+------+-------------------+`,
      catatan: `Lihat dulu hasil SELECT-nya sebelum menghapus. Setelah bersih, pasang \`UNIQUE\` di kolom email supaya tidak terulang.`
    },
    {
      petunjuk: 'Bingkainya dua baris sebelumnya sampai baris ini.',
      bahasa: 'sql',
      kode: `SELECT tanggal, omzet,
       ROUND(AVG(omzet) OVER (ORDER BY tanggal ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1) AS rata3
FROM harian
ORDER BY tanggal;`,
      keluaran: `+------------+-------+-------+
| tanggal    | omzet | rata3 |
+------------+-------+-------+
| 2026-03-01 |   100 | 100.0 |
| 2026-03-02 |   130 | 115.0 |
| 2026-03-03 |   160 | 130.0 |
| 2026-03-04 |   100 | 130.0 |
| 2026-03-05 |   190 | 150.0 |
+------------+-------+-------+`,
      catatan: `Dua baris pertama dihitung dari satu dan dua hari saja, karena belum ada tiga hari. Kalau itu menyesatkan, kosongkan hasilnya di laporan.

\`ROWS\` menghitung **baris**, bukan hari. Kalau ada tanggal yang hilang, lengkapi dulu tanggalnya.`
    }
  ]
});
