/* ============================================================
   rust.js — belajar bahasa Rust

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Rust TIDAK ada di mata kuliah mana pun. Jalur ini dibuat untuk
   belajar bahasa pemrograman di luar kurikulum. Rujukannya:

     - The Rust Programming Language (buku resmi)
     - Rust by Example dan dokumentasi pustaka standar
     - The Rustonomicon, untuk batas-batas kode unsafe

   Rust tidak terpasang di komputer ini. Semua program dijalankan
   di Rust Playground resmi (rustc 1.101.0, edisi 2024, mode
   debug), dan isi `output` disalin dari sana. Pesan galat di
   bagian Bedah juga asli dari kompilatornya, hanya dipendekkan.

   Kode proyek lama yang dibahas TIDAK ditulis ulang di tugas
   aslinya; perbandingannya dibuat untuk catatan ini.
   ============================================================ */

TOPICS.push({
  id: 'rust-mulai',
  judul: 'Mulai dengan Rust & Cargo',
  kategori: 'rust',
  tag: ['rust', 'cargo', 'variabel', 'mut', 'overflow', 'ungkapan', 'utf-8'],
  ringkas: 'Rust menolak banyak kesalahan sebelum programnya berjalan. Variabel tetap kecuali diminta berubah, dan angka yang tidak muat tidak pernah diam-diam salah.',

  fungsi: `**Menulis program secepat C++, tanpa sebagian besar bug memorinya.**

Terpakai di:

- **Sistem** — sebagian kernel Linux, Android, dan Windows
- **Alat baris perintah** — pencari teks \`ripgrep\`
- **Web** — server cepat, dan kode yang berjalan di peramban lewat WebAssembly
- **Tertanam** — mikrokontroler tanpa sistem operasi`,

  feynman: {
    inti: `Ada dua macam guru. Yang pertama membiarkanmu mengumpulkan tugas yang salah, dan kamu baru tahu saat nilai keluar. Yang kedua membaca di sebelahmu dan berkata, "Baris tiga keliru, coba lihat lagi."

Guru kedua **menyebalkan** di minggu pertama. Kamu merasa tidak bisa menulis apa-apa.

Kompilator Rust adalah guru kedua. Bedanya dengan kompilator lain: ia menunjuk tempatnya, menjelaskan sebabnya, dan sering menuliskan perbaikannya. Belajar Rust sebagian besar adalah belajar **membaca** pesan itu.`,
    istilah: [
      { awam: 'alat membuat, menjalankan, dan menguji proyek', teknis: '`cargo`' },
      { awam: 'paket yang bisa dipasang', teknis: 'crate' },
      { awam: 'variabel yang boleh berubah', teknis: '`mut`' },
      { awam: 'nama lama dipakai lagi untuk nilai baru', teknis: 'shadowing' },
      { awam: 'program berhenti karena keadaan yang tidak bisa diteruskan', teknis: 'panic' }
    ],
    uji: [
      'Kenapa `let berat = 3; berat += 1;` ditolak?',
      'Apa yang terjadi kalau 255 bertipe `u8` ditambah 1?',
      'Kenapa panjang teks bisa berbeda dari jumlah hurufnya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat proyek dengan Cargo, memilih tipe angka, dan membaca pesan galat kompilator.',
    alat: ['`rustup` dan Cargo', 'VS Code dengan rust-analyzer', 'Rust Playground di peramban'],
    langkah: [
      { judul: 'Coba tanpa memasang',
        isi: `Buka Rust Playground dan tekan Run.` },
      { judul: 'Pasang',
        isi: `Ikuti rustup.rs. Di Windows, ia juga meminta alat bangun C++ dari Microsoft.` },
      { judul: 'Buat proyek',
        isi: `\`cargo new belajar\`, lalu \`cargo run\` di dalamnya.` },
      { judul: 'Pakai pemeriksa cepat',
        isi: `\`cargo check\` lebih cepat karena tidak membuat berkas jadi.` },
      { judul: 'Rapikan',
        isi: `\`cargo fmt\` untuk bentuk, \`cargo clippy\` untuk saran.` }
    ],
    cek: [
      'Tidak ada `mut` yang tidak perlu',
      'Tipe angka cukup untuk nilai terbesarnya',
      'Pesan galat pertama dibaca sampai habis',
      'Tidak ada peringatan yang dibiarkan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — tiga kilogram yang tidak boleh menjadi empat',

  konsep: `
**Dari bahasa yang sudah kukenal**

| | C++ | Python | Rust |
|---|---|---|---|
| tetap atau berubah | berubah, kecuali \`const\` | berubah | tetap, kecuali \`mut\` |
| memori | dilepas sendiri olehmu atau RAII | pengumpul sampah | aturan kepemilikan |
| tidak ada nilai | \`nullptr\` | \`None\` | \`Option\` |
| galat | exception | exception | \`Result\` |

**Tipe angka**

Nama tipenya menyebut ukurannya: \`i32\` bertanda 32 bit, \`u8\` tanpa tanda 8 bit, \`f64\` pecahan. \`usize\` dipakai untuk indeks. Tidak ada perubahan tipe otomatis; pakai \`as\` atau \`try_from\`.

Kalau hasilnya tidak muat, mode debug **berhenti** (panic). Mode rilis berputar kembali ke nol. Kalau kamu sudah menduganya, sebutkan maunya: \`checked_\`, \`wrapping_\`, atau \`saturating_\`.

**Pernyataan dan ungkapan**

Hampir semua blok punya nilai. Baris terakhir **tanpa titik koma** adalah nilainya. Karena itu \`if\` bisa langsung mengisi variabel, dan Rust tidak punya operator \`?:\`.

**Teks**

\`String\` menyimpan UTF-8. \`len()\` menghitung byte, dan \`teks[0]\` ditolak karena huruf tidak selalu satu byte. Telusuri dengan \`chars()\`.

**Tanda seru**

\`println!\` adalah makro: ia memeriksa teks formatnya saat kompilasi, jadi kurung kurawal yang kelebihan menjadi galat, bukan kejutan.
`,

  logicSyntax: [
    {
      bahasa: 'rust',
      kode: String.raw`let berat = 3;
berat += 1;

// error[E0384]: cannot assign twice to immutable variable 'berat'
// help: consider making this binding mutable
//     let mut berat = 3;
//         +++`,
      penjelasan: `
Kode di atas **ditolak**. Perhatikan bagian \`help\`: perbaikannya sudah dituliskan.

**Bagian 1**: \`total\` mula-mula angka, lalu dibuat ulang sebagai teks. Itu shadowing, bukan mengubah.

**Bagian 2**: 72⁸ tidak muat di 32 bit. Hasilnya \`None\`, bukan angka yang salah.

**Bagian 3**: \`loop\` mengembalikan 1186 lewat \`break\`.

**Bagian 4**: \`0..5\` tidak memuat 5, \`0..=5\` memuatnya. Label \`'luar\` menghentikan kedua perulangan.

**Bagian 5**: mengambil indeks 3 dengan \`get\` memberi \`None\`. Dengan \`suhu[3]\` program berhenti dengan pesan jelas; di C, ia membaca memori orang lain.

**Bagian 6**: "kafé ☕" terdiri dari 6 karakter tetapi 9 byte.
`
    }
  ],

  kode: {
    rust: String.raw`// Dasar Rust: tetapan, tipe angka, ungkapan,
// perulangan, dan teks.

fn luas(panjang: f64, lebar: f64) -> f64 {
    panjang * lebar // tanpa titik koma: inilah nilai kembaliannya
}

fn main() {
    println!("1) Tetap, kecuali diminta berubah");
    let harga = 7000;
    let mut berat = 3;
    berat += 1;
    let total = harga * berat;
    let total = format!("Rp{total}"); // nama sama, tipe baru
    println!("   {berat} kg -> {total}, luas {:.1}", luas(2.5, 4.0));

    println!("\n2) Angka yang tidak muat");
    let penuh: u8 = 255;
    println!("   checked_add    : {:?}", penuh.checked_add(1));
    println!("   wrapping_add   : {}", penuh.wrapping_add(1));
    println!("   saturating_add : {}", penuh.saturating_add(1));
    println!("   72^8 sebagai u32: {:?}", 72u32.checked_pow(8));
    println!("   72^8 sebagai u64: {:?}", 72u64.checked_pow(8));

    println!("\n3) Hampir semuanya menghasilkan nilai");
    let nilai = 84;
    let huruf = if nilai >= 80 { 'A' } else { 'B' };
    let mut n = 27;
    let mut langkah = 0;
    let puncak = loop {
        langkah += 1;
        n = if n % 2 == 0 { n / 2 } else { 3 * n + 1 };
        if n > 1000 {
            break n; // loop pun mengembalikan nilai
        }
    };
    println!("   huruf {huruf}, lewat 1000 di {puncak}, langkah {langkah}");

    println!("\n4) Rentang dan keluar dari dua perulangan");
    let a: Vec<i32> = (0..5).collect();
    let b: Vec<i32> = (0..=5).collect();
    println!("   0..5 = {a:?}, 0..=5 = {b:?}");
    'luar: for x in 1.. {
        for y in 1..x {
            if x * x + y * y == 25 * 25 {
                println!("   {x}^2 + {y}^2 = 25^2");
                break 'luar;
            }
        }
    }

    println!("\n5) Batas array selalu diperiksa");
    let suhu = [36.6, 37.1, 38.4];
    println!("   suhu.get(1) = {:?}", suhu.get(1));
    println!("   suhu.get(3) = {:?}", suhu.get(3));

    println!("\n6) Teks adalah UTF-8");
    let kata = "kafé ☕";
    println!("   {} byte, {} karakter", kata.len(), kata.chars().count());
    let balik: String = kata.chars().rev().collect();
    println!("   dibalik: {balik}");
}`
  },

  output: `1) Tetap, kecuali diminta berubah
   4 kg -> Rp28000, luas 10.0

2) Angka yang tidak muat
   checked_add    : None
   wrapping_add   : 0
   saturating_add : 255
   72^8 sebagai u32: None
   72^8 sebagai u64: Some(722204136308736)

3) Hampir semuanya menghasilkan nilai
   huruf A, lewat 1000 di 1186, langkah 36

4) Rentang dan keluar dari dua perulangan
   0..5 = [0, 1, 2, 3, 4], 0..=5 = [0, 1, 2, 3, 4, 5]
   20^2 + 15^2 = 25^2

5) Batas array selalu diperiksa
   suhu.get(1) = Some(37.1)
   suhu.get(3) = None

6) Teks adalah UTF-8
   9 byte, 6 karakter
   dibalik: ☕ éfak`,

  proyek: [
    {
      nama: 'Satu miliar yang masuk akal, dan salah (tugas Matematika Diskrit)',
      isi: `Laporan kelompokku menghitung banyaknya sandi 8 karakter dari 72 pilihan: 72⁸ = 722.204.136.308.736. Bagian 2 menghitungnya lagi di Rust, dan hasilnya sama.

Yang menarik adalah tipe 32 bit. Di C++, kalau hitungan ini disimpan di \`unsigned int\`, hasilnya **1.090.519.040**. Tidak ada peringatan saat berjalan. Dan angkanya terlihat masuk akal: satu miliar kemungkinan, "lumayan banyak". Padahal yang benar lebih dari enam ratus ribu kali lebih besar.

| Cara | Jawaban |
|---|---|
| C++ \`unsigned int\` | 1.090.519.040 |
| Rust \`u32\`, dikalikan biasa, mode debug | berhenti dengan pesan |
| Rust \`checked_pow\` | \`None\` |
| Rust \`u64\` | 722.204.136.308.736 |

Aku lebih takut pada baris pertama daripada baris kedua. Program yang berhenti memberitahuku ada masalah. Angka yang masuk akal tidak.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menambahkan `mut` di mana-mana supaya diam',
      kenapa: 'Kehilangan petunjuk mana yang berubah.',
      benar: 'Tambahkan hanya saat kompilator memintanya.'
    },
    {
      salah: 'Menaruh titik koma di baris terakhir fungsi',
      kenapa: 'Fungsinya mengembalikan kosong dan ditolak.',
      benar: 'Hapus titik komanya.'
    },
    {
      salah: 'Memakai `as` untuk mengecilkan angka',
      kenapa: 'Angkanya dipotong diam-diam.',
      benar: 'Pakai `try_from` dan tangani gagalnya.'
    },
    {
      salah: 'Mengukur kecepatan dengan `cargo run`',
      kenapa: 'Mode debug bisa puluhan kali lebih lambat.',
      benar: 'Pakai `cargo run --release`.'
    }
  ],

  analogi: `Kunci torsi di bengkel. Kunci biasa membiarkanmu memutar sampai bautnya patah. Kunci torsi berbunyi "klik" dan berhenti. Awalnya terasa menghalangi; setelah satu baut patah, terasa seperti teman.`,

  latihan: [
    'Ubah Bagian 3 supaya menghitung langkah sampai angka 1.',
    'Hitung 20! dengan `u32`, `u64`, dan `u128` memakai `checked_mul`.',
    'Tulis fungsi yang mengubah Celsius ke Fahrenheit tanpa kata `return`.',
    'Hapus satu `mut` di contoh dan baca pesannya sampai habis.'
  ]
});

TOPICS.push({
  id: 'rust-kepemilikan',
  judul: 'Kepemilikan (Ownership)',
  kategori: 'rust',
  tag: ['rust', 'ownership', 'move', 'clone', 'copy', 'drop', 'memori'],
  ringkas: 'Setiap nilai punya tepat satu pemilik. Saat pemiliknya selesai, nilainya dibebaskan. Dari satu aturan ini hilang kebocoran biasa, pembebasan ganda, dan penunjuk ke memori mati.',

  fungsi: `**Mengurus memori tanpa \`free\` dan tanpa pengumpul sampah.**

Terpakai di:

- **Memori** — dibebaskan tepat waktu tanpa ditulis
- **Berkas dan sambungan** — tertutup sendiri
- **Kunci** — terlepas sendiri di ujung blok
- **Desain** — tanda tangan fungsi menyebut siapa yang bertanggung jawab`,

  feynman: {
    inti: `Ada satu buku catatan. Kalau kamu **memberikannya** kepada teman, kamu tidak bisa lagi membacanya. Bukunya hanya satu, dan sekarang ada di rumahnya.

Kalau temanmu pindah rumah, buku itu dibuang bersama barang lain. Kamu tidak perlu mengingatkannya, dan tidak mungkin dua orang membuang buku yang sama.

Kalau kamu ingin keduanya punya, **fotokopi**. Itu butuh waktu dan kertas, jadi kamu harus memintanya dengan jelas.

Itulah kepemilikan: diberikan, dibuang bersama pemiliknya, atau difotokopi atas permintaan.`,
    istilah: [
      { awam: 'memberikan nilai kepada pemilik baru', teknis: 'move' },
      { awam: 'menyalin isinya secara utuh', teknis: '`clone()`' },
      { awam: 'nilai kecil yang disalin otomatis', teknis: '`Copy`' },
      { awam: 'yang dijalankan saat nilai dibebaskan', teknis: '`Drop`' },
      { awam: 'daerah berlakunya sebuah nama', teknis: 'scope' }
    ],
    uji: [
      'Kenapa sebuah `String` tidak bisa dipakai lagi setelah diberikan ke fungsi?',
      'Kenapa angka masih bisa dipakai?',
      'Kapan tepatnya sebuah nilai dibebaskan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menebak kapan nilai berpindah, disalin, atau dibebaskan, dan memperbaiki galat E0382.',
    alat: ['Rust Playground', 'Kertas untuk menggambar pemiliknya'],
    langkah: [
      { judul: 'Tandai pemiliknya',
        isi: `Untuk setiap nilai, satu nama.` },
      { judul: 'Ikuti perpindahannya',
        isi: `Setiap \`=\` dan setiap pemanggilan fungsi.` },
      { judul: 'Cari ujung bloknya',
        isi: `Di sana nilainya dibebaskan.` },
      { judul: 'Tanya: perlu dimiliki?',
        isi: `Kalau hanya membaca, pinjamkan saja.` },
      { judul: 'Baru pertimbangkan menyalin',
        isi: `Setelah tahu kenapa perlu dua.` }
    ],
    cek: [
      'Tidak ada `clone()` yang hanya untuk mendiamkan kompilator',
      'Fungsi yang hanya membaca tidak meminta kepemilikan',
      'Aku tahu di baris mana setiap berkas tertutup',
      'Tidak ada variabel yang hidup lebih lama dari perlunya'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — teks yang sudah diberikan lalu dicari lagi',

  konsep: `
**Tiga aturan**

- Setiap nilai punya satu pemilik
- Hanya satu pada satu waktu
- Saat pemiliknya keluar dari bloknya, nilainya dibebaskan

**Pindah atau salin**

| Tipe | Saat \`let b = a\` |
|---|---|
| angka, bool, char | disalin, \`a\` tetap ada |
| \`String\`, \`Vec\`, \`Box\` | pindah, \`a\` tidak bisa dipakai |
| struct buatanmu | pindah, kecuali diberi \`Copy\` |

Pindah itu **murah**. \`String\` di tumpukan hanya 24 byte: alamat, panjang, dan kapasitas. Itu saja yang disalin; isinya tetap di tempat. Lalu pemilik lama dinyatakan tidak berlaku, supaya tidak ada dua yang membebaskannya.

**Dibandingkan C++**

C++ punya \`std::move\`, tetapi nama lamanya masih bisa dipakai, dan isinya tidak bisa ditebak. Di Rust pemakaian itu ditolak saat kompilasi.

**Drop**

Dijalankan sendiri, dalam urutan **terbalik** dari pembuatannya. Berkas ditutup dan kunci dilepas dengan cara yang sama, jadi tidak ada \`close()\` yang terlupa.

**Yang tidak dijamin**

Kebocoran memori masih mungkin, misalnya lewat lingkaran \`Rc\` di topik Penunjuk Cerdas. Yang dijamin adalah tidak ada pemakaian memori mati.
`,

  logicSyntax: [
    {
      bahasa: 'rust',
      kode: String.raw`let nama = String::from("Rust");
cetak(nama);          // nama diberikan
println!("{nama}");

// error[E0382]: borrow of moved value: 'nama'
//     cetak(nama);
//           ---- value moved here
//     println!("{nama}");
//                ^^^^ value borrowed here after move
// note: consider changing this parameter type in function 'cetak'
//       to borrow instead if owning the value isn't necessary`,
      penjelasan: `
Kode di atas **ditolak**. Saran pertamanya bukan menyalin, melainkan bertanya apakah \`cetak\` memang perlu memiliki teks itu.

**Bagian 1**: yang dibuat terakhir dibebaskan pertama.

**Bagian 2**: nilai 3 dibebaskan di dalam \`telan\`, **sebelum** kembali ke main.

**Bagian 3**: setelah dipindah, isi teksnya masih di alamat yang sama. Setelah \`clone\`, alamatnya berbeda.

**Bagian 5**: menghapus yang pertama langsung membebaskannya. Dua sisanya dibebaskan saat main selesai, tanpa satu baris pun yang memintanya.
`
    }
  ],

  kode: {
    rust: String.raw`// Kepemilikan: setiap nilai punya satu pemilik,
// dan hilang saat pemiliknya selesai.

struct Simpul(i32);

impl Drop for Simpul {
    fn drop(&mut self) {
        println!("      ({} dibebaskan)", self.0);
    }
}

fn telan(s: Simpul) {
    println!("   telan menerima {}", s.0);
} // s habis masa berlakunya di sini

fn alamat(s: &String) -> *const u8 {
    s.as_ptr()
}

fn main() {
    println!("1) Dibebaskan sendiri di ujung blok");
    {
        let _a = Simpul(1);
        let _b = Simpul(2);
        println!("   masih di dalam blok");
    }
    println!("   sudah di luar blok");

    println!("\n2) Memberikan berarti melepaskan");
    let c = Simpul(3);
    telan(c);
    // println!("{}", c.0);  <- ditolak: c sudah diberikan
    println!("   kembali di main");

    println!("\n3) Pindah tidak menyalin isinya");
    let teks = String::from("catatan kuliah");
    let sebelum = alamat(&teks);
    let pindah = teks;
    println!("   dipindah: alamat isi sama = {}", sebelum == alamat(&pindah));
    let salinan = pindah.clone();
    println!("   clone   : alamat isi sama = {}", sebelum == alamat(&salinan));
    println!("   String di tumpukan hanya {} byte", size_of::<String>());

    println!("\n4) Angka cukup disalin (Copy)");
    let x = 5;
    let y = x;
    println!("   x = {x}, y = {y}, dua-duanya masih boleh dipakai");

    println!("\n5) Rantai 10, 12, 15 dari praktikum C");
    let mut rantai = vec![Simpul(10), Simpul(12), Simpul(15)];
    println!("   hapus yang pertama:");
    rantai.remove(0);
    let sisa: Vec<i32> = rantai.iter().map(|s| s.0).collect();
    println!("   sisa {sisa:?}, main selesai");
}`
  },

  output: `1) Dibebaskan sendiri di ujung blok
   masih di dalam blok
      (2 dibebaskan)
      (1 dibebaskan)
   sudah di luar blok

2) Memberikan berarti melepaskan
   telan menerima 3
      (3 dibebaskan)
   kembali di main

3) Pindah tidak menyalin isinya
   dipindah: alamat isi sama = true
   clone   : alamat isi sama = false
   String di tumpukan hanya 24 byte

4) Angka cukup disalin (Copy)
   x = 5, y = 5, dua-duanya masih boleh dipakai

5) Rantai 10, 12, 15 dari praktikum C
   hapus yang pertama:
      (10 dibebaskan)
   sisa [12, 15], main selesai
      (12 dibebaskan)
      (15 dibebaskan)`,

  proyek: [
    {
      nama: 'Dua simpul yang tidak pernah kubebaskan (Praktikum Struktur Data, pertemuan 4)',
      isi: `Di praktikum aku membuat rantai 10, 12, 15 dalam C dengan \`malloc\`, lalu menghapus yang pertama dengan \`free\`. Programnya benar dan sudah kubahas di Struktur Data.

Bagian 5 membuat rantai yang sama di Rust, dan setiap simpul **melapor** saat dibebaskan. Laporannya tiga baris: 10, 12, 15. Lalu aku membuka lagi kode C-ku dan menghitung \`free\`-nya: hanya **satu** yang dijalankan. Simpul 12 dan 15 tidak pernah dibebaskan.

Tidak ada akibatnya, karena program langsung selesai dan sistem operasi mengambil semuanya kembali. Tetapi kalau rantai itu dibuat di dalam server yang berjalan sebulan, setiap permintaan meninggalkan dua simpul.

Kodeku lolos penilaian, hasilnya benar, dan tidak ada peringatan. Aku baru melihat kebocorannya setelah menulisnya di bahasa yang tidak memberiku cara untuk lupa.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menambahkan `clone()` setiap kali ditolak',
      kenapa: 'Program lambat dan masalahnya tidak dipahami.',
      benar: 'Coba pinjamkan dengan `&` lebih dulu.'
    },
    {
      salah: 'Mengira pindah berarti menyalin seluruh isi',
      kenapa: 'Menghindari hal yang sebenarnya murah.',
      benar: 'Yang disalin hanya 24 byte kepalanya.'
    },
    {
      salah: 'Meminta `String` di fungsi yang hanya membaca',
      kenapa: 'Pemanggil kehilangan teksnya.',
      benar: 'Minta `&str`.'
    },
    {
      salah: 'Memberi `Copy` pada struct besar',
      kenapa: 'Setiap pemakaian menyalin semuanya diam-diam.',
      benar: 'Pakai hanya untuk nilai kecil seperti titik atau warna.'
    }
  ],

  analogi: `Kunci kamar kos. Hanya ada satu, dan siapa yang memegangnya bertanggung jawab mengunci saat pergi. Kalau kuncinya sudah kamu serahkan, tidak ada gunanya berdiri di depan pintu dan bersikeras itu kamarmu.`,

  latihan: [
    'Tebak urutan "dibebaskan" kalau tiga `Simpul` dibuat di dua blok bersarang, lalu jalankan.',
    'Perbaiki kode di Bedah dengan dua cara: meminjam dan menyalin.',
    'Buat fungsi yang menerima `Vec`, menambah satu angka, dan mengembalikannya.',
    'Cari satu program C lamamu dan hitung `malloc` serta `free`-nya.'
  ]
});

TOPICS.push({
  id: 'rust-meminjam',
  judul: 'Meminjam & Masa Berlaku',
  kategori: 'rust',
  tag: ['rust', 'borrow', 'reference', 'lifetime', 'slice', 'mutable', 'borrow checker'],
  ringkas: 'Boleh banyak yang membaca, atau satu yang menulis, tidak pernah bersamaan. Aturan ini menghapus satu keluarga bug yang di bahasa lain baru muncul saat program berjalan.',

  fungsi: `**Memakai nilai tanpa mengambilnya, dengan jaminan nilainya tidak berubah atau hilang di tengah jalan.**

Terpakai di:

- **Fungsi yang hanya membaca** — hampir semua fungsi
- **Mengubah di tempat** — mengurutkan, mengisi
- **Potongan teks dan array** — tanpa menyalin
- **Konkurensi** — aturan yang sama mencegah balapan data`,

  feynman: {
    inti: `Papan pengumuman di kampus. Seratus orang boleh **membacanya** bersamaan, dan tidak ada masalah.

Kalau petugas mau **mengganti isinya**, ia meminta semua orang mundur dulu. Kalau tidak, seseorang akan mencatat separuh pengumuman lama dan separuh yang baru.

Rust memberlakukan aturan itu untuk setiap nilai, dan memeriksanya sebelum program berjalan.

Aturan kedua: kamu tidak boleh memegang catatan "lihat papan di lantai dua" kalau lantai duanya **sudah dibongkar**.`,
    istilah: [
      { awam: 'melihat tanpa memiliki', teknis: '`&T` (pinjaman bersama)' },
      { awam: 'satu-satunya yang boleh mengubah', teknis: '`&mut T` (pinjaman eksklusif)' },
      { awam: 'melihat sebagian deret', teknis: 'slice' },
      { awam: 'berapa lama sebuah pinjaman sah', teknis: 'lifetime' },
      { awam: 'bagian kompilator yang memeriksanya', teknis: 'borrow checker' }
    ],
    uji: [
      'Kenapa menambah isi `Vec` sambil menelusurinya ditolak?',
      'Apa arti `\'a` pada tanda tangan fungsi?',
      'Kapan sebuah pinjaman selesai?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih antara meminjam, meminjam untuk mengubah, dan memiliki, serta membaca galat E0502 dan E0597.',
    alat: ['Rust Playground', 'rust-analyzer, yang menampilkan tipe setiap variabel'],
    langkah: [
      { judul: 'Mulai dari pinjaman biasa',
        isi: `Naikkan ke \`&mut\` kalau memang mengubah.` },
      { judul: 'Persempit pinjamannya',
        isi: `Pinjam selambat dan selepas mungkin.` },
      { judul: 'Terima potongan',
        isi: `\`&[T]\` dan \`&str\` menerima lebih banyak jenis masukan.` },
      { judul: 'Pisahkan membaca dan menulis',
        isi: `Kumpulkan dulu, ubah kemudian.` },
      { judul: 'Tulis masa berlaku kalau diminta',
        isi: `Biasanya kompilator menebaknya sendiri.` }
    ],
    cek: [
      'Fungsi menerima `&str`, bukan `&String`',
      'Tidak ada `&mut` untuk fungsi yang hanya membaca',
      'Struct yang meminjam tidak disimpan lama',
      'Aku bisa menunjuk baris terakhir setiap pinjaman'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — daftar yang tumbuh saat sedang ditelusuri',

  konsep: `
**Aturannya**

| Yang sedang ada | Boleh menambah pembaca? | Boleh menulis? |
|---|---|---|
| tidak ada pinjaman | ya | ya |
| satu atau lebih \`&\` | ya | tidak |
| satu \`&mut\` | tidak | hanya lewat pinjaman itu |

Pinjaman selesai di **pemakaian terakhirnya**, bukan di ujung blok.

**Bug yang hilang**

Di C++, menambah ke \`vector\` sambil menelusurinya bisa memindahkan seluruh isinya ke tempat baru, dan penelusurnya menunjuk ke memori yang sudah dilepas. Kadang jalan, kadang tidak. Di Rust programnya tidak pernah jadi.

**Terlihat di pemanggilan**

\`urutkan(&mut nilai)\` memberi tahu pembaca bahwa nilainya akan berubah, tanpa membuka fungsinya.

**Masa berlaku**

\`'a\` tidak memperpanjang umur apa pun. Ia hanya **menyatakan hubungan**: "hasil fungsi ini berasal dari a atau b, jadi jangan dipakai setelah salah satunya hilang". Untuk fungsi dengan satu masukan pinjaman, Rust menebaknya sendiri.

**Kalau terasa buntu**

Sering kali aturannya sedang menunjukkan bahwa rancangannya kusut: satu struct dipinjam seluruhnya padahal yang dipakai hanya satu isian. Pecah struct-nya, atau simpan **indeks** alih-alih pinjaman.
`,

  logicSyntax: [
    {
      bahasa: 'rust',
      kode: String.raw`for v in &nilai {
    nilai.push(v * 2);
}
// error[E0502]: cannot borrow 'nilai' as mutable because it is
//               also borrowed as immutable
// help: consider using an index-based loop instead, or collecting
//       modifications into a separate collection

let r;
{
    let dalam = String::from("sebentar");
    r = &dalam;
}
println!("{r}");
// error[E0597]: 'dalam' does not live long enough`,
      penjelasan: `
Kedua potongan di atas **ditolak**. Yang pertama mengubah saat dibaca; yang kedua memegang sesuatu yang sudah dibongkar.

**Bagian 1**: \`jumlah\` meminjam, dan nilainya tetap. \`urutkan\` meminjam untuk mengubah, dan nilainya terurut.

**Bagian 2**: satu fungsi menerima \`Vec\`, array, dan potongan, karena yang diminta hanya \`&[i32]\`.

**Bagian 3**: \`push\` diterima karena \`kecil\` sudah tidak dipakai. Pindahkan pencetakannya ke bawah \`push\`, dan program ditolak.

**Bagian 4**: \`retain\` adalah cara benar untuk menghapus sambil menelusuri.

**Bagian 5**: dua penulis boleh, asalkan terbukti bagiannya tidak bertumpuk.
`
    }
  ],

  kode: {
    rust: String.raw`// Meminjam: banyak pembaca, atau satu penulis,
// tetapi tidak pernah keduanya sekaligus.

fn jumlah(data: &[i32]) -> i32 {
    data.iter().sum() // hanya membaca
}

fn urutkan(data: &mut [i32]) {
    for i in 0..data.len() {
        for j in 1..data.len() - i {
            if data[j - 1] > data[j] {
                data.swap(j - 1, j);
            }
        }
    }
}

fn kata_pertama(teks: &str) -> &str {
    match teks.find(' ') {
        Some(i) => &teks[..i],
        None => teks,
    }
}

/// Hasilnya berlaku selama a DAN b masih ada.
fn terpanjang<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

/// Struct yang meminjam: tidak boleh hidup lebih lama dari teksnya.
struct Kutipan<'a> {
    isi: &'a str,
    baris: usize,
}

fn main() {
    println!("1) Tanda di pemanggilan memberi tahu nasib datamu");
    let mut nilai = vec![64, 34, 25, 12];
    println!("   jumlah(&nilai)      = {}", jumlah(&nilai));
    println!("   setelah dibaca      : {nilai:?}");
    urutkan(&mut nilai);
    println!("   setelah &mut dipakai: {nilai:?}");

    println!("\n2) Potongan: melihat sebagian tanpa menyalin");
    println!("   dua terakhir {:?}", &nilai[2..]);
    println!("   dari vec, array, dan potongan: {} {} {}",
        jumlah(&nilai), jumlah(&[1, 2]), jumlah(&nilai[..1]));
    println!("   kata pertama: {}", kata_pertama("sistem operasi"));

    println!("\n3) Pinjaman selesai saat terakhir dipakai");
    let awal = nilai[0]; // disalin, bukan dipinjam
    let kecil = &nilai[0];
    println!("   terkecil {kecil}"); // terakhir kali dipakai
    nilai.push(99); // jadi menulis lagi sudah boleh
    println!("   {nilai:?}, awal {awal}");

    println!("\n4) Menghapus sambil menelusuri");
    nilai.retain(|&v| v != 34 && v != 64);
    println!("   retain: {nilai:?}");

    println!("\n5) Dua penulis, asalkan bagiannya terpisah");
    let mut kursi = [0; 6];
    let (kiri, kanan) = kursi.split_at_mut(3);
    kiri[0] = 1;
    kanan[0] = 2;
    println!("   {kursi:?}");

    println!("\n6) Masa berlaku");
    let buku = String::from("satu\ndua puluh\ntiga");
    let k = buku.lines().enumerate()
        .map(|(i, isi)| Kutipan { isi, baris: i + 1 })
        .max_by_key(|k| k.isi.len())
        .unwrap();
    println!("   baris {} terpanjang: {}", k.baris, k.isi);
    println!("   {}", terpanjang(k.isi, kata_pertama(&buku)));
}`
  },

  output: `1) Tanda di pemanggilan memberi tahu nasib datamu
   jumlah(&nilai)      = 135
   setelah dibaca      : [64, 34, 25, 12]
   setelah &mut dipakai: [12, 25, 34, 64]

2) Potongan: melihat sebagian tanpa menyalin
   dua terakhir [34, 64]
   dari vec, array, dan potongan: 135 3 12
   kata pertama: sistem

3) Pinjaman selesai saat terakhir dipakai
   terkecil 12
   [12, 25, 34, 64, 99], awal 12

4) Menghapus sambil menelusuri
   retain: [12, 25, 99]

5) Dua penulis, asalkan bagiannya terpisah
   [1, 0, 0, 2, 0, 0]

6) Masa berlaku
   baris 2 terpanjang: dua puluh
   dua puluh`,

  proyek: [
    {
      nama: 'Array yang ikut terurut, kali ini dengan pemberitahuan (Tugas Sorting)',
      isi: `Di tugas sorting C++, aku memanggil \`bubbleSort(arr, n)\` dan array aslinya ikut terurut. Waktu itu hasilnya kebetulan yang kuinginkan, tetapi baris pemanggilannya tidak mengatakan apa-apa tentang itu.

Tiga cara memanggil hal yang sama di Rust:

| Pemanggilan | Yang diketahui pembaca |
|---|---|
| \`jumlah(&nilai)\` | tidak akan berubah |
| \`urutkan(&mut nilai)\` | akan berubah |
| \`simpan(nilai)\` | tidak akan kembali |

Tanpa membuka satu fungsi pun, aku tahu nasib datanya. Di C++ ketiganya bisa ditulis persis sama.

C++ sebenarnya punya \`const\` untuk baris pertama. Bedanya, di sana itu janji yang harus **kuingat** untuk ditulis, dan di sini aku yang harus menulis kalau ingin mengubah.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menerima `&String` atau `&Vec<T>`',
      kenapa: 'Pemanggil dengan potongan tidak bisa memakainya.',
      benar: 'Terima `&str` dan `&[T]`.'
    },
    {
      salah: 'Menyimpan pinjaman di struct yang hidup lama',
      kenapa: 'Masa berlaku menyebar ke mana-mana.',
      benar: 'Simpan nilainya, atau indeksnya.'
    },
    {
      salah: 'Menambah `\'static` supaya diam',
      kenapa: 'Menjanjikan hal yang tidak benar.',
      benar: 'Cari siapa yang seharusnya memiliki nilainya.'
    },
    {
      salah: 'Meminjam seluruh struct untuk satu isian',
      kenapa: 'Isian lain ikut terkunci.',
      benar: 'Pinjam isiannya langsung, atau pecah struct-nya.'
    }
  ],

  analogi: `Dokumen bersama dengan dua tombol: "lihat" dan "ubah". Banyak orang boleh membuka dengan "lihat". Begitu satu orang menekan "ubah", yang lain harus menutupnya dulu. Tidak pernah ada versi yang berubah di tengah kalimat yang sedang kamu baca.`,

  latihan: [
    'Pindahkan `println!` di Bagian 3 ke bawah `push` dan jelaskan pesannya.',
    'Tulis fungsi yang mengembalikan kata terakhir sebagai `&str`.',
    'Perbaiki potongan pertama di Bedah dengan mengumpulkan dulu, lalu `extend`.',
    'Kenapa `terpanjang` perlu `\'a` tetapi `kata_pertama` tidak?'
  ]
});

TOPICS.push({
  id: 'rust-enum-match',
  judul: 'Struct, Enum & Match',
  kategori: 'rust',
  tag: ['rust', 'enum', 'match', 'pattern matching', 'struct', 'exhaustive', 'state'],
  ringkas: 'Enum Rust bisa membawa data yang berbeda untuk setiap kemungkinan, dan match memaksa semuanya ditangani. Keadaan yang mustahil tidak bisa ditulis.',

  fungsi: `**Menggambarkan keadaan dengan tepat, lalu membiarkan kompilator mengingatkan yang terlewat.**

Terpakai di:

- **Status pesanan** — setiap tahap punya datanya sendiri
- **Pesan jaringan** — jenisnya banyak, isinya berbeda
- **Pohon sintaks** — angka, tambah, kali
- **Pengaturan** — pilihan yang terbatas`,

  feynman: {
    inti: `Formulir pendaftaran punya kolom "Nama pasangan" dan "Status: lajang / menikah". Seseorang mengisi **lajang**, lalu menulis nama pasangan. Sekarang mana yang benar?

Formulirnya yang salah, karena mengizinkan hal yang mustahil.

Formulir yang baik hanya memunculkan kolom pasangan **setelah** kamu memilih "menikah". Tidak ada yang perlu diperiksa, karena jawaban anehnya tidak bisa ditulis.

Enum di Rust adalah formulir kedua. Setiap pilihan membawa kolomnya sendiri.`,
    istilah: [
      { awam: 'kumpulan isian bernama', teknis: 'struct' },
      { awam: 'salah satu dari beberapa bentuk', teknis: 'enum' },
      { awam: 'memilih menurut bentuk sekaligus mengambil isinya', teknis: 'pattern matching' },
      { awam: 'semua kemungkinan harus ditangani', teknis: 'exhaustive' },
      { awam: 'mengambil satu kemungkinan saja', teknis: '`if let`' }
    ],
    uji: [
      'Kenapa total pembayaran disimpan di dalam `Selesai`, bukan di `Pesanan`?',
      'Apa yang terjadi pada semua `match` saat satu kemungkinan ditambahkan?',
      'Kapan memakai `_` berbahaya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang enum untuk keadaan, menulis match yang lengkap, dan menghapus pemeriksaan yang tidak perlu lagi.',
    alat: ['rust-analyzer, yang bisa mengisi semua cabang match', 'Diagram keadaan di kertas'],
    langkah: [
      { judul: 'Tulis keadaannya',
        isi: `Satu kemungkinan per keadaan.` },
      { judul: 'Pindahkan datanya ke dalam',
        isi: `Isian yang hanya ada di satu keadaan, taruh di sana.` },
      { judul: 'Tulis match tanpa cabang sisa',
        isi: `Jangan pakai \`_\`. Biarkan kompilator menyebut yang kurang.` },
      { judul: 'Satukan perpindahannya',
        isi: `Satu fungsi \`lanjut\`, bukan tersebar.` },
      { judul: 'Tambah satu keadaan',
        isi: `Ikuti semua galatnya; itulah daftar pekerjaanmu.` }
    ],
    cek: [
      'Tidak ada dua isian yang bisa saling bertentangan',
      '`_` hanya dipakai kalau sisanya memang sama',
      'Perpindahan status ada di satu tempat',
      'Ada uji untuk perpindahan yang dilarang'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — status yang lupa ditangani',

  konsep: `
**Struct dan enum**

Struct berarti "ini **dan** itu". Enum berarti "ini **atau** itu". Hampir semua data bisa disusun dari keduanya.

**Pola**

| Pola | Artinya |
|---|---|
| \`Selesai { total }\` | cocokkan dan ambil isinya |
| \`Selesai { total: 0 }\` | hanya kalau nilainya nol |
| \`n if n > 50\` | dengan syarat tambahan |
| \`Dicuci { .. }\` | isinya tidak penting |
| \`_\` | apa pun sisanya |

Urutan penting: yang pertama cocok yang dipakai.

**Kelengkapan**

Kalau tahap "disetrika" ditambahkan, setiap \`match\` yang belum mengenalnya menjadi galat. Di bahasa lain kamu harus mencari sendiri semua \`if\` dan \`switch\` yang terpengaruh. Memakai \`_\` mematikan bantuan itu.

**Method**

\`impl\` menaruh fungsi pada tipe. \`&self\` membaca, \`&mut self\` mengubah, \`self\` menghabiskan. Yang terakhir berguna: pesanan yang sudah ditutup tidak bisa dipakai lagi.

**Tanpa warisan**

Rust tidak punya kelas induk. Pilihan yang terbatas ditulis sebagai enum; kemampuan bersama ditulis sebagai trait.
`,

  logicSyntax: [
    {
      bahasa: 'rust',
      kode: String.raw`match s {
    Status::Diterima => "antre",
    Status::Selesai => "siap",
}
// error[E0004]: non-exhaustive patterns: 'Status::Dicuci' not covered
// help: ensure that all possible cases are being handled by adding
//       a match arm with a wildcard pattern or an explicit pattern
//         Status::Dicuci => todo!(),`,
      penjelasan: `
Kode di atas **ditolak**, dan yang terlupa disebut namanya.

**Bagian 1**: pesanan berjalan dari diterima sampai diambil. Nomor mesin hanya ada saat dicuci, dan nama pengambil hanya ada saat diambil.

**Bagian 2**: pesanan yang sudah diambil tidak bisa dibatalkan.

**Bagian 3**: tiga cabang untuk satu kemungkinan, dibedakan oleh isinya.

**Bagian 4**: hanya pesanan yang **diambil** yang dihitung sebagai uang masuk. Total di pesanan yang baru selesai tidak ikut.

**Bagian 5**: penunjuk yang mungkin kosong tetap 8 byte, karena alamat nol dipakai sebagai tanda "kosong".
`
    }
  ],

  kode: {
    rust: String.raw`// Struct, enum, dan match: keadaan yang mustahil
// tidak bisa ditulis.

#[derive(Debug, Clone, PartialEq)]
enum Status {
    Diterima,
    Dicuci { mesin: u8 },
    Selesai { total: u32 },
    Diambil { total: u32, oleh: String },
    Batal(String),
}

use Status::*;

#[derive(Debug)]
struct Pesanan {
    kode: u32,
    kg: f64,
    status: Status,
}

impl Pesanan {
    fn baru(kode: u32, kg: f64) -> Self {
        Self { kode, kg, status: Diterima }
    }

    fn lanjut(&mut self) -> bool {
        self.status = match &self.status {
            Diterima => Dicuci { mesin: (self.kode % 3) as u8 + 1 },
            Dicuci { .. } => Selesai { total: (self.kg * 7000.0) as u32 },
            Selesai { total } => Diambil {
                total: *total,
                oleh: "pemilik".to_string(),
            },
            Diambil { .. } | Batal(_) => return false,
        };
        true
    }

    fn batalkan(&mut self, sebab: &str) -> bool {
        let boleh = matches!(self.status, Diterima | Dicuci { .. });
        if boleh {
            self.status = Batal(sebab.to_string());
        }
        boleh
    }
}

fn kabar(s: &Status) -> String {
    match s {
        Diterima => "menunggu giliran".into(),
        Dicuci { mesin } => format!("di mesin {mesin}"),
        Selesai { total: 0 } => "selesai, gratis".into(),
        Selesai { total } if *total > 50_000 => format!("Rp{total}, besar"),
        Selesai { total } => format!("siap diambil, Rp{total}"),
        Diambil { total, oleh } => format!("dibayar Rp{total} oleh {oleh}"),
        Batal(sebab) => format!("batal: {sebab}"),
    }
}

fn main() {
    println!("1) Perjalanan satu pesanan");
    let mut p = Pesanan::baru(7, 3.5);
    loop {
        println!("   {}", kabar(&p.status));
        if !p.lanjut() {
            break;
        }
    }

    println!("\n2) Perpindahan yang tidak masuk akal ditolak");
    println!("   membatalkan yang sudah diambil: {}", p.batalkan("salah"));
    let mut q = Pesanan::baru(8, 9.0);
    println!("   membatalkan yang baru diterima: {}", q.batalkan("pindah"));
    println!("   {q:?}");

    println!("\n3) Pola dengan syarat");
    for total in [0, 24_500, 63_000] {
        println!("   {}", kabar(&Selesai { total }));
    }

    println!("\n4) Ambil satu kemungkinan saja");
    let semua = [p.status, q.status, Selesai { total: 14_000 }, Diterima];
    let mut masuk = 0;
    for s in &semua {
        if let Diambil { total, .. } = s {
            masuk += total;
        }
    }
    println!("   uang yang sudah diterima: Rp{masuk}");

    println!("\n5) Tidak ada biaya tambahan untuk 'mungkin kosong'");
    println!("   &u32 {} byte, Option<&u32> {} byte",
        size_of::<&u32>(), size_of::<Option<&u32>>());
}`
  },

  output: `1) Perjalanan satu pesanan
   menunggu giliran
   di mesin 2
   siap diambil, Rp24500
   dibayar Rp24500 oleh pemilik

2) Perpindahan yang tidak masuk akal ditolak
   membatalkan yang sudah diambil: false
   membatalkan yang baru diterima: true
   Pesanan { kode: 8, kg: 9.0, status: Batal("pindah") }

3) Pola dengan syarat
   selesai, gratis
   siap diambil, Rp24500
   Rp63000, besar

4) Ambil satu kemungkinan saja
   uang yang sudah diterima: Rp24500

5) Tidak ada biaya tambahan untuk 'mungkin kosong'
   &u32 8 byte, Option<&u32> 8 byte`,

  proyek: [
    {
      nama: 'Status batal yang tidak dijaga siapa pun (aplikasi laundry, Manajemen Proyek Informatika)',
      isi: `Aplikasi laundry kelompokku menyimpan status cucian sebagai teks dengan tujuh pilihan, dari diterima sampai dibatalkan. Ada pemeriksaan bagus: status hanya boleh maju. Caranya mencari letak status lama dan baru di sebuah daftar, lalu membandingkannya.

Saat menulis topik ini, aku membaca lagi kodenya dan menemukan bahwa daftar itu hanya berisi **enam** status. "Dibatalkan" tidak ada. Untuk pesanan yang sudah batal, pencariannya mengembalikan \`false\`, dan syaratnya berbunyi "kalau dua-duanya ditemukan **dan** mundur, tolak". Karena tidak ditemukan, penolakannya **dilewati**. Menurut kodenya, pesanan yang batal bisa diubah menjadi "dicuci".

Lalu aku menemukan hal kedua: tidak ada satu tempat pun di aplikasi yang membuat pesanan menjadi batal. Status itu ada di basis data dan ditampilkan di halaman, tetapi tidak bisa dicapai. Jadi celahnya nyata, dan belum bisa disentuh.

Aku membacanya dari kode, belum mencobanya di aplikasi yang berjalan. Dengan \`match\`, cabang "dari dibatalkan" akan diminta kompilator pada hari pertama. Bukan karena aku lebih teliti di Rust, melainkan karena ia tidak menerima jawaban "lupa".`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menulis `_ => {}` supaya cepat selesai',
      kenapa: 'Keadaan baru lolos tanpa ditangani.',
      benar: 'Sebutkan semuanya selama jumlahnya masuk akal.'
    },
    {
      salah: 'Memakai beberapa bool untuk keadaan',
      kenapa: 'Kombinasi mustahil bisa ditulis.',
      benar: 'Satu enum.'
    },
    {
      salah: 'Menyimpan status sebagai `String`',
      kenapa: 'Salah ketik menjadi keadaan baru.',
      benar: 'Ubah menjadi enum begitu datanya masuk.'
    },
    {
      salah: 'Menaruh semua isian di struct luar sebagai `Option`',
      kenapa: 'Setiap pemakai harus memeriksa lagi.',
      benar: 'Pindahkan ke dalam kemungkinan yang memilikinya.'
    }
  ],

  analogi: `Kotak perkakas dengan busa berbentuk. Setiap alat punya lubangnya. Kalau satu lubang kosong, kamu langsung tahu ada yang tertinggal, tanpa perlu mengingat daftarnya.`,

  latihan: [
    'Tambahkan keadaan `Disetrika` dan ikuti semua galatnya.',
    'Buat enum `Bentuk` dengan lingkaran, persegi, dan segitiga, lalu hitung luasnya.',
    'Tulis enum untuk ungkapan `2 + 3 * 4` dan fungsi yang menghitungnya.',
    'Ubah satu `switch` di tugas lamamu menjadi `match`. Adakah yang terlewat?'
  ]
});

TOPICS.push({
  id: 'rust-galat',
  judul: 'Option, Result & Penanganan Galat',
  kategori: 'rust',
  tag: ['rust', 'option', 'result', 'error handling', 'tanda tanya', 'unwrap', 'panic'],
  ringkas: 'Rust tidak punya null dan tidak punya exception. "Tidak ada" dan "gagal" ditulis di tipe hasilnya, sehingga tidak bisa diabaikan tanpa sengaja.',

  fungsi: `**Membuat setiap kemungkinan gagal terlihat di tanda tangan fungsi.**

Terpakai di:

- **Masukan pengguna** — teks yang bukan angka
- **Berkas dan jaringan** — hal yang memang sering gagal
- **Pencarian** — yang dicari mungkin tidak ada
- **Sensor** — tidak ada kabar berbeda dari nol`,

  feynman: {
    inti: `Kamu menyuruh adikmu membeli telur. Ia pulang dengan tangan kosong dan diam saja. Kamu baru tahu saat membuka kulkas besok pagi, dan mengira telurnya **habis dimakan**.

Lain kali ia pulang membawa **kotak tertutup**, dan di atasnya tertulis salah satu dari dua: "berisi telur" atau "gagal: warungnya tutup". Kamu tidak bisa memasak kotak. Kamu harus membukanya dulu, dan saat itu juga kamu tahu.

\`Result\` adalah kotak itu. \`Option\` adalah kotak yang lebih sederhana: ada isinya, atau kosong.`,
    istilah: [
      { awam: 'ada isinya, atau kosong', teknis: '`Option`: `Some` atau `None`' },
      { awam: 'berhasil, atau gagal dengan sebab', teknis: '`Result`: `Ok` atau `Err`' },
      { awam: 'kalau gagal, kembalikan ke pemanggil', teknis: 'operator `?`' },
      { awam: 'paksa buka, berhenti kalau kosong', teknis: '`unwrap()`' },
      { awam: 'galat yang tidak bisa diteruskan', teknis: 'panic' }
    ],
    uji: [
      'Apa beda `Some(0)` dan `None` pada sebuah sensor?',
      'Apa saja yang dilakukan tanda `?`?',
      'Kapan `unwrap()` boleh dipakai?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang tipe galat, meneruskannya dengan tanda tanya, dan memilih kapan program boleh berhenti.',
    alat: ['Crate `thiserror` untuk pustaka', 'Crate `anyhow` untuk aplikasi'],
    langkah: [
      { judul: 'Tulis tipe hasilnya dulu',
        isi: `Apa saja yang bisa gagal?` },
      { judul: 'Beri nama setiap kegagalan',
        isi: `Satu kemungkinan enum untuk setiap sebab.` },
      { judul: 'Teruskan dengan tanda tanya',
        isi: `Yang di tengah tidak perlu menangani.` },
      { judul: 'Tangani di pinggir',
        isi: `Di tempat yang tahu harus berkata apa kepada pengguna.` },
      { judul: 'Cari setiap unwrap',
        isi: `Setiap yang tersisa harus punya alasan.` }
    ],
    cek: [
      'Tidak ada `unwrap()` pada masukan dari luar',
      '"Tidak ada" dan "nol" tidak dicampur',
      'Pesan galat menyebut nilainya',
      'Galat ditangani sekali, tidak dicetak di setiap lapis'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — sensor kosong yang dijumlahkan',

  konsep: `
**Kenapa bukan null**

Di Java, setiap variabel objek mungkin null, dan tipenya tidak memberi tahu. Di Rust \`String\` **selalu** ada isinya. Yang mungkin kosong ditulis \`Option<String>\`, dan kompilator tidak mengizinkanmu memakainya sebelum diperiksa.

**Membuka kotak**

| Cara | Kalau kosong atau gagal |
|---|---|
| \`match\` atau \`if let\` | tentukan sendiri |
| \`?\` | kembalikan ke pemanggil |
| \`unwrap_or(x)\` | pakai pengganti |
| \`map\`, \`and_then\` | dilewati, tetap kosong |
| \`expect("...")\` | berhenti dengan pesan |

**Tanda tanya**

\`teks.parse()?\` berarti: kalau berhasil, ambil angkanya; kalau gagal, ubah galatnya ke tipe yang diminta fungsi ini (lewat \`From\`), lalu kembali sekarang juga. Satu karakter menggantikan lima baris.

**Galat atau panic**

\`Result\` untuk hal yang **wajar** gagal: berkas tidak ada, angka salah ketik. Panic untuk hal yang berarti **programnya salah**: indeks di luar batas. Pengguna tidak boleh bisa memicu panic.

**Bayarannya**

Kode awalnya lebih panjang. Sebagai gantinya, membaca tanda tangan fungsi sudah cukup untuk tahu apakah ia bisa gagal.
`,

  logicSyntax: [
    {
      bahasa: 'rust',
      kode: String.raw`let sensor: Option<i32> = None;
let hijau = 15 + sensor;

// error[E0277]: cannot add 'Option<i32>' to '{integer}'
//     let hijau = 15 + sensor;
//                    ^ no implementation for
//                      '{integer} + Option<i32>'`,
      penjelasan: `
Kode di atas **ditolak**. Di bahasa yang memakai 0 untuk "tidak ada", baris yang sama berjalan dan hasilnya salah.

**Bagian 1**: enam masukan, dan setiap kegagalan menyebut sebabnya. Perhatikan "71" dan "-1": angkanya sah, tetapi di luar batas, jadi galatnya berbeda.

**Bagian 2**: jalan yang kosong mendapat 15 detik. Sensor yang mati mendapat **35** detik, waktu tetap yang aman.

**Bagian 3**: rangkaian berhenti sendiri begitu ada yang kosong.

**Bagian 4**: \`collect\` bisa mengumpulkan daftar hasil menjadi satu hasil. Yang gagal pertama menang.
`
    }
  ],

  kode: {
    rust: String.raw`// Option dan Result: "tidak ada" dan "gagal"
// adalah nilai biasa yang wajib ditangani.
use std::fmt;
use std::num::ParseIntError;

#[derive(Debug, PartialEq)]
enum Galat {
    BukanAngka(ParseIntError),
    DiLuar { nilai: i32, maks: i32 },
}

impl fmt::Display for Galat {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            Galat::BukanAngka(e) => write!(f, "bukan angka ({e})"),
            Galat::DiLuar { nilai, maks } => {
                write!(f, "{nilai} di luar 0 sampai {maks}")
            }
        }
    }
}

impl std::error::Error for Galat {}

impl From<ParseIntError> for Galat {
    fn from(e: ParseIntError) -> Self {
        Galat::BukanAngka(e)
    }
}

fn kendaraan(teks: &str) -> Result<i32, Galat> {
    let nilai: i32 = teks.trim().parse()?; // gagal: langsung kembali
    if !(0..=70).contains(&nilai) {
        return Err(Galat::DiLuar { nilai, maks: 70 });
    }
    Ok(nilai)
}

/// None berarti sensornya tidak menjawab. Itu bukan nol.
fn lama_hijau(utama: Option<i32>) -> i32 {
    match utama {
        Some(n) => 15 + n * 2 / 3,
        None => 35, // waktu tetap yang aman
    }
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    println!("1) Setiap kegagalan punya nama");
    for t in ["42", " 7 ", "71", "-1", "banyak", ""] {
        match kendaraan(t) {
            Ok(n) => println!("   {t:?}: {n} kendaraan"),
            Err(e) => println!("   {t:?}: {e}"),
        }
    }

    println!("\n2) Kosong tidak sama dengan nol");
    for s in [Some(60), Some(0), None] {
        println!("   {s:?} -> hijau {} detik", lama_hijau(s));
    }

    println!("\n3) Merangkai tanpa if bertingkat");
    let nama = ["ana", "budi", "citra"];
    let ke = |i: usize| nama.get(i).map(|n| n.to_uppercase());
    println!("   {:?} {:?}", ke(1), ke(9));
    println!("   {}", ke(9).unwrap_or_else(|| "tidak ada".into()));
    let bagi = |n| Some(n).filter(|n| n % 2 == 0)
        .and_then(|n| 12i32.checked_div(n));
    println!("   {:?}, ganjil {:?}, nol {:?}", bagi(4), bagi(3), bagi(0));

    println!("\n4) Semua berhasil, atau galat pertama");
    let baca = |t: &str| -> Result<Vec<i32>, Galat> {
        t.split(',').map(kendaraan).collect()
    };
    println!("   {:?}", baca("3,5,8"));
    println!("   {}", baca("3,x,99").unwrap_err());
    let sah: Vec<i32> = "3,x,99,8".split(',').flat_map(kendaraan).collect();
    println!("   yang sah saja: {sah:?}");

    println!("\n5) main pun boleh gagal");
    let n = kendaraan("12")?;
    println!("   {n}, lalu selesai dengan Ok");
    Ok(())
}`
  },

  output: `1) Setiap kegagalan punya nama
   "42": 42 kendaraan
   " 7 ": 7 kendaraan
   "71": 71 di luar 0 sampai 70
   "-1": -1 di luar 0 sampai 70
   "banyak": bukan angka (invalid digit found in string)
   "": bukan angka (cannot parse integer from empty string)

2) Kosong tidak sama dengan nol
   Some(60) -> hijau 55 detik
   Some(0) -> hijau 15 detik
   None -> hijau 35 detik

3) Merangkai tanpa if bertingkat
   Some("BUDI") None
   tidak ada
   Some(3), ganjil None, nol None

4) Semua berhasil, atau galat pertama
   Ok([3, 5, 8])
   bukan angka (invalid digit found in string)
   yang sah saja: [3, 8]

5) main pun boleh gagal
   12, lalu selesai dengan Ok`,

  proyek: [
    {
      nama: 'Nol yang berarti "tidak tahu" (proyek Logika Fuzzy)',
      isi: `Di topik Studi Kasus di Pemrograman Sistem Tertanam kuhitung akibat sensor mati pada lampu lalu lintas fuzzy kelompokku: jalur utama berisi 60 kendaraan, sensornya terbaca 0, dan lampu hijaunya turun dari 58,9 menjadi 17,4 detik.

Program Python-nya sebenarnya **rajin** memeriksa. Ada \`try\` untuk teks yang bukan angka, ada pemeriksaan 0 sampai 70, dan ada pesan untuk keduanya. Yang tidak bisa ia bedakan hanya satu: angka 0 yang jujur dan angka 0 dari sensor mati. Keduanya bertipe \`float\`, dan keduanya sah.

Contoh kode topik ini menulis ulang bagian itu. Tidak ada pemeriksaan tambahan; yang berubah **tipenya**. Fungsi \`lama_hijau\` menerima \`Option<i32>\`, dan kompilator menolak kalau cabang \`None\` tidak ditulis. Aku dipaksa menjawab "kalau sensornya mati, berapa detik?" sebelum programnya bisa dijalankan.

Rumusnya kusederhanakan dan bukan hasil fuzzy yang asli. Yang ingin kutunjukkan hanya letak pertanyaannya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai `unwrap()` pada masukan pengguna',
      kenapa: 'Salah ketik mematikan program.',
      benar: 'Pakai `match` atau `?`.'
    },
    {
      salah: 'Mengembalikan -1 atau 0 untuk "tidak ada"',
      kenapa: 'Pemanggil menghitungnya sebagai angka.',
      benar: 'Kembalikan `Option`.'
    },
    {
      salah: 'Mencetak galat lalu meneruskannya',
      kenapa: 'Pesan yang sama muncul tiga kali.',
      benar: 'Teruskan, dan cetak di satu tempat.'
    },
    {
      salah: 'Mengubah semua galat menjadi teks',
      kenapa: 'Pemanggil tidak bisa membedakan sebabnya.',
      benar: 'Pakai enum, dan ubah menjadi teks di ujung.'
    }
  ],

  analogi: `Kiriman paket dengan nota. Di toko yang baik, setiap kotak punya nota: isi lengkap, atau barang ini kosong. Di toko yang buruk, kamu menerima kotak ringan tanpa keterangan dan baru tahu saat ulang tahunnya sudah dimulai.`,

  latihan: [
    'Tambahkan galat `Kosong` untuk teks tanpa isi, terpisah dari bukan angka.',
    'Tulis fungsi yang membaca "3,5,8" dan mengembalikan rata-ratanya. Apa hasilnya untuk daftar kosong?.',
    'Ubah tiga `unwrap` di satu contoh internet menjadi `?`.',
    'Di Python, cari fungsi buatanmu yang mengembalikan `None` tanpa disebutkan.'
  ]
});

TOPICS.push({
  id: 'rust-iterator',
  judul: 'Koleksi, Closure & Iterator',
  kategori: 'rust',
  tag: ['rust', 'iterator', 'closure', 'vec', 'hashmap', 'map filter', 'lazy'],
  ringkas: 'Iterator merangkai "saring, ubah, kumpulkan" tanpa indeks dan tanpa daftar sementara. Ia malas: tidak ada yang dikerjakan sampai hasilnya diminta.',

  fungsi: `**Mengolah kumpulan data dengan menyebut maksudnya, bukan langkahnya.**

Terpakai di:

- **Laporan** — jumlah dan rata-rata per kelompok
- **Membaca berkas** — baris demi baris
- **Data besar** — berhenti begitu ketemu
- **Hampir semua perulangan** — pengganti \`for i in 0..n\``,

  feynman: {
    inti: `Di warung ada ban berjalan. Orang pertama membuang piring yang retak. Orang kedua mengelap. Orang ketiga menata di rak.

Yang menarik: ban itu **tidak bergerak** sampai orang ketiga meminta piring. Kalau ia hanya butuh satu, hanya satu yang dilap. Tidak ada tumpukan seratus piring basah di tengah.

Iterator adalah ban berjalan itu. \`filter\` dan \`map\` hanya berdiri di tempatnya. Yang membuatnya bergerak adalah yang terakhir: \`collect\`, \`sum\`, atau \`find\`.`,
    istilah: [
      { awam: 'fungsi tanpa nama yang bisa memakai variabel di sekitarnya', teknis: 'closure' },
      { awam: 'mengubah setiap isi', teknis: '`map`' },
      { awam: 'tidak bekerja sampai diminta', teknis: 'lazy' },
      { awam: 'yang meminta hasil akhirnya', teknis: 'consumer (`collect`, `sum`)' },
      { awam: 'ambil isinya, atau buat dulu kalau belum ada', teknis: '`entry`' }
    ],
    uji: [
      'Kenapa `data.iter().map(...)` saja tidak melakukan apa-apa?',
      'Apa beda `iter()`, `iter_mut()`, dan `into_iter()`?',
      'Apa yang terjadi kalau dua deret di `zip` tidak sama panjang?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis ulang perulangan berindeks menjadi iterator, dan memilih koleksi yang tepat.',
    alat: ['`std::collections`', '`cargo clippy`, yang menyarankan bentuk iterator'],
    langkah: [
      { judul: 'Tulis maksudnya dalam satu kalimat',
        isi: `"Total jam untuk game yang dimainkan lebih dari dua jam".` },
      { judul: 'Pilih sumbernya',
        isi: `\`iter()\` untuk membaca.` },
      { judul: 'Rangkai',
        isi: `Satu langkah per baris.` },
      { judul: 'Akhiri dengan peminta',
        isi: `Tanpa itu, kompilator memperingatkan.` },
      { judul: 'Baca keras-keras',
        isi: `Kalau sulit dibaca, kembali ke \`for\`.` }
    ],
    cek: [
      'Tidak ada indeks yang tidak perlu',
      'Tidak ada `collect` di tengah tanpa alasan',
      'Panjang deret di `zip` sudah dipastikan sama',
      'Pemakaian `HashMap` tidak bergantung pada urutan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — tujuh puluh tujuh angka dari sejuta',

  konsep: `
**Tiga cara memulai**

| | Yang didapat | Setelahnya |
|---|---|---|
| \`iter()\` | pinjaman | koleksinya utuh |
| \`iter_mut()\` | pinjaman untuk mengubah | isinya berubah |
| \`into_iter()\` | nilainya | koleksinya habis |

\`for x in data\` memakai yang **ketiga**. Karena itu datanya hilang setelah perulangan. Tulis \`for x in &data\` kalau hanya membaca.

**Closure**

\`|m| m.jam > 2.0\` adalah fungsi kecil. Garis tegaknya mengapit masukan. Ia boleh memakai variabel di luarnya, dengan aturan pinjam yang sama.

**Kecepatan**

Rangkaian iterator dikompilasi menjadi perulangan biasa dalam mode rilis. Malah sering lebih baik daripada indeks, karena batasnya tidak perlu diperiksa berulang.

**Memilih koleksi**

| Kebutuhan | Pakai |
|---|---|
| daftar biasa | \`Vec\` |
| cari menurut kunci | \`HashMap\` |
| kunci terurut | \`BTreeMap\` |
| antrean dua ujung | \`VecDeque\` |
| tanpa kembar | \`HashSet\` |

Urutan isi \`HashMap\` sengaja diacak setiap program dijalankan. Kalau hasilnya ditampilkan, urutkan dulu.

**Membuat sendiri**

Cukup tulis \`next()\`. Puluhan alat lain datang gratis.
`,

  logicSyntax: [
    {
      bahasa: 'rust',
      kode: String.raw`let a = vec![1, 2, 3];
for x in a {
    println!("{x}");
}
println!("{}", a.len());

// error[E0382]: borrow of moved value: 'a'
//     for x in a {
//              - 'a' moved due to this implicit call
//                to '.into_iter()'
// help: consider iterating over a slice of the 'Vec<i32>''s
//       content to avoid moving into the 'for' loop
//     for x in &a {
//              +`,
      penjelasan: `
Kode di atas **ditolak**. Satu tanda \`&\` memperbaikinya.

**Bagian 2**: \`entry\` mengambil isi kelompok, atau membuat yang kosong. Tidak perlu memeriksa "sudah ada atau belum".

**Bagian 3**: rentangnya hampir sejuta, tetapi hanya **77** yang diperiksa. Setelah ketemu, ban berhenti.

**Bagian 4**: \`zip\` berhenti di deret yang lebih pendek. Angka 7 hilang **tanpa peringatan**. Ini salah satu tempat Rust diam.

**Bagian 5**: \`BTreeMap\` selalu urut menurut kuncinya: dua, satu, tiga.

**Bagian 6**: \`Mundur\` hanya punya \`next\`, tetapi sudah bisa disaring dan dijumlahkan.
`
    }
  ],

  kode: {
    rust: String.raw`// Koleksi dan iterator: katakan apa yang diambil,
// bukan bagaimana menghitung indeksnya.
use std::collections::{BTreeMap, HashMap, HashSet, VecDeque};

struct Main {
    game: &'static str,
    jam: f64,
}

/// Iterator buatan sendiri: cukup menulis next().
struct Mundur(u32);

impl Iterator for Mundur {
    type Item = u32;
    fn next(&mut self) -> Option<u32> {
        if self.0 == 0 {
            return None;
        }
        self.0 -= 1;
        Some(self.0 + 1)
    }
}

fn main() {
    let data: Vec<Main> = [("Ular", 2.5), ("Catur", 40.0), ("Ular", 1.0),
        ("Balap", 0.5), ("Catur", 12.0), ("Ular", 6.5)]
        .into_iter().map(|(game, jam)| Main { game, jam }).collect();

    println!("1) Saring, ubah, kumpulkan");
    let lama: Vec<&str> = data.iter()
        .filter(|m| m.jam > 2.0)
        .map(|m| m.game)
        .collect();
    println!("   lebih dari 2 jam: {lama:?}");
    let total: f64 = data.iter().map(|m| m.jam).sum();
    println!("   total {total} jam");

    println!("\n2) Menghitung per kelompok dengan entry");
    let mut per_game: HashMap<&str, (u32, f64)> = HashMap::new();
    for m in &data {
        let e = per_game.entry(m.game).or_default();
        e.0 += 1;
        e.1 += m.jam;
    }
    let mut urut: Vec<_> = per_game.into_iter().collect();
    urut.sort_by(|a, b| b.1.1.total_cmp(&a.1.1));
    for (game, (kali, jam)) in &urut {
        println!("   {game:<6} {kali} kali, {jam:>4} jam");
    }

    println!("\n3) Malas: tidak bekerja sampai diminta");
    let mut diperiksa = 0;
    let ketemu = (1..1_000_000)
        .inspect(|_| diperiksa += 1)
        .find(|n| n % 7 == 0 && n % 11 == 0);
    println!("   {ketemu:?} setelah memeriksa {diperiksa} angka");

    println!("\n4) Dua deret sekaligus");
    let (a, b) = ([3, 9, 4], [5, 2, 8, 7]);
    let maks: Vec<i32> = a.iter().zip(&b).map(|(x, y)| *x.max(y)).collect();
    println!("   terbesar per posisi {maks:?}, angka 7 diam-diam hilang");
    let naik = b.windows(2).filter(|w| w[1] > w[0]).count();
    let potong: Vec<_> = b.chunks(3).collect();
    println!("   naik {naik} kali, potongan {potong:?}");

    println!("\n5) Memilih wadah");
    let kata = "satu dua satu tiga dua satu";
    let unik: HashSet<&str> = kata.split(' ').collect();
    let mut hitung = BTreeMap::new();
    for k in kata.split(' ') {
        *hitung.entry(k).or_insert(0) += 1;
    }
    println!("   HashSet {} kata unik, BTreeMap urut {hitung:?}", unik.len());
    let mut antre = VecDeque::from([10, 12, 15]);
    let depan = antre.pop_front();
    println!("   VecDeque: {depan:?} keluar, sisa {antre:?}");

    println!("\n6) Iterator sendiri mendapat semua alat di atas");
    let s: Vec<u32> = Mundur(5).filter(|n| n % 2 == 1).collect();
    println!("   {s:?}, jumlah {}", Mundur(5).sum::<u32>());
}`
  },

  output: `1) Saring, ubah, kumpulkan
   lebih dari 2 jam: ["Ular", "Catur", "Catur", "Ular"]
   total 62.5 jam

2) Menghitung per kelompok dengan entry
   Catur  2 kali,   52 jam
   Ular   3 kali,   10 jam
   Balap  1 kali,  0.5 jam

3) Malas: tidak bekerja sampai diminta
   Some(77) setelah memeriksa 77 angka

4) Dua deret sekaligus
   terbesar per posisi [5, 9, 8], angka 7 diam-diam hilang
   naik 1 kali, potongan [[5, 2, 8], [7]]

5) Memilih wadah
   HashSet 3 kata unik, BTreeMap urut {"dua": 2, "satu": 3, "tiga": 1}
   VecDeque: Some(10) keluar, sisa [12, 15]

6) Iterator sendiri mendapat semua alat di atas
   [5, 3, 1], jumlah 15`,

  proyek: [
    {
      nama: 'Terbesar di setiap posisi, tanpa indeks (PR Alpro, pertemuan 7)',
      isi: `PR Alpro pertemuan 7 dalam C mengurutkan tiga array berisi 10 bilangan, lalu mengambil yang terbesar di setiap posisi. Intinya satu perulangan dengan tiga \`arr[i]\` dan batas \`SIZE\`.

Bagian 4 mengerjakan hal yang sama untuk dua deret dengan \`zip\` dan \`max\`. Tidak ada \`i\`, jadi tidak ada kesempatan salah menulis batasnya. Kupikir ini kemenangan penuh, sampai aku sengaja memberi deret kedua satu angka lebih.

- C dengan indeks: kalau batasnya terlalu besar, membaca memori yang bukan miliknya
- Rust dengan indeks: berhenti dengan pesan
- Rust dengan \`zip\`: angka terakhir **hilang diam-diam**

Yang paling rapi ternyata bukan yang paling jujur. Untuk nilai mahasiswa dan namanya, kehilangan satu orang di ujung daftar adalah kesalahan yang mungkin baru ketahuan saat orangnya protes.

Jadi sebelum \`zip\`, kutulis satu baris: \`assert_eq!(a.len(), b.len());\`. Versi C-ku aman dari masalah ini, karena ukurannya ditulis sekali di \`#define\` dan dipakai ketiga array.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menulis `map` tanpa peminta',
      kenapa: 'Tidak ada yang dijalankan.',
      benar: 'Akhiri dengan `collect`, atau pakai `for` untuk efek samping.'
    },
    {
      salah: 'Memakai `for i in 0..v.len()` untuk semua',
      kenapa: 'Rawan salah batas dan lebih lambat.',
      benar: '`for x in &v`, atau `enumerate` kalau perlu nomornya.'
    },
    {
      salah: 'Mengandalkan urutan `HashMap`',
      kenapa: 'Berubah setiap dijalankan.',
      benar: '`BTreeMap`, atau urutkan dulu.'
    },
    {
      salah: 'Merangkai sepuluh langkah dalam satu ungkapan',
      kenapa: 'Tidak ada yang bisa membacanya.',
      benar: 'Pecah, beri nama hasil tengahnya.'
    }
  ],

  analogi: `Memesan es teh. Penjualnya tidak menyeduh seratus gelas pagi-pagi lalu menunggu pembeli. Ia menyiapkan tehnya, gulanya, esnya, dan baru merangkai semuanya **saat kamu memesan**.`,

  latihan: [
    'Hitung rata-rata jam untuk setiap game di Bagian 2.',
    'Tulis rangkaian yang menghasilkan 5 bilangan prima pertama di atas 100.',
    'Ganti `zip` dengan versi yang mengembalikan `Result` kalau panjangnya berbeda.',
    'Buat iterator Fibonacci dan jumlahkan yang genap di bawah 1.000.'
  ]
});

TOPICS.push({
  id: 'rust-trait',
  judul: 'Trait & Generik',
  kategori: 'rust',
  tag: ['rust', 'trait', 'generik', 'dyn', 'polimorfisme', 'derive', 'operator overloading'],
  ringkas: 'Trait menyatakan kemampuan, generik memakai kemampuan itu untuk banyak tipe. Tidak ada kelas induk, jadi tidak ada warisan yang tidak diinginkan.',

  fungsi: `**Menulis satu kode untuk banyak tipe, dengan syarat yang disebut terang-terangan.**

Terpakai di:

- **Pustaka standar** — mengurutkan apa saja yang bisa dibandingkan
- **Pengujian** — menukar basis data asli dengan tiruan
- **Tipe sendiri** — uang yang bisa dijumlahkan dan dicetak
- **Plugin** — banyak bentuk di balik satu antarmuka`,

  feynman: {
    inti: `Lowongan kerja bisa ditulis dengan dua cara. "Dicari: **anak Pak Budi**." Atau "Dicari: **bisa menyetir**."

Cara pertama adalah warisan. Kamu harus berasal dari keluarga tertentu, dan ikut membawa semua kebiasaan keluarganya.

Cara kedua adalah trait. Siapa pun boleh, asalkan bisa. Supir truk bisa, pembalap bisa, dan keduanya tidak perlu bersaudara.

Rust hanya memakai cara kedua. Dan syarat itu bisa ditambahkan belakangan, bahkan untuk tipe yang bukan buatanmu.`,
    istilah: [
      { awam: 'daftar kemampuan yang dijanjikan', teknis: 'trait' },
      { awam: 'satu kode untuk banyak tipe', teknis: 'generik' },
      { awam: 'syarat pada tipe generik', teknis: 'trait bound' },
      { awam: 'dipilih saat program berjalan', teknis: '`dyn Trait`' },
      { awam: 'kemampuan umum yang dituliskan kompilator', teknis: '`#[derive(...)]`' }
    ],
    uji: [
      'Apa beda trait dan kelas induk?',
      'Kapan memakai generik, kapan `dyn`?',
      'Kenapa membandingkan dua nilai bertipe `T` ditolak tanpa syarat?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis trait dengan isi bawaan, memberi syarat pada generik, dan memilih antara pemilihan saat kompilasi dan saat berjalan.',
    alat: ['Dokumentasi pustaka standar, bagian Implementors', 'rust-analyzer'],
    langkah: [
      { judul: 'Tulis dua tipe konkret dulu',
        isi: `Jangan mulai dari trait.` },
      { judul: 'Cari yang sama di antaranya',
        isi: `Itulah calon trait-nya.` },
      { judul: 'Buat trait sekecil mungkin',
        isi: `Satu atau dua fungsi wajib, sisanya bawaan.` },
      { judul: 'Pakai generik',
        isi: `Pindah ke \`dyn\` kalau perlu daftar campuran.` },
      { judul: 'Turunkan yang umum',
        isi: `\`Debug\`, \`Clone\`, \`PartialEq\` hampir selalu berguna.` }
    ],
    cek: [
      'Trait dibuat setelah ada dua pemakai',
      'Syaratnya tidak lebih dari yang dibutuhkan',
      '`dyn` dipakai karena perlu, bukan kebiasaan',
      'Operator yang ditulis sendiri artinya wajar'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — membandingkan sesuatu yang belum tentu bisa dibandingkan',

  konsep: `
**Trait dan warisan**

| | Kelas induk di Java | Trait di Rust |
|---|---|---|
| berbagi perilaku | ya | ya, lewat isi bawaan |
| berbagi isian data | ya | tidak |
| lebih dari satu | tidak | ya |
| ditambahkan ke tipe orang lain | tidak | ya, kalau trait-nya milikmu |

Paling mirip dengan \`interface\` di Java, ditambah baris terakhir.

**Dua cara memakai**

| | Generik | \`dyn\` |
|---|---|---|
| dipilih | saat kompilasi | saat berjalan |
| daftar campuran | tidak bisa | bisa |
| ukuran program | satu salinan per tipe | satu saja |

**Syarat**

\`T: PartialOrd + Copy\` berarti "tipe apa pun yang bisa dibandingkan dan disalin". Isi fungsinya hanya boleh memakai kemampuan yang disebut. Di C++, template menerima tipe apa saja dan baru mengeluh di dalam, sering dengan pesan sepanjang satu layar.

**Aturan yatim**

Kamu boleh memasang trait pada tipe, asalkan **salah satunya** milikmu. Tanpa aturan itu, dua pustaka bisa memberi jawaban berbeda untuk hal yang sama.

**Tipe pembungkus**

\`struct Uang(i64)\` tidak menambah biaya, tetapi membuat rupiah tidak bisa tercampur dengan jumlah barang.
`,

  logicSyntax: [
    {
      bahasa: 'rust',
      kode: String.raw`fn terbesar<T>(data: &[T]) -> &T {
    let mut b = &data[0];
    for x in data {
        if x > b { b = x; }
    }
    b
}
// error[E0369]: binary operation '>' cannot be applied to type '&T'
// help: consider restricting type parameter 'T' with trait
//       'PartialOrd'
//     fn terbesar<T: std::cmp::PartialOrd>(data: &[T]) -> &T {
//                  ++++++++++++++++++++++`,
      penjelasan: `
Kode di atas **ditolak**, padahal belum dipakai dengan tipe apa pun. Janjinya diperiksa di tempat fungsinya ditulis.

**Bagian 1**: \`Ikan\` memakai isi bawaan, \`Serangga\` menggantinya. Keduanya tinggal di satu daftar lewat \`dyn\`.

**Bagian 2**: fungsi yang sama untuk angka, pecahan, dan huruf. Untuk daftar kosong hasilnya \`None\`, bukan galat.

**Bagian 3**: \`Uang\` bisa dijumlahkan, dibandingkan, dan dicetak. \`500.rupiah()\` menambah kemampuan pada tipe bawaan.

**Bagian 4**: \`Box<dyn Hewan>\` dua kali lebih besar, karena membawa alamat datanya dan alamat tabel fungsinya.
`
    }
  ],

  kode: {
    rust: String.raw`// Trait dan generik: berbagi kemampuan tanpa
// mewarisi isi.
use std::fmt::{Debug, Display};
use std::ops::Add;

trait Hewan {
    fn jenis(&self) -> &str;
    fn bertulang(&self) -> bool;

    fn info(&self) -> String {
        let t = if self.bertulang() { "punya" } else { "tidak punya" };
        format!("{} {t} tulang belakang", self.jenis())
    }
}

struct Ikan;
struct Serangga {
    nama: String,
}

impl Hewan for Ikan {
    fn jenis(&self) -> &str { "Ikan" }
    fn bertulang(&self) -> bool { true }
}

impl Hewan for Serangga {
    fn jenis(&self) -> &str { &self.nama }
    fn bertulang(&self) -> bool { false }
    fn info(&self) -> String { format!("{}, enam kaki", self.nama) }
}

/// Satu salinan mesin untuk setiap T, dipilih saat kompilasi.
fn terbesar<T: PartialOrd + Copy>(data: &[T]) -> Option<T> {
    let mut it = data.iter().copied();
    let awal = it.next()?;
    Some(it.fold(awal, |a, b| if b > a { b } else { a }))
}

fn lapor<T>(judul: &str, isi: T)
where
    T: Debug + Clone,
{
    println!("   {judul}: {isi:?}");
}

#[derive(Debug, Clone, Copy, PartialEq, Default)]
struct Uang(i64);

impl Add for Uang {
    type Output = Uang;
    fn add(self, lain: Uang) -> Uang { Uang(self.0 + lain.0) }
}

impl std::iter::Sum for Uang {
    fn sum<I: Iterator<Item = Uang>>(it: I) -> Uang {
        it.fold(Uang::default(), Add::add)
    }
}

impl Display for Uang {
    fn fmt(&self, f: &mut std::fmt::Formatter) -> std::fmt::Result {
        write!(f, "Rp{}", self.0)
    }
}

/// Menambah kemampuan pada tipe milik orang lain.
trait Rupiah {
    fn rupiah(self) -> Uang;
}

impl Rupiah for i64 {
    fn rupiah(self) -> Uang { Uang(self) }
}

fn main() {
    println!("1) Satu kemampuan, isi yang berbeda");
    let kebun: Vec<Box<dyn Hewan>> = vec![
        Box::new(Ikan),
        Box::new(Serangga { nama: "Semut".into() }),
    ];
    for h in &kebun {
        println!("   {}", h.info());
    }

    println!("\n2) Satu fungsi untuk banyak tipe");
    lapor("angka", terbesar(&[3, 9, 4]));
    lapor("pecahan", terbesar(&[1.5, 0.2]));
    lapor("huruf", terbesar(&['r', 'u', 's', 't']));
    lapor("kosong", terbesar::<i32>(&[]));

    println!("\n3) Tipe sendiri yang terasa bawaan");
    let nota = [Uang(24_500), Uang(7_000), 500.rupiah()];
    println!("   total {}", nota.iter().copied().sum::<Uang>());
    println!("   sama? {}", nota[0] + nota[1] == Uang(31_500));

    println!("\n4) Harga dari dyn");
    println!("   Box<Ikan> {} byte, Box<dyn Hewan> {} byte",
        size_of::<Box<Ikan>>(), size_of::<Box<dyn Hewan>>());
}`
  },

  output: `1) Satu kemampuan, isi yang berbeda
   Ikan punya tulang belakang
   Semut, enam kaki

2) Satu fungsi untuk banyak tipe
   angka: Some(9)
   pecahan: Some(1.5)
   huruf: Some('u')
   kosong: None

3) Tipe sendiri yang terasa bawaan
   total Rp32000
   sama? true

4) Harga dari dyn
   Box<Ikan> 8 byte, Box<dyn Hewan> 16 byte`,

  proyek: [
    {
      nama: 'Dua kelas kembar di dalam Hewan (Praktikum PBO)',
      isi: `Di praktikum PBO aku membuat kelas \`Hewan\` dengan dua kelas di dalamnya: \`Vertebrata\` dan \`Avertebrata\`. Tujuannya belajar inner class, dan itu tercapai. Tetapi kalau dibaca lagi, kedua kelas itu **hampir sama persis**: dua isian, satu konstruktor, satu \`tampilkanInfo()\` dengan tiga baris cetak. Bedanya hanya satu kalimat tentang tulang belakang.

Contoh kode topik ini menulis ulang idenya:

| | Versi Java-ku | Versi trait |
|---|---|---|
| kalimat yang sama | ditulis dua kali | sekali, di isi bawaan |
| ada tidaknya tulang belakang | teks bebas di setiap kelas | satu fungsi \`bool\` |
| disimpan di satu daftar | tidak bisa, tidak ada tipe bersama | bisa |

Adil untuk Java: \`interface\` dengan \`default method\` bisa melakukan hal yang sama. Jadi yang kurang waktu itu bukan bahasanya, melainkan pertanyaanku. Aku bertanya "kelas ini di dalam kelas apa?", padahal seharusnya "apa yang bisa dilakukan keduanya?".`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membuat trait sebelum ada dua tipe',
      kenapa: 'Bentuknya hampir pasti keliru.',
      benar: 'Tulis tipe konkretnya dulu.'
    },
    {
      salah: 'Memakai `Box<dyn Trait>` di mana-mana seperti di Java',
      kenapa: 'Banyak alokasi yang tidak perlu.',
      benar: 'Generik, atau enum kalau pilihannya terbatas.'
    },
    {
      salah: 'Menulis syarat sebanyak mungkin',
      kenapa: 'Fungsinya menolak tipe yang sebenarnya bisa.',
      benar: 'Hapus syarat satu per satu sampai ditolak.'
    },
    {
      salah: 'Memakai `Deref` untuk meniru warisan',
      kenapa: 'Membingungkan pembaca.',
      benar: 'Simpan di dalam, dan tulis fungsi yang meneruskan.'
    }
  ],

  analogi: `Stopkontak. Ia tidak peduli yang dicolokkan kipas atau pengisi ponsel, dan keduanya tidak perlu satu pabrik. Yang penting bentuk colokannya cocok. Bentuk colokan itulah trait-nya.`,

  latihan: [
    'Tambahkan `Burung` yang memakai isi bawaan, lalu masukkan ke daftar.',
    'Beri `Uang` kemampuan dikali dengan bilangan bulat lewat `Mul`.',
    'Tulis trait `Luas` untuk tiga bentuk, dan fungsi yang menjumlahkan luasnya.',
    'Ganti `Vec<Box<dyn Hewan>>` dengan enum. Mana yang lebih kamu sukai, dan kenapa?'
  ]
});

TOPICS.push({
  id: 'rust-penunjuk',
  judul: 'Penunjuk Cerdas',
  kategori: 'rust',
  tag: ['rust', 'box', 'rc', 'refcell', 'weak', 'smart pointer', 'linked list'],
  ringkas: 'Box untuk satu pemilik di heap, Rc untuk beberapa pemilik, RefCell untuk memindahkan pemeriksaan pinjaman ke saat program berjalan. Masing-masing punya harga.',

  fungsi: `**Menyusun data yang bentuknya tidak cukup dengan satu pemilik lurus.**

Terpakai di:

- **Pohon** — setiap simpul memiliki anaknya
- **Graf dan antarmuka** — satu hal dipegang beberapa pihak
- **Data besar** — dipindah murah lewat alamatnya
- **Cache** — dibagi tanpa disalin`,

  feynman: {
    inti: `Sebuah buku milik satu orang. Itu mudah: \`Box\`.

Sekarang buku itu milik **klub**. Siapa yang boleh membuangnya? Bukan siapa-siapa sendirian. Klub mencatat jumlah anggotanya. Setiap ada yang keluar, angkanya berkurang. Yang keluar **terakhir** membuang bukunya. Itu \`Rc\`.

Kadang seseorang hanya mencatat "buku ini ada di klub sebelah" tanpa menjadi anggota. Kalau klubnya bubar, catatannya masih ada, tetapi bukunya sudah tidak. Ia harus mengecek dulu. Itu \`Weak\`.`,
    istilah: [
      { awam: 'satu pemilik, isinya di heap', teknis: '`Box`' },
      { awam: 'beberapa pemilik yang dihitung', teknis: '`Rc`' },
      { awam: 'aturan pinjam diperiksa saat berjalan', teknis: '`RefCell`' },
      { awam: 'menunjuk tanpa ikut memiliki', teknis: '`Weak`' },
      { awam: 'seperti Rc, aman untuk banyak thread', teknis: '`Arc`' }
    ],
    uji: [
      'Kenapa struct yang memuat dirinya sendiri ditolak tanpa `Box`?',
      'Bagaimana `Rc` bisa membocorkan memori?',
      'Apa yang terjadi kalau aturan `RefCell` dilanggar?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat pohon dengan Box, membagi nilai dengan Rc, dan tahu kapan memakai indeks sebagai gantinya.',
    alat: ['Rust Playground, menu Miri untuk memeriksa kode unsafe', 'Kertas untuk menggambar panahnya'],
    langkah: [
      { judul: 'Gambar panahnya',
        isi: `Setiap panah: memiliki, atau hanya menunjuk?` },
      { judul: 'Coba satu pemilik',
        isi: `\`Box\` atau \`Vec\` cukup untuk sebagian besar.` },
      { judul: 'Coba indeks',
        isi: `Simpan semuanya di \`Vec\`, dan tunjuk dengan nomor.` },
      { judul: 'Baru pakai Rc',
        isi: `Kalau memang tidak ada pemilik tunggal.` },
      { judul: 'Panah balik memakai Weak',
        isi: `Supaya tidak ada lingkaran.` }
    ],
    cek: [
      'Setiap `RefCell` punya alasan tertulis',
      'Tidak ada lingkaran `Rc`',
      'Pinjaman `borrow_mut()` berumur pendek',
      '`VecDeque` sudah dipertimbangkan sebelum linked list'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — simpul yang ukurannya tak terhingga',

  konsep: `
**Memilih**

| | Pemilik | Aturan diperiksa | Biaya |
|---|---|---|---|
| \`Box<T>\` | satu | saat kompilasi | satu alokasi |
| \`Rc<T>\` | banyak | saat kompilasi, hanya baca | menghitung |
| \`RefCell<T>\` | satu | saat berjalan | satu penanda |
| \`Rc<RefCell<T>>\` | banyak, bisa berubah | saat berjalan | keduanya |
| \`Arc<Mutex<T>>\` | banyak, antar-thread | saat berjalan | menghitung dan mengunci |

**Kenapa pohon butuh Box**

Simpul yang memuat simpul yang memuat simpul tidak punya ukuran. \`Box\` mengganti isinya dengan alamat 8 byte, dan ukurannya kembali pasti.

**RefCell**

Kadang kamu tahu aturannya dipatuhi, tetapi kompilator tidak bisa membuktikannya. \`RefCell\` memindahkan pemeriksaannya ke saat berjalan. Kalau dilanggar, program **berhenti**. Jadi keamanannya tetap; yang hilang adalah kepastian di awal.

**Lingkaran**

Dua \`Rc\` yang saling memegang tidak pernah mencapai nol. Memorinya bocor. Itu tidak berbahaya bagi keamanan, tetapi tetap bug. Panah dari anak ke induk selalu \`Weak\`.

**Linked list**

Di kebanyakan bahasa, itu latihan pertama. Di Rust, itu latihan sulit, karena setiap simpul ditunjuk dari dua arah. Dan dalam praktik \`Vec\` atau \`VecDeque\` hampir selalu lebih cepat, karena isinya berdampingan di memori.

**Unsafe**

Pustaka standar memakai penunjuk mentah di dalam blok \`unsafe\`, lalu membungkusnya supaya aman dari luar. Untuk belajar dan sebagian besar aplikasi, kamu tidak perlu menulisnya sendiri.
`,

  logicSyntax: [
    {
      bahasa: 'rust',
      kode: String.raw`struct Simpul { isi: i32, berikut: Option<Simpul> }

// error[E0072]: recursive type 'Simpul' has infinite size
//     struct Simpul { isi: i32, berikut: Option<Simpul> }
//     ^^^^^^^^^^^^^                             ------
//                                 recursive without indirection
// help: insert some indirection (e.g., a 'Box', 'Rc', or '&')
//       to break the cycle
//     berikut: Option<Box<Simpul>>
//                     ++++      +`,
      penjelasan: `
Kode di atas **ditolak**, beserta perbaikannya. Di C kamu menulis \`struct node *next\` karena alasan yang sama.

**Bagian 1**: tujuh angka tersusun menjadi pohon sedalam 3, dan terbaca urut.

**Bagian 2**: hitungan pemilik naik menjadi 2, lalu turun menjadi 1.

**Bagian 3**: \`try_borrow_mut\` menjawab \`false\` selama ada yang membaca. Versi biasanya, \`borrow_mut\`, akan menghentikan program.

**Bagian 4**: setelah folder induk dihapus, anaknya mendapat \`None\`, bukan alamat mati.

**Bagian 5**: kedua nama sudah dilepas, tetapi nilainya masih hidup. Inilah kebocoran yang diizinkan Rust.
`
    }
  ],

  kode: {
    rust: String.raw`// Penunjuk cerdas: Box, Rc, RefCell, dan Weak.
use std::cell::RefCell;
use std::rc::{Rc, Weak};

#[derive(Debug, Default)]
struct Pohon {
    akar: Option<Box<Simpul>>, // satu pemilik, boleh kosong
}

#[derive(Debug)]
struct Simpul {
    isi: i32,
    kiri: Pohon,
    kanan: Pohon,
}

impl Pohon {
    fn sisip(&mut self, isi: i32) {
        match &mut self.akar {
            None => {
                self.akar = Some(Box::new(Simpul {
                    isi,
                    kiri: Pohon::default(),
                    kanan: Pohon::default(),
                }))
            }
            Some(s) if isi < s.isi => s.kiri.sisip(isi),
            Some(s) => s.kanan.sisip(isi),
        }
    }

    fn urut(&self, hasil: &mut Vec<i32>) {
        if let Some(s) = &self.akar {
            s.kiri.urut(hasil);
            hasil.push(s.isi);
            s.kanan.urut(hasil);
        }
    }

    fn dalam(&self) -> usize {
        match &self.akar {
            None => 0,
            Some(s) => 1 + s.kiri.dalam().max(s.kanan.dalam()),
        }
    }
}

struct Folder {
    nama: String,
    induk: RefCell<Weak<Folder>>, // menunjuk tanpa memiliki
    anak: RefCell<Vec<Rc<Folder>>>,
}

fn folder(nama: &str) -> Rc<Folder> {
    Rc::new(Folder {
        nama: nama.into(),
        induk: RefCell::new(Weak::new()),
        anak: RefCell::new(vec![]),
    })
}

struct Lingkar {
    teman: RefCell<Option<Rc<Lingkar>>>,
}

fn main() {
    println!("1) Box: pohon dengan satu pemilik per simpul");
    let mut p = Pohon::default();
    for n in [50, 30, 70, 20, 40, 60, 80] {
        p.sisip(n);
    }
    let mut hasil = vec![];
    p.urut(&mut hasil);
    println!("   {hasil:?}, dalam {}", p.dalam());

    println!("\n2) Rc: beberapa pemilik, dihitung");
    let a = Rc::new(String::from("jadwal"));
    let b = Rc::clone(&a);
    print!("   pemilik {}", Rc::strong_count(&a));
    drop(b);
    println!(", setelah satu pergi {}", Rc::strong_count(&a));

    println!("\n3) RefCell: aturan pinjam diperiksa saat berjalan");
    let papan = Rc::new(RefCell::new(vec![1]));
    let lain = Rc::clone(&papan);
    lain.borrow_mut().push(2);
    println!("   berubah lewat pemilik lain: {:?}", papan.borrow());
    let baca = papan.borrow();
    println!("   menulis saat dibaca: {}", lain.try_borrow_mut().is_ok());
    drop(baca);
    println!("   setelah selesai    : {}", lain.try_borrow_mut().is_ok());

    println!("\n4) Weak: anak tahu induknya tanpa memilikinya");
    let kuliah = folder("kuliah");
    let rust = folder("rust");
    *rust.induk.borrow_mut() = Rc::downgrade(&kuliah);
    kuliah.anak.borrow_mut().push(Rc::clone(&rust));
    let induk = rust.induk.borrow().upgrade();
    println!("   induk rust: {:?}", induk.map(|f| f.nama.clone()));
    println!("   anak kuliah: {}", kuliah.anak.borrow().len());
    drop(kuliah);
    println!("   induk dihapus: {:?}",
        rust.induk.borrow().upgrade().map(|f| f.nama.clone()));

    println!("\n5) Rc yang saling memegang tidak pernah bebas");
    let x = Rc::new(Lingkar { teman: RefCell::new(None) });
    let y = Rc::new(Lingkar { teman: RefCell::new(Some(Rc::clone(&x))) });
    *x.teman.borrow_mut() = Some(Rc::clone(&y));
    let intip = Rc::downgrade(&x);
    drop(x);
    drop(y);
    println!("   dua-duanya sudah dilepas, masih hidup: {}",
        intip.upgrade().is_some());
}`
  },

  output: `1) Box: pohon dengan satu pemilik per simpul
   [20, 30, 40, 50, 60, 70, 80], dalam 3

2) Rc: beberapa pemilik, dihitung
   pemilik 2, setelah satu pergi 1

3) RefCell: aturan pinjam diperiksa saat berjalan
   berubah lewat pemilik lain: [1, 2]
   menulis saat dibaca: false
   setelah selesai    : true

4) Weak: anak tahu induknya tanpa memilikinya
   induk rust: Some("kuliah")
   anak kuliah: 1
   induk dihapus: None

5) Rc yang saling memegang tidak pernah bebas
   dua-duanya sudah dilepas, masih hidup: true`,

  proyek: [
    {
      nama: 'Satu simpul, dua penunjuk (Praktikum Struktur Data, pertemuan 4)',
      isi: `Rantai C-ku di praktikum menyimpan \`first\` **dan** \`last\`, supaya menambah di belakang cukup satu langkah. Itu keputusan yang bagus, dan kupuji sendiri di Struktur Data.

Saat kucoba memindahkannya ke Rust di atas kertas, keputusan itu yang menjadi masalah. Simpul terakhir ditunjuk oleh dua pihak: simpul sebelumnya, dan \`last\`. Siapa **pemiliknya**?

- Dua \`Box\`: tidak bisa, pemilik hanya satu
- \`Rc<RefCell<...>>\`: bisa, tetapi setiap langkah menghitung dan memeriksa
- Penunjuk mentah dan \`unsafe\`: bisa, dan harus kubuktikan sendiri benarnya
- \`VecDeque\`: selesai, seperti di Bagian 5 topik Iterator

Pertanyaan "siapa pemiliknya?" ternyata juga berlaku di C. Di kode C-ku jawabannya adalah \`first\`, dan \`last\` hanya penunjuk. Karena itu saat simpul terakhir dihapus, \`last\` harus ikut dikosongkan **dengan tangan**. Aku menulis baris itu dulu, dan sekarang aku tahu nama aturannya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membuat linked list sebagai program Rust pertama',
      kenapa: 'Bagian tersulit dipelajari paling awal.',
      benar: 'Mulai dari `Vec`, `enum`, dan pohon dengan `Box`.'
    },
    {
      salah: 'Membungkus semuanya dengan `Rc<RefCell<T>>`',
      kenapa: 'Pemeriksaannya pindah ke saat berjalan.',
      benar: 'Cari pemilik tunggalnya dulu, atau pakai indeks.'
    },
    {
      salah: 'Menahan `borrow_mut()` sambil memanggil fungsi lain',
      kenapa: 'Fungsi itu meminjam lagi, dan program berhenti.',
      benar: 'Ambil yang perlu, lepaskan, baru panggil.'
    },
    {
      salah: 'Memakai `Rc` untuk penunjuk ke induk',
      kenapa: 'Lingkaran, tidak pernah bebas.',
      benar: 'Pakai `Weak`.'
    }
  ],

  analogi: `Grup percakapan. Grupnya ada selama masih ada anggota. Tautan undangan yang disimpan orang luar bukan keanggotaan: saat ditekan, mungkin grupnya masih ada, mungkin sudah bubar. Dan kalau dua grup saling menjadi anggota, keduanya tidak akan pernah kosong.`,

  latihan: [
    'Tambahkan fungsi `cari` pada pohon di Bagian 1.',
    'Sisipkan 1 sampai 7 secara berurutan. Berapa dalamnya, dan kenapa?',
    'Ganti `Rc` kedua di Bagian 5 dengan `Weak`. Apa hasilnya?',
    'Tulis pohon yang sama dengan `Vec<Simpul>` dan indeks.'
  ]
});

TOPICS.push({
  id: 'rust-konkurensi',
  judul: 'Konkurensi Tanpa Balapan Data',
  kategori: 'rust',
  tag: ['rust', 'thread', 'mutex', 'arc', 'channel', 'send sync', 'async'],
  ringkas: 'Aturan pinjam yang sama ternyata juga mencegah balapan data. Program yang membagi data antar-thread dengan cara salah tidak bisa dikompilasi. Deadlock masih bisa.',

  fungsi: `**Memakai beberapa inti prosesor tanpa bug yang muncul seminggu sekali.**

Terpakai di:

- **Hitungan berat** — dibagi ke semua inti
- **Server** — ribuan sambungan sekaligus
- **Aplikasi** — tampilan tetap lancar saat mengunduh
- **Pengolahan berkas** — membaca sambil menghitung`,

  feynman: {
    inti: `Dua orang mengisi satu papan skor. Keduanya melihat angka 10. Keduanya menambah satu. Keduanya menulis **11**. Seharusnya 12.

Yang membuatnya menyebalkan: itu hanya terjadi kalau keduanya melihat pada saat yang hampir sama. Kamu mengujinya seratus kali, benar semua. Lalu gagal di depan dosen.

Rust memakai aturan papan pengumuman dari topik Meminjam: banyak yang membaca, atau satu yang menulis. Kalau dua orang memegang spidol, programnya **tidak jadi**. Mereka harus sepakat dulu: spidolnya satu, dan bergantian.`,
    istilah: [
      { awam: 'dua thread menyentuh data yang sama, sedikitnya satu menulis', teknis: 'data race' },
      { awam: 'spidol yang dipakai bergantian', teknis: '`Mutex`' },
      { awam: 'kepemilikan bersama antar-thread', teknis: '`Arc`' },
      { awam: 'pipa untuk mengirim nilai', teknis: 'channel (`mpsc`)' },
      { awam: 'boleh dikirim ke thread lain', teknis: '`Send`' }
    ],
    uji: [
      'Kenapa `Rc` tidak bisa dikirim ke thread lain?',
      'Balapan mana yang masih mungkin walaupun tidak ada data race?',
      'Kapan memakai saluran, kapan `Mutex`?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membagi pekerjaan ke beberapa thread, melindungi data bersama, dan mengenali yang tidak dijamin Rust.',
    alat: ['Crate `rayon` untuk hitungan paralel', 'Crate `tokio` untuk jaringan'],
    langkah: [
      { judul: 'Tanya: perlu dibagi?',
        isi: `Sering satu thread sudah cukup.` },
      { judul: 'Bagi datanya, bukan aksesnya',
        isi: `Setiap thread punya bagiannya sendiri.` },
      { judul: 'Kirim lewat saluran',
        isi: `Kalau alurnya satu arah.` },
      { judul: 'Kunci kalau harus bersama',
        isi: `Pegang sesingkat mungkin.` },
      { judul: 'Tetapkan urutan kunci',
        isi: `Kalau ada lebih dari satu.` }
    ],
    cek: [
      'Hasilnya sama dengan versi satu thread',
      'Tidak ada kunci yang dipegang saat menunggu jaringan',
      'Urutan pengambilan kunci tertulis',
      'Kecepatannya diukur, bukan dianggap naik'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dua thread dan satu saldo',

  konsep: `
**Yang dijamin dan yang tidak**

| Masalah | Dicegah? |
|---|---|
| dua thread menulis data yang sama | ya, saat kompilasi |
| lupa mengunci | ya, datanya ada di dalam kunci |
| lupa melepas kunci | ya, dilepas di ujung blok |
| baca lalu tulis yang terpisah | **tidak** |
| deadlock | **tidak** |

**Send dan Sync**

\`Send\` berarti nilainya boleh dipindah ke thread lain, \`Sync\` berarti boleh dilihat bersama. Keduanya dipasang otomatis. \`Rc\` tidak punya, karena hitungannya tidak aman; \`Arc\` punya, dengan biaya sedikit lebih besar.

**Mutex yang memuat datanya**

Di C, kunci dan datanya dua variabel yang hubungannya hanya ada di kepalamu. Di Rust, datanya **di dalam** \`Mutex\`. Tidak ada jalan menuju datanya selain lewat \`lock()\`.

**Saluran**

Mengirim berarti memberikan. Setelah \`send\`, pengirimnya tidak bisa menyentuh nilainya lagi, jadi tidak ada yang perlu dikunci.

**Async**

Untuk ribuan sambungan yang kebanyakan **menunggu**, thread terlalu mahal. \`async fn\` mengembalikan pekerjaan yang bisa dijeda di setiap \`.await\`, dan sebuah runtime seperti Tokio menjalankannya. Untuk hitungan berat, tetap pakai thread.
`,

  logicSyntax: [
    {
      bahasa: 'rust',
      kode: String.raw`let mut saldo = 0;
thread::scope(|s| {
    s.spawn(|| saldo += 1);
    s.spawn(|| saldo += 1);
});
// error[E0499]: cannot borrow 'saldo' as mutable more than once
//               at a time

let b = Rc::clone(&a);
thread::spawn(move || println!("{b}"));
// error[E0277]: 'Rc<i32>' cannot be sent between threads safely`,
      penjelasan: `
Kedua potongan di atas **ditolak**. Yang pertama adalah papan skor dengan dua spidol.

**Bagian 1**: satu dan empat thread menemukan 4.203 bilangan prima yang sama.

**Bagian 2**: delapan thread, 8.000, setiap kali.

**Bagian 3**: \`fetch_add\` tepat 200.000. Versi "baca, lalu tulis" **kehilangan** sebagian, walaupun setiap langkahnya aman. Rust tidak bisa tahu bahwa kamu bermaksud melakukan keduanya sekaligus.

**Bagian 4**: tiga laporan masuk. Tanpa \`drop(kirim)\`, penerimanya menunggu selamanya.

**Bagian 6**: A memegang printer dan meminta pemindai; B sebaliknya. Keduanya tidak bisa. Program memakai \`try_lock\` supaya bisa bercerita; dengan \`lock\` biasa, ia tidak akan pernah selesai.
`
    }
  ],

  kode: {
    rust: String.raw`// Konkurensi: balapan data ditolak kompilator,
// deadlock tetap tanggung jawabmu.
use std::sync::atomic::{AtomicU32, Ordering};
use std::sync::{Arc, Mutex, RwLock, mpsc};
use std::thread;

fn prima(n: u32) -> bool {
    n > 1 && (2..).take_while(|d| d * d <= n).all(|d| n % d != 0)
}

fn main() {
    println!("1) Membagi pekerjaan, lalu menggabungkan");
    let n = 40_000;
    let satu = (0..n).filter(|&x| prima(x)).count();
    let empat: usize = thread::scope(|s| {
        let regu: Vec<_> = (0..4)
            .map(|i| s.spawn(move || {
                (i..n).step_by(4).filter(|&x| prima(x)).count()
            }))
            .collect();
        regu.into_iter().map(|t| t.join().unwrap()).sum()
    });
    println!("   satu thread {satu}, empat thread {empat}");

    println!("\n2) Mutex memegang datanya, bukan di sebelahnya");
    let saldo = Arc::new(Mutex::new(0));
    let regu: Vec<_> = (0..8)
        .map(|_| {
            let saldo = Arc::clone(&saldo);
            thread::spawn(move || {
                for _ in 0..1000 {
                    *saldo.lock().unwrap() += 1;
                } // kunci dilepas sendiri
            })
        })
        .collect();
    for t in regu {
        t.join().unwrap();
    }
    println!("   8 x 1000 = {}", saldo.lock().unwrap());

    println!("\n3) Atom, dan cara memakainya dengan salah");
    let benar = AtomicU32::new(0);
    let salah = AtomicU32::new(0);
    thread::scope(|s| {
        for _ in 0..4 {
            s.spawn(|| {
                for _ in 0..50_000 {
                    benar.fetch_add(1, Ordering::Relaxed);
                    let v = salah.load(Ordering::Relaxed);
                    salah.store(v + 1, Ordering::Relaxed);
                }
            });
        }
    });
    println!("   fetch_add      : {}", benar.into_inner());
    println!("   baca lalu tulis: ada yang hilang = {}",
        salah.into_inner() < 200_000);

    println!("\n4) Saluran: mengirim berarti memberikan");
    let (kirim, terima) = mpsc::channel();
    for i in 1..=3 {
        let kirim = kirim.clone();
        thread::spawn(move || {
            let pesan = format!("laporan {i}");
            kirim.send((i, pesan)).unwrap();
            // pesan tidak bisa dipakai lagi di sini
        });
    }
    drop(kirim); // tanpa ini, perulangan di bawah tidak berakhir
    let mut masuk: Vec<_> = terima.iter().collect();
    masuk.sort();
    println!("   {masuk:?}");

    println!("\n5) Banyak pembaca, satu penulis");
    let harga = RwLock::new(7000);
    let (a, b) = (harga.read().unwrap(), harga.read().unwrap());
    println!("   dua pembaca {a} {b}, penulis boleh masuk: {}",
        harga.try_write().is_ok());
    drop((a, b));

    println!("\n6) Deadlock tetap mungkin");
    let printer = Mutex::new(());
    let pemindai = Mutex::new(());
    let _punya_a = printer.lock().unwrap();
    let _punya_b = pemindai.lock().unwrap();
    println!("   A minta pemindai: {}, B minta printer: {}",
        pemindai.try_lock().is_ok(), printer.try_lock().is_ok());
    println!("   dengan lock() biasa, keduanya menunggu selamanya");
}`
  },

  output: `1) Membagi pekerjaan, lalu menggabungkan
   satu thread 4203, empat thread 4203

2) Mutex memegang datanya, bukan di sebelahnya
   8 x 1000 = 8000

3) Atom, dan cara memakainya dengan salah
   fetch_add      : 200000
   baca lalu tulis: ada yang hilang = true

4) Saluran: mengirim berarti memberikan
   [(1, "laporan 1"), (2, "laporan 2"), (3, "laporan 3")]

5) Banyak pembaca, satu penulis
   dua pembaca 7000 7000, penulis boleh masuk: false

6) Deadlock tetap mungkin
   A minta pemindai: false, B minta printer: false
   dengan lock() biasa, keduanya menunggu selamanya`,

  proyek: [
    {
      nama: 'Deadlock yang tetap lolos (tugas Sistem Operasi)',
      isi: `Di tugas Sistem Operasi kelompokku menulis dua thread yang mengunci dua mutex dengan urutan terbalik. Saat kuuji ulang, versi tanpa \`sleep\` macet di 117 dari 300 kali.

Aku berharap Rust menolak program itu. **Tidak.** Dua \`Mutex\`, dua thread, urutan terbalik: lolos kompilasi tanpa peringatan. Bagian 6 menunjukkan keadaan macetnya.

Jadi kutimbang lagi apa yang sebenarnya dijanjikan:

| Bug di tugas itu | C dengan pthread | Rust |
|---|---|---|
| mengubah data tanpa kunci | lolos | ditolak |
| lupa \`unlock\` | lolos | tidak bisa terjadi |
| urutan kunci terbalik | lolos | **lolos** |

Dua dari tiga. Baris terakhir masih memerlukan obat yang sama dengan di laporan kami: semua thread mengambil kunci dalam urutan yang sama.

Kalimat "Rust membuat konkurensi aman" jadi perlu dilengkapi: aman dari **data race**. Selebihnya masih bagian kita.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira Rust mencegah deadlock',
      kenapa: 'Program macet tanpa pesan.',
      benar: 'Satu urutan kunci, atau satu kunci saja.'
    },
    {
      salah: 'Memakai `load` lalu `store` pada atom',
      kenapa: 'Tambahan dari thread lain hilang.',
      benar: '`fetch_add` atau `fetch_update`.'
    },
    {
      salah: 'Memegang kunci sambil menunggu jaringan',
      kenapa: 'Semua thread lain ikut menunggu.',
      benar: 'Salin yang perlu, lepaskan, baru kirim.'
    },
    {
      salah: 'Menambah thread tanpa mengukur',
      kenapa: 'Pembagian kecil malah lebih lambat.',
      benar: 'Bandingkan dengan satu thread di mode rilis.'
    }
  ],

  analogi: `Dapur restoran. Kalau setiap koki punya talenan sendiri, tidak ada yang bertabrakan. Kalau hanya ada satu pisau bagus, ia digantung dan diambil bergantian. Dan kalau koki A memegang pisau sambil menunggu talenan, sedangkan koki B memegang talenan sambil menunggu pisau, tidak ada aturan dapur yang bisa menolong selain "ambil pisau dulu, baru talenan".`,

  latihan: [
    'Hapus `Arc` di Bagian 2 dan baca pesannya.',
    'Ubah Bagian 1 menjadi 8 thread. Apakah hasilnya tetap 4.203?',
    'Tulis ulang Bagian 2 dengan saluran, tanpa `Mutex`.',
    'Buat deadlock sungguhan dengan dua thread, lalu perbaiki urutannya.'
  ]
});

TOPICS.push({
  id: 'rust-proyek',
  judul: 'Modul, Pengujian & Proyek Kecil',
  kategori: 'rust',
  tag: ['rust', 'modul', 'cargo test', 'unit test', 'proyek', 'game ular', 'visibilitas'],
  ringkas: 'Modul menyembunyikan yang tidak perlu dilihat, dan pengujian tinggal di berkas yang sama. Proyek kecilnya: logika game ular tanpa gambar, dengan empat uji yang masing-masing menjaga satu bug lama.',

  fungsi: `**Menyusun program yang lebih besar dari satu layar, dan berani mengubahnya.**

Terpakai di:

- **Proyek pertama** — dari satu berkas menjadi beberapa
- **Pustaka** — menentukan apa yang boleh dipakai orang
- **Perbaikan bug** — tulis ujinya dulu, baru perbaiki
- **Refactor** — tahu dalam satu detik apakah ada yang rusak`,

  feynman: {
    inti: `Mobil punya setir, pedal, dan **kap mesin**. Kamu tidak perlu membuka kap untuk menyetir. Karena tertutup, bengkel boleh mengganti mesinnya tanpa mengubah cara menyetirmu.

Modul adalah kap mesin. Yang ditandai \`pub\` adalah setirnya.

Lalu ada pemeriksaan sebelum berangkat: rem berfungsi, lampu menyala. Daftarnya pendek dan **dijalankan setiap kali**, bukan hanya saat curiga. Setiap kali kamu pernah mogok, tambahkan satu baris ke daftar itu. Itulah pengujian.`,
    istilah: [
      { awam: 'ruangan bernama untuk kode', teknis: 'modul (`mod`)' },
      { awam: 'boleh dilihat dari luar', teknis: '`pub`' },
      { awam: 'fungsi yang memeriksa kode lain', teknis: '`#[test]`' },
      { awam: 'hanya ikut saat menguji', teknis: '`#[cfg(test)]`' },
      { awam: 'bug yang sengaja dipasang untuk menguji ujinya', teknis: 'mutasi' }
    ],
    uji: [
      'Kenapa isian `arah` dibuat tidak `pub`?',
      'Bagaimana tahu bahwa sebuah uji benar-benar menjaga sesuatu?',
      'Kenapa logikanya dipisah dari gambar?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memecah program menjadi modul, menulis uji, dan membuktikan ujinya berguna.',
    alat: ['`cargo test`', 'Crate `macroquad` atau Bevy kalau ingin menggambarnya'],
    langkah: [
      { judul: 'Pisahkan logika dari tampilan',
        isi: `Logika tidak tahu ada layar.` },
      { judul: 'Buat modulnya',
        isi: `\`mod ular;\` mencari berkas \`src/ular.rs\`.` },
      { judul: 'Tutup semuanya',
        isi: `Buka dengan \`pub\` satu per satu saat diperlukan.` },
      { judul: 'Tulis uji untuk bug lama',
        isi: `Satu uji, satu bug.` },
      { judul: 'Rusak dengan sengaja',
        isi: `Uji yang tetap hijau tidak menjaga apa-apa.` }
    ],
    cek: [
      '`cargo test` hijau dan selesai dalam hitungan detik',
      'Setiap uji pernah terlihat merah',
      'Acaknya memakai bibit',
      'Tidak ada isian `pub` yang bisa merusak keadaan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — tiga bug yang dipasang kembali',

  konsep: `
**Susunan proyek**

| Berkas | Isinya |
|---|---|
| \`Cargo.toml\` | nama, edisi, dan crate yang dipakai |
| \`src/main.rs\` | pintu masuk program |
| \`src/lib.rs\` | pintu masuk pustaka |
| \`src/ular.rs\` | modul \`ular\` |
| \`tests/\` | uji dari luar, seperti pemakai |

**Tertutup sejak awal**

Semua isi modul tertutup kecuali diberi \`pub\`. Di contoh, \`arah\` hanya bisa diubah lewat \`tekan\`, jadi aturan "tidak boleh berbalik" tidak bisa dilewati. Uji boleh melihat yang tertutup karena tinggal di dalamnya.

**Menguji ujinya**

Uji yang hijau belum berarti apa-apa sampai kamu melihatnya **merah** saat kodenya salah. Caranya: pasang bug dengan sengaja, jalankan, pastikan ada yang gagal, lalu kembalikan.

**Memasang crate**

\`cargo add rand\` menulis ke \`Cargo.toml\`, dan versinya dikunci di \`Cargo.lock\`. Periksa siapa yang membuatnya, dan jangan memasang satu crate untuk satu fungsi.

**Setelah ini**

- Alat baris perintah dengan \`clap\`
- Server kecil dengan \`axum\`
- Latihan pendek di Rustlings, yang memintamu memperbaiki kode rusak
`,

  logicSyntax: [
    {
      bahasa: 'rust',
      kode: String.raw`let di_papan = (0..LEBAR).contains(&kepala.0)
    && (0..TINGGI).contains(&kepala.1);

// hasil cargo test:
// test uji::apel_tidak_pernah_di_badan ... ok
// test uji::dinding_kanan_mematikan_tepat_di_tepi ... ok
// test uji::dua_tombol_cepat_tidak_membalik_ular ... ok
// test uji::makan_menambah_panjang_dan_skor ... ok
// test result: ok. 4 passed; 0 failed`,
      penjelasan: `
**Bagian 1**: pemain otomatis mengejar apel tanpa berpikir. Rata-ratanya 8,9 apel, tertinggi 31, dan ada yang nol: apelnya muncul tepat di belakangnya, ia terus menekan arah berlawanan yang selalu ditolak, lalu menabrak dinding.

**Bagian 2**: 200 permainan diulang dan hasilnya sama persis, karena acaknya berbibit.

**Pengujiannya** tidak terlihat di keluaran program, karena hanya ikut saat \`cargo test\`. Hasilnya ada di komentar di atas: empat uji, semuanya lolos.
`
    }
  ],

  kode: {
    rust: String.raw`// Proyek kecil: logika game ular tanpa gambar,
// dibagi menjadi modul dan diuji.

mod acak {
    /// Pembangkit acak kecil, supaya permainan bisa diulang.
    pub struct Acak(pub u64);

    impl Acak {
        pub fn kurang_dari(&mut self, n: usize) -> usize {
            self.0 ^= self.0 << 13;
            self.0 ^= self.0 >> 7;
            self.0 ^= self.0 << 17;
            (self.0 % n as u64) as usize
        }
    }
}

mod ular {
    use super::acak::Acak;
    use std::collections::VecDeque;

    pub const LEBAR: i32 = 26;
    pub const TINGGI: i32 = 15;
    type Titik = (i32, i32);

    #[derive(Debug, Clone, Copy, PartialEq)]
    pub enum Arah { Atas, Bawah, Kiri, Kanan }

    impl Arah {
        fn geser(self) -> Titik {
            match self {
                Arah::Atas => (0, -1),
                Arah::Bawah => (0, 1),
                Arah::Kiri => (-1, 0),
                Arah::Kanan => (1, 0),
            }
        }
    }

    #[derive(Debug, Clone, Copy, PartialEq)]
    pub enum Hasil { Jalan, Makan, Mati }

    pub struct Game {
        pub badan: VecDeque<Titik>,
        pub apel: Titik,
        pub skor: u32,
        arah: Arah,      // tidak bisa diubah sembarangan dari luar
        gerak: Arah,     // arah yang benar-benar terakhir dijalani
        acak: Acak,
    }

    impl Game {
        pub fn baru(bibit: u64) -> Self {
            let mut g = Game {
                badan: [(5, 7), (4, 7), (3, 7)].into(),
                apel: (0, 0),
                skor: 0,
                arah: Arah::Kanan,
                gerak: Arah::Kanan,
                acak: Acak(bibit.max(1)),
            };
            g.taruh_apel();
            g
        }

        fn taruh_apel(&mut self) {
            let kosong: Vec<Titik> = (0..TINGGI)
                .flat_map(|y| (0..LEBAR).map(move |x| (x, y)))
                .filter(|t| !self.badan.contains(t))
                .collect();
            if !kosong.is_empty() {
                self.apel = kosong[self.acak.kurang_dari(kosong.len())];
            }
        }

        pub fn tekan(&mut self, a: Arah) {
            let (p, q) = (a.geser(), self.gerak.geser());
            if (p.0 + q.0, p.1 + q.1) != (0, 0) {
                self.arah = a; // berbalik arah diabaikan
            }
        }

        pub fn langkah(&mut self) -> Hasil {
            self.gerak = self.arah;
            let (dx, dy) = self.arah.geser();
            let kepala = (self.badan[0].0 + dx, self.badan[0].1 + dy);
            let di_papan = (0..LEBAR).contains(&kepala.0)
                && (0..TINGGI).contains(&kepala.1);
            let makan = kepala == self.apel;
            if !makan {
                self.badan.pop_back(); // ekor pergi lebih dulu
            }
            if !di_papan || self.badan.contains(&kepala) {
                return Hasil::Mati;
            }
            self.badan.push_front(kepala);
            if !makan {
                return Hasil::Jalan;
            }
            self.skor += 1;
            self.taruh_apel();
            Hasil::Makan
        }
    }
}

use ular::{Arah, Game, Hasil};

/// Pemain otomatis: mengejar apel tanpa berpikir panjang.
fn main_otomatis(bibit: u64) -> (u32, u32) {
    let mut g = Game::baru(bibit);
    for detak in 0..5000 {
        let ((x, y), (ax, ay)) = (g.badan[0], g.apel);
        g.tekan(match (ax - x, ay - y) {
            (d, _) if d > 0 => Arah::Kanan,
            (d, _) if d < 0 => Arah::Kiri,
            (_, d) if d > 0 => Arah::Bawah,
            _ => Arah::Atas,
        });
        if g.langkah() == Hasil::Mati {
            return (g.skor, detak);
        }
    }
    (g.skor, 5000)
}

fn main() {
    let hasil: Vec<_> = (1..=200).map(main_otomatis).collect();
    let skor: Vec<u32> = hasil.iter().map(|h| h.0).collect();
    println!("1) 200 permainan otomatis");
    println!("   skor terendah {}, tertinggi {}, rata-rata {:.1}",
        skor.iter().min().unwrap(), skor.iter().max().unwrap(),
        skor.iter().sum::<u32>() as f64 / 200.0);

    println!("\n2) Diputar ulang dengan bibit yang sama");
    let lagi: Vec<_> = (1..=200).map(main_otomatis).collect();
    println!("   hasil sama persis: {}", hasil == lagi);
}

#[cfg(test)]
mod uji {
    use super::*;

    #[test]
    fn dinding_kanan_mematikan_tepat_di_tepi() {
        let mut g = Game::baru(1);
        g.apel = (0, 0);
        let langkah = (1..).find(|_| g.langkah() == Hasil::Mati);
        assert_eq!(langkah, Some(ular::LEBAR - 5));
    }

    #[test]
    fn dua_tombol_cepat_tidak_membalik_ular() {
        let mut g = Game::baru(1);
        g.tekan(Arah::Atas);
        g.tekan(Arah::Kiri); // sebelum sempat bergerak ke atas
        assert_ne!(g.langkah(), Hasil::Mati);
    }

    #[test]
    fn apel_tidak_pernah_di_badan() {
        for bibit in 1..500 {
            let g = Game::baru(bibit);
            assert!(!g.badan.contains(&g.apel));
        }
    }

    #[test]
    fn makan_menambah_panjang_dan_skor() {
        let mut g = Game::baru(1);
        g.apel = (6, 7);
        assert_eq!(g.langkah(), Hasil::Makan);
        assert_eq!((g.badan.len(), g.skor), (4, 1));
    }
}`
  },

  output: `1) 200 permainan otomatis
   skor terendah 0, tertinggi 31, rata-rata 8.9

2) Diputar ulang dengan bibit yang sama
   hasil sama persis: true`,

  proyek: [
    {
      nama: 'Game ular PBO-ku, dengan tiga bug dipasang lagi (proyek PBO)',
      isi: `Di topik Framework game aku menulis: langkah pertama bukan memasang Godot, melainkan memisahkan logika ular dari gambarnya. Topik ini mengerjakannya, dalam Rust. Papannya sama, 26 × 15 kotak. Ular aslinya mulai dengan enam bagian; di sini tiga.

Versi Java-ku punya tiga masalah yang sudah kubahas di Pemrograman Game. Masing-masing kini punya satu uji. Untuk memastikan ujinya bukan hiasan, bug lamanya **kupasang kembali** satu per satu:

| Bug yang dipasang | Uji yang gagal |
|---|---|
| batas kanan lebih satu kotak | \`dinding_kanan_mematikan_tepat_di_tepi\` |
| dua tombol cepat membalik ular | \`dua_tombol_cepat_tidak_membalik_ular\` |
| apel boleh muncul di badan | \`apel_tidak_pernah_di_badan\` |

Setiap bug menggagalkan tepat satu uji, dan tiga lainnya tetap hijau. Jadi kalau suatu hari ada yang merah, namanya langsung memberitahuku apa yang rusak.

Yang kusadari: Rust tidak mencegah satu pun dari ketiganya. Batas yang salah satu kotak tetap kode yang sah. Kompilator menjaga memori, dan **uji menjaga maksudku**. Aku butuh keduanya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menandai semuanya `pub`',
      kenapa: 'Tidak ada yang bisa diubah tanpa merusak pemakainya.',
      benar: 'Buka hanya yang dipakai dari luar.'
    },
    {
      salah: 'Menulis uji yang tidak pernah merah',
      kenapa: 'Merasa aman tanpa alasan.',
      benar: 'Pasang bug-nya dan lihat gagal.'
    },
    {
      salah: 'Menguji lewat tampilan',
      kenapa: 'Lambat dan mudah rusak.',
      benar: 'Pisahkan logikanya, uji yang itu.'
    },
    {
      salah: 'Memasang banyak crate di hari pertama',
      kenapa: 'Kompilasi lama, dan tidak tahu mana yang perlu.',
      benar: 'Pustaka standar dulu.'
    }
  ],

  analogi: `Alarm asap. Kamu tidak menunggu kebakaran untuk tahu apakah ia bekerja. Kamu menekan tombol ujinya dan **ingin** mendengarnya berisik. Alarm yang diam saat diuji hanyalah hiasan di langit-langit.`,

  latihan: [
    'Tambahkan uji: ular boleh melangkah ke kotak yang baru ditinggalkan ekornya.',
    'Buat pemain otomatis menghindari dinding. Berapa rata-ratanya sekarang?',
    'Pasang Rust dan pecah contoh ini menjadi `main.rs`, `acak.rs`, dan `ular.rs`.',
    'Tambahkan skor tertinggi yang disimpan di berkas, dengan nomor versi.'
  ]
});
