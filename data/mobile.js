/* ============================================================
   mobile.js — materi Pemrograman Mobile (Semester 5)


   Ditambahkan 27 Des 2026 untuk menutup celah silabus, dari buku ajar
   dan standar yang umum dipakai; kodenya dijalankan sungguhan:
     - mobile-perangkat-izin
   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Saat berkas ini ditulis, materi mata kuliah ini BELUM ADA di
   komputer ini (folder "Semester Lima/Pemrograman Mobile" masih
   kosong). Sejak itu sudah ada slide P1-P6, tugas CPMK03 dan
   CPMK04, serta proyek kelompok; lima topik pertama di bawah
   BELUM dicocokkan ulang dengan bahan itu.

   Enam topik terakhir (siklus hidup, validasi form, login &
   token, Supabase RLS, GetX, pengujian) ditulis setelah bahan
   itu ada. Bagian "Dari Proyekku"
   di sana dicocokkan langsung dengan kode proyek WaktuKu,
   CPMK04, dan praktikum Flutter, tanpa nama anggota tim.
   Fakta platform diambil dari dokumentasi Android, Flutter,
   RFC 7519, cheat sheet OWASP (Mobile Application Security,
   Authentication), dokumentasi PostgreSQL dan Supabase tentang
   Row Level Security, serta dokumentasi dan source paket get
   (urutan priority middleware dan perbandingan nilai Rx dibaca
   langsung dari source-nya).
   Yang dipakai sebagai kerangka adalah rencana pembelajaran yang
   kutuliskan sendiri:

     Pertemuan 1-8  : Native Android dengan Kotlin & Jetpack Compose
       UI deklaratif, Layouts & Modifiers, Material Design 3,
       State Management, Lazy Layouts, Networking (REST API),
       arsitektur (ViewModel & Data Layer), Navigation Compose
     Pertemuan 9-16 : Cross-platform dengan Flutter & Dart
       bahasa Dart, Widget (Stateless & Stateful), Layouting,
       State Management, Networking, strategi deployment

   Isinya disusun dari pengetahuan umum tentang Compose dan
   Flutter, BUKAN dari slide dosen. Karena itu:
     - istilah dan urutan pembahasan mungkin berbeda dari kelas
     - angka versi pustaka sengaja tidak disebut, karena cepat basi
     - COCOKKAN LAGI dengan slide begitu materinya keluar

   Kotlin dan Dart TIDAK terpasang di komputer ini, jadi kode
   keduanya tidak bisa dijalankan untuk membuktikan keluarannya.
   Karena itu tiap topik menyertakan blok Python yang MEMODELKAN
   mekanismenya -- dan blok Python itulah yang benar-benar
   dijalankan untuk mengisi bagian Output.
   ============================================================ */

TOPICS.push({
  id: 'mobile-compose-dasar',
  judul: 'UI Deklaratif dengan Compose',
  kategori: 'mobile',
  tag: ['Kotlin', 'Jetpack Compose', 'deklaratif', 'Composable', 'Modifier', 'Material 3'],
  ringkas: 'Berhenti memerintahkan perubahan tampilan, dan mulai menyatakan tampilan seharusnya seperti apa.',

  fungsi: `**Membangun antarmuka Android dengan menyatakan tampilan, bukan memerintahkan perubahannya.**

Terpakai di:

- **Membuat aplikasi Android** — Compose sudah jadi cara yang dianjurkan Google
- **Tugas mata kuliah** pertemuan 1 sampai 8
- **Menghindari bug tampilan tidak sesuai data** — jenis bug yang mustahil muncul di sini
- **Membuat purwarupa cepat** — Preview memperbarui seketika

Yang paling perlu dipahami: **composable boleh dijalankan ulang kapan saja dan sesering apa pun.**

Karena itu ia harus bebas efek samping. Panggilan jaringan di dalam composable bisa terkirim puluhan kali untuk satu ketikan pengguna.

Dan **urutan modifier berpengaruh** — yang ditulis lebih awal berada lebih luar.`,

  feynman: {
    inti: `Bayangkan **papan skor pertandingan**.

Cara lama: petugas harus ingat mengganti setiap angka sendiri setiap kali ada gol, yaitu skor tim, nama pencetak gol, dan menitnya. Kalau satu saja lupa diganti, papan itu berbohong, padahal tidak ada yang salah dengan pertandingannya. Itulah cara **imperatif**.

Cara Compose: kamu cukup berkata "papan skor adalah gambaran dari catatan pertandingan saat ini". Setiap kali catatannya berubah, papan digambar ulang dari catatan itu. Tidak ada langkah "mengganti angka" yang bisa terlupa. Itulah cara **deklaratif**.

Satu hal lagi: \`Modifier\` itu seperti **membungkus kado**. Memberi pita dulu lalu kertas kado hasilnya berbeda dengan kertas kado dulu lalu pita. Urutannya menentukan hasil.`,
    istilah: [
      { awam: 'petugas mengganti angka satu per satu', teknis: 'UI imperatif: \`findViewById\`, \`setText\`' },
      { awam: 'papan yang digambar dari catatan', teknis: 'UI deklaratif: tampilan sebagai fungsi dari state' },
      { awam: 'catatan pertandingan', teknis: 'state' },
      { awam: 'menggambar ulang papan', teknis: 'recomposition' },
      { awam: 'satu potong papan, misalnya kotak skor', teknis: 'fungsi \`@Composable\`' },
      { awam: 'urutan membungkus kado', teknis: 'urutan rantai \`Modifier\`' }
    ],
    uji: [
      'Kenapa cara deklaratif membuat bug "tampilan tidak sesuai data" hampir mustahil?',
      'Kenapa padding lalu background hasilnya berbeda dengan background lalu padding?',
      'Kenapa fungsi composable tidak boleh memanggil jaringan atau menulis berkas?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya satu layar Compose yang rapi, memakai Material 3, dan bisa dilihat lewat Preview tanpa menjalankan aplikasi.`,
    alat: [
      'Android Studio versi terbaru',
      'Emulator atau perangkat Android'
    ],
    langkah: [
      { judul: 'Buat proyek dengan templat Compose',
        isi: `Di Android Studio: **New Project** lalu pilih **Empty Activity** yang sudah memakai Compose.

Jalankan sekali untuk memastikan lingkunganmu siap sebelum menulis apa pun.` },
      { judul: 'Pakai Preview sejak awal',
        isi: `Tambahkan \`@Preview(showBackground = true)\` pada composable-mu.

Panel di sebelah kanan memperbarui **seketika** saat kode diubah. Memasang ulang aplikasi untuk memeriksa satu perubahan jarak bisa makan puluhan detik.

Buat beberapa Preview untuk keadaan berbeda: data kosong, data panjang, dan mode gelap.` },
      { judul: 'Susun dengan Column, Row, dan Box',
        isi: `Ketiganya cukup untuk hampir semua tata letak, dan bisa disarangkan sedalam apa pun tanpa hukuman kinerja seperti pada sistem lama.

Latih dengan membuat kartu berisi judul, keterangan, dan satu baris berisi label di kiri dan nilai di kanan.` },
      { judul: 'Buktikan urutan modifier berpengaruh',
        isi: `Buat dua Text dengan modifier yang sama tetapi urutan berbeda:

- \`padding\` lalu \`background\` — warnanya **tidak** mencakup jaraknya
- \`background\` lalu \`padding\` — warnanya **mencakup** jaraknya

Lihat keduanya di Preview berdampingan. Perbedaannya langsung terlihat.` },
      { judul: 'Pakai Material 3 dan dynamic color',
        isi: `Pakai \`MaterialTheme.colorScheme\` dan \`MaterialTheme.typography\`, jangan menulis warna langsung.

Dengan begitu aplikasimu ikut berubah saat mode gelap dinyalakan, dan bisa mengikuti warna wallpaper pengguna.

Uji dengan menyalakan mode gelap di emulator.` },
      { judul: 'Jaga composable bebas efek samping',
        isi: `Jangan memanggil jaringan, menulis berkas, atau mengubah variabel luar di dalam composable.

Untuk efek samping, pakai \`LaunchedEffect\` atau taruh di ViewModel.

Kalau kamu ragu, tanyakan: *"apakah ini boleh terjadi dua puluh kali?"* Kalau tidak, ia tidak boleh ada di dalam composable.` },
      { judul: 'Beri nama seperti kelas',
        isi: `Nama composable ditulis dengan huruf besar di awal: \`KartuMahasiswa\`, bukan \`tampilkanKartu\`.

Ia menggambarkan **sesuatu**, bukan **melakukan sesuatu** — dan penamaan yang tepat membuat pembaca langsung tahu mana yang memancarkan UI.` }
    ],
    cek: [
      'Preview-mu memperbarui seketika saat kode diubah',
      'Kedua urutan modifier memberi tampilan yang jelas berbeda di Preview',
      'Aplikasimu ikut berubah saat mode gelap dinyalakan'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa tidak ada setText',

  konsep: `
Selama puluhan tahun, membangun antarmuka Android dilakukan secara **imperatif**: kamu menemukan komponennya lewat \`findViewById\`, lalu **menyuruhnya berubah** lewat \`setText\`, \`setVisibility\`, dan sejenisnya.

Dengan **Jetpack Compose**, cara itu diganti sepenuhnya. Kamu **tidak menyuruh apa pun berubah**. Kamu **menyatakan** tampilan seharusnya seperti apa **untuk keadaan tertentu**, lalu membiarkan kerangka kerjanya menghitung sendiri apa yang perlu diubah.

**Imperatif vs deklaratif**

- **Imperatif** — *"cari TextView itu, lalu ganti teksnya jadi X"*
- **Deklaratif** — *"kalau keadaannya begini, teksnya adalah X"*

Bedanya bukan gaya penulisan. Yang berubah adalah **siapa yang bertanggung jawab menjaga tampilan tetap sesuai data**.

Pada cara imperatif, **kamu** yang bertanggung jawab. Setiap kali data berubah, **kamu harus ingat** memperbarui setiap bagian tampilan yang bergantung padanya. Kalau ada satu yang lupa, tampilannya **tidak sesuai** dengan datanya — dan itu jenis bug yang paling melelahkan, karena tidak ada yang salah pada logikanya.

Pada cara deklaratif, **kerangka kerjanya** yang bertanggung jawab. Lupa memperbarui **menjadi mustahil**, karena tidak ada langkah "memperbarui" untuk dilupakan.

**Composable**

Fungsi yang ditandai \`@Composable\` menggambarkan **sepotong antarmuka**.

Sifat-sifatnya yang harus dipahami:

- **Tidak mengembalikan nilai** — ia **memancarkan** UI, bukan menghasilkan objek
- **Boleh dipanggil berkali-kali**, dan **urutannya tidak dijamin**
- **Harus bebas efek samping** — tidak boleh mengubah variabel di luar, menulis berkas, atau memanggil jaringan
- Namanya ditulis dengan **huruf besar di awal**, seperti kelas — karena ia menggambarkan **sesuatu**, bukan **melakukan sesuatu**

Syarat "bebas efek samping" itu **bukan anjuran gaya**. Compose boleh menjalankan ulang fungsimu **kapan saja dan sesering apa pun**; kalau ia punya efek samping, efek itu terjadi berkali-kali tanpa bisa diramalkan.

**Recomposition**

Ketika keadaan berubah, Compose **menjalankan ulang** composable yang membaca keadaan itu, lalu **membandingkan** hasilnya dengan yang sudah tergambar, dan **hanya mengubah bagian yang berbeda**.

Dua hal penting yang sering disalahpahami:

- Yang dijalankan ulang **hanya composable yang membaca keadaan itu**, bukan seluruh layar
- Compose boleh **melewati** composable yang parameternya tidak berubah — disebut *skipping*

**Modifier**

Semua pengaturan tampilan — ukuran, jarak, latar, sudut, klik — diberikan lewat **rantai \`Modifier\`**, bukan lewat atribut khusus tiap komponen.

**Urutannya berpengaruh**, dan ini sumber kebingungan yang paling lazim:

- \`padding(16.dp).background(Merah)\` → jarak dulu, **latar hanya mengisi bagian dalam**
- \`background(Merah).padding(16.dp)\` → latar dulu, **latar mencakup jarak itu juga**

Cara mengingatnya: modifier bekerja **berurutan dari luar ke dalam**. Yang ditulis lebih awal berada **lebih luar**.

**Tata letak dasar**

- **\`Column\`** — menyusun ke bawah
- **\`Row\`** — menyusun ke samping
- **\`Box\`** — menumpuk di atas satu sama lain

Ketiganya **cukup untuk hampir semua tata letak**, dan bisa disarangkan sedalam apa pun tanpa hukuman kinerja seperti pada \`LinearLayout\` bersarang di sistem lama.

**Material Design 3**

Kumpulan komponen siap pakai — \`Button\`, \`Card\`, \`TextField\`, \`Scaffold\` — beserta sistem **warna, tipografi, dan bentuk** yang saling terkait.

Keunggulan pentingnya adalah **dynamic color**: palet aplikasi bisa mengikuti warna wallpaper pengguna, sehingga aplikasinya terasa menyatu dengan peranti.

**Preview**

Anotasi \`@Preview\` membuat composable bisa dilihat **langsung di Android Studio tanpa menjalankan aplikasi di perangkat**.

Ini menghemat waktu jauh lebih banyak daripada yang terlihat: memasang ulang aplikasi untuk memeriksa satu perubahan jarak bisa memakan puluhan detik; preview memperbaruinya **seketika**.
`,

  logicSyntax: [
    {
      bahasa: 'kotlin',
      kode: '// KENAPA TIDAK ADA setText()\n//\n// CARA LAMA (imperatif) -- KAMU yang bertanggung jawab:\n//   val label = findViewById<TextView>(R.id.label)\n//   label.text = "Halo"\n//   // setiap data berubah, kamu HARUS INGAT memanggil ini\n//   // lupa satu -> tampilan tidak sesuai data\n\n// CARA COMPOSE (deklaratif) -- KERANGKA KERJA yang bertanggung jawab:\n@Composable\nfun Salam(nama: String) {\n    Text(text = "Halo, $nama")\n}\n// Tidak ada setText. Tidak ada findViewById.\n// Kamu menyatakan HUBUNGAN antara nama dan teks;\n// Compose yang menjaga hubungan itu tetap benar.\n//\n// Lupa memperbarui jadi MUSTAHIL, karena tidak ada\n// langkah "memperbarui" untuk dilupakan.',
      penjelasan: `
Perbedaan ini terlihat sekadar gaya penulisan sampai kamu memikirkan **jenis bug apa yang masing-masing mungkinkan**.

Pada cara imperatif, ada satu jenis kesalahan yang **selalu mungkin terjadi**: **tampilan tidak sesuai dengan data**.

Bayangkan layar profil dengan nama pengguna muncul di **tiga tempat** — judul, sapaan, dan kartu ringkasan. Ketika nama diubah, kamu harus memanggil tiga pembaruan.

Lupa satu, dan sekarang layarmu menunjukkan **dua nama berbeda pada saat yang sama**.

Dan inilah yang membuatnya melelahkan: **tidak ada yang salah pada logikanya**. Data di memori benar. Fungsi penyimpanan benar. Yang salah cuma **satu panggilan yang tidak ditulis** — dan tidak ada compiler yang bisa memberitahumu.

Pada Compose, bug jenis itu **tidak punya tempat untuk muncul**. Kamu tidak menulis tiga pembaruan; kamu menulis **tiga kali pembacaan data yang sama**. Ketika datanya berubah, ketiganya ikut, karena ketiganya **memang menggambarkan data itu**.

Sekarang perhatikan apa yang **dibayar** untuk itu.

Compose harus **menjalankan ulang fungsimu** setiap kali keadaan berubah — bisa puluhan kali per detik saat pengguna menggulir atau mengetik.

Dan di situlah dua aturan yang tadinya terasa sewenang-wenang menjadi **konsekuensi yang wajar**:

**Pertama, composable harus bebas efek samping.** Kalau fungsimu menambah penghitung atau mengirim permintaan jaringan setiap kali dipanggil, maka satu ketikan pengguna bisa mengirim **dua puluh permintaan**. Compose tidak menjanjikan berapa kali ia memanggilmu — jadi apa pun yang **tidak boleh terjadi dua kali** tidak boleh berada di dalam composable.

**Kedua, urutan pemanggilan tidak dijamin.** Compose boleh menjalankan composable secara paralel atau melewati yang parameternya tidak berubah. Kode yang bergantung pada *"yang ini dipanggil sebelum yang itu"* akan rusak secara acak.

Jadi aturan-aturan itu bukan pembatasan yang dibuat-buat. Semuanya **harga dari jaminan bahwa tampilan selalu sesuai data** — dan bagi hampir semua aplikasi, itu harga yang sangat murah.
`
    }
  ],

  kode: {
    kotlin: String.raw`// ============================================
// Dasar Jetpack Compose
//
// CATATAN: Kotlin tidak terpasang di komputer ini,
// jadi kode ini TIDAK dijalankan untuk membuktikan
// keluarannya. Blok Output di bawah berasal dari
// versi Python di tab sebelah, yang memodelkan
// mekanisme recomposition dan benar-benar dijalankan.
// Kode Kotlin ini untuk dijalankan di Android Studio.
// ============================================

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.tooling.preview.Preview

// --------------------------------------------
// 1. Composable paling sederhana
// --------------------------------------------
@Composable
fun Salam(nama: String) {
    // Tidak mengembalikan nilai -- ia MEMANCARKAN UI.
    Text(text = "Halo, $nama")
}

// --------------------------------------------
// 2. Tata letak: Column, Row, Box
// --------------------------------------------
@Composable
fun KartuMahasiswa(nama: String, nim: String, ipk: Double) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .padding(16.dp)          // jarak DI LUAR kartu
    ) {
        Column(
            modifier = Modifier.padding(16.dp)   // jarak DI DALAM kartu
        ) {
            Text(
                text = nama,
                style = MaterialTheme.typography.titleLarge
            )
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = nim,
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            Spacer(modifier = Modifier.height(12.dp))

            // Row menyusun ke samping
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(text = "IPK")
                Text(
                    text = String.format("%.2f", ipk),
                    style = MaterialTheme.typography.titleMedium
                )
            }
        }
    }
}

// --------------------------------------------
// 3. URUTAN MODIFIER BERPENGARUH
// --------------------------------------------
@Composable
fun ContohUrutanModifier() {
    Column {
        // padding DULU, lalu background:
        // warnanya hanya mengisi bagian DALAM
        Text(
            text = "padding lalu background",
            modifier = Modifier
                .padding(16.dp)
                .background(Color(0xFFDDE1FF))
        )

        Spacer(modifier = Modifier.height(8.dp))

        // background DULU, lalu padding:
        // warnanya MENCAKUP jarak itu juga
        Text(
            text = "background lalu padding",
            modifier = Modifier
                .background(Color(0xFFDDE1FF))
                .padding(16.dp)
        )
    }
}
// Cara mengingatnya: modifier bekerja BERURUTAN DARI LUAR
// KE DALAM. Yang ditulis lebih awal berada lebih LUAR.

// --------------------------------------------
// 4. Box: menumpuk
// --------------------------------------------
@Composable
fun LencanaNotifikasi(jumlah: Int) {
    Box {
        Icon(
            imageVector = Icons.Default.Notifications,
            contentDescription = "Notifikasi"
        )
        if (jumlah > 0) {
            Badge(
                modifier = Modifier.align(Alignment.TopEnd)
            ) {
                Text(text = if (jumlah > 99) "99+" else "$jumlah")
            }
        }
    }
}

// --------------------------------------------
// 5. Preview: lihat tanpa menjalankan aplikasi
// --------------------------------------------
@Preview(showBackground = true)
@Composable
fun PratinjauKartu() {
    MaterialTheme {
        KartuMahasiswa(
            nama = "Haikal Satrio Pradana",
            nim = "A1B024001",
            ipk = 3.67
        )
    }
}

// Preview memperbarui SEKETIKA saat kode diubah.
// Memasang ulang aplikasi untuk memeriksa satu perubahan
// jarak bisa makan puluhan detik; preview tidak.`,

    python: String.raw`# ============================================
# MODEL mekanisme Compose, ditulis dengan Python
#
# Kotlin tidak terpasang di komputer ini, jadi kode
# Compose di tab sebelah tidak bisa dijalankan.
# Berkas ini MENIRUKAN cara kerjanya supaya
# mekanismenya bisa dilihat dan dibuktikan.
# ============================================


# --------------------------------------------
# 1. Cara lama (imperatif): KAMU yang memperbarui
# --------------------------------------------
class LayarImperatif:
    """Tiap bagian tampilan disimpan sendiri-sendiri,
       dan harus diperbarui satu per satu."""

    def __init__(self, nama):
        self.data_nama = nama
        self.judul = "Profil " + nama       # salinan 1
        self.sapaan = "Halo, " + nama       # salinan 2
        self.kartu = "Pemilik: " + nama     # salinan 3

    def ganti_nama_lengkap(self, baru):
        self.data_nama = baru
        self.judul = "Profil " + baru
        self.sapaan = "Halo, " + baru
        self.kartu = "Pemilik: " + baru     # ingat ketiganya!

    def ganti_nama_lupa_satu(self, baru):
        self.data_nama = baru
        self.judul = "Profil " + baru
        self.sapaan = "Halo, " + baru
        # LUPA memperbarui self.kartu

    def tampilkan(self):
        return [self.judul, self.sapaan, self.kartu]


print("--- cara imperatif ---")
layar = LayarImperatif("Haikal")
print("  awal          : " + " | ".join(layar.tampilkan()))
layar.ganti_nama_lengkap("Nadia")
print("  diganti benar : " + " | ".join(layar.tampilkan()))

layar2 = LayarImperatif("Haikal")
layar2.ganti_nama_lupa_satu("Nadia")
print("  LUPA satu     : " + " | ".join(layar2.tampilkan()))
print("")
print("  Layar menunjukkan DUA NAMA BERBEDA sekaligus.")
print("  Dan tidak ada yang salah pada logikanya -- datanya")
print("  benar, fungsinya benar. Yang salah cuma satu baris")
print("  yang TIDAK DITULIS, dan tidak ada compiler yang bisa")
print("  memberitahumu.")


# --------------------------------------------
# 2. Cara deklaratif: tampilan DIHITUNG dari data
# --------------------------------------------
class LayarDeklaratif:
    """Tidak ada salinan. Tampilan selalu dihitung dari data."""

    def __init__(self, nama):
        self.nama = nama                     # SATU sumber kebenaran

    def tampilkan(self):
        return ["Profil " + self.nama,
                "Halo, " + self.nama,
                "Pemilik: " + self.nama]


print("")
print("--- cara deklaratif ---")
d = LayarDeklaratif("Haikal")
print("  awal          : " + " | ".join(d.tampilkan()))
d.nama = "Nadia"                             # cukup ubah datanya
print("  ganti data    : " + " | ".join(d.tampilkan()))
print("")
print("  Tidak ada langkah 'memperbarui tampilan', jadi tidak")
print("  ada yang bisa dilupakan. Bug 'tampilan tidak sesuai")
print("  data' TIDAK PUNYA TEMPAT untuk muncul.")


# --------------------------------------------
# 3. Recomposition: hanya yang membaca yang dijalankan ulang
# --------------------------------------------
class Compose:
    """Model sangat sederhana dari mesin recomposition."""

    def __init__(self):
        self.keadaan = {}
        self.pembaca = {}     # keadaan -> composable yang membacanya
        self.jumlah_jalan = {}

    def state(self, nama, nilai):
        self.keadaan[nama] = nilai
        self.pembaca.setdefault(nama, set())

    def composable(self, nama, baca, gambar):
        """baca  = daftar keadaan yang dibaca composable ini
           gambar = fungsi yang menghasilkan tampilannya"""
        for k in baca:
            self.pembaca.setdefault(k, set()).add(nama)
        self.jumlah_jalan[nama] = 0
        setattr(self, "_g_" + nama, gambar)

    def jalankan(self, nama):
        self.jumlah_jalan[nama] += 1
        return getattr(self, "_g_" + nama)(self.keadaan)

    def ubah(self, nama_keadaan, nilai_baru):
        """Mengubah keadaan -> recomposition composable pembacanya SAJA."""
        if self.keadaan.get(nama_keadaan) == nilai_baru:
            return []                       # nilai sama -> tidak ada apa-apa
        self.keadaan[nama_keadaan] = nilai_baru
        terpengaruh = sorted(self.pembaca.get(nama_keadaan, set()))
        for c in terpengaruh:
            self.jalankan(c)
        return terpengaruh


c = Compose()
c.state("nama", "Haikal")
c.state("jumlah_notif", 3)
c.state("tema_gelap", False)

c.composable("Judul",     ["nama"],
             lambda s: "Profil " + s["nama"])
c.composable("Sapaan",    ["nama"],
             lambda s: "Halo, " + s["nama"])
c.composable("Lencana",   ["jumlah_notif"],
             lambda s: "(" + str(s["jumlah_notif"]) + ")")
c.composable("TombolTema",["tema_gelap"],
             lambda s: "gelap" if s["tema_gelap"] else "terang")

# gambar pertama: semua dijalankan
for nama in ["Judul", "Sapaan", "Lencana", "TombolTema"]:
    c.jalankan(nama)

print("")
print("--- recomposition: siapa yang dijalankan ulang? ---")
print("  " + "perubahan".ljust(30) + "yang dijalankan ulang")
for keadaan, nilai in [("nama", "Nadia"),
                       ("jumlah_notif", 7),
                       ("jumlah_notif", 7),      # nilai SAMA
                       ("tema_gelap", True)]:
    kena = c.ubah(keadaan, nilai)
    ket = ", ".join(kena) if kena else "(tidak ada -- nilainya sama)"
    print("  " + ("%s -> %s" % (keadaan, nilai)).ljust(30) + ket)

print("")
print("  " + "composable".ljust(14) + "berapa kali dijalankan")
for nama, n in sorted(c.jumlah_jalan.items()):
    print("  " + nama.ljust(14) + str(n))

print("")
print("  Yang dijalankan ulang HANYA composable yang MEMBACA")
print("  keadaan itu -- bukan seluruh layar.")
print("")
print("  Dan kalau nilainya diubah menjadi nilai yang SAMA,")
print("  tidak ada apa pun yang dijalankan ulang. Itulah")
print("  'skipping' yang membuat Compose tetap cepat.")


# --------------------------------------------
# 4. Kenapa composable harus bebas efek samping
# --------------------------------------------
print("")
print("--- kenapa efek samping dilarang di dalam composable ---")

permintaan_jaringan = {"jumlah": 0}

def composable_buruk(s):
    permintaan_jaringan["jumlah"] += 1       # EFEK SAMPING!
    return "data untuk " + s["nama"]

c2 = Compose()
c2.state("nama", "Haikal")
c2.state("ketikan", "")
c2.composable("LayarBuruk", ["nama", "ketikan"], composable_buruk)
c2.jalankan("LayarBuruk")

print("  pengguna mengetik 'Pekalongan' huruf demi huruf...")
for i in range(1, len("Pekalongan") + 1):
    c2.ubah("ketikan", "Pekalongan"[:i])

print("  permintaan jaringan terkirim: %d kali"
      % permintaan_jaringan["jumlah"])
print("")
print("  Sepuluh ketikan -> sebelas permintaan jaringan.")
print("  Compose TIDAK MENJANJIKAN berapa kali ia memanggil")
print("  composable-mu, jadi apa pun yang tidak boleh terjadi")
print("  dua kali TIDAK BOLEH ada di dalamnya.")


# --------------------------------------------
# 5. Urutan modifier berpengaruh
# --------------------------------------------
print("")
print("--- kenapa urutan modifier berpengaruh ---")

def terapkan(rantai, tersedia=18):
    """Modifier diterapkan dari LUAR ke dalam.
       padding MENGURANGI lebar yang tersisa untuk lapisan
       di dalamnya; background mewarnai lebar yang tersisa
       PADA SAAT ia dipasang."""
    lebar = tersedia
    lapis = []
    lebar_background = None
    for nama, nilai in rantai:
        if nama == "padding":
            lapis.append("padding(%d) pada lebar %d" % (nilai, lebar))
            lebar -= nilai * 2
        elif nama == "background":
            lebar_background = lebar
            lapis.append("background(%s) selebar %d" % (nilai, lebar))
    lapis.append("ISI selebar %d" % lebar)
    return lebar_background, lapis


print("  ruang yang tersedia: 18 satuan")
print("")
for judul, rantai in [
    ("padding(4) lalu background",  [("padding", 4), ("background", "biru")]),
    ("background lalu padding(4)",  [("background", "biru"), ("padding", 4)]),
]:
    lebar_bg, lapis = terapkan(rantai)
    print("  " + judul)
    print("      dari LUAR ke dalam: " + " -> ".join(lapis))
    print("      lebar yang BERWARNA: %d dari 18" % lebar_bg)
    print("")

print("  Urutan pertama: padding berada lebih LUAR, jadi warnanya")
print("  hanya mengisi 10 dari 18 -- ia TIDAK mencakup jaraknya.")
print("")
print("  Urutan kedua: background berada lebih LUAR, jadi warnanya")
print("  mengisi penuh 18 -- jaraknya IKUT berwarna, dan isinya")
print("  yang bergeser ke dalam.")
print("")
print("  Cara mengingat: yang ditulis lebih AWAL berada lebih LUAR.")`
  },

  output: `--- cara imperatif ---
  awal          : Profil Haikal | Halo, Haikal | Pemilik: Haikal
  diganti benar : Profil Nadia | Halo, Nadia | Pemilik: Nadia
  LUPA satu     : Profil Nadia | Halo, Nadia | Pemilik: Haikal

  Layar menunjukkan DUA NAMA BERBEDA sekaligus.
  Dan tidak ada yang salah pada logikanya -- datanya
  benar, fungsinya benar. Yang salah cuma satu baris
  yang TIDAK DITULIS, dan tidak ada compiler yang bisa
  memberitahumu.

--- cara deklaratif ---
  awal          : Profil Haikal | Halo, Haikal | Pemilik: Haikal
  ganti data    : Profil Nadia | Halo, Nadia | Pemilik: Nadia

  Tidak ada langkah 'memperbarui tampilan', jadi tidak
  ada yang bisa dilupakan. Bug 'tampilan tidak sesuai
  data' TIDAK PUNYA TEMPAT untuk muncul.

--- recomposition: siapa yang dijalankan ulang? ---
  perubahan                     yang dijalankan ulang
  nama -> Nadia                 Judul, Sapaan
  jumlah_notif -> 7             Lencana
  jumlah_notif -> 7             (tidak ada -- nilainya sama)
  tema_gelap -> True            TombolTema

  composable    berapa kali dijalankan
  Judul         2
  Lencana       2
  Sapaan        2
  TombolTema    2

  Yang dijalankan ulang HANYA composable yang MEMBACA
  keadaan itu -- bukan seluruh layar.

  Dan kalau nilainya diubah menjadi nilai yang SAMA,
  tidak ada apa pun yang dijalankan ulang. Itulah
  'skipping' yang membuat Compose tetap cepat.

--- kenapa efek samping dilarang di dalam composable ---
  pengguna mengetik 'Pekalongan' huruf demi huruf...
  permintaan jaringan terkirim: 11 kali

  Sepuluh ketikan -> sebelas permintaan jaringan.
  Compose TIDAK MENJANJIKAN berapa kali ia memanggil
  composable-mu, jadi apa pun yang tidak boleh terjadi
  dua kali TIDAK BOLEH ada di dalamnya.

--- kenapa urutan modifier berpengaruh ---
  ruang yang tersedia: 18 satuan

  padding(4) lalu background
      dari LUAR ke dalam: padding(4) pada lebar 18 -> background(biru) selebar 10 -> ISI selebar 10
      lebar yang BERWARNA: 10 dari 18

  background lalu padding(4)
      dari LUAR ke dalam: background(biru) selebar 18 -> padding(4) pada lebar 18 -> ISI selebar 10
      lebar yang BERWARNA: 18 dari 18

  Urutan pertama: padding berada lebih LUAR, jadi warnanya
  hanya mengisi 10 dari 18 -- ia TIDAK mencakup jaraknya.

  Urutan kedua: background berada lebih LUAR, jadi warnanya
  mengisi penuh 18 -- jaraknya IKUT berwarna, dan isinya
  yang bergeser ke dalam.

  Cara mengingat: yang ditulis lebih AWAL berada lebih LUAR.`,

  proyek: [
    {
      nama: 'WaktuKu (proyek Compose kelompok, Semester 5)',
      isi: `\`TaskCard\` adalah contoh composable yang rapi: ia menerima \`task\` dan empat fungsi peristiwa (\`onToggleDone\`, \`onDelete\`, \`onClick\`, \`onStartFocus\`), lalu \`modifier\` sebagai parameter opsional **terakhir** dengan nilai bawaan \`Modifier\`. Komentar di kodenya menyebut ini konvensi resmi Compose, supaya induknya bisa mengatur ukuran dan jarak kartu.

\`HomeScreen\` sengaja tidak mengenal \`NavController\`. Ia hanya melaporkan "kartu ditekan", sehingga layar itu bisa ditampilkan di \`@Preview\` tanpa navigasi sama sekali. Hampir setiap layar dan komponen WaktuKu punya pratinjau sendiri.`
    },
    {
      nama: 'WaktuKu: keputusan soal dynamic color',
      isi: `\`WaktuKuTheme\` memang menyediakan parameter \`dynamicColor\`, tetapi nilai bawaannya \`false\`. Alasannya tertulis di komentar: dynamic color (Android 12 ke atas) mengganti **semua** warna dengan warna wallpaper HP, sehingga WaktuKu tampil berbeda di setiap HP dan identitas warnanya hilang. Parameternya tetap ada supaya kelak bisa dijadikan pilihan "ikuti warna wallpaper" di layar Pengaturan.

Ini contoh bahwa Material 3 tidak harus diterima utuh: fitur dynamic color layak dipakai, tetapi keputusan akhirnya tetap soal desain aplikasimu.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memanggil jaringan, menulis berkas, atau mengubah variabel luar di dalam fungsi composable.',
      kenapa: 'Compose boleh menjalankan ulang composable kapan saja dan sesering apa pun, dan ia tidak menjanjikan berapa kali. Efek samping di dalamnya jadi terjadi berulang tanpa bisa diramalkan, sehingga sepuluh ketikan pengguna bisa mengirim belasan permintaan jaringan.',
      benar: 'Taruh efek samping di tempat yang disediakan seperti LaunchedEffect atau di lapisan ViewModel, dan biarkan composable murni menggambarkan tampilan.'
    },
    {
      salah: 'Mengira urutan modifier tidak berpengaruh selama semua modifier yang dibutuhkan ada.',
      kenapa: 'Modifier bekerja berurutan dari luar ke dalam, sehingga padding sebelum background membuat warna mengisi bagian dalam saja, sedangkan background sebelum padding membuat warna mencakup jarak itu juga. Hasilnya terlihat sangat berbeda meski kodenya hampir sama.',
      benar: 'Baca rantai modifier sebagai lapisan dari luar ke dalam, dan ingat bahwa yang ditulis lebih awal berada lebih luar.'
    },
    {
      salah: 'Menganggap perubahan satu keadaan menjalankan ulang seluruh layar.',
      kenapa: 'Compose hanya menjalankan ulang composable yang benar-benar membaca keadaan itu, dan bahkan melewati composable yang parameternya tidak berubah. Anggapan sebaliknya membuat orang mengoptimalkan hal yang tidak perlu, atau takut memecah UI menjadi banyak composable kecil.',
      benar: 'Pecah UI menjadi composable kecil yang masing-masing membaca sesedikit mungkin keadaan, karena itu justru mempersempit cakupan recomposition.'
    },
    {
      salah: 'Menyimpan salinan data di beberapa tempat lalu memperbaruinya satu per satu.',
      kenapa: 'Itu membawa kembali kesalahan khas cara imperatif, yaitu tampilan tidak sesuai data ketika ada satu pembaruan yang terlewat. Kesalahan semacam itu tidak bisa ditangkap compiler karena logikanya sendiri benar.',
      benar: 'Simpan satu sumber kebenaran dan biarkan setiap bagian tampilan membacanya langsung, sehingga tidak ada salinan yang bisa tertinggal.'
    },
    {
      salah: 'Menamai fungsi composable dengan huruf kecil di awal seperti fungsi biasa.',
      kenapa: 'Kebiasaan di Compose adalah menamainya dengan huruf besar di awal karena ia menggambarkan sesuatu, bukan melakukan sesuatu. Penamaan yang salah membuat pembaca sulit membedakan mana yang memancarkan UI dan mana yang menghitung nilai.',
      benar: 'Tulis nama composable seperti nama kelas, misalnya KartuMahasiswa dan bukan tampilkanKartuMahasiswa.'
    }
  ],

  analogi: `Bayangkan kamu mengatur **papan pengumuman jadwal kuliah** di lobi jurusan.

**Cara imperatif** adalah papan yang ditulis dengan spidol. Ketika jadwal berubah, kamu **berjalan ke papan itu dan menghapus baris yang berubah**, lalu menulis ulang.

Cara ini bekerja. Tetapi perhatikan apa yang menjadi tanggung jawabmu: **kamu harus ingat**.

Dan ketika nama dosen yang sama muncul di **tiga baris berbeda**, kamu harus ingat menghapus **ketiganya**.

Lupa satu, dan papan itu kini mengumumkan **dua hal yang bertentangan** pada saat yang sama. Mahasiswa yang membacanya tidak tahu mana yang benar.

Yang paling menjengkelkan: **tidak ada yang bisa memperingatkanmu**. Papannya tidak rusak. Spidolnya tidak rusak. Kamu cuma **tidak berjalan ke sana** untuk satu baris.

**Cara deklaratif** adalah papan yang **terhubung ke basis data jadwal**, dan menampilkan isinya.

Kamu tidak lagi menulis di papan. Kamu **mengubah datanya**, dan papan itu menggambar ulang dirinya.

Sekarang **mustahil** papan menunjukkan dua nama dosen berbeda — karena ketiga baris itu **membaca kolom yang sama**. Tidak ada salinan yang bisa tertinggal.

Sekarang perhatikan **harga** yang dibayar, karena ini yang menjelaskan aturan-aturannya.

Papan itu harus **menggambar ulang dirinya** setiap kali data berubah — mungkin puluhan kali sehari.

Jadi bayangkan kalau proses menggambar ulang itu **mengirim SMS ke seluruh mahasiswa**. Satu perubahan kecil, dan ratusan orang menerima pesan.

Itulah kenapa **efek samping dilarang di dalam composable**. Menggambar boleh dilakukan berkali-kali; **mengirim SMS tidak**.

Terakhir, **urutan modifier**.

Bayangkan membungkus kado. Kalau kamu **memberi bantalan busa dulu**, lalu membungkus dengan kertas kado, maka **kertasnya menutupi busa** — bungkusannya jadi besar.

Kalau kamu **membungkus kertas kado dulu**, lalu memberi bantalan busa di luarnya, maka **busanya yang terlihat**.

Bahan yang sama. Urutan berbeda. **Hasil yang sama sekali berbeda.**

Dan yang kamu pasang **lebih dulu** berakhir berada **lebih dalam**.`,

  latihan: [
    'Jelaskan perbedaan antarmuka imperatif dan deklaratif, dan sebutkan jenis bug yang hanya mungkin terjadi pada yang pertama.',
    'Sebutkan empat sifat fungsi composable, dan jelaskan kenapa bebas efek samping bukan sekadar anjuran gaya.',
    'Jelaskan apa itu recomposition, dan jelaskan kenapa memecah UI menjadi banyak composable kecil justru menguntungkan.',
    'Jelaskan kenapa urutan modifier berpengaruh, lalu ramalkan tampilan dari padding lalu background dibanding sebaliknya.',
    'Sebutkan tiga tata letak dasar Compose beserta cara menyusunnya masing-masing.',
    'Tulis composable bernama KartuBuku yang menampilkan judul, penulis, dan tahun terbit dalam sebuah Card.',
    'Jelaskan apa gunanya anotasi Preview dan kenapa ia menghemat waktu lebih banyak daripada yang terlihat.'
  ]
});

TOPICS.push({
  id: 'mobile-state',
  judul: 'State, Hoisting & ViewModel',
  kategori: 'mobile',
  tag: ['state', 'remember', 'state hoisting', 'ViewModel', 'unidirectional', 'LazyColumn'],
  ringkas: 'Di mana keadaan disimpan menentukan komponen mana yang bisa dipakai ulang — dan mana yang tidak.',

  fungsi: `**Menentukan di mana keadaan disimpan — dan itu menentukan komponen mana yang bisa dipakai ulang.**

Terpakai di:

- **Membuat komponen yang bisa dipakai ulang** di banyak layar
- **Menjaga data saat layar diputar** — masalah klasik Android
- **Daftar panjang** — LazyColumn dan pentingnya key yang stabil
- **Memanggil API** — dari ViewModel, bukan dari UI

Kaidah yang paling menentukan: **naikkan keadaan ke pemanggil**.

Komponen yang menyimpan keadaannya sendiri tidak bisa diberi nilai awal, tidak bisa dikendalikan dari luar, dan tidak bisa diuji tanpa menjalankan seluruh antarmuka. Ia bekerja, tetapi buntu.

Dan satu hal yang sering merusak diam-diam: **items tanpa key** membuat keadaan seperti "sudah dicentang" berpindah ke butir yang salah saat ada penyisipan.`,

  feynman: {
    inti: `Bayangkan **kelas dengan papan tulis**.

Variabel biasa di dalam composable itu seperti **tulisan kapur**: setiap kali papan digambar ulang, tulisannya terhapus. \`remember\` itu seperti **menyalin ke buku catatan**, sehingga nilainya selamat walaupun papan dihapus.

**State hoisting** berarti murid tidak menyimpan nilainya sendiri. Ia hanya menampilkan nilai yang diberikan guru, dan **mengangkat tangan** bila ingin mengubah sesuatu. Gurulah yang memutuskan. Karena tidak menyimpan apa-apa, murid seperti itu bisa dipindah ke kelas mana pun: nilai turun, tangan naik.

**ViewModel** itu wali kelas yang memegang buku nilai seluruh kelas. Saat kelas pindah ruangan (layar diputar), wali kelasnya ikut pindah membawa buku nilai itu.`,
    istilah: [
      { awam: 'tulisan kapur yang terhapus saat papan digambar ulang', teknis: 'variabel biasa di dalam composable' },
      { awam: 'buku catatan yang tidak ikut terhapus', teknis: '\`remember { mutableStateOf(...) }\`' },
      { awam: 'murid yang menampilkan nilai dari guru', teknis: 'composable stateless (state hoisting)' },
      { awam: 'nilai turun, tangan naik', teknis: 'value down, events up (aliran data satu arah)' },
      { awam: 'wali kelas pemegang buku nilai', teknis: '\`ViewModel\` yang memancarkan \`StateFlow\`' },
      { awam: 'absen yang hanya memanggil murid yang terlihat', teknis: '\`LazyColumn\`' },
      { awam: 'nomor induk murid', teknis: '\`key\` yang stabil pada \`items\`' }
    ],
    uji: [
      'Kenapa composable yang stateless lebih mudah dipakai ulang dan ditampilkan di Preview?',
      'Kenapa "memuat, data, galat" sebaiknya satu tipe tertutup, bukan tiga variabel?',
      'Apa yang bisa salah bila daftar di LazyColumn tidak memakai key yang stabil?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya layar dengan daftar panjang yang mulus, keadaan yang bertahan saat layar diputar, dan komponen yang bisa dipakai ulang.`,
    alat: [
      'Android Studio',
      'Emulator'
    ],
    langkah: [
      { judul: 'Buktikan perlunya remember',
        isi: `Buat penghitung dengan \`mutableStateOf\` **tanpa** \`remember\`.

Tekan tombolnya — angkanya tidak pernah bertambah, karena nilainya dibuat ulang tiap recomposition.

Tambahkan \`remember\` dan coba lagi. Melihat kegagalannya lebih dulu membuat perbaikannya masuk akal.` },
      { judul: 'Buktikan perlunya rememberSaveable',
        isi: `Dengan \`remember\` saja, putar layar emulator. Angkanya **kembali ke nol**.

Ganti dengan \`rememberSaveable\` dan putar lagi. Sekarang bertahan.

Ini masalah Android yang paling sering ditemui pemula.` },
      { judul: 'Naikkan keadaannya',
        isi: `Ubah komponenmu menjadi stateless: terima **nilai** sebagai parameter dan **fungsi peristiwa** sebagai parameter.

Sekarang pemanggilnya bisa memberi nilai awal, mengendalikannya, dan mengujinya tanpa menjalankan UI.

Naikkan hanya sampai leluhur bersama terendah dari yang membutuhkannya — lebih tinggi berarti parameter numpang lewat.` },
      { judul: 'Pindahkan keadaan layar ke ViewModel',
        isi: `Buat ViewModel dengan \`StateFlow\`, lalu kumpulkan di UI dengan \`collectAsStateWithLifecycle\`.

Aturan yang tidak boleh dilanggar: **ViewModel tidak boleh mengenal Context atau View**. Kalau ia mengenalnya, ia tidak bisa diuji tanpa perangkat dan bisa menahan Activity yang sudah mati.` },
      { judul: 'Pakai LazyColumn dengan key stabil',
        isi: `Untuk daftar panjang, \`LazyColumn\` hanya menyusun butir yang terlihat.

Sertakan \`key = { it.id }\` pada \`items\`.

Buktikan pentingnya: sisipkan butir baru di paling depan tanpa key, dan perhatikan keadaan centang berpindah ke butir yang salah.` },
      { judul: 'Gambarkan keadaan layar sebagai satu tipe tertutup',
        isi: `Alih-alih tiga variabel terpisah untuk memuat, data, dan galat, buat satu \`sealed interface\` dengan tiga kemungkinan.

Tiga variabel memberi delapan kombinasi dan hanya tiga yang berarti. Satu tipe tertutup membuat keadaan mustahil **tidak bisa diwakili**.` },
      { judul: 'Panggil jaringan dari ViewModel',
        isi: `Pakai \`viewModelScope.launch\` dan tangani ketiga keadaannya: sedang memuat, berhasil, gagal.

Uji dengan mematikan jaringan emulator. Aplikasimu harus menampilkan pesan yang jelas, bukan layar kosong atau berhenti.` }
    ],
    cek: [
      'Penghitungmu bertahan saat layar diputar',
      'Komponenmu bisa dipratinjau dalam beberapa keadaan berbeda tanpa dijalankan',
      'Aplikasimu menampilkan pesan jelas saat jaringan dimatikan'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa keadaan dinaikkan',

  konsep: `
Pada UI deklaratif, **keadaan** (*state*) adalah satu-satunya hal yang bisa berubah. Tampilan cuma **akibat**.

Karena itu pertanyaan terpenting dalam merancang layar Compose bukan *"komponennya apa saja?"*, melainkan **"keadaan apa yang ada, dan siapa yang memilikinya?"**

**Keadaan di dalam composable**

Composable dijalankan ulang berkali-kali. Variabel biasa **akan hilang** setiap kali itu terjadi.

Karena itu keadaan harus **diingat** melewati recomposition:

- \`remember { }\` — nilainya bertahan melewati recomposition
- \`mutableStateOf()\` — perubahan nilainya **memicu** recomposition
- \`rememberSaveable { }\` — juga bertahan melewati **perubahan konfigurasi**, misalnya layar diputar

Ketiganya menjawab pertanyaan berbeda, dan sering tertukar:

- \`remember\` saja → bertahan saat recomposition, **hilang saat layar diputar**
- \`mutableStateOf\` saja → memicu recomposition, tetapi **direset tiap kali dijalankan ulang**

Keduanya hampir selalu dipakai **bersama**.

**State hoisting**

Gagasan terpentingnya: **naikkan keadaan ke pemanggil**.

Sebuah composable menjadi **stateless** ketika ia tidak menyimpan keadaannya sendiri, melainkan menerima:

- **nilai** sebagai parameter — apa yang harus ditampilkan
- **fungsi peristiwa** sebagai parameter — apa yang harus dipanggil saat pengguna berbuat sesuatu

Pola ini disebut **value down, events up**.

**Kenapa ini penting** — dan ini yang membedakan komponen yang bisa dipakai ulang dari yang tidak:

Composable yang menyimpan keadaannya sendiri **hanya bisa dipakai satu cara**. Ia tidak bisa dikendalikan dari luar, tidak bisa diberi nilai awal yang berbeda, dan **tidak bisa diuji tanpa menjalankan seluruh UI**.

Composable stateless bisa **dipakai ulang di mana saja**, karena pemanggilnya yang menentukan perilakunya.

**Aliran data satu arah**

Akibat langsung dari hoisting: data mengalir **turun**, peristiwa mengalir **naik**.

Tidak ada komponen yang mengubah keadaan milik komponen lain. Ketika terjadi bug, kamu **selalu tahu ke mana harus melihat**: ke pemilik keadaannya.

Bandingkan dengan sistem dua arah, di mana keadaan bisa diubah dari mana saja — di situ melacak *"siapa yang mengubah nilai ini?"* bisa memakan berjam-jam.

**ViewModel**

Keadaan yang harus **bertahan lebih lama daripada layar** ditaruh di \`ViewModel\`.

Ia bertahan melewati **perubahan konfigurasi** — layar diputar, bahasa diganti, mode gelap dinyalakan — karena ia **tidak dimiliki Activity**, melainkan dimiliki cakupan yang lebih panjang umurnya.

Pembagian tanggung jawab yang lazim:

- **UI (composable)** — menggambar, dan meneruskan peristiwa
- **ViewModel** — menyimpan keadaan layar dan logika penyajian
- **Repository** — memutuskan data diambil dari jaringan atau simpanan lokal
- **Data source** — benar-benar mengambilnya

**Aturan yang tidak boleh dilanggar**: ViewModel **tidak boleh** mengenal komponen Android seperti \`Context\` atau \`View\`. Kalau ia mengenalnya, ia **tidak bisa diuji tanpa perangkat** — dan itu membatalkan sebagian besar gunanya.

**Lazy layouts**

\`Column\` biasa **menyusun semua anaknya sekaligus**, termasuk yang berada di luar layar. Untuk seribu butir, itu berarti seribu komponen dibuat padahal cuma sepuluh yang terlihat.

\`LazyColumn\` dan \`LazyRow\` hanya menyusun **yang terlihat**, dan **memakai ulang** komponen saat digulir.

Bedanya bukan soal kerapian — ia soal apakah aplikasinya **bisa dipakai sama sekali** pada daftar panjang.

**Kunci pada daftar**

Saat memakai \`items()\`, sertakan \`key\` yang **stabil dan unik**:

- Tanpa \`key\`, Compose mengenali butir berdasarkan **posisinya**
- Dengan \`key\`, ia mengenali berdasarkan **identitasnya**

Bedanya terasa saat butir **disisipkan di tengah** atau **dihapus**: tanpa key, seluruh butir setelahnya dianggap berubah dan digambar ulang — dan keadaan seperti "sudah dicentang" bisa **berpindah ke butir yang salah**.

**Networking**

Panggilan jaringan **tidak boleh** dilakukan di dalam composable. Ia ditempatkan di ViewModel, dijalankan dalam **coroutine**, dan hasilnya diserahkan sebagai keadaan.

Keadaan layar biasanya digambarkan sebagai **satu tipe tertutup**: sedang memuat, berhasil dengan data, atau gagal dengan pesan.

Menyimpannya sebagai **satu nilai** — bukan tiga variabel terpisah — membuat keadaan mustahil seperti *"sedang memuat DAN gagal sekaligus"* **tidak bisa diwakili sama sekali**.
`,

  logicSyntax: [
    {
      bahasa: 'kotlin',
      kode: '// STATE HOISTING: kenapa keadaan dinaikkan ke pemanggil\n//\n// SEBELUM -- menyimpan keadaannya sendiri:\n@Composable\nfun KotakCentang() {\n    var dicentang by remember { mutableStateOf(false) }\n    Checkbox(\n        checked = dicentang,\n        onCheckedChange = { dicentang = it }\n    )\n}\n// Masalahnya: pemanggil TIDAK BISA apa-apa.\n//   - tidak bisa memberi nilai awal\n//   - tidak bisa tahu nilainya sekarang\n//   - tidak bisa mengubahnya dari luar\n//   - tidak bisa diuji tanpa menjalankan UI\n\n// SESUDAH -- stateless, keadaan dinaikkan:\n@Composable\nfun KotakCentang(\n    dicentang: Boolean,              // NILAI turun\n    onUbah: (Boolean) -> Unit        // PERISTIWA naik\n) {\n    Checkbox(checked = dicentang, onCheckedChange = onUbah)\n}\n// Sekarang pemanggil yang menentukan. Komponen yang sama\n// bisa dipakai untuk seratus keperluan berbeda.',
      penjelasan: `
State hoisting terlihat seperti menambah pekerjaan — kamu memindahkan sesuatu keluar, lalu harus meneruskannya masuk lagi. Tetapi yang didapat jauh lebih besar daripada yang dikorbankan.

Mulai dari pertanyaan sederhana: **apa yang bisa dilakukan pemanggil** terhadap versi pertama?

Jawabannya: **tidak ada.** Ia bisa menampilkannya, dan itu saja.

Ia tidak bisa menentukan nilai awalnya. Tidak bisa mengetahui nilainya sekarang. Tidak bisa mengubahnya — misalnya untuk tombol *"pilih semua"*. Tidak bisa menyimpannya. Tidak bisa mengujinya tanpa menjalankan seluruh antarmuka.

Komponen itu **bekerja**, tetapi ia **buntu**.

Sekarang perhatikan apa yang terjadi ketika keadaannya dinaikkan. Komponennya menjadi **fungsi murni dari parameternya** — beri nilai yang sama, dapat tampilan yang sama, selalu.

Dan dari situ semuanya mengikuti:

- **Bisa diuji** — panggil dengan \`true\`, periksa hasilnya. Tidak perlu perangkat.
- **Bisa dipakai ulang** — satu komponen melayani daftar tugas, formulir persetujuan, dan pengaturan.
- **Bisa dikendalikan** — tombol "pilih semua" tinggal mengubah keadaan di pemilik.
- **Bisa dipratinjau** dalam berbagai keadaan sekaligus, tanpa mengklik apa pun.

Sekarang bagian yang lebih dalam, dan ini yang membuat hoisting **bukan sekadar trik**.

Ketika setiap komponen stateless, maka pada setiap saat **hanya ada satu tempat** yang menyimpan kebenaran untuk sebuah nilai. Data mengalir **turun** dari sana; peristiwa mengalir **naik** ke sana.

Akibatnya, pertanyaan **"kenapa nilai ini salah?"** selalu punya jawaban yang bisa dilacak: **lihat pemiliknya**. Tidak ada kemungkinan komponen lain diam-diam mengubahnya, karena tidak ada komponen lain yang **memilikinya**.

Bandingkan dengan keadaan yang tersebar di sepuluh komponen, masing-masing bisa mengubah miliknya sendiri dan saling memberi tahu. Di situ pertanyaan yang sama bisa memakan berjam-jam.

Ada satu kaidah praktis untuk memutuskan **seberapa tinggi** keadaan harus dinaikkan: **naikkan sampai ke leluhur bersama terendah dari semua composable yang membutuhkannya.**

Lebih rendah dari itu, ada yang tidak bisa mengaksesnya. Lebih tinggi dari itu, kamu meneruskan parameter melewati komponen yang **tidak peduli** — dan itu membuat komponen perantara ikut berubah setiap kali nilainya berubah.
`
    }
  ],

  kode: {
    kotlin: String.raw`// ============================================
// State, hoisting, ViewModel, dan Lazy layouts
//
// CATATAN: Kotlin tidak terpasang di komputer ini,
// jadi kode ini tidak dijalankan. Blok Output berasal
// dari versi Python di tab sebelah, yang memodelkan
// mekanismenya dan benar-benar dijalankan.
// ============================================

// --------------------------------------------
// 1. remember + mutableStateOf
// --------------------------------------------
@Composable
fun Penghitung() {
    // remember       -> nilainya bertahan melewati recomposition
    // mutableStateOf -> perubahannya MEMICU recomposition
    var jumlah by remember { mutableStateOf(0) }

    Column {
        Text(text = "Jumlah: $jumlah")
        Button(onClick = { jumlah++ }) {
            Text(text = "Tambah")
        }
    }
}

// Kalau 'remember' dihapus: nilai kembali 0 tiap recomposition.
// Kalau 'mutableStateOf' diganti nilai biasa: nilainya berubah
// tapi UI TIDAK pernah tahu, jadi tampilannya tidak diperbarui.
// Keduanya hampir selalu dipakai BERSAMA.

// --------------------------------------------
// 2. rememberSaveable: bertahan saat layar diputar
// --------------------------------------------
@Composable
fun PenghitungAman() {
    var jumlah by rememberSaveable { mutableStateOf(0) }
    Text(text = "Jumlah: $jumlah")
}

// --------------------------------------------
// 3. STATE HOISTING
// --------------------------------------------

// Stateless: menerima nilai, memancarkan peristiwa
@Composable
fun BarisTugas(
    judul: String,
    selesai: Boolean,                 // NILAI turun
    onUbah: (Boolean) -> Unit         // PERISTIWA naik
) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Checkbox(checked = selesai, onCheckedChange = onUbah)
        Spacer(modifier = Modifier.width(8.dp))
        Text(
            text = judul,
            textDecoration = if (selesai) TextDecoration.LineThrough
                             else TextDecoration.None
        )
    }
}

// Pemilik keadaan
@Composable
fun DaftarTugas(viewModel: TugasViewModel = viewModel()) {
    val keadaan by viewModel.keadaan.collectAsStateWithLifecycle()

    when (val k = keadaan) {
        is KeadaanTugas.Memuat -> CircularProgressIndicator()
        // Catatan: sengaja ditulis dengan penggabungan, bukan
        // interpolasi bertanda dolar-kurung-kurawal. Berkas materi
        // ini disimpan di dalam String.raw JavaScript, dan
        // String.raw TETAP memproses interpolasi semacam itu --
        // ia hanya menonaktifkan escape sequence.
        is KeadaanTugas.Gagal  -> Text(text = "Gagal: " + k.pesan)
        is KeadaanTugas.Berhasil -> {
            LazyColumn {
                items(
                    items = k.daftar,
                    key = { tugas -> tugas.id }   // KUNCI STABIL
                ) { tugas ->
                    BarisTugas(
                        judul = tugas.judul,
                        selesai = tugas.selesai,
                        onUbah = { viewModel.ubahSelesai(tugas.id, it) }
                    )
                }
            }
        }
    }
}

// --------------------------------------------
// 4. Keadaan layar sebagai SATU tipe tertutup
// --------------------------------------------
sealed interface KeadaanTugas {
    object Memuat : KeadaanTugas
    data class Berhasil(val daftar: List<Tugas>) : KeadaanTugas
    data class Gagal(val pesan: String) : KeadaanTugas
}

// Karena ketiganya satu nilai, keadaan mustahil seperti
// "sedang memuat DAN gagal sekaligus" TIDAK BISA diwakili.

// --------------------------------------------
// 5. ViewModel: tidak mengenal Android sama sekali
// --------------------------------------------
class TugasViewModel(
    private val repo: TugasRepository
) : ViewModel() {

    private val _keadaan = MutableStateFlow<KeadaanTugas>(
        KeadaanTugas.Memuat
    )
    val keadaan: StateFlow<KeadaanTugas> = _keadaan.asStateFlow()

    init {
        muat()
    }

    fun muat() {
        viewModelScope.launch {          // jaringan di sini, BUKAN di UI
            _keadaan.value = KeadaanTugas.Memuat
            _keadaan.value = try {
                KeadaanTugas.Berhasil(repo.ambilSemua())
            } catch (e: Exception) {
                KeadaanTugas.Gagal(e.message ?: "kesalahan tidak dikenal")
            }
        }
    }

    fun ubahSelesai(id: Int, selesai: Boolean) {
        viewModelScope.launch { repo.perbarui(id, selesai) }
    }
}

// Perhatikan: tidak ada Context, tidak ada View, tidak ada
// referensi ke kelas Android mana pun. Karena itu ViewModel
// ini bisa diuji dengan JUnit biasa, tanpa perangkat.`,

    python: String.raw`# ============================================
# MODEL mekanisme state Compose, dengan Python
#
# Kotlin tidak terpasang, jadi kode Compose di tab
# sebelah tidak bisa dijalankan. Berkas ini menirukan
# mekanismenya supaya bisa dibuktikan.
# ============================================


# --------------------------------------------
# 1. Kenapa 'remember' dibutuhkan
# --------------------------------------------
class TanpaRemember:
    """Variabel biasa: direset tiap kali composable dijalankan ulang."""
    def jalankan(self):
        jumlah = 0          # dibuat ulang SETIAP KALI
        jumlah += 1
        return jumlah


class DenganRemember:
    """remember { }: nilainya bertahan melewati recomposition."""
    def __init__(self):
        self._ingatan = {}

    def jalankan(self, kunci="jumlah"):
        if kunci not in self._ingatan:
            self._ingatan[kunci] = 0        # hanya sekali
        self._ingatan[kunci] += 1
        return self._ingatan[kunci]


print("--- kenapa 'remember' dibutuhkan ---")
a, b = TanpaRemember(), DenganRemember()
print("  " + "recomposition ke-".ljust(20) + "tanpa remember".rjust(16) +
      "dengan remember".rjust(17))
for i in range(1, 5):
    print("  " + str(i).ljust(20) + str(a.jalankan()).rjust(16) +
          str(b.jalankan()).rjust(17))

print("")
print("  Tanpa remember, nilainya SELALU kembali ke awal --")
print("  karena composable dijalankan ulang dari nol.")


# --------------------------------------------
# 2. remember vs mutableStateOf: menjawab hal BERBEDA
# --------------------------------------------
print("")
print("--- remember vs mutableStateOf ---")
BEDA = [
    ("remember saja",
     "bertahan melewati recomposition",
     "perubahan TIDAK memicu gambar ulang"),
    ("mutableStateOf saja",
     "perubahan memicu gambar ulang",
     "nilainya DIRESET tiap recomposition"),
    ("keduanya bersama",
     "bertahan DAN memicu gambar ulang",
     "-"),
    ("rememberSaveable",
     "juga bertahan saat layar DIPUTAR",
     "-"),
]
print("  " + "cara".ljust(22) + "yang didapat".ljust(36) + "yang HILANG")
for cara, dapat, hilang in BEDA:
    print("  " + cara.ljust(22) + dapat.ljust(36) + hilang)


# --------------------------------------------
# 3. State hoisting: apa yang BISA dilakukan pemanggil
# --------------------------------------------
class KotakCentangStateful:
    """Menyimpan keadaannya sendiri -- pemanggil tidak bisa apa-apa."""
    def __init__(self):
        self._dicentang = False

    def klik(self):
        self._dicentang = not self._dicentang


class KotakCentangStateless:
    """Menerima nilai, memancarkan peristiwa."""
    def gambar(self, dicentang, on_ubah):
        return {"tampilan": "[x]" if dicentang else "[ ]",
                "on_ubah": on_ubah}


print("")
print("--- state hoisting: apa yang bisa dilakukan PEMANGGIL? ---")
KEMAMPUAN = [
    ("Memberi nilai awal",              False, True),
    ("Mengetahui nilainya sekarang",    False, True),
    ("Mengubahnya dari luar",           False, True),
    ("Menyimpan nilainya",              False, True),
    ("Menguji tanpa menjalankan UI",    False, True),
    ("Pratinjau berbagai keadaan",      False, True),
]
print("  " + "kemampuan".ljust(34) + "stateful".rjust(10) +
      "stateless".rjust(12))
for nama, sf, sl in KEMAMPUAN:
    print("  " + nama.ljust(34) + ("bisa" if sf else "TIDAK").rjust(10) +
          ("bisa" if sl else "tidak").rjust(12))

print("")
print("  Komponen stateful BEKERJA, tapi ia BUNTU.")
print("  Setelah keadaannya dinaikkan, ia jadi fungsi murni dari")
print("  parameternya -- dan semua kemampuan di atas mengikuti.")


# --------------------------------------------
# 4. Aliran satu arah: satu pemilik per nilai
# --------------------------------------------
class Pemilik:
    """Satu tempat menyimpan kebenaran. Data turun, peristiwa naik."""
    def __init__(self, tugas):
        self.tugas = list(tugas)
        self.jejak = []

    def data_untuk(self, i):
        return self.tugas[i]                      # NILAI turun

    def on_ubah(self, i, selesai):                # PERISTIWA naik
        judul, _ = self.tugas[i]
        self.tugas[i] = (judul, selesai)
        self.jejak.append("baris %d -> %s" % (i, selesai))


p = Pemilik([("Baca bab 3", False), ("Kerjakan tugas SPK", False),
             ("Latihan Compose", True)])

kotak = KotakCentangStateless()
print("")
print("--- aliran data satu arah ---")
for i in range(len(p.tugas)):
    judul, selesai = p.data_untuk(i)
    hasil = kotak.gambar(selesai, lambda v, i=i: p.on_ubah(i, v))
    print("  " + hasil["tampilan"] + " " + judul)

print("")
print("  pengguna mencentang baris 0 dan 1:")
p.on_ubah(0, True)
p.on_ubah(1, True)
for i in range(len(p.tugas)):
    judul, selesai = p.data_untuk(i)
    print("  " + ("[x]" if selesai else "[ ]") + " " + judul)

print("")
print("  jejak perubahan: " + " | ".join(p.jejak))
print("")
print("  Tidak ada komponen yang mengubah keadaan milik komponen")
print("  lain. Kalau ada nilai yang salah, kamu SELALU tahu ke")
print("  mana harus melihat: ke pemiliknya.")


# --------------------------------------------
# 5. LazyColumn vs Column biasa
# --------------------------------------------
def column_biasa(jumlah_butir, terlihat):
    return jumlah_butir                    # semua disusun


def lazy_column(jumlah_butir, terlihat):
    return min(jumlah_butir, terlihat + 4)  # yang terlihat + sedikit cadangan


print("")
print("--- Column biasa vs LazyColumn ---")
print("  " + "butir dalam daftar".rjust(20) + "Column".rjust(10) +
      "LazyColumn".rjust(13) + "  hemat")
for n in [10, 100, 1000, 10000]:
    c = column_biasa(n, 10)
    l = lazy_column(n, 10)
    hemat = (1 - l / c) * 100
    print("  " + str(n).rjust(20) + str(c).rjust(10) + str(l).rjust(13) +
          ("  %.1f%%" % hemat))

print("")
print("  Column biasa menyusun SEMUA anaknya, termasuk yang")
print("  jauh di luar layar. Untuk 10.000 butir itu berarti")
print("  10.000 komponen dibuat padahal cuma 10 yang terlihat.")
print("")
print("  Bedanya bukan soal kerapian -- ia soal apakah")
print("  aplikasinya BISA DIPAKAI sama sekali.")


# --------------------------------------------
# 6. Kenapa daftar butuh 'key' yang stabil
# --------------------------------------------
def gambar_ulang_tanpa_key(lama, baru):
    """Tanpa key: butir dikenali dari POSISINYA."""
    n = max(len(lama), len(baru))
    berubah = []
    for i in range(n):
        l = lama[i] if i < len(lama) else None
        b = baru[i] if i < len(baru) else None
        if l != b:
            berubah.append(i)
    return berubah


def gambar_ulang_dengan_key(lama, baru):
    """Dengan key: butir dikenali dari IDENTITASNYA."""
    id_lama = {t[0] for t in lama}
    return [i for i, t in enumerate(baru) if t[0] not in id_lama]


LAMA = [(1, "Baca bab 3"), (2, "Tugas SPK"), (3, "Latihan Compose"),
        (4, "Rapat kelompok"), (5, "Kirim laporan")]
BARU = [(9, "Beli buku")] + LAMA          # butir baru DISISIPKAN di depan

print("")
print("--- kenapa daftar butuh key yang stabil ---")
print("  daftar lama: " + ", ".join(t[1] for t in LAMA))
print("  satu butir DISISIPKAN di posisi paling depan")
print("")
tanpa = gambar_ulang_tanpa_key(LAMA, BARU)
dengan = gambar_ulang_dengan_key(LAMA, BARU)
print("  tanpa key  : %d butir dianggap berubah -> posisi %s"
      % (len(tanpa), tanpa))
print("  dengan key : %d butir dianggap berubah -> posisi %s"
      % (len(dengan), dengan))

print("")
print("  Tanpa key, SELURUH butir setelah sisipan dianggap")
print("  berubah -- padahal isinya sama persis, cuma bergeser.")
print("")
print("  Akibatnya bukan cuma lambat: keadaan yang menempel pada")
print("  posisi -- misalnya 'sudah dicentang' atau posisi gulir")
print("  di dalam butir -- bisa BERPINDAH KE BUTIR YANG SALAH.")


# --------------------------------------------
# 7. Keadaan layar sebagai SATU nilai
# --------------------------------------------
print("")
print("--- kenapa keadaan layar disimpan sebagai SATU nilai ---")

print("  CARA BURUK: tiga variabel terpisah")
KOMBINASI = [
    (True,  None,  None,  "sedang memuat"),
    (False, "data", None, "berhasil"),
    (False, None,  "galat", "gagal"),
    (True,  "data", "galat", "MUSTAHIL -- tapi bisa terjadi!"),
    (False, None,  None,  "MUSTAHIL -- tidak jelas apa artinya"),
]
print("  " + "memuat".rjust(8) + "data".rjust(8) + "galat".rjust(8) +
      "   arti")
for memuat, data, galat, arti in KOMBINASI:
    print("  " + str(memuat).rjust(8) + str(data).rjust(8) +
          str(galat).rjust(8) + "   " + arti)

print("")
print("  Tiga variabel boolean/nullable memberi 8 kombinasi,")
print("  dan hanya 3 di antaranya yang punya arti.")
print("")
print("  CARA BAIK: satu tipe tertutup")
for k in ["Memuat", "Berhasil(daftar)", "Gagal(pesan)"]:
    print("      " + k)
print("")
print("  Hanya 3 kemungkinan, dan SEMUANYA punya arti.")
print("  Keadaan mustahil tidak bisa DIWAKILI sama sekali --")
print("  jadi tidak perlu diuji, dan tidak bisa terjadi.")`
  },

  output: `--- kenapa 'remember' dibutuhkan ---
  recomposition ke-     tanpa remember  dengan remember
  1                                  1                1
  2                                  1                2
  3                                  1                3
  4                                  1                4

  Tanpa remember, nilainya SELALU kembali ke awal --
  karena composable dijalankan ulang dari nol.

--- remember vs mutableStateOf ---
  cara                  yang didapat                        yang HILANG
  remember saja         bertahan melewati recomposition     perubahan TIDAK memicu gambar ulang
  mutableStateOf saja   perubahan memicu gambar ulang       nilainya DIRESET tiap recomposition
  keduanya bersama      bertahan DAN memicu gambar ulang    -
  rememberSaveable      juga bertahan saat layar DIPUTAR    -

--- state hoisting: apa yang bisa dilakukan PEMANGGIL? ---
  kemampuan                           stateful   stateless
  Memberi nilai awal                     TIDAK        bisa
  Mengetahui nilainya sekarang           TIDAK        bisa
  Mengubahnya dari luar                  TIDAK        bisa
  Menyimpan nilainya                     TIDAK        bisa
  Menguji tanpa menjalankan UI           TIDAK        bisa
  Pratinjau berbagai keadaan             TIDAK        bisa

  Komponen stateful BEKERJA, tapi ia BUNTU.
  Setelah keadaannya dinaikkan, ia jadi fungsi murni dari
  parameternya -- dan semua kemampuan di atas mengikuti.

--- aliran data satu arah ---
  [ ] Baca bab 3
  [ ] Kerjakan tugas SPK
  [x] Latihan Compose

  pengguna mencentang baris 0 dan 1:
  [x] Baca bab 3
  [x] Kerjakan tugas SPK
  [x] Latihan Compose

  jejak perubahan: baris 0 -> True | baris 1 -> True

  Tidak ada komponen yang mengubah keadaan milik komponen
  lain. Kalau ada nilai yang salah, kamu SELALU tahu ke
  mana harus melihat: ke pemiliknya.

--- Column biasa vs LazyColumn ---
    butir dalam daftar    Column   LazyColumn  hemat
                    10        10           10  0.0%
                   100       100           14  86.0%
                  1000      1000           14  98.6%
                 10000     10000           14  99.9%

  Column biasa menyusun SEMUA anaknya, termasuk yang
  jauh di luar layar. Untuk 10.000 butir itu berarti
  10.000 komponen dibuat padahal cuma 10 yang terlihat.

  Bedanya bukan soal kerapian -- ia soal apakah
  aplikasinya BISA DIPAKAI sama sekali.

--- kenapa daftar butuh key yang stabil ---
  daftar lama: Baca bab 3, Tugas SPK, Latihan Compose, Rapat kelompok, Kirim laporan
  satu butir DISISIPKAN di posisi paling depan

  tanpa key  : 6 butir dianggap berubah -> posisi [0, 1, 2, 3, 4, 5]
  dengan key : 1 butir dianggap berubah -> posisi [0]

  Tanpa key, SELURUH butir setelah sisipan dianggap
  berubah -- padahal isinya sama persis, cuma bergeser.

  Akibatnya bukan cuma lambat: keadaan yang menempel pada
  posisi -- misalnya 'sudah dicentang' atau posisi gulir
  di dalam butir -- bisa BERPINDAH KE BUTIR YANG SALAH.

--- kenapa keadaan layar disimpan sebagai SATU nilai ---
  CARA BURUK: tiga variabel terpisah
    memuat    data   galat   arti
      True    None    None   sedang memuat
     False    data    None   berhasil
     False    None   galat   gagal
      True    data   galat   MUSTAHIL -- tapi bisa terjadi!
     False    None    None   MUSTAHIL -- tidak jelas apa artinya

  Tiga variabel boolean/nullable memberi 8 kombinasi,
  dan hanya 3 di antaranya yang punya arti.

  CARA BAIK: satu tipe tertutup
      Memuat
      Berhasil(daftar)
      Gagal(pesan)

  Hanya 3 kemungkinan, dan SEMUANYA punya arti.
  Keadaan mustahil tidak bisa DIWAKILI sama sekali --
  jadi tidak perlu diuji, dan tidak bisa terjadi.`,

  proyek: [
    {
      nama: 'WaktuKu (proyek Compose kelompok, Semester 5)',
      isi: `Keadaan Beranda ditulis sebagai satu \`sealed interface HomeUiState\` dengan tiga kemungkinan: \`Loading\`, \`Success\`, dan \`Error\`. Komentar di \`TaskViewModel\` menegaskan polanya: tetap **satu** state, bukan banyak \`StateFlow\` terpisah. Daftar tugas dari Room diubah menjadi \`StateFlow\` dengan \`stateIn\` di \`viewModelScope\`, sehingga basis data tidak dibaca berkali-kali oleh beberapa pengamat.

Daftar tugasnya memakai \`LazyColumn\` dengan \`key = { task -> task.id }\`, dan \`TaskCard\` sepenuhnya stateless: nilai \`task\` turun, peristiwa seperti \`onToggleDone\` dan \`onDelete\` naik. \`AddTaskDialog\` juga hanya melapor lewat \`onConfirm(title, priority)\` dan \`onDismiss\`; yang menyimpan tugas tetap ViewModel.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai mutableStateOf tanpa membungkusnya dengan remember.',
      kenapa: 'Composable dijalankan ulang berkali-kali, dan tanpa remember nilainya dibuat ulang dari awal setiap kali. Penghitung akan selalu kembali ke nol dan pengguna melihat tampilan yang seolah tidak menanggapi apa pun.',
      benar: 'Pakai remember bersama mutableStateOf, dan gunakan rememberSaveable kalau nilainya juga harus bertahan saat layar diputar.'
    },
    {
      salah: 'Menyimpan keadaan di dalam composable yang seharusnya bisa dipakai ulang.',
      kenapa: 'Komponen yang memiliki keadaannya sendiri tidak bisa diberi nilai awal, tidak bisa dikendalikan dari luar, dan tidak bisa diuji tanpa menjalankan seluruh antarmuka. Ia bekerja, tetapi hanya untuk satu keperluan saja.',
      benar: 'Naikkan keadaannya ke pemanggil sehingga komponennya menerima nilai sebagai parameter dan memancarkan peristiwa lewat fungsi.'
    },
    {
      salah: 'Menaikkan keadaan terlalu tinggi, sampai ke composable paling atas.',
      kenapa: 'Parameter jadi harus diteruskan melewati banyak komponen yang tidak memedulikannya, dan komponen perantara itu ikut dijalankan ulang setiap kali nilainya berubah. Kodenya juga jadi penuh parameter yang cuma numpang lewat.',
      benar: 'Naikkan hanya sampai leluhur bersama terendah dari semua composable yang benar-benar membutuhkannya.'
    },
    {
      salah: 'Memakai Column biasa untuk daftar yang panjang.',
      kenapa: 'Column menyusun seluruh anaknya sekaligus, termasuk yang jauh di luar layar, sehingga daftar sepuluh ribu butir membuat sepuluh ribu komponen padahal cuma sepuluh yang terlihat. Aplikasinya menjadi lambat atau kehabisan memori.',
      benar: 'Pakai LazyColumn atau LazyRow, yang hanya menyusun butir yang terlihat dan memakai ulang komponen saat digulir.'
    },
    {
      salah: 'Memakai items pada LazyColumn tanpa menyertakan key yang stabil.',
      kenapa: 'Tanpa key, Compose mengenali butir berdasarkan posisinya, sehingga menyisipkan satu butir di depan membuat seluruh butir sesudahnya dianggap berubah. Selain lambat, keadaan yang menempel pada posisi seperti sudah dicentang bisa berpindah ke butir yang salah.',
      benar: 'Sertakan key berisi pengenal unik dan stabil dari datanya, misalnya id dari basis data, bukan indeks.'
    },
    {
      salah: 'Menyimpan keadaan layar sebagai beberapa variabel terpisah untuk memuat, data, dan galat.',
      kenapa: 'Tiga variabel memberi delapan kombinasi padahal hanya tiga yang punya arti, sehingga keadaan mustahil seperti sedang memuat sekaligus gagal bisa terjadi dan harus ditangani. Kode penanganannya jadi penuh pemeriksaan yang seharusnya tidak perlu ada.',
      benar: 'Gambarkan keadaan layar sebagai satu tipe tertutup dengan tiga kemungkinan, sehingga keadaan mustahil tidak bisa diwakili sama sekali.'
    },
    {
      salah: 'Menyimpan Context atau referensi View di dalam ViewModel.',
      kenapa: 'ViewModel bertahan lebih lama daripada Activity, sehingga menyimpan Context berisiko menahan Activity yang sudah mati dan menyebabkan kebocoran memori. Ia juga jadi tidak bisa diuji dengan JUnit biasa tanpa perangkat.',
      benar: 'Jaga ViewModel bebas dari kelas Android mana pun, dan serahkan kebutuhan Context ke lapisan repository atau ke UI.'
    }
  ],

  analogi: `Bayangkan **panitia acara jurusan** dan sebuah **daftar hadir**.

**Komponen yang menyimpan keadaannya sendiri** adalah panitia yang membawa **buku catatan pribadi** dan mencatat kehadiran di situ.

Ia bekerja. Tetapi coba minta sesuatu darinya:

*"Berapa yang sudah hadir?"* — ia harus membuka bukunya dan menghitung. *"Tandai semua hadir."* — kamu tidak bisa; itu bukunya. *"Cetak laporannya."* — datanya ada di bukunya, bukan di sistem.

Dan yang paling merepotkan: kalau ada **tiga panitia** dengan **tiga buku**, tidak ada yang tahu angka mana yang benar.

**State hoisting** adalah memindahkan daftar hadirnya ke **satu papan besar di depan ruangan**.

Sekarang panitia **tidak menyimpan apa-apa**. Ia melihat papan, dan kalau ada yang datang, ia **melapor** supaya papannya diperbarui.

Panitia mana pun bisa menggantikan panitia mana pun. Tidak ada lagi tiga versi kebenaran.

Dan ketika ada angka yang salah, pertanyaan *"siapa yang menulis ini?"* punya jawaban — karena **hanya papan itu yang bisa ditulisi**.

**ViewModel** adalah **papan itu diletakkan di ruang panitia**, bukan di ruang acara.

Kenapa? Karena ruang acaranya **dibongkar dan dipasang ulang** setiap kali tata letaknya berubah. Kalau papannya ada di sana, catatannya **hilang setiap kali meja digeser**.

Itulah yang terjadi saat layar ponsel diputar.

Dan **aturan bahwa ViewModel tidak boleh mengenal Context** adalah aturan bahwa papan itu **tidak boleh dipaku ke tembok ruang acara**. Kalau dipaku, ia ikut hancur saat ruangannya dibongkar — dan lebih buruk lagi, ia **menahan puing ruangan lama** menempel padanya.

Terakhir, **kenapa daftar butuh key**.

Bayangkan papan itu bertuliskan **nomor kursi**, bukan nama: *"kursi 1 hadir, kursi 2 hadir, kursi 3 belum."*

Lalu seseorang datang terlambat dan **duduk di kursi 1**, menggeser semua orang satu kursi ke belakang.

Sekarang papan itu **salah untuk semua orang**. Bukan karena datanya hilang, melainkan karena ia mencatat **posisi**, bukan **orang**.

Dengan **key**, papannya bertuliskan **nama**. Siapa pun boleh duduk di mana saja; catatannya tetap benar.`,

  latihan: [
    'Jelaskan apa yang dilakukan remember dan apa yang dilakukan mutableStateOf, dan apa yang terjadi kalau salah satunya dihilangkan.',
    'Jelaskan perbedaan remember dan rememberSaveable, dan sebutkan satu keadaan yang membedakan keduanya.',
    'Jelaskan apa itu state hoisting, dan sebutkan lima kemampuan yang didapat pemanggil setelah keadaan dinaikkan.',
    'Ubah composable Penghitung pada materi ini menjadi versi stateless, lalu tulis composable pemanggil yang memiliki keadaannya.',
    'Jelaskan kaidah seberapa tinggi keadaan sebaiknya dinaikkan, beserta akibat kalau terlalu rendah dan terlalu tinggi.',
    'Jelaskan perbedaan Column dan LazyColumn, dan hitung berapa komponen yang dibuat masing-masing untuk daftar 5000 butir dengan 12 butir terlihat.',
    'Jelaskan kenapa items pada LazyColumn perlu key yang stabil, dan sebutkan akibat yang lebih buruk daripada sekadar lambat.',
    'Jelaskan kenapa keadaan layar sebaiknya disimpan sebagai satu tipe tertutup, dan sebutkan berapa kombinasi mustahil yang muncul kalau dipakai tiga variabel terpisah.',
    'Jelaskan kenapa ViewModel tidak boleh menyimpan Context, dan sebutkan dua akibatnya.'
  ]
});

TOPICS.push({
  id: 'mobile-flutter',
  judul: 'Dart & Flutter',
  kategori: 'mobile',
  tag: ['Dart', 'Flutter', 'widget', 'StatelessWidget', 'StatefulWidget', 'setState'],
  ringkas: 'Gagasan yang sama dengan Compose, dijalankan dengan cara yang sama sekali berbeda.',

  fungsi: `**Membangun aplikasi untuk Android dan iOS sekaligus dengan satu kode.**

Terpakai di:

- **Tugas mata kuliah** pertemuan 9 sampai 16
- **Aplikasi lintas peron** — satu tim, dua peron
- **Purwarupa cepat** — hot reload sangat cepat
- **Memperluas keterampilan** — gagasannya sama dengan Compose, jadi berpindah tidak sulit

Perbedaan yang paling terasa dalam praktik: **Flutter menuntut \`setState\` dipanggil**, sementara Compose otomatis.

Lupa memanggilnya adalah kesalahan pemula yang paling sering: datanya berubah, layarnya tidak, dan **tidak ada galat apa pun**.

Dan satu hal yang membingungkan orang dari Compose: **Widget dan State dipisah dua kelas**, karena objek Widget dibuang dan dibuat ulang terus.`,

  feynman: {
    inti: `Bayangkan dua cara mendekorasi ruangan.

Compose seperti **menata perabot asli** yang sudah disediakan Android. Flutter seperti **pelukis yang menggambar sendiri seluruh ruangan di kanvas**, termasuk kursi dan tombolnya. Hasilnya sama persis di Android maupun iOS, tetapi tidak otomatis ikut berubah bila Android mengganti gaya perabotnya.

Di Flutter, **semuanya bingkai**. Jarak, perataan, dan susunan pun berupa widget yang membungkus widget lain.

\`StatefulWidget\` dipecah menjadi dua: **kartu nama** (widget, sering dibuat ulang dan tidak berubah) dan **isi dompet** (objek \`State\`, yang bertahan). \`setState\` itu seperti **membunyikan bel**: "ada yang berubah, lukis ulang". Kalau isi dompet berubah tetapi bel tidak dibunyikan, lukisannya tetap yang lama.`,
    istilah: [
      { awam: 'pelukis yang menggambar seluruh kanvas sendiri', teknis: 'mesin render Flutter, tidak memakai komponen bawaan sistem' },
      { awam: 'bingkai yang membungkus', teknis: 'widget tata letak: \`Padding\`, \`Center\`, \`Column\`' },
      { awam: 'kartu nama', teknis: 'kelas \`StatefulWidget\` (konfigurasi, tidak berubah)' },
      { awam: 'isi dompet', teknis: 'kelas \`State\` (keadaan yang bertahan)' },
      { awam: 'membunyikan bel', teknis: '\`setState()\`' },
      { awam: 'melukis ulang dalam sekejap saat kode disimpan', teknis: 'hot reload' },
      { awam: 'hanya melukis baris yang terlihat', teknis: '\`ListView.builder\`' }
    ],
    uji: [
      'Kenapa mengubah variabel tanpa setState tidak mengubah tampilan?',
      'Kenapa StatefulWidget dipisah menjadi dua kelas?',
      'Kenapa daftar panjang sebaiknya memakai ListView.builder?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya aplikasi Flutter yang berjalan dengan daftar dan keadaan, dan tahu perbedaan pentingnya dari Compose.`,
    alat: [
      'Flutter SDK',
      'Android Studio atau VS Code dengan ekstensi Flutter',
      'Emulator'
    ],
    langkah: [
      { judul: 'Pasang dan periksa lingkunganmu',
        isi: `Setelah memasang Flutter SDK, jalankan \`flutter doctor\`.

Ia memeriksa semua yang dibutuhkan dan memberi tahu apa yang kurang. Jangan lanjut sebelum semuanya hijau.

Lalu \`flutter create nama_proyek\` dan \`flutter run\`.` },
      { judul: 'Rasakan hot reload',
        isi: `Dengan aplikasi berjalan, ubah satu teks lalu simpan. Perubahannya muncul **dalam sepersekian detik** tanpa kehilangan keadaan.

Tekan \`r\` untuk hot reload, \`R\` untuk restart penuh.

Ini keunggulan Flutter yang paling langsung terasa.` },
      { judul: 'Buktikan perlunya setState',
        isi: `Buat penghitung, lalu ubah nilainya **tanpa** membungkus dengan \`setState\`.

Tekan tombolnya berkali-kali — angkanya tidak berubah di layar, padahal nilainya bertambah.

Tidak ada galat, tidak ada peringatan. Ini kesalahan pemula Flutter yang paling sering.` },
      { judul: 'Pahami kenapa dua kelas dipisah',
        isi: `Objek Widget di Flutter **dibuang dan dibuat ulang** setiap kali build berjalan.

Kalau keadaan disimpan di kelas Widget, ia ikut hilang. Karena itu ia ditaruh di kelas \`State\` yang dipegang kerangka kerja.

Coba simpan nilai di kelas Widget dan lihat sendiri ia tidak bertahan.` },
      { judul: 'Pakai ListView.builder untuk daftar panjang',
        isi: `\`ListView\` dengan \`children\` membangun semuanya sekaligus, sama seperti Column.

\`ListView.builder\` hanya membangun yang terlihat — padanan \`LazyColumn\` di Compose.

Sertakan \`key: ValueKey(item.id)\` dengan alasan yang sama seperti di Compose.` },
      { judul: 'Perhatikan pohon widget yang dalam',
        isi: `Di Flutter, **jarak pun berupa widget** — \`Padding\`, bukan properti.

Pohonmu akan jauh lebih dalam daripada Compose. Pakai fitur **Extract Widget** di editor untuk memecahnya jadi widget bernama.

Widget yang lebih kecil juga membangun ulang lebih sedikit.` },
      { judul: 'Bandingkan langsung dengan Compose',
        isi: `Buat aplikasi sederhana yang sama di kedua peron, lalu bandingkan:

cara memicu gambar ulang, cara mengatur tampilan, cara menangani daftar panjang, dan berapa baris kodenya.

Tabel perbandingan ini bagus untuk laporan, dan membuat kamu benar-benar memahami keduanya.` }
    ],
    cek: [
      'Perintah flutter doctor tidak melaporkan masalah',
      'Kamu sudah melihat sendiri penghitung yang tidak berubah karena lupa setState',
      'Daftar panjangmu memakai ListView.builder dengan key stabil'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa semuanya widget',

  konsep: `
**Flutter** memakai gagasan pokok yang **sama persis** dengan Compose: **UI deklaratif**, digambar ulang dari keadaan.

Yang berbeda adalah **caranya sampai ke layar** — dan perbedaan itu punya akibat yang nyata.

**Compose** memakai komponen **asli Android**. Aplikasinya terlihat seperti aplikasi Android karena **memang** memakai bahan Android.

**Flutter** **menggambar sendiri setiap piksel** lewat mesin grafisnya. Ia tidak memakai tombol bawaan sistem; ia **melukis tombol** yang terlihat seperti tombol.

Akibatnya:

- **Tampilannya identik** di Android dan iOS — bisa jadi keunggulan atau kekurangan
- **Tidak otomatis mengikuti** perubahan gaya sistem operasi
- **Satu kode** untuk Android, iOS, web, dan desktop

**Dart**

Bahasa Flutter. Beberapa hal yang perlu diketahui:

- **Bertipe kuat**, dengan **null safety** — \`String\` tidak boleh null, \`String?\` boleh
- \`final\` untuk nilai yang ditetapkan saat berjalan, \`const\` untuk yang **sudah diketahui saat kompilasi**
- \`async\` / \`await\` dengan \`Future\` untuk pekerjaan yang butuh waktu
- Parameter bernama dengan \`required\`, yang **sangat lazim** dipakai di Flutter karena konstruktor widget punya banyak parameter

**Semuanya adalah widget**

Di Compose, ada composable untuk isi dan \`Modifier\` untuk pengaturan.

Di Flutter, **pengaturan pun berupa widget**. Jarak bukan properti — ia widget bernama \`Padding\`. Perataan bukan properti — ia widget bernama \`Center\`.

Akibatnya pohon widget Flutter **jauh lebih dalam** daripada pohon Compose. Ini yang membuat pemula merasa Flutter "banyak sekali kurung kurawal".

Sisi baiknya: **hanya ada satu gagasan yang perlu dipelajari**. Semuanya widget, dan widget bisa disarangkan di mana saja.

**StatelessWidget dan StatefulWidget**

- **\`StatelessWidget\`** — tidak menyimpan keadaan. Tampilannya sepenuhnya ditentukan parameternya.
- **\`StatefulWidget\`** — menyimpan keadaan yang bisa berubah, disimpan di kelas \`State\` terpisah.

**Kenapa dipisah dua kelas?** Karena widget di Flutter **dibuang dan dibuat ulang terus-menerus**, sedangkan \`State\` **bertahan**. Pemisahan itu yang memungkinkan keadaan tetap hidup meski widget-nya sudah diganti berkali-kali.

**\`setState()\`**

Memberi tahu Flutter bahwa keadaan berubah, sehingga \`build()\` perlu dipanggil lagi.

**Perbedaan penting dari Compose**: di Compose, perubahan \`mutableStateOf\` **otomatis** memicu recomposition — kamu tidak memberi tahu siapa pun. Di Flutter, kamu **harus memanggil \`setState\`** secara eksplisit.

Lupa memanggilnya adalah **kesalahan pemula yang paling sering terjadi**: datanya berubah, tetapi layarnya tidak.

Dan sebaliknya, mengubah nilai **di dalam** \`setState\` yang bukan bagian dari keadaan tidak berguna — yang memicu gambar ulang adalah **pemanggilannya**, bukan isinya.

**Tata letak**

- **\`Column\`** dan **\`Row\`** — sama seperti Compose
- **\`Stack\`** — sepadan dengan \`Box\`
- **\`Expanded\`** dan **\`Flexible\`** — membagi ruang sisa
- **\`ListView.builder\`** — sepadan dengan \`LazyColumn\`

**Manajemen keadaan di luar setState**

\`setState\` cukup untuk keadaan yang **dimiliki satu widget**. Untuk keadaan yang dipakai bersama antar-layar, dipakai pustaka seperti **Provider**, **Riverpod**, atau **BLoC**.

Semuanya menyelesaikan masalah yang sama dengan **ViewModel** di Android: **memisahkan keadaan dari widget yang menampilkannya**.

**Membandingkan keduanya**

Keduanya deklaratif, keduanya punya konsep keadaan yang memicu gambar ulang, keduanya memisahkan komponen bernilai dari komponen berkeadaan.

Yang berbeda: **cara menggambar**, **cara memicu gambar ulang** (otomatis vs \`setState\`), dan **cara mengatur tampilan** (\`Modifier\` vs widget pembungkus).

Karena gagasan pokoknya sama, **berpindah dari satu ke lain jauh lebih mudah** daripada belajar dari nol — dan itu sebabnya mata kuliah ini mengajarkan keduanya berurutan.
`,

  logicSyntax: [
    {
      bahasa: 'dart',
      kode: '// KENAPA WIDGET DIPISAH JADI DUA KELAS\n//\n// Di Flutter, objek Widget DIBUANG dan DIBUAT ULANG\n// setiap kali build() berjalan -- bisa 60 kali per detik.\n//\n// Kalau keadaan disimpan DI DALAM widget, ia akan\n// ikut hilang setiap kali itu terjadi.\n//\n// Karena itu keadaan ditaruh di kelas State TERPISAH,\n// yang TIDAK dibuang:\n//\n//   Widget  -> ringan, sekali pakai, dibuat ulang terus\n//   State   -> bertahan, menyimpan yang harus diingat\n//\nclass Penghitung extends StatefulWidget {\n  const Penghitung({super.key});\n\n  @override\n  State<Penghitung> createState() => _PenghitungState();\n}\n\nclass _PenghitungState extends State<Penghitung> {\n  int jumlah = 0;   // BERTAHAN meski widget dibuat ulang\n\n  @override\n  Widget build(BuildContext context) {\n    return Text("Jumlah: $jumlah");\n  }\n}',
      penjelasan: `
Pemisahan menjadi dua kelas adalah hal pertama yang membingungkan orang yang datang dari Compose, dan alasannya terletak pada **apa sebenarnya objek Widget itu**.

Di Flutter, \`Widget\` **bukan** benda yang ada di layar. Ia **resep** — keterangan tentang bagaimana sesuatu seharusnya terlihat.

Dan resep itu **murah dan sekali pakai**. Setiap kali \`build()\` berjalan, Flutter membuat objek Widget yang **sama sekali baru**, membandingkannya dengan yang lama, lalu membuang keduanya.

Sekarang jelas kenapa keadaan tidak boleh disimpan di sana: **menyimpan sesuatu di objek yang dirancang untuk dibuang** berarti kehilangan sesuatu itu.

Objek \`State\`, sebaliknya, **dipegang oleh kerangka kerja** dan bertahan selama widget-nya masih berada di pohon. Widget-nya boleh diganti seratus kali; \`State\`-nya tetap yang sama.

Sekarang bandingkan dengan **Compose**, yang menyelesaikan persoalan yang **sama persis** dengan cara berbeda.

Compose juga menjalankan ulang fungsimu terus-menerus, dan variabel lokal juga hilang. Tetapi alih-alih memisahkan dua kelas, Compose menyediakan \`remember { }\` — yang **menitipkan nilai ke kerangka kerja**, bukan ke fungsinya.

Jadi keduanya melakukan hal yang sama: **menaruh keadaan di tempat yang tidak ikut dibuang.** Flutter melakukannya dengan **kelas terpisah**; Compose dengan **fungsi penitipan**.

Ada satu perbedaan lagi yang lebih terasa sehari-hari, dan layak diperhatikan: **siapa yang memberi tahu bahwa keadaan berubah.**

Di Compose, \`mutableStateOf\` **mengawasi dirinya sendiri**. Kamu cukup menetapkan nilai baru, dan recomposition terjadi. Tidak ada yang perlu kamu panggil.

Di Flutter, kamu **harus memanggil \`setState()\`**. Mengubah \`jumlah = 5\` saja **tidak melakukan apa-apa** pada layar.

Dan inilah sumber kesalahan pemula yang paling sering: **datanya berubah, layarnya tidak.** Tidak ada galat, tidak ada peringatan — cuma tombol yang terasa mati.

Kaidah praktisnya: **kalau kamu mengubah sesuatu yang memengaruhi tampilan, perubahan itu harus berada di dalam \`setState\`.** Dan sebaliknya, jangan taruh pekerjaan berat di dalamnya — \`setState\` seharusnya cuma berisi perubahan nilai, bukan panggilan jaringan.
`
    }
  ],

  kode: {
    dart: String.raw`// ============================================
// Dart & Flutter
//
// CATATAN: Dart tidak terpasang di komputer ini,
// jadi kode ini tidak dijalankan. Blok Output berasal
// dari versi Python di tab sebelah, yang memodelkan
// mekanismenya dan benar-benar dijalankan.
// ============================================

import 'package:flutter/material.dart';

// --------------------------------------------
// 1. StatelessWidget: tampilan = fungsi parameter
// --------------------------------------------
class KartuMahasiswa extends StatelessWidget {
  final String nama;
  final String nim;
  final double ipk;

  const KartuMahasiswa({
    super.key,
    required this.nama,      // parameter bernama + required
    required this.nim,
    required this.ipk,
  });

  @override
  Widget build(BuildContext context) {
    // Perhatikan: Padding adalah WIDGET, bukan properti.
    // Itulah kenapa pohon widget Flutter jauh lebih dalam.
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(nama, style: Theme.of(context).textTheme.titleLarge),
            const SizedBox(height: 4),
            Text(nim, style: Theme.of(context).textTheme.bodyMedium),
            const SizedBox(height: 12),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Text('IPK'),
                Text(ipk.toStringAsFixed(2)),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

// --------------------------------------------
// 2. StatefulWidget: dua kelas, dan alasannya
// --------------------------------------------
class Penghitung extends StatefulWidget {
  const Penghitung({super.key});

  // Widget-nya dibuang & dibuat ulang terus.
  // State-nya BERTAHAN.
  @override
  State<Penghitung> createState() => _PenghitungState();
}

class _PenghitungState extends State<Penghitung> {
  int jumlah = 0;

  void tambah() {
    // WAJIB di dalam setState. Menulis 'jumlah++' saja
    // mengubah nilainya, tapi layar TIDAK diperbarui.
    setState(() {
      jumlah++;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text('Jumlah: $jumlah'),
        ElevatedButton(
          onPressed: tambah,
          child: const Text('Tambah'),
        ),
      ],
    );
  }
}

// --------------------------------------------
// 3. Daftar panjang: ListView.builder
// --------------------------------------------
class DaftarTugas extends StatelessWidget {
  final List<Tugas> tugas;
  final void Function(int id, bool selesai) onUbah;

  const DaftarTugas({
    super.key,
    required this.tugas,
    required this.onUbah,
  });

  @override
  Widget build(BuildContext context) {
    // .builder hanya membangun butir yang TERLIHAT --
    // sepadan dengan LazyColumn di Compose.
    return ListView.builder(
      itemCount: tugas.length,
      itemBuilder: (context, i) {
        final t = tugas[i];
        return CheckboxListTile(
          key: ValueKey(t.id),          // kunci stabil
          title: Text(t.judul),
          value: t.selesai,
          onChanged: (nilai) => onUbah(t.id, nilai ?? false),
        );
      },
    );
  }
}

// --------------------------------------------
// 4. Null safety & async
// --------------------------------------------
class TugasRepository {
  // String? boleh null; String TIDAK boleh.
  Future<List<Tugas>> ambilSemua({String? kataKunci}) async {
    final hasil = await http.get(
      Uri.parse('https://contoh.id/api/tugas'),
    );
    if (hasil.statusCode != 200) {
      // ditulis dengan penggabungan; lihat catatan di berkas Kotlin
      throw Exception('Gagal memuat: ' + hasil.statusCode.toString());
    }
    final data = jsonDecode(hasil.body) as List<dynamic>;
    return data.map((e) => Tugas.fromJson(e)).toList();
  }
}

// --------------------------------------------
// 5. Expanded: membagi ruang sisa
// --------------------------------------------
class BarisRingkasan extends StatelessWidget {
  const BarisRingkasan({super.key});

  @override
  Widget build(BuildContext context) {
    return Row(
      children: const [
        Expanded(flex: 2, child: Text('Nama')),   // 2 bagian
        Expanded(flex: 1, child: Text('IPK')),    // 1 bagian
        Icon(Icons.chevron_right),                // ukuran aslinya
      ],
    );
  }
}`,

    python: String.raw`# ============================================
# MODEL mekanisme Flutter, dengan Python
#
# Dart tidak terpasang, jadi kode Flutter di tab
# sebelah tidak bisa dijalankan. Berkas ini menirukan
# mekanismenya supaya bisa dibuktikan.
# ============================================


# --------------------------------------------
# 1. Kenapa Widget dan State dipisah
# --------------------------------------------
class WidgetSalah:
    """Keadaan disimpan DI DALAM widget -- ikut hilang."""
    def __init__(self):
        self.jumlah = 0

    def tambah(self):
        self.jumlah += 1


class StateTerpisah:
    """Keadaan disimpan di objek yang TIDAK dibuang."""
    def __init__(self):
        self.jumlah = 0


class WidgetBenar:
    """Widget cuma resep; State dipegang kerangka kerja."""
    def __init__(self, state):
        self.state = state

    def tambah(self):
        self.state.jumlah += 1


print("--- kenapa Widget dan State dipisah ---")
print("  Flutter MEMBUANG objek widget tiap kali build() jalan.")
print("")

# yang salah: widget dibuat ulang -> keadaan hilang
w = WidgetSalah()
w.tambah(); w.tambah(); w.tambah()
print("  keadaan di dalam widget : %d" % w.jumlah)
w = WidgetSalah()                        # build() jalan lagi
print("  setelah build() ulang   : %d   <-- HILANG" % w.jumlah)

# yang benar: State bertahan
s = StateTerpisah()
wb = WidgetBenar(s)
wb.tambah(); wb.tambah(); wb.tambah()
print("")
print("  keadaan di objek State  : %d" % s.jumlah)
wb = WidgetBenar(s)                      # build() jalan lagi
print("  setelah build() ulang   : %d   <-- BERTAHAN" % s.jumlah)

print("")
print("  Widget di Flutter BUKAN benda di layar -- ia RESEP.")
print("  Menyimpan sesuatu di objek yang dirancang untuk dibuang")
print("  berarti kehilangan sesuatu itu.")


# --------------------------------------------
# 2. setState: Flutter perlu diberi tahu
# --------------------------------------------
class LayarFlutter:
    def __init__(self):
        self.jumlah = 0
        self.digambar = 0
        self.terlihat = 0

    def build(self):
        self.digambar += 1
        self.terlihat = self.jumlah
        return "Jumlah: %d" % self.terlihat

    def set_state(self, ubah):
        ubah()
        self.build()          # setState memicu build ulang


class LayarCompose:
    """Compose: mutableStateOf mengawasi dirinya sendiri."""
    def __init__(self):
        self._jumlah = 0
        self.digambar = 0
        self.terlihat = 0
        self.build()

    @property
    def jumlah(self):
        return self._jumlah

    @jumlah.setter
    def jumlah(self, nilai):
        if nilai != self._jumlah:
            self._jumlah = nilai
            self.build()      # OTOMATIS, tanpa dipanggil
    def build(self):
        self.digambar += 1
        self.terlihat = self._jumlah


print("")
print("--- setState vs mutableStateOf ---")

f = LayarFlutter(); f.build()
print("  FLUTTER, lupa memanggil setState:")
f.jumlah += 1
f.jumlah += 1
print("      nilai sebenarnya : %d" % f.jumlah)
print("      yang TERLIHAT    : %d   <-- layar tidak berubah!" % f.terlihat)

f2 = LayarFlutter(); f2.build()
print("")
print("  FLUTTER, dengan setState:")
f2.set_state(lambda: setattr(f2, "jumlah", f2.jumlah + 1))
f2.set_state(lambda: setattr(f2, "jumlah", f2.jumlah + 1))
print("      nilai sebenarnya : %d" % f2.jumlah)
print("      yang TERLIHAT    : %d" % f2.terlihat)

c = LayarCompose()
print("")
print("  COMPOSE, tanpa memanggil apa pun:")
c.jumlah += 1
c.jumlah += 1
print("      nilai sebenarnya : %d" % c.jumlah)
print("      yang TERLIHAT    : %d" % c.terlihat)

print("")
print("  Inilah kesalahan pemula Flutter yang paling sering:")
print("  datanya berubah, layarnya tidak. Tidak ada galat,")
print("  tidak ada peringatan -- cuma tombol yang terasa mati.")


# --------------------------------------------
# 3. Semuanya widget: pohon jadi lebih dalam
# --------------------------------------------
def kedalaman(pohon, tingkat=0):
    hasil = [(tingkat, pohon[0])]
    for anak in pohon[1]:
        hasil += kedalaman(anak, tingkat + 1)
    return hasil


FLUTTER = ("Card", [("Padding", [("Column", [
    ("Text(nama)", []),
    ("SizedBox", []),
    ("Text(nim)", []),
    ("SizedBox", []),
    ("Row", [("Text(IPK)", []), ("Text(nilai)", [])]),
])])])

COMPOSE = ("Card(Modifier.padding)", [("Column(Modifier.padding)", [
    ("Text(nama)", []),
    ("Spacer", []),
    ("Text(nim)", []),
    ("Spacer", []),
    ("Row(Modifier.fillMaxWidth)", [("Text(IPK)", []), ("Text(nilai)", [])]),
])])

print("")
print("--- 'semuanya widget': pohonnya lebih dalam ---")
for nama, pohon in [("FLUTTER", FLUTTER), ("COMPOSE", COMPOSE)]:
    isi = kedalaman(pohon)
    print("")
    print("  " + nama + " (kedalaman maksimum %d):"
          % max(t for t, _ in isi))
    for tingkat, simpul in isi:
        print("      " + "  " * tingkat + simpul)

print("")
print("  Di Flutter, JARAK pun berupa widget (Padding).")
print("  Di Compose, ia bagian dari rantai Modifier.")
print("")
print("  Itulah kenapa pemula merasa Flutter 'banyak sekali")
print("  kurung kurawal'. Sisi baiknya: cuma ada SATU gagasan")
print("  yang perlu dipelajari -- semuanya widget.")


# --------------------------------------------
# 4. Expanded: membagi ruang sisa
# --------------------------------------------
def bagi_ruang(total, anak):
    """anak: (nama, flex) -- flex 0 berarti pakai ukuran aslinya."""
    tetap = sum(u for _, f, u in anak if f == 0)
    sisa = total - tetap
    total_flex = sum(f for _, f, _ in anak)
    hasil = []
    for nama, f, u in anak:
        lebar = u if f == 0 else int(sisa * f / total_flex)
        hasil.append((nama, lebar))
    return hasil


print("")
print("--- Expanded: membagi ruang sisa ---")
ANAK = [("Nama (flex 2)", 2, 0), ("IPK (flex 1)", 1, 0),
        ("Ikon (tetap)", 0, 24)]
print("  lebar layar: 360")
for nama, lebar in bagi_ruang(360, ANAK):
    batang = "#" * (lebar // 8)
    print("  " + nama.ljust(18) + str(lebar).rjust(5) + "  " + batang)

print("")
print("  Ikon memakai ukuran aslinya (24), lalu sisanya (336)")
print("  dibagi 2:1 antara Nama dan IPK.")


# --------------------------------------------
# 5. Membandingkan Compose dan Flutter
# --------------------------------------------
print("")
print("--- Compose vs Flutter ---")
BANDING = [
    ("Bahasa",             "Kotlin",              "Dart"),
    ("Cara menggambar",    "komponen asli Android","melukis tiap piksel"),
    ("Tampilan lintas OS", "mengikuti gaya OS",   "identik di mana pun"),
    ("Memicu gambar ulang","OTOMATIS (mutableStateOf)", "setState() manual"),
    ("Mengatur tampilan",  "rantai Modifier",     "widget pembungkus"),
    ("Daftar panjang",     "LazyColumn",          "ListView.builder"),
    ("Keadaan bersama",    "ViewModel",           "Provider / Riverpod / BLoC"),
    ("Peron yang didukung","Android (+ multiplatform)",
     "Android, iOS, web, desktop"),
]
print("  " + "hal".ljust(21) + "Compose".ljust(28) + "Flutter")
for hal, k, f in BANDING:
    print("  " + hal.ljust(21) + k.ljust(28) + f)

print("")
print("  Yang SAMA: keduanya deklaratif, keduanya punya keadaan")
print("  yang memicu gambar ulang, keduanya memisahkan komponen")
print("  bernilai dari komponen berkeadaan.")
print("")
print("  Karena gagasan pokoknya sama, berpindah dari satu ke")
print("  lain JAUH lebih mudah daripada belajar dari nol --")
print("  dan itu sebabnya mata kuliah ini mengajarkan keduanya")
print("  berurutan, bukan memilih salah satu.")`
  },

  output: `--- kenapa Widget dan State dipisah ---
  Flutter MEMBUANG objek widget tiap kali build() jalan.

  keadaan di dalam widget : 3
  setelah build() ulang   : 0   <-- HILANG

  keadaan di objek State  : 3
  setelah build() ulang   : 3   <-- BERTAHAN

  Widget di Flutter BUKAN benda di layar -- ia RESEP.
  Menyimpan sesuatu di objek yang dirancang untuk dibuang
  berarti kehilangan sesuatu itu.

--- setState vs mutableStateOf ---
  FLUTTER, lupa memanggil setState:
      nilai sebenarnya : 2
      yang TERLIHAT    : 0   <-- layar tidak berubah!

  FLUTTER, dengan setState:
      nilai sebenarnya : 2
      yang TERLIHAT    : 2

  COMPOSE, tanpa memanggil apa pun:
      nilai sebenarnya : 2
      yang TERLIHAT    : 2

  Inilah kesalahan pemula Flutter yang paling sering:
  datanya berubah, layarnya tidak. Tidak ada galat,
  tidak ada peringatan -- cuma tombol yang terasa mati.

--- 'semuanya widget': pohonnya lebih dalam ---

  FLUTTER (kedalaman maksimum 4):
      Card
        Padding
          Column
            Text(nama)
            SizedBox
            Text(nim)
            SizedBox
            Row
              Text(IPK)
              Text(nilai)

  COMPOSE (kedalaman maksimum 3):
      Card(Modifier.padding)
        Column(Modifier.padding)
          Text(nama)
          Spacer
          Text(nim)
          Spacer
          Row(Modifier.fillMaxWidth)
            Text(IPK)
            Text(nilai)

  Di Flutter, JARAK pun berupa widget (Padding).
  Di Compose, ia bagian dari rantai Modifier.

  Itulah kenapa pemula merasa Flutter 'banyak sekali
  kurung kurawal'. Sisi baiknya: cuma ada SATU gagasan
  yang perlu dipelajari -- semuanya widget.

--- Expanded: membagi ruang sisa ---
  lebar layar: 360
  Nama (flex 2)       224  ############################
  IPK (flex 1)        112  ##############
  Ikon (tetap)         24  ###

  Ikon memakai ukuran aslinya (24), lalu sisanya (336)
  dibagi 2:1 antara Nama dan IPK.

--- Compose vs Flutter ---
  hal                  Compose                     Flutter
  Bahasa               Kotlin                      Dart
  Cara menggambar      komponen asli Android       melukis tiap piksel
  Tampilan lintas OS   mengikuti gaya OS           identik di mana pun
  Memicu gambar ulang  OTOMATIS (mutableStateOf)   setState() manual
  Mengatur tampilan    rantai Modifier             widget pembungkus
  Daftar panjang       LazyColumn                  ListView.builder
  Keadaan bersama      ViewModel                   Provider / Riverpod / BLoC
  Peron yang didukung  Android (+ multiplatform)   Android, iOS, web, desktop

  Yang SAMA: keduanya deklaratif, keduanya punya keadaan
  yang memicu gambar ulang, keduanya memisahkan komponen
  bernilai dari komponen berkeadaan.

  Karena gagasan pokoknya sama, berpindah dari satu ke
  lain JAUH lebih mudah daripada belajar dari nol --
  dan itu sebabnya mata kuliah ini mengajarkan keduanya
  berurutan, bukan memilih salah satu.`,

  proyek: [
    {
      nama: 'Praktikum Flutter, Modul 2',
      isi: `\`HelloWorld\` adalah \`StatelessWidget\`, sedangkan \`ProdukForm\` adalah \`StatefulWidget\` yang keadaannya tinggal di kelas terpisah \`_ProdukFormState\`. Pasangan ini contoh paling sederhana dari "kartu nama dan isi dompet": kelas widget hanya membawa konfigurasi, kelas \`State\` yang menyimpan isian form.`
    },
    {
      nama: 'CPMK03: Stok Obat Apotek (Flutter + GetX + Hive)',
      isi: `Aplikasi CRUD obat dengan arsitektur MVC. Daftar obat digambar dengan \`ListView.builder\`, dan data disimpan permanen di perangkat dengan Hive, sehingga tetap ada setelah aplikasi ditutup.

Warna kartu obat mengikuti status kedaluwarsa: merah bila sudah lewat, oranye bila sisanya kurang dari 30 hari. Yang menarik, aturan itu **tidak** ditulis di widget. Model \`Obat\` punya \`enum StatusKedaluwarsa\` dan konstanta \`batasHampirHari = 30\`; \`ObatCard\` hanya menerjemahkan status menjadi warna. Widget tetap bodoh, aturannya bisa diuji tanpa layar.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengubah nilai keadaan tanpa membungkusnya dengan setState.',
      kenapa: 'Flutter tidak mengawasi perubahan nilai sendiri, sehingga nilainya memang berubah tetapi build tidak pernah dipanggil lagi dan layar tetap menampilkan yang lama. Tidak ada galat maupun peringatan, sehingga tombolnya sekadar terasa mati.',
      benar: 'Bungkus setiap perubahan yang memengaruhi tampilan di dalam setState, dan ingat bahwa yang memicu gambar ulang adalah pemanggilannya, bukan isinya.'
    },
    {
      salah: 'Menaruh panggilan jaringan atau pekerjaan berat di dalam setState.',
      kenapa: 'setState dimaksudkan hanya untuk menandai bahwa keadaan berubah, dan Flutter langsung menjadwalkan gambar ulang sesudahnya. Pekerjaan berat di dalamnya menahan penggambaran dan membuat antarmuka tersendat.',
      benar: 'Lakukan pekerjaan beratnya lebih dulu secara asinkron, lalu panggil setState hanya untuk menetapkan hasilnya.'
    },
    {
      salah: 'Menyimpan keadaan di dalam kelas StatefulWidget, bukan di kelas State.',
      kenapa: 'Objek widget di Flutter adalah resep sekali pakai yang dibuang dan dibuat ulang setiap kali build berjalan. Apa pun yang disimpan di sana ikut hilang, sedangkan objek State dipegang kerangka kerja dan bertahan.',
      benar: 'Taruh seluruh nilai yang harus diingat di kelas State, dan biarkan kelas widget hanya menampung parameter yang tidak berubah.'
    },
    {
      salah: 'Memakai ListView biasa dengan children untuk daftar yang panjang.',
      kenapa: 'ListView dengan children membangun seluruh butirnya sekaligus, sama seperti Column, sehingga daftar ribuan butir membuat ribuan widget padahal cuma belasan yang terlihat.',
      benar: 'Pakai ListView.builder dengan itemCount dan itemBuilder, sehingga hanya butir yang terlihat yang dibangun.'
    },
    {
      salah: 'Mengharapkan aplikasi Flutter otomatis mengikuti perubahan gaya sistem operasi.',
      kenapa: 'Flutter menggambar sendiri setiap piksel lewat mesin grafisnya dan tidak memakai komponen bawaan sistem. Ketika sistem operasi memperbarui gaya tombol atau dialognya, aplikasi Flutter tetap menggambar yang lama sampai pustakanya diperbarui.',
      benar: 'Sadari bahwa tampilan identik lintas peron adalah pilihan, bukan kebetulan, dan perbarui pustaka Flutter secara berkala kalau ingin mengikuti gaya terbaru.'
    },
    {
      salah: 'Memakai setState untuk keadaan yang dipakai bersama oleh banyak layar.',
      kenapa: 'setState hanya menggambar ulang widget yang memilikinya, sehingga keadaan bersama harus diteruskan lewat banyak lapisan atau disalin di beberapa tempat. Keduanya membawa kembali masalah tampilan yang tidak sesuai data.',
      benar: 'Pakai pustaka manajemen keadaan seperti Provider, Riverpod, atau BLoC, yang menyelesaikan masalah yang sama dengan ViewModel di Android.'
    }
  ],

  analogi: `Bayangkan dua **rumah makan** yang menyajikan menu yang sama.

**Compose** adalah rumah makan yang **memesan bahan jadi dari pemasok setempat** — roti dari toko roti sebelah, saus dari pabrik lokal.

Hasilnya **terasa seperti masakan daerah itu**, karena bahannya memang dari sana. Kalau pemasok memperbaiki resep rotinya, rumah makan itu **ikut membaik tanpa berbuat apa-apa**.

Tetapi ia hanya bisa berdiri **di daerah yang punya pemasok itu**.

**Flutter** adalah rumah makan yang **membuat semuanya sendiri dari nol** — menggiling tepungnya, memanggang rotinya, meracik sausnya.

Hasilnya **sama persis di kota mana pun** ia dibuka. Cabang di Pekalongan dan di Singapura menyajikan rasa yang identik.

Tetapi kalau selera setempat berubah, ia **tidak ikut berubah sendiri**. Ada yang harus memperbarui resepnya.

Sekarang **kenapa Widget dipisah dari State**.

Bayangkan **daftar pesanan** di dapur. Kertas pesanannya **dibuang setelah masakan jadi** — itu memang tujuannya, sekali pakai.

Sekarang bayangkan seseorang menulis **jumlah stok telur** di pojok kertas pesanan itu.

Kertasnya dibuang. **Catatan stoknya ikut hilang.**

Itulah kenapa Flutter memisahkan keduanya: **kertas pesanan** adalah Widget — sekali pakai, dibuat ulang terus. **Papan stok di dinding** adalah State — tetap di sana.

Terakhir, **kenapa \`setState\` harus dipanggil**.

Bayangkan kamu **mengubah angka di papan stok** dari 30 menjadi 12.

Angkanya berubah. Tetapi **koki yang sedang memasak tidak melihatnya** — ia sedang menghadap kompor.

Di dapur **Flutter**, kamu harus **memanggil koki** dan bilang *"papannya berubah, lihat lagi."* Itulah \`setState\`.

Di dapur **Compose**, papannya **berbunyi sendiri** setiap kali diubah.

Dan inilah yang membuat kesalahannya begitu sering terjadi di Flutter: kalau kamu lupa memanggil koki, **tidak ada yang salah**. Papannya benar. Angkanya benar. Kokinya cuma **belum melihatnya** — dan ia terus memasak dengan angka lama.`,

  latihan: [
    'Jelaskan perbedaan mendasar cara Compose dan Flutter sampai ke layar, dan sebutkan dua akibat dari perbedaan itu.',
    'Sebutkan empat hal yang perlu diketahui tentang bahasa Dart, beserta contoh singkat masing-masing.',
    'Jelaskan maksud pernyataan bahwa di Flutter semuanya adalah widget, dan apa akibatnya bagi bentuk pohon widget.',
    'Jelaskan kenapa StatefulWidget dipisah menjadi dua kelas, dan apa yang terjadi kalau keadaan disimpan di kelas yang salah.',
    'Jelaskan apa yang dilakukan setState, dan kenapa lupa memanggilnya adalah kesalahan pemula yang paling sering terjadi.',
    'Tulis StatelessWidget bernama KartuBuku yang menampilkan judul, penulis, dan tahun terbit.',
    'Ubah widget Penghitung pada materi ini agar punya tombol kurang, dan pastikan nilainya tidak bisa turun di bawah nol.',
    'Buat tabel perbandingan Compose dan Flutter untuk sedikitnya enam hal, dan tandai mana yang sama dan mana yang berbeda.',
    'Jelaskan kapan setState tidak lagi memadai, dan sebutkan padanan ViewModel di dunia Flutter.'
  ]
});


/* ============================================================
   Tambahan Pemrograman Mobile & Kewirausahaan — menutup pokok
   bahasan dari rencana pembelajaran yang belum tercakup:
     - Arsitektur aplikasi (ViewModel & Data Layer) + Navigation
     - Networking (REST API) + strategi deployment
     - Kepemimpinan (pertemuan 7) & Etika Bisnis (pertemuan 8)

   Kotlin dan Dart tidak terpasang di mesin ini, jadi kode
   kedua bahasa itu TIDAK dieksekusi. Keluaran yang tertera
   berasal dari model Python yang dijalankan sungguhan.
   ============================================================ */

TOPICS.push({
  id: 'mobile-arsitektur-navigasi',
  judul: 'Arsitektur Aplikasi & Navigasi',
  kategori: 'mobile',
  tag: ['ViewModel', 'Repository', 'data layer', 'Navigation Compose', 'back stack', 'UDF', 'single source of truth'],
  ringkas: 'Menekan Kembali dari beranda mengembalikanmu ke layar login yang sudah dilewati. Itu bukan bug kecil.',

  fungsi: `**Menyusun aplikasi berbilang layar supaya datanya tetap satu dan tombol Kembali berperilaku benar.**

Terpakai di:

- **Aplikasi apa pun** yang lebih dari satu layar
- **Tugas mata kuliah** — Navigation Compose ada di rencana pertemuan
- **Menghindari data basi** yang tampil di layar detail
- **Membuat kode yang bisa diuji** tanpa menjalankan perangkat

Yang paling sering jadi cacat dan paling mudah dihindari: **menekan Kembali setelah login mengembalikan pengguna ke layar login.**

Satu baris \`popUpTo\` menghapusnya. Tanpa itu, aplikasinya terasa rusak meski tidak ada galat apa pun.

Dan satu kaidah yang menjaga data tetap benar: **kirim ID, bukan objek.** Objek yang dikirim adalah salinan yang tidak pernah menyegarkan diri — dan sekarang ada dua kebenaran di aplikasimu.`,

  feynman: {
    inti: `Bayangkan **restoran**.

Pelayan (tampilan) tidak pernah masuk gudang. Ia mencatat pesanan dan menyerahkannya ke dapur (ViewModel). Dapur meminta bahan ke **kepala gudang** (repository), yang tahu bahan itu datang dari pemasok (jaringan) atau dari lemari es (basis data lokal). Pelayan tidak perlu tahu. Karena hanya ada satu kepala gudang, dua pelayan tidak mungkin memberi tahu tamu harga yang berbeda.

Navigasi itu seperti **tumpukan piring**. Setiap layar baru ditaruh di atas, dan tombol Kembali mengambil piring teratas. Setelah tamu selesai di meja kasir (login), piring kasir harus dibuang dari tumpukan; kalau tidak, tombol Kembali membawanya ke kasir lagi. Saat memanggil layar lain, kirim **nomor meja**, bukan seluruh piring makanannya.`,
    istilah: [
      { awam: 'pelayan', teknis: 'UI layer: composable' },
      { awam: 'dapur', teknis: '\`ViewModel\`' },
      { awam: 'kepala gudang', teknis: 'repository, satu sumber kebenaran' },
      { awam: 'pemasok dan lemari es', teknis: 'sumber data jaringan dan basis data lokal (Room)' },
      { awam: 'tumpukan piring', teknis: 'back stack' },
      { awam: 'membuang piring kasir', teknis: '\`popUpTo(...) { inclusive = true }\`' },
      { awam: 'nomor meja', teknis: 'argumen navigasi berupa ID' }
    ],
    uji: [
      'Kenapa layar tidak boleh memanggil API secara langsung?',
      'Kenapa argumen navigasi sebaiknya ID, bukan objek lengkap?',
      'Apa yang terjadi bila berpindah dari login ke beranda tanpa popUpTo?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya aplikasi berbilang layar dengan satu sumber kebenaran dan back stack yang berperilaku benar.`,
    alat: [
      'Android Studio',
      'Emulator',
      'Ketergantungan navigation-compose dan lifecycle-viewmodel-compose'
    ],
    langkah: [
      { judul: 'Buat repository lebih dulu, sebelum layar kedua',
        isi: `Pindahkan semua pengambilan data ke satu kelas Repository.

Uji aturannya: **Repository tidak boleh mengenal layar mana pun**. Kalau ia mengenalnya, ia tidak bisa dipakai layar kedua.` },
      { judul: 'Buktikan perlunya satu sumber kebenaran',
        isi: `Buat dua layar yang sama-sama memanggil API secara langsung, lalu segarkan salah satunya.

Perhatikan keduanya kini menampilkan angka berbeda, dan tidak ada yang bisa disebut benar.

Lalu ubah keduanya membaca dari repository, dan lihat masalahnya hilang.` },
      { judul: 'Ganti tiga variabel dengan satu tipe tertutup',
        isi: `Kalau ViewModel-mu punya \`isLoading\`, \`data\`, dan \`error\` terpisah, daftar semua kombinasinya.

Delapan kombinasi, empat yang berarti. Ubah menjadi satu \`sealed interface\` berisi Memuat, Berhasil, Gagal, dan Kosong.

Sekarang keempat keadaan mustahil itu **tidak bisa ditulis lagi**.` },
      { judul: 'Pasang NavHost dengan rute berupa teks',
        isi: `Daftarkan tiap tujuan dengan \`composable("nama")\`, dan argumen dengan \`composable("detail/{id}")\`.

Mulai dari dua layar saja. Menambah layar ketiga jadi sepele setelah polanya benar.` },
      { judul: 'Kirim ID, lalu buktikan kenapa',
        isi: `Coba dulu yang salah: kirim objek lengkap ke layar detail. Ubah datanya dari layar lain, lalu buka detail lagi.

Data lamanya muncul. Sekarang ganti dengan mengirim ID dan biarkan layar detail membaca sendiri — dan masalahnya hilang.` },
      { judul: 'Perhatikan back stack tumbuh',
        isi: `Bolak-balik daftar dan detail tiga kali, lalu tekan Kembali berulang sampai keluar.

Hitung berapa kali kamu harus menekan. Tiap layar di tumpukan masih memegang memorinya.` },
      { judul: 'Bereskan dengan popUpTo',
        isi: `Untuk alur masuk:

- \`navigate("beranda") { popUpTo("login") { inclusive = true } }\`

Uji: setelah login berhasil, tekan Kembali sekali. Aplikasinya harus **keluar**, bukan kembali ke login.` },
      { judul: 'Pisahkan ViewModel dari Android',
        isi: `Periksa ViewModel-mu tidak mengimpor apa pun dari \`android.content\` atau \`android.view\`.

Kalau bersih, ia bisa diuji tanpa perangkat — dan itu bukti rancangannya benar, bukan sekadar kemudahan.` }
    ],
    cek: [
      'Repository-mu tidak mengenal satu layar pun',
      'Menekan Kembali setelah login langsung keluar dari aplikasi',
      'Layar detail selalu menampilkan data terbaru meski diubah dari layar lain'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa hanya ID yang boleh dikirim antar layar',

  konsep: `
Aplikasi yang lebih dari satu layar butuh dua hal yang sering dianggap urusan lanjutan, padahal keduanya menentukan sejak awal: **di mana data tinggal**, dan **bagaimana layar berpindah**.

**Tiga lapis**

- **UI Layer** — Composable dan ViewModel. Menampilkan keadaan, mengirim peristiwa.
- **Domain Layer** — *Use Case*, boleh tidak ada. Aturan bisnis yang dipakai ulang banyak layar.
- **Data Layer** — Repository dan sumber datanya. **Satu sumber kebenaran** untuk tiap jenis data.

Aturan arahnya satu: **lapis atas boleh mengenal lapis bawah, tidak sebaliknya.**

Repository tidak pernah tahu ada layar. Kalau ia tahu, ia tidak bisa dipakai layar kedua — dan seluruh gunanya hilang.

**Aliran data satu arah**

**Keadaan turun, peristiwa naik.**

- ViewModel memancarkan \`StateFlow\`; UI menggambar apa yang dipancarkan
- UI memanggil fungsi di ViewModel saat pengguna berbuat sesuatu
- UI **tidak pernah** memanggil jaringan, dan **tidak pernah** menyimpan salinan datanya sendiri

Kalau UI menyimpan salinan, kamu punya dua kebenaran, dan keduanya akan berbeda suatu hari.

**Repository dan satu sumber kebenaran**

Repository memutuskan data datang dari mana: jaringan, basis data lokal, atau cache. Bagian lain tidak perlu tahu.

Kalau dua layar memanggil API yang sama secara langsung, mereka akan menampilkan angka yang berbeda saat salah satunya lebih dulu menyegarkan. Dengan repository, keduanya membaca sumber yang sama.

**Keadaan mustahil harus mustahil ditulis**

Tiga variabel terpisah untuk *memuat*, *data*, dan *galat* memberi **delapan** kombinasi, dan hanya **empat** yang berarti. Empat sisanya bug yang menunggu — misalnya menampilkan data lama bersama pesan galat.

Satu \`sealed interface\` berisi empat kemungkinan membuat keempat kombinasi mustahil itu **tidak bisa ditulis**. Ini cara memperbaiki cacat dengan menghapus tempatnya bersembunyi, bukan dengan mengingat untuk menghindarinya.

**Navigation Compose**

Satu \`NavHost\` memuat daftar tujuan; tiap tujuan punya **rute** berupa teks.

- \`navController.navigate("detail/123")\` — pindah
- \`composable("detail/{id}")\` — mendaftarkan tujuan beserta argumennya
- \`navController.popBackStack()\` — kembali

**Back stack adalah tumpukan**, dan ia tumbuh setiap kali \`navigate\` dipanggil.

Kalau pengguna bolak-balik daftar → detail → daftar → detail, tumpukannya memanjang terus. Menekan Kembali harus dilakukan berkali-kali untuk keluar, dan tiap layar di tumpukan masih memegang memorinya.

**popUpTo** membereskannya:

\`navigate("beranda") { popUpTo("login") { inclusive = true } }\`

Ini membuang layar login dari tumpukan sekalian. Tanpa itu, menekan Kembali dari beranda **mengembalikan pengguna ke layar login yang sudah dilewati** — cacat yang sangat sering terjadi dan sangat mudah dihindari.

**Kirim ID, bukan objek**

Argumen navigasi hanya boleh berisi **penanda**, bukan objek utuh.

Objek yang dikirim akan **basi**: layar detail menampilkan data lama meski sumbernya sudah berubah. Kirim ID, lalu biarkan layar detail membaca sendiri dari repository — supaya satu sumber kebenaran tetap satu.

**Padanan di Flutter**

Gagasannya sama, namanya berbeda: \`Navigator.push\` dan \`Navigator.pop\` untuk tumpukan, \`go_router\` untuk rute berbasis teks, dan Provider, Riverpod, atau Bloc untuk peran ViewModel. Yang berpindah antar peron bukan kodenya, melainkan **caranya berpikir**.
`,

  logicSyntax: [
    {
      bahasa: 'kotlin',
      kode: '// SATU NavHost, RUTE BERUPA TEKS\n\nNavHost(navController, startDestination = "daftar") {\n\n    composable("daftar") {\n        LayarDaftar(onKlik = { id ->\n            navController.navigate("detail/" + id)   // kirim ID\n        })\n    }\n\n    composable("detail/{id}") { entri ->\n        val id = entri.arguments?.getString("id")\n        LayarDetail(id = id)                          // baca sendiri\n    }\n}\n\n// Setelah login berhasil: buang login dari tumpukan\nnavController.navigate("beranda") {\n    popUpTo("login") { inclusive = true }\n}',
      penjelasan: `
Dua keputusan kecil di kode ini menentukan apakah aplikasimu terasa benar atau terasa aneh, dan keduanya mudah dilewatkan.

**Keputusan pertama: yang dikirim hanya ID.**

Godaannya besar untuk mengirim objek lengkap. Layar daftar sudah punya objek \`Mahasiswa\` di tangan; mengirimnya menghemat satu pembacaan, dan layar detail langsung bisa menggambar tanpa menunggu.

Masalahnya muncul kemudian, dan tidak pernah terasa seperti akibat dari keputusan ini.

Pengguna membuka detail dari daftar. Ia mengubah nomor teleponnya di layar lain. Ia kembali ke daftar, lalu membuka detail yang sama lagi. **Nomor lamanya muncul** — karena objek yang tersimpan di argumen navigasi adalah salinan yang dibuat saat pertama kali dikirim, dan tidak ada yang memperbaruinya.

Sekarang ada dua kebenaran di aplikasimu: yang di repository, dan yang menempel di back stack. Yang kedua tidak punya pemilik dan tidak pernah menyegarkan diri.

Dengan mengirim ID saja, layar detail **membaca sendiri** setiap kali ia dibuka. Data yang tampil selalu yang terbaru, karena ia selalu datang dari satu tempat yang sama.

Ada alasan teknis tambahan: argumen navigasi disimpan sebagai teks di dalam rute. Objek besar tidak muat, dan memaksanya masuk lewat serialisasi membuat rute panjang, rapuh, dan sulit dibaca saat dicatat ke log.

**Keputusan kedua: popUpTo pada alur masuk.**

Tanpanya, urutan tumpukan setelah login berhasil adalah \`splash > login > beranda\`.

Pengguna sudah masuk. Ia menekan tombol Kembali. Ia mendarat di **layar login** — layar yang secara logis sudah tidak berlaku baginya.

Apa yang ia lakukan sekarang? Ia mungkin masuk lagi, dan sekarang tumpukannya \`splash > login > beranda > login > beranda\`. Atau ia menekan Kembali lagi dan tiba di splash. Aplikasinya terasa rusak, meskipun tidak ada satu pun galat.

\`popUpTo("login") { inclusive = true }\` membuang login dari tumpukan sekalian dengan tujuan yang disebut. Sekarang tumpukannya cuma \`beranda\`, dan menekan Kembali **keluar dari aplikasi** — yang memang perilaku yang benar.

Kaidah yang bisa langsung dipakai: **setelah sebuah layar selesai tugasnya dan tidak boleh dikunjungi lagi, buang ia dari tumpukan.** Ini berlaku untuk splash, login, pendaftaran, dan layar pembayaran yang sudah berhasil.

Dan satu bentuk yang lebih halus dari masalah yang sama: bolak-balik daftar dan detail berkali-kali. Tanpa \`popUpTo\`, tiap kali kembali ke daftar akan **menumpuk salinan baru** daftar itu di atas yang lama. Setelah tiga putaran, tumpukannya berisi tujuh layar, empat di antaranya daftar yang sama — dan semuanya masih memegang memorinya.
`
    }
  ],

  kode: { python: String.raw`# ============================================
# Arsitektur aplikasi & navigasi (model Python)
# ============================================

# --------------------------------------------
# 1. Tiga lapis
# --------------------------------------------
print("--- tiga lapis arsitektur yang dianjurkan ---")
LAPIS = [
    ("UI Layer",     "Composable + ViewModel",
     "menampilkan keadaan, mengirim peristiwa"),
    ("Domain Layer", "Use Case (opsional)",
     "aturan bisnis yang dipakai ulang banyak layar"),
    ("Data Layer",   "Repository + sumber data",
     "SATU sumber kebenaran untuk tiap jenis data"),
]
for nama, isi, tugas in LAPIS:
    print("  " + nama.ljust(14) + isi)
    print("      " + tugas)
print("")
print("  Aturan arahnya: lapis atas boleh mengenal lapis")
print("  bawah, TIDAK sebaliknya. Repository tidak pernah")
print("  tahu ada layar; kalau ia tahu, ia tidak bisa")
print("  dipakai layar kedua.")

# --------------------------------------------
# 2. Aliran data satu arah
# --------------------------------------------
class ViewModel:
    """Keadaan turun, peristiwa naik."""
    def __init__(self, repo):
        self._repo = repo
        self.state = {"muat": False, "data": None, "galat": None}
        self._log = []

    def _pancar(self, **ubah):
        self.state = dict(self.state, **ubah)
        self._log.append(dict(self.state))

    def muat(self, kunci):                 # peristiwa NAIK dari UI
        self._pancar(muat=True, galat=None)
        try:
            self._pancar(muat=False, data=self._repo.ambil(kunci))
        except Exception as e:
            self._pancar(muat=False, galat=str(e))

class TidakAda(Exception):
    pass

class Repo:
    ISI = {"A1B024001": "Haikal Satrio P."}
    def ambil(self, kunci):
        if kunci not in self.ISI:
            raise TidakAda("mahasiswa tidak ditemukan")
        return self.ISI[kunci]

print("")
print("--- aliran data satu arah ---")
vm = ViewModel(Repo())
vm.muat("A1B024001")
for i, s in enumerate(vm._log, 1):
    print("  keadaan " + str(i) + " : muat=" + str(s["muat"])
          + "  data=" + str(s["data"]) + "  galat=" + str(s["galat"]))
print("")
print("  UI cukup menggambar state yang terakhir dipancarkan.")
print("  Ia tidak pernah memanggil jaringan dan tidak pernah")
print("  menyimpan salinan datanya sendiri.")

print("")
print("--- sekarang gagal, dan perhatikan cacatnya ---")
vm._log.clear()
vm.muat("X999")
for i, s in enumerate(vm._log, 1):
    print("  keadaan " + str(i) + " : muat=" + str(s["muat"]))
    print("              data=" + str(s["data"]))
    print("              galat=" + str(s["galat"]))
print("")
print("  Keadaan terakhir memuat data DAN galat sekaligus.")
print("  Layar akan menampilkan nama lama beserta pesan")
print("  'tidak ditemukan' -- dua hal yang bertentangan.")
print("  Cacat ini tidak dilaporkan siapa pun, karena tidak")
print("  ada yang melarangnya.")

# --------------------------------------------
# 3. Keadaan mustahil dihapus oleh tipe tertutup
# --------------------------------------------
print("")
print("--- kenapa tiga boolean terpisah berbahaya ---")
print("  " + "muat".ljust(7) + "data".ljust(7) + "galat".ljust(8)
      + "masuk akal?")
for muat in (False, True):
    for ada in (False, True):
        for galat in (False, True):
            masuk = (muat and not ada and not galat) \
                    or (not muat and ada and not galat) \
                    or (not muat and not ada and galat) \
                    or (not muat and not ada and not galat)
            print("  " + str(muat).ljust(7) + str(ada).ljust(7)
                  + str(galat).ljust(8) + ("ya" if masuk else "TIDAK"))
print("")
print("  8 kombinasi, hanya 4 yang berarti. Dan bagian 2")
print("  barusan menghasilkan DUA di antara yang tidak masuk")
print("  akal: (muat, data) saat memuat ulang, lalu (data,")
print("  galat) di akhir. Keduanya tidak dilarang oleh apa")
print("  pun, jadi keduanya terjadi.")

# --------------------------------------------
# 3b. Tipe tertutup membuat keadaan mustahil tak bisa ditulis
# --------------------------------------------
class Memuat:  pass
class Berhasil:
    def __init__(self, data): self.data = data
class Gagal:
    def __init__(self, pesan): self.pesan = pesan
class Kosong: pass

class ViewModelAman:
    def __init__(self, repo):
        self._repo = repo
        self.state = Kosong()
        self._log = []
    def _pancar(self, s):
        self.state = s
        self._log.append(type(s).__name__)
    def muat(self, kunci):
        self._pancar(Memuat())
        try:
            self._pancar(Berhasil(self._repo.ambil(kunci)))
        except TidakAda as e:
            self._pancar(Gagal(str(e)))

print("")
print("--- versi dengan satu tipe tertutup ---")
vm2 = ViewModelAman(Repo())
vm2.muat("A1B024001")
print("  berhasil : " + " -> ".join(vm2._log))
vm2._log.clear()
vm2.muat("X999")
print("  gagal    : " + " -> ".join(vm2._log))
print("")
print("  Keadaan akhirnya Gagal, TITIK. Tidak ada data lama")
print("  yang menempel, karena tidak ada tempat untuk")
print("  menaruhnya. Cacat bagian 2 tidak bisa ditulis lagi.")

# --------------------------------------------
# 4. Back stack navigasi
# --------------------------------------------
class BackStack:
    def __init__(self, awal):
        self.tumpukan = [awal]
    def ke(self, rute, pop_sampai=None, inklusif=False):
        if pop_sampai is not None:
            while self.tumpukan:
                atas = self.tumpukan[-1]
                if atas == pop_sampai:
                    if inklusif:
                        self.tumpukan.pop()
                    break
                self.tumpukan.pop()
        self.tumpukan.append(rute)
    def kembali(self):
        if len(self.tumpukan) > 1:
            self.tumpukan.pop()
            return True
        return False          # keluar dari aplikasi
    def __str__(self):
        return " > ".join(self.tumpukan)

print("")
print("--- back stack tanpa popUpTo ---")
bs = BackStack("daftar")
for i in range(1, 4):
    bs.ke("detail/" + str(i))
    bs.ke("daftar")
print("  " + str(bs))
print("  kedalaman: " + str(len(bs.tumpukan)))
print("  Pengguna harus menekan Kembali "
      + str(len(bs.tumpukan) - 1) + " kali untuk keluar,")
print("  dan tiap 'daftar' di tumpukan adalah layar yang")
print("  masih memegang memorinya.")

print("")
print("--- dengan popUpTo(daftar) inklusif ---")
bs2 = BackStack("daftar")
for i in range(1, 4):
    bs2.ke("detail/" + str(i))
    bs2.ke("daftar", pop_sampai="daftar", inklusif=True)
print("  " + str(bs2))
print("  kedalaman: " + str(len(bs2.tumpukan)))

print("")
print("--- alur masuk: setelah login, jangan bisa kembali ---")
bs3 = BackStack("splash")
bs3.ke("login", pop_sampai="splash", inklusif=True)
print("  setelah login dibuka : " + str(bs3))
bs3.ke("beranda", pop_sampai="login", inklusif=True)
print("  setelah berhasil     : " + str(bs3))
print("  tekan Kembali        : "
      + ("masih di aplikasi" if bs3.kembali() else "KELUAR aplikasi"))
print("")
print("  Tanpa popUpTo, menekan Kembali dari beranda akan")
print("  mengembalikan pengguna ke layar login yang sudah")
print("  dilewati -- cacat yang sangat sering terjadi.")

# --------------------------------------------
# 5. Kirim ID, bukan objek
# --------------------------------------------
print("")
print("--- apa yang boleh dikirim antar layar ---")
CARA = [
    ("detail/{id}",              "ID saja", "BENAR"),
    ("detail?nama=..&ipk=..",    "beberapa nilai kecil", "boleh"),
    ("objek Mahasiswa lengkap",  "seluruh objek", "SALAH"),
]
for rute, isi, nilai in CARA:
    print("  " + rute.ljust(28) + isi.ljust(24) + nilai)
print("")
print("  Objek yang dikirim akan BASI: layar detail menampilkan")
print("  data lama meski sumbernya sudah berubah. Kirim ID,")
print("  lalu biarkan layar detail membaca sendiri dari")
print("  repository -- satu sumber kebenaran tetap satu.")` },
  output: `--- tiga lapis arsitektur yang dianjurkan ---
  UI Layer      Composable + ViewModel
      menampilkan keadaan, mengirim peristiwa
  Domain Layer  Use Case (opsional)
      aturan bisnis yang dipakai ulang banyak layar
  Data Layer    Repository + sumber data
      SATU sumber kebenaran untuk tiap jenis data

  Aturan arahnya: lapis atas boleh mengenal lapis
  bawah, TIDAK sebaliknya. Repository tidak pernah
  tahu ada layar; kalau ia tahu, ia tidak bisa
  dipakai layar kedua.

--- aliran data satu arah ---
  keadaan 1 : muat=True  data=None  galat=None
  keadaan 2 : muat=False  data=Haikal Satrio P.  galat=None

  UI cukup menggambar state yang terakhir dipancarkan.
  Ia tidak pernah memanggil jaringan dan tidak pernah
  menyimpan salinan datanya sendiri.

--- sekarang gagal, dan perhatikan cacatnya ---
  keadaan 1 : muat=True
              data=Haikal Satrio P.
              galat=None
  keadaan 2 : muat=False
              data=Haikal Satrio P.
              galat=mahasiswa tidak ditemukan

  Keadaan terakhir memuat data DAN galat sekaligus.
  Layar akan menampilkan nama lama beserta pesan
  'tidak ditemukan' -- dua hal yang bertentangan.
  Cacat ini tidak dilaporkan siapa pun, karena tidak
  ada yang melarangnya.

--- kenapa tiga boolean terpisah berbahaya ---
  muat   data   galat   masuk akal?
  False  False  False   ya
  False  False  True    ya
  False  True   False   ya
  False  True   True    TIDAK
  True   False  False   ya
  True   False  True    TIDAK
  True   True   False   TIDAK
  True   True   True    TIDAK

  8 kombinasi, hanya 4 yang berarti. Dan bagian 2
  barusan menghasilkan DUA di antara yang tidak masuk
  akal: (muat, data) saat memuat ulang, lalu (data,
  galat) di akhir. Keduanya tidak dilarang oleh apa
  pun, jadi keduanya terjadi.

--- versi dengan satu tipe tertutup ---
  berhasil : Memuat -> Berhasil
  gagal    : Memuat -> Gagal

  Keadaan akhirnya Gagal, TITIK. Tidak ada data lama
  yang menempel, karena tidak ada tempat untuk
  menaruhnya. Cacat bagian 2 tidak bisa ditulis lagi.

--- back stack tanpa popUpTo ---
  daftar > detail/1 > daftar > detail/2 > daftar > detail/3 > daftar
  kedalaman: 7
  Pengguna harus menekan Kembali 6 kali untuk keluar,
  dan tiap 'daftar' di tumpukan adalah layar yang
  masih memegang memorinya.

--- dengan popUpTo(daftar) inklusif ---
  daftar
  kedalaman: 1

--- alur masuk: setelah login, jangan bisa kembali ---
  setelah login dibuka : login
  setelah berhasil     : beranda
  tekan Kembali        : KELUAR aplikasi

  Tanpa popUpTo, menekan Kembali dari beranda akan
  mengembalikan pengguna ke layar login yang sudah
  dilewati -- cacat yang sangat sering terjadi.

--- apa yang boleh dikirim antar layar ---
  detail/{id}                 ID saja                 BENAR
  detail?nama=..&ipk=..       beberapa nilai kecil    boleh
  objek Mahasiswa lengkap     seluruh objek           SALAH

  Objek yang dikirim akan BASI: layar detail menampilkan
  data lama meski sumbernya sudah berubah. Kirim ID,
  lalu biarkan layar detail membaca sendiri dari
  repository -- satu sumber kebenaran tetap satu.`,

  proyek: [
    {
      nama: 'WaktuKu: tiga lapis dan rute bertipe',
      isi: `\`AppContainer\` menyusun dependensi secara manual: \`OfflineTaskRepository\` dibuat dari \`TaskDao\` Room, dan semua ViewModel hanya mengenal \`TaskRepository\` yang berupa interface. Navigasinya memakai rute bertipe: \`HomeRoute\`, \`TimerRoute\` dengan \`taskId\` opsional, dan \`TaskDetailRoute\` dengan \`taskId\` wajib. Yang dikirim hanya ID; \`TaskDetailViewModel\` membacanya sendiri dari \`SavedStateHandle\`.

\`HomeScreen\` tidak mengenal \`NavController\`. Ia hanya melapor \`onTaskClick\` dan \`onStartFocus\`, dan \`WaktuKuNavHost\` yang menerjemahkannya menjadi perpindahan layar.`
    },
    {
      nama: 'WaktuKu: tiga keputusan navigasi yang tercatat di komentar',
      isi: `1. **Satu timer untuk seluruh aplikasi.** \`PomodoroViewModel\` dibuat di \`WaktuKuNavHost\`, di luar blok \`composable\`, sehingga menjadi milik Activity. Sebelumnya ia dibuat di dalam \`TimerScreen\`, dan menekan Kembali ikut membuang timernya.
2. **Kembali sampai Beranda.** Layar detail memakai \`popBackStack(HomeRoute, inclusive = false)\`, bukan \`popBackStack()\` biasa. Bila pengguna menekan Kembali tepat saat penyimpanan selesai, \`onBack\` terpanggil dua kali, dan pemanggilan kedua akan membuang Beranda sehingga layar kosong.
3. **Tab bawah tanpa saveState.** Pindah tab memakai \`popUpTo(startDestination)\` dan \`launchSingleTop\`, tetapi sengaja tanpa \`saveState\`/\`restoreState\` seperti contoh resmi. Layar Fokus bisa dibuka dari kartu tugas di atas Beranda; dengan \`saveState\`, tumpukan itu tersimpan atas nama Beranda, dan menekan tab Beranda malah melempar pengguna kembali ke Fokus.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengirim objek lengkap sebagai argumen navigasi.',
      kenapa: 'Objek yang dikirim adalah salinan yang dibuat saat navigasi terjadi, dan tidak ada yang memperbaruinya. Setelah datanya berubah di tempat lain, layar tujuan tetap menampilkan salinan lama, dan aplikasinya kini punya dua kebenaran yang salah satunya tidak berpemilik.',
      benar: 'Kirim ID saja, lalu biarkan layar tujuan membaca sendiri dari repository setiap kali dibuka.'
    },
    {
      salah: 'Berpindah ke beranda setelah login tanpa popUpTo.',
      kenapa: 'Layar login tetap berada di back stack, sehingga menekan Kembali dari beranda mengembalikan pengguna ke layar yang secara logis sudah tidak berlaku baginya. Tidak ada galat yang muncul, tetapi aplikasinya terasa rusak.',
      benar: 'Pakai popUpTo dengan inclusive true untuk membuang layar yang sudah selesai tugasnya dari tumpukan.'
    },
    {
      salah: 'Menyimpan tiga variabel terpisah untuk memuat, data, dan galat.',
      kenapa: 'Tiga boolean memberi delapan kombinasi sementara hanya empat yang berarti, sehingga keadaan seperti data ada bersamaan dengan galat ada bisa terjadi tanpa dilarang apa pun. Layarnya lalu menampilkan data lama beserta pesan gagal.',
      benar: 'Nyatakan keadaan layar sebagai satu sealed interface berisi kemungkinan yang sah saja, sehingga keadaan mustahil tidak bisa ditulis.'
    },
    {
      salah: 'Memanggil API langsung dari beberapa layar tanpa melewati repository.',
      kenapa: 'Tiap layar menyimpan hasilnya sendiri, sehingga dua layar bisa menampilkan angka yang berbeda ketika salah satunya lebih dulu menyegarkan. Tidak ada satu tempat pun yang bisa disebut sebagai jawaban yang benar.',
      benar: 'Letakkan seluruh pengambilan data di repository, dan biarkan tiap layar membaca dari sana.'
    },
    {
      salah: 'Memberi ViewModel akses ke Context atau View.',
      kenapa: 'ViewModel hidup lebih lama daripada Activity, sehingga memegang Context berarti menahan objek yang sudah mati dan membocorkan memorinya. Selain itu ViewModel jadi tidak bisa diuji tanpa menjalankan perangkat.',
      benar: 'Kirim yang dibutuhkan lewat parameter atau injeksi, dan biarkan ViewModel hanya mengenal data dan aturan.'
    },
    {
      salah: 'Membiarkan back stack tumbuh setiap kali pengguna bolak-balik antar dua layar.',
      kenapa: 'Tiap pemanggilan navigate menumpuk layar baru, sehingga setelah beberapa putaran tumpukannya berisi banyak salinan layar yang sama dan semuanya masih memegang memorinya. Pengguna juga harus menekan Kembali berkali-kali untuk keluar.',
      benar: 'Gunakan popUpTo saat kembali ke layar yang sudah ada di tumpukan, atau pakai popBackStack alih-alih navigate.'
    }
  ],

  analogi: `Bayangkan **tumpukan nampan di kantin**.

Tiap kali kamu pindah layar, satu nampan ditaruh di atas. Tiap kali menekan Kembali, satu nampan diangkat.

Kalau kamu bolak-balik daftar-menu dan detail-makanan lima kali, ada **sebelas nampan** di tumpukan. Untuk keluar dari kantin, kamu harus mengangkatnya satu per satu.

Dan tiap nampan itu **masih ada isinya** — masih memakan tempat, masih harus dicuci.

\`popUpTo\` adalah instruksi *"sebelum menaruh nampan ini, angkat dulu sampai nampan daftar-menu"*. Tumpukannya tidak pernah tumbuh.

Sekarang bagian ID versus objek.

Bayangkan nampan detail-makanan itu membawa **foto makanan** yang diambil saat kamu memilihnya. Kamu kembali, penjualnya mengganti menunya, kamu buka lagi nampan yang sama — dan fotonya **masih yang lama**.

Alternatifnya: nampannya cuma membawa **nomor menu**. Setiap kali dibuka, ia melihat ke papan menu yang asli.

Papan menu bisa berubah kapan saja, dan nampan yang cuma membawa nomor **selalu benar**.`,

  latihan: [
    'Sebutkan tiga lapis arsitektur yang dianjurkan beserta tugas masing-masing, dan jelaskan aturan arah ketergantungannya.',
    'Jelaskan maksud keadaan turun dan peristiwa naik, lalu jelaskan kenapa UI tidak boleh menyimpan salinan datanya sendiri.',
    'Daftar semua kombinasi dari tiga variabel memuat, data, dan galat, lalu tandai mana yang tidak masuk akal.',
    'Tulis ulang keadaan layar itu sebagai satu sealed interface, dan jelaskan kenapa keadaan mustahilnya jadi tidak bisa ditulis.',
    'Gambar isi back stack setelah pengguna bolak-balik daftar dan detail tiga kali, tanpa popUpTo dan dengan popUpTo.',
    'Tulis pemanggilan navigate untuk pindah ke beranda setelah login sehingga menekan Kembali langsung keluar dari aplikasi.',
    'Jelaskan dua alasan kenapa argumen navigasi sebaiknya hanya berisi ID, bukan objek lengkap.',
    'Sebutkan tiga jenis layar yang sebaiknya dibuang dari back stack setelah selesai tugasnya, beserta alasannya.',
    'Jelaskan kenapa ViewModel tidak boleh memegang Context, dan sebutkan dua akibatnya.',
    'Sebutkan padanan Navigation Compose, ViewModel, dan StateFlow di Flutter, lalu jelaskan bagian mana yang gagasannya sama.'
  ]
});


TOPICS.push({
  id: 'mobile-networking-rilis',
  judul: 'Networking, Offline & Rilis Aplikasi',
  kategori: 'mobile',
  tag: ['REST API', 'Retrofit', 'coroutine', 'offline-first', 'exponential backoff', 'APK', 'AAB', 'versionCode'],
  ringkas: 'Lima andaian tentang jaringan yang benar di emulator dan salah di tangan pengguna.',

  fungsi: `**Membuat aplikasi tetap berguna saat jaringan buruk, lalu menerbitkannya dengan benar.**

Terpakai di:

- **Hampir semua aplikasi** — sedikit yang tidak bicara dengan server
- **Tugas mata kuliah** — Networking dan deployment ada di rencana pertemuan
- **Menerbitkan aplikasi** ke Play Store atau App Store
- **Menghindari keluhan** yang tidak pernah muncul saat pengembangan

Yang paling banyak menemukan cacat dalam satu langkah: **matikan jaringan lalu uji ulang.**

Lima andaian tentang jaringan yang benar di emulator semuanya salah di tangan pengguna.

Dan satu hal yang tidak boleh hilang dari rencana rilismu: **cadangkan keystore-mu.** Kehilangannya berarti aplikasi yang sudah terbit tidak bisa diperbarui — selamanya.`,

  feynman: {
    inti: `Bayangkan aplikasimu memakai **kurir motor** untuk mengambil data.

Di emulator dengan WiFi kampus, kurirnya selalu tiba cepat. Di tangan pengguna, kurir itu bisa terjebak macet, kehujanan, nyasar, dan setiap kilometernya memakan kuota. Aplikasi yang baik menyimpan **salinan di rumah**, jadi yang ditampilkan lebih dulu adalah salinan itu (offline-first). Ia juga jujur kepada pengguna: "sedang diantar", "sudah sampai", atau "gagal, coba lagi".

Saat mencoba lagi, jangan semua orang menelepon kurir pada detik yang sama. Tunggu makin lama setiap kali gagal, dan tambahkan sedikit acakan.

Merilis aplikasi itu seperti **menyegel paket dengan stempel pribadi** (keystore). Kalau stempelnya hilang, kamu tidak bisa lagi mengirim pembaruan sebagai pengirim yang sama.`,
    istilah: [
      { awam: 'kurir motor di jalanan', teknis: 'panggilan jaringan (REST API)' },
      { awam: 'salinan di rumah', teknis: 'offline-first: basis data lokal sebagai sumber tampilan' },
      { awam: '"sedang diantar, sampai, gagal"', teknis: 'tiga keadaan wajib: memuat, berhasil, galat' },
      { awam: 'menunggu makin lama dengan sedikit acakan', teknis: 'exponential backoff dengan jitter' },
      { awam: 'stempel pribadi', teknis: 'keystore penandatanganan rilis' },
      { awam: 'nomor urut kiriman', teknis: '\`versionCode\`' },
      { awam: 'paket yang dirakit sesuai HP penerima', teknis: 'Android App Bundle (AAB)' }
    ],
    uji: [
      'Kenapa menguji di emulator dengan WiFi kampus tidak cukup?',
      'Kenapa jeda coba ulang perlu diberi acakan?',
      'Apa akibatnya bila keystore rilis hilang?'
    ]
  },

  praktik: {
    tujuan: `Aplikasimu tetap berguna tanpa jaringan, memulihkan diri dengan sopan dari kegagalan, dan siap diunggah.`,
    alat: [
      'Android Studio',
      'Retrofit atau paket http',
      'Room atau sqflite',
      'Emulator'
    ],
    langkah: [
      { judul: 'Uji dengan jaringan dimatikan',
        isi: `Sebelum menambah apa pun, matikan jaringan emulator dan jalankan aplikasimu.

Catat apa yang terjadi. Biasanya: layar kosong, pemutar tanpa akhir, atau berhenti mendadak. Ketiganya cacat.` },
      { judul: 'Tangani ketiga keadaan',
        isi: `Tiap panggilan jaringan punya tiga akhir: **sedang memuat**, **berhasil**, **gagal**.

Yang ketiga butuh pesan jelas **dan** tombol coba lagi. Layar yang berputar selamanya adalah kegagalan yang tidak diberitahukan.` },
      { judul: 'Tambahkan jeda berlipat dengan acakan',
        isi: `Jangan mencoba lagi seketika, dan jangan pada jeda tetap.

- jeda berlipat: 1, 2, 4, 8, sampai batas
- acakan: ambil nilai acak antara nol dan jeda itu

Tanpa acakan, semua aplikasi mencoba lagi serentak dan server yang baru pulih roboh lagi.` },
      { judul: 'Pilih galat mana yang layak diulang',
        isi: `Tanyakan satu hal: **apakah penyebabnya bisa hilang dengan sendirinya?**

- **500, 503, timeout** → ya, ulangi
- **400, 401, 404** → jangan, akan gagal lagi dan membuang kuota pengguna` },
      { judul: 'Terapkan offline-first',
        isi: `Simpan hasilnya di Room atau sqflite, lalu jadikan penyimpanan lokal itu **sumber tampilan**.

Jaringan hanya menyegarkan. Buka aplikasimu tanpa jaringan: layarnya harus tetap terisi.` },
      { judul: 'Uji jaringan yang lambat, bukan cuma yang mati',
        isi: `Di emulator, atur kecepatan jaringan ke GPRS atau EDGE.

Yang mati mudah ditangani. Yang **lambat** lebih jahat: permintaan setengah jalan, timeout di tempat yang tidak diduga, dan pengguna menekan tombol dua kali.` },
      { judul: 'Buat keystore dan cadangkan',
        isi: `Buat keystore untuk penandatanganan, lalu **salin ke tempat lain yang aman** beserta kata sandinya.

Aktifkan Play App Signing. Ini satu-satunya kesalahan di daftar ini yang **tidak bisa diperbaiki** kemudian.` },
      { judul: 'Bangun dan uji varian rilis',
        isi: `Bangun varian rilis yang sudah diperkecil R8, lalu jalankan di **perangkat nyata**.

Pengaburan mengganti nama kelas, sehingga pembacaan JSON lewat pantulan bisa rusak. Versi debug jalan sempurna, versi rilis macet.` },
      { judul: 'Unggah AAB, bukan APK',
        isi: `Bangun Android App Bundle. Play Store menyusun paket khusus tiap perangkat, jadi unduhannya jauh lebih kecil.

Naikkan \`versionCode\` tiap unggahan — ia harus selalu naik dan tidak bisa dipakai ulang.` },
      { judul: 'Pasang pelaporan macet sebelum rilis',
        isi: `Pasang Crashlytics atau sejenisnya, lalu pantau **crash-free rate** setelah terbit.

Pengguna seluler jarang mengeluh; mereka menghapus aplikasinya. Tanpa pelaporan, kamu tidak akan pernah tahu.` }
    ],
    cek: [
      'Aplikasimu tetap menampilkan isi saat jaringan dimatikan',
      'Setiap kegagalan jaringan punya pesan jelas dan tombol coba lagi',
      'Keystore-mu sudah dicadangkan di tempat terpisah'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa mencoba lagi harus diacak',

  konsep: `
Aplikasi seluler hampir selalu bicara dengan server. Dan jaringan seluler **tidak seperti localhost** — inilah sumber sebagian besar keluhan pengguna yang tidak pernah muncul saat pengembangan.

**Lima andaian yang salah**

| Andaian | Kenyataannya |
|---|---|
| selalu tersambung | kereta, lift, pedesaan |
| cepat | 3G di jam sibuk |
| stabil | berpindah WiFi ke seluler |
| gratis | kuota berbayar per MB |
| selalu berhasil | server balas 500 atau timeout |

Kelimanya benar di emulator. Karena itu **matikan jaringan** dan uji ulang — itu satu langkah yang paling banyak menemukan cacat.

**Memanggil API**

Di Android: **Retrofit** untuk mendefinisikan titik akhir sebagai antarmuka, **Moshi** atau **Kotlinx Serialization** untuk mengubah JSON menjadi objek, dan **coroutine** supaya panggilannya tidak menahan tampilan.

Di Flutter: paket **http** untuk yang sederhana, **dio** untuk yang butuh pencegat dan pembatalan, \`async\` dan \`await\` untuk asinkronnya.

Aturan yang berlaku di keduanya: **panggilan jaringan tidak pernah di lapisan tampilan**. Ia ada di repository, dipanggil dari ViewModel.

**Tiga keadaan wajib**

Tiap panggilan jaringan punya **tiga** kemungkinan akhir, dan ketiganya harus punya tampilan:

- **sedang memuat** — pengguna tahu ada yang berjalan
- **berhasil** — datanya tampil
- **gagal** — pesan yang jelas **dan** tombol coba lagi

Yang paling sering dilupakan yang ketiga. Layar yang berputar selamanya adalah kegagalan yang tidak diberi tahu.

**Mencoba lagi: jeda berlipat dengan acakan**

Kalau panggilan gagal karena sebab sementara, coba lagi. Tetapi **jangan langsung**, dan **jangan pada jeda tetap**.

- **jeda berlipat** — 1 detik, 2, 4, 8, 16, sampai batas
- **acakan** (*jitter*) — ambil nilai acak antara nol dan jeda itu

Acakannya penting. Kalau server sempat mati dan sepuluh ribu aplikasi mencoba lagi pada detik yang sama, server yang baru pulih **langsung roboh lagi**.

**Tidak semua galat layak dicoba lagi**

| Kode | Arti | Coba lagi? |
|---|---|---|
| 400 | permintaan kita salah | jangan, akan salah lagi |
| 401 | belum masuk | jangan, minta login |
| 404 | tidak ada | jangan, memang tidak ada |
| 429 | terlalu sering | ya, tunggu sesuai header |
| 500 | server bermasalah | ya, dengan jeda berlipat |
| 503 | server sibuk | ya, dengan jeda berlipat |

Yang layak dicoba lagi hanya galat yang penyebabnya **sementara**. Mencoba lagi galat 4xx membuang kuota pengguna dan tidak akan pernah berhasil.

**Offline-first**

Simpan hasilnya di **Room** (Android) atau **sqflite** / **Hive** (Flutter), lalu jadikan penyimpanan lokal itu **sumber tampilan**. Jaringan hanya menyegarkannya.

Akibatnya: layar terisi **seketika** saat dibuka, dan tetap berguna saat jaringan mati. Ini bukan fitur tambahan — di aplikasi seluler ini perilaku yang diharapkan.

**Menyiapkan rilis**

- **Penandatanganan** — buat *keystore* dan **simpan baik-baik**. Kehilangan keystore berarti tidak bisa memperbarui aplikasi yang sudah terbit, selamanya, kecuali memakai Play App Signing.
- **R8 / ProGuard** — memperkecil dan mengaburkan kode. Uji versi rilisnya, karena pengaburan bisa merusak kode yang mengandalkan nama kelas.
- **AAB, bukan APK** — Play Store menyusun paket khusus tiap perangkat, sehingga unduhannya jauh lebih kecil.
- **versionCode dan versionName** — yang pertama untuk mesin dan harus selalu naik; yang kedua untuk manusia dan boleh apa saja.
- **Jalur bertahap** — internal testing, closed, open, lalu produksi. Rilis bertahap memungkinkan penghentian sebelum semua pengguna terkena.

Di iOS padanannya: sertifikat dan *provisioning profile*, TestFlight untuk uji, App Store Connect untuk terbit.

**Setelah terbit**

Pasang pelaporan macet seperti **Crashlytics** dan pantau **crash-free rate**. Cacat yang tidak dilaporkan tidak akan pernah kamu ketahui, karena pengguna seluler jarang mengeluh — mereka **menghapus aplikasinya**.
`,

  logicSyntax: [
    {
      bahasa: 'kotlin',
      kode: '// COBA LAGI DENGAN JEDA BERLIPAT + ACAKAN\n\nsuspend fun <T> cobaLagi(\n    maks: Int = 5,\n    dasar: Long = 1000,\n    batas: Long = 32000,\n    blok: suspend () -> T\n): T {\n    var jeda = dasar\n    repeat(maks - 1) { percobaan ->\n        try {\n            return blok()\n        } catch (e: IOException) {\n            // hanya galat SEMENTARA yang diulang\n            delay(Random.nextLong(0, jeda))     // full jitter\n            jeda = minOf(jeda * 2, batas)\n        }\n    }\n    return blok()          // percobaan terakhir, biarkan melempar\n}',
      penjelasan: `
Tiga bagian kecil di fungsi ini masing-masing menyelesaikan masalah yang berbeda, dan menghilangkan salah satunya membuat sisanya tidak berguna.

**Bagian pertama: jedanya berlipat.**

Kenapa tidak mencoba lagi setiap satu detik saja? Karena penyebab kegagalan menentukan berapa lama ia berlangsung.

Kalau server sedang dinyalakan ulang, ia butuh belasan detik. Mencoba tiap detik selama itu berarti dua belas permintaan yang **pasti gagal** — membuang baterai pengguna, membuang kuotanya, dan menambah beban server yang sedang berusaha bangkit.

Jeda berlipat membuat percobaan awal cepat, untuk gangguan yang sekejap, lalu **melambat sendiri** untuk gangguan yang panjang. Ia menyesuaikan tanpa perlu tahu penyebabnya.

**Bagian kedua: batasnya.**

Tanpa \`batas\`, jedanya jadi 1, 2, 4, ... 1024, 2048 detik. Aplikasi yang menunggu setengah jam sebelum mencoba lagi sama saja dengan menyerah, tetapi tanpa memberi tahu penggunanya.

Batas 32 detik menjaga aplikasinya tetap responsif ketika jaringannya pulih.

**Bagian ketiga, dan yang paling sering hilang: acakannya.**

Bayangkan sepuluh ribu aplikasi yang semuanya gagal pada detik yang sama karena servernya mati. Tanpa acakan, semuanya menunggu 1 detik, lalu semuanya mencoba pada detik yang sama. Lalu 2 detik, lalu 4 — **selalu serempak**.

Server yang baru pulih menerima sepuluh ribu permintaan dalam satu kedipan dan **roboh lagi**. Lalu semuanya mencoba lagi bersamaan. Sistemnya terkunci dalam putaran ini dan tidak bisa pulih sendiri.

Dengan \`Random.nextLong(0, jeda)\` — disebut *full jitter* — tiap aplikasi menunggu selama antara nol dan jedanya. Sepuluh ribu permintaan **menyebar merata** sepanjang jendela itu. Servernya menerima beban yang menanjak, bukan menghantam.

Perhatikan bahwa acakan **tidak memperbaiki apa pun untuk satu pengguna**. Aplikasi tunggal tidak peduli menunggu 2 detik atau 1,3 detik. Yang diperbaikinya adalah **perilaku bersama** — dan itu jenis masalah yang tidak akan pernah muncul saat kamu menguji sendirian.

Satu hal terakhir, dan ini menentukan: perhatikan bahwa hanya \`IOException\` yang ditangkap.

Mencoba lagi galat **400** tidak akan pernah berhasil, karena permintaannya memang salah bentuk. Mencoba lagi **401** juga tidak, karena yang dibutuhkan pengguna masuk kembali, bukan menunggu. Mencoba lagi **404** paling percuma — datanya memang tidak ada.

Mengulang galat yang penyebabnya tetap berarti membuang kuota pengguna untuk sesuatu yang **dijamin gagal**. Tanyakan satu hal sebelum mengulang: *"apakah penyebabnya bisa hilang dengan sendirinya?"* Kalau tidak, jangan ulangi — laporkan.
`
    }
  ],

  kode: { python: String.raw`# ============================================
# Networking, penyimpanan lokal, dan rilis
# ============================================
import random

# --------------------------------------------
# 1. Jaringan seluler tidak seperti localhost
# --------------------------------------------
print("--- andaian yang salah tentang jaringan ---")
ANDAIAN = [
    ("selalu tersambung",   "kereta, lift, pedesaan"),
    ("cepat",               "3G di jam sibuk"),
    ("stabil",              "berpindah dari WiFi ke seluler"),
    ("gratis",              "kuota berbayar per MB"),
    ("selalu berhasil",     "server balas 500 atau timeout"),
]
for salah, nyata in ANDAIAN:
    print("  '" + salah + "'")
    print("      kenyataannya: " + nyata)
print("")
print("  Kelima andaian itu benar di emulator dan salah di")
print("  tangan pengguna. Uji dengan mematikan jaringan.")

# --------------------------------------------
# 2. Coba lagi dengan jeda berlipat + acakan
# --------------------------------------------
def jeda(percobaan, dasar=1.0, batas=32.0, acak=True, rng=None):
    t = min(dasar * (2 ** (percobaan - 1)), batas)
    if acak:
        t = rng.uniform(0, t)          # full jitter
    return t

print("")
print("--- jeda sebelum mencoba lagi ---")
print("  " + "percobaan".rjust(10) + "tanpa acakan".rjust(15)
      + "dengan acakan".rjust(16))
r = random.Random(3)
for p in range(1, 7):
    tetap = jeda(p, acak=False)
    berubah = jeda(p, acak=True, rng=r)
    print("  " + str(p).rjust(10) + ("%.1f s" % tetap).rjust(15)
          + ("%.1f s" % berubah).rjust(16))
print("")
print("  Kenapa perlu diacak: kalau server sempat mati dan")
print("  10.000 aplikasi mencoba lagi pada detik yang sama,")
print("  server yang baru pulih langsung roboh lagi.")

# --------------------------------------------
# 3. Tanpa acakan semua serentak, dengan acakan menyebar
# --------------------------------------------
print("")
print("--- 10.000 aplikasi mencoba lagi setelah server mati ---")
r2 = random.Random(5)
tanpa = {}
dengan = {}
for _ in range(10_000):
    d1 = int(jeda(3, acak=False))
    d2 = int(jeda(3, acak=True, rng=r2))
    tanpa[d1] = tanpa.get(d1, 0) + 1
    dengan[d2] = dengan.get(d2, 0) + 1
print("  tanpa acakan  -> puncak " + str(max(tanpa.values()))
      + " permintaan pada detik yang sama")
print("  dengan acakan -> puncak " + str(max(dengan.values()))
      + " permintaan pada detik tersibuk")

# --------------------------------------------
# 4. Kode status: mana yang layak dicoba lagi
# --------------------------------------------
print("")
print("--- kapan boleh mencoba lagi ---")
STATUS = [
    (200, "berhasil",              "tidak perlu"),
    (400, "permintaan kita salah", "JANGAN -- akan salah lagi"),
    (401, "belum masuk",           "JANGAN -- minta login"),
    (404, "tidak ada",             "JANGAN -- memang tidak ada"),
    (429, "terlalu sering",        "ya, tunggu sesuai header"),
    (500, "server bermasalah",     "ya, dengan jeda berlipat"),
    (503, "server sibuk",          "ya, dengan jeda berlipat"),
]
print("  " + "kode".rjust(5) + "  " + "arti".ljust(24) + "coba lagi?")
for kode, arti, saran in STATUS:
    print("  " + str(kode).rjust(5) + "  " + arti.ljust(24) + saran)
print("")
print("  Mencoba lagi galat 4xx membuang kuota pengguna dan")
print("  tidak akan pernah berhasil. Yang layak dicoba lagi")
print("  hanya galat yang penyebabnya SEMENTARA.")

# --------------------------------------------
# 5. Offline-first: cache lokal sebagai sumber tampilan
# --------------------------------------------
class Lokal:
    def __init__(self): self.isi = None
    def simpan(self, d): self.isi = d
    def baca(self): return self.isi

class Jaringan:
    def __init__(self, hidup=True): self.hidup = hidup
    def ambil(self):
        if not self.hidup:
            raise ConnectionError("tidak ada jaringan")
        return "20 mata kuliah (dari server)"

def tampilkan(lokal, net):
    """Offline-first: tampilkan lokal dulu, segarkan di belakang."""
    langkah = []
    awal = lokal.baca()
    langkah.append("tampil segera : " + (awal or "(kosong, tampilkan pemuat)"))
    try:
        baru = net.ambil()
        lokal.simpan(baru)
        langkah.append("segarkan      : " + baru)
    except ConnectionError as e:
        langkah.append("segarkan gagal: " + str(e))
        langkah.append("tetap tampil  : " + (awal or "(kosong -> pesan galat)"))
    return langkah

print("")
print("--- offline-first ---")
lokal = Lokal()
print("  [pemakaian pertama, jaringan hidup]")
for s in tampilkan(lokal, Jaringan(True)):
    print("    " + s)
print("  [pemakaian kedua, jaringan MATI]")
for s in tampilkan(lokal, Jaringan(False)):
    print("    " + s)
print("")
print("  Layar tidak pernah kosong dan tidak pernah berputar")
print("  selamanya. Sumber tampilan adalah PENYIMPANAN LOKAL;")
print("  jaringan cuma menyegarkannya.")

# --------------------------------------------
# 6. Rilis: APK vs AAB
# --------------------------------------------
print("")
print("--- APK universal vs AAB ---")
BAGIAN = [
    ("kode aplikasi",       8.0, 8.0),
    ("gambar mdpi..xxxhdpi",12.0, 3.0),
    ("pustaka native 4 ABI",24.0, 6.0),
    ("terjemahan 30 bahasa", 3.0, 0.2),
]
print("  " + "bagian".ljust(24) + "APK (MB)".rjust(10)
      + "AAB (MB)".rjust(10))
for nama, a, b in BAGIAN:
    print("  " + nama.ljust(24) + ("%.1f" % a).rjust(10)
          + ("%.1f" % b).rjust(10))
ta = sum(x[1] for x in BAGIAN)
tb = sum(x[2] for x in BAGIAN)
print("  " + "-" * 44)
print("  " + "yang diunduh pengguna".ljust(24)
      + ("%.1f" % ta).rjust(10) + ("%.1f" % tb).rjust(10))
print("")
print("  Hemat " + ("%.0f%%" % ((1 - tb / ta) * 100))
      + ". Angka MB di atas ilustrasi, bukan hasil")
print("  pengukuran; yang nyata mekanismenya. Play Store")
print("  menyusun paket khusus tiap perangkat, jadi pengguna")
print("  tidak mengunduh gambar dan pustaka yang tidak")
print("  dipakai ponselnya.")

# --------------------------------------------
# 7. versionCode harus naik terus
# --------------------------------------------
print("")
print("--- versionCode vs versionName ---")
RILIS = [
    (1, "1.0.0", "rilis pertama"),
    (2, "1.0.1", "perbaikan cacat"),
    (3, "1.1.0", "fitur baru"),
    (3, "1.1.1", "lupa naikkan code"),
    (4, "2.0.0", "perombakan besar"),
]
sebelum = 0
for code, nama, catatan in RILIS:
    naik = code > sebelum
    tanda = "diterima" if naik else "DITOLAK Play Store"
    print("  code=" + str(code) + "  nama=" + nama.ljust(7)
          + catatan.ljust(22) + tanda)
    if naik:
        sebelum = code
print("")
print("  versionName untuk MANUSIA, boleh apa saja.")
print("  versionCode untuk MESIN, harus bilangan bulat yang")
print("  selalu naik. Sekali sebuah code dipakai, ia tidak")
print("  bisa dipakai ulang selamanya.")` },
  output: `--- andaian yang salah tentang jaringan ---
  'selalu tersambung'
      kenyataannya: kereta, lift, pedesaan
  'cepat'
      kenyataannya: 3G di jam sibuk
  'stabil'
      kenyataannya: berpindah dari WiFi ke seluler
  'gratis'
      kenyataannya: kuota berbayar per MB
  'selalu berhasil'
      kenyataannya: server balas 500 atau timeout

  Kelima andaian itu benar di emulator dan salah di
  tangan pengguna. Uji dengan mematikan jaringan.

--- jeda sebelum mencoba lagi ---
   percobaan   tanpa acakan   dengan acakan
           1          1.0 s           0.2 s
           2          2.0 s           1.1 s
           3          4.0 s           1.5 s
           4          8.0 s           4.8 s
           5         16.0 s          10.0 s
           6         32.0 s           2.1 s

  Kenapa perlu diacak: kalau server sempat mati dan
  10.000 aplikasi mencoba lagi pada detik yang sama,
  server yang baru pulih langsung roboh lagi.

--- 10.000 aplikasi mencoba lagi setelah server mati ---
  tanpa acakan  -> puncak 10000 permintaan pada detik yang sama
  dengan acakan -> puncak 2525 permintaan pada detik tersibuk

--- kapan boleh mencoba lagi ---
   kode  arti                    coba lagi?
    200  berhasil                tidak perlu
    400  permintaan kita salah   JANGAN -- akan salah lagi
    401  belum masuk             JANGAN -- minta login
    404  tidak ada               JANGAN -- memang tidak ada
    429  terlalu sering          ya, tunggu sesuai header
    500  server bermasalah       ya, dengan jeda berlipat
    503  server sibuk            ya, dengan jeda berlipat

  Mencoba lagi galat 4xx membuang kuota pengguna dan
  tidak akan pernah berhasil. Yang layak dicoba lagi
  hanya galat yang penyebabnya SEMENTARA.

--- offline-first ---
  [pemakaian pertama, jaringan hidup]
    tampil segera : (kosong, tampilkan pemuat)
    segarkan      : 20 mata kuliah (dari server)
  [pemakaian kedua, jaringan MATI]
    tampil segera : 20 mata kuliah (dari server)
    segarkan gagal: tidak ada jaringan
    tetap tampil  : 20 mata kuliah (dari server)

  Layar tidak pernah kosong dan tidak pernah berputar
  selamanya. Sumber tampilan adalah PENYIMPANAN LOKAL;
  jaringan cuma menyegarkannya.

--- APK universal vs AAB ---
  bagian                    APK (MB)  AAB (MB)
  kode aplikasi                  8.0       8.0
  gambar mdpi..xxxhdpi          12.0       3.0
  pustaka native 4 ABI          24.0       6.0
  terjemahan 30 bahasa           3.0       0.2
  --------------------------------------------
  yang diunduh pengguna         47.0      17.2

  Hemat 63%. Angka MB di atas ilustrasi, bukan hasil
  pengukuran; yang nyata mekanismenya. Play Store
  menyusun paket khusus tiap perangkat, jadi pengguna
  tidak mengunduh gambar dan pustaka yang tidak
  dipakai ponselnya.

--- versionCode vs versionName ---
  code=1  nama=1.0.0  rilis pertama         diterima
  code=2  nama=1.0.1  perbaikan cacat       diterima
  code=3  nama=1.1.0  fitur baru            diterima
  code=3  nama=1.1.1  lupa naikkan code     DITOLAK Play Store
  code=4  nama=2.0.0  perombakan besar      diterima

  versionName untuk MANUSIA, boleh apa saja.
  versionCode untuk MESIN, harus bilangan bulat yang
  selalu naik. Sekali sebuah code dipakai, ia tidak
  bisa dipakai ulang selamanya.`,

  proyek: [
    {
      nama: 'Praktikum Flutter "Toko Kita"',
      isi: `\`api.dart\` memakai paket \`http\` dan sudah membedakan jenis kegagalan: \`SocketException\` diubah menjadi \`FetchDataException('No Internet connection')\`, kode 400 menjadi \`BadRequestException\`, 401 dan 403 menjadi \`UnauthorisedException\`, 422 menjadi \`InvalidInputException\`, dan kode lain menjadi \`FetchDataException\`.

Langkah lanjutannya: belum ada batas waktu, jadi permintaan ke server yang tidak menjawab bisa menggantung lama. Tambahkan \`.timeout(...)\`, lalu coba ulang hanya untuk galat jaringan dan 5xx, tidak untuk 400 atau 422 yang pasti gagal lagi.`
    },
    {
      nama: 'CPMK04: keadaan muat dan galat jaringan',
      isi: `\`TransaksiController\` memakai \`enum StatusMuat { memuat, sukses, kosong, error }\`: tiga keadaan wajib ditambah keadaan **kosong**, supaya "belum ada transaksi" tidak tampil sebagai galat. Widget \`MemuatView\` menangani keadaan memuat, sedangkan \`PesanView.error\` menampilkan judul "Gagal memuat data" beserta tombol "Coba lagi"; keadaan kosong memakai \`PesanView\` yang lain dengan judul "Belum ada transaksi". \`pesan_error.dart\` mengenali galat jaringan, misalnya \`SocketException\`, \`TimeoutException\`, \`HandshakeException\`, dan teks seperti "Failed host lookup", lalu memberi pesan yang berbeda dari galat basis data.`
    },
    {
      nama: 'WaktuKu dan CPMK04: langkah lanjutan menuju rilis',
      isi: `Keduanya masih di tahap tugas kuliah, dan konfigurasinya menunjukkan itu. Varian rilis CPMK04 masih ditandatangani dengan kunci debug (komentar TODO bawaan templat Flutter), dengan versi \`0.1.0+1\`. WaktuKu memakai \`versionCode = 1\`, dan pengecilan kode untuk varian rilisnya dimatikan (\`optimization { enable = false }\`).

Bila ingin masuk Play Store: buat keystore sendiri dan cadangkan di luar folder proyek, nyalakan pengecilan kode lalu uji varian rilisnya, naikkan \`versionCode\` di setiap pembaruan, dan unggah AAB.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menguji aplikasi hanya di emulator dengan WiFi kampus yang stabil.',
      kenapa: 'Lima andaian tentang jaringan yang benar di emulator semuanya salah di tangan pengguna, mulai dari terputus di lift sampai server yang membalas 500. Cacat penanganan galat baru muncul setelah aplikasinya dipakai, dan pengguna seluler biasanya tidak mengeluh melainkan menghapusnya.',
      benar: 'Uji dengan mematikan jaringan, memperlambatnya, dan memutuskannya di tengah permintaan, sebelum aplikasinya dirilis.'
    },
    {
      salah: 'Mencoba lagi dengan jeda tetap yang sama untuk semua pengguna.',
      kenapa: 'Ketika server sempat mati, semua aplikasi gagal pada saat yang sama dan mencoba lagi pada saat yang sama pula. Server yang baru pulih menerima seluruh beban serentak dan roboh lagi, sehingga sistemnya tidak pernah bisa pulih sendiri.',
      benar: 'Pakai jeda berlipat dengan acakan penuh, sehingga percobaan ulang menyebar merata sepanjang jendela waktunya.'
    },
    {
      salah: 'Mencoba lagi setiap galat jaringan tanpa memeriksa kodenya.',
      kenapa: 'Galat 400, 401, dan 404 penyebabnya tetap dan tidak akan hilang dengan menunggu, sehingga mengulanginya membuang kuota dan baterai pengguna untuk sesuatu yang dijamin gagal.',
      benar: 'Ulangi hanya galat yang penyebabnya sementara, dan tanyakan lebih dulu apakah penyebabnya bisa hilang dengan sendirinya.'
    },
    {
      salah: 'Menampilkan pemutar tanpa akhir ketika panggilan jaringan gagal.',
      kenapa: 'Tiap panggilan punya tiga akhir yang mungkin, dan yang gagal butuh tampilannya sendiri. Layar yang berputar selamanya adalah kegagalan yang tidak diberitahukan, dan pengguna tidak punya cara mencoba lagi selain menutup aplikasinya.',
      benar: 'Sediakan tampilan gagal dengan pesan yang jelas dan tombol coba lagi, dan uji jalur itu dengan mematikan jaringan.'
    },
    {
      salah: 'Menjadikan jaringan sebagai sumber tampilan, tanpa penyimpanan lokal.',
      kenapa: 'Layar jadi kosong setiap kali dibuka sampai jaringannya menjawab, dan sama sekali tidak berguna ketika jaringannya mati. Di aplikasi seluler, terisi seketika bukan fitur tambahan melainkan perilaku yang diharapkan.',
      benar: 'Simpan hasilnya di basis data lokal, tampilkan dari sana, lalu segarkan dari jaringan di belakang layar.'
    },
    {
      salah: 'Mengunggah APK universal ke Play Store.',
      kenapa: 'APK universal memuat gambar untuk semua kerapatan layar, pustaka native untuk semua arsitektur, dan seluruh terjemahan, sehingga tiap pengguna mengunduh bagian yang tidak dipakai ponselnya. Ukuran unduhan berpengaruh langsung pada berapa orang menyelesaikan pemasangan.',
      benar: 'Unggah Android App Bundle, dan biarkan Play Store menyusun paket khusus untuk tiap perangkat.'
    },
    {
      salah: 'Menyimpan keystore di folder proyek yang tidak dicadangkan.',
      kenapa: 'Aplikasi yang sudah terbit hanya bisa diperbarui dengan kunci yang sama, sehingga kehilangan keystore berarti tidak bisa memperbarui aplikasinya selamanya dan harus menerbitkan aplikasi baru dari nol tanpa membawa penggunanya.',
      benar: 'Cadangkan keystore dan kata sandinya di tempat terpisah yang aman, dan aktifkan Play App Signing.'
    },
    {
      salah: 'Merilis tanpa menguji versi rilis yang sudah diperkecil R8.',
      kenapa: 'Pengaburan mengganti nama kelas dan metode, sehingga kode yang mengandalkan nama seperti pembacaan JSON lewat pantulan bisa rusak. Versi debug berjalan sempurna sementara versi yang sampai ke pengguna langsung macet.',
      benar: 'Bangun dan jalankan varian rilis di perangkat nyata sebelum mengunggah, dan sertakan aturan keep untuk kelas yang dibaca lewat pantulan.'
    }
  ],

  analogi: `Bayangkan **antrean di loket yang tiba-tiba tutup**.

Lima puluh orang sedang mengantre. Loketnya tutup mendadak, dan pengumumannya bilang *"coba lagi nanti"*.

Kalau semua orang menafsirkan "nanti" sebagai **lima menit**, maka lima menit kemudian lima puluh orang datang serentak ke loket yang baru buka. Petugasnya kewalahan, loketnya tutup lagi. Lima menit kemudian, hal yang sama.

Antreannya **tidak pernah selesai**, dan bukan karena petugasnya lambat.

Sekarang bayangkan pengumumannya berbunyi: *"coba lagi antara sekarang dan lima menit lagi, terserah kamu"*.

Orang-orang datang **tersebar**. Petugasnya melayani satu per satu, tetap buka, dan antreannya habis.

Tidak ada yang berubah pada petugasnya. Yang berubah cuma **kapan orang datang** — dan itu cukup untuk membedakan antara sistem yang pulih dan sistem yang terkunci.

Dan perhatikan: bagi **satu orang**, menunggu 5 menit atau 3 menit 20 detik sama saja. Acakannya tidak menolongnya sedikit pun.

Ia menolong **kerumunan** — dan kerumunan adalah hal yang tidak pernah kamu lihat saat menguji sendirian.`,

  latihan: [
    'Sebutkan lima andaian tentang jaringan yang benar di emulator dan salah di tangan pengguna, beserta contoh nyatanya.',
    'Sebutkan tiga keadaan yang wajib punya tampilan untuk tiap panggilan jaringan, dan jelaskan mana yang paling sering dilupakan.',
    'Hitung jeda percobaan ulang untuk enam percobaan dengan dasar 1 detik dan batas 32 detik, dengan dan tanpa acakan.',
    'Jelaskan kenapa acakan tidak menolong satu pengguna tetapi menyelamatkan servernya.',
    'Untuk kode status 400, 401, 404, 429, 500, dan 503, tentukan mana yang layak dicoba lagi beserta alasannya.',
    'Jelaskan pola offline-first, lalu gambar urutan langkahnya untuk pemakaian pertama dan pemakaian saat jaringan mati.',
    'Bandingkan APK universal dan AAB, dan jelaskan kenapa ukuran unduhan berpengaruh pada jumlah pemasangan.',
    'Jelaskan beda versionCode dan versionName, dan apa yang terjadi kalau versionCode tidak dinaikkan saat mengunggah.',
    'Jelaskan kenapa keystore harus dicadangkan, dan apa akibatnya kalau hilang.',
    'Jelaskan kenapa versi rilis yang sudah diperkecil R8 harus diuji terpisah dari versi debug.'
  ]
});

TOPICS.push({
  id: 'mobile-lifecycle',
  judul: 'Siklus Hidup Activity, Rotasi Layar & Process Death',
  kategori: 'mobile',
  tag: ['lifecycle', 'onPause', 'onStop', 'configuration change', 'process death', 'rememberSaveable', 'SavedStateHandle', 'ViewModel', 'timer'],
  ringkas: 'Urutan callback yang dipanggil Android saat aplikasi dibuka, ditinggal, diputar, atau dimatikan diam-diam, dan tempat menyimpan state supaya tidak ikut hilang.',

  fungsi: `**Membuat aplikasi yang tidak kehilangan data saat layar diputar, saat pengguna berpindah aplikasi, atau saat Android mematikan prosesnya diam-diam.**

Terpakai di:

- **Slide P2 Pemrograman Mobile** — siklus hidup Activity
- **Proyek Compose kelompok** — dialog yang tidak hilang saat rotasi dan timer yang tetap akurat
- **Formulir panjang** — ketikan pengguna tidak boleh lenyap hanya karena HP diputar
- **Uji aplikasi sebelum rilis** — mensimulasikan process death sebelum pengguna mengalaminya

Topik ini melanjutkan **State, Hoisting & ViewModel**, yang membahas state di dalam satu layar. Di sini pertanyaannya: state itu bertahan sampai kapan?`,

  feynman: {
    inti: `Bayangkan aplikasi seperti orang yang bekerja di sebuah meja.

Saat kamu membuka aplikasi, ia duduk dan mulai bekerja. Saat kamu menekan Home, ia berdiri meninggalkan meja, tetapi barangnya masih tertinggal di sana. Saat kamu memutar layar, Android menyuruhnya **membereskan meja dan pindah ke meja baru** yang bentuknya berbeda. Apa pun yang hanya ia ingat di kepala akan hilang.

Kadang, saat memori HP penuh, Android **mengusirnya dari ruangan tanpa pamit**. Kalau ia sempat menulis catatan kecil di saku, ia bisa melanjutkan pekerjaan begitu dipanggil kembali. Kalau ia menyimpan berkasnya di lemari, berkas itu aman bahkan setelah kamu sendiri menyuruhnya pulang.

Jadi pertanyaannya selalu sama: data ini harus bertahan sampai kejadian yang mana? Jawabannya menentukan di mana data itu disimpan.`,
    istilah: [
      { awam: 'duduk dan mulai bekerja', teknis: '`onCreate`, `onStart`, `onResume`' },
      { awam: 'berdiri meninggalkan meja', teknis: '`onPause`, lalu `onStop`' },
      { awam: 'pindah ke meja baru saat layar diputar', teknis: 'configuration change: Activity dihancurkan lalu dibuat ulang' },
      { awam: 'diusir tanpa pamit saat ruangan penuh', teknis: 'process death' },
      { awam: 'ingatan di kepala', teknis: '`remember`' },
      { awam: 'asisten yang ikut pindah meja, tetapi ikut terusir', teknis: '`ViewModel`' },
      { awam: 'catatan kecil di saku', teknis: 'saved state: `rememberSaveable`, `SavedStateHandle`' },
      { awam: 'lemari arsip', teknis: 'penyimpanan persisten: Room, DataStore, berkas' }
    ],
    uji: [
      'Kenapa teks yang sedang diketik bisa hilang saat HP diputar, padahal aplikasinya tidak ditutup?',
      'Apa bedanya "Android mematikan aplikasi diam-diam" dengan "pengguna menutup aplikasinya sendiri", dilihat dari data yang bertahan?',
      'Jelaskan ke temanmu kenapa timer tidak boleh menghitung detik satu per satu.'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menjelaskan urutan callback untuk kejadian sehari-hari, memilih tempat menyimpan state sesuai kejadian yang harus dilewatinya, dan membuat timer yang tetap akurat walaupun aplikasi ditinggal.',
    alat: ['Android Studio dan emulator', 'Proyek Compose (misalnya proyek kelompokmu)', 'Python 3 untuk menjalankan model di bawah'],
    langkah: [
      { judul: 'Amati callback dengan log',
        isi: `Tambahkan \`Log.d\` di setiap callback Activity, lalu buka aplikasi, tekan Home, kembali, putar layar, dan tekan Back. Cocokkan urutan di Logcat dengan bagian 1 keluaran.` },
      { judul: 'Pindahkan penyimpanan dari onPause ke onStop',
        isi: `Dokumentasi Android menyebut \`onPause\` sangat singkat dan tidak cukup untuk menyimpan data pengguna, memanggil jaringan, atau transaksi basis data. Pekerjaan simpan yang agak berat dilakukan di \`onStop\`.` },
      { judul: 'Pilih tempat state',
        isi: `Tanyakan untuk setiap data: cukup bertahan saat rotasi (\`ViewModel\`), juga saat process death (\`rememberSaveable\` atau \`SavedStateHandle\`, untuk data kecil), atau sampai pengguna menutup aplikasi dan membukanya besok (Room atau DataStore)?` },
      { judul: 'Uji process death',
        isi: `Jalankan aplikasi, pindah ke latar belakang, lalu matikan prosesnya dari terminal dengan \`adb shell am kill <nama.paket>\`. Buka lagi dari daftar aplikasi terbaru dan periksa apa yang hilang.` },
      { judul: 'Buat timer dari jam, bukan dari tick',
        isi: `Simpan **kapan** sesi seharusnya berakhir, lalu hitung sisa waktu sebagai waktu berakhir dikurangi waktu sekarang. Perulangan \`delay\` hanya menggambar ulang layar.` }
    ],
    cek: [
      'Urutan callback di Logcat sesuai dengan bagian 1',
      'Tidak ada penyimpanan data atau panggilan jaringan di onPause',
      'Ketikan di formulir masih ada setelah rotasi dan setelah adb shell am kill',
      'Timer menunjukkan sisa waktu yang benar setelah aplikasi ditinggal beberapa menit'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — bertahan sampai kejadian yang mana',

  konsep: `
**Enam callback utama**

| Callback | Kapan |
|---|---|
| \`onCreate\` | Activity dibuat; siapkan tampilan |
| \`onStart\` | Activity mulai terlihat |
| \`onResume\` | Activity di depan dan bisa disentuh |
| \`onPause\` | ada yang menutupi atau pengguna mulai pergi; **sangat singkat** |
| \`onStop\` | Activity tidak terlihat lagi; tempat pekerjaan simpan yang agak berat |
| \`onDestroy\` | Activity selesai, atau dihancurkan karena perubahan konfigurasi |

Saat kembali dari keadaan berhenti, Android memanggil \`onRestart\` lalu \`onStart\` dan \`onResume\`.

**Rotasi layar**

Secara bawaan, perubahan konfigurasi seperti rotasi **menghancurkan** Activity lalu langsung membuat instans baru. \`ViewModel\` diserahkan ke instans baru itu, sedangkan \`remember\` biasa ikut hilang.

**Process death**

Android tidak pernah membunuh satu Activity secara langsung. Ia membunuh **seluruh proses** saat butuh memori. Peluangnya paling kecil untuk aplikasi di depan, dan makin besar untuk aplikasi yang sudah berhenti di latar belakang. Dokumentasi Android tidak menjamin \`onDestroy\` dipanggil dalam kejadian ini, jadi jangan menaruh penyimpanan penting di sana.

**Tabel pelestarian state** (dari panduan "Save UI states" Android)

| Tempat | Rotasi | Proses mati | Ditutup |
|---|---|---|---|
| \`ViewModel\` | ya | tidak | tidak |
| saved state | ya | ya | tidak |
| persisten | ya | ya | ya |

"Ya" berarti state bertahan. **Proses mati** = Android mematikan proses diam-diam (process death); **ditutup** = pengguna sendiri menutup aplikasi.

Batas ukurannya juga berbeda: ViewModel sebatas memori, saved state hanya untuk tipe sederhana dan objek kecil, dan penyimpanan persisten sebatas ruang disk. Saved state berarti \`rememberSaveable\` di composable dan \`SavedStateHandle\` di ViewModel. Isinya diserialisasi, jadi cukup simpan data kecil seperti ID atau teks, bukan gambar atau daftar panjang.

**Timer: jam, bukan tick**

\`delay(1000)\` selalu sedikit terlambat, dan bisa berhenti saat aplikasi di latar belakang. Timer yang menjumlahkan tick akan tertinggal. Timer yang benar menyimpan waktu berakhir dan menghitung ulang sisa waktu dari jam setiap kali layar digambar.
`,

  logicSyntax: [
    {
      bahasa: 'kotlin',
      kode: String.raw`// SALAH: menghitung tick
var sisaDetik = 25 * 60
while (sisaDetik > 0) { delay(1000); sisaDetik-- }
// tiap delay sedikit terlambat, dan berhenti di latar belakang

// BENAR: simpan kapan berakhir, hitung ulang dari jam
val berakhir = sekarang() + 25 * 60_000L
while (isActive) {
    delay(1000)                       // hanya untuk menggambar ulang
    val sisa = berakhir - sekarang()  // selalu benar
    if (sisa <= 0) break
}`,
      penjelasan: `
Bagian 1 keluaran memodelkan urutan callback. Perhatikan **putar layar**: Activity melewati \`onPause\`, \`onStop\`, dan \`onDestroy\`, lalu dibuat lagi dari \`onCreate\`. Bagi Android, rotasi adalah Activity baru.

Bagian 2 adalah tabel pelestarian state dalam bentuk yang bisa dijalankan. Draf "Halo" di \`remember\` hilang bahkan saat rotasi. Di \`ViewModel\` ia selamat dari rotasi, tetapi hilang saat proses dimatikan sistem. Hanya saved state dan penyimpanan persisten yang selamat dari process death, dan hanya penyimpanan persisten yang tetap ada setelah pengguna sendiri menutup aplikasi.

Bagian 3 memodelkan timer Pomodoro 25 menit. Setiap \`delay(1000)\` rata-rata terlambat 20 ms. Dengan cara **hitung tick**, sesi baru selesai di menit **25:30**, dan bila pengguna pindah aplikasi 10 menit, sesi selesai di menit **35:29**, karena tick berhenti selama di latar belakang. Dengan cara **baca jam**, kedua skenario selesai tepat di **25:00**.
`
    }
  ],

  kode: {
    kotlin: String.raw`// ============================================
// Timer yang bertahan saat rotasi DAN process death
// ============================================
class TimerViewModel(
    private val simpanan: SavedStateHandle,
    private val sekarang: () -> Long = { System.currentTimeMillis() },
) : ViewModel() {

    // Disimpan di SavedStateHandle, bukan variabel biasa:
    // ikut dipulihkan setelah Android mematikan proses.
    private var berakhir: Long
        get() = simpanan.get<Long>("berakhir") ?: 0L
        set(nilai) { simpanan["berakhir"] = nilai }

    fun mulai(menit: Int) {
        berakhir = sekarang() + menit * 60_000L
    }

    // Sisa waktu SELALU dihitung dari jam, bukan dari jumlah tick.
    fun sisaDetik(): Long =
        ((berakhir - sekarang()).coerceAtLeast(0L) + 999) / 1000
}

// Ketikan di formulir: rememberSaveable, bukan remember
@Composable
fun KolomJudul() {
    var judul by rememberSaveable { mutableStateOf("") }
    OutlinedTextField(value = judul, onValueChange = { judul = it })
}

class MainActivity : ComponentActivity() {
    override fun onStop() {
        super.onStop()
        // Simpan draf ke Room di sini (lewat ViewModel), bukan di onPause.
    }
}`,
    python: String.raw`# Siklus hidup Activity dan pelestarian state -- model Python.
# Bukan Android sungguhan: urutan callback dan aturan bertahannya
# state ditiru supaya bisa dijalankan dan diperiksa.

# ---------- 1. Urutan callback per kejadian ----------
KEJADIAN = {
    "buka aplikasi": ["onCreate", "onStart", "onResume"],
    "tekan Home": ["onPause", "onStop"],
    "kembali ke aplikasi": ["onRestart", "onStart", "onResume"],
    "putar layar": ["onPause", "onStop", "onDestroy",
                    "onCreate", "onStart", "onResume"],
    "tekan Back (keluar)": ["onPause", "onStop", "onDestroy"],
}
print("--- 1. callback yang dipanggil ---")
for k, urut in KEJADIAN.items():
    baris = " -> ".join(urut)
    if len(baris) > 44:
        tengah = len(urut) // 2
        print("  " + k.ljust(20) + " -> ".join(urut[:tengah]) + " ->")
        print("  " + " " * 20 + " -> ".join(urut[tengah:]))
    else:
        print("  " + k.ljust(20) + baris)

# ---------- 2. State apa yang bertahan ----------
# tempat: (rotasi layar, proses dimatikan sistem, pengguna menutup)
TEMPAT = [("remember", (False, False, False)),
          ("ViewModel", (True, False, False)),
          ("saved state", (True, True, False)),
          ("persisten", (True, True, True))]
print("")
print("--- 2. nilai draf 'Halo' setelah tiap kejadian ---")
print("  " + "tempat".ljust(13) + "rotasi".rjust(10) + "proses mati".rjust(13)
      + "ditutup".rjust(10))
for nama, (rotasi, mati, tutup) in TEMPAT:
    sel = ""
    for bertahan, lebar in ((rotasi, 10), (mati, 13), (tutup, 10)):
        sel += ("Halo" if bertahan else "(hilang)").rjust(lebar)
    print("  " + nama.ljust(13) + sel)
print("  saved state = rememberSaveable / SavedStateHandle (data kecil)")
print("  persisten   = Room, DataStore, berkas")

# ---------- 3. Timer Pomodoro: menghitung tick vs membaca jam ----------
# delay(1000) selalu sedikit terlambat; saat aplikasi di latar
# belakang, perulangan delay bisa berhenti sama sekali
TARGET = 25 * 60 * 1000                 # 25 menit, dalam ms
TERLAMBAT = [12, 25, 8, 40, 15]         # ms per tick, rata-rata 20


def jalan(cara, latar=None):
    jam, tick, i = 0, 0, 0
    while (tick < TARGET // 1000) if cara == "tick" else (TARGET - jam > 0):
        if latar and latar[0] <= jam < latar[0] + latar[1]:
            jam = latar[0] + latar[1]   # kembali dari latar belakang
            continue
        jam += 1000 + TERLAMBAT[i % len(TERLAMBAT)]
        tick += 1
        i += 1
    return jam


def mmss(ms):
    return format(ms // 60000, "02d") + ":" + format(ms // 1000 % 60, "02d")


print("")
print("--- 3. sesi fokus 25 menit selesai pada menit ke- (waktu nyata) ---")
print("  " + "skenario".ljust(30) + "hitung tick".rjust(12)
      + "baca jam".rjust(10))
for nama, latar in (("terus di layar", None),
                    ("pindah aplikasi 10 menit", (10 * 60000, 10 * 60000))):
    print("  " + nama.ljust(30) + mmss(jalan("tick", latar)).rjust(12)
          + mmss(jalan("jam", latar)).rjust(10))
print("  baca jam: sisa = waktu_berakhir - sekarang, dihitung tiap tick")`
  },

  output: `--- 1. callback yang dipanggil ---
  buka aplikasi       onCreate -> onStart -> onResume
  tekan Home          onPause -> onStop
  kembali ke aplikasi onRestart -> onStart -> onResume
  putar layar         onPause -> onStop -> onDestroy ->
                      onCreate -> onStart -> onResume
  tekan Back (keluar) onPause -> onStop -> onDestroy

--- 2. nilai draf 'Halo' setelah tiap kejadian ---
  tempat           rotasi  proses mati   ditutup
  remember       (hilang)     (hilang)  (hilang)
  ViewModel          Halo     (hilang)  (hilang)
  saved state        Halo         Halo  (hilang)
  persisten          Halo         Halo      Halo
  saved state = rememberSaveable / SavedStateHandle (data kecil)
  persisten   = Room, DataStore, berkas

--- 3. sesi fokus 25 menit selesai pada menit ke- (waktu nyata) ---
  skenario                       hitung tick  baca jam
  terus di layar                       25:30     25:00
  pindah aplikasi 10 menit             35:29     25:00
  baca jam: sisa = waktu_berakhir - sekarang, dihitung tiap tick`,

  proyek: [
    {
      nama: 'WaktuKu (proyek Compose kelompok, Semester 5)',
      isi: `Timer Pomodoro WaktuKu sudah memakai cara **baca jam**. \`PomodoroViewModel\` menyimpan \`targetEndMillis\`, lalu sisa waktu dihitung ulang sebagai \`targetEndMillis\` dikurangi waktu sekarang. Perulangan \`delay\` di \`viewModelScope\` hanya menggambar ulang layar. Fungsi \`jeda()\` menyimpan **sisa detik**, bukan waktu jeda, sehingga lamanya jeda tidak memakan waktu sesi.

Dialog tambah tugas memakai \`rememberSaveable\` untuk judul, prioritas, dan penanda \`sudahDisentuh\`, supaya ketikan dan pesan galat tidak hilang saat HP diputar.`
    },
    {
      nama: 'WaktuKu: langkah lanjutan',
      isi: `\`targetEndMillis\` disimpan sebagai variabel biasa di ViewModel. Artinya timer aman saat layar diputar, tetapi bila Android mematikan proses saat sesi berjalan di latar belakang, sesi itu hilang (baris "proses mati" di bagian 2). Langkah lanjutannya adalah menyimpan waktu berakhir dan fase di \`SavedStateHandle\`, seperti contoh kode Kotlin di atas. \`TaskDetailViewModel\` di proyek yang sama sudah memakai \`SavedStateHandle\` untuk membaca id tugas dari argumen navigasi, jadi polanya sudah dikenal tim.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyimpan data ke basis data atau memanggil API di onPause.',
      kenapa: 'onPause sangat singkat. Dokumentasi Android menyebut waktunya belum tentu cukup, sehingga pekerjaan itu bisa tidak selesai.',
      benar: 'Lakukan pekerjaan simpan yang agak berat di onStop, atau simpan saat pengguna masih di layar, misalnya ketika tombol Simpan ditekan.'
    },
    {
      salah: 'Mengandalkan onDestroy untuk menyimpan data.',
      kenapa: 'Saat Android membunuh proses untuk mengambil memori, tidak ada jaminan onDestroy dipanggil.',
      benar: 'Simpan data penting lebih awal, di onStop atau saat pengguna melakukan aksi.'
    },
    {
      salah: 'Menganggap ViewModel menyimpan state selamanya.',
      kenapa: 'ViewModel bertahan saat rotasi, tetapi ikut hilang saat process death dan saat pengguna menutup aplikasi.',
      benar: 'Pakai SavedStateHandle untuk data kecil yang harus selamat dari process death, dan Room atau DataStore untuk data jangka panjang.'
    },
    {
      salah: 'Memasukkan daftar panjang atau gambar ke rememberSaveable.',
      kenapa: 'Saved state diserialisasi dan ditujukan untuk data kecil. Data besar memperlambat dan bisa membuat aplikasi gagal menyimpan state.',
      benar: 'Simpan ID atau kata kunci pencarian saja, lalu muat ulang data lengkapnya dari basis data atau jaringan.'
    },
    {
      salah: 'Membuat timer dengan mengurangi satu detik setiap delay(1000).',
      kenapa: 'Setiap delay sedikit terlambat, dan perulangannya berhenti saat aplikasi di latar belakang. Di contoh kode, sesi 25 menit selesai di menit 25:30, atau 35:29 bila ditinggal 10 menit.',
      benar: 'Simpan waktu berakhir, lalu hitung sisa waktu dari jam setiap kali layar digambar ulang.'
    }
  ],

  analogi: `Bayangkan **menonton film di laptop teman**.

Kalau kamu berhenti sebentar untuk mengambil minum (**onPause**, **onStop**), filmnya masih terbuka di menit yang sama. Kalau teman memindahkan laptop ke meja lain dan membuka ulang pemutarnya (**rotasi**), kamu harus ingat menit terakhirnya. Kalau ia mengingatnya hanya di kepala (**remember**), hilanglah posisi itu.

Kalau laptop kehabisan baterai dan mati tiba-tiba (**process death**), posisi film hanya selamat kalau pemutarnya sempat mencatatnya ke berkas kecil (**saved state**). Kalau besok kamu ingin melanjutkan dari menit yang sama, posisi itu harus disimpan di riwayat tontonan akun (**penyimpanan persisten**).

Timer juga begitu: jangan menghitung "satu, dua, tiga". Lihat jam dinding, lalu catat kapan film selesai.`,

  latihan: [
    'Tuliskan urutan callback saat pengguna menerima telepon di tengah memakai aplikasi, lalu kembali.',
    'Kenapa dokumentasi Android menyarankan pekerjaan simpan di onStop, bukan di onPause?',
    'Untuk setiap data berikut, pilih tempat penyimpanannya: teks pencarian, posisi gulir daftar, draf catatan panjang, daftar 500 produk.',
    'Ubah rata-rata keterlambatan tick di contoh kode menjadi 50 ms. Kapan sesi selesai dengan cara hitung tick?',
    'Kenapa cara baca jam tetap benar walaupun aplikasi ditinggal 10 menit?',
    'Jalankan adb shell am kill pada proyek Compose-mu dan catat state apa saja yang hilang.',
    'Pindahkan waktu berakhir timer ke SavedStateHandle, lalu uji ulang dengan adb shell am kill.',
    'Jelaskan beda System.currentTimeMillis dan SystemClock.elapsedRealtime untuk timer yang harus bertahan saat process death.'
  ]
});

TOPICS.push({
  id: 'mobile-form-validasi',
  judul: 'Form & Validasi Berlapis (Compose, Flutter, Basis Data)',
  kategori: 'mobile',
  tag: ['form', 'validasi', 'isError', 'supportingText', 'TextFormField', 'GlobalKey FormState', 'AutovalidateMode', 'CHECK constraint', 'UNIQUE'],
  ringkas: 'Cara memeriksa masukan pengguna di Compose dan Flutter, kapan pesan galat sebaiknya muncul, dan kenapa basis data tetap harus punya aturannya sendiri.',

  fungsi: `**Menerima masukan yang benar tanpa membuat pengguna kesal, dan tetap aman walaupun aplikasinya dilewati.**

Terpakai di:

- **Slide P3 dan tugas CPMK03–CPMK04** — form tambah dan ubah data
- **Modul 2–5 praktikum Flutter** — form produk, login, dan registrasi
- **Proyek Compose kelompok** — dialog tambah tugas
- **Semua aplikasi yang menyimpan data** — basis data harus menolak data rusak dari jalur mana pun

Topik ini melanjutkan **State, Hoisting & ViewModel** (tempat menyimpan state form) dan **Dart & Flutter**.`,

  feynman: {
    inti: `Validasi itu seperti **satpam dan kunci gudang**.

Satpam di pintu depan, yaitu aplikasi, memeriksa tamu dengan ramah: "Maaf, namanya belum diisi." Ia membantu tamu yang jujur memperbaiki kesalahan sebelum masuk. Satpam yang baik juga tidak langsung menegur tamu yang baru datang. Ia menunggu tamu mencoba dulu.

Tetapi ada orang yang tidak lewat pintu depan. Mereka masuk lewat jendela, yaitu mengirim data langsung ke server tanpa membuka aplikasi. Karena itu gudang, yaitu basis data, punya kunci sendiri yang tidak bisa ditawar: data yang melanggar aturan ditolak, dari mana pun datangnya.

Satpam untuk kenyamanan, kunci gudang untuk keamanan. Dua-duanya perlu.`,
    istilah: [
      { awam: 'satpam di pintu depan', teknis: 'validasi di aplikasi: `validator`, `isError`, `supportingText`' },
      { awam: 'jawaban satpam: "silakan" atau "ini yang salah"', teknis: 'validator mengembalikan `null` (valid) atau teks pesan galat' },
      { awam: 'baru menegur setelah tamu mencoba', teknis: '`AutovalidateMode.onUserInteraction`, atau penanda "sudah disentuh"' },
      { awam: 'tamu yang masuk lewat jendela', teknis: 'permintaan langsung ke API, melewati aplikasi' },
      { awam: 'kunci gudang', teknis: 'constraint basis data: `CHECK`, `UNIQUE`, `NOT NULL`' },
      { awam: 'satu catatan yang dipakai lampu merah dan pesan', teknis: 'satu sumber kebenaran untuk `isError` dan `supportingText`' }
    ],
    uji: [
      'Kenapa validasi di aplikasi saja tidak cukup untuk menjaga data?',
      'Kenapa pesan "wajib diisi" sebaiknya tidak langsung muncul saat form baru dibuka?',
      'Kenapa alamat "a@" lolos bila pemeriksaannya hanya mencari tanda @?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis validasi form di Compose dan Flutter, memilih kapan pesan galat muncul, dan mengulang aturan pentingnya sebagai constraint basis data.',
    alat: ['Android Studio atau VS Code dengan Flutter', 'Supabase atau basis data PostgreSQL lain', 'Python 3 untuk model di bawah'],
    langkah: [
      { judul: 'Tulis aturan dulu, baru kodenya',
        isi: `Untuk setiap kolom, tulis aturannya dalam kalimat: "judul wajib, 3–50 huruf setelah spasi dibuang", "nominal lebih dari 0", "tanggal tidak boleh di masa depan".` },
      { judul: 'Compose: state dan logika di ViewModel',
        isi: `Panduan resmi Android menaruh teks dan logika validasi di ViewModel, menghitung status galat dengan \`derivedStateOf\`, lalu menampilkannya lewat \`isError\` dan \`supportingText\` pada \`OutlinedTextField\`.` },
      { judul: 'Flutter: Form, GlobalKey, validator',
        isi: `Bungkus kolom dengan \`Form\` yang memakai \`GlobalKey<FormState>\`. Setiap \`TextFormField\` punya \`validator\` yang mengembalikan \`null\` bila valid atau teks pesan bila salah. Tombol Simpan memanggil \`_formKey.currentState!.validate()\`.` },
      { judul: 'Atur kapan pesan muncul',
        isi: `Pakai \`AutovalidateMode.onUserInteraction\` atau penanda "sudah disentuh", supaya pesan tidak langsung muncul saat form dibuka. Saat tombol Simpan ditekan, periksa semua kolom.` },
      { judul: 'Ulangi aturan di basis data',
        isi: `Tulis aturan yang sama sebagai \`CHECK\`, \`NOT NULL\`, dan \`UNIQUE\`. Lalu terjemahkan kode galat basis data (misalnya 23514 dan 23505 di PostgreSQL) menjadi pesan yang dimengerti pengguna.` },
      { judul: 'Uji dengan melewati aplikasi',
        isi: `Kirim data rusak langsung ke API atau lewat SQL Editor. Basis data harus menolaknya.` }
    ],
    cek: [
      'Setiap kolom punya aturan tertulis',
      'Pesan galat tidak muncul sebelum pengguna menyentuh kolom',
      'Aturan penting juga ada sebagai constraint basis data',
      'Data rusak yang dikirim langsung ke API ditolak dengan pesan yang jelas'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dua lapis pemeriksaan',

  konsep: `
**Dua lapis, dua tujuan**

| Lapis | Tujuan | Bisa dilewati? |
|---|---|---|
| validasi di aplikasi | membantu pengguna memperbaiki masukan dengan cepat | ya, lewat API langsung |
| constraint basis data | menjamin data yang tersimpan selalu sah | tidak |

**Pola Compose** (panduan "Validate input" Android)

- teks kolom disimpan sebagai state di **ViewModel**, beserta logika validasinya
- status galat dihitung dengan \`derivedStateOf\`, sehingga diperbarui setiap kali teks berubah
- \`isError\` mewarnai kolom, \`supportingText\` menampilkan pesannya; keduanya memakai nilai yang sama

**Pola Flutter** (cookbook "Build a form with validation")

- \`Form\` dengan \`GlobalKey<FormState>\` yang disimpan di \`State\`, supaya tidak dibuat ulang setiap \`build\`
- \`validator\` mengembalikan \`null\` bila valid, atau teks pesan bila salah
- \`validate()\` menjalankan semua validator dan mengembalikan \`true\` bila semuanya lolos

**AutovalidateMode** (dokumentasi API Flutter)

| Nilai | Kapan memeriksa |
|---|---|
| \`disabled\` | tidak otomatis; hanya saat \`validate()\` dipanggil |
| \`always\` | selalu, bahkan sebelum pengguna menyentuh kolom |
| \`onUserInteraction\` | setelah setiap interaksi pengguna |
| \`onUnfocus\` | setelah kolom kehilangan fokus |
| \`onUserInteractionIfError\` | setelah interaksi, hanya bila kolom sudah bergalat |

**Email: jangan cukup mencari "@"**

Pemeriksaan \`contains("@")\` meloloskan "a@" dan "@". Pola sederhana seperti \`^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$\` lebih ketat, tetapi juga bukan definisi resmi alamat email. Satu-satunya cara memastikan alamat itu benar-benar ada adalah mengirim email verifikasi.
`,

  logicSyntax: [
    {
      bahasa: 'sql',
      kode: String.raw`-- Aturan yang sama, diulang di basis data (Supabase/PostgreSQL)
judul   text not null
        check (char_length(btrim(judul)) between 3 and 50),
nominal numeric(12, 2) not null check (nominal > 0),
tanggal date not null
        check (tanggal <= (now() at time zone 'Asia/Jakarta')::date),
constraint transaksi_tidak_dobel
        unique (user_id, tanggal, jenis, judul, nominal)

-- melanggar CHECK  -> kode galat 23514 (check_violation)
-- melanggar UNIQUE -> kode galat 23505 (unique_violation)`,
      penjelasan: `
Bagian 1 keluaran membandingkan dua pemeriksaan email. Mencari tanda "@" saja meloloskan **keenam** masukan, termasuk "a@", "@", dan alamat yang memuat spasi. Pola sederhana hanya meloloskan "budi@kampus.ac.id". Ia juga menolak "budi@kampus", yang sebenarnya bisa sah di jaringan lokal. Pola apa pun selalu merupakan kompromi.

Bagian 2 memperlihatkan kapan pesan galat muncul. Dengan \`always\`, pengguna disambut pesan "wajib diisi" begitu form dibuka, padahal ia belum berbuat salah. Dengan \`disabled\`, pesan baru muncul saat tombol Simpan ditekan. \`onUserInteraction\` berada di tengah: diam saat form dibuka, lalu menegur begitu pengguna mulai mengetik.

Bagian 3 memperlihatkan kenapa basis data harus punya aturan sendiri. Data dobel lolos dari aplikasi, tetapi ditolak \`UNIQUE\` dengan kode **23505**. Data rusak yang dikirim langsung ke API tidak pernah melewati validasi aplikasi, tetapi ditolak \`CHECK\` dengan kode **23514**. Baris terakhir paling halus. Pukul 00.30 WITA, HP pengguna sudah menunjukkan tanggal 22, padahal di WIB masih tanggal 21. Aplikasi menganggap tanggal 22 adalah "hari ini" dan meloloskannya, tetapi basis data yang memakai zona Asia/Jakarta menolaknya. Data tetap bersih, karena lapis kedua bekerja.
`
    }
  ],

  kode: {
    kotlin: String.raw`// ============================================
// Compose: state dan logika validasi di ViewModel
// ============================================
class EmailViewModel : ViewModel() {
    var email by mutableStateOf("")
        private set

    // Dihitung ulang otomatis setiap kali email berubah.
    // Kolom kosong belum dianggap salah.
    val emailSalah by derivedStateOf {
        email.isNotEmpty() &&
            !Patterns.EMAIL_ADDRESS.matcher(email).matches()
    }

    fun ubahEmail(baru: String) { email = baru }
}

@Composable
fun KolomEmail(vm: EmailViewModel = viewModel()) {
    OutlinedTextField(
        value = vm.email,
        onValueChange = vm::ubahEmail,
        label = { Text("Email") },
        isError = vm.emailSalah,          // warna merah
        supportingText = {                // pesan di bawah kolom
            if (vm.emailSalah) Text("Format email tidak valid")
        },
    )
}`,
    dart: String.raw`// ============================================
// Flutter: Form + GlobalKey + validator
// ============================================
class FormTransaksi extends StatefulWidget {
  const FormTransaksi({super.key});

  @override
  State<FormTransaksi> createState() => _FormTransaksiState();
}

class _FormTransaksiState extends State<FormTransaksi> {
  // Disimpan di State supaya tidak dibuat ulang setiap build().
  final _formKey = GlobalKey<FormState>();

  @override
  Widget build(BuildContext context) {
    return Form(
      key: _formKey,
      // Diam saat form dibuka, menegur setelah pengguna mengetik.
      autovalidateMode: AutovalidateMode.onUserInteraction,
      child: Column(children: [
        TextFormField(
          decoration: const InputDecoration(labelText: 'Judul'),
          // null = valid; teks = pesan galat
          validator: (v) {
            final t = (v ?? '').trim();
            if (t.isEmpty) return 'Judul wajib diisi';
            if (t.length < 3) return 'Judul minimal 3 karakter';
            return null;
          },
        ),
        ElevatedButton(
          onPressed: () {
            if (_formKey.currentState!.validate()) {
              // semua validator mengembalikan null: kirim data
            }
          },
          child: const Text('Simpan'),
        ),
      ]),
    );
  }
}`,
    python: String.raw`# Validasi form berlapis -- model Python dari pola Compose/Flutter
# dan constraint basis data. Data REKAAN.
import re
from datetime import date, datetime, timedelta, timezone

# ---------- 1. Tiga cara memeriksa email ----------
def cek_at(s):                       # cara yang sering muncul di contoh
    return "@" in s


POLA = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def cek_pola(s):                     # pola sederhana yang lebih ketat
    return bool(POLA.match(s.strip()))


print("--- 1. email: 'contains @' vs pola sederhana ---")
print("  " + "masukan".ljust(22) + "ada @".ljust(8) + "pola")
for s in ["a@", "@", "budi@kampus", "budi@kampus.ac.id",
          "budi kampus@x.id", "budi@@x.id"]:
    hasil_at = "lolos" if cek_at(s) else "tolak"
    hasil_pola = "lolos" if cek_pola(s) else "tolak"
    print("  " + repr(s).ljust(22) + hasil_at.ljust(8) + hasil_pola)


# ---------- 2. Kapan pesan galat muncul ----------
def galat_judul(nilai):
    t = nilai.strip()
    if not t:
        return "wajib diisi"
    if len(t) < 3:
        return "min. 3 huruf"
    return ""


KEJADIAN = [("form dibuka", "", False), ("ketik 'Ma'", "Ma", False),
            ("ketik sampai 'Makan'", "Makan", False),
            ("hapus semua", "", False), ("tekan Simpan", "", True)]
print("")
print("--- 2. pesan galat kolom judul menurut AutovalidateMode ---")
print("  " + "kejadian".ljust(21) + "disabled".ljust(14) + "always".ljust(14)
      + "onUserInteraction")
disentuh = False
for nama, nilai, simpan in KEJADIAN:
    if nama != "form dibuka":
        disentuh = True
    g = galat_judul(nilai)
    mode = {"disabled": g if simpan else "",
            "always": g,
            "onUserInteraction": g if (disentuh or simpan) else ""}
    print(("  " + nama.ljust(21) + (mode["disabled"] or "-").ljust(14)
           + (mode["always"] or "-").ljust(14)
           + (mode["onUserInteraction"] or "-")).rstrip())

# ---------- 3. Lapisan kedua: constraint basis data ----------
WIB = timezone(timedelta(hours=7))
WITA = timezone(timedelta(hours=8))
SEKARANG = datetime(2026, 12, 21, 16, 30, tzinfo=timezone.utc)  # 00.30 WITA
hari_wib = SEKARANG.astimezone(WIB).date()
hari_hp = SEKARANG.astimezone(WITA).date()       # HP pengguna di WITA


def validasi_aplikasi(r):
    t = r["judul"].strip()
    if not 3 <= len(t) <= 50:
        return "judul 3-50 huruf"
    if r["nominal"] <= 0:
        return "nominal harus > 0"
    if r["tanggal"] > hari_hp:
        return "tanggal di masa depan"
    return ""


TERSIMPAN = set()


def constraint_db(r):
    if not 3 <= len(r["judul"].strip()) <= 50 or r["nominal"] <= 0:
        return "23514 check_violation"
    if r["tanggal"] > hari_wib:
        return "23514 check_violation"
    kunci = (r["user"], r["tanggal"], r["judul"], r["nominal"])
    if kunci in TERSIMPAN:
        return "23505 unique_violation"
    TERSIMPAN.add(kunci)
    return "tersimpan"


KIRIM = [("aplikasi", dict(user="u1", judul="Makan siang",
                           nominal=25000, tanggal=hari_wib)),
         ("aplikasi", dict(user="u1", judul="Makan siang",
                           nominal=25000, tanggal=hari_wib)),
         ("API", dict(user="u1", judul="  ", nominal=-5000,
                      tanggal=hari_wib)),
         ("aplikasi", dict(user="u1", judul="Kopi", nominal=18000,
                           tanggal=hari_hp))]
print("")
print("--- 3. dua lapis: validasi aplikasi lalu constraint basis data ---")
print("  (tanggal WIB " + str(hari_wib) + ", tanggal di HP WITA "
      + str(hari_hp) + ")")
print("  " + "jalur".ljust(9) + "data".ljust(22) + "aplikasi".ljust(10)
      + "basis data")
for jalur, r in KIRIM:
    app = validasi_aplikasi(r) if jalur == "aplikasi" else "dilewati"
    db = constraint_db(r) if app in ("", "dilewati") else "-"
    data = repr(r["judul"]) + " " + str(r["nominal"])
    print("  " + jalur.ljust(9) + data.ljust(22) + (app or "ok").ljust(10)
          + db)`
  },

  output: `--- 1. email: 'contains @' vs pola sederhana ---
  masukan               ada @   pola
  'a@'                  lolos   tolak
  '@'                   lolos   tolak
  'budi@kampus'         lolos   tolak
  'budi@kampus.ac.id'   lolos   lolos
  'budi kampus@x.id'    lolos   tolak
  'budi@@x.id'          lolos   tolak

--- 2. pesan galat kolom judul menurut AutovalidateMode ---
  kejadian             disabled      always        onUserInteraction
  form dibuka          -             wajib diisi   -
  ketik 'Ma'           -             min. 3 huruf  min. 3 huruf
  ketik sampai 'Makan' -             -             -
  hapus semua          -             wajib diisi   wajib diisi
  tekan Simpan         wajib diisi   wajib diisi   wajib diisi

--- 3. dua lapis: validasi aplikasi lalu constraint basis data ---
  (tanggal WIB 2026-12-21, tanggal di HP WITA 2026-12-22)
  jalur    data                  aplikasi  basis data
  aplikasi 'Makan siang' 25000   ok        tersimpan
  aplikasi 'Makan siang' 25000   ok        23505 unique_violation
  API      '  ' -5000            dilewati  23514 check_violation
  aplikasi 'Kopi' 18000          ok        23514 check_violation`,

  proyek: [
    {
      nama: 'CPMK04: aplikasi catatan keuangan (Flutter + Supabase)',
      isi: `Contoh lokal terbaik untuk validasi berlapis. Kelas \`Validator\` di \`validator.dart\` memeriksa judul (3–50 huruf setelah spasi dibuang), kategori dari daftar tetap, nominal di atas 0, tanggal yang tidak di masa depan, catatan maksimal 200 huruf, email dengan pola sederhana, dan password minimal 6 karakter.

Aturan yang sama ditulis ulang di \`schema.sql\` sebagai \`CHECK\`, ditambah \`UNIQUE\` bernama \`transaksi_tidak_dobel\` untuk mencegah transaksi dobel. \`pesan_error.dart\` menerjemahkan kode galat PostgreSQL seperti 23505, 23514, 23502, dan 42501 menjadi kalimat yang dimengerti pengguna.`
    },
    {
      nama: 'CPMK04: celah zona waktu yang bisa diuji',
      isi: `Fungsi \`hariIni()\` mengambil tanggal dari jam HP (\`DateTime.now()\`), sedangkan \`CHECK\` di basis data memakai tanggal Asia/Jakarta. Bila HP berada di zona WITA atau WIT dan pengguna mencatat transaksi sesaat setelah tengah malam, aplikasi meloloskan tanggal itu tetapi basis data menolaknya dengan 23514, persis seperti baris terakhir bagian 3. Datanya tetap aman karena lapis kedua bekerja. Langkah lanjutannya: hitung "hari ini" di aplikasi dengan zona yang sama, atau tampilkan pesan yang menjelaskan alasannya.`
    },
    {
      nama: 'Praktikum Flutter "Toko Kita": lapis kedua yang belum ada',
      isi: `Form registrasi di aplikasi sudah cukup ketat: email dicek dengan pola panjang, password minimal 6 karakter, dan ada kolom konfirmasi password. Tetapi \`RegistrasiController\` di backend langsung menyimpan data tanpa memeriksa apa pun, dan kolom \`email\` di tabel \`member\` tidak punya \`UNIQUE\`. Lewat Postman, email yang sama bisa didaftarkan dua kali, dan login hanya mengambil baris pertama yang cocok.

Langkah lanjutannya: tambahkan \`UNIQUE\` pada kolom email, lalu pasang aturan validasi CodeIgniter 4 seperti \`valid_email\`, \`is_unique[member.email]\`, dan \`min_length[6]\` di controller.`
    },
    {
      nama: 'WaktuKu: dialog tambah tugas',
      isi: `\`AddTaskDialog\` memakai penanda \`sudahDisentuh\`, sehingga pesan "tidak boleh kosong" tidak muncul saat dialog baru dibuka. Nilai \`tampilkanError\` dipakai bersama oleh \`isError\` dan \`supportingText\`, sehingga warna kolom dan pesannya tidak mungkin saling bertentangan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Hanya memvalidasi di aplikasi.',
      kenapa: 'Siapa pun bisa mengirim permintaan langsung ke API tanpa membuka aplikasi, seperti baris "API" di bagian 3 contoh kode.',
      benar: 'Ulangi aturan penting sebagai constraint basis data, dan terjemahkan kode galatnya menjadi pesan yang jelas.'
    },
    {
      salah: 'Memeriksa email hanya dengan mencari tanda @.',
      kenapa: 'Masukan seperti "a@" dan "@" ikut lolos.',
      benar: 'Pakai pola yang lebih ketat atau Patterns.EMAIL_ADDRESS, dan kirim email verifikasi bila alamatnya penting.'
    },
    {
      salah: 'Menampilkan pesan galat begitu form dibuka.',
      kenapa: 'Pengguna merasa disalahkan sebelum berbuat apa pun, seperti mode always di bagian 2.',
      benar: 'Pakai onUserInteraction atau penanda "sudah disentuh", dan periksa semua kolom saat tombol Simpan ditekan.'
    },
    {
      salah: 'Menghitung isError dan supportingText dari dua kondisi berbeda.',
      kenapa: 'Kolom bisa berwarna merah tanpa pesan, atau menampilkan pesan padahal tidak merah.',
      benar: 'Hitung satu nilai galat, lalu pakai nilai yang sama untuk keduanya.'
    },
    {
      salah: 'Membuat GlobalKey<FormState> di dalam build().',
      kenapa: 'Kunci baru dibuat setiap kali widget digambar ulang, sehingga state form hilang.',
      benar: 'Simpan kunci sebagai field di kelas State.'
    },
    {
      salah: 'Membiarkan aplikasi dan basis data memakai aturan yang berbeda.',
      kenapa: 'Pengguna lolos di aplikasi lalu ditolak basis data tanpa tahu sebabnya, seperti kasus zona waktu di contoh kode.',
      benar: 'Tulis aturan sekali di dokumen, salin ke kedua lapis, dan uji kasus batasnya, misalnya tengah malam dan nilai tepat di batas.'
    }
  ],

  analogi: `Bayangkan **mendaftar di loket rumah sakit**.

Petugas loket memeriksa formulirmu: "Tanggal lahirnya belum diisi, Mas." Itu **validasi aplikasi**: ramah, cepat, dan membantu. Petugas yang baik tidak menegur saat kamu baru mengambil pulpen; ia menunggu kamu selesai menulis atau menyerahkan formulir.

Di belakang, sistem rekam medis punya aturan sendiri: nomor pasien tidak boleh kembar, tanggal lahir tidak boleh di masa depan. Walaupun ada petugas yang lupa memeriksa, atau ada yang memasukkan data lewat jalur lain, sistem itu tetap menolak data yang salah. Itulah **constraint basis data**.`,

  latihan: [
    'Tulis aturan validasi untuk form registrasi: nama, email, NIM, dan password.',
    'Tambahkan "budi.@x.id" ke daftar email di contoh kode. Apakah pola sederhana meloloskannya?',
    'Kenapa mode always terasa mengganggu bagi pengguna?',
    'Tambahkan kejadian "pindah ke kolom lain" di bagian 2 dan tentukan perilaku onUnfocus.',
    'Ubah waktu di bagian 3 menjadi pukul 10.00 WITA. Apakah baris Kopi masih ditolak basis data?',
    'Tulis constraint CHECK untuk kolom NIM yang harus 10 karakter dan diawali huruf.',
    'Kirim data dengan nominal negatif langsung lewat SQL Editor Supabase ke proyekmu. Apa kode galatnya?',
    'Buat fungsi yang menerjemahkan kode galat 23505 dan 23514 menjadi pesan untuk pengguna.'
  ]
});

TOPICS.push({
  id: 'mobile-auth-token',
  judul: 'Login & Token di Aplikasi Mobile',
  kategori: 'mobile',
  tag: ['autentikasi', 'token', 'JWT', 'Authorization Bearer', 'exp', 'aud', 'secure storage', 'Keystore', 'logout', 'user enumeration'],
  ringkas: 'Alur login aplikasi mobile dari ujung ke ujung: token yang dibawa setiap permintaan, pemeriksaan yang wajib dilakukan server, pesan galat login, dan tempat menyimpan token di HP.',

  fungsi: `**Membuat login yang benar-benar menjaga data, bukan sekadar menyembunyikan halaman.**

Terpakai di:

- **Modul 3 dan 5 praktikum Flutter** — login dengan penyimpanan lokal, lalu token dari API
- **Tugas CPMK04** — login Supabase dan penjaga rute di aplikasi
- **Semua aplikasi yang punya akun** — dari catatan keuangan sampai toko daring
- **Uji keamanan sederhana** — memastikan API menolak permintaan tanpa token

Dasar token bertanda tangan (HMAC, sesi, cookie) dibahas di **Autentikasi: Sesi, Token Bertanda Tangan & Cookie** pada Pemrograman Web II. Topik ini fokus pada sisi mobile: apa yang dikirim aplikasi, apa yang wajib diperiksa server, dan di mana token disimpan di HP.`,

  feynman: {
    inti: `Token itu seperti **gelang tiket konser**.

Saat masuk gerbang, petugas memeriksa KTP dan tiketmu sekali saja, lalu memasangkan gelang. Setelah itu, setiap kali kamu masuk area panggung, penjaga cukup melihat gelang, tanpa memeriksa KTP lagi.

Gelang yang baik punya tiga ciri. Pertama, ada **segel** yang rusak kalau gelangnya diutak-atik. Kedua, ada **tanggal**, jadi gelang kemarin tidak berlaku hari ini. Ketiga, ada **nama acaranya**, jadi gelang konser lain ditolak.

Yang sering dilupakan: **penjaga di setiap pintu harus benar-benar memeriksa gelangnya.** Kalau aplikasi hanya menyembunyikan tombol, sementara pintu servernya tidak dijaga, siapa pun bisa masuk lewat pintu samping. Gelang juga bisa dibaca siapa saja; segel hanya membuktikan gelangnya tidak diubah, bukan merahasiakan isinya.`,
    istilah: [
      { awam: 'memeriksa KTP dan tiket di gerbang', teknis: 'login: server memeriksa email dan password' },
      { awam: 'gelang tiket', teknis: 'token akses, dikirim di header `Authorization: Bearer ...`' },
      { awam: 'segel yang rusak kalau diutak-atik', teknis: 'tanda tangan (HMAC atau kunci publik)' },
      { awam: 'tanggal berlaku', teknis: 'klaim `exp` (kedaluwarsa)' },
      { awam: 'nama acara', teknis: 'klaim `aud` (untuk server mana token itu)' },
      { awam: 'penjaga di setiap pintu', teknis: 'pemeriksaan token di server pada setiap rute' },
      { awam: 'menyimpan gelang di dompet berkunci', teknis: 'Keystore (Android), Keychain (iOS)' }
    ],
    uji: [
      'Kenapa menyembunyikan halaman di aplikasi tidak cukup untuk melindungi data?',
      'Kalau isi token bisa dibaca siapa pun, lalu apa gunanya tanda tangan?',
      'Kenapa pesan "Email tidak ditemukan" saat login dianggap membocorkan informasi?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menjelaskan alur token dari login sampai logout, memastikan server memeriksa token di setiap rute yang dilindungi, menulis pesan galat login yang tidak membocorkan akun, dan memilih tempat penyimpanan token yang aman.',
    alat: ['Aplikasi Flutter atau Compose yang punya fitur login', 'Postman atau curl untuk mengirim permintaan langsung', 'Python 3 untuk model di bawah'],
    langkah: [
      { judul: 'Petakan alurnya',
        isi: `Tulis urutannya: login, server membuat token, aplikasi menyimpan token, setiap permintaan membawa \`Authorization: Bearer <token>\`, server memeriksa token, logout. Tandai langkah yang terjadi di HP dan yang terjadi di server.` },
      { judul: 'Periksa token di server, di setiap rute',
        isi: `Pasang pemeriksaan sebagai filter atau middleware di server, bukan di masing-masing layar aplikasi. Untuk JWT: cocokkan tanda tangan dulu, baru baca isinya, lalu tolak bila \`exp\` sudah lewat atau \`aud\` bukan untuk server ini.` },
      { judul: 'Uji dengan membuang token',
        isi: `OWASP menyarankan menguji dengan menghapus token sesi dari permintaan. Kirim \`GET\` ke rute yang dilindungi dengan Postman tanpa header \`Authorization\`. Hasil yang benar adalah 401, bukan data.` },
      { judul: 'Samakan pesan galat login',
        isi: `Untuk email yang tidak terdaftar dan password yang salah, tampilkan pesan yang sama, misalnya "Email atau password salah".` },
      { judul: 'Simpan token di tempat yang aman',
        isi: `OWASP Mobile menyarankan Keychain (iOS) atau Keystore (Android) untuk token, dan menghindari SharedPreferences untuk data sensitif. Di Flutter, paket seperti \`flutter_secure_storage\` memakai keduanya.` },
      { judul: 'Buat logout yang sungguhan',
        isi: `Selain menghapus token di HP, minta server membatalkan token itu, atau beri token masa berlaku pendek. Tanpa itu, salinan token yang tercuri tetap sah.` }
    ],
    cek: [
      'Permintaan tanpa token ke rute yang dilindungi mendapat 401',
      'Token yang diubah atau kedaluwarsa ditolak server',
      'Pesan galat login sama untuk email salah dan password salah',
      'Token tidak disimpan di SharedPreferences biasa',
      'Logout juga membatalkan token di server'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — gelang, segel, dan penjaga pintu',

  konsep: `
**Tiga bagian JWT**

JWT adalah tiga potong teks base64url yang dipisah titik: **kepala.badan.tanda**. Kepala menyebut algoritmenya, badan berisi klaim, dan tanda adalah tanda tangan atas dua bagian pertama. RFC 7519 menyebut JWT bertanda tangan (JWS) sebagai data yang ditandatangani, **bukan dienkripsi**. Siapa pun bisa membaca badannya.

**Klaim yang wajib diperiksa server** (RFC 7519)

| Klaim | Arti | Aturan |
|---|---|---|
| \`sub\` | siapa pemilik token | dipakai untuk mencari data milik pengguna itu |
| \`exp\` | waktu kedaluwarsa | token tidak boleh diterima pada atau setelah waktu ini; kelonggaran kecil (beberapa menit) untuk selisih jam diperbolehkan |
| \`aud\` | untuk server mana | bila server tidak termasuk dalam \`aud\`, token **harus ditolak** |

**Siapa menjaga apa**

| Tempat | Tugas | Bisa dilewati? |
|---|---|---|
| penjaga rute di aplikasi | menyembunyikan halaman dari pengguna yang belum login | ya, dengan memanggil API langsung |
| pemeriksaan token di server | menolak permintaan tanpa token yang sah | tidak |
| aturan akses data (misalnya RLS) | memastikan pengguna hanya melihat datanya sendiri | tidak |

OWASP Mobile menegaskan bahwa autentikasi dan otorisasi dilakukan di server. Penjaga di aplikasi hanya untuk kenyamanan.

**Pesan galat login**

OWASP Authentication Cheat Sheet meminta jawaban login, reset password, dan pemulihan akun dibuat **seragam**. Pesan yang berbeda untuk "email tidak ada" dan "password salah" membuat orang bisa mengecek email mana yang terdaftar (user enumeration, CWE-204). Waktu jawaban juga sebaiknya sama, jadi server tetap menjalankan hash password untuk email yang tidak terdaftar.

**Menyimpan dan membuang token**

- simpan di Keychain atau Keystore, bukan SharedPreferences biasa
- pakai token per perangkat yang bisa dicabut, beri batas waktu tidak aktif, dan sediakan cara logout jarak jauh
- logout yang hanya menghapus token di HP tidak membatalkan salinan token lain
`,

  logicSyntax: [
    {
      bahasa: 'dart',
      kode: String.raw`// Aplikasi: simpan token di penyimpanan aman, kirim di setiap permintaan
const simpanan = FlutterSecureStorage();      // Keystore / Keychain

Future<void> setelahLogin(String token) =>
    simpanan.write(key: 'token', value: token);

Future<http.Response> ambilProduk() async {
  final token = await simpanan.read(key: 'token');
  return http.get(Uri.parse('$baseUrl/produk'),
      headers: {'Authorization': 'Bearer $token'});
}

Future<void> logout() async {
  await http.post(Uri.parse('$baseUrl/logout'), /* token */);  // cabut di server
  await simpanan.delete(key: 'token');                          // hapus di HP
}`,
      penjelasan: `
Bagian 1 keluaran membuat JWT dengan Python standar. Token 145 karakter itu terdiri dari kepala, badan, dan tanda. Baris terakhir bagian 1 membaca badan **tanpa kunci apa pun** dan langsung mendapatkan \`{"sub":"u-17","aud":"toko-api","exp":1800000900}\`. Jangan pernah menaruh password, NIK, atau data rahasia di badan token.

Bagian 2 memperlihatkan pemeriksaan server. Bila badan diubah dari \`u-17\` menjadi \`u-1\` sambil memakai tanda lama, tanda tangan tidak cocok dan token ditolak, karena tanda tangan baru hanya bisa dibuat oleh pemegang kunci server. Token yang kedaluwarsa 5 menit lalu ditolak walaupun kelonggarannya 60 detik. Token untuk \`admin-api\` ditolak oleh \`toko-api\` karena \`aud\`-nya berbeda.

Bagian 3 adalah inti topik ini. Rute **tanpa cek** memberikan daftar produk kepada siapa pun, bahkan tanpa token dan dengan token palsu. Aplikasi yang rapi tidak ada artinya bila pintu servernya terbuka. Rute **dengan cek** menjawab 401 untuk kedua kasus itu.

Bagian 4 membandingkan pesan login. Dengan pesan yang berbeda, penyerang tahu bahwa \`budi@contoh.id\` terdaftar dan \`sari@contoh.id\` tidak. Pesan seragam tidak membocorkan apa pun.
`
    }
  ],

  kode: {
    kotlin: String.raw`// ============================================
// Android: interceptor OkHttp yang menempelkan token
// ============================================
// Implementasinya menyimpan token secara terenkripsi,
// dengan kunci dari Android Keystore (bukan kunci di kode).
interface TokenStore {
    fun get(): String?
    fun set(token: String?)
}

// Menempelkan token ke SETIAP permintaan, di satu tempat.
class AuthInterceptor(private val store: TokenStore) : Interceptor {
    override fun intercept(chain: Interceptor.Chain): Response {
        val token = store.get()
        val req = chain.request().newBuilder().apply {
            if (token != null) header("Authorization", "Bearer $token")
        }.build()
        val res = chain.proceed(req)
        // 401 = token tidak sah atau kedaluwarsa: hapus dan minta login
        if (res.code == 401) store.set(null)
        return res
    }
}

// Pesan login seragam, apa pun penyebab gagalnya
fun pesanGagalLogin(): String = "Email atau password salah"`,
    python: String.raw`# Autentikasi token -- model Python murni (hmac, hashlib, base64).
# Kunci, pengguna, dan waktu di sini REKAAN, hanya untuk belajar.
import base64
import hashlib
import hmac
import json

KUNCI = b"kunci-contoh-jangan-dipakai"      # rahasia milik SERVER
SEKARANG = 1_800_000_000                    # detik epoch, tetap


def b64url(data):
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()


def b64url_baca(teks):
    return base64.urlsafe_b64decode(teks + "=" * (-len(teks) % 4))


def buat_jwt(isi):
    kepala = b64url(json.dumps({"alg": "HS256", "typ": "JWT"},
                               separators=(",", ":")).encode())
    badan = b64url(json.dumps(isi, separators=(",", ":")).encode())
    tanda = hmac.new(KUNCI, (kepala + "." + badan).encode(),
                     hashlib.sha256).digest()
    return kepala + "." + badan + "." + b64url(tanda)


def periksa(token, aud="toko-api", kelonggaran=60):
    try:
        kepala, badan, tanda = token.split(".")
    except ValueError:
        return "tolak: bukan JWT"
    harus = hmac.new(KUNCI, (kepala + "." + badan).encode(),
                     hashlib.sha256).digest()
    if not hmac.compare_digest(harus, b64url_baca(tanda)):
        return "tolak: tanda tangan tidak cocok"
    isi = json.loads(b64url_baca(badan))
    if SEKARANG >= isi["exp"] + kelonggaran:
        return "tolak: kedaluwarsa"
    if isi.get("aud") != aud:
        return "tolak: aud bukan untuk server ini"
    return "terima: pengguna " + isi["sub"]


# ---------- 1. Anatomi JWT ----------
asli = buat_jwt({"sub": "u-17", "aud": "toko-api", "exp": SEKARANG + 900})
k, b, t = asli.split(".")
print("--- 1. anatomi JWT (kepala.badan.tanda) ---")
print("  panjang token : " + str(len(asli)) + " karakter")
print("  kepala        : " + k)
print("  badan         : " + b[:44])
print("                  " + b[44:])
print("  tanda         : " + t[:24] + "...")
print("  badan dibaca TANPA kunci:")
print("    " + b64url_baca(b).decode())

# ---------- 2. Server memeriksa token ----------
isi_palsu = json.loads(b64url_baca(b))
isi_palsu["sub"] = "u-1"                     # mencoba jadi pengguna lain
palsu = k + "." + b64url(json.dumps(isi_palsu, separators=(",", ":"))
                         .encode()) + "." + t
UJI = [("token asli", asli),
       ("badan diubah, tanda lama", palsu),
       ("kedaluwarsa 5 menit lalu",
        buat_jwt({"sub": "u-17", "aud": "toko-api", "exp": SEKARANG - 300})),
       ("untuk server lain",
        buat_jwt({"sub": "u-17", "aud": "admin-api", "exp": SEKARANG + 900})),
       ("bukan token", "abc123")]
print("")
print("--- 2. pemeriksaan di server ---")
for nama, tok in UJI:
    print("  " + nama.ljust(26) + periksa(tok))

# ---------- 3. Rute tanpa pemeriksaan vs dengan pemeriksaan ----------
def rute_tanpa_cek(token):
    return "200 daftar produk"


def rute_dengan_cek(token):
    if token is None:
        return "401 butuh login"
    hasil = periksa(token)
    if hasil.startswith("terima"):
        return "200 daftar produk"
    return "401 " + hasil.split(": ")[1]


print("")
print("--- 3. GET /produk ---")
print("  " + "permintaan".ljust(15) + "tanpa cek".ljust(19) + "dengan cek")
for nama, tok in (("tanpa token", None), ("token asli", asli),
                  ("token diubah", palsu)):
    print("  " + nama.ljust(15) + rute_tanpa_cek(tok).ljust(19)
          + rute_dengan_cek(tok))

# ---------- 4. Pesan galat login ----------
TERDAFTAR = {"budi@contoh.id"}


def login_bocor(email):
    if email not in TERDAFTAR:
        return "Email tidak ditemukan"
    return "Password tidak valid"


def login_umum(email):
    return "Email atau password salah"


print("")
print("--- 4. login dengan password salah ---")
for email in ("budi@contoh.id", "sari@contoh.id"):
    print("  " + email.ljust(16) + login_bocor(email).ljust(24) + "| "
          + login_umum(email))
print("  kolom kiri membocorkan email mana yang terdaftar")`
  },

  output: `--- 1. anatomi JWT (kepala.badan.tanda) ---
  panjang token : 145 karakter
  kepala        : eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
  badan         : eyJzdWIiOiJ1LTE3IiwiYXVkIjoidG9rby1hcGkiLCJl
                  eHAiOjE4MDAwMDA5MDB9
  tanda         : RyEXmT-DWmFvl1OgBQUUNlul...
  badan dibaca TANPA kunci:
    {"sub":"u-17","aud":"toko-api","exp":1800000900}

--- 2. pemeriksaan di server ---
  token asli                terima: pengguna u-17
  badan diubah, tanda lama  tolak: tanda tangan tidak cocok
  kedaluwarsa 5 menit lalu  tolak: kedaluwarsa
  untuk server lain         tolak: aud bukan untuk server ini
  bukan token               tolak: bukan JWT

--- 3. GET /produk ---
  permintaan     tanpa cek          dengan cek
  tanpa token    200 daftar produk  401 butuh login
  token asli     200 daftar produk  200 daftar produk
  token diubah   200 daftar produk  401 tanda tangan tidak cocok

--- 4. login dengan password salah ---
  budi@contoh.id  Password tidak valid    | Email atau password salah
  sari@contoh.id  Email tidak ditemukan   | Email atau password salah
  kolom kiri membocorkan email mana yang terdaftar`,

  proyek: [
    {
      nama: 'Praktikum Flutter "Toko Kita" (Flutter + backend CodeIgniter 4)',
      isi: `Alurnya sudah lengkap di sisi aplikasi. Login membuat token acak 100 karakter dan menyimpannya di tabel \`member_token\`. Aplikasi menyimpan token itu dan mengirimkannya sebagai \`Authorization: Bearer\` lewat helper \`api.dart\`. Password juga sudah diperiksa dengan \`password_verify\`, jadi yang tersimpan adalah hash, bukan password asli.

Kodenya mengikuti modul, jadi wajar fokusnya masih fungsi dasar. Saat dibaca ulang dengan kacamata topik ini, ada empat langkah lanjutan:

1. Rute \`/produk\` belum punya filter yang memeriksa token, dan folder \`Filters\` masih kosong. Hasilnya persis kolom "tanpa cek" di bagian 3. Tambahkan filter CodeIgniter yang mencocokkan header dengan \`member_token\`, lalu pasang di grup rute \`produk\`.
2. Pesan login membedakan "Email tidak ditemukan" dan "Password tidak valid", seperti kolom kiri bagian 4. Ganti keduanya dengan satu pesan.
3. Token disimpan di \`SharedPreferences\`. Pindahkan ke penyimpanan aman.
4. Logout hanya memanggil \`pref.clear()\` di HP. Tabel \`member_token\` tidak punya kolom kedaluwarsa, jadi baris token tetap sah selamanya. Tambahkan kolom waktu kedaluwarsa dan rute logout yang menghapus baris itu.`
    },
    {
      nama: 'CPMK04: catatan keuangan (Flutter + Supabase)',
      isi: `Di sini dua lapis penjaga sudah ada. \`AuthMiddleware\` (GetX) mengalihkan pengguna yang belum login ke halaman login, tetapi itu hanya lapis kenyamanan. Penjaga sebenarnya ada di server: Row Level Security dengan kebijakan \`(select auth.uid()) = user_id\`, sehingga permintaan langsung ke API pun hanya bisa menyentuh data milik pemegang token.

\`pesan_error.dart\` juga sudah menyeragamkan pesan login: kode \`invalid_credentials\` dijawab "Email atau password salah.", dan kode PostgREST untuk JWT yang kedaluwarsa dijawab "Sesi login sudah habis. Silakan masuk lagi."`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap halaman aman karena tombolnya disembunyikan di aplikasi.',
      kenapa: 'Siapa pun bisa memanggil API langsung dengan Postman atau curl, seperti kolom "tanpa cek" di bagian 3.',
      benar: 'Periksa token di server untuk setiap rute yang dilindungi, dan uji dengan permintaan tanpa token.'
    },
    {
      salah: 'Menaruh data rahasia di badan JWT.',
      kenapa: 'Badan JWT hanya di-encode base64url, bukan dienkripsi. Bagian 1 membacanya tanpa kunci.',
      benar: 'Isi badan cukup dengan id pengguna dan klaim seperti exp dan aud.'
    },
    {
      salah: 'Membaca isi token sebelum memeriksa tanda tangannya.',
      kenapa: 'Isi token yang belum terbukti asli bisa saja buatan penyerang.',
      benar: 'Cocokkan tanda tangan dulu dengan perbandingan waktu-konstan, baru baca dan periksa exp serta aud.'
    },
    {
      salah: 'Memercayai kolom alg di kepala token untuk memilih cara memeriksa.',
      kenapa: 'Kepala token ditulis oleh pengirim, jadi penyerang bisa mengisinya dengan algoritme yang lemah.',
      benar: 'Server menentukan sendiri algoritme yang diterima dan menolak yang lain.'
    },
    {
      salah: 'Membedakan pesan "email tidak ditemukan" dan "password salah".',
      kenapa: 'Orang lain bisa mengecek email mana yang terdaftar di aplikasimu (user enumeration).',
      benar: 'Pakai satu pesan, misalnya "Email atau password salah", dan samakan juga waktu jawabannya.'
    },
    {
      salah: 'Menyimpan token di SharedPreferences biasa.',
      kenapa: 'OWASP Mobile menyarankan menghindari SharedPreferences untuk data sensitif.',
      benar: 'Simpan di Keystore atau Keychain, misalnya lewat flutter_secure_storage.'
    },
    {
      salah: 'Logout hanya menghapus token di HP.',
      kenapa: 'Salinan token yang sudah tercuri tetap sah sampai kedaluwarsa, atau selamanya bila tidak punya batas waktu.',
      benar: 'Cabut token di server saat logout, dan beri token masa berlaku yang pendek.'
    }
  ],

  analogi: `Bayangkan **kartu akses kos-kosan**.

Pemilik kos memeriksa KTP-mu sekali saat kamu pindah (**login**), lalu memberimu kartu akses (**token**). Setelah itu, pintu gerbang hanya membaca kartu itu.

Kalau pintu gerbangnya rusak dan terbuka terus, kartu akses jadi tidak berguna. Siapa pun bisa masuk (**rute tanpa cek**). Kalau kamu pindah kos tetapi pemilik tidak menonaktifkan kartumu, kartu itu masih bisa membuka gerbang (**logout yang tidak mencabut token**). Dan kalau satpam berkata "nama itu tidak ada di daftar penghuni" kepada orang asing, ia baru saja membocorkan siapa yang tinggal di sana (**pesan login yang berbeda**).`,

  latihan: [
    'Gambarkan alur token dari login sampai logout, dan tandai langkah yang terjadi di HP dan di server.',
    'Ubah klaim exp di bagian 2 menjadi 30 detik yang lalu. Apakah token diterima dengan kelonggaran 60 detik?',
    'Kenapa mengubah badan token tanpa tahu kuncinya selalu ketahuan?',
    'Kirim GET /produk tanpa header Authorization ke backend praktikummu. Apa jawabannya?',
    'Tulis filter CodeIgniter 4 yang menolak permintaan tanpa token yang terdaftar di tabel member_token.',
    'Ubah pesan login di backend praktikum menjadi satu pesan seragam.',
    'Apa bedanya penjaga rute GetX dengan Row Level Security di Supabase?',
    'Rancang kolom tambahan di tabel member_token supaya token bisa kedaluwarsa dan dicabut.'
  ]
});

TOPICS.push({
  id: 'mobile-supabase-rls',
  judul: 'Supabase: Row Level Security & Kunci API',
  kategori: 'mobile',
  tag: ['Supabase', 'PostgreSQL', 'RLS', 'policy', 'USING', 'WITH CHECK', 'auth.uid()', 'publishable key', 'secret key', 'backend-as-a-service'],
  ringkas: 'Kenapa aplikasi mobile boleh berbicara langsung dengan basis data Supabase, asalkan setiap tabel dijaga Row Level Security yang menyaring baris per pengguna.',

  fungsi: `**Membiarkan aplikasi membaca dan menulis basis data secara langsung, tanpa ada pengguna yang bisa menyentuh data milik orang lain.**

Terpakai di:

- **Tugas CPMK04** — catatan keuangan pribadi di atas Supabase
- **Semua aplikasi "backend-as-a-service"** — Supabase, dan layanan serupa yang memberi kunci API ke aplikasi
- **Aplikasi multi-pengguna** — setiap pengguna hanya melihat datanya sendiri
- **Basis Data dan Keamanan Informasi** — hak akses di tingkat baris

Topik ini melanjutkan **Login & Token di Aplikasi Mobile**. Di sana server memeriksa token. Di sini yang memeriksa adalah basis data itu sendiri, memakai id pengguna dari token yang sama.`,

  feynman: {
    inti: `Bayangkan **lemari loker sekolah** yang dipakai bersama.

Semua murid tahu letak ruang loker, dan pintu ruangannya memang terbuka. Itu seperti **kunci publishable** Supabase yang tertanam di aplikasi: siapa pun yang membongkar aplikasimu bisa menemukannya, dan itu tidak apa-apa.

Yang menjaga adalah **gembok di setiap loker**. Gembok itu hanya terbuka untuk pemilik yang namanya tertulis di loker. Itulah **Row Level Security**: basis data mencocokkan id di kartu pelajar (token login) dengan nama pemilik di setiap baris.

Kalau ruang loker dibuka tanpa gembok, semua murid bisa mengambil isi loker teman. Kalau gembok dipasang tetapi belum ada aturan siapa pemiliknya, tidak ada yang bisa membuka loker mana pun. Dan penjaga sekolah punya **kunci induk** yang membuka semua loker. Kunci induk itu tidak boleh dititipkan ke murid, alias tidak boleh ada di dalam aplikasi.`,
    istilah: [
      { awam: 'ruang loker yang pintunya terbuka', teknis: 'API Supabase yang bisa dipanggil langsung dari aplikasi' },
      { awam: 'tahu letak ruang loker', teknis: 'kunci publishable (dulu disebut anon key), aman ada di aplikasi' },
      { awam: 'gembok di setiap loker', teknis: 'Row Level Security (RLS) pada tabel' },
      { awam: 'aturan siapa boleh membuka loker', teknis: 'policy dengan `USING` dan `WITH CHECK`' },
      { awam: 'nama di kartu pelajar', teknis: '`auth.uid()`: id pengguna dari token login' },
      { awam: 'kunci induk penjaga sekolah', teknis: 'kunci secret (dulu service_role), melewati RLS' }
    ],
    uji: [
      'Kenapa kunci publishable Supabase boleh ada di dalam aplikasi, padahal siapa pun bisa membacanya?',
      'Apa yang terjadi bila RLS dinyalakan tetapi belum ada satu pun policy?',
      'Kenapa mencoba menghapus data orang lain tidak menghasilkan pesan galat?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyalakan RLS di tabel Supabase, menulis policy untuk keempat perintah SQL, membedakan USING dan WITH CHECK, dan mengujinya dari aplikasi maupun SQL Editor.',
    alat: ['Proyek Supabase (paket gratis cukup)', 'SQL Editor di dasbor Supabase', 'Aplikasi Flutter dengan paket supabase_flutter', 'Python 3 untuk model di bawah'],
    langkah: [
      { judul: 'Tambahkan kolom pemilik',
        isi: `Beri tabel kolom \`user_id uuid not null default auth.uid()\` yang merujuk ke \`auth.users\`. Dengan nilai bawaan itu, aplikasi tidak perlu mengirim \`user_id\` sama sekali.` },
      { judul: 'Nyalakan RLS',
        isi: `Jalankan \`alter table ... enable row level security\`. Sejak saat itu, dokumentasi Supabase menyebut tidak ada data yang bisa diakses lewat API dengan kunci publishable sampai kamu membuat policy.` },
      { judul: 'Tulis satu policy per perintah',
        isi: `Buat policy \`select\` dan \`delete\` dengan \`using\`, policy \`insert\` dengan \`with check\`, dan policy \`update\` dengan keduanya. Sebutkan perannya dengan \`to authenticated\`, dan bungkus fungsinya sebagai \`(select auth.uid())\`.` },
      { judul: 'Pertimbangkan mencabut hak anon',
        isi: `Bila tabel memang hanya untuk pengguna yang login, cabut hak peran \`anon\` dengan \`revoke all on ... from anon\`. Permintaan tanpa login lalu ditolak sebelum policy sempat diperiksa.` },
      { judul: 'Uji dengan dua akun',
        isi: `Masuk sebagai pengguna A dan B secara bergantian. Pastikan A tidak melihat, tidak bisa mengubah, dan tidak bisa menghapus data B, termasuk saat id baris B dikirim langsung.` },
      { judul: 'Jaga kunci secret',
        isi: `Kunci secret melewati RLS. Simpan hanya di server atau fungsi backend, jangan di aplikasi, jangan di repositori.` }
    ],
    cek: [
      'Setiap tabel di skema public sudah memakai RLS',
      'Setiap policy menyebut perannya dengan to authenticated',
      'Pengguna A tidak bisa membaca, mengubah, atau menghapus data pengguna B',
      'Aplikasi memberi tahu pengguna bila hapus atau ubah tidak mengenai baris apa pun',
      'Kunci secret tidak ada di kode aplikasi maupun repositori'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — loker, gembok, dan kunci induk',

  konsep: `
**Kenapa aplikasi boleh langsung ke basis data**

Pada Supabase, aplikasi memanggil API yang dibuat otomatis dari tabel PostgreSQL. Halaman API keys Supabase menyebut kunci publishable aman dipasang di halaman web atau aplikasi mobile, karena kunci itu hanya mencapai apa yang diizinkan Row Level Security. Tanpa RLS, kunci yang sama membuka seluruh tabel.

**Aturan dasar RLS** (dokumentasi PostgreSQL)

- RLS aktif tanpa policy berarti **tolak semua**: tidak ada baris yang terlihat atau bisa diubah
- superuser, peran dengan atribut \`BYPASSRLS\`, dan biasanya pemilik tabel melewati RLS
- beberapa policy permissive pada perintah yang sama digabung dengan **OR**

**USING dan WITH CHECK**

| Bagian | Memeriksa | Dipakai oleh | Bila gagal |
|---|---|---|---|
| \`USING\` | baris yang **sudah ada** | SELECT, UPDATE, DELETE | baris disaring diam-diam, tanpa galat |
| \`WITH CHECK\` | baris **baru** atau hasil ubahan | INSERT, UPDATE | perintah dibatalkan dengan galat |

Policy UPDATE yang hanya punya \`USING\` memakai ekspresi itu juga sebagai \`WITH CHECK\`.

**Tiga jebakan**

- **\`auth.uid()\` bernilai null** untuk permintaan tanpa login, sehingga \`auth.uid() = user_id\` tidak pernah benar bagi anon
- **policy tanpa \`to\`** berlaku untuk peran \`public\`, termasuk \`anon\`; selalu sebutkan perannya
- **\`using (true)\`** membuat semua pengguna yang login bisa membaca semua baris; RLS-nya menyala, tetapi tidak menjaga apa-apa

**Kunci secret**

Kunci secret (dulu \`service_role\`) melewati RLS. Dokumentasi Supabase melarangnya dipasang di browser, di aplikasi yang dirilis, atau di source control.
`,

  logicSyntax: [
    {
      bahasa: 'sql',
      kode: String.raw`alter table public.transaksi enable row level security;

-- hanya pengguna yang login; tamu ditolak sebelum policy diperiksa
revoke all on public.transaksi from anon;

create policy "lihat milik sendiri" on public.transaksi
  for select to authenticated
  using ((select auth.uid()) = user_id);          -- menyaring baris lama

create policy "tambah milik sendiri" on public.transaksi
  for insert to authenticated
  with check ((select auth.uid()) = user_id);     -- memeriksa baris baru

create policy "ubah milik sendiri" on public.transaksi
  for update to authenticated
  using ((select auth.uid()) = user_id)           -- baris mana yang boleh
  with check ((select auth.uid()) = user_id);     -- hasil akhirnya

create policy "hapus milik sendiri" on public.transaksi
  for delete to authenticated
  using ((select auth.uid()) = user_id);`,
      penjelasan: `
Bagian 1 keluaran menghitung baris yang terlihat oleh empat peran pada tabel berisi 4 baris, 2 milik A dan 2 milik B.

- **Tanpa RLS**, bila hak bawaan masih diberikan ke \`anon\`, tamu pun melihat keempat baris.
- **RLS aktif tanpa policy** menutup semuanya: 0 baris untuk siapa pun, kecuali kunci secret.
- **\`using (true)\`** terlihat aman karena RLS menyala, tetapi A dan B tetap melihat 4 baris.
- **Milik sendiri** memberi tepat 2 baris untuk masing-masing pengguna.
- Baris terakhir adalah susunan CPMK04: hak \`anon\` dicabut, sehingga tamu langsung mendapat galat **42501** (permission denied), bukan sekadar 0 baris.

Kolom **secret** selalu 4, apa pun policy-nya. Itu sebabnya kunci itu tidak boleh berada di aplikasi.

Bagian 2 memperlihatkan perbedaan USING dan WITH CHECK dari sudut pengguna A. Memasukkan baris atas nama B, atau mengubah baris sendiri menjadi milik B, **gagal dengan galat** karena baris barunya tidak lolos WITH CHECK. Mengubah atau menghapus baris milik B **tidak menghasilkan galat apa pun**; perintahnya berhasil, tetapi 0 baris yang kena, karena USING sudah menyaringnya. Aplikasi yang tidak memeriksa jumlah baris akan mengira penghapusan berhasil.

Bagian 3 memodelkan saran dokumentasi Supabase: \`auth.uid()\` yang dibungkus \`select\` dihitung sekali per pernyataan (initPlan), bukan per baris. Angkanya model, bukan hasil pengukuran.
`
    }
  ],

  kode: {
    dart: String.raw`// ============================================
// Flutter + supabase_flutter: aplikasi tidak mengirim user_id
// ============================================
final db = Supabase.instance.client;

// RLS sudah menyaring: query ini hanya mengembalikan milik pengguna
// yang sedang login, walaupun tidak ada .eq('user_id', ...)
Future<List<Map<String, dynamic>>> ambilHalaman(int halaman) {
  final dari = halaman * 10;
  return db
      .from('transaksi')
      .select()
      .order('tanggal', ascending: false)
      .range(dari, dari + 9);
}

// user_id diisi basis data dengan default auth.uid()
Future<void> tambah(Map<String, dynamic> data) =>
    db.from('transaksi').insert(data);

// Hapus baris milik orang lain TIDAK menghasilkan galat:
// RLS menyaringnya, jadi periksa sendiri jumlah baris yang kena.
Future<void> hapus(int id) async {
  final terhapus =
      await db.from('transaksi').delete().eq('id', id).select('id');
  if (terhapus.isEmpty) {
    throw Exception('Data tidak ditemukan atau bukan milikmu');
  }
}`,
    python: String.raw`# Row Level Security -- model Python dari aturan PostgreSQL/Supabase.
# Pengguna, data, dan kebijakan di sini REKAAN, hanya untuk belajar.

DATA = [
    {"id": 1, "user_id": "A", "judul": "Makan siang", "nominal": 25000},
    {"id": 2, "user_id": "A", "judul": "Bensin", "nominal": 30000},
    {"id": 3, "user_id": "B", "judul": "Buku", "nominal": 85000},
    {"id": 4, "user_id": "B", "judul": "Kopi", "nominal": 18000},
]

# peran -> (uid dari token, login?, melewati RLS?)
PERAN = {
    "anon": (None, False, False),
    "A": ("A", True, False),
    "B": ("B", True, False),
    "secret": (None, False, True),         # secret key, dulu service_role
}


def milik_sendiri(uid, baris):             # (select auth.uid()) = user_id
    return uid is not None and uid == baris["user_id"]


def select(peran, rls, kebijakan, cabut_anon):
    uid, login, lewati = PERAN[peran]
    if peran == "anon" and cabut_anon:
        return "42501"                     # hak tabel dicabut (revoke)
    if not rls or lewati:
        return str(len(DATA))
    if kebijakan is None or not login:     # kebijakan "to authenticated"
        return "0"
    return str(sum(1 for b in DATA if kebijakan(uid, b)))


# ---------- 1. Siapa melihat berapa baris ----------
SKENARIO = [
    ("tanpa RLS", False, None, False),
    ("RLS aktif, tanpa kebijakan", True, None, False),
    ("RLS + using (true)", True, lambda uid, b: True, False),
    ("RLS + milik sendiri", True, milik_sendiri, False),
    ("idem + revoke anon (CPMK04)", True, milik_sendiri, True),
]
print("--- 1. SELECT * FROM transaksi: jumlah baris yang terlihat ---")
print("  " + "skenario".ljust(29) + "".join(p.rjust(8) for p in PERAN))
for nama, rls, kebijakan, cabut in SKENARIO:
    print("  " + nama.ljust(29)
          + "".join(select(p, rls, kebijakan, cabut).rjust(8) for p in PERAN))
print("  data: 4 baris, 2 milik A dan 2 milik B; 42501 = permission denied")


# ---------- 2. Menulis data sebagai pengguna A ----------
def tulis(uid, aksi, target=None, baru=None):
    lama = next((b for b in DATA if b["id"] == target), None)
    if aksi in ("update", "delete"):
        if lama is None or not milik_sendiri(uid, lama):   # USING
            return "0 baris berubah, tanpa galat (USING)"
    if aksi in ("insert", "update"):
        if not milik_sendiri(uid, baru):                    # WITH CHECK
            return "galat 42501 (WITH CHECK)"
    return "berhasil"


UJI = [
    ("insert milik A", "insert", None, {"user_id": "A"}),
    ("insert atas nama B", "insert", None, {"user_id": "B"}),
    ("update baris 3 (milik B)", "update", 3, {"user_id": "B"}),
    ("update baris 1 jadi milik B", "update", 1, {"user_id": "B"}),
    ("delete baris 4 (milik B)", "delete", 4, None),
    ("delete baris 2 (milik A)", "delete", 2, None),
]
print("")
print("--- 2. pengguna A menulis data ---")
for nama, aksi, target, baru in UJI:
    print("  " + nama.ljust(29) + tulis("A", aksi, target, baru))

# ---------- 3. auth.uid() vs (select auth.uid()) ----------
print("")
print("--- 3. berapa kali auth.uid() dipanggil ---")
print("  " + "jumlah baris".rjust(12) + "auth.uid()".rjust(14)
      + "(select auth.uid())".rjust(22))
for n in (10, 10_000, 1_000_000):
    print("  " + format(n, ",").rjust(12) + format(n, ",").rjust(14)
          + "1".rjust(22))
print("  tanpa select: dihitung per baris; dengan select: sekali per")
print("  pernyataan (initPlan), selama hasilnya tidak bergantung baris")`
  },

  output: `--- 1. SELECT * FROM transaksi: jumlah baris yang terlihat ---
  skenario                         anon       A       B  secret
  tanpa RLS                           4       4       4       4
  RLS aktif, tanpa kebijakan          0       0       0       4
  RLS + using (true)                  0       4       4       4
  RLS + milik sendiri                 0       2       2       4
  idem + revoke anon (CPMK04)     42501       2       2       4
  data: 4 baris, 2 milik A dan 2 milik B; 42501 = permission denied

--- 2. pengguna A menulis data ---
  insert milik A               berhasil
  insert atas nama B           galat 42501 (WITH CHECK)
  update baris 3 (milik B)     0 baris berubah, tanpa galat (USING)
  update baris 1 jadi milik B  galat 42501 (WITH CHECK)
  delete baris 4 (milik B)     0 baris berubah, tanpa galat (USING)
  delete baris 2 (milik A)     berhasil

--- 3. berapa kali auth.uid() dipanggil ---
  jumlah baris    auth.uid()   (select auth.uid())
            10            10                     1
        10,000        10,000                     1
     1,000,000     1,000,000                     1
  tanpa select: dihitung per baris; dengan select: sekali per
  pernyataan (initPlan), selama hasilnya tidak bergantung baris`,

  proyek: [
    {
      nama: 'CPMK04: catatan keuangan (Flutter + Supabase)',
      isi: `\`schema.sql\` menyalakan RLS pada tabel \`transaksi\`, mencabut semua hak \`anon\`, lalu memberi \`authenticated\` empat policy terpisah: lihat, tambah, ubah, dan hapus milik sendiri. Semuanya memakai \`to authenticated\` dan \`(select auth.uid()) = user_id\`. Kolom \`user_id\` punya nilai bawaan \`auth.uid()\`, dan \`toJson()\` di model \`Transaksi\` memang tidak mengirim \`user_id\`, jadi aplikasi tidak mungkin "mengaku" sebagai pengguna lain.

Fungsi ringkasan \`ringkasan_bulan\` dan \`ringkasan_kategori\` dibuat \`security invoker\` dengan \`set search_path = ''\`, sehingga tetap tunduk pada RLS, dan hak menjalankannya dicabut dari \`public\` dan \`anon\`.`
    },
    {
      nama: 'CPMK04: menangkap "0 baris" dari RLS',
      isi: `\`hapus()\` di \`transaksi_service.dart\` meminta kembali id baris yang terhapus dengan \`.select('id')\`. Bila hasilnya kosong, ia melempar \`PostgrestException\` berkode \`PGRST116\`, yang lalu diterjemahkan \`pesan_error.dart\` menjadi "Data tidak ditemukan atau bukan milikmu". Ini persis jawaban untuk baris "0 baris berubah, tanpa galat" di bagian 2: tanpa pemeriksaan itu, menghapus data yang bukan milik sendiri akan tampak berhasil.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membuat tabel di skema public tanpa menyalakan RLS.',
      kenapa: 'Kunci publishable ada di aplikasi dan bisa dibaca siapa pun. Tanpa RLS, kunci itu membuka seluruh tabel.',
      benar: 'Nyalakan RLS di setiap tabel sebelum aplikasi dirilis, lalu tulis policy-nya.'
    },
    {
      salah: 'Menulis policy dengan using (true) supaya aplikasi "jalan dulu".',
      kenapa: 'Semua pengguna yang login bisa membaca semua baris, seperti baris using (true) di bagian 1.',
      benar: 'Pakai (select auth.uid()) = user_id, dan uji dengan dua akun berbeda.'
    },
    {
      salah: 'Tidak menyebut peran di policy.',
      kenapa: 'Policy tanpa to berlaku untuk peran public, termasuk tamu yang belum login.',
      benar: 'Tulis to authenticated, atau peran lain yang memang dimaksud.'
    },
    {
      salah: 'Policy insert hanya punya USING.',
      kenapa: 'Policy INSERT tidak boleh punya USING. Yang memeriksa baris baru adalah WITH CHECK.',
      benar: 'Pakai with check untuk insert, dan using beserta with check untuk update.'
    },
    {
      salah: 'Mengira update atau delete yang ditolak RLS akan memunculkan galat.',
      kenapa: 'USING menyaring baris diam-diam. Perintahnya berhasil dengan 0 baris.',
      benar: 'Minta baris yang kena dikembalikan dengan .select(), lalu periksa apakah kosong.'
    },
    {
      salah: 'Menaruh kunci secret di aplikasi supaya tidak repot dengan policy.',
      kenapa: 'Kunci secret melewati RLS. Siapa pun yang membongkar aplikasi mendapat akses penuh ke basis data.',
      benar: 'Kunci secret hanya untuk server atau fungsi backend, dan tidak pernah masuk repositori.'
    }
  ],

  analogi: `Bayangkan **kotak surat apartemen**.

Deretan kotak surat ada di lobi yang terbuka untuk umum, jadi siapa pun bisa berdiri di depannya (**kunci publishable**). Setiap kotak punya kunci sendiri yang hanya cocok untuk penghuni unit itu (**RLS dengan policy milik sendiri**).

Kurir boleh memasukkan surat, tetapi hanya ke kotak yang alamatnya sesuai; surat yang salah alamat ditolak di tempat (**WITH CHECK**). Kalau kamu mencoba membuka kotak tetangga, kuncimu tidak cocok dan kamu hanya mendapati tidak ada yang terjadi (**USING menyaring tanpa galat**). Pengelola gedung memegang kunci master (**kunci secret**), dan kunci itu tidak pernah digantung di lobi.`,

  latihan: [
    'Tambahkan pengguna C dengan 1 baris ke DATA di contoh kode. Berapa baris yang dilihat C pada setiap skenario?',
    'Tulis policy select yang membolehkan pengguna melihat baris miliknya dan baris yang ditandai publik.',
    'Kenapa policy insert tidak boleh memakai USING?',
    'Ubah policy update CPMK04 menjadi hanya USING. Apakah baris masih bisa dipindahkan ke pengguna lain?',
    'Uji dari aplikasimu: kirim perintah hapus untuk id milik akun lain. Apa yang dikembalikan Supabase?',
    'Jelaskan beda revoke all from anon dengan policy to authenticated.',
    'Kenapa fungsi ringkasan sebaiknya security invoker, bukan security definer?',
    'Cari di dasbor Supabase daftar tabel yang belum memakai RLS di proyekmu.'
  ]
});

TOPICS.push({
  id: 'mobile-getx',
  judul: 'GetX: Binding, Controller Reaktif & Middleware',
  kategori: 'mobile',
  tag: ['GetX', 'Flutter', 'dependency injection', 'Bindings', 'Get.put', 'Get.lazyPut', 'Obx', '.obs', 'debounce', 'GetMiddleware'],
  ringkas: 'Cara GetX membuat, membagikan, dan membuang controller mengikuti rute, kapan Obx menggambar ulang layar, dan bagaimana middleware menjaga rute.',

  fungsi: `**Memisahkan logika dari tampilan di Flutter, dan membiarkan pustaka yang mengurus kapan objek dibuat dan dibuang.**

Terpakai di:

- **Tugas CPMK04** — seluruh aplikasi catatan keuangan disusun dengan binding, controller, dan middleware GetX
- **Aplikasi Flutter menengah** — saat \`setState\` mulai terasa sempit karena data dipakai beberapa layar
- **Pengujian** — controller yang menerima repository dari luar bisa diuji tanpa basis data

Topik **Dart & Flutter** sudah membahas \`setState\` untuk state milik satu widget. Topik ini membahas satu pustaka yang dipakai di tugas: GetX. Pustaka lain seperti Provider, Riverpod, dan BLoC menyelesaikan masalah yang sama dengan cara berbeda.`,

  feynman: {
    inti: `Bayangkan **dapur restoran**.

Ada koki tetap yang bekerja sejak restoran buka sampai tutup, misalnya bagian gudang bahan. Mereka seperti **service yang dibuat dengan \`put\` permanent**. Ada juga koki tamu yang baru dipanggil saat ada pesanan khusus, lalu pulang setelah pesanan selesai. Mereka seperti **controller yang didaftarkan dengan \`lazyPut\`** di binding sebuah halaman: baru dibuat saat dibutuhkan, lalu dibuang saat halamannya ditutup.

Di ruang makan ada **papan pesanan**. Pelayan hanya memperbarui papan bila isinya benar-benar berubah, bukan setiap kali ada yang melirik. Itulah **\`.obs\` dan \`Obx\`**.

Di pintu dapur ada **satpam berurutan**. Satpam pertama menanyakan kartu pegawai. Kalau tidak punya, kamu langsung diantar ke ruang depan, dan satpam berikutnya tidak perlu bertanya lagi. Itulah **middleware** dengan urutan \`priority\`.`,
    istilah: [
      { awam: 'koki tetap', teknis: '`Get.put(..., permanent: true)`, dibuat langsung dan tidak ikut dibuang' },
      { awam: 'koki tamu yang dipanggil saat ada pesanan', teknis: '`Get.lazyPut`, dibuat saat `Get.find` pertama' },
      { awam: 'daftar koki untuk satu jenis pesanan', teknis: '`Bindings.dependencies()` milik satu rute' },
      { awam: 'koki tamu pulang setelah pesanan selesai', teknis: '`SmartManagement.full`: controller dihapus, `onClose` dipanggil' },
      { awam: 'papan pesanan yang diperbarui bila berubah', teknis: 'nilai `.obs` dan widget `Obx`' },
      { awam: 'menunggu pelanggan selesai bicara', teknis: '`debounce`' },
      { awam: 'satpam berurutan di pintu dapur', teknis: '`GetMiddleware` dengan `priority` dan `redirect`' }
    ],
    uji: [
      'Apa bedanya controller yang dibuat dengan put dan dengan lazyPut, dilihat dari kapan ia muncul?',
      'Kenapa mengubah isi objek di dalam .obs tidak membuat layar berubah?',
      'Kenapa pencarian sebaiknya menunggu pengguna berhenti mengetik sebelum memanggil server?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun binding per rute, memilih put atau lazyPut, membuat state reaktif yang benar-benar memicu gambar ulang, dan menjaga rute dengan middleware.',
    alat: ['Flutter dengan paket get', 'Proyek Flutter yang punya beberapa halaman', 'Python 3 untuk model di bawah'],
    langkah: [
      { judul: 'Pisahkan service dan controller',
        isi: `Service (akses Supabase, autentikasi) hidup sepanjang aplikasi; daftarkan di \`InitialBinding\` dengan \`Get.put(..., permanent: true)\`. Controller milik satu halaman didaftarkan di binding halaman itu dengan \`Get.lazyPut\`.` },
      { judul: 'Pasang binding di GetPage',
        isi: `Setiap \`GetPage\` di \`app_pages.dart\` menyebut \`binding:\` dan, bila perlu, \`middlewares:\`. Dokumentasi GetX menyebut binding dipanggil saat rutenya dipanggil, dan controller terkait dihapus dari memori saat rutenya dikeluarkan dari tumpukan.` },
      { judul: 'Bersihkan di onClose',
        isi: `\`TextEditingController\`, stream, dan pengatur waktu dibuang di \`onClose\`, yang dipanggil sebelum controller dihapus.` },
      { judul: 'Buat state reaktif yang jujur',
        isi: `Untuk objek, ganti nilainya dengan salinan baru (\`filter.value = filter.value.copyWith(...)\`), bukan mengubah isinya. Bila terpaksa mengubah isi, panggil \`refresh()\`.` },
      { judul: 'Redam ketikan dengan debounce',
        isi: `Pasang \`debounce\` pada kata kunci pencarian di \`onInit\`, supaya kueri baru dikirim setelah pengguna berhenti mengetik.` },
      { judul: 'Jaga rute dengan middleware',
        isi: `\`redirect\` mengembalikan \`RouteSettings\` untuk mengalihkan, atau \`null\` untuk melanjutkan. Middleware dijalankan dari \`priority\` terkecil, dan yang pertama mengalihkan menghentikan sisanya.` }
    ],
    cek: [
      'Service dibuat sekali dan tidak ikut terhapus saat berpindah halaman',
      'Controller halaman dibuat saat halaman dibuka dan onClose terpanggil saat ditutup',
      'Mengubah filter benar-benar memperbarui daftar di layar',
      'Mengetik satu kata hanya mengirim satu kueri',
      'Halaman yang butuh login mengalihkan tamu ke halaman login'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dapur, papan pesanan, dan satpam',

  konsep: `
**Membuat dan menemukan dependensi** (dokumentasi GetX)

| Cara | Kapan objek dibuat | Kapan dibuang |
|---|---|---|
| \`Get.put(x)\` | saat baris itu dijalankan | saat tidak dipakai lagi, mengikuti rute |
| \`Get.put(x, permanent: true)\` | saat baris itu dijalankan | tidak pernah, selama aplikasi hidup |
| \`Get.lazyPut(() => x)\` | saat \`Get.find\` pertama kali | saat tidak dipakai lagi |
| \`Get.lazyPut(..., fenix: true)\` | saat dibutuhkan, dan dibuat ulang bila dibutuhkan lagi | saat tidak dipakai lagi |

\`Get.find<T>()\` mengambil objek yang sudah terdaftar. Mode bawaan \`SmartManagement.full\` membuang objek yang tidak dipakai dan tidak ditandai permanent.

**Siklus hidup GetxController** (komentar di source paket get)

- \`onInit\`: dipanggil segera setelah controller dibuat; tempat menyiapkan data dan worker
- \`onReady\`: satu frame setelah \`onInit\`; cocok untuk snackbar, dialog, atau navigasi
- \`onClose\`: sebelum controller dihapus; tempat membuang \`TextEditingController\` dan menutup stream

**Kapan Obx menggambar ulang**

\`Obx\` menggambar ulang bila nilai \`.obs\` yang dibacanya berubah. Source paket get membandingkan nilai lama dan baru dengan \`==\`: nilai yang sama diabaikan, kecuali pada pengisian pertama. Mengubah isi objek di dalam \`.obs\` tidak mengganti nilainya, jadi tidak ada yang terjadi sampai kamu mengganti objeknya atau memanggil \`refresh()\`. Daftar \`.obs\` (\`RxList\`) punya metode sendiri seperti \`add\` yang langsung memberi tahu.

**Worker**

\`ever\` bereaksi pada setiap perubahan, \`once\` hanya sekali, dan \`debounce\` menunggu sampai perubahan berhenti selama jeda tertentu.

**GetMiddleware**

Middleware diurutkan dari \`priority\` terkecil. Contoh di source paket: prioritas 2, 5, 4, dan -8 dijalankan sebagai -8, 2, 4, 5. \`redirect\` yang mengembalikan \`RouteSettings\` mengalihkan navigasi dan menghentikan middleware berikutnya; \`null\` berarti lanjut.
`,

  logicSyntax: [
    {
      bahasa: 'dart',
      kode: String.raw`// app_pages.dart: setiap rute membawa binding dan penjaganya
GetPage(
  name: Routes.form,
  page: () => const TransaksiFormView(),
  binding: TransaksiFormBinding(),      // lazyPut controller halaman ini
  middlewares: [AuthMiddleware()],      // tamu dialihkan ke /login
),

// Mengganti nilai .obs dengan salinan baru -> Obx menggambar ulang
filter.value = filter.value.copyWith(kataKunci: kunci);

// Mengubah isi objek saja -> Obx TIDAK tahu ada perubahan
filter.value.kataKunci = kunci;          // perlu filter.refresh()`,
      penjelasan: `
Bagian 1 keluaran menelusuri siklus dependensi. Saat aplikasi dibuka, dua service langsung dibuat dengan \`put\`. Saat rute \`/form\` dibuka, binding-nya hanya **mendaftarkan** \`FormController\`. Controller itu baru dibuat ketika halaman pertama kali memanggil \`find\`; panggilan \`find\` kedua memakai objek yang sama. Saat pengguna kembali, controller dihapus dan \`onClose\` dipanggil, sedangkan kedua service tetap hidup karena permanent.

Bagian 2 menghitung kapan \`Obx\` menggambar ulang. Mengisi \`'memuat'\` untuk pertama kali tetap memicu gambar ulang, tetapi mengisi nilai yang sama sekali lagi tidak. Mengubah \`kata\` di dalam objek filter **tidak** memicu apa pun, karena objeknya tetap objek yang sama. Mengganti filter dengan salinan baru, atau memanggil \`refresh()\`, barulah memicu gambar ulang.

Bagian 3 memodelkan pengguna yang mengetik "kopi" dalam 400 ms. Tanpa debounce, aplikasi mengirim **4 kueri**, termasuk pencarian "k" yang tidak berguna. Dengan debounce 500 ms, hanya **1 kueri** yang dikirim, 500 ms setelah ketikan terakhir.

Bagian 4 menyusun empat middleware dengan prioritas 2, 5, 4, dan -8. GetX menjalankannya mulai dari -8. Untuk tamu, \`Auth\` langsung mengalihkan ke \`/login\`, sehingga tiga middleware lain tidak pernah dijalankan.
`
    }
  ],

  kode: {
    dart: String.raw`// ============================================
// Binding, controller, dan middleware (pola CPMK04, disederhanakan)
// ============================================
class InitialBinding extends Bindings {
  @override
  void dependencies() {
    // Hidup sepanjang aplikasi
    Get.put<AuthRepository>(AuthService(), permanent: true);
    Get.put<TransaksiRepository>(TransaksiService(), permanent: true);
  }
}

class TransaksiBinding extends Bindings {
  @override
  void dependencies() {
    // Dibuat saat halaman memanggil Get.find, dibuang saat halaman ditutup
    Get.lazyPut(() => TransaksiController(Get.find<TransaksiRepository>()));
  }
}

class TransaksiController extends GetxController {
  TransaksiController(this._repo);
  final TransaksiRepository _repo;   // dari luar: bisa diganti versi palsu

  final daftar = <Transaksi>[].obs;
  final kataKunci = ''.obs;

  @override
  void onInit() {
    super.onInit();
    debounce<String>(kataKunci, (_) => muat(),
        time: const Duration(milliseconds: 500));
    muat();
  }

  Future<void> muat() async {
    daftar.assignAll(await _repo.cari(kataKunci.value));
  }
}

class AuthMiddleware extends GetMiddleware {
  @override
  int? get priority => 1;

  @override
  RouteSettings? redirect(String? route) {
    final auth = Get.find<AuthRepository>();
    return auth.sudahLogin ? null : const RouteSettings(name: '/login');
  }
}

// Di tampilan: hanya bagian di dalam Obx yang digambar ulang
Obx(() => Text('Jumlah transaksi: ' + c.daftar.length.toString()));`,
    python: String.raw`# GetX -- model Python dari dependency injection, Rx, debounce, dan
# middleware. Meniru perilaku yang tertulis di dokumentasi dan source
# paket get; nama kelas dan data di sini REKAAN.

# ---------- 1. put, lazyPut, permanent, dan rute ----------
LOG = []


class Wadah:                                  # pengganti Get
    def __init__(self):
        self.pabrik, self.isi, self.tetap, self.milik_rute = {}, {}, set(), {}

    def put(self, nama, buat, permanent=False, rute=None):
        self.isi[nama] = buat()
        LOG.append("  put       " + nama + ": dibuat sekarang")
        self._catat(nama, permanent, rute)

    def lazy_put(self, nama, buat, rute=None):
        self.pabrik[nama] = buat
        LOG.append("  lazyPut   " + nama + ": baru didaftarkan")
        self._catat(nama, False, rute)

    def _catat(self, nama, permanent, rute):
        if permanent:
            self.tetap.add(nama)
        elif rute:
            self.milik_rute.setdefault(rute, []).append(nama)

    def find(self, nama):
        if nama not in self.isi:
            self.isi[nama] = self.pabrik[nama]()
            LOG.append("  find      " + nama + ": dibuat saat pertama dicari")
        return self.isi[nama]

    def tutup_rute(self, rute):               # SmartManagement.full
        for nama in self.milik_rute.pop(rute, []):
            if self.isi.pop(nama, None) is not None:
                LOG.append("  tutup " + rute + ": " + nama
                           + " dihapus (onClose)")


get = Wadah()
LOG.append("aplikasi dibuka (InitialBinding)")
get.put("AuthService", dict, permanent=True)
get.put("TransaksiService", dict, permanent=True)
LOG.append("buka /form (TransaksiFormBinding)")
get.lazy_put("FormController", dict, rute="/form")
LOG.append("halaman /form digambar")
get.find("FormController")
get.find("FormController")                    # kedua kali: tidak dibuat lagi
LOG.append("kembali dari /form")
get.tutup_rute("/form")
LOG.append("yang masih hidup: " + ", ".join(sorted(get.isi)))
print("--- 1. siklus dependensi ---")
print("\n".join(LOG))


# ---------- 2. Rx dan Obx: kapan layar digambar ulang ----------
class Rx:
    def __init__(self, nilai):
        self._nilai, self.pertama, self.gambar_ulang = nilai, True, 0

    @property
    def value(self):
        return self._nilai

    @value.setter
    def value(self, baru):                    # meniru rx_impl.dart
        if self._nilai == baru and not self.pertama:
            return
        self.pertama = False
        self._nilai = baru
        self.gambar_ulang += 1

    def refresh(self):
        self.gambar_ulang += 1


status = Rx("memuat")
filter_ = Rx({"bulan": 12, "kata": ""})
print("")
print("--- 2. berapa kali Obx digambar ulang ---")
for nama, aksi in [
        ("status = 'memuat' (sama, pertama)", lambda: setattr(
            status, "value", "memuat")),
        ("status = 'memuat' (sama lagi)", lambda: setattr(
            status, "value", "memuat")),
        ("status = 'sukses'", lambda: setattr(status, "value", "sukses")),
        ("filter.value['kata'] = 'kopi'", lambda: filter_.value.update(
            kata="kopi")),
        ("filter.value = salinan baru", lambda: setattr(
            filter_, "value", dict(filter_.value, bulan=11))),
        ("filter.refresh()", filter_.refresh)]:
    sebelum = status.gambar_ulang + filter_.gambar_ulang
    aksi()
    sesudah = status.gambar_ulang + filter_.gambar_ulang
    print("  " + nama.ljust(36) + ("digambar ulang" if sesudah > sebelum
                                    else "tidak ada perubahan"))

# ---------- 3. debounce kata kunci pencarian ----------
KETIK = [(0, "k"), (120, "ko"), (250, "kop"), (400, "kopi")]   # ms


def kueri(jeda):
    if jeda == 0:
        return [(t, teks) for t, teks in KETIK]
    hasil = []
    for i, (t, teks) in enumerate(KETIK):
        berikut = KETIK[i + 1][0] if i + 1 < len(KETIK) else None
        if berikut is None or berikut - t >= jeda:
            hasil.append((t + jeda, teks))
    return hasil


print("")
print("--- 3. mengetik 'kopi' dalam 400 ms ---")
for nama, jeda in (("tanpa debounce", 0), ("debounce 500 ms", 500)):
    q = kueri(jeda)
    print("  " + nama.ljust(16) + str(len(q)) + " kueri: "
          + ", ".join(teks + "@" + str(t) + "ms" for t, teks in q))

# ---------- 4. urutan middleware ----------
MIDDLEWARE = [("Log", 2), ("Peran", 5), ("Langganan", 4), ("Auth", -8)]
urut = sorted(MIDDLEWARE, key=lambda m: m[1])
print("")
print("--- 4. membuka /beranda: middleware diurutkan menurut priority ---")
print("  urutan: " + " -> ".join(n + "(" + str(p) + ")" for n, p in urut))
for sudah_login in (False, True):
    jalan = []
    tujuan = "/beranda"
    for nama, _ in urut:
        jalan.append(nama)
        if nama == "Auth" and not sudah_login:
            tujuan = "/login"
            break                            # redirect pertama yang bukan null
    print("  " + ("sudah login" if sudah_login else "belum login").ljust(12)
          + "dijalankan: " + ", ".join(jalan).ljust(28) + "-> " + tujuan)`
  },

  output: `--- 1. siklus dependensi ---
aplikasi dibuka (InitialBinding)
  put       AuthService: dibuat sekarang
  put       TransaksiService: dibuat sekarang
buka /form (TransaksiFormBinding)
  lazyPut   FormController: baru didaftarkan
halaman /form digambar
  find      FormController: dibuat saat pertama dicari
kembali dari /form
  tutup /form: FormController dihapus (onClose)
yang masih hidup: AuthService, TransaksiService

--- 2. berapa kali Obx digambar ulang ---
  status = 'memuat' (sama, pertama)   digambar ulang
  status = 'memuat' (sama lagi)       tidak ada perubahan
  status = 'sukses'                   digambar ulang
  filter.value['kata'] = 'kopi'       tidak ada perubahan
  filter.value = salinan baru         digambar ulang
  filter.refresh()                    digambar ulang

--- 3. mengetik 'kopi' dalam 400 ms ---
  tanpa debounce  4 kueri: k@0ms, ko@120ms, kop@250ms, kopi@400ms
  debounce 500 ms 1 kueri: kopi@900ms

--- 4. membuka /beranda: middleware diurutkan menurut priority ---
  urutan: Auth(-8) -> Log(2) -> Langganan(4) -> Peran(5)
  belum login dijalankan: Auth                        -> /login
  sudah login dijalankan: Auth, Log, Langganan, Peran -> /beranda`,

  proyek: [
    {
      nama: 'CPMK04: susunan GetX catatan keuangan',
      isi: `Struktur foldernya mengikuti peran: \`bindings\`, \`controllers\`, \`middlewares\`, \`routes\`, \`services\`, dan \`views\`. \`InitialBinding\` memasang \`AuthService\` dan \`TransaksiService\` dengan \`permanent: true\`, sedangkan setiap halaman punya binding sendiri yang memakai \`Get.lazyPut\`, misalnya \`TransaksiFormBinding\` yang meneruskan data awal dari \`Get.arguments\` untuk mode ubah.

\`TransaksiController\` memakai \`debounce\` 500 ms pada \`kataKunci\` dan mengganti filter dengan \`copyWith\`, persis pola yang memicu gambar ulang di bagian 2. \`TransaksiFormController\` membuang ketiga \`TextEditingController\`-nya di \`onClose\`.`
    },
    {
      nama: 'CPMK04: dua penjaga rute',
      isi: `\`AuthMiddleware\` mengalihkan tamu ke halaman login, sedangkan \`TamuMiddleware\` melakukan kebalikannya: pengguna yang sudah login tidak perlu melihat halaman login lagi. Keduanya hanya lapis kenyamanan. Penjaga data yang sebenarnya tetap Row Level Security di Supabase (lihat **Supabase: Row Level Security & Kunci API**).`
    },
    {
      nama: 'CPMK04: kenapa controller menerima repository dari luar',
      isi: `Konstruktor \`TransaksiController(this._repo, {hariIni})\` menerima repository dan sumber tanggal. Di \`test/palsu.dart\` ada \`TransaksiRepositoryPalsu\` yang menggantikan Supabase, sehingga controller bisa diuji tanpa jaringan dengan tanggal yang dibekukan. Ini dibahas di **Pengujian Aplikasi Mobile: Unit Test, Objek Palsu & Jam Palsu**.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mendaftarkan semua controller dengan Get.put di main().',
      kenapa: 'Semuanya dibuat saat aplikasi dibuka, walaupun halamannya belum tentu dikunjungi, dan state lama terbawa saat halaman dibuka lagi.',
      benar: 'Service di InitialBinding, controller halaman di binding halamannya dengan lazyPut.'
    },
    {
      salah: 'Mengubah isi objek di dalam .obs lalu heran layar tidak berubah.',
      kenapa: 'Nilai .obs dibandingkan dengan ==. Objeknya masih objek yang sama, jadi tidak ada perubahan yang dikabarkan.',
      benar: 'Ganti dengan salinan baru (copyWith), atau panggil refresh() setelah mengubah isinya.'
    },
    {
      salah: 'Lupa membuang TextEditingController.',
      kenapa: 'Controller teks dan stream yang tidak dibuang tetap memakai memori setelah halamannya ditutup.',
      benar: 'Panggil dispose() untuk semuanya di onClose.'
    },
    {
      salah: 'Memanggil server setiap kali pengguna mengetik satu huruf.',
      kenapa: 'Kata "kopi" saja menghasilkan 4 kueri, seperti bagian 3 contoh kode.',
      benar: 'Pasang debounce pada kata kunci di onInit.'
    },
    {
      salah: 'Menganggap middleware sebagai pengaman data.',
      kenapa: 'Middleware hanya mengatur navigasi di aplikasi. Data tetap bisa diminta langsung ke API.',
      benar: 'Jaga data di server, misalnya dengan Row Level Security, dan pakai middleware untuk kenyamanan.'
    },
    {
      salah: 'Membuat objek repository di dalam controller.',
      kenapa: 'Controller jadi terikat pada Supabase dan tidak bisa diuji tanpa jaringan.',
      benar: 'Terima repository lewat konstruktor, lalu berikan lewat Get.find di binding.'
    }
  ],

  analogi: `Bayangkan **acara pernikahan dengan banyak vendor**.

Pengelola gedung dan bagian listrik bekerja dari pagi sampai acara selesai (**put permanent**). Fotografer prewedding hanya datang saat sesi fotonya dimulai dan pulang setelahnya (**lazyPut di binding rute**). Papan susunan acara di depan hanya ditulis ulang bila jadwalnya memang berubah (**Obx dan .obs**). MC menunggu tamu selesai bicara sebelum menjawab (**debounce**). Di pintu, penerima tamu memeriksa undangan lebih dulu; tamu tanpa undangan diarahkan ke meja informasi, dan petugas berikutnya tidak perlu memeriksanya lagi (**middleware dan priority**).`,

  latihan: [
    'Ubah FormController di bagian 1 menjadi put biasa di binding. Kapan ia dibuat?',
    'Tambahkan lazyPut dengan fenix: true ke model, lalu buka /form dua kali. Apa bedanya?',
    'Kenapa mengisi status dengan nilai yang sama tidak memicu gambar ulang, kecuali pada pengisian pertama?',
    'Ubah jeda debounce di bagian 3 menjadi 100 ms. Berapa kueri yang dikirim?',
    'Tambahkan middleware dengan priority 0 yang mengalihkan pengguna tanpa langganan. Di urutan ke berapa ia dijalankan?',
    'Cari di proyek CPMK04 semua tempat yang memanggil refresh(), assignAll, atau copyWith.',
    'Bandingkan pola GetX ini dengan ViewModel dan Hilt di Android.',
    'Tulis ulang satu halaman CPMK04 memakai setState saja. Bagian mana yang menjadi lebih rumit?'
  ]
});

TOPICS.push({
  id: 'mobile-pengujian',
  judul: 'Pengujian Aplikasi Mobile: Unit Test, Objek Palsu & Jam Palsu',
  kategori: 'mobile',
  tag: ['unit test', 'JUnit', 'flutter_test', 'fake', 'test double', 'injeksi dependensi', 'jam palsu', 'runTest', 'StandardTestDispatcher', 'uji instrumented'],
  ringkas: 'Cara menguji logika aplikasi mobile dalam hitungan detik tanpa HP, tanpa jaringan, dan tanpa menunggu: ganti jam, tanggal, dan basis data dengan versi palsu.',

  fungsi: `**Membuktikan bahwa logika aplikasi benar, dengan uji yang cepat, tidak bergantung pada hari dijalankan, dan tidak butuh emulator.**

Terpakai di:

- **Proyek Compose kelompok** — uji ViewModel timer dan daftar tugas, serta uji migrasi Room
- **Tugas CPMK04** — uji validator, model, dan controller GetX
- **Refactoring** — memastikan perubahan tidak merusak perilaku lama
- **Uji Kualitas Perangkat Lunak** — tingkatan pengujian dan otomatisasi dalam praktik

Teori tingkatan pengujian ada di **Tingkatan Pengujian & Strategi Integrasi** pada Uji Kualitas Perangkat Lunak. Topik ini fokus pada teknik yang membuat kode mobile **bisa diuji**: menerima jam, tanggal, dan repository dari luar.`,

  feynman: {
    inti: `Bayangkan kamu ingin menguji **rice cooker** apakah benar mematikan diri setelah 25 menit.

Cara pertama: duduk di dapur dan menunggu 25 menit. Lambat, dan kalau kamu ingin mencoba sepuluh skenario, habislah sore harimu.

Cara kedua: rice cooker itu dirancang supaya **jamnya bisa dicabut dan diganti jam mainan**. Kamu memutar jarum jam mainan maju 25 menit dalam sedetik, lalu melihat apakah rice cooker mati. Kamu juga bisa memutarnya maju, menekan tombol jeda, memutar lagi, dan seterusnya.

Begitu juga dengan aplikasi. Kalau timer membaca jam langsung dari sistem, kamu terpaksa menunggu. Kalau timer **menerima jam dari luar**, uji bisa memberinya jam palsu. Hal yang sama berlaku untuk basis data: ganti dengan **gudang mainan** yang mencatat berapa kali ia dipanggil, supaya uji tidak butuh internet.`,
    istilah: [
      { awam: 'menguji satu bagian kecil secara terpisah', teknis: 'unit test' },
      { awam: 'jam yang bisa dicabut dan diganti', teknis: 'injeksi dependensi: `nowMillis` atau `hariIni` diterima lewat konstruktor' },
      { awam: 'jam mainan', teknis: 'jam palsu (fake clock)' },
      { awam: 'gudang mainan yang mencatat kunjungan', teknis: 'repository palsu (fake), salah satu jenis test double' },
      { awam: 'uji yang hasilnya tergantung hari ini', teknis: 'uji yang tidak deterministik (flaky)' },
      { awam: 'menguji di HP sungguhan', teknis: 'uji instrumented (`androidTest`)' }
    ],
    uji: [
      'Kenapa timer yang membaca jam sistem secara langsung sulit diuji?',
      'Apa gunanya repository palsu yang menghitung berapa kali ia dipanggil?',
      'Kenapa uji yang memakai tanggal hari ini bisa lulus hari ini tetapi gagal kemarin?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat kelas yang menerima jam, tanggal, dan repository dari luar, menulis unit test dengan versi palsunya, dan menjalankannya di Android maupun Flutter tanpa emulator.',
    alat: ['Android Studio (JUnit, kotlinx-coroutines-test)', 'Flutter (paket flutter_test)', 'Python 3 untuk model di bawah'],
    langkah: [
      { judul: 'Cari ketergantungan tersembunyi',
        isi: `Tandai setiap pemanggilan \`System.currentTimeMillis()\`, \`DateTime.now()\`, dan akses basis data langsung di dalam ViewModel atau controller. Itulah bagian yang membuat uji lambat atau tidak menentu.` },
      { judul: 'Terima dari luar',
        isi: `Ubah konstruktor supaya menerima sumber waktu dan repository, dengan nilai bawaan yang asli. Kode aplikasi tidak berubah, tetapi uji bisa menyuntikkan versi palsu.` },
      { judul: 'Buat versi palsu',
        isi: `Buat jam palsu yang bisa dimajukan dan repository palsu yang menyimpan data di memori. Supaya bisa diganti, repository harus berupa interface atau kelas abstrak.` },
      { judul: 'Tulis uji yang menyebut perilaku',
        isi: `Beri nama uji sebagai kalimat, misalnya "lama jeda tidak ikut memakan waktu sesi". Pola isinya: siapkan, lakukan, periksa.` },
      { judul: 'Kendalikan coroutine di Android',
        isi: `Pakai \`runTest\` dan \`StandardTestDispatcher\`, lalu pasang dispatcher itu sebagai \`Dispatchers.Main\` dengan \`setMain\` sebelum uji dan \`resetMain\` sesudahnya.` },
      { judul: 'Jalankan',
        isi: `Android: \`./gradlew testDebugUnitTest\` untuk uji JVM, dan \`connectedAndroidTest\` untuk uji instrumented di perangkat. Flutter: \`flutter test\`.` }
    ],
    cek: [
      'Tidak ada uji yang memanggil sleep atau menunggu waktu sungguhan',
      'Uji tidak bergantung pada tanggal saat dijalankan',
      'Uji controller tidak butuh internet',
      'Setiap uji menyebut perilaku yang diperiksa dalam namanya',
      'Bug yang pernah ditemukan punya uji yang mencegahnya muncul lagi'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — jam yang bisa dicabut',

  konsep: `
**Kenapa kode perlu "bisa diuji"**

Uji unit yang baik itu cepat, terisolasi, dan deterministik. Tiga hal yang paling sering merusaknya di aplikasi mobile:

| Ketergantungan | Masalahnya | Penggantinya di uji |
|---|---|---|
| jam sistem | uji harus menunggu sungguhan | jam palsu yang bisa dimajukan |
| tanggal hari ini | hasil uji berubah menurut hari dijalankan | tanggal yang dibekukan |
| basis data atau jaringan | lambat, butuh internet, data berubah | repository palsu di memori |

**Test double**

Objek pengganti untuk uji disebut test double. Yang dipakai di sini adalah **fake**: implementasi sederhana yang benar-benar bekerja, misalnya repository yang menyimpan data di daftar biasa dan menghitung berapa kali ia dipanggil.

**Uji JVM dan uji instrumented di Android**

| Folder | Berjalan di | Cocok untuk |
|---|---|---|
| \`src/test\` | JVM di komputer, tanpa emulator | ViewModel, validator, logika murni |
| \`src/androidTest\` | perangkat atau emulator | Room, migrasi basis data, UI |

**Coroutine di uji Android**

\`runTest\` menjalankan coroutine dengan waktu virtual, sehingga \`delay\` tidak benar-benar menunggu. ViewModel yang memakai \`viewModelScope\` berjalan di \`Dispatchers.Main\`, yang tidak tersedia di JVM biasa, sehingga perlu diganti dengan \`StandardTestDispatcher\` lewat \`Dispatchers.setMain\`.

**Uji yang menangkap bug, bukan sekadar lulus**

Uji yang bagus adalah uji yang **gagal pada implementasi yang salah**. Cara memeriksanya: jalankan uji yang sama pada versi yang sengaja dibuat salah, seperti bagian 1 contoh kode.
`,

  logicSyntax: [
    {
      bahasa: 'kotlin',
      kode: String.raw`class PomodoroViewModelTest {
    private val dispatcher = StandardTestDispatcher()
    private var jamPalsu = 0L                       // jam yang bisa dimajukan

    @Before fun siapkan() { Dispatchers.setMain(dispatcher) }
    @After fun bersihkan() { Dispatchers.resetMain() }

    @Test
    fun sisaWaktuDihitungDariJamBukanTick() = runTest(dispatcher) {
        val vm = PomodoroViewModel(
            taskRepository = tugasPalsu,        // interface: versi palsu
            pomodoroRepository = sesiPalsu,
            nowMillis = { jamPalsu },           // jam disuntikkan dari luar
        )
        vm.pilihTugas(1L)
        runCurrent()
        vm.mulai()
        assertEquals(25 * 60, vm.uiState.value.remainingSeconds)

        jamPalsu += 10 * 60_000L        // 10 menit lewat, tanpa satu tick pun
        vm.perbaruiDariJam()
        assertEquals(15 * 60, vm.uiState.value.remainingSeconds)
        vm.jeda()                       // hentikan ticker agar uji tidak menggantung
    }
}`,
      penjelasan: `
Bagian 1 keluaran menjalankan **empat uji yang sama** pada dua implementasi timer. \`TimerTick\` mengurangi satu detik setiap tick, sedangkan \`TimerJam\` menghitung sisa waktu dari jam. Karena jam palsu dimajukan tanpa menjalankan tick, \`TimerTick\` hanya lulus **1 dari 4** uji: uji awal yang memang tidak menyentuh waktu. \`TimerJam\` lulus **4 dari 4**. Keempat uji itu menyimulasikan **70 menit** waktu, tanpa menunggu sedetik pun.

Bagian 2 menguji controller form dengan repository palsu. Uji pertama memeriksa bahwa isian yang tidak valid **tidak** sampai ke repository (dipanggil 0 kali). Uji ketiga meminta repository palsu melempar galat \`23505\`, sehingga terjemahan pesannya bisa diuji tanpa basis data yang benar-benar menolak data dobel.

Bagian 3 memperlihatkan uji yang tidak menentu. Uji "tanggal 20 Des 2026 bukan masa depan" yang memakai tanggal hari ini **gagal** bila dijalankan tanggal 19, dan lulus bila dijalankan tanggal 21. Dengan tanggal yang dibekukan, hasilnya selalu sama.

Bagian 4 merangkum uji di dua proyek, dihitung dari berkas ujinya: WaktuKu punya **23** uji unit JVM dan **2** uji instrumented (di luar 2 uji contoh bawaan Android Studio), CPMK04 punya **23** uji unit Dart dan belum punya uji widget.
`
    }
  ],

  kode: {
    dart: String.raw`// ============================================
// Flutter: controller dengan repository palsu dan tanggal beku
// ============================================
class TransaksiRepositoryPalsu implements TransaksiRepository {
  final data = <Transaksi>[];
  int dipanggil = 0;
  String? galat;                         // isi '23505' untuk meniru data dobel

  @override
  Future<Transaksi> tambah(Transaksi t) async {
    dipanggil++;
    if (galat != null) {
      throw PostgrestException(message: 'palsu', code: galat);
    }
    data.add(t);
    return t;
  }
  // ... metode lain disederhanakan
}

void main() {
  final hariIni = DateTime(2026, 12, 12);       // tanggal dibekukan

  test('validasi gagal tidak memanggil repository', () async {
    final repo = TransaksiRepositoryPalsu();
    final c = Get.put(TransaksiFormController(repo, hariIni: () => hariIni));
    c.judulC.text = 'ab';                        // terlalu pendek
    c.nominalC.text = '0';
    c.tanggal.value = DateTime(2026, 12, 13);    // besok

    expect(await c.simpan(), isNull);            // tidak ada yang tersimpan
    expect(repo.dipanggil, 0);
    expect(c.errorTanggal.value, 'Tanggal tidak boleh di masa depan');
  });

  test('tanggal tidak boleh di masa depan', () {
    expect(Validator.tanggal(DateTime(2026, 12, 13), hariIni),
        'Tanggal tidak boleh di masa depan');
    expect(Validator.tanggal(DateTime(2026, 12, 12, 23, 59), hariIni), isNull);
  });
}`,
    python: String.raw`# Pengujian aplikasi mobile -- pelari uji mini dengan jam palsu dan
# repository palsu. Meniru pola uji WaktuKu dan CPMK04; data REKAAN.
from datetime import date


class JamPalsu:                          # pengganti System.currentTimeMillis
    def __init__(self):
        self.ms = 0

    def maju(self, menit):
        self.ms += menit * 60_000

    def __call__(self):
        return self.ms


# ---------- dua implementasi timer yang akan diuji ----------
class TimerTick:                         # salah: menghitung tick
    def __init__(self, jam):
        self.sisa = 0

    def mulai(self, menit):
        self.sisa = menit * 60

    def tick(self):                      # hanya jalan bila delay sempat jalan
        self.sisa -= 1

    def jeda(self):
        pass

    def lanjut(self):
        pass

    def sisa_detik(self):
        return self.sisa


class TimerJam:                          # benar: membaca jam
    def __init__(self, jam):
        self.jam, self.berakhir, self.disimpan = jam, 0, None

    def mulai(self, menit):
        self.berakhir = self.jam() + menit * 60_000

    def tick(self):
        pass                             # hanya menggambar ulang

    def jeda(self):
        self.disimpan = self.sisa_detik()

    def lanjut(self):
        self.berakhir = self.jam() + self.disimpan * 1000
        self.disimpan = None

    def sisa_detik(self):
        if self.disimpan is not None:
            return self.disimpan
        return max(0, (self.berakhir - self.jam()) // 1000)


# ---------- uji (mengikuti gaya PomodoroViewModelTest) ----------
def uji_mulai(Timer):
    jam = JamPalsu()
    t = Timer(jam)
    t.mulai(25)
    return t.sisa_detik() == 1500


def uji_jam_maju_tanpa_tick(Timer):
    jam = JamPalsu()
    t = Timer(jam)
    t.mulai(25)
    jam.maju(10)                         # 10 menit lewat, tak satu tick pun
    return t.sisa_detik() == 900


def uji_jeda_tidak_memakan_waktu(Timer):
    jam = JamPalsu()
    t = Timer(jam)
    t.mulai(25)
    jam.maju(5)
    t.jeda()
    jam.maju(30)                         # dijeda setengah jam
    t.lanjut()
    return t.sisa_detik() == 20 * 60


def uji_selesai_tepat_waktu(Timer):
    jam = JamPalsu()
    t = Timer(jam)
    t.mulai(25)
    jam.maju(25)
    return t.sisa_detik() == 0


UJI_TIMER = [("sisa 25:00 setelah mulai", uji_mulai, 0),
             ("jam maju 10 menit tanpa tick", uji_jam_maju_tanpa_tick, 10),
             ("jeda 30 menit tidak memakan sesi", uji_jeda_tidak_memakan_waktu,
              35),
             ("selesai tepat di menit 25", uji_selesai_tepat_waktu, 25)]

print("--- 1. uji yang sama untuk dua implementasi timer ---")
print("  " + "uji".ljust(34) + "TimerTick".ljust(11) + "TimerJam")
lulus = {"TimerTick": 0, "TimerJam": 0}
for nama, uji, _ in UJI_TIMER:
    sel = ""
    for Timer in (TimerTick, TimerJam):
        ok = uji(Timer)
        lulus[Timer.__name__] += ok
        sel += ("LULUS" if ok else "GAGAL").ljust(11)
    print(("  " + nama.ljust(34) + sel).rstrip())
print("  lulus: TimerTick " + str(lulus["TimerTick"]) + "/4, TimerJam "
      + str(lulus["TimerJam"]) + "/4")
total = sum(m for _, _, m in UJI_TIMER)
print("  waktu yang disimulasikan: " + str(total) + " menit; waktu tunggu"
      " nyata: 0")


# ---------- 2. repository palsu ----------
class RepoPalsu:                         # pengganti Supabase
    def __init__(self, galat=None):
        self.dipanggil, self.galat = 0, galat

    def simpan(self, data):
        self.dipanggil += 1
        if self.galat:
            raise ValueError(self.galat)


def simpan_form(repo, judul, nominal):   # controller form yang diuji
    if len(judul.strip()) < 3 or nominal <= 0:
        return "galat validasi"
    try:
        repo.simpan({"judul": judul, "nominal": nominal})
    except ValueError as e:
        return {"23505": "Data sudah ada"}.get(str(e), "Gagal")
    return "tersimpan"


print("")
print("--- 2. controller form dengan repository palsu ---")
print("  " + "uji".ljust(26) + "hasil".ljust(7) + "repo".ljust(9)
      + "pesan")
for nama, repo, judul, nominal, harap, panggil in [
        ("validasi gagal", RepoPalsu(), "Ma", 0, "galat validasi", 0),
        ("isian valid", RepoPalsu(), "Makan", 25000, "tersimpan", 1),
        ("basis data menolak dobel", RepoPalsu("23505"), "Makan", 25000,
         "Data sudah ada", 1)]:
    hasil = simpan_form(repo, judul, nominal)
    ok = hasil == harap and repo.dipanggil == panggil
    print("  " + nama.ljust(26) + ("LULUS" if ok else "GAGAL").ljust(7)
          + ("repo " + str(repo.dipanggil) + "x").ljust(9) + repr(hasil))


# ---------- 3. tanggal: jam sungguhan vs dibekukan ----------
def tanggal_valid(tgl, hari_ini):
    return tgl <= hari_ini


INPUT = date(2026, 12, 20)
print("")
print("--- 3. uji 'tanggal 20 Des 2026 bukan masa depan' ---")
print("  " + "dijalankan pada".ljust(18) + "pakai hari ini".ljust(17)
      + "hari ini dibekukan 2026-12-20")
for dijalankan in (date(2026, 12, 19), date(2026, 12, 21),
                   date(2027, 3, 1)):
    sungguhan = tanggal_valid(INPUT, dijalankan)
    beku = tanggal_valid(INPUT, date(2026, 12, 20))
    print("  " + str(dijalankan).ljust(18)
          + ("LULUS" if sungguhan else "GAGAL").ljust(17)
          + ("LULUS" if beku else "GAGAL"))

# ---------- 4. komposisi uji di dua proyek (dihitung dari berkasnya) ----
PROYEK = {
    "WaktuKu": {"unit (JVM)": 12 + 6 + 5, "instrumented": 2,
                "contoh bawaan": 2},
    "CPMK04": {"unit (Dart)": 8 + 7 + 8, "widget": 0},
}
print("")
print("--- 4. komposisi uji di dua proyek ---")
for nama, isi in PROYEK.items():
    print("  " + nama.ljust(9) + ", ".join(k + " " + str(v)
                                          for k, v in isi.items()))`
  },

  output: `--- 1. uji yang sama untuk dua implementasi timer ---
  uji                               TimerTick  TimerJam
  sisa 25:00 setelah mulai          LULUS      LULUS
  jam maju 10 menit tanpa tick      GAGAL      LULUS
  jeda 30 menit tidak memakan sesi  GAGAL      LULUS
  selesai tepat di menit 25         GAGAL      LULUS
  lulus: TimerTick 1/4, TimerJam 4/4
  waktu yang disimulasikan: 70 menit; waktu tunggu nyata: 0

--- 2. controller form dengan repository palsu ---
  uji                       hasil  repo     pesan
  validasi gagal            LULUS  repo 0x  'galat validasi'
  isian valid               LULUS  repo 1x  'tersimpan'
  basis data menolak dobel  LULUS  repo 1x  'Data sudah ada'

--- 3. uji 'tanggal 20 Des 2026 bukan masa depan' ---
  dijalankan pada   pakai hari ini   hari ini dibekukan 2026-12-20
  2026-12-19        GAGAL            LULUS
  2026-12-21        LULUS            LULUS
  2027-03-01        LULUS            LULUS

--- 4. komposisi uji di dua proyek ---
  WaktuKu  unit (JVM) 23, instrumented 2, contoh bawaan 2
  CPMK04   unit (Dart) 23, widget 0`,

  proyek: [
    {
      nama: 'WaktuKu: timer yang bisa diuji tanpa menunggu',
      isi: `Komentar di \`PomodoroViewModelTest\` menjelaskan dua keputusan desain yang membuat ujinya cepat: \`PomodoroViewModel\` menerima sumber waktu \`nowMillis\` dari luar, dan \`TaskRepository\` serta \`PomodoroRepository\` berupa interface sehingga bisa diganti versi palsu. Hasilnya 12 uji timer, termasuk "timer tetap akurat setelah aplikasi lama ditinggalkan" dan "lama jeda tidak ikut memakan waktu sesi", yang berjalan dalam hitungan milidetik.

Ada juga pelajaran yang tertulis di sana: ticker di ViewModel adalah perulangan tak berujung, sehingga \`runTest\` tidak pernah "idle" dan uji menggantung. Karena itu setiap uji timer diakhiri \`vm.jeda()\` di blok \`finally\`.`
    },
    {
      nama: 'WaktuKu: uji yang harus di perangkat',
      isi: `\`MigrationTest\` ada di \`androidTest\` karena menguji migrasi Room dari versi 1 ke 2: data tugas lama harus tetap utuh, dan tabel sesi Pomodoro harus terbentuk dan bisa diisi. Migrasi basis data tidak bisa dibuktikan di JVM biasa, jadi ia memang tempatnya di perangkat.`
    },
    {
      nama: 'CPMK04: uji controller dan validator',
      isi: `\`TransaksiController\` dan \`TransaksiFormController\` menerima repository dan fungsi \`hariIni\`. \`test/palsu.dart\` berisi \`TransaksiRepositoryPalsu\`, dan semua uji memakai tanggal beku 12 Desember 2026. Uji validator memeriksa bahwa tanggal 13 Desember ditolak, sedangkan 12 Desember pukul 23.59 masih diterima. Uji controller mencakup paginasi "muat lebih banyak", hapus, validasi yang gagal tanpa memanggil repository, dan terjemahan galat 23505 di mode ubah.

Langkah lanjutannya: belum ada uji widget. Satu uji \`testWidgets\` untuk form transaksi akan memastikan pesan galat benar-benar tampil di layar, bukan hanya benar di controller.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memanggil DateTime.now() atau System.currentTimeMillis() langsung di dalam logika.',
      kenapa: 'Uji harus menunggu waktu sungguhan, atau hasilnya berubah menurut hari dijalankan, seperti bagian 3 contoh kode.',
      benar: 'Terima sumber waktu lewat konstruktor, dengan nilai bawaan jam sistem.'
    },
    {
      salah: 'Membuat objek repository atau klien Supabase di dalam ViewModel atau controller.',
      kenapa: 'Uji jadi butuh internet dan data sungguhan, sehingga lambat dan mudah gagal karena hal yang tidak berhubungan.',
      benar: 'Terima repository berupa interface, lalu berikan versi palsu di uji.'
    },
    {
      salah: 'Menulis uji yang hanya memastikan kode "tidak crash".',
      kenapa: 'Uji seperti itu lulus juga pada implementasi yang salah.',
      benar: 'Periksa nilai yang spesifik, dan pastikan ujinya gagal pada versi yang sengaja dibuat salah.'
    },
    {
      salah: 'Lupa mengganti Dispatchers.Main di uji ViewModel Android.',
      kenapa: 'viewModelScope memakai Dispatchers.Main, yang tidak tersedia di JVM biasa, sehingga uji gagal sebelum sempat memeriksa apa pun.',
      benar: 'Pasang StandardTestDispatcher dengan Dispatchers.setMain di @Before, dan resetMain di @After.'
    },
    {
      salah: 'Membiarkan perulangan tak berujung tetap hidup di akhir runTest.',
      kenapa: 'Di akhir uji, runTest menjalankan penjadwal sampai tidak ada tugas tersisa. Ticker yang terus menjadwalkan delay berikutnya membuat penjadwal tidak pernah kosong, sehingga uji menggantung.',
      benar: 'Hentikan ticker atau batalkan job-nya di akhir uji, misalnya di blok finally.'
    },
    {
      salah: 'Menaruh semua uji di androidTest.',
      kenapa: 'Uji instrumented butuh emulator dan jauh lebih lambat.',
      benar: 'Logika murni di src/test; androidTest hanya untuk yang memang butuh perangkat, seperti Room dan UI.'
    }
  ],

  analogi: `Bayangkan **latihan pemadam kebakaran**.

Petugas tidak menunggu gedung benar-benar terbakar untuk berlatih. Mereka memakai asap buatan, boneka korban, dan alarm yang dibunyikan sesuai jadwal latihan. Semua kondisi bisa diulang kapan saja dengan hasil yang sama (**jam palsu, tanggal beku, repository palsu**).

Latihan yang bagus juga harus bisa **gagal**: kalau regu yang lambat tetap dinyatakan lulus, latihannya tidak ada artinya. Itulah sebabnya uji dijalankan pada implementasi yang sengaja dibuat salah. Sesekali mereka tetap berlatih di gedung sungguhan, karena ada hal yang tidak bisa ditiru simulasi (**uji instrumented**).`,

  latihan: [
    'Tambahkan uji kelima di bagian 1 yang hanya lulus pada TimerJam. Apa yang diperiksanya?',
    'Ubah TimerJam supaya lanjut() lupa menghitung ulang waktu berakhir. Uji mana yang gagal?',
    'Tambahkan uji di bagian 2 untuk galat selain 23505. Pesan apa yang seharusnya muncul?',
    'Jalankan bagian 3 dengan tanggal dijalankan 2026-12-20. Apa hasil kedua kolomnya?',
    'Cari satu tempat di proyekmu yang memanggil DateTime.now() langsung, lalu ubah supaya bisa diuji.',
    'Tulis satu uji testWidgets untuk form CPMK04 yang memeriksa pesan "Judul minimal 3 karakter" tampil.',
    'Kenapa uji migrasi Room harus di androidTest, bukan di test?',
    'Jalankan ./gradlew testDebugUnitTest di WaktuKu dan catat waktu yang dibutuhkan.'
  ]
});

TOPICS.push({
  id: 'mobile-perangkat-izin',
  judul: 'Izin, Sensor, Lokasi, Kamera & Notifikasi',
  kategori: 'mobile',
  tag: [
    'permission',
    'runtime permission',
    'sensor',
    'akselerometer',
    'GPS',
    'kamera',
    'notifikasi',
    'FCM',
    'Intent'
  ],
  ringkas: 'Memakai kemampuan ponsel yang tidak dimiliki web biasa, dengan izin yang diminta secara sopan.',
  fungsi: `**Memakai hal-hal yang membuat ponsel berbeda dari laptop.**

Ponsel tahu di mana ia berada, sedang digoyang atau tidak, dan selalu ada di saku. Semuanya data pribadi. Karena itu setiap kemampuan dijaga izin, dan pengguna berhak menolak.

Terpakai di:

- **Absensi dan pengiriman** — lokasi
- **Olahraga** — menghitung langkah dari sensor
- **Belanja dan bank** — memindai QR, notifikasi transaksi
- **Hampir semua aplikasi** — membuka peta, berbagi teks, mengambil foto`,
  feynman: {
    inti: `Bertamu ke rumah orang.

Kamu tidak masuk lalu langsung membuka semua lemari. Kamu minta izin **saat butuh**: "Boleh pinjam kamar mandi?" Kalau ditolak, kamu tetap sopan dan tetap bisa mengobrol. Kalau sudah dua kali ditolak, tuan rumah **berhenti menjawab**, dan pertanyaan berikutnya percuma.

**Intent** itu menitipkan pekerjaan: "Tolong fotokan ini." Kamu tidak perlu punya kamera sendiri. Aplikasi kamera yang mengerjakan, dan hasilnya diberikan kepadamu. Sering kali kamu bahkan tidak perlu izin.`,
    istilah: [
      {
        awam: '"boleh pinjam kamar mandi?"',
        teknis: 'runtime permission'
      },
      {
        awam: 'menjelaskan alasannya dulu',
        teknis: 'rationale'
      },
      {
        awam: 'tuan rumah berhenti menjawab',
        teknis: 'ditolak permanen'
      },
      {
        awam: 'menitipkan pekerjaan ke aplikasi lain',
        teknis: 'Intent'
      },
      {
        awam: 'mengetuk pintu dari jauh',
        teknis: 'push notification'
      }
    ],
    uji: [
      'Kapan waktu terbaik meminta izin lokasi?',
      'Kenapa mengambil foto lewat aplikasi kamera sering tidak butuh izin kamera?',
      'Apa beda notifikasi lokal dan notifikasi dorong?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa merancang alur izin yang tetap berfungsi saat ditolak, dan mengolah data sensor yang berderau.',
    alat: [
      'Android Studio atau Flutter',
      'Ponsel sungguhan, karena sensor di emulator hanya tiruan',
      'Python 3 untuk mencoba logikanya'
    ],
    langkah: [
      {
        judul: 'Daftar kemampuan yang benar-benar perlu',
        isi: 'Untuk setiap izin, tulis satu kalimat manfaat bagi **pengguna**. Kalau tidak bisa, hapus izinnya.'
      },
      {
        judul: 'Tentukan jalan saat ditolak',
        isi: 'Lokasi ditolak? Sediakan pilihan kota secara manual.'
      },
      {
        judul: 'Tulis izinnya di manifest',
        isi: 'Di Android ada di `AndroidManifest.xml`. Di iOS alasannya ditulis di `Info.plist`.'
      },
      {
        judul: 'Minta tepat saat dipakai',
        isi: 'Bukan di layar pembuka. Minta setelah pengguna menekan "Cari toko terdekat".'
      },
      {
        judul: 'Haluskan data sensornya',
        isi: 'Jalankan contoh kode dan bandingkan jumlah langkah sebelum dan sesudah penyaringan.'
      },
      {
        judul: 'Matikan saat tidak dipakai',
        isi: 'Lepaskan sensor dan lokasi ketika layar ditinggalkan. Baterai pengguna akan berterima kasih.'
      }
    ],
    cek: [
      'Aplikasi tetap berguna tanpa satu pun izin',
      'Tidak ada izin yang diminta di layar pembuka',
      'Sensor berhenti saat aplikasi di latar belakang'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Jenis izin di Android**

| Jenis | Contoh | Ditanyakan? |
|---|---|---|
| Normal | internet, getar | tidak, cukup di manifest |
| Berbahaya | lokasi, kamera, mikrofon, kontak | ya, saat aplikasi berjalan |
| Khusus | tampil di atas aplikasi lain | lewat pengaturan sistem |

Yang perlu diketahui:

- Pengguna bisa memberi **lokasi kira-kira** saja, atau izin **sekali ini**.
- Sejak Android 13, **notifikasi** juga harus diminta.
- Lokasi di latar belakang diminta terpisah dan ditinjau ketat di Play Store.
- Kalau ditolak berulang, dialognya tidak muncul lagi. Arahkan ke pengaturan, jangan meminta terus.

**Lokasi**

| Sumber | Ketelitian kasar | Baterai |
|---|---|---|
| GPS | beberapa meter, di luar ruangan | boros |
| Wi-Fi | puluhan meter | sedang |
| Menara seluler | ratusan meter atau lebih | hemat |

Pakai penyedia gabungan (*fused*), dan minta ketelitian secukupnya.

**Sensor**: akselerometer mengukur percepatan termasuk gravitasi, jadi ponsel yang diam terbaca sekitar 9,8. Giroskop mengukur putaran. Datanya selalu berderau, jadi harus disaring.

**Intent**

- **Eksplisit**: membuka layar tertentu di aplikasimu
- **Implisit**: "siapa pun yang bisa membuka peta, tolong"

Untuk memilih foto, pakai **Photo Picker**. Pengguna memilih satu foto, dan aplikasimu tidak pernah melihat sisanya. Tidak perlu izin.

**Notifikasi**

- **Lokal**: dibuat aplikasinya sendiri, misalnya pengingat
- **Dorong**: peladen mengirim ke FCM (Android) atau APNs (Apple), lalu diteruskan ke ponsel. Token perangkat bisa berubah, jadi simpan yang terbaru.
- Isi notifikasi bisa terlihat di layar terkunci. Jangan menaruh saldo atau kode rahasia di sana.`,
  logicSyntax: [
    {
      bahasa: 'kotlin',
      kode: `val minta = rememberLauncherForActivityResult(RequestPermission()) { diberi ->
    if (diberi) viewModel.cariTerdekat() else viewModel.pakaiKotaManual()
}

Button(onClick = { minta.launch(Manifest.permission.ACCESS_COARSE_LOCATION) }) {
    Text("Cari toko terdekat")
}`,
      penjelasan: `Tiga keputusan yang baik di potongan pendek ini:

- Izin diminta **di dalam \`onClick\`**. Pengguna baru saja meminta sesuatu, jadi ia tahu alasannya.
- Yang diminta \`COARSE\`, bukan \`FINE\`. Mencari toko terdekat tidak butuh ketelitian tiga meter.
- Cabang \`else\` punya **jalan lain**, bukan pesan "izin wajib diberikan".

Potongan ini memakai API Compose resmi, tetapi tidak dijalankan di sini karena butuh Android SDK.`
    },
    {
      bahasa: 'dart',
      kode: `@override
void initState() {
  super.initState();
  _langganan = accelerometerEventStream().listen(_olah);
}

@override
void dispose() {
  _langganan.cancel();
  super.dispose();
}`,
      penjelasan: `Bagian terpenting adalah \`dispose\`. Tanpa \`cancel()\`, sensor terus menyala setelah layarnya ditutup. Baterai habis, dan \`setState\` dipanggil pada layar yang sudah tidak ada.

Aturan umumnya: setiap \`listen\` punya pasangan \`cancel\`, dan keduanya ditulis bersamaan.

Potongan ini memakai paket \`sensors_plus\` dan ditampilkan sebagai contoh, tidak dijalankan di sini.`
    }
  ],
  kode: {
    python: String.raw`import math
import random

# ---------- 1. Alur izin sebagai mesin keadaan ----------
class Izin:
    def __init__(self):
        self.status, self.ditolak = "belum", 0

    def minta(self, jawaban):
        if self.status == "diberi":
            return "langsung dipakai"
        if self.ditolak >= 2:
            return "dialog tidak muncul lagi -> tawarkan pengaturan, pakai kota manual"
        if jawaban:
            self.status = "diberi"
            return "diberi -> pakai lokasi"
        self.ditolak += 1
        return "ditolak -> pakai kota manual" + (", jelaskan alasannya lain kali" if self.ditolak == 1 else "")

print("== Izin lokasi ==")
i = Izin()
for ke, jawaban in enumerate([False, False, True], 1):
    print("permintaan", ke, ":", i.minta(jawaban))

# ---------- 2. Menghitung langkah dari akselerometer ----------
random.seed(3)
HZ, LANGKAH = 50, 20                                  # 10 detik, 2 langkah per detik
data = [9.8 + 2.5 * math.sin(2 * math.pi * 2 * t / HZ) + random.gauss(0, 1.2) for t in range(HZ * 10)]

def saring(x, alfa=0.2):
    hasil = [x[0]]
    for v in x[1:]:
        hasil.append(alfa * v + (1 - alfa) * hasil[-1])
    return hasil

def hitung(x, batas=10.5, jeda=0):
    n, atas, terakhir = 0, False, -10**9
    for t, v in enumerate(x):
        if v > batas and not atas and t - terakhir >= jeda:
            n, terakhir = n + 1, t
        atas = v > batas
    return n

print("\n== Penghitung langkah (sebenarnya %d) ==" % LANGKAH)
print("data mentah            :", hitung(data))
print("disaring               :", hitung(saring(data)))
print("disaring + jeda 0,3 dtk:", hitung(saring(data), jeda=int(0.3 * HZ)))

# ---------- 3. Jarak dari dua koordinat ----------
def haversine(a, b):
    (la, lo), (lb, lp) = [tuple(map(math.radians, p)) for p in (a, b)]
    h = math.sin((lb - la) / 2) ** 2 + math.cos(la) * math.cos(lb) * math.sin((lp - lo) / 2) ** 2
    return 6371000 * 2 * math.asin(math.sqrt(h))

print("\n== Absen dalam radius 100 m ==")
kantor = (0.0, 100.0)                                 # titik karangan di khatulistiwa
for nama, titik, teliti in (("Rina", (0.0004, 100.0003), 10), ("Budi", (0.0008, 100.0), 60), ("Sari", (0.005, 100.0), 10)):
    j = haversine(kantor, titik)
    hasil = "diterima" if j + teliti <= 100 else "ditolak" if j - teliti > 100 else "ragu, minta coba lagi"
    print("%-5s jarak %4.0f m, ketelitian %2d m -> %s" % (nama, j, teliti, hasil))`
  },
  output: `== Izin lokasi ==
permintaan 1 : ditolak -> pakai kota manual, jelaskan alasannya lain kali
permintaan 2 : ditolak -> pakai kota manual
permintaan 3 : dialog tidak muncul lagi -> tawarkan pengaturan, pakai kota manual

== Penghitung langkah (sebenarnya 20) ==
data mentah            : 50
disaring               : 22
disaring + jeda 0,3 dtk: 20

== Absen dalam radius 100 m ==
Rina  jarak   56 m, ketelitian 10 m -> diterima
Budi  jarak   89 m, ketelitian 60 m -> ragu, minta coba lagi
Sari  jarak  556 m, ketelitian 10 m -> ditolak`,
  proyek: [
    {
      nama: 'Timer yang tidak bergantung pada notifikasi (WaktuKu, proyek Compose kelompok)',
      isi: 'WaktuKu adalah aplikasi tugas dan Pomodoro. Notifikasi adalah pasangan alaminya: sesi selesai, ponsel bergetar. Dari halaman ini, urutannya sebaiknya begini: izin diminta saat pengguna **pertama kali memulai timer**, bukan saat aplikasi dibuka. Kalau ditolak, timer tetap berjalan dan hasilnya tetap terlihat di layar. Notifikasi menambah kenyamanan, bukan syarat.'
    },
    {
      nama: 'Satu foto tanpa izin galeri (praktikum Flutter)',
      isi: 'Aplikasi daftar produk dari praktikumku belum punya foto. Kalau ditambahkan, godaan pertamanya adalah meminta akses ke seluruh galeri. Dengan pemilih foto bawaan sistem, pengguna memilih satu gambar dan aplikasinya hanya menerima gambar itu. Lebih sedikit kode, dan tidak ada dialog izin yang bisa ditolak.'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Meminta semua izin di layar pembuka.',
      kenapa: 'Pengguna belum tahu gunanya, jadi menolak. Setelah dua kali, dialognya tidak muncul lagi.',
      benar: 'Minta satu per satu, tepat saat fiturnya dipakai.'
    },
    {
      salah: 'Menganggap izin yang sudah diberikan berlaku selamanya.',
      kenapa: 'Pengguna bisa mencabutnya di pengaturan, dan Android bisa mencabutnya dari aplikasi yang lama tidak dibuka.',
      benar: 'Periksa izin setiap kali sebelum memakai fiturnya.'
    },
    {
      salah: 'Percaya penuh pada lokasi yang dikirim ponsel.',
      kenapa: 'Lokasi bisa dipalsukan dengan aplikasi mock location.',
      benar: 'Periksa di peladen, tandai lompatan yang mustahil, dan padukan dengan bukti lain.'
    },
    {
      salah: 'Mengabaikan nilai ketelitian lokasi.',
      kenapa: 'Di dalam gedung, titiknya bisa meleset puluhan meter, dan orang yang jujur ditolak.',
      benar: 'Ikutkan ketelitiannya dalam keputusan, dan sediakan keadaan "ragu".'
    }
  ],
  analogi: `Bayangkan meminjam barang ke tetangga.

Orang yang baru pindah lalu langsung meminta kunci rumah, kunci motor, dan nomor PIN akan ditolak, dan tetangganya mulai menghindar. Orang yang datang saat atapnya bocor lalu meminjam tangga akan dibantu.

**Intent** adalah meminta tetangga yang ahli untuk mengerjakannya. **Notifikasi dorong** adalah tukang pos. Kalau ia mengetuk pintu dua puluh kali sehari untuk urusan sepele, belnya akan dicabut.`,
  latihan: [
    'Tulis alasan permintaan izin untuk aplikasi parkir: lokasi, kamera, notifikasi. Masing-masing satu kalimat.',
    'Ubah nilai alfa di contoh kode menjadi 0,05 dan 0,8. Jelaskan yang terjadi.',
    'Rancang fitur absen yang sulit dipalsukan tanpa melacak pegawai sepanjang hari.',
    'Apa yang harus dilakukan aplikasi kalau izin dicabut saat sedang berjalan?',
    'Buat daftar lima notifikasi yang kamu terima hari ini. Mana yang layak dikirim?'
  ]
});
