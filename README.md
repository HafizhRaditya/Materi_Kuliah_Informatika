# Akar Komputer

Situs belajar **lokal dan luring** berisi catatan mata kuliah **Informatika**
dan **Teknik Komputer**, lengkap dengan mata kuliah pilihannya.

Fokusnya bukan menyalin kode, melainkan **memahami kenapa** sesuatu ditulis
atau dikerjakan seperti itu. Tiap topik selalu menjawab tiga hal: **dipakai
untuk apa**, **kenapa begitu**, dan **langkah praktiknya bagaimana**.

---

## Cara membuka

**Versi daring:** https://akarkomputer.pages.dev/

**Versi luring:** klik dua kali `index.html`. Selesai — tidak perlu server,
tidak perlu internet, tidak perlu memasang apa pun.

Halaman pertama hanya memuat daftar judul (sekitar 70 KB). Isi satu mata kuliah
diambil saat topiknya dibuka. Kotak pencarian mengambil indeks kata yang sudah
diringkas (sekitar 370 KB terkompresi), bukan seluruh materi.

Situs ini sengaja dibuat tanpa `fetch()` dan tanpa *build step*, supaya
benar-benar bisa dibuka langsung dari berkas (`file://`) maupun disajikan
apa adanya lewat GitHub Pages. Berkas `.nojekyll` di akar mematikan pemrosesan
Jekyll, yang kalau dibiarkan akan mengabaikan berkas berawalan titik.

### Menayangkan di Cloudflare Pages

Hubungkan repo ini lewat **Import an existing Git repository**, lalu isi:

| Kolom | Isi |
|-------|-----|
| Production branch | `main` |
| Framework preset | None |
| Build command | `node tools/siapkan-tayang.js` |
| Build output directory | `tayang` |

Skrip itu hanya menyalin berkas yang dibutuhkan pengunjung. Alat dan README
tidak ikut terbit. Setiap push ke `main` menerbitkan ulang situsnya.

### Pintasan papan ketik

| Tombol | Fungsi |
|--------|--------|
| `/` | Lompat ke kotak pencarian |
| `Esc` | Keluar dari kotak pencarian / tutup menu |
| Panah | Pindah antar-pilihan di dalam menu yang terbuka |

### Cara berpindah halaman

Di laptop, semua ada di menu atas. **Materi** membuka daftar mata kuliah per
semester, dan **Lainnya** berisi animasi, glosarium, kemajuan, dan mode tanpa
internet. Di HP, menu itu pindah ke bilah bawah.

Beranda selalu menawarkan satu langkah: lanjutkan topik terakhir, atau topik
berikutnya kalau yang terakhir sudah ditandai selesai. Di halaman topik, tiap
bagian bisa dilipat dengan mengetuk judulnya.

---

## Isi saat ini

**699 topik**: 679 topik di **80 mata kuliah** dan 20 topik bahasa pemrograman
(**Rust** dan **TypeScript**), ditambah glosarium.

| Semester | Mata kuliah |
|----------|-------------|
| **1** | Logika Informatika · Algoritma dan Pemrograman · Basis Data · Organisasi dan Struktur Komputer · Pengantar Teknologi Informasi · Matematika Dasar |
| **2** | Struktur Data · Basis Data II · Sistem Operasi · Web Desain · Matematika Diskrit · Probabilitas dan Statistika · E-Commerce |
| **3** | Pemrograman Berorientasi Objek · Kecerdasan Buatan · Jaringan Komputer · Pemrograman Web · Analisis & Desain Sistem · Aljabar Linear |
| **4** | Data Mining · Sistem Pendukung Keputusan · Rekayasa Perangkat Lunak · Interaksi Manusia & Komputer · Teknologi Multimedia · Komputer Forensik · Logika Fuzzy · Pemrograman Web II |
| **5** | Sistem Informasi · Uji Kualitas Perangkat Lunak · Manajemen Proyek Informatika · Audit Sistem Informasi · Pemrograman Mobile · Kewirausahaan |
| **6** | Metode Penelitian Informatika · Hukum dan Etika · Infrastruktur Teknologi Informasi |
| Pilihan | Kriptografi · Pemrograman Game · Pemrograman Sistem Tertanam · Analisa Kinerja Sistem · Sistem Tersebar · Machine Learning · Pengolahan Citra Digital · Text Mining · Algoritma Genetika · Jaringan Syaraf Tiruan · Sistem Pakar · Analisis Algoritma · Teori Bahasa dan Otomata · Pengenalan Pola · Data Warehouse · Neuro Fuzzy · Sistem Informasi Geografis · CRM · ERP · Pengantar Akuntansi · Pemrograman Waktu Nyata · Informatika Medik · Kapita Selekta · Komputer dan Masyarakat |
| — | Keamanan Informasi (belum ada berkas kuliahnya — disusun dari referensi luar) |
| Bahasa | Rust · TypeScript (di luar kurikulum) |
| — | Materi Pelengkap (Big-O, sorting O(n log n), dynamic programming, Dijkstra) |

Tabel di atas memakai susunan Informatika. Lewat sakelar jurusan di beranda, menu
Materi, kuis, dan peta, susunannya berganti ke **Teknik Komputer**: mata kuliah yang
sama muncul di semester dan dengan nama jurusan itu, tanpa menyalin isinya. Daftar
lengkap kedua jurusan ada di `PETA-KURIKULUM.md`.

Urutan mata kuliah di situs mengikuti urutan kurikulum, bukan abjad.

### Dari mana materinya

Sebagian besar disusun dari **slide dan berkas kuliah sendiri** di
arsip pribadi. Untuk mata kuliah yang berkasnya tidak lengkap atau tidak
tersimpan, materinya disusun dari pengetahuan umum dan **dicatat di kepala tiap
berkas data** — supaya jelas mana yang berasal dari sumber kuliah dan mana yang
tidak. Contohnya `data/aljabar-linear.js`, `data/probstat.js`,
`data/ecommerce.js`, `data/mpi.js`, `data/mobile.js`, dan `data/kwu.js`.

Seluruh kode contoh **benar-benar dijalankan**, dan isi kolom `output` disalin
dari hasil eksekusinya — bukan ditulis tangan. Pengecualiannya Kotlin dan Dart,
yang tidak terpasang di komputer ini; keduanya ditemani model Python yang
dijalankan sungguhan, dan hal itu disebutkan di kepala berkasnya. Rust juga
tidak terpasang; kodenya dijalankan di Rust Playground resmi. Kode TypeScript
diperiksa dengan kompilator TypeScript 6.0, lalu dijalankan di Node.js.

---

## Struktur folder

```
Aprak Alpro/
├─ index.html              <- buka berkas ini
├─ sw.js                   <- membuat situs bisa dibuka tanpa internet
├─ manifest.webmanifest    <- nama dan ikon saat dipasang di HP (gambarnya di ikon/)
├─ css/
│  └─ style.css            <- semua tampilan
├─ font/                   <- Plus Jakarta Sans, lisensi OFL
├─ js/
│  ├─ store.js             <- wadah data kosong (dimuat paling awal)
│  ├─ highlight.js         <- pewarna syntax + pemformat teks
│  ├─ cari.js              <- pencarian berperingkat (BM25, tahan salah ketik) & penyusun indeksnya
│  ├─ muat.js              <- mengambil isi materi seperlunya
│  ├─ jalankan.js          <- menjalankan contoh kode di halaman
│  ├─ coba.js              <- halaman "Coba kode": editor dan hasilnya berdampingan
│  ├─ mesin.js             <- menjalankan 15 bahasa: di peramban atau di server kompiler
│  ├─ mysql.js             <- menerjemahkan MySQL ke SQLite, dengan data contoh
│  ├─ terminal.js          <- halaman "Terminal" dan pelajarannya
│  ├─ pelajaran.js         <- ISI pelajaran terminal: langkah dan perintahnya
│  ├─ perintah.js          <- perintah Linux yang tidak ada di shell bawaannya
│  ├─ git.js, proyek.js    <- tiruan Git, Composer, Laravel, CodeIgniter, dan npm
│  ├─ router.js, suricata.js <- tiruan router MikroTik dan Suricata
│  ├─ peta.js              <- prasyarat antar mata kuliah & peta belajar
│  ├─ visual.js            <- animasi langkah demi langkah: pengurutan, pohon, graf
│  ├─ kuis.js              <- mode kuis dengan ulangan berjarak
│  ├─ kemajuan.js          <- cadangan kemajuan belajar: unduh, pulihkan, gabung
│  ├─ luring.js            <- halaman "Buka tanpa internet" dan pemasangan sebagai aplikasi
│  ├─ ikon.js              <- ikon garis dari Lucide (lisensi ISC)
│  └─ app.js               <- navigasi, pencarian, render materi, animasi
├─ tools/                  <- alat bantu, dijalankan manual
│  └─ gambar/              <- SUMBER gambar materi, satu berkas per mata kuliah
└─ data/                   <- SEMUA MATERI ADA DI SINI
   ├─ kategori.js          <- daftar & urutan mata kuliah, susunan tiap jurusan
   ├─ daftar.js            <- daftar judul, DIBUAT OTOMATIS
   ├─ indeks.js            <- indeks pencarian, DIBUAT OTOMATIS
   ├─ logika.js
   ├─ algoritma-dasar.js
   ├─ ... (satu berkas per mata kuliah)
   ├─ gambar/              <- gambar materi, DIBUAT OTOMATIS dari tools/gambar/
   └─ glosarium.js
```

Untuk menambah atau mengubah materi, **cukup sentuh folder `data/`**, lalu
jalankan `node tools/buat-daftar.js` supaya daftar judul dan indeks pencariannya
ikut diperbarui.
Folder `js/` dan `css/` tidak perlu diutak-atik.

---

## Cara menambah topik baru

### 1. Tulis topiknya di berkas `data/`

Buka berkas mata kuliah yang sesuai, lalu tambahkan satu blok
`TOPICS.push({ ... });` di posisi yang tepat — **urutan di dalam berkas
menentukan urutan di sidebar**.

```js
TOPICS.push({
  id: 'queue',                       // wajib, huruf kecil, tanpa spasi (jadi alamat #/t/queue)
  judul: 'Queue (Antrean)',          // wajib
  kategori: 'struktur-data',         // wajib, harus cocok dengan id di data/kategori.js
  tag: ['queue', 'FIFO'],            // opsional, ikut terbaca saat mencari
  ringkas: 'Kalimat singkat di bawah judul.',

  fungsi: `Dipakai untuk apa — kapan materi ini benar-benar terpakai.`,

  praktik: {                         // langkah yang bisa benar-benar dikerjakan
    tujuan: 'Apa yang bisa kamu lakukan setelah menyelesaikan langkah ini.',
    alat: ['Python 3', 'Kertas'],
    langkah: [
      { judul: 'Langkah pertama', isi: `Isinya. Boleh beberapa paragraf.` }
    ],
    cek: [
      'Cara memastikan langkahnya benar-benar berhasil.'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',   // opsional, mengganti judul seksi

  konsep: `
Penjelasan materi. Boleh panjang, boleh beberapa paragraf.
`,

  logicSyntax: [
    {
      bahasa: 'c',                   // lihat daftar bahasa di bawah
      kode: 'int depan = 0;',
      penjelasan: `Kenapa ditulis begitu, dan apa yang terjadi di balik layar.`
    }
  ],

  kode: {                            // boleh diisi sebagian saja
    c:      String.raw`...`,
    python: String.raw`...`
  },

  output: `Contoh hasil saat program dijalankan.`,

  kompleksitas: {                    // opsional — untuk topik algoritma & struktur data
    tabel: [
      { operasi: 'enqueue', waktu: 'O(1)', memori: 'O(1)' }
    ],
    intuisi: `Kenapa bisa segitu — pakai bahasa manusia, bukan rumus.`
  },

  kesalahanUmum: [
    {
      salah:  'Bug yang sering dilakukan pemula.',
      kenapa: 'Penyebabnya, dan kenapa gejalanya membingungkan.',
      benar:  'Cara memperbaikinya.'
    }
  ],

  analogi: `Cara singkat menjelaskan topik ini ke orang lain.`,   // opsional

  latihan: [
    'Soal pertama.',
    'Soal kedua.'
  ]
});
```

Semua kolom **selain** `id`, `judul`, dan `kategori` boleh dihilangkan. Bagian
yang kosong otomatis tidak ditampilkan, dan **penomoran seksinya menyesuaikan
sendiri**.

Urutan seksi di halaman selalu tetap:

> Dipakai untuk Apa → Konsep → Bedah/Logic Syntax → Contoh Kode →
> **Langkah Praktik** → Kompleksitas → Kesalahan Umum → Analogi → Latihan

### 2. Kalau membuat berkas `data/` yang benar-benar baru

1. Daftarkan kategorinya di `data/kategori.js` pada posisi kurikulum yang tepat.
   Urutan di sana menentukan urutan di sidebar.
2. Jalankan `node tools/buat-daftar.js`.

Berkasnya ditemukan otomatis; `index.html` tidak perlu disunting.

---

## Aturan penulisan isi

### Teks materi (`konsep`, `penjelasan`, `analogi`, `fungsi`, dll.)

Dipakai format sederhana:

| Tulisan | Hasil |
|---------|-------|
| baris kosong | paragraf baru |
| `**tebal**` | **tebal** |
| `` `kode` `` | potongan kode di dalam kalimat |
| `- item` | daftar berpoin |
| `\| a \| b \|` + baris `\|---\|---\|` | tabel |

Tabel ditulis bergaya Markdown: baris pertama kepala, baris kedua pemisah
(`|---|---|`), sisanya isi. Tabelnya digulir sendiri kalau terlalu lebar,
sehingga halaman tidak ikut melebar.

Tanda `<` dan `>` aman ditulis apa adanya — otomatis ditangani, jadi
`<stdio.h>` tampil normal.

Yang **tidak** didukung: pagar kode gaya Markdown (```` ``` ````), judul dengan
`#`, dan penekanan miring dengan `*satu bintang*`. Pakai daftar berpoin sebagai
gantinya. `tools/uji-render.js` akan menandai kalau ada yang terlewat.

### Bahasa yang didukung

| Kunci | Bahasa | | Kunci | Bahasa |
|-------|--------|---|-------|--------|
| `c` | C | | `python` | Python |
| `cpp` | C++ | | `js` | JavaScript |
| `csharp` | C# | | `php` | PHP |
| `java` | Java | | `html` | HTML |
| `kotlin` | Kotlin | | `css` | CSS |
| `dart` | Dart | | `sql` | SQL |
| `rust` | Rust | | `bash` | Bash |
| `ts` | TypeScript | | `go` | Go |

Urutan tab **selalu mengikuti `URUTAN_BAHASA`** di `js/highlight.js`, bukan
urutan penulisan di berkas data. Semua bahasa opsional — isi hanya yang relevan.
Untuk menambah bahasa baru, daftarkan satu blok di `LANGS` lalu tambahkan
kuncinya ke `URUTAN_BAHASA`, keduanya di `js/highlight.js`.

### Kode contoh — selalu pakai `String.raw`

```js
c: String.raw`printf("Halo\n");`
```

**Kenapa harus `String.raw`?** Karena tanpa itu, JavaScript menganggap `\n`
sebagai perintah ganti baris, sehingga `\n` di dalam `printf` **hilang** dari
kode yang ditampilkan. Dengan `String.raw`, semua backslash tampil apa adanya.

### Aturan backtick — tiga hal yang wajib diingat

Seluruh isi topik dibungkus tanda backtick, jadi backtick punya arti khusus.
Ketiganya adalah penyebab error tersering saat menambah materi.

**1. Di dalam blok kode (`String.raw`): backtick DILARANG.**

Backtick akan menutup teksnya lebih awal dan membuat berkasnya rusak. C, C++,
C#, Java, dan Python tidak memakainya, jadi aman. **Yang perlu diwaspadai
JavaScript, Kotlin, dan Dart**, karena ketiganya punya *template string*:

```js
// SALAH — merusak berkas
js: String.raw`console.log(`Halo ${nama}`);`

// BENAR — pakai kutip biasa dan tanda +
js: String.raw`console.log("Halo " + nama);`
```

**2. `String.raw` tetap memproses `${...}`.**

Ini jebakan yang mudah terlewat: `String.raw` mematikan arti backslash, tetapi
**tidak** mematikan penyisipan nilai. Kode Kotlin atau Dart yang memakai
`"$nama"` atau `"${obj.field}"` akan gagal dimuat. Ganti dengan penyambungan
biasa memakai tanda `+`.

**3. Di dalam teks materi: backtick harus ditulis `` \` ``.**

Untuk kode sebaris di dalam `konsep`, `penjelasan`, `fungsi`, atau `analogi`,
backtick-nya wajib diberi garis miring terbalik:

```js
konsep: `
Gunakan \`private\` supaya aman.      <- BENAR
Gunakan `private` supaya aman.        <- SALAH, berkas jadi rusak
`
```

Pengecualiannya: kolom yang ditulis dengan **kutip tunggal** — seperti `salah`,
`kenapa`, `benar`, dan isi `latihan` — tidak perlu di-escape.

**Prasyarat dan animasi.** Hubungan antar mata kuliah ada di `js/peta.js`: `RESMI`
untuk aturan kurikulum, `SARAN` untuk anjuran beserta alasannya. Animasi langkah
demi langkah ada di `js/visual.js`; tiap algoritma mengembalikan daftar bingkai.
Setelah mengubahnya, jalankan `node tools/uji-peta.js` atau `node tools/uji-visual.js`.

**Bahasa Mudah** (field `feynman`) wajib di setiap topik: `inti` dibuka dengan kejadian
sehari-hari lalu baru istilahnya, `istilah` berisi padanan `{ awam, teknis }`, dan `uji` berisi
pertanyaan untuk dijelaskan ulang dengan kata sendiri. `node tools/uji-render.js` menolak topik
yang belum punya.

**Gambar** tampil di bagian Konsep: yang pertama sebelum tulisannya, sisanya sesudah.
Sumbernya di `tools/gambar/`, dinamai sama dengan berkas materinya, dan digambar dengan
alat di `tools/gambar/pena.js`:

```js
module.exports = F => {
  F('id-topik', 'Judul gambar', 'Keterangan, boleh **tebal** dan `kode`.', [420, 200], g => {
    g.kotak(20, 60, 100, 40, 'sensor', 'v').panah([[120, 80], [200, 80]]).kotak(200, 60, 100, 40, 'server', 'a');
  });
};
```

Lalu jalankan `node tools/buat-gambar.js && node tools/buat-daftar.js`. Aturannya:

- Lebar gambar 420 supaya ukuran hurufnya seragam. Di HP gambarnya selebar layar.
- Warna hanya lewat kelas (`a` hijau, `v` ungu, `w` kuning, `r` merah, `m` redup), karena
  gambarnya ikut berubah di mode gelap. Jangan menulis "yang gelap" di keterangan.
- Angkanya sama dengan materi atau keluaran programnya. Kurva dihitung dari rumusnya.
- Gambar hanya untuk topik yang memang lebih mudah dipahami dengan gambar.

**Kunci jawaban latihan** ditulis di field opsional `kunci`, satu butir per soal
dengan urutan yang sama: `{ petunjuk, jawab, bahasa, kode, keluaran, catatan }`.
Yang wajib hanya `petunjuk` dan salah satu dari `jawab` atau `kode`. Keluaran harus
hasil menjalankan kodenya; kode yang belum dijalankan diberi `belumDijalankan: true`.
Data contoh untuk kunci SQL ditaruh di `kunciData`. `node tools/uji-kunci.js`
menjalankan ulang kunci berbahasa Python, C, C++, Java, JavaScript, dan TypeScript, juga PHP,
Dart, dan Kotlin kalau alatnya terpasang. Kunci SQL, Bash, dan Rust dijalankan saat
ditulis (Rust lewat Rust Playground) dan tidak diulang di sini.

> **Cara cepat memastikan tidak ada yang salah:** jalankan
> `node --check data/namaberkas.js`. Kalau ada backtick yang keliru, perintah
> ini langsung menunjukkan nomor barisnya.

---

## Cara menambah kategori

Edit `data/kategori.js`. Urutan di berkas itu menentukan urutan di sidebar,
dan sebaiknya mengikuti urutan kurikulum.

```js
KATEGORI.push({
  id: 'basis-data',                   // dipakai di kolom "kategori" tiap topik
  nama: 'Basis Data',
  ringkas: 'Kalimat singkat untuk kartu di beranda.'
});
```

Awalan `ringkas` menentukan kelompoknya di Informatika: `Semester 3 — …`,
`Pilihan — …`, `Bahasa — …`, atau tanpa awalan untuk materi pelengkap. Mata kuliah
yang hanya ada di Teknik Komputer memakai awalan `Khusus — …` dan ditempatkan di
`JURUSAN` di berkas yang sama. Di sana juga tempat menulis nama mata kuliah menurut
Teknik Komputer kalau berbeda. Yang belum punya topik otomatis tidak ditampilkan.

Lalu pilihkan ikonnya di `IKON_MK` (`js/ikon.js`), dengan nama yang ada di
daftar `IKON` di berkas yang sama. `node tools/uji-render.js` menolak mata
kuliah yang belum punya ikon.

## Cara menambah istilah glosarium

Edit `data/glosarium.js`. Daftarnya diurutkan A–Z otomatis.

```js
GLOSARIUM.push({
  istilah: 'Deadlock',
  jenis: 'sistem operasi',            // label kecil, opsional
  definisi: `Penjelasan singkat.`,
  contoh: `Satu contoh nyata.`        // opsional
});
```

---

## Alat bantu di folder `tools/`

Kecuali yang berakhiran `.py`, semuanya dijalankan dengan Node dari akar
project.

### Pemeriksa — jalankan setiap kali selesai mengedit `data/`

**`node tools/uji-semua.js`** — menjalankan semua pemeriksa di bawah ini sekaligus, sekitar
2 menit. `node tools/uji-semua.js -uji-kunci` melewati yang paling lama dan selesai dalam
belasan detik.

**Otomatis di GitHub.** Setiap perubahan yang dikirim ke `main` diperiksa ulang di server
GitHub oleh `.github/workflows/uji.yml`, termasuk menjalankan ulang kode di kunci jawaban. Hasilnya ada
di tab **Actions**, dan GitHub mengirim email kalau ada yang gagal.

**`node tools/validasi.js`** — pemeriksa struktur. Memeriksa field wajib, id
unik, backtick berpasangan, sintaks yang tidak didukung, byte NUL, `String.raw`
yang hilang, bentuk `fungsi` dan `praktik`, serta cakupan bahasa. Di akhir ia
mencetak **laporan cakupan** `fungsi` dan `praktik` per mata kuliah, sehingga
langsung terlihat mana yang belum lengkap. Semua berkas di
folder `data/` ikut diperiksa, dan `data/daftar.js` atau `data/indeks.js` yang
usang dilaporkan.

**`node tools/uji-render.js`** — melangkah lebih jauh. Kalau `validasi.js`
memeriksa *struktur*, skrip ini benar-benar menjalankan `fmt()` dan `hl()` pada
setiap blok lalu memeriksa HTML hasilnya. Ia menangkap hal yang lolos dari
pemeriksa struktur: pagar ```` ``` ```` gaya Markdown yang menyisakan backtick
mentah, tabel Markdown yang tidak terender, tag yang tidak berpasangan, dan
bahasa yang lupa didaftarkan ke `URUTAN_BAHASA` sehingga tabnya tidak muncul.
Gambar juga diperiksa: tidak basi, menempel di topik yang benar, dan warnanya lewat kelas.

**`node tools/uji-typescript.js`** — memeriksa semua kode TypeScript dengan kompilator
yang sama dengan halaman Coba kode, dimuat dari internet tanpa dipasang. Contoh dan
kunci harus bebas galat. Di bagian Bedah, galatnya harus sama persis dengan yang
tertulis di komentar penutupnya.

Keduanya sebaiknya dijalankan berbarengan:

```bash
node tools/validasi.js && node tools/uji-render.js
```

### Penyisip — untuk mengedit berkas yang sudah ribuan baris

**`node tools/sisip-praktik.js <berkas-isi>`** — menyisipkan `fungsi` dan
`praktik` ke topik yang sudah ada, berpatokan pada `id`. Sifatnya *idempotent*:
topik yang sudah punya `fungsi` dilewati, jadi aman dijalankan berulang.

Berkas isinya mengekspor `{ 'id-topik': { fungsi: '...', praktik: {...} } }`.
Di dalamnya, kode sebaris ditulis `@@begini@@` — penanda itu diubah menjadi
backtick yang sudah di-escape saat disisipkan, sehingga tidak perlu memikirkan
escaping sama sekali.

**`node tools/sisip-bahasa.js <target> <tambahan>`** — menyisipkan bahasa baru
ke blok `kode` topik yang sudah ada. Berkas tambahannya mengekspor
`{ 'id-topik': { java: '...', csharp: '...' } }`.

### Pembaca berkas kuliah

Semuanya dipakai untuk **membaca bahan**, bukan untuk membangun situs.

**`node tools/baca-docx.js <berkas.docx>`** — membaca teks dari `.docx`.
Menerima berkasnya langsung dan meng-`unzip` sendiri.

**`node tools/baca-pptx.js <berkas.pptx> [slideAwal] [slideAkhir]`** — membaca
teks slide, satu blok per slide. Tanpa argumen rentang, semua slide dibaca:

```bash
node tools/baca-pptx.js "folder/slide-kuliah.pptx"
```

**`python tools/baca-ppt.py <berkas.ppt>`** — untuk `.ppt` **lama** (format
biner PowerPoint 97-2003), yang tidak terbaca oleh `baca-pptx.js`. Butuh satu
pustaka: `pip install olefile`. Keluarannya kasar dan memuat teks placeholder
master serta penanda internal, jadi saring sendiri:

```bash
python tools/baca-ppt.py slide.ppt | grep -v '___PPT' | grep -v 'Click to edit'
```

**`node tools/baca-pdf.js <berkas.pdf>`** — membaca teks PDF tanpa alat luar.
Streams-nya dikembangkan pakai `zlib` bawaan Node.

> **Hasilnya kasar, jangan dipercaya bulat-bulat.** Rumus matematika, subscript,
> dan tabel sering kacau urutannya karena PDF menyimpan posisi, bukan alur
> bacaan. Bullet dari font Wingdings muncul sebagai karakter aneh seperti `Í`,
> dan sebagian PDF memakai font dengan pemetaan karakter yang bergeser sehingga
> teksnya perlu digeser balik. PDF hasil pindaian akan keluar kosong — itu butuh
> OCR. Untuk bagian yang penting, tetap buka PDF-nya sendiri.

Pemeriksaan tercepat saat menulis materi tetap:

```bash
node --check data/namaberkas.js
```

---

## Catatan teknis

**Kenapa data disimpan sebagai `.js`, bukan `.json`?**

Karena browser memblokir `fetch()` terhadap berkas lokal saat halaman dibuka
lewat `file://` (dianggap pelanggaran CORS, dengan origin `null`). Kalau memakai
`.json`, situs ini akan **wajib** dijalankan lewat server lokal.

Dengan membungkusnya sebagai `.js` yang dimuat melalui tag `<script>`, isinya
tetap **murni data** persis seperti JSON, tetapi situsnya bisa dibuka cukup
dengan klik dua kali. **Jangan mengubahnya menjadi JSON.**

**Tema terang dan gelap.** Semua pasangan warna teks
memenuhi WCAG 2.1 tingkat AA (minimal 4,5:1). Kalau mengubah warna di
`css/style.css`, jalankan `node tools/uji-kontras.js`.

**Tombol "Jalankan".** Contoh JavaScript dijalankan di Web Worker dan dihentikan
setelah 3 detik; HTML dan CSS ditampilkan di `<iframe sandbox>`. Tombolnya muncul
sendiri kalau kodenya bisa jalan di peramban. Setelah menambah contoh JavaScript
atau mengubah `js/jalankan.js`, jalankan `node tools/uji-jalankan.js`: keluarannya
dibandingkan dengan Node.js.

**Coba kode.** Tombol "Coba sendiri »" di bawah tiap contoh membuka editornya. Tempat jalannya
berbeda-beda, dan selalu ditulis di dekat tombol Jalankan:

| Bahasa | Dijalankan oleh |
|--------|-----------------|
| HTML, CSS, JavaScript | peramban |
| Python | Pyodide, di peramban |
| PHP | php-wasm, di peramban |
| SQL | SQLite (sql.js) lewat penerjemah MySQL di `js/mysql.js`, di peramban |
| TypeScript | kompiler TypeScript, di peramban |
| Bash | just-bash, di peramban |
| C, C++, C#, Java, Kotlin, Dart, Go, Rust | server Compiler Explorer; sebagian kecil di Wandbox |

Mesin di peramban diunduh dari jsDelivr saat pertama dipakai, lalu disimpan. Bahasa di baris
terakhir mengirim kodenya ke server itu, jadi butuh internet. Program yang membaca ketikan
mendapat contoh masukan dari field `masukan` di datanya, misalnya `masukan: { c: '85\n2' }`.

**Terminal.** Semuanya tiruan di dalam peramban: folder, pengguna, proses, layanan, jaringan,
Git, Composer, npm, router MikroTik, dan Suricata. Tidak ada yang menyentuh komputer pembaca.
Pelajarannya ada di `js/pelajaran.js`; topik yang disebut di sana otomatis mendapat kotak
"Buka terminal »". Setelah mengubah salah satu berkasnya, jalankan `node tools/uji-terminal.js`
(butuh internet), yang mengerjakan semua langkah pelajaran satu per satu.

**Animasi** otomatis dimatikan kalau perangkat pembaca meminta gerakan dikurangi.

**Alamat halaman.** `#/s/semester-1` untuk satu semester, `#/m/basis-data` untuk
satu mata kuliah, `#/t/queue` untuk satu topik, `#/glosarium`, `#/kemajuan`,
`#/luring`, `#/coba/python` untuk editor, dan `#/terminal/git-dasar` untuk satu pelajaran terminal.

**Kemajuan belajar** (tanda dibaca, simpanan, latihan dan langkah terminal yang selesai, dan jadwal kuis)
disimpan di `localStorage` peramban, jadi menempel pada satu peramban dan hilang bila
datanya dibersihkan. Halaman `#/kemajuan` mengunduhnya sebagai satu berkas teks. Berkas
itu bisa dipulihkan di perangkat lain; isinya digabung, tidak menimpa. Setelah mengubah
`js/kemajuan.js` atau `js/kuis.js`, jalankan `node tools/uji-kemajuan.js`.

**Kuis.** Soalnya diambil dari isi topik: padanan istilah, kesalahan umum, pertanyaan uji diri,
dan latihan beserta kuncinya. Tidak ada yang ditulis terpisah, jadi topik baru langsung ikut.
Latihan yang dijawab "Bisa" juga ditandai selesai di halaman topiknya. Setelah mengubah
`js/kuis.js`, jalankan `node tools/uji-kuis.js`.

**Tanpa internet.** `sw.js` menyimpan kerangka situs di kunjungan pertama, dan semua materi
bila diminta dari halaman `#/luring`. Daftar berkasnya diisi `node tools/buat-daftar.js`.
Setelah mengubah `sw.js`, jalankan `node tools/uji-luring.js`. Di `localhost` fitur ini mati
supaya perubahan langsung terlihat; buka dengan `?luring` untuk mencobanya.

**Pencarian.** `data/indeks.js` memuat setiap kata, topik tempatnya muncul, dan bobotnya.
Setelah mengubah `js/cari.js`, jalankan `node tools/buat-daftar.js` lalu
`node tools/uji-pencarian.js`, yang menilai hasilnya dengan 191 pertanyaan.

**Berkas data yang panjang.** Beberapa berkas sudah ribuan baris. Cara tercepat
menemukan satu topik adalah mencari **id**-nya, misalnya `id: 'sorting'` lewat
`Ctrl+F` di editor. Kalau sebuah berkas terasa terlalu panjang, ia bisa dipecah
menjadi beberapa berkas bertema — setelah itu cukup jalankan `node tools/buat-daftar.js`.

---

## Cara memeriksa hasil di peramban

Jalankan `node tools/buat-daftar.js` setelah mengubah `js/`, `css/`, atau
`data/`, lalu muat ulang halamannya. Skrip itu memberi penanda versi baru pada
tiap berkas, jadi peramban tidak memakai versi lama dari cache.
