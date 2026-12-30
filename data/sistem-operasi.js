/* ============================================================
   sistem-operasi.js — materi Sistem Operasi (Semester 2)

   CATATAN SUMBER — penting dibaca.

   Mata kuliah ini di kelasmu sangat berorientasi PRAKTIKUM, bukan
   teori. Bukti dari berkasnya:
     - UTS  : instalasi Ubuntu di VirtualBox, konfigurasi jaringan
              bridge, instalasi MongoDB, program C sebagai client
              remote, lalu Challenge 4 "modifikasi program supaya
              menghasilkan deadlock"
     - UAS  : dua VM Ubuntu primary & secondary, Java + Maven,
              remote lewat SSH, replikasi
     - Deadlock/ : Deadlock.docx berisi program C pthread yang
              benar-benar mengunci dua mutex bersilangan

   Jadi satu-satunya topik yang bahannya BENAR-BENAR ADA di berkas
   adalah sinkronisasi dan deadlock — dan bahannya kuat, berupa
   kode pthread sungguhan.

   Topik penjadwalan CPU dan manajemen memori TIDAK ada di berkas,
   dan disusun dari silabus Sistem Operasi baku. Keduanya ditandai
   di awal topiknya masing-masing.

   Contoh kode memakai C dengan pthread, mengikuti bahasa yang
   dipakai di praktikum.

   Topik di sini memakai `judulLogicSyntax` menjadi "Bedah Konsep".

   Ditambahkan 27 Des 2026 untuk menutup celah silabus, dari buku ajar
   dan standar yang umum dipakai; kodenya dijalankan sungguhan:
     - so-linux-hak-akses
     - so-berkas-disk
   ============================================================ */

TOPICS.push({
  id: 'so-kernel-syscall',
  judul: 'Kernel, System Call & Struktur Sistem Operasi',
  kategori: 'sistem-operasi',
  tag: [
    'kernel',
    'system call',
    'mode kernel',
    'mode pengguna',
    'monolitik',
    'mikrokernel',
    'trap',
    'errno',
    'UNIX',
    'Linux',
    'Windows'
  ],
  ringkas: 'Batas antara program biasa dan inti sistem operasi, dan satu-satunya pintu resmi untuk melewatinya.',
  fungsi: `**Setiap kali programmu membaca berkas, mencetak teks, atau membuka koneksi, ia sebenarnya meminta tolong kepada kernel.**

Program biasa tidak boleh menyentuh disk, layar, atau memori program lain. Kalau boleh, satu program yang salah bisa merusak seluruh komputer.

Terpakai di:

- **Memahami pesan galat** — "Permission denied" dan "No such file" adalah jawaban kernel
- **Membuat program cepat** — setiap permintaan ke kernel punya biaya
- **Keamanan** — serangan paling berbahaya adalah yang berhasil masuk ke mode kernel
- **Semua topik lain di mata kuliah ini** — penjadwalan, memori, dan berkas dikerjakan di dalam kernel`,
  feynman: {
    inti: `Bayangkan bank. Uangnya ada di ruang belakang. Nasabah tidak boleh masuk ke sana.

Kamu mengisi formulir, menyerahkannya di loket, lalu menunggu. Petugas memeriksa: rekeningnya ada? Kamu berhak? Baru ia mengambilkan uangnya.

**Ruang belakang** adalah mode kernel. **Ruang tunggu** adalah mode pengguna. **Loket** adalah system call.

Kenapa tidak langsung masuk saja supaya cepat? Karena satu orang yang ceroboh bisa mengacaukan uang semua orang. Lewat loket memang lebih lama, jadi orang pintar tidak datang seratus kali untuk mengambil seribu rupiah. Ia datang sekali untuk seratus ribu.`,
    istilah: [
      {
        awam: 'ruang belakang bank',
        teknis: 'mode kernel'
      },
      {
        awam: 'ruang tunggu nasabah',
        teknis: 'mode pengguna (user mode)'
      },
      {
        awam: 'loket',
        teknis: 'system call'
      },
      {
        awam: 'memencet bel loket',
        teknis: 'trap'
      },
      {
        awam: 'kode alasan penolakan',
        teknis: 'errno'
      },
      {
        awam: 'semua petugas di satu ruangan',
        teknis: 'kernel monolitik'
      },
      {
        awam: 'petugas di ruangan terpisah',
        teknis: 'mikrokernel'
      }
    ],
    uji: [
      'Apa yang terjadi kalau program biasa mencoba menulis langsung ke memori milik program lain?',
      'Kenapa menulis 100.000 huruf satu per satu lebih lambat daripada sekaligus?',
      'Kenapa driver yang salah bisa menjatuhkan seluruh komputer di kernel monolitik?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menunjuk system call di balik perintah sehari-hari, membaca kode galatnya, dan menjelaskan kenapa penyangga mempercepat program.',
    alat: [
      'Python 3',
      'gcc',
      'Linux dengan strace, kalau ada'
    ],
    langkah: [
      {
        judul: 'Tebak dulu permintaannya',
        isi: 'Untuk perintah `cp a.txt b.txt`, tulis apa saja yang harus diminta ke kernel: buka, baca, buat, tulis, tutup.'
      },
      {
        judul: 'Jalankan contoh kode Python',
        isi: 'Perhatikan jumlah permintaan tulis saat penyangganya diperbesar.'
      },
      {
        judul: 'Pancing galat',
        isi: 'Buka berkas yang tidak ada, lalu buat folder yang sudah ada. Catat nama kode galatnya.'
      },
      {
        judul: 'Lihat system call yang sebenarnya',
        isi: 'Di Linux, jalankan `strace -c ls`. Tabelnya menunjukkan berapa kali tiap system call dipanggil.'
      },
      {
        judul: 'Bandingkan',
        isi: 'Jalankan `strace -c` untuk program yang mencetak per huruf dan yang mencetak sekaligus.'
      }
    ],
    cek: [
      'Kamu bisa menyebut minimal lima system call dan gunanya',
      'Kamu bisa menjelaskan urutan kejadian dari `write()` sampai kembali ke program',
      'Kamu bisa membedakan fungsi pustaka dan system call'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Dua mode prosesor**

| Mode | Boleh apa | Siapa |
|---|---|---|
| Kernel | semua instruksi, semua memori | inti sistem operasi, sebagian besar driver |
| Pengguna | hanya memorinya sendiri | semua aplikasi, termasuk yang dijalankan admin |

Pembatasnya adalah **perangkat keras**, bukan kesepakatan. Kalau program di mode pengguna menjalankan instruksi terlarang, prosesor menolak dan melapor ke kernel. Program itu biasanya dihentikan.

\`root\` atau Administrator bukan mode kernel. Keduanya tetap memakai loket yang sama, hanya izinnya lebih luas.

**Perjalanan satu system call**

1. Program menaruh **nomor** permintaan dan isinya di register. Di Linux x86-64, \`write\` bernomor 1.
2. Instruksi khusus dijalankan. Prosesor pindah ke mode kernel, di alamat yang sudah ditentukan kernel.
3. Kernel **memeriksa** semuanya: izinnya, alamatnya, ukurannya.
4. Pekerjaannya dilakukan. Kalau harus menunggu, prosesnya ditidurkan dan CPU diberikan ke proses lain.
5. Hasilnya ditaruh di register, prosesor kembali ke mode pengguna.

**Kelompok system call**

| Kelompok | UNIX dan Linux | Windows |
|---|---|---|
| Proses | \`fork\`, \`execve\`, \`wait4\`, \`exit\` | \`CreateProcess\`, \`ExitProcess\` |
| Berkas | \`open\`, \`read\`, \`write\`, \`close\` | \`CreateFile\`, \`ReadFile\`, \`WriteFile\` |
| Memori | \`mmap\`, \`brk\` | \`VirtualAlloc\` |
| Komunikasi | \`pipe\`, \`shmget\`, \`socket\` | \`CreatePipe\`, \`CreateFileMapping\` |
| Izin | \`chmod\`, \`chown\` | \`SetFileSecurity\` |

Yang di kolom Windows sebenarnya fungsi pustaka resmi (Windows API). Nomor system call di bawahnya boleh berubah antarversi, jadi program tidak memanggilnya langsung.

**Fungsi pustaka bukan system call.** \`printf\` menyusun teks di memori, lalu sesekali memanggil \`write\`. \`strlen\` tidak memanggil kernel sama sekali.

**Tiga jalan masuk ke kernel**

- **System call**: diminta oleh program.
- **Exception**: program melakukan kesalahan, misalnya membagi dengan nol, atau halaman memorinya belum ada.
- **Interupsi**: perangkat keras memberi tahu sesuatu, misalnya tombol ditekan atau waktu habis.

**Struktur kernel**

| Struktur | Isinya | Kelebihan | Kekurangan | Contoh |
|---|---|---|---|---|
| Monolitik | semua layanan di mode kernel | cepat | satu driver rusak, semuanya bisa jatuh | Linux, UNIX lama |
| Berlapis | tiap lapis hanya memakai lapis di bawahnya | rapi, mudah diperiksa | sulit membagi lapisnya | THE |
| Mikrokernel | hanya IPC, penjadwalan, dan dasar memori | tahan rusak, mudah diganti | lebih banyak perpindahan mode | MINIX 3, QNX, seL4 |
| Hibrida | gagasan mikrokernel, tetapi banyak layanan tetap di kernel | kompromi | tetap besar | Windows NT, XNU (macOS) |

Linux monolitik, tetapi punya **modul**: driver bisa dimasukkan dan dikeluarkan saat berjalan. Modul tetap berjalan di mode kernel, jadi risikonya sama.

**Beberapa sistem operasi sekilas**

| Sistem | Ciri |
|---|---|
| MS-DOS | satu tugas, tanpa pemisahan mode, program boleh menyentuh perangkat langsung |
| UNIX | banyak pengguna, "semua adalah berkas", alat kecil yang disambung |
| AIX | UNIX buatan IBM untuk server |
| Linux | kernel mirip UNIX yang ditulis dari awal, sumbernya terbuka |
| OS/2 | penerus DOS dari IBM dan Microsoft, sudah dihentikan |
| Windows NT | dirancang baru dengan mode terpisah, menjadi dasar Windows sekarang |
| z/OS | mainframe, mengutamakan keandalan dan pekerjaan besar bersamaan |`,
  logicSyntax: [
    {
      bahasa: 'c',
      kode: String.raw`#include <stdio.h>
#include <string.h>
#include <unistd.h>

int main(void) {
    printf("ditulis pertama lewat printf\n");
    const char *s = "ditulis kedua lewat write\n";
    if (write(1, s, strlen(s)) < 0) return 1;
    return 0;
}`,
      penjelasan: `Saat keluarannya disimpan ke berkas atau disambung ke program lain, urutannya **terbalik**. Baris \`write\` muncul lebih dulu.

\`printf\` hanya menaruh teksnya di penyangga milik program. Isinya baru dikirim saat penyangganya penuh atau program selesai. \`write\` langsung menuju kernel.

Di terminal, penyangga biasanya dikosongkan tiap baris, jadi urutannya terlihat normal. Karena itu kesalahan seperti ini baru muncul saat keluarannya dialihkan. Obatnya: jangan mencampur keduanya, atau panggil \`fflush(stdout)\` dulu.`
    },
    {
      bahasa: 'bash',
      kode: `strace -c ls                       # ringkasan: system call apa, berapa kali
strace -e trace=openat,read cat a.txt   # hanya yang berhubungan dengan berkas`,
      penjelasan: `\`strace\` menampilkan setiap system call yang dilakukan sebuah program. Alat ini hanya ada di Linux, jadi perintahnya **tidak dijalankan** untuk catatan ini.

Gunanya besar saat sebuah program gagal tanpa penjelasan. Kamu bisa melihat berkas mana yang ia cari dan apa jawaban kernelnya, misalnya \`ENOENT\` untuk berkas yang tidak ada.`
    }
  ],
  kode: {
    python: String.raw`import errno, io, os, tempfile

class Kernel(io.RawIOBase):
    """Meniru loket: setiap pemanggilan write dihitung satu system call."""
    def __init__(self):
        self.panggilan = self.byte = 0
    def writable(self):
        return True
    def write(self, data):
        self.panggilan += 1
        self.byte += len(data)
        return len(data)

print("Menulis 100.000 huruf, satu per satu")
print("penyangga   system call")
for ukuran in (0, 64, 4096, 8192):
    k = Kernel()
    f = k if ukuran == 0 else io.BufferedWriter(k, ukuran)
    for _ in range(100_000):
        f.write(b"x")
    f.flush()
    assert k.byte == 100_000
    print(f"{ukuran:>9}   {k.panggilan:>11}")

print("\nJawaban kernel saat menolak (sungguhan)")
def coba(nama, f):
    try:
        f(); print(f"  {nama:<36} berhasil")
    except OSError as e:
        print(f"  {nama:<36} {errno.errorcode[e.errno]}")

with tempfile.TemporaryDirectory() as d:
    j = lambda *a: os.path.join(d, *a)
    coba("buat folder", lambda: os.mkdir(j("data")))
    coba("buat folder yang sama lagi", lambda: os.mkdir(j("data")))
    coba("buka berkas yang tidak ada", lambda: os.open(j("hilang.txt"), os.O_RDONLY))
    open(j("data", "isi.txt"), "w").close()
    coba("hapus folder yang masih berisi", lambda: os.rmdir(j("data")))
    fd = os.open(j("data", "isi.txt"), os.O_RDONLY); os.close(fd)
    coba("baca lewat nomor yang sudah ditutup", lambda: os.read(fd, 1))`
  },
  output: `Menulis 100.000 huruf, satu per satu
penyangga   system call
        0        100000
       64          1563
     4096            25
     8192            13

Jawaban kernel saat menolak (sungguhan)
  buat folder                          berhasil
  buat folder yang sama lagi           EEXIST
  buka berkas yang tidak ada           ENOENT
  hapus folder yang masih berisi       ENOTEMPTY
  baca lewat nomor yang sudah ditutup  EBADF`,
  proyek: [
    {
      nama: '"Access is denied" di Praktikum Sistem Operasi, Bab 2',
      isi: `Di Bab 2 aku memberi sebuah folder atribut baca-saja dengan \`attrib +r\`, lalu menjalankan \`rd\`. Jawabannya **Access is denied**. Setelah atributnya dicabut, jawabannya berganti menjadi **The directory is not empty**.

Waktu itu kucatat sebagai hasil latihan. Sekarang terlihat urutannya: \`rd\` tidak menghapus apa pun sendiri. Ia meminta ke kernel, dan kernel menolak dua kali dengan dua alasan yang berbeda. Penolakan kedua baru muncul setelah yang pertama selesai. Contoh kode di halaman ini memancing penolakan yang sama, dan namanya \`ENOTEMPTY\`.`
    },
    {
      nama: 'Tiga belas kali, bukan seratus ribu (percobaan untuk catatan ini)',
      isi: `Aku menulis 100.000 huruf satu per satu dan menghitung berapa kali loketnya dipanggil. Tanpa penyangga **100.000** kali. Dengan penyangga 8.192 byte cukup **13** kali. Datanya sama persis.

Inilah yang dikerjakan \`printf\`, \`BufferedWriter\`, dan \`System.out\` dengan penyangga, tanpa pernah memberitahumu.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Mengira root berjalan di mode kernel.',
      kenapa: 'Program milik root tetap di mode pengguna dan tetap memakai system call. Yang berbeda hanya hasil pemeriksaan izinnya.',
      benar: 'Mode adalah keadaan prosesor, root adalah identitas pengguna.'
    },
    {
      salah: 'Menganggap printf adalah system call.',
      kenapa: 'printf fungsi pustaka C. Ia menyusun teks dan menyimpannya dulu di penyangga.',
      benar: 'System call-nya write, yang dipanggil printf saat perlu.'
    },
    {
      salah: 'Mengabaikan nilai kembalian read dan write.',
      kenapa: 'Keduanya boleh memproses lebih sedikit daripada yang diminta, dan bisa gagal. Data hilang tanpa pesan.',
      benar: 'Periksa hasilnya, dan ulangi untuk sisanya.'
    },
    {
      salah: 'Menyebut Ubuntu atau Debian sebagai kernel.',
      kenapa: 'Kernelnya Linux. Ubuntu dan Debian adalah distribusi: kernel ditambah pustaka, alat, dan aplikasi.',
      benar: 'Periksa kernelnya dengan uname -r, distribusinya dengan cat /etc/os-release.'
    }
  ],
  analogi: `Dapur restoran. Pelanggan (program) tidak boleh masuk dapur (kernel). Pesanan ditulis di kertas dan diserahkan ke jendela kecil (system call).

**Monolitik**: semua koki di satu dapur besar. Cepat, karena tinggal berteriak. Kalau satu kompor meledak, seluruh dapur berhenti.

**Mikrokernel**: tiap koki punya ruangan sendiri, dan mereka berkirim kertas lewat petugas. Satu kompor meledak, ruangan lain tetap memasak. Harganya, kertas bolak-balik terus.`,
  latihan: [
    'Tulis urutan system call yang kira-kira terjadi saat menjalankan cp a.txt b.txt di Linux.',
    'Kelompokkan mana yang butuh kernel dan mana yang tidak: menghitung akar, membaca jam, mengurutkan array, membuat thread, menyambung dua string.',
    'Program menulis 1 MB dengan penyangga 4 KB. Berapa kali write dipanggil? Berapa kalau penyangganya 64 KB?',
    'Sebuah driver kartu suara mengakses alamat memori yang salah. Bandingkan akibatnya di kernel monolitik dan di mikrokernel.',
    'Kenapa MS-DOS tidak bisa melindungi dirinya dari program yang salah?'
  ],
  kunci: [
    {
      petunjuk: `Berkas sumber dibaca berulang sampai habis. Apa jawaban \`read\` saat berkasnya habis?`,
      jawab: `1. \`openat("a.txt", baca)\`: kernel memeriksa keberadaan dan izinnya, lalu memberi nomor berkas.
2. \`openat("b.txt", tulis, buat, kosongkan)\`
3. \`read\` lalu \`write\`, diulang sampai \`read\` mengembalikan **0**, yang berarti sudah habis.
4. \`close\` untuk keduanya.
5. \`exit\`

Di sekitarnya masih ada yang lain: shell memanggil \`fork\` dan \`execve\` untuk menjalankan \`cp\`, dan \`cp\` membaca keterangan berkasnya dulu. Versi \`cp\` yang baru juga bisa memakai \`copy_file_range\`, sehingga datanya disalin di dalam kernel tanpa mampir ke program.`
    },
    {
      petunjuk: 'Tanyakan: apakah ia menyentuh sesuatu di luar memori proses sendiri?',
      jawab: `**Butuh kernel**: membuat thread, dan pada dasarnya membaca jam, karena waktu dipegang kernel.

**Tidak butuh**: menghitung akar, mengurutkan array, dan menyambung string. Semuanya hanya hitungan di memori sendiri. Kalau menyambung string butuh memori tambahan, sesekali pustakanya meminta ke kernel.

Catatan menarik: di Linux, membaca jam sangat sering dipakai, jadi kernel menaruh datanya di halaman memori yang boleh dibaca semua proses (vDSO). Biasanya tidak ada perpindahan mode sama sekali.`
    },
    {
      petunjuk: '1 MB = 1.024 KB. Bagi dengan ukuran penyangganya.',
      jawab: `- Penyangga 4 KB: 1.024 / 4 = **256 kali**
- Penyangga 64 KB: 1.024 / 64 = **16 kali**

Selisih 256 dan 16 jauh lebih kecil manfaatnya daripada selisih satu juta dan 256. Setelah cukup besar, memperbesar penyangga hampir tidak terasa lagi, sedangkan memorinya terus bertambah.`
    },
    {
      petunjuk: 'Tanyakan: driver itu berjalan di mode apa, dan memori siapa yang bisa ia rusak?',
      jawab: `**Monolitik**: driver berjalan di mode kernel dengan akses ke seluruh memori. Ia bisa merusak data bagian lain, dan sistem biasanya dihentikan dengan sengaja (*kernel panic* atau *blue screen*) supaya kerusakannya tidak sampai ke disk.

**Mikrokernel**: driver adalah proses biasa di mode pengguna. Perangkat keras menolak akses yang salah, dan hanya proses driver itu yang mati. Suaranya hilang sebentar, lalu drivernya dijalankan ulang.`
    },
    {
      petunjuk: 'Ingat siapa yang menjaga batas antara program dan kernel.',
      jawab: `Penjaganya adalah **prosesor**, lewat pemisahan mode. MS-DOS berjalan di *real mode* prosesor 8086, dan mode itu tidak punya pemisahan mode maupun perlindungan memori.

Akibatnya program boleh menulis ke alamat mana pun, termasuk memori milik DOS, dan boleh memerintah perangkat secara langsung. DOS tidak punya cara untuk mencegahnya, bahkan untuk mengetahuinya.`
    }
  ]
});

TOPICS.push({
  id: 'so-proses-thread',
  judul: 'Proses & Thread',
  kategori: 'sistem-operasi',
  tag: ['proses', 'thread', 'PCB', 'context switch', 'concurrency', 'pthread'],
  ringkas: 'Dua cara menjalankan banyak pekerjaan sekaligus, dan kenapa pilihan di antaranya menentukan segalanya.',

  fungsi: `**Memahami apa yang terjadi saat program dijalankan, dan kenapa satu program bisa mengerjakan beberapa hal sekaligus.**

Terpakai di:

- **Menelusuri masalah kinerja** — apakah programmu terhambat CPU, disk, atau menunggu jaringan
- **Membaca Task Manager** dengan paham, bukan sekadar melihat angka
- **Memilih antara thread dan proses** saat membuat program yang mengerjakan banyak hal
- **Menjalankan peladen** — memahami worker dan proses anak
- **Komputer Forensik** — daftar proses yang berjalan adalah bukti yang paling cepat hilang

Perbedaan pokoknya: **proses punya memori sendiri, thread berbagi memori**.

Itu membuat thread jauh lebih ringan — dan jauh lebih berbahaya, karena mereka bisa saling merusak data.`,

  feynman: {
    inti: `Program adalah **resep** yang tersimpan di disk. Proses adalah **resep yang sedang dimasak**: ia punya dapur sendiri (memori), nomor antrean (PID), dan peralatan yang sedang dipakai (berkas, port jaringan). Thread adalah **beberapa koki di dapur yang sama**. Mereka berbagi bahan, jadi bisa bekerja cepat, tetapi juga bisa saling menyenggol.

Satu peralatan hanya bisa dipegang satu dapur. Kalau satu proses sudah memegang port 27017, proses kedua yang minta port yang sama akan ditolak, walaupun programnya persis sama.`,
    istilah: [
      { awam: 'resep yang sedang dimasak', teknis: 'proses' },
      { awam: 'nomor antrean', teknis: 'PID' },
      { awam: 'koki di dapur yang sama', teknis: 'thread dalam satu proses' },
      { awam: 'pelayan yang selalu siaga di belakang', teknis: 'daemon / service (dikelola systemd)' },
      { awam: 'peralatan yang sedang dipegang', teknis: 'sumber daya proses: berkas, socket, port' }
    ],
    uji: [
      'Apa beda menjalankan mongod lewat systemctl start dan mengetik sudo mongod langsung di terminal?',
      'Kenapa dua proses mongod tidak bisa sama-sama mendengarkan port 27017?',
      'Perintah apa yang menunjukkan proses mana yang sedang memegang sebuah port?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa membaca daftar proses, membuat program bermulti-thread, dan tahu kapan thread tidak membantu sama sekali.`,
    alat: [
      'Python 3',
      'Task Manager, htop, atau perintah ps'
    ],
    langkah: [
      { judul: 'Amati proses yang sedang berjalan',
        isi: `- Windows: Task Manager, tab Details, tambahkan kolom PID dan Threads
- Linux atau macOS: \`ps aux\` atau \`htop\`

Cari satu aplikasi yang kamu buka, lihat berapa **thread** yang dimilikinya. Peramban biasanya punya puluhan, dan beberapa **proses** terpisah untuk tiap tab.` },
      { judul: 'Buat proses anak',
        isi: `Di Python, \`subprocess.run(["python", "lain.py"])\` menjalankan program lain sebagai proses terpisah.

Perhatikan bahwa keduanya punya **memori sendiri** — variabel di satu program tidak terlihat oleh yang lain.` },
      { judul: 'Buat thread dan lihat mereka berbagi memori',
        isi: `Pakai \`threading.Thread\` untuk menjalankan dua fungsi bersamaan.

Buat keduanya menambah satu variabel yang sama sebanyak sejuta kali, lalu cetak hasilnya.

Hasilnya **tidak** dua juta. Itulah bukti bahwa mereka berbagi memori dan saling menimpa — dan itu pengantar langsung ke topik sinkronisasi.` },
      { judul: 'Kenali GIL di Python',
        isi: `Python punya **Global Interpreter Lock** — hanya satu thread yang benar-benar menjalankan kode Python pada satu waktu.

Buktikan: jalankan perhitungan berat di satu thread lalu di empat thread. Waktunya **tidak** membaik.

Untuk pekerjaan berat CPU di Python, pakai \`multiprocessing\`, bukan \`threading\`.` },
      { judul: 'Buktikan thread tetap berguna untuk menunggu',
        isi: `Sekarang coba pekerjaan yang **menunggu** — misalnya mengunduh sepuluh halaman web.

Dengan satu thread butuh sepuluh kali waktu; dengan sepuluh thread hampir sama dengan satu unduhan.

GIL dilepas saat menunggu masukan atau keluaran, jadi thread tetap sangat berguna di sini.

Kaidahnya: **thread untuk menunggu, proses untuk menghitung.**` },
      { judul: 'Amati keadaan proses',
        isi: `Di \`htop\`, perhatikan kolom status: \`R\` berjalan, \`S\` tidur menunggu, \`D\` menunggu disk, \`Z\` zombie.

Proses yang lama berstatus \`D\` berarti terhambat disk, bukan CPU — dan menambah prosesor tidak akan menolong.

Membaca ini menghemat banyak waktu saat menelusuri kinerja.` }
    ],
    cek: [
      'Dua thread yang menambah variabel sama memberi hasil kurang dari yang seharusnya',
      'Empat thread tidak mempercepat perhitungan berat di Python',
      'Sepuluh thread mempercepat sepuluh unduhan secara berarti'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
**Program bukan proses.** Ini pembedaan pertama yang harus jelas:

- **Program** adalah berkas mati di disk. Sekumpulan instruksi yang tersimpan.
- **Proses** adalah program yang **sedang berjalan** — punya memori sendiri, register sendiri, dan keadaan sendiri.

Satu program bisa melahirkan **banyak proses**. Membuka tiga jendela peramban dari satu berkas \`.exe\` menghasilkan tiga proses berbeda.

**Apa yang dimiliki sebuah proses**

Sistem operasi menyimpan keterangan tiap proses di **PCB** (*Process Control Block*):

- **PID** — nomor pengenal proses
- **Keadaan** — sedang berjalan, siap, atau menunggu
- **Program counter** — instruksi berikutnya yang akan dijalankan
- **Isi register** — supaya bisa dilanjutkan persis di tempat ia berhenti
- **Ruang memori** — kode, data, heap, dan stack miliknya
- **Berkas yang sedang terbuka**

**Lima keadaan proses**

- **New** — baru dibuat
- **Ready** — siap jalan, menunggu giliran CPU
- **Running** — sedang dikerjakan CPU
- **Waiting** — menunggu sesuatu, misalnya pembacaan disk selesai
- **Terminated** — selesai

Perhatikan bahwa perpindahan dari **Running ke Ready** bukan karena prosesnya salah — ia sekadar **kehabisan jatah waktu**, lalu digeser supaya proses lain kebagian.

**Context switch**

Saat CPU berpindah dari satu proses ke proses lain, sistem operasi harus **menyimpan seluruh keadaan** proses lama ke PCB-nya, lalu **memuat keadaan** proses baru. Itulah **context switch**.

Prosesnya **tidak gratis**. Ia memakan waktu, dan selama itu CPU tidak mengerjakan pekerjaan berguna apa pun. Lebih dari itu, isi cache yang tadinya penuh data proses lama jadi **tidak berguna** untuk proses baru — dan seperti yang kamu pelajari di Orkom, cache yang meleset itu mahal.

**Thread — proses yang berbagi memori**

**Thread** adalah alur eksekusi di dalam satu proses. Beberapa thread dalam satu proses **berbagi**:

- Ruang memori yang sama
- Berkas yang terbuka
- Kode program yang sama

Tetapi masing-masing punya **sendiri**:

- Program counter
- Register
- Stack

**Inilah pembedaan yang paling menentukan.** Karena thread berbagi memori, mereka bisa saling berkomunikasi dengan mudah — cukup lewat variabel biasa. Tetapi karena itu pula, mereka bisa **saling merusak data** kalau tidak diatur. Itulah yang dibahas di topik Sinkronisasi.

**Kenapa thread, bukan proses?**

- **Jauh lebih ringan dibuat.** Membuat proses berarti menyalin seluruh ruang memori; membuat thread cukup menyiapkan stack baru.
- **Context switch antar-thread lebih murah**, karena ruang memorinya sama sehingga tabel halamannya tidak perlu diganti.
- **Berbagi data langsung**, tanpa perlu mekanisme khusus antar-proses.

Harganya: **satu thread yang crash bisa menjatuhkan seluruh proses**, karena memorinya bersama. Proses yang crash tidak mengganggu proses lain.

**Concurrency dan paralelisme**

Dua kata yang sering dianggap sama, padahal berbeda:

- **Concurrency** — banyak pekerjaan **sedang berlangsung** dalam rentang waktu yang sama. Bisa terjadi di satu inti CPU, dengan cara bergantian sangat cepat.
- **Paralelisme** — banyak pekerjaan **benar-benar dikerjakan pada saat yang sama**. Butuh lebih dari satu inti.

Satu inti CPU bisa **concurrent** tetapi tidak bisa **paralel**.
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: '#include <pthread.h>\n\n/* Thread berbagi memori: variabel ini dilihat SEMUA thread */\nint counter = 0;\n\nvoid* kerja(void* arg) {\n    counter++;          /* semua thread menyentuh variabel yang SAMA */\n    return NULL;\n}\n\nint main() {\n    pthread_t t1, t2;\n    pthread_create(&t1, NULL, kerja, NULL);\n    pthread_create(&t2, NULL, kerja, NULL);\n    pthread_join(t1, NULL);   /* tunggu t1 selesai */\n    pthread_join(t2, NULL);\n    return 0;\n}',
      penjelasan: `
Perhatikan variabel \`counter\` yang berada **di luar** fungsi. Karena thread berbagi ruang memori, **kedua thread menyentuh variabel yang sama persis** — bukan salinan masing-masing.

Inilah yang membedakan thread dari proses secara paling nyata. Kalau ini dua proses terpisah, masing-masing akan punya \`counter\` sendiri dan tidak saling melihat.

**\`pthread_create\`** menerima empat argumen, dan tiga yang penting:

- Alamat variabel \`pthread_t\` untuk menampung pengenal thread
- Atribut thread, biasanya \`NULL\` untuk bawaan
- **Fungsi yang akan dijalankan** thread itu
- Argumen untuk fungsi tersebut

Perhatikan bentuk fungsinya: **\`void* kerja(void* arg)\`**. Bentuk ini wajib — menerima pointer apa pun, mengembalikan pointer apa pun. Sifat serba-bisa \`void*\` dipakai supaya satu bentuk fungsi bisa menampung segala jenis data, dan kamu yang bertanggung jawab mengubahnya ke tipe yang benar.

**\`pthread_join\`** menunggu thread selesai. Ini sering dilupakan, dan akibatnya khas: **\`main\` selesai lebih dulu**, dan ketika proses induk berakhir, **seluruh thread di dalamnya ikut dimatikan** — bahkan yang belum selesai bekerja. Gejalanya berupa keluaran yang kadang muncul kadang tidak, berubah tiap kali dijalankan.

Perhatikan juga apa yang **tidak** ada di kode ini: **tidak ada penjamin urutan**. Thread mana yang jalan duluan tidak ditentukan sama sekali — itu urusan penjadwal sistem operasi, dan bisa berbeda tiap kali program dijalankan.

Dan karena keduanya menyentuh \`counter\` tanpa pengaman, kode ini punya **race condition**. Itu bahasan topik berikutnya.
`
    },
    {
      bahasa: 'c',
      kode: '/* PROSES: fork() menyalin seluruh ruang memori */\nint x = 10;\npid_t pid = fork();\nif (pid == 0) {\n    x = 20;             /* HANYA berubah di anak */\n} else {\n    /* di induk, x tetap 10 */\n}\n\n/* THREAD: berbagi memori, tidak ada penyalinan */\nint y = 10;\n/* kalau thread mengubah y jadi 20,\n   SEMUA thread melihat 20 */',
      penjelasan: `
Perbandingan ini memperlihatkan perbedaan mendasar antara proses dan thread dalam satu layar.

**\`fork()\`** membuat proses baru dengan **menyalin** seluruh ruang memori induknya. Setelah itu keduanya **terpisah sepenuhnya** — perubahan di satu sisi tidak terlihat di sisi lain. Karena itu \`x\` di anak berubah jadi 20 sementara di induk tetap 10.

Ada keanehan yang khas soal \`fork()\`: ia **mengembalikan dua kali**, di dua proses berbeda. Di proses anak ia mengembalikan **0**, di proses induk ia mengembalikan **PID anak**. Itulah cara membedakan keduanya, karena setelah titik itu **kode yang dijalankan sama persis**.

Sebaliknya thread **tidak menyalin apa pun**. Semua thread menunjuk ke ruang memori yang sama, sehingga perubahan langsung terlihat oleh semuanya.

Dari sini muncul pertukaran yang menentukan pilihan rancangan:

**Proses lebih aman.** Satu proses yang crash tidak menyentuh proses lain. Peramban modern memakai proses terpisah untuk tiap tab justru karena ini — satu halaman yang bermasalah tidak menjatuhkan seluruh peramban.

**Thread lebih cepat dan lebih hemat.** Tidak ada penyalinan memori, context switch-nya murah, dan berbagi data cukup lewat variabel biasa.

**Thread lebih berbahaya.** Justru karena berbagi memori, satu thread yang menulis sembarangan bisa merusak data thread lain. Dan satu thread yang crash biasanya menjatuhkan seluruh proses.

Aturan praktisnya: **pakai thread kalau pekerjaannya erat dan banyak berbagi data; pakai proses kalau pekerjaannya berdiri sendiri dan keandalan lebih penting daripada kecepatan.**
`
    }
  ],

  kode: {
    c: String.raw`/* ============================================
   Proses vs Thread
   Kompilasi: gcc program.c -o program -lpthread
   ============================================ */
#include <stdio.h>
#include <pthread.h>
#include <unistd.h>

/* ---------- Variabel global: DIBAGI semua thread ---------- */
int counter = 0;

void* naikkan(void* arg) {
    int id = *(int*)arg;
    for (int i = 0; i < 3; i++) {
        counter++;
        printf("  thread %d: counter = %d\n", id, counter);
        usleep(1000);            /* beri kesempatan thread lain */
    }
    return NULL;
}

int main(void) {
    pthread_t t1, t2;
    int id1 = 1, id2 = 2;

    printf("counter awal = %d\n", counter);

    /* Membuat dua thread: keduanya menyentuh counter yang SAMA */
    pthread_create(&t1, NULL, naikkan, &id1);
    pthread_create(&t2, NULL, naikkan, &id2);

    /* WAJIB: tanpa join, main selesai duluan dan
       seluruh thread ikut dimatikan sebelum selesai */
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);

    printf("counter akhir = %d\n", counter);
    printf("\nPerhatikan: urutan baris bisa BERBEDA tiap dijalankan.\n");
    printf("Penjadwal sistem operasi yang menentukan, bukan kodemu.\n");

    return 0;
}`,

    python: String.raw`# ============================================
# Proses vs Thread di Python
# ============================================
import threading
import multiprocessing
import time

counter_thread = 0

def naikkan_thread():
    global counter_thread
    for _ in range(3):
        counter_thread += 1
        time.sleep(0.001)

counter_proses = 0

def naikkan_proses():
    global counter_proses
    for _ in range(3):
        counter_proses += 1


# PENTING: SELURUH kode yang dijalankan harus berada di dalam
# penjaga ini, bukan cuma bagian prosesnya.
#
# Di Windows dan macOS, multiprocessing memakai metode "spawn":
# tiap proses anak MENGIMPOR ULANG berkas ini dari awal. Kalau ada
# kode di tingkat atas tanpa penjaga, kode itu ikut berjalan di
# setiap anak. Gejalanya: keluaran tercetak berkali-kali, dan
# jumlahnya berubah kalau jumlah prosesnya diubah.
#
# Di Linux metodenya "fork" sehingga tidak mengimpor ulang, dan
# masalah ini TIDAK muncul -- itu sebabnya bug seperti ini sering
# baru ketahuan saat program dipindah ke sistem operasi lain.
if __name__ == "__main__":
    # ---------- THREAD: berbagi memori ----------
    t1 = threading.Thread(target=naikkan_thread)
    t2 = threading.Thread(target=naikkan_thread)
    t1.start(); t2.start()
    t1.join(); t2.join()
    print("thread  -> counter =", counter_thread,
          " (terlihat perubahannya)")

    # ---------- PROSES: memori TERPISAH ----------
    p1 = multiprocessing.Process(target=naikkan_proses)
    p2 = multiprocessing.Process(target=naikkan_proses)
    p1.start(); p2.start()
    p1.join(); p2.join()
    print("proses  -> counter =", counter_proses,
          " (TIDAK berubah, memorinya terpisah)")

    # ---------- Concurrency vs paralelisme ----------
    print("")
    print("jumlah inti CPU :", multiprocessing.cpu_count())
    print("")
    print("Satu inti bisa CONCURRENT (bergantian sangat cepat)")
    print("tapi tidak bisa PARALEL (benar-benar bersamaan).")`
  },

  output: `counter awal = 0
  thread 1: counter = 1
  thread 2: counter = 2
  thread 1: counter = 3
  thread 2: counter = 4
  thread 2: counter = 5
  thread 1: counter = 6
counter akhir = 6

Perhatikan: urutan baris bisa BERBEDA tiap dijalankan.
Penjadwal sistem operasi yang menentukan, bukan kodemu.

-- versi Python --
thread  -> counter = 6  (terlihat perubahannya)
proses  -> counter = 0  (TIDAK berubah, memorinya terpisah)

jumlah inti CPU : 12

Satu inti bisa CONCURRENT (bergantian sangat cepat)
tapi tidak bisa PARALEL (benar-benar bersamaan).`,

  proyek: [
    {
      nama: 'UAS Sistem Operasi, replica set MongoDB di dua VM Ubuntu',
      isi: `UAS kami memasang Ubuntu Server 20.04 di dua VM VirtualBox (primary dan secondary), MongoDB 4.4, lalu klien Java dari Windows. Di langkah 4, laporan meminta enam perintah ini dijalankan "tanpa terkecuali":

- \`sudo systemctl restart mongod\`
- \`sudo mkdir -p /data/db0\`
- \`sudo mongod --replSet rs0 --dbpath /data/db0 --port 27017\` (dua kali, diselingi restart)

Dilihat dari sisi proses, ada dua mongod yang berebut satu port. \`systemctl restart\` menyalakan mongod sebagai **service** milik systemd, yang membaca \`/etc/mongod.conf\` dan langsung memegang port 27017. Perintah \`sudo mongod ...\` berikutnya menyalakan **proses kedua** dengan folder data yang berbeda. Begitu port sudah dipegang service, proses kedua itu hampir pasti berhenti dengan pesan *Address already in use*. Kalaupun sempat hidup, ia berjalan sebagai root dan mati begitu terminalnya ditutup.

Yang sebenarnya membuat replica set bekerja adalah baris \`replSetName: rs0\` di mongod.conf ditambah satu kali restart service. Untuk memastikannya, \`ps -ef | grep mongod\` menunjukkan berapa proses mongod yang hidup, dan \`sudo ss -ltnp | grep 27017\` menunjukkan PID yang memegang port.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai kata program dan proses seolah artinya sama.',
      kenapa: 'Program adalah berkas mati di disk, sedangkan proses adalah program yang sedang berjalan lengkap dengan memori dan keadaannya sendiri. Satu program bisa melahirkan banyak proses. Menyamakannya membuat soal tentang PCB dan keadaan proses jadi tidak masuk akal, karena berkas di disk tidak punya keadaan.',
      benar: 'Ingat bahwa proses adalah program plus keadaannya saat berjalan. Membuka tiga jendela dari satu berkas exe menghasilkan tiga proses dari satu program.'
    },
    {
      salah: 'Lupa memanggil pthread_join sehingga main selesai lebih dulu.',
      kenapa: 'Ketika proses induk berakhir, seluruh thread di dalamnya ikut dimatikan meski belum selesai bekerja. Gejalanya khas dan menyesatkan: keluaran kadang muncul lengkap kadang terpotong, dan berubah tiap kali dijalankan, sehingga terlihat seperti kesalahan acak yang sulit dilacak.',
      benar: 'Panggil pthread_join untuk setiap thread yang dibuat, sebelum main mengembalikan nilai.'
    },
    {
      salah: 'Mengira urutan jalannya thread bisa ditebak dari urutan pembuatannya.',
      kenapa: 'Penjadwal sistem operasi yang menentukan giliran, dan keputusannya bisa berbeda tiap kali program dijalankan. Program yang diam-diam mengandalkan urutan tertentu akan berjalan benar berkali-kali lalu tiba-tiba salah, dan bug seperti ini paling sulit direproduksi.',
      benar: 'Jangan pernah mengandalkan urutan. Kalau urutan memang penting, tegakkan dengan mekanisme sinkronisasi yang tegas.'
    },
    {
      salah: 'Menganggap thread selalu lebih baik daripada proses karena lebih ringan.',
      kenapa: 'Thread berbagi memori, sehingga satu thread yang menulis sembarangan bisa merusak data thread lain, dan satu thread yang crash biasanya menjatuhkan seluruh proses. Peramban modern justru memakai proses terpisah per tab demi keandalan, meski lebih boros.',
      benar: 'Pilih berdasarkan kebutuhan: thread untuk pekerjaan erat yang banyak berbagi data, proses untuk pekerjaan berdiri sendiri yang mengutamakan keandalan.'
    },
    {
      salah: 'Menyamakan concurrency dengan paralelisme.',
      kenapa: 'Concurrency berarti banyak pekerjaan sedang berlangsung dalam rentang waktu yang sama, dan bisa terjadi di satu inti dengan cara bergantian sangat cepat. Paralelisme berarti benar-benar dikerjakan bersamaan, dan menuntut lebih dari satu inti. Menyamakannya membuat orang mengira menambah thread di satu inti akan mempercepat perhitungan.',
      benar: 'Ingat bahwa satu inti bisa concurrent tetapi tidak bisa paralel. Menambah thread hanya mempercepat kalau pekerjaannya banyak menunggu, atau kalau intinya memang lebih dari satu.'
    }
  ],

  analogi: `Bayangkan sebuah dapur restoran.

**Program** adalah **buku resep** di rak. Diam, tidak melakukan apa-apa. **Proses** adalah **koki yang sedang memasak** resep itu — punya wajan sendiri, bahan sendiri, dan sudah sampai langkah tertentu.

Satu buku resep bisa dimasak **tiga koki sekaligus** di tiga meja berbeda. Itulah satu program, tiga proses.

**PCB** adalah **catatan di clipboard** tiap koki: sudah sampai langkah berapa, apa yang ada di wajannya, alat apa yang sedang dipegang.

**Context switch** adalah ketika satu kompor harus dipakai bergantian. Koki A harus **mencatat dulu** persis di langkah mana dia berhenti, menyingkirkan wajannya, lalu koki B menata ulang alatnya. Perpindahan itu memakan waktu — dan selama itu **tidak ada masakan yang maju**.

Sekarang **thread**. Bayangkan **satu koki dengan beberapa tangan**, semuanya bekerja di **meja yang sama** dengan **bahan yang sama**.

Keuntungannya jelas: tangan-tangan itu bisa saling menyodorkan bahan langsung, tanpa perlu berteriak antar-meja. Jauh lebih cepat daripada tiga koki di tiga meja terpisah.

Bahayanya juga jelas: kalau **dua tangan meraih mangkuk garam yang sama** pada saat bersamaan, atau satu tangan menuang gula sementara tangan lain sedang mengaduk adonan yang sama, hasilnya kacau. **Justru karena mereka berbagi meja.**

Dan kalau **satu tangan menjatuhkan panci panas**, seluruh koki itu terluka — bukan cuma satu tangan. Itulah kenapa satu thread yang crash menjatuhkan seluruh proses.

Terakhir: **concurrency** adalah satu koki yang menangani tiga masakan bergantian dengan cekatan. **Paralelisme** adalah tiga koki sungguhan. Dari luar sama-sama terlihat "tiga masakan berjalan", tetapi hanya yang kedua yang benar-benar bersamaan.`,

  latihan: [
    'Jelaskan perbedaan program, proses, dan thread dengan satu contoh dari komputermu sendiri.',
    'Sebutkan lima keadaan proses dan jelaskan apa yang memicu perpindahan dari Running ke Ready dan dari Running ke Waiting.',
    'Sebutkan apa saja yang dibagi bersama antar-thread dalam satu proses, dan apa saja yang dimiliki masing-masing.',
    'Jelaskan apa itu context switch dan sebutkan dua alasan kenapa ia memakan biaya. Kaitkan salah satunya dengan cache yang kamu pelajari di Orkom.',
    'Tuliskan program C yang membuat dua thread, masing-masing mencetak namanya lima kali. Jalankan beberapa kali dan catat apakah urutannya selalu sama.',
    'Jelaskan perbedaan concurrency dan paralelisme, lalu jelaskan kenapa menambah thread di komputer berinti satu belum tentu mempercepat perhitungan.'
  ],
  kunci: [
    {
      petunjuk: 'Cari satu aplikasi yang bisa kamu lihat di Task Manager. Mana berkasnya, mana yang sedang berjalan?',
      jawab: `Contohnya peramban Chrome:

- **Program**: berkas \`chrome.exe\` di disk. Ia tidak memakai CPU maupun RAM selama tidak dibuka.
- **Proses**: yang muncul di Task Manager setelah dibuka. Biasanya ada beberapa sekaligus, karena Chrome memisahkan tab dan ekstensi supaya satu yang rusak tidak menjatuhkan semuanya.
- **Thread**: alur kerja di dalam satu proses. Satu menggambar halaman, satu mengurus jaringan, dan semuanya berbagi memori proses itu.

Di Task Manager, buka tab Details lalu tambahkan kolom Threads untuk melihat jumlahnya.`
    },
    {
      petunjuk: 'Bedakan: apakah prosesnya masih ingin memakai CPU, atau sedang menunggu sesuatu?',
      jawab: `Lima keadaannya: **New, Ready, Running, Waiting, Terminated**.

- **Running ke Ready**: jatah waktunya habis, atau ada proses berprioritas lebih tinggi. Prosesnya masih bisa jalan, hanya digeser oleh sistem operasi.
- **Running ke Waiting**: prosesnya sendiri meminta sesuatu yang belum siap, misalnya membaca disk, menunggu ketikan, atau menunggu kunci.

Dari Waiting, proses kembali ke **Ready**, bukan langsung ke Running. Ia tetap harus mengantre lagi.`
    },
    {
      petunjuk: 'Bayangkan dua thread menjalankan fungsi yang sama. Apa yang harus berbeda supaya keduanya tidak kacau?',
      jawab: `**Dibagi bersama**: kode program, variabel global, heap, dan berkas yang terbuka.

**Milik masing-masing**: program counter, register, dan stack.

Stack harus terpisah karena variabel lokal dan alamat kembali fungsi disimpan di sana. Kalau dibagi, thread yang satu bisa kembali ke tempat yang seharusnya milik thread lain.`
    },
    {
      petunjuk: 'Ada biaya yang langsung terlihat, dan ada biaya yang baru terasa sesudahnya.',
      jawab: `Context switch adalah berpindahnya CPU dari satu proses ke proses lain: keadaan yang lama disimpan ke PCB, lalu keadaan yang baru dimuat.

1. **Biaya langsung**: waktu untuk menyimpan dan memuat register serta mengganti tabel halaman. Selama itu tidak ada pekerjaan program yang maju.
2. **Biaya tidak langsung**: cache dan TLB berisi data proses lama. Proses yang baru mengalami banyak *cache miss* di awal, jadi ia berjalan lebih lambat sampai cache-nya terisi lagi.

Biaya kedua sering lebih besar daripada yang pertama.`
    },
    {
      petunjuk: `Pakai satu fungsi untuk dua thread, dan kirim namanya lewat argumen. Jangan lupa \`pthread_join\`.`,
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <pthread.h>

void *cetak(void *arg) {
    const char *nama = arg;
    for (int i = 1; i <= 5; i++)
        printf("%s %d\\n", nama, i);
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, cetak, "Rina");
    pthread_create(&b, NULL, cetak, "Budi");
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    puts("selesai");
    return 0;
}`,
      keluaran: `Budi 1
Budi 2
Budi 3
Budi 4
Budi 5
Rina 1
Rina 2
Rina 3
Rina 4
Rina 5
selesai`,
      berubah: 'urutan',
      catatan: `Urutan **antar-thread** tidak dijamin, jadi keluaranmu boleh berbeda dari ini. Yang selalu benar hanya dua: Rina 1 sampai 5 berurutan di dalam thread-nya sendiri, begitu juga Budi, dan \`selesai\` selalu terakhir karena ada \`pthread_join\`.

Pada keluaran di atas, Budi jalan lebih dulu walaupun Rina dibuat lebih dulu. Saat dijalankan lain kali, Rina yang lebih dulu. Barisnya jarang berselang-seling karena pekerjaannya terlalu singkat: satu thread sering selesai sebelum yang lain sempat mulai.`
    },
    {
      petunjuk: 'Hitung berapa pekerjaan yang benar-benar maju pada satu saat.',
      jawab: `**Concurrency**: banyak pekerjaan berlangsung dalam rentang waktu yang sama, boleh dengan bergantian. **Paralelisme**: banyak pekerjaan maju pada saat yang benar-benar sama, jadi butuh lebih dari satu inti.

Di satu inti, perhitungan 10 detik yang dibagi ke empat thread tetap butuh 10 detik, ditambah biaya context switch. Hasilnya malah sedikit lebih lambat.

Thread tetap menolong di satu inti kalau pekerjaannya banyak **menunggu**, misalnya mengunduh sepuluh berkas. Saat satu thread menunggu jaringan, yang lain bisa memakai CPU.`
    }
  ]
});

TOPICS.push({
  id: 'so-sinkronisasi',
  judul: 'Race Condition & Sinkronisasi',
  kategori: 'sistem-operasi',
  tag: ['race condition', 'critical section', 'mutex', 'semaphore', 'atomic'],
  ringkas: 'Kenapa dua thread yang menambah satu variabel bisa menghasilkan angka yang salah.',

  fungsi: `**Mencegah beberapa alur kerja merusak data yang sama.**

Terpakai di:

- **Program bermulti-thread** — penghitung, penyangga, kumpulan data bersama
- **Aplikasi web** — dua pengguna memesan kursi terakhir pada saat yang sama
- **Basis data** — transaksi dan penguncian menyelesaikan masalah yang sama
- **Sistem berkas** — dua program menulis berkas yang sama

Yang membuatnya sulit: **bugnya tidak selalu muncul**. Program yang salah bisa berjalan benar seribu kali lalu gagal sekali — dan gagalnya justru saat beban tinggi.

Karena itu race condition tidak bisa ditemukan dengan mencoba-coba. Ia harus **dicegah dengan rancangan**.`,

  feynman: {
    inti: `Sinkronisasi adalah aturan agar beberapa pekerja yang memakai **barang bersama** tidak saling merusak. Di satu komputer, alatnya mutex: siapa yang memegang kunci boleh menulis, yang lain menunggu.

Di antara beberapa mesin, masalahnya sama tetapi lebih sulit. Harus disepakati **siapa yang sedang memegang kunci**, dan kesepakatan itu butuh suara mayoritas. Kalau tidak ada mayoritas, lebih aman tidak ada yang menulis sama sekali daripada dua pihak menulis bersamaan.`,
    istilah: [
      { awam: 'pemegang kunci', teknis: 'pemilik mutex / primary di replica set' },
      { awam: 'menyalin catatan ke cadangan', teknis: 'replikasi (oplog)' },
      { awam: 'cadangan yang tertinggal sedikit', teknis: 'replication lag' },
      { awam: 'suara mayoritas', teknis: 'quorum / election' },
      { awam: 'dua pihak sama-sama merasa pemegang kunci', teknis: 'split brain' }
    ],
    uji: [
      'Kenapa replica set dua anggota tidak punya primary ketika salah satu VM dimatikan?',
      'Kenapa data yang baru ditulis ke primary bisa belum terlihat di secondary?',
      'Apa hubungan pemilihan primary dengan mutex?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa memunculkan race condition dengan sengaja, memperbaikinya dengan kunci, dan tahu biaya yang dibayar.`,
    alat: [
      'Python 3 dengan modul `threading`'
    ],
    langkah: [
      { judul: 'Munculkan race condition',
        isi: `Buat variabel bernilai nol, lalu jalankan dua thread yang masing-masing menambahnya sejuta kali.

Hasil yang benar dua juta. Yang keluar hampir selalu **kurang**.

Jalankan sepuluh kali dan catat hasilnya. Angkanya berbeda-beda — itulah ciri khas race condition.` },
      { judul: 'Pahami kenapa bisa hilang',
        isi: `\`x += 1\` terlihat satu langkah, tetapi sebenarnya tiga: **baca**, **tambah**, **tulis**.

Kalau thread kedua membaca di antara baca dan tulis milik thread pertama, keduanya menulis nilai yang sama — dan satu penambahan hilang.

Ini disebut **operasi tidak atomik**, dan hampir semua operasi terlihat lebih sederhana daripada sebenarnya.` },
      { judul: 'Perbaiki dengan Lock',
        isi: `- \`kunci = threading.Lock()\`
- lalu bungkus: \`with kunci: x += 1\`

Jalankan lagi sepuluh kali. Sekarang hasilnya **selalu** dua juta.

Bagian di dalam kunci disebut **critical section** — hanya satu thread boleh berada di sana pada satu waktu.` },
      { judul: 'Ukur biayanya',
        isi: `Bandingkan waktu versi tanpa kunci dan versi berkunci.

Versi berkunci **lebih lambat**. Itulah harga kebenaran, dan biasanya sepadan.

Tetapi ini juga alasan untuk membuat critical section **sesempit mungkin** — kunci hanya baris yang benar-benar perlu.` },
      { judul: 'Coba Semaphore untuk membatasi jumlah',
        isi: `Lock hanya mengizinkan satu. \`Semaphore(3)\` mengizinkan tiga sekaligus.

Berguna untuk membatasi sambungan basis data atau unduhan bersamaan.

Buat sepuluh thread yang memakai semaphore berukuran tiga, dan cetak berapa yang aktif tiap saat.` },
      { judul: 'Kenali padanannya di basis data',
        isi: `Masalah yang sama muncul saat dua pengguna memesan kursi terakhir.

Penyelesaiannya sama: **penguncian**. Di SQL, \`SELECT ... FOR UPDATE\` mengunci baris sampai transaksi selesai.

Coba dari dua terminal sekaligus dan lihat yang kedua menunggu.` }
    ],
    cek: [
      'Versi tanpa kunci memberi hasil berbeda-beda tiap dijalankan',
      'Versi berkunci selalu memberi hasil yang tepat',
      'Kamu bisa menjelaskan kenapa penambahan satu bukan operasi atomik'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
Perhatikan satu baris yang terlihat paling tidak berbahaya di dunia:

\`counter++;\`

Baris itu **tidak atomik**. Ia sebenarnya **tiga operasi**:

- **Baca** nilai \`counter\` dari memori ke register
- **Tambah** satu di register
- **Tulis** kembali ke memori

Dan di antara ketiga langkah itu, **thread lain bisa menyela**.

**Race condition**

Bayangkan \`counter\` bernilai 5, lalu dua thread menjalankan \`counter++\` bersamaan:

- Thread A **baca** 5
- Thread B **baca** 5 — sebelum A menulis
- Thread A **hitung** 6, **tulis** 6
- Thread B **hitung** 6, **tulis** 6

Hasilnya **6**, padahal seharusnya **7**. Satu penambahan **hilang**.

Inilah **race condition**: hasil program bergantung pada **urutan kebetulan** thread berjalan. Sifat terburuknya bukan salahnya, melainkan bahwa ia **tidak selalu salah**. Program bisa benar seribu kali lalu salah sekali, dan itu membuatnya sangat sulit diperbaiki.

**Critical section**

**Critical section** adalah bagian kode yang **menyentuh sumber daya bersama** dan karenanya **hanya boleh dimasuki satu thread pada satu waktu**.

Penyelesaiannya harus memenuhi tiga syarat, dan ketiganya sering ditanyakan:

- **Mutual exclusion** — hanya satu thread di dalam critical section pada satu waktu
- **Progress** — kalau tidak ada yang di dalam, salah satu yang menunggu harus boleh masuk
- **Bounded waiting** — ada batas berapa lama sebuah thread menunggu, supaya tidak ada yang terabaikan selamanya

**Mutex — kunci paling sederhana**

**Mutex** (*mutual exclusion*) adalah kunci yang hanya bisa dipegang **satu** thread. Yang lain menunggu sampai dilepas.

- **\`pthread_mutex_lock\`** — kunci. Kalau sudah terkunci, **tunggu**.
- **\`pthread_mutex_unlock\`** — lepas.

**Semaphore — kunci berhitung**

Semaphore memegang **hitungan**, bukan cuma terkunci atau tidak. Ia mengizinkan **sejumlah tertentu** thread masuk bersamaan.

- **\`wait\`** (turun) — kurangi hitungan; kalau nol, tunggu
- **\`signal\`** (naik) — tambah hitungan, bangunkan yang menunggu

Semaphore dengan hitungan awal **1** berperilaku seperti mutex, dan disebut *binary semaphore*. Gunanya yang khas adalah membatasi akses ke sumber daya yang jumlahnya terbatas — misalnya tiga printer untuk dua puluh pekerjaan.

**Biaya sinkronisasi**

Kunci bukan barang gratis. Ada tiga harganya:

- **Menunggu** — thread yang terhalang tidak mengerjakan apa pun
- **Overhead** — mengunci dan melepas sendiri butuh waktu
- **Kehilangan paralelisme** — critical section yang terlalu lebar membuat program kembali berjalan berurutan meski punya banyak inti

Karena itu **critical section harus dibuat sesempit mungkin**: kunci tepat sebelum menyentuh data bersama, lepas segera sesudahnya. Mengunci seluruh badan fungsi adalah kesalahan yang lazim.

Dan kunci sendiri bisa melahirkan masalah baru — itulah **deadlock**, yang dibahas di topik berikutnya.

**Spinlock dan monitor**

- **Spinlock** terus memeriksa kunci dalam perulangan, tanpa tidur. Cocok kalau menunggunya sangat singkat, dan hanya masuk akal kalau ada lebih dari satu inti
- **Monitor** menggabungkan data, kunci, dan antrean tunggu dalam satu paket. \`synchronized\` di Java bekerja seperti ini
- **Condition variable** membuat thread tidur sampai keadaannya terpenuhi. Periksa keadaannya dengan \`while\`, bukan \`if\`, karena keadaannya bisa berubah lagi sebelum thread itu mendapat giliran

**Tiga masalah klasik**

| Masalah | Ceritanya | Intinya |
|---|---|---|
| Produsen-konsumen | satu mengisi penyangga, satu mengambil | jangan mengisi yang penuh atau mengambil yang kosong |
| Pembaca-penulis | banyak pembaca boleh bersamaan, penulis harus sendirian | jangan sampai penulis tidak pernah mendapat giliran |
| Filsuf makan | lima filsuf, lima sumpit, dan setiap orang butuh dua | kalau semua mengambil yang kiri dulu, semuanya menunggu selamanya |

Penyelesaian filsuf makan yang paling sederhana: beri nomor pada sumpitnya, lalu selalu ambil yang nomornya **lebih kecil** dulu.
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: '/* counter++ TERLIHAT satu operasi, sebenarnya TIGA */\n\ncounter++;\n\n/* Yang sesungguhnya terjadi:\n     1. baca  counter dari memori   -> register\n     2. tambah 1 di register\n     3. tulis register              -> memori\n\n   Thread lain bisa menyela DI ANTARA ketiganya. */\n\n/* counter = 5, dua thread bersamaan:\n     A baca 5\n     B baca 5        <- sebelum A menulis\n     A tulis 6\n     B tulis 6       <- satu penambahan HILANG\n   hasil 6, seharusnya 7 */',
      penjelasan: `
Inilah akar seluruh persoalan concurrency, dan letaknya di tempat yang paling tidak dicurigai.

Alasan \`counter++\` tidak atomik ada di tingkat perangkat keras, dan kamu sudah melihatnya di **Orkom**. Ingat tujuh tahap siklus instruksi? Menaikkan nilai di memori butuh **Operand Fetch**, **Data Operation**, dan **Operand Store** — tiga tahap terpisah. Di antara tahap-tahap itu, **interupsi bisa terjadi** dan penjadwal bisa memindahkan CPU ke thread lain.

Yang membuat bug ini begitu jahat adalah **sifatnya yang tidak konsisten**:

- Pada beban ringan, thread jarang bersamaan, jadi hasilnya sering benar.
- Pada mesin berinti satu, peluang bersamaannya lebih kecil.
- Menambahkan \`printf\` untuk memeriksa justru **mengubah waktunya** sehingga bugnya menghilang — inilah yang disebut *heisenbug*: menghilang begitu diamati.

Jadi program bisa lulus pengujian, berjalan berbulan-bulan, lalu salah tepat pada hari beban puncak.

Perhatikan bahwa masalahnya **bukan pada kecepatan atau jumlah thread**, melainkan pada **adanya data yang dibagi dan diubah**. Kalau setiap thread hanya menyentuh datanya sendiri, tidak ada race condition sama sekali — berapa pun jumlah thread-nya.

Itulah kenapa salah satu penyelesaian terbaik justru **bukan** menambah kunci, melainkan **menghilangkan data bersama**: beri tiap thread penghitung sendiri, lalu jumlahkan semuanya di akhir. Tidak ada kunci, tidak ada penungguan, dan hasilnya selalu benar.
`
    },
    {
      bahasa: 'c',
      kode: 'pthread_mutex_t kunci = PTHREAD_MUTEX_INITIALIZER;\n\n/* SALAH: critical section terlalu lebar */\nvoid* buruk(void* arg) {\n    pthread_mutex_lock(&kunci);\n    hitung_berat();        /* tidak menyentuh data bersama! */\n    counter++;\n    tulis_log();           /* juga tidak perlu dikunci */\n    pthread_mutex_unlock(&kunci);\n    return NULL;\n}\n\n/* BENAR: kunci hanya di sekitar data bersama */\nvoid* baik(void* arg) {\n    hitung_berat();\n    pthread_mutex_lock(&kunci);\n    counter++;             /* HANYA ini yang perlu dilindungi */\n    pthread_mutex_unlock(&kunci);\n    tulis_log();\n    return NULL;\n}',
      penjelasan: `
Kedua versi ini **sama-sama benar** hasilnya — tidak ada race condition di keduanya. Tetapi yang pertama membuang hampir seluruh manfaat memakai thread.

Bayangkan \`hitung_berat()\` memakan 100 milidetik dan \`counter++\` memakan sepersejuta detik. Pada versi **buruk**, seluruh 100 milidetik itu berada di dalam kunci — sehingga thread lain **menunggu** sepanjang itu.

Akibatnya: dengan delapan thread di delapan inti, hanya **satu** yang benar-benar bekerja pada satu waktu. Programnya kembali berjalan **berurutan**, dan kamu menanggung seluruh kerumitan thread tanpa mendapat kecepatannya. Kadang malah **lebih lambat** daripada versi satu thread, karena masih menanggung biaya penungguan dan context switch.

Pada versi **baik**, kunci hanya menutup satu baris. Kedelapan thread bisa mengerjakan \`hitung_berat()\` **benar-benar bersamaan**, dan hanya berebut selama sepersejuta detik.

Ini pola yang layak dihafal: **kerjakan yang berat di luar kunci, kunci hanya saat menyentuh data bersama.**

Ada satu bahaya lain yang tidak terlihat di sini: **jangan pernah memanggil fungsi yang tidak kamu kenali dari dalam critical section.** Kalau ternyata fungsi itu juga mencoba mengunci kunci yang sama, kamu mendapat **deadlock dengan diri sendiri** — thread itu menunggu kunci yang dipegangnya sendiri, selamanya.

Dan yang paling sering terjadi: **lupa melepas kunci** pada salah satu jalur keluar. Kalau ada \`return\` di tengah critical section tanpa \`unlock\`, kunci itu terkunci selamanya, dan **semua thread lain menggantung** — bukan cuma yang sekarang, tetapi selamanya sampai program dimatikan.
`
    }
  ],

  kode: {
    c: String.raw`/* ============================================
   Race condition dan tiga cara mengatasinya
   Kompilasi: gcc program.c -o program -lpthread
   ============================================ */
#include <stdio.h>
#include <pthread.h>

#define JUMLAH_THREAD 4
#define PUTARAN       100000

/* ---------- 1. TANPA pengaman: race condition ---------- */
long counter_rusak = 0;

void* tanpa_kunci(void* arg) {
    for (int i = 0; i < PUTARAN; i++) {
        counter_rusak++;          /* baca-tambah-tulis, bisa disela */
    }
    return NULL;
}

/* ---------- 2. DENGAN mutex: benar tapi ada biaya ---------- */
long counter_mutex = 0;
pthread_mutex_t kunci = PTHREAD_MUTEX_INITIALIZER;

void* dengan_kunci(void* arg) {
    for (int i = 0; i < PUTARAN; i++) {
        pthread_mutex_lock(&kunci);
        counter_mutex++;          /* critical section: SESEMPIT mungkin */
        pthread_mutex_unlock(&kunci);
    }
    return NULL;
}

/* ---------- 3. TANPA data bersama: tak perlu kunci ---------- */
long hasil_lokal[JUMLAH_THREAD];

void* tanpa_berbagi(void* arg) {
    int id = *(int*)arg;
    long lokal = 0;               /* milik thread ini sendiri */
    for (int i = 0; i < PUTARAN; i++) {
        lokal++;                  /* tidak ada yang berebut */
    }
    hasil_lokal[id] = lokal;      /* tulis sekali, ke slot sendiri */
    return NULL;
}

void jalankan(void* (*fungsi)(void*), const char* nama) {
    pthread_t t[JUMLAH_THREAD];
    int id[JUMLAH_THREAD];

    for (int i = 0; i < JUMLAH_THREAD; i++) {
        id[i] = i;
        pthread_create(&t[i], NULL, fungsi, &id[i]);
    }
    for (int i = 0; i < JUMLAH_THREAD; i++) {
        pthread_join(t[i], NULL);
    }
    printf("  %s selesai\n", nama);
}

int main(void) {
    long harusnya = (long)JUMLAH_THREAD * PUTARAN;
    printf("%d thread x %d putaran, seharusnya = %ld\n\n",
           JUMLAH_THREAD, PUTARAN, harusnya);

    jalankan(tanpa_kunci, "tanpa kunci ");
    printf("  hasil = %ld   %s\n\n", counter_rusak,
           counter_rusak == harusnya ? "(kebetulan benar)" : "<- SALAH");

    jalankan(dengan_kunci, "dengan mutex");
    printf("  hasil = %ld   %s\n\n", counter_mutex,
           counter_mutex == harusnya ? "<- benar" : "<- SALAH");

    jalankan(tanpa_berbagi, "tanpa berbagi");
    long total = 0;
    for (int i = 0; i < JUMLAH_THREAD; i++) total += hasil_lokal[i];
    printf("  hasil = %ld   %s\n\n", total,
           total == harusnya ? "<- benar, TANPA kunci sama sekali" : "<- SALAH");

    printf("Pelajarannya: cara terbaik mengatasi race condition\n");
    printf("sering bukan menambah kunci, melainkan MENGHILANGKAN\n");
    printf("data bersama sehingga tidak ada yang perlu diperebutkan.\n");
    return 0;
}`
  },

  output: `4 thread x 100000 putaran, seharusnya = 400000

  tanpa kunci  selesai
  hasil = 153277   <- SALAH  (angkanya BERBEDA tiap dijalankan)

  dengan mutex selesai
  hasil = 400000   <- benar

  tanpa berbagi selesai
  hasil = 400000   <- benar, TANPA kunci sama sekali

Pelajarannya: cara terbaik mengatasi race condition
sering bukan menambah kunci, melainkan MENGHILANGKAN
data bersama sehingga tidak ada yang perlu diperebutkan.`,

  proyek: [
    {
      nama: 'UAS Sistem Operasi, replica set MongoDB di dua VM Ubuntu',
      isi: `Replica set di UAS kami berisi tepat dua anggota, \`rs0\` dengan satu primary dan satu secondary. Primary berperan seperti pemegang mutex: hanya dia yang boleh menerima tulisan. Untuk menjadi primary, sebuah anggota butuh suara **mayoritas, yaitu lebih dari separuh**. Dari dua anggota, mayoritasnya adalah dua.

Akibatnya, kalau salah satu VM dimatikan, anggota yang tersisa hanya punya satu suara. Ia turun menjadi secondary dan **menolak semua tulisan**, termasuk kalau yang mati justru secondary. Ini disengaja. Kalau masing-masing VM boleh mengangkat dirinya sendiri saat jaringan terputus, bisa ada dua primary yang menulis data berbeda (split brain). Solusi yang dianjurkan MongoDB adalah tiga anggota, atau dua anggota data ditambah satu arbiter.

Ada dua hal lain yang berkaitan dengan sinkronisasi:

- Replikasi berjalan **asinkron**. Langkah 7 di laporan membaca data dari secondary dengan \`rs.secondaryOk()\`. Data yang baru ditulis bisa saja belum terlihat di sana untuk sesaat.
- Di MongoDB 4.4, write concern bawaannya adalah \`w:1\`. Artinya klien Java sudah mendapat jawaban "berhasil" begitu primary mencatat, sebelum data disalin. Kalau primary mati di celah itu, tulisan tersebut bisa dibatalkan (rollback). Opsi \`w: "majority"\` menunggu sampai mayoritas anggota menyimpannya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira operasi seperti counter++ bersifat atomik karena hanya satu baris.',
      kenapa: 'Satu baris kode bisa menjadi beberapa instruksi mesin: baca, tambah, tulis. Thread lain bisa menyela di antaranya, sehingga satu penambahan hilang. Panjang baris kode sama sekali tidak menentukan keatomikannya, dan ini sumber race condition yang paling sering luput.',
      benar: 'Anggap setiap operasi pada data bersama tidak atomik kecuali dijamin sebaliknya. Lindungi dengan mutex, atau pakai tipe atomik yang disediakan bahasa.'
    },
    {
      salah: 'Menyimpulkan tidak ada race condition karena program sudah dijalankan berkali-kali dan hasilnya benar.',
      kenapa: 'Race condition bergantung pada urutan kebetulan, sehingga bisa benar seribu kali lalu salah sekali. Beban ringan, mesin berinti sedikit, atau penambahan printf untuk memeriksa justru mengubah waktunya sehingga bug menghilang. Program bisa lulus pengujian lalu gagal tepat pada beban puncak.',
      benar: 'Periksa dengan menalar kodenya, bukan dengan mencoba. Kalau ada data bersama yang diubah tanpa pengaman, race condition itu ada meski belum pernah terlihat.'
    },
    {
      salah: 'Mengunci seluruh badan fungsi alih-alih hanya bagian yang menyentuh data bersama.',
      kenapa: 'Pekerjaan berat yang sebenarnya tidak perlu dilindungi ikut masuk ke dalam kunci, sehingga thread lain menunggu sepanjang itu. Programnya kembali berjalan berurutan meski punya banyak inti, dan kadang malah lebih lambat daripada versi satu thread karena masih menanggung biaya penungguan.',
      benar: 'Kerjakan yang berat di luar kunci. Kunci tepat sebelum menyentuh data bersama, lepas segera sesudahnya.'
    },
    {
      salah: 'Lupa melepas mutex pada salah satu jalur keluar fungsi.',
      kenapa: 'Kalau ada return di tengah critical section tanpa unlock, kunci itu terkunci selamanya. Seluruh thread lain yang membutuhkannya menggantung bukan cuma sesaat, melainkan sampai program dimatikan. Gejalanya berupa program yang membeku tanpa pesan kesalahan apa pun.',
      benar: 'Pastikan setiap jalur keluar melepas kunci. Kalau memungkinkan, pakai mekanisme yang melepas otomatis seperti with statement di Python atau lock_guard di C++.'
    },
    {
      salah: 'Menganggap menambah kunci selalu jalan keluar terbaik untuk data bersama.',
      kenapa: 'Kunci menambah penungguan, overhead, dan mengurangi paralelisme. Sering kali persoalannya bisa dihilangkan sepenuhnya dengan memberi tiap thread datanya sendiri lalu menggabungkan hasilnya di akhir, sehingga tidak ada yang perlu diperebutkan sama sekali.',
      benar: 'Pertimbangkan dulu apakah data bersamanya benar-benar perlu dibagi. Menghilangkan perebutan selalu lebih baik daripada mengatur perebutan.'
    }
  ],

  analogi: `Bayangkan papan tulis di ruang rapat, bertuliskan jumlah stok: **5**.

Dua petugas masuk hampir bersamaan, keduanya baru menerima satu barang.

- Petugas A **melihat** papan: 5. Dia berbalik mengambil spidol.
- Petugas B **melihat** papan: masih 5, karena A belum menulis.
- A menulis **6**.
- B menulis **6**, menimpa tulisan A.

Satu barang **hilang dari catatan**. Bukan karena ada yang malas atau salah hitung — keduanya bekerja dengan benar. Yang salah adalah **tidak ada aturan siapa boleh menulis kapan**.

**Mutex** adalah **satu spidol tunggal**. Siapa yang mau menulis harus memegang spidolnya, dan yang lain menunggu. Sederhana, dan menyelesaikan masalah sepenuhnya.

**Semaphore** adalah **tiga spidol**. Tiga orang boleh menulis bersamaan, orang keempat menunggu. Gunanya untuk sumber daya yang jumlahnya memang terbatas tapi lebih dari satu.

Sekarang soal **critical section yang terlalu lebar**. Bayangkan petugas yang mengambil spidol, lalu **menghitung ulang seluruh gudang selama dua jam** sambil tetap memegang spidol, baru menulis satu angka. Selama dua jam itu **tidak ada seorang pun yang boleh menulis**, padahal spidolnya hanya dibutuhkan sepuluh detik terakhir.

Yang benar: hitung gudangnya dulu, **baru** ambil spidol, tulis, letakkan.

Dan **lupa meletakkan spidol**? Itu petugas yang menulis lalu **membawa spidolnya pulang**. Besok tidak ada yang bisa menulis apa-apa, dan tidak ada yang tahu kenapa.

Terakhir, jalan keluar yang paling elegan: **beri setiap petugas papan tulisnya sendiri**, lalu jumlahkan semua papan di akhir hari. Tidak perlu spidol bersama, tidak ada yang menunggu, dan tidak mungkin ada yang hilang.`,

  latihan: [
    'Jelaskan kenapa counter++ tidak atomik, dan tunjukkan urutan penyelaan yang membuat satu penambahan hilang.',
    'Sebutkan tiga syarat yang harus dipenuhi penyelesaian critical section, dan jelaskan apa yang terjadi kalau bounded waiting dilanggar.',
    'Tuliskan program C dengan empat thread yang masing-masing menaikkan satu variabel bersama 100.000 kali. Jalankan tanpa mutex, catat hasilnya, lalu tambahkan mutex dan bandingkan.',
    'Jelaskan perbedaan mutex dan semaphore, lalu beri satu contoh keadaan yang lebih tepat memakai semaphore.',
    'Diberikan fungsi yang mengunci mutex, memanggil perhitungan berat, menaikkan penghitung, lalu melepas kunci. Tulis ulang supaya paralelismenya tidak hilang, dan jelaskan perbaikannya.',
    'Jelaskan kenapa memberi tiap thread penghitung sendiri lalu menjumlahkannya di akhir bisa lebih baik daripada memakai mutex. Sebutkan juga kapan cara ini tidak bisa dipakai.'
  ],
  kunci: [
    {
      petunjuk: 'Pecah menjadi baca, tambah, tulis. Lalu selipkan thread lain di antara baca dan tulis.',
      jawab: `\`counter++\` terdiri dari tiga langkah: baca dari memori, tambah di register, tulis kembali. Misalkan nilainya 5:

| Waktu | Thread A | Thread B | Isi memori |
|---|---|---|---|
| 1 | baca 5 | | 5 |
| 2 | | baca 5 | 5 |
| 3 | tulis 6 | | 6 |
| 4 | | tulis 6 | 6 |

Dua kali ditambah, tetapi hasilnya 6, bukan 7. B memakai nilai yang sudah usang.`
    },
    {
      petunjuk: 'Tiga syaratnya: hanya satu di dalam, tidak macet, dan ada batas menunggu.',
      jawab: `1. **Mutual exclusion**: paling banyak satu thread di dalam.
2. **Progress**: kalau di dalam kosong dan ada yang ingin masuk, salah satunya harus bisa masuk.
3. **Bounded waiting**: ada batas berapa kali thread lain boleh mendahului.

Kalau **bounded waiting** dilanggar, terjadi **starvation**. Programnya tetap berjalan dan datanya tetap benar, tetapi satu thread yang sial bisa terus didahului dan tidak pernah masuk.`
    },
    {
      petunjuk: `Tambahkan \`volatile\` di versi tanpa mutex, supaya compiler tidak meringkas seluruh perulangannya.`,
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <pthread.h>
#define N 100000

volatile long tanpa = 0;
long dengan = 0;
pthread_mutex_t kunci = PTHREAD_MUTEX_INITIALIZER;

void *polos(void *arg) {
    (void)arg;
    for (int i = 0; i < N; i++) tanpa++;
    return NULL;
}

void *terkunci(void *arg) {
    (void)arg;
    for (int i = 0; i < N; i++) {
        pthread_mutex_lock(&kunci);
        dengan++;
        pthread_mutex_unlock(&kunci);
    }
    return NULL;
}

void empat(void *(*fungsi)(void *)) {
    pthread_t t[4];
    for (int i = 0; i < 4; i++) pthread_create(&t[i], NULL, fungsi, NULL);
    for (int i = 0; i < 4; i++) pthread_join(t[i], NULL);
}

int main(void) {
    empat(polos);
    empat(terkunci);
    printf("seharusnya : %d\\n", 4 * N);
    printf("tanpa mutex: %ld %s\\n", tanpa, tanpa == 4 * N ? "(kebetulan benar)" : "(kurang)");
    printf("dengan mutex: %ld\\n", dengan);
    return 0;
}`,
      keluaran: `seharusnya : 400000
tanpa mutex: 188916 (kurang)
dengan mutex: 400000`,
      berubah: 'tanpa mutex: .*',
      catatan: `Angka tanpa mutex berubah setiap kali dijalankan. Angka dengan mutex selalu 400000.

\`volatile\` di sini hanya memaksa setiap penambahan benar-benar menyentuh memori. Ia **tidak** membuat penambahannya aman. Tanpa \`volatile\`, compiler boleh mengganti seluruh perulangan dengan satu penambahan besar, sehingga kesalahannya jarang terlihat walaupun tetap ada.`
    },
    {
      petunjuk: 'Berapa thread yang boleh masuk bersamaan, dan siapa yang boleh melepas?',
      jawab: `| Hal | Mutex | Semaphore |
|---|---|---|
| Yang boleh masuk | satu | sebanyak hitungannya |
| Pemilik | ada, hanya pengunci yang boleh melepas | tidak ada, thread lain boleh memberi sinyal |
| Kegunaan | melindungi data | membatasi jumlah, atau memberi tanda |

Contoh yang lebih tepat memakai semaphore: kolam koneksi basis data berisi **5** koneksi. Semaphore dimulai dari 5, dan thread keenam menunggu sampai ada yang mengembalikan.

Contoh lain: produsen memberi tanda kepada konsumen bahwa ada barang baru. Yang memberi tanda dan yang menunggu adalah thread yang berbeda, jadi mutex tidak cocok.`
    },
    {
      petunjuk: 'Tanyakan: baris mana yang benar-benar menyentuh data bersama?',
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <pthread.h>

long total = 0;
pthread_mutex_t kunci = PTHREAD_MUTEX_INITIALIZER;

long hitung_berat(long n) {          /* hanya memakai data sendiri */
    long s = 0;
    for (long i = 1; i <= n; i++) s += i % 7;
    return s;
}

void *kerja(void *arg) {
    long hasil = hitung_berat(*(long *)arg);   /* di LUAR kunci */
    pthread_mutex_lock(&kunci);
    total += hasil;                            /* hanya ini yang bersama */
    pthread_mutex_unlock(&kunci);
    return NULL;
}

int main(void) {
    pthread_t t[4];
    long n = 1000000, urut = 0;
    for (int i = 0; i < 4; i++) urut += hitung_berat(n);
    for (int i = 0; i < 4; i++) pthread_create(&t[i], NULL, kerja, &n);
    for (int i = 0; i < 4; i++) pthread_join(t[i], NULL);
    printf("berurutan %ld, empat thread %ld\\n", urut, total);
    return 0;
}`,
      keluaran: 'berurutan 11999992, empat thread 11999992',
      catatan: `Kalau perhitungannya berada di dalam kunci, hanya satu thread yang bisa menghitung pada satu waktu. Empat thread menjadi sama lambatnya dengan satu.

Syaratnya, perhitungan itu tidak membaca data bersama. Kalau membaca, salin dulu datanya di dalam kunci, lepas kuncinya, baru hitung.`
    },
    {
      petunjuk: 'Berapa kali kuncinya diperebutkan di masing-masing cara?',
      jawab: `Dengan mutex, 400.000 penambahan berarti 400.000 kali mengunci dan melepas, sambil saling menunggu. Dengan penghitung sendiri, tidak ada yang diperebutkan sama sekali. Penjumlahannya cukup sekali di akhir, setelah semua thread selesai.

**Tidak bisa dipakai** kalau:

- nilai gabungannya dibutuhkan **saat masih berjalan**, misalnya "berhenti kalau totalnya sudah 1.000" atau sisa stok barang
- operasinya bergantung pada urutan, sehingga potongan hasilnya tidak bisa digabung belakangan

Satu jebakan: kalau penghitung tiap thread bersebelahan di array, semuanya berada di satu baris cache yang terus berpindah antarinti (*false sharing*). Jalan keluarnya, hitung di variabel lokal lalu tulis ke array sekali saja.`
    }
  ]
});

TOPICS.push({
  id: 'so-ipc',
  judul: 'Komunikasi Antarproses (IPC)',
  kategori: 'sistem-operasi',
  tag: [
    'IPC',
    'pipe',
    'named pipe',
    'shared memory',
    'message queue',
    'socket',
    'sinyal',
    'komunikasi antarproses'
  ],
  ringkas: 'Cara dua proses yang memorinya terpisah saling bertukar data: pipa, memori bersama, pesan, dan soket.',
  fungsi: `**Proses sengaja dipisahkan supaya aman. IPC adalah jembatan resmi di antara mereka.**

Terpakai di:

- **Tanda pipa di terminal** — \`cat log.txt | grep galat | wc -l\` adalah tiga proses yang disambung
- **Browser** — tiap tab bisa menjadi proses sendiri dan melapor ke proses utama
- **Aplikasi dan basis datanya** — keduanya proses berbeda yang berbicara lewat soket
- **Python** — \`multiprocessing\` memakai semua cara di halaman ini`,
  feynman: {
    inti: `Dua orang bekerja di dua kamar yang terkunci. Bagaimana mereka bertukar informasi?

**Pipa**: ada selang di dinding. Yang satu memasukkan kelereng, yang lain menerimanya dengan urutan yang sama. Satu arah.

**Memori bersama**: dinding di antara mereka diberi jendela dengan satu papan tulis. Keduanya bisa membaca dan menulis langsung. Sangat cepat, tetapi kalau menulis bersamaan hasilnya berantakan. Mereka perlu aturan giliran.

**Pesan**: ada kotak surat. Setiap surat utuh, tidak tercampur dengan surat lain.

**Soket**: telepon. Lebih repot dipasang, tetapi lawan bicaranya boleh berada di gedung lain.

**Sinyal**: mengetuk dinding. Tidak membawa isi, hanya "hei, perhatikan".`,
    istilah: [
      {
        awam: 'selang satu arah',
        teknis: 'pipe'
      },
      {
        awam: 'selang yang punya nama',
        teknis: 'named pipe (FIFO)'
      },
      {
        awam: 'papan tulis di jendela',
        teknis: 'shared memory'
      },
      {
        awam: 'aturan giliran memakai papan',
        teknis: 'semaphore atau mutex'
      },
      {
        awam: 'kotak surat',
        teknis: 'message queue'
      },
      {
        awam: 'telepon',
        teknis: 'socket'
      },
      {
        awam: 'mengetuk dinding',
        teknis: 'sinyal'
      }
    ],
    uji: [
      'Kenapa memori bersama paling cepat, dan apa harganya?',
      'Kenapa pembaca pipa bisa menunggu selamanya kalau penulisnya lupa menutup ujungnya?',
      'Cara mana yang tetap bisa dipakai kalau kedua proses berada di komputer berbeda?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menyambung dua proses dengan pipa, memori bersama, dan soket, lalu memilih yang cocok.',
    alat: [
      'Python 3',
      'Terminal Linux atau Git Bash'
    ],
    langkah: [
      {
        judul: 'Mulai dari pipa di terminal',
        isi: `Jalankan \`printf 'b\\na\\nb\\n' | sort | uniq -c\`. Ada tiga proses yang berjalan bersamaan.`
      },
      {
        judul: 'Buat pipa dari program',
        isi: 'Jalankan proses anak, kirim beberapa baris ke masukannya, tutup, lalu baca hasilnya.'
      },
      {
        judul: 'Coba memori bersama',
        isi: 'Buat satu blok memori, lalu biarkan empat proses menambah angka yang sama.'
      },
      {
        judul: 'Lepaskan kuncinya',
        isi: 'Hapus `with kunci` dan jalankan beberapa kali. Hasilnya bisa kurang, dan bisa berbeda tiap kali.'
      },
      {
        judul: 'Pakai antrean pesan',
        isi: 'Kirim pekerjaan lewat Queue, terima hasilnya lewat Queue yang lain.'
      },
      {
        judul: 'Pakai soket',
        isi: 'Buat server kecil di 127.0.0.1 dan hubungi dari proses lain.'
      }
    ],
    cek: [
      'Proses anak berhenti sendiri setelah pipanya ditutup',
      'Hasil penjumlahan di memori bersama selalu tepat saat memakai kunci',
      'Kamu bisa menyebut satu kelebihan dan kekurangan tiap cara'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Dua model besar**

| Hal | Memori bersama | Pertukaran pesan |
|---|---|---|
| Cara kerja | halaman memori yang sama dipetakan ke dua proses | data disalin lewat kernel |
| Peran kernel | hanya saat menyiapkan | setiap kali mengirim |
| Kecepatan | tertinggi untuk data besar | ada biaya menyalin |
| Sinkronisasi | **harus diatur sendiri** | sudah termasuk |
| Beda komputer | tidak bisa | bisa, lewat soket |

**Perbandingan cara**

| Cara | Arah | Batas pesan | Hubungan proses |
|---|---|---|---|
| Pipe | satu arah | tidak ada, berupa aliran byte | biasanya induk dan anak |
| Named pipe | satu arah di UNIX | tidak ada | siapa saja yang tahu namanya |
| Message queue | dua arah | ada, tiap pesan utuh | siapa saja yang berhak |
| Shared memory | bebas | tidak ada | siapa saja yang berhak |
| Socket | dua arah | TCP tidak ada, UDP ada | boleh beda komputer |
| Sinyal | satu arah | hanya nomor | proses yang diizinkan |

**Perilaku pipa yang wajib dihafal**

- Pipa punya penyangga terbatas. Kalau **penuh**, penulis menunggu.
- Kalau **kosong**, pembaca menunggu.
- Pembaca menerima tanda akhir (EOF) hanya setelah **semua** ujung tulisnya ditutup.
- Menulis ke pipa yang pembacanya sudah pergi menghasilkan galat. Di UNIX, prosesnya mendapat sinyal \`SIGPIPE\`.

**Pesan: menunggu atau tidak?**

| Jenis | Pengirim | Penerima |
|---|---|---|
| Blocking (sinkron) | menunggu sampai diterima | menunggu sampai ada pesan |
| Non-blocking (asinkron) | langsung lanjut | mendapat pesan atau "belum ada" |

Kalau pengirim dan penerima sama-sama menunggu, keduanya bertemu di satu titik. Itu disebut *rendezvous*.

**Alamat pesan**

- **Langsung**: menyebut prosesnya, misalnya kirim ke P.
- **Tidak langsung**: lewat kotak surat. Beberapa proses bisa memakai kotak yang sama.

**Sinyal yang sering ditemui**

| Sinyal | Arti | Bisa ditangkap? |
|---|---|---|
| SIGINT (2) | Ctrl+C | ya |
| SIGTERM (15) | tolong berhenti | ya |
| SIGKILL (9) | dihentikan paksa | **tidak** |
| SIGCHLD | proses anak selesai | ya |
| SIGSEGV (11) | akses memori yang salah | ya, tetapi biasanya program berhenti |`,
  logicSyntax: [
    {
      bahasa: 'bash',
      kode: String.raw`printf 'galat disk\ninfo masuk\ngalat jaringan\ninfo keluar\n' > log.txt
grep galat log.txt | sort | head -n 1
echo "jumlah galat: $(grep -c galat log.txt)"`,
      penjelasan: `Tanda \`|\` membuat keluaran proses kiri menjadi masukan proses kanan. Ketiga proses itu berjalan **bersamaan**, tidak bergantian.

Karena bersamaan, \`head -n 1\` bisa selesai lebih dulu. \`sort\` yang masih menulis akan diberi tahu bahwa pembacanya sudah pergi, lalu ikut berhenti. Itulah sebabnya \`perintah_panjang | head\` cepat selesai.`
    },
    {
      bahasa: 'python',
      kode: `import signal, time

def tangani(nomor, _):
    print("menerima", signal.Signals(nomor).name, "- merapikan dulu, baru berhenti")

signal.signal(signal.SIGTERM, tangani)
signal.raise_signal(signal.SIGTERM)
print("program masih hidup, karena sinyalnya ditangkap")`,
      penjelasan: `SIGTERM adalah permintaan. Program boleh menangkapnya untuk menyimpan data dan menutup koneksi.

SIGKILL tidak bisa ditangkap, jadi program tidak sempat merapikan apa pun. Karena itu urutannya selalu \`kill\` dulu, tunggu sebentar, baru \`kill -9\`.

Di dalam penangan sinyal, lakukan sesedikit mungkin. Sinyal bisa datang saat program sedang berada di tengah pekerjaan lain.`
    }
  ],
  kode: {
    python: String.raw`import socket, struct, subprocess, sys, threading
from multiprocessing import Lock, Process, Queue
from multiprocessing.shared_memory import SharedMemory

def penambah(nama, kunci, kali):
    m = SharedMemory(name=nama)
    for _ in range(kali):
        with kunci:                                   # tanpa ini hasilnya bisa kurang
            n = struct.unpack_from("q", m.buf)[0]
            struct.pack_into("q", m.buf, 0, n + 1)
    m.close()

def pekerja(tugas, hasil):
    while (n := tugas.get()) is not None:             # None = tidak ada pekerjaan lagi
        hasil.put((n, n * n))

def main():
    # 1. Pipa: induk mengirim ke masukan anak, lalu membaca keluarannya
    anak = subprocess.Popen(
        [sys.executable, "-c", "import sys; print(sum(int(b) for b in sys.stdin))"],
        stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True)
    for n in (10, 20, 30):
        anak.stdin.write(f"{n}\n")
    anak.stdin.close()                                # EOF: tanpa ini anak menunggu terus
    print("pipa          :", anak.stdout.read().strip())
    anak.wait()

    # 2. Memori bersama: empat proses menambah angka yang sama
    m = SharedMemory(create=True, size=8)
    struct.pack_into("q", m.buf, 0, 0)
    kunci = Lock()
    p = [Process(target=penambah, args=(m.name, kunci, 500)) for _ in range(4)]
    for x in p: x.start()
    for x in p: x.join()
    print("memori bersama:", struct.unpack_from("q", m.buf)[0], "dari 4 x 500")
    m.close(); m.unlink()

    # 3. Antrean pesan: pekerjaan dibagi ke dua proses
    tugas, hasil = Queue(), Queue()
    p = [Process(target=pekerja, args=(tugas, hasil)) for _ in range(2)]
    for x in p: x.start()
    for n in range(1, 6): tugas.put(n)
    for _ in p: tugas.put(None)
    print("antrean pesan :", sorted(hasil.get() for _ in range(5)))
    for x in p: x.join()

    # 4. Soket: aliran byte, tanpa batas pesan
    s = socket.create_server(("127.0.0.1", 0))
    def layani():
        c, _ = s.accept()
        with c:
            data = b""
            while bagian := c.recv(4): data += bagian
            c.sendall(data.upper())
    t = threading.Thread(target=layani); t.start()
    with socket.create_connection(s.getsockname()) as c:
        c.sendall(b"halo "); c.sendall(b"dari klien")
        c.shutdown(socket.SHUT_WR)                    # selesai mengirim, masih mau menerima
        balasan = b""
        while bagian := c.recv(1024): balasan += bagian
    t.join(); s.close()
    print("soket         :", balasan.decode())

if __name__ == "__main__":
    main()`
  },
  output: `pipa          : 60
memori bersama: 2000 dari 4 x 500
antrean pesan : [(1, 1), (2, 4), (3, 9), (4, 16), (5, 25)]
soket         : HALO DARI KLIEN`,
  proyek: [
    {
      nama: 'Program C dan MongoDB di mesin lain (UTS Praktikum Sistem Operasi)',
      isi: `Di UTS, aku memasang MongoDB di Ubuntu dalam mesin virtual, lalu menulis program C di laptop untuk memasukkan dan menampilkan data dari sana. Dua hal harus diubah dulu: jaringannya menjadi **bridge**, dan \`bindIp\` di pengaturan MongoDB.

Itu IPC juga. Programku dan MongoDB adalah dua proses, hanya saja beda sistem operasi. Pipa dan memori bersama tidak mungkin dipakai, karena keduanya butuh kernel yang sama. Tinggal soket. Pengaturan \`bindIp\` menentukan dari alamat mana saja MongoDB mau mengangkat telepon. Bawaannya hanya 127.0.0.1, yaitu proses di mesin yang sama.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Lupa menutup ujung tulis pipa.',
      kenapa: 'Pembaca menunggu EOF yang tidak pernah datang, lalu programnya diam tanpa galat.',
      benar: 'Tutup setiap ujung yang tidak dipakai, di induk maupun di anak.'
    },
    {
      salah: 'Memakai memori bersama tanpa kunci.',
      kenapa: 'Baca, tambah, lalu tulis bukan satu langkah. Dua proses bisa membaca angka yang sama, dan satu penambahan hilang.',
      benar: 'Lindungi dengan semaphore atau mutex yang bisa dipakai antarproses.'
    },
    {
      salah: 'Menganggap satu send di TCP sama dengan satu recv.',
      kenapa: 'TCP adalah aliran byte. Dua kiriman bisa diterima sekaligus, dan satu kiriman bisa datang terpotong.',
      benar: 'Tentukan sendiri batasnya: kirim panjangnya dulu, atau pakai tanda akhir baris.'
    },
    {
      salah: 'Menunggu anak selesai sebelum membaca keluarannya.',
      kenapa: 'Kalau keluarannya lebih besar dari penyangga pipa, anak berhenti menunggu ruang, sedangkan induk menunggu anak. Keduanya macet.',
      benar: 'Baca dulu sampai habis, baru wait. Di Python, pakai communicate().'
    }
  ],
  analogi: `Dapur dan ruang makan restoran.

**Pipa** adalah ban berjalan: piring keluar sesuai urutan masuk, satu arah. Kalau ban penuh, koki berhenti sampai ada yang mengambil.
**Memori bersama** adalah meja saji yang bisa dijangkau dari dua sisi. Paling cepat, tetapi dua tangan bisa bertabrakan.
**Antrean pesan** adalah kertas pesanan di penjepit: satu kertas satu pesanan, tidak pernah tercampur.
**Soket** adalah layanan pesan antar: restorannya boleh di kota lain.`,
  latihan: [
    'Tulis perintah satu baris untuk menampilkan tiga kata yang paling sering muncul di sebuah berkas. Berapa proses yang berjalan?',
    'Pilih cara IPC untuk: mengirim gambar 4K 60 kali per detik ke proses lain di komputer yang sama, chat antarkomputer, membagi pekerjaan ke 8 proses, meminta server membaca ulang pengaturannya. Beri alasan.',
    'Buat protokol sederhana di atas soket TCP: setiap pesan didahului panjangnya, 4 byte. Buktikan dua pesan yang dikirim berdekatan tidak tercampur.',
    'Dua proses masing-masing punya pipa ke yang lain. Keduanya menulis 1 MB dulu, baru membaca. Kenapa bisa macet?',
    'Kenapa proses anak yang sudah selesai tetap harus di-wait oleh induknya?'
  ],
  kunci: [
    {
      petunjuk: 'Pecah menjadi satu kata per baris, urutkan, hitung yang sama, lalu urutkan lagi menurut jumlahnya.',
      bahasa: 'bash',
      kode: `printf 'kopi teh kopi susu\\nteh kopi air\\n' > kata.txt
tr -s ' ' '\\n' < kata.txt | sort | uniq -c | sort -k1,1nr -k2 | head -n 3`,
      keluaran: `      3 kopi
      2 teh
      1 air`,
      catatan: `Ada **lima** proses yang berjalan bersamaan: \`tr\`, \`sort\`, \`uniq\`, \`sort\`, dan \`head\`.

\`sort\` pertama wajib ada, karena \`uniq\` hanya menggabungkan baris kembar yang **bersebelahan**.`
    },
    {
      petunjuk: 'Tanyakan tiga hal: sebesar apa datanya, beda komputer atau tidak, dan perlu isi atau hanya tanda?',
      jawab: `- **Gambar 4K, 60 kali per detik**: **shared memory**. Satu gambar tanpa kompresi sekitar 33 MB, jadi datanya hampir 2 GB per detik. Menyalinnya lewat kernel terlalu mahal. Tanda "gambar baru siap" dikirim lewat semaphore.
- **Chat antarkomputer**: **soket**. Cara lain tidak bisa menyeberang ke komputer lain.
- **Pekerjaan untuk 8 proses**: **message queue**. Tiap pesan satu pekerjaan, dan proses yang senggang mengambil berikutnya.
- **Membaca ulang pengaturan**: **sinyal**, biasanya SIGHUP. Tidak ada isi yang perlu dikirim.`
    },
    {
      petunjuk: `Satu \`recv\` belum tentu mengembalikan sebanyak yang diminta. Buat fungsi yang membaca sampai tepat n byte.`,
      bahasa: 'python',
      kode: `import socket, struct

def terima_tepat(s, n):
    data = b""
    while len(data) < n:
        bagian = s.recv(n - len(data))
        if not bagian: raise ConnectionError("terputus di tengah pesan")
        data += bagian
    return data

def kirim(s, pesan):
    s.sendall(struct.pack("!I", len(pesan)) + pesan)

def terima(s):
    return terima_tepat(s, struct.unpack("!I", terima_tepat(s, 4))[0])

a, b = socket.socketpair()
kirim(a, b"pesan pertama"); kirim(a, b""); kirim(a, b"kedua, lebih panjang")
print([terima(b).decode() for _ in range(3)])

a.sendall(b"satu"); a.sendall(b"dua")
print("tanpa protokol:", b.recv(100))
a.close(); b.close()`,
      keluaran: `['pesan pertama', '', 'kedua, lebih panjang']
tanpa protokol: b'satudua'`,
      catatan: `Baris terakhir menunjukkan masalahnya: tanpa panjang, dua kiriman bisa menempel menjadi satu.

\`!I\` berarti bilangan 4 byte dengan urutan jaringan, jadi hasilnya sama di semua komputer. Di program sungguhan, batasi juga panjang terbesarnya. Kalau tidak, lawan bicara bisa meminta kamu menyiapkan 4 GB.`
    },
    {
      petunjuk: 'Pipa punya penyangga terbatas. Di Linux biasanya 64 KB.',
      jawab: `Kedua proses menulis sampai penyangga pipanya penuh, lalu keduanya **berhenti menunggu ruang**. Ruang itu baru ada kalau pihak lain membaca, padahal pihak lain juga sedang menunggu. Ini deadlock: keempat syarat Coffman terpenuhi.

Kalau datanya hanya 1 KB, tidak pernah macet. Karena itu kesalahan ini lolos dari pengujian kecil.

Perbaikannya: satu pihak membaca dulu, atau pakai thread terpisah untuk membaca, atau pakai tulisan non-blocking.`
    },
    {
      petunjuk: 'Siapa yang menyimpan exit code anak setelah anaknya selesai?',
      jawab: `Setelah anak selesai, kernel tetap menyimpan PID dan exit code-nya, karena induk mungkin mau menanyakannya. Proses seperti itu disebut **zombie**. Ia tidak memakai CPU maupun memori program, tetapi tetap memakan satu tempat di tabel proses.

\`wait\` mengambil exit code itu dan membebaskan tempatnya. Server yang terus membuat anak tanpa \`wait\` lama-lama kehabisan PID.

Kalau induknya selesai duluan, anak diambil alih proses init, dan init yang memanggil \`wait\`.`
    }
  ]
});

TOPICS.push({
  id: 'so-deadlock',
  judul: 'Deadlock',
  kategori: 'sistem-operasi',
  tag: ['deadlock', 'Coffman', 'circular wait', 'mutex', 'starvation', 'pencegahan'],
  ringkas: 'Dua thread yang saling menunggu selamanya — dan empat syarat yang harus terpenuhi agar itu terjadi.',

  fungsi: `**Mengenali dan mencegah keadaan saat semua pihak saling menunggu selamanya.**

Terpakai di:

- **Program bermulti-thread** yang memakai lebih dari satu kunci
- **Basis data** — dua transaksi saling menunggu baris yang dikunci lawannya
- **Menelusuri program yang menggantung** tanpa memakai CPU sama sekali
- **Merancang urutan penguncian** pada sistem yang rumit

Gejalanya khas dan mudah dikenali: **program berhenti merespons tetapi pemakaian CPU-nya nol**.

Kalau CPU-nya penuh, itu perulangan tak berujung. Kalau nol, itu saling menunggu.

Pencegahan yang paling praktis dan hampir selalu berhasil: **selalu ambil kunci dalam urutan yang sama**.`,

  feynman: {
    inti: `Deadlock seperti **dua orang di lorong sempit yang sama-sama menunggu lawannya mundur**. Masing-masing memegang sesuatu yang dibutuhkan pihak lain, dan tidak ada yang mau melepas lebih dulu.

Deadlock tidak selalu muncul. Semuanya tergantung urutan kejadian. Jeda kecil seperti \`sleep(1)\` membuat urutan buruk itu **pasti** terjadi, sehingga cocok untuk demonstrasi. Tanpa jeda itu, bug-nya tetap ada, hanya **munculnya acak**, dan bug yang acak jauh lebih berbahaya karena bisa lolos saat diuji.`,
    istilah: [
      { awam: 'saling menunggu di lorong', teknis: 'deadlock' },
      { awam: 'memegang sambil meminta', teknis: 'hold and wait' },
      { awam: 'lingkaran tunggu', teknis: 'circular wait' },
      { awam: 'aturan "selalu ambil kunci A dulu"', teknis: 'lock ordering' },
      { awam: 'muncul atau tidaknya tergantung keberuntungan', teknis: 'nondeterminisme penjadwalan' }
    ],
    uji: [
      'Berapa kali dari 300 percobaan program deadlock tanpa sleep benar-benar macet?',
      'Kenapa versi perbaikan perlu diuji dengan sleep(1) yang tetap ada?',
      'Kenapa versi perbaikan dengan sleep(1) butuh sekitar dua detik?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa membuat deadlock dengan sengaja, mendeteksinya, dan mencegahnya dengan urutan penguncian yang konsisten.`,
    alat: [
      'Python 3 dengan `threading`',
      'Basis data untuk percobaan kedua'
    ],
    langkah: [
      { judul: 'Buat deadlock dengan sengaja',
        isi: `Buat dua kunci, A dan B. Lalu:

- thread pertama: ambil A, tidur sebentar, ambil B
- thread kedua: ambil B, tidur sebentar, ambil A

Jalankan. Programnya **menggantung selamanya**, dan CPU-nya nol.

Tidur sebentar itu penting — ia memastikan keduanya sempat mengambil kunci pertamanya.` },
      { judul: 'Kenali keempat syaratnya',
        isi: `Deadlock butuh **keempat** hal ini sekaligus:

- **mutual exclusion** — sumber daya tidak bisa dibagi
- **hold and wait** — memegang satu sambil menunggu yang lain
- **no preemption** — tidak bisa direbut paksa
- **circular wait** — ada lingkaran saling menunggu

Menghilangkan **satu saja** sudah cukup untuk mencegahnya.` },
      { judul: 'Cegah dengan urutan penguncian',
        isi: `Ubah kedua thread agar **sama-sama** mengambil A dulu, baru B.

Jalankan lagi. Sekarang tidak pernah deadlock.

Ini menghilangkan **circular wait**, dan merupakan cara pencegahan yang paling praktis: tetapkan urutan baku untuk semua kunci, dan patuhi di seluruh program.` },
      { judul: 'Pakai batas waktu sebagai jaring pengaman',
        isi: `\`kunci.acquire(timeout=2)\` mengembalikan \`False\` kalau gagal dalam dua detik.

Dengan begitu programmu **melapor** alih-alih menggantung diam-diam.

Ini bukan pengganti urutan penguncian, melainkan tambahan supaya kegagalannya terlihat.` },
      { judul: 'Coba deadlock di basis data',
        isi: `Buka dua terminal. Di masing-masing mulai transaksi, lalu:

- terminal pertama memperbarui baris 1, lalu baris 2
- terminal kedua memperbarui baris 2, lalu baris 1

Basis data akan **mendeteksinya** dan membatalkan salah satu dengan pesan deadlock.

Ini perbedaan penting: basis data punya pendeteksi, program biasa tidak.` },
      { judul: 'Kenali starvation sebagai masalah berbeda',
        isi: `Starvation berbeda dari deadlock: tidak ada yang saling menunggu, tetapi satu pihak **tidak pernah kebagian** karena selalu kalah prioritas.

Programnya tetap berjalan, hanya saja ada yang tidak pernah dilayani.

Solusinya **aging** — menaikkan prioritas yang sudah lama menunggu, yang kamu temui di topik penjadwalan.` }
    ],
    cek: [
      'Deadlock buatanmu membuat program menggantung dengan CPU nol persen',
      'Setelah urutan penguncian disamakan, ia tidak pernah deadlock lagi',
      'Basis datamu mendeteksi dan membatalkan salah satu transaksi saat deadlock'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
**Deadlock** adalah keadaan di mana dua proses atau lebih **saling menunggu sumber daya** yang dipegang satu sama lain, sehingga **tidak ada satu pun yang bisa maju**. Selamanya.

Perhatikan bahwa ini bukan program yang lambat, dan bukan program yang crash. Programnya **hidup tetapi tidak bergerak** — dan tidak ada pesan kesalahan apa pun.

**Empat syarat Coffman**

Deadlock hanya terjadi kalau **keempat** syarat ini terpenuhi **bersamaan**. Ini bahan ujian yang hampir pasti muncul:

- **Mutual exclusion** — sumber dayanya tidak bisa dipakai bersama; hanya satu pemegang pada satu waktu.
- **Hold and wait** — sebuah proses **memegang** satu sumber daya sambil **menunggu** yang lain.
- **No preemption** — sumber daya **tidak bisa diambil paksa**; harus dilepas sendiri oleh pemegangnya.
- **Circular wait** — ada **rantai melingkar** proses yang saling menunggu: A menunggu B, B menunggu A.

Kata **bersamaan** itu kuncinya. Karena keempatnya wajib, **mematahkan satu saja sudah cukup** untuk mencegah deadlock. Inilah dasar semua strategi pencegahan.

**Contoh dari praktikummu**

Berkas \`Deadlock.docx\` di folder kuliahmu memuat kasus paling klasik:

- **Thread 1** mengunci **mutexA**, lalu mencoba mengunci **mutexB**
- **Thread 2** mengunci **mutexB**, lalu mencoba mengunci **mutexA**

Kalau keduanya berhasil mengunci yang pertama sebelum meminta yang kedua, keduanya **menunggu selamanya**. Perhatikan bahwa \`sleep(1)\` di kode itu bukan hiasan — ia **memastikan** kedua thread sudah memegang kunci pertamanya sebelum meminta yang kedua, sehingga deadlock-nya **dijamin terjadi** setiap kali dijalankan.

Tanpa \`sleep\`, deadlock-nya hanya **kadang-kadang** muncul, tergantung keberuntungan penjadwalan.

**Tiga pendekatan menangani deadlock**

- **Pencegahan** (*prevention*) — rancang sistem supaya salah satu syarat Coffman **mustahil** terpenuhi.
- **Penghindaran** (*avoidance*) — periksa sebelum mengabulkan permintaan, apakah keadaan tetap aman. Algoritma bankir milik Dijkstra adalah contohnya.
- **Deteksi dan pemulihan** — biarkan deadlock terjadi, deteksi lewat graf tunggu, lalu pulihkan dengan mematikan salah satu proses.

Ada pendekatan keempat yang jujur: **abaikan saja.** Sistem operasi seperti Linux dan Windows sebagian besar memakai cara ini untuk mutex tingkat pengguna, dengan alasan deadlock jarang terjadi dan biaya pencegahannya lebih mahal daripada kerugiannya. Reboot dianggap lebih murah.

**Cara pencegahan yang paling praktis: urutan kunci**

Ini yang paling sering dipakai di dunia nyata, dan paling mudah diterapkan: **selalu kunci sumber daya dalam urutan yang sama** di seluruh program.

Kalau setiap thread selalu mengunci mutexA sebelum mutexB, **circular wait menjadi mustahil**. Tidak akan pernah ada yang memegang B sambil menunggu A.

**Deadlock bukan starvation**

Dua istilah yang sering tertukar:

- **Deadlock** — semua yang terlibat **tidak bergerak sama sekali**. Tidak ada yang maju.
- **Starvation** — prosesnya **bisa** jalan, tetapi terus-menerus **kalah prioritas** sehingga tidak pernah kebagian. Sistemnya maju, satu proses itu saja yang tertinggal.
`,

  logicSyntax: [
    {
      bahasa: 'c',
      kode: '/* Dari Deadlock.docx -- kasus klasik dua mutex bersilangan */\n\nvoid* thread_func1(void* arg) {\n    pthread_mutex_lock(&mutexA);      /* dapat A */\n    sleep(1);                         /* pastikan thread 2 dapat B */\n    pthread_mutex_lock(&mutexB);      /* MENUNGGU B selamanya */\n    ...\n}\n\nvoid* thread_func2(void* arg) {\n    pthread_mutex_lock(&mutexB);      /* dapat B */\n    sleep(1);\n    pthread_mutex_lock(&mutexA);      /* MENUNGGU A selamanya */\n    ...\n}',
      penjelasan: `
Perhatikan bahwa **kedua fungsi ini benar kalau dibaca sendiri-sendiri.** Masing-masing mengunci dua mutex lalu melepasnya dengan rapi. Tidak ada satu pun baris yang salah.

Masalahnya baru muncul dari **hubungan antara keduanya**, dan justru itu yang membuat deadlock sulit ditemukan lewat pembacaan kode biasa. Kamu harus memeriksa **semua pasangan** jalur eksekusi yang mungkin berjalan bersamaan.

Sekarang perhatikan **\`sleep(1)\`**. Di kode praktikum, ia bukan sekadar penunda — ia **alat**. Fungsinya memastikan kedua thread sudah memegang kunci pertamanya **sebelum** ada yang meminta kunci kedua.

Tanpa \`sleep\`, urutan berikut sangat mungkin terjadi:

- Thread 1 kunci A, kunci B, lepas B, lepas A — **selesai**
- Thread 2 baru mulai, dan mendapat keduanya tanpa halangan

Programnya berjalan normal, dan deadlock-nya **tidak muncul**. Itulah kenapa Challenge 4 di UTS-mu meminta *"modifikasi program supaya menghasilkan deadlock"* — deadlock harus **dipaksa** supaya bisa diamati.

Ini pelajaran penting tentang sifatnya: **deadlock bergantung pada waktu**. Program yang punya potensi deadlock bisa berjalan normal berbulan-bulan, lalu menggantung tepat ketika beban tinggi membuat waktunya kebetulan pas. Pengujian di mesin ringan hampir tidak pernah menemukannya.

Sekarang mari petakan **keempat syarat Coffman** ke kode ini:

- **Mutual exclusion** — mutex memang hanya boleh dipegang satu thread. Terpenuhi.
- **Hold and wait** — thread 1 memegang A sambil menunggu B. Terpenuhi.
- **No preemption** — tidak ada yang bisa merampas mutex dari pemegangnya. Terpenuhi.
- **Circular wait** — 1 menunggu 2, dan 2 menunggu 1. Terpenuhi.

Keempatnya lengkap, jadi deadlock **pasti** bisa terjadi.
`
    },
    {
      bahasa: 'c',
      kode: '/* PERBAIKAN 1: urutan kunci SERAGAM\n   Semua thread mengunci A dulu, baru B.\n   Circular wait jadi MUSTAHIL. */\n\nvoid* aman1(void* arg) {\n    pthread_mutex_lock(&mutexA);\n    pthread_mutex_lock(&mutexB);      /* urutan sama */\n    ...\n    pthread_mutex_unlock(&mutexB);\n    pthread_mutex_unlock(&mutexA);\n}\n\nvoid* aman2(void* arg) {\n    pthread_mutex_lock(&mutexA);      /* BUKAN B dulu */\n    pthread_mutex_lock(&mutexB);\n    ...\n}',
      penjelasan: `
Inilah penyelesaian yang paling banyak dipakai di dunia nyata, dan cara kerjanya menyerang **circular wait** secara langsung.

Kalau **setiap** thread di seluruh program selalu mengunci dalam urutan A lalu B, maka keadaan "seseorang memegang B sambil menunggu A" **tidak akan pernah terbentuk**. Rantai melingkarnya patah, dan salah satu dari empat syarat Coffman gugur.

Untuk sumber daya yang jumlahnya banyak, aturannya diperluas: **tetapkan urutan menyeluruh** — misalnya berdasarkan alamat memori atau nomor pengenalnya — lalu selalu kunci dari yang kecil ke yang besar.

Contoh nyata yang sering muncul: transfer uang antar-rekening. Kalau kamu selalu mengunci **rekening bernomor lebih kecil lebih dulu**, transfer A ke B dan transfer B ke A tidak akan pernah saling memblokir.

Penyelesaian lain, masing-masing menyerang syarat yang berbeda:

**Menyerang hold and wait** — minta **semua** kunci sekaligus di awal, atau tidak sama sekali. Kalau tidak semuanya tersedia, lepaskan yang sudah didapat dan coba lagi dari awal. Harganya: bisa terjadi *livelock*, yaitu semua terus mencoba dan gagal berulang-ulang tanpa ada yang maju.

**Menyerang no preemption** — pakai **\`pthread_mutex_trylock\`**, yang **langsung gagal** kalau kunci sedang dipegang alih-alih menunggu. Kamu bisa melepas kunci yang sudah dipegang lalu mencoba lagi. Ini juga cara mendeteksi potensi deadlock secara praktis.

**Menyerang mutual exclusion** — hilangkan kebutuhan mengunci sama sekali, misalnya dengan struktur data *lock-free*, atau dengan memberi tiap thread datanya sendiri seperti yang dibahas di topik Sinkronisasi.

Dari semuanya, **urutan kunci yang seragam** adalah yang paling murah dan paling mudah dipatuhi, karena tidak menambah kode sama sekali — cuma disiplin.
`
    }
  ],

  kode: {
    c: String.raw`/* ============================================
   Deadlock: memaksanya terjadi, lalu memperbaikinya
   Kompilasi: gcc program.c -o program -lpthread
   ============================================ */
#include <stdio.h>
#include <pthread.h>
#include <unistd.h>

pthread_mutex_t mutexA = PTHREAD_MUTEX_INITIALIZER;
pthread_mutex_t mutexB = PTHREAD_MUTEX_INITIALIZER;

/* ============================================
   VERSI DEADLOCK  (dari Deadlock.docx)
   Urutan kuncinya BERSILANGAN.
   ============================================ */

void* deadlock1(void* arg) {
    pthread_mutex_lock(&mutexA);
    printf("Thread 1: Locked mutexA\n");
    sleep(1);                       /* pastikan T2 sudah dapat B */
    printf("Thread 1: Trying to lock mutexB...\n");
    pthread_mutex_lock(&mutexB);    /* MENGGANTUNG di sini */
    printf("Thread 1: Locked mutexB\n");

    pthread_mutex_unlock(&mutexB);
    pthread_mutex_unlock(&mutexA);
    return NULL;
}

void* deadlock2(void* arg) {
    pthread_mutex_lock(&mutexB);
    printf("Thread 2: Locked mutexB\n");
    sleep(1);
    printf("Thread 2: Trying to lock mutexA...\n");
    pthread_mutex_lock(&mutexA);    /* MENGGANTUNG di sini */
    printf("Thread 2: Locked mutexA\n");

    pthread_mutex_unlock(&mutexA);
    pthread_mutex_unlock(&mutexB);
    return NULL;
}

/* ============================================
   VERSI AMAN: urutan kunci SERAGAM (A dulu, lalu B)
   Circular wait jadi mustahil.
   ============================================ */

void* aman1(void* arg) {
    pthread_mutex_lock(&mutexA);
    printf("Aman 1: dapat A\n");
    sleep(1);
    pthread_mutex_lock(&mutexB);
    printf("Aman 1: dapat B -- selesai\n");
    pthread_mutex_unlock(&mutexB);
    pthread_mutex_unlock(&mutexA);
    return NULL;
}

void* aman2(void* arg) {
    pthread_mutex_lock(&mutexA);    /* A dulu, BUKAN B */
    printf("Aman 2: dapat A\n");
    pthread_mutex_lock(&mutexB);
    printf("Aman 2: dapat B -- selesai\n");
    pthread_mutex_unlock(&mutexB);
    pthread_mutex_unlock(&mutexA);
    return NULL;
}

/* ============================================
   VERSI trylock: menyerang syarat no-preemption
   ============================================ */

void* pakai_trylock(void* arg) {
    int percobaan = 0;
    while (1) {
        percobaan++;
        pthread_mutex_lock(&mutexB);
        if (pthread_mutex_trylock(&mutexA) == 0) {
            printf("trylock: dapat B lalu A pada percobaan %d\n", percobaan);
            pthread_mutex_unlock(&mutexA);
            pthread_mutex_unlock(&mutexB);
            break;
        }
        /* gagal -> LEPASKAN yang sudah dipegang, jangan menunggu */
        pthread_mutex_unlock(&mutexB);
        usleep(1000);
    }
    return NULL;
}

int main(void) {
    pthread_t t1, t2;

    printf("=== versi AMAN: urutan kunci seragam ===\n");
    pthread_create(&t1, NULL, aman1, NULL);
    pthread_create(&t2, NULL, aman2, NULL);
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);

    printf("\n=== versi trylock ===\n");
    pthread_create(&t1, NULL, aman1, NULL);
    pthread_create(&t2, NULL, pakai_trylock, NULL);
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);

    printf("\nEmpat syarat Coffman pada versi bersilangan:\n");
    printf("  1. mutual exclusion : mutex hanya satu pemegang\n");
    printf("  2. hold and wait    : pegang A, tunggu B\n");
    printf("  3. no preemption    : mutex tak bisa dirampas\n");
    printf("  4. circular wait    : 1 tunggu 2, 2 tunggu 1\n");
    printf("Patahkan SATU saja, deadlock mustahil terjadi.\n");

    /* Untuk melihat deadlock sungguhan, ganti aman1/aman2
       dengan deadlock1/deadlock2 -- programnya akan MENGGANTUNG
       dan harus dihentikan paksa dengan Ctrl+C. */
    return 0;
}`
  },

  output: `=== versi AMAN: urutan kunci seragam ===
Aman 1: dapat A
Aman 1: dapat B -- selesai
Aman 2: dapat A
Aman 2: dapat B -- selesai

=== versi trylock ===
Aman 1: dapat A
Aman 1: dapat B -- selesai
trylock: dapat B lalu A pada percobaan 99
   (jumlah percobaan berbeda tiap dijalankan -- itulah
    tanda ia benar-benar berebut, bukan menunggu)

Empat syarat Coffman pada versi bersilangan:
  1. mutual exclusion : mutex hanya satu pemegang
  2. hold and wait    : pegang A, tunggu B
  3. no preemption    : mutex tak bisa dirampas
  4. circular wait    : 1 tunggu 2, 2 tunggu 1
Patahkan SATU saja, deadlock mustahil terjadi.

-- Kalau deadlock1/deadlock2 yang dijalankan: --
Thread 1: Locked mutexA
Thread 2: Locked mutexB
Thread 1: Trying to lock mutexB...
Thread 2: Trying to lock mutexA...
   (menggantung selamanya, harus Ctrl+C)`,

  proyek: [
    {
      nama: 'Program deadlock pthread (tugas Sistem Operasi)',
      isi: `Kedua program di Deadlock.docx kami salin apa adanya, dikompilasi dengan gcc MSYS2, lalu dijalankan di Windows untuk catatan ini:

| Percobaan | Hasil |
|---|---|
| Program awal, dengan \`sleep(1)\` | macet, dihentikan paksa setelah 5 detik |
| Program awal, \`sleep(1)\` dihapus | macet di 117 dari 300 kali (39%) |
| Program perbaikan, apa adanya | selesai dalam 0,1 detik, tidak pernah macet dalam 300 kali |
| Program perbaikan, \`sleep(1)\` ditambahkan kembali | selesai dalam 2,1 detik |

Baris kedua penting: tanpa sleep, deadlock tetap terjadi, hanya acak. Program yang lolos sekali dijalankan **belum tentu** benar.

Versi perbaikan di laporan juga ditulis ulang: \`sleep(1)\` dan pesan "Trying to lock" dihapus. Masalahnya, program awal pun **sering lolos tanpa sleep**, jadi versi perbaikan yang lolos tanpa sleep belum membuktikan apa-apa. Bukti yang adil adalah menjalankan perbaikan dalam kondisi yang sama, yaitu dengan sleep. Dengan sleep pun versi perbaikan selesai. Waktunya sekitar dua detik karena thread B menunggu thread A melepas \`lock1\`. Itulah harga lock ordering: aman, tetapi bagian kritisnya berjalan bergantian.

Catatan kecil: berkas \`deadlocknotfixed.c\` di folder tugas berukuran 0 byte, jadi satu-satunya salinan kode ada di dalam dokumen Word. Simpan kode di berkas \`.c\` yang benar-benar terisi supaya bisa dikompilasi ulang.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyebut tiga dari empat syarat Coffman, biasanya melupakan no preemption.',
      kenapa: 'Keempatnya harus terpenuhi bersamaan agar deadlock terjadi, sehingga daftar yang kurang satu membuat penalaran pencegahannya jadi salah. No preemption paling sering terlupa karena terasa seperti sifat bawaan yang tidak perlu disebut, padahal justru ia yang bisa dipatahkan dengan trylock.',
      benar: 'Hafalkan keempatnya: mutual exclusion, hold and wait, no preemption, dan circular wait. Ingat bahwa mematahkan satu saja sudah cukup mencegah.'
    },
    {
      salah: 'Menyimpulkan program bebas deadlock karena sudah dijalankan berkali-kali tanpa menggantung.',
      kenapa: 'Deadlock bergantung pada waktu. Tanpa penundaan yang memaksa, kedua thread sering selesai bergantian sehingga tidak pernah bertemu. Program bisa berjalan normal berbulan-bulan lalu menggantung tepat saat beban tinggi membuat waktunya kebetulan pas, dan pengujian di mesin ringan hampir tidak pernah menemukannya.',
      benar: 'Periksa urutan penguncian di seluruh kode, bukan dengan mencoba. Kalau ada dua jalur yang mengunci dua sumber daya dengan urutan berbeda, potensi deadlock sudah ada.'
    },
    {
      salah: 'Menukar deadlock dengan starvation.',
      kenapa: 'Pada deadlock, semua yang terlibat sama sekali tidak bergerak dan sistemnya berhenti di titik itu. Pada starvation, prosesnya sebenarnya bisa jalan tetapi terus kalah prioritas, sementara sistemnya secara keseluruhan tetap maju. Penanganannya berbeda: deadlock butuh pemutusan rantai, starvation butuh penuaan prioritas.',
      benar: 'Tanyakan apakah ada yang maju. Kalau tidak ada sama sekali, itu deadlock. Kalau sistemnya maju tetapi satu proses tertinggal terus, itu starvation.'
    },
    {
      salah: 'Mengunci dua sumber daya dengan urutan berbeda di dua fungsi yang berbeda.',
      kenapa: 'Masing-masing fungsi benar kalau dibaca sendiri-sendiri, dan tidak ada satu baris pun yang salah. Deadlock muncul dari hubungan antar keduanya, sehingga tidak terlihat saat memeriksa satu fungsi. Inilah yang membuatnya lolos dari tinjauan kode biasa.',
      benar: 'Tetapkan urutan penguncian yang seragam di seluruh program, misalnya berdasarkan alamat atau nomor pengenal sumber daya, lalu selalu kunci dari kecil ke besar.'
    },
    {
      salah: 'Mengira memakai trylock secara otomatis menghilangkan seluruh masalah.',
      kenapa: 'Trylock mencegah penungguan tak berujung, tetapi bisa melahirkan livelock: semua thread terus mencoba, gagal, melepas, lalu mencoba lagi dengan pola yang sama sehingga tidak ada yang pernah maju. Programnya sibuk memakai CPU penuh tanpa menghasilkan apa pun, dan itu lebih sulit dikenali daripada deadlock yang jelas membeku.',
      benar: 'Kalau memakai trylock, tambahkan penundaan acak sebelum mencoba lagi supaya polanya tidak seragam, dan batasi jumlah percobaannya.'
    }
  ],

  analogi: `Bayangkan dua orang di lorong sempit yang hanya bisa dilewati satu orang.

Bukan itu deadlock — itu cuma antre. **Deadlock** butuh gambaran yang lebih tepat: bayangkan dua orang makan di meja, dan hanya ada **satu sendok** dan **satu garpu**.

- Orang A mengambil **sendok**, lalu menunggu **garpu**.
- Orang B mengambil **garpu**, lalu menunggu **sendok**.

Keduanya duduk memegang satu alat, menatap alat yang dipegang orang lain. **Selamanya.** Tidak ada yang marah, tidak ada yang salah langkah — masing-masing bertindak masuk akal. Mereka cuma **tidak pernah bisa makan**.

Sekarang periksa keempat syaratnya:

- **Mutual exclusion** — sendoknya cuma satu, tak bisa dipakai berdua.
- **Hold and wait** — A memegang sendok sambil menunggu garpu.
- **No preemption** — tidak ada yang boleh merebut dari tangan orang lain.
- **Circular wait** — A menunggu B, B menunggu A.

Dan sekarang lihat betapa mudahnya **mematahkan satu saja**:

- **Aturan urutan** — *"siapa pun harus ambil sendok dulu, baru garpu"*. Sekarang siapa yang dapat sendok pasti bisa lanjut mengambil garpu, karena tidak mungkin ada orang yang memegang garpu tanpa sendok. **Rantainya patah.**
- **Ambil semua atau tidak sama sekali** — kalau kamu tidak bisa mengambil kedua alat sekaligus, letakkan kembali dan tunggu.
- **Boleh merebut** — pelayan berhak mengambil alat dari orang yang sudah menunggu terlalu lama.
- **Sediakan sumpit** — hilangkan kebutuhan berbagi sama sekali.

Terakhir, bedanya dengan **starvation**: kalau ada aturan *"yang paling senior makan dulu"*, dan terus ada senior baru datang, maka yang paling junior **bisa makan** — dia cuma tidak pernah kebagian. Meja itu tetap berjalan, hidangan tetap keluar. Hanya satu orang yang terus tertinggal.`,

  latihan: [
    'Sebutkan empat syarat Coffman, lalu tunjukkan bagaimana masing-masing terpenuhi pada program dua mutex bersilangan di materi ini.',
    'Jelaskan fungsi sleep(1) pada program deadlock di praktikum. Apa yang terjadi kalau baris itu dihapus, dan kenapa itu justru membuat bugnya lebih berbahaya?',
    'Perbaiki program deadlock dua mutex dengan menyeragamkan urutan penguncian. Jelaskan syarat Coffman mana yang kamu patahkan.',
    'Jelaskan perbedaan deadlock dan starvation, lalu beri satu contoh nyata untuk masing-masing.',
    'Jelaskan cara kerja pthread_mutex_trylock dalam mencegah deadlock, dan jelaskan masalah baru bernama livelock yang bisa muncul karenanya.',
    'Sebuah sistem transfer uang mengunci rekening pengirim lalu rekening penerima. Tunjukkan bagaimana dua transfer bersamaan bisa menimbulkan deadlock, lalu usulkan aturan penguncian yang mencegahnya.'
  ],
  kunci: [
    {
      petunjuk: 'Cocokkan satu per satu dengan: thread 1 memegang A dan meminta B, thread 2 sebaliknya.',
      jawab: `1. **Mutual exclusion**: mutexA dan mutexB masing-masing hanya boleh dipegang satu thread.
2. **Hold and wait**: thread 1 memegang A sambil menunggu B.
3. **No preemption**: tidak ada yang bisa merampas A dari thread 1. Hanya thread 1 yang bisa melepasnya.
4. **Circular wait**: thread 1 menunggu thread 2, dan thread 2 menunggu thread 1.

Keempatnya harus ada bersamaan. Hilangkan satu saja, dan deadlock-nya mustahil.`
    },
    {
      petunjuk: 'Bayangkan thread 1 sangat cepat, dan sudah selesai sebelum thread 2 mulai.',
      jawab: `\`sleep(1)\` memberi waktu supaya **kedua** thread sudah memegang kunci pertamanya. Setelah itu keduanya meminta kunci kedua, dan deadlock-nya hampir pasti terjadi.

Tanpa baris itu, thread 1 biasanya sempat mengunci A dan B lalu melepas keduanya sebelum thread 2 mulai. Programnya terlihat sehat.

Itu lebih berbahaya karena kesalahannya **masih ada**. Ia lolos dari pengujian di laptopmu, lalu muncul sesekali di server yang sibuk, tanpa pesan galat dan sulit diulang.`
    },
    {
      petunjuk: 'Kedua thread harus meminta A lebih dulu.',
      bahasa: 'c',
      kode: `#include <stdio.h>
#include <pthread.h>
#include <unistd.h>

pthread_mutex_t A = PTHREAD_MUTEX_INITIALIZER, B = PTHREAD_MUTEX_INITIALIZER;

void *kerja(void *nama) {
    pthread_mutex_lock(&A);          /* semua thread: A dulu */
    printf("%s dapat A\\n", (char *)nama);
    sleep(1);
    pthread_mutex_lock(&B);          /* baru B */
    printf("%s dapat B\\n", (char *)nama);
    pthread_mutex_unlock(&B);
    pthread_mutex_unlock(&A);
    return NULL;
}

int main(void) {
    pthread_t t1, t2;
    pthread_create(&t1, NULL, kerja, "Thread 1");
    pthread_create(&t2, NULL, kerja, "Thread 2");
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);
    puts("keduanya selesai");
    return 0;
}`,
      keluaran: `Thread 1 dapat A
Thread 1 dapat B
Thread 2 dapat A
Thread 2 dapat B
keduanya selesai`,
      berubah: 'Thread [12]',
      catatan: `Yang dipatahkan adalah **circular wait**. Thread yang memegang B pasti sudah memegang A, jadi tidak mungkin ada yang memegang B sambil menunggu A.

\`sleep(1)\` sengaja dibiarkan. Programnya tetap selesai, dan itu membuktikan bahwa perbaikannya bukan soal keberuntungan waktu.

Di komputermu Thread 2 bisa saja jalan lebih dulu, karena gilirannya ditentukan sistem operasi. Yang selalu sama: satu thread menyelesaikan A dan B dulu, baru thread lainnya mulai.`
    },
    {
      petunjuk: 'Tanyakan: apakah ada yang masih maju?',
      jawab: `| Hal | Deadlock | Starvation |
|---|---|---|
| Yang terlibat | semuanya berhenti | satu yang tertinggal, lainnya maju |
| Bisa selesai sendiri | tidak | mungkin, kalau pesaingnya habis |
| Obatnya | patahkan satu syarat Coffman | aging atau antrean yang adil |

**Deadlock**: empat mobil di perempatan tanpa lampu, masing-masing menghalangi yang lain. Di program: dua transaksi basis data yang saling menunggu baris milik lawannya.

**Starvation**: mobil dari gang kecil yang tidak pernah kebagian masuk ke jalan besar yang ramai. Di program: tugas berprioritas rendah yang terus didahului.`
    },
    {
      petunjuk: `\`trylock\` tidak pernah menunggu. Apa yang harus dilakukan saat gagal?`,
      jawab: `\`pthread_mutex_trylock\` langsung kembali. Kalau kuncinya bebas, hasilnya 0. Kalau dipakai, hasilnya \`EBUSY\`.

Cara memakainya: kunci yang pertama, lalu \`trylock\` yang kedua. Kalau gagal, **lepaskan yang pertama**, tunggu sebentar, dan ulangi. Yang dipatahkan adalah **no preemption**: kunci yang sudah dipegang bisa ditarik kembali, karena pemegangnya sendiri yang melepaskannya saat gagal.

**Livelock** muncul kalau dua thread gagal, melepas, dan mencoba lagi dengan irama yang sama terus-menerus. Keduanya sibuk, CPU terpakai, tetapi tidak ada yang maju. Seperti dua orang berpapasan di lorong yang selalu menghindar ke sisi yang sama.

Obatnya jeda **acak** yang makin lama makin panjang, seperti yang dipakai Ethernet dan Wi-Fi saat bertabrakan.`
    },
    {
      petunjuk: 'Rina mengirim ke Budi, dan pada saat yang sama Budi mengirim ke Rina.',
      jawab: `Transfer 1 mengunci Rina lalu menunggu Budi. Transfer 2 mengunci Budi lalu menunggu Rina. Keduanya berhenti selamanya.

**Aturannya**: selalu kunci rekening dengan nomor **lebih kecil** dulu, tidak peduli siapa pengirimnya.`,
      bahasa: 'python',
      kode: `import threading

class Rekening:
    def __init__(self, nomor, saldo):
        self.nomor, self.saldo, self.kunci = nomor, saldo, threading.Lock()

def transfer(dari, ke, jumlah):
    if dari is ke:
        raise ValueError("rekening asal dan tujuan sama")
    kecil, besar = sorted((dari, ke), key=lambda r: r.nomor)
    with kecil.kunci, besar.kunci:
        if dari.saldo < jumlah: return False
        dari.saldo -= jumlah
        ke.saldo += jumlah
        return True

rina, budi = Rekening(101, 50_000), Rekening(202, 50_000)
def ulang(a, b):
    for _ in range(20_000): transfer(a, b, 1)

t = [threading.Thread(target=ulang, args=x) for x in ((rina, budi), (budi, rina))]
for x in t: x.start()
for x in t: x.join()
print("selesai, jumlah uang:", rina.saldo + budi.saldo)`,
      keluaran: 'selesai, jumlah uang: 100000',
      catatan: `Pemeriksaan \`dari is ke\` bukan hiasan. Tanpa itu, transfer ke rekening sendiri akan mengunci kunci yang sama dua kali dan menunggu dirinya sendiri.

Di basis data, aturan yang sama berlaku untuk urutan \`SELECT ... FOR UPDATE\`.`
    }
  ]
});

TOPICS.push({
  id: 'so-kompilasi-linker',
  judul: 'Dari Kode ke Proses: Compiler, Assembler, Linker & Loader',
  kategori: 'sistem-operasi',
  tag: [
    'compiler',
    'preprocessor',
    'assembler',
    'linker',
    'loader',
    'object file',
    'static library',
    'dynamic library',
    'undefined reference'
  ],
  ringkas: 'Empat alat yang mengubah berkas .c menjadi program yang berjalan, dan arti galat dari masing-masingnya.',
  fungsi: `**Mengetik \`gcc main.c\` sebenarnya menjalankan empat program bergantian.**

Terpakai di:

- **Membaca galat dengan benar** — "undefined reference" datang dari linker, bukan dari compiler, jadi obatnya berbeda
- **Proyek dengan banyak berkas** — hanya berkas yang berubah yang perlu dikompilasi ulang
- **Memakai pustaka** — kenapa perlu \`-lpthread\` atau \`-lm\`
- **"DLL not found"** — programnya jadi, tetapi loader tidak menemukan pustakanya`,
  feynman: {
    inti: `Kamu menulis buku bersama tiga teman, masing-masing satu bab.

**Preprocessor** menempelkan catatan bersama ke setiap bab.
**Compiler** menerjemahkan tiap bab ke bahasa yang lebih dekat dengan mesin.
**Assembler** mengubahnya menjadi kode mesin. Tetapi di dalamnya masih ada tulisan "lihat bab Budi", tanpa nomor halaman.
**Linker** menjilid semua bab, lalu mengisi nomor halamannya. Kalau bab Budi tidak ada, ia mengeluh: "rujukan ini tidak ketemu".
**Loader** membuka buku yang sudah jadi di atas meja, supaya bisa dibaca.`,
    istilah: [
      {
        awam: 'satu bab yang sudah diterjemahkan',
        teknis: 'object file'
      },
      {
        awam: '"lihat bab Budi"',
        teknis: 'simbol yang belum ditemukan'
      },
      {
        awam: 'menjilid dan mengisi nomor halaman',
        teknis: 'linking'
      },
      {
        awam: 'bukunya disalin ke dalam jilid',
        teknis: 'static linking'
      },
      {
        awam: 'hanya ditulis "pinjam di perpustakaan"',
        teknis: 'dynamic linking'
      },
      {
        awam: 'membuka buku di meja',
        teknis: 'loading'
      }
    ],
    uji: [
      'Kenapa "undefined reference" tidak menyebut nomor baris di kodemu?',
      'Kenapa header tidak cukup untuk memakai fungsi dari berkas lain?',
      'Apa untungnya pustaka dinamis kalau sepuluh program memakai pustaka yang sama?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menjalankan keempat tahap satu per satu dan langsung tahu tahap mana yang gagal dari pesannya.',
    alat: [
      'gcc, sudah termasuk nm dan ar',
      'Terminal Linux atau Git Bash dengan MSYS2'
    ],
    langkah: [
      {
        judul: 'Hentikan setelah preprocessor',
        isi: '`gcc -E main.c` menampilkan kode yang headernya sudah ditempelkan.'
      },
      {
        judul: 'Hentikan setelah compiler',
        isi: '`gcc -S main.c` menghasilkan `main.s`, yaitu kode assembly.'
      },
      {
        judul: 'Hentikan setelah assembler',
        isi: '`gcc -c main.c` menghasilkan `main.o`.'
      },
      {
        judul: 'Lihat simbolnya',
        isi: '`nm main.o`. Huruf T berarti ada di sini, huruf U berarti dipakai tetapi belum ada.'
      },
      {
        judul: 'Jalankan linker tanpa berkas kedua',
        isi: '`gcc main.o`. Baca galatnya.'
      },
      {
        judul: 'Sambungkan dengan benar',
        isi: '`gcc main.o hitung.o -o program`, lalu jalankan.'
      }
    ],
    cek: [
      'Kamu bisa menunjuk simbol U yang menyebabkan galat linker',
      'Program jadi setelah object file kedua ikut disertakan',
      'Kamu bisa menjelaskan beda galat compiler dan galat linker'
    ]
  },
  judulLogicSyntax: 'Bedah Perintah — kenapa begitu',
  konsep: `**Empat tahap pembuatan dan satu tahap pemuatan**

| Tahap | Masukan | Keluaran | Contoh galatnya |
|---|---|---|---|
| Preprocessor | \`.c\` | \`.c\` yang headernya ditempelkan | header tidak ditemukan |
| Compiler | hasil preprocessor | \`.s\` (assembly) | salah sintaks, salah tipe |
| Assembler | \`.s\` | \`.o\` (kode mesin) | jarang |
| Linker | \`.o\` dan pustaka | program jadi | undefined reference, multiple definition |
| Loader | program jadi | proses di memori | pustaka dinamis tidak ditemukan |

**Isi object file**

- **text**: kode mesin
- **data**: variabel global yang punya nilai awal
- **bss**: variabel global tanpa nilai awal, cukup dicatat ukurannya
- **tabel simbol**: nama yang disediakan dan nama yang dibutuhkan
- **catatan relokasi**: tempat-tempat yang alamatnya harus diisi nanti

Formatnya ELF di Linux, PE di Windows, dan Mach-O di macOS. Itu salah satu sebab program Windows tidak langsung bisa dijalankan di Linux.

**Dua pekerjaan linker**

1. **Mencocokkan simbol**: setiap nama yang dibutuhkan harus tepat punya satu pemilik.
2. **Relokasi**: menentukan alamat akhir, lalu mengisi semua tempat yang masih kosong.

**Pustaka statis dan dinamis**

| Hal | Statis | Dinamis |
|---|---|---|
| Berkas | \`.a\`, \`.lib\` | \`.so\`, \`.dll\`, \`.dylib\` |
| Kodenya | disalin ke dalam program | tetap di berkas terpisah |
| Ukuran program | lebih besar | lebih kecil |
| Perbaikan pustaka | program harus dibuat ulang | cukup ganti pustakanya |
| Risikonya | salinan lama yang bercelah tertinggal | hilang atau beda versi |

**Yang dilakukan loader**

1. Membaca kepala berkas program.
2. Memetakan bagian text dan data ke memori virtual. Halamannya baru benar-benar dibaca saat disentuh.
3. Memuat pustaka dinamis yang disebut, lalu mengisi alamat fungsinya.
4. Menyiapkan stack beserta argumen dan variabel lingkungan.
5. Melompat ke titik awal, yang kemudian memanggil \`main\`.

**Compiler dan interpreter**

Interpreter menjalankan program tanpa membuat berkas mesin lebih dulu. Python menerjemahkan ke *bytecode*, lalu mesin virtualnya menjalankan bytecode itu. Java mirip, ditambah penerjemahan ke kode mesin saat berjalan (JIT). Cara kerja compiler di dalamnya dibahas di mata kuliah Teori Bahasa dan Otomata.`,
  logicSyntax: [
    {
      bahasa: 'bash',
      kode: `cat > a.c <<'AKHIR'
int nilai = 1;
int main(void) { return 0; }
AKHIR
cat > b.c <<'AKHIR'
int nilai = 2;
AKHIR
gcc -c a.c && gcc -c b.c && echo "compiler: keduanya lolos"
gcc a.o b.o -o p 2>&1 | grep -o "multiple definition of [^;]*"`,
      penjelasan: `Setiap berkas dikompilasi **sendiri-sendiri**. Compiler tidak tahu bahwa \`nilai\` juga dibuat di berkas lain, jadi keduanya lolos. Linker yang pertama kali melihat semuanya sekaligus, dan ia menolak karena satu nama punya dua pemilik.

Obatnya: buat variabelnya di satu berkas, lalu tulis \`extern int nilai;\` di header. Kalau nama itu memang hanya untuk satu berkas, tulis \`static\`.`
    },
    {
      bahasa: 'c',
      kode: String.raw`#include <stdio.h>

int punya_nilai = 7;       /* data */
int tanpa_nilai[1000];     /* bss  */

int main(void) {
    static int hitung;     /* bss juga, walaupun ditulis di dalam fungsi */
    hitung++;
    printf("%d %d %d\n", punya_nilai, tanpa_nilai[999], hitung);
    return 0;
}`,
      penjelasan: `Array berisi 1.000 angka itu tidak membuat berkas programnya bertambah 4.000 byte. Isinya nol semua, jadi cukup dicatat "sediakan 4.000 byte nol", dan loader yang menyiapkannya.

Itulah kenapa variabel global di C dijamin bernilai nol, sedangkan variabel lokal biasa tidak. Variabel lokal berada di stack, dan isinya sisa pemakaian sebelumnya.`
    }
  ],
  kode: {
    bash: String.raw`cat > hitung.h <<'AKHIR'
int kuadrat(int x);
AKHIR
cat > hitung.c <<'AKHIR'
#include "hitung.h"
int kuadrat(int x) { return x * x; }
AKHIR
cat > main.c <<'AKHIR'
#include <stdio.h>
#include "hitung.h"
int main(void) { printf("hasil: %d\n", kuadrat(9)); return 0; }
AKHIR

echo "1. preprocessor: main.c $(wc -l < main.c | tr -d ' ') baris, header ditempelkan"
[ "$(gcc -E main.c | wc -l)" -gt 500 ] && echo "   setelah ditempel: lebih dari 500 baris"

echo "2. compiler: pemanggilan di main.s"
gcc -S main.c && grep -o "call.*kuadrat" main.s | tr '\t' ' '

echo "3. assembler: simbol di tiap object file (T = ada, U = belum)"
gcc -c main.c hitung.c
for f in main.o hitung.o; do
  nm $f | grep -E " (T|U) (main|kuadrat)$" | sed -E "s/^[0-9a-f ]*([TU]) /   $f  \1 /"
done

echo "4. linker tanpa hitung.o"
gcc main.o -o gagal 2>&1 | grep -o "undefined reference to .*"

echo "5. linker lengkap, lalu loader"
gcc main.o hitung.o -o jadi && ./jadi

echo "6. pustaka statis: urutannya berpengaruh"
ar rcs libhitung.a hitung.o
gcc -L. -lhitung main.o -o p1 2>/dev/null && echo "   -lhitung di depan: jadi" || echo "   -lhitung di depan: gagal"
gcc main.o -L. -lhitung -o p2 2>/dev/null && echo "   -lhitung di belakang: jadi" || echo "   -lhitung di belakang: gagal"`
  },
  output: `1. preprocessor: main.c 3 baris, header ditempelkan
   setelah ditempel: lebih dari 500 baris
2. compiler: pemanggilan di main.s
call kuadrat
3. assembler: simbol di tiap object file (T = ada, U = belum)
   main.o  U kuadrat
   main.o  T main
   hitung.o  T kuadrat
4. linker tanpa hitung.o
undefined reference to \`kuadrat'
5. linker lengkap, lalu loader
hasil: 81
6. pustaka statis: urutannya berpengaruh
   -lhitung di depan: gagal
   -lhitung di belakang: jadi`,
  proyek: [
    {
      nama: 'Deadlock.c dan pthread (tugas Sistem Operasi)',
      isi: `Program deadlock di tugasku memakai \`pthread_create\` dan \`pthread_mutex_lock\`. Di kodenya hanya ada \`#include <pthread.h>\`.

Header itu cuma **janji**: "fungsi ini ada, bentuknya begini". Compiler puas dengan janji itu. Isinya ada di pustaka pthread, dan linkerlah yang harus menemukannya. Karena itu banyak petunjuk menulis \`gcc deadlock.c -lpthread\` atau \`-pthread\`. Di Linux dengan glibc versi baru, pthread sudah menyatu dengan pustaka C, jadi perintah tanpa \`-lpthread\` juga bisa berhasil. Itu menjelaskan kenapa kode yang sama gagal di komputer lama dan lolos di komputer baru.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Membaca "undefined reference" sebagai salah ketik sintaks.',
      kenapa: 'Kodenya sudah lolos compiler. Yang tidak ada adalah isi fungsinya saat penyambungan.',
      benar: 'Sertakan object file atau pustakanya, dan periksa ejaan namanya.'
    },
    {
      salah: 'Menaruh isi fungsi di header.',
      kenapa: 'Header ditempelkan ke setiap berkas yang memakainya, sehingga fungsinya dibuat berkali-kali dan linker menolak.',
      benar: 'Header berisi deklarasi, berkas .c berisi isinya.'
    },
    {
      salah: 'Menulis -lnama sebelum berkas yang memakainya.',
      kenapa: 'Linker membaca dari kiri ke kanan. Saat pustaka statis dibaca, belum ada yang membutuhkannya, jadi isinya dilewati.',
      benar: 'Tulis pustaka di bagian akhir.'
    },
    {
      salah: 'Mengirim program .exe tanpa DLL yang dibutuhkannya.',
      kenapa: 'Di komputermu DLL-nya ada, di komputer orang lain belum tentu. Loader menolak menjalankannya.',
      benar: 'Sertakan DLL-nya, atau sambungkan secara statis.'
    }
  ],
  analogi: `Merakit lemari dari beberapa kiriman.

Compiler adalah pabrik tiap bagian: pintu, laci, rangka. Pabrik pintu tidak tahu apakah engselnya benar-benar dikirim. Ia hanya melihat gambarnya (header) dan membuat lubang bautnya.

Linker adalah tukang rakit. Dialah yang pertama kali sadar bahwa kantong engselnya tidak ada.

Loader adalah orang yang mengangkat lemari jadi ke kamarmu, lalu membuka pintunya.`,
  latihan: [
    `Sebut tahap yang menghasilkan tiap galat: "expected ';'", "undefined reference to sqrt", "stdioo.h: No such file or directory", "multiple definition of total", "libfoo.so.1: cannot open shared object file".`,
    'Proyek berisi 200 berkas .c. Kamu mengubah satu berkas. Apa yang harus dijalankan ulang? Bagaimana kalau yang diubah sebuah header?',
    'Buat dua berkas C yang masing-masing punya fungsi bernama bantu, tetapi tetap bisa disambung. Jelaskan caranya.',
    'Bandingkan mengirim program ke teman dengan pustaka statis dan dinamis. Mana yang kamu pilih, dan apa risikonya?',
    'Kenapa array global int a[1000000] tidak membuat berkas program menjadi 4 MB, sedangkan int a[1000000] = {1} membuatnya sebesar itu?'
  ],
  kunci: [
    {
      petunjuk: 'Cari tahu apa yang dibutuhkan pesan itu: aturan bahasa, berkas header, isi fungsi, atau pustaka saat dijalankan?',
      jawab: `- \`expected ';'\`: **compiler**, salah sintaks
- \`undefined reference to sqrt\`: **linker**, tambahkan \`-lm\`
- \`stdioo.h: No such file or directory\`: **preprocessor**, nama headernya salah ketik
- \`multiple definition of total\`: **linker**, satu nama dibuat di dua berkas
- \`libfoo.so.1: cannot open shared object file\`: **loader**, programnya sudah jadi tetapi pustakanya tidak ditemukan`
    },
    {
      petunjuk: 'Tiap object file hanya bergantung pada .c-nya dan header yang ditempelkan ke sana.',
      jawab: `**Satu .c berubah**: kompilasi ulang berkas itu saja, lalu jalankan linker untuk semuanya. 199 object file lain dipakai lagi.

**Header berubah**: semua .c yang memakainya, langsung maupun lewat header lain, harus dikompilasi ulang. Kalau header itu dipakai di mana-mana, bisa jadi seluruh 200 berkas.

Inilah pekerjaan \`make\`, Ninja, dan CMake. Karena itu header sebaiknya kecil dan jarang diubah.`
    },
    {
      petunjuk: `Kata kunci \`static\` di depan fungsi mengubah siapa yang boleh melihat namanya.`,
      bahasa: 'bash',
      kode: `cat > a.c <<'AKHIR'
#include <stdio.h>
static const char *bantu(void) { return "milik a"; }
void dari_b(void);
int main(void) { printf("%s\\n", bantu()); dari_b(); return 0; }
AKHIR
cat > b.c <<'AKHIR'
#include <stdio.h>
static const char *bantu(void) { return "milik b"; }
void dari_b(void) { printf("%s\\n", bantu()); }
AKHIR
gcc a.c b.c -o p && ./p`,
      keluaran: `milik a
milik b`,
      catatan: `\`static\` membuat namanya hanya berlaku di berkas itu (*internal linkage*). Linker tidak menganggap keduanya bertabrakan.

Biasakan menulis \`static\` untuk semua fungsi pembantu. Selain mencegah tabrakan, compiler bisa memberi tahu kalau fungsinya ternyata tidak dipakai.`
    },
    {
      petunjuk: 'Bayangkan komputer temanmu tidak punya apa-apa.',
      jawab: `**Statis**: satu berkas, langsung jalan. Ukurannya lebih besar, dan kalau pustakanya punya celah keamanan, kamu harus membuat dan mengirim ulang programnya.

**Dinamis**: programnya kecil, tetapi temanmu harus punya pustaka dengan versi yang cocok, atau kamu menyertakannya.

Untuk program kecil yang dikirim ke satu teman, aku memilih **statis**. Untuk aplikasi yang dipasang lewat pengelola paket, dinamis lebih baik, karena pembaruan keamanannya cukup sekali untuk semua program. Periksa juga lisensinya: sebagian pustaka memberi syarat tambahan untuk penyambungan statis.`
    },
    {
      petunjuk: 'Bandingkan apa yang harus dicatat di berkas program untuk masing-masing.',
      jawab: `\`int a[1000000];\` tidak punya nilai awal, jadi masuk ke **bss**. Berkasnya cukup mencatat "sediakan 4.000.000 byte nol".

\`int a[1000000] = {1};\` punya nilai awal, jadi masuk ke **data**. Seluruh isinya ditulis ke berkas, termasuk 999.999 angka nol sesudahnya.`
    }
  ]
});

TOPICS.push({
  id: 'so-penjadwalan',
  judul: 'Penjadwalan CPU',
  kategori: 'sistem-operasi',
  tag: ['penjadwalan', 'FCFS', 'SJF', 'Round Robin', 'priority', 'starvation'],
  ringkas: 'Siapa dapat giliran CPU berikutnya — dan kenapa tidak ada jawaban yang benar untuk semua keadaan.',

  fungsi: `**Memahami bagaimana sistem operasi memilih proses mana yang jalan berikutnya.**

Terpakai di:

- **Menjelaskan kenapa program terasa lambat** meski CPU tidak penuh
- **Memilih prioritas proses** — \`nice\` di Linux, prioritas di Task Manager
- **Merancang antrean tugas** di aplikasimu sendiri
- **Sistem waktu nyata** — di mana tenggat lebih penting daripada rata-rata

Yang paling berguna dipahami: **tidak ada algoritma terbaik**, karena ukurannya bertentangan.

Yang cepat menyelesaikan rata-rata bisa membuat sebagian proses menunggu sangat lama. Yang adil bisa membuat semuanya agak lambat.

Pilihannya bergantung pada **apa yang paling penting** untuk sistem itu.`,

  feynman: {
    inti: `Penjadwalan CPU seperti **satu kasir yang melayani banyak antrean**. Kasir memberi giliran sebentar-sebentar ke tiap orang, dan karena gantiannya sangat cepat, semua orang merasa dilayani bersamaan.

Di mesin virtual, antreannya **bertingkat**. Linux di dalam VM membagi waktu "kasir palsu" (vCPU) ke program-programnya. Padahal kasir palsu itu sendiri sedang mengantre ke kasir asli (core fisik) yang dibagi Windows ke semua aplikasi. Linux di dalam VM tidak tahu kapan kasirnya sedang dipinjam pihak lain.`,
    istilah: [
      { awam: 'kasir', teknis: 'CPU core' },
      { awam: 'kasir palsu', teknis: 'vCPU (satu thread EMT di VirtualBox)' },
      { awam: 'giliran sebentar-sebentar', teknis: 'time slice / quantum' },
      { awam: 'antrean bertingkat', teknis: 'penjadwalan dua tingkat (guest dan host)' },
      { awam: 'waktu kasir dipinjam pihak lain', teknis: 'steal time' }
    ],
    uji: [
      'Ada berapa tingkat penjadwal antara thread mongod di VM dan core fisik laptop?',
      'Kenapa VM bisa terasa lambat padahal top di dalam VM menunjukkan CPU tidak penuh?',
      'Apa yang dimaksud makalah work-stealing dengan "kernel sebagai lawan"?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menghitung waktu tunggu dan waktu penyelesaian untuk beberapa algoritma penjadwalan, dan melihat sendiri pertukarannya.`,
    alat: [
      'Python 3',
      'Kertas untuk diagram Gantt'
    ],
    langkah: [
      { judul: 'Siapkan satu kumpulan proses uji',
        isi: `Buat daftar berisi nama proses, waktu kedatangan, dan lama proses.

Pakai kumpulan yang **sama** untuk semua algoritma — hanya dengan begitu perbandingannya adil.

Sertakan satu proses yang sangat panjang dan beberapa yang pendek. Di situlah perbedaan algoritmanya terlihat.` },
      { judul: 'Gambar diagram Gantt-nya',
        isi: `Untuk tiap algoritma, gambar garis waktu dan tandai proses mana berjalan kapan.

Menggambarnya di kertas jauh lebih cepat memberi pemahaman daripada langsung menulis kode.` },
      { judul: 'Hitung ketiga ukurannya',
        isi: `- **waktu tunggu** = waktu mulai dikurangi waktu datang
- **waktu penyelesaian** = waktu selesai dikurangi waktu datang
- **waktu tanggap** = kapan pertama kali mendapat CPU

Yang terakhir paling penting untuk aplikasi interaktif — pengguna peduli **kapan mulai merespons**, bukan kapan selesai.` },
      { judul: 'Bandingkan FCFS dan SJF',
        isi: `**FCFS** melayani sesuai kedatangan. Adil, tetapi satu proses panjang di depan membuat semua menunggu — disebut **efek konvoi**.

**SJF** mendahulukan yang terpendek. Rata-rata waktu tunggunya **paling kecil**, dan itu terbukti secara matematis.

Tetapi SJF menuntut kamu **tahu lama proses sebelumnya** — dan di dunia nyata kamu tidak tahu.` },
      { judul: 'Uji Round Robin dengan beberapa kuantum',
        isi: `Jalankan Round Robin dengan kuantum 1, 4, dan 100.

- kuantum **kecil** → tanggapan cepat, tetapi banyak waktu terbuang untuk pergantian
- kuantum **besar** → mendekati FCFS

Cari kuantum yang memberi keseimbangan terbaik untuk kumpulan prosesmu.` },
      { judul: 'Buktikan starvation dan aging',
        isi: `Pakai penjadwalan berprioritas, lalu masukkan terus proses berprioritas tinggi.

Proses berprioritas rendah **tidak pernah** jalan.

Sekarang tambahkan **aging** — naikkan prioritas proses yang sudah lama menunggu. Jalankan lagi dan lihat ia akhirnya mendapat giliran.

Ini menghubungkan penjadwalan dengan masalah starvation dari topik deadlock.` }
    ],
    cek: [
      'SJF memberi rata-rata waktu tunggu paling kecil di antara algoritma yang kamu uji',
      'Round Robin dengan kuantum besar berperilaku mendekati FCFS',
      'Proses berprioritas rendah akhirnya berjalan setelah aging dinyalakan'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
> **Catatan sumber:** topik ini **tidak ada di berkas kuliahmu**. Praktikum Sistem Operasi di kelasmu berorientasi VM, MongoDB, dan deadlock. Materi ini disusun dari silabus Sistem Operasi baku, dan perlu dicocokkan kalau slide dosennya ketemu.

Proses yang siap jalan hampir selalu **lebih banyak daripada inti CPU**. **Penjadwal** (*scheduler*) adalah bagian sistem operasi yang memutuskan **siapa dapat giliran berikutnya**.

**Ukuran yang dinilai**

Sebelum membandingkan algoritma, kenali dulu apa yang diukur — karena algoritma yang menang di satu ukuran sering kalah di ukuran lain:

- **Waktu tunggu** (*waiting time*) — berapa lama proses menunggu di antrean Ready
- **Waktu penyelesaian** (*turnaround time*) — dari datang sampai selesai
- **Waktu tanggap** (*response time*) — dari datang sampai **pertama kali** mendapat CPU
- **Throughput** — berapa proses selesai per satuan waktu
- **Pemakaian CPU** — persentase waktu CPU sibuk

**Preemptive dan non-preemptive**

- **Non-preemptive** — proses yang sedang jalan **tidak bisa diganggu** sampai ia selesai atau menunggu I/O sendiri.
- **Preemptive** — sistem operasi **boleh merebut** CPU di tengah jalan.

Sistem interaktif hampir selalu preemptive. Tanpanya, satu proses yang berhitung lama akan **membekukan seluruh sistem**.

**Empat algoritma dasar**

**FCFS** (*First Come First Served*) — siapa datang duluan, dilayani duluan. Non-preemptive.

Sederhana dan adil dalam arti urutan. Kelemahannya besar: **convoy effect** — satu proses panjang di depan membuat semua proses pendek di belakangnya menunggu lama. Bayangkan satu orang belanja sebulan di depan antrean kasir, sementara sepuluh orang di belakangnya cuma beli permen.

**SJF** (*Shortest Job First*) — yang paling pendek dikerjakan duluan.

Secara matematis, **SJF menghasilkan waktu tunggu rata-rata paling kecil** — ini bisa dibuktikan, dan sering ditanyakan. Tetapi ia punya dua masalah serius: **durasi proses tidak bisa diketahui sebelumnya** (hanya bisa diperkirakan dari riwayat), dan proses panjang bisa **kelaparan** kalau proses pendek terus berdatangan.

Versi preemptive-nya disebut **SRTF** (*Shortest Remaining Time First*).

**Round Robin** — tiap proses dapat jatah waktu tetap yang disebut **quantum**, lalu digilir.

Inilah yang dipakai sistem interaktif. Keunggulannya **waktu tanggap yang baik dan merata** — tidak ada yang menunggu lama untuk mulai.

Pemilihan **quantum** menentukan segalanya:

- **Terlalu besar** → berperilaku seperti FCFS, dan waktu tanggapnya memburuk
- **Terlalu kecil** → context switch terlalu sering, dan CPU habis untuk berpindah alih-alih bekerja

**Priority Scheduling** — proses berprioritas tinggi didahulukan.

Masalah utamanya **starvation**: proses berprioritas rendah bisa tidak pernah kebagian. Penyelesaiannya **aging** — prioritas dinaikkan perlahan seiring lamanya menunggu.

**Tidak ada algoritma terbaik**

Ini kesimpulan yang penting. Pilihannya bergantung pada tujuan sistemnya:

- **Sistem interaktif** butuh waktu tanggap baik → **Round Robin**
- **Sistem batch** butuh throughput tinggi → **SJF**
- **Sistem waktu nyata** butuh jaminan tenggat → penjadwalan khusus dengan tenggat

Sistem operasi modern memakai gabungan berlapis yang disebut **multilevel feedback queue**, di mana proses berpindah antar-antrean berdasarkan perilakunya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Convoy effect: satu proses panjang di depan\n# proses: (nama, durasi)\n\n# Urutan FCFS: P1 datang duluan\n#   P1 (24)  P2 (3)  P3 (3)\n#   tunggu:   0      24      27   -> rata-rata 17\n\n# Urutan SJF: yang pendek didahulukan\n#   P2 (3)  P3 (3)  P1 (24)\n#   tunggu:  0       3       6    -> rata-rata 3\n\n# Pekerjaannya SAMA, urutannya beda,\n# waktu tunggu rata-rata turun 17 -> 3',
      penjelasan: `
Perhatikan bahwa **tidak ada pekerjaan yang dihapus** di antara kedua susunan itu. Ketiga proses tetap butuh 24, 3, dan 3 satuan waktu. Yang berubah **hanya urutannya**, dan waktu tunggu rata-ratanya turun hampir enam kali lipat.

Alasannya bisa dinalar. Ketika proses panjang ditaruh di depan, **penantiannya ditanggung semua orang di belakang** — dua proses harus menunggu 24 satuan yang bukan urusan mereka. Ketika ditaruh di belakang, penantian panjang itu **hanya ditanggung dirinya sendiri**.

Inilah **convoy effect**, dan namanya tepat: satu truk lambat di jalan sempit membuat seluruh kendaraan di belakangnya ikut merayap.

Dari sini juga terlihat kenapa **SJF terbukti optimal** untuk waktu tunggu rata-rata. Bayangkan menukar dua proses bersebelahan sehingga yang lebih pendek di depan: proses pendek menunggu lebih sedikit, dan proses panjang menunggu lebih banyak — tetapi **penghematannya selalu lebih besar daripada tambahannya**, karena penantian proses di depan ditanggung semua yang di belakang. Ulangi penukaran itu terus, dan kamu sampai pada susunan terurut dari pendek ke panjang.

Tetapi perhatikan apa yang membuat SJF sulit dipakai: **kamu harus tahu durasinya lebih dulu**. Di dunia nyata, sistem operasi **tidak tahu** berapa lama sebuah proses akan berjalan. Yang bisa dilakukan hanyalah **memperkirakan dari riwayat** — biasanya dengan rata-rata bergerak eksponensial, di mana perilaku terakhir diberi bobot lebih besar.

Dan ada harga lain: kalau proses pendek terus berdatangan, proses panjang itu **tidak pernah kebagian sama sekali**. Itulah starvation.
`
    },
    {
      bahasa: 'python',
      kode: '# Round Robin: quantum menentukan segalanya\n\n# quantum = 100 -> mirip FCFS\n#   P1 jalan penuh 24, P2 baru mulai di detik 24\n#   waktu tanggap P3 = 27, BURUK untuk interaktif\n\n# quantum = 1 -> tanggap bagus, tapi boros\n#   30 proses x context switch tiap 1 satuan\n#   sebagian besar waktu habis untuk BERPINDAH\n\n# quantum = 4 -> jalan tengah\n#   umumnya dipilih supaya 80% proses selesai\n#   dalam satu quantum tanpa perlu digilir',
      penjelasan: `
Pemilihan **quantum** adalah pertukaran paling jelas di seluruh topik penjadwalan, dan kedua ujungnya sama-sama buruk.

**Quantum terlalu besar** membuat Round Robin **berubah menjadi FCFS**. Kalau quantum-nya lebih panjang daripada hampir semua proses, tidak ada yang pernah benar-benar digilir — masing-masing selesai dalam jatahnya. Waktu tanggapnya memburuk, dan seluruh keunggulan Round Robin hilang.

**Quantum terlalu kecil** menimbulkan masalah yang berbeda. Ingat dari topik Proses & Thread bahwa **context switch tidak gratis**: menyimpan register, memuat register, dan yang paling mahal, **cache yang jadi tidak berguna**.

Kalau quantum-nya 1 milidetik sementara context switch memakan 0,1 milidetik, maka **10 persen waktu CPU habis hanya untuk berpindah**. Sistemnya terlihat sibuk penuh tetapi pekerjaan yang benar-benar selesai jauh lebih sedikit.

Aturan praktis yang lazim dipakai: **pilih quantum supaya sekitar 80 persen proses selesai dalam satu quantum**. Dengan begitu sebagian besar proses tidak perlu digilir sama sekali, sementara proses panjang tetap tidak bisa memonopoli CPU.

Perhatikan satu hal yang membedakan Round Robin dari yang lain: ia **tidak unggul di waktu tunggu rata-rata** — SJF mengalahkannya. Yang diunggulkan Round Robin adalah **waktu tanggap** dan **pemerataan**.

Dan itulah yang sebenarnya kamu rasakan sebagai pengguna. Ketika kamu mengetik, kamu tidak peduli berapa waktu tunggu rata-rata seluruh sistem — kamu peduli **hurufnya muncul segera**. Round Robin menjamin tidak ada proses yang menunggu lebih dari jumlah proses dikali quantum sebelum mendapat giliran.

Inilah contoh nyata kenapa **"algoritma terbaik" bergantung pada apa yang kamu ukur.**
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Membandingkan empat algoritma penjadwalan
# ============================================

def hitung(nama_algo, jadwal, durasi):
    """jadwal = daftar (nama, mulai, selesai) potongan eksekusi."""
    selesai_akhir = {}
    mulai_pertama = {}
    for nama, mulai, selesai in jadwal:
        selesai_akhir[nama] = selesai
        if nama not in mulai_pertama:
            mulai_pertama[nama] = mulai

    print("  " + nama_algo)
    total_tunggu = total_selesai = total_tanggap = 0
    for nama in sorted(durasi):
        turnaround = selesai_akhir[nama]          # semua datang di t=0
        tunggu = turnaround - durasi[nama]
        tanggap = mulai_pertama[nama]
        total_tunggu += tunggu
        total_selesai += turnaround
        total_tanggap += tanggap
        print("    " + nama + "  durasi " + str(durasi[nama]).rjust(2) +
              "   tunggu " + str(tunggu).rjust(3) +
              "   selesai " + str(turnaround).rjust(3) +
              "   tanggap " + str(tanggap).rjust(3))
    n = len(durasi)
    print("    rata-rata: tunggu " + format(total_tunggu/n, "5.1f") +
          "   selesai " + format(total_selesai/n, "5.1f") +
          "   tanggap " + format(total_tanggap/n, "5.1f"))
    print("")
    return total_tunggu / n


durasi = {"P1": 24, "P2": 3, "P3": 3}

print("Tiga proses, semua datang pada waktu 0:")
print("  P1 = 24, P2 = 3, P3 = 3")
print("")

# ---------- FCFS: urutan kedatangan ----------
jadwal_fcfs = [("P1", 0, 24), ("P2", 24, 27), ("P3", 27, 30)]
w_fcfs = hitung("FCFS (urutan datang: P1, P2, P3)", jadwal_fcfs, durasi)

# ---------- SJF: terpendek dulu ----------
jadwal_sjf = [("P2", 0, 3), ("P3", 3, 6), ("P1", 6, 30)]
w_sjf = hitung("SJF (terpendek dulu: P2, P3, P1)", jadwal_sjf, durasi)

# ---------- Round Robin quantum 4 ----------
def round_robin(durasi, quantum):
    sisa = dict(durasi)
    antre = list(durasi)
    waktu = 0
    jadwal = []
    while antre:
        p = antre.pop(0)
        jalan = min(quantum, sisa[p])
        jadwal.append((p, waktu, waktu + jalan))
        waktu += jalan
        sisa[p] -= jalan
        if sisa[p] > 0:
            antre.append(p)
    return jadwal

w_rr4 = hitung("Round Robin (quantum 4)", round_robin(durasi, 4), durasi)
w_rr1 = hitung("Round Robin (quantum 1)", round_robin(durasi, 1), durasi)


# ============================================
# Kesimpulan: tidak ada yang menang di segalanya
# ============================================
print("=" * 52)
print("waktu tunggu rata-rata terkecil : SJF (" +
      format(w_sjf, ".1f") + ")")
print("waktu tanggap terbaik           : Round Robin quantum kecil")
print("")
print("SJF menang di waktu tunggu, TAPI:")
print("  - durasinya harus diketahui lebih dulu (di dunia nyata: tidak)")
print("  - proses panjang bisa kelaparan kalau yang pendek terus datang")
print("")
print("Round Robin kalah di waktu tunggu, TAPI:")
print("  - tidak ada proses yang menunggu lama untuk MULAI")
print("  - itulah yang kamu rasakan saat mengetik")
print("")
print("Yang 'terbaik' bergantung pada apa yang kamu ukur.")


# ============================================
# Starvation pada Priority Scheduling, dan obatnya
# ============================================

def simulasi_prioritas(pakai_aging, langkah=24):
    """Tiap satuan waktu datang satu proses berprioritas tinggi.
       P_rendah berprioritas 1, yang tinggi berprioritas 9."""
    antrean = [["P_rendah", 1, 0]]        # [nama, prioritas, lama tunggu]
    kapan_rendah_jalan = None

    for t in range(1, langkah + 1):
        antrean.append(["P_tinggi_" + str(t), 9, 0])
        for item in antrean:
            item[2] += 1                  # semua bertambah waktu tunggunya

        def efektif(x):
            # aging: tiap 2 satuan menunggu menaikkan prioritas 1 tingkat
            return x[1] + (x[2] // 2 if pakai_aging else 0)

        pilih = max(antrean, key=efektif)
        if pilih[0] == "P_rendah" and kapan_rendah_jalan is None:
            kapan_rendah_jalan = t
        antrean.remove(pilih)

    return kapan_rendah_jalan


print("")
print("--- starvation pada priority scheduling ---")
print("  P_rendah (prioritas 1) menunggu, sementara tiap satuan")
print("  waktu datang satu proses baru berprioritas 9.")
print("")

tanpa = simulasi_prioritas(pakai_aging=False)
dengan = simulasi_prioritas(pakai_aging=True)

if tanpa is None:
    print("  TANPA aging : P_rendah TIDAK PERNAH jalan (starvation)")
else:
    print("  TANPA aging : P_rendah jalan pada t=" + str(tanpa))

if dengan is None:
    print("  DENGAN aging: P_rendah masih belum jalan")
else:
    print("  DENGAN aging: P_rendah jalan pada t=" + str(dengan))

print("")
print("  Aging menaikkan prioritas efektif seiring lama menunggu,")
print("  sehingga cepat atau lambat proses rendah PASTI kebagian.")`
  },

  output: `Tiga proses, semua datang pada waktu 0:
  P1 = 24, P2 = 3, P3 = 3

  FCFS (urutan datang: P1, P2, P3)
    P1  durasi 24   tunggu   0   selesai  24   tanggap   0
    P2  durasi  3   tunggu  24   selesai  27   tanggap  24
    P3  durasi  3   tunggu  27   selesai  30   tanggap  27
    rata-rata: tunggu  17.0   selesai  27.0   tanggap  17.0

  SJF (terpendek dulu: P2, P3, P1)
    P1  durasi 24   tunggu   6   selesai  30   tanggap   6
    P2  durasi  3   tunggu   0   selesai   3   tanggap   0
    P3  durasi  3   tunggu   3   selesai   6   tanggap   3
    rata-rata: tunggu   3.0   selesai  13.0   tanggap   3.0

  Round Robin (quantum 4)
    P1  durasi 24   tunggu   6   selesai  30   tanggap   0
    P2  durasi  3   tunggu   4   selesai   7   tanggap   4
    P3  durasi  3   tunggu   7   selesai  10   tanggap   7
    rata-rata: tunggu   5.7   selesai  15.7   tanggap   3.7

  Round Robin (quantum 1)
    P1  durasi 24   tunggu   6   selesai  30   tanggap   0
    P2  durasi  3   tunggu   5   selesai   8   tanggap   1
    P3  durasi  3   tunggu   6   selesai   9   tanggap   2
    rata-rata: tunggu   5.7   selesai  15.7   tanggap   1.0

====================================================
waktu tunggu rata-rata terkecil : SJF (3.0)
waktu tanggap terbaik           : Round Robin quantum kecil

SJF menang di waktu tunggu, TAPI:
  - durasinya harus diketahui lebih dulu (di dunia nyata: tidak)
  - proses panjang bisa kelaparan kalau yang pendek terus datang

Round Robin kalah di waktu tunggu, TAPI:
  - tidak ada proses yang menunggu lama untuk MULAI
  - itulah yang kamu rasakan saat mengetik

Yang 'terbaik' bergantung pada apa yang kamu ukur.

--- starvation pada priority scheduling ---
  P_rendah (prioritas 1) menunggu, sementara tiap satuan
  waktu datang satu proses baru berprioritas 9.

  TANPA aging : P_rendah TIDAK PERNAH jalan (starvation)
  DENGAN aging: P_rendah jalan pada t=16

  Aging menaikkan prioritas efektif seiring lama menunggu,
  sehingga cepat atau lambat proses rendah PASTI kebagian.`,

  proyek: [
    {
      nama: 'UAS Sistem Operasi, replica set MongoDB di dua VM Ubuntu',
      isi: `Kedua VM UAS kami masing-masing diberi **2 vCPU** (dari berkas \`.vbox\`). Log VirtualBox mengenali CPU host sebagai Intel Comet Lake, yaitu i5-10500H dengan 6 core dan 12 thread. Penjadwalannya berlapis tiga:

- Di dalam tiap VM, penjadwal Linux membagi 2 vCPU ke thread mongod, sshd, dan proses lain.
- Di Windows, setiap vCPU hanyalah satu thread milik proses VirtualBox. Thread itu dijadwalkan bersama browser, VS Code, PowerShell yang menjalankan SSH, dan klien Java yang mengirim data.
- Baru di bawahnya ada 12 thread perangkat keras.

Total 4 vCPU masih di bawah 12 thread fisik, jadi CPU bukan hambatan utama di UAS ini. Yang lebih sempit justru RAM-nya (lihat topik Manajemen Memori). Kalau host sedang sibuk, Linux di dalam VM bisa "kehilangan" waktu tanpa melihat penyebabnya. Sebagian hypervisor melaporkannya sebagai kolom \`st\` (steal) di \`top\`.

Di folder kuliah yang sama ada makalah "Thread Scheduling for Multiprogrammed Multiprocessors" (Arora, Blumofe, Plaxton). Makalah itu memodelkan situasi berlapis ini: penjadwal tingkat pengguna menaruh thread ke sejumlah proses, sementara kernel di bawahnya bebas mengambil prosesor kapan saja, sehingga diperlakukan sebagai lawan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyimpulkan SJF adalah algoritma terbaik karena waktu tunggu rata-ratanya paling kecil.',
      kenapa: 'SJF memang terbukti optimal untuk ukuran itu, tetapi menuntut durasi proses diketahui lebih dulu, padahal sistem operasi tidak bisa mengetahuinya. Selain itu proses panjang bisa kelaparan kalau proses pendek terus berdatangan. Menyimpulkan terbaik dari satu ukuran saja mengabaikan kedua persoalan itu.',
      benar: 'Sebutkan ukuran mana yang dimenangkan, lalu sebutkan harganya. SJF unggul di waktu tunggu rata-rata tetapi tidak bisa diterapkan murni di sistem nyata.'
    },
    {
      salah: 'Menukar waktu tunggu dengan waktu tanggap.',
      kenapa: 'Waktu tunggu adalah total lama berada di antrean Ready, sedangkan waktu tanggap adalah lama sampai pertama kali mendapat CPU. Perbedaannya paling terasa pada Round Robin: waktu tunggunya bisa besar tetapi waktu tanggapnya sangat kecil, dan justru yang kedua itulah yang dirasakan pengguna interaktif.',
      benar: 'Ingat bahwa waktu tanggap hanya sampai sentuhan pertama, sedangkan waktu tunggu menjumlahkan seluruh penantian termasuk yang di tengah-tengah.'
    },
    {
      salah: 'Mengira memperkecil quantum Round Robin selalu memperbaiki kinerja.',
      kenapa: 'Quantum yang terlalu kecil membuat context switch terjadi sangat sering, dan tiap perpindahan memakan waktu sekaligus membuat isi cache tidak berguna. Pada quantum 1 milidetik dengan switch 0,1 milidetik, sepersepuluh waktu CPU habis hanya untuk berpindah. Sistemnya terlihat sibuk penuh padahal pekerjaan yang selesai lebih sedikit.',
      benar: 'Pilih quantum supaya sekitar 80 persen proses selesai dalam satu quantum. Perhitungkan biaya context switch, bukan cuma waktu tanggapnya.'
    },
    {
      salah: 'Memakai penjadwalan non-preemptive untuk sistem interaktif.',
      kenapa: 'Proses yang sedang berjalan tidak bisa diganggu sampai selesai, sehingga satu proses yang berhitung lama akan membekukan seluruh sistem. Pengguna tidak bisa menggerakkan kursor atau mengetik sampai proses itu selesai dengan sendirinya.',
      benar: 'Pakai penjadwalan preemptive untuk sistem interaktif. Non-preemptive hanya cocok untuk sistem batch yang tidak menuntut tanggapan cepat.'
    },
    {
      salah: 'Menganggap starvation pada Priority Scheduling tidak bisa diatasi.',
      kenapa: 'Ada penyelesaian baku bernama aging, yaitu menaikkan prioritas proses secara bertahap seiring lamanya ia menunggu. Dengan begitu proses berprioritas rendah pada akhirnya pasti terpilih. Tidak menyebut aging membuat jawaban soal tentang starvation jadi tidak lengkap.',
      benar: 'Sebut aging sebagai penyelesaiannya, dan jelaskan bahwa prioritas efektif adalah gabungan prioritas awal dengan lamanya menunggu.'
    }
  ],

  analogi: `Bayangkan satu kasir melayani antrean.

**FCFS** adalah antre biasa: siapa datang duluan dilayani duluan. Terasa adil — sampai ada satu orang di depan yang **belanja sebulan penuh**, dan sepuluh orang di belakangnya yang cuma beli permen harus menunggu setengah jam. Itulah **convoy effect**.

**SJF** adalah kasir yang melihat isi keranjang semua orang, lalu melayani yang **paling sedikit belanjaannya** dulu. Total penantian semua orang jadi paling kecil — itu bisa dibuktikan.

Tapi dua masalahnya nyata. Pertama, kasir **tidak bisa tahu** isi keranjang sebelum dihitung — di dunia nyata dia cuma bisa menebak dari kebiasaan pelanggan itu. Kedua, orang yang belanja sebulan itu **tidak akan pernah dilayani** selama masih ada yang datang membeli permen.

**Round Robin** adalah kasir yang memberi **setiap orang lima menit**, lalu menyuruhnya kembali ke belakang antrean kalau belum selesai.

Total penantiannya **lebih buruk** daripada SJF. Tapi perhatikan apa yang berubah: **tidak ada seorang pun yang berdiri setengah jam tanpa disentuh**. Semua merasa dilayani. Dan itulah yang kamu rasakan saat mengetik — kamu tidak peduli statistik seluruh sistem, kamu peduli **hurufmu muncul sekarang**.

Sekarang soal **quantum**. Kalau jatahnya **satu jam**, itu sama saja dengan FCFS — semua selesai dalam jatahnya, tidak ada yang digilir. Kalau jatahnya **sepuluh detik**, kasirnya menghabiskan lebih banyak waktu **menggeser orang** daripada memindai barang. Antreannya sibuk luar biasa dan hampir tidak ada yang selesai.

Dan **priority scheduling tanpa aging** adalah antrean yang selalu mendahulukan anggota VIP. Kalau VIP terus berdatangan, pelanggan biasa itu **bisa duduk di situ sampai toko tutup**. **Aging** adalah aturan bahwa setiap sepuluh menit menunggu, statusmu naik satu tingkat — sehingga cepat atau lambat, kamu pasti kebagian.`,

  latihan: [
    'Tiga proses datang pada waktu 0 dengan durasi P1=24, P2=3, P3=3. Hitung waktu tunggu rata-rata untuk FCFS dan SJF, lalu jelaskan kenapa selisihnya sebesar itu.',
    'Jelaskan apa itu convoy effect, dan tunjukkan susunan antrean yang memicunya.',
    'Jelaskan perbedaan waktu tunggu, waktu penyelesaian, dan waktu tanggap. Algoritma mana yang unggul pada masing-masing ukuran?',
    'Jelaskan pengaruh quantum yang terlalu besar dan terlalu kecil pada Round Robin. Sebutkan aturan praktis untuk memilihnya.',
    'Jelaskan kenapa SJF terbukti optimal untuk waktu tunggu rata-rata, lalu sebutkan dua alasan kenapa ia tetap tidak bisa dipakai murni di sistem nyata.',
    'Jelaskan apa itu starvation pada Priority Scheduling dan bagaimana aging mengatasinya. Tuliskan satu rumus prioritas efektif yang memperhitungkan lama menunggu.'
  ],
  kunci: [
    {
      petunjuk: 'Waktu tunggu di sini sama dengan waktu mulai, karena semuanya datang pada waktu 0.',
      jawab: `**FCFS** (P1, P2, P3): menunggu 0, 24, dan 27. Rata-rata 51 / 3 = **17**.

**SJF** (P2, P3, P1): menunggu 0, 3, dan 6. Rata-rata 9 / 3 = **3**.

Di FCFS, 24 satuan milik P1 dibebankan ke **dua** proses di belakangnya. Di SJF, P1 berada paling belakang sehingga tidak ada yang menunggunya. Total kerjanya tetap 30 di kedua cara.`
    },
    {
      petunjuk: 'Pikirkan satu truk lambat di jalan satu lajur.',
      jawab: `**Convoy effect**: banyak proses pendek tertahan di belakang satu proses panjang, sehingga waktu tunggu rata-ratanya melonjak.

Pemicunya antrean FCFS dengan yang panjang di **depan**: P1=24, P2=3, P3=3 memberi rata-rata 17. Kalau urutan datangnya P2, P3, P1, hasilnya 3 walaupun algoritmanya sama.

Akibat lainnya, perangkat I/O ikut menganggur. Proses pendek yang sebenarnya hanya butuh CPU sebentar untuk meminta disk tidak sempat memintanya.`
    },
    {
      petunjuk: 'Ketiganya dihitung sejak proses datang. Bedanya, dihitung sampai kapan?',
      jawab: `| Ukuran | Dihitung | Unggul |
|---|---|---|
| Waktu tunggu | jumlah waktu di antrean Ready | SJF, atau SRTF kalau datangnya tidak bersamaan |
| Waktu penyelesaian | datang sampai selesai | SJF juga, karena sama dengan waktu tunggu ditambah durasi |
| Waktu tanggap | datang sampai pertama kali jalan | Round Robin, untuk banyak proses dengan quantum kecil |

Contoh dengan 24, 3, 3 dan quantum 4: Round Robin mulai menjalankan prosesnya pada waktu 0, 4, dan 7. FCFS pada 0, 24, dan 27.`
    },
    {
      petunjuk: 'Coba bayangkan quantum sebesar satu jam, lalu sebesar satu mikrodetik.',
      jawab: `- **Terlalu besar**: setiap proses selesai sebelum jatahnya habis, jadi sama saja dengan FCFS. Sistem terasa lambat menanggapi.
- **Terlalu kecil**: CPU habis untuk berpindah. Kalau perpindahannya 0,1 ms dan quantumnya 0,1 ms, separuh waktunya terbuang.

**Aturan praktis**: quantum harus jauh lebih besar daripada waktu context switch, dan sekitar 80 persen pemakaian CPU sebaiknya selesai dalam satu quantum. Umumnya 10 sampai 100 ms.

Hitungan cepat: quantum 10 ms dan perpindahan 0,1 ms berarti yang terbuang 0,1 / 10,1, sekitar 1 persen.`
    },
    {
      petunjuk: 'Tukar dua proses bersebelahan yang urutannya panjang lalu pendek. Siapa yang untung, dan berapa?',
      jawab: `**Bukti dengan pertukaran.** Misalkan ada proses panjang L tepat di depan proses pendek S. Kalau keduanya ditukar:

- S mulai lebih awal sebanyak L
- L mulai lebih lambat sebanyak S
- proses lain tidak berubah

Total waktu tunggu berubah sebesar S − L, yang nilainya **negatif**. Jadi setiap pasangan yang terbalik selalu bisa diperbaiki, sampai semuanya urut dari yang terpendek. Bukti ini berlaku kalau semua proses sudah datang.

**Kenapa tidak dipakai murni**

1. Durasi berikutnya tidak diketahui. Sistem hanya bisa menebak dari riwayatnya.
2. Proses panjang bisa kelaparan kalau yang pendek terus berdatangan.`
    },
    {
      petunjuk: 'Prioritasnya harus naik mengikuti lama menunggu.',
      jawab: `**Starvation**: proses berprioritas rendah tidak pernah jalan karena selalu ada yang lebih tinggi. **Aging** menaikkan prioritasnya sedikit demi sedikit selama menunggu.

Rumusnya, dengan angka besar berarti lebih penting:

\`prioritas efektif = prioritas dasar + (lama menunggu / k)\`

Contoh: k = 2 detik, prioritas dasar 1, dan pesaingnya selalu baru datang dengan prioritas 9. Setelah menunggu lebih dari (9 − 1) × 2 = **16 detik**, ia mengalahkan semua pendatang baru.

Makin kecil k, makin cepat ia naik, tetapi makin kabur juga arti prioritas aslinya. Setelah mendapat giliran, tambahannya dihapus.`
    }
  ]
});

TOPICS.push({
  id: 'so-memori',
  judul: 'Manajemen Memori & Virtual Memory',
  kategori: 'sistem-operasi',
  tag: ['memori', 'paging', 'virtual memory', 'page fault', 'MMU', 'thrashing'],
  ringkas: 'Bagaimana banyak program muat di RAM yang terbatas — dan berpura-pura punya memori lebih besar.',

  fungsi: `**Memahami bagaimana program mendapat memori, dan kenapa ia bisa memakai lebih banyak daripada RAM yang ada.**

Terpakai di:

- **Menelusuri masalah memori** — kenapa program lambat saat RAM hampir penuh
- **Memahami kebocoran memori** dan cara menemukannya
- **Menjelaskan swap** — kenapa komputer tersendat parah saat RAM habis
- **Menjalankan peladen** — mengatur batas memori container
- **Keamanan** — mengapa satu program tidak bisa membaca memori program lain

Yang paling sering terasa dalam praktik: **thrashing**. Saat RAM habis, sistem menghabiskan lebih banyak waktu memindahkan halaman ke disk daripada bekerja — dan komputer terasa membeku meski CPU-nya tidak sibuk.`,

  feynman: {
    inti: `RAM adalah **meja belajar**, disk adalah **lemari**. Virtual memory membuat setiap program merasa punya meja sendiri yang luas. Saat meja asli penuh, sistem operasi diam-diam memindahkan buku yang jarang dibuka ke lemari (paging ke disk). Hasilnya tetap jalan, tetapi lambat, karena bolak-balik ke lemari jauh lebih lama daripada mengambil dari meja.

Menyalakan VM berarti **menjanjikan sebagian meja** kepada komputer lain di dalam laptopmu. Kalau total janji melebihi meja yang kosong, Windows harus menutup selisihnya dengan lemari.`,
    istilah: [
      { awam: 'meja belajar', teknis: 'RAM fisik' },
      { awam: 'lemari', teknis: 'page file / swap di disk' },
      { awam: 'memindahkan buku ke lemari', teknis: 'paging out' },
      { awam: 'menjanjikan meja lebih dari yang ada', teknis: 'overcommit memori' },
      { awam: 'lemari yang membesar sesuai isi', teknis: 'disk VDI dinamis (dialokasikan saat dibutuhkan)' }
    ],
    uji: [
      'Berapa RAM yang dijanjikan ke dua VM UAS, dan berapa RAM host yang sedang bebas?',
      'Dari mana Windows mendapat RAM tambahan ketika janji melebihi yang bebas?',
      'Kenapa berkas disk VM hanya sekitar 5 GB padahal kapasitas disk VM-nya lebih besar?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa membaca pemakaian memori sebuah program, menemukan kebocoran, dan menjelaskan kenapa memori virtual bisa lebih besar dari RAM.`,
    alat: [
      'Python 3 dengan `tracemalloc`',
      'htop atau Task Manager',
      'valgrind untuk C kalau tersedia'
    ],
    langkah: [
      { judul: 'Lihat peta memori sebuah proses',
        isi: `Di Linux: \`cat /proc/[pid]/maps\`

Kamu akan melihat bagian terpisah untuk kode, data, heap, stack, dan pustaka bersama.

Perhatikan bahwa alamatnya **virtual** — dua proses bisa punya alamat yang sama persis dan tidak bertabrakan.` },
      { judul: 'Bedakan memori virtual dan fisik',
        isi: `Di \`htop\`, kolom \`VIRT\` adalah memori virtual dan \`RES\` adalah yang benar-benar di RAM.

\`VIRT\` sering **jauh lebih besar** — karena mencakup yang dipesan tetapi belum dipakai, dan pustaka yang dibagi dengan proses lain.

Yang perlu kamu perhatikan saat menelusuri masalah adalah \`RES\`.` },
      { judul: 'Temukan kebocoran memori di Python',
        isi: `Pakai \`tracemalloc\`:

- \`tracemalloc.start()\` di awal
- jalankan bagian yang dicurigai
- \`tracemalloc.take_snapshot()\` lalu tampilkan sepuluh besar

Ia menyebutkan **baris mana** yang paling banyak mengalokasikan. Jauh lebih cepat daripada menebak.` },
      { judul: 'Buat kebocoran dengan sengaja',
        isi: `Buat daftar global, lalu tambahkan data ke dalamnya di dalam perulangan tanpa pernah dibuang.

Amati \`RES\` di htop naik terus. Inilah bentuk kebocoran paling umum di bahasa bergarbage collector: **objek masih dirujuk sehingga tidak pernah dibersihkan**.

Kebocoran di Python bukan lupa membebaskan, melainkan **lupa melepaskan rujukan**.` },
      { judul: 'Amati thrashing',
        isi: `**Hati-hati, ini bisa membuat komputermu tidak responsif sementara.** Lakukan saat tidak ada pekerjaan penting terbuka.

Alokasikan memori terus-menerus sampai mendekati kapasitas RAM, sambil mengamati kolom swap di htop.

Kamu akan melihat sistem mulai memindahkan halaman ke disk, dan semuanya melambat drastis. Hentikan programnya begitu terlihat.` },
      { judul: 'Hitung fragmentasi',
        isi: `Alokasikan seribu blok kecil, bebaskan yang berselang-seling, lalu coba alokasikan satu blok besar.

Total memori bebasnya cukup, tetapi tidak ada satu **potongan berurutan** yang cukup besar. Itulah **fragmentasi eksternal**.

Paging menyelesaikan ini dengan memecah memori menjadi halaman berukuran sama — dan itu alasan utama paging dipakai.` }
    ],
    cek: [
      'Kamu bisa membedakan kolom VIRT dan RES serta menjelaskan kenapa berbeda',
      'tracemalloc menunjukkan baris yang menyebabkan kebocoran buatanmu',
      'Kamu bisa menjelaskan kenapa fragmentasi membuat alokasi gagal meski memori bebas cukup'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
> **Catatan sumber:** sama seperti topik Penjadwalan, materi ini **tidak ada di berkas kuliahmu** dan disusun dari silabus Sistem Operasi baku.

Setiap proses merasa punya memori sendiri yang utuh dan berurutan mulai dari alamat nol. Padahal RAM fisiknya dibagi banyak proses sekaligus, dan letaknya berserakan. **Sistem operasi yang menciptakan ilusi itu.**

**Alamat logis dan alamat fisik**

- **Alamat logis** (*virtual*) — yang dilihat program. Selalu dimulai dari nol.
- **Alamat fisik** — letak sesungguhnya di RAM.

Yang menerjemahkan keduanya adalah **MMU** (*Memory Management Unit*), sebuah perangkat keras di dalam CPU. Penerjemahannya terjadi pada **setiap** akses memori — karena itu ia harus sangat cepat, dan tidak bisa dikerjakan perangkat lunak.

**Paging**

Gagasan intinya: **jangan memaksa memori proses berada di satu potongan berurutan.**

- Memori logis dibagi menjadi potongan berukuran tetap bernama **page**
- Memori fisik dibagi menjadi potongan berukuran sama bernama **frame**
- **Page mana menempati frame mana** dicatat di **tabel halaman** (*page table*)

Ukuran page yang lazim adalah **4 KB**.

Keuntungan besarnya: **fragmentasi eksternal hilang sepenuhnya.** Karena semua potongan berukuran sama, page mana pun muat di frame mana pun. Tidak ada lagi lubang yang terlalu kecil untuk dipakai.

Yang tersisa hanya **fragmentasi internal** — sisa ruang di page terakhir yang tidak terpakai penuh. Rata-rata setengah page per proses, dan itu dianggap harga yang murah.

**Virtual memory**

Kalau page bisa ditaruh di frame mana saja, ia juga bisa **tidak ditaruh di RAM sama sekali** — melainkan disimpan di disk, dan baru dimuat saat dibutuhkan.

Inilah **virtual memory**, dan akibatnya besar:

- Program bisa **lebih besar daripada RAM**
- **Lebih banyak proses** muat bersamaan
- Bagian program yang tidak pernah dipakai **tidak pernah memakan RAM**

**Page fault**

Ketika program mengakses page yang **tidak ada di RAM**, terjadi **page fault**:

- MMU menyadari page-nya tidak ada
- Sistem operasi mengambil alih
- Page-nya dibaca dari disk ke frame kosong
- Kalau tidak ada frame kosong, **satu page lama digusur**
- Instruksi yang tadi gagal **diulang**

Perhatikan bahwa page fault **bukan kesalahan program**. Ia bagian normal dari cara kerja sistem. Yang mahal adalah **biayanya**: akses RAM sekitar 100 nanodetik, akses disk bisa **jutaan** nanodetik. Satu page fault setara puluhan ribu akses RAM.

**Algoritma penggantian page**

Page mana yang digusur saat RAM penuh?

- **FIFO** — yang paling lama berada di RAM. Sederhana, tetapi bisa menggusur page yang justru sering dipakai. Ia juga bisa mengalami **anomali Belady**: menambah frame malah **menambah** page fault.
- **LRU** (*Least Recently Used*) — yang paling lama tidak dipakai. Paling mendekati optimal, dan sesuai prinsip lokalitas yang kamu pelajari di Orkom.
- **Optimal** — menggusur yang paling lama tidak akan dipakai di masa depan. **Mustahil diterapkan** karena butuh mengetahui masa depan, tetapi berguna sebagai pembanding.

**Thrashing**

Kalau proses terlalu banyak, tiap proses tidak kebagian cukup frame. Akibatnya page fault terus-menerus, dan sistem **menghabiskan lebih banyak waktu memindahkan page daripada bekerja**.

Gejalanya khas: **CPU hampir menganggur, disk sibuk penuh, dan sistem terasa membeku.** Penyelesaiannya justru **mengurangi** jumlah proses, bukan menambah.

**TLB: singgahan untuk tabel halaman**

Tabel halaman tersimpan di memori. Jadi setiap akses sebenarnya butuh **dua** kali ke memori: mencari frame-nya, lalu mengambil datanya. **TLB** menyimpan terjemahan yang baru dipakai supaya langkah pertama bisa dilewati.

Misalkan sekali akses memori 100 ns dan TLB berhasil 98 persen. Rata-ratanya 0,98 × 100 + 0,02 × 200 = **102 ns**, bukan 200 ns. Waktu TLB sendiri diabaikan di sini.

Saat berpindah proses, isi TLB milik proses lama tidak berlaku lagi. Ini salah satu biaya tersembunyi context switch.

**Copy-on-write**

\`fork()\` tidak langsung menyalin seluruh memori. Induk dan anak **berbagi** halaman yang sama, ditandai hanya baca. Begitu salah satunya menulis, barulah halaman **itu saja** yang disalin.

Karena itu \`fork()\` yang langsung diikuti \`exec()\` tetap murah, walaupun prosesnya memakai memori besar.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Alamat logis -> alamat fisik\n#\n# Ukuran page 4 KB = 4096 byte\n# Alamat logis dipecah dua bagian:\n#   nomor page  = alamat // 4096\n#   offset      = alamat %  4096\n\nalamat_logis = 9000\nnomor_page = alamat_logis // 4096      # 2\noffset     = alamat_logis %  4096      # 808\n\n# Tabel halaman: page 2 ada di frame 7\ntabel = {0: 5, 1: 3, 2: 7}\nframe = tabel[nomor_page]              # 7\n\nalamat_fisik = frame * 4096 + offset   # 29480',
      penjelasan: `
Perhatikan bahwa **offset tidak pernah diterjemahkan**. Ia disalin apa adanya dari alamat logis ke alamat fisik.

Itu bukan kebetulan — ia akibat langsung dari ukuran page dan frame yang **sama persis**. Kalau page 2 dipindahkan ke frame 7, letak sebuah byte **di dalam** page itu tidak berubah sama sekali. Yang berpindah cuma seluruh potongannya.

Karena itu penerjemahannya sangat murah di perangkat keras. Kalau ukuran page adalah pangkat dua, pembagian dan sisa bagi **tidak perlu dihitung sama sekali** — nomor page adalah bit-bit atas alamat, dan offset adalah bit-bit bawahnya. MMU cukup **memotong** alamatnya, lalu mengganti bagian atasnya dengan nomor frame.

Ini alasan yang sama dengan kenapa jumlah saluran cache selalu pangkat dua, yang kamu pelajari di topik Pemetaan Cache.

Sekarang persoalan yang muncul: **tabel halaman itu sendiri berada di memori.** Artinya setiap akses memori butuh **dua** akses: satu untuk membaca tabel halaman, satu untuk data yang sebenarnya. Kecepatannya jadi setengah.

Penyelesaiannya adalah **TLB** (*Translation Lookaside Buffer*), yaitu **cache khusus untuk tabel halaman** yang berada di dalam MMU. Ia menyimpan penerjemahan yang baru-baru ini dipakai.

Kalau penerjemahannya ada di TLB — disebut **TLB hit** — penerjemahan selesai tanpa menyentuh memori sama sekali. Karena prinsip lokalitas, hit rate TLB biasanya di atas 99 persen.

Jadi pola yang sama muncul lagi: **ada yang lambat tapi besar, maka taruh salinan yang sering dipakai di tempat kecil yang cepat.** Kamu sudah bertemu pola ini pada cache di Orkom, dan akan bertemu lagi di indeks basis data.
`
    },
    {
      bahasa: 'python',
      kode: '# Thrashing: gejalanya berlawanan dengan dugaan\n#\n# Sistem lambat -> naluri: "tambah prosesnya biar produktif"\n# Kenyataannya:  makin banyak proses\n#                -> tiap proses makin sedikit frame\n#                -> page fault makin sering\n#                -> disk makin sibuk\n#                -> CPU makin menganggur\n#                -> sistem makin lambat\n#\n# Ciri khas: CPU hampir 0%, disk 100%, sistem membeku\n# Obatnya: KURANGI proses, jangan tambah',
      penjelasan: `
Thrashing adalah contoh terbaik dari sistem yang **rusak dengan cara yang menyesatkan**, karena gejalanya mendorongmu melakukan hal yang justru memperparah.

Ikuti lingkaran setannya:

- Terlalu banyak proses berebut frame, sehingga masing-masing kebagian sedikit.
- Dengan frame yang sedikit, tiap proses **terus-menerus** mengalami page fault.
- Semua proses menunggu disk, sehingga **CPU menganggur**.
- Sistem operasi melihat CPU menganggur dan menyimpulkan *"masih ada kapasitas"*, lalu **memasukkan lebih banyak proses**.
- Frame per proses makin sedikit lagi. Lingkarannya mengencang.

Yang membuatnya jahat: **indikator yang biasa kamu percaya justru berbohong.** Pemakaian CPU rendah biasanya berarti sistem santai. Di sini, CPU rendah justru tanda sistem sedang sekarat.

Cara mengenalinya dari luar: **CPU hampir nol, disk seratus persen, dan sistem tidak menanggapi apa pun.** Kalau kamu pernah membuka terlalu banyak aplikasi berat sampai komputer membeku dan lampu hard disk menyala terus, itulah yang terjadi.

Penyelesaiannya berlawanan dengan naluri: **kurangi jumlah proses**, bukan tambah. Menutup beberapa aplikasi mengembalikan sistem jauh lebih cepat daripada menunggu.

Kaitannya dengan **prinsip lokalitas** langsung. Setiap proses punya kumpulan page yang sedang aktif dipakai, disebut **working set**. Selama working set-nya muat di frame yang tersedia, page fault jarang terjadi. Begitu tidak muat, page fault meledak.

Karena itu sistem operasi modern memakai **model working set**: perkirakan berapa frame yang benar-benar dibutuhkan tiap proses, lalu **jangan menerima proses baru** kalau jumlah keseluruhannya melebihi frame yang ada.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Paging: penerjemahan alamat & penggantian page
# ============================================

UKURAN_PAGE = 4096

def terjemah(alamat_logis, tabel):
    nomor_page = alamat_logis // UKURAN_PAGE
    offset     = alamat_logis %  UKURAN_PAGE
    if nomor_page not in tabel:
        return None, nomor_page, offset          # PAGE FAULT
    fisik = tabel[nomor_page] * UKURAN_PAGE + offset
    return fisik, nomor_page, offset


tabel = {0: 5, 1: 3, 2: 7}

print("--- penerjemahan alamat (page 4 KB) ---")
for alamat in [0, 4096, 9000, 20000]:
    fisik, page, offset = terjemah(alamat, tabel)
    if fisik is None:
        print("  logis " + str(alamat).rjust(6) +
              "  -> page " + str(page) + " offset " + str(offset).rjust(4) +
              "   PAGE FAULT (tidak ada di RAM)")
    else:
        print("  logis " + str(alamat).rjust(6) +
              "  -> page " + str(page) + " offset " + str(offset).rjust(4) +
              "   -> frame " + str(tabel[page]) +
              "  fisik " + str(fisik))

print("")
print("  Perhatikan: OFFSET tidak pernah berubah.")
print("  Hanya nomor page yang diganti jadi nomor frame.")


# ============================================
# Membandingkan algoritma penggantian page
# ============================================

def fifo(urutan, jumlah_frame):
    frame, fault = [], 0
    for p in urutan:
        if p not in frame:
            fault += 1
            if len(frame) >= jumlah_frame:
                frame.pop(0)                 # yang paling lama masuk
            frame.append(p)
    return fault

def lru(urutan, jumlah_frame):
    frame, fault = [], 0
    for p in urutan:
        if p in frame:
            frame.remove(p)
            frame.append(p)                  # segarkan posisi
        else:
            fault += 1
            if len(frame) >= jumlah_frame:
                frame.pop(0)                 # paling lama tak dipakai
            frame.append(p)
    return fault

def optimal(urutan, jumlah_frame):
    frame, fault = [], 0
    for i, p in enumerate(urutan):
        if p not in frame:
            fault += 1
            if len(frame) >= jumlah_frame:
                # gusur yang paling lama TIDAK akan dipakai lagi
                jauh, korban = -1, frame[0]
                for f in frame:
                    if f in urutan[i+1:]:
                        jarak = urutan[i+1:].index(f)
                    else:
                        jarak = len(urutan)   # tidak dipakai lagi
                    if jarak > jauh:
                        jauh, korban = jarak, f
                frame.remove(korban)
            frame.append(p)
    return fault


urutan = [7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1]
print("")
print("--- page fault untuk urutan yang sama ---")
print("  urutan: " + " ".join(str(x) for x in urutan))
print("")
print("  frame   FIFO   LRU   Optimal")
for n in [3, 4]:
    print("    " + str(n) + "      " +
          str(fifo(urutan, n)).rjust(2) + "     " +
          str(lru(urutan, n)).rjust(2) + "      " +
          str(optimal(urutan, n)).rjust(2))


# ============================================
# Anomali Belady: menambah frame MENAMBAH fault
# ============================================
print("")
print("--- anomali Belady pada FIFO ---")
belady = [1,2,3,4,1,2,5,1,2,3,4,5]
print("  urutan: " + " ".join(str(x) for x in belady))
for n in [3, 4]:
    print("    FIFO " + str(n) + " frame -> " +
          str(fifo(belady, n)) + " page fault")
print("  Menambah frame justru MENAMBAH fault -- ini anomali Belady.")
print("  LRU tidak pernah mengalaminya:")
for n in [3, 4]:
    print("    LRU  " + str(n) + " frame -> " +
          str(lru(belady, n)) + " page fault")`
  },

  output: `--- penerjemahan alamat (page 4 KB) ---
  logis      0  -> page 0 offset    0   -> frame 5  fisik 20480
  logis   4096  -> page 1 offset    0   -> frame 3  fisik 12288
  logis   9000  -> page 2 offset  808   -> frame 7  fisik 29480
  logis  20000  -> page 4 offset 3616   PAGE FAULT (tidak ada di RAM)

  Perhatikan: OFFSET tidak pernah berubah.
  Hanya nomor page yang diganti jadi nomor frame.

--- page fault untuk urutan yang sama ---
  urutan: 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1

  frame   FIFO   LRU   Optimal
    3      15     12       9
    4      10      8       8

--- anomali Belady pada FIFO ---
  urutan: 1 2 3 4 1 2 5 1 2 3 4 5
    FIFO 3 frame -> 9 page fault
    FIFO 4 frame -> 10 page fault
  Menambah frame justru MENAMBAH fault -- ini anomali Belady.
  LRU tidak pernah mengalaminya:
    LRU  3 frame -> 10 page fault
    LRU  4 frame -> 8 page fault`,

  proyek: [
    {
      nama: 'UAS Sistem Operasi, replica set MongoDB di dua VM Ubuntu',
      isi: `Berkas \`.vbox\` dan log VirtualBox UAS kami (20 Juni 2025) mencatat angka-angka ini:

| Data | Primary | Secondary |
|---|---|---|
| RAM yang diberikan ke VM | 2.352 MB | 2.352 MB |
| RAM host bebas saat VM dinyalakan | 1.658 MB | 1.166 MB |
| Ukuran berkas disk (.vdi) | 5,16 GB | 5,19 GB |

RAM laptop saat itu tercatat 8.013 MB (7,8 GB). Dua VM dijanjikan total **4.704 MB**, padahal yang bebas ketika VM pertama dinyalakan hanya **1.658 MB**. Selama VM belum menyentuh seluruh jatahnya, janji itu belum menjadi masalah. Begitu keduanya benar-benar memakai jatahnya, selisihnya harus ditutup Windows dengan memindahkan halaman memori aplikasi lain ke page file di disk. Saat itulah seluruh laptop terasa tersendat.

Untuk data sekecil di UAS ini, Ubuntu Server 20.04 tanpa desktop sebenarnya cukup dengan sekitar 1 GB per VM. Menurunkan RAM VM ke 1.024 MB akan menyisakan ruang bagi host, sehingga browser dan klien Java tidak ikut tersendat.

Dua hal lain dari log yang terhubung ke topik ini:

- \`EnableLargePages = 1\`. VirtualBox memetakan RAM VM dengan halaman 2 MB, bukan 4 KB, supaya TLB tidak cepat penuh.
- Disk VDI bertipe dinamis. Berkasnya hanya sebesar yang sudah ditulis (sekitar 5 GB), bukan sebesar kapasitas disk VM. Idenya sama dengan demand paging: ruang baru diambil ketika benar-benar dipakai.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap page fault sebagai kesalahan atau bug program.',
      kenapa: 'Page fault adalah bagian normal dari cara kerja virtual memory, bukan kesalahan. Ia terjadi setiap kali program menyentuh bagian yang belum dimuat ke RAM. Menganggapnya bug membuat orang mencari kesalahan di kode padahal yang perlu diperhatikan adalah frekuensinya.',
      benar: 'Perlakukan page fault sebagai peristiwa biasa yang mahal. Yang perlu dikhawatirkan bukan adanya page fault, melainkan seberapa sering ia terjadi.'
    },
    {
      salah: 'Menambah jumlah proses ketika sistem terasa lambat karena thrashing.',
      kenapa: 'Makin banyak proses berarti tiap proses kebagian frame lebih sedikit, page fault makin sering, dan sistem makin lambat. Yang menyesatkan adalah indikator CPU yang terlihat menganggur, sehingga sistem maupun pengguna menyimpulkan masih ada kapasitas kosong padahal justru sedang sekarat.',
      benar: 'Kenali cirinya: CPU hampir nol, disk penuh, sistem membeku. Kurangi jumlah proses, jangan tambah.'
    },
    {
      salah: 'Menukar fragmentasi internal dengan fragmentasi eksternal.',
      kenapa: 'Fragmentasi eksternal adalah lubang di antara alokasi yang terlalu kecil untuk dipakai, dan paging menghapusnya sepenuhnya karena semua potongan berukuran sama. Fragmentasi internal adalah sisa ruang di dalam page terakhir yang tidak terpakai penuh, dan justru inilah yang tersisa pada paging.',
      benar: 'Ingat bahwa paging menghapus fragmentasi eksternal tetapi memunculkan fragmentasi internal sebesar rata-rata setengah page per proses.'
    },
    {
      salah: 'Mengira menambah frame selalu mengurangi page fault.',
      kenapa: 'Pada algoritma FIFO bisa terjadi anomali Belady, di mana menambah frame justru menambah page fault. Contohnya urutan tertentu menghasilkan sembilan fault dengan tiga frame tetapi sepuluh fault dengan empat frame. LRU tidak pernah mengalaminya karena termasuk algoritma tumpukan.',
      benar: 'Sebutkan bahwa anomali Belady hanya terjadi pada algoritma tertentu seperti FIFO. LRU dan Optimal kebal terhadapnya.'
    },
    {
      salah: 'Melupakan TLB saat menjelaskan penerjemahan alamat.',
      kenapa: 'Tanpa TLB, setiap akses memori butuh dua akses: satu membaca tabel halaman, satu membaca datanya, sehingga kecepatannya jadi setengah. Penjelasan yang melewatkan TLB tidak bisa menerangkan kenapa paging tetap cepat meski tabelnya berada di memori.',
      benar: 'Sebutkan TLB sebagai cache khusus tabel halaman di dalam MMU, dengan hit rate biasanya di atas 99 persen berkat prinsip lokalitas.'
    }
  ],

  analogi: `Bayangkan perpustakaan dengan meja baca yang muat sepuluh buku.

**Alamat logis** adalah nomor halaman di daftar isi bukumu — kamu bilang *"halaman 200"*, dan tidak peduli buku itu sekarang ada di meja atau di gudang.

**Alamat fisik** adalah letak sesungguhnya. **MMU** adalah petugas yang menerjemahkan.

**Paging** adalah aturan bahwa **semua buku dipotong menjadi bendel setebal sama**. Karena tebalnya seragam, bendel mana pun muat di slot mana pun di meja. Tidak ada lagi celah yang terlalu sempit — itulah hilangnya **fragmentasi eksternal**.

Yang tersisa cuma **bendel terakhir yang tidak penuh**, dan itu **fragmentasi internal**. Kecil, dan dianggap wajar.

**Virtual memory** adalah menyadari bahwa **kamu tidak perlu seluruh buku di meja**. Cukup bendel yang sedang dibaca. Sisanya biar di gudang. Dengan begitu kamu bisa "membaca" buku yang jauh lebih tebal daripada mejamu.

**Page fault** adalah saat kamu membalik ke bendel yang ternyata masih di gudang. Petugas harus **berjalan ke gudang** mengambilnya. Bukan kesalahan — memang begitu cara kerjanya. Tapi **mahal**: mengambil dari meja butuh sedetik, dari gudang butuh sepuluh menit.

**TLB** adalah **catatan kecil di sakumu** berisi letak bendel yang baru-baru ini kamu pakai, supaya tidak perlu membuka katalog besar tiap kali.

Dan **thrashing** adalah gambaran yang paling penting dipahami. Bayangkan **dua puluh orang berbagi satu meja sepuluh slot**. Setiap orang cuma kebagian setengah slot, jadi hampir setiap kali membalik halaman, bendelnya harus diambil dari gudang — sambil menggusur bendel orang lain, yang sebentar lagi juga harus diambil ulang.

Petugas gudang **berlari terus tanpa henti**. Tapi **tidak ada seorang pun yang benar-benar membaca**. Semua duduk menunggu.

Dan inilah bagian yang menyesatkan: kalau kamu melihat ruangan itu, **mejanya terlihat sepi dan orang-orangnya terlihat menganggur**. Kesimpulan yang wajar tapi fatal: *"masih longgar, masukkan sepuluh orang lagi"*.`,

  latihan: [
    'Jelaskan perbedaan alamat logis dan alamat fisik, lalu jelaskan peran MMU dalam menerjemahkannya.',
    'Ukuran page 4 KB dan tabel halaman memetakan page 0 ke frame 5, page 1 ke frame 3, page 2 ke frame 7. Terjemahkan alamat logis 9000 menjadi alamat fisik, tunjukkan perhitungannya.',
    'Jelaskan kenapa offset tidak ikut diterjemahkan, dan kenapa ukuran page selalu dipilih pangkat dua.',
    'Jelaskan perbedaan fragmentasi internal dan eksternal, lalu jelaskan mana yang dihapus paging dan mana yang justru dimunculkannya.',
    'Untuk urutan referensi 7 0 1 2 0 3 0 4 2 3 0 3 2 dengan tiga frame, hitung jumlah page fault untuk FIFO dan LRU, lalu bandingkan.',
    'Jelaskan apa itu thrashing, sebutkan tiga cirinya yang bisa diamati, dan jelaskan kenapa menambah proses justru memperparahnya.'
  ],
  kunci: [
    {
      petunjuk: 'Siapa yang melihat alamat logis, dan siapa yang menerima alamat fisik?',
      jawab: `**Alamat logis** dipakai program. Dua program boleh sama-sama memakai alamat 1000 tanpa bertabrakan. **Alamat fisik** adalah letak sebenarnya di RAM.

MMU menerjemahkan di setiap akses:

1. Memecah alamat logis menjadi nomor page dan offset.
2. Mencari nomor frame-nya, di TLB dulu, baru di tabel halaman kalau tidak ketemu.
3. Memeriksa izinnya. Kalau page-nya tidak ada atau tidak boleh ditulis, CPU memanggil sistem operasi.
4. Menggabungkan nomor frame dengan offset.

Sistem operasi yang **mengisi** tabelnya, sedangkan MMU yang **memakainya**.`
    },
    {
      petunjuk: 'Bagi 9000 dengan 4096. Hasil baginya nomor page, sisanya offset.',
      jawab: `- 9000 / 4096 = **2**, sisa 9000 − 8192 = **808**
- Page 2 berada di frame **7**
- Alamat fisik: 7 × 4096 + 808 = 28672 + 808 = **29480**`
    },
    {
      petunjuk: 'Tulis alamatnya dalam biner. Bit mana yang berubah saat page dipindah ke frame lain?',
      jawab: `Page dan frame berukuran sama, dan isinya dipindahkan utuh. Byte ke-808 di page tetap byte ke-808 di frame. Jadi hanya nomor page yang perlu diganti.

Ukuran pangkat dua membuat pembagiannya **gratis**. Dengan 4096 = 2¹², 12 bit terakhir adalah offset dan sisanya nomor page. MMU cukup memisahkan bitnya, tanpa menghitung pembagian. Kalau ukurannya 5000, setiap akses memori butuh pembagian sungguhan.`
    },
    {
      petunjuk: 'Di mana ruang kosongnya: di dalam jatah, atau di antara jatah?',
      jawab: `- **Internal**: jatahnya lebih besar daripada kebutuhan. Proses 10 KB dengan page 4 KB mendapat 12 KB, jadi 2 KB terbuang di page terakhir.
- **Eksternal**: ruang kosongnya cukup kalau dijumlahkan, tetapi terpecah-pecah. Ada lubang 3 KB dan 4 KB, tetapi permintaan 6 KB yang harus berurutan ditolak.

Paging **menghapus yang eksternal**, karena page mana pun muat di frame mana pun. Yang **dimunculkannya** adalah fragmentasi internal, rata-rata setengah page per bagian memori.`
    },
    {
      petunjuk: 'Buat tabel isi frame setelah tiap referensi. Di LRU, page yang dipakai lagi menjadi yang terbaru.',
      bahasa: 'python',
      kode: `def jalan(urutan, n, lru):
    frame, gagal = [], 0
    for p in urutan:
        kena = p in frame
        if kena:
            if lru: frame.remove(p); frame.append(p)
        else:
            gagal += 1
            if len(frame) == n: frame.pop(0)
            frame.append(p)
        print(f"  {p}: {' '.join(map(str, frame)):<7}{'' if kena else 'fault'}")
    return gagal

urutan = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2]
print("FIFO (paling kiri digusur berikutnya)"); f = jalan(urutan, 3, False)
print("LRU"); l = jalan(urutan, 3, True)
print(f"FIFO {f} fault, LRU {l} fault")`,
      keluaran: `FIFO (paling kiri digusur berikutnya)
  7: 7      fault
  0: 7 0    fault
  1: 7 0 1  fault
  2: 0 1 2  fault
  0: 0 1 2  
  3: 1 2 3  fault
  0: 2 3 0  fault
  4: 3 0 4  fault
  2: 0 4 2  fault
  3: 4 2 3  fault
  0: 2 3 0  fault
  3: 2 3 0  
  2: 2 3 0  
LRU
  7: 7      fault
  0: 7 0    fault
  1: 7 0 1  fault
  2: 0 1 2  fault
  0: 1 2 0  
  3: 2 0 3  fault
  0: 2 3 0  
  4: 3 0 4  fault
  2: 0 4 2  fault
  3: 4 2 3  fault
  0: 2 3 0  fault
  3: 2 0 3  
  2: 0 3 2  
FIFO 10 fault, LRU 9 fault`,
      catatan: 'Bedanya mulai terlihat saat 3 masuk. FIFO menggusur 0 karena ia paling lama tinggal, padahal 0 langsung dipakai lagi. LRU tahu 0 baru saja dipakai, jadi ia menggusur 1.'
    },
    {
      petunjuk: 'Kalau semua proses kekurangan frame, apa yang terjadi saat satu proses baru datang meminta frame juga?',
      jawab: `**Thrashing**: sistem lebih banyak memindahkan page daripada menjalankan program.

**Tiga cirinya**

- pemakaian CPU **turun**, padahal prosesnya banyak
- disk sibuk terus-menerus
- jumlah page fault per detik melonjak

**Kenapa menambah proses memperparah**: jumlah frame-nya tetap. Proses baru mengambil frame dari yang lain, sehingga semuanya makin sering kehilangan page yang sedang dipakai. Sistem operasi yang melihat CPU menganggur bisa keliru mengira bebannya kurang, lalu memasukkan proses lagi.

Obatnya mengurangi proses yang aktif, menambah RAM, atau membuat program memakai data yang berdekatan.`
    }
  ]
});

TOPICS.push({
  id: 'so-linux-hak-akses',
  judul: 'Perintah Linux & Hak Akses (chmod, chown)',
  kategori: 'sistem-operasi',
  tag: [
    'Linux',
    'terminal',
    'ls',
    'chmod',
    'chown',
    'sudo',
    'hak akses',
    'pipa',
    'proses',
    'kill',
    'mount'
  ],
  ringkas: 'Bekerja di terminal Linux dan membaca arti rwxr-x--- tanpa menebak.',
  fungsi: `**Mengoperasikan komputer yang tidak punya layar.**

Sebagian besar peladen web, layanan awan, dan router berjalan di Linux dan hanya bisa diatur lewat terminal. Begitu masuk ke sana, yang kamu butuhkan bukan hafal ratusan perintah, melainkan sekitar dua puluh perintah dan **satu model hak akses**.

Terpakai di:

- **Memasang aplikasi web** — folder unggahan harus bisa ditulis oleh peladen web, tetapi tidak oleh semua orang
- **SSH** — kunci pribadi ditolak kalau hak aksesnya terlalu longgar
- **Mencari masalah** — membaca log dengan \`tail\` dan \`grep\`
- **Keamanan** — salah satu hal pertama yang dicari penyerang adalah berkas dengan hak akses ceroboh`,
  feynman: {
    inti: `Setiap berkas di Linux punya **satu pemilik** dan **satu grup**. Bayangkan buku harian: **pemiliknya** boleh baca dan tulis, **keluarganya** (grup) boleh baca saja, dan **orang lain** tidak boleh apa-apa.

Tiga golongan itu masing-masing punya tiga izin: baca, tulis, jalankan. Angkanya 4, 2, dan 1. Boleh baca dan tulis berarti 4 + 2 = **6**. Jadi \`640\` dibaca: pemilik 6, keluarga 4, orang lain 0.

Angka-angka itu tidak perlu dihafal. Cukup dijumlahkan.`,
    istilah: [
      {
        awam: 'yang punya buku harian',
        teknis: 'owner (user)'
      },
      {
        awam: 'keluarganya',
        teknis: 'group'
      },
      {
        awam: 'orang di jalan',
        teknis: 'others'
      },
      {
        awam: 'boleh membaca, menulis, menjalankan',
        teknis: 'r, w, x'
      },
      {
        awam: 'orang yang pegang semua kunci',
        teknis: 'root'
      },
      {
        awam: 'meminjam kunci itu sebentar',
        teknis: 'sudo'
      },
      {
        awam: 'menyambung selang antarperintah',
        teknis: 'pipa'
      }
    ],
    uji: [
      'Apa arti izin x pada folder, dan apa bedanya dengan pada berkas?',
      'Kenapa chmod 777 hampir selalu jawaban yang salah?',
      'Apa beda kill dan kill -9?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa membuat folder bersama untuk satu grup, dan menjelaskan setiap huruf dari keluaran ls -l.',
    alat: [
      'Linux di VirtualBox (Debian, Ubuntu, atau Kali)',
      'Python 3 untuk contoh kode'
    ],
    langkah: [
      {
        judul: 'Kenali tempatmu berdiri',
        isi: '`pwd` menampilkan folder sekarang, `ls -la` isinya termasuk berkas tersembunyi, dan `cd ..` naik satu tingkat. Tekan Tab untuk melengkapi nama.'
      },
      {
        judul: 'Buat, salin, pindah, hapus',
        isi: '`mkdir latihan`, `cp a.txt b.txt`, `mv b.txt arsip/`, `rm a.txt`. Ingat: `rm` **tidak punya tempat sampah**.'
      },
      {
        judul: 'Buat pengguna dan grup',
        isi: '`sudo adduser rina`, `sudo groupadd tim`, lalu `sudo usermod -aG tim rina`. Pengguna harus keluar dan masuk lagi supaya grup barunya berlaku.'
      },
      {
        judul: 'Atur kepemilikan dan izinnya',
        isi: '`sudo chown :tim laporan.txt` lalu `sudo chmod 660 laporan.txt`. Periksa dengan `ls -l laporan.txt`. Hasilnya harus diawali `-rw-rw----`.'
      },
      {
        judul: 'Uji sebagai orang lain',
        isi: '`sudo -u rina cat laporan.txt` harus berhasil. Coba dengan pengguna di luar grup, dan harus muncul *Permission denied*. Izin yang tidak diuji belum tentu benar.'
      },
      {
        judul: 'Cari lalu hentikan proses',
        isi: 'Jalankan `sleep 1000 &`, cari dengan `ps aux`, lalu `kill` nomor PID-nya.'
      }
    ],
    cek: [
      'Kamu bisa mengubah rwxr-x--- menjadi 750 tanpa alat',
      'Anggota grup bisa menulis, orang luar tidak',
      'Kamu bisa menyambung minimal dua perintah dengan pipa'
    ]
  },
  judulLogicSyntax: 'Bedah Perintah — kenapa begitu',
  konsep: `**Perintah yang paling sering dipakai**

| Tujuan | Perintah |
|---|---|
| Lihat isi folder | \`ls -la\` |
| Pindah folder | \`cd /var/log\` |
| Buat atau hapus folder | \`mkdir -p a/b\`, \`rmdir a\` |
| Salin, pindah, hapus | \`cp -r\`, \`mv\`, \`rm\` |
| Baca berkas | \`cat\`, \`less\`, \`head\`, \`tail -f\` |
| Cari berkas | \`find . -name "*.log"\` |
| Cari isi | \`grep -r "error" .\` |
| Lihat proses | \`ps aux\`, \`top\` |
| Hentikan proses | \`kill PID\` |
| Ruang disk | \`df -h\`, \`du -sh folder\` |
| Manual | \`man ls\` |

**Membaca ls -l**

\`-rw-r----- 1 rina tim 2048 Mar 12 10:30 laporan.txt\`

- Huruf pertama: \`-\` berkas, \`d\` folder, \`l\` tautan
- Tiga huruf pemilik, tiga huruf grup, tiga huruf orang lain
- Lalu jumlah tautan, pemilik, grup, ukuran, waktu, nama

**Arti r, w, x**

| Izin | Nilai | Pada berkas | Pada folder |
|---|---|---|---|
| r | 4 | membaca isi | melihat daftar nama |
| w | 2 | mengubah isi | membuat dan menghapus berkas di dalamnya |
| x | 1 | menjalankan | **masuk** dan menjangkau isinya |

Kejutannya: untuk **menghapus** berkas, yang menentukan izin tulis pada **foldernya**, bukan pada berkasnya.

**Linux hanya memeriksa satu golongan.** Kalau kamu pemiliknya, hanya izin pemilik yang dilihat, walaupun izin grup lebih longgar.

**Angka yang sering muncul**

- \`644\` berkas biasa, \`755\` folder dan program
- \`600\` rahasia, misalnya kunci SSH
- \`660\` atau \`770\` untuk kerja kelompok
- \`777\` semua orang boleh mengubah. Hampir selalu tanda ada masalah lain yang ditutupi.

**umask** menentukan izin bawaan berkas baru. Dengan umask \`022\`, berkas lahir sebagai \`644\` dan folder sebagai \`755\`.

**Pipa dan pengalihan**

- \`perintah1 | perintah2\` keluaran yang pertama menjadi masukan yang kedua
- \`> berkas\` menimpa, \`>> berkas\` menambah di akhir
- \`2>\` mengalihkan pesan galat

**Proses**

\`kill\` mengirim sinyal, bukan langsung membunuh. Bawaannya **SIGTERM (15)**: meminta program menutup diri dengan rapi. **SIGKILL (9)** mematikan paksa tanpa kesempatan menyimpan.

**Mount** menempelkan perangkat penyimpanan ke sebuah folder. Di Linux tidak ada huruf drive. Flashdisk muncul sebagai folder, misalnya \`/mnt/usb\`. Lakukan \`umount\` sebelum mencabutnya supaya data yang masih di memori tertulis semua.`,
  logicSyntax: [
    {
      bahasa: 'bash',
      kode: String.raw`mkdir -p proyek/log
printf 'INFO mulai\nERROR koneksi putus\nINFO ulang\nERROR waktu habis\n' > proyek/log/app.log
printf 'INFO selesai\n' >> proyek/log/app.log

grep ERROR proyek/log/app.log | wc -l
cut -d' ' -f1 proyek/log/app.log | sort | uniq -c
find proyek -name '*.log'`,
      penjelasan: `Inilah cara berpikir Unix: banyak perintah kecil yang disambung.

Baris \`cut | sort | uniq -c\` dibaca dari kiri: ambil kata pertama tiap baris, urutkan, lalu hitung yang sama. \`uniq\` hanya menggabungkan baris kembar yang **bersebelahan**, itulah kenapa \`sort\` wajib ada di depannya.

Bedakan \`>\` dan \`>>\`. Baris kedua memakai \`>\` sehingga berkasnya dibuat baru. Baris ketiga memakai \`>>\` supaya isinya ditambah. Tertukar satu karakter saja, seluruh log lama hilang.`
    },
    {
      bahasa: 'bash',
      kode: `sudo groupadd tim
sudo usermod -aG tim rina        # -a = TAMBAHKAN
sudo chown :tim laporan.txt      # hanya grupnya yang diganti
sudo chmod 660 laporan.txt
ls -l laporan.txt`,
      penjelasan: `Huruf \`-a\` pada \`usermod -aG\` penting. Tanpa \`-a\`, pengguna **dikeluarkan** dari semua grup tambahan lain, termasuk grup \`sudo\`. Orang bisa mengunci dirinya sendiri dengan kesalahan ini.

Tanda titik dua di \`chown :tim\` berarti "pemiliknya biarkan, grupnya ganti". Bentuk lengkapnya \`chown rina:tim\`.

\`chmod\` juga punya bentuk huruf: \`chmod g+w laporan.txt\` menambah izin tulis untuk grup tanpa menyentuh yang lain. Bentuk angka menetapkan semuanya sekaligus, sedangkan bentuk huruf mengubah sebagian.`
    }
  ],
  kode: {
    python: String.raw`import stat

def ke_huruf(oktal, folder=False):
    """640 -> -rw-r----- (memakai fungsi yang sama dengan ls)."""
    jenis = stat.S_IFDIR if folder else stat.S_IFREG
    return stat.filemode(jenis | int(oktal, 8))

def ke_angka(huruf):
    """rwxr-x--- -> 750, dihitung dengan tangan."""
    hasil = ""
    for i in (0, 3, 6):
        r, w, x = huruf[i:i + 3]
        hasil += str((4 if r != "-" else 0) + (2 if w != "-" else 0) + (1 if x != "-" else 0))
    return hasil

def boleh(orang, grup_orang, berkas, izin):
    """Aturan Linux: hanya SATU golongan yang diperiksa."""
    nilai = {"r": 4, "w": 2, "x": 1}[izin]
    p, g, o = (int(c) for c in berkas["mode"])
    if orang == "root":
        return True, "root"
    if orang == berkas["pemilik"]:
        return bool(p & nilai), "pemilik"
    if berkas["grup"] in grup_orang:
        return bool(g & nilai), "grup"
    return bool(o & nilai), "orang lain"

print("== Angka ke huruf ==")
for m in ("644", "600", "660", "777"):
    print(m, ke_huruf(m))
print("755", ke_huruf("755", folder=True), "(folder)")
print("rwxr-x--- =", ke_angka("rwxr-x---"))

print("\n== laporan.txt milik rina:tim, mode 640 ==")
berkas = {"pemilik": "rina", "grup": "tim", "mode": "640"}
for orang, grup in (("rina", ["rina"]), ("budi", ["budi", "tim"]), ("tono", ["tono"])):
    for izin in "rw":
        ya, sebab = boleh(orang, grup, berkas, izin)
        print(orang.ljust(5), izin, "BOLEH " if ya else "DITOLAK", "sebagai", sebab)

print("\n== Jebakan: pemilik lebih sempit daripada grup (mode 060) ==")
aneh = {"pemilik": "rina", "grup": "tim", "mode": "060"}
print("rina (juga anggota tim):", boleh("rina", ["rina", "tim"], aneh, "r"))
print("budi (anggota tim)     :", boleh("budi", ["budi", "tim"], aneh, "r"))

print("\n== umask memotong izin berkas baru ==")
for u in ("022", "077", "002"):
    print("umask", u, "-> berkas", format(0o666 & ~int(u, 8), "03o"),
          "folder", format(0o777 & ~int(u, 8), "03o"))`
  },
  output: `== Angka ke huruf ==
644 -rw-r--r--
600 -rw-------
660 -rw-rw----
777 -rwxrwxrwx
755 drwxr-xr-x (folder)
rwxr-x--- = 750

== laporan.txt milik rina:tim, mode 640 ==
rina  r BOLEH  sebagai pemilik
rina  w BOLEH  sebagai pemilik
budi  r BOLEH  sebagai grup
budi  w DITOLAK sebagai grup
tono  r DITOLAK sebagai orang lain
tono  w DITOLAK sebagai orang lain

== Jebakan: pemilik lebih sempit daripada grup (mode 060) ==
rina (juga anggota tim): (False, 'pemilik')
budi (anggota tim)     : (True, 'grup')

== umask memotong izin berkas baru ==
umask 022 -> berkas 644 folder 755
umask 077 -> berkas 600 folder 700
umask 002 -> berkas 664 folder 775`,
  proyek: [
    {
      nama: 'Folder untuk asisten praktikum (Praktikum Sistem Operasi, Bab 6)',
      isi: `Tugas Bab 6 memintaku membuat pengguna, membuat grup, memasukkan pengguna ke grup itu, lalu memberi grup hak baca dan tulis pada \`test.txt\`. Urutanku: \`adduser\`, \`groupadd\`, \`usermod -aG\`, \`chown :grup\`, lalu \`chmod 660\`.

Dibaca lagi sekarang, dua pilihan di situ tepat. Pertama, memakai \`-aG\` dan bukan \`-G\`. Kedua, \`660\` dan bukan \`777\`: pemilik dan grup boleh mengubah, orang lain tidak bisa membaca sama sekali.

Yang belum kulakukan adalah **menguji sebagai pengguna lain**. Laporanku berhenti di \`ls -l\`, padahal itu baru menunjukkan izinnya terpasang, belum menunjukkan izinnya bekerja.`
    },
    {
      nama: '"access denied" saat reboot (Praktikum Sistem Operasi, Bab 5)',
      isi: `Di Bab 5 aku mencatat bahwa \`reboot\` tanpa \`sudo\` menghasilkan *access denied*. Itu bukan gangguan, itu sistemnya bekerja. Komputer Linux dirancang untuk dipakai banyak orang sekaligus, jadi satu pengguna biasa tidak boleh mematikan komputer yang sedang dipakai orang lain.

Laporan yang sama juga memberi contoh \`kill 1234\` dan \`kill -9 1234\`. Urutan itu sebaiknya memang dipertahankan: minta dengan sopan dulu, baru paksa kalau tidak menjawab.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memakai chmod 777 supaya galatnya hilang.',
      kenapa: 'Siapa pun di mesin itu, termasuk proses peladen web yang diretas, bisa mengubah atau mengganti berkasnya.',
      benar: 'Cari tahu proses mana yang butuh akses, lalu atur pemilik atau grupnya. Biasanya cukup 640 atau 750.'
    },
    {
      salah: 'Memberi izin r pada folder tanpa x.',
      kenapa: 'Tanpa x, orang hanya melihat daftar nama dan tidak bisa membuka isinya.',
      benar: 'Folder yang boleh dibaca membutuhkan r dan x, yaitu 5.'
    },
    {
      salah: 'Langsung memakai kill -9.',
      kenapa: 'Program tidak diberi kesempatan menyimpan data atau menghapus berkas sementara, sehingga data bisa rusak.',
      benar: 'Coba kill biasa, tunggu beberapa detik, dan pakai -9 hanya kalau prosesnya tidak menanggapi.'
    },
    {
      salah: 'Mengetik rm -rf dengan jalur yang belum diperiksa.',
      kenapa: 'Tidak ada tempat sampah di terminal. Satu spasi yang salah tempat bisa menghapus folder yang berbeda.',
      benar: 'Jalankan ls pada jalur yang sama lebih dulu. Kalau daftarnya benar, baru ganti ls menjadi rm.'
    }
  ],
  analogi: `Bayangkan gedung kantor.

- **Pemilik ruangan** punya kunci penuh.
- **Rekan satu divisi** (grup) punya kartu yang mungkin hanya bisa membaca papan pengumuman di dalamnya.
- **Tamu** (others) tidak bisa masuk.
- **Satpam** (root) bisa membuka semua pintu.

\`sudo\` seperti meminta satpam membukakan satu pintu, dan namamu dicatat di buku tamu. Itu lebih aman daripada semua orang membawa kunci satpam.

\`chmod 777\` adalah mengganjal pintu supaya selalu terbuka. Memang tidak ada lagi yang mengeluh tidak bisa masuk. Pencuri juga tidak mengeluh.`,
  latihan: [
    'Ubah rwxrw-r-- menjadi angka, dan 710 menjadi huruf.',
    'Kelompokmu punya folder /srv/tugas. Tulis perintah supaya semua anggota bisa membuat berkas di sana, dan orang luar tidak bisa melihatnya.',
    'Berkas bermode 444 milik rina ada di folder milik rina yang bermode 755. Bisakah rina menghapusnya? Jelaskan.',
    'Buat satu baris perintah untuk menampilkan lima alamat IP yang paling sering muncul di log akses.',
    'Kenapa SSH menolak kunci pribadi yang bermode 644?'
  ],
  kunci: [
    {
      petunjuk: 'r = 4, w = 2, x = 1. Jumlahkan per tiga huruf.',
      jawab: `**rwxrw-r--**: 4+2+1 = 7, 4+2 = 6, 4 = 4, jadi **764**.

**710**: 7 = rwx, 1 = --x, 0 = ---, jadi **rwx--x---**.

710 di sebuah folder berarti anggota grup boleh lewat ke berkas yang namanya sudah mereka tahu, tetapi tidak boleh melihat daftar isinya.`
    },
    {
      petunjuk: 'Buat grup, serahkan foldernya ke grup itu, lalu tutup untuk orang lain. Angka keempat di depan membuat berkas baru ikut grup foldernya.',
      jawab: `Perintahnya, tidak dijalankan di sini karena butuh Linux dan hak root:

1. \`sudo groupadd tugas\`
2. \`sudo usermod -aG tugas rina\`, ulangi untuk setiap anggota
3. \`sudo mkdir -p /srv/tugas\`
4. \`sudo chown root:tugas /srv/tugas\`
5. \`sudo chmod 2770 /srv/tugas\`

**770** memberi pemilik dan grup akses penuh, dan orang luar tidak mendapat apa-apa. Angka **2** di depan (*setgid*) membuat berkas baru otomatis milik grup \`tugas\`.

Jangan lupa \`-a\` di langkah 2. Tanpa itu, anggota tersebut dikeluarkan dari grup lainnya. Mereka juga harus login ulang supaya grup barunya berlaku.

Berkas baru biasanya lahir sebagai 644, jadi anggota lain hanya bisa membacanya. Supaya bisa saling menyunting, pakai \`umask 002\`.`
    },
    {
      petunjuk: 'Menghapus berkas berarti mengubah isi apa: berkasnya atau foldernya?',
      jawab: `**Bisa.** Menghapus berarti mencoret nama dari daftar di **folder**. Folder itu milik rina dan bermode 755, jadi rina punya izin w dan x di sana.

Mode 444 hanya melarang mengubah **isi** berkas. \`rm\` akan bertanya dulu karena berkasnya terlindung dari penulisan, dan \`rm -f\` tidak bertanya.

Sebaliknya, orang lain tidak bisa menghapusnya, karena di folder itu mereka hanya punya r dan x.`
    },
    {
      petunjuk: 'Ambil kolom pertama, urutkan, hitung yang sama, urutkan lagi dari yang terbanyak.',
      bahasa: 'bash',
      kode: `cat > akses.log <<'AKHIR'
192.0.2.10 - - [28/Dec/2026:10:00:01] "GET / HTTP/1.1" 200
192.0.2.44 - - [28/Dec/2026:10:00:02] "GET /login HTTP/1.1" 200
192.0.2.10 - - [28/Dec/2026:10:00:03] "GET /css HTTP/1.1" 200
198.51.100.7 - - [28/Dec/2026:10:00:04] "GET / HTTP/1.1" 200
192.0.2.10 - - [28/Dec/2026:10:00:05] "GET /js HTTP/1.1" 200
192.0.2.44 - - [28/Dec/2026:10:00:06] "POST /login HTTP/1.1" 401
AKHIR
awk '{print $1}' akses.log | sort | uniq -c | sort -rn | head -n 5`,
      keluaran: `      3 192.0.2.10
      2 192.0.2.44
      1 198.51.100.7`,
      catatan: `\`sort\` yang pertama wajib ada, karena \`uniq\` hanya menggabungkan baris kembar yang bersebelahan. \`-n\` membuat 10 dianggap lebih besar daripada 9.

Kalau servernya berada di belakang proxy, kolom pertama berisi alamat proxy, bukan pengunjungnya.`
    },
    {
      petunjuk: 'Siapa saja yang boleh membaca berkas bermode 644?',
      jawab: `644 berarti **semua akun** di komputer itu boleh membacanya. Siapa pun yang membaca kunci pribadimu bisa masuk ke server atas namamu, jadi SSH menganggap kunci itu sudah tidak rahasia dan menolak memakainya.

Perbaikannya \`chmod 600 ~/.ssh/id_ed25519\`, dan \`chmod 700 ~/.ssh\` untuk foldernya.

Kalau kuncinya sempat terbuka di komputer bersama, mengubah izinnya tidak cukup. Buat kunci baru dan hapus yang lama dari server.`
    }
  ]
});

TOPICS.push({
  id: 'so-berkas-disk',
  judul: 'Sistem Berkas & Penjadwalan Disk',
  kategori: 'sistem-operasi',
  tag: [
    'sistem berkas',
    'inode',
    'FAT',
    'NTFS',
    'ext4',
    'journaling',
    'FCFS',
    'SSTF',
    'SCAN',
    'C-SCAN',
    'disk'
  ],
  ringkas: 'Bagaimana nama berkas berubah menjadi lokasi di disk, dan urutan mana yang membuat disk bekerja lebih sedikit.',
  fungsi: `**Menerjemahkan "buka skripsi.docx" menjadi "ambil blok nomor 81.204 sampai 81.219".**

Disk hanya mengenal blok bernomor. Ia tidak tahu apa itu folder, nama, atau pemilik. **Sistem berkas** yang membuat semua itu.

Terpakai di:

- **Memformat flashdisk** — FAT32 menolak berkas di atas 4 GB, exFAT tidak
- **Pemulihan data** — berkas yang dihapus sering masih ada, hanya catatannya yang hilang
- **Peladen** — kehabisan inode membuat disk "penuh" padahal ruangnya masih ada
- **Kinerja** — urutan permintaan sangat berpengaruh pada hard disk berpiringan`,
  feynman: {
    inti: `Bayangkan perpustakaan raksasa tanpa judul di punggung buku. Yang ada hanya nomor rak. Supaya bisa menemukan apa pun, petugas punya **buku katalog**: judul ini, halamannya tersebar di rak 12, 87, dan 88.

Buku katalog itu **sistem berkas**. Menghapus berkas berarti **mencoret barisnya di katalog**. Isinya masih di rak sampai ada buku baru yang menempati.

Sekarang petugasnya punya banyak permintaan: rak 90, rak 5, rak 88, rak 7. Kalau dilayani sesuai urutan datang, dia bolak-balik. Kalau disusun sekali jalan, langkahnya jauh lebih sedikit. Itulah **penjadwalan disk**.`,
    istilah: [
      {
        awam: 'baris di buku katalog',
        teknis: 'inode'
      },
      {
        awam: 'rak bernomor',
        teknis: 'blok'
      },
      {
        awam: 'nama yang menunjuk ke baris katalog',
        teknis: 'entri direktori'
      },
      {
        awam: 'buku catatan "aku akan mengubah ini"',
        teknis: 'journal'
      },
      {
        awam: 'halaman yang tersebar di banyak rak',
        teknis: 'fragmentasi'
      },
      {
        awam: 'langkah petugas antar rak',
        teknis: 'seek'
      }
    ],
    uji: [
      'Di mana nama berkas disimpan? Bukan di inode, lalu di mana?',
      'Kenapa SSTF bisa membuat sebuah permintaan tidak pernah dilayani?',
      'Kenapa penjadwalan seek tidak penting untuk SSD?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung pergerakan kepala disk untuk empat algoritma, dan menjelaskan apa yang terjadi saat berkas dihapus.',
    alat: [
      'Kertas berpetak',
      'Python 3',
      'Linux untuk melihat nomor inode (opsional)'
    ],
    langkah: [
      {
        judul: 'Lihat inode sungguhan',
        isi: 'Di Linux, `ls -i berkas.txt` menampilkan nomor inode dan `stat berkas.txt` menampilkan isinya. Perhatikan: **namanya tidak ada** di daftar isi inode itu sendiri.'
      },
      {
        judul: 'Buat dua nama untuk satu berkas',
        isi: '`ln berkas.txt kembaran.txt` membuat *hard link*. Kedua nama menunjuk inode yang sama. Hapus salah satunya, dan isinya tetap ada.'
      },
      {
        judul: 'Gambar garis silinder',
        isi: 'Tulis 0 sampai 199 di kertas. Tandai posisi kepala di 53, dan permintaan 98, 183, 37, 122, 14, 124, 65, 67.'
      },
      {
        judul: 'Hitung FCFS',
        isi: 'Ikuti urutan datang dan jumlahkan jaraknya. Kamu harus mendapat 640.'
      },
      {
        judul: 'Hitung SSTF, SCAN, dan C-SCAN',
        isi: 'Kerjakan di kertas dulu, baru cocokkan dengan kode. Untuk SCAN tentukan arah awalnya, karena hasilnya berbeda.'
      },
      {
        judul: 'Coba kasus kelaparan',
        isi: 'Bayangkan permintaan di dekat kepala terus berdatangan. Dengan SSTF, kapan silinder 183 dilayani?'
      }
    ],
    cek: [
      'Hitungan tanganmu cocok dengan keluaran kode',
      'Kamu bisa menjelaskan perbedaan hard link dan symbolic link',
      'Kamu bisa menyebut kenapa berkas terhapus bisa dipulihkan'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',
  konsep: `**Isi sebuah inode (keluarga ext)**

- Ukuran, pemilik, grup, dan izin
- Waktu diubah dan diakses
- Jumlah nama yang menunjuk kepadanya
- Letak blok datanya

Yang **tidak** ada: nama berkas. Nama disimpan di **folder**, yang isinya hanyalah tabel "nama → nomor inode". Karena itu mengganti nama berkas 10 GB terjadi seketika.

**Cara mencatat letak blok**

| Cara | Kelebihan | Kekurangan |
|---|---|---|
| Berurutan | sangat cepat dibaca | sulit membesar, ruang terpecah |
| Berantai (FAT) | mudah membesar | melompat ke tengah berkas lambat tanpa tabel |
| Berindeks (inode) | lompat ke mana saja cepat | butuh blok indeks |
| Extent (ext4, NTFS) | satu catatan untuk serangkaian blok | sedikit lebih rumit |

**Perbandingan sistem berkas**

| Nama | Umum di | Catatan |
|---|---|---|
| FAT32 | flashdisk lama | berkas paling besar 4 GB, tanpa hak akses |
| exFAT | flashdisk, kartu memori | tanpa batas 4 GB yang mengganggu |
| NTFS | Windows | hak akses dan journaling |
| ext4 | Linux | extent dan journaling |

**Journaling.** Sebelum mengubah struktur, sistem menulis rencananya ke jurnal. Kalau listrik padam di tengah jalan, saat menyala ia membaca jurnal lalu menyelesaikan atau membatalkan. Gagasannya sama dengan transaksi di basis data.

**Penjadwalan disk**

Pada hard disk berpiringan, waktu terbesar habis untuk menggerakkan kepala (*seek*) dan menunggu piringan berputar.

| Algoritma | Cara | Catatan |
|---|---|---|
| FCFS | sesuai urutan datang | adil, tetapi boros gerak |
| SSTF | yang terdekat dulu | hemat, tetapi yang jauh bisa kelaparan |
| SCAN | menyapu bolak-balik seperti lift | tidak ada yang kelaparan |
| C-SCAN | menyapu satu arah, lalu kembali ke awal | waktu tunggu lebih merata |
| LOOK dan C-LOOK | seperti SCAN, tetapi berbalik di permintaan terakhir | tidak jalan sampai ujung percuma |

**SSD tidak punya kepala bergerak**, jadi jarak tidak berarti. Yang penting di sana antrean paralel dan pemerataan penulisan. Linux sering memakai penjadwal \`none\` untuk NVMe.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def fcfs(kepala, permintaan):
    total = 0
    for p in permintaan:
        total += abs(p - kepala)
        kepala = p
    return total

print(fcfs(53, [98, 183, 37, 122, 14, 124, 65, 67]))`,
      penjelasan: `Yang dijumlahkan adalah **jarak**, jadi \`abs\` wajib ada. Tanpa itu, gerakan ke kiri mengurangi total dan hasilnya hanya selisih posisi awal dan akhir.

\`kepala = p\` sama pentingnya. Setelah melayani satu permintaan, kepala **berada di sana**, bukan kembali ke 53. Lupa baris ini adalah kesalahan yang paling sering muncul di jawaban ujian.`
    },
    {
      bahasa: 'bash',
      kode: `echo "isi penting" > asli.txt
ln asli.txt kembaran.txt
ls -l asli.txt | cut -d' ' -f2
rm asli.txt
cat kembaran.txt`,
      penjelasan: `Angka yang ditampilkan \`ls -l\` di kolom kedua adalah **jumlah nama** untuk inode itu: 2.

Perintah \`rm\` sebenarnya menghapus **nama**, bukan isi. Panggilan sistem di baliknya memang bernama \`unlink\`. Isi baru dibebaskan setelah jumlah nama mencapai nol **dan** tidak ada program yang masih membukanya.

Ini menjelaskan kejadian yang membingungkan di peladen: log besar sudah dihapus, tetapi ruang disk tidak bertambah. Programnya masih memegang berkas itu.`
    }
  ],
  kode: {
    python: String.raw`def fcfs(kepala, minta):
    return list(minta)

def sstf(kepala, minta):
    sisa, urut = list(minta), []
    while sisa:
        dekat = min(sisa, key=lambda p: (abs(p - kepala), p))
        sisa.remove(dekat)
        urut.append(dekat)
        kepala = dekat
    return urut

def scan(kepala, minta, ujung=0):
    """Menyapu ke arah 0 sampai ujung, lalu berbalik."""
    kiri = sorted((p for p in minta if p <= kepala), reverse=True)
    kanan = sorted(p for p in minta if p > kepala)
    return kiri + ([ujung] if kanan else []) + kanan

def look(kepala, minta):
    """Seperti SCAN, tetapi berbalik di permintaan terakhir."""
    return [p for p in scan(kepala, minta, None) if p is not None]

def c_scan(kepala, minta, maks=199):
    """Menyapu ke arah atas, melompat ke 0, menyapu ke atas lagi."""
    kanan = sorted(p for p in minta if p >= kepala)
    kiri = sorted(p for p in minta if p < kepala)
    return kanan + ([maks, 0] if kiri else []) + kiri

def jarak(kepala, urut):
    total = 0
    for p in urut:
        total += abs(p - kepala)
        kepala = p
    return total

kepala = 53
minta = [98, 183, 37, 122, 14, 124, 65, 67]
print("kepala di", kepala, "permintaan", minta, "\n")
for nama, f in (("FCFS", fcfs), ("SSTF", sstf), ("SCAN", scan), ("LOOK", look), ("C-SCAN", c_scan)):
    urut = f(kepala, minta)
    print(nama.ljust(7), "jarak", str(jarak(kepala, urut)).rjust(4), " ", urut)

# Inode mini: nama ada di folder, isi ada di inode
print("\n== Hapus berkas = hapus nama ==")
inode = {7: {"nama": 2, "blok": [12, 87, 88]}}
folder = {"skripsi.docx": 7, "cadangan.docx": 7}
for hapus in ("skripsi.docx", "cadangan.docx"):
    n = folder.pop(hapus)
    inode[n]["nama"] -= 1
    status = "blok dibebaskan (isinya masih di disk)" if inode[n]["nama"] == 0 else "isi masih terpakai"
    print("hapus", hapus.ljust(14), "sisa nama", inode[n]["nama"], "->", status)`
  },
  output: `kepala di 53 permintaan [98, 183, 37, 122, 14, 124, 65, 67] 

FCFS    jarak  640   [98, 183, 37, 122, 14, 124, 65, 67]
SSTF    jarak  236   [65, 67, 37, 14, 98, 122, 124, 183]
SCAN    jarak  236   [37, 14, 0, 65, 67, 98, 122, 124, 183]
LOOK    jarak  208   [37, 14, 65, 67, 98, 122, 124, 183]
C-SCAN  jarak  382   [65, 67, 98, 122, 124, 183, 199, 0, 14, 37]

== Hapus berkas = hapus nama ==
hapus skripsi.docx   sisa nama 1 -> isi masih terpakai
hapus cadangan.docx  sisa nama 0 -> blok dibebaskan (isinya masih di disk)`,
  proyek: [
    {
      nama: 'Mount di laporanku (Praktikum Sistem Operasi, Bab 6)',
      isi: 'Di laporan Bab 6 aku menjelaskan mount sebagai mengaitkan perangkat ke sistem berkas, dan unmount supaya tidak ada data yang sedang ditulis saat perangkat dilepas. Penjelasannya benar, dan sekarang alasannya lebih jelas: sistem operasi **menunda penulisan** di memori supaya cepat. Tombol "Safely Remove" di Windows melakukan hal yang sama, yaitu memaksa sisa tulisan itu turun ke disk.'
    },
    {
      nama: 'Isi yang bertahan setelah dihapus (Komputer Forensik)',
      isi: 'Materi carving di mata kuliah Komputer Forensik bertumpu penuh pada halaman ini. Karena penghapusan hanya mencoret katalog, alat forensik bisa memindai blok mentah dan mengenali berkas dari tanda pembukanya. Dua mata kuliah melihat hal yang sama dari sisi berlawanan: sistem operasi menganggap blok itu **kosong**, forensik menganggapnya **bukti**.'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Mengira nama berkas disimpan di dalam berkas atau inode.',
      kenapa: 'Karena di layar nama dan isi selalu tampil bersama. Padahal satu inode bisa punya beberapa nama.',
      benar: 'Nama ada di folder sebagai pasangan nama dan nomor inode.'
    },
    {
      salah: 'Menghitung jarak selalu dari posisi awal kepala.',
      kenapa: 'Setelah melayani permintaan, kepala tetap di posisi itu. Menghitung dari titik awal terus-menerus menghasilkan total yang salah.',
      benar: 'Perbarui posisi kepala setiap selesai satu permintaan.'
    },
    {
      salah: 'Mencampur SCAN dan LOOK dalam satu jawaban.',
      kenapa: 'SCAN berjalan sampai ujung disk, sedangkan LOOK berbalik di permintaan terakhir. Banyak buku menyebut keduanya "SCAN", sehingga hasilnya berbeda.',
      benar: 'Tulis varian mana yang dipakai dan arah awalnya, sebelum menghitung.'
    },
    {
      salah: 'Melakukan defragmentasi pada SSD.',
      kenapa: 'SSD tidak punya kepala bergerak, jadi tidak ada seek yang dihemat. Yang terjadi hanya penulisan tambahan yang mengurangi umurnya.',
      benar: 'Biarkan sistem menjalankan TRIM.'
    }
  ],
  analogi: `Penjadwalan disk persis seperti **lift gedung**.

- **FCFS**: lift menuruti urutan tombol ditekan. Lantai 9, lalu 1, lalu 8, lalu 2. Adil, dan semua orang kesal.
- **SSTF**: lift selalu ke lantai terdekat. Kalau lantai 2, 3, dan 4 ramai terus, orang di lantai 20 menunggu selamanya.
- **SCAN**: lift naik sampai atas sambil berhenti di jalan, lalu turun. Inilah lift sungguhan, dan karena itu algoritma ini disebut juga *elevator algorithm*.
- **C-SCAN**: lift hanya mengangkut saat naik, lalu turun kosong ke dasar. Kedengarannya boros, tetapi waktu tunggu tiap lantai jadi lebih merata.`,
  latihan: [
    'Kepala di 100, permintaan 55, 58, 39, 18, 90, 160, 150, 38, 184. Hitung jarak FCFS, SSTF, dan LOOK ke arah kecil.',
    'Buat contoh permintaan yang membuat SSTF memakai jarak lebih jauh daripada SCAN.',
    'Flashdisk FAT32 32 GB masih kosong, tetapi menolak film 5 GB. Jelaskan dan beri solusinya.',
    'Peladen menampilkan "No space left on device" padahal df menunjukkan sisa 40%. Apa yang mungkin habis?',
    'Jelaskan persamaan journaling pada sistem berkas dengan transaksi pada basis data.'
  ],
  kunci: [
    {
      petunjuk: 'Di SSTF, pilih yang terdekat dari posisi **sekarang**, bukan dari posisi awal.',
      bahasa: 'python',
      kode: `def fcfs(k, minta): return list(minta)

def sstf(k, minta):
    sisa, urut = list(minta), []
    while sisa:
        k = min(sisa, key=lambda x: abs(x - k))
        sisa.remove(k); urut.append(k)
    return urut

def look_kecil(k, minta):
    return sorted((x for x in minta if x <= k), reverse=True) + sorted(x for x in minta if x > k)

def jarak(k, urut):
    total = 0
    for x in urut: total += abs(x - k); k = x
    return total

kepala, minta = 100, [55, 58, 39, 18, 90, 160, 150, 38, 184]
for f in (fcfs, sstf, look_kecil):
    u = f(kepala, minta)
    print(f"{f.__name__:<11}{jarak(kepala, u):>4}  {u}")`,
      keluaran: `fcfs        498  [55, 58, 39, 18, 90, 160, 150, 38, 184]
sstf        248  [90, 58, 55, 39, 38, 18, 150, 160, 184]
look_kecil  248  [90, 58, 55, 39, 38, 18, 150, 160, 184]`,
      catatan: `SSTF dan LOOK kebetulan melewati urutan yang **sama** di sini, jadi jaraknya sama. FCFS sekitar dua kali lipatnya.

LOOK bisa dihitung cepat: turun dari 100 ke 18 (82), lalu naik ke 184 (166). Jumlahnya 248.`
    },
    {
      petunjuk: 'Buat permintaan yang bergantian di kiri dan kanan kepala, dengan jarak yang makin membesar.',
      jawab: `Silinder dimulai dari 0. Kepala di **10**, permintaannya **11, 8, 15, 0, 31**.

**SSTF**: 10 → 11 → 8 → 15 → 0 → 31, jaraknya 1 + 3 + 7 + 15 + 31 = **57**.

**SCAN** ke arah kecil: 10 → 8 → 0 → 11 → 15 → 31, jaraknya 10 + 31 = **41**.

SSTF selalu memilih yang terdekat saat itu, jadi ia terus berbalik arah. Pilihan yang terbaik di setiap langkah belum tentu menghasilkan jalur yang terbaik. Ini sifat umum algoritma greedy.`
    },
    {
      petunjuk: 'Batasnya bukan ruang kosong, melainkan ukuran satu berkas.',
      jawab: `FAT32 mencatat ukuran berkas dalam bilangan **32 bit**, jadi satu berkas paling besar 4 GB kurang 1 byte. Film 5 GB ditolak walaupun ruang kosongnya 32 GB.

**Solusinya**

- Format ulang ke **exFAT**. Bisa dibaca Windows, macOS, dan Linux modern. Semua isi flashdisk **terhapus**, jadi salin dulu.
- NTFS kalau hanya dipakai di Windows.
- Kalau harus tetap FAT32, misalnya untuk televisi lama, pecah berkasnya menjadi beberapa bagian.`
    },
    {
      petunjuk: 'Setiap berkas butuh dua hal: blok untuk isinya, dan satu lagi.',
      jawab: `Kemungkinan besar **inode**-nya habis. Di ext4, jumlahnya ditentukan saat disk diformat. Jutaan berkas kecil bisa menghabiskan inode sementara bloknya masih banyak.

**Memeriksa**: \`df -i\`. Kalau IUse% mencapai 100, itulah penyebabnya.

**Memperbaiki**: cari folder dengan berkas terbanyak, biasanya sesi PHP, cache, atau antrean surel, lalu bersihkan. Jangka panjangnya, atur supaya dibersihkan otomatis.

Kemungkinan lain: kuota pengguna habis, atau yang penuh ternyata partisi lain seperti \`/tmp\`. Pastikan \`df\` dijalankan untuk folder yang benar.`
    },
    {
      petunjuk: 'Apa yang ditulis lebih dulu, dan apa yang terjadi setelah listrik kembali menyala?',
      jawab: `| Hal | Journaling | Transaksi basis data |
|---|---|---|
| Ditulis lebih dulu | jurnal | write-ahead log |
| Tanda sah | catatan commit di jurnal | COMMIT |
| Setelah padam | jurnal yang lengkap diulang | redo untuk yang sudah commit |
| Yang belum lengkap | diabaikan | undo |

Keduanya menjamin perubahan terjadi **seluruhnya atau tidak sama sekali**.

**Bedanya**: journaling biasanya hanya melindungi **struktur** sistem berkas, bukan isinya. Dengan pengaturan bawaan ext4, setelah listrik padam disknya tetap konsisten, tetapi tulisan terakhirmu bisa hilang. Basis data menjamin isinya juga.`
    }
  ]
});

TOPICS.push({
  id: 'so-shell-skrip',
  judul: 'Shell Scripting',
  kategori: 'sistem-operasi',
  tag: [
    'bash',
    'shell script',
    'variabel',
    'kutip',
    'exit code',
    'pipeline',
    'perulangan',
    'cron',
    'otomatisasi'
  ],
  ringkas: 'Menyimpan perintah terminal menjadi program: variabel, percabangan, perulangan, dan cara gagal yang aman.',
  fungsi: `**Kalau kamu mengetik urutan perintah yang sama untuk ketiga kalinya, tulislah menjadi skrip.**

Shell adalah program biasa yang membaca perintahmu lalu meminta kernel menjalankannya. Perintah yang sama bisa dibaca dari berkas.

Terpakai di:

- **Merapikan berkas tugas** — mengganti nama ratusan berkas dalam sekali jalan
- **Server** — mencadangkan basis data setiap malam
- **CI/CD** — langkah di GitHub Actions ditulis sebagai perintah shell
- **Praktikum Sistem Operasi** — materi shell dan proses`,
  feynman: {
    inti: `Kamu punya asisten yang sangat patuh, tetapi sangat harfiah.

Kamu menulis daftar: buat folder, salin berkas, hapus yang lama. Ia mengerjakannya dari atas ke bawah, persis seperti tulisanmu.

Masalahnya, ia tidak berpikir. Kalau langkah pertama gagal, ia tetap mengerjakan langkah kedua. "Pindah ke folder sementara" gagal, lalu "hapus semua di sini" tetap dijalankan, padahal ia masih berada di folder tugasmu.

Jadi separuh dari menulis skrip adalah memberi tahu **kapan harus berhenti**.`,
    istilah: [
      {
        awam: 'asisten yang harfiah',
        teknis: 'shell'
      },
      {
        awam: 'daftar perintah di kertas',
        teknis: 'shell script'
      },
      {
        awam: '"berhasil" atau "gagal"',
        teknis: 'exit code'
      },
      {
        awam: 'membungkus nama supaya utuh',
        teknis: 'mengutip variabel'
      },
      {
        awam: 'jadwal otomatis',
        teknis: 'cron'
      }
    ],
    uji: [
      'Apa arti exit code 0?',
      'Apa bedanya "$nama" dengan $nama kalau isinya mengandung spasi?',
      'Kenapa cd folder; rm -rf * berbahaya, dan apa bedanya dengan cd folder && rm -rf *?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menulis skrip yang menerima argumen, memeriksa masukan, mengolah banyak berkas, dan berhenti saat ada yang gagal.',
    alat: [
      'Terminal Linux, WSL, atau Git Bash',
      'ShellCheck, pemeriksa skrip gratis'
    ],
    langkah: [
      {
        judul: 'Tulis baris pertama',
        isi: '`#!/usr/bin/env bash` memberi tahu sistem program apa yang harus membaca skrip ini.'
      },
      {
        judul: 'Beri izin menjalankan',
        isi: '`chmod +x rapikan.sh`, lalu `./rapikan.sh`.'
      },
      {
        judul: 'Pasang pengaman',
        isi: '`set -euo pipefail` di baris kedua.'
      },
      {
        judul: 'Terima argumen',
        isi: '`$1` argumen pertama, `$#` jumlahnya, `"$@"` semuanya.'
      },
      {
        judul: 'Uji dengan nama yang menyulitkan',
        isi: 'Buat berkas bernama `tugas akhir.txt`, dengan spasi. Banyak skrip rusak di sini.'
      },
      {
        judul: 'Coba dulu tanpa mengubah',
        isi: 'Tambahkan `echo` di depan perintah yang merusak. Kalau daftarnya sudah benar, baru hapus `echo`-nya.'
      }
    ],
    cek: [
      'Skrip menolak dengan pesan jelas kalau argumennya kurang',
      'Nama berkas yang mengandung spasi tetap benar',
      'Exit code bukan 0 saat gagal'
    ]
  },
  judulLogicSyntax: 'Bedah Perintah — kenapa begitu',
  konsep: `**Variabel dan kutip**

| Tulisan | Artinya |
|---|---|
| \`nama=Rina\` | tanpa spasi di sekitar tanda sama dengan |
| \`"$nama"\` | isinya diganti, tetap satu kesatuan |
| \`$nama\` | isinya diganti, lalu **dipecah** di setiap spasi |
| \`'$nama'\` | apa adanya, tidak diganti |
| \`$(perintah)\` | diganti dengan keluaran perintah |
| \`$((3 + 4))\` | hitungan bilangan bulat |

Aturan aman: **selalu kutip variabel**.

**Exit code**

Setiap proses mengembalikan angka 0 sampai 255. **0 berarti berhasil**, selain itu gagal. Nilai terakhir ada di \`$?\`.

- \`a && b\`: b dijalankan hanya kalau a berhasil
- \`a || b\`: b dijalankan hanya kalau a gagal
- \`a ; b\`: b dijalankan apa pun hasil a

**Pengaman skrip**

- \`set -e\`: berhenti saat ada perintah yang gagal
- \`set -u\`: menolak variabel yang belum diisi
- \`set -o pipefail\`: rangkaian pipa dianggap gagal kalau **salah satu** bagiannya gagal

\`set -e\` punya pengecualian. Perintah di dalam \`if\`, atau di sebelah kiri \`&&\`, tidak menghentikan skrip.

**Memeriksa keadaan**

| Syarat | Benar kalau |
|---|---|
| \`[[ -f x ]]\` | x adalah berkas |
| \`[[ -d x ]]\` | x adalah folder |
| \`[[ -z "$a" ]]\` | a kosong |
| \`[[ "$a" == "$b" ]]\` | teksnya sama |
| \`(( a > b ))\` | angkanya lebih besar |

**Tiga jalur keluaran**

| Nomor | Nama | Dialihkan dengan |
|---|---|---|
| 0 | masukan | \`<\` |
| 1 | keluaran biasa | \`>\` atau \`>>\` |
| 2 | pesan galat | \`2>\` |

\`> berkas 2>&1\` mengirim keduanya ke berkas yang sama. **Urutannya penting.** \`2>&1 > berkas\` membuat galatnya tetap tampil di layar.

**Menjadwalkan dengan cron**

Lima kolom: menit, jam, tanggal, bulan, hari. \`30 1 * * *\` berarti setiap hari pukul 01.30. cron berjalan dengan PATH yang pendek dan dari folder yang berbeda, jadi tulis semua jalur secara lengkap.

**DOS batch, PowerShell, dan bash**

| Hal | cmd (.bat) | bash (.sh) | PowerShell (.ps1) |
|---|---|---|---|
| Daftar isi | \`dir\` | \`ls\` | \`Get-ChildItem\` |
| Variabel | \`%nama%\` | \`$nama\` | \`$nama\` |
| Yang lewat di pipa | teks | teks | **objek** |`,
  logicSyntax: [
    {
      bahasa: 'bash',
      kode: `berkas="tugas akhir.txt"
echo isi > "$berkas"
hitung() { echo "$# argumen"; }
echo "tanpa kutip : $(hitung $berkas)"
echo "dengan kutip: $(hitung "$berkas")"`,
      penjelasan: `Tanpa kutip, shell memecah isinya di spasi. Perintah seperti \`rm $berkas\` akan mencoba menghapus \`tugas\` dan \`akhir.txt\`, dua berkas yang berbeda.

Kesalahan ini tidak terlihat selama nama berkasmu tidak mengandung spasi. Karena itu banyak skrip baru rusak setelah dipakai orang lain.`
    },
    {
      bahasa: 'bash',
      kode: `false | true
echo "tanpa pipefail: $?"
set -o pipefail
false | true
echo "dengan pipefail: $?"`,
      penjelasan: `Hasil sebuah pipa adalah hasil perintah **terakhir**. Jadi \`false | true\` dianggap berhasil.

Contoh nyatanya \`mysqldump toko | gzip > cadangan.gz\`. Kalau mysqldump gagal, gzip tetap berhasil memampatkan data kosong. Tanpa \`pipefail\`, skrip melaporkan cadangannya sukses, dan kamu baru tahu saat membutuhkannya.`
    }
  ],
  kode: {
    bash: `cat > rapikan.sh <<'AKHIR'
#!/usr/bin/env bash
# Pindahkan berkas ke folder menurut akhirannya.
set -euo pipefail

if (( $# != 1 )); then
  echo "Pemakaian: $0 folder" >&2
  exit 2
fi
if [[ ! -d "$1" ]]; then
  echo "Bukan folder: $1" >&2
  exit 1
fi

jumlah=0
for f in "$1"/*; do
  [[ -f "$f" ]] || continue            # lewati folder, juga kalau tidak ada isinya
  nama="\${f##*/}"                      # buang jalurnya
  case "$nama" in
    *.pdf|*.docx) tujuan=dokumen ;;
    *.png|*.jpg)  tujuan=gambar ;;
    *.*)          tujuan="lain" ;;
    *)            tujuan="tanpa-akhiran" ;;
  esac
  mkdir -p "$1/$tujuan"
  if [[ -e "$1/$tujuan/$nama" ]]; then
    echo "lewati (sudah ada): $nama"
    continue
  fi
  mv -- "$f" "$1/$tujuan/"
  jumlah=$((jumlah + 1))
done
echo "$jumlah berkas dipindahkan"
AKHIR
chmod +x rapikan.sh

echo "--- argumen kurang"
./rapikan.sh 2>&1 || echo "exit code: $?"
echo "--- folder tidak ada"
./rapikan.sh hilang 2>&1 || echo "exit code: $?"

mkdir unduhan
touch "unduhan/tugas akhir.docx" unduhan/foto.png unduhan/data.csv unduhan/README
echo "--- jalan pertama"
./rapikan.sh unduhan
( cd unduhan && find . -type f | sort )
echo "--- jalan kedua: tidak ada yang berubah"
./rapikan.sh unduhan
echo "--- nama yang sama datang lagi"
touch unduhan/foto.png
./rapikan.sh unduhan`
  },
  output: `--- argumen kurang
Pemakaian: ./rapikan.sh folder
exit code: 2
--- folder tidak ada
Bukan folder: hilang
exit code: 1
--- jalan pertama
4 berkas dipindahkan
./dokumen/tugas akhir.docx
./gambar/foto.png
./lain/data.csv
./tanpa-akhiran/README
--- jalan kedua: tidak ada yang berubah
0 berkas dipindahkan
--- nama yang sama datang lagi
lewati (sudah ada): foto.png
0 berkas dipindahkan`,
  proyek: [
    {
      nama: 'Responsi yang diketik satu per satu (Praktikum Sistem Operasi)',
      isi: `Di responsi, aku diminta membuat folder bersarang, membuat berkas teks, lalu memindahkannya. Semua kuketik satu per satu di Command Prompt: \`md\`, \`cd\`, \`md\` lagi, \`copy con\`, lalu \`move\`.

Kalau ditulis sebagai skrip, bagian foldernya cukup satu baris bash: \`mkdir -p GerakBumi/model/{geosentris,heliosentris,anomali}\`. Keuntungannya lebih dari sekadar cepat. Skripnya bisa dijalankan ulang, diperiksa orang lain, dan disimpan di Git.`
    },
    {
      nama: 'Skrip yang aman dijalankan dua kali (percobaan untuk catatan ini)',
      isi: `\`rapikan.sh\` kujalankan tiga kali. Kali kedua hasilnya **0 berkas dipindahkan**, tanpa galat. Kali ketiga ada \`foto.png\` baru dengan nama yang sama, dan skripnya melewatinya, tidak menimpa yang lama.

\`mv\` sendiri akan menimpa tanpa bertanya. Pemeriksaan \`-e\` itulah yang menyelamatkan berkas lama.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menulis nama = Rina dengan spasi.',
      kenapa: 'Shell mengira nama adalah perintah, sedangkan = dan Rina argumennya.',
      benar: 'nama=Rina, tanpa spasi.'
    },
    {
      salah: 'Menulis cd folder lalu rm -rf * di baris berikutnya tanpa memeriksa.',
      kenapa: 'Kalau cd gagal, penghapusan terjadi di folder tempatmu berada sekarang.',
      benar: 'Pakai cd folder && rm -rf ./*, atau set -e, dan sebut jalurnya secara lengkap.'
    },
    {
      salah: 'Mengolah keluaran ls di dalam perulangan.',
      kenapa: 'Nama yang mengandung spasi terpecah.',
      benar: 'Pakai pola langsung: for f in *.txt.'
    },
    {
      salah: 'Menulis kata sandi di dalam skrip.',
      kenapa: 'Skrip ikut masuk Git, dan argumennya bisa terlihat di daftar proses.',
      benar: 'Baca dari berkas pengaturan yang izinnya 600, atau dari variabel lingkungan.'
    }
  ],
  analogi: `Resep masakan. Mengetik di terminal seperti memasak sambil mengira-ngira. Skrip adalah resep tertulis: siapa pun yang mengikutinya mendapat hasil yang sama.

Resep yang baik juga menulis tanda bahaya: "kalau telurnya berbau, **berhenti**". Itulah \`set -e\` dan pemeriksaan di awal skrip.`,
  latihan: [
    'Tulis skrip yang menerima nama folder lalu menampilkan jumlah berkas dan total barisnya untuk semua .txt di dalamnya. Tangani folder yang tidak punya .txt.',
    'Ganti nama semua berkas di sebuah folder: spasi menjadi tanda hubung dan huruf besar menjadi kecil. Jangan menimpa berkas yang sudah ada.',
    `Apa keluaran a=5; b='$a'; c="$a"; echo $b $c? Kenapa?`,
    'Tulis baris cron untuk menjalankan cadangan setiap Senin pukul 02.15, dan simpan keluaran serta galatnya ke berkas log.',
    'Skrip ini berbahaya: cd /data/sementara; rm -rf *. Sebut dua keadaan yang membuatnya menghapus berkas yang salah, lalu perbaiki.'
  ],
  kunci: [
    {
      petunjuk: `Tanpa pengaturan tambahan, pola \`*.txt\` yang tidak cocok dibiarkan apa adanya sebagai teks. Pakai \`nullglob\`.`,
      bahasa: 'bash',
      kode: `cat > hitung.sh <<'AKHIR'
#!/usr/bin/env bash
set -euo pipefail
shopt -s nullglob
[[ $# -eq 1 && -d "$1" ]] || { echo "Pemakaian: $0 folder" >&2; exit 2; }
berkas=("$1"/*.txt)
total=0
for f in "\${berkas[@]}"; do
  baris=$(wc -l < "$f")
  total=$((total + baris))
done
echo "\${#berkas[@]} berkas, $total baris"
AKHIR
mkdir isi kosong
printf 'a\\nb\\n' > "isi/catatan satu.txt"; printf 'c\\n' > isi/dua.txt; echo x > isi/bukan.md
bash hitung.sh isi
bash hitung.sh kosong
bash hitung.sh tidak-ada 2>&1 || echo "exit code $?"`,
      keluaran: `2 berkas, 3 baris
0 berkas, 0 baris
Pemakaian: hitung.sh folder
exit code 2`,
      catatan: `\`wc -l < "$f"\` hanya menghasilkan angka. Kalau ditulis \`wc -l "$f"\`, nama berkasnya ikut keluar dan tidak bisa dijumlahkan.

\`wc -l\` menghitung tanda akhir baris, jadi baris terakhir yang tidak diakhiri Enter tidak terhitung.`
    },
    {
      petunjuk: `\`\${nama// /-}\` mengganti semua spasi, \`\${nama,,}\` mengecilkan huruf. Periksa tujuannya sebelum \`mv\`.`,
      bahasa: 'bash',
      kode: `mkdir f && cd f
touch "Tugas Akhir.TXT" "Foto Liburan.png" "sudah-ada.txt" "Sudah Ada.txt"
for lama in *; do
  baru="\${lama// /-}"; baru="\${baru,,}"
  [[ "$lama" == "$baru" ]] && continue
  if [[ -e "$baru" ]]; then echo "lewati: $lama (sudah ada $baru)"; continue; fi
  mv -- "$lama" "$baru"
done
ls`,
      keluaran: `lewati: Sudah Ada.txt (sudah ada sudah-ada.txt)
Sudah Ada.txt
foto-liburan.png
sudah-ada.txt
tugas-akhir.txt`,
      catatan: `\`--\` melindungi dari nama yang diawali tanda hubung, supaya tidak dikira pilihan perintah.

Di Windows dan macOS, nama yang hanya berbeda huruf besar dianggap sama. Berkas seperti \`FOTO.png\` akan dilewati oleh pemeriksaan \`-e\`. Kalau perlu, pindahkan lewat nama sementara dulu.`
    },
    {
      petunjuk: 'Bedakan kutip satu dan kutip dua.',
      bahasa: 'bash',
      kode: `a=5; b='$a'; c="$a"; echo $b $c`,
      keluaran: '$a 5',
      catatan: `Kutip satu menyimpan tulisannya apa adanya, jadi \`b\` berisi dua huruf: tanda dolar dan a. Kutip dua mengganti isinya, jadi \`c\` berisi 5.

\`echo $b\` tidak mengganti lagi \`$a\` di dalamnya. Penggantian hanya dilakukan sekali.`
    },
    {
      petunjuk: 'Urutan kolomnya: menit, jam, tanggal, bulan, hari. Senin adalah 1.',
      jawab: `\`15 2 * * 1 /home/rina/cadangkan.sh >> /home/rina/log/cadangan.log 2>&1\`

- Menit 15, jam 2, tanggal berapa pun, bulan apa pun, hari Senin.
- \`>>\` menambah ke log, tidak menghapus isinya.
- \`2>&1\` ditulis **setelah** \`>>\`, supaya galatnya masuk ke berkas yang sama.
- Jalurnya lengkap, karena cron tidak berjalan dari foldermu.

Periksa juga zona waktu server dan apakah komputernya menyala pada jam itu.`
    },
    {
      petunjuk: `Apa yang terjadi dengan perintah kedua kalau \`cd\` gagal?`,
      jawab: `**Dua keadaan yang berbahaya**

- Foldernya tidak ada atau salah ketik. \`cd\` gagal, lalu \`rm -rf *\` berjalan di folder tempatmu berada.
- Kamu tidak punya izin masuk, atau disknya belum ter-mount. Akibatnya sama.`,
      bahasa: 'bash',
      kode: `mkdir -p kerja/sementara && cd kerja
touch penting.txt sementara/a.tmp
bersihkan() {
  local folder="$1"
  [[ -n "$folder" && -d "$folder" ]] || { echo "batal: '$folder' tidak ada"; return 1; }
  find "$folder" -mindepth 1 -delete
}
bersihkan salah-ketik || true
bersihkan sementara
echo "di sini: $(ls | tr '\\n' ' ')| di sementara: $(ls -A sementara | wc -l) berkas"`,
      keluaran: `batal: 'salah-ketik' tidak ada
di sini: penting.txt sementara | di sementara: 0 berkas`,
      catatan: `Versi ini tidak pernah berpindah folder, jadi tidak ada langkah yang bisa gagal di tengah. Pemeriksaan \`-n\` mencegah variabel kosong. Tanpa itu, \`rm -rf "$folder"/*\` dengan variabel kosong berarti menghapus dari akar.`
    }
  ]
});

TOPICS.push({
  id: 'so-io-driver',
  judul: 'Manajemen I/O, Interupsi, DMA & Driver',
  kategori: 'sistem-operasi',
  tag: [
    'I/O',
    'polling',
    'interupsi',
    'DMA',
    'driver',
    'buffering',
    'spooling',
    'caching',
    'perangkat'
  ],
  ringkas: 'Bagaimana CPU yang sangat cepat bekerja sama dengan perangkat yang sangat lambat tanpa membuang waktu.',
  fungsi: `**Bagi CPU, menunggu disk terasa seperti menunggu surat berhari-hari. Halaman ini tentang apa yang dikerjakan CPU sambil menunggu.**

Terpakai di:

- **Program yang lambat** — sering kali bukan karena hitungannya, tetapi karena menunggu perangkat
- **Mikrokontroler** — memilih polling atau interupsi adalah keputusan sehari-hari
- **Memasang perangkat baru** — kamu tahu apa sebenarnya driver itu
- **Mencabut flashdisk** — kenapa harus lewat "Safely Remove"`,
  feynman: {
    inti: `Kamu memesan kue di toko, dan kuenya butuh satu jam.

**Polling**: kamu berdiri di depan oven dan bertanya setiap detik, "sudah matang?" Tidak ada pekerjaan lain yang selesai.

**Interupsi**: kamu pulang dan mengerjakan hal lain. Toko menelepon saat kuenya jadi. Kamu berhenti sebentar, mengambil kue, lalu melanjutkan pekerjaanmu.

**DMA**: kuenya ada seribu. Kalau tiap kue satu telepon, kamu tidak sempat bekerja. Jadi kamu menyewa kurir: "antar semuanya ke rumahku, telepon **sekali** kalau sudah selesai."`,
    istilah: [
      {
        awam: 'bertanya setiap detik',
        teknis: 'polling (busy waiting)'
      },
      {
        awam: 'telepon dari toko',
        teknis: 'interupsi'
      },
      {
        awam: 'yang kamu lakukan saat ditelepon',
        teknis: 'interrupt handler'
      },
      {
        awam: 'kurir',
        teknis: 'pengendali DMA'
      },
      {
        awam: 'penerjemah untuk satu jenis perangkat',
        teknis: 'driver'
      },
      {
        awam: 'tempat menumpuk sementara',
        teknis: 'buffer'
      },
      {
        awam: 'tumpukan dokumen di depan printer',
        teknis: 'spooling'
      }
    ],
    uji: [
      'Kapan polling justru lebih baik daripada interupsi?',
      'Kenapa DMA tidak dipakai untuk papan ketik?',
      'Apa yang terjadi kalau interrupt handler berjalan terlalu lama?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung beban CPU untuk polling, interupsi, dan DMA, lalu memilih yang tepat untuk suatu perangkat.',
    alat: [
      'Python 3',
      'Task Manager atau htop'
    ],
    langkah: [
      {
        judul: 'Catat kecepatan perangkatnya',
        isi: 'Papan ketik sekitar 10 huruf per detik. SSD ratusan MB per detik.'
      },
      {
        judul: 'Hitung beban polling',
        isi: 'Kalikan jumlah pertanyaan per detik dengan waktu tiap pertanyaan.'
      },
      {
        judul: 'Hitung beban interupsi',
        isi: 'Jumlah kejadian per detik dikali waktu menangani satu interupsi.'
      },
      {
        judul: 'Hitung beban DMA',
        isi: 'Interupsi hanya muncul sekali untuk tiap blok, bukan tiap kata.'
      },
      {
        judul: 'Bandingkan di program',
        isi: 'Jalankan contoh kodenya dan ubah ukuran bloknya.'
      },
      {
        judul: 'Lihat di komputermu',
        isi: 'Di Linux, `cat /proc/interrupts`. Di Windows, buka Resource Monitor.'
      }
    ],
    cek: [
      'Kamu bisa menunjukkan dengan angka kenapa SSD butuh DMA',
      'Kamu bisa menyebut lapisan antara aplikasi dan perangkat',
      'Kamu bisa membedakan buffer, cache, dan spool'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Lapisan perangkat lunak I/O**

| Lapis | Tugasnya |
|---|---|
| Aplikasi dan pustaka | \`printf\`, \`fread\` |
| Bagian umum di kernel | penamaan, izin, penyangga, penanganan galat |
| Driver | menerjemahkan ke perintah perangkat tertentu |
| Interrupt handler | bereaksi saat perangkat selesai |
| Perangkat keras | bekerja |

Aplikasi cukup memanggil \`write\`. Ia tidak tahu tujuannya SSD, flashdisk, atau printer. Lapisan di bawahnya yang menyembunyikan perbedaan itu.

**Tiga cara memindahkan data**

| Cara | CPU mengerjakan | Cocok untuk |
|---|---|---|
| Terprogram (polling) | bertanya terus, memindahkan sendiri | perangkat sangat cepat, tunggu sangat singkat |
| Interupsi | bekerja lain, memindahkan saat dipanggil | perangkat lambat dengan data sedikit |
| DMA | hanya memberi perintah awal | data besar: disk, jaringan, suara |

**Yang terjadi saat interupsi**

1. Perangkat mengirim sinyal ke pengendali interupsi.
2. CPU menyelesaikan instruksi yang sedang berjalan, lalu menyimpan keadaannya.
3. CPU mencari alamat penangannya di tabel vektor interupsi.
4. Penangan mengambil data yang mendesak saja, lalu menjadwalkan sisanya.
5. Keadaan dikembalikan, dan program semula berlanjut.

Pekerjaan sengaja dibelah dua. **Bagian atas** singkat, dan sebagian interupsi tertahan selama ia berjalan. **Bagian bawah** boleh lebih lama. Linux menyebutnya *top half* dan *bottom half*.

**Langkah DMA**

1. CPU memberi tahu pengendali: alamat memori, jumlah byte, dan arahnya.
2. Pengendali memindahkan data langsung antara perangkat dan memori.
3. Selesai, ia mengirim **satu** interupsi.

Selama itu bus memori dipakai bersama, jadi CPU sesekali harus menunggu giliran. Ini disebut *cycle stealing*.

**Jenis perangkat**

| Jenis | Ciri | Contoh |
|---|---|---|
| Blok | dibaca per blok, bisa melompat | SSD, hard disk |
| Karakter | aliran satu arah | papan ketik, port serial |
| Jaringan | paket, lewat soket | kartu jaringan |

**Tiga hal yang sering tertukar**

- **Buffer**: menampung sementara karena kecepatan atau ukurannya berbeda. Datanya mungkin satu-satunya.
- **Cache**: **salinan** supaya bacaan berikutnya cepat. Boleh dibuang kapan saja.
- **Spool**: antrean pekerjaan untuk perangkat yang hanya bisa melayani satu orang, misalnya printer.

**Driver**

Driver ditulis untuk satu jenis perangkat, dan sebagian besar berjalan di mode kernel. Driver yang salah bisa menjatuhkan seluruh sistem, sebagai *blue screen* di Windows atau *kernel panic* di Linux. Karena itu sistem operasi modern memeriksa tanda tangan driver.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `from collections import deque

def simulasi(ukuran, datang, baca_tiap):
    """Tiap detik datang 1 huruf. Program membaca semuanya tiap beberapa detik."""
    buffer, hilang = deque(), 0
    for t in range(1, datang + 1):
        if len(buffer) == ukuran: hilang += 1
        else: buffer.append(t)
        if t % baca_tiap == 0: buffer.clear()
    return hilang

for ukuran in (4, 8, 16):
    print(f"buffer {ukuran:>2}: {simulasi(ukuran, 100, 10)} huruf hilang")`,
      penjelasan: `Huruf datang terus, sedangkan program hanya sempat membaca setiap 10 langkah. Buffer yang lebih kecil dari 10 pasti kehilangan data.

Buffer menolong saat datanya datang **bergelombang**. Ia tidak menolong kalau program **selalu** lebih lambat daripada perangkat. Sebesar apa pun, buffernya akhirnya penuh.`
    },
    {
      bahasa: 'python',
      kode: `import io, os, tempfile

with tempfile.TemporaryDirectory() as d:
    p = os.path.join(d, "a.txt")
    f = open(p, "w", buffering=8192)
    f.write("data penting")
    print("sebelum flush:", os.path.getsize(p), "byte di berkas")
    f.flush()
    print("sesudah flush:", os.path.getsize(p), "byte di berkas")
    os.fsync(f.fileno())
    print("sesudah fsync: sudah diminta turun ke disk")
    f.close()`,
      penjelasan: `Ada **dua** tempat menunggu. \`flush\` memindahkan data dari penyangga program ke kernel. Kernel masih boleh menyimpannya di memori. \`fsync\` meminta kernel menurunkannya ke disk.

Kalau hanya programnya yang mati setelah \`flush\`, datanya selamat. Kalau **listriknya** yang mati, \`flush\` saja tidak cukup. Basis data memanggil \`fsync\` atau sejenisnya saat COMMIT.`
    }
  ],
  kode: {
    python: String.raw`IRQ = 2e-6            # 2 mikrodetik untuk menangani satu interupsi
TANYA = 0.2e-6        # 0,2 mikrodetik untuk satu kali bertanya
SIAP_DMA = 1e-6       # menyiapkan satu perintah DMA

def persen(x):
    return f"{x:>10.4%}" if x <= 1 else f"{x:>10.0%} MUSTAHIL"

def beban(nama, byte_per_detik, per_kejadian, tanya_per_detik, blok):
    n = byte_per_detik / per_kejadian
    print(f"\n{nama}: {n:,.0f} kejadian per detik".replace(",", "."))
    print("  polling   ", persen(tanya_per_detik * TANYA))
    print("  interupsi ", persen(n * IRQ))
    if blok:
        print(f"  DMA {blok:>5} B", persen(byte_per_detik / blok * (IRQ + SIAP_DMA)))

print("Bagian waktu CPU yang habis untuk mengurus perangkat")
beban("Papan ketik", 10, 1, 100, None)
beban("Port serial 115200 bps", 11520, 1, 23040, None)
beban("SSD 500 MB/detik (tiap 8 byte)", 500e6, 8, 125e6, 4096)

print("\nUkuran blok DMA untuk SSD yang sama")
for blok in (512, 4096, 65536, 1048576):
    n = 500e6 / blok
    print(f"  {blok:>8} B: {n:>9,.0f} interupsi/detik".replace(",", "."), persen(n * (IRQ + SIAP_DMA)))

print("\nMenunggu satu peristiwa: polling atau interupsi?")
for tunggu_us in (0.5, 2, 10, 100):
    habis = tunggu_us
    pilih = "polling" if habis < 2 else ("sama saja" if habis == 2 else "interupsi")
    print(f"  tunggu {tunggu_us:>5} mikrodetik: polling menghabiskan {habis}, interupsi 2 -> {pilih}")`
  },
  output: `Bagian waktu CPU yang habis untuk mengurus perangkat

Papan ketik: 10 kejadian per detik
  polling       0.0020%
  interupsi     0.0020%

Port serial 115200 bps: 11.520 kejadian per detik
  polling       0.4608%
  interupsi     2.3040%

SSD 500 MB/detik (tiap 8 byte): 62.500.000 kejadian per detik
  polling         2500% MUSTAHIL
  interupsi      12500% MUSTAHIL
  DMA  4096 B   36.6211%

Ukuran blok DMA untuk SSD yang sama
       512 B:   976.562 interupsi/detik       293% MUSTAHIL
      4096 B:   122.070 interupsi/detik   36.6211%
     65536 B:     7.629 interupsi/detik    2.2888%
   1048576 B:       477 interupsi/detik    0.1431%

Menunggu satu peristiwa: polling atau interupsi?
  tunggu   0.5 mikrodetik: polling menghabiskan 0.5, interupsi 2 -> polling
  tunggu     2 mikrodetik: polling menghabiskan 2, interupsi 2 -> sama saja
  tunggu    10 mikrodetik: polling menghabiskan 10, interupsi 2 -> interupsi
  tunggu   100 mikrodetik: polling menghabiskan 100, interupsi 2 -> interupsi`,
  proyek: [
    {
      nama: 'SSD yang mustahil dilayani per kata (percobaan untuk catatan ini)',
      isi: `Aku menghitung beban CPU untuk SSD 500 MB per detik. Angka 2 mikrodetik per interupsi adalah **anggapan** yang masuk akal, bukan hasil ukur di laptopku.

Kalau CPU dipanggil untuk setiap 8 byte, bebannya **12.500 persen**. Artinya butuh 125 inti CPU hanya untuk menerima data. Dengan DMA 4 KB, bebannya turun menjadi sekitar **37 persen**, dan dengan blok 64 KB menjadi **2,3 persen**.

Jadi DMA saja belum cukup. Ukuran bloknya ikut menentukan. SSD NVMe dan kartu jaringan juga menggabungkan beberapa kejadian menjadi satu interupsi.`
    },
    {
      nama: 'Menunda penulisan (Praktikum Sistem Operasi, Bab 6)',
      isi: 'Di laporan Bab 6 aku menulis bahwa flashdisk harus di-unmount supaya tidak ada data yang sedang ditulis saat dilepas. Dua baris `flush` dan `fsync` di halaman ini menunjukkan alasannya. Setelah program berkata "tersimpan", datanya bisa jadi baru sampai di memori kernel.'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Mengira polling selalu buruk.',
      kenapa: 'Kalau waktu tunggunya lebih singkat daripada biaya satu interupsi, bertanya terus justru lebih murah.',
      benar: 'Bandingkan lama tunggunya dengan biaya interupsi.'
    },
    {
      salah: 'Mengerjakan hitungan panjang di dalam interrupt handler.',
      kenapa: 'Interupsi lain tertahan, sehingga data dari perangkat lain bisa hilang.',
      benar: 'Simpan datanya, beri tanda, lalu kerjakan di luar handler.'
    },
    {
      salah: 'Menganggap data aman setelah write berhasil.',
      kenapa: 'Kernel boleh menahannya di memori beberapa saat.',
      benar: 'Panggil fsync untuk data yang tidak boleh hilang.'
    },
    {
      salah: 'Menyamakan buffer dengan cache.',
      kenapa: 'Membuang cache hanya membuat lambat. Membuang buffer yang belum ditulis berarti kehilangan data.',
      benar: 'Tanyakan: apakah ada salinan aslinya di tempat lain?'
    }
  ],
  analogi: `Resepsionis kantor.

**Polling**: resepsionis bolak-balik membuka pintu untuk melihat ada tamu atau tidak.
**Interupsi**: ada bel. Ia bekerja seperti biasa sampai bel berbunyi.
**DMA**: ada seratus paket datang. Kurir menaruh semuanya langsung ke gudang, lalu menekan bel sekali.
**Driver**: penerjemah. Setiap kurir berbicara bahasa yang berbeda, dan penerjemahlah yang membuat resepsionis cukup tahu satu bahasa.`,
  latihan: [
    'Sebuah sensor mengirim 1.000 data per detik. Satu interupsi butuh 5 mikrodetik. Berapa persen CPU yang terpakai? Berapa kalau datanya dikumpulkan 50 per interupsi?',
    'Pilih polling, interupsi, atau DMA untuk: tombol di mikrokontroler, kartu jaringan 1 Gbps, kartu suara, sensor yang jawabannya datang dalam 1 mikrodetik.',
    'Urutkan yang terjadi dari menekan huruf A di papan ketik sampai huruf itu tampil di editor.',
    'Program mencatat transaksi dengan write lalu melapor "tersimpan". Sebut tiga tempat datanya bisa berada saat itu, dan apa yang terjadi kalau listrik mati di tiap tempat.',
    'Kenapa dokumen yang dicetak sepuluh orang bersamaan tidak tercampur di kertas?'
  ],
  kunci: [
    {
      petunjuk: 'Kalikan jumlah interupsi per detik dengan lamanya.',
      jawab: `- Satu per data: 1.000 × 5 mikrodetik = 5 milidetik per detik, yaitu **0,5 persen**.
- Dikumpulkan 50: tinggal 20 interupsi per detik × 5 mikrodetik = **0,01 persen**, dengan anggapan lama penanganannya tetap.

Harganya, data pertama menunggu sampai 50 data terkumpul, yaitu 50 milidetik. Untuk alarm, itu mungkin terlalu lama.`
    },
    {
      petunjuk: 'Dua pertanyaan: seberapa sering kejadiannya, dan sebesar apa datanya?',
      jawab: `- **Tombol**: **interupsi**, supaya mikrokontroler bisa tidur. Polling tiap beberapa milidetik juga umum, karena sekaligus menyaring getaran tombolnya.
- **Kartu jaringan 1 Gbps**: **DMA**, dengan interupsi yang digabung. Saat sangat sibuk, Linux beralih sementara ke polling (NAPI).
- **Kartu suara**: **DMA**. Datanya mengalir terus dan tidak boleh terlambat.
- **Sensor 1 mikrodetik**: **polling**. Menunggunya lebih singkat daripada biaya satu interupsi.`
    },
    {
      petunjuk: 'Mulai dari perangkat keras, naik ke aplikasi, lalu turun lagi ke layar.',
      jawab: `1. Papan ketik mengirim kode tombol, dan pengendalinya memicu **interupsi**.
2. CPU menyimpan keadaannya, lalu menjalankan **interrupt handler**.
3. **Driver** mengubah kode tombol menjadi huruf sesuai tata letak papan ketik.
4. Kernel menaruhnya di antrean masukan, lalu membangunkan proses yang menunggu.
5. Editor menerima hurufnya dan memperbarui isi dokumen di memori.
6. Editor meminta sistem jendela menggambar ulang, dan kartu grafis menampilkannya di layar.

Papan ketik USB sedikit berbeda: pengendali USB yang bertanya secara berkala, lalu ia memberi tahu CPU lewat interupsi.`
    },
    {
      petunjuk: 'Ikuti jalannya data: program, kernel, perangkat.',
      jawab: `- **Penyangga program**: kalau memakai fungsi pustaka seperti \`fwrite\`. Hilang kalau programnya mati, apalagi kalau listriknya mati.
- **Cache halaman di kernel**: setelah \`write\` berhasil. Selamat kalau programnya mati, **hilang** kalau listriknya mati.
- **Cache di dalam disk**: setelah kernel mengirimnya. Bisa hilang, kecuali disknya punya cadangan daya.

Baru setelah ditulis ke media permanen, datanya benar-benar aman. Karena itu \`fsync\` dipanggil **sebelum** melapor "tersimpan". Untuk berkas baru, foldernya juga perlu di-\`fsync\`.`
    },
    {
      petunjuk: 'Apa yang diterima printer: data dari sepuluh program, atau dari satu program?',
      jawab: `Karena **spooling**. Tidak ada aplikasi yang berbicara langsung dengan printer. Setiap dokumen disimpan utuh sebagai satu pekerjaan di antrean, dan hanya satu program, yaitu layanan spooler, yang memegang printernya. Ia mengirim satu dokumen sampai selesai, baru mengambil yang berikutnya.

Ini juga cara mencegah deadlock: syarat *mutual exclusion* dihilangkan dari sudut pandang aplikasi, karena mereka tidak lagi berebut printernya.`
    }
  ]
});

TOPICS.push({
  id: 'so-bankir',
  judul: 'Algoritma Bankir & Keadaan Aman',
  kategori: 'sistem-operasi',
  tag: [
    'bankir',
    'banker',
    'keadaan aman',
    'safe state',
    'penghindaran deadlock',
    'matriks kebutuhan',
    'alokasi'
  ],
  ringkas: 'Memeriksa apakah sebuah permintaan sumber daya aman dikabulkan, dengan mencari urutan yang membuat semua proses selesai.',
  fungsi: `**Permintaannya bisa dipenuhi sekarang. Pertanyaan yang benar: setelah dipenuhi, apakah semua orang masih bisa selesai?**

Terpakai di:

- **Ujian Sistem Operasi** — soal tabel Alokasi, Maksimum, dan Tersedia
- **Sistem tertanam** — kebutuhan setiap tugas sudah diketahui sejak awal
- **Penjadwalan pinjaman alat** — laboratorium dengan alat terbatas
- **Cara berpikir** — menahan diri sebelum masuk ke keadaan yang tidak punya jalan keluar`,
  feynman: {
    inti: `Sebuah bank punya 10 juta. Tiga nasabah sudah berjanji: "aku butuh paling banyak segini, dan setelah selesai semuanya kukembalikan".

Seorang nasabah meminta 1 juta. Uangnya ada. Tetapi bankir yang baik tidak langsung memberi. Ia membayangkan dulu: kalau kuberi, apakah masih ada **satu** nasabah yang kebutuhannya bisa kututup sampai lunas?

Kalau ada, nasabah itu selesai dan mengembalikan uangnya. Dengan uang itu, tutup nasabah berikutnya. Kalau semuanya bisa selesai dengan cara ini, permintaannya **aman**. Kalau macet di tengah, tunda dulu.`,
    istilah: [
      {
        awam: 'uang yang masih di brankas',
        teknis: 'tersedia (available)'
      },
      {
        awam: 'yang sudah dipinjam',
        teknis: 'alokasi (allocation)'
      },
      {
        awam: 'janji paling banyak',
        teknis: 'maksimum (max)'
      },
      {
        awam: 'sisa janji yang belum diambil',
        teknis: 'kebutuhan (need)'
      },
      {
        awam: 'giliran lunas yang berhasil',
        teknis: 'urutan aman (safe sequence)'
      }
    ],
    uji: [
      'Kenapa uang yang ada belum tentu boleh dipinjamkan?',
      'Apakah keadaan tidak aman pasti berujung deadlock?',
      'Informasi apa yang dibutuhkan bankir tetapi jarang dimiliki sistem operasi umum?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung matriks kebutuhan, mencari urutan aman, dan memutuskan sebuah permintaan.',
    alat: [
      'Kertas untuk tabel',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Hitung kebutuhan',
        isi: 'Maksimum dikurangi alokasi, untuk setiap sel.'
      },
      {
        judul: 'Cari proses yang bisa selesai',
        isi: 'Semua kebutuhannya harus kurang dari atau sama dengan yang tersedia.'
      },
      {
        judul: 'Kembalikan alokasinya',
        isi: 'Tambahkan **alokasi** proses itu ke tersedia.'
      },
      {
        judul: 'Ulangi sampai semua selesai',
        isi: 'Kalau tidak ada lagi yang bisa selesai, keadaannya tidak aman.'
      },
      {
        judul: 'Untuk permintaan baru, pura-pura kabulkan',
        isi: 'Lalu jalankan pemeriksaan yang sama. Kalau tidak aman, batalkan.'
      }
    ],
    cek: [
      'Kamu menemukan urutan aman dari tabel lima proses',
      'Kamu bisa menolak permintaan yang sumber dayanya sebenarnya tersedia'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Data yang dibutuhkan**

- **Tersedia**: sisa setiap jenis sumber daya
- **Alokasi**: yang sedang dipegang setiap proses
- **Maksimum**: kebutuhan terbesar setiap proses, dinyatakan di awal
- **Kebutuhan** = Maksimum − Alokasi

**Keadaan aman**

Keadaan disebut aman kalau ada **urutan** yang membuat setiap proses mendapat seluruh kebutuhannya, selesai, lalu mengembalikan semuanya.

**Contoh singkat, satu jenis sumber daya**

Tersedia 3.

| Proses | Alokasi | Maksimum | Kebutuhan |
|---|---|---|---|
| P1 | 5 | 10 | 5 |
| P2 | 2 | 4 | 2 |
| P3 | 2 | 9 | 7 |

- P2 butuh 2, dan 2 ≤ 3. P2 selesai, tersedia menjadi 3 + 2 = 5
- P1 butuh 5, dan 5 ≤ 5. P1 selesai, tersedia menjadi 5 + 5 = 10
- P3 butuh 7, dan 7 ≤ 10. Selesai

Urutan amannya **P2, P1, P3**.

Sekarang P3 meminta 1 lagi. Tersedia menjadi 2, kebutuhan P3 menjadi 6. P2 masih bisa selesai, dan tersedia menjadi 4. Tetapi P1 butuh 5 dan P3 butuh 6. **Macet**. Permintaannya ditunda, walaupun sumber dayanya ada.

**Tidak aman bukan berarti deadlock**

Mungkin saja P1 ternyata tidak memakai seluruh maksimumnya. Tidak aman berarti sistem **tidak bisa lagi menjamin**.

**Kenapa jarang dipakai di komputer biasa?**

- Kebutuhan maksimum jarang diketahui di awal
- Jumlah proses berubah terus
- Pemeriksaannya dilakukan pada setiap permintaan, dengan biaya sekitar m × n² untuk n proses dan m jenis sumber daya

Linux dan Windows lebih mengandalkan **pencegahan**, misalnya mengambil kunci selalu dengan urutan yang sama.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `tersedia = 3
alokasi = {"P1": 5, "P2": 2, "P3": 2}
maks = {"P1": 10, "P2": 4, "P3": 9}

urutan = []
while len(urutan) < len(alokasi):
    bisa = [p for p in alokasi if p not in urutan and maks[p] - alokasi[p] <= tersedia]
    if not bisa: break
    tersedia += alokasi[bisa[0]]
    urutan.append(bisa[0])
print(urutan, "tersedia akhir", tersedia)`,
      penjelasan: `Yang ditambahkan ke \`tersedia\` adalah **alokasi**, bukan maksimum. Kebutuhannya memang diambil dari brankas, tetapi langsung kembali lagi, jadi saling meniadakan.

Tersedia akhir selalu sama dengan jumlah seluruh sumber daya. Pakai itu untuk memeriksa hitunganmu: 3 + 5 + 2 + 2 = 12.`
    }
  ],
  kode: {
    python: String.raw`JENIS = ("A", "B", "C")
TERSEDIA = [3, 3, 2]
ALOKASI = {"P0": [0, 1, 0], "P1": [2, 0, 0], "P2": [3, 0, 2], "P3": [2, 1, 1], "P4": [0, 0, 2]}
MAKS = {"P0": [7, 5, 3], "P1": [3, 2, 2], "P2": [9, 0, 2], "P3": [2, 2, 2], "P4": [4, 3, 3]}

def cukup(x, y): return all(a <= b for a, b in zip(x, y))
def kurang(x, y): return [a - b for a, b in zip(x, y)]
def tambah(x, y): return [a + b for a, b in zip(x, y)]

def urutan_aman(tersedia, alokasi, maks, tampil=False):
    kerja, urutan = tersedia[:], []
    maju = True
    while maju:
        maju = False
        for p in alokasi:
            butuh = kurang(maks[p], alokasi[p])
            if p not in urutan and cukup(butuh, kerja):
                kerja = tambah(kerja, alokasi[p])
                urutan.append(p)
                maju = True
                if tampil: print(f"  {p} butuh {butuh} selesai, tersedia {kerja}")
    return urutan if len(urutan) == len(alokasi) else None

def minta(p, jumlah):
    print(f"\n{p} meminta {jumlah}")
    if not cukup(jumlah, kurang(MAKS[p], ALOKASI[p])): return print("  ditolak: melebihi janjinya")
    if not cukup(jumlah, TERSEDIA): return print("  menunggu: belum tersedia")
    coba = {**ALOKASI, p: tambah(ALOKASI[p], jumlah)}
    hasil = urutan_aman(kurang(TERSEDIA, jumlah), coba, MAKS)
    if hasil is None: return print("  ditunda: tersedia, tetapi keadaannya menjadi tidak aman")
    print("  dikabulkan, urutan aman:", " ".join(hasil))
    TERSEDIA[:] = kurang(TERSEDIA, jumlah)
    ALOKASI[p] = coba[p]

print("Keadaan awal, sumber daya", JENIS)
print("  urutan aman:", " ".join(urutan_aman(TERSEDIA, ALOKASI, MAKS, True)))
minta("P1", [1, 0, 2])
minta("P4", [3, 3, 0])
minta("P0", [0, 2, 0])
minta("P1", [1, 0, 0])`
  },
  output: `Keadaan awal, sumber daya ('A', 'B', 'C')
  P1 butuh [1, 2, 2] selesai, tersedia [5, 3, 2]
  P3 butuh [0, 1, 1] selesai, tersedia [7, 4, 3]
  P4 butuh [4, 3, 1] selesai, tersedia [7, 4, 5]
  P0 butuh [7, 4, 3] selesai, tersedia [7, 5, 5]
  P2 butuh [6, 0, 0] selesai, tersedia [10, 5, 7]
  urutan aman: P1 P3 P4 P0 P2

P1 meminta [1, 0, 2]
  dikabulkan, urutan aman: P1 P3 P4 P0 P2

P4 meminta [3, 3, 0]
  menunggu: belum tersedia

P0 meminta [0, 2, 0]
  ditunda: tersedia, tetapi keadaannya menjadi tidak aman

P1 meminta [1, 0, 0]
  ditolak: melebihi janjinya`,
  proyek: [
    {
      nama: 'Meminjamkan alat laboratorium (percobaan untuk catatan ini)',
      isi: `Contoh kodenya memakai angka yang sering muncul di buku Sistem Operasi, jadi kamu bisa mencocokkannya dengan catatan kuliahmu.

Perhatikan keempat permintaannya. Setiap permintaan mendapat jawaban yang berbeda: dikabulkan, menunggu, ditunda, dan ditolak. Yang ketiga paling menarik, karena alatnya **ada** tetapi tetap tidak diberikan.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menambahkan maksimum ke tersedia saat proses selesai.',
      kenapa: 'Tersedia menjadi terlalu besar, dan keadaan yang tidak aman terlihat aman.',
      benar: 'Tambahkan **alokasinya** saja. Periksa dengan jumlah total sumber daya.'
    },
    {
      salah: 'Langsung mengabulkan karena sumber dayanya cukup.',
      kenapa: 'Cukup sekarang belum tentu menyisakan jalan keluar.',
      benar: 'Pura-pura kabulkan dulu, lalu cari urutan aman.'
    },
    {
      salah: 'Menyebut keadaan tidak aman sebagai deadlock.',
      kenapa: 'Deadlock berarti sudah macet. Tidak aman berarti **bisa** macet.',
      benar: 'Semua deadlock itu tidak aman, tetapi tidak semua yang tidak aman itu deadlock.'
    }
  ],
  analogi: `Parkiran sempit.

Mobilmu muat di celah terakhir. Tetapi kalau kamu parkir di situ, semua mobil di belakangmu terkunci, dan mobil yang bisa membukakan jalan juga terkunci. Tukang parkir yang baik berkata "jangan di situ", padahal tempatnya kosong.`,
  latihan: [
    'Tersedia 2. P1 memegang 3 dari maksimum 7, P2 memegang 2 dari maksimum 4, P3 memegang 1 dari maksimum 5. Apakah keadaannya aman? Tulis urutannya.',
    'Pada soal pertama, P1 meminta 1. Dikabulkan atau ditunda?',
    'Kenapa yang dikembalikan adalah alokasi, bukan maksimum?',
    'Beri contoh keadaan tidak aman yang tidak berujung deadlock.',
    'Ada 12 alat pita, tiga proses dengan maksimum 10, 4, dan 9, dan alokasi 5, 2, dan 3. Periksa keamanannya.'
  ],
  kunci: [
    {
      petunjuk: 'Hitung kebutuhan setiap proses dulu.',
      jawab: `Kebutuhan: P1 = 4, P2 = 2, P3 = 4. Tersedia 2.

- P2 butuh 2, dan 2 ≤ 2. Selesai, tersedia 2 + 2 = 4
- P1 butuh 4, dan 4 ≤ 4. Selesai, tersedia 4 + 3 = 7
- P3 butuh 4, dan 4 ≤ 7. Selesai, tersedia 8

**Aman**, urutannya P2, P1, P3. Periksa: 2 + 3 + 2 + 1 = 8, cocok. P2, P3, P1 juga benar.`
    },
    {
      petunjuk: 'Pura-pura kabulkan, lalu cari lagi.',
      jawab: `Tersedia menjadi 1. Kebutuhan: P1 = 3, P2 = 2, P3 = 4. Tidak ada yang bisa selesai dengan 1.

**Ditunda**, walaupun sumber dayanya ada 2 saat diminta.`
    },
    {
      petunjuk: 'Dari mana kebutuhannya diambil, dan ke mana kembalinya?',
      jawab: `Saat proses berjalan sampai selesai, ia mengambil **kebutuhannya** dari tersedia, lalu mengembalikan **maksimumnya**.

tersedia − kebutuhan + maksimum = tersedia − (maksimum − alokasi) + maksimum = tersedia + **alokasi**.

Menambahkan maksimum saja berarti lupa bahwa kebutuhannya tadi diambil dari tempat yang sama.`
    },
    {
      petunjuk: 'Maksimum adalah janji, bukan kepastian.',
      jawab: `Tersedia 1. P1 memegang 2 dari maksimum 4, P2 memegang 2 dari maksimum 4. Keduanya bisa meminta 2 lagi, jadi keadaannya **tidak aman**.

Tetapi ternyata P1 hanya butuh 1 lagi. Ia mendapatkannya, selesai, dan mengembalikan 3. P2 lalu selesai juga. Tidak ada deadlock.

Bankir tidak bisa mengandalkan keberuntungan itu, karena ia hanya tahu maksimumnya.`
    },
    {
      petunjuk: 'Hitung dulu berapa yang tersedia.',
      bahasa: 'python',
      kode: `alokasi, maks = {"P0": 5, "P1": 2, "P2": 3}, {"P0": 10, "P1": 4, "P2": 9}
sedia = 12 - sum(alokasi.values())
print("tersedia", sedia, "kebutuhan", {p: maks[p] - alokasi[p] for p in maks})
sisa = dict(alokasi)
while True:
    bisa = [p for p in sisa if maks[p] - alokasi[p] <= sedia]
    if not bisa: break
    sedia += sisa.pop(bisa[0])
    print(bisa[0], "selesai, tersedia", sedia)
print("aman" if not sisa else f"tidak aman, macet: {list(sisa)}")`,
      keluaran: `tersedia 2 kebutuhan {'P0': 5, 'P1': 2, 'P2': 6}
P1 selesai, tersedia 4
tidak aman, macet: ['P0', 'P2']`,
      catatan: `Setelah P1 selesai, hanya ada 4. P0 butuh 5 dan P2 butuh 6. **Tidak aman.**

Kalau P2 hanya memegang 2, tersedianya 3 dan keadaannya aman. Satu alat saja mengubah jawabannya.`
    }
  ]
});
