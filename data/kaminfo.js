/* ============================================================
   kaminfo.js — materi Keamanan Informasi

   Saat berkas ini ditulis belum ada folder berkas kuliah, jadi
   seluruh materi di bawah disusun dari referensi luar. Sejak
   itu RPS, modul P1-P7, dan slide P9-P10 sudah ada di folder
   "Semester Lima/Keamanan Informasi". Dua topik terakhir (IDS/IPS
   & rule Suricata, blockchain untuk integritas data) ditulis
   21 Des 2026 dari RPS, tugas sendiri, dokumentasi Suricata, dan
   NISTIR 8202; Suricata tidak terpasang di sini, jadi perilakunya
   DIMODELKAN dengan Python. Dua topik berikutnya (threat
   modeling STRIDE, penilaian kerentanan CVSS v4.0/EPSS/KEV)
   ditulis di hari yang sama dari modul P3-P4, spesifikasi CVSS
   v4.0 FIRST, halaman KEV CISA, dan pengumuman NVD NIST 15 April
   2026 (dibaca langsung). Dua topik terakhir (footprinting,
   scanning & metodologi pentest; OWASP Top 10:2025) ditulis dari
   slide P9-P10, tugas sendiri, NIST SP 800-115, PTES, dokumentasi
   Nmap, dan situs OWASP Top 10:2025 (dibaca langsung). Nmap tidak
   dijalankan: perilakunya DIMODELKAN, tanpa paket terkirim.

   Referensi luar yang dipakai:

   - kerangka umum CIA triad, defense in depth, least privilege
   - proses manajemen risiko keamanan informasi gaya ISO 27001
     (identifikasi aset -> nilai aset -> ancaman & kelemahan ->
     nilai risiko -> analisis dampak bisnis -> level risiko)
   - enam fungsi NIST CSF 2.0, Februari 2024 (Govern, Identify,
     Protect, Detect, Respond, Recover)
   - kriptografi terapan: simetris/asimetris, hash, HMAC,
     tanda tangan digital
   - praktik autentikasi: entropi kata sandi, penyimpanan
     berbiaya tinggi, MFA, RBAC

   Yang dipilih untuk ditulis: bagian yang bisa DIHITUNG atau
   DIJALANKAN, supaya bisa diperiksa sendiri kebenarannya.
   Setiap keluaran program di bawah berasal dari eksekusi nyata.

   Kalau nanti silabus kuliahnya didapat, bandingkan urutan dan
   penekanannya -- bagian yang tidak diajarkan bisa dilewati.

   Tidak diulang di sini karena sudah dibahas di tempat lain:
   SQL injection, XSS, CSRF, dan pemakaian password_hash ada di
   "Keamanan Aplikasi Web" (Pemrograman Web II); hash sebagai
   penjaga keutuhan bukti dan steganografi di Komputer Forensik;
   pengendalian internal, akses logik & fisik, RTO/RPO, dan
   pencadangan di Audit Sistem Informasi; TLS pada lapis
   jaringan di Jaringan Komputer.

   Ditambahkan 27 Des 2026 untuk menutup celah silabus, dari buku ajar
   dan standar yang umum dipakai; kodenya dijalankan sungguhan:
     - kaminfo-pertahanan-jaringan
   ============================================================ */

TOPICS.push({
  id: 'kaminfo-dasar',
  judul: 'Dasar Keamanan Informasi: CIA, Risiko & Lapisan',
  kategori: 'kaminfo',
  tag: ['CIA triad', 'aset ancaman kelemahan', 'risiko', 'defense in depth', 'least privilege', 'phishing'],
  ringkas: 'Lima lapis yang masing-masing biasa-biasa saja 31 kali lebih baik daripada satu lapis yang nyaris sempurna.',

  fungsi: `**Memutuskan apa yang dilindungi, dari apa, dan sampai seberapa — sebelum membeli atau memasang apa pun.**

Terpakai di:

- **Merancang sistem apa pun** yang menyimpan data orang lain — keputusan keamanan yang paling menentukan diambil di tahap rancangan, bukan setelah jadi
- **Menjawab pertanyaan "apakah ini aman"** dengan sesuatu selain ya atau tidak
- **Tugas akhir** yang membangun sistem informasi — bab keamanan hampir selalu diminta dan hampir selalu diisi daftar fitur, bukan analisis
- **Kerja nyata** — hampir seluruh pekerjaan keamanan berdiri di atas kerangka ini
- **Memilih mana yang dikerjakan lebih dulu** saat waktunya cuma cukup untuk beberapa hal

Yang paling sering keliru: **menyamakan daftar kerentanan dengan daftar risiko.** Hasil pemindai baru satu dari tiga bahan risiko; tanpa nilai aset dan ancaman nyata, seribu temuan pemindai tidak memberi tahu apa yang harus dikerjakan lebih dulu.

Dan gagasan yang paling mengubah cara berpikir: **least privilege tidak mengurangi peluang kejadian sama sekali.** Ia memperkecil akibatnya. Dan karena kejadian pasti datang cepat atau lambat, justru itu yang paling menentukan.`,
  feynman: {
    inti: `Bayangkan kamu menitipkan **surat penting** lewat kurir.

Ada tiga hal yang kamu harapkan. Hanya penerima yang membacanya (**kerahasiaan**). Isinya tidak diubah di jalan (**keutuhan**). Surat itu sampai saat dibutuhkan, bukan seminggu kemudian (**ketersediaan**). Hampir semua masalah keamanan adalah pelanggaran salah satu dari tiga harapan itu.

**Risiko** itu seperti memutuskan membawa payung: seberapa mungkin hujan, dikali seberapa basah kamu kalau kehujanan. Tidak semua kemungkinan buruk layak dicegah dengan biaya yang sama.

**Pertahanan berlapis** itu seperti rumah dengan pagar, pintu terkunci, anjing, dan tetangga yang peduli. Masing-masing bisa gagal, tetapi pencuri harus mengalahkan semuanya sekaligus. Syaratnya, lapisan-lapisan itu tidak gagal karena sebab yang sama: kalau kunci pagar dan kunci pintu sama, satu kunci hilang membuka keduanya.`,
    istilah: [
      { awam: 'hanya penerima yang membaca', teknis: 'confidentiality (kerahasiaan)' },
      { awam: 'isi tidak diubah di jalan', teknis: 'integrity (keutuhan)' },
      { awam: 'sampai saat dibutuhkan', teknis: 'availability (ketersediaan)' },
      { awam: 'barang berharga di rumah', teknis: 'aset' },
      { awam: 'pencuri', teknis: 'ancaman (threat)' },
      { awam: 'jendela yang tidak bisa dikunci', teknis: 'kerentanan (vulnerability)' },
      { awam: 'seberapa mungkin hujan dikali seberapa basah', teknis: 'risiko = peluang × dampak' },
      { awam: 'pagar, pintu, anjing, tetangga', teknis: 'defense in depth' },
      { awam: 'kunci pagar dan pintu yang sama', teknis: 'titik gagal bersama' }
    ],
    uji: [
      'Sebuah situs tidak bisa dibuka selama tiga jam. Sifat mana yang dilanggar, dan kenapa itu tetap masalah keamanan?',
      'Kenapa lima lapis yang biasa-biasa saja bisa lebih kuat daripada satu lapis yang hampir sempurna?',
      'Kapan pertahanan berlapis bisa gagal serentak?'
    ]
  },

  praktik: {
    tujuan: 'Kamu punya daftar aset dengan nilainya, daftar risiko yang terurut dari peluang dikali dampak, peta lapisan pertahanan beserta titik gagal bersamanya, dan model hak akses yang membatasi seberapa jauh satu akun jebol bisa menjangkau.',
    alat: ['Satu sistem nyata yang kamu bangun atau kelola', 'Spreadsheet untuk daftar aset dan risiko', 'Daftar pengguna dan hak aksesnya'],
    langkah: [
      { judul: 'Daftar asetnya dulu, sampai habis',
        isi: `Tulis semua yang punya nilai: basis data, berkas, kunci API, akun, cadangan, perangkat, bahkan nomor telepon pemulihan.

Tahap ini yang paling sering dikerjakan setengah jalan, dan akibatnya berat: **aset yang tidak terdaftar tidak akan pernah dinilai, tidak akan pernah masuk daftar risiko, dan tidak akan pernah dilindungi.**

Kebocoran besar sering terjadi lewat sistem yang tidak ada di daftar aset siapa pun.` },
      { judul: 'Beri nilai tiap aset, dan tanyakan untuk sifat yang mana',
        isi: `Untuk tiap aset, nilai seberapa buruk akibatnya bila **kerahasiaannya** bocor, **keutuhannya** rusak, atau **ketersediaannya** hilang.

Ketiganya jarang sama. Halaman profil publik tidak punya kerahasiaan sama sekali, tetapi keutuhannya penting. Cadangan justru sebaliknya.` },
      { judul: 'Pasangkan ancaman dengan kelemahan',
        isi: `Untuk tiap aset bernilai tinggi, tulis apa yang mengancamnya dan **lewat celah mana**.

Kalau kamu tidak bisa menyebut celahnya, itu belum risiko — itu kekhawatiran. Dan kalau celahnya ada tetapi tidak ada yang berkepentingan memanfaatkannya, itu juga belum risiko.` },
      { judul: 'Urutkan dengan peluang dikali dampak',
        isi: `Pakai skala tiga tingkat untuk masing-masing, lalu kalikan. Kelompokkan hasilnya ke tinggi, sedang, rendah.

Ini menghasilkan **urutan perhatian**, bukan cara penanganan. Cara penanganannya datang dari kelemahannya — dua risiko bertingkat sama bisa butuh penanganan yang sama sekali berbeda.` },
      { judul: 'Gambar lapisan pertahanannya, lalu cari titik gagal bersamanya',
        isi: `Tulis lapisan yang harus dilewati untuk mencapai asetmu yang paling bernilai.

Lalu ajukan satu pertanyaan yang menentukan: **apa yang kalau ditembus membuka seluruhnya sekaligus?**

Kalau kelima lapismu memakai satu direktori pengguna dan satu akun administrator, kamu punya satu pintu dengan lima gambar pintu.` },
      { judul: 'Ukur jangkauan satu akun jebol',
        isi: `Ambil satu akun biasa di sistemmu, lalu hitung: **berapa baris data yang bisa ia baca?**

Bandingkan dengan seluruh populasi datanya. Angka itu jangkauan kerusakan bila akun tersebut jebol, dan ia tidak bergantung pada seberapa aman kata sandinya.` },
      { judul: 'Persempit hak sampai jangkauannya masuk akal',
        isi: `Turunkan bertahap: dari semua data, ke data satu departemen, ke data satu wilayah, ke akses per kasus yang kedaluwarsa sendiri.

Tiap langkah tidak menurunkan peluang jebol sedikit pun. Yang turun cuma **luas akibatnya** — dan itu satu-satunya hal yang masih bisa dikendalikan setelah kejadian dimulai.` },
      { judul: 'Pastikan ada kendali yang bekerja tanpa manusia mengambil keputusan benar',
        isi: `Hitung: kalau satu orang di organisasimu mengklik tautan phishing hari ini, apa yang menahan sesudahnya?

Kalau jawabannya "tidak ada, karena kami sudah dilatih", pelatihanmu sedang jadi kendali terakhir. Yang menahan setelah orang klik: **MFA, hak minimal, dan pemantauan** — ketiganya bekerja tanpa perlu manusia memutuskan dengan benar saat sedang lelah.` }
    ],
    cek: [
      'Daftar asetmu memuat kunci API, cadangan, dan akun — bukan cuma basis data',
      'Setiap risiko di daftarmu bisa kamu sebutkan asetnya, ancamannya, dan kelemahannya',
      'Kamu tahu apa yang kalau ditembus membuka seluruh lapisan sekaligus',
      'Kamu bisa menyebutkan berapa baris data yang terjangkau bila satu akun biasa jebol'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa berlapis, dan kapan berlapis cuma gambar',

  konsep: `Keamanan informasi sering diperkenalkan sebagai daftar ancaman dan daftar alat. Susunan itu membuatnya terasa seperti hafalan, dan membuat pertanyaan yang paling penting tidak pernah muncul: **melindungi apa, dari apa, sampai seberapa?**

**CIA: tiga sifat yang dijaga**

| Sifat | Artinya | Dijaga oleh |
|---|---|---|
| **Confidentiality** | hanya yang berhak bisa melihat | enkripsi, hak akses, klasifikasi data |
| **Integrity** | data tidak berubah tanpa izin | hash, tanda tangan, audit log, transaksi |
| **Availability** | bisa dipakai saat dibutuhkan | cadangan, redundansi, kapasitas |

Bagian yang jarang disampaikan: **ketiganya sering bertabrakan**, dan di situlah pekerjaannya.

Menaikkan kerahasiaan — enkripsi penuh, kata sandi berlapis, akses yang harus diminta — **menurunkan ketersediaan**. Kunci hilang berarti data hilang. Petugas yang tidak bisa masuk saat darurat berarti layanan berhenti.

Jadi keamanan bukan "seaman mungkin". Ia **memilih titik seimbang** untuk data ini, sistem ini, organisasi ini. Sistem rekam medis dan situs profil perusahaan memilih titik yang sangat berbeda, dan keduanya benar.

**Empat kata yang sering dipakai bertukaran**

| Istilah | Artinya | Contoh |
|---|---|---|
| **Aset** | yang punya nilai dan ingin dilindungi | basis data pelanggan |
| **Ancaman** | kejadian yang bisa merugikan aset | pencurian data oleh pihak luar |
| **Kelemahan** | celah yang membuat ancaman bisa terjadi | endpoint tanpa autentikasi |
| **Risiko** | peluang dikali kerugian, bila ancaman itu berhasil memanfaatkan kelemahan itu | — |

Yang menentukan: **risiko butuh ketiganya sekaligus.**

- Ancaman tanpa kelemahan — tidak ada risiko
- Kelemahan tanpa ancaman — tidak ada risiko
- Keduanya ada tetapi asetnya tidak bernilai — risiko kecil

Dari sini muncul satu kesalahan yang sangat umum: **daftar kerentanan hasil pemindai bukan daftar risiko.** Ia baru satu dari tiga bahannya. Laporan pemindai dengan 800 temuan tidak memberi tahu apa pun tentang urutan pengerjaan, karena ia tidak tahu nilai asetnya dan tidak tahu siapa yang berkepentingan menyerangnya.

**Menilai risiko**

Cara paling sederhana yang tetap berguna: skala tiga tingkat untuk peluang dan tiga tingkat untuk dampak, lalu dikalikan.

Hasilnya **urutan perhatian**, dan itu saja. Perhatikan bahwa dua risiko bisa bertingkat sama dan butuh penanganan yang sama sekali berbeda — "orang dalam menyalin data keluar" dan "gempa merusak pusat data" bisa duduk di baris yang sama, tetapi yang satu ditangani dengan kendali akses dan yang lain dengan lokasi cadangan.

Tingkat risiko menentukan **urutan**; cara menanganinya datang dari **kelemahannya**.

**Pertahanan berlapis: kenapa hitungannya kuat**

Andaikan satu lapis bisa dilewati dengan peluang 20 persen. Kalau lapisannya **bebas satu dari yang lain**, peluang seluruhnya lolos adalah perkalian:

| Jumlah lapis | Peluang semua lolos |
|---|---|
| 1 | 1 dari 5 |
| 2 | 1 dari 25 |
| 3 | 1 dari 125 |
| 4 | 1 dari 625 |
| 5 | 1 dari 3.125 |

Bandingkan dua pilihan:

- satu lapis yang **99 persen** efektif → lolos 1 dari 100
- lima lapis yang masing-masing cuma **80 persen** efektif → lolos 1 dari 3.125

Lima lapis yang biasa-biasa saja **31 kali lebih baik** daripada satu lapis yang nyaris sempurna.

Ini alasan sesungguhnya di balik defense in depth, dan ia bukan alasan yang samar. Ia perkalian.

**Kapan berlapis cuma gambar**

Seluruh hitungan di atas berdiri di atas satu syarat: **lapisannya bebas satu dari yang lain.** Dan sering tidak.

Bayangkan lima lapis: firewall, VPN, kata sandi aplikasi, basis data, dan panel administrasi. Kelimanya memakai satu direktori pengguna yang sama, dan akun administratornya satu.

Menembus akun itu membuka kelimanya sekaligus. Lapis efektifnya **satu**, dan peluang lolosnya kembali 1 dari 5.

Yang di gambar berlapis; yang di kenyataan satu pintu dengan lima gambar pintu.

Karena itu pertanyaan yang benar bukan *"ada berapa lapis"*, melainkan: **apa yang kalau ditembus membuka seluruhnya?**

**Hak seminimal mungkin**

| Model hak akses | Terjangkau dari 240.000 baris |
|---|---|
| Semua pegawai admin | 240.000 |
| Semua pegawai boleh baca | 240.000 |
| Peran per departemen | 43.200 |
| Peran departemen + wilayah | 9.600 |
| Per kasus, kedaluwarsa | 1.200 |

Perhatikan yang **tidak** berubah di kelima baris: peluang satu akun jebol. Kata sandinya sama kuat, phishing-nya sama meyakinkan, kelalaiannya sama mungkin.

Yang berubah cuma **seberapa jauh akibatnya menyebar**.

Ini yang membuat least privilege berbeda jenis dari kendali lain. Ia tidak mengurangi peluang kejadian sedikit pun. Ia memperkecil akibatnya — dan karena kejadian pasti datang cepat atau lambat, justru itu yang paling menentukan hasil akhirnya.

**Lapisan yang tidak bisa ditambal**

Dari 200 pegawai yang menerima satu surel phishing:

| Keadaan | Laju klik | Yang klik | Peluang minimal satu klik |
|---|---|---|---|
| Tanpa pelatihan | 28% | 56 | 100% |
| Pelatihan setahun sekali | 15% | 30 | 100% |
| Pelatihan + uji rutin | 5% | 10 | 99,9965% |

Kolom terakhir yang menentukan, dan isinya nyaris 100 persen di ketiganya. Dengan 200 penerima, peluang **tidak ada satu pun** yang klik praktis nol — bahkan pada laju 5 persen.

Jadi pelatihan **tidak menurunkan peluang serangan berhasil**. Ia menurunkan jumlah pintu yang terbuka, dari 56 menjadi 10.

Kesimpulannya bukan bahwa pelatihan tidak berguna. Kesimpulannya: **pelatihan tidak boleh menjadi kendali terakhir.** Yang menahan setelah orang klik adalah MFA, hak minimal, dan pemantauan — dan ketiganya bekerja tanpa perlu manusia mengambil keputusan yang benar pada saat sedang lelah, terburu-buru, atau sedang dijebak dengan baik.

**Rekayasa sosial**

Menyerang orang sering lebih murah daripada menyerang sistemnya. Bentuk yang umum:

- **Phishing**: pesan palsu yang disebar ke banyak orang
- **Spear phishing**: pesan yang disusun khusus untuk satu orang
- **Pretexting**: cerita karangan, misalnya mengaku petugas TI yang butuh kode verifikasi
- **Baiting**: umpan, misalnya diska lepas yang sengaja ditinggal
- **Tailgating**: ikut masuk di belakang orang yang membuka pintu

Hampir semuanya memakai **desakan**, **wewenang**, atau **iming-iming**. Pegangannya satu: kalau diminta bertindak cepat atau rahasia, berhenti dulu, lalu hubungi pihak itu lewat jalur yang kamu cari sendiri.

Pelatihan menolong, tetapi rancang juga sistemnya supaya satu klik yang salah tidak menjadi bencana. MFA yang tahan phishing dan hak akses minimal bekerja di sini.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# LAPISAN BEBAS: peluangnya DIKALIKAN\n#   satu lapis dilewati dengan peluang 20%\n#\n#   1 lapis  ->  1 dari 5\n#   2 lapis  ->  1 dari 25\n#   3 lapis  ->  1 dari 125\n#   5 lapis  ->  1 dari 3.125\n#\n# Bandingkan:\n#   satu lapis 99% efektif  ->  1 dari 100\n#   lima lapis 80% efektif  ->  1 dari 3.125     31x lebih baik\n#\n# LAPISAN TIDAK BEBAS: kembali jadi satu\n#   5 lapis, satu akun administrator  ->  1 dari 5',
      penjelasan: `Dua hitungan yang bentuknya sama dan kesimpulannya berlawanan, dan bedanya cuma satu kata: **bebas**.

Mulai dari yang pertama. Kalau menembus lapis kedua sama sekali tidak dipermudah oleh sudah tertembusnya lapis pertama, maka peluang keduanya tertembus adalah perkaliannya: 0,2 x 0,2 = 0,04.

Perkalian bilangan di bawah satu **turun sangat cepat**. Lima kali pengulangan sudah membawa 20 persen menjadi 0,032 persen.

Dan di sini muncul hasil yang berlawanan dengan naluri. Naluri menyuruh mencari **satu kendali yang sangat baik** — firewall terbaik, autentikasi terkuat. Hitungannya mengatakan lain: lima kendali yang masing-masing cuma cukup baik mengalahkan satu kendali yang nyaris sempurna, **31 kali lipat**.

Kenapa naluri gagal? Karena kita menilai kendali satu per satu, dan satu lapis yang 80 persen efektif terasa seperti kelalaian. Dua puluh persen bolong. Tidak ada yang bangga memasangnya.

Tetapi lima kebolongan 20 persen yang **berurutan** bukan 100 persen bolong. Ia 0,032 persen.

Ini juga menjelaskan sesuatu yang sering membingungkan: kenapa organisasi yang serius memasang kendali yang jelas-jelas bisa dilewati. Kendali yang bisa dilewati **tetap menyumbang** ke perkalian, selama ia menuntut usaha tambahan yang jenisnya berbeda.

**Sekarang hitungan kedua, dan ia yang lebih penting.**

Perkalian itu hanya sah kalau lapisannya bebas. Dan syarat itu jauh lebih sering gagal daripada yang disadari orang.

Lima lapis pada contoh — firewall, VPN, kata sandi aplikasi, basis data, panel administrasi — semuanya memakai satu direktori pengguna, dengan satu akun administrator.

Sekarang tanyakan: kalau penyerang mendapatkan akun itu, berapa lapis yang tersisa?

Nol. Kelimanya mengakui akun yang sama.

Jadi peluang lolos bukan 1 dari 3.125. Ia **1 dari 5** — sama seperti tidak berlapis sama sekali, karena secara efektif memang tidak berlapis.

Yang membuat ini berbahaya: **diagramnya tetap terlihat berlapis.** Lima kotak, lima panah, terlihat sangat teratur di slide presentasi. Ketergantungan bersamanya tidak muncul di gambar mana pun, karena ia bukan hubungan antar lapis — ia hubungan antar lapis dengan sesuatu di luar gambar.

Dari sini muncul cara memeriksa yang jauh lebih berguna daripada menghitung lapis: **cari hal-hal yang muncul di lebih dari satu lapis.**

Yang paling umum ditemukan:

- **satu direktori pengguna** untuk semua sistem
- **satu akun administrator** yang dipakai bersama
- **satu jaringan datar** di belakang firewall, sehingga masuk ke satu mesin berarti bisa mencapai semua mesin
- **satu pengelola kata sandi** tanpa MFA
- **satu penyedia awan**, termasuk untuk cadangannya

Yang terakhir sering luput dan akibatnya paling total. Cadangan yang disimpan di akun awan yang sama dengan sistemnya tidak melindungi terhadap akun awan itu jebol — dan akun awan jebol adalah salah satu kejadian yang paling merusak, karena penyerang bisa menghapus sistem **dan** cadangannya dalam satu perintah.

Perbaikannya tidak selalu menambah lapis. Sering justru **memisahkan** yang sudah ada: cadangan di penyedia lain dengan kredensial berbeda, jaringan dibagi, akun administrator dipisah per sistem, dan MFA yang tidak bersandar pada satu perangkat yang sama.

Satu pemisahan yang benar lebih berharga daripada tiga lapis tambahan yang berbagi pintu.`
    },
    {
      bahasa: 'python',
      kode: '# LEAST PRIVILEGE: yang berubah bukan peluang, tapi AKIBAT\n#\n#   240.000 baris data\n#\n#   model hak akses               terjangkau\n#   Semua pegawai admin              240.000\n#   Peran per departemen              43.200\n#   Peran departemen + wilayah         9.600\n#   Per kasus, kedaluwarsa             1.200\n#\n# Peluang satu akun jebol SAMA di keempatnya.\n#\n# PHISHING, 200 pegawai:\n#   laju klik 28%  ->  56 klik,  peluang min. 1 klik 100%\n#   laju klik  5%  ->  10 klik,  peluang min. 1 klik 99,9965%',
      penjelasan: `Dua tabel yang bersama-sama menjelaskan kenapa keamanan yang bersandar pada pencegahan selalu kalah pada akhirnya.

**Mulai dari tabel kedua, karena ia yang menetapkan andaiannya.**

Dua ratus pegawai menerima satu surel phishing. Dengan laju klik 28 persen, 56 orang klik. Dengan pelatihan dan uji rutin, lajunya turun ke 5 persen, dan yang klik jadi 10 orang.

Penurunan lima kali lipat. Terdengar seperti keberhasilan besar.

Sekarang lihat kolom yang benar-benar penting: **peluang minimal satu orang klik.**

Hitungannya \`1 - (1 - p)^200\`. Dengan p = 0,05 dan 200 penerima, hasilnya **99,9965 persen**.

Bukan 5 persen. Nyaris pasti.

Dan itu masuk akal begitu dilihat dari sisi lain: supaya tidak ada satu pun yang klik, **kedua ratus orang** harus benar semua. Peluang satu orang benar 95 persen; peluang dua ratus orang benar berturut-turut adalah 0,95 pangkat 200, yang praktis nol.

Ini bentuk perkalian yang sama seperti pada defense in depth, tetapi bekerja **melawan** kita. Di sana perkalian bilangan kecil melindungi; di sini perkalian bilangan besar-tetapi-kurang-dari-satu menghancurkan.

Jadi kesimpulan yang harus diterima: **pada organisasi seukuran apa pun, seseorang akan klik.** Bukan mungkin. Akan.

Pelatihan tetap berharga — 10 pintu terbuka jauh lebih baik daripada 56, karena setiap pintu berarti satu perangkat yang harus dibersihkan dan satu akun yang harus diperiksa. Tetapi pelatihan **tidak mengubah apakah** kejadian itu terjadi.

**Sekarang tabel pertama, dan di situlah jawabannya.**

Kalau kejadian itu pasti, maka pertanyaan yang menentukan bukan lagi *"bagaimana mencegah akun jebol"*, melainkan: **"apa yang terjadi setelah satu akun jebol?"**

Perhatikan bahwa keempat baris punya peluang jebol yang **sama persis**. Kata sandinya sama kuat. MFA-nya sama ada atau sama tidak ada. Orangnya sama mungkin tertipu.

Yang berbeda cuma jangkauannya: 240.000 baris, atau 1.200 baris.

Selisih **dua ratus kali**, tanpa menyentuh peluang kejadiannya sedikit pun.

Dan inilah sebabnya least privilege berbeda jenis dari hampir semua kendali lain. Firewall, antivirus, pelatihan, penambalan — semuanya berusaha menurunkan **peluang**. Least privilege menerima bahwa peluangnya tidak akan pernah nol, lalu bekerja pada **akibat**.

Karena peluangnya tidak akan nol, kerja pada akibat itu yang menentukan hasil akhir.

**Kenapa ia jarang dilakukan dengan benar.**

Bukan karena sulit secara teknis. Karena bentuk permintaannya asimetris.

Memberi hak selalu ada yang meminta, dengan alasan mendesak dan biasanya benar: pekerjaan tertahan, pelanggan menunggu, laporan dibutuhkan besok. Menolaknya butuh alasan yang harus dijelaskan.

Mencabut hak **tidak ada yang meminta**. Tidak ada yang datang mengeluh bahwa aksesnya terlalu luas.

Jadi hak menumpuk. Bukan karena kelalaian satu orang, melainkan karena tidak ada satu pun kekuatan yang mendorong ke arah sebaliknya.

Yang mengubahnya cuma dua hal, dan keduanya harus dipasang sengaja:

**Pertama, akses yang kedaluwarsa sendiri.** Hak yang mati setelah tiga puluh hari tidak butuh siapa pun mengingat mencabutnya. Ini pemindahan kendali dari prosedur ke alat, dan bentuknya paling murah dari seluruh perbaikan di topik ini.

**Kedua, peninjauan berkala yang dijadwalkan** dan jalan meski tidak ada yang memintanya — karena memang tidak akan ada yang meminta.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Dasar keamanan informasi: CIA, risiko, lapisan
# ============================================

# --------------------------------------------
# 1. Tiga sifat yang dijaga
# --------------------------------------------
print("--- CIA: tiga sifat yang dijaga ---")
CIA = [
    ("Confidentiality", "hanya yang berhak bisa MELIHAT",
     "enkripsi, hak akses, klasifikasi data"),
    ("Integrity", "data tidak berubah tanpa izin",
     "hash, tanda tangan, audit log, transaksi"),
    ("Availability", "bisa dipakai saat DIBUTUHKAN",
     "cadangan, redundansi, kapasitas, DDoS"),
]
for nama, arti, cara in CIA:
    print("  " + nama.ljust(17) + arti)
    print("      dijaga oleh: " + cara)
print("")
print("  Ketiganya sering BERTABRAKAN, dan itu inti pekerjaannya.")
print("  Menaikkan kerahasiaan (enkripsi + kata sandi berlapis)")
print("  menurunkan ketersediaan (kunci hilang = data hilang).")
print("")
print("  Jadi keamanan bukan 'seaman mungkin', melainkan MEMILIH")
print("  di mana titik seimbangnya untuk data ini, sistem ini.")

# --------------------------------------------
# 2. Empat kata yang sering dipakai bertukaran
# --------------------------------------------
print("")
print("--- aset, ancaman, kelemahan, risiko ---")
ISTILAH = [
    ("Aset", "yang punya nilai dan ingin dilindungi",
     "basis data pelanggan"),
    ("Ancaman", "kejadian yang bisa merugikan aset",
     "pencurian data oleh pihak luar"),
    ("Kelemahan", "celah yang membuat ancaman bisa terjadi",
     "endpoint tanpa autentikasi"),
    ("Risiko", "peluang x kerugian, bila ancaman itu",
     "berhasil memanfaatkan kelemahan itu"),
]
for nama, arti, contoh in ISTILAH:
    print("  " + nama.ljust(11) + arti)
    print("      " + contoh)
print("")
print("  Yang penting: RISIKO butuh ketiganya sekaligus.")
print("")
print("  Ancaman tanpa kelemahan = tidak ada risiko.")
print("  Kelemahan tanpa ancaman = tidak ada risiko.")
print("  Keduanya ada tapi asetnya tak bernilai = risiko kecil.")
print("")
print("  Itu sebabnya daftar kerentanan hasil pemindai BUKAN")
print("  daftar risiko. Ia baru satu dari tiga bahannya.")

# --------------------------------------------
# 3. Menilai risiko: peluang x dampak
# --------------------------------------------
print("")
print("--- menilai risiko dengan matriks 3 x 3 ---")
# (nama, peluang 1-3, dampak 1-3)
RISIKO = [
    ("Kata sandi lemah dipakai ulang",      3, 3),
    ("Cadangan gagal saat dibutuhkan",      2, 3),
    ("Serangan phishing ke pegawai",        3, 2),
    ("Peladen web kena celah lama",         2, 2),
    ("Laptop hilang, cakram tak terenkripsi", 2, 3),
    ("Gangguan listrik kantor",             3, 1),
    ("Orang dalam menyalin data keluar",    1, 3),
    ("Gempa merusak pusat data",            1, 3),
]
def tingkat(p, d):
    skor = p * d
    if skor >= 6:
        return "TINGGI"
    if skor >= 3:
        return "sedang"
    return "rendah"

KATA = {1: "kecil", 2: "sedang", 3: "besar"}
print("  " + "risiko".ljust(38) + "peluang".rjust(8)
      + "dampak".rjust(8) + "  tingkat")
urut = sorted(RISIKO, key=lambda r: -(r[1] * r[2]))
for nama, p, d in urut:
    print("  " + nama.ljust(38) + KATA[p].rjust(8)
          + KATA[d].rjust(8) + "  " + tingkat(p, d))
n_tinggi = sum(1 for _, p, d in RISIKO if tingkat(p, d) == "TINGGI")
print("")
print("  " + str(n_tinggi) + " dari " + str(len(RISIKO))
      + " risiko bertingkat TINGGI.")
print("")
print("  Perhatikan dua baris terakhir: dampaknya sama besar,")
print("  peluangnya sama kecil, jadi tingkatnya sama. Tetapi")
print("  penanganannya sama sekali berbeda -- yang satu ditangani")
print("  dengan kendali akses, yang lain dengan lokasi cadangan.")
print("")
print("  Tingkat risiko menentukan URUTAN perhatian, bukan cara")
print("  menanganinya. Cara menanganinya datang dari kelemahannya.")

# --------------------------------------------
# 4. Pertahanan berlapis: kenapa berlapis
# --------------------------------------------
print("")
print("--- defense in depth: hitungannya ---")
LOLOS = 0.20      # peluang satu lapis DILEWATI
print("  Andaikan tiap lapis bisa dilewati dengan peluang "
      + ("%.0f%%" % (LOLOS * 100)) + ".")
print("")
SEBUT = 1 / LOLOS          # 1 dari 5
print("  " + "jumlah lapis".rjust(13)
      + "peluang SEMUA lapis lolos".rjust(28))
for n in range(1, 7):
    penyebut = int(round(SEBUT ** n))
    tampil = "1 dari " + f"{penyebut:,}".replace(",", ".")
    print("  " + str(n).rjust(13) + tampil.rjust(28))
print("")
satu_lapis_99 = 0.01
lima_lapis = LOLOS ** 5
print("  Bandingkan dua pilihan:")
def sebut(p):
    return f"{int(round(1 / p)):,}".replace(",", ".")

print("    satu lapis yang 99% efektif  -> lolos 1 dari "
      + sebut(satu_lapis_99))
print("    lima lapis yang 80% efektif  -> lolos 1 dari "
      + sebut(lima_lapis))
print("")
print("  Lima lapis yang masing-masing biasa-biasa saja "
      + ("%.0f" % (satu_lapis_99 / lima_lapis)) + " kali")
print("  lebih baik daripada satu lapis yang nyaris sempurna.")
print("")
print("  TETAPI hitungan ini hanya berlaku kalau lapisannya")
print("  BEBAS satu dari yang lain. Dan sering tidak.")

# --------------------------------------------
# 5. Lapisan yang tidak bebas
# --------------------------------------------
print("")
print("--- ketika lapisan berbagi satu titik gagal ---")
print("  Lima lapis: firewall, VPN, kata sandi aplikasi,")
print("  basis data, dan panel administrasi.")
print("")
print("  Kelimanya memakai satu direktori pengguna yang sama,")
print("  dan akun administratornya satu.")
print("")
efektif = 1
print("  lapis pada gambar        : 5")
print("  lapis yang benar-benar   : " + str(efektif))
print("  peluang lolos            : 1 dari "
      + str(int(round(1 / LOLOS ** efektif))) + "   (bukan 3.125)")
print("")
print("  Menembus akun administrator itu membuka kelimanya")
print("  sekaligus. Yang di gambar berlapis; yang di kenyataan")
print("  satu pintu dengan lima gambar pintu.")
print("")
print("  Karena itu pertanyaan yang benar bukan 'ada berapa")
print("  lapis', melainkan 'apa yang harus ditembus supaya")
print("  seluruhnya terbuka'.")

# --------------------------------------------
# 6. Hak seminimal mungkin: mengukur akibat
# --------------------------------------------
print("")
print("--- least privilege: seberapa luas akibat satu akun jebol ---")
TOTAL_DATA = 240_000
MODEL = [
    ("Semua pegawai admin",           1.00,  "seluruhnya bocor"),
    ("Semua pegawai boleh baca",      1.00,  "seluruhnya bocor"),
    ("Peran per departemen",          0.18,  "satu departemen"),
    ("Peran departemen + wilayah",    0.04,  "terbatas, serius"),
    ("Per kasus, kedaluwarsa",        0.005, "kecil, terlacak"),
]
print("  populasi data: " + f"{TOTAL_DATA:,}".replace(",", ".") + " baris")
print("")
print("  " + "model hak akses".ljust(30) + "terjangkau".rjust(11)
      + "  akibat")
for nama, bagian, akibat in MODEL:
    kena = int(TOTAL_DATA * bagian)
    print("  " + nama.ljust(30)
          + f"{kena:>11,}".replace(",", ".") + "  " + akibat)
print("")
print("  Peluang satu akun jebol SAMA di kelima model -- yang")
print("  berbeda cuma seberapa jauh akibatnya menyebar.")
print("")
print("  Ini yang membuat least privilege beda dari kendali lain:")
print("  ia tidak mengurangi peluang kejadian sama sekali. Ia")
print("  memperkecil AKIBATNYA. Dan karena kejadian pasti terjadi")
print("  cepat atau lambat, itu justru yang paling menentukan.")

# --------------------------------------------
# 7. Sisi manusia
# --------------------------------------------
print("")
print("--- lapisan yang tidak bisa ditambal ---")
PEGAWAI = 200
UJI = [
    ("Tanpa pelatihan apa pun",       0.28),
    ("Pelatihan sekali setahun",      0.15),
    ("Pelatihan + uji phishing rutin", 0.05),
]
print("  " + str(PEGAWAI) + " pegawai menerima satu surel phishing")
print("")
print("  " + "keadaan".ljust(32) + "laju".rjust(7)
      + "yang klik".rjust(11) + "min. 1 klik".rjust(13))
for nama, laju in UJI:
    klik = int(PEGAWAI * laju)
    minimal_satu = 1 - (1 - laju) ** PEGAWAI
    print("  " + nama.ljust(32) + ("%.0f%%" % (laju * 100)).rjust(7)
          + str(klik).rjust(11)
          + ("%.4f%%" % (minimal_satu * 100)).rjust(13))
print("")
print("  Kolom terakhir yang menentukan, dan isinya nyaris 100%")
print("  di ketiga keadaan. Dengan 200 penerima, peluang TIDAK")
print("  ADA satu pun yang klik praktis nol -- bahkan pada laju")
print("  5 persen.")
print("")
print("  Jadi pelatihan tidak menurunkan peluang serangan")
print("  berhasil. Ia menurunkan JUMLAH pintu yang terbuka,")
print("  dari 56 menjadi 10.")
print("")
print("  Kesimpulannya bukan 'pelatihan tidak berguna', melainkan")
print("  pelatihan tidak boleh jadi kendali TERAKHIR. Yang")
print("  menahan setelah orang klik: MFA, hak minimal, dan")
print("  pemantauan -- ketiganya bekerja tanpa perlu manusia")
print("  mengambil keputusan yang benar.")` },
  output: `--- CIA: tiga sifat yang dijaga ---
  Confidentiality  hanya yang berhak bisa MELIHAT
      dijaga oleh: enkripsi, hak akses, klasifikasi data
  Integrity        data tidak berubah tanpa izin
      dijaga oleh: hash, tanda tangan, audit log, transaksi
  Availability     bisa dipakai saat DIBUTUHKAN
      dijaga oleh: cadangan, redundansi, kapasitas, DDoS

  Ketiganya sering BERTABRAKAN, dan itu inti pekerjaannya.
  Menaikkan kerahasiaan (enkripsi + kata sandi berlapis)
  menurunkan ketersediaan (kunci hilang = data hilang).

  Jadi keamanan bukan 'seaman mungkin', melainkan MEMILIH
  di mana titik seimbangnya untuk data ini, sistem ini.

--- aset, ancaman, kelemahan, risiko ---
  Aset       yang punya nilai dan ingin dilindungi
      basis data pelanggan
  Ancaman    kejadian yang bisa merugikan aset
      pencurian data oleh pihak luar
  Kelemahan  celah yang membuat ancaman bisa terjadi
      endpoint tanpa autentikasi
  Risiko     peluang x kerugian, bila ancaman itu
      berhasil memanfaatkan kelemahan itu

  Yang penting: RISIKO butuh ketiganya sekaligus.

  Ancaman tanpa kelemahan = tidak ada risiko.
  Kelemahan tanpa ancaman = tidak ada risiko.
  Keduanya ada tapi asetnya tak bernilai = risiko kecil.

  Itu sebabnya daftar kerentanan hasil pemindai BUKAN
  daftar risiko. Ia baru satu dari tiga bahannya.

--- menilai risiko dengan matriks 3 x 3 ---
  risiko                                 peluang  dampak  tingkat
  Kata sandi lemah dipakai ulang           besar   besar  TINGGI
  Cadangan gagal saat dibutuhkan          sedang   besar  TINGGI
  Serangan phishing ke pegawai             besar  sedang  TINGGI
  Laptop hilang, cakram tak terenkripsi   sedang   besar  TINGGI
  Peladen web kena celah lama             sedang  sedang  sedang
  Gangguan listrik kantor                  besar   kecil  sedang
  Orang dalam menyalin data keluar         kecil   besar  sedang
  Gempa merusak pusat data                 kecil   besar  sedang

  4 dari 8 risiko bertingkat TINGGI.

  Perhatikan dua baris terakhir: dampaknya sama besar,
  peluangnya sama kecil, jadi tingkatnya sama. Tetapi
  penanganannya sama sekali berbeda -- yang satu ditangani
  dengan kendali akses, yang lain dengan lokasi cadangan.

  Tingkat risiko menentukan URUTAN perhatian, bukan cara
  menanganinya. Cara menanganinya datang dari kelemahannya.

--- defense in depth: hitungannya ---
  Andaikan tiap lapis bisa dilewati dengan peluang 20%.

   jumlah lapis   peluang SEMUA lapis lolos
              1                    1 dari 5
              2                   1 dari 25
              3                  1 dari 125
              4                  1 dari 625
              5                1 dari 3.125
              6               1 dari 15.625

  Bandingkan dua pilihan:
    satu lapis yang 99% efektif  -> lolos 1 dari 100
    lima lapis yang 80% efektif  -> lolos 1 dari 3.125

  Lima lapis yang masing-masing biasa-biasa saja 31 kali
  lebih baik daripada satu lapis yang nyaris sempurna.

  TETAPI hitungan ini hanya berlaku kalau lapisannya
  BEBAS satu dari yang lain. Dan sering tidak.

--- ketika lapisan berbagi satu titik gagal ---
  Lima lapis: firewall, VPN, kata sandi aplikasi,
  basis data, dan panel administrasi.

  Kelimanya memakai satu direktori pengguna yang sama,
  dan akun administratornya satu.

  lapis pada gambar        : 5
  lapis yang benar-benar   : 1
  peluang lolos            : 1 dari 5   (bukan 3.125)

  Menembus akun administrator itu membuka kelimanya
  sekaligus. Yang di gambar berlapis; yang di kenyataan
  satu pintu dengan lima gambar pintu.

  Karena itu pertanyaan yang benar bukan 'ada berapa
  lapis', melainkan 'apa yang harus ditembus supaya
  seluruhnya terbuka'.

--- least privilege: seberapa luas akibat satu akun jebol ---
  populasi data: 240.000 baris

  model hak akses                terjangkau  akibat
  Semua pegawai admin               240.000  seluruhnya bocor
  Semua pegawai boleh baca          240.000  seluruhnya bocor
  Peran per departemen               43.200  satu departemen
  Peran departemen + wilayah          9.600  terbatas, serius
  Per kasus, kedaluwarsa              1.200  kecil, terlacak

  Peluang satu akun jebol SAMA di kelima model -- yang
  berbeda cuma seberapa jauh akibatnya menyebar.

  Ini yang membuat least privilege beda dari kendali lain:
  ia tidak mengurangi peluang kejadian sama sekali. Ia
  memperkecil AKIBATNYA. Dan karena kejadian pasti terjadi
  cepat atau lambat, itu justru yang paling menentukan.

--- lapisan yang tidak bisa ditambal ---
  200 pegawai menerima satu surel phishing

  keadaan                            laju  yang klik  min. 1 klik
  Tanpa pelatihan apa pun             28%         56    100.0000%
  Pelatihan sekali setahun            15%         30    100.0000%
  Pelatihan + uji phishing rutin       5%         10     99.9965%

  Kolom terakhir yang menentukan, dan isinya nyaris 100%
  di ketiga keadaan. Dengan 200 penerima, peluang TIDAK
  ADA satu pun yang klik praktis nol -- bahkan pada laju
  5 persen.

  Jadi pelatihan tidak menurunkan peluang serangan
  berhasil. Ia menurunkan JUMLAH pintu yang terbuka,
  dari 56 menjadi 10.

  Kesimpulannya bukan 'pelatihan tidak berguna', melainkan
  pelatihan tidak boleh jadi kendali TERAKHIR. Yang
  menahan setelah orang klik: MFA, hak minimal, dan
  pemantauan -- ketiganya bekerja tanpa perlu manusia
  mengambil keputusan yang benar.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Hitung skor risiko peluang x dampak', waktu: 'O(n)', memori: 'n = jumlah risiko didaftar' },
      { operasi: 'Urutkan daftar risiko', waktu: 'O(n log n)', memori: 'n biasanya puluhan' },
      { operasi: 'Peluang semua lapis lolos', waktu: 'O(k)', memori: 'k = jumlah lapis, satu perkalian tiap lapis' },
      { operasi: 'Peluang minimal satu dari N orang klik', waktu: 'O(1)', memori: 'satu pemangkatan' },
      { operasi: 'Hitung jangkauan tiap akun', waktu: 'O(A x P)', memori: 'A akun, P aturan izin' }
    ],
    intuisi: `Tidak ada hitungan berat di topik ini — semuanya perkalian dan pemangkatan. Yang menentukan bukan biaya komputasinya, melainkan **bentuk matematikanya**.

Dua bentuk yang sama muncul dua kali dengan arah berlawanan. \`p^k\` untuk lapisan yang bebas **melindungi**: bilangan kecil dipangkatkan menjadi sangat kecil. \`1 - (1-p)^N\` untuk N orang yang bisa keliru **menghancurkan**: peluang kecil dikalikan banyak kesempatan menjadi nyaris pasti.

Mengenali kedua bentuk itu lebih berguna daripada menghafal daftar ancaman, karena keduanya muncul di mana-mana: pada uji perangkat lunak, pada keandalan perangkat keras, pada peluang satu kesalahan lolos ke produksi.

Baris terakhir yang mahal dalam praktik, dan mahalnya bukan waktu komputasi: menghitung jangkauan tiap akun menuntut aturan izinnya bisa dibaca mesin. Di banyak sistem, ia tersebar di kode, di basis data, dan di kepala orang — dan itu sendiri sudah temuan.`
  },

  proyek: [
    {
      nama: 'Laporan metodologi pentest web server (lab VirtualBox sendiri)',
      isi: `Rantai serangan di lab itu adalah kebalikan dari pertahanan berlapis. Login ditembus dengan SQL injection, fitur unggah berkas tanpa validasi memberi eksekusi perintah sebagai \`www-data\`, berkas rahasia sistem yang izinnya terlalu longgar menyimpan kata sandi dalam teks biasa, dan aturan \`sudo\` dengan argumen bebas pada \`useradd\` memberi akses root.

Laporan itu menutupnya dengan pelajaran yang tepat: sistem jarang jebol karena satu celah besar, melainkan karena **rantai beberapa kelemahan kecil** yang masing-masing tampak sepele. Memutus satu mata rantai saja, misalnya query berparameter di form login, sudah menghentikan jalur itu dari awal.`
    },
    {
      nama: 'Analisis OS Talos Linux (tugas kelompok)',
      isi: `Talos memperkecil permukaan serangan dengan cara yang ekstrem: tidak ada shell dan tidak ada SSH. Pengelolaannya lewat API \`talosctl\` dengan mTLS, sistem berkas akarnya squashfs **read-only**, dan pembaruannya berupa image utuh yang dipasang secara atomik. Di jalur boot UEFI, kernel, initramfs, dan command line disatukan dalam satu Unified Kernel Image yang diukur ke PCR 11.

Laporan kelompok itu juga mencatat batasnya dengan jujur: perlindungan tanda tangan baru berlaku bila Secure Boot aktif, jalur BIOS tidak punya perlindungan integritas, dan SELinux bawaannya **permissive**, jadi baru mencatat pelanggaran tanpa mencegahnya. Lapisan yang ada di atas kertas belum tentu lapisan yang menyala.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memperlakukan daftar kerentanan hasil pemindai sebagai daftar risiko.',
      kenapa: 'Kerentanan hanya satu dari tiga bahan risiko, dan tanpa nilai aset serta ancaman nyata ia tidak memberi tahu apa pun tentang urutan pengerjaan. Laporan dengan ratusan temuan yang tidak diurut berdasarkan nilai aset justru membuat yang penting tenggelam.',
      benar: 'Pasangkan tiap kerentanan dengan aset yang terkena dan ancaman yang masuk akal, lalu urutkan dari peluang dikali dampak.'
    },
    {
      salah: 'Menghitung jumlah lapis pertahanan tanpa memeriksa ketergantungan bersamanya.',
      kenapa: 'Perkalian peluang hanya sah bila lapisannya bebas satu dari yang lain. Lima lapis yang semuanya mengakui satu akun administrator secara efektif adalah satu lapis, dan ketergantungan itu tidak muncul di diagram mana pun.',
      benar: 'Cari hal yang muncul di lebih dari satu lapis, seperti direktori pengguna tunggal atau akun awan yang sama untuk sistem dan cadangannya, lalu pisahkan.'
    },
    {
      salah: 'Menyimpan cadangan di akun atau penyedia yang sama dengan sistemnya.',
      kenapa: 'Akun yang jebol bisa dipakai menghapus sistem dan cadangannya dalam satu perintah, sehingga cadangan itu tidak melindungi terhadap kelas kejadian yang paling merusak. Lapisan cadangan menjadi bergantung penuh pada lapisan yang sedang dilindunginya.',
      benar: 'Simpan setidaknya satu salinan di penyedia atau akun berbeda dengan kredensial yang tidak sama, dan uji pemulihannya dari sana.'
    },
    {
      salah: 'Mengandalkan pelatihan kesadaran sebagai kendali terakhir terhadap phishing.',
      kenapa: 'Peluang minimal satu orang mengklik dari dua ratus penerima praktis seratus persen bahkan pada laju klik lima persen, karena supaya tidak ada yang klik seluruh penerima harus benar semua. Pelatihan menurunkan jumlah pintu yang terbuka, bukan apakah pintu terbuka.',
      benar: 'Pasang kendali yang bekerja setelah orang mengklik, yaitu MFA, hak seminimal mungkin, dan pemantauan yang tidak bergantung pada keputusan manusia.'
    },
    {
      salah: 'Menilai keamanan sebuah akun hanya dari kekuatan kata sandinya.',
      kenapa: 'Kekuatan kata sandi hanya memengaruhi peluang akun itu jebol, sementara kerusakan yang terjadi ditentukan oleh seberapa luas jangkauan akun tersebut. Dua akun dengan kata sandi sama kuat bisa berbeda dua ratus kali dalam jumlah data yang terbuka bila jebol.',
      benar: 'Hitung jangkauan data tiap akun, lalu persempit haknya sampai jangkauannya sepadan dengan kebutuhan pekerjaannya.'
    },
    {
      salah: 'Mengejar keamanan setinggi mungkin tanpa memeriksa akibatnya pada ketersediaan.',
      kenapa: 'Kerahasiaan, keutuhan, dan ketersediaan saling bertabrakan, sehingga menaikkan yang satu sering menurunkan yang lain. Enkripsi tanpa cadangan kunci mengubah kehilangan kunci menjadi kehilangan data, dan akses yang terlalu sulit membuat orang mencari jalan pintas yang tidak terpantau.',
      benar: 'Tetapkan titik seimbang per aset dengan menanyakan akibat buruk untuk masing-masing dari tiga sifat, lalu rancang kendalinya dari situ.'
    },
    {
      salah: 'Menganggap keputusan menerima sebuah risiko sama dengan tidak melakukan apa-apa.',
      kenapa: 'Risiko yang diterima secara sadar dicatat, diberi pemilik, dan ditinjau ulang berkala, sehingga ia muncul kembali saat keadaan berubah. Risiko yang diabaikan tidak punya pemilik dan tidak akan pernah ditinjau, sehingga perubahan keadaan tidak akan menghasilkan tindakan apa pun.',
      benar: 'Tulis keputusan menerima beserta alasan, nama pemilik risikonya, dan tanggal peninjauan berikutnya.'
    }
  ],

  analogi: `Bayangkan kamu menjaga **satu toko emas kecil**.

**Tiga sifat yang harus dijaga**, dan ketiganya bertabrakan.

Emasnya tidak boleh dilihat orang yang tidak berhak — itu kerahasiaan. Timbangannya tidak boleh diubah orang — itu keutuhan. Dan tokonya harus **bisa buka** — itu ketersediaan.

Sekarang perhatikan tabrakannya. Cara paling aman menjaga emas: kunci di lemari besi, kuncinya dibawa pemilik ke luar kota, tokonya tidak dibuka.

Sempurna secara kerahasiaan. Dan tidak ada gunanya sama sekali.

**Empat kata itu.** Emasnya **aset**. Pencuri **ancaman**. Jendela belakang yang rusak **kelemahan**. Dan **risiko** ada hanya kalau ketiganya bertemu.

Jendela rusak di gudang kosong bukan risiko. Pencuri di kota yang tokonya berpintu baja juga bukan.

Ini yang membuat daftar "semua yang rusak di toko" berbeda dari daftar risiko. Keran bocor juga rusak, dan tidak ada pencuri yang masuk lewat keran.

**Sekarang berlapis.**

Kamu punya pintu baja, alarm, kamera, lemari besi, dan satpam. Lima lapis.

Masing-masing bisa dilewati — pintu bisa dicongkel, alarm bisa dimatikan, kamera bisa ditutup. Tidak ada satu pun yang sempurna, mungkin masing-masing cuma menahan empat dari lima percobaan.

Tetapi harus dilewati **semuanya, berurutan**. Dan peluang lima keberhasilan berturut-turut jauh lebih kecil daripada peluang satu.

Itu sebabnya lima kunci biasa mengalahkan satu kunci yang sangat bagus.

**Kecuali** — dan ini bagiannya yang penting — kalau kelimanya dibuka oleh **satu kunci yang sama**.

Kalau pintu baja, lemari besi, ruang alarm, dan ruang kamera semuanya pakai kunci yang identik, dan kuncinya digantung di satu tempat, maka kamu tidak punya lima lapis. Kamu punya satu kunci dengan lima gambar kunci.

Pencuri tidak perlu melewati lima hal. Ia perlu satu.

**Sekarang bagian hak akses**, yang paling sering diabaikan.

Kamu punya lima pegawai. Pertanyaannya bukan seberapa jujur mereka.

Pertanyaannya: **kalau satu pegawai berkhianat, berapa banyak yang bisa ia bawa?**

Kalau kelimanya punya kunci lemari besi, jawabannya: semuanya.

Kalau tiap pegawai cuma bisa membuka satu baki yang jadi tanggung jawabnya, jawabannya: seperlima.

Peluang ada satu pegawai berkhianat **sama** di kedua keadaan. Kejujuran mereka tidak berubah karena kamu mengunci baki.

Yang berubah cuma seberapa besar kerugiannya. Dan karena dalam lima tahun kemungkinan ada satu masalah dengan satu orang, itu justru yang menentukan.

**Terakhir, soal pelatihan.**

Kamu melatih kelima pegawai mengenali uang palsu. Bagus, dan berhasil — kesalahan mereka turun jauh.

Tapi hitung: kalau tiap pegawai punya peluang 5 persen tertipu dalam setahun, peluang **tidak ada satu pun** yang tertipu selama lima tahun sangat kecil.

Jadi pelatihan tidak membuat uang palsu tidak masuk. Ia membuat **lebih sedikit** yang masuk.

Yang menahan setelah uang palsu masuk: mesin pendeteksi di kasir, dan batas jumlah transaksi tanpa persetujuan.

Keduanya bekerja **tanpa** perlu seseorang mengambil keputusan yang benar pada pukul lima sore ketika toko sedang penuh.`,

  latihan: [
    'Daftar seluruh aset satu sistem yang kamu kelola, lalu tandai mana yang tidak akan kamu ingat kalau tidak sengaja mendaftarnya.',
    'Untuk lima aset teratas, nilai akibat buruknya secara terpisah untuk kerahasiaan, keutuhan, dan ketersediaan.',
    'Tunjukkan satu keputusan keamanan di sistemmu yang menaikkan satu sifat dan menurunkan sifat lain, lalu jelaskan kenapa pertukaran itu kamu pilih.',
    'Susun sepuluh risiko lengkap dengan aset, ancaman, dan kelemahannya, lalu urutkan dari peluang dikali dampak.',
    'Ambil tiga temuan pemindai kerentanan, lalu jelaskan mana yang bukan risiko dan kenapa.',
    'Gambar lapisan pertahanan menuju aset terpentingmu, lalu tulis satu hal yang kalau ditembus membuka seluruhnya.',
    'Hitung peluang seluruh lapismu lolos bila masing-masing bisa dilewati dengan peluang dua puluh persen, lalu ulangi dengan andaian lapisannya tidak bebas.',
    'Hitung jangkauan data satu akun biasa di sistemmu, lalu usulkan dua langkah yang memperkecilnya tanpa menghambat pekerjaan.',
    'Hitung peluang minimal satu orang mengklik dari jumlah pengguna sistemmu pada laju klik lima persen, lalu jelaskan akibatnya bagi rancanganmu.',
    'Sebutkan tiga kendali di sistemmu yang bekerja tanpa perlu manusia mengambil keputusan yang benar, dan tiga yang tidak.'
  ],
  kunci: [
    {
      petunjuk: 'Jangan berhenti di server dan basis data. Salinan, akun, dan orang juga aset.',
      jawab: `**Contoh, situs toko kecil:**

| Aset | Mudah terlupa? |
|---|---|
| Basis data pelanggan dan pesanan | |
| Kode sumber | |
| Server dan domainnya | |
| **Salinan basis data di laptop pengembang**, dipakai untuk uji coba | ya |
| **Akun surel yang mendaftarkan domain** | ya |
| **Kunci API pembayaran** di berkas \`.env\` | ya |
| Cadangan di penyimpanan awan | |
| **Peladen uji** dari enam bulan lalu yang masih hidup | ya |
| Pengetahuan satu orang yang tahu cara memasangnya | ya |

**Yang terlupa punya ciri yang sama:** dibuat untuk sementara, atau tidak terlihat oleh pengguna.

Akun surel pendaftar domain layak ditulis paling atas. Siapa pun yang menguasainya bisa mengalihkan seluruh situsnya, tanpa menyentuh server sama sekali.`
    },
    {
      petunjuk: 'Tanyakan tiga kali untuk setiap aset: kalau bocor? Kalau berubah diam-diam? Kalau hilang sehari?',
      jawab: `Skala 1 (kecil) sampai 5 (parah):

| Aset | Bocor | Berubah diam-diam | Tidak tersedia sehari |
|---|---|---|---|
| Data pelanggan | **5** | 4 | 3 |
| Daftar harga | 1 | **5** | 3 |
| Halaman depan | 1 | 4 | **4** |
| Catatan pembayaran | 4 | **5** | 3 |
| Kunci API pembayaran | **5** | 2 | 4 |

**Kenapa dinilai terpisah:** daftar harga adalah data terbuka, jadi kerahasiaannya nyaris tidak berarti. Tetapi kalau satu nol dihapus dari harganya, kerugiannya langsung terasa. Memberinya satu angka rata-rata menyembunyikan hal itu.

Kendalinya juga mengikuti kolomnya. Angka tinggi di kolom pertama butuh enkripsi dan hak akses. Kolom kedua butuh log dan pemeriksaan. Kolom ketiga butuh cadangan.`
    },
    {
      petunjuk: 'Cari aturan yang membuat orang mengeluh. Biasanya di situ ada pertukaran.',
      jawab: `**Contoh: sesi otomatis berakhir setelah 15 menit tidak dipakai.**

- **Naik:** kerahasiaan. Komputer kasir yang ditinggal tidak bisa dipakai orang lain.
- **Turun:** ketersediaan. Kasir yang melayani pelanggan lama harus masuk lagi, dan isiannya bisa hilang.

**Kenapa pertukarannya dipilih:** komputernya ada di tempat umum, dan data yang terbuka berisi alamat pelanggan. Kerugian kalau disalahgunakan lebih besar daripada kesal mengetik ulang.

**Cara memperkecil harganya:** simpan isian formulir di peladen, sehingga setelah masuk lagi kasirnya melanjutkan dari tempat yang sama. Untuk panel yang hanya dibuka dari ruang terkunci, batasnya bisa dibuat 4 jam.

Pertukaran yang baik selalu punya kalimat "karena …". Kalau tidak ada yang bisa mengisinya, aturannya mungkin hanya kebiasaan.`
    },
    {
      petunjuk: 'Bentuknya: (ancaman) memanfaatkan (kelemahan) pada (aset). Lalu beri peluang dan dampak 1 sampai 3.',
      bahasa: 'python',
      kode: `risiko = [  # ancaman, kelemahan, aset, peluang, dampak
    ("sandi curian dari situs lain dicoba", "tidak ada MFA", "akun admin", 3, 3),
    ("pengembang salah menghapus tabel", "cadangan tidak pernah diuji", "basis data", 2, 3),
    ("pemindai menemukan peladen lupa", "peladen uji masih hidup", "salinan data", 2, 3),
    ("kunci API ikut terunggah", ".env tidak diabaikan Git", "akun pembayaran", 2, 3),
    ("pegawai lama masuk lagi", "akun tidak dicabut", "data pesanan", 2, 2),
    ("surel palsu minta ganti rekening", "tidak ada konfirmasi kedua", "kas", 2, 3),
    ("laptop dicuri", "cakram tidak dienkripsi", "salinan data", 1, 3),
    ("satu pustaka punya celah", "versi tidak pernah diperbarui", "situs", 2, 2),
    ("listrik padam", "tidak ada UPS", "komputer kasir", 3, 1),
    ("halaman depan diubah orang", "sandi CMS lemah", "nama baik", 1, 2),
]
for a, k, aset, p, d in sorted(risiko, key=lambda r: -r[3] * r[4]):
    print(f"{p * d}  {a:<37}{aset}")`,
      keluaran: `9  sandi curian dari situs lain dicoba  akun admin
6  pengembang salah menghapus tabel     basis data
6  pemindai menemukan peladen lupa      salinan data
6  kunci API ikut terunggah             akun pembayaran
6  surel palsu minta ganti rekening     kas
4  pegawai lama masuk lagi              data pesanan
4  satu pustaka punya celah             situs
3  laptop dicuri                        salinan data
3  listrik padam                        komputer kasir
2  halaman depan diubah orang           nama baik`,
      catatan: 'Kelemahannya sengaja tidak dicetak, tetapi **jangan dihapus dari dokumennya**. Peluang dan dampak hanya menentukan urutannya. Yang memberi tahu apa yang harus dikerjakan adalah kolom kelemahan.'
    },
    {
      petunjuk: 'Risiko butuh aset, ancaman, dan kelemahan sekaligus. Pemindai hanya melihat yang terakhir.',
      jawab: `| Temuan pemindai | Risiko? | Alasannya |
|---|---|---|
| Suntikan SQL di halaman masuk | **ya** | asetnya data pelanggan, dan siapa pun di internet bisa mencobanya |
| Pustaka jQuery lama di halaman statis "tentang kami" | **hampir tidak** | tidak ada masukan pengguna di halaman itu, sehingga celahnya tidak punya jalan masuk |
| TLS 1.0 masih aktif di pencetak kantor | **kecil** | hanya bisa dijangkau dari jaringan dalam, dan yang lewat hanya dokumen biasa |

**Yang perlu dicatat untuk dua terakhir:** "bukan risiko sekarang", ditambah **apa yang bisa mengubahnya**. Begitu halaman statis itu diberi kolom komentar, penilaiannya harus diulang.

Laporan yang menyalin 800 temuan apa adanya memindahkan pekerjaan menilai kepada pembacanya, dan pembacanya tidak punya bahan untuk menilainya.`
    },
    {
      petunjuk: 'Dari internet sampai ke data: apa saja yang harus dilewati? Lalu cari satu hal yang dipakai berulang.',
      jawab: `1. Internet
2. Firewall: hanya port 443
3. Aplikasi: masuk dengan sandi
4. Aplikasi: cek peran untuk setiap permintaan
5. Basis data: akun aplikasi hanya boleh baca dan tulis, tidak boleh menghapus tabel
6. **Data pelanggan**

**Satu hal yang membuka semuanya: akun surel admin.** Dengan surel itu, sandi aplikasi bisa diatur ulang (lapis 3), akunnya berperan admin (lapis 4), dan panel penyedia servernya juga memakai surel yang sama (lapis 2 dan 5).

Gambarnya punya empat lapis pertahanan. Bagi yang menguasai surel itu, tidak ada satu pun yang tersisa.

**Perbaikannya:** MFA dengan kunci keamanan untuk surel itu, dan akun penyedia server memakai alamat yang berbeda.`
    },
    {
      petunjuk: 'Kalau bebas: 0,2 pangkat n. Kalau tidak bebas: ada satu peluang yang membuka semuanya sekaligus.',
      bahasa: 'python',
      kode: `def satu_dari(p): return f"1 dari {1 / p:,.0f}".replace(",", ".")

print("lapis   bebas            ada akun bersama (peluang jebol 5%)")
for n in (1, 2, 3, 5, 8):
    bebas = 0.2 ** n
    terikat = 0.05 + 0.95 * bebas
    print(f"{n:>4}    {satu_dari(bebas):<16} {satu_dari(terikat)}")`,
      keluaran: `lapis   bebas            ada akun bersama (peluang jebol 5%)
   1    1 dari 5         1 dari 4
   2    1 dari 25        1 dari 11
   3    1 dari 125       1 dari 17
   5    1 dari 3.125     1 dari 20
   8    1 dari 390.625   1 dari 20`,
      catatan: `**Yang terlihat di kolom kanan:** setelah tiga lapis, angkanya hampir tidak membaik lagi. Sebanyak apa pun lapis yang ditambah, peluang lolosnya tidak pernah lebih baik dari 1 dari 20, karena akun bersama itu melewati semuanya.

Jadi menambah lapis kesembilan tidak berguna. Yang berguna adalah **memisahkan** akunnya.`
    },
    {
      petunjuk: 'Hitung baris yang bisa dibaca satu akun, bukan berapa menunya.',
      jawab: '**Contoh:** toko dengan 60.000 pesanan dari 5 cabang, selama 3 tahun.',
      bahasa: 'python',
      kode: `total = 60_000
langkah = [("sekarang: semua staf melihat semuanya", 1),
           ("hanya cabangnya sendiri", 1 / 5),
           ("dan hanya 90 hari terakhir", 1 / 5 * 90 / (3 * 365))]
for nama, bagian in langkah:
    print(f"{nama:<40}{total * bagian:>8,.0f} baris".replace(",", "."))`,
      keluaran: `sekarang: semua staf melihat semuanya     60.000 baris
hanya cabangnya sendiri                   12.000 baris
dan hanya 90 hari terakhir                   986 baris`,
      catatan: `**Kenapa keduanya tidak menghambat:** staf cabang memang hanya melayani cabangnya, dan keluhan pelanggan hampir selalu tentang pesanan yang baru.

**Untuk kasus yang tersisa**, sediakan tombol "buka pesanan lama" yang meminta nomor pesanan dan mencatat siapa yang membukanya. Pekerjaannya tetap bisa dilakukan, hanya sekarang meninggalkan jejak.`
    },
    {
      petunjuk: '1 − (1 − 0,05) pangkat n.',
      bahasa: 'python',
      kode: `for n in (5, 14, 30, 60, 200):
    print(f"{n:>4} orang: {1 - 0.95 ** n:7.2%}   rata-rata yang mengklik {n * 0.05:.1f}")`,
      keluaran: `   5 orang:  22.62%   rata-rata yang mengklik 0.2
  14 orang:  51.23%   rata-rata yang mengklik 0.7
  30 orang:  78.54%   rata-rata yang mengklik 1.5
  60 orang:  95.39%   rata-rata yang mengklik 3.0
 200 orang: 100.00%   rata-rata yang mengklik 10.0`,
      catatan: `Dengan **14 orang** saja peluangnya sudah lebih dari separuh. Dengan 60 orang, hampir pasti.

**Akibatnya bagi rancangan:** anggap satu akun **sudah** jatuh, lalu tanyakan apa yang bisa dilakukan dari sana.

- MFA yang terikat domain, sehingga sandi yang diketik di situs palsu tidak cukup
- hak akses kecil, sehingga satu akun hanya membuka sedikit data
- peringatan kalau satu akun mengunduh jauh lebih banyak daripada biasanya

Pelatihan tetap berguna karena menurunkan jumlahnya, tetapi tidak boleh menjadi pertahanan terakhir.`
    },
    {
      petunjuk: 'Tanyakan: kalau orangnya lelah dan terburu-buru, apakah kendali ini tetap bekerja?',
      jawab: `**Tetap bekerja tanpa keputusan manusia:**

1. Kueri berparameter. Suntikan SQL gagal, tidak peduli siapa yang mengetik apa
2. Cadangan otomatis setiap malam
3. Hak akun basis data yang tidak bisa menghapus tabel

**Bergantung pada keputusan yang benar:**

1. "Periksa alamat pengirim sebelum mengklik tautan"
2. "Jangan memakai sandi yang sama di tempat lain"
3. "Ingat mencabut akun pegawai yang keluar"

**Cara memakai daftar ini:** pindahkan kendali dari daftar kedua ke daftar pertama, satu per satu. Nomor 2 bisa diganti dengan menolak sandi yang ada di daftar kebocoran. Nomor 3 bisa diganti dengan akun yang kedaluwarsa sendiri kalau tidak diperpanjang.`
    }
  ]
});


TOPICS.push({
  id: 'kaminfo-kripto',
  judul: 'Kriptografi Terapan: Simetris, Asimetris & Hash',
  kategori: 'kaminfo',
  tag: ['AES', 'RSA', 'hash', 'SHA-256', 'garam', 'HMAC', 'tanda tangan digital'],
  ringkas: 'Dua pesan disandikan dengan kunci yang sama, dan penyerang membacanya tanpa pernah tahu kuncinya.',

  fungsi: `**Memilih alat kriptografi yang tepat untuk pekerjaan yang tepat — dan tahu kapan sebuah alat sedang dipakai untuk hal yang bukan tugasnya.**

Terpakai di:

- **Menyimpan kata sandi** di aplikasi yang kamu bangun — dan tahu kenapa SHA-256 saja tidak cukup meski ia hash yang kuat
- **Menjaga keutuhan berkas** — pemeriksaan unduhan, bukti digital, pencocokan cadangan
- **Memahami TLS** dan kenapa ia memakai dua jenis kriptografi sekaligus
- **Membaca dokumentasi API** yang menyebut HMAC, signature, dan bearer token tanpa menjelaskannya
- **Menjawab pertanyaan sidang** tentang enkripsi data — pertanyaan yang hampir selalu muncul dan sering dijawab keliru

Yang paling sering keliru: **menyebut hash sebagai enkripsi.** Hash tidak bisa dibalik, dan bukan karena membalikkannya sulit — karena membalikkannya **tidak bermakna**. Satu nilai hash 256 bit mewakili tak terhitung banyaknya masukan yang mungkin.

Dan satu kaidah yang tidak boleh dilanggar: **jangan merancang primitif kripto sendiri.** Program di topik ini menunjukkan alasannya dengan hitungan — sandi XOR yang kuncinya dipakai dua kali bisa dibaca penyerang **tanpa ia pernah tahu kuncinya.**`,
  feynman: {
    inti: `Kriptografi sehari-hari cukup dipahami lewat tiga benda.

**Gembok dengan satu kunci** (simetris). Cepat dan kuat, tetapi kedua pihak harus sudah memegang kunci yang sama, dan menyerahkan kunci itu dengan aman adalah masalah tersendiri.

**Kotak surat bergembok** (asimetris). Siapa pun bisa memasukkan surat lewat celahnya dengan kunci publik, tetapi hanya pemilik yang bisa membukanya dengan kunci privat. Dibalik, kunci privat dipakai untuk **membubuhkan tanda tangan** yang bisa diperiksa siapa saja.

**Sidik jari** (hash). Orang yang sama selalu menghasilkan sidik jari yang sama, tetapi dari sidik jari kamu tidak bisa membentuk orangnya kembali. Ubah satu huruf saja, sidik jarinya berubah total.

Untuk kata sandi, sidik jari saja belum cukup. Kata sandi yang sama menghasilkan hash yang sama, jadi penyerang tinggal mencocokkan dengan daftar tebakan. Karena itu setiap pengguna diberi **garam** yang berbeda, dan fungsinya dibuat **sengaja lambat**.`,
    istilah: [
      { awam: 'gembok dengan satu kunci yang dipegang berdua', teknis: 'enkripsi simetris, misalnya AES' },
      { awam: 'kotak surat: semua bisa memasukkan, hanya pemilik yang membuka', teknis: 'enkripsi asimetris (kunci publik dan privat)' },
      { awam: 'tanda tangan yang bisa diperiksa siapa saja', teknis: 'tanda tangan digital' },
      { awam: 'sidik jari', teknis: 'fungsi hash, misalnya SHA-256' },
      { awam: 'satu huruf berubah, sidik jari berubah total', teknis: 'efek longsor (avalanche)' },
      { awam: 'sidik jari yang hanya bisa dibuat pemegang kunci bersama', teknis: 'HMAC' },
      { awam: 'garam yang berbeda untuk setiap orang', teknis: 'salt' },
      { awam: 'sengaja lambat', teknis: 'bcrypt, scrypt, Argon2' }
    ],
    uji: [
      'Kenapa hash bukan enkripsi?',
      'Kenapa dua pengguna dengan kata sandi yang sama sebaiknya punya hash yang berbeda?',
      'HMAC dan tanda tangan digital sama-sama membuktikan pesan tidak diubah. Apa bedanya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih antara hash, HMAC, dan tanda tangan digital berdasarkan apa yang perlu dijamin; menyimpan kata sandi dengan garam dan fungsi berbiaya tinggi; dan menunjukkan sendiri kenapa memakai ulang kunci mematahkan sandi.',
    alat: ['Python dengan modul hashlib dan hmac (keduanya sudah ada di pustaka standar)', 'Satu aplikasi yang menyimpan kata sandi', 'Berkas apa pun untuk diuji hash-nya'],
    langkah: [
      { judul: 'Buktikan sendiri panjang keluaran hash tidak bergantung masukan',
        isi: `Hitung SHA-256 dari satu huruf, dari satu kata, dan dari teks enam ribu karakter.

Ketiganya 64 karakter heksadesimal. Setelah melihatnya sendiri, sifat "pemetaan dari ruang tak terbatas ke ruang terbatas" berhenti terasa abstrak — dan dari situ langsung terlihat kenapa tabrakan **pasti ada**.` },
      { judul: 'Ukur efek longsornya',
        isi: `Ambil dua kata yang beda satu huruf, hitung hash keduanya, lalu hitung berapa **bit** yang berbeda.

Hasilnya sekitar setengah dari 256. Itu yang membuat hash tidak bisa "didekati" — tidak ada arah yang bisa diikuti penyerang untuk memperbaiki tebakannya.` },
      { judul: 'Tunjukkan bahaya hash kata sandi tanpa garam',
        isi: `Buat empat pengguna, tiga di antaranya memakai kata sandi yang sama. Hitung SHA-256 tanpa garam, lalu cari hash yang identik.

Kamu belum tahu kata sandinya, tetapi sudah tahu tiga orang itu memakai yang sama. Menebak satu berarti membuka tiga akun — dan itu **sebelum** tabel siap pakai ikut dipertimbangkan.` },
      { judul: 'Ulangi dengan garam berbeda per pengguna',
        isi: `Sambungkan garam acak ke depan kata sandi sebelum di-hash, lalu ulangi pencarian hash identik.

Nol. Kata sandinya tetap sama, hash-nya berbeda semua. Dan tabel siap pakai jadi tidak berguna, karena tabel itu harus dibuat ulang untuk **setiap** garam.` },
      { judul: 'Pakai fungsi yang sengaja lambat untuk kata sandi',
        isi: `Ganti SHA-256 dengan \`hashlib.pbkdf2_hmac\` berputaran ratusan ribu, atau bcrypt/Argon2 bila pustakanya tersedia.

Ini yang benar-benar memperlambat pemecahan. **Garam tidak memperlambat pemecahan satu kata sandi sama sekali** — gunanya lain, yaitu membuat satu tebakan tidak bisa dipakai untuk seluruh pengguna.` },
      { judul: 'Bandingkan hash, HMAC, dan tanda tangan pada satu pesan',
        isi: `Untuk satu pesan yang sama, hitung ketiganya, lalu tulis apa yang dijamin masing-masing.

Hash: keutuhan saja, karena siapa pun bisa menghitung ulang. HMAC: keutuhan **dan** keaslian, tetapi tidak bisa dipakai membantah karena penerima juga memegang kuncinya. Tanda tangan: ketiganya, karena kunci privatnya cuma dipegang satu pihak.` },
      { judul: 'Jebol sandi buatan sendiri',
        isi: `Tulis fungsi XOR sederhana, sandikan **dua** pesan dengan kunci yang sama, lalu XOR-kan kedua hasilnya.

Kuncinya hilang dari hasilnya. Kalau kamu menebak satu pesan, kamu langsung mendapat pesan yang lain — **tanpa pernah tahu kuncinya.**

Lakukan ini sekali, dan kaidah "jangan merancang sendiri" berhenti terasa seperti larangan tanpa alasan.` },
      { judul: 'Periksa satu sistem nyata',
        isi: `Ambil satu aplikasi yang kamu punya kodenya, lalu jawab tiga hal: kata sandinya disimpan dengan fungsi apa, garamnya per pengguna atau satu untuk semua, dan berapa putaran.

Kalau jawabannya "MD5" atau "SHA-256 tanpa garam", kamu baru saja menemukan temuan yang paling umum di seluruh aplikasi buatan mahasiswa.` }
    ],
    cek: [
      'Kata sandi di aplikasimu disimpan dengan fungsi berbiaya tinggi, bukan hash cepat',
      'Garamnya berbeda untuk setiap pengguna, dan disimpan bersama hash-nya',
      'Kamu bisa menjelaskan bedanya jaminan HMAC dan tanda tangan digital tanpa membuka catatan',
      'Kamu sudah pernah mematahkan sandi XOR berkunci-ulang dengan tanganmu sendiri'
    ]
  },

  judulLogicSyntax: 'Bedah Kode — efek longsor, dan sandi yang jebol tanpa kuncinya diketahui',

  konsep: `Kriptografi punya reputasi sebagai bidang matematika berat. Untuk merancangnya, memang. Untuk **memakainya dengan benar** — yang jadi pekerjaan hampir semua pengembang — yang dibutuhkan cuma paham beberapa alat dan tahu tugas masing-masing.

Hampir seluruh kegagalan kripto di lapangan bukan karena algoritmanya dipecahkan. Ia karena alat yang benar dipakai untuk **tugas yang salah**.

**Dua keluarga, dua pekerjaan**

| Hal | Simetris | Asimetris |
|---|---|---|
| **Kunci** | satu kunci, dipakai bersama | sepasang: publik dan privat |
| **Enkripsi** | kunci yang sama membuka | publik menutup, privat membuka |
| **Kecepatan** | cepat, cocok untuk data besar | lambat, ratusan sampai ribuan kali |
| **Masalahnya** | bagaimana kuncinya dikirim? | bagaimana memastikan publiknya asli? |
| **Contoh** | AES, ChaCha20 | RSA, ECDSA, X25519 |

Perhatikan baris "masalahnya", karena di situ letak alasan keduanya ada.

**Kenapa simetris saja tidak cukup**

| Peserta | Kunci simetris dibutuhkan | Pasangan asimetris |
|---|---|---|
| 2 | 1 | 2 |
| 10 | 45 | 10 |
| 100 | 4.950 | 100 |
| 1.000 | 499.500 | 1.000 |

Simetris tumbuh **kuadrat**: tiap pasang butuh kunci sendiri, karena kunci yang dibagi ke semua orang tidak lagi merahasiakan apa pun dari mereka.

Seribu peserta butuh 499.500 kunci, dan masing-masing harus dikirim lewat **jalur yang sudah aman** — padahal jalur aman itulah yang sedang dibangun. Ini masalah ayam dan telur, dan ia nyata: sebelum kriptografi asimetris ada, kunci benar-benar dikirim lewat kurir.

Asimetris tumbuh **lurus**: tiap orang satu pasang, dan kunci publiknya boleh disebar terbuka — dipasang di situs web, dicetak di kartu nama, dikirim lewat jalur yang disadap. Itu tetap aman, karena yang membuka bukan kunci yang menutup.

**Gabungan keduanya: yang dipakai sungguhan**

TLS — yang bekerja setiap kali kamu membuka halaman \`https\` — memakai keduanya:

1. Peladen kirim sertifikat berisi kunci **publik**-nya
2. Peramban periksa sertifikat itu ditandatangani otoritas yang dipercaya
3. Keduanya sepakati satu kunci **simetris** acak
4. Seluruh data sesudahnya dienkripsi simetris

Asimetris cuma dipakai di langkah 1–3, untuk data sebesar beberapa ratus byte. Sesudah itu ia ditinggalkan karena terlalu lambat.

Pola ini berulang di banyak sistem: **asimetris menyelesaikan masalah pertukaran kunci, simetris mengerjakan pengangkutan datanya.**

**Hash: bukan enkripsi**

Hash memetakan masukan sepanjang apa pun ke keluaran berpanjang tetap. SHA-256 selalu menghasilkan 256 bit — untuk satu huruf maupun untuk berkas satu gigabyte.

Dari sifat itu langsung keluar akibat yang menentukan:

- Jumlah berkas 1 KB yang mungkin: **2^8192**
- Jumlah nilai hash yang mungkin: **2^256**

Jadi ada sekitar 2^7936 berkas berbeda untuk setiap nilai hash. Tabrakan **pasti ada** — itu bukan kelemahan SHA-256, itu matematika. Yang dijanjikan fungsi hash yang baik bukan tidak ada tabrakan, melainkan **tidak ada cara menemukannya** yang lebih baik daripada mencoba satu per satu.

Dan karena itu, "membalik hash" bukan pekerjaan yang sulit — ia pekerjaan yang **tidak bermakna**, karena jawabannya tak terhitung banyaknya.

Yang bisa dilakukan penyerang cuma **menebak masukan lalu membandingkan hasilnya**. Itu sebabnya kata sandi pendek tetap ketemu meski hash-nya tidak bisa dibalik: yang dipecahkan bukan hash-nya, melainkan kata sandinya.

**Efek longsor**

Ubah satu huruf pada masukan, dan sekitar **setengah bit** keluaran ikut berubah.

\`kucing\` dan \`kucinh\` berbeda satu huruf, dan hash-nya berbeda pada 121 dari 256 bit — 47 persen.

Ini bukan hiasan. Kalau perubahan kecil menghasilkan hash yang mirip, penyerang bisa menebak sambil **memperbaiki tebakannya**: coba sesuatu, lihat seberapa dekat, geser sedikit ke arah yang benar. Cara kerja itu mematahkan hampir semua sandi buatan sendiri.

Karena longsor, **tidak ada arah yang bisa diikuti**. Setiap tebakan adalah tebakan baru dari nol.

**Kenapa hash kata sandi harus digarami**

Empat pengguna, tiga di antaranya memakai kata sandi yang sama. Tanpa garam, ketiganya menghasilkan hash yang **identik**.

Penyerang yang mendapat basis data itu belum tahu kata sandinya — tetapi sudah tahu tiga orang ini memakai yang sama. Menebak satu berarti membuka tiga akun.

Dan itu baru masalah keduanya. Yang pertama lebih besar: **tabel hash siap pakai**. Karena hash SHA-256 dari \`kucing123\` selalu sama di seluruh dunia, seseorang bisa menghitung sekali untuk miliaran kata sandi umum, lalu mencocokkan.

Dengan garam berbeda per pengguna, kata sandi yang sama menghasilkan hash yang berbeda semua — dan tabel siap pakai jadi tidak berguna, karena harus dibuat ulang untuk **setiap** garam.

Perhatikan apa yang **tidak** dilakukan garam: ia tidak memperlambat pemecahan satu kata sandi. Untuk itu dibutuhkan hal lain — fungsi yang sengaja dibuat lambat, dan itu dibahas di topik berikutnya.

**Hash, HMAC, tanda tangan: apa yang dijamin**

| Cara | Keutuhan | Keaslian | Tak bisa disangkal |
|---|---|---|---|
| Hash saja | ya | tidak | tidak |
| HMAC (kunci bersama) | ya | ya | tidak |
| Tanda tangan digital | ya | ya | ya |

**Hash saja** cuma menjamin keutuhan, dan alasannya sederhana: siapa pun bisa menghitungnya. Penyerang yang mengubah pesan bisa sekalian menghitung ulang hash-nya. Hash berguna terhadap kerusakan yang tidak disengaja, bukan terhadap orang.

**HMAC** menambahkan kunci ke dalam perhitungannya. Tanpa kunci itu, tag-nya tidak bisa dibuat — jadi ia membuktikan pesan datang dari pemegang kunci.

Tetapi kuncinya dipegang **kedua** pihak, sehingga penerima juga bisa membuat tag itu. Karena itu HMAC tidak bisa dipakai untuk membantah *"saya tidak pernah mengirimnya"* — penerima bisa saja membuatnya sendiri.

**Tanda tangan digital** memakai kunci privat yang cuma dipegang satu pihak. Itu yang memberi sifat ketiga, dan itu yang membuatnya dipakai untuk dokumen dan pembaruan perangkat lunak.

**Kenapa jangan merancang sendiri**

Ini bukan larangan berdasarkan kewibawaan. Ini kesimpulan dari satu contoh yang bisa dijalankan sendiri.

Ambil sandi XOR: setiap byte pesan di-XOR dengan byte kunci. Dengan kunci acak sepanjang pesan dan dipakai **sekali saja**, sandi ini justru terbukti tidak bisa dipecahkan.

Sekarang pakai kunci yang sama untuk **dua** pesan.

Penyerang meng-XOR kedua sandinya. Kuncinya **hilang** dari hasil, karena \`K XOR K = 0\`. Yang tersisa: \`pesan1 XOR pesan2\`.

Kalau ia menebak satu pesan dengan benar, ia langsung mendapat pesan yang lain — **tanpa pernah tahu kuncinya.**

Kesalahannya bukan XOR-nya. Kesalahannya **memakai ulang kunci** — satu keputusan yang terasa tidak berbahaya, dan yang mematahkan seluruh sistemnya.

Kesalahan berbentuk seperti ini, yang tidak terlihat sampai ditunjukkan, adalah yang selalu muncul pada rancangan sendiri. Itu sebabnya kaidahnya keras: **pakai pustaka yang sudah diperiksa banyak orang, dan jangan menyusun primitifnya sendiri.**`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "import hashlib\n\nA, B = 'kucing', 'kucinh'          # beda SATU huruf\nha = hashlib.sha256(A.encode()).digest()\nhb = hashlib.sha256(B.encode()).digest()\n\nbeda = sum(bin(x ^ y).count('1') for x, y in zip(ha, hb))\n# beda = 121 dari 256 bit  (47,3%)\n\n# kucing -> 1c575651a095af2dffb21413df381064...\n# kucinh -> 1ab643e23ccd15abd326176a6aa5f3f5...\n#\n# Tidak ada kemiripan yang bisa diikuti.",
      penjelasan: `Empat baris yang menjelaskan kenapa fungsi hash yang baik tidak bisa diserang dengan cara yang mematahkan hampir semua sandi buatan sendiri.

Mulai dari cara mengukurnya. \`x ^ y\` meng-XOR dua byte, dan hasilnya punya bit 1 tepat di posisi yang **berbeda**. Jadi \`bin(x ^ y).count('1')\` menghitung jumlah bit yang berbeda pada byte itu, dan menjumlahkannya untuk seluruh 32 byte memberi jarak total dalam bit.

Hasilnya **121 dari 256** — 47 persen, mendekati setengah.

Setengah itu angka yang tepat, dan bukan kebetulan. Kalau dua keluaran acak yang saling bebas dibandingkan bit demi bit, tiap bit punya peluang setengah untuk berbeda. Jadi hash dari masukan yang beda satu huruf berperilaku seperti **dua bilangan acak yang tidak berhubungan**.

Itu justru yang diinginkan.

**Sekarang kenapa ini penting, dan bukan sekadar sifat menarik.**

Bayangkan sebuah fungsi hash yang tidak punya sifat ini — katakanlah masukan yang mirip menghasilkan keluaran yang mirip. Terdengar tidak berbahaya, bahkan terdengar rapi.

Sekarang bayangkan penyerang yang ingin menemukan kata sandi dari hash-nya. Ia mencoba \`kucing\`, dan melihat hasilnya berbeda 4 bit dari sasaran. Ia mencoba \`kucinh\`, dan hasilnya berbeda 2 bit — **lebih dekat**.

Sekarang ia punya arah. Ia bisa terus menggeser tebakannya ke arah yang mengurangi jarak, dan sampai ke jawabannya dalam hitungan ribuan percobaan alih-alih miliaran.

Teknik ini punya nama di bidang lain: **pendakian bukit**. Ia bekerja pada setiap masalah yang punya "lebih dekat" dan "lebih jauh" yang bisa diukur — dan ia sangat kuat.

Efek longsor menghapus konsep "lebih dekat" sepenuhnya. Tebakan yang salah satu huruf dan tebakan yang salah seluruhnya sama jauhnya dari sasaran: keduanya berbeda sekitar setengah bit. Tidak ada lereng yang bisa didaki.

Jadi satu-satunya cara maju: **coba, bandingkan, buang, coba lagi.** Setiap tebakan berdiri sendiri, dan itu memaksa penyerang membayar harga penuh untuk setiap percobaan.

**Dari sini keluar dua akibat praktis.**

**Pertama, hash cocok untuk memeriksa keutuhan.** Satu bit yang berubah pada berkas 4 GB mengubah separuh bit hash-nya. Tidak ada perubahan yang "terlalu kecil untuk terdeteksi" — dan itu sebabnya hash dipakai untuk memeriksa unduhan dan untuk menjaga bukti digital.

**Kedua, dan ini yang sering disalahpahami: efek longsor tidak membuat kata sandi lemah jadi aman.**

Penyerang tidak menyerang hash-nya. Ia menyerang **ruang kata sandinya**. Kalau kata sandimu ada di daftar sejuta kata sandi terpopuler, penyerang cuma butuh sejuta percobaan — dan setiap percobaannya berbiaya satu perhitungan SHA-256, yang bisa dijalankan miliaran kali per detik di GPU.

Efek longsor memastikan tidak ada jalan pintas. Ia tidak memperbesar jumlah jalan yang harus dilalui.

Yang memperbesar itu dua hal, dan keduanya di luar hash-nya: **kata sandi yang lebih panjang** dan **fungsi yang sengaja lambat.**`
    },
    {
      bahasa: 'python',
      kode: "def xor(data, kunci):\n    return bytes(b ^ kunci[i % len(kunci)]\n                 for i, b in enumerate(data))\n\nK  = b'kuncirahasia'\nP1 = b'SALDO ANDI 500'\nP2 = b'SALDO BUDI 900'\nC1, C2 = xor(P1, K), xor(P2, K)      # KUNCI SAMA, dua pesan\n\ngabung = bytes(a ^ b for a, b in zip(C1, C2))\n# gabung = P1 XOR P2   -- kuncinya HILANG\n\ntebak = bytes(a ^ b for a, b in zip(gabung, P1))\n# tebak = b'SALDO BUDI 900'\n#\n# Penyerang tidak pernah tahu kuncinya.",
      penjelasan: `Sepuluh baris yang mengubah kaidah "jangan merancang kripto sendiri" dari nasihat menjadi kesimpulan.

Mulai dari yang membuat contoh ini kuat: **sandi XOR bukan sandi yang buruk.** Dengan kunci acak sepanjang pesan yang dipakai **sekali saja**, ia adalah one-time pad — satu-satunya sandi yang terbukti secara matematis tidak bisa dipecahkan, bahkan oleh komputer dengan daya tak terbatas.

Jadi kesalahannya bukan pada algoritmanya. Kesalahannya pada satu keputusan pemakaian: kunci yang sama untuk dua pesan.

Dan keputusan itu terasa **sangat masuk akal**. Membuat kunci baru untuk setiap pesan merepotkan. Kuncinya sudah acak, sudah panjang, sudah dirahasiakan. Apa bedanya dipakai dua kali?

Sekarang lihat apa yang terjadi.

**Langkah pertama: penyerang meng-XOR kedua sandinya.**

\`C1 = P1 XOR K\` dan \`C2 = P2 XOR K\`. Maka:

\`C1 XOR C2 = (P1 XOR K) XOR (P2 XOR K)\`

XOR bersifat asosiatif dan komutatif, jadi K bisa dipindahkan berdampingan — dan \`K XOR K = 0\`. Yang tersisa:

\`C1 XOR C2 = P1 XOR P2\`

**Kuncinya hilang seluruhnya.** Bukan dilemahkan, bukan dipersempit — hilang. Penyerang sekarang memegang XOR kedua pesan asli, dan kunci sudah tidak berperan lagi dalam apa pun.

Perhatikan bahwa ini tidak menuntut perhitungan berat, tidak menuntut menebak kunci, dan tidak bergantung pada panjang kuncinya. Kunci 10 karakter dan kunci 10.000 karakter sama-sama hilang.

**Langkah kedua: menebak satu pesan.**

Kalau penyerang bisa menebak \`P1\` — dan pada lalu lintas nyata itu sering mudah, karena pesan punya bentuk yang berulang seperti \`SALDO\`, tajuk protokol, atau ucapan pembuka — maka:

\`(P1 XOR P2) XOR P1 = P2\`

Pesan kedua terbaca utuh. Pada contoh ini: \`SALDO BUDI 900\`.

Penyerang **tidak pernah tahu kuncinya**, dan tidak pernah membutuhkannya.

**Dan pada kenyataannya ia bahkan tidak perlu menebak pesan penuh.** Kalau ia menebak benar sepuluh karakter pertama saja, ia mendapat sepuluh karakter pertama pesan kedua. Lalu dari situ ia menebak lanjutannya, lalu memakainya untuk memperbaiki tebakan pesan pertama, dan seterusnya bergantian — teknik yang disebut *crib dragging*. Dengan dua pesan berbahasa manusia, keduanya biasanya terbaca seluruhnya.

**Sekarang kenapa ini penting bagi orang yang tidak merancang sandi.**

Karena kesalahan yang sama bentuknya muncul di pemakaian pustaka yang benar:

- **IV atau nonce yang dipakai ulang** pada AES mode CTR atau GCM menghasilkan kelemahan yang **persis sama** — mode itu bekerja dengan menghasilkan aliran kunci lalu meng-XOR-nya, jadi nonce yang berulang berarti aliran kunci yang berulang
- **Mode ECB**, yang menyandikan setiap blok secara terpisah, membuat blok masukan yang sama selalu menghasilkan blok sandi yang sama — pola gambar masih terlihat setelah dienkripsi
- **Bilangan acak dari \`random\` biasa** alih-alih dari sumber kriptografis membuat kunci bisa dihitung ulang tanpa satu pun tebakan

Ketiganya adalah pemakaian pustaka standar yang kuat, dengan satu pilihan yang salah. Dan ketiganya cukup untuk membuka seluruhnya.

Jadi kaidahnya sebenarnya lebih tajam daripada "jangan merancang sendiri". Ia: **jangan mengambil keputusan kripto yang kamu tidak bisa jelaskan akibatnya.**

Pakai antarmuka tingkat tinggi yang tidak menawarkan pilihan berbahaya — pustaka yang mengurus nonce sendiri, yang tidak memberimu mode ECB sebagai pilihan, dan yang mengambil keacakannya dari sumber yang benar tanpa ditanya.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Kriptografi terapan: simetris, asimetris, hash
# ============================================
import hashlib
import hmac

# --------------------------------------------
# 1. Dua keluarga, dua pekerjaan berbeda
# --------------------------------------------
print("--- simetris vs asimetris ---")
BEDA = [
    ("Kunci",      "SATU kunci, dipakai bersama",
     "SEPASANG: publik & privat"),
    ("Enkripsi",   "kunci yang sama membuka",
     "publik menutup, privat membuka"),
    ("Kecepatan",  "cepat, cocok untuk data besar",
     "lambat, ratusan sampai ribuan kali"),
    ("Masalahnya", "bagaimana kuncinya dikirim?",
     "bagaimana memastikan publiknya asli?"),
    ("Contoh",     "AES, ChaCha20",
     "RSA, ECDSA, X25519"),
]
for hal, sim, asim in BEDA:
    print("  " + hal)
    print("      simetris  : " + sim)
    print("      asimetris : " + asim)

# --------------------------------------------
# 2. Kenapa simetris saja tidak cukup
# --------------------------------------------
print("")
print("--- berapa kunci dibutuhkan? ---")
print("  " + "peserta".rjust(9) + "kunci simetris".rjust(17)
      + "pasangan asimetris".rjust(21))
for n in (2, 10, 100, 1000):
    sim = n * (n - 1) // 2
    print("  " + str(n).rjust(9)
          + f"{sim:>17,}".replace(",", ".")
          + f"{n:>21,}".replace(",", "."))
print("")
print("  Simetris tumbuh KUADRAT: tiap pasang butuh kunci")
print("  sendiri. Seribu peserta butuh 499.500 kunci, dan")
print("  masing-masing harus dikirim lewat jalur yang aman")
print("  -- padahal jalur aman itulah yang sedang dibangun.")
print("")
print("  Asimetris tumbuh LURUS: tiap orang satu pasang, dan")
print("  kunci publiknya boleh disebar terbuka.")

# --------------------------------------------
# 3. Gabungan keduanya: yang dipakai sungguhan
# --------------------------------------------
print("")
print("--- hibrida: cara TLS bekerja ---")
LANGKAH = [
    "1. Peladen kirim sertifikat berisi kunci PUBLIK-nya",
    "2. Peramban periksa sertifikat itu ditandatangani CA",
    "3. Keduanya sepakati satu kunci SIMETRIS acak",
    "4. Seluruh data sesudahnya dienkripsi simetris",
]
for x in LANGKAH:
    print("  " + x)
print("")
print("  Asimetris cuma dipakai di langkah 1-3, untuk data")
print("  sebesar beberapa ratus byte. Sesudah itu ia ditinggal")
print("  karena terlalu lambat.")
print("")
print("  Ini pola yang berulang di banyak sistem: asimetris")
print("  menyelesaikan masalah PERTUKARAN KUNCI, simetris")
print("  mengerjakan pengangkutan datanya.")

# --------------------------------------------
# 4. Hash: sifat yang membuatnya berguna
# --------------------------------------------
print("")
print("--- hash: panjang keluaran tidak bergantung masukan ---")
CONTOH = ["a", "kucing", "kucing" * 1000]
for teks in CONTOH:
    h = hashlib.sha256(teks.encode()).hexdigest()
    label = teks if len(teks) <= 10 else ("(" + str(len(teks))
                                          + " karakter)")
    print("  " + label.ljust(18) + h[:32] + "...")
print("")
print("  Ketiganya 256 bit. Masukan satu huruf dan masukan enam")
print("  ribu huruf menghasilkan keluaran sepanjang sama.")

# --------------------------------------------
# 5. Efek longsor
# --------------------------------------------
print("")
print("--- efek longsor: satu huruf berubah ---")
A, B = "kucing", "kucinh"
ha = hashlib.sha256(A.encode()).digest()
hb = hashlib.sha256(B.encode()).digest()
beda_bit = sum(bin(x ^ y).count("1") for x, y in zip(ha, hb))
print("  " + A + " -> " + ha.hex()[:40] + "...")
print("  " + B + " -> " + hb.hex()[:40] + "...")
print("")
print("  bit yang berbeda : " + str(beda_bit) + " dari 256  ("
      + ("%.1f%%" % (beda_bit / 256 * 100)) + ")")
print("")
print("  Satu huruf berubah, dan sekitar SETENGAH bit keluaran")
print("  ikut berubah. Itu yang disebut efek longsor, dan itu")
print("  yang membuat hash tidak bisa 'didekati' sedikit-sedikit.")
print("")
print("  Kalau perubahan kecil menghasilkan hash yang mirip,")
print("  penyerang bisa menebak sambil memperbaiki tebakannya.")
print("  Karena longsor, tidak ada arah yang bisa diikuti.")

# --------------------------------------------
# 6. Hash BUKAN enkripsi
# --------------------------------------------
print("")
print("--- kenapa hash tidak bisa dibalik ---")
print("  Masukan sepanjang APA PUN dipetakan ke 256 bit.")
print("")
print("  Jumlah berkas 1 KB yang mungkin  : 2^8192")
print("  Jumlah nilai hash yang mungkin   : 2^256")
print("")
print("  Jadi ada 2^7936 berkas berbeda untuk tiap nilai hash.")
print("  Membalik hash bukan sulit -- ia TIDAK BERMAKNA, karena")
print("  jawabannya tak terhitung banyaknya.")
print("")
print("  Yang bisa dilakukan penyerang cuma MENEBAK masukan lalu")
print("  membandingkan hasilnya. Itu sebabnya kata sandi pendek")
print("  tetap ketemu meski hash-nya tidak bisa dibalik.")

# --------------------------------------------
# 7. Kenapa hash kata sandi harus DIGARAMI
# --------------------------------------------
print("")
print("--- garam: kata sandi sama, hash harus berbeda ---")
BOCOR = [("andi", "kucing123"), ("budi", "rahasia"),
         ("citra", "kucing123"), ("dedi", "kucing123")]
print("  TANPA garam:")
tanpa = {}
for nama, sandi in BOCOR:
    h = hashlib.sha256(sandi.encode()).hexdigest()
    tanpa.setdefault(h, []).append(nama)
    print("    " + nama.ljust(8) + h[:24] + "...")
sama = [v for v in tanpa.values() if len(v) > 1]
print("")
print("  Kelompok berhash identik: " + str(len(sama)))
for v in sama:
    print("    " + ", ".join(v) + " -> kata sandinya SAMA")
print("")
print("  Penyerang belum tahu kata sandinya, tetapi sudah tahu")
print("  tiga orang ini memakai kata sandi yang sama. Menebak")
print("  satu berarti membuka tiga akun.")
print("")
print("  DENGAN garam (garam berbeda per pengguna):")
GARAM = {"andi": "x7f2", "budi": "q9a1", "citra": "m3k8",
         "dedi": "b5t0"}
dengan = {}
for nama, sandi in BOCOR:
    h = hashlib.sha256((GARAM[nama] + sandi).encode()).hexdigest()
    dengan.setdefault(h, []).append(nama)
    print("    " + nama.ljust(8) + h[:24] + "...")
sama2 = [v for v in dengan.values() if len(v) > 1]
print("")
print("  Kelompok berhash identik: " + str(len(sama2)))
print("")
print("  Kata sandinya tetap sama, hash-nya sekarang berbeda")
print("  semua. Dan tabel hash siap pakai (rainbow table) jadi")
print("  tidak berguna, karena tabel itu harus dibuat ulang")
print("  untuk SETIAP garam.")

# --------------------------------------------
# 8. Hash saja tidak membuktikan siapa
# --------------------------------------------
print("")
print("--- hash, HMAC, tanda tangan: apa yang dijamin ---")
JAMIN = [
    ("Hash saja",        "YA", "tidak", "tidak",
     "siapa pun bisa hitung ulang"),
    ("HMAC (kunci sama)", "YA", "YA", "tidak",
     "penerima juga bisa membuatnya"),
    ("Tanda tangan digital", "YA", "YA", "YA",
     "hanya pemilik kunci privat bisa"),
]
print("  " + "cara".ljust(22) + "utuh".rjust(6) + "asli".rjust(6)
      + "tak bisa".rjust(10))
print("  " + "".ljust(22) + "".rjust(6) + "".rjust(6)
      + "disangkal".rjust(10))
for nama, a, b, c, catat in JAMIN:
    print("  " + nama.ljust(22) + a.rjust(6) + b.rjust(6)
          + c.rjust(10))
    print("      " + catat)
print("")
KUNCI = b"kunci-bersama-rahasia"
PESAN = b"transfer 5000000 ke rekening 12345"
tag = hmac.new(KUNCI, PESAN, hashlib.sha256).hexdigest()
print("  HMAC pesan di atas: " + tag[:32] + "...")
print("")
print("  Tanpa kunci itu, tag ini tidak bisa dibuat. Jadi ia")
print("  membuktikan pesan datang dari pemegang kunci -- sesuatu")
print("  yang hash biasa tidak bisa lakukan sama sekali.")
print("")
print("  Tapi karena kuncinya dipegang KEDUA pihak, penerima juga")
print("  bisa membuat tag itu. Karena itu HMAC tidak bisa dipakai")
print("  untuk membantah 'saya tidak pernah mengirimnya'.")
print("")
print("  Yang bisa: tanda tangan digital, karena kunci privatnya")
print("  cuma dipegang satu pihak.")

# --------------------------------------------
# 9. Bahaya memakai ulang kunci pada XOR
# --------------------------------------------
print("")
print("--- kenapa jangan merancang sandi sendiri ---")
def xor(data, kunci):
    return bytes(b ^ kunci[i % len(kunci)] for i, b in enumerate(data))

K = b"kuncirahasia"
P1 = b"SALDO ANDI 500"
P2 = b"SALDO BUDI 900"
C1, C2 = xor(P1, K), xor(P2, K)
print("  Sandi XOR dengan kunci dipakai untuk DUA pesan:")
print("    sandi 1 : " + C1.hex())
print("    sandi 2 : " + C2.hex())
print("")
gabung = bytes(a ^ b for a, b in zip(C1, C2))
print("  Penyerang meng-XOR kedua sandi itu:")
print("    hasil   : " + gabung.hex())
print("")
print("  Kuncinya HILANG dari hasil itu, karena K XOR K = 0.")
print("  Yang tersisa: pesan1 XOR pesan2.")
print("")
tebak = bytes(a ^ b for a, b in zip(gabung, P1))
print("  Kalau penyerang menebak pesan 1 benar, ia langsung")
print("  mendapat pesan 2:")
print("    " + repr(tebak.decode()))
print("")
print("  Ia tidak perlu tahu kuncinya sama sekali.")
print("")
print("  Kesalahannya bukan XOR-nya -- XOR dengan kunci sekali")
print("  pakai sepanjang pesan justru tidak bisa dipecahkan.")
print("  Kesalahannya MEMAKAI ULANG kunci, dan kesalahan seperti")
print("  ini yang selalu muncul pada rancangan sendiri.")
print("")
print("  Itu sebabnya kaidahnya keras: pakai pustaka yang sudah")
print("  diperiksa banyak orang, dan jangan menyusun primitifnya")
print("  sendiri.")` },
  output: `--- simetris vs asimetris ---
  Kunci
      simetris  : SATU kunci, dipakai bersama
      asimetris : SEPASANG: publik & privat
  Enkripsi
      simetris  : kunci yang sama membuka
      asimetris : publik menutup, privat membuka
  Kecepatan
      simetris  : cepat, cocok untuk data besar
      asimetris : lambat, ratusan sampai ribuan kali
  Masalahnya
      simetris  : bagaimana kuncinya dikirim?
      asimetris : bagaimana memastikan publiknya asli?
  Contoh
      simetris  : AES, ChaCha20
      asimetris : RSA, ECDSA, X25519

--- berapa kunci dibutuhkan? ---
    peserta   kunci simetris   pasangan asimetris
          2                1                    2
         10               45                   10
        100            4.950                  100
       1000          499.500                1.000

  Simetris tumbuh KUADRAT: tiap pasang butuh kunci
  sendiri. Seribu peserta butuh 499.500 kunci, dan
  masing-masing harus dikirim lewat jalur yang aman
  -- padahal jalur aman itulah yang sedang dibangun.

  Asimetris tumbuh LURUS: tiap orang satu pasang, dan
  kunci publiknya boleh disebar terbuka.

--- hibrida: cara TLS bekerja ---
  1. Peladen kirim sertifikat berisi kunci PUBLIK-nya
  2. Peramban periksa sertifikat itu ditandatangani CA
  3. Keduanya sepakati satu kunci SIMETRIS acak
  4. Seluruh data sesudahnya dienkripsi simetris

  Asimetris cuma dipakai di langkah 1-3, untuk data
  sebesar beberapa ratus byte. Sesudah itu ia ditinggal
  karena terlalu lambat.

  Ini pola yang berulang di banyak sistem: asimetris
  menyelesaikan masalah PERTUKARAN KUNCI, simetris
  mengerjakan pengangkutan datanya.

--- hash: panjang keluaran tidak bergantung masukan ---
  a                 ca978112ca1bbdcafac231b39a23dc4d...
  kucing            1c575651a095af2dffb21413df381064...
  (6000 karakter)   9ef7c7019576679d668b0919960ee79c...

  Ketiganya 256 bit. Masukan satu huruf dan masukan enam
  ribu huruf menghasilkan keluaran sepanjang sama.

--- efek longsor: satu huruf berubah ---
  kucing -> 1c575651a095af2dffb21413df381064614f9d8d...
  kucinh -> 1ab643e23ccd15abd326176a6aa5f3f5369dd145...

  bit yang berbeda : 121 dari 256  (47.3%)

  Satu huruf berubah, dan sekitar SETENGAH bit keluaran
  ikut berubah. Itu yang disebut efek longsor, dan itu
  yang membuat hash tidak bisa 'didekati' sedikit-sedikit.

  Kalau perubahan kecil menghasilkan hash yang mirip,
  penyerang bisa menebak sambil memperbaiki tebakannya.
  Karena longsor, tidak ada arah yang bisa diikuti.

--- kenapa hash tidak bisa dibalik ---
  Masukan sepanjang APA PUN dipetakan ke 256 bit.

  Jumlah berkas 1 KB yang mungkin  : 2^8192
  Jumlah nilai hash yang mungkin   : 2^256

  Jadi ada 2^7936 berkas berbeda untuk tiap nilai hash.
  Membalik hash bukan sulit -- ia TIDAK BERMAKNA, karena
  jawabannya tak terhitung banyaknya.

  Yang bisa dilakukan penyerang cuma MENEBAK masukan lalu
  membandingkan hasilnya. Itu sebabnya kata sandi pendek
  tetap ketemu meski hash-nya tidak bisa dibalik.

--- garam: kata sandi sama, hash harus berbeda ---
  TANPA garam:
    andi    87a858578d3ec546ea037f4b...
    budi    541e984103d4099bb8383050...
    citra   87a858578d3ec546ea037f4b...
    dedi    87a858578d3ec546ea037f4b...

  Kelompok berhash identik: 1
    andi, citra, dedi -> kata sandinya SAMA

  Penyerang belum tahu kata sandinya, tetapi sudah tahu
  tiga orang ini memakai kata sandi yang sama. Menebak
  satu berarti membuka tiga akun.

  DENGAN garam (garam berbeda per pengguna):
    andi    4bfdc57633209a7a23f3ac1c...
    budi    c0cdc7159a8162a33c1f7636...
    citra   7f67e4c3cf143c896e8fb1f9...
    dedi    3ba2559609f6bf300e01a842...

  Kelompok berhash identik: 0

  Kata sandinya tetap sama, hash-nya sekarang berbeda
  semua. Dan tabel hash siap pakai (rainbow table) jadi
  tidak berguna, karena tabel itu harus dibuat ulang
  untuk SETIAP garam.

--- hash, HMAC, tanda tangan: apa yang dijamin ---
  cara                    utuh  asli  tak bisa
                                     disangkal
  Hash saja                 YA tidak     tidak
      siapa pun bisa hitung ulang
  HMAC (kunci sama)         YA    YA     tidak
      penerima juga bisa membuatnya
  Tanda tangan digital      YA    YA        YA
      hanya pemilik kunci privat bisa

  HMAC pesan di atas: d3b7ee226ce150b1ff4864a6597c6d56...

  Tanpa kunci itu, tag ini tidak bisa dibuat. Jadi ia
  membuktikan pesan datang dari pemegang kunci -- sesuatu
  yang hash biasa tidak bisa lakukan sama sekali.

  Tapi karena kuncinya dipegang KEDUA pihak, penerima juga
  bisa membuat tag itu. Karena itu HMAC tidak bisa dipakai
  untuk membantah 'saya tidak pernah mengirimnya'.

  Yang bisa: tanda tangan digital, karena kunci privatnya
  cuma dipegang satu pihak.

--- kenapa jangan merancang sandi sendiri ---
  Sandi XOR dengan kunci dipakai untuk DUA pesan:
    sandi 1 : 3834222726522026253a49545b45
    sandi 2 : 383422272652233d253a49585b45

  Penyerang meng-XOR kedua sandi itu:
    hasil   : 000000000000031b0000000c0000

  Kuncinya HILANG dari hasil itu, karena K XOR K = 0.
  Yang tersisa: pesan1 XOR pesan2.

  Kalau penyerang menebak pesan 1 benar, ia langsung
  mendapat pesan 2:
    'SALDO BUDI 900'

  Ia tidak perlu tahu kuncinya sama sekali.

  Kesalahannya bukan XOR-nya -- XOR dengan kunci sekali
  pakai sepanjang pesan justru tidak bisa dipecahkan.
  Kesalahannya MEMAKAI ULANG kunci, dan kesalahan seperti
  ini yang selalu muncul pada rancangan sendiri.

  Itu sebabnya kaidahnya keras: pakai pustaka yang sudah
  diperiksa banyak orang, dan jangan menyusun primitifnya
  sendiri.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Enkripsi simetris (AES)', waktu: 'O(n)', memori: 'n = panjang data, sangat cepat per byte' },
      { operasi: 'Enkripsi asimetris (RSA)', waktu: 'O(k^3)', memori: 'k = panjang kunci, ratusan kali lebih lambat' },
      { operasi: 'Hash SHA-256', waktu: 'O(n)', memori: 'O(1), keadaan tetap 256 bit' },
      { operasi: 'Kunci simetris untuk N peserta', waktu: 'O(N^2)', memori: 'N(N-1)/2 kunci harus dibagikan' },
      { operasi: 'Pasangan asimetris untuk N peserta', waktu: 'O(N)', memori: 'satu pasang per orang' },
      { operasi: 'Menebak kata sandi ber-entropi b bit', waktu: 'O(2^b)', memori: 'inilah yang sesungguhnya diserang' }
    ],
    intuisi: `Dua baris tengah menjelaskan seluruh rancangan TLS. Asimetris \`O(k^3)\` dengan tetapan yang besar, sehingga memakainya untuk seluruh data akan melumpuhkan peladen. Simetris \`O(n)\` dengan tetapan kecil, sehingga bisa mengenkripsi video sambil ditonton.

Maka pembagian kerjanya menjadi keharusan teknis, bukan pilihan gaya: yang lambat mengangkut kunci, yang cepat mengangkut data.

Dua baris berikutnya, \`O(N^2)\` lawan \`O(N)\`, adalah alasan historis kriptografi asimetris ditemukan. Bukan karena ia lebih aman — karena tanpanya jumlah kunci yang harus dibagikan tumbuh sampai mustahil dikelola.

Dan baris terakhir yang paling sering dilupakan: yang diserang bukan \`2^256\` ruang hash, melainkan \`2^b\` ruang kata sandi. Kata sandi berentropi 28 bit tetap jatuh dalam sekejap di belakang hash 256 bit yang sempurna, karena penyerang tidak pernah menyentuh hash-nya.`
  },

  proyek: [
    {
      nama: 'SertiChain (tugas blockchain, Flask)',
      isi: `Sidik jari sertifikat dihitung dengan SHA-256 dari lima field yang digabung dengan pemisah \`||\`: nomor, nama, program, penerbit, dan tanggal. Komentar di kodenya menjelaskan alasannya: urutan field dibakukan supaya masukan yang sama selalu menghasilkan hash yang sama. Yang disimpan di rantai hanya hash itu, bukan data aslinya.

Langkah lanjutannya: pemisah \`||\` masih bisa rancu bila sebuah field berisi \`||\` sendiri, karena dua sertifikat berbeda lalu menghasilkan teks gabungan yang sama. Menulis panjang setiap field sebelum isinya, atau memakai JSON dengan kunci terurut, menutup celah itu.`
    },
    {
      nama: 'Lab pentest dan rebuild E-Office',
      isi: `Di lab pentest, hash kata sandi aplikasi target tersimpan dengan MD5 sehingga bisa dipecahkan dengan wordlist, dan sebuah berkas rahasia sistem menyimpan kata sandi dalam teks biasa. Rebuild portal E-Office dari Kerja Praktik memakai kebalikannya: fungsi hash kata sandi bawaan Laravel, yang bergaram dan sengaja lambat.

Dua sistem itu memperlihatkan dalam versi sungguhan kenapa langkah 3 sampai 5 di Langkah Praktik topik ini ada: hash yang cepat bisa dipecahkan dengan daftar tebakan, sedangkan hash bergaram yang sengaja lambat membuat cara itu jauh lebih mahal.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyebut hash sebagai bentuk enkripsi yang tidak bisa dibalik.',
      kenapa: 'Enkripsi memetakan satu masukan ke satu keluaran yang bisa dikembalikan dengan kunci, sedangkan hash memetakan ruang masukan tak terbatas ke keluaran berpanjang tetap sehingga tak terhitung banyaknya masukan memberi hash yang sama. Membalik hash bukan sulit, melainkan tidak bermakna.',
      benar: 'Pakai istilah hash untuk keutuhan dan verifikasi, dan enkripsi hanya untuk data yang perlu dibaca kembali.'
    },
    {
      salah: 'Menyimpan kata sandi dengan hash cepat seperti MD5 atau SHA-256.',
      kenapa: 'Hash cepat justru menguntungkan penyerang, karena ia bisa mencoba miliaran tebakan per detik di GPU. Kekuatan hash terhadap tabrakan tidak melindungi kata sandi, sebab yang diserang adalah ruang kata sandinya, bukan hash-nya.',
      benar: 'Pakai fungsi yang sengaja lambat seperti bcrypt, Argon2, atau PBKDF2 dengan ratusan ribu putaran.'
    },
    {
      salah: 'Memakai satu garam yang sama untuk seluruh pengguna.',
      kenapa: 'Garam tunggal masih membuat kata sandi yang sama menghasilkan hash yang sama, sehingga penyerang tetap bisa melihat pengguna mana yang memakai kata sandi identik dan satu tebakan tetap membuka banyak akun. Tabel siap pakai juga cukup dibuat sekali untuk garam itu.',
      benar: 'Bangkitkan garam acak per pengguna dan simpan bersama hash-nya, karena garam tidak perlu dirahasiakan.'
    },
    {
      salah: 'Mengandalkan garam untuk memperlambat pemecahan kata sandi.',
      kenapa: 'Garam tidak mengubah kecepatan menghitung satu hash sama sekali, sehingga waktu memecahkan satu kata sandi tetap sama. Fungsi garam adalah mencegah satu tebakan dipakai untuk seluruh pengguna dan mematikan tabel siap pakai.',
      benar: 'Pakai garam untuk memisahkan pengguna, dan pakai fungsi berbiaya tinggi untuk memperlambat tiap tebakan.'
    },
    {
      salah: 'Memakai ulang IV, nonce, atau kunci aliran pada dua pesan berbeda.',
      kenapa: 'Mode aliran bekerja dengan meng-XOR data dengan aliran kunci, sehingga dua pesan beraliran sama bisa di-XOR untuk menghilangkan kuncinya sepenuhnya. Penyerang lalu membaca kedua pesan tanpa pernah mengetahui kuncinya.',
      benar: 'Pastikan nonce selalu baru untuk setiap operasi, dan pilih antarmuka pustaka yang mengurusnya sendiri.'
    },
    {
      salah: 'Memakai HMAC sebagai bukti bahwa pengirim tidak bisa menyangkal pesannya.',
      kenapa: 'Kunci HMAC dipegang kedua pihak, sehingga penerima juga mampu membuat tag yang sah. Karena itu tag tersebut tidak bisa membedakan pesan yang dibuat pengirim dari pesan yang dibuat penerima.',
      benar: 'Pakai tanda tangan digital dengan kunci privat yang hanya dipegang pengirim bila sifat tidak bisa disangkal dibutuhkan.'
    },
    {
      salah: 'Mengenkripsi data dengan mode ECB karena tersedia dan paling sederhana.',
      kenapa: 'Mode ECB menyandikan setiap blok secara terpisah, sehingga blok masukan yang sama selalu menghasilkan blok sandi yang sama. Pola dalam data tetap terlihat setelah dienkripsi, dan penyerang bisa menyusun ulang atau mengganti blok tanpa mengetahui kuncinya.',
      benar: 'Pakai mode terautentikasi seperti AES-GCM lewat antarmuka pustaka tingkat tinggi yang tidak menawarkan ECB sebagai pilihan.'
    }
  ],

  analogi: `Bayangkan tiga alat berbeda di sebuah kantor pos, dan orang sering memakai yang satu untuk pekerjaan yang lain.

**Alat pertama: kotak berkunci.** Kamu memasukkan surat, menguncinya, dan mengirimkannya. Penerima harus punya **kunci yang sama** untuk membukanya.

Itu enkripsi simetris. Cepat, praktis, dan punya satu masalah besar: **bagaimana kuncinya sampai ke penerima?** Kalau dikirim lewat pos yang sama, siapa pun yang bisa mencuri surat juga bisa mencuri kunci.

Dan masalahnya membesar dengan cepat. Untuk berkirim rahasia dengan 100 orang, kamu butuh 100 kunci berbeda — dan masing-masing harus diserahkan langsung, bertemu muka.

**Alat kedua: kotak surat berlubang.** Siapa pun bisa memasukkan surat lewat lubangnya. Hanya pemiliknya yang punya kunci untuk **mengeluarkannya**.

Itu enkripsi asimetris. Lubangnya boleh dipasang di jalan dan diberitahukan ke semua orang — itu kunci publik. Kunci pengeluarnya cuma satu, dipegang pemiliknya — itu kunci privat.

Masalah pengiriman kunci hilang seluruhnya. Kelemahannya: memasukkan surat lewat lubang itu **lambat dan cuma untuk surat kecil**.

Jadi yang dilakukan di kenyataan: kamu masukkan **kunci kotak berkunci** lewat lubang itu. Sesudah penerima punya kuncinya, kalian berkirim paket besar dengan kotak berkunci yang cepat.

Itu persis cara kerja setiap halaman \`https\` yang kamu buka.

**Alat ketiga: segel lilin.**

Segel tidak menyembunyikan apa pun. Suratnya masih bisa dibaca siapa saja yang membukanya. Yang dilakukan segel: menunjukkan **apakah surat sudah dibuka**.

Itu hash. Ia bukan enkripsi, dan tidak pernah bermaksud jadi enkripsi.

Sekarang perhatikan sesuatu yang penting tentang segel biasa: **siapa pun bisa membeli lilin.** Orang yang membuka suratmu bisa menyegelnya kembali dengan lilin yang sama.

Jadi segel biasa cuma melindungi terhadap **kecelakaan**, bukan terhadap orang yang berniat.

Kecuali kalau segelnya dibuat dengan **cincin cap yang hanya kamu miliki**. Sekarang segel itu tidak cuma menunjukkan surat belum dibuka — ia menunjukkan **kamu** yang mengirimnya.

Itu tanda tangan digital.

Dan versi di tengah: kamu dan penerima punya **cincin cap yang sama**. Cukup untuk memastikan surat datang dari salah satu dari kalian dua, tetapi kalau nanti ada perselisihan, kamu tidak bisa membuktikan bukan penerima yang membuatnya sendiri.

Itu HMAC.

**Terakhir, soal merancang sendiri.**

Bayangkan kamu punya cara sendiri: setiap huruf digeser sesuai satu kata sandi yang berulang. Kamu mengujinya, dan hasilnya terlihat seperti sampah — tidak ada satu kata pun yang bisa dibaca.

Lalu kamu mengirim **dua** surat dengan kata sandi yang sama.

Seseorang yang punya kedua surat itu menumpuknya dan membandingkan huruf per huruf. Kata sandinya **lenyap dari perbandingan itu**, karena ia sama pada keduanya. Yang tersisa: hubungan antara surat pertama dan surat kedua.

Dan karena surat manusia selalu punya bagian yang bisa diduga — "Kepada", "Hormat saya", nama bulan — ia mulai dari situ, lalu merambat.

Kedua suratmu terbaca, dan ia tidak pernah tahu kata sandimu.

Yang menyesatkan: hasil ujimu tadi **benar**. Satu surat memang tidak bisa dibaca. Kelemahannya cuma muncul pada surat **kedua**, dan tidak ada cara menemukannya dengan menguji seperti kamu menguji.

Itu bentuk khas kesalahan kripto: **ia tidak muncul pada pengujian, ia muncul pada pemakaian.**`,

  latihan: [
    'Hitung SHA-256 dari tiga masukan berpanjang sangat berbeda, lalu jelaskan akibat panjang keluaran yang selalu sama.',
    'Ambil dua kata yang beda satu huruf, lalu hitung berapa bit hash-nya berbeda dan bandingkan dengan 128.',
    'Jelaskan bagaimana penyerang bisa memakai teknik pendakian bukit bila fungsi hash tidak punya efek longsor.',
    'Hitung berapa banyak berkas satu kilobyte yang berbeda memetakan ke satu nilai hash 256 bit, lalu jelaskan artinya bagi gagasan membalik hash.',
    'Simulasikan basis data empat pengguna dengan kata sandi berulang, lalu tunjukkan hash identiknya tanpa garam dan hilangnya dengan garam.',
    'Ganti hash cepat di satu aplikasimu dengan PBKDF2 berputaran tinggi, lalu ukur berapa lama satu verifikasi memakan waktu.',
    'Untuk satu pesan yang sama, hitung hash, HMAC, dan jelaskan apa yang dijamin masing-masing serta apa yang tidak.',
    'Jelaskan kenapa HMAC tidak bisa dipakai membantah pengiriman, lalu sebutkan satu kasus nyata di mana sifat itu penting.',
    'Sandikan dua pesan dengan kunci XOR yang sama, lalu pecahkan pesan kedua dengan menebak pesan pertama.',
    'Cari satu contoh pemakaian pustaka kripto yang benar tetapi keputusannya salah, seperti nonce berulang atau mode ECB, lalu jelaskan akibatnya.'
  ],
  kunci: [
    {
      petunjuk: `\`hashlib.sha256(b).hexdigest()\` untuk "a", satu paragraf, dan satu juta huruf.`,
      bahasa: 'python',
      kode: `import hashlib
for nama, isi in (("satu huruf", b"a"), ("satu kalimat", b"harga beras naik lagi pekan ini"), ("satu juta huruf", b"a" * 1_000_000)):
    s = hashlib.sha256(isi).hexdigest()
    print(f"{nama:<16}{len(isi):>8} byte -> {len(s) * 4} bit  {s[:24]}...")`,
      keluaran: `satu huruf             1 byte -> 256 bit  ca978112ca1bbdcafac231b3...
satu kalimat          31 byte -> 256 bit  087ba4d1bdd5021fa27edb3e...
satu juta huruf  1000000 byte -> 256 bit  cdc76e5c9914fb9281a1c7e2...`,
      catatan: `**Akibat panjangnya selalu sama:**

- Hash **tidak membocorkan panjang** masukannya
- Dua berkas besar bisa dibandingkan dengan 32 byte saja, tanpa mengirim berkasnya
- Kolom basis datanya bisa berukuran tetap, \`CHAR(64)\`
- Masukan yang mungkin jauh lebih banyak daripada keluarannya, jadi **pasti ada dua masukan yang hash-nya sama**. Yang dijanjikan hanya bahwa tidak ada yang sanggup menemukannya`
    },
    {
      petunjuk: 'XOR kedua hash, lalu hitung bit yang bernilai 1. Ulangi untuk banyak pasangan supaya tahu mana yang kebetulan.',
      bahasa: 'python',
      kode: `import hashlib
def beda(a, b):
    x, y = (int.from_bytes(hashlib.sha256(t.encode()).digest(), "big") for t in (a, b))
    return (x ^ y).bit_count()

for a, b in (("padi", "padu"), ("kucing", "kucinh"), ("bola", "bolu")):
    print(f"{a} / {b}: {beda(a, b)} dari 256 bit")
semua = [beda(f"kata{i}", f"kata{i + 1}") for i in range(5000)]
print("5000 pasangan: rata-rata", round(sum(semua) / 5000, 1), " terkecil", min(semua), " terbesar", max(semua))`,
      keluaran: `padi / padu: 115 dari 256 bit
kucing / kucinh: 121 dari 256 bit
bola / bolu: 122 dari 256 bit
5000 pasangan: rata-rata 128.0  terkecil 98  terbesar 159`,
      catatan: `Rata-ratanya hampir tepat **128**, yaitu separuh. Itu persis yang terjadi kalau setiap bit ditentukan dengan melempar koin.

Satu pasangan bisa memberi 115 atau 140, dan itu wajar. Yang akan mengkhawatirkan adalah kalau **rata-ratanya** jauh dari 128.`
    },
    {
      petunjuk: 'Bayangkan hash buruk yang keluarannya makin mirip kalau tebakannya makin dekat.',
      jawab: 'Penyerang menebak satu huruf demi satu huruf, dan setiap kali memilih yang keluarannya paling mirip.',
      bahasa: 'python',
      kode: `import hashlib
from string import ascii_lowercase as abjad
def buruk(t): return [(ord(c) * 7 + 3) % 256 for c in t]          # setiap huruf berdiri sendiri
def baik(t): return list(hashlib.sha256(t.encode()).digest())
def mirip(a, b): return sum(x == y for x, y in zip(a, b))

def daki(hash_, sasaran, n):
    tebak, coba = ["a"] * n, 0
    for i in range(n):
        nilai = []
        for c in abjad:
            tebak[i] = c; coba += 1
            nilai.append((mirip(hash_("".join(tebak)), sasaran), c))
        tebak[i] = max(nilai)[1]
    return "".join(tebak), coba

for nama, f in (("hash buruk", buruk), ("SHA-256", baik)):
    hasil, coba = daki(f, f("rahasia"), 7)
    print(f"{nama:<11} tebakan akhir: {hasil:<8} benar: {hasil == 'rahasia'}  ({coba} percobaan)")
print("mencoba semuanya:", format(26 ** 7, ","), "percobaan")`,
      keluaran: `hash buruk  tebakan akhir: rahasia  benar: True  (182 percobaan)
SHA-256     tebakan akhir: xjaaaaa  benar: False  (182 percobaan)
mencoba semuanya: 8,031,810,176 percobaan`,
      catatan: 'Hash buruk itu jatuh dalam **182** percobaan, dan mencoba semuanya butuh 8 miliar. Efek longsor menghilangkan petunjuk "sudah makin dekat", sehingga yang tersisa hanya mencoba semuanya.'
    },
    {
      petunjuk: 'Berkas 1 KB = 8192 bit. Bagi 2^8192 dengan 2^256.',
      jawab: '2^8192 / 2^256 = **2^7936** berkas untuk setiap nilai hash.',
      bahasa: 'python',
      kode: `n = 2 ** (8192 - 256)
print("banyak angka desimalnya:", len(str(n)))
print("sebagai pembanding, atom di alam semesta kira-kira punya 81 angka")`,
      keluaran: `banyak angka desimalnya: 2389
sebagai pembanding, atom di alam semesta kira-kira punya 81 angka`,
      catatan: `**Artinya bagi "membalik hash":** misalkan ada mesin ajaib yang memberi semua masukan untuk satu hash. Jawabannya sebuah daftar yang tidak mungkin ditulis, dan tidak ada cara mengetahui mana yang asli.

Jadi situs yang menawarkan "dekripsi SHA-256" sebenarnya tidak membalik apa pun. Ia punya tabel berisi kata-kata umum beserta hash-nya. Kalau masukanmu bukan kata umum, ia tidak menemukan apa-apa.`
    },
    {
      petunjuk: 'Hash dulu tanpa garam. Lalu tambahkan byte acak yang berbeda untuk setiap orang.',
      bahasa: 'python',
      kode: `import hashlib
from collections import Counter
pengguna = {"ani": "kucing123", "budi": "hujan-sore", "citra": "kucing123", "dodi": "kucing123"}
tanpa = {n: hashlib.sha256(s.encode()).hexdigest()[:16] for n, s in pengguna.items()}
# garamnya dibuat tetap supaya hasilnya bisa diulang; aslinya: secrets.token_bytes(16)
dengan = {n: hashlib.sha256(bytes([i]) * 16 + s.encode()).hexdigest()[:16] for i, (n, s) in enumerate(pengguna.items(), 1)}
print("nama    tanpa garam        dengan garam")
for n in pengguna:
    print(f"{n:<8}{tanpa[n]:<19}{dengan[n]}")
print("hash yang muncul berulang, tanpa garam :", [c for c in Counter(tanpa.values()).values() if c > 1])
print("hash yang muncul berulang, dengan garam:", [c for c in Counter(dengan.values()).values() if c > 1])`,
      keluaran: `nama    tanpa garam        dengan garam
ani     87a858578d3ec546   aa9f8c23bf31d52e
budi    85b5e1268e119cc1   7326173d7a9b7710
citra   87a858578d3ec546   fad855be60e55bb7
dodi    87a858578d3ec546   6f8059aa3ea785b3
hash yang muncul berulang, tanpa garam : [3]
hash yang muncul berulang, dengan garam: []`,
      catatan: `Tanpa garam, siapa pun yang mendapat tabelnya langsung tahu ani, citra, dan dodi memakai sandi yang sama. Menebak satu berarti membuka tiga.

Garamnya disimpan **di sebelah** hash-nya, dan tidak perlu dirahasiakan. Tugasnya hanya membuat setiap baris harus dikerjakan sendiri-sendiri.

SHA-256 di sini hanya untuk memperlihatkan garamnya. Untuk sandi sungguhan pakai fungsi yang lambat, seperti di soal berikutnya.`
    },
    {
      petunjuk: `\`hashlib.pbkdf2_hmac("sha256", sandi, garam, 600_000)\`, lalu ukur dengan \`time.perf_counter()\`.`,
      bahasa: 'python',
      kode: `import hashlib, hmac, secrets, time
PUTARAN = 600_000

def simpan(sandi):
    garam = secrets.token_bytes(16)
    h = hashlib.pbkdf2_hmac("sha256", sandi.encode(), garam, PUTARAN)
    return f"pbkdf2_sha256\${PUTARAN}\${garam.hex()}\${h.hex()}"

def cocok(sandi, tersimpan):
    _, putaran, garam, h = tersimpan.split("$")
    hitung = hashlib.pbkdf2_hmac("sha256", sandi.encode(), bytes.fromhex(garam), int(putaran))
    return hmac.compare_digest(hitung.hex(), h)

baris = simpan("kopi susu pagi")
print("benar:", cocok("kopi susu pagi", baris), " salah:", cocok("kopi susu", baris), " panjang baris:", len(baris))
t = time.perf_counter(); cocok("x", baris); lambat = time.perf_counter() - t
t = time.perf_counter(); [hashlib.sha256(b"x").digest() for _ in range(1000)]; cepat = (time.perf_counter() - t) / 1000
print("lebih dari 10.000 kali lebih lambat daripada satu SHA-256:", lambat / cepat > 10_000)`,
      keluaran: `benar: True  salah: False  panjang baris: 118
lebih dari 10.000 kali lebih lambat daripada satu SHA-256: True`,
      catatan: `Di laptop biasa, satu pemeriksaan memakan beberapa ratus milidetik. Pengguna tidak merasakannya, karena hanya terjadi sekali saat masuk. Penyerang merasakannya di setiap tebakan.

**Jumlah putarannya ikut disimpan** di setiap baris. Karena itu angkanya bisa dinaikkan tahun depan tanpa merusak sandi yang lama.

\`compare_digest\` dipakai supaya lama perbandingannya tidak bergantung pada berapa huruf yang sudah benar.`
    },
    {
      petunjuk: 'Hash bisa dihitung siapa saja. HMAC butuh kunci. Apa yang bisa dilakukan penyerang di tengah?',
      bahasa: 'python',
      kode: `import hashlib, hmac
KUNCI = b"kunci bersama toko dan bank"
pesan, palsu = b"transfer 50.000 ke rekening 12", b"transfer 50.000.000 ke rekening 99"
h = lambda p: hashlib.sha256(p).hexdigest()[:16]
tag = lambda p, k: hmac.new(k, p, hashlib.sha256).hexdigest()[:16]
terima_hash = lambda p, ekor: h(p) == ekor              # pemeriksaan di sisi penerima
terima_hmac = lambda p, ekor: tag(p, KUNCI) == ekor

print("pesan asli   hash:", terima_hash(pesan, h(pesan)), "  HMAC:", terima_hmac(pesan, tag(pesan, KUNCI)))
# penyerang di tengah mengganti pesannya, lalu menghitung ulang ekornya sebisanya
print("pesan palsu  hash:", terima_hash(palsu, h(palsu)), "  HMAC:", terima_hmac(palsu, tag(palsu, b"tebakan")))`,
      keluaran: `pesan asli   hash: True   HMAC: True
pesan palsu  hash: True   HMAC: False`,
      catatan: `| | Hash | HMAC |
|---|---|---|
| Berubah karena rusak di jalan | ketahuan | ketahuan |
| Diubah orang dengan sengaja | **tidak ketahuan** | ketahuan |
| Datang dari pemegang kunci | tidak | **ya** |
| Pengirimnya tidak bisa menyangkal | tidak | **tidak** |
| Isinya dirahasiakan | tidak | tidak |

Baris terakhir sering terlewat. HMAC tidak menyembunyikan apa pun. Kalau isinya rahasia, pesannya tetap harus dienkripsi.`
    },
    {
      petunjuk: 'Siapa saja yang bisa membuat tag yang sah? Kalau dua orang, apa yang bisa dikatakan masing-masing di depan hakim?',
      jawab: `Kuncinya dipegang **kedua** pihak. Tag yang sah hanya membuktikan "salah satu dari kami berdua yang membuatnya".

Kalau toko berkata "bank mengirim perintah ini, ini tag-nya", bank bisa menjawab "kalian juga punya kuncinya, jadi bisa saja kalian yang membuatnya". Tidak ada yang bisa memutuskan siapa yang benar.

**Tanda tangan digital** memakai kunci privat yang hanya dipegang satu pihak. Kalau tanda tangannya cocok dengan kunci publik bank, hanya bank yang bisa membuatnya.

**Kasus yang membutuhkannya:**

- **Kontrak elektronik:** salah satu pihak bisa mengingkari setelah harganya berubah
- **Pembaruan perangkat lunak:** jutaan orang harus bisa memeriksa bahwa pembuatnya asli. Kalau memakai HMAC, semua orang harus diberi kuncinya, dan semua orang bisa membuat pembaruan palsu

HMAC tetap pilihan yang tepat kalau kedua pihak saling percaya, misalnya dua layanan milikmu sendiri. Hitungannya jauh lebih cepat.`
    },
    {
      petunjuk: '(p1 ⊕ k) ⊕ (p2 ⊕ k) = p1 ⊕ p2. Kuncinya hilang.',
      bahasa: 'python',
      kode: `import random
random.seed(7)
xor = lambda a, b: bytes(x ^ y for x, y in zip(a, b))
p1 = b"Rapat dimulai pukul 08.00 di aula"
p2 = b"Sandi brankas diganti jadi 7391!!"
kunci = random.randbytes(len(p1))
s1, s2 = xor(p1, kunci), xor(p2, kunci)          # kunci yang sama dipakai dua kali

# penyerang hanya punya s1 dan s2, lalu menebak pesan pertama
gabung = xor(s1, s2)
print("tebakan benar :", xor(gabung, b"Rapat dimulai pukul 08.00 di aula").decode())
print("tebak awalnya :", xor(gabung, b"Rapat dimulai").decode())
print("tebakan salah :", xor(gabung, b"Rapat diundur")[-4:])`,
      keluaran: `tebakan benar : Sandi brankas diganti jadi 7391!!
tebak awalnya : Sandi brankas
tebakan salah : b'ucuh'`,
      catatan: `Kuncinya acak sempurna, dan penyerang tidak pernah mengetahuinya. Pesan keduanya tetap terbaca.

**Tidak perlu menebak semuanya sekaligus.** Baris kedua hanya menebak 13 huruf pertama, dan yang keluar langsung terbaca sebagai bahasa Indonesia. Itu tanda tebakannya benar, dan dari situ tebakannya diperpanjang sedikit demi sedikit. Tebakan yang salah menghasilkan huruf yang tidak masuk akal.`
    },
    {
      petunjuk: 'ECB menyandikan setiap blok sendiri-sendiri. Apa yang terjadi pada blok yang isinya sama?',
      jawab: `**Contoh: AES dalam mode ECB.** Pustakanya benar dan AES-nya tidak dipecahkan. Yang salah adalah modenya: dua blok yang isinya sama menghasilkan sandi yang sama.

Python murni tidak punya AES, jadi di sini blok sandinya ditiru dengan HMAC. Pola yang bocor sama persis.`,
      bahasa: 'python',
      kode: `import hashlib, hmac
KUNCI = b"kunci rahasia"
blok = lambda b: hmac.new(KUNCI, b, hashlib.sha256).hexdigest()[:6]
data = ["gaji=05jt", "gaji=05jt", "gaji=25jt", "gaji=05jt", "gaji=05jt"]
print("ECB:", [blok(d.encode()) for d in data])
nonce = b"n1"                       # nonce dan nomor blok ikut masuk, seperti pada mode CTR
print("CTR:", [blok(nonce + bytes([i]) + d.encode()) for i, d in enumerate(data)])`,
      keluaran: `ECB: ['332a46', '332a46', 'b04070', '332a46', '332a46']
CTR: ['a9603c', '981520', 'c13861', '0bf982', '25b31a']`,
      catatan: `Di ECB, siapa pun bisa melihat bahwa orang ketiga berbeda dari yang lain, tanpa membuka satu sandi pun.

**Yang seharusnya dipakai:** mode yang sekaligus memeriksa keutuhan, misalnya **AES-GCM**, dengan nonce baru untuk setiap pesan.

**Kesalahan kedua yang sering terjadi ada di situ:** memakai nonce yang sama dua kali pada GCM. Akibatnya sama dengan soal nomor 9, ditambah penyerang bisa memalsukan tag-nya.`
    }
  ]
});


TOPICS.push({
  id: 'kaminfo-identitas',
  judul: 'Identitas & Hak Akses: Kata Sandi, MFA, Peran',
  kategori: 'kaminfo',
  tag: ['autentikasi', 'entropi kata sandi', 'MFA', 'token sesi', 'RBAC', 'siklus hidup akses'],
  ringkas: 'Empat kata acak yang mudah diingat lebih kuat daripada enam karakter rumit yang sulit diingat.',

  fungsi: `**Menentukan siapa yang boleh masuk, dengan bukti apa, dan boleh melakukan apa setelah masuk.**

Terpakai di:

- **Setiap aplikasi** yang punya halaman masuk — dan hampir semua keputusan pentingnya diambil sekali, di awal, lalu sulit diubah
- **Menentukan aturan kata sandi** yang benar-benar menambah keamanan, bukan yang cuma menambah kerepotan
- **Membangkitkan token sesi** yang tidak bisa ditebak — kesalahan di sini membuka seluruh akun tanpa satu pun kata sandi dibobol
- **Merancang peran** pada sistem multipengguna, dan tahu kapan peran lebih baik daripada izin per orang
- **Meninjau hak akses** di organisasi — pekerjaan yang tidak ada yang meminta dan selalu berbuah

Yang paling berlawanan dengan naluri: **aturan "harus ada simbol dan angka" jauh lebih lemah daripada aturan "minimal empat kata".** Entropi tumbuh dari panjang dikali logaritma ragamnya, sehingga menambah panjang jauh lebih murah daripada menambah ragam karakter.

Dan keputusan yang paling menentukan bukan aturan kata sandinya, melainkan **cara menyimpannya**. Beralih dari SHA-256 ke bcrypt memperlambat penyerang **sepuluh juta kali**; mewajibkan satu simbol tambahan memperlambatnya beberapa kali saja.`,
  feynman: {
    inti: `Bayangkan masuk ke **gedung kantor**.

Di pintu depan, satpam memeriksa siapa kamu (**autentikasi**). Di setiap lantai, kartu aksesmu menentukan ruangan mana yang boleh dibuka (**otorisasi**). Dua hal ini berbeda: lolos pintu depan tidak berarti boleh masuk ruang server.

Kata sandi adalah sesuatu yang kamu **ketahui**, dan bisa dicuri tanpa kamu sadari. Menambah sesuatu yang kamu **miliki**, misalnya HP, membuat pencuri kata sandi masih tertahan. Itulah **MFA**.

Satpam yang baik juga curiga bila seseorang salah menyebut kata sandi lima kali dalam semenit. Dan kartu akses tidak diatur per orang satu per satu, melainkan per **jabatan**, sehingga saat seseorang pindah jabatan, cukup jabatannya yang diganti.`,
    istilah: [
      { awam: 'satpam memeriksa siapa kamu', teknis: 'autentikasi' },
      { awam: 'kartu akses per ruangan', teknis: 'otorisasi' },
      { awam: 'yang diketahui, dimiliki, dan melekat', teknis: 'tiga faktor autentikasi' },
      { awam: 'kata sandi ditambah HP', teknis: 'MFA' },
      { awam: 'curiga setelah lima kali salah', teknis: 'pembatasan percobaan login (rate limiting)' },
      { awam: 'kartu akses per jabatan', teknis: 'RBAC (role-based access control)' },
      { awam: 'hanya kunci ruangan yang dibutuhkan', teknis: 'least privilege' },
      { awam: 'kartu tamu yang kedaluwarsa sendiri', teknis: 'token sesi dengan masa berlaku' }
    ],
    uji: [
      'Kenapa lolos autentikasi tidak berarti boleh melakukan apa saja?',
      'Kata sandi ditambah pertanyaan rahasia: apakah itu dua faktor?',
      'Kenapa menyembunyikan tombol di menu bukan kontrol akses?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung entropi dan waktu pecah kata sandi, memilih cara penyimpanan berdasarkan angka, membangkitkan token sesi yang layak, dan menyusun peran beserta peninjauan berkalanya.',
    alat: ['Python untuk hitungan entropi dan waktu pecah', 'Satu aplikasi berhalaman masuk yang kamu punya kodenya', 'Daftar pengguna dan izinnya'],
    langkah: [
      { judul: 'Periksa apakah faktor kedua di sistemmu benar-benar faktor kedua',
        isi: `Kalau ada, tanyakan jenisnya. Kata sandi ditambah **pertanyaan rahasia** bukan MFA — keduanya "sesuatu yang diketahui", dan keduanya bocor dari kebocoran basis data yang sama.

MFA berarti faktor dari **jenis berbeda**: sesuatu yang diketahui, sesuatu yang dimiliki, atau sesuatu yang melekat.` },
      { judul: 'Hitung entropi beberapa kata sandi nyata',
        isi: `Pakai \`panjang x log2(ragam)\`. Hitung untuk satu kata sandi rumit-pendek dan satu rangkaian empat kata acak.

Hasilnya biasanya mengejutkan, dan itu bagian yang mendidik: yang rumit-pendek kalah. Setelah melihat angkanya, aturan kata sandi yang kamu tulis akan berubah.` },
      { judul: 'Hitung waktu pecah untuk tiga cara penyimpanan',
        isi: `Pakai laju tebakan yang masuk akal: sekitar 100 miliar per detik untuk SHA-256 di GPU, sekitar 10 ribu per detik untuk bcrypt.

Bandingkan hasilnya untuk kata sandi yang sama. Selisihnya sepuluh juta kali, dan itu keputusan yang **kamu** ambil sebagai pengembang — bukan keputusan pengguna.` },
      { judul: 'Ganti penyimpanan kata sandi di satu aplikasimu',
        isi: `Beralih ke bcrypt, Argon2, atau \`hashlib.pbkdf2_hmac\` berputaran ratusan ribu, dengan garam acak per pengguna.

Lalu ukur waktu satu verifikasi. Kalau di bawah sekitar 100 milidetik, putarannya masih bisa dinaikkan — dan menaikkannya adalah cara termurah menambah keamanan yang kamu punya.` },
      { judul: 'Uji kekuatan token sesimu',
        isi: `Cari tahu berapa **byte** token sesi di aplikasimu, dan dari mana keacakannya.

Panjang saja tidak cukup: token 32 byte yang dibangkitkan dari waktu sistem atau dari \`rand()\` biasa bisa dihitung ulang penyerang tanpa satu pun tebakan acak. Pakai sumber kriptografis.` },
      { judul: 'Susun peran, lalu hitung apa yang harus disunting saat kebijakan berubah',
        isi: `Bandingkan dua rancangan: izin diberikan langsung per pengguna, atau lewat beberapa peran.

Yang menentukan bukan jumlah pemberian izinnya, melainkan: **kalau satu aturan berubah, berapa tempat yang harus disunting?** Tanpa peran, jawabannya sebanyak penggunanya — dan yang terlewat tidak akan ada yang tahu.` },
      { judul: 'Petakan siklus hidup akses di organisasimu',
        isi: `Untuk lima tahap — masuk, pindah bagian, naik jabatan, cuti panjang, keluar — tulis apa yang **seharusnya** terjadi dan apa yang **benar-benar** terjadi.

Tahap pertama hampir selalu jalan. Yang lain hampir selalu tidak, dan sebabnya satu: memberi akses selalu ada yang meminta, mencabut tidak ada.` },
      { judul: 'Pasang kedaluwarsa, lalu jadwalkan peninjauan',
        isi: `Untuk akses yang sifatnya sementara, pasang tanggal kedaluwarsa sejak diberikan. Hak yang mati sendiri tidak butuh siapa pun mengingat mencabutnya.

Untuk sisanya, jadwalkan peninjauan berkala yang **jalan meski tidak ada yang meminta** — karena memang tidak akan ada yang meminta.` }
    ],
    cek: [
      'Aturan kata sandi di aplikasimu mengutamakan panjang, bukan keragaman karakter',
      'Kata sandi disimpan dengan fungsi berbiaya tinggi, dan kamu tahu berapa lama satu verifikasi memakan waktu',
      'Token sesimu minimal 16 byte dan berasal dari sumber acak kriptografis',
      'Ada akses di sistemmu yang kedaluwarsa sendiri, dan ada jadwal peninjauan yang tertulis'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — entropi, dan apa yang tersisa setelah kata sandi bocor',

  konsep: `Autentikasi adalah tempat di mana keputusan teknis kecil punya akibat yang sangat besar, dan di mana naluri paling sering menyesatkan.

**Tiga faktor**

| Faktor | Contoh | Sifatnya |
|---|---|---|
| Sesuatu yang **diketahui** | kata sandi, PIN, jawaban rahasia | bisa dicuri tanpa korban sadar |
| Sesuatu yang **dimiliki** | ponsel, token, kunci keamanan | hilangnya terasa, jadi cepat dilaporkan |
| Sesuatu yang **melekat** | sidik jari, wajah, suara | tidak bisa diganti kalau bocor |

MFA berarti faktor dari **jenis berbeda**. Kata sandi ditambah pertanyaan rahasia bukan MFA — keduanya "sesuatu yang diketahui", dan keduanya bocor dari kebocoran basis data yang sama.

Perhatikan sifat faktor ketiga, karena ia sering dipuji tanpa syarat: **sidik jari tidak bisa diganti.** Kata sandi yang bocor diganti dalam semenit; sidik jari yang bocor bocor selamanya.

Karena itu biometrik lebih cocok sebagai **pembuka kunci lokal** — membuka penyimpanan kredensial di perangkatmu sendiri — daripada sebagai kata sandi yang dikirim ke peladen.

**Entropi: mengukur kekuatan kata sandi**

\`bit = panjang x log2(ragam karakter)\`

| Kata sandi | Bit | Keterangan |
|---|---|---|
| kucing | 28 | huruf kecil saja |
| Kucing1 | 42 | campur huruf besar + angka |
| Gg7!x9 | 39 | campur + simbol |
| Gg7!x9Zq2# | 66 | campur + simbol |
| empat kata acak | 52 | dari daftar 7.776 kata |
| enam kata acak | 78 | dari daftar 7.776 kata |

Dua baris yang mengubah cara menulis aturan kata sandi:

- \`Gg7!x9\` — enam karakter rumit, sulit diingat, harus dicatat: **39 bit**
- **empat kata acak** — mudah diingat, mudah diketik: **52 bit**

Yang mudah diingat lebih kuat.

Sebabnya ada di bentuk rumusnya. Entropi tumbuh **lurus terhadap panjang**, tetapi cuma **logaritmik terhadap ragam**. Menambah simbol menaikkan ragam dari 62 ke 94 — dan \`log2\` dari keduanya cuma berbeda 0,6 bit per karakter. Menambah satu karakter menaikkan seluruh \`log2(ragam)\`, sekitar 6 bit.

Jadi satu karakter tambahan mengalahkan seluruh tambahan simbol.

Ada satu syarat yang harus jujur disebut: **kata-katanya harus benar-benar dipilih acak** dari daftar. "kucing makan nasi goreng" bukan empat kata acak — ia satu frasa yang mungkin muncul di korpus mana pun, dan entropinya jauh di bawah 52 bit.

**Waktu pecah: penyimpanan menentukan segalanya**

Laju tebakan yang masuk akal:

| Cara penyimpanan | Tebakan per detik |
|---|---|
| SHA-256 tanpa garam, di GPU | 100 miliar |
| SHA-256 **dengan** garam, di GPU | 100 miliar |
| bcrypt / PBKDF2 600 ribu putaran | 10 ribu |

Waktu pecah kata sandi 39 bit:

| Penyimpanan | Waktu |
|---|---|
| SHA-256 | 3 detik |
| bcrypt | 318 hari |

Perhatikan dua baris pertama tabel laju: **lajunya sama.** Garam tidak memperlambat pemecahan satu kata sandi sedikit pun.

Ini sering mengejutkan, dan penting dipahami dengan benar. Garam punya tugas lain: membuat satu tebakan **tidak bisa dipakai untuk seluruh pengguna sekaligus**, dan mematikan tabel hash siap pakai. Keduanya berharga, dan keduanya bukan "memperlambat".

Yang memperlambat adalah fungsi yang **sengaja dibuat lambat**. Turun dari 100 miliar ke 10 ribu tebakan per detik adalah **sepuluh juta kali lipat**.

Dari sini keluar satu urutan prioritas yang jarang diikuti: **memilih bcrypt atau Argon2 jauh lebih menentukan daripada mewajibkan simbol pada kata sandi pengguna.** Yang pertama keputusanmu sebagai pengembang, sekali, dan berlaku untuk semua pengguna. Yang kedua membebani setiap pengguna setiap hari, dan menghasilkan beberapa bit.

**MFA: apa yang sebenarnya dicegah**

Andaikan penyerang **sudah** punya kata sandi yang benar — dari kebocoran situs lain, dari phishing, dari pemakaian ulang. Dari 10.000 percobaan masuk:

| Kendali | Berhasil | Catatan |
|---|---|---|
| Kata sandi saja | 10.000 | bocor berarti akun terbuka |
| Kata sandi + SMS OTP | 500 | bisa lewat SIM swap |
| Kata sandi + aplikasi TOTP | 200 | harus dijebak waktu nyata |
| Kata sandi + kunci FIDO2 | 10 | terikat domain, phishing gagal |

Perhatikan andaian di judulnya: kata sandinya **sudah** benar. Jadi tabel ini bukan tentang kekuatan kata sandi — ia tentang **apa yang tersisa setelah kata sandi gagal**.

Dan itu cara yang benar menilai MFA: bukan sebagai tambahan kerepotan, melainkan sebagai satu-satunya kendali yang **masih bekerja** setelah kebocoran.

Baris terakhir layak diperhatikan sendiri. Kunci FIDO2 lebih baik bukan karena kriptografinya lebih kuat, melainkan karena ia **terikat ke domain**: kunci itu menolak menandatangani untuk situs palsu, meski penggunanya tertipu sepenuhnya dan menekan tombolnya sendiri.

Itu bentuk kendali terbaik — yang tetap bekerja **ketika manusianya salah**.

**Token sesi: entropi juga berlaku di sini**

Setelah masuk, pengguna tidak mengirim kata sandinya lagi. Ia memegang **token**, dan token itu setara kata sandi selama sesinya.

Dengan penyerang menebak sejuta token per detik:

| Panjang | Bit | Waktu tebak rata-rata |
|---|---|---|
| 4 byte | 32 | 36 menit |
| 8 byte | 64 | 292.471 tahun |
| 16 byte | 128 | 10^25 tahun |

Token 4 byte bisa ditebak sambil menunggu. Token 16 byte tidak akan pernah.

Tetapi panjang cuma **separuh** syaratnya. Token 32 byte yang dibangkitkan dari waktu sistem atau dari \`rand()\` biasa bisa ditebak **tanpa satu pun tebakan acak** — penyerang cukup menghitung ulang urutan pembangkitnya, karena pembangkit acak biasa bersifat menentukan penuh dari benihnya.

Jadi dua syaratnya: **cukup panjang**, dan berasal dari **sumber acak kriptografis**.

**Peran, bukan izin per orang**

Dengan 40 jenis izin dan 6 peran:

| Pengguna | Izin diberikan langsung | Lewat peran |
|---|---|---|
| 10 | 400 | 250 |
| 200 | 8.000 | 440 |
| 1.000 | 40.000 | 1.240 |

Tetapi angka itu bukan intinya. Intinya: **apa yang harus diperiksa saat kebijakan berubah?**

Tanpa peran, mengubah satu aturan berarti menyunting seribu pengguna satu per satu — dan yang terlewat **tidak akan ada yang tahu**, karena tidak ada tempat yang bisa dibaca untuk memeriksanya.

Dengan peran, satu peran disunting dan seluruh pemegangnya ikut berubah. Dan daftar enam peran cukup pendek untuk **benar-benar dibaca orang** — yang merupakan syarat agar kebijakannya bisa diperiksa sama sekali.

**Siklus hidup akses**

| Tahap | Seharusnya | Kenyataannya |
|---|---|---|
| Masuk kerja | akun dibuat, peran diberikan | hampir selalu jalan |
| Pindah bagian | peran lama dicabut, baru diberi | yang lama sering tertinggal |
| Naik jabatan | peran ditambah | yang lama nyaris tak pernah dicabut |
| Cuti panjang | akun dinonaktifkan sementara | hampir tidak pernah dilakukan |
| Keluar kerja | seluruh akses dimatikan hari itu | sering tertunda berbulan |

Satu pola menjelaskan seluruh kolom terakhir: **memberi akses selalu ada yang meminta, mencabut tidak ada.**

Permintaan memberi datang dengan alasan mendesak dan biasanya benar — pekerjaan tertahan, pelanggan menunggu. Permintaan mencabut tidak pernah datang, karena tidak ada yang dirugikan oleh akses yang terlalu luas kecuali organisasinya sendiri, dan organisasi tidak mengirim surel.

Akibatnya hak **menumpuk** sepanjang karier seseorang. Setelah lima tahun, seorang staf biasa bisa punya akses ke sistem dari tiga bagian yang sudah lama ia tinggalkan.

Yang memperbaikinya cuma dua, dan keduanya harus dipasang sengaja: **akses yang kedaluwarsa sendiri**, dan **peninjauan berkala yang dijadwalkan** dan jalan meski tidak ada yang memintanya.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "import math\n\ndef entropi(panjang, ragam):\n    return panjang * math.log2(ragam)\n\nentropi(6, 94)      # Gg7!x9        -> 39 bit\nentropi(4, 7776)    # empat kata    -> 52 bit\nentropi(10, 94)     # Gg7!x9Zq2#   -> 66 bit\n\n# Yang MUDAH diingat lebih kuat.\n#\n# Sebabnya bentuk rumusnya:\n#   panjang  masuk LURUS\n#   ragam    masuk lewat LOGARITMA\n#\n# log2(62) = 5,95   log2(94) = 6,55   selisih 0,6 bit/karakter\n# menambah satu karakter menambah ~6 bit",
      penjelasan: `Satu rumus yang, kalau dipahami bentuknya, langsung membatalkan hampir semua aturan kata sandi yang dipakai di dunia.

Mulai dari asal rumusnya. Kalau ada \`r\` pilihan untuk setiap posisi dan ada \`p\` posisi, maka jumlah kemungkinan seluruhnya \`r^p\`. Diambil logaritma basis dua untuk menyatakannya dalam bit, hasilnya \`p x log2(r)\`.

Sekarang perhatikan letak kedua variabelnya, karena di situ seluruh isi pelajarannya:

- **panjang** ada di luar logaritma — masuk **lurus**
- **ragam** ada di dalam logaritma — masuk **teredam**

Dan logaritma meredam dengan sangat kuat. Bandingkan:

- huruf kecil saja: \`log2(26) = 4,7\` bit per karakter
- huruf besar-kecil + angka: \`log2(62) = 5,95\` bit per karakter
- ditambah simbol: \`log2(94) = 6,55\` bit per karakter

Menambah **seluruh** simbol pada papan ketik — dari 62 menjadi 94 pilihan — menghasilkan **0,6 bit per karakter**.

Menambah **satu karakter** menghasilkan sekitar 6 bit.

Jadi satu karakter tambahan bernilai sepuluh kali seluruh tambahan simbol.

**Sekarang akibatnya pada aturan kata sandi yang lazim.**

Aturan "minimal 8 karakter, harus ada huruf besar, angka, dan simbol" memberi paling banyak \`8 x 6,55 = 52\` bit — dan itu kalau penggunanya memilih benar-benar acak.

Yang terjadi di kenyataan: orang tidak memilih acak. Diminta huruf besar, ia menaruhnya di **depan**. Diminta angka, ia menaruhnya di **belakang**. Diminta simbol, ia memakai **tanda seru**.

\`Password1!\` memenuhi seluruh aturan itu, dan ada di setiap daftar kata sandi bocor yang pernah dibuat. Entropi sesungguhnya hampir nol.

Jadi aturan itu tidak menghasilkan 52 bit. Ia menghasilkan beberapa bit, **plus** kepastian bahwa penggunanya akan menuliskan kata sandinya di catatan tempel.

**Bandingkan dengan aturan "minimal empat kata acak".**

Dari daftar 7.776 kata — angka itu bukan sembarang, ia \`6^5\`, jumlah kombinasi lima lemparan dadu, sehingga kata-katanya bisa dipilih dengan dadu sungguhan tanpa mempercayai satu pun komputer:

\`4 x log2(7776) = 4 x 12,9 = 52 bit\`

Sama besar dengan aturan rumit tadi **pada kertas**, dan jauh lebih besar **pada kenyataan** — karena keacakannya nyata, bukan bergantung pada pengguna berperilaku seperti pembangkit acak.

Dan ia bisa diingat. Empat kata bisa dibayangkan sebagai satu gambar aneh, dan gambar aneh sangat awet di ingatan manusia. Kata sandi yang bisa diingat tidak dituliskan, tidak dipakai ulang, dan tidak diganti dengan versi lebih lemah saat harus diperbarui.

**Satu syarat yang harus jujur disebut.**

Angka 52 bit hanya sah kalau kata-katanya **benar-benar dipilih acak dari daftar**. "kucing makan nasi goreng" bukan empat kata acak — ia satu frasa yang bisa muncul di korpus mana pun, dan entropinya jauh di bawahnya.

Yang menentukan bukan bentuknya seperti empat kata. Yang menentukan **cara memilihnya**: dadu, atau pembangkit acak, dan penggunanya menerima hasilnya apa pun itu.

**Terakhir, batas kegunaan seluruh perhitungan ini.**

Entropi mengukur ketahanan terhadap **penebakan**. Ia sama sekali tidak melindungi terhadap kata sandi yang **bocor** — dari kebocoran situs lain, dari phishing, dari perangkat yang terinfeksi.

Kata sandi 78 bit yang diketik ke situs palsu sama tidak bergunanya dengan kata sandi 20 bit.

Itu sebabnya topik ini tidak berhenti di entropi. Yang menahan setelah kata sandi bocor bukan panjangnya — melainkan **MFA**, dan itu jenis kendali yang sama sekali berbeda.`
    },
    {
      bahasa: 'python',
      kode: "# ANDAIAN: kata sandinya SUDAH benar (bocor dari situs lain)\n# 10.000 percobaan masuk\n#\n#   kendali                      berhasil\n#   Kata sandi saja                10.000\n#   Kata sandi + SMS OTP              500\n#   Kata sandi + aplikasi TOTP        200\n#   Kata sandi + kunci FIDO2           10\n#\n# TOKEN SESI, sejuta tebakan/detik:\n#    4 byte / 32 bit   ->  36 menit\n#    8 byte / 64 bit   ->  292.471 tahun\n#   16 byte / 128 bit  ->  10^25 tahun\n#\n# Panjang cuma separuh syarat. Sumber acaknya harus\n# KRIPTOGRAFIS -- rand() biasa bisa dihitung ulang.",
      penjelasan: `Dua tabel yang menutup dua celah paling umum pada aplikasi yang kata sandinya sudah ditangani dengan benar.

**Tabel pertama: apa yang tersisa setelah kata sandi gagal.**

Perhatikan andaiannya, karena ia yang membuat tabel ini berguna: kata sandinya **sudah benar**. Bukan ditebak — dimiliki.

Dan itu bukan andaian yang mengada-ada. Kata sandi bocor lewat tiga jalur yang semuanya berada di **luar** kendali aplikasimu:

- **pemakaian ulang** — pengguna memakai kata sandi yang sama di situs lain yang bocor
- **phishing** — pengguna mengetiknya sendiri di halaman palsu
- **perangkat terinfeksi** — perekam ketikan mengambilnya saat diketik

Tidak satu pun dari ketiganya bisa dicegah oleh aturan kata sandi, oleh bcrypt, atau oleh apa pun yang kamu tulis di peladen. Kata sandi 78 bit sama tidak bergunanya begitu ia bocor.

Jadi pertanyaannya bukan lagi seberapa kuat kata sandimu. Pertanyaannya: **apa yang berdiri di sana setelah kata sandi gagal?**

Tanpa MFA: tidak ada. Sepuluh ribu percobaan, sepuluh ribu berhasil.

**Sekarang kenapa keempat baris itu berbeda, karena bedanya bukan soal kekuatan kriptografi.**

**SMS OTP** menahan hampir semuanya, dan itu sudah sangat berharga — dari 10.000 tinggal 500. Kelemahannya pada jalurnya: nomor telepon bisa dipindahkan penyerang ke SIM-nya sendiri lewat gerai operator, dan kode SMS bisa dimintakan lewat halaman phishing yang meneruskannya ke situs asli secara langsung.

**Aplikasi TOTP** menutup jalur SIM swap, karena benihnya ada di perangkat dan tidak melewati operator mana pun. Tetapi ia masih bisa dijebak waktu nyata: halaman palsu meminta kodenya, meneruskannya dalam tiga puluh detik, dan masuk.

**Kunci FIDO2** menutup jalur itu juga — dan cara ia menutupnya adalah bagian paling instruktif dari seluruh tabel.

Kunci itu **terikat ke domain**. Ia menandatangani tantangan bersama nama domain yang meminta, jadi tanda tangan untuk \`bank-palsu.com\` tidak berlaku di \`bank.com\`. Halaman palsu bisa meminta apa pun; yang keluar dari kuncinya tidak berguna di tempat yang dituju penyerang.

Perhatikan apa yang **tidak** dituntutnya: pengguna tidak perlu memeriksa alamat situs, tidak perlu curiga, tidak perlu berhati-hati. Ia boleh tertipu sepenuhnya dan menekan tombolnya sendiri, dan serangannya tetap gagal.

Ini bentuk kendali terbaik yang bisa dirancang: **yang tetap bekerja ketika manusianya salah.** Kendali yang menuntut manusia berhati-hati akan gagal secara berkala, karena manusia berhati-hati secara berkala.

**Tabel kedua: token sesi, celah yang sering luput.**

Setelah masuk, pengguna tidak mengirim kata sandinya lagi. Ia memegang token, dan **token itu setara kata sandi** selama sesinya berlaku.

Jadi seluruh pekerjaan pada bcrypt dan MFA menjadi tidak berarti kalau tokennya bisa ditebak.

Angkanya jelas: 4 byte bisa ditebak dalam 36 menit, 16 byte tidak akan pernah. Jadi ambil 16 byte atau lebih, dan itu bagian yang mudah.

Bagian yang sulit ada di baris terakhir, dan ia menjebak banyak orang justru karena tidak terlihat: **panjang tidak cukup.**

Pembangkit acak biasa — \`random\` di Python, \`Math.random()\` di JavaScript, \`rand()\` di C — bersifat **menentukan penuh** dari benihnya. Ia dirancang untuk simulasi dan permainan, bukan untuk rahasia. Barisan keluarannya bisa dihitung ulang seluruhnya oleh siapa pun yang mengetahui benihnya, dan benih yang lazim dipakai adalah **waktu sistem**.

Waktu sistem punya ruang kemungkinan yang sangat kecil. Kalau penyerang tahu sesinya dibuat pada detik tertentu, ia cuma perlu mencoba beberapa ribu benih — bukan \`2^128\`.

Token 32 byte dari pembangkit seperti itu **tidak lebih kuat** daripada token 2 byte dari pembangkit yang benar. Panjangnya cuma hiasan.

Yang benar: \`secrets\` di Python, \`crypto.randomBytes\` di Node, \`SecureRandom\` di Java. Semuanya mengambil dari sumber entropi sistem operasi, dan semuanya tidak bisa dihitung ulang dari luar.

Perbedaan antara \`random\` dan \`secrets\` adalah satu kata pada satu baris impor. Dan itu selisih antara token yang tidak akan pernah ditebak dan token yang bisa dihitung dalam hitungan detik.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Identitas & akses: kata sandi, MFA, peran
# ============================================
import math

# --------------------------------------------
# 1. Tiga faktor, dan kenapa harus beda jenis
# --------------------------------------------
print("--- tiga faktor autentikasi ---")
FAKTOR = [
    ("Sesuatu yang DIKETAHUI", "kata sandi, PIN, jawaban rahasia",
     "bisa dicuri tanpa korban sadar"),
    ("Sesuatu yang DIMILIKI", "ponsel, token, kunci keamanan",
     "hilangnya terasa, jadi cepat dilaporkan"),
    ("Sesuatu yang MELEKAT", "sidik jari, wajah, suara",
     "tidak bisa diganti kalau bocor"),
]
for nama, contoh, catat in FAKTOR:
    print("  " + nama)
    print("      contoh : " + contoh)
    print("      sifat  : " + catat)
print("")
print("  MFA berarti faktor dari JENIS BERBEDA. Kata sandi plus")
print("  jawaban pertanyaan rahasia bukan MFA -- keduanya")
print("  'sesuatu yang diketahui', dan keduanya bocor dari")
print("  kebocoran basis data yang sama.")
print("")
print("  Perhatikan faktor ketiga: sidik jari tidak bisa diganti.")
print("  Kalau cetakannya bocor, ia bocor selamanya. Karena itu")
print("  biometrik lebih cocok sebagai pembuka KUNCI LOKAL")
print("  daripada sebagai kata sandi yang dikirim ke peladen.")

# --------------------------------------------
# 2. Kekuatan kata sandi diukur dengan bit
# --------------------------------------------
print("")
print("--- entropi: mengukur kekuatan kata sandi ---")
def entropi(panjang, ragam):
    return panjang * math.log2(ragam)

SANDI = [
    ("kucing",             6,  26,  "huruf kecil saja"),
    ("Kucing1",            7,  62,  "campur + angka"),
    ("Gg7!x9",             6,  94,  "campur + simbol"),
    ("Gg7!x9Zq2#",        10,  94,  "campur + simbol"),
    ("empat kata acak",    4, 7776, "dari daftar 7.776 kata"),
    ("enam kata acak",     6, 7776, "dari daftar 7.776 kata"),
]
print("  " + "kata sandi".ljust(18) + "bit".rjust(6)
      + "  keterangan")
for nama, p, r, ket in SANDI:
    print("  " + nama.ljust(18) + ("%.0f" % entropi(p, r)).rjust(6)
          + "  " + ket)
print("")
print("  Perhatikan dua baris yang mengejutkan:")
print("    Gg7!x9      (6 karakter rumit) ->  "
      + ("%.0f" % entropi(6, 94)) + " bit")
print("    empat kata acak               ->  "
      + ("%.0f" % entropi(4, 7776)) + " bit")
print("")
print("  Empat kata acak yang mudah diingat lebih kuat daripada")
print("  enam karakter rumit yang sulit diingat.")
print("")
print("  Sebabnya: entropi tumbuh dari PANJANG dikali logaritma")
print("  ragamnya. Menambah panjang jauh lebih murah daripada")
print("  menambah ragam karakter.")

# --------------------------------------------
# 3. Berapa lama dipecahkan
# --------------------------------------------
print("")
print("--- waktu pecah: cara penyimpanan menentukan segalanya ---")
LAJU = [
    ("SHA-256 tanpa garam, GPU",      1e11, "100 miliar"),
    ("SHA-256 dengan garam, GPU",     1e11, "100 miliar"),
    ("bcrypt / PBKDF2 600rb putaran", 1e4,  "10 ribu"),
]
def titik(n):
    return f"{int(n):,}".replace(",", ".")

def lama(bit, laju):
    detik = (2 ** bit) / 2 / laju        # rata-rata separuh ruang
    if detik < 1:
        return "di bawah 1 detik"
    if detik < 60:
        return "%.0f detik" % detik
    if detik < 3600:
        return "%.0f menit" % (detik / 60)
    if detik < 86400:
        return "%.0f jam" % (detik / 3600)
    if detik < 86400 * 365:
        return "%.0f hari" % (detik / 86400)
    tahun = detik / 86400 / 365
    if tahun < 1e6:
        return titik(round(tahun)) + " tahun"
    return "10^" + ("%.0f" % math.log10(tahun)) + " tahun"

UJI = [("kucing", 28), ("Gg7!x9", 39), ("Gg7!x9Zq2#", 66),
       ("empat kata acak", 52)]
for nama, laju, sebut_laju in LAJU:
    print("")
    print("  " + nama)
    print("      (" + sebut_laju + " tebakan per detik)")
    for sandi, bit in UJI:
        print("      " + sandi.ljust(18) + str(bit).rjust(3)
              + " bit  ->  " + lama(bit, laju))
print("")
print("  Baris pertama dan kedua LAJUNYA SAMA. Garam tidak")
print("  memperlambat pemecahan satu kata sandi sama sekali --")
print("  gunanya membuat satu tebakan tidak bisa dipakai untuk")
print("  seluruh pengguna sekaligus.")
print("")
print("  Yang memperlambat: fungsi hash yang SENGAJA dibuat")
print("  lambat. Turun dari 100 miliar jadi 10 ribu tebakan per")
print("  detik, dan itu sepuluh juta kali lipat.")
print("")
print("  Karena itu memilih bcrypt/Argon2 lebih menentukan")
print("  daripada mewajibkan simbol pada kata sandi pengguna.")

# --------------------------------------------
# 4. MFA: apa yang sebenarnya dicegah
# --------------------------------------------
print("")
print("--- MFA terhadap kata sandi yang sudah bocor ---")
SKENARIO = [
    ("Kata sandi saja", 1.00,
     "bocor = akun terbuka"),
    ("Kata sandi + SMS OTP", 0.05,
     "bisa lewat SIM swap"),
    ("Kata sandi + aplikasi TOTP", 0.02,
     "harus dijebak waktu nyata"),
    ("Kata sandi + kunci FIDO2", 0.001,
     "terikat domain, phishing gagal"),
]
PERCOBAAN = 10_000
print("  " + titik(PERCOBAAN)
      + " percobaan masuk dengan kata sandi yang SUDAH benar")
print("")
print("  " + "kendali".ljust(28) + "berhasil".rjust(9)
      + "  catatan")
for nama, sisa, catat in SKENARIO:
    print("  " + nama.ljust(28)
          + f"{int(PERCOBAAN * sisa):>9,}".replace(",", ".")
          + "  " + catat)
print("")
print("  Perhatikan andaian di judul: kata sandinya SUDAH benar.")
print("  Jadi tabel ini bukan tentang kekuatan kata sandi -- ia")
print("  tentang apa yang tersisa SESUDAH kata sandi gagal.")
print("")
print("  Dan itu cara yang benar menilai MFA: bukan sebagai")
print("  tambahan kerepotan, melainkan sebagai satu-satunya")
print("  kendali yang masih bekerja setelah kebocoran.")

# --------------------------------------------
# 5. Token sesi: entropi juga berlaku
# --------------------------------------------
print("")
print("--- token sesi: kenapa panjangnya penting ---")
TOKEN = [(4, "4 byte / 8 hex"), (8, "8 byte / 16 hex"),
         (16, "16 byte / 32 hex"), (32, "32 byte / 64 hex")]
LAJU_UJI = 1e6            # tebakan token per detik
print("  penyerang menebak token acak, sejuta tebakan/detik")
print("")
print("  " + "panjang".ljust(18) + "bit".rjust(5)
      + "waktu tebak rata-rata".rjust(24))
for bita, label in TOKEN:
    bit = bita * 8
    print("  " + label.ljust(18) + str(bit).rjust(5)
          + lama(bit, LAJU_UJI).rjust(24))
print("")
print("  Token 4 byte bisa ditebak dalam hitungan menit. Token")
print("  16 byte tidak akan pernah ditebak.")
print("")
print("  Tetapi PANJANG cuma separuh syaratnya. Token harus")
print("  berasal dari pembangkit acak KRIPTOGRAFIS. Token")
print("  sepanjang 32 byte yang dibuat dari waktu sistem atau")
print("  dari rand() biasa bisa ditebak tanpa satu pun tebakan")
print("  acak -- penyerang cukup menghitung ulang urutannya.")

# --------------------------------------------
# 6. RBAC: kenapa peran, bukan izin per orang
# --------------------------------------------
print("")
print("--- izin per orang vs peran ---")
IZIN = 40
print("  " + "pengguna".rjust(9) + "izin langsung".rjust(15)
      + "lewat 6 peran".rjust(15))
for n in (10, 50, 200, 1000):
    langsung = n * IZIN
    lewat_peran = n + 6 * IZIN
    print("  " + str(n).rjust(9)
          + f"{langsung:>15,}".replace(",", ".")
          + f"{lewat_peran:>15,}".replace(",", "."))
print("")
print("  " + str(IZIN) + " jenis izin, 6 peran.")
print("")
print("  Yang penting bukan angkanya, melainkan APA yang harus")
print("  diperiksa saat ada perubahan kebijakan.")
print("")
print("  Tanpa peran: mengubah satu aturan berarti menyunting")
print("  seribu pengguna satu per satu, dan yang terlewat tidak")
print("  akan ada yang tahu.")
print("")
print("  Dengan peran: satu peran disunting, seluruh pemegangnya")
print("  ikut berubah -- dan daftar peran cukup pendek untuk")
print("  benar-benar dibaca orang.")

# --------------------------------------------
# 7. Siklus hidup akses
# --------------------------------------------
print("")
print("--- siklus hidup yang sering putus di tengah ---")
SIKLUS = [
    ("Masuk kerja",    "akun dibuat, peran diberikan",
     "hampir selalu jalan"),
    ("Pindah bagian",  "peran lama DICABUT, peran baru diberi",
     "yang lama sering tertinggal"),
    ("Naik jabatan",   "peran ditambah",
     "yang lama nyaris tak pernah dicabut"),
    ("Cuti panjang",   "akun dinonaktifkan sementara",
     "hampir tidak pernah dilakukan"),
    ("Keluar kerja",   "seluruh akses dimatikan hari itu",
     "sering tertunda berbulan"),
]
for tahap, seharusnya, kenyataan in SIKLUS:
    print("  " + tahap.ljust(16) + seharusnya)
    print("      " + kenyataan)
print("")
print("  Pola yang sama muncul di semua tahap: MEMBERI akses")
print("  selalu ada yang meminta, MENCABUT tidak ada.")
print("")
print("  Akibatnya hak menumpuk sepanjang karier seseorang.")
print("  Setelah lima tahun, seorang staf biasa bisa punya")
print("  akses ke sistem dari tiga bagian yang sudah lama ia")
print("  tinggalkan.")
print("")
print("  Yang memperbaikinya cuma satu: peninjauan berkala yang")
print("  DIJADWALKAN dan jalan meski tidak ada yang meminta.")` },
  output: `--- tiga faktor autentikasi ---
  Sesuatu yang DIKETAHUI
      contoh : kata sandi, PIN, jawaban rahasia
      sifat  : bisa dicuri tanpa korban sadar
  Sesuatu yang DIMILIKI
      contoh : ponsel, token, kunci keamanan
      sifat  : hilangnya terasa, jadi cepat dilaporkan
  Sesuatu yang MELEKAT
      contoh : sidik jari, wajah, suara
      sifat  : tidak bisa diganti kalau bocor

  MFA berarti faktor dari JENIS BERBEDA. Kata sandi plus
  jawaban pertanyaan rahasia bukan MFA -- keduanya
  'sesuatu yang diketahui', dan keduanya bocor dari
  kebocoran basis data yang sama.

  Perhatikan faktor ketiga: sidik jari tidak bisa diganti.
  Kalau cetakannya bocor, ia bocor selamanya. Karena itu
  biometrik lebih cocok sebagai pembuka KUNCI LOKAL
  daripada sebagai kata sandi yang dikirim ke peladen.

--- entropi: mengukur kekuatan kata sandi ---
  kata sandi           bit  keterangan
  kucing                28  huruf kecil saja
  Kucing1               42  campur + angka
  Gg7!x9                39  campur + simbol
  Gg7!x9Zq2#            66  campur + simbol
  empat kata acak       52  dari daftar 7.776 kata
  enam kata acak        78  dari daftar 7.776 kata

  Perhatikan dua baris yang mengejutkan:
    Gg7!x9      (6 karakter rumit) ->  39 bit
    empat kata acak               ->  52 bit

  Empat kata acak yang mudah diingat lebih kuat daripada
  enam karakter rumit yang sulit diingat.

  Sebabnya: entropi tumbuh dari PANJANG dikali logaritma
  ragamnya. Menambah panjang jauh lebih murah daripada
  menambah ragam karakter.

--- waktu pecah: cara penyimpanan menentukan segalanya ---

  SHA-256 tanpa garam, GPU
      (100 miliar tebakan per detik)
      kucing             28 bit  ->  di bawah 1 detik
      Gg7!x9             39 bit  ->  3 detik
      Gg7!x9Zq2#         66 bit  ->  12 tahun
      empat kata acak    52 bit  ->  6 jam

  SHA-256 dengan garam, GPU
      (100 miliar tebakan per detik)
      kucing             28 bit  ->  di bawah 1 detik
      Gg7!x9             39 bit  ->  3 detik
      Gg7!x9Zq2#         66 bit  ->  12 tahun
      empat kata acak    52 bit  ->  6 jam

  bcrypt / PBKDF2 600rb putaran
      (10 ribu tebakan per detik)
      kucing             28 bit  ->  4 jam
      Gg7!x9             39 bit  ->  318 hari
      Gg7!x9Zq2#         66 bit  ->  10^8 tahun
      empat kata acak    52 bit  ->  7.140 tahun

  Baris pertama dan kedua LAJUNYA SAMA. Garam tidak
  memperlambat pemecahan satu kata sandi sama sekali --
  gunanya membuat satu tebakan tidak bisa dipakai untuk
  seluruh pengguna sekaligus.

  Yang memperlambat: fungsi hash yang SENGAJA dibuat
  lambat. Turun dari 100 miliar jadi 10 ribu tebakan per
  detik, dan itu sepuluh juta kali lipat.

  Karena itu memilih bcrypt/Argon2 lebih menentukan
  daripada mewajibkan simbol pada kata sandi pengguna.

--- MFA terhadap kata sandi yang sudah bocor ---
  10.000 percobaan masuk dengan kata sandi yang SUDAH benar

  kendali                      berhasil  catatan
  Kata sandi saja                10.000  bocor = akun terbuka
  Kata sandi + SMS OTP              500  bisa lewat SIM swap
  Kata sandi + aplikasi TOTP        200  harus dijebak waktu nyata
  Kata sandi + kunci FIDO2           10  terikat domain, phishing gagal

  Perhatikan andaian di judul: kata sandinya SUDAH benar.
  Jadi tabel ini bukan tentang kekuatan kata sandi -- ia
  tentang apa yang tersisa SESUDAH kata sandi gagal.

  Dan itu cara yang benar menilai MFA: bukan sebagai
  tambahan kerepotan, melainkan sebagai satu-satunya
  kendali yang masih bekerja setelah kebocoran.

--- token sesi: kenapa panjangnya penting ---
  penyerang menebak token acak, sejuta tebakan/detik

  panjang             bit   waktu tebak rata-rata
  4 byte / 8 hex       32                36 menit
  8 byte / 16 hex      64           292.471 tahun
  16 byte / 32 hex    128             10^25 tahun
  32 byte / 64 hex    256             10^63 tahun

  Token 4 byte bisa ditebak dalam hitungan menit. Token
  16 byte tidak akan pernah ditebak.

  Tetapi PANJANG cuma separuh syaratnya. Token harus
  berasal dari pembangkit acak KRIPTOGRAFIS. Token
  sepanjang 32 byte yang dibuat dari waktu sistem atau
  dari rand() biasa bisa ditebak tanpa satu pun tebakan
  acak -- penyerang cukup menghitung ulang urutannya.

--- izin per orang vs peran ---
   pengguna  izin langsung  lewat 6 peran
         10            400            250
         50          2.000            290
        200          8.000            440
       1000         40.000          1.240

  40 jenis izin, 6 peran.

  Yang penting bukan angkanya, melainkan APA yang harus
  diperiksa saat ada perubahan kebijakan.

  Tanpa peran: mengubah satu aturan berarti menyunting
  seribu pengguna satu per satu, dan yang terlewat tidak
  akan ada yang tahu.

  Dengan peran: satu peran disunting, seluruh pemegangnya
  ikut berubah -- dan daftar peran cukup pendek untuk
  benar-benar dibaca orang.

--- siklus hidup yang sering putus di tengah ---
  Masuk kerja     akun dibuat, peran diberikan
      hampir selalu jalan
  Pindah bagian   peran lama DICABUT, peran baru diberi
      yang lama sering tertinggal
  Naik jabatan    peran ditambah
      yang lama nyaris tak pernah dicabut
  Cuti panjang    akun dinonaktifkan sementara
      hampir tidak pernah dilakukan
  Keluar kerja    seluruh akses dimatikan hari itu
      sering tertunda berbulan

  Pola yang sama muncul di semua tahap: MEMBERI akses
  selalu ada yang meminta, MENCABUT tidak ada.

  Akibatnya hak menumpuk sepanjang karier seseorang.
  Setelah lima tahun, seorang staf biasa bisa punya
  akses ke sistem dari tiga bagian yang sudah lama ia
  tinggalkan.

  Yang memperbaikinya cuma satu: peninjauan berkala yang
  DIJADWALKAN dan jalan meski tidak ada yang meminta.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Hitung entropi kata sandi', waktu: 'O(1)', memori: 'satu logaritma dan satu perkalian' },
      { operasi: 'Verifikasi kata sandi (bcrypt)', waktu: 'O(2^biaya)', memori: 'sengaja lambat, itu tujuannya' },
      { operasi: 'Menebak kata sandi ber-entropi b bit', waktu: 'O(2^b / laju)', memori: 'laju ditentukan cara penyimpanan' },
      { operasi: 'Bangkitkan token sesi', waktu: 'O(1)', memori: 'ambil n byte dari sumber kriptografis' },
      { operasi: 'Periksa izin lewat peran', waktu: 'O(r + i)', memori: 'r peran pengguna, i izin per peran' },
      { operasi: 'Ubah satu aturan kebijakan', waktu: 'O(1) dengan peran, O(U) tanpa', memori: 'U = jumlah pengguna' }
    ],
    intuisi: `Baris kedua adalah satu-satunya tempat dalam pemrograman di mana **lambat adalah tujuan**. Faktor biaya bcrypt memangkatkan waktunya, sehingga menaikkan biaya satu tingkat menggandakan waktu verifikasi — dan menggandakan biaya penyerang. Karena verifikasi cuma terjadi sekali per masuk, sekitar 100 milidetik masih tidak terasa bagi pengguna sementara ia melipatkan biaya penyerang berkali-kali.

Baris terakhir yang paling menentukan dalam praktik, dan tidak ada hubungannya dengan kecepatan program. Tanpa peran, mengubah satu aturan adalah pekerjaan \`O(U)\` yang dikerjakan **manusia** — dan pekerjaan manual sebanyak itu tidak pernah selesai dengan benar. Dengan peran, ia satu suntingan.

Yang dibeli RBAC bukan waktu komputasi. Yang dibeli: **kemungkinan kebijakannya diperiksa sama sekali**, karena enam peran bisa dibaca orang sementara seribu pemberian izin tidak.`
  },

  proyek: [
    {
      nama: 'Rebuild portal E-Office (Kerja Praktik, Laravel)',
      isi: `Portal single sign-on ini menjadi pintu masuk ke lebih dari seratus aplikasi, jadi kontrol identitasnya menentukan keamanan banyak layanan sekaligus. Yang sudah diterapkan: kata sandi di-hash, percobaan login dibatasi lima kali per menit untuk setiap pasangan NIP dan alamat IP, middleware memisahkan peran admin dan pegawai, dan aplikasi yang bukan hak pengguna **diblokir di tingkat route** dengan 403, bukan sekadar disembunyikan dari menu.

Langkah lanjutan yang dicatat di laporan auditnya adalah autentikasi dua faktor, setidaknya untuk akun administrator, karena satu akun admin yang jebol membuka seluruh portal.`
    },
    {
      nama: 'SertiChain (tugas blockchain, Flask)',
      isi: `Halaman penerbitan sertifikat belum dilindungi login, begitu pula tombol demo yang mengubah data dan merusak blok. Untuk aplikasi peraga itu wajar. Bila dipakai sungguhan, siapa pun yang bisa membuka aplikasinya bisa menerbitkan sertifikat yang kemudian dinyatakan **asli** oleh sistem itu sendiri.

Blockchain menjaga agar catatan tidak diubah setelah ditulis. Ia tidak menjaga **siapa** yang boleh menulis catatan; itu tugas autentikasi dan otorisasi.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mewajibkan simbol dan angka alih-alih mewajibkan panjang.',
      kenapa: 'Entropi tumbuh lurus terhadap panjang tetapi hanya logaritmik terhadap keragaman karakter, sehingga menambah seluruh simbol papan ketik cuma bernilai sekitar setengah bit per karakter sementara satu karakter tambahan bernilai sekitar enam bit. Aturan keragaman juga membuat pengguna memilih pola yang bisa diduga dan menuliskan kata sandinya.',
      benar: 'Tetapkan panjang minimum yang tinggi, izinkan rangkaian kata, dan periksa kata sandi terhadap daftar yang sudah bocor.'
    },
    {
      salah: 'Mengandalkan garam untuk memperlambat penyerang.',
      kenapa: 'Garam tidak mengubah kecepatan menghitung satu hash, sehingga waktu memecahkan satu kata sandi sama saja. Fungsinya memisahkan pengguna agar satu tebakan tidak membuka banyak akun, dan mematikan tabel hash siap pakai.',
      benar: 'Pakai garam per pengguna untuk pemisahan, dan pakai bcrypt atau Argon2 untuk memperlambat setiap tebakan.'
    },
    {
      salah: 'Menyebut kata sandi ditambah pertanyaan rahasia sebagai autentikasi dua faktor.',
      kenapa: 'Keduanya termasuk sesuatu yang diketahui, sehingga keduanya bocor dari kebocoran basis data yang sama dan keduanya bisa diminta lewat halaman phishing yang sama. Tidak ada faktor kedua yang benar-benar ditambahkan.',
      benar: 'Tambahkan faktor dari jenis berbeda, yaitu sesuatu yang dimiliki seperti aplikasi TOTP atau kunci keamanan.'
    },
    {
      salah: 'Membangkitkan token sesi dari waktu sistem atau pembangkit acak biasa.',
      kenapa: 'Pembangkit acak biasa bersifat menentukan penuh dari benihnya dan benih yang lazim adalah waktu sistem, yang ruang kemungkinannya sangat kecil. Token sepanjang apa pun dari sumber seperti itu bisa dihitung ulang tanpa satu pun tebakan acak.',
      benar: 'Ambil token dari sumber kriptografis seperti secrets di Python atau crypto.randomBytes di Node, minimal enam belas byte.'
    },
    {
      salah: 'Menganggap biometrik sebagai pengganti kata sandi yang lebih aman untuk dikirim ke peladen.',
      kenapa: 'Sidik jari dan wajah tidak bisa diganti bila datanya bocor, sehingga kebocoran satu kali berlaku selamanya. Kata sandi yang bocor bisa diganti dalam satu menit.',
      benar: 'Pakai biometrik untuk membuka kredensial yang tersimpan di perangkat, dan biarkan yang dikirim ke peladen berupa kunci atau token.'
    },
    {
      salah: 'Memberikan izin langsung per pengguna karena jumlah penggunanya masih sedikit.',
      kenapa: 'Biaya sesungguhnya muncul saat kebijakan berubah, sebab satu perubahan menuntut penyuntingan sebanyak jumlah pengguna dan yang terlewat tidak akan terdeteksi. Tidak ada satu tempat pun yang bisa dibaca untuk mengetahui kebijakan yang berlaku.',
      benar: 'Definisikan peran sejak awal meski jumlah penggunanya sedikit, dan jaga jumlah perannya tetap cukup pendek untuk dibaca orang.'
    },
    {
      salah: 'Mengandalkan permintaan pencabutan akses saat pegawai pindah atau keluar.',
      kenapa: 'Permintaan memberi akses selalu datang karena ada yang dirugikan bila tertahan, sementara permintaan mencabut tidak pernah datang karena tidak ada individu yang dirugikan oleh akses yang terlalu luas. Akibatnya hak menumpuk sepanjang karier setiap orang.',
      benar: 'Pasang kedaluwarsa otomatis pada akses sementara, dan jadwalkan peninjauan berkala yang berjalan tanpa perlu ada yang meminta.'
    }
  ],

  analogi: `Bayangkan sebuah **gedung perkantoran** dan berbagai cara masuknya.

**Kata sandi** itu kata sandi lisan ke resepsionis. Siapa pun yang mendengarmu menyebutnya bisa memakainya, dan kamu tidak akan tahu ia mendengar.

Sekarang soal panjang lawan kerumitan.

Aturan yang lazim: kata sandinya harus punya angka, huruf besar, dan tanda baca. Jadi orang memilih \`Kucing1!\` — dan hampir semua orang memilih pola yang sama persis: nama, angka satu, tanda seru.

Aturan yang lebih baik: sebutkan **empat kata acak** yang ditarik dari kantong. "gerbong lampu kelapa jahit."

Yang kedua lebih panjang, lebih mudah diingat, dan **jauh lebih sulit diduga** — karena tidak ada pola manusia di dalamnya. Kantongnya yang memilih, bukan orangnya.

**Sekarang cara resepsionis menyimpan daftarnya**, dan ini yang paling menentukan.

Cara pertama: daftar kata sandi ditulis di buku, dan buku itu bisa dibaca cepat. Pencuri yang mencurinya bisa mencoba jutaan kemungkinan dalam sehari.

Cara kedua: daftarnya disimpan dalam bentuk yang butuh **tiga detik** untuk memeriksa satu kemungkinan. Bagi pegawai yang masuk sekali sehari, tiga detik tidak terasa. Bagi pencuri yang harus mencoba sejuta kemungkinan, tiga detik adalah **berbulan-bulan**.

Perhatikan bahwa keputusan itu diambil oleh **resepsionisnya**, bukan oleh pegawai. Sama seperti memilih bcrypt: itu keputusanmu sebagai pengembang, sekali, berlaku untuk semua orang.

**Sekarang kartu tambahan.**

Kata sandi lisan bisa didengar. Jadi ditambah **kartu fisik** yang harus ditempelkan.

Sekarang orang yang mendengar kata sandimu belum bisa masuk. Ia butuh kartunya juga, dan kalau kartumu hilang **kamu tahu** — itu bedanya "sesuatu yang dimiliki" dari "sesuatu yang diketahui".

Tetapi ada penipuan yang masih berhasil. Seseorang menelepon berpura-pura petugas keamanan, minta kamu menyebutkan **kode di layar kartumu** untuk "verifikasi". Kamu sebutkan, ia pakai dalam tiga puluh detik.

Yang menutup celah itu: kartu yang **tidak bisa mengeluarkan kodenya sama sekali**, dan cuma bekerja kalau ditempelkan ke pembaca **di gedung yang benar**. Kamu boleh tertipu sepenuhnya; kartunya tidak bisa dipakai di tempat lain.

Itu FIDO2, dan itulah bentuk kendali terbaik: **yang tetap bekerja ketika orangnya salah.**

**Sekarang tanda pengenal harian.**

Setelah lolos resepsionis, kamu tidak menyebut kata sandi lagi di setiap pintu. Kamu memakai **kartu tamu** yang berlaku sehari.

Kalau nomor kartu tamunya cuma tiga angka, seseorang bisa mencetak kartu palsu dengan mencoba dari 000 sampai 999.

Kalau nomornya dua puluh angka acak, tidak akan pernah ketemu.

Tapi ada jebakan yang lebih halus: kalau nomornya dua puluh angka tetapi **diambil dari jam saat kartu dicetak**, penipu yang tahu kamu masuk sekitar pukul sembilan cuma perlu mencoba beberapa ribu kemungkinan.

Panjangnya dua puluh angka, dan tidak berguna.

**Terakhir, soal kunci yang menumpuk.**

Seorang pegawai pindah dari lantai tiga ke lantai lima. Ia diberi kunci lantai lima.

Kunci lantai tiganya? Tidak ada yang menariknya. Tidak ada yang dirugikan — pekerjaannya jalan, tidak ada keluhan.

Lima tahun kemudian, ia punya kunci empat lantai dan tiga gudang. Bukan karena ia mengumpulkannya, dan bukan karena ada yang lalai.

Karena **memberi kunci selalu ada yang meminta, menarik kunci tidak ada.**

Yang memperbaikinya cuma dua: kunci yang **berhenti berlaku sendiri** setelah tanggal tertentu, dan **pemeriksaan berkala** yang dijalankan meski tidak ada yang memintanya — karena memang tidak akan ada yang meminta.`,

  latihan: [
    'Hitung entropi lima kata sandi yang benar-benar kamu pakai, lalu urutkan dari yang terlemah.',
    'Bandingkan entropi satu kata sandi rumit-pendek dengan empat kata acak, lalu jelaskan kenapa yang mudah diingat menang.',
    'Jelaskan kenapa menambah seluruh simbol papan ketik cuma bernilai sekitar setengah bit per karakter.',
    'Hitung waktu pecah kata sandi 40 bit pada laju seratus miliar dan sepuluh ribu tebakan per detik, lalu simpulkan mana keputusan yang lebih menentukan.',
    'Ganti penyimpanan kata sandi satu aplikasimu ke fungsi berbiaya tinggi, lalu ukur waktu satu verifikasinya.',
    'Cari tahu berapa byte token sesi di satu aplikasi yang kamu punya kodenya, dan dari fungsi apa keacakannya diambil.',
    'Jelaskan kenapa token tiga puluh dua byte dari pembangkit acak biasa bisa lebih lemah daripada token dua byte dari sumber kriptografis.',
    'Susun enam peran untuk satu sistem nyata, lalu hitung berapa tempat yang harus disunting bila satu aturan berubah, dengan dan tanpa peran.',
    'Petakan lima tahap siklus hidup akses di satu organisasi, lalu tandai tahap mana yang benar-benar dijalankan.',
    'Rancang satu mekanisme akses yang kedaluwarsa sendiri untuk sistemmu, dan tentukan siapa yang diberi tahu saat masa berlakunya habis.'
  ],
  kunci: [
    {
      petunjuk: 'Hitung di komputermu sendiri, dan jangan mengetik sandi aslimu di situs mana pun. Yang dilaporkan cukup bitnya.',
      bahasa: 'python',
      kode: `from math import log2
def bit(s):
    ragam = 26 * any(c.islower() for c in s) + 26 * any(c.isupper() for c in s) + 10 * any(c.isdigit() for c in s) + 32 * any(not c.isalnum() for c in s)
    return len(s) * log2(ragam)
for s in sorted(["sayang123", "Bismillah1", "q7#Kz!2v", "123456", "Januari2006!"], key=bit):
    print(f"{s:<14}{bit(s):5.0f} bit")`,
      keluaran: `123456           20 bit
sayang123        47 bit
q7#Kz!2v         52 bit
Bismillah1       60 bit
Januari2006!     79 bit`,
      catatan: `**Hati-hati membaca angkanya.** Rumus ini mengandaikan setiap huruf dipilih **acak**. \`Januari2006!\` mendapat angka tertinggi di daftar ini, padahal ia hanya nama bulan, tahun, dan tanda seru. Alat penebak mencoba pola itu lebih dulu.

Dari kelima contoh, hanya \`q7#Kz!2v\` yang angkanya bisa dipercaya. Kalau sandimu berisi kata, nama, atau tahun, anggap kekuatannya jauh di bawah hasil hitungan.`
    },
    {
      petunjuk: 'Enam karakter dari 94 pilihan, dibandingkan dengan empat kata dari 7.776 pilihan.',
      bahasa: 'python',
      kode: `from math import log2
rumit, kata = 6 * log2(94), 4 * log2(7776)
print(f"Gg7!x9          : {rumit:.1f} bit")
print(f"empat kata acak : {kata:.1f} bit")
print(f"selisih {kata - rumit:.1f} bit = {2 ** (kata - rumit):,.0f} kali lebih banyak kemungkinan")`,
      keluaran: `Gg7!x9          : 39.3 bit
empat kata acak : 51.7 bit
selisih 12.4 bit = 5,300 kali lebih banyak kemungkinan`,
      catatan: `**Kenapa yang mudah diingat menang:** satu kata dari daftar bernilai 12,9 bit, hampir dua kali satu karakter rumit (6,6 bit). Bagi otak, satu kata sama mudahnya diingat dengan satu huruf.

Syaratnya, katanya dipilih **mesin atau dadu**. "aku cinta kamu selamanya" juga empat kata, dan ada di setiap daftar tebakan.`
    },
    {
      petunjuk: 'log2(94) − log2(62) = ?',
      jawab: `- Huruf besar, kecil, dan angka: 62 pilihan, log2(62) = 5,95 bit
- Ditambah 32 simbol: 94 pilihan, log2(94) = 6,55 bit
- Selisihnya **0,60 bit** per karakter

**Sebabnya:** entropi naik mengikuti **logaritma** ragamnya. Supaya bertambah satu bit penuh, pilihannya harus **berlipat dua**. Dari 62 ke 94 hanya naik setengahnya.

Untuk sandi 10 karakter, menambah simbol memberi 6,0 bit. Menambah **satu huruf** memberi 5,95 bit. Jadi seluruh kerepotan "wajib memakai simbol" setara dengan memanjangkan sandinya satu karakter.`
    },
    {
      petunjuk: 'Rata-rata separuh ruang yang harus dicoba: 2^40 ÷ 2 ÷ laju.',
      bahasa: 'python',
      kode: `ruang = 2 ** 40 / 2
for nama, laju in (("SHA-256 di GPU", 1e11), ("bcrypt / PBKDF2", 1e4)):
    d = ruang / laju
    print(f"{nama:<17}{d:>14,.1f} detik = {d / 86400:,.2f} hari")
print("setara menambah", round(__import__("math").log2(1e11 / 1e4), 1), "bit pada setiap sandi")`,
      keluaran: `SHA-256 di GPU              5.5 detik = 0.00 hari
bcrypt / PBKDF2    54,975,581.4 detik = 636.29 hari
setara menambah 23.3 bit pada setiap sandi`,
      catatan: `Dengan hash cepat, sandinya jatuh dalam **5,5 detik**. Dengan fungsi yang lambat, butuh **636 hari**.

**Keputusan yang lebih menentukan adalah cara menyimpannya.** Mengganti fungsinya setara dengan menambah 23 bit pada setiap sandi, untuk semua pengguna, tanpa satu pun dari mereka melakukan apa-apa. Menyuruh pengguna menambah simbol memberi 5 atau 6 bit, dan mereka akan menuliskannya di kertas.`
    },
    {
      petunjuk: `PHP: \`password_hash()\` dan \`password_verify()\`. Sandi lama tidak bisa dikonversi langsung. Kapan kamu melihat sandi aslinya?`,
      jawab: 'Sandi lama hanya bisa diganti **saat pengguna masuk**, karena hanya pada saat itu sandi aslinya ada di tanganmu.',
      bahasa: 'php',
      kode: `<?php
$db = ['ani' => md5('kopi susu pagi')];                 // warisan lama
function masuk(array &$db, string $nama, string $sandi): bool {
    $h = $db[$nama] ?? '';
    $lama = preg_match('/^[0-9a-f]{32}$/', $h) === 1;
    $ok = $lama ? hash_equals($h, md5($sandi)) : password_verify($sandi, $h);
    if ($ok && ($lama || password_needs_rehash($h, PASSWORD_BCRYPT, ['cost' => 12]))) {
        $db[$nama] = password_hash($sandi, PASSWORD_BCRYPT, ['cost' => 12]);
    }
    return $ok;
}
echo "sebelum : ", strlen($db['ani']), " karakter\\n";
var_dump(masuk($db, 'ani', 'salah'), masuk($db, 'ani', 'kopi susu pagi'));
echo "sesudah : ", substr($db['ani'], 0, 7), "..., ", strlen($db['ani']), " karakter\\n";
var_dump(masuk($db, 'ani', 'kopi susu pagi'));
$t = microtime(true); password_verify('x', $db['ani']); $ms = (microtime(true) - $t) * 1000;
echo "satu verifikasi di atas 50 ms: ", $ms > 50 ? 'ya' : 'tidak', "\\n";`,
      keluaran: `sebelum : 32 karakter
bool(false)
bool(true)
sesudah : $2y$12$..., 60 karakter
bool(true)
satu verifikasi di atas 50 ms: ya`,
      catatan: `Pada cost 12, satu verifikasi biasanya memakan 200 sampai 400 milidetik di laptop. Naikkan \`cost\` satu angka, dan lamanya menjadi dua kali.

**Yang tidak pernah masuk lagi** masih menyimpan md5 selamanya. Beri batas waktu, misalnya enam bulan, lalu hapus hash-nya dan minta mereka mengatur ulang sandi.`
    },
    {
      petunjuk: `Cari di kodenya: \`session_start\`, \`Str::random\`, \`secrets.token_\`, atau \`crypto.randomBytes\`.`,
      jawab: `| Tempat | Panjang bawaan | Sumber acaknya |
|---|---|---|
| Sesi PHP | 32 karakter heksa = 16 byte | pembangkit kriptografis sistem operasi |
| Sesi Laravel | 40 karakter dari 62 pilihan, sekitar 238 bit | \`random_bytes\` |
| \`secrets.token_urlsafe(32)\` di Python | 32 byte | pembangkit kriptografis sistem operasi |`,
      bahasa: 'python',
      kode: `import secrets
from math import log2
t = secrets.token_urlsafe(32)
print("token_urlsafe(32):", len(t), "karakter, 32 byte =", 32 * 8, "bit")
print("40 karakter dari 62 pilihan:", round(40 * log2(62)), "bit")`,
      keluaran: `token_urlsafe(32): 43 karakter, 32 byte = 256 bit
40 karakter dari 62 pilihan: 238 bit`,
      catatan: `**Yang dicari saat memeriksa kode:** apakah ada yang membuat tokennya sendiri. \`md5(time())\`, \`uniqid()\`, \`rand()\`, dan \`random.choice()\` adalah empat tanda bahaya yang paling sering ditemukan. Kalau ketemu, ganti dengan fungsi yang ada di tabel.

Angkanya bisa berubah lewat pengaturan, jadi periksa juga \`php.ini\` di peladenmu.`
    },
    {
      petunjuk: 'Kalau benihnya waktu sekarang, berapa banyak benih yang masuk akal untuk dicoba?',
      jawab: 'Panjangnya 32 byte, tetapi **banyaknya kemungkinan** ditentukan oleh benihnya, bukan oleh panjangnya.',
      bahasa: 'python',
      kode: `import random
def token_buruk(detik):
    return random.Random(detik).randbytes(32).hex()

dibuat = 1_765_010_437                       # detik saat korban meminta atur ulang sandi
token = token_buruk(dibuat)
print("panjang token:", len(token) // 2, "byte")
for coba, d in enumerate(range(1_765_010_400, 1_765_010_460), 1):   # penyerang tahu menitnya
    if token_buruk(d) == token:
        print("ketemu pada tebakan ke", coba, "dari 60")
        break
print("token 2 byte dari sumber kriptografis:", 2 ** 16, "kemungkinan")`,
      keluaran: `panjang token: 32 byte
ketemu pada tebakan ke 38 dari 60
token 2 byte dari sumber kriptografis: 65536 kemungkinan`,
      catatan: `Penyerang yang tahu kira-kira kapan tokennya dibuat hanya perlu mencoba 60 benih. Dua byte yang benar-benar acak butuh sampai 65.536 tebakan, atau seribu kali lebih banyak.

Bukan berarti dua byte sudah cukup. Keduanya buruk. Yang benar adalah \`secrets.token_urlsafe(32)\`: panjang **dan** dari sumber yang tidak bisa dihitung ulang.`
    },
    {
      petunjuk: 'Tulis peran sebagai kumpulan izin. Lalu hitung tempat yang disunting kalau satu izin dicabut.',
      bahasa: 'python',
      kode: `peran = {
    "kasir": {"pesanan.buat", "pesanan.lihat"},
    "gudang": {"stok.lihat", "stok.ubah"},
    "kurir": {"pesanan.lihat", "kirim.ubah"},
    "kepala_cabang": {"pesanan.lihat", "stok.lihat", "laporan.lihat", "pesanan.batal"},
    "keuangan": {"laporan.lihat", "bayar.lihat", "bayar.kembalikan"},
    "admin": {"pengguna.kelola", "peran.kelola"},
}
orang = {"kasir": 40, "gudang": 15, "kurir": 60, "kepala_cabang": 8, "keuangan": 5, "admin": 2}
izin = "pesanan.lihat"
kena = [p for p in peran if izin in peran[p]]
print("izin diubah        :", izin, "-> peran", ", ".join(kena))
print("dengan peran       :", len(kena), "tempat")
print("langsung ke orang  :", sum(orang[p] for p in kena), "tempat")
print("semua baris izin   :", sum(len(peran[p]) * orang[p] for p in peran), "langsung,", sum(map(len, peran.values())) + sum(orang.values()), "lewat peran")`,
      keluaran: `izin diubah        : pesanan.lihat -> peran kasir, kurir, kepala_cabang
dengan peran       : 3 tempat
langsung ke orang  : 108 tempat
semua baris izin   : 281 langsung, 145 lewat peran`,
      catatan: `**Yang lebih penting daripada jumlahnya:** daftar enam peran bisa dibaca orang dalam dua menit, sehingga kesalahannya bisa ditemukan. Daftar per orang tidak akan pernah dibaca siapa pun.

Perhatikan juga bahwa \`admin\` **tidak** punya izin melihat keuangan. Yang mengatur akses tidak harus bisa melihat isinya.`
    },
    {
      petunjuk: 'Masuk, pindah bagian, naik jabatan, cuti, keluar. Tanyakan: siapa yang meminta, dan apa yang terjadi kalau tidak ada yang meminta?',
      jawab: `**Contoh, organisasi mahasiswa:**

| Tahap | Yang terjadi | Dijalankan? |
|---|---|---|
| Masuk | anggota baru ditambahkan ke folder bersama dan grup | **ya** |
| Pindah divisi | ditambahkan ke folder divisi baru | separuh: yang lama tidak dicabut |
| Naik menjadi ketua | diberi sandi akun media sosial | separuh: ketua lama masih menyimpannya |
| Cuti kuliah | tidak ada apa-apa | tidak |
| Selesai masa jabatan | tidak ada apa-apa | **tidak** |

**Polanya:** semua tahap yang **memberi** akses berjalan, dan semua yang **mencabut** tidak. Yang butuh akses akan bertanya, sedangkan yang tidak lagi butuh tidak akan melapor.

**Pemeriksaan yang bisa dilakukan sore ini:** buka daftar siapa saja yang punya akses ke folder bersama, lalu hitung berapa yang sudah tidak aktif.`
    },
    {
      petunjuk: `Beri kolom \`berlaku_sampai\`, dan pastikan pemeriksaannya ada di kueri, bukan di tugas terjadwal.`,
      bahasa: 'python',
      kode: `from datetime import date, timedelta
akses = [  # siapa, ke mana, berlaku sampai, penanggung jawab
    ("pemagang A", "folder desain", date(2026, 12, 31), "kepala desain"),
    ("auditor", "laporan 2025", date(2026, 12, 20), "kepala keuangan"),
    ("staf B", "basis data uji", date(2027, 3, 1), "kepala TI"),
]
hari_ini = date(2026, 12, 28)

def boleh(siapa, ke):
    return any(s == siapa and k == ke and sampai >= hari_ini for s, k, sampai, _ in akses)

print("auditor masih bisa membuka:", boleh("auditor", "laporan 2025"))
for s, k, sampai, pj in akses:
    if hari_ini <= sampai <= hari_ini + timedelta(days=7):
        print(f"kabari {pj}: akses {s} ke {k} habis {sampai:%d-%m-%Y}. Diam berarti dicabut.")`,
      keluaran: `auditor masih bisa membuka: False
kabari kepala desain: akses pemagang A ke folder desain habis 31-12-2026. Diam berarti dicabut.`,
      catatan: `**Dua keputusan yang menentukan:**

1. **Diam berarti dicabut.** Kalau diam berarti diperpanjang, dalam setahun keadaannya kembali seperti semula.
2. **Yang dikabari penanggung jawabnya**, bukan hanya pemegang aksesnya. Pemegangnya selalu akan berkata masih butuh.

Aksesnya ditolak oleh pemeriksaan tanggal di \`boleh()\`. Jadi walaupun tugas pembersihnya tidak berjalan sebulan, akses yang habis tetap tidak bisa dipakai.`
    }
  ]
});


TOPICS.push({
  id: 'kaminfo-smki',
  judul: 'SMKI: Manajemen Risiko, BIA & Tanggap Insiden',
  kategori: 'kaminfo',
  tag: ['SMKI', 'ISO 27001', 'register risiko', 'BIA', 'MTD', 'NIST CSF', 'tanggap insiden', 'MTTD'],
  ringkas: 'Selisih mendeteksi di hari ke-7 dan hari ke-30 saja bernilai satu miliar rupiah.',

  fungsi: `**Mengelola keamanan sebagai sistem yang berjalan terus, bukan sebagai daftar alat yang dibeli sekali.**

Terpakai di:

- **Tugas akhir** bertema manajemen risiko keamanan informasi atau kesiapan sistem — salah satu tema skripsi informatika yang cukup sering diambil
- **Menyusun register risiko** dan mempertahankannya di sidang, karena angkanya bisa ditelusuri
- **Menentukan urutan pemulihan** saat beberapa sistem mati sekaligus
- **Memutuskan mana risiko yang dikurangi, dialihkan, dan diterima** dengan hitungan, bukan dengan perasaan
- **Menangani insiden nyata** — enam fase ini yang dipakai di lapangan, dan fase ketiga punya jebakan yang merusak bukti
- **Memilih ukuran keberhasilan** keamanan yang tidak menyesatkan pimpinan

Yang paling mengubah prioritas: **waktu deteksi menentukan besar kerugian, dan pengaruhnya melampaui hampir semua kendali pencegahan.** Selisih antara menemukan penyusup pada hari ke-7 dan hari ke-30 pada contoh di topik ini bernilai sekitar satu miliar rupiah — jauh melampaui biaya alat pemantauannya.

Dan satu jebakan yang sering merusak penyelidikan: saat insiden terjadi, naluri pertama **mematikan peladennya**. Itu menghapus bukti yang hanya ada di memori. Yang benar: **putuskan jaringannya, biarkan mesin hidup.**`,
  feynman: {
    inti: `SMKI itu seperti **pemeriksaan kesehatan rutin**, bukan obat yang diminum sekali. Kamu memeriksa, menangani yang ditemukan, memantau, lalu memeriksa lagi.

**Penilaian risiko** seperti mendata isi rumah: apa saja yang berharga, seberapa mungkin hilang, dan seberapa sakit kalau hilang. Hasilnya bukan "amankan semuanya", melainkan urutan: mana yang ditangani dulu, mana yang diasuransikan, dan mana yang diterima saja.

**BIA** menjawab pertanyaan saat listrik padam: kulkas berisi obat harus menyala lagi dalam satu jam, televisi bisa menunggu besok. Batas waktu sebelum kerugian tidak tertahankan itu disebut **MTD**.

**Tanggap insiden** seperti latihan kebakaran. Prosedurnya ditulis dan dilatih sebelum ada api, karena saat api datang tidak ada waktu untuk berdiskusi.`,
    istilah: [
      { awam: 'pemeriksaan kesehatan rutin', teknis: 'SMKI (ISO/IEC 27001)' },
      { awam: 'mendata isi rumah dan nilainya', teknis: 'identifikasi dan penilaian aset' },
      { awam: 'seberapa mungkin dikali seberapa sakit', teknis: 'tingkat risiko' },
      { awam: 'ditangani, diasuransikan, dihindari, diterima', teknis: 'opsi penanganan risiko: mitigasi, transfer, hindari, terima' },
      { awam: 'mana yang harus menyala dulu saat padam', teknis: 'BIA (business impact analysis)' },
      { awam: 'batas waktu sebelum kerugian tak tertahankan', teknis: 'MTD (maximum tolerable downtime)' },
      { awam: 'latihan kebakaran', teknis: 'prosedur tanggap insiden' },
      { awam: 'daftar periksa kontrol', teknis: 'Annex A ISO/IEC 27001:2022' }
    ],
    uji: [
      'Kenapa keputusan "terima risiko" harus ditulis beserta nama pemiliknya?',
      'Kenapa urutan pemulihan ditentukan dari rugi per jam, bukan dari sistem mana yang paling mahal?',
      'Kenapa auditor menulis "tidak dapat diverifikasi", bukan "sesuai", untuk kontrol yang tidak bisa ia periksa?'
    ]
  },

  praktik: {
    tujuan: 'Kamu punya register risiko yang terurut dengan alasan, BIA yang menetapkan MTD dan urutan pemulihan, keputusan penanganan tiap risiko yang berdasar hitungan, dan prosedur tanggap insiden satu halaman yang bisa dijalankan orang lain.',
    alat: ['Satu organisasi atau sistem nyata', 'Spreadsheet untuk register risiko dan BIA', 'Daftar proses bisnis beserta orang yang memahaminya'],
    langkah: [
      { judul: 'Daftar asetnya sampai habis, lalu beri nilai',
        isi: `Tahap ini menentukan segalanya, dan alasannya keras: **aset yang tidak terdaftar tidak akan pernah dinilai, tidak akan masuk daftar risiko, dan tidak akan pernah dilindungi.**

Kebocoran besar sering terjadi lewat sistem yang tidak ada di daftar aset siapa pun — peladen uji yang lupa dimatikan, basis data salinan untuk demo, akun API dari proyek yang sudah selesai.` },
      { judul: 'Kalikan tiga angka, jangan satu',
        isi: `Untuk tiap aset, nilai **nilai asetnya**, **ancamannya**, dan **kelemahannya** pada skala 1–5, lalu kalikan.

Uji hasilnya: apakah urutan yang keluar masuk akal? Kalau kamu mengurutkan dari ancaman saja, situs profil perusahaan bisa duduk di atas cadangan yang tidak terlindungi — dan seluruh perhatian tertuju ke tempat yang salah.` },
      { judul: 'Tetapkan pita levelnya terhadap skor maksimum',
        isi: `Dengan skala 1–5 untuk tiga faktor, skor tertingginya 125. Tetapkan pita terhadap angka itu, bukan terhadap angka bulat sembarangan.

Periksa sebarannya: kalau lima dari delapan aset masuk "kritis", pitanya tidak memisahkan apa pun dan tidak berguna sebagai urutan perhatian.` },
      { judul: 'Susun BIA: MTD dan rugi per jam untuk tiap proses',
        isi: `Untuk tiap proses bisnis, tanyakan dua hal berbeda: **berapa lama boleh mati** (MTD), dan **berapa ruginya per jam**.

Angka MTD harus datang dari orang yang menjalankan prosesnya, bukan dari TI. MTD adalah kenyataan bisnis; RTO adalah janji TI, dan RTO harus lebih kecil dari MTD.` },
      { judul: 'Tentukan urutan pemulihan dari rugi per jam',
        isi: `Urutkan proses berdasarkan **rugi per jam**, bukan berdasarkan total rugi di MTD-nya.

Dua angka, dua kegunaan: **laju menentukan urutan** (jam pertama diberikan ke proses berlaju tertinggi), **MTD menentukan tenggat** yang tidak boleh dilewati satu pun proses.` },
      { judul: 'Putuskan penanganan tiap risiko dengan angka',
        isi: `Untuk tiap risiko hitung kerugian harapan sekarang, kerugian harapan setelah kendali dipasang, dan selisihnya. Bandingkan selisih itu dengan biaya kendalinya.

Kalau penghematannya di bawah biayanya, "kurangi" bukan pilihan yang benar — dan di situlah **alihkan** atau **terima** masuk. Keduanya pilihan yang sah.` },
      { judul: 'Tulis keputusan "terima" dengan nama pemiliknya',
        isi: `Ini yang membedakan menerima risiko dari mengabaikannya: keputusan terima **ditulis**, diberi nama pemilik, dan diberi tanggal peninjauan.

Risiko yang diabaikan tidak punya pemilik dan tidak akan pernah ditinjau, sehingga perubahan keadaan tidak akan menghasilkan tindakan apa pun.` },
      { judul: 'Ukur dan perbaiki waktu deteksimu',
        isi: `Tanyakan: kalau ada penyusup di sistemmu **sekarang**, dari mana kamu akan tahu?

Kalau jawabannya "kalau ada yang mengeluh", waktu deteksimu diukur dalam bulan. Hitung nilai memangkasnya dengan kurva kerugianmu sendiri — angkanya hampir selalu melampaui biaya pemantauannya.` },
      { judul: 'Tulis prosedur insiden satu halaman, lalu latih sekali',
        isi: `Enam fase: persiapan, identifikasi, pembatasan, pembasmian, pemulihan, pelajaran. Cantumkan nomor telepon dan siapa yang berwenang memutuskan.

Lalu latih sekali dengan skenario tertulis. Yang selalu ditemukan latihan: nomor yang sudah tidak aktif, dan tidak ada yang tahu siapa yang boleh memutuskan mematikan layanan.` }
    ],
    cek: [
      'Register risikomu memakai tiga faktor yang dikalikan, dan sebaran levelnya benar-benar memisahkan',
      'Setiap MTD di BIA-mu berasal dari orang yang menjalankan prosesnya',
      'Setiap risiko yang kamu terima punya nama pemilik dan tanggal peninjauan',
      'Kamu bisa menjawab dari mana kamu akan tahu kalau ada penyusup di sistemmu sekarang'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa waktu deteksi mengalahkan hampir semua kendali',

  konsep: `SMKI — sistem manajemen keamanan informasi — adalah gagasan bahwa keamanan bukan sekumpulan alat, melainkan **proses yang berjalan terus**: menilai, menangani, memantau, meninjau, lalu menilai lagi.

Bagian yang bisa dihitung dari gagasan itu ada di bawah.

**Enam tahap yang berurutan**

| Tahap | Isinya |
|---|---|
| 1. Identifikasi aset | apa saja yang perlu dilindungi |
| 2. Nilai aset | seberapa penting masing-masing |
| 3. Ancaman & kelemahan | apa yang mengancam, celahnya di mana |
| 4. Nilai risiko | aset x ancaman x kelemahan |
| 5. Analisis dampak (BIA) | berapa lama boleh mati, ruginya apa |
| 6. Level risiko | urutan perhatian dan penanganannya |

Urutannya tidak bisa ditukar, dan **tahap 1 yang paling sering dikerjakan setengah jalan**.

Akibatnya berat dan berantai: aset yang tidak terdaftar tidak akan pernah dinilai, tidak akan pernah masuk daftar risiko, dan tidak akan pernah dilindungi. Kebocoran besar sering terjadi lewat sistem yang tidak ada di daftar aset siapa pun — peladen uji yang lupa dimatikan, salinan basis data untuk demo, kunci API dari proyek yang sudah lama selesai.

**Register risiko: kalikan tiga, jangan satu**

| Aset | Nilai | Ancam | Lemah | Skor | Level |
|---|---|---|---|---|---|
| Basis data pelanggan | 5 | 4 | 4 | 80 | **KRITIS** |
| Akun surel pimpinan | 4 | 5 | 3 | 60 | TINGGI |
| Cadangan di rak kantor | 5 | 2 | 5 | 50 | TINGGI |
| Laptop pegawai lapangan | 3 | 4 | 4 | 48 | TINGGI |
| Peladen web publik | 3 | 5 | 3 | 45 | TINGGI |
| Berkas keuangan | 5 | 3 | 2 | 30 | sedang |
| Sistem absensi | 2 | 2 | 4 | 16 | sedang |
| Situs profil perusahaan | 1 | 4 | 3 | 12 | rendah |

Dua baris yang menjelaskan kenapa ketiganya harus dikalikan.

**Cadangan di rak kantor** punya ancaman **terkecil** — kebakaran kantor jarang. Tetapi nilainya maksimum dan kelemahannya maksimum, sehingga skornya naik ke atas.

**Situs profil perusahaan** punya ancaman **besar** — situs publik dipindai terus-menerus. Tetapi nilainya 1: kalau ia diretas, yang hilang cuma halaman yang bisa dipasang ulang dalam sejam.

Mengurutkan dari ancaman saja akan menaruh situs profil di atas cadangan, dan seluruh perhatian tertuju ke tempat yang salah.

Satu catatan tentang pita levelnya: dengan tiga faktor berskala 1–5, skor tertinggi adalah 125. Pitanya ditetapkan **terhadap angka itu**, bukan terhadap angka bulat sembarangan — dan hasilnya harus diperiksa. Kalau lima dari delapan aset masuk "kritis", pitanya tidak memisahkan apa pun.

**BIA: dua angka, dua kegunaan**

| Proses | MTD | Rugi/jam | Rugi di MTD | Urutan pulih |
|---|---|---|---|---|
| Penerimaan pembayaran | 4 jam | 30 jt | 120 jt | **1** |
| Pemesanan daring | 8 jam | 18 jt | 144 jt | 2 |
| Pengiriman barang | 24 jam | 9 jt | **216 jt** | 3 |
| Layanan pelanggan | 12 jam | 4 jt | 48 jt | 4 |
| Laporan manajemen | 7 hari | 1 jt | 168 jt | 5 |
| Rekrutmen | 14 hari | 0 | 0 | 6 |

**MTD** (maximum tolerable downtime) datang dari bisnisnya: berapa lama proses ini boleh mati. **RTO** adalah janji TI, dan RTO harus lebih kecil dari MTD.

Sekarang perhatikan kejutan di kolom "rugi di MTD".

Pengiriman barang menumpuk **216 juta** saat MTD-nya tercapai — lebih besar daripada penerimaan pembayaran yang cuma 120 juta. Bahkan laporan manajemen mencapai 168 juta, karena MTD-nya sepekan penuh.

Apakah berarti pengiriman dipulihkan lebih dulu? **Tidak.**

Kolom "rugi di MTD" mengukur batas **kesabaran**, bukan laju kerugian. Urutan pemulihan mengikuti **rugi per jam**, karena setiap jam pertama yang diberikan ke proses berlaju tertinggi menghemat paling banyak.

Jadi dua angka dengan dua kegunaan berbeda: **laju menentukan urutan, MTD menentukan tenggat.**

**Empat cara menangani risiko**

| Cara | Artinya | Contoh |
|---|---|---|
| **Hindari** | hentikan kegiatannya | tidak lagi menyimpan nomor kartu |
| **Kurangi** | pasang kendali | enkripsi, MFA, tambal celah |
| **Alihkan** | serahkan ke pihak lain | asuransi siber, layanan terkelola |
| **Terima** | sadar dan tidak berbuat | risikonya kecil, biayanya tak sepadan |

**"Terima" adalah pilihan yang sah**, dan sering yang benar. Bedanya dengan mengabaikan cuma satu hal: keputusan terima **ditulis, diberi pemilik, dan ditinjau ulang berkala**.

Risiko yang diabaikan tidak punya pemilik. Risiko yang diterima punya nama orang di sebelahnya — dan itu yang membuatnya muncul kembali saat keadaan berubah.

**Memilih penanganan dengan angka**

| Risiko | Rugi harapan | Hemat | Biaya | Putusan |
|---|---|---|---|---|
| Kebocoran basis data | 300 jt | 240 | 150 | **KURANGI** |
| Ransomware | 240 jt | 180 | 90 | **KURANGI** |
| Laptop hilang | 60 jt | 52 | 20 | **KURANGI** |
| Situs profil diretas | 3 jt | 2 | 40 | terima |
| Gempa merusak kantor | 30 jt | 24 | 400 | alihkan |

Baris "Situs profil diretas" yang paling instruktif. Peluangnya besar dan ia **pasti** terjadi cepat atau lambat — tetapi kerugiannya cuma 10 juta sementara kendalinya 40 juta.

Memasang kendali di situ bukan kehati-hatian. Ia **pemborosan**, dan uangnya diambil dari risiko lain yang lebih besar.

Baris "Gempa" juga tidak layak dikurangi sendiri, dan di situlah **alihkan** masuk: asuransi menutup kerugian berpeluang kecil tapi berdampak besar dengan biaya jauh di bawah membangun sendiri.

**Enam fungsi kerangka keamanan (NIST CSF 2.0)**

Versi 2.0 yang terbit Februari 2024 menambahkan **Govern** ke lima fungsi lama. Tata kelola sebelumnya terselip di Identify. Kini ia berdiri sendiri dan digambarkan di tengah lingkaran, karena dialah yang menetapkan strategi risiko, peran, dan kebijakan, termasuk pembagian anggaran di tabel ini.

| Fungsi | Artinya | Anggaran lazim | Yang disarankan |
|---|---|---|---|
| **Govern** | tetapkan arah, peran & aturan main | — | — |
| **Identify** | tahu apa yang dimiliki & risikonya | 5% | 15% |
| **Protect** | cegah kejadiannya | **70%** | 35% |
| **Detect** | temukan yang lolos | 10% | **25%** |
| **Respond** | tangani saat terjadi | 10% | 15% |
| **Recover** | pulihkan keadaan | 5% | 10% |

Uang hampir selalu menumpuk di **Protect**, dan sebabnya bukan analisis: di situ produk yang bisa dibeli paling banyak. Firewall, antivirus, pemindai — semuanya punya penjual, demo, dan brosur.

Yang kurang: **Detect**. Dan itu yang menentukan berapa lama penyusup berada di dalam sebelum diketahui.

**Kenapa waktu deteksi menentukan biaya**

Model penjenuhan, dengan seluruh nilai yang bisa hilang 4.000 juta dan separuhnya tercapai dalam 45 hari:

| Terdeteksi setelah | Kerugian | % nilai | Rugi/hari di rentang |
|---|---|---|---|
| 1 hari | 61 jt | 2% | 61 jt |
| 7 hari | 408 jt | 10% | 58 jt |
| 30 hari | 1.480 jt | 37% | 47 jt |
| 90 hari | 3.000 jt | 75% | 25 jt |
| 200 hari | 3.816 jt | 95% | 7 jt |

Kerugiannya **tidak tumbuh tanpa batas** — ia mendekati seluruh nilai yang bisa hilang lalu berhenti. Setelah 200 hari, praktis semuanya sudah hilang.

Kolom terakhir yang menjelaskan kenapa hari-hari awal paling menentukan: laju kerugiannya **turun terus**, dari 61 juta sehari di pekan pertama menjadi 7 juta sehari sesudah bulan ketiga. Dan turunnya bukan karena keadaan membaik, melainkan karena **sudah tidak banyak lagi yang tersisa untuk hilang.**

Selisih deteksi hari ke-7 dan hari ke-30 saja: **1.071 juta rupiah.** Itu nilai dari kemampuan mendeteksi, dan angkanya biasanya jauh melampaui biaya alat pemantauannya.

Ini yang membuat **MTTD** — waktu rata-rata sampai terdeteksi — jadi ukuran paling penting dalam keamanan.

**Enam fase tanggap insiden**

| Fase | Isinya | Catatan |
|---|---|---|
| 1. Persiapan | prosedur, kontak, alat, latihan | dikerjakan **sebelum** ada insiden |
| 2. Identifikasi | benarkah ini insiden, seluas apa | salah menilai di sini merusak sisanya |
| 3. Pembatasan | hentikan penyebarannya | **cabut jaringan, bukan matikan mesin** |
| 4. Pembasmian | hilangkan penyebabnya | tambal celah, cabut akses penyusup |
| 5. Pemulihan | kembalikan layanan, pantau ketat | pastikan tidak kembali lewat jalan sama |
| 6. Pelajaran | apa yang diubah supaya tak terulang | fase yang paling sering dilewati |

Fase 3 punya jebakan yang merusak seluruh penyelidikan. Naluri pertama saat menemukan penyusup: **matikan peladennya.**

Itu menghilangkan bukti yang hanya ada di memori — proses yang berjalan, sambungan jaringan yang terbuka, perkakas penyerang yang tidak pernah menyentuh cakram, kunci enkripsi yang sedang dipakai. Semuanya lenyap saat daya dicabut.

Yang benar: **putuskan jaringannya, biarkan mesin hidup.** Penyebarannya berhenti, buktinya tetap ada.

**Memilih ukuran keamanan**

| Ukuran | Mutu | Kenapa |
|---|---|---|
| Jumlah serangan diblokir | **menyesatkan** | naik kalau serangan bertambah, bukan kalau kita membaik |
| Jumlah tambalan dipasang | lemah | banyak tambalan tidak berarti yang penting sudah kena |
| **MTTD** — waktu sampai terdeteksi | bermakna | langsung menentukan besarnya kerugian |
| **MTTR** — waktu sampai pulih | bermakna | menentukan lama layanan terhenti |
| Cakupan MFA (persen akun) | bermakna | bisa diperiksa, langsung menutup jalur utama |
| Akun istimewa tanpa pemilik | bermakna | angkanya harus nol, dan mudah dihitung |

Ujinya satu pertanyaan: **kalau angka ini membaik, apakah keadaannya pasti membaik?**

"Serangan diblokir" gagal uji itu dengan cara yang menarik. Ia bisa **naik** karena kita dipindai lebih sering — keadaan tidak berubah, angkanya membaik. Dan ia bisa **turun** karena penyerang sudah masuk sehingga tidak perlu lagi mengetuk pintu — keadaan jauh lebih buruk, angkanya juga "membaik".

Ukuran yang bisa bergerak ke arah yang sama untuk dua keadaan yang berlawanan bukan ukuran. Ia hiasan laporan.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Kerugian MENJENUH: mendekati seluruh nilai yang bisa hilang\nMAKS  = 4000     # juta\nPARUH = 45       # hari untuk mencapai separuh\n\ndef kerugian(hari):\n    return MAKS * (1 - 0.5 ** (hari / PARUH))\n\n#   deteksi     kerugian   % nilai   rugi/hari di rentang\n#     1 hari       61 jt       2%            61 jt\n#     7 hari      408 jt      10%            58 jt\n#    30 hari    1.480 jt      37%            47 jt\n#    90 hari    3.000 jt      75%            25 jt\n#   200 hari    3.816 jt      95%             7 jt\n#\n# Selisih deteksi hari ke-7 dan ke-30: Rp 1.071 juta.',
      penjelasan: `Satu kurva yang menjelaskan kenapa anggaran keamanan hampir selalu dialokasikan ke tempat yang salah.

Mulai dari kenapa bentuk kurvanya seperti ini, karena bentuknya yang penting — angkanya andaian.

Naluri pertama memodelkan kerugian sebagai **pertumbuhan berganda**: penyusup bergerak lebih dalam tiap hari, jadi kerugiannya bertambah beberapa persen per hari. Model itu terasa masuk akal dan **salah**, karena ia tidak berbatas. Dijalankan 200 hari, ia menghasilkan angka yang melampaui nilai seluruh perusahaan puluhan ribu kali.

Yang benar: kerugian punya **batas atas**. Tidak mungkin kehilangan lebih dari seluruh yang dimiliki. Setelah data pelanggan disalin habis dan seluruh sistem dikuasai, hari ke-201 tidak menambah apa pun — sudah tidak ada lagi yang bisa hilang.

Jadi kurvanya **menjenuh**: naik cepat di awal, lalu melandai mendekati nilai maksimumnya.

Sekarang perhatikan kolom terakhir, karena di situ seluruh isi pelajarannya.

Kolom itu **laju kerugian per hari** di dalam tiap rentang, dan ia turun terus: 61, 58, 47, 25, 7.

Ini berarti hari-hari **paling awal** adalah hari yang paling mahal. Satu hari di pekan pertama berbiaya 61 juta; satu hari di bulan keempat berbiaya 7 juta.

Dan alasan turunnya penting untuk dibaca dengan benar: **bukan karena keadaan membaik.** Justru sebaliknya — pada bulan keempat penyerang sudah menguasai hampir semuanya. Lajunya turun karena **sudah tidak banyak lagi yang tersisa untuk diambil.**

Ini kebalikan penuh dari cara laporan insiden biasanya dibaca. Insiden yang "baru ditemukan setelah enam bulan tetapi kerugiannya tidak bertambah lagi" bukan kabar baik. Ia berarti kerugiannya sudah maksimum.

**Sekarang nilai praktisnya.**

Selisih antara mendeteksi di hari ke-7 dan di hari ke-30: **1.071 juta rupiah.**

Sekarang bandingkan dengan biaya memangkas waktu deteksi dari 30 hari menjadi 7. Yang dibutuhkan: pengumpulan log terpusat, aturan alarm untuk beberapa pola yang jelas, dan seseorang yang benar-benar melihat alarmnya.

Untuk organisasi menengah, itu berkisar puluhan sampai ratusan juta setahun — **di bawah** nilai yang dihematnya, sering jauh di bawah.

Dan hitungan itu hampir tidak pernah dibuat.

**Kenapa tidak dibuat: karena Detect tidak punya penjual yang baik.**

Perhatikan bentuk pembelanjaan yang lazim — 70 persen ke Protect. Sebabnya bukan analisis risiko. Sebabnya di Protect ada **produk**: firewall punya merek, antivirus punya demo, pemindai kerentanan punya brosur dengan angka. Semuanya bisa dibeli, dipasang, dan ditunjukkan ke pimpinan sebagai bukti tindakan.

Detect sebagian besar bukan produk. Ia **pekerjaan**: memutuskan apa yang layak dicatat, menulis aturan alarm yang tidak berisik, dan menugaskan orang menanggapinya. Sulit dibeli, sulit ditunjukkan, dan tidak menghasilkan momen serah terima yang bisa difoto.

Ada satu akibat lanjutan yang membuat ketidakseimbangan ini bertahan: **kegagalan Protect terlihat, kegagalan Detect tidak.** Firewall yang jebol adalah kejadian. Deteksi yang tidak ada bukan kejadian — ia ketiadaan, dan tidak ada laporan yang menyebut apa yang tidak terjadi.

Jadi organisasi bisa berjalan bertahun-tahun dengan pemantauan yang tidak berfungsi, dan tidak satu pun laporannya menunjukkan masalah — sampai ada yang menemukan penyusup yang sudah delapan bulan di dalam.

**Terakhir, cara memakai hitungan ini.**

Jangan ajukan pemantauan sebagai kebutuhan teknis. Ajukan sebagai angka: *"waktu deteksi kita saat ini sekitar X. Memangkasnya ke Y bernilai Z rupiah pada kurva kerugian kita, dan biayanya W."*

Argumen berbentuk itu bisa dibantah, diperbaiki, dan disetujui. Argumen berbentuk "kita butuh SIEM" tidak bisa dinilai oleh orang yang memegang anggarannya.`
    },
    {
      bahasa: 'python',
      kode: '# hemat = rugi harapan SEKARANG - rugi harapan SETELAH kendali\n#\n#   risiko                  rugi   hemat  biaya  putusan\n#   Kebocoran basis data  300 jt     240    150  KURANGI\n#   Ransomware            240 jt     180     90  KURANGI\n#   Laptop hilang          60 jt      52     20  KURANGI\n#   Situs profil diretas    3 jt       2     40  terima\n#   Gempa merusak kantor   30 jt      24    400  alihkan\n#\n# FASE 3 TANGGAP INSIDEN -- jebakan yang merusak bukti:\n#   naluri : MATIKAN peladennya\n#   benar  : PUTUSKAN jaringannya, mesin tetap hidup\n#\n# Yang hilang saat daya dicabut: proses berjalan,\n# sambungan aktif, perkakas yang tak pernah kena cakram.',
      penjelasan: `Dua keputusan yang bentuknya sangat berbeda, dan keduanya sering diambil keliru dengan alasan yang sama: **naluri kehati-hatian.**

**Keputusan pertama: kendali mana yang dipasang.**

Rumusnya sederhana. Kerugian harapan sekarang adalah \`peluang x kerugian\`. Setelah kendali dipasang, peluangnya turun, jadi kerugian harapannya juga turun. Selisihnya penghematan, dan penghematan itu dibandingkan dengan biaya kendalinya.

Tiga baris pertama lolos dengan jelas: menghemat lebih banyak daripada biayanya.

Sekarang baris **"Situs profil diretas"**, yang paling instruktif justru karena putusannya berlawanan dengan naluri.

Peluangnya paling besar di seluruh tabel — 30 persen setahun. Situs publik dipindai terus-menerus, dan cepat atau lambat ia **akan** kena. Naluri mengatakan: ini yang paling mungkin terjadi, tangani.

Tetapi kerugiannya cuma 10 juta. Halamannya bisa dipasang ulang dari cadangan dalam sejam, dan tidak ada data siapa pun di dalamnya. Kerugian harapannya 3 juta setahun; kendalinya 40 juta.

Memasang kendali di situ **bukan kehati-hatian**. Uangnya harus datang dari suatu tempat, dan tempat itu adalah risiko lain di tabel yang sama — yang kerugian harapannya ratusan juta.

Jadi kehati-hatian yang tidak dihitung **memindahkan** risiko, bukan mengurangi. Dan ia memindahkannya ke arah yang salah, karena yang menarik perhatian adalah yang paling **sering**, sedangkan yang merusak adalah yang paling **besar**.

Sekarang baris **"Gempa"**, yang menunjukkan kenapa "kurangi" bukan satu-satunya jawaban.

Peluangnya 1 persen, kerugiannya 3.000 juta. Kerugian harapannya 30 juta setahun — kecil. Tetapi kalau terjadi, ia bisa menghabiskan organisasinya.

Menguranginya sendiri butuh 400 juta: bangunan tahan gempa, pusat data kedua, dan seterusnya. Tidak sepadan menurut kerugian harapan.

Dan di sinilah **alihkan** bekerja, dengan sifat yang khas: asuransi paling berguna tepat untuk bentuk risiko seperti ini — **berpeluang kecil, berdampak sangat besar**. Preminya bisa jauh di bawah biaya membangun sendiri, karena penanggungnya menyebar risiko itu ke banyak pemegang polis yang tidak akan tertimpa gempa yang sama.

Perhatikan bahwa asuransi **tidak** berguna untuk risiko yang sering dan kecil. Untuk itu preminya akan mendekati kerugiannya sendiri, ditambah biaya administrasi.

**Keputusan kedua: apa yang dilakukan pada menit pertama insiden.**

Bentuknya berbeda sama sekali — tidak ada waktu menghitung, dan yang memutuskan sedang panik.

Naluri pertama saat menemukan penyusup di sebuah peladen: **matikan.** Cabut dayanya. Hentikan kerusakannya sekarang.

Naluri itu bekerja pada satu tujuan — menghentikan penyebaran — dan **menghancurkan** tujuan yang lain.

Yang hilang saat daya dicabut adalah segala sesuatu yang hanya ada di memori:

- **proses yang sedang berjalan**, termasuk perkakas penyerang
- **sambungan jaringan yang terbuka**, yang menunjukkan ke mana data dikirim
- **perkakas yang tidak pernah menyentuh cakram** — banyak serangan modern sengaja berjalan hanya di memori justru supaya tidak meninggalkan berkas
- **kunci enkripsi** yang sedang dipakai, yang pada kasus ransomware kadang masih ada di memori dan bisa menyelamatkan datanya

Semuanya lenyap dalam sekejap, dan tidak ada cara mengembalikannya.

Yang benar: **putuskan jaringannya, biarkan mesin hidup.** Kabel dicabut, atau porta dimatikan dari sisi switch.

Hasilnya: penyebaran berhenti seketika — penyerang kehilangan akses, data berhenti keluar — dan seluruh bukti di memori tetap ada untuk diambil.

Dan ini bagian yang menjelaskan kenapa **fase 1 (persiapan)** tidak bisa dilewati: keputusan ini harus sudah tertulis **sebelum** kejadian. Pada menit pertama insiden, tidak ada seorang pun yang akan menimbang untung-rugi pelestarian bukti. Yang terjadi adalah orang melakukan hal yang paling terasa benar, dan yang paling terasa benar adalah mencabut daya.

Satu baris di prosedur — *"jangan matikan mesin, putuskan jaringannya"* — adalah salah satu baris paling bernilai yang bisa ditulis di dokumen keamanan mana pun. Dan biayanya nol.`
    }
  ],

  kode: { python: String.raw`# ============================================
# SMKI: manajemen risiko, BIA, tanggap insiden
# ============================================

# --------------------------------------------
# 1. Enam tahap yang berurutan
# --------------------------------------------
print("--- proses manajemen risiko keamanan informasi ---")
TAHAP = [
    ("1. Identifikasi aset", "apa saja yang perlu dilindungi"),
    ("2. Nilai aset",        "seberapa penting masing-masing"),
    ("3. Ancaman & kelemahan", "apa yang mengancam, celahnya di mana"),
    ("4. Nilai risiko",      "aset x ancaman x kelemahan"),
    ("5. Analisis dampak (BIA)", "berapa lama boleh mati, ruginya apa"),
    ("6. Level risiko",      "urutan perhatian & penanganannya"),
]
for a, b in TAHAP:
    print("  " + a.ljust(26) + b)
print("")
print("  Urutannya tidak bisa ditukar, dan tahap 1 yang paling")
print("  sering dikerjakan setengah jalan.")
print("")
print("  Aset yang tidak terdaftar tidak akan pernah dinilai,")
print("  tidak akan pernah masuk daftar risiko, dan tidak akan")
print("  pernah dilindungi. Kebocoran besar sering terjadi lewat")
print("  sistem yang tidak ada di daftar aset siapa pun.")

# --------------------------------------------
# 2. Register risiko: nilai aset x ancaman x kelemahan
# --------------------------------------------
print("")
print("--- register risiko ---")
# (aset, nilai aset 1-5, ancaman 1-5, kelemahan 1-5)
ASET = [
    ("Basis data pelanggan",     5, 4, 4),
    ("Peladen web publik",       3, 5, 3),
    ("Berkas keuangan",          5, 3, 2),
    ("Laptop pegawai lapangan",  3, 4, 4),
    ("Sistem absensi",           2, 2, 4),
    ("Akun surel pimpinan",      4, 5, 3),
    ("Cadangan di rak kantor",   5, 2, 5),
    ("Situs profil perusahaan",  1, 4, 3),
]
# skor tertinggi yang mungkin 5 x 5 x 5 = 125, jadi pitanya
# ditetapkan terhadap 125 -- bukan angka bulat sembarangan
def level(skor):
    if skor >= 75:
        return "KRITIS"
    if skor >= 40:
        return "TINGGI"
    if skor >= 15:
        return "sedang"
    return "rendah"

print("  " + "aset".ljust(26) + "nilai".rjust(6) + "ancam".rjust(6)
      + "lemah".rjust(6) + "skor".rjust(6) + "  level")
baris = [(n * a * k, nama, n, a, k) for nama, n, a, k in ASET]
for skor, nama, n, a, k in sorted(baris, reverse=True):
    print("  " + nama.ljust(26) + str(n).rjust(6) + str(a).rjust(6)
          + str(k).rjust(6) + str(skor).rjust(6)
          + "  " + level(skor))
print("")
print("  Perhatikan 'Cadangan di rak kantor': ancamannya cuma")
print("  2 -- kebakaran kantor jarang. Tetapi nilainya")
print("  maksimum dan kelemahannya maksimum, sehingga skornya")
print("  naik ke atas.")
print("")
print("  Dan 'Situs profil perusahaan': ancamannya besar, tetapi")
print("  nilainya 1. Kalau ia diretas, yang hilang cuma halaman")
print("  yang bisa dipasang ulang dalam sejam.")
print("")
print("  Inilah gunanya mengalikan ketiganya. Mengurutkan dari")
print("  ancaman saja akan menaruh situs profil di atas cadangan")
print("  -- dan seluruh perhatian tertuju ke tempat yang salah.")

# --------------------------------------------
# 3. BIA: berapa lama boleh mati
# --------------------------------------------
print("")
print("--- analisis dampak bisnis (BIA) ---")
# (proses, MTD jam, rugi per jam juta rupiah)
PROSES = [
    ("Penerimaan pembayaran",   4,  30),
    ("Pemesanan daring",        8,  18),
    ("Pengiriman barang",      24,   9),
    ("Layanan pelanggan",      12,   4),
    ("Laporan manajemen",     168,   1),
    ("Rekrutmen",             336,   0),
]
print("  MTD = batas waktu mati yang masih bisa ditanggung")
print("")
urutan = {n: i + 1 for i, (n, _, _) in
          enumerate(sorted(PROSES, key=lambda x: -x[2]))}
print("  " + "proses".ljust(23) + "MTD".rjust(7)
      + "rugi/jam".rjust(10) + "di MTD".rjust(9)
      + "urutan pulih".rjust(14))
for nama, mtd, rugi in PROSES:
    total = mtd * rugi
    satuan = ("%.0f jam" % mtd) if mtd < 48 else ("%.0f hr" % (mtd / 24))
    print("  " + nama.ljust(23) + satuan.rjust(7)
          + (str(rugi) + " jt").rjust(10)
          + (f"{total:,}".replace(",", ".")).rjust(9)
          + str(urutan[nama]).rjust(14))
print("")
print("  RTO tiap proses harus LEBIH KECIL dari MTD-nya.")
print("  MTD datang dari bisnisnya; RTO adalah janji TI.")
print("")
print("  Sekarang perhatikan kejutan di kolom 'di MTD'.")
print("")
print("  Pengiriman barang menumpuk 216 juta pada saat MTD-nya")
print("  tercapai -- lebih besar daripada penerimaan pembayaran")
print("  yang cuma 120 juta. Bahkan laporan manajemen mencapai")
print("  168 juta, karena MTD-nya sepekan penuh.")
print("")
print("  Apakah berarti pengiriman harus dipulihkan lebih dulu?")
print("  Tidak. Kolom 'di MTD' mengukur batas KESABARAN, bukan")
print("  laju kerugian.")
print("")
print("  Urutan pemulihan mengikuti RUGI PER JAM, karena setiap")
print("  jam pertama diberikan ke proses berlaju tertinggi")
print("  menghemat paling banyak. MTD-nya berperan lain: ia")
print("  TENGGAT yang tidak boleh dilewati satu pun proses.")
print("")
print("  Jadi dua angka, dua kegunaan: laju menentukan urutan,")
print("  MTD menentukan batas waktu.")
print("")
print("  Perhatikan dua baris terakhir. Rekrutmen boleh mati dua")
print("  pekan tanpa kerugian terukur. Menyamakan perlindungannya")
print("  dengan penerimaan pembayaran membuang uang -- dan lebih")
print("  buruk, membuang PERHATIAN saat kejadian sungguhan.")
print("")
print("  Itu sebabnya BIA dikerjakan sebelum rencana pemulihan:")
print("  ia menentukan urutan menyalakan kembali sistem.")

# --------------------------------------------
# 4. Empat cara menangani risiko
# --------------------------------------------
print("")
print("--- empat pilihan penanganan ---")
CARA = [
    ("Hindari", "hentikan kegiatannya",
     "tidak lagi menyimpan nomor kartu"),
    ("Kurangi", "pasang kendali",
     "enkripsi, MFA, tambal celah"),
    ("Alihkan", "serahkan ke pihak lain",
     "asuransi siber, layanan terkelola"),
    ("Terima",  "sadar dan tidak berbuat",
     "kecil, biayanya tak sepadan"),
]
for a, b, c in CARA:
    print("  " + a.ljust(9) + b.ljust(26) + c)
print("")
print("  'Terima' adalah pilihan yang SAH, dan sering yang benar.")
print("  Bedanya dengan mengabaikan cuma satu: keputusan terima")
print("  DITULIS, ditandatangani, dan ditinjau ulang berkala.")
print("")
print("  Risiko yang diabaikan tidak punya pemilik. Risiko yang")
print("  diterima punya nama orang di sebelahnya.")

# --------------------------------------------
# 5. Memilih penanganan dengan angka
# --------------------------------------------
print("")
print("--- penanganan mana yang layak ---")
# (risiko, peluang setahun, kerugian juta, biaya kendali juta,
#  peluang sisa setelah kendali)
KASUS = [
    ("Kebocoran basis data",   0.15, 2000,  150, 0.03),
    ("Ransomware",             0.20, 1200,   90, 0.05),
    ("Laptop hilang",          0.40,  150,   20, 0.05),
    ("Situs profil diretas",   0.30,   10,   40, 0.05),
    ("Gempa merusak kantor",   0.01, 3000,  400, 0.002),
]
print("  " + "risiko".ljust(24) + "rugi".rjust(9)
      + "hemat".rjust(8) + "biaya".rjust(8) + "  putusan")
for nama, p, rugi, biaya, sisa in KASUS:
    harapan_kini = p * rugi
    harapan_sisa = sisa * rugi
    hemat = harapan_kini - harapan_sisa
    putusan = "KURANGI" if hemat > biaya else "terima/alihkan"
    print("  " + nama.ljust(24)
          + ("%.0f jt" % harapan_kini).rjust(9)
          + ("%.0f" % hemat).rjust(8)
          + ("%.0f" % biaya).rjust(8)
          + "  " + putusan)
print("")
print("  'rugi' di sini kerugian HARAPAN setahun (peluang x")
print("  kerugian), 'hemat' penurunannya setelah kendali dipasang.")
print("")
print("  Baris 'Situs profil diretas' menarik: peluangnya besar")
print("  dan pasti terjadi cepat atau lambat, tetapi kerugiannya")
print("  cuma 10 juta sementara kendalinya 40 juta.")
print("")
print("  Memasang kendali di situ bukan kehati-hatian -- ia")
print("  pemborosan, dan uangnya diambil dari risiko lain yang")
print("  lebih besar.")
print("")
print("  Baris 'Gempa' juga tidak layak dikurangi sendiri, dan")
print("  di situlah ALIHKAN masuk: asuransi menutup kerugian")
print("  berpeluang kecil tapi berdampak besar dengan biaya")
print("  jauh di bawah membangun sendiri.")

# --------------------------------------------
# 6. Enam fungsi kerangka keamanan (NIST CSF 2.0)
# --------------------------------------------
print("")
print("--- enam fungsi (NIST CSF 2.0) ---")
FUNGSI = [
    ("Govern",   "tetapkan arah, peran & aturan main",
     "strategi risiko, kebijakan, pengawasan pemasok"),
    ("Identify", "tahu apa yang dimiliki & risikonya",
     "daftar aset, penilaian risiko"),
    ("Protect",  "cegah kejadiannya",
     "kendali akses, enkripsi, pelatihan"),
    ("Detect",   "temukan yang lolos",
     "pemantauan, log, alarm"),
    ("Respond",  "tangani saat terjadi",
     "prosedur insiden, komunikasi"),
    ("Recover",  "pulihkan keadaan",
     "cadangan, rencana pemulihan"),
]
for a, b, c in FUNGSI:
    print("  " + a.ljust(10) + b)
    print("      " + c)
print("")
print("  Govern ada di tengah: ia yang memutuskan pembagian")
print("  uang dan perhatian untuk lima fungsi lainnya.")
print("")
ANGGARAN = [("Identify", 5, 15), ("Protect", 70, 35),
            ("Detect", 10, 25), ("Respond", 10, 15),
            ("Recover", 5, 10)]
print("  " + "fungsi".ljust(10) + "anggaran lazim".rjust(15)
      + "yang disarankan".rjust(17))
for nama, lazim, saran in ANGGARAN:
    print("  " + nama.ljust(10) + (str(lazim) + "%").rjust(15)
          + (str(saran) + "%").rjust(17))
print("")
print("  Uang hampir selalu menumpuk di Protect, karena di situ")
print("  produk yang bisa dibeli paling banyak.")
print("")
print("  Yang kurang: Detect. Dan itu yang menentukan berapa lama")
print("  penyusup berada di dalam sebelum diketahui.")

# --------------------------------------------
# 7. Kenapa waktu deteksi menentukan biaya
# --------------------------------------------
print("")
print("--- biaya insiden tumbuh selama tidak terdeteksi ---")
# Model penjenuhan: kerugian mendekati NILAI TOTAL yang bisa
# hilang, tidak tumbuh tanpa batas. Angkanya andaian; yang
# penting BENTUK kurvanya.
MAKS = 4000        # juta, seluruh nilai yang bisa hilang
PARUH = 45         # hari untuk mencapai separuh kerugian maksimum
print("  seluruh nilai yang bisa hilang : Rp "
      + f"{MAKS:,}".replace(",", ".") + " juta")
print("  separuhnya tercapai setelah    : " + str(PARUH) + " hari")
print("")
def kerugian(hari):
    return MAKS * (1 - 0.5 ** (hari / PARUH))

print("  " + "terdeteksi setelah".ljust(20) + "kerugian".rjust(11)
      + "% nilai".rjust(9) + "rugi/hari".rjust(12))
print("  " + "".ljust(20) + "".rjust(11) + "".rjust(9)
      + "di rentang".rjust(12))
sebelum_biaya, sebelum_hari = 0.0, 0
for hari in (1, 7, 30, 90, 200):
    biaya = kerugian(hari)
    per_hari = (biaya - sebelum_biaya) / (hari - sebelum_hari)
    sebelum_biaya, sebelum_hari = biaya, hari
    print("  " + ("%d hari" % hari).ljust(20)
          + (f"{int(biaya):,}".replace(",", ".") + " jt").rjust(11)
          + ("%.0f%%" % (biaya / MAKS * 100)).rjust(9)
          + ("%.0f jt" % per_hari).rjust(12))
print("")
h7, h30 = kerugian(7), kerugian(30)
print("  Kerugiannya TIDAK tumbuh tanpa batas -- ia mendekati")
print("  seluruh nilai yang bisa hilang, lalu berhenti. Setelah")
print("  200 hari, praktis semuanya sudah hilang.")
print("")
print("  Kolom terakhir yang menjelaskan kenapa hari-hari AWAL")
print("  paling menentukan: laju kerugiannya turun terus, dari")
print("  61 juta sehari di pekan pertama menjadi 7 juta sehari")
print("  sesudah bulan ketiga.")
print("")
print("  Dan turunnya BUKAN karena keadaan membaik, melainkan")
print("  karena sudah tidak banyak lagi yang tersisa untuk")
print("  hilang.")
print("")
print("  Selisih deteksi hari ke-7 dan hari ke-30 saja: Rp "
      + f"{int(h30 - h7):,}".replace(",", ".") + " juta.")
print("")
print("  Itu nilai dari kemampuan MENDETEKSI, dan angkanya")
print("  biasanya jauh melampaui biaya alat pemantauannya.")
print("")
print("  Ini yang membuat MTTD (waktu rata-rata sampai")
print("  terdeteksi) jadi ukuran paling penting -- lebih")
print("  penting daripada jumlah serangan yang ditahan.")

# --------------------------------------------
# 8. Enam fase tanggap insiden
# --------------------------------------------
print("")
print("--- fase tanggap insiden ---")
FASE = [
    ("1. Persiapan",   "prosedur, kontak, alat, latihan",
     "dikerjakan SEBELUM ada insiden"),
    ("2. Identifikasi", "benarkah ini insiden, seluas apa",
     "salah menilai di sini merusak sisanya"),
    ("3. Pembatasan",  "hentikan penyebarannya",
     "cabut jaringan, bukan matikan mesin"),
    ("4. Pembasmian",  "hilangkan penyebabnya",
     "tambal celah, cabut akses penyusup"),
    ("5. Pemulihan",   "kembalikan layanan, pantau ketat",
     "pastikan tidak kembali lewat jalan sama"),
    ("6. Pelajaran",   "apa yang diubah supaya tak terulang",
     "fase yang paling sering dilewati"),
]
for a, b, c in FASE:
    print("  " + a.ljust(17) + b)
    print("      " + c)
print("")
print("  Perhatikan fase 3. Naluri pertama: MATIKAN peladennya.")
print("")
print("  Itu menghilangkan bukti yang cuma ada di memori --")
print("  proses yang berjalan, sambungan jaringan, kunci")
print("  enkripsi yang sedang dipakai. Semuanya lenyap saat")
print("  daya dicabut.")
print("")
print("  Yang benar: PUTUSKAN jaringannya, biarkan mesin hidup.")
print("  Penyebarannya berhenti, buktinya tetap ada.")

# --------------------------------------------
# 9. Ukuran yang bermakna vs yang menyesatkan
# --------------------------------------------
print("")
print("--- memilih ukuran keamanan ---")
UKURAN = [
    ("Jumlah serangan diblokir", "MENYESATKAN",
     "naik kalau serangan bertambah, bukan kalau kita membaik"),
    ("Jumlah tambalan dipasang", "lemah",
     "banyak tambalan tidak berarti yang penting sudah kena"),
    ("MTTD - waktu sampai terdeteksi", "BERMAKNA",
     "langsung menentukan besarnya kerugian"),
    ("MTTR - waktu sampai pulih", "BERMAKNA",
     "menentukan lama layanan terhenti"),
    ("Cakupan MFA (% akun)", "BERMAKNA",
     "bisa diperiksa, dan langsung menutup jalur utama"),
    ("Akun istimewa tanpa pemilik", "BERMAKNA",
     "angkanya harus nol, dan mudah dihitung"),
]
for nama, mutu, kenapa in UKURAN:
    print("  " + nama.ljust(32) + mutu)
    print("      " + kenapa)
print("")
print("  Ujinya satu pertanyaan: kalau angka ini membaik, apakah")
print("  keadaannya PASTI membaik?")
print("")
print("  'Serangan diblokir' gagal uji itu -- ia bisa naik karena")
print("  kita dipindai lebih sering, dan turun karena penyerang")
print("  sudah masuk sehingga tidak perlu lagi mengetuk pintu.")` },
  output: `--- proses manajemen risiko keamanan informasi ---
  1. Identifikasi aset      apa saja yang perlu dilindungi
  2. Nilai aset             seberapa penting masing-masing
  3. Ancaman & kelemahan    apa yang mengancam, celahnya di mana
  4. Nilai risiko           aset x ancaman x kelemahan
  5. Analisis dampak (BIA)  berapa lama boleh mati, ruginya apa
  6. Level risiko           urutan perhatian & penanganannya

  Urutannya tidak bisa ditukar, dan tahap 1 yang paling
  sering dikerjakan setengah jalan.

  Aset yang tidak terdaftar tidak akan pernah dinilai,
  tidak akan pernah masuk daftar risiko, dan tidak akan
  pernah dilindungi. Kebocoran besar sering terjadi lewat
  sistem yang tidak ada di daftar aset siapa pun.

--- register risiko ---
  aset                       nilai ancam lemah  skor  level
  Basis data pelanggan           5     4     4    80  KRITIS
  Akun surel pimpinan            4     5     3    60  TINGGI
  Cadangan di rak kantor         5     2     5    50  TINGGI
  Laptop pegawai lapangan        3     4     4    48  TINGGI
  Peladen web publik             3     5     3    45  TINGGI
  Berkas keuangan                5     3     2    30  sedang
  Sistem absensi                 2     2     4    16  sedang
  Situs profil perusahaan        1     4     3    12  rendah

  Perhatikan 'Cadangan di rak kantor': ancamannya cuma
  2 -- kebakaran kantor jarang. Tetapi nilainya
  maksimum dan kelemahannya maksimum, sehingga skornya
  naik ke atas.

  Dan 'Situs profil perusahaan': ancamannya besar, tetapi
  nilainya 1. Kalau ia diretas, yang hilang cuma halaman
  yang bisa dipasang ulang dalam sejam.

  Inilah gunanya mengalikan ketiganya. Mengurutkan dari
  ancaman saja akan menaruh situs profil di atas cadangan
  -- dan seluruh perhatian tertuju ke tempat yang salah.

--- analisis dampak bisnis (BIA) ---
  MTD = batas waktu mati yang masih bisa ditanggung

  proses                     MTD  rugi/jam   di MTD  urutan pulih
  Penerimaan pembayaran    4 jam     30 jt      120             1
  Pemesanan daring         8 jam     18 jt      144             2
  Pengiriman barang       24 jam      9 jt      216             3
  Layanan pelanggan       12 jam      4 jt       48             4
  Laporan manajemen         7 hr      1 jt      168             5
  Rekrutmen                14 hr      0 jt        0             6

  RTO tiap proses harus LEBIH KECIL dari MTD-nya.
  MTD datang dari bisnisnya; RTO adalah janji TI.

  Sekarang perhatikan kejutan di kolom 'di MTD'.

  Pengiriman barang menumpuk 216 juta pada saat MTD-nya
  tercapai -- lebih besar daripada penerimaan pembayaran
  yang cuma 120 juta. Bahkan laporan manajemen mencapai
  168 juta, karena MTD-nya sepekan penuh.

  Apakah berarti pengiriman harus dipulihkan lebih dulu?
  Tidak. Kolom 'di MTD' mengukur batas KESABARAN, bukan
  laju kerugian.

  Urutan pemulihan mengikuti RUGI PER JAM, karena setiap
  jam pertama diberikan ke proses berlaju tertinggi
  menghemat paling banyak. MTD-nya berperan lain: ia
  TENGGAT yang tidak boleh dilewati satu pun proses.

  Jadi dua angka, dua kegunaan: laju menentukan urutan,
  MTD menentukan batas waktu.

  Perhatikan dua baris terakhir. Rekrutmen boleh mati dua
  pekan tanpa kerugian terukur. Menyamakan perlindungannya
  dengan penerimaan pembayaran membuang uang -- dan lebih
  buruk, membuang PERHATIAN saat kejadian sungguhan.

  Itu sebabnya BIA dikerjakan sebelum rencana pemulihan:
  ia menentukan urutan menyalakan kembali sistem.

--- empat pilihan penanganan ---
  Hindari  hentikan kegiatannya      tidak lagi menyimpan nomor kartu
  Kurangi  pasang kendali            enkripsi, MFA, tambal celah
  Alihkan  serahkan ke pihak lain    asuransi siber, layanan terkelola
  Terima   sadar dan tidak berbuat   kecil, biayanya tak sepadan

  'Terima' adalah pilihan yang SAH, dan sering yang benar.
  Bedanya dengan mengabaikan cuma satu: keputusan terima
  DITULIS, ditandatangani, dan ditinjau ulang berkala.

  Risiko yang diabaikan tidak punya pemilik. Risiko yang
  diterima punya nama orang di sebelahnya.

--- penanganan mana yang layak ---
  risiko                       rugi   hemat   biaya  putusan
  Kebocoran basis data       300 jt     240     150  KURANGI
  Ransomware                 240 jt     180      90  KURANGI
  Laptop hilang               60 jt      52      20  KURANGI
  Situs profil diretas         3 jt       2      40  terima/alihkan
  Gempa merusak kantor        30 jt      24     400  terima/alihkan

  'rugi' di sini kerugian HARAPAN setahun (peluang x
  kerugian), 'hemat' penurunannya setelah kendali dipasang.

  Baris 'Situs profil diretas' menarik: peluangnya besar
  dan pasti terjadi cepat atau lambat, tetapi kerugiannya
  cuma 10 juta sementara kendalinya 40 juta.

  Memasang kendali di situ bukan kehati-hatian -- ia
  pemborosan, dan uangnya diambil dari risiko lain yang
  lebih besar.

  Baris 'Gempa' juga tidak layak dikurangi sendiri, dan
  di situlah ALIHKAN masuk: asuransi menutup kerugian
  berpeluang kecil tapi berdampak besar dengan biaya
  jauh di bawah membangun sendiri.

--- enam fungsi (NIST CSF 2.0) ---
  Govern    tetapkan arah, peran & aturan main
      strategi risiko, kebijakan, pengawasan pemasok
  Identify  tahu apa yang dimiliki & risikonya
      daftar aset, penilaian risiko
  Protect   cegah kejadiannya
      kendali akses, enkripsi, pelatihan
  Detect    temukan yang lolos
      pemantauan, log, alarm
  Respond   tangani saat terjadi
      prosedur insiden, komunikasi
  Recover   pulihkan keadaan
      cadangan, rencana pemulihan

  Govern ada di tengah: ia yang memutuskan pembagian
  uang dan perhatian untuk lima fungsi lainnya.

  fungsi     anggaran lazim  yang disarankan
  Identify               5%              15%
  Protect               70%              35%
  Detect                10%              25%
  Respond               10%              15%
  Recover                5%              10%

  Uang hampir selalu menumpuk di Protect, karena di situ
  produk yang bisa dibeli paling banyak.

  Yang kurang: Detect. Dan itu yang menentukan berapa lama
  penyusup berada di dalam sebelum diketahui.

--- biaya insiden tumbuh selama tidak terdeteksi ---
  seluruh nilai yang bisa hilang : Rp 4.000 juta
  separuhnya tercapai setelah    : 45 hari

  terdeteksi setelah     kerugian  % nilai   rugi/hari
                                            di rentang
  1 hari                    61 jt       2%       61 jt
  7 hari                   408 jt      10%       58 jt
  30 hari                1.480 jt      37%       47 jt
  90 hari                3.000 jt      75%       25 jt
  200 hari               3.816 jt      95%        7 jt

  Kerugiannya TIDAK tumbuh tanpa batas -- ia mendekati
  seluruh nilai yang bisa hilang, lalu berhenti. Setelah
  200 hari, praktis semuanya sudah hilang.

  Kolom terakhir yang menjelaskan kenapa hari-hari AWAL
  paling menentukan: laju kerugiannya turun terus, dari
  61 juta sehari di pekan pertama menjadi 7 juta sehari
  sesudah bulan ketiga.

  Dan turunnya BUKAN karena keadaan membaik, melainkan
  karena sudah tidak banyak lagi yang tersisa untuk
  hilang.

  Selisih deteksi hari ke-7 dan hari ke-30 saja: Rp 1.071 juta.

  Itu nilai dari kemampuan MENDETEKSI, dan angkanya
  biasanya jauh melampaui biaya alat pemantauannya.

  Ini yang membuat MTTD (waktu rata-rata sampai
  terdeteksi) jadi ukuran paling penting -- lebih
  penting daripada jumlah serangan yang ditahan.

--- fase tanggap insiden ---
  1. Persiapan     prosedur, kontak, alat, latihan
      dikerjakan SEBELUM ada insiden
  2. Identifikasi  benarkah ini insiden, seluas apa
      salah menilai di sini merusak sisanya
  3. Pembatasan    hentikan penyebarannya
      cabut jaringan, bukan matikan mesin
  4. Pembasmian    hilangkan penyebabnya
      tambal celah, cabut akses penyusup
  5. Pemulihan     kembalikan layanan, pantau ketat
      pastikan tidak kembali lewat jalan sama
  6. Pelajaran     apa yang diubah supaya tak terulang
      fase yang paling sering dilewati

  Perhatikan fase 3. Naluri pertama: MATIKAN peladennya.

  Itu menghilangkan bukti yang cuma ada di memori --
  proses yang berjalan, sambungan jaringan, kunci
  enkripsi yang sedang dipakai. Semuanya lenyap saat
  daya dicabut.

  Yang benar: PUTUSKAN jaringannya, biarkan mesin hidup.
  Penyebarannya berhenti, buktinya tetap ada.

--- memilih ukuran keamanan ---
  Jumlah serangan diblokir        MENYESATKAN
      naik kalau serangan bertambah, bukan kalau kita membaik
  Jumlah tambalan dipasang        lemah
      banyak tambalan tidak berarti yang penting sudah kena
  MTTD - waktu sampai terdeteksi  BERMAKNA
      langsung menentukan besarnya kerugian
  MTTR - waktu sampai pulih       BERMAKNA
      menentukan lama layanan terhenti
  Cakupan MFA (% akun)            BERMAKNA
      bisa diperiksa, dan langsung menutup jalur utama
  Akun istimewa tanpa pemilik     BERMAKNA
      angkanya harus nol, dan mudah dihitung

  Ujinya satu pertanyaan: kalau angka ini membaik, apakah
  keadaannya PASTI membaik?

  'Serangan diblokir' gagal uji itu -- ia bisa naik karena
  kita dipindai lebih sering, dan turun karena penyerang
  sudah masuk sehingga tidak perlu lagi mengetuk pintu.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Hitung skor risiko tiap aset', waktu: 'O(n)', memori: 'dua perkalian per aset' },
      { operasi: 'Urutkan register risiko', waktu: 'O(n log n)', memori: 'n biasanya puluhan' },
      { operasi: 'Tentukan urutan pemulihan dari BIA', waktu: 'O(p log p)', memori: 'p = jumlah proses bisnis' },
      { operasi: 'Putuskan penanganan tiap risiko', waktu: 'O(n)', memori: 'satu perbandingan hemat vs biaya' },
      { operasi: 'Hitung kerugian pada waktu deteksi', waktu: 'O(1)', memori: 'satu pemangkatan' },
      { operasi: 'Kumpulkan MTD dari pemilik proses', waktu: 'jam sampai hari', memori: 'ini bagian mahalnya' }
    ],
    intuisi: `Seluruh hitungan di topik ini sepele dan bisa dikerjakan di spreadsheet. Yang mahal baris terakhir, dan mahalnya bukan komputasi: **MTD hanya bisa datang dari orang yang menjalankan prosesnya**, dan mendapatkannya menuntut wawancara serta kesediaan orang itu memikirkan pertanyaan yang belum pernah ia pikirkan.

Godaan yang harus dihindari: mengisi MTD sendiri dari sisi TI karena lebih cepat. Hasilnya angka yang tidak ada yang mengakui, dan pada saat insiden angka itu langsung dibantah oleh orang yang prosesnya sedang mati.

Dan perhatikan bahwa kurva kerugian \`O(1)\` itu — satu pemangkatan — adalah hitungan yang mengubah anggaran ratusan juta. Bagian tersulit dari seluruh topik ini bukan menghitungnya, melainkan **memutuskan angka MAKS dan PARUH-nya** secara jujur, lalu bersedia mempertahankannya.`
  },

  proyek: [
    {
      nama: 'Audit ISO/IEC 27001:2022 atas rebuild portal E-Office',
      isi: `Audit ini memakai daftar periksa 93 kontrol Annex A: 37 kontrol organisasi, 8 orang, 14 fisik, dan 34 teknologi. Kontrol teknologi diperiksa langsung dari kode, sedangkan kontrol lain dari pengamatan selama Kerja Praktik di sebuah instansi pemerintah daerah. Hasil di lingkup teknis: 8 sesuai, 8 perlu perbaikan atau observasi, 1 ketidaksesuaian minor, dan 0 mayor. Yang minor itu nilai bawaan \`.env.example\`: mode debug menyala dan cookie sesi tidak dipaksa lewat HTTPS.

Kesimpulan terpentingnya justru di luar kode: fondasi teknisnya kuat, tetapi kerangka tata kelola formal belum terbentuk, sehingga keamanannya masih bergantung pada kualitas kode. Beberapa kontrol, misalnya keamanan ruang server dan rencana pemulihan layanan, ditulis **tidak dapat diverifikasi**. Itu sikap auditor yang benar: yang tidak bisa diperiksa tidak boleh dianggap sesuai.`
    },
    {
      nama: 'Laporan footprinting OSINT (SpiderFoot)',
      isi: `Tabel rekomendasinya mengurutkan enam tindakan mulai dari temuan berisiko tinggi, dan setiap tindakan menunjuk subbab temuan yang ditanganinya. Itu bentuk kecil dari rencana penanganan risiko: setiap risiko punya tindakan, dan setiap tindakan bisa ditelusuri balik ke alasannya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memodelkan kerugian insiden sebagai pertumbuhan berganda tanpa batas.',
      kenapa: 'Kerugian tidak bisa melampaui seluruh nilai yang dimiliki, sehingga model tanpa batas menghasilkan angka yang mustahil dan langsung kehilangan kredibilitas. Bentuk yang benar menjenuh, mendekati nilai maksimum lalu melandai.',
      benar: 'Pakai model penjenuhan dengan batas atas berupa seluruh nilai yang bisa hilang, dan sebutkan andaian angkanya secara terbuka.'
    },
    {
      salah: 'Menentukan urutan pemulihan dari total kerugian pada MTD tiap proses.',
      kenapa: 'Total kerugian pada MTD mencampur laju kerugian dengan lama toleransi, sehingga proses berlaju rendah dengan MTD panjang bisa terlihat lebih besar. Urutan pemulihan ditentukan laju kerugian, karena jam pertama yang diberikan ke proses berlaju tertinggi menghemat paling banyak.',
      benar: 'Urutkan pemulihan berdasarkan kerugian per jam, dan pakai MTD sebagai tenggat yang tidak boleh dilewati.'
    },
    {
      salah: 'Mematikan peladen saat insiden ditemukan untuk menghentikan kerusakan.',
      kenapa: 'Mencabut daya menghapus seluruh bukti yang hanya ada di memori, yaitu proses yang berjalan, sambungan jaringan aktif, perkakas yang tidak menyentuh cakram, dan kunci enkripsi yang sedang dipakai. Penyelidikan sesudahnya kehilangan hampir semua yang bisa menjelaskan apa yang terjadi.',
      benar: 'Putuskan jaringannya dan biarkan mesin tetap hidup, lalu ambil citra memori sebelum tindakan lain.'
    },
    {
      salah: 'Memasang kendali untuk risiko yang paling sering terjadi lebih dulu.',
      kenapa: 'Frekuensi tinggi tidak berarti kerugian besar, dan anggaran yang terpakai di situ diambil dari risiko lain yang kerugian harapannya jauh lebih besar. Kehati-hatian yang tidak dihitung memindahkan risiko alih-alih menguranginya.',
      benar: 'Bandingkan penghematan kerugian harapan dengan biaya kendali untuk tiap risiko, lalu kerjakan yang selisihnya terbesar.'
    },
    {
      salah: 'Memperlakukan keputusan menerima risiko sebagai kelalaian yang harus dihindari.',
      kenapa: 'Sebagian risiko memang tidak layak dikurangi karena biaya kendalinya melampaui penghematannya, dan memaksakan kendali di situ membuang anggaran. Yang membedakan menerima dari mengabaikan adalah pencatatan, kepemilikan, dan peninjauan berkala.',
      benar: 'Tulis keputusan menerima beserta alasan, nama pemilik risikonya, dan tanggal peninjauan berikutnya.'
    },
    {
      salah: 'Memakai jumlah serangan yang berhasil diblokir sebagai ukuran keberhasilan keamanan.',
      kenapa: 'Angka itu naik ketika serangan bertambah meski keadaan tidak berubah, dan turun ketika penyerang sudah masuk sehingga tidak perlu lagi mencoba dari luar. Ukuran yang bergerak ke arah sama untuk dua keadaan berlawanan tidak memberi informasi.',
      benar: 'Pakai ukuran yang lulus uji arah, yaitu MTTD, MTTR, cakupan MFA, dan jumlah akun istimewa tanpa pemilik.'
    },
    {
      salah: 'Mengisi angka MTD dari sisi TI karena lebih cepat daripada mewawancarai pemilik proses.',
      kenapa: 'MTD adalah pernyataan tentang toleransi bisnis, bukan tentang kemampuan teknis, sehingga angka yang diisi TI tidak diakui oleh siapa pun. Pada saat insiden angka itu langsung dibantah oleh orang yang prosesnya sedang mati, dan seluruh rencana pemulihan kehilangan dasarnya.',
      benar: 'Kumpulkan MTD lewat wawancara dengan pemilik tiap proses dan catat siapa yang menyetujui angkanya.'
    }
  ],

  analogi: `Bayangkan kamu mengelola sebuah **gudang bahan makanan**.

**Daftar aset.** Kamu mencatat isi gudang. Beras, minyak, gula, mesin pendingin.

Yang tidak kamu catat: **kunci cadangan** yang digantung di belakang pintu, dan gudang kecil di belakang yang dipakai menyimpan barang sisa.

Enam bulan kemudian, barang hilang lewat gudang kecil itu. Ia tidak pernah dijaga — bukan karena diabaikan, tapi karena **tidak ada di daftar siapa pun**.

**Nilai, ancaman, kelemahan.** Tumpukan gula di ruang berkunci punya nilai tinggi, ancaman rendah, kelemahan rendah.

Karung beras di dekat pintu belakang yang rusak punya nilai tinggi, ancaman tinggi, **dan kelemahan tinggi**.

Kalau kamu mengurutkan cuma dari "seberapa sering ada yang mencoba masuk", pintu depan yang selalu diketuk orang akan menang. Padahal yang hilang lewat pintu belakang.

**Sekarang MTD.**

Kalau mesin pendingin mati, berapa lama sebelum rugi? Untuk daging, **empat jam**. Untuk beras, **berbulan-bulan** — beras tidak peduli.

Itu MTD, dan ia datang dari **sifat barangnya**, bukan dari tukang servisnya. Tukang servis yang menetapkan sendiri "empat hari cukup" sedang menebak tentang sesuatu yang bukan bidangnya.

Dan perhatikan bedanya dengan **urutan menyalakan kembali**. Kalau listrik pulih sebagian dan kamu cuma bisa menyalakan satu ruangan dulu, kamu menyalakan **ruang daging** — bukan karena MTD-nya pendek saja, tapi karena kerugiannya **per jam** paling besar.

Dua angka, dua kegunaan. Yang satu tenggat, yang lain urutan.

**Sekarang empat cara menangani.**

Pintu belakang rusak. Pilihanmu:

- **hindari** — berhenti memakai gudang belakang sama sekali
- **kurangi** — perbaiki pintunya
- **alihkan** — asuransikan isinya
- **terima** — biarkan, karena isinya cuma karung kosong

Keempatnya sah. Yang salah cuma satu: **membiarkan tanpa memutuskan**, sehingga tidak ada yang tahu apakah itu keputusan atau kelalaian.

Bedanya "terima" dari "abai": pada yang pertama, ada catatan bertanggal dengan namamu di sebelahnya, dan pengingat untuk memeriksa lagi tiga bulan lagi. Kalau nanti gudang belakang dipakai menyimpan barang mahal, catatan itu **muncul kembali**.

**Terakhir, dan ini yang paling penting.**

Ada yang mengambil satu karung tiap pekan.

Kalau kamu menghitung stok **setiap pekan**, kamu tahu setelah satu karung.

Kalau kamu menghitung stok **setahun sekali**, kamu tahu setelah lima puluh karung.

Perhatikan bahwa kunci pintumu sama bagusnya di kedua keadaan. Yang berbeda cuma **seberapa cepat kamu tahu**.

Dan sekarang bagian yang mengejutkan: kalau ia sudah mengambil lima puluh karung, kerugian **per pekan** justru mengecil — bukan karena ia berhenti, tapi karena **gudangnya sudah hampir kosong**.

Kerugian yang melandai bukan tanda keadaan membaik. Ia tanda tidak banyak lagi yang tersisa.

Itu sebabnya uang untuk **menghitung stok lebih sering** hampir selalu lebih berharga daripada uang untuk **kunci yang lebih bagus** — dan hampir selalu yang dibeli kuncinya, karena kunci ada tokonya dan menghitung stok tidak.`,

  latihan: [
    'Daftar seluruh aset satu organisasi nyata, lalu tunjukkan dua aset yang hampir kamu lewatkan dan jelaskan kenapa mudah terlewat.',
    'Susun register risiko dengan tiga faktor yang dikalikan untuk delapan aset, lalu periksa apakah sebaran levelnya benar-benar memisahkan.',
    'Tunjukkan satu aset berancaman rendah yang skornya tinggi, dan satu berancaman tinggi yang skornya rendah, lalu jelaskan keduanya.',
    'Wawancarai pemilik tiga proses bisnis untuk mendapatkan MTD-nya, lalu catat siapa yang menyetujui setiap angka.',
    'Tentukan urutan pemulihan dari rugi per jam, lalu tunjukkan satu proses yang urutannya berbeda bila dihitung dari total rugi di MTD.',
    'Hitung penghematan kerugian harapan dan biaya kendali untuk lima risiko, lalu putuskan penanganan masing-masing.',
    'Cari satu risiko di daftarmu yang peluangnya besar tetapi tidak layak dikurangi, lalu jelaskan dari mana anggarannya akan diambil bila dipaksakan.',
    'Bangun kurva kerugian penjenuhan untuk organisasimu, lalu hitung nilai memangkas waktu deteksi dari tiga puluh hari ke tujuh hari.',
    'Tulis prosedur tanggap insiden satu halaman, lalu latih sekali dengan skenario tertulis dan catat apa yang ternyata tidak berjalan.',
    'Ambil lima ukuran keamanan yang dipakai di satu tempat, lalu uji masing-masing dengan pertanyaan apakah membaiknya angka pasti berarti membaiknya keadaan.'
  ],
  kunci: [
    {
      petunjuk: 'Telusuri dari alur kerjanya, bukan dari daftar inventaris. Di mana datanya pernah singgah?',
      jawab: `**Contoh, klinik kecil:**

- rekam medis di aplikasi, dan **rekam medis kertas** sebelum tahun 2023
- komputer pendaftaran, jaringan Wi-Fi, server
- surel klinik dan akun media sosial
- data pegawai dan gaji
- cadangan di diska luar
- **foto hasil laboratorium di WhatsApp pribadi perawat**
- **mesin fotokopi yang menyimpan salinan dokumen** di cakram dalamnya

**Dua yang hampir terlewat** adalah dua yang terakhir.

- Foto di WhatsApp tidak dianggap sistem, karena tidak ada yang membelinya. Padahal isinya data kesehatan, dan tidak bisa dihapus dari jauh kalau ponselnya hilang.
- Mesin fotokopi dianggap perabot. Saat masa sewanya habis, cakramnya ikut pergi.

**Pertanyaan yang menemukan keduanya:** "Kalau dokumen ini dibutuhkan orang di ruangan sebelah, bagaimana cara kalian mengirimnya?"`
    },
    {
      petunjuk: 'Skor = nilai × ancaman × kelemahan, paling tinggi 125. Setelah selesai, hitung berapa aset di setiap level.',
      bahasa: 'python',
      kode: `from collections import Counter
aset = {"rekam medis digital": (5, 4, 3), "rekam medis kertas": (5, 2, 4), "foto di WhatsApp": (4, 4, 5),
        "komputer pendaftaran": (3, 4, 4), "cadangan diska luar": (5, 2, 5), "akun media sosial": (2, 4, 3),
        "Wi-Fi tamu": (2, 3, 3), "mesin fotokopi": (3, 1, 5)}
def level(s, batas=(75, 40, 15)):
    return next((n for n, b in zip(("KRITIS", "TINGGI", "sedang"), batas) if s >= b), "rendah")
nilai = {a: v * t * k for a, (v, t, k) in aset.items()}
for a, s in sorted(nilai.items(), key=lambda x: -x[1]):
    print(f"{a:<22}{s:>4}  {level(s)}")
print("pita 75/40/15:", dict(Counter(level(s) for s in nilai.values())))
print("pita 30/20/10:", dict(Counter(level(s, (30, 20, 10)) for s in nilai.values())))`,
      keluaran: `foto di WhatsApp        80  KRITIS
rekam medis digital     60  TINGGI
cadangan diska luar     50  TINGGI
komputer pendaftaran    48  TINGGI
rekam medis kertas      40  TINGGI
akun media sosial       24  sedang
Wi-Fi tamu              18  sedang
mesin fotokopi          15  sedang
pita 75/40/15: {'TINGGI': 4, 'KRITIS': 1, 'sedang': 3}
pita 30/20/10: {'KRITIS': 5, 'TINGGI': 1, 'sedang': 2}`,
      catatan: `**Pita pertama memisahkan:** satu kritis, dan sisanya terbagi. Pita kedua menaruh lima dari delapan aset di "kritis", sehingga tidak memberi tahu mana yang harus dikerjakan hari Senin.

Tetapkan pitanya **sebelum** melihat hasilnya, lalu periksa sekali. Menggeser pita sampai aset tertentu keluar dari "kritis" bukan lagi penilaian.`
    },
    {
      petunjuk: 'Cari yang nilai dan kelemahannya maksimum tetapi jarang terancam, lalu kebalikannya.',
      jawab: `Dari register di soal sebelumnya:

**Ancaman rendah, skor tinggi: cadangan diska luar** (5 × 2 × 5 = 50). Kebakaran atau pencurian jarang terjadi. Tetapi nilainya paling tinggi, dan kelemahannya juga: diskanya ditaruh di sebelah servernya. Kalau terjadi sekali saja, server dan cadangannya hilang bersama.

**Ancaman tinggi, skor rendah: akun media sosial** (2 × 4 × 3 = 24). Akun seperti ini dicoba dibobol setiap hari. Kalau berhasil, akibatnya memalukan, tetapi tidak ada data pasien di sana dan akunnya bisa diminta kembali.

**Pelajarannya:** yang sering terdengar di berita adalah ancaman. Kalau anggaran mengikuti berita, akun media sosial diurus lebih dulu dan diska itu tetap di tempatnya.`
    },
    {
      petunjuk: 'Tanyakan "apa yang terjadi di jam ke-…?", bukan "berapa lama boleh mati?".',
      jawab: `**Contoh hasil wawancara, klinik:**

| Proses | Yang dikatakan pemiliknya | MTD | Disetujui oleh |
|---|---|---|---|
| Pendaftaran pasien | "Sejam masih bisa pakai kertas. Setelah empat jam, antreannya sampai jalan." | 4 jam | kepala klinik |
| Resep ke apotek | "Dokternya bisa menulis tangan, asal riwayat alerginya terbaca." | 2 jam | dokter penanggung jawab |
| Laporan bulanan | "Terlambat sepekan paling ditegur." | 7 hari | kepala tata usaha |

**Kenapa pertanyaannya begitu:** kalau ditanya "berapa lama boleh mati?", semua orang menjawab "tidak boleh sama sekali". Kalau ditanya apa yang terjadi di jam pertama, keempat, dan kedelapan, mereka menemukan sendiri batasnya.

**Kenapa harus ada yang menyetujui:** angka itu menentukan biaya. MTD 2 jam butuh server cadangan yang siap, sedangkan 7 hari cukup dengan cadangan biasa. Yang menyetujui angkanya juga menyetujui harganya.`
    },
    {
      petunjuk: 'Urutkan dari rugi per jam. Bandingkan dengan urutan dari rugi per jam × MTD.',
      bahasa: 'python',
      kode: `proses = {"pendaftaran": (4, 6), "resep": (2, 9), "laboratorium": (24, 3), "penagihan asuransi": (72, 2), "laporan bulanan": (168, 0.2)}
laju = sorted(proses, key=lambda p: -proses[p][1])
total = sorted(proses, key=lambda p: -proses[p][0] * proses[p][1])
print("proses               MTD  juta/jam  rugi di MTD  urut laju  urut total")
for p, (mtd, r) in proses.items():
    print(f"{p:<20}{mtd:>4}{r:>10}{mtd * r:>13.1f}{laju.index(p) + 1:>11}{total.index(p) + 1:>12}")`,
      keluaran: `proses               MTD  juta/jam  rugi di MTD  urut laju  urut total
pendaftaran            4         6         24.0          2           4
resep                  2         9         18.0          1           5
laboratorium          24         3         72.0          3           2
penagihan asuransi    72         2        144.0          4           1
laporan bulanan      168       0.2         33.6          5           3`,
      catatan: `**Yang urutannya terbalik: penagihan asuransi.** Dari total ruginya ia nomor 1 (144 juta), karena boleh mati tiga hari penuh. Dari lajunya ia nomor 4.

Kalau dipulihkan lebih dulu, resep yang merugikan 9 juta setiap jam harus menunggu. **Laju** menentukan urutannya, dan **MTD** menentukan tenggatnya.`
    },
    {
      petunjuk: 'Hemat = (peluang sekarang − peluang sisa) × kerugian. Bandingkan dengan biaya setahun.',
      bahasa: 'python',
      kode: `kasus = [  # nama, peluang setahun, rugi (juta), peluang setelah kendali, biaya kendali (juta)
    ("server rusak tanpa cadangan teruji", 0.25, 400, 0.03, 12),
    ("ransomware", 0.15, 900, 0.04, 45),
    ("ponsel perawat hilang", 0.50, 60, 0.10, 8),
    ("akun media sosial dibobol", 0.40, 5, 0.05, 6),
    ("banjir merendam gedung", 0.01, 2500, 0.004, 180),
]
for n, p, rugi, sisa, biaya in kasus:
    hemat = (p - sisa) * rugi
    putusan = "kurangi" if hemat > biaya else ("alihkan" if rugi > 1000 else "terima")
    print(f"{n:<36}harapan {p * rugi:>5.0f}  hemat {hemat:>5.1f}  biaya {biaya:>4}  -> {putusan}")`,
      keluaran: `server rusak tanpa cadangan teruji  harapan   100  hemat  88.0  biaya   12  -> kurangi
ransomware                          harapan   135  hemat  99.0  biaya   45  -> kurangi
ponsel perawat hilang               harapan    30  hemat  24.0  biaya    8  -> kurangi
akun media sosial dibobol           harapan     2  hemat   1.8  biaya    6  -> terima
banjir merendam gedung              harapan    25  hemat  15.0  biaya  180  -> alihkan`,
      catatan: `**Media sosial** diterima: mencegahnya lebih mahal daripada akibatnya. Tulis keputusannya, beri nama penanggung jawab, dan tinjau lagi enam bulan kemudian.

**Banjir** dialihkan ke asuransi. Kerugian harapannya kecil, tetapi kalau terjadi, 2,5 miliar bisa menutup kliniknya. Untuk risiko seperti itu, rata-rata bukan satu-satunya yang dilihat.

Peluangnya semua taksiran. Coba gandakan atau bagi dua, lalu lihat putusan mana yang berubah. Yang tidak berubah bisa dikerjakan dengan tenang.`
    },
    {
      petunjuk: 'Peluang besar, tetapi rugi per kejadian kecil. Lalu lihat risiko mana yang anggarannya akan berkurang.',
      jawab: `**Akun media sosial dibobol:** peluangnya 40% setahun, dan ruginya Rp5 juta. Kerugian harapannya hanya Rp2 juta, sedangkan kendalinya Rp6 juta.

**Kalau dipaksakan**, Rp6 juta itu diambil dari anggaran yang sama dengan yang lain. Di daftar tadi, uang sebesar itu hampir cukup untuk mengelola ponsel perawat (Rp8 juta), yang menghemat Rp24 juta.

Jadi biaya sebenarnya bukan 6 juta, melainkan penghematan **24 juta yang tidak jadi didapat**.

**Yang tetap bisa dilakukan dengan gratis:** nyalakan MFA di akun itu, dan simpan kode pemulihannya di amplop tertutup. "Diterima" tidak berarti dibiarkan begitu saja.`
    },
    {
      petunjuk: 'Rugi(t) = maksimum × (1 − 0,5^(t ÷ waktu paruh)). Hitung di hari 30 dan hari 7.',
      bahasa: 'python',
      kode: `MAKS, PARUH = 1200, 45          # juta rupiah, hari
rugi = lambda t: MAKS * (1 - 0.5 ** (t / PARUH))
for t in (1, 7, 14, 30, 90):
    print(f"terdeteksi hari ke-{t:<3} rugi {rugi(t):>5.0f} juta  ({rugi(t) / MAKS:.0%})")
print(f"nilai memangkas 30 -> 7 hari: {rugi(30) - rugi(7):.0f} juta per kejadian")
p = 0.15
print(f"dengan peluang {p:.0%} setahun  : {p * (rugi(30) - rugi(7)):.0f} juta per tahun")
for paruh in (20, 90):
    r = lambda t: MAKS * (1 - 0.5 ** (t / paruh))
    print(f"kalau waktu paruhnya {paruh} hari: {r(30) - r(7):.0f} juta")`,
      keluaran: `terdeteksi hari ke-1   rugi    18 juta  (2%)
terdeteksi hari ke-7   rugi   123 juta  (10%)
terdeteksi hari ke-14  rugi   233 juta  (19%)
terdeteksi hari ke-30  rugi   444 juta  (37%)
terdeteksi hari ke-90  rugi   900 juta  (75%)
nilai memangkas 30 -> 7 hari: 321 juta per kejadian
dengan peluang 15% setahun  : 48 juta per tahun
kalau waktu paruhnya 20 hari: 517 juta
kalau waktu paruhnya 90 hari: 185 juta`,
      catatan: `**Angka yang dibawa ke pimpinan adalah yang per tahun**, bukan yang per kejadian. Alat pemantauan seharga 30 juta setahun masih sepadan. Yang seharga 100 juta tidak.

Dua baris terakhir menguji andaiannya. Waktu paruh 45 hari hanyalah taksiran, tetapi nilainya tidak jatuh ke nol walaupun taksirannya meleset jauh.`
    },
    {
      petunjuk: 'Satu halaman: siapa ditelepon, apa yang dilakukan dalam 15 menit pertama, dan apa yang tidak boleh dilakukan.',
      jawab: `**Prosedur satu halaman**

1. **Yang menemukan** menelepon penanggung jawab TI. Kalau 10 menit tidak diangkat, telepon kepala klinik. Nomornya ditulis di sini, dan **dicetak**.
2. **Cabut kabel jaringan. Jangan mematikan komputernya.**
3. Foto layarnya, dan catat jamnya.
4. Penanggung jawab menentukan: satu komputer, atau lebih?
5. Kalau lebih, matikan sambungan internet klinik, dan pindah ke formulir kertas.
6. Yang boleh bicara ke luar hanya kepala klinik.
7. Kalau data pasien terlibat, hubungi penasihat hukum **hari itu juga**, karena ada kewajiban memberi tahu dengan tenggat.

**Skenario latihan:** "Pukul 09.20, komputer pendaftaran menampilkan pesan minta tebusan. Penanggung jawab TI sedang cuti."

**Yang ternyata tidak berjalan:**

- nomor telepon hanya ada di grup WhatsApp, dan tidak ada yang tahu mana yang harus dipanggil
- stok formulir kertas hanya cukup untuk 20 pasien
- dua orang refleks mematikan komputernya

Ketiganya diperbaiki dalam sehari dengan biaya hampir nol. Itulah gunanya berlatih saat tidak ada kejadian.`
    },
    {
      petunjuk: 'Ujinya: kalau angkanya membaik, apakah keadaannya **pasti** membaik? Cari satu cara angkanya membaik sementara keadaannya memburuk.',
      jawab: `| Ukuran | Bisa membaik saat keadaan memburuk? | Lulus? |
|---|---|---|
| Serangan yang diblokir per bulan | ya: naik karena kita lebih sering diserang | tidak |
| Persen pegawai yang ikut pelatihan | ya: semua hadir, dan tetap mengklik | tidak |
| Persen akun yang memakai MFA | hampir tidak | **ya** |
| Hari sejak cadangan terakhir **berhasil dipulihkan** | hampir tidak | **ya** |
| Jumlah insiden yang dilaporkan | ya: turun karena orang takut melapor | tidak |

**Baris terakhir paling berbahaya.** Tim yang dimarahi setiap ada insiden akan melaporkan nol insiden, dan laporannya terlihat sempurna.

**Memperbaiki ukuran yang gagal:** ganti "ikut pelatihan" dengan "persen yang melaporkan surel uji dalam satu jam". Yang diukur adalah perbuatannya, bukan kehadirannya.`
    }
  ]
});

TOPICS.push({
  id: 'kaminfo-suricata',
  judul: 'IDS/IPS & Rule Suricata',
  kategori: 'kaminfo',
  tag: ['IDS', 'IPS', 'Suricata', 'rule', 'signature', 'false positive', 'threshold', 'eve.json', 'base rate'],
  ringkas: 'Membaca dan menulis rule Suricata dengan benar, dan memahami kenapa alert yang terlalu banyak sama buruknya dengan tidak ada alert.',

  fungsi: `**Mendeteksi serangan di lalu lintas jaringan, dan menyetelnya supaya alert-nya bisa dipercaya.**

Terpakai di:

- **Tugas instalasi Suricata** — memasang, menyetel \`suricata.yaml\`, memuat ruleset, dan membuktikan rule lokal menyala
- **Tugas DVWA–Suricata** — menulis rule untuk SQL injection, XSS, dan SYN flood, lalu membaca hasilnya
- **Proyek akhir Keamanan Informasi** — bobotnya 50% nilai, dan IDS ada di minggu 10–12
- **Pekerjaan SOC** — analis keamanan menghabiskan sebagian besar waktunya memilah alert seperti ini

Menulis rule yang **menyala** itu mudah. Yang sulit adalah rule yang **menyala hanya saat seharusnya**.`,

  feynman: {
    inti: `Bayangkan **satpam yang memegang poster buronan**.

**IDS** itu satpam yang mengamati lewat CCTV dan berteriak bila melihat wajah yang cocok. **IPS** itu satpam yang berdiri di pintu dan bisa menahan orang. Tetapi kalau ia salah orang, tamu yang sah ikut tertahan.

Setiap **rule** adalah satu poster: ciri-ciri yang harus cocok. Ciri yang terlalu umum membuat banyak orang tak bersalah dicurigai (**false positive**). Ciri yang terlalu sempit membuat buronan yang ganti baju lolos (**false negative**).

Untuk serangan banjir, satu ketukan di pintu tidak mencurigakan. Yang mencurigakan adalah 200 ketukan ke pintu yang sama dalam 5 detik. Itulah gunanya **threshold**.`,
    istilah: [
      { awam: 'satpam yang mengamati lewat CCTV', teknis: 'IDS (di samping jalur)' },
      { awam: 'satpam di pintu yang bisa menahan', teknis: 'IPS (inline, aksi \`drop\`)' },
      { awam: 'poster buronan', teknis: 'rule atau signature' },
      { awam: 'orang tak bersalah yang dicurigai', teknis: 'false positive' },
      { awam: 'buronan yang lolos karena ganti baju', teknis: 'false negative' },
      { awam: 'baru curiga setelah 200 ketukan dalam 5 detik', teknis: '\`threshold\`' },
      { awam: 'nomor poster dan revisinya', teknis: '\`sid\` dan \`rev\`' },
      { awam: 'buku laporan satpam', teknis: '\`fast.log\` dan \`eve.json\`' }
    ],
    uji: [
      'Kenapa IPS yang salah lebih merepotkan daripada IDS yang salah?',
      'Kenapa rule yang menyala saat diuji belum tentu rule yang bagus?',
      'Kenapa rule pendeteksi SYN flood perlu threshold?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memasang Suricata di lab sendiri, menulis rule lokal, membaca alert-nya, lalu mengukur false positive dan false negative-nya.',
    alat: ['VM Ubuntu dengan Suricata', 'DVWA di VM lain', 'jq', 'Python 3 untuk model di contoh kode'],
    langkah: [
      { judul: 'Setel jaringan rumah dan antarmuka',
        isi: `Di \`suricata.yaml\`, isi \`HOME_NET\` dengan jaringan lab dan pilih antarmuka di bagian \`af-packet\`.

Jalankan \`suricata -T\` untuk menguji konfigurasi **sebelum** me-restart layanan. Kesalahan ketik di YAML lebih cepat ketahuan di sini daripada lewat layanan yang diam-diam gagal hidup.` },
      { judul: 'Muat ruleset, lalu daftarkan rule lokal',
        isi: `\`suricata-update\` mengunduh ruleset bawaan (ET Open). Rule buatanmu ditaruh di \`local.rules\`, dan berkas itu harus **didaftarkan** di bagian \`rule-files\`.

Lupa mendaftarkannya adalah penyebab paling umum rule lokal "tidak pernah menyala".` },
      { judul: 'Tulis rule dengan sid dari rentang lokal',
        isi: `Pakai \`sid\` dari rentang 1000000–1999999, yang disediakan untuk rule lokal. Ruleset publik memakai rentang lain, sehingga sid-mu tidak bentrok.

Naikkan \`rev\` setiap kali rule diubah.` },
      { judul: 'Picu dari mesin lain, baca dua log',
        isi: `\`fast.log\` berisi satu baris per alert, cocok untuk dicek cepat. \`eve.json\` berisi JSON lengkap per kejadian.

Saring dengan jq, misalnya \`jq 'select(.event_type=="alert") | .alert.signature' eve.json\`. Field \`flow_id\` mengikat semua kejadian dalam satu sesi.` },
      { judul: 'Ukur false positive dan false negative',
        isi: `Siapkan beberapa permintaan **sah** yang mirip serangan (misalnya pencarian berisi kata "selection") dan beberapa variasi **serangan** (huruf kecil, lewat POST).

Catat mana yang menyala dan mana yang tidak, persis seperti tabel di contoh kode. Rule yang belum diuji dengan permintaan sah belum selesai ditulis.` },
      { judul: 'Batasi ke lab sendiri',
        isi: `Semua pengujian dilakukan di jaringan dan mesin milikmu sendiri. Memindai atau menyerang sistem orang lain tanpa izin adalah tindak pidana, termasuk untuk "latihan".` }
    ],
    cek: [
      'suricata -T lulus tanpa galat',
      'Rule lokal terdaftar di rule-files dan memakai sid 1000000 ke atas',
      'Alert muncul di fast.log dan eve.json saat dipicu dari mesin lain',
      'Ada catatan false positive dan false negative untuk setiap rule'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — membaca satu rule dari kiri ke kanan',

  konsep: `
**IDS dan IPS**

| | IDS | IPS |
|---|---|---|
| Letak | di samping jalur (SPAN/TAP) | di dalam jalur (inline) |
| Bisa memblokir? | tidak, hanya memberi tahu | ya, lewat rule \`drop\` atau \`reject\` |
| Kalau mati | lalu lintas tetap jalan | bisa ikut memutus lalu lintas |
| Risiko salah | alert palsu | **memblokir pengguna sah** |

Suricata bisa berjalan di kedua mode. Aksi \`drop\` hanya bermakna di mode IPS; di mode IDS ia tidak memblokir apa pun.

**Tiga metode deteksi (NIST SP 800-94)**

- **Signature-based** — mencocokkan pola yang sudah dikenal. Akurat untuk serangan lama, buta terhadap varian baru.
- **Anomaly-based** — membangun profil "normal" lalu menandai penyimpangan. Bisa menangkap yang baru, tetapi alert palsunya banyak.
- **Stateful protocol analysis** — memahami jalannya protokol dan menandai urutan yang tidak sah.

Banyak slide hanya menyebut dua yang pertama ditambah "hybrid". Metode ketiga sering terlewat.

**Anatomi rule**

Setiap rule terdiri dari **aksi**, **header**, dan **opsi** dalam kurung:

- **Aksi** — \`alert\`, \`pass\`, \`drop\`, \`reject\`
- **Header** — protokol, alamat dan port asal, arah, alamat dan port tujuan
- **Opsi** — dipisah titik koma: \`msg\`, kata kunci deteksi, \`sid\`, \`rev\`

**Urutan rule bukan urutan baris**

Firewall membaca aturan dari atas dan berhenti di kecocokan pertama. **Suricata tidak.** Rule diproses menurut urutan aksi, bawaannya \`pass\`, lalu \`drop\`, \`reject\`, \`alert\`. Rule \`pass\` di baris terakhir tetap menang atas \`alert\` di baris pertama.

**Sticky buffer dan modifier**

- **Sticky buffer** seperti \`http.uri\` ditulis **sebelum** content, dan berlaku untuk semua content sesudahnya.
- **Modifier** seperti \`nocase\` dan \`distance\` ditulis **sesudah** content, dan hanya berlaku untuk **satu content tepat di depannya**.
- \`distance\` menentukan mulai mencari sekian byte setelah kecocokan sebelumnya. \`within\` membatasi seberapa jauh kecocokan berikutnya boleh berada.

**Empat jenis ambang**

| Jenis | Perilaku dengan count 200 |
|---|---|
| threshold | alert setiap kecocokan ke-200 |
| limit | paling banyak 200 alert per jendela |
| both | satu alert per jendela, setelah 200 tercapai |
| detection_filter | alert untuk setiap kecocokan sesudah 200 |

Rule SYN flood dengan \`type both, count 200, seconds 5\` memberi **paling banyak satu alert per 5 detik** per tujuan, bukan satu alert per paket.

**Base rate: kenapa alert terasa bohong**

Kalau serangan hanya 1 dari 10.000 kejadian, IDS yang menangkap 99% serangan dan salah menandai 1% lalu lintas normal tetap menghasilkan **sekitar 100 alert palsu untuk setiap alert benar**. Analis yang dibanjiri alert palsu akhirnya mengabaikan semuanya. Inilah yang disebut **alert fatigue**, dan itu yang terjadi pada kasus kebocoran data Target tahun 2013: alert-nya ada, tetapi tidak ditindaklanjuti.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# MEMBACA RULE SQLi DARI KIRI KE KANAN
#
# alert http any any -> $HOME_NET any (
#   msg:"SQLi UNION SELECT di URI";
#   flow:to_server,established;
#   http.uri;
#   content:"UNION"; nocase;
#   content:"SELECT"; nocase; distance:0;
#   classtype:web-application-attack;
#   sid:1000010; rev:1;)
#
# alert http        aksi + protokol lapis aplikasi
# any any -> ...    dari mana saja ke jaringan lab
# flow:...          hanya permintaan di koneksi yang sudah jadi
# http.uri          semua content sesudahnya dicari di URI
# nocase            hanya untuk content TEPAT di depannya
# distance:0        SELECT dicari mulai dari akhir UNION
# sid / rev         nomor unik rule dan nomor revisinya
`,
      penjelasan: `
Rule ini mirip rule SQLi di tugas DVWA–Suricata, dan ia **benar secara sintaks**. Masalahnya ada di **apa yang dicakup**.

**False positive.** Kata "selection" mengandung "select". Dengan \`nocase\`, URI pencarian *european union selection* cocok dengan rule ini walaupun sama sekali bukan serangan. Di contoh kode, baris "pencarian sah" menyalakan rule A.

**False negative.** Rule hanya memeriksa \`http.uri\`. Serangan yang sama lewat **badan POST** tidak pernah dilihatnya. Di contoh kode, baris "serangan POST" lolos dari rule A.

**Rule B** memperlihatkan kesalahan yang lebih halus: \`nocase\` hanya ditulis sekali. Ia berlaku untuk "UNION" saja, sehingga "SELECT" tetap peka huruf. Hasilnya, serangan berhuruf kecil lolos. Rule B kebetulan tidak salah menyala pada "selection", tetapi itu bukan karena rulenya lebih baik.

**Rule C** memakai dua rule: satu untuk URI dan satu untuk badan permintaan, dengan pola yang menuntut batas kata setelah "select". Di contoh kode ia benar untuk kelima permintaan. Tetapi lima permintaan bukan bukti; pencarian seperti "union select committee" tetap akan memicunya. Signature selalu menukar false positive dengan false negative, dan tugasmu memilih titik tukar yang bisa dipertanggungjawabkan.
`
    }
  ],

  kode: {
    python: String.raw`# Model kecil cara Suricata menilai rule -- Python murni.
# Ini BUKAN Suricata. Ia hanya meniru beberapa perilaku yang
# paling sering disalahpahami, supaya bisa dibuktikan sendiri.
import re
import textwrap


def bedah(rule):
    """Pisahkan rule jadi kepala (aksi + header) dan opsi."""
    kepala, sisa = rule.split("(", 1)
    opsi = [o.strip() for o in sisa.rstrip(")").split(";")]
    return kepala.split(), [o for o in opsi if o]


# ---------- 1. Anatomi rule ----------
RULE_A = ('alert http any any -> $HOME_NET any '
          '(msg:"SQLi UNION SELECT di URI"; '
          'flow:to_server,established; http.uri; '
          'content:"UNION"; nocase; '
          'content:"SELECT"; nocase; distance:0; '
          'classtype:web-application-attack; '
          'sid:1000010; rev:1;)')

kepala, opsi = bedah(RULE_A)
print("--- 1. anatomi rule ---")
print("  aksi   : " + kepala[0])
print("  header : " + " ".join(kepala[1:]))
print("  opsi   :")
for o in opsi:
    print("    " + o)


# ---------- 2. Mesin pencocok mini ----------
def susun(opsi):
    """Ubah opsi jadi daftar syarat. Sticky buffer (http.uri)
    berlaku untuk semua content SESUDAHNYA; modifier (nocase,
    distance) berlaku untuk content TEPAT DI DEPANNYA."""
    syarat, buf = [], "paket"
    for o in opsi:
        kunci, _, nilai = o.partition(":")
        if kunci in ("http.uri", "http.request_body"):
            buf = kunci
        elif kunci == "content":
            syarat.append({"jenis": "content", "buf": buf,
                           "pola": nilai.strip('"'),
                           "nocase": False, "distance": None})
        elif kunci == "nocase":
            syarat[-1]["nocase"] = True
        elif kunci == "distance":
            syarat[-1]["distance"] = int(nilai)
        elif kunci == "pcre":
            badan, bendera = nilai.strip('"')[1:].rsplit("/", 1)
            flag = re.I if "i" in bendera else 0
            syarat.append({"jenis": "pcre", "buf": buf,
                           "regex": re.compile(badan, flag)})
    return syarat


def cocok(syarat, minta, i=0, akhir=0):
    """Coba semua kemungkinan letak (backtracking), seperti
    mesin deteksi: kalau content berikutnya gagal, content
    sebelumnya dicari lagi di posisi lain."""
    if i == len(syarat):
        return True
    s = syarat[i]
    teks = minta.get(s["buf"], "")
    if s["jenis"] == "pcre":
        return (bool(s["regex"].search(teks))
                and cocok(syarat, minta, i + 1, 0))
    pola = s["pola"]
    if s["nocase"]:
        teks, pola = teks.lower(), pola.lower()
    mulai = 0
    if s["distance"] is not None:
        mulai = akhir + s["distance"]
    pos = teks.find(pola, mulai)
    while pos != -1:
        if cocok(syarat, minta, i + 1, pos + len(pola)):
            return True
        pos = teks.find(pola, pos + 1)
    return False


RULE_B = ('alert http any any -> $HOME_NET any '
          '(msg:"SQLi, nocase cuma sekali"; http.uri; '
          'content:"UNION"; nocase; content:"SELECT"; '
          'distance:0; sid:1000011; rev:1;)')
RULE_C1 = ('alert http any any -> $HOME_NET any '
           '(msg:"SQLi di URI"; http.uri; '
           'pcre:"/union\\s+(all\\s+)?select\\b/i"; '
           'sid:1000012; rev:1;)')
RULE_C2 = ('alert http any any -> $HOME_NET any '
           '(msg:"SQLi di badan POST"; http.request_body; '
           'pcre:"/union\\s+(all\\s+)?select\\b/i"; '
           'sid:1000013; rev:1;)')

ATURAN = {
    "A": [susun(bedah(RULE_A)[1])],
    "B": [susun(bedah(RULE_B)[1])],
    "C": [susun(bedah(RULE_C1)[1]), susun(bedah(RULE_C2)[1])],
}

# Payload uji yang jinak (UNION SELECT 1,2), seperti di lab DVWA.
# URI ditulis sudah ter-decode supaya mudah dibaca.
P = "/dvwa/vulnerabilities/sqli/"
PERMINTAAN = [
    ("serangan GET", True,
     {"http.uri": P + "?id=1' UNION SELECT 1,2#"}),
    ("pencarian sah", False,
     {"http.uri": "/cari?q=european union selection"}),
    ("huruf kecil", True,
     {"http.uri": P + "?id=1' union select 1,2#"}),
    ("serangan POST", True,
     {"http.uri": P, "http.request_body": "id=1' UNION SELECT 1,2#"}),
    ("halaman biasa", False,
     {"http.uri": "/index.php?page=about"}),
]

print("")
print("--- 2. tiga versi rule, lima permintaan ---")
for nama, rule in (("A", RULE_A), ("B", RULE_B),
                   ("C", RULE_C1), ("", RULE_C2)):
    deteksi = "; ".join(o for o in bedah(rule)[1]
                       if not o.startswith(("msg", "sid", "rev",
                                            "flow", "classtype")))
    baris = textwrap.wrap(deteksi, 60, break_long_words=False)
    print("  " + (nama or " ").ljust(3) + baris[0])
    for b in baris[1:]:
        print("     " + b)
print("")
print("  " + "permintaan".ljust(16)
      + "".join(k.rjust(5) for k in ATURAN) + "seharusnya".rjust(14))
salah = {k: [0, 0] for k in ATURAN}          # [FP, FN]
for nama, serangan, minta in PERMINTAAN:
    sel = []
    for k, rules in ATURAN.items():
        kena = any(cocok(r, minta) for r in rules)
        sel.append("ya" if kena else "-")
        if kena and not serangan:
            salah[k][0] += 1
        if serangan and not kena:
            salah[k][1] += 1
    print("  " + nama.ljust(16) + "".join(x.rjust(5) for x in sel)
          + ("alert" if serangan else "diam").rjust(14))
print("")
for k, (fp, fn) in salah.items():
    print("  rule " + k + ": false positive " + str(fp)
          + ", false negative " + str(fn))


# ---------- 3. Empat jenis ambang ----------
def jalankan(jenis, n, count):
    """n kecocokan dalam SATU jendela waktu, satu tujuan."""
    hit = alert = 0
    for _ in range(n):
        hit += 1
        if jenis == "threshold" and hit == count:
            alert += 1
            hit = 0                      # hitungan diulang
        elif jenis == "limit" and hit <= count:
            alert += 1
        elif jenis == "both" and hit == count:
            alert += 1
        elif jenis == "detection_filter" and hit > count:
            alert += 1
    return alert


print("")
print("--- 3. ambang count 200 dalam satu jendela ---")
print("  jenis               1000 kecocokan   150 kecocokan")
for jenis in ("threshold", "limit", "both", "detection_filter"):
    print("  " + jenis.ljust(18)
          + str(jalankan(jenis, 1000, 200)).rjust(12)
          + str(jalankan(jenis, 150, 200)).rjust(16))

# ---------- 4. Base rate: kenapa alert terasa bohong ----------
p_serang = 1 / 10_000      # 1 dari 10.000 event adalah serangan
deteksi = 0.99             # 99% serangan tertangkap
salah_tanda = 0.01         # 1% event normal ikut ditandai
p_alert = deteksi * p_serang + salah_tanda * (1 - p_serang)
benar = deteksi * p_serang / p_alert
N = 1_000_000
print("")
print("--- 4. base rate ---")
print("  P(serangan | alert) = " + format(benar, ".4f"))
print("  dari " + format(N, ",") + " event:")
print("    alert benar : " + format(round(N * p_serang * deteksi), ","))
print("    alert palsu : "
      + format(round(N * (1 - p_serang) * salah_tanda), ","))

# ---------- 5. flow:established dan paket SYN ----------
print("")
print("--- 5. rule 'flags:S; flow:established' ---")
langkah = [("klien -> server", "S"), ("server -> klien", "SA"),
           ("klien -> server", "A"), ("klien -> server", "PA")]
fase = 0                         # jumlah langkah handshake terlihat
for arah, flags in langkah:
    if fase < 3:
        fase += 1
    established = fase >= 3      # sesudah SYN, SYN-ACK, ACK
    kena = flags == "S" and established
    print("  " + arah + "  " + flags.ljust(3)
          + ("established" if established else "belum").ljust(13)
          + ("COCOK" if kena else "tidak cocok"))`
  },

  output: `--- 1. anatomi rule ---
  aksi   : alert
  header : http any any -> $HOME_NET any
  opsi   :
    msg:"SQLi UNION SELECT di URI"
    flow:to_server,established
    http.uri
    content:"UNION"
    nocase
    content:"SELECT"
    nocase
    distance:0
    classtype:web-application-attack
    sid:1000010
    rev:1

--- 2. tiga versi rule, lima permintaan ---
  A  http.uri; content:"UNION"; nocase; content:"SELECT"; nocase;
     distance:0
  B  http.uri; content:"UNION"; nocase; content:"SELECT";
     distance:0
  C  http.uri; pcre:"/union\\s+(all\\s+)?select\\b/i"
     http.request_body; pcre:"/union\\s+(all\\s+)?select\\b/i"

  permintaan          A    B    C    seharusnya
  serangan GET       ya   ya   ya         alert
  pencarian sah      ya    -    -          diam
  huruf kecil        ya    -   ya         alert
  serangan POST       -    -   ya         alert
  halaman biasa       -    -    -          diam

  rule A: false positive 1, false negative 1
  rule B: false positive 0, false negative 2
  rule C: false positive 0, false negative 0

--- 3. ambang count 200 dalam satu jendela ---
  jenis               1000 kecocokan   150 kecocokan
  threshold                    5               0
  limit                      200             150
  both                         1               0
  detection_filter           800               0

--- 4. base rate ---
  P(serangan | alert) = 0.0098
  dari 1,000,000 event:
    alert benar : 99
    alert palsu : 9,999

--- 5. rule 'flags:S; flow:established' ---
  klien -> server  S  belum        tidak cocok
  server -> klien  SA belum        tidak cocok
  klien -> server  A  established  tidak cocok
  klien -> server  PA established  tidak cocok`,

  proyek: [
    {
      nama: 'Instalasi Suricata (tugas kelompok)',
      isi: `Suricata 8.0.8 dipasang dari repositori OISF di Ubuntu 26.04 dalam VirtualBox. Dua bagian \`suricata.yaml\` yang disetel adalah \`HOME_NET\`, yang bawaannya sudah mencakup 10.0.0.0/8 sehingga alamat VM sudah termasuk, dan antarmuka di bagian \`af-packet\`. Ruleset diunduh dengan \`suricata-update\`, yang tanpa konfigurasi tambahan memakai Emerging Threats Open.`
    },
    {
      nama: 'Simulasi serangan DVWA dan deteksi Suricata',
      isi: `Empat rule lokal (sid 1000010, 1000012, 1000015, dan 1000020) ditulis tanpa mengikat alamat IP. Keempat serangan, yaitu SQL injection, XSS reflected, CSRF, dan SYN flood, tercatat di \`fast.log\` saat Suricata memantau antarmuka loopback dalam mode IDS.

Langkah lanjutannya adalah menguji **cakupan**, bukan hanya menyala atau tidak. Rule SQLi mencari \`UNION\` lalu \`SELECT\` di URI, jadi payload \`' OR 1=1 -- -\` yang dipakai di lab pentest tidak akan cocok. Rule XSS mencari \`<script\`, jadi \`<img onerror=...>\` lolos. Rule CSRF cocok dengan **setiap** permintaan ganti kata sandi, termasuk yang sah, karena yang dikenalinya alamat halamannya, bukan pemalsuannya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira rule dibaca dari atas dan berhenti di kecocokan pertama, seperti firewall.',
      kenapa: 'Suricata memproses rule menurut urutan aksi, bawaannya pass, drop, reject, lalu alert. Rule pass di baris terakhir tetap mengalahkan alert di baris pertama.',
      benar: 'Atur prioritas lewat jenis aksi dan opsi priority, bukan lewat urutan baris di berkas.'
    },
    {
      salah: 'Menulis nocase sekali dan mengira berlaku untuk semua content.',
      kenapa: 'Modifier seperti nocase dan distance hanya berlaku untuk satu content tepat di depannya. Di contoh kode, rule B meloloskan serangan berhuruf kecil karena "SELECT" masih peka huruf.',
      benar: 'Tulis nocase setelah setiap content yang tidak peka huruf, lalu uji dengan variasi huruf besar dan kecil.'
    },
    {
      salah: 'Hanya memeriksa http.uri untuk serangan yang bisa dikirim lewat badan permintaan.',
      kenapa: 'Sticky buffer membatasi pencarian ke satu bagian permintaan. Serangan lewat POST, cookie, atau header tidak pernah dilihat rule yang hanya membaca URI.',
      benar: 'Buat rule terpisah untuk http.request_body dan bagian lain yang relevan, lalu uji keduanya.'
    },
    {
      salah: 'Memakai flow:established pada rule yang mencari paket SYN.',
      kenapa: 'Koneksi baru berstatus established setelah jabat tangan tiga langkah selesai, sedangkan SYN adalah paket pertamanya. Di contoh kode, rule itu tidak cocok pada satu paket pun.',
      benar: 'Untuk deteksi SYN flood atau pemindaian port, pakai flags:S tanpa flow:established, ditambah ambang yang sesuai.'
    },
    {
      salah: 'Menyebut IDS "memblokir serangan" dalam laporan.',
      kenapa: 'Mode IDS hanya mengamati salinan lalu lintas. Ia memberi tahu, tetapi paket serangan tetap sampai ke tujuan. Aksi drop baru bermakna di mode IPS yang dipasang inline.',
      benar: 'Tulis "mendeteksi" untuk mode IDS, dan sebut mode IPS secara eksplisit bila memang memblokir.'
    },
    {
      salah: 'Lupa mendaftarkan local.rules di rule-files, atau langsung me-restart tanpa suricata -T.',
      kenapa: 'Rule yang tidak didaftarkan tidak pernah dimuat, sehingga tidak ada alert dan tidak ada pesan galat yang jelas. Kesalahan YAML bisa membuat layanan gagal hidup diam-diam.',
      benar: 'Daftarkan berkasnya, jalankan suricata -T, baru restart dan picu satu rule uji sederhana.'
    },
    {
      salah: 'Menulis "lebih dari 200 alert" untuk rule threshold type both dengan count 200.',
      kenapa: 'Type both memberi satu alert per jendela waktu setelah hitungan tercapai. Di contoh kode, 1.000 kecocokan dalam satu jendela hanya menghasilkan satu alert.',
      benar: 'Pilih jenis ambang sesuai kebutuhan: limit untuk membatasi jumlah, detection_filter bila setiap kecocokan sesudah ambang perlu dicatat.'
    }
  ],

  analogi: `Bayangkan keamanan sebuah gedung.

**IDS** adalah **kamera CCTV dengan alarm**. Ia melihat semua orang yang lewat dan berbunyi saat ada yang mencurigakan, tetapi tidak bisa menahan siapa pun. Kalau kameranya mati, pintu tetap terbuka.

**IPS** adalah **satpam di pintu**. Ia bisa menolak orang masuk. Tetapi kalau satpam salah menilai, **tamu yang sah ikut tertahan**, dan kalau satpamnya pingsan, pintunya bisa ikut terkunci.

**Signature** adalah daftar foto pencuri yang sudah dikenal. Pencuri yang sama ketahuan, pencuri baru dengan wajah lain lolos.

**Base rate** adalah alarm yang berbunyi setiap kali ada orang berjaket hitam. Kalau hampir semua tamu memakai jaket hitam dan pencurinya jarang datang, alarm berbunyi seratus kali sehari untuk tamu biasa. Lama-lama satpam berhenti menoleh, dan saat pencuri sungguhan datang, alarmnya diabaikan.`,

  latihan: [
    'Jelaskan perbedaan IDS dan IPS dari sisi letak pemasangan, kemampuan memblokir, dan risiko kesalahannya.',
    'Sebutkan tiga metode deteksi menurut NIST SP 800-94, beserta kelebihan dan kelemahan masing-masing.',
    'Bedah rule SQLi di contoh kode bagian per bagian: aksi, header, sticky buffer, content, modifier, dan meta.',
    'Kenapa rule A menyala pada "european union selection"? Usulkan satu cara mengurangi false positive itu tanpa membuat false negative baru, lalu sebut kelemahannya.',
    'Dengan count 200 dalam satu jendela, berapa alert yang dihasilkan threshold, limit, both, dan detection_filter untuk 450 kecocokan? Periksa dengan mengubah contoh kode.',
    'Hitung ulang P(serangan | alert) bila serangan 1 dari 1.000 kejadian dan salah tanda turun menjadi 0,1%. Apa pelajarannya untuk tuning?',
    'Tulis rule untuk mendeteksi permintaan ke halaman ganti kata sandi DVWA. Jelaskan kenapa rule itu tidak benar-benar mendeteksi CSRF.',
    'Kenapa rule pass di baris terakhir berkas bisa mengalahkan rule alert di baris pertama?'
  ],
  kunci: [
    {
      petunjuk: 'Di samping jalur atau di dalam jalur? Dari situ dua jawaban lainnya mengikuti.',
      jawab: `| | IDS | IPS |
|---|---|---|
| Letak | di samping jalur, menerima salinan paket (SPAN atau TAP) | di dalam jalur, semua paket melewatinya |
| Memblokir | tidak, hanya memberi tahu | ya, lewat \`drop\` atau \`reject\` |
| Kalau salah menandai | analis terganggu | **pengguna sah ditolak** |
| Kalau mesinnya mati | lalu lintas tetap jalan | bisa ikut terputus |

**Akibatnya dalam praktik:** rule yang baru ditulis dijalankan sebagai \`alert\` dulu selama beberapa pekan. Setelah terbukti tidak menandai lalu lintas sah, barulah diubah menjadi \`drop\`.

Menulis \`drop\` pada mesin yang berjalan sebagai IDS tidak menimbulkan galat, tetapi juga tidak memblokir apa pun.`
    },
    {
      petunjuk: 'Mengenali pola, mengenali penyimpangan, dan memahami jalannya protokol.',
      jawab: `| Metode | Kelebihan | Kelemahan |
|---|---|---|
| **Signature-based** | tepat, mudah dijelaskan, cepat | buta terhadap yang belum punya pola |
| **Anomaly-based** | bisa menangkap yang baru | alert palsu banyak, dan "normal" harus dipelajari dulu |
| **Stateful protocol analysis** | memahami urutan yang sah, misalnya data sebelum login | berat, dan harus mengerti setiap protokolnya |

**Satu jebakan pada nomor dua:** kalau penyerangnya sudah di dalam saat masa belajar, perbuatannya ikut dianggap normal.

Suricata memakai yang pertama dan yang ketiga. Kata kunci seperti \`flow:established\` dan \`http.uri\` hanya mungkin karena ia mengikuti jalannya protokol.`
    },
    {
      petunjuk: 'Kerjakan dari kiri: apa yang dilakukan, untuk lalu lintas mana, mencari apa, di mana.',
      jawab: `| Bagian | Isinya | Artinya |
|---|---|---|
| Aksi | \`alert\` | catat, jangan blokir |
| Header | \`http any any -> $HOME_NET any\` | HTTP dari mana saja menuju jaringan kita |
| Pesan | \`msg:"SQLi UNION SELECT di URI"\` | yang tampil di log |
| Aliran | \`flow:to_server,established\` | hanya arah ke peladen, setelah jabat tangan selesai |
| Sticky buffer | \`http.uri\` | semua \`content\` sesudahnya dicari di URI |
| Content 1 | \`content:"UNION"; nocase\` | huruf besar atau kecil |
| Content 2 | \`content:"SELECT"; nocase; distance:0\` | harus muncul **setelah** UNION |
| Meta | \`classtype\`, \`sid:1000010\`, \`rev:1\` | golongan, nomor, dan versinya |

**Dua hal yang mudah keliru:**

- \`nocase\` hanya berlaku untuk satu \`content\` di depannya, jadi harus ditulis dua kali
- \`sid\` untuk rule buatan sendiri dimulai dari 1.000.000, supaya tidak bertabrakan dengan rule resmi. Naikkan \`rev\` setiap kali isinya diubah`
    },
    {
      petunjuk: 'Cari "union" dan "select" di dalam kalimat itu. Lalu uji usulmu dengan serangan yang memakai komentar.',
      jawab: `Rule A mencari dua potong teks tanpa peduli batas katanya. Di "european **union** **select**ion" keduanya ada, dan urutannya benar.

**Usul:** minta \`select\` sebagai kata utuh, tepat setelah \`union\`.`,
      bahasa: 'python',
      kode: `import re
versi = {"rule A": r"union.*select", "usul 1": r"union\\s+(all\\s+)?select\\b", "usul 2": r"union(\\s|/\\*.*?\\*/)+(all(\\s|/\\*.*?\\*/)+)?select\\b"}
uji = [("european union selection", False), ("1' UNION SELECT 1,2#", True), ("1' union all select 1,2#", True),
       ("1' UNION/**/SELECT 1,2#", True), ("the union select committee", False)]
print(" " * 29 + "".join(f"{v:>8}" for v in versi) + "   seharusnya")
for teks, serang in uji:
    print(f"{teks:<29}" + "".join(f"{'ya' if re.search(p, teks, re.I) else '-':>8}" for p in versi.values()) + f"   {'alert' if serang else 'diam'}")`,
      keluaran: `                               rule A  usul 1  usul 2   seharusnya
european union selection           ya       -       -   diam
1' UNION SELECT 1,2#               ya      ya      ya   alert
1' union all select 1,2#           ya      ya      ya   alert
1' UNION/**/SELECT 1,2#            ya       -      ya   alert
the union select committee         ya      ya      ya   diam`,
      catatan: `**Kelemahan usul 1:** \`UNION/**/SELECT\` lolos. Komentar SQL bisa menggantikan spasi, dan \`\\s\` tidak mengenalnya. Usul 2 menutup itu.

**Yang tetap salah:** "the union select committee". Kalimat biasa itu memang berisi kedua katanya berdampingan. Selama rule hanya melihat teks, ia tidak bisa membedakan bahasa Inggris dari SQL. Karena itu perbaikan sebenarnya ada di aplikasinya, yaitu kueri berparameter.`
    },
    {
      petunjuk: `Ganti 1000 menjadi 450 pada pemanggilan \`jalankan(jenis, n, count)\`.`,
      bahasa: 'python',
      kode: `def jalankan(jenis, n, count):
    hit = alert = 0
    for _ in range(n):
        hit += 1
        if jenis == "threshold" and hit == count: alert, hit = alert + 1, 0
        elif jenis == "limit" and hit <= count: alert += 1
        elif jenis == "both" and hit == count: alert += 1
        elif jenis == "detection_filter" and hit > count: alert += 1
    return alert
for j in ("threshold", "limit", "both", "detection_filter"):
    print(f"{j:<17}{jalankan(j, 450, 200):>4}")`,
      keluaran: `threshold           2
limit             200
both                1
detection_filter  250`,
      catatan: `- **threshold** menyala di kecocokan ke-200 dan ke-400. Sisa 50 belum cukup
- **limit** berhenti memberi tahu setelah 200
- **both** hanya sekali
- **detection_filter** diam selama 200 pertama, lalu menyala di setiap kecocokan sesudahnya: 450 − 200

Untuk banjir SYN, **both** yang paling enak dibaca analis. \`detection_filter\` cocok dipasangkan dengan \`drop\`: biarkan yang wajar, buang kelebihannya.`
    },
    {
      petunjuk: 'P(serangan | alert) = (0,99 × p) ÷ (0,99 × p + salah tanda × (1 − p)).',
      bahasa: 'python',
      kode: `def nilai(p, tangkap, salah):
    return tangkap * p / (tangkap * p + salah * (1 - p))
for ket, p, t, s in (("contoh di materi", 1e-4, .99, .01), ("serangan 10x lebih sering", 1e-3, .99, .01),
                     ("salah tanda 0,1%", 1e-3, .99, .001), ("tangkapan 100%, salah 1%", 1e-3, 1.0, .01), ("salah tanda 0,01%", 1e-3, .99, .0001)):
    print(f"{ket:<28}{nilai(p, t, s):7.1%}")`,
      keluaran: `contoh di materi               1.0%
serangan 10x lebih sering      9.0%
salah tanda 0,1%              49.8%
tangkapan 100%, salah 1%       9.1%
salah tanda 0,01%             90.8%`,
      catatan: `Hasilnya sekitar **50%**. Satu dari dua alert benar, naik dari satu dari seratus.

**Pelajarannya:** bandingkan baris kedua dengan baris keempat. Menaikkan tangkapan dari 99% ke 100% hampir tidak mengubah apa pun. Menurunkan salah tanda dari 1% ke 0,1% mengubah semuanya.

Jadi waktu untuk menyetel rule paling berguna dipakai untuk **mematikan yang berisik**, bukan menambah rule baru.`
    },
    {
      petunjuk: `URI-nya \`/vulnerabilities/csrf/\` dengan parameter \`password_new\`. Lalu tanyakan: apa bedanya permintaan yang sah dan yang dipicu situs lain?`,
      bahasa: 'python',
      kode: `rule = ('alert http any any -> $HOME_NET any (msg:"DVWA ganti sandi lewat GET"; flow:to_server,established; '
        'http.method; content:"GET"; http.uri; content:"/vulnerabilities/csrf/"; content:"password_new="; distance:0; '
        'classtype:policy-violation; sid:1000020; rev:1;)')
for bagian in rule.split("; "):
    print(bagian)

def kena(metode, uri):
    i = uri.find("/vulnerabilities/csrf/")
    return metode == "GET" and i >= 0 and "password_new=" in uri[i:]
isian = "/dvwa/vulnerabilities/csrf/?password_new=x&password_conf=x&Change=Change"
print()
print("korban mengganti sandinya sendiri      :", kena("GET", isian))
print("korban ditipu halaman lain (CSRF)      :", kena("GET", isian))
print("hanya membuka halamannya               :", kena("GET", "/dvwa/vulnerabilities/csrf/"))`,
      keluaran: `alert http any any -> $HOME_NET any (msg:"DVWA ganti sandi lewat GET"
flow:to_server,established
http.method
content:"GET"
http.uri
content:"/vulnerabilities/csrf/"
content:"password_new="
distance:0
classtype:policy-violation
sid:1000020
rev:1;)

korban mengganti sandinya sendiri      : True
korban ditipu halaman lain (CSRF)      : True
hanya membuka halamannya               : False`,
      catatan: `**Kenapa ini bukan pendeteksi CSRF:** dua baris pertama memberi hasil yang sama, karena permintaannya memang sama. Keduanya datang dari peramban korban, dengan kuki korban, menuju alamat yang sama. Yang berbeda hanya **siapa yang berniat**, dan itu tidak ada di dalam paket.

Petunjuk yang tersedia hanya header \`Referer\` atau \`Origin\` yang menunjuk ke situs lain. Itu pun bisa kosong. Pertahanan yang benar ada di aplikasinya: token anti-CSRF dan kuki \`SameSite\`.`
    },
    {
      petunjuk: 'Suricata tidak membaca rule dari atas ke bawah. Urutannya menurut apa?',
      jawab: `Karena rule diproses menurut **aksinya**, bukan menurut letaknya di berkas. Urutan bawaannya: \`pass\`, \`drop\`, \`reject\`, \`alert\`.

Begitu \`pass\` cocok, paket itu dianggap boleh, dan \`alert\` tidak lagi menyala untuknya.

**Gunanya:** pemindai kerentanan milik sendiri bisa dikecualikan dengan satu baris, tanpa menyunting puluhan rule lain.

**Bahayanya sama besar.** Satu \`pass\` yang terlalu luas, misalnya \`pass ip any any -> any any\`, membutakan seluruh sistemnya. Tidak ada galat yang muncul, dan log yang kosong terlihat seperti kabar baik.

Karena itu setiap \`pass\` sebaiknya menyebut alamat asal **dan** port, lalu diberi komentar siapa yang memintanya dan sampai kapan.`
    }
  ]
});

TOPICS.push({
  id: 'kaminfo-blockchain',
  judul: 'Blockchain untuk Integritas Data',
  kategori: 'kaminfo',
  tag: ['blockchain', 'integritas', 'proof of work', 'hash', 'Merkle', 'tamper evident', 'konsensus', 'NISTIR 8202'],
  ringkas: 'Apa yang benar-benar dijamin blockchain, kenapa rantai di satu server bisa dipalsukan dalam hitungan detik, dan kapan basis data biasa sudah cukup.',

  fungsi: `**Membuat perubahan data bisa ketahuan, dan memahami batas jaminan itu.**

Terpakai di:

- **Tugas aplikasi blockchain** — misalnya verifikasi sertifikat: data lengkap di basis data, hash-nya di rantai blok
- **Minggu 13–16 Keamanan Informasi** — integritas data, konsensus, integrasi dengan sistem informasi, dan pengujian integritas
- **Menilai klaim vendor** — banyak produk menyebut "berbasis blockchain" untuk masalah yang cukup diselesaikan dengan log bertanda tangan
- **Log audit dan Certificate Transparency** — struktur Merkle yang sama dipakai untuk log yang tidak bisa diubah diam-diam

Kata yang tepat untuk blockchain adalah **tamper evident**: perubahan bisa ketahuan. Bukan "tidak bisa diubah".`,

  feynman: {
    inti: `Bayangkan **buku kas bersama** yang setiap halamannya diakhiri dengan sidik jari halaman sebelumnya. Kalau seseorang mengubah satu halaman, sidik jari di halaman berikutnya tidak cocok lagi, jadi perubahan itu **ketahuan**.

Tetapi ketahuan berbeda dengan mustahil. Kalau buku itu dipegang **satu orang**, ia bisa menulis ulang halaman yang diubah beserta semua halaman sesudahnya, dan bukunya tampak rapi lagi. Karena itu **proof of work** membuat setiap halaman mahal ditulis, dan blockchain sungguhan disalin ke banyak orang: menulis ulang satu salinan tidak berguna bila salinan lain berbeda.

Satu hal lagi: buku itu hanya menjamin catatannya **tidak berubah sejak ditulis**. Kalau yang ditulis sejak awal sudah bohong, buku itu menjaga kebohongan itu dengan sangat setia.`,
    istilah: [
      { awam: 'halaman buku kas', teknis: 'blok' },
      { awam: 'sidik jari halaman sebelumnya', teknis: 'hash blok sebelumnya' },
      { awam: 'perubahan pasti ketahuan', teknis: 'tamper evident' },
      { awam: 'perubahan mahal dilakukan', teknis: 'tamper resistant' },
      { awam: 'teka-teki sebelum menulis halaman', teknis: 'proof of work: nonce dan difficulty' },
      { awam: 'salinan di tangan banyak orang', teknis: 'jaringan simpul terdesentralisasi' },
      { awam: 'fotokopi halaman terakhir yang dititipkan ke orang lain', teknis: 'jangkar di luar sistem' },
      { awam: 'dokumen di lemari, sidik jarinya di buku', teknis: 'off-chain dan on-chain' }
    ],
    uji: [
      'Kenapa rantai di satu server bisa dipalsukan, padahal setiap blok memuat hash blok sebelumnya?',
      'Apa yang dibuktikan dan tidak dibuktikan oleh status "asli" pada sertifikat yang diverifikasi blockchain?',
      'Kenapa validator harus memeriksa syarat proof of work, bukan hanya kecocokan hash?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membangun rantai blok sederhana, mengujinya dengan serangan pemalsuan, dan menjelaskan dengan jujur apa yang dijamin dan apa yang tidak.',
    alat: ['Python 3', 'hashlib dan json bawaan Python'],
    langkah: [
      { judul: 'Tentukan apa yang masuk ke rantai',
        isi: `Simpan **hash** dokumen di rantai, dan dokumen lengkapnya di basis data atau penyimpanan berkas.

Jangan menaruh data pribadi di rantai, termasuk dalam bentuk hash bila datanya mudah ditebak. Bagian 6 contoh kode memperlihatkan alasannya.` },
      { judul: 'Hash isi blok dengan encoding berstruktur',
        isi: `Gunakan JSON dengan kunci terurut, atau tulis panjang setiap field sebelum isinya.

Menggabungkan string begitu saja membuat dua blok berbeda bisa menghasilkan teks yang sama, misalnya index 1 dengan waktu 12 dan index 11 dengan waktu 2.` },
      { judul: 'Validasi tiga hal untuk setiap blok',
        isi: `Untuk setiap blok, periksa bahwa hash cocok dengan isinya, bahwa hash memenuhi syarat proof of work, dan bahwa \`sebelum\` sama dengan hash blok sebelumnya.

Validator yang melewatkan cek proof of work bisa dikelabui hanya dengan menghitung ulang hash, seperti di contoh kode.` },
      { judul: 'Pasang jangkar di luar sistem',
        isi: `Catat hash ujung rantai di tempat yang tidak dikuasai server yang sama, misalnya diumumkan berkala, dikirim ke pihak lain, atau ditandatangani.

Pada satu server, inilah satu-satunya yang masih bisa menangkap rantai yang ditambang ulang.` },
      { judul: 'Serang rantaimu sendiri',
        isi: `Ubah isi satu blok, lalu hitung ulang hash-nya, lalu hitung ulang semua blok sesudahnya, lalu tambang ulang. Catat validator mana yang menangkap setiap tahap.

Laporan pengujian integritas yang baik memuat tabel seperti bagian 2 contoh kode, bukan hanya satu demo "ubah data, lalu ketahuan".` },
      { judul: 'Tulis batasannya di laporan',
        isi: `Sebutkan bahwa rantai di satu server tidak terdesentralisasi, bahwa difficulty rendah hanya menahan penyunting naif, dan bahwa data palsu yang dicatat sejak awal tetap palsu.` }
    ],
    cek: [
      'Isi blok di-hash dengan encoding berstruktur, bukan gabungan string polos',
      'Validator memeriksa hash, proof of work, dan tautan untuk setiap blok',
      'Hash ujung rantai dicatat di luar server',
      'Tidak ada data pribadi atau hash data pribadi yang mudah ditebak di rantai'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — empat tahap memalsukan blok 5',

  konsep: `
**Apa itu blockchain**

NISTIR 8202 menyebut blockchain sebagai buku besar digital yang **tamper evident** dan **tamper resistant**: perubahan bisa ketahuan, dan mengubahnya mahal. Setiap blok memuat hash blok sebelumnya, sehingga mengubah satu blok merusak tautan ke semua blok sesudahnya.

**Isi sebuah blok**

| Field | Gunanya |
|---|---|
| index | nomor urut blok |
| waktu | cap waktu pembuatan |
| data | isi, atau hash isi, atau akar Merkle |
| sebelum | hash blok sebelumnya |
| nonce | angka yang diubah-ubah saat menambang |
| hash | hash dari semua field di atas |

**Proof of work**

Penambang menaikkan \`nonce\` sampai hash blok berawalan sejumlah nol. Satu nol heksa berarti peluang 1/16, jadi **setiap nol tambahan melipatkan kerja 16 kali**. Difficulty 3 berarti rata-rata 4.096 percobaan, bukan "tiga kali lebih sulit".

**Konsensus**

Proof of work hanya salah satu cara menyepakati blok mana yang sah. Ada juga **Proof of Stake** (hak menulis sebanding dengan taruhan), **round robin**, dan **proof of authority** (hanya pihak berizin). Semuanya menukar keamanan, energi, dan tingkat kepercayaan.

**Permissionless dan permissioned**

- **Permissionless** — siapa pun boleh ikut menulis blok, seperti Bitcoin.
- **Permissioned** — hanya pihak berizin. Pemilik atau konsorsiumnya **bisa menulis ulang riwayat**, sehingga jaminannya bergantung pada kepercayaan kepada mereka.

**Apa yang TIDAK dijamin**

- **Kebenaran data.** Sertifikat palsu yang dicatat sejak awal tetap palsu, hanya saja tercatat rapi.
- **Ketidakberubahan mutlak.** Blok di ujung rantai masih bisa diganti, dan pada satu server pemiliknya bisa menambang ulang semuanya.
- **Kerahasiaan.** Isi rantai biasanya terbaca oleh semua peserta.

**Pohon Merkle**

Daun berisi hash tiap transaksi, simpul berisi hash dua anaknya, dan akar mewakili semuanya. Untuk membuktikan satu transaksi ada di dalam pohon, cukup kirim hash pasangan di setiap tingkat: **20 hash untuk sejuta transaksi**. RFC 9162 meminta **pemisahan domain**: daun diawali byte 0x00 dan simpul 0x01, supaya daun tidak bisa menyamar sebagai simpul.

**Kapan tidak perlu blockchain**

Wüst dan Gervais (2017) mengajukan pertanyaan sederhana: apakah ada **banyak pihak yang tidak saling percaya** dan sama-sama perlu menulis? Kalau hanya ada **satu penerbit tepercaya**, seperti kampus yang menerbitkan sertifikat, basis data biasa ditambah log yang ditandatangani dan hash yang diumumkan berkala biasanya sudah cukup, dan jauh lebih sederhana.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# EMPAT TAHAP MEMALSUKAN BLOK 5 (lihat bagian 2 keluaran)
#
# tahap                       tanpa cek PoW   dengan cek PoW
# 1 ubah isi saja             ketahuan        ketahuan
# 2 + hitung ulang hash 5     ketahuan        ketahuan
# 3 + hitung ulang hash 5-20  LOLOS           ketahuan
# 4 + tambang ulang 5-20      LOLOS           LOLOS
#
# Yang masih menangkap tahap 3 dan 4:
#   hash ujung yang dicatat DI LUAR sistem
`,
      penjelasan: `
**Tahap 1.** Isi blok 5 berubah, tetapi hash yang tersimpan masih hash lama. Kedua validator langsung melihat bahwa hash tidak cocok dengan isinya.

**Tahap 2.** Pemalsu menghitung ulang hash blok 5. Validator tanpa cek proof of work melihat **tautan putus di blok 6**, karena blok 6 masih menyimpan hash lama. Validator dengan cek proof of work sudah berhenti di blok 5, karena hash barunya tidak berawalan nol.

**Tahap 3** adalah pelajaran utamanya. Pemalsu menghitung ulang hash blok 5 sampai 20 **tanpa menambang**, hanya beberapa milidetik. Validator yang hanya memeriksa hash dan tautan menyatakan rantai **UTUH**. Banyak aplikasi tugas punya fungsi validasi seperti ini.

**Tahap 4.** Pemalsu menambang ulang 16 blok. Di contoh kode biayanya 51.964 percobaan hash, kurang dari satu detik di laptop biasa. Sekarang kedua validator menyatakan rantai **UTUH**.

Satu-satunya yang masih menangkap tahap 3 dan 4 adalah **hash ujung rantai yang dicatat di luar sistem**. Tetapi perhatikan tahap 1 dan 2: jangkar luar justru menyatakan "cocok", karena hash ujungnya belum berubah. Jadi jangkar luar **melengkapi** validasi, bukan menggantikannya.

Inilah sebabnya blockchain sungguhan bergantung pada **banyak salinan di pihak yang berbeda**. Pada satu server dengan difficulty rendah, proof of work hanya menahan penyunting yang naif.
`
    }
  ],

  kode: {
    python: String.raw`# Rantai blok mini untuk verifikasi sertifikat -- Python murni.
# Tujuannya membuktikan APA yang dijamin blockchain, dan apa
# yang TIDAK, dengan menyerang rantai buatan sendiri.
import copy
import hashlib
import json
import math


def h(teks):
    return hashlib.sha256(teks.encode()).hexdigest()


SULIT = 3                      # jumlah nol heksa di awal hash
AWALAN = "0" * SULIT


def isi_blok(b):
    # Encoding BERSTRUKTUR (JSON, kunci terurut), bukan gabungan
    # string polos. Alasannya ada di bagian 3.
    return json.dumps({k: b[k] for k in
                       ("index", "waktu", "data", "sebelum", "nonce")},
                      sort_keys=True)


def tambang(b):
    """Naikkan nonce sampai hash berawalan AWALAN.
    Mengembalikan jumlah percobaan."""
    b["nonce"], coba = 0, 0
    while True:
        coba += 1
        b["hash"] = h(isi_blok(b))
        if b["hash"].startswith(AWALAN):
            return coba
        b["nonce"] += 1


def buat_rantai(n):
    rantai, total = [], 0
    for i in range(n):
        b = {"index": i, "waktu": 1765000000 + 60 * i,
             "data": "SERT-%03d " % i + h("isi sertifikat %d" % i)[:16],
             "sebelum": rantai[-1]["hash"] if rantai else "0" * 64}
        total += tambang(b)
        rantai.append(b)
    return rantai, total


def validasi(rantai, cek_pow):
    for i, b in enumerate(rantai):
        if b["hash"] != h(isi_blok(b)):
            return "RUSAK di blok %d: hash isi tidak cocok" % i
        if cek_pow and not b["hash"].startswith(AWALAN):
            return "RUSAK di blok %d: PoW tidak terpenuhi" % i
        if i and b["sebelum"] != rantai[i - 1]["hash"]:
            return "RUSAK di blok %d: tautan putus" % i
    return "UTUH"


# ---------- 1. Bangun rantai, catat ujungnya di luar sistem ----------
rantai, total = buat_rantai(21)
jangkar = rantai[-1]["hash"]          # mis. diumumkan / ditandatangani
print("--- 1. rantai 21 blok, difficulty " + str(SULIT) + " ---")
print("  total percobaan hash : " + format(total, ","))
print("  rata-rata per blok   : " + format(round(total / 21), ","))
print("  harapan teori 16^" + str(SULIT) + "   : " + format(16 ** SULIT, ","))
print("  hash ujung (jangkar) : " + jangkar[:20] + "...")


# ---------- 2. Empat cara memalsukan blok 5 ----------
def palsukan(r):
    r[5]["data"] = "SERT-005 " + h("sertifikat PALSU")[:16]


def hitung_ulang(r, dari, sampai, dengan_tambang):
    coba = 0
    for i in range(dari, sampai + 1):
        if i:
            r[i]["sebelum"] = r[i - 1]["hash"]
        if dengan_tambang:
            coba += tambang(r[i])
        else:
            r[i]["hash"] = h(isi_blok(r[i]))
    return coba


skenario = []
r1 = copy.deepcopy(rantai)
palsukan(r1)
skenario.append(("ubah isi saja", r1, 0))
r2 = copy.deepcopy(rantai)
palsukan(r2)
hitung_ulang(r2, 5, 5, False)
skenario.append(("+ hash blok 5 dihitung ulang", r2, 0))
r3 = copy.deepcopy(rantai)
palsukan(r3)
hitung_ulang(r3, 5, 20, False)
skenario.append(("+ hash blok 5-20 dihitung ulang", r3, 0))
r4 = copy.deepcopy(rantai)
palsukan(r4)
coba4 = hitung_ulang(r4, 5, 20, True)
skenario.append(("+ blok 5-20 DITAMBANG ulang", r4, coba4))

print("")
print("--- 2. memalsukan sertifikat di blok 5 ---")
for nama, r, coba in skenario:
    print("  " + nama)
    print("    tanpa cek PoW : " + validasi(r, False))
    print("    dengan cek PoW: " + validasi(r, True))
    print("    jangkar luar  : "
          + ("cocok" if r[-1]["hash"] == jangkar else "BEDA -> ketahuan"))
    if coba:
        print("    biaya tambang : " + format(coba, ",") + " percobaan")

# ---------- 3. Gabungan string tanpa pemisah itu ambigu ----------
print("")
print("--- 3. kenapa isi blok harus berstruktur ---")
print('  h("1"+"12") == h("11"+"2")              :',
      h("1" + "12") == h("11" + "2"))
print('  h(json ["1","12"]) == h(json ["11","2"]) :',
      h(json.dumps(["1", "12"])) == h(json.dumps(["11", "2"])))


# ---------- 4. Bukti inklusi Merkle ----------
def daun(x):
    return hashlib.sha256(b"\x00" + x.encode()).digest()   # 0x00


def simpul(a, b):
    return hashlib.sha256(b"\x01" + a + b).digest()        # 0x01


def bangun(lapis):
    tingkat = [lapis]
    while len(lapis) > 1:
        lapis = [simpul(lapis[i], lapis[i + 1])
                 for i in range(0, len(lapis), 2)]
        tingkat.append(lapis)
    return tingkat


def bukti(tingkat, idx):
    jalur = []
    for lapis in tingkat[:-1]:
        kawan = idx ^ 1
        jalur.append(("kiri" if kawan < idx else "kanan", lapis[kawan]))
        idx //= 2
    return jalur


def periksa(data, jalur, akar):
    x = daun(data)
    for sisi, kawan in jalur:
        x = simpul(kawan, x) if sisi == "kiri" else simpul(x, kawan)
    return x == akar


tx = ["T%d" % i for i in range(8)]
tingkat = bangun([daun(t) for t in tx])
akar = tingkat[-1][0]
jalur = bukti(tingkat, 5)
print("")
print("--- 4. bukti Merkle untuk T5 dari 8 transaksi ---")
print("  isi bukti : " + ", ".join(s for s, _ in jalur)
      + " (" + str(len(jalur)) + " hash)")
print("  periksa T5  :", periksa("T5", jalur, akar))
print("  periksa T5x :", periksa("T5x", jalur, akar))
n = 1_000_000
print("  untuk " + format(n, ",") + " daun: "
      + str(math.ceil(math.log2(n))) + " hash = "
      + str(math.ceil(math.log2(n)) * 32) + " byte")

# ---------- 5. Tiap nol tambahan = kerja x16 ----------
print("")
print("--- 5. tingkat kesulitan ---")
for d in range(1, 7):
    print("  " + str(d) + " nol heksa : harapan "
          + format(16 ** d, ",").rjust(10) + " percobaan")
print("  cek angka NISTIR 8202:")
print('    sha256("blockchain10730895")  = '
      + h("blockchain10730895")[:12] + "...")
print('    sha256("blockchain934224174") = '
      + h("blockchain934224174")[:12] + "...")

# ---------- 6. Hash data pribadi bisa ditebak ----------
# Nomor peserta rekaan berpola P + 5 angka -> cuma 100.000 calon.
tersimpan = h("P04217")               # yang tercatat on-chain
for coba in range(100_000):
    calon = "P%05d" % coba
    if h(calon) == tersimpan:
        break
print("")
print("--- 6. hash bukan penyamaran ---")
print("  hash on-chain ditebak balik: " + calon
      + " (" + format(coba + 1, ",") + " percobaan)")`
  },

  output: `--- 1. rantai 21 blok, difficulty 3 ---
  total percobaan hash : 121,538
  rata-rata per blok   : 5,788
  harapan teori 16^3   : 4,096
  hash ujung (jangkar) : 000029288dfa03d4b24e...

--- 2. memalsukan sertifikat di blok 5 ---
  ubah isi saja
    tanpa cek PoW : RUSAK di blok 5: hash isi tidak cocok
    dengan cek PoW: RUSAK di blok 5: hash isi tidak cocok
    jangkar luar  : cocok
  + hash blok 5 dihitung ulang
    tanpa cek PoW : RUSAK di blok 6: tautan putus
    dengan cek PoW: RUSAK di blok 5: PoW tidak terpenuhi
    jangkar luar  : cocok
  + hash blok 5-20 dihitung ulang
    tanpa cek PoW : UTUH
    dengan cek PoW: RUSAK di blok 5: PoW tidak terpenuhi
    jangkar luar  : BEDA -> ketahuan
  + blok 5-20 DITAMBANG ulang
    tanpa cek PoW : UTUH
    dengan cek PoW: UTUH
    jangkar luar  : BEDA -> ketahuan
    biaya tambang : 51,964 percobaan

--- 3. kenapa isi blok harus berstruktur ---
  h("1"+"12") == h("11"+"2")              : True
  h(json ["1","12"]) == h(json ["11","2"]) : False

--- 4. bukti Merkle untuk T5 dari 8 transaksi ---
  isi bukti : kiri, kanan, kiri (3 hash)
  periksa T5  : True
  periksa T5x : False
  untuk 1,000,000 daun: 20 hash = 640 byte

--- 5. tingkat kesulitan ---
  1 nol heksa : harapan         16 percobaan
  2 nol heksa : harapan        256 percobaan
  3 nol heksa : harapan      4,096 percobaan
  4 nol heksa : harapan     65,536 percobaan
  5 nol heksa : harapan  1,048,576 percobaan
  6 nol heksa : harapan 16,777,216 percobaan
  cek angka NISTIR 8202:
    sha256("blockchain10730895")  = 000000ca1415...
    sha256("blockchain934224174") = 0000000e2ae7...

--- 6. hash bukan penyamaran ---
  hash on-chain ditebak balik: P04217 (4,218 percobaan)`,

  proyek: [
    {
      nama: 'SertiChain: verifikasi sertifikat (Flask, SQLite, rantai sendiri)',
      isi: `Data lengkap sertifikat disimpan off-chain di SQLite, sedangkan rantai di \`chain.json\` hanya menyimpan hash-nya, dengan proof of work difficulty 3. Verifikasi menghasilkan lima status: \`ASLI\`, \`DIMANIPULASI\` bila data di basis data tidak lagi cocok dengan hash di rantai, \`RANTAI_RUSAK\` bila rantainya sendiri gagal validasi, serta \`TIDAK_ADA\` dan \`TIDAK_ADA_DI_LEDGER\`. Mode demonya bisa mengubah data off-chain atau merusak isi satu blok tanpa menambang ulang, lalu memperlihatkan keduanya tertangkap.`
    },
    {
      nama: 'SertiChain: langkah lanjutan',
      isi: `1. **Validasi tiga hal.** \`validasi()\` memeriksa bahwa hash cocok dengan isi blok dan bahwa tautannya benar, tetapi belum memeriksa awalan tiga nol dari proof of work. Orang yang menyunting \`chain.json\` lalu menghitung ulang semua hash, tanpa menambang, akan lolos. Mode demo tidak memperlihatkan ini karena ia sengaja tidak menghitung ulang hash.
2. **Encoding berstruktur.** Isi blok digabung tanpa pemisah, mulai dari \`index\`, \`timestamp\`, \`cert_id\`, dan seterusnya, jadi dua isi yang berbeda bisa menghasilkan teks yang sama.
3. **Jangkar dan simpul.** Saran di laporannya sendiri, yaitu jaringan beberapa simpul, adalah jawaban untuk serangan tulis ulang. Versi yang lebih ringan: mengumumkan hash ujung rantai secara berkala ke tempat di luar server.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyebut rantai di satu berkas JSON pada satu server sebagai "terdesentralisasi" dan "tidak bisa diubah".',
      kenapa: 'Pemilik server bisa menambang ulang seluruh rantai. Di contoh kode, menambang ulang 16 blok dengan difficulty 3 hanya butuh sekitar 52 ribu percobaan, kurang dari satu detik.',
      benar: 'Sebut "tamper evident terhadap penyunting naif", lalu tambahkan jangkar luar, replikasi ke pihak lain, atau tanda tangan digital bila butuh jaminan lebih.'
    },
    {
      salah: 'Membuat validator yang hanya memeriksa hash dan tautan antarblok.',
      kenapa: 'Pemalsu cukup menghitung ulang hash semua blok sesudah blok yang diubah, tanpa menambang. Di contoh kode, validator seperti ini menyatakan rantai palsu UTUH.',
      benar: 'Periksa juga bahwa setiap hash memenuhi syarat proof of work, dan cocokkan hash ujung dengan jangkar yang dicatat di luar sistem.'
    },
    {
      salah: 'Mengira difficulty 3 berarti tiga kali lebih sulit dari difficulty 1.',
      kenapa: 'Setiap nol heksa tambahan memperkecil peluang 16 kali. Difficulty 3 berarti rata-rata 4.096 percobaan, sedangkan difficulty 1 hanya 16.',
      benar: 'Hitung harapan percobaan sebagai 16 pangkat jumlah nol, seperti tabel bagian 5 contoh kode.'
    },
    {
      salah: 'Meng-hash gabungan field tanpa pemisah, misalnya str(index) + str(waktu) + data.',
      kenapa: 'Dua blok berbeda bisa menghasilkan string yang sama. Di contoh kode, gabungan "1" dan "12" sama dengan gabungan "11" dan "2", sehingga hash-nya juga sama.',
      benar: 'Pakai encoding berstruktur seperti JSON dengan kunci terurut, atau tulis panjang setiap field sebelum isinya.'
    },
    {
      salah: 'Menyimpan hash data pribadi di rantai dan menganggapnya sudah tersamar.',
      kenapa: 'Bila datanya punya sedikit kemungkinan, seperti nomor peserta atau tanggal lahir, hash bisa ditebak balik dengan mencoba semua calon. Di contoh kode butuh 4.218 percobaan. Nama lengkap tergolong data pribadi menurut UU PDP.',
      benar: 'Simpan data pribadi di luar rantai, dan bila perlu hash, pakai HMAC dengan kunci rahasia atau garam acak per data.'
    },
    {
      salah: 'Menganggap blockchain menjamin data yang dicatat itu benar.',
      kenapa: 'Blockchain hanya menjamin data tidak berubah sejak dicatat. Sertifikat palsu yang dimasukkan sejak awal akan tercatat sama rapinya dengan yang asli.',
      benar: 'Jaga proses penerbitan: siapa yang berhak mencatat, bagaimana identitasnya diperiksa, dan tanda tangan digital penerbit.'
    },
    {
      salah: 'Membangun pohon Merkle tanpa membedakan hash daun dan hash simpul.',
      kenapa: 'Tanpa pemisahan, sebuah simpul dalam bisa disajikan seolah-olah daun, sehingga bukti inklusi bisa dipalsukan.',
      benar: 'Ikuti RFC 9162: daun di-hash dengan awalan byte 0x00 dan simpul dengan awalan 0x01, seperti fungsi daun dan simpul di contoh kode.'
    }
  ],

  analogi: `Bayangkan **buku tamu bernomor halaman** di pos satpam, dan di setiap halaman satpam menulis ringkasan halaman sebelumnya.

Kalau seseorang merobek dan menulis ulang halaman 5, ringkasan di halaman 6 tidak lagi cocok. **Perubahan ketahuan.** Itulah tamper evident.

Tetapi kalau pemalsunya rajin, ia menulis ulang halaman 5 sampai halaman terakhir, lengkap dengan ringkasan baru. Bukunya kembali terlihat rapi. **Proof of work** membuat setiap halaman butuh waktu lama ditulis, tetapi kalau bukunya tipis dan pemalsunya punya waktu semalam, itu tetap terjadi.

Yang benar-benar menyelamatkan adalah **fotokopi halaman terakhir yang disimpan kepala keamanan di kantor lain**. Pemalsu bisa menulis ulang buku di pos satpam, tetapi tidak bisa menulis ulang fotokopi itu.

Blockchain publik adalah buku tamu yang **difotokopi ribuan orang sekaligus**. Rantai di satu server adalah buku tamu yang hanya ada satu, dan dipegang orang yang sama yang mungkin ingin memalsukannya.`,

  latihan: [
    'Jelaskan arti tamper evident dan tamper resistant, dan kenapa NISTIR 8202 tidak memakai kata "tidak bisa diubah".',
    'Dari tabel empat tahap pemalsuan, jelaskan kenapa tahap 3 lolos dari validator tanpa cek proof of work.',
    'Ubah SULIT menjadi 4 di contoh kode. Berapa kira-kira kenaikan biaya menambang ulang 16 blok? Bandingkan dengan teori.',
    'Kenapa jangkar luar menyatakan "cocok" pada tahap 1 dan 2? Apa artinya bagi rancangan sistem verifikasi?',
    'Tunjukkan dua blok berbeda yang menghasilkan string gabungan yang sama, lalu jelaskan cara mencegahnya.',
    'Berapa hash yang dibutuhkan bukti Merkle untuk 1.000 transaksi dan untuk 1 miliar transaksi?',
    'Untuk sistem verifikasi ijazah satu kampus, apakah blockchain diperlukan? Jawab dengan pertanyaan Wüst dan Gervais, lalu usulkan alternatifnya.',
    'Kenapa hash nomor peserta di contoh kode bisa ditebak balik, dan bagaimana HMAC dengan kunci rahasia mencegahnya?'
  ],
  kunci: [
    {
      petunjuk: 'Yang satu tentang ketahuan, yang lain tentang mahal. Tidak ada yang berkata mustahil.',
      jawab: `- **Tamper evident**: perubahan bisa **ketahuan**, karena hash-nya tidak lagi cocok.
- **Tamper resistant**: perubahan **sulit** dilakukan, karena seluruh blok sesudahnya harus dikerjakan ulang.

**Kenapa bukan "tidak bisa diubah":** keduanya ada batasnya. Blok di ujung rantai masih bisa tergantikan. Pihak yang menguasai sebagian besar daya tambang bisa menulis ulang riwayat. Pada jaringan berizin, pemiliknya bisa sepakat mengubahnya.

"Tidak bisa diubah" adalah janji. "Ketahuan dan mahal" adalah sifat yang bisa diperiksa, termasuk berapa mahalnya.`
    },
    {
      petunjuk: 'Setelah hash blok 5 sampai 20 dihitung ulang, apa yang masih diperiksa validator tanpa PoW?',
      jawab: `Validator tanpa cek proof of work hanya memeriksa dua hal:

1. Apakah hash tersimpan sama dengan hash isinya?
2. Apakah \`sebelum\` sama dengan hash blok sebelumnya?

Di tahap 3, pemalsunya sudah menghitung ulang **semua** hash dari blok 5 sampai 20. Kedua syarat itu terpenuhi. Menghitung 16 hash hanya butuh sekejap.

**Yang tidak ia miliki:** hash yang berawalan tiga nol. Untuk itu setiap blok harus ditambang, dan itulah yang diperiksa cek PoW.

Jadi rantai hash saja **tidak** melindungi dari orang yang memegang seluruh rantainya. Rantai hash baru berarti kalau menghitung ulangnya mahal, atau kalau ujungnya dicatat di tempat lain.`
    },
    {
      petunjuk: `Setiap nol heksa tambahan melipatkan kerjanya 16 kali. Bandingkan dengan 51.964 percobaan pada \`SULIT = 3\`.`,
      jawab: `Menjalankan contoh kode dengan \`SULIT = 4\` memberi **1.075.947** percobaan, dibandingkan 51.964 sebelumnya. Kenaikannya **20,7 kali**.

**Teorinya 16 kali:** 16 blok × 65.536 = 1.048.576, dibandingkan 16 × 4.096 = 65.536.`,
      bahasa: 'python',
      kode: `kerja = {3: 51_964, 4: 1_075_947}
for s, nyata in kerja.items():
    teori = 16 * 16 ** s
    print(f"SULIT {s}: teori {teori:>9,}  nyata {nyata:>9,}  = {nyata / teori:.2f} x teori")
# banyak percobaan per blok tersebar geometris: simpangannya sebesar rata-ratanya
print(f"simpangan wajar untuk 16 blok: +/- {1 / 16 ** 0.5:.0%}")`,
      keluaran: `SULIT 3: teori    65,536  nyata    51,964  = 0.79 x teori
SULIT 4: teori 1,048,576  nyata 1,075,947  = 1.03 x teori
simpangan wajar untuk 16 blok: +/- 25%`,
      catatan: `**Kenapa tidak persis 16:** menambang itu seperti melempar dadu. Pada \`SULIT = 3\` kebetulan beruntung (21% di bawah harapan), dan pada \`SULIT = 4\` hampir pas. Untuk 16 blok, meleset 25% masih wajar.

Dengan 2.000 blok, perbandingannya akan sangat dekat dengan 16.`
    },
    {
      petunjuk: 'Jangkar hanya mencatat hash blok **terakhir**. Apakah blok terakhir berubah di tahap 1 dan 2?',
      jawab: `Jangkarnya hanya membandingkan **hash blok terakhir**. Di tahap 1 dan 2, pemalsunya baru menyentuh blok 5. Blok 20 belum berubah, jadi jangkarnya berkata "cocok".

Itu bukan jaminan bahwa rantainya utuh. Tahap 1 dan 2 tertangkap oleh pemeriksaan yang **lain**, yaitu menelusuri rantainya dari awal.

**Bagi rancangan sistem verifikasi, keduanya wajib:**

| Pemeriksaan | Menangkap |
|---|---|
| Telusuri seluruh rantai | perubahan yang tidak dirapikan (tahap 1 dan 2) |
| Bandingkan ujungnya dengan jangkar luar | perubahan yang dirapikan sampai ujung (tahap 3 dan 4) |

Halaman verifikasi yang hanya memeriksa satu blok yang diminta melewatkan keduanya.`
    },
    {
      petunjuk: 'Cari dua pasang nilai yang kalau ditempel tanpa pemisah menghasilkan tulisan yang sama.',
      bahasa: 'python',
      kode: `import hashlib, json
h = lambda t: hashlib.sha256(t.encode()).hexdigest()[:16]
a = {"index": 1, "nominal": 15000, "ke": "Budi"}
b = {"index": 11, "nominal": 5000, "ke": "Budi"}
tempel = lambda x: "".join(str(v) for v in x.values())
print("gabungan a:", tempel(a), "  b:", tempel(b), "  hash sama:", h(tempel(a)) == h(tempel(b)))
rapi = lambda x: json.dumps(x, sort_keys=True, separators=(",", ":"))
print("JSON a    :", rapi(a))
print("JSON b    :", rapi(b), "  hash sama:", h(rapi(a)) == h(rapi(b)))`,
      keluaran: `gabungan a: 115000Budi   b: 115000Budi   hash sama: True
JSON a    : {"index":1,"ke":"Budi","nominal":15000}
JSON b    : {"index":11,"ke":"Budi","nominal":5000}   hash sama: False`,
      catatan: `Blok 1 berisi Rp15.000 dan blok 11 berisi Rp5.000 punya hash yang sama. Hash-nya tidak rusak. Yang diberikan kepadanya memang teks yang sama.

**Pencegahannya:** pakai bentuk yang punya batas jelas untuk setiap nilai, misalnya JSON dengan kunci terurut. Menambahkan pemisah seperti \`:\` hanya menolong kalau pemisah itu tidak mungkin muncul di dalam isinya.`
    },
    {
      petunjuk: 'Satu hash untuk setiap tingkat pohon: log2(n), dibulatkan ke atas.',
      bahasa: 'python',
      kode: `from math import ceil, log2
for n in (8, 1_000, 1_000_000, 1_000_000_000):
    k = ceil(log2(n))
    print(f"{n:>13,} transaksi: {k:>2} hash = {k * 32:>4} byte")`,
      keluaran: `            8 transaksi:  3 hash =   96 byte
        1,000 transaksi: 10 hash =  320 byte
    1,000,000 transaksi: 20 hash =  640 byte
1,000,000,000 transaksi: 30 hash =  960 byte`,
      catatan: `Untuk 1.000 transaksi **10 hash**, dan untuk 1 miliar **30 hash**.

Transaksinya sejuta kali lebih banyak, dan buktinya hanya tiga kali lebih panjang. Karena itu ponsel bisa memeriksa satu transaksi tanpa mengunduh semuanya: 960 byte, ditambah satu akar yang dipercaya.`
    },
    {
      petunjuk: 'Berapa pihak yang menulis? Apakah ada satu pihak yang memang dipercaya semua orang untuk itu?',
      jawab: `| Pertanyaan Wüst dan Gervais | Jawaban untuk ijazah satu kampus |
|---|---|
| Perlu menyimpan catatan bersama? | ya |
| Penulisnya lebih dari satu? | **tidak**, hanya kampusnya |
| Ada pihak tepercaya yang selalu tersedia? | ya, kampusnya sendiri |

**Jawabannya: tidak perlu.** Di pertanyaan kedua saja sudah berhenti. Yang memeriksa ijazah bagaimanapun harus percaya bahwa kampus itu yang menerbitkannya.

**Alternatif yang lebih sederhana dan lebih kuat:**

1. Setiap ijazah **ditandatangani secara digital** oleh kampus. Siapa pun bisa memeriksanya, bahkan tanpa internet
2. Halaman verifikasi dengan nomor ijazah dan kode QR
3. Log yang hanya bisa ditambah, dengan hash ujungnya diumumkan setiap pekan, supaya kampusnya sendiri tidak bisa diam-diam mengubah yang lama

**Kapan jawabannya berubah:** kalau ratusan kampus dari beberapa negara perlu menulis ke satu catatan, dan tidak ada yang mau salah satunya menjadi pemegangnya.`
    },
    {
      petunjuk: 'Pola P + 5 angka: berapa banyak calonnya? Apa yang dibutuhkan penyerang untuk menghitung HMAC setiap calon?',
      bahasa: 'python',
      kode: `import hashlib, hmac
sha = lambda t: hashlib.sha256(t.encode()).hexdigest()
def tebak(sasaran, fungsi):
    return next((c for c in (f"P{i:05d}" for i in range(100_000)) if fungsi(c) == sasaran), "tidak ketemu")

nomor = "P04217"
print("hash biasa            :", tebak(sha(nomor), sha))
mac = lambda t, k: hmac.new(k, t.encode(), hashlib.sha256).hexdigest()
print("HMAC, kunci tidak tahu:", tebak(mac(nomor, b"kunci rahasia penerbit"), lambda t: mac(t, b"tebakan penyerang")))
print("HMAC, kunci bocor     :", tebak(mac(nomor, b"kunci rahasia penerbit"), lambda t: mac(t, b"kunci rahasia penerbit")))`,
      keluaran: `hash biasa            : P04217
HMAC, kunci tidak tahu: tidak ketemu
HMAC, kunci bocor     : P04217`,
      catatan: `**Kenapa bisa ditebak:** calonnya hanya 100.000, dan semua orang bisa menghitung SHA-256. Laptop menghabiskannya dalam waktu kurang dari sedetik. Garam yang ikut disimpan di rantai juga tidak menolong, karena penyerang tinggal memakainya.

**Kenapa HMAC menahannya:** tanpa kunci, penyerang tidak bisa menghitung nilai untuk satu calon pun, jadi tidak ada yang bisa dibandingkan.

**Harganya terlihat di baris ketiga.** Kalau kuncinya bocor, semua nomor terbuka sekaligus, termasuk yang sudah tercatat di rantai dan **tidak bisa dihapus**. Karena itu data pribadi sebaiknya tidak ditaruh di rantai sama sekali, walaupun dalam bentuk hash.`
    }
  ]
});

TOPICS.push({
  id: 'kaminfo-stride',
  judul: 'Threat Modeling: STRIDE & Data Flow Diagram',
  kategori: 'kaminfo',
  tag: ['threat modeling', 'STRIDE', 'DFD', 'trust boundary', 'STRIDE-per-element', 'Shostack', 'DREAD', 'secure design'],
  ringkas: 'Mencari apa yang bisa salah sebelum sistem dibangun: gambar DFD, tandai batas kepercayaan, lalu telusuri setiap elemen dengan kategori STRIDE yang berlaku untuknya.',

  fungsi: `**Menemukan ancaman keamanan pada tahap desain, saat memperbaikinya masih murah.**

Terpakai di:

- **Modul threat modeling Keamanan Informasi** — empat pertanyaan, STRIDE, DFD, dan alat pemodelan
- **Laporan keamanan sistem** — temuan dipetakan ke kategori STRIDE supaya jelas properti apa yang dilanggar
- **Rekayasa perangkat lunak** — threat modeling adalah bagian dari praktik pengembangan yang aman
- **Penilaian risiko** — daftar ancaman menjadi bahan identifikasi risiko di SMKI

Pemindai kerentanan hanya menemukan kesalahan pada sistem yang **sudah jadi**. Kesalahan desain, misalnya tidak ada pengecekan kepemilikan data sama sekali, lebih mudah ditemukan dengan threat modeling.`,

  feynman: {
    inti: `Threat modeling itu seperti **memeriksa rumah sebelum dibangun**, saat memindah pintu masih semurah menghapus garis di denah.

Pertama, gambar **denahnya**: siapa yang datang dari luar, ruangan mana yang mengolah sesuatu, lemari mana yang menyimpan barang, dan jalur barang berpindah. Tandai **pintu batas**, tempat barang dari luar masuk ke dalam rumah, karena di situlah kebanyakan masalah terjadi.

Lalu, untuk setiap ruangan dan jalur, ajukan enam pertanyaan "bagaimana kalau ada yang...": **menyamar**, **mengubah** barang, **menyangkal** pernah melakukan sesuatu, **mengintip**, **melumpuhkan**, atau **naik pangkat** diam-diam. Enam pertanyaan itu adalah STRIDE.`,
    istilah: [
      { awam: 'denah rumah dan jalur barang', teknis: 'Data Flow Diagram (DFD)' },
      { awam: 'tamu, ruangan, lemari, jalur', teknis: 'external entity, process, data store, data flow' },
      { awam: 'pintu batas', teknis: 'trust boundary' },
      { awam: 'menyamar', teknis: 'Spoofing (autentikasi)' },
      { awam: 'mengubah barang', teknis: 'Tampering (integritas)' },
      { awam: 'menyangkal', teknis: 'Repudiation (nirsangkal)' },
      { awam: 'mengintip', teknis: 'Information disclosure (kerahasiaan)' },
      { awam: 'melumpuhkan', teknis: 'Denial of service (ketersediaan)' },
      { awam: 'naik pangkat diam-diam', teknis: 'Elevation of privilege (otorisasi)' }
    ],
    uji: [
      'Kenapa threat modeling paling murah dilakukan sebelum kode ditulis?',
      'Kenapa kebanyakan ancaman muncul di batas kepercayaan?',
      'Kategori STRIDE mana yang dijawab oleh log audit, dan kenapa log itu harus disimpan di luar jangkauan admin?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menggambar DFD dengan batas kepercayaan, menurunkan kandidat ancaman dengan STRIDE-per-element, dan menyusun register ancaman yang diprioritaskan.',
    alat: ['Kertas atau alat diagram', 'OWASP Threat Dragon atau Microsoft Threat Modeling Tool (opsional)', 'Templat register ancaman', 'Python 3'],
    langkah: [
      { judul: 'Jawab pertanyaan pertama: apa yang sedang dikerjakan?',
        isi: `Threat modeling mengikuti empat pertanyaan yang dirumuskan Adam Shostack:

1. Apa yang sedang kita kerjakan?
2. Apa yang bisa salah?
3. Apa yang akan kita lakukan terhadapnya?
4. Apakah kita sudah mengerjakannya dengan baik?

Pertanyaan pertama dijawab dengan **DFD**.` },
      { judul: 'Gambar DFD dengan empat elemen',
        isi: `**Entitas luar** (pengguna, sistem lain) digambar kotak, **proses** digambar lingkaran, **penyimpanan data** digambar dua garis sejajar, dan **aliran data** digambar panah.

Cukup satu tingkat dulu. DFD yang terlalu rinci jarang selesai dianalisis.` },
      { judul: 'Tandai batas kepercayaan',
        isi: `**Trust boundary** adalah garis tempat tingkat kepercayaan berubah, misalnya antara peramban pengguna dan server, atau antara aplikasi dan layanan pihak ketiga.

Aliran data yang melintasi batas ini mendapat perhatian pertama.` },
      { judul: 'Turunkan kandidat ancaman per elemen',
        isi: `Setiap jenis elemen hanya rentan terhadap sebagian kategori STRIDE. Telusuri setiap elemen dengan kategori yang berlaku untuknya, lalu tanyakan: "bagaimana ancaman ini bisa terjadi di sini?"` },
      { judul: 'Tulis register ancaman',
        isi: `Untuk setiap ancaman yang masuk akal, catat elemen, kategori, skenario, kontrol yang ada atau dibutuhkan, dan statusnya. Kandidat yang ternyata tidak relevan dicatat juga, beserta alasannya.` },
      { judul: 'Prioritaskan dan periksa cakupan',
        isi: `Urutkan ancaman yang belum dimitigasi dengan metode risiko yang dipakai organisasi, misalnya kemungkinan × dampak. Lalu periksa: adakah elemen DFD yang belum dianalisis sama sekali?` }
    ],
    cek: [
      'DFD memuat keempat jenis elemen dan batas kepercayaan',
      'Setiap elemen ditelusuri dengan kategori STRIDE yang berlaku untuknya',
      'Setiap ancaman punya kontrol dan status',
      'Elemen yang belum dianalisis terlihat dan dicatat'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — tidak semua elemen rentan terhadap semua kategori',

  konsep: `
**STRIDE**

STRIDE dirumuskan Loren Kohnfelder dan Praerit Garg di Microsoft pada 1999. Setiap huruf adalah kategori ancaman yang melanggar satu properti keamanan:

| Kategori | Melanggar | Contoh kontrol |
|---|---|---|
| Spoofing | autentikasi | MFA, sertifikat |
| Tampering | integritas | tanda tangan, hash, kontrol akses tulis |
| Repudiation | nirsangkal | log audit bertanda waktu |
| Information disclosure | kerahasiaan | enkripsi, kontrol akses baca |
| Denial of service | ketersediaan | batas laju, kuota, redundansi |
| Elevation of privilege | otorisasi | cek peran di server, least privilege |

STRIDE adalah **kategori**, bukan daftar serangan. Serangan konkretnya diturunkan dari setiap elemen sistem.

**STRIDE-per-element**

| Elemen | Kategori yang relevan |
|---|---|
| Entitas luar | S, R |
| Proses | S, T, R, I, D, E |
| Penyimpanan data | T, I, D, ditambah R bila berisi log |
| Aliran data | T, I, D |

Entitas luar berada di luar kendali kita, jadi yang dipikirkan hanya apakah ia bisa dipalsukan dan apakah ia bisa menyangkal. Penyimpanan berisi log rentan Repudiation, karena log yang bisa diubah membuat siapa pun bisa menyangkal perbuatannya.

**Model lain**

- **PASTA** — tujuh tahap berorientasi risiko bisnis
- **Attack tree** — tujuan penyerang sebagai akar, cara mencapainya sebagai cabang
- **LINDDUN** — khusus ancaman privasi

**Tentang DREAD**

DREAD memberi skor 1–10 pada lima aspek lalu merata-ratakannya. Shostack menandainya **usang**: skornya subjektif dan memicu perdebatan, dan ia mengukur risiko, bukan menemukan ancaman. Pakai metode risiko yang sudah dipakai organisasi.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# MENGHITUNG KANDIDAT ANCAMAN DARI DFD
#
#   2 entitas luar     x 2 (S, R)         =  4
#   1 proses           x 6 (STRIDE)       =  6
#   1 penyimpanan      x 3 (T, I, D)      =  3
#   1 penyimpanan log  x 4 (T, R, I, D)   =  4
#   6 aliran data      x 3 (T, I, D)      = 18
#                                         ----
#                                           35
`,
      penjelasan: `
DFD rekaan di contoh kode cuma punya 11 elemen, tetapi sudah menghasilkan **35 kandidat ancaman**. Kandidat bukan berarti pasti ada. Setiap kandidat perlu ditimbang: bagaimana ancaman ini bisa terjadi di sini, dan apakah sudah ada kontrolnya?

Bagian 3 dan 4 keluaran memperlihatkan hasil penimbangan itu. Ancaman dengan prioritas tertinggi, **A02**, adalah mengintip surat orang lain hanya dengan mengganti \`id_surat\` di permintaan. Ini kesalahan **desain**: server tidak pernah memeriksa apakah surat yang diminta memang milik peminta. Pemindai otomatis sering tidak menangkapnya, karena secara teknis setiap permintaan sah.

Kategorinya **I** pada proses, bukan T pada aliran data. Pengguna tidak mengubah data milik orang lain di perjalanan. Ia mengirim permintaan yang sah, dan prosesnya yang gagal menolak.

Bagian 5 adalah pemeriksaan yang paling sering dilupakan. Register berisi 8 ancaman, tetapi **5 dari 11 elemen** belum dianalisis sama sekali, termasuk aliran **Admin ke Aplikasi** yang melintasi batas kepercayaan. Register yang terlihat rapi bisa menyembunyikan lubang besar kalau cakupannya tidak diperiksa.
`
    }
  ],

  kode: {
    python: String.raw`# Threat modeling STRIDE-per-element -- Python murni.
# Sistem REKAAN: layanan pengajuan surat keterangan mahasiswa.

# ---------- 1. STRIDE dan properti yang dilanggar ----------
STRIDE = [("S", "Spoofing", "autentikasi"),
          ("T", "Tampering", "integritas"),
          ("R", "Repudiation", "nirsangkal"),
          ("I", "Information disclosure", "kerahasiaan"),
          ("D", "Denial of service", "ketersediaan"),
          ("E", "Elevation of privilege", "otorisasi")]
print("--- 1. STRIDE ---")
for huruf, nama, properti in STRIDE:
    print("  " + huruf + "  " + nama.ljust(24) + "melanggar " + properti)

# ---------- 2. DFD: elemen dan batas kepercayaan ----------
# jenis: EE entitas luar, P proses, DS penyimpanan, DF aliran data
ELEMEN = [
    ("Mahasiswa", "EE", False),
    ("Admin", "EE", False),
    ("Aplikasi web", "P", False),
    ("Basis data", "DS", False),
    ("Log audit", "DS", True),          # True = berisi log
    ("Mahasiswa->Aplikasi", "DF", True),  # True = lintas batas
    ("Aplikasi->Mahasiswa", "DF", True),
    ("Admin->Aplikasi", "DF", True),
    ("Aplikasi->Basis data", "DF", False),
    ("Basis data->Aplikasi", "DF", False),
    ("Aplikasi->Log audit", "DF", False),
]


def kategori(jenis, tanda):
    if jenis == "EE":
        return "SR"
    if jenis == "P":
        return "STRIDE"
    if jenis == "DS":
        return "TRID" if tanda else "TID"
    return "TID"                        # setiap aliran data


print("")
print("--- 2. STRIDE-per-element ---")
total = lintas = 0
for nama, jenis, tanda in ELEMEN:
    k = kategori(jenis, tanda)
    total += len(k)
    ket = ""
    if jenis == "DF" and tanda:
        lintas += len(k)
        ket = "  <- lintas batas"
    print(("  " + nama.ljust(21) + jenis.ljust(3) + k.ljust(7)
           + ket).rstrip())
print("  kandidat ancaman: " + str(total)
      + "  (di aliran lintas batas: " + str(lintas) + ")")

# ---------- 3. Daftar ancaman yang sudah dianalisis ----------
# (id, elemen, kategori, ancaman, kontrol, ada?, kemungkinan, dampak)
DAFTAR = [
    ("A01", "Mahasiswa", "S", "masuk dengan sandi curian",
     "MFA + batas percobaan", True, 2, 3),
    ("A02", "Aplikasi web", "I", "intip surat lain via id_surat",
     "cek pemilik di server", False, 3, 3),
    ("A03", "Mahasiswa->Aplikasi", "I", "disadap di Wi-Fi publik",
     "HTTPS + HSTS", True, 2, 2),
    ("A04", "Aplikasi web", "E", "buka halaman admin",
     "cek peran tiap endpoint", False, 2, 3),
    ("A05", "Log audit", "T", "admin menghapus jejak",
     "log ke server terpisah", False, 1, 3),
    ("A06", "Admin", "R", "menyangkal menyetujui surat",
     "log bertanda waktu + akun", True, 2, 2),
    ("A07", "Aplikasi web", "D", "unggah berkas raksasa",
     "batas ukuran + rate limit", True, 3, 1),
    ("A08", "Basis data", "I", "cadangan tidak dienkripsi",
     "enkripsi cadangan", False, 2, 3),
]
print("")
print("--- 3. register ancaman ---")
for i, el, k, anc, kontrol, ada, _, _ in DAFTAR:
    print("  " + i + " " + k + " " + anc.ljust(30)
          + ("ada  " if ada else "BELUM") + " " + kontrol)

# ---------- 4. Prioritas ancaman yang belum dimitigasi ----------
terbuka = [d for d in DAFTAR if not d[5]]
terbuka.sort(key=lambda d: (-d[6] * d[7], d[0]))
print("")
print("--- 4. prioritas yang BELUM dimitigasi (kemungkinan x dampak) ---")
for i, el, k, anc, kontrol, ada, p, dmp in terbuka:
    print("  " + i + "  " + str(p) + " x " + str(dmp) + " = "
          + str(p * dmp) + "  " + anc)

# ---------- 5. Cakupan analisis ----------
dianalisis = {d[1] for d in DAFTAR}
belum = [e[0] for e in ELEMEN if e[0] not in dianalisis]
print("")
print("--- 5. cakupan ---")
print("  ancaman dianalisis : " + str(len(DAFTAR)) + " dari "
      + str(total) + " kandidat")
print("  elemen tanpa satu pun analisis (" + str(len(belum)) + " dari "
      + str(len(ELEMEN)) + "):")
for b in belum:
    print("    - " + b)`
  },

  output: `--- 1. STRIDE ---
  S  Spoofing                melanggar autentikasi
  T  Tampering               melanggar integritas
  R  Repudiation             melanggar nirsangkal
  I  Information disclosure  melanggar kerahasiaan
  D  Denial of service       melanggar ketersediaan
  E  Elevation of privilege  melanggar otorisasi

--- 2. STRIDE-per-element ---
  Mahasiswa            EE SR
  Admin                EE SR
  Aplikasi web         P  STRIDE
  Basis data           DS TID
  Log audit            DS TRID
  Mahasiswa->Aplikasi  DF TID      <- lintas batas
  Aplikasi->Mahasiswa  DF TID      <- lintas batas
  Admin->Aplikasi      DF TID      <- lintas batas
  Aplikasi->Basis data DF TID
  Basis data->Aplikasi DF TID
  Aplikasi->Log audit  DF TID
  kandidat ancaman: 35  (di aliran lintas batas: 9)

--- 3. register ancaman ---
  A01 S masuk dengan sandi curian     ada   MFA + batas percobaan
  A02 I intip surat lain via id_surat BELUM cek pemilik di server
  A03 I disadap di Wi-Fi publik       ada   HTTPS + HSTS
  A04 E buka halaman admin            BELUM cek peran tiap endpoint
  A05 T admin menghapus jejak         BELUM log ke server terpisah
  A06 R menyangkal menyetujui surat   ada   log bertanda waktu + akun
  A07 D unggah berkas raksasa         ada   batas ukuran + rate limit
  A08 I cadangan tidak dienkripsi     BELUM enkripsi cadangan

--- 4. prioritas yang BELUM dimitigasi (kemungkinan x dampak) ---
  A02  3 x 3 = 9  intip surat lain via id_surat
  A04  2 x 3 = 6  buka halaman admin
  A08  2 x 3 = 6  cadangan tidak dienkripsi
  A05  1 x 3 = 3  admin menghapus jejak

--- 5. cakupan ---
  ancaman dianalisis : 8 dari 35 kandidat
  elemen tanpa satu pun analisis (5 dari 11):
    - Aplikasi->Mahasiswa
    - Admin->Aplikasi
    - Aplikasi->Basis data
    - Basis data->Aplikasi
    - Aplikasi->Log audit`,

  proyek: [
    {
      nama: 'Analisis OS Talos Linux (tugas kelompok)',
      isi: `Bab hasil laporan itu memetakan setiap mekanisme keamanan yang ditemukan di media instalasi ke enam kategori STRIDE, **lengkap dengan kolom catatan batasnya**. Verifikasi tanda tangan berkas EFI dan SBAT menjawab spoofing, tetapi hanya berlaku bila Secure Boot aktif. UKI dan pengukuran ke PCR 11 menjawab tampering, tetapi jalur BIOS tidak punya perlindungan integritas. Untuk repudiation, SELinux mencatat setiap pelanggaran kebijakan, tetapi hanya mencatat tanpa mencegah.

Kolom catatan itulah yang membuat pemetaan STRIDE berguna. Tanpa kolom itu, tabelnya hanya daftar fitur.`
    },
    {
      nama: 'SertiChain, dibaca dengan STRIDE',
      isi: `Bila DFD SertiChain digambar, batas kepercayaan terpenting ada di antara peramban dan aplikasi Flask. Tiga ancaman langsung terlihat. **Spoofing**: halaman penerbitan tidak meminta login. **Repudiation**: field penerbit diketik bebas, jadi tidak ada catatan siapa yang sebenarnya menekan tombol terbitkan. **Tampering**: rute demo bisa mengubah data tanpa login, sedangkan \`chain.json\` dan basis data off-chain berada di server yang sama, sehingga hanya jangkar di luar server yang bisa menangkap penulisan ulang keduanya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap STRIDE sebagai daftar serangan.',
      kenapa: 'STRIDE adalah kategori pelanggaran properti. Tanpa menurunkannya ke elemen sistem, hasilnya hanya enam kata yang tidak bisa ditindaklanjuti.',
      benar: 'Turunkan ancaman konkret per elemen DFD, seperti register di contoh kode.'
    },
    {
      salah: 'Menggambar DFD tanpa batas kepercayaan.',
      kenapa: 'Tanpa batas kepercayaan, tidak terlihat di mana data dari pihak yang tidak dipercaya masuk, padahal di situlah validasi dan autentikasi paling dibutuhkan.',
      benar: 'Tandai setiap tempat tingkat kepercayaan berubah, dan analisis aliran lintas batas lebih dulu.'
    },
    {
      salah: 'Menerapkan keenam kategori pada setiap elemen.',
      kenapa: 'Analisis membengkak dengan kandidat yang tidak masuk akal, misalnya Elevation of privilege pada aliran data, sehingga pekerjaan tidak selesai.',
      benar: 'Gunakan STRIDE-per-element: setiap jenis elemen hanya ditelusuri dengan kategori yang relevan.'
    },
    {
      salah: 'Memakai DREAD sebagai metode prioritas utama.',
      kenapa: 'Skor DREAD subjektif dan sering diperdebatkan. Shostack menandainya usang.',
      benar: 'Pakai metode risiko organisasi, misalnya kemungkinan × dampak, dan tulis dasar penilaiannya.'
    },
    {
      salah: 'Tidak memeriksa cakupan register ancaman.',
      kenapa: 'Register yang hanya memuat ancaman yang terpikir duluan bisa melewatkan elemen penting, seperti 5 elemen di bagian 5 contoh kode.',
      benar: 'Cocokkan register dengan daftar elemen DFD, dan tandai elemen yang belum dianalisis.'
    },
    {
      salah: 'Membuat threat model sekali lalu tidak pernah diperbarui.',
      kenapa: 'Fitur baru menambah elemen dan aliran data baru, sehingga threat model lama tidak lagi menggambarkan sistem.',
      benar: 'Perbarui threat model setiap ada perubahan desain yang berarti, dan jawab pertanyaan keempat: apakah sudah dikerjakan dengan baik?'
    }
  ],

  analogi: `Bayangkan merancang **keamanan sebuah kos-kosan** sebelum dibangun.

**DFD** adalah denah: siapa saja yang datang (penghuni, tamu, kurir), ruangan mana yang dilewati, dan di mana barang disimpan. **Batas kepercayaan** adalah pagar dan pintu kamar, tempat orang luar berubah menjadi orang dalam.

**STRIDE-per-element** adalah daftar pertanyaan yang berbeda untuk setiap bagian denah. Untuk **tamu**: bisakah ia mengaku penghuni (Spoofing), dan bisakah ia menyangkal pernah datang (Repudiation)? Untuk **lorong**: bisakah paket diganti di jalan, diintip, atau lorongnya diblokir? Untuk **buku tamu**: bisakah halamannya dirobek supaya kunjungan tidak tercatat?

Tidak ada gunanya bertanya apakah lorong bisa "naik jabatan". Itulah sebabnya tidak semua kategori berlaku untuk semua elemen.

**Pemeriksaan cakupan** adalah berjalan keliling denah sekali lagi dan bertanya: ada pintu yang belum diperiksa?`,

  latihan: [
    'Sebutkan empat pertanyaan threat modeling Shostack.',
    'Pasangkan keenam kategori STRIDE dengan properti keamanan yang dilanggar.',
    'Kenapa entitas luar hanya ditelusuri dengan kategori S dan R?',
    'Kenapa penyimpanan berisi log rentan terhadap Repudiation, sedangkan basis data biasa tidak?',
    'Analisis aliran Admin ke Aplikasi di contoh kode dengan kategori T, I, dan D, lalu tambahkan ke register.',
    'Jelaskan kenapa A02 dikategorikan I pada proses, bukan T pada aliran data.',
    'Gambar DFD satu tingkat untuk aplikasi tugasmu sendiri, tandai batas kepercayaannya, dan hitung kandidat ancamannya.',
    'Buat model yang sama dengan OWASP Threat Dragon, lalu bandingkan ancaman yang diusulkan alat itu dengan register buatanmu.'
  ],
  kunci: [
    {
      petunjuk: 'Apa yang dikerjakan, apa yang bisa salah, apa yang akan dilakukan, dan sudahkah dikerjakan dengan baik.',
      jawab: `1. **Apa yang sedang kita kerjakan?** Jawabannya gambar: DFD dengan batas kepercayaannya
2. **Apa yang bisa salah?** STRIDE dipakai di sini
3. **Apa yang akan kita lakukan?** Setiap ancaman dikurangi, dihindari, dialihkan, atau diterima
4. **Apakah pekerjaan kita sudah cukup baik?** Diperiksa lagi: adakah elemen yang belum dianalisis?

**Yang paling sering dilewati adalah nomor 4.** Di contoh kode, bagian "cakupan" menjawabnya: baru 8 dari 35 kandidat yang dianalisis, dan 5 elemen belum disentuh sama sekali.

STRIDE hanya alat untuk pertanyaan kedua. Daftar ancaman tanpa nomor 3 tidak mengubah apa pun.`
    },
    {
      petunjuk: 'Setiap huruf adalah kebalikan dari satu sifat yang ingin dijaga.',
      jawab: `| Kategori | Melanggar | Contoh di aplikasi surat |
|---|---|---|
| **S**poofing | autentikasi | masuk memakai sandi orang lain |
| **T**ampering | integritas | mengubah isi surat yang sudah disetujui |
| **R**epudiation | nirsangkal | "bukan aku yang menyetujui" |
| **I**nformation disclosure | kerahasiaan | membaca surat orang lain |
| **D**enial of service | ketersediaan | mengunggah berkas raksasa sampai peladennya penuh |
| **E**levation of privilege | otorisasi | mahasiswa membuka halaman admin |

T, I, dan D adalah tiga huruf CIA dibalik. S, R, dan E menambahkan pertanyaan tentang **siapa**.`
    },
    {
      petunjuk: 'Apa yang bisa kamu ubah pada seseorang yang duduk di depan komputernya sendiri?',
      jawab: `Karena entitas luar berada **di luar kendali kita**. Kita tidak bisa memperbaiki, mengenkripsi, atau membatasi seorang pengguna. Yang menyangkut sistem kita hanya dua hal tentangnya:

- **S:** apakah yang datang benar-benar dia?
- **R:** apakah ia bisa menyangkal yang sudah dilakukannya?

**Kategori lainnya tidak hilang**, hanya dicatat di tempat lain:

- Data yang dikirimnya diubah di jalan → T pada **aliran data**
- Ia melihat data yang bukan haknya → I pada **proses** yang memberikannya
- Ia naik menjadi admin → E pada **proses** yang mengizinkannya

Pembagian ini membuat setiap ancaman menempel pada bagian yang **bisa diperbaiki**.`
    },
    {
      petunjuk: 'Untuk apa log dipakai saat ada yang berkata "bukan saya"?',
      jawab: `Repudiation berarti seseorang bisa menyangkal perbuatannya. Yang membantahnya adalah **log**. Kalau lognya bisa diubah atau dihapus, buktinya hilang, dan siapa pun bisa menyangkal apa pun.

Basis data biasa menyimpan **keadaan**, bukan bukti perbuatan. Kalau isinya diubah diam-diam, itu masalah integritas (T).

**Batasnya tidak selalu tegas.** Tabel \`persetujuan\` yang berisi siapa menyetujui apa dan kapan dipakai sebagai bukti. Tabel itu ada di basis data biasa, tetapi harus diperlakukan seperti log.

**Perlindungannya:** log dikirim ke peladen lain begitu ditulis, dan admin aplikasi tidak punya hak menghapus di sana.`
    },
    {
      petunjuk: 'Alirannya melintasi batas kepercayaan. Apa yang bisa diubah, diintip, dan dibanjiri?',
      bahasa: 'python',
      kode: `register = [("A09", "T", "sandi admin atau isi persetujuan diubah di jalan", "HTTPS, HSTS, token anti-CSRF", "BELUM", 1, 3),
            ("A10", "I", "kuki sesi admin terbaca di Wi-Fi umum", "HTTPS, kuki Secure dan HttpOnly", "ada", 2, 3),
            ("A11", "D", "percobaan masuk beruntun mengunci akun admin", "batasi per alamat, bukan kunci akun", "BELUM", 2, 2)]
for i, k, ancaman, kontrol, ada, p, d in register:
    print(f"{i} {k} {p * d}  {ancaman}\\n        {ada}: {kontrol}")
dulu, kandidat, elemen_kosong = 8, 35, 5
print(f"cakupan: {dulu} -> {dulu + len(register)} dari {kandidat} kandidat, elemen kosong {elemen_kosong} -> {elemen_kosong - 1}")`,
      keluaran: `A09 T 3  sandi admin atau isi persetujuan diubah di jalan
        BELUM: HTTPS, HSTS, token anti-CSRF
A10 I 6  kuki sesi admin terbaca di Wi-Fi umum
        ada: HTTPS, kuki Secure dan HttpOnly
A11 D 4  percobaan masuk beruntun mengunci akun admin
        BELUM: batasi per alamat, bukan kunci akun
cakupan: 8 -> 11 dari 35 kandidat, elemen kosong 5 -> 4`,
      catatan: `**A11 sering luput**, karena penyebabnya justru kendali keamanan. Aturan "terkunci setelah 5 kali salah" membuat siapa pun bisa mengunci adminnya dengan sengaja, cukup dengan mengetik sandi salah lima kali.

**A09 berisi CSRF** karena permintaan palsu itu sampai di peladen lewat aliran yang sama, dibawa oleh peramban admin sendiri.`
    },
    {
      petunjuk: 'Apakah permintaannya diubah orang di jalan? Atau dijawab oleh bagian yang seharusnya menolak?',
      jawab: `Di A02, mahasiswa A mengganti \`id_surat=101\` menjadi \`102\` di alamatnya sendiri, lalu membaca surat mahasiswa B.

- **Bukan T pada aliran.** Tidak ada yang mengubah permintaannya di tengah jalan. Ia mengirim permintaannya sendiri, dan permintaan itu sampai dengan utuh.
- **I pada proses**, karena yang dilanggar kerahasiaan surat B, dan yang melanggarnya adalah **aplikasi** yang menjawab tanpa memeriksa pemiliknya.

**Kenapa penggolongannya penting:** kalau dicatat sebagai T pada aliran, perbaikannya mengarah ke HTTPS atau menyembunyikan ID. Keduanya tidak menghentikan apa pun. Dicatat sebagai I pada proses, perbaikannya langsung jelas: **cek pemilik di peladen**.

Cara mudahnya: tanyakan bagian mana yang harus diubah supaya masalahnya hilang. Di situlah ancamannya dicatat.`
    },
    {
      petunjuk: 'Tulis elemennya sebagai daftar, lalu hitung: entitas 2, proses 6, penyimpanan 3 (4 kalau log), aliran 3.',
      jawab: '**Contoh, aplikasi titip cetak** (batas kepercayaan: antara internet dan peladen, dan antara aplikasi dan layanan pembayaran):',
      bahasa: 'python',
      kode: `elemen = [("Pemesan", "EE"), ("Operator cetak", "EE"), ("Layanan pembayaran", "EE"),
          ("Aplikasi web", "P"), ("Pengubah berkas ke PDF", "P"),
          ("Basis data pesanan", "DS"), ("Folder berkas unggahan", "DS"), ("Log", "LOG"),
          ("Pemesan->Aplikasi", "DF*"), ("Aplikasi->Pemesan", "DF*"), ("Operator->Aplikasi", "DF*"),
          ("Pembayaran->Aplikasi", "DF*"), ("Aplikasi->Folder", "DF"), ("Folder->Pengubah", "DF"),
          ("Aplikasi->Basis data", "DF"), ("Aplikasi->Log", "DF")]
kat = {"EE": "SR", "P": "STRIDE", "DS": "TID", "LOG": "TRID", "DF": "TID", "DF*": "TID"}
print("kandidat ancaman  :", sum(len(kat[j]) for _, j in elemen))
print("di lintas batas   :", sum(len(kat[j]) for _, j in elemen if j == "DF*"))
print("mulai dari        :", ", ".join(n for n, j in elemen if j in ("P", "DF*")))`,
      keluaran: `kandidat ancaman  : 52
di lintas batas   : 12
mulai dari        : Aplikasi web, Pengubah berkas ke PDF, Pemesan->Aplikasi, Aplikasi->Pemesan, Operator->Aplikasi, Pembayaran->Aplikasi`,
      catatan: `**Dua yang paling layak diperiksa lebih dulu:**

- **Pengubah berkas**, karena ia membuka berkas buatan orang asing. Jalankan terpisah, tanpa akses internet
- **Pembayaran → Aplikasi** kategori S: siapa pun bisa mengirim "pesanan 15 sudah lunas" kalau tanda tangannya tidak diperiksa

Tidak semua kandidat akan menjadi ancaman nyata. Gunanya memastikan tidak ada yang terlewat karena lupa.`
    },
    {
      petunjuk: 'Alatnya mengusulkan ancaman dari jenis elemennya. Apa yang tidak ia ketahui tentang aplikasimu?',
      jawab: `**Langkahnya:** buat model baru dengan jenis STRIDE, gambar elemen dan alirannya, tandai batas kepercayaan, lalu minta usulan ancaman untuk setiap elemen.

**Yang biasanya terlihat saat dibandingkan:**

| | Threat Dragon | Register buatan sendiri |
|---|---|---|
| Jumlah | banyak, lengkap untuk setiap elemen | sedikit |
| Isi | umum: "data bisa disadap" | khusus: "intip surat lain lewat \`id_surat\`" |
| Yang sering terlewat | aturan bisnis | elemen yang membosankan, misalnya aliran ke log |

**Yang ditemukan alat dan terlewat olehmu** biasanya D dan R, karena keduanya jarang menarik. **Yang kamu temukan dan alatnya tidak** biasanya kesalahan logika, misalnya menyetujui suratnya sendiri.

Pakai keduanya: alat untuk cakupan, kepala untuk isinya. Simpan berkas modelnya di repositori, supaya bisa diperbarui saat ada fitur baru.`
    }
  ]
});

TOPICS.push({
  id: 'kaminfo-kerentanan',
  judul: 'Penilaian Kerentanan: CVE, CVSS v4.0, EPSS & KEV',
  kategori: 'kaminfo',
  tag: ['vulnerability assessment', 'CVE', 'CWE', 'CVSS 4.0', 'EPSS', 'KEV', 'NVD', 'MTTR', 'prioritas'],
  ringkas: 'CVSS mengukur seberapa parah sebuah kerentanan, bukan seberapa mendesak. Prioritas yang baik menggabungkan keparahan, peluang dieksploitasi, bukti serangan nyata, dan keterpaparan aset.',

  fungsi: `**Menentukan kerentanan mana yang diperbaiki lebih dulu ketika jumlahnya jauh melebihi kemampuan tim.**

Terpakai di:

- **Modul penilaian kerentanan Keamanan Informasi** — siklus VA, CVSS, EPSS, KEV, dan SLA perbaikan
- **Laporan hasil pemindaian** — Nessus, OpenVAS, atau Trivy menghasilkan ratusan temuan yang harus diurutkan
- **Audit SI** — kontrol manajemen kerentanan teknis (ISO/IEC 27001:2022 Annex A 8.8) diuji dari data seperti ini
- **Pekerjaan SOC dan DevSecOps** — triase kerentanan adalah pekerjaan harian

Topik ini melanjutkan **IDS/IPS & Rule Suricata** (mendeteksi serangan) dan **Threat Modeling** (mencari ancaman di desain). Di sini fokusnya kelemahan yang sudah ada di sistem yang berjalan.`,

  feynman: {
    inti: `Bayangkan **IGD rumah sakit** yang kedatangan banyak pasien sekaligus.

**CVSS** itu seperti menilai seberapa parah sebuah luka bila dibiarkan. **EPSS** menebak seberapa mungkin luka itu memburuk dalam 30 hari ke depan. **KEV** adalah daftar luka yang **sudah terbukti** memburuk pada pasien lain. Dokter IGD yang baik tidak hanya mengurutkan dari luka terparah. Ia mendahulukan yang parah **dan** sedang memburuk, pada pasien yang paling rentan.

Begitu pula kerentanan. Skor 9,8 pada server yang tidak terhubung ke internet bisa menunggu, sementara skor 7,5 yang sedang dieksploitasi pada server publik harus ditangani hari ini.`,
    istilah: [
      { awam: 'nomor rekam medis sebuah penyakit', teknis: 'CVE' },
      { awam: 'jenis penyakitnya', teknis: 'CWE' },
      { awam: 'seberapa parah luka bila dibiarkan', teknis: 'CVSS (keparahan)' },
      { awam: 'seberapa mungkin memburuk dalam 30 hari', teknis: 'EPSS (peluang dieksploitasi)' },
      { awam: 'luka yang sudah memburuk pada pasien lain', teknis: 'KEV (Known Exploited Vulnerabilities)' },
      { awam: 'pasien yang paling rentan', teknis: 'keterpaparan dan nilai aset' },
      { awam: 'memeriksa ulang setelah diobati', teknis: 'verifikasi perbaikan (pindai ulang)' }
    ],
    uji: [
      'Kenapa skor CVSS yang tinggi belum tentu harus ditambal paling dulu?',
      'Kenapa temuan pemindai harus divalidasi sebelum dilaporkan?',
      'Kenapa perangkat lunak yang sudah tidak didukung vendor tetap berisiko walaupun hari ini belum ada CVE barunya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membaca vektor CVSS v4.0, menyusun prioritas dari CVSS, EPSS, dan KEV, serta mengukur kinerja perbaikan dengan MTTR dan kepatuhan SLA.',
    alat: ['Hasil pemindai kerentanan (lab sendiri)', 'Kalkulator CVSS v4.0 di situs FIRST', 'Data EPSS dari FIRST', 'Katalog KEV dari CISA', 'Python 3'],
    langkah: [
      { judul: 'Tetapkan ruang lingkup dan izin',
        isi: `Pemindaian hanya dilakukan pada sistem milik sendiri atau yang **izin tertulisnya** sudah ada. Catat rentang alamat, jadwal, dan kontak darurat.

Pemindaian tanpa izin bisa dianggap akses ilegal.` },
      { judul: 'Pindai, sebaiknya dengan kredensial',
        isi: `**Unauthenticated scan** melihat sistem dari luar, seperti penyerang tanpa akun. **Authenticated scan** masuk ke sistem dan bisa membaca versi paket yang terpasang, sehingga temuannya jauh lebih lengkap.` },
      { judul: 'Validasi temuan',
        isi: `Pemindai menebak dari tanda-tanda seperti nomor versi, jadi hasilnya bisa **false positive**. Konfirmasi temuan penting secara manual sebelum dilaporkan.` },
      { judul: 'Prioritaskan dengan lebih dari satu sinyal',
        isi: `Gabungkan **CVSS** (keparahan), **EPSS** (peluang dieksploitasi), **KEV** (bukti sudah dieksploitasi), dan **konteks aset** (menghadap internet atau tidak, seberapa penting datanya).` },
      { judul: 'Perbaiki dan verifikasi',
        isi: `Setelah perbaikan, **pindai ulang** untuk memastikan kerentanannya hilang. Temuan baru dianggap selesai setelah verifikasi, bukan setelah tiket ditutup.` },
      { judul: 'Ukur kinerjanya',
        isi: `Laporkan **MTTR** (rata-rata waktu perbaikan) bersama **median**, dan persentase temuan yang diperbaiki dalam SLA.` }
    ],
    cek: [
      'Pemindaian punya izin tertulis dan ruang lingkup yang jelas',
      'Temuan penting divalidasi sebelum dilaporkan',
      'Prioritas memakai CVSS, EPSS, KEV, dan konteks aset, bukan CVSS saja',
      'Kinerja dilaporkan dengan MTTR, median, dan kepatuhan SLA'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — keparahan bukan urgensi',

  konsep: `
**Istilah dasar**

- **CVE** — nomor identitas publik sebuah kerentanan, misalnya CVE-2021-44228 (Log4Shell)
- **CWE** — kategori **jenis** kelemahannya, misalnya CWE-89 untuk SQL injection
- **NVD** — basis data NIST yang memperkaya data CVE dengan skor, produk terdampak, dan referensi

**Penilaian kerentanan, uji penetrasi, red team**

| | Tujuan | Kedalaman |
|---|---|---|
| Penilaian kerentanan | menemukan sebanyak mungkin kelemahan | luas, kebanyakan otomatis |
| Uji penetrasi | membuktikan kelemahan bisa dieksploitasi | dalam, manual |
| Red team | menguji deteksi dan respons organisasi | meniru penyerang nyata |

**CVSS v4.0**

Diterbitkan FIRST pada November 2023. Empat grup metrik:

- **Base** — sifat kerentanan yang tetap
- **Threat** — kematangan eksploit: sudah dipakai menyerang (A), ada PoC (P), belum dilaporkan (U)
- **Environmental** — penyesuaian untuk lingkungan organisasi
- **Supplemental** — informasi tambahan yang tidak mengubah skor, misalnya Automatable

Nama skornya menunjukkan grup yang dipakai: **CVSS-B**, **CVSS-BT**, **CVSS-BE**, atau **CVSS-BTE**.

| v3.1 | v4.0 |
|---|---|
| Temporal | Threat |
| UI: None, Required | UI: None, Passive, Active |
| Scope (S) | dampak sistem lanjutan SC, SI, SA |
| C, I, A | VC, VI, VA |
| — | Attack Requirements (AT) |

Skor v4.0 diambil dari tabel kelompok vektor, bukan dijumlahkan dari setiap metrik. Gunakan kalkulator resmi FIRST.

**EPSS dan KEV**

- **EPSS** dari FIRST memberi **peluang** (0 sampai 1) sebuah CVE dieksploitasi dalam **30 hari ke depan**, diperbarui setiap hari.
- **KEV** adalah katalog CISA berisi kerentanan yang **sudah terbukti dieksploitasi**. Syarat masuknya tiga: punya CVE ID, ada bukti eksploitasi aktif, dan ada langkah perbaikan yang jelas. PoC publik dan pemindaian massal tidak dihitung sebagai bukti, sedangkan percobaan eksploitasi ke honeypot dihitung.

**Perubahan NVD sejak 15 April 2026**

NVD kini memprioritaskan pengayaan untuk CVE yang ada di KEV (target satu hari kerja), perangkat lunak yang dipakai pemerintah federal AS, dan perangkat lunak kritis menurut EO 14028. CVE lain diberi label prioritas terendah, dan antrean yang terbit sebelum 1 Maret 2026 dipindah ke status "Not Scheduled". NIST juga tidak lagi rutin memberi skor sendiri bila CNA sudah memberi skor. Akibatnya, **banyak CVE tidak punya skor NVD**, dan skor dari CNA atau vendor perlu dipakai.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# CONTOH KEBIJAKAN PRIORITAS (bukan standar baku)
#
#   tingkat 1 : ada di KEV
#   tingkat 2 : EPSS >= 0.10, atau CVSS >= 9 dan
#               menghadap internet
#   tingkat 3 : CVSS >= 7
#   tingkat 4 : sisanya
#
# Di dalam tingkat yang sama: EPSS tertinggi dulu,
# lalu CVSS tertinggi.
`,
      penjelasan: `
Bagian 3 keluaran membandingkan dua urutan untuk lima temuan yang sama.

Kalau hanya memakai CVSS, **T-01** (RCE, 9.3 Critical) diperbaiki pertama dan **T-02** (bypass login, 7.7 High) ketiga. Padahal T-02 **sudah ada di KEV**: penyerang sungguhan sedang memakainya, dan portalnya menghadap internet. Urutan gabungan menaruhnya di posisi pertama.

T-01 turun ke tingkat 3. Skornya tetap Critical, tetapi peluang dieksploitasinya rendah (EPSS 0.02) dan layanannya tidak bisa dijangkau dari internet. Ia tetap harus diperbaiki dalam SLA untuk keparahan Critical, hanya tidak lebih dulu daripada yang sedang diserang.

Inilah inti topik ini: **CVSS menjawab "seberapa parah kalau terjadi", EPSS menjawab "seberapa mungkin terjadi", dan KEV menjawab "apakah sudah terjadi di tempat lain".** Ketiganya pertanyaan yang berbeda.

Aturan di atas hanya contoh. CISA dan CERT/CC juga menawarkan **SSVC**, pohon keputusan yang memakai pertanyaan serupa: status eksploitasi, keterpaparan, dan dampak terhadap misi.
`
    }
  ],

  kode: {
    python: String.raw`# Penilaian kerentanan: CVSS v4.0, EPSS, KEV, MTTR -- Python murni.
# Semua temuan REKAAN; tidak ada nomor CVE asli.
import statistics


# ---------- 1. Skala keparahan CVSS ----------
def keparahan(skor):
    if skor == 0:
        return "None"
    if skor < 4:
        return "Low"
    if skor < 7:
        return "Medium"
    if skor < 9:
        return "High"
    return "Critical"


print("--- 1. skala keparahan (sama di v3.1 dan v4.0) ---")
for s in [0.0, 3.9, 4.0, 6.9, 7.0, 8.9, 9.0, 10.0]:
    print("  " + format(s, "4.1f") + "  " + keparahan(s))

# ---------- 2. Membaca vektor CVSS v4.0 ----------
BASE = {
    "AV": ("jalur serangan", {"N": "jaringan", "A": "jaringan sebelah",
                              "L": "lokal", "P": "fisik"}),
    "AC": ("kerumitan", {"L": "rendah", "H": "tinggi"}),
    "AT": ("syarat serangan", {"N": "tidak ada", "P": "ada"}),
    "PR": ("hak akses perlu", {"N": "tidak ada", "L": "rendah",
                               "H": "tinggi"}),
    "UI": ("interaksi korban", {"N": "tidak perlu", "P": "pasif",
                                "A": "aktif"}),
}
for awal, sistem in (("V", "sistem rentan"), ("S", "sistem lanjutan")):
    for x, prop in (("C", "kerahasiaan"), ("I", "integritas"),
                    ("A", "ketersediaan")):
        BASE[awal + x] = (prop + " " + sistem,
                          {"H": "tinggi", "L": "rendah", "N": "tidak ada"})
THREAT = {"E": ("kematangan eksploit", {"A": "sudah dipakai menyerang",
                                        "P": "ada PoC",
                                        "U": "belum dilaporkan",
                                        "X": "tidak ditetapkan"})}
KHAS_V31 = {"S": "Scope tidak ada di v4.0 (diganti SC/SI/SA)",
            "C": "C/I/A diganti VC/VI/VA",
            "I": "C/I/A diganti VC/VI/VA",
            "A": "C/I/A diganti VC/VI/VA",
            "RL": "metrik Temporal v3.1", "RC": "metrik Temporal v3.1"}


def periksa(vektor):
    bagian = vektor.split("/")
    if bagian[0] != "CVSS:4.0":
        return None, ["awalan bukan CVSS:4.0"]
    isi, salah = {}, []
    for b in bagian[1:]:
        m, v = b.split(":")
        isi[m] = v
        if m in BASE:
            if v not in BASE[m][1]:
                salah.append(m + ":" + v + " bukan nilai v4.0 ("
                             + "/".join(BASE[m][1]) + ")")
        elif m in THREAT:
            if v not in THREAT[m][1]:
                salah.append(m + ":" + v + " tidak dikenal")
        elif m in KHAS_V31:
            salah.append(m + ": " + KHAS_V31[m])
        else:
            salah.append(m + ": metrik tidak dikenal")
    hilang = [m for m in BASE if m not in isi]
    if hilang:
        salah.append("metrik Base hilang: " + " ".join(hilang))
    return isi, salah


VEKTOR_A = ("CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H"
            "/SC:N/SI:N/SA:N/E:A")
VEKTOR_B = "CVSS:4.0/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H"

print("")
print("--- 2. membaca vektor ---")
isi, salah = periksa(VEKTOR_A)
print("  vektor A (" + ("CVSS-BT" if "E" in isi else "CVSS-B") + "):")
for m, v in isi.items():
    nama, arti = (BASE.get(m) or THREAT[m])
    print("    " + (m + ":" + v).ljust(6) + nama.ljust(30) + arti[v])
isi, salah = periksa(VEKTOR_B)
print("  vektor B -- " + str(len(salah)) + " masalah:")
for s in dict.fromkeys(salah):
    print("    - " + s)

# ---------- 3. Prioritas: CVSS saja vs CVSS + EPSS + KEV ----------
# (id, temuan, CVSS-B, EPSS, KEV?, menghadap internet?)
TEMUAN = [
    ("T-01", "RCE di layanan internal", 9.3, 0.02, False, False),
    ("T-02", "bypass login portal", 7.7, 0.89, True, True),
    ("T-03", "kebocoran versi server", 5.3, 0.01, False, True),
    ("T-04", "SQLi di aplikasi lama", 8.6, 0.15, False, False),
    ("T-05", "XSS tersimpan di portal", 5.1, 0.12, False, True),
]


def tingkat(t):
    _, _, cvss, epss, kev, luar = t
    if kev:
        return 1
    if epss >= 0.10 or (cvss >= 9 and luar):
        return 2
    if cvss >= 7:
        return 3
    return 4


print("")
print("--- 3. urutan perbaikan ---")
hanya_cvss = sorted(TEMUAN, key=lambda t: -t[2])
gabungan = sorted(TEMUAN, key=lambda t: (tingkat(t), -t[3], -t[2]))
print("  CVSS saja : " + "  ".join(t[0] for t in hanya_cvss))
print("  gabungan  : " + "  ".join(t[0] for t in gabungan))
print("")
print("  id    CVSS  keparahan  EPSS  KEV  internet  tingkat")
for t in gabungan:
    print("  " + t[0] + "  " + format(t[2], "4.1f") + "  "
          + keparahan(t[2]).ljust(9) + "  " + format(t[3], ".2f")
          + "  " + ("ya " if t[4] else "-  ") + "  "
          + ("ya" if t[5] else "- ").ljust(8) + "  " + str(tingkat(t)))

# ---------- 4. Syarat masuk katalog KEV ----------
# (kandidat, punya CVE?, jenis bukti, ada remediasi jelas?)
CALON = [
    ("K1", True, "eksploitasi aktif di lapangan", True),
    ("K2", True, "PoC publik di GitHub", True),
    ("K3", True, "percobaan eksploitasi ke honeypot", True),
    ("K4", True, "pemindaian massal port terkait", True),
    ("K5", False, "eksploitasi aktif di lapangan", True),
    ("K6", True, "eksploitasi aktif di lapangan", False),
]
BUKTI_SAH = {"eksploitasi aktif di lapangan",
             "percobaan eksploitasi ke honeypot"}
print("")
print("--- 4. memenuhi syarat KEV? ---")
for k, cve, bukti, rem in CALON:
    kurang = []
    if not cve:
        kurang.append("tanpa CVE ID")
    if bukti not in BUKTI_SAH:
        kurang.append("bukti tidak dihitung")
    if not rem:
        kurang.append("remediasi belum jelas")
    print("  " + k + "  " + bukti.ljust(34)
          + ("ya" if not kurang else "tidak: " + ", ".join(kurang)))

# ---------- 5. MTTR dan kepatuhan SLA ----------
SLA = {"Critical": 15, "High": 30, "Medium": 60, "Low": 90}  # contoh
DITUTUP = [("T-11", "Critical", 2), ("T-12", "High", 5),
           ("T-13", "High", 9), ("T-14", "Medium", 30),
           ("T-15", "Critical", 44)]
hari = [d[2] for d in DITUTUP]
print("")
print("--- 5. waktu perbaikan (SLA contoh kebijakan) ---")
for i, kep, h in DITUTUP:
    ok = h <= SLA[kep]
    print("  " + i + "  " + kep.ljust(9) + str(h).rjust(3) + " hari  SLA "
          + str(SLA[kep]).rjust(2) + "  " + ("patuh" if ok else "LEWAT"))
patuh = sum(1 for _, kep, h in DITUTUP if h <= SLA[kep])
print("  MTTR (rata-rata) : " + format(statistics.mean(hari), "g") + " hari")
print("  median           : " + format(statistics.median(hari), "g")
      + " hari")
print("  patuh SLA        : " + str(patuh) + "/" + str(len(DITUTUP)))`
  },

  output: `--- 1. skala keparahan (sama di v3.1 dan v4.0) ---
   0.0  None
   3.9  Low
   4.0  Medium
   6.9  Medium
   7.0  High
   8.9  High
   9.0  Critical
  10.0  Critical

--- 2. membaca vektor ---
  vektor A (CVSS-BT):
    AV:N  jalur serangan                jaringan
    AC:L  kerumitan                     rendah
    AT:N  syarat serangan               tidak ada
    PR:N  hak akses perlu               tidak ada
    UI:N  interaksi korban              tidak perlu
    VC:H  kerahasiaan sistem rentan     tinggi
    VI:H  integritas sistem rentan      tinggi
    VA:H  ketersediaan sistem rentan    tinggi
    SC:N  kerahasiaan sistem lanjutan   tidak ada
    SI:N  integritas sistem lanjutan    tidak ada
    SA:N  ketersediaan sistem lanjutan  tidak ada
    E:A   kematangan eksploit           sudah dipakai menyerang
  vektor B -- 6 masalah:
    - UI:R bukan nilai v4.0 (N/P/A)
    - S: Scope tidak ada di v4.0 (diganti SC/SI/SA)
    - C: C/I/A diganti VC/VI/VA
    - I: C/I/A diganti VC/VI/VA
    - A: C/I/A diganti VC/VI/VA
    - metrik Base hilang: AT VC VI VA SC SI SA

--- 3. urutan perbaikan ---
  CVSS saja : T-01  T-04  T-02  T-03  T-05
  gabungan  : T-02  T-04  T-05  T-01  T-03

  id    CVSS  keparahan  EPSS  KEV  internet  tingkat
  T-02   7.7  High       0.89  ya   ya        1
  T-04   8.6  High       0.15  -    -         2
  T-05   5.1  Medium     0.12  -    ya        2
  T-01   9.3  Critical   0.02  -    -         3
  T-03   5.3  Medium     0.01  -    ya        4

--- 4. memenuhi syarat KEV? ---
  K1  eksploitasi aktif di lapangan     ya
  K2  PoC publik di GitHub              tidak: bukti tidak dihitung
  K3  percobaan eksploitasi ke honeypot ya
  K4  pemindaian massal port terkait    tidak: bukti tidak dihitung
  K5  eksploitasi aktif di lapangan     tidak: tanpa CVE ID
  K6  eksploitasi aktif di lapangan     tidak: remediasi belum jelas

--- 5. waktu perbaikan (SLA contoh kebijakan) ---
  T-11  Critical   2 hari  SLA 15  patuh
  T-12  High       5 hari  SLA 30  patuh
  T-13  High       9 hari  SLA 30  patuh
  T-14  Medium    30 hari  SLA 60  patuh
  T-15  Critical  44 hari  SLA 15  LEWAT
  MTTR (rata-rata) : 18 hari
  median           : 9 hari
  patuh SLA        : 4/5`,

  proyek: [
    {
      nama: 'Laporan footprinting OSINT (SpiderFoot)',
      isi: `Mesin korelasi SpiderFoot memberi label risiko otomatis: 1 tinggi, 7 sedang, dan 25 rendah. Laporannya tidak berhenti di label itu. Beberapa host yang hanya ditemukan lewat log Certificate Transparency dilabeli rendah oleh perkakas, tetapi namanya menunjukkan fungsi yang sensitif, misalnya \`backup\` dan \`mikrotik\`, sehingga laporan itu menaikkan perhatiannya secara manual.

Ini prinsip yang sama dengan topik ini: label keparahan dari alat adalah titik awal, bukan prioritas akhir.`
    },
    {
      nama: 'Audit rebuild portal E-Office',
      isi: `Sistem lama yang dibangun ulang masih berjalan di PHP 5.5, yang sudah tidak didukung sejak 2016. Perangkat lunak tanpa dukungan tidak lagi mendapat tambalan, jadi setiap kerentanan baru di versi itu tetap terbuka selamanya. Memindahkannya ke PHP 8.3 dan Laravel 13 menutup satu kelas risiko sekaligus, sesuatu yang tidak akan terlihat bila prioritas hanya disusun dari daftar CVE satu per satu.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyamakan skor CVSS dengan risiko.',
      kenapa: 'CVSS Base mengukur keparahan teknis yang sama di semua organisasi. Ia tidak tahu apakah kerentanannya sedang dieksploitasi atau apakah asetnya menghadap internet.',
      benar: 'Gabungkan CVSS dengan EPSS, KEV, dan konteks aset, seperti urutan gabungan di bagian 3 contoh kode.'
    },
    {
      salah: 'Memakai istilah CVSS v3.1 sambil mengaku memakai v4.0.',
      kenapa: 'Temporal, Scope, dan UI:Required tidak ada di v4.0. Vektor campuran seperti vektor B di contoh kode tidak sah dan tidak bisa dihitung.',
      benar: 'Pakai grup Threat, metrik AT, UI dengan tiga nilai, VC/VI/VA, dan SC/SI/SA, lalu hitung dengan kalkulator resmi FIRST.'
    },
    {
      salah: 'Menganggap PoC publik cukup untuk menyebut kerentanan "sudah dieksploitasi".',
      kenapa: 'KEV mensyaratkan bukti eksploitasi aktif. PoC, riset keamanan, dan pemindaian massal tidak dihitung.',
      benar: 'Bedakan "ada PoC" (Exploit Maturity P) dan "sudah dipakai menyerang" (Exploit Maturity A, atau masuk KEV).'
    },
    {
      salah: 'Mengandalkan skor NVD untuk semua CVE.',
      kenapa: 'Sejak April 2026, NVD hanya memprioritaskan sebagian CVE, dan tidak lagi rutin memberi skor sendiri bila CNA sudah memberi skor.',
      benar: 'Ambil skor dari CNA atau vendor bila NVD kosong, dan catat sumber skornya di laporan.'
    },
    {
      salah: 'Melaporkan MTTR saja.',
      kenapa: 'Rata-rata mudah terseret satu atau dua temuan yang sangat lama. Di contoh kode, MTTR 18 hari sedangkan mediannya 9 hari, karena satu temuan Critical butuh 44 hari.',
      benar: 'Laporkan median dan kepatuhan SLA per keparahan bersama MTTR.'
    },
    {
      salah: 'Memindai sistem tanpa izin tertulis.',
      kenapa: 'Pemindaian tanpa izin bisa dianggap percobaan akses ilegal, dan bisa mengganggu layanan yang dipindai.',
      benar: 'Pindai hanya lab sendiri atau sistem dengan izin tertulis, ruang lingkup jelas, dan jadwal yang disepakati.'
    }
  ],

  analogi: `Bayangkan **petugas kesehatan** yang harus memilih pasien mana yang ditangani dulu di IGD.

**CVSS** adalah seberapa parah penyakitnya kalau dibiarkan: patah tulang, luka bakar, atau demam. Angka ini sama untuk setiap pasien dengan penyakit yang sama.

**EPSS** adalah seberapa besar kemungkinan kondisinya memburuk dalam waktu dekat.

**KEV** adalah kabar bahwa penyakit ini **sedang mewabah** di kota sebelah, dan orang-orang benar-benar sakit karenanya.

**Konteks aset** adalah keadaan pasiennya sendiri: lansia dengan penyakit penyerta, atau orang muda yang sehat.

Petugas yang hanya melihat keparahan akan menangani patah tulang lebih dulu daripada penyakit menular yang sedang mewabah. **Triase** yang baik menimbang keempat sinyal itu sekaligus.`,

  latihan: [
    'Jelaskan perbedaan CVE, CWE, dan NVD.',
    'Sebutkan empat grup metrik CVSS v4.0, lalu jelaskan arti nama skor CVSS-BT.',
    'Tunjukkan semua istilah v3.1 di vektor B contoh kode, lalu tulis ulang vektornya dalam format v4.0 yang sah.',
    'Kenapa T-02 diperbaiki sebelum T-01 walaupun skor CVSS-nya lebih rendah?',
    'Ubah EPSS T-01 menjadi 0.40 di contoh kode. Di posisi berapa T-01 sekarang?',
    'Dari bagian 4 contoh kode, jelaskan kenapa K2 dan K4 tidak memenuhi syarat KEV.',
    'Hitung MTTR dan median bila T-15 ditutup dalam 14 hari, bukan 44 hari. Apa yang berubah dari kesimpulanmu?',
    'Pindai satu mesin lab sendiri dengan OpenVAS atau Nmap NSE, lalu urutkan tiga temuan teratasnya dengan aturan di contoh kode.'
  ],
  kunci: [
    {
      petunjuk: 'Nomor sebuah celah, jenis kelemahannya, dan basis data yang memperkaya nomor itu.',
      jawab: `- **CVE** adalah nomor untuk **satu** kerentanan di satu produk. CVE-2021-44228 adalah celah Log4Shell di pustaka Log4j.
- **CWE** adalah **jenis** kelemahannya. CWE-89 adalah suntikan SQL, dan ribuan CVE termasuk di dalamnya.
- **NVD** adalah basis data NIST yang menambahkan skor, produk terdampak, dan tautan pada CVE.

**Perumpamaannya:** CVE adalah nomor laporan satu kecelakaan. CWE adalah penyebabnya, misalnya "rem blong". NVD adalah kantor yang mengarsipkan dan menilai laporannya.

**Kapan memakai yang mana:** cari CVE untuk tahu versi mana yang harus diperbarui. Cari CWE untuk tahu cara menulis kode yang tidak mengulangi kesalahannya.`
    },
    {
      petunjuk: 'Base, Threat, Environmental, Supplemental. Huruf setelah CVSS menunjukkan yang ikut dihitung.',
      jawab: `1. **Base:** sifat celahnya yang tidak berubah
2. **Threat:** seberapa matang eksploitnya saat ini
3. **Environmental:** penyesuaian dengan lingkunganmu
4. **Supplemental:** keterangan tambahan yang **tidak** mengubah skor

**CVSS-BT** berarti skornya memakai Base **dan** Threat.

**Kenapa namanya penting:** dua laporan bisa sama-sama menulis "8,7" dan berarti hal yang berbeda. CVSS-B menilai kemungkinan terburuk secara umum. CVSS-BT sudah memperhitungkan apakah ada yang benar-benar menyerang dengannya hari ini, jadi nilainya harus diperbarui kalau keadaannya berubah.

Saat menulis laporan, cantumkan namanya beserta vektornya, bukan angkanya saja.`
    },
    {
      petunjuk: `Yang khas v3.1: S, C, I, A, dan nilai \`UI:R\`. Yang belum ada: AT dan enam metrik dampak.`,
      jawab: `**Yang berasal dari v3.1:** \`UI:R\`, \`S:U\`, \`C:H\`, \`I:H\`, dan \`A:H\`. **Yang belum ada:** \`AT\`, \`VC\`, \`VI\`, \`VA\`, \`SC\`, \`SI\`, \`SA\`.`,
      bahasa: 'python',
      kode: `import re
SAH = re.compile(r"CVSS:4\\.0/AV:[NALP]/AC:[LH]/AT:[NP]/PR:[NLH]/UI:[NPA]/VC:[HLN]/VI:[HLN]/VA:[HLN]/SC:[HLN]/SI:[HLN]/SA:[HLN]")
lama = "CVSS:4.0/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H"
baru = "CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N"
for v in (lama, baru):
    print("sah  " if SAH.fullmatch(v) else "TIDAK", v)`,
      keluaran: `TIDAK CVSS:4.0/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H
sah   CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N`,
      catatan: `**Tiga keputusan yang tidak bisa diterjemahkan otomatis:**

- \`UI:R\` menjadi **P** kalau korbannya cukup membuka halaman, atau **A** kalau harus melakukan sesuatu yang jelas, misalnya menyetujui dialog
- \`S:U\` berarti sistem lain tidak terdampak, jadi \`SC\`, \`SI\`, \`SA\` diisi N
- \`AT\` tidak punya padanan. Baca lagi deskripsi celahnya: apakah butuh keadaan khusus?

Karena itu skor v3.1 tidak bisa diubah menjadi v4.0 hanya dari vektornya.`
    },
    {
      petunjuk: 'Lihat kolom KEV, EPSS, dan "menghadap internet". Mana yang sudah benar-benar dipakai menyerang?',
      jawab: `| | T-01 | T-02 |
|---|---|---|
| CVSS | **9,3** Critical | 7,7 High |
| EPSS | 0,02 | **0,89** |
| KEV | tidak | **ya** |
| Menghadap internet | tidak | **ya** |

CVSS menjawab "**seberapa parah** kalau terjadi". Ia tidak menjawab "seberapa mungkin".

T-02 sudah terbukti dipakai menyerang, diperkirakan 89% akan dieksploitasi dalam 30 hari, dan bisa dijangkau siapa saja di internet. T-01 lebih parah, tetapi berada di layanan internal, dan peluangnya hanya 2%.

**T-01 tetap harus diperbaiki.** Layanan internal sering menjadi sasaran kedua, setelah penyerangnya masuk lewat celah seperti T-02.`
    },
    {
      petunjuk: `\`tingkat()\` memberi 2 kalau EPSS ≥ 0,10. Di dalam tingkat yang sama, urutannya menurut EPSS.`,
      bahasa: 'python',
      kode: `temuan = {"T-01": (9.3, .40, False, False), "T-02": (7.7, .89, True, True), "T-03": (5.3, .01, False, True),
          "T-04": (8.6, .15, False, False), "T-05": (5.1, .12, False, True)}
def tingkat(c, e, kev, luar):
    return 1 if kev else 2 if e >= .10 or (c >= 9 and luar) else 3 if c >= 7 else 4
urut = sorted(temuan, key=lambda t: (tingkat(*temuan[t]), -temuan[t][1], -temuan[t][0]))
print("  ".join(f"{i}. {t} (tingkat {tingkat(*temuan[t])})" for i, t in enumerate(urut, 1)))`,
      keluaran: '1. T-02 (tingkat 1)  2. T-01 (tingkat 2)  3. T-04 (tingkat 2)  4. T-05 (tingkat 2)  5. T-03 (tingkat 4)',
      catatan: `T-01 naik ke **posisi 2**, dari posisi 4.

**Tidak ada yang berubah pada celahnya.** Yang berubah adalah keadaan di luar: mungkin baru saja ada eksploit yang dipublikasikan. Karena EPSS diperbarui setiap hari, urutan pekan lalu bisa sudah salah hari ini. Jadwalkan penghitungan ulangnya.`
    },
    {
      petunjuk: 'KEV meminta bukti **eksploitasi**. Apa yang dibuktikan oleh PoC, dan apa yang dibuktikan oleh pemindaian?',
      jawab: `Syarat KEV ada tiga: punya CVE ID, ada bukti eksploitasi aktif, dan ada langkah perbaikan yang jelas. K2 dan K4 gagal di syarat kedua.

- **K2, PoC di GitHub:** membuktikan celahnya **bisa** dieksploitasi. Belum membuktikan ada yang melakukannya kepada orang lain.
- **K4, pemindaian massal:** membuktikan ada yang **mencari**. Mengetuk pintu belum sama dengan masuk.

**Bandingkan dengan K3**, percobaan eksploitasi ke honeypot, yang dihitung. Di situ penyerangnya sudah benar-benar mengirim serangannya, walaupun sasarannya umpan.

**Jangan salah membaca:** "tidak ada di KEV" tidak berarti aman. K2 mungkin masuk KEV pekan depan. Di situlah EPSS berguna, karena ia memperkirakan yang belum terjadi.`
    },
    {
      petunjuk: 'Rata-rata dari 2, 5, 9, 30, 14. Lalu urutkan untuk mediannya.',
      bahasa: 'python',
      kode: `from statistics import mean, median
for nama, hari in (("semula", [2, 5, 9, 30, 44]), ("T-15 = 14", [2, 5, 9, 30, 14])):
    print(f"{nama:<10} MTTR {mean(hari):g} hari, median {median(hari):g} hari")
print("SLA Critical 15 hari: 14 <= 15 ->", 14 <= 15)`,
      keluaran: `semula     MTTR 18 hari, median 9 hari
T-15 = 14  MTTR 12 hari, median 9 hari
SLA Critical 15 hari: 14 <= 15 -> True`,
      catatan: `**MTTR turun dari 18 menjadi 12 hari. Mediannya tetap 9.** Kepatuhannya naik dari 4/5 menjadi 5/5.

**Yang berubah dari kesimpulannya:** semula rata-ratanya dua kali median, tanda ada satu temuan yang sangat terlambat. Sekarang keduanya lebih dekat.

**Median tidak melihat perbaikan itu sama sekali**, padahal yang diperbaiki adalah celah Critical. Karena itu laporkan keduanya, dan sebut satu per satu yang melewati SLA. Celah Critical yang terbuka 44 hari tidak boleh tersembunyi di balik median yang bagus.`
    },
    {
      petunjuk: 'Hanya mesin milikmu, di jaringan Host-Only. Isi EPSS dan KEV dari situs resminya pada hari itu.',
      jawab: `**Langkahnya:**

1. Pindai mesin labnya: \`nmap -sV --script vuln 192.168.56.101\`
2. Catat nomor CVE yang muncul. Buang yang hanya menebak dari nomor versi dan belum diperiksa
3. Cari EPSS di first.org dan KEV di cisa.gov, lalu **catat tanggalnya**
4. Urutkan dengan \`tingkat()\` dari contoh kode`,
      bahasa: 'python',
      kode: `# contoh isian; angkanya karangan, ganti dengan temuan dan nilai pada hari kamu memeriksa
temuan = [("layanan berkas, versi sangat lama", 9.8, .93, True), ("server web, modul usang", 7.5, .21, False), ("SSH, algoritma lemah", 5.3, .02, False)]
menghadap_internet = False
tingkat = lambda c, e, kev: 1 if kev else 2 if e >= .10 or (c >= 9 and menghadap_internet) else 3 if c >= 7 else 4
for n, c, e, k in sorted(temuan, key=lambda t: (tingkat(*t[1:]), -t[2])):
    print(f"tingkat {tingkat(c, e, k)}  {n}")`,
      keluaran: `tingkat 1  layanan berkas, versi sangat lama
tingkat 2  server web, modul usang
tingkat 4  SSH, algoritma lemah`,
      catatan: `**Yang sering ditemukan di mesin latihan:** hampir semuanya tingkat 1, karena mesinnya memang dibuat rentan. Itu wajar, dan bukan gambaran jaringan sungguhan.

**Jangan memindai mesin yang bukan milikmu**, termasuk jaringan kampus. Pemindaian kerentanan mengirim permintaan yang bisa membuat layanan berhenti.`
    }
  ]
});

TOPICS.push({
  id: 'kaminfo-recon',
  judul: 'Footprinting, Scanning & Metodologi Pentest',
  kategori: 'kaminfo',
  tag: ['footprinting', 'reconnaissance', 'Nmap', 'port scanning', 'RDAP', 'Certificate Transparency', 'NIST SP 800-115', 'PTES', 'Rules of Engagement'],
  ringkas: 'Tahap pertama uji penetrasi: mengumpulkan informasi secara pasif, memindai secara aktif dalam batas izin, membaca status port dengan benar, dan memetakan pekerjaan ke fase metodologi standar.',

  fungsi: `**Mengenali permukaan serangan sebuah sistem secara sah dan terdokumentasi, sebagai dasar uji penetrasi.**

Terpakai di:

- **Slide footprinting dan scanning Keamanan Informasi** — pasif vs aktif, jenis scanning, dan alatnya
- **Tugas OSINT dengan SpiderFoot** — modul pasif dan aktif, Certificate Transparency, SPF/DKIM/DMARC
- **Dokumen metodologi pentest di lab** — Nmap, whatweb, gobuster, nikto, sampai eskalasi hak akses
- **Pekerjaan pentester dan red team** — setiap pengujian diawali Rules of Engagement dan diakhiri laporan

**Batas hukum.** Semua teknik aktif di halaman ini hanya boleh dipakai pada **lab sendiri** atau sistem dengan **izin tertulis** dari pemiliknya. Di Indonesia, akses ilegal ke sistem elektronik sejak 2 Januari 2026 dipidana menurut KUHP baru (UU 1/2023), yang mengambil alih sebagian pasal pidana dari UU ITE. Niat belajar bukan pembenaran.`,

  feynman: {
    inti: `Sebelum menguji sebuah gedung, penguji mengumpulkan informasi lebih dulu.

**Footprinting pasif** itu seperti membaca papan nama, buku telepon, dan berita tentang gedung itu dari rumah. Gedungnya tidak tahu sedang dipelajari. **Scanning aktif** itu mendatangi gedung dan mengetuk setiap pintu: kini penghuninya bisa melihatmu.

Hasil ketukan ada tiga macam. Pintu dibuka (**open**). Ada jawaban "tidak ada orang di sini" (**closed**). Atau tidak ada jawaban sama sekali, karena satpam menahan ketukanmu sebelum sampai ke pintu (**filtered**).

Semua itu hanya boleh dilakukan dengan **surat izin** yang jelas: gedung mana, pintu mana, kapan, dan sejauh apa. Tanpa surat itu, penguji dan pencuri sedang melakukan hal yang sama.`,
    istilah: [
      { awam: 'membaca papan nama dan berita dari rumah', teknis: 'footprinting pasif, OSINT' },
      { awam: 'mengetuk setiap pintu', teknis: 'port scanning aktif' },
      { awam: 'pintu dibuka', teknis: 'open' },
      { awam: 'jawaban "tidak ada orang"', teknis: 'closed (dibalas RST)' },
      { awam: 'tidak ada jawaban sama sekali', teknis: 'filtered (ditahan firewall)' },
      { awam: 'buku tamu sertifikat yang terbuka untuk umum', teknis: 'log Certificate Transparency' },
      { awam: 'surat izin', teknis: 'Rules of Engagement' }
    ],
    uji: [
      'Kenapa log Certificate Transparency bisa membocorkan nama subdomain?',
      'Apa beda port closed dan filtered, dan apa artinya bagi penguji?',
      'Kenapa pemindaian aktif tanpa izin tetap bermasalah walaupun tidak ada yang dirusak?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun ruang lingkup, membedakan recon pasif dan aktif, membaca hasil Nmap tanpa salah tafsir, dan memetakan langkah pengujian ke NIST SP 800-115 dan PTES.',
    alat: ['VirtualBox atau VMware dengan jaringan Host-Only', 'Kali Linux dan mesin target sengaja rentan (misalnya Metasploitable atau DVWA)', 'Nmap', 'Python 3'],
    langkah: [
      { judul: 'Tulis Rules of Engagement',
        isi: `RoE memuat ruang lingkup (alamat dan domain), yang **dikecualikan**, jadwal, teknik yang boleh dan tidak boleh, kontak darurat, dan tanda tangan pemilik sistem. NIST SP 800-115 memberi templatnya di lampiran.

Tanpa RoE yang ditandatangani, tidak ada pengujian.` },
      { judul: 'Siapkan lab yang terisolasi',
        isi: `Pakai jaringan **Host-Only** di mesin virtual, supaya pemindaian dan serangan tidak bocor ke jaringan kampus atau internet.` },
      { judul: 'Kumpulkan informasi pasif',
        isi: `Pasif berarti tidak berinteraksi langsung dengan target: data pendaftaran domain lewat **RDAP**, subdomain dari log **Certificate Transparency** (misalnya crt.sh), mesin pencari, dan arsip web.

Sejak 28 Januari 2025, RDAP menggantikan WHOIS sebagai sumber resmi data pendaftaran domain gTLD.` },
      { judul: 'Pindai secara aktif',
        isi: `Mulai dari menemukan host hidup (\`nmap -sn\`), lalu port dan versi layanan (\`nmap -sC -sV -p-\`). SYN scan (\`-sS\`) butuh hak root.

Jangan lupa **UDP** (\`-sU\`): DNS, SNMP, dan TFTP berjalan di sana.` },
      { judul: 'Baca status port dengan benar',
        isi: `**filtered** berarti status tidak diketahui, bukan tertutup. Tulis di laporan apa adanya.` },
      { judul: 'Petakan dan laporkan',
        isi: `Petakan setiap langkah ke fase metodologi, catat waktu dan perintahnya, lalu tulis temuan beserta rekomendasi.` }
    ],
    cek: [
      'RoE ditandatangani, dan setiap sasaran dicek terhadap ruang lingkupnya',
      'Kegiatan pasif dan aktif dibedakan di laporan',
      'Status filtered dan open|filtered tidak ditulis sebagai tertutup',
      'Setiap langkah dipetakan ke fase metodologi'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — status port adalah pandangan dari titik pemindai',

  konsep: `
**Footprinting pasif dan aktif**

| | Pasif | Aktif |
|---|---|---|
| Interaksi dengan target | tidak ada | langsung |
| Contoh | RDAP, crt.sh, dorking, arsip web | ping sweep, port scan, brute-force DNS |
| Terdeteksi target | hampir tidak | bisa memicu IDS |

Certificate Transparency adalah log publik yang hanya bisa ditambah (RFC 9162). Tujuannya membantu pemilik domain mendeteksi sertifikat yang salah terbit. Efek sampingnya, setiap nama subdomain yang pernah diberi sertifikat ikut tercatat dan bisa dicari siapa saja.

**Enam status port Nmap**

| Status | Artinya |
|---|---|
| open | ada aplikasi yang menerima koneksi |
| closed | port terjangkau, tetapi tidak ada aplikasi |
| filtered | probe terblokir; status tidak bisa ditentukan |
| unfiltered | terjangkau, tetapi open atau closed tidak jelas (hanya dari ACK scan) |

Dua status lainnya muncul saat Nmap tidak bisa memilih di antara dua kemungkinan:

- **open|filtered** — tidak ada jawaban, dari UDP, FIN, NULL, atau Xmas scan
- **closed|filtered** — hanya dari idle scan

**NIST SP 800-115**

Panduan uji keamanan teknis dari NIST (2008). Uji penetrasi dibagi empat fase:

1. **Planning** — aturan, persetujuan manajemen, tujuan; belum ada pengujian
2. **Discovery** — pengumpulan informasi, pemindaian, analisis kerentanan
3. **Attack** — eksploitasi untuk membuktikan kerentanan; bisa kembali ke Discovery setelah mendapat akses baru
4. **Reporting** — berjalan bersamaan dengan fase lainnya

**PTES**

Penetration Testing Execution Standard punya tujuh bagian: Pre-engagement Interactions, Intelligence Gathering, Threat Modeling, Vulnerability Analysis, Exploitation, Post Exploitation, dan Reporting.

**Penilaian kerentanan dan uji penetrasi**

Penilaian kerentanan memeriksa **kemungkinan** adanya kerentanan. Uji penetrasi **membuktikannya** dengan eksploitasi.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# RESPONS -> STATUS (sebagian, dari dokumentasi Nmap)
#
# SYN scan (-sS)
#   SYN/ACK                 -> open
#   RST                     -> closed
#   diam / ICMP unreachable -> filtered
#
# UDP scan (-sU)
#   balasan UDP             -> open
#   ICMP port unreachable   -> closed
#   ICMP unreachable lain   -> filtered
#   diam                    -> open|filtered
#
# ACK scan (-sA)
#   RST                     -> unfiltered
#   diam / ICMP unreachable -> filtered
`,
      penjelasan: `
Nmap tidak "melihat" port. Ia mengirim paket, lalu menyimpulkan dari **jawaban yang kembali**, atau dari tidak adanya jawaban.

**Port 23 closed** artinya host menjawab dengan RST. Host itu hidup dan bisa dijangkau, hanya tidak ada layanan Telnet. **Port 445 filtered** artinya tidak ada jawaban sama sekali, mungkin karena firewall membuang paketnya. Nmap tidak tahu apakah di baliknya ada layanan atau tidak. Menulis "445 tertutup" di laporan adalah **kesimpulan yang salah**.

UDP lebih sulit lagi. Banyak layanan UDP tidak menjawab paket yang tidak mereka pahami, sehingga diam bisa berarti open atau filtered. Itulah status **open|filtered** pada port 161 (SNMP).

ACK scan tidak pernah menghasilkan open. Kegunaannya memetakan **aturan firewall**: port yang menjawab RST tidak difilter, walaupun mungkin tidak ada layanannya.

Semua status ini adalah pandangan **dari titik pemindai**. Port yang filtered dari internet bisa saja open dari jaringan internal.
`
    }
  ],

  kode: {
    python: String.raw`# Footprinting, scanning & metodologi pentest -- Python murni.
# Tidak ada paket yang dikirim: perilaku Nmap DIMODELKAN.
# Alamat memakai blok dokumentasi RFC 5737 dan jaringan lab privat.
import ipaddress

# ---------- 1. Ruang lingkup (Rules of Engagement) ----------
LINGKUP = [ipaddress.ip_network("10.10.0.0/24"),
           ipaddress.ip_network("192.0.2.16/28")]
DIKECUALIKAN = [ipaddress.ip_address("10.10.0.1")]   # router produksi
SASARAN = ["10.10.0.5", "10.10.0.1", "192.0.2.20",
           "192.0.2.40", "198.51.100.7"]

print("--- 1. cek ruang lingkup sebelum memindai ---")
boleh = []
for s in SASARAN:
    ip = ipaddress.ip_address(s)
    if ip in DIKECUALIKAN:
        ket = "DILARANG (dikecualikan di RoE)"
    elif any(ip in n for n in LINGKUP):
        ket = "boleh"
        boleh.append(s)
    else:
        ket = "DI LUAR LINGKUP"
    print("  " + s.ljust(14) + ket)
print("  dipindai: " + str(len(boleh)) + " dari " + str(len(SASARAN)))

# ---------- 2. Pasif atau aktif? ----------
KEGIATAN = [
    ("cari RDAP/WHOIS domain", "registri", "pasif"),
    ("cari subdomain di log CT (crt.sh)", "log CT", "pasif"),
    ("Google dorking site:", "mesin cari", "pasif"),
    ("lihat arsip web lama", "arsip web", "pasif"),
    ("brute-force subdomain ke DNS target", "target", "aktif"),
    ("ping sweep", "target", "aktif"),
    ("port scan + deteksi versi", "target", "aktif"),
]
print("")
print("--- 2. footprinting: siapa yang disentuh? ---")
for keg, disentuh, jenis in KEGIATAN:
    print("  " + keg.ljust(37) + disentuh.ljust(11) + jenis)


# ---------- 3. Status port menurut jenis scan ----------
def status(scan, respons):
    if scan == "SYN":
        return {"SYN/ACK": "open", "RST": "closed"}.get(respons, "filtered")
    if scan == "ACK":
        return "unfiltered" if respons == "RST" else "filtered"
    if scan == "UDP":
        if respons == "UDP":
            return "open"
        if respons == "ICMP port unreachable":
            return "closed"
        if respons == "tidak ada":
            return "open|filtered"
        return "filtered"


PROBE = [("SYN", 22, "SYN/ACK"), ("SYN", 23, "RST"),
         ("SYN", 445, "tidak ada"), ("SYN", 3389, "ICMP admin prohibited"),
         ("ACK", 445, "tidak ada"), ("ACK", 80, "RST"),
         ("UDP", 53, "UDP"), ("UDP", 161, "tidak ada"),
         ("UDP", 69, "ICMP port unreachable")]
print("")
print("--- 3. respons -> status port (model Nmap) ---")
for scan, port, resp in PROBE:
    print("  " + scan.ljust(4) + str(port).rjust(5) + "  "
          + resp.ljust(22) + "-> " + status(scan, resp))

# ---------- 4. Menulis hasil dengan benar ----------
ARTI = {"open": "ada layanan yang menerima koneksi",
        "closed": "host menjawab, tetapi tidak ada layanan",
        "filtered": "terblokir filter; status TIDAK diketahui",
        "open|filtered": "tidak ada jawaban; bisa open, bisa filtered"}
print("")
print("--- 4. kalimat laporan ---")
for scan, port, resp in PROBE:
    st = status(scan, resp)
    if scan != "ACK" and port in (22, 23, 445, 161):
        print("  " + str(port).rjust(3) + "/" + ("udp" if scan == "UDP"
              else "tcp") + "  " + st.ljust(14) + ARTI[st])

# ---------- 5. Langkah lab dipetakan ke fase standar ----------
LANGKAH = [
    ("RoE + izin tertulis + lab terisolasi", "Planning", "Pre-engagement"),
    ("nmap -sn, lalu -sC -sV -p-", "Discovery", "Intelligence"),
    ("nikto, cocokkan versi ke CVE", "Discovery", "Vuln. Analysis"),
    ("SQLi bypass login, unggah web shell", "Attack", "Exploitation"),
    ("panen kredensial, sudo ke root", "Attack", "Post Exploit."),
    ("temuan + rekomendasi", "Reporting", "Reporting"),
]
print("")
print("--- 5. NIST SP 800-115 vs PTES ---")
print("  " + "langkah di lab".ljust(37) + "800-115".ljust(11) + "PTES")
for l, nist, ptes in LANGKAH:
    print("  " + l.ljust(37) + nist.ljust(11) + ptes)
print("  bagian PTES yang tidak muncul: Threat Modeling")`
  },

  output: `--- 1. cek ruang lingkup sebelum memindai ---
  10.10.0.5     boleh
  10.10.0.1     DILARANG (dikecualikan di RoE)
  192.0.2.20    boleh
  192.0.2.40    DI LUAR LINGKUP
  198.51.100.7  DI LUAR LINGKUP
  dipindai: 2 dari 5

--- 2. footprinting: siapa yang disentuh? ---
  cari RDAP/WHOIS domain               registri   pasif
  cari subdomain di log CT (crt.sh)    log CT     pasif
  Google dorking site:                 mesin cari pasif
  lihat arsip web lama                 arsip web  pasif
  brute-force subdomain ke DNS target  target     aktif
  ping sweep                           target     aktif
  port scan + deteksi versi            target     aktif

--- 3. respons -> status port (model Nmap) ---
  SYN    22  SYN/ACK               -> open
  SYN    23  RST                   -> closed
  SYN   445  tidak ada             -> filtered
  SYN  3389  ICMP admin prohibited -> filtered
  ACK   445  tidak ada             -> filtered
  ACK    80  RST                   -> unfiltered
  UDP    53  UDP                   -> open
  UDP   161  tidak ada             -> open|filtered
  UDP    69  ICMP port unreachable -> closed

--- 4. kalimat laporan ---
   22/tcp  open          ada layanan yang menerima koneksi
   23/tcp  closed        host menjawab, tetapi tidak ada layanan
  445/tcp  filtered      terblokir filter; status TIDAK diketahui
  161/udp  open|filtered tidak ada jawaban; bisa open, bisa filtered

--- 5. NIST SP 800-115 vs PTES ---
  langkah di lab                       800-115    PTES
  RoE + izin tertulis + lab terisolasi Planning   Pre-engagement
  nmap -sn, lalu -sC -sV -p-           Discovery  Intelligence
  nikto, cocokkan versi ke CVE         Discovery  Vuln. Analysis
  SQLi bypass login, unggah web shell  Attack     Exploitation
  panen kredensial, sudo ke root       Attack     Post Exploit.
  temuan + rekomendasi                 Reporting  Reporting
  bagian PTES yang tidak muncul: Threat Modeling`,

  proyek: [
    {
      nama: 'Laporan footprinting OSINT (SpiderFoot)',
      isi: `Sasarannya aplikasi web sebuah program studi (nama dan alamatnya tidak dicantumkan di sini), dan seluruh kegiatannya pasif: tanpa login, tanpa pemindaian port agresif, tanpa eksploitasi. Satu sesi pemindaian menghasilkan 781 temuan, 254 di antaranya unik.

Dua temuan paling layak dipelajari. Beberapa alamat IP **privat** ikut terlihat dari luar karena dipublikasikan sebagai catatan A di DNS publik. Log Certificate Transparency membuka nama subdomain seperti \`dev\` dan \`backup\`, yang dengan sendirinya membocorkan fungsinya. Laporan itu menegaskan bahwa keduanya informasi yang terekspos, bukan bukti sistem sudah ditembus.`
    },
    {
      nama: 'Laporan metodologi pentest web server (lab sendiri)',
      isi: `Semuanya dilakukan di mesin virtual sendiri pada jaringan Host-Only. Karena target memakai DHCP, langkah pertama adalah \`nmap -sn\` ke subnet lab; di jaringan lokal yang sama nmap memakai ARP, sehingga hasilnya akurat. Alamat gateway, server DHCP VirtualBox, dan Kali sendiri dicoret, sisanya target. Lalu \`nmap -sC -sV -p-\` untuk semua port beserta versi layanannya, disusul \`whatweb\`, \`gobuster\`, dan \`nikto\` untuk aplikasi webnya.

Urutan itu cocok dengan fase metodologi di topik ini: penemuan host, enumerasi, baru eksploitasi.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memindai tanpa izin tertulis atau di luar ruang lingkup.',
      kenapa: 'Pemindaian tanpa izin bisa dianggap percobaan akses ilegal. Di contoh kode, router produksi dikecualikan dan dua alamat berada di luar lingkup, sehingga hanya 2 dari 5 sasaran yang boleh dipindai.',
      benar: 'Cek setiap sasaran terhadap RoE sebelum memindai, dan catat yang dikecualikan.'
    },
    {
      salah: 'Menulis "filtered" sebagai tertutup.',
      kenapa: 'filtered berarti probe terblokir dan statusnya tidak diketahui. Layanan bisa saja berjalan di balik filter.',
      benar: 'Tulis "tidak dapat ditentukan (filtered)", dan bila perlu uji dari titik lain atau dengan jenis scan lain.'
    },
    {
      salah: 'Menganggap semua recon "pasif" pasti aman dan tidak terdeteksi.',
      kenapa: 'Brute-force subdomain ke server DNS target dan modul aktif alat OSINT berinteraksi langsung dengan target.',
      benar: 'Klasifikasikan setiap kegiatan menurut siapa yang disentuh, seperti bagian 2 contoh kode.'
    },
    {
      salah: 'Lupa memindai UDP.',
      kenapa: 'DNS, SNMP, dan TFTP berjalan di UDP, dan SNMP dengan community string bawaan sering membocorkan konfigurasi.',
      benar: 'Tambahkan \`-sU\` untuk port UDP penting, dan terima bahwa hasilnya sering open|filtered.'
    },
    {
      salah: 'Menjalankan \`nmap -sS\` tanpa hak root.',
      kenapa: 'SYN scan butuh raw socket. Tanpa hak root, Nmap memakai connect scan, yang lebih lambat dan lebih mudah tercatat di log target.',
      benar: 'Jalankan dengan sudo di lab, atau sadari bahwa hasilnya berasal dari connect scan.'
    },
    {
      salah: 'Mengandalkan WHOIS saja untuk domain gTLD.',
      kenapa: 'Sejak 28 Januari 2025, RDAP menjadi sumber resmi data pendaftaran domain gTLD, menggantikan WHOIS.',
      benar: 'Pakai RDAP, misalnya lewat lookup.icann.org, dan catat sumbernya di laporan.'
    }
  ],

  analogi: `Bayangkan **petugas yang diminta menilai keamanan sebuah gedung kantor**.

**RoE** adalah surat tugas dari pemilik gedung: gedung mana yang boleh diperiksa, lantai mana yang dilarang (ruang server produksi), dan jam berapa boleh datang. Tanpa surat itu, petugas yang mencoba-coba pintu sama saja dengan pencuri.

**Footprinting pasif** adalah mempelajari gedung dari luar tanpa menyentuhnya: denah di arsip kota, foto lama, iklan lowongan yang menyebut sistem keamanannya.

**Scanning aktif** adalah mendatangi gedung dan mengetuk setiap pintu. Pintu yang dibuka orang dari dalam adalah **open**. Pintu yang dijawab "tidak ada siapa-siapa di sini" adalah **closed**. Pintu yang dijaga satpam sehingga ketukanmu tidak pernah sampai adalah **filtered**: kamu tidak tahu ada orang di baliknya atau tidak.

Menulis "pintu yang dijaga satpam itu kosong" di laporan adalah kesalahan, karena kamu tidak pernah melihat isinya.`,

  latihan: [
    'Sebutkan isi minimal Rules of Engagement sebuah uji penetrasi.',
    'Klasifikasikan kegiatan berikut sebagai pasif atau aktif: mencari di crt.sh, traceroute ke server target, membaca lowongan kerja target, dan brute-force direktori web dengan gobuster.',
    'Jelaskan perbedaan closed dan filtered, dan kenapa keduanya tidak boleh ditulis sama di laporan.',
    'Kenapa ACK scan tidak pernah menghasilkan status open? Untuk apa ia dipakai?',
    'Ubah ruang lingkup di contoh kode menjadi 192.0.2.32/27. Sasaran mana yang sekarang boleh dipindai?',
    'Sebutkan empat fase NIST SP 800-115 dan tujuh bagian PTES, lalu tunjukkan bagian PTES yang tidak punya padanan langsung.',
    'Di lab Host-Only, jalankan nmap -sS dan nmap -sT ke mesin target. Bandingkan hasil dan jejaknya di log target.',
    'Cari subdomain sebuah domain milikmu sendiri di crt.sh. Adakah subdomain yang tidak kamu sangka tercatat?'
  ],
  kunci: [
    {
      petunjuk: 'Apa, kapan, sejauh mana, siapa yang ditelepon kalau ada yang rusak?',
      jawab: `**Isi minimal Rules of Engagement:**

1. **Ruang lingkup:** alamat IP, domain, dan aplikasi yang boleh diuji
2. **Yang dikecualikan:** misalnya router produksi, dan layanan milik pihak ketiga
3. **Waktu:** tanggal dan jam pengujian
4. **Cara yang dilarang:** biasanya DoS dan rekayasa sosial, kecuali disebut
5. **Kontak darurat** di kedua pihak, yang bisa dihubungi selama pengujian
6. **Penanganan data:** apa yang dilakukan kalau menemukan data pribadi, dan kapan salinannya dihapus
7. **Tanda tangan** pihak yang memang berwenang memberi izin

**Nomor 7 paling sering keliru.** Izin dari teman yang mengelola situsnya belum cukup kalau peladennya milik penyedia hosting. Tanpa izin yang sah, pengujian yang sama persis menjadi pelanggaran hukum.`
    },
    {
      petunjuk: 'Apakah ada paket yang sampai ke mesin target?',
      jawab: `| Kegiatan | Jenis | Alasannya |
|---|---|---|
| Mencari di crt.sh | **pasif** | yang disentuh log sertifikat, bukan target |
| Traceroute ke server target | **aktif** | paketnya sampai ke target dan perangkat di depannya |
| Membaca lowongan kerja target | **pasif**, selama dibaca di situs lowongan | tidak ada yang dikirim ke target |
| Brute-force direktori dengan gobuster | **aktif** | ribuan permintaan ke peladen web, dan terlihat jelas di log |

**Yang di tengah-tengah:** membuka situs target dengan peramban. Secara teknis itu aktif, tetapi tidak bisa dibedakan dari pengunjung biasa.

Lowongan kerja ternyata sangat banyak bicara. "Dicari admin yang menguasai FortiGate dan Oracle 12c" memberi tahu dua produk sekaligus versinya.`
    },
    {
      petunjuk: 'Yang satu mendapat jawaban "tidak ada". Yang lain tidak mendapat jawaban.',
      jawab: `- **closed:** targetnya **menjawab** dengan RST. Portnya terjangkau, dan tidak ada layanan di sana.
- **filtered:** **tidak ada jawaban**, atau ditolak firewall. Nmap tidak tahu apakah di baliknya ada layanan.

**Kenapa tidak boleh ditulis sama:** "closed" adalah pernyataan tentang target. "Filtered" adalah pernyataan tentang **keterbatasan pengujian**.

Kalau laporanmu berkata port 445 tertutup, padahal yang benar terblokir dari tempatmu menguji, pembacanya mengira layanan itu tidak ada. Bisa jadi layanannya hidup, dan terbuka lebar bagi siapa pun di jaringan dalam.

**Kalimat yang benar:** "Dari jaringan tamu, port 445 terblokir. Statusnya dari jaringan dalam **belum diuji**."`
    },
    {
      petunjuk: 'Apa jawaban host terhadap paket ACK yang tidak dikenalnya, pada port yang terbuka dan pada port yang tertutup?',
      jawab: `Paket ACK berarti "aku melanjutkan percakapan kita". Host yang tidak merasa punya percakapan itu menjawab **RST**, dan jawabannya **sama** untuk port yang terbuka maupun yang tertutup. Jadi dari jawabannya tidak bisa diketahui mana yang terbuka.

| Jawaban | Status |
|---|---|
| RST | **unfiltered**: paketnya sampai |
| tidak ada, atau ICMP ditolak | **filtered** |

**Gunanya memetakan firewall**, bukan mencari layanan. Bandingkan dengan SYN scan:

- SYN \`filtered\` dan ACK \`unfiltered\` → firewallnya sederhana, hanya memblokir sambungan baru
- keduanya \`filtered\` → firewallnya **stateful**, dan tahu bahwa ACK itu tidak punya percakapan`
    },
    {
      petunjuk: '/27 berisi 32 alamat: dari .32 sampai .63.',
      bahasa: 'python',
      kode: `from ipaddress import ip_address, ip_network
lingkup = [ip_network("10.10.0.0/24"), ip_network("192.0.2.32/27")]
kecuali = {ip_address("10.10.0.1")}
print("192.0.2.32/27 =", lingkup[1][0], "sampai", lingkup[1][-1])
for s in ("10.10.0.5", "10.10.0.1", "192.0.2.20", "192.0.2.40", "198.51.100.7"):
    ip = ip_address(s)
    print(f"{s:<14}", "DILARANG" if ip in kecuali else "boleh" if any(ip in n for n in lingkup) else "di luar lingkup")`,
      keluaran: `192.0.2.32/27 = 192.0.2.32 sampai 192.0.2.63
10.10.0.5      boleh
10.10.0.1      DILARANG
192.0.2.20     di luar lingkup
192.0.2.40     boleh
198.51.100.7   di luar lingkup`,
      catatan: `Yang boleh sekarang **10.10.0.5** dan **192.0.2.40**. Sebaliknya, 192.0.2.20 yang tadinya boleh menjadi di luar lingkup.

**Salah ketik satu angka di awalan** menukar dua mesin itu, dan salah satunya mungkin milik orang lain. Karena itu ruang lingkup diperiksa oleh program sebelum pemindaian dimulai, bukan dengan mata.`
    },
    {
      petunjuk: 'NIST: rencana, temukan, serang, laporkan. PTES memecahnya menjadi tujuh.',
      jawab: `**NIST SP 800-115:** Planning, Discovery, Attack, Reporting.

| PTES | Padanannya di NIST |
|---|---|
| Pre-engagement Interactions | Planning |
| Intelligence Gathering | Discovery |
| **Threat Modeling** | **tidak ada padanan langsung** |
| Vulnerability Analysis | Discovery |
| Exploitation | Attack |
| Post Exploitation | Attack |
| Reporting | Reporting |

**Threat Modeling** bertanya "siapa yang akan menyerang organisasi ini, dan apa yang diincarnya?". Tanpa itu, penguji cenderung mengejar celah yang menarik secara teknis, padahal yang penting bagi organisasinya mungkin data yang ada di tempat lain.

Di NIST, pertanyaan itu sebagian terjawab di Planning, saat tujuannya ditetapkan. Hanya saja tidak menjadi langkah tersendiri.`
    },
    {
      petunjuk: 'Yang satu menyelesaikan jabat tangan, yang lain tidak. Log mana yang mencatat masing-masing?',
      jawab: `| | \`nmap -sS\` | \`nmap -sT\` |
|---|---|---|
| Nama | SYN scan, setengah terbuka | connect scan |
| Hak yang dibutuhkan | root atau administrator | pengguna biasa |
| Pada port terbuka | SYN, SYN/ACK, lalu **RST** | SYN, SYN/ACK, **ACK**, lalu ditutup |
| Daftar port yang ditemukan | sama | sama |
| Log aplikasi (SSH, web) | biasanya **tidak ada** jejak | **ada**: sambungan masuk yang langsung putus |
| Log firewall atau IDS | ada | ada |

**Cara melihatnya sendiri** di mesin target: \`sudo tail -f /var/log/auth.log\` untuk SSH, dan \`sudo tcpdump -n host <alamat penyerang>\` untuk paketnya.

**SYN scan sering disebut "siluman".** Itu hanya benar bagi aplikasinya, yang tidak pernah diberi tahu sistem operasi. Bagi IDS, ribuan SYN ke port yang berbeda justru sangat mencolok.`
    },
    {
      petunjuk: `Buka crt.sh, isi \`%.namadomainmu\`. Kalau belum punya domain, amati domain proyek sumber terbuka yang memang terbuka.`,
      jawab: `**Yang biasanya mengejutkan:**

- \`uji.\`, \`staging.\`, atau \`lama.\` yang peladennya sudah lupa dimatikan
- nama layanan dalam, misalnya \`jenkins.\` atau \`phpmyadmin.\`, karena sertifikatnya dibuat otomatis
- nama proyek yang belum diumumkan

**Kenapa semuanya tercatat:** peramban besar menolak sertifikat yang tidak tercatat di log publik, jadi otoritas sertifikat mencatat semuanya. Log itu hanya bisa ditambah.

**Yang dilakukan setelahnya:**

1. Untuk setiap nama, periksa apakah masih hidup dan masih dibutuhkan
2. Matikan yang tidak. **Menghapus catatannya tidak mungkin**, dan tidak perlu
3. Untuk nama yang harus rahasia, pakai sertifikat wildcard (\`*.contoh.id\`) atau otoritas sertifikat dalam

Log yang sama juga berguna untuk bertahan: berlangganan peringatan kalau ada yang menerbitkan sertifikat atas nama domainmu.`
    }
  ]
});

TOPICS.push({
  id: 'kaminfo-owasp',
  judul: 'OWASP Top 10:2025 & Serangan Web Lanjutan',
  kategori: 'kaminfo',
  tag: ['OWASP Top 10', 'OWASP 2025', 'IDOR', 'broken access control', 'SSRF', 'command injection', 'file upload', 'fail-open'],
  ringkas: 'Daftar risiko aplikasi web edisi 2025, cara memetakan laporan lama yang masih memakai edisi 2021, dan lima kelemahan yang tidak dibahas di topik SQLi/XSS/CSRF.',

  fungsi: `**Memakai OWASP Top 10 edisi terbaru sebagai kerangka laporan, dan mengenali kelemahan web di luar tiga yang paling terkenal.**

Terpakai di:

- **Modul serangan web Keamanan Informasi** — bahan kuliah dan bootcamp masih memakai edisi 2021
- **Tugas simulasi serangan DVWA** — temuan perlu dipetakan ke kategori OWASP yang berlaku
- **Pengembangan aplikasi** — IDOR dan fail-open adalah kesalahan logika yang tidak ditangkap kompilator
- **Laporan pentest dan audit** — kategori OWASP adalah bahasa bersama antara penguji dan pengembang

SQL injection, XSS, CSRF, dan penyimpanan kata sandi sudah dibahas di **Keamanan Aplikasi Web** (Pemrograman Web II). Topik ini tidak mengulanginya.`,

  feynman: {
    inti: `OWASP Top 10 itu seperti **daftar penyakit paling umum** yang diterbitkan ulang setiap beberapa tahun. Penyakitnya kebanyakan sama, tetapi nomor urut dan pengelompokannya berubah, jadi laporan lama harus diterjemahkan ke edisi baru, bukan disalin nomornya.

Penyakit nomor satu, **broken access control**, seperti kartu kamar hotel yang ternyata bisa membuka kamar lain bila nomor di kartunya diganti. Hotel memeriksa bahwa kamu tamu, tetapi lupa memeriksa bahwa itu kamarmu.

**SSRF** itu menyuruh resepsionis mengambilkan barang dari gudang yang tidak boleh dimasuki tamu. Resepsionis punya akses, dan ia menurut saja.

**Mishandling of exceptional conditions** itu pintu darurat yang, saat alarm berbunyi, malah terbuka untuk semua orang: sistem yang gagal dalam keadaan terbuka, bukan tertutup.`,
    istilah: [
      { awam: 'daftar penyakit paling umum', teknis: 'OWASP Top 10' },
      { awam: 'kartu hotel yang membuka kamar lain', teknis: 'Broken Access Control (A01), misalnya IDOR' },
      { awam: 'menyuruh resepsionis ke gudang', teknis: 'SSRF, kini dilebur ke A01' },
      { awam: 'kunci cadangan di bawah keset', teknis: 'Security Misconfiguration (A02)' },
      { awam: 'bahan bangunan cacat dari pemasok', teknis: 'Software Supply Chain Failures (A03)' },
      { awam: 'perintah yang diselipkan ke dalam data', teknis: 'Injection (A05)' },
      { awam: 'pintu darurat yang terbuka saat alarm', teknis: 'fail open (A10)' }
    ],
    uji: [
      'Laporan lama menulis A03:2021 Injection. Di edisi 2025 ia nomor berapa, dan kenapa nomornya tidak boleh disalin begitu saja?',
      'Kenapa memeriksa "sudah login" tidak cukup untuk mencegah IDOR?',
      'Apa artinya sistem gagal dalam keadaan terbuka, dan kenapa itu berbahaya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyebut kategori OWASP Top 10:2025, memetakan temuan berlabel 2021, dan mengenali serta memperbaiki IDOR, SSRF, command injection, unggahan berkas yang lemah, dan fail-open.',
    alat: ['DVWA atau OWASP Juice Shop di lab sendiri', 'Burp Suite Community atau OWASP ZAP', 'Python 3'],
    langkah: [
      { judul: 'Pakai edisi yang berlaku',
        isi: `OWASP Top 10:2025 adalah edisi kedelapan. Laporan baru sebaiknya memakai nomor 2025. Kalau sumber yang dikutip masih memakai 2021, tulis nomor 2021-nya **dan** padanannya di 2025.` },
      { judul: 'Uji kontrol akses dengan dua akun',
        isi: `Masuk sebagai pengguna A, catat URL dan permintaan yang membuka data milik A, lalu ulangi permintaan itu dengan sesi pengguna B. Kalau data A tetap terbuka, itu **IDOR**.` },
      { judul: 'Periksa setiap fitur yang mengambil URL',
        isi: `Fitur pratinjau tautan, impor dari URL, dan webhook bisa disalahgunakan untuk membuat **server** mengakses alamat internal. Itu **SSRF**, yang di edisi 2025 masuk A01.` },
      { judul: 'Cari pemanggilan perintah sistem',
        isi: `Cari \`shell=True\`, \`os.system\`, \`exec\`, atau \`system()\` yang menerima masukan pengguna. Lebih baik lagi, ganti dengan fungsi pustaka.` },
      { judul: 'Periksa unggahan berkas',
        isi: `Ekstensi diperiksa dengan **daftar izin**, nama berkas diganti nama acak, dan berkas disimpan di luar folder web, supaya tidak bisa dijalankan sebagai skrip.` },
      { judul: 'Periksa apa yang terjadi saat galat',
        isi: `Untuk setiap pengecekan keamanan, tanyakan: kalau datanya hilang atau layanan pemeriksanya mati, apakah aksesnya **ditolak** atau **diizinkan**?` }
    ],
    cek: [
      'Laporan memakai nomor OWASP 2025, atau menyebut padanannya',
      'Setiap akses ke data dicek kepemilikannya di server',
      'Fitur pengambil URL memakai daftar izin, bukan daftar blokir',
      'Pengecekan keamanan gagal tertutup'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — lima kesalahan yang tidak terlihat dari luar',

  konsep: `
**Perubahan 2021 ke 2025**

Menurut halaman pengantar OWASP:

- **SSRF** tidak lagi berdiri sendiri; dilebur ke A01 Broken Access Control
- **A03 Software Supply Chain Failures** adalah perluasan A06:2021 Vulnerable and Outdated Components
- **A10 Mishandling of Exceptional Conditions** adalah kategori baru
- **Security Misconfiguration** naik dari #5 ke #2; Cryptographic Failures turun dari #2 ke #4; Injection turun dari #3 ke #5; Insecure Design turun dari #4 ke #6
- A07 dan A09 berganti nama menjadi **Authentication Failures** dan **Security Logging and Alerting Failures**

OWASP sendiri kini singkatan dari **Open Worldwide Application Security Project**.

**IDOR (A01)**

Insecure Direct Object Reference: server memakai ID dari permintaan tanpa memeriksa apakah data itu milik peminta. Perbaikannya selalu di server: periksa kepemilikan atau hak akses setiap kali data diambil. Menyembunyikan tombol di antarmuka tidak menghentikan siapa pun.

**SSRF (A01)**

Penyerang membuat server mengakses alamat yang tidak bisa dijangkau penyerang sendiri: layanan internal, panel admin di localhost, atau alamat metadata cloud. Daftar blokir mudah dikelabui, karena satu alamat bisa ditulis dalam banyak bentuk. Yang aman: **daftar izin** host tujuan, ditambah memblokir alamat internal setelah nama host diresolusi.

**Command injection (A05)**

Saat string dikirim ke shell, karakter seperti \`&\`, \`;\`, dan \`|\` menjadi operator. Pertahanan terbaik adalah tidak memanggil shell sama sekali: pakai fungsi pustaka, atau kirim perintah sebagai **daftar argumen** tanpa shell.

**Unggahan berkas**

Periksa **ekstensi terakhir** dengan daftar izin, jangan percaya header \`Content-Type\` dari peramban, ganti nama berkas, simpan di luar folder web, dan batasi ukurannya.

**Fail-open (A10)**

Kode yang mengizinkan akses ketika terjadi galat disebut **gagal terbuka**. Kode keamanan harus **gagal tertutup**: kalau ragu, tolak.

**Buffer overflow**

Di C dan C++, menulis melewati batas array tidak dicegah. Data yang kelebihan menimpa memori di sebelahnya, termasuk alamat kembali sebuah fungsi. Akibatnya bisa program mati, bisa juga jalannya dibelokkan.

Pencegahannya berlapis:

- **Di kode**: jangan pakai \`gets\`. Pakai \`fgets\` dan \`snprintf\`, dan selalu bawa ukuran penyangganya
- **Di compiler**: nilai penjaga di tumpukan (*stack canary*) yang diperiksa sebelum fungsi kembali
- **Di sistem operasi**: memori data tidak boleh dijalankan (NX/DEP), dan letaknya diacak (ASLR)
- **Di bahasa**: Rust, Java, dan Python memeriksa batasnya

Celah ini tidak termasuk OWASP Top 10, karena daftar itu untuk aplikasi web. Tetapi ia tetap penting di sistem operasi, peramban, dan perangkat tertanam.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# SATU ALAMAT, BANYAK TULISAN
#
#   127.0.0.1     bentuk biasa
#   2130706433    bilangan desimal 32-bit yang sama
#   [::1]         localhost versi IPv6
#   localhost     nama host
#
# Daftar blokir harus menebak SEMUA bentuk.
# Daftar izin hanya perlu tahu SATU host yang sah.
`,
      penjelasan: `
Bagian 4 keluaran memperlihatkan kenapa daftar blokir gagal untuk SSRF. Daftar blokir di contoh kode memuat \`127.0.0.1\`, \`localhost\`, dan alamat metadata cloud. Tetapi \`2130706433\` dan \`::1\` lolos, padahal keduanya juga menunjuk ke mesin itu sendiri. Program membuktikannya: 2130706433 sebagai alamat adalah 127.0.0.1.

Daftar izin membalik logikanya. Hanya \`api.mitra.example\` lewat HTTPS yang diterima, jadi semua bentuk alamat internal ditolak tanpa perlu ditebak satu per satu.

Pola yang sama muncul di bagian 6. Cek "apakah nama berkas memuat .jpg" meloloskan \`foto.jpg.php\`, yang di banyak konfigurasi server akan dijalankan sebagai PHP. Memeriksa **ekstensi terakhir** dengan daftar izin menolaknya. Daftar izin juga otomatis menolak \`.PHP\` dan \`.phtml\`, yang sering terlewat oleh daftar blokir \`.php\`.

Bagian 7 adalah kategori baru A10. Fungsi gagal-terbuka memberi izin menghapus kepada \`akun_hantu\`, akun yang tidak ada di data peran, hanya karena pencariannya menimbulkan galat. Satu baris \`return True\` di blok \`except\` sudah cukup untuk membuka celah.
`
    }
  ],

  kode: {
    python: String.raw`# OWASP Top 10:2025 dan serangan web di luar SQLi/XSS/CSRF.
# Python murni; semua "serangan" hanya dimodelkan, payload jinak.
import ipaddress
import shlex
from urllib.parse import urlsplit

# ---------- 1. Top 10:2025 dan asal-usulnya di 2021 ----------
TOP2025 = [
    ("A01", "Broken Access Control", "A01 (+ SSRF A10)"),
    ("A02", "Security Misconfiguration", "A05"),
    ("A03", "Software Supply Chain Failures", "A06 diperluas"),
    ("A04", "Cryptographic Failures", "A02"),
    ("A05", "Injection", "A03"),
    ("A06", "Insecure Design", "A04"),
    ("A07", "Authentication Failures", "A07"),
    ("A08", "Software or Data Integrity Failures", "A08"),
    ("A09", "Security Logging and Alerting Failures", "A09"),
    ("A10", "Mishandling of Exceptional Conditions", "baru"),
]
print("--- 1. OWASP Top 10:2025 (asal di 2021) ---")
for kode, nama, asal in TOP2025:
    print("  " + kode + "  " + nama.ljust(39) + asal)

# ---------- 2. Memetakan ulang temuan lama ----------
KE_2025 = {"A01": "A01", "A02": "A04", "A03": "A05", "A04": "A06",
           "A05": "A02", "A06": "A03", "A07": "A07", "A08": "A08",
           "A09": "A09", "A10": "A01"}
LAMA = [("SQL injection di form cari", "A03"),
        ("SSRF lewat fitur pratinjau URL", "A10"),
        ("jQuery versi lama", "A06"),
        ("panel admin tanpa login", "A01")]
print("")
print("--- 2. laporan 2021 -> 2025 ---")
for temuan, k in LAMA:
    print("  " + temuan.ljust(31) + k + ":2021 -> " + KE_2025[k] + ":2025")

# ---------- 3. A01: IDOR ----------
SURAT = {101: "mhs_a", 102: "mhs_b", 103: "mhs_a"}


def ambil_naif(pengguna, id_surat):
    return "200 isi surat " + str(id_surat) if id_surat in SURAT else "404"


def ambil_aman(pengguna, id_surat):
    if id_surat not in SURAT:
        return "404"
    if SURAT[id_surat] != pengguna:
        return "403 bukan milikmu"
    return "200 isi surat " + str(id_surat)


print("")
print("--- 3. IDOR: mhs_a mengganti id di URL ---")
for i in (101, 102):
    print("  /surat/" + str(i) + "  naif: " + ambil_naif("mhs_a", i).ljust(19)
          + "aman: " + ambil_aman("mhs_a", i))

# ---------- 4. A01: SSRF (dulu kategori sendiri) ----------
DIBLOKIR = {"127.0.0.1", "localhost", "169.254.169.254"}
DIIZINKAN = {"api.mitra.example"}
URL = ["http://127.0.0.1/admin",
       "http://2130706433/admin",
       "http://[::1]/admin",
       "http://169.254.169.254/latest/meta-data/",
       "https://api.mitra.example/kurs"]
print("")
print("--- 4. SSRF: daftar blokir vs daftar izin ---")
for u in URL:
    host = urlsplit(u).hostname
    if host in DIBLOKIR:
        blokir = "tolak"
    elif host in DIIZINKAN:
        blokir = "lolos"
    else:
        blokir = "LOLOS (bahaya)"
    izin = ("izinkan" if host in DIIZINKAN and u.startswith("https://")
            else "tolak")
    print("  " + host.ljust(18) + "blokir: " + blokir.ljust(15)
          + " izin: " + izin)
print("  2130706433 sebagai alamat = " + str(ipaddress.ip_address(2130706433)))

# ---------- 5. A05: command injection ----------
masukan = "halo & echo TERSISIP"
lex = shlex.shlex("echo " + masukan, posix=True, punctuation_chars=True)
print("")
print("--- 5. command injection (perintah jinak) ---")
print("  string ke shell : " + str(list(lex)))
print("  daftar argumen  : " + str(["echo", masukan]))

# ---------- 6. Unggahan berkas ----------
BOLEH = {"jpg", "png", "pdf"}
NAMA = ["foto.jpg", "foto.php", "foto.jpg.php", "foto.PHP",
        "shell.phtml", "laporan.pdf"]
print("")
print("--- 6. validasi nama berkas unggahan ---")
for n in NAMA:
    naif = "lolos" if ".jpg" in n or ".png" in n or ".pdf" in n else "tolak"
    ekst = n.rsplit(".", 1)[-1].lower()
    benar = "lolos" if ekst in BOLEH else "tolak"
    print("  " + n.ljust(14) + "cek substring: " + naif.ljust(6)
          + "ekstensi akhir: " + benar)

# ---------- 7. A10: gagal terbuka vs gagal tertutup ----------
PERAN = {"dosen": "admin", "mhs_a": "mahasiswa"}


def boleh_hapus_terbuka(pengguna):
    try:
        return PERAN[pengguna] == "admin"
    except KeyError:
        return True                     # galat -> izinkan (SALAH)


def boleh_hapus_tertutup(pengguna):
    try:
        return PERAN[pengguna] == "admin"
    except KeyError:
        return False                    # galat -> tolak


print("")
print("--- 7. A10: apa yang terjadi saat galat? ---")
for p in ("dosen", "mhs_a", "akun_hantu"):
    print("  " + p.ljust(11) + "gagal terbuka: "
          + str(boleh_hapus_terbuka(p)).ljust(6)
          + "gagal tertutup: " + str(boleh_hapus_tertutup(p)))`
  },

  output: `--- 1. OWASP Top 10:2025 (asal di 2021) ---
  A01  Broken Access Control                  A01 (+ SSRF A10)
  A02  Security Misconfiguration              A05
  A03  Software Supply Chain Failures         A06 diperluas
  A04  Cryptographic Failures                 A02
  A05  Injection                              A03
  A06  Insecure Design                        A04
  A07  Authentication Failures                A07
  A08  Software or Data Integrity Failures    A08
  A09  Security Logging and Alerting Failures A09
  A10  Mishandling of Exceptional Conditions  baru

--- 2. laporan 2021 -> 2025 ---
  SQL injection di form cari     A03:2021 -> A05:2025
  SSRF lewat fitur pratinjau URL A10:2021 -> A01:2025
  jQuery versi lama              A06:2021 -> A03:2025
  panel admin tanpa login        A01:2021 -> A01:2025

--- 3. IDOR: mhs_a mengganti id di URL ---
  /surat/101  naif: 200 isi surat 101  aman: 200 isi surat 101
  /surat/102  naif: 200 isi surat 102  aman: 403 bukan milikmu

--- 4. SSRF: daftar blokir vs daftar izin ---
  127.0.0.1         blokir: tolak           izin: tolak
  2130706433        blokir: LOLOS (bahaya)  izin: tolak
  ::1               blokir: LOLOS (bahaya)  izin: tolak
  169.254.169.254   blokir: tolak           izin: tolak
  api.mitra.example blokir: lolos           izin: izinkan
  2130706433 sebagai alamat = 127.0.0.1

--- 5. command injection (perintah jinak) ---
  string ke shell : ['echo', 'halo', '&', 'echo', 'TERSISIP']
  daftar argumen  : ['echo', 'halo & echo TERSISIP']

--- 6. validasi nama berkas unggahan ---
  foto.jpg      cek substring: lolos ekstensi akhir: lolos
  foto.php      cek substring: tolak ekstensi akhir: tolak
  foto.jpg.php  cek substring: lolos ekstensi akhir: tolak
  foto.PHP      cek substring: tolak ekstensi akhir: tolak
  shell.phtml   cek substring: tolak ekstensi akhir: tolak
  laporan.pdf   cek substring: lolos ekstensi akhir: lolos

--- 7. A10: apa yang terjadi saat galat? ---
  dosen      gagal terbuka: True  gagal tertutup: True
  mhs_a      gagal terbuka: False gagal tertutup: False
  akun_hantu gagal terbuka: True  gagal tertutup: False`,

  proyek: [
    {
      nama: 'Laporan simulasi serangan DVWA',
      isi: `Laporan itu memetakan serangannya ke edisi **2021**: SQL injection dan XSS ke A03:2021 Injection, CSRF ke A01:2021 Broken Access Control, dan DoS ke sisi ketersediaan dalam CIA. Dengan tabel peralihan di topik ini, injection menjadi A05:2025, sedangkan Broken Access Control tetap A01. Analisis serangannya sendiri tidak perlu diubah; yang berubah hanya nomornya.`
    },
    {
      nama: 'Lab pentest dan rebuild portal E-Office',
      isi: `Di lab pentest, dua kelemahan web dirangkai: SQL injection melewati login karena query dirangkai dari string masukan, lalu unggahan berkas tanpa validasi memberi eksekusi perintah. Rebuild E-Office memperlihatkan sisi pertahanannya: query lewat Eloquent, daftar atribut yang boleh diisi untuk mencegah mass assignment, dan akses aplikasi yang diblokir di tingkat route.

Catatan auditnya cocok dengan A02:2025 Security Misconfiguration, kategori yang naik ke nomor dua: nilai bawaan \`.env.example\` menyalakan mode debug, sehingga pesan galat yang rinci bisa bocor bila berkas itu disalin apa adanya ke produksi. Audit itu juga meminta fitur unggah gambar dipastikan memvalidasi tipe berkas dan menyimpannya di direktori yang tidak dieksekusi, yaitu celah yang sama dengan yang dipakai di lab.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai nomor OWASP 2021 di laporan baru tanpa keterangan.',
      kenapa: 'Nomor kategori berubah. A03:2021 Injection kini A05:2025, sedangkan A03:2025 adalah kegagalan rantai pasok perangkat lunak. Pembaca bisa salah paham.',
      benar: 'Pakai nomor 2025, atau tulis keduanya, misalnya "A03:2021 / A05:2025 Injection".'
    },
    {
      salah: 'Menutup IDOR dengan menyembunyikan tombol atau mengacak ID.',
      kenapa: 'Penyerang tidak memakai antarmuka. Ia mengirim permintaan langsung, dan ID acak bisa bocor lewat log, tautan, atau riwayat.',
      benar: 'Periksa kepemilikan di server setiap kali data diambil, seperti fungsi ambil_aman di contoh kode.'
    },
    {
      salah: 'Mencegah SSRF dengan daftar blokir alamat.',
      kenapa: 'Satu alamat punya banyak bentuk tulisan, dan nama host bisa diarahkan ke alamat internal. Di contoh kode, dua bentuk localhost lolos.',
      benar: 'Gunakan daftar izin host tujuan, dan blokir alamat internal setelah resolusi nama.'
    },
    {
      salah: 'Memanggil shell dengan string yang memuat masukan pengguna.',
      kenapa: 'Shell menafsirkan &, ;, dan | sebagai operator, sehingga masukan bisa menambah perintah baru.',
      benar: 'Pakai fungsi pustaka, atau kirim daftar argumen tanpa shell. Jalankan aplikasi dengan hak minimum.'
    },
    {
      salah: 'Memeriksa unggahan dari Content-Type atau dari ada tidaknya ".jpg" di nama.',
      kenapa: 'Content-Type dikirim peramban dan bisa diubah sesuka hati. Nama seperti foto.jpg.php lolos pemeriksaan substring.',
      benar: 'Periksa ekstensi terakhir dengan daftar izin, ganti nama berkas, dan simpan di luar folder web.'
    },
    {
      salah: 'Mengembalikan "izinkan" ketika pengecekan keamanan menimbulkan galat.',
      kenapa: 'Penyerang bisa sengaja memicu galat, misalnya dengan akun atau data yang tidak ada, untuk melewati pengecekan.',
      benar: 'Buat pengecekan gagal tertutup, catat galatnya, dan tampilkan pesan umum ke pengguna.'
    }
  ],

  analogi: `Bayangkan **penjaga gerbang asrama**.

**IDOR** adalah penjaga yang memberikan kunci kamar mana pun kepada siapa saja yang menyebut nomornya, tanpa memeriksa apakah orang itu penghuni kamar tersebut.

**SSRF** adalah penghuni yang meminta penjaga mengambilkan paket "dari ruang 0", padahal ruang 0 adalah gudang yang hanya boleh dimasuki penjaga. Penjaga yang hanya hafal daftar ruang terlarang bisa dikelabui dengan nama lain untuk ruang yang sama. Penjaga yang hanya mau pergi ke kantor pos resmi tidak bisa.

**Fail-open** adalah penjaga yang, ketika buku daftar penghuni hilang, memutuskan membiarkan semua orang masuk. Penjaga yang benar menutup gerbang sampai bukunya ditemukan.`,

  latihan: [
    'Sebutkan sepuluh kategori OWASP Top 10:2025 berurutan.',
    'Petakan temuan berikut dari 2021 ke 2025: A05:2021 Security Misconfiguration, A02:2021 Cryptographic Failures, dan A10:2021 SSRF.',
    'Jelaskan kenapa SSRF dimasukkan ke Broken Access Control.',
    'Tambahkan dua bentuk lain alamat 127.0.0.1 yang mungkin lolos daftar blokir. Apakah daftar izin di contoh kode tetap menolaknya?',
    'Tulis ulang fungsi boleh_hapus_terbuka supaya gagal tertutup dan mencatat galatnya.',
    'Kenapa daftar argumen tanpa shell membuat "halo & echo TERSISIP" diperlakukan sebagai data biasa?',
    'Di DVWA level Low, temukan satu IDOR atau command injection, lalu jelaskan perbaikannya dalam kode.',
    'Ambil laporan tugas lamamu yang memakai OWASP 2021, lalu petakan setiap temuannya ke edisi 2025.'
  ],
  kunci: [
    {
      petunjuk: 'Dari kendali akses sampai penanganan keadaan tidak biasa. Cocokkan dengan keluaran contoh kode.',
      jawab: `1. Broken Access Control
2. Security Misconfiguration
3. Software Supply Chain Failures
4. Cryptographic Failures
5. Injection
6. Insecure Design
7. Authentication Failures
8. Software or Data Integrity Failures
9. Security Logging and Alerting Failures
10. Mishandling of Exceptional Conditions

**Cara mengingatnya:** tiga teratas tentang **siapa boleh apa, bagaimana dipasang, dan dari mana bahannya**. Ketiganya sulit ditemukan dengan membaca satu baris kode, karena yang salah adalah pemeriksaan yang **tidak ada**, pengaturan, atau bahan dari luar.`
    },
    {
      petunjuk: `Pakai kamus \`KE_2025\` di contoh kode.`,
      jawab: `| Edisi 2021 | Edisi 2025 |
|---|---|
| A05 Security Misconfiguration | **A02** Security Misconfiguration |
| A02 Cryptographic Failures | **A04** Cryptographic Failures |
| A10 Server-Side Request Forgery | **A01** Broken Access Control |

**Jebakannya:** A02 ada di kedua edisi dan artinya berbeda. "Temuan A02" tanpa tahun tidak bisa dipahami. Selalu tulis tahunnya, misalnya \`A02:2025\`.

Naiknya sebuah kategori tidak berarti yang lain menjadi aman. Injection turun ke nomor 5 karena kerangka kerja modern sudah banyak mencegahnya, bukan karena akibatnya mengecil.`
    },
    {
      petunjuk: 'Dalam SSRF, siapa yang sebenarnya mengakses alamat dalam itu? Apakah peminta punya hak ke sana?',
      jawab: `Pada SSRF, pengguna meminta peladen mengambil sebuah alamat, dan peladen menurut. Alamat itu, misalnya panel admin di \`localhost\`, **tidak boleh** dijangkau pengguna. Peladenlah yang boleh.

Jadi pengguna mendapat akses yang bukan haknya, dengan **meminjam tangan** peladen. Itu persis definisi kendali akses yang rusak: tidak ada yang memeriksa apakah **peminta ini** berhak atas **sumber itu**.

**Bandingkan dengan IDOR:**

| | IDOR | SSRF |
|---|---|---|
| Yang diganti | nomor data | alamat tujuan |
| Yang tidak diperiksa | pemilik datanya | siapa yang boleh ke alamat itu |

Bentuknya sama, dan yang berbeda hanya apa yang dituju. Karena itu keduanya kini berada di satu kategori.`
    },
    {
      petunjuk: 'Alamat IP bisa ditulis dalam heksa, dalam oktal, dengan bagian yang dihilangkan, atau dibungkus IPv6.',
      bahasa: 'python',
      kode: `from urllib.parse import urlsplit
BLOKIR = {"127.0.0.1", "localhost", "169.254.169.254"}
IZIN = {"api.mitra.example"}
for u in ("http://127.1/admin", "http://0x7f000001/admin", "http://[::ffff:127.0.0.1]/admin", "https://api.mitra.example@127.0.0.1/", "https://api.mitra.example/kurs"):
    h = urlsplit(u).hostname
    print(f"{u:<40} blokir: {'tolak' if h in BLOKIR else 'lolos':<6} izin: {'izinkan' if h in IZIN and u.startswith('https://') else 'tolak'}")`,
      keluaran: `http://127.1/admin                       blokir: lolos  izin: tolak
http://0x7f000001/admin                  blokir: lolos  izin: tolak
http://[::ffff:127.0.0.1]/admin          blokir: lolos  izin: tolak
https://api.mitra.example@127.0.0.1/     blokir: tolak  izin: tolak
https://api.mitra.example/kurs           blokir: lolos  izin: izinkan`,
      catatan: `Tiga yang pertama lolos dari daftar blokir. Banyak pustaka dan sistem operasi menerjemahkannya menjadi 127.0.0.1. **Daftar izin menolak semuanya**, tanpa harus tahu bentuk-bentuk itu ada.

Baris keempat menarik: terlihat seperti alamat mitra, padahal bagian sebelum \`@\` adalah nama pengguna. \`urlsplit\` membacanya dengan benar. Pemeriksaan dengan \`"api.mitra.example" in url\` akan tertipu.

**Daftar izin masih punya satu celah:** nama yang diizinkan bisa diarahkan ke alamat dalam lewat DNS. Karena itu alamat hasil resolusinya juga diperiksa, dan pengalihan (*redirect*) tidak diikuti begitu saja.`
    },
    {
      petunjuk: `Ganti \`return True\` di \`except\`, lalu catat siapa, apa, dan kenapa.`,
      bahasa: 'python',
      kode: `import logging, sys
logging.basicConfig(stream=sys.stdout, format="%(levelname)s %(message)s")
PERAN = {"dosen": "admin", "mhs_a": "mahasiswa"}

def boleh_hapus(pengguna):
    try:
        return PERAN[pengguna] == "admin"
    except KeyError:
        logging.warning("hapus ditolak: peran tidak ditemukan, pengguna=%r", pengguna)
    except Exception:
        logging.exception("hapus ditolak: galat saat memeriksa peran, pengguna=%r", pengguna)
    return False

for p in ("dosen", "mhs_a", "akun_hantu"):
    print(p, boleh_hapus(p))`,
      keluaran: `dosen True
mhs_a False
WARNING hapus ditolak: peran tidak ditemukan, pengguna='akun_hantu'
akun_hantu False`,
      catatan: `**Yang penting:** \`return False\` ada di **akhir**, di luar semua \`except\`. Jalan apa pun yang tidak dikenal berakhir di penolakan, termasuk galat yang belum terpikirkan.

Jawaban untuk penggunanya cukup "tidak diizinkan". Rincian galatnya hanya masuk ke log, karena pesan galat yang lengkap memberi petunjuk kepada penyerang.`
    },
    {
      petunjuk: 'Siapa yang memecah kalimat perintah menjadi kata dan operator?',
      jawab: `Tanda \`&\` hanya berarti "jalankan perintah berikutnya" bagi **shell**. Shell-lah yang membaca satu string panjang, lalu memotongnya menjadi kata dan operator.

Dengan daftar argumen, tidak ada shell di antaranya. Sistem operasi langsung menerima program \`echo\` dan satu argumen yang isinya \`halo & echo TERSISIP\`. Tidak ada yang memotong, jadi tidak ada yang menganggap \`&\` istimewa.`,
      bahasa: 'python',
      kode: `import subprocess, sys
masukan = "halo & echo TERSISIP"
# program kecil ini mencetak argumen yang diterimanya
hasil = subprocess.run([sys.executable, "-I", "-c", "import sys; print(sys.argv[1:])", masukan], capture_output=True, text=True)
print("argumen yang diterima:", hasil.stdout.strip())`,
      keluaran: `argumen yang diterima: ['halo & echo TERSISIP']`,
      catatan: `**Itu prinsip yang sama dengan kueri berparameter:** perintah dan data dikirim terpisah, sehingga data tidak pernah bisa berubah menjadi perintah.

**Yang masih harus dijaga:** masukan yang diawali \`-\` bisa dibaca programnya sebagai opsi. Tambahkan \`--\` sebelum masukan pengguna, kalau programnya mendukung.`
    },
    {
      petunjuk: 'Hanya di DVWA milikmu, di jaringan Host-Only. Setelah ketemu, tulis perbaikannya, bukan hanya buktinya.',
      jawab: `**Contoh: Command Injection di level Low.** Formulirnya menjalankan \`ping\` dengan masukan yang ditempel langsung. Masukan \`127.0.0.1 && whoami\` menampilkan nama pengguna peladennya, di bawah hasil ping.

**Sebabnya:** \`shell_exec('ping -c 4 ' . $target)\`.

**Perbaikannya: terima alamat IP, dan tolak yang lain.**`,
      bahasa: 'php',
      kode: `<?php
function perintah_ping(string $target): ?array {
    $ip = filter_var(trim($target), FILTER_VALIDATE_IP);
    return $ip === false ? null : ['ping', '-c', '4', $ip];   // daftar argumen untuk proc_open()
}
foreach (['192.168.56.10', '127.0.0.1 && whoami', '127.0.0.1; ls', '::1', '-f 127.0.0.1'] as $t) {
    $p = perintah_ping($t);
    echo str_pad($t, 22), $p ? 'jalankan: ' . implode(' | ', $p) : 'tolak', "\\n";
}`,
      keluaran: `192.168.56.10         jalankan: ping | -c | 4 | 192.168.56.10
127.0.0.1 && whoami   tolak
127.0.0.1; ls         tolak
::1                   jalankan: ping | -c | 4 | ::1
-f 127.0.0.1          tolak`,
      catatan: `**Dua lapis:** masukannya harus berbentuk alamat IP, dan perintahnya dikirim sebagai daftar argumen ke \`proc_open()\`, sehingga shell tidak pernah terlibat.

Menghapus karakter \`;\` dan \`&&\` saja, seperti di level Medium, tidak cukup. Masih ada \`|\`, baris baru, dan \`$( )\`.

Setelah diperbaiki, coba lagi serangan yang sama, dan masukkan kedua hasilnya ke laporan.`
    },
    {
      petunjuk: 'Buat tabel tiga kolom: temuan, kategori 2021, kategori 2025.',
      bahasa: 'python',
      kode: `KE_2025 = {"A01": "A01", "A02": "A04", "A03": "A05", "A04": "A06", "A05": "A02", "A06": "A03", "A07": "A07", "A08": "A08", "A09": "A09", "A10": "A01"}
temuan = [("suntikan SQL di halaman masuk", "A03"), ("XSS di kolom komentar", "A03"), ("sandi disimpan dengan MD5", "A02"),
          ("pesan galat menampilkan jalur berkas", "A05"), ("PHP versi yang sudah tidak didukung", "A06"), ("tidak ada batas percobaan masuk", "A07")]
for t, k in temuan:
    print(f"{t:<38}{k}:2021 -> {KE_2025[k]}:2025")`,
      keluaran: `suntikan SQL di halaman masuk         A03:2021 -> A05:2025
XSS di kolom komentar                 A03:2021 -> A05:2025
sandi disimpan dengan MD5             A02:2021 -> A04:2025
pesan galat menampilkan jalur berkas  A05:2021 -> A02:2025
PHP versi yang sudah tidak didukung   A06:2021 -> A03:2025
tidak ada batas percobaan masuk       A07:2021 -> A07:2025`,
      catatan: `**Yang perlu dilihat ulang, bukan sekadar diganti nomornya:**

- **"Pesan galat menampilkan jalur berkas"** dulu masuk A05. Di 2025 ada kategori baru, **A10 Mishandling of Exceptional Conditions**. Kalau penyebabnya galat yang tidak ditangani, kategori itu lebih tepat daripada A02.
- **"PHP versi lama"** sekarang berada di bawah rantai pasok, yang lebih luas. Tambahkan pertanyaan: dari mana paketnya diunduh, dan siapa yang memeriksanya?

Kamusnya hanya memetakan nomor. Yang menentukan kategorinya tetap **penyebab** temuannya.`
    }
  ]
});

TOPICS.push({
  id: 'kaminfo-pertahanan-jaringan',
  judul: 'Firewall, VPN, Zero Trust, SIEM & Malware',
  kategori: 'kaminfo',
  tag: [
    'firewall',
    'VPN',
    'zero trust',
    'SIEM',
    'malware',
    'ransomware',
    'WPA3',
    'PKI',
    'DMZ'
  ],
  ringkas: 'Lapisan pertahanan di jaringan, jenis program jahat yang dihadapinya, dan cara menyatukan semua catatannya.',
  fungsi: `**Menyambungkan alat-alat keamanan menjadi satu pertahanan.**

IDS mendeteksi, kriptografi melindungi isi, dan hak akses membatasi orang. Halaman ini mengisi sisanya: siapa yang boleh lewat, bagaimana pekerja jarak jauh masuk, kenapa "sudah di dalam jaringan" bukan alasan untuk dipercaya, dan bagaimana serangan terlihat dari gabungan catatan kecil.

Terpakai di:

- **Kantor dan kampus** — firewall dan jaringan tamu
- **Kerja jarak jauh** — VPN atau akses zero trust
- **Pusat operasi keamanan** — SIEM adalah layar utamanya
- **Rumah** — mengatur Wi-Fi dan cadangan data`,
  feynman: {
    inti: `**Firewall** itu satpam di gerbang dengan daftar: "tamu untuk nomor 443 boleh, sisanya tidak".

**VPN** itu terowongan pribadi dari rumahmu ke kantor. Orang di luar melihat ada terowongan, tetapi tidak melihat siapa yang lewat.

**Zero trust** itu satpam di **setiap pintu**, bukan hanya di gerbang. Orang yang sudah masuk gedung tetap harus menunjukkan kartu di setiap ruangan.

**SIEM** itu ruang CCTV. Satu kamera melihat orang mencoba gagang pintu. Itu biasa. Dua puluh kamera melihat orang yang sama mencoba dua puluh pintu. Itu pencuri.`,
    istilah: [
      {
        awam: 'satpam dengan daftar',
        teknis: 'firewall'
      },
      {
        awam: 'terowongan pribadi',
        teknis: 'VPN'
      },
      {
        awam: 'kartu di setiap ruangan',
        teknis: 'zero trust'
      },
      {
        awam: 'ruang CCTV',
        teknis: 'SIEM'
      },
      {
        awam: 'ruang tamu yang terpisah dari kamar',
        teknis: 'DMZ'
      },
      {
        awam: 'notaris yang menjamin identitas',
        teknis: 'PKI, otoritas sertifikat'
      }
    ],
    uji: [
      'Kenapa aturan terakhir firewall sebaiknya "tolak semua"?',
      'Apa beda virus, worm, dan trojan?',
      'Kenapa cadangan yang selalu tersambung tidak menolong saat terkena ransomware?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa membaca aturan firewall dari atas ke bawah, merancang zona jaringan, dan menyusun korelasi sederhana dari beberapa log.',
    alat: [
      'Python 3',
      'Firewall bawaan sistem operasimu'
    ],
    langkah: [
      {
        judul: 'Gambar zonanya',
        isi: 'Internet, DMZ untuk peladen yang boleh diakses umum, jaringan dalam, dan basis data.'
      },
      {
        judul: 'Tulis siapa boleh ke mana',
        isi: 'Mulai dari "tidak ada". Tambahkan izin satu per satu beserta alasannya.'
      },
      {
        judul: 'Uji urutan aturannya',
        isi: 'Jalankan contoh kode. Tukar dua aturan, lalu lihat apa yang bocor.'
      },
      {
        judul: 'Periksa Wi-Fi rumahmu',
        isi: 'Pastikan WPA2-AES atau WPA3, WPS dimatikan, dan kata sandi admin router sudah diganti.'
      },
      {
        judul: 'Susun satu korelasi',
        isi: 'Pilih dua kejadian yang masing-masing biasa, tetapi mencurigakan kalau berurutan.'
      },
      {
        judul: 'Uji cadanganmu',
        isi: 'Lepaskan media cadangannya, lalu coba pulihkan satu folder.'
      }
    ],
    cek: [
      'Aturan terakhir menolak semuanya',
      'Basis data tidak bisa dijangkau dari internet',
      'Kamu punya satu cadangan yang tidak tersambung'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',
  konsep: `**Jenis firewall**

| Jenis | Melihat |
|---|---|
| Penyaring paket | alamat dan port, satu per satu |
| Stateful | apakah paket ini balasan dari sambungan yang sah |
| Aplikasi (WAF) | isi HTTP, misalnya pola SQL injection |
| Generasi baru | aplikasi, pengguna, dan ancaman |

Aturan dibaca **dari atas** dan berhenti di yang pertama cocok. Aturan paling khusus di atas, dan "tolak semua" di bawah.

**DMZ** menampung peladen yang menghadap internet. Kalau peladen web jebol, penyerang masih harus menembus firewall kedua untuk sampai ke data.

**VPN**

- **Site-to-site** menghubungkan dua kantor. **Remote access** menghubungkan satu orang.
- Protokol umum: IPsec, WireGuard, OpenVPN.
- VPN melindungi **perjalanannya**, bukan ujungnya. Laptop yang terinfeksi membawa infeksinya masuk lewat terowongan.

**Zero trust**

- Selalu verifikasi, jangan percaya karena lokasi
- Beri hak sekecil mungkin
- Anggap sudah ada yang masuk, jadi batasi gerakannya

**PKI**: otoritas sertifikat menjamin bahwa sebuah kunci publik memang milik nama tertentu. Browser memercayai otoritas akar, otoritas akar memercayai otoritas antara, lalu situsnya. Sertifikat kedaluwarsa atau dicabut memutus rantai itu.

**Malware**

| Jenis | Ciri |
|---|---|
| Virus | menempel di berkas, butuh dijalankan |
| Worm | menyebar sendiri lewat jaringan |
| Trojan | menyamar sebagai program berguna |
| Ransomware | mengenkripsi data lalu memeras |
| Spyware | mencuri data diam-diam |
| Rootkit | menyembunyikan diri di dalam sistem |

Pertahanan terbaik untuk ransomware adalah cadangan **3-2-1**: tiga salinan, dua jenis media, satu di tempat lain. Usahakan satu salinan **luring**.

**SIEM** mengumpulkan log dari banyak sumber, menyamakan formatnya, lalu mencari pola gabungan. **SOAR** menambahkan tindakan otomatis. **Honeypot** adalah umpan: tidak ada orang yang punya alasan menyentuhnya, jadi setiap sentuhan patut dicurigai.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `aturan = [("tolak", "internet", "*"), ("izin", "internet", 443)]

def periksa(asal, port):
    for aksi, a, p in aturan:
        if a in (asal, "*") and p in (port, "*"):
            return aksi
    return "tolak"

print("443 dari internet:", periksa("internet", 443))
aturan.reverse()
print("setelah urutannya dibalik:", periksa("internet", 443))`,
      penjelasan: `Dua aturan yang sama, dua hasil yang berlawanan. Aturan izin di bawah aturan tolak **tidak akan pernah dibaca**.

Kebalikannya lebih berbahaya: "izinkan semua" yang ditambahkan untuk mencoba sesuatu, lalu terlupa di baris atas. Semua aturan di bawahnya masih terlihat rapi, tetapi tidak ada yang bekerja.

\`return "tolak"\` di akhir fungsi adalah **default deny**. Kalau tidak ada aturan yang cocok, jawabannya tidak.`
    }
  ],
  kode: {
    python: String.raw`# ---------- 1. Firewall stateful antarzona ----------
aturan = [("izin", "internet", "dmz", 443), ("izin", "dmz", "data", 3306),
          ("izin", "kantor", "dmz", 22), ("izin", "kantor", "internet", 443)]
sambungan = set()

def lewat(asal, tujuan, port, balasan=False):
    if balasan:
        return (tujuan, asal, port) in sambungan
    for aksi, a, t, p in aturan:
        if (a, t, p) == (asal, tujuan, port):
            if aksi == "izin":
                sambungan.add((asal, tujuan, port))
            return aksi == "izin"
    return False                                    # default deny

print("== Firewall ==")
for p in [("internet", "dmz", 443), ("dmz", "internet", 443, True), ("internet", "data", 3306),
          ("dmz", "data", 3306), ("dmz", "kantor", 22), ("kantor", "internet", 443)]:
    print(("%s -> %s :%d%s" % (p[0], p[1], p[2], " (balasan)" if len(p) == 4 else "")).ljust(34),
          "LEWAT" if lewat(*p) else "ditolak")

# ---------- 2. SIEM: kejadian biasa yang menjadi aneh kalau digabung ----------
log = [(1, "vpn", "rina", "gagal"), (2, "vpn", "rina", "gagal"), (3, "vpn", "rina", "gagal"),
       (4, "vpn", "rina", "masuk"), (6, "berkas", "rina", "unduh 4200"),
       (7, "vpn", "budi", "gagal"), (8, "vpn", "budi", "masuk"), (9, "berkas", "budi", "unduh 12"),
       (11, "honeypot", "10.0.0.7", "sentuh")]
print("\n== SIEM ==")
gagal, curiga = {}, {}
for menit, sumber, siapa, apa in log:
    if sumber == "vpn" and apa == "gagal":
        gagal[siapa] = gagal.get(siapa, 0) + 1
    elif sumber == "vpn":
        if gagal.get(siapa, 0) >= 3:
            curiga[siapa] = menit
        gagal[siapa] = 0
    elif sumber == "berkas" and siapa in curiga and int(apa.split()[1]) > 1000 and menit - curiga[siapa] <= 10:
        print("menit", menit, "TINGGI:", siapa, "- gagal berulang, masuk, lalu mengunduh", apa.split()[1], "berkas")
    elif sumber == "honeypot":
        print("menit", menit, "TINGGI:", siapa, "menyentuh umpan")
print("budi salah ketik sekali: tidak ada peringatan")

# ---------- 3. Cadangan setelah ransomware ----------
print("\n== Ransomware hari ke-10, ketahuan hari ke-13 ==")
salinan = {"disk kedua, selalu tersambung": (True, 13), "awan dengan 30 versi": (False, 9), "disk luring mingguan": (False, 7)}
for nama, (ikut, hari) in salinan.items():
    print(nama.ljust(31), "ikut terenkripsi" if ikut else "bisa dipulihkan ke hari %d, hilang %d hari" % (hari, 13 - hari))`
  },
  output: `== Firewall ==
internet -> dmz :443               LEWAT
dmz -> internet :443 (balasan)     LEWAT
internet -> data :3306             ditolak
dmz -> data :3306                  LEWAT
dmz -> kantor :22                  ditolak
kantor -> internet :443            LEWAT

== SIEM ==
menit 6 TINGGI: rina - gagal berulang, masuk, lalu mengunduh 4200 berkas
menit 11 TINGGI: 10.0.0.7 menyentuh umpan
budi salah ketik sekali: tidak ada peringatan

== Ransomware hari ke-10, ketahuan hari ke-13 ==
disk kedua, selalu tersambung   ikut terenkripsi
awan dengan 30 versi            bisa dipulihkan ke hari 9, hilang 4 hari
disk luring mingguan            bisa dipulihkan ke hari 7, hilang 6 hari`,
  proyek: [
    {
      nama: 'Suricata melihat satu sisi saja (tugas DVWA dan Suricata)',
      isi: `Di tugas itu, empat rule buatanku mencatat SQL injection, XSS, CSRF, dan SYN flood ke \`fast.log\`. Setiap baris berdiri sendiri. Suricata bisa bilang "ada pola SQL injection", tetapi tidak bisa bilang apakah serangannya **berhasil**.

Jawabannya ada di log lain: log peladen web menunjukkan ukuran balasannya, dan log basis data menunjukkan kueri yang dijalankan. Menyatukan ketiganya adalah tugas SIEM. Itu langkah lanjutan yang wajar setelah tugas IDS.`
    },
    {
      nama: 'Aturan NAT dan firewall yang sering tertukar (Praktikum Jarkom)',
      isi: 'Di praktikum MikroTik, laptop kelompokku bisa ke internet setelah NAT dipasang. NAT menyembunyikan alamat, dan dari luar memang sulit masuk. Tetapi NAT **bukan** firewall. Ia tidak punya aturan tentang siapa yang boleh, dan tidak menahan apa pun yang keluar. Router yang dipakai sungguhan tetap butuh aturan filter dengan "tolak" di baris terakhir.'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menambahkan aturan sementara "izinkan semua" untuk mencari masalah.',
      kenapa: 'Aturan sementara biasanya menjadi permanen karena semuanya "sudah jalan".',
      benar: 'Buka satu port tertentu dari satu alamat, beri tanggal berakhir, lalu catat.'
    },
    {
      salah: 'Menganggap jaringan dalam pasti aman.',
      kenapa: 'Satu laptop terinfeksi bisa menjangkau semuanya tanpa hambatan.',
      benar: 'Pisahkan zona dan tetap minta verifikasi di setiap layanan.'
    },
    {
      salah: 'Menganggap VPN melindungi dari malware.',
      kenapa: 'VPN mengamankan perjalanan data, bukan isi komputernya.',
      benar: 'Periksa juga keadaan perangkat sebelum diberi akses.'
    },
    {
      salah: 'Mengumpulkan semua log tanpa aturan korelasi.',
      kenapa: 'Ribuan peringatan per hari membuat yang penting ikut diabaikan.',
      benar: 'Mulai dari beberapa skenario yang jelas, lalu tambah pelan-pelan.'
    }
  ],
  analogi: `Bayangkan sebuah rumah sakit.

**Firewall**: pintu depan. **DMZ**: ruang tunggu, siapa pun boleh masuk, tetapi dari sana tidak bisa langsung ke ruang obat. **Zero trust**: setiap ruang butuh kartu, termasuk untuk dokter yang sudah bekerja dua puluh tahun. **VPN**: ambulans, jalur aman dari luar ke dalam.

**Worm** menular lewat udara. **Virus** butuh sentuhan. **Trojan** datang memakai jas dokter.

**SIEM** adalah kepala perawat yang memperhatikan bahwa tiga pasien dari tiga lantai berbeda makan di kantin yang sama.`,
  latihan: [
    'Tulis aturan firewall untuk toko dengan peladen web, basis data, dan kasir.',
    'Buat dua skenario korelasi SIEM untuk aplikasi kampus.',
    'Kelompokkan: program bajakan yang mencuri kata sandi, program yang menyebar lewat celah jaringan, dokumen berisi makro.',
    'Rancang cadangan 3-2-1 untuk data skripsimu dengan biaya paling kecil.',
    'Apa yang berubah untuk pegawai kalau kantor pindah dari VPN ke zero trust?'
  ],
  kunci: [
    {
      petunjuk: 'Tiga zona: internet, DMZ untuk web, dan jaringan dalam. Yang khusus di atas, "tolak semua" di bawah.',
      bahasa: 'python',
      kode: `aturan = [  # asal, tujuan, port, putusan
    ("internet", "web", 443, "izinkan"),
    ("web", "basisdata", 3306, "izinkan"),
    ("kasir", "web", 443, "izinkan"),
    ("kantor", "web", 22, "izinkan"),
    ("kasir", "internet", 443, "tolak"),          # kasir tidak perlu berselancar
    ("*", "*", "*", "tolak"),
]
def putusan(a, t, p):
    for i, (x, y, z, hasil) in enumerate(aturan, 1):
        if x in (a, "*") and y in (t, "*") and z in (p, "*"):
            return f"{hasil} (aturan {i})"
for uji in (("internet", "web", 443), ("internet", "basisdata", 3306), ("web", "basisdata", 3306), ("kasir", "basisdata", 3306), ("web", "kasir", 445)):
    print(f"{uji[0]:>9} -> {uji[1]:<10}{uji[2]:<6}{putusan(*uji)}")`,
      keluaran: ` internet -> web       443   izinkan (aturan 1)
 internet -> basisdata 3306  tolak (aturan 6)
      web -> basisdata 3306  izinkan (aturan 2)
    kasir -> basisdata 3306  tolak (aturan 6)
      web -> kasir     445   tolak (aturan 6)`,
      catatan: `**Yang paling penting ada di baris keempat:** kasir **tidak** boleh langsung ke basis data. Komputer kasir ada di tempat umum dan dipakai banyak orang. Ia hanya bicara dengan aplikasi web, dan aplikasi itulah yang memeriksa haknya.

Aturan 5 sebenarnya sudah tercakup aturan 6. Ia ditulis supaya alasannya terbaca, dan supaya tidak ada yang menambah "izinkan kasir ke internet" tanpa berpikir.

Balasannya tidak perlu aturan sendiri kalau firewallnya **stateful**.`
    },
    {
      petunjuk: 'Satu kejadian biasa tidak mencurigakan. Kejadian apa yang mencurigakan kalau terjadi berurutan?',
      jawab: `**Skenario 1: nilai diubah dari akun yang dicuri.** Gagal masuk minimal 5 kali, **lalu** berhasil dari alamat yang belum pernah dipakai akun itu, **lalu** mengubah nilai dalam 30 menit.

**Skenario 2: data diambil pelan-pelan.** Satu akun membuka lebih dari 200 profil mahasiswa yang berbeda dalam sehari, padahal biasanya di bawah 20.`,
      bahasa: 'python',
      kode: `kejadian = [(1, "dosen_x", "gagal"), (1, "dosen_x", "gagal"), (2, "dosen_x", "gagal"), (2, "dosen_x", "gagal"), (3, "dosen_x", "gagal"),
            (4, "dosen_x", "masuk_alamat_baru"), (9, "dosen_x", "ubah_nilai"),
            (5, "dosen_y", "gagal"), (6, "dosen_y", "masuk"), (8, "dosen_y", "ubah_nilai")]
def skenario1(log):
    for akun in sorted({a for _, a, _ in log}):
        milik = sorted((m, j) for m, a, j in log if a == akun)
        masuk = [m for m, j in milik if j == "masuk_alamat_baru"]
        for m in masuk:
            gagal = sum(j == "gagal" and m - 10 <= t <= m for t, j in milik)
            if gagal >= 5 and any(j == "ubah_nilai" and m <= t <= m + 30 for t, j in milik):
                yield f"TINGGI {akun}: {gagal} kali gagal, masuk dari alamat baru, lalu mengubah nilai"
print(*skenario1(kejadian), sep="\\n")`,
      keluaran: 'TINGGI dosen_x: 5 kali gagal, masuk dari alamat baru, lalu mengubah nilai',
      catatan: `\`dosen_y\` salah ketik sekali lalu mengubah nilai, dan tidak menimbulkan peringatan. Kalau setiap perubahan nilai diberi peringatan, tidak ada yang akan membacanya.

**Tindakannya ditulis di muka:** hentikan sesinya, telepon pemilik akunnya, dan tahan perubahan nilainya sampai dijawab.`
    },
    {
      petunjuk: 'Lihat cara masuk dan cara menyebarnya.',
      jawab: `| Program | Jenis | Alasannya |
|---|---|---|
| Program bajakan yang mencuri kata sandi | **trojan**, dengan muatan spyware | menyamar sebagai program yang diinginkan, dan pengguna memasangnya sendiri |
| Menyebar lewat celah jaringan | **worm** | menyebar tanpa ada yang mengklik apa pun |
| Dokumen berisi makro | **trojan** atau **virus makro** | trojan kalau hanya menyamar. Virus kalau makronya menyalin diri ke dokumen lain |

**Satu program bisa masuk beberapa golongan.** Golongannya menjawab pertanyaan yang berbeda: trojan dan worm tentang **cara masuk**, sedangkan spyware dan ransomware tentang **apa yang dilakukannya** setelah di dalam.

**Yang menahan masing-masing juga berbeda.** Worm ditahan pembaruan dan pemisahan jaringan. Trojan ditahan dengan tidak memasang dari sumber sembarangan. Makro ditahan dengan mematikannya untuk berkas dari internet.`
    },
    {
      petunjuk: 'Tiga salinan, dua jenis media, satu di tempat lain. Yang mana yang tidak terus-menerus tersambung?',
      jawab: `| Salinan | Media | Tempat | Biaya |
|---|---|---|---|
| 1. Berkas kerja | SSD laptop | bersamamu | Rp0 |
| 2. Awan dengan riwayat versi, atau repositori Git **privat** | awan | tempat lain | Rp0 |
| 3. Diska lepas 32 GB, setiap Minggu malam, lalu **dicabut** | flash | laci kamar | sekitar Rp60.000 sekali |

**Kenapa nomor 3 harus dicabut:** ransomware mengenkripsi semua yang terlihat dari laptopmu. Folder awan yang disinkronkan otomatis juga ikut terisi versi rusaknya, dan yang menyelamatkannya hanya riwayat versi.

**Yang paling sering dilupakan: mencoba memulihkannya.** Sebulan sekali, buka satu berkas dari diska itu di komputer lain. Cadangan yang belum pernah dibuka baru berupa harapan.

**Yang ikut dicadangkan:** data mentah, kode, dan daftar pustakanya. Naskah yang selamat tanpa datanya tidak bisa dipertahankan di sidang.`
    },
    {
      petunjuk: 'Di VPN, pemeriksaan terjadi sekali di pintu. Di zero trust, terjadi di mana?',
      jawab: `| | VPN | Zero trust |
|---|---|---|
| Memulai kerja | nyalakan VPN, tunggu tersambung | buka aplikasinya langsung |
| Yang terlihat setelah masuk | seluruh jaringan kantor | hanya aplikasi yang menjadi haknya |
| Yang diperiksa | sandi, sekali di awal | identitas, keadaan perangkat, dan lokasi, **setiap kali** |
| Laptop yang belum diperbarui | tetap bisa masuk | diminta memperbarui dulu |
| Kalau akunnya dicuri | penyerang masuk ke jaringan | penyerang masuk ke beberapa aplikasi |

**Yang terasa lebih enak:** tidak ada VPN yang putus di tengah rapat, dan bekerja dari kafe sama saja dengan dari kantor.

**Yang terasa lebih merepotkan:** sesekali diminta membuktikan diri lagi, dan laptop pribadi yang tidak terdaftar mungkin ditolak.

Pindahnya biasanya bertahap, satu aplikasi demi satu. VPN tetap menyala untuk sistem lama yang belum bisa memeriksa identitas sendiri.`
    }
  ]
});

TOPICS.push({
  id: 'kaminfo-mitm-attack',
  judul: 'Penyadapan di Tengah (MITM) & Kerangka MITRE ATT&CK',
  kategori: 'kaminfo',
  tag: [
    'MITM',
    'ARP spoofing',
    'DNS spoofing',
    'HSTS',
    'sertifikat',
    'MITRE ATT&CK',
    'taktik',
    'teknik',
    'kill chain',
    'deteksi'
  ],
  ringkas: 'Bagaimana seseorang bisa duduk di tengah percakapanmu, cara mencegahnya, dan bahasa bersama untuk memetakan serangan.',
  fungsi: `**Kamu mengira berbicara dengan server. Server mengira berbicara denganmu. Keduanya benar-benar berbicara dengan orang ketiga.**

Terpakai di:

- **Wi-Fi umum** — alasan HTTPS wajib, bukan pilihan
- **Tim keamanan** — memetakan peringatan ke teknik yang dikenal
- **Menilai aturan deteksi** — bagian mana dari serangan yang belum terlihat
- **Laporan insiden** — menulis kejadian dengan istilah yang dipahami semua orang

Isi halaman ini untuk bertahan. Mencoba penyadapan di jaringan yang bukan milikmu melanggar hukum.`,
  feynman: {
    inti: `Kamu dan temanmu berkirim surat lewat tukang pos. Suatu hari tukang posnya palsu. Ia membuka suratmu, membacanya, mungkin mengubahnya, lalu menutupnya lagi. Kalian berdua tidak curiga.

Obatnya bukan mencari tukang pos yang jujur. Obatnya **segel** yang tidak bisa dipalsukan. Kalau segelnya rusak, suratnya dibuang. Segel itu **sertifikat**.

Lalu **ATT&CK**. Bayangkan buku besar berisi semua cara pencuri yang pernah tercatat: cara masuk, cara bersembunyi, cara membawa barang. Penjaga bisa membuka buku itu dan bertanya: "cara nomor ini, apakah kamera kita akan melihatnya?"`,
    istilah: [
      {
        awam: 'tukang pos palsu',
        teknis: 'penyerang di tengah (MITM)'
      },
      {
        awam: 'mengaku sebagai alamat tetangga',
        teknis: 'ARP spoofing'
      },
      {
        awam: 'segel yang tidak bisa dipalsukan',
        teknis: 'sertifikat TLS'
      },
      {
        awam: 'tujuan pencuri di satu tahap',
        teknis: 'taktik'
      },
      {
        awam: 'cara mencapainya',
        teknis: 'teknik'
      }
    ],
    uji: [
      'Kenapa ARP mudah dipalsukan?',
      'Kenapa HTTPS tetap aman walaupun lalu lintasnya lewat penyerang?',
      'Apa bedanya taktik dan teknik?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menjelaskan jalur MITM, memilih pencegahannya, mengenali tandanya, dan memetakan peringatan ke ATT&CK.',
    alat: [
      'Python 3',
      'Peramban, untuk memeriksa sertifikat',
      'Situs attack.mitre.org'
    ],
    langkah: [
      {
        judul: 'Tentukan letak penyerangnya',
        isi: 'Jaringan lokal, DNS, atau titik akses palsu.'
      },
      {
        judul: 'Periksa perlindungan di setiap lapisan',
        isi: 'Switch, DNS, TLS, lalu aplikasinya.'
      },
      {
        judul: 'Cari tandanya',
        isi: 'Satu alamat MAC yang mengaku memiliki dua IP.'
      },
      {
        judul: 'Petakan ke ATT&CK',
        isi: 'Tulis taktik, teknik, dan buktinya.'
      },
      {
        judul: 'Tandai yang belum terlihat',
        isi: 'Itulah daftar pekerjaan berikutnya.'
      }
    ],
    cek: [
      'Kamu bisa menjelaskan kenapa peringatan sertifikat tidak boleh dilewati',
      'Kamu punya tabel cakupan deteksi, termasuk yang kosong'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Cara penyerang sampai di tengah**

| Jalur | Yang terjadi | Pencegahan |
|---|---|---|
| ARP spoofing | mengaku memiliki IP gerbang di jaringan lokal | Dynamic ARP Inspection, DHCP snooping |
| DNS spoofing | nama yang benar dijawab dengan IP palsu | DNSSEC, DNS terenkripsi |
| Titik akses kembar | Wi-Fi palsu dengan nama yang sama | WPA-Enterprise, VPN |
| Menurunkan ke HTTP | mencegah peralihan ke HTTPS | HSTS |

**ARP** mudah dipalsukan karena jawabannya tidak diperiksa. Siapa pun di jaringan lokal boleh berkata "IP itu milikku".

**Kenapa TLS menghentikannya?**

Penyerang bisa meneruskan paketnya, tetapi tidak punya **sertifikat yang sah** untuk nama situsnya. Peramban memeriksa tiga hal: ditandatangani otoritas yang dipercaya, namanya cocok, dan masih berlaku. Salah satu gagal, muncul peringatan.

Yang meruntuhkannya biasanya manusia: menekan "lanjutkan saja", atau aplikasi yang mematikan pemeriksaan sertifikat supaya galatnya hilang.

**HSTS** memberi tahu peramban: "untuk situs ini, selalu HTTPS". Kunjungan pertama masih punya celah, kecuali situsnya masuk daftar *preload*.

**MITRE ATT&CK**

Basis pengetahuan terbuka tentang perilaku penyerang yang benar-benar pernah terjadi.

- **Taktik**: tujuannya, misalnya Initial Access (TA0001)
- **Teknik**: caranya, misalnya Phishing (T1566)
- **Subteknik**: rinciannya, misalnya lampiran berbahaya (T1566.001)

| Teknik | Kode |
|---|---|
| Brute Force | T1110 |
| Valid Accounts | T1078 |
| Exploit Public-Facing Application | T1190 |
| Adversary-in-the-Middle | T1557 |
| Data Encrypted for Impact | T1486 |

ARP spoofing punya subtekniknya sendiri, yaitu ARP Cache Poisoning (T1557.002).

ATT&CK diperbarui berkala, dan susunan taktiknya bisa berubah. Periksa versi terbaru di situsnya sebelum mengutip.

**Bedanya dengan Cyber Kill Chain**

Kill Chain dari Lockheed Martin berisi tujuh tahap berurutan, dari pengintaian sampai tujuan akhir. ATT&CK tidak mengharuskan urutan dan jauh lebih rinci. Kill Chain enak untuk bercerita, ATT&CK enak untuk memeriksa cakupan.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `from urllib.parse import urlsplit

def tujuan(url, hsts):
    u = urlsplit(url)
    return "https://" + u.netloc if u.scheme == "http" and u.netloc in hsts else url

hsts = set()
print("kunjungan 1:", tujuan("http://bank.test", hsts), " <- masih bisa dicegat")
hsts.add("bank.test")                     # server mengirim Strict-Transport-Security lewat HTTPS
print("kunjungan 2:", tujuan("http://bank.test", hsts))`,
      penjelasan: 'Setelah peramban mencatat HSTS, permintaan HTTP tidak pernah keluar dari komputermu. Daftar *preload* menutup celah di kunjungan pertama.'
    }
  ],
  kode: {
    python: String.raw`from collections import defaultdict

# 1. Mendeteksi ARP yang mencurigakan dari catatan jaringan (data buatan)
CATATAN = [("08:00:01", "10.0.0.1", "aa:01"), ("08:00:05", "10.0.0.23", "bb:23"), ("08:00:09", "10.0.0.31", "cc:31"),
           ("08:14:40", "10.0.0.1", "cc:31"), ("08:14:41", "10.0.0.23", "cc:31"), ("08:20:00", "10.0.0.40", "dd:40")]
GERBANG = {"10.0.0.1": "aa:01"}

pemilik, milik = {}, defaultdict(set)
print("Pemeriksaan ARP")
for jam, ip, mac in CATATAN:
    if ip in GERBANG and mac != GERBANG[ip]:
        print(f"  {jam} BAHAYA  gerbang {ip} diaku oleh {mac}")
    elif ip in pemilik and pemilik[ip] != mac:
        print(f"  {jam} periksa {ip} berpindah dari {pemilik[ip]} ke {mac}")
    pemilik[ip] = mac
    milik[mac].add(ip)
for mac, ips in milik.items():
    if len(ips) > 1: print(f"  {mac} mengaku memiliki {len(ips)} alamat: {', '.join(sorted(ips))}")

# 2. Cakupan deteksi terhadap ATT&CK
TEKNIK = {"T1566": "Phishing", "T1190": "Exploit Public-Facing Application", "T1078": "Valid Accounts",
          "T1110": "Brute Force", "T1557": "Adversary-in-the-Middle", "T1486": "Data Encrypted for Impact"}
ATURAN = {"login gagal beruntun": ["T1110"], "pola injeksi SQL di URL": ["T1190"],
          "gerbang ARP berubah": ["T1557"], "login dari negara baru": ["T1078"]}
terlihat = defaultdict(list)
for aturan, kode in ATURAN.items():
    for k in kode: terlihat[k].append(aturan)

print("\nCakupan deteksi")
for k, nama in TEKNIK.items():
    print(f"  {k} {nama:<34} {', '.join(terlihat[k]) or '--- belum ada ---'}")
ada = sum(bool(terlihat[k]) for k in TEKNIK)
print(f"  {ada} dari {len(TEKNIK)} teknik punya aturan")`
  },
  output: `Pemeriksaan ARP
  08:14:40 BAHAYA  gerbang 10.0.0.1 diaku oleh cc:31
  08:14:41 periksa 10.0.0.23 berpindah dari bb:23 ke cc:31
  cc:31 mengaku memiliki 3 alamat: 10.0.0.1, 10.0.0.23, 10.0.0.31

Cakupan deteksi
  T1566 Phishing                           --- belum ada ---
  T1190 Exploit Public-Facing Application  pola injeksi SQL di URL
  T1078 Valid Accounts                     login dari negara baru
  T1110 Brute Force                        login gagal beruntun
  T1557 Adversary-in-the-Middle            gerbang ARP berubah
  T1486 Data Encrypted for Impact          --- belum ada ---
  4 dari 6 teknik punya aturan`,
  proyek: [
    {
      nama: 'Menghubungkan aturan IDS dengan ATT&CK (percobaan untuk catatan ini)',
      isi: `Setelah menulis aturan Suricata, langkah berikutnya adalah bertanya: aturan ini menangkap teknik yang mana? Contoh kode membuat tabelnya. Dua baris kosong di sana lebih berharga daripada empat yang terisi, karena menunjukkan apa yang **tidak** akan kamu lihat.

Punya aturan juga belum berarti terdeteksi. Uji setiap aturan di lingkungan latihanmu sendiri sebelum menandainya sebagai tercakup.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menganggap Wi-Fi berkata sandi sudah aman dari penyadapan.',
      kenapa: 'Orang lain yang punya kata sandinya berada di jaringan yang sama denganmu.',
      benar: 'Andalkan TLS, dan pakai VPN kalau aplikasinya tidak jelas.'
    },
    {
      salah: 'Mematikan pemeriksaan sertifikat supaya galatnya hilang.',
      kenapa: 'Enkripsinya masih ada, tetapi bisa jadi kamu terenkripsi ke penyerangnya.',
      benar: 'Perbaiki sertifikatnya, atau tambahkan otoritas internalmu ke daftar tepercaya.'
    },
    {
      salah: 'Mengejar cakupan ATT&CK 100 persen.',
      kenapa: 'Tidak semua teknik cocok dengan sistemmu, dan sebagian tidak bisa dideteksi dengan andal.',
      benar: 'Dahulukan teknik yang paling mungkin dipakai terhadap organisasimu.'
    }
  ],
  analogi: `Penerjemah di antara dua orang.

Kalian tidak mengerti bahasa satu sama lain, jadi percaya sepenuhnya pada penerjemah. Ia bisa mengubah isi pembicaraan sesukanya. **TLS** seperti kalian berdua punya kata sandi rahasia yang bisa saling dibuktikan, sehingga penerjemah tinggal menjadi pengantar suara. **ATT&CK** adalah buku berisi semua tipuan penerjemah yang pernah ketahuan.`,
  latihan: [
    'Jelaskan langkah demi langkah bagaimana ARP spoofing menaruh penyerang di tengah, lalu di langkah mana TLS menghentikannya.',
    'Peramban menampilkan peringatan sertifikat di Wi-Fi kafe. Sebutkan dua penyebab yang mungkin dan apa yang harus dilakukan.',
    'Petakan ke taktik dan teknik ATT&CK: surel berisi lampiran jahat, 500 percobaan login, dan berkas yang tiba-tiba terenkripsi.',
    'Apa yang dilindungi HSTS dan apa yang tidak?',
    'Buat tabel cakupan untuk lima aturan IDS yang pernah kamu tulis. Teknik apa yang belum tertutup?'
  ],
  kunci: [
    {
      petunjuk: 'Siapa yang mengaku sebagai gerbang? Lalu ikuti satu permintaan HTTPS sampai peramban menerima sertifikat.',
      jawab: `1. Korban bertanya ke jaringan: "siapa pemilik 10.0.0.1 (gerbang)?"
2. Penyerang terus-menerus menjawab "aku", dengan alamat MAC-nya. ARP tidak memeriksa kebenarannya
3. Tabel ARP korban sekarang salah. Paket yang seharusnya ke gerbang sampai ke penyerang
4. Penyerang melakukan hal yang sama kepada gerbang, supaya balasannya juga lewat dirinya
5. Penyerang meneruskan semuanya, sehingga internet korban tetap terasa normal
6. Korban membuka \`https://bank.example\`. Penyerang berada di tengah, dan **harus menunjukkan sertifikat** untuk nama itu
7. **Di sinilah TLS menghentikannya.** Penyerang tidak punya sertifikat yang ditandatangani otoritas tepercaya untuk nama bank itu. Peramban menampilkan peringatan dan berhenti

**Pilihan penyerang yang tersisa** hanya meneruskan paketnya tanpa bisa membacanya. Ia masih tahu korban berhubungan dengan alamat mana, tetapi tidak tahu isinya.

ARP spoofing-nya sendiri tetap berhasil. TLS tidak mencegah orang duduk di tengah. Ia membuat duduk di tengah tidak berguna.`
    },
    {
      petunjuk: 'Ada penyebab yang tidak jahat, dan ada yang jahat. Dari peringatannya saja, bisakah kamu membedakannya?',
      jawab: `**Dua penyebab yang mungkin:**

1. **Halaman masuk Wi-Fi** (*captive portal*) membelokkan permintaanmu ke halamannya sendiri sebelum kamu diberi internet
2. **Ada yang menyadap**, dan menyodorkan sertifikat buatannya

Penyebab ketiga yang sering: jam di laptopmu salah, sehingga semua sertifikat terlihat belum atau sudah tidak berlaku.

**Yang harus dilakukan:**

- **Jangan menekan "lanjutkan".** Dari peringatannya, kamu tidak bisa membedakan nomor 1 dan 2
- Buka alamat HTTP biasa yang memang tidak rahasia, misalnya \`http://neverssl.com\`, untuk memunculkan halaman masuknya
- Setelah masuk, coba lagi. Kalau peringatannya hilang, itu nomor 1
- Kalau masih muncul, pakai data seluler, dan jangan masuk ke akun apa pun di Wi-Fi itu`
    },
    {
      petunjuk: 'Tanyakan dua hal: apa tujuannya (taktik), dan bagaimana caranya (teknik)?',
      jawab: `| Kejadian | Taktik | Teknik |
|---|---|---|
| Surel berisi lampiran jahat | Initial Access (TA0001) | Phishing, lampiran (T1566.001) |
| 500 percobaan masuk | Credential Access (TA0006) | Brute Force (T1110) |
| Berkas tiba-tiba terenkripsi | Impact (TA0040) | Data Encrypted for Impact (T1486) |

**Rincian yang mengubah subtekniknya:** 500 percobaan ke **satu** akun adalah *password guessing* (T1110.001). Satu sandi dicoba ke 500 akun adalah *password spraying* (T1110.003), dan pembatas per akun tidak melihatnya.

**Yang hilang di antara baris kedua dan ketiga** justru yang paling menarik. Dari masuk sampai mengenkripsi, penyerangnya pasti melakukan beberapa hal lain, misalnya mencari berkas dan mematikan cadangan. Kalau hanya ketiga kejadian itu yang terlihat di log, sebagian perbuatannya tidak terekam.`
    },
    {
      petunjuk: 'HSTS adalah pesan dari situs kepada peramban. Kapan pesan itu pertama kali sampai?',
      jawab: `**Yang dilindungi:**

- Penurunan ke HTTP. Peramban mengubah \`http://\` menjadi \`https://\` sendiri, sebelum mengirim apa pun
- Pengguna yang menekan "lanjutkan saja". Untuk situs dengan HSTS, tombol itu tidak ditampilkan

**Yang tidak dilindungi:**

- **Kunjungan pertama**, sebelum peramban pernah menerima pesannya, kecuali situsnya masuk daftar *preload*
- **Nama yang mirip.** \`bank-example.com\` milik penipu bisa punya sertifikat yang sah, bahkan HSTS-nya sendiri
- Celah di dalam situsnya, dan malware di laptop penggunanya

**Hati-hati memasangnya:** \`max-age\` yang panjang tidak bisa ditarik kembali dari peramban yang sudah menerimanya. Kalau setelah itu HTTPS-nya bermasalah, situsnya tidak bisa dibuka sama sekali. Mulai dari beberapa jam, lalu naikkan.`
    },
    {
      petunjuk: 'Tulis tekniknya di sebelah setiap aturan. Berapa teknik yang berbeda?',
      bahasa: 'python',
      kode: `from collections import defaultdict
aturan = [("UNION SELECT di URI", "T1190"), ("perintah shell di formulir ping", "T1190"), ("20 gagal masuk dalam semenit", "T1110"),
          ("SYN ke banyak port", "T1046"), ("banjir SYN ke satu port", "T1499")]
nama = {"T1190": "Exploit Public-Facing Application", "T1110": "Brute Force", "T1046": "Network Service Discovery", "T1499": "Endpoint Denial of Service",
        "T1566": "Phishing", "T1078": "Valid Accounts", "T1557": "Adversary-in-the-Middle", "T1486": "Data Encrypted for Impact"}
tutup = defaultdict(list)
for a, t in aturan:
    tutup[t].append(a)
for t, n in nama.items():
    print(f"{t} {n:<36}{'; '.join(tutup[t]) or '--- belum ada ---'}")`,
      keluaran: `T1190 Exploit Public-Facing Application   UNION SELECT di URI; perintah shell di formulir ping
T1110 Brute Force                         20 gagal masuk dalam semenit
T1046 Network Service Discovery           SYN ke banyak port
T1499 Endpoint Denial of Service          banjir SYN ke satu port
T1566 Phishing                            --- belum ada ---
T1078 Valid Accounts                      --- belum ada ---
T1557 Adversary-in-the-Middle             --- belum ada ---
T1486 Data Encrypted for Impact           --- belum ada ---`,
      catatan: `**Lima aturan, empat teknik.** Dua aturan pertama menutup teknik yang sama.

**Yang belum tertutup, dan kenapa:**

- **Valid Accounts** paling berbahaya. Orang yang masuk dengan sandi curian terlihat seperti pengguna biasa, dan IDS jaringan tidak bisa membedakannya. Butuh log aplikasi
- **Phishing** terjadi di surel, dan isinya terenkripsi saat melewati jaringan
- **Adversary-in-the-Middle** lewat ARP terjadi di lapisan bawah. Yang melihatnya paling baik adalah switch-nya sendiri
- **Data Encrypted for Impact** terjadi di dalam cakram, bukan di jaringan

Keempatnya sulit dilihat dari lalu lintas web. Jadi menambah aturan keenam tidak akan menutupnya. Yang dibutuhkan adalah **sumber log yang lain**.`
    }
  ]
});
