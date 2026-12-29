/* ============================================================
   uji-pencarian.js — menilai pencarian dengan pertanyaan nyata

     node tools/uji-pencarian.js

   Setiap baris: pertanyaan, lalu topik yang dianggap menjawabnya.
   Pertanyaan dan jawabannya ditulis sebelum hasilnya dilihat.
   Keluar dengan kode 1 kalau mutunya turun di bawah batas.
   ============================================================ */
const { TOPICS, KATEGORI } = require('./berkas-data.js').semua();
const Pencari = require('../js/cari.js');

const UJI = [
  ['kenapa program macet saling menunggu kunci', 'so-deadlock'],
  ['cara menyimpan kata sandi dengan aman', 'kripto-hash pti-keamanan pemweb2-keamanan kaminfo-kripto kaminfo-identitas'],
  ['menghitung peluang spam', 'probstat-peluang dm-klasifikasi-clustering teks-sentimen'],
  ['rute terpendek antar kota', 'dijkstra graph matdis-graf'],
  ['jaringan lambat di jam sibuk', 'kinerja-diagnosis kinerja-antrean kinerja-metrik multimedia-streaming'],
  ['cara mengurutkan data dengan cepat', 'sorting sorting-lanjutan'],
  ['fungsi yang memanggil dirinya sendiri', 'rekursi'],
  ['mencegah sql injection', 'pemweb2-keamanan pemweb2-oop-pdo kaminfo-owasp ukpl-kinerja-keamanan'],
  ['bedanya stack dan queue', 'stack queue'],
  ['cara membagi ip untuk beberapa ruangan', 'jarkom-ip-subnetting jarkom-vlsm-cidr'],
  ['menggabungkan dua tabel', 'basdat-join'],
  ['kenapa model bagus di latihan tapi jelek di data baru', 'ml-generalisasi metpen-eksperimen kb-backpropagation'],
  ['menghapus bintik pada foto', 'citra-filter citra-morfologi'],
  ['menyembunyikan pesan di dalam gambar', 'forensik-steganografi'],
  ['mengembalikan file yang terhapus', 'forensik-carving'],
  ['siapa yang boleh mengakses data', 'kaminfo-identitas basdat-dcl mobile-supabase-rls audit-kendali kaminfo-dasar'],
  ['berapa harga pokok supaya tidak rugi', 'kwu-bisnis-keuangan ecom-harga-iklan'],
  ['proyek molor dari jadwal', 'mpi-jadwal mpi-evm mpi-pdm'],
  ['membuat kuesioner yang benar', 'metpen-kuesioner'],
  ['data pribadi bocor apa hukumannya', 'he-pdp he-uu-ite'],
  ['boleh tidak menyalin kode dari github', 'he-lisensi he-hki'],
  ['tombol terlalu kecil susah ditekan', 'imk-fitts-hick imk-interaksi imk-manusia'],
  ['kenapa cpu butuh cache', 'orkom-cache orkom-pemetaan-cache orkom-cpu'],
  ['memperbaiki bit yang rusak', 'orkom-hamming'],
  ['server mati data tetap aman', 'iti-ketersediaan iti-penyimpanan tersebar-replikasi audit-kontinuitas'],
  ['form dikirim dua kali saat refresh', 'pemweb-form-prg'],
  ['mengunggah foto di php', 'pemweb-unggah'],
  ['tampilan rapi di hp', 'web-responsif'],
  ['memilih laptop terbaik dengan pembobotan', 'spk-saw-wp spk-topsis spk-ahp spk-pengantar spk-sensitivitas'],
  ['lampu led berkedip', 'tertanam-gpio tertanam-mikrokontroler tertanam-interupsi tertanam-penjadwalan'],
  ['karakter menembus dinding', 'game-tabrakan'],
  ['turunan fungsi pangkat', 'matdas-turunan'],
  ['membuktikan rumus untuk semua bilangan', 'matdis-induksi-rekurens'],
  ['suhu agak panas bukan sekadar panas atau dingin', 'fuzzy-himpunan fuzzy-mamdani fuzzy-linguistik fuzzy-sugeno-tsukamoto'],
  ['chatgpt itu apa', 'kb-nlp-llm'],
  ['barang yang sering dibeli bersama', 'dm-asosiasi'],
  ['membuat laporan penelitian', 'metpen-menulis'],
  ['nilai rata rata terpengaruh data ekstrem', 'probstat-deskriptif'],
  ['pewarisan sifat dari kelas induk', 'inheritance'],
  ['bnary serach', 'searching tree-bst'],
  ['normalisai basis data', 'basdat-normalisasi'],
  ['enkirpsi kunci publik', 'kripto-kunci-publik kaminfo-kripto kripto-tanda-tangan'],
  ['password hash', 'kripto-hash kaminfo-identitas pemweb2-keamanan'],
  ['menguji aplikasi tanpa melihat kode', 'ukpl-blackbox rpl-pengujian'],
  ['stok barang habis saat dua orang membeli bersamaan', 'ecom-persediaan so-sinkronisasi tersebar-transaksi pemweb2-laravel-data'],
  // Kelompok kedua: ditulis setelah bobot disetel dengan kelompok pertama,
  // supaya ketahuan kalau setelannya hanya cocok untuk soal yang sama.
  ['cara membuat tabel di database', 'basdat-ddl'],
  ['menghitung rata rata nilai per kelas', 'basdat-agregat probstat-deskriptif'],
  ['kenapa harus pakai fungsi', 'fungsi'],
  ['alamat memori sebuah variabel', 'pointer pass-by-value-reference variabel'],
  ['mencari kesalahan di program', 'debugging ukpl-cacat'],
  ['gambar jadi pecah setelah dikompres', 'multimedia-lossy'],
  ['suara digital dan sample rate', 'multimedia-audio'],
  ['aturan mengunjungi semua simpul pohon', 'tree-traversal matdis-pohon'],
  ['menguji apakah perbedaan rata rata bermakna', 'metpen-uji-statistik probstat-uji-hipotesis'],
  ['harga cloud dibanding server sendiri', 'iti-cloud iti-virtualisasi iti-pusat-data'],
  ['tanda tangan digital', 'kripto-tanda-tangan'],
  ['deteksi serangan di jaringan', 'kaminfo-suricata jarkom-analisis-paket'],
  ['pelanggan tidak percaya toko online', 'ecom-konversi-kepercayaan'],
  ['memilih layanan pembayaran', 'ecom-pembayaran'],
  ['aplikasi tutup sendiri saat layar diputar', 'mobile-lifecycle mobile-state'],
  ['server saling sepakat siapa pemimpinnya', 'tersebar-konsensus'],
  ['jika hujan maka jalan basah', 'proposisi konvers-invers-kontraposisi inferensi tabel-kebenaran'],
  ['peluang mengambil dua kartu', 'probstat-peluang matdis-kombinatorial'],
  ['ulasan produk positif atau negatif', 'teks-sentimen'],
  ['kenapa algoritma genetika macet di awal', 'ga-seleksi kb-algoritma-genetika ga-evaluasi'],
  ['mencari urutan kunjungan kota terpendek', 'ga-permutasi'],
  ['pilihan terbaik kalau tujuannya bertentangan', 'ga-multi-objektif'],
  ['gradien hilang di jaringan yang dalam', 'jst-inisialisasi jst-rnn kb-backpropagation'],
  ['kapan harus berhenti melatih jaringan', 'jst-pengoptimal'],
  ['aturan pakar yang saling bertentangan', 'sp-basis-aturan sp-mesin-inferensi'],
  ['tes positif tapi belum tentu sakit', 'sp-bayes probstat-peluang'],
  ['menggabungkan tingkat keyakinan dari beberapa gejala', 'sp-certainty-factor sp-dempster-shafer'],
  ['uang kembalian dengan koin paling sedikit', 'aa-greedy dynamic-programming'],
  ['mencari kata yang salah ketik', 'aa-dp-urutan'],
  ['kenapa masalah ini tidak bisa diselesaikan dengan cepat', 'aa-np'],
  ['regex bikin program macet', 'oto-nfa-regex'],
  ['cara kompilator membaca kode', 'oto-pengurai'],
  ['program yang tidak pernah berhenti', 'oto-turing perulangan'],
  ['ambang sidik jari dan wajah', 'pola-keputusan'],
  ['membandingkan gerakan cepat dan lambat', 'pola-templat'],
  ['pelanggan pindah kota laporan lama ikut berubah', 'dw-scd'],
  ['kenapa parquet lebih kecil dari csv', 'dw-kolom'],
  ['ongkir terhitung dua kali saat join', 'dw-dimensional'],
  ['data terlambat datang saat etl', 'dw-etl'],
  ['anfis itu apa', 'nf-anfis nf-latih'],
  ['membuat aturan fuzzy dari data', 'nf-wang-mendel'],
  ['menghitung jarak dua koordinat', 'sig-koordinat'],
  ['titik di dalam poligon', 'sig-vektor'],
  ['cari toko terdekat di peta', 'sig-indeks'],
  ['menaksir suhu kota yang tidak diukur', 'sig-interpolasi'],
  ['satu orang terdaftar tiga kali dengan nomor berbeda', 'crm-data-pelanggan'],
  ['cara menghitung customer lifetime value', 'crm-nilai-pelanggan'],
  ['siapa yang sebaiknya diberi kupon', 'crm-retensi'],
  ['program poin pelanggan', 'crm-loyalitas'],
  ['mencocokkan faktur dengan barang yang datang', 'erp-pengadaan'],
  ['menghitung bahan yang harus dipesan dari jadwal produksi', 'erp-mrp'],
  ['mesin mana yang jadi leher botol', 'erp-kapasitas'],
  ['kenapa debit tidak berarti bertambah', 'akun-persamaan'],
  ['cara menghitung penyusutan mesin', 'akun-penyesuaian'],
  ['untung tapi kas habis', 'akun-laporan kwu-bisnis-keuangan'],
  ['fifo dan rata-rata persediaan', 'akun-persediaan'],
  ['kenapa sleep 100 ms makin lama makin meleset', 'rt-dasar'],
  ['tugas penting menunggu tugas sepele yang memegang kunci', 'rt-sumber-daya tertanam-penjadwalan'],
  ['waktu eksekusi terburuk sebuah kode', 'rt-wcet'],
  ['menggambar urutan pesan antara penelepon dan sentral', 'rt-spesifikasi'],
  ['rekam medis tidak boleh dihapus', 'med-rekam-medis'],
  ['hasil tes positif tapi ternyata sehat', 'med-skrining'],
  ['menghitung detak jantung dari ekg', 'med-sinyal'],
  ['gambar pasien yang sama ada di data latih dan uji', 'med-citra'],
  ['bagaimana cara kerja transformer', 'kapsel-attention kb-nlp-llm'],
  ['ai menjawab dari dokumen perusahaan', 'kapsel-rag'],
  ['apa itu qubit', 'kapsel-kuantum'],
  ['hoaks menyebar di grup keluarga', 'kommas-misinformasi'],
  ['apakah ai akan menggantikan pekerjaan', 'kommas-otomasi'],
  ['data tanpa nama masih bisa dikenali', 'kommas-pengawasan'],
  ['cara menemukan brute force di log', 'forensik-serangan'],
  ['berapa lama log harus disimpan', 'forensik-insiden'],
  ['memperbaiki foto yang kabur', 'citra-restorasi'],
  ['membedakan sawah dan bangunan dari satelit', 'citra-klasifikasi'],
  ['mengenali bentuk dengan tata bahasa', 'pola-sintaktik'],
  ['memilih warna untuk peta', 'sig-kartografi'],
  ['cara kerja des', 'kripto-aliran-des'],
  ['restricted boltzmann machine', 'jst-boltzmann'],
  ['membuat game dengan godot', 'game-framework'],
  ['alarm motor supaya tidak dicuri', 'tertanam-rancangan'],
  ['cara memasang rust', 'rust-mulai'],
  ['ownership di rust', 'rust-kepemilikan'],
  ['borrow checker', 'rust-meminjam'],
  ['match di rust', 'rust-enum-match'],
  ['option dan result', 'rust-galat'],
  ['closure dan iterator', 'rust-iterator'],
  ['trait dan generik', 'rust-trait'],
  ['rc dan refcell', 'rust-penunjuk'],
  ['mencegah data race', 'rust-konkurensi'],
  ['menulis unit test di rust', 'rust-proyek'],
  ['mulai typescript', 'ts-mulai'],
  ['interface typescript', 'ts-objek-fungsi'],
  ['possibly null', 'ts-null'],
  ['discriminated union', 'ts-union'],
  ['generik keyof', 'ts-generik'],
  ['private di typescript', 'ts-kelas'],
  ['omit dan pick', 'ts-tipe-turunan'],
  ['validasi json unknown', 'ts-data-luar'],
  ['promise all', 'ts-async'],
  ['tsconfig strict', 'ts-proyek'],
  ['musuh muncul secara acak', 'game-acak'],
  ['menulis kebutuhan pengguna', 'ads-kebutuhan sisfo-urs-srs mpi-lingkup'],
  ['persamaan dengan tiga variabel', 'alin-spl'],
  ['merakit commit dan branch', 'rpl-konfigurasi'],
  ['algortima genetka', 'kb-algoritma-genetika'],
  ['diagram aliran data', 'ads-dfd'],
  ['mengubah izin file di linux', 'so-linux-hak-akses'],
  ['kueri di dalam kueri', 'basdat-subquery'],
  ['kenapa query lambat perlu indeks', 'basdat-indeks-transaksi'],
  ['mengubah desimal ke heksadesimal', 'orkom-bilangan'],
  ['gerbang nand dan xor', 'orkom-gerbang-logika'],
  ['pohon merah hitam', 'pohon-seimbang'],
  ['trigger oracle otomatis', 'bd2-trigger-package'],
  ['router memilih jalur paket', 'jarkom-routing'],
  ['memisahkan jaringan tamu dan karyawan', 'jarkom-vlan-ipv6-wifi'],
  ['komputer melawan pemain catur', 'kb-pencarian'],
  ['try catch di java', 'oop-exception-pola'],
  ['menyimpan data ke file csv', 'alpro-flowchart-berkas'],
  ['tata letak grid css', 'web-grid-animasi'],
  ['kerangka pieces', 'ads-komponen-deployment'],
  ['klaster tanpa menentukan jumlah k', 'dm-klaster-lanjut'],
  ['metode electre dan moora', 'spk-outranking'],
  ['otomatis tayang setelah push', 'rpl-cicd-rekayasa-balik'],
  ['membuat persona pengguna', 'imk-gestalt-persona'],
  ['storyboard video', 'multimedia-animasi-mdlc'],
  ['bentuk normal konjungtif', 'logika-bentuk-normal'],
  ['basis data fuzzy tahani', 'fuzzy-tahani'],
  ['bukti di ram hilang saat dimatikan', 'forensik-memori-ponsel'],
  ['membagi beban ke banyak server', 'infra-jaringan-layanan'],
  ['pengendalian umum ti', 'audit-coso-itgc'],
  ['ransomware mengunci data', 'kaminfo-pertahanan-jaringan'],
  ['minta izin lokasi di android', 'mobile-perangkat-izin'],
  ['business model canvas', 'kwu-model-bisnis'],
  ['hak pembeli barang rusak', 'ecom-konsumen-seo'],
  ['analisis hasil wawancara', 'metpen-kualitatif-dsr'],
  ['membagi kunci rahasia ke beberapa orang', 'kripto-lanjut'],
  ['i2c spi uart', 'tertanam-komunikasi'],
  ['tabel hash terdistribusi', 'tersebar-p2p'],
  ['validasi silang', 'ml-alur-kerja'],
  ['q-learning', 'ml-penguatan'],
  ['rotasi gambar interpolasi', 'citra-geometri'],
  ['particle swarm', 'ga-kawanan'],
  ['hopfield bam', 'jst-rbf-bam-art'],
  ['aliran maksimum', 'aa-aliran-jalur'],
  ['pencocokan string kmp', 'aa-string'],
  ['mesin moore mealy', 'oto-hierarki'],
  ['pengenalan wajah pca', 'pola-eigenface'],
  ['ndvi citra satelit', 'sig-citra-satelit'],
  ['bullwhip rantai pasok', 'erp-rantai-pasok'],
  ['pajak umkm', 'akun-kas-pajak'],
  ['jurnal penutup', 'akun-tutup-buku'],
  ['penyebaran penyakit sir', 'med-bioinformatika'],
  ['stable diffusion', 'kapsel-difusi'],
  ['digital twin', 'kapsel-tepi-kembaran'],
  ['perundungan siber', 'kommas-kesehatan-anak'],
  ['limbah elektronik', 'kommas-lingkungan-akses']
];
const AWAL = 45;                                  // banyak soal kelompok pertama

const lengkap = TOPICS.map(function (t) { return JSON.stringify(t).toLowerCase(); });
const id = {};
TOPICS.forEach(function (t) { id[t.id] = 1; });

const namaMK = {};
KATEGORI.forEach(function (k) { namaMK[k.id] = k.nama; });
const ringkasan = Pencari.susun(TOPICS, namaMK);
let t0 = Date.now();
const mesin = Pencari.buat(TOPICS, ringkasan);
const waktuBangun = Date.now() - t0;

let p1 = 0, h3 = 0, rr = 0, lama = 0, baru = 0;
t0 = Date.now();
const hasil = UJI.map(function (u) { return mesin.cari(u[0]).hasil.slice(0, 10).map(function (t) { return t.id; }); });
const waktuCari = (Date.now() - t0) / UJI.length;

UJI.forEach(function (u, i) {
  const benar = u[1].split(' ');
  benar.forEach(function (b) { if (!id[b]) { console.log('ID TIDAK ADA:', b); process.exitCode = 1; } });
  const r = hasil[i].findIndex(function (x) { return benar.indexOf(x) !== -1; });
  if (r === 0) p1++;
  if (r >= 0 && r < 3) { h3++; if (i >= AWAL) baru++; }
  if (r >= 0) rr += 1 / (r + 1);
  if (lengkap.some(function (s, j) { return benar.indexOf(TOPICS[j].id) !== -1 && s.indexOf(u[0]) !== -1; })) lama++;
  if (r < 0 || r > 2) console.log('  meleset: "' + u[0] + '" -> ' + hasil[i].slice(0, 4).join(', ') + (r > 0 ? ' (benar di ' + (r + 1) + ')' : ''));
});

const n = UJI.length;
console.log('Pencocokan persis menemukan topik yang tepat : ' + lama + '/' + n);
console.log('Berperingkat, tepat di urutan pertama        : ' + p1 + '/' + n);
console.log('Berperingkat, tepat di tiga teratas          : ' + h3 + '/' + n);
console.log('  di antaranya kelompok kedua                : ' + baru + '/' + (n - AWAL));
console.log('Rata-rata kebalikan peringkat (MRR)          : ' + (rr / n).toFixed(3));
console.log('Membaca indeks ' + waktuBangun + ' ms, sekali cari ' + waktuCari.toFixed(1) + ' ms');
if (h3 / n < 0.85) { console.log('GAGAL - di bawah batas 85%'); process.exitCode = 1; }
else console.log('BERSIH');
