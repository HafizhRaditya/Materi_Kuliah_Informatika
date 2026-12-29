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
  ],
  kunci: [
    {
      petunjuk: `Syarat berhentinya sekarang "sampai n menjadi 1", jadi \`while\` lebih cocok daripada \`loop\`. Simpan juga puncaknya.`,
      bahasa: 'rust',
      kode: `/// Mengembalikan (banyak langkah, angka tertinggi) sampai n menjadi 1.
fn collatz(mut n: u64) -> (u32, u64) {
    let (mut langkah, mut puncak) = (0, n);
    while n != 1 {
        n = if n % 2 == 0 { n / 2 } else { 3 * n + 1 };
        langkah += 1;
        puncak = puncak.max(n);
    }
    (langkah, puncak) // tanpa titik koma: inilah nilai kembaliannya
}

fn main() {
    for awal in [1, 6, 27, 97] {
        let (langkah, puncak) = collatz(awal);
        println!("{awal:>3}: {langkah:>3} langkah, puncak {puncak}");
    }
    let terlama = (1..10_000).max_by_key(|&n| collatz(n).0).unwrap();
    println!("terlama di bawah 10.000: {terlama}, {} langkah", collatz(terlama).0);
}`,
      keluaran: `  1:   0 langkah, puncak 1
  6:   8 langkah, puncak 16
 27: 111 langkah, puncak 9232
 97: 118 langkah, puncak 9232
terlama di bawah 10.000: 6171, 261 langkah`,
      catatan: `**27 butuh 111 langkah,** padahal angkanya kecil. Di halaman ini ia baru dihentikan di langkah ke-36, saat pertama kali melewati 1.000.

**\`mut n\` di daftar masukan** berarti fungsinya boleh mengubah salinannya sendiri. Angka milik pemanggil tidak berubah.

**Kenapa \`u64\`, bukan \`u32\`?** Puncaknya bisa jauh lebih besar daripada angka awalnya. Kalau tidak muat, mode debug berhenti dengan panic, dan itu lebih baik daripada berputar diam-diam ke angka yang salah.`
    },
    {
      petunjuk: `\`checked_mul\` mengembalikan \`Option\`. Begitu satu perkalian tidak muat, semuanya menjadi \`None\`. \`try_fold\` melakukannya untukmu.`,
      bahasa: 'rust',
      kode: `fn fakt32(n: u32) -> Option<u32> {
    (1..=n).try_fold(1u32, |hasil, k| hasil.checked_mul(k))
}

fn fakt64(n: u32) -> Option<u64> {
    (1..=n).try_fold(1u64, |hasil, k| hasil.checked_mul(k as u64))
}

fn fakt128(n: u32) -> Option<u128> {
    (1..=n).try_fold(1u128, |hasil, k| hasil.checked_mul(k as u128))
}

fn main() {
    println!("20! u32 : {:?}", fakt32(20));
    println!("20! u64 : {:?}", fakt64(20));
    println!("20! u128: {:?}", fakt128(20));
    println!("yang terbesar yang masih muat:");
    println!("   u32  sampai {}!", (1..).take_while(|&n| fakt32(n).is_some()).last().unwrap());
    println!("   u64  sampai {}!", (1..).take_while(|&n| fakt64(n).is_some()).last().unwrap());
    println!("   u128 sampai {}!", (1..).take_while(|&n| fakt128(n).is_some()).last().unwrap());
    let salah = (1..=20u32).fold(1u32, |hasil, k| hasil.wrapping_mul(k));
    println!("kalau dibiarkan berputar: {salah}");
}`,
      keluaran: `20! u32 : None
20! u64 : Some(2432902008176640000)
20! u128: Some(2432902008176640000)
yang terbesar yang masih muat:
   u32  sampai 12!
   u64  sampai 20!
   u128 sampai 34!
kalau dibiarkan berputar: 2192834560`,
      catatan: `**20! tepat masih muat di \`u64\`.** 21! sudah tidak. Menggandakan jumlah bitnya tidak menggandakan batasnya, karena faktorial tumbuh sangat cepat.

**Baris terakhir adalah yang terjadi di C tanpa peringatan:** sebuah angka yang tampak wajar dan sama sekali salah.

**\`k as u64\` harus ditulis.** Rust tidak pernah mengubah tipe angka diam-diam, bahkan dari yang kecil ke yang besar.`
    },
    {
      petunjuk: `Baris terakhir tanpa titik koma adalah nilainya. Perhatikan juga tipe angkanya: pecahan harus ditulis \`9.0\`, bukan \`9\`.`,
      bahasa: 'rust',
      kode: `fn ke_fahrenheit(c: f64) -> f64 {
    c * 9.0 / 5.0 + 32.0
}

fn rasa(c: f64) -> &'static str {
    if c >= 38.0 {
        "demam"
    } else if c >= 36.0 {
        "normal"
    } else {
        "periksa termometernya"
    }
}

fn main() {
    for c in [36.6, 38.4, 0.0, -40.0] {
        println!("{c:>6.1} C = {:>6.1} F, {}", ke_fahrenheit(c), rasa(c));
    }
}`,
      keluaran: `  36.6 C =   97.9 F, normal
  38.4 C =  101.1 F, demam
   0.0 C =   32.0 F, periksa termometernya
 -40.0 C =  -40.0 F, periksa termometernya`,
      catatan: `**Kalau titik komanya tertinggal,** pesannya tepat sasaran: \`expected f64, found ()\`, lalu \`help: remove this semicolon to return this value\`. Dengan titik koma, barisnya menjadi pernyataan, dan nilainya hilang.

**\`if\` juga menghasilkan nilai.** Semua cabangnya harus bertipe sama, dan \`else\`-nya wajib ada.

**−40 adalah satu-satunya suhu yang angkanya sama** di kedua skala. Pakai itu untuk menguji.`
    },
    {
      petunjuk: 'Kompilatornya menyebut tiga tempat: di mana variabelnya dibuat, di mana ia diubah, dan apa perbaikannya.',
      jawab: `**Pesan yang sebenarnya** untuk \`let berat = 3;\` yang diikuti \`berat += 1;\`:`,
      bahasa: 'teks',
      kode: `error[E0384]: cannot assign twice to immutable variable \`berat\`
 --> src/main.rs:4:5
  |
3 |     let berat = 3;
  |         ----- first assignment to \`berat\`
4 |     berat += 1;
  |     ^^^^^^^^^^ cannot assign twice to immutable variable
  |
help: consider making this binding mutable
  |
3 |     let mut berat = 3;
  |         +++`,
      catatan: `**Cara membacanya:**

- **Baris pertama** menyebut apa yang salah, dan kode \`E0384\`. Jalankan \`rustc --explain E0384\` untuk penjelasan panjangnya dengan contoh
- **Tanda \`^^^\`** menunjuk tempat yang salah. **Tanda \`---\`** menunjuk tempat lain yang berkaitan
- **\`help\`** sering bisa langsung disalin

**Tetapi jangan selalu menuruti \`help\`.** Ia tahu cara membuat kodenya diterima, bukan maksudmu. Kalau kamu tidak berniat mengubahnya, yang salah adalah baris 4, bukan baris 3.

**Kebiasaan yang baik:** kalau ada sepuluh galat, perbaiki yang **pertama** saja, lalu kompilasi lagi. Sisanya sering ikut hilang.`
    }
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
  ],
  kunci: [
    {
      petunjuk: 'Dua aturan: blok yang di dalam selesai lebih dulu, dan di dalam satu blok urutannya terbalik dari pembuatannya.',
      bahasa: 'rust',
      kode: `struct Simpul(&'static str);

impl Drop for Simpul {
    fn drop(&mut self) {
        println!("   ({} dibebaskan)", self.0);
    }
}

fn main() {
    let _a = Simpul("a, blok luar");
    {
        let _b = Simpul("b, blok dalam");
        let _c = Simpul("c, blok dalam");
        println!("akhir blok dalam");
    }
    let _d = Simpul("d, blok luar");
    let _ = Simpul("tanpa nama");
    println!("akhir main");
}`,
      keluaran: `akhir blok dalam
   (c, blok dalam dibebaskan)
   (b, blok dalam dibebaskan)
   (tanpa nama dibebaskan)
akhir main
   (d, blok luar dibebaskan)
   (a, blok luar dibebaskan)`,
      catatan: `**Urutannya: c, b, tanpa nama, d, a.**

**Kenapa terbalik?** Yang dibuat belakangan mungkin meminjam yang dibuat lebih dulu. Kalau yang lama dibebaskan duluan, yang baru menunjuk ke sesuatu yang sudah tidak ada.

**Jebakannya ada di \`let _ = ...\`.** Itu bukan variabel bernama garis bawah, melainkan "buang nilainya". Ia dibebaskan **saat itu juga**. \`let _d\` berbeda: namanya ada, jadi hidup sampai akhir blok. Untuk kunci dan berkas, bedanya besar: \`let _ = kunci.lock()\` langsung melepas kuncinya.`
    },
    {
      petunjuk: 'Kalau fungsinya hanya membaca, minta pinjaman. Kalau fungsinya benar-benar butuh memiliki, beri salinan.',
      bahasa: 'rust',
      kode: `/// Cara 1: cukup melihat. Pemiliknya tetap di main.
fn cetak(nama: &str) {
    println!("   halo, {nama}");
}

/// Fungsi yang memang harus memiliki, karena nilainya disimpan.
struct Daftar {
    isi: Vec<String>,
}

impl Daftar {
    fn simpan(&mut self, nama: String) {
        self.isi.push(nama);
    }
}

fn main() {
    let nama = String::from("Rust");
    cetak(&nama);
    println!("masih ada: {nama}");

    let mut d = Daftar { isi: vec![] };
    d.simpan(nama.clone()); // Cara 2: salinan diberikan, aslinya disimpan
    println!("masih ada: {nama}, di daftar: {:?}", d.isi);
    d.simpan(nama); // pemakaian terakhir: berikan saja, tidak perlu disalin
    println!("di daftar: {:?}", d.isi);
}`,
      keluaran: `   halo, Rust
masih ada: Rust
masih ada: Rust, di daftar: ["Rust"]
di daftar: ["Rust", "Rust"]`,
      catatan: `**Cara pertama hampir selalu yang benar.** Mencetak tidak butuh memiliki.

**Cara kedua untuk yang benar-benar menyimpan.** Dan di pemakaian terakhir, \`clone\` tidak diperlukan lagi.

**Perhatikan tipenya: \`&str\`, bukan \`&String\`.** Dengan \`&str\`, fungsi yang sama menerima \`String\`, potongan, dan teks yang ditulis langsung.`
    },
    {
      petunjuk: `Fungsi yang menerima \`Vec\` tanpa \`&\` menjadi pemiliknya. Supaya boleh mengubahnya, tulis \`mut\` di depan namanya.`,
      bahasa: 'rust',
      kode: `/// Mengambil alih, mengubah, lalu mengembalikan.
fn tambah(mut v: Vec<i32>, angka: i32) -> Vec<i32> {
    v.push(angka);
    v
}

/// Hanya meminjam untuk diubah.
fn tambah_pinjam(v: &mut Vec<i32>, angka: i32) {
    v.push(angka);
}

fn main() {
    let mut nilai = Vec::with_capacity(8);
    nilai.extend([10, 12]);
    let alamat = nilai.as_ptr();

    let nilai = tambah(nilai, 15);
    println!("{nilai:?}, isinya masih di tempat yang sama: {}", alamat == nilai.as_ptr());

    let mut nilai = tambah(tambah(nilai, 18), 21); // bisa dirangkai
    tambah_pinjam(&mut nilai, 99);
    println!("{nilai:?}");
}`,
      keluaran: `[10, 12, 15], isinya masih di tempat yang sama: true
[10, 12, 15, 18, 21, 99]`,
      catatan: `**Tidak ada isi yang disalin.** Yang berpindah hanya alamat, panjang, dan kapasitasnya, dua kali: masuk dan keluar.

**\`let nilai = tambah(nilai, 15)\`** membuat variabel baru dengan nama yang sama. Yang lama sudah diberikan, jadi tidak ada yang bingung.

**Mana yang lebih baik?** Untuk mengubah sesuatu di tempat, \`&mut\` lebih biasa dan lebih jelas. Bentuk "terima lalu kembalikan" berguna kalau ingin dirangkai, atau kalau bentuknya berubah di tengah jalan.`
    },
    {
      petunjuk: `Hitung juga setiap jalan keluar yang lebih awal. Di situlah \`free\` paling sering terlupa.`,
      jawab: '**Contoh:** program antrean berantai seperti di praktikum, dengan penghitung.',
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <stdlib.h>

static int pinjam = 0, kembali = 0;
static void *ambil(size_t n) { pinjam++; return malloc(n); }
static void lepas(void *p) { if (p) kembali++; free(p); }

typedef struct Simpul { int isi; struct Simpul *lanjut; } Simpul;

static Simpul *tambah(Simpul *awal, int isi) {
    Simpul *s = ambil(sizeof *s);
    s->isi = isi; s->lanjut = awal;
    return s;
}

/* Berhenti lebih awal kalau ketemu, dan lupa membersihkan catatannya. */
static int cari(Simpul *s, int isi) {
    char *catatan = ambil(64);
    for (; s; s = s->lanjut)
        if (s->isi == isi) { snprintf(catatan, 64, "ketemu"); return 1; }
    lepas(catatan);
    return 0;
}

int main(void) {
    Simpul *awal = NULL;
    for (int i = 10; i <= 14; i++) awal = tambah(awal, i);
    printf("cari 12: %d, cari 99: %d\\n", cari(awal, 12), cari(awal, 99));
    while (awal) { Simpul *lanjut = awal->lanjut; lepas(awal); awal = lanjut; }
    printf("malloc %d kali, free %d kali, bocor %d\\n", pinjam, kembali, pinjam - kembali);
    return 0;
}`,
      keluaran: `cari 12: 1, cari 99: 0
malloc 7 kali, free 6 kali, bocor 1`,
      catatan: `**Yang bocor hanya terjadi kalau pencariannya berhasil.** Kalau diuji dengan data yang tidak ketemu, semuanya tampak rapi.

**Jumlah \`malloc\` di kode bukan jumlah pemanggilannya.** Di kode hanya ada dua, tetapi dijalankan tujuh kali.

**Di Rust, \`catatan\` akan menjadi \`String\`,** dan ia dibebaskan di jalan keluar mana pun, termasuk yang lewat \`return\` di tengah. Tidak ada yang perlu diingat.

**Coba jalankan programmu dengan \`gcc -fsanitize=address\`** di Linux. Ia menunjukkan baris \`malloc\` yang tidak pernah dibebaskan.`
    }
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
  ],
  kunci: [
    {
      petunjuk: `Pinjamannya sekarang masih dibutuhkan setelah \`push\`. Bayangkan apa yang terjadi kalau isinya harus pindah tempat.`,
      jawab: '**Pesan yang sebenarnya:**',
      bahasa: 'teks',
      kode: `error[E0502]: cannot borrow \`nilai\` as mutable because it is also borrowed as immutable
 --> src/main.rs:4:5
  |
3 |     let kecil = &nilai[0];
  |                  ----- immutable borrow occurs here
4 |     nilai.push(99);
  |     ^^^^^^^^^^^^^^ mutable borrow occurs here
5 |     println!("terkecil {kecil}");
  |                         ----- immutable borrow later used here`,
      catatan: `**Bacalah sebagai cerita tiga babak:** pinjaman dimulai di baris 3, ada yang ingin menulis di baris 4, dan pinjamannya ternyata masih dipakai di baris 5.

**Bahayanya nyata.** \`push\` bisa kehabisan tempat, lalu memindahkan seluruh isinya ke alamat baru dan membebaskan yang lama. \`kecil\` akan menunjuk ke memori yang sudah tidak dimiliki siapa pun. Di C++ itu dikompilasi tanpa peringatan.

**Tiga cara memperbaikinya:**

- Cetak dulu, baru \`push\`. Pinjamannya selesai di pemakaian terakhir
- \`let kecil = nilai[0];\` tanpa \`&\`. Angka disalin, jadi tidak ada pinjaman
- Simpan **indeksnya**, bukan pinjamannya`
    },
    {
      petunjuk: `\`rsplit\` atau \`rfind\` mencari dari belakang. Pikirkan juga: apa yang dikembalikan kalau teksnya kosong, atau diakhiri spasi?`,
      bahasa: 'rust',
      kode: `fn kata_terakhir(teks: &str) -> &str {
    teks.split_whitespace().next_back().unwrap_or("")
}

fn dengan_rfind(teks: &str) -> &str {
    match teks.rfind(' ') {
        Some(i) => &teks[i + 1..],
        None => teks,
    }
}

fn main() {
    for t in ["sistem operasi", "kopi", "  dua   spasi  ", "", "secangkir kafé ☕"] {
        println!("{t:?}: {:?}, dengan rfind {:?}", kata_terakhir(t), dengan_rfind(t));
    }
    let kalimat = String::from("belajar rust pelan pelan");
    let k = kata_terakhir(&kalimat);
    let jarak = k.as_ptr() as usize - kalimat.as_ptr() as usize;
    println!("{k:?} mulai di byte {jarak} dari kalimatnya, tidak ada yang disalin");
}`,
      keluaran: `"sistem operasi": "operasi", dengan rfind "operasi"
"kopi": "kopi", dengan rfind "kopi"
"  dua   spasi  ": "spasi", dengan rfind ""
"": "", dengan rfind ""
"secangkir kafé ☕": "☕", dengan rfind "☕"
"pelan" mulai di byte 19 dari kalimatnya, tidak ada yang disalin`,
      catatan: `**Versi \`rfind\` salah untuk teks yang diakhiri spasi:** hasilnya kosong. \`split_whitespace\` mengabaikan spasi di ujung dan yang berderet.

**Hasilnya adalah jendela ke teks aslinya.** Karena itu \`kalimat\` tidak bisa diubah atau dibuang selama \`k\` masih dipakai, dan kompilatornya yang menjaga.

**\`i + 1\` aman di sini** karena spasi tepat satu byte. Untuk pemisah lain yang lebih panjang, memotong di tengah huruf membuat programnya panic.`
    },
    {
      petunjuk: 'Pisahkan menjadi dua babak: baca semuanya dulu ke tempat sementara, lalu tulis.',
      bahasa: 'rust',
      kode: `fn main() {
    let mut nilai = vec![10, 12, 15];

    // Babak 1: hanya membaca. Pinjamannya selesai di titik koma ini.
    let tambahan: Vec<i32> = nilai.iter().map(|v| v * 2).collect();
    // Babak 2: hanya menulis.
    nilai.extend(tambahan);
    println!("dikumpulkan dulu : {nilai:?}");

    // Dengan indeks: batasnya dicatat sebelum mulai.
    let mut lain = vec![10, 12, 15];
    for i in 0..lain.len() {
        let v = lain[i]; // disalin, bukan dipinjam
        lain.push(v * 2);
    }
    println!("dengan indeks    : {lain:?}");

    // Kalau maksudnya mengubah di tempat, tidak perlu daftar kedua.
    let mut ganda = vec![10, 12, 15];
    for v in &mut ganda {
        *v *= 2;
    }
    println!("mengubah di tempat: {ganda:?}");
}`,
      keluaran: `dikumpulkan dulu : [10, 12, 15, 20, 24, 30]
dengan indeks    : [10, 12, 15, 20, 24, 30]
mengubah di tempat: [20, 24, 30]`,
      catatan: `**Kalau kode aslinya diterima, ia tidak akan pernah selesai:** setiap angka yang ditambahkan ikut ditelusuri, lalu menambah angka lagi. Penolakan itu menunjukkan bug yang sesungguhnya.

**\`0..lain.len()\` dihitung sekali di awal,** jadi yang ditelusuri hanya tiga angka pertama.

**Pilih yang pertama kalau bisa.** Dua babaknya terlihat jelas, dan tidak ada indeks yang bisa salah.`
    },
    {
      petunjuk: 'Lihat masukannya. Untuk fungsi yang mana kompilatornya bisa menebak sendiri asal hasilnya?',
      jawab: `**\`kata_pertama\` hanya punya satu masukan pinjaman.** Hasilnya pasti berasal dari sana, jadi Rust mengisinya sendiri. **\`terpanjang\` punya dua,** dan tidak ada yang tahu dari mana hasilnya. Pesannya mengatakan persis itu:`,
      bahasa: 'teks',
      kode: `error[E0106]: missing lifetime specifier
 --> src/main.rs:1:36
  |
1 | fn terpanjang(a: &str, b: &str) -> &str {
  |                  ----     ----     ^ expected named lifetime parameter
  |
  = help: this function's return type contains a borrowed value, but the
          signature does not say whether it is borrowed from \`a\` or \`b\``,
      catatan: `**Kenapa kompilatornya tidak melihat isi fungsinya saja?** Karena yang memanggil hanya boleh bergantung pada tanda tangannya. Kalau tidak, mengubah isi satu fungsi bisa merusak program orang lain di tempat yang jauh.

**\`'a\` di sini berarti:** hasilnya hanya boleh dipakai selama **keduanya** masih ada.

**Kalau hasilnya selalu dari \`a\`,** katakan begitu, dan \`b\` menjadi bebas: \`fn pilih<'a>(a: &'a str, b: &str) -> &'a str\`.

**Satu aturan lagi:** di dalam method, kalau ada \`&self\`, hasilnya dianggap berasal dari \`self\`. Itulah kenapa method jarang butuh \`'a\`.`
    }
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
  ],
  kunci: [
    {
      petunjuk: 'Tambahkan satu baris di enum-nya saja, lalu kompilasi. Kerjakan setiap galat yang muncul sampai habis.',
      bahasa: 'rust',
      kode: `#[derive(Debug, Clone, PartialEq)]
enum Status {
    Diterima,
    Dicuci { mesin: u8 },
    Disetrika { petugas: String }, // baru
    Selesai { total: u32 },
    Diambil { total: u32 },
}
use Status::*;

fn lanjut(s: Status, kg: f64) -> Option<Status> {
    match s {
        Diterima => Some(Dicuci { mesin: 2 }),
        Dicuci { .. } => Some(Disetrika { petugas: "petugas pagi".into() }), // diubah
        Disetrika { .. } => Some(Selesai { total: (kg * 7000.0) as u32 }),   // baru
        Selesai { total } => Some(Diambil { total }),
        Diambil { .. } => None,
    }
}

fn boleh_batal(s: &Status) -> bool {
    match s {
        Diterima | Dicuci { .. } => true,
        Disetrika { .. } | Selesai { .. } | Diambil { .. } => false, // keputusan baru
    }
}

fn main() {
    let mut s = Diterima;
    loop {
        println!("{s:?}, boleh dibatalkan: {}", boleh_batal(&s));
        match lanjut(s, 3.5) {
            Some(berikut) => s = berikut,
            None => break,
        }
    }
}`,
      keluaran: `Diterima, boleh dibatalkan: true
Dicuci { mesin: 2 }, boleh dibatalkan: true
Disetrika { petugas: "petugas pagi" }, boleh dibatalkan: false
Selesai { total: 24500 }, boleh dibatalkan: false
Diambil { total: 24500 }, boleh dibatalkan: false`,
      catatan: `**Setelah enum-nya diubah, kompilatornya berkata** \`non-exhaustive patterns: Status::Disetrika { .. } not covered\`, sekali untuk setiap \`match\` yang belum mengenalnya.

**Yang tidak akan ia temukan:** baris \`Dicuci => Selesai\` masih sah menurutnya. Pesanannya akan melompati setrika, dan itu harus kamu perbaiki sendiri.

**Ia juga memaksamu mengambil keputusan** yang mudah terlupa: apakah pesanan yang sedang disetrika masih boleh dibatalkan? \`matches!\` di halaman ini **tidak** memberi peringatan, karena ia diam-diam menganggap sisanya \`false\`.`
    },
    {
      petunjuk: 'Setiap bentuk membawa data yang berbeda. Letakkan ukurannya di dalam enum-nya.',
      bahasa: 'rust',
      kode: `use std::f64::consts::PI;

#[derive(Debug)]
enum Bentuk {
    Lingkaran { r: f64 },
    Persegi { sisi: f64 },
    Segitiga { a: f64, b: f64, c: f64 }, // tiga sisinya
}

impl Bentuk {
    fn luas(&self) -> Option<f64> {
        match self {
            Self::Lingkaran { r } => Some(PI * r * r),
            Self::Persegi { sisi } => Some(sisi * sisi),
            Self::Segitiga { a, b, c } => {
                let s = (a + b + c) / 2.0;
                let kuadrat = s * (s - a) * (s - b) * (s - c);
                (kuadrat > 0.0).then(|| kuadrat.sqrt()) // 1, 2, 9 bukan segitiga
            }
        }
    }
}

fn main() {
    let semua = [
        Bentuk::Lingkaran { r: 2.0 },
        Bentuk::Persegi { sisi: 3.0 },
        Bentuk::Segitiga { a: 3.0, b: 4.0, c: 5.0 },
        Bentuk::Segitiga { a: 1.0, b: 2.0, c: 9.0 },
    ];
    for b in &semua {
        match b.luas() {
            Some(l) => println!("{l:>6.2}  {b:?}"),
            None => println!("tidak ada luasnya: {b:?}"),
        }
    }
    println!("jumlah {:.2}", semua.iter().filter_map(Bentuk::luas).sum::<f64>());
}`,
      keluaran: ` 12.57  Lingkaran { r: 2.0 }
  9.00  Persegi { sisi: 3.0 }
  6.00  Segitiga { a: 3.0, b: 4.0, c: 5.0 }
tidak ada luasnya: Segitiga { a: 1.0, b: 2.0, c: 9.0 }
jumlah 27.57`,
      catatan: `**Bandingkan dengan satu struct berisi \`jenis\`, \`r\`, \`sisi\`, \`a\`, \`b\`, \`c\`.** Di sana ada lingkaran yang punya sisi, dan tidak ada yang melarangnya.

**\`Option\` dipakai karena tidak semua tiga angka membentuk segitiga.** Tanpa pemeriksaan itu, akar dari bilangan negatif menghasilkan \`NaN\`, dan \`NaN\` merusak jumlahnya diam-diam.`
    },
    {
      petunjuk: `Ungkapan bisa memuat ungkapan lain. Supaya ukurannya pasti, isinya ditaruh di dalam \`Box\`.`,
      bahasa: 'rust',
      kode: `#[derive(Debug)]
enum Ung {
    Angka(i64),
    Tambah(Box<Ung>, Box<Ung>),
    Kali(Box<Ung>, Box<Ung>),
    Bagi(Box<Ung>, Box<Ung>),
}
use Ung::*;

fn b(u: Ung) -> Box<Ung> {
    Box::new(u)
}

fn hitung(u: &Ung) -> Option<i64> {
    Some(match u {
        Angka(n) => *n,
        Tambah(x, y) => hitung(x)?.checked_add(hitung(y)?)?,
        Kali(x, y) => hitung(x)?.checked_mul(hitung(y)?)?,
        Bagi(x, y) => hitung(x)?.checked_div(hitung(y)?)?, // dibagi nol: None
    })
}

fn tulis(u: &Ung) -> String {
    match u {
        Angka(n) => n.to_string(),
        Tambah(x, y) => format!("({} + {})", tulis(x), tulis(y)),
        Kali(x, y) => format!("{} * {}", tulis(x), tulis(y)),
        Bagi(x, y) => format!("{} / {}", tulis(x), tulis(y)),
    }
}

fn main() {
    let benar = Tambah(b(Angka(2)), b(Kali(b(Angka(3)), b(Angka(4)))));
    let salah = Kali(b(Tambah(b(Angka(2)), b(Angka(3)))), b(Angka(4)));
    let nol = Bagi(b(Angka(7)), b(Angka(0)));
    for u in [&benar, &salah, &nol] {
        println!("{:<12} = {:?}", tulis(u), hitung(u));
    }
}`,
      keluaran: `(2 + 3 * 4)  = Some(14)
(2 + 3) * 4  = Some(20)
7 / 0        = None`,
      catatan: `**Aturan "kali lebih dulu" tidak ada di dalam \`hitung\`.** Ia ada di **bentuk pohonnya**: perkaliannya berada lebih dalam, jadi dihitung lebih dulu. Menyusun pohon dari teks adalah tugas pengurai (parser).

**Tanpa \`Box\` kompilatornya menolak** dengan \`recursive type has infinite size\`. Kotak berisi kotak berisi kotak tidak punya ukuran.

**Beginilah semua bahasa pemrograman bekerja di dalamnya.** Tambahkan \`Variabel\` dan \`Jika\`, dan kamu punya bahasa kecil.`
    },
    {
      petunjuk: `Cari \`switch\` yang punya \`default\`. Hapus \`default\`-nya saat menulis \`match\`, dan lihat apa yang selama ini ia tutupi.`,
      jawab: `**Contoh:** tombol arah di sebuah game, semula ditulis di C++ dengan \`default: break;\`.`,
      bahasa: 'rust',
      kode: `#[derive(Debug, Clone, Copy)]
enum Tombol { Atas, Bawah, Kiri, Kanan, Jeda, Keluar }

/* Versi lama di C++:
     switch (t) {
       case ATAS:  y--;          <- lupa break, jatuh ke BAWAH
       case BAWAH: y++; break;
       case KIRI:  x--; break;
       case KANAN: x++; break;
       default: break;           <- JEDA dan KELUAR hilang di sini
     }                                                            */

#[derive(Debug, PartialEq)]
enum Akibat { Geser(i32, i32), Berhenti, Selesai }

fn tekan(t: Tombol) -> Akibat {
    match t {
        Tombol::Atas => Akibat::Geser(0, -1),
        Tombol::Bawah => Akibat::Geser(0, 1),
        Tombol::Kiri => Akibat::Geser(-1, 0),
        Tombol::Kanan => Akibat::Geser(1, 0),
        Tombol::Jeda => Akibat::Berhenti,
        Tombol::Keluar => Akibat::Selesai,
    }
}

fn main() {
    use Tombol::*;
    for t in [Atas, Bawah, Kiri, Kanan, Jeda, Keluar] {
        println!("{t:?} -> {:?}", tekan(t));
    }
}`,
      keluaran: `Atas -> Geser(0, -1)
Bawah -> Geser(0, 1)
Kiri -> Geser(-1, 0)
Kanan -> Geser(1, 0)
Jeda -> Berhenti
Keluar -> Selesai`,
      catatan: `**Dua kesalahan ditemukan sekaligus:**

- **Lupa \`break\`.** Tombol atas mengurangi lalu menambah, jadi ularnya diam. \`match\` tidak bisa jatuh ke cabang berikutnya
- **\`default\` menelan yang terlupa.** Tombol jeda ditekan, tidak terjadi apa-apa, dan tidak ada peringatan

**\`match\` menghasilkan nilai,** sedangkan \`switch\` mengubah variabel di luarnya. Karena itu fungsi ini bisa diuji tanpa game-nya.

**Kalau kamu menulis \`_ => ...\`,** kamu mengembalikan \`default\` beserta masalahnya. Pakai hanya kalau sisanya memang tidak akan pernah penting.`
    }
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
  ],
  kunci: [
    {
      petunjuk: `Periksa kosong **sebelum** \`parse\`, karena bagi \`parse\` keduanya sama-sama gagal membaca angka.`,
      bahasa: 'rust',
      kode: `use std::fmt;
use std::num::ParseIntError;

#[derive(Debug, PartialEq)]
enum Galat {
    Kosong,
    BukanAngka(ParseIntError),
    DiLuar { nilai: i32, maks: i32 },
}

impl fmt::Display for Galat {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            Galat::Kosong => write!(f, "belum diisi"),
            Galat::BukanAngka(e) => write!(f, "bukan angka ({e})"),
            Galat::DiLuar { nilai, maks } => write!(f, "{nilai} di luar 0 sampai {maks}"),
        }
    }
}

impl From<ParseIntError> for Galat {
    fn from(e: ParseIntError) -> Self {
        Galat::BukanAngka(e)
    }
}

fn kendaraan(teks: &str) -> Result<i32, Galat> {
    let teks = teks.trim();
    if teks.is_empty() {
        return Err(Galat::Kosong);
    }
    let nilai: i32 = teks.parse()?;
    if !(0..=70).contains(&nilai) {
        return Err(Galat::DiLuar { nilai, maks: 70 });
    }
    Ok(nilai)
}

fn main() {
    for t in ["42", "", "   ", "banyak", "4 2", "99999999999", "71"] {
        match kendaraan(t) {
            Ok(n) => println!("{t:?}: {n}"),
            Err(Galat::Kosong) => println!("{t:?}: tidak ditampilkan merah, orangnya belum mengisi"),
            Err(e) => println!("{t:?}: {e}"),
        }
    }
}`,
      keluaran: `"42": 42
"": tidak ditampilkan merah, orangnya belum mengisi
"   ": tidak ditampilkan merah, orangnya belum mengisi
"banyak": bukan angka (invalid digit found in string)
"4 2": bukan angka (invalid digit found in string)
"99999999999": bukan angka (number too large to fit in target type)
"71": 71 di luar 0 sampai 70`,
      catatan: `**Kenapa dipisahkan?** Karena tindakannya berbeda. Isian yang belum disentuh tidak perlu dimarahi, sedangkan "banyak" perlu.

**\`trim\` lebih dulu,** supaya tiga spasi juga dianggap kosong.

**Angka yang terlalu besar masuk ke \`BukanAngka\`,** dengan pesan "number too large". Kalau penggunanya perlu dibedakan, periksa \`e.kind()\`.`
    },
    {
      petunjuk: 'Rata-rata dari nol angka tidak ada. Itu bukan galat dan bukan nol. Tipe apa yang cocok?',
      bahasa: 'rust',
      kode: `use std::num::ParseIntError;

/// Ok(None): tidak ada datanya. Err: ada data yang tidak bisa dibaca.
fn rata(teks: &str) -> Result<Option<f64>, ParseIntError> {
    if teks.trim().is_empty() {
        return Ok(None);
    }
    let angka: Vec<i32> = teks.split(',').map(|t| t.trim().parse()).collect::<Result<_, _>>()?;
    Ok(Some(angka.iter().sum::<i32>() as f64 / angka.len() as f64))
}

fn main() {
    for t in ["3,5,8", " 4 , 6 ", "7", "", "3,x,8", "3,,8"] {
        match rata(t) {
            Ok(Some(r)) => println!("{t:?}: {r:.2}"),
            Ok(None) => println!("{t:?}: belum ada data"),
            Err(e) => println!("{t:?}: tidak bisa dibaca ({e})"),
        }
    }
    println!("tanpa pemeriksaan: 0/0 = {}", 0.0_f64 / 0.0);
}`,
      keluaran: `"3,5,8": 5.33
" 4 , 6 ": 5.00
"7": 7.00
"": belum ada data
"3,x,8": tidak bisa dibaca (invalid digit found in string)
"3,,8": tidak bisa dibaca (cannot parse integer from empty string)
tanpa pemeriksaan: 0/0 = NaN`,
      catatan: `**Tiga keadaan, tiga tanggapan.** Itulah gunanya \`Result<Option<f64>, _>\`. Awalnya terasa berlebihan, sampai kamu harus menampilkannya di layar.

**Baris terakhir adalah yang terjadi kalau tidak diperiksa:** \`NaN\`. Pembagian pecahan dengan nol tidak menghentikan program. Yang menghentikan adalah pembagian bilangan bulat.

**\`collect\` ke \`Result\`** berhenti di galat pertama. Kalau ingin melewati yang rusak, pakai \`flat_map\` seperti di halaman ini, tetapi katakan kepada penggunanya berapa yang dilewati.`
    },
    {
      petunjuk: `Ubah tipe hasil fungsinya menjadi \`Result<..., Box<dyn Error>>\`, lalu setiap \`unwrap()\` tinggal diganti \`?\`.`,
      jawab: `**Contoh khas dari internet,** membaca pengaturan dengan tiga \`unwrap\`:

\`let isi = fs::read_to_string(p).unwrap(); let port: u16 = isi.trim().parse().unwrap(); ...\``,
      bahasa: 'rust',
      kode: `use std::error::Error;
use std::fs;

fn baca_port(berkas: &str) -> Result<u16, Box<dyn Error>> {
    let isi = fs::read_to_string(berkas)?; // semula unwrap
    let baris = isi
        .lines()
        .find(|b| b.starts_with("port="))
        .ok_or("tidak ada baris port=")?; // semula unwrap pada Option
    Ok(baris["port=".len()..].trim().parse()?) // semula unwrap
}

fn main() -> Result<(), Box<dyn Error>> {
    let p = std::env::temp_dir().join("latihan-port.txt");
    let p = p.to_str().ok_or("alamat berkas bukan UTF-8")?;
    for isi in ["nama=toko\\nport=8080\\n", "nama=toko\\n", "port=delapan\\n", "port=70000\\n"] {
        fs::write(p, isi)?;
        match baca_port(p) {
            Ok(n) => println!("port {n}"),
            Err(e) => println!("gagal: {e}"),
        }
    }
    fs::remove_file(p)?;
    println!("berkas tidak ada: {}", baca_port(p).is_err());
    Ok(())
}`,
      keluaran: `port 8080
gagal: tidak ada baris port=
gagal: invalid digit found in string
gagal: number too large to fit in target type
berkas tidak ada: true`,
      catatan: `**\`?\` pada \`Option\` tidak bisa langsung** di fungsi yang mengembalikan \`Result\`. \`ok_or\` mengubahnya dulu, dan memaksamu menulis pesannya.

**\`Box<dyn Error>\` cukup untuk program kecil,** karena menerima galat jenis apa pun. Untuk pustaka, buat enum sendiri supaya pemakainya bisa membedakan.

**Kapan \`unwrap\` boleh?** Di contoh, di uji, dan kalau kamu bisa menjelaskan kenapa itu mustahil gagal. Untuk yang terakhir, pakai \`expect("alasannya")\`.`
    },
    {
      petunjuk: `Cari fungsi yang punya \`return\` di dalam \`if\` atau \`for\`, tetapi tidak punya apa-apa di baris terakhirnya.`,
      bahasa: 'python',
      kode: `def cari_harga(menu, nama):                     # kelihatannya selalu mengembalikan angka
    for n, h in menu:
        if n == nama: return h
def cari_baik(menu, nama) -> int | None:
    """Harga dalam rupiah, atau None kalau tidak ada di menu."""
    for n, h in menu:
        if n == nama: return h
    return None                                 # ditulis dengan sengaja
menu = [("kopi", 12000), ("teh", 8000)]
print("ada      :", cari_harga(menu, "kopi")); print("tidak ada:", cari_harga(menu, "susu"))
try: print(cari_harga(menu, "susu") * 2)
except TypeError as e: print("rusaknya di tempat lain:", e)
h = cari_baik(menu, "susu"); print("dipakai dengan benar:", "tidak ada di menu" if h is None else h * 2)`,
      keluaran: `ada      : 12000
tidak ada: None
rusaknya di tempat lain: unsupported operand type(s) for *: 'NoneType' and 'int'
dipakai dengan benar: tidak ada di menu`,
      catatan: `**Pesannya muncul di baris perkalian,** bukan di fungsi yang lupa. Kalau hasilnya disimpan dulu ke basis data, jaraknya bisa berhari-hari.

**Di Rust, fungsi yang sama harus mengembalikan \`Option<i32>\`,** atau kompilatornya menolak. Pemanggilnya pun tidak bisa mengalikannya sebelum memeriksa.

**Di Python, tulis petunjuk tipenya** dan jalankan \`mypy\` atau \`pyright\`. Keduanya menemukan kesalahan yang sama sebelum programnya dijalankan.`
    }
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
  ],
  kunci: [
    {
      petunjuk: 'Kumpulkan jumlah dan banyaknya, seperti di Bagian 2, lalu bagi di akhir. Jangan merata-ratakan sambil jalan.',
      bahasa: 'rust',
      kode: `use std::collections::BTreeMap;

fn main() {
    let data = [("Ular", 2.5), ("Catur", 40.0), ("Ular", 1.0),
        ("Balap", 0.5), ("Catur", 12.0), ("Ular", 6.5)];

    let mut per_game: BTreeMap<&str, (u32, f64)> = BTreeMap::new();
    for (game, jam) in data {
        let e = per_game.entry(game).or_default();
        e.0 += 1;
        e.1 += jam;
    }
    for (game, (kali, jam)) in &per_game {
        println!("{game:<6} rata-rata {:>5.2} jam dari {kali} kali", jam / *kali as f64);
    }

    let semua: f64 = data.iter().map(|(_, j)| j).sum::<f64>() / data.len() as f64;
    let dari_rata: f64 = per_game.values().map(|(n, j)| j / *n as f64).sum::<f64>()
        / per_game.len() as f64;
    println!("rata-rata semua {semua:.2}, rata-rata dari rata-rata {dari_rata:.2}");
}`,
      keluaran: `Balap  rata-rata  0.50 jam dari 1 kali
Catur  rata-rata 26.00 jam dari 2 kali
Ular   rata-rata  3.33 jam dari 3 kali
rata-rata semua 10.42, rata-rata dari rata-rata 9.94`,
      catatan: `**\`BTreeMap\` dipakai supaya urutannya tetap.** Dengan \`HashMap\`, barisnya bertukar tempat setiap dijalankan.

**Dua angka di baris terakhir berbeda,** karena rata-rata dari rata-rata menganggap game yang dimainkan sekali sama pentingnya dengan yang tiga kali. Keduanya sah, tetapi menjawab pertanyaan yang berbeda.

**Tidak perlu khawatir membagi nol:** sebuah game hanya ada di peta kalau pernah dimainkan sedikitnya sekali.`
    },
    {
      petunjuk: 'Mulai dari rentang yang tidak berujung, saring, lalu ambil lima. Tidak ada batas atas yang perlu ditebak.',
      bahasa: 'rust',
      kode: `fn prima(n: u32) -> bool {
    n > 1 && (2..).take_while(|d| d * d <= n).all(|d| n % d != 0)
}

fn main() {
    let lima: Vec<u32> = (101..).filter(|&n| prima(n)).take(5).collect();
    println!("{lima:?}");

    let mut diperiksa = 0;
    let jumlah: u32 = (101..).inspect(|_| diperiksa += 1).filter(|&n| prima(n)).take(5).sum();
    println!("jumlahnya {jumlah}, angka yang diperiksa {diperiksa}");

    let kembar = (101..).step_by(2).filter(|&n| prima(n) && prima(n + 2)).nth(2);
    println!("pasangan kembar ketiga di atas 100: {:?}", kembar.map(|n| (n, n + 2)));
}`,
      keluaran: `[101, 103, 107, 109, 113]
jumlahnya 533, angka yang diperiksa 13
pasangan kembar ketiga di atas 100: Some((137, 139))`,
      catatan: `**\`(101..)\` tidak berujung, tetapi programnya selesai,** karena iterator hanya bekerja saat diminta. \`take(5)\` berhenti meminta setelah mendapat lima.

**Urutannya penting.** \`take(5).filter(...)\` mengambil 101 sampai 105 dulu, baru menyaring, dan hasilnya hanya dua angka.

**\`&n\` di \`filter\`** muncul karena \`filter\` hanya meminjamkan nilainya. Kamu diminta menilai, bukan mengambil.`
    },
    {
      petunjuk: `\`zip\` berhenti di yang terpendek tanpa berkata apa-apa. Periksa panjangnya dulu, dan kembalikan \`Err\` yang menyebut keduanya.`,
      bahasa: 'rust',
      kode: `#[derive(Debug, PartialEq)]
struct BedaPanjang {
    kiri: usize,
    kanan: usize,
}

fn pasangkan<'a, A, B>(a: &'a [A], b: &'a [B])
    -> Result<impl Iterator<Item = (&'a A, &'a B)>, BedaPanjang> {
    if a.len() != b.len() {
        return Err(BedaPanjang { kiri: a.len(), kanan: b.len() });
    }
    Ok(a.iter().zip(b))
}

fn terbesar(a: &[i32], b: &[i32]) -> Result<Vec<i32>, BedaPanjang> {
    Ok(pasangkan(a, b)?.map(|(x, y)| *x.max(y)).collect())
}

fn main() {
    println!("{:?}", terbesar(&[3, 9, 4], &[5, 2, 8]));
    println!("{:?}", terbesar(&[3, 9, 4], &[5, 2, 8, 7]));
    println!("{:?}", terbesar(&[], &[]));
    if let Ok(p) = pasangkan(&["Ana", "Budi"], &[85, 90]) {
        println!("{:?}", p.collect::<Vec<_>>());
    }
}`,
      keluaran: `Ok([5, 9, 8])
Err(BedaPanjang { kiri: 3, kanan: 4 })
Ok([])
[("Ana", 85), ("Budi", 90)]`,
      catatan: `**Kapan diamnya \`zip\` berbahaya?** Saat dua daftarnya seharusnya sejajar: nama dan nilai, prediksi dan jawaban. Satu baris yang hilang di tengah membuat **semua** pasangan sesudahnya salah, dan panjangnya hanya beda satu.

**Kapan diamnya berguna?** \`a.iter().zip(1..)\` untuk memberi nomor. Yang satu memang sengaja tidak berujung.

**Untuk iterator yang panjangnya tidak diketahui,** pemeriksaannya baru bisa dilakukan sambil jalan. Crate \`itertools\` punya \`zip_eq\`, tetapi ia panic, bukan \`Err\`.`
    },
    {
      petunjuk: `Struct-nya menyimpan dua angka. \`next()\` mengembalikan yang pertama, lalu menggeser keduanya.`,
      bahasa: 'rust',
      kode: `struct Fibonacci {
    a: u64,
    b: u64,
}

impl Iterator for Fibonacci {
    type Item = u64;
    fn next(&mut self) -> Option<u64> {
        let ini = self.a;
        self.a = self.b;
        self.b = ini.checked_add(self.b)?; // berhenti sendiri kalau tidak muat
        Some(ini)
    }
}

fn fib() -> Fibonacci {
    Fibonacci { a: 1, b: 2 }
}

fn main() {
    let genap: Vec<u64> = fib().take_while(|&n| n < 1000).filter(|n| n % 2 == 0).collect();
    println!("{genap:?}, jumlah {}", genap.iter().sum::<u64>());
    let semua: Vec<u64> = fib().take(12).collect();
    println!("{semua:?}");
    println!("sebelum u64 penuh: {} angka, terakhir {:?}", fib().count(), fib().last());
}`,
      keluaran: `[2, 8, 34, 144, 610], jumlah 798
[1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233]
sebelum u64 penuh: 90 angka, terakhir Some(4660046610375530309)`,
      catatan: `**Jumlahnya 798.** Yang genap selalu muncul setiap tiga angka.

**\`take_while\`, bukan \`filter(|&n| n < 1000)\`.** Dengan \`filter\`, ia terus mencari angka kecil sampai \`u64\` penuh, karena tidak tahu bahwa Fibonacci tidak pernah turun lagi.

**Dua angka terakhir yang sebenarnya masih muat ikut hilang** di baris ketiga. Struct ini sudah menghitung angka **berikutnya** sebelum mengembalikan yang sekarang, dan di situlah ia menyerah.

**Kamu hanya menulis \`next\`.** \`take\`, \`filter\`, \`sum\`, \`count\`, dan \`last\` didapat tanpa menulis apa-apa.`
    }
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
  ],
  kunci: [
    {
      petunjuk: `Tulis hanya yang wajib: \`jenis\` dan \`bertulang\`. Yang punya isi bawaan boleh dilewati.`,
      bahasa: 'rust',
      kode: `trait Hewan {
    fn jenis(&self) -> &str;
    fn bertulang(&self) -> bool;

    fn info(&self) -> String { // isi bawaan
        let t = if self.bertulang() { "punya" } else { "tidak punya" };
        format!("{} {t} tulang belakang", self.jenis())
    }
}

struct Ikan;
struct Serangga { nama: String }
struct Burung { nama: String, terbang: bool }

impl Hewan for Ikan {
    fn jenis(&self) -> &str { "Ikan" }
    fn bertulang(&self) -> bool { true }
}

impl Hewan for Serangga {
    fn jenis(&self) -> &str { &self.nama }
    fn bertulang(&self) -> bool { false }
    fn info(&self) -> String { format!("{}, enam kaki", self.nama) }
}

impl Hewan for Burung { // info() tidak ditulis, jadi memakai yang bawaan
    fn jenis(&self) -> &str { &self.nama }
    fn bertulang(&self) -> bool { true }
}

fn main() {
    let penguin = Burung { nama: "Penguin".into(), terbang: false };
    println!("{} bisa terbang: {}", penguin.nama, penguin.terbang);
    let kebun: Vec<Box<dyn Hewan>> = vec![
        Box::new(Ikan),
        Box::new(Serangga { nama: "Semut".into() }),
        Box::new(penguin),
    ];
    for h in &kebun {
        println!("{}", h.info());
    }
    println!("bertulang belakang: {}", kebun.iter().filter(|h| h.bertulang()).count());
}`,
      keluaran: `Penguin bisa terbang: false
Ikan punya tulang belakang
Semut, enam kaki
Penguin punya tulang belakang
bertulang belakang: 2`,
      catatan: `**Isian \`terbang\` tidak bisa dilihat lagi setelah masuk ke daftar.** Yang diketahui tentang \`dyn Hewan\` hanyalah kemampuan yang ada di trait-nya. Kalau dibutuhkan, tambahkan \`bisa_terbang\` ke trait, dengan isi bawaan \`false\`.

**Kalau \`bertulang\` lupa ditulis,** kompilatornya menyebut persis apa yang kurang: \`not all trait items implemented, missing: bertulang\`.`
    },
    {
      petunjuk: `\`Mul\` punya dua tipe yang harus dipilih: dikali dengan apa, dan hasilnya apa. Uang dikali uang tidak masuk akal.`,
      bahasa: 'rust',
      kode: `use std::fmt;
use std::ops::Mul;

#[derive(Debug, Clone, Copy, PartialEq)]
struct Uang(i64);

impl Mul<i64> for Uang { // Uang * 3
    type Output = Uang;
    fn mul(self, kali: i64) -> Uang {
        Uang(self.0 * kali)
    }
}

impl Mul<Uang> for i64 { // 3 * Uang
    type Output = Uang;
    fn mul(self, u: Uang) -> Uang {
        u * self
    }
}

impl fmt::Display for Uang {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        let angka = self.0.abs().to_string();
        let mut hasil = String::new();
        for (i, h) in angka.chars().enumerate() {
            if i > 0 && (angka.len() - i) % 3 == 0 {
                hasil.push('.');
            }
            hasil.push(h);
        }
        write!(f, "{}Rp{hasil}", if self.0 < 0 { "-" } else { "" })
    }
}

fn main() {
    let harga = Uang(7_000);
    println!("{} | {} | {}", harga * 3, 3 * harga, harga * -250);
    println!("urutannya tidak berpengaruh: {}", harga * 3 == 3 * harga);
}`,
      keluaran: `Rp21.000 | Rp21.000 | -Rp1.750.000
urutannya tidak berpengaruh: true`,
      catatan: `**\`Uang * 3\` dan \`3 * Uang\` ditulis terpisah.** Bagi Rust, itu dua hal yang berbeda.

**Memasang \`Mul\` pada \`i64\` diizinkan** walaupun \`i64\` bukan milikmu, karena \`Uang\` ada di dalamnya. Itulah aturan yatim.

**\`harga * harga\` ditolak,** dan itu yang kita inginkan. Rupiah kuadrat tidak ada.

**Sengaja tidak menerima pecahan.** \`harga * 0.1\` untuk potongan 10% memunculkan pertanyaan pembulatan, dan jawabannya harus ditulis, bukan ditebak: \`fn persen(self, p: i64)\`.`
    },
    {
      petunjuk: `Trait-nya satu fungsi. Fungsi penjumlahnya bisa menerima daftar campuran (\`dyn\`) atau satu jenis (generik).`,
      bahasa: 'rust',
      kode: `use std::f64::consts::PI;

trait Luas {
    fn luas(&self) -> f64;
}

struct Lingkaran(f64);
struct Persegi(f64);
struct Segitiga { alas: f64, tinggi: f64 }

impl Luas for Lingkaran { fn luas(&self) -> f64 { PI * self.0 * self.0 } }
impl Luas for Persegi { fn luas(&self) -> f64 { self.0 * self.0 } }
impl Luas for Segitiga { fn luas(&self) -> f64 { self.alas * self.tinggi / 2.0 } }

/// Boleh campuran.
fn jumlah(semua: &[&dyn Luas]) -> f64 {
    semua.iter().map(|b| b.luas()).sum()
}

/// Hanya satu jenis, tetapi tanpa penunjuk.
fn jumlah_sejenis<T: Luas>(semua: &[T]) -> f64 {
    semua.iter().map(T::luas).sum()
}

fn main() {
    let (l, p, s) = (Lingkaran(2.0), Persegi(3.0), Segitiga { alas: 4.0, tinggi: 5.0 });
    println!("campuran: {:.2}", jumlah(&[&l, &p, &s]));
    println!("sejenis : {:.2}", jumlah_sejenis(&[Persegi(1.0), Persegi(2.0)]));
    println!("kosong  : {:.2}", jumlah(&[]));
    println!("ukuran &Persegi {} byte, &dyn Luas {} byte",
        size_of::<&Persegi>(), size_of::<&dyn Luas>());
}`,
      keluaran: `campuran: 31.57
sejenis : 5.00
kosong  : -0.00
ukuran &Persegi 8 byte, &dyn Luas 16 byte`,
      catatan: `**\`&dyn Luas\` berukuran dua kali lipat:** satu alamat untuk datanya, satu lagi untuk daftar fungsinya.

**Tidak perlu \`Box\` di sini.** \`Box\` dibutuhkan kalau daftarnya harus **memiliki** isinya. Untuk sekadar menjumlahkan, meminjam sudah cukup.

**Jumlah dari daftar kosong tercetak \`-0.00\`,** dan itu bukan bug. Rust memulai penjumlahan pecahan dari −0, supaya hasilnya tetap tepat kalau semua isinya −0. Nilainya sama dengan nol; yang berbeda hanya cara mencetaknya.

**Kalau \`jumlah_sejenis\` diberi campuran,** kompilatornya menolak di baris pemanggilan, dengan pesan yang pendek.`
    },
    {
      petunjuk: 'Setiap jenis menjadi satu kemungkinan di enum. Setelah selesai, bandingkan: apa yang mudah ditambah, dan apa yang sulit?',
      bahasa: 'rust',
      kode: `enum Hewan {
    Ikan,
    Serangga { nama: String },
    Burung { nama: String, terbang: bool },
}

impl Hewan {
    fn info(&self) -> String {
        match self {
            Self::Ikan => "Ikan punya tulang belakang".into(),
            Self::Serangga { nama } => format!("{nama}, enam kaki"),
            Self::Burung { nama, terbang: true } => format!("{nama} terbang"),
            Self::Burung { nama, .. } => format!("{nama} berjalan"),
        }
    }
}

fn main() {
    let kebun = vec![
        Hewan::Ikan,
        Hewan::Serangga { nama: "Semut".into() },
        Hewan::Burung { nama: "Pipit".into(), terbang: true },
        Hewan::Burung { nama: "Penguin".into(), terbang: false },
    ];
    for h in &kebun {
        println!("{}", h.info());
    }
    println!("setiap Hewan {} byte, berdampingan di memori", size_of::<Hewan>());
}`,
      keluaran: `Ikan punya tulang belakang
Semut, enam kaki
Pipit terbang
Penguin berjalan
setiap Hewan 32 byte, berdampingan di memori`,
      catatan: `| | Enum | \`Box<dyn Trait>\` |
|---|---|---|
| menambah **jenis** baru | ubah enum dan semua \`match\` | tulis satu \`impl\`, yang lain tidak disentuh |
| menambah **kemampuan** baru | tulis satu fungsi | ubah trait dan semua \`impl\` |
| orang lain bisa menambah jenis | tidak | ya |
| melihat isinya lagi | ya, lewat \`match\` | sulit |

**Pilihanku untuk kasus ini: enum.** Jenisnya sedikit, sudah diketahui semua, dan kompilatornya mengingatkan kalau ada yang terlewat.

**Pilih \`dyn\` kalau jenisnya datang dari luar,** misalnya plugin, atau pustaka yang dipakai orang lain.`
    }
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
  ],
  kunci: [
    {
      petunjuk: `Bandingkan dengan isi simpulnya, lalu pilih kiri atau kanan. Pohonnya hanya dibaca, jadi cukup \`&self\`.`,
      bahasa: 'rust',
      kode: `use std::cmp::Ordering::*;

#[derive(Default)]
struct Pohon {
    akar: Option<Box<Simpul>>,
}

struct Simpul {
    isi: i32,
    kiri: Pohon,
    kanan: Pohon,
}

impl Pohon {
    fn sisip(&mut self, isi: i32) {
        match &mut self.akar {
            None => self.akar = Some(Box::new(Simpul { isi, kiri: Pohon::default(), kanan: Pohon::default() })),
            Some(s) if isi < s.isi => s.kiri.sisip(isi),
            Some(s) => s.kanan.sisip(isi),
        }
    }

    /// Mengembalikan banyaknya simpul yang diperiksa, atau None.
    fn cari(&self, dicari: i32) -> Option<u32> {
        let mut kini = &self.akar;
        let mut periksa = 0;
        while let Some(s) = kini {
            periksa += 1;
            kini = match dicari.cmp(&s.isi) {
                Equal => return Some(periksa),
                Less => &s.kiri.akar,
                Greater => &s.kanan.akar,
            };
        }
        None
    }
}

fn main() {
    let mut p = Pohon::default();
    for n in [50, 30, 70, 20, 40, 60, 80] {
        p.sisip(n);
    }
    for n in [50, 60, 20, 65] {
        println!("{n}: {:?}", p.cari(n));
    }
}`,
      keluaran: `50: Some(1)
60: Some(3)
20: Some(3)
65: None`,
      catatan: `**Ditulis dengan perulangan, bukan rekursi,** karena hanya ada satu jalan yang diikuti. \`kini\` adalah pinjaman yang turun selangkah demi selangkah, dan pohonnya tidak tersentuh.

**Versi rekursinya satu baris lebih pendek,** tetapi pada pohon yang sangat timpang ia bisa menghabiskan tumpukan.

**\`match\` pada \`cmp\`** memaksa ketiga kemungkinan ditangani. Dengan \`if\` bertingkat, "sama" mudah terlupa.`
    },
    {
      petunjuk: 'Setiap angka yang datang lebih besar daripada semua yang sudah ada. Ke mana ia selalu pergi?',
      bahasa: 'rust',
      kode: `#[derive(Default)]
struct Pohon(Option<Box<(i32, Pohon, Pohon)>>);

impl Pohon {
    fn sisip(&mut self, n: i32) {
        match &mut self.0 {
            None => self.0 = Some(Box::new((n, Pohon::default(), Pohon::default()))),
            Some(s) if n < s.0 => s.1.sisip(n),
            Some(s) => s.2.sisip(n),
        }
    }
    fn dalam(&self) -> usize {
        self.0.as_ref().map_or(0, |s| 1 + s.1.dalam().max(s.2.dalam()))
    }
}

/// Mengurutkan ulang supaya yang tengah selalu masuk lebih dulu.
fn tengah_dulu(a: &[i32], hasil: &mut Vec<i32>) {
    if !a.is_empty() {
        let t = a.len() / 2;
        hasil.push(a[t]);
        tengah_dulu(&a[..t], hasil);
        tengah_dulu(&a[t + 1..], hasil);
    }
}

fn main() {
    for n in [7, 100, 1000] {
        let urut: Vec<i32> = (1..=n).collect();
        let mut bagus = vec![];
        tengah_dulu(&urut, &mut bagus);
        let bangun = |data: &[i32]| {
            let mut p = Pohon::default();
            data.iter().for_each(|&x| p.sisip(x));
            p.dalam()
        };
        println!("{n:>5} angka: berurutan dalam {}, tengah dulu dalam {}", bangun(&urut), bangun(&bagus));
    }
}`,
      keluaran: `    7 angka: berurutan dalam 7, tengah dulu dalam 3
  100 angka: berurutan dalam 100, tengah dulu dalam 7
 1000 angka: berurutan dalam 1000, tengah dulu dalam 10`,
      catatan: `**Dalamnya 7,** karena setiap angka masuk ke kanan dari yang sebelumnya. Itu bukan pohon lagi, melainkan daftar berantai.

**Pencariannya kembali menjadi O(n),** padahal alasan memakai pohon adalah O(log n).

**Data yang sudah terurut sangat biasa:** nomor urut, tanggal, nama dari berkas. Karena itu pustaka standar tidak memakai pohon seperti ini. \`BTreeMap\` selalu menyeimbangkan dirinya.

**Pohon yang sangat dalam juga berbahaya saat dibebaskan.** \`Drop\` untuk \`Box\` bertingkat berjalan secara rekursif, dan pohon timpang dengan ratusan ribu simpul bisa menghabiskan tumpukan.`
    },
    {
      petunjuk: 'Panah yang satu tetap memiliki, panah yang lain hanya menunjuk. Setelah keduanya dilepas, apa yang tersisa?',
      bahasa: 'rust',
      kode: `use std::cell::RefCell;
use std::rc::{Rc, Weak};

struct Orang {
    nama: &'static str,
    memiliki: RefCell<Option<Rc<Orang>>>,
    menunjuk: RefCell<Weak<Orang>>,
}

impl Drop for Orang {
    fn drop(&mut self) {
        println!("   ({} dibebaskan)", self.nama);
    }
}

fn orang(nama: &'static str) -> Rc<Orang> {
    Rc::new(Orang { nama, memiliki: RefCell::new(None), menunjuk: RefCell::new(Weak::new()) })
}

fn main() {
    println!("dua-duanya Rc:");
    let (x, y) = (orang("x"), orang("y"));
    *x.memiliki.borrow_mut() = Some(Rc::clone(&y));
    *y.memiliki.borrow_mut() = Some(Rc::clone(&x));
    let intip = Rc::downgrade(&x);
    drop((x, y));
    println!("   masih hidup: {}", intip.upgrade().is_some());

    println!("yang kembali memakai Weak:");
    let (a, b) = (orang("a"), orang("b"));
    *a.memiliki.borrow_mut() = Some(Rc::clone(&b));
    *b.menunjuk.borrow_mut() = Rc::downgrade(&a);
    println!("   b menunjuk ke {:?}", b.menunjuk.borrow().upgrade().map(|o| o.nama));
    let intip = Rc::downgrade(&a);
    drop((a, b));
    println!("   masih hidup: {}", intip.upgrade().is_some());
}`,
      keluaran: `dua-duanya Rc:
   masih hidup: true
yang kembali memakai Weak:
   b menunjuk ke Some("a")
   (a dibebaskan)
   (b dibebaskan)
   masih hidup: false`,
      catatan: `**Hasilnya \`false\`,** dan kedua \`Drop\`-nya dijalankan. Pada pasangan pertama, tidak satu pun pesan "dibebaskan" muncul. Itulah kebocorannya.

**\`Weak\` tidak ikut dihitung.** Saat pemilik terakhir pergi, isinya dibebaskan, dan \`upgrade()\` mengembalikan \`None\` untuk selamanya.

**Cara memilih yang mana yang \`Weak\`:** tanyakan "kalau yang ini hilang, apakah yang itu masih masuk akal?" Folder tanpa induk masih ada artinya. Panah ke induk adalah yang lemah.`
    },
    {
      petunjuk: `Semua simpul ditaruh di satu \`Vec\`. Kiri dan kanan bukan penunjuk, melainkan nomor. Tidak perlu \`Box\`, \`Rc\`, atau \`RefCell\`.`,
      bahasa: 'rust',
      kode: `#[derive(Debug)]
struct Simpul {
    isi: i32,
    kiri: Option<usize>,
    kanan: Option<usize>,
}

#[derive(Default)]
struct Pohon {
    simpul: Vec<Simpul>, // nomor 0 selalu akarnya
}

impl Pohon {
    fn sisip(&mut self, isi: i32) {
        let baru = self.simpul.len();
        let mut kini = 0;
        while kini < baru {
            let s = &mut self.simpul[kini];
            let tempat = if isi < s.isi { &mut s.kiri } else { &mut s.kanan };
            match tempat {
                Some(i) => kini = *i,
                None => {
                    *tempat = Some(baru);
                    break;
                }
            }
        }
        self.simpul.push(Simpul { isi, kiri: None, kanan: None });
    }

    fn urut(&self) -> Vec<i32> {
        let (mut hasil, mut tumpukan) = (vec![], vec![]);
        let mut kini = (!self.simpul.is_empty()).then_some(0);
        while kini.is_some() || !tumpukan.is_empty() {
            while let Some(i) = kini {
                tumpukan.push(i);
                kini = self.simpul[i].kiri;
            }
            let i = tumpukan.pop().unwrap();
            hasil.push(self.simpul[i].isi);
            kini = self.simpul[i].kanan;
        }
        hasil
    }
}

fn main() {
    let mut p = Pohon::default();
    println!("kosong: {:?}", p.urut());
    for n in [50, 30, 70, 20, 40, 60, 80] {
        p.sisip(n);
    }
    println!("{:?}", p.urut());
    println!("nomor 0: {:?}", p.simpul[0]);
}`,
      keluaran: `kosong: []
[20, 30, 40, 50, 60, 70, 80]
nomor 0: Simpul { isi: 50, kiri: Some(1), kanan: Some(2) }`,
      catatan: `**Kelebihannya:** isinya berdampingan di memori, seluruh pohonnya dibebaskan sekaligus, dan menyimpannya ke berkas tinggal menulis satu daftar. Anak pun boleh menyimpan nomor induknya tanpa membuat lingkaran.

**Kekurangannya:** kompilatornya tidak bisa menjaga nomornya. Kalau simpul nomor 3 dihapus lalu tempatnya dipakai lagi, nomor lama menunjuk ke simpul yang **salah**, tanpa galat. Biasanya diatasi dengan menandai tempat kosong, atau menambahkan nomor generasi.

**Cara ini sangat umum di Rust,** terutama untuk graf dan game.`
    }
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
  ],
  kunci: [
    {
      petunjuk: `Tanpa \`Arc\`, siapa pemilik \`Mutex\`-nya? Thread pertama mengambilnya, lalu apa yang tersisa untuk yang kedua?`,
      jawab: '**Pesan yang sebenarnya** (dipotong):',
      bahasa: 'teks',
      kode: `error[E0507]: cannot move out of \`saldo\`, a captured variable
              in an \`FnMut\` closure
 --> src/main.rs:8:27
  |
5 |     let saldo = Mutex::new(0);
  |         ----- captured outer variable
7 |         .map(|_| {
  |              --- captured by this \`FnMut\` closure
8 |             thread::spawn(move || {
  |                           ^^^^^^^ \`saldo\` is moved here
9 |                 *saldo.lock().unwrap() += 1;
  |                  ----- variable moved due to use in closure`,
      catatan: `**Artinya:** \`move\` memberikan \`saldo\` kepada thread. Itu hanya bisa dilakukan sekali, padahal \`map\` memanggil closure-nya delapan kali.

**Kenapa tidak meminjam saja?** Thread dari \`thread::spawn\` bisa hidup lebih lama daripada \`main\`. Kalau \`move\`-nya dihapus, pesannya berganti menjadi \`saldo does not live long enough\`.

**Dua jalan keluar:**

- \`Arc\`: setiap thread memegang satu bagian kepemilikan
- \`thread::scope\`: dijamin semua thread selesai sebelum bloknya berakhir, jadi meminjam diperbolehkan. Tidak perlu \`Arc\`

**Kalau \`Arc\` diganti \`Rc\`,** pesannya lain lagi: \`Rc<Mutex<i32>> cannot be sent between threads safely\`. Hitungan di dalam \`Rc\` tidak aman untuk dua thread.`
    },
    {
      petunjuk: 'Yang harus diubah ada dua: banyaknya thread, dan langkahnya. Apa yang terjadi kalau hanya satu yang diubah?',
      bahasa: 'rust',
      kode: `use std::thread;

fn prima(n: u32) -> bool {
    n > 1 && (2..).take_while(|d| d * d <= n).all(|d| n % d != 0)
}

/// thread ke-i memeriksa i, i + langkah, i + 2 * langkah, ...
fn hitung(n: u32, regu: u32, langkah: usize) -> (usize, Vec<usize>) {
    let bagian: Vec<usize> = thread::scope(|s| {
        let t: Vec<_> = (0..regu)
            .map(|i| s.spawn(move || (i..n).step_by(langkah).filter(|&x| prima(x)).count()))
            .collect();
        t.into_iter().map(|t| t.join().unwrap()).collect()
    });
    (bagian.iter().sum(), bagian)
}

fn main() {
    println!("4 thread, langkah 4: {:?}", hitung(40_000, 4, 4));
    println!("8 thread, langkah 8: {:?}", hitung(40_000, 8, 8));
    println!("8 thread, langkah 4: {}  <- lupa mengubah langkahnya", hitung(40_000, 8, 4).0);
    println!("7 thread, langkah 7: {:?}", hitung(40_000, 7, 7));
}`,
      keluaran: `4 thread, langkah 4: (4203, [0, 2085, 1, 2117])
8 thread, langkah 8: (4203, [0, 1029, 1, 1056, 0, 1056, 0, 1061])
8 thread, langkah 4: 8404  <- lupa mengubah langkahnya
7 thread, langkah 7: (4203, [1, 698, 695, 711, 699, 703, 696])`,
      catatan: `**Tetap 4.203,** asalkan langkahnya ikut diubah. Kalau tidak, hampir semua angka dihitung dua kali, dan kompilatornya tidak bisa tahu. Aman dari balapan data tidak sama dengan benar.

**Lihat pembagian kerjanya.** Dengan 8 thread, yang bernomor genap hampir tidak menemukan apa-apa: mereka hanya memeriksa angka genap, dan itu selesai seketika. Separuh thread-nya menganggur. Dengan 4 thread pun begitu.

**Dengan 7 thread pekerjaannya lebih merata,** karena 7 tidak punya faktor yang sama dengan pola bilangan prima, kecuali thread nomor 0.`
    },
    {
      petunjuk: 'Setiap thread menghitung sendiri, lalu **mengirim** hasilnya. Hanya satu tempat yang menjumlahkan.',
      bahasa: 'rust',
      kode: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (kirim, terima) = mpsc::channel();
    for i in 0..8 {
        let kirim = kirim.clone();
        thread::spawn(move || {
            let mut sendiri = 0;
            for _ in 0..1000 {
                sendiri += 1; // tidak ada kunci: variabelnya milik sendiri
            }
            kirim.send((i, sendiri)).unwrap();
        });
    }
    drop(kirim); // supaya penerimanya tahu kapan selesai

    let mut saldo = 0;
    let mut pesan = 0;
    for (_i, n) in terima {
        saldo += n;
        pesan += 1;
    }
    println!("8 x 1000 = {saldo}, dari {pesan} pesan");
}`,
      keluaran: '8 x 1000 = 8000, dari 8 pesan',
      catatan: `**Delapan pesan, bukan delapan ribu kali mengunci.** Itu perbaikan yang sebenarnya, dan bukan karena salurannya: \`Mutex\` pun bisa dipakai dengan cara yang sama, yaitu menghitung sendiri dulu lalu mengunci sekali.

**Lupa \`drop(kirim)\`?** Programnya tidak pernah selesai. Penerimanya menunggu pengirim terakhir, dan pengirim itu dipegang oleh \`main\` sendiri.

**Kapan \`Mutex\` lebih cocok?** Kalau semua thread perlu **membaca** nilai terbarunya saat bekerja. Kalau hanya perlu hasil akhirnya, saluran lebih sederhana.`
    },
    {
      petunjuk: 'Thread pertama mengambil A lalu B, thread kedua mengambil B lalu A. Supaya programnya tidak ikut macet, tunggu hasilnya dengan batas waktu.',
      bahasa: 'rust',
      kode: `use std::sync::{Arc, Barrier, Mutex, mpsc};
use std::thread;
use std::time::Duration;

/// Mengembalikan berapa thread yang selesai dalam satu detik.
fn coba(terbalik: bool) -> usize {
    let kunci = Arc::new((Mutex::new(0), Mutex::new(0)));
    let bersama = Arc::new(Barrier::new(2));
    let (kirim, terima) = mpsc::channel();
    for i in 0..2 {
        let (kunci, bersama, kirim) = (Arc::clone(&kunci), Arc::clone(&bersama), kirim.clone());
        thread::spawn(move || {
            let (satu, dua) = if terbalik && i == 1 {
                (&kunci.1, &kunci.0) // B dulu, baru A
            } else {
                (&kunci.0, &kunci.1) // selalu A dulu
            };
            if !terbalik {
                bersama.wait();
            }
            let mut p = satu.lock().unwrap();
            if terbalik {
                bersama.wait(); // pastikan keduanya sudah memegang satu
            }
            let mut q = dua.lock().unwrap();
            *p += 1;
            *q += 1;
            let _ = kirim.send(i);
        });
    }
    drop(kirim);
    let mut selesai = 0;
    while terima.recv_timeout(Duration::from_secs(1)).is_ok() {
        selesai += 1;
    }
    selesai
}

fn main() {
    println!("urutan berlawanan: {} dari 2 thread selesai", coba(true));
    println!("urutan sama      : {} dari 2 thread selesai", coba(false));
}`,
      keluaran: `urutan berlawanan: 0 dari 2 thread selesai
urutan sama      : 2 dari 2 thread selesai`,
      catatan: `**\`Barrier\` membuat deadlock-nya pasti terjadi.** Tanpa itu, programnya mungkin berjalan baik seribu kali, lalu macet sekali di depan pengguna. Itulah yang membuat deadlock sulit dicari.

**Rust tidak mencegahnya.** Tidak ada data yang rusak, dan tidak ada galat. Kedua thread hanya menunggu selamanya.

**Perbaikannya: satu urutan untuk semua orang.** Kalau kuncinya banyak, urutkan menurut nomornya. Untuk pemindahan uang antar rekening, kunci selalu rekening yang nomornya lebih kecil.

**Yang lebih baik lagi:** jangan memegang dua kunci. Taruh kedua datanya di dalam satu \`Mutex\`.`
    }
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
  ],
  kunci: [
    {
      petunjuk: 'Susun ular yang melingkar 2 × 2, dengan kepala tepat di sebelah ekornya. Lalu melangkahlah ke ekor itu.',
      bahasa: 'rust',
      kode: `use std::collections::VecDeque;

#[derive(Debug, PartialEq)]
enum Hasil { Jalan, Makan, Mati }

/// Inti dari langkah(), dipisahkan supaya mudah diuji.
fn langkah(badan: &mut VecDeque<(i32, i32)>, (dx, dy): (i32, i32), apel: (i32, i32)) -> Hasil {
    let kepala = (badan[0].0 + dx, badan[0].1 + dy);
    let makan = kepala == apel;
    if !makan {
        badan.pop_back(); // ekor pergi lebih dulu
    }
    if badan.contains(&kepala) {
        return Hasil::Mati;
    }
    badan.push_front(kepala);
    if makan { Hasil::Makan } else { Hasil::Jalan }
}

fn main() {}

#[cfg(test)]
mod uji {
    use super::*;

    // kepala (4,5), badan (4,6) (5,6), ekor (5,5): sebuah kotak 2 x 2
    fn kotak() -> VecDeque<(i32, i32)> {
        [(4, 5), (4, 6), (5, 6), (5, 5)].into()
    }

    #[test]
    fn kotak_yang_ditinggalkan_ekor_boleh_diinjak() {
        let mut b = kotak();
        assert_eq!(langkah(&mut b, (1, 0), (0, 0)), Hasil::Jalan);
        assert_eq!(b, [(5, 5), (4, 5), (4, 6), (5, 6)]);
    }

    #[test]
    fn bagian_tengah_badan_tetap_mematikan() {
        assert_eq!(langkah(&mut kotak(), (0, 1), (0, 0)), Hasil::Mati);
    }

    #[test]
    fn bisa_berputar_di_kotak_yang_sama_selamanya() {
        let mut b = kotak();
        for d in [(1, 0), (0, 1), (-1, 0), (0, -1)].iter().cycle().take(100) {
            assert_eq!(langkah(&mut b, *d, (0, 0)), Hasil::Jalan);
        }
        assert_eq!(b.len(), 4);
    }
}`,
      keluaran: `test uji::bagian_tengah_badan_tetap_mematikan ... ok
test uji::kotak_yang_ditinggalkan_ekor_boleh_diinjak ... ok
test uji::bisa_berputar_di_kotak_yang_sama_selamanya ... ok
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out`,
      catatan: `**Sekarang uji ujinya:** pindahkan \`pop_back\` ke bawah pemeriksaan \`contains\`. Uji pertama dan ketiga menjadi merah, uji kedua tetap hijau. Kalau tidak ada yang merah, ujinya tidak memeriksa apa-apa.

**Uji kedua menjaga dari perbaikan yang kebablasan.** Tanpa itu, seseorang bisa "memperbaiki" bug-nya dengan menghapus pemeriksaan badan, dan semua uji yang lain tetap hijau.

**Di game lengkapnya,** susun lewat \`g.badan\`, dan arahkan lewat \`tekan\`, karena \`arah\` tertutup dari luar.`
    },
    {
      petunjuk: 'Sebelum memilih, buang dulu arah yang langsung mematikan. Di antara yang tersisa, pilih yang paling dekat ke apel.',
      bahasa: 'rust',
      kode: `use std::collections::VecDeque;
type Titik = (i32, i32);
const PAPAN: Titik = (26, 15);
const ARAH: [Titik; 4] = [(1, 0), (-1, 0), (0, 1), (0, -1)];

struct Game { badan: VecDeque<Titik>, apel: Titik, skor: u32, gerak: Titik, acak: u64 }

impl Game {
    fn baru(bibit: u64) -> Self {
        let mut g = Game { badan: [(5, 7), (4, 7), (3, 7)].into(), apel: (0, 0), skor: 0, gerak: (1, 0), acak: bibit };
        g.taruh_apel();
        g
    }

    fn taruh_apel(&mut self) {
        let kosong: Vec<Titik> = (0..PAPAN.1).flat_map(|y| (0..PAPAN.0).map(move |x| (x, y)))
            .filter(|t| !self.badan.contains(t)).collect();
        self.acak ^= self.acak << 13;
        self.acak ^= self.acak >> 7;
        self.acak ^= self.acak << 17;
        if !kosong.is_empty() {
            self.apel = kosong[(self.acak % kosong.len() as u64) as usize];
        }
    }

    fn tujuan(&self, d: Titik) -> Titik { (self.badan[0].0 + d.0, self.badan[0].1 + d.1) }

    /// Tidak menabrak dinding, dan tidak menabrak badan (ekornya akan pergi).
    fn aman(&self, d: Titik) -> bool {
        let k = self.tujuan(d);
        (0..PAPAN.0).contains(&k.0) && (0..PAPAN.1).contains(&k.1)
            && !self.badan.iter().take(self.badan.len() - 1).any(|b| *b == k)
    }

    fn langkah(&mut self, d: Titik) -> bool {
        if (d.0 + self.gerak.0, d.1 + self.gerak.1) != (0, 0) {
            self.gerak = d; // berbalik arah diabaikan
        }
        let (k, hidup) = (self.tujuan(self.gerak), self.aman(self.gerak));
        self.badan.push_front(k);
        if k == self.apel {
            self.skor += 1;
            self.taruh_apel();
        } else {
            self.badan.pop_back();
        }
        hidup
    }
}

fn mengejar(g: &Game) -> Titik { // pemain dari halaman ini
    let ((x, y), (ax, ay)) = (g.badan[0], g.apel);
    if ax != x { ((ax - x).signum(), 0) } else if ay > y { (0, 1) } else { (0, -1) }
}

fn hati_hati(g: &Game) -> Titik { // buang yang mematikan, lalu pilih yang terdekat
    let jarak = |d: &Titik| { let k = g.tujuan(*d); (k.0 - g.apel.0).abs() + (k.1 - g.apel.1).abs() };
    ARAH.into_iter().filter(|d| g.aman(*d)).min_by_key(jarak).unwrap_or(g.gerak)
}

fn main() {
    let pemain: [(&str, fn(&Game) -> Titik); 2] = [("mengejar saja", mengejar), ("menghindar dulu", hati_hati)];
    for (nama, p) in pemain {
        let skor: Vec<u32> = (1..=200).map(|bibit| {
            let mut g = Game::baru(bibit);
            for _ in 0..5000 {
                let d = p(&g);
                if !g.langkah(d) { break; }
            }
            g.skor
        }).collect();
        println!("{nama:<16}: terendah {}, tertinggi {}, rata-rata {:.1}",
            skor.iter().min().unwrap(), skor.iter().max().unwrap(), skor.iter().sum::<u32>() as f64 / 200.0);
    }
}`,
      keluaran: `mengejar saja   : terendah 0, tertinggi 31, rata-rata 8.9
menghindar dulu : terendah 8, tertinggi 78, rata-rata 31.1`,
      catatan: `**Rata-ratanya naik dari 8,9 menjadi 31,1,** hanya dengan bertanya "apakah langkah ini mematikan?" sebelum melangkah. Pemain yang pertama hasilnya persis sama dengan di halaman ini, jadi perbandingannya adil.

**Yang terburuk pun berubah,** dari 0 menjadi 8. Skor 0 terjadi karena ular menghadap ke kanan, apelnya di kiri, dan tombol berbalik diabaikan, sehingga ia lurus terus sampai dinding.

**Ia tetap mati, karena hanya melihat satu langkah ke depan.** Ia masuk ke lorong yang dibuat badannya sendiri, dan di ujungnya tidak ada jalan keluar.

**Perbaikan berikutnya:** hitung dulu berapa kotak yang masih bisa dicapai setelah melangkah (telusuri dengan BFS). Kalau lebih sedikit daripada panjang badannya, jangan ke sana.`
    },
    {
      petunjuk: `Bagian di dalam \`mod acak { ... }\` pindah ke \`src/acak.rs\` **tanpa** \`mod\` dan kurung kurawalnya. Di \`main.rs\` tinggal \`mod acak;\`.`,
      bahasa: 'teks',
      kode: `cargo new ular
cd ular

src/
  main.rs     mod acak;
              mod ular;
              use ular::{Arah, Game, Hasil};
              fn main() { ... }
              #[cfg(test)] mod uji { ... }

  acak.rs     pub struct Acak(pub u64);
              impl Acak { pub fn kurang_dari(...) ... }

  ular.rs     use crate::acak::Acak;       <- semula: use super::acak::Acak;
              pub const LEBAR: i32 = 26;
              pub enum Arah { ... }
              pub struct Game { ... }

cargo run          menjalankan
cargo test         menjalankan uji
cargo clippy       saran gaya dan kesalahan umum
cargo fmt          merapikan`,
      catatan: `**Kesalahan yang paling sering:** menulis \`mod acak;\` di \`ular.rs\` juga. \`mod\` berarti "berkas ini ada", dan cukup ditulis **sekali**, di \`main.rs\`. Berkas lain memakai \`use crate::acak::...\`.

**\`file not found for module\`** berarti nama berkasnya tidak sama dengan nama modulnya, atau berkasnya di luar \`src/\`.

**\`super\` atau \`crate\`?** \`super\` berarti satu tingkat di atas, \`crate\` berarti dari akar proyek. Dengan \`crate\`, barisnya tetap benar walaupun berkasnya dipindah.

**Setelah berhasil, jangan berhenti di "bisa jalan".** Jalankan \`cargo clippy\` dan baca sarannya satu per satu. Itu guru yang sabar.

**Langkah ini tidak dijalankan di sini,** karena butuh Rust terpasang di komputermu.`
    },
    {
      petunjuk: 'Nomor versi ditulis di baris pertama. Berkas yang tidak ada, rusak, atau dari versi lama tidak boleh menghentikan game-nya.',
      bahasa: 'rust',
      kode: `use std::fs;
use std::path::Path;

const VERSI: u32 = 2;

#[derive(Debug, PartialEq)]
enum Muat { Skor(u32), BelumAda, Rusak(String) }

fn muat(p: &Path) -> Muat {
    let Ok(isi) = fs::read_to_string(p) else {
        return Muat::BelumAda;
    };
    let baris: Vec<&str> = isi.lines().collect();
    match baris[..] {
        ["ular 2", skor] => skor.parse().map_or_else(|e| Muat::Rusak(format!("{e}")), Muat::Skor),
        ["ular 1", skor] => match skor.parse::<u32>() {
            Ok(s) => Muat::Skor(s / 10), // versi 1 memberi 10 angka per apel
            Err(e) => Muat::Rusak(e.to_string()),
        },
        _ => Muat::Rusak("bentuknya tidak dikenal".into()),
    }
}

/// Tulis ke berkas sementara dulu, lalu ganti namanya.
fn simpan(p: &Path, skor: u32) -> std::io::Result<bool> {
    if let Muat::Skor(lama) = muat(p) {
        if lama >= skor {
            return Ok(false);
        }
    }
    let baru = p.with_extension("baru");
    fs::write(&baru, format!("ular {VERSI}\\n{skor}\\n"))?;
    fs::rename(baru, p)?;
    Ok(true)
}

fn main() -> std::io::Result<()> {
    let p = std::env::temp_dir().join("ular-skor.txt");
    let _ = fs::remove_file(&p);
    println!("pertama kali : {:?}", muat(&p));
    for s in [12, 7, 31] {
        println!("skor {s:>2}      : rekor baru {}, tersimpan {:?}", simpan(&p, s)?, muat(&p));
    }
    for isi in ["ular 1\\n250\\n", "ular 2\\ntiga\\n", "ular 9\\n5\\n", ""] {
        fs::write(&p, isi)?;
        println!("{isi:?} -> {:?}", muat(&p));
    }
    fs::remove_file(p)
}`,
      keluaran: `pertama kali : BelumAda
skor 12      : rekor baru true, tersimpan Skor(12)
skor  7      : rekor baru false, tersimpan Skor(12)
skor 31      : rekor baru true, tersimpan Skor(31)
"ular 1\\n250\\n" -> Skor(25)
"ular 2\\ntiga\\n" -> Rusak("invalid digit found in string")
"ular 9\\n5\\n" -> Rusak("bentuknya tidak dikenal")
"" -> Rusak("bentuknya tidak dikenal")`,
      catatan: `**Versi 1 memberi 10 angka per apel, versi 2 memberi 1.** Tanpa nomor versi, skor lama 250 akan menjadi rekor yang tidak pernah bisa dikalahkan.

**Berkas dari versi yang lebih baru (9) dianggap rusak,** bukan ditebak. Mungkin orangnya kembali ke versi lama.

**Menulis lalu mengganti nama** menjaga dari listrik yang mati di tengah penulisan. Yang ada di piringan selalu berkas lama yang utuh atau berkas baru yang utuh.

**Satu hal yang masih kurang:** \`simpan\` menimpa berkas yang rusak begitu saja. Untuk skor tidak apa-apa. Untuk data yang penting, pindahkan dulu ke \`.rusak\`, supaya masih bisa diselamatkan.`
    }
  ]
});
