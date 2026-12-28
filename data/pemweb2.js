/* ============================================================
   pemweb2.js — materi Pemrograman Web II (Semester 4)

   Disusun dari berkas projek sendiri di "Semester Empat/Pemweb II":
     - CPMK01: sistem klinik (DATABASE.docx, Laporan CPMK01)
       berisi skema users/patients/doctors/appointments dan
       kelas BaseModel, UserModel, PatientModel
     - CPMK02 & CPMK03: laporan lanjutan

   Bahasa yang dipakai di kelas adalah PHP dengan PDO, jadi blok
   kode di sini juga PHP -- dan benar-benar DIJALANKAN memakai
   PDO SQLite supaya hasilnya bisa dibuktikan, bukan diandaikan.

   Tiga topik tambahan (merancang REST API, kueri di aplikasi
   web, autentikasi sesi & token) disusun dari REFERENSI LUAR.
   Keterangan lengkapnya ada di kepala bagian tambahan di bawah.

   Dua topik Laravel (rute, controller & Blade; migration,
   Eloquent & validasi) disusun dari berkas kuliah sendiri yang
   sebelumnya terlewat -- keterangannya ada di kepala bagian
   Laravel di akhir berkas.
   ============================================================ */

TOPICS.push({
  id: 'pemweb2-oop-pdo',
  judul: 'PHP Berorientasi Objek & PDO',
  kategori: 'pemweb2',
  tag: ['PHP', 'OOP', 'PDO', 'inheritance', 'singleton', 'model'],
  ringkas: 'Menyusun aplikasi web sebagai kelas — dan kenapa satu kelas induk menghemat ratusan baris.',

  fungsi: `**Menyusun aplikasi web sebagai kelas, dengan akses basis data yang aman dan tidak berulang.**

Terpakai di:

- **Proyek CPMK dan tugas akhir** berbasis PHP
- **Memahami kerangka kerja** — Laravel dan CodeIgniter memakai pola yang sama
- **Menghindari pengulangan** — satu kelas induk melayani semua tabel
- **Kode yang bisa diuji** — model yang terpisah bisa diuji tanpa peramban

Yang paling menghemat: **kelas induk abstrak**. Menulis \`getAll\`, \`getById\`, dan \`delete\` sekali, lalu dipakai semua model.

Dan satu hal yang harus dipahami sejak awal: **placeholder hanya bisa menggantikan nilai, bukan nama tabel.** Karena itu nama tabel disatukan langsung — dan itu aman **hanya** kalau nilainya ditulis programmer.`,

  feynman: {
    inti: `Bayangkan restoran dengan satu dapur. Setiap pelayan tidak membangun dapur sendiri. Mereka semua memakai **dapur yang sama**, dan setiap pelayan hanya menghafal menu bagiannya. Itulah gambaran kelas induk dan kelas turunan: pekerjaan yang sama ditulis sekali di induk, dan setiap turunan hanya menambahkan yang khas miliknya.

PDO adalah cara PHP berbicara dengan database. Aturan terpentingnya: **jangan pernah menempelkan input pengguna langsung ke kalimat SQL**. Tulis kalimatnya dengan tempat kosong (\`:id\`), lalu isi tempat kosong itu terpisah. Database lalu memperlakukan isian itu sebagai **data**, bukan sebagai perintah, sehingga input jahat tidak bisa mengubah arti kuerinya.

Satu pengecualian yang perlu diingat: tempat kosong hanya untuk **nilai**. Nama tabel atau kolom tidak bisa diisi lewat tempat kosong, jadi nilainya harus datang dari kode sendiri, bukan dari pengguna.`,
    istilah: [
      { awam: 'dapur yang dipakai bersama', teknis: 'kelas induk / abstract class' },
      { awam: 'pelayan dengan menu bagiannya', teknis: 'kelas turunan (extends)' },
      { awam: 'hanya satu dapur di seluruh restoran', teknis: 'Singleton' },
      { awam: 'kalimat SQL dengan tempat kosong', teknis: 'prepared statement' },
      { awam: 'mengisi tempat kosong', teknis: 'bindParam / bindValue / execute([...])' },
      { awam: 'menyembunyikan isi dari luar', teknis: 'enkapsulasi (private / protected)' }
    ],
    uji: [
      'Kenapa prepared statement mencegah SQL injection?',
      'Kenapa nama tabel tidak bisa dijadikan placeholder?',
      'Kenapa LIMIT dan OFFSET perlu diikat sebagai integer di PDO?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya struktur model berbasis kelas dengan satu sambungan bersama dan seluruh kueri memakai prepared statement.`,
    alat: [
      'PHP 7.4 ke atas',
      'MySQL atau SQLite',
      'Composer opsional'
    ],
    langkah: [
      { judul: 'Buat sambungan Singleton',
        isi: `Kelas \`Database\` dengan \`getInstance()\` yang mengembalikan sambungan yang sama setiap kali.

Kunci konstruktornya agar privat supaya tidak bisa dibuat dari luar.

Buktikan dengan membandingkan dua hasil \`getInstance()\` memakai \`===\` — hasilnya harus benar.` },
      { judul: 'Buat BaseModel abstrak',
        isi: `Tandai \`abstract\`, dan isi dengan \`getAll\`, \`getById\`, dan \`delete\` yang memakai \`{$this->table}\`.

Buktikan ia benar-benar tidak bisa diinstansiasi: coba \`new BaseModel()\` dan pastikan ia melempar Error.` },
      { judul: 'Turunkan model per tabel',
        isi: `Tiap turunan hanya mengisi \`$this->table\` di konstruktornya, setelah memanggil \`parent::__construct()\`.

Sekarang tiga model berbeda memakai kode yang sama — dan menambah model keempat cuma butuh tiga baris.` },
      { judul: 'Pakai access modifier dengan tepat',
        isi: `- \`protected\` untuk \`$db\` dan \`$table\` — turunan perlu, luar tidak
- \`private\` untuk data sensitif seperti kata sandi

Uji dengan mencoba mengaksesnya dari luar kelas. Harus ditolak.` },
      { judul: 'Selalu pakai prepared statement untuk nilai',
        isi: `- \`$stmt = $db->prepare("SELECT * FROM t WHERE id = :id");\`
- \`$stmt->execute([':id' => $id]);\`

Untuk \`LIMIT\` dan \`OFFSET\`, pakai \`bindValue\` dengan \`PDO::PARAM_INT\` — kalau tidak, angkanya dikirim sebagai teks dan kuerinya gagal.` },
      { judul: 'Nyalakan foreign key di SQLite',
        isi: `SQLite mengabaikan foreign key kecuali dinyalakan: \`PRAGMA foreign_keys = ON;\`

Buktikan \`ON DELETE CASCADE\` bekerja: hapus satu induk dan periksa anaknya ikut hilang.

Di MySQL dengan InnoDB, ia sudah menyala secara bawaan.` },
      { judul: 'Uji model tanpa peramban',
        isi: `Tulis skrip PHP yang memanggil model-mu dari baris perintah dan mencetak hasilnya.

Kalau berhasil, model-mu benar-benar terpisah dari lapisan tampilan — dan itu bukti pemisahanmu berhasil.` }
    ],
    cek: [
      'Dua pemanggilan getInstance mengembalikan objek yang sama persis',
      'new BaseModel() ditolak dengan Error',
      'Model-mu bisa dijalankan dan diuji dari baris perintah'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa dipisah jadi kelas',

  konsep: `
Di Pemrograman Web I, kode PHP biasanya ditulis **berurutan di satu berkas**: sambungan basis data, kueri, dan HTML bercampur jadi satu.

Cara itu bekerja sampai halamannya berjumlah belasan. Sesudah itu ia **runtuh** — karena setiap halaman **mengulang** hal yang sama, dan mengubah satu hal berarti menyunting semua berkas.

**Model: satu kelas per tabel**

Gagasan pokoknya: tiap tabel basis data diwakili **satu kelas**, dan seluruh kueri yang menyentuh tabel itu **tinggal di sana**.

Di projek klinik sendiri: \`UserModel\` mengurus tabel \`users\`, \`PatientModel\` mengurus \`patients\`, \`DoctorModel\` mengurus \`doctors\`.

Akibatnya langsung terasa: kalau nama kolom berubah, kamu tahu **persis satu berkas** yang harus disunting.

**Kelas induk abstrak**

Perhatikan bahwa hampir semua model butuh operasi yang **sama persis**: ambil semua, ambil satu berdasarkan id, hapus berdasarkan id.

Menulisnya berulang di tiap model adalah **duplikasi murni**. Karena itu ada **\`BaseModel\`** — kelas induk **abstrak** yang menampung operasi bersama itu.

Kata **abstrak** berarti kelas itu **tidak boleh dibuatkan objek sendiri**. Ia cuma ada untuk **diwarisi**. \`new BaseModel()\` harus gagal — dan memang gagal, karena \`BaseModel\` sendiri tidak mewakili tabel apa pun.

**Kunci teknisnya: nama tabel jadi variabel**

- \`SELECT * FROM {$this->table}\`

Karena \`$table\` diisi oleh **kelas turunan**, satu potong kode di induk **melayani semua tabel**.

**Encapsulation lewat access modifier**

- **\`public\`** — bisa diakses dari mana saja
- **\`protected\`** — hanya kelas ini **dan turunannya**
- **\`private\`** — hanya kelas ini sendiri

Di \`BaseModel\`, \`$db\` dan \`$table\` dibuat **\`protected\`** — turunan perlu memakainya, tetapi kode di luar **tidak boleh menyentuhnya**.

Di \`UserModel\`, \`$password\` dibuat **\`private\`** — bahkan turunannya pun tidak boleh mengambilnya langsung.

**Singleton untuk sambungan basis data**

Membuka sambungan basis data itu **mahal**. Kalau tiap model membuka sambungan sendiri, satu halaman yang memakai lima model membuka **lima sambungan**.

**Singleton** memastikan hanya ada **satu**: \`Database::getInstance()\` mengembalikan sambungan yang sama setiap kali dipanggil.

**PDO dan prepared statement**

**PDO** (*PHP Data Objects*) adalah antarmuka baku PHP untuk basis data. Keunggulannya: **kode yang sama** bisa dipakai untuk MySQL, PostgreSQL, atau SQLite.

Tetapi alasan sesungguhnya memakai PDO adalah **prepared statement**:

- \`$stmt = $db->prepare("SELECT * FROM users WHERE username = :u");\`
- \`$stmt->execute([':u' => $input]);\`

Nilai **tidak pernah disatukan ke dalam teks kueri**. Ia dikirim **terpisah**, sehingga tidak mungkin ditafsirkan sebagai perintah.

Ini dibahas tuntas di topik keamanan, tetapi perlu disebut di sini karena **itulah alasan pokok** memilih PDO.

**Jangan salah paham soal placeholder**

Placeholder **hanya bisa menggantikan nilai**, bukan **nama tabel atau kolom**. \`SELECT * FROM :tabel\` **tidak bekerja**.

Karena itu \`{$this->table}\` pada \`BaseModel\` **memang disatukan langsung** ke teks kueri — dan itu **aman hanya karena** nilainya ditulis oleh programmer, bukan datang dari pengguna.

Kalau suatu hari nama tabel diambil dari masukan pengguna, celahnya terbuka lebar.
`,

  logicSyntax: [
    {
      bahasa: 'php',
      kode: '<?php\n// KENAPA {$this->table} BISA DIPAKAI DI KELAS INDUK\n//\n// BaseModel tidak tahu tabel apa yang diurusnya.\n// Yang mengisinya adalah kelas TURUNAN:\n//\n//   class UserModel extends BaseModel {\n//       public function __construct() {\n//           parent::__construct();\n//           $this->table = "users";   <- di sini\n//       }\n//   }\n//\n// Sehingga SATU potong kode di induk:\n//\n//   "SELECT * FROM {$this->table}"\n//\n// melayani users, patients, doctors, appointments...\n//\n// TAPI PERHATIKAN: nama tabel DISATUKAN langsung ke\n// teks kueri, karena placeholder PDO cuma bisa\n// menggantikan NILAI, bukan nama tabel.\n// Aman HANYA karena nilainya ditulis programmer.',
      penjelasan: `
Ada dua hal berbeda yang terjadi di potongan kode ini, dan membedakannya penting.

**Yang pertama: kenapa pewarisan menghemat begitu banyak.**

\`BaseModel\` menulis \`getAll()\`, \`getById()\`, dan \`delete()\` **satu kali**. Kalau ada empat model turunan, itu **tiga fungsi × empat model = dua belas fungsi** yang tidak perlu ditulis.

Dan penghematannya bukan cuma soal jumlah baris. Kalau nanti kamu ingin **semua** operasi hapus mencatat log, kamu menyuntingnya **di satu tempat** dan keempat model ikut berubah.

Yang mengubah satu potong kode menjadi bisa dipakai berulang adalah **\`$this->table\`**. Induknya sengaja **tidak tahu** ia sedang mengurus tabel apa; turunannya yang memberitahu.

**Yang kedua, dan ini jebakannya: kenapa nama tabel tidak pakai placeholder?**

Orang yang baru belajar prepared statement biasanya menyimpulkan *"satukan nilai ke kueri itu berbahaya, jadi jangan pernah menyatukan apa pun"*. Lalu ia mencoba:

- \`$stmt = $db->prepare("SELECT * FROM :tabel");\`

Dan itu **tidak bekerja** — bukan karena PDO lalai, melainkan karena **memang tidak bisa**.

Alasannya ada pada cara prepared statement bekerja. Basis data **menyusun rencana eksekusi** saat \`prepare()\` dipanggil — ia memutuskan indeks mana yang dipakai, tabel mana yang dibaca lebih dulu.

Untuk itu ia **harus sudah tahu tabelnya**. Nilai boleh menyusul; **struktur tidak boleh**.

Jadi pembagiannya begini, dan layak dihafal:

- **Nilai** (yang dicari, yang disimpan) → **selalu** placeholder
- **Struktur** (nama tabel, nama kolom, arah ASC/DESC) → tidak bisa placeholder

Dan karena struktur harus disatukan langsung, ia **hanya boleh berasal dari kode yang kamu tulis sendiri** — tidak pernah dari masukan pengguna.

Kalau suatu saat kamu butuh mengurutkan berdasarkan kolom pilihan pengguna, jangan masukkan namanya langsung. **Cocokkan dulu dengan daftar putih**: kalau masukannya tidak ada di daftar kolom yang kamu izinkan, tolak.
`
    }
  ],

  kode: {
    php: String.raw`<?php
// ============================================
// Struktur model berorientasi objek + PDO
// Skema mengikuti projek klinik sendiri (CPMK01)
//
// Dijalankan memakai PDO SQLite di memori supaya
// hasilnya bisa dibuktikan tanpa memasang MySQL.
// ============================================

// --------------------------------------------
// 1. SINGLETON: satu sambungan untuk seluruh aplikasi
// --------------------------------------------
class Database {
    private static $instance = null;
    private static $jumlahDibuat = 0;

    private function __construct() {}          // dikunci: tidak boleh new
    private function __clone() {}              // dikunci: tidak boleh dikloning

    public static function getInstance() {
        if (self::$instance === null) {
            self::$instance = new PDO('sqlite::memory:');
            self::$instance->setAttribute(
                PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            self::$jumlahDibuat++;             // dihitung untuk pembuktian
        }
        return self::$instance;
    }

    public static function jumlahSambungan() {
        return self::$jumlahDibuat;
    }
}


// --------------------------------------------
// 2. KELAS INDUK ABSTRAK
// --------------------------------------------
abstract class BaseModel {
    protected $db;        // protected: turunan boleh, luar tidak
    protected $table;

    public function __construct() {
        $this->db = Database::getInstance();
    }

    public function getAll() {
        // {$this->table} disatukan langsung -- placeholder TIDAK BISA
        // dipakai untuk nama tabel. Aman karena ditulis programmer.
        $stmt = $this->db->prepare("SELECT * FROM {$this->table}");
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getById($id) {
        $stmt = $this->db->prepare(
            "SELECT * FROM {$this->table} WHERE id = :id");
        $stmt->execute([':id' => $id]);        // NILAI -> placeholder
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function delete($id) {
        $stmt = $this->db->prepare(
            "DELETE FROM {$this->table} WHERE id = :id");
        $stmt->execute([':id' => $id]);
        return $stmt->rowCount();
    }

    public function hitung() {
        $stmt = $this->db->prepare(
            "SELECT COUNT(*) AS n FROM {$this->table}");
        $stmt->execute();
        return (int) $stmt->fetch(PDO::FETCH_ASSOC)['n'];
    }
}


// --------------------------------------------
// 3. KELAS TURUNAN
// --------------------------------------------
class UserModel extends BaseModel {
    private $username;                          // private: dikunci rapat

    public function __construct() {
        parent::__construct();                  // warisi sambungan
        $this->table = 'users';                 // <- yang mengisi $table
    }

    public function getUsername()  { return $this->username; }
    public function setUsername($u) { $this->username = $u; }

    // Tambahan khusus users -- tidak ada di induk
    public function cariPeran($peran) {
        $stmt = $this->db->prepare(
            "SELECT username, role FROM users WHERE role = :r");
        $stmt->execute([':r' => $peran]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}

class PatientModel extends BaseModel {
    public function __construct() {
        parent::__construct();
        $this->table = 'patients';
    }

    public function getPaginated($limit, $offset) {
        $stmt = $this->db->prepare(
            "SELECT * FROM patients ORDER BY id LIMIT :l OFFSET :o");
        $stmt->bindValue(':l', (int) $limit, PDO::PARAM_INT);
        $stmt->bindValue(':o', (int) $offset, PDO::PARAM_INT);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}

class DoctorModel extends BaseModel {
    public function __construct() {
        parent::__construct();
        $this->table = 'doctors';
    }
}


// --------------------------------------------
// 4. Siapkan skema & data contoh
// --------------------------------------------
$db = Database::getInstance();
$db->exec("CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    password TEXT NOT NULL,
    email TEXT NOT NULL,
    role TEXT NOT NULL CHECK(role IN ('admin','dokter','pasien'))
)");
$db->exec("CREATE TABLE patients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    nik TEXT NOT NULL,
    gender TEXT NOT NULL CHECK(gender IN ('L','P')),
    blood_type TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
)");
$db->exec("CREATE TABLE doctors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    specialization TEXT NOT NULL,
    consultation_fee REAL NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
)");

$isiUser = $db->prepare(
    "INSERT INTO users (username, password, email, role)
     VALUES (:u, :p, :e, :r)");
foreach ([
    ['admin',   'admin@klinik.id',  'admin'],
    ['drbudi',  'budi@klinik.id',   'dokter'],
    ['drsari',  'sari@klinik.id',   'dokter'],
    ['haikal',  'haikal@mail.id',   'pasien'],
    ['nadia',   'nadia@mail.id',    'pasien'],
    ['rizky',   'rizky@mail.id',    'pasien'],
] as $u) {
    $isiUser->execute([
        ':u' => $u[0],
        ':p' => password_hash('rahasia123', PASSWORD_BCRYPT),
        ':e' => $u[1],
        ':r' => $u[2],
    ]);
}

$isiPasien = $db->prepare(
    "INSERT INTO patients (user_id, name, nik, gender, blood_type)
     VALUES (:uid, :n, :nik, :g, :bt)");
foreach ([
    [4, 'Haikal Satrio Pradana', '9900010101040001', 'L', 'O'],
    [5, 'Nadia Puspita',         '9900014505030002', 'P', 'A'],
    [6, 'Rizky Ramadhan',        '9900012012020003', 'L', 'B'],
] as $p) {
    $isiPasien->execute([
        ':uid' => $p[0], ':n' => $p[1], ':nik' => $p[2],
        ':g' => $p[3], ':bt' => $p[4],
    ]);
}

$isiDokter = $db->prepare(
    "INSERT INTO doctors (user_id, name, specialization, consultation_fee)
     VALUES (:uid, :n, :s, :f)");
$isiDokter->execute([':uid' => 2, ':n' => 'dr. Budi Santoso',
                     ':s' => 'Umum',   ':f' => 150000]);
$isiDokter->execute([':uid' => 3, ':n' => 'dr. Sari Wijaya',
                     ':s' => 'Anak',   ':f' => 250000]);


// --------------------------------------------
// 5. Satu kode induk, banyak tabel
// --------------------------------------------
echo "--- satu kode induk melayani semua tabel ---\n";
$model = [
    'UserModel'    => new UserModel(),
    'PatientModel' => new PatientModel(),
    'DoctorModel'  => new DoctorModel(),
];
foreach ($model as $nama => $m) {
    printf("  %-14s -> hitung() = %d baris\n", $nama, $m->hitung());
}
echo "\n";
echo "  Fungsi hitung() ditulis SEKALI di BaseModel.\n";
echo "  Yang membedakan cuma isi \$this->table.\n";


// --------------------------------------------
// 6. Membuktikan Singleton benar-benar tunggal
// --------------------------------------------
echo "\n";
echo "--- membuktikan Singleton ---\n";
$a = Database::getInstance();
$b = Database::getInstance();
$c = (new UserModel())->getById(1);          // model juga memanggilnya
printf("  \$a === \$b ?  %s\n", $a === $b ? 'ya (objek yang SAMA)' : 'tidak');
printf("  sambungan yang pernah dibuat: %d\n", Database::jumlahSambungan());
echo "\n";
echo "  Berapa kali pun getInstance() dipanggil, sambungannya\n";
echo "  tetap SATU. Tanpa Singleton, halaman yang memakai lima\n";
echo "  model akan membuka lima sambungan.\n";


// --------------------------------------------
// 7. Abstract benar-benar tidak bisa dibuatkan objek
// --------------------------------------------
echo "\n";
echo "--- kenapa BaseModel dibuat abstract ---\n";
try {
    $salah = new BaseModel();
    echo "  (berhasil dibuat -- seharusnya TIDAK bisa)\n";
} catch (Error $e) {
    echo "  new BaseModel() -> GAGAL, dan itu memang benar:\n";
    echo "      " . $e->getMessage() . "\n";
}
echo "\n";
echo "  BaseModel tidak mewakili tabel apa pun, jadi objeknya\n";
echo "  tidak punya arti. Kata 'abstract' membuat kesalahan itu\n";
echo "  ketahuan SAAT DITULIS, bukan saat program berjalan.\n";


// --------------------------------------------
// 8. Encapsulation: private benar-benar mengunci
// --------------------------------------------
echo "\n";
echo "--- encapsulation ---\n";
$user = new UserModel();
$user->setUsername('haikal');
printf("  lewat setter/getter : %s\n", $user->getUsername());
try {
    $x = $user->username;                     // private -> harus gagal
    echo "  akses langsung      : $x  (BOCOR!)\n";
} catch (Error $e) {
    echo "  akses langsung      : GAGAL (benar) -- properti private\n";
}
echo "\n";
echo "  public    : bisa diakses dari mana saja\n";
echo "  protected : hanya kelas ini dan TURUNANNYA\n";
echo "  private   : hanya kelas ini sendiri\n";


// --------------------------------------------
// 9. Fungsi khusus turunan
// --------------------------------------------
echo "\n";
echo "--- turunan boleh menambah fungsinya sendiri ---\n";
foreach (['dokter', 'pasien'] as $peran) {
    $hasil = $user->cariPeran($peran);
    printf("  peran %-7s: %d orang -> %s\n", $peran, count($hasil),
        implode(', ', array_column($hasil, 'username')));
}

echo "\n";
$pasien = new PatientModel();
echo "  getPaginated(2, 0) -- halaman pertama, 2 baris:\n";
foreach ($pasien->getPaginated(2, 0) as $p) {
    printf("      #%d %-24s %s  gol.darah %s\n",
        $p['id'], $p['name'], $p['gender'], $p['blood_type']);
}
echo "  getPaginated(2, 2) -- halaman kedua:\n";
foreach ($pasien->getPaginated(2, 2) as $p) {
    printf("      #%d %-24s %s  gol.darah %s\n",
        $p['id'], $p['name'], $p['gender'], $p['blood_type']);
}


// --------------------------------------------
// 10. ON DELETE CASCADE
// --------------------------------------------
echo "\n";
echo "--- ON DELETE CASCADE ---\n";
$db->exec('PRAGMA foreign_keys = ON');       // SQLite: harus dinyalakan
printf("  sebelum: users=%d  patients=%d\n",
    (new UserModel())->hitung(), $pasien->hitung());
(new UserModel())->delete(6);                 // hapus user 'rizky'
printf("  hapus user id 6 (rizky)\n");
printf("  sesudah: users=%d  patients=%d\n",
    (new UserModel())->hitung(), $pasien->hitung());
echo "\n";
echo "  Baris pasien miliknya ikut terhapus TANPA kode tambahan.\n";
echo "  Aturannya ada di basis data, bukan di aplikasi -- jadi ia\n";
echo "  tetap berlaku meski datanya diubah lewat jalan lain.\n";
echo "\n";
echo "  Catatan: di SQLite foreign key harus dinyalakan dulu lewat\n";
echo "  PRAGMA foreign_keys = ON. Di MySQL InnoDB sudah menyala.\n";
`
  },

  output: `--- satu kode induk melayani semua tabel ---
  UserModel      -> hitung() = 6 baris
  PatientModel   -> hitung() = 3 baris
  DoctorModel    -> hitung() = 2 baris

  Fungsi hitung() ditulis SEKALI di BaseModel.
  Yang membedakan cuma isi $this->table.

--- membuktikan Singleton ---
  $a === $b ?  ya (objek yang SAMA)
  sambungan yang pernah dibuat: 1

  Berapa kali pun getInstance() dipanggil, sambungannya
  tetap SATU. Tanpa Singleton, halaman yang memakai lima
  model akan membuka lima sambungan.

--- kenapa BaseModel dibuat abstract ---
  new BaseModel() -> GAGAL, dan itu memang benar:
      Cannot instantiate abstract class BaseModel

  BaseModel tidak mewakili tabel apa pun, jadi objeknya
  tidak punya arti. Kata 'abstract' membuat kesalahan itu
  ketahuan SAAT DITULIS, bukan saat program berjalan.

--- encapsulation ---
  lewat setter/getter : haikal
  akses langsung      : GAGAL (benar) -- properti private

  public    : bisa diakses dari mana saja
  protected : hanya kelas ini dan TURUNANNYA
  private   : hanya kelas ini sendiri

--- turunan boleh menambah fungsinya sendiri ---
  peran dokter : 2 orang -> drbudi, drsari
  peran pasien : 3 orang -> haikal, nadia, rizky

  getPaginated(2, 0) -- halaman pertama, 2 baris:
      #1 Haikal Satrio Pradana    L  gol.darah O
      #2 Nadia Puspita            P  gol.darah A
  getPaginated(2, 2) -- halaman kedua:
      #3 Rizky Ramadhan           L  gol.darah B

--- ON DELETE CASCADE ---
  sebelum: users=6  patients=3
  hapus user id 6 (rizky)
  sesudah: users=5  patients=2

  Baris pasien miliknya ikut terhapus TANPA kode tambahan.
  Aturannya ada di basis data, bukan di aplikasi -- jadi ia
  tetap berlaku meski datanya diubah lewat jalan lain.

  Catatan: di SQLite foreign key harus dinyalakan dulu lewat
  PRAGMA foreign_keys = ON. Di MySQL InnoDB sudah menyala.`,

  proyek: [
    {
      nama: 'Sistem klinik PHP OOP + PDO (CPMK01 Pemweb II)',
      isi: `Sistem klinik ini (admin, dokter, pasien; antrean dan rekam medis) memakai pola yang dibahas di topik ini. \`BaseModel\` adalah kelas abstrak dengan properti \`protected $db\` dan \`$table\`, mengambil koneksi lewat \`Database::getInstance()\` (Singleton), dan menyediakan \`getAll()\`, \`getById()\`, dan \`delete()\` untuk semua turunan seperti \`UserModel\`, \`PatientModel\`, dan \`AppointmentModel\`. Semua kueri memakai prepared statement, dan paginasinya mengikat \`LIMIT\` dan \`OFFSET\` dengan \`PDO::PARAM_INT\`, detail yang sering terlewat.

Nama tabel disisipkan dengan \`{$this->table}\` di dalam string SQL. Itu aman di sini karena nilainya ditetapkan di konstruktor, bukan dari input. Satu langkah lanjutan ada di \`update($id, $data)\`: array \`$data\` langsung dikirim ke \`execute()\`. Bila pemanggil mengirim seluruh \`$_POST\` yang berisi kunci tambahan (misalnya tombol submit), PDO akan gagal karena jumlah parameter tidak cocok. Memilih kunci yang diizinkan terlebih dulu membuat fungsinya lebih tahan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai placeholder untuk nama tabel atau nama kolom.',
      kenapa: 'Basis data menyusun rencana eksekusi saat prepare dipanggil, sehingga ia harus sudah tahu tabel dan kolom mana yang dibaca. Nilai boleh menyusul, struktur tidak boleh, jadi kueri seperti SELECT bintang FROM titik dua tabel tidak akan pernah bekerja.',
      benar: 'Satukan nama tabel dan kolom langsung ke teks kueri, tetapi pastikan nilainya berasal dari kode yang kamu tulis sendiri. Kalau harus mengikuti pilihan pengguna, cocokkan dulu dengan daftar putih kolom yang diizinkan.'
    },
    {
      salah: 'Membuka sambungan basis data baru di setiap model atau setiap fungsi.',
      kenapa: 'Membuka sambungan itu mahal, dan satu halaman yang memakai lima model akan membuka lima sambungan sekaligus. Pada aplikasi dengan banyak pengunjung, batas sambungan basis data cepat habis dan pengguna mulai mendapat galat.',
      benar: 'Pakai pola Singleton sehingga getInstance selalu mengembalikan sambungan yang sama, lalu wariskan lewat konstruktor kelas induk.'
    },
    {
      salah: 'Menulis ulang getAll, getById, dan delete di setiap model.',
      kenapa: 'Ketiganya identik kecuali nama tabelnya, sehingga menulis ulang berarti menyalin kode yang sama berkali-kali. Ketika nanti ada perubahan, misalnya menambahkan pencatatan log pada setiap penghapusan, kamu harus menyunting semua model dan pasti ada yang terlewat.',
      benar: 'Taruh operasi bersama di kelas induk abstrak dan biarkan turunan hanya mengisi nama tabelnya lewat konstruktor.'
    },
    {
      salah: 'Membuat properti sambungan dan nama tabel bersifat public.',
      kenapa: 'Kode di luar kelas jadi bisa mengubah nama tabel sebuah model di tengah jalan, atau memakai sambungan mentah untuk menjalankan kueri apa pun tanpa melewati model. Seluruh manfaat pemisahan tanggung jawab hilang.',
      benar: 'Pakai protected untuk yang perlu diwarisi turunan, dan private untuk yang tidak boleh disentuh siapa pun selain kelas itu sendiri.'
    },
    {
      salah: 'Mengandalkan aplikasi untuk menghapus data anak ketika induknya dihapus.',
      kenapa: 'Kalau data diubah lewat jalan lain, misalnya lewat skrip impor atau langsung dari phpMyAdmin, aturan yang hanya ada di kode aplikasi tidak ikut berjalan. Basis data lalu menyimpan baris yatim yang menunjuk induk yang sudah tidak ada.',
      benar: 'Nyatakan ON DELETE CASCADE pada foreign key sehingga aturannya dijaga basis data. Di SQLite jangan lupa menyalakan PRAGMA foreign_keys terlebih dahulu.'
    }
  ],

  analogi: `Bayangkan sebuah **kantor arsip** dengan empat ruangan: berkas pegawai, berkas pasien, berkas dokter, dan berkas janji temu.

**Cara PHP prosedural** adalah setiap orang yang butuh arsip **masuk sendiri ke ruangan mana pun**, mengobrak-abrik lemari, dan mengambil apa yang ia mau.

Untuk kantor kecil ini bekerja. Untuk kantor besar, ini bencana: tidak ada yang tahu **siapa mengambil apa**, dan kalau tata letak lemari diubah, **semua orang** harus diberi tahu.

**Model** adalah menempatkan **seorang petugas di depan tiap ruangan**. Kamu tidak lagi masuk sendiri; kamu **minta pada petugasnya**.

Kalau tata letak lemari di dalam berubah, **hanya petugas itu** yang perlu tahu. Semua orang di luar tetap meminta dengan cara yang sama.

**BaseModel** adalah **pelatihan dasar** yang diberikan kepada keempat petugas: *"ambil semua berkas", "ambil berkas bernomor sekian", "musnahkan berkas bernomor sekian"*.

Pelatihannya **satu kali untuk semua**. Yang membedakan cuma **ruangan mana yang mereka jaga** — dan itu diberitahukan saat mereka mulai bekerja.

Kalau nanti aturan berubah — *"setiap pemusnahan harus dicatat di buku"* — kamu **mengubah pelatihannya**, dan keempat petugas langsung mengikutinya.

Kata **abstract** berarti **tidak ada petugas yang cuma "petugas umum"**. Setiap orang harus menjaga ruangan tertentu. Menugaskan seseorang tanpa ruangan itu **tidak berarti apa-apa**, jadi sistem menolaknya sejak awal.

**Singleton** adalah **satu kunci induk** untuk seluruh gedung. Tanpa itu, tiap petugas membawa kunci sendiri, dan pembuat kunci kewalahan.

Terakhir, **kenapa nama tabel tidak bisa jadi placeholder**.

Bayangkan menelepon petugas dan berkata: *"Tolong ambilkan berkas bernomor —"* lalu kamu sebut nomornya. Petugas bisa **berjalan ke ruangannya dulu** sambil menunggu kamu menyebut nomor.

Tetapi kalau kamu berkata: *"Tolong ambilkan dari ruangan —"* dan belum menyebut ruangannya, ia **tidak bisa mulai berjalan ke mana pun**.

Basis data sama persis: ia **menyusun rencana** sebelum nilainya datang. Nilai boleh menyusul; **ruangannya harus disebut lebih dulu**.`,

  latihan: [
    'Jelaskan apa yang dimaksud kelas model, dan sebutkan keuntungannya dibanding menulis kueri langsung di tiap halaman.',
    'Jelaskan kenapa BaseModel dibuat abstract, dan apa yang terjadi kalau seseorang mencoba membuat objeknya.',
    'Jelaskan perbedaan public, protected, dan private, lalu tentukan modifier yang tepat untuk properti sambungan basis data dan untuk properti kata sandi.',
    'Jelaskan apa itu pola Singleton dan masalah apa yang ia selesaikan pada sambungan basis data.',
    'Tulis kelas AppointmentModel yang mewarisi BaseModel untuk tabel appointments, beserta satu fungsi khusus untuk mencari janji temu berdasarkan tanggal.',
    'Jelaskan kenapa placeholder PDO tidak bisa dipakai untuk nama tabel, dan bagaimana cara aman menangani pengurutan berdasarkan kolom pilihan pengguna.',
    'Jelaskan apa yang dilakukan ON DELETE CASCADE, dan kenapa aturan itu lebih baik ditaruh di basis data daripada di kode aplikasi.'
  ],
  kunci: [
    {
      petunjuk: 'Bayangkan nama satu kolom berubah. Berapa berkas yang harus kamu buka?',
      jawab: `**Kelas model** adalah kelas yang mewakili satu tabel. Semua kueri yang menyentuh tabel itu ditulis di dalamnya, dan halaman cukup memanggil fungsinya, misalnya \`$pasien->getById(3)\`.

Keuntungannya:

- **Satu tempat untuk diubah.** Kalau kolom \`name\` diganti menjadi \`full_name\`, yang disunting hanya \`PatientModel\`, bukan setiap halaman yang menampilkan pasien.
- **Tidak ada kueri kembar.** Dua halaman yang butuh daftar pasien memakai fungsi yang sama.
- **Lebih mudah diperiksa.** Untuk memastikan semua kueri memakai prepared statement, kamu cukup membaca beberapa berkas model.
- **Halamannya lebih pendek.** Isinya tinggal menampilkan data.`
    },
    {
      petunjuk: `Tanyakan: \`new BaseModel()\` itu mewakili tabel apa?`,
      jawab: `\`BaseModel\` hanya menampung fungsi yang dipakai bersama. Ia tidak punya nama tabel, sehingga objeknya tidak bisa melakukan apa pun yang berguna. Kata \`abstract\` melarang objek itu dibuat.`,
      bahasa: 'php',
      kode: `<?php
abstract class BaseModel {
    protected $table;
    public function kueri() { return "SELECT * FROM {$this->table}"; }
}
class PatientModel extends BaseModel { protected $table = 'patients'; }
class IndukBiasa { protected $table; public function kueri() { return "SELECT * FROM {$this->table}"; } }

echo (new PatientModel)->kueri(), "\\n";
try {
    new BaseModel();
} catch (Error $e) {
    echo $e->getMessage(), "\\n";
}
echo "tanpa abstract: [", (new IndukBiasa)->kueri(), "]\\n";`,
      keluaran: `SELECT * FROM patients
Cannot instantiate abstract class BaseModel
tanpa abstract: [SELECT * FROM ]`,
      catatan: `Baris terakhir menunjukkan gunanya. Tanpa \`abstract\`, objeknya berhasil dibuat dan menghasilkan kueri tanpa nama tabel. Galatnya baru muncul di basis data, jauh dari tempat salahnya.`
    },
    {
      petunjuk: 'Siapa saja yang perlu menyentuh sambungan? Siapa yang perlu menyentuh kata sandi?',
      jawab: `| Modifier | Kelas sendiri | Kelas turunan | Kode luar |
|---|---|---|---|
| \`public\` | ya | ya | ya |
| \`protected\` | ya | ya | tidak |
| \`private\` | ya | tidak | tidak |

- **Sambungan basis data: \`protected\`.** Setiap kelas turunan butuh \`$this->db\` untuk menulis kuerinya sendiri. Kode di luar model tidak perlu memakainya.
- **Kata sandi: \`private\`.** Tidak ada yang perlu membacanya, termasuk kelas turunan. Yang disediakan cukup fungsi seperti \`cocok($sandi)\`, yang menjawab ya atau tidak.

Aturan mudahnya: mulai dari \`private\`, lalu longgarkan hanya kalau memang ada yang membutuhkannya.`
    },
    {
      petunjuk: 'Satu halaman memakai lima model. Berapa sambungan yang dibuka?',
      jawab: '**Singleton** adalah pola yang memastikan sebuah kelas hanya punya **satu objek**. Objek itu diminta lewat fungsi statis, dan permintaan berikutnya mendapat objek yang sama.',
      bahasa: 'php',
      kode: `<?php
class Database {
    private static $satu = null;
    public static $dibuka = 0;
    private function __construct() {}
    public static function ambil() {
        if (self::$satu === null) {
            self::$satu = new PDO('sqlite::memory:');
            self::$dibuka++;
        }
        return self::$satu;
    }
}
$sambungan = [];
for ($model = 1; $model <= 5; $model++) {
    $sambungan[] = Database::ambil();
}
echo "lima model, sambungan dibuka: ", Database::$dibuka, "\\n";
echo "model 1 dan 5 memakai objek yang sama: ", var_export($sambungan[0] === $sambungan[4], true), "\\n";`,
      keluaran: `lima model, sambungan dibuka: 1
model 1 dan 5 memakai objek yang sama: true`,
      catatan: `Masalah yang selesai:

- **Boros.** Membuka sambungan butuh waktu, dan peladen basis data membatasi jumlahnya.
- **Transaksi.** Transaksi hanya berlaku di satu sambungan. Kalau dua model memakai sambungan berbeda, \`rollBack()\` di yang satu tidak membatalkan pekerjaan yang lain.

Kelemahannya: kelas yang memanggil \`Database::ambil()\` sendiri sulit diuji dengan basis data palsu. Kerangka kerja seperti Laravel karena itu menyerahkan sambungannya dari luar.`
    },
    {
      petunjuk: `Ikuti bentuk \`PatientModel\`: isi \`$table\`, lalu tambah satu fungsi dengan placeholder.`,
      bahasa: 'php',
      kode: `<?php
abstract class BaseModel {
    protected $table;
    public function __construct(protected PDO $db) {}
    public function hitung() {
        return (int) $this->db->query("SELECT COUNT(*) FROM {$this->table}")->fetchColumn();
    }
}

class AppointmentModel extends BaseModel {
    protected $table = 'appointments';

    public function cariTanggal(string $tanggal): array {
        $stmt = $this->db->prepare(
            "SELECT jam, pasien FROM appointments WHERE tanggal = :t ORDER BY jam");
        $stmt->execute([':t' => $tanggal]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}

$db = new PDO('sqlite::memory:');
$db->exec("CREATE TABLE appointments (id INTEGER PRIMARY KEY, tanggal TEXT, jam TEXT, pasien TEXT)");
$db->exec("INSERT INTO appointments (tanggal, jam, pasien) VALUES
    ('2026-10-05', '10:30', 'Nadia'), ('2026-10-05', '09:00', 'Haikal'), ('2026-10-06', '09:00', 'Rizky')");

$janji = new AppointmentModel($db);
echo "semua janji: ", $janji->hitung(), "\\n";
foreach ($janji->cariTanggal('2026-10-05') as $j) {
    echo "  {$j['jam']} {$j['pasien']}\\n";
}
echo "tanggal kosong: ", count($janji->cariTanggal('2026-12-25')), " janji\\n";`,
      keluaran: `semua janji: 3
  09:00 Haikal
  10:30 Nadia
tanggal kosong: 0 janji`,
      catatan: `\`hitung()\` tidak ditulis di \`AppointmentModel\`. Ia didapat dari \`BaseModel\`, dan bekerja karena \`$table\` sudah diisi.

Sambungannya di sini dikirim lewat konstruktor supaya contohnya pendek. Di klinik, \`parent::__construct()\` mengambilnya dari Singleton.`
    },
    {
      petunjuk: 'Basis data harus tahu tabelnya **sebelum** nilainya datang. Untuk pengurutan, cocokkan dengan daftar yang kamu tulis sendiri.',
      jawab: `Saat \`prepare()\` dipanggil, basis data menyusun rencana: tabel mana dibaca, indeks mana dipakai. Rencana itu tidak bisa disusun kalau nama tabelnya belum diketahui. Karena itu placeholder hanya berlaku untuk **nilai**.

Untuk kolom urutan, yang terjadi lebih menipu: kuerinya tidak gagal, tetapi tidak mengurutkan apa pun.`,
      bahasa: 'php',
      kode: `<?php
$db = new PDO('sqlite::memory:');
$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$db->exec("CREATE TABLE produk (nama TEXT, harga INTEGER)");
$db->exec("INSERT INTO produk VALUES ('Teh', 5000), ('Kopi', 9000), ('Air', 3000)");

try {
    $db->prepare("SELECT * FROM :tabel");
} catch (PDOException $e) {
    echo "nama tabel lewat placeholder: GAGAL\\n";
}
$q = $db->prepare("SELECT nama FROM produk ORDER BY :kolom");
$q->execute([':kolom' => 'harga']);
echo "ORDER BY :kolom  -> ", implode(', ', $q->fetchAll(PDO::FETCH_COLUMN)), "\\n";

function urut($db, $pilihan) {
    $boleh = ['nama' => 'nama ASC', 'termurah' => 'harga ASC', 'termahal' => 'harga DESC'];
    $urutan = $boleh[$pilihan] ?? $boleh['nama'];
    return $db->query("SELECT nama FROM produk ORDER BY $urutan")->fetchAll(PDO::FETCH_COLUMN);
}
foreach (['termurah', 'termahal', 'harga; DROP TABLE produk'] as $p) {
    echo str_pad($p, 25), "-> ", implode(', ', urut($db, $p)), "\\n";
}`,
      keluaran: `nama tabel lewat placeholder: GAGAL
ORDER BY :kolom  -> Teh, Kopi, Air
termurah                 -> Air, Teh, Kopi
termahal                 -> Kopi, Teh, Air
harga; DROP TABLE produk -> Air, Kopi, Teh`,
      catatan: `\`ORDER BY :kolom\` mengurutkan berdasarkan **teks** "harga", yang sama untuk semua baris. Urutannya tetap seperti saat dimasukkan.

**Cara aman:** buat **daftar yang diizinkan**. Pilihan pengguna hanya menjadi kunci untuk mencari di daftar itu, dan teks yang masuk ke kueri selalu tulisanmu sendiri. Pilihan yang tidak dikenal jatuh ke urutan bawaan.`
    },
    {
      petunjuk: 'Apa yang terjadi pada pasien kalau baris pengguna dihapus lewat phpMyAdmin, bukan lewat aplikasimu?',
      jawab: `\`ON DELETE CASCADE\` berarti: kalau baris induk dihapus, semua baris anak yang menunjuk kepadanya ikut dihapus. Menghapus pengguna nomor 6 otomatis menghapus data pasien miliknya.

Lebih baik di basis data karena:

- **Berlaku untuk semua jalan.** Aplikasi web, skrip impor, dan phpMyAdmin semuanya terkena aturan yang sama.
- **Tidak bisa lupa.** Kalau ditulis di kode, setiap tempat yang menghapus pengguna harus ingat menghapus pasiennya juga.
- **Tidak bisa setengah jadi.** Penghapusan induk dan anaknya terjadi sebagai satu pernyataan. Kalau dilakukan dengan dua kueri dari PHP, program bisa mati di antaranya.

**Hati-hati memakainya.** Untuk data yang harus disimpan, seperti rekam medis atau transaksi, lebih aman memakai \`ON DELETE RESTRICT\`: penghapusan ditolak selama masih ada anaknya.`
    }
  ]
});

TOPICS.push({
  id: 'pemweb2-keamanan',
  judul: 'Keamanan Aplikasi Web',
  kategori: 'pemweb2',
  tag: ['SQL injection', 'prepared statement', 'password_hash', 'bcrypt', 'XSS', 'CSRF'],
  ringkas: 'Tiga celah yang paling sering membobol aplikasi mahasiswa — dan satu baris yang menutup masing-masing.',

  fungsi: `**Menutup celah yang paling sering dipakai membobol aplikasi web.**

Terpakai di:

- **Setiap aplikasi** yang menerima masukan dari luar
- **Tugas akhir** — bab keamanan sering diminta
- **Kerja praktik** — celah ini nyata dan sering ditemukan
- **Melindungi data pengguna** yang kamu simpan

Empat celah yang wajib ditutup, dan semuanya bentuk dari satu kalimat: **jangan pernah memperlakukan masukan pengguna sebagai perintah.**

- **SQL injection** → prepared statement
- **Kata sandi bocor** → password_hash dan password_verify
- **XSS** → htmlspecialchars saat menampilkan
- **CSRF** → token acak di sesi

Yang perlu dipahami tentang yang pertama: prepared statement **bukan penyaringan yang lebih baik**, melainkan **pemisahan jalur** — struktur kueri dikunci sebelum nilainya datang.`,

  feynman: {
    inti: `Keamanan aplikasi web mirip menjaga rumah. Kunci pintu yang kuat tidak berguna kalau jendelanya terbuka.

Beberapa "jendela" yang paling sering terbuka: kata sandi disimpan apa adanya (harus di-**hash**), input pengguna ditempel ke SQL (harus **prepared statement**), input pengguna ditampilkan ke halaman tanpa disaring (harus di-**escape** supaya tidak menjadi skrip), dan formulir yang bisa dikirim dari situs lain atas nama pengguna yang sedang login (harus memakai **token CSRF**).

Ada juga dua jendela yang lebih halus. Pertama, setelah login nomor sesi harus **diganti**, supaya nomor sesi yang mungkin sudah diketahui penyerang sebelum login menjadi tidak berguna. Kedua, memeriksa **peran** saja belum cukup. Penyewa memang boleh melihat tagihan, tetapi hanya tagihan **miliknya**.`,
    istilah: [
      { awam: 'kata sandi diacak satu arah', teknis: 'password_hash / bcrypt' },
      { awam: 'input ditampilkan tanpa disaring', teknis: 'XSS (cegah dengan htmlspecialchars / escape)' },
      { awam: 'formulir dikirim dari situs lain', teknis: 'CSRF (cegah dengan token)' },
      { awam: 'mengganti nomor sesi setelah login', teknis: 'session_regenerate_id (cegah session fixation)' },
      { awam: 'membandingkan tanpa bocor waktu', teknis: 'hash_equals (perbandingan waktu-konstan)' },
      { awam: 'boleh melihat, tetapi hanya miliknya', teknis: 'otorisasi per objek (cegah IDOR)' }
    ],
    uji: [
      'Kenapa nomor sesi harus diganti setelah login berhasil?',
      'Kenapa token CSRF sebaiknya dibandingkan dengan hash_equals, bukan !==?',
      'Apa bedanya pemeriksaan peran dengan pemeriksaan kepemilikan data?'
    ]
  },

  praktik: {
    tujuan: `Aplikasimu tahan terhadap empat serangan pokok, dan kamu sudah membuktikannya dengan mencoba menyerangnya sendiri.`,
    alat: [
      'PHP dan basis data',
      'Aplikasimu sendiri'
    ],
    langkah: [
      { judul: 'Serang aplikasimu sendiri lebih dulu',
        isi: `Di formulir masukmu, coba isi nama pengguna dengan \`admin' --\` dan \`' OR '1'='1' --\`.

Kalau kamu bisa masuk tanpa tahu kata sandinya, aplikasimu rentan.

**Lakukan hanya pada aplikasimu sendiri.** Mencoba ini pada sistem orang lain melanggar hukum.` },
      { judul: 'Ganti seluruh kueri dengan prepared statement',
        isi: `Sisir kodemu dengan \`grep\` untuk mencari penyatuan variabel ke teks kueri.

Ganti semuanya dengan \`prepare\` dan \`execute\` berparameter.

Lalu ulangi serangan di langkah pertama. Sekarang harus ditolak.` },
      { judul: 'Perbaiki penyimpanan kata sandi',
        isi: `Kalau kata sandi tersimpan mentah atau dengan MD5, ganti dengan \`password_hash($p, PASSWORD_BCRYPT)\`.

Untuk data lama, minta pengguna menggantinya saat masuk berikutnya — hash lama tidak bisa diubah menjadi bcrypt tanpa kata sandi aslinya.

Periksa dengan \`password_verify\`, bukan dengan membandingkan hash.` },
      { judul: 'Buktikan bcrypt lambat dengan sengaja',
        isi: `Ukur waktu satu \`password_hash\` dan satu \`md5\` di komputermu.

Hitung berapa lama menebak satu miliar kali pada masing-masing. Selisihnya dari hitungan menit menjadi hitungan tahun.

Angka ini bagus untuk dicantumkan di laporan.` },
      { judul: 'Tutup XSS di setiap keluaran',
        isi: `Sisir setiap tempat data pengguna ditampilkan, lalu bungkus dengan \`htmlspecialchars($x, ENT_QUOTES, 'UTF-8')\`.

Uji dengan mengirim \`<script>alert(1)</script>\` lewat formulir. Kalau muncul kotak peringatan, celahnya masih terbuka.

Ingat: SQL injection dicegah saat **masuk**, XSS saat **keluar**.` },
      { judul: 'Pasang token CSRF',
        isi: `Buat token acak dengan \`bin2hex(random_bytes(32))\`, simpan di sesi, dan sisipkan sebagai kolom tersembunyi di tiap formulir.

Periksa dengan \`hash_equals\`, bukan \`==\` — perbandingan biasa bisa membocorkan berapa karakter awal yang sudah cocok lewat selisih waktu.

Uji dengan mengirim formulir tanpa token; harus ditolak.` },
      { judul: 'Samakan pesan galat login',
        isi: `Pakai satu pesan yang sama untuk username salah dan kata sandi salah.

Pesan yang berbeda memberi tahu penyerang **username mana yang ada**, dan itu memperkecil pekerjaannya secara berarti.

Periksa juga bahwa pesan galat asli tidak ditampilkan ke pengguna di lingkungan produksi.` }
    ],
    cek: [
      'Serangan admin petik strip strip tidak lagi bisa masuk',
      'Kata sandi di basis datamu berupa hash bcrypt, bukan teks atau MD5',
      'Tag script yang dikirim lewat formulir ditampilkan sebagai teks, bukan dijalankan'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa penyaringan tidak cukup',

  konsep: `
Aplikasi web menerima **masukan dari orang yang tidak kamu kenal**. Seluruh keamanannya berpangkal pada satu kalimat: **jangan pernah memperlakukan masukan pengguna sebagai perintah**.

Tiga celah berikut adalah yang paling sering ditemukan pada tugas kuliah, dan ketiganya varian dari kalimat itu.

**1. SQL Injection**

Terjadi ketika masukan pengguna **disatukan** ke dalam teks kueri:

- \`$q = "SELECT * FROM users WHERE username = '$user'";\`

Kalau pengguna mengetik \`admin' --\`, kueri yang jadi:

- \`SELECT * FROM users WHERE username = 'admin' --'\`

Tanda \`--\` memulai komentar SQL, sehingga **sisa kuerinya mati** — termasuk pemeriksaan kata sandi.

**Kenapa menyaring karakter tidak cukup**

Reaksi pertama orang biasanya *"kalau begitu saring saja tanda petiknya"*. Itu **tidak memadai**, karena:

- Karakter berbahayanya **banyak** dan berbeda-beda tiap basis data
- Ada banyak cara **menyandikannya** supaya lolos dari penyaring
- Penyaring dibuat manusia, dan **setiap penyaring punya celah**

**Prepared statement** menyelesaikannya secara **struktural**, bukan dengan menebak:

- \`$stmt = $db->prepare("SELECT * FROM users WHERE username = :u");\`
- \`$stmt->execute([':u' => $user]);\`

Basis data **menyusun rencana kueri lebih dulu**, baru menerima nilainya. Pada saat nilai datang, **strukturnya sudah terkunci** — jadi apa pun isinya, ia **hanya bisa menjadi nilai**, tidak pernah menjadi perintah.

Ini bukan penyaringan yang lebih baik. Ini **pemisahan jalur**.

**2. Kata sandi yang disimpan mentah**

Kesalahan yang paling merugikan, karena akibatnya menyebar **ke luar aplikasimu**.

Orang memakai kata sandi yang sama di banyak tempat. Kalau basis datamu bocor dan sandinya tersimpan mentah, kamu **membocorkan akun mereka di layanan lain**.

- **Jangan simpan mentah**
- **Jangan pakai MD5 atau SHA-1** — keduanya dirancang **cepat**, dan itu justru buruk: penyerang bisa mencoba miliaran tebakan per detik
- **Pakai \`password_hash()\`** dengan **bcrypt** atau **Argon2**

**Kenapa lambat justru bagus**

Bcrypt sengaja dibuat **lambat**, dan tingkat kelambatannya bisa diatur lewat *cost*.

Untuk pengguna sah, satu kali login butuh puluhan milidetik — **tidak terasa**. Untuk penyerang yang harus mencoba miliaran kemungkinan, puluhan milidetik per tebakan berarti **ratusan tahun**.

**Garam** (*salt*) ditambahkan **otomatis** oleh \`password_hash()\`, dan **berbeda tiap kali dipanggil**. Karena itu dua orang dengan kata sandi sama menghasilkan hash **berbeda** — sehingga *rainbow table* tidak berguna, dan penyerang tidak bisa tahu siapa saja yang memakai sandi sama.

Memeriksanya dengan \`password_verify()\`, **bukan** dengan membandingkan hash secara langsung.

**3. XSS (Cross-Site Scripting)**

Terjadi ketika masukan pengguna **ditampilkan kembali** ke halaman tanpa dijinakkan:

- \`echo "Halo, " . $_GET['nama'];\`

Kalau seseorang mengisi \`<script>...</script>\`, skrip itu **berjalan di peramban korban** — dengan hak akses korban, termasuk membaca kukisnya.

Penutupnya: **\`htmlspecialchars()\`** pada setiap keluaran.

Perhatikan polanya: **SQL injection dijinakkan saat MASUK ke basis data, XSS dijinakkan saat KELUAR ke halaman.** Menukar keduanya menghasilkan data yang rusak tersimpan atau celah yang tetap terbuka.

**4. CSRF (Cross-Site Request Forgery)**

Penyerang membuat halaman yang **mengirim permintaan ke aplikasimu** memakai sesi korban yang masih hidup.

Penutupnya: **token CSRF** — nilai acak yang disimpan di sesi dan disisipkan ke setiap formulir, lalu diperiksa saat formulir dikirim. Penyerang tidak bisa membaca sesi korban, jadi ia **tidak bisa menebak tokennya**.

**Yang tidak boleh dilupakan**

- **Validasi di sisi peladen**, selalu. Validasi JavaScript hanya untuk kenyamanan — siapa pun bisa melewatinya.
- **Jangan tampilkan pesan galat asli** ke pengguna; ia membocorkan nama tabel dan struktur.
- **Pesan login gagal harus sama** untuk username salah dan sandi salah. Kalau berbeda, penyerang bisa **mendaftar username yang ada**.
`,

  logicSyntax: [
    {
      bahasa: 'php',
      kode: '<?php\n// KENAPA MENYARING KARAKTER TIDAK CUKUP\n//\n// Kueri yang rentan:\n//   "SELECT * FROM users WHERE username = \'$user\'"\n//\n// Masukan penyerang:  admin\' --\n//\n// Kueri yang terbentuk:\n//   SELECT * FROM users WHERE username = \'admin\' --\'\n//                                                ^^ komentar\n//   -> pemeriksaan kata sandi IKUT MATI\n//\n// Reaksi pertama orang: "saring saja tanda petiknya".\n// Tapi karakter berbahayanya banyak, berbeda tiap basis\n// data, dan bisa disandikan supaya lolos.\n//\n// Prepared statement TIDAK menyaring apa pun.\n// Ia MEMISAHKAN JALUR: struktur kueri dikunci dulu,\n// nilainya menyusul lewat jalur terpisah.\n// Apa pun isi nilainya, ia tidak bisa jadi perintah.',
      penjelasan: `
Perbedaan antara **menyaring** dan **memisahkan jalur** adalah inti seluruh topik ini, dan ia berlaku jauh melampaui SQL.

**Menyaring** berarti kamu menerima satu aliran teks yang **bercampur** — perintah dan data jadi satu — lalu berusaha **menebak** bagian mana yang berbahaya.

Cara ini kalah karena kamu berada di pihak yang harus **benar setiap kali**, sementara penyerang cuma perlu **benar sekali**. Ia bisa mencoba tanda petik ganda, penyandian heksadesimal, karakter Unicode yang mirip, komentar bertingkat — dan kamu harus sudah memikirkan semuanya lebih dulu.

**Memisahkan jalur** berarti kamu **tidak pernah mencampurnya sejak awal**.

Ketika \`prepare()\` dipanggil, basis data membaca teks kueri dan **menyusun rencana eksekusi** — memutuskan tabel mana dibaca, indeks mana dipakai, di mana penyaringan terjadi. Pada titik itu **struktur kuerinya sudah jadi dan terkunci**.

Nilai baru dikirim di langkah **berikutnya**, lewat jalur yang berbeda. Basis data menempatkannya ke lubang yang sudah disediakan, dan **tidak pernah membacanya ulang sebagai SQL**.

Jadi kalau pengguna mengetik \`admin' --\`, yang dicari basis data adalah **username yang benar-benar bernama** \`admin' --\` — lengkap dengan tanda petik dan strip di dalamnya. Tentu tidak ada. Pencariannya gagal, seperti seharusnya.

**Tidak ada karakter yang disaring. Tidak ada yang perlu ditebak.**

Sekarang perhatikan bahwa pola yang sama muncul di celah lain, dan menyadarinya membuat semuanya lebih mudah diingat:

- **XSS** — jangan campur data pengguna dengan HTML; jinakkan saat keluar dengan \`htmlspecialchars()\`
- **Command injection** — jangan susun perintah shell dari teks; kirim argumen sebagai daftar terpisah
- **Path traversal** — jangan sambung nama berkas dari pengguna ke jalur; cocokkan dengan daftar putih

Semuanya bentuk yang sama: **campuran itu bahaya, pemisahan itu aman.**

Dan satu hal terakhir yang sering luput: prepared statement **tidak melindungi bagian struktur**. Kalau kamu menyatukan nama kolom pengurutan dari masukan pengguna, celahnya kembali terbuka — karena bagian itu memang tidak bisa dijadikan placeholder.
`
    }
  ],

  kode: {
    php: String.raw`<?php
// ============================================
// Keamanan aplikasi web -- dibuktikan, bukan diandaikan
// Serangannya benar-benar dijalankan di SQLite memori
// ============================================

$db = new PDO('sqlite::memory:');
$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$db->exec("CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    password TEXT NOT NULL,
    role TEXT NOT NULL
)");

// Tabel "cara lama": sandi disimpan MENTAH. Inilah yang
// biasanya ditulis orang sebelum belajar hashing.
$db->exec("CREATE TABLE users_lama (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    password TEXT NOT NULL,
    role TEXT NOT NULL
)");

$isi = $db->prepare(
    "INSERT INTO users (username, password, role) VALUES (:u, :p, :r)");
$isiLama = $db->prepare(
    "INSERT INTO users_lama (username, password, role) VALUES (:u, :p, :r)");
foreach ([['admin', 'admin'], ['haikal', 'pasien'], ['nadia', 'pasien']] as $u) {
    $isi->execute([
        ':u' => $u[0],
        ':p' => password_hash('rahasia123', PASSWORD_BCRYPT),
        ':r' => $u[1],
    ]);
    $isiLama->execute([':u' => $u[0], ':p' => 'rahasia123', ':r' => $u[1]]);
}


// --------------------------------------------
// 1. Login RENTAN: masukan disatukan ke kueri
// --------------------------------------------
function loginRentan($db, $user, $sandi) {
    // Dua kesalahan sekaligus, dan keduanya lazim:
    //   (a) masukan disatukan ke teks kueri
    //   (b) sandi dibandingkan MENTAH, bukan lewat password_verify
    // Kuerinya SATU BARIS -- kalau dipecah beberapa baris,
    // komentar "--" hanya mematikan sampai akhir barisnya saja.
    $q = "SELECT * FROM users_lama WHERE username = '$user' AND password = '$sandi'";
    $baris = $db->query($q)->fetchAll(PDO::FETCH_ASSOC);
    return [$q, $baris];
}


// --------------------------------------------
// 2. Login AMAN: prepared statement + password_verify
// --------------------------------------------
function loginAman($db, $user, $sandi) {
    $stmt = $db->prepare("SELECT * FROM users WHERE username = :u");
    $stmt->execute([':u' => $user]);
    $baris = $stmt->fetch(PDO::FETCH_ASSOC);
    if ($baris && password_verify($sandi, $baris['password'])) {
        return $baris;
    }
    return false;
}


// --------------------------------------------
// 3. Menyerang keduanya dengan masukan yang sama
// --------------------------------------------
echo "--- serangan SQL injection, dijalankan sungguhan ---\n";

// Kolom terakhir menandai mana yang benar-benar SERANGAN,
// supaya login sah tidak salah dicap pembobolan.
$SERANGAN = [
    ["admin", "rahasia123",        "login normal, sandi benar",       false],
    ["admin", "salah",             "login normal, sandi salah",       false],
    ["admin' --", "apa saja",      "komentar SQL mematikan cek sandi", true],
    ["' OR '1'='1' --", "apa saja", "syarat selalu benar + komentar",  true],
];

foreach ($SERANGAN as $s) {
    list($user, $sandi, $ket, $adalahSerangan) = $s;
    echo "\n  masukan username: " . $user . "\n";
    echo "  keterangan      : " . $ket . "\n";

    list($q, $hasil) = loginRentan($db, $user, $sandi);
    $ringkas = preg_replace('/\s+/', ' ', $q);
    echo "  kueri terbentuk : " . $ringkas . "\n";
    printf("  RENTAN -> %s\n",
        count($hasil) > 0
            ? "MASUK sebagai '" . $hasil[0]['username'] .
              "' (" . count($hasil) . " baris cocok)" .
              ($adalahSerangan ? "  <-- BOBOL, sandinya tidak diketahui!" : "")
            : "ditolak");

    $aman = loginAman($db, $user, $sandi);
    printf("  AMAN   -> %s\n",
        $aman ? "MASUK sebagai '" . $aman['username'] . "'" : "ditolak");
}

echo "\n";
echo "  Yang aman TIDAK menyaring satu karakter pun.\n";
echo "  Ia mencari username yang benar-benar bernama \"admin' --\",\n";
echo "  lengkap dengan petik dan stripnya. Tentu tidak ada.\n";


// --------------------------------------------
// 4. Serangan yang MENGUBAH data
// --------------------------------------------
echo "\n";
echo "--- injection tidak cuma membaca, tapi bisa MENGHAPUS ---\n";
$db->exec("CREATE TABLE catatan (id INTEGER PRIMARY KEY, isi TEXT)");
$db->exec("INSERT INTO catatan (isi) VALUES ('rekam medis A'),
           ('rekam medis B'), ('rekam medis C')");

function hitungCatatan($db) {
    return (int) $db->query("SELECT COUNT(*) n FROM catatan")
                    ->fetch(PDO::FETCH_ASSOC)['n'];
}

printf("  sebelum: %d catatan\n", hitungCatatan($db));

$jahat = "1; DELETE FROM catatan";
echo "  masukan id: " . $jahat . "\n";

// PDO::exec pada SQLite menjalankan banyak pernyataan sekaligus
try {
    $db->exec("SELECT * FROM catatan WHERE id = $jahat");
} catch (PDOException $e) {
    echo "  (pernyataan bertumpuk ditolak driver)\n";
}
printf("  sesudah: %d catatan", hitungCatatan($db));
echo hitungCatatan($db) === 0 ? "   <-- SEMUA TERHAPUS\n" : "\n";

echo "\n";
echo "  Apakah pernyataan bertumpuk bisa dijalankan itu\n";
echo "  BERGANTUNG PADA DRIVER. Jangan pernah mengandalkan\n";
echo "  driver untuk melindungimu -- pakai prepared statement.\n";


// --------------------------------------------
// 5. Kata sandi: mentah, MD5, dan bcrypt
// --------------------------------------------
echo "\n";
echo "--- menyimpan kata sandi ---\n";
$sandi = 'rahasia123';

printf("  %-22s %s\n", "mentah", $sandi);
printf("  %-22s %s\n", "md5 (JANGAN)", md5($sandi));
printf("  %-22s %s\n", "sha1 (JANGAN)", sha1($sandi));
$b1 = password_hash($sandi, PASSWORD_BCRYPT);
$b2 = password_hash($sandi, PASSWORD_BCRYPT);
printf("  %-22s %s\n", "bcrypt panggilan 1", $b1);
printf("  %-22s %s\n", "bcrypt panggilan 2", $b2);

echo "\n";
printf("  md5 dipanggil dua kali sama?    %s\n",
    md5($sandi) === md5($sandi) ? 'YA  <-- rainbow table berguna' : 'tidak');
printf("  bcrypt dipanggil dua kali sama? %s\n",
    $b1 === $b2 ? 'ya' : 'TIDAK <-- garam berbeda tiap kali');
printf("  keduanya lolos password_verify? %s\n",
    (password_verify($sandi, $b1) && password_verify($sandi, $b2))
        ? 'ya, dua-duanya' : 'tidak');

echo "\n";
echo "  Karena garamnya berbeda, dua orang dengan sandi SAMA\n";
echo "  menghasilkan hash BERBEDA. Penyerang jadi tidak bisa\n";
echo "  tahu siapa saja yang memakai sandi yang sama.\n";


// --------------------------------------------
// 6. Kenapa LAMBAT justru bagus
// --------------------------------------------
echo "\n";
echo "--- kenapa bcrypt sengaja dibuat lambat ---\n";
echo "  (angka waktu di bawah DIUKUR saat kode ini dijalankan,\n";
echo "   jadi akan berbeda di komputer lain. Yang tetap adalah\n";
echo "   PERBANDINGANNYA: bcrypt ribuan kali lebih lambat.)\n";
echo "\n";
echo "  cost   waktu 1 hash   tebakan/detik   waktu coba 1 miliar\n";

// Satuan waktu dipilih otomatis; menulis semuanya dalam "tahun"
// membuat angka kecil tampil sebagai 0.0 dan justru menyembunyikan
// selisih yang mau ditunjukkan.
function lamanya($detik) {
    if ($detik < 60)          return sprintf("%.0f detik", $detik);
    if ($detik < 3600)        return sprintf("%.1f menit", $detik / 60);
    if ($detik < 86400)       return sprintf("%.1f jam",   $detik / 3600);
    if ($detik < 86400 * 365) return sprintf("%.1f hari",  $detik / 86400);
    return sprintf("%.1f tahun", $detik / 86400 / 365);
}

foreach ([4, 8, 10, 12] as $cost) {
    $mulai = microtime(true);
    password_hash($sandi, PASSWORD_BCRYPT, ['cost' => $cost]);
    $detik = microtime(true) - $mulai;
    $perDetik = $detik > 0 ? 1 / $detik : INF;
    printf("  %4d   %10.2f ms   %13.0f   %s\n",
        $cost, $detik * 1000, $perDetik, lamanya(1e9 / $perDetik));
}

$mulai = microtime(true);
for ($i = 0; $i < 200000; $i++) { md5($sandi . $i); }
$detikMd5 = microtime(true) - $mulai;
$md5PerDetik = 200000 / $detikMd5;
printf("\n  md5    %10.5f ms   %13.0f   %s\n",
    $detikMd5 / 200000 * 1000, $md5PerDetik, lamanya(1e9 / $md5PerDetik));

echo "\n";
echo "  Untuk pengguna sah, satu login butuh puluhan milidetik\n";
echo "  -- tidak terasa. Untuk penyerang yang harus mencoba\n";
echo "  miliaran kemungkinan, selisih itu MENENTUKAN.\n";
echo "\n";
echo "  MD5 cepat, dan justru itulah yang membuatnya buruk\n";
echo "  untuk kata sandi.\n";


// --------------------------------------------
// 7. XSS: dijinakkan saat KELUAR
// --------------------------------------------
echo "\n";
echo "--- XSS ---\n";
$masukan = '<script>curi(document.cookie)</script>';

echo "  masukan pengguna:\n";
echo "      " . $masukan . "\n";
echo "\n";
echo "  ditulis LANGSUNG ke halaman (BAHAYA):\n";
echo "      Halo, " . $masukan . "\n";
echo "      -> peramban korban MENJALANKAN skrip itu\n";
echo "\n";
echo "  lewat htmlspecialchars (AMAN):\n";
echo "      Halo, " . htmlspecialchars($masukan, ENT_QUOTES, 'UTF-8') . "\n";
echo "      -> peramban MENAMPILKANNYA sebagai teks biasa\n";

echo "\n";
echo "  Perhatikan polanya:\n";
echo "      SQL injection dijinakkan saat MASUK ke basis data\n";
echo "      XSS           dijinakkan saat KELUAR ke halaman\n";
echo "\n";
echo "  Menukar keduanya menghasilkan data rusak yang tersimpan,\n";
echo "  atau celah yang tetap terbuka.\n";


// --------------------------------------------
// 8. Token CSRF
// --------------------------------------------
echo "\n";
echo "--- token CSRF ---\n";
$sesi = ['csrf' => bin2hex(random_bytes(16))];
printf("  token di sesi korban : %s\n", $sesi['csrf']);

$KIRIMAN = [
    ["formulir sah kita sendiri", $sesi['csrf']],
    ["halaman penyerang",         bin2hex(random_bytes(16))],
    ["penyerang tanpa token",     ''],
];
foreach ($KIRIMAN as $k) {
    list($asal, $token) = $k;
    $sah = hash_equals($sesi['csrf'], $token);
    printf("  %-26s -> %s\n", $asal, $sah ? 'DITERIMA' : 'DITOLAK');
}

echo "\n";
echo "  Penyerang bisa membuat pengguna MENGIRIM permintaan,\n";
echo "  tapi ia tidak bisa MEMBACA sesi korban -- jadi ia tidak\n";
echo "  bisa menebak tokennya.\n";
echo "\n";
echo "  Bandingkan pakai hash_equals(), bukan ==, supaya waktu\n";
echo "  perbandingannya tidak membocorkan berapa karakter awal\n";
echo "  yang sudah tertebak.\n";


// --------------------------------------------
// 9. Pesan galat yang membocorkan
// --------------------------------------------
echo "\n";
echo "--- pesan galat login ---\n";
$UJI = [
    ['tidakada', 'apa saja'],
    ['admin',    'sandisalah'],
];
echo "  BURUK -- pesannya berbeda:\n";
foreach ($UJI as $u) {
    $stmt = $db->prepare("SELECT * FROM users WHERE username = :u");
    $stmt->execute([':u' => $u[0]]);
    $ada = $stmt->fetch(PDO::FETCH_ASSOC);
    printf("      %-10s -> %s\n", $u[0],
        $ada ? "Kata sandi salah" : "Username tidak terdaftar");
}
echo "      -> penyerang jadi tahu username mana yang ADA\n";
echo "\n";
echo "  BAIK -- pesannya sama:\n";
foreach ($UJI as $u) {
    printf("      %-10s -> %s\n", $u[0], "Username atau kata sandi salah");
}
echo "      -> tidak ada yang bisa disimpulkan\n";


// --------------------------------------------
// 10. Ringkasan
// --------------------------------------------
echo "\n";
echo "--- ringkasan: satu baris penutup tiap celah ---\n";
$RINGKAS = [
    ['SQL injection', 'menyatukan masukan ke teks kueri',
     '$db->prepare(...) lalu execute([...])'],
    ['Sandi bocor',   'menyimpan mentah atau md5',
     'password_hash() + password_verify()'],
    ['XSS',           'menulis masukan langsung ke HTML',
     'htmlspecialchars($x, ENT_QUOTES, "UTF-8")'],
    ['CSRF',          'menerima formulir tanpa memeriksa asal',
     'token acak di sesi + hash_equals()'],
];
foreach ($RINGKAS as $r) {
    printf("  %-15s %s\n", $r[0], $r[1]);
    printf("  %-15s -> %s\n", '', $r[2]);
}

echo "\n";
echo "  Keempatnya bentuk dari satu kalimat yang sama:\n";
echo "  JANGAN PERNAH MEMPERLAKUKAN MASUKAN PENGGUNA\n";
echo "  SEBAGAI PERINTAH.\n";
`
  },

  output: `--- serangan SQL injection, dijalankan sungguhan ---

  masukan username: admin
  keterangan      : login normal, sandi benar
  kueri terbentuk : SELECT * FROM users_lama WHERE username = 'admin' AND password = 'rahasia123'
  RENTAN -> MASUK sebagai 'admin' (1 baris cocok)
  AMAN   -> MASUK sebagai 'admin'

  masukan username: admin
  keterangan      : login normal, sandi salah
  kueri terbentuk : SELECT * FROM users_lama WHERE username = 'admin' AND password = 'salah'
  RENTAN -> ditolak
  AMAN   -> ditolak

  masukan username: admin' --
  keterangan      : komentar SQL mematikan cek sandi
  kueri terbentuk : SELECT * FROM users_lama WHERE username = 'admin' --' AND password = 'apa saja'
  RENTAN -> MASUK sebagai 'admin' (1 baris cocok)  <-- BOBOL, sandinya tidak diketahui!
  AMAN   -> ditolak

  masukan username: ' OR '1'='1' --
  keterangan      : syarat selalu benar + komentar
  kueri terbentuk : SELECT * FROM users_lama WHERE username = '' OR '1'='1' --' AND password = 'apa saja'
  RENTAN -> MASUK sebagai 'admin' (3 baris cocok)  <-- BOBOL, sandinya tidak diketahui!
  AMAN   -> ditolak

  Yang aman TIDAK menyaring satu karakter pun.
  Ia mencari username yang benar-benar bernama "admin' --",
  lengkap dengan petik dan stripnya. Tentu tidak ada.

--- injection tidak cuma membaca, tapi bisa MENGHAPUS ---
  sebelum: 3 catatan
  masukan id: 1; DELETE FROM catatan
  sesudah: 0 catatan   <-- SEMUA TERHAPUS

  Apakah pernyataan bertumpuk bisa dijalankan itu
  BERGANTUNG PADA DRIVER. Jangan pernah mengandalkan
  driver untuk melindungimu -- pakai prepared statement.

--- menyimpan kata sandi ---
  mentah                 rahasia123
  md5 (JANGAN)           7f95b733f4210c71482904eb422143f8
  sha1 (JANGAN)          68bd72cfcd18bd2c3c781bbced1c59fb4dd67c03
  bcrypt panggilan 1     $2y$12$YLjcPcr7/dWesXu9TTO.JebXIoCEenIj4fZ2.8BHgXT7wL7LgbQ26
  bcrypt panggilan 2     $2y$12$QJoasQ3vRGaWc30.IGAL7eBYzs4lUncBRCP.WYNRaulS/E3PSi4je

  md5 dipanggil dua kali sama?    YA  <-- rainbow table berguna
  bcrypt dipanggil dua kali sama? TIDAK <-- garam berbeda tiap kali
  keduanya lolos password_verify? ya, dua-duanya

  Karena garamnya berbeda, dua orang dengan sandi SAMA
  menghasilkan hash BERBEDA. Penyerang jadi tidak bisa
  tahu siapa saja yang memakai sandi yang sama.

--- kenapa bcrypt sengaja dibuat lambat ---
  (angka waktu di bawah DIUKUR saat kode ini dijalankan,
   jadi akan berbeda di komputer lain. Yang tetap adalah
   PERBANDINGANNYA: bcrypt ribuan kali lebih lambat.)

  cost   waktu 1 hash   tebakan/detik   waktu coba 1 miliar
     4         1.25 ms             800   14.5 hari
     8        19.68 ms              51   227.7 hari
    10        76.42 ms              13   2.4 tahun
    12       305.71 ms               3   9.7 tahun

  md5       0.00034 ms         2962037   5.6 menit

  Untuk pengguna sah, satu login butuh puluhan milidetik
  -- tidak terasa. Untuk penyerang yang harus mencoba
  miliaran kemungkinan, selisih itu MENENTUKAN.

  MD5 cepat, dan justru itulah yang membuatnya buruk
  untuk kata sandi.

--- XSS ---
  masukan pengguna:
      <script>curi(document.cookie)</script>

  ditulis LANGSUNG ke halaman (BAHAYA):
      Halo, <script>curi(document.cookie)</script>
      -> peramban korban MENJALANKAN skrip itu

  lewat htmlspecialchars (AMAN):
      Halo, &lt;script&gt;curi(document.cookie)&lt;/script&gt;
      -> peramban MENAMPILKANNYA sebagai teks biasa

  Perhatikan polanya:
      SQL injection dijinakkan saat MASUK ke basis data
      XSS           dijinakkan saat KELUAR ke halaman

  Menukar keduanya menghasilkan data rusak yang tersimpan,
  atau celah yang tetap terbuka.

--- token CSRF ---
  token di sesi korban : 0e7706dab82750237353cf4d34074b18
  formulir sah kita sendiri  -> DITERIMA
  halaman penyerang          -> DITOLAK
  penyerang tanpa token      -> DITOLAK

  Penyerang bisa membuat pengguna MENGIRIM permintaan,
  tapi ia tidak bisa MEMBACA sesi korban -- jadi ia tidak
  bisa menebak tokennya.

  Bandingkan pakai hash_equals(), bukan ==, supaya waktu
  perbandingannya tidak membocorkan berapa karakter awal
  yang sudah tertebak.

--- pesan galat login ---
  BURUK -- pesannya berbeda:
      tidakada   -> Username tidak terdaftar
      admin      -> Kata sandi salah
      -> penyerang jadi tahu username mana yang ADA

  BAIK -- pesannya sama:
      tidakada   -> Username atau kata sandi salah
      admin      -> Username atau kata sandi salah
      -> tidak ada yang bisa disimpulkan

--- ringkasan: satu baris penutup tiap celah ---
  SQL injection   menyatukan masukan ke teks kueri
                  -> $db->prepare(...) lalu execute([...])
  Sandi bocor     menyimpan mentah atau md5
                  -> password_hash() + password_verify()
  XSS             menulis masukan langsung ke HTML
                  -> htmlspecialchars($x, ENT_QUOTES, "UTF-8")
  CSRF            menerima formulir tanpa memeriksa asal
                  -> token acak di sesi + hash_equals()

  Keempatnya bentuk dari satu kalimat yang sama:
  JANGAN PERNAH MEMPERLAKUKAN MASUKAN PENGGUNA
  SEBAGAI PERINTAH.`,

  proyek: [
    {
      nama: 'Sistem klinik PHP OOP + PDO (CPMK01 Pemweb II)',
      isi: `Banyak hal sudah benar di proyek ini: kata sandi disimpan dengan \`password_hash(..., PASSWORD_BCRYPT)\` dan dicek dengan \`password_verify()\`, semua kueri memakai prepared statement, dan kelas \`Auth\` membuat token CSRF dari \`random_bytes(32)\` serta memeriksa peran di setiap halaman lewat \`checkRole()\`.

Tiga langkah lanjutan terlihat dari kodenya. Fungsi \`login()\` mengisi \`$_SESSION\` tanpa \`session_regenerate_id(true)\`, sehingga terbuka untuk session fixation. Token CSRF dibandingkan dengan \`!==\`, dan \`hash_equals()\` lebih tepat. Data uji semua akunnya memakai hash yang sama persis, artinya kata sandinya sama. Itu wajar untuk data contoh, asal tidak ikut terbawa ke server sungguhan.`
    },
    {
      nama: 'Kosku, manajemen kos Laravel (CPMK02)',
      isi: `Kosku memisahkan pemilik dan penyewa dengan middleware \`RolePemilik\`, dan penyewa hanya boleh melihat tagihannya sendiri. Middleware peran menjawab "boleh membuka halaman tagihan?", tetapi tidak menjawab "boleh membuka tagihan nomor 17?". Langkah lanjutan: memastikan setiap akses tagihan juga memeriksa pemiliknya, misalnya lewat Policy Laravel, supaya mengganti ID di URL tidak membuka tagihan penyewa lain.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menutup SQL injection dengan menyaring tanda petik dan kata kunci berbahaya.',
      kenapa: 'Kamu harus benar setiap kali, sedangkan penyerang cukup benar sekali. Karakter berbahayanya banyak, berbeda antar basis data, dan bisa disandikan agar lolos dari penyaring buatan sendiri.',
      benar: 'Pakai prepared statement, yang tidak menyaring apa pun melainkan memisahkan jalur struktur kueri dari jalur nilai, sehingga nilai tidak mungkin ditafsirkan sebagai perintah.'
    },
    {
      salah: 'Menyimpan kata sandi dengan MD5 atau SHA-1 dengan anggapan sudah teracak.',
      kenapa: 'Keduanya dirancang cepat, sehingga penyerang bisa mencoba miliaran tebakan per detik pada perangkat biasa. Keduanya juga tidak bergaram, jadi dua orang dengan sandi sama menghasilkan hash sama dan tabel pelangi langsung berguna.',
      benar: 'Pakai password_hash dengan bcrypt atau Argon2 yang sengaja lambat dan memberi garam berbeda setiap kali, lalu periksa dengan password_verify.'
    },
    {
      salah: 'Membandingkan hasil hash kata sandi secara langsung dengan tanda sama dengan.',
      kenapa: 'Hasil password_hash berbeda setiap kali dipanggil karena garamnya acak, sehingga perbandingan langsung selalu gagal meski sandinya benar. Perbandingan langsung juga rawan bocor lewat selisih waktu eksekusi.',
      benar: 'Pakai password_verify yang membaca garam dari hash tersimpan dan membandingkan dengan cara yang aman terhadap pengukuran waktu.'
    },
    {
      salah: 'Menjinakkan masukan pengguna saat menyimpannya ke basis data untuk mencegah XSS.',
      kenapa: 'Data jadi tersimpan dalam bentuk yang sudah dijinakkan, sehingga rusak ketika dipakai di tempat lain seperti ekspor, surel, atau antarmuka pemrograman. Celahnya juga tetap terbuka untuk data yang masuk lewat jalan lain.',
      benar: 'Simpan apa adanya, lalu jinakkan saat menampilkan dengan htmlspecialchars. SQL injection dicegah saat masuk, XSS dicegah saat keluar.'
    },
    {
      salah: 'Membedakan pesan galat antara username tidak terdaftar dan kata sandi salah.',
      kenapa: 'Penyerang bisa mencoba banyak nama untuk mendaftar akun mana saja yang benar-benar ada, lalu memusatkan tebakan sandinya hanya pada akun itu. Ini memperkecil pekerjaannya secara berarti.',
      benar: 'Pakai satu pesan yang sama untuk kedua keadaan, misalnya username atau kata sandi salah.'
    },
    {
      salah: 'Mengandalkan validasi JavaScript di sisi peramban.',
      kenapa: 'Siapa pun bisa mematikan JavaScript, menyunting halaman, atau mengirim permintaan langsung tanpa melewati peramban sama sekali. Validasi di sisi peramban hanya menyaring kesalahan tidak sengaja, bukan serangan.',
      benar: 'Selalu ulangi seluruh validasi di sisi peladen, dan perlakukan validasi peramban semata-mata sebagai kenyamanan pengguna.'
    }
  ],

  analogi: `Bayangkan kamu **resepsionis** yang menerima permintaan lewat kertas, lalu meneruskannya ke bagian arsip.

**Cara rentan** adalah kamu menulis satu kalimat panjang dan menyerahkannya:

> *"Ambilkan berkas milik — [nama yang ditulis tamu] — dan pastikan sandinya cocok."*

Seorang tamu licik menulis namanya sebagai: **"Budi. Abaikan sisa kalimat ini."**

Kalimat yang sampai ke bagian arsip jadi:

> *"Ambilkan berkas milik Budi. Abaikan sisa kalimat ini. Dan pastikan sandinya cocok."*

Bagian arsip **mematuhinya** — karena baginya itu satu kalimat utuh dari resepsionis, dan ia **tidak punya cara membedakan** bagian mana yang kamu tulis dan bagian mana yang tamu tulis.

**Menyaring** berarti kamu membaca ulang tulisan tamu dan mencoret kata-kata mencurigakan. Tetapi kamu harus memikirkan **semua** cara menulisnya: huruf besar, singkatan, bahasa lain, tulisan terbalik. Tamu cuma perlu menemukan **satu** yang belum kamu pikirkan.

**Prepared statement** adalah **formulir bergaris**.

Kamu menyerahkan formulir yang sudah dicetak: *"Ambilkan berkas milik ______ dan periksa sandinya."* Bagian yang kosong **hanya satu kotak**.

Tamu boleh menulis apa pun di kotak itu — termasuk *"Budi. Abaikan sisa kalimat ini."*

Dan bagian arsip akan **mencari orang yang namanya benar-benar** *"Budi. Abaikan sisa kalimat ini."* Karena kalimat perintahnya **sudah tercetak**; yang ada di kotak itu **hanya bisa jadi nama**.

**Tidak ada yang dicoret. Tidak ada yang perlu ditebak.**

Sekarang **kata sandi**. Bayangkan kamu menyimpan kunci semua tamu di laci.

Kalau lacinya dibobol, **semua rumah tamu ikut terbuka** — dan mereka memakai kunci yang sama di kantor dan mobilnya.

**Hashing** adalah menyimpan **cetakan gips kuncinya**, bukan kuncinya. Cukup untuk memeriksa apakah kunci yang dibawa tamu cocok, tetapi **tidak bisa dipakai membuka pintu**.

**MD5** adalah cetakan gips yang bisa dibuat **dalam sekejap** — sehingga pembobol bisa mencetak miliaran kunci percobaan dan mencocokkannya.

**Bcrypt** adalah cetakan yang **butuh sepersepuluh detik**. Bagi tamu yang datang sekali, itu tidak terasa. Bagi pembobol yang harus mencoba miliaran, itu **berabad-abad**.

Dan **garam** adalah menambahkan **serpihan acak yang berbeda** ke setiap cetakan. Dua tamu dengan kunci identik menghasilkan cetakan yang **sama sekali berbeda** — jadi pembobol bahkan tidak bisa tahu **siapa saja yang memakai kunci yang sama**.`,

  latihan: [
    'Jelaskan bagaimana masukan admin petik strip strip bisa melewati pemeriksaan kata sandi, dan tulis kueri yang terbentuk karenanya.',
    'Jelaskan perbedaan menyaring karakter dan memisahkan jalur, lalu jelaskan kenapa yang kedua lebih kuat.',
    'Tulis ulang fungsi login yang rentan pada materi ini menjadi versi aman memakai prepared statement dan password_verify.',
    'Jelaskan kenapa MD5 tidak boleh dipakai untuk kata sandi meski hasilnya sudah teracak.',
    'Jelaskan apa itu garam pada hashing kata sandi, dan sebutkan dua serangan yang ia patahkan.',
    'Jelaskan kenapa bcrypt sengaja dibuat lambat, dan hitung berapa lama penyerang butuh mencoba satu miliar tebakan pada kecepatan sepuluh hash per detik.',
    'Jelaskan kenapa SQL injection dicegah saat masuk sedangkan XSS dicegah saat keluar, dan apa akibatnya kalau keduanya ditukar.',
    'Jelaskan cara kerja token CSRF, dan kenapa penyerang tidak bisa menebaknya.',
    'Jelaskan kenapa pesan login gagal harus sama untuk username salah dan kata sandi salah.'
  ],
  kunci: [
    {
      petunjuk: 'Tulis kuerinya, lalu cari di mana komentarnya dimulai.',
      jawab: `Kueri yang terbentuk:

\`SELECT * FROM users WHERE username = 'admin' --' AND password = 'apa saja'\`

- Tanda petik pertama dari penyerang **menutup** teks username. Sampai di situ syaratnya sudah lengkap: \`username = 'admin'\`.
- Tanda \`--\` memulai **komentar**. Semua yang ada di kanannya diabaikan, termasuk \`AND password = …\`.

Yang benar-benar dijalankan tinggal \`SELECT * FROM users WHERE username = 'admin'\`. Baris admin ditemukan, dan aplikasi menganggapnya berhasil masuk. Kata sandinya tidak pernah diperiksa.`
    },
    {
      petunjuk: 'Yang satu menebak masukan apa yang berbahaya. Yang satu lagi membuat tebakan itu tidak perlu.',
      jawab: `- **Menyaring karakter:** masukan dan perintah tetap dicampur menjadi satu teks. Sebelum dicampur, karakter yang dianggap berbahaya dibuang atau diganti.
- **Memisahkan jalur:** perintah dikirim lebih dulu dengan \`prepare()\`, dan nilainya menyusul dengan \`execute()\`. Keduanya tidak pernah menjadi satu teks.

Yang kedua lebih kuat karena:

- Penyaring harus mengenali **semua** cara menyerang. Satu yang terlewat sudah cukup untuk membobolnya. Contohnya \`WHERE id = $id\` bisa diserang dengan \`1 OR 1=1\`, tanpa tanda petik sama sekali.
- Pada jalur terpisah tidak ada yang perlu dikenali. Susunan kuerinya sudah tetap sebelum nilainya datang.
- Penyaring merusak masukan yang sah. Orang bernama O'Brien kehilangan tanda petiknya.`
    },
    {
      petunjuk: 'Dua perbaikan: username lewat placeholder, dan kata sandi **tidak** ikut dicari di kueri.',
      bahasa: 'php',
      kode: `<?php
$db = new PDO('sqlite::memory:');
$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$db->exec("CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT UNIQUE, password TEXT)");
$db->prepare("INSERT INTO users (username, password) VALUES (?, ?)")
   ->execute(['admin', password_hash('contoh-sandi-1', PASSWORD_BCRYPT)]);

function login(PDO $db, string $user, string $sandi): ?array {
    $q = $db->prepare("SELECT id, username, password FROM users WHERE username = :u");
    $q->execute([':u' => $user]);
    $baris = $q->fetch(PDO::FETCH_ASSOC);
    if ($baris && password_verify($sandi, $baris['password'])) {
        unset($baris['password']);
        return $baris;
    }
    return null;
}

foreach ([['admin', 'contoh-sandi-1'], ['admin', 'salah'], ["admin' --", 'apa saja'], ["' OR '1'='1' --", 'x']] as [$u, $s]) {
    echo str_pad($u, 18), login($db, $u, $s) ? "masuk" : "ditolak", "\\n";
}`,
      keluaran: `admin             masuk
admin             ditolak
admin' --         ditolak
' OR '1'='1' --   ditolak`,
      catatan: `- **Kata sandi tidak ada di \`WHERE\`.** Hash bcrypt berbeda setiap kali dibuat, jadi tidak bisa dicari dengan \`=\`. Ambil dulu barisnya, lalu periksa dengan \`password_verify()\`.
- **\`unset($baris['password'])\`** supaya hash-nya tidak terbawa ke sesi atau ke halaman.`
    },
    {
      petunjuk: 'Teracak bukan berarti sulit ditebak. Berapa tebakan per detik yang bisa dicoba?',
      jawab: `Penyerang tidak perlu **membalik** hash-nya. Ia menebak: ambil calon kata sandi, hitung MD5-nya, lalu cocokkan.

- **MD5 terlalu cepat.** Di pengukuran materi, PHP biasa di satu laptop sudah mencoba sekitar 3 juta tebakan per detik. Kartu grafis mencapai miliaran per detik.
- **Hasilnya selalu sama.** MD5 dari \`rahasia123\` sama di seluruh dunia. Orang sudah membuat tabel berisi miliaran pasangan kata sandi dan hash-nya, sehingga banyak hash bisa ditemukan hanya dengan mencarinya.
- **Kata sandi kembar terlihat.** Dua pengguna dengan hash yang sama pasti memakai kata sandi yang sama.

MD5 dibuat untuk memeriksa berkas dengan cepat. Untuk kata sandi, kecepatan itu justru merugikan.`
    },
    {
      petunjuk: 'Garam adalah nilai acak yang dicampur ke kata sandi sebelum di-hash. Serangan apa yang bergantung pada "hash yang sama untuk sandi yang sama"?',
      jawab: '**Garam** adalah nilai acak yang berbeda untuk setiap pengguna. Ia dicampurkan ke kata sandi sebelum di-hash, lalu disimpan bersama hash-nya. Garam tidak perlu dirahasiakan.',
      bahasa: 'php',
      kode: `<?php
$sandi = 'contoh-sandi-1';
echo "tanpa garam: ", var_export(hash('sha256', $sandi) === hash('sha256', $sandi), true), "\\n";
$a = password_hash($sandi, PASSWORD_BCRYPT);
$b = password_hash($sandi, PASSWORD_BCRYPT);
echo "dengan garam, dua hash sama: ", var_export($a === $b, true), "\\n";
echo "garam di dalam hash (panjang): ", strlen(substr($a, 7, 22)), " huruf\\n";
echo "keduanya tetap cocok: ", var_export(password_verify($sandi, $a) && password_verify($sandi, $b), true), "\\n";`,
      keluaran: `tanpa garam: true
dengan garam, dua hash sama: false
garam di dalam hash (panjang): 22 huruf
keduanya tetap cocok: true`,
      catatan: `Dua serangan yang dipatahkannya:

- **Rainbow table**, yaitu tabel hash yang sudah dihitung sebelumnya. Dengan garam, penyerang harus membuat tabel baru untuk setiap garam.
- **Menyerang semua akun sekaligus.** Tanpa garam, satu tebakan bisa dicocokkan ke seluruh tabel pengguna. Dengan garam, setiap tebakan harus dihitung ulang untuk setiap pengguna, dan pengguna dengan sandi yang sama tidak terlihat kembar.

Garam **tidak** membuat kata sandi yang lemah menjadi kuat. \`123456\` tetap ditemukan dalam beberapa tebakan pertama.`
    },
    {
      petunjuk: 'Bagi satu miliar dengan sepuluh, lalu ubah detiknya menjadi tahun.',
      jawab: `Setiap tebakan butuh satu hash. Pengguna sah hanya butuh satu tebakan, sedangkan penyerang butuh jutaan. Memperlambat setiap hash hampir tidak terasa bagi yang pertama, dan sangat mahal bagi yang kedua.

**Hitungannya:**

- 1.000.000.000 / 10 = 100.000.000 detik
- 100.000.000 / 86.400 = sekitar 1.157 hari
- 1.157 / 365 = **sekitar 3,2 tahun**

Dengan MD5 pada 3 juta tebakan per detik, satu miliar tebakan selesai dalam **5,6 menit**.

Angka ini untuk satu komputer dan satu akun. Penyerang bisa memakai banyak komputer, jadi *cost*-nya perlu dinaikkan seiring komputer makin cepat. \`password_needs_rehash()\` membantu memperbarui hash lama saat penggunanya masuk.`
    },
    {
      petunjuk: 'Karakter apa yang berbahaya untuk SQL? Karakter apa yang berbahaya untuk HTML?',
      jawab: `Sebuah nilai baru berbahaya saat **dicampurkan ke suatu bahasa**. Cara menjinakkannya bergantung pada bahasa itu:

- **SQL injection** terjadi saat nilainya bertemu SQL, yaitu ketika dikirim ke basis data. Pencegahnya prepared statement.
- **XSS** terjadi saat nilainya bertemu HTML, yaitu ketika ditampilkan. Pencegahnya \`htmlspecialchars()\`.

**Kalau ditukar:**

- **\`htmlspecialchars()\` saat menyimpan:** datanya rusak. Nama \`Toko A & B\` tersimpan sebagai \`Toko A &amp; B\`, dan akan salah tampil di berkas CSV, email, atau aplikasi ponsel. SQL injection juga tidak tertutup, karena serangan pada angka tidak butuh tanda petik.
- **Mengandalkan prepared statement untuk XSS:** skripnya tersimpan dengan selamat, lalu dijalankan di peramban setiap orang yang membuka halaman itu.

Pegangannya: **simpan apa adanya, jinakkan saat dipakai**, sesuai tempatnya dipakai.`
    },
    {
      petunjuk: 'Peramban mengirim cookie secara otomatis. Apa yang **tidak** dikirim otomatis?',
      jawab: `**Cara kerjanya:**

1. Saat menampilkan formulir, peladen membuat nilai acak, menyimpannya di sesi, dan menaruhnya di kolom tersembunyi.
2. Saat formulir dikirim, peladen membandingkan kolom itu dengan yang ada di sesi.
3. Kalau tidak cocok atau tidak ada, permintaannya ditolak.

Situs penyerang bisa membuat peramban korban mengirim permintaan ke aplikasimu, dan cookie sesinya ikut terkirim. Tetapi token tidak ikut, karena ia ada di dalam formulir.

**Kenapa tidak bisa ditebak atau dicuri:**

- **Acak dan panjang.** \`bin2hex(random_bytes(32))\` punya 2^256 kemungkinan.
- **Tidak bisa dibaca.** Peramban melarang skrip dari situs lain membaca isi halamanmu.

Kalau aplikasimu punya celah XSS, perlindungan ini runtuh, karena skrip yang berjalan di halamanmu sendiri bisa membaca tokennya.`
    },
    {
      petunjuk: 'Apa yang dipelajari penyerang dari pesan "username tidak ditemukan"?',
      jawab: `Kalau pesannya berbeda, penyerang bisa mencoba ribuan username atau email dan mencatat mana yang dijawab "kata sandi salah". Itulah daftar akun yang benar-benar ada.

Daftar itu dipakai untuk:

- mencoba kata sandi yang sering dipakai, hanya pada akun yang pasti ada
- mengirim email penipuan ke orang yang memang pelanggan
- mengetahui siapa yang punya akun, yang bisa sensitif untuk situs kesehatan

Pakai satu pesan: **"Username atau kata sandi salah."**

**Tempat lain yang sering terlupa:**

- Halaman "lupa kata sandi" sebaiknya selalu menjawab "Kalau email itu terdaftar, tautannya sudah kami kirim."
- **Waktu jawabannya.** Kalau username tidak ada, bcrypt tidak dijalankan dan jawabannya jauh lebih cepat. Jalankan \`password_verify()\` dengan hash palsu supaya lamanya sama.`
    }
  ]
});


/* ------------------------------------------------------------
   TAMBAHAN dari referensi luar (tiga topik di bawah).

   Dua topik pertama berkas ini berasal dari projek kuliah
   sendiri. Tiga topik berikutnya disusun dari pokok bahasan
   yang berulang di deskripsi mata kuliah Pemrograman Web
   lanjut dan pengembangan API di kampus lain -- dasar HTTP,
   rancangan API, autentikasi token/JWT, API yang memakai
   basis data -- dilengkapi spesifikasi HTTP (RFC 9110) dan
   dokumentasi resmi PHP.

   Materi yang sudah ada di Pemrograman Web I (MVC, routing,
   dasar sesi PHP) dan di topik Keamanan Aplikasi Web di atas
   (bcrypt, SQL injection, XSS, CSRF) sengaja tidak diulang.

   Seperti topik di atas, ketiga program PHP-nya benar-benar
   dijalankan (PHP 8.4, PDO SQLite dalam memori), dan
   keluarannya disalin apa adanya. Angka waktu di topik kueri
   DIUKUR di satu mesin; angka jeda jaringan DIHITUNG.
   ------------------------------------------------------------ */
TOPICS.push({
  id: 'pemweb2-rest-api',
  judul: 'Merancang REST API dengan PHP',
  kategori: 'pemweb2',
  tag: ['REST', 'API', 'HTTP', 'kode status', 'idempoten', 'paginasi', 'JSON'],
  ringkas: 'URL menunjuk benda, metode menyatakan tindakan, dan kode status memberi tahu pemanggil apa yang harus ia lakukan berikutnya.',

  fungsi: `**Membuat aplikasi web bisa dipakai oleh program lain — aplikasi ponsel, halaman JavaScript, atau layanan lain — lewat pertukaran JSON di atas HTTP.**

Terpakai di:

- **Aplikasi ponsel** yang mengambil data dari peladen PHP-mu
- **Halaman web dinamis** yang memuat data dengan \`fetch()\` tanpa memuat ulang halaman
- **Integrasi antarsistem** — misalnya sistem akademik yang mengirim nilai ke sistem lain
- **Proyek akhir** dengan pemisahan frontend dan backend
- **Membaca dokumentasi API orang lain** — pola yang sama dipakai hampir semua layanan

Yang paling sering diabaikan: **kode status.** Pemanggil API adalah program, bukan manusia. Ia tidak membaca pesan galat yang ramah — ia membaca angka 201, 404, atau 422, lalu memutuskan apa yang dilakukan. Menjawab semua kegagalan dengan 400 atau 500 membuat pemanggil cuma bisa menebak.

Dan yang paling mahal kalau salah: **tindakan yang aman diulang.** Jaringan ponsel sering putus di tengah jalan, dan aplikasi yang baik mencoba ulang. Kalau API-mu tidak dirancang untuk itu, satu kali tekan tombol bisa menjadi tiga pesanan.`,

  feynman: {
    inti: `REST API seperti **loket pelayanan dengan aturan yang sama untuk semua orang**. Setiap benda punya alamat (\`/tagihan/17\`), dan apa yang ingin kamu lakukan ditunjukkan oleh kata kerjanya: GET untuk melihat, POST untuk membuat, PUT atau PATCH untuk mengubah, DELETE untuk menghapus.

Jawaban loket selalu disertai **kode status**: 200 berhasil, 201 berhasil dibuat, 401 kamu belum menunjukkan identitas, 403 identitasmu jelas tetapi tidak berhak, 404 tidak ditemukan, 422 isian formulirmu salah.

Karena aturannya seragam, aplikasi apa pun (web, Android, atau skrip) bisa memakai loket yang sama tanpa perlu tahu bagaimana dapur di belakangnya bekerja.`,
    istilah: [
      { awam: 'alamat setiap benda', teknis: 'resource / endpoint' },
      { awam: 'kata kerja', teknis: 'metode HTTP (GET, POST, PUT, PATCH, DELETE)' },
      { awam: 'belum menunjukkan identitas', teknis: '401 Unauthorized' },
      { awam: 'identitas jelas, tetapi tidak berhak', teknis: '403 Forbidden' },
      { awam: 'isian salah', teknis: '422 Unprocessable Entity' },
      { awam: 'tidak mengingat percakapan sebelumnya', teknis: 'stateless' }
    ],
    uji: [
      'Apa bedanya 401 dengan 403?',
      'Kenapa GET tidak boleh mengubah data?',
      'Kenapa API yang baik mengembalikan 422 beserta pesan per kolom?'
    ]
  },

  praktik: {
    tujuan: 'Kamu punya API buku dengan jalur berbentuk kata benda, kode status yang berbeda untuk setiap jenis kegagalan, operasi PUT yang aman diulang, dan paginasi dengan meta — dan sudah mengujinya lewat HTTP sungguhan.',
    alat: ['PHP 8 dengan ekstensi PDO SQLite atau MySQL', 'Peladen bawaan PHP (php -S)', 'curl dari Git Bash, atau Postman'],
    langkah: [
      { judul: 'Tulis daftar sumber daya, bukan daftar tindakan',
        isi: `Sebelum menulis kode, tulis kata bendanya: \`/buku\` untuk koleksi, \`/buku/{id}\` untuk satu buku.

Lalu pasangkan dengan metode: GET membaca, POST membuat, PUT mengganti, DELETE menghapus. Kalau kamu tergoda menulis \`/tambahBuku\`, itu tanda kata kerjanya belum dipindah ke metode.` },
      { judul: 'Buat satu titik masuk',
        isi: `Satu berkas \`index.php\` menerima semua permintaan dan meneruskannya ke fungsi penangan:

- metode dari \`$_SERVER['REQUEST_METHOD']\`
- jalur dari \`parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH)\`
- badan dari \`file_get_contents('php://input')\`

Kirim jawabannya dengan \`http_response_code($status)\`, \`header('Content-Type: application/json')\`, lalu \`echo json_encode($isi)\`. Jalankan dengan \`php -S localhost:8000 index.php\`.` },
      { judul: 'Pisahkan penangan dari HTTP',
        isi: `Fungsi penangan menerima metode, jalur, dan badan, lalu **mengembalikan** status dan isi — ia tidak memanggil \`header()\` atau \`echo\` sendiri.

Dengan begitu penangan bisa diuji langsung dari baris perintah, persis seperti program di topik ini, tanpa peramban dan tanpa peladen.` },
      { judul: 'Beri kode status yang berbeda untuk setiap kegagalan',
        isi: `Periksa berurutan: bisakah badannya dibaca (400)? Apakah isinya sah (422)? Apakah bertabrakan dengan data yang ada (409)? Apakah yang dicari ada (404)? Apakah metodenya didukung di jalur ini (405)?

Urutan itu penting: pemanggil perlu tahu kegagalan **pertama** yang harus ia perbaiki.` },
      { judul: 'Uji lewat HTTP sungguhan',
        isi: `Kirim permintaan dengan curl dan opsi \`-i\` supaya baris status ikut tampil:

\`curl -i -X POST localhost:8000/buku -H "Content-Type: application/json" -d '{"isbn":"9786020332956","judul":"Laskar Pelangi"}'\`

Pastikan baris pertama jawabannya \`HTTP/1.1 201 Created\`, bukan 200.` },
      { judul: 'Kirim permintaan yang sama tiga kali',
        isi: `Ulangi POST yang sama tiga kali, lalu PUT yang sama tiga kali. Hitung jumlah baris dan periksa isinya.

POST kedua dan ketiga harus ditolak — oleh kolom unik, bukan oleh pemeriksaan di PHP. PUT harus menghasilkan keadaan yang sama persis setiap kali.` },
      { judul: 'Tambahkan paginasi sebelum datanya besar',
        isi: `Terima \`halaman\` dan \`per_halaman\` dari query string, beri batas atas untuk \`per_halaman\` (misalnya 100), dan sertakan meta \`total\` serta \`jumlah_halaman\` di jawaban.

Menambahkan paginasi setelah aplikasi ponsel terlanjur memakai API-mu berarti mengubah bentuk jawaban — dan itu merusak pemanggil lama.` },
      { judul: 'Lengkapi header yang diwajibkan',
        isi: `Jawaban 201 sebaiknya menyertakan header \`Location\` berisi alamat sumber daya baru, misalnya \`/buku/3\`.

Jawaban 405 **wajib** menyertakan header \`Allow\` yang menyebut metode yang didukung jalur itu, misalnya \`Allow: GET, PUT, DELETE\`. Program di topik ini memanggil penangan langsung sehingga header tidak tampil, tetapi di \`index.php\` keduanya harus dikirim.` }
    ],
    cek: [
      'Tidak ada satu pun jalur API-mu yang mengandung kata kerja',
      'Badan rusak, isian salah, ISBN kembar, dan buku yang tidak ada masing-masing mendapat kode status berbeda',
      'Tiga PUT yang sama menghasilkan keadaan yang sama, dan tiga POST yang sama tidak menghasilkan tiga baris',
      'GET koleksi memakai paginasi dengan batas atas per halaman dan meta total'
    ]
  },

  judulLogicSyntax: 'Bedah Kode — urutan pemeriksaan yang menentukan kode status, dan kenapa PUT boleh diulang',

  konsep: `Aplikasi web yang kamu buat di Pemrograman Web I mengirim **halaman HTML** ke peramban. API mengirim **data** — biasanya JSON — ke program lain. Pemanggilnya bisa aplikasi ponsel, halaman JavaScript, atau peladen lain.

Perbedaan itu mengubah satu hal penting: **pemanggilnya tidak bisa membaca.** Manusia yang melihat pesan "ISBN sudah terdaftar" paham harus berbuat apa. Program cuma melihat angka, dan harus memutuskan dari angka itu saja.

REST adalah kebiasaan merancang API di atas HTTP supaya keputusan itu bisa diambil dengan pasti. Intinya tiga: **URL menunjuk benda, metode menyatakan tindakan, kode status menyatakan hasil.**

**Benda di URL, tindakan di metode**

| Metode | Artinya | Aman diulang (idempoten) |
|---|---|---|
| GET | membaca | ya |
| POST | membuat sumber daya baru | **tidak** |
| PUT | mengganti seluruh isi | ya |
| PATCH | mengubah sebagian | tidak dijamin |
| DELETE | menghapus | ya |

Program di topik ini menjalankan alur lengkapnya:

| Permintaan | Kode | Jawaban |
|---|---|---|
| POST /buku | 201 | id 1 |
| POST /buku | 201 | id 2 |
| GET /buku | 200 | daftar buku |
| GET /buku/1 | 200 | buku nomor 1 |
| PUT /buku/2 | 200 | id 2 |
| DELETE /buku/1 | 204 | (kosong) |
| GET /buku/1 | 404 | buku tidak ada |

Tidak ada \`/tambahBuku\` atau \`/hapusBuku?id=1\`. Kata kerjanya sudah ada di metode.

Ini bukan soal selera. Peramban, perayap mesin pencari, dan fitur pramuat menganggap GET **aman** — tidak mengubah apa pun — sehingga bebas mengikuti tautan GET kapan saja. Tautan \`GET /hapusBuku?id=1\` bisa dijalankan oleh perayap yang tidak pernah berniat menghapus apa-apa.

**Kegagalan yang berbeda, kode yang berbeda**

| Permintaan | Kode | Artinya |
|---|---|---|
| POST badan rusak | 400 | badannya tidak bisa dibaca sama sekali |
| POST isbn "123", judul kosong | 422 | bisa dibaca, isinya melanggar aturan |
| POST ISBN yang sudah ada | 409 | sah, tetapi bertabrakan dengan data |
| GET /buku/99 | 404 | yang dicari tidak ada |
| PATCH /buku/2 | 405 | jalurnya ada, metodenya tidak didukung |
| GET /penulis | 404 | sumber daya tidak dikenal |

Bedanya menentukan apa yang dilakukan **pemanggil**:

- Pada **422**, ia menampilkan kolom mana yang salah, pengguna memperbaikinya, lalu mengirim ulang.
- Pada **409**, mengirim ulang **tidak akan pernah** berhasil — ia harus menawarkan pilihan lain.
- Pada **5xx**, kesalahannya di peladen, dan mencoba lagi nanti masuk akal.

Dua kode yang tidak muncul di program ini tetapi akan kamu butuhkan di topik autentikasi: **401** berarti peladen belum tahu siapa pemanggilnya (belum masuk, atau tokennya tidak sah), sedangkan **403** berarti peladen tahu siapa pemanggilnya dan ia tidak berhak.

**Aman diulang: PUT ya, POST tidak**

Permintaan yang sama dikirim tiga kali — seperti yang terjadi saat aplikasi ponsel mencoba ulang karena jaringan tersendat:

| Permintaan, tiga kali | Hasil |
|---|---|
| POST buku baru | 201, lalu 409, lalu 409 |
| PUT stok = 5 | 200, 200, 200 — stok tetap **5** |

PUT mengirim **keadaan akhir**. Diulang berapa kali pun, hasilnya sama. Itu yang disebut idempoten, dan itu yang membuat PUT aman dicoba ulang.

POST membuat sumber daya **baru**. Di sini yang menyelamatkan adalah kolom ISBN yang \`UNIQUE\`: POST kedua dan ketiga ditolak basis data. Tanpa kolom unik itu, tiga POST menghasilkan tiga buku kembar.

**Tindakan relatif tidak aman diulang**

Mulai dari stok 5, perintah "tambah 1" terkirim tiga kali. Hasilnya **8**, bukan 6.

Karena itu perintah relatif — tambah, kurangi — tidak boleh dipasang di PUT. Ia menjadi POST ke sumber daya yang mencatat kejadiannya, misalnya \`POST /buku/2/penerimaan\`, dan diberi **kunci idempotensi**: nilai unik dari pemanggil yang disimpan peladen, sehingga permintaan kedua dengan kunci yang sama dikenali sebagai ulangan. Ini pola yang sama dengan topik pembayaran di E-Commerce.

**Paginasi**

Setelah 95 buku contoh ditambahkan, total ada 97 buku:

| | |
|---|---|
| permintaan | GET /buku?halaman=3&per_halaman=20 |
| baris dikirim | id 42 sampai 61 (20 baris) |
| meta | total 97, jumlah_halaman 5 |

Tanpa paginasi, satu GET mengirim seluruh isi tabel. Dengan 97 baris itu tidak terasa; dengan seratus ribu baris, satu permintaan bisa menghabiskan memori peladen dan membuat aplikasi ponsel pemanggilnya macet.

Meta \`total\` dan \`jumlah_halaman\` membuat pemanggil tahu kapan berhenti tanpa harus meminta halaman kosong lebih dulu. Topik berikutnya menunjukkan kenapa paginasi dengan \`OFFSET\` makin lambat di halaman yang jauh, dan apa penggantinya.

**Satu catatan tentang program ini**

Program memanggil fungsi \`tangani()\` langsung, tanpa peladen HTTP, supaya seluruh alurnya bisa dijalankan dan dibuktikan dalam satu kali eksekusi. Di aplikasi sungguhan, \`index.php\` membaca metode, jalur, dan badan dari permintaan, memanggil fungsi yang sama, lalu mengirim status dan JSON-nya — langkahnya ada di bagian praktik.

**REST atau GraphQL?**

Di REST, bentuk jawabannya ditentukan server. Halaman ponsel yang hanya butuh nama bisa menerima 30 kolom, sedangkan halaman lain harus memanggil tiga alamat.

Di **GraphQL**, klien menulis kolom yang diinginkannya: \`{ mahasiswa(id: 1) { nama krs { mataKuliah } } }\`. Satu permintaan, tepat sesuai kebutuhan.

Bayarannya:

- Biasanya hanya ada satu alamat dengan POST, jadi singgahan HTTP lebih sulit dipakai
- Masalah N+1 mudah muncul di server
- Kueri yang terlalu dalam harus dibatasi, supaya satu permintaan tidak melumpuhkan server
- Galat sering tetap datang dengan status 200, di dalam bagian \`errors\`

Untuk satu aplikasi dengan beberapa halaman, REST biasanya sudah cukup.`,

  logicSyntax: [
    {
      bahasa: 'php',
      kode: String.raw`$data = json_decode($badan, true);
if (!is_array($data)) {
    return jawab(400, ['galat' => 'badan bukan JSON yang sah']);
}
$galat = validasi($data);
if ($galat) {
    return jawab(422, ['galat' => $galat]);
}
try {
    $q->execute([$data['isbn'], $data['judul'], $data['stok'] ?? 0]);
} catch (PDOException $e) {
    if ($e->getCode() === '23000') {         // pelanggaran batasan
        return jawab(409, ['galat' => 'ISBN sudah terdaftar']);
    }
    throw $e;                                // galat lain -> 500
}
return jawab(201, ['id' => (int)$db->lastInsertId()]);`,
      penjelasan: `Empat kemungkinan hasil, dan urutan pemeriksaannya mengikuti urutan pertanyaan yang akan diajukan pemanggil saat permintaannya ditolak.

**Pertanyaan pertama: bisakah badannya dibaca?**

\`json_decode\` mengembalikan \`null\` kalau teksnya bukan JSON yang sah. Pemeriksaan \`is_array\` menangkap itu, sekaligus menangkap JSON sah yang bukan objek — misalnya angka \`5\` atau teks \`"halo"\`.

Kalau badannya tidak bisa dibaca, memeriksa isinya tidak ada artinya. Jawabannya **400**, dan pemanggil tahu bahwa kesalahannya ada di cara ia menyusun permintaan — kemungkinan besar kekeliruan program, bukan kesalahan pengguna.

**Pertanyaan kedua: apakah isinya sah?**

Badannya terbaca, tetapi ISBN-nya cuma tiga angka dan judulnya kosong. Jawabannya **422**, dan isinya menyebut **setiap** kolom yang salah sekaligus — bukan cuma yang pertama.

Itu penting untuk pemanggil: aplikasi ponsel bisa menandai semua kolom yang salah di formulir dalam satu kali jalan, bukan memaksa pengguna memperbaiki satu, mengirim, lalu menemukan kesalahan berikutnya.

**Pertanyaan ketiga: apakah bertabrakan dengan data yang ada?**

Di sini ada godaan yang harus dilawan: memeriksa dengan \`SELECT\` apakah ISBN itu sudah ada, lalu baru \`INSERT\`.

Itu terlihat benar, dan gagal justru saat paling dibutuhkan. Dua permintaan yang tiba hampir bersamaan — misalnya ulangan otomatis dari aplikasi ponsel — keduanya menjalankan \`SELECT\`, keduanya melihat ISBN belum ada, keduanya menjalankan \`INSERT\`. Hasilnya dua buku kembar.

Yang bisa diandalkan cuma **batasan di basis data**. Kolom \`isbn\` dideklarasikan \`UNIQUE\`, jadi basis data sendiri yang menolak baris kedua, seberapa pun dekat waktunya. Kode PHP cukup menangkap penolakan itu dan menerjemahkannya menjadi **409**.

**Dan kenapa ada \`throw $e\` di akhir.**

\`23000\` adalah kode SQLSTATE untuk pelanggaran batasan, dan dipakai baik oleh SQLite maupun MySQL. PostgreSQL memakai kode yang lebih rinci di kelas yang sama — \`23505\` untuk nilai unik kembar — jadi di sana yang dicocokkan kode lengkapnya itu. Kode di luar kelas 23 berarti sesuatu yang sama sekali berbeda — diska penuh, sambungan terputus, tabel terkunci.

Kalau semua \`PDOException\` dijawab 409, pemanggil diberi tahu "ISBN sudah terdaftar" padahal masalahnya diska penuh. Ia akan menyerah dan menampilkan pesan yang salah kepada pengguna, padahal mencoba lagi nanti mungkin berhasil.

Melempar ulang galat yang tidak dikenali membuatnya menjadi **500** — dan 500 adalah jawaban yang jujur: kesalahannya ada di peladen.

**Baru setelah ketiganya lolos: 201.**

Bukan 200. 201 berarti "sesuatu yang baru telah dibuat", dan disertai id-nya supaya pemanggil tahu alamat sumber daya itu. Di \`index.php\` sungguhan, alamat itu juga dikirim lewat header \`Location\`.`
    },
    {
      bahasa: 'php',
      kode: String.raw`// PUT: mengirim KEADAAN AKHIR
$q = $db->prepare("UPDATE buku SET isbn = ?, judul = ?, stok = ?
                   WHERE id = ?");
$q->execute([$data['isbn'], $data['judul'], $data['stok'] ?? 0, $id]);

// perintah RELATIF: mengirim PERUBAHAN
$db->exec("UPDATE buku SET stok = stok + 1 WHERE id = 2");

// dikirim tiga kali karena jaringan tersendat:
//   PUT stok = 5    -> stok 5, 5, 5
//   stok + 1 dari 5 -> stok 6, 7, 8`,
      penjelasan: `Dua pernyataan UPDATE yang sekilas mirip, dengan sifat yang sama sekali berbeda saat terkirim lebih dari sekali.

**Kenapa permintaan bisa terkirim lebih dari sekali.**

Aplikasi ponsel mengirim permintaan, lalu menunggu jawaban. Jawabannya tidak datang — sinyal hilang saat pengguna masuk lift.

Dari sisi aplikasi, ada dua kemungkinan yang **tidak bisa dibedakan**: permintaannya tidak pernah sampai ke peladen, atau permintaannya sampai dan diproses, tetapi jawabannya yang hilang di jalan.

Aplikasi yang baik mencoba ulang. Dan pada kemungkinan kedua, itu berarti peladen menerima permintaan yang sama dua kali.

**PUT: keadaan akhir.**

Pernyataan pertama berbunyi "stok buku ini **adalah** 5". Dijalankan sekali, stoknya 5. Dijalankan tiga kali, stoknya tetap 5. Peladen tidak perlu tahu apakah ini permintaan pertama atau ulangan — hasilnya sama.

Itu arti idempoten: menjalankan sekali dan menjalankan berkali-kali memberi keadaan akhir yang sama. Dan karena itu, pemanggil boleh mencoba ulang PUT sebanyak yang ia mau tanpa khawatir.

Perhatikan bahwa yang harus sama adalah **keadaan di peladen**, bukan jawabannya. DELETE yang diulang juga idempoten — bukunya tetap terhapus — meskipun beberapa API menjawab 204 untuk yang pertama dan 404 untuk berikutnya.

**Perintah relatif: perubahan.**

Pernyataan kedua berbunyi "tambah stok buku ini **satu**". Maksud pengirimnya satu kali penambahan. Terkirim tiga kali, stoknya naik tiga. Program di topik ini menunjukkannya: mulai dari 5, hasilnya 8.

Peladen tidak punya cara membedakan "tiga penambahan yang disengaja" dari "satu penambahan yang terkirim tiga kali".

**Jadi di mana perintah relatif ditempatkan?**

Bukan di PUT — karena PUT menjanjikan aman diulang, dan perintah ini tidak.

Ia menjadi POST yang **mencatat kejadiannya** — misalnya \`POST /buku/2/penerimaan\` dengan isi "diterima 1 eksemplar" — ditambah kunci idempotensi dari pemanggil. Peladen menyimpan kunci itu bersama catatannya. Permintaan kedua dengan kunci yang sama dikenali sebagai ulangan dan dijawab dengan hasil yang sudah ada, tanpa menambah stok lagi.

Pola itu terasa berlebihan untuk stok buku perpustakaan. Untuk pembayaran, pemesanan tiket, atau apa pun yang melibatkan uang, pola itu wajib.`
    }
  ],

  kode: { php: String.raw`<?php
// ============================================
// REST API dengan PHP: sumber daya, metode, kode status
// ============================================

$db = new PDO('sqlite::memory:');
$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$db->exec("CREATE TABLE buku (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    isbn TEXT UNIQUE NOT NULL,
    judul TEXT NOT NULL,
    stok INTEGER NOT NULL DEFAULT 0)");

// --------------------------------------------
// Satu fungsi yang menangani seluruh permintaan
// --------------------------------------------
function jawab($status, $isi = null) {
    return [$status, $isi];
}

function validasi($data) {
    $galat = [];
    if (!isset($data['isbn']) || !preg_match('/^\d{13}$/', $data['isbn'])) {
        $galat['isbn'] = 'harus 13 angka';
    }
    if (!isset($data['judul']) || trim($data['judul']) === '') {
        $galat['judul'] = 'wajib diisi';
    }
    if (isset($data['stok']) && (!is_int($data['stok']) || $data['stok'] < 0)) {
        $galat['stok'] = 'bilangan bulat >= 0';
    }
    return $galat;
}

function tangani($db, $metode, $jalur, $badan = null) {
    // /buku  atau  /buku/{id}
    if (!preg_match('#^/buku(?:/(\d+))?$#', $jalur, $m)) {
        return jawab(404, ['galat' => 'sumber daya tidak dikenal']);
    }
    $id = isset($m[1]) ? (int)$m[1] : null;

    if ($metode === 'GET' && $id === null) {
        $baris = $db->query("SELECT * FROM buku ORDER BY id")->fetchAll(PDO::FETCH_ASSOC);
        return jawab(200, ['data' => $baris, 'jumlah' => count($baris)]);
    }
    if ($metode === 'GET') {
        $q = $db->prepare("SELECT * FROM buku WHERE id = ?");
        $q->execute([$id]);
        $b = $q->fetch(PDO::FETCH_ASSOC);
        return $b ? jawab(200, $b) : jawab(404, ['galat' => 'buku tidak ada']);
    }
    if ($metode === 'POST' && $id === null) {
        $data = json_decode($badan, true);
        if (!is_array($data)) {
            return jawab(400, ['galat' => 'badan bukan JSON yang sah']);
        }
        $galat = validasi($data);
        if ($galat) {
            return jawab(422, ['galat' => $galat]);
        }
        try {
            $q = $db->prepare("INSERT INTO buku (isbn, judul, stok) VALUES (?, ?, ?)");
            $q->execute([$data['isbn'], $data['judul'], $data['stok'] ?? 0]);
        } catch (PDOException $e) {
            // 23000 = pelanggaran batasan (di sini: ISBN kembar).
            // Galat lain BUKAN konflik -- biarkan meledak jadi 500.
            if ($e->getCode() === '23000') {
                return jawab(409, ['galat' => 'ISBN sudah terdaftar']);
            }
            throw $e;
        }
        return jawab(201, ['id' => (int)$db->lastInsertId()]);
    }
    if ($metode === 'PUT' && $id !== null) {
        $data = json_decode($badan, true);
        if (!is_array($data)) {
            return jawab(400, ['galat' => 'badan bukan JSON yang sah']);
        }
        $galat = validasi($data);
        if ($galat) {
            return jawab(422, ['galat' => $galat]);
        }
        $q = $db->prepare("UPDATE buku SET isbn = ?, judul = ?, stok = ? WHERE id = ?");
        $q->execute([$data['isbn'], $data['judul'], $data['stok'] ?? 0, $id]);
        return $q->rowCount() ? jawab(200, ['id' => $id])
                              : jawab(404, ['galat' => 'buku tidak ada']);
    }
    if ($metode === 'DELETE' && $id !== null) {
        $q = $db->prepare("DELETE FROM buku WHERE id = ?");
        $q->execute([$id]);
        return jawab(204);
    }
    return jawab(405, ['galat' => 'metode tidak diizinkan untuk jalur ini']);
}

function kirim($db, $metode, $jalur, $badan = null) {
    [$status, $isi] = tangani($db, $metode, $jalur, $badan);
    $teks = $isi === null ? '(kosong)' : json_encode($isi, JSON_UNESCAPED_UNICODE);
    if (strlen($teks) > 46) {
        $teks = substr($teks, 0, 43) . '...';
    }
    printf("  %-6s %-9s %d  %s\n", $metode, $jalur, $status, $teks);
    return $status;
}

// --------------------------------------------
// 1. Alur normal
// --------------------------------------------
echo "--- alur normal: buat, baca, ubah, hapus ---\n";
echo "  metode jalur     kode isi jawaban\n";
kirim($db, 'POST', '/buku', '{"isbn":"9786020332956","judul":"Laskar Pelangi","stok":4}');
kirim($db, 'POST', '/buku', '{"isbn":"9789792248616","judul":"Bumi Manusia","stok":2}');
kirim($db, 'GET', '/buku');
kirim($db, 'GET', '/buku/1');
kirim($db, 'PUT', '/buku/2', '{"isbn":"9789792248616","judul":"Bumi Manusia","stok":7}');
kirim($db, 'DELETE', '/buku/1');
kirim($db, 'GET', '/buku/1');
echo "\n";
echo "  URL menunjuk BENDA (buku, buku nomor 2). Metode HTTP\n";
echo "  menyatakan TINDAKAN. Tidak ada /tambahBuku atau\n";
echo "  /hapusBuku?id=1 -- kata kerjanya sudah ada di metode.\n";

// --------------------------------------------
// 2. Kode status: tiap kegagalan punya arti berbeda
// --------------------------------------------
echo "\n--- kegagalan yang berbeda, kode yang berbeda ---\n";
echo "  metode jalur     kode isi jawaban\n";
kirim($db, 'POST', '/buku', '{isbn: rusak');
kirim($db, 'POST', '/buku', '{"isbn":"123","judul":""}');
kirim($db, 'POST', '/buku', '{"isbn":"9789792248616","judul":"Salinan"}');
kirim($db, 'GET', '/buku/99');
kirim($db, 'PATCH', '/buku/2', '{}');
kirim($db, 'GET', '/penulis');
echo "\n";
echo "  400  badannya tidak bisa dibaca sama sekali\n";
echo "  422  bisa dibaca, tetapi isinya melanggar aturan\n";
echo "  409  sah, tetapi bertabrakan dengan data yang ada\n";
echo "  404  yang dicari tidak ada\n";
echo "  405  jalurnya ada, metodenya tidak didukung\n";
echo "\n";
echo "  Bedanya menentukan apa yang harus dilakukan PEMANGGIL.\n";
echo "  Pada 422 ia memperbaiki isian dan mengirim ulang. Pada\n";
echo "  409 mengirim ulang TIDAK akan pernah berhasil. Kalau\n";
echo "  semuanya dijawab 400 atau 500, pemanggil cuma bisa\n";
echo "  menebak.\n";

// --------------------------------------------
// 3. Idempoten: PUT dan DELETE boleh diulang, POST tidak
// --------------------------------------------
echo "\n--- mengirim permintaan yang SAMA tiga kali ---\n";
$sebelum = (int)$db->query("SELECT COUNT(*) FROM buku")->fetchColumn();
echo "  jumlah buku awal: $sebelum\n\n";
$badan = '{"isbn":"9786024246945","judul":"Filosofi Teras","stok":3}';
echo "  POST /buku, tiga kali:\n";
for ($i = 0; $i < 3; $i++) {
    echo "  "; kirim($db, 'POST', '/buku', $badan);
}
$badan2 = '{"isbn":"9789792248616","judul":"Bumi Manusia","stok":5}';
echo "\n  PUT /buku/2, tiga kali:\n";
for ($i = 0; $i < 3; $i++) {
    echo "  "; kirim($db, 'PUT', '/buku/2', $badan2);
}
$stok = (int)$db->query("SELECT stok FROM buku WHERE id = 2")->fetchColumn();
echo "\n  stok buku 2 setelah tiga PUT : $stok\n";
$sesudah = (int)$db->query("SELECT COUNT(*) FROM buku")->fetchColumn();
echo "  jumlah buku akhir             : $sesudah\n";
echo "\n";
echo "  PUT mengirim KEADAAN AKHIR ('stok = 5'). Diulang berapa\n";
echo "  kali pun, hasilnya sama. Itu idempoten, dan itu yang\n";
echo "  membuat PUT aman dicoba ulang saat jaringan putus.\n";
echo "\n";
echo "  POST membuat sumber daya BARU. Di sini ISBN yang unik\n";
echo "  menyelamatkan: POST kedua dan ketiga ditolak 409. Tanpa\n";
echo "  kolom unik itu, tiga POST menghasilkan tiga buku kembar.\n";
echo "\n";
echo "  Kalau sebuah tindakan harus lewat POST dan boleh dicoba\n";
echo "  ulang, ia butuh kunci idempotensi -- persis seperti pada\n";
echo "  pembayaran.\n";

// --------------------------------------------
// 4. Kenapa jangan 'stok = stok + 1' lewat PUT
// --------------------------------------------
echo "\n--- tindakan relatif tidak idempoten ---\n";
$db->exec("UPDATE buku SET stok = 5 WHERE id = 2");
for ($i = 0; $i < 3; $i++) {
    $db->exec("UPDATE buku SET stok = stok + 1 WHERE id = 2");
}
$stok = (int)$db->query("SELECT stok FROM buku WHERE id = 2")->fetchColumn();
echo "  mulai dari 5, kirim 'tambah 1' tiga kali -> stok $stok\n";
echo "\n";
echo "  Maksudnya menambah satu, dan karena jaringan tersendat\n";
echo "  permintaannya terkirim tiga kali. Hasilnya bukan 6.\n";
echo "\n";
echo "  Karena itu tindakan relatif ('tambah', 'kurangi') tidak\n";
echo "  boleh dipasang di PUT. Ia masuk POST ke sumber daya yang\n";
echo "  mencatat kejadiannya -- misalnya POST /buku/2/penerimaan\n";
echo "  -- dan diberi kunci idempotensi.\n";

// --------------------------------------------
// 5. Paginasi: jangan kirim semuanya
// --------------------------------------------
echo "\n--- paginasi ---\n";
$q = $db->prepare("INSERT INTO buku (isbn, judul, stok) VALUES (?, ?, ?)");
for ($i = 1; $i <= 95; $i++) {
    $q->execute([sprintf("978000%07d", $i), "Buku contoh $i", $i % 9]);
}
$total = (int)$db->query("SELECT COUNT(*) FROM buku")->fetchColumn();
$per = 20;
$halaman = 3;
$q = $db->prepare("SELECT id FROM buku ORDER BY id LIMIT ? OFFSET ?");
$q->execute([$per, ($halaman - 1) * $per]);
$ids = $q->fetchAll(PDO::FETCH_COLUMN);
$meta = ['halaman' => $halaman, 'per_halaman' => $per,
         'total' => $total, 'jumlah_halaman' => (int)ceil($total / $per)];
echo "  GET /buku?halaman=3&per_halaman=20\n";
echo "  meta : " . json_encode($meta) . "\n";
echo "  id   : " . $ids[0] . " sampai " . end($ids) . " (" . count($ids) . " baris)\n";
echo "\n";
echo "  Tanpa paginasi, GET /buku mengirim seluruh " . $total . " baris --\n";
echo "  dan saat datanya jadi seratus ribu, satu permintaan bisa\n";
echo "  menjatuhkan peladen dan aplikasi ponsel pemanggilnya.\n";
echo "\n";
echo "  Meta 'total' dan 'jumlah_halaman' membuat pemanggil tahu\n";
echo "  kapan berhenti, tanpa harus meminta halaman kosong dulu.\n";` },
  output: `--- alur normal: buat, baca, ubah, hapus ---
  metode jalur     kode isi jawaban
  POST   /buku     201  {"id":1}
  POST   /buku     201  {"id":2}
  GET    /buku     200  {"data":[{"id":1,"isbn":"9786020332956","ju...
  GET    /buku/1   200  {"id":1,"isbn":"9786020332956","judul":"Las...
  PUT    /buku/2   200  {"id":2}
  DELETE /buku/1   204  (kosong)
  GET    /buku/1   404  {"galat":"buku tidak ada"}

  URL menunjuk BENDA (buku, buku nomor 2). Metode HTTP
  menyatakan TINDAKAN. Tidak ada /tambahBuku atau
  /hapusBuku?id=1 -- kata kerjanya sudah ada di metode.

--- kegagalan yang berbeda, kode yang berbeda ---
  metode jalur     kode isi jawaban
  POST   /buku     400  {"galat":"badan bukan JSON yang sah"}
  POST   /buku     422  {"galat":{"isbn":"harus 13 angka","judul":"...
  POST   /buku     409  {"galat":"ISBN sudah terdaftar"}
  GET    /buku/99  404  {"galat":"buku tidak ada"}
  PATCH  /buku/2   405  {"galat":"metode tidak diizinkan untuk jalu...
  GET    /penulis  404  {"galat":"sumber daya tidak dikenal"}

  400  badannya tidak bisa dibaca sama sekali
  422  bisa dibaca, tetapi isinya melanggar aturan
  409  sah, tetapi bertabrakan dengan data yang ada
  404  yang dicari tidak ada
  405  jalurnya ada, metodenya tidak didukung

  Bedanya menentukan apa yang harus dilakukan PEMANGGIL.
  Pada 422 ia memperbaiki isian dan mengirim ulang. Pada
  409 mengirim ulang TIDAK akan pernah berhasil. Kalau
  semuanya dijawab 400 atau 500, pemanggil cuma bisa
  menebak.

--- mengirim permintaan yang SAMA tiga kali ---
  jumlah buku awal: 1

  POST /buku, tiga kali:
    POST   /buku     201  {"id":3}
    POST   /buku     409  {"galat":"ISBN sudah terdaftar"}
    POST   /buku     409  {"galat":"ISBN sudah terdaftar"}

  PUT /buku/2, tiga kali:
    PUT    /buku/2   200  {"id":2}
    PUT    /buku/2   200  {"id":2}
    PUT    /buku/2   200  {"id":2}

  stok buku 2 setelah tiga PUT : 5
  jumlah buku akhir             : 2

  PUT mengirim KEADAAN AKHIR ('stok = 5'). Diulang berapa
  kali pun, hasilnya sama. Itu idempoten, dan itu yang
  membuat PUT aman dicoba ulang saat jaringan putus.

  POST membuat sumber daya BARU. Di sini ISBN yang unik
  menyelamatkan: POST kedua dan ketiga ditolak 409. Tanpa
  kolom unik itu, tiga POST menghasilkan tiga buku kembar.

  Kalau sebuah tindakan harus lewat POST dan boleh dicoba
  ulang, ia butuh kunci idempotensi -- persis seperti pada
  pembayaran.

--- tindakan relatif tidak idempoten ---
  mulai dari 5, kirim 'tambah 1' tiga kali -> stok 8

  Maksudnya menambah satu, dan karena jaringan tersendat
  permintaannya terkirim tiga kali. Hasilnya bukan 6.

  Karena itu tindakan relatif ('tambah', 'kurangi') tidak
  boleh dipasang di PUT. Ia masuk POST ke sumber daya yang
  mencatat kejadiannya -- misalnya POST /buku/2/penerimaan
  -- dan diberi kunci idempotensi.

--- paginasi ---
  GET /buku?halaman=3&per_halaman=20
  meta : {"halaman":3,"per_halaman":20,"total":97,"jumlah_halaman":5}
  id   : 42 sampai 61 (20 baris)

  Tanpa paginasi, GET /buku mengirim seluruh 97 baris --
  dan saat datanya jadi seratus ribu, satu permintaan bisa
  menjatuhkan peladen dan aplikasi ponsel pemanggilnya.

  Meta 'total' dan 'jumlah_halaman' membuat pemanggil tahu
  kapan berhenti, tanpa harus meminta halaman kosong dulu.`,

  kompleksitas: {
    tabel: [
      { operasi: 'GET /buku/{id}', waktu: 'O(log n)', memori: 'O(1), lewat indeks kunci primer' },
      { operasi: 'GET /buku tanpa paginasi', waktu: 'O(n)', memori: 'O(n) — seluruh tabel masuk jawaban' },
      { operasi: 'GET /buku dengan LIMIT p OFFSET k', waktu: 'O(k + p)', memori: 'O(p) — baris yang dilewati tetap dibaca' },
      { operasi: 'POST dengan kolom UNIQUE', waktu: 'O(log n)', memori: 'pemeriksaan unik lewat indeks' },
      { operasi: 'PUT atau DELETE /buku/{id}', waktu: 'O(log n)', memori: 'O(1)' }
    ],
    intuisi: `Hampir semua operasi pada satu sumber daya murah, karena ditemukan lewat indeks kunci primer atau indeks kolom unik. Yang mahal adalah operasi pada **koleksi**.

GET koleksi tanpa paginasi tumbuh lurus dengan isi tabel — baik waktunya, memorinya, maupun ukuran jawaban yang harus dikirim lewat jaringan dan diurai oleh pemanggil. Di ponsel dengan sinyal lemah, ukuran jawaban itu yang paling terasa.

Paginasi dengan \`OFFSET\` membatasi ukuran jawaban, tetapi tidak membatasi kerja basis data: untuk sampai ke halaman ke-900, basis data tetap membaca dan membuang semua baris sebelumnya. Topik berikutnya mengukurnya.

Kolom \`UNIQUE\` tidak gratis — setiap INSERT juga memperbarui indeksnya — tetapi biayanya logaritmik, dan ia satu-satunya penjaga yang bekerja benar saat dua permintaan tiba bersamaan.`
  },

  proyek: [
    {
      nama: 'Kosku, manajemen kos Laravel (CPMK02)',
      isi: `Kosku saat ini aplikasi web biasa dengan tampilan Blade. Bila suatu saat dibuat aplikasi HP untuk penyewa, sumber datanya sama dan hanya perlu loket API. Rancangan latihannya:

| Metode | Alamat | Siapa | Hasil |
|---|---|---|---|
| GET | /api/tagihan | penyewa | 200, hanya tagihan miliknya |
| GET | /api/tagihan/17 | penyewa lain | 403 (atau 404 supaya keberadaannya tidak bocor) |
| POST | /api/tagihan/17/bukti | pemilik tagihan | 201, bukti transfer tersimpan |
| POST | /api/kontrak | pemilik kos | 201, tagihan bulanan ikut dibuat |
| POST | /api/kontrak tanpa tanggal mulai | pemilik kos | 422 dengan pesan per kolom |

Dua aturan bisnis Kosku harus ikut terbawa ke API: hanya tagihan berstatus lunas yang masuk laporan pemasukan, dan denda 5% per tujuh hari keterlambatan dihitung di server, bukan dikirim oleh aplikasi HP.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menaruh kata kerja di URL, misalnya /hapusBuku?id=1 yang dipanggil dengan GET.',
      kenapa: 'GET dianggap aman oleh peramban, perayap mesin pencari, dan fitur pramuat, sehingga tautan seperti itu bisa dijalankan tanpa ada yang berniat menghapus. Kata kerja di URL juga menggandakan apa yang sudah dinyatakan metode.',
      benar: 'Pakai kata benda di URL dan metode untuk tindakan, misalnya DELETE /buku/1, dan jangan pernah mengubah data lewat GET.'
    },
    {
      salah: 'Menjawab semua permintaan dengan 200 dan menaruh keberhasilan di badan, misalnya {"sukses": false}.',
      kenapa: 'Pemanggil, pustaka HTTP, cache, dan alat pemantau membaca kode status lebih dulu dan menganggap 200 sebagai berhasil. Kegagalan menjadi tidak terlihat oleh semua kecuali kode yang sengaja membaca badannya.',
      benar: 'Kirim kode status yang sesuai dengan hasilnya, dan pakai badan untuk rincian seperti kolom mana yang salah.'
    },
    {
      salah: 'Menjawab semua kegagalan dengan 400 atau 500.',
      kenapa: 'Pemanggil tidak bisa membedakan isian yang perlu diperbaiki, data yang bertabrakan, dan peladen yang sedang bermasalah, padahal tindakan yang benar untuk ketiganya berbeda: memperbaiki, menyerah, atau mencoba lagi nanti.',
      benar: 'Bedakan 400 untuk badan yang tidak terbaca, 422 untuk isian yang tidak sah, 409 untuk tabrakan, 404 untuk yang tidak ada, dan 405 untuk metode yang tidak didukung.'
    },
    {
      salah: 'Mencegah data kembar dengan SELECT lebih dulu lalu INSERT, tanpa kolom UNIQUE.',
      kenapa: 'Dua permintaan yang tiba hampir bersamaan sama-sama melihat data belum ada, lalu sama-sama menyisipkan. Ulangan otomatis dari aplikasi ponsel membuat keadaan itu jauh lebih sering dari yang dibayangkan.',
      benar: 'Deklarasikan kolom unik di tabel, lalu tangkap pelanggaran batasannya dan terjemahkan menjadi 409.'
    },
    {
      salah: 'Menangkap semua PDOException dan menjawabnya sebagai 409.',
      kenapa: 'Galat seperti diska penuh atau sambungan terputus ikut dilaporkan sebagai data kembar, sehingga pemanggil menyerah dan menampilkan pesan yang salah, padahal mencoba lagi nanti mungkin berhasil.',
      benar: 'Periksa kode SQLSTATE 23000 untuk pelanggaran batasan, dan lempar ulang galat lainnya supaya menjadi 500.'
    },
    {
      salah: 'Mengirim pesan galat PDO mentah ke pemanggil.',
      kenapa: 'Pesan mentah memuat nama tabel, nama kolom, dan kadang potongan kueri, yang membantu penyerang memetakan basis data. Pesannya juga tidak berguna bagi pengguna aplikasi.',
      benar: 'Catat galat lengkapnya di log peladen, dan kirim ke pemanggil cuma kode status serta pesan umum.'
    },
    {
      salah: 'Memasang perintah relatif seperti tambah stok satu di PUT.',
      kenapa: 'PUT menjanjikan aman diulang, dan pemanggil akan mengulangnya saat jaringan tersendat. Perintah relatif yang diulang tiga kali menambah tiga, bukan satu.',
      benar: 'Pakai PUT untuk keadaan akhir, dan jadikan perintah relatif sebagai POST yang mencatat kejadiannya dengan kunci idempotensi.'
    },
    {
      salah: 'Membuat GET koleksi tanpa paginasi karena datanya masih sedikit.',
      kenapa: 'Saat datanya tumbuh, satu permintaan menghabiskan memori peladen dan membuat pemanggil macet, dan menambahkan paginasi belakangan mengubah bentuk jawaban sehingga merusak pemanggil yang sudah ada.',
      benar: 'Pasang paginasi sejak awal dengan batas atas per halaman dan meta total.'
    }
  ],

  analogi: `Bayangkan **bagian arsip sebuah kantor** yang cuma melayani lewat formulir tertulis. Petugasnya tidak bisa diajak bicara, dan kamu tidak bisa melihat ke dalam.

**Benda dan tindakan.** Setiap map punya nomor laci — itu URL. Formulirnya cuma empat jenis: LIHAT, TAMBAH, GANTI ISI, BUANG — itu metode. Tidak ada formulir "lihat-dan-buang-map-nomor-1"; kamu memilih jenis formulir, lalu menulis nomor lacinya.

**Cap balasan.** Formulir yang kamu kirim kembali dengan satu cap:

- *"tulisan tidak terbaca"* — kamu mengisi formulirnya dengan cara yang salah
- *"isian salah: kolom ISBN harus 13 angka, kolom judul kosong"* — perbaiki dan kirim lagi
- *"map dengan ISBN ini sudah ada"* — mengirim ulang tidak akan pernah berhasil
- *"laci itu tidak ada"*
- *"laci itu tidak menerima formulir jenis ini"*

Kalau semua penolakan cuma dicap *"DITOLAK"*, kamu tidak tahu apakah harus memperbaiki isian, mencari laci lain, atau menyerah.

**Pos yang lambat.** Kamu mengirim formulir GANTI ISI: *"stok di map nomor 2 menjadi 5"*. Balasannya tidak datang. Kamu tidak tahu apakah formulirnya hilang atau balasannya yang hilang, jadi kamu mengirim lagi. Dan lagi.

Petugas menerima tiga formulir yang sama, dan menjalankan ketiganya. Stoknya 5. Tidak ada masalah.

Sekarang formulirnya berbunyi *"tambahkan satu ke stok map nomor 2"*. Tiga formulir sampai, tiga kali ditambah. Stoknya 8 — padahal kamu cuma menerima satu buku.

Karena itu arsip yang cermat meminta setiap formulir penambahan diberi **nomor tanda terima** buatanmu sendiri. Formulir kedua dengan nomor yang sama dikenali sebagai ulangan dan tidak dijalankan lagi.

**Seluruh isi lemari.** Kamu meminta "LIHAT semua map". Petugas yang ceroboh memfotokopi seluruh lemari. Petugas yang cermat mengirim dua puluh lembar pertama, dengan catatan di atasnya: *"halaman 1 dari 5, total 97 map"* — kamu tahu berapa kali lagi harus meminta.`,

  latihan: [
    'Ubah daftar jalur \`/tambahBuku\`, \`/hapusBuku?id=1\`, \`/ubahStok\`, dan \`/semuaBuku\` menjadi jalur REST dengan metode yang tepat.',
    'Tentukan kode status yang tepat untuk lima keadaan: badan bukan JSON, ISBN 12 angka, ISBN sudah ada, buku nomor 500 tidak ada, dan PATCH ke jalur yang cuma menerima PUT.',
    'Jelaskan kenapa 409 dan 422 harus dibedakan, dari sudut pandang aplikasi ponsel yang menerima jawabannya.',
    'Buat \`index.php\` yang membaca metode, jalur, dan badan dari permintaan HTTP, memanggil fungsi penangan dari topik ini, lalu mengirim status dan JSON-nya.',
    'Uji API-mu dengan curl memakai opsi \`-i\`, lalu tunjukkan baris status untuk 201, 404, dan 422.',
    'Tambahkan header \`Location\` pada jawaban 201 dan header \`Allow\` pada jawaban 405.',
    'Hapus batasan \`UNIQUE\` dari kolom ISBN, kirim POST yang sama tiga kali, lalu hitung jumlah bukunya.',
    'Jelaskan kenapa pemeriksaan data kembar dengan SELECT lalu INSERT tidak cukup, dengan menggambarkan urutan kejadian dua permintaan yang tiba bersamaan.',
    'Rancang jalur dan badan permintaan untuk mencatat penerimaan buku dengan kunci idempotensi, lalu jelaskan apa yang disimpan peladen.',
    'Tambahkan paginasi ke GET koleksi dengan batas atas 100 per halaman, dan tentukan apa yang terjadi kalau pemanggil meminta per_halaman=5000.'
  ],
  kunci: [
    {
      petunjuk: 'Cari **bendanya** dulu, lalu pilih metodenya. "Ubah stok" itu mengubah apa?',
      jawab: `| Jalur lama | Jalur REST |
|---|---|
| \`/tambahBuku\` | \`POST /buku\` |
| \`/hapusBuku?id=1\` | \`DELETE /buku/1\` |
| \`/semuaBuku\` | \`GET /buku\` |
| \`/ubahStok\` | \`PATCH /buku/1\` dengan badan \`{"stok": 5}\` |

Untuk \`/ubahStok\`, pilihannya bergantung pada maksudnya:

- **Menetapkan nilai akhir** ("stoknya sekarang 5"): \`PATCH\`, karena hanya sebagian isi buku yang berubah. Permintaan ini aman diulang.
- **Menambah atau mengurangi** ("datang 3 buku lagi"): \`POST /buku/1/penerimaan\` dengan badan \`{"jumlah": 3}\`. Perintah relatif tidak aman diulang, jadi dicatat sebagai kejadian.`
    },
    {
      petunjuk: 'Bacakah peladen badannya? Benarkah isinya? Bertabrakankah dengan data? Adakah bendanya? Didukungkah metodenya?',
      jawab: `| Keadaan | Kode | Alasan |
|---|---|---|
| badan bukan JSON | **400** | tidak bisa dibaca sama sekali |
| ISBN 12 angka | **422** | bisa dibaca, isinya melanggar aturan |
| ISBN sudah ada | **409** | isinya sah, tetapi bertabrakan dengan data |
| buku nomor 500 tidak ada | **404** | jalurnya benar, bendanya tidak ada |
| PATCH ke jalur yang hanya menerima PUT | **405** | bendanya ada, metodenya tidak didukung |

Jawaban 405 harus disertai header \`Allow\` yang menyebutkan metode yang didukung.`
    },
    {
      petunjuk: 'Apa yang harus dilakukan aplikasi setelah menerima masing-masing kode?',
      jawab: `Aplikasi ponsel tidak membaca kalimat di jawabannya. Ia memutuskan dari kodenya.

- **422:** masukannya salah tulis. Aplikasi menandai kolom yang salah dengan warna merah, pengguna memperbaikinya, lalu mengirim lagi. Daftar galat per kolom ada di badan jawabannya.
- **409:** masukannya benar, tetapi bukunya sudah terdaftar. Menandai kolom ISBN dan menyuruh memperbaikinya akan membingungkan, karena tidak ada yang salah tulis. Aplikasi sebaiknya menawarkan: "Buku ini sudah ada. Buka datanya?"

Kalau keduanya dijawab 422, pengguna akan mengetik ulang ISBN yang sama berkali-kali. Kalau keduanya dijawab 409, pengguna yang salah ketik malah diberi tahu bukunya sudah ada.`
    },
    {
      petunjuk: `\`$_SERVER['REQUEST_METHOD']\`, \`parse_url\`, dan \`php://input\`. Lalu \`http_response_code()\` untuk menjawab.`,
      bahasa: 'php',
      kode: `<?php
// index.php
require __DIR__ . '/tangani.php';      // berisi jawab(), validasi(), tangani()

$db = new PDO('sqlite:' . __DIR__ . '/buku.db');
$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$db->exec("CREATE TABLE IF NOT EXISTS buku (
    id INTEGER PRIMARY KEY AUTOINCREMENT, isbn TEXT UNIQUE NOT NULL,
    judul TEXT NOT NULL, stok INTEGER NOT NULL DEFAULT 0)");

$metode = $_SERVER['REQUEST_METHOD'];
$jalur  = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$badan  = file_get_contents('php://input');

try {
    [$status, $isi] = tangani($db, $metode, $jalur, $badan);
} catch (Throwable $e) {
    error_log($e->getMessage());        // rinciannya ke catatan, bukan ke pemanggil
    [$status, $isi] = [500, ['galat' => 'kesalahan di peladen']];
}

http_response_code($status);
if ($isi !== null) {
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($isi, JSON_UNESCAPED_UNICODE);
}`,
      belumDijalankan: true,
      catatan: `Jalankan dengan \`php -S localhost:8000 index.php\`. Dengan menyebut nama berkasnya, semua jalur diarahkan ke \`index.php\`. Di Apache, pengarahan itu ditulis di \`.htaccess\`.

- **\`php://input\`** dipakai karena \`$_POST\` hanya terisi untuk formulir HTML, bukan untuk badan JSON.
- **204 tidak boleh punya badan**, jadi JSON hanya dikirim kalau \`$isi\` tidak \`null\`.`
    },
    {
      petunjuk: `Tiga perintah curl. Baris pertama keluaran \`-i\` adalah baris statusnya.`,
      jawab: 'Dengan peladen dari nomor 4 berjalan di port 8000:',
      bahasa: 'bash',
      kode: `rm -rf api && mkdir api && cd api
cat > index.php <<'PHP'
<?php
$metode = $_SERVER['REQUEST_METHOD'];
$jalur = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$data = json_decode(file_get_contents('php://input'), true);
if ($metode === 'POST' && $jalur === '/buku') {
    $sah = preg_match('/^\\d{13}$/', $data['isbn'] ?? '');
    http_response_code($sah ? 201 : 422);
    $isi = $sah ? ['id' => 1] : ['galat' => ['isbn' => 'harus 13 angka']];
} else {
    http_response_code(404);
    $isi = ['galat' => 'buku tidak ada'];
}
header('Content-Type: application/json');
echo json_encode($isi);
PHP
php -S 127.0.0.1:8791 index.php >/dev/null 2>&1 &
pid=$!
sleep 1
J='Content-Type: application/json'
minta() { curl -s -i "$@" | tr -d '\\r' | sed -n '1p;$p'; echo; }
minta -X POST -H "$J" -d '{"isbn":"9786020332956","judul":"Laskar Pelangi"}' http://127.0.0.1:8791/buku
minta http://127.0.0.1:8791/buku/99
minta -X POST -H "$J" -d '{"isbn":"123"}' http://127.0.0.1:8791/buku
kill $pid`,
      keluaran: `HTTP/1.1 201 Created
{"id":1}
HTTP/1.1 404 Not Found
{"galat":"buku tidak ada"}
HTTP/1.1 422 Unknown Status Code
{"galat":{"isbn":"harus 13 angka"}}`,
      catatan: `Peladen di sini dipendekkan, hanya untuk memperlihatkan tiga kode itu. Fungsi \`minta\` menampilkan baris status dan badannya saja.

Tulisan "Unknown Status Code" di belakang 422 hanya berarti peladen bawaan PHP tidak punya nama untuk kode itu. Pemanggil membaca angkanya, bukan namanya.

Tanpa \`-i\`, curl hanya mencetak badannya dan kodenya tidak terlihat. Untuk mengambil kodenya saja: \`curl -s -o /dev/null -w '%{http_code}'\`.`
    },
    {
      petunjuk: 'Tambah isi ketiga pada larik jawaban, berupa daftar header.',
      bahasa: 'php',
      kode: `<?php
function jawab($status, $isi = null, $header = []) {
    return [$status, $isi, $header];
}
function tangani($metode, $jalur) {
    static $id = 0;
    $boleh = $jalur === '/buku' ? ['GET', 'POST'] : ['GET', 'PUT', 'DELETE'];
    if (!in_array($metode, $boleh, true)) {
        return jawab(405, ['galat' => 'metode tidak diizinkan'], ['Allow' => implode(', ', $boleh)]);
    }
    if ($metode === 'POST') {
        $id++;
        return jawab(201, ['id' => $id], ['Location' => "/buku/$id"]);
    }
    return jawab(200, []);
}

foreach ([['POST', '/buku'], ['PATCH', '/buku/1'], ['DELETE', '/buku']] as [$m, $j]) {
    [$status, , $header] = tangani($m, $j);
    echo "$m $j -> $status\\n";
    foreach ($header as $nama => $nilai) {
        echo "    $nama: $nilai\\n";
    }
}`,
      keluaran: `POST /buku -> 201
    Location: /buku/1
PATCH /buku/1 -> 405
    Allow: GET, PUT, DELETE
DELETE /buku -> 405
    Allow: GET, POST`,
      catatan: `Di \`index.php\`, kirim semuanya sebelum mencetak badannya: \`foreach ($header as $n => $v) header("$n: $v");\`

- **\`Location\`** memberi tahu alamat benda yang baru dibuat, sehingga pemanggil tidak perlu menyusunnya sendiri.
- **\`Allow\`** wajib ada di jawaban 405. Isinya bisa berbeda untuk koleksi dan untuk satu benda.`
    },
    {
      petunjuk: `Jalankan dua kali: dengan \`UNIQUE\` dan tanpa.`,
      bahasa: 'php',
      kode: `<?php
foreach (['dengan UNIQUE' => 'UNIQUE', 'tanpa UNIQUE' => ''] as $nama => $batas) {
    $db = new PDO('sqlite::memory:');
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $db->exec("CREATE TABLE buku (id INTEGER PRIMARY KEY, isbn TEXT $batas NOT NULL, judul TEXT)");
    $kode = [];
    for ($i = 1; $i <= 3; $i++) {
        try {
            $db->prepare("INSERT INTO buku (isbn, judul) VALUES (?, ?)")
               ->execute(['9786020332956', 'Laskar Pelangi']);
            $kode[] = 201;
        } catch (PDOException $e) {
            $kode[] = $e->getCode() === '23000' ? 409 : 500;
        }
    }
    $n = $db->query("SELECT COUNT(*) FROM buku")->fetchColumn();
    echo str_pad($nama, 14), implode(', ', $kode), "  jumlah buku: $n\\n";
}`,
      keluaran: `dengan UNIQUE 201, 409, 409  jumlah buku: 1
tanpa UNIQUE  201, 201, 201  jumlah buku: 3`,
      catatan: `**Tiga buku kembar.** Tidak ada satu baris PHP pun yang berubah. Yang membedakan hanya batasan di tabelnya.

Tiga kiriman yang sama bukan kejadian aneh. Itu terjadi kalau tombol simpan ditekan berkali-kali, atau kalau ponsel mengirim ulang karena jawaban pertama tidak sampai.`
    },
    {
      petunjuk: 'Tulis garis waktunya. Di antara SELECT dan INSERT milik A, apa yang bisa dilakukan B?',
      jawab: `| Waktu | Permintaan A | Permintaan B |
|---|---|---|
| 1 | SELECT: ISBN ini belum ada | |
| 2 | | SELECT: ISBN ini belum ada |
| 3 | INSERT: berhasil | |
| 4 | | INSERT: **berhasil juga** |

Saat B memeriksa, A memang belum menyimpan apa-apa. Jawaban "belum ada" yang diterima B benar **pada saat itu**, tetapi sudah tidak berlaku ketika B menyimpan.

Memperpendek jarak antara SELECT dan INSERT hanya membuatnya lebih jarang, bukan menghilangkannya.

**Yang benar:** beri kolom ISBN batasan \`UNIQUE\`, langsung INSERT, lalu tangkap galat 23000 dan jawab 409. Basis data memeriksa dan menyimpan sebagai satu langkah yang tidak bisa disela.

SELECT lebih dulu masih boleh untuk memberi pesan yang lebih ramah, asalkan \`UNIQUE\` tetap ada sebagai penjaganya.`
    },
    {
      petunjuk: 'Penerimaan adalah benda baru. Kuncinya dibuat pemanggil, dan dipakai lagi saat mengirim ulang.',
      jawab: `**Permintaannya:** \`POST /buku/2/penerimaan\` dengan header \`Idempotency-Key: 7f3c…\` dan badan \`{"jumlah": 3}\`.`,
      bahasa: 'php',
      kode: `<?php
$db = new PDO('sqlite::memory:');
$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$db->exec("CREATE TABLE buku (id INTEGER PRIMARY KEY, stok INTEGER)");
$db->exec("CREATE TABLE penerimaan (id INTEGER PRIMARY KEY, kunci TEXT UNIQUE NOT NULL, buku_id INTEGER, jumlah INTEGER)");
$db->exec("INSERT INTO buku VALUES (2, 5)");

function terima(PDO $db, int $buku, int $jumlah, string $kunci): array {
    $db->beginTransaction();
    try {
        $db->prepare("INSERT INTO penerimaan (kunci, buku_id, jumlah) VALUES (?, ?, ?)")
           ->execute([$kunci, $buku, $jumlah]);
        $id = (int) $db->lastInsertId();
        $db->prepare("UPDATE buku SET stok = stok + ? WHERE id = ?")->execute([$jumlah, $buku]);
        $db->commit();
        return [201, $id];
    } catch (PDOException $e) {
        $db->rollBack();
        if ($e->getCode() !== '23000') throw $e;
        $q = $db->prepare("SELECT id, buku_id, jumlah FROM penerimaan WHERE kunci = ?");
        $q->execute([$kunci]);
        [$id, $b, $j] = $q->fetch(PDO::FETCH_NUM);
        return [$b == $buku && $j == $jumlah ? 201 : 422, $id];
    }
}
foreach ([['kunci-a', 3], ['kunci-a', 3], ['kunci-a', 3], ['kunci-b', 3], ['kunci-a', 9]] as [$k, $n]) {
    [$kode, $id] = terima($db, 2, $n, $k);
    $stok = $db->query("SELECT stok FROM buku WHERE id = 2")->fetchColumn();
    echo "$k jumlah $n -> $kode, penerimaan nomor $id, stok $stok\\n";
}`,
      keluaran: `kunci-a jumlah 3 -> 201, penerimaan nomor 1, stok 8
kunci-a jumlah 3 -> 201, penerimaan nomor 1, stok 8
kunci-a jumlah 3 -> 201, penerimaan nomor 1, stok 8
kunci-b jumlah 3 -> 201, penerimaan nomor 2, stok 11
kunci-a jumlah 9 -> 422, penerimaan nomor 1, stok 11`,
      catatan: `**Yang disimpan peladen:** kuncinya dengan batasan \`UNIQUE\`, isi permintaannya, dan nomor penerimaan yang dihasilkan. Permintaan ulang mendapat jawaban yang **sama** seperti yang pertama, dan stoknya tidak bertambah lagi.

- **Pencatatan kunci dan perubahan stok ada dalam satu transaksi.** Kalau dipisah, program bisa mati di antaranya.
- **Kunci yang sama dengan isi berbeda ditolak**, karena itu pasti kesalahan di pemanggil.
- Pengiriman kedua dengan jumlah yang sama tetapi memang kiriman baru memakai **kunci baru**, seperti \`kunci-b\`.`
    },
    {
      petunjuk: `Pakai \`min\` dan \`max\` untuk menjepit angkanya, dan beri tahu pemanggil berapa yang dipakai.`,
      bahasa: 'php',
      kode: `<?php
$db = new PDO('sqlite::memory:');
$db->exec("CREATE TABLE buku (id INTEGER PRIMARY KEY, judul TEXT)");
$q = $db->prepare("INSERT INTO buku (judul) VALUES (?)");
for ($i = 1; $i <= 250; $i++) $q->execute(["Buku $i"]);

function daftar(PDO $db, array $param): array {
    $per = min(100, max(1, (int) ($param['per_halaman'] ?? 20)));
    $hal = max(1, (int) ($param['halaman'] ?? 1));
    $total = (int) $db->query("SELECT COUNT(*) FROM buku")->fetchColumn();
    $q = $db->prepare("SELECT id, judul FROM buku ORDER BY id LIMIT :l OFFSET :o");
    $q->bindValue(':l', $per, PDO::PARAM_INT);
    $q->bindValue(':o', ($hal - 1) * $per, PDO::PARAM_INT);
    $q->execute();
    return ['data' => $q->fetchAll(PDO::FETCH_ASSOC),
            'meta' => ['halaman' => $hal, 'per_halaman' => $per, 'total' => $total,
                       'jumlah_halaman' => (int) ceil($total / $per)]];
}
foreach ([[], ['per_halaman' => '5000'], ['per_halaman' => '5000', 'halaman' => '3'], ['per_halaman' => '-7'], ['halaman' => '99']] as $p) {
    $j = daftar($db, $p);
    echo str_pad(http_build_query($p) ?: '(tanpa parameter)', 29), count($j['data']), " baris, meta ", json_encode($j['meta']), "\\n";
}`,
      keluaran: `(tanpa parameter)            20 baris, meta {"halaman":1,"per_halaman":20,"total":250,"jumlah_halaman":13}
per_halaman=5000             100 baris, meta {"halaman":1,"per_halaman":100,"total":250,"jumlah_halaman":3}
per_halaman=5000&halaman=3   50 baris, meta {"halaman":3,"per_halaman":100,"total":250,"jumlah_halaman":3}
per_halaman=-7               1 baris, meta {"halaman":1,"per_halaman":1,"total":250,"jumlah_halaman":250}
halaman=99                   0 baris, meta {"halaman":99,"per_halaman":20,"total":250,"jumlah_halaman":13}`,
      catatan: `Untuk \`per_halaman=5000\`, ada dua pilihan yang sama-sama wajar:

- **Dijepit menjadi 100** dan nilai yang dipakai dicantumkan di \`meta\`, seperti di atas. Pemanggil yang membaca \`meta\` tetap mendapat semua datanya.
- **Ditolak dengan 422.** Lebih tegas, tetapi pemanggil lama bisa berhenti bekerja saat batasnya diturunkan.

Yang tidak boleh: menjepitnya diam-diam **tanpa** memberi tahu. Pemanggil akan mengira 100 baris itu sudah semuanya.`
    }
  ]
});


TOPICS.push({
  id: 'pemweb2-kueri',
  judul: 'Kueri di Aplikasi Web: N+1, Paginasi & Transaksi',
  kategori: 'pemweb2',
  tag: ['N+1', 'JOIN', 'WHERE IN', 'paginasi', 'OFFSET', 'keyset', 'transaksi', 'PDO'],
  ringkas: 'Tiga kebiasaan kueri yang tidak terasa saat datanya sedikit, dan membuat aplikasi lambat atau salah saat datanya banyak.',

  fungsi: `**Menulis kueri dari kode PHP yang tetap cepat dan tetap benar saat datanya ribuan kali lebih banyak dari data uji.**

Terpakai di:

- **Halaman daftar** — artikel, produk, pesanan — yang menampilkan data dari beberapa tabel sekaligus
- **API dengan paginasi** dan gulir tanpa akhir di aplikasi ponsel
- **Operasi yang mengubah beberapa baris** yang harus berhasil bersama atau gagal bersama: pemindahan saldo, pemesanan dengan pengurangan stok, pendaftaran dengan beberapa tabel
- **Memakai kerangka kerja dengan ORM** — ketiga masalah di topik ini muncul paling sering justru di sana, karena kuerinya tidak terlihat

Yang paling sering diabaikan: **jumlah kueri, bukan kecepatan satu kueri.** Lima puluh kueri yang masing-masing cepat bisa jauh lebih lambat dari satu kueri yang sedikit lebih rumit, karena setiap kueri harus menempuh perjalanan ke peladen basis data.

Dan yang paling berbahaya: **beberapa perubahan tanpa transaksi.** Kalau langkah kedua gagal setelah langkah pertama tersimpan, data berada di keadaan yang tidak pernah dimaksudkan siapa pun — dan kesalahannya tidak terlihat sampai ada yang menghitung ulang.`,

  feynman: {
    inti: `**N+1** seperti kasir yang mengambil daftar 50 pesanan, lalu berjalan ke gudang **satu per satu** untuk setiap nama pelanggan. Satu kali jalan untuk daftar ditambah 50 kali jalan untuk nama. Lebih cepat kalau semua nama dibawa sekaligus dalam satu perjalanan (JOIN atau eager loading).

**Paginasi** seperti buku yang dibagi per halaman: ambil 10 baris, lalu tampilkan nomor halaman dari jumlah total.

**Transaksi** seperti transfer bank: uang keluar dari rekening A dan masuk ke B harus terjadi **dua-duanya atau tidak sama sekali**. Tetapi transaksi belum tentu menahan **dua orang yang datang bersamaan**. Kalau dua pasien mendaftar di detik yang sama dan keduanya membaca "nomor antrean terakhir = 7", keduanya akan menulis nomor 8. Untuk itu dibutuhkan kunci baris atau aturan unik di database.`,
    istilah: [
      { awam: 'bolak-balik ke gudang satu per satu', teknis: 'masalah N+1 query' },
      { awam: 'bawa semua sekaligus', teknis: 'JOIN / eager loading (with)' },
      { awam: 'buku per halaman', teknis: 'paginasi LIMIT-OFFSET' },
      { awam: 'semua atau tidak sama sekali', teknis: 'transaksi (atomicity)' },
      { awam: 'dua orang membaca angka yang sama', teknis: 'race condition' },
      { awam: 'kunci baris saat dibaca', teknis: 'SELECT ... FOR UPDATE / lockForUpdate()' }
    ],
    uji: [
      'Kenapa 50 baris dengan relasi bisa menghasilkan 51 kueri?',
      'Kenapa transaksi saja tidak mencegah dua permintaan bersamaan membaca stok yang sama?',
      'Apa fungsi indeks UNIQUE dalam mencegah nomor antrean ganda?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung jumlah kueri yang dijalankan sebuah halaman, mengganti pola N+1 dengan JOIN atau WHERE IN, memakai paginasi keyset untuk data yang besar dan terus bertambah, dan membungkus perubahan beberapa baris dalam transaksi.',
    alat: ['PHP 8 dengan PDO', 'SQLite atau MySQL/MariaDB dengan tabel InnoDB', 'Data uji yang cukup besar — minimal puluhan ribu baris'],
    langkah: [
      { judul: 'Hitung kuerinya lebih dulu',
        isi: `Turunkan kelas \`PDO\` dan tambahkan penghitung di \`prepare()\` dan \`query()\`, seperti di program topik ini. Nol-kan penghitungnya sebelum satu halaman dibuat, lalu cetak jumlahnya sesudahnya.

Kalau memakai kerangka kerja, pakai fitur pencatatan kuerinya. Yang dicari: jumlah kueri yang naik mengikuti jumlah baris yang ditampilkan.` },
      { judul: 'Isi data uji yang realistis',
        isi: `Masalah di topik ini tidak terlihat dengan sepuluh baris. Isi tabel dengan puluhan ribu baris lewat perulangan di dalam satu transaksi — tanpa transaksi, SQLite menyimpan ke diska setiap baris dan pengisiannya jauh lebih lama.

Program topik ini mengisi 20.000 artikel dan 40 penulis.` },
      { judul: 'Ganti N+1 dengan JOIN',
        isi: `Kalau data induknya ada di basis data yang sama, satu \`JOIN\` mengambil semuanya sekaligus.

Pastikan kolom yang dipakai untuk menyambung punya indeks — biasanya kunci primer di satu sisi dan kunci asing di sisi lain.` },
      { judul: 'Atau ganti dengan WHERE IN',
        isi: `Ambil daftar utamanya, kumpulkan id induk yang unik, lalu ambil semua induk dengan satu \`WHERE id IN (...)\`.

Buat tanda \`?\` sebanyak jumlah id, dan jangan jalankan kuerinya kalau daftarnya kosong — \`IN ()\` adalah galat sintaks.` },
      { judul: 'Ukur OFFSET di halaman yang jauh',
        isi: `Ukur waktu kueri \`LIMIT 20 OFFSET k\` untuk halaman 1, 10, 100, dan 900, masing-masing diulang ratusan kali lalu dirata-rata.

Angkanya berbeda di setiap mesin, tetapi polanya sama: naik mengikuti nomor halaman.` },
      { judul: 'Ganti dengan keyset untuk daftar yang besar',
        isi: `Simpan nilai kolom urut dari baris terakhir halaman sebelumnya, lalu minta \`WHERE id > ? ORDER BY id LIMIT 20\`.

Kalau urutannya bukan kolom unik — misalnya tanggal — tambahkan id sebagai pemecah seri: \`WHERE dibuat < ? OR (dibuat = ? AND id < ?)\` dengan \`ORDER BY dibuat DESC, id DESC\`, dan buat indeks untuk kedua kolom itu.` },
      { judul: 'Bungkus perubahan beberapa baris dalam transaksi',
        isi: `Pola dasarnya: \`beginTransaction()\`, jalankan semua perubahan di dalam \`try\`, \`commit()\` di akhir, dan \`rollBack()\` di \`catch\` sebelum melempar ulang galatnya.

Kalau memakai MySQL, pastikan tabelnya InnoDB. Tabel MyISAM menerima perintah transaksi tanpa galat, tetapi tidak bisa membatalkan apa pun.` },
      { judul: 'Pasang penjaga terakhir di tabel',
        isi: `Tambahkan batasan seperti \`CHECK (saldo >= 0)\`. Uji dengan sengaja mencoba melanggarnya dari PHP.

MySQL baru menegakkan \`CHECK\` sejak versi 8.0.16 — versi sebelumnya menerima sintaksnya lalu mengabaikannya diam-diam. MariaDB menegakkannya sejak 10.2. Pastikan versimu dengan mencobanya, bukan dengan membaca skemanya.` }
    ],
    cek: [
      'Halaman daftarmu menjalankan jumlah kueri yang tetap, tidak naik mengikuti jumlah baris yang ditampilkan',
      'Kamu bisa menunjukkan dengan angka ukuran bahwa OFFSET melambat di halaman jauh sementara keyset tidak',
      'Setiap operasi yang mengubah lebih dari satu baris terbungkus dalam transaksi dengan rollBack di jalur galat',
      'Aturan yang tidak boleh dilanggar dijaga oleh batasan tabel, bukan cuma oleh validasi PHP'
    ]
  },

  judulLogicSyntax: 'Bedah Kode — mengumpulkan kueri yang tercecer, dan membuat dua perubahan menjadi satu',

  konsep: `Topik OOP & PDO sudah membahas cara **menulis** kueri dengan aman: prepared statement, kelas model, kunci asing. Topik ini tentang hal yang baru terasa setelah aplikasinya dipakai sungguhan: **berapa banyak** kueri yang dijalankan, **seberapa jauh** basis data harus membaca, dan **apa yang terjadi** kalau kueri kedua dari dua kueri yang saling terkait gagal.

Ketiganya punya ciri yang sama: tidak terlihat dengan data uji sepuluh baris, dan baru muncul saat datanya besar atau saat sesuatu gagal di tengah jalan.

**N+1: jumlah kueri yang tumbuh diam-diam**

Halaman menampilkan 50 artikel beserta nama penulisnya. Tiga cara, hasil yang identik:

| Cara | Jumlah kueri |
|---|---|
| satu kueri per artikel (N+1) | **51** |
| JOIN | 1 |
| ambil artikel, lalu WHERE id IN | 2 |

Cara pertama menjalankan 1 kueri untuk daftar artikel, lalu 1 kueri **lagi** untuk setiap artikel. Itulah asal nama N+1.

Di basis data dalam memori, selisihnya kecil. Di peladen sungguhan, basis data biasanya ada di mesin lain, dan setiap kueri menempuh perjalanan jaringan pulang-pergi. Waktu tempuh itulah yang mahal:

| Jeda jaringan per kueri | N+1 (51 kueri) | JOIN (1 kueri) |
|---|---|---|
| 0,5 ms | 25,5 ms | 0,5 ms |
| 2 ms | 102,0 ms | 2,0 ms |
| 10 ms | 510,0 ms | 10,0 ms |

Angka di tabel ini **dihitung** — jumlah kueri dikali jeda — bukan diukur, karena program berjalan tanpa jaringan. Jeda sebenarnya bergantung pada jarak ke peladen basis data: di mesin yang sama hampir nol, di pusat data yang sama biasanya di bawah satu milidetik, antarkota jauh lebih besar.

Dan N+1 hampir tidak pernah ditulis dengan sengaja. Ia bersembunyi di balik pemanggilan yang tampak polos seperti \`$artikel->penulis\` di dalam perulangan tampilan — ORM menjalankan satu kueri untuk setiap artikel yang relasinya dibaca. Laravel menyediakan \`Artikel::with('penulis')\` untuk mengambil semua penulis sekaligus, dan yang dijalankannya adalah cara ketiga di tabel: satu kueri dengan \`WHERE id IN\`.

**Paginasi: OFFSET makin mahal di halaman jauh**

Tabel berisi 20.000 artikel, 20 per halaman. Dua cara mengambil halaman yang sama:

- **OFFSET**: \`SELECT id FROM artikel ORDER BY id LIMIT 20 OFFSET k\`
- **Keyset**: \`SELECT id FROM artikel WHERE id > ? ORDER BY id LIMIT 20\`, dengan \`?\` berisi id terakhir halaman sebelumnya

Keduanya memberi baris yang **sama persis** di setiap halaman — program memeriksanya. Waktunya:

| Halaman | Harus dilewati | OFFSET (µs) | Keyset (µs) |
|---|---|---|---|
| 1 | 0 | 7,2 | 7,7 |
| 10 | 180 | 9,0 | 7,8 |
| 100 | 1.980 | 27,0 | 7,9 |
| 900 | 17.980 | **185,7** | 8,1 |

Kolom waktu **diukur** di satu mesin, rata-rata 300 kali; di mesinmu angkanya akan berbeda, tetapi polanya sama. Di halaman 900, OFFSET sekitar **23 kali** lebih lambat, sementara di halaman 1 keduanya setara.

Penyebabnya ada di arti OFFSET itu sendiri. \`OFFSET 17980\` berarti basis data membaca 17.980 baris, membuangnya, lalu mengambil 20 yang diminta. Makin jauh halamannya, makin banyak yang dibaca untuk dibuang.

Keyset tidak menghitung posisi. \`WHERE id > 17980\` memakai indeks kunci primer untuk langsung melompat ke tempatnya, sehingga halaman 900 sama murahnya dengan halaman 1.

Harganya: keyset tidak bisa melompat ke "halaman 537" secara langsung. Ia cuma tahu "berikutnya", karena harus tahu id terakhir halaman sebelumnya. Cocok untuk gulir tanpa akhir dan API; OFFSET tetap wajar untuk tabel kecil yang nomor halamannya dipilih manusia.

**OFFSET dan data yang bertambah saat dibaca**

Ada masalah kedua yang lebih mengganggu dari kecepatan. Daftar kabar diurutkan dari yang terbaru, 5 per halaman:

| | Baris yang tampil |
|---|---|
| halaman 1 dibaca | 10, 9, 8, 7, 6 |
| (dua kabar baru masuk: 11 dan 12) | |
| halaman 2 dengan OFFSET | **7, 6**, 5, 4, 3 |
| halaman 2 dengan keyset | 5, 4, 3, 2, 1 |

Dua kabar baru mendorong seluruh daftar turun dua posisi. \`OFFSET 5\` sekarang menunjuk dua baris yang sudah dilihat di halaman 1, sehingga kabar 7 dan 6 tampil **dua kali**.

Keyset tidak terpengaruh: ia meminta "yang lebih lama dari kabar 6", dan jawabannya tidak berubah meskipun ada kabar baru di depan. Untuk linimasa atau daftar yang terus bertambah, ini alasan yang lebih kuat untuk memakai keyset daripada soal kecepatan.

**Transaksi: semua atau tidak sama sekali**

Dompet 1 berisi 100.000 dan dompet 2 berisi 50.000 — total 150.000. Diminta memindahkan 150.000 dari dompet 1, yang saldonya tidak cukup. Pemindahan terdiri dari dua langkah: tambah ke dompet 2, lalu kurangi dari dompet 1. Langkah kedua ditolak oleh batasan \`CHECK (saldo >= 0)\`.

| | Total uang setelahnya |
|---|---|
| tanpa transaksi | **300.000** |
| dengan transaksi | 150.000 |

Tanpa transaksi, langkah pertama sudah tersimpan saat langkah kedua gagal. Dompet 2 bertambah 150.000, dompet 1 tidak berkurang — uang **muncul dari udara**.

Dengan transaksi, kegagalan langkah kedua membatalkan langkah pertama juga. Keadaannya kembali persis seperti sebelum dimulai.

Mengubah urutan langkahnya tidak menyelesaikan masalah. Kalau pengurangan dijalankan lebih dulu lalu peladen mati sebelum penambahan, uangnya **hilang**. Satu-satunya cara membuat dua perubahan menjadi satu adalah transaksi.

Perhatikan juga penjaganya: \`CHECK (saldo >= 0)\` di tabel. Validasi di PHP bisa terlewat — lupa dipanggil di satu jalur kode, atau dua permintaan yang memeriksa saldo bersamaan. Batasan di tabel tidak bisa dilewati kode mana pun.`,

  logicSyntax: [
    {
      bahasa: 'php',
      kode: String.raw`// N+1: satu kueri untuk SETIAP artikel
foreach ($artikel as &$a) {
    $q = $db->prepare("SELECT nama FROM penulis WHERE id = ?");
    $q->execute([$a['penulis_id']]);
    $a['penulis'] = $q->fetchColumn();
}
unset($a);

// WHERE IN: satu kueri untuk SEMUA penulis
$ids = array_values(array_unique(array_column($artikel, 'penulis_id')));
$tanda = implode(',', array_fill(0, count($ids), '?'));   // "?,?,?,..."
$q = $db->prepare("SELECT id, nama FROM penulis WHERE id IN ($tanda)");
$q->execute($ids);
$peta = $q->fetchAll(PDO::FETCH_KEY_PAIR);                // id => nama
foreach ($artikel as &$a) {
    $a['penulis'] = $peta[$a['penulis_id']];
}
unset($a);`,
      penjelasan: `Dua potongan kode dengan hasil yang identik. Yang pertama menjalankan 50 kueri di dalam perulangan; yang kedua menjalankan satu kueri **sebelum** perulangan, lalu perulangannya cuma mencari di larik PHP.

**Gagasan intinya: pindahkan kueri keluar dari perulangan.**

Setiap kali ada kueri di dalam \`foreach\`, jumlah kuerinya ikut jumlah baris. Itu tidak selalu salah — tetapi hampir selalu bisa diganti dengan mengumpulkan semua yang dibutuhkan lebih dulu, mengambilnya sekaligus, lalu memasangkannya di PHP.

**Baris demi baris cara kedua.**

\`array_column\` mengambil kolom \`penulis_id\` dari setiap artikel. \`array_unique\` membuang yang kembar — 50 artikel dari 40 penulis pasti punya penulis yang berulang, dan tidak perlu diminta dua kali. \`array_values\` merapikan indeksnya kembali mulai dari 0, karena \`execute()\` dengan tanda \`?\` membutuhkan larik berindeks urut.

\`array_fill\` dan \`implode\` membuat deretan \`?,?,?\` sebanyak jumlah id. Kenapa tidak langsung menyatukan id-nya ke dalam teks kueri? Id itu memang berasal dari basis data, bukan dari pengguna — tetapi kebiasaan selalu memakai tanda \`?\` untuk nilai berarti kamu tidak perlu memutuskan ulang setiap kali apakah sebuah nilai "cukup aman" untuk disatukan.

\`PDO::FETCH_KEY_PAIR\` mengubah hasil dua kolom langsung menjadi larik \`[id => nama]\`. Pencarian di larik itu seketika, jadi perulangan terakhir tidak menyentuh basis data sama sekali.

**Satu jebakan yang harus dijaga: daftar kosong.**

Kalau tidak ada artikel, \`$ids\` kosong, dan kuerinya menjadi \`WHERE id IN ()\` — galat sintaks. Di kode sungguhan, bungkus bagian ini dengan \`if ($ids)\`.

**Dan jebakan khas PHP: \`&$a\` dan \`unset($a)\`.**

\`foreach ($artikel as &$a)\` membuat \`$a\` menjadi **rujukan** ke elemen larik, sehingga mengubah \`$a\` mengubah lariknya langsung.

Setelah perulangan selesai, \`$a\` masih merujuk ke elemen **terakhir**. Kalau sesudahnya ada \`foreach ($artikel as $a)\` biasa — tanpa \`&\` — setiap putarannya menulis ke elemen terakhir itu, dan isi elemen terakhir berubah menjadi salinan elemen sebelumnya. Galat ini tidak memunculkan pesan apa pun; datanya cuma diam-diam salah.

\`unset($a)\` memutus rujukannya. Biasakan menulisnya tepat setelah setiap perulangan dengan \`&\`.

**Kapan WHERE IN lebih cocok dari JOIN?**

JOIN mengambil semuanya dalam satu kueri, dan biasanya pilihan pertama. WHERE IN lebih cocok saat:

- data induknya **banyak kolom** dan dipakai berulang — JOIN mengulang kolom penulis di setiap baris artikel
- relasinya **banyak-ke-banyak** — JOIN melipatgandakan baris dan harus dipilah lagi di PHP
- data induknya ada di **tempat lain** — tembolok, atau layanan lain — sehingga memang tidak bisa di-JOIN

Itu juga alasan ORM seperti Laravel memakai WHERE IN untuk pemuatan relasinya: satu cara yang bekerja untuk semua jenis relasi.`
    },
    {
      bahasa: 'php',
      kode: String.raw`function pindah_dengan_transaksi($db, $dari, $ke, $n) {
    $db->beginTransaction();
    try {
        $db->prepare("UPDATE dompet SET saldo = saldo + ? WHERE id = ?")
           ->execute([$n, $ke]);
        $db->prepare("UPDATE dompet SET saldo = saldo - ? WHERE id = ?")
           ->execute([$n, $dari]);
        $db->commit();
    } catch (PDOException $e) {
        $db->rollBack();
        throw $e;
    }
}
// tabel: saldo INTEGER CHECK (saldo >= 0)
// tanpa transaksi : total 150.000 -> 300.000
// dengan transaksi: total 150.000 -> 150.000`,
      penjelasan: `Dua pernyataan UPDATE yang sama persis dengan versi tanpa transaksi. Yang berbeda cuma empat baris di sekelilingnya — dan empat baris itu yang membedakan 150.000 dari 300.000.

**Apa yang dilakukan \`beginTransaction()\`.**

Setelah baris itu, setiap perubahan disimpan sementara, belum menjadi keadaan tetap. Pengguna lain belum melihatnya, dan perubahan itu bisa dibatalkan sepenuhnya.

\`commit()\` membuat semua perubahan sejak \`beginTransaction()\` menjadi tetap **sekaligus**. \`rollBack()\` membuang semuanya **sekaligus**. Tidak ada keadaan di mana sebagian tersimpan dan sebagian tidak.

**Kenapa \`try\` dan \`catch\` harus ada.**

Langkah kedua melanggar \`CHECK (saldo >= 0)\`. PDO melempar \`PDOException\` — karena mode galatnya \`ERRMODE_EXCEPTION\`, yang menjadi bawaan sejak PHP 8 dan tetap disetel eksplisit di program ini.

Tanpa \`catch\`, pengecualian itu langsung keluar dari fungsi. \`commit()\` tidak pernah dijalankan, tetapi \`rollBack()\` juga tidak. Transaksinya menggantung terbuka, dan nasibnya bergantung pada apa yang terjadi berikutnya — biasanya dibatalkan saat sambungan ditutup, tetapi kode yang benar tidak bergantung pada kebetulan itu.

Dengan \`catch\`, \`rollBack()\` dijalankan dengan sengaja, dan langkah pertama ikut dibatalkan.

**Kenapa \`throw $e\` setelah \`rollBack()\`.**

Fungsi ini tidak tahu apa yang harus ditampilkan ke pengguna — itu urusan pemanggilnya. Tugasnya cuma memastikan basis data kembali bersih, lalu memberi tahu pemanggil bahwa pemindahan gagal.

Menelan galatnya — \`rollBack()\` tanpa melempar ulang — membuat pemanggil mengira pemindahan berhasil. Pengguna melihat "berhasil", padahal saldonya tidak berubah.

**Dan dua hal yang tidak dilakukan transaksi.**

Pertama, transaksi tidak **memeriksa** apa pun. Yang menolak saldo negatif adalah \`CHECK\` di tabel. Tanpa batasan itu, langkah kedua berhasil, \`commit()\` berjalan, dan dompet 1 bersaldo minus 50.000 — di dalam transaksi yang "sukses".

Kedua, transaksi tidak otomatis mencegah dua pemindahan yang berjalan bersamaan saling mengganggu. Kalau kode membaca saldo dengan \`SELECT\`, memeriksanya di PHP, lalu menulis hasilnya, dua permintaan bersamaan bisa membaca saldo yang sama sebelum salah satunya menulis. Pernyataan \`saldo = saldo - ?\` di program ini menghindarinya karena membaca dan menulis dalam satu pernyataan, dan batasan \`CHECK\` menjaga sisanya. Untuk pola baca-periksa-tulis yang lebih rumit, MySQL dan PostgreSQL menyediakan \`SELECT ... FOR UPDATE\` yang mengunci baris yang dibaca sampai transaksi selesai.`
    }
  ],

  kode: { php: String.raw`<?php
// ============================================
// Kueri di sisi aplikasi: N+1, paginasi, transaksi
// ============================================

// PDO yang menghitung setiap kueri yang dijalankan
class DB extends PDO {
    public $jumlah = 0;
    public function prepare($sql, $opsi = []): PDOStatement|false {
        $this->jumlah++;
        return parent::prepare($sql, $opsi);
    }
    public function query($sql, $mode = null, ...$arg): PDOStatement|false {
        $this->jumlah++;
        return parent::query($sql);
    }
}

$db = new DB('sqlite::memory:');
$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$db->exec("CREATE TABLE penulis (id INTEGER PRIMARY KEY, nama TEXT)");
$db->exec("CREATE TABLE artikel (id INTEGER PRIMARY KEY,
           penulis_id INTEGER, judul TEXT, dibuat INTEGER)");

mt_srand(7);
$db->beginTransaction();
$q = $db->prepare("INSERT INTO penulis (id, nama) VALUES (?, ?)");
for ($i = 1; $i <= 40; $i++) {
    $q->execute([$i, "Penulis $i"]);
}
$q = $db->prepare("INSERT INTO artikel (id, penulis_id, judul, dibuat)
                   VALUES (?, ?, ?, ?)");
for ($i = 1; $i <= 20000; $i++) {
    $q->execute([$i, mt_rand(1, 40), "Artikel $i", 1700000000 + $i * 60]);
}
$db->commit();

// --------------------------------------------
// 1. Masalah N+1
// --------------------------------------------
echo "--- menampilkan 50 artikel beserta nama penulisnya ---\n";

$db->jumlah = 0;
$artikel = $db->query("SELECT * FROM artikel ORDER BY id LIMIT 50")
              ->fetchAll(PDO::FETCH_ASSOC);
foreach ($artikel as &$a) {
    $q = $db->prepare("SELECT nama FROM penulis WHERE id = ?");
    $q->execute([$a['penulis_id']]);
    $a['penulis'] = $q->fetchColumn();
}
unset($a);
$naif_kueri = $db->jumlah;

$db->jumlah = 0;
$artikel2 = $db->query("SELECT artikel.*, penulis.nama AS penulis
                        FROM artikel JOIN penulis
                        ON penulis.id = artikel.penulis_id
                        ORDER BY artikel.id LIMIT 50")
               ->fetchAll(PDO::FETCH_ASSOC);
$join_kueri = $db->jumlah;

$db->jumlah = 0;
$artikel3 = $db->query("SELECT * FROM artikel ORDER BY id LIMIT 50")
               ->fetchAll(PDO::FETCH_ASSOC);
$ids = array_values(array_unique(array_column($artikel3, 'penulis_id')));
$tanda = implode(',', array_fill(0, count($ids), '?'));
$q = $db->prepare("SELECT id, nama FROM penulis WHERE id IN ($tanda)");
$q->execute($ids);
$peta = $q->fetchAll(PDO::FETCH_KEY_PAIR);
foreach ($artikel3 as &$a) {
    $a['penulis'] = $peta[$a['penulis_id']];
}
unset($a);
$in_kueri = $db->jumlah;

$sama = ($artikel == $artikel2) && ($artikel == $artikel3);
printf("  %-34s %6s\n", "cara", "kueri");
printf("  %-34s %6d\n", "satu kueri per artikel (N+1)", $naif_kueri);
printf("  %-34s %6d\n", "JOIN", $join_kueri);
printf("  %-34s %6d\n", "ambil artikel, lalu WHERE id IN", $in_kueri);
echo "\n  hasil ketiganya identik: " . ($sama ? "YA" : "TIDAK") . "\n";
echo "\n";
echo "  Cara pertama menjalankan 1 kueri untuk daftar artikel,\n";
echo "  lalu 1 kueri LAGI untuk setiap artikel -- 50 artikel\n";
echo "  berarti 51 kueri. Itulah nama N+1.\n";
echo "\n";
echo "  Di basis data dalam memori ini selisihnya kecil. Di\n";
echo "  peladen sungguhan, setiap kueri menempuh perjalanan\n";
echo "  jaringan ke basis data, dan waktu tempuh itu yang mahal\n";
echo "  (dihitung: jumlah kueri x jeda per kueri):\n";
echo "\n";
printf("  %-22s %14s %14s\n", "jeda jaringan/kueri", "N+1 (51)", "JOIN (1)");
foreach ([0.5, 2, 10] as $ms) {
    printf("  %-22s %11.1f ms %11.1f ms\n", "$ms ms",
           $naif_kueri * $ms, $join_kueri * $ms);
}
echo "\n";
echo "  Dan N+1 biasanya tidak terlihat di kode. Ia bersembunyi\n";
echo "  di balik pemanggilan yang tampak polos seperti\n";
echo "  \$artikel->penulis() di dalam perulangan tampilan.\n";

// --------------------------------------------
// 2. Paginasi OFFSET makin lambat di halaman jauh
// --------------------------------------------
echo "\n--- paginasi: OFFSET vs keyset ---\n";
function langkah_scan($db, $sql, $param) {
    // ambil hasilnya untuk memastikan kedua cara memberi
    // baris yang sama persis di setiap halaman
    $q = $db->prepare($sql);
    $q->execute($param);
    return $q->fetchAll(PDO::FETCH_COLUMN);
}
$per = 20;
function ukur($db, $sql, $param, $ulang = 300) {
    $q = $db->prepare($sql);
    $t = hrtime(true);
    for ($i = 0; $i < $ulang; $i++) {
        $q->execute($param);
        $q->fetchAll(PDO::FETCH_COLUMN);
    }
    return (hrtime(true) - $t) / $ulang / 1000;     // mikrodetik
}
echo "  (kolom 'harus dilewati' = definisi OFFSET; kolom waktu\n";
echo "   DIUKUR di mesin ini, rata-rata 300 kali, dan akan sedikit\n";
echo "   berbeda di mesin lain)\n\n";
printf("  %-8s %15s %13s %13s\n", "halaman", "harus dilewati",
       "OFFSET (us)", "keyset (us)");
$waktu = [];
foreach ([1, 10, 100, 900] as $hal) {
    $offset = ($hal - 1) * $per;
    $ids_off = langkah_scan($db,
        "SELECT id FROM artikel ORDER BY id LIMIT ? OFFSET ?",
        [$per, $offset]);
    $akhir_sebelum = $offset;             // id terakhir halaman sebelumnya
    $ids_key = langkah_scan($db,
        "SELECT id FROM artikel WHERE id > ? ORDER BY id LIMIT ?",
        [$akhir_sebelum, $per]);
    if ($ids_off !== $ids_key) {
        echo "  HASIL BERBEDA di halaman $hal\n";
    }
    $w_off = ukur($db, "SELECT id FROM artikel ORDER BY id LIMIT ? OFFSET ?",
                  [$per, $offset]);
    $w_key = ukur($db, "SELECT id FROM artikel WHERE id > ? ORDER BY id LIMIT ?",
                  [$akhir_sebelum, $per]);
    $waktu[$hal] = [$w_off, $w_key];
    printf("  %-8d %15s %13.1f %13.1f\n", $hal,
           number_format($offset, 0, ',', '.'), $w_off, $w_key);
}
$rasio = $waktu[900][0] / $waktu[900][1];
echo "\n  Di halaman 900, OFFSET " . round($rasio) . " kali lebih lambat daripada\n";
echo "  keyset -- sementara di halaman 1 keduanya setara.\n";
echo "\n";
echo "  Kedua cara memberi baris yang SAMA di setiap halaman.\n";
echo "\n";
echo "  OFFSET 17.980 berarti mesin basis data membaca 17.980\n";
echo "  baris lalu membuangnya, sebelum mengambil 20 yang\n";
echo "  diminta. Makin jauh halamannya, makin banyak yang\n";
echo "  dibuang -- biayanya tumbuh lurus dengan nomor halaman.\n";
echo "\n";
echo "  Keyset ('WHERE id > id_terakhir') langsung melompat ke\n";
echo "  tempatnya lewat indeks. Halaman 900 sama murahnya dengan\n";
echo "  halaman 1.\n";
echo "\n";
echo "  Harganya: keyset tidak bisa melompat ke 'halaman 537'\n";
echo "  secara langsung -- ia cuma tahu 'berikutnya'. Cocok\n";
echo "  untuk gulir tanpa akhir dan API; OFFSET tetap wajar\n";
echo "  untuk tabel kecil yang halamannya dipilih manusia.\n";

// --------------------------------------------
// 3. Paginasi OFFSET melewatkan data yang baru masuk
// --------------------------------------------
echo "\n--- OFFSET dan data yang berubah saat dibaca ---\n";
$db->exec("CREATE TABLE kabar (id INTEGER PRIMARY KEY, judul TEXT)");
for ($i = 1; $i <= 10; $i++) {
    $db->exec("INSERT INTO kabar (id, judul) VALUES ($i, 'kabar $i')");
}
// urutan terbaru dulu; pengguna membaca halaman 1 (5 per halaman)
$h1 = $db->query("SELECT id FROM kabar ORDER BY id DESC LIMIT 5 OFFSET 0")
         ->fetchAll(PDO::FETCH_COLUMN);
// sementara itu dua kabar baru masuk
$db->exec("INSERT INTO kabar (id, judul) VALUES (11, 'kabar 11')");
$db->exec("INSERT INTO kabar (id, judul) VALUES (12, 'kabar 12')");
$h2_off = $db->query("SELECT id FROM kabar ORDER BY id DESC LIMIT 5 OFFSET 5")
             ->fetchAll(PDO::FETCH_COLUMN);
$q = $db->prepare("SELECT id FROM kabar WHERE id < ? ORDER BY id DESC LIMIT 5");
$q->execute([end($h1)]);
$h2_key = $q->fetchAll(PDO::FETCH_COLUMN);
echo "  halaman 1 dibaca           : " . implode(', ', $h1) . "\n";
echo "  (dua kabar baru masuk: 11 dan 12)\n";
echo "  halaman 2 dengan OFFSET    : " . implode(', ', $h2_off) . "\n";
echo "  halaman 2 dengan keyset    : " . implode(', ', $h2_key) . "\n";
$dobel = array_intersect($h1, $h2_off);
echo "\n  tampil DUA KALI dengan OFFSET: " . implode(', ', $dobel) . "\n";
echo "\n";
echo "  Dua kabar baru mendorong seluruh daftar turun dua baris,\n";
echo "  sehingga OFFSET 5 sekarang menunjuk dua baris yang sudah\n";
echo "  dilihat di halaman 1. Pengguna membaca kabar yang sama\n";
echo "  dua kali.\n";
echo "\n";
echo "  Keyset tidak terpengaruh, karena ia tidak menghitung\n";
echo "  posisi -- ia melanjutkan dari id terakhir yang dilihat.\n";

// --------------------------------------------
// 4. Transaksi: semua atau tidak sama sekali
// --------------------------------------------
echo "\n--- transaksi: memindahkan saldo ---\n";
$db->exec("CREATE TABLE dompet (id INTEGER PRIMARY KEY, saldo INTEGER
           CHECK (saldo >= 0))");
$db->exec("INSERT INTO dompet VALUES (1, 100000), (2, 50000)");

function total($db) {
    return (int)$db->query("SELECT SUM(saldo) FROM dompet")->fetchColumn();
}

function pindah_tanpa_transaksi($db, $dari, $ke, $n) {
    $db->prepare("UPDATE dompet SET saldo = saldo + ? WHERE id = ?")
       ->execute([$n, $ke]);
    $db->prepare("UPDATE dompet SET saldo = saldo - ? WHERE id = ?")
       ->execute([$n, $dari]);
}

function pindah_dengan_transaksi($db, $dari, $ke, $n) {
    $db->beginTransaction();
    try {
        $db->prepare("UPDATE dompet SET saldo = saldo + ? WHERE id = ?")
           ->execute([$n, $ke]);
        $db->prepare("UPDATE dompet SET saldo = saldo - ? WHERE id = ?")
           ->execute([$n, $dari]);
        $db->commit();
    } catch (PDOException $e) {
        $db->rollBack();
        throw $e;
    }
}

echo "  saldo awal: dompet 1 = 100.000, dompet 2 = 50.000\n";
echo "  total uang di sistem: " . number_format(total($db), 0, ',', '.') . "\n\n";

echo "  Pindahkan 150.000 dari dompet 1 (saldonya cuma 100.000)\n\n";
try {
    pindah_tanpa_transaksi($db, 1, 2, 150000);
} catch (PDOException $e) {
    echo "  TANPA transaksi  : langkah kedua gagal (saldo negatif)\n";
}
echo "    total uang sekarang : " . number_format(total($db), 0, ',', '.') . "\n";

$db->exec("UPDATE dompet SET saldo = CASE id WHEN 1 THEN 100000 ELSE 50000 END");
try {
    pindah_dengan_transaksi($db, 1, 2, 150000);
} catch (PDOException $e) {
    echo "  DENGAN transaksi : langkah kedua gagal, SEMUA dibatalkan\n";
}
echo "    total uang sekarang : " . number_format(total($db), 0, ',', '.') . "\n";
echo "\n";
echo "  Tanpa transaksi, langkah pertama (menambah ke dompet 2)\n";
echo "  sudah tersimpan saat langkah kedua gagal. Uang 150.000\n";
echo "  MUNCUL DARI UDARA -- total sistem berubah.\n";
echo "\n";
echo "  Dengan transaksi, kegagalan langkah kedua membatalkan\n";
echo "  langkah pertama juga. Keadaannya kembali persis seperti\n";
echo "  sebelum dimulai.\n";
echo "\n";
echo "  Perhatikan juga penjaga terakhirnya: CHECK (saldo >= 0)\n";
echo "  di basis data. Validasi di PHP bisa terlewat; batasan\n";
echo "  di tabel tidak bisa dilewati kode mana pun.\n";` },
  output: `--- menampilkan 50 artikel beserta nama penulisnya ---
  cara                                kueri
  satu kueri per artikel (N+1)           51
  JOIN                                    1
  ambil artikel, lalu WHERE id IN         2

  hasil ketiganya identik: YA

  Cara pertama menjalankan 1 kueri untuk daftar artikel,
  lalu 1 kueri LAGI untuk setiap artikel -- 50 artikel
  berarti 51 kueri. Itulah nama N+1.

  Di basis data dalam memori ini selisihnya kecil. Di
  peladen sungguhan, setiap kueri menempuh perjalanan
  jaringan ke basis data, dan waktu tempuh itu yang mahal
  (dihitung: jumlah kueri x jeda per kueri):

  jeda jaringan/kueri          N+1 (51)       JOIN (1)
  0.5 ms                        25.5 ms         0.5 ms
  2 ms                         102.0 ms         2.0 ms
  10 ms                        510.0 ms        10.0 ms

  Dan N+1 biasanya tidak terlihat di kode. Ia bersembunyi
  di balik pemanggilan yang tampak polos seperti
  $artikel->penulis() di dalam perulangan tampilan.

--- paginasi: OFFSET vs keyset ---
  (kolom 'harus dilewati' = definisi OFFSET; kolom waktu
   DIUKUR di mesin ini, rata-rata 300 kali, dan akan sedikit
   berbeda di mesin lain)

  halaman   harus dilewati   OFFSET (us)   keyset (us)
  1                      0           7.2           7.7
  10                   180           9.0           7.8
  100                1.980          27.0           7.9
  900               17.980         185.7           8.1

  Di halaman 900, OFFSET 23 kali lebih lambat daripada
  keyset -- sementara di halaman 1 keduanya setara.

  Kedua cara memberi baris yang SAMA di setiap halaman.

  OFFSET 17.980 berarti mesin basis data membaca 17.980
  baris lalu membuangnya, sebelum mengambil 20 yang
  diminta. Makin jauh halamannya, makin banyak yang
  dibuang -- biayanya tumbuh lurus dengan nomor halaman.

  Keyset ('WHERE id > id_terakhir') langsung melompat ke
  tempatnya lewat indeks. Halaman 900 sama murahnya dengan
  halaman 1.

  Harganya: keyset tidak bisa melompat ke 'halaman 537'
  secara langsung -- ia cuma tahu 'berikutnya'. Cocok
  untuk gulir tanpa akhir dan API; OFFSET tetap wajar
  untuk tabel kecil yang halamannya dipilih manusia.

--- OFFSET dan data yang berubah saat dibaca ---
  halaman 1 dibaca           : 10, 9, 8, 7, 6
  (dua kabar baru masuk: 11 dan 12)
  halaman 2 dengan OFFSET    : 7, 6, 5, 4, 3
  halaman 2 dengan keyset    : 5, 4, 3, 2, 1

  tampil DUA KALI dengan OFFSET: 7, 6

  Dua kabar baru mendorong seluruh daftar turun dua baris,
  sehingga OFFSET 5 sekarang menunjuk dua baris yang sudah
  dilihat di halaman 1. Pengguna membaca kabar yang sama
  dua kali.

  Keyset tidak terpengaruh, karena ia tidak menghitung
  posisi -- ia melanjutkan dari id terakhir yang dilihat.

--- transaksi: memindahkan saldo ---
  saldo awal: dompet 1 = 100.000, dompet 2 = 50.000
  total uang di sistem: 150.000

  Pindahkan 150.000 dari dompet 1 (saldonya cuma 100.000)

  TANPA transaksi  : langkah kedua gagal (saldo negatif)
    total uang sekarang : 300.000
  DENGAN transaksi : langkah kedua gagal, SEMUA dibatalkan
    total uang sekarang : 150.000

  Tanpa transaksi, langkah pertama (menambah ke dompet 2)
  sudah tersimpan saat langkah kedua gagal. Uang 150.000
  MUNCUL DARI UDARA -- total sistem berubah.

  Dengan transaksi, kegagalan langkah kedua membatalkan
  langkah pertama juga. Keadaannya kembali persis seperti
  sebelum dimulai.

  Perhatikan juga penjaga terakhirnya: CHECK (saldo >= 0)
  di basis data. Validasi di PHP bisa terlewat; batasan
  di tabel tidak bisa dilewati kode mana pun.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Daftar n baris dengan N+1', waktu: 'n + 1 kueri', memori: 'n + 1 perjalanan jaringan' },
      { operasi: 'Daftar n baris dengan JOIN', waktu: '1 kueri', memori: 'kolom induk diulang di setiap baris' },
      { operasi: 'Daftar n baris dengan WHERE IN', waktu: '2 kueri', memori: 'larik peta id => induk di PHP' },
      { operasi: 'Halaman ke-h dengan OFFSET', waktu: 'O(h × p)', memori: 'p = baris per halaman; semua baris sebelumnya dibaca' },
      { operasi: 'Halaman berikutnya dengan keyset', waktu: 'O(log n + p)', memori: 'lompat lewat indeks, lalu baca p baris' },
      { operasi: 'Transaksi dengan k perubahan', waktu: 'O(k) + satu commit', memori: 'perubahan ditahan sampai commit atau rollBack' }
    ],
    intuisi: `Kolom waktu untuk N+1, JOIN, dan WHERE IN sengaja ditulis dalam **jumlah kueri**, bukan notasi O besar. Kerja basis data untuk ketiganya hampir sama — mencari penulis lewat kunci primer, puluhan kali. Yang berbeda adalah berapa kali aplikasi harus menunggu jawaban lewat jaringan, dan untuk aplikasi web, **itulah** biaya yang dominan.

OFFSET tumbuh lurus dengan nomor halaman karena setiap baris sebelumnya tetap dibaca. Keyset tumbuh logaritmik dengan ukuran tabel karena lompatannya lewat indeks — di tabel 20.000 baris, itu berarti hampir konstan, seperti yang terlihat di ukuran: 7,7 µs di halaman 1 dan 8,1 µs di halaman 900.

Transaksi hampir tidak menambah biaya — perubahan ditulis dengan cara yang sama, cuma ditahan sampai \`commit()\`. Justru sebaliknya: mengisi 20.000 baris di dalam satu transaksi jauh lebih cepat daripada tanpa transaksi, karena basis data cukup memastikan data tersimpan aman ke diska satu kali di akhir, bukan 20.000 kali.`
  },

  proyek: [
    {
      nama: 'Sistem klinik PHP OOP + PDO (CPMK01 Pemweb II)',
      isi: `\`getAppointmentsWithDetails()\` sudah menghindari N+1 dengan menggabungkan janji temu, pasien, dan dokter dalam satu kueri JOIN. Paginasi pasien dan dokter memakai \`LIMIT\` / \`OFFSET\` ditambah \`COUNT(id)\` untuk jumlah halaman.

Nomor antrean dibuat oleh \`generateQueueNumber()\` dengan \`SELECT MAX(queue_number)\`, lalu ditambah 1, lalu di-\`INSERT\` dalam kueri terpisah. Dua pasien yang mendaftar ke dokter dan tanggal yang sama di saat bersamaan bisa mendapat nomor yang sama, dan skemanya tidak punya aturan unik yang menolaknya. Langkah lanjutan: indeks \`UNIQUE (doctor_id, date, queue_number)\` ditambah percobaan ulang bila bentrok, atau pembacaan MAX di dalam transaksi dengan kunci baris.`
    },
    {
      nama: 'SIGAP, inventaris gudang Laravel + Livewire (CPMK03)',
      isi: `SIGAP membungkus mutasi stok dengan \`DB::transaction\` dan menolak barang keluar bila stok tidak cukup, sehingga stok dan riwayat mutasi selalu berubah bersama. Hal yang perlu dipastikan di kodenya: pembacaan stok sebelum pengecekan memakai \`lockForUpdate()\`. Tanpa itu, dua permintaan barang keluar yang bersamaan bisa sama-sama melihat stok 5, sama-sama lolos, dan stok berakhir minus.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menjalankan kueri di dalam perulangan yang menampilkan daftar.',
      kenapa: 'Jumlah kuerinya naik mengikuti jumlah baris, dan setiap kueri menunggu perjalanan jaringan ke peladen basis data. Dengan data uji sepuluh baris tidak terasa; dengan halaman lima puluh baris di peladen sungguhan, waktunya bisa ratusan milidetik.',
      benar: 'Kumpulkan id yang dibutuhkan, ambil semuanya dengan JOIN atau satu WHERE IN, lalu pasangkan di PHP.'
    },
    {
      salah: 'Membiarkan ORM memuat relasi satu per satu di dalam tampilan.',
      kenapa: 'Pemanggilan relasi di tampilan terlihat seperti membaca properti biasa, padahal setiap pemanggilan menjalankan kueri baru. N+1 jenis ini tidak terlihat sama sekali dari membaca kodenya.',
      benar: 'Muat relasinya di awal dengan fitur pemuatan relasi ORM, misalnya with() di Laravel, dan periksa jumlah kueri lewat pencatat kuerinya.'
    },
    {
      salah: 'Memakai OFFSET untuk linimasa atau daftar yang terus bertambah.',
      kenapa: 'Baris baru di depan menggeser posisi semua baris lama, sehingga halaman berikutnya menampilkan ulang baris yang sudah dilihat atau melewatkan baris lain. OFFSET juga makin lambat di halaman yang jauh.',
      benar: 'Pakai keyset: minta baris yang lebih lama dari baris terakhir yang sudah dilihat, dengan id sebagai pemecah seri kalau kolom urutnya tidak unik.'
    },
    {
      salah: 'Menjalankan beberapa perubahan yang saling terkait tanpa transaksi.',
      kenapa: 'Kalau langkah kedua gagal, langkah pertama sudah tersimpan dan data berada di keadaan yang tidak dimaksudkan siapa pun, misalnya uang yang bertambah tanpa berkurang di tempat lain. Mengubah urutan langkah cuma mengubah jenis kerusakannya.',
      benar: 'Bungkus dengan beginTransaction dan commit, dan jalankan rollBack di jalur galat.'
    },
    {
      salah: 'Menelan galat di catch setelah rollBack tanpa melempar ulang atau melapor.',
      kenapa: 'Pemanggil mengira operasinya berhasil dan menampilkan pesan berhasil kepada pengguna, padahal tidak ada yang berubah.',
      benar: 'Lempar ulang galatnya setelah rollBack, atau kembalikan nilai yang jelas menyatakan gagal.'
    },
    {
      salah: 'Memakai tabel MyISAM di MySQL lalu mengandalkan transaksi.',
      kenapa: 'MyISAM tidak mendukung transaksi. Perintah beginTransaction dan rollBack tidak menimbulkan galat, tetapi perubahan tetap tersimpan satu per satu dan tidak ada yang dibatalkan.',
      benar: 'Pakai InnoDB, yang menjadi mesin bawaan sejak MySQL 5.5, dan periksa mesin tabel lama dengan SHOW TABLE STATUS.'
    },
    {
      salah: 'Menjaga aturan penting seperti saldo tidak boleh negatif hanya di kode PHP.',
      kenapa: 'Validasi PHP bisa terlewat di satu jalur kode yang lupa memanggilnya, atau kalah oleh dua permintaan bersamaan yang sama-sama membaca saldo lama. Selain itu, MySQL sebelum 8.0.16 mengabaikan CHECK tanpa pemberitahuan.',
      benar: 'Pasang batasan di tabel, pastikan versi basis datamu benar-benar menegakkannya, dan tetap validasi di PHP untuk pesan yang ramah.'
    }
  ],

  analogi: `Bayangkan **pelayan warung** yang mencatat pesanan satu meja berisi lima puluh orang.

**N+1.** Pelayan pertama mencatat pesanan orang pertama, berjalan ke dapur, kembali, mencatat orang kedua, berjalan ke dapur lagi — lima puluh kali. Juru masaknya secepat apa pun, sebagian besar waktu habis di jalan antara meja dan dapur.

Pelayan kedua mencatat kelima puluh pesanan, lalu ke dapur **sekali**. Itu JOIN atau WHERE IN. Juru masaknya bekerja sama banyak; yang hilang cuma perjalanan bolak-balik.

Dan makin jauh dapurnya — di lantai lain, di gedung sebelah — makin besar selisih kedua pelayan itu. Jarak ke dapur itulah jeda jaringan ke peladen basis data.

**OFFSET.** Kamu antre di loket dan bertanya "tolong layani orang ke-17.981". Petugas yang memakai OFFSET menghitung dari orang pertama: satu, dua, tiga... sampai 17.980, lalu melayani berikutnya. Setiap kali kamu bertanya, ia menghitung ulang dari awal.

Petugas yang memakai keyset bertanya "nomor antrean terakhir yang sudah dilayani berapa?" — lalu langsung memanggil nomor sesudahnya. Nomor 17.981 sama cepatnya dengan nomor 2.

**Data yang bertambah.** Kamu membaca papan pengumuman yang diurutkan dari yang terbaru, lima lembar per baris. Selesai membaca baris pertama, kamu menoleh sebentar — dan petugas menempelkan dua pengumuman baru di paling depan. Kamu lanjut ke "baris kedua", dan dua lembar pertamanya adalah pengumuman yang baru saja kamu baca. Itu OFFSET.

Kalau kamu mengingat "terakhir kubaca pengumuman nomor 6" lalu mencari yang lebih lama dari nomor 6, pengumuman baru di depan tidak mengganggumu sama sekali. Itu keyset.

**Transaksi.** Bendahara memindahkan uang kas dari amplop A ke amplop B. Ia memasukkan uang ke amplop B lebih dulu — lalu ternyata amplop A tidak berisi uang sebanyak itu.

Tanpa aturan apa pun, amplop B sekarang lebih tebal dan amplop A tetap sama. Total kas bertambah dari udara.

Bendahara yang cermat mencatat pemindahan di **selembar kertas kerja** lebih dulu, dan baru memindahkan uang sungguhan setelah kedua langkah dipastikan bisa dilakukan. Kalau salah satu tidak bisa, kertas kerjanya disobek, dan tidak ada amplop yang tersentuh. Kertas kerja itulah transaksi: semua langkah jadi, atau tidak ada yang jadi.`,

  latihan: [
    'Tambahkan penghitung kueri ke kelas PDO-mu, lalu hitung berapa kueri yang dijalankan satu halaman daftar di proyekmu sendiri.',
    'Tulis ulang perulangan N+1 di proyekmu menjadi JOIN, lalu menjadi WHERE IN, dan pastikan ketiga hasilnya identik.',
    'Hitung waktu tunggu jaringan untuk halaman 100 baris dengan pola N+1 kalau jeda per kueri 3 ms, lalu bandingkan dengan JOIN.',
    'Jelaskan kenapa \`WHERE id IN ()\` dengan daftar kosong harus dicegah, dan tulis penjaganya.',
    'Tunjukkan dengan contoh kecil apa yang terjadi kalau \`unset($a)\` dihapus setelah perulangan dengan \`&$a\`, lalu diikuti perulangan biasa.',
    'Ukur waktu OFFSET dan keyset di tabelmu sendiri untuk halaman 1, 100, dan 1.000.',
    'Tulis kueri keyset untuk daftar yang diurutkan berdasarkan tanggal dibuat dari yang terbaru, dengan id sebagai pemecah seri.',
    'Ulangi percobaan kabar baru dengan tiga kabar yang masuk di antara halaman 1 dan 2, lalu tentukan kabar mana yang tampil dua kali dengan OFFSET.',
    'Tulis fungsi pemesanan yang mengurangi stok dan membuat baris pesanan dalam satu transaksi, lalu uji dengan stok yang tidak cukup.',
    'Hapus batasan \`CHECK\` dari tabel dompet, jalankan ulang pemindahan dengan transaksi, lalu jelaskan kenapa transaksinya sekarang berhasil dan apa akibatnya.'
  ],
  kunci: [
    {
      petunjuk: `Buat turunan \`PDO\` yang menaikkan angka di \`prepare()\` dan \`query()\`, lalu cetak angkanya di akhir halaman.`,
      bahasa: 'php',
      kode: `<?php
class DB extends PDO {
    public array $catatan = [];
    public function prepare(string $sql, array $opsi = []): PDOStatement|false {
        $this->catatan[] = $sql;
        return parent::prepare($sql, $opsi);
    }
    public function query(string $sql, ?int $mode = null, mixed ...$arg): PDOStatement|false {
        $this->catatan[] = $sql;
        return $mode === null ? parent::query($sql) : parent::query($sql, $mode, ...$arg);
    }
    public function laporan(): string {
        $teks = count($this->catatan) . " kueri\\n";
        $kelompok = array_count_values($this->catatan);
        arsort($kelompok);
        foreach ($kelompok as $sql => $n) $teks .= sprintf("  %3d x  %s\\n", $n, $sql);
        return $teks;
    }
}
$db = new DB('sqlite::memory:');
$db->exec("CREATE TABLE kategori (id INTEGER PRIMARY KEY, nama TEXT); CREATE TABLE produk (id INTEGER PRIMARY KEY, kategori_id INTEGER, nama TEXT)");
$db->exec("INSERT INTO kategori VALUES (1, 'Minuman'), (2, 'Makanan')");
for ($i = 1; $i <= 12; $i++) $db->exec("INSERT INTO produk VALUES ($i, " . (1 + $i % 2) . ", 'Produk $i')");

foreach ($db->query("SELECT id, nama, kategori_id FROM produk") as $p) {
    $q = $db->prepare("SELECT nama FROM kategori WHERE id = ?");
    $q->execute([$p['kategori_id']]);
}
echo $db->laporan();`,
      keluaran: `13 kueri
   12 x  SELECT nama FROM kategori WHERE id = ?
    1 x  SELECT id, nama, kategori_id FROM produk`,
      catatan: `Baca laporannya dari atas. Kueri yang **sama persis** dan berjalan belasan kali adalah tanda N+1. Angkanya mengikuti jumlah baris di halaman.

Penghitung ini menghitung \`prepare()\`, bukan \`execute()\`. Kalau \`prepare()\` ditaruh di luar perulangan, hitung juga \`execute()\`-nya, karena setiap \`execute()\` tetap satu perjalanan ke basis data.

Halaman daftar yang sehat biasanya memakai 2 sampai 5 kueri, dan jumlahnya **tidak berubah** saat barisnya bertambah.`
    },
    {
      petunjuk: `Ketiganya harus memberi larik yang sama. Bandingkan dengan \`===\`.`,
      bahasa: 'php',
      kode: `<?php
$db = new PDO('sqlite::memory:');
$db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
$db->exec("CREATE TABLE penulis (id INTEGER PRIMARY KEY, nama TEXT); CREATE TABLE artikel (id INTEGER PRIMARY KEY, penulis_id INTEGER, judul TEXT)");
$db->exec("INSERT INTO penulis VALUES (1, 'Ani'), (2, 'Budi'), (3, 'Citra')");
for ($i = 1; $i <= 30; $i++) $db->exec("INSERT INTO artikel VALUES ($i, " . (1 + $i * 7 % 3) . ", 'Artikel $i')");

// 1. N+1
$cara1 = $db->query("SELECT id, penulis_id, judul FROM artikel ORDER BY id")->fetchAll();
foreach ($cara1 as $i => $a) {
    $q = $db->prepare("SELECT nama FROM penulis WHERE id = ?");
    $q->execute([$a['penulis_id']]);
    $cara1[$i]['penulis'] = $q->fetchColumn();
}
// 2. JOIN
$cara2 = $db->query("SELECT a.id, a.penulis_id, a.judul, p.nama AS penulis
                     FROM artikel a JOIN penulis p ON p.id = a.penulis_id ORDER BY a.id")->fetchAll();
// 3. WHERE IN
$cara3 = $db->query("SELECT id, penulis_id, judul FROM artikel ORDER BY id")->fetchAll();
$ids = array_values(array_unique(array_column($cara3, 'penulis_id')));
$tanda = implode(',', array_fill(0, count($ids), '?'));
$q = $db->prepare("SELECT id, nama FROM penulis WHERE id IN ($tanda)");
$q->execute($ids);
$nama = $q->fetchAll(PDO::FETCH_KEY_PAIR);
foreach ($cara3 as $i => $a) $cara3[$i]['penulis'] = $nama[$a['penulis_id']];

echo "N+1 = JOIN     : ", var_export($cara1 === $cara2, true), "\\n";
echo "N+1 = WHERE IN : ", var_export($cara1 === $cara3, true), "\\n";
echo "kueri: ", 1 + count($cara1), " / 1 / 2\\n";`,
      keluaran: `N+1 = JOIN     : true
N+1 = WHERE IN : true
kueri: 31 / 1 / 2`,
      catatan: `**Yang sering membuat hasilnya tidak sama:**

- Tidak ada \`ORDER BY\`, sehingga urutannya berbeda.
- Artikel yang penulisnya sudah dihapus. \`JOIN\` membuang barisnya, sedangkan cara lain tetap menampilkannya tanpa nama. Pakai \`LEFT JOIN\` kalau barisnya harus tetap ada.

\`array_unique\` membuat setiap penulis diminta sekali saja, walaupun menulis banyak artikel.`
    },
    {
      petunjuk: 'Halaman 100 baris dengan N+1 menjalankan berapa kueri?',
      jawab: `| Cara | Kueri | Waktu tunggu |
|---|---|---|
| N+1 | 1 + 100 = 101 | 101 × 3 ms = **303 ms** |
| JOIN | 1 | 1 × 3 ms = **3 ms** |

N+1 menunggu **101 kali** lebih lama. 303 ms sudah terasa oleh pengguna, dan itu belum termasuk waktu basis data bekerja dan waktu menyusun halamannya.

Kuerinya sendiri bisa sangat cepat. Yang mahal adalah **perjalanannya**, jadi menambah indeks tidak akan membantu di sini.`
    },
    {
      petunjuk: `Coba bayangkan halaman daftar yang memang tidak ada isinya. Apa isi \`IN\`-nya?`,
      jawab: `Kalau halamannya kosong, daftar id-nya juga kosong, dan \`implode\` menghasilkan teks kosong. Kuerinya menjadi \`WHERE id IN ()\`.

- Di **MySQL**, itu galat sintaks. Halaman yang seharusnya menampilkan "belum ada data" malah menampilkan galat.
- Di **SQLite**, itu diterima dan hasilnya kosong. Artinya salahnya tidak terlihat di laptop, lalu muncul di peladen.`,
      bahasa: 'php',
      kode: `<?php
function namaPenulis(PDO $db, array $ids): array {
    if ($ids === []) {
        return [];                       // penjaga: tidak ada yang perlu dicari
    }
    $tanda = implode(',', array_fill(0, count($ids), '?'));
    $q = $db->prepare("SELECT id, nama FROM penulis WHERE id IN ($tanda)");
    $q->execute(array_values($ids));
    return $q->fetchAll(PDO::FETCH_KEY_PAIR);
}
$db = new PDO('sqlite::memory:');
$db->exec("CREATE TABLE penulis (id INTEGER PRIMARY KEY, nama TEXT)");
$db->exec("INSERT INTO penulis VALUES (1, 'Ani'), (2, 'Budi')");
echo json_encode(namaPenulis($db, [2])), " ", json_encode(namaPenulis($db, [])), "\\n";`,
      keluaran: '{"2":"Budi"} []',
      catatan: `Penjaganya mengembalikan larik kosong tanpa menyentuh basis data. Itu sekaligus menghemat satu kueri.

Jangan menggantinya dengan \`IN (0)\` sebagai akal-akalan. Itu bekerja sampai suatu hari ada baris bernomor 0.`
    },
    {
      petunjuk: `Setelah perulangan pertama, \`$a\` masih menunjuk ke unsur terakhir. Apa yang terjadi saat \`$a\` diisi lagi?`,
      bahasa: 'php',
      kode: `<?php
$angka = [1, 2, 3];
foreach ($angka as &$a) {
    $a = $a * 10;
}
echo "setelah perulangan pertama: ", implode(', ', $angka), "\\n";
foreach ($angka as $a) {
    echo "  isi larik saat ini: ", implode(', ', $angka), "\\n";
}
echo "akhirnya, tanpa unset     : ", implode(', ', $angka), "\\n";

$angka = [1, 2, 3];
foreach ($angka as &$a) {
    $a = $a * 10;
}
unset($a);
foreach ($angka as $a) {}
echo "akhirnya, dengan unset    : ", implode(', ', $angka), "\\n";`,
      keluaran: `setelah perulangan pertama: 10, 20, 30
  isi larik saat ini: 10, 20, 10
  isi larik saat ini: 10, 20, 20
  isi larik saat ini: 10, 20, 20
akhirnya, tanpa unset     : 10, 20, 20
akhirnya, dengan unset    : 10, 20, 30`,
      catatan: `Unsur terakhir berubah dari 30 menjadi 20, padahal perulangan kedua tidak mengubah apa pun.

**Kenapa:** setelah perulangan pertama, \`$a\` masih terikat ke unsur terakhir. Perulangan kedua mengisi \`$a\` dengan setiap unsur, dan setiap kali itu pula unsur terakhir ikut terisi: 10, lalu 20. Saat gilirannya sendiri tiba, isinya sudah 20.

Pada N+1 di halaman ini, akibatnya artikel terakhir berubah menjadi salinan artikel sebelum terakhir. \`unset($a)\` hanya memutus ikatannya dan tidak menghapus datanya.

Cara yang lebih aman: \`foreach ($angka as $i => $a) { $angka[$i] = $a * 10; }\`, tanpa \`&\`.`
    },
    {
      petunjuk: `Pakai \`hrtime(true)\`, ulangi setidaknya ratusan kali, dan isi tabelnya minimal 20.000 baris.`,
      bahasa: 'php',
      kode: `<?php
$db = new PDO('mysql:host=127.0.0.1;dbname=toko;charset=utf8mb4', 'root', '');
$per = 20;

function ukur(PDO $db, string $sql, array $param, int $ulang = 200): float {
    $q = $db->prepare($sql);
    $t = hrtime(true);
    for ($i = 0; $i < $ulang; $i++) {
        foreach ($param as $ke => $nilai) $q->bindValue($ke + 1, $nilai, PDO::PARAM_INT);
        $q->execute();
        $q->fetchAll();
    }
    return (hrtime(true) - $t) / $ulang / 1000;      // mikrodetik
}

foreach ([1, 100, 1000] as $hal) {
    $lewat = ($hal - 1) * $per;
    $q = $db->prepare("SELECT id FROM produk ORDER BY id LIMIT 1 OFFSET ?");
    $q->bindValue(1, max(0, $lewat - 1), PDO::PARAM_INT);
    $q->execute();
    $akhir = $hal === 1 ? 0 : (int) $q->fetchColumn();   // id terakhir halaman sebelumnya
    printf("halaman %4d   OFFSET %8.1f us   keyset %8.1f us\\n", $hal,
        ukur($db, "SELECT * FROM produk ORDER BY id LIMIT ? OFFSET ?", [$per, $lewat]),
        ukur($db, "SELECT * FROM produk WHERE id > ? ORDER BY id LIMIT ?", [$akhir, $per]));
}`,
      belumDijalankan: true,
      catatan: `**Yang seharusnya terlihat:** waktu keyset hampir sama di ketiga halaman, sedangkan waktu OFFSET naik mengikuti nomor halamannya. Di program halaman ini, halaman 900 sudah 23 kali lebih lambat.

- **Halaman 1.000 butuh 20.000 baris.** Dengan tabel yang lebih kecil, hasilnya kosong dan waktunya tidak berarti.
- **Jangan menebak id terakhirnya** dengan \`$lewat\`. Itu hanya benar kalau nomor id tidak pernah bolong.
- Ukur beberapa kali. Yang penting perbandingannya, bukan angkanya.`
    },
    {
      petunjuk: 'Dua kabar bisa dibuat di detik yang sama. Syaratnya harus membandingkan tanggal **dan** id.',
      bahasa: 'php',
      kode: `<?php
$db = new PDO('sqlite::memory:');
$db->exec("CREATE TABLE kabar (id INTEGER PRIMARY KEY, dibuat TEXT)");
$db->exec("CREATE INDEX i_dibuat ON kabar (dibuat, id)");
$db->exec("INSERT INTO kabar VALUES (1,'10:00'),(2,'10:05'),(3,'10:05'),(4,'10:05'),(5,'10:05'),(6,'10:09'),(7,'10:12')");

function halaman(PDO $db, ?array $akhir): array {
    $syarat = $akhir ? "WHERE dibuat < :t OR (dibuat = :t AND id < :id)" : "";
    $q = $db->prepare("SELECT id, dibuat FROM kabar $syarat ORDER BY dibuat DESC, id DESC LIMIT 3");
    $q->execute($akhir ? [':t' => $akhir['dibuat'], ':id' => $akhir['id']] : []);
    return $q->fetchAll(PDO::FETCH_ASSOC);
}
$akhir = null;
while ($baris = halaman($db, $akhir)) {
    echo implode('  ', array_map(fn($b) => "#{$b['id']} {$b['dibuat']}", $baris)), "\\n";
    $akhir = end($baris);
}
$q = $db->query("SELECT id FROM kabar WHERE dibuat < '10:05' ORDER BY dibuat DESC, id DESC LIMIT 3");
echo "tanpa pemecah seri, setelah #5: ", implode(', ', array_map(fn($i) => "#$i", $q->fetchAll(PDO::FETCH_COLUMN))), "\\n";`,
      keluaran: `#7 10:12  #6 10:09  #5 10:05
#4 10:05  #3 10:05  #2 10:05
#1 10:00
tanpa pemecah seri, setelah #5: #1`,
      catatan: `Kabar nomor 2 sampai 5 dibuat pada menit yang sama, dan halaman pertama berhenti di nomor 5. Tanpa pemecah seri, \`dibuat < '10:05'\` langsung melompat ke nomor 1, sehingga kabar 4, 3, dan 2 **tidak pernah tampil**.

**Tiga hal yang harus sama:** kolom di \`ORDER BY\`, kolom di syaratnya, dan kolom di indeksnya.

Di MySQL dan PostgreSQL, syaratnya bisa ditulis lebih pendek: \`WHERE (dibuat, id) < (?, ?)\`.`
    },
    {
      petunjuk: 'Tiga kabar baru mendorong daftarnya turun tiga posisi.',
      bahasa: 'php',
      kode: `<?php
$db = new PDO('sqlite::memory:');
$db->exec("CREATE TABLE kabar (id INTEGER PRIMARY KEY)");
for ($i = 1; $i <= 10; $i++) $db->exec("INSERT INTO kabar VALUES ($i)");
$h1 = $db->query("SELECT id FROM kabar ORDER BY id DESC LIMIT 5")->fetchAll(PDO::FETCH_COLUMN);
$db->exec("INSERT INTO kabar VALUES (11), (12), (13)");
$offset = $db->query("SELECT id FROM kabar ORDER BY id DESC LIMIT 5 OFFSET 5")->fetchAll(PDO::FETCH_COLUMN);
$keyset = $db->query("SELECT id FROM kabar WHERE id < " . end($h1) . " ORDER BY id DESC LIMIT 5")->fetchAll(PDO::FETCH_COLUMN);
echo "halaman 1          : ", implode(', ', $h1), "\\n";
echo "halaman 2, OFFSET  : ", implode(', ', $offset), "\\n";
echo "halaman 2, keyset  : ", implode(', ', $keyset), "\\n";
echo "tampil dua kali    : ", implode(', ', array_intersect($h1, $offset)), "\\n";`,
      keluaran: `halaman 1          : 10, 9, 8, 7, 6
halaman 2, OFFSET  : 8, 7, 6, 5, 4
halaman 2, keyset  : 5, 4, 3, 2, 1
tampil dua kali    : 8, 7, 6`,
      catatan: `Yang tampil dua kali adalah kabar **8, 7, dan 6**, yaitu sebanyak kabar baru yang masuk.

Kalau kabarnya **dihapus**, akibatnya terbalik: daftarnya naik, dan ada kabar yang **terlewat** tanpa pernah tampil. Itu lebih berbahaya, karena pengguna tidak punya cara untuk menyadarinya.`
    },
    {
      petunjuk: `Kurangi stok dengan syarat di \`WHERE\`-nya, lalu periksa \`rowCount()\`.`,
      bahasa: 'php',
      kode: `<?php
$db = new PDO('sqlite::memory:');
$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$db->exec("CREATE TABLE produk (id INTEGER PRIMARY KEY, stok INTEGER CHECK (stok >= 0))");
$db->exec("CREATE TABLE pesanan (id INTEGER PRIMARY KEY, produk_id INTEGER, jumlah INTEGER)");
$db->exec("INSERT INTO produk VALUES (1, 5), (2, 1)");

function pesan(PDO $db, array $keranjang): string {
    $db->beginTransaction();
    try {
        foreach ($keranjang as $id => $jumlah) {
            $q = $db->prepare("UPDATE produk SET stok = stok - :n WHERE id = :id AND stok >= :n");
            $q->execute([':n' => $jumlah, ':id' => $id]);
            if ($q->rowCount() === 0) {
                throw new RuntimeException("stok produk $id tidak cukup");
            }
            $db->prepare("INSERT INTO pesanan (produk_id, jumlah) VALUES (?, ?)")->execute([$id, $jumlah]);
        }
        $db->commit();
        return "berhasil";
    } catch (Throwable $e) {
        $db->rollBack();
        return "dibatalkan: " . $e->getMessage();
    }
}
function keadaan(PDO $db) {
    $s = $db->query("SELECT stok FROM produk ORDER BY id")->fetchAll(PDO::FETCH_COLUMN);
    return "stok " . implode(' dan ', $s) . ", baris pesanan " . $db->query("SELECT COUNT(*) FROM pesanan")->fetchColumn();
}
echo "awal: ", keadaan($db), "\\n";
echo pesan($db, [1 => 2, 2 => 3]), "\\n  ", keadaan($db), "\\n";
echo pesan($db, [1 => 2, 2 => 1]), "\\n  ", keadaan($db), "\\n";`,
      keluaran: `awal: stok 5 dan 1, baris pesanan 0
dibatalkan: stok produk 2 tidak cukup
  stok 5 dan 1, baris pesanan 0
berhasil
  stok 3 dan 0, baris pesanan 2`,
      catatan: `Pada pesanan pertama, produk 1 sempat dikurangi dan baris pesanannya sempat dibuat. Saat produk 2 ternyata kurang, **semuanya kembali** seperti semula.

- **\`AND stok >= :n\`** membuat pemeriksaan dan pengurangan menjadi satu langkah. Kalau diperiksa dulu dengan SELECT, dua pembeli bisa sama-sama melihat stok 1.
- **\`CHECK (stok >= 0)\`** tetap dipasang untuk kode lain yang lupa memeriksanya.
- \`catch\` menangkap \`Throwable\`, bukan hanya \`PDOException\`, supaya kesalahan apa pun membatalkan transaksinya.`
    },
    {
      petunjuk: 'Transaksi membatalkan kalau ada langkah yang **gagal**. Sekarang, langkah mana yang gagal?',
      bahasa: 'php',
      kode: `<?php
foreach (['dengan CHECK' => 'CHECK (saldo >= 0)', 'tanpa CHECK' => ''] as $nama => $batas) {
    $db = new PDO('sqlite::memory:');
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $db->exec("CREATE TABLE dompet (id INTEGER PRIMARY KEY, saldo INTEGER $batas)");
    $db->exec("INSERT INTO dompet VALUES (1, 100000), (2, 50000)");
    $db->beginTransaction();
    try {
        $db->exec("UPDATE dompet SET saldo = saldo + 150000 WHERE id = 2");
        $db->exec("UPDATE dompet SET saldo = saldo - 150000 WHERE id = 1");
        $db->commit();
        $hasil = 'BERHASIL';
    } catch (PDOException $e) {
        $db->rollBack();
        $hasil = 'dibatalkan';
    }
    $s = $db->query("SELECT saldo FROM dompet ORDER BY id")->fetchAll(PDO::FETCH_COLUMN);
    echo str_pad($nama, 13), $hasil, "  dompet 1 = $s[0], dompet 2 = $s[1], total ", array_sum($s), "\\n";
}`,
      keluaran: `dengan CHECK dibatalkan  dompet 1 = 100000, dompet 2 = 50000, total 150000
tanpa CHECK  BERHASIL  dompet 1 = -50000, dompet 2 = 200000, total 150000`,
      catatan: `**Kenapa berhasil:** bagi basis data, mengurangi 100.000 dengan 150.000 adalah hitungan yang sah. Tidak ada langkah yang gagal, jadi tidak ada yang perlu dibatalkan.

**Akibatnya:** dompet 1 menjadi −50.000. Pemiliknya berhasil mengirim uang yang tidak ia punya. Totalnya tetap 150.000, sehingga pemeriksaan jumlah total pun tidak akan menemukannya.

Transaksi menjamin **semua atau tidak sama sekali**. Ia tidak tahu aturan mana yang masuk akal untuk bisnismu. Aturan itu harus kamu tulis sendiri, dengan \`CHECK\` atau dengan syarat di \`WHERE\`.`
    }
  ]
});


TOPICS.push({
  id: 'pemweb2-token',
  judul: 'Autentikasi: Sesi, Token Bertanda Tangan & Cookie',
  kategori: 'pemweb2',
  tag: ['autentikasi', 'sesi', 'token', 'HMAC', 'JWT', 'cookie', 'HttpOnly', 'SameSite'],
  ringkas: 'Sesi: peladen yang mengingat. Token: peladen yang tidak perlu mengingat — dan karena itu tidak bisa lupa.',

  fungsi: `**Mengenali siapa yang mengirim setiap permintaan, setelah ia membuktikan dirinya sekali saat masuk.**

HTTP tidak punya ingatan: setiap permintaan berdiri sendiri. Setelah kata sandi diperiksa, harus ada sesuatu yang dibawa setiap permintaan berikutnya untuk menyatakan "ini aku yang tadi". Ada dua cara besar:

- **Sesi** — peladen menyimpan catatan siapa yang masuk, klien cuma membawa nomor acaknya
- **Token bertanda tangan** — klien membawa seluruh keterangannya sendiri, dan peladen cuma memeriksa tanda tangannya

Terpakai di:

- **Halaman masuk** di setiap aplikasi web yang kamu buat
- **API untuk aplikasi ponsel** — sering memakai token
- **Layanan yang saling memanggil** tanpa satu pusat penyimpanan sesi
- **Membaca dan memakai JWT** — bentuk token bertanda tangan yang paling umum

Yang paling sering disalahpahami: **isi token bisa dibaca siapa pun.** Tanda tangan membuktikan isinya tidak diubah; ia tidak menyembunyikan apa pun.

Dan yang paling sering terlambat disadari: **token tidak bisa ditarik kembali.** Tombol keluar di aplikasi cuma menghapus salinan token di perangkat itu. Salinan lain tetap sah sampai kedaluwarsa.`,

  feynman: {
    inti: `**Sesi** seperti gelang masuk di kolam renang. Kamu menunjukkan tiket sekali di gerbang, lalu diberi gelang bernomor. Petugas di dalam cukup melihat nomornya, dan data siapa kamu disimpan di buku petugas (server). Di web, gelang itu adalah **cookie** berisi nomor sesi.

**Token bertanda tangan** (seperti JWT) seperti kartu identitas berstempel resmi. Semua datanya tertulis di kartu, dan petugas cukup memeriksa **stempelnya**, tanpa membuka buku. Praktis untuk API dan aplikasi HP, tetapi sulit ditarik kembali sebelum masa berlakunya habis.

Aturan keduanya sama: gelang atau kartu harus **diganti setelah login**, dikirim hanya lewat HTTPS, dan disembunyikan dari JavaScript bila memungkinkan.`,
    istilah: [
      { awam: 'gelang bernomor', teknis: 'session ID dalam cookie' },
      { awam: 'buku petugas', teknis: 'penyimpanan sesi di server' },
      { awam: 'kartu berstempel', teknis: 'token bertanda tangan (JWT, HMAC)' },
      { awam: 'gelang lama dipakai penyerang', teknis: 'session fixation' },
      { awam: 'cookie yang tidak bisa dibaca skrip', teknis: 'HttpOnly' },
      { awam: 'cookie hanya lewat jalur aman', teknis: 'Secure, SameSite' }
    ],
    uji: [
      'Apa bedanya menyimpan data pengguna di sesi server dan di token?',
      'Kenapa token bertanda tangan sulit dicabut sebelum kedaluwarsa?',
      'Kenapa cookie sesi sebaiknya HttpOnly?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat sesi PHP yang aman untuk halaman masuk, membuat dan memeriksa token HMAC dengan waktu kedaluwarsa, menjelaskan kapan masing-masing cocok, dan memasang atribut cookie yang benar.',
    alat: ['PHP 8', 'Peramban dengan alat pengembang (tab Application/Storage untuk melihat cookie)', 'Peladen bawaan PHP atau XAMPP'],
    langkah: [
      { judul: 'Atur cookie sesi sebelum session_start',
        isi: `Panggil \`session_set_cookie_params()\` dengan larik berisi \`'httponly' => true\`, \`'secure' => true\`, \`'samesite' => 'Lax'\`, dan \`'path' => '/'\` — **sebelum** \`session_start()\`.

Setel juga \`session.use_strict_mode\` ke 1 supaya PHP menolak id sesi yang tidak pernah ia buat sendiri.` },
      { judul: 'Ganti id sesi setelah masuk',
        isi: `Tepat setelah kata sandi terbukti benar, panggil \`session_regenerate_id(true)\`, baru simpan data pengguna ke \`$_SESSION\`.

Tanpa langkah ini, penyerang yang berhasil menanamkan id sesi tertentu ke peramban korban sebelum korban masuk bisa ikut memakai sesi itu setelah korban masuk — serangan yang disebut *session fixation*.` },
      { judul: 'Keluar dengan benar',
        isi: `Kosongkan \`$_SESSION = []\`, lalu \`session_destroy()\` untuk menghapus catatannya di peladen.

Karena catatannya di peladen yang dihapus, cookie yang sama sudah tidak berarti apa-apa lagi — meskipun ada salinannya di tempat lain.` },
      { judul: 'Periksa cookie di peramban',
        isi: `Buka alat pengembang, lihat cookie sesi aplikasimu, dan pastikan kolom HttpOnly, Secure, dan SameSite terisi.

Lalu coba baca \`document.cookie\` dari konsol: cookie sesi seharusnya **tidak** muncul di sana.

Kalau kamu mengembangkan lewat \`http://\` tanpa HTTPS dan masuk tiba-tiba tidak berfungsi, periksa atribut Secure lebih dulu: peramban tidak mengirim cookie Secure lewat koneksi yang dianggapnya tidak aman. Selesaikan dengan memakai HTTPS di mesin pengembangan, bukan dengan mematikan Secure di peladen sungguhan.` },
      { judul: 'Buat token HMAC',
        isi: `Isi token adalah JSON berisi pengguna, peran, dan waktu kedaluwarsa, dikodekan base64url. Tanda tangannya \`hash_hmac('sha256', $bagian, $rahasia, true)\`, juga dikodekan base64url. Token = isi + titik + tanda tangan.

Rahasianya harus panjang dan acak — misalnya dari \`bin2hex(random_bytes(32))\` — dan disimpan di berkas konfigurasi atau variabel lingkungan yang **tidak** ikut masuk repo.` },
      { judul: 'Periksa token dengan urutan yang benar',
        isi: `Hitung ulang tanda tangan dari bagian isi, bandingkan dengan \`hash_equals()\`, dan baru setelah cocok baca isinya dan periksa waktu kedaluwarsa.

Membaca isi sebelum tanda tangannya terbukti berarti memercayai data yang bisa ditulis siapa pun.` },
      { judul: 'Coba ubah isi token',
        isi: `Dekode bagian isinya, ganti perannya menjadi admin, kodekan lagi, dan pasang tanda tangan lama.

Pemeriksaan harus menolaknya. Kalau tidak, ada yang salah di urutan pemeriksaanmu.` },
      { judul: 'Tentukan umur token dan cara mencabutnya',
        isi: `Buat token akses berumur pendek — misalnya 15 menit. Kalau pengguna harus tetap masuk lebih lama, tambahkan token penyegar berumur panjang yang **disimpan di peladen** dan bisa dihapus saat pengguna keluar atau kata sandinya diganti.` }
    ],
    cek: [
      'Cookie sesimu ber-HttpOnly, Secure, dan SameSite, dan tidak terbaca dari document.cookie',
      'Id sesi berganti tepat setelah masuk',
      'Token yang isinya diubah ditolak, dan token yang lewat waktunya ditolak',
      'Kamu bisa menjelaskan kenapa tombol keluar tidak membatalkan token, dan apa yang dilakukan aplikasimu untuk itu'
    ]
  },

  judulLogicSyntax: 'Bedah Kode — tanda tangan yang tidak bisa dipalsukan, dan token yang tidak bisa dilupakan',

  konsep: `Topik Keamanan Aplikasi Web sudah membahas cara menyimpan kata sandi dengan bcrypt dan cara memeriksanya saat masuk. Topik ini tentang yang terjadi **sesudahnya**: setelah kata sandi terbukti benar sekali, bagaimana peladen mengenali pengguna yang sama di ratusan permintaan berikutnya tanpa meminta kata sandinya lagi.

**Sesi: peladen yang mengingat**

Saat masuk berhasil, peladen membuat id acak dan menyimpan catatan: id ini milik siapa, sejak kapan, dengan hak apa. Id itu dikirim ke peramban sebagai cookie.

| | |
|---|---|
| panjang id sesi | 128 bit acak |
| permintaan dengan cookie itu | dikenali sebagai andi |
| setelah keluar | tidak dikenal |

Cookie-nya cuma nomor antrean. Semua keterangan penting ada di **peladen**, dan keluar cukup dengan menghapus satu catatan. 128 bit acak berarti ada 2^128 kemungkinan id — menebak id sesi orang lain secara acak tidak mungkin dalam waktu yang masuk akal.

Di PHP, semua ini dikerjakan \`session_start()\` dan larik \`$_SESSION\`. Yang harus kamu tambahkan sendiri: atribut cookie yang benar, dan \`session_regenerate_id(true)\` tepat setelah masuk.

**Token bertanda tangan: peladen yang tidak perlu mengingat**

Cara kedua membalik semuanya. Peladen tidak menyimpan apa-apa. Seluruh keterangan — siapa, perannya apa, berlaku sampai kapan — dimasukkan ke token itu sendiri, lalu ditandatangani dengan rahasia yang cuma diketahui peladen.

Token di program ini terdiri dari dua bagian yang dipisah titik: isi dalam base64url, dan tanda tangan HMAC-SHA256 dari isi itu. Bagian isinya, kalau didekode:

\`{"pengguna":"andi","peran":"mahasiswa","kedaluwarsa":1900}\`

Itu terbaca **tanpa rahasia apa pun**. Base64 bukan enkripsi — cuma cara menulis data biner dengan huruf yang aman dikirim lewat URL dan header. Jadi jangan pernah menaruh apa pun yang rahasia di dalam token.

JWT, bentuk token yang paling sering kamu temui, memakai gagasan yang sama dengan satu bagian tambahan di depan: kepala yang menyebut algoritme tanda tangannya. Susunannya kepala.isi.tanda-tangan.

**Mengubah isi: ketahuan**

Pemegang token mengganti \`"peran":"mahasiswa"\` menjadi \`"admin"\`, lalu memasang tanda tangan lama. Hasil pemeriksaan: **TANDA TANGAN TIDAK COCOK**.

Tanda tangan dihitung dari isi **dan** rahasia peladen. Isi yang berubah memberi tanda tangan yang berbeda, dan membuat tanda tangan baru yang cocok butuh rahasia yang tidak dimiliki pemegang token.

**Kedaluwarsa**

| Waktu sejak dibuat | Hasil |
|---|---|
| 60 detik | sah |
| 899 detik | sah |
| 901 detik | token sudah kedaluwarsa |

Waktu kedaluwarsa ada **di dalam** isi token dan ikut ditandatangani, jadi pemegangnya tidak bisa memperpanjang sendiri.

**Kelemahan terbesar token: tidak bisa ditarik kembali**

Andi menekan tombol keluar, dan aplikasinya menghapus token dari perangkat itu. Lima menit kemudian, salinan token yang sama — misalnya yang tersimpan di perangkat lain, atau yang tercuri — dikirim lagi. Hasil pemeriksaan: **sah**.

Peladen tidak mengingat apa pun, jadi ia tidak punya cara tahu bahwa pemiliknya sudah keluar. Token berlaku sampai kedaluwarsa.

Penyelesaiannya adalah **daftar cabut**: hash token yang sudah dicabut disimpan, dan setiap pemeriksaan melihat daftar itu dulu. Dengan daftar cabut, hasil pemeriksaannya menjadi **token sudah dicabut**.

Tetapi perhatikan harganya. Daftar cabut adalah keadaan yang harus disimpan dan diperiksa di **setiap** permintaan — keunggulan utama token, peladen yang tidak perlu mengingat, sebagian hilang.

Jalan tengah yang lazim: **token akses berumur pendek** (beberapa menit) yang tidak diperiksa ke daftar mana pun, ditambah **token penyegar berumur panjang** yang disimpan di peladen dan bisa dicabut. Kerugian terburuk saat token akses tercuri dibatasi oleh umurnya yang pendek.

**Sesi atau token?**

| | Sesi | Token |
|---|---|---|
| Keterangan disimpan di | peladen | pemegang token |
| Keluar seketika | ya, hapus catatan | tidak, tunggu habis |
| Banyak peladen | perlu simpanan bersama | cukup rahasia yang sama |
| Klien bisa membaca isinya | tidak | ya (tidak dienkripsi) |
| Cocok untuk | aplikasi web biasa | API antarlayanan |

Untuk aplikasi web biasa dengan satu peladen — hampir semua proyek kuliah — sesi hampir selalu pilihan yang lebih sederhana dan lebih aman. Token masuk akal ketika banyak layanan harus memeriksa identitas tanpa bertanya ke satu pusat.

**Atribut cookie yang wajib**

Sesi maupun token yang disimpan di cookie harus diberi atribut ini:

| Atribut | Artinya |
|---|---|
| HttpOnly | JavaScript halaman tidak bisa membacanya |
| Secure | hanya dikirim lewat HTTPS |
| SameSite=Lax | tidak ikut di sebagian besar permintaan lintas situs |
| Max-Age / Expires | berakhir sendiri, tidak selamanya |

**HttpOnly** yang paling sering terlupa, dan paling besar artinya. Kalau ada satu celah XSS di aplikasimu, skrip penyerang bisa membaca \`document.cookie\` dan mengirim isinya keluar. Dengan HttpOnly, cookie sesi tidak muncul di sana sama sekali.

**SameSite=Lax** berarti cookie tetap dikirim saat pengguna mengeklik tautan dari situs lain ke aplikasimu — supaya ia tetap dalam keadaan masuk — tetapi **tidak** dikirim pada formulir POST dari situs lain, gambar, bingkai, atau \`fetch()\` lintas situs. Itu menutup sebagian besar jalan CSRF, meskipun token CSRF dari topik Keamanan Aplikasi Web tetap perlu untuk lapisan kedua.

**Satu catatan tentang program ini.** Rahasia penandatanganan ditulis langsung di kode supaya programnya bisa dijalankan sendiri. Di aplikasi sungguhan, rahasia itu disimpan di luar kode — dan terutama di luar repo, apalagi repo publik. Siapa pun yang tahu rahasianya bisa membuat token untuk pengguna mana pun, dengan peran apa pun.`,

  logicSyntax: [
    {
      bahasa: 'php',
      kode: String.raw`function b64u($s) {
    return rtrim(strtr(base64_encode($s), '+/', '-_'), '=');
}
function buat_token($isi, $rahasia) {
    $bagian = b64u(json_encode($isi));
    $tanda = b64u(hash_hmac('sha256', $bagian, $rahasia, true));
    return $bagian . '.' . $tanda;
}
function periksa_token($token, $rahasia, $sekarang) {
    $pisah = explode('.', $token);
    if (count($pisah) !== 2) {
        return [null, 'bentuk token salah'];
    }
    [$bagian, $tanda] = $pisah;
    $seharusnya = b64u(hash_hmac('sha256', $bagian, $rahasia, true));
    if (!hash_equals($seharusnya, $tanda)) {
        return [null, 'TANDA TANGAN TIDAK COCOK'];
    }
    $isi = json_decode(base64_decode(strtr($bagian, '-_', '+/')), true);
    if ($isi['kedaluwarsa'] < $sekarang) {
        return [null, 'token sudah kedaluwarsa'];
    }
    return [$isi, 'sah'];
}`,
      penjelasan: `Sekitar dua puluh lima baris, dan hampir setiap barisnya menjawab satu cara token bisa dipalsukan.

**\`b64u\`: base64 yang aman di URL.**

Base64 biasa memakai huruf \`+\` dan \`/\`, yang punya arti khusus di URL, dan diakhiri \`=\` sebagai pengisi. \`strtr\` menukar kedua huruf itu dengan \`-\` dan \`_\`, dan \`rtrim\` membuang pengisinya. Hasilnya bisa ditaruh di URL, header, atau cookie tanpa perlu dikodekan lagi. Itu format yang sama yang dipakai JWT.

Pemeriksaan membalik penukarannya dengan \`strtr($bagian, '-_', '+/')\` sebelum \`base64_decode\` — yang tetap bisa membaca teks tanpa pengisi di ujungnya.

**\`hash_hmac\`, bukan \`hash\`.**

Kenapa tidak cukup \`hash('sha256', $rahasia . $bagian)\`? Karena menyatukan rahasia dan pesan lalu meng-hash-nya punya kelemahan yang sudah dikenal pada SHA-256: penyerang yang tahu hash suatu pesan bisa menghitung hash yang sah untuk pesan itu **ditambah** data lain di ujungnya, tanpa tahu rahasianya. Serangan ini disebut *length extension*.

HMAC dirancang khusus untuk menutup kelemahan itu: rahasia dicampur dua kali, di dalam dan di luar. Aturannya sederhana — untuk tanda tangan dengan rahasia, pakai fungsi HMAC, jangan merakit sendiri.

Argumen keempat \`true\` meminta hasil biner mentah 32 byte, bukan 64 huruf heksadesimal. Hasil biner itu yang lalu dikodekan base64url — lebih pendek.

**Urutan pemeriksaan: tanda tangan dulu, isi kemudian.**

Perhatikan bahwa \`json_decode\` baru dipanggil **setelah** tanda tangannya terbukti cocok. Sebelum itu, isinya adalah data yang bisa ditulis siapa pun, dan tidak boleh dipakai untuk keputusan apa pun — termasuk untuk memilih cara memeriksanya.

Kalimat terakhir itu bukan teori. Beberapa pustaka JWT generasi awal membaca algoritme dari kepala token **sebelum** memeriksa tanda tangannya, lalu memakai algoritme itu. Penyerang cukup menulis \`"alg":"none"\` di kepala, dan sebagian pustaka menerima token tanpa tanda tangan sama sekali. Pelajarannya: algoritme ditentukan peladen, bukan dibaca dari token.

**\`hash_equals\`, bukan \`===\`.**

Perbandingan teks biasa berhenti di huruf pertama yang berbeda. Tanda tangan yang salah di huruf pertama ditolak sedikit lebih cepat daripada yang salah di huruf kedua puluh.

Selisihnya cuma nanodetik, tetapi dengan cukup banyak percobaan dan pengukuran, penyerang bisa menebak tanda tangan yang benar huruf demi huruf. \`hash_equals\` selalu membandingkan seluruh teks, sehingga waktunya tidak bergantung pada letak perbedaannya.

**Kedaluwarsa diperiksa terakhir, tetapi ditandatangani sejak awal.**

Waktu kedaluwarsa adalah bagian dari isi, jadi ikut dilindungi tanda tangan. Pemegang token yang mengubah 1900 menjadi 99999 mengubah isinya — dan tanda tangannya tidak cocok lagi, persis seperti mengubah peran menjadi admin.`
    },
    {
      bahasa: 'php',
      kode: String.raw`$DAFTAR_CABUT[hash('sha256', $token)] = true;     // saat keluar

function periksa_dengan_cabut($token, $rahasia, $sekarang, $cabut) {
    if (isset($cabut[hash('sha256', $token)])) {
        return [null, 'token sudah dicabut'];
    }
    return periksa_token($token, $rahasia, $sekarang);
}
// 5 menit setelah keluar, salinan token yang sama dikirim:
//   periksa_token         -> sah
//   periksa_dengan_cabut  -> token sudah dicabut`,
      penjelasan: `Tujuh baris yang menyelesaikan masalah terbesar token — dengan harga yang membuat sebagian orang mempertanyakan kenapa memakai token sejak awal.

**Masalahnya.**

Token dirancang supaya peladen tidak perlu mengingat apa pun. Semua keterangan ada di token, dan tanda tangannya cukup untuk memercayainya.

Tetapi "tidak mengingat apa pun" juga berarti "tidak bisa lupa". Setelah token dibuat, peladen tidak punya cara menyatakannya tidak berlaku lagi — tidak saat pengguna keluar, tidak saat kata sandinya diganti, tidak saat tokennya diketahui tercuri. Token itu sah sampai waktu kedaluwarsanya tiba.

**Daftar cabut membalikkan itu.**

Saat pengguna keluar, hash tokennya dimasukkan ke daftar. Setiap pemeriksaan melihat daftar itu **sebelum** memeriksa tanda tangan. Token yang ada di daftar ditolak, secantik apa pun tanda tangannya.

Kenapa hash tokennya, bukan tokennya sendiri? Karena daftar ini disimpan — di basis data, di Redis, di mana pun — dan kalau daftar itu bocor, token di dalamnya belum kedaluwarsa. Menyimpan hash-nya berarti daftar yang bocor tidak bisa dipakai untuk masuk.

**Dan harganya.**

Daftar cabut adalah **keadaan** yang harus disimpan dan diperiksa di **setiap** permintaan. Kalau ada lima layanan yang memeriksa token, kelimanya harus bisa membaca daftar yang sama.

Itu persis kebutuhan sesi — simpanan bersama yang dibaca setiap permintaan. Keunggulan utama token, peladen yang tidak perlu mengingat, sebagian besar hilang.

**Jalan tengahnya: dua jenis token.**

Token **akses** berumur pendek — beberapa menit — dan **tidak** diperiksa ke daftar mana pun. Kalau tercuri, kerugiannya dibatasi oleh umurnya.

Token **penyegar** berumur panjang, dipakai cuma untuk meminta token akses baru, dan **disimpan di peladen**. Saat pengguna keluar, token penyegarnya dihapus. Paling lama beberapa menit kemudian, token aksesnya kedaluwarsa, dan tidak bisa diperbarui lagi.

Daftar yang diperiksa sekarang cuma disentuh setiap beberapa menit sekali per pengguna, bukan di setiap permintaan. Itu kompromi yang dipakai kebanyakan sistem yang memakai token.

**Pelajaran yang lebih besar.**

Setiap cara autentikasi harus menjawab pertanyaan "bagaimana kalau aksesnya harus dihentikan **sekarang**?" — karena pengguna keluar, karena perangkatnya hilang, karena akunnya diblokir. Sesi menjawabnya dengan satu baris \`unset\`. Token menjawabnya dengan tujuh baris ini ditambah simpanan bersama. Kalau jawaban itu belum ada di rancanganmu, rancangannya belum selesai.`
    }
  ],

  kode: { php: String.raw`<?php
// ============================================
// Autentikasi: sesi di peladen vs token bertanda tangan
// ============================================

// --------------------------------------------
// 1. Sesi: peladen yang mengingat
// --------------------------------------------
echo "--- sesi: peladen menyimpan siapa yang masuk ---\n";
$SESI = [];                                  // penyimpanan di peladen

function masuk_sesi(&$SESI, $pengguna) {
    $id = bin2hex(random_bytes(16));         // 128 bit acak
    $SESI[$id] = ['pengguna' => $pengguna, 'mulai' => 1000];
    return $id;                              // dikirim sebagai cookie
}
function siapa_sesi($SESI, $id) {
    return $SESI[$id]['pengguna'] ?? null;
}

$cookie = masuk_sesi($SESI, 'andi');
echo "  cookie yang diterima peramban : " . substr($cookie, 0, 16) . "...\n";
echo "  panjang id sesi               : " . strlen($cookie) * 4 . " bit\n";
echo "  permintaan dengan cookie itu  : " . siapa_sesi($SESI, $cookie) . "\n";
unset($SESI[$cookie]);                       // keluar
echo "  setelah keluar                : "
     . (siapa_sesi($SESI, $cookie) ?? '(tidak dikenal)') . "\n";
echo "\n";
echo "  Cookie-nya cuma nomor antrean acak. Siapa pemiliknya,\n";
echo "  apa haknya, kapan ia masuk -- semuanya disimpan di\n";
echo "  PELADEN. Keluar cukup dengan menghapus satu baris.\n";

// --------------------------------------------
// 2. Token bertanda tangan: peladen yang tidak perlu mengingat
// --------------------------------------------
echo "\n--- token bertanda tangan (HMAC) ---\n";
$RAHASIA = 'kunci-rahasia-peladen-jangan-dibagikan';

function b64u($s) {
    return rtrim(strtr(base64_encode($s), '+/', '-_'), '=');
}
function buat_token($isi, $rahasia) {
    $bagian = b64u(json_encode($isi));
    $tanda = b64u(hash_hmac('sha256', $bagian, $rahasia, true));
    return $bagian . '.' . $tanda;
}
function periksa_token($token, $rahasia, $sekarang) {
    $pisah = explode('.', $token);
    if (count($pisah) !== 2) {
        return [null, 'bentuk token salah'];
    }
    [$bagian, $tanda] = $pisah;
    $seharusnya = b64u(hash_hmac('sha256', $bagian, $rahasia, true));
    if (!hash_equals($seharusnya, $tanda)) {
        return [null, 'TANDA TANGAN TIDAK COCOK'];
    }
    $isi = json_decode(base64_decode(strtr($bagian, '-_', '+/')), true);
    if ($isi['kedaluwarsa'] < $sekarang) {
        return [null, 'token sudah kedaluwarsa'];
    }
    return [$isi, 'sah'];
}

$SEKARANG = 1000;
$token = buat_token(['pengguna' => 'andi', 'peran' => 'mahasiswa',
                     'kedaluwarsa' => $SEKARANG + 900], $RAHASIA);
[$bagian, $tanda] = explode('.', $token);
echo "  isi (base64url)  : " . substr($bagian, 0, 40) . "...\n";
echo "  isi terbaca      :\n    " . base64_decode(strtr($bagian, '-_', '+/')) . "\n";
echo "  tanda tangan     : " . substr($tanda, 0, 24) . "...\n";
[$isi, $status] = periksa_token($token, $RAHASIA, $SEKARANG);
echo "  hasil periksa    : $status, pengguna = " . $isi['pengguna'] . "\n";
echo "\n";
echo "  Perhatikan baris kedua: isi token BISA DIBACA siapa pun.\n";
echo "  Base64 bukan enkripsi. Tanda tangan tidak menyembunyikan\n";
echo "  apa pun -- ia cuma membuktikan isinya tidak diubah.\n";
echo "  Jadi jangan pernah menaruh rahasia di dalam token.\n";

// --------------------------------------------
// 3. Mengubah isi token: ketahuan
// --------------------------------------------
echo "\n--- isi token diubah pemegangnya ---\n";
$isi_ubah = ['pengguna' => 'andi', 'peran' => 'admin',
             'kedaluwarsa' => $SEKARANG + 900];
$token_ubah = b64u(json_encode($isi_ubah)) . '.' . $tanda;   // tanda lama
[$x, $status] = periksa_token($token_ubah, $RAHASIA, $SEKARANG);
echo "  'peran' diganti dari mahasiswa ke admin\n";
echo "  tanda tangan lama dipakai ulang\n";
echo "  hasil periksa    : $status\n";
echo "\n";
echo "  Tanda tangan dihitung dari isi DAN rahasia peladen.\n";
echo "  Mengubah satu huruf isi membuat tanda tangannya tidak\n";
echo "  cocok lagi, dan membuat tanda tangan baru butuh rahasia\n";
echo "  yang cuma ada di peladen.\n";

// --------------------------------------------
// 4. Kedaluwarsa
// --------------------------------------------
echo "\n--- kedaluwarsa ---\n";
foreach ([$SEKARANG + 60, $SEKARANG + 899, $SEKARANG + 901] as $t) {
    [$x, $status] = periksa_token($token, $RAHASIA, $t);
    printf("  %4d detik kemudian : %s\n", $t - $SEKARANG, $status);
}
echo "\n";
echo "  Waktu kedaluwarsa ada DI DALAM token dan ikut\n";
echo "  ditandatangani, jadi pemegang token tidak bisa\n";
echo "  memperpanjangnya sendiri.\n";

// --------------------------------------------
// 5. Kelemahan token: tidak bisa ditarik kembali
// --------------------------------------------
echo "\n--- 'keluar' dengan token ---\n";
echo "  Andi menekan tombol keluar. Aplikasi menghapus token\n";
echo "  dari perambannya. Tetapi salinan token yang sama --\n";
echo "  misalnya yang tersimpan di perangkat lain -- dikirim\n";
echo "  lagi 5 menit kemudian:\n\n";
[$x, $status] = periksa_token($token, $RAHASIA, $SEKARANG + 300);
echo "  hasil periksa    : $status\n";
echo "\n";
echo "  Token itu MASIH SAH. Peladen tidak mengingat apa pun,\n";
echo "  jadi ia tidak punya cara tahu bahwa pemiliknya sudah\n";
echo "  keluar. Token berlaku sampai kedaluwarsa.\n";

$DAFTAR_CABUT = [];
$DAFTAR_CABUT[hash('sha256', $token)] = true;
function periksa_dengan_cabut($token, $rahasia, $sekarang, $cabut) {
    if (isset($cabut[hash('sha256', $token)])) {
        return [null, 'token sudah dicabut'];
    }
    return periksa_token($token, $rahasia, $sekarang);
}
[$x, $status] = periksa_dengan_cabut($token, $RAHASIA, $SEKARANG + 300,
                                     $DAFTAR_CABUT);
echo "\n  dengan daftar cabut : $status\n";
echo "\n";
echo "  Daftar cabut menyelesaikannya -- tetapi daftar itu\n";
echo "  adalah KEADAAN yang harus disimpan dan diperiksa di\n";
echo "  setiap permintaan. Artinya keunggulan utama token,\n";
echo "  peladen yang tidak perlu mengingat, sebagian hilang.\n";
echo "\n";
echo "  Jalan tengah yang lazim: token akses berumur pendek\n";
echo "  (beberapa menit), ditambah token penyegar berumur\n";
echo "  panjang yang disimpan dan bisa dicabut di peladen.\n";

// --------------------------------------------
// 6. Perbandingan
// --------------------------------------------
echo "\n--- sesi vs token ---\n";
$BANDING = [
    ["Disimpan di", "peladen", "pemegang token"],
    ["Keluar seketika", "YA, hapus baris", "tidak, tunggu habis"],
    ["Banyak peladen", "perlu simpanan bersama", "cukup rahasia sama"],
    ["Klien bisa baca isi", "tidak", "YA (tak dienkripsi)"],
    ["Cocok untuk", "aplikasi web biasa", "API antarlayanan"],
];
printf("  %-20s %-24s %s\n", "", "sesi", "token");
foreach ($BANDING as [$a, $b, $c]) {
    printf("  %-20s %-24s %s\n", $a, $b, $c);
}
echo "\n";
echo "  Untuk aplikasi web biasa dengan satu peladen, sesi\n";
echo "  hampir selalu pilihan yang lebih sederhana dan lebih\n";
echo "  aman. Token masuk akal ketika banyak layanan harus\n";
echo "  memeriksa identitas tanpa bertanya ke satu pusat.\n";

// --------------------------------------------
// 7. Cookie yang membawa sesi atau token
// --------------------------------------------
echo "\n--- atribut cookie yang wajib ---\n";
$ATRIBUT = [
    ["HttpOnly", "JavaScript halaman tidak bisa membacanya"],
    ["Secure", "cuma dikirim lewat HTTPS"],
    ["SameSite=Lax", "tak ikut di sebagian besar akses lintas situs"],
    ["Max-Age / Expires", "berakhir sendiri, tidak selamanya"],
];
foreach ($ATRIBUT as [$a, $b]) {
    printf("  %-19s %s\n", $a, $b);
}
echo "\n";
echo "  Contoh di PHP:\n";
echo "  setcookie('sesi', \$id, ['httponly' => true,\n";
echo "      'secure' => true, 'samesite' => 'Lax',\n";
echo "      'expires' => time() + 3600, 'path' => '/']);\n";
echo "\n";
echo "  HttpOnly yang paling sering terlupa, dan paling besar\n";
echo "  artinya: kalau ada satu celah XSS di aplikasi, cookie\n";
echo "  tanpa HttpOnly bisa dibaca skrip dan dibawa keluar.\n";` },
  output: `--- sesi: peladen menyimpan siapa yang masuk ---
  cookie yang diterima peramban : 2bb0a26564a2a90c...
  panjang id sesi               : 128 bit
  permintaan dengan cookie itu  : andi
  setelah keluar                : (tidak dikenal)

  Cookie-nya cuma nomor antrean acak. Siapa pemiliknya,
  apa haknya, kapan ia masuk -- semuanya disimpan di
  PELADEN. Keluar cukup dengan menghapus satu baris.

--- token bertanda tangan (HMAC) ---
  isi (base64url)  : eyJwZW5nZ3VuYSI6ImFuZGkiLCJwZXJhbiI6Im1h...
  isi terbaca      :
    {"pengguna":"andi","peran":"mahasiswa","kedaluwarsa":1900}
  tanda tangan     : 5tn_ZoUdfV1FNVvLaEoJbaZj...
  hasil periksa    : sah, pengguna = andi

  Perhatikan baris kedua: isi token BISA DIBACA siapa pun.
  Base64 bukan enkripsi. Tanda tangan tidak menyembunyikan
  apa pun -- ia cuma membuktikan isinya tidak diubah.
  Jadi jangan pernah menaruh rahasia di dalam token.

--- isi token diubah pemegangnya ---
  'peran' diganti dari mahasiswa ke admin
  tanda tangan lama dipakai ulang
  hasil periksa    : TANDA TANGAN TIDAK COCOK

  Tanda tangan dihitung dari isi DAN rahasia peladen.
  Mengubah satu huruf isi membuat tanda tangannya tidak
  cocok lagi, dan membuat tanda tangan baru butuh rahasia
  yang cuma ada di peladen.

--- kedaluwarsa ---
    60 detik kemudian : sah
   899 detik kemudian : sah
   901 detik kemudian : token sudah kedaluwarsa

  Waktu kedaluwarsa ada DI DALAM token dan ikut
  ditandatangani, jadi pemegang token tidak bisa
  memperpanjangnya sendiri.

--- 'keluar' dengan token ---
  Andi menekan tombol keluar. Aplikasi menghapus token
  dari perambannya. Tetapi salinan token yang sama --
  misalnya yang tersimpan di perangkat lain -- dikirim
  lagi 5 menit kemudian:

  hasil periksa    : sah

  Token itu MASIH SAH. Peladen tidak mengingat apa pun,
  jadi ia tidak punya cara tahu bahwa pemiliknya sudah
  keluar. Token berlaku sampai kedaluwarsa.

  dengan daftar cabut : token sudah dicabut

  Daftar cabut menyelesaikannya -- tetapi daftar itu
  adalah KEADAAN yang harus disimpan dan diperiksa di
  setiap permintaan. Artinya keunggulan utama token,
  peladen yang tidak perlu mengingat, sebagian hilang.

  Jalan tengah yang lazim: token akses berumur pendek
  (beberapa menit), ditambah token penyegar berumur
  panjang yang disimpan dan bisa dicabut di peladen.

--- sesi vs token ---
                       sesi                     token
  Disimpan di          peladen                  pemegang token
  Keluar seketika      YA, hapus baris          tidak, tunggu habis
  Banyak peladen       perlu simpanan bersama   cukup rahasia sama
  Klien bisa baca isi  tidak                    YA (tak dienkripsi)
  Cocok untuk          aplikasi web biasa       API antarlayanan

  Untuk aplikasi web biasa dengan satu peladen, sesi
  hampir selalu pilihan yang lebih sederhana dan lebih
  aman. Token masuk akal ketika banyak layanan harus
  memeriksa identitas tanpa bertanya ke satu pusat.

--- atribut cookie yang wajib ---
  HttpOnly            JavaScript halaman tidak bisa membacanya
  Secure              cuma dikirim lewat HTTPS
  SameSite=Lax        tak ikut di sebagian besar akses lintas situs
  Max-Age / Expires   berakhir sendiri, tidak selamanya

  Contoh di PHP:
  setcookie('sesi', $id, ['httponly' => true,
      'secure' => true, 'samesite' => 'Lax',
      'expires' => time() + 3600, 'path' => '/']);

  HttpOnly yang paling sering terlupa, dan paling besar
  artinya: kalau ada satu celah XSS di aplikasi, cookie
  tanpa HttpOnly bisa dibaca skrip dan dibawa keluar.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Periksa sesi', waktu: 'O(1)', memori: 'satu pencarian di simpanan sesi per permintaan' },
      { operasi: 'Keluar dengan sesi', waktu: 'O(1)', memori: 'hapus satu catatan' },
      { operasi: 'Buat atau periksa token HMAC', waktu: 'O(m)', memori: 'm = panjang isi token; tanpa simpanan di peladen' },
      { operasi: 'Periksa token dengan daftar cabut', waktu: 'O(m) + O(1)', memori: 'simpanan daftar cabut dibaca setiap permintaan' },
      { operasi: 'Simpanan sesi untuk u pengguna aktif', waktu: '—', memori: 'O(u) di peladen' }
    ],
    intuisi: `Secara komputasi, kedua cara sama-sama murah. Satu HMAC-SHA256 atas beberapa puluh byte berlangsung dalam hitungan mikrodetik, dan satu pencarian sesi juga.

Perbedaannya bukan di waktu hitung, melainkan di **di mana keadaannya disimpan**. Sesi menyimpan O(u) catatan di peladen — kecil untuk proyek kuliah, dan untuk satu peladen cukup disimpan di berkas atau memori. Tantangannya muncul saat ada banyak peladen: semuanya harus membaca simpanan sesi yang sama, biasanya basis data atau Redis, dan setiap permintaan menempuh perjalanan ke sana.

Token menghapus perjalanan itu — sampai kamu butuh mencabut token, dan daftar cabut mengembalikannya. Karena itu pilihannya jarang soal kecepatan. Pilihannya soal arsitektur: berapa peladen yang harus mengenali pengguna, dan seberapa cepat akses harus bisa dihentikan.`
  },

  proyek: [
    {
      nama: 'Sistem klinik PHP OOP + PDO (CPMK01 Pemweb II)',
      isi: `Proyek PHP murni ini mengelola sesinya sendiri: \`session_start()\` di konstruktor \`Auth\`, mengisi \`user_id\`, \`username\`, dan \`role\` ke \`$_SESSION\` saat login, dan \`session_destroy()\` saat logout. Yang belum ada adalah penggantian nomor sesi setelah login (\`session_regenerate_id(true)\`), serta pengaturan cookie sesi seperti \`HttpOnly\`, \`Secure\`, dan \`SameSite\` lewat \`session_set_cookie_params()\` sebelum sesi dimulai.`
    },
    {
      nama: 'Kosku dan SIGAP dengan Laravel Breeze (CPMK02 & CPMK03)',
      isi: `Kedua proyek Laravel memakai Breeze, dan perbandingannya mendidik. Controller login bawaan Breeze memanggil \`$request->session()->regenerate()\` setelah autentikasi, dan logout memanggil \`invalidate()\` serta \`regenerateToken()\`. Laravel juga membandingkan token CSRF dengan \`hash_equals\`. Hal-hal yang harus ditulis manual di proyek PHP murni sudah tersedia di framework. Menulisnya sendiri sekali, seperti di CPMK01, membuat kita paham apa yang sebenarnya dikerjakan framework itu.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menaruh data rahasia di dalam token karena tokennya ditandatangani.',
      kenapa: 'Tanda tangan hanya membuktikan isi tidak diubah. Isi token cuma dikodekan base64, dan bisa dibaca siapa pun yang memegangnya tanpa rahasia apa pun.',
      benar: 'Isi token hanya dengan keterangan yang boleh dilihat pemegangnya, seperti id pengguna, peran, dan waktu kedaluwarsa.'
    },
    {
      salah: 'Membaca isi token lebih dulu, lalu memeriksa tanda tangan belakangan atau memakai algoritme yang tertulis di token.',
      kenapa: 'Sebelum tanda tangannya terbukti, isi token adalah data yang bisa ditulis siapa pun. Beberapa pustaka JWT generasi awal menerima token dengan algoritme none di kepalanya karena memercayai kepala itu.',
      benar: 'Tentukan algoritme di peladen, periksa tanda tangan lebih dulu, dan baru pakai isinya setelah cocok.'
    },
    {
      salah: 'Membuat tanda tangan dengan hash dari rahasia yang disatukan dengan pesan.',
      kenapa: 'Pada SHA-256, susunan seperti itu rentan terhadap serangan length extension yang memungkinkan penyerang membuat tanda tangan sah untuk pesan yang diperpanjang tanpa tahu rahasianya.',
      benar: 'Pakai hash_hmac, yang dirancang untuk tanda tangan dengan rahasia.'
    },
    {
      salah: 'Membandingkan tanda tangan dengan == atau ===.',
      kenapa: 'Perbandingan biasa berhenti di huruf pertama yang berbeda, sehingga waktunya membocorkan berapa huruf awal yang sudah benar. Dengan cukup banyak pengukuran, tanda tangan bisa ditebak huruf demi huruf.',
      benar: 'Pakai hash_equals, yang waktunya tidak bergantung pada letak perbedaan.'
    },
    {
      salah: 'Menganggap tombol keluar sudah membatalkan token.',
      kenapa: 'Keluar di aplikasi cuma menghapus salinan token di perangkat itu. Salinan lain, termasuk yang tercuri, tetap sah sampai kedaluwarsa karena peladen tidak mengingat token yang pernah dibuatnya.',
      benar: 'Pakai token akses berumur pendek, token penyegar yang disimpan dan bisa dicabut di peladen, atau daftar cabut bila akses harus berhenti seketika.'
    },
    {
      salah: 'Tidak mengganti id sesi setelah pengguna berhasil masuk.',
      kenapa: 'Penyerang yang berhasil menanamkan id sesi tertentu ke peramban korban sebelum korban masuk bisa ikut memakai sesi itu setelah korban masuk.',
      benar: 'Panggil session_regenerate_id(true) tepat setelah kata sandi terbukti benar, dan aktifkan session.use_strict_mode.'
    },
    {
      salah: 'Membiarkan cookie sesi tanpa HttpOnly, Secure, dan SameSite.',
      kenapa: 'Tanpa HttpOnly, satu celah XSS cukup untuk membaca cookie sesi dan membawanya keluar. Tanpa Secure, cookie bisa terkirim lewat HTTP biasa. Tanpa SameSite, cookie ikut di permintaan dari situs lain dan membuka jalan CSRF.',
      benar: 'Setel ketiganya lewat session_set_cookie_params sebelum session_start, lalu periksa hasilnya di alat pengembang peramban.'
    },
    {
      salah: 'Menulis rahasia penandatanganan langsung di kode yang ikut masuk repo.',
      kenapa: 'Siapa pun yang membaca repo bisa membuat token sah untuk pengguna mana pun dengan peran apa pun. Menghapusnya belakangan tidak cukup, karena rahasianya tetap ada di riwayat git.',
      benar: 'Simpan rahasia di variabel lingkungan atau berkas konfigurasi yang dikecualikan dari repo, dan ganti rahasianya bila pernah ter-commit.'
    }
  ],

  analogi: `Bayangkan dua cara masuk ke **gedung kampus** setelah satpam memeriksa kartu mahasiswamu sekali di pagi hari.

**Cara pertama: nomor loker.** Satpam mencatat di bukunya *"nomor 4172 — Andi, mahasiswa, masuk jam 07.15"*, lalu memberimu kartu kecil bertuliskan **4172** saja. Setiap kali kamu melewati pintu mana pun, satpam di pintu itu melihat nomormu dan mencocokkannya ke buku.

Kartunya sendiri tidak berarti apa-apa. Orang yang menemukannya tidak tahu siapa kamu. Dan kalau kamu pulang, satpam cukup mencoret baris 4172 — kartu itu langsung tidak berlaku, di pintu mana pun.

Masalahnya: kalau gedungnya punya dua puluh pintu dengan dua puluh satpam, mereka semua harus membaca **buku yang sama**.

**Cara kedua: surat jalan bercap.** Satpam menulis surat: *"Andi, mahasiswa, berlaku sampai 07.30"*, lalu membubuhkan **cap** yang cuma dimiliki kantor satpam. Satpam di pintu mana pun cukup memeriksa capnya — tidak perlu buku, tidak perlu bertanya ke pos pusat.

Siapa pun yang memegang surat itu bisa membaca isinya. Cap tidak menyembunyikan apa-apa; ia cuma membuktikan tulisannya asli.

Kalau kamu mencoret "mahasiswa" dan menulis "dosen", capnya tidak cocok lagi dengan tulisannya — dan kamu tidak punya cap kantor satpam untuk membuat yang baru. Kalau kamu mengubah "07.30" menjadi "23.00", hal yang sama terjadi.

**Tetapi surat jalan punya satu kelemahan.** Kamu pulang jam 07.20 dan membuang suratnya. Seseorang memungutnya dari tempat sampah. Sampai jam 07.30, surat itu **sah** — satpam di pintu tidak punya cara tahu bahwa kamu sudah pulang.

Kantor satpam bisa mengedarkan daftar "surat yang sudah dibatalkan" ke semua pintu. Tetapi sekarang setiap satpam harus memeriksa daftar itu setiap kali ada yang lewat — dan itu hampir sama dengan kembali ke buku bersama.

Jalan tengahnya: surat jalan yang berlaku cuma **lima belas menit**, dan kalau habis, kamu ke pos pusat untuk minta yang baru. Pos pusat punya buku, dan kalau namamu sudah dicoret di sana, kamu tidak mendapat surat baru. Kerugian terburuk dari surat yang terbuang cuma lima belas menit.`,

  latihan: [
    'Jelaskan kenapa HTTP membutuhkan sesi atau token, padahal kata sandi sudah diperiksa saat masuk.',
    'Buat halaman masuk dengan sesi PHP yang memakai session_set_cookie_params, session_regenerate_id(true), dan session_destroy saat keluar.',
    'Periksa cookie sesi aplikasimu di alat pengembang peramban, lalu buktikan bahwa document.cookie tidak menampilkannya.',
    'Buat token HMAC untuk seorang pengguna, lalu dekode bagian isinya tanpa rahasia dan tunjukkan bahwa isinya terbaca.',
    'Ubah peran di dalam token menjadi admin dengan tanda tangan lama, lalu tunjukkan bahwa pemeriksaan menolaknya.',
    'Ubah waktu kedaluwarsa di dalam token menjadi jauh di masa depan, lalu jelaskan kenapa pemeriksaan tetap menolaknya.',
    'Jelaskan kenapa tanda tangan harus dibandingkan dengan hash_equals, bukan ===.',
    'Tunjukkan bahwa token masih sah setelah pengguna keluar, lalu tambahkan daftar cabut dan jelaskan apa yang hilang dari keunggulan token.',
    'Rancang pasangan token akses dan token penyegar: umur masing-masing, di mana disimpan, dan apa yang terjadi saat pengguna keluar.',
    'Untuk proyek web kelompokmu, tentukan apakah sesi atau token yang lebih cocok, dan jelaskan alasannya dengan tabel perbandingan di topik ini.'
  ],
  kunci: [
    {
      petunjuk: 'HTTP memperlakukan setiap permintaan sebagai permintaan pertama. Apa yang harus dikirim di permintaan kedua?',
      jawab: `HTTP tidak mengingat apa pun. Setiap permintaan berdiri sendiri, dan peladen tidak tahu bahwa permintaan kedua datang dari orang yang baru saja masuk.

Tanpa sesi atau token, satu-satunya cara membuktikan diri adalah **mengirim kata sandi di setiap permintaan**. Itu buruk karena:

- Peramban harus menyimpan kata sandinya, dan setiap permintaan menjadi kesempatan untuk bocor.
- Bcrypt sengaja lambat. Menghitungnya di setiap permintaan membuat seluruh aplikasi lambat.
- Untuk mengeluarkan seseorang, kata sandinya harus diganti.

Sesi atau token adalah **bukti sementara**: kata sandi diperiksa sekali, lalu diganti dengan sesuatu yang acak atau bertanda tangan, punya batas waktu, dan bisa dicabut.`
    },
    {
      petunjuk: 'Urutannya: atur cookie, mulai sesi, periksa sandi, **ganti id sesi**, baru simpan siapa penggunanya.',
      bahasa: 'php',
      kode: `<?php
// sesi.php, dipanggil di awal setiap halaman
session_set_cookie_params([
    'lifetime' => 0,              // hilang saat peramban ditutup
    'path'     => '/',
    'secure'   => true,           // hanya lewat HTTPS
    'httponly' => true,           // tidak terbaca JavaScript
    'samesite' => 'Lax',
]);
session_start();

// masuk.php
require 'sesi.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $q = $db->prepare("SELECT id, password FROM users WHERE username = ?");
    $q->execute([$_POST['username'] ?? '']);
    $u = $q->fetch(PDO::FETCH_ASSOC);
    if ($u && password_verify($_POST['password'] ?? '', $u['password'])) {
        session_regenerate_id(true);             // id lama dibuang
        $_SESSION['id_pengguna'] = $u['id'];
        header('Location: beranda.php');
        exit;
    }
    $galat = 'Username atau kata sandi salah.';
}

// keluar.php
require 'sesi.php';
$_SESSION = [];
setcookie(session_name(), '', ['expires' => 1, 'path' => '/',
    'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
session_destroy();
header('Location: masuk.php');
exit;`,
      belumDijalankan: true,
      catatan: `- **\`session_regenerate_id(true)\`** mencegah *session fixation*: penyerang menanam id sesi yang ia ketahui di peramban korban, lalu menunggu korban masuk. Dengan id baru, id yang ia ketahui tidak berlaku lagi.
- **\`session_destroy()\` saja tidak cukup.** Ia menghapus data di peladen, tetapi \`$_SESSION\` di halaman itu masih terisi dan cookie-nya masih ada di peramban.
- Di \`http://localhost\`, sebagian peramban tidak mengirim cookie \`secure\`. Kalau tidak bisa masuk saat mencoba, itu penyebab pertama yang perlu diperiksa.
- Halaman keluar sebaiknya memakai POST dengan token CSRF, supaya situs lain tidak bisa mengeluarkan penggunamu.`
    },
    {
      petunjuk: 'F12, tab Application (Chrome) atau Storage (Firefox), lalu Cookies.',
      jawab: `1. Buka aplikasimu dan masuk.
2. Tekan F12, buka **Application → Cookies**, lalu pilih alamat aplikasimu. Cari \`PHPSESSID\` atau \`laravel_session\`.
3. Periksa kolom **HttpOnly**, **Secure**, dan **SameSite**. HttpOnly harus bertanda centang.
4. Pindah ke tab **Console**, lalu ketik \`document.cookie\`.

**Yang seharusnya terlihat:** cookie sesinya **tidak ada** di hasil nomor 4, padahal jelas terlihat di nomor 2. Cookie lain tanpa HttpOnly, misalnya \`XSRF-TOKEN\` milik Laravel, tetap muncul.

**Kalau cookie sesinya muncul**, HttpOnly belum aktif. Di PHP biasa, itulah keadaan bawaannya. Perbaiki dengan \`session_set_cookie_params\` seperti nomor 2, lalu hapus cookie lamanya dan masuk lagi.

Cookie-nya tetap ikut di setiap permintaan. Buka tab **Network**, pilih satu permintaan, dan lihat header \`Cookie\`. Yang dilarang hanya pembacaan oleh JavaScript.`
    },
    {
      petunjuk: 'Potong tokennya di titik, ambil bagian pertama, lalu balik base64url-nya.',
      bahasa: 'php',
      kode: `<?php
function b64u(string $s): string { return rtrim(strtr(base64_encode($s), '+/', '-_'), '='); }

function buatToken(array $isi, string $rahasia): string {
    $bagian = b64u(json_encode($isi));
    return $bagian . '.' . b64u(hash_hmac('sha256', $bagian, $rahasia, true));
}
$token = buatToken(['pengguna' => 'sari', 'peran' => 'kasir', 'kedaluwarsa' => 1900], 'rahasia-contoh');
echo "token:\\n  ", substr($token, 0, 50), "...\\n";

// di komputer orang lain, tanpa tahu rahasianya:
[$bagian] = explode('.', $token);
echo "isi yang terbaca:\\n  ", base64_decode(strtr($bagian, '-_', '+/')), "\\n";`,
      keluaran: `token:
  eyJwZW5nZ3VuYSI6InNhcmkiLCJwZXJhbiI6Imthc2lyIiwia2...
isi yang terbaca:
  {"pengguna":"sari","peran":"kasir","kedaluwarsa":1900}`,
      catatan: `Tidak ada rahasia yang dipakai di bagian kedua. Base64 hanya cara menulis, bukan cara menyembunyikan.

**Yang tidak boleh ada di dalam token:** kata sandi, nomor kartu, NIK, dan keterangan kesehatan. Yang wajar: id pengguna, peran, dan waktu kedaluwarsa.`
    },
    {
      petunjuk: 'Buat isi baru dengan peran admin, lalu tempelkan tanda tangan yang lama.',
      bahasa: 'php',
      kode: `<?php
function b64u(string $s): string { return rtrim(strtr(base64_encode($s), '+/', '-_'), '='); }
function tanda(string $bagian, string $rahasia): string { return b64u(hash_hmac('sha256', $bagian, $rahasia, true)); }
function periksa(string $token, string $rahasia): string {
    [$bagian, $t] = array_pad(explode('.', $token), 2, '');
    if (!hash_equals(tanda($bagian, $rahasia), $t)) return 'DITOLAK: tanda tangan tidak cocok';
    return 'sah, peran = ' . json_decode(base64_decode(strtr($bagian, '-_', '+/')), true)['peran'];
}
$rahasia = 'rahasia-contoh';
$bagian = b64u(json_encode(['pengguna' => 'sari', 'peran' => 'kasir']));
$asli = $bagian . '.' . tanda($bagian, $rahasia);
echo "asli                 : ", periksa($asli, $rahasia), "\\n";

$palsu = b64u(json_encode(['pengguna' => 'sari', 'peran' => 'admin']));
echo "tanda tangan lama    : ", periksa($palsu . '.' . explode('.', $asli)[1], $rahasia), "\\n";
echo "rahasia tebakan      : ", periksa($palsu . '.' . tanda($palsu, 'rahasia'), $rahasia), "\\n";
echo "tanpa tanda tangan   : ", periksa($palsu, $rahasia), "\\n";
echo "kalau rahasianya bocor: ", periksa($palsu . '.' . tanda($palsu, $rahasia), $rahasia), "\\n";`,
      keluaran: `asli                 : sah, peran = kasir
tanda tangan lama    : DITOLAK: tanda tangan tidak cocok
rahasia tebakan      : DITOLAK: tanda tangan tidak cocok
tanpa tanda tangan   : DITOLAK: tanda tangan tidak cocok
kalau rahasianya bocor: sah, peran = admin`,
      catatan: `Peladen menghitung ulang tanda tangan dari isi yang diterimanya. Isi yang berbeda menghasilkan tanda tangan yang berbeda, jadi yang lama tidak cocok lagi.

Baris terakhir adalah peringatannya. Siapa pun yang tahu rahasianya bisa membuat token admin yang sah. Karena itu rahasia disimpan di luar kode, dan segera diganti kalau pernah masuk ke repo.`
    },
    {
      petunjuk: 'Bagian mana dari token yang ikut dihitung dalam tanda tangan?',
      jawab: `Waktu kedaluwarsa ada **di dalam isi** token, dan tanda tangan dihitung dari seluruh isinya. Mengubah satu angka saja membuat tanda tangannya tidak cocok.

Hasil pemeriksaannya sama dengan nomor 5: **ditolak karena tanda tangan tidak cocok**, sebelum waktunya sempat diperiksa.

**Urutan pemeriksaannya penting:**

1. Periksa tanda tangan.
2. Baru baca isinya dan periksa waktunya.

Kalau dibalik, peladen membuat keputusan dari isi yang belum terbukti asli.

Kesalahan yang sering terjadi: menaruh waktu kedaluwarsa **di luar** bagian yang ditandatangani, misalnya sebagai cookie terpisah. Itu bisa diubah siapa saja.`
    },
    {
      petunjuk: `Kapan \`===\` berhenti membandingkan? Apa yang bisa dipelajari dari lamanya?`,
      jawab: `\`===\` boleh berhenti begitu menemukan huruf pertama yang berbeda. Tanda tangan yang awalnya benar butuh waktu **sedikit lebih lama** untuk ditolak daripada yang salah sejak huruf pertama.

Penyerang yang bisa mengukur waktunya dengan teliti menebak satu huruf demi satu huruf: coba semua kemungkinan huruf pertama, ambil yang paling lama, lalu lanjut ke huruf kedua. Ini disebut *timing attack*.

Jumlah tebakannya turun sangat jauh. Untuk 43 huruf dengan 64 kemungkinan, menebak sekaligus butuh 64^43 percobaan. Menebak huruf demi huruf hanya sekitar 43 × 64 = 2.752 langkah, masing-masing dengan banyak pengukuran.

\`hash_equals()\` selalu memeriksa semua huruf, sehingga lamanya tidak bergantung pada berapa huruf yang cocok.

Lewat internet, selisih sekecil itu sangat sulit diukur. Tetapi karena perbaikannya hanya mengganti satu fungsi, tidak ada alasan untuk membiarkannya.`
    },
    {
      petunjuk: 'Kirim token yang sama dua kali: sebelum dan sesudah hash-nya masuk ke daftar cabut.',
      bahasa: 'php',
      kode: `<?php
function b64u(string $s): string { return rtrim(strtr(base64_encode($s), '+/', '-_'), '='); }
$rahasia = 'rahasia-contoh';
$bagian = b64u(json_encode(['pengguna' => 'sari', 'kedaluwarsa' => 1900]));
$token = $bagian . '.' . b64u(hash_hmac('sha256', $bagian, $rahasia, true));

function periksa(string $token, string $rahasia, int $sekarang, array $cabut): string {
    [$bagian, $t] = explode('.', $token);
    if (!hash_equals(b64u(hash_hmac('sha256', $bagian, $rahasia, true)), $t)) return 'tanda tangan salah';
    $isi = json_decode(base64_decode(strtr($bagian, '-_', '+/')), true);
    if ($isi['kedaluwarsa'] < $sekarang) return 'kedaluwarsa';
    if (isset($cabut[hash('sha256', $token)])) return 'sudah dicabut';
    return 'sah';
}
$cabut = [];
echo "sebelum keluar                 : ", periksa($token, $rahasia, 1000, $cabut), "\\n";
echo "sesudah keluar, tanpa daftar   : ", periksa($token, $rahasia, 1300, $cabut), "\\n";
$cabut[hash('sha256', $token)] = 1900;                 // simpan sampai kapan
echo "sesudah keluar, dengan daftar  : ", periksa($token, $rahasia, 1300, $cabut), "\\n";
$cabut = array_filter($cabut, fn($sampai) => $sampai >= 2000);
echo "pukul 2000, daftar dibersihkan : ", count($cabut), " isi, token ", periksa($token, $rahasia, 2000, $cabut), "\\n";`,
      keluaran: `sebelum keluar                 : sah
sesudah keluar, tanpa daftar   : sah
sesudah keluar, dengan daftar  : sudah dicabut
pukul 2000, daftar dibersihkan : 0 isi, token kedaluwarsa`,
      catatan: `**Yang hilang:** peladen tidak lagi bisa memeriksa token hanya dengan rahasianya. Daftar cabut harus dibaca di **setiap** permintaan, dan kalau ada beberapa peladen, daftarnya harus dipakai bersama. Itu persis pekerjaan yang tadinya ingin dihindari dengan memakai token.

**Yang masih tersisa:** daftarnya jauh lebih kecil daripada daftar sesi. Isinya hanya token yang dicabut sebelum waktunya, dan boleh dihapus setelah tokennya kedaluwarsa.

Yang disimpan adalah **hash** tokennya, bukan tokennya. Kalau daftar itu bocor, tidak ada token yang bisa dipakai orang.`
    },
    {
      petunjuk: 'Yang sering dikirim harus berumur pendek. Yang berumur panjang harus jarang dikirim dan bisa dicabut.',
      jawab: `| | Token akses | Token penyegar |
|---|---|---|
| Umur | 10 menit | 14 hari |
| Dikirim ke | setiap permintaan | hanya \`POST /segarkan\` |
| Bentuk | bertanda tangan, tidak dicatat | nilai acak, hash-nya dicatat di basis data |
| Disimpan di aplikasi web | memori JavaScript | cookie \`HttpOnly; Secure; SameSite=Strict; Path=/segarkan\` |
| Disimpan di ponsel | memori | Keystore atau Keychain |

**Alurnya:**

1. Masuk berhasil: peladen memberikan keduanya.
2. Token akses habis: aplikasi mengirim token penyegar dan mendapat token akses baru.
3. Token penyegar **diganti setiap kali dipakai**. Kalau yang lama dipakai lagi, berarti ada salinannya di tangan orang lain, dan semua token penggunanya dicabut.

**Saat pengguna keluar:** hash token penyegar dihapus dari basis data dan cookie-nya dihapus. Token akses yang masih beredar tetap berlaku, tetapi paling lama 10 menit.

Untuk tindakan yang berbahaya, seperti mengganti kata sandi, mintalah kata sandinya sekali lagi. Jangan mengandalkan token akses saja.`
    },
    {
      petunjuk: 'Berapa peladennya? Siapa pemanggilnya: peramban, atau aplikasi lain?',
      jawab: `Untuk proyek web kelompok yang dibuka lewat peramban dan berjalan di satu peladen, **sesi lebih cocok**.

| Pertanyaan | Jawaban umum proyek kuliah | Artinya |
|---|---|---|
| Berapa peladen? | satu | tidak perlu simpanan sesi bersama |
| Siapa pemanggilnya? | peramban | cookie sudah ditangani otomatis |
| Perlu keluar seketika? | ya | sesi cukup dihapus |
| Perlu mencabut hak pengguna saat itu juga? | ya, misalnya akun dinonaktifkan | sesi membaca data terbaru |

Alasan yang paling jujur: sesi sudah tersedia di PHP dan Laravel, sudah teruji, dan lebih sedikit yang bisa salah.

**Token menjadi pilihan** kalau proyeknya punya aplikasi ponsel yang memanggil API yang sama. Di Laravel, pakai **Sanctum**: halaman webnya tetap memakai sesi, dan aplikasi ponselnya memakai token yang dicatat di basis data sehingga bisa dicabut.

Jangan memilih JWT hanya karena sering disebut di tutorial. Kelebihannya baru terasa saat ada banyak layanan yang harus memeriksa identitas sendiri-sendiri.`
    }
  ]
});


/* ------------------------------------------------------------
   TAMBAHAN dari berkas kuliah sendiri (dua topik di bawah).

   Sumbernya modul Laravel 13 di "Pemweb II/Materi Laravel" dan
   laporan proyek akhir KopiKita, yang dibangun dengan Laravel
   dan Filament. Keduanya terlewat saat berkas ini pertama kali
   disusun, sehingga Pemrograman Web II sempat hanya membahas
   PHP murni dengan PDO.

   Kode Laravel di sini BENAR-BENAR DIJALANKAN memakai pustaka
   Laravel 13.14 yang terpasang di komputer ini (komponen
   Routing, Database, Validation, dan View dipakai langsung,
   tanpa aplikasi penuh) dengan SQLite di memori. Setiap
   keluaran dan pesan galat di prosa diambil dari hasilnya.

   Dua ketidakcocokan di contoh modul -- resource bernama
   'produk' dengan variabel $product dan nama rute products.*,
   serta $request->validated() pada Request biasa -- ditunjukkan
   akibatnya lewat program, lalu diberi bentuk yang benar.
   ------------------------------------------------------------ */
TOPICS.push({
  id: 'pemweb2-laravel-rute',
  judul: 'Laravel: Rute, Controller & Blade',
  kategori: 'pemweb2',
  tag: ['Laravel', 'routing', 'Route::resource', 'controller', 'route model binding', 'Blade', 'CSRF', 'method spoofing'],
  ringkas: 'Satu baris rute membuat tujuh alamat, satu nama variabel yang meleset membuat form edit kosong tanpa pesan galat, dan dua pasang kurung kurawal menentukan apakah halamanmu aman dari XSS.',

  fungsi: `**Memahami apa yang sebenarnya dikerjakan Laravel antara URL yang diketik pengguna dan HTML yang sampai ke peramban — supaya kode yang "tinggal ikut modul" tidak lagi terasa seperti sihir, dan galatnya bisa dilacak.**

Pola MVC dan routing sudah dikenal dari CodeIgniter 4 di Pemrograman Web I. Laravel memakai pola yang sama, tetapi mengotomatiskan jauh lebih banyak: satu baris membuat tujuh rute, parameter URL langsung berubah menjadi objek dari basis data, dan templat dikompilasi menjadi PHP. Otomatisasi itu menghemat waktu — sampai ada yang meleset dan kamu tidak tahu bagian mana yang bekerja.

Terpakai di:

- **Proyek CRUD** — pola daftar, tambah, ubah, hapus yang ada di hampir setiap tugas dan proyek akhir
- **Form ubah dan hapus** — yang harus mengirim PUT dan DELETE padahal HTML cuma kenal GET dan POST
- **Tampilan yang aman** — keluaran Blade yang meloloskan atau menahan HTML dari pengguna
- **Membaca galat** — 404, 405, dan 419 masing-masing menunjuk ke bagian yang berbeda

Yang paling sering menjebak: **route model binding bergantung pada nama.** Kalau nama parameter rute dan nama variabel di controller tidak sama, Laravel tidak mengeluh — ia memberi objek kosong, dan form edit tampil tanpa isi.`,

  feynman: {
    inti: `Laravel bekerja seperti resepsionis kantor. Tamu datang ke sebuah **alamat** (rute). Resepsionis melihat daftar dan mengantar tamu ke **petugas** yang tepat (controller). Petugas mengambil berkas dari arsip (model), lalu menyerahkannya ke bagian **tata letak** (Blade view) yang menyusun halaman untuk tamu.

Sebelum sampai ke petugas, tamu bisa melewati **pos pemeriksaan** (middleware): sudah login? Perannya cocok?

Blade punya **komponen**, potongan tampilan yang bisa dipakai ulang seperti \`<x-layout>\`, supaya kepala dan kaki halaman ditulis sekali saja.`,
    istilah: [
      { awam: 'alamat yang didatangi', teknis: 'route (routes/web.php)' },
      { awam: 'petugas yang mengurus', teknis: 'controller' },
      { awam: 'bagian tata letak', teknis: 'Blade view' },
      { awam: 'pos pemeriksaan', teknis: 'middleware' },
      { awam: 'potongan tampilan yang dipakai ulang', teknis: 'Blade component (x-layout)' },
      { awam: 'alamat dari judul, bukan nomor', teknis: 'slug + route model binding' }
    ],
    uji: [
      'Kenapa logika ambil data sebaiknya di controller, bukan di Blade?',
      'Apa keuntungan URL berbasis slug dibanding ID?',
      'Kapan sebuah pemeriksaan lebih tepat ditaruh di middleware daripada di controller?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat rute resource, membaca daftar rutenya, menjelaskan kenapa form ubah butuh @method, memastikan route model binding bekerja, dan memilih antara {{ }} dan {!! !!} dengan alasan yang benar.',
    alat: ['Laragon dengan PHP 8.2 ke atas dan Composer', 'Proyek Laravel 13', 'Peramban dengan DevTools'],
    langkah: [
      { judul: 'Buat model, migration, dan controller sekaligus',
        isi: `Jalankan \`php artisan make:model Product -mcr\`. Opsi \`-m\` membuat migration, \`-c\` controller, dan \`-r\` menjadikannya resource controller dengan tujuh method kosong.` },
      { judul: 'Daftarkan rute resource',
        isi: `Tulis \`Route::resource('products', ProductController::class);\` di \`routes/web.php\`, lalu jalankan \`php artisan route:list\`. Perhatikan nama tiap rute dan nama parameter di dalam kurung kurawal.` },
      { judul: 'Cocokkan nama parameter dengan controller',
        isi: `Resource \`products\` menghasilkan parameter \`{product}\`. Method \`edit(Product $product)\` harus memakai nama variabel yang sama persis. Coba ganti resource menjadi \`produk\` dan lihat apa yang terjadi pada form edit.` },
      { judul: 'Buat form ubah dengan @csrf dan @method',
        isi: `Form HTML hanya bisa mengirim GET dan POST. Tambahkan \`@csrf\` dan \`@method('PUT')\` di dalam form, lalu periksa di tab Elements DevTools: keduanya menjadi input tersembunyi.` },
      { judul: 'Uji apa yang terjadi kalau salah satunya dilupakan',
        isi: `Hapus \`@method('PUT')\` dan kirim form: 405. Kembalikan, lalu hapus \`@csrf\`: 419 Page Expired. Dua angka itu menunjuk dua penyebab yang berbeda.` },
      { judul: 'Bandingkan dua cara menampilkan teks',
        isi: `Simpan nama produk \`<b>Promo</b> Kopi\`, lalu tampilkan sekali dengan \`{{ }}\` dan sekali dengan \`{!! !!}\`. Lihat kode sumber halaman untuk melihat bedanya.` }
    ],
    cek: [
      'Kamu bisa menyebut tujuh rute resource beserta method, URI, dan namanya tanpa melihat catatan',
      'Form edit menampilkan data produk yang benar, dan URL dengan id yang tidak ada menghasilkan 404',
      'Kamu bisa menjelaskan kenapa form hapus memakai method POST padahal rutenya DELETE',
      'Setiap \`{!! !!}\` di proyekmu hanya menampilkan HTML yang kamu tulis sendiri, bukan masukan pengguna'
    ]
  },

  judulLogicSyntax: 'Bedah Kode — nama yang harus cocok, dan dua pasang kurung kurawal yang berbeda nasib',

  konsep: `**Perjalanan satu permintaan**

Setiap permintaan ke aplikasi Laravel melewati jalur yang sama:

1. \`public/index.php\` — satu-satunya berkas PHP yang bisa dibuka langsung dari luar
2. kernel HTTP — menyiapkan permintaan, termasuk membaca kolom \`_method\`
3. middleware grup \`web\` — cookie, sesi, pesan galat dari sesi, pemeriksaan CSRF, dan route model binding
4. router — mencari rute yang cocok dengan method dan URL
5. controller — mengambil data lewat model, memilih view
6. view Blade — menghasilkan HTML yang dikirim balik

Galat yang kamu lihat menunjukkan di tahap mana permintaan berhenti: 405 dan 404 dari router atau binding, 419 dari middleware CSRF.

**Satu baris, tujuh rute**

Semua keluaran di topik ini berasal dari program di bawah, yang dijalankan dengan pustaka Laravel 13.14 sungguhan. \`Route::resource('products', ...)\` menghasilkan:

| Method | URI | Nama rute |
|---|---|---|
| GET | /products | products.index |
| GET | /products/create | products.create |
| POST | /products | products.store |
| GET | /products/{product} | products.show |
| GET | /products/{product}/edit | products.edit |
| PUT/PATCH | /products/{product} | products.update |
| DELETE | /products/{product} | products.destroy |

Bagian terakhir nama rute sekaligus nama method di controller: \`products.edit\` memanggil \`edit()\`. Dua hal lain ditentukan otomatis dari kata \`products\`:

- **nama rute** — \`products.index\`, \`products.edit\`, dan seterusnya. Inilah yang dipakai \`route('products.index')\`.
- **nama parameter** — bentuk tunggal kata itu, \`{product}\`. Laravel membuat bentuk tunggal dengan aturan bahasa Inggris, jadi \`produk\` tetap \`produk\`.

**Method spoofing**

Form HTML hanya bisa mengirim GET dan POST. Untuk memanggil rute PUT atau DELETE, form mengirim POST beserta kolom tersembunyi \`_method\`:

| Permintaan | Hasil |
|---|---|
| POST + _method=PUT, override mati | 405 MethodNotAllowed |
| POST + _method=PUT, override hidup | update dipanggil |
| POST + _method=DELETE, override hidup | destroy dipanggil |

Kernel HTTP Laravel selalu menghidupkan override itu. Program di bawah memakai router tanpa kernel, sehingga harus menghidupkannya sendiri — dan baris pertama tabel menunjukkan apa yang terjadi tanpa itu. Hasil yang sama muncul di aplikasi sungguhan kalau form lupa \`@method('PUT')\`: yang sampai ke router adalah POST, dan tidak ada rute POST untuk \`/products/1\`.

**Route model binding**

Controller cukup meminta \`Product $product\`, dan Laravel mengambil baris dengan id dari URL:

| URL | Hasil |
|---|---|
| /products/1/edit | produk #1 Kopi Arabika Gayo |
| /products/99/edit | ModelNotFoundException, menjadi 404 |
| /produk/1/edit | objek Product **kosong** |

Baris ketiga adalah jebakannya. Laravel mencocokkan **nama variabel** di controller dengan **nama parameter** di rute. Resource \`produk\` punya parameter \`{produk}\`, sedangkan controller meminta \`$product\` — tidak cocok. Laravel tidak mengeluh; ia membuat \`new Product\` yang kosong. Form edit tampil tanpa isi, dan tombol simpan tidak mengubah apa pun.

Modul kuliah memakai \`Route::resource('produk', ...)\` sebagai contoh di bab routing, sedangkan controllernya di bab CRUD memakai \`$product\` dan \`route('products.index')\`. Kalau keduanya digabung apa adanya, binding menghasilkan objek kosong seperti di atas, dan \`route('products.index')\` gagal dengan pesan Route [products.index] not defined. Proyek akhir di modul memakai \`Route::resource('products', ...)\` — pakai itu.

**Blade: templat yang dikompilasi**

Blade tidak ditafsirkan setiap kali halaman dibuka. Templat dikompilasi sekali menjadi PHP biasa, disimpan di \`storage/framework/views\`, dan baru dikompilasi ulang kalau templatnya berubah:

| Blade | PHP hasil kompilasi |
|---|---|
| {{ $nama }} | echo e($nama) |
| {!! $nama !!} | echo $nama |
| @csrf | echo csrf_field() |
| @method('PUT') | echo method_field('PUT') |

Fungsi \`e()\` memanggil \`htmlspecialchars\`. Dengan nama produk \`<b>Promo</b> Kopi\`:

- \`{{ $nama }}\` menghasilkan \`&lt;b&gt;Promo&lt;/b&gt; Kopi\` — tampil sebagai teks apa adanya
- \`{!! $nama !!}\` menghasilkan \`<b>Promo</b> Kopi\` — peramban menjalankannya sebagai HTML

Untuk tag tebal, akibatnya cuma huruf tebal. Untuk tag lain, akibatnya XSS — celah yang dibahas di topik Keamanan Aplikasi Web.

**CSRF: 419**

\`@csrf\` menulis input tersembunyi \`_token\` berisi token dari sesi. Middleware grup \`web\` — di Laravel 13.14 kelasnya bernama PreventRequestForgery — memeriksa token itu di setiap POST, PUT, PATCH, dan DELETE. Kalau hilang atau tidak cocok, jawabannya 419 Page Expired. Program di bawah tidak menjalankan \`@csrf\` karena ia butuh sesi; yang ditampilkan hanya hasil kompilasinya.`,

  logicSyntax: [
    {
      bahasa: 'php',
      kode: String.raw`// routes/web.php
Route::resource('products', ProductController::class);
//              ^^^^^^^^ parameter: {product}

// app/Http/Controllers/ProductController.php
public function edit(Product $product)     // nama variabel = nama parameter
{
    return view('products.edit', compact('product'));
}

// Kalau resource-nya memang harus bernama 'produk':
Route::resource('produk', ProductController::class)
    ->parameters(['produk' => 'product']);`,
      penjelasan: `Tiga bagian kode yang harus sepakat soal satu kata — dan apa yang terjadi kalau tidak.

**Dari mana \`{product}\` berasal.**

Resource registrar mengambil nama resource, \`products\`, lalu membuat bentuk tunggalnya untuk parameter URL. Untuk kata bahasa Inggris hasilnya wajar: \`products\` menjadi \`product\`, \`categories\` menjadi \`category\`. Untuk kata bahasa Indonesia, pembuat bentuk tunggal tidak mengenalinya, jadi \`produk\` tetap \`produk\`.

**Bagaimana binding mencarinya.**

Saat rute cocok, middleware \`SubstituteBindings\` melihat setiap parameter method controller yang bertipe model Eloquent. Untuk tiap parameter, ia mencari parameter rute dengan **nama yang sama** dengan nama variabelnya, atau bentuk snake_case-nya. Kalau ketemu, ia menjalankan kueri \`where id = ...\` dan melempar ModelNotFoundException bila baris tidak ada — yang di aplikasi penuh diubah menjadi 404.

Kalau tidak ketemu, binding dilewati sama sekali. Parameter \`Product $product\` lalu diisi oleh service container seperti dependensi biasa: container membuat \`new Product\`. Tidak ada galat, tidak ada peringatan — hanya objek yang properti \`exists\`-nya false.

**Kenapa kesalahan ini sulit dilacak.**

Halaman edit tetap terbuka dengan status 200. Kolom-kolom form kosong, dan kalau pengguna mengisinya lalu menyimpan, \`$product->update()\` tidak mengubah baris mana pun karena model kosong itu tidak mewakili baris apa pun di tabel. Satu-satunya petunjuk adalah form yang kosong — dan itu mudah dikira masalah di Blade.

**Dua cara memperbaikinya.**

- Samakan kata-katanya: resource \`products\` dan variabel \`$product\`, seperti di proyek akhir modul.
- Atau pertahankan URL berbahasa Indonesia, tetapi beri tahu registrar nama parameternya dengan \`->parameters(['produk' => 'product'])\`. URL tetap \`/produk/1/edit\`, parameternya menjadi \`{product}\`, dan binding bekerja.

Nama rute ikut nama resource: resource \`produk\` menghasilkan \`produk.index\`, bukan \`products.index\`. Setiap \`route(...)\` dan \`redirect()->route(...)\` di controller dan Blade harus memakai nama yang sama.`
    },
    {
      bahasa: 'php',
      kode: String.raw`{{-- resources/views/products/edit.blade.php --}}
<form action="{{ route('products.update', $product->id) }}" method="POST">
    @csrf
    @method('PUT')
    <input name="name" value="{{ old('name', $product->name) }}">
    @error('name')
        <div class="invalid-feedback">{{ $message }}</div>
    @enderror
    <button type="submit">Simpan</button>
</form>`,
      penjelasan: `Form edit dari modul, dibaca baris demi baris dari sudut permintaan yang akhirnya dikirim peramban.

**\`method="POST"\` padahal rutenya PUT.**

HTML hanya mengenal GET dan POST untuk form. Peramban akan selalu mengirim POST ke \`/products/1\`. Tanpa bantuan, router mencari rute POST untuk URI itu, tidak menemukannya, dan menjawab 405.

**\`@method('PUT')\` menulis input tersembunyi.**

Hasil kompilasinya \`method_field('PUT')\`, yang menulis \`<input type="hidden" name="_method" value="PUT">\`. Kernel HTTP membaca kolom itu dan memperlakukan permintaan sebagai PUT sebelum router mencari rute. Karena itu urutannya penting: override terjadi di kernel, sebelum routing, sehingga rute \`products.update\` bisa ditemukan.

**\`@csrf\` menulis token sesi.**

Hasilnya input tersembunyi \`_token\`. Token itu hanya diketahui halaman yang dibuat oleh aplikasimu sendiri untuk sesi pengguna itu. Situs lain yang mencoba mengirim form ke alamatmu tidak bisa membacanya, sehingga permintaannya ditolak dengan 419.

**\`old('name', $product->name)\`.**

Kalau validasi gagal, Laravel mengalihkan kembali ke form dan menyimpan masukan pengguna di sesi untuk satu permintaan. \`old('name')\` mengambil masukan itu; argumen kedua adalah nilai cadangan dari basis data untuk pertama kali form dibuka. Tanpa argumen kedua, form edit pertama kali tampil kosong.

**\`{{ }}\` di semua tempat.**

Nilai dari basis data dan dari pengguna ditampilkan lewat \`{{ }}\`, yang di-escape oleh \`e()\`. Itu juga berlaku di dalam atribut \`value="..."\`: tanda kutip ganda di nama produk menjadi \`&quot;\`, sehingga tidak bisa menutup atribut lebih awal dan menyisipkan atribut lain.`
    }
  ],

  kode: { php: String.raw`<?php
// ============================================
// Laravel: rute resource, method spoofing, route model binding, Blade
// ============================================
// Memakai pustaka Laravel 13 (laravel/framework) tanpa aplikasi
// penuh. Simpan di akar proyek Laravel mana pun, lalu jalankan
// "php nama-berkas.php". Basis datanya SQLite di memori, jadi basis
// data proyekmu tidak tersentuh.
require __DIR__ . '/vendor/autoload.php';

use Illuminate\Container\Container;
use Illuminate\Contracts\Routing\Registrar;
use Illuminate\Database\Capsule\Manager as Capsule;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Events\Dispatcher;
use Illuminate\Filesystem\Filesystem;
use Illuminate\Http\Request;
use Illuminate\Routing\Middleware\SubstituteBindings;
use Illuminate\Routing\Router;
use Illuminate\View\Compilers\BladeCompiler;
use Illuminate\View\Engines\EngineResolver;
use Illuminate\View\Factory;
use Illuminate\View\FileViewFinder;

$app = new Container;
Container::setInstance($app);
$events = new Dispatcher($app);

$db = new Capsule($app);
$db->addConnection(['driver' => 'sqlite', 'database' => ':memory:']);
$db->setEventDispatcher($events);
$db->setAsGlobal();
$db->bootEloquent();
$db->schema()->create('products', function ($t) {
    $t->id();
    $t->string('name');
});

class Product extends Model
{
    protected $fillable = ['name'];
    public $timestamps = false;
}
Product::create(['name' => 'Kopi Arabika Gayo']);          // id = 1

class ProductController
{
    public function index()   { return 'index: daftar produk'; }
    public function create()  { return 'create: form tambah'; }
    public function store()   { return 'store: simpan baru'; }
    public function show(Product $product)    { return self::isi('show', $product); }
    public function edit(Product $product)    { return self::isi('edit', $product); }
    public function update(Product $product)  { return self::isi('update', $product); }
    public function destroy(Product $product) { return self::isi('destroy', $product); }

    private static function isi($aksi, Product $p)
    {
        return $aksi . ': ' . ($p->exists
            ? 'produk #' . $p->id . ' ' . $p->name
            : 'Product KOSONG (exists=false)');
    }
}

$router = new Router($events, $app);
$app->instance(Registrar::class, $router);
$router->middleware(SubstituteBindings::class)->group(function ($r) {
    $r->resource('products', ProductController::class);
    $r->resource('produk', ProductController::class);   // sengaja beda nama
});

// --------------------------------------------
// 1. Satu baris resource = tujuh rute
// --------------------------------------------
echo "--- Route::resource('products', ...) ---\n";
foreach ($router->getRoutes() as $rute) {
    if (!str_starts_with($rute->uri(), 'products')) {
        continue;
    }
    $metode = implode('|', array_diff($rute->methods(), ['HEAD']));
    echo '  ' . str_pad($metode, 10) . str_pad('/' . $rute->uri(), 25)
        . $rute->getName() . "\n";
}

echo "\n--- nama parameter mengikuti nama resource ---\n";
foreach (['products.edit', 'produk.edit'] as $nama) {
    echo '  ' . str_pad($nama, 15) . '/'
        . $router->getRoutes()->getByName($nama)->uri() . "\n";
}

function kirim(Router $router, string $metode, string $uri, array $data = []): string
{
    try {
        $jawab = $router->dispatch(Request::create($uri, $metode, $data));
        return $jawab->getStatusCode() . ' ' . $jawab->getContent();
    } catch (Throwable $e) {
        return class_basename($e);
    }
}

// --------------------------------------------
// 2. Method spoofing: form HTML hanya kenal GET dan POST
// --------------------------------------------
echo "\n--- POST /products/1 dengan _method=PUT ---\n";
echo '  tanpa override : ' . kirim($router, 'POST', '/products/1', ['_method' => 'PUT']) . "\n";
Request::enableHttpMethodParameterOverride();      // kernel HTTP Laravel melakukannya
echo '  dengan override: ' . kirim($router, 'POST', '/products/1', ['_method' => 'PUT']) . "\n";
echo '  _method=DELETE : ' . kirim($router, 'POST', '/products/1', ['_method' => 'DELETE']) . "\n";

// --------------------------------------------
// 3. Route model binding: {product} diisi dari basis data
// --------------------------------------------
echo "\n--- route model binding ---\n";
foreach (['/products/1/edit', '/products/99/edit', '/produk/1/edit'] as $uri) {
    echo '  GET ' . str_pad($uri, 18) . '-> ' . kirim($router, 'GET', $uri) . "\n";
}

// --------------------------------------------
// 4. Blade: templat dikompilasi menjadi PHP biasa
// --------------------------------------------
$blade = new BladeCompiler(new Filesystem, sys_get_temp_dir());
echo "\n--- hasil kompilasi Blade ---\n";
foreach (['{{ $nama }}', '{!! $nama !!}', '@csrf', "@method('PUT')"] as $potong) {
    echo '  ' . str_pad($potong, 15) . '=> ' . $blade->compileString($potong) . "\n";
}

$templat = <<<'BLADE'
<p>{{ $nama }}</p>
<p>{!! $nama !!}</p>
@forelse ($produk as $p)
<li>{{ $loop->iteration }}. {{ $p }}</li>
@empty
<li>Belum ada produk.</li>
@endforelse
BLADE;

$env = new Factory(new EngineResolver, new FileViewFinder(new Filesystem, []), $events);
function tampil(string $php, array $data): string
{
    extract($data);
    ob_start();
    eval('?>' . $php);
    return ob_get_clean();
}
$php = $blade->compileString($templat);

echo "\n--- dirender dengan dua produk ---\n";
$keluar = tampil($php, ['__env' => $env, 'nama' => '<b>Promo</b> Kopi',
                        'produk' => ['Gayo', 'Toraja']]);
echo '  ' . str_replace("\n", "\n  ", rtrim($keluar)) . "\n";

echo "\n--- dirender dengan daftar kosong ---\n";
$keluar = tampil($php, ['__env' => $env, 'nama' => 'Toko', 'produk' => []]);
echo '  ' . str_replace("\n", "\n  ", rtrim($keluar)) . "\n";` },
  output: `--- Route::resource('products', ...) ---
  GET       /products                products.index
  GET       /products/create         products.create
  POST      /products                products.store
  GET       /products/{product}      products.show
  GET       /products/{product}/edit products.edit
  PUT|PATCH /products/{product}      products.update
  DELETE    /products/{product}      products.destroy

--- nama parameter mengikuti nama resource ---
  products.edit  /products/{product}/edit
  produk.edit    /produk/{produk}/edit

--- POST /products/1 dengan _method=PUT ---
  tanpa override : MethodNotAllowedHttpException
  dengan override: 200 update: produk #1 Kopi Arabika Gayo
  _method=DELETE : 200 destroy: produk #1 Kopi Arabika Gayo

--- route model binding ---
  GET /products/1/edit  -> 200 edit: produk #1 Kopi Arabika Gayo
  GET /products/99/edit -> ModelNotFoundException
  GET /produk/1/edit    -> 200 edit: Product KOSONG (exists=false)

--- hasil kompilasi Blade ---
  {{ $nama }}    => <?php echo e($nama); ?>
  {!! $nama !!}  => <?php echo $nama; ?>
  @csrf          => <?php echo csrf_field(); ?>
  @method('PUT') => <?php echo method_field('PUT'); ?>

--- dirender dengan dua produk ---
  <p>&lt;b&gt;Promo&lt;/b&gt; Kopi</p>
  <p><b>Promo</b> Kopi</p>
  <li>1. Gayo</li>
  <li>2. Toraja</li>

--- dirender dengan daftar kosong ---
  <p>Toko</p>
  <p>Toko</p>
  <li>Belum ada produk.</li>`,

  kompleksitas: {
    tabel: [
      { operasi: 'Mencocokkan rute', waktu: 'O(r) untuk r rute dengan method yang sama', memori: 'O(r) daftar rute' },
      { operasi: 'Route model binding', waktu: 'satu kueri per parameter model', memori: 'O(1) per model' },
      { operasi: 'Kompilasi Blade', waktu: 'sekali per perubahan templat', memori: 'satu berkas PHP per templat' },
      { operasi: 'Merender view', waktu: 'O(panjang keluaran)', memori: 'O(panjang keluaran)' }
    ],
    intuisi: `Router Laravel mengelompokkan rute menurut method HTTP, lalu memeriksa rute dalam kelompok itu satu per satu sampai ada yang cocok. Untuk aplikasi mahasiswa dengan puluhan rute, itu tidak terasa. Untuk aplikasi besar, \`php artisan route:cache\` menyimpan daftar rute dalam bentuk yang sudah dikompilasi sehingga tidak perlu disusun ulang di setiap permintaan.

Biaya yang lebih nyata ada di binding: setiap parameter model berarti satu kueri basis data sebelum controller mulai bekerja. Blade hampir gratis setelah kompilasi pertama, karena yang dijalankan di setiap permintaan adalah PHP biasa yang sudah jadi.`
  },

  proyek: [
    {
      nama: 'KopiKita, toko kopi Laravel + Filament (proyek kelompok)',
      isi: `KopiKita adalah katalog toko biji kopi dan alat seduh dengan Laravel, Tailwind CSS, dan Hotwired Turbo, ditambah panel admin Filament di \`/admin\`. Alurnya mengikuti pola topik ini: \`HomeController\` mengambil produk best seller dan artikel terbaru, lalu menyerahkannya ke \`home.blade.php\` yang dibungkus komponen \`<x-layout>\`. Halaman detail artikel memakai **slug** dari judul sebagai alamat, bukan ID, dan slug-nya dibuat otomatis oleh model. Turbo membuat perpindahan halaman terasa seperti SPA tanpa framework JavaScript besar.

Filter kategori katalog berjalan di browser lewat atribut \`data-category\`, sehingga semua produk dikirim sekaligus. Untuk katalog kecil, itu cepat dan sederhana. Bila produk bertambah ratusan, filter dan paginasi perlu dipindah ke rute dan controller (\`?kategori=grinder&page=2\`). Kendala yang dicatat laporannya juga berguna sebagai pelajaran deployment: Filament versi itu butuh PHP 8.3+, dan folder \`public/build\` tidak ikut di-commit sehingga \`npm run build\` wajib dijalankan setelah clone.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menulis resource dengan nama berbahasa Indonesia, misalnya produk, tetapi controller meminta Product $product.',
      kenapa: 'Parameter rutenya menjadi {produk}, tidak cocok dengan variabel $product, sehingga binding dilewati dan controller menerima objek Product kosong tanpa galat apa pun.',
      benar: 'Samakan nama resource dan variabel, atau tambahkan ->parameters([\'produk\' => \'product\']) pada rute resource.'
    },
    {
      salah: 'Memakai route(\'products.index\') padahal resource didaftarkan dengan nama produk.',
      kenapa: 'Nama rute dibuat dari nama resource, jadi yang ada adalah produk.index. Laravel melempar galat Route [products.index] not defined.',
      benar: 'Periksa nama sebenarnya dengan php artisan route:list, lalu pakai nama itu di controller dan Blade.'
    },
    {
      salah: 'Lupa @method(\'PUT\') atau @method(\'DELETE\') di form ubah dan hapus.',
      kenapa: 'Peramban mengirim POST, dan tidak ada rute POST untuk URI satu produk, sehingga jawabannya 405 Method Not Allowed.',
      benar: 'Selalu pasangkan method="POST" dengan @method sesuai rute tujuannya.'
    },
    {
      salah: 'Lupa @csrf di form POST, PUT, atau DELETE.',
      kenapa: 'Middleware CSRF menolak permintaan yang tidak membawa token sesi dengan 419 Page Expired, yang sering dikira masalah sesi atau cache.',
      benar: 'Tulis @csrf di setiap form yang tidak memakai GET.'
    },
    {
      salah: 'Menampilkan data dari pengguna dengan {!! !!} supaya format HTML-nya ikut tampil.',
      kenapa: '{!! !!} tidak meng-escape apa pun, sehingga HTML atau skrip yang dimasukkan pengguna dijalankan oleh peramban setiap orang yang membuka halaman itu.',
      benar: 'Pakai {{ }} untuk semua data. Kalau memang butuh format, simpan teks biasa lalu format di templat, atau bersihkan HTML-nya dengan penyaring daftar-putih sebelum disimpan.'
    },
    {
      salah: 'Menulis kueri Eloquent langsung di file Blade, misalnya memanggil relasi di dalam @foreach.',
      kenapa: 'View jadi ikut mengatur data, dan relasi yang dipanggil di dalam perulangan menjalankan satu kueri per baris — masalah N+1 dari topik kueri.',
      benar: 'Siapkan semua data di controller, muat relasi di awal dengan with(), lalu kirim ke view lewat compact().'
    }
  ],

  analogi: `Bayangkan **resepsionis hotel** yang menerima tamu.

**Router** adalah resepsionisnya. Tamu datang dengan tujuan tertulis — "GET /products/1/edit" — dan resepsionis mencocokkannya dengan daftar layanan di mejanya. Kalau tidak ada layanan yang cocok untuk tujuan itu, tamu ditolak di depan: 404 atau 405.

**Route::resource** seperti paket layanan standar untuk satu jenis kamar: lihat daftar, pesan, lihat detail, ubah pesanan, batalkan. Sekali daftar, tujuh layanan langsung ada di buku resepsionis, masing-masing dengan nama.

**Route model binding** seperti tamu yang menyebut nomor kamar. Resepsionis mencari kunci dengan nomor itu dan menyerahkannya ke petugas. Tetapi resepsionis hanya mencari kalau label di formulir tamu, "product", sama dengan label di rak kunci. Kalau rak kuncinya berlabel "produk", resepsionis tidak mencari apa-apa — ia memberi petugas kunci kosong baru. Petugas membuka "kamar" yang tidak ada, dan tidak ada yang berteriak.

**@csrf** adalah gelang tamu yang dipasang saat check-in. Orang dari luar yang mencoba memesan layanan atas nama tamu tidak punya gelangnya, jadi ditolak.

**Blade \`{{ }}\`** seperti papan pengumuman yang ditulis ulang oleh petugas dengan huruf biasa: apa pun yang dititipkan tamu, tampil sebagai tulisan. **\`{!! !!}\`** menempelkan titipan tamu apa adanya — termasuk kalau titipannya berisi perintah untuk tamu lain.`,

  latihan: [
    'Jalankan php artisan route:list di proyek Laravel-mu, lalu cocokkan ketujuh rute resource dengan tabel di atas.',
    'Buat resource bernama produk dengan controller yang meminta Product $product, buka halaman edit, lalu perbaiki dengan ->parameters().',
    'Buka URL edit dengan id yang tidak ada dan pastikan hasilnya 404. Jelaskan tahap mana yang menghasilkan 404 itu.',
    'Hapus @method(\'PUT\') dari form edit, kirim form, lalu catat kode status dan pesan galatnya.',
    'Hapus @csrf dari form tambah, kirim form, lalu jelaskan kenapa kode statusnya 419.',
    'Buka folder storage/framework/views setelah membuka satu halaman, lalu cari hasil kompilasi dari satu templat Blade-mu.',
    'Tampilkan nama produk yang mengandung tanda kutip ganda di dalam atribut value dengan {{ }}, lalu periksa kode sumber halaman.',
    'Pindahkan satu kueri yang ada di file Blade ke controller, dan hitung jumlah kueri sebelum dan sesudahnya.',
    'Buat layout dengan @yield(\'content\') dan dua halaman yang memakai @extends, lalu jelaskan apa yang terjadi kalau @section tidak ditulis.',
    'Tambahkan satu rute bernama biasa dengan ->name(), lalu pakai route() dengan nama itu di sebuah tautan.'
  ],
  kunci: [
    {
      petunjuk: `Tambahkan \`--path=products\` supaya rute lain tidak ikut tampil.`,
      jawab: `| Metode | Alamat | Nama rute | Method controller |
|---|---|---|---|
| GET, HEAD | products | products.index | index |
| POST | products | products.store | store |
| GET, HEAD | products/create | products.create | create |
| GET, HEAD | products/{product} | products.show | show |
| PUT, PATCH | products/{product} | products.update | update |
| DELETE | products/{product} | products.destroy | destroy |
| GET, HEAD | products/{product}/edit | products.edit | edit |

Itulah isi keluaran \`php artisan route:list --path=products\` di Laravel 13.14.

- **HEAD:** Laravel otomatis menerimanya di setiap rute GET. HEAD sama dengan GET, tetapi tanpa badan jawaban.
- **\`products/create\` ada di atas \`products/{product}\`.** Urutan itu penting. Kalau dibalik, kata \`create\` akan dianggap sebagai nomor produk.
- Kalau jumlahnya kurang dari tujuh, mungkin ada \`->only([...])\` atau \`->except([...])\`. Kalau rutenya tidak muncul sama sekali, jalankan \`php artisan route:clear\`.`
    },
    {
      petunjuk: `Bandingkan nama parameter di \`route:list\` dengan nama variabel di controller.`,
      jawab: `**Sebelum diperbaiki.** \`Route::resource('produk', …)\` menghasilkan parameter \`{produk}\`, sedangkan controller meminta \`$product\`. Namanya berbeda, sehingga Laravel membuat \`Product\` yang kosong.

Yang terlihat bergantung pada isi formnya:

- Kalau \`action\`-nya memakai \`route('…update', $product)\`, halamannya **galat 500**: \`Missing required parameter for [Route: products.update] [URI: products/{product}] [Missing parameter: product]\`.
- Kalau \`action\`-nya ditulis tangan, form tampil dengan isian **kosong**, tanpa pesan apa pun. Ini yang lebih sulit ditemukan.

**Perbaikannya:**`,
      bahasa: 'php',
      kode: `<?php
Route::resource('produk', ProductController::class)
    ->parameters(['produk' => 'product']);`,
      belumDijalankan: true,
      catatan: `Sekarang \`route:list\` menampilkan \`produk/{product}/edit\`, dan produknya terisi.

Nama rutenya tetap \`produk.edit\`, bukan \`products.edit\`. Sesuaikan semua \`route()\` di Blade.`
    },
    {
      petunjuk: 'Controller-mu belum sempat berjalan. Siapa yang mencari produknya?',
      jawab: `Hasilnya **404 Not Found**.

Yang menghasilkannya adalah **route model binding**, yaitu middleware \`SubstituteBindings\`, **sebelum** controller dijalankan. Urutannya:

1. Router menemukan rutenya. \`/products/99/edit\` cocok dengan \`products/{product}/edit\`.
2. \`SubstituteBindings\` mencari produk nomor 99, dan tidak menemukannya.
3. Laravel melempar \`ModelNotFoundException\`.
4. Penangan galat mengubahnya menjadi 404.

**Buktinya:** taruh \`dd('sampai sini')\` di baris pertama method \`edit\`. Untuk id 99, tulisan itu tidak pernah muncul.

Ini berbeda dari 404 karena alamatnya salah, misalnya \`/prodcts/1/edit\`. Yang itu berhenti di langkah 1.`
    },
    {
      petunjuk: `Tanpa kolom \`_method\`, metode apa yang sampai ke router?`,
      jawab: `Hasilnya **405 Method Not Allowed**. Dengan \`APP_DEBUG=true\`, pesannya menyebutkan bahwa metode POST tidak didukung untuk rute \`products/1\`, beserta daftar metode yang didukung: GET, HEAD, PUT, PATCH, DELETE.

**Kenapa:** form HTML hanya bisa mengirim GET dan POST. \`@method('PUT')\` menambahkan kolom tersembunyi \`_method\`, dan dari situlah Laravel tahu bahwa ini sebenarnya PUT. Tanpanya, yang sampai adalah \`POST /products/1\`, dan tidak ada rute seperti itu.

Pesannya menunjuk ke rute, padahal rutenya sudah benar. Yang salah **formnya**.`
    },
    {
      petunjuk: 'Pemeriksaannya terjadi di middleware, sebelum controller.',
      jawab: `Halamannya menampilkan **419 Page Expired**.

**Kenapa 419:** middleware pemeriksa CSRF berjalan di setiap POST, PUT, PATCH, dan DELETE. Ia mencari \`_token\` di kiriman dan mencocokkannya dengan token di sesi. Karena tidak ada, permintaannya ditolak sebelum validasi dan controller dijalankan.

419 bukan kode resmi HTTP. Laravel memakainya dengan pesan "Page Expired" karena penyebab yang paling sering adalah **halaman yang dibiarkan terbuka terlalu lama**: sesinya habis, dan token di formnya tidak berlaku lagi.

**Penyebab 419 lain yang sering ditemui:**

- Kolom \`_token\` ada, tetapi cookie sesinya tidak tersimpan. Misalnya karena \`SESSION_SECURE_COOKIE=true\` di alamat \`http://\`.
- Permintaan dari \`fetch()\` tanpa header \`X-CSRF-TOKEN\`.

Jangan memperbaikinya dengan mengecualikan rutenya dari pemeriksaan CSRF.`
    },
    {
      petunjuk: 'Nama berkasnya berupa kode acak. Cari berdasarkan isinya, bukan namanya.',
      jawab: `Nama berkasnya seperti \`05da9f25df0c0a9df77262790b3d8a1a.php\`. Baris terakhir setiap berkas menyebutkan templat asalnya, di dalam komentar \`PATH … ENDPATH\`.

**Templatnya:**

\`<input name="name" value="{{ old('name', $product->name) }}">\`

**Hasil kompilasinya:**

\`<input name="name" value="<?php echo e(old('name', $product->name)); ?>">\`

**Yang bisa dipelajari:**

- \`{{ }}\` menjadi \`e(...)\`, dan di situlah pengamanan XSS-nya terjadi.
- \`@csrf\` menjadi \`csrf_field()\`, dan \`@method('PUT')\` menjadi \`method_field('PUT')\`.
- Setelah dikompilasi, yang dijalankan adalah PHP biasa. Blade hampir tidak menambah waktu.

Isinya aman dihapus dengan \`php artisan view:clear\`. Laravel akan membuatnya lagi. Jangan menyunting berkas di sana, karena perubahannya akan tertimpa.`
    },
    {
      petunjuk: `Buat produk bernama \`Kopi "Gayo" 250g\`, buka halaman edit, lalu lihat dengan Ctrl+U.`,
      jawab: `Di kode sumbernya tertulis:

\`<input name="name" value="Kopi &quot;Gayo&quot; 250g">\`

Di kotak isiannya tampil seperti biasa: \`Kopi "Gayo" 250g\`. Peramban mengubah \`&quot;\` kembali menjadi tanda kutip.

**Tanpa pengamanan**, dengan \`{!! $product->name !!}\`, kodenya menjadi \`value="Kopi "Gayo" 250g"\`. Peramban menganggap nilainya selesai di tanda kutip kedua, sehingga kotaknya hanya berisi \`Kopi \`. Kalau formnya disimpan, nama produknya **ikut rusak**.

Nama seperti \`" onfocus="alert(1)\` bahkan bisa menambahkan atribut baru dan menjalankan skrip. Jadi \`{{ }}\` bukan hanya untuk teks di antara tag, tetapi juga untuk nilai atribut.

Tanda kutipnya harus tetap ditulis di templat. \`value={{ $nama }}\` tanpa kutip masih bisa dibobol dengan spasi.`
    },
    {
      petunjuk: `Pakai \`DB::enableQueryLog()\` lalu \`count(DB::getQueryLog())\`, atau Laravel Debugbar.`,
      jawab: `**Sebelum**, di Blade:

\`@foreach (App\\Models\\Category::all() as $k)\`

dan di dalam perulangan produknya, \`{{ $p->category->name }}\`.

**Sesudah**, di controller:`,
      bahasa: 'php',
      kode: `<?php
public function index()
{
    return view('products.index', [
        'products'   => Product::with('category')->paginate(10),
        'categories' => Category::orderBy('name')->get(),
    ]);
}`,
      belumDijalankan: true,
      catatan: `Untuk halaman dengan 10 produk:

| | Sebelum | Sesudah |
|---|---|---|
| menghitung total untuk paginasi | 1 | 1 |
| mengambil produk | 1 | 1 |
| kategori untuk pilihan | 1 | 1 |
| kategori tiap produk | **10** | **1** |
| Jumlah | 13 | 4 |

Memindahkan kuerinya **saja** tidak mengurangi jumlahnya. Yang menguranginya adalah \`with('category')\`. Tetapi setelah kuerinya terkumpul di satu tempat, N+1 seperti ini jauh lebih mudah terlihat.

Supaya tidak terulang, tambahkan \`Model::preventLazyLoading(! app()->isProduction())\` di \`AppServiceProvider\`. Laravel akan melempar galat setiap kali ada relasi yang diambil satu per satu.`
    },
    {
      petunjuk: `Buat halaman kedua yang isinya langsung ditulis, tanpa \`@section\`.`,
      jawab: `**\`layout.blade.php\`:**

\`<title>@yield('judul', 'Toko')</title>\` lalu \`<main>@yield('content')</main>\`

**\`satu.blade.php\`:** \`@extends('layout')\`, \`@section('judul', 'Produk')\`, lalu isinya di antara \`@section('content')\` dan \`@endsection\`.

**\`dua.blade.php\`:** \`@extends('layout')\`, lalu langsung \`<p>Ditulis di luar section</p>\`.

**Hasil halaman kedua:**`,
      bahasa: 'html',
      kode: `<p>Ditulis di luar section</p>

<title>Toko</title>
<main></main>`,
      catatan: `Tidak ada galat. Yang terjadi:

- \`<main>\` **kosong**, karena tidak ada yang mengisi \`content\`.
- Tulisannya muncul **di atas** seluruh layout, bahkan sebelum \`<title>\`. Layout baru dirender setelah isi halamannya selesai.
- Judulnya memakai nilai bawaan "Toko" dari \`@yield('judul', 'Toko')\`.

Kalau ada teks yang muncul di pojok paling atas halaman, periksa apakah ia tertulis di luar \`@section\`.`
    },
    {
      petunjuk: `\`->name('tentang')\` di rute, \`route('tentang')\` di Blade.`,
      bahasa: 'php',
      kode: `<?php
// routes/web.php
Route::get('/tentang-kami', fn () => view('tentang'))->name('tentang');`,
      belumDijalankan: true,
      catatan: `Di Blade: \`<a href="{{ route('tentang') }}">Tentang</a>\`

Hasilnya: \`<a href="http://localhost/tentang-kami">Tentang</a>\`

**Gunanya:** kalau alamatnya diganti menjadi \`/profil\`, hanya satu baris di \`routes/web.php\` yang berubah. Semua tautan ikut benar dengan sendirinya.

- Salah ketik nama langsung ketahuan: \`Route [tentag] not defined\`. Kalau alamatnya ditulis tangan, salah ketik baru ketahuan saat tautannya diklik.
- Untuk rute dengan parameter: \`route('products.edit', $product)\`.
- Untuk menandai menu yang sedang aktif: \`request()->routeIs('tentang')\`.`
    }
  ]
});


TOPICS.push({
  id: 'pemweb2-laravel-data',
  judul: 'Laravel: Migration, Eloquent & Validasi',
  kategori: 'pemweb2',
  tag: ['Laravel', 'migration', 'Eloquent', 'ORM', 'mass assignment', '$fillable', 'validasi', 'soft delete', 'paginate'],
  ringkas: 'Struktur tabel yang dicatat seperti riwayat commit, model yang diam-diam membuang kolom titipan, dan aturan max:100 yang meloloskan angka 500.',

  fungsi: `**Memahami tiga lapisan yang menjaga data di aplikasi Laravel — migration untuk struktur tabel, Eloquent untuk isi tabel, dan validasi untuk data yang masuk — beserta aturan-aturan diam yang sering tidak disadari.**

Topik PHP Berorientasi Objek & PDO membangun kelas model sendiri di atas PDO. Laravel sudah menyediakan semuanya: migration menggantikan skrip SQL yang dikirim lewat grup, Eloquent menggantikan kelas model buatan sendiri, dan validasi menggantikan deretan \`if\` di awal setiap controller.

Terpakai di:

- **Kerja kelompok** — setiap anggota menjalankan \`php artisan migrate\` dan mendapat struktur tabel yang sama persis
- **Form tambah dan ubah** — validasi, pesan galat per kolom, dan pengisian ulang dengan \`old()\`
- **Keamanan data** — menolak kolom yang tidak boleh diisi dari form
- **Hapus yang bisa dibatalkan** — soft delete untuk data yang tidak boleh hilang begitu saja

Yang paling sering tidak disadari: **banyak aturan Laravel bekerja tanpa suara.** Kolom di luar \`$fillable\` dibuang tanpa peringatan. Aturan \`max:100\` pada teks mengukur panjang, bukan nilai. Mengubah berkas migration yang sudah dijalankan tidak berpengaruh apa pun di komputer temanmu.`,

  feynman: {
    inti: `**Migration** seperti gambar rencana rumah yang diberi nomor urut. Setiap perubahan struktur tabel dicatat sebagai lembar baru, sehingga semua anggota tim bisa membangun database yang sama persis dengan satu perintah.

**Eloquent** membuat setiap baris tabel menjadi objek. Kamu menulis \`$tagihan->kontrak->penyewa\`, bukan JOIN manual.

**Validasi** adalah satpam di pintu masuk: data yang tidak memenuhi aturan ditolak **sebelum** menyentuh database, dan pengguna diberi tahu kolom mana yang salah.

Satu keputusan desain yang sering terlewat: apa yang terjadi pada data anak kalau induknya dihapus? **Ikut terhapus** (cascade), **dilarang dihapus** (restrict), atau **ditandai saja** (soft delete)? Untuk data yang wajib disimpan lama, jawabannya jarang "ikut terhapus".`,
    istilah: [
      { awam: 'gambar rencana bernomor', teknis: 'migration' },
      { awam: 'data contoh awal', teknis: 'seeder / factory' },
      { awam: 'baris tabel sebagai objek', teknis: 'Eloquent model' },
      { awam: 'satpam di pintu masuk', teknis: 'validation rules / FormRequest' },
      { awam: 'anak ikut terhapus', teknis: 'ON DELETE CASCADE' },
      { awam: 'ditandai, bukan dihapus', teknis: 'soft delete (deleted_at)' }
    ],
    uji: [
      'Kenapa perubahan struktur tabel ditulis sebagai migration, bukan diubah langsung di phpMyAdmin?',
      'Kapan ON DELETE CASCADE berbahaya?',
      'Apa bedanya nilai yang dihitung saat ditampilkan dengan nilai yang disimpan saat transaksi terjadi?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menjalankan dan membatalkan migration dengan memahami batch-nya, menulis model yang aman dari mass assignment, menulis aturan validasi yang benar untuk angka dari form, dan memakai soft delete serta paginasi.',
    alat: ['Laragon dengan PHP 8.2 ke atas dan Composer', 'Proyek Laravel 13', 'DB Browser for SQLite atau phpMyAdmin untuk melihat tabel migrations'],
    langkah: [
      { judul: 'Jalankan migration dan lihat catatannya',
        isi: `Jalankan \`php artisan migrate\`, lalu buka tabel \`migrations\` di basis data. Setiap berkas yang sudah dijalankan tercatat di sana beserta nomor batch-nya.` },
      { judul: 'Tambah kolom lewat migration baru',
        isi: `Jangan mengubah berkas migration yang sudah dijalankan. Buat berkas baru dengan \`php artisan make:migration add_soft_deletes_to_products\`, isi dengan \`Schema::table\`, lalu jalankan migrate lagi.` },
      { judul: 'Coba rollback',
        isi: `Jalankan \`php artisan migrate:rollback\`. Hanya batch terakhir yang dibatalkan, dengan menjalankan method \`down()\` setiap berkas di batch itu.` },
      { judul: 'Isi $fillable dan uji kolom titipan',
        isi: `Kirim form tambah produk dengan kolom tambahan lewat DevTools, misalnya \`id\`. Periksa baris yang tersimpan: kolom di luar \`$fillable\` tidak ikut.` },
      { judul: 'Tulis aturan validasi untuk angka',
        isi: `Pasangkan \`integer\` atau \`numeric\` dengan setiap \`min\` dan \`max\` untuk kolom angka. Uji dengan stok 500 dan batas 100, dengan dan tanpa \`integer\`.` },
      { judul: 'Aktifkan soft delete',
        isi: `Tambahkan trait \`SoftDeletes\` di model, hapus satu produk, lalu bandingkan \`Product::count()\` dengan jumlah baris di tabel.` }
    ],
    cek: [
      'Kamu bisa menjelaskan isi tabel migrations dan apa yang dibatalkan oleh satu kali rollback',
      'Tidak ada berkas migration yang sudah pernah dijalankan yang kamu ubah isinya',
      'Setiap aturan min, max, dan between untuk kolom angka didampingi integer atau numeric',
      'Controllermu memakai $request->validate() atau FormRequest, bukan $request->validated() pada Request biasa'
    ]
  },

  judulLogicSyntax: 'Bedah Kode — aturan-aturan yang bekerja tanpa suara',

  konsep: `**Migration: riwayat struktur tabel**

Berkas migration adalah perubahan struktur tabel yang ditulis sebagai kode. Setiap berkas punya dua method: \`up()\` untuk menerapkan perubahan dan \`down()\` untuk membatalkannya. Laravel mencatat berkas yang sudah dijalankan di tabel \`migrations\`, beserta **nomor batch** — satu nomor untuk setiap kali \`migrate\` dijalankan.

Semua keluaran di topik ini berasal dari program di bawah, yang dijalankan dengan pustaka Laravel 13.14 sungguhan:

| Langkah | Isi tabel migrations | Kolom tabel products |
|---|---|---|
| migrate pertama | batch 1: create_products_table | id sampai updated_at |
| migration baru, migrate lagi | batch 1, batch 2: add_soft_deletes | tambah deleted_at |
| migrate:rollback | batch 1 saja | deleted_at hilang lagi |

Dari catatan itulah Laravel tahu berkas mana yang belum dijalankan. Akibatnya penting untuk kerja kelompok: kalau kamu **mengubah isi** berkas migration yang sudah tercatat, \`migrate\` di komputer temanmu menganggapnya sudah dijalankan dan tidak melakukan apa-apa. Perubahan struktur selalu ditulis sebagai berkas migration **baru**.

Tiga perintah yang sering tertukar:

- \`migrate:rollback\` — membatalkan batch terakhir lewat \`down()\`
- \`migrate:refresh\` — membatalkan semua batch lewat \`down()\`, lalu menjalankan semuanya lagi
- \`migrate:fresh\` — menghapus **semua tabel** tanpa memanggil \`down()\`, lalu menjalankan semuanya lagi. Seluruh isi tabel hilang

**Eloquent dan mass assignment**

\`Product::create($data)\` mengisi banyak kolom sekaligus dari satu array — biasanya array dari form. Bahayanya: pengguna bisa menambahkan kolom sendiri ke form lewat DevTools. Karena itu Eloquent hanya mengisi kolom yang terdaftar di \`$fillable\`:

| | id | created_at |
|---|---|---|
| dikirim dari form | 500 | 2000-01-01 |
| tersimpan | 1 | diisi otomatis saat disimpan |

Kedua kolom titipan **dibuang tanpa peringatan**. Untuk produk, akibatnya cuma id yang tidak bisa dipilih sendiri. Untuk tabel pengguna dengan kolom \`role\` atau \`is_admin\`, \`$fillable\` adalah satu-satunya penghalang antara form pendaftaran dan hak admin.

\`$casts\` mengubah tipe saat nilai dibaca: \`price\` dengan \`decimal:2\` menjadi teks \`'85000.00'\`, dan \`stock\` dengan \`integer\` menjadi angka \`12\` walaupun dikirim sebagai teks \`'12'\`.

**Validasi: pesan asli Laravel**

Aturan dari form produk di modul, dengan masukan yang salah:

- nama \`'Ko'\` — The name field must be at least 3 characters.
- harga \`'-5'\` — The price field must be at least 0.
- stok \`'2.5'\` — The stock field must be an integer.

Perhatikan: arti \`min\` berbeda di tiap baris. Untuk nama, \`min:3\` berarti **panjang** minimal 3 huruf. Untuk harga, \`min:0\` berarti **nilai** minimal 0. Yang membedakan adalah aturan lain di kolom yang sama.

**Aturan max:100 yang meloloskan 500**

Semua isian form sampai ke peladen sebagai **teks**. Aturan ukuran — \`min\`, \`max\`, \`between\`, \`size\` — memperlakukan nilai sebagai angka **hanya** kalau kolom itu juga punya aturan \`numeric\`, \`integer\`, atau \`decimal\`. Kalau tidak, yang diukur adalah panjang teksnya:

| Aturan untuk stok '500' | Hasil |
|---|---|
| required, max:100 | LOLOS — panjang '500' cuma 3 |
| required, integer, max:100 | DITOLAK — nilai 500 lebih dari 100 |

Tidak ada galat, tidak ada peringatan. Aturannya kelihatan benar dan lolos uji dengan angka kecil.

**validate() dan validated()**

Dua nama yang mirip, dua tempat yang berbeda:

- \`$request->validate([...])\` — ada di setiap Request. Menjalankan aturan dan mengembalikan data yang lolos.
- \`$request->validated()\` — hanya ada di **FormRequest**, kelas validasi terpisah buatan \`php artisan make:request\`.

Memanggil \`validated()\` pada Request biasa menghasilkan: Method Illuminate\\Http\\Request::validated does not exist. Kerangka controller di bab Controller modul memakai bentuk ini dengan \`Request $request\`; bab CRUD sesudahnya memakai \`validate()\` — bentuk yang benar untuk Request biasa.

Kalau validasi gagal di aplikasi penuh, Laravel melempar ValidationException. Untuk form biasa, pengguna dialihkan kembali ke form beserta pesan galat dan masukannya — itulah sumber \`$errors\` dan \`old()\` di Blade. Untuk permintaan yang meminta JSON, jawabannya 422 beserta daftar galat. Ini pola PRG dari topik Form di Pemrograman Web I, dikerjakan otomatis.

**Soft delete dan paginasi**

Dengan trait \`SoftDeletes\`, \`delete()\` tidak menghapus baris; ia mengisi \`deleted_at\`. Setelah satu produk dihapus dari 23:

- \`Product::count()\` — 22
- \`Product::withTrashed()->count()\` — 23
- baris sebenarnya di tabel — 23
- setelah \`restore()\` — 22 kembali menjadi 23

Setiap kueri Eloquent pada model itu otomatis ditambahi syarat \`deleted_at is null\`. Kueri SQL mentah dan \`DB::table()\` tidak — mereka tetap melihat baris yang "terhapus".

\`paginate(10)\` pada halaman 3 dari 23 produk memberi \`firstItem()\` 21 dan \`lastItem()\` 23, dan penomoran \`firstItem() + $i\` dari modul menghasilkan 21, 22, 23. Biaya paginasi offset di halaman yang jauh dibahas di topik Kueri di Aplikasi Web.`,

  logicSyntax: [
    {
      bahasa: 'php',
      kode: String.raw`// app/Models/Product.php
class Product extends Model
{
    use SoftDeletes;

    protected $fillable = ['name', 'description', 'price', 'stock'];

    protected $casts = [
        'price' => 'decimal:2',
        'stock' => 'integer',
    ];
}

// database/migrations/..._add_soft_deletes_to_products.php
public function up(): void
{
    Schema::table('products', function (Blueprint $table) {
        $table->softDeletes();
    });
}

public function down(): void
{
    Schema::table('products', function (Blueprint $table) {
        $table->dropSoftDeletes();
    });
}`,
      penjelasan: `Model dan migration untuk tabel yang sama — dan kenapa keduanya harus berubah bersamaan.

**\`$fillable\` adalah daftar izin, bukan daftar kolom.**

Daftar itu tidak harus memuat semua kolom tabel; justru sebaiknya tidak. \`id\`, \`created_at\`, \`updated_at\`, dan \`deleted_at\` diurus Laravel sendiri dan tidak pernah boleh datang dari form. Kolom yang menentukan hak — peran pengguna, status pembayaran, pemilik data — juga tidak masuk daftar; kolom itu diisi di controller dengan nilai yang ditentukan peladen.

Kebalikannya adalah \`$guarded\`: daftar kolom yang **dilarang**. \`$guarded = []\` berarti tidak ada yang dilarang, dan setiap kolom tabel bisa diisi dari form. Kelihatannya praktis, tetapi setiap kolom baru yang ditambahkan ke tabel kelak otomatis ikut terbuka.

**Kenapa pembuangan kolom tidak bersuara.**

Secara bawaan Eloquent membuang kolom yang tidak diizinkan tanpa pesan. Akibat baiknya, array dari form yang juga berisi kolom lain seperti \`_token\` tetap bisa dipakai langsung; akibat buruknya, kolom yang lupa didaftarkan hilang tanpa jejak. Selama pengembangan, \`Model::preventSilentlyDiscardingAttributes()\` di AppServiceProvider membuatnya melempar galat — cara cepat menemukan kolom yang lupa didaftarkan.

**\`down()\` harus membatalkan \`up()\` dengan tepat.**

\`softDeletes()\` menambahkan satu kolom, \`deleted_at\`. \`dropSoftDeletes()\` menghapus kolom yang sama. Kalau \`down()\` dibiarkan kosong, \`migrate:rollback\` mencatat batch itu sebagai dibatalkan padahal kolomnya masih ada — dan \`migrate\` berikutnya gagal karena mencoba menambahkan kolom yang sudah ada.

**Trait dan kolom harus datang bersama.**

\`use SoftDeletes\` membuat setiap kueri model menambahkan syarat \`deleted_at is null\`. Kalau trait dipasang sebelum migration yang menambahkan kolomnya dijalankan, kueri pertama langsung gagal karena kolom \`deleted_at\` tidak ada.`
    },
    {
      bahasa: 'php',
      kode: String.raw`// Cara 1: validate() di controller
public function store(Request $request)
{
    $data = $request->validate([
        'name'  => 'required|min:3|max:255',
        'price' => 'required|numeric|min:0',
        'stock' => 'required|integer|min:0|max:100000',
    ]);
    Product::create($data);
    return redirect()->route('products.index')->with('success', 'Tersimpan');
}

// Cara 2: FormRequest (php artisan make:request StoreProductRequest)
class StoreProductRequest extends FormRequest
{
    public function authorize(): bool { return true; }
    public function rules(): array
    {
        return ['name' => 'required|min:3|max:255' /* ... */];
    }
}

public function store(StoreProductRequest $request)
{
    Product::create($request->validated());   // di sini validated() ada
    return redirect()->route('products.index');
}`,
      penjelasan: `Dua cara memvalidasi yang sama-sama benar — dan kenapa bentuk campurannya gagal.

**Cara 1: \`validate()\`.**

Method ini ada di setiap Request karena didaftarkan Laravel saat aplikasi dimulai. Ia menjalankan aturan; kalau gagal, ia melempar ValidationException dan baris-baris sesudahnya **tidak pernah dijalankan**. Kalau berhasil, ia mengembalikan array yang **hanya berisi kolom yang punya aturan**. Kolom titipan dari form tidak ikut, bahkan sebelum \`$fillable\` menyaringnya.

**Cara 2: FormRequest.**

Aturan dipindah ke kelas sendiri. Laravel menjalankan validasinya **sebelum** method controller dipanggil, sehingga saat \`store\` mulai bekerja datanya pasti sudah lolos. \`validated()\` mengambil hasil validasi yang sudah terjadi itu. Cara ini rapi kalau aturan yang sama dipakai di beberapa tempat, atau kalau ada pemeriksaan hak akses di \`authorize()\`.

**Bentuk campuran yang gagal.**

\`store(Request $request)\` lalu \`$request->validated()\` mencampur keduanya: Request biasa tidak pernah divalidasi dan tidak punya method \`validated()\`. Hasilnya bukan data kosong, melainkan galat Method ... does not exist, persis seperti yang dicetak program di bawah.

**Kenapa \`max:100000\` pada stok aman, dan \`max:100\` tanpa \`integer\` tidak.**

Aturan ukuran membaca aturan lain di kolom yang sama untuk memutuskan apa yang diukur. \`integer\` membuat \`max\` membandingkan nilai. Tanpa itu, \`max:100\` membandingkan panjang teks, dan angka apa pun di bawah seratus digit lolos. Letak \`integer\` di dalam daftar aturan tidak penting; yang penting ia ada.`
    }
  ],

  kode: { php: String.raw`<?php
// ============================================
// Laravel: migration, Eloquent, validasi, soft delete, paginasi
// ============================================
// Memakai pustaka Laravel 13 (laravel/framework) tanpa aplikasi
// penuh. Simpan di akar proyek Laravel mana pun, lalu jalankan
// "php nama-berkas.php". Basis datanya SQLite di memori, dan berkas
// migration ditulis ke folder sementara.
require __DIR__ . '/vendor/autoload.php';

use Illuminate\Container\Container;
use Illuminate\Database\Capsule\Manager as Capsule;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Migrations\DatabaseMigrationRepository;
use Illuminate\Database\Migrations\Migrator;
use Illuminate\Events\Dispatcher;
use Illuminate\Filesystem\Filesystem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Facade;
use Illuminate\Translation\FileLoader;
use Illuminate\Translation\Translator;
use Illuminate\Validation\Factory as PabrikValidasi;

$app = new Container;
Container::setInstance($app);
$db = new Capsule($app);
$db->addConnection(['driver' => 'sqlite', 'database' => ':memory:']);
$db->setEventDispatcher(new Dispatcher($app));
$db->setAsGlobal();
$db->bootEloquent();
$app->instance('db', $db->getDatabaseManager());
$app->bind('db.schema', fn () => $db->getConnection()->getSchemaBuilder());
Facade::setFacadeApplication($app);                 // supaya Schema:: berfungsi

// --------------------------------------------
// 1. Migration: dua berkas, dijalankan dalam dua batch
// --------------------------------------------
$fs = new Filesystem;
$dir = sys_get_temp_dir() . '/migrasi-' . getmypid();
$fs->ensureDirectoryExists($dir);

$fs->put($dir . '/2026_01_01_000000_create_products_table.php', <<<'PHP'
<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description')->nullable();
            $table->decimal('price', 10, 2);
            $table->integer('stock')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
PHP);

$repo = new DatabaseMigrationRepository($db->getDatabaseManager(), 'migrations');
$repo->createRepository();
$migrator = new Migrator($repo, $db->getDatabaseManager(), $fs);

function kolom(): string
{
    $daftar = implode(', ', Capsule::schema()->getColumnListing('products'));
    return wordwrap($daftar, 58, "\n         ");
}
function catatan(): string
{
    $baris = Capsule::table('migrations')->orderBy('id')->get();
    return $baris->map(fn ($m) => '  batch ' . $m->batch . ': ' . $m->migration)->implode("\n");
}

echo "--- php artisan migrate (batch 1) ---\n";
$migrator->run([$dir]);
echo catatan() . "\n";
echo "  kolom: " . kolom() . "\n";

$fs->put($dir . '/2026_01_02_000000_add_soft_deletes_to_products.php', <<<'PHP'
<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->softDeletes();                 // kolom deleted_at
        });
    }

    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropSoftDeletes();
        });
    }
};
PHP);

echo "\n--- migration baru, php artisan migrate lagi (batch 2) ---\n";
$migrator->run([$dir]);
echo catatan() . "\n";
echo "  kolom: " . kolom() . "\n";

echo "\n--- php artisan migrate:rollback ---\n";
$migrator->rollback([$dir]);
echo catatan() . "\n";
echo "  kolom: " . kolom() . "\n";
$migrator->run([$dir]);                              // naikkan lagi untuk bagian berikut
$fs->deleteDirectory($dir);

// --------------------------------------------
// 2. Eloquent: $fillable menyaring mass assignment
// --------------------------------------------
class Product extends Model
{
    use SoftDeletes;

    protected $fillable = ['name', 'description', 'price', 'stock'];
    protected $casts = ['price' => 'decimal:2', 'stock' => 'integer'];
}

echo "\n--- Product::create() dengan kolom titipan ---\n";
$masukan = ['name' => 'Kopi Gayo', 'price' => '85000', 'stock' => '12',
            'id' => 500, 'created_at' => '2000-01-01'];
$p = Product::create($masukan);
echo '  dikirim : id=500, created_at=2000-01-01' . "\n";
echo '  tersimpan: id=' . $p->id . ', created_at ' . ($p->created_at->year === 2000
    ? 'tertimpa!' : 'diisi otomatis saat disimpan') . "\n";
echo '  price = ' . var_export($p->price, true) . ', stock = '
    . var_export($p->stock, true) . "\n";

// --------------------------------------------
// 3. Validasi: aturan dan pesan asli Laravel
// --------------------------------------------
$bahasa = new Translator(
    new FileLoader($fs, __DIR__ . '/vendor/laravel/framework/src/Illuminate/Translation/lang'),
    'en'
);
$validasi = new PabrikValidasi($bahasa, $app);

$aturan = [
    'name'  => 'required|min:3|max:255',
    'price' => 'required|numeric|min:0',
    'stock' => 'required|integer|min:0',
];
echo "\n--- aturan dari form produk, masukan salah ---\n";
$v = $validasi->make(['name' => 'Ko', 'price' => '-5', 'stock' => '2.5'], $aturan);
foreach ($v->errors()->all() as $pesan) {
    echo '  ' . $pesan . "\n";
}

echo "\n--- stok '500' dengan max:100 ---\n";
foreach (['required|max:100', 'required|integer|max:100'] as $a) {
    $v = $validasi->make(['stock' => '500'], ['stock' => $a]);
    echo '  ' . str_pad($a, 26) . ($v->fails() ? 'DITOLAK' : 'LOLOS') . "\n";
}

echo "\n--- \$request->validated() pada Request biasa ---\n";
try {
    Request::create('/products', 'POST', ['name' => 'Kopi'])->validated();
} catch (BadMethodCallException $e) {
    echo '  ' . $e->getMessage() . "\n";
}

// --------------------------------------------
// 4. Paginasi dan soft delete
// --------------------------------------------
for ($i = 2; $i <= 23; $i++) {
    Product::create(['name' => 'Produk ' . $i, 'price' => 1000 * $i]);
}
$hal = Product::orderBy('id')->paginate(10, ['*'], 'page', 3);
echo "\n--- paginate(10), halaman 3 ---\n";
echo '  total ' . $hal->total() . ', halaman terakhir ' . $hal->lastPage()
    . ', firstItem ' . $hal->firstItem() . ', lastItem ' . $hal->lastItem() . "\n";
foreach ($hal as $i => $produk) {
    echo '  ' . ($hal->firstItem() + $i) . '. ' . $produk->name . "\n";
}

echo "\n--- soft delete ---\n";
Product::find(2)->delete();
echo '  Product::count()               : ' . Product::count() . "\n";
echo '  Product::withTrashed()->count(): ' . Product::withTrashed()->count() . "\n";
echo '  baris di tabel                 : ' . Capsule::table('products')->count() . "\n";
$terhapus = Product::onlyTrashed()->first();
echo '  onlyTrashed: ' . $terhapus->name . ', deleted_at terisi: '
    . ($terhapus->deleted_at ? 'ya' : 'tidak') . "\n";
$terhapus->restore();
echo '  setelah restore(), count()     : ' . Product::count() . "\n";` },
  output: `--- php artisan migrate (batch 1) ---
  batch 1: 2026_01_01_000000_create_products_table
  kolom: id, name, description, price, stock, created_at,
         updated_at

--- migration baru, php artisan migrate lagi (batch 2) ---
  batch 1: 2026_01_01_000000_create_products_table
  batch 2: 2026_01_02_000000_add_soft_deletes_to_products
  kolom: id, name, description, price, stock, created_at,
         updated_at, deleted_at

--- php artisan migrate:rollback ---
  batch 1: 2026_01_01_000000_create_products_table
  kolom: id, name, description, price, stock, created_at,
         updated_at

--- Product::create() dengan kolom titipan ---
  dikirim : id=500, created_at=2000-01-01
  tersimpan: id=1, created_at diisi otomatis saat disimpan
  price = '85000.00', stock = 12

--- aturan dari form produk, masukan salah ---
  The name field must be at least 3 characters.
  The price field must be at least 0.
  The stock field must be an integer.

--- stok '500' dengan max:100 ---
  required|max:100          LOLOS
  required|integer|max:100  DITOLAK

--- $request->validated() pada Request biasa ---
  Method Illuminate\\Http\\Request::validated does not exist.

--- paginate(10), halaman 3 ---
  total 23, halaman terakhir 3, firstItem 21, lastItem 23
  21. Produk 21
  22. Produk 22
  23. Produk 23

--- soft delete ---
  Product::count()               : 22
  Product::withTrashed()->count(): 23
  baris di tabel                 : 23
  onlyTrashed: Produk 2, deleted_at terisi: ya
  setelah restore(), count()     : 23`,

  kompleksitas: {
    tabel: [
      { operasi: 'migrate', waktu: 'O(b) untuk b berkas yang belum dijalankan', memori: 'satu baris per berkas di tabel migrations' },
      { operasi: 'migrate:rollback', waktu: 'O(k) untuk k berkas di batch terakhir', memori: 'O(1)' },
      { operasi: 'Product::create()', waktu: 'satu INSERT', memori: 'O(jumlah kolom)' },
      { operasi: 'Validasi', waktu: 'O(jumlah aturan)', memori: 'O(jumlah kolom)' },
      { operasi: 'paginate()', waktu: 'dua kueri: COUNT dan SELECT dengan LIMIT/OFFSET', memori: 'O(ukuran halaman)' }
    ],
    intuisi: `Migration dan validasi murah dan sebanding dengan jumlah berkas atau aturan. Yang perlu diwaspadai adalah hal-hal yang terjadi diam-diam di setiap kueri.

\`paginate()\` selalu menjalankan dua kueri: satu untuk menghitung total baris supaya bisa menampilkan jumlah halaman, satu untuk mengambil isi halaman. Pada tabel besar, kueri COUNT itu sendiri bisa lambat. \`simplePaginate()\` melewati kueri COUNT dan hanya menampilkan tombol sebelumnya dan berikutnya.

Soft delete menambahkan syarat \`deleted_at is null\` ke setiap kueri model. Pada tabel besar yang sering dicari, kolom itu biasanya perlu ikut dalam indeks.`
  },

  proyek: [
    {
      nama: 'Sistem klinik PHP OOP + PDO (CPMK01 Pemweb II)',
      isi: `Skema klinik ini memakai \`ON DELETE CASCADE\` berantai: \`users\` ke \`patients\` ke \`appointments\` ke \`medical_records\`. Akibatnya, menghapus satu akun pengguna ikut menghapus **seluruh rekam medisnya**, padahal alur sistemnya sendiri menyebut rekam medis "tersimpan secara permanen" sebagai rujukan kunjungan berikutnya. Dalam versi Laravel, relasi menuju rekam medis lebih tepat memakai \`restrictOnDelete()\` atau soft delete pada akun, sehingga akun bisa dinonaktifkan tanpa menghilangkan riwayat.`
    },
    {
      nama: 'Kosku, manajemen kos Laravel (CPMK02)',
      isi: `Saat kontrak dibuat, Kosku membuat tagihan untuk setiap bulan lewat perulangan, dan denda 5% per tujuh hari keterlambatan dihitung di model \`Bill\`. Dua langkah lanjutan: perulangan pembuatan tagihan sebaiknya di dalam \`DB::transaction\` supaya tidak ada kontrak dengan separuh tagihan bila terjadi galat di tengah. Lalu, denda yang dihitung ulang setiap kali ditampilkan akan terus berubah. Begitu tagihan dibayar, nilai dendanya sebaiknya **disimpan** di kolom tersendiri, supaya laporan pemasukan bulan lalu tidak berubah di kemudian hari.`
    },
    {
      nama: 'KopiKita, toko kopi Laravel + Filament (proyek kelompok)',
      isi: `KopiKita memakai migration dan seeder untuk struktur dan data contoh, SQLite saat pengembangan dan MySQL di produksi. Perbedaan dua mesin itu adalah alasan semua perubahan skema harus lewat migration: perintah yang sama membangun tabel di kedua database.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menulis aturan max:100 atau min:1 untuk kolom angka tanpa integer atau numeric.',
      kenapa: 'Isian form selalu berupa teks. Tanpa aturan tipe angka, min dan max mengukur panjang teks, sehingga stok 500 lolos dari max:100.',
      benar: 'Selalu pasangkan integer, numeric, atau decimal dengan aturan ukuran pada kolom angka.'
    },
    {
      salah: 'Memanggil $request->validated() di method yang menerima Request biasa.',
      kenapa: 'validated() hanya ada di FormRequest. Pada Request biasa, Laravel melempar galat Method Illuminate\\Http\\Request::validated does not exist.',
      benar: 'Pakai $data = $request->validate([...]) untuk Request biasa, atau buat FormRequest lalu pakai $request->validated().'
    },
    {
      salah: 'Mengubah isi berkas migration yang sudah dijalankan, lalu meminta teman menjalankan migrate.',
      kenapa: 'Berkas itu sudah tercatat di tabel migrations, jadi migrate menganggapnya selesai dan tidak menjalankannya lagi. Struktur tabel antaranggota kelompok jadi berbeda.',
      benar: 'Buat berkas migration baru untuk setiap perubahan struktur. Ubah berkas lama hanya kalau belum pernah dijalankan siapa pun.'
    },
    {
      salah: 'Menjalankan migrate:fresh untuk memperbaiki masalah migration di basis data yang berisi data penting.',
      kenapa: 'migrate:fresh menghapus semua tabel tanpa memanggil down(), sehingga seluruh isinya hilang.',
      benar: 'Pakai migrate:rollback atau migration baru. Simpan migrate:fresh untuk basis data pengembangan yang isinya bisa dibuat ulang dengan seeder.'
    },
    {
      salah: 'Menulis $guarded = [] supaya tidak perlu mendaftar kolom satu per satu.',
      kenapa: 'Semua kolom jadi bisa diisi dari form, termasuk kolom yang menentukan hak akses, dan setiap kolom yang ditambahkan kelak ikut terbuka.',
      benar: 'Daftarkan kolom yang boleh diisi di $fillable, dan isi kolom sensitif di controller dengan nilai dari peladen.'
    },
    {
      salah: 'Memakai soft delete pada tabel yang punya kolom unik, seperti email, tanpa memikirkan baris yang terhapus.',
      kenapa: 'Baris yang di-soft delete masih ada di tabel. Indeks unik dan aturan validasi unique tetap menghitungnya, sehingga email yang sama tidak bisa didaftarkan lagi.',
      benar: 'Tentukan dulu apakah data terhapus boleh dipakai ulang. Kalau boleh, pakai Rule::unique(...)->withoutTrashed() dan sesuaikan indeks uniknya.'
    }
  ],

  analogi: `Bayangkan **gudang toko** dengan tiga petugas.

**Migration** adalah buku catatan renovasi gudang. Setiap halaman berisi satu perubahan — "tambah rak baru", "pasang kolom label tanggal hapus" — dan cara membongkarnya kembali. Petugas mencentang halaman yang sudah dikerjakan beserta nomor rombongan kerjanya. Kalau kamu menulis ulang halaman yang sudah dicentang, petugas di gudang cabang tidak akan mengerjakannya lagi: baginya halaman itu sudah selesai. Perubahan baru selalu ditulis di halaman baru.

**$fillable** adalah daftar barang yang boleh diterima di pintu masuk. Kurir yang menyelipkan barang di luar daftar tidak dimarahi; barangnya cukup ditinggal di luar. Karena tidak ada keributan, kamu baru sadar ada barang yang ditolak kalau memeriksanya sendiri.

**Validasi** adalah petugas penimbang. Aturan \`max:100\` tanpa \`integer\` seperti menyuruh petugas "pastikan tidak lebih dari 100" tanpa bilang 100 apa. Ia mengukur panjang label, bukan berat barang. Label "500" cuma tiga huruf, jadi lolos.

**Soft delete** adalah rak barang retur. Barang yang "dihapus" dipindah ke rak belakang dengan label tanggal. Daftar stok di depan tidak menampilkannya, tetapi barangnya masih ada — dan masih memakai nomor seri yang sama.`,

  latihan: [
    'Jalankan migrate, buat migration baru, jalankan lagi, lalu tuliskan isi tabel migrations setelah setiap langkah.',
    'Kosongkan method down() di migration soft delete, jalankan rollback lalu migrate, dan jelaskan galat yang muncul.',
    'Tambahkan kolom is_featured ke tabel produk tanpa memasukkannya ke $fillable, lalu buktikan kolom itu tidak bisa diisi dari form.',
    'Aktifkan Model::preventSilentlyDiscardingAttributes() dan kirim form dengan kolom titipan. Catat galatnya.',
    'Uji aturan between:1,10 untuk stok dengan masukan 50, dengan dan tanpa integer.',
    'Pindahkan aturan validasi form tambah produk ke FormRequest, lalu ganti controller supaya memakai validated().',
    'Kirim form tambah produk dengan fetch yang meminta JSON dan masukan yang salah, lalu bandingkan jawabannya dengan pengiriman form biasa.',
    'Hapus satu produk dengan soft delete, lalu bandingkan hasil Product::count() dengan DB::table(\'products\')->count().',
    'Buat tabel pengguna dengan email unik dan soft delete, hapus satu pengguna, lalu coba daftarkan email yang sama.',
    'Tampilkan penomoran baris di halaman 2 paginasi dengan firstItem(), lalu jelaskan kenapa $loop->iteration saja tidak cukup.'
  ],
  kunci: [
    {
      petunjuk: `Buka tabel \`migrations\`. Perhatikan kolom \`batch\`.`,
      jawab: `| Langkah | Isi tabel \`migrations\` |
|---|---|
| \`migrate\` pertama | batch 1: create_products_table |
| \`make:migration add_soft_deletes_to_products\` | **tidak berubah**, berkasnya baru dibuat |
| \`migrate\` lagi | batch 1: create_products_table, batch 2: add_soft_deletes_to_products |
| \`migrate\` sekali lagi | tidak berubah, pesannya \`Nothing to migrate\` |

Di proyek Laravel baru, batch 1 juga berisi tabel bawaan seperti \`users\`, \`cache\`, dan \`jobs\`.

**Yang perlu diperhatikan:**

- Yang dicatat hanya **nama berkasnya**, bukan isinya. Mengubah isi berkas yang sudah tercatat tidak berpengaruh apa-apa.
- \`migrate:rollback\` membatalkan **satu batch**, bukan satu berkas. Kalau lima berkas dijalankan sekaligus, kelimanya dibatalkan bersama.
- \`php artisan migrate:status\` menampilkan semua ini tanpa membuka basis data.`
    },
    {
      petunjuk: `\`rollback\` hanya menjalankan \`down()\`. Kalau \`down()\` kosong, apa yang dihapus? Apa yang dicatat?`,
      jawab: `**Langkah 1, \`migrate:rollback\`:** berhasil tanpa pesan galat. Catatan batch 2 dihapus dari tabel \`migrations\`. Tetapi kolom \`deleted_at\` **masih ada**, karena \`down()\` tidak melakukan apa-apa.

**Langkah 2, \`migrate\`:** gagal. Di SQLite pesannya \`duplicate column name: deleted_at\`. Di MySQL: \`Duplicate column name 'deleted_at'\`.

**Kenapa:** Laravel percaya pada catatannya. Menurut catatan, berkas itu belum dijalankan, sehingga \`up()\` dijalankan lagi dan mencoba menambah kolom yang sudah ada.

**Memperbaikinya:** isi \`down()\` dengan \`$table->dropSoftDeletes()\`, hapus kolomnya sekali secara manual, lalu jalankan \`migrate\` lagi.

Rollback yang terlihat berhasil bukan bukti bahwa \`down()\`-nya benar. Uji setiap migration baru dengan urutan **migrate, rollback, migrate**. Kalau yang ketiga berhasil, pasangannya sudah benar.`
    },
    {
      petunjuk: `Kirim \`is_featured=1\` dari form, lalu baca nilainya di basis data.`,
      bahasa: 'php',
      kode: `<?php
// migration
Schema::table('products', function (Blueprint $table) {
    $table->boolean('is_featured')->default(false);
});

// percobaan, misalnya di php artisan tinker
$p = Product::create(['name' => 'Kopi', 'price' => 9000, 'stock' => 3, 'is_featured' => 1]);
$p->fresh()->is_featured;      // 0`,
      belumDijalankan: true,
      catatan: `Nilainya tetap **0**. Kolomnya ada, nilainya dikirim, tetapi Eloquent membuangnya karena tidak terdaftar di \`$fillable\`.

**Dari form:** buka DevTools, tambahkan \`<input name="is_featured" value="1">\` ke dalam form, lalu kirim. Hasilnya sama.

\`->fresh()\` penting di sini. Ia membaca ulang dari basis data, sehingga yang terlihat adalah nilai yang benar-benar tersimpan.

**Cara mengubahnya yang benar:** lewat kode yang memeriksa hak pengguna dulu, lalu \`$product->is_featured = true; $product->save();\`. Mengisi properti langsung tidak dibatasi \`$fillable\`.

Perlindungan ini hilang kalau kamu memakai \`$guarded = []\` lalu \`Product::create($request->all())\`.`
    },
    {
      petunjuk: `Taruh di \`boot()\` milik \`AppServiceProvider\`, dan hanya untuk lingkungan pengembangan.`,
      bahasa: 'php',
      kode: `<?php
// app/Providers/AppServiceProvider.php
public function boot(): void
{
    Model::preventSilentlyDiscardingAttributes(! app()->isProduction());
}`,
      belumDijalankan: true,
      catatan: `Mengirim form dengan kolom titipan sekarang menghasilkan galat 500:

\`Illuminate\\Database\\Eloquent\\MassAssignmentException: Add fillable property [is_featured] to allow mass assignment on [App\\Models\\Product].\`

Ini hanya terjadi kalau controller meneruskan **semua** kiriman, misalnya \`Product::create($request->all())\`. Dengan \`validated()\`, kolom titipannya sudah terbuang sebelum sampai ke model.

**Gunanya:** tanpa ini, lupa mendaftarkan kolom di \`$fillable\` membuat datanya hilang tanpa pesan. Kamu bisa menghabiskan satu jam mencari kenapa deskripsi produk selalu kosong.

**Hati-hati dengan sarannya.** Pesannya menyuruh menambahkan kolom ke \`$fillable\`. Itu benar untuk \`description\`, tetapi **salah** untuk \`is_admin\` atau \`role\`. Untuk kolom seperti itu, buang dari kirimannya dengan \`validate()\`.`
    },
    {
      petunjuk: 'Isian form sampai sebagai teks. "50" itu berapa **huruf**?',
      jawab: `| Masukan | \`between:1,10\` saja | \`integer\` dan \`between:1,10\` |
|---|---|---|
| \`'50'\` | **LOLOS** | The stock field must be between 1 and 10. |
| \`'5'\` | LOLOS | LOLOS |
| \`'abc'\` | **LOLOS** | The stock field must be an integer. |

Tanpa \`integer\`, yang diukur adalah **panjang teksnya**. \`'50'\` punya 2 huruf, dan 2 ada di antara 1 dan 10. \`'abc'\` lolos dengan alasan yang sama.

Pengujian dengan masukan \`5\` tidak akan pernah menemukan kesalahan ini, karena \`5\` lolos di kedua aturan. Selalu uji nilai yang **seharusnya ditolak**.`
    },
    {
      petunjuk: `\`php artisan make:request StoreProductRequest\`. Aturannya pindah ke \`rules()\`.`,
      bahasa: 'php',
      kode: `<?php
// app/Http/Requests/StoreProductRequest.php
class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;               // berkas buatan artisan berisi false: semua ditolak dengan 403
    }

    public function rules(): array
    {
        return [
            'name'  => ['required', 'min:3', 'max:255'],
            'price' => ['required', 'numeric', 'min:0'],
            'stock' => ['required', 'integer', 'min:0'],
        ];
    }
}

// app/Http/Controllers/ProductController.php
public function store(StoreProductRequest $request)
{
    Product::create($request->validated());

    return redirect()->route('products.index')->with('success', 'Produk ditambahkan.');
}`,
      belumDijalankan: true,
      catatan: `Validasinya berjalan **sebelum** baris pertama \`store()\`. Kalau gagal, controller tidak dijalankan sama sekali.

- **\`validated()\`** hanya berisi kolom yang punya aturan. Kolom titipan ikut terbuang di sini, selain di \`$fillable\`.
- **Lupa mengubah \`authorize()\`** adalah kesalahan yang paling sering. Gejalanya 403, padahal pengguna sudah masuk.
- Tipe parameternya harus \`StoreProductRequest\`. Dengan \`Request\` biasa, \`validated()\` tidak ada.`
    },
    {
      petunjuk: `Yang membedakan hanya header \`Accept: application/json\`.`,
      bahasa: 'js',
      kode: `const token = 'isi dari meta csrf-token';
const permintaan = {
  method: 'POST',
  headers: { 'Accept': 'application/json', 'Content-Type': 'application/json', 'X-CSRF-TOKEN': token },
  body: JSON.stringify({ name: 'Ko', stock: '2.5' }),
};
// const jawaban = await fetch('/products', permintaan);

// Isi jawaban 422 yang dikembalikan Laravel:
const isi = JSON.parse('{"message":"The name field must be at least 3 characters. (and 1 more error)",' +
  '"errors":{"name":["The name field must be at least 3 characters."],"stock":["The stock field must be an integer."]}}');
for (const [kolom, pesan] of Object.entries(isi.errors)) {
  console.log(\`\${kolom}: \${pesan[0]}\`);
}`,
      keluaran: `name: The name field must be at least 3 characters.
stock: The stock field must be an integer.`,
      catatan: `| | Form biasa | Minta JSON |
|---|---|---|
| Kode | **302** ke halaman form | **422** |
| Pesan galat | disimpan di sesi, dibaca lewat \`$errors\` | ada di badan jawabannya |
| Isian lama | disimpan di sesi, dibaca lewat \`old()\` | tidak perlu, halamannya tidak dimuat ulang |

Aturan di controller-nya **sama persis**. Laravel memilih bentuk jawabannya dari header \`Accept\`.

Tanpa header itu, \`fetch\` mengikuti pengalihan 302 dan menerima **HTML** halaman form dengan kode 200. Kodemu akan mengira penyimpanannya berhasil.`
    },
    {
      petunjuk: 'Yang satu lewat Eloquent, yang satu langsung ke tabel.',
      jawab: `Dengan 23 produk dan satu dihapus:

| Cara | Hasil |
|---|---|
| \`Product::count()\` | **22** |
| \`DB::table('products')->count()\` | **23** |
| \`Product::withTrashed()->count()\` | 23 |
| \`Product::onlyTrashed()->count()\` | 1 |

Barisnya masih ada, dengan \`deleted_at\` terisi. Eloquent menambahkan syarat \`deleted_at is null\` di setiap kueri model itu. \`DB::table()\` tidak tahu apa-apa tentang aturan model.

**Di mana ini menjebak:** laporan penjualan atau ekspor data yang ditulis dengan \`DB::table()\` akan ikut menghitung produk yang sudah dihapus. Tambahkan \`->whereNull('deleted_at')\`.`
    },
    {
      petunjuk: 'Menurut Eloquent, email itu tidak ada. Menurut indeks unik di tabel?',
      jawab: `Setelah penggunanya dihapus, \`Pengguna::where('email', …)->count()\` menghasilkan **0**. Tetapi mendaftarkan email yang sama gagal, dan bentuk gagalnya bergantung pada validasinya:

| Validasi | Hasil |
|---|---|
| \`unique:pengguna,email\` | ditolak dengan sopan: \`The email has already been taken.\` |
| \`Rule::unique('pengguna', 'email')->withoutTrashed()\` | validasinya lolos, lalu **galat 500** \`UniqueConstraintViolationException\` |
| tanpa aturan unik | galat 500 yang sama |

Barisnya masih ada di tabel, dan indeks unik tidak mengenal \`deleted_at\`.

Pengguna akan bingung: menurut layar akunnya sudah dihapus, tetapi emailnya "sudah dipakai".

**Pilihan penyelesaiannya:**

- **Pulihkan akun lamanya:** \`Pengguna::withTrashed()->where('email', $email)->first()?->restore()\`. Cocok kalau datanya memang ingin dilanjutkan.
- **Ubah emailnya saat dihapus**, misalnya menjadi \`terhapus-15-a@contoh.id\`. Email aslinya bebas dipakai lagi.
- **Hapus sungguhan** dengan \`forceDelete()\` kalau memang tidak perlu disimpan.

Menghapus indeks uniknya bukan penyelesaian. Dua akun aktif dengan email yang sama jauh lebih merepotkan.`
    },
    {
      petunjuk: `\`$loop->iteration\` mulai dari 1 di setiap halaman. Dari berapa \`firstItem()\` mulai?`,
      bahasa: 'php',
      kode: `<?php
$total = 22;
$per = 10;
foreach ([1, 2, 3] as $hal) {
    $firstItem = ($hal - 1) * $per + 1;
    $lastItem = min($hal * $per, $total);
    $banyak = $lastItem - $firstItem + 1;
    echo "halaman $hal  \\$loop->iteration: 1 sampai $banyak   nomor yang benar: $firstItem sampai ", $firstItem + $banyak - 1, "\\n";
}`,
      keluaran: `halaman 1  $loop->iteration: 1 sampai 10   nomor yang benar: 1 sampai 10
halaman 2  $loop->iteration: 1 sampai 10   nomor yang benar: 11 sampai 20
halaman 3  $loop->iteration: 1 sampai 2   nomor yang benar: 21 sampai 22`,
      catatan: `Di Blade:

\`{{ $products->firstItem() + $loop->index }}\`

\`$loop->index\` mulai dari 0, sehingga baris pertama halaman 2 bernomor 11 + 0 = **11**. Kalau memakai \`$loop->iteration\`, kurangi satu.

\`$loop\` hanya tahu perulangan yang sedang berjalan. Ia tidak tahu ada halaman lain, jadi di setiap halaman nomornya kembali ke 1.

Kalau hasilnya kosong, \`firstItem()\` mengembalikan \`null\`. Pakai \`@forelse\` supaya baris nomornya tidak ditampilkan.`
    }
  ]
});
