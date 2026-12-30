/* ============================================================
   kategori.js — daftar mata kuliah & urutannya di sidebar.
   Urutan di sini menentukan urutan tampil: disusun per semester.

   Menambah mata kuliah baru? Tambahkan satu blok di sini, lalu
   buat berkas materinya di /data dan daftarkan di index.html.
   ============================================================ */

KATEGORI.push(
  {
    id: 'logika',
    nama: 'Logika Informatika',
    ringkas: 'Semester 1 — proposisi, tabel kebenaran, inferensi, kuantor, himpunan.'
  },
  {
    id: 'algoritma',
    nama: 'Algoritma dan Pemrograman',
    ringkas: 'Semester 1 — variabel, percabangan, perulangan, fungsi, pointer, sorting.'
  },
  {
    id: 'basis-data',
    nama: 'Basis Data',
    ringkas: 'Semester 1 — ERD, DDL, DML, SELECT, JOIN, view, trigger, DCL, normalisasi.'
  },
  {
    id: 'orkom',
    nama: 'Organisasi dan Struktur Komputer',
    ringkas: 'Semester 1 — arsitektur vs organisasi, CPU, siklus instruksi, memori, cache, bus.'
  },
  {
    id: 'pti',
    nama: 'Pengantar Teknologi Informasi',
    ringkas: 'Semester 1 — komponen sistem informasi, jaringan, web, keamanan, etika TI.'
  },
  {
    id: 'matematika-dasar',
    nama: 'Matematika Dasar',
    ringkas: 'Semester 1 — relasi dan fungsi, sifat relasi, limit fungsi, limit tak hingga.'
  },
  {
    id: 'struktur-data',
    nama: 'Struktur Data',
    ringkas: 'Semester 2 — linked list, stack, queue, hash, tree, heap, graph.'
  },
  {
    id: 'basis-data-2',
    nama: 'Basis Data II',
    ringkas: 'Semester 2 — PL/SQL Oracle: blok, procedure, kontrol alur, exception, cursor.'
  },
  {
    id: 'sistem-operasi',
    nama: 'Sistem Operasi',
    ringkas: 'Semester 2 — proses, thread, penjadwalan CPU, sinkronisasi, deadlock, memori.'
  },
  {
    id: 'web-desain',
    nama: 'Web Desain',
    ringkas: 'Semester 2 — HTML semantik, CSS selector & box model, flexbox, responsif, DOM.'
  },
  {
    id: 'matematika-diskrit',
    nama: 'Matematika Diskrit',
    ringkas: 'Semester 2 — permutasi, kombinasi, dan brute force pada ruang pencarian.'
  },
  {
    id: 'probstat',
    nama: 'Probabilitas dan Statistika',
    ringkas: 'Semester 2 — meringkas data tanpa menyesatkan, peluang bersyarat, Bayes, dan penarikan kesimpulan.'
  },
  {
    id: 'ecommerce',
    nama: 'E-Commerce',
    ringkas: 'Semester 2 — model bisnis daring, efek jaringan, corong konversi, dan kepercayaan pembeli.'
  },
  {
    id: 'oop',
    nama: 'Pemrograman Berorientasi Objek',
    ringkas: 'Semester 3 — class, object, pewarisan, polymorphism, abstraksi.'
  },
  {
    id: 'kecerdasan-buatan',
    nama: 'Kecerdasan Buatan',
    ringkas: 'Semester 3 — representasi pengetahuan, sistem pakar, JST, algoritma genetika, NLP, LLM.'
  },
  {
    id: 'jaringan-komputer',
    nama: 'Jaringan Komputer',
    ringkas: 'Semester 3 — model OSI & TCP/IP, pengalamatan IP, subnetting, dan analisis paket.'
  },
  {
    id: 'pemrograman-web',
    nama: 'Pemrograman Web',
    ringkas: 'Semester 3 — PHP, client-server, MVC, dan framework CodeIgniter.'
  },
  {
    id: 'ads',
    nama: 'Analisis & Desain Sistem',
    ringkas: 'Semester 3 — kebutuhan sistem, use case, activity diagram, class diagram, mockup.'
  },
  {
    id: 'aljabar-linear',
    nama: 'Aljabar Linear',
    ringkas: 'Semester 3 — vektor, matriks sebagai tindakan, sistem persamaan linear, dan eigenvector.'
  },
  {
    id: 'data-mining',
    nama: 'Data Mining',
    ringkas: 'Semester 4 — persiapan data, association rules, klasifikasi, dan clustering.'
  },
  {
    id: 'spk',
    nama: 'Sistem Pendukung Keputusan',
    ringkas: 'Semester 4 — konsep SPK, metode SAW, Weighted Product, dan TOPSIS.'
  },
  {
    id: 'rpl',
    nama: 'Rekayasa Perangkat Lunak',
    ringkas: 'Semester 4 — SDLC, model Waterfall, SRS, perancangan, dan pengujian.'
  },
  {
    id: 'imk',
    nama: 'Interaksi Manusia & Komputer',
    ringkas: 'Semester 4 — prinsip usability, heuristik Nielsen, dan evaluasi antarmuka.'
  },
  {
    id: 'multimedia',
    nama: 'Teknologi Multimedia',
    ringkas: 'Semester 4 — representasi gambar, audio, video, dan kompresi.'
  },
  {
    id: 'forensik',
    nama: 'Komputer Forensik',
    ringkas: 'Semester 4 — bukti digital, chain of custody, hashing, dan steganografi.'
  },
  {
    id: 'fuzzy',
    nama: 'Logika Fuzzy',
    ringkas: 'Semester 4 — derajat keanggotaan, operator fuzzy, dan inferensi Mamdani, Sugeno, Tsukamoto.'
  },
  {
    id: 'pemweb2',
    nama: 'Pemrograman Web II',
    ringkas: 'Semester 4 — basis data di sisi peladen, CRUD, dan keamanan aplikasi web.'
  },
  {
    id: 'sisfo',
    nama: 'Sistem Informasi',
    ringkas: 'Semester 5 — konsep sistem, data jadi informasi, dan klasifikasi sistem informasi di organisasi.'
  },
  {
    id: 'ukpl',
    nama: 'Uji Kualitas Perangkat Lunak',
    ringkas: 'Semester 5 — STLC, teknik black/white/grey box, cakupan, dan otomatisasi pengujian.'
  },
  {
    id: 'mpi',
    nama: 'Manajemen Proyek Informatika',
    ringkas: 'Semester 5 — lingkup, jalur kritis, risiko, earned value, dan Scrum untuk proyek perangkat lunak.'
  },
  {
    id: 'audit',
    nama: 'Audit Sistem Informasi',
    ringkas: 'Semester 5 — risiko audit, pengendalian internal, tata kelola TI, CAAT, dan kelangsungan usaha.'
  },
  {
    id: 'mobile',
    nama: 'Pemrograman Mobile',
    ringkas: 'Semester 5 — Kotlin & Jetpack Compose, lalu Dart & Flutter untuk lintas peron.'
  },
  {
    id: 'kwu',
    nama: 'Kewirausahaan',
    ringkas: 'Semester 5 — pola pikir wirausaha, gagasan usaha, pemasaran, keuangan, dan rencana bisnis.'
  },
  {
    id: 'kaminfo',
    nama: 'Keamanan Informasi',
    ringkas: 'Semester 5 — CIA & risiko, kriptografi terapan, autentikasi & hak akses, serta SMKI.'
  },
  {
    id: 'metpen',
    nama: 'Metode Penelitian Informatika',
    ringkas: 'Semester 6 — celah & pertanyaan penelitian, SLR/PRISMA, desain eksperimen, kuesioner, uji statistik, dan menulis artikel.'
  },
  {
    id: 'hukum-etika',
    nama: 'Hukum dan Etika',
    ringkas: 'Semester 6 — kode etik profesi, UU ITE & KUHP baru, pelindungan data pribadi, hak cipta & lisensi perangkat lunak, serta etika AI.'
  },
  {
    id: 'infra-ti',
    nama: 'Infrastruktur Teknologi Informasi',
    ringkas: 'Semester 6 — lapisan & kapasitas infrastruktur, virtualisasi & kontainer, cloud, penyimpanan & cadangan, ketersediaan tinggi, serta pusat data & pemantauan.'
  },
  {
    id: 'kriptografi',
    nama: 'Kriptografi',
    ringkas: 'Pilihan — sandi klasik & kriptanalisis, bilangan acak, mode operasi sandi blok, fungsi hash, matematika RSA & Diffie-Hellman, serta tanda tangan digital & PKI.'
  },
  {
    id: 'game',
    nama: 'Pemrograman Game',
    ringkas: 'Pilihan — game loop & waktu, input & state machine, deteksi tabrakan, keacakan & konten prosedural, serta desain game & kurva kesulitan.'
  },
  {
    id: 'tertanam',
    nama: 'Pemrograman Sistem Tertanam',
    ringkas: 'Pilihan — memilih mikrokontroler, GPIO/ADC/PWM, ADC & DAC dari dalam, interupsi & timer, penjadwalan & RTOS, hemat daya, UART/I2C/SPI, dan DMA.'
  },
  {
    id: 'kinerja',
    nama: 'Analisa Kinerja Sistem',
    ringkas: 'Pilihan — metrik & persentil, metodologi pengukuran, hukum operasional, teori antrean, perencanaan kapasitas, serta diagnosis bottleneck & profiling.'
  },
  {
    id: 'tersebar',
    nama: 'Sistem Tersebar',
    ringkas: 'Pilihan — kegagalan parsial & idempotensi, jam logis, replikasi & CAP, konsensus & Raft, partisi data, serta transaksi tersebar.'
  },
  {
    id: 'ml',
    nama: 'Machine Learning',
    ringkas: 'Pilihan — overfitting & regularisasi, gradient descent, evaluasi klasifikasi, random forest, SVM & kernel, serta klasterisasi & PCA.'
  },
  {
    id: 'citra',
    nama: 'Pengolahan Citra Digital',
    ringkas: 'Pilihan — histogram, penapisan & derau, deteksi tepi, segmentasi Otsu, morfologi & ciri bentuk, serta ranah frekuensi.'
  },
  {
    id: 'teks',
    nama: 'Text Mining',
    ringkas: 'Pilihan — praproses bahasa Indonesia, pencarian TF-IDF & BM25, analisis sentimen, pemodelan topik, vektor kata, serta ekstraksi informasi.'
  },
  {
    id: 'ga',
    nama: 'Algoritma Genetika',
    ringkas: 'Pilihan — seleksi & elitisme, kromosom urutan (TSP), kendala, kromosom real, multi-objektif (NSGA-II), serta cara menilai GA dengan adil.'
  },
  {
    id: 'jst',
    nama: 'Jaringan Syaraf Tiruan',
    ringkas: 'Pilihan — Hebb, Perceptron & Adaline, inisialisasi bobot, pengoptimal, SOM & LVQ, Hopfield, serta RNN, LSTM & attention.'
  },
  {
    id: 'pakar',
    nama: 'Sistem Pakar',
    ringkas: 'Pilihan — verifikasi basis aturan, certainty factor, Bayes, Dempster-Shafer, mesin inferensi, serta penjelasan & evaluasi.'
  },
  {
    id: 'aa',
    nama: 'Analisis Algoritma',
    ringkas: 'Pilihan — Teorema Master & batas bawah, amortisasi, greedy, DP pada urutan, branch and bound, serta P, NP & hampiran.'
  },
  {
    id: 'oto',
    nama: 'Teori Bahasa dan Otomata',
    ringkas: 'Pilihan — DFA, NFA & regex, batas bahasa regular, tata bahasa bebas konteks, pengurai & kompilator mini, serta mesin Turing.'
  },
  {
    id: 'pola',
    nama: 'Pengenalan Pola',
    ringkas: 'Pilihan — keputusan Bayes, LDA & QDA, ekstraksi fitur, templat & DTW, Hidden Markov Model, serta campuran Gauss & EM.'
  },
  {
    id: 'dw',
    nama: 'Data Warehouse',
    ringkas: 'Pilihan — pemodelan dimensional, SCD, ETL yang aman diulang, kubus OLAP, penyimpanan kolom, serta arsitektur & definisi metrik.'
  },
  {
    id: 'nf',
    nama: 'Neuro Fuzzy',
    ringkas: 'Pilihan — neuron fuzzy, ANFIS lima lapis, pelatihan hibrida, banyaknya aturan, Wang-Mendel, serta klasifikasi yang terbaca.'
  },
  {
    id: 'sig',
    nama: 'Sistem Informasi Geografis',
    ringkas: 'Pilihan — koordinat & proyeksi, data vektor, indeks spasial, raster & lereng, interpolasi, serta peta web & privasi lokasi.'
  },
  {
    id: 'crm',
    nama: 'Customer Relationship Management (CRM)',
    ringkas: 'Pilihan — data pelanggan kembar, corong penjualan, nilai pelanggan, uplift, layanan & NPS, serta program loyalitas.'
  },
  {
    id: 'erp',
    nama: 'Enterprise Resource Planning (ERP)',
    ringkas: 'Pilihan — integrasi dokumen, pengadaan, MRP, kapasitas & penjadwalan, pemisahan tugas, serta implementasi & migrasi.'
  },
  {
    id: 'akun',
    nama: 'Pengantar Akuntansi',
    ringkas: 'Pilihan — debit & kredit, buku besar, penyesuaian, laporan keuangan, nilai persediaan, serta biaya untuk keputusan.'
  },
  {
    id: 'rt',
    nama: 'Pemrograman Waktu Nyata',
    ringkas: 'Pilihan — tenggat & jitter, waktu respons & EDF, pewarisan prioritas, WCET, kejadian aperiodik, CAN & watchdog, serta SDL & MSC.'
  },
  {
    id: 'med',
    nama: 'Informatika Medik',
    ringkas: 'Pilihan — rekam medis elektronik, FHIR & SATUSEHAT, menilai tes, pendukung keputusan klinis, EKG, citra medis, serta telemedisin.'
  },
  {
    id: 'kapsel',
    nama: 'Kapita Selekta Informatika',
    ringkas: 'Pilihan — attention, RAG & agen, MLOps, komputasi kuantum, privasi diferensial, serta kuantisasi & energi.'
  },
  {
    id: 'kommas',
    nama: 'Komputer dan Masyarakat',
    ringkas: 'Pilihan — kesenjangan digital, kabar keliru, algoritma linimasa, otomasi kerja, pengawasan, serta kegagalan sistem.'
  },
  {
    id: 'rust',
    nama: 'Rust',
    ringkas: 'Bahasa — kepemilikan, meminjam, enum & match, galat, iterator, trait, penunjuk cerdas, konkurensi, dan satu proyek kecil.'
  },
  {
    id: 'typescript',
    nama: 'TypeScript',
    ringkas: 'Bahasa — tipe & strict, objek & fungsi, null, union, generik, kelas & modul, validasi data, async, dan satu proyek kecil.'
  },
  {
    id: 'lanjutan',
    nama: 'Materi Pelengkap',
    ringkas: 'Di luar silabus — Big-O, sorting O(n log n), dynamic programming, Dijkstra.'
  },
  /* ---- Hanya di Teknik Komputer ---- */
  { id: 'sisdig', nama: 'Sistem Digital', ringkas: 'Khusus — kode bilangan, peta Karnaugh, dekoder, flip-flop, pencacah, mesin keadaan, ADC & DAC, dan FPGA.' },
  { id: 'dasar-siskom', nama: 'Dasar Sistem Komputer', ringkas: 'Khusus — komponen PC, proses menyala, catu daya & pendingin, penyimpanan, dari kode ke mesin, dan mencari kerusakan.' },
  { id: 'elektronika', nama: 'Elektronika Dasar', ringkas: 'Khusus — Ohm & Kirchhoff, Thevenin, RC, dioda, catu daya, transistor, MOSFET, op-amp, filter, dan alat ukur.' },
  { id: 'fisika-1', nama: 'Fisika 1', ringkas: 'Khusus — satuan & vektor, gerak, gaya, energi, momentum, rotasi, getaran, fluida, kalor, gelombang, dan optik.' },
  { id: 'komdat', nama: 'Komunikasi Data', ringkas: 'Khusus — kapasitas kanal, media, pengodean saluran, modulasi, derau, serial, multiplexing, akses jamak, dan bus industri.' },
  { id: 'kalkulus', nama: 'Kalkulus', ringkas: 'Khusus — bilangan kompleks, persamaan diferensial orde dua, Laplace, deret Fourier, kalkulus vektor, dan integral garis.' },
  { id: 'fisika-2', nama: 'Fisika 2', ringkas: 'Khusus — medan listrik, kapasitor, medan magnet, induksi, arus bolak-balik, gelombang elektromagnetik, dan semikonduktor.' },
  { id: 'uji-siskom', nama: 'Uji Kualitas Sistem Komputer', ringkas: 'Khusus — keandalan & MTBF, uji papan sirkuit, hardware-in-the-loop, uji lingkungan & kelistrikan, dan uji penerimaan.' },
  { id: 'kendali', nama: 'Sistem Kendali', ringkas: 'Khusus — loop tertutup, fungsi alih, respons waktu, kestabilan, root locus, Bode, PID, kendali digital, dan ruang keadaan.' },
  { id: 'iot', nama: 'Internet of Things', ringkas: 'Khusus — arsitektur, sensor, MQTT, CoAP & HTTP, konektivitas, umur baterai, data deret waktu, keamanan, dan OTA.' },
  { id: 'numerik', nama: 'Metode Numerik', ringkas: 'Khusus — galat, akar persamaan, sistem linear, interpolasi, regresi, turunan & integral numerik, persamaan diferensial, dan optimasi.' },
  { id: 'rsbk', nama: 'Rekayasa Sistem Berbasis Komputer', ringkas: 'Khusus — siklus hidup & V-model, kebutuhan, arsitektur & timbang pilihan, SysML, antarmuka, keandalan, keselamatan, dan V&V.' },
  { id: 'robotika', nama: 'Kontrol dan Robotika', ringkas: 'Khusus — transformasi koordinat, kinematika, robot beroda, aktuator, filter Kalman, perencanaan jalur, dan ROS 2.' },
  { id: 'smart-farming', nama: 'Smart Farming dan Akuakultur', ringkas: 'Khusus — sensor tanah & air, irigasi otomatis, rumah kaca, kualitas air kolam, citra tanaman, dan hitung untung rugi.' },
  { id: 'scm', nama: 'Supply Chain Management', ringkas: 'Khusus — peramalan, persediaan, gudang & RFID, rute, jaringan lokasi, pemasok, dan ketertelusuran.' },
  { id: 'sis-kesehatan', nama: 'Sistem Kesehatan', ringkas: 'Khusus — merancang alat kesehatan, oksimeter, tensimeter, pompa infus & alarm, deteksi jatuh, dan membuktikan alatnya bekerja.' },
  { id: 'sis-tani', nama: 'Sistem Pertanian dan Perikanan', ringkas: 'Khusus — pemberi pakan otomatis, pompa & tenaga surya, percobaan lahan, pascapanen, serta sonar & tangkapan lestari.' },
  { id: 'sis-pabrik', nama: 'Sistem Manufaktur Industri', ringkas: 'Khusus — PLC, mesin berurutan, SCADA & alarm, OEE, kendali mutu, dan perawatan prediktif.' }
);

/* ============================================================
   Jurusan. Informatika disusun dari awalan `ringkas` di atas.
   Teknik Komputer ditulis di sini: id mata kuliah -> namanya di
   jurusan itu ('' = namanya sama). Praktikum digabung dengan
   teorinya, dan yang belum punya topik tidak ditampilkan.

   Mata kuliah yang hanya ada di Teknik Komputer memakai awalan
   `ringkas` "Khusus — ".
   ============================================================ */
JURUSAN.push(
  { id: 'if', nama: 'Informatika', awalan: '' },
  {
    id: 'tk', nama: 'Teknik Komputer', awalan: 'tk-', tanpaPrasyarat: true,
    susunan: {
      'Semester 1': { algoritma: 'Pemrograman Dasar', sisdig: '', 'matematika-dasar': '', pti: 'Teknologi Komputer' },
      'Semester 2': {
        'struktur-data': 'Algoritma dan Struktur Data', 'dasar-siskom': '', elektronika: '', 'fisika-1': '',
        'jaringan-komputer': '', 'aljabar-linear': 'Aljabar Linier dan Matriks'
      },
      'Semester 3': {
        orkom: 'Organisasi dan Arsitektur Komputer', oop: '', 'basis-data': 'Sistem Basis Data', komdat: '',
        'kecerdasan-buatan': 'Sistem Cerdas', kalkulus: '', 'matematika-diskrit': ''
      },
      'Semester 4': {
        tertanam: 'Sistem Mikrokontroler', 'fisika-2': '', probstat: '', 'web-desain': 'Pemrograman Web I: Tampilan',
        'pemrograman-web': 'Pemrograman Web I: Server', 'infra-ti': '', sisfo: 'Sistem Informasi Manajemen',
        'uji-siskom': '', ukpl: 'Uji Kualitas Sistem: Perangkat Lunak'
      },
      'Semester 5': {
        kendali: '', iot: '', numerik: '', kaminfo: 'Keamanan Jaringan Komputer', pemweb2: '', mpi: 'Manajemen Proyek',
        'hukum-etika': 'Etika Profesi'
      },
      'Semester 6': { rsbk: '', 'sistem-operasi': '', mobile: '', metpen: 'Metode Penelitian' },
      'Semester 7': { robotika: '', kwu: '' },
      'Mata Kuliah Pilihan': {
        med: 'Komputer Medis', 'smart-farming': '', scm: '', 'sis-kesehatan': '', 'sis-tani': '', 'sis-pabrik': ''
      }
    }
  }
);
