/* ============================================================
   typescript.js — belajar bahasa TypeScript

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   TypeScript TIDAK ada di mata kuliah mana pun. Jalur ini dibuat
   untuk belajar bahasa pemrograman di luar kurikulum. Rujukannya:

     - TypeScript Handbook (dokumentasi resmi)
     - Catatan rilis TypeScript 6.0 dan 7.0 dari tim pembuatnya
     - Dokumentasi Node.js tentang menjalankan TypeScript

   Semua program diperiksa tipenya dengan TypeScript 6.0.3 (mode
   strict), lalu dijalankan di Node.js 22; isi `output` disalin
   dari sana. Pesan galat juga asli dari kompilatornya. Versi 6.0.3
   dipakai karena itu versi terakhir yang bisa jalan di peramban;
   versi 7 ditulis ulang dengan Go, tetapi aturan tipenya sama.

   Bagian proyek membahas kode tugas lama. Angka temuannya didapat
   dengan memeriksa salinan kodenya, tanpa mengubah tugas aslinya.
   ============================================================ */

TOPICS.push({
  id: 'ts-mulai',

  judul: 'Mulai dengan TypeScript',

  kategori: 'typescript',

  tag: ['typescript', 'tsc', 'tipe', 'inferensi', 'any', 'unknown', 'strict'],

  ringkas: 'TypeScript adalah JavaScript ditambah keterangan jenis nilai. Keterangan itu diperiksa sebelum program berjalan, lalu dihapus.',

  fungsi: `**Menemukan salah ketik dan salah jenis data saat menulis, bukan saat pengguna mengklik tombolnya.**

Terpakai di:

- **Halaman web dan React** — hampir semua proyek baru dimulai dengan TypeScript
- **Server Node.js** — bahasa yang sama di depan dan di belakang
- **Proyek kelompok** — tipe menjelaskan bentuk data tanpa harus bertanya
- **Editor** — saran isian dan ganti nama yang akurat berasal dari sini, juga untuk JavaScript biasa`,

  feynman: {
    inti: `Kamu menitipkan barang di loker kampus. Di JavaScript, lokernya polos. Kamu baru tahu isinya setelah pintunya dibuka, dan kadang isinya bukan yang kamu kira.

TypeScript menempelkan **label** di setiap loker: "berisi angka", "berisi nama". Ada petugas yang membaca semua label sebelum gedung dibuka. Kalau kamu menulis "ambil angka dari loker nama", ia menegurmu saat itu juga.

Begitu gedung dibuka, **labelnya dicabut**. Loker tetap loker biasa. Petugas itu tidak ikut berjaga di siang hari, jadi barang yang datang dari luar tetap harus kamu periksa sendiri.`,
    istilah: [
      {
        awam: 'label di loker',
        teknis: 'anotasi tipe (`: number`)'
      },
      {
        awam: 'petugas menebak label dari isinya',
        teknis: 'inferensi tipe'
      },
      {
        awam: 'petugas yang membaca label sebelum buka',
        teknis: 'kompilator (`tsc`)'
      },
      {
        awam: 'label dicabut sebelum berjalan',
        teknis: 'type erasure'
      },
      {
        awam: '"isinya apa saja, jangan diperiksa"',
        teknis: '`any`'
      },
      {
        awam: '"isinya belum diketahui, periksa dulu"',
        teknis: '`unknown`'
      }
    ],
    uji: [
      'Kenapa tipe tidak bisa melindungimu dari data yang salah dari server?',
      'Apa bedanya `any` dan `unknown`?',
      'Kapan tipe perlu ditulis, dan kapan cukup dibiarkan ditebak?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menjalankan program TypeScript, membaca pesan galatnya, dan tahu bagian mana yang perlu diberi tipe.',
    alat: [
      'Node.js 22 atau lebih baru',
      'TypeScript, dipasang per proyek dengan `npm install -D typescript`',
      'Halaman Coba kode di situs ini, kalau belum mau memasang apa-apa'
    ],
    langkah: [
      {
        judul: 'Beri tipe di pintu masuk',
        isi: 'Parameter fungsi dan data dari luar. Variabel di dalamnya biasanya sudah bisa ditebak.'
      },
      {
        judul: 'Baca pesannya dari kode TS',
        isi: 'Setiap pesan punya nomor, misalnya TS2345. Nomor itu paling mudah dicari.'
      },
      {
        judul: 'Nyalakan strict',
        isi: 'Sejak versi 6 sudah bawaan. Di proyek lama, periksa `tsconfig.json`.'
      },
      {
        judul: 'Hindari any',
        isi: 'Kalau jenisnya memang belum diketahui, pakai `unknown`.'
      },
      {
        judul: 'Periksa sebelum mengirim',
        isi: '`npx tsc --noEmit` memeriksa tanpa menghasilkan berkas.'
      }
    ],
    cek: [
      'Setiap parameter fungsi punya tipe',
      'Tidak ada `any` yang ditulis hanya supaya pesannya hilang',
      '`npx tsc --noEmit` selesai tanpa pesan',
      'Aku bisa menjelaskan kenapa programnya tetap berjalan walaupun ada galat tipe'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — tiga kesalahan yang tertangkap sebelum berjalan',

  konsep: `
**Dua langkah yang terpisah**

| Langkah | Yang mengerjakan | Kalau ada galat tipe |
|---|---|---|
| memeriksa tipe | \`tsc\` atau editor | dilaporkan |
| menghapus tipe, lalu menjalankan | \`tsc\`, Node.js, atau Vite | tetap berjalan |

Karena terpisah, program yang penuh pesan galat **masih bisa berjalan**. Pesannya adalah peringatan sebelum berangkat, bukan palang pintu. Di proyek sungguhan, palangnya dibuat sendiri dengan menjalankan \`tsc --noEmit\` di pemeriksaan otomatis.

**Menjalankannya**

- \`node program.ts\` — Node.js 22.18 ke atas menghapus tipenya sendiri, tanpa memeriksa
- \`npx tsc\` — memeriksa, lalu menulis berkas \`.js\`
- \`npx tsc --noEmit\` — memeriksa saja

**Kapan menulis tipe**

Tulis di **batas**: parameter fungsi, hasil fungsi yang dipakai orang lain, dan variabel yang dimulai kosong seperti \`const daftar: string[] = []\`. Selebihnya biarkan ditebak. \`const umur: number = 20\` hanya mengulang yang sudah jelas.

**Versi**

TypeScript 7 (Juli 2026) kompilatornya ditulis ulang dengan bahasa Go dan sekitar sepuluh kali lebih cepat. Aturan bahasanya tetap sama. Sejak versi 6, \`strict\` menyala tanpa diminta.
`,

  logicSyntax: [
    {
      bahasa: 'ts',
      kode: `function rataRata(nilai: number[]): number {
  return nilai.reduce((a, b) => a + b, 0) / nilai.length;
}
rataRata("80");
rataRata([80, "75"]);
rataRata([80, 75]).toUpperCase();

/* main.ts:4:10 - error TS2345: Argument of type 'string' is not assignable to parameter of type 'number[]'.
main.ts:5:15 - error TS2322: Type 'string' is not assignable to type 'number'.
main.ts:6:20 - error TS2339: Property 'toUpperCase' does not exist on type 'number'. */`,
      penjelasan: `
Ketiga pemanggilan di atas **sah di JavaScript**. Yang pertama gagal saat berjalan, yang kedua menghasilkan angka yang salah tanpa pesan apa pun, dan yang ketiga gagal di tempat yang jauh dari sebabnya.

**Cara membaca pesannya:** \`main.ts:4:10\` berarti baris 4, huruf ke-10. Lalu nomor galatnya, lalu kalimat berpola "yang diberikan tidak cocok dengan yang diminta".

**Bagian 1**: hanya parameter yang diberi tipe. \`ujian\` dan \`hasil\` ditebak dari isinya.

**Bagian 2**: \`+\` antara teks dan angka menyambung, tidak menjumlahkan. TypeScript **membolehkannya**, karena aturan JavaScript memang begitu. Tipe membantu, tetapi tidak menggantikan ketelitian.

**Bagian 3**: \`typeof m\` hanya menjawab \`object\`. Nama \`Mahasiswa\` sudah tidak ada saat program berjalan.

**Bagian 4**: \`any\` lolos dan menghasilkan \`NaN\`. \`unknown\` memaksamu memeriksa dulu.
`
    }
  ],

  kode: {
    ts: `// TypeScript = JavaScript + keterangan jenis nilai.
// Keterangannya diperiksa dulu, lalu dihapus sebelum program berjalan.

function rataRata(nilai: number[]): number {
  let jumlah = 0;
  for (const n of nilai) jumlah += n;
  return nilai.length === 0 ? 0 : jumlah / nilai.length;
}

console.log("1) Tipe ditulis di pintu masuk, sisanya ditebak");
const ujian = [80, 75, 92]; // ditebak: number[]
const hasil = rataRata(ujian); // ditebak: number
console.log("   rata-rata", hasil.toFixed(2));

console.log("\\n2) Isian formulir selalu berupa teks");
const isian = "10"; // yang diketik pengguna
console.log("   isian + 5         =", isian + 5);
console.log("   Number(isian) + 5 =", Number(isian) + 5);

console.log("\\n3) Tipenya hilang saat program berjalan");
interface Mahasiswa {
  nama: string;
  ipk: number;
}
const m: Mahasiswa = { nama: "Budi", ipk: 3.5 };
console.log("   typeof m:", typeof m);
console.log("   isinya  :", JSON.stringify(m));

console.log("\\n4) any mematikan pemeriksaan, unknown tidak");
const bebas: any = "tiga";
console.log("   any * 2    :", bebas * 2);
const asing: unknown = "tiga";
if (typeof asing === "number") {
  console.log("   unknown * 2:", asing * 2);
} else {
  console.log("   unknown * 2: bukan angka, jadi tidak dikalikan");
}

console.log("\\n5) const menyimpan tipe yang lebih sempit");
let hari = "Senin"; // tipenya string
const libur = "Minggu"; // tipenya tepat "Minggu"
hari = "Selasa";
console.log("  ", hari, "dan", libur);`
  },

  output: `1) Tipe ditulis di pintu masuk, sisanya ditebak
   rata-rata 82.33

2) Isian formulir selalu berupa teks
   isian + 5         = 105
   Number(isian) + 5 = 15

3) Tipenya hilang saat program berjalan
   typeof m: object
   isinya  : {"nama":"Budi","ipk":3.5}

4) any mematikan pemeriksaan, unknown tidak
   any * 2    : NaN
   unknown * 2: bukan angka, jadi tidak dikalikan

5) const menyimpan tipe yang lebih sempit
   Selasa dan Minggu`,

  proyek: [
    {
      nama: '19 temuan di skrip yang tidak kuubah satu huruf pun (proyek Web Desain)',
      isi: `TypeScript bisa memeriksa JavaScript biasa. Aku memberinya \`script.js\` dari proyek Web Desain, 63 baris, tanpa mengubah apa pun. Hasilnya 19 temuan:

| Temuan | Banyaknya | Penting? |
|---|---|---|
| \`this\` tidak diketahui jenisnya | 8 | tidak, kodenya benar |
| elemen mungkin \`null\` | 7 | **ya** |
| parameter atau kunci tanpa tipe | 3 | sedikit |
| \`style\` tidak ada di \`Element\` | 1 | tidak |

Tujuh temuan \`null\` itu jenis bug yang sama dengan yang dulu kutemukan lewat konsol: \`document.getElementById('desc-' + key)\` tidak menjamin elemennya ada. Waktu itu aku harus membuka setiap halaman satu per satu. Di sini ketujuhnya muncul tanpa membuka peramban sama sekali.

Pelajarannya dua. Pemeriksa tipe menemukan **tempat yang rawan**, bukan bug yang pasti terjadi. Dan tidak semua temuan sama pentingnya, jadi mulailah dari yang menyebut \`null\`.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memberi `any` supaya pesannya hilang',
      kenapa: 'Pemeriksaannya mati untuk nilai itu dan semua yang diturunkan darinya.',
      benar: 'Pakai `unknown` lalu periksa, atau tulis tipe yang sebenarnya.'
    },
    {
      salah: 'Mengira tipe memeriksa data dari server',
      kenapa: 'Tipe sudah dihapus saat program berjalan.',
      benar: 'Periksa isinya dengan kode biasa di tempat data itu masuk.'
    },
    {
      salah: 'Menulis tipe di setiap variabel',
      kenapa: 'Kodenya ramai, dan tipe yang ditebak sering justru lebih tepat.',
      benar: 'Tulis di parameter dan hasil fungsi saja.'
    },
    {
      salah: 'Mengabaikan pesan karena programnya tetap berjalan',
      kenapa: 'Galat tipe memang tidak menghentikan program.',
      benar: 'Jalankan `tsc --noEmit` sebelum mengirim, dan jadikan syarat.'
    }
  ],

  analogi: 'Pemeriksa ejaan di pengolah kata. Garis merahnya muncul saat kamu mengetik, dan dokumennya tetap bisa dicetak walaupun masih ada garis merah. Garis itu juga tidak ikut tercetak. Bedanya, yang diperiksa di sini bukan ejaan, melainkan apakah kalimatnya masuk akal.',

  latihan: [
    'Hapus `: number[]` dari parameter `rataRata`, lalu baca pesannya. Kenapa `ujian` bisa ditebak, tetapi parameter tidak?',
    'Tulis `keAngka(teks: string): number` yang melempar galat kalau teksnya bukan angka. Uji dengan "10", " 7 ", "10 ribu", dan teks kosong.',
    'Baris ini lolos pemeriksaan: `const a: any = "5"; const b: number = a; console.log(b + 1);`. Apa yang tercetak, dan bagaimana supaya kesalahannya tertangkap?',
    'Lihat hasil penghapusan tipe dari program kecil yang memuat `interface`, `type`, dan parameter bertipe. Apa saja yang hilang, dan apa yang tetap?'
  ],

  kunci: [
    {
      petunjuk: 'Bayangkan kamu hanya boleh melihat fungsinya, tanpa melihat siapa yang memanggilnya.',
      jawab: '**Pesannya:**',
      bahasa: 'teks',
      kode: `main.ts:1:19 - error TS7006: Parameter 'nilai' implicitly has an 'any' type.`,
      catatan: `**\`ujian\` punya isi awal.** \`[80, 75, 92]\` jelas berisi angka, jadi tipenya \`number[]\`.

**Parameter tidak punya isi awal.** Nilainya datang dari pemanggil, dan fungsi yang sama bisa dipanggil dari banyak berkas. TypeScript sengaja tidak menebak dari pemanggil, supaya satu pemanggilan yang salah tidak mengubah arti fungsinya.

**Pengecualian:** parameter fungsi yang langsung diserahkan ke fungsi lain bisa ditebak. Di \`ujian.map((n) => n * 2)\`, \`n\` pasti \`number\` karena \`map\` sudah tahu isi array-nya.`
    },
    {
      petunjuk: '`Number("")` bukan `NaN`. Coba dulu di konsol sebelum menulis pemeriksaannya.',
      bahasa: 'ts',
      kode: `function keAngka(teks: string): number {
  const rapi = teks.trim();
  const angka = Number(rapi);
  if (rapi === "" || Number.isNaN(angka)) throw new Error(\`"\${teks}" bukan angka\`);
  return angka;
}

for (const teks of ["10", " 7 ", "2.5", "10 ribu", ""]) {
  try {
    console.log(JSON.stringify(teks), "->", keAngka(teks));
  } catch (e) {
    console.log(JSON.stringify(teks), "-> galat:", (e as Error).message);
  }
}
console.log('Number("") =', Number(""), "| parseInt:", parseInt("10 ribu"));`,
      keluaran: `"10" -> 10
" 7 " -> 7
"2.5" -> 2.5
"10 ribu" -> galat: "10 ribu" bukan angka
"" -> galat: "" bukan angka
Number("") = 0 | parseInt: 10`,
      catatan: `**Dua jebakan yang tidak terlihat oleh tipe.** \`Number("")\` menghasilkan 0, jadi formulir kosong terbaca sebagai nol. \`parseInt("10 ribu")\` menghasilkan 10, jadi kesalahan pengguna hilang tanpa jejak.

**Hasilnya \`number\`, bukan \`number\` atau \`NaN\`.** \`NaN\` tetap bertipe \`number\`, sehingga TypeScript tidak akan mengingatkanmu. Itulah alasan pemeriksaannya diletakkan di dalam fungsi ini, sekali saja.`
    },
    {
      petunjuk: '`any` boleh dimasukkan ke variabel bertipe apa pun. Apa isi `b` yang sebenarnya saat program berjalan?',
      jawab: '**Yang tercetak `51`,** bukan 6. `b` bertipe `number` di atas kertas, tetapi isinya tetap teks "5", jadi `+` menyambung. Dengan `unknown`, baris yang sama ditolak:',
      bahasa: 'teks',
      kode: `main.ts:2:7 - error TS2322: Type 'unknown' is not assignable to type 'number'.`,
      catatan: `**\`any\` menular.** Kesalahannya masuk lewat baris kedua dan baru terlihat di baris ketiga. Di program besar jaraknya bisa beberapa berkas.

**Perbaikannya:** ganti \`any\` dengan \`unknown\`, lalu ubah secara sadar dengan \`const b = Number(a)\`. Sekarang yang tercetak 6.

**\`any\` sering tidak kamu tulis sendiri.** \`JSON.parse\` dan \`await respons.json()\` mengembalikannya diam-diam.`
    },
    {
      petunjuk: 'Tempel programnya ke Playground resmi di typescriptlang.org dan lihat tab JS, atau jalankan `npx tsc` lalu buka berkas `.js` yang muncul.',
      jawab: `Dari program ini:

- \`interface Buku\` dan \`type Saring\`
- tipe di \`tebal: Saring\`, \`rak: Buku[]\`, dan \`as number\`

yang tersisa hanya ini:`,
      bahasa: 'js',
      kode: `const tebal = (b) => (b.halaman ?? 0) > 300;
const rak = [{ judul: "Algoritma", halaman: 420 }, { judul: "Puisi" }];
console.log(rak.filter(tebal).length);`,
      keluaran: '1',
      catatan: `**Yang hilang:** \`interface\`, \`type\`, semua yang ditulis setelah titik dua, dan \`as number\`. Tidak ada satu pun yang berubah menjadi kode.

**Yang tetap:** semua perintah, dengan urutan yang sama. Karena itu TypeScript tidak membuat program lebih lambat, dan juga tidak mengubah hasilnya.

**\`as\` tidak mengubah nilai.** \`"5" as unknown as number\` tetap teks. Untuk mengubah sungguhan, pakai \`Number(...)\`.`
    }
  ]
});

TOPICS.push({
  id: 'ts-objek-fungsi',

  judul: 'Objek, Array & Fungsi',

  kategori: 'typescript',

  tag: ['typescript', 'interface', 'type', 'opsional', 'readonly', 'tuple', 'tipe struktural'],

  ringkas: 'Bentuk objek ditulis sekali dengan interface atau type, lalu dipakai di mana-mana. Yang dicocokkan adalah bentuknya, bukan namanya.',

  fungsi: `**Menuliskan bentuk data satu kali, supaya semua fungsi yang memakainya sepakat.**

Terpakai di:

- **Data dari basis data** — satu interface untuk setiap tabel
- **Pilihan yang boleh dikosongkan** — \`diskon?\` dan nilai bawaannya
- **Fungsi yang menerima fungsi** — penyaring, pengurut, penangan klik
- **Data yang tidak boleh diubah** — \`readonly\``,

  feynman: {
    inti: `Lowongan kerja paruh waktu: "dicari yang bisa menyetir dan punya SIM A". Yang diperiksa hanya dua hal itu. Tidak ada yang bertanya kamu lulusan jurusan apa, dan bisa memasak pun tidak masalah.

TypeScript mencocokkan objek dengan cara yang sama. Kalau sebuah fungsi meminta "sesuatu yang punya \`harga\`", objek apa pun yang punya \`harga\` boleh masuk.

Ada satu pengecualian. Kalau kamu menulis lamarannya **langsung di meja** dan mencantumkan hal yang tidak diminta, petugas akan bertanya, "Ini salah tulis, ya?" Sering kali memang begitu.`,
    istilah: [
      {
        awam: 'daftar syarat yang harus dipunyai',
        teknis: '`interface`'
      },
      {
        awam: 'memberi nama pada tipe apa pun',
        teknis: '`type`'
      },
      {
        awam: 'syarat yang boleh kosong',
        teknis: 'properti opsional (`diskon?`)'
      },
      {
        awam: 'yang dicocokkan bentuknya, bukan namanya',
        teknis: 'structural typing'
      },
      {
        awam: '"ini tidak diminta, salah tulis?"',
        teknis: 'excess property check'
      },
      {
        awam: 'array dengan jumlah dan urutan isi yang pasti',
        teknis: 'tuple'
      }
    ],
    uji: [
      'Kenapa objek dengan properti lebih boleh lewat variabel, tetapi ditolak kalau ditulis langsung?',
      'Apa bedanya `diskon?: number` dan `diskon: number | undefined`?',
      'Apa yang dijaga `readonly`, dan apa yang tidak?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menuliskan bentuk data dan fungsi, serta memilih antara opsional, bawaan, dan wajib.',
    alat: ['Halaman Coba kode, atau `npx tsc --noEmit`', 'Editor dengan saran isian, misalnya VS Code'],
    langkah: [
      {
        judul: 'Tulis bentuk datanya dulu',
        isi: 'Satu `interface` untuk setiap jenis benda.'
      },
      {
        judul: 'Tandai yang boleh kosong',
        isi: 'Pakai `?`, lalu beri nilai bawaan di tempat memakainya.'
      },
      {
        judul: 'Minta sesedikit mungkin',
        isi: 'Fungsi yang hanya membaca `harga` cukup meminta `{ harga: number }`.'
      },
      {
        judul: 'Beri tipe pada array kosong',
        isi: '`const hasil: number[] = []`.'
      },
      {
        judul: 'Kunci yang tidak boleh berubah',
        isi: '`readonly` di properti, `readonly T[]` untuk array.'
      }
    ],
    cek: [
      'Tidak ada bentuk objek yang ditulis dua kali',
      'Properti opsional selalu punya nilai bawaan saat dipakai',
      'Fungsi yang tidak mengubah array menerima `readonly`',
      'Aku bisa menjelaskan kapan memilih `interface` dan kapan `type`'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — empat hal yang ditolak',

  konsep: `
**interface atau type?**

| Kebutuhan | Pakai |
|---|---|
| bentuk objek | \`interface\` |
| gabungan pilihan, tuple, tipe fungsi | \`type\` |
| bentuk yang diperluas dengan \`extends\` | \`interface\` |

Untuk objek biasa keduanya sama saja. Pilih satu dan konsisten.

**Opsional tidak sama dengan boleh undefined**

\`diskon?: number\` artinya propertinya boleh **tidak ditulis**. \`diskon: number | undefined\` artinya harus ditulis, walaupun isinya kosong. Yang kedua berguna kalau kamu ingin pemanggilnya sadar sedang mengosongkan sesuatu.

**Bentuk, bukan nama**

Di Java, dua kelas dengan isi yang sama tetap dua tipe berbeda. Di TypeScript keduanya boleh saling menggantikan. Praktis untuk data JSON, tetapi hati-hati: \`Mahasiswa { id: number }\` dan \`Dosen { id: number }\` bisa tertukar tanpa pesan apa pun.

**Array di fungsi**

Array tidak disalin saat dikirim. Fungsi yang memanggil \`sort\`, \`push\`, atau \`reverse\` mengubah milik pemanggil. Menerima \`readonly T[]\` adalah janji yang diperiksa: "aku hanya membaca".
`,

  logicSyntax: [
    {
      bahasa: 'ts',
      kode: `interface Barang {
  readonly kode: string;
  nama: string;
  harga: number;
}

const kopi: Barang = { kode: "K1", nama: "Kopi", harga: 18000 };
kopi.kode = "K2";
const teh: Barang = { kode: "T1", nama: "Teh" };
const susu: Barang = { kode: "S1", nama: "Susu", harga: 9000, hrga: 1 };

function terbesar(angka: readonly number[]): number {
  angka.sort();
  return angka[0];
}

/* main.ts:8:6 - error TS2540: Cannot assign to 'kode' because it is a read-only property.
main.ts:9:7 - error TS2741: Property 'harga' is missing in type '{ kode: string; nama: string; }' but required in type 'Barang'.
main.ts:10:63 - error TS2561: Object literal may only specify known properties, but 'hrga' does not exist in type 'Barang'. Did you mean to write 'harga'?
main.ts:13:9 - error TS2339: Property 'sort' does not exist on type 'readonly number[]'. */`,
      penjelasan: `
Berurutan: mengubah yang \`readonly\`, lupa mengisi yang wajib, salah ketik nama properti, dan mengurutkan array milik orang lain.

**Bagian 1**: \`diskon = 0\` di dalam kurung kurawal mengisi yang kosong. Hasilnya selalu \`number\`, jadi tidak perlu diperiksa lagi.

**Bagian 2**: \`Penyaring\` adalah tipe untuk **fungsi**. \`b\` di \`(b) => b.harga > 16000\` tidak perlu diberi tipe karena sudah diketahui dari sana.

**Bagian 3**: hasilnya tuple, yaitu dua angka dengan urutan yang pasti. Nama \`kecil\` dan \`besar\` hanya keterangan untuk pembaca.

**Bagian 4**: \`buku\` bukan \`Barang\`, tetapi punya \`harga\`, jadi diterima.

**Bagian 5**: \`readonly\` hanya dijaga saat memeriksa. \`toSorted\` membuat array baru, sedangkan \`sort\` mengubah yang lama.
`
    }
  ],

  kode: {
    ts: `interface Barang {
  readonly kode: string; // tidak boleh diganti setelah dibuat
  nama: string;
  harga: number;
  diskon?: number; // persen, boleh tidak ditulis
}

type Penyaring = (b: Barang) => boolean;

function hargaAkhir({ harga, diskon = 0 }: Barang): number {
  return harga - (harga * diskon) / 100;
}

function total(saring: Penyaring, ...isi: Barang[]): number {
  return isi.filter(saring).reduce((jumlah, b) => jumlah + hargaAkhir(b), 0);
}

function rentang(angka: readonly number[]): [kecil: number, besar: number] {
  const urut = angka.toSorted((a, b) => a - b);
  return [urut[0], urut[urut.length - 1]];
}

function tampilHarga(benda: { harga: number }): string {
  return "Rp" + benda.harga.toLocaleString("id-ID");
}

const kopi: Barang = { kode: "K1", nama: "Kopi susu", harga: 18000, diskon: 10 };
const roti: Barang = { kode: "R1", nama: "Roti bakar", harga: 15000 };
const teh: Barang = { kode: "T1", nama: "Teh tawar", harga: 5000 };

console.log("1) Yang opsional diberi nilai bawaan");
for (const b of [kopi, roti]) console.log("  ", b.nama, hargaAkhir(b));

console.log("\\n2) Fungsi sebagai masukan");
console.log("   semuanya    :", total(() => true, kopi, roti, teh));
console.log("   di atas 16rb:", total((b) => b.harga > 16000, kopi, roti, teh));

console.log("\\n3) Tuple: jumlah dan urutannya pasti");
const harga = [18000, 5000, 15000];
const [kecil, besar] = rentang(harga);
console.log("   dari", kecil, "sampai", besar);

console.log("\\n4) Yang dicocokkan bentuknya");
const buku = { judul: "Algoritma", harga: 95000, halaman: 420 };
console.log("   barang:", tampilHarga(kopi));
console.log("   buku  :", tampilHarga(buku));

console.log("\\n5) Array milik pemanggil tetap utuh");
console.log("  ", harga);`
  },

  output: `1) Yang opsional diberi nilai bawaan
   Kopi susu 16200
   Roti bakar 15000

2) Fungsi sebagai masukan
   semuanya    : 36200
   di atas 16rb: 16200

3) Tuple: jumlah dan urutannya pasti
   dari 5000 sampai 18000

4) Yang dicocokkan bentuknya
   barang: Rp18.000
   buku  : Rp95.000

5) Array milik pemanggil tetap utuh
   [ 18000, 5000, 15000 ]`,

  proyek: [
    {
      nama: 'Tiga array kosong yang menghasilkan 13 temuan (proyek SPK)',
      isi: `Program Profile Matching di proyek SPK ditulis dengan JavaScript biasa, satu berkas. Aku memeriksanya apa adanya, dan TypeScript memberi 23 temuan.

Lebih dari separuhnya, **13 temuan, berasal dari tiga baris** yang bentuknya begini:

- \`const gaps = [];\`
- \`const weights = [];\`
- \`const calculatedCandidates = [];\`

Array yang dimulai kosong tidak memberi petunjuk apa pun, jadi isinya dianggap \`any\`. Akibatnya semua hitungan sesudahnya juga tidak diperiksa: \`weights[0] + weights[1]\` bisa saja menyambung teks, dan tidak ada yang akan mengingatkan.

Setelah ketiganya diberi tipe di salinannya, temuannya turun dari 23 menjadi 10. Aku tidak menyentuh baris lain.

Pelajarannya: kalau pesannya banyak sekali, cari dulu **sumbernya**. Biasanya bukan 23 masalah, melainkan beberapa masalah yang menyebar.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menulis bentuk objek yang sama di setiap fungsi',
      kenapa: 'Begitu satu properti berubah, semuanya harus dicari.',
      benar: 'Beri nama sekali dengan `interface`.'
    },
    {
      salah: 'Memulai array kosong tanpa tipe',
      kenapa: 'Isinya bisa menjadi `any`, dan hitungan sesudahnya tidak diperiksa.',
      benar: '`const hasil: number[] = []`.'
    },
    {
      salah: 'Mengira `readonly` mengunci sampai ke dalam',
      kenapa: 'Hanya lapis pertama yang dijaga, dan hanya saat pemeriksaan.',
      benar: 'Pakai `readonly` di setiap lapis, atau `Object.freeze` kalau harus dijaga saat berjalan.'
    },
    {
      salah: 'Memanggil `sort` pada array dari luar',
      kenapa: 'Urutannya berubah juga di tempat pemanggil.',
      benar: 'Pakai `toSorted`, dan terima `readonly T[]`.'
    }
  ],

  analogi: 'Colokan listrik. Stopkontak tidak bertanya merek alatnya. Asalkan kakinya dua dan jaraknya pas, alat itu bisa dipakai. `interface` adalah gambar bentuk kakinya.',

  latihan: [
    'Buat `interface Produk` dengan `stok` opsional, lalu tulis `bisaDibeli(p, jumlah)`. Produk tanpa `stok` dianggap selalu tersedia.',
    '`const susu: Barang = { kode: "S1", nama: "Susu", harga: 9000, hrga: 1 }` ditolak, tetapi kalau objeknya disimpan dulu di variabel lain, ia diterima. Tunjukkan, lalu jelaskan kenapa dibedakan.',
    'Tulis `urutkan(data, pembanding)` yang tidak mengubah array aslinya dan bisa mengurutkan `Barang` menurut nama atau harga.',
    '`Mahasiswa` dan `Dosen` sama-sama `{ id: number; nama: string }`. Buktikan bahwa keduanya bisa tertukar, lalu cegah.'
  ],

  kunci: [
    {
      petunjuk: 'Beda antara "stoknya nol" dan "stoknya tidak dicatat" harus tetap terlihat. `if (p.stok)` tidak cukup.',
      bahasa: 'ts',
      kode: `interface Produk {
  nama: string;
  stok?: number; // tidak ditulis = tidak dibatasi
}

function bisaDibeli(p: Produk, jumlah: number): boolean {
  return p.stok === undefined || p.stok >= jumlah;
}

function salah(p: Produk, jumlah: number): boolean {
  return !p.stok || p.stok >= jumlah; // 0 ikut dianggap kosong
}

const daftar: Produk[] = [
  { nama: "Kopi", stok: 3 },
  { nama: "Teh", stok: 0 },
  { nama: "Unduhan e-book" },
];
for (const p of daftar) {
  console.log(p.nama.padEnd(15), "benar:", bisaDibeli(p, 2), "| salah:", salah(p, 2));
}`,
      keluaran: `Kopi            benar: true | salah: true
Teh             benar: false | salah: true
Unduhan e-book  benar: true | salah: true`,
      catatan: `**Lihat baris Teh.** Stoknya nol, tetapi versi \`salah\` mengizinkannya dibeli, karena \`!0\` bernilai benar. TypeScript tidak mengeluh: kedua versi sama-sama bertipe tepat.

**Bandingkan dengan \`undefined\` secara langsung** setiap kali nol, teks kosong, atau \`false\` adalah isian yang sah.`
    },
    {
      petunjuk: 'Di mana kemungkinan salah ketiknya lebih besar: di objek yang baru saja kamu tulis, atau di objek yang datang dari tempat lain?',
      bahasa: 'ts',
      kode: `interface Barang {
  kode: string;
  nama: string;
  harga: number;
}

const mentah = { kode: "S1", nama: "Susu", harga: 9000, hrga: 1 };
const susu: Barang = mentah; // lewat variabel: diterima
console.log(susu.nama, susu.harga);
console.log("isinya tetap lengkap:", Object.keys(susu).join(", "));`,
      keluaran: `Susu 9000
isinya tetap lengkap: kode, nama, harga, hrga`,
      catatan: `**Kalau ditulis langsung, properti lebih pasti salah tulis.** Tidak ada variabel lain yang bisa membacanya, jadi \`hrga\` tidak ada gunanya. TypeScript bahkan menyarankan nama yang dimaksud.

**Kalau lewat variabel, properti lebih itu wajar.** \`mentah\` mungkin dipakai juga oleh fungsi lain yang memang butuh \`hrga\`.

**Properti lebihnya tidak dibuang.** \`susu\` tetap membawa \`hrga\` saat berjalan. Ingat ini kalau hendak mengirim objek ke server: tipe tidak menyaring isinya.`
    },
    {
      petunjuk: '`toSorted` menerima fungsi pembanding yang mengembalikan angka negatif, nol, atau positif. Untuk teks, pakai `localeCompare`.',
      bahasa: 'ts',
      kode: `interface Barang {
  nama: string;
  harga: number;
}
type Pembanding = (a: Barang, b: Barang) => number;

function urutkan(data: readonly Barang[], pembanding: Pembanding): Barang[] {
  return data.toSorted(pembanding);
}

const menurutNama: Pembanding = (a, b) => a.nama.localeCompare(b.nama, "id");
const menurutHarga: Pembanding = (a, b) => a.harga - b.harga;

const data: Barang[] = [
  { nama: "teh", harga: 5000 },
  { nama: "Kopi", harga: 18000 },
  { nama: "Roti", harga: 15000 },
];
const tulis = (d: readonly Barang[]) => d.map((b) => b.nama).join(", ");

console.log("nama :", tulis(urutkan(data, menurutNama)));
console.log("harga:", tulis(urutkan(data, menurutHarga)));
console.log("asli :", tulis(data));
console.log("angka tanpa pembanding:", [10, 9, 100].toSorted());`,
      keluaran: `nama : Kopi, Roti, teh
harga: teh, Roti, Kopi
asli : teh, Kopi, Roti
angka tanpa pembanding: [ 10, 100, 9 ]`,
      catatan: `**\`localeCompare\` menaruh "teh" di belakang "Roti".** Dengan \`<\` biasa, semua huruf besar didahulukan.

**Baris terakhir adalah jebakan lama JavaScript:** tanpa pembanding, isinya diurutkan sebagai teks, sehingga 100 mendahului 9. Tipenya \`number[]\`, dan TypeScript tetap diam.

**Kalau \`toSorted\` tidak dikenal,** naikkan \`lib\` di \`tsconfig.json\` ke ES2023, atau pakai \`[...data].sort(pembanding)\`.`
    },
    {
      petunjuk: 'Yang dicocokkan bentuknya. Jadi bentuknya harus dibuat berbeda, misalnya dengan satu properti yang isinya tetap.',
      bahasa: 'ts',
      kode: `interface MahasiswaLama { id: number; nama: string }
interface DosenLama { id: number; nama: string }

const budi: MahasiswaLama = { id: 7, nama: "Budi" };
const dosen: DosenLama = budi; // diterima, padahal salah
console.log("tertukar:", dosen.nama, "dianggap dosen");

interface Mahasiswa { jenis: "mahasiswa"; id: number; nama: string }
interface Dosen { jenis: "dosen"; id: number; nama: string }

const ani: Mahasiswa = { jenis: "mahasiswa", id: 8, nama: "Ani" };
// @ts-expect-error jenisnya berbeda, jadi ditolak
const pengajar: Dosen = ani;
console.log("sekarang ditolak saat diperiksa, tetapi tetap berjalan:", pengajar.jenis);`,
      keluaran: `tertukar: Budi dianggap dosen
sekarang ditolak saat diperiksa, tetapi tetap berjalan: mahasiswa`,
      catatan: `**Satu properti berisi teks tetap sudah cukup** untuk membedakan keduanya. Pola ini dipakai lagi di halaman Union.

**\`// @ts-expect-error\`** berkata "baris berikut memang harus salah". Kalau suatu hari baris itu tidak salah lagi, komentar ini yang dilaporkan. Berbeda dengan \`@ts-ignore\`, yang diam selamanya.

**Baris terakhir tetap tercetak.** Galat tipe tidak menghentikan program.`
    }
  ]
});

TOPICS.push({
  id: 'ts-null',

  judul: 'null, undefined & Penyempitan',

  kategori: 'typescript',

  tag: ['typescript', 'null', 'undefined', 'narrowing', 'optional chaining', 'never', 'strictNullChecks'],

  ringkas: 'Kalau sebuah nilai mungkin tidak ada, tipenya mengatakan itu, dan kamu tidak bisa memakainya sebelum memeriksa. Setelah diperiksa, tipenya menyempit sendiri.',

  fungsi: `**Menghapus galat paling umum di JavaScript: "Cannot read properties of undefined".**

Terpakai di:

- **Pencarian** — \`find\`, \`getElementById\`, \`Map.get\` bisa tidak menemukan apa-apa
- **Isian yang boleh kosong** — nomor telepon, tanggal pengumuman
- **Data yang belum datang** — sebelum jawaban server tiba
- **Kolom basis data** — yang boleh \`NULL\``,

  feynman: {
    inti: `Kamu mengetuk pintu kos teman. Sebelum masuk, kamu memastikan dulu orangnya ada. Kalau tidak ada yang menjawab, kamu pulang, dan tidak mengobrol dengan pintu.

JavaScript membiarkanmu mengobrol dengan pintu. Programnya baru roboh di tengah kalimat.

TypeScript menulis di pintunya: "**mungkin** ada orang". Selama tulisan itu ada, kamu tidak boleh langsung mengobrol. Begitu kamu memeriksa dan ternyata ada, tulisannya berganti sendiri menjadi "ada orang", dan mulai saat itu kamu bebas.

Tidak ada kata kunci khusus untuk memeriksanya. \`if\` biasa sudah cukup.`,
    istilah: [
      {
        awam: '"mungkin ada orang"',
        teknis: '`T | undefined`'
      },
      {
        awam: 'tulisan di pintu berganti setelah diperiksa',
        teknis: 'penyempitan (narrowing)'
      },
      {
        awam: 'lanjut hanya kalau ada',
        teknis: 'optional chaining (`?.`)'
      },
      {
        awam: 'pakai ini kalau kosong',
        teknis: 'nullish coalescing (`??`)'
      },
      {
        awam: '"percaya saja, pasti ada"',
        teknis: 'non-null assertion (`!`)'
      },
      {
        awam: 'fungsi yang tidak pernah kembali',
        teknis: '`never`'
      }
    ],
    uji: [
      'Kenapa `find` mengembalikan `T | undefined`, bukan `T`?',
      'Kapan `||` memberi hasil yang berbeda dari `??`?',
      'Kenapa tanda `!` disebut janji, bukan pemeriksaan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menangani nilai yang mungkin kosong tanpa memakai `!`, dan tahu kapan TypeScript menyempitkan tipe.',
    alat: [
      '`strict` menyala, yang sudah mencakup `strictNullChecks`',
      '`noUncheckedIndexedAccess` untuk array dan Record, kalau ingin lebih ketat'
    ],
    langkah: [
      {
        judul: 'Periksa di awal, lalu keluar',
        isi: '`if (!orang) return;` membuat sisa fungsinya bebas dari pemeriksaan.'
      },
      {
        judul: 'Baca dengan tanda ?.',
        isi: 'Hasilnya `undefined` kalau ada yang kosong di tengah jalan.'
      },
      {
        judul: 'Beri nilai bawaan dengan ??',
        isi: 'Nol dan teks kosong tetap dihormati.'
      },
      {
        judul: 'Buat fungsi penolak dengan function',
        isi: 'Hasil `never` harus ditulis jelas supaya penyempitannya bekerja.'
      },
      {
        judul: 'Curigai setiap tanda !',
        isi: 'Tanyakan: apa yang menjaminnya?'
      }
    ],
    cek: [
      'Tidak ada `!` yang tidak bisa kujelaskan alasannya',
      'Nilai bawaan memakai `??`, bukan `||`',
      'Pencarian selalu diikuti pemeriksaan',
      'Galat "possibly undefined" kujawab dengan pemeriksaan, bukan dibungkam'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa pemeriksaannya sudah ada, tetapi tetap ditolak',

  konsep: `
**Dua macam kosong**

| | Artinya | Contoh |
|---|---|---|
| \`undefined\` | belum diisi, atau tidak ditemukan | properti yang tidak ditulis, \`find\` |
| \`null\` | sengaja dikosongkan | kolom basis data, \`getElementById\` |

Pilih satu untuk kodemu sendiri, dan tangani keduanya di batas dengan \`== null\`, satu-satunya tempat \`==\` lebih berguna daripada \`===\`.

**Yang bisa menyempitkan**

- \`if (x)\`, \`if (x === undefined)\`, \`if (x == null)\`
- \`typeof x === "string"\`
- \`x instanceof Date\`
- \`"telepon" in x\`
- \`Array.isArray(x)\`
- \`return\`, \`throw\`, \`continue\`, dan memanggil fungsi yang hasilnya \`never\`

**Penyempitan bisa hilang**

Kalau variabelnya \`let\` dan dipakai di dalam fungsi yang dijalankan nanti, TypeScript tidak berani menjamin isinya masih sama. Simpan ke \`const\` dulu.

**Array dan indeks**

\`daftar[99]\` bertipe \`Orang\`, padahal isinya \`undefined\`. TypeScript membiarkannya supaya kode biasa tidak ramai. Nyalakan \`noUncheckedIndexedAccess\` kalau ingin diingatkan, atau pakai \`daftar.at(99)\`, yang memang bertipe \`Orang | undefined\`.
`,

  logicSyntax: [
    {
      bahasa: 'ts',
      kode: `interface Orang { id: number; nama: string; telepon?: string }
const daftar: Orang[] = [{ id: 1, nama: "Budi" }];

const ani = daftar.find((o) => o.id === 9);
console.log(ani.nama);
console.log(daftar[0].telepon.length);

const gagal = (pesan: string): never => { throw new Error(pesan); };
if (!ani) gagal("tidak ada");
console.log(ani.nama);

/* main.ts:5:13 - error TS18048: 'ani' is possibly 'undefined'.
main.ts:6:13 - error TS2532: Object is possibly 'undefined'.
main.ts:10:13 - error TS18048: 'ani' is possibly 'undefined'. */`,
      penjelasan: `
Dua pesan pertama mudah: hasil pencarian belum diperiksa, dan teleponnya boleh tidak diisi.

**Yang ketiga mengejutkan.** \`ani\` sudah diperiksa, dan \`gagal\` pasti melempar galat. Tetapi \`gagal\` dibuat dengan **fungsi panah**, dan untuk urusan "tidak pernah kembali", TypeScript hanya percaya pada fungsi yang tipenya ditulis lengkap. Ganti dengan \`function gagal(pesan: string): never { ... }\`, dan pesannya hilang.

**Bagian 1**: setelah \`return\`, \`o\` pasti ada.

**Bagian 2**: \`?.\` berhenti di tempat yang kosong. \`??\` memberi gantinya.

**Bagian 3**: nol dan teks kosong adalah isian yang sah. \`||\` menganggapnya kosong.

**Bagian 4**: tipenya menyempit di setiap cabang, tanpa mengubah nilainya.

**Bagian 5**: \`gagal\` memakai \`function\`, jadi baris setelahnya bebas dari \`!\`.
`
    }
  ],

  kode: {
    ts: `interface Anggota {
  id: number;
  nama: string;
  telepon?: string; // boleh tidak ditulis
  atasan: number | null; // null: memang tidak punya atasan
}

const daftar: Anggota[] = [
  { id: 1, nama: "Sari", telepon: "0812", atasan: null },
  { id: 2, nama: "Budi", atasan: 1 },
  { id: 3, nama: "Dewi", telepon: "", atasan: 2 },
];

function cari(id: number): Anggota | undefined {
  return daftar.find((a) => a.id === id);
}

function sapa(id: number): string {
  const a = cari(id);
  if (!a) return "tidak ada anggota nomor " + id;
  return "halo, " + a.nama; // di sini a pasti Anggota
}

function namaAtasan(id: number): string {
  const nomor = cari(id)?.atasan;
  if (nomor == null) return "(tidak ada)";
  return cari(nomor)?.nama ?? "(sudah keluar)";
}

function ringkas(x: string | number | Date | null): string {
  if (x === null) return "kosong";
  if (typeof x === "string") return x.toUpperCase();
  if (x instanceof Date) return "tahun " + x.getUTCFullYear();
  return x.toFixed(1); // tinggal number
}

function gagal(pesan: string): never {
  throw new Error(pesan);
}

function harusAda(id: number): Anggota {
  const a = cari(id);
  if (!a) gagal("anggota " + id + " tidak ditemukan");
  return a; // tanpa tanda seru
}

console.log("1) Periksa di awal, lalu bebas");
console.log("  ", sapa(1), "|", sapa(9));

console.log("\\n2) ?. berhenti, ?? mengganti");
for (const a of daftar) console.log("  ", a.nama, "->", namaAtasan(a.id));

console.log("\\n3) ?? menghormati nol dan teks kosong");
for (const t of [daftar[1].telepon, daftar[2].telepon]) {
  console.log("  ", JSON.stringify(t), "| ||:", t || "belum diisi", "| ??:", t ?? "belum diisi");
}

console.log("\\n4) Tipe menyempit di setiap cabang");
for (const x of ["halo", 3.14159, new Date("2026-12-29"), null]) console.log("  ", ringkas(x));

console.log("\\n5) Fungsi yang tidak pernah kembali");
console.log("  ", harusAda(2).nama);
try {
  harusAda(9);
} catch (e) {
  console.log("   galat:", (e as Error).message);
}`
  },

  output: `1) Periksa di awal, lalu bebas
   halo, Sari | tidak ada anggota nomor 9

2) ?. berhenti, ?? mengganti
   Sari -> (tidak ada)
   Budi -> Sari
   Dewi -> Budi

3) ?? menghormati nol dan teks kosong
   undefined | ||: belum diisi | ??: belum diisi
   "" | ||: belum diisi | ??: 

4) Tipe menyempit di setiap cabang
   HALO
   3.1
   tahun 2026
   kosong

5) Fungsi yang tidak pernah kembali
   Budi
   galat: anggota 9 tidak ditemukan`,

  proyek: [
    {
      nama: 'Dua puluh empat tanda seru, delapan di antaranya karena satu baris (SiPanitia)',
      isi: `SiPanitia, aplikasi kepanitiaan dari proyek kelompok Sistem Informasi, memang ditulis dengan TypeScript. Di lapisan datanya ada 24 tanda \`!\`, termasuk di fungsi masuk:

- \`if (!u || ...) { ...; gagal('Email atau kata sandi salah.'); }\`
- \`if (u!.status_akun !== 'aktif') ...\`

Aneh, karena \`u\` jelas sudah diperiksa satu baris sebelumnya. Penyebabnya ada di tempat lain: \`const gagal = (m: string): never => { ... }\`. Itu fungsi panah, jadi TypeScript tidak menganggap programnya berhenti di sana.

Aku mencoba di salinannya. Setelah \`gagal\` ditulis ulang menjadi \`function gagal(m: string): never\`, **delapan** tanda seru bisa dihapus dan pemeriksaannya tetap bersih. Sebelumnya, tidak satu pun bisa dihapus.

Dari enam belas sisanya, lima belas berbentuk \`find(...)!\`. Yang itu benar-benar janji tanpa bukti: kalau datanya sudah dihapus, programnya roboh dengan pesan yang tidak menyebut data apa. Lebih baik satu fungsi \`harusAda\` seperti di contoh. Yang terakhir punya sebab yang lebih menarik, dan dibahas di halaman Union.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menambah `!` supaya pesannya hilang',
      kenapa: 'Tidak ada yang diperiksa, dan robohnya pindah ke saat berjalan.',
      benar: 'Periksa dengan `if`, atau pakai satu fungsi yang melempar galat yang jelas.'
    },
    {
      salah: 'Memakai `||` untuk nilai bawaan',
      kenapa: 'Nol, teks kosong, dan `false` ikut diganti.',
      benar: 'Pakai `??`.'
    },
    {
      salah: 'Memeriksa angka dengan `if (jumlah)`',
      kenapa: 'Nol dianggap tidak ada.',
      benar: 'Bandingkan dengan `undefined` atau `null`.'
    },
    {
      salah: 'Membuat fungsi penolak dengan fungsi panah',
      kenapa: 'Penyempitannya tidak bekerja.',
      benar: 'Tulis dengan `function` dan hasil `never`.'
    }
  ],

  analogi: 'Kotak kado. Kamu tidak bisa langsung memakai isinya; kotaknya harus dibuka dulu, dan mungkin saja kosong. Tanda `!` sama dengan berkata "pasti ada isinya" sambil memakai kado yang belum dibuka.',

  latihan: [
    'Tulis `inisial(nama?: string)` yang mengembalikan "?" kalau namanya tidak ada atau hanya berisi spasi, dan "BS" untuk "budi santoso".',
    'Kenapa `const pertama = daftar[0]; console.log(pertama.nama)` lolos walaupun `daftar` kosong? Tunjukkan dua cara supaya tertangkap.',
    'Tulis `pastikan<T>(nilai: T | null | undefined, pesan: string): T`, lalu pakai untuk mengganti `find(...)!`.',
    'Program ini ditolak: `let nama: string | null = "Budi"; if (nama) setTimeout(() => console.log(nama.length));` disusul `nama = null`. Jelaskan, lalu perbaiki.'
  ],

  kunci: [
    {
      petunjuk: 'Rapikan dulu dengan `trim`, lalu pecah dengan pola `/\\s+/`. Teks kosong yang dipecah tetap menghasilkan satu isi.',
      bahasa: 'ts',
      kode: `function inisial(nama?: string): string {
  const rapi = nama?.trim();
  if (!rapi) return "?";
  return rapi
    .split(/\\s+/)
    .map((kata) => kata.charAt(0).toUpperCase())
    .join("");
}

for (const n of ["budi santoso", "  ani  ", "   ", "", undefined]) {
  console.log(JSON.stringify(n) ?? "undefined", "->", inisial(n));
}`,
      keluaran: `"budi santoso" -> BS
"  ani  " -> A
"   " -> ?
"" -> ?
undefined -> ?`,
      catatan: `**\`!rapi\` tepat di sini.** \`undefined\` dan teks kosong memang ditangani sama, jadi tidak perlu dibedakan. Setelah baris itu, \`rapi\` pasti \`string\`.

**\`charAt(0)\` lebih aman daripada \`[0]\`.** Untuk teks kosong, \`charAt\` memberi teks kosong, sedangkan \`[0]\` memberi \`undefined\` walaupun tipenya tertulis \`string\`.`
    },
    {
      petunjuk: 'Lihat tipe `daftar[0]` di editor. Lalu cari cara lain mengambil isi pertama yang tipenya jujur.',
      bahasa: 'ts',
      kode: `interface Orang { nama: string }
const daftar: Orang[] = [];

const pertama = daftar[0]; // tipenya Orang, isinya undefined
console.log("isi sebenarnya:", pertama);
try {
  console.log(pertama.nama);
} catch (e) {
  console.log("roboh:", (e as Error).message);
}

const jujur = daftar.at(0); // tipenya Orang | undefined
console.log("dengan at(0):", jujur?.nama ?? "daftarnya kosong");`,
      keluaran: `isi sebenarnya: undefined
roboh: Cannot read properties of undefined (reading 'nama')
dengan at(0): daftarnya kosong`,
      catatan: `**TypeScript sengaja tidak memeriksa indeks.** Kalau setiap \`a[i]\` di dalam perulangan harus diperiksa, kode biasa menjadi penuh \`if\`.

**Cara pertama:** pakai \`at(0)\` atau \`find\`, yang tipenya memang mengaku mungkin kosong.

**Cara kedua:** nyalakan \`"noUncheckedIndexedAccess": true\` di \`tsconfig.json\`. Semua akses indeks menjadi \`T | undefined\`. Aku mencobanya pada SiPanitia: hanya tiga tempat yang perlu diperbaiki.`
    },
    {
      petunjuk: 'Fungsinya mengembalikan `T`. Tulis penolakannya di dalam, supaya pemanggilnya tidak perlu memeriksa lagi.',
      bahasa: 'ts',
      kode: `function pastikan<T>(nilai: T | null | undefined, pesan: string): T {
  if (nilai === null || nilai === undefined) throw new Error(pesan);
  return nilai;
}

const divisi = [
  { id: 1, nama: "Acara", kuota: 0 },
  { id: 2, nama: "Humas", kuota: 5 },
];
const ambil = (id: number) =>
  pastikan(divisi.find((d) => d.id === id), \`divisi \${id} tidak ditemukan\`);

console.log(ambil(1).nama, "kuota", pastikan(ambil(1).kuota, "kuota kosong"));
try {
  ambil(7);
} catch (e) {
  console.log("galat:", (e as Error).message);
}`,
      keluaran: `Acara kuota 0
galat: divisi 7 tidak ditemukan`,
      catatan: `**Bandingkan pesannya.** Dengan \`find(...)!\`, yang muncul adalah "Cannot read properties of undefined (reading 'nama')". Di sini langsung ketahuan divisi mana yang hilang.

**Kuota nol tetap lolos,** karena yang ditolak hanya \`null\` dan \`undefined\`. Kalau ditulis \`if (!nilai)\`, divisi Acara ikut ditolak.

**\`T\` diisi sendiri** dari jenis yang dicari. Halaman Generik membahasnya.`
    },
    {
      petunjuk: 'Kapan isi fungsi di dalam `setTimeout` dijalankan, sebelum atau sesudah `nama = null`?',
      jawab: '**Pesannya:**',
      bahasa: 'teks',
      kode: `main.ts:2:40 - error TS18047: 'nama' is possibly 'null'.`,
      catatan: `**TypeScript benar.** Fungsi di dalam \`setTimeout\` baru berjalan setelah \`nama = null\`, jadi pemeriksaan di \`if\` sudah kedaluwarsa. Kalau dipaksa dengan \`!\`, programnya roboh.

**Perbaikannya:** simpan ke \`const\` yang tidak bisa berubah.

- \`const tetap = nama;\`
- \`if (tetap) setTimeout(() => console.log(tetap.length));\`

**Untuk variabel yang tidak pernah diubah lagi,** TypeScript cukup pintar untuk menerimanya. Pesan ini muncul karena ada \`nama = null\` sesudahnya.`
    }
  ]
});

TOPICS.push({
  id: 'ts-union',

  judul: 'Union, Literal & Kemungkinan yang Habis',

  kategori: 'typescript',

  tag: ['typescript', 'union', 'literal', 'discriminated union', 'switch', 'never', 'exhaustive'],

  ringkas: 'Union menyebutkan semua kemungkinan satu per satu. Kalau suatu hari kemungkinannya bertambah, kompilator menunjukkan setiap tempat yang belum menanganinya.',

  fungsi: `**Membuat keadaan yang mustahil tidak bisa ditulis.**

Terpakai di:

- **Status** — menunggu, diterima, ditolak
- **Keadaan layar** — memuat, berhasil, gagal
- **Aksi pengguna** — tambah, hapus, ubah
- **Pesan dari server** — jenis pesan menentukan isinya`,

  feynman: {
    inti: `Lampu lalu lintas hanya punya tiga keadaan: merah, kuning, hijau. Tidak ada "merah dan hijau bersamaan", dan tidak ada "ungu".

Kalau kamu menyimpannya sebagai tiga saklar terpisah, ada delapan kombinasi, dan lima di antaranya tidak masuk akal. Suatu hari salah satunya pasti muncul.

Union menyimpannya sebagai **satu pilihan dari tiga**. Yang mustahil tidak punya tempat.

Lebih bagus lagi, setiap pilihan boleh membawa barangnya sendiri. "Diterima" membawa nama divisi. "Ditolak" membawa alasan. Kamu tidak bisa mengambil nama divisi sebelum memastikan statusnya memang diterima.`,
    istilah: [
      {
        awam: 'salah satu dari beberapa kemungkinan',
        teknis: 'union (`A | B`)'
      },
      {
        awam: 'nilai yang persis satu teks atau angka',
        teknis: 'tipe literal'
      },
      {
        awam: 'penanda yang memberi tahu jenisnya',
        teknis: 'diskriminan'
      },
      {
        awam: 'union dengan penanda',
        teknis: 'discriminated union'
      },
      {
        awam: '"semua kemungkinan sudah ditangani"',
        teknis: 'pemeriksaan habis (exhaustive)'
      },
      {
        awam: 'tidak ada kemungkinan yang tersisa',
        teknis: '`never`'
      }
    ],
    uji: [
      'Kenapa `status` ditambah `divisi: string | null` lebih rawan daripada discriminated union?',
      'Apa yang terjadi saat anggota union bertambah dan ada `switch` yang belum menanganinya?',
      'Kenapa salah ketik di dalam `includes` bisa lolos?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang status yang tidak mungkin saling bertentangan, dan membuat kompilator menagih cabang yang terlupa.',
    alat: [
      'Halaman Coba kode, atau `npx tsc --noEmit`',
      'Kertas, untuk mendaftar semua kemungkinan lebih dulu'
    ],
    langkah: [
      {
        judul: 'Daftar semua keadaan',
        isi: 'Tulis di kertas, termasuk yang jarang terjadi.'
      },
      {
        judul: 'Beri penanda yang sama',
        isi: 'Satu properti, misalnya `status`, dengan teks yang berbeda di setiap bentuk.'
      },
      {
        judul: 'Taruh data di tempatnya',
        isi: '`alasan` hanya ada di bentuk yang ditolak.'
      },
      {
        judul: 'Tangani dengan switch',
        isi: 'Tipenya menyempit di setiap `case`.'
      },
      {
        judul: 'Tutup dengan never',
        isi: 'Cabang `default` yang menyerahkan sisanya ke variabel bertipe `never`.'
      }
    ],
    cek: [
      'Tidak ada properti yang "hanya berisi kalau statusnya anu"',
      'Setiap `switch` atas union punya penutup `never`',
      'Daftar nilai yang dibolehkan punya tipe, bukan array teks biasa',
      'Menambah satu status memunculkan galat di semua tempat yang perlu diubah'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — status baru yang belum ditangani',

  konsep: `
**Dua cara menyimpan status**

| Terpisah | Sebagai union |
|---|---|
| status dan divisi, dua properti lepas | tiga bentuk dengan penanda |
| "diterima tanpa divisi" bisa ditulis | tidak bisa ditulis |
| setiap pemakaian memeriksa \`null\` | cukup memeriksa penandanya |

**enum atau union teks?**

Pakai union teks: \`"rendah" | "sedang" | "tinggi"\`. \`enum\` menghasilkan kode tambahan saat berjalan, isinya berupa angka kalau tidak diatur, dan tidak bisa dijalankan langsung oleh Node.js yang hanya menghapus tipe.

**Penutup never**

\`never\` adalah tipe tanpa isi. Tidak ada nilai yang boleh dimasukkan ke sana. Jadi \`const sisa: never = s\` hanya lolos kalau semua kemungkinan sudah ditangani di atasnya.

**Satu lubang yang perlu diingat**

\`["Diterima", "Bersedia"].includes(status)\` tidak memeriksa ejaan, karena array itu bertipe \`string[]\`. Beri tipe pada daftarnya: \`const akhir: Status[] = [...]\`.
`,

  logicSyntax: [
    {
      bahasa: 'ts',
      kode: `type Status =
  | { jenis: "menunggu" }
  | { jenis: "diterima"; divisi: string }
  | { jenis: "ditolak"; alasan: string }
  | { jenis: "mundur" };

function pesan(s: Status): string {
  switch (s.jenis) {
    case "menunggu": return "sabar ya";
    case "diterima": return "masuk " + s.divisi;
    case "ditolak": return s.divisi;
    default: {
      const sisa: never = s;
      return sisa;
    }
  }
}
const aneh: Status = { jenis: "ditolak", divisi: "Acara" };

/* main.ts:11:30 - error TS2339: Property 'divisi' does not exist on type '{ jenis: "ditolak"; alasan: string; }'.
main.ts:13:13 - error TS2322: Type '{ jenis: "mundur"; }' is not assignable to type 'never'.
main.ts:18:42 - error TS2353: Object literal may only specify known properties, and 'divisi' does not exist in type '{ jenis: "ditolak"; alasan: string; }'. */`,
      penjelasan: `
**Pesan pertama**: yang ditolak tidak punya \`divisi\`. Mengambilnya hanya boleh di cabang "diterima".

**Pesan kedua** adalah yang paling berharga. Seseorang menambah status "mundur", lalu lupa menanganinya. Karena masih ada sisa, \`s\` bukan \`never\`, dan kompilator menyebut persis apa yang tertinggal.

**Pesan ketiga**: "ditolak, tetapi punya divisi" tidak bisa dibuat.

**Bagian 1**: setiap bentuk membawa data yang memang dimilikinya.

**Bagian 2**: tiga saklar menghasilkan delapan kombinasi. Union hanya tiga.

**Bagian 3**: \`Hari\` dan daftarnya berasal dari satu sumber. \`as const\` membuat isinya tetap, lalu tipenya diambil dari sana.

**Bagian 4**: \`apakahHari\` memeriksa teks dari luar. Setelah lolos, tipenya menyempit menjadi \`Hari\`.
`
    }
  ],

  kode: {
    ts: `type Pendaftaran =
  | { status: "menunggu" }
  | { status: "dijadwalkan"; waktu: string }
  | { status: "diterima"; divisi: string }
  | { status: "ditolak"; alasan: string };

function sisa(x: never): never {
  throw new Error("belum ditangani: " + JSON.stringify(x));
}

function jelaskan(p: Pendaftaran): string {
  switch (p.status) {
    case "menunggu":
      return "sedang diperiksa panitia";
    case "dijadwalkan":
      return "wawancara pukul " + p.waktu;
    case "diterima":
      return "selamat datang di divisi " + p.divisi;
    case "ditolak":
      return "belum diterima: " + p.alasan;
    default:
      return sisa(p);
  }
}

console.log("1) Setiap status membawa datanya sendiri");
const semua: Pendaftaran[] = [
  { status: "menunggu" },
  { status: "dijadwalkan", waktu: "09.30" },
  { status: "diterima", divisi: "Acara" },
  { status: "ditolak", alasan: "kuota penuh" },
];
for (const p of semua) console.log("  ", p.status.padEnd(12), jelaskan(p));

console.log("\\n2) Tiga saklar, delapan kombinasi");
let masukAkal = 0;
for (const memuat of [true, false])
  for (const galat of [true, false])
    for (const adaData of [true, false])
      if (Number(memuat) + Number(galat) + Number(adaData) === 1) masukAkal++;
console.log("   yang masuk akal hanya", masukAkal, "dari 8");

console.log("\\n3) Tipe dan daftar dari satu sumber");
const HARI = ["senin", "selasa", "rabu", "kamis", "jumat"] as const;
type Hari = (typeof HARI)[number]; // "senin" | "selasa" | ...
const kuliah: Record<Hari, number> = { senin: 3, selasa: 2, rabu: 4, kamis: 0, jumat: 1 };
console.log("   total:", HARI.reduce((n, h) => n + kuliah[h], 0), "kelas");

console.log("\\n4) Teks dari luar diperiksa dulu");
function apakahHari(x: string): x is Hari {
  return (HARI as readonly string[]).includes(x);
}
for (const x of ["rabu", "minggu"]) {
  if (apakahHari(x)) console.log("  ", x, "ada", kuliah[x], "kelas");
  else console.log("  ", x, "bukan hari kuliah");
}`
  },

  output: `1) Setiap status membawa datanya sendiri
   menunggu     sedang diperiksa panitia
   dijadwalkan  wawancara pukul 09.30
   diterima     selamat datang di divisi Acara
   ditolak      belum diterima: kuota penuh

2) Tiga saklar, delapan kombinasi
   yang masuk akal hanya 3 dari 8

3) Tipe dan daftar dari satu sumber
   total: 10 kelas

4) Teks dari luar diperiksa dulu
   rabu ada 4 kelas
   minggu bukan hari kuliah`,

  proyek: [
    {
      nama: 'Diterima, tetapi divisinya boleh kosong (SiPanitia)',
      isi: `Di SiPanitia, satu pendaftaran disimpan dengan dua properti yang saling bergantung:

- \`status: StatusDaftar\`, dengan enam pilihan
- \`id_divisi_diterima: number | null\`

Pendaftar berstatus "Diterima" **pasti** punya divisi. Tetapi tipenya tidak mengatakan itu, jadi saat pengumuman kodenya terpaksa berjanji sendiri: \`p.id_divisi_diterima!\`. Itulah satu dari enam belas tanda seru yang tersisa di halaman sebelumnya.

Dengan discriminated union, janji itu tidak perlu. Divisinya baru ada setelah statusnya diperiksa.

Ada satu lubang lagi yang kutemukan saat mencoba di salinannya. Aku sengaja mengetik "Wakil Ketau" di dalam \`[...].includes(a.jabatan)\`. **Tidak ada satu pesan pun**, padahal tipenya sudah menyebut semua jabatan. Salah ketik yang sama di \`===\` langsung ditolak. Bedanya, array yang ditulis di tempat dianggap kumpulan teks biasa.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyimpan status sebagai `string`',
      kenapa: 'Salah ketik tidak tertangkap, dan daftarnya tidak pernah jelas.',
      benar: 'Tulis semua kemungkinannya sebagai union.'
    },
    {
      salah: 'Menambah properti yang "hanya berisi kalau statusnya anu"',
      kenapa: 'Kombinasi yang mustahil bisa tersimpan.',
      benar: 'Pindahkan propertinya ke bentuk yang memilikinya.'
    },
    {
      salah: 'Mengisi `default` dengan nilai bawaan',
      kenapa: 'Status baru diam-diam jatuh ke sana.',
      benar: 'Tutup dengan `never`.'
    },
    {
      salah: 'Memeriksa dengan `[...].includes(status)` tanpa tipe',
      kenapa: 'Ejaan yang salah lolos.',
      benar: 'Beri tipe pada daftarnya.'
    }
  ],

  analogi: 'Tiket bioskop. Setiap tiket mencetak jenisnya: reguler, atau sofa berdua. Hanya tiket sofa yang mencantumkan nomor sofa. Petugas melihat jenisnya dulu, baru tahu informasi apa yang harus dicari di tiket itu.',

  latihan: [
    'Buat `type Bentuk` untuk lingkaran, persegi, dan segitiga, lalu tulis `luas(b)`. Setelah itu tambahkan persegi panjang dan lihat apa yang ditagih kompilator.',
    'Tulis keadaan layar untuk halaman yang mengambil data: belum mulai, memuat, berhasil, gagal. Pastikan "gagal" selalu punya pesan dan "berhasil" selalu punya data.',
    'Salah ketik di dalam `includes` lolos pemeriksaan. Buktikan, lalu tulis cara yang menolaknya.',
    'Aplikasi parkir punya aksi masuk, keluar, dan kosongkan. Tulis `ubah(keadaan, aksi)` yang mengembalikan keadaan baru tanpa mengubah yang lama.'
  ],

  kunci: [
    {
      petunjuk: 'Satu penanda dengan nama yang sama di semua bentuk. Rumus segitiga cukup alas dan tinggi.',
      bahasa: 'ts',
      kode: `type Bentuk =
  | { jenis: "lingkaran"; jari: number }
  | { jenis: "persegi"; sisi: number }
  | { jenis: "segitiga"; alas: number; tinggi: number }
  | { jenis: "persegiPanjang"; panjang: number; lebar: number };

function luas(b: Bentuk): number {
  switch (b.jenis) {
    case "lingkaran":
      return Math.PI * b.jari ** 2;
    case "persegi":
      return b.sisi ** 2;
    case "segitiga":
      return (b.alas * b.tinggi) / 2;
    case "persegiPanjang":
      return b.panjang * b.lebar;
  }
}

const semua: Bentuk[] = [
  { jenis: "lingkaran", jari: 7 },
  { jenis: "persegi", sisi: 5 },
  { jenis: "segitiga", alas: 6, tinggi: 4 },
  { jenis: "persegiPanjang", panjang: 8, lebar: 3 },
];
for (const b of semua) console.log(b.jenis.padEnd(15), luas(b).toFixed(2));`,
      keluaran: `lingkaran       153.94
persegi         25.00
segitiga        12.00
persegiPanjang  24.00`,
      catatan: `**Tanpa cabang terakhir, muncul TS2366:** "Function lacks ending return statement and return type does not include 'undefined'". Kompilator tahu ada jalan yang tidak mengembalikan apa-apa.

**Jadi di sini \`never\` tidak wajib,** asalkan hasil fungsinya **ditulis** (\`: number\`). Kalau hasilnya dibiarkan ditebak, tipenya diam-diam menjadi \`number | undefined\`, dan pesannya muncul di tempat lain.

**Untuk fungsi yang tidak mengembalikan nilai,** pakai penutup \`never\`. Tidak ada \`return\` yang bisa ditagih di sana.`
    },
    {
      petunjuk: 'Empat bentuk, satu penanda. Isi datanya boleh dibuat umum dengan `<T>`, atau cukup `string[]`.',
      bahasa: 'ts',
      kode: `type Layar<T> =
  | { tahap: "awal" }
  | { tahap: "memuat" }
  | { tahap: "berhasil"; data: T }
  | { tahap: "gagal"; pesan: string };

function gambar(l: Layar<string[]>): string {
  if (l.tahap === "awal") return "Ketik kata kunci untuk mulai.";
  if (l.tahap === "memuat") return "Memuat...";
  if (l.tahap === "gagal") return "Gagal: " + l.pesan;
  return l.data.length === 0 ? "Tidak ada hasil." : l.data.join(", ");
}

const urutan: Layar<string[]>[] = [
  { tahap: "awal" },
  { tahap: "memuat" },
  { tahap: "berhasil", data: ["kopi", "teh"] },
  { tahap: "berhasil", data: [] },
  { tahap: "gagal", pesan: "tidak ada internet" },
];
urutan.forEach((l) => console.log(l.tahap.padEnd(9), "|", gambar(l)));`,
      keluaran: `awal      | Ketik kata kunci untuk mulai.
memuat    | Memuat...
berhasil  | kopi, teh
berhasil  | Tidak ada hasil.
gagal     | Gagal: tidak ada internet`,
      catatan: `**Bandingkan dengan tiga saklar** \`sedangMemuat\`, \`galat\`, dan \`data\`. Di sana kamu harus ingat mematikan \`sedangMemuat\` saat gagal. Kalau lupa, layarnya berputar selamanya sambil menampilkan pesan galat.

**"Berhasil tetapi kosong" tetap perlu ditangani.** Tipe tidak akan mengingatkanmu soal itu, karena array kosong adalah data yang sah.`
    },
    {
      petunjuk: 'Beri tipe pada daftarnya, bukan pada hasil pemeriksaannya.',
      bahasa: 'ts',
      kode: `type Jabatan = "Ketua" | "Wakil Ketua" | "Sekretaris" | "Anggota";
const jabatan = "Wakil Ketua" as Jabatan;

// Lolos pemeriksaan, hasilnya salah: arraynya dianggap string[]
console.log("salah ketik :", ["Ketua", "Wakil Ketau"].includes(jabatan));

const inti: readonly Jabatan[] = ["Ketua", "Wakil Ketua"];
console.log("daftar tepat:", inti.includes(jabatan));

// @ts-expect-error salah ketik sekarang ditolak
const keliru: readonly Jabatan[] = ["Ketua", "Wakil Ketau"];
console.log("isi keliru  :", keliru.length);`,
      keluaran: `salah ketik : false
daftar tepat: true
isi keliru  : 2`,
      catatan: `**Akibatnya nyata:** wakil ketua kehilangan aksesnya, tanpa satu pesan pun.

**Cara lain:** tulis \`jabatan === "Ketua" || jabatan === "Wakil Ketua"\`. Pada \`===\`, kedua sisinya dibandingkan, jadi salah ketik langsung ditolak.

**Taruh daftarnya di satu tempat.** Kalau \`inti\` dipakai di lima halaman, menambah satu jabatan cukup sekali.`
    },
    {
      petunjuk: 'Aksi juga union: "masuk" dan "keluar" membawa nomor plat, "kosongkan" tidak. Kembalikan array baru, jangan `push`.',
      bahasa: 'ts',
      kode: `interface Keadaan {
  readonly kapasitas: number;
  readonly parkir: readonly string[];
}
type Aksi =
  | { jenis: "masuk"; plat: string }
  | { jenis: "keluar"; plat: string }
  | { jenis: "kosongkan" };

function ubah(k: Keadaan, a: Aksi): Keadaan {
  switch (a.jenis) {
    case "masuk":
      if (k.parkir.length >= k.kapasitas || k.parkir.includes(a.plat)) return k;
      return { ...k, parkir: [...k.parkir, a.plat] };
    case "keluar":
      return { ...k, parkir: k.parkir.filter((p) => p !== a.plat) };
    case "kosongkan":
      return { ...k, parkir: [] };
  }
}

const awal: Keadaan = { kapasitas: 2, parkir: [] };
const aksi: Aksi[] = [
  { jenis: "masuk", plat: "A 1" },
  { jenis: "masuk", plat: "A 1" },
  { jenis: "masuk", plat: "B 2" },
  { jenis: "masuk", plat: "C 3" },
  { jenis: "keluar", plat: "A 1" },
  { jenis: "kosongkan" },
];
let kini = awal;
for (const a of aksi) {
  kini = ubah(kini, a);
  console.log(a.jenis.padEnd(9), "plat" in a ? a.plat : "   ", "->", kini.parkir);
}
console.log("awal tetap:", awal.parkir);`,
      keluaran: `masuk     A 1 -> [ 'A 1' ]
masuk     A 1 -> [ 'A 1' ]
masuk     B 2 -> [ 'A 1', 'B 2' ]
masuk     C 3 -> [ 'A 1', 'B 2' ]
keluar    A 1 -> [ 'B 2' ]
kosongkan     -> []
awal tetap: []`,
      catatan: `**Pola ini bernama reducer,** dan dipakai persis begini oleh \`useReducer\` di React.

**Karena keadaan lama tidak diubah,** tombol "urungkan" menjadi mudah: simpan saja keadaan-keadaan sebelumnya.

**\`"plat" in a\`** menyempitkan \`a\` ke bentuk yang memang punya plat.`
    }
  ]
});

TOPICS.push({
  id: 'ts-generik',

  judul: 'Generik & keyof',

  kategori: 'typescript',

  tag: ['typescript', 'generik', 'keyof', 'extends', 'constraint', 'fungsi umum', 'indexed access'],

  ringkas: 'Generik membuat satu fungsi bekerja untuk banyak tipe tanpa kehilangan keterangannya. Dengan keyof, nama kolom pun ikut diperiksa.',

  fungsi: `**Menulis satu fungsi untuk banyak jenis data, tanpa jatuh ke \`any\`.**

Terpakai di:

- **Fungsi pembantu** — kelompokkan, urutkan, ambil yang terbesar
- **Pembungkus** — \`Promise<T>\`, \`Array<T>\`, \`Map<K, V>\`
- **Pengambilan data** — \`ambil<Mahasiswa>(...)\`
- **Komponen antarmuka** — tabel yang menerima baris apa pun`,

  feynman: {
    inti: `Kotak bekal. Kotaknya sama, isinya bisa nasi atau buah. Kalau kamu menempelkan catatan "kotak ini berisi **nasi**" saat menutupnya, siapa pun yang membukanya tahu ia akan menemukan nasi.

\`any\` adalah kotak tanpa catatan: boleh diisi apa saja, dan yang membuka harus menebak.

Generik adalah kotak **dengan catatan yang diisi belakangan**. Pembuat kotaknya menulis "berisi T". Saat dipakai, T langsung terisi sendiri dari apa yang kamu masukkan.`,
    istilah: [
      {
        awam: '"diisi belakangan"',
        teknis: 'parameter tipe (`<T>`)'
      },
      {
        awam: 'terisi sendiri dari masukannya',
        teknis: 'inferensi argumen tipe'
      },
      {
        awam: '"boleh apa saja, asal punya ini"',
        teknis: 'constraint (`T extends ...`)'
      },
      {
        awam: 'nama-nama kolom sebuah tipe',
        teknis: '`keyof T`'
      },
      {
        awam: 'jenis isi satu kolom',
        teknis: 'indexed access (`T[K]`)'
      }
    ],
    uji: [
      'Apa yang hilang kalau `T` diganti `any`?',
      'Kenapa `ambil(baris, "nama")` bisa tahu hasilnya `string`?',
      'Kapan generik justru tidak diperlukan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis fungsi umum yang tipenya mengikuti masukan, dan membatasi apa yang boleh dimasukkan.',
    alat: ['Halaman Coba kode', 'Editor: arahkan kursor ke nama fungsi untuk melihat T diisi apa'],
    langkah: [
      {
        judul: 'Tulis dulu untuk satu tipe',
        isi: 'Pastikan benar sebelum dibuat umum.'
      },
      {
        judul: 'Ganti tipenya dengan T',
        isi: 'Hanya kalau masukan dan hasilnya memang berhubungan.'
      },
      {
        judul: 'Batasi seperlunya',
        isi: '`T extends { harga: number }` kalau fungsinya membaca `harga`.'
      },
      {
        judul: 'Pakai keyof untuk nama kolom',
        isi: 'Salah ketik langsung ditolak.'
      },
      {
        judul: 'Biarkan T terisi sendiri',
        isi: 'Kalau harus ditulis `<Mahasiswa>`, periksa lagi rancangannya.'
      }
    ],
    cek: [
      'Setiap parameter tipe muncul paling sedikit dua kali',
      'Tidak ada `any` di fungsi umum',
      'Nama kolom yang salah ketik ditolak',
      'Aku bisa membaca `<T, K extends keyof T>` keras-keras'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kolom yang tidak ada, dan barang tanpa harga',

  konsep: `
**Generik menghubungkan masukan dengan hasil**

| Tanda tangan | Yang diketahui tentang hasilnya |
|---|---|
| \`pertama(a: any[]): any\` | tidak ada |
| \`pertama(a: unknown[]): unknown\` | harus diperiksa dulu |
| \`pertama<T>(a: T[]): T\` | sama dengan isi masukannya |

**Aturan sederhana**

Parameter tipe yang hanya muncul **sekali** biasanya tidak berguna. \`function cetak<T>(x: T): void\` sama saja dengan \`function cetak(x: unknown): void\`.

**Constraint**

Di dalam fungsi, \`T\` bisa apa saja, jadi hampir tidak ada yang boleh dilakukan dengannya. \`T extends { harga: number }\` memberi izin membaca \`harga\`, dan sekaligus menolak pemanggil yang tidak punya.

**Nilai bawaan**

\`type Halaman<T = string>\` berarti kalau tidak disebutkan, isinya \`string\`.

**Yang tidak bisa dilakukan**

\`T\` hilang saat program berjalan. Menulis \`new T()\` atau \`typeof T\` tidak mungkin. Kalau perlu tahu jenisnya saat berjalan, kirim nilainya juga.
`,

  logicSyntax: [
    {
      bahasa: 'ts',
      kode: `interface Barang { kode: string; nama: string; harga: number }
const rak: Barang[] = [{ kode: "K1", nama: "Kopi", harga: 18000 }];

function kolom<T, K extends keyof T>(data: T[], k: K): T[K][] {
  return data.map((x) => x[k]);
}

kolom(rak, "hrga");
const nama: number[] = kolom(rak, "nama");

function termahal<T extends { harga: number }>(data: T[]): T {
  return data.reduce((a, b) => (b.harga > a.harga ? b : a));
}
termahal([{ nama: "Budi" }]);

/* main.ts:8:12 - error TS2345: Argument of type '"hrga"' is not assignable to parameter of type 'keyof Barang'.
main.ts:9:7 - error TS2322: Type 'string[]' is not assignable to type 'number[]'.
  Type 'string' is not assignable to type 'number'.
main.ts:14:13 - error TS2353: Object literal may only specify known properties, and 'nama' does not exist in type '{ harga: number; }'. */`,
      penjelasan: `
**Cara membaca** \`<T, K extends keyof T>\`: "untuk tipe T apa pun, dan K yang merupakan salah satu nama kolomnya". Hasil \`T[K][]\` berarti "array dari jenis isi kolom itu".

**Bagian 1**: \`T\` terisi sendiri, \`number\` di pemanggilan pertama dan \`string\` di yang kedua.

**Bagian 2**: hasilnya mengikuti kolom. \`harga\` memberi angka, jadi boleh dijumlahkan. \`nama\` memberi teks.

**Bagian 3**: \`termahal\` hanya meminta \`harga\`, tetapi mengembalikan barang yang **utuh**. Kalau parameternya ditulis \`{ harga: number }[]\` tanpa generik, \`nama\` hilang dari hasilnya.

**Bagian 4**: kuncinya dihitung oleh fungsi yang kamu berikan, jadi bisa dikelompokkan menurut apa saja.

**Bagian 5**: wadah buatan sendiri. Isinya ditentukan saat dibuat.
`
    }
  ],

  kode: {
    ts: `function pertama<T>(isi: readonly T[]): T | undefined {
  return isi[0];
}

function kolom<T, K extends keyof T>(data: readonly T[], k: K): T[K][] {
  return data.map((x) => x[k]);
}

function termahal<T extends { harga: number }>(data: readonly T[]): T {
  return data.reduce((a, b) => (b.harga > a.harga ? b : a));
}

function kelompokkan<T, K>(data: readonly T[], kunci: (x: T) => K): Map<K, T[]> {
  const hasil = new Map<K, T[]>();
  for (const x of data) {
    const k = kunci(x);
    const lama = hasil.get(k);
    if (lama) lama.push(x);
    else hasil.set(k, [x]);
  }
  return hasil;
}

class Tumpukan<T> {
  private isi: T[] = [];
  taruh(x: T): this {
    this.isi.push(x);
    return this;
  }
  ambil(): T | undefined {
    return this.isi.pop();
  }
}

const rak = [
  { nama: "Kopi", jenis: "minuman", harga: 18000 },
  { nama: "Roti", jenis: "makanan", harga: 15000 },
  { nama: "Teh", jenis: "minuman", harga: 5000 },
];

console.log("1) T terisi sendiri");
console.log("  ", pertama([80, 75])?.toFixed(1), "|", pertama(["kopi"])?.toUpperCase());

console.log("\\n2) Hasilnya mengikuti kolom yang diminta");
console.log("   jumlah harga:", kolom(rak, "harga").reduce((a, b) => a + b, 0));
console.log("   semua nama  :", kolom(rak, "nama").join(", "));

console.log("\\n3) Yang dikembalikan tetap utuh");
console.log("   termahal:", termahal(rak).nama);

console.log("\\n4) Kelompokkan menurut apa saja");
for (const [jenis, isi] of kelompokkan(rak, (b) => b.jenis)) {
  console.log("  ", jenis, "->", kolom(isi, "nama").join(", "));
}
const mahal = kelompokkan(rak, (b) => b.harga > 10000);
console.log("   di atas 10rb:", mahal.get(true)?.length);

console.log("\\n5) Wadah buatan sendiri");
const t = new Tumpukan<string>().taruh("buka").taruh("ketik");
console.log("  ", t.ambil(), t.ambil(), t.ambil());`
  },

  output: `1) T terisi sendiri
   80.0 | KOPI

2) Hasilnya mengikuti kolom yang diminta
   jumlah harga: 38000
   semua nama  : Kopi, Roti, Teh

3) Yang dikembalikan tetap utuh
   termahal: Kopi

4) Kelompokkan menurut apa saja
   minuman -> Kopi, Teh
   makanan -> Roti
   di atas 10rb: 2

5) Wadah buatan sendiri
   ketik buka undefined`,

  proyek: [
    {
      nama: 'Nomor berikutnya yang bisa menjadi NaN (SiPanitia)',
      isi: `SiPanitia punya satu fungsi kecil untuk membuat nomor baru di semua tabel:

- \`const nextId = <T,>(rows: T[], k: keyof T) => rows.reduce((m, r) => Math.max(m, Number(r[k])), 0) + 1;\`

Rancangannya bagus: satu fungsi untuk tiga belas tabel, dan nama kolomnya ikut diperiksa. Aku mencoba salah ketik \`id_penguna\`, dan langsung ditolak.

Tetapi \`keyof T\` membolehkan **kolom apa saja**, termasuk yang bukan angka. \`nextId(db.pengguna, 'nama')\` lolos pemeriksaan. Hasilnya \`Number("Budi")\`, yaitu \`NaN\`, lalu \`Math.max(0, NaN)\` juga \`NaN\`. Kalau sampai tersimpan, \`JSON.stringify\` mengubahnya menjadi \`null\`, dan nomor itu hilang tanpa jejak.

Perbaikannya di latihan terakhir: batasi \`k\` hanya ke kolom yang isinya angka. Kesalahan ini belum pernah terjadi di aplikasinya. Itulah gunanya: menutup lubang sebelum ada yang jatuh.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai `any` di fungsi umum',
      kenapa: 'Hasilnya tidak dikenal lagi oleh pemanggil.',
      benar: 'Pakai `T`.'
    },
    {
      salah: 'Menambah parameter tipe yang hanya dipakai sekali',
      kenapa: 'Lebih rumit tanpa menambah keterangan.',
      benar: 'Pakai `unknown` atau tipe biasa.'
    },
    {
      salah: 'Menulis `as T` untuk data dari luar',
      kenapa: 'Tidak ada yang diperiksa, hanya terlihat aman.',
      benar: 'Periksa isinya. Lihat halaman Data dari Luar.'
    },
    {
      salah: 'Membuat semuanya generik sejak awal',
      kenapa: 'Sulit dibaca, dan pesannya panjang.',
      benar: 'Tulis untuk satu tipe dulu, buat umum saat yang kedua datang.'
    }
  ],

  analogi: 'Cetakan kue. Bentuknya sudah ditentukan, adonannya belum. Cetakan bintang menghasilkan bintang cokelat dari adonan cokelat, dan bintang keju dari adonan keju. Tidak perlu membeli cetakan baru untuk setiap rasa.',

  latihan: [
    'Tulis `unik<T>(isi: readonly T[]): T[]` yang membuang isi kembar. Uji dengan angka, teks, dan dua objek yang isinya sama.',
    'Tulis `urutkanMenurut(data, kolom)` yang bekerja untuk kolom angka dan teks, tanpa mengubah array aslinya.',
    'Tulis `buatSimpanan<T>(awal: T)` dengan `baca()`, `ubah(f)`, dan `dengar(f)`, seperti penyimpan keadaan kecil.',
    'Perbaiki `nextId` supaya hanya menerima kolom yang isinya angka.'
  ],

  kunci: [
    {
      petunjuk: '`Set` membuang yang kembar. Tetapi bagaimana `Set` menentukan dua objek itu sama?',
      bahasa: 'ts',
      kode: `function unik<T>(isi: readonly T[]): T[] {
  return [...new Set(isi)];
}

function unikMenurut<T, K>(isi: readonly T[], kunci: (x: T) => K): T[] {
  return [...new Map(isi.map((x) => [kunci(x), x])).values()];
}

console.log(unik([3, 1, 3, 2, 1]));
console.log(unik(["a", "b", "a"]));

const orang = [
  { id: 1, nama: "Budi" },
  { id: 1, nama: "Budi" },
  { id: 2, nama: "Ani" },
];
console.log("objek, unik       :", unik(orang).length);
console.log("objek, unikMenurut:", unikMenurut(orang, (o) => o.id).length);`,
      keluaran: `[ 3, 1, 2 ]
[ 'a', 'b' ]
objek, unik       : 3
objek, unikMenurut: 2`,
      catatan: `**Dua objek dengan isi sama tetap dua benda berbeda,** jadi \`Set\` tidak menganggapnya kembar. Yang dibandingkan alamatnya, bukan isinya.

**\`unikMenurut\` memakai kunci yang kamu tentukan.** Kalau ada yang kembar, yang tersisa adalah yang **terakhir**, karena \`Map\` menimpa isinya.`
    },
    {
      petunjuk: '`<` bekerja untuk angka maupun teks. Batasi isi kolomnya dengan `T[K] extends string | number`, atau batasi `T`-nya.',
      bahasa: 'ts',
      kode: `function urutkanMenurut<K extends string, T extends Record<K, string | number>>(
  data: readonly T[],
  kolom: K,
): T[] {
  return data.toSorted((a, b) => (a[kolom] < b[kolom] ? -1 : a[kolom] > b[kolom] ? 1 : 0));
}

const nilai = [
  { nama: "Dewi", skor: 80, lulus: true },
  { nama: "Ani", skor: 95, lulus: true },
  { nama: "Budi", skor: 60, lulus: false },
];

console.log(urutkanMenurut(nilai, "nama").map((n) => n.nama).join(" "));
console.log(urutkanMenurut(nilai, "skor").map((n) => n.skor).join(" "));
// @ts-expect-error isinya true dan false, bukan teks atau angka
urutkanMenurut(nilai, "lulus");
console.log("asli:", nilai.map((n) => n.nama).join(" "));`,
      keluaran: `Ani Budi Dewi
60 80 95
asli: Dewi Ani Budi`,
      catatan: `**\`Record<K, string | number>\`** berarti "kolom bernama K harus ada, dan isinya teks atau angka". Kolom lain tidak dipedulikan.

**Kenapa tidak \`a[kolom] - b[kolom]\`?** Pengurangan hanya berlaku untuk angka. Teks yang dikurangkan menghasilkan \`NaN\`, dan urutannya menjadi kacau tanpa pesan.

**Untuk nama orang,** \`localeCompare\` lebih baik daripada \`<\`, seperti di halaman Objek.`
    },
    {
      petunjuk: 'Simpan nilainya di variabel di dalam fungsi, lalu kembalikan objek berisi tiga fungsi. Pendengarnya disimpan di `Set`.',
      bahasa: 'ts',
      kode: `interface Simpanan<T> {
  baca(): T;
  ubah(f: (lama: T) => T): void;
  dengar(f: (baru: T) => void): () => void;
}

function buatSimpanan<T>(awal: T): Simpanan<T> {
  let kini = awal;
  const pendengar = new Set<(baru: T) => void>();
  return {
    baca: () => kini,
    ubah(f) {
      kini = f(kini);
      pendengar.forEach((p) => p(kini));
    },
    dengar(f) {
      pendengar.add(f);
      return () => pendengar.delete(f);
    },
  };
}

const keranjang = buatSimpanan<string[]>([]);
const berhenti = keranjang.dengar((isi) => console.log("berubah:", isi.join(", ")));
keranjang.ubah((k) => [...k, "kopi"]);
keranjang.ubah((k) => [...k, "roti"]);
berhenti();
keranjang.ubah((k) => [...k, "teh"]);
console.log("akhirnya:", keranjang.baca().length, "barang");`,
      keluaran: `berubah: kopi
berubah: kopi, roti
akhirnya: 3 barang`,
      catatan: `**\`<string[]>\` di sini memang perlu ditulis.** Dari \`[]\` saja, TypeScript tidak tahu isinya nanti apa.

**\`dengar\` mengembalikan cara berhenti.** Pola ini ada di mana-mana, termasuk di SiPanitia, yang memakai \`subs\` dan \`commit\` dengan bentuk yang sama.

**\`kini\` tidak bisa disentuh dari luar.** Satu-satunya jalan mengubahnya adalah \`ubah\`, jadi pendengarnya tidak pernah terlewat.`
    },
    {
      petunjuk: 'Buat tipe yang menelusuri setiap kolom: kalau isinya angka, simpan namanya; kalau bukan, ganti dengan `never`.',
      bahasa: 'ts',
      kode: `type KolomAngka<T> = { [K in keyof T]: T[K] extends number ? K : never }[keyof T];

function nomorBaru<T>(baris: readonly T[], k: KolomAngka<T>): number {
  return baris.reduce((besar, b) => Math.max(besar, Number(b[k])), 0) + 1;
}

const pengguna = [
  { id_pengguna: 1, nama: "Budi", angkatan: 2024 },
  { id_pengguna: 4, nama: "Ani", angkatan: 2025 },
];

console.log("nomor baru:", nomorBaru(pengguna, "id_pengguna"));
console.log("tabel kosong:", nomorBaru([] as typeof pengguna, "id_pengguna"));
// @ts-expect-error nama berisi teks
const rusak = nomorBaru(pengguna, "nama");
console.log("kalau dipaksa:", rusak, "-> tersimpan sebagai", JSON.stringify({ id: rusak }));`,
      keluaran: `nomor baru: 5
tabel kosong: 1
kalau dipaksa: NaN -> tersimpan sebagai {"id":null}`,
      catatan: `**Cara membaca \`KolomAngka\`:** bagian \`{ ... }\` membuat daftar "kolom: namanya sendiri atau never". Lalu \`[keyof T]\` mengambil semua isinya, dan \`never\` lenyap dengan sendirinya. Untuk pengguna, hasilnya \`"id_pengguna" | "angkatan"\`.

**Masih ada satu lubang:** \`angkatan\` juga angka, jadi tetap boleh. Menutupnya butuh aturan penamaan, dan itu mungkin sudah berlebihan.

**Baris terakhir menunjukkan kenapa ini penting.** \`NaN\` tersimpan sebagai \`null\`, tanpa pesan apa pun.`
    }
  ]
});

TOPICS.push({
  id: 'ts-kelas',

  judul: 'Kelas, Antarmuka & Modul',

  kategori: 'typescript',

  tag: ['typescript', 'class', 'private', 'abstract', 'implements', 'modul', 'import', 'this'],

  ringkas: 'Kelas TypeScript mirip Java, dengan dua kejutan: private-nya hilang saat berjalan, dan this bisa lepas dari objeknya.',

  fungsi: `**Menyatukan data dengan aturan yang menjaganya, lalu membaginya ke beberapa berkas.**

Terpakai di:

- **Objek dengan aturan** — rekening yang saldonya tidak boleh minus
- **Beberapa versi dari hal yang sama** — bayar tunai, bayar QRIS
- **Kerangka kerja** — Angular dan NestJS memakai kelas di mana-mana
- **Membagi program** — satu berkas, satu urusan`,

  feynman: {
    inti: `Mesin kopi otomatis. Kamu menekan tombol, kopinya keluar. Kamu tidak bisa memasukkan tangan ke dalamnya untuk mengatur suhu, dan itu bagus: yang tahu caranya hanya mesinnya.

Kelas bekerja begitu. Tombolnya disebut metode publik. Bagian dalamnya disebut properti privat.

Di TypeScript ada dua jenis tutup. Tutup \`private\` hanyalah **stiker "dilarang membuka"**: petugasnya menegur sebelum mesin dinyalakan, tetapi stikernya dicabut saat mesin berjalan. Tutup \`#\` adalah **baut sungguhan**, dan tetap terpasang.`,
    istilah: [
      {
        awam: 'cetakan untuk membuat objek',
        teknis: 'kelas'
      },
      {
        awam: 'daftar tombol yang harus ada',
        teknis: '`interface` dan `implements`'
      },
      {
        awam: 'stiker "dilarang membuka"',
        teknis: '`private`'
      },
      {
        awam: 'baut sungguhan',
        teknis: 'properti privat `#`'
      },
      {
        awam: 'cetakan setengah jadi',
        teknis: '`abstract class`'
      },
      {
        awam: 'tombol yang dicopot dari mesinnya',
        teknis: 'metode yang kehilangan `this`'
      }
    ],
    uji: [
      'Apa bedanya `private saldo` dan `#saldo` saat program berjalan?',
      'Kapan cukup memakai fungsi dan objek biasa, tanpa kelas?',
      'Kenapa `const f = akun.tarik; f(100)` bisa gagal?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis kelas yang menjaga datanya sendiri, dan membagi program menjadi modul.',
    alat: ['Halaman Coba kode untuk satu berkas', 'Node.js dan dua berkas `.ts` untuk mencoba `import`'],
    langkah: [
      {
        judul: 'Tulis aturannya dulu',
        isi: 'Apa yang tidak boleh terjadi pada data ini?'
      },
      {
        judul: 'Tutup datanya',
        isi: 'Pakai `#` untuk yang benar-benar rahasia.'
      },
      {
        judul: 'Buka lewat metode',
        isi: 'Setiap perubahan melewati satu pintu yang memeriksa.'
      },
      {
        judul: 'Pisahkan janji dari isinya',
        isi: '`interface` untuk pemakai, kelas untuk pembuat.'
      },
      {
        judul: 'Pecah per urusan',
        isi: 'Satu berkas mengekspor satu hal yang utuh.'
      }
    ],
    cek: [
      'Tidak ada properti publik yang bisa merusak aturan kelasnya',
      '`extends` hanya dipakai kalau memang "adalah sejenis"',
      'Metode yang diserahkan ke tempat lain tidak kehilangan `this`',
      'Berkas tidak saling mengimpor berputar'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — lima aturan yang dijaga',

  konsep: `
**Tiga tingkat akses**

| Tulisan | Dari luar | Dari kelas anak | Saat berjalan |
|---|---|---|---|
| tidak ditulis | boleh | boleh | terbuka |
| \`protected\` | tidak | boleh | terbuka |
| \`private\` | tidak | tidak | terbuka |
| \`#nama\` | tidak | tidak | **tertutup** |

**Kelas atau fungsi?**

Kalau tidak ada data yang harus dijaga, fungsi biasa lebih sederhana. Kelas dengan satu metode dan tanpa properti sebenarnya adalah fungsi.

**implements tidak menyumbang isi**

\`implements\` hanya memeriksa. Kelasnya tetap harus menulis semuanya sendiri. Yang menyumbang isi adalah \`extends\`.

**Modul**

Satu berkas adalah satu modul. Yang tidak diberi \`export\` tidak terlihat dari luar.

- \`export function hitung() { ... }\` di \`hitung.ts\`
- \`import { hitung } from "./hitung.ts";\` di berkas lain
- \`import type { Barang } from "./barang.ts";\` kalau yang diambil hanya tipe, dan baris itu lenyap saat berjalan

**Yang sebaiknya dihindari**

\`enum\`, \`namespace\`, dan \`constructor(private nama: string)\` membutuhkan kode tambahan, jadi tidak bisa dijalankan langsung oleh Node.js. Nyalakan \`erasableSyntaxOnly\` supaya ketiganya ditolak sejak awal.
`,

  logicSyntax: [
    {
      bahasa: 'ts',
      kode: `interface Pembayaran {
  nama: string;
  bayar(jumlah: number): string;
}

abstract class Dasar {
  private catatan: string[] = [];
  #kode = 1234;
  abstract bayar(jumlah: number): string;
}

class Tunai extends Dasar implements Pembayaran {
  bayar(jumlah: number): string {
    this.catatan.push("tunai");
    return "tunai " + jumlah;
  }
}

const d = new Dasar();
const t = new Tunai();
console.log(t.catatan, t.#kode);

/* main.ts:12:7 - error TS2420: Class 'Tunai' incorrectly implements interface 'Pembayaran'.
  Property 'nama' is missing in type 'Tunai' but required in type 'Pembayaran'.
main.ts:14:10 - error TS2341: Property 'catatan' is private and only accessible within class 'Dasar'.
main.ts:19:11 - error TS2511: Cannot create an instance of an abstract class.
main.ts:21:15 - error TS2341: Property 'catatan' is private and only accessible within class 'Dasar'.
main.ts:21:26 - error TS18013: Property '#kode' is not accessible outside class 'Dasar' because it has a private identifier. */`,
      penjelasan: `
Berurutan: janji yang belum ditepati (\`nama\` tidak ada), anak yang membuka \`private\` milik induknya, membuat objek dari kelas abstrak, lalu dua kali membuka yang tertutup dari luar. Kalau anaknya memang perlu, ganti \`private\` dengan \`protected\`.

**Bagian 1**: saldo hanya berubah lewat \`setor\` dan \`tarik\`, dan keduanya memeriksa dulu. \`get saldo()\` membuatnya bisa dibaca, tidak bisa ditulis.

**Bagian 2**: \`private\` tetap terlihat di \`JSON.stringify\`. \`#\` tidak. Kalau objeknya dikirim ke luar, perbedaan ini penting.

**Bagian 3**: \`struk\` tidak peduli kelas mana yang datang. Objek biasa pun diterima, asalkan bentuknya cocok.

**Bagian 4**: metode yang dilepas dari objeknya kehilangan \`this\`. TypeScript **tidak** memperingatkan ini. Bungkus dengan fungsi panah.
`
    }
  ],

  kode: {
    ts: `class Rekening {
  readonly pemilik: string;
  #saldo = 0; // tertutup sungguhan
  private riwayat: string[] = []; // hanya dijaga pemeriksa tipe

  constructor(pemilik: string, awal = 0) {
    this.pemilik = pemilik;
    if (awal > 0) this.setor(awal);
  }

  get saldo(): number {
    return this.#saldo;
  }

  setor(jumlah: number): void {
    if (!(jumlah > 0)) throw new RangeError("setoran harus lebih dari nol");
    this.#saldo += jumlah;
    this.riwayat.push("+" + jumlah);
  }

  tarik(jumlah: number): void {
    if (jumlah > this.#saldo) throw new RangeError("saldo tidak cukup");
    this.#saldo -= jumlah;
    this.riwayat.push("-" + jumlah);
  }
}

interface Pembayaran {
  readonly nama: string;
  biaya(jumlah: number): number;
}

class Tunai implements Pembayaran {
  readonly nama = "tunai";
  biaya(): number {
    return 0;
  }
}

class Kartu implements Pembayaran {
  readonly nama = "kartu";
  biaya(jumlah: number): number {
    return Math.round(jumlah * 0.02);
  }
}

function struk(p: Pembayaran, jumlah: number): string {
  return \`\${p.nama}: \${jumlah} + \${p.biaya(jumlah)} = \${jumlah + p.biaya(jumlah)}\`;
}

const akun = new Rekening("Budi", 50000);

console.log("1) Satu pintu untuk setiap perubahan");
akun.tarik(20000);
console.log("   saldo:", akun.saldo);
for (const jumlah of [99000, -5]) {
  try {
    if (jumlah > 0) akun.tarik(jumlah);
    else akun.setor(jumlah);
  } catch (e) {
    console.log("   ditolak:", (e as Error).message);
  }
}

console.log("\\n2) private terlihat saat berjalan, # tidak");
console.log("  ", JSON.stringify(akun));

console.log("\\n3) Yang dilihat hanya bentuknya");
const gratis = { nama: "voucher", biaya: () => -10000 };
for (const p of [new Tunai(), new Kartu(), gratis]) console.log("  ", struk(p, 50000));

console.log("\\n4) Metode yang lepas dari objeknya");
const lepas = akun.setor;
try {
  lepas(1000);
} catch (e) {
  console.log("   lepas   :", (e as Error).name);
}
const terikat = (n: number) => akun.setor(n);
terikat(1000);
console.log("   terikat :", akun.saldo);`
  },

  output: `1) Satu pintu untuk setiap perubahan
   saldo: 30000
   ditolak: saldo tidak cukup
   ditolak: setoran harus lebih dari nol

2) private terlihat saat berjalan, # tidak
   {"pemilik":"Budi","riwayat":["+50000","-20000"]}

3) Yang dilihat hanya bentuknya
   tunai: 50000 + 0 = 50000
   kartu: 50000 + 1000 = 51000
   voucher: 50000 + -10000 = 40000

4) Metode yang lepas dari objeknya
   lepas   : TypeError
   terikat : 31000`,

  proyek: [
    {
      nama: 'Dua belas baris yang menjadi empat (Responsi 2 Praktikum PBO)',
      isi: `Di responsi toko alat musik, kelas \`BarangMusik\` versi Java-ku punya tiga constructor: (kode, nama), (kode, nama, harga), dan (kode, nama, harga, stok). Ketiganya menulis ulang pengisian yang sama, total 12 baris untuk 4 atribut.

Di Java, solusinya saling memanggil dengan \`this(...)\`. Di TypeScript, masalahnya tidak muncul: satu kelas hanya boleh punya **satu** constructor, dan yang boleh kosong diberi nilai bawaan.

- \`constructor(kode: string, nama: string, harga = 0, stok = 0)\`

Empat baris pengisian, satu tempat untuk memeriksa format kode, dan ketiga cara memanggilnya tetap berlaku: dengan dua, tiga, atau empat isian.

Yang dikorbankan: \`new BarangMusik("GTR-001", "Gitar", 5)\` terlihat wajar, padahal 5 itu harga, bukan stok. Kalau isiannya banyak dan sejenis, terima satu objek saja, supaya setiap isian menyebut namanya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengandalkan `private` untuk menyembunyikan rahasia',
      kenapa: 'Isinya tetap ikut saat objek dicetak atau dikirim.',
      benar: 'Pakai `#`, dan jangan simpan rahasia di peramban.'
    },
    {
      salah: 'Menyerahkan `objek.metode` langsung ke tempat lain',
      kenapa: '`this` hilang, dan baru ketahuan saat berjalan.',
      benar: 'Bungkus: `() => objek.metode()`.'
    },
    {
      salah: 'Mewarisi hanya untuk memakai ulang kode',
      kenapa: 'Anak terikat pada seluruh isi induknya.',
      benar: 'Simpan objeknya sebagai properti, atau pakai fungsi.'
    },
    {
      salah: 'Membuat kelas untuk data biasa',
      kenapa: 'Data dari JSON tidak punya metodenya, walaupun tipenya cocok.',
      benar: 'Pakai `interface` dan fungsi.'
    }
  ],

  analogi: 'Loket bank. Kamu tidak masuk ke ruang uang; kamu mengisi formulir di loket. Petugas loketlah yang memeriksa saldo, lalu mengambilkan uangnya. Kalau setiap orang boleh masuk sendiri, tidak ada yang bisa menjamin jumlahnya benar.',

  latihan: [
    'Tulis kelas `Suhu` yang menyimpan Celsius, bisa dibaca dan diisi sebagai Fahrenheit, dan menolak suhu di bawah -273,15.',
    'Tulis ulang `BarangMusik` dengan satu constructor. Kode harus berformat tiga huruf besar, tanda hubung, dan tiga angka.',
    '`setTimeout(akun.tampil, 0)` gagal. Tunjukkan dua perbaikan, dan satu cara supaya kompilator yang menemukannya.',
    'Pecah program rekening menjadi `rekening.ts` dan `main.ts`. Tulis baris `export` dan `import`-nya, lalu jelaskan kenapa `import type` dibedakan.'
  ],

  kunci: [
    {
      petunjuk: '`get` dan `set` boleh dipakai berpasangan dengan nama yang sama. Letakkan pemeriksaannya di satu tempat saja.',
      bahasa: 'ts',
      kode: `class Suhu {
  #celsius = 0;

  constructor(celsius: number) {
    this.celsius = celsius; // lewat set, jadi ikut diperiksa
  }
  get celsius(): number {
    return this.#celsius;
  }
  set celsius(c: number) {
    if (!(c >= -273.15)) throw new RangeError(c.toFixed(2) + " di bawah nol mutlak");
    this.#celsius = c;
  }
  get fahrenheit(): number {
    return (this.#celsius * 9) / 5 + 32;
  }
  set fahrenheit(f: number) {
    this.celsius = ((f - 32) * 5) / 9;
  }
}

const s = new Suhu(37);
console.log(s.celsius, "C =", s.fahrenheit.toFixed(1), "F");
s.fahrenheit = 212;
console.log("setelah diisi 212 F:", s.celsius, "C");
for (const isi of [() => new Suhu(-300), () => { s.fahrenheit = -500; }, () => { s.celsius = NaN; }]) {
  try {
    isi();
  } catch (e) {
    console.log("ditolak:", (e as Error).message);
  }
}
console.log("tetap:", s.celsius, "C");`,
      keluaran: `37 C = 98.6 F
setelah diisi 212 F: 100 C
ditolak: -300.00 di bawah nol mutlak
ditolak: -295.56 di bawah nol mutlak
ditolak: NaN di bawah nol mutlak
tetap: 100 C`,
      catatan: `**Semua jalan melewati \`set celsius\`,** termasuk constructor dan Fahrenheit. Aturannya cukup ditulis sekali.

**\`!(c >= -273.15)\` sengaja tidak ditulis \`c < -273.15\`.** Untuk \`NaN\`, semua perbandingan bernilai salah, jadi versi kedua akan membiarkannya masuk.`
    },
    {
      petunjuk: 'Nilai bawaan membuat satu constructor cukup untuk ketiga cara. Pola kodenya `/^[A-Z]{3}-\\d{3}$/`.',
      bahasa: 'ts',
      kode: `class BarangMusik {
  readonly kode: string;
  readonly nama: string;
  harga: number;
  stok: number;

  constructor(kode: string, nama: string, harga = 0, stok = 0) {
    if (!/^[A-Z]{3}-\\d{3}$/.test(kode)) throw new Error("kode salah: " + kode);
    this.kode = kode;
    this.nama = nama;
    this.harga = harga;
    this.stok = stok;
  }
}

const rak = [
  new BarangMusik("GTR-001", "Gitar"),
  new BarangMusik("DRM-002", "Drum", 4500000),
  new BarangMusik("BSS-003", "Bas", 2750000, 4),
];
for (const b of rak) console.log(b.kode, b.nama.padEnd(6), b.harga, b.stok);
try {
  new BarangMusik("gtr1", "Gitar");
} catch (e) {
  console.log((e as Error).message);
}`,
      keluaran: `GTR-001 Gitar  0 0
DRM-002 Drum   4500000 0
BSS-003 Bas    2750000 4
kode salah: gtr1`,
      catatan: `**Pemeriksaan kodenya cukup di satu tempat.** Di versi tiga constructor, ia harus disalin tiga kali, atau ada satu jalan masuk yang lolos.

**Harga 0 berarti "gratis" atau "belum diisi"?** Kalau keduanya perlu dibedakan, pakai \`harga?: number\`, jangan nilai bawaan.`
    },
    {
      petunjuk: 'Siapa yang memanggil `tampil` di dalam `setTimeout`? Apakah ia masih tahu tentang `akun`?',
      bahasa: 'ts',
      kode: `class Akun {
  #nama: string;
  constructor(nama: string) {
    this.#nama = nama;
  }
  tampil(this: Akun): void {
    console.log("halo,", this.#nama);
  }
}

const akun = new Akun("Budi");

// Perbaikan 1: fungsi panah
setTimeout(() => akun.tampil(), 0);
// Perbaikan 2: ikat ke objeknya
setTimeout(akun.tampil.bind(akun), 0);

const lepas = akun.tampil;
try {
  // @ts-expect-error karena "this: Akun", kompilator menolak ini
  lepas();
} catch (e) {
  console.log("lepas:", (e as Error).name);
}`,
      keluaran: `lepas: TypeError
halo, Budi
halo, Budi`,
      catatan: `**\`this: Akun\` bukan parameter sungguhan.** Ia hanya keterangan untuk kompilator, dan hilang saat berjalan. Tanpa itu, \`lepas()\` diterima dan baru gagal di tangan pengguna.

**Pesan "lepas" tercetak lebih dulu,** karena isi \`setTimeout\` menunggu program utamanya selesai.

**Di komponen React,** masalah ini hampir hilang karena komponennya berupa fungsi, bukan kelas.`
    },
    {
      petunjuk: '`export` di depan kelasnya, dan nama berkas lengkap dengan akhirannya di `import`.',
      jawab: '**`rekening.ts`** mengekspor kelas dan satu tipe. **`main.ts`** mengambil keduanya:',
      bahasa: 'teks',
      kode: `// rekening.ts
export interface Ringkasan { pemilik: string; saldo: number }

export class Rekening {
  // ... isi kelasnya sama seperti di contoh
}

// main.ts
import { Rekening } from "./rekening.ts";
import type { Ringkasan } from "./rekening.ts";

const akun = new Rekening("Budi", 50000);
const r: Ringkasan = { pemilik: akun.pemilik, saldo: akun.saldo };`,
      catatan: `**Jalankan dengan \`node main.ts\`,** pada Node.js 22.18 ke atas.

**\`Ringkasan\` tidak ada saat program berjalan.** Kalau diambil dengan \`import\` biasa, Node.js mencari sesuatu yang bernama \`Ringkasan\` di \`rekening.ts\`, tidak menemukannya, lalu berhenti. \`import type\` memberi tahu bahwa baris itu boleh dihapus seluruhnya.

**Setelan \`verbatimModuleSyntax\`** membuat kompilator mengingatkanmu kalau kata \`type\`-nya terlupa.`
    }
  ]
});

TOPICS.push({
  id: 'ts-tipe-turunan',

  judul: 'Tipe Turunan: Pick, Record & satisfies',

  kategori: 'typescript',

  tag: ['typescript', 'pick', 'omit', 'partial', 'record', 'satisfies', 'as const', 'mapped type'],

  ringkas: 'Satu tipe ditulis tangan, sisanya diturunkan darinya. Begitu kolomnya berubah, semua turunannya ikut berubah.',

  fungsi: `**Tidak menulis bentuk yang sama dua kali.**

Terpakai di:

- **Formulir tambah** — semua kolom kecuali nomor yang dibuat sistem
- **Formulir ubah** — kolom yang sama, tetapi semuanya boleh kosong
- **Tabel ringkas** — hanya tiga kolom dari dua belas
- **Kamus** — satu label untuk setiap status, tidak boleh ada yang terlupa`,

  feynman: {
    inti: `Kamu punya resep nasi goreng lengkap. Untuk temanmu yang vegetarian, kamu berkata, "resep yang sama, **tanpa** telur". Untuk daftar belanja, "**hanya** bahannya".

Kamu tidak menulis ulang tiga resep. Kalau besok resep utamanya memakai kecap lain, dua turunannya langsung ikut benar.

Di TypeScript, "tanpa" ditulis \`Omit\`, "hanya" ditulis \`Pick\`, dan "semuanya boleh dilewati" ditulis \`Partial\`.`,
    istilah: [
      {
        awam: 'tanpa kolom tertentu',
        teknis: '`Omit<T, K>`'
      },
      {
        awam: 'hanya kolom tertentu',
        teknis: '`Pick<T, K>`'
      },
      {
        awam: 'semuanya boleh kosong',
        teknis: '`Partial<T>`'
      },
      {
        awam: 'satu isi untuk setiap nama',
        teknis: '`Record<K, V>`'
      },
      {
        awam: 'periksa bentuknya, tetapi jangan lupakan isinya',
        teknis: '`satisfies`'
      },
      {
        awam: '"percaya saja, bentuknya begini"',
        teknis: 'type assertion (`as`)'
      }
    ],
    uji: [
      'Kenapa `Omit<Kegiatan, "id">` lebih baik daripada interface kedua?',
      'Apa yang ditagih `Record<Status, string>` saat status bertambah?',
      'Kapan `as` menyembunyikan kesalahan yang nyata?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menurunkan tipe formulir, tampilan, dan kamus dari satu tipe utama.',
    alat: ['Halaman Coba kode', 'Editor: arahkan kursor ke nama tipe untuk melihat hasil akhirnya'],
    langkah: [
      {
        judul: 'Tulis satu tipe utama',
        isi: 'Biasanya sama dengan kolom di basis data.'
      },
      {
        judul: 'Turunkan formulirnya',
        isi: '`Omit` untuk yang dibuat sistem, `Partial` untuk mengubah.'
      },
      {
        judul: 'Pakai Record untuk kamus',
        isi: 'Kunci yang terlupa langsung ditagih.'
      },
      {
        judul: 'Pakai satisfies untuk setelan',
        isi: 'Bentuknya diperiksa, isinya tetap diingat persis.'
      },
      {
        judul: 'Hapus as satu per satu',
        isi: 'Kalau pemeriksaannya tetap bersih, `as` itu memang tidak perlu.'
      }
    ],
    cek: [
      'Tidak ada dua interface yang isinya hampir sama',
      'Kamus status memakai `Record`, bukan objek tanpa tipe',
      'Setiap `as` punya alasan yang bisa kusebutkan',
      'Mengganti nama satu kolom memunculkan galat di semua pemakainya'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — yang satu ditolak, yang satu dibiarkan',

  konsep: `
**Alat yang paling sering dipakai**

| Tulisan | Artinya |
|---|---|
| \`Partial<T>\` | semua kolom boleh kosong |
| \`Required<T>\` | semua kolom wajib |
| \`Readonly<T>\` | tidak boleh diubah |
| \`Pick<T, "a">\` | hanya kolom a |
| \`Omit<T, "a">\` | semua kecuali a |
| \`Record<K, V>\` | satu V untuk setiap K |
| \`ReturnType<typeof f>\` | hasil sebuah fungsi |
| \`NonNullable<T>\` | tanpa \`null\` dan \`undefined\` |

**Titik dua, satisfies, atau as?**

- \`const x: T = isi\` — diperiksa, dan \`x\` hanya dikenal sebagai \`T\`
- \`const x = isi satisfies T\` — diperiksa, dan isi persisnya tetap diingat
- \`const x = isi as T\` — **hampir tidak diperiksa**. Kamu yang bertanggung jawab

**Omit tidak memeriksa ejaan**

\`Omit<Kegiatan, "idd">\` diterima dan tidak membuang apa pun. \`Pick\` memeriksanya. Hati-hati saat mengganti nama kolom.

**Kapan berhenti**

Tipe bisa dibuat sangat rumit. Kalau temanmu butuh lima menit untuk membaca satu baris tipe, dua interface biasa mungkin lebih baik.
`,

  logicSyntax: [
    {
      bahasa: 'ts',
      kode: `interface Kegiatan { id: number; nama: string; kuota: number }
type Status = "draf" | "dibuka" | "ditutup";

const baru: Omit<Kegiatan, "id"> = { id: 9, nama: "Seminar", kuota: 50 };
const label: Record<Status, string> = { draf: "Draf", dibuka: "Dibuka" };

const jujur: Kegiatan = { ...{ nama: "Lomba", kuota: 20 } };
const bohong = { ...{ nama: "Lomba", kuota: 20 } } as Kegiatan;
bohong.id.toFixed();

/* main.ts:4:38 - error TS2353: Object literal may only specify known properties, and 'id' does not exist in type 'Omit<Kegiatan, "id">'.
main.ts:5:7 - error TS2741: Property 'ditutup' is missing in type '{ draf: string; dibuka: string; }' but required in type 'Record<Status, string>'.
main.ts:7:7 - error TS2741: Property 'id' is missing in type '{ nama: string; kuota: number; }' but required in type 'Kegiatan'. */`,
      penjelasan: `
Tiga pesan, padahal ada **empat** kesalahan. \`jujur\` dan \`bohong\` sama-sama tidak punya \`id\`. Yang memakai \`as\` lolos, lalu roboh di baris terakhir saat berjalan.

**Bagian 1**: \`ubah\` hanya menerima kolom yang memang ada, dan \`id\` tidak termasuk.

**Bagian 2**: \`Record<Status, string>\` menagih satu isi untuk setiap status.

**Bagian 3**: dengan \`satisfies\`, \`warna.utama\` tetap diketahui sebagai teks dan \`warna.garis\` sebagai tiga angka. Kalau tipenya ditulis dengan titik dua, keduanya menjadi "teks atau angka", dan harus diperiksa dulu.

**Bagian 4**: tipe diambil dari fungsi yang sudah ada, jadi tidak perlu ditulis ulang.

**Bagian 5**: nama penangannya dibentuk dari nama kejadiannya.
`
    }
  ],

  kode: {
    ts: `type Status = "draf" | "dibuka" | "ditutup";

interface Kegiatan {
  readonly id: number;
  nama: string;
  kuota: number;
  status: Status;
}

type KegiatanBaru = Omit<Kegiatan, "id" | "status">;
type Perubahan = Partial<Omit<Kegiatan, "id">>;

let nomor = 0;
function buat(k: KegiatanBaru): Kegiatan {
  return { ...k, id: ++nomor, status: "draf" };
}
function ubah(k: Kegiatan, p: Perubahan): Kegiatan {
  return { ...k, ...p };
}

console.log("1) Tambah dan ubah dari satu tipe");
const seminar = buat({ nama: "Seminar", kuota: 50 });
console.log("  ", seminar);
console.log("  ", ubah(seminar, { status: "dibuka" }));

console.log("\\n2) Kamus yang tidak boleh bolong");
const label: Record<Status, string> = {
  draf: "Belum diumumkan",
  dibuka: "Pendaftaran dibuka",
  ditutup: "Sudah ditutup",
};
console.log("  ", label[seminar.status]);

console.log("\\n3) satisfies: diperiksa, isinya tetap diingat");
const warna = {
  utama: "#0b7558",
  garis: [220, 225, 230],
} satisfies Record<string, string | number[]>;
console.log("  ", warna.utama.toUpperCase(), warna.garis.map((n) => n - 20).join(","));

console.log("\\n4) Tipe dari fungsi yang sudah ada");
function ringkas(k: Kegiatan) {
  return { judul: k.nama, penuh: k.kuota === 0 };
}
type Ringkasan = ReturnType<typeof ringkas>;
const papan: Ringkasan[] = [ringkas(seminar), { judul: "Lomba", penuh: true }];
console.log("  ", papan.map((r) => r.judul + (r.penuh ? " (penuh)" : "")).join(", "));

console.log("\\n5) Nama yang dibentuk dari nama lain");
type Kejadian = "buka" | "tutup";
type Penangan = { [K in Kejadian as \`saat\${Capitalize<K>}\`]: () => string };
const penangan: Penangan = { saatBuka: () => "lampu menyala", saatTutup: () => "lampu mati" };
console.log("  ", penangan.saatBuka(), "|", penangan.saatTutup());`
  },

  output: `1) Tambah dan ubah dari satu tipe
   { nama: 'Seminar', kuota: 50, id: 1, status: 'draf' }
   { nama: 'Seminar', kuota: 50, id: 1, status: 'dibuka' }

2) Kamus yang tidak boleh bolong
   Belum diumumkan

3) satisfies: diperiksa, isinya tetap diingat
   #0B7558 200,205,210

4) Tipe dari fungsi yang sudah ada
   Seminar, Lomba (penuh)

5) Nama yang dibentuk dari nama lain
   lampu menyala | lampu mati`,

  proyek: [
    {
      nama: 'Dua kata yang bisa menyembunyikan kolom hilang (SiPanitia)',
      isi: `Fungsi \`simpanKegiatan\` di SiPanitia menerima tipe yang dirancang dengan baik: \`Omit<Kegiatan, 'id_kegiatan' | 'id_ketua' | ...>\`. Kolom yang dibuat sistem tidak bisa dikirim dari formulir.

Tetapi di dalamnya ada dua \`as Kegiatan\`. Aku menghapus keduanya di salinan, dan pemeriksaannya **tetap bersih**. Jadi \`as\` itu tidak pernah diperlukan.

Apa ruginya dibiarkan? Aku mencoba menambah satu kolom baru, \`dibuat_pada\`, yang seharusnya diisi sistem, lalu sengaja lupa mengisinya:

| Versi | Pesan |
|---|---|
| dengan \`as Kegiatan\` | 0 |
| tanpa \`as\` | 2, langsung menyebut \`dibuat_pada\` |

Dengan \`as\`, kegiatan baru tersimpan tanpa tanggal, dan halamannya baru rusak nanti. \`as\` tidak salah hari ini. Ia mematikan alarm untuk kesalahan yang belum terjadi.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyalin interface lalu menghapus satu kolom',
      kenapa: 'Dua salinan yang akan berbeda suatu hari.',
      benar: 'Pakai `Omit` atau `Pick`.'
    },
    {
      salah: 'Memakai `as` supaya pesannya hilang',
      kenapa: 'Kolom yang kurang tidak dilaporkan lagi.',
      benar: 'Isi kolomnya, atau perbaiki tipenya.'
    },
    {
      salah: 'Menulis `Record<string, ...>` untuk kamus yang kuncinya sudah pasti',
      kenapa: 'Salah ketik dan kunci yang terlupa lolos.',
      benar: 'Pakai union sebagai kuncinya.'
    },
    {
      salah: 'Membuat tipe yang terlalu cerdik',
      kenapa: 'Pesannya panjang dan tidak ada yang berani mengubahnya.',
      benar: 'Pecah, beri nama, atau tulis biasa saja.'
    }
  ],

  analogi: 'Rumus di lembar kerja. Kamu mengetik harga di satu sel, dan sel lain menghitung dari sana. Mengetik ulang harganya di sepuluh tempat memang terlihat sama hari ini. Bedanya baru terasa saat harganya berubah.',

  latihan: [
    'Dari `interface Pengguna { id; nama; email; sandiHash; peran }`, turunkan tipe untuk formulir daftar dan tipe yang aman ditampilkan. Pastikan sandinya tidak ikut, juga saat berjalan.',
    'Buat kamus warna untuk status "rendah", "sedang", "tinggi", lalu tambahkan "darurat" ke union-nya. Baca apa yang ditagih.',
    'Bandingkan `const a: Record<string, number> = {...}` dengan `satisfies`. Tunjukkan satu salah ketik yang hanya tertangkap oleh yang kedua.',
    'Tulis sendiri `Boleh<T>` yang sama dengan `Partial<T>`, dan `Tetap<T>` yang sama dengan `Readonly<T>`.'
  ],

  kunci: [
    {
      petunjuk: '`Omit` hanya mengubah tipenya. Untuk membuang isinya, pecah objeknya: `const { sandiHash, ...sisa } = p`.',
      bahasa: 'ts',
      kode: `interface Pengguna {
  id: number;
  nama: string;
  email: string;
  sandiHash: string;
  peran: "anggota" | "admin";
}

type FormDaftar = Pick<Pengguna, "nama" | "email"> & { sandi: string };
type PenggunaAman = Omit<Pengguna, "sandiHash">;

const form: FormDaftar = { nama: "Budi", email: "budi@contoh.id", sandi: "contoh-saja" };
const p: Pengguna = { id: 1, nama: form.nama, email: form.email, sandiHash: "f3a9...", peran: "anggota" };

const terlihatAman: PenggunaAman = p; // tipenya aman, isinya tidak
console.log("hanya tipenya:", Object.keys(terlihatAman).join(", "));

function amankan({ sandiHash, ...sisa }: Pengguna): PenggunaAman {
  return sisa;
}
console.log("dibuang juga :", Object.keys(amankan(p)).join(", "));`,
      keluaran: `hanya tipenya: id, nama, email, sandiHash, peran
dibuang juga : id, nama, email, peran`,
      catatan: `**Baris pertama adalah kebocoran yang sering terjadi.** Tipenya mengatakan sandinya tidak ada, tetapi \`JSON.stringify\` tetap mengirimkannya.

**Tipe tidak pernah membuang isi.** Selalu buat objek baru yang hanya berisi kolom yang boleh keluar.`
    },
    {
      petunjuk: 'Ubah union-nya dulu, jangan kamusnya. Lalu jalankan pemeriksaannya.',
      jawab: '**Setelah "darurat" ditambahkan ke union,** kamusnya langsung ditagih:',
      bahasa: 'teks',
      kode: `main.ts:2:7 - error TS2741: Property 'darurat' is missing in type '{ rendah: string; sedang: string; tinggi: string; }' but required in type 'Record<Tingkat, string>'.`,
      catatan: `**Ini cara kerja yang enak:** ubah satu tipe, lalu ikuti daftar pesannya sampai habis. Kompilator menjadi daftar tugasmu.

**Bandingkan dengan \`Record<string, string>\`.** Tidak ada pesan apa pun, dan \`warna["darurat"]\` menghasilkan \`undefined\` di layar pengguna.`
    },
    {
      petunjuk: 'Salah ketiknya di tempat **memakai**, bukan di tempat mengisi.',
      bahasa: 'ts',
      kode: `const longgar: Record<string, number> = { ongkir: 10000, pajak: 11 };
console.log("longgar.pajka:", longgar.pajka); // tidak ada pesan

const ketat = { ongkir: 10000, pajak: 11 } satisfies Record<string, number>;
// @ts-expect-error pajka tidak ada
console.log("ketat.pajka  :", ketat.pajka);

// Bentuknya tetap diperiksa:
// @ts-expect-error isinya harus angka
const salah = { ongkir: "gratis" } satisfies Record<string, number>;
console.log("salah.ongkir :", salah.ongkir);`,
      keluaran: `longgar.pajka: undefined
ketat.pajka  : undefined
salah.ongkir : gratis`,
      catatan: `**\`Record<string, number>\` berkata "semua nama boleh",** jadi \`pajka\` dianggap ada dan bertipe \`number\`. Isinya \`undefined\`, lalu hitungannya menjadi \`NaN\`.

**\`satisfies\` hanya memeriksa,** tanpa mengganti tipenya. Nama kuncinya tetap diingat persis.`
    },
    {
      petunjuk: 'Telusuri setiap kolom dengan `[K in keyof T]`. Tanda `?` dan kata `readonly` boleh ditambahkan di sana.',
      bahasa: 'ts',
      kode: `type Boleh<T> = { [K in keyof T]?: T[K] };
type Tetap<T> = { readonly [K in keyof T]: T[K] };
type Wajib<T> = { [K in keyof T]-?: T[K] };

interface Buku {
  judul: string;
  tahun?: number;
}

const sebagian: Boleh<Buku> = {};
const kunci: Tetap<Buku> = { judul: "Algoritma" };
const lengkap: Wajib<Buku> = { judul: "Algoritma", tahun: 2024 };

// @ts-expect-error tidak boleh diubah
kunci.judul = "Struktur Data";
// @ts-expect-error tahun sekarang wajib
const kurang: Wajib<Buku> = { judul: "Basis Data" };

console.log(sebagian, lengkap, kurang);
console.log("tetap berubah saat berjalan:", kunci.judul);`,
      keluaran: `{} { judul: 'Algoritma', tahun: 2024 } { judul: 'Basis Data' }
tetap berubah saat berjalan: Struktur Data`,
      catatan: `**\`-?\` menghapus tanda opsional.** Begitulah \`Required\` dibuat.

**\`Partial\`, \`Readonly\`, dan kawan-kawannya bukan sihir.** Semuanya ditulis dengan cara ini di pustaka bawaan TypeScript, masing-masing satu sampai tiga baris.

**Baris terakhir mengingatkan lagi:** \`readonly\` hanya dijaga saat memeriksa.`
    }
  ]
});

TOPICS.push({
  id: 'ts-data-luar',

  judul: 'Data dari Luar: unknown & Validasi',

  kategori: 'typescript',

  tag: ['typescript', 'json', 'unknown', 'type guard', 'validasi', 'asserts', 'api', 'localstorage'],

  ringkas: 'Tipe hanya menjamin kode yang kamu tulis. Jawaban server, isi localStorage, dan isian formulir harus diperiksa sendiri, sekali, di pintu masuknya.',

  fungsi: `**Memastikan data dari luar memang berbentuk seperti yang kamu kira.**

Terpakai di:

- **Jawaban server** — \`await respons.json()\`
- **\`localStorage\`** — isinya bisa berasal dari versi lama aplikasimu
- **Isian formulir dan alamat halaman** — selalu berupa teks
- **Berkas setelan** — yang diketik manusia`,

  feynman: {
    inti: `Kamu memesan 10 kardus mi instan. Kurir datang, dan di surat jalannya tertulis "10 kardus mi instan".

Kalau kamu langsung menandatangani, kamu **percaya pada tulisannya**. Bisa saja isinya sembilan, atau sabun.

\`as Barang\` adalah tanda tangan tanpa membuka kardus. Validasi adalah membuka kardusnya di depan kurir, **satu kali**, di depan pintu. Kalau isinya salah, ditolak saat itu juga, dan kamu tahu kardus mana yang bermasalah.

Setelah lewat pintu, kamu tidak perlu memeriksa lagi. Semua yang ada di gudang sudah pasti benar.`,
    istilah: [
      {
        awam: 'belum dibuka, jangan dipercaya',
        teknis: '`unknown`'
      },
      {
        awam: 'tanda tangan tanpa membuka',
        teknis: '`as`'
      },
      {
        awam: 'membuka kardus dan memeriksa isinya',
        teknis: 'validasi'
      },
      {
        awam: 'pemeriksa yang menjawab ya atau tidak',
        teknis: 'type guard (`x is T`)'
      },
      {
        awam: 'pemeriksa yang menolak kalau salah',
        teknis: 'assertion function (`asserts x is T`)'
      },
      {
        awam: 'periksa di pintu, bukan di setiap ruangan',
        teknis: 'validasi di batas'
      }
    ],
    uji: [
      'Kenapa `JSON.parse(teks) as Barang` tidak memeriksa apa pun?',
      'Apa untungnya menolak di pintu masuk dibanding di tempat pemakaian?',
      'Data apa saja yang masuk ke programmu tanpa diperiksa kompilator?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengubah `unknown` menjadi tipe yang pasti, dengan pesan yang menyebut letak kesalahannya.',
    alat: [
      'Halaman Coba kode',
      'Pustaka validasi seperti Zod atau Valibot, kalau bentuk datanya sudah banyak'
    ],
    langkah: [
      {
        judul: 'Daftar pintu masuknya',
        isi: 'Server, `localStorage`, formulir, alamat halaman, berkas.'
      },
      {
        judul: 'Terima sebagai unknown',
        isi: '`const isi: unknown = JSON.parse(teks)`.'
      },
      {
        judul: 'Periksa dari luar ke dalam',
        isi: 'Objek dulu, lalu kolomnya, lalu isi array-nya.'
      },
      {
        judul: 'Sebut letak kesalahannya',
        isi: '"barang[2].harga harus angka" jauh lebih berguna daripada "data salah".'
      },
      {
        judul: 'Tentukan apa yang terjadi kalau salah',
        isi: 'Tolak, pakai nilai bawaan, atau lewati barisnya.'
      }
    ],
    cek: [
      'Tidak ada `JSON.parse(...) as T` di kodeku',
      'Setiap pintu masuk punya satu pemeriksa',
      'Pesannya menyebut kolom yang salah',
      'Data versi lama tidak membuat aplikasinya gagal dibuka'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — yang percaya diam saja, yang curiga ditegur',

  konsep: `
**Di mana tipe bisa berbohong**

| Asalnya | Tipe yang diberikan | Yang sebenarnya |
|---|---|---|
| \`JSON.parse\` | \`any\` | apa saja |
| \`await respons.json()\` | \`any\` | apa saja |
| \`x as T\` | \`T\` | belum tentu |
| \`process.env.PORT\` | teks atau \`undefined\` | teks, bukan angka |
| isian formulir | \`string\` | teks, bukan angka |

**Ya-atau-tidak, atau menolak?**

- **Type guard** \`(x: unknown): x is T\` untuk menyaring: \`semua.filter(apakahBarang)\`
- **Pengurai** \`(x: unknown): T\` yang melempar galat, untuk data yang wajib benar

Pengurai lebih aman, karena hasilnya dibangun dari nilai yang sudah diperiksa. Kompilator ikut memeriksa pengurainya. Pada type guard, kompilator hanya percaya.

**Pustaka**

Zod, Valibot, dan sejenisnya membuat pemeriksa dan tipenya dari satu tulisan. Mulailah dengan tangan supaya paham, lalu pindah saat bentuk datanya bertambah banyak.

**Jangan memeriksa di mana-mana**

Kalau setiap fungsi memeriksa ulang, tidak ada yang tahu siapa yang bertanggung jawab. Periksa di batas, lalu percaya di dalam.
`,

  logicSyntax: [
    {
      bahasa: 'ts',
      kode: `interface Barang { nama: string; harga: number }
const teks = '{"nama":"Kopi","harga":"18000"}';

const percaya = JSON.parse(teks) as Barang;
console.log(percaya.harga.toFixed(0));

const isi: unknown = JSON.parse(teks);
console.log(isi.harga);
if (typeof isi === "object") console.log(isi.harga);

/* main.ts:8:13 - error TS18046: 'isi' is of type 'unknown'.
main.ts:9:42 - error TS18047: 'isi' is possibly 'null'.
main.ts:9:46 - error TS2339: Property 'harga' does not exist on type 'object'. */`,
      penjelasan: `
**Dua baris \`percaya\` tidak ditegur sama sekali,** padahal di situlah programnya roboh: \`harga\` ternyata teks, dan teks tidak punya \`toFixed\`.

**Dua pesan di baris terakhir** memuat dua hal yang sering terlupa. \`typeof null\` juga \`"object"\`, dan objek biasa belum tentu punya \`harga\`.

**Bagian 1**: \`as\` hanya mengubah tulisan di kertas.

**Bagian 2**: \`apakahBarang\` memeriksa lalu mengabari kompilator lewat \`x is Barang\`. Kalau isi pemeriksaannya keliru, kompilator tetap percaya, jadi fungsi ini harus ditulis dengan teliti.

**Bagian 3**: versi yang menolak menyebut letak kesalahannya.

**Bagian 4**: data lama dilengkapi, data rusak diganti. Aplikasinya tetap terbuka.
`
    }
  ],

  kode: {
    ts: `interface Barang {
  nama: string;
  harga: number;
}

// Menjawab ya atau tidak
function apakahBarang(x: unknown): x is Barang {
  return (
    typeof x === "object" && x !== null &&
    "nama" in x && typeof x.nama === "string" &&
    "harga" in x && typeof x.harga === "number" && x.harga >= 0
  );
}

// Menolak dengan menyebut letaknya
function objek(x: unknown, letak: string): Record<string, unknown> {
  if (typeof x !== "object" || x === null || Array.isArray(x)) throw new Error(letak + " harus objek");
  return x as Record<string, unknown>;
}
function teks(x: unknown, letak: string): string {
  if (typeof x !== "string" || x === "") throw new Error(letak + " harus teks");
  return x;
}
function angka(x: unknown, letak: string): number {
  if (typeof x !== "number" || !Number.isFinite(x)) throw new Error(letak + " harus angka");
  return x;
}
function daftarBarang(x: unknown): Barang[] {
  if (!Array.isArray(x)) throw new Error("barang harus daftar");
  return x.map((b, i) => {
    const o = objek(b, \`barang[\${i}]\`);
    return { nama: teks(o.nama, \`barang[\${i}].nama\`), harga: angka(o.harga, \`barang[\${i}].harga\`) };
  });
}

const dariServer = '[{"nama":"Kopi","harga":18000},{"nama":"Teh","harga":"5000"}]';

console.log("1) as tidak memeriksa apa pun");
const percaya = JSON.parse(dariServer) as Barang[];
console.log("   total:", percaya.reduce((n, b) => n + b.harga, 0));

console.log("\\n2) Saring yang benar saja");
const mentah: unknown[] = JSON.parse(dariServer);
console.log("   lolos:", mentah.filter(apakahBarang).map((b) => b.nama).join(", "));

console.log("\\n3) Atau tolak, dan sebut letaknya");
try {
  daftarBarang(JSON.parse(dariServer));
} catch (e) {
  console.log("  ", (e as Error).message);
}

console.log("\\n4) Simpanan versi lama tetap terbuka");
interface Setelan { tema: "terang" | "gelap"; ukuran: number }
function bacaSetelan(simpanan: string | null): Setelan {
  try {
    const o = objek(JSON.parse(simpanan ?? "{}"), "setelan");
    return { tema: o.tema === "gelap" ? "gelap" : "terang", ukuran: typeof o.ukuran === "number" ? o.ukuran : 16 };
  } catch {
    return { tema: "terang", ukuran: 16 };
  }
}
for (const s of [null, '{"tema":"gelap"}', '{"tema":"ungu","ukuran":18}', "{rusak"]) {
  console.log("  ", String(s).padEnd(28), JSON.stringify(bacaSetelan(s)));
}`
  },

  output: `1) as tidak memeriksa apa pun
   total: 180005000

2) Saring yang benar saja
   lolos: Kopi

3) Atau tolak, dan sebut letaknya
   barang[1].harga harus angka

4) Simpanan versi lama tetap terbuka
   null                         {"tema":"terang","ukuran":16}
   {"tema":"gelap"}             {"tema":"gelap","ukuran":16}
   {"tema":"ungu","ukuran":18}  {"tema":"terang","ukuran":18}
   {rusak                       {"tema":"terang","ukuran":16}`,

  proyek: [
    {
      nama: 'Satu baris yang percaya pada masa lalu (SiPanitia)',
      isi: `SiPanitia menyimpan seluruh datanya di \`localStorage\`. Saat dibuka, ia membacanya kembali:

- \`const s = localStorage.getItem(KEY); if (s) return JSON.parse(s);\`

Fungsinya berjanji mengembalikan \`DB\`, dan kompilator diam saja, karena \`JSON.parse\` memberi \`any\`. Aku mengganti tipenya menjadi \`unknown\` di salinan, dan pesannya langsung muncul: *Type 'unknown' is not assignable to type 'DB'*.

Kapan ini menjadi masalah? Saat tabelnya bertambah. Misalnya versi berikutnya menambah \`log_audit\`, dan temanmu masih punya data versi lama di perambannya. Bentuknya tidak cocok, tetapi tidak ada yang memeriksa. Begitu ia menekan satu tombol yang mencatat log, muncul galat bahwa \`log_audit\` tidak bisa ditelusuri, jauh dari tempat asal masalahnya.

Nama kuncinya, \`sipanitia-db-v1\`, sudah memberi jalan keluar: naikkan menjadi \`v2\` setiap kali bentuknya berubah. Itu cara sederhana yang bekerja, asalkan **ingat** menaikkannya. Pemeriksa di pintu masuk tidak perlu diingat.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menulis `as T` pada hasil `JSON.parse`',
      kenapa: 'Tidak ada yang diperiksa, dan robohnya jauh dari sebabnya.',
      benar: 'Terima sebagai `unknown`, lalu urai.'
    },
    {
      salah: 'Lupa bahwa `typeof null` adalah "object"',
      kenapa: 'Membaca kolom dari `null` langsung roboh.',
      benar: 'Periksa `x !== null` juga.'
    },
    {
      salah: 'Memercayai angka dari formulir',
      kenapa: 'Isinya teks, sehingga `"5" + 1` menjadi "51".',
      benar: 'Ubah dengan `Number`, lalu periksa `Number.isFinite`.'
    },
    {
      salah: 'Pesan galat yang hanya berbunyi "data tidak valid"',
      kenapa: 'Tidak ada yang tahu kolom mana.',
      benar: 'Sertakan letaknya, misalnya `barang[1].harga`.'
    }
  ],

  analogi: 'Pemeriksaan tiket di gerbang konser. Tiketmu diperiksa sekali di gerbang. Di dalam, penjual minuman tidak bertanya lagi. Kalau gerbangnya tidak dijaga, setiap penjual harus curiga pada setiap orang.',

  latihan: [
    'Tulis `bacaAngka(teks, letak)` untuk isian formulir. Terima "18000" dan "18.000", tolak "18rb" dan teks kosong.',
    '`apakahBarang` sengaja dibuat salah: ia hanya memeriksa `nama`. Tunjukkan bahwa kompilator tidak menyadarinya, lalu jelaskan kenapa pengurai lebih aman.',
    'Ubah `daftarBarang` supaya mengumpulkan **semua** kesalahan, bukan berhenti di yang pertama.',
    'Simpanan versi 1 berbentuk `{ nama: "Budi" }`, versi 2 `{ versi: 2, namaDepan, namaBelakang }`. Tulis pembaca yang menaikkan versi lama.'
  ],

  kunci: [
    {
      petunjuk: 'Buang titik pemisah ribuan hanya kalau letaknya benar: setiap tiga angka dari belakang.',
      bahasa: 'ts',
      kode: `function bacaAngka(teks: string, letak: string): number {
  const rapi = teks.trim();
  if (rapi === "") throw new Error(letak + " belum diisi");
  const polos = /^\\d{1,3}(\\.\\d{3})+$/.test(rapi) ? rapi.replaceAll(".", "") : rapi;
  if (!/^\\d+$/.test(polos)) throw new Error(\`\${letak} harus angka, bukan "\${teks}"\`);
  return Number(polos);
}

for (const isi of ["18000", "18.000", "1.250.000", "18rb", "1.5", "-5", " "]) {
  try {
    console.log(isi.padEnd(10), bacaAngka(isi, "harga"));
  } catch (e) {
    console.log(isi.padEnd(10), (e as Error).message);
  }
}`,
      keluaran: `18000      18000
18.000     18000
1.250.000  1250000
18rb       harga harus angka, bukan "18rb"
1.5        harga harus angka, bukan "1.5"
-5         harga harus angka, bukan "-5"
           harga belum diisi`,
      catatan: `**\`Number("18.000")\` menghasilkan 18,** karena titik dibaca sebagai koma desimal. Orang Indonesia menulis ribuan dengan titik, jadi kesalahan ini sering terjadi, dan tipenya tetap \`number\`.

**"1.5" ditolak, bukan ditebak.** Tidak jelas maksudnya satu setengah atau salah ketik. Untuk uang, menolak lebih aman daripada menebak.`
    },
    {
      petunjuk: 'Bandingkan siapa yang memeriksa isi fungsinya: pada `x is Barang`, atau pada fungsi yang harus **membangun** `Barang`.',
      bahasa: 'ts',
      kode: `interface Barang { nama: string; harga: number }

function salah(x: unknown): x is Barang {
  return typeof x === "object" && x !== null && "nama" in x; // harga terlupa
}

const x: unknown = { nama: "Kopi" };
if (salah(x)) {
  try {
    console.log(x.harga.toFixed(0)); // kompilator percaya
  } catch (e) {
    console.log("roboh:", (e as Error).message);
  }
}

function urai(x: unknown): Barang {
  if (typeof x !== "object" || x === null) throw new Error("harus objek");
  const o = x as { nama?: unknown; harga?: unknown };
  if (typeof o.nama !== "string") throw new Error("nama harus teks");
  if (typeof o.harga !== "number") throw new Error("harga harus angka");
  return { nama: o.nama, harga: o.harga };
}
try {
  urai(x);
} catch (e) {
  console.log("ditolak:", (e as Error).message);
}`,
      keluaran: `roboh: Cannot read properties of undefined (reading 'toFixed')
ditolak: harga harus angka`,
      catatan: `**\`x is Barang\` adalah janji,** sama seperti \`as\`. Isi fungsinya tidak dicocokkan dengan janjinya.

**Pada \`urai\`, janjinya harus dibuktikan.** Kalau pemeriksaan \`harga\` dihapus, baris \`return\` langsung ditolak, karena \`o.harga\` masih \`unknown\`.`
    },
    {
      petunjuk: 'Siapkan satu array pesan. Setiap pemeriksa menambah pesan alih-alih melempar galat, dan keputusannya diambil di akhir.',
      bahasa: 'ts',
      kode: `interface Barang { nama: string; harga: number }
type Hasil<T> = { ok: true; data: T } | { ok: false; salah: string[] };

function daftarBarang(x: unknown): Hasil<Barang[]> {
  if (!Array.isArray(x)) return { ok: false, salah: ["barang harus daftar"] };
  const salah: string[] = [];
  const data: Barang[] = [];
  x.forEach((b: unknown, i) => {
    const o = (typeof b === "object" && b !== null ? b : {}) as { nama?: unknown; harga?: unknown };
    const { nama, harga } = o;
    if (typeof nama !== "string") salah.push(\`barang[\${i}].nama harus teks\`);
    if (typeof harga !== "number") salah.push(\`barang[\${i}].harga harus angka\`);
    if (typeof nama === "string" && typeof harga === "number") data.push({ nama, harga });
  });
  return salah.length ? { ok: false, salah } : { ok: true, data };
}

for (const isi of ['[{"nama":"Kopi","harga":18000}]', '[{"nama":7},{"harga":"5000"},null]']) {
  const h = daftarBarang(JSON.parse(isi));
  if (h.ok) console.log("diterima:", h.data.length, "barang");
  else console.log("ditolak:\\n  " + h.salah.join("\\n  "));
}`,
      keluaran: `diterima: 1 barang
ditolak:
  barang[0].nama harus teks
  barang[0].harga harus angka
  barang[1].nama harus teks
  barang[1].harga harus angka
  barang[2].nama harus teks
  barang[2].harga harus angka`,
      catatan: `**Untuk formulir, kumpulkan semuanya.** Pengguna kesal kalau memperbaiki satu isian, mengirim, lalu ditolak lagi untuk isian berikutnya.

**\`Hasil\` adalah discriminated union.** Kamu tidak bisa membaca \`data\` sebelum memeriksa \`ok\`, jadi kegagalannya tidak bisa terlewat.`
    },
    {
      petunjuk: 'Periksa `versi` dulu. Yang tidak punya `versi` berarti versi 1.',
      bahasa: 'ts',
      kode: `interface ProfilV2 { versi: 2; namaDepan: string; namaBelakang: string }

function baca(x: unknown): ProfilV2 {
  if (typeof x !== "object" || x === null) throw new Error("profil rusak");
  if ("versi" in x) {
    if (x.versi === 2 && "namaDepan" in x && "namaBelakang" in x &&
        typeof x.namaDepan === "string" && typeof x.namaBelakang === "string") {
      return { versi: 2, namaDepan: x.namaDepan, namaBelakang: x.namaBelakang };
    }
    throw new Error("versi " + String(x.versi) + " tidak dikenal");
  }
  if ("nama" in x && typeof x.nama === "string") {
    const [depan = "", ...lain] = x.nama.split(" ");
    return { versi: 2, namaDepan: depan, namaBelakang: lain.join(" ") };
  }
  throw new Error("profil rusak");
}

const simpanan: unknown[] = [
  { nama: "Budi" },
  { nama: "Ani Sri Lestari" },
  { versi: 2, namaDepan: "Dewi", namaBelakang: "Ayu" },
  { versi: 3 },
];
for (const s of simpanan) {
  try {
    const p = baca(s);
    console.log(\`depan "\${p.namaDepan}", belakang "\${p.namaBelakang}"\`);
  } catch (e) {
    console.log("galat:", (e as Error).message);
  }
}`,
      keluaran: `depan "Budi", belakang ""
depan "Ani", belakang "Sri Lestari"
depan "Dewi", belakang "Ayu"
galat: versi 3 tidak dikenal`,
      catatan: `**Sisa programnya hanya mengenal versi 2.** Pengetahuan tentang versi lama terkurung di satu fungsi.

**Versi yang lebih baru dari aplikasinya ditolak,** bukan ditebak. Itu terjadi kalau pengguna membuka tab lama setelah aplikasinya diperbarui.

**Tidak semua orang punya nama belakang,** jadi teks kosong di sana wajar. Memaksa pengguna mengisinya adalah kesalahan rancangan, bukan kesalahan data.`
    }
  ]
});

TOPICS.push({
  id: 'ts-async',

  judul: 'Promise, async/await & Galat',

  kategori: 'typescript',

  tag: ['typescript', 'promise', 'async', 'await', 'catch', 'unknown', 'promise.all', 'race condition'],

  ringkas: 'Promise<number> bukan number. TypeScript menangkap await yang terlupa di sebagian besar tempat, tetapi tidak di semua tempat.',

  fungsi: `**Menunggu jawaban dari luar tanpa membekukan halaman, dan tetap tahu apa yang bisa gagal.**

Terpakai di:

- **Mengambil data** — \`fetch\` ke server
- **Membaca berkas** — di Node.js
- **Sandi dan enkripsi** — \`crypto.subtle\` selalu asinkron
- **Pencarian sambil mengetik** — jawaban lama bisa datang belakangan`,

  feynman: {
    inti: `Kamu memesan makanan dan diberi **alat yang akan bergetar**. Alat itu bukan makanan. Kamu tidak bisa memakannya, dan alatnya selalu ada di tanganmu, baik makanannya jadi maupun habis.

\`Promise\` adalah alat itu. \`await\` berarti menunggu sampai bergetar, lalu mengambil makanannya.

Kesalahan yang paling sering: memeriksa "apakah aku memegang sesuatu?" padahal maksudnya "apakah makanannya sudah ada?". Alatnya selalu ada, jadi jawabannya selalu ya.

TypeScript menulis di alatnya "**akan** menjadi nasi goreng". Kalau kamu mencoba memakannya, kamu ditegur.`,
    istilah: [
      {
        awam: 'alat yang akan bergetar',
        teknis: '`Promise<T>`'
      },
      {
        awam: 'menunggu lalu mengambil isinya',
        teknis: '`await`'
      },
      {
        awam: 'pesan tiga hal sekaligus',
        teknis: '`Promise.all`'
      },
      {
        awam: 'pesan tiga hal, terima yang berhasil saja',
        teknis: '`Promise.allSettled`'
      },
      {
        awam: 'pesanan yang dibiarkan tanpa ditunggu',
        teknis: 'floating promise'
      },
      {
        awam: 'yang datang belakangan padahal dipesan duluan',
        teknis: 'race condition'
      }
    ],
    uji: [
      'Kenapa `if (periksa())` selalu benar kalau `periksa` asinkron?',
      'Kenapa galat di `catch` bertipe `unknown`?',
      'Kapan `await` di dalam perulangan justru tepat?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menunggu beberapa pekerjaan, menangani yang gagal, dan mengabaikan jawaban yang sudah kedaluwarsa.',
    alat: [
      'Halaman Coba kode, yang mendukung `await` di tingkat teratas',
      'ESLint dengan aturan `no-floating-promises`, untuk yang tidak tertangkap kompilator'
    ],
    langkah: [
      {
        judul: 'Tulis tipe hasilnya',
        isi: '`async function ambil(): Promise<Barang[]>`.'
      },
      {
        judul: 'Tunggu dengan await',
        isi: 'Kalau ada pesan yang menyebut `Promise<...>`, biasanya `await`-nya terlupa.'
      },
      {
        judul: 'Jalankan bersamaan kalau tidak saling bergantung',
        isi: '`Promise.all`.'
      },
      {
        judul: 'Persempit galatnya',
        isi: '`e instanceof Error` sebelum membaca pesannya.'
      },
      {
        judul: 'Tandai permintaannya',
        isi: 'Nomor urut, supaya jawaban lama bisa dibuang.'
      }
    ],
    cek: [
      'Setiap pemanggilan fungsi asinkron ditunggu, atau sengaja ditandai `void`',
      '`catch` tidak langsung membaca `e.message`',
      'Tidak ada `await` di perulangan untuk pekerjaan yang tidak saling bergantung',
      'Hasil pencarian selalu milik kata kunci terakhir'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — empat yang ditegur, satu yang lolos',

  konsep: `
**Menunggu beberapa hal**

| Cara | Kalau satu gagal | Kapan dipakai |
|---|---|---|
| \`await\` satu per satu | berhenti di situ | langkah berikutnya butuh hasil sebelumnya |
| \`Promise.all\` | langsung gagal semua | semuanya wajib ada |
| \`Promise.allSettled\` | yang lain tetap lanjut | yang berhasil tetap berguna |
| \`Promise.race\` | ikut yang pertama selesai | batas waktu |

**Promise.all mengingat urutannya**

\`const [nama, harga] = await Promise.all([ambilNama(), ambilHarga()])\` memberi \`string\` dan \`number\`, sesuai letaknya. Urutan hasilnya mengikuti urutan pemesanan, bukan urutan selesai.

**Galat tidak punya tipe**

TypeScript tidak punya cara menuliskan "fungsi ini bisa melempar X", berbeda dengan Java. Kalau kegagalannya **wajar** (stok habis, nama sudah dipakai), kembalikan sebagai union: \`{ ok: true, ... } | { ok: false, sebab: "habis" }\`. Simpan \`throw\` untuk hal yang memang tidak terduga.

**async selalu mengembalikan Promise**

\`async function f() { return 5; }\` bertipe \`Promise<number>\`. Sekali satu fungsi menjadi asinkron, pemanggilnya ikut asinkron.
`,

  logicSyntax: [
    {
      bahasa: 'ts',
      kode: `declare function acak(teks: string): Promise<string>;

async function cocok(sandi: string, tersimpan: string): Promise<boolean> {
  return acak(sandi) === tersimpan;
}
async function ambil(): Promise<number[]> {
  return [80, 75];
}

console.log(ambil().length);
if (cocok("a", "b")) console.log("boleh masuk");

try {
  await ambil();
} catch (e) {
  console.log(e.message);
}
ambil();

/* main.ts:4:10 - error TS2367: This comparison appears to be unintentional because the types 'Promise<string>' and 'string' have no overlap.
main.ts:10:21 - error TS2339: Property 'length' does not exist on type 'Promise<number[]>'.
main.ts:11:5 - error TS2801: This condition will always return true since this 'Promise<boolean>' is always defined.
main.ts:16:15 - error TS18046: 'e' is of type 'unknown'. */`,
      penjelasan: `
**Pesan ketiga layak diingat.** Di JavaScript, \`if (cocok("a", "b"))\` selalu benar, jadi **semua orang boleh masuk**. Tidak ada galat, tidak ada tanda.

**Baris terakhir tidak ditegur.** \`ambil();\` tanpa \`await\` sah menurut kompilator. Kalau gagal, galatnya tidak masuk ke \`catch\` mana pun. Untuk ini kamu butuh ESLint.

**Bagian 1**: yang dipegang adalah janjinya, bukan angkanya.

**Bagian 2**: perhatikan urutan mulai dan selesainya. Bersamaan berarti semuanya berangkat dulu.

**Bagian 3**: \`allSettled\` tidak pernah gagal. Setiap hasilnya discriminated union dengan penanda \`status\`.

**Bagian 4**: yang dilempar bisa apa saja, bahkan teks. Karena itu \`e\` bertipe \`unknown\`.

**Bagian 5**: jawaban untuk "ko" datang setelah "kopi". Tanpa nomor urut, layarnya menampilkan hasil yang salah.
`
    }
  ],

  kode: {
    ts: `const tunda = (ms: number) => new Promise<void>((selesai) => setTimeout(selesai, ms));

const HARGA: Record<string, number> = { kopi: 18000, teh: 5000, roti: 15000 };

async function ambilHarga(nama: string, ms = 10): Promise<number> {
  await tunda(ms);
  const harga = HARGA[nama];
  if (harga === undefined) throw new Error(nama + " tidak dijual");
  return harga;
}

console.log("1) Janji bukan isinya");
const janji = ambilHarga("kopi");
console.log("   tanpa await:", janji instanceof Promise);
console.log("   dengan await:", await janji);

console.log("\\n2) Satu per satu, lalu bersamaan");
const catat: string[] = [];
async function kerja(nama: string, ms: number): Promise<string> {
  catat.push("mulai " + nama);
  await tunda(ms);
  catat.push("selesai " + nama);
  return nama.toUpperCase();
}
await kerja("a", 30);
await kerja("b", 5);
console.log("  ", catat.splice(0).join(", "));
const hasil = await Promise.all([kerja("a", 40), kerja("b", 5)]);
console.log("  ", catat.splice(0).join(", "));
console.log("   urutan hasilnya tetap:", hasil.join(", "));

console.log("\\n3) Yang gagal tidak merusak yang berhasil");
const semua = await Promise.allSettled(["teh", "sate", "roti"].map((n) => ambilHarga(n)));
for (const s of semua) {
  console.log("  ", s.status === "fulfilled" ? s.value : "gagal: " + (s.reason as Error).message);
}

console.log("\\n4) Yang tertangkap belum tentu Error");
function pesan(e: unknown): string {
  return e instanceof Error ? e.message : "bukan Error: " + String(e);
}
for (const coba of [() => ambilHarga("sate"), async () => { throw "teks saja"; }]) {
  try {
    await coba();
  } catch (e) {
    console.log("  ", pesan(e));
  }
}

console.log("\\n5) Jawaban lama yang datang belakangan");
let layar = "";
let terakhir = 0;
async function cari(kata: string, ms: number, jaga: boolean): Promise<void> {
  const nomor = ++terakhir;
  await tunda(ms);
  if (jaga && nomor !== terakhir) return; // sudah ada pencarian yang lebih baru
  layar = "hasil untuk " + kata;
}
await Promise.all([cari("ko", 40, false), cari("kopi", 5, false)]);
console.log("   tanpa penjaga :", layar);
await Promise.all([cari("ko", 40, true), cari("kopi", 5, true)]);
console.log("   dengan penjaga:", layar);`
  },

  output: `1) Janji bukan isinya
   tanpa await: true
   dengan await: 18000

2) Satu per satu, lalu bersamaan
   mulai a, selesai a, mulai b, selesai b
   mulai a, mulai b, selesai b, selesai a
   urutan hasilnya tetap: A, B

3) Yang gagal tidak merusak yang berhasil
   5000
   gagal: sate tidak dijual
   15000

4) Yang tertangkap belum tentu Error
   sate tidak dijual
   bukan Error: teks saja

5) Jawaban lama yang datang belakangan
   tanpa penjaga : hasil untuk ko
   dengan penjaga: hasil untuk kopi`,

  proyek: [
    {
      nama: 'Satu await yang memisahkan "sandi salah" dan "semua ditolak" (SiPanitia)',
      isi: `Fungsi masuk di SiPanitia mengacak sandi yang diketik, lalu membandingkannya:

- \`if (!u || u.kata_sandi_hash !== (await sha256(sandi))) { ... }\`

\`sha256\` asinkron, karena \`crypto.subtle\` di peramban memang begitu. Aku menghapus \`await\`-nya di salinan untuk melihat apa yang terjadi. Kompilator langsung menolak:

*This comparison appears to be unintentional because the types 'string' and 'Promise<string>' have no overlap.*

Di JavaScript biasa, baris itu berjalan tanpa keluhan. Teks tidak pernah sama dengan janji, jadi **semua orang ditolak**, dengan pesan "Email atau kata sandi salah" yang terlihat wajar. Aku mungkin akan mencari kesalahannya di fungsi pengacaknya, di basis datanya, atau di jariku sendiri.

Yang lebih menakutkan adalah kebalikannya. Kalau pemeriksaannya ditulis sebagai \`if (cocok(...))\`, tanpa \`await\` semua orang **diterima**.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Lupa `await` di dalam `if`',
      kenapa: 'Janjinya selalu dianggap benar.',
      benar: 'Baca pesan yang menyebut `Promise`, dan tunggu dulu.'
    },
    {
      salah: 'Memakai `await` di perulangan untuk hal yang tidak saling bergantung',
      kenapa: 'Sepuluh permintaan berjalan satu per satu.',
      benar: 'Kumpulkan, lalu `Promise.all`.'
    },
    {
      salah: 'Memakai `forEach` dengan fungsi asinkron',
      kenapa: '`forEach` tidak menunggu, dan galatnya hilang.',
      benar: 'Pakai `for...of` atau `Promise.all(data.map(...))`.'
    },
    {
      salah: 'Membaca `e.message` langsung di `catch`',
      kenapa: 'Yang dilempar bisa bukan `Error`.',
      benar: 'Periksa `e instanceof Error`.'
    }
  ],

  analogi: 'Mesin cuci umum. Memasukkan tiga mesin sekaligus lalu menunggu sekali jauh lebih cepat daripada menunggu satu mesin selesai baru mengisi yang berikutnya. Kecuali cucian kedua butuh air sabun dari cucian pertama.',

  latihan: [
    'Kode ini mencetak "selesai" sebelum isinya: `[1, 2, 3].forEach(async (n) => { await tunda(10); console.log(n); }); console.log("selesai");`. Perbaiki dengan dua cara: berurutan dan bersamaan.',
    'Tulis `denganBatas(janji, ms)` yang gagal kalau pekerjaannya lebih lama dari `ms`.',
    'Tulis `cobaLagi(kerja, kali)` yang mengulang kalau gagal, dan melempar galat terakhir kalau semuanya gagal.',
    'Tulis `beli(nama, jumlah)` yang mengembalikan union, bukan melempar galat, untuk "tidak dijual" dan "stok kurang".'
  ],

  kunci: [
    {
      petunjuk: '`forEach` membuang apa pun yang dikembalikan fungsinya, termasuk janjinya. Pakai yang mengembalikan sesuatu, atau perulangan biasa.',
      bahasa: 'ts',
      kode: `const tunda = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
async function cetak(n: number): Promise<void> {
  await tunda(40 - n * 10); // 1 paling lama
  console.log("  isi", n);
}

console.log("berurutan:");
for (const n of [1, 2, 3]) await cetak(n);

console.log("bersamaan:");
await Promise.all([1, 2, 3].map(cetak));

console.log("selesai");`,
      keluaran: `berurutan:
  isi 1
  isi 2
  isi 3
bersamaan:
  isi 3
  isi 2
  isi 1
selesai`,
      catatan: `**Lihat urutannya.** Berurutan: 1, 2, 3, karena yang berikutnya menunggu. Bersamaan: 3, 2, 1, karena yang tercepat tercetak lebih dulu. Keduanya selesai sebelum kata "selesai".

**Pilih berurutan** kalau urutannya penting, atau kalau servernya tidak boleh dibanjiri permintaan.

**Kompilator tidak menegur \`forEach(async ...)\`.** Fungsi yang mengembalikan janji boleh dipakai di tempat yang tidak meminta apa-apa. Lagi-lagi ESLint yang menangkapnya.`
    },
    {
      petunjuk: '`Promise.race` mengikuti yang pertama selesai. Buat pesaing yang gagal setelah `ms`. Jangan lupa mematikan pewaktunya.',
      bahasa: 'ts',
      kode: `const tunda = <T>(ms: number, isi: T) => new Promise<T>((r) => setTimeout(() => r(isi), ms));

async function denganBatas<T>(janji: Promise<T>, ms: number): Promise<T> {
  let pewaktu = 0 as unknown as ReturnType<typeof setTimeout>;
  const batas = new Promise<never>((_, tolak) => {
    pewaktu = setTimeout(() => tolak(new Error(\`lebih dari \${ms} ms\`)), ms);
  });
  try {
    return await Promise.race([janji, batas]);
  } finally {
    clearTimeout(pewaktu);
  }
}

console.log(await denganBatas(tunda(5, "cepat"), 200));
try {
  await denganBatas(tunda(300, "lambat"), 20);
} catch (e) {
  console.log("galat:", (e as Error).message);
}`,
      keluaran: `cepat
galat: lebih dari 20 ms`,
      catatan: `**\`Promise<never>\`** berarti janji ini tidak pernah berhasil. Karena itu tipe hasil \`race\` tetap \`T\`.

**Pekerjaan aslinya tidak berhenti.** Kita hanya berhenti menunggu. Untuk benar-benar membatalkan \`fetch\`, serahkan \`signal: AbortSignal.timeout(ms)\`.

**\`return await\` di sini perlu.** Tanpa \`await\`, \`finally\` berjalan sebelum balapannya selesai, dan pewaktunya mati terlalu cepat.`
    },
    {
      petunjuk: '`kerja` harus berupa fungsi, bukan janji. Janji yang sudah gagal tidak bisa dicoba lagi.',
      bahasa: 'ts',
      kode: `const tunda = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

async function cobaLagi<T>(kerja: () => Promise<T>, kali: number): Promise<T> {
  let galat: unknown;
  for (let i = 1; i <= kali; i++) {
    try {
      return await kerja();
    } catch (e) {
      galat = e;
      console.log(\`  percobaan \${i} gagal: \${(e as Error).message}\`);
      if (i < kali) await tunda(5 * 2 ** i); // makin lama makin sabar
    }
  }
  throw galat;
}

let ke = 0;
const kadang = async () => {
  if (++ke < 3) throw new Error("server sibuk");
  return "berhasil di percobaan " + ke;
};
console.log(await cobaLagi(kadang, 5));
try {
  await cobaLagi(async () => { throw new Error("mati total"); }, 2);
} catch (e) {
  console.log("menyerah:", (e as Error).message);
}`,
      keluaran: `  percobaan 1 gagal: server sibuk
  percobaan 2 gagal: server sibuk
berhasil di percobaan 3
  percobaan 1 gagal: mati total
  percobaan 2 gagal: mati total
menyerah: mati total`,
      catatan: `**Di sini \`await\` di dalam perulangan memang tepat.** Percobaan kedua hanya perlu kalau yang pertama gagal.

**Jedanya dilipatgandakan.** Server yang sibuk tidak terbantu kalau semua orang langsung mencoba lagi bersamaan.

**Jangan mengulang semua jenis galat.** "Sandi salah" tidak akan menjadi benar di percobaan ketiga. Dan pekerjaan yang mengubah data, seperti membayar, bisa terjadi dua kali.`
    },
    {
      petunjuk: 'Tiga bentuk hasil dengan satu penanda. Pemanggilnya memakai `switch`.',
      bahasa: 'ts',
      kode: `type HasilBeli =
  | { jenis: "berhasil"; total: number }
  | { jenis: "tidakDijual" }
  | { jenis: "kurang"; sisa: number };

const rak = new Map([
  ["kopi", { harga: 18000, stok: 3 }],
  ["teh", { harga: 5000, stok: 0 }],
]);

async function beli(nama: string, jumlah: number): Promise<HasilBeli> {
  const b = rak.get(nama);
  if (!b) return { jenis: "tidakDijual" };
  if (b.stok < jumlah) return { jenis: "kurang", sisa: b.stok };
  b.stok -= jumlah;
  return { jenis: "berhasil", total: b.harga * jumlah };
}

function kabar(h: HasilBeli): string {
  switch (h.jenis) {
    case "berhasil":
      return "dibayar " + h.total;
    case "tidakDijual":
      return "maaf, tidak ada di menu";
    case "kurang":
      return h.sisa === 0 ? "habis" : "tinggal " + h.sisa;
  }
}

for (const [nama, n] of [["kopi", 2], ["kopi", 2], ["teh", 1], ["sate", 1]] as const) {
  console.log(nama, n, "->", kabar(await beli(nama, n)));
}`,
      keluaran: `kopi 2 -> dibayar 36000
kopi 2 -> tinggal 1
teh 1 -> habis
sate 1 -> maaf, tidak ada di menu`,
      catatan: `**Kegagalannya terlihat di tipe.** Pemanggil tidak bisa membaca \`total\` sebelum memeriksa, dan jenis kegagalan baru akan ditagih kompilator.

**Kehabisan stok bukan kecelakaan,** jadi tidak perlu \`throw\`. Yang pantas dilempar misalnya basis datanya tidak bisa dihubungi.

**\`as const\`** membuat pasangan di perulangan itu tetap "teks lalu angka". Tanpa itu, keduanya dianggap "teks atau angka".`
    }
  ]
});

TOPICS.push({
  id: 'ts-proyek',

  judul: 'tsconfig, Pengujian & Proyek Kecil',

  kategori: 'typescript',

  tag: ['typescript', 'tsconfig', 'strict', 'pengujian', 'proyek', 'node test', 'eslint', 'state machine'],

  ringkas: 'Setelan yang ketat sejak hari pertama, penguji yang dijalankan otomatis, dan satu proyek kecil: papan tugas panitia yang tidak bisa melompati langkah.',

  fungsi: `**Menyusun proyek TypeScript yang tetap bisa dipercaya setelah ditinggal sebulan.**

Terpakai di:

- **Proyek kelompok** — aturan yang sama di setiap laptop
- **Pemeriksaan otomatis** — tipe dan pengujian sebelum digabung
- **Aturan bisnis** — urutan langkah yang tidak boleh dilompati
- **Pindah dari JavaScript** — sedikit demi sedikit, per berkas`,

  feynman: {
    inti: `Palang pintu kereta. Palangnya bukan tanda bahwa masinisnya bodoh. Palang ada karena semua orang bisa lengah, dan kereta tidak bisa berhenti mendadak.

Proyek TypeScript punya tiga palang. **Tipe** menjaga bentuk datanya. **Pengujian** menjaga perilakunya. **Aturan penulisan** menjaga kebiasaan yang rawan.

Satu palang tidak cukup. Tipe tidak tahu bahwa diskon 90% itu salah ketik, dan pengujian tidak tahu bagian yang lupa kamu uji. Bersama-sama, lubangnya jarang berada di tempat yang sama.`,
    istilah: [
      {
        awam: 'lembar aturan proyek',
        teknis: '`tsconfig.json`'
      },
      {
        awam: 'semua pemeriksaan ketat sekaligus',
        teknis: '`strict`'
      },
      {
        awam: 'palang untuk perilaku',
        teknis: 'pengujian (unit test)'
      },
      {
        awam: 'palang untuk kebiasaan',
        teknis: 'linter (ESLint)'
      },
      {
        awam: 'langkah yang hanya boleh dari tempat tertentu',
        teknis: 'state machine'
      },
      {
        awam: 'palang yang turun sendiri',
        teknis: 'CI'
      }
    ],
    uji: [
      'Kesalahan apa yang lolos dari tipe tetapi tertangkap pengujian?',
      'Kenapa aturan urutan ditulis sebagai data, bukan deretan `if`?',
      'Apa langkah pertama memindahkan proyek JavaScript lama?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memulai proyek TypeScript dari folder kosong, lengkap dengan pemeriksaan dan pengujian.',
    alat: [
      'Node.js 22.18 atau lebih baru, yang sudah punya penguji bawaan',
      '`npm install -D typescript @types/node`',
      'GitHub Actions, kalau proyeknya di GitHub'
    ],
    langkah: [
      {
        judul: 'Buat folder dan pasang alatnya',
        isi: '`npm init -y`, lalu `npm install -D typescript @types/node`.'
      },
      {
        judul: 'Tulis tsconfig.json',
        isi: 'Mulai dari yang ketat. Melonggarkan nanti lebih mudah daripada mengetatkan.'
      },
      {
        judul: 'Pisahkan aturan dari tampilan',
        isi: 'Aturan berupa fungsi murni, supaya bisa diuji tanpa peramban.'
      },
      {
        judul: 'Tulis pengujiannya',
        isi: 'Yang berhasil, yang ditolak, dan yang di perbatasan.'
      },
      {
        judul: 'Satukan perintahnya',
        isi: '`"periksa": "tsc --noEmit && node --test"` di `package.json`.'
      }
    ],
    cek: [
      'Pemeriksaan tipe dan pengujian berjalan dengan satu perintah',
      'Aturan urutannya tertulis di satu tempat',
      'Setiap galat yang pernah terjadi punya satu pengujian',
      'Folder `node_modules` tidak ikut dikirim ke GitHub'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — yang dijaga tipe, dan yang tidak',

  konsep: `
**Isi \`tsconfig.json\` yang kuanjurkan**

| Setelan | Gunanya |
|---|---|
| \`"strict": true\` | semua pemeriksaan dasar. Sejak versi 6 sudah bawaan |
| \`"noUncheckedIndexedAccess": true\` | hasil \`daftar[i]\` mungkin kosong |
| \`"noEmit": true\` | hanya memeriksa, tidak menulis berkas |
| \`"erasableSyntaxOnly": true\` | menolak tulisan yang tidak bisa dijalankan Node.js |
| \`"module": "nodenext"\` | aturan \`import\` yang sama dengan Node.js |

**Yang dijaga masing-masing palang**

| Kesalahan | Tipe | Pengujian | Linter |
|---|---|---|---|
| salah ketik nama kolom | ya | mungkin | tidak |
| rumus keliru | tidak | ya | tidak |
| lupa \`await\` tanpa memakai hasilnya | tidak | mungkin | ya |
| status baru belum ditangani | ya | tidak | tidak |

**Memindahkan proyek JavaScript**

- Nyalakan \`allowJs\` dan \`checkJs\`, lalu lihat temuannya tanpa mengubah kode
- Ganti nama satu berkas menjadi \`.ts\`, mulai dari yang tidak mengimpor siapa-siapa
- Perbaiki yang menyebut \`null\` lebih dulu
- Jangan memakai \`any\` untuk mempercepat. \`unknown\` memaksa pekerjaan itu selesai

**Aturan sebagai data**

Tabel \`BOLEH\` bisa dibaca siapa saja, bisa ditampilkan sebagai gambar, dan bisa dipakai layar untuk menyembunyikan tombol yang tidak berlaku. Deretan \`if\` tidak bisa.
`,

  logicSyntax: [
    {
      bahasa: 'ts',
      kode: `type Status = "belum" | "dikerjakan" | "selesai";
type Jenis = "mulai" | "selesaikan" | "revisi";

const BOLEH: Record<Status, readonly Jenis[]> = {
  belum: ["mulai"],
  dikerjakan: ["selesaikan", "batalkan"],
};

interface Tugas { readonly judul: string; status: Status }
const t: Tugas = { judul: "Pesan aula", status: "Selesai" };
t.judul = "Pesan gedung";

const diskon = 90; // maksudnya 9
const total = 100000 - 100000 * (diskon / 100);

/* main.ts:6:30 - error TS2322: Type '"batalkan"' is not assignable to type 'Jenis'.
main.ts:10:41 - error TS2820: Type '"Selesai"' is not assignable to type 'Status'. Did you mean '"selesai"'?
main.ts:11:3 - error TS2540: Cannot assign to 'judul' because it is a read-only property. */`,
      penjelasan: `
Tiga pesan: aksi yang tidak dikenal, huruf besar yang salah, dan judul yang tidak boleh diganti.

**Sebenarnya ada yang keempat:** \`selesai\` belum punya aturan. Pesannya baru muncul setelah "batalkan" diperbaiki. Jadi periksa lagi setiap kali selesai memperbaiki.

**Diskonnya tidak ditegur.** Angkanya sah, hanya maksudnya yang salah. Itu tugas pengujian.

**Bagian 1**: tugas berjalan dari belum, dikerjakan, sampai selesai, dan setiap langkahnya tercatat.

**Bagian 2**: langkah yang melompat ditolak, dengan pesan yang menyebut apa yang boleh.

**Bagian 3**: penguji kecil buatan sendiri, supaya cara kerjanya terlihat. Di proyek sungguhan, pakai \`node:test\`.

**Penguji kelima sengaja dibuat gagal,** supaya kamu melihat seperti apa bentuk laporannya.
`
    }
  ],

  kode: {
    ts: `// ---------- aturan ----------
type Status = "belum" | "dikerjakan" | "selesai";
type Aksi =
  | { jenis: "mulai" }
  | { jenis: "selesaikan"; bukti: string }
  | { jenis: "revisi"; catatan: string };

interface Tugas {
  readonly judul: string;
  readonly status: Status;
  readonly riwayat: readonly string[];
}

const BOLEH: Record<Status, readonly Aksi["jenis"][]> = {
  belum: ["mulai"],
  dikerjakan: ["selesaikan"],
  selesai: ["revisi"],
};

const buat = (judul: string): Tugas => ({ judul, status: "belum", riwayat: [] });

function lakukan(t: Tugas, a: Aksi): Tugas {
  if (!BOLEH[t.status].includes(a.jenis)) {
    throw new Error(\`tugas "\${t.status}" hanya boleh: \${BOLEH[t.status].join(", ")}\`);
  }
  const lanjut = (status: Status, catatan: string): Tugas => ({
    ...t, status, riwayat: [...t.riwayat, catatan],
  });
  switch (a.jenis) {
    case "mulai":
      return lanjut("dikerjakan", "dimulai");
    case "selesaikan":
      if (!a.bukti.trim()) throw new Error("bukti wajib diisi");
      return lanjut("selesai", "bukti: " + a.bukti);
    case "revisi":
      return lanjut("dikerjakan", "revisi: " + a.catatan);
  }
}

// ---------- penguji kecil ----------
let lolos = 0;
let gagal = 0;
function uji(nama: string, isi: () => void): void {
  try {
    isi();
    lolos++;
    console.log("   ok    ", nama);
  } catch (e) {
    gagal++;
    console.log("   GAGAL ", nama, "->", (e as Error).message);
  }
}
function sama<T>(didapat: T, harapan: T): void {
  const [a, b] = [JSON.stringify(didapat), JSON.stringify(harapan)];
  if (a !== b) throw new Error(\`didapat \${a}, seharusnya \${b}\`);
}
function menolak(isi: () => unknown, pesan: RegExp): void {
  try {
    isi();
  } catch (e) {
    if (pesan.test((e as Error).message)) return;
    throw e;
  }
  throw new Error("seharusnya ditolak");
}

// ---------- pemakaian ----------
console.log("1) Perjalanan satu tugas");
const langkah: Aksi[] = [
  { jenis: "mulai" },
  { jenis: "selesaikan", bukti: "foto aula" },
  { jenis: "revisi", catatan: "tanggalnya salah" },
  { jenis: "selesaikan", bukti: "surat baru" },
];
const akhir = langkah.reduce(lakukan, buat("Pesan aula"));
console.log("  ", akhir.status, "|", akhir.riwayat.join(" > "));

console.log("\\n2) Melompat ditolak");
try {
  lakukan(buat("Cetak poster"), { jenis: "selesaikan", bukti: "x" });
} catch (e) {
  console.log("  ", (e as Error).message);
}

console.log("\\n3) Pengujian");
const baru = buat("Uji");
const jalan = lakukan(baru, { jenis: "mulai" });
uji("mulai mengubah status", () => sama(jalan.status, "dikerjakan"));
uji("tugas lama tidak berubah", () => sama(baru.status, "belum"));
uji("bukti kosong ditolak", () => menolak(() => lakukan(jalan, { jenis: "selesaikan", bukti: " " }), /bukti/));
uji("mulai dua kali ditolak", () => menolak(() => lakukan(jalan, { jenis: "mulai" }), /hanya boleh/));
uji("sengaja salah", () => sama(jalan.riwayat, []));
console.log("  ", lolos, "lolos,", gagal, "gagal");`
  },

  output: `1) Perjalanan satu tugas
   selesai | dimulai > bukti: foto aula > revisi: tanggalnya salah > bukti: surat baru

2) Melompat ditolak
   tugas "belum" hanya boleh: mulai

3) Pengujian
   ok     mulai mengubah status
   ok     tugas lama tidak berubah
   ok     bukti kosong ditolak
   ok     mulai dua kali ditolak
   GAGAL  sengaja salah -> didapat ["dimulai"], seharusnya []
   4 lolos, 1 gagal`,

  proyek: [
    {
      nama: 'Aturan yang hanya dijaga oleh layar (SiPanitia)',
      isi: `Papan tugas SiPanitia punya tiga status: Belum Mulai, Dikerjakan, Selesai. Fungsi \`ubahStatusTugas\` memeriksa satu hal penting dengan benar: tugas tidak bisa ditandai Selesai tanpa tautan bukti.

Yang tidak diperiksa adalah **urutannya**. Fungsi itu menerima status apa saja dari status apa saja. Tugas yang belum dimulai bisa langsung Selesai, dan pilihannya memang tersedia di layar. Mungkin itu disengaja, mungkin terlupa. Dari kodenya aku tidak bisa membedakannya, dan itulah masalahnya. Tabel \`BOLEH\` memaksa keputusannya ditulis.

Ada satu temuan lagi yang membuatku tersenyum. Di fungsi penetapan hasil ada baris ini:

- \`status: diumumkan(k) ? 'Diterima' : 'Diterima'\`

Kedua cabangnya sama. Tipenya sah, programnya benar, dan tidak ada yang sadar ada satu keputusan yang ternyata tidak memutuskan apa-apa. Pemeriksa tipe tidak membaca maksudmu. Untuk yang ini, mata temanmu saat meninjau kode masih yang terbaik.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mematikan `strict` karena pesannya banyak',
      kenapa: 'Yang hilang justru pemeriksaan yang paling berguna.',
      benar: 'Biarkan menyala, dan perbaiki per berkas.'
    },
    {
      salah: 'Merasa tidak perlu menguji karena sudah memakai TypeScript',
      kenapa: 'Tipe tidak memeriksa rumus dan urutan.',
      benar: 'Uji aturan bisnisnya.'
    },
    {
      salah: 'Menaruh aturan di dalam tampilan',
      kenapa: 'Tidak bisa diuji tanpa peramban, dan bisa dilewati dari tempat lain.',
      benar: 'Pindahkan ke fungsi murni.'
    },
    {
      salah: 'Hanya menguji yang berhasil',
      kenapa: 'Bug biasanya tinggal di yang seharusnya ditolak.',
      benar: 'Untuk setiap aturan, tulis satu yang melanggarnya.'
    }
  ],

  analogi: 'Tiga lapis keju Swiss. Setiap lapis berlubang, tetapi letak lubangnya berbeda. Ditumpuk, hampir tidak ada yang tembus. Tipe, pengujian, dan mata temanmu adalah tiga lapis itu.',

  latihan: [
    'Tulis `tsconfig.json` dan `package.json` untuk proyek Node.js kecil, dengan satu perintah untuk memeriksa tipe dan menjalankan pengujian.',
    'Tambahkan status "dibatalkan": boleh dari "belum" dan "dikerjakan", dan tidak bisa kembali. Ikuti pesan kompilatornya.',
    'Pakai tabel `BOLEH` untuk menampilkan tombol yang berlaku, dan buktikan tidak ada status yang buntu selain yang disengaja.',
    'Tulis fungsi `diskon(harga, persen)` beserta pengujian yang akan menangkap salah ketik 90 untuk 9.'
  ],

  kunci: [
    {
      petunjuk: '`tsc --noEmit` dulu, baru `node --test`. Sambungkan dengan `&&` supaya yang kedua hanya berjalan kalau yang pertama bersih.',
      jawab: '**Tiga berkas,** lalu jalankan `npm run periksa`:',
      bahasa: 'teks',
      kode: `// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "erasableSyntaxOnly": true,
    "verbatimModuleSyntax": true,
    "allowImportingTsExtensions": true,
    "module": "nodenext",
    "types": ["node"],
    "noEmit": true
  },
  "include": ["src"]
}

// package.json (bagian yang ditambah)
{
  "type": "module",
  "scripts": {
    "periksa": "tsc && node --test \\"src/**/*.test.ts\\""
  }
}

// src/papan.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { buat, lakukan } from "./papan.ts";

test("bukti kosong ditolak", () => {
  const t = lakukan(buat("Uji"), { jenis: "mulai" });
  assert.throws(() => lakukan(t, { jenis: "selesaikan", bukti: "" }), /bukti/);
});`,
      catatan: `**Tidak ada langkah membangun.** Node.js 22.18 ke atas menjalankan \`.ts\` langsung, dan \`tsc\` hanya memeriksa karena \`noEmit\`.

**\`"types": ["node"]\` perlu ditulis sejak versi 6.** Sebelumnya, semua paket \`@types\` dimuat otomatis.

**Pasang perintah yang sama di GitHub Actions,** supaya pemeriksaannya berjalan setiap kali ada yang mengirim perubahan. Halaman CI/CD di Rekayasa Perangkat Lunak menjelaskan caranya.`
    },
    {
      petunjuk: 'Ubah `Status` dan `Aksi` dulu. Kompilator akan menunjuk ke `BOLEH`, lalu ke `switch`.',
      bahasa: 'ts',
      kode: `type Status = "belum" | "dikerjakan" | "selesai" | "dibatalkan";
type Aksi =
  | { jenis: "mulai" }
  | { jenis: "selesaikan" }
  | { jenis: "batalkan"; alasan: string };

const BOLEH: Record<Status, readonly Aksi["jenis"][]> = {
  belum: ["mulai", "batalkan"],
  dikerjakan: ["selesaikan", "batalkan"],
  selesai: [],
  dibatalkan: [],
};

function lakukan(s: Status, a: Aksi): Status {
  if (!BOLEH[s].includes(a.jenis)) throw new Error(\`"\${s}" tidak bisa \${a.jenis}\`);
  switch (a.jenis) {
    case "mulai":
      return "dikerjakan";
    case "selesaikan":
      return "selesai";
    case "batalkan":
      return "dibatalkan";
  }
}

const batal: Aksi = { jenis: "batalkan", alasan: "hujan" };
for (const s of Object.keys(BOLEH) as Status[]) {
  try {
    console.log(s.padEnd(10), "->", lakukan(s, batal));
  } catch (e) {
    console.log(s.padEnd(10), "->", (e as Error).message);
  }
}`,
      keluaran: `belum      -> dibatalkan
dikerjakan -> dibatalkan
selesai    -> "selesai" tidak bisa batalkan
dibatalkan -> "dibatalkan" tidak bisa batalkan`,
      catatan: `**Urutan pesannya seperti daftar tugas.** Setelah \`Status\` ditambah, \`BOLEH\` ditagih karena "dibatalkan" belum punya aturan. Setelah \`Aksi\` ditambah, \`switch\` ditagih karena ada jalan yang tidak mengembalikan apa-apa.

**\`Object.keys(BOLEH) as Status[]\`** adalah \`as\` yang beralasan. \`Object.keys\` selalu bertipe \`string[]\`, karena objek bisa saja punya kunci tambahan. Di sini tabelnya milik kita dan tetap.`
    },
    {
      petunjuk: 'Tabel yang sama menjawab "tombol apa yang tampil". Status yang buntu adalah yang daftarnya kosong.',
      bahasa: 'ts',
      kode: `type Status = "belum" | "dikerjakan" | "selesai" | "dibatalkan";
type Jenis = "mulai" | "selesaikan" | "revisi" | "batalkan";

const BOLEH: Record<Status, readonly Jenis[]> = {
  belum: ["mulai", "batalkan"],
  dikerjakan: ["selesaikan", "batalkan"],
  selesai: ["revisi"],
  dibatalkan: [],
};
const TOMBOL: Record<Jenis, string> = {
  mulai: "Mulai kerjakan",
  selesaikan: "Tandai selesai",
  revisi: "Minta revisi",
  batalkan: "Batalkan",
};
const SENGAJA_BUNTU: readonly Status[] = ["dibatalkan"];

const semua = Object.keys(BOLEH) as Status[];
for (const s of semua) {
  console.log(s.padEnd(10), "|", BOLEH[s].map((j) => \`[\${TOMBOL[j]}]\`).join(" ") || "(tidak ada tombol)");
}
const buntu = semua.filter((s) => BOLEH[s].length === 0 && !SENGAJA_BUNTU.includes(s));
console.log(buntu.length === 0 ? "tidak ada yang buntu tanpa sengaja" : "BUNTU: " + buntu);`,
      keluaran: `belum      | [Mulai kerjakan] [Batalkan]
dikerjakan | [Tandai selesai] [Batalkan]
selesai    | [Minta revisi]
dibatalkan | (tidak ada tombol)
tidak ada yang buntu tanpa sengaja`,
      catatan: `**Layar dan aturannya tidak bisa berbeda pendapat,** karena sumbernya satu. Di SiPanitia, daftar pilihan di layar dan pemeriksaan di lapisan datanya ditulis terpisah.

**Menyembunyikan tombol bukan pengamanan.** \`lakukan\` tetap harus memeriksa. Orang bisa memanggil server tanpa lewat layarmu.`
    },
    {
      petunjuk: 'Fungsinya tidak bisa tahu kamu salah ketik. Yang bisa: batas yang wajar, dan contoh dengan jawaban yang dihitung tangan.',
      bahasa: 'ts',
      kode: `const MAKS_DISKON = 50;

function diskon(harga: number, persen: number): number {
  if (!(persen >= 0 && persen <= MAKS_DISKON)) {
    throw new RangeError(\`diskon \${persen}% di luar 0 sampai \${MAKS_DISKON}%\`);
  }
  return Math.round(harga * (1 - persen / 100));
}

const contoh: [harga: number, persen: number, hasil: number][] = [
  [100000, 9, 91000], // dihitung tangan
  [100000, 0, 100000],
  [100000, 50, 50000], // tepat di batas
  [19999, 10, 17999],
];
for (const [harga, persen, hasil] of contoh) {
  const didapat = diskon(harga, persen);
  console.log(didapat === hasil ? "ok   " : "GAGAL", harga, persen + "%", "->", didapat);
}
for (const persen of [90, -5, NaN]) {
  try {
    console.log("GAGAL", persen, "diterima:", diskon(100000, persen));
  } catch (e) {
    console.log("ok    ditolak:", (e as Error).message);
  }
}`,
      keluaran: `ok    100000 9% -> 91000
ok    100000 0% -> 100000
ok    100000 50% -> 50000
ok    19999 10% -> 17999
ok    ditolak: diskon 90% di luar 0 sampai 50%
ok    ditolak: diskon -5% di luar 0 sampai 50%
ok    ditolak: diskon NaN% di luar 0 sampai 50%`,
      catatan: `**Batas 50% adalah keputusan toko, bukan keputusan bahasa.** Tulis sebagai nama yang jelas, supaya mudah ditemukan saat aturannya berubah.

**Hasil yang diharapkan dihitung dengan tangan.** Kalau dihitung dengan rumus yang sama, pengujiannya hanya membuktikan bahwa rumusnya sama dengan dirinya sendiri.

**Uji tepat di batas.** Di sana \`<\` dan \`<=\` menunjukkan bedanya.`
    }
  ]
});
